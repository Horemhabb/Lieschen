"""Vier Jahreszeiten-Titelbilder (1200×800, quer): Diorama der ganzen Jahreszeit für Vorschau und Countdown."""
from .winter import F, K, TI, sterne
from .fruehling import tag

KAM = dict(hoehe=9.0, neigung=24.0, vorn=-1.0, brenn=60.0, blende=1.3)
P4 = [(250, 590), (640, 640), (980, 570), (620, 400)]
T = {}

T['winter'] = dict(
    zeit='winter', himmel='abend', seed=901, res=(1200, 800), kam=KAM, punkte=P4, weg=True,
    flecken=[('eis', 640, 690, 2.2, 0.9, None)],
    orte=[
        dict(name='Stall', radius=1.7, hoch=0.8, filz='#c9b48a', teile=[('stall', 0, 0.2, {}), ('krippe', 0, -0.3, {'s': 0.9}), F('waid', -0.55, -0.4, tuch='waid_hell', s=0.9), F('walnuss', 0.6, -0.35, hut='hut', hutfarbe='erde'),
                                                                         TI('schaf', 1.5, -0.7, links=True), TI('esel', -1.5, -0.6)]),
        dict(name='Eisweiher', radius=1.6, hoch=0.5, filz=None, weg_vor=-0.9, teile=[K('krapp', -0.7, 0.1, muetze='waid'), K('waid', 0.1, -0.1, muetze='gelb'), K('reseda', 0.8, 0.15, muetze='krapp'), ('schlitten', 1.6, -0.2, {'s': 0.8})]),
        dict(name='Lichtertanne', radius=1.5, hoch=1.0, teile=[('lichterbaum', 0, 0.1, {}), TI('reh', -1.0, -0.4), TI('schneehase', 0.9, -0.5, links=True), ('schneemann', 1.5, 0.2, {})]),
        dict(name='Kapelle', radius=1.5, hoch=1.0, teile=[('turm', 0.45, 0.2, {'schnee': True, 'licht': True, 's': 0.9}), ('haus', -0.5, 0.15, {'w': 1.2, 'd': 0.9, 'h': 0.8, 'schnee': True, 'licht': True, 'kamin': False, 's': 0.9})]),
    ],
    himmel_deko=[('stern', x, y, {'r': 0.16}) for x, y in ((120, 70), (420, 110), (760, 60), (1080, 120), (560, 50), (930, 150))] + [('stern', 280, 110, {'r': 0.42, 'zacken': 8, 'schweif': True, 'leuchtet': 30}), ('mond', 900, 80, {'r': 0.42})],
    deko=[('kerze', 430, 700, {'h': 0.5}), ('kerze', 860, 720, {'h': 0.5}), ('kristall', 1100, 700, {})],
)

T['fruehling'] = dict(
    zeit='fruehling', himmel='tag', seed=902, res=(1200, 800), kam=KAM, punkte=P4,
    orte=[
        dict(name='Kirschbaum', radius=1.6, hoch=1.2, teile=[('laubbaum', 0, 0.2, {'h': 2.9, 'krone': '#f1dede', 'bluete': 'weiss', 'breit': 1.15, 'saat': 2}), ('bienenkorb', 1.2, -0.3, {}), K('rose', -0.9, -0.5), ('blumen', 0.2, -0.7, {'art': 'tulpe', 'n': 7})]),
        dict(name='Osternest', radius=1.5, hoch=0.5, teile=[('nest', 0, 0, {'eier': 0, 's': 2.2}), ('vorrat', 0, 0, {'was': 'eier', 'dz': 0.25, 'breit': 0.3, 's': 1.3}), TI('hase', -1.1, -0.1), TI('hase', 1.1, 0.0, links=True, s=0.8),
                                                         ('blumen', -0.5, -0.7, {'art': 'krokus', 'n': 8}), ('blumen', 0.7, -0.7, {'art': 'loewenzahn', 'n': 7})]),
        dict(name='Maibaum', radius=1.5, hoch=1.4, teile=[('maibaum', 0, 0.1, {'h': 3.2}), K('gelb', -0.8, -0.4), F('krapp', 0.8, -0.4, tuch='creme', s=0.85), TI('lamm', 1.4, -0.6, links=True)]),
        dict(name='Storchennest', radius=1.6, hoch=1.2, teile=[('storchennest', 0, 0.2, {'haus_': True}), ('laubbaum', 1.5, 0.3, {'h': 2.0, 'krone': 'lind', 'bluete': 'rose'})]),
    ],
    himmel_deko=tag(950, ((250, 90, 1.6), (620, 70, 1.2)), ((450, 130, 'schwalbe'), (780, 150, 'flugvogel'))),
    deko=[('regenbogen', 420, 470, {'r': 0.8}), ('blumen', 430, 720, {'n': 8}), ('blumen', 860, 730, {'art': 'tulpe', 'n': 6})],
)

