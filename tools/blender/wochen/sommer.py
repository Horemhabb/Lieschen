"""Sommer (wk_so01 … wk_so13): Gold und Gelb, Sonne, Korn, Wasser."""
from .winter import F, K, TI, sterne, NACHT
from .fruehling import tag

W = {}

W['wk_so01'] = dict(
    thema='Erdbeerzeit', zeit='sommer', himmel='tag', seed=301, lage='A',
    orte=[
        dict(name='Das Erdbeerfeld', radius=1.6, hoch=0.5, filz='#8a6a4c', teile=[
            ('acker', 0, 0.2, {'l': 2.7, 'b': 1.5, 'reihen': 4, 'pflanze': 'erdbeere', 'col': '#7a5a40'}), K('rose', -0.7, -0.75, hut='hut', hutfarbe='stroh'), K('waid_hell', 0.5, -0.8), ('korb', -0.05, -0.85, {'inhalt': 'erdbeeren', 'r': 0.24})]),
        dict(name='Der Erdbeerstand', radius=1.5, hoch=0.9, teile=[
            ('stand', 0, 0.1, {'inhalt': ['erdbeeren', 'glaeser', 'erdbeeren'], 'dach': 'mohn'}), F('creme', 0, 0.6, tuch='rose'), K('gelb', -0.9, -0.5), ('korb', 0.9, -0.5, {'inhalt': 'erdbeeren'})]),
        dict(name='Die Marmeladenküche', radius=1.5, hoch=0.7, filz='#d9c08e', teile=[
            ('kessel', -0.6, 0.1, {'feuer_': True, 'inhalt': '#b23f33'}), ('tisch', 0.6, 0.2, {'l': 1.0}), ('glaeser', 0.6, 0.2, {'dz': 0.5, 'n': 4, 'col': '#b23f33'}), F('krapp', 0.0, -0.5, tuch='creme'), ('korb', 1.1, -0.5, {'inhalt': 'erdbeeren'})]),
        dict(name='Die Naschhecke', radius=1.5, hoch=0.6, teile=[
            ('busch', -0.7, 0.3, {'beeren': 'rot', 's': 1.4}), ('busch', 0.3, 0.4, {'beeren': 'pflaume', 's': 1.5, 'col': '#6f8048'}), ('busch', 1.2, 0.2, {'beeren': 'rot', 's': 1.2}), TI('amsel', -0.3, -0.4), TI('igel', 0.7, -0.5, links=True), K('reseda', -1.2, -0.4)]),
    ],
    himmel_deko=tag(790, ((220, 85, 1.6), (500, 120, 1.2)), ((650, 150, 'schwalbe'),)),
    deko=[('vorrat', 520, 1080, {'was': 'erdbeeren', 'n': 6}), ('haus', 840, 1200, {'s': 0.85, 'fachwerk': True}), ('blumen', 150, 900, {'n': 8}), ('beet', 800, 640, {'pflanze': 'erdbeere', 's': 0.9})],
)

W['wk_so02'] = dict(
    thema='Heuernte auf der Wiese', zeit='sommer', himmel='tag', seed=302, lage='B',
    orte=[
        dict(name='Die Heuwiese', radius=1.6, hoch=0.6, filz='#c2b860', teile=[
            F('erde', -0.5, 0, hut='hut', hutfarbe='stroh'), ('rechen', -0.15, -0.1, {'l': 1.2}), F('rose', 0.6, 0.1, tuch='creme'), ('heuhaufen', 1.2, -0.3, {'h': 0.55}), ('heuhaufen', -1.2, -0.4, {'h': 0.5}), ('vorrat', 0.2, -0.7, {'was': 'heu', 'n': 4})]),
        dict(name='Die Heureiter', radius=1.5, hoch=0.7, filz='#c2b860', teile=[
            ('heureiter', -0.8, 0.2, {}), ('heureiter', 0.1, 0.4, {'h': 1.15}), ('heureiter', 0.95, 0.15, {}), TI('hase', 0.4, -0.5), K('gelb', -0.4, -0.5)]),
        dict(name='Der Heuwagen', radius=1.7, hoch=0.8, teile=[
            ('wagen', -0.5, 0.1, {'ladung': 'heu', 'zug': 'pferd'}), F('waid', -0.7, -0.65, hut='hut', hutfarbe='stroh'), TI('hund', 0.6, -0.7)]),
        dict(name='Die Scheune', radius=1.6, hoch=1.0, teile=[
            ('haus', 0, 0.3, {'w': 1.9, 'd': 1.2, 'h': 1.15, 'wand': '#b0885a', 'dach': '#8a4a36', 'kamin': False, 'tuer': '#7a5a3c'}), ('leiter', 0.75, -0.3, {'l': 1.4}), ('heuhaufen', -1.0, -0.5, {}), TI('katze', 0.2, -0.6), ('rechen', -0.45, -0.35, {})]),
    ],
    streu=[('heuhaufen', 5, {'h': 0.5, 'r': 0.4})],
    himmel_deko=tag(180, ((480, 90, 1.5), (820, 110, 1.3)), ((640, 150, 'schwalbe'),)),
    deko=[('blumen', 230, 1230, {'n': 8}), ('heureiter', 860, 830, {}), ('blumen', 140, 640, {'art': 'kamille', 'n': 7})],
)

