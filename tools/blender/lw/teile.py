"""Lieschen-Werkstatt – teile.py: Bausteine für den Jahreszeitentisch.

Jede Funktion baut ihr Teil in lokalen Koordinaten (Boden z = 0, Vorderseite zeigt nach -y, also zur Kamera)
in die gerade offene Gruppe.  Auf die Bühne kommt es mit  B.setze(teile.haus, x, y, s, rot, **optionen)
oder verschachtelt mit  mit(teile.kerze, dx, dy, dz, s).
"""
import math, random
import bpy
import numpy as np
from mathutils import Vector
from . import material as M
from . import tiere as TI
from .basis import (gruppe, netz, setz, fase, klotz, dreh, rund, kugel, zyl, stab, torus, knubbel, platte)
from . import buehne as BU

_r = random.Random(4)


def mit(fn, dx=0.0, dy=0.0, dz=0.0, s=1.0, rot=0.0, **kw):
    """Baustein verschachtelt setzen (lokaler Versatz); Lichter werden mitgerechnet."""
    n0 = len(BU.LICHTER_NEU)
    with gruppe(getattr(fn, '__name__', 'teil'), (dx, dy, dz), rot, s) as g:
        fn(**kw)
    for i in range(n0, len(BU.LICHTER_NEU)):
        loc, col, watt = BU.LICHTER_NEU[i]
        x = loc[0] * math.cos(rot) - loc[1] * math.sin(rot); y = loc[0] * math.sin(rot) + loc[1] * math.cos(rot)
        BU.LICHTER_NEU[i] = ((dx + x * s, dy + y * s, dz + loc[2] * s), col, watt * s * s)
    return g


# ================================================================ flache Holzfiguren
def flach(teile, dicke=0.16, auge=(), augfarbe='schwarz', art='holz', spiegel=False, deck=0.85):
    """Flache Figur aus Teilen [(farbe|None, formen)], siehe tiere.py."""
    um = TI.umrisse(dict(teile=teile))
    for i, (col, poly) in enumerate(um):
        if spiegel:
            poly = poly * np.array([-1.0, 1.0])
        erstes = (col == um[0][0])
        if art == 'filz' and erstes:
            mat = M.filz(col, grob=0.7)
        elif col is None:
            mat = M.holz()
        else:
            mat = M.holz(col, deck=deck)
        platte(poly, dicke if erstes else dicke + 0.024, mat)
    for (ex, ez) in auge:
        for sy in (-1, 1):
            kugel(0.022 + dicke * 0.05, M.matt(augfarbe, 0.35), ((-ex if spiegel else ex), sy * (dicke / 2 + 0.008), ez), seg=10)


def tier(name='schaf', links=False, farbe=None):
    t = TI.T[name]
    teile = t['teile']
    if farbe:
        teile = [(farbe, teile[0][1])] + list(teile[1:])
    flach(teile, t.get('dicke', 0.16), t.get('auge', ()), t.get('augfarbe', 'schwarz'), t.get('art', 'holz'), spiegel=links)


def laubbaum(h=2.2, krone='moos', stamm='nuss', saat=0, bluete=None, frucht=None, schnee=False, breit=1.0):
    """Ostheimer-Laubbaum: flache Wolkenkrone auf Stamm. bluete/frucht = Farbe kleiner Tupfen."""
    r = random.Random(saat)
    kw = 0.5 * h * breit; kz = 0.62 * h
    bl = [('e', 0, kz, kw * 0.62, h * 0.30)]
    for i in range(6):
        a = 2 * math.pi * i / 6 + r.uniform(-0.3, 0.3)
        bl.append(('e', math.cos(a) * kw * 0.55, kz + math.sin(a) * h * 0.2, kw * r.uniform(0.36, 0.5), h * r.uniform(0.15, 0.2)))
    st = [('p', [(-0.11 * h, 0), (0.11 * h, 0), (0.055 * h, kz), (-0.055 * h, kz)])]
    flach([(None if stamm is None else stamm, st)], 0.2)
    flach([(krone, bl)], 0.26, deck=0.8)
    if schnee:
        flach([('schnee', [('e', b[1], b[2] + b[4] * 0.55, b[3] * 0.8, b[4] * 0.42) for b in bl[3:6] + bl[:1]])], 0.3, art='filz')
    for col, n, rr in ((bluete, 26, 0.05), (frucht, 12, 0.075)):
        if not col:
            continue
        for i in range(n):
            a = r.uniform(0, 6.28); q = math.sqrt(r.uniform(0, 1)) * 0.9
            x = math.cos(a) * kw * q; z = kz + math.sin(a) * h * 0.3 * q
            sy = r.choice((-1, 1)) if frucht != col else -1
            m = M.filz(col) if col == bluete else M.holz(col, deck=0.95)
            kugel(rr * (h / 2.2) * r.uniform(0.8, 1.2), m, (x, sy * 0.15, z), seg=10)


def tanne(h=2.2, col='tanne', schnee=False, stufen=3):
    """Flache Tanne mit gestuften Zweigen."""
    w = 0.34 * h
    f = []
    z0 = 0.16 * h
    hh = (h - z0) / stufen
    for i in range(stufen):
        ww = w * (1.0 - 0.24 * i)
        zb = z0 + i * hh * 0.82
        f.append(('p', [(-ww, zb), (ww, zb), (0, min(zb + hh * 1.5, h))]))
    flach([('nuss', [('p', [(-0.05 * h, 0), (0.05 * h, 0), (0.04 * h, z0 + 0.1), (-0.04 * h, z0 + 0.1)])])], 0.18)
    flach([(col, f)], 0.22, deck=0.8)
    if schnee:
        s = []
        for i in range(stufen):
            ww = w * (1.0 - 0.24 * i); zb = z0 + i * hh * 0.82; zt = min(zb + hh * 1.5, h)
            for sg in (-1, 1):
                s.append(('l', sg * ww * 0.86, zb + (zt - zb) * 0.16, sg * ww * 0.2, zb + (zt - zb) * 0.8, 0.075 * h / 2.2 + 0.03))
        s.append(('e', 0, h - 0.06, 0.07, 0.08))
        flach([('schnee', s)], 0.27, art='filz')


def kahlbaum(h=2.2, col='nuss', saat=1, schnee=False, knospe=None):
    """Kahler Baum als flache Astsilhouette. knospe = Farbe kleiner Knospen/Blüten."""
    r = random.Random(saat)
    L = []
    enden = []
    def ast(x, z, a, l, w, t):
        x2 = x + math.sin(a) * l; z2 = z + math.cos(a) * l
        L.append(('l', x, z, x2, z2, w))
        if t <= 0 or w < 0.03:
            enden.append((x2, z2)); return
        n = 2 if t < 3 else r.choice((2, 2, 3))
        for i in range(n):
            ast(x2, z2, a + (i - (n - 1) / 2) * r.uniform(0.6, 0.9) + r.uniform(-0.15, 0.15), l * r.uniform(0.62, 0.74), w * 0.68, t - 1)
    ast(0, 0, 0, h * 0.36, 0.11 * h, 3)
    L.append(('p', [(-0.09 * h, 0), (0.09 * h, 0), (0.05 * h, 0.2 * h), (-0.05 * h, 0.2 * h)]))
    flach([(col, L)], 0.2, deck=0.6)
    if schnee:
        flach([('schnee', [('e', x, z + 0.02, 0.09, 0.06) for x, z in enden[::2]])], 0.25, art='filz')
    if knospe:
        for x, z in enden:
            for k in range(2):
                kugel(0.055 * h / 2.2 * r.uniform(0.8, 1.3), M.filz(knospe), (x + r.uniform(-0.08, 0.08), r.choice((-1, 1)) * 0.11, z + r.uniform(-0.1, 0.06)), seg=10)


def busch(col='moos', s=1.0, beeren=None, saat=0):
    r = random.Random(saat)
    bl = [('e', 0, 0.3, 0.42, 0.3), ('e', -0.3, 0.22, 0.26, 0.22), ('e', 0.32, 0.24, 0.25, 0.24), ('e', 0.1, 0.5, 0.25, 0.2)]
    flach([(col, bl)], 0.22, deck=0.8)
    if beeren:
        for i in range(9):
            kugel(0.05, M.holz(beeren, deck=0.95), (r.uniform(-0.45, 0.45), -0.12, r.uniform(0.15, 0.55)), seg=10)


# ================================================================ Figuren (Peg-Dolls)
def figur(kleid='krapp', h=1.0, hut=None, hutfarbe='krapp', umhang=None, haar=None, krone=False, tuch=None, arm=None):
    """Gedrechselte Figur: Kopf Naturholz, Körper lasiert. hut: 'zipfel' | 'hut' | 'kappe'; umhang/haar/tuch = Farbe."""
    prof = rund([(0.0, 0.0), (0.22, 0.0), (0.245, 0.04), (0.23, 0.2), (0.185, 0.42), (0.13, 0.56), (0.1, 0.6), (0.0, 0.6)], 5)
    dreh([(r * h, z * h) for r, z in prof], M.holz(kleid, deck=0.9), seg=28, name='koerper')
    kugel(0.185 * h, M.holz(None, 'ahorn'), (0, 0, 0.75 * h), s=(1, 1, 1.02))
    if umhang:
        prof = rund([(0.3, 0.02), (0.29, 0.1), (0.22, 0.42), (0.15, 0.6), (0.12, 0.62)], 4)
        o = dreh([(r * h, z * h) for r, z in prof], M.filz(umhang, grob=0.6), seg=28, name='umhang')
    if tuch:      # Kopftuch / Schleier: Halbkugel über dem Kopf, hinten länger
        prof = rund([(0.26, 0.5), (0.235, 0.66), (0.21, 0.82), (0.14, 0.93), (0.0, 0.965)], 5)
        dreh([(r * h, z * h) for r, z in prof], M.filz(tuch, grob=0.6), seg=24, loc=(0, 0.035 * h, 0), name='tuch')
    if haar:
        knubbel(0.2 * h, M.wolle(haar), (0, 0.03 * h, 0.79 * h), s=(1.0, 1.0, 0.92), staerke=0.12, freq=3.0)
    if hut == 'zipfel':
        prof = rund([(0.2, 0.8), (0.19, 0.86), (0.13, 1.0), (0.06, 1.16), (0.0, 1.28)], 4)
        dreh([(r * h, z * h) for r, z in prof], M.filz(hutfarbe, grob=0.6), seg=20, rot=(0.12, 0, 0), loc=(0, 0.09 * h, 0.0), name='zipfel')
    elif hut == 'hut':
        prof = rund([(0.3, 0.86), (0.3, 0.88), (0.17, 0.89), (0.15, 1.0), (0.0, 1.02)], 3)
        dreh([(r * h, z * h) for r, z in prof], M.filz(hutfarbe, grob=0.6), seg=24, name='hut')
    elif hut == 'kappe':
        prof = rund([(0.195, 0.8), (0.18, 0.9), (0.1, 0.95), (0.0, 0.96)], 4)
        dreh([(r * h, z * h) for r, z in prof], M.filz(hutfarbe, grob=0.6), seg=24, name='kappe')
    if krone:
        n = 16
        v = []; f = []
        for i in range(n):
            a = 2 * math.pi * i / n
            zt = (0.98 if i % 2 == 0 else 0.92) * h
            for rr, zz in ((0.15 * h, 0.88 * h), (0.16 * h, zt)):
                v.append((rr * math.cos(a), rr * math.sin(a), zz))
        for i in range(n):
            a = 2 * i; b = 2 * ((i + 1) % n)
            f.append((a, b, b + 1, a + 1))
        o = netz('krone', v, f, M.gold(), glatt=False)
        m = o.modifiers.new('dick', 'SOLIDIFY'); m.thickness = 0.02 * h
    if arm:       # Stab in der Hand (Hirtenstab, Laternenstab …): arm = (farbe, länge)
        stab((0.27 * h, -0.05 * h, 0.0), (0.3 * h, -0.05 * h, arm[1] * h), 0.022 * h, M.holz(arm[0]))


def kind(kleid='rose', muetze=None, **kw):
    kw.setdefault('hut', 'kappe' if muetze else None)
    kw.setdefault('hutfarbe', muetze or 'krapp')
    figur(kleid, 0.72, **kw)


def zwerg(kleid='moos', muetze='krapp', bart=True):
    figur(kleid, 0.6, hut='zipfel', hutfarbe=muetze)
    if bart:
        knubbel(0.1, M.wolle('wolle'), (0, -0.1, 0.36), s=(1.1, 0.6, 1.2), staerke=0.2, freq=4.0)


def engel(kleid='weiss'):
    figur(kleid, 0.9, haar='stroh')
    for sg in (-1, 1):
        flach([('gold', [('e', sg * 0.24, 0.6, 0.2, 0.11, sg * 35), ('e', sg * 0.2, 0.45, 0.15, 0.08, sg * 15)])], 0.05)
    torus(0.13, 0.016, M.gold(), (0, 0, 0.92))


# ================================================================ Häuser aus Holzklötzen
def _dach(w, d, hd, mat, z, ueber=0.12, name='dach'):
    """Satteldach (First längs x)."""
    x = w / 2 + ueber; y = d / 2 + ueber
    v = [(-x, -y, z), (x, -y, z), (x, y, z), (-x, y, z), (-x, 0, z + hd), (x, 0, z + hd)]
    f = [(0, 1, 5, 4), (2, 3, 4, 5), (0, 4, 3), (1, 2, 5), (3, 2, 1, 0)]
    o = netz(name, v, f, mat, glatt=True)
    fase(o, 0.045)
    return o


def _schneedecke(w, d, hd, z, ueber=0.12):
    """Wollweißer Schnee auf beiden Dachseiten."""
    x = w / 2 + ueber + 0.03; y = d / 2 + ueber + 0.03
    n = 14
    for sg in (-1, 1):
        v = []; f = []
        for i in range(n + 1):
            for j in range(7):
                u = -x + 2 * x * i / n; t = j / 6.0
                yy = sg * y * (1 - t) * 1.0
                zz = z + hd * t + 0.05 + 0.035 * math.sin(i * 1.7 + j) * (1 - t) + 0.04 * math.sin(math.pi * t)
                if j == 0:
                    zz -= 0.05 + 0.04 * (math.sin(i * 2.3) + 1)
                v.append((u, yy, zz))
        for i in range(n):
            for j in range(6):
                a = i * 7 + j
                f.append((a, a + 7, a + 8, a + 1) if sg < 0 else (a, a + 1, a + 8, a + 7))
        o = netz('dachschnee', v, f, M.wolle('schnee'))
        m = o.modifiers.new('dick', 'SOLIDIFY'); m.thickness = 0.07; m.offset = 1.0


def haus(w=1.5, d=1.1, h=0.95, wand='creme', dach='krapp', schnee=False, licht=False, tuer='nuss', kamin=True, fachwerk=False, hd=None):
    """Haus aus Holzklötzen mit Satteldach. licht=True: Fenster glimmen warm."""
    hd = hd or 0.62 * d
    klotz(w, d, h, M.holz(wand, deck=0.8), r=0.05, name='hauswand')
    _dach(w, d, hd, M.holz(dach, deck=0.85), h)
    fm = M.papier('#f6d58e', 2.2) if licht else M.holz('waid', deck=0.9)
    klotz(0.3, 0.05, 0.52, M.holz(tuer, deck=0.7), (-w * 0.22, -d / 2 - 0.01, 0), r=0.02, name='tuer')
    for fx in ((w * 0.2,) if w < 1.8 else (w * 0.1, w * 0.33)):
        klotz(0.27, 0.05, 0.27, fm, (fx, -d / 2 - 0.01, h * 0.42), r=0.02, name='fenster')
        klotz(0.03, 0.065, 0.27, M.holz('nuss'), (fx, -d / 2 - 0.012, h * 0.42), r=0.0)
    klotz(0.05, 0.25, 0.25, fm, (w / 2 + 0.01, 0, h * 0.42), r=0.02, name='fenster')
    klotz(0.05, 0.25, 0.25, fm, (-w / 2 - 0.01, 0, h * 0.42), r=0.02, name='fenster')
    if fachwerk:
        mb = M.holz('nuss', deck=0.7)
        for fx in (-w / 2 + 0.04, w / 2 - 0.04, 0):
            klotz(0.07, 0.04, h, mb, (fx, -d / 2 - 0.012, 0), r=0.01)
        klotz(w, 0.04, 0.07, mb, (0, -d / 2 - 0.012, h - 0.07), r=0.01)
    if kamin:
        klotz(0.2, 0.2, hd * 0.75, M.holz('#a8785a', deck=0.8), (w * 0.28, d * 0.2, h + hd * 0.3), r=0.03, name='kamin')
        if schnee:
            knubbel(0.13, M.wolle('schnee'), (w * 0.28, d * 0.2, h + hd * 1.07), s=(1, 1, 0.5), staerke=0.15)
    if schnee:
        _schneedecke(w, d, hd, h)
    if licht:
        BU.melde_licht((w * 0.2, -d / 2 - 0.5, h * 0.45), (1.0, 0.7, 0.36), 14.0)


