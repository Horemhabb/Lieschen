"""Lieschen-Werkstatt – tiere.py: Holztiere als flache, gerundete Silhouetten (Ostheimer-Art).

Jedes Tier ist eine Liste von Teilen (Farbe, Formen).  Formen in der Seitenansicht (x nach rechts = Blickrichtung,
z nach oben, Füße bei z = 0, Maße in Tisch-Einheiten):
  ('e', cx, cz, rx, rz[, grad])   Ellipse        ('l', x0, z0, x1, z1, breite)   dicke Linie mit runden Enden
  ('p', [(x, z), …])              Vieleck        ('-', …)  wie oben, aber wird ausgeschnitten
Die Formen werden gerastert, weichgezeichnet (wie geschliffen) und als Kontur ausgesägt.
`python tiere.py` malt eine Übersicht nach /tmp/lw/tiere.png (ohne Blender).
"""
import math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

PX = 220          # Rasterpunkte je Einheit
RAND = 0.25

def _beine(xs, oben, w=0.09, spreiz=0.02):
    return [('l', x, oben, x + (spreiz if x > 0 else -spreiz), 0.04, w) for x in xs]

T = {}
# name: dict(teile=[(farbe, [formen])], auge=[(x, z)], dicke=…)
T['schaf'] = dict(teile=[('wolle', [('e', 0, .42, .40, .25), ('e', -.3, .5, .16, .17), ('e', .22, .52, .2, .17), ('e', -.42, .44, .07, .07)] + _beine([-.24, .2], .3, .09)),
                         ('#3d3530', [('e', .50, .56, .15, .105, -28), ('l', .40, .63, .33, .56, .06)])], auge=[(.53, .60)], augfarbe='weiss', dicke=.2, art='filz')
T['lamm'] = dict(teile=[('wolle', [('e', 0, .27, .25, .16), ('e', .28, .40, .11, .09, -20), ('l', .2, .45, .15, .5, .05), ('e', -.26, .3, .05, .05)] + _beine([-.15, .13], .2, .06))], auge=[(.31, .42)], dicke=.14, art='filz')
T['esel'] = dict(teile=[('#8f8a84', [('e', 0, .56, .45, .2), ('l', .32, .6, .5, .86, .2), ('e', .63, .87, .2, .1, -28), ('l', .49, .93, .43, 1.2, .07), ('l', .55, .95, .56, 1.22, .07),
                                   ('l', -.44, .62, -.52, .32, .05)] + _beine([-.33, .31], .5, .1))], auge=[(.62, .92)], dicke=.2)
T['ochs'] = dict(teile=[('#8a5a3c', [('e', 0, .5, .55, .25), ('e', -.3, .56, .25, .22), ('e', .58, .56, .22, .17, -15), ('l', .56, .7, .7, .86, .05), ('l', .5, .7, .4, .84, .05),
                                   ('l', -.55, .6, -.62, .25, .05)] + _beine([-.38, .34], .4, .12))], auge=[(.62, .62)], dicke=.24)
T['kuh'] = dict(teile=[('#e9dfcc', [('e', 0, .5, .52, .24), ('e', .56, .58, .2, .15, -15), ('l', .52, .7, .62, .84, .05), ('l', -.52, .6, -.6, .25, .05), ('e', -.1, .27, .1, .07)] + _beine([-.36, .32], .4, .11)),
                        ('#7a5536', [('e', -.12, .58, .2, .13, 10), ('e', .3, .5, .1, .12)])], auge=[(.6, .63)], dicke=.22)
T['pferd'] = dict(teile=[('#9a6a42', [('e', 0, .62, .46, .2), ('l', .32, .68, .52, 1.0, .2), ('e', .64, 1.0, .2, .1, -32), ('l', .5, 1.08, .49, 1.18, .06),
                                    ('l', -.44, .7, -.56, .3, .1)] + _beine([-.33, .31], .55, .1)),
                         ('#4a3526', [('l', .3, .9, .46, 1.1, .08)])], auge=[(.63, 1.05)], dicke=.2)
T['kamel'] = dict(teile=[('#c9a468', [('e', 0, .72, .46, .2), ('e', -.05, .95, .2, .2), ('l', .35, .72, .52, 1.2, .16), ('e', .62, 1.24, .17, .09, -12),
                                    ('l', -.45, .8, -.5, .5, .04)] + _beine([-.32, .3], .65, .1))], auge=[(.62, 1.28)], dicke=.2)
