"""Frühling (wk_fr01 … wk_fr13): zartgrüne Seide, Filzwiesen, Blüten."""
from .winter import F, K, TI, sterne

def tag(sx=780, wolken=((230, 85, 1.6), (520, 125, 1.2)), voegel=()):
    out = [('sonne', sx, 92, {'r': 0.45})] + [('wolke', x, y, {'w': w}) for x, y, w in wolken]
    out += [('tier', x, y, {'name': n, 's': 1.3}) for x, y, n in voegel]
    return out

W = {}

W['wk_fr01'] = dict(
    thema='Erwachen: Weidenkätzchen und Märzenbecher', zeit='fruehling', himmel='tag', seed=201, lage='A',
    bach=[[(1010, 640), (780, 720), (560, 800), (330, 900), (-20, 960)]],
    orte=[
        dict(name='Die Weidenkätzchen', radius=1.5, hoch=1.0, teile=[
            ('kahlbaum', -0.2, 0.1, {'h': 2.6, 'knospe': '#eeeae0', 'saat': 3}), ('zweige', 0.9, -0.4, {'knospe': '#eeeae0', 'vase': 'krapp'}), K('rose', -1.0, -0.5), TI('meise', 0.3, -0.75, links=True)]),
        dict(name='Der erwachte Bach', radius=1.5, hoch=0.5, filz=None, weg_vor=0.0, teile=[
            ('bruecke', 0, -0.25, {'l': 1.7, 'rot': 1.25}), TI('ente', -0.95, 0.35), K('waid', 1.0, -0.55, muetze='krapp'), ('bach_stein', 0.9, 0.4, {'rot': 1.2, 'n': 4, 'l': 0.8}), ('blumen', -1.1, -0.5, {'art': 'primel', 'n': 6})]),
        dict(name='Die Märzenbecher', radius=1.5, hoch=0.5, teile=[
            ('blumen', -0.5, 0.1, {'art': 'maerzenbecher', 'n': 9, 'radius': 0.45}), ('blumen', 0.5, 0.2, {'art': 'maerzenbecher', 'n': 8, 'radius': 0.4}), ('blumen', 0.0, -0.5, {'art': ['maerzenbecher', 'veilchen'], 'n': 7}),
            ('zwerg', 1.15, -0.3, {}), TI('hase', -1.2, -0.4), ('wollflocke', 0.9, 0.6, {})]),
        dict(name='Der Bienenkorb', radius=1.4, hoch=0.6, teile=[
            ('bienenkorb', 0, 0.1, {'bienen': 3, 's': 1.15}), ('blumen', -0.9, -0.3, {'art': 'krokus', 'n': 8}), ('blumen', 0.9, -0.35, {'art': 'krokus', 'n': 7}), ('zaun', 0, 0.75, {'n': 6})]),
    ],
    streu=[('wollflocke', 6, {'r': 0.35, 'gr': (0.6, 1.3)}), ('kahlbaum', 3, {'knospe': '#eeeae0', 'r': 0.6})],
    himmel_deko=tag(250, ((560, 90, 1.5), (850, 120, 1.2)), ((420, 140, 'flugvogel'),)),
    deko=[('blumen', 760, 1220, {'art': 'krokus', 'n': 7}), ('blumen', 150, 1000, {'art': 'maerzenbecher', 'n': 6}), ('wollflocke', 840, 520, {})],
)

