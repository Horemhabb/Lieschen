"""Lieschen-Werkstatt – material.py: Seide, Filz, Holz, Wolle, Wachs, Gold, Eis, Stein, Kristall, Licht.

Alle Materialien sind prozedural (Objekt-Koordinaten) und werden nach Parametern zwischengespeichert.
Farben als '#rrggbb' (sRGB) – Pflanzenfarben stehen in FARBE.
"""
import bpy
from .basis import hexfarbe

FARBE = dict(
    # Pflanzenfarben
    krapp='#a4503a', krapp_hell='#c9836b', rose='#d3a096', waid='#4a5d80', waid_hell='#8fa3bf', indigo='#2f3d63',
    nacht='#27325a', reseda='#b0a24c', reseda_hell='#d8cf8a', ocker='#b88a3e', gold='#d6ac52', sonne='#e6c069',
    walnuss='#5b4431', erde='#86684a', moos='#55683d', wiese='#8b9a64', maigruen='#a8b872', lind='#c5d19a',
    tanne='#3f5a45', lavendel='#8a7fa3', flieder='#b9a9c9', himmel='#a9bfd0', eisblau='#cfdde6', schnee='#f2efe8',
    wolle='#efe9dc', creme='#f1e6cf', papier='#f3ecdd', grau='#9a958c', stein='#8c8a84', kohle='#3a3632',
    rot='#b23f33', orange='#cf7d3a', gelb='#e2bd4f', pfirsich='#e6b48a', braun='#7a5536', rehbraun='#a87748',
    weiss='#f4f0e6', schwarz='#2b2826', lachs='#d98f72', mohn='#c4472f', pflaume='#6f4a66', honig='#d59a35',
    stroh='#dcc27a', kornblume='#5a78b0', korn='#d2aa4e', tuerkis='#6fa39b', wasser='#5f86a8',
    # Holz
    ahorn='#e6cfa6', linde='#dcc095', buche='#c99f6c', nuss='#7b573a',
)

_cache = {}


def farbe(c):
    if isinstance(c, str):
        if not c.startswith('#') and c not in FARBE:
            raise ValueError('unbekannte Farbe: %r' % (c,))
        return hexfarbe(FARBE.get(c, c))
    return tuple(c) if len(c) == 4 else (c[0], c[1], c[2], 1.0)


def _neu(name):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    for n in list(nt.nodes):
        nt.nodes.remove(n)
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    p = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(p.outputs['BSDF'], out.inputs['Surface'])
    return m, nt, p, out


def _n(nt, typ, **kw):
    n = nt.nodes.new(typ)
    for k, v in kw.items():
        if k.startswith('i_'):
            n.inputs[k[2:].replace('_', ' ')].default_value = v
        else:
            setattr(n, k, v)
    return n


def _koord(nt, scale=(1, 1, 1), art='Object'):
    tc = _n(nt, 'ShaderNodeTexCoord')
    mp = _n(nt, 'ShaderNodeMapping')
    mp.inputs['Scale'].default_value = scale
    nt.links.new(tc.outputs[art], mp.inputs['Vector'])
    return mp.outputs['Vector']


def _rauschen(nt, vec, scale, detail=3.0, rough=0.55):
    n = _n(nt, 'ShaderNodeTexNoise')
    n.inputs['Scale'].default_value = scale
    n.inputs['Detail'].default_value = detail
    n.inputs['Roughness'].default_value = rough
    nt.links.new(vec, n.inputs['Vector'])
    return n.outputs['Fac']


def _mix(nt, a, b, fac, art='MIX'):
    """a, b: Farbe (Tuple) oder Socket; fac: Zahl oder Socket."""
    n = _n(nt, 'ShaderNodeMix', data_type='RGBA', blend_type=art)
    for sock, v in ((n.inputs['A'], a), (n.inputs['B'], b), (n.inputs['Factor'], fac)):
        if hasattr(v, 'is_linked') or hasattr(v, 'links'):
            nt.links.new(v, sock)
        else:
            sock.default_value = v
    return n.outputs['Result']


def _rampe(nt, fac, stops):
    n = _n(nt, 'ShaderNodeValToRGB')
    el = n.color_ramp.elements
    el[0].position, el[0].color = stops[0]
    el[1].position, el[1].color = stops[-1]
    for pos, col in stops[1:-1]:
        e = el.new(pos); e.color = col
    nt.links.new(fac, n.inputs['Fac'])
    return n.outputs['Color']


def _bump(nt, p, hoehe, staerke=0.3, dist=0.02):
    b = _n(nt, 'ShaderNodeBump')
    b.inputs['Strength'].default_value = staerke
    b.inputs['Distance'].default_value = dist
    nt.links.new(hoehe, b.inputs['Height'])
    nt.links.new(b.outputs['Normal'], p.inputs['Normal'])