T['vogel'] = dict(teile=[('#b9836a', [('e', 0, .15, .2, .13, 12), ('e', .17, .26, .095, .09), ('p', [(.24, .29), (.36, .25), (.24, .21)]), ('p', [(-.12, .2), (-.4, .27), (-.38, .13), (-.1, .08)])])], auge=[(.2, .28)], dicke=.12)
T['amsel'] = dict(teile=[('#3a3632', T['vogel']['teile'][0][1])], auge=[(.2, .28)], augfarbe='gelb', dicke=.12)
T['meise'] = dict(teile=[('#d9c15a', T['vogel']['teile'][0][1]), ('#3f4f6a', [('e', .17, .3, .09, .06), ('p', [(-.12, .2), (-.4, .27), (-.38, .13), (-.1, .1)])])], auge=[(.2, .29)], augfarbe='weiss', dicke=.12)
T['rotkehlchen'] = dict(teile=[('#8a7258', T['vogel']['teile'][0][1]), ('#c9643a', [('e', .12, .17, .1, .09)])], auge=[(.2, .28)], dicke=.12)
T['igel'] = dict(teile=[('#7a5a40', [('e', -.03, .12, .3, .2)] + [('p', [(-.3 + i * .07 - .04, .2 + .1 * math.sin(math.pi * (i + .5) / 8)), (-.3 + i * .07, .31 + .1 * math.sin(math.pi * (i + .5) / 8) - abs(i - 3.5) * .02), (-.3 + i * .07 + .04, .2 + .1 * math.sin(math.pi * (i + .5) / 8))]) for i in range(8)] + [('-', 'p', [(-1, -1), (1, -1), (1, 0), (-1, 0)])]),
                         ('#d9b98f', [('p', [(.14, .2), (.44, .06), (.4, 0), (.12, 0)]), ('e', .2, .08, .1, .08), ('-', 'p', [(-1, -1), (1, -1), (1, 0), (-1, 0)])])], auge=[(.27, .12)], dicke=.2)
T['fuchs'] = dict(teile=[('#c9743a', [('e', 0, .36, .36, .13), ('e', .4, .5, .14, .11), ('p', [(.46, .54), (.7, .43), (.46, .4)]), ('p', [(.3, .56), (.34, .74), (.44, .58)]),
                                    ('e', -.52, .36, .27, .09, 28)] + _beine([-.24, .24], .3, .07)),
                         ('#f1e6cf', [('e', -.7, .46, .09, .07, 28)])], auge=[(.45, .52)], dicke=.16)
T['reh'] = dict(teile=[('#a87748', [('e', 0, .62, .36, .15), ('l', .26, .68, .4, .98, .13), ('e', .47, 1.02, .14, .08, -15), ('l', .38, 1.06, .3, 1.2, .06),
                                  ('e', -.36, .68, .06, .07)] + _beine([-.25, .23], .55, .065, .01))], auge=[(.48, 1.04)], dicke=.15)
T['hirsch'] = dict(teile=[('#8f6238', T['reh']['teile'][0][1] + [('l', .42, 1.08, .4, 1.4, .04), ('l', .41, 1.25, .52, 1.36, .035), ('l', .4, 1.2, .3, 1.36, .035)])], auge=[(.48, 1.04)], dicke=.16)
T['hase'] = dict(teile=[('#b99a78', [('e', 0, .2, .22, .2), ('e', .2, .42, .12, .1), ('l', .16, .48, .08, .78, .07), ('l', .22, .48, .2, .8, .07), ('e', -.22, .12, .07, .07), ('e', .12, .06, .12, .06)])], auge=[(.24, .44)], dicke=.16)
T['schneehase'] = dict(teile=[('#efe9dc', T['hase']['teile'][0][1])], auge=[(.24, .44)], dicke=.16)
T['storch'] = dict(teile=[('#f1ece0', [('e', 0, .78, .3, .15, 18), ('l', .2, .86, .3, 1.22, .08), ('e', .32, 1.26, .085, .075)]),
                          ('#2f2c2a', [('e', -.2, .72, .16, .07, 22)]),
                          ('#b8452f', [('l', .38, 1.26, .66, 1.16, .035), ('l', -.02, .66, -.02, .02, .03), ('l', .08, .66, .1, .02, .03)])], auge=[(.34, 1.28)], dicke=.14)
T['gans'] = dict(teile=[('#f1ece0', [('e', 0, .26, .3, .17, 8), ('l', .2, .34, .3, .64, .09), ('e', .33, .68, .09, .07), ('p', [(-.2, .34), (-.42, .42), (-.25, .2)])]),
                        ('#cf7d3a', [('l', .4, .68, .5, .66, .04), ('l', 0, .1, .02, .02, .04)])], auge=[(.35, .7)], dicke=.16)
