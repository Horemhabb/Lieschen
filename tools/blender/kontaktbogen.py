#!/opt/bpyenv/bin/python
"""Kontaktbogen einer Jahreszeit (13 Wochen nebeneinander) für die Eltern:
   /opt/bpyenv/bin/python tools/blender/kontaktbogen.py winter [zielordner]"""
import sys, os, io
from PIL import Image, ImageDraw, ImageFont
HIER = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HIER)
IMG = os.path.normpath(os.path.join(HIER, '..', '..', 'app', 'img', 'wochen'))
KURZ = {'winter': 'wi', 'fruehling': 'fr', 'sommer': 'so', 'herbst': 'he'}
NAME = {'winter': 'Winter', 'fruehling': 'Frühling', 'sommer': 'Sommer', 'herbst': 'Herbst'}


def schrift(gr):
    for p in (os.path.join(HIER, '..', '..', 'app', 'fonts'), '/usr/share/fonts'):
        for root, _, fs in os.walk(p):
            for f in sorted(fs):
                if f.lower().endswith(('.ttf', '.otf')) and ('andika' in f.lower() or 'dejavusans.ttf' == f.lower()):
                    try:
                        return ImageFont.truetype(os.path.join(root, f), gr)
                    except Exception:
                        pass
    return ImageFont.load_default()


def main(zeit, ziel='/mnt/project-files/lieschen/v3'):
    import bpy  # noqa (für wochen)
    from wochen import WOCHEN
    kw, kh, rand, kopf, fuss = 300, 450, 14, 64, 44
    sp = 7
    W = rand + sp * (kw + rand); H = kopf + 2 * (kh + fuss + rand) + rand
    bg = Image.new('RGB', (W, H), '#f3ecdd')
    d = ImageDraw.Draw(bg)
    d.text((rand, 14), 'Lieschen – Wochenblätter %s (Jahreszeitentisch, gerendert)' % NAME[zeit], fill='#5b4431', font=schrift(30))
    f2 = schrift(15)
    for i in range(13):
        bid = 'wk_%s%02d' % (KURZ[zeit], i + 1)
        x = rand + (i % sp) * (kw + rand); y = kopf + (i // sp) * (kh + fuss + rand)
        p = os.path.join(IMG, bid + '.webp')
        if os.path.exists(p):
            bg.paste(Image.open(p).convert('RGB').resize((kw, kh), Image.LANCZOS), (x, y))
        else:
            d.rectangle([x, y, x + kw, y + kh], outline='#b8a88a')
            d.text((x + 20, y + 200), 'fehlt noch', fill='#8a7a5a', font=f2)
        t = '%d  %s' % (i + 1, WOCHEN.get(bid, {}).get('thema', ''))
        zeilen = ['']
        for w in t.split(' '):
            if d.textlength(zeilen[-1] + ' ' + w, font=f2) > kw:
                zeilen.append(w)
            else:
                zeilen[-1] = (zeilen[-1] + ' ' + w).strip()
        for k, z in enumerate(zeilen[:2]):
            d.text((x, y + kh + 4 + k * 18), z, fill='#4a3a2a', font=f2)
    # 14. Feld: die vier Ortsbilder der ersten Woche als Beispiel
    x = rand + 6 * (kw + rand); y = kopf + (kh + fuss + rand)
    d.text((x, y), 'Ortsbilder (Beispiel Woche 4):', fill='#4a3a2a', font=f2)
    for k, c in enumerate('abcd'):
        p = os.path.join(IMG, 'wk_%s04%s.webp' % (KURZ[zeit], c))
        if os.path.exists(p):
            bg.paste(Image.open(p).convert('RGB').resize((300, 200), Image.LANCZOS).crop((75, 0, 225, 200)), (x + (k % 2) * 150, y + 24 + (k // 2) * 205))
    os.makedirs(ziel, exist_ok=True)
    out = os.path.join(ziel, 'kontaktbogen-%s.jpg' % zeit)
    q = 86
    while True:
        buf = io.BytesIO(); bg.save(buf, 'JPEG', quality=q, optimize=True)
        if buf.tell() <= 590 * 1024 or q <= 40:
            break
        q -= 4
    open(out, 'wb').write(buf.getvalue())
    print(out, round(buf.tell() / 1024), 'KB, q', q)


if __name__ == '__main__':
    main(*sys.argv[1:])