def _heller(c, f):
    return (min(c[0] * f, 1), min(c[1] * f, 1), min(c[2] * f, 1), 1.0)


def _zu(c, d, t):
    return tuple(c[i] * (1 - t) + d[i] * t for i in range(3)) + (1.0,)


def holz(col=None, art='ahorn', deck=0.82):
    """Unlackiertes Holz mit Maserung; col = Lasurfarbe (Maserung scheint durch)."""
    key = ('holz', col, art, deck)
    if key in _cache:
        return _cache[key]
    m, nt, p, _ = _neu('holz')
    base = farbe(art)
    vec = _koord(nt, (1.0, 1.0, 0.22))
    warp = _rauschen(nt, vec, 1.6, 2.0)
    w = _n(nt, 'ShaderNodeTexWave', wave_type='BANDS', bands_direction='X')
    w.inputs['Scale'].default_value = 3.2
    w.inputs['Distortion'].default_value = 5.0
    w.inputs['Detail'].default_value = 2.0
    w.inputs['Detail Scale'].default_value = 1.2
    nt.links.new(vec, w.inputs['Vector'])
    fein = _rauschen(nt, _koord(nt, (6, 6, 0.6)), 14.0, 4.0, 0.7)
    mas = _mix(nt, w.outputs['Fac'], fein, 0.35)
    holzf = _rampe(nt, mas, [(0.0, _heller(base, 0.74)), (0.5, _heller(base, 0.93)), (1.0, _heller(base, 1.06))])
    if col is not None:
        c = farbe(col)
        # Lasur: Farbe mit durchscheinender Maserung
        las2 = _mix(nt, c, holzf, 0.55, 'MULTIPLY')
        fleck = _rauschen(nt, _koord(nt, (1, 1, 1)), 2.2, 2.0)
        deckf = _n(nt, 'ShaderNodeMapRange')
        deckf.inputs['To Min'].default_value = deck - 0.18
        deckf.inputs['To Max'].default_value = min(deck + 0.1, 1.0)
        nt.links.new(fleck, deckf.inputs['Value'])
        farb = _mix(nt, holzf, las2, deckf.outputs['Result'])
    else:
        farb = holzf
    nt.links.new(farb, p.inputs['Base Color'])
    p.inputs['Roughness'].default_value = 0.62
    p.inputs['Specular IOR Level'].default_value = 0.35
    p.inputs['Sheen Weight'].default_value = 0.15
    _bump(nt, p, mas, 0.06, 0.01)
    _cache[key] = m
    return m


def filz(col, col2=None, grob=1.0):
    """Wollfilz: matt, flaumig, feines Faser-Rauschen."""
    key = ('filz', col, col2, grob)
    if key in _cache:
        return _cache[key]
    m, nt, p, _ = _neu('filz')
    c = farbe(col); c2 = farbe(col2) if col2 else _heller(c, 0.86)
    vec = _koord(nt)
    wolk = _rauschen(nt, vec, 1.3, 3.0)
    faser = _rauschen(nt, _koord(nt, (1, 3.5, 1)), 38.0 / grob, 4.0, 0.8)
    fein = _rauschen(nt, vec, 120.0 / grob, 2.0, 0.6)
    f1 = _mix(nt, c2, c, wolk)
    f2 = _mix(nt, f1, _heller(c, 1.18), _rampe(nt, faser, [(0.45, (0, 0, 0, 1)), (0.8, (0.5, 0.5, 0.5, 1))]))
    nt.links.new(f2, p.inputs['Base Color'])
    p.inputs['Roughness'].default_value = 1.0
    p.inputs['Specular IOR Level'].default_value = 0.1
    p.inputs['Sheen Weight'].default_value = 1.0
    p.inputs['Sheen Roughness'].default_value = 0.6
    p.inputs['Sheen Tint'].default_value = _heller(c, 1.5)
    h = _mix(nt, faser, fein, 0.5)
    _bump(nt, p, h, 0.55, 0.03 * grob)
    _cache[key] = m
    return m