W['wk_fr02'] = dict(
    thema='Die Zugvögel kehren heim: Storch und Nestbau', zeit='fruehling', himmel='tag', seed=202, lage='B',
    flecken=[('wasser', 320, 380, 1.3, 0.7, 'wasser')],
    orte=[
        dict(name='Das Storchennest', radius=1.6, hoch=1.3, teile=[
            ('storchennest', 0, 0.2, {'haus_': True}), K('krapp', -1.1, -0.4), F('waid', 1.1, -0.35, tuch='creme'), TI('huhn', 0.3, -0.75, links=True)]),
        dict(name='Der Nestbau', radius=1.5, hoch=1.1, teile=[
            ('laubbaum', 0, 0.1, {'h': 2.5, 'krone': '#8fae5e', 'saat': 4}), ('nest', 0.1, -0.2, {'dz': 1.25, 'vogel': 'amsel', 's': 1.1}), TI('amsel', -0.9, -0.5), ('vorrat', 0.8, -0.6, {'was': 'heu', 'n': 3}), TI('rotkehlchen', 0.9, -0.2, links=True)]),
        dict(name='Die Schwalben am Stall', radius=1.6, hoch=0.9, teile=[
            ('stall', -0.2, 0.3, {'stern_': False, 'schnee': False, 'licht': False, 's': 0.9}), ('draht', 0.2, -0.5, {'b': 2.4, 'h': 1.3, 'voegel': 5}), TI('kuh', -0.2, 0.1, s=0.8), ('heuhaufen', 1.25, 0.2, {})]),
        dict(name='Die Froschwiese', radius=1.5, hoch=0.5, filz=None, weg_vor=-0.7, teile=[
            TI('storch', -0.5, 0.2, s=1.1), TI('frosch', 0.5, -0.1, links=True), TI('frosch', 0.9, 0.3), ('blumen', -1.0, -0.4, {'art': 'schilf', 'n': 6, 'gross': 1.2}), ('blumen', 1.25, -0.2, {'art': 'schilf', 'n': 5, 'gross': 1.2})]),
    ],
    himmel_deko=tag(170, ((450, 85, 1.5),), ((640, 110, 'flugvogel'), (720, 80, 'flugvogel'), (800, 120, 'schwalbe'), (900, 90, 'flugvogel'))),
    deko=[('blumen', 250, 1230, {'art': 'gaensebluemchen', 'n': 8}), ('nest', 850, 940, {'eier': 4}), ('blumen', 500, 520, {'art': 'primel', 'n': 6})],
)

W['wk_fr03'] = dict(
    thema='Pflügen und Säen', zeit='fruehling', himmel='tag', seed=203, lage='C',
    orte=[
        dict(name='Der Pflug', radius=1.6, hoch=0.7, filz='#8a6a4c', teile=[
            ('acker', 0, 0.3, {'l': 2.8, 'b': 1.3, 'reihen': 4}), ('pflug', -0.55, -0.1, {'zug': 'pferd', 's': 0.85}), F('erde', -1.3, -0.5, hut='hut', hutfarbe='stroh', s=0.9)]),
        dict(name='Der Acker', radius=1.5, hoch=0.5, filz='#8a6a4c', teile=[
            ('acker', 0, 0.1, {'l': 2.5, 'b': 1.6, 'reihen': 5, 'pflanze': 'keim'}), TI('kraehe', -0.6, -0.9), TI('amsel', 0.7, -0.95, links=True), TI('hase', 1.3, 0.6, links=True)]),
        dict(name='Der Sämann', radius=1.5, hoch=0.7, filz='#8a6a4c', teile=[
            ('acker', 0.1, 0.4, {'l': 2.4, 'b': 1.0, 'reihen': 3}), F('waid', 0, -0.3, hut='hut', hutfarbe='stroh'), ('sack', 0.6, -0.4, {'offen': 'nuesse'}), K('ocker', -0.7, -0.45), ('korb', -1.2, -0.1, {'inhalt': 'kartoffeln'})]),
        dict(name='Die Vogelscheuche', radius=1.5, hoch=0.9, filz='#8a6a4c', teile=[
            ('acker', 0, 0.2, {'l': 2.4, 'b': 1.2, 'reihen': 4, 'pflanze': 'gruen'}), ('vogelscheuche', 0, 0.2, {'s': 1.1}), TI('kraehe', 0.5, 0.2, dz=1.02, s=0.8), TI('kraehe', -0.9, -0.6), ('rechen', 1.2, -0.3, {})]),
    ],
    himmel_deko=tag(760, ((230, 85, 1.6), (500, 120, 1.2)), ((120, 150, 'flugvogel'),)),
    deko=[('wagen', 800, 1150, {'ladung': 'saecke', 's': 0.85}), ('schuppen', 500, 800, {'s': 0.8, 'geraet': False}), ('blumen', 160, 1200, {'art': 'loewenzahn', 'n': 7}), ('haus', 800, 420, {'s': 0.8, 'fachwerk': True})],
)

