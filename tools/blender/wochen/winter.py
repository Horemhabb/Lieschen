"""Winter (wk_wi01 … wk_wi13): weiße Wolle, blaue Seide, Kerzenlicht.

Schreibweise siehe lw/szene.py.  Teile eines Orts: (baustein, dx, dy, {optionen}) – dx nach rechts, dy nach hinten,
gemessen vom Ortspunkt; vorn (Ort a) höchstens ±1.4 breit bauen, sonst schneidet der Bildrand."""

def sterne(*pts, gross=None, mond=None, voll=False):
    out = [('stern', x, y, {'r': 0.15 + 0.03 * (i % 3)}) for i, (x, y) in enumerate(pts)]
    if gross:
        out.append(('stern', gross[0], gross[1], {'r': 0.5, 'zacken': 8, 'schweif': True, 's': 1.2, 'leuchtet': 40}))
    if mond:
        out.append(('mond', mond[0], mond[1], {'r': 0.5, 'voll': voll}))
    return out

NACHT = ((110, 60), (430, 150), (650, 60), (930, 170), (60, 180), (800, 120), (250, 40))
F = lambda kleid, dx, dy, **kw: ('figur', dx, dy, dict(kleid=kleid, **kw))
K = lambda kleid, dx, dy, **kw: ('kind', dx, dy, dict(kleid=kleid, **kw))
TI = lambda name, dx, dy, **kw: ('tier', dx, dy, dict(name=name, **kw))

W = {}

W['wk_wi01'] = dict(
    thema='Advent beginnt: Barbarazweige und Nikolaus', zeit='winter', himmel='abend', seed=101, lage='B',
    orte=[
        dict(name='Der Adventskranz', radius=1.5, hoch=0.6, filz='#7f8f6a', teile=[
            ('baumstumpf', 0, 0, {'r': 0.75, 'h': 0.3}), ('kranz', 0, 0, {'r': 0.6, 'brennen': 1, 'dz': 0.3}),
            K('krapp', -1.15, -0.25, muetze='waid'), K('reseda', 1.15, -0.2, muetze='krapp'), TI('rotkehlchen', 0.6, -0.8, links=True)]),
        dict(name='Die Barbarazweige', radius=1.5, hoch=0.8, teile=[
            ('tisch', 0, 0, {'decke': 'krapp_hell', 'l': 1.2}), ('zweige', 0, 0, {'dz': 0.5, 'knospe': 'weiss', 's': 1.25}),
            F('waid', -1.0, -0.2, tuch='creme'), ('kahlbaum', 1.25, 0.4, {'h': 1.9, 'knospe': '#f1d9d9', 'schnee': True}), ('kerze', 0.75, -0.6, {'h': 0.5})]),
        dict(name='Der Nikolaus', radius=1.5, hoch=0.8, teile=[
            F('weiss', 0, 0, umhang='rot', hut='zipfel', hutfarbe='rot', arm=('gold', 1.35), s=1.15), ('sack', 0.7, -0.25, {'offen': 'nuesse'}),
            TI('esel', -1.15, 0.2, rot=0.2), ('korb', 0.9, 0.45, {'inhalt': 'aepfel'}), ('laterne', -0.6, -0.65, {'s': 0.7})]),
        dict(name='Die Stiefel vor der Tür', radius=1.5, hoch=0.8, teile=[
            ('haus', 0, 0.35, {'schnee': True, 'licht': True}), ('stiefel', -0.55, -0.5, {}), ('stiefel', -0.25, -0.55, {'col': 'waid'}), ('stiefel', 0.05, -0.5, {'col': 'reseda', 's': 0.8}),
            ('vorrat', 0.5, -0.65, {'was': 'nuesse'}), ('vorrat', 0.95, -0.5, {'was': 'aepfel', 'n': 5})]),
    ],
    himmel_deko=sterne((110, 60), (430, 130), (650, 60), (930, 150), gross=None, mond=(760, 95)),
    deko=[('kerze', 500, 1060, {'h': 0.5}), ('kristall', 140, 1150, {}), ('zapfen', 860, 760, {}), ('kerze', 480, 500, {'h': 0.45}), ('wollflocke', 160, 700, {})],
)