W['wk_so03'] = dict(
    thema='Glühwürmchen und Sommernacht', zeit='sommer', himmel='nacht', seed=303, lage='C',
    flecken=[('wasser', 245, 925, 1.4, 0.85, '#4a6a8a')],
    orte=[
        dict(name='Die Glühwürmchenhecke', radius=1.5, hoch=0.7, teile=[
            ('busch', -0.7, 0.3, {'s': 1.5, 'col': '#5f7a4a'}), ('busch', 0.4, 0.4, {'s': 1.6, 'col': '#56683a'}), ('gluehwuermchen', 0, -0.1, {'n': 18, 'radius': 1.0}), K('waid', -0.3, -0.6), K('rose', 0.5, -0.6)]),
        dict(name='Der Mondweiher', radius=1.5, hoch=0.5, filz=None, weg_vor=-0.9, teile=[
            TI('frosch', -0.3, 0.1, s=1.2), ('blumen', -1.1, 0.3, {'art': 'schilf', 'n': 6, 'gross': 1.2}), ('blumen', 1.2, 0.0, {'art': 'schilf', 'n': 5, 'gross': 1.2}), ('gluehwuermchen', 0.2, 0.2, {'n': 10, 'radius': 0.8}), TI('ente', 0.5, -0.3, links=True)]),
        dict(name='Der Eulenbaum', radius=1.5, hoch=1.2, teile=[
            ('laubbaum', 0, 0.1, {'h': 2.8, 'krone': '#5f7a4a', 'saat': 5}), TI('eule', 0.2, -0.2, dz=1.3, s=1.1), TI('igel', -0.8, -0.5), ('laterne', 0.9, -0.5, {'s': 0.75}), ('gluehwuermchen', 0.5, -0.3, {'n': 7, 'radius': 0.6})]),
        dict(name='Das Nachtlager', radius=1.5, hoch=0.7, teile=[
            ('zelt', 0, 0.3, {'col': 'creme'}), ('laterne', 0.95, -0.3, {'s': 0.8}), ('decke', -0.2, -0.6, {'col': 'waid', 'l': 1.0, 'b': 0.5}), K('krapp', -0.9, -0.3), K('ocker', -0.3, -0.55, dz=0.03)]),
    ],
    streu=[('gluehwuermchen', 5, {'n': 6, 'radius': 0.5, 'r': 0.5})],
    himmel_deko=sterne(*NACHT, mond=(560, 90), voll=True),
    deko=[('laterne', 800, 1220, {'s': 0.7}), ('tier', 520, 800, {'name': 'fuchs'}), ('tier', 150, 620, {'name': 'reh'})],
)