def turm(h=2.4, w=0.8, wand='creme', dach='krapp', glocke=True, schnee=False, licht=False):
    """Kirchturm / Kapelle mit Glockenstube."""
    klotz(w, w, h, M.holz(wand, deck=0.8), r=0.05)
    n = 4
    v = [(-w * .6, -w * .6, h), (w * .6, -w * .6, h), (w * .6, w * .6, h), (-w * .6, w * .6, h), (0, 0, h + w * 1.5)]
    o = netz('turmdach', v, [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4), (3, 2, 1, 0)], M.holz(dach, deck=0.85))
    fase(o, 0.04)
    klotz(0.3, 0.05, 0.42, M.matt('#3a3028'), (0, -w / 2 - 0.005, h * 0.7), r=0.02)
    if glocke:
        mit(glocke_, 0, -w / 2 - 0.04, h * 0.72, 0.5)
    klotz(0.26, 0.05, 0.5, M.holz('nuss', deck=0.7), (0, -w / 2 - 0.01, 0), r=0.02)
    if licht:
        klotz(0.2, 0.05, 0.26, M.papier('#f6d58e', 2.2), (0, -w / 2 - 0.01, h * 0.4), r=0.02)
    if schnee:
        knubbel(0.16, M.wolle('schnee'), (0, 0, h + w * 1.45), s=(1, 1, 1.3), staerke=0.1)
    kugel(0.05, M.gold(), (0, 0, h + w * 1.55))


def glocke_(col='gold'):
    prof = rund([(0.3, 0.0), (0.26, 0.06), (0.17, 0.3), (0.13, 0.48), (0.05, 0.56), (0.0, 0.57)], 4)
    dreh(prof, M.gold(col), seg=20)
    kugel(0.06, M.gold(col), (0, 0, 0.02))


