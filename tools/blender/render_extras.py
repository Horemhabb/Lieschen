#!/opt/bpyenv/bin/python
"""Lieschen – Titelbilder, Perlen und UI-Texturen:
   /opt/bpyenv/bin/python tools/blender/render_extras.py [titel] [perlen] [texturen] [winter|fruehling|sommer|herbst …]
   - app/img/zeit/<jahreszeit>.webp   1200×800  Diorama der Jahreszeit (Szenen in wochen/titel.py)
   - app/img/ui/perle_<jahreszeit>.webp  96×96 mit Transparenz (Filzperle für die Wochenkette)
   - app/img/ui/papier.webp, filz.webp, holz.webp  512×512, nahtlos kachelbar (numpy, ohne Blender)"""
import sys, os, math, io
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
import numpy as np
from PIL import Image, ImageFilter
APP = os.path.normpath(os.path.join(HIER, '..', '..', 'app'))
ZEITEN = ['winter', 'fruehling', 'sommer', 'herbst']


def titel(zeiten):
    from lw import szene, nach
    from wochen.titel import T
    for z in zeiten:
        B, info = szene.baue('zeit_' + z, T[z])
        png = '/tmp/lw/zeit_%s.png' % z
        t = B.render(png, 72, res=(1200, 800))
        kb, q = nach.titel(png, os.path.join(APP, 'img', 'zeit', z + '.webp'), seed=7)
        print('TITEL', z, round(t), 's', round(kb / 1024), 'KB', flush=True)


def perlen(zeiten):
    import bpy
    from mathutils import Vector
    from lw import basis as BA, material as M, teile as T
    os.makedirs(os.path.join(APP, 'img', 'ui'), exist_ok=True)
    for z in zeiten:
        BA.leeren(); M._cache.clear()
        sc = bpy.context.scene
        col = {'winter': ('wolle', 'schnee'), 'fruehling': ('filz', '#a8c07a'), 'sommer': ('filz', '#e0b84a'), 'herbst': ('filz', '#b8553a')}[z]
        mat = M.wolle(col[1]) if col[0] == 'wolle' else M.filz(col[1], grob=0.5)
        BA.knubbel(1.0, mat, (0, 0, 0), staerke=0.05, freq=1.5, seed=3)
        with BA.gruppe('zeichen', (0, -0.98, 0.05), 0.0, 1.0):
            if z == 'winter':
                T.stern(0.5, zacken=8)
            elif z == 'fruehling':
                for i in range(5):
                    a = math.pi / 2 + i * 2 * math.pi / 5
                    BA.kugel(1.0, M.filz('#f1d0d0', grob=0.4), (math.cos(a) * 0.3, 0, math.sin(a) * 0.3), s=(0.24, 0.1, 0.24), seg=14)
                BA.kugel(1.0, M.filz('gelb', grob=0.4), (0, -0.05, 0), s=(0.17, 0.1, 0.17), seg=14)
            elif z == 'sommer':
                T.sonne(0.34, col='#f1d27a')
            else:
                P = [(0.36 * math.sin(t) * (0.75 + 0.25 * math.cos(t)), -0.52 * math.cos(t)) for t in np.linspace(0, 2 * math.pi, 40, endpoint=False)]
                o = BA.platte(P, 0.1, M.filz('#e6b04a', grob=0.4), rund_w=0.03)
                o.rotation_euler = (0, 0.45, 0)
        cd = bpy.data.cameras.new('k'); cam = bpy.data.objects.new('k', cd); sc.collection.objects.link(cam); sc.camera = cam
        cd.lens = 85
        cam.location = (0, -6.6, 1.2)
        cam.rotation_euler = (Vector((0, 0, 0)) - Vector(cam.location)).to_track_quat('-Z', 'Y').to_euler()
        ld = bpy.data.lights.new('s', 'SUN'); ld.energy = 3.6; ld.color = (1.0, 0.93, 0.82); ld.angle = math.radians(30)
        lo = bpy.data.objects.new('s', ld); sc.collection.objects.link(lo)
        lo.rotation_euler = Vector((0.6, 0.6, -0.8)).normalized().to_track_quat('-Z', 'Y').to_euler()
        w = bpy.data.worlds.new('w'); w.use_nodes = True
        w.node_tree.nodes['Background'].inputs['Color'].default_value = (0.9, 0.9, 1.0, 1); w.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.6
        sc.world = w
        sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 96; sc.cycles.use_denoising = True
        sc.render.film_transparent = True
        sc.render.resolution_x = sc.render.resolution_y = 288; sc.render.resolution_percentage = 100
        sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA'
        sc.view_settings.view_transform = 'AgX'
        try:
            sc.view_settings.look = 'AgX - Medium High Contrast'
        except Exception:
            pass
        sc.render.filepath = '/tmp/lw/perle_%s.png' % z
        bpy.ops.render.render(write_still=True)
        im = Image.open(sc.render.filepath).convert('RGBA')
        # weicher Schatten unter der Perle
        a = im.split()[3]
        sch = Image.new('RGBA', im.size, (60, 46, 28, 0))
        sch.putalpha(a.filter(ImageFilter.GaussianBlur(7)).point(lambda v: int(v * 0.32)))
        bg = Image.new('RGBA', im.size, (0, 0, 0, 0))
        bg.alpha_composite(sch, (0, 6)); bg.alpha_composite(im)
        bg = bg.resize((96, 96), Image.LANCZOS)
        p = os.path.join(APP, 'img', 'ui', 'perle_%s.webp' % z)
        bg.save(p, 'WEBP', quality=90, method=6)
        print('PERLE', z, os.path.getsize(p), 'Bytes', flush=True)