W['wk_so04'] = dict(
    thema='Johanni: Johannifeuer und Blumenkranz', zeit='sommer', himmel='abend', seed=304, lage='D',
    orte=[
        dict(name='Das Johannifeuer', radius=1.6, hoch=0.8, filz='#d9c08e', teile=[
            ('feuer', 0, 0.1, {'s': 1.4, 'watt': 160}), F('krapp', -1.1, 0.1, tuch='rose'), F('waid', 1.1, 0.1, hut='hut', hutfarbe='stroh'), K('gelb', -0.6, -0.65), K('weiss', 0.6, -0.65, haar='stroh')]),
        dict(name='Der Blumenkranz', radius=1.5, hoch=0.7, teile=[
            K('weiss', -0.5, 0.1, haar='stroh'), ('kranz', -0.5, 0.1, {'dz': 0.62, 'r': 0.16, 'dick': 0.04, 'kerzen': 0, 'col': ['mohn', 'gelb', 'kornblume']}), K('rose', 0.3, 0.2, haar='braun'),
            ('kranz', 0.3, 0.2, {'dz': 0.62, 'r': 0.16, 'dick': 0.04, 'kerzen': 0, 'col': ['weiss', 'gelb']}), ('kranz', 0, -0.55, {'kerzen': 0, 'col': ['mohn', 'gelb', 'kornblume', 'weiss'], 'r': 0.36, 'dick': 0.08}), ('korb', 1.1, -0.2, {'inhalt': 'blumen'})]),
        dict(name='Das Johanniskraut', radius=1.5, hoch=0.5, teile=[
            ('blumen', -0.6, 0.2, {'art': 'johanniskraut', 'n': 10, 'radius': 0.5}), ('blumen', 0.6, 0.1, {'art': 'johanniskraut', 'n': 10, 'radius': 0.5}), ('korb', 0, -0.5, {'inhalt': 'kraeuter'}), F('reseda', 1.3, -0.3, tuch='creme'), TI('schmetterling', -0.2, 0, dz=0.8)]),
        dict(name='Der Rosenbogen', radius=1.5, hoch=0.9, teile=[
            ('bogen', 0, 0.2, {'b': 1.6, 'h': 1.7}), ('bank', 0, 0.1, {'l': 0.9}), ('blumen', -1.1, -0.2, {'art': 'rose', 'n': 6}), ('blumen', 1.1, -0.2, {'art': 'rose', 'n': 6}), ('laterne', 0.6, -0.6, {'s': 0.6})]),
    ],
    himmel_deko=[('sonne', 250, 110, {'r': 0.5, 'col': '#e9a85a'}), ('wolke', 600, 90, {'w': 1.6, 'col': '#f1d9c9'}), ('stern', 880, 80, {'r': 0.15}), ('stern', 760, 140, {'r': 0.13})],
    deko=[('blumen', 150, 1150, {'n': 8}), ('blumen', 840, 1230, {'art': 'mohn', 'n': 7}), ('laterne', 520, 780, {'s': 0.7}), ('blumen', 860, 480, {'n': 7})],
)

W['wk_so05'] = dict(
    thema='Am Bach: Floß, Steine, Staudamm', zeit='sommer', himmel='tag', seed=305, punkte=[(330, 1200), (700, 980), (330, 700), (680, 380)],
    bach=[([(1010, 300), (700, 420), (420, 600), (330, 740), (520, 900), (700, 1020), (500, 1160), (330, 1250), (200, 1520)], 0.85)],
    weg=False,
    orte=[
        dict(name='Das Floß', radius=1.5, hoch=0.5, filz=None, teile=[
            ('floss', 0, 0, {'s': 1.2}), K('krapp', -0.1, 0.05, dz=0.16, s=0.85), K('waid', 1.2, -0.3), ('blumen', -1.2, 0.4, {'art': 'schilf', 'n': 6, 'gross': 1.2})]),
        dict(name='Die Trittsteine', radius=1.5, hoch=0.5, filz=None, teile=[
            ('bach_stein', 0, 0, {'n': 6, 'l': 1.6, 'rot': 0.5, 's': 1.3}), K('gelb', 0.1, 0.05, dz=0.1), K('rose', 1.1, 0.6), TI('frosch', -0.9, -0.5), TI('fisch', 0.5, -0.5, dz=0.02)]),
        dict(name='Der Staudamm', radius=1.5, hoch=0.5, filz=None, teile=[
            ('staudamm', 0, 0, {'b': 1.5, 'rot': 0.9}), K('reseda', -0.8, 0.4), K('krapp', 0.9, -0.2), ('eimer', 0.5, 0.6, {}), TI('ente', -0.6, -0.6)]),
        dict(name='Das Wasserrad', radius=1.5, hoch=0.9, filz=None, teile=[
            ('wasserrad', 0, 0, {'r': 0.75, 'rot': 0.5}), ('huette', 0.3, 0.9, {'s': 0.9}), F('walnuss', -1.0, 0.3, hut='hut', hutfarbe='stroh'), ('blumen', 1.2, -0.4, {'n': 7})]),
    ],
    himmel_deko=tag(790, ((220, 85, 1.6), (500, 120, 1.2)), ((120, 150, 'schwalbe'),)),
    deko=[('bruecke', 600, 950, {'l': 1.6, 'rot': 0.5}), ('steine', 800, 1230, {}), ('blumen', 140, 950, {'n': 8}), ('steine', 520, 560, {})],
)