T['ente'] = dict(teile=[('#8a6a4a', [('e', 0, .14, .26, .14, 5), ('e', .22, .32, .1, .09), ('p', [(-.2, .2), (-.38, .28), (-.22, .1)])]),
                        ('#d9a43a', [('l', .3, .31, .4, .3, .045)])], auge=[(.25, .34)], dicke=.16)
T['schwan'] = dict(teile=[('#f4f0e6', [('e', 0, .17, .32, .16, 6), ('l', .22, .2, .36, .45, .08), ('l', .36, .45, .3, .66, .075), ('e', .34, .7, .08, .06, -20), ('p', [(-.22, .24), (-.46, .38), (-.26, .1)])]),
                          ('#cf7d3a', [('l', .4, .68, .47, .64, .035)])], auge=[(.36, .72)], dicke=.16)
T['huhn'] = dict(teile=[('#c98f5a', [('e', 0, .26, .22, .18), ('e', .17, .44, .09, .09), ('p', [(-.12, .36), (-.34, .52), (-.24, .22)]), ('l', 0, .1, .02, .02, .035)]),
                        ('#b23f33', [('e', .17, .54, .05, .04), ('p', [(.24, .44), (.32, .41), (.24, .39)])])], auge=[(.2, .46)], dicke=.14)
T['katze'] = dict(teile=[('#6a625a', [('e', 0, .2, .2, .2), ('e', .12, .46, .12, .11), ('p', [(.04, .52), (.06, .66), (.14, .55)]), ('p', [(.14, .55), (.21, .66), (.23, .5)]),
                                    ('l', -.18, .06, -.36, .1, .06), ('l', -.36, .1, -.4, .26, .055)])], auge=[(.17, .48)], augfarbe='gelb', dicke=.15)
T['hund'] = dict(teile=[('#8f6a48', [('e', 0, .34, .32, .14), ('e', .34, .5, .13, .11), ('p', [(.4, .52), (.58, .46), (.4, .42)]), ('e', .27, .5, .05, .1, 15), ('l', -.3, .4, -.44, .58, .05)] + _beine([-.22, .2], .28, .075))], auge=[(.38, .53)], dicke=.16)
T['eichhorn'] = dict(teile=[('#b0633a', [('e', 0, .17, .13, .17), ('e', .09, .37, .09, .08), ('p', [(.05, .42), (.07, .54), (.12, .44)]), ('e', -.2, .32, .11, .24, 15), ('l', .08, .2, .18, .22, .05)])], auge=[(.12, .39)], dicke=.13)
T['frosch'] = dict(teile=[('#7f9a5a', [('e', 0, .1, .2, .1), ('e', .16, .17, .09, .07), ('e', .16, .24, .04, .04), ('l', -.12, .08, -.24, .03, .07), ('l', .1, .06, .2, .02, .045)])], auge=[(.17, .24)], dicke=.16)
T['fisch'] = dict(teile=[('#d98f52', [('e', 0, .12, .22, .1), ('p', [(-.16, .12), (-.36, .24), (-.36, 0)]), ('p', [(-.04, .2), (.04, .3), (.1, .2)])])], auge=[(.12, .14)], dicke=.1)
T['schnecke'] = dict(teile=[('#c9b08a', [('l', -.18, .04, .2, .04, .08), ('l', .18, .05, .24, .2, .05), ('l', .22, .2, .28, .26, .025)]), ('#a87748', [('e', -.04, .17, .14, .14)])], auge=[], dicke=.12)
T['maus'] = dict(teile=[('#9a8a7a', [('e', 0, .09, .16, .09), ('e', .14, .12, .08, .06, -15), ('e', .1, .19, .045, .045), ('l', -.14, .05, -.34, .03, .02)])], auge=[(.18, .13)], dicke=.11)
T['eule'] = dict(teile=[('#8a6a4a', [('e', 0, .24, .15, .22), ('e', 0, .44, .14, .11), ('p', [(-.13, .48), (-.12, .6), (-.04, .52)]), ('p', [(.13, .48), (.12, .6), (.04, .52)])]),
                        ('#e6d3b0', [('e', .0, .26, .08, .12)])], auge=[(.05, .45), (-.05, .45)], augfarbe='gelb', dicke=.16)
