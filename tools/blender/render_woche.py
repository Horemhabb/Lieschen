#!/opt/bpyenv/bin/python
"""Lieschen – ein Wochenblatt rendern:   /opt/bpyenv/bin/python tools/blender/render_woche.py wk_wi04 [weitere ids …]

Optionen:  --bau (nur Szene bauen, zum Prüfen)   --probe (halbe Auflösung, wenige Strahlen, nur Karte nach /tmp/lw)   --nur-karte   --nur-orte
           --samples N   --aus ORDNER (Standard app/img/wochen)
Ergebnis:  app/img/wochen/<blatt>.webp (1000×1500), app/img/wochen/<ort>.webp (480×320, vier Stück) und
           tools/blender/punkte/<blatt>.json (Punkte und Weg im Kartenraum 1000×1500 für js/art_wochen.js).
Danach:    /opt/bpyenv/bin/python tools/blender/mach_art_js.py   (schreibt app/js/art_wochen.js neu)
"""
import sys, os, json, time
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
from lw import szene, nach
from wochen import WOCHEN


def main(argv):
    ids = [a for a in argv if not a.startswith('--')]
    probe = '--probe' in argv
    nur_karte = '--nur-karte' in argv or probe
    nur_orte = '--nur-orte' in argv
    samples = int(argv[argv.index('--samples') + 1]) if '--samples' in argv else None
    if samples:
        ids.remove(str(samples))
    aus = os.path.join(HIER, '..', '..', 'app', 'img', 'wochen')
    if '--aus' in argv:
        aus = argv[argv.index('--aus') + 1]; ids.remove(aus)
    tmp = '/tmp/lw'
    os.makedirs(tmp, exist_ok=True); os.makedirs(os.path.join(HIER, 'punkte'), exist_ok=True)
    for bid in ids:
        t0 = time.time()
        try:
            B, info = szene.baue(bid, WOCHEN[bid], res=(500, 750) if probe else (1000, 1500))
        except Exception:
            import traceback
            print('FEHLER', bid, traceback.format_exc()[-600:], flush=True)
            if '--bau' in argv:
                continue
            raise
        tb = time.time() - t0
        if '--bau' in argv:      # nur bauen (Fehlersuche), nichts rendern
            soll = WOCHEN[bid].get('punkte') or szene.LAGEN[WOCHEN[bid].get('lage', 'A')]
            ab = max(abs(o['punkt'][0] - q[0]) + abs(o['punkt'][1] - q[1]) for o, q in zip(info['orte'], soll))
            print('BAU', bid, round(tb, 1), [o['punkt'] for o in info['orte']], 'Abweichung', ab, flush=True)
            continue
        if probe:
            png = os.path.join(tmp, bid + '_probe.png')
            tr = B.render(png, samples or 40, res=(500, 750))
            print('PROBE', bid, 'bau %.1fs render %.1fs' % (tb, tr), png, flush=True)
            continue
        log = dict(id=bid, bau=round(tb, 1))
        if not nur_orte:
            png = os.path.join(tmp, bid + '.png')
            tr = B.render(png, samples or 110)
            kb, q = nach.karte(png, os.path.join(aus, bid + '.webp'), seed=hash(bid) % 1000)
            log.update(karte=round(tr, 1), kb=round(kb / 1024), q=q)
            with open(os.path.join(HIER, 'punkte', bid + '.json'), 'w') as f:
                json.dump(info, f, ensure_ascii=False, indent=1)
        if not nur_karte:
            to = time.time()
            for o in info['orte']:
                cam = B.ortskamera(o['pos'], o['radius'], o['hoch'], o['seit'], o['neigung'])
                png = os.path.join(tmp, o['id'] + '.png')
                B.render(png, 56, res=(480, 320), cam=cam, rauschgrenze=0.05)
                nach.ort(png, os.path.join(aus, o['id'] + '.webp'), seed=hash(o['id']) % 1000)
            log.update(orte=round(time.time() - to, 1))
        log.update(gesamt=round(time.time() - t0, 1))
        print('FERTIG', json.dumps(log), flush=True)
        with open(os.path.join(HIER, 'punkte', 'zeiten.log'), 'a') as f:
            f.write(json.dumps(log) + '\n')


if __name__ == '__main__':
    main(sys.argv[1:])
