"""Lieschen-Werkstatt – nach.py: sanfte Nachbearbeitung (Pillow/numpy) und WebP-Ausgabe.

Karte: weiches Leuchten, leichte Aquarell-Weichheit, Papierkorn, Ränder laufen unregelmäßig in Papierton aus.
"""
import io, os
import numpy as np
from PIL import Image, ImageFilter

PAPIER = (243, 236, 221)


def _rauschbild(w, h, seed, skalen=((1, 0.5), (3, 0.3), (9, 0.2))):
    r = np.random.default_rng(seed)
    out = np.zeros((h, w), np.float32)
    for sk, g in skalen:
        a = r.normal(0, 1, (h // sk + 2, w // sk + 2)).astype(np.float32)
        im = Image.fromarray(a).resize((w, h), Image.BICUBIC) if sk > 1 else Image.fromarray(a[:h, :w])
        out += np.asarray(im, np.float32)[:h, :w] * g
    return out


def veredle(im, seed=1, korn=0.035, glanz=0.22, weich=0.25, rand=0, saett=1.04):
    im = im.convert('RGB')
    w, h = im.size
    a = np.asarray(im, np.float32) / 255.0
    # weiches Leuchten (helle Stellen strahlen)
    bl = np.asarray(im.filter(ImageFilter.GaussianBlur(max(w, h) / 90.0)), np.float32) / 255.0
    hell = np.clip((bl - 0.45) / 0.55, 0, 1)
    a = 1.0 - (1.0 - a) * (1.0 - glanz * hell * bl)
    # Aquarell-Weichheit: etwas Median dazu (beruhigt Flächen, Kanten bleiben)
    if weich:
        med = np.asarray(Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)), np.float32) / 255.0
        a = a * (1 - weich) + med * weich
    # Farbe: ganz leicht wärmer, Sättigung
    g = a.mean(axis=2, keepdims=True)
    a = g + (a - g) * saett
    a = a * np.array([1.012, 1.0, 0.975], np.float32)
    # Papierkorn (multiplikativ) und feine Fasern
    n = _rauschbild(w, h, seed)
    a = a * (1.0 + korn * n[..., None])
    # Ränder in Papierton auslaufen lassen
    if rand:
        yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
        d = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy))
        wob = _rauschbild(w, h, seed + 7, ((40, 0.5), (120, 0.5)))
        t = np.clip((d + wob * rand * 0.3) / rand, 0, 1)
        t = t * t * (3 - 2 * t)
        t = 0.06 + 0.94 * t
        pap = np.array(PAPIER, np.float32) / 255.0 * (1.0 + 0.02 * n[..., None])
        a = pap * (1 - t[..., None]) + a * t[..., None]
    return Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))


def webp(im, pfad, max_kb=200, q0=86, qmin=50):
    """WebP speichern, Qualität so weit senken, dass die Datei ≤ max_kb ist."""
    os.makedirs(os.path.dirname(pfad), exist_ok=True)
    q = q0
    while True:
        buf = io.BytesIO()
        im.save(buf, 'WEBP', quality=q, method=6)
        if buf.tell() <= max_kb * 1024 or q <= qmin:
            break
        q -= 4
    with open(pfad, 'wb') as f:
        f.write(buf.getvalue())
    return buf.tell(), q


def karte(png, ziel, seed=1):
    im = veredle(Image.open(png), seed, korn=0.03, rand=40)
    return webp(im, ziel, 200)


def ort(png, ziel, seed=1):
    im = veredle(Image.open(png), seed, korn=0.02, rand=0, weich=0.15)
    return webp(im, ziel, 40, q0=84)


def titel(png, ziel, seed=1):
    im = veredle(Image.open(png), seed, korn=0.03, rand=40)
    return webp(im, ziel, 190)