T['drache'] = dict(teile=[('#6f8a4f', [('e', 0, .4, .5, .2), ('l', .35, .45, .6, .86, .2), ('e', .76, .92, .22, .11, -8), ('p', [(.6, 1.0), (.56, 1.16), (.7, 1.02)]),
                                     ('l', -.4, .42, -.8, .22, .16), ('l', -.8, .22, -1.1, .32, .09), ('p', [(-1.05, .38), (-1.25, .36), (-1.1, .22)])]
                                    + [('p', [(-.5 + i * .16, .55 - abs(i - 2) * .02), (-.44 + i * .16, .74 - abs(i - 2) * .03), (-.36 + i * .16, .56 - abs(i - 2) * .02)]) for i in range(5)] + _beine([-.28, .26], .3, .13)),
                          ('#b23f33', [('p', [(.93, .9), (1.12, .98), (1.06, .84)])])], auge=[(.8, .97)], augfarbe='gelb', dicke=.24)
T['schwein'] = dict(teile=[('#d9a79a', [('e', 0, .3, .36, .2), ('e', .36, .32, .12, .11), ('p', [(.3, .42), (.34, .54), (.4, .42)]), ('l', -.36, .36, -.42, .44, .03)] + _beine([-.22, .2], .2, .09))], auge=[(.38, .36)], dicke=.2)
T['ziege'] = dict(teile=[('#e3d9c6', [('e', 0, .46, .32, .15), ('l', .24, .5, .34, .7, .12), ('e', .4, .74, .12, .075, -20), ('l', .36, .8, .26, .92, .035), ('l', .44, .66, .44, .58, .03), ('l', -.32, .54, -.38, .62, .04)] + _beine([-.22, .2], .4, .065))], auge=[(.42, .77)], dicke=.15)
T['dachs'] = dict(teile=[('#6a655f', [('e', 0, .2, .34, .16), ('p', [(.25, .3), (.56, .14), (.25, .08)])] + _beine([-.2, .18], .12, .09)), ('#f1ece0', [('l', .3, .22, .5, .16, .04)])], auge=[(.4, .2)], dicke=.18)
# fliegende Vögel (von der Seite, Flügel hoch) – hängen am Himmel
T['flugvogel'] = dict(teile=[('#4a4640', [('e', 0, 0, .22, .055), ('p', [(-.05, 0), (-.25, .3), (.02, .12), (.1, 0)]), ('p', [(.2, .02), (.3, 0), (.2, -.02)]), ('p', [(-.18, .02), (-.36, .05), (-.36, -.05), (-.18, -.02)])])], auge=[], dicke=.05)
T['schwalbe'] = dict(teile=[('#34405a', [('e', 0, 0, .16, .05), ('p', [(-.02, 0), (-.2, .28), (-.3, .3), (-.1, .05), (.06, 0)]), ('p', [(-.12, .01), (-.4, .1), (-.26, 0), (-.4, -.1), (-.12, -.01)]), ('p', [(.14, .02), (.22, 0), (.14, -.02)])])], auge=[], dicke=.05)
T['wildgans'] = dict(teile=[('#7a7268', [('e', 0, 0, .2, .06), ('l', .15, 0, .4, .03, .04), ('p', [(-.06, 0), (-.2, .34), (0, .14), (.1, 0)]), ('p', [(-.18, .02), (-.3, .0), (-.18, -.03)])])], auge=[], dicke=.05)
T['schmetterling'] = dict(teile=[('#d9a43a', [('e', -.08, .1, .1, .12, 20), ('e', .08, .1, .1, .12, -20), ('e', -.06, -.06, .07, .08, -15), ('e', .06, -.06, .07, .08, 15)]), ('#4a3a2a', [('l', 0, -.1, 0, .14, .03)])], auge=[], dicke=.03)

T['wurm'] = dict(teile=[('#c98f86', [('l', -.3, .04, -.12, .09, .06), ('l', -.12, .09, .05, .04, .06), ('l', .05, .04, .2, .1, .06), ('l', .2, .1, .32, .05, .055)])], auge=[(.3, .07)], dicke=.07)
T['taube'] = dict(teile=[('#f1ece0', T['vogel']['teile'][0][1])], auge=[(.2, .28)], dicke=.13)
T['kraehe'] = dict(teile=[('#34302e', T['vogel']['teile'][0][1])], auge=[(.2, .28)], augfarbe='weiss', dicke=.14)


