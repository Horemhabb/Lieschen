"""Herbst (wk_he01 … wk_he13): Krapprot, Ocker, Laub, Ernte, Laternen."""
from .winter import F, K, TI, sterne, NACHT
from .fruehling import tag

HK = ['#c9743a', '#b5503a', '#d6a03e', '#a8622f']
W = {}

W['wk_he01'] = dict(
    thema='Apfelernte', zeit='herbst', himmel='tag', seed=401, lage='A',
    orte=[
        dict(name='Der Apfelbaum', radius=1.6, hoch=1.2, teile=[
            ('laubbaum', 0, 0.2, {'h': 2.9, 'krone': '#8a9a52', 'frucht': '#b8452f', 'breit': 1.15, 'saat': 2}), ('leiter', 0.7, -0.25, {'l': 1.5}), K('krapp', 0.7, -0.3, dz=0.55, s=0.8), K('waid', -0.9, -0.5), ('korb', -0.2, -0.75, {'inhalt': 'aepfel'})]),
        dict(name='Die Apfelkörbe', radius=1.5, hoch=0.6, teile=[
            ('korb', -0.7, 0.1, {'inhalt': 'aepfel', 'r': 0.36}), ('korb', 0.1, 0.3, {'inhalt': 'birnen', 'r': 0.32}), ('korb', 0.8, 0.0, {'inhalt': 'aepfel', 'r': 0.3}), ('schubkarre', 0.1, -0.6, {'ladung': 'aepfel'}), F('rose', -1.3, -0.4, tuch='creme')]),
        dict(name='Die Streuobstwiese', radius=1.6, hoch=0.7, teile=[
            ('laubbaum', -0.9, 0.4, {'h': 2.0, 'krone': '#9a9a4a', 'frucht': '#c9a83a'}), ('laubbaum', 0.9, 0.5, {'h': 2.2, 'krone': '#a8843a', 'frucht': '#b8452f'}), ('vorrat', 0, -0.2, {'was': 'aepfel', 'breit': 0.5, 'n': 9}),
            TI('igel', -0.5, -0.6), TI('schaf', 0.7, -0.5, links=True, s=0.9)]),
        dict(name='Der Apfelkeller', radius=1.5, hoch=0.8, teile=[
            ('huette', 0, 0.3, {}), ('fass', -1.0, -0.3, {}), ('gestell', 0.9, -0.2, {'haengt': 'aepfel', 'b': 1.0, 'h': 0.9, 'n': 4}), ('korb', 0, -0.6, {'inhalt': 'aepfel'})]),
    ],
    himmel_deko=tag(790, ((220, 85, 1.6), (500, 120, 1.2)), ((650, 150, 'flugvogel'),)),
    deko=[('vorrat', 520, 1080, {'was': 'aepfel', 'n': 5}), ('laubbaum', 850, 1180, {'krone': '#b5503a', 'frucht': '#c9a83a', 'h': 2.1}), ('vorrat', 150, 900, {'was': 'birnen', 'n': 5}), ('laubhaufen', 820, 640, {})],
)