W['wk_wi02'] = dict(
    thema='Lucia und die Backstube', zeit='winter', himmel='abend', seed=102, lage='A',
    orte=[
        dict(name='Die Backstube', radius=1.6, hoch=0.7, filz='#c9b48a', teile=[
            ('haus', -0.35, 0.45, {'schnee': True, 'licht': True, 'w': 1.6}), ('backofen', 0.95, -0.1, {'s': 0.8}),
            F('creme', -0.2, -0.55, hut='kappe', hutfarbe='weiss'), ('sack', -1.0, -0.5, {'col': '#e6dcc6'})]),
        dict(name='Der Plätzchentisch', radius=1.4, hoch=0.6, teile=[
            ('tisch', 0, 0, {'l': 1.4, 'b': 0.75, 'decke': 'krapp'}), ('teller', -0.3, 0, {'dz': 0.52, 'inhalt': 'sterne'}), ('teller', 0.35, 0.05, {'dz': 0.52, 'inhalt': 'plaetzchen', 'r': 0.24}),
            K('waid', -1.05, -0.1, muetze='krapp'), K('rose', 1.05, -0.15), ('kerze', 0.0, -0.75, {'h': 0.45})]),
        dict(name='Lucia', radius=1.4, hoch=0.8, teile=[
            F('weiss', 0, 0, haar='stroh', s=1.1), ('kranz', 0, 0, {'dz': 1.0, 'r': 0.15, 'dick': 0.04, 'brennen': 4, 's': 1.0, 'schleife': None}),
            K('weiss', -0.8, -0.25, haar='braun'), K('weiss', 0.8, -0.25, haar='stroh'), ('sternsinger', 1.35, 0.2, {'kleid': 'weiss'}), ('teller', -0.5, -0.8, {'inhalt': 'plaetzchen', 'r': 0.22})]),
        dict(name='Die Mühle im Schnee', radius=1.6, hoch=1.1, teile=[
            ('muehle', 0, 0.2, {'schnee': True}), ('sack', -0.85, -0.5, {'col': '#e6dcc6'}), ('sack', -0.5, -0.7, {'col': '#e6dcc6', 's': 0.85}), ('schlitten', 0.9, -0.6, {}), TI('esel', 1.2, 0.1, links=True)]),
    ],
    himmel_deko=sterne((90, 70), (300, 120), (520, 50), (930, 140), mond=(840, 80)),
    deko=[('kerze', 520, 1120, {'h': 0.5}), ('kerze', 150, 900, {'h': 0.5}), ('kristall', 830, 1200, {}), ('zapfen', 840, 620, {}), ('kerze', 480, 480, {'h': 0.45})],
)

W['wk_wi03'] = dict(
    thema='Wintersonnenwende: die längste Nacht, Hirten auf dem Feld', zeit='winter', himmel='nacht', seed=103, lage='C',
    orte=[
        dict(name='Das Hirtenfeuer', radius=1.5, teile=[
            ('feuer', 0, 0, {}), F('erde', -0.95, 0.2, hut='hut', hutfarbe='walnuss', arm=('nuss', 1.2)), F('#6f6a5a', 0.95, 0.25, umhang='walnuss', hut='kappe', hutfarbe='erde'),
            K('ocker', 0.3, 0.75, muetze='krapp'), TI('hund', -0.7, -0.7), TI('lamm', 0.75, -0.75, links=True)]),
        dict(name='Der Schafpferch', radius=1.6, teile=[
            ('pferch', 0, 0, {'r': 1.15}), TI('schaf', -0.35, 0.1), TI('schaf', 0.4, 0.25, links=True), TI('schaf', 0.1, -0.35, s=0.9), TI('lamm', -0.55, -0.35), ('heuhaufen', 0.85, -0.25, {'h': 0.5})]),
        dict(name='Der Eulenbaum', radius=1.5, hoch=1.2, teile=[
            ('kahlbaum', 0, 0, {'h': 2.8, 'schnee': True, 'saat': 12}), TI('eule', 0.15, -0.15, dz=1.05, s=1.1), TI('schneehase', -0.9, -0.5), ('laterne', 0.85, -0.5, {'s': 0.75}), ('wollflocke', 0.3, -0.9, {})]),
        dict(name='Der Sternenhügel', radius=1.5, hoch=0.8, teile=[
            F('waid', -0.2, 0, umhang='indigo', hut='kappe', hutfarbe='waid'), K('krapp', 0.45, -0.05, muetze='ocker'), ('fernrohr', -0.95, -0.1, {}),
            ('kristall', 1.0, -0.3, {'h': 0.7, 'col': '#cfe0ea'}), ('kerze', 0.2, -0.75, {'h': 0.45})]),
    ],
    huegel=[(-1.6, 9.6, 2.6, 1.1), (3.5, 5.0, 2.6, 0.5), (-4.0, 3.0, 2.4, 0.6), (2.0, 0.5, 2.5, 0.3), (-2.0, 6.0, 2.0, 0.3)],
    himmel_deko=sterne(*NACHT, mond=(600, 90), voll=True),
    deko=[('kerze', 760, 1180, {'h': 0.5}), ('kerze', 520, 800, {'h': 0.5}), ('kristall', 140, 1230, {}), ('kerze', 150, 560, {'h': 0.45}), ('zapfen', 860, 880, {})],
)

