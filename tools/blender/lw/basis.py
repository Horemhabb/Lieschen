"""Lieschen-Werkstatt – basis.py: Netze, Gruppen, Grundkörper, Umrisse, Rauschen.

Alle Bausteine entstehen in lokalen Koordinaten (Boden bei z = 0, vorn = -y) innerhalb einer
Gruppe (Empty), die dann auf die Bühne gesetzt wird.  Einheit: 1 = etwa 10 cm auf dem Tisch.
"""
import math, random
import bpy, bmesh
import numpy as np
from mathutils import Vector, noise as mnoise

_stack = []          # offene Gruppen (Empties)


def leeren():
    """Leere Szene."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    _stack.clear()


def _link(o):
    bpy.context.scene.collection.objects.link(o)
    if _stack:
        o.parent = _stack[-1]
    return o


class gruppe:
    """with gruppe('name') as g: … – alles darin wird Kind von g."""
    def __init__(self, name='g', loc=(0, 0, 0), rot=0.0, s=1.0):
        self.o = bpy.data.objects.new(name, None)
        self.o.location = loc
        self.o.rotation_euler = (0, 0, rot)
        self.o.scale = (s, s, s)

    def __enter__(self):
        _link(self.o)
        _stack.append(self.o)
        return self.o

    def __exit__(self, *a):
        _stack.pop()


def netz(name, verts, faces, mat=None, glatt=True):
    me = bpy.data.meshes.new(name)
    me.from_pydata([tuple(map(float, v)) for v in verts], [], [tuple(f) for f in faces])
    me.update()
    if glatt:
        me.shade_smooth()
    o = bpy.data.objects.new(name, me)
    if mat is not None:
        me.materials.append(mat)
    return _link(o)


def aus_bm(name, bm, mat=None, glatt=True):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    if glatt:
        me.shade_smooth()
    o = bpy.data.objects.new(name, me)
    if mat is not None:
        me.materials.append(mat)
    return _link(o)


def setz(o, loc=None, rot=None, s=None):
    if loc is not None:
        o.location = loc
    if rot is not None:
        o.rotation_euler = rot if hasattr(rot, '__len__') else (0, 0, rot)
    if s is not None:
        o.scale = s if hasattr(s, '__len__') else (s, s, s)
    return o


def fase(o, w=0.04, seg=3):
    m = o.modifiers.new('fase', 'BEVEL')
    m.width = w
    m.segments = seg
    m.limit_method = 'ANGLE'
    m.angle_limit = math.radians(35)
    m.harden_normals = True
    return o


def subsurf(o, lv=2):
    m = o.modifiers.new('sub', 'SUBSURF')
    m.levels = lv
    m.render_levels = lv
    return o


# ---------------------------------------------------------------- Grundkörper
def klotz(sx, sy, sz, mat, loc=(0, 0, 0), rot=None, r=0.05, name='klotz'):
    """Holzklotz, steht mit der Unterseite auf loc.z."""
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=1.0)
    for v in bm.verts:
        v.co.x *= sx; v.co.y *= sy; v.co.z = (v.co.z + 0.5) * sz
    o = aus_bm(name, bm, mat)
    setz(o, loc, rot)
    if r:
        fase(o, min(r, 0.45 * min(sx, sy, sz)))
    return o


def dreh(profil, mat, seg=28, loc=(0, 0, 0), rot=None, s=None, name='dreh', sy=1.0):
    """Drechselkörper aus Profil [(r, z), …] von unten nach oben; Enden werden geschlossen."""
    n = len(profil)
    verts, faces = [], []
    for (r, z) in profil:
        for j in range(seg):
            a = 2 * math.pi * j / seg
            verts.append((r * math.cos(a), r * math.sin(a) * sy, z))
    for i in range(n - 1):
        for j in range(seg):
            a = i * seg + j; b = i * seg + (j + 1) % seg
            faces.append((a, b, b + seg, a + seg))
    faces.append(tuple(range(seg - 1, -1, -1)))
    faces.append(tuple(range((n - 1) * seg, n * seg)))
    o = netz(name, verts, faces, mat)
    return setz(o, loc, rot, s)


def rund(profilpunkte, k=6):
    """Profil glätten (Catmull-Rom) – für weiche Drechselformen."""
    P = [profilpunkte[0]] + list(profilpunkte) + [profilpunkte[-1]]
    out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = [np.array(P[i + d], float) for d in (-1, 0, 1, 2)]
        for t in np.linspace(0, 1, k, endpoint=False):
            out.append(tuple(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3)))
    out.append(tuple(P[-2]))
    return [(max(r, 0.0), z) for r, z in out]


def kugel(r, mat, loc=(0, 0, 0), s=None, name='kugel', seg=24):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=r)
    return setz(aus_bm(name, bm, mat), loc, None, s)


def zyl(r, h, mat, loc=(0, 0, 0), rot=None, r2=None, seg=24, name='zyl', kante=0.0):
    """Zylinder / Kegelstumpf, steht auf loc.z."""
    r2 = r if r2 is None else r2
    if kante:
        k = kante
        prof = [(max(r - k, 0), 0), (r, k), (r2, h - k), (max(r2 - k, 0), h)]
    else:
        prof = [(r, 0), (r2, h)]
    return dreh(prof, mat, seg=seg, loc=loc, rot=rot, name=name)


def stab(p0, p1, r, mat, r2=None, seg=10, name='stab'):
    """Rundstab von p0 nach p1 (lokale Koordinaten)."""
    p0 = Vector(p0); p1 = Vector(p1)
    d = p1 - p0
    o = zyl(r, d.length, mat, r2=r2, seg=seg, name=name)
    o.location = p0
    o.rotation_mode = 'QUATERNION'
    o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(d.normalized())
    return o


def torus(R, r, mat, loc=(0, 0, 0), rot=None, seg=32, seg2=10, name='torus', s=None):
    verts, faces = [], []
    for i in range(seg):
        a = 2 * math.pi * i / seg
        for j in range(seg2):
            b = 2 * math.pi * j / seg2
            verts.append(((R + r * math.cos(b)) * math.cos(a), (R + r * math.cos(b)) * math.sin(a), r * math.sin(b)))
    for i in range(seg):
        for j in range(seg2):
            a = i * seg2 + j; b = i * seg2 + (j + 1) % seg2
            c = ((i + 1) % seg) * seg2 + (j + 1) % seg2; d = ((i + 1) % seg) * seg2 + j
            faces.append((a, d, c, b))
    return setz(netz(name, verts, faces, mat), loc, rot, s)


def knubbel(r, mat, loc=(0, 0, 0), s=None, staerke=0.25, freq=2.0, seed=0, sub=3, name='knubbel'):
    """Unregelmäßige Kugel (Wollflocke, Stein, Moos): Icokugel mit Rauschen."""
    bm = bmesh.new()
    bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1.0)
    off = Vector((seed * 7.13, seed * 3.7, seed * 1.9))
    for v in bm.verts:
        n = mnoise.noise(v.co * freq + off)
        v.co *= r * (1.0 + staerke * n)
    return setz(aus_bm(name, bm, mat), loc, None, s)


# ---------------------------------------------------------------- Umrisse (flache Holzfiguren)
def umriss_aus_maske(mask, iso=0.5, alle=False):
    """Marching Squares: längste geschlossene Kontur einer weichen Maske (2D-Array 0..1, y nach unten).
    alle=True: Liste aller Konturen (für Teile aus mehreren Inseln)."""
    h, w = mask.shape
    m = np.pad(mask, 1)
    segs = {}
    def ip(a, b, pa, pb):
        t = (iso - a) / (b - a) if b != a else 0.5
        return (pa[0] + t * (pb[0] - pa[0]), pa[1] + t * (pb[1] - pa[1]))
    ins = m > iso
    ys, xs = np.nonzero(ins[:-1, :-1] != ins[1:, 1:])
    ys2, xs2 = np.nonzero(ins[:-1, 1:] != ins[1:, :-1])
    cells = set(zip(ys.tolist(), xs.tolist())) | set(zip(ys2.tolist(), xs2.tolist()))
    edges = []
    for (y, x) in cells:
        a, b, c, d = m[y, x], m[y, x + 1], m[y + 1, x + 1], m[y + 1, x]
        pa, pb, pc, pd = (x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)
        pts = []
        if (a > iso) != (b > iso): pts.append(ip(a, b, pa, pb))
        if (b > iso) != (c > iso): pts.append(ip(b, c, pb, pc))
        if (c > iso) != (d > iso): pts.append(ip(c, d, pc, pd))
        if (d > iso) != (a > iso): pts.append(ip(d, a, pd, pa))
        if len(pts) == 2:
            edges.append((pts[0], pts[1]))
        elif len(pts) == 4:
            edges.append((pts[0], pts[1])); edges.append((pts[2], pts[3]))
    key = lambda p: (round(p[0] * 64), round(p[1] * 64))
    adj = {}
    for p, q in edges:
        adj.setdefault(key(p), []).append(q)
        adj.setdefault(key(q), []).append(p)
    best = []
    loops = []
    seen = set()
    for p, q in edges:
        if key(p) in seen:
            continue
        loop = [p]; seen.add(key(p)); cur = p
        while True:
            nxt = None
            for c in adj[key(cur)]:
                if key(c) not in seen:
                    nxt = c; break
            if nxt is None:
                break
            loop.append(nxt); seen.add(key(nxt)); cur = nxt
        if len(loop) > len(best):
            best = loop
        if len(loop) >= 8:
            loops.append(np.array(loop, float) - 1.0)
    if alle:
        return loops
    return np.array(best, float) - 1.0


def vereinfache(P, n):
    """Geschlossene Kontur gleichmäßig auf n Punkte abtasten."""
    P = np.asarray(P, float)
    Q = np.vstack([P, P[:1]])
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(Q, axis=0).T))]
    t = np.linspace(0, d[-1], n, endpoint=False)
    return np.c_[np.interp(t, d, Q[:, 0]), np.interp(t, d, Q[:, 1])]


def platte(poly, dicke, mat, name='platte', rund_w=None, seg=3):
    """Flache Holzfigur: Umriss poly [(x, z)] in der xz-Ebene, Dicke in y, weich gerundete Kanten."""
    poly = np.asarray(poly, float)
    # Umlaufsinn: gegen den Uhrzeigersinn
    a = 0.5 * np.sum(poly[:, 0] * np.roll(poly[:, 1], -1) - np.roll(poly[:, 0], -1) * poly[:, 1])
    if a < 0:
        poly = poly[::-1]
    n = len(poly)
    verts = [(x, -dicke / 2, z) for x, z in poly] + [(x, dicke / 2, z) for x, z in poly]
    faces = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))]
    for i in range(n):
        j = (i + 1) % n
        faces.append((i, i + n, j + n, j))
    # Vorderseite zeigt nach -y: Reihenfolge prüfen über Normalen später (recalc)
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    bm = bmesh.new(); bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(me); bm.free()
    me.shade_smooth()
    me.materials.append(mat)
    o = _link(bpy.data.objects.new(name, me))
    m = o.modifiers.new('fase', 'BEVEL')
    m.width = rund_w if rund_w is not None else dicke * 0.38
    m.segments = seg
    m.limit_method = 'ANGLE'
    m.angle_limit = math.radians(50)
    m.harden_normals = True
    return o


# ---------------------------------------------------------------- Rauschen (numpy, für Tücher)
class Wellen:
    """Weiches 2D-Rauschen aus gerichteten Sinuswellen (schnell, vektorisiert, mit Saat)."""
    def __init__(self, seed, n=6, k0=0.3, k1=1.2):
        r = random.Random(seed)
        self.w = [(r.uniform(k0, k1), r.uniform(0, 2 * math.pi), r.uniform(0, 2 * math.pi), r.uniform(0.5, 1.0)) for _ in range(n)]
        self.norm = sum(w[3] for w in self.w)

    def __call__(self, x, y):
        s = 0
        for k, th, ph, a in self.w:
            s = s + a * np.sin(k * (x * math.cos(th) + y * math.sin(th)) + ph)
        return s / self.norm


def falten(x, y, seed, dichte=1.0):
    """Seidenfalten: scharfe, verzogene Grate (0..1)."""
    w1 = Wellen(seed, 4, 0.25, 0.7); w2 = Wellen(seed + 1, 4, 0.25, 0.7)
    xx = x + 1.6 * w1(x, y); yy = y + 1.6 * w2(x, y)
    r = random.Random(seed + 2)
    out = 0
    for i in range(5):
        k = r.uniform(1.4, 3.2) * dichte; th = r.uniform(0, math.pi); ph = r.uniform(0, 6.28)
        g = 1.0 - np.abs(np.sin(k * (xx * math.cos(th) + yy * math.sin(th)) + ph))
        out = out + (g ** 3) * r.uniform(0.5, 1.0)
    return out / 3.0


def hexfarbe(h):
    """'#rrggbb' → lineare RGBA für Blender."""
    h = h.lstrip('#')
    c = [int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4)]
    lin = [(v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4) for v in c]
    return (lin[0], lin[1], lin[2], 1.0)