def maske(formen, x0, z0, x1, z1):
    W = int((x1 - x0) * PX); H = int((z1 - z0) * PX)
    im = Image.new('L', (W, H), 0)
    def P(x, z):
        return ((x - x0) * PX, (z1 - z) * PX)
    for f in formen:
        val = 255
        if f[0] == '-':
            val = 0; f = f[1:]
        d = ImageDraw.Draw(im)
        if f[0] == 'e':
            cx, cz, rx, rz = f[1:5]; g = math.radians(f[5]) if len(f) > 5 else 0
            pts = [P(cx + rx * math.cos(t) * math.cos(g) - rz * math.sin(t) * math.sin(g), cz + rx * math.cos(t) * math.sin(g) + rz * math.sin(t) * math.cos(g)) for t in np.linspace(0, 2 * math.pi, 48)]
            d.polygon(pts, fill=val)
        elif f[0] == 'p':
            d.polygon([P(*p) for p in f[1]], fill=val)
        elif f[0] == 'l':
            xa, za, xb, zb, w = f[1:6]
            d.line([P(xa, za), P(xb, zb)], fill=val, width=max(int(w * PX), 1))
            for (x, z) in ((xa, za), (xb, zb)):
                c = P(x, z); r = w * PX / 2
                d.ellipse([c[0] - r, c[1] - r, c[0] + r, c[1] + r], fill=val)
    return im


def grenzen(tier):
    xs, zs = [], []
    for _, formen in tier['teile']:
        for f in formen:
            if f[0] == '-':
                continue
            if f[0] == 'e':
                r = max(f[3], f[4]); xs += [f[1] - r, f[1] + r]; zs += [f[2] - r, f[2] + r]
            elif f[0] == 'p':
                xs += [p[0] for p in f[1]]; zs += [p[1] for p in f[1]]
            else:
                xs += [f[1] - f[5], f[3] + f[5], f[1] + f[5], f[3] - f[5]]; zs += [f[2] - f[5], f[4] + f[5], f[2] + f[5], f[4] - f[5]]
    return min(xs) - RAND, min(zs) - RAND, max(xs) + RAND, max(zs) + RAND


def umrisse(name, weich=2.2):
    """→ Liste (farbe, polygon [(x, z)]) je Teil (Tiername oder dict(teile=…))."""
    from .basis import umriss_aus_maske, vereinfache
    tier = T[name] if isinstance(name, str) else name
    x0, z0, x1, z1 = grenzen(tier)
    out = []
    for farbe, formen in tier['teile']:
        im = maske(formen, x0, z0, x1, z1).filter(ImageFilter.GaussianBlur(weich))
        m = np.asarray(im, float) / 255.0
        loops = umriss_aus_maske(m, alle=True)
        fl = [0.5 * np.sum(c[:, 0] * np.roll(c[:, 1], -1) - np.roll(c[:, 0], -1) * c[:, 1]) for c in loops]
        if not loops:
            continue
        haupt = fl[int(np.argmax(np.abs(fl)))]
        for c, a in zip(loops, fl):
            if a * haupt <= 0:      # Loch (umgekehrter Umlaufsinn) – auslassen
                continue
            L = np.sum(np.hypot(*np.diff(np.vstack([c, c[:1]]), axis=0).T)) / PX
            if L < 0.08:
                continue
            c = vereinfache(c, int(max(20, min(200, L / 0.022))))
            out.append((farbe, np.c_[x0 + c[:, 0] / PX, z1 - c[:, 1] / PX]))
    return out


if __name__ == '__main__':
    import os
    names = sorted(T)
    cols = 8; cell = 260
    rows = (len(names) + cols - 1) // cols
    sheet = Image.new('RGB', (cols * cell, rows * cell), '#f3ecdd')
    for i, n in enumerate(names):
        x0, z0, x1, z1 = grenzen(T[n])
        s = min((cell - 30) / ((x1 - x0) * PX), (cell - 30) / ((z1 - z0) * PX))
        layer = Image.new('RGB', (int((x1 - x0) * PX), int((z1 - z0) * PX)), '#f3ecdd')
        for farbe, formen in T[n]['teile']:
            from lw.material import FARBE
            m = maske(formen, x0, z0, x1, z1).filter(ImageFilter.GaussianBlur(2.2)).point(lambda v: 255 if v > 127 else 0)
            layer.paste(Image.new('RGB', layer.size, FARBE.get(farbe, farbe)), (0, 0), m)
        d = ImageDraw.Draw(layer)
        for (ex, ez) in T[n]['auge']:
            px, pz = (ex - x0) * PX, (z1 - ez) * PX
            d.ellipse([px - 4, pz - 4, px + 4, pz + 4], fill='#222222')
        layer = layer.resize((int(layer.width * s), int(layer.height * s)))
        ox = (i % cols) * cell + (cell - layer.width) // 2; oy = (i // cols) * cell + (cell - layer.height) // 2
        sheet.paste(layer, (ox, oy))
        ImageDraw.Draw(sheet).text(((i % cols) * cell + 6, (i // cols) * cell + 4), n, fill='#444444')
    os.makedirs('/tmp/lw', exist_ok=True)
    sheet.save('/tmp/lw/tiere.png')