W['wk_wi04'] = dict(
    thema='Weihnacht im Stall', zeit='winter', himmel='nacht', seed=404, punkte=[(330, 1190), (705, 930), (300, 650), (690, 350)],
    orte=[
        dict(name='Der Stall', radius=1.9, hoch=0.8, filz='#c9b48a', teile=[
            ('stall', 0, 0.2, {}), ('krippe', 0.0, -0.3, {'s': 0.9}),
            F('waid', -0.55, -0.4, tuch='waid_hell', s=0.9), F('walnuss', 0.6, -0.35, hut='hut', hutfarbe='erde', arm=('nuss', 1.15)),
            TI('ochs', -1.25, -0.9, s=0.85, rot=0.5), TI('esel', 1.5, -0.75, links=True, s=0.9, rot=-0.4)]),
        dict(name='Die Hirten', radius=1.5, teile=[
            ('feuer', 0.1, 0.0, {'s': 0.8}), F('erde', -0.75, 0.25, hut='hut', hutfarbe='walnuss', arm=('nuss', 1.2)),
            K('ocker', 0.8, 0.25, muetze='krapp'), TI('schaf', -0.9, -0.65, rot=0.3), TI('schaf', 0.75, -0.7, links=True, rot=-0.2), TI('lamm', 0.1, -0.95)]),
        dict(name='Die Lichtertanne', radius=1.5, hoch=1.0, teile=[
            ('lichterbaum', 0, 0.1, {}), TI('reh', -1.0, -0.4, rot=0.3), TI('schneehase', 0.9, -0.5, links=True), TI('rotkehlchen', 0.45, -0.75, links=True)]),
        dict(name='Die Kapelle', radius=1.5, hoch=1.0, teile=[
            ('turm', 0.45, 0.2, {'schnee': True, 'licht': True, 's': 0.9}), ('haus', -0.5, 0.15, {'w': 1.2, 'd': 0.9, 'h': 0.8, 'schnee': True, 'licht': True, 'kamin': False, 's': 0.9}),
            ('engel', -0.9, -0.7, {'s': 0.8}), ('kerze', 0.9, -0.7, {'h': 0.5})]),
    ],
    himmel_deko=sterne((120, 60), (520, 70), (650, 150), (930, 190), (60, 190), (450, 170), gross=(300, 120), mond=(560, 85)),
    deko=[('kerze', 520, 1130, {'h': 0.55}), ('kristall', 880, 1180, {}), ('kerze', 505, 800, {'h': 0.5}), ('zapfen', 130, 990, {}), ('kristall', 110, 480, {'col': '#cfe0ea'})],
)

W['wk_wi05'] = dict(
    thema='Raunächte und Neujahr: Sternennacht, Glocken, Wünsche', zeit='winter', himmel='nacht', seed=105, lage='D',
    flecken=[('eis', 760, 990, 1.25, 0.8, None)],
    orte=[
        dict(name='Der Glockenturm', radius=1.5, hoch=1.2, teile=[
            ('turm', 0, 0.2, {'schnee': True, 'licht': True, 'h': 2.2}), ('glocke_', -0.95, -0.4, {'s': 0.9}), F('waid', 0.85, -0.3, umhang='indigo'), K('krapp', 1.25, -0.6, muetze='gelb')]),
        dict(name='Der Sternenweiher', radius=1.5, hoch=0.5, filz=None, weg_vor=-0.8, teile=[
            K('rose', -0.5, 0.1, muetze='krapp'), K('waid_hell', 0.4, -0.1, muetze='waid'), ('stern', 0.0, 0.5, {'r': 0.22, 'dz': 0.25, 'rot': 0.3}), ('stern', 0.75, 0.3, {'r': 0.16, 'dz': 0.18}),
            ('laterne', -1.2, -0.5, {'s': 0.7}), TI('schwan', 0.9, -0.45, links=True, s=0.8)]),
        dict(name='Der Wunschbaum', radius=1.5, hoch=1.2, teile=[
            ('kahlbaum', 0, 0, {'h': 2.7, 'knospe': 'gold', 'saat': 7}), ('wimpel', 0, -0.3, {'b': 2.2, 'h': 1.0, 'n': 7}), K('ocker', -0.8, -0.65, muetze='krapp'), F('krapp', 0.75, -0.6, tuch='rose'), ('kerze', 0.1, -0.9, {'h': 0.45})]),
        dict(name='Das Neujahrstor', radius=1.5, hoch=0.9, teile=[
            ('bogen', 0, 0, {'b': 1.5, 'h': 1.7, 'col': ['gold', 'weiss'], 'laternen': True}), TI('schwein', -1.1, -0.4, s=0.8), ('blumen', 1.0, -0.4, {'art': 'schneegloeckchen', 'n': 5}), ('kerze', 0, -0.2, {'h': 0.5})]),
    ],
    himmel_deko=sterne(*NACHT, (540, 110), (350, 90), mond=(170, 110)),
    deko=[('kerze', 240, 1230, {'h': 0.5}), ('kristall', 500, 880, {'col': '#cfe0ea'}), ('kerze', 520, 520, {'h': 0.45}), ('kristall', 870, 500, {})],
)