W['wk_he02'] = dict(
    thema='Kartoffelfeuer auf dem Acker', zeit='herbst', himmel='abend', seed=402, lage='B',
    orte=[
        dict(name='Der Kartoffelacker', radius=1.6, hoch=0.5, filz='#8a6a4c', teile=[
            ('acker', 0, 0.2, {'l': 2.7, 'b': 1.5, 'reihen': 4, 'pflanze': 'kartoffel', 'col': '#7a5a40'}), F('erde', -0.7, -0.75, hut='hut', hutfarbe='walnuss'), K('rose', 0.1, -0.8), ('korb', 0.8, -0.8, {'inhalt': 'kartoffeln'})]),
        dict(name='Das Kartoffelfeuer', radius=1.5, hoch=0.7, filz='#8a6a4c', teile=[
            ('feuer', 0, 0.1, {'s': 1.1}), K('krapp', -0.95, 0.0, muetze='ocker', arm=('nuss', 1.0)), K('waid', 0.95, 0.0, muetze='krapp', arm=('nuss', 1.0)), F('walnuss', 0.1, 0.8, hut='hut', hutfarbe='erde'), ('vorrat', -0.3, -0.65, {'was': 'kartoffeln', 'n': 6})]),
        dict(name='Der Kartoffelkarren', radius=1.7, hoch=0.8, teile=[
            ('wagen', -0.5, 0.1, {'ladung': 'saecke', 'zug': 'esel'}), ('sack', -0.6, -0.65, {'offen': 'kartoffeln'}), TI('hund', 0.6, -0.7)]),
        dict(name='Die Krähen', radius=1.5, hoch=0.9, filz='#8a6a4c', teile=[
            ('acker', 0, 0.2, {'l': 2.4, 'b': 1.2, 'reihen': 4, 'col': '#7a5a40'}), ('vogelscheuche', 0, 0.2, {'kleid': 'krapp', 's': 1.1}), TI('kraehe', 0.5, 0.2, dz=1.02, s=0.8), TI('kraehe', -0.8, -0.5), TI('kraehe', 0.7, -0.6, links=True)]),
    ],
    himmel_deko=[('sonne', 250, 110, {'r': 0.5, 'col': '#e9a85a'}), ('wolke', 600, 90, {'w': 1.6, 'col': '#f1d9c9'}), ('tier', 820, 110, {'name': 'flugvogel', 's': 1.3}), ('tier', 890, 150, {'name': 'flugvogel', 's': 1.1})],
    deko=[('strohballen', 240, 1230, {}), ('haus', 860, 880, {'s': 0.85, 'licht': True}), ('laubhaufen', 150, 640, {})],
)

W['wk_he03'] = dict(
    thema='Drachenwind auf dem Stoppelfeld', zeit='herbst', himmel='tag', seed=403, lage='C',
    orte=[
        dict(name='Die Drachenwiese', radius=1.5, hoch=0.9, teile=[
            K('krapp', -0.5, 0, muetze='waid'), ('drachen', -0.1, 0.3, {'dz': 1.7, 'schnur': 1.4, 's': 0.9}), K('gelb', 0.6, -0.2, muetze='krapp'), ('drachen', 1.1, 0.2, {'dz': 1.3, 'col': 'waid', 'col2': 'rose', 'schnur': 1.0, 's': 0.7}), TI('hund', -1.1, -0.5)]),
        dict(name='Das Stoppelfeld', radius=1.6, hoch=0.5, filz='#c9a85e', teile=[
            ('acker', 0, 0.2, {'l': 2.6, 'b': 1.4, 'reihen': 4, 'pflanze': 'stoppel', 'col': '#b99a52'}), ('strohballen', -0.6, 0.2, {}), ('strohballen', 0.6, 0.4, {'rund_': False}), TI('maus', 0.2, -0.7, s=1.4), TI('kraehe', -0.9, -0.7)]),
        dict(name='Die Windmühle', radius=1.6, hoch=1.2, teile=[
            ('muehle', 0, 0.2, {}), ('laub', -0.9, -0.4, {'n': 9}), F('walnuss', 0.95, -0.4, hut='hut', hutfarbe='erde'), ('sack', -0.6, -0.6, {})]),
        dict(name='Die Drachenwerkstatt', radius=1.5, hoch=0.7, teile=[
            ('tisch', 0, 0.1, {'l': 1.4, 'b': 0.8}), ('drachen', 0, 0.1, {'dz': 0.53, 'schnur': 0, 'rot': 0.4, 's': 0.7}), F('waid', -1.1, -0.1, hut='kappe', hutfarbe='krapp'), K('rose', 1.0, -0.2), ('drachen', 1.3, 0.5, {'dz': 0.6, 'col': 'reseda', 'col2': 'krapp', 'schnur': 0, 's': 0.8})]),
    ],
    himmel_deko=tag(170, ((450, 85, 1.5),)) + [('drachen', 640, 110, {'s': 1.0, 'schnur': 0, 'rot': 0.4}), ('drachen', 860, 130, {'s': 0.8, 'col': 'waid', 'col2': 'gelb', 'schnur': 0, 'rot': -0.3})],
    deko=[('strohballen', 830, 1230, {}), ('laubhaufen', 150, 1180, {}), ('strohballen', 500, 800, {}), ('laub', 850, 480, {'n': 10})],
)