W['wk_so06'] = dict(
    thema='Kornfeld und Mohnblumen', zeit='sommer', himmel='tag', seed=306, lage='E',
    orte=[
        dict(name='Das Kornfeld', radius=1.7, hoch=0.6, filz='#c9a85e', teile=[
            ('acker', 0, 0.2, {'l': 2.8, 'b': 1.6, 'reihen': 5, 'pflanze': 'korn', 'col': '#b99a52'}), TI('hase', -0.6, -0.8), ('blumen', 0.7, -0.8, {'art': ['mohn', 'kornblume'], 'n': 7})]),
        dict(name='Die Mohnblumen', radius=1.5, hoch=0.5, teile=[
            ('blumen', -0.6, 0.2, {'art': 'mohn', 'n': 11, 'radius': 0.5}), ('blumen', 0.6, 0.1, {'art': 'mohn', 'n': 10, 'radius': 0.5}), ('blumen', 0, -0.5, {'art': 'kornblume', 'n': 8}), TI('schmetterling', 0.2, 0, dz=0.9), K('rose', 1.3, -0.3, hut='hut', hutfarbe='stroh')]),
        dict(name='Der Feldweg', radius=1.5, hoch=0.6, teile=[
            ('zaun', 0, 0.5, {'n': 7}), TI('vogel', -0.3, 0.5, dz=0.52, s=0.9), TI('hase', 0.5, -0.2, links=True), ('blumen', -0.9, -0.2, {'art': 'kornblume', 'n': 7}), ('wagen', 0.9, 0.2, {'s': 0.7}) if False else ('blumen', 1.1, 0.1, {'art': 'kamille', 'n': 7}), F('erde', -0.1, -0.5, hut='hut', hutfarbe='stroh', arm=('nuss', 1.2))]),
        dict(name='Die Windmühle', radius=1.6, hoch=1.2, teile=[
            ('muehle', 0, 0.2, {}), ('sack', -0.9, -0.4, {'col': '#e6dcc6'}), TI('esel', 1.1, -0.2, links=True), ('acker', 0.2, -0.9, {'l': 1.8, 'b': 0.5, 'reihen': 2, 'pflanze': 'korn', 'col': '#b99a52'})]),
    ],
    streu=[('acker', 3, {'l': 1.8, 'b': 1.0, 'reihen': 3, 'pflanze': 'korn', 'col': '#b99a52', 'r': 1.2, 'gr': (0.9, 1.1)}), ('blumen', 8, {'art': ['mohn', 'kornblume'], 'r': 0.3})],
    himmel_deko=tag(500, ((180, 90, 1.5), (830, 100, 1.4)), ((660, 150, 'flugvogel'),)),
    deko=[('blumen', 820, 1250, {'art': 'mohn', 'n': 8}), ('blumen', 160, 900, {'art': 'mohn', 'n': 7})],
)

W['wk_so07'] = dict(
    thema='Gewitter und Regenbogen', zeit='sommer', himmel='tag', seed=307, lage='F',
    flecken=[('wasser', 300, 1000, 1.2, 0.7, 'wasser'), ('wasser', 480, 1120, 0.4, 0.25, 'wasser')],
    orte=[
        dict(name='Der Unterstand', radius=1.6, hoch=0.8, teile=[
            ('stall', 0, 0.2, {'stern_': False, 'schnee': False, 'licht': False}), F('waid', -0.4, -0.1, hut='hut', hutfarbe='walnuss', s=0.9), K('gelb', 0.3, -0.1), TI('schaf', -1.1, -0.7, s=0.85), TI('hund', 0.95, -0.7, links=True)]),
        dict(name='Die Entenpfütze', radius=1.5, hoch=0.5, filz=None, weg_vor=-0.8, teile=[
            TI('ente', -0.4, 0.1), TI('ente', 0.4, -0.1, links=True, s=0.8), TI('gans', 1.1, 0.3, links=True), TI('frosch', -1.0, -0.5), K('gelb', 0.2, 0.75, muetze='gelb')]),
        dict(name='Die Gewitterwolke', radius=1.5, hoch=1.2, teile=[
            ('regenwolke', 0, 0.3, {'dz': 2.3, 'w': 2.2, 'dunkel': True, 'blitz': True}), ('laubbaum', -0.6, 0.3, {'h': 2.0, 'krone': '#5f7a4a'}), TI('kuh', 0.6, -0.2, links=True), TI('schnecke', -0.2, -0.6)]),
        dict(name='Der Regenbogen', radius=1.5, hoch=0.8, teile=[
            ('regenbogen', 0, 0.1, {'r': 1.15}), K('rose', -0.2, -0.55), K('waid_hell', 0.5, -0.6), ('blumen', -1.2, -0.3, {'n': 7})]),
    ],
    himmel_deko=[('regenwolke', 250, 95, {'w': 2.0, 'dunkel': True, 'blitz': True}), ('regenwolke', 560, 80, {'w': 1.6, 'dunkel': True}), ('sonne', 850, 95, {'r': 0.42})],
    deko=[('blumen', 830, 1000, {'n': 8}), ('haus', 840, 700, {'s': 0.85}), ('tier', 150, 620, {'name': 'schnecke'})],
)