W['wk_wi06'] = dict(
    thema='Drei Könige: Sternsinger und Karawane', zeit='winter', himmel='abend', seed=106, lage='E',
    orte=[
        dict(name='Die Karawane', radius=1.7, hoch=0.9, filz='#d9c08e', teile=[
            TI('kamel', -0.9, 0.2), TI('kamel', 0.55, 0.45, s=0.9), ('koenig', -0.2, -0.5, {'kleid': 'krapp', 'umhang': 'pflaume'}),
            ('koenig', 0.55, -0.55, {'kleid': 'waid', 'umhang': 'gold'}), ('koenig', 1.25, -0.35, {'kleid': 'moos', 'umhang': 'rot'})]),
        dict(name='Die Sternsinger', radius=1.5, hoch=0.8, teile=[
            ('haus', -0.4, 0.4, {'schnee': True, 'licht': True}), ('sternsinger', 0.3, -0.5, {'kleid': 'krapp'}), ('sternsinger', 0.85, -0.3, {'kleid': 'waid'}),
            ('sternsinger', 1.35, -0.55, {'kleid': 'reseda'}), F('creme', -0.75, -0.4, tuch='rose')]),
        dict(name='Das Königszelt', radius=1.5, hoch=0.8, teile=[
            ('zelt', 0, 0.2, {'col': 'krapp', 'h': 1.3}), ('korb', -1.0, -0.4, {'inhalt': 'honig', 'col': 'gold'}), ('kerze', 0.9, -0.5, {'h': 0.55}), ('decke', 0.1, -0.75, {'col': 'pflaume', 'karo': 'gold', 'l': 1.0, 'b': 0.5}),
            ('laterne', 1.2, 0.1, {'s': 0.75})]),
        dict(name='Der Stern über dem Stall', radius=1.5, hoch=1.0, teile=[
            ('stall', 0, 0.2, {'s': 0.8}), ('krippe', 0, -0.2, {'s': 0.7}), F('waid', -0.45, -0.3, tuch='waid_hell', s=0.75), TI('schaf', 0.9, -0.5, links=True, s=0.8)]),
    ],
    himmel_deko=sterne((110, 60), (430, 140), (930, 150), (60, 180), (250, 40), gross=(620, 95)),
    deko=[('kerze', 800, 1230, {'h': 0.5}), ('kristall', 200, 950, {}), ('kerze', 760, 660, {'h': 0.45}), ('zapfen', 150, 620, {})],
)

W['wk_wi07'] = dict(
    thema='Der Eisweiher: Schlittschuh und Eiskristalle', zeit='winter', himmel='tag', seed=107, lage='C',
    flecken=[('eis', 500, 1230, 2.3, 1.15, None)],
    orte=[
        dict(name='Der Eisweiher', radius=1.6, hoch=0.5, filz=None, weg_vor=-1.0, teile=[
            K('krapp', -0.7, 0.15, muetze='waid'), K('waid', 0.1, -0.2, muetze='gelb'), K('reseda', 0.85, 0.2, muetze='krapp'), F('pflaume', -0.1, 0.55, hut='kappe', hutfarbe='rose'),
            TI('ente', 1.3, -0.4, links=True), ('schlitten', -1.35, -0.45, {'s': 0.8})]),
        dict(name='Der Schlittenhang', radius=1.5, hoch=0.7, teile=[
            ('schlitten', 0, -0.1, {'rot': -0.3}), K('rose', 0.02, -0.1, dz=0.2, muetze='krapp'), K('ocker', -0.9, 0.3, muetze='waid'), ('schlitten', 0.95, 0.35, {'col': 'waid', 'rot': 0.5}),
            ('schneemann', -0.4, 0.75, {})]),
        dict(name='Die Eiskristalle', radius=1.4, hoch=0.7, teile=[
            ('kristall', 0, 0, {'h': 1.3, 'col': '#cfe4f0', 'n': 5}), ('kristall', -0.8, -0.3, {'h': 0.7, 'col': '#e6eef4'}), ('kristall', 0.85, -0.2, {'h': 0.8, 'col': '#c9d6ee'}),
            ('zwerg', 0.35, -0.75, {'kleid': 'waid', 'muetze': 'weiss'}), TI('schneehase', -0.6, -0.8)]),
        dict(name='Die Wärmhütte', radius=1.5, hoch=0.8, teile=[
            ('huette', -0.2, 0.3, {'schnee': True, 'licht': True}), ('kessel', 1.0, -0.4, {'feuer_': True, 'inhalt': '#b8452f'}), ('bank', -0.5, -0.65, {}), F('walnuss', 0.4, -0.6, hut='kappe', hutfarbe='krapp'),
            ('holzstapel', -1.25, 0.2, {'s': 0.8})]),
    ],
    huegel=[(-3.6, 5.5, 2.6, 1.0), (3.5, 8.5, 2.6, 0.6), (4.2, 2.5, 2.2, 0.5), (-1.0, 10.0, 2.5, 0.5)],
    himmel_deko=[('sonne', 780, 90, {'r': 0.45}), ('wolke', 250, 80, {'w': 1.8}), ('wolke', 520, 130, {'w': 1.2})],
    deko=[('kristall', 870, 1000, {'col': '#cfe0ea'}), ('zapfen', 130, 1120, {}), ('kristall', 500, 520, {'col': '#cfe0ea'}), ('wollflocke', 480, 900, {})],
)