W['wk_he04'] = dict(
    thema='Michaeli: Mut, Drache und Ritter', zeit='herbst', himmel='tag', seed=404, lage='D',
    bach=[[(1010, 520), (760, 600), (520, 640), (265, 720), (-20, 800)]],
    orte=[
        dict(name='Die Drachenhöhle', radius=1.7, hoch=0.7, filz=None, teile=[
            ('hoehle', -0.5, 0.4, {'r': 0.9, 'moos_': True, 'col': '#8a8478'}), TI('drache', 0.4, -0.3, s=1.0), ('kristall', -1.2, -0.5, {'col': '#d9b0a0'}), ('steine', 1.1, 0.4, {})]),
        dict(name='Der Ritter', radius=1.5, hoch=1.0, teile=[
            ('ritter', 0, 0, {'pferd': 'schimmel', 's': 1.05}), ('stern', -0.9, 0.2, {'dz': 1.6, 'r': 0.26, 'zacken': 8}), K('waid', -1.0, -0.5), ('laub', 0.8, -0.6, {'n': 8})]),
        dict(name='Die Mutbrücke', radius=1.5, hoch=0.6, filz=None, weg_vor=0.0, teile=[
            ('bruecke', 0, 0.0, {'l': 1.8, 'rot': 1.35}), K('krapp', 0, 0.0, dz=0.5, s=0.9), F('pflaume', -1.0, -0.7, tuch='creme'), ('kristall', 1.1, -0.5, {})]),
        dict(name='Die Burg', radius=1.6, hoch=1.1, teile=[
            ('burg', -0.3, 0.3, {}), ('ritter', 0.5, -0.5, {'umhang': 'waid', 's': 0.8}), ('wimpel', 0.3, -0.2, {'b': 1.8, 'h': 0.9, 'n': 6, 'farben': ['krapp', 'gold']})]),
    ],
    himmel_deko=tag(250, ((560, 90, 1.5),)) + [('stern', 780, 110, {'r': 0.32, 'zacken': 5, 'schweif': True}), ('stern', 900, 70, {'r': 0.14})],
    deko=[('laubhaufen', 160, 1150, {}), ('laub', 830, 1230, {'n': 10}), ('kristall', 520, 480, {'col': '#d9b0a0'})],
)

W['wk_he05'] = dict(
    thema='Erntedank: Erntekrone und Brot', zeit='herbst', himmel='tag', seed=405, lage='E',
    orte=[
        dict(name='Die Erntekrone', radius=1.5, hoch=1.1, teile=[
            ('erntekrone', 0, 0.2, {'h': 2.3}), ('garbe', -0.8, -0.2, {}), ('garbe', 0.8, -0.2, {}), K('rose', -0.4, -0.65), K('waid', 0.4, -0.65), ('vorrat', 0, -0.9, {'was': 'kuerbis', 'n': 2})]),
        dict(name='Das Brotbacken', radius=1.5, hoch=0.7, filz='#d9c08e', teile=[
            ('backofen', -0.3, 0.2, {}), F('creme', -1.2, -0.3, hut='kappe', hutfarbe='weiss'), ('korb', 1.0, -0.5, {'inhalt': 'brot', 'r': 0.34}), ('sack', 1.2, 0.2, {'col': '#e6dcc6'})]),
        dict(name='Der Erntetisch', radius=1.5, hoch=0.8, teile=[
            ('tisch', 0, 0.1, {'l': 1.7, 'b': 0.8, 'decke': 'krapp'}), ('vorrat', -0.5, 0.1, {'was': 'aepfel', 'dz': 0.52, 'n': 6, 'breit': 0.15}), ('vorrat', 0, 0.1, {'was': 'brot', 'dz': 0.52, 'n': 2, 'breit': 0.1}), ('vorrat', 0.5, 0.1, {'was': 'trauben', 'dz': 0.52, 'breit': 0.14}),
            ('vorrat', -0.6, -0.6, {'was': 'kuerbis', 'n': 3}), ('garbe', 1.2, -0.2, {}), ('korb', 0.4, -0.65, {'inhalt': 'birnen'}), ('kerze', -1.2, -0.1, {'h': 0.6})]),
        dict(name='Das Kürbisfeld', radius=1.6, hoch=0.5, filz='#8a6a4c', teile=[
            ('acker', 0, 0.2, {'l': 2.5, 'b': 1.4, 'reihen': 3, 'pflanze': 'kuerbis', 'col': '#7a5a40'}), ('schubkarre', -0.6, -0.7, {'ladung': 'kuerbis'}), F('ocker', 0.5, -0.7, hut='hut', hutfarbe='stroh')]),
    ],
    himmel_deko=tag(500, ((180, 90, 1.5), (830, 100, 1.4)), ((660, 150, 'flugvogel'),)),
    deko=[('turm', 830, 600, {'s': 0.85}), ('vorrat', 160, 950, {'was': 'kuerbis', 'n': 3}), ('garbe', 820, 1240, {}), ('laubhaufen', 150, 520, {})],
)