W['wk_fr04'] = dict(
    thema='Tagundnachtgleiche: Krokusse und Licht', zeit='fruehling', himmel='tag', seed=204, lage='D',
    orte=[
        dict(name='Die Krokuswiese', radius=1.6, hoch=0.4, teile=[
            ('blumen', -0.7, 0.1, {'art': 'krokus', 'n': 10, 'radius': 0.5}), ('blumen', 0.6, 0.2, {'art': 'krokus', 'n': 10, 'radius': 0.5}), ('blumen', 0, -0.55, {'art': 'krokus', 'n': 8, 'radius': 0.4}),
            ('biene', 0.2, 0, {'dz': 0.6, 's': 1.3}), K('lavendel', 1.3, -0.3), TI('hase', -1.3, -0.4)]),
        dict(name='Sonne und Mond', radius=1.5, hoch=0.8, teile=[
            ('steine', -0.6, 0, {'r': 0.3, 'n': 1}), ('sonne', -0.6, 0, {'dz': 0.95, 'r': 0.36}), ('steine', 0.6, 0, {'r': 0.3, 'n': 1}), ('mond', 0.6, 0, {'dz': 0.85, 'r': 0.4}),
            ('kerze', 0, -0.4, {'h': 0.5}), ('blumen', 0, 0.5, {'art': 'primel', 'n': 6})]),
        dict(name='Der Bienenflug', radius=1.4, hoch=0.6, teile=[
            ('bienenkorb', 0, 0.2, {'bienen': 3}), ('blumen', -0.8, -0.3, {'art': ['krokus', 'veilchen'], 'n': 8}), ('blumen', 0.85, -0.3, {'art': 'krokus', 'n': 7}), ('biene', 0.5, -0.5, {'dz': 0.7, 's': 1.3})]),
        dict(name='Der Frühlingshügel', radius=1.5, hoch=0.8, teile=[
            F('reseda', -0.4, 0, tuch='lind'), K('rose', 0.3, -0.1), K('gelb', 0.85, 0.1), ('wimpel', 0.1, 0.5, {'b': 2.4, 'h': 1.3}), ('blumen', -1.1, -0.4, {'art': 'tulpe', 'n': 6})]),
    ],
    huegel=[(1.2, 9.4, 2.6, 1.0), (-3.5, 5.0, 2.6, 0.5), (4.0, 3.0, 2.4, 0.6), (-2.0, 0.5, 2.5, 0.3)],
    streu=[('blumen', 14, {'art': 'krokus', 'r': 0.3})],
    himmel_deko=[('sonne', 300, 95, {'r': 0.45}), ('mond', 720, 95, {'r': 0.42}), ('wolke', 520, 130, {'w': 1.2})],
    deko=[('kahlbaum', 150, 1130, {'knospe': 'rose', 'h': 2.0}), ('blumen', 830, 1230, {'art': 'krokus', 'n': 8})],
)

EI = ['#c98a6a', '#d9c15a', '#8fa3bf', '#a8b872', '#c9836b', '#b9a9c9']
W['wk_fr05'] = dict(
    thema='Osterzeit: Eier färben mit Pflanzenfarben', zeit='fruehling', himmel='tag', seed=205, lage='A',
    orte=[
        dict(name='Die Eierfärberei', radius=1.6, hoch=0.7, filz='#d9c08e', teile=[
            ('kessel', -0.75, 0.1, {'feuer_': True, 'inhalt': 'krapp'}), ('kessel', 0.05, 0.3, {'inhalt': 'waid', 's': 0.8}), ('kessel', 0.7, 0.1, {'inhalt': 'reseda', 's': 0.8}),
            ('korb', 0.2, -0.6, {'inhalt': 'eier'}), F('rose', -0.3, -0.5, tuch='creme'), K('waid_hell', 1.2, -0.5)]),
        dict(name='Das Osternest', radius=1.4, hoch=0.5, teile=[
            ('nest', 0, 0, {'eier': 0, 's': 2.2}), ('vorrat', 0, 0, {'was': 'eier', 'dz': 0.25, 'breit': 0.3, 's': 1.3}), TI('hase', -1.05, -0.2), ('blumen', 0.95, -0.3, {'art': ['tulpe', 'primel'], 'n': 7}), ('blumen', -0.4, -0.75, {'art': 'gaensebluemchen', 'n': 6})]),
        dict(name='Die Hasenwiese', radius=1.5, hoch=0.5, teile=[
            TI('hase', -0.6, 0.1), TI('hase', 0.4, 0.25, links=True, s=1.1), TI('hase', 0.1, -0.5, s=0.75), ('blumen', -1.1, -0.4, {'art': 'loewenzahn', 'n': 7}), ('blumen', 1.1, -0.3, {'art': 'gaensebluemchen', 'n': 8}),
            ('vorrat', 0.75, -0.65, {'was': 'eier', 'n': 3})]),
        dict(name='Der Osterbrunnen', radius=1.5, hoch=0.9, teile=[
            ('brunnen', 0, 0.1, {}), ('kranz', 0, -0.1, {'dz': 1.35, 'r': 0.5, 'kerzen': 0, 'col': EI, 'dick': 0.07}), ('zweige', -1.0, -0.4, {'knospe': 'gelb'}), ('vorrat', 0.8, -0.5, {'was': 'eier'}), K('gelb', 1.25, -0.1)]),
    ],
    himmel_deko=tag(800, ((200, 90, 1.6), (480, 125, 1.3)), ((620, 80, 'schwalbe'),)),
    deko=[('vorrat', 520, 1090, {'was': 'eier', 'n': 3}), ('laubbaum', 880, 760, {'krone': '#8fae5e', 'bluete': 'rose', 'h': 2.0}), ('vorrat', 150, 800, {'was': 'eier', 'n': 2}), ('tier', 800, 660, {'name': 'huhn', 'links': True}), ('vorrat', 480, 500, {'was': 'eier', 'n': 3})],
)

