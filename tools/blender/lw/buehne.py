"""Lieschen-Werkstatt – buehne.py: der Jahreszeitentisch (Tücher, Filz, Weg, Hintergrund, Licht, Kamera, Rendern).

Koordinaten: x nach rechts, y nach hinten, z nach oben.  Das Kartenbild (hochkant 2:3) sieht den Tisch
von schräg oben; sichtbar ist etwa x ∈ [-3.3 … 3.3] vorn bis [-5 … 5] hinten, y ∈ [-1.5 … 13].
"""
import math, random, os, time
import bpy
import numpy as np
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
from . import basis as B_
from . import material as M
from .basis import gruppe, netz, Wellen, falten

HINTEN = 13.4      # y des Hintergrundtuchs

ZEIT = {
    'winter': dict(
        boden=('wolle', 'schnee', '#e3e6e6'), tuch=['eisblau', '#dfe6ea', 'waid_hell', '#c9d3e0'], filz=['schnee', '#e9e8e2', '#dfe5e8'],
        weg='#cdb692', fern=['#aebdd0', '#8fa3bf', '#c9d3e0'],
        himmel=dict(tag=('#dfe7ea', '#9fb6cc'), abend=('#e9cdb5', '#5b6f9a'), nacht=('#6e7fa8', '#27325a')),
    ),
    'fruehling': dict(
        boden=('seide', '#bcd08a', '#9fbd6e'), tuch=['#a5c476', '#e3dc9a', '#8fb86e', '#ecd0c0'], filz=['#93b660', '#a9c46e', '#86ad5c', '#b5cc7a'],
        weg='#d9bf8a', fern=['#8fb89a', '#a9c9a4', '#c5d6a0'],
        himmel=dict(tag=('#f3ecd0', '#86b4d8'), abend=('#f3cdb0', '#7f9cc9'), nacht=('#7f8fb5', '#34406c')),
    ),
    'sommer': dict(
        boden=('seide', '#b9c070', '#9aad5a'), tuch=['#dcc46a', '#a3b85e', '#e6cf80', '#8fa856'], filz=['#8a9f56', '#a3ad5a', '#c9b858', '#7a9652'],
        weg='#dcc088', fern=['#8fae92', '#b3c48c', '#7fa3a8'],
        himmel=dict(tag=('#f5e6b8', '#6fa8d6'), abend=('#f3c296', '#6f86c0'), nacht=('#6f80ad', '#2c3764')),
    ),
    'herbst': dict(
        boden=('seide', '#c8b66e', '#ad9f58'), tuch=['#cf8f52', '#d9b862', '#b9654a', '#a9a45a'], filz=['#a8a050', '#b98f48', '#c9a856', '#8f8f46'],
        weg='#e0c692', fern=['#b88a7e', '#cfa57a', '#a3879a'],
        himmel=dict(tag=('#f3dcb4', '#8fb0cc'), abend=('#f2b888', '#6f7cae'), nacht=('#73789f', '#2e3358')),
    ),
}

LICHT = {
    #          Sonne-Farbe, Stärke, Welt-Farbe, Welt-Stärke, Belichtung
    'tag':   ((1.0, 0.92, 0.80), 3.4, (0.80, 0.86, 1.0), 0.55, 0.0),
    'abend': ((1.0, 0.76, 0.58), 2.3, (0.62, 0.66, 0.95), 0.50, 0.15),
    'nacht': ((0.74, 0.80, 1.0), 1.5, (0.50, 0.56, 0.85), 0.5, 0.7),
}