W['wk_wi08'] = dict(
    thema='Spuren im Schnee und das Futterhaus', zeit='winter', himmel='tag', seed=108, lage='A',
    orte=[
        dict(name='Das Futterhaus', radius=1.4, hoch=1.0, teile=[
            ('futterhaus', 0, 0, {'s': 1.15}), TI('amsel', -0.7, -0.5), TI('meise', 0.6, -0.6, links=True), K('krapp', 1.1, -0.1, muetze='waid'), ('vorrat', -0.3, -0.75, {'was': 'nuesse', 'n': 6})]),
        dict(name='Die Hasenspur', radius=1.4, hoch=0.5, filz=None, teile=[
            ('spuren', -0.5, -0.1, {'l': 1.8, 'rot': 0.25}), TI('schneehase', 0.75, 0.15, links=True, s=1.1), ('busch', 1.2, 0.5, {'col': '#8a8f6a', 'beeren': 'rot'}), ('spuren', -0.2, -0.75, {'l': 1.2, 'rot': -0.3, 'n': 6})]),
        dict(name='Der Fuchsbau', radius=1.5, hoch=0.6, filz=None, teile=[
            ('hoehle', 0, 0.2, {'schnee': True, 'col': '#8f7f6a'}), TI('fuchs', 0.5, -0.65, s=1.1), ('kahlbaum', -1.1, 0.4, {'h': 2.0, 'schnee': True}), ('spuren', -0.6, -0.8, {'l': 1.0, 'n': 5})]),
        dict(name='Die Futterkrippe', radius=1.5, hoch=0.8, teile=[
            ('raufe', 0, 0.1, {'schnee': True, 's': 1.1}), TI('reh', -1.05, -0.3), TI('hirsch', 1.05, -0.2, links=True), TI('schneehase', 0.2, -0.75, s=0.8)]),
    ],
    himmel_deko=[('sonne', 250, 95, {'r': 0.42}), ('wolke', 620, 80, {'w': 1.6}), ('tier', 850, 130, {'name': 'flugvogel', 's': 1.4})],
    deko=[('spuren', 510, 1080, {'l': 1.6, 'rot': 0.6}), ('zapfen', 830, 1230, {}), ('vorrat', 150, 900, {'was': 'zapfen', 'n': 4}), ('tier', 800, 660, {'name': 'eichhorn'}), ('spuren', 500, 500, {'l': 1.4, 'rot': -0.4})],
)