W['wk_fr06'] = dict(
    thema='Aprilwetter: Regenbogen und Pfützen', zeit='fruehling', himmel='tag', seed=206, lage='E',
    flecken=[('wasser', 640, 1040, 0.55, 0.35, 'wasser'), ('wasser', 800, 960, 0.4, 0.28, 'wasser'), ('wasser', 480, 900, 0.3, 0.2, 'wasser'), ('wasser', 200, 520, 0.4, 0.25, 'wasser')],
    orte=[
        dict(name='Der Regenbogen', radius=1.5, hoch=0.8, teile=[
            ('regenbogen', 0, 0.1, {'r': 1.15}), K('gelb', -0.2, -0.55, muetze='krapp'), ('zwerg', 0.55, -0.6, {'kleid': 'waid'}), ('blumen', -1.2, -0.4, {'art': 'tulpe', 'n': 6})]),
        dict(name='Die Pfützen', radius=1.5, hoch=0.5, filz=None, weg_vor=-0.9, teile=[
            K('gelb', -0.55, 0.45, muetze='gelb'), K('krapp', 0.35, 0.5, muetze='waid'), TI('ente', 0.9, -0.3, links=True), ('stiefel', -1.1, -0.2, {'col': 'gelb'}), ('stiefel', -0.85, -0.3, {'col': 'gelb'}), TI('frosch', -0.3, -0.45)]),
        dict(name='Die Regenwolke', radius=1.5, hoch=1.1, teile=[
            ('regenwolke', 0, 0.2, {'dz': 2.0, 'w': 1.9, 'dunkel': True}), F('waid', -0.3, 0, hut='hut', hutfarbe='gelb'), TI('schnecke', 0.6, -0.4), ('blumen', 1.1, 0.1, {'art': 'primel', 'n': 6}), TI('wurm', -0.9, -0.5)]),
        dict(name='Der Sonnenfleck', radius=1.5, hoch=0.7, filz='#d8cf8a', teile=[
            ('bank', 0, 0.2, {'l': 1.1}), TI('katze', 0, 0.2, dz=0.32, s=0.85), ('blumen', -0.9, -0.3, {'art': 'tulpe', 'n': 7}), ('blumen', 0.9, -0.3, {'art': 'loewenzahn', 'n': 7}), ('laubbaum', 1.3, 0.6, {'krone': '#a9c46e', 'bluete': 'weiss', 'h': 2.0})]),
    ],
    himmel_deko=[('sonne', 820, 92, {'r': 0.45}), ('regenwolke', 250, 95, {'w': 1.7, 'dunkel': True, 'regen': True}), ('wolke', 520, 80, {'w': 1.3, 'col': '#c9ced6'}), ('regenbogen', 600, 175, {'r': 1.5, 's': 1.0, 'vor': 0.3})],
    deko=[('blumen', 150, 1000, {'art': 'gaensebluemchen', 'n': 7}), ('tier', 850, 620, {'name': 'schnecke'}), ('blumen', 500, 480, {'art': 'tulpe', 'n': 5})],
)

