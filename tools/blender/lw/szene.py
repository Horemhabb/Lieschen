"""Lieschen-Werkstatt – szene.py: aus einer Wochenbeschreibung (Python-Daten) den Jahreszeitentisch bauen.

Eine Woche (siehe wochen/*.py):
  dict(zeit='winter', himmel='tag'|'abend'|'nacht', seed=4, lage='A'|'B'|'C'|'D' oder punkte=[(px, py) × 4],
       orte=[dict(name='Der Stall', teile=[('stall', dx, dy, {optionen}), …], radius=1.6, hoch=0.6, seit=0, neigung=24, filz='#…')] × 4,
       deko=[('tanne', px, py, {…})],           # auf dem Boden, Ort als Bildpunkt der Karte (1000×1500)
       himmel_deko=[('stern', px, py, {…})],    # hängt vor dem Hintergrundtuch
       flecken=[('filz'|'seide'|'wasser'|'eis'|'wolle', px, py, rx, ry, farbe)],
       streu=[('tanne', anzahl, {…, 'r': 0.5, 'gr': (0.8, 1.2), 'bereich': (x0, x1, y0, y1)})],
       huegel=[(x, y, r, h)] (sonst zufällig nach seed), kam={…}, weg=True)
Optionen eines Teils: alle Parameter des Bausteins aus teile.py, dazu s (Größe), rot (Drehung), dz (Höhe).
"""
import math, random, zlib
import numpy as np
from . import buehne as BU
from . import material as M
from . import teile as T

LAGEN = {
    'A': [(300, 1190), (705, 930), (300, 650), (690, 350)],
    'B': [(700, 1190), (295, 930), (700, 650), (310, 350)],
    'C': [(530, 1210), (245, 905), (735, 660), (410, 350)],
    'D': [(470, 1210), (755, 905), (265, 660), (590, 350)],
    'E': [(290, 1200), (700, 990), (420, 640), (720, 340)],
    'F': [(710, 1200), (300, 990), (580, 640), (280, 340)],
}

STREU = {
    'winter': [('tanne', 9, dict(schnee=True, r=0.55, gr=(0.75, 1.25))), ('kahlbaum', 3, dict(schnee=True, r=0.6)),
               ('wollflocke', 9, dict(r=0.35, gr=(0.6, 1.5))), ('steine', 3, dict(r=0.3))],
    'fruehling': [('laubbaum', 5, dict(krone='maigruen', r=0.7, gr=(0.7, 1.1))), ('kahlbaum', 2, dict(knospe='rose', r=0.6)),
                  ('busch', 5, dict(col='#93a860', r=0.45)), ('blumen', 12, dict(r=0.3)), ('steine', 3, dict(r=0.3))],
    'sommer': [('laubbaum', 6, dict(krone='moos', r=0.7, gr=(0.75, 1.15))), ('tanne', 2, dict(r=0.55)), ('busch', 5, dict(r=0.45)),
               ('blumen', 12, dict(r=0.3)), ('steine', 3, dict(r=0.3))],
    'herbst': [('laubbaum', 7, dict(krone='herbst', r=0.7, gr=(0.75, 1.15))), ('tanne', 2, dict(r=0.55)), ('busch', 4, dict(col='#b0763a', r=0.45)),
               ('laub', 10, dict(r=0.3)), ('steine', 3, dict(r=0.3)), ('pilze', 3, dict(r=0.3))],
}
HERBSTKRONEN = ['#c2622a', '#a83f2c', '#d1942a', '#9a4f22', '#c07f28', '#8f6a2a']
FRUEHKRONEN = ['#8fae5e', '#7fa055', '#a3bd62', '#96b46a']
SOMMERKRONEN = ['#5f7a40', '#6f8a48', '#56703e', '#7a9450']


def crc(s):
    return zlib.crc32(s.encode()) % 100000


def _opt(o, rnd, zeit):
    o = dict(o)
    for k, v in list(o.items()):
        if v == 'herbst':
            o[k] = rnd.choice(HERBSTKRONEN)
        elif v == 'saat':
            o[k] = rnd.randint(0, 9999)
    return o