def wolle(col='wolle', col2=None):
    """Rohwolle / Märchenwolle: weich, flockig."""
    key = ('wolle', col, col2)
    if key in _cache:
        return _cache[key]
    m, nt, p, _ = _neu('wolle')
    c = farbe(col); c2 = farbe(col2) if col2 else _heller(c, 0.9)
    vec = _koord(nt)
    wolk = _rauschen(nt, vec, 3.0, 3.0)
    str_ = _n(nt, 'ShaderNodeTexWave', wave_type='BANDS')
    str_.inputs['Scale'].default_value = 9.0
    str_.inputs['Distortion'].default_value = 14.0
    str_.inputs['Detail'].default_value = 3.0
    str_.inputs['Detail Scale'].default_value = 2.5
    nt.links.new(vec, str_.inputs['Vector'])
    nt.links.new(_mix(nt, c2, c, wolk), p.inputs['Base Color'])
    p.inputs['Roughness'].default_value = 1.0
    p.inputs['Specular IOR Level'].default_value = 0.05
    p.inputs['Sheen Weight'].default_value = 1.0
    p.inputs['Sheen Roughness'].default_value = 0.45
    fein = _rauschen(nt, vec, 60.0, 3.0, 0.7)
    _bump(nt, p, _mix(nt, str_.outputs['Fac'], fein, 0.3), 0.45, 0.05)
    _cache[key] = m
    return m


def seide(col, col2=None, glanz=0.42, verlauf=None):
    """Pflanzengefärbte Seide: wolkige Färbung, feines Gewebe, weicher Glanz.
    verlauf=(z0, z1, farbe_oben): Farbverlauf nach Höhe (Hintergrundtuch)."""
    key = ('seide', col, col2, glanz, verlauf)
    if key in _cache:
        return _cache[key]
    m, nt, p, _ = _neu('seide')
    c = farbe(col); c2 = farbe(col2) if col2 else _heller(c, 0.8)
    vec = _koord(nt)
    wolk = _rauschen(nt, vec, 0.35, 4.0, 0.6)
    wolk = _rampe(nt, wolk, [(0.3, (0, 0, 0, 1)), (0.72, (1, 1, 1, 1))])
    f = _mix(nt, c2, c, wolk)
    if verlauf:
        z0, z1, oben = verlauf
        sep = _n(nt, 'ShaderNodeSeparateXYZ')
        tc = _n(nt, 'ShaderNodeTexCoord')
        nt.links.new(tc.outputs['Object'], sep.inputs['Vector'])
        mr = _n(nt, 'ShaderNodeMapRange', interpolation_type='SMOOTHSTEP')
        mr.inputs['From Min'].default_value = z0
        mr.inputs['From Max'].default_value = z1
        nt.links.new(sep.outputs['Z'], mr.inputs['Value'])
        co = farbe(oben)
        f = _mix(nt, f, _mix(nt, _heller(co, 0.85), co, wolk), mr.outputs['Result'])
    nt.links.new(f, p.inputs['Base Color'])
    p.inputs['Roughness'].default_value = glanz
    p.inputs['Specular IOR Level'].default_value = 0.6
    p.inputs['Sheen Weight'].default_value = 0.5
    p.inputs['Sheen Roughness'].default_value = 0.3
    p.inputs['Sheen Tint'].default_value = _heller(c, 1.6)
    web = _n(nt, 'ShaderNodeTexWave', wave_type='BANDS')
    web.inputs['Scale'].default_value = 140.0
    nt.links.new(_koord(nt, (1, 0.3, 1)), web.inputs['Vector'])
    kn = _rauschen(nt, vec, 4.0, 3.0, 0.6)
    _bump(nt, p, _mix(nt, web.outputs['Fac'], kn, 0.7), 0.12, 0.02)
    _cache[key] = m
    return m


def wachs(col='honig'):
    key = ('wachs', col)
    if key in _cache:
        return _cache[key]
    m, nt, p, _ = _neu('wachs')
    c = farbe(col)
    p.inputs['Base Color'].default_value = c
    p.inputs['Roughness'].default_value = 0.38
    p.inputs['Subsurface Weight'].default_value = 0.8
    p.inputs['Subsurface Radius'].default_value = (1.0, 0.5, 0.2)
    p.inputs['Subsurface Scale'].default_value = 0.12
    _cache[key] = m
    return m


def gold(col='gold', rau=0.32):
    """Goldpapier / Messing."""
    key = ('gold', col, rau)
    if key in _cache:
        return _cache[key]
    m, nt, p, _ = _neu('gold')
    p.inputs['Base Color'].default_value = farbe(col)
    p.inputs['Metallic'].default_value = 0.9
    p.inputs['Roughness'].default_value = rau
    _bump(nt, p, _rauschen(nt, _koord(nt), 9.0, 2.0), 0.15, 0.02)
    # etwas Eigenleuchten, damit Sterne im Dämmerlicht nicht absaufen
    p.inputs['Emission Color'].default_value = farbe(col)
    p.inputs['Emission Strength'].default_value = 0.12
    _cache[key] = m
    return m


def licht(col='#ffd28a', staerke=6.0):
    key = ('licht', col, staerke)
    if key in _cache:
        return _cache[key]
    m, nt, p, out = _neu('licht')
    nt.nodes.remove(p)
    e = nt.nodes.new('ShaderNodeEmission')
    e.inputs['Color'].default_value = farbe(col)
    e.inputs['Strength'].default_value = staerke
    nt.links.new(e.outputs['Emission'], out.inputs['Surface'])
    _cache[key] = m
    return m