class Buehne:
    def __init__(self, zeit='winter', himmel='tag', seed=1, huegel=(), res=(1000, 1500), fern=True, kam=None, boden=None):
        B_.leeren()
        M._cache.clear()
        self.zeit, self.himmel, self.seed = zeit, himmel, seed
        self.Z = ZEIT[zeit]
        self.rnd = random.Random(seed)
        self.res = res
        self.huegel = [tuple(h) for h in huegel]
        self._w = Wellen(seed, 6, 0.25, 0.8)
        self.belegt = []          # (x, y, r) – wo schon etwas steht
        self.orte = {}            # ortid → dict(pos, r)
        self.wegpunkte = None
        self.sichtschutz = []     # (x, y) der Landmarken
        self.flecke = []          # aufliegende Stücke (x, y, rx, ry, rot, dicke)
        sc = bpy.context.scene
        self.sc = sc
        self._kamera(kam)
        self._licht()
        self._boden(boden)
        self._hintergrund()
        if fern:
            self._ferne()

    # ------------------------------------------------------------ Höhe
    def h0(self, x, y):
        x = np.asarray(x, float); y = np.asarray(y, float)
        z = 0.10 * self._w(x, y)
        for hx, hy, r, hh in self.huegel:
            z = z + hh * np.exp(-((x - hx) ** 2 + (y - hy) ** 2) / (r * r))
        return z

    def h(self, x, y):
        """Höhe der Tuchoberfläche (mit Falten)."""
        x = np.asarray(x, float); y = np.asarray(y, float)
        return self.h0(x, y) + 0.05 * falten(x, y, self.seed + 11)

    def hz(self, x, y):
        return float(self.h(x, y))

    # ------------------------------------------------------------ Kamera
    def _kamera(self, kam):
        sc = self.sc
        k = dict(hoehe=18.0, neigung=38.0, vorn=-1.5, brenn=100.0, blende=1.1)
        if kam:
            k.update(kam)
        self.kam_par = k
        cd = bpy.data.cameras.new('kamera')
        cam = bpy.data.objects.new('kamera', cd)
        sc.collection.objects.link(cam)
        sc.camera = cam
        cd.lens = k['brenn']
        cd.sensor_width = 36.0
        cd.sensor_fit = 'AUTO'
        p = math.radians(k['neigung'])
        half = math.atan(18.0 / k['brenn']) if self.res[1] >= self.res[0] else math.atan(18.0 * self.res[1] / self.res[0] / k['brenn'])
        y_cam = k['vorn'] - k['hoehe'] / math.tan(p + half)
        cam.location = (k.get('x', 0.0), y_cam, k['hoehe'])
        d = Vector((0, math.cos(p), -math.sin(p)))
        cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        fokus = k['hoehe'] / math.sin(p)
        cd.dof.use_dof = k['blende'] > 0
        cd.dof.focus_distance = fokus * k.get('fokus', 0.98)
        cd.dof.aperture_fstop = max(k['blende'], 0.1)
        cd.clip_end = 200
        self.cam = cam
        sc.render.resolution_x, sc.render.resolution_y = self.res
        sc.render.resolution_percentage = 100
        bpy.context.view_layer.update()

    def projiziere(self, P, cam=None, res=None):
        """Weltpunkt → Bildpunkt (Pixel, y nach unten)."""
        cam = cam or self.cam
        res = res or self.res
        bpy.context.view_layer.update()
        self.sc.render.resolution_x, self.sc.render.resolution_y = res
        v = world_to_camera_view(self.sc, cam, Vector(P))
        return (v.x * res[0], (1.0 - v.y) * res[1])

    def strahl(self, px, py):
        W, H = self.res
        f = self.cam.data.lens
        big = max(W, H)
        v = Vector(((px / W - 0.5) * 36.0 * W / big, (0.5 - py / H) * 36.0 * H / big, -f))
        d = (self.cam.matrix_world.to_3x3() @ v).normalized()
        return Vector(self.cam.location), d

    def pix(self, px, py):
        """Bildpunkt → Bodenpunkt (x, y)."""
        o, d = self.strahl(px, py)
        # Strahl abschreiten, bis er unter das Tuch taucht, dann halbieren (sicher auch an Hügeln)
        t0 = (3.0 - o.z) / d.z
        t1 = (-1.0 - o.z) / d.z
        n = 60
        ta = t0
        for i in range(1, n + 1):
            tb = t0 + (t1 - t0) * i / n
            p = o + d * tb
            if p.z <= self.hz(p.x, p.y):
                break
            ta = tb
        for _ in range(18):
            tm = 0.5 * (ta + tb)
            p = o + d * tm
            if p.z <= self.hz(p.x, p.y):
                tb = tm
            else:
                ta = tm
        p = o + d * tb
        return (p.x, p.y)

    def himmelpos(self, px, py, vor=0.6):
        """Bildpunkt → Punkt knapp vor dem Hintergrundtuch."""
        o, d = self.strahl(px, py)
        t = (HINTEN - vor - o.y) / d.y
        return o + d * t

    def tiefe(self, y):
        """Größenausgleich: hinten etwas größer, damit alles lesbar bleibt."""
        c = self.cam.location
        d0 = math.hypot(0 - c.y, c.z)
        d = math.hypot(y - c.y, c.z)
        d5 = math.hypot(5.0 - c.y, c.z)
        return (d / d5) ** 0.55

    # ------------------------------------------------------------ Licht
    def _licht(self):
        sc = self.sc
        col, st, wcol, wst, bel = LICHT[self.himmel]
        ld = bpy.data.lights.new('fenster', 'SUN')
        ld.energy = st
        ld.color = col
        ld.angle = math.radians(28)
        lo = bpy.data.objects.new('fenster', ld)
        sc.collection.objects.link(lo)
        d = Vector((0.62, 0.42, -1.0)).normalized()     # von oben links vorn
        lo.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        # zartes Gegenlicht von rechts hinten
        l2 = bpy.data.lights.new('gegen', 'SUN')
        l2.energy = st * 0.22
        l2.color = (0.75, 0.82, 1.0)
        l2.angle = math.radians(40)
        o2 = bpy.data.objects.new('gegen', l2)
        sc.collection.objects.link(o2)
        o2.rotation_euler = Vector((-0.7, -0.5, -0.6)).normalized().to_track_quat('-Z', 'Y').to_euler()
        w = bpy.data.worlds.new('welt')
        w.use_nodes = True
        bg = w.node_tree.nodes['Background']
        bg.inputs['Color'].default_value = (wcol[0], wcol[1], wcol[2], 1)
        bg.inputs['Strength'].default_value = wst
        sc.world = w
        self.belichtung = bel

    def lampe(self, loc, col=(1.0, 0.62, 0.28), watt=60.0, r=0.08):
        """Warmes Punktlicht (Kerze, Feuer, Laterne) an Weltposition."""
        ld = bpy.data.lights.new('kerze', 'POINT')
        ld.energy = watt
        ld.color = col
        ld.shadow_soft_size = r
        lo = bpy.data.objects.new('kerze', ld)
        self.sc.collection.objects.link(lo)
        lo.location = loc
        return lo

    # ------------------------------------------------------------ Tücher
    def _boden(self, boden):
        art, c1, c2 = boden or self.Z['boden']
        x = np.arange(-10.0, 10.001, 0.07)
        y = np.arange(-6.0, HINTEN + 1.5, 0.07)
        X, Y = np.meshgrid(x, y)
        Zz = self.h(X, Y)
        nx, ny = len(x), len(y)
        verts = np.c_[X.ravel(), Y.ravel(), Zz.ravel()]
        idx = np.arange(nx * ny).reshape(ny, nx)
        faces = np.c_[idx[:-1, :-1].ravel(), idx[:-1, 1:].ravel(), idx[1:, 1:].ravel(), idx[1:, :-1].ravel()]
        mat = M.wolle(c1, c2) if art == 'wolle' else (M.filz(c1, c2) if art == 'filz' else M.seide(c1, c2))
        me = bpy.data.meshes.new('bodentuch')
        me.vertices.add(len(verts)); me.vertices.foreach_set('co', verts.ravel())
        me.loops.add(len(faces) * 4); me.loops.foreach_set('vertex_index', faces.ravel())
        me.polygons.add(len(faces))
        me.polygons.foreach_set('loop_start', np.arange(0, len(faces) * 4, 4))
        me.polygons.foreach_set('loop_total', np.full(len(faces), 4))
        me.update(); me.validate()
        me.shade_smooth()
        me.materials.append(mat)
        o = bpy.data.objects.new('bodentuch', me)
        self.sc.collection.objects.link(o)

    def _hintergrund(self):
        unten, oben = self.Z['himmel'][self.himmel]
        x = np.arange(-22.0, 22.001, 0.2)
        s = np.arange(-2.0, 22.0, 0.25)
        X, S = np.meshgrid(x, s)
        w = Wellen(self.seed + 5, 5, 0.5, 1.6)
        Y = HINTEN + 0.35 * w(X * 1.0, S * 0.15) + 0.02 * S
        verts = np.c_[X.ravel(), Y.ravel(), S.ravel()]
        nx, ny = len(x), len(s)
        idx = np.arange(nx * ny).reshape(ny, nx)
        faces = np.c_[idx[:-1, :-1].ravel(), idx[1:, :-1].ravel(), idx[1:, 1:].ravel(), idx[:-1, 1:].ravel()]
        o_, d_ = self.strahl(self.res[0] / 2.0, 0.0)
        zt = (o_ + d_ * ((HINTEN - o_.y) / d_.y)).z          # Höhe des oberen Bildrands am Tuch
        mat = M.seide(unten, None, glanz=0.5, verlauf=(round(0.28 * zt, 2), round(0.95 * zt, 2), oben))
        o = netz('himmeltuch', verts, faces, mat)
        self.himmeltuch = o

    def _ferne(self):
        """Ferne Hügelkette aus Seidentüchern vor dem Hintergrund."""
        r = random.Random(self.seed + 3)
        cols = self.Z['fern']
        for i, (yy, hh) in enumerate(((12.6, 1.5), (11.7, 1.0))):
            x = np.arange(-12.0, 12.001, 0.12)
            y = np.arange(yy - 1.6, yy + 1.2, 0.12)
            X, Y = np.meshgrid(x, y)
            w = Wellen(self.seed + 20 + i, 5, 0.25, 0.9)
            kamm = hh * (0.55 + 0.45 * w(X, X * 0 + i * 3.0))
            prof = np.exp(-((Y - yy) / 0.75) ** 2)
            Zz = self.h0(X, Y) + kamm * prof + 0.04 * falten(X, Y, self.seed + 30 + i, 1.4) - 0.02
            verts = np.c_[X.ravel(), Y.ravel(), Zz.ravel()]
            nx, ny = len(x), len(y)
            idx = np.arange(nx * ny).reshape(ny, nx)
            faces = np.c_[idx[:-1, :-1].ravel(), idx[:-1, 1:].ravel(), idx[1:, 1:].ravel(), idx[1:, :-1].ravel()]
            netz('fernhuegel', verts, faces, M.seide(cols[i % len(cols)], None, glanz=0.5))

    def fleck(self, x, y, rx, ry=None, mat=None, dz=0.035, rand=0.16, seed=None, falt=0.0, rot=0.0, name='fleck', ringe=None):
        """Unregelmäßiges Stück Filz / Seide / Wasser, das auf dem Tuch liegt."""
        ry = rx if ry is None else ry
        seed = self.rnd.randint(0, 9999) if seed is None else seed
        r = random.Random(seed)
        ph = [(r.uniform(0, 6.28), r.uniform(0.4, 1.0)) for _ in range(4)]
        nseg = max(40, int(2 * math.pi * max(rx, ry) / 0.06))
        nr = ringe or max(8, int(max(rx, ry) / 0.07))
        th = np.linspace(0, 2 * math.pi, nseg, endpoint=False)
        rr = 1.0 + rand * sum(a * np.sin((k + 2) * th + p) for k, (p, a) in enumerate(ph)) / 2.0
        t = np.linspace(0, 1, nr + 1)[1:]
        T, TH = np.meshgrid(t, th, indexing='ij')
        RR = np.broadcast_to(rr, T.shape)
        lx = T * RR * rx * np.cos(TH); ly = T * RR * ry * np.sin(TH)
        X = x + lx * math.cos(rot) - ly * math.sin(rot); Y = y + lx * math.sin(rot) + ly * math.cos(rot)
        Zz = self.h(X, Y) + dz * (1.0 - T ** 10) - 0.004
        if falt:
            Zz = Zz + falt * falten(X, Y, seed, 2.0) * (0.3 + 0.7 * T)
        self.flecke.append((x, y, rx, ry, rot, dz + (falt or 0.0)))
        verts = [(x, y, self.hz(x, y) + dz)] + list(zip(X.ravel(), Y.ravel(), Zz.ravel()))
        faces = [(0, 1 + j, 1 + (j + 1) % nseg) for j in range(nseg)]
        for i in range(nr - 1):
            for j in range(nseg):
                a = 1 + i * nseg + j; b = 1 + i * nseg + (j + 1) % nseg
                faces.append((a, a + nseg, b + nseg, b))
        return netz(name, verts, faces, mat)

    def tuchhuegel(self, x, y, r, col=None, dz=0.02):
        """Ein weiteres Seidentuch über einem Hügel (der Hügel muss in huegel stehen)."""
        col = col or self.rnd.choice(self.Z['tuch'])
        return self.fleck(x, y, r * 1.25, r * 1.1, M.seide(col), dz=dz, rand=0.22, falt=0.03, name='tuchhuegel')

    def wiese(self, x, y, rx, ry=None, col=None, **kw):
        col = col or self.rnd.choice(self.Z['filz'])
        return self.fleck(x, y, rx, ry, M.filz(col), name='wiese', **kw)

    def bach(self, punkte, breite=0.6, col='wasser'):
        """Bach aus glänzender blauer Seide durch die Punkte [(x, y), …]."""
        alt = self.wegpunkte
        self.weg(punkte, breite, schlenker=0.35, dz=0.078, mat=M.wasser(col), name='bach')
        self.bachpunkte = self.wegpunkte if getattr(self, 'bachpunkte', None) is None else np.vstack([self.bachpunkte, self.wegpunkte])
        self.wegpunkte = alt

    def weg(self, punkte, breite=0.42, col=None, schlenker=0.5, dz=0.085, mat=None, name='weg'):
        """Filzweg durch die Punkte [(x, y), …]; merkt sich die Mittellinie (für pathD)."""
        P = np.array(punkte, float)
        r = random.Random(self.seed + 7)
        Q = [P[0]]
        for i in range(len(P) - 1):
            a, b = P[i], P[i + 1]
            d = b - a; n = np.array([-d[1], d[0]]); n = n / (np.linalg.norm(n) + 1e-9)
            L = np.linalg.norm(d)
            s = schlenker * min(L * 0.18, 1.0) * r.choice((-1, 1))
            Q.append(a + d * 0.33 + n * s)
            Q.append(a + d * 0.67 - n * s * 0.6)
            Q.append(b)
        Q = np.array(Q)
        # Catmull-Rom
        E = np.vstack([Q[:1], Q, Q[-1:]])
        C = []
        for i in range(1, len(E) - 2):
            p0, p1, p2, p3 = E[i - 1], E[i], E[i + 1], E[i + 2]
            for t in np.linspace(0, 1, 14, endpoint=False):
                C.append(0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t ** 3))
        C.append(E[-2])
        C = np.array(C)
        self.wegpunkte = C
        T = np.gradient(C, axis=0); T /= (np.linalg.norm(T, axis=1, keepdims=True) + 1e-9)
        N = np.c_[-T[:, 1], T[:, 0]]
        ww = Wellen(self.seed + 9, 4, 1.0, 3.0)
        br = breite * (1.0 + 0.18 * ww(C[:, 0], C[:, 1]))
        quer = np.array([-1.0, -0.6, 0.0, 0.6, 1.0])
        hoch = np.array([0.0, 0.8, 1.0, 0.8, 0.0])
        verts, faces = [], []
        for i in range(len(C)):
            for q, hq in zip(quer, hoch):
                px, py = C[i] + N[i] * q * br[i] * 0.5
                verts.append((px, py, self.hz(px, py) + dz + 0.012 * hq))
        for i in range(len(C) - 1):
            for j in range(4):
                a = i * 5 + j
                faces.append((a, a + 1, a + 6, a + 5))
        return netz(name, verts, faces, mat or M.filz(col or self.Z['weg']))

    # ------------------------------------------------------------ Setzen
    def setze(self, fn, x, y, s=1.0, rot=0.0, dz=0.0, ausgleich=True, r=None, **kw):
        """Baustein fn(**kw) an Bodenpunkt (x, y) stellen. r = belegter Radius (für Streuung)."""
        sc = s * (self.tiefe(y) if ausgleich else 1.0)
        z = self.hz(x, y) + dz + self.auflage(x, y)
        with gruppe(getattr(fn, '__name__', 'teil'), (x, y, z), rot, sc) as g:
            res = fn(**kw)
        if r is not False:
            self.belegt.append((x, y, (r if r is not None else 0.5) * sc))
        g['info'] = res if isinstance(res, (int, float, str)) else 0
        # Lichter, die Bausteine anmelden (lokale Position, Farbe, Watt)
        for (loc, col, watt) in LICHTER_NEU:
            wp = Vector((x, y, z)) + Vector((loc[0] * math.cos(rot) - loc[1] * math.sin(rot), loc[0] * math.sin(rot) + loc[1] * math.cos(rot), loc[2])) * sc
            self.lampe(wp, col, watt * sc * sc)
        LICHTER_NEU.clear()
        return g

    def auflage(self, x, y):
        """Wie dick liegt an dieser Stelle Filz/Seide auf dem Bodentuch? (damit nichts einsinkt)"""
        d = 0.015
        for fx, fy, rx, ry, rot, dz in self.flecke:
            lx = (x - fx) * math.cos(rot) + (y - fy) * math.sin(rot); ly = -(x - fx) * math.sin(rot) + (y - fy) * math.cos(rot)
            if (lx / (rx * 0.9)) ** 2 + (ly / (ry * 0.9)) ** 2 < 1.0:
                d = max(d, dz)
        return d

    def frei(self, x, y, r, hoch=False):
        if hoch:      # Hohes (Bäume) nicht vor eine Landmarke stellen
            for ox, oy in self.sichtschutz:
                if abs(x - ox) < 1.5 and oy - 3.2 < y < oy + 0.3:
                    return False
        for bx, by, br in self.belegt:
            if (x - bx) ** 2 + (y - by) ** 2 < (r + br) ** 2:
                return False
        for W_ in (self.wegpunkte, getattr(self, 'bachpunkte', None)):
            if W_ is not None:
                d = np.min((W_[:, 0] - x) ** 2 + (W_[:, 1] - y) ** 2)
                if d < (r + 0.35) ** 2:
                    return False
        return True

    def streue(self, fn, anzahl, r=0.4, bereich=None, s=(0.8, 1.2), versuche=40, rotfrei=True, **kw):
        """n Bausteine frei verteilen (meidet Weg und Belegtes). bereich=(x0, x1, y0, y1)."""
        x0, x1, y0, y1 = bereich or (-9.0, 9.0, -1.2, 11.0)
        out = 0
        for _ in range(anzahl):
            for _ in range(versuche):
                y = self.rnd.uniform(y0, y1)
                c = self.cam.location
                br = math.hypot(y - c.y, c.z) * 18.0 * self.res[0] / max(self.res) / self.cam.data.lens      # sichtbare halbe Breite
                x = self.rnd.uniform(max(x0, -br - 0.6), min(x1, br + 0.6))
                sc = self.rnd.uniform(*s)
                if self.frei(x, y, r * sc, hoch=getattr(fn, '__name__', '') in ('tanne', 'laubbaum', 'kahlbaum', 'haus', 'muehle', 'turm')):
                    kk = {k: (v(self.rnd) if callable(v) else v) for k, v in kw.items()}
                    self.setze(fn, x, y, sc, self.rnd.uniform(-0.5, 0.5) if rotfrei else 0.0, r=r, **kk)
                    out += 1
                    break
        return out

    # ------------------------------------------------------------ Rendern
    def render(self, pfad, samples=96, res=None, cam=None, rauschgrenze=0.03):
        sc = self.sc
        res = res or self.res
        sc.render.engine = 'CYCLES'
        c = sc.cycles
        c.device = 'CPU'
        c.samples = samples
        c.use_adaptive_sampling = True
        c.adaptive_threshold = rauschgrenze
        c.use_denoising = True
        c.denoiser = 'OPENIMAGEDENOISE'
        try:
            c.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
        except Exception:
            pass
        c.max_bounces = 5; c.diffuse_bounces = 2; c.glossy_bounces = 3; c.transmission_bounces = 4
        c.caustics_reflective = False; c.caustics_refractive = False
        c.sample_clamp_indirect = 3.0
        c.filter_width = 1.6
        sc.render.threads_mode = 'AUTO'
        sc.render.resolution_x, sc.render.resolution_y = res
        sc.render.resolution_percentage = 100
        sc.camera = cam or self.cam
        vs = sc.view_settings
        vs.view_transform = 'AgX'
        try:
            vs.look = 'AgX - Medium High Contrast'
        except Exception:
            pass
        vs.exposure = self.belichtung
        sc.render.image_settings.file_format = 'PNG'
        sc.render.image_settings.color_mode = 'RGB'
        sc.render.filepath = pfad
        t = time.time()
        bpy.ops.render.render(write_still=True)
        return time.time() - t

    def ortskamera(self, pos, radius=1.6, hoch=0.6, seit=0.0, neigung=24.0):
        """Zweite Kamera nah an einer Landmarke (Ortsbild 480×320)."""
        cd = bpy.data.cameras.new('ortskamera')
        cam = bpy.data.objects.new('ortskamera', cd)
        self.sc.collection.objects.link(cam)
        cd.lens = 60.0
        cd.sensor_width = 36.0
        ziel = Vector((pos[0], pos[1], self.hz(pos[0], pos[1]) + hoch))
        dist = radius * 2.0 * 60.0 / 36.0 * 1.5
        p = math.radians(neigung); a = math.radians(seit)
        d = Vector((math.sin(a) * math.cos(p), math.cos(a) * math.cos(p), -math.sin(p)))
        cam.location = ziel - d * dist
        cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
        cd.dof.use_dof = True
        cd.dof.focus_distance = dist
        cd.dof.aperture_fstop = 1.1
        cd.clip_end = 200
        return cam


LICHTER_NEU = []     # Bausteine melden hier Lichter an: (lokale Position, Farbe, Watt)


def melde_licht(loc, col=(1.0, 0.62, 0.28), watt=40.0):
    """Von Bausteinen aufgerufen (Kerze, Feuer): Licht in lokalen Koordinaten der äußersten Gruppe."""
    LICHTER_NEU.append((tuple(loc), col, watt))
