"""Schneidet eine lange Carlotta-Aufnahme in einzelne Sätze.

Aufruf: python3 tools/stimme_schneiden.py batch.json aufnahme.mp3 woerter.json
  batch.json   – Liste [{key, text}] in der Reihenfolge der Aufnahme
  woerter.json – Wort-Zeitstempel von ElevenLabs: [{text, start, end}, ...]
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

def main(batch_path, mp3, words_path):
    batch = json.load(open(batch_path, encoding='utf-8'))
    words = [w for w in json.load(open(words_path, encoding='utf-8')) if w.get('type', 'word') == 'word']
    os.makedirs(OUT, exist_ok=True)
    files = load_bank()
    i = 0
    for n, item in enumerate(batch):
        toks = item['text'].split()
        seg = words[i:i + len(toks)]
        if len(seg) != len(toks):
            sys.exit('Zu wenige Wörter bei: ' + item['text'])
        # Plausibel? erster und letzter Token müssen passen (ohne Satzzeichen)
        norm = lambda t: re.sub(r'[^\wäöüß]', '', t.lower())
        if norm(seg[0]['text']) != norm(toks[0]) or norm(seg[-1]['text']) != norm(toks[-1]):
            sys.exit('Zeitstempel passen nicht bei: %r / %r' % (item['text'], [w['text'] for w in seg]))
        start = max(0, seg[0]['start'] - 0.06)
        nxt = words[i + len(toks)]['start'] if i + len(toks) < len(words) else seg[-1]['end'] + 0.5
        end = min(seg[-1]['end'] + 0.25, (seg[-1]['end'] + nxt) / 2)
        name = hashlib.sha1(item['key'].encode()).hexdigest()[:10] + '.mp3'
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', '%.3f' % start, '-to', '%.3f' % end, '-i', mp3,
                        '-af', 'afade=t=in:d=0.02,areverse,afade=t=in:d=0.06,areverse', '-ac', '1', '-b:a', '64k',
                        os.path.join(OUT, name)], check=True)
        files[item['key']] = name
        i += len(toks)
    save_bank(files)
    print(len(batch), 'Sätze geschnitten;', len(files), 'Aufnahmen insgesamt')

if __name__ == '__main__':
    main(*sys.argv[1:4])