W['wk_he06'] = dict(
    thema='Most und Traubensaft pressen', zeit='herbst', himmel='tag', seed=406, lage='F',
    orte=[
        dict(name='Der Weinberg', radius=1.7, hoch=0.7, filz='#8a6a4c', teile=[
            ('acker', 0, 0.3, {'l': 2.6, 'b': 1.5, 'reihen': 3, 'pflanze': 'rebe', 'col': '#7a5a40'}), K('pflaume', -0.5, -0.7), ('korb', 0.3, -0.75, {'inhalt': 'trauben'})]),
        dict(name='Die Presse', radius=1.5, hoch=0.9, filz='#d9c08e', teile=[
            ('presse', 0, 0.2, {'s': 1.1}), F('walnuss', -1.1, -0.1, hut='hut', hutfarbe='erde'), ('korb', 1.0, -0.2, {'inhalt': 'aepfel'}), ('korb', 0.8, 0.5, {'inhalt': 'trauben'}), K('rose', 0.5, -0.7)]),
        dict(name='Die Fässer', radius=1.5, hoch=0.7, teile=[
            ('fass', -0.6, 0.3, {'h': 0.8, 'r': 0.34}), ('fass', 0.2, 0.4, {'h': 0.7, 'r': 0.3}), ('fass', 0.9, 0.2, {'h': 0.55, 'r': 0.24}), ('wagen', 0, -0.55, {'ladung': 'fass', 's': 0.85}), TI('katze', -1.2, -0.3)]),
        dict(name='Der Saftstand', radius=1.5, hoch=0.9, teile=[
            ('stand', 0, 0.1, {'inhalt': ['glaeser', 'trauben', 'birnen'], 'dach': 'pflaume'}), F('krapp', 0, 0.6, tuch='creme'), K('gelb', -0.9, -0.5), ('glaeser', 0.8, -0.5, {'n': 3, 'col': ['#8a3a4a', '#c9954f']})]),
    ],
    himmel_deko=tag(790, ((220, 85, 1.6), (500, 120, 1.2)), ((120, 150, 'flugvogel'),)),
    deko=[('vorrat', 240, 1230, {'was': 'trauben'}), ('laubbaum', 850, 900, {'krone': '#b5503a', 'frucht': '#c9a83a', 'h': 2.1}), ('fass', 850, 560, {})],
)

W['wk_he07'] = dict(
    thema='Pilze im Herbstwald', zeit='herbst', himmel='tag', seed=407, lage='A',
    orte=[
        dict(name='Der Fliegenpilzkreis', radius=1.5, hoch=0.5, filz='#7f8048', teile=[
            ('pilz', 0, 0.05, {'h': 0.75})] + [('pilz', 0.85 * __import__('math').cos(i * 0.9), 0.6 * __import__('math').sin(i * 0.9), {'h': 0.3 + 0.06 * (i % 3)}) for i in range(7)] + [('zwerg', -1.3, -0.3, {}), TI('schnecke', 0.4, -0.85)]),
        dict(name='Die Steinpilze', radius=1.5, hoch=0.8, filz='#7f8048', teile=[
            ('tanne', -0.8, 0.5, {'h': 2.4}), ('tanne', 0.7, 0.6, {'h': 2.0}), ('pilze', -0.3, -0.2, {'art': 'steinpilz', 's': 1.5}), ('pilze', 0.7, -0.4, {'art': 'steinpilz', 's': 1.2}), ('moos', -1.0, -0.5, {}), TI('eichhorn', 1.3, -0.1, links=True)]),
        dict(name='Der Pilzkorb', radius=1.5, hoch=0.7, teile=[
            ('korb', 0, 0, {'inhalt': 'pilze', 'r': 0.42}), F('moos', -0.9, 0.1, hut='hut', hutfarbe='walnuss'), K('krapp', 0.8, 0.1, muetze='ocker'), ('pilze', 0.4, -0.65, {'art': 'pfifferling'}), ('laub', -0.5, -0.6, {'n': 8})]),
        dict(name='Der Moosstumpf', radius=1.5, hoch=0.6, filz='#7f8048', teile=[
            ('baumstumpf', 0, 0.1, {'r': 0.5, 'h': 0.45}), ('moos', 0.15, 0.2, {'dz': 0.42, 'r': 0.3}), TI('schnecke', -0.2, 0, dz=0.47), ('pilze', 0.8, -0.3, {'art': 'pfifferling', 's': 1.2}), ('pilze', -0.9, -0.3, {'art': 'fliegenpilz'}), TI('igel', 0.1, -0.7)]),
    ],
    streu=[('tanne', 6, {'r': 0.55}), ('pilze', 6, {'r': 0.3}), ('moos', 6, {'r': 0.3})],
    himmel_deko=tag(790, ((220, 85, 1.6),), ((520, 130, 'flugvogel'),)),
    deko=[('pilze', 520, 1080, {'art': 'steinpilz'}), ('tier', 840, 1220, {'name': 'reh', 'links': True}), ('pilze', 150, 900, {'art': 'pfifferling'}), ('tier', 820, 640, {'name': 'fuchs', 'links': True})],
)

