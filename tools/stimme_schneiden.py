"""Schneidet eine lange Carlotta-Aufnahme in einzelne Sätze.

Aufruf: python3 tools/stimme_schneiden.py batch.json aufnahme.mp3 [woerter.json]
  batch.json   – Liste [{key, text, say?}] in der Reihenfolge der Aufnahme
                 (say = so geschrieben, wie Carlotta es sprechen soll, z. B. Wehbstuhl)
  woerter.json – Wort-Zeitstempel von ElevenLabs: [{text, start, end}, ...]
  Ohne woerter.json (ElevenLabs liefert bei langen Aufnahmen keine Zeitstempel) werden die
  Satzgrenzen über die Sprechpausen gefunden: jede Pause wird einem Satzende zugeordnet,
  passend zur erwarteten Länge der Sätze (Buchstaben zählen). Zu große Abweichung → Abbruch.
Schreibt app/audio/carlotta/<nr>.mp3 und ergänzt app/js/stimme.js.
"""
import json, os, re, subprocess, sys, hashlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'app', 'audio', 'carlotta')
BANK = os.path.join(ROOT, 'app', 'js', 'stimme.js')

def load_bank():
    if not os.path.exists(BANK):
        return {}
    src = open(BANK, encoding='utf-8').read()
    m = re.search(r'files: (\{.*\})\s*\};', src, re.S)
    return json.loads(m.group(1)) if m else {}

def save_bank(files):
    body = json.dumps(files, ensure_ascii=False, indent=1, sort_keys=True)
    open(BANK, 'w', encoding='utf-8').write(
        "/* Lieschen – Aufnahmen der Stimme Carlotta (ElevenLabs, eleven_multilingual_v2).\n"
        " * Erzeugt mit tools/stimme_texte.mjs und tools/stimme_schneiden.py, nicht von Hand ändern.\n"
        " * Schlüssel = L.speech.key(text). */\n"
        "(function (L) {\n  'use strict';\n  L.audioBank = { name: 'Carlotta', base: 'audio/carlotta/', files: " + body + "\n  };\n})(window.L = window.L || {});\n")