W['wk_so08'] = dict(
    thema='Zelten am See', zeit='sommer', himmel='abend', seed=308, punkte=[(300, 1200), (720, 1050), (740, 660), (300, 420)],
    flecken=[('wasser', 470, 860, 2.4, 1.8, 'wasser')],
    orte=[
        dict(name='Das Zelt', radius=1.6, hoch=0.7, weg_vor=0.9, teile=[
            ('zelt', 0, 0.3, {'col': '#d9cfa8', 's': 1.15}), ('decke', 0.1, -0.6, {'col': 'krapp', 'l': 1.0, 'b': 0.5}), K('waid', -1.0, -0.3), ('laterne', 1.05, -0.3, {'s': 0.7})]),
        dict(name='Das Lagerfeuer', radius=1.5, hoch=0.7, weg_vor=0.9, weg_dx=0.6, teile=[
            ('feuer', 0, 0, {}), ('kessel', 0, 0, {'dreibein': True, 'dz': 0.5, 's': 0.6}), ('bank', -1.0, 0.1, {'rot': 1.2}), K('krapp', 0.9, 0.2), K('gelb', 0.4, -0.7), F('moos', -0.5, -0.7, hut='hut', hutfarbe='stroh')]),
        dict(name='Das Boot am Steg', radius=1.5, hoch=0.5, filz=None, weg_vor=0.3, weg_dx=0.9, teile=[
            ('steg', 0.2, 0.2, {'l': 1.6, 'rot': 0.3}), ('boot', -0.9, -0.2, {'segel': 'creme', 'dz': 0.03}), K('rose', 0.5, 0.3, dz=0.24), TI('ente', -0.2, -0.7)]),
        dict(name='Der Angelplatz', radius=1.5, hoch=0.7, weg_vor=1.0, teile=[
            F('walnuss', 0, 0, hut='hut', hutfarbe='stroh', arm=('nuss', 1.9)), ('eimer', 0.5, -0.1, {}), TI('fisch', 0.5, -0.1, dz=0.2, s=0.7), ('blumen', -0.9, -0.3, {'art': 'schilf', 'n': 7, 'gross': 1.3}), TI('katze', 1.0, -0.4, links=True)]),
    ],
    himmel_deko=[('sonne', 760, 110, {'r': 0.5, 'col': '#e9a85a'}), ('wolke', 300, 90, {'w': 1.6, 'col': '#f1d9c9'}), ('stern', 120, 80, {'r': 0.14}), ('tier', 520, 130, {'name': 'flugvogel', 's': 1.3})],
    deko=[('blumen', 150, 780, {'art': 'schilf', 'n': 7, 'gross': 1.3}), ('tier', 480, 860, {'name': 'schwan', 'dz': 0.03}), ('boot', 560, 760, {'col': 'krapp', 'dz': 0.03, 'rot': 0.4, 'ruder': False}), ('steine', 860, 1240, {})],
)