W['wk_he08'] = dict(
    thema='Kastanien und Eicheln: Basteln mit Herbstschätzen', zeit='herbst', himmel='tag', seed=408, lage='B',
    orte=[
        dict(name='Der Kastanienbaum', radius=1.6, hoch=1.2, teile=[
            ('laubbaum', 0, 0.2, {'h': 2.9, 'krone': '#c98f3a', 'frucht': '#7a4630', 'breit': 1.15, 'saat': 2}), ('vorrat', -0.6, -0.5, {'was': 'kastanien', 'breit': 0.4}), K('krapp', 0.7, -0.5, muetze='ocker'), ('korb', 0.0, -0.8, {'inhalt': 'kastanien', 'r': 0.24}), ('laub', 0.9, -0.2, {'n': 10})]),
        dict(name='Der Basteltisch', radius=1.5, hoch=0.7, teile=[
            ('tisch', 0, 0.1, {'l': 1.5, 'b': 0.8}), ('kastanienmann', -0.3, 0.1, {'dz': 0.5, 'n': 3, 's': 1.3}), ('vorrat', 0.5, 0.1, {'was': 'eicheln', 'dz': 0.52, 'breit': 0.12, 'n': 7}), K('waid', -1.05, -0.2), K('rose', 1.05, -0.2), ('korb', 0, -0.7, {'inhalt': 'kastanien'})]),
        dict(name='Die Eichhörnchen-Eiche', radius=1.6, hoch=1.2, teile=[
            ('laubbaum', 0, 0.2, {'h': 2.8, 'krone': '#a8843a', 'frucht': '#9a7a48', 'breit': 1.2, 'saat': 9}), TI('eichhorn', 0.3, -0.15, dz=1.15, s=1.1), TI('eichhorn', -0.8, -0.5, s=1.2), ('vorrat', 0.5, -0.6, {'was': 'eicheln', 'breit': 0.3})]),
        dict(name='Die Schatzkiste', radius=1.5, hoch=0.6, teile=[
            ('korb', -0.6, 0.2, {'inhalt': 'kastanien', 'r': 0.34}), ('korb', 0.2, 0.3, {'inhalt': 'eicheln', 'r': 0.3}), ('korb', 0.9, 0.0, {'inhalt': 'zapfen', 'r': 0.3}), ('laub', 0, -0.5, {'n': 12, 'radius': 0.6}), ('zapfen', -0.9, -0.5, {}), TI('maus', 0.5, -0.6, s=1.3)]),
    ],
    himmel_deko=tag(180, ((480, 90, 1.5), (820, 110, 1.3))),
    deko=[('vorrat', 240, 1230, {'was': 'kastanien'}), ('laubhaufen', 860, 820, {}), ('vorrat', 500, 1000, {'was': 'eicheln'}), ('tier', 140, 640, {'name': 'reh'})],
)