def pauses(mp3):
    # Für Wortlisten (kurze Pausen) feiner suchen: STILLE="-30dB:0.08" – das Zuordnen wählt dann die passenden Pausen
    noise, d = os.environ.get('STILLE', '-40dB:0.25').split(':')
    out = subprocess.run(['ffmpeg', '-hide_banner', '-i', mp3, '-af', 'silencedetect=noise=%s:d=%s' % (noise, d), '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    ends = [(float(a), float(b)) for a, b in re.findall(r'silence_end: ([\d.]+) \| silence_duration: ([\d.]+)', out)]
    dur = float(re.search(r'Duration: (\d+):(\d+):([\d.]+)', out).groups()[2]) + 60 * float(re.search(r'Duration: (\d+):(\d+)', out).group(2))
    return [(e - d, e) for e, d in ends], dur

def spans_by_pauses(batch, mp3):
    """Gibt je Eintrag (start, ende) in Sekunden zurück.
    Satzenden (.!?) müssen auf eine Pause fallen, Komma/Doppelpunkt dürfen; jede Strecke zwischen
    zwei Pausen muss zur Silbenzahl passen (dynamische Programmierung)."""
    P, total = pauses(mp3)
    lead = P[0][1] if P and P[0][0] < 0.05 else 0.0
    P = [p for p in P if p[0] > 0.05 and p[1] < total - 0.05]
    syl = lambda u: len(re.findall(r'[aeiouäöüy]+', u.lower()))
    # Abschnitte: (silben, pflicht, eintrag, letzter_abschnitt_des_eintrags)
    segs = []
    for n, item in enumerate(batch):
        parts = re.findall(r'[^.!?,:;]+[.!?,:;]*', item.get('say', item['text']))
        for i, u in enumerate(parts):
            last = i == len(parts) - 1
            segs.append((syl(u), last or bool(re.search(r'[.!?]', u)), n, last))
    S, M = len(segs), len(P)
    cum = [0]
    for x in segs: cum.append(cum[-1] + x[0])
    req = [x[1] for x in segs]
    # Grenzen 0..S-2 (nach Abschnitt i); Start = virtuelle Pause -1 bei lead, Ende = total
    def solve(rate, c0):
        INF = 1e18
        def cost(t0, t1, n_syl):
            e = rate * n_syl + c0
            return ((t1 - t0 - e) / e) ** 2 * (1 + n_syl / 6.0)
        best = {}   # (i, j) -> (kosten, vorher)
        def starts(i):   # frühere Grenze i0 < i, kein Pflichtende dazwischen
            i0 = i - 1
            while i0 >= -1:
                yield i0
                if i0 >= 0 and req[i0]: break
                i0 -= 1
        for i in range(S - 1):
            for j in range(M):
                bv = (INF, None)
                for i0 in starts(i):
                    n_syl = cum[i + 1] - cum[i0 + 1]
                    if i0 == -1:
                        skipped = sum(P[x][1] - P[x][0] for x in range(j))
                        v = cost(lead, P[j][0] - skipped, n_syl) + 0.5 * j
                        if v < bv[0]: bv = (v, None)
                    else:
                        for j0 in range(max(0, j - 8), j):
                            pv = best.get((i0, j0))
                            if not pv or pv[0] >= INF: continue
                            skipped = sum(P[x][1] - P[x][0] for x in range(j0 + 1, j))
                            v = pv[0] + cost(P[j0][1], P[j][0] - skipped, n_syl) + 0.5 * (j - j0 - 1)
                            if v < bv[0]: bv = (v, (i0, j0))
                best[(i, j)] = bv
        bv, end = INF, None
        for i0 in starts(S - 1):
            for j0 in range(M):
                pv = best.get((i0, j0))
                if not pv or pv[0] >= INF: continue
                skipped = sum(P[x][1] - P[x][0] for x in range(j0 + 1, M))
                v = pv[0] + cost(P[j0][1], total - skipped, cum[S] - cum[i0 + 1]) + 0.5 * (M - j0 - 1)
                if v < bv: bv, end = v, (i0, j0)
        assign = {}
        k = end
        while k:
            assign[k[0]] = k[1]; k = best[k][1]
        return assign
    rate, c0 = (total - lead - sum(b - a for a, b in P)) / cum[S], 0.15
    for _ in range(2):
        assign = solve(rate, c0)
        # Tempo aus der Zuordnung neu schätzen
        ks = sorted(assign); t, n = 0.0, 0
        prev_t, prev_i = lead, -1
        for i in ks:
            t += P[assign[i]][0] - prev_t; n += cum[i + 1] - cum[prev_i + 1]; prev_t, prev_i = P[assign[i]][1], i
        rate = t / n
    # Jede Satz-Pflichtgrenze muss zugeordnet sein
    for i in range(S - 1):
        if req[i] and i not in assign:
            sys.exit('Keine Pause für Satzende bei Abschnitt %d' % i)
    res, ratios = [], []
    for n in range(len(batch)):
        idx = [i for i, x in enumerate(segs) if x[2] == n]
        a = lead if idx[0] == 0 else P[assign[idx[0] - 1]][1]
        b = total if idx[-1] == S - 1 else P[assign[idx[-1]]][0]
        n_syl = cum[idx[-1] + 1] - cum[idx[0]]
        inner = sum(p[1] - p[0] for p in P if p[0] > a and p[1] < b)
        ratios.append((b - a - inner) / (rate * n_syl + 0.15))
        res.append((max(0, a - 0.05), min(total, b + 0.2)))
    print('Pausen: %d, Abschnitte: %d, Tempo je Eintrag %.2f–%.2f' % (M, S, min(ratios), max(ratios)))
    spans_by_pauses.ratios = ratios
    if min(ratios) < 0.55 or max(ratios) > 1.7:
        sys.exit('Pausen passen nicht zu den Sätzen')
    return res

def cut(mp3, start, end, name):
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', '%.3f' % start, '-to', '%.3f' % end, '-i', mp3,
                    '-af', 'afade=t=in:d=0.02,areverse,afade=t=in:d=0.06,areverse', '-ac', '1', '-b:a', '64k',
                    os.path.join(OUT, name)], check=True)