W['wk_fr07'] = dict(
    thema='Am Teich: Froschlaich und Kaulquappen', zeit='fruehling', himmel='tag', seed=207, punkte=[(300, 1200), (720, 1020), (760, 640), (300, 400)],
    flecken=[('wasser', 520, 880, 2.6, 1.9, 'wasser')],
    orte=[
        dict(name='Der Froschlaich', radius=1.5, hoch=0.5, weg_vor=0.9, teile=[
            TI('frosch', -0.4, 0.3, s=1.3), TI('frosch', 0.5, 0.1, links=True, s=1.1), ('blumen', -1.0, 0.5, {'art': 'schilf', 'n': 6, 'gross': 1.2}), ('vorrat', 0.3, 0.75, {'was': 'trauben', 'n': 14, 'breit': 0.25}), K('reseda', 0.9, -0.5, muetze='krapp'), ('eimer', 0.4, -0.6, {})]),
        dict(name='Der Steg', radius=1.5, hoch=0.5, filz=None, weg_vor=0.9, weg_dx=0.7, teile=[
            ('steg', -0.4, 0.2, {'l': 1.6, 'rot': 0.5}), K('krapp', -0.2, 0.35, dz=0.24), K('waid', 0.7, -0.4), ('eimer', 1.1, -0.2, {}), TI('ente', -1.2, 0.2)]),
        dict(name='Das Schilf', radius=1.5, hoch=0.7, filz=None, weg_vor=0.2, weg_dx=0.9, teile=[
            ('blumen', -0.3, 0.2, {'art': 'schilf', 'n': 9, 'radius': 0.5, 'gross': 1.4}), ('blumen', 0.6, 0.0, {'art': 'schilf', 'n': 7, 'gross': 1.3}), TI('schwan', -0.9, -0.5, s=0.9), TI('ente', -0.3, -0.75, s=0.8), ('nest', 0.5, -0.5, {'eier': 3})]),
        dict(name='Die alte Weide', radius=1.5, hoch=1.0, weg_vor=1.0, teile=[
            ('laubbaum', 0, 0.2, {'h': 2.6, 'krone': '#a8b872', 'breit': 1.2, 'saat': 8}), ('bank', 0.3, -0.5, {}), F('moos', -0.8, -0.4, hut='hut', hutfarbe='stroh', arm=('nuss', 1.6)), TI('fisch', 0.3, -0.5, dz=0.33, s=0.8)]),
    ],
    himmel_deko=tag(500, ((180, 90, 1.5), (840, 100, 1.4)), ((680, 150, 'schwalbe'),)),
    deko=[('blumen', 860, 1250, {'art': 'schilf', 'n': 6, 'gross': 1.2}), ('tier', 540, 900, {'name': 'ente', 'dz': 0.03}), ('tier', 420, 760, {'name': 'schwan', 'dz': 0.03, 'links': True}), ('blumen', 130, 760, {'art': 'schilf', 'n': 7, 'gross': 1.3}), ('bach_stein', 520, 1140, {})],
)

W['wk_fr08'] = dict(
    thema='Kirschblüte und Bienen', zeit='fruehling', himmel='tag', seed=208, lage='B',
    orte=[
        dict(name='Der Kirschbaum', radius=1.6, hoch=1.2, teile=[
            ('laubbaum', 0, 0.2, {'h': 2.9, 'krone': '#f1dede', 'bluete': 'weiss', 'breit': 1.15, 'saat': 2}), ('leiter', 0.75, -0.25, {'l': 1.5}), K('rose', -0.9, -0.5), ('biene', -0.4, -0.4, {'dz': 1.5, 's': 1.4}), ('laub', 0.2, -0.7, {'farben': ['weiss', '#f1d9d9'], 'n': 10})]),
        dict(name='Die Bienenstöcke', radius=1.5, hoch=0.6, teile=[
            ('bienenstock', 0, 0.2, {'n': 3}), ('blumen', -1.0, -0.4, {'art': 'loewenzahn', 'n': 7}), ('blumen', 1.0, -0.4, {'art': 'gaensebluemchen', 'n': 7}), ('biene', 0.2, -0.5, {'dz': 0.8, 's': 1.4})]),
        dict(name='Die Blütenwiese', radius=1.5, hoch=0.5, teile=[
            ('blumen', -0.6, 0.1, {'n': 10, 'radius': 0.5}), ('blumen', 0.6, 0.2, {'n': 10, 'radius': 0.5}), ('blumen', 0.0, -0.5, {'art': 'tulpe', 'n': 7}), TI('schmetterling', 0.2, 0, dz=0.8, s=1.2), TI('schmetterling', -0.8, -0.3, dz=0.6, farbe='weiss'), TI('hase', 1.25, -0.3, links=True)]),
        dict(name='Die Imkerbank', radius=1.5, hoch=0.8, teile=[
            ('bank', 0, 0.2, {'l': 1.2}), F('creme', -0.3, 0.2, dz=0.32, hut='hut', hutfarbe='stroh', s=0.85), ('korb', 0.9, -0.4, {'inhalt': 'honig'}), ('bienenkorb', -1.1, 0.1, {'s': 0.9}), ('laubbaum', 1.2, 0.6, {'krone': '#f1dede', 'bluete': 'rose', 'h': 2.1})]),
    ],
    streu=[('laubbaum', 5, {'krone': '#f3e3e3', 'bluete': 'weiss', 'r': 0.7})],
    himmel_deko=tag(180, ((480, 90, 1.5), (820, 110, 1.3))),
    deko=[('blumen', 240, 1220, {'n': 8}), ('biene', 500, 1000, {'dz': 0.6, 's': 1.4}), ('blumen', 860, 800, {'art': 'tulpe', 'n': 6})],
)