W['wk_wi09'] = dict(
    thema='Spinnstube: Wolle am Ofen, Wintermärchen', zeit='winter', himmel='abend', seed=109, lage='F',
    orte=[
        dict(name='Das Spinnrad', radius=1.5, hoch=0.7, filz='#c9a98a', teile=[
            ('spinnrad', 0.1, 0, {'s': 1.15}), ('stuhl', -0.9, 0.1, {'lehne': False}), F('krapp', -0.9, 0.1, dz=0.3, tuch='creme', s=0.85), ('korb', 1.05, -0.4, {'inhalt': 'wolle'}), TI('katze', -0.2, -0.75, s=0.9)]),
        dict(name='Die Ofenbank', radius=1.5, hoch=0.8, filz='#c9a98a', teile=[
            ('kachelofen', 0, 0.2, {}), TI('katze', -0.4, -0.3, dz=0.37, s=0.8), K('waid', 0.45, -0.3, dz=0.37), ('holzstapel', 1.25, 0.1, {'s': 0.8}), ('stiefel', -1.1, -0.5, {})]),
        dict(name='Der Wollkorb', radius=1.5, hoch=0.7, teile=[
            ('gestell', 0, 0.35, {'haengt': 'wolle', 'b': 1.6, 'h': 1.2}), ('korb', -0.6, -0.4, {'inhalt': 'wolle', 'r': 0.36}), ('korb', 0.35, -0.5, {'inhalt': 'wolle', 'r': 0.28}), TI('schaf', 1.2, -0.2, links=True), TI('lamm', -1.25, -0.4)]),
        dict(name='Der Märchenstuhl', radius=1.5, hoch=0.7, filz='#b98f7a', teile=[
            ('stuhl', 0, 0.2, {'col': 'krapp'}), F('pflaume', 0, 0.2, dz=0.3, tuch='creme', haar='wolle', s=0.9), K('krapp', -0.75, -0.35), K('reseda', -0.2, -0.6), K('waid', 0.45, -0.55), ('buch', 0.9, -0.2, {}), ('kerze', 1.2, 0.3, {'h': 0.6})]),
    ],
    himmel_deko=sterne((110, 60), (400, 110), (650, 60), (930, 150), mond=(790, 95)),
    deko=[('kerze', 250, 1230, {'h': 0.5}), ('haus', 840, 900, {'schnee': True, 'licht': True, 's': 0.8}), ('kerze', 220, 640, {'h': 0.45}), ('vorrat', 500, 830, {'was': 'wolle', 'n': 4}), ('haus', 800, 420, {'schnee': True, 'licht': True, 's': 0.7, 'wand': 'krapp_hell', 'dach': 'nuss'})],
)

W['wk_wi10'] = dict(
    thema='Lichtmess: Kerzen ziehen aus Bienenwachs', zeit='winter', himmel='abend', seed=110, lage='B',
    orte=[
        dict(name='Die Kerzenzieherei', radius=1.5, hoch=0.8, filz='#c9b48a', teile=[
            ('kessel', -0.6, -0.1, {'feuer_': True, 'inhalt': 'honig'}), ('gestell', 0.55, 0.25, {'haengt': 'kerzen', 'b': 1.4, 'h': 1.15}), F('ocker', -0.1, -0.6, hut='kappe', hutfarbe='krapp'), K('rose', 1.05, -0.5)]),
        dict(name='Der Bienenkorb', radius=1.4, hoch=0.6, teile=[
            ('bienenkorb', -0.45, 0.1, {'schnee': True, 'bienen': 0}), ('bienenkorb', 0.5, 0.2, {'schnee': True, 'bienen': 0, 's': 0.85}), ('zaun', 0, 0.75, {'n': 6}), ('vorrat', 0.1, -0.6, {'was': 'honig', 'n': 3}), ('blumen', 1.2, -0.3, {'art': 'schneegloeckchen', 'n': 5})]),
        dict(name='Der Kerzentisch', radius=1.5, hoch=0.8, teile=[
            ('tisch', 0, 0, {'l': 1.5, 'b': 0.7, 'decke': 'waid_hell'})] + [('kerze', -0.55 + i * 0.28, 0.05 * (i % 2), {'dz': 0.5, 'h': 0.3 + 0.1 * ((i * 3) % 4), 'teller': False, 'watt': 12}) for i in range(5)] + [
            F('waid', -1.15, -0.2, tuch='waid_hell'), K('krapp', 1.15, -0.25, muetze='gelb'), ('korb', 0.5, -0.7, {'inhalt': 'honig'})]),
        dict(name='Der Lichterweg', radius=1.5, hoch=0.7, teile=[
            ('laterne', -1.1, 0.2, {}), ('laterne', -0.35, 0.0, {'s': 0.9}), ('laterne', 0.4, 0.2, {}), ('laterne', 1.15, 0.0, {'s': 0.9}), K('krapp', 0.0, -0.55, muetze='waid'), K('ocker', 0.75, -0.6)]),
    ],
    himmel_deko=sterne((110, 60), (300, 130), (650, 60), (930, 150), (500, 90), mond=(800, 100)),
    deko=[('kerze', 500, 1060, {'h': 0.6}), ('kerze', 870, 1100, {'h': 0.45}), ('kerze', 130, 780, {'h': 0.5}), ('kerze', 500, 780, {'h': 0.5}), ('kerze', 520, 480, {'h': 0.45}), ('kerze', 880, 520, {'h': 0.4})],
)