def main(batch_path, mp3, words_path=None):
    batch = json.load(open(batch_path, encoding='utf-8'))
    if not words_path:
        os.makedirs(OUT, exist_ok=True)
        files = load_bank()
        for item, (a, b) in zip(batch, spans_by_pauses(batch, mp3)):
            name = hashlib.sha1(item['key'].encode()).hexdigest()[:10] + '.mp3'
            cut(mp3, a, b, name)
            files[item['key']] = name
        save_bank(files)
        print(len(batch), 'Sätze geschnitten;', len(files), 'Aufnahmen insgesamt')
        return
    words = json.load(open(words_path, encoding='utf-8'))
    words = [w for w in (words['words'] if isinstance(words, dict) else words) if w.get('type', 'word') == 'word']
    os.makedirs(OUT, exist_ok=True)
    files = load_bank()
    # Wort-Zeitstempel (z. B. aus der ElevenLabs-Transkription) geben die grobe Lage; geschnitten wird
    # in der Stille, die der Mitte zwischen zwei Einträgen am nächsten liegt.
    out = subprocess.run(['ffmpeg', '-hide_banner', '-i', mp3, '-af', 'silencedetect=noise=-35dB:d=0.06', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    sil = [(float(e) - float(d), float(e)) for e, d in re.findall(r'silence_end: ([\d.]+) \| silence_duration: ([\d.]+)', out)]
    total = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3],
                                 capture_output=True, text=True).stdout)
    norm = lambda t: re.sub(r'[^\wäöüß]', '', t.lower())
    i, firsts, lasts = 0, [], []
    for item in batch:
        toks = item.get('say', item['text']).split()
        seg = words[i:i + len(toks)]
        if len(seg) != len(toks) or norm(seg[0]['text']) != norm(toks[0]) or norm(seg[-1]['text']) != norm(toks[-1]):
            sys.exit('Zeitstempel passen nicht bei: %r / %r' % (item['text'], [w['text'] for w in seg]))
        firsts.append(seg[0]); lasts.append(seg[-1]); i += len(toks)
    if i != len(words):
        sys.exit('Mehr Wörter in der Aufnahme als erwartet: %d statt %d' % (len(words), i))
    cuts = []   # (ende des vorigen, anfang des nächsten)
    for n in range(len(batch) - 1):
        a, b = lasts[n]['end'], firsts[n + 1]['start']
        mid = (a + b) / 2
        near = [x for x in sil if x[1] > a - 0.5 and x[0] < b + 0.5]
        if not near:
            sys.exit('Keine Pause zwischen %r und %r' % (batch[n]['text'], batch[n + 1]['text']))
        x = min(near, key=lambda x: 0 if x[0] <= mid <= x[1] else min(abs(x[0] - mid), abs(x[1] - mid)))
        cuts.append(x)
    lead = sil[0][1] if sil and sil[0][0] < 0.05 else 0.0
    for n, item in enumerate(batch):
        st = lead if n == 0 else cuts[n - 1][1]
        en = total if n == len(batch) - 1 else cuts[n][0]
        st, en = max(0, st - 0.05), min(total, en + 0.15)
        if en - st < 0.25:
            sys.exit('Zu kurz: %r (%.2f s)' % (item['text'], en - st))
        name = hashlib.sha1(item['key'].encode()).hexdigest()[:10] + '.mp3'
        cut(mp3, st, en, name)
        files[item['key']] = name
    save_bank(files)
    print(len(batch), 'Einträge geschnitten;', len(files), 'Aufnahmen insgesamt')

if __name__ == '__main__':
    main(*sys.argv[1:4])
