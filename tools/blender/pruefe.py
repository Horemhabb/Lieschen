#!/opt/bpyenv/bin/python
"""Prüft die Wochenbeschreibungen: gibt es jeden Baustein, stimmen die Parameternamen, vier Orte je Woche?"""
import sys, os, inspect
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import bpy
from wochen import WOCHEN
from lw import teile as T, tiere, szene
bad = 0
for k, w in sorted(WOCHEN.items()):
    if len(w['orte']) != 4:
        print('ORTE', k); bad += 1
    alle = [t for o in w['orte'] for t in o['teile']] + list(w.get('deko', ())) + list(w.get('himmel_deko', ())) + [(t[0], 0, 0, t[2]) for t in w.get('streu', ())]
    for t in alle:
        fn = getattr(T, t[0], None)
        if not fn:
            print('FEHLT', k, t[0]); bad += 1; continue
        sig = inspect.signature(fn)
        if any(p.kind == p.VAR_KEYWORD for p in sig.parameters.values()):
            continue
        ok = set(sig.parameters) | {'s', 'rot', 'dz', 'r', 'vor', 'gr', 'bereich'}
        o = t[3] if len(t) > 3 else {}
        for kk in o:
            if kk not in ok:
                print('PARAM', k, t[0], kk); bad += 1
        if t[0] == 'tier' and o.get('name') not in tiere.T:
            print('TIER', k, o.get('name')); bad += 1
        if t[0] in ('vorrat',) and o.get('was') not in T.INHALT:
            print('INHALT', k, o.get('was')); bad += 1
        if t[0] == 'korb' and o.get('inhalt') and o.get('inhalt') not in T.INHALT:
            print('INHALT', k, o.get('inhalt')); bad += 1
    pts = w.get('punkte') or szene.LAGEN[w.get('lage', 'A')]
    for i in range(4):
        for j in range(i + 1, 4):
            if abs(pts[i][0] - pts[j][0]) < 260 and abs(pts[i][1] - pts[j][1]) < 300:
                print('ABSTAND', k, i, j); bad += 1
print(len(WOCHEN), 'Wochen,', bad, 'Fehler')