def _kachelrauschen(n, seed, expo=1.6, aniso=(1.0, 1.0)):
    """Nahtloses Rauschen über FFT (periodisch): Spektrum ~ 1/f^expo, optional gestreckt."""
    r = np.random.default_rng(seed)
    fx = np.fft.fftfreq(n)[None, :] * aniso[0]; fy = np.fft.fftfreq(n)[:, None] * aniso[1]
    f = np.sqrt(fx * fx + fy * fy); f[0, 0] = 1.0
    spec = (r.normal(size=(n, n)) + 1j * r.normal(size=(n, n))) / f ** expo
    spec[0, 0] = 0
    a = np.real(np.fft.ifft2(spec))
    return (a - a.mean()) / (a.std() + 1e-9)


def _speichere(a, pfad, max_kb=60):
    im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
    q = 88
    while True:
        buf = io.BytesIO(); im.save(buf, 'WEBP', quality=q, method=6)
        if buf.tell() <= max_kb * 1024 or q <= 40:
            break
        q -= 6
    open(pfad, 'wb').write(buf.getvalue())
    print('TEXTUR', os.path.basename(pfad), round(buf.tell() / 1024), 'KB q', q, flush=True)


def texturen():
    n = 512
    ui = os.path.join(APP, 'img', 'ui'); os.makedirs(ui, exist_ok=True)
    # Papier: zartes Korn, feine Fasern, wolkige Tönung
    base = np.array([243, 236, 221], np.float32) / 255
    korn = _kachelrauschen(n, 1, 0.3); wolk = _kachelrauschen(n, 2, 2.2); faser = _kachelrauschen(n, 3, 1.0, (1.0, 6.0)) * 0.5 + _kachelrauschen(n, 4, 1.0, (6.0, 1.0)) * 0.5
    v = 1.0 + 0.012 * korn + 0.006 * wolk + 0.012 * np.clip(faser, -1.5, 3)
    a = base[None, None, :] * v[..., None]
    a[..., 2] *= 1.0 - 0.01 * wolk
    _speichere(a, os.path.join(ui, 'papier.webp'))
    # Filz: weiches, flaumiges Fasergewirr
    base = np.array([201, 205, 170], np.float32) / 255
    f1 = _kachelrauschen(n, 5, 1.1, (1.0, 5.0)); f2 = _kachelrauschen(n, 6, 1.1, (5.0, 1.0)); f3 = _kachelrauschen(n, 7, 0.6); wolk = _kachelrauschen(n, 8, 2.4)
    v = 1.0 + 0.035 * np.tanh(f1) + 0.035 * np.tanh(f2) + 0.02 * f3 + 0.012 * wolk
    a = base[None, None, :] * v[..., None]
    a[..., 0] *= 1.0 + 0.005 * wolk
    _speichere(a, os.path.join(ui, 'filz.webp'))
    # Holz: Maserung längs (waagerecht), nahtlos über periodische Verzerrung
    base = np.array([226, 201, 160], np.float32) / 255
    y = np.arange(n)[:, None] / n; x = np.arange(n)[None, :] / n
    warp = _kachelrauschen(n, 9, 2.6, (4.0, 1.0)) * 0.05 + _kachelrauschen(n, 10, 2.0, (8.0, 1.0)) * 0.012
    ringe = np.sin(2 * np.pi * (9 * y + warp * 9))
    fein = _kachelrauschen(n, 11, 0.9, (12.0, 1.0))
    v = 1.0 - 0.05 * (0.5 + 0.5 * ringe) ** 2 + 0.022 * fein + 0.02 * _kachelrauschen(n, 12, 2.4)
    a = base[None, None, :] * v[..., None]
    a[..., 2] *= 1.0 - 0.03 * (0.5 + 0.5 * ringe)
    _speichere(a, os.path.join(ui, 'holz.webp'))


if __name__ == '__main__':
    arg = sys.argv[1:]
    zeiten = [a for a in arg if a in ZEITEN] or ZEITEN
    alles = not any(a in ('titel', 'perlen', 'texturen') for a in arg)
    if alles or 'texturen' in arg:
        texturen()
    if alles or 'perlen' in arg:
        perlen(zeiten)
    if alles or 'titel' in arg:
        titel(zeiten)