T['sommer'] = dict(
    zeit='sommer', himmel='tag', seed=903, res=(1200, 800), kam=KAM, punkte=P4,
    flecken=[('wasser', 640, 680, 2.2, 0.9, 'wasser')],
    orte=[
        dict(name='Kornfeld', radius=1.7, hoch=0.6, filz='#c9a85e', teile=[('acker', 0, 0.2, {'l': 2.6, 'b': 1.5, 'reihen': 5, 'pflanze': 'korn', 'col': '#b99a52'}), ('blumen', -0.6, -0.8, {'art': ['mohn', 'kornblume'], 'n': 8}), ('garbe', 0.8, -0.75, {})]),
        dict(name='See', radius=1.6, hoch=0.5, filz=None, weg_vor=-0.9, teile=[('boot', 0, 0, {'segel': 'creme', 'dz': 0.03}), TI('schwan', -1.1, 0.2, dz=0.03), TI('ente', 1.0, -0.2, links=True, dz=0.03), ('blumen', 1.9, 0.2, {'art': 'schilf', 'n': 6, 'gross': 1.2})]),
        dict(name='Sonnenblumen', radius=1.5, hoch=0.9, teile=[('blumen', -0.5, 0.3, {'art': 'sonnenblume', 'n': 4, 'gross': 1.0}), ('blumen', 0.5, 0.4, {'art': 'sonnenblume', 'n': 4, 'gross': 1.0}), ('bienenstock', 0.2, -0.3, {'n': 2}), K('gelb', -0.9, -0.5, hut='hut', hutfarbe='stroh')]),
        dict(name='Mühle', radius=1.6, hoch=1.2, teile=[('muehle', 0, 0.2, {}), ('zelt', -1.5, -0.2, {'s': 0.8}), ('heuhaufen', 1.2, -0.3, {})]),
    ],
    himmel_deko=tag(950, ((250, 90, 1.6), (620, 70, 1.2)), ((450, 130, 'schwalbe'),)),
    deko=[('feuer', 880, 730, {'s': 0.6}), ('blumen', 420, 730, {'art': 'mohn', 'n': 8})],
)

T['herbst'] = dict(
    zeit='herbst', himmel='abend', seed=904, res=(1200, 800), kam=KAM, punkte=P4,
    orte=[
        dict(name='Apfelbaum', radius=1.6, hoch=1.2, teile=[('laubbaum', 0, 0.2, {'h': 2.9, 'krone': '#a8843a', 'frucht': '#b8452f', 'breit': 1.15, 'saat': 2}), ('leiter', 0.7, -0.25, {'l': 1.5}), ('korb', -0.6, -0.6, {'inhalt': 'aepfel'}), TI('igel', 0.5, -0.8)]),
        dict(name='Erntetisch', radius=1.5, hoch=0.8, teile=[('erntekrone', 0, 0.5, {'h': 2.2}), ('vorrat', -0.6, -0.3, {'was': 'kuerbis', 'n': 3}), ('garbe', 0.8, -0.1, {}), ('korb', 0.2, -0.6, {'inhalt': 'brot'}), ('pilze', -1.3, -0.5, {})]),
        dict(name='Laternen', radius=1.6, hoch=0.8, teile=[K('krapp', -0.7, 0.1, muetze='waid'), ('laterne', -0.4, 0.0, {'form': 'rund', 'stock': True, 'dz': 0.25, 'col': '#f2c96a', 's': 0.8}), K('waid', 0.2, 0.2, muetze='gelb'),
                                                           ('laterne', 0.5, 0.1, {'form': 'rund', 'stock': True, 'dz': 0.25, 'col': '#e9906a', 's': 0.8}), TI('gans', 1.2, -0.4, links=True), ('laubhaufen', -1.3, -0.5, {})]),
        dict(name='Burg', radius=1.6, hoch=1.1, teile=[('burg', -0.3, 0.3, {}), TI('drache', 1.3, -0.3, s=0.8)]),
    ],
    himmel_deko=[('sonne', 220, 110, {'r': 0.45, 'col': '#e9a85a'}), ('wolke', 520, 70, {'w': 1.4, 'col': '#f1d9c9'}), ('drachen', 760, 100, {'s': 0.9, 'schnur': 0, 'rot': 0.4})] + [('tier', 930 + abs(i) * 45, 80 + i * 14, {'name': 'wildgans', 's': 1.1}) for i in range(-2, 3)],
    deko=[('laub', 430, 720, {'n': 10}), ('vorrat', 860, 740, {'was': 'kastanien'})],
)