W['wk_so09'] = dict(
    thema='Kräuterwiese und Kräutersträuße', zeit='sommer', himmel='tag', seed=309, lage='A',
    orte=[
        dict(name='Die Kräuterspirale', radius=1.5, hoch=0.5, teile=[
            ('steine', 0, 0, {'n': 1, 'r': 0.2})] + [('steine', 0.9 * __import__('math').cos(i * 0.9) * (0.35 + i * 0.09), 0.75 * __import__('math').sin(i * 0.9) * (0.35 + i * 0.09), {'n': 1, 'r': 0.13}) for i in range(9)] + [
            ('blumen', -0.3, 0.2, {'art': 'lavendel', 'n': 6, 'radius': 0.25}), ('blumen', 0.4, 0.0, {'art': 'ringelblume', 'n': 5, 'radius': 0.25}), ('blumen', 0, -0.4, {'art': 'kamille', 'n': 6, 'radius': 0.3}), F('reseda', 1.3, -0.3, tuch='creme')]),
        dict(name='Die Kräutersträuße', radius=1.5, hoch=0.8, teile=[
            ('gestell', 0, 0.2, {'haengt': 'kraeuter', 'b': 1.9, 'h': 1.25, 'n': 7}), ('korb', -0.6, -0.5, {'inhalt': 'kraeuter'}), K('lavendel', 0.5, -0.5), ('tisch', 1.3, 0.3, {'l': 0.7, 'b': 0.5})]),
        dict(name='Die Kamillenwiese', radius=1.5, hoch=0.5, teile=[
            ('blumen', -0.6, 0.2, {'art': 'kamille', 'n': 11, 'radius': 0.5}), ('blumen', 0.6, 0.1, {'art': 'kamille', 'n': 11, 'radius': 0.5}), ('blumen', 0, -0.5, {'art': ['kamille', 'kornblume'], 'n': 8}), TI('schmetterling', 0.1, 0, dz=0.8), ('biene', -0.6, -0.2, {'dz': 0.6, 's': 1.4}), TI('hase', 1.3, -0.3, links=True)]),
        dict(name='Die Kräuterhütte', radius=1.5, hoch=0.8, teile=[
            ('huette', 0, 0.3, {}), F('pflaume', -0.9, -0.4, tuch='creme'), ('korb', 0.5, -0.6, {'inhalt': 'kraeuter'}), ('blumen', 1.2, -0.2, {'art': 'lavendel', 'n': 7}), ('kessel', -0.2, -0.75, {'inhalt': '#8a9a52', 's': 0.7})]),
    ],
    streu=[('blumen', 8, {'art': ['lavendel', 'kamille', 'ringelblume'], 'r': 0.3})],
    himmel_deko=tag(790, ((220, 85, 1.6), (500, 120, 1.2))),
    deko=[('blumen', 840, 1220, {'art': 'lavendel', 'n': 8}), ('blumen', 150, 900, {'art': 'ringelblume', 'n': 7}), ('tier', 520, 800, {'name': 'schmetterling', 'dz': 0.7})],
)

W['wk_so10'] = dict(
    thema='Beim Imker: Honig schleudern', zeit='sommer', himmel='tag', seed=310, lage='B',
    orte=[
        dict(name='Die Bienenstöcke', radius=1.6, hoch=0.7, teile=[
            ('bienenstock', 0, 0.3, {'n': 3}), F('creme', -0.9, -0.5, hut='hut', hutfarbe='stroh', tuch='weiss'), ('biene', 0.3, -0.4, {'dz': 0.9, 's': 1.5}), ('blumen', 1.1, -0.5, {'n': 7})]),
        dict(name='Die Honigschleuder', radius=1.5, hoch=0.7, filz='#d9c08e', teile=[
            ('schleuder', 0, 0.2, {'s': 1.1}), ('tisch', 1.05, 0.2, {'l': 0.9}), ('glaeser', 1.05, 0.2, {'dz': 0.5, 'n': 4}), K('gelb', -0.9, -0.3), ('eimer', 0.5, -0.6, {})]),
        dict(name='Der Honigstand', radius=1.5, hoch=0.9, teile=[
            ('stand', 0, 0.1, {'inhalt': ['glaeser', 'kerzen', 'glaeser'], 'dach': 'honig'}), F('ocker', 0, 0.6, tuch='creme'), K('rose', -0.9, -0.5), K('waid_hell', 0.8, -0.55)]),
        dict(name='Die Bienenweide', radius=1.5, hoch=0.6, teile=[
            ('blumen', -0.6, 0.2, {'n': 10, 'radius': 0.5}), ('blumen', 0.6, 0.1, {'art': ['lavendel', 'kornblume'], 'n': 9, 'radius': 0.45}), ('bienenkorb', 0.1, 0.7, {'s': 0.9}), ('biene', -0.4, -0.1, {'dz': 0.7, 's': 1.5}), ('biene', 0.5, -0.3, {'dz': 0.5, 's': 1.5}), TI('schmetterling', 1.1, -0.3, dz=0.7)]),
    ],
    himmel_deko=tag(180, ((480, 90, 1.5), (820, 110, 1.3))),
    deko=[('blumen', 240, 1220, {'n': 8}), ('biene', 500, 1000, {'dz': 0.6, 's': 1.5}), ('blumen', 860, 800, {'art': 'sonnenblume', 'n': 3, 'gross': 1.0}), ('biene', 520, 520, {'dz': 0.6, 's': 1.5})],
)