W['wk_he09'] = dict(
    thema='Die Zugvögel ziehen fort', zeit='herbst', himmel='abend', seed=409, punkte=[(530, 1210), (245, 905), (735, 660), (330, 380)],
    flecken=[('wasser', 735, 700, 1.7, 1.0, 'wasser')],
    orte=[
        dict(name='Die Wildgänse', radius=1.6, hoch=0.6, filz='#c9a85e', teile=[
            TI('gans', -0.8, 0.2), TI('gans', -0.1, 0.4, s=1.1), TI('gans', 0.7, 0.2, links=True), TI('gans', 0.2, -0.4, s=0.9), K('waid', -1.0, -0.6, muetze='krapp'), ('acker', 0.2, 0.9, {'l': 2.2, 'b': 0.7, 'reihen': 2, 'pflanze': 'stoppel', 'col': '#b99a52'})]),
        dict(name='Der Schwalbendraht', radius=1.6, hoch=1.1, teile=[
            ('draht', 0, 0.2, {'b': 2.6, 'h': 1.7, 'voegel': 7}), ('haus', -0.2, 0.9, {'s': 0.8}), K('rose', 0.3, -0.5)]),
        dict(name='Der Sammelplatz am See', radius=1.6, hoch=0.5, filz=None, weg_vor=1.1, teile=[
            TI('storch', -0.8, 0.5), TI('schwan', 0.1, 0.1, dz=0.02), TI('ente', 0.8, -0.2, links=True, dz=0.02), TI('gans', -0.3, -0.5), ('blumen', 1.3, 0.4, {'art': 'schilf', 'n': 7, 'gross': 1.3})]),
        dict(name='Das leere Nest', radius=1.5, hoch=1.1, teile=[
            ('kahlbaum', 0, 0.1, {'h': 2.6, 'saat': 6}), ('nest', 0.05, -0.2, {'dz': 1.2, 'eier': 0, 's': 1.2}), K('ocker', -0.8, -0.5), ('laub', 0.6, -0.5, {'n': 10}), TI('eichhorn', 0.9, -0.2, links=True)]),
    ],
    himmel_deko=[('sonne', 180, 115, {'r': 0.5, 'col': '#e9a85a'}), ('wolke', 880, 150, {'w': 1.3, 'col': '#f1d9c9'})] + [('tier', 520 + abs(i) * 52, 95 + i * 16, {'name': 'wildgans', 's': 1.25}) for i in range(-3, 4)],
    deko=[('laubhaufen', 830, 1200, {}), ('strohballen', 160, 1220, {}), ('laub', 500, 560, {'n': 10})],
)

W['wk_he10'] = dict(
    thema='Nebel, Tau und Spinnweben', zeit='herbst', himmel='tag', seed=410, lage='E',
    orte=[
        dict(name='Das Spinnennetz', radius=1.5, hoch=0.9, teile=[
            ('spinnennetz', 0, 0.1, {'r': 0.8}), K('lavendel', -1.1, -0.4), ('laub', 0.6, -0.5, {'n': 9}), TI('rotkehlchen', 1.1, -0.2, links=True)]),
        dict(name='Die Nebelwiese', radius=1.6, hoch=0.6, teile=[
            ('nebel', 0, 0.4, {'w': 2.6, 'n': 6}), TI('reh', -0.4, 0.1), TI('hirsch', 0.6, 0.2, links=True), ('nebel', 0, -0.5, {'w': 2.2, 'n': 4, 'saat': 3})]),
        dict(name='Die Tauperlen', radius=1.5, hoch=0.5, teile=[
            ('blumen', -0.5, 0.2, {'art': 'ringelblume', 'n': 8, 'radius': 0.4}), ('busch', 0.6, 0.3, {'col': '#a8843a', 's': 1.3})] + [('kristall', -0.8 + 0.27 * i, -0.3 + 0.2 * ((i * 3) % 4 - 1.5) * 0.6, {'h': 0.14, 'n': 1, 'col': '#eef4f8'}) for i in range(7)] + [TI('schnecke', 0.2, -0.7), ('zwerg', 1.2, -0.3, {'kleid': 'lavendel'})]),
        dict(name='Der Altweibersommer', radius=1.5, hoch=0.8, teile=[
            ('zaun', 0, 0.3, {'n': 8}), ('spinnennetz', -0.6, 0.3, {'r': 0.4}), ('spinnennetz', 0.7, 0.3, {'r': 0.45}), F('pflaume', 0.0, -0.4, tuch='creme', haar='wolle'), ('laub', -0.9, -0.5, {'n': 8})]),
    ],
    streu=[('nebel', 7, {'w': 1.8, 'n': 4, 'r': 0.9}), ('kahlbaum', 3, {'r': 0.6})],
    himmel_deko=[('sonne', 500, 95, {'r': 0.45, 'col': '#f1e3b8'}), ('wolke', 200, 100, {'w': 2.0, 'col': '#e9e9e4'}), ('wolke', 800, 110, {'w': 2.0, 'col': '#e9e9e4'})],
    deko=[('spinnennetz', 830, 1220, {'r': 0.45}), ('laubhaufen', 160, 950, {}), ('nebel', 520, 820, {'w': 2.0})],
)

