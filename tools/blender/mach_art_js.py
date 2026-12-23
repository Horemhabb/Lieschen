#!/opt/bpyenv/bin/python
"""Schreibt app/js/art_wochen.js aus tools/blender/punkte/*.json – nur für Blätter, deren Bilder existieren.
   /opt/bpyenv/bin/python tools/blender/mach_art_js.py"""
import os, json, glob
HIER = os.path.dirname(os.path.abspath(__file__))
APP = os.path.normpath(os.path.join(HIER, '..', '..', 'app'))
IMG = os.path.join(APP, 'img', 'wochen')


def pfad(weg, pts):
    """Weiche Linie durch die Wegpunkte (quadratische Bögen über die Mittelpunkte)."""
    if len(weg) < 3:
        weg = pts
    d = 'M%d %d' % tuple(weg[0])
    for i in range(1, len(weg) - 1):
        mx = (weg[i][0] + weg[i + 1][0]) / 2.0; my = (weg[i][1] + weg[i + 1][1]) / 2.0
        d += 'Q%d %d %d %d' % (weg[i][0], weg[i][1], round(mx), round(my))
    d += 'L%d %d' % tuple(weg[-1])
    return d


def main():
    zeilen = []
    n = 0
    warn = []
    for f in sorted(glob.glob(os.path.join(HIER, 'punkte', 'wk_*.json'))):
        J = json.load(open(f))
        bid = J['id']
        if not os.path.exists(os.path.join(IMG, bid + '.webp')):
            continue
        orte = [o for o in J['orte'] if os.path.exists(os.path.join(IMG, o['id'] + '.webp'))]
        pts = [o['punkt'] for o in J['orte']]
        for i in range(len(pts)):
            for j in range(i + 1, len(pts)):
                if abs(pts[i][0] - pts[j][0]) < 260 and abs(pts[i][1] - pts[j][1]) < 300:
                    warn.append('%s: Orte %d und %d liegen eng' % (bid, i, j))
        weg = J.get('weg') or []
        punkte = ', '.join('%s: [%d, %d]' % (o['id'], o['punkt'][0], o['punkt'][1]) for o in J['orte'])
        ob = ', '.join("'%s'" % o['id'] for o in orte)
        zeilen.append("  blatt('%s', { %s }, '%s', [%s]); // %s" % (bid, punkte, pfad(weg, pts), ob, J.get('thema', '').replace('*/', '')))
        n += 1
    zeit = [z for z in ('fruehling', 'sommer', 'herbst', 'winter') if os.path.exists(os.path.join(APP, 'img', 'zeit', z + '.webp'))]
    perle = [z for z in ('fruehling', 'sommer', 'herbst', 'winter') if os.path.exists(os.path.join(APP, 'img', 'ui', 'perle_' + z + '.webp'))]
    js = """/* Lieschen – art_wochen.js: gerenderte Wochenblätter (Jahreszeitentisch-Dioramen aus Blender).
   Automatisch erzeugt von tools/blender/mach_art_js.py – nicht von Hand ändern, sondern dort neu erzeugen.
   - L.art.sheets[blattid] = { points, pathD, background }   Karte 1000×1500, Bild img/wochen/<blattid>.webp
   - L.art.wochenOrt[ortid] = 'img/wochen/<ortid>.webp'      Ortsbild 480×320 (im Pin 240:160)
   - L.art.wochenZeit[jahreszeit], L.art.wochenPerle[jahreszeit]   Titelbild 1200×800 und Perle für die Wochenkette
   Eingebunden werden die Bilder von js/ui.js (placeArt, bindImgs – mit Aquarell-Ersatz, falls ein Bild nicht lädt).
   Registriert sind nur Blätter, deren Bilder beim Erzeugen vorhanden waren. */
(function (L) {
  'use strict';
  L.art = L.art || {};
  L.art.sheets = L.art.sheets || {};
  L.art.wochenOrt = L.art.wochenOrt || {};
  var VOLL = 'position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;display:block';

  function blatt(id, points, pathD, ortsbilder) {
    L.art.sheets[id] = {
      points: points,
      pathD: pathD,
      background: function () { return '<img class="map-foto" src="img/wochen/' + id + '.webp" alt="" decoding="async" style="' + VOLL + '">'; }
    };
    ortsbilder.forEach(function (oid) { L.art.wochenOrt[oid] = 'img/wochen/' + oid + '.webp'; });
  }

__BLAETTER__

  L.art.wochenZeit = { __ZEIT__ };
  L.art.wochenPerle = { __PERLE__ };
  L.art.wochenTextur = { papier: 'img/ui/papier.webp', filz: 'img/ui/filz.webp', holz: 'img/ui/holz.webp' };
})(window.L = window.L || {});
"""
    js = js.replace('__BLAETTER__', '\n'.join(zeilen))
    js = js.replace('__ZEIT__', ', '.join("%s: 'img/zeit/%s.webp'" % (z, z) for z in zeit))
    js = js.replace('__PERLE__', ', '.join("%s: 'img/ui/perle_%s.webp'" % (z, z) for z in perle))
    with open(os.path.join(APP, 'js', 'art_wochen.js'), 'w', encoding='utf-8') as f:
        f.write(js)
    print(n, 'Blätter registriert;', len(zeit), 'Titelbilder;', len(perle), 'Perlen')
    for w in warn:
        print('WARNUNG', w)


if __name__ == '__main__':
    main()