BUNT = ['krapp', 'gelb', 'waid_hell', 'reseda', 'rose', 'orange', 'lavendel', 'tuerkis']
W['wk_wi11'] = dict(
    thema='Fasching: Masken und Narren', zeit='winter', himmel='tag', seed=111, lage='A',
    orte=[
        dict(name='Die Narrenbühne', radius=1.6, hoch=0.9, filz='#d9c08e', teile=[
            ('buehne_', 0, 0.2, {}), F('gelb', -0.45, 0.1, dz=0.22, hut='zipfel', hutfarbe='krapp', s=0.8), F('tuerkis', 0.4, 0.1, dz=0.22, hut='zipfel', hutfarbe='gelb', s=0.8),
            K('rose', -0.8, -0.75, muetze='lavendel'), K('orange', 0.0, -0.85, muetze='waid'), K('reseda', 0.8, -0.75, muetze='krapp')]),
        dict(name='Die Maskenwerkstatt', radius=1.5, hoch=0.8, teile=[
            ('tisch', 0, 0, {'l': 1.4, 'b': 0.7}), ('gestell', 0, 0.55, {'haengt': 'tuecher', 'b': 1.6, 'h': 1.25}), TI('eule', -0.35, 0, dz=0.5, s=0.6, farbe='krapp'), TI('katze', 0.3, 0, dz=0.5, s=0.6, farbe='gelb'),
            F('lavendel', -1.1, -0.3, hut='hut', hutfarbe='krapp'), K('gelb', 1.05, -0.35, muetze='tuerkis')]),
        dict(name='Der Krapfenstand', radius=1.5, hoch=0.9, teile=[
            ('stand', 0, 0.1, {'inhalt': ['brot', 'plaetzchen'], 'dach': 'krapp', 'streifen': 'gelb'}), F('creme', 0, 0.55, hut='kappe', hutfarbe='weiss'), K('waid_hell', -0.9, -0.5, muetze='orange'), K('krapp', 0.85, -0.55, muetze='gelb')]),
        dict(name='Die Musikanten', radius=1.5, hoch=0.8, teile=[
            ('wimpel', 0, 0.4, {'b': 2.6, 'h': 1.5}), F('krapp', -0.7, 0, hut='zipfel', hutfarbe='gelb'), F('waid', 0.0, 0.1, hut='hut', hutfarbe='orange'), F('reseda', 0.7, 0, hut='zipfel', hutfarbe='lavendel'),
            ('trommel', -0.3, -0.6, {}), ('trommel', 0.5, -0.6, {'col': 'waid_hell', 's': 0.8})]),
    ],
    himmel_deko=[('sonne', 180, 95, {'r': 0.42}), ('wolke', 480, 110, {'w': 1.5}), ('wolke', 860, 80, {'w': 1.3})],
    deko=[('wimpel', 520, 1090, {'b': 2.2, 'h': 1.1, 'rot': 0.5}), ('wimpel', 480, 520, {'b': 2.0, 'h': 1.1, 'rot': -0.4}), ('haus', 140, 900, {'schnee': True, 's': 0.8, 'wand': 'rose'}), ('haus', 850, 640, {'schnee': True, 's': 0.8, 'wand': 'reseda_hell'}),
          ('schneemann', 830, 1220, {'s': 0.9})],
)

W['wk_wi12'] = dict(
    thema='Schneeglöckchen und Schneeschmelze', zeit='winter', himmel='tag', seed=112, lage='D',
    flecken=[('filz', 480, 1280, 2.0, 1.2, '#a9b87a'), ('filz', 230, 700, 1.7, 1.0, '#b5c08a'), ('filz', 800, 800, 1.4, 0.8, '#a9b87a'), ('filz', 600, 420, 1.6, 0.8, '#b5c08a')],
    bach=[[(1010, 760), (760, 830), (560, 900), (300, 1010), (-20, 1080)]],
    orte=[
        dict(name='Die Schneeglöckchen', radius=1.5, hoch=0.4, filz='#9db56c', teile=[
            ('blumen', -0.5, 0, {'art': 'schneegloeckchen', 'n': 9, 'radius': 0.45, 's': 1.5}), ('blumen', 0.55, 0.15, {'art': 'schneegloeckchen', 'n': 8, 'radius': 0.4, 's': 1.5}), ('blumen', 0, -0.55, {'art': 'schneegloeckchen', 'n': 6, 's': 1.4}),
            ('zwerg', 1.15, -0.3, {'kleid': 'moos', 'muetze': 'krapp'}), ('wollflocke', -1.2, 0.4, {}), TI('biene', 0, 0) if False else ('biene', 0.2, -0.1, {'dz': 0.55})]),
        dict(name='Der Schmelzbach', radius=1.5, hoch=0.5, filz=None, weg_vor=0.0, teile=[
            ('bruecke', 0, -0.15, {'l': 1.7, 'rot': 1.2}), K('waid', -1.0, -0.6, muetze='krapp'), ('floss', 0.9, 0.35, {'s': 0.5, 'wimpel_': True}), TI('ente', -0.9, 0.5), ('wollflocke', 1.2, -0.6, {})]),
        dict(name='Der Schneemann', radius=1.4, hoch=0.7, teile=[
            ('schneemann', 0, 0, {'taut': True, 's': 1.3}), K('krapp', -0.95, -0.3, muetze='waid'), K('reseda', 0.95, -0.25, muetze='rose'), ('blumen', 0.4, -0.75, {'art': 'schneegloeckchen', 'n': 5})]),
        dict(name='Der Haselstrauch', radius=1.5, hoch=1.1, teile=[
            ('kahlbaum', 0, 0, {'h': 2.5, 'knospe': '#d9c15a', 'saat': 5}), TI('amsel', -0.3, -0.15, dz=1.0), TI('amsel', 0.8, -0.5, links=True), ('blumen', -0.8, -0.5, {'art': ['krokus', 'schneegloeckchen'], 'n': 7}), TI('eichhorn', 0.5, -0.1)]),
    ],
    streu=[('blumen', 8, {'art': 'schneegloeckchen', 'r': 0.3}), ('tanne', 5, {'schnee': False, 'r': 0.55}), ('kahlbaum', 4, {'r': 0.6, 'knospe': '#d9c15a'}), ('wollflocke', 12, {'r': 0.35, 'gr': (0.6, 1.6)}), ('steine', 3, {'r': 0.3})],
    ohne_streu=True,
    himmel_deko=[('sonne', 760, 95, {'r': 0.45}), ('wolke', 250, 90, {'w': 1.6}), ('tier', 500, 110, {'name': 'flugvogel', 's': 1.3})],
    deko=[('wollflocke', 150, 1250, {'s': 1.4}), ('wollflocke', 860, 1200, {'s': 1.2})],
)

