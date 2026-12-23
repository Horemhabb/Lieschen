#!/opt/bpyenv/bin/python
"""Musterbogen: alle Bausteine aus lw/teile.py auf neutralem Filz – zum Prüfen nach Änderungen.
   /opt/bpyenv/bin/python tools/blender/muster.py [seite …]   → /tmp/lw/muster_<n>.png (je 12 Teile)"""
import sys, os, inspect, traceback
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
from lw import buehne as BU, teile as T, tiere as TI, material as M

AUS = {'mit', 'flach', 'tier', 'blume', 'glocke_', 'pilz', 'rad', 'leine', 'haufen', 'biene', 'gruppe', 'netz', 'setz', 'fase', 'klotz', 'dreh', 'rund', 'kugel', 'zyl', 'stab', 'torus', 'knubbel', 'platte'}
namen = [n for n, f in inspect.getmembers(T, inspect.isfunction) if f.__module__ == T.__name__ and not n.startswith('_') and n not in AUS]
alle = [(n, {}) for n in namen] + [('tier', {'name': n}) for n in sorted(TI.T)] + [('blumen', {'art': a, 'n': 5}) for a in sorted(T.BLUMEN)] + [('vorrat', {'was': w}) for w in sorted(T.INHALT)]
seiten = [alle[i:i + 12] for i in range(0, len(alle), 12)]
wahl = [int(a) for a in sys.argv[1:]] or range(len(seiten))
print(len(alle), 'Teile,', len(seiten), 'Seiten')
for si in wahl:
    B = BU.Buehne('fruehling', 'tag', 1, [], fern=False, boden=('filz', '#d9d2bf', '#cfc7b2'))
    for i, (n, kw) in enumerate(seiten[si]):
        px = 190 + (i % 3) * 310; py = 330 + (i // 3) * 330
        x, y = B.pix(px, py)
        try:
            B.setze(getattr(T, n), x, y, 1.0, 0.0, **kw)
        except Exception:
            print('FEHLER', n, kw); traceback.print_exc()
        print(si, i, n, kw, flush=True)
    B.render('/tmp/lw/muster_%d.png' % si, 24, res=(600, 900))