def papier(col='#f6dca0', glut=1.2):
    """Laternenpapier: durchscheinend, glimmt warm von innen."""
    key = ('papier', col, glut)
    if key in _cache:
        return _cache[key]
    m, nt, p, _ = _neu('papier')
    c = farbe(col)
    wolk = _rauschen(nt, _koord(nt), 3.0, 3.0)
    f = _mix(nt, _heller(c, 0.8), c, wolk)
    nt.links.new(f, p.inputs['Base Color'])
    p.inputs['Roughness'].default_value = 0.7
    nt.links.new(f, p.inputs['Emission Color'])
    p.inputs['Emission Strength'].default_value = glut
    _cache[key] = m
    return m


def eis():
    key = ('eis',)
    if key in _cache:
        return _cache[key]
    m, nt, p, _ = _neu('eis')
    vec = _koord(nt)
    wolk = _rauschen(nt, vec, 1.2, 3.0)
    f = _mix(nt, farbe('#b9d0de'), farbe('#e9f1f4'), wolk)
    nt.links.new(f, p.inputs['Base Color'])
    p.inputs['Metallic'].default_value = 0.75
    rr = _n(nt, 'ShaderNodeMapRange')
    rr.inputs['To Min'].default_value = 0.06
    rr.inputs['To Max'].default_value = 0.24
    nt.links.new(_rauschen(nt, vec, 2.5, 4.0), rr.inputs['Value'])
    nt.links.new(rr.outputs['Result'], p.inputs['Roughness'])
    _bump(nt, p, _rauschen(nt, vec, 7.0, 4.0, 0.7), 0.03, 0.02)
    _cache[key] = m
    return m


def wasser(col='wasser'):
    """Blaue Seide mit starkem Glanz – der Teich auf dem Jahreszeitentisch."""
    key = ('wasser', col)
    if key in _cache:
        return _cache[key]
    m, nt, p, _ = _neu('wasser')
    c = farbe(col)
    vec = _koord(nt)
    wolk = _rauschen(nt, vec, 0.9, 3.0)
    nt.links.new(_mix(nt, _heller(c, 0.72), _heller(c, 1.25), wolk), p.inputs['Base Color'])
    p.inputs['Roughness'].default_value = 0.16
    p.inputs['Specular IOR Level'].default_value = 0.8
    p.inputs['Coat Weight'].default_value = 0.6
    p.inputs['Coat Roughness'].default_value = 0.08
    w = _n(nt, 'ShaderNodeTexWave', wave_type='RINGS')
    w.inputs['Scale'].default_value = 2.2
    w.inputs['Distortion'].default_value = 3.0
    nt.links.new(vec, w.inputs['Vector'])
    _bump(nt, p, w.outputs['Fac'], 0.06, 0.03)
    _cache[key] = m
    return m


def stein(col='stein'):
    key = ('stein', col)
    if key in _cache:
        return _cache[key]
    m, nt, p, _ = _neu('stein')
    c = farbe(col)
    vec = _koord(nt)
    n1 = _rauschen(nt, vec, 3.0, 5.0, 0.65)
    nt.links.new(_mix(nt, _heller(c, 0.7), _heller(c, 1.2), n1), p.inputs['Base Color'])
    p.inputs['Roughness'].default_value = 0.75
    _bump(nt, p, _rauschen(nt, vec, 14.0, 4.0, 0.7), 0.3, 0.03)
    _cache[key] = m
    return m


def kristall(col='#d9c9ea'):
    key = ('kristall', col)
    if key in _cache:
        return _cache[key]
    m, nt, p, _ = _neu('kristall')
    c = farbe(col)
    p.inputs['Base Color'].default_value = c
    p.inputs['Roughness'].default_value = 0.12
    p.inputs['Metallic'].default_value = 0.25
    p.inputs['Specular IOR Level'].default_value = 0.9
    p.inputs['Coat Weight'].default_value = 0.8
    p.inputs['Coat Roughness'].default_value = 0.05
    p.inputs['Emission Color'].default_value = c
    p.inputs['Emission Strength'].default_value = 0.22
    _cache[key] = m
    return m


def matt(col, rau=0.8):
    """Einfarbig matt (Augen, Bemalung)."""
    key = ('matt', col, rau)
    if key in _cache:
        return _cache[key]
    m, nt, p, _ = _neu('matt')
    p.inputs['Base Color'].default_value = farbe(col)
    p.inputs['Roughness'].default_value = rau
    _cache[key] = m
    return m