W['wk_wi13'] = dict(
    thema='Saatkästchen am Fenster: Warten auf den Frühling', zeit='winter', himmel='tag', seed=113, lage='E',
    flecken=[('filz', 520, 1100, 2.2, 1.2, '#a9b87a'), ('filz', 200, 780, 1.6, 1.0, '#b5c08a'), ('filz', 820, 620, 1.6, 0.9, '#a9b87a'), ('filz', 350, 420, 1.6, 0.8, '#b5c08a')],
    orte=[
        dict(name='Das Fensterbrett', radius=1.6, hoch=0.9, filz='#c9b48a', teile=[
            ('fenster', 0, 0.2, {'s': 1.0}), TI('katze', -1.25, -0.4, s=0.9), K('rose', 1.2, -0.4), ('giesskanne', 0.5, -0.7, {})]),
        dict(name='Der Gartenschuppen', radius=1.5, hoch=0.8, teile=[
            ('schuppen', 0, 0.3, {}), ('schubkarre', 0.2, -0.65, {'ladung': None}), ('sack', -0.6, -0.6, {'col': '#b89a6a'}), TI('amsel', 1.2, -0.3, links=True)]),
        dict(name='Das Frühbeet', radius=1.5, hoch=0.5, filz='#8a6a4c', teile=[
            ('fruehbeet', 0, 0.1, {'s': 1.2}), F('moos', -1.15, -0.2, hut='hut', hutfarbe='stroh'), ('saatkasten', 0.9, -0.6, {}), ('blumen', 1.3, 0.2, {'art': ['krokus', 'schneegloeckchen'], 'n': 6})]),
        dict(name='Das Regenfass', radius=1.5, hoch=0.7, teile=[
            ('fass', 0, 0.1, {'h': 0.8, 'r': 0.34}), ('haus', -0.95, 0.5, {'s': 0.85, 'schnee': False}), ('giesskanne', 0.6, -0.35, {}), TI('meise', 0.0, 0.1, dz=0.82), ('eimer', -0.45, -0.5, {}), ('blumen', 1.2, -0.2, {'art': 'schneegloeckchen', 'n': 6})]),
    ],
    streu=[('blumen', 8, {'art': ['schneegloeckchen', 'krokus'], 'r': 0.3}), ('tanne', 4, {'schnee': False, 'r': 0.55}), ('kahlbaum', 5, {'r': 0.6, 'knospe': '#c9d19a'}), ('wollflocke', 10, {'r': 0.35, 'gr': (0.6, 1.5)}), ('steine', 3, {'r': 0.3})],
    ohne_streu=True,
    himmel_deko=[('sonne', 500, 90, {'r': 0.48}), ('wolke', 180, 90, {'w': 1.5}), ('tier', 850, 120, {'name': 'flugvogel', 's': 1.3}), ('tier', 790, 150, {'name': 'flugvogel', 's': 1.1})],
    deko=[('wollflocke', 840, 1250, {'s': 1.4}), ('zaun', 150, 1080, {'n': 5}), ('wollflocke', 560, 780, {'s': 1.2})],
)