W['wk_fr09'] = dict(
    thema='Maibaum und Walpurgis', zeit='fruehling', himmel='abend', seed=209, lage='C',
    orte=[
        dict(name='Der Maibaum', radius=1.6, hoch=1.5, teile=[
            ('maibaum', 0, 0.1, {'h': 3.4}), K('rose', -0.9, -0.4), K('gelb', 0.9, -0.4), F('krapp', 0.0, -0.7, tuch='creme', s=0.85)]),
        dict(name='Der Tanzplatz', radius=1.5, hoch=0.6, filz='#d9c08e', teile=[
            F('krapp', -0.6, 0.2, tuch='rose', s=0.85), F('waid', 0.6, 0.2, hut='hut', hutfarbe='walnuss', s=0.85), K('gelb', -0.35, -0.4), K('reseda', 0.4, -0.4), ('trommel', 1.2, -0.2, {}), ('wimpel', 0, 0.7, {'b': 2.6, 'h': 1.3})]),
        dict(name='Das Walpurgisfeuer', radius=1.5, hoch=0.7, teile=[
            ('feuer', 0, 0.1, {'s': 1.1}), F('pflaume', -1.0, 0.0, hut='zipfel', hutfarbe='kohle', arm=('nuss', 1.3)), TI('katze', 0.9, -0.3, links=True, farbe='#3a3632'), TI('eule', 1.3, 0.3), ('holzstapel', -0.4, 0.8, {'s': 0.8})]),
        dict(name='Die Maienbirke', radius=1.5, hoch=1.1, teile=[
            ('laubbaum', 0, 0.1, {'h': 2.6, 'krone': '#a9c46e', 'stamm': 'weiss', 'saat': 3}), ('wimpel', 0, -0.25, {'b': 2.0, 'h': 1.0, 'n': 7}), ('kranz', 0.9, -0.5, {'kerzen': 0, 'col': ['rose', 'gelb', 'weiss', 'mohn'], 'r': 0.3, 'dick': 0.07}), K('weiss', -0.8, -0.5, haar='stroh')]),
    ],
    himmel_deko=sterne((120, 70), (350, 130), (930, 150), (600, 60), mond=(790, 95)),
    deko=[('laterne', 780, 1200, {'s': 0.7}), ('blumen', 500, 760, {'n': 8}), ('haus', 160, 1150, {'s': 0.8, 'licht': True, 'fachwerk': True}), ('laterne', 160, 560, {'s': 0.7})],
)

W['wk_fr10'] = dict(
    thema='Löwenzahnwiese', zeit='fruehling', himmel='tag', seed=210, lage='F',
    orte=[
        dict(name='Die Löwenzahnwiese', radius=1.6, hoch=0.4, teile=[
            ('blumen', -0.7, 0.1, {'art': 'loewenzahn', 'n': 11, 'radius': 0.5}), ('blumen', 0.6, 0.25, {'art': 'loewenzahn', 'n': 11, 'radius': 0.5}), ('blumen', 0, -0.5, {'art': 'loewenzahn', 'n': 8}),
            TI('hase', 1.3, -0.3, links=True), ('biene', -0.2, 0, {'dz': 0.6, 's': 1.4})]),
        dict(name='Die Pusteblumen', radius=1.5, hoch=0.6, teile=[
            ('blumen', -0.5, 0.2, {'art': 'pusteblume', 'n': 8, 'radius': 0.45}), ('blumen', 0.5, 0.1, {'art': 'pusteblume', 'n': 7}), K('rose', 0, -0.4), K('waid_hell', 0.9, -0.5),
            ('wollflocke', -1.0, -0.3, {'s': 0.3, 'dz': 0.9}), ('wollflocke', -1.3, 0.2, {'s': 0.25, 'dz': 1.2})]),
        dict(name='Die Kuhweide', radius=1.6, hoch=0.7, teile=[
            TI('kuh', -0.5, 0.2), TI('kuh', 0.7, 0.0, links=True, s=0.85), ('zaun', 0, 0.8, {'n': 8}), ('blumen', -0.2, -0.6, {'art': 'loewenzahn', 'n': 8}), ('trog', 1.3, 0.5, {'s': 0.8})]),
        dict(name='Der Blumenkranz', radius=1.5, hoch=0.7, teile=[
            K('gelb', -0.5, 0, haar='stroh'), ('kranz', -0.5, 0, {'dz': 0.62, 'r': 0.16, 'dick': 0.04, 'kerzen': 0, 'col': ['gelb', 'weiss']}), K('rose', 0.4, 0.1, haar='braun'),
            ('kranz', 0.2, -0.6, {'kerzen': 0, 'col': ['gelb', 'weiss', 'rose'], 'r': 0.32, 'dick': 0.07}), ('korb', 1.0, -0.3, {'inhalt': 'blumen'}), ('blumen', -1.2, -0.4, {'art': 'gaensebluemchen', 'n': 7})]),
    ],
    streu=[('blumen', 16, {'art': ['loewenzahn', 'pusteblume'], 'r': 0.3})],
    himmel_deko=tag(500, ((180, 90, 1.5), (830, 100, 1.4)), ((660, 150, 'schwalbe'),)),
    deko=[('tier', 240, 1230, {'name': 'schmetterling', 'dz': 0.6}), ('blumen', 850, 880, {'art': 'loewenzahn', 'n': 9})],
)

