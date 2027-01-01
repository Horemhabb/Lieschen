#!/usr/bin/env python3
"""Trägt die vorhandenen Tagespost-Inhalte (app/js/post_*.js) in index.html und sw.js ein.
Aufruf: python3 tools/post_einbinden.py   (nach jedem neuen Inhalts-Datei; danach VERSION in sw.js hochzählen)"""
import glob, os, re
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app')
files = sorted(os.path.basename(f) for f in glob.glob(os.path.join(root, 'js', 'post_*.js')))
p = os.path.join(root, 'index.html'); s = open(p, encoding='utf-8').read()
block = '<!--POST-INHALT-->\n' + ''.join('<script src="js/%s"></script>\n' % f for f in files) + '<!--/POST-INHALT-->'
s, n = re.subn(r'<!--POST-INHALT-->(.*?<!--/POST-INHALT-->)?', lambda m: block, s, count=1, flags=re.S)
assert n == 1, 'Marke POST-INHALT fehlt in index.html'
open(p, 'w', encoding='utf-8').write(s)
p = os.path.join(root, 'sw.js'); s = open(p, encoding='utf-8').read()
line = 'var POST = [' + ', '.join("'js/%s'" % f for f in files) + '];'
s, n = re.subn(r'var POST = \[.*?\];', lambda m: line, s, count=1, flags=re.S)
assert n == 1, 'Zeile „var POST = […];“ fehlt in sw.js'
open(p, 'w', encoding='utf-8').write(s)
print(len(files), 'Inhaltsdateien eingetragen:', ' '.join(files))