W['wk_he11'] = dict(
    thema='Sankt Martin: Laternen und Teilen', zeit='herbst', himmel='nacht', seed=411, lage='C',
    orte=[
        dict(name='Der Laternenzug', radius=1.6, hoch=0.8, teile=[
            K('krapp', -0.9, 0.1, muetze='waid'), ('laterne', -0.6, 0.0, {'form': 'rund', 'stock': True, 'dz': 0.25, 'col': '#f2c96a', 's': 0.8}), K('waid', -0.1, 0.25, muetze='gelb'), ('laterne', 0.2, 0.15, {'form': 'rund', 'stock': True, 'dz': 0.25, 'col': '#e9906a', 's': 0.8}),
            K('reseda', 0.7, 0.05, muetze='krapp'), ('laterne', 1.0, -0.05, {'form': 'rund', 'stock': True, 'dz': 0.25, 'col': '#f6dc9a', 's': 0.8}), F('pflaume', 0.0, -0.6, tuch='rose')]),
        dict(name='Sankt Martin', radius=1.5, hoch=1.0, teile=[
            ('ritter', 0, 0.1, {'pferd': 'schimmel', 'umhang': 'rot', 'schwert': True, 's': 1.05}), ('laterne', -1.0, -0.4, {'s': 0.7}), K('ocker', 0.9, -0.5)]),
        dict(name='Der Bettler', radius=1.5, hoch=0.7, teile=[
            F('#8a8478', 0, 0.1, umhang='rot', s=0.9), ('decke', 0.1, -0.5, {'col': 'rot', 'karo': None, 'l': 0.7, 'b': 0.4}), ('feuer', 0.9, -0.1, {'s': 0.6, 'watt': 60}), ('kahlbaum', -0.9, 0.4, {'h': 2.0}), ('wollflocke', -0.6, -0.5, {})]),
        dict(name='Das Martinsfeuer', radius=1.5, hoch=0.8, teile=[
            ('feuer', 0, 0.1, {'s': 1.2}), TI('gans', -1.0, -0.2), K('krapp', 0.9, 0.0, muetze='ocker'), ('laterne', 0.6, -0.6, {'form': 'rund', 'stock': True, 'dz': 0.2, 's': 0.7}), ('korb', -0.4, -0.65, {'inhalt': 'brot'})]),
    ],
    himmel_deko=sterne(*NACHT, mond=(600, 90)),
    deko=[('laterne', 800, 1200, {'s': 0.7}), ('haus', 820, 900, {'s': 0.85, 'licht': True, 'fachwerk': True}), ('laterne', 500, 800, {'form': 'rund', 'stock': True, 'dz': 0.2, 's': 0.7}), ('haus', 150, 600, {'s': 0.8, 'licht': True}), ('laterne', 860, 480, {'s': 0.6})],
)