def _setz(B, name, x, y, o, rnd):
    o = _opt(o, rnd, B.zeit)
    s = o.pop('s', 1.0); rot = o.pop('rot', 0.0); dz = o.pop('dz', 0.0); r = o.pop('r', None)
    fn = getattr(T, name)
    if name == 'blumen' and 'zeit' not in o:
        o['zeit'] = B.zeit
    if 'saat' in fn.__code__.co_varnames[:fn.__code__.co_argcount] and 'saat' not in o:
        o['saat'] = rnd.randint(0, 9999)
    return B.setze(fn, x, y, s, rot, dz=dz, r=r, **o)


def baue(bid, W, res=(1000, 1500)):
    res = W.get('res', (1000, 1500))
    seed = W.get('seed', crc(bid))
    rnd = random.Random(seed)
    zeit = W['zeit']
    pts = W.get('punkte') or LAGEN[W.get('lage', 'ABCDEF'[seed % 6])]
    # Hügel: zufällig, aber sanft
    hg = W.get('huegel')
    if hg is None:
        hg = []
        for i in range(6):
            hg.append((rnd.uniform(-5, 5), rnd.uniform(0.5, 10.5), rnd.uniform(1.8, 3.2), rnd.uniform(0.25, 0.8)))
    B = BU.Buehne(zeit, W.get('himmel', 'tag'), seed, hg, res=res, kam=W.get('kam'), boden=W.get('boden'))
    B.rnd = rnd
    Z = B.Z
    # Seidentücher über den Hügeln
    for i, (hx, hy, hr, hh) in enumerate(hg):
        if hh > 0.3 and i % 2 == 0 or W.get('alle_tuecher'):
            B.tuchhuegel(hx, hy, hr, Z['tuch'][i % len(Z['tuch'])], dz=0.02 + 0.006 * i)
    # Orte: Bodenpunkt aus dem gewünschten Bildpunkt
    orte = []
    for i, (O, (px, py)) in enumerate(zip(W['orte'], pts)):
        # Bodenpunkt so wählen, dass die Mitte der Landmarke (Höhe 'hoch') genau auf dem gewünschten Bildpunkt liegt
        ax, ay = px, py + 40
        for _ in range(4):
            x, y = B.pix(ax, ay)
            q = B.projiziere((x, y, B.hz(x, y) + O.get('hoch', 0.6) * B.tiefe(y)))
            ax += px - q[0]; ay += py - q[1]
        x, y = B.pix(ax, ay)
        orte.append((O, x, y))
    # Filzinseln unter den Orten
    for i, (O, x, y) in enumerate(orte):
        fz = O.get('filz', Z['filz'][i % len(Z['filz'])])
        if fz:
            rr = O.get('radius', 1.5) * B.tiefe(y)
            B.fleck(x, y - 0.1, rr * 1.15, rr * 0.85, M.filz(fz), seed=seed + i, name='ortsfilz', dz=0.125)
    # weitere Flecken
    for (art, px, py, rx, ry, col) in W.get('flecken', ()):
        x, y = B.pix(px, py)
        mat = {'filz': M.filz, 'seide': M.seide, 'wasser': M.wasser, 'wolle': M.wolle}.get(art, None)
        mat = M.eis() if art == 'eis' else mat(col)
        B.fleck(x, y, rx, ry, mat, dz=0.1 if art in ('eis', 'wasser') else 0.092, rand=0.12 if art in ('eis', 'wasser') else 0.18, name=art)
        if art in ('eis', 'wasser'):
            B.belegt.append((x, y, max(rx, ry) * 0.85))
    # Bäche: Liste von Punktlisten im Kartenraum, optional (punkte, breite)
    for bch in W.get('bach', ()):
        br = 0.6
        if isinstance(bch, tuple):
            bch, br = bch
        B.bach([B.pix(px, py) for px, py in bch], br)
    # Weg
    if W.get('weg', True):
        wp = []
        for i, (O, x, y) in enumerate(orte):
            vor = O.get('weg_vor', 0.75 * O.get('radius', 1.5) * B.tiefe(y) * 0.8)
            wp.append((x + O.get('weg_dx', 0.0), y - vor))
        B.weg(wp, breite=W.get('wegbreite', 0.42), col=W.get('wegfarbe'))
    # Landmarken
    info_orte = []
    for i, (O, x, y) in enumerate(orte):
        tf = B.tiefe(y)
        for t in O['teile']:
            name, dx, dy = t[0], t[1], t[2]
            o = t[3] if len(t) > 3 else {}
            _setz(B, name, x + dx * tf, y + dy * tf, dict(o, r=o.get('r', 0.45)), rnd)
        B.belegt.append((x, y, O.get('radius', 1.5) * tf * 0.8))
        B.sichtschutz.append((x, y))
        hoch = O.get('hoch', 0.6) * tf
        p = B.projiziere((x, y, B.hz(x, y) + hoch))
        oid = bid + 'abcd'[i]
        info_orte.append(dict(id=oid, name=O.get('name', ''), pos=[round(x, 3), round(y, 3)], radius=round(O.get('radius', 1.5) * tf * O.get('zoom', 1.0), 3),
                              hoch=round(hoch + O.get('blick_hoch', 0.0), 3), seit=O.get('seit', (-14, 12, -10, 14)[i]), neigung=O.get('neigung', 22),
                              punkt=[int(round(min(max(p[0], 140), 860))), int(round(min(max(p[1], 150), 1330)))]))
    # Deko am Boden
    for t in W.get('deko', ()):
        name, px, py = t[0], t[1], t[2]
        o = t[3] if len(t) > 3 else {}
        x, y = B.pix(px, py)
        _setz(B, name, x, y, o, rnd)
    # Himmel
    for t in W.get('himmel_deko', ()):
        name, px, py = t[0], t[1], t[2]
        o = dict(t[3]) if len(t) > 3 else {}
        P = B.himmelpos(px, py, o.pop('vor', 0.7))
        s = o.pop('s', 1.0); rot = o.pop('rot', 0.0)
        fn = getattr(T, name)
        with BU.gruppe(name, P, 0.0, s) as g:
            fn(**o)
        # zur Kamera neigen, damit flache Teile voll zu sehen sind
        g.rotation_euler = (math.radians(-(90 - B.kam_par['neigung'])) * 0.75, rot, 0)
        for (loc, col, watt) in BU.LICHTER_NEU:
            B.lampe(P + BU.Vector(loc) * s, col, watt * s * s)
        BU.LICHTER_NEU.clear()
    # Streuung
    st = list(W.get('streu', ())) + ([] if W.get('ohne_streu') else STREU[zeit])
    for (name, n, o) in st:
        o = dict(o)
        r = o.pop('r', 0.4); gr = o.pop('gr', (0.8, 1.2)); ber = o.pop('bereich', None)
        fn = getattr(T, name)
        for _ in range(n):
            oo = _opt(o, rnd, zeit)
            if name == 'laubbaum' and zeit == 'fruehling' and 'krone' in oo and oo['krone'] == 'maigruen':
                oo['krone'] = rnd.choice(FRUEHKRONEN)
                if rnd.random() < 0.35:
                    oo['bluete'] = rnd.choice(['rose', 'weiss', '#f1d9d9'])
            if name == 'laubbaum' and zeit == 'sommer' and oo.get('krone') == 'moos':
                oo['krone'] = rnd.choice(SOMMERKRONEN)
            if 'saat' in fn.__code__.co_varnames[:fn.__code__.co_argcount] and 'saat' not in oo:
                oo['saat'] = rnd.randint(0, 9999)
            if name == 'blumen' and 'zeit' not in oo:
                oo['zeit'] = zeit
            B.streue(fn, 1, r=r, bereich=ber, s=gr, **oo)
    # Weg im Kartenraum
    weg = []
    if B.wegpunkte is not None:
        C = B.wegpunkte
        for i in list(range(0, len(C), 4)) + [len(C) - 1]:
            p = B.projiziere((C[i][0], C[i][1], B.hz(C[i][0], C[i][1]) + 0.04))
            weg.append([int(round(p[0])), int(round(p[1]))])
    info = dict(id=bid, thema=W.get('thema', ''), orte=info_orte, weg=weg)
    return B, info
