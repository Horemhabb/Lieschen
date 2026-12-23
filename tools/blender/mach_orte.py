#!/opt/bpyenv/bin/python
"""Schreibt tools/blender/orte_vorschlag.md: die vier Orte je Woche, wie sie im Bild stehen."""
import sys, os
HIER = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HIER)
import bpy  # noqa
from wochen import WOCHEN
NAME = {'wi': 'Winter', 'fr': 'Frühling', 'so': 'Sommer', 'he': 'Herbst'}
out = ['# Orte in den gerenderten Wochenblättern', '',
       'Die Inhaltsdateien `app/js/wochen_<jahreszeit>.js` gab es beim Rendern noch nicht. Die Bilder zeigen deshalb diese vier Orte',
       'je Woche (a unten/vorn → d oben/hinten). Weichen die Inhalte ab: Namen in `tools/blender/wochen/*.py` anpassen und die Woche',
       'mit `render_woche.py <blattid>` neu rendern.', '']
for sz in ('wi', 'fr', 'so', 'he'):
    out += ['## ' + NAME[sz], '', '| Blatt | Thema | a | b | c | d | Was zu sehen ist |', '|---|---|---|---|---|---|---|']
    for i in range(1, 14):
        bid = 'wk_%s%02d' % (sz, i)
        w = WOCHEN[bid]
        was = '; '.join('%s: %s' % ('abcd'[k], ', '.join(sorted(set((t[3].get('name') if t[0] == 'tier' else t[0]) for t in o['teile'] if True)))) for k, o in enumerate(w['orte']))
        out.append('| %s | %s | %s | %s |' % (bid, w['thema'], ' | '.join(o['name'] for o in w['orte']), was + ' (Licht: ' + w.get('himmel', 'tag') + ')'))
    out.append('')
open(os.path.join(HIER, 'orte_vorschlag.md'), 'w', encoding='utf-8').write('\n'.join(out))
print('orte_vorschlag.md geschrieben')