W['wk_he12'] = dict(
    thema='Igel und Wintervorrat', zeit='herbst', himmel='tag', seed=412, lage='D',
    orte=[
        dict(name='Das Igelnest', radius=1.5, hoch=0.5, teile=[
            ('laubhaufen', 0, 0.2, {'r': 0.75}), TI('igel', -0.5, -0.4, s=1.3), TI('igel', 0.5, -0.5, links=True, s=1.0), ('vorrat', 1.0, -0.2, {'was': 'aepfel', 'n': 3}), ('laub', -1.1, -0.2, {'n': 8})]),
        dict(name='Der Eichhörnchen-Vorrat', radius=1.5, hoch=0.7, teile=[
            ('baumstumpf', 0, 0.1, {'r': 0.5, 'h': 0.5}), TI('eichhorn', 0, 0.1, dz=0.5, s=1.2), ('vorrat', -0.8, -0.3, {'was': 'nuesse', 'breit': 0.3}), ('vorrat', 0.8, -0.3, {'was': 'eicheln', 'breit': 0.3}), ('zapfen', 0.2, -0.7, {})]),
        dict(name='Die Mäusekammer', radius=1.5, hoch=0.5, teile=[
            ('hoehle', 0, 0.3, {'r': 0.6, 'col': '#8a6a4c', 'moos_': True}), TI('maus', -0.2, -0.4, s=1.6), TI('maus', 0.7, -0.3, s=1.3, links=True), ('vorrat', 0.3, -0.7, {'was': 'nuesse', 'n': 8}), ('garbe', -1.0, 0.1, {'s': 0.7})]),
        dict(name='Der Holzstapel', radius=1.5, hoch=0.7, teile=[
            ('huette', -0.5, 0.4, {'s': 0.9}), ('holzstapel', 0.8, 0.2, {'s': 1.1}), ('korb', 0.2, -0.5, {'inhalt': 'aepfel'}), ('fass', -1.2, -0.3, {}), TI('katze', 1.0, -0.5, links=True)]),
    ],
    streu=[('laubhaufen', 4, {'r': 0.6})],
    himmel_deko=tag(250, ((560, 90, 1.5), (850, 120, 1.2)), ((420, 140, 'flugvogel'),)),
    deko=[('vorrat', 160, 1150, {'was': 'kastanien'}), ('tier', 830, 1230, {'name': 'dachs', 'links': True}), ('vorrat', 520, 480, {'was': 'nuesse'})],
)

W['wk_he13'] = dict(
    thema='Adventskranz binden', zeit='herbst', himmel='abend', seed=413, lage='F',
    orte=[
        dict(name='Der Kranztisch', radius=1.6, hoch=0.8, filz='#c9b48a', teile=[
            ('tisch', 0, 0.1, {'l': 1.6, 'b': 0.9}), ('kranz', 0, 0.1, {'dz': 0.5, 'r': 0.36, 'dick': 0.08, 'brennen': 0}), K('krapp', -1.15, -0.1), F('waid', 1.15, 0.0, tuch='creme'), ('korb', 0.3, -0.7, {'inhalt': 'zapfen'}), ('vorrat', -0.6, -0.65, {'was': 'aepfel', 'n': 4})]),
        dict(name='Die Tannenzweige', radius=1.5, hoch=1.0, teile=[
            ('tanne', -0.3, 0.3, {'h': 2.6}), ('tanne', 0.9, 0.5, {'h': 1.9}), F('moos', 0.4, -0.3, hut='hut', hutfarbe='walnuss'), ('schubkarre', -0.6, -0.5, {'ladung': 'kraeuter'}), ('zapfen', 1.1, -0.4, {})]),
        dict(name='Die Kerzenkiste', radius=1.5, hoch=0.6, teile=[
            ('korb', 0, 0.1, {'inhalt': 'honig', 'r': 0.4, 'henkel': False})] + [('kerze', -0.9 + 0.35 * i, -0.5 + 0.1 * (i % 2), {'h': 0.35 + 0.1 * (i % 3), 'col': ['honig', 'krapp', 'honig', 'krapp', 'honig'][i], 'brennt': i == 2}) for i in range(5)] + [K('rose', 1.1, 0.1)]),
        dict(name='Die Haustür', radius=1.5, hoch=0.9, teile=[
            ('haus', 0, 0.3, {'licht': True}), ('kranz', -0.33, -0.3, {'dz': 0.0, 'r': 0.14, 'dick': 0.04, 'kerzen': 0, 'liegt': False}), ('laterne', 0.8, -0.5, {'s': 0.7}), ('tanne', -1.2, 0.2, {'h': 1.6}), TI('katze', 0.3, -0.6)]),
    ],
    streu=[('tanne', 5, {'r': 0.55}), ('wollflocke', 5, {'r': 0.35, 'gr': (0.5, 1.0)})],
    himmel_deko=sterne((110, 60), (430, 130), (650, 60), (930, 150), mond=(790, 95)),
    deko=[('kerze', 250, 1230, {'h': 0.5}), ('vorrat', 840, 900, {'was': 'zapfen'}), ('laterne', 840, 560, {'s': 0.7})],
)