W['wk_fr11'] = dict(
    thema='Gemüsebeet und Regenwurm', zeit='fruehling', himmel='tag', seed=211, lage='A',
    orte=[
        dict(name='Das Gemüsebeet', radius=1.6, hoch=0.5, filz='#8a6a4c', teile=[
            ('beet', -0.7, 0.2, {'pflanze': 'salat'}), ('beet', 0.75, 0.2, {'pflanze': 'ruebe'}), ('beet', 0, -0.6, {'pflanze': 'kohl', 'l': 1.6}), F('moos', -1.4, -0.5, hut='hut', hutfarbe='stroh', s=0.9), ('giesskanne', 1.2, -0.6, {})]),
        dict(name='Der Komposthaufen', radius=1.5, hoch=0.6, teile=[
            ('laubhaufen', 0, 0.2, {'r': 0.7}), TI('wurm', -0.3, -0.5, s=1.6), TI('wurm', 0.5, -0.65, links=True, s=1.3), TI('amsel', 0.9, -0.1, links=True), TI('schnecke', -1.0, -0.2), ('zaun', 0, 0.9, {'n': 6})]),
        dict(name='Das Frühbeet', radius=1.5, hoch=0.6, filz='#8a6a4c', teile=[
            ('fruehbeet', 0, 0.2, {'s': 1.2}), ('saatkasten', -1.0, -0.5, {}), K('gelb', 0.95, -0.5), ('eimer', 0.4, -0.7, {}), ('schuppen', 1.3, 0.7, {'s': 0.7, 'geraet': False})]),
        dict(name='Der Gartenzaun', radius=1.5, hoch=0.6, teile=[
            ('zaun', 0, 0.3, {'n': 8, 'col': 'creme'}), ('schubkarre', -0.3, -0.4, {'ladung': 'ruebe'}), ('blumen', 0.9, 0.0, {'art': 'tulpe', 'n': 7}), ('blumen', -1.1, 0.0, {'art': 'ringelblume', 'n': 6}), TI('huhn', 0.8, -0.6, links=True)]),
    ],
    himmel_deko=tag(780, ((230, 85, 1.6), (520, 125, 1.2))),
    deko=[('beet', 520, 1080, {'pflanze': 'erdbeere', 's': 0.8}), ('tier', 840, 1240, {'name': 'wurm', 's': 1.5}), ('laubbaum', 140, 900, {'krone': '#8fae5e', 'frucht': None, 'bluete': 'rose', 'h': 2.0}), ('haus', 850, 640, {'s': 0.85})],
)