def _pultdach(w, d, z_vorn, z_hinten, mat, ueber=0.15, dick=0.09, schnee=False):
    """Schräges Brettdach: vorn hoch, hinten tief."""
    x = w / 2 + ueber; y0 = -d / 2 - ueber; y1 = d / 2 + ueber
    v = [(-x, y0, z_vorn), (x, y0, z_vorn), (x, y1, z_hinten), (-x, y1, z_hinten),
         (-x, y0, z_vorn + dick), (x, y0, z_vorn + dick), (x, y1, z_hinten + dick), (-x, y1, z_hinten + dick)]
    f = [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    fase(netz('pultdach', v, f, mat), 0.03)
    if schnee:
        n = 12; vv = []; ff = []
        for i in range(n + 1):
            for j in range(7):
                t = j / 6.0; u = -x - 0.03 + (2 * x + 0.06) * i / n
                zz = z_vorn + (z_hinten - z_vorn) * t + dick + 0.05 + 0.03 * math.sin(i * 1.9 + j * 1.3)
                if j in (0, 6) or i in (0, n):
                    zz -= 0.05
                if j == 0:
                    zz -= 0.05 * (math.sin(i * 2.3) + 1)
                vv.append((u, y0 - 0.03 + (y1 - y0 + 0.06) * t, zz))
        for i in range(n):
            for j in range(6):
                a = i * 7 + j
                ff.append((a, a + 7, a + 8, a + 1))
        o = netz('dachschnee', vv, ff, M.wolle('schnee'))
        m = o.modifiers.new('dick', 'SOLIDIFY'); m.thickness = 0.08; m.offset = 1.0


def stall(w=2.2, d=1.2, h=1.0, stern_=True, stroh=True, licht=True, schnee=True):
    """Offener Holzstall mit Pultdach (vorn hoch); Laterne innen, Stern über dem Dach."""
    mw = M.holz('#b58c5e', 'buche', deck=0.5)
    md = M.holz('#8a5f40', 'buche', deck=0.6)
    hv = h + 0.5
    klotz(w, 0.1, h, mw, (0, d / 2, 0), r=0.03, name='rueckwand')
    for sg in (-1, 1):
        # Seitenwand als schräge Platte (in der yz-Ebene)
        o = platte([(-d / 2, 0), (d / 2, 0), (d / 2, h), (-d / 2, hv - 0.06)], 0.1, mw, rund_w=0.02)
        o.rotation_euler = (0, 0, math.pi / 2)
        o.location = (sg * (w / 2 - 0.05), 0, 0)
        klotz(0.13, 0.13, hv, md, (sg * (w / 2 - 0.05), -d / 2, 0), r=0.03, name='pfosten')
    for i in range(1, 8):
        klotz(0.012, 0.02, h - 0.1, M.matt('#5a4030'), (-w / 2 + i * w / 8, d / 2 - 0.055, 0.05), r=0)
    _pultdach(w, d, hv, h, md, schnee=schnee)
    if stroh:
        knubbel(1.0, M.wolle('stroh', '#c9a85e'), (0, 0.05, 0.0), s=(w * 0.42, d * 0.42, 0.09), staerke=0.3, freq=3.0, name='stroh')
    if licht:
        mit(laterne, w * 0.3, -0.05, hv - 0.62, 0.4, haengt=True)
        BU.melde_licht((0, -0.2, h * 0.7), (1.0, 0.66, 0.32), 60.0)
    if stern_:
        stab((0, -d / 2 - 0.1, hv), (0, -d / 2 - 0.1, hv + 0.45), 0.02, M.holz('nuss'))
        mit(stern, 0, -d / 2 - 0.1, hv + 0.8, 1.0, r=0.42, zacken=8, schweif=True)


def krippe(kind_=True):
    mk = M.holz('#9a7048', 'buche', deck=0.5)
    for sg in (-1, 1):
        klotz(0.07, 0.36, 0.4, mk, (sg * 0.26, 0, 0), rot=(0, sg * -0.0, 0), r=0.02)
    klotz(0.6, 0.3, 0.07, mk, (0, 0, 0.16), r=0.02)
    knubbel(1.0, M.wolle('stroh', '#c9a85e'), (0, 0, 0.27), s=(0.3, 0.15, 0.07), staerke=0.3, freq=4.0)
    if kind_:
        kugel(0.09, M.holz(None, 'ahorn'), (-0.16, 0, 0.38))
        kugel(1.0, M.filz('weiss', grob=0.6), (0.06, 0, 0.36), s=(0.2, 0.1, 0.09))
        torus(0.1, 0.012, M.gold(), (-0.16, 0.02, 0.38), rot=(math.pi / 2, 0, 0))


# ================================================================ Licht: Kerze, Laterne, Feuer, Stern, Sonne, Mond
def _flamme(h=0.2, stark=14.0):
    prof = rund([(0.0, 0.0), (0.045, 0.03), (0.055, 0.08), (0.03, 0.15), (0.0, 0.22)], 4)
    dreh([(r * h / 0.2, z * h / 0.2) for r, z in prof], M.licht('#ffb04a', stark), seg=12, name='flamme')
    dreh([(r * h / 0.2 * 0.5, z * h / 0.2 * 0.55 + 0.01) for r, z in prof], M.licht('#fff0c0', stark * 2.2), seg=10, name='flammkern')


def kerze(h=0.7, r=0.085, col='honig', brennt=True, watt=28.0, teller=True):
    """Bienenwachskerze."""
    prof = [(0.0, 0.0), (r, 0.0), (r, h - 0.03), (r * 0.8, h), (r * 0.3, h - 0.015), (0.0, h - 0.02)]
    dreh(prof, M.wachs(col), seg=20, name='kerze')
    stab((0, 0, h - 0.02), (0, 0, h + 0.05), 0.008, M.matt('kohle'))
    if teller:
        dreh(rund([(0.0, 0.0), (r * 2.0, 0.0), (r * 2.3, 0.03), (r * 2.1, 0.045), (0.0, 0.03)], 3), M.holz(None, 'buche'), seg=24, name='teller')
    if brennt:
        with gruppe('fl', (0, 0, h + 0.03)):
            _flamme(0.2)
        if watt:
            BU.melde_licht((0, -0.02, h + 0.2), (1.0, 0.62, 0.28), watt)


def laterne(h=0.9, col='#f6cf86', haengt=False, stock=False, form='eckig', glut=3.0, watt=22.0):
    """Laterne: eckig (Holzrahmen) oder 'rund' (Papierlaterne am Stock, Sankt Martin)."""
    mh = M.holz('nuss', deck=0.7)
    if form == 'rund':
        kugel(0.3 * h, M.papier(col, glut), (0, 0, 0.5 * h), s=(1, 1, 1.08))
        zyl(0.14 * h, 0.03, mh, (0, 0, 0.5 * h + 0.3 * h))
        zyl(0.14 * h, 0.03, mh, (0, 0, 0.5 * h - 0.33 * h))
        if stock:
            stab((0, 0, 0.83 * h), (0.0, 0.0, 1.0 * h), 0.008, M.matt('kohle'))
            stab((0, 0, 1.0 * h), (-0.5 * h, 0.0, 0.75 * h), 0.02, mh)
        BU.melde_licht((0, -0.35 * h, 0.5 * h), (1.0, 0.68, 0.34), watt)
        return
    w = 0.42 * h
    klotz(w * 1.15, w * 1.15, 0.07 * h, mh, r=0.02)
    for sx in (-1, 1):
        for sy in (-1, 1):
            klotz(0.045 * h, 0.045 * h, 0.62 * h, mh, (sx * w / 2, sy * w / 2, 0.06 * h), r=0.01)
    klotz(w * 0.9, w * 0.9, 0.58 * h, M.papier(col, glut), (0, 0, 0.08 * h), r=0.01, name='laternenlicht')
    v = [(-w * .68, -w * .68, 0.68 * h), (w * .68, -w * .68, 0.68 * h), (w * .68, w * .68, 0.68 * h), (-w * .68, w * .68, 0.68 * h), (0, 0, 0.92 * h)]
    fase(netz('laternendach', v, [(0, 1, 4), (1, 2, 4), (2, 3, 4), (3, 0, 4), (3, 2, 1, 0)], mh), 0.02)
    torus(0.07 * h, 0.012 * h, M.matt('kohle'), (0, 0, 0.95 * h), rot=(math.pi / 2, 0, 0), seg=16, seg2=6)
    if haengt:
        stab((0, 0, 1.0 * h), (0, 0, 1.5 * h), 0.008, M.matt('kohle'))
    BU.melde_licht((0, -w * 0.9, 0.4 * h), (1.0, 0.68, 0.34), watt)


def feuer(r=0.4, watt=120.0, steine=True):
    """Lagerfeuer: Scheite, Flammen, Steinring."""
    mh = M.holz('#6a4a34', 'buche', deck=0.6)
    for i in range(5):
        a = i * 2 * math.pi / 5 + 0.3
        stab((math.cos(a) * r * 0.95, math.sin(a) * r * 0.95, 0.04), (-math.cos(a) * r * 0.25, -math.sin(a) * r * 0.25, 0.3), 0.055, mh, seg=8)
    for i, (dx, dy, hh, c, st) in enumerate(((0, 0, 0.75, '#ff9a3a', 9.0), (-0.12, 0.05, 0.5, '#ff7a2a', 7.0), (0.13, -0.03, 0.55, '#ffb84a', 9.0), (0.02, -0.1, 0.4, '#ffd070', 12.0))):
        prof = rund([(0.0, 0.0), (0.13, 0.06), (0.15, 0.2), (0.09, 0.5), (0.03, 0.8), (0.0, 1.0)], 4)
        dreh([(rr * r / 0.4 * (0.7 + 0.3 * hh), z * hh * r / 0.4) for rr, z in prof], M.licht(c, st), seg=12, loc=(dx, dy, 0.1), rot=(0.1 * (i - 1), 0.08 * (i - 2), 0), name='flamme')
    if steine:
        for i in range(9):
            a = i * 2 * math.pi / 9
            knubbel(0.11 * r / 0.4, M.stein(), (math.cos(a) * r * 1.3, math.sin(a) * r * 1.3, 0.04), s=(1, 1, 0.7), seed=i, sub=2)
    BU.melde_licht((0, -0.1, 0.55), (1.0, 0.55, 0.2), watt)


def _sternpoly(r, zacken, innen):
    P = []
    for i in range(zacken * 2):
        a = math.pi / 2 + math.pi * i / zacken
        rr = r if i % 2 == 0 else r * innen
        P.append((rr * math.cos(a), rr * math.sin(a)))
    return P


def stern(r=0.3, zacken=5, innen=None, col='gold', schweif=False, dicke=None, leuchtet=0.0):
    """Stern aus Goldpapier (steht in der xz-Ebene, Mitte bei z = 0)."""
    innen = innen or (0.45 if zacken == 5 else 0.55)
    mat = M.gold(col)
    platte(_sternpoly(r, zacken, innen), dicke or r * 0.16, mat, rund_w=r * 0.04, seg=2)
    if zacken >= 8:
        o = platte(_sternpoly(r * 0.62, zacken, innen), (dicke or r * 0.16) * 1.6, M.gold('#ecd28a'), rund_w=r * 0.03, seg=2)
        o.rotation_euler = (0, math.pi / zacken, 0)
    if schweif:
        platte([(-r * 0.25, -r * 0.1), (-r * 2.6, -r * 1.25), (-r * 2.2, -r * 0.75), (-r * 2.9, -r * 0.6), (-r * 0.2, r * 0.25)], r * 0.1, mat, rund_w=r * 0.03, seg=2)
    if leuchtet:
        BU.melde_licht((0, -0.4, 0), (1.0, 0.8, 0.5), leuchtet)


def mond(r=0.6, col='#ecd9a0', voll=False):
    if voll:
        dreh(rund([(0.0, -0.06), (r, -0.05), (r, 0.05), (0.0, 0.06)], 3), M.holz(col, 'ahorn', deck=0.75), seg=40, rot=(math.pi / 2, 0, 0))
        return
    P = [(-r * math.cos(t), r * math.sin(t)) for t in np.linspace(math.radians(-110), math.radians(110), 36)]
    P += [(0.75 * r + 1.025 * r * math.cos(t), 1.025 * r * math.sin(t)) for t in np.linspace(math.radians(113.5), math.radians(246.5), 30)[1:-1]]
    platte(P, r * 0.2, M.holz(col, 'ahorn', deck=0.75), rund_w=r * 0.05)


def sonne(r=0.7, col='sonne', strahlen=12):
    platte(_sternpoly(r * 1.45, strahlen, 0.7), r * 0.14, M.holz('gold', 'ahorn', deck=0.8), rund_w=r * 0.04, seg=2)
    dreh(rund([(0.0, -0.09), (r, -0.07), (r, 0.07), (0.0, 0.09)], 3), M.holz(col, 'ahorn', deck=0.8), seg=40, rot=(math.pi / 2, 0, 0), s=(1, 1, 1))


def wolke(w=1.6, col='wolle'):
    """Wolke aus Märchenwolle (hängt am Himmel)."""
    for i, (dx, dz, rr) in enumerate(((0, 0, 0.42), (-0.5, -0.06, 0.32), (0.5, -0.05, 0.34), (0.22, 0.16, 0.3), (-0.25, 0.14, 0.28), (-0.85, -0.12, 0.2), (0.86, -0.1, 0.2))):
        knubbel(rr * w / 1.6, M.wolle(col), (dx * w / 1.6, 0, dz * w / 1.6), s=(1.15, 0.6, 0.8), staerke=0.22, freq=2.5, seed=i)


# ================================================================ Naturschätze
def wollflocke(r=0.3, col='schnee', flach_=0.55, saat=0):
    knubbel(r, M.wolle(col), (0, 0, r * flach_ * 0.6), s=(1, 1, flach_), staerke=0.28, freq=2.2, seed=saat)


def steine(n=3, r=0.16, col='stein', saat=0):
    rr = random.Random(saat)
    for i in range(n):
        a = rr.uniform(0, 6.28); d = rr.uniform(0, r * 1.6) if i else 0
        q = r * rr.uniform(0.55, 1.0)
        knubbel(q, M.stein(col), (math.cos(a) * d, math.sin(a) * d, q * 0.5), s=(1.15, 0.95, 0.7), staerke=0.3, freq=1.6, seed=saat + i, sub=2)


def kristall(h=0.5, col='#d9c9ea', n=3, saat=0):
    rr = random.Random(saat)
    for i in range(n):
        hh = h * (1.0 if i == 0 else rr.uniform(0.45, 0.75)); r = hh * 0.2
        v = []
        for k in range(6):
            a = math.pi * k / 3
            v.append((r * math.cos(a), r * math.sin(a), 0)); v.append((r * math.cos(a), r * math.sin(a), hh * 0.72))
        v.append((0, 0, hh))
        f = [(2 * k, 2 * ((k + 1) % 6), 2 * ((k + 1) % 6) + 1, 2 * k + 1) for k in range(6)] + [(2 * k + 1, 2 * ((k + 1) % 6) + 1, 12) for k in range(6)]
        o = netz('kristall', v, f, M.kristall(col), glatt=False)
        if i:
            a = rr.uniform(0, 6.28)
            setz(o, (math.cos(a) * r * 2.2, math.sin(a) * r * 2.2, 0), (rr.uniform(-0.4, 0.4), rr.uniform(-0.4, 0.4), 0))


def zapfen(h=0.35):
    prof = rund([(0.0, 0.0), (0.4, 0.05), (0.5, 0.3), (0.4, 0.62), (0.2, 0.9), (0.0, 1.0)], 4)
    o = dreh([(r * h * 0.75, z * h) for r, z in prof], M.holz('#7a5a3c', 'nuss', deck=0.5), seg=16, rot=(1.3, 0, 0.6), loc=(0, 0, h * 0.3))
    for i in range(7):
        t = torus(h * 0.36 * math.sin(math.pi * (i + 1) / 9) + 0.02, 0.02, M.holz('#8a6a48', 'nuss'), seg=14, seg2=5)
        t.parent = o
        t.location = (0, 0, h * (i + 0.6) / 8)


def nuesse(n=3, col='#b08a5a', saat=0):
    rr = random.Random(saat)
    for i in range(n):
        a = rr.uniform(0, 6.28); d = 0.12 * i
        knubbel(0.075, M.holz(col, 'buche', deck=0.6), (math.cos(a) * d, math.sin(a) * d, 0.06), s=(1, 0.85, 0.85), staerke=0.08, freq=6.0, seed=i, sub=2)


def moos(r=0.3, saat=0):
    knubbel(r, M.wolle('#6f8048', '#56683a'), (0, 0, r * 0.2), s=(1, 1, 0.45), staerke=0.35, freq=2.5, seed=saat)


def baumstumpf(r=0.28, h=0.3):
    zyl(r, h, M.holz('#8a6a4a', 'buche', deck=0.4), r2=r * 0.92, kante=0.03)
    for i in range(3):
        torus(r * (0.25 + 0.2 * i), 0.006, M.matt('#6a4a30'), (0, 0, h + 0.002), seg=24, seg2=4)


def holzstapel(n=4):
    mh = M.holz('#9a7450', 'buche', deck=0.4)
    k = 0
    for row in range(3):
        for i in range(n - row):
            zyl(0.1, 0.7, mh, ((i - (n - row - 1) / 2) * 0.21, 0.35, 0.1 + row * 0.18), rot=(math.pi / 2, 0, 0), seg=12, kante=0.02)


# ================================================================ Zaun, Brunnen, Brücke, Bank
def zaun(n=5, ab=0.36, h=0.5, col=None):
    mh = M.holz(col, 'buche') if col else M.holz(None, 'buche')
    for i in range(n):
        klotz(0.08, 0.07, h, mh, ((i - (n - 1) / 2) * ab, 0, 0), r=0.02)
    for z in (h * 0.35, h * 0.72):
        klotz((n - 1) * ab + 0.2, 0.04, 0.06, mh, (0, -0.04, z), r=0.015)


def brunnen(dach=True, schnee=False):
    prof = rund([(0.36, 0.0), (0.5, 0.0), (0.52, 0.05), (0.5, 0.42), (0.44, 0.46), (0.36, 0.44), (0.36, 0.1)], 2)
    dreh(prof, M.stein('#a39c90'), seg=28, name='brunnenring')
    zyl(0.36, 0.02, M.wasser('#3f5f80'), (0, 0, 0.3))
    if dach:
        mh = M.holz('nuss', deck=0.6)
        for sg in (-1, 1):
            klotz(0.08, 0.08, 1.15, mh, (sg * 0.5, 0, 0), r=0.02)
        stab((-0.5, 0, 0.85), (0.5, 0, 0.85), 0.035, mh)
        _dach(1.1, 0.5, 0.28, M.holz('krapp', deck=0.85), 1.12, ueber=0.1)
        if schnee:
            _schneedecke(1.1, 0.5, 0.28, 1.12, ueber=0.1)
        stab((0.1, 0, 0.85), (0.1, 0, 0.6), 0.008, M.matt('kohle'))
        zyl(0.09, 0.14, M.holz(None, 'buche'), (0.1, 0, 0.46), r2=0.11)


def bruecke(l=1.8, b=0.7, h=0.45, gelaender=True):
    P = [(-l / 2, 0), (-l / 2, 0.1)]
    for t in np.linspace(0, 1, 14):
        P.append((-l / 2 + 0.1 + (l - 0.2) * t, 0.1 + h * math.sin(math.pi * t) ** 0.8))
    P += [(l / 2, 0.1), (l / 2, 0)]
    for t in np.linspace(1, 0, 12):
        P.append((-l * 0.32 + l * 0.64 * t, (h - 0.12) * math.sin(math.pi * t) ** 0.7 - 0.02))
    platte(P, b, M.holz(None, 'buche'), rund_w=0.03)
    if gelaender:
        mh = M.holz('nuss', deck=0.6)
        for sy in (-1, 1):
            for t in (0.2, 0.5, 0.8):
                x = -l / 2 + l * t; z = 0.1 + h * math.sin(math.pi * t) ** 0.8
                klotz(0.06, 0.06, 0.32, mh, (x, sy * (b / 2 - 0.05), z - 0.03), r=0.015)
            stab((-l * 0.3, sy * (b / 2 - 0.05), 0.1 + h * 0.83 + 0.2), (l * 0.3, sy * (b / 2 - 0.05), 0.1 + h * 0.83 + 0.2), 0.025, mh)


def bank(l=0.9):
    mh = M.holz(None, 'buche')
    klotz(l, 0.28, 0.06, mh, (0, 0, 0.26), r=0.02)
    for sg in (-1, 1):
        klotz(0.07, 0.24, 0.26, mh, (sg * (l / 2 - 0.1), 0, 0), r=0.02)


def tisch(l=1.1, b=0.6, h=0.5, decke=None):
    mh = M.holz(None, 'buche')
    klotz(l, b, 0.07, mh, (0, 0, h - 0.07), r=0.02)
    for sx in (-1, 1):
        for sy in (-1, 1):
            klotz(0.07, 0.07, h - 0.07, mh, (sx * (l / 2 - 0.08), sy * (b / 2 - 0.08), 0), r=0.015)
    if decke:
        klotz(l * 0.7, b + 0.03, 0.02, M.filz(decke, grob=0.6), (0, 0, h), r=0.008)


def lichterbaum(h=2.6):
    """Tanne mit Bienenwachskerzen und Stern."""
    tanne(h, schnee=True)
    w = 0.34 * h
    for (fx, fz) in ((-0.8, 0.2), (0.8, 0.2), (-0.5, 0.45), (0.5, 0.45), (-0.25, 0.68), (0.25, 0.68), (0.0, 0.3)):
        mit(kerze, fx * w, -0.17, fz * h, 0.42, h=0.4, teller=False, watt=0)
    mit(stern, 0, 0, h + 0.15, 1.0, r=0.2)
    BU.melde_licht((0, -0.6, h * 0.45), (1.0, 0.66, 0.32), 30.0)


# ================================================================ Blumen, Laub, Pilze (Filz und Holz)
BLUMEN = {
    #  name: (Höhe, Kopf-Form, Größe, Farben, Mitte)
    'schneegloeckchen': (0.26, 'glocke', 0.06, ['weiss'], None),
    'maerzenbecher': (0.3, 'glocke', 0.075, ['weiss'], 'gelb'),
    'krokus': (0.17, 'kelch', 0.075, ['lavendel', 'flieder', 'gelb', 'weiss'], None),
    'tulpe': (0.34, 'kelch', 0.09, ['mohn', 'gelb', 'rose'], None),
    'loewenzahn': (0.22, 'scheibe', 0.085, ['gelb', '#e9c13a'], None),
    'pusteblume': (0.3, 'ball', 0.085, ['weiss'], None),
    'mohn': (0.42, 'scheibe', 0.12, ['mohn', '#cf5a3a'], 'schwarz'),
    'kamille': (0.3, 'scheibe', 0.08, ['weiss'], 'gelb'),
    'gaensebluemchen': (0.14, 'scheibe', 0.06, ['weiss', '#f1d9d9'], 'gelb'),
    'johanniskraut': (0.36, 'scheibe', 0.07, ['gelb'], '#e9a13a'),
    'kornblume': (0.42, 'scheibe', 0.085, ['#5a78b0', 'waid'], None),
    'lavendel': (0.34, 'aehre', 0.05, ['lavendel', '#7f72a8'], None),
    'ringelblume': (0.3, 'scheibe', 0.09, ['orange', '#e2a13a'], 'braun'),
    'rose': (0.4, 'ball', 0.08, ['#c96a6a', 'rose', '#b84a52'], None),
    'veilchen': (0.12, 'scheibe', 0.055, ['#6f5a9a', 'lavendel'], 'gelb'),
    'primel': (0.14, 'scheibe', 0.065, ['#ecd66a', 'gelb'], '#e2a13a'),
    'sonnenblume': (1.25, 'sonne', 0.26, ['#e9bd3a'], '#5a3d26'),
    'aehre': (0.6, 'aehre', 0.045, ['korn', 'stroh'], None),
    'schilf': (0.95, 'kolben', 0.05, ['#6a4a30'], None),
    'erdbeere': (0.1, 'ball', 0.055, ['#c23b32'], None),
}
WIESE = {'winter': ['schneegloeckchen'], 'fruehling': ['krokus', 'gaensebluemchen', 'primel', 'veilchen', 'loewenzahn'],
         'sommer': ['mohn', 'kamille', 'kornblume', 'ringelblume', 'gaensebluemchen'], 'herbst': ['ringelblume', 'gaensebluemchen']}


def blume(art='krokus', saat=0, h=None, col=None):
    r = random.Random(saat)
    hh, form, g, cols, mitte = BLUMEN[art]
    hh = (h or hh) * r.uniform(0.85, 1.15)
    col = col or r.choice(cols)
    gruen = M.filz('#6a8a48', grob=0.5)
    nx, ny = r.uniform(-0.05, 0.05), r.uniform(-0.05, 0.02)
    top = (nx * hh * 2, ny * hh * 2, hh)
    stab((0, 0, 0), top, 0.014 + 0.01 * hh, gruen, seg=6)
    mf = M.filz(col, grob=0.4)
    if form != 'kolben' and art not in ('aehre',):
        for sg in (-1, 1):
            kugel(1.0, gruen, (sg * 0.035, 0, hh * 0.22), s=(0.035 + hh * 0.04, 0.018, 0.025 + hh * 0.16), seg=8).rotation_euler = (0, sg * 0.5, r.uniform(-0.5, 0.5))
    if form == 'glocke':
        stab(top, (top[0] + 0.05, top[1] - 0.03, hh - 0.01), 0.008, gruen, seg=5)
        dreh(rund([(0.0, 0.0), (0.5, -0.2), (0.62, -0.75), (0.5, -1.0), (0.0, -0.6)], 3)[::-1] if False else [(0.0, -0.55 * g * 2), (0.55 * g, -g * 2), (0.62 * g, -0.75 * g * 2), (0.4 * g, -0.1 * g), (0.0, 0.0)], mf, seg=10, loc=(top[0] + 0.05, top[1] - 0.03, hh - 0.01))
        if mitte:
            kugel(g * 0.3, M.filz(mitte, grob=0.4), (top[0] + 0.05, top[1] - 0.03, hh - 0.01 - g * 1.9), seg=8)
    elif form == 'kelch':
        dreh(rund([(0.0, 0.0), (0.6 * g, 0.3 * g), (0.85 * g, 1.3 * g), (0.5 * g, 2.3 * g), (0.0, 1.7 * g)], 3), mf, seg=10, loc=top)
    elif form == 'ball':
        if art == 'pusteblume':
            knubbel(g, M.wolle('weiss'), (top[0], top[1], hh + g * 0.5), staerke=0.15, freq=5.0, sub=2)
        else:
            kugel(g, mf, (top[0], top[1], hh + g * 0.4), seg=12)
    elif form == 'aehre':
        for i in range(5):
            kugel(g * (1.0 - 0.12 * i), mf, (top[0], top[1], hh * (0.72 + 0.085 * i)), s=(1, 1, 1.5), seg=8)
    elif form == 'kolben':
        zyl(g, hh * 0.24, M.filz(col, grob=0.5), (top[0] * 0.85, top[1] * 0.85, hh * 0.72), seg=10, kante=0.02)
    elif form in ('scheibe', 'sonne'):
        with gruppe('kopf', top, 0.0, 1.0) as k:
            if form == 'sonne':
                o = platte(_sternpoly(g, 14, 0.62), 0.035, M.filz(col, grob=0.5), rund_w=0.01, seg=1)
                o.rotation_euler = (math.pi / 2, 0, 0)
            else:
                n = 7
                for i in range(n):
                    a = 2 * math.pi * i / n
                    kugel(1.0, mf, (math.cos(a) * g * 0.6, math.sin(a) * g * 0.6, 0), s=(g * 0.55, g * 0.55, g * 0.22), seg=8)
            kugel(1.0, M.filz(mitte or col, grob=0.4), (0, 0, g * 0.1), s=(g * 0.5, g * 0.5, g * 0.3), seg=10)
        k.rotation_euler = (-0.75 if form == 'sonne' else r.uniform(-0.6, -0.2), r.uniform(-0.3, 0.3), 0)


def blumen(art=None, n=6, radius=0.3, saat=0, zeit='fruehling', col=None, h=None, gross=1.7):
    """Büschel Filzblumen. art = Name aus BLUMEN, Liste von Namen oder None (Wiesenmischung der Jahreszeit)."""
    r = random.Random(saat)
    arten = [art] if isinstance(art, str) else (art or WIESE.get(zeit, WIESE['fruehling']))
    for i in range(n):
        a = r.uniform(0, 6.28); d = radius * math.sqrt(r.uniform(0, 1))
        with gruppe('blume', (math.cos(a) * d, math.sin(a) * d, 0), r.uniform(-0.6, 0.6), r.uniform(0.85, 1.2) * gross):
            blume(r.choice(arten), r.randint(0, 9999), h=h, col=col)


def laub(n=7, radius=0.35, saat=0, farben=None):
    r = random.Random(saat)
    farben = farben or ['#c9743a', '#b5503a', '#d6a03e', '#a8622f', '#c98f3a', '#8a5a36']
    for i in range(n):
        a = r.uniform(0, 6.28); d = radius * math.sqrt(r.uniform(0, 1))
        o = kugel(1.0, M.filz(r.choice(farben), grob=0.5), (math.cos(a) * d, math.sin(a) * d, 0.02 + 0.01 * i), s=(0.11, 0.065, 0.018), seg=8)
        o.rotation_euler = (r.uniform(-0.3, 0.3), r.uniform(-0.3, 0.3), r.uniform(0, 3.14))


def laubhaufen(r=0.5, saat=0):
    knubbel(r, M.filz('#b5703a', '#8a5a36'), (0, 0, r * 0.2), s=(1, 1, 0.5), staerke=0.3, freq=2.5, seed=saat)
    mit(laub, 0, 0, r * 0.38, 1.0, n=14, radius=r * 0.8, saat=saat)
    mit(laub, 0, 0, 0, 1.0, n=10, radius=r * 1.3, saat=saat + 1)


def pilz(art='fliegenpilz', h=0.34):
    hut = {'fliegenpilz': 'rot', 'steinpilz': '#8a5a36', 'pfifferling': '#e2a13a'}[art]
    dreh(rund([(0.0, 0.0), (0.3 * h, 0.0), (0.26 * h, 0.1 * h), (0.2 * h, 0.6 * h), (0.0, 0.62 * h)], 3), M.holz(None, 'ahorn'), seg=14)
    dreh(rund([(0.0, 0.5 * h), (0.62 * h, 0.5 * h), (0.64 * h, 0.6 * h), (0.42 * h, 0.9 * h), (0.0, 1.0 * h)], 4), M.holz(hut, deck=0.92), seg=18)
    if art == 'fliegenpilz':
        for i in range(7):
            a = i * 2.4; q = 0.25 + 0.3 * ((i * 37) % 10) / 10
            kugel(0.045 * h + 0.008, M.matt('weiss', 0.6), (math.cos(a) * q * h, math.sin(a) * q * h, h * (0.99 - 0.55 * q * q) - 0.005), seg=8)


def pilze(art='fliegenpilz', n=3, saat=0):
    r = random.Random(saat)
    for i in range(n):
        a = i * 2.2 + r.uniform(0, 1); d = 0.0 if i == 0 else r.uniform(0.2, 0.36)
        mit(pilz, math.cos(a) * d, math.sin(a) * d, 0, 1.0, art=art, h=r.uniform(0.22, 0.4) if i else 0.42)


# ================================================================ Körbe, Vorräte, Geräte
def haufen(col='rot', n=7, r=0.07, breit=0.2, saat=0, art='holz', form=(1, 1, 1)):
    """Häufchen Kugeln: Äpfel, Kartoffeln, Eier, Nüsse, Kastanien …  col = Farbe oder Liste."""
    rr = random.Random(saat)
    cols = col if isinstance(col, (list, tuple)) else [col]
    for i in range(n):
        a = rr.uniform(0, 6.28); d = breit * math.sqrt(rr.uniform(0, 1)) * (0.4 if i >= n * 0.6 else 1.0)
        z = r * 0.9 + (r * 1.5 if i >= n * 0.6 else 0)
        c = rr.choice(cols)
        m = M.filz(c, grob=0.5) if art == 'filz' else M.holz(c, deck=0.93)
        o = kugel(r * rr.uniform(0.85, 1.12), m, (math.cos(a) * d, math.sin(a) * d, z), s=form, seg=12)
        o.rotation_euler = (rr.uniform(-0.5, 0.5), rr.uniform(-0.5, 0.5), rr.uniform(0, 3))


INHALT = {
    'aepfel': (['#b8452f', '#c9643a', '#c9a83a', '#a8b04a'], 9, 0.085, (1, 1, 0.9)), 'kartoffeln': (['#b08a5a', '#a07a4a'], 10, 0.08, (1.3, 1, 0.85)),
    'eier': (['#c98a6a', '#d9c15a', '#8fa3bf', '#a8b872', '#c9836b', '#b9a9c9'], 9, 0.07, (0.8, 0.8, 1.05)), 'nuesse': (['#9a7448', '#b08a5a'], 12, 0.06, (1, 1, 0.9)),
    'kastanien': (['#7a4630', '#8a5236'], 12, 0.065, (1, 1, 0.8)), 'erdbeeren': (['#c23b32', '#b23f33'], 14, 0.055, (1, 1, 1.15)),
    'pflaumen': (['#6f4a66', '#5a4a7a'], 11, 0.06, (0.9, 0.9, 1.15)), 'trauben': (['#6f4a66', '#7a5a8a', '#8a9a52'], 16, 0.05, (1, 1, 1)),
    'brot': (['#c9954f', '#b8803f'], 4, 0.14, (1.5, 1, 0.75)), 'wolle': (['wolle', 'schnee', '#d9cdb8'], 6, 0.13, (1, 1, 0.85)),
    'pilze': (['#8a5a36', 'rot', '#e2a13a'], 8, 0.07, (1, 1, 0.7)), 'kraeuter': (['#7f9a5a', '#6f8a4a', 'lavendel'], 9, 0.08, (1, 1, 1.4)),
    'kuerbis': (['#d98a3a', '#cf7d3a'], 3, 0.16, (1, 1, 0.75)), 'zapfen': (['#7a5a3c'], 8, 0.07, (0.8, 0.8, 1.3)), 'plaetzchen': (['#d9b070', '#c99a5a'], 10, 0.07, (1, 1, 0.3)),
    'blumen': (['mohn', 'gelb', 'kornblume', 'weiss', 'rose'], 10, 0.07, (1, 1, 0.8)), 'birnen': (['#b8a84a', '#c9b45a'], 8, 0.075, (0.85, 0.85, 1.2)),
    'heu': (['stroh'], 5, 0.14, (1, 1, 0.7)), 'eicheln': (['#9a7a48', '#7a6a3c'], 12, 0.05, (0.8, 0.8, 1.2)), 'honig': (['honig'], 5, 0.09, (1, 1, 1.2)),
    'ruebe': (['#cf7d3a', '#d98f52'], 8, 0.06, (0.7, 0.7, 1.6)), 'kohl': (['#8fae7a', '#a8c08a'], 4, 0.14, (1, 1, 0.85)),
}


def vorrat(was='aepfel', n=None, breit=0.22, saat=0):
    """Häufchen von etwas (siehe INHALT) direkt auf dem Boden."""
    cols, nn, r, form = INHALT[was]
    haufen(cols, n or nn, r, breit, saat, art='filz' if was in ('wolle', 'heu', 'kraeuter', 'blumen') else 'holz', form=form)


def korb(inhalt=None, r=0.3, henkel=True, saat=0, col='#c9a468'):
    """Geflochtener Korb, optional gefüllt (inhalt siehe INHALT)."""
    mk = M.holz(col, 'buche', deck=0.6)
    prof = rund([(0.0, 0.0), (r * 0.7, 0.0), (r * 0.95, r * 0.5), (r, r * 0.95), (r * 0.9, r * 0.95), (r * 0.82, r * 0.5), (r * 0.6, r * 0.12), (0.0, r * 0.1)], 3)
    dreh(prof, mk, seg=24)
    for z in (0.3, 0.55, 0.8):
        torus(r * (0.84 + 0.14 * z), 0.022, mk, (0, 0, r * z), seg=24, seg2=6)
    torus(r * 0.97, 0.035, mk, (0, 0, r * 0.95), seg=24, seg2=8)
    if henkel:
        v = []
        P = [(r * 0.95 * math.cos(t), 0, r * 0.95 + r * 0.95 * math.sin(t)) for t in np.linspace(0, math.pi, 12)]
        for a, b in zip(P[:-1], P[1:]):
            stab(a, b, 0.025, mk, seg=6)
    if inhalt:
        mit(vorrat, 0, 0, r * 0.45, 1.0, was=inhalt, breit=r * 0.6, saat=saat)


def sack(col='#b89a6a', h=0.5, offen=None):
    prof = rund([(0.0, 0.0), (0.26, 0.02), (0.3, 0.2), (0.24, 0.42), (0.1, 0.52), (0.14, 0.6), (0.0, 0.58)], 4)
    dreh([(r * h / 0.5, z * h / 0.5) for r, z in prof], M.filz(col, grob=1.2), seg=18)
    torus(0.1 * h / 0.5, 0.015, M.holz('nuss'), (0, 0, 0.52 * h / 0.5), seg=14, seg2=5)
    if offen:
        mit(vorrat, 0.32, -0.12, 0, 0.8, was=offen, n=5, breit=0.14)


def stiefel(col='krapp'):
    m = M.filz(col, grob=0.6)
    zyl(0.085, 0.3, m, (0, 0, 0.0), seg=14, kante=0.02)
    kugel(1.0, m, (0, -0.07, 0.065), s=(0.085, 0.15, 0.065), seg=12)
    torus(0.085, 0.022, M.wolle('weiss'), (0, 0, 0.3), seg=14, seg2=6)


def fass(h=0.6, r=0.26):
    prof = rund([(0.0, 0.0), (r * 0.8, 0.0), (r, h * 0.5), (r * 0.8, h), (0.0, h)], 5)
    dreh(prof, M.holz('#9a7450', 'buche', deck=0.5), seg=20)
    for z in (0.18, 0.82):
        torus(r * 0.9, 0.014, M.matt('#4a4640', 0.5), (0, 0, h * z), seg=20, seg2=5)


def eimer(col=None):
    zyl(0.1, 0.2, M.holz(col, 'buche') if col else M.holz(None, 'buche'), r2=0.13, seg=14, kante=0.01)


def giesskanne(col='#7f93a8'):
    m = M.matt(col, 0.45)
    zyl(0.14, 0.26, m, r2=0.13, seg=16, kante=0.02)
    stab((0.1, 0, 0.08), (0.36, 0, 0.28), 0.03, m, r2=0.02, seg=8)
    zyl(0.05, 0.02, m, (0.37, 0, 0.27), rot=(0, 0.9, 0), seg=10)
    torus(0.09, 0.016, m, (-0.15, 0, 0.16), rot=(math.pi / 2, 0, 0), seg=14, seg2=6)


def kessel(feuer_=False, col='#4a4640', inhalt=None, dreibein=False):
    """Topf / Kessel; feuer_=True: Feuer darunter, inhalt = Farbe der Flüssigkeit."""
    z0 = 0.26 if feuer_ else 0.0
    prof = rund([(0.0, 0.0), (0.2, 0.0), (0.3, 0.14), (0.3, 0.3), (0.27, 0.34), (0.25, 0.3), (0.24, 0.16), (0.0, 0.08)], 3)
    dreh(prof, M.matt(col, 0.4), seg=20, loc=(0, 0, z0))
    if inhalt:
        zyl(0.25, 0.02, M.matt(inhalt, 0.25), (0, 0, z0 + 0.25), seg=20)
    if feuer_:
        mit(feuer, 0, 0, 0, 0.55, watt=40.0, steine=False)
        for sg in (-1, 1):
            knubbel(0.13, M.stein(), (sg * 0.3, 0, 0.1), s=(0.8, 1.2, 1.0), seed=3 + sg, sub=2)
    if dreibein:
        for i in range(3):
            a = i * 2.094 + 0.5
            stab((math.cos(a) * 0.55, math.sin(a) * 0.55, 0), (0, 0, 1.25), 0.025, M.holz('nuss'), seg=6)
        stab((0, 0, 1.25), (0, 0, z0 + 0.34), 0.008, M.matt('kohle'), seg=5)


def backofen(glut=True, brote=True, schnee=False):
    """Gemauerter Backofen mit Feuerloch."""
    dreh(rund([(0.0, 0.0), (0.62, 0.0), (0.64, 0.3), (0.52, 0.62), (0.28, 0.8), (0.0, 0.84)], 4), M.stein('#b9a995'), seg=24, sy=0.9)
    klotz(0.2, 0.2, 0.5, M.stein('#a39c90'), (0.2, 0.25, 0.6), r=0.03)
    dreh([(0.0, 0.0), (0.22, 0.0), (0.22, 0.06), (0.0, 0.06)], M.matt('#2a2420'), seg=16, rot=(math.pi / 2, 0, 0), loc=(0, -0.53, 0.3), s=(1, 1.15, 1))
    if glut:
        dreh([(0.0, 0.0), (0.16, 0.0), (0.16, 0.02), (0.0, 0.02)], M.licht('#ff8a3a', 5.0), seg=14, rot=(math.pi / 2, 0, 0), loc=(0, -0.575, 0.27), s=(1, 0.9, 1))
        BU.melde_licht((0, -0.85, 0.3), (1.0, 0.55, 0.22), 30.0)
    if schnee:
        knubbel(0.4, M.wolle('schnee'), (0, 0.05, 0.78), s=(1, 1, 0.3), staerke=0.2)
    if brote:
        klotz(0.7, 0.3, 0.05, M.holz(None, 'buche'), (0.75, -0.45, 0.22), r=0.015)
        for sg in (-1, 1):
            klotz(0.05, 0.25, 0.22, M.holz(None, 'buche'), (0.75 + sg * 0.28, -0.45, 0), r=0.015)
        for i in range(3):
            kugel(1.0, M.holz('#c9954f', deck=0.9), (0.53 + i * 0.22, -0.45, 0.33), s=(0.1, 0.13, 0.07), seg=12)


def kachelofen(col='#7f9a8a', bank_=True, glut=True):
    mk = M.holz(col, deck=0.92)
    klotz(0.9, 0.6, 0.75, mk, r=0.05)
    klotz(0.66, 0.46, 0.6, mk, (0, 0.02, 0.75), r=0.05)
    klotz(0.74, 0.52, 0.07, M.holz('creme', deck=0.9), (0, 0.02, 1.33), r=0.03)
    for i in range(3):
        for j in range(2):
            klotz(0.2, 0.03, 0.2, M.holz('#9ab5a5', deck=0.92), (-0.28 + i * 0.28, -0.3, 0.42 - j * 0.0 + 0.0) if j == 0 else (-0.18 + i * 0.18, -0.22, 0.95), r=0.02)
    klotz(0.3, 0.03, 0.24, M.matt('#2a2420'), (0, -0.305, 0.08), r=0.02)
    if glut:
        klotz(0.22, 0.02, 0.15, M.licht('#ff8a3a', 5.0), (0, -0.325, 0.1), r=0.0)
        BU.melde_licht((0, -0.7, 0.3), (1.0, 0.55, 0.22), 30.0)
    if bank_:
        klotz(1.5, 0.3, 0.07, M.holz(None, 'buche'), (0, -0.5, 0.3), r=0.02)
        for sg in (-1, 1):
            klotz(0.07, 0.26, 0.3, M.holz(None, 'buche'), (sg * 0.66, -0.5, 0), r=0.02)


def spinnrad():
    mh = M.holz(None, 'buche'); md = M.holz('nuss', deck=0.6)
    klotz(0.9, 0.22, 0.06, mh, (0, 0, 0.32), rot=(0, 0.12, 0), r=0.02)
    for (x, y) in ((-0.36, -0.08), (-0.36, 0.08), (0.36, 0.0)):
        stab((x * 1.15, y * 1.6, 0), (x, y, 0.33), 0.03, mh, seg=8)
    for sg in (-1, 1):
        stab((0.2, sg * 0.1, 0.34), (0.2, sg * 0.1, 0.92), 0.028, mh, seg=8)
    with gruppe('rad', (0.2, 0, 0.82), 0.0, 1.0) as g:
        torus(0.36, 0.035, md, rot=(math.pi / 2, 0, 0), seg=32, seg2=8)
        for i in range(8):
            a = i * math.pi / 4
            stab((0, 0, 0), (math.cos(a) * 0.35, 0, math.sin(a) * 0.35), 0.014, mh, seg=6)
        zyl(0.05, 0.14, md, (0, 0.07, 0), rot=(math.pi / 2, 0, 0), seg=10)
    stab((-0.36, 0, 0.36), (-0.36, 0, 0.75), 0.025, mh, seg=8)
    knubbel(0.12, M.wolle('wolle'), (-0.36, 0, 0.82), s=(0.8, 0.8, 1.4), staerke=0.2, freq=3.0)
    stab((-0.36, 0, 0.7), (0.0, -0.02, 0.5), 0.006, M.matt('weiss'), seg=4)


def stuhl(col=None, lehne=True):
    mh = M.holz(col, 'buche') if col else M.holz(None, 'buche')
    klotz(0.4, 0.4, 0.06, mh, (0, 0, 0.3), r=0.02)
    for sx in (-1, 1):
        for sy in (-1, 1):
            klotz(0.055, 0.055, 0.3 if sy < 0 or not lehne else 0.85, mh, (sx * 0.16, sy * 0.16, 0), r=0.015)
    if lehne:
        klotz(0.4, 0.05, 0.22, mh, (0, 0.16, 0.6), r=0.02)


def buch(col='krapp', offen=True):
    if offen:
        for sg in (-1, 1):
            klotz(0.2, 0.28, 0.03, M.holz('creme', deck=0.9), (sg * 0.1, 0, 0.01), rot=(0, sg * 0.18, 0), r=0.008)
        klotz(0.44, 0.3, 0.012, M.filz(col, grob=0.5), (0, 0, 0), r=0.004)
    else:
        klotz(0.24, 0.3, 0.07, M.filz(col, grob=0.5), r=0.012)


def schlitten(col='krapp'):
    mh = M.holz(None, 'buche')
    for sg in (-1, 1):
        P = [(-0.4, 0.0), (0.3, 0.0), (0.46, 0.08), (0.5, 0.2), (0.44, 0.2), (0.4, 0.1), (0.28, 0.05), (-0.4, 0.05)]
        o = platte(P, 0.04, M.holz(col, deck=0.85), rund_w=0.012)
        o.location = (0, sg * 0.15, 0)
        for x in (-0.25, 0.15):
            klotz(0.04, 0.04, 0.16, mh, (x, sg * 0.15, 0.04), r=0.01)
    klotz(0.62, 0.36, 0.035, mh, (-0.06, 0, 0.2), r=0.012)


def schneemann(h=1.0, taut=False):
    mw = M.wolle('schnee')
    f = 0.82 if taut else 1.0
    knubbel(0.3 * h, mw, (0, 0, 0.26 * h * f), s=(1.05 if not taut else 1.25, 1.05 if not taut else 1.25, f), staerke=0.08, freq=3.0)
    knubbel(0.22 * h, mw, (0, 0, 0.62 * h * f), s=(1, 1, f), staerke=0.08, freq=3.0, seed=2)
    knubbel(0.16 * h, mw, (0.03 if taut else 0, 0, 0.92 * h * f), staerke=0.08, freq=3.0, seed=3)
    dreh([(0.0, 0.0), (0.03 * h, 0.0), (0.0, 0.16 * h)], M.holz('orange', deck=0.95), seg=8, rot=(math.pi / 2, 0, 0), loc=(0, -0.14 * h, 0.92 * h * f))
    for sg in (-1, 1):
        kugel(0.02 * h, M.matt('kohle'), (sg * 0.06 * h, -0.14 * h, 0.97 * h * f), seg=8)
    for i in range(3):
        kugel(0.022 * h, M.matt('kohle'), (0, -0.215 * h, (0.52 + i * 0.09) * h * f), seg=8)
    zyl(0.14 * h, 0.03 * h, M.filz('kohle', grob=0.5), (0, 0, 1.05 * h * f), seg=16)
    zyl(0.1 * h, 0.14 * h, M.filz('kohle', grob=0.5), (0, 0, 1.07 * h * f), seg=16, kante=0.01)
    stab((0.2 * h, 0, 0.66 * h * f), (0.45 * h, 0, 0.9 * h * f), 0.014 * h, M.holz('nuss'), seg=6)
    stab((-0.2 * h, 0, 0.66 * h * f), (-0.45 * h, 0, 0.8 * h * f), 0.014 * h, M.holz('nuss'), seg=6)
    if taut:
        knubbel(0.45 * h, mw, (0, 0, 0.0), s=(1.2, 1.1, 0.12), staerke=0.3, freq=2.0, seed=5)


def futterhaus(schnee=True, voegel=True):
    mh = M.holz(None, 'buche')
    zyl(0.05, 1.0, mh, seg=10)
    klotz(0.75, 0.6, 0.05, mh, (0, 0, 1.0), r=0.02)
    for sx in (-1, 1):
        for sy in (-1, 1):
            klotz(0.04, 0.04, 0.3, mh, (sx * 0.3, sy * 0.24, 1.04), r=0.01)
    _dach(0.7, 0.55, 0.26, M.holz('krapp', deck=0.85), 1.33, ueber=0.1)
    if schnee:
        _schneedecke(0.7, 0.55, 0.26, 1.33, ueber=0.1)
    mit(vorrat, 0, -0.05, 1.05, 0.5, was='nuesse', n=8, breit=0.3)
    if voegel:
        mit(tier, -0.22, -0.22, 1.05, 0.8, name='meise')
        mit(tier, 0.25, -0.2, 1.05, 0.8, name='rotkehlchen', links=True)


def spuren(n=9, l=1.6, art='hase'):
    """Spuren im Schnee: kleine dunkle Mulden (läuft nach +x)."""
    m = M.matt('#b9c3d0', 0.9)
    for i in range(n):
        x = -l / 2 + l * i / (n - 1)
        for sg in (-1, 1):
            kugel(1.0, m, (x + (0.04 if sg > 0 else 0), sg * 0.07 + 0.03 * math.sin(i), 0.0), s=(0.055, 0.04, 0.012), seg=8)


def hoehle(r=0.7, col='#a39c90', dunkel=True, schnee=False, moos_=False):
    """Erdhügel / Felsen mit dunklem Eingang (Fuchsbau, Drachenhöhle)."""
    knubbel(r, M.stein(col), (0, 0.1, r * 0.15), s=(1.25, 1.0, 0.85), staerke=0.22, freq=1.4, seed=7, sub=3)
    kugel(1.0, M.matt('#1f1b18', 0.9), (0, -r * 0.72, r * 0.2), s=(r * 0.4, r * 0.3, r * 0.42), seg=16)
    if schnee:
        knubbel(r * 0.75, M.wolle('schnee'), (0, 0.15, r * 0.72), s=(1.3, 1.0, 0.4), staerke=0.25, seed=2)
    if moos_:
        knubbel(r * 0.6, M.wolle('#6f8048', '#56683a'), (0.1, 0.1, r * 0.75), s=(1.3, 1.0, 0.35), staerke=0.3, seed=4)


def raufe(heu=True, schnee=False):
    mh = M.holz(None, 'buche')
    for sg in (-1, 1):
        stab((sg * 0.45, -0.25, 0), (sg * 0.45, 0.1, 0.75), 0.03, mh, seg=6)
        stab((sg * 0.45, 0.25, 0), (sg * 0.45, -0.1, 0.75), 0.03, mh, seg=6)
    klotz(1.0, 0.36, 0.05, mh, (0, 0, 0.36), r=0.015)
    _dach(1.0, 0.5, 0.2, M.holz('nuss', deck=0.6), 0.78, ueber=0.08)
    if schnee:
        _schneedecke(1.0, 0.5, 0.2, 0.78, ueber=0.08)
    if heu:
        knubbel(0.3, M.wolle('stroh', '#c9a85e'), (0, 0, 0.52), s=(1.4, 0.55, 0.45), staerke=0.3, freq=3.0)


def gestell(haengt='kerzen', n=6, b=1.3, h=1.0):
    """Stange auf zwei Pfosten, daran hängt etwas: 'kerzen' | 'kraeuter' | 'wolle' | 'tuecher' | 'mais' | 'aepfel'."""
    mh = M.holz(None, 'buche')
    for sg in (-1, 1):
        klotz(0.07, 0.07, h, mh, (sg * b / 2, 0, 0), r=0.02)
        klotz(0.3, 0.3, 0.05, mh, (sg * b / 2, 0, 0), r=0.02)
    stab((-b / 2 - 0.08, 0, h - 0.04), (b / 2 + 0.08, 0, h - 0.04), 0.022, mh, seg=8)
    rr = random.Random(n)
    tf = ['waid_hell', 'rose', 'reseda_hell', 'krapp_hell', 'flieder', 'lind']
    for i in range(n):
        x = -b / 2 + b * (i + 0.5) / n
        if haengt == 'kerzen':
            stab((x, 0, h - 0.04), (x, 0, h - 0.14), 0.005, M.matt('weiss'), seg=4)
            l = rr.uniform(0.3, 0.45)
            dreh(rund([(0.0, 0.0), (0.035, 0.03), (0.045, l * 0.5), (0.03, l), (0.0, l)], 3), M.wachs(), seg=10, loc=(x, 0, h - 0.14 - l))
        elif haengt == 'kraeuter':
            for k in range(4):
                stab((x, 0, h - 0.06), (x + rr.uniform(-0.07, 0.07), rr.uniform(-0.05, 0.05), h - 0.45), 0.012, M.filz('#7f9a5a', grob=0.5), seg=5)
            knubbel(0.08, M.filz(rr.choice(['lavendel', 'gelb', 'weiss', '#7f9a5a', 'rose']), grob=0.5), (x, 0, h - 0.47), s=(1, 0.8, 1.2), staerke=0.3, freq=5.0, sub=2, seed=i)
        elif haengt == 'wolle':
            knubbel(0.12, M.wolle(rr.choice(['wolle', 'schnee', 'krapp_hell', 'waid_hell', 'reseda_hell', '#d9cdb8'])), (x, 0, h - 0.22), s=(0.75, 0.6, 1.6), staerke=0.2, freq=3.0, seed=i, sub=2)
        elif haengt == 'tuecher':
            klotz(b / n * 0.8, 0.02, rr.uniform(0.35, 0.55), M.seide(tf[i % len(tf)]), (x, 0, h - 0.6), r=0.008).location.z = h - 0.05 - 0.5
        elif haengt == 'mais':
            dreh(rund([(0.0, 0.0), (0.05, 0.05), (0.055, 0.25), (0.0, 0.34)], 3), M.holz('gelb', deck=0.9), seg=10, loc=(x, 0, h - 0.42))
        elif haengt == 'aepfel':
            stab((x, 0, h - 0.04), (x, 0, h - 0.3), 0.005, M.matt('kohle'), seg=4)
            for k in range(3):
                kugel(0.035, M.holz('#c9954f', deck=0.9), (x, 0, h - 0.12 - k * 0.08), s=(1, 1, 0.5), seg=8)


def leine(n=5, b=2.0, h=1.0, haengt='tuecher'):
    gestell(haengt, n, b, h)


def wimpel(b=2.6, h=1.3, n=9, farben=None):
    """Wimpelkette zwischen zwei Stangen."""
    mh = M.holz(None, 'buche')
    farben = farben or ['krapp', 'gelb', 'waid_hell', 'reseda', 'rose', 'orange', 'lavendel']
    for sg in (-1, 1):
        zyl(0.035, h, mh, (sg * b / 2, 0, 0), seg=8)
    pts = [(-b / 2 + b * t, 0, h - 0.03 - 0.3 * math.sin(math.pi * t)) for t in np.linspace(0, 1, n * 2 + 1)]
    for a, c in zip(pts[:-1], pts[1:]):
        stab(a, c, 0.006, M.matt('weiss'), seg=4)
    for i in range(n):
        p = pts[2 * i + 1]
        o = platte([(-0.09, 0), (0.09, 0), (0, -0.2)], 0.015, M.filz(farben[i % len(farben)], grob=0.5), rund_w=0.004, seg=1)
        o.location = p


def bienenkorb(schnee=False, bienen=2):
    for i in range(6):
        rr = 0.3 * math.cos(i / 6.0 * 1.35)
        torus(rr, 0.06, M.holz('stroh', 'buche', deck=0.7), (0, 0, 0.06 + i * 0.1), seg=20, seg2=8)
    kugel(0.1, M.holz('stroh', 'buche', deck=0.7), (0, 0, 0.62), s=(1, 1, 0.6))
    kugel(1.0, M.matt('#2a2420'), (0, -0.29, 0.07), s=(0.06, 0.03, 0.045), seg=10)
    klotz(0.8, 0.7, 0.06, M.holz(None, 'buche'), (0, 0, -0.0), r=0.02)
    if schnee:
        knubbel(0.2, M.wolle('schnee'), (0, 0, 0.66), s=(1.2, 1.2, 0.4), staerke=0.2)
    for i in range(bienen):
        mit(biene, -0.3 + i * 0.55, -0.35 - 0.1 * i, 0.5 + 0.25 * i, 1.0)


def bienenstock(col='reseda', n=1):
    for k in range(n):
        x = (k - (n - 1) / 2) * 0.62
        c = [col, 'waid_hell', 'krapp_hell', 'reseda_hell'][k % 4]
        for sx in (-1, 1):
            klotz(0.05, 0.05, 0.2, M.holz(None, 'buche'), (x + sx * 0.18, 0, 0), r=0.01)
        klotz(0.5, 0.45, 0.55, M.holz(c, deck=0.85), (x, 0, 0.2), r=0.03)
        klotz(0.2, 0.02, 0.03, M.matt('#2a2420'), (x, -0.23, 0.26), r=0)
        _dach(0.5, 0.45, 0.14, M.holz('nuss', deck=0.6), 0.75, ueber=0.06)
        mit(biene, x + 0.15, -0.4, 0.5, 1.0)


def biene():
    kugel(1.0, M.filz('gelb', grob=0.4), (0, 0, 0), s=(0.075, 0.05, 0.05), seg=10)
    for dx in (-0.02, 0.03):
        torus(0.047, 0.012, M.matt('kohle'), (dx, 0, 0), rot=(0, math.pi / 2, 0), seg=10, seg2=4)
    for sg in (-1, 1):
        kugel(1.0, M.matt('weiss', 0.3), (0, sg * 0.04, 0.05), s=(0.05, 0.03, 0.008), seg=8).rotation_euler = (sg * 0.5, 0, 0.3)


def gluehwuermchen(n=14, radius=0.9, hoehe=0.9, saat=0):
    r = random.Random(saat)
    for i in range(n):
        a = r.uniform(0, 6.28); d = radius * math.sqrt(r.uniform(0, 1))
        kugel(0.028, M.licht('#e9f08a', 14.0), (math.cos(a) * d, math.sin(a) * d, r.uniform(0.12, hoehe)), seg=8)
    BU.melde_licht((0, 0, hoehe * 0.5), (0.85, 1.0, 0.45), 14.0)


def kranz(r=0.5, kerzen=4, brennen=1, col='tanne', schleife='krapp', liegt=True, dick=0.12):
    """Kranz aus Tannengrün (Advent) oder Blumen (col = Liste: Blumenkranz)."""
    blum = isinstance(col, (list, tuple))
    with gruppe('kranz', (0, 0, dick if liegt else r + dick), 0.0, 1.0) as g:
        torus(r, dick, M.wolle('#4f6a4a' if blum else col, '#3f5a45'), seg=28, seg2=10)
        rr = random.Random(5)
        for i in range(22):
            a = rr.uniform(0, 6.28); b = rr.uniform(0, 6.28)
            c = rr.choice(col) if blum else rr.choice(['#56704a', '#3f5a45', '#6a8052'])
            kugel(dick * (0.55 if blum else 0.5), M.filz(c, grob=0.5), ((r + dick * 0.8 * math.cos(b)) * math.cos(a), (r + dick * 0.8 * math.cos(b)) * math.sin(a), dick * 0.8 * abs(math.sin(b))), seg=8)
        if schleife and not blum:
            for i in range(4):
                a = math.pi / 4 + i * math.pi / 2
                torus(dick * 1.08, 0.025, M.filz(schleife, grob=0.5), (r * math.cos(a), r * math.sin(a), 0), rot=(math.pi / 2, 0, a + math.pi / 2), seg=14, seg2=5)
    if not liegt:
        g.rotation_euler = (math.pi / 2, 0, 0)
        return
    for i in range(kerzen):
        a = -math.pi / 2 + i * math.pi / 2 if kerzen == 4 else 2 * math.pi * i / kerzen
        mit(kerze, r * math.cos(a), r * math.sin(a), dick * 1.6, 1.0, h=0.42 - (0.06 * (brennen - i) if i < brennen else 0), r=0.06, col='krapp' if schleife == 'gold' else 'honig', brennt=i < brennen, teller=False, watt=16.0)


def zweige(knospe='weiss', h=0.9, vase='waid'):
    """Vase mit Zweigen (Barbarazweige, Weidenkätzchen, Osterstrauß)."""
    dreh(rund([(0.0, 0.0), (0.13, 0.0), (0.19, 0.14), (0.12, 0.32), (0.09, 0.4), (0.11, 0.44), (0.0, 0.42)], 4), M.holz(vase, deck=0.9), seg=18)
    for i in range(4):
        with gruppe('zw', (0.03 * (i - 1.5), 0, 0.36), i * 1.6, 0.42 * h / 0.9):
            kahlbaum(2.2, saat=i + 3, knospe=knospe)


def teller(inhalt='plaetzchen', r=0.3):
    dreh(rund([(0.0, 0.0), (r * 0.6, 0.0), (r, 0.04), (r * 0.96, 0.06), (r * 0.6, 0.025), (0.0, 0.025)], 3), M.holz(None, 'ahorn'), seg=24)
    if inhalt == 'sterne':
        for i in range(6):
            a = i * 1.05
            mit(stern, math.cos(a) * r * 0.5, math.sin(a) * r * 0.5, 0.05, 1.0, r=0.085, col='#d9b070', dicke=0.03).rotation_euler = (math.pi / 2, 0, a)
    elif inhalt:
        mit(vorrat, 0, 0, 0.02, 1.0, was=inhalt, breit=r * 0.55)


# ================================================================ Garten, Feld, Hof
def acker(l=2.6, b=1.8, reihen=6, col='#8a6a4c', pflanze=None, saat=0, dicht=1.0):
    """Feld aus Filz mit Furchen (Reihen längs x). pflanze: 'korn' | 'stoppel' | 'gruen' | 'kohl' | 'erdbeere' | 'rebe' |
    'kartoffel' | 'sonnenblume' | 'mohn' | 'ruebe' | 'keim' | 'kuerbis' | 'salat' oder ein Blumenname."""
    r = random.Random(saat)
    nx = 28; ny = reihen * 6
    v = []; f = []
    for j in range(ny + 1):
        for i in range(nx + 1):
            x = -l / 2 + l * i / nx; y = -b / 2 + b * j / ny
            rand = min(i, nx - i, j, ny - j)
            z = 0.1 + 0.035 * math.cos(2 * math.pi * j / 6.0) + 0.012 * math.sin(i * 1.3 + j)
            if rand == 0:
                z = -0.06
            x += 0.05 * math.sin(j * 0.9) * (1 if i in (0, nx) else 0); y += 0.04 * math.sin(i * 0.8) * (1 if j in (0, ny) else 0)
            v.append((x, y, z))
    for j in range(ny):
        for i in range(nx):
            a = j * (nx + 1) + i
            f.append((a, a + 1, a + nx + 2, a + nx + 1))
    netz('acker', v, f, M.filz(col, grob=1.3))
    if not pflanze:
        return
    for j in range(reihen):
        y = -b / 2 + b * (j + 0.5) / reihen
        if pflanze == 'korn':
            for k in range(2):
                P = [(-l / 2 + 0.08, 0)]
                n = int(l / 0.07)
                for i in range(n + 1):
                    x = -l / 2 + 0.08 + (l - 0.16) * i / n
                    P.append((x, (0.5 if i % 2 else 0.42) + 0.05 * math.sin(i * 0.7 + j + k)))
                P.append((l / 2 - 0.08, 0))
                o = platte(P, 0.05, M.filz(r.choice(['korn', 'stroh', '#d9b45a']), grob=0.8), rund_w=0.012, seg=1)
                o.location = (0, y + (k - 0.5) * b / reihen * 0.45, 0.04)
            continue
        n = max(3, int(l / {'stoppel': 0.12, 'kohl': 0.42, 'rebe': 0.55, 'sonnenblume': 0.45, 'kuerbis': 0.6}.get(pflanze, 0.3) * dicht))
        for i in range(n):
            x = -l / 2 + l * (i + 0.5) / n + r.uniform(-0.03, 0.03)
            if pflanze == 'stoppel':
                zyl(0.018, r.uniform(0.07, 0.12), M.filz('stroh', grob=0.5), (x, y + r.uniform(-0.03, 0.03), 0.06), seg=5)
            elif pflanze == 'gruen':
                knubbel(0.1, M.filz('#7f9a5a', grob=0.6), (x, y, 0.12), s=(1, 1, 0.8), staerke=0.3, freq=4.0, seed=i + j * 9, sub=2)
            elif pflanze == 'keim':
                with gruppe('keim', (x, y, 0.08), r.uniform(0, 3), 1.0):
                    stab((0, 0, 0), (0, 0, 0.09), 0.01, M.filz('#8fae5a', grob=0.4), seg=5)
                    for sg in (-1, 1):
                        kugel(1.0, M.filz('#8fae5a', grob=0.4), (sg * 0.035, 0, 0.1), s=(0.04, 0.022, 0.012), seg=8)
            elif pflanze == 'kartoffel':
                knubbel(0.11, M.filz('#6f8a4a', grob=0.6), (x, y, 0.13), s=(1, 1, 0.9), staerke=0.35, freq=4.0, seed=i + j * 9, sub=2)
                if (i + j) % 3 == 0:
                    kugel(0.055, M.holz('#b08a5a', deck=0.9), (x + 0.1, y - 0.07, 0.08), s=(1.3, 1, 0.8), seg=8)
            elif pflanze in ('kohl', 'salat'):
                c = '#8fae7a' if pflanze == 'kohl' else '#a8c06a'
                knubbel(0.14 if pflanze == 'kohl' else 0.1, M.filz(c, grob=0.6), (x, y, 0.14), s=(1, 1, 0.8), staerke=0.18, freq=3.0, seed=i, sub=2)
            elif pflanze == 'ruebe':
                dreh([(0.0, 0.0), (0.045, 0.02), (0.0, 0.1)], M.holz('orange', deck=0.9), seg=8, loc=(x, y, 0.07))
                knubbel(0.07, M.filz('#7f9a5a', grob=0.5), (x, y, 0.2), s=(0.8, 0.8, 1.2), staerke=0.4, freq=5.0, seed=i, sub=2)
            elif pflanze == 'erdbeere':
                knubbel(0.11, M.filz('#6f8a4a', grob=0.6), (x, y, 0.11), s=(1.1, 1.1, 0.6), staerke=0.3, freq=4.0, seed=i + j * 7, sub=2)
                for k in range(3):
                    a = r.uniform(0, 6.28)
                    kugel(0.04, M.holz('#c23b32', deck=0.95), (x + math.cos(a) * 0.1, y + math.sin(a) * 0.1, 0.11), s=(1, 1, 1.2), seg=8)
            elif pflanze == 'kuerbis':
                kugel(0.15, M.holz(r.choice(['#d98a3a', '#cf7d3a', '#e2a13a']), deck=0.92), (x, y, 0.16), s=(1, 1, 0.75), seg=14)
                zyl(0.02, 0.06, M.filz('#6f8a4a'), (x, y, 0.26), seg=6)
                kugel(1.0, M.filz('#6f8a4a', grob=0.5), (x + 0.2, y + 0.05, 0.08), s=(0.12, 0.09, 0.02), seg=8)
            elif pflanze == 'rebe':
                klotz(0.05, 0.05, 0.7, M.holz(None, 'buche'), (x, y, 0.04), r=0.01)
                knubbel(0.2, M.filz(r.choice(['#7f9a4a', '#9a9a4a', '#b0903a']), grob=0.7), (x, y, 0.62), s=(1.3, 0.7, 0.9), staerke=0.3, freq=3.0, seed=i + j, sub=2)
                for k in range(2):
                    for q in range(5):
                        kugel(0.035, M.holz('#6f4a66', deck=0.95), (x - 0.12 + k * 0.24 + (q % 2) * 0.035, y - 0.13, 0.5 - q * 0.035), seg=6)
            else:
                with gruppe('pfl', (x, y, 0.06), r.uniform(-0.5, 0.5), r.uniform(0.85, 1.15)):
                    blume(pflanze, r.randint(0, 9999))
        if pflanze == 'rebe':
            stab((-l / 2, y, 0.62), (l / 2, y, 0.62), 0.008, M.matt('kohle'), seg=4)


def beet(l=1.4, b=0.8, pflanze='salat', rahmen=True, saat=0):
    """Kleines Gartenbeet mit Holzrahmen."""
    if rahmen:
        mh = M.holz(None, 'buche')
        for sg in (-1, 1):
            klotz(l + 0.1, 0.06, 0.14, mh, (0, sg * (b / 2 + 0.02), 0), r=0.015)
            klotz(0.06, b, 0.14, mh, (sg * (l / 2 + 0.02), 0, 0), r=0.015)
    mit(acker, 0, 0, 0.04, 1.0, l=l, b=b, reihen=2, pflanze=pflanze, saat=saat, col='#6a4e3a')


def fruehbeet(offen=True):
    mh = M.holz(None, 'buche')
    beet(1.2, 0.7, 'keim')
    klotz(1.3, 0.05, 0.3, mh, (0, 0.38, 0), r=0.015)
    o = klotz(1.3, 0.75, 0.03, M.kristall('#dfeaf0'), (0, 0.38, 0.3), r=0.008)
    o.rotation_euler = (-0.9 if offen else 0.25, 0, 0)
    o.location = (0, 0.42, 0.62 if offen else 0.24)


def fenster(b=1.6, h=1.5, kasten=True, licht_=False):
    """Fensterwand mit Sprossenfenster und Fensterbank (Saatkästchen darauf)."""
    mw = M.holz('creme', deck=0.85); mr = M.holz('#8a9a8a', deck=0.9)
    klotz(b + 0.7, 0.14, 0.55, mw, (0, 0.1, 0), r=0.03)
    for sg in (-1, 1):
        klotz(0.35, 0.14, h, mw, (sg * (b / 2 + 0.175), 0.1, 0.55), r=0.03)
    klotz(b + 0.7, 0.14, 0.3, mw, (0, 0.1, 0.55 + h), r=0.03)
    klotz(b, 0.04, h, M.papier('#f6e2a8', 1.6) if licht_ else M.kristall('#cfe0ea'), (0, 0.12, 0.55), r=0)
    klotz(0.06, 0.08, h, mr, (0, 0.1, 0.55), r=0.015)
    klotz(b, 0.08, 0.06, mr, (0, 0.1, 0.55 + h * 0.5), r=0.015)
    klotz(b + 0.3, 0.4, 0.07, M.holz(None, 'buche'), (0, -0.12, 0.5), r=0.02)
    if kasten:
        for i, x in enumerate((-b * 0.3, b * 0.3)):
            mit(saatkasten, x, -0.14, 0.57, 0.8, saat=i)


def saatkasten(saat=0, l=0.6):
    mh = M.holz(None, 'buche')
    klotz(l, 0.3, 0.14, mh, r=0.02)
    klotz(l - 0.06, 0.24, 0.02, M.filz('#5a4030', grob=0.8), (0, 0, 0.13), r=0)
    r = random.Random(saat)
    for i in range(8):
        x = -l / 2 + 0.08 + (l - 0.16) * (i % 4) / 3; y = -0.07 + 0.14 * (i // 4)
        hh = r.uniform(0.05, 0.16)
        stab((x, y, 0.14), (x + r.uniform(-0.02, 0.02), y, 0.14 + hh), 0.009, M.filz('#8fae5a', grob=0.4), seg=5)
        for sg in (-1, 1):
            kugel(1.0, M.filz('#8fae5a', grob=0.4), (x + sg * 0.03, y, 0.15 + hh), s=(0.035, 0.02, 0.01), seg=8)


def nest(eier=3, vogel=None, r=0.28, eifarbe='#cfe0e0'):
    torus(r * 0.75, r * 0.34, M.wolle('#8a6a48', '#6a4e36'), (0, 0, r * 0.22), seg=20, seg2=8, s=(1, 1, 0.65))
    rr = random.Random(eier)
    for i in range(10):
        a = rr.uniform(0, 6.28)
        stab((math.cos(a) * r * 1.1, math.sin(a) * r * 1.1, r * rr.uniform(0.2, 0.5)), (math.cos(a + 1.2) * r * 0.9, math.sin(a + 1.2) * r * 0.9, r * rr.uniform(0.3, 0.6)), 0.012, M.holz('nuss'), seg=5)
    for i in range(eier):
        a = i * 2.1
        kugel(r * 0.2, M.holz(eifarbe, deck=0.95), (math.cos(a) * r * 0.25, math.sin(a) * r * 0.25, r * 0.4), s=(0.85, 0.85, 1.1), seg=10)
    if vogel:
        mit(tier, 0, 0, r * 0.45, 1.0, name=vogel)


def storchennest(h=2.4, storch=2, haus_=False):
    """Wagenrad-Nest auf hohem Pfahl (oder auf einem Hausdach) mit Störchen."""
    z = h
    if haus_:
        haus(1.5, 1.1, 0.95, dach='krapp')
        z = 0.95 + 0.62 * 1.1 - 0.05
    else:
        zyl(0.07, h, M.holz(None, 'buche'), seg=10)
    zyl(0.5, 0.05, M.holz('nuss', deck=0.6), (0, 0, z), seg=20)
    mit(nest, 0, 0, z + 0.04, 1.45, eier=0, r=0.28)
    mit(tier, -0.12, 0.0, z + 0.3, 0.85, name='storch')
    if storch > 1:
        mit(tier, 0.2, 0.12, z + 0.3, 0.7, name='storch', links=True)


def taubenhaus(h=1.6):
    zyl(0.07, h, M.holz(None, 'buche'), seg=10)
    klotz(0.8, 0.6, 0.5, M.holz('creme', deck=0.85), (0, 0, h), r=0.03)
    _dach(0.8, 0.6, 0.32, M.holz('krapp', deck=0.85), h + 0.5, ueber=0.12)
    for x in (-0.2, 0.2):
        kugel(1.0, M.matt('#2a2420'), (x, -0.3, h + 0.28), s=(0.08, 0.03, 0.1), seg=10)
        klotz(0.16, 0.12, 0.025, M.holz(None, 'buche'), (x, -0.36, h + 0.14), r=0.008)
    mit(tier, -0.2, -0.37, h + 0.165, 0.7, name='vogel', farbe='weiss')
    mit(tier, 0.1, 0.0, h + 0.82, 0.7, name='vogel', farbe='weiss', links=True)


def vogelscheuche(kleid='waid', stroh=False):
    """Vogelscheuche (stroh=True: Strohpuppe)."""
    mh = M.holz('nuss', deck=0.6)
    zyl(0.035, 1.3, mh, seg=8)
    stab((-0.5, 0, 0.95), (0.5, 0, 0.95), 0.03, mh, seg=8)
    c = 'stroh' if stroh else kleid
    dreh(rund([(0.3, 0.38), (0.26, 0.6), (0.16, 0.98), (0.1, 1.04), (0.0, 1.04)], 3), M.filz(c, grob=1.0), seg=16)
    for sg in (-1, 1):
        stab((sg * 0.1, 0, 0.96), (sg * 0.46, 0, 0.94), 0.07, M.filz(c, grob=1.0), r2=0.06, seg=8)
        knubbel(0.07, M.wolle('stroh'), (sg * 0.5, 0, 0.94), staerke=0.4, freq=5.0, sub=2)
    kugel(0.17, M.filz('stroh' if stroh else 'creme', grob=0.8), (0, 0, 1.2))
    if not stroh:
        dreh(rund([(0.3, 1.3), (0.3, 1.32), (0.16, 1.33), (0.13, 1.5), (0.0, 1.52)], 3), M.filz('walnuss', grob=0.8), seg=16)
        for sg in (-1, 1):
            kugel(0.02, M.matt('kohle'), (sg * 0.06, -0.16, 1.22), seg=6)
    knubbel(0.14, M.wolle('stroh'), (0, 0, 0.36), s=(1.6, 1.6, 0.7), staerke=0.4, freq=5.0, sub=2)


def heuhaufen(h=0.7, col='stroh'):
    knubbel(1.0, M.wolle(col, '#c9a85e'), (0, 0, h * 0.42), s=(h * 0.62, h * 0.62, h * 0.6), staerke=0.2, freq=2.5, seed=3)


def heureiter(h=1.0):
    """Heu zum Trocknen über einem Holzgestell."""
    for i in range(3):
        a = i * 2.094
        stab((math.cos(a) * 0.3, math.sin(a) * 0.3, 0), (0, 0, h * 1.15), 0.025, M.holz('nuss'), seg=6)
    dreh(rund([(0.0, 0.08), (0.45 * h, 0.1), (0.42 * h, 0.4 * h), (0.25 * h, 0.85 * h), (0.0, 1.02 * h)], 4), M.wolle('stroh', '#b9a85e'), seg=16)


def garbe(h=0.75, col='korn'):
    """Getreidegarbe (gebunden)."""
    dreh(rund([(0.0, 0.0), (0.2 * h, 0.0), (0.12 * h, 0.5 * h), (0.24 * h, 0.9 * h), (0.3 * h, 1.0 * h), (0.0, 0.95 * h)], 3), M.filz(col, 'stroh', grob=1.4), seg=16)
    torus(0.125 * h, 0.02, M.filz('krapp', grob=0.5), (0, 0, 0.5 * h), seg=14, seg2=5)
    for i in range(9):
        a = i * 0.7
        kugel(0.035 * h, M.filz('#c99a3a', grob=0.5), (math.cos(a) * 0.2 * h, math.sin(a) * 0.2 * h, h * 1.0), s=(1, 1, 2.2), seg=6)


def strohballen(rund_=True):
    if rund_:
        zyl(0.34, 0.5, M.filz('stroh', 'korn', grob=1.5), rot=(math.pi / 2, 0, 0.3), loc=(0, 0.25, 0.34), seg=20, kante=0.04)
    else:
        klotz(0.7, 0.4, 0.36, M.filz('stroh', 'korn', grob=1.5), r=0.05)


def rechen(l=1.1):
    stab((0, 0, 0), (0.25, 0.0, l), 0.02, M.holz(None, 'buche'), seg=6)
    stab((-0.2, 0, 0.02), (0.2, 0, 0.02), 0.022, M.holz(None, 'buche'), seg=6)
    for i in range(6):
        stab((-0.18 + i * 0.072, 0, 0.02), (-0.18 + i * 0.072, -0.07, -0.0), 0.01, M.holz(None, 'buche'), seg=4)


def leiter(l=1.6, neig=0.3):
    mh = M.holz(None, 'buche')
    with gruppe('leiter') as g:
        for sg in (-1, 1):
            stab((sg * 0.16, 0, 0), (sg * 0.13, 0, l), 0.025, mh, seg=6)
        for i in range(int(l / 0.25)):
            z = 0.2 + i * 0.25
            stab((-0.16, 0, z), (0.16, 0, z), 0.018, mh, seg=6)
    g.rotation_euler = (-neig, 0, 0)


def rad(r=0.24, col='nuss'):
    torus(r, r * 0.16, M.holz(col, deck=0.6), rot=(math.pi / 2, 0, 0), seg=20, seg2=6)
    for i in range(4):
        a = i * math.pi / 4
        stab((math.cos(a) * r, 0, math.sin(a) * r), (-math.cos(a) * r, 0, -math.sin(a) * r), r * 0.07, M.holz(None, 'buche'), seg=5)


def wagen(ladung=None, zug=None, col=None, l=1.3):
    """Leiterwagen. ladung: 'heu' | Name aus INHALT | 'saecke' | 'garben' | 'fass'; zug = Tiername (davor gespannt)."""
    mh = M.holz(col, 'buche') if col else M.holz(None, 'buche')
    klotz(l, 0.62, 0.07, mh, (0, 0, 0.3), r=0.02)
    for sg in (-1, 1):
        klotz(l, 0.05, 0.24, mh, (0, sg * 0.3, 0.36), r=0.02)
        for x in (-l * 0.3, l * 0.3):
            mit(rad, x, sg * 0.36, 0.24, 1.0)
    klotz(0.05, 0.6, 0.24, mh, (-l / 2, 0, 0.36), r=0.02)
    stab((l / 2, 0, 0.3), (l / 2 + 0.6, 0, 0.42), 0.025, mh, seg=6)
    if ladung == 'heu':
        knubbel(1.0, M.wolle('stroh', '#c9a85e'), (0, 0, 0.72), s=(l * 0.52, 0.42, 0.42), staerke=0.2, freq=2.5)
    elif ladung == 'saecke':
        for i in range(3):
            mit(sack, -0.35 + i * 0.35, 0, 0.37, 0.75)
    elif ladung == 'garben':
        for i in range(4):
            mit(garbe, -0.4 + i * 0.27, 0.0, 0.37, 0.8)
    elif ladung == 'fass':
        mit(fass, -0.15, 0, 0.37, 1.0); mit(fass, 0.35, 0, 0.37, 0.8)
    elif ladung:
        mit(vorrat, 0, 0, 0.37, 1.5, was=ladung, n=14, breit=0.3)
    if zug:
        mit(tier, l / 2 + 1.1, 0, 0, 1.0, name=zug)


def schubkarre(ladung=None):
    mh = M.holz(None, 'buche')
    o = klotz(0.6, 0.42, 0.2, mh, (0, 0, 0.26), r=0.03)
    mit(rad, 0.42, 0, 0.16, 0.65)
    for sg in (-1, 1):
        stab((0.42, sg * 0.05, 0.16), (-0.75, sg * 0.2, 0.42), 0.022, mh, seg=6)
        stab((-0.25, sg * 0.18, 0.26), (-0.28, sg * 0.18, 0.0), 0.02, mh, seg=6)
    if ladung:
        mit(vorrat, 0, 0, 0.46, 1.0, was=ladung, breit=0.22)


def pflug(zug='pferd'):
    mh = M.holz(None, 'buche')
    stab((-0.7, 0, 0.6), (0.5, 0, 0.3), 0.035, mh, seg=6)
    for sg in (-1, 1):
        stab((-0.3, 0, 0.5), (-0.85, sg * 0.14, 0.85), 0.022, mh, seg=6)
    o = platte([(-0.1, 0.34), (0.2, 0.28), (0.1, 0.0), (-0.25, 0.02)], 0.06, M.matt('#5a5650', 0.4), rund_w=0.015)
    mit(rad, 0.5, 0.0, 0.2, 0.8)
    if zug:
        mit(tier, 1.45, 0, 0, 1.0, name=zug)
        stab((0.5, 0, 0.3), (1.2, 0, 0.6), 0.012, M.matt('kohle'), seg=4)


def trog(wasser_=True, wolle_=False):
    mh = M.holz(None, 'buche')
    klotz(1.0, 0.4, 0.07, mh, (0, 0, 0.12), r=0.02)
    for sg in (-1, 1):
        klotz(1.0, 0.06, 0.26, mh, (0, sg * 0.2, 0.12), r=0.02)
        klotz(0.06, 0.44, 0.38, mh, (sg * 0.5, 0, 0), r=0.02)
    if wasser_:
        klotz(0.92, 0.36, 0.02, M.wasser(), (0, 0, 0.3), r=0)
    if wolle_:
        for i in range(3):
            knubbel(0.13, M.wolle('wolle'), (-0.28 + i * 0.28, 0, 0.36), s=(1, 1, 0.6), staerke=0.3, seed=i, sub=2)


def glaeser(n=5, col='honig', reihe=True):
    """Gläser mit Honig / Marmelade / Saft."""
    for i in range(n):
        x = (i - (n - 1) / 2) * 0.17 if reihe else 0.12 * math.cos(i * 2.2)
        y = 0 if reihe else 0.12 * math.sin(i * 2.2)
        c = col if isinstance(col, str) else col[i % len(col)]
        zyl(0.065, 0.16, M.wachs(c), (x, y, 0), seg=12, kante=0.012)
        zyl(0.07, 0.03, M.filz(['creme', 'krapp_hell', 'waid_hell'][i % 3], grob=0.4), (x, y, 0.16), seg=12)


def stand(inhalt='aepfel', dach='krapp', streifen='creme'):
    """Marktstand mit Stoffdach und Auslage."""
    mh = M.holz(None, 'buche')
    klotz(1.3, 0.55, 0.07, mh, (0, 0, 0.45), r=0.02)
    for sx in (-1, 1):
        klotz(0.06, 0.06, 1.25, mh, (sx * 0.6, 0.22, 0), r=0.015)
        klotz(0.06, 0.06, 0.45, mh, (sx * 0.6, -0.22, 0), r=0.015)
    for i in range(6):
        o = klotz(0.24, 0.8, 0.03, M.filz(dach if i % 2 == 0 else streifen, grob=0.6), (-0.6 + i * 0.24, -0.05, 1.2), r=0.01)
        o.rotation_euler = (0.35, 0, 0)
    if isinstance(inhalt, str):
        inhalt = [inhalt]
    for i, w in enumerate(inhalt):
        x = (i - (len(inhalt) - 1) / 2) * (1.0 / len(inhalt))
        if w == 'glaeser':
            mit(glaeser, x, 0, 0.52, 1.0, n=4)
        elif w == 'kerzen':
            for k in range(3):
                mit(kerze, x - 0.14 + k * 0.14, 0, 0.52, 0.6, h=0.4 + 0.1 * k, brennt=False, teller=False)
        else:
            mit(vorrat, x, 0, 0.52, 0.9, was=w, breit=0.16)


def regenbogen(r=0.9, n=6, farben=None):
    """Regenbogen aus Holzbögen (steht in der xz-Ebene)."""
    farben = farben or ['#b8452f', '#d98a3a', '#e2c04a', '#8fae6a', '#6a8fb5', '#7a6a9f', '#a87a9f']
    w = r / (n + 2.2)
    for i in range(n):
        ra = r - i * w; ri = ra - w * 0.9
        P = [(ra * math.cos(t), ra * math.sin(t)) for t in np.linspace(0, math.pi, 28)] + [(ri * math.cos(t), ri * math.sin(t)) for t in np.linspace(math.pi, 0, 28)]
        platte(P, 0.3, M.holz(farben[i % len(farben)], 'ahorn', deck=0.85), rund_w=w * 0.18, seg=2)


def regenwolke(w=1.6, dunkel=False, regen=True, blitz=False):
    wolke(w, '#8a8f9a' if dunkel else '#d9dde0')
    r = random.Random(3)
    if regen:
        for i in range(12):
            x = r.uniform(-0.7, 0.7) * w / 1.6; z = r.uniform(-1.0, -0.35)
            stab((x, 0, z), (x - 0.05, 0, z - 0.2), 0.012, M.kristall('#a9c6e0'), seg=5)
    if blitz:
        platte([(0.0, -0.2), (0.22, -0.2), (0.02, -0.65), (0.2, -0.65), (-0.2, -1.3), (-0.02, -0.8), (-0.2, -0.8)], 0.05, M.gold('#f0d060'), rund_w=0.012, seg=1)


def steg(l=1.5, b=0.5):
    mh = M.holz(None, 'buche')
    for i in range(int(l / 0.16)):
        klotz(0.14, b, 0.04, mh, (-l / 2 + 0.08 + i * 0.16, 0, 0.2), r=0.012)
    for x in (-l / 2 + 0.1, 0, l / 2 - 0.1):
        for sg in (-1, 1):
            zyl(0.035, 0.26 if x < l / 2 - 0.2 else 0.45, mh, (x, sg * (b / 2 - 0.04), 0), seg=8)


def boot(col='waid', segel=None, ruder=True):
    P = [(-0.55, 0.26), (-0.45, 0.02), (0.4, 0.02), (0.62, 0.28)]
    v = []; f = []
    n = 12
    for i in range(n + 1):
        t = i / n; x = -0.6 + 1.25 * t
        w = 0.24 * math.sin(math.pi * min(max(t * 0.92 + 0.08, 0), 1)) ** 0.6
        v += [(x, -w, 0.26), (x, -w * 0.6, 0.02), (x, w * 0.6, 0.02), (x, w, 0.26)]
    for i in range(n):
        for j in range(3):
            a = i * 4 + j
            f.append((a, a + 1, a + 5, a + 4))
    o = netz('boot', v, f, M.holz(col, deck=0.85))
    m = o.modifiers.new('dick', 'SOLIDIFY'); m.thickness = 0.04
    klotz(0.1, 0.34, 0.03, M.holz(None, 'buche'), (0, 0, 0.16), r=0.01)
    if segel:
        zyl(0.02, 0.9, M.holz(None, 'buche'), (0.05, 0, 0.05), seg=6)
        platte([(0.08, 0.3), (0.55, 0.32), (0.08, 0.95)], 0.02, M.seide(segel), rund_w=0.005, seg=1)
    if ruder:
        stab((-0.1, -0.3, 0.3), (0.3, -0.5, 0.05), 0.015, M.holz(None, 'buche'), seg=5)


def floss(wimpel_=True):
    mh = M.holz('#b0885a', 'buche', deck=0.4)
    for i in range(6):
        zyl(0.06, 0.95, mh, (-0.45, -0.3 + i * 0.12, 0.07), rot=(0, math.pi / 2, 0), seg=10, kante=0.015)
    for x in (-0.3, 0.3):
        zyl(0.03, 0.8, M.holz('nuss'), (x, -0.4, 0.14), rot=(-math.pi / 2, 0, 0), seg=6)
    if wimpel_:
        zyl(0.018, 0.7, M.holz(None, 'buche'), (0.0, 0, 0.12), seg=6)
        platte([(0.02, 0.8), (0.32, 0.7), (0.02, 0.6)], 0.015, M.filz('krapp', grob=0.5), rund_w=0.004, seg=1)


def staudamm(b=1.2):
    r = random.Random(2)
    for i in range(7):
        knubbel(r.uniform(0.1, 0.17), M.stein(), (-b / 2 + b * i / 6, r.uniform(-0.05, 0.05), 0.06), s=(1.1, 0.9, 0.75), seed=i, sub=2)
    for i in range(6):
        x = -b / 2 + b * r.uniform(0, 1)
        stab((x - 0.3, 0.08, 0.14), (x + 0.3, -0.05, 0.2), 0.03, M.holz('#9a7450', 'buche'), seg=6)


def wasserrad(r=0.6):
    mh = M.holz(None, 'buche'); md = M.holz('nuss', deck=0.6)
    for sg in (-1, 1):
        klotz(0.1, 0.1, r + 0.25, md, (0, sg * 0.22, 0), r=0.02)
    with gruppe('rad', (0, 0, r + 0.12), 0.0, 1.0):
        for sg in (-1, 1):
            torus(r, 0.03, mh, (0, sg * 0.13, 0), rot=(math.pi / 2, 0, 0), seg=28, seg2=6)
        for i in range(10):
            a = i * math.pi / 5
            o = klotz(0.16, 0.26, 0.03, mh, (math.cos(a) * r * 0.92, 0, math.sin(a) * r * 0.92), r=0.008)
            o.rotation_euler = (0, -a, 0)
            stab((0, 0, 0), (math.cos(a) * r, 0, math.sin(a) * r), 0.014, mh, seg=5)
        zyl(0.05, 0.6, md, (0, 0.3, 0), rot=(math.pi / 2, 0, 0), seg=10)


def muehle(h=2.0, col='creme', fluegel=True, schnee=False):
    """Windmühle (fluegel=False: Mühlenturm)."""
    dreh(rund([(0.0, 0.0), (0.55, 0.0), (0.5, 0.3), (0.38, h * 0.95), (0.36, h), (0.0, h)], 3), M.holz(col, deck=0.85), seg=24)
    dreh(rund([(0.42, h), (0.3, h + 0.25), (0.0, h + 0.45)], 4), M.holz('krapp', deck=0.85), seg=24)
    klotz(0.26, 0.05, 0.45, M.holz('nuss', deck=0.7), (0, -0.53, 0), r=0.02)
    klotz(0.2, 0.05, 0.2, M.holz('waid', deck=0.9), (0, -0.44, h * 0.55), r=0.02)
    if fluegel:
        with gruppe('fluegel', (0, -0.5, h * 0.88), 0.0, 1.0) as g:
            zyl(0.06, 0.12, M.holz('nuss'), (0, 0.06, 0), rot=(math.pi / 2, 0, 0), seg=10)
            for i in range(4):
                a = i * math.pi / 2 + 0.5
                stab((0, 0, 0), (math.cos(a) * 1.0, 0, math.sin(a) * 1.0), 0.025, M.holz('nuss'), seg=6)
                o = klotz(0.62, 0.02, 0.2, M.holz(None, 'ahorn'), (math.cos(a) * 0.62, 0, math.sin(a) * 0.62), r=0.006)
                o.rotation_euler = (0, -a, 0)
                o.location = (math.cos(a) * 0.62 - math.sin(a) * 0.1 * 0 + 0.1 * math.sin(a), -0.01, math.sin(a) * 0.62 - 0.1 * math.cos(a) - 0.1 * 0)
    if schnee:
        knubbel(0.3, M.wolle('schnee'), (0, 0, h + 0.36), s=(1, 1, 0.5), staerke=0.15)


def maibaum(h=3.2, baender=True):
    zyl(0.055, h, M.holz(None, 'ahorn'), seg=10)
    for i in range(int(h / 0.25)):
        torus(0.058, 0.012, M.holz('waid_hell', deck=0.9), (0, 0, 0.2 + i * 0.25), rot=(0.3, 0, 0), seg=10, seg2=4)
    mit(kranz, 0, 0, h * 0.8, 1.0, r=0.42, kerzen=0, col='#6f8a4a', schleife=None, dick=0.07)
    for i in range(4):
        a = i * math.pi / 2
        stab((math.cos(a) * 0.42, math.sin(a) * 0.42, h * 0.8 + 0.07), (0, 0, h * 0.8 + 0.5), 0.006, M.matt('weiss'), seg=4)
    mit(tanne, 0, 0, h - 0.05, 0.3, h=2.0, col='#6f8a4a')
    if baender:
        fb = ['krapp', 'gelb', 'waid_hell', 'rose', 'reseda', 'weiss', 'orange', 'flieder']
        for i in range(8):
            a = i * math.pi / 4 + 0.2
            l = 0.9 + 0.25 * (i % 3)
            P0 = Vector((math.cos(a) * 0.42, math.sin(a) * 0.42, h * 0.8))
            P1 = Vector((math.cos(a + 0.3) * (0.5 + 0.3 * (i % 2)), math.sin(a + 0.3) * (0.5 + 0.3 * (i % 2)), h * 0.8 - l))
            stab(P0, P1, 0.022, M.seide(fb[i]), seg=5)


def bogen(b=1.4, h=1.5, col='rose', blumen_=True, laternen=False):
    """Bogen / Tor aus Zweigen mit Rosen oder Laub (Rosenbogen, Neujahrstor)."""
    mh = M.holz('nuss', deck=0.6)
    pts = []
    for t in np.linspace(0, 1, 22):
        a = math.pi * t
        pts.append((-math.cos(a) * b / 2, 0, (h - b / 2) + math.sin(a) * b / 2 if True else 0))
    pts = [(-b / 2, 0, 0)] + pts + [(b / 2, 0, 0)]
    for a, c in zip(pts[:-1], pts[1:]):
        stab(a, c, 0.04, mh, seg=6)
    if blumen_:
        r = random.Random(4)
        cols = col if isinstance(col, (list, tuple)) else [col, '#c96a6a', '#e3b9b0']
        for i in range(34):
            p = pts[r.randint(0, len(pts) - 1)]
            c = r.choice(cols) if r.random() < 0.55 else r.choice(['#6f8a4a', '#56704a'])
            knubbel(r.uniform(0.07, 0.11), M.filz(c, grob=0.5), (p[0] + r.uniform(-0.07, 0.07), r.uniform(-0.09, 0.09), p[2] + r.uniform(-0.05, 0.08)), staerke=0.3, freq=4.0, seed=i, sub=2)
    if laternen:
        for sg in (-1, 1):
            mit(laterne, sg * b * 0.28, -0.05, h - 0.75, 0.42, haengt=True)


def zelt(col='creme', offen=True, h=1.1):
    v = [(-0.75, -0.6, 0), (0.75, -0.6, 0), (0.75, 0.6, 0), (-0.75, 0.6, 0), (0, -0.6, h), (0, 0.6, h)]
    f = [(0, 4, 5, 3), (1, 2, 5, 4), (3, 5, 2)]
    o = netz('zelt', v, f, M.filz(col, grob=1.2))
    m = o.modifiers.new('dick', 'SOLIDIFY'); m.thickness = 0.03
    fase(o, 0.01)
    kugel(1.0, M.matt('#3a3028', 0.9), (0, -0.56, 0.0), s=(0.3, 0.05, h * 0.62), seg=16)
    for sg in (-1, 1):
        o = platte([(0, h), (sg * 0.75, 0), (sg * 0.3, 0)], 0.03, M.filz(col, grob=1.2), rund_w=0.008, seg=1)
        o.location = (0, -0.6, 0)
    for y in (-0.6, 0.6):
        stab((0, y, 0), (0, y, h + 0.12), 0.02, M.holz(None, 'buche'), seg=6)


def decke(col='krapp', l=1.2, b=0.9, karo='creme'):
    klotz(l, b, 0.03, M.filz(col, grob=0.8), r=0.012)
    if karo:
        for i in range(3):
            klotz(0.07, b + 0.01, 0.034, M.filz(karo, grob=0.8), (-l * 0.3 + i * l * 0.3, 0, 0), r=0.01)


def fernrohr():
    for i in range(3):
        a = i * 2.094 + 0.4
        stab((math.cos(a) * 0.35, math.sin(a) * 0.35, 0), (0, 0, 0.8), 0.022, M.holz(None, 'buche'), seg=6)
    stab((-0.3, 0.1, 0.62), (0.4, -0.1, 1.15), 0.05, M.gold('#c9a04a', 0.3), r2=0.07, seg=12)


def draht(b=3.0, h=1.6, voegel=5, art='schwalbe'):
    """Zwei Masten mit Leitung, darauf sitzen Vögel."""
    for sg in (-1, 1):
        zyl(0.05, h + 0.2, M.holz('nuss', deck=0.5), (sg * b / 2, 0, 0), seg=8)
    pts = [(-b / 2 + b * t, 0, h - 0.18 * math.sin(math.pi * t)) for t in np.linspace(0, 1, 15)]
    for a, c in zip(pts[:-1], pts[1:]):
        stab(a, c, 0.008, M.matt('kohle'), seg=4)
    for i in range(voegel):
        t = (i + 1.0) / (voegel + 1) + 0.03 * math.sin(i * 5)
        mit(tier, -b / 2 + b * t, 0, h - 0.18 * math.sin(math.pi * t) - 0.02, 0.62, name='amsel' if art == 'schwalbe' else art, links=(i % 3 == 0), farbe='#34405a' if art == 'schwalbe' else None)


def drachen(col='krapp', col2='gelb', schnur=2.2):
    """Papierdrachen (steht in der xz-Ebene, hängt am Himmel)."""
    platte([(0, 0.5), (0.34, 0.12), (0, -0.55), (-0.34, 0.12)], 0.03, M.filz(col, grob=0.5), rund_w=0.008, seg=1)
    platte([(0, 0.5), (0.34, 0.12), (0, 0.12)], 0.04, M.filz(col2, grob=0.5), rund_w=0.008, seg=1)
    platte([(0, -0.55), (-0.34, 0.12), (0, 0.12)], 0.04, M.filz(col2, grob=0.5), rund_w=0.008, seg=1)
    P = [(0.12 * math.sin(i * 1.3), 0, -0.55 - i * 0.16) for i in range(9)]
    for i, (a, c) in enumerate(zip(P[:-1], P[1:])):
        stab(a, c, 0.006, M.matt('weiss'), seg=4)
        if i % 2 == 1:
            kugel(1.0, M.filz([col, col2, 'waid_hell'][i % 3], grob=0.5), c, s=(0.08, 0.02, 0.04), seg=8)
    if schnur:
        stab((0, 0, 0), (0.6, -0.4, -schnur), 0.004, M.matt('weiss'), seg=4)


def burg(h=1.8, col='#b9b0a2', fahne='krapp'):
    """Kleine Burg: Turm mit Zinnen und Tor."""
    mk = M.stein(col)
    zyl(0.5, h, mk, seg=20, kante=0.03)
    for i in range(8):
        a = i * math.pi / 4
        klotz(0.2, 0.14, 0.2, mk, (math.cos(a) * 0.46, math.sin(a) * 0.46, h), rot=a + math.pi / 2, r=0.02)
    klotz(1.3, 0.5, h * 0.55, mk, (0.85, 0.1, 0), r=0.04)
    for i in range(4):
        klotz(0.2, 0.5, 0.16, mk, (0.36 + i * 0.33, 0.1, h * 0.55), r=0.02)
    kugel(1.0, M.matt('#2a2420', 0.9), (0.85, -0.15, 0.0), s=(0.22, 0.03, 0.42), seg=14)
    klotz(0.14, 0.05, 0.26, M.matt('#2a2420'), (0, -0.48, h * 0.62), r=0.02)
    if fahne:
        zyl(0.018, 0.6, M.holz(None, 'buche'), (0, 0, h), seg=6)
        platte([(0.02, h + 0.58), (0.4, h + 0.48), (0.02, h + 0.36)], 0.015, M.filz(fahne, grob=0.5), rund_w=0.004, seg=1)


def ritter(umhang='krapp', pferd=False, schwert=True, helm=True):
    """Ritter (Michael, Martin): Figur mit Umhang, Helm und Schwert; pferd=True: reitet."""
    z = 0.0
    if pferd:
        tier('pferd', farbe='#e9dfcc' if pferd == 'schimmel' else None)
        z = 0.7
    with gruppe('ritter', (0.0, 0, z), 0.0, 1.0):
        figur('#9aa0a8' if helm else 'waid', 0.95, umhang=umhang)
        if helm:
            dreh(rund([(0.2, 0.74), (0.2, 0.84), (0.13, 0.9), (0.0, 0.92)], 3), M.gold('#c9c9c2', 0.3), seg=18)
        if schwert:
            stab((0.3, -0.05, 0.3), (0.34, -0.05, 1.15), 0.02, M.gold('#d9d9d2', 0.25), seg=6)
            stab((0.22, -0.05, 0.5), (0.4, -0.05, 0.5), 0.022, M.gold(), seg=6)


def erntekrone(h=2.0):
    zyl(0.05, h * 0.6, M.holz(None, 'buche'), seg=8)
    z0 = h * 0.6
    torus(0.45, 0.07, M.filz('korn', 'stroh', grob=1.2), (0, 0, z0), seg=24, seg2=8)
    for i in range(4):
        a = i * math.pi / 2
        P = [(math.cos(a) * 0.45 * math.cos(t), math.sin(a) * 0.45 * math.cos(t), z0 + 0.7 * math.sin(t)) for t in np.linspace(0, math.pi / 2, 9)]
        for p, q in zip(P[:-1], P[1:]):
            stab(p, q, 0.05, M.filz('korn', 'stroh', grob=1.2), seg=6)
    fb = ['krapp', 'gelb', 'waid_hell', 'rose', 'orange', 'weiss']
    for i in range(6):
        a = i * math.pi / 3 + 0.3
        stab((math.cos(a) * 0.45, math.sin(a) * 0.45, z0), (math.cos(a) * 0.55, math.sin(a) * 0.55, z0 - 0.6), 0.02, M.seide(fb[i]), seg=5)
    for i in range(8):
        a = i * math.pi / 4
        kugel(0.05, M.holz(['rot', 'gelb', 'orange'][i % 3], deck=0.95), (math.cos(a) * 0.45, math.sin(a) * 0.45, z0 + 0.08), seg=8)
    kugel(0.09, M.gold(), (0, 0, z0 + 0.74))


def presse(most='#c9954f'):
    """Obstpresse (Kelter) mit Bottich."""
    mh = M.holz(None, 'buche'); md = M.holz('nuss', deck=0.6)
    klotz(1.0, 0.8, 0.1, md, (0, 0, 0.2), r=0.03)
    for sx in (-1, 1):
        for sy in (-1, 1):
            klotz(0.08, 0.08, 0.2, md, (sx * 0.4, sy * 0.3, 0), r=0.02)
        klotz(0.1, 0.1, 1.2, md, (sx * 0.42, 0, 0.3), r=0.02)
    klotz(1.0, 0.14, 0.1, md, (0, 0, 1.45), r=0.02)
    zyl(0.3, 0.45, mh, (0, 0, 0.3), seg=20, kante=0.02)
    for z in (0.4, 0.65):
        torus(0.305, 0.012, M.matt('#4a4640', 0.5), (0, 0, z), seg=20, seg2=4)
    zyl(0.035, 0.75, M.matt('#5a5650', 0.4), (0, 0, 0.75), seg=8)
    stab((-0.4, 0, 1.6), (0.4, 0, 1.6), 0.025, mh, seg=6)
    zyl(0.14, 0.2, mh, (0.0, -0.55, 0), seg=14, kante=0.015)
    zyl(0.12, 0.01, M.matt(most, 0.25), (0, -0.55, 0.17), seg=14)


def schleuder():
    """Honigschleuder."""
    zyl(0.36, 0.7, M.gold('#c9c4b8', 0.4), (0, 0, 0.2), seg=24, kante=0.02)
    for i in range(3):
        a = i * 2.094
        klotz(0.07, 0.07, 0.22, M.holz(None, 'buche'), (math.cos(a) * 0.28, math.sin(a) * 0.28, 0), r=0.015)
    stab((-0.36, 0, 0.92), (0.36, 0, 0.92), 0.02, M.matt('#5a5650', 0.4), seg=6)
    stab((0.36, 0, 0.92), (0.5, 0, 0.92), 0.02, M.holz(None, 'buche'), seg=6)
    stab((0.5, 0, 0.92), (0.5, 0, 1.08), 0.022, M.holz(None, 'buche'), seg=6)
    zyl(0.03, 0.08, M.gold('#c9c4b8', 0.4), (0, -0.4, 0.3), rot=(math.pi / 2, 0, 0), seg=8)
    mit(glaeser, 0, -0.55, 0, 1.0, n=1)


def kastanienmann(n=2):
    for k in range(n):
        x = k * 0.3
        mk = M.holz('#7a4630', deck=0.95)
        kugel(0.09, mk, (x, 0, 0.2), s=(1, 1, 0.85), seg=12)
        kugel(0.065, mk, (x, 0, 0.34), seg=12)
        for (dx, dz, ex, ez) in ((-0.05, 0.12, -0.08, 0.0), (0.05, 0.12, 0.08, 0.0), (-0.08, 0.22, -0.2, 0.27), (0.08, 0.22, 0.2, 0.16)):
            stab((x + dx, 0, dz), (x + ex, 0, ez), 0.008, M.holz(None, 'ahorn'), seg=4)


def spinnennetz(r=0.7, tau=True):
    """Spinnennetz zwischen zwei Zweigen, mit Tauperlen."""
    mk = M.holz('nuss', deck=0.6)
    stab((-r * 1.1, 0, 0), (-r * 0.9, 0, r * 2.2), 0.03, mk, seg=6)
    stab((r * 1.1, 0, 0), (r * 1.0, 0, r * 2.0), 0.03, mk, seg=6)
    stab((-r * 0.95, 0, r * 1.6), (-r * 0.4, 0, r * 2.3), 0.02, mk, seg=5)
    mf = M.matt('#f4f4f0', 0.4)
    c = (0, 0, r * 1.1)
    n = 9
    for i in range(n):
        a = 2 * math.pi * i / n
        stab(c, (math.cos(a) * r * 0.95, 0, c[2] + math.sin(a) * r * 0.9), 0.004, mf, seg=3)
    rr = random.Random(1)
    for k in range(1, 6):
        q = r * 0.17 * k
        for i in range(n):
            a = 2 * math.pi * i / n; b = 2 * math.pi * (i + 1) / n
            p = (math.cos(a) * q, 0, c[2] + math.sin(a) * q * 0.95); p2 = (math.cos(b) * q, 0, c[2] + math.sin(b) * q * 0.95)
            stab(p, p2, 0.004, mf, seg=3)
            if tau and rr.random() < 0.5:
                kugel(0.02, M.kristall('#eef4f8'), ((p[0] + p2[0]) / 2, 0, (p[2] + p2[2]) / 2 - 0.01), seg=8)


def nebel(w=2.0, n=5, saat=0):
    """Nebelschwaden aus dünner weißer Wolle."""
    r = random.Random(saat)
    for i in range(n):
        knubbel(0.3, M.wolle('#eef0ee', '#dfe3e2'), (r.uniform(-w / 2, w / 2), r.uniform(-0.3, 0.3), r.uniform(0.1, 0.3)), s=(r.uniform(1.6, 2.6), 0.8, 0.28), staerke=0.3, freq=1.8, seed=i + saat, sub=2)


def pferch(r=1.0, n=10, luecke=2):
    """Runder Weidezaun."""
    mh = M.holz(None, 'buche')
    P = [(math.cos(2 * math.pi * i / n - 1.2) * r, math.sin(2 * math.pi * i / n - 1.2) * r * 0.8) for i in range(n)]
    for i in range(n):
        klotz(0.07, 0.07, 0.42, mh, (P[i][0], P[i][1], 0), r=0.02)
        j = (i + 1) % n
        if i < n - luecke + 1 and i != n - 1:
            for z in (0.16, 0.32):
                stab((P[i][0], P[i][1], z), (P[j][0], P[j][1], z), 0.022, mh, seg=5)


def trommel(col='krapp'):
    zyl(0.18, 0.22, M.holz(col, deck=0.9), seg=18, kante=0.01)
    zyl(0.185, 0.015, M.holz('creme', deck=0.9), (0, 0, 0.22), seg=18)
    for i in range(2):
        stab((-0.1 + i * 0.2, -0.05, 0.24), (-0.25 + i * 0.5, -0.2, 0.4), 0.012, M.holz(None, 'ahorn'), seg=5)


def buehne_(b=2.0, vorhang='krapp'):
    """Kleine Bretterbühne mit Vorhang (Fasching, Puppenspiel)."""
    mh = M.holz(None, 'buche')
    klotz(b, 1.0, 0.22, mh, r=0.03)
    for sg in (-1, 1):
        klotz(0.08, 0.08, 1.5, mh, (sg * (b / 2 - 0.06), 0.4, 0.2), r=0.02)
        for k in range(3):
            zyl(0.09, 1.15, M.filz(vorhang, grob=0.8), (sg * (b / 2 - 0.2 - k * 0.1), 0.4, 0.5), seg=8)
    klotz(b, 0.1, 0.22, M.filz(vorhang, grob=0.8), (0, 0.4, 1.55), r=0.04)
    klotz(b - 0.3, 0.03, 1.15, M.seide('nacht'), (0, 0.46, 0.4), r=0)


def koenig(kleid='krapp', umhang='pflaume', gabe='gold'):
    figur(kleid, 1.0, umhang=umhang, krone=True)
    kugel(0.07, M.gold(gabe), (0.0, -0.3, 0.42), seg=10)


def sternsinger(kleid='waid'):
    figur(kleid, 0.72, krone=True)
    stab((0.24, -0.03, 0.0), (0.26, -0.03, 1.15), 0.016, M.holz('nuss'), seg=6)
    mit(stern, 0.26, -0.03, 1.28, 1.0, r=0.17, zacken=8)


def bach_stein(n=5, l=1.2):
    """Trittsteine quer durch den Bach."""
    for i in range(n):
        knubbel(0.13, M.stein(), (-l / 2 + l * i / (n - 1), 0.05 * math.sin(i * 2), 0.03), s=(1.2, 1.0, 0.5), seed=i, sub=2)


def schuppen(schnee=False, geraet=True):
    haus(1.3, 0.9, 0.85, wand='#b0885a', dach='nuss', kamin=False, schnee=schnee, tuer='#7a5a3c')
    if geraet:
        mit(rechen, 0.85, -0.3, 0, 1.0)
        mit(giesskanne, -0.9, -0.5, 0, 1.0)


def huette(schnee=False, licht=False, w=1.3):
    haus(w, 1.0, 0.8, wand='#b0885a', dach='#7a5536', schnee=schnee, licht=licht, tuer='#7a5a3c')