W['wk_so11'] = dict(
    thema='Getreideernte und Strohpuppen', zeit='sommer', himmel='tag', seed=311, lage='C',
    orte=[
        dict(name='Die Garben', radius=1.6, hoch=0.6, filz='#c9a85e', teile=[
            ('acker', 0, 0.3, {'l': 2.7, 'b': 1.3, 'reihen': 4, 'pflanze': 'stoppel', 'col': '#b99a52'}), ('garbe', -0.8, 0.2, {}), ('garbe', -0.3, 0.35, {}), ('garbe', 0.3, 0.2, {}), ('garbe', 0.85, 0.4, {}), F('erde', -0.2, -0.6, hut='hut', hutfarbe='stroh'), TI('maus', 0.7, -0.6, s=1.3)]),
        dict(name='Die Strohpuppen', radius=1.5, hoch=0.8, teile=[
            ('vogelscheuche', -0.5, 0.2, {'stroh': True}), ('vogelscheuche', 0.5, 0.3, {'stroh': True, 's': 0.8}), K('rose', -0.2, -0.5), K('waid', 0.9, -0.4), ('garbe', -1.2, -0.2, {'s': 0.8})]),
        dict(name='Der Dreschplatz', radius=1.5, hoch=0.6, filz='#d9c08e', teile=[
            ('decke', 0, 0, {'col': 'creme', 'karo': None, 'l': 1.7, 'b': 1.0}), ('garbe', -0.3, 0.1, {'s': 0.8, 'rot': 0.3}), ('vorrat', 0.3, -0.1, {'was': 'nuesse', 'n': 12, 'breit': 0.3}),
            F('waid', -1.1, 0.1, hut='hut', hutfarbe='stroh', arm=('nuss', 1.3)), F('krapp', 1.1, 0.2, tuch='creme', arm=('nuss', 1.3)), ('sack', 0.6, -0.6, {})]),
        dict(name='Die Mühle', radius=1.6, hoch=1.2, teile=[
            ('muehle', 0.2, 0.3, {}), ('wagen', -0.9, -0.5, {'ladung': 'saecke', 's': 0.8}), TI('esel', 0.9, -0.5, links=True, s=0.9)]),
    ],
    streu=[('garbe', 6, {'r': 0.4}), ('strohballen', 3, {'r': 0.5})],
    himmel_deko=tag(500, ((180, 90, 1.5), (830, 100, 1.4)), ((660, 150, 'flugvogel'),)),
    deko=[('strohballen', 830, 1230, {}), ('strohballen', 150, 1150, {}), ('acker', 800, 500, {'l': 1.8, 'b': 0.9, 'reihen': 3, 'pflanze': 'korn', 'col': '#b99a52'})],
)