W['wk_fr12'] = dict(
    thema='Pfingsten und Holunderblüte', zeit='fruehling', himmel='tag', seed=212, lage='D',
    orte=[
        dict(name='Der Holunderbusch', radius=1.5, hoch=0.9, teile=[
            ('laubbaum', 0, 0.2, {'h': 2.0, 'krone': '#7f9a5a', 'bluete': '#f6f0dc', 'breit': 1.5, 'saat': 6}), ('korb', -0.9, -0.5, {'inhalt': 'blumen'}), K('rose', 0.9, -0.5), ('glaeser', 0.2, -0.75, {'n': 3, 'col': '#e9d68a'})]),
        dict(name='Der Pfingstochse', radius=1.5, hoch=0.7, teile=[
            TI('ochs', 0, 0.1, s=1.15), ('kranz', 0.55, 0.1, {'dz': 0.62, 'r': 0.24, 'dick': 0.06, 'kerzen': 0, 'liegt': False, 'col': ['mohn', 'gelb', 'weiss', 'kornblume'], 'rot': 1.57}),
            F('waid', -1.1, -0.3, hut='hut', hutfarbe='walnuss', arm=('nuss', 1.2)), ('blumen', 1.1, -0.4, {'n': 7})]),
        dict(name='Das Taubenhaus', radius=1.5, hoch=1.2, teile=[
            ('taubenhaus', 0, 0.1, {'h': 1.7}), TI('taube', -0.7, -0.4), TI('taube', 0.6, -0.5, links=True), K('weiss', 1.1, -0.1), ('vorrat', 0, -0.6, {'was': 'nuesse', 'n': 6})]),
        dict(name='Der Birkenhain', radius=1.6, hoch=1.1, teile=[
            ('laubbaum', -0.8, 0.3, {'h': 2.5, 'krone': '#a9c46e', 'stamm': 'weiss', 'breit': 0.8}), ('laubbaum', 0.1, 0.5, {'h': 2.8, 'krone': '#b8cc86', 'stamm': 'weiss', 'breit': 0.8}), ('laubbaum', 0.9, 0.2, {'h': 2.3, 'krone': '#a9c46e', 'stamm': 'weiss', 'breit': 0.8}),
            ('wimpel', 0, -0.3, {'b': 2.2, 'h': 1.0, 'n': 7, 'farben': ['weiss', 'rot', 'weiss', 'gelb']}), ('bank', 0.1, -0.7, {})]),
    ],
    himmel_deko=tag(250, ((560, 90, 1.5), (850, 120, 1.2)), ((420, 140, 'flugvogel'), (700, 150, 'schwalbe'))),
    deko=[('blumen', 160, 1150, {'n': 8}), ('blumen', 830, 1230, {'art': 'mohn', 'n': 6}), ('turm', 500, 560, {'s': 0.8}), ('blumen', 850, 500, {'n': 7})],
)

W['wk_fr13'] = dict(
    thema='Schafschur und Wolle waschen', zeit='fruehling', himmel='tag', seed=213, lage='E',
    bach=[[(1010, 880), (800, 960), (620, 1080), (480, 1250), (430, 1520)]],
    orte=[
        dict(name='Der Schurplatz', radius=1.5, hoch=0.6, filz='#d9c08e', teile=[
            ('decke', 0, 0, {'col': 'creme', 'karo': None, 'l': 1.6, 'b': 1.0}), TI('schaf', -0.1, 0.1), F('erde', -0.9, 0.1, hut='hut', hutfarbe='stroh'), ('vorrat', 0.6, -0.4, {'was': 'wolle', 'n': 7, 'breit': 0.3}), ('korb', 1.1, 0.2, {'inhalt': 'wolle'})]),
        dict(name='Der Waschtrog', radius=1.5, hoch=0.6, weg_vor=-0.6, teile=[
            ('trog', 0, 0.2, {'wolle_': True, 's': 1.2}), F('waid', -0.9, 0.2, tuch='creme'), ('eimer', 0.8, -0.2, {}), ('korb', 1.1, 0.4, {'inhalt': 'wolle'}), ('bach_stein', 0.2, -0.75, {'n': 4, 'l': 0.9})]),
        dict(name='Die Wollleine', radius=1.5, hoch=0.9, teile=[
            ('gestell', 0, 0.2, {'haengt': 'wolle', 'b': 2.2, 'h': 1.3, 'n': 8}), K('rose', -0.7, -0.5), ('korb', 0.3, -0.5, {'inhalt': 'wolle', 'r': 0.34}), TI('katze', 1.1, -0.4, links=True)]),
        dict(name='Die Schafweide', radius=1.6, hoch=0.6, teile=[
            ('pferch', 0, 0.1, {'r': 1.2}), TI('schaf', -0.4, 0.2), TI('schaf', 0.45, 0.25, links=True), TI('lamm', 0, -0.3), TI('lamm', 0.7, -0.4, links=True), TI('hund', -1.3, -0.6)]),
    ],
    himmel_deko=tag(760, ((230, 85, 1.6), (520, 125, 1.2)), ((380, 150, 'schwalbe'),)),
    deko=[('tier', 820, 1230, {'name': 'schaf', 'links': True}), ('blumen', 160, 1000, {'n': 8}), ('tier', 160, 600, {'name': 'lamm'}), ('blumen', 520, 480, {'art': 'loewenzahn', 'n': 7})],
)