W['wk_so12'] = dict(
    thema='Sternschnuppennacht', zeit='sommer', himmel='nacht', seed=312, lage='D',
    orte=[
        dict(name='Die Sternendecke', radius=1.5, hoch=0.5, filz=None, teile=[
            ('decke', 0, 0, {'col': 'waid', 'karo': 'waid_hell', 'l': 1.8, 'b': 1.2}), K('krapp', -0.5, 0.2), K('gelb', 0.1, 0.25), F('walnuss', 0.7, 0.2, s=0.9), ('laterne', -1.1, -0.4, {'s': 0.7}), TI('hund', 0.4, -0.7)]),
        dict(name='Das Fernrohr', radius=1.5, hoch=0.8, teile=[
            ('fernrohr', 0, 0, {'s': 1.3}), F('waid', -0.7, 0.0, hut='kappe', hutfarbe='indigo'), K('rose', 0.7, -0.3), ('buch', 0.3, -0.6, {})]),
        dict(name='Der Wunschstein', radius=1.5, hoch=0.7, teile=[
            ('steine', 0, 0.1, {'n': 1, 'r': 0.55}), ('stern', 0, 0.1, {'dz': 0.95, 'r': 0.3, 'zacken': 8, 'leuchtet': 25}), ('kristall', -0.8, -0.3, {'col': '#cfe0ea'}), K('lavendel', 0.8, -0.3), ('gluehwuermchen', 0, -0.2, {'n': 8, 'radius': 0.8})]),
        dict(name='Das Nachtzelt', radius=1.5, hoch=0.7, teile=[
            ('zelt', 0, 0.3, {'col': 'creme'}), ('laterne', 0.0, -0.35, {'s': 0.6}), ('feuer', 1.1, -0.3, {'s': 0.7, 'watt': 70}), K('krapp', -0.9, -0.3)]),
    ],
    huegel=[(1.2, 9.4, 2.6, 1.0), (-3.5, 5.0, 2.6, 0.6), (4.0, 3.0, 2.4, 0.6), (-1.0, 0.8, 2.5, 0.4)],
    himmel_deko=sterne(*NACHT, (540, 110), (350, 90), (180, 130), (720, 170), (870, 60)) + [('stern', 330, 150, {'r': 0.2, 'schweif': True, 'zacken': 5}), ('stern', 760, 100, {'r': 0.24, 'schweif': True, 'zacken': 5})],
    deko=[('gluehwuermchen', 160, 1150, {'n': 8}), ('tier', 830, 1230, {'name': 'igel', 'links': True}), ('tier', 520, 800, {'name': 'eule'}), ('gluehwuermchen', 850, 500, {'n': 7})],
)

W['wk_so13'] = dict(
    thema='Sonnenblumen und Schwalben sammeln sich', zeit='sommer', himmel='tag', seed=313, lage='E',
    orte=[
        dict(name='Das Sonnenblumenfeld', radius=1.7, hoch=0.9, filz='#8a6a4c', teile=[
            ('acker', 0, 0.3, {'l': 2.6, 'b': 1.4, 'reihen': 3, 'pflanze': 'sonnenblume', 'col': '#7a5a40'}), K('gelb', -0.5, -0.7, hut='hut', hutfarbe='stroh'), TI('meise', 0.6, -0.75, links=True)]),
        dict(name='Der Schwalbendraht', radius=1.6, hoch=1.1, teile=[
            ('draht', 0, 0.2, {'b': 2.8, 'h': 1.7, 'voegel': 7}), K('waid', -0.4, -0.5), TI('katze', 0.6, -0.5, links=True)]),
        dict(name='Das Vogelbad', radius=1.4, hoch=0.6, teile=[
            ('brunnen', 0, 0.1, {'dach': False}), TI('vogel', -0.35, 0.1, dz=0.46, s=0.8), TI('meise', 0.4, 0.1, dz=0.46, s=0.8, links=True), TI('amsel', 0.9, -0.5, links=True), ('blumen', -1.0, -0.3, {'art': 'ringelblume', 'n': 7})]),
        dict(name='Die Gartenbank', radius=1.5, hoch=0.8, teile=[
            ('bank', 0, 0.2, {'l': 1.2}), F('pflaume', -0.3, 0.2, dz=0.32, tuch='creme', s=0.85), ('korb', 0.9, -0.3, {'inhalt': 'nuesse'}), ('blumen', -1.1, 0.3, {'art': 'sonnenblume', 'n': 3, 'gross': 1.0}), ('blumen', 1.3, 0.4, {'art': 'sonnenblume', 'n': 3, 'gross': 1.0})]),
    ],
    streu=[('blumen', 5, {'art': 'sonnenblume', 'n': 3, 'gross': 1.0, 'r': 0.4})],
    himmel_deko=tag(250, ((560, 90, 1.5),), ((420, 140, 'schwalbe'), (700, 150, 'schwalbe'), (800, 90, 'schwalbe'), (880, 140, 'schwalbe'), (640, 70, 'schwalbe'))),
    deko=[('blumen', 830, 1230, {'art': 'sonnenblume', 'n': 4, 'gross': 1.0}), ('haus', 160, 950, {'s': 0.85}), ('blumen', 150, 560, {'n': 7})],
)
