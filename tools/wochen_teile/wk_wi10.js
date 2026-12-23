/* Lieschen – Wochenkreis Winter, Woche 10 (2.–8.2.): Lichtmess – Kerzen ziehen aus Bienenwachs.
 * Orte (Namen gehören zu den gerenderten Bildern): a Die Kerzenzieherei, b Der Bienenkorb, c Der Kerzentisch, d Der Lichterweg.
 * Roter Faden: {name} zieht bei der Imkerin eine eigene Kerze und setzt sie in die Laterne vom Nikolaustag.
 * Aufgaben-ids: <ortid>_<form><nr>, fortlaufend je Ort und Form (neue Aufgaben nur hinten anhängen).
 */
(function (L) {
  'use strict';
  var C = L.content;
  C.wochen = C.wochen || {};

  var nr = {};
  function put(typ, ort, s1, s2, s3) {
    C[typ] = C[typ] || [];
    [s1, s2, s3].forEach(function (list, i) {
      (list || []).forEach(function (x) {
        var k = ort + '_' + typ;
        nr[k] = (nr[k] || 0) + 1;
        x.id = k + nr[k];
        x.lvl = i + 1;
        x.place = ort;
        C[typ].push(x);
      });
    });
  }
  function M(id, e, label) { return { id: id, e: e, label: label }; }

  C.sheets.push({ id: 'wk_wi10', name: 'Lichtmess', book: 'Winter', season: 'winter', week: 10, color: '#c09a4a' });
  C.wochen.wk_wi10 = {
    thema: 'Lichtmess: Kerzen ziehen aus Bienenwachs',
    gruss: 'Diese Woche ist Lichtmess. Wir ziehen Kerzen aus Bienenwachs, und die Tage sind schon spürbar länger.',
    vorschau: 'Bald ist Lichtmess. Dann duftet es nach Bienenwachs, und neue Kerzen entstehen.',
    spruch: ['Zu Lichtmess wird der Tag schon lang,', 'die Meise singt mit hellem Klang.', 'Wir ziehen Kerzen, Schicht um Schicht,', 'aus Bienenwachs wird warmes Licht.'],
    fund: { e: '🕯️', t: 'Bienenwachskerze' },
    szene: 'Lichtmessabend im Schnee: vorn die Kerzenzieherei mit dem Wachskessel über dem Feuer, einem Gestell voller hängender Kerzen, der Imkerin mit roter Mütze und einem Kind, links die Bienenkörbe aus Stroh hinter dem Zaun, daneben Schneeglöckchen und eine Kerze, in der Mitte der lange Kerzentisch mit vielen brennenden Kerzen, der Großmutter, einem Kind und einem Korb, oben der Lichterweg mit drei Laternen zwischen verschneiten Tannen. Dämmerblauer Himmel mit Mondsichel und Sternen.'
  };

  C.places.push(
    { id: 'wk_wi10a', sheet: 'wk_wi10', name: 'Die Kerzenzieherei', acc: 'die Kerzenzieherei', to: 'zur Kerzenzieherei', dat: 'der Kerzenzieherei',
      unlock: 0, color: '#c4913a', mix: { rezept: 3, wortsuche: 3 },
      intro: 'Im schwarzen Kessel schmilzt das goldene Bienenwachs über dem Feuer. Die Imkerin mit der roten Mütze taucht die Dochte hinein, immer wieder. Am Gestell hängen schon viele Kerzen zum Abkühlen.',
      outdoor: [
        'Geh am späten Nachmittag hinaus. Ist es heute länger hell als vor ein paar Wochen?',
        'Such draußen etwas, das so golden ist wie Bienenwachs.',
        'Schau dir einen Eiszapfen an. Er wächst wie eine Kerze, Tropfen für Tropfen.',
        'Lauf eine Runde und bleib bei jedem zehnten Schritt kurz stehen, als würde deine Kerze abkühlen.'
      ],
      hands: [
        'Knete ein Stück Bienenwachs in deinen warmen Händen, bis es weich wird, und riech daran.',
        'Roll mit einem Erwachsenen aus einer Wachsplatte und einem Docht eine kleine Kerze.',
        'Tauch mit einem Erwachsenen einen Docht ein paarmal in flüssiges Wachs und schau, wie die Kerze dicker wird.'
      ],
      bild: 'Ein schwarzer Kessel mit flüssigem Wachs über einem kleinen Feuer, ein Holzgestell mit hängenden Kerzen, davor die Imkerin mit roter Mütze und ein Kind.' },
    { id: 'wk_wi10b', sheet: 'wk_wi10', name: 'Der Bienenkorb', acc: 'den Bienenkorb', to: 'zum Bienenkorb', dat: 'dem Bienenkorb',
      unlock: 1, color: '#b38b4f', mix: { rf: 3, paare: 3 },
      intro: 'Hinter dem Zaun stehen zwei Bienenkörbe aus Stroh. Auf ihren Dächern liegt noch Schnee. Drinnen sitzen die Bienen eng beisammen und halten sich warm. Daneben blühen die ersten Schneeglöckchen.',
      outdoor: [
        'Geh an einem sonnigen Mittag zu Blüten oder Sträuchern. Fliegt schon eine Biene?',
        'Such die ersten Blüten im Garten oder am Wegrand.',
        'Stellt euch ganz eng zusammen wie die Bienen in ihrer Wintertraube und summt leise.',
        'Schau, ob du irgendwo ein Bienenhaus oder ein Insektenhotel entdeckst. Geh nur nah heran, wenn ein Erwachsener dabei ist.'
      ],
      hands: [
        'Roll einen langen Wollfaden oder Papierstreifen zu einer Schnecke, so wie ein Bienenkorb aus Stroh gewickelt ist.',
        'Riech an einem Löffel Honig und schmeck ein kleines bisschen.',
        'Mal eine Biene mit gelben und braunen Streifen.'
      ],
      bild: 'Zwei runde Bienenkörbe aus Stroh mit Schnee auf dem Dach hinter einem Holzzaun, davor Schneeglöckchen und eine brennende Kerze.' },
    { id: 'wk_wi10c', sheet: 'wk_wi10', name: 'Der Kerzentisch', acc: 'den Kerzentisch', to: 'zum Kerzentisch', dat: 'dem Kerzentisch',
      unlock: 3, color: '#cf9f55', mix: { malen: 3, luecke: 3 },
      intro: 'Auf dem langen Holztisch stehen die neuen Kerzen, große und kleine. Heute brennen sie zum ersten Mal. Die Großmutter schaut zu, und ein Kind bringt einen Korb mit Gebäck.',
      outdoor: [
        'Stell mit einem Erwachsenen eine Kerze in einem Glas vor die Tür oder ins Fenster.',
        'Schau am Abend, in wie vielen Fenstern ein Licht brennt.',
        'Such draußen etwas, das glänzt: Eis, einen nassen Stein oder eine Fensterscheibe.',
        'Schau heute, wann die Sonne untergeht, und schau nächste Woche wieder. Was hat sich verändert?'
      ],
      hands: [
        'Stell Kerzen in einer Reihe auf, von der kleinsten bis zur größten.',
        'Verzier eine Kerze mit kleinen Formen aus bunten Wachsplatten.',
        'Zünde mit einem Erwachsenen eine Kerze an und puste sie nach einer Weile sanft aus. Schau dem Rauch nach.'
      ],
      bild: 'Ein langer Holztisch mit vielen brennenden Kerzen in verschiedenen Größen, daneben die Großmutter mit weißer Haube, ein Kind und ein Korb mit Gebäck.' },
    { id: 'wk_wi10d', sheet: 'wk_wi10', name: 'Der Lichterweg', acc: 'den Lichterweg', to: 'zum Lichterweg', dat: 'dem Lichterweg',
      unlock: 5, color: '#7f86a8', mix: { weg: 3, vers: 3 },
      intro: 'Zwischen den verschneiten Tannen leuchten Laternen. Sie zeigen den Weg durch den Wald. Ein Kind mit blauer Mütze geht still von Licht zu Licht.',
      outdoor: [
        'Mach mit einem Erwachsenen einen Abendspaziergang mit Laterne oder Taschenlampe.',
        'Stellt kleine Lichter in Gläsern an einen Weg und geht dann von Licht zu Licht.',
        'Zähl beim Heimgehen die Straßenlaternen bis zu deiner Tür.',
        'Geh ein Stück ganz langsam und leise, als würdest du eine Kerze tragen, die nicht ausgehen darf.'
      ],
      hands: [
        'Bastle aus einem Glas und buntem Transparentpapier ein kleines Windlicht.',
        'Leg mit Steinen oder Knöpfen einen Weg auf den Tisch und lass eine Figur darauf wandern.',
        'Halt eine Taschenlampe unter ein dünnes Tuch und schau, wie das Licht hindurchschimmert.'
      ],
      bild: 'Drei leuchtende Laternen aus Holz zwischen verschneiten Tannen, dazwischen ein Kind mit blauer Mütze.' }
  );

  /* ---- Die Kerzenzieherei: Rezepte und Wörter suchen ---- */
  put('rezept', 'wk_wi10a', [
    { title: 'Eine Kerze', text: 'Wir brauchen Wachs und einen Docht.',
      things: [M('wachs', '🟨', 'Wachs'), M('docht', '🧵', 'Docht'), M('apfel', '🍎', 'Apfel'), M('schnee', '❄️', 'Schnee'), M('ball', '⚽', 'Ball')],
      need: ['wachs', 'docht'] },
    { title: 'Honigbrot', text: 'Wir brauchen Brot und Honig.',
      things: [M('brot', '🍞', 'Brot'), M('honig', '🍯', 'Honig'), M('fisch', '🐟', 'Fisch'), M('salz', '🧂', 'Salz'), M('eis', '🧊', 'Eis')],
      need: ['brot', 'honig'] },
    { title: 'Warme Milch', text: 'Wir brauchen Milch und Honig.',
      things: [M('milch', '🥛', 'Milch'), M('honig', '🍯', 'Honig'), M('kaese', '🧀', 'Käse'), M('ei', '🥚', 'Ei'), M('nuss', '🌰', 'Nuss')],
      need: ['milch', 'honig'] },
    { title: 'Ein Licht', text: 'Wir brauchen eine Kerze und eine Laterne.',
      things: [M('kerze', '🕯️', 'Kerze'), M('laterne', '🏮', 'Laterne'), M('schal', '🧣', 'Schal'), M('buch', '📖', 'Buch'), M('ball', '⚽', 'Ball')],
      need: ['kerze', 'laterne'] },
    { title: 'Pfannkuchen', text: 'Wir brauchen Mehl, Milch und Eier.',
      things: [M('mehl', '🌾', 'Mehl'), M('milch', '🥛', 'Milch'), M('ei', '🥚', 'Eier'), M('fisch', '🐟', 'Fisch'), M('nuss', '🌰', 'Nüsse')],
      need: ['mehl', 'milch', 'ei'] }
  ], [
    { title: 'Kerzen ziehen', text: 'Zum Kerzenziehen brauchen wir Bienenwachs, Dochte und einen Topf.',
      things: [M('wachs', '🟨', 'Bienenwachs'), M('docht', '🧵', 'Dochte'), M('topf', '🍲', 'Topf'), M('schere', '✂️', 'Schere'), M('mehl', '🌾', 'Mehl'), M('apfel', '🍎', 'Apfel')],
      need: ['wachs', 'docht', 'topf'] },
    { title: 'Lichtmess-Pfannkuchen', text: 'Für die Pfannkuchen brauchen wir Mehl, Eier, Milch und eine Prise Salz.',
      things: [M('mehl', '🌾', 'Mehl'), M('ei', '🥚', 'Eier'), M('milch', '🥛', 'Milch'), M('salz', '🧂', 'Salz'), M('honig', '🍯', 'Honig'), M('kaese', '🧀', 'Käse')],
      need: ['mehl', 'ei', 'milch', 'salz'] },
    { title: 'Honigtee', text: 'Wir kochen Wasser, geben Tee hinein und rühren einen Löffel Honig um.',
      things: [M('wasser', '💧', 'Wasser'), M('tee', '🍵', 'Tee'), M('honig', '🍯', 'Honig'), M('milch', '🥛', 'Milch'), M('salz', '🧂', 'Salz'), M('apfel', '🍎', 'Apfel')],
      need: ['wasser', 'tee', 'honig'] },
    { title: 'Eine bunte Kerze', text: 'Wir brauchen eine Kerze, bunte Wachsplatten und ein kleines Messer.',
      things: [M('kerze', '🕯️', 'Kerze'), M('platten', '🟥', 'Wachsplatten'), M('messer', '🔪', 'Messer'), M('pinsel', '🖌️', 'Pinsel'), M('hammer', '🔨', 'Hammer'), M('nuss', '🌰', 'Nüsse')],
      need: ['kerze', 'platten', 'messer'] },
    { title: 'Honigbrötchen', text: 'Für die Brötchen brauchen wir Mehl, Milch, Butter und Honig.',
      things: [M('mehl', '🌾', 'Mehl'), M('milch', '🥛', 'Milch'), M('butter', '🧈', 'Butter'), M('honig', '🍯', 'Honig'), M('kaese', '🧀', 'Käse'), M('fisch', '🐟', 'Fisch')],
      need: ['mehl', 'milch', 'butter', 'honig'] }
  ], [
    { title: 'Gezogene Kerzen', text: 'Zuerst schmelzen wir das Bienenwachs im Topf. Dann tauchen wir den Docht immer wieder hinein. Zwischendurch kühlen wir die Kerze in kaltem Wasser ab.',
      things: [M('wachs', '🟨', 'Bienenwachs'), M('topf', '🍲', 'Topf'), M('docht', '🧵', 'Docht'), M('wasser', '💧', 'Wasser'), M('mehl', '🌾', 'Mehl'), M('honig', '🍯', 'Honig')],
      need: ['wachs', 'topf', 'docht', 'wasser'] },
    { title: 'Lichtmessgebäck', text: 'Für das Gebäck brauchen wir Mehl, Butter und Honig. Eier nehmen wir heute nicht. Zum Schluss streuen wir gehackte Nüsse darüber.',
      things: [M('mehl', '🌾', 'Mehl'), M('butter', '🧈', 'Butter'), M('honig', '🍯', 'Honig'), M('ei', '🥚', 'Eier'), M('nuss', '🌰', 'Nüsse'), M('milch', '🥛', 'Milch')],
      need: ['mehl', 'butter', 'honig', 'nuss'] },
    { title: 'Honigmilch am Abend', text: 'Wir wärmen die Milch langsam im Topf. In die Tasse kommt ein Löffel Honig. Zucker brauchen wir dann nicht mehr.',
      things: [M('milch', '🥛', 'Milch'), M('topf', '🍲', 'Topf'), M('honig', '🍯', 'Honig'), M('tasse', '☕', 'Tasse'), M('zucker', '🍬', 'Zucker'), M('salz', '🧂', 'Salz')],
      need: ['milch', 'topf', 'honig', 'tasse'] },
    { title: 'Ein Windlicht', text: 'Wir bekleben ein leeres Glas mit buntem Papier. Hinein stellen wir ein Teelicht. Eine Schere hilft beim Ausschneiden.',
      things: [M('glas', '🥛', 'Glas'), M('papier', '📄', 'Papier'), M('teelicht', '🕯️', 'Teelicht'), M('schere', '✂️', 'Schere'), M('hammer', '🔨', 'Hammer'), M('ball', '⚽', 'Ball')],
      need: ['glas', 'papier', 'teelicht', 'schere'] },
    { title: 'Apfelpfannkuchen', text: 'Für den Teig verrühren wir Mehl, Eier und Milch. In die Pfanne kommen dünne Apfelscheiben. Honig brauchen wir heute nicht, denn die Äpfel sind süß genug.',
      things: [M('mehl', '🌾', 'Mehl'), M('ei', '🥚', 'Eier'), M('milch', '🥛', 'Milch'), M('apfel', '🍎', 'Äpfel'), M('honig', '🍯', 'Honig'), M('kaese', '🧀', 'Käse')],
      need: ['mehl', 'ei', 'milch', 'apfel'] }
  ]);
  put('wortsuche', 'wk_wi10a', [
    { words: ['WACHS', 'DOCHT'], e: ['🟨', '🧵'] },
    { words: ['KERZE', 'LICHT'], e: ['🕯️', '💡'] },
    { words: ['TOPF', 'HONIG'], e: ['🍲', '🍯'] },
    { words: ['BIENE', 'GLUT'], e: ['🐝', '🔥'] },
    { words: ['FEUER', 'MOND'], e: ['🔥', '🌙'] }
  ], [
    { words: ['KERZE', 'WACHS', 'LICHT'], e: ['🕯️', '🟨', '💡'] },
    { words: ['KESSEL', 'DOCHT', 'FEUER'], size: 6, e: ['🍲', '🧵', '🔥'] },
    { words: ['BIENE', 'HONIG', 'KORB'], e: ['🐝', '🍯', '🧺'] },
    { words: ['FLAMME', 'STERN', 'GLAS'], size: 6, e: ['🔥', '⭐', '🥛'] },
    { words: ['TAG', 'NACHT', 'SONNE'], e: ['🌞', '🌙', '☀️'] }
  ], [
    { words: ['WACHS', 'DOCHT', 'KERZE', 'TOPF'], size: 6, e: ['🟨', '🧵', '🕯️', '🍲'] },
    { words: ['BIENEN', 'WABE', 'HONIG'], size: 6 },
    { words: ['FLAMME', 'DUFT', 'GLUT', 'RAUCH'], size: 6 },
    { words: ['KESSEL', 'KERZEN', 'HITZE'], size: 6, e: ['🍲', '🕯️', '🔥'] },
    { words: ['MORGEN', 'ABEND', 'HELL', 'TAG'], size: 6 }
  ]);

  /* ---- Der Bienenkorb: Stimmt das? und Paare ---- */
  put('rf', 'wk_wi10b', [
    { s: 'Bienen machen Honig.', r: true },
    { s: 'Eine Biene hat vier Beine.', r: false, why: 'Eine Biene hat sechs Beine.' },
    { s: 'Bienen können fliegen.', r: true },
    { s: 'Honig ist sauer.', r: false, why: 'Honig schmeckt süß.' },
    { s: 'Der Bienenkorb ist aus Stroh.', r: true }
  ], [
    { s: 'Im Winter schlafen die Bienen tief wie der Igel.', r: false, why: 'Bienen halten keinen Winterschlaf. Sie sitzen eng beisammen und zittern sich warm.' },
    { s: 'Aus Bienenwachs kann man Kerzen ziehen.', r: true },
    { s: 'Im Winter sammeln die Bienen viel Nektar.', r: false, why: 'Im Winter blüht fast nichts. Die Bienen leben von ihrem Honigvorrat.' },
    { s: 'Die Bienen bauen ihre Waben aus Wachs.', r: true },
    { s: 'Die Zellen einer Wabe sind kreisrund.', r: false, why: 'Die Zellen einer Wabe haben sechs Ecken.' }
  ], [
    { s: 'An Lichtmess sind die Tage schon deutlich länger als an Weihnachten.', r: true, why: 'Seit der Wintersonnenwende bleibt es jeden Tag ein bisschen länger hell.' },
    { s: 'In der Wintertraube sitzt die Königin ganz außen in der Kälte.', r: false, why: 'Die Königin sitzt in der Mitte, wo es am wärmsten ist.' },
    { s: 'Für eine einzige Kerze braucht man das Wachs von sehr vielen Bienen.', r: true },
    { s: 'An einem milden Tag im Februar fliegen manche Bienen kurz aus dem Korb.', r: true, why: 'Sie machen einen kurzen Reinigungsflug und kehren schnell zurück.' },
    { s: 'Bienenwachs riecht nach Fisch.', r: false, why: 'Bienenwachs duftet süß nach Honig.' },
    { s: 'Nach einer alten Bauernregel stellte man an Lichtmess das Spinnrad zur Seite.', r: true, why: 'Lichtmess, Spinnen vergess! Bald begann wieder die Arbeit draußen.' }
  ]);
  put('paare', 'wk_wi10b', [
    { kind: 'bild', pairs: [['Biene', '🐝'], ['Honig', '🍯'], ['Kerze', '🕯️'], ['Blume', '🌼'], ['Korb', '🧺']] },
    { kind: 'gegenteil', pairs: [['hell', 'dunkel'], ['warm', 'kalt'], ['süß', 'sauer'], ['lang', 'kurz'], ['oben', 'unten']] },
    { kind: 'reim', pairs: [['Biene', 'Schiene'], ['Wachs', 'Dachs'], ['Licht', 'dicht'], ['Stroh', 'froh'], ['Topf', 'Kopf']] },
    { kind: 'bild', pairs: [['Sonne', '☀️'], ['Mond', '🌙'], ['Stern', '⭐'], ['Schnee', '❄️'], ['Feuer', '🔥']] },
    { kind: 'gegenteil', pairs: [['groß', 'klein'], ['dick', 'dünn'], ['voll', 'leer'], ['alt', 'neu'], ['nass', 'trocken']] }
  ], [
    { kind: 'bild', pairs: [['Laterne', '🏮'], ['Kessel', '🍲'], ['Docht', '🧵'], ['Flamme', '🔥'], ['Honigglas', '🍯']] },
    { kind: 'gegenteil', pairs: [['Anfang', 'Ende'], ['fleißig', 'faul'], ['Morgen', 'Abend'], ['süß', 'bitter'], ['kommen', 'gehen']] },
    { kind: 'reim', pairs: [['Bienen', 'dienen'], ['Lichter', 'Dichter'], ['Docht', 'kocht'], ['Wabe', 'Rabe'], ['Stunde', 'Runde']] },
    { kind: 'bild', pairs: [['Eiszapfen', '🧊'], ['Schlitten', '🛷'], ['Handschuh', '🧤'], ['Schneemann', '⛄'], ['Bienenkorb', '🐝']] },
    { kind: 'gegenteil', pairs: [['Tag', 'Nacht'], ['früh', 'spät'], ['hinein', 'heraus'], ['zuerst', 'zuletzt'], ['laut', 'leise']] }
  ], [
    { kind: 'reim', pairs: [['Bienenwachs', 'Flachs'], ['Kerzenlicht', 'Gedicht'], ['Schneeglöckchen', 'Söckchen'], ['Wintertag', 'Glockenschlag']] },
    { kind: 'gegenteil', pairs: [['anzünden', 'löschen'], ['flüssig', 'fest'], ['schmelzen', 'erstarren'], ['Sonnenaufgang', 'Sonnenuntergang'], ['zunehmen', 'abnehmen']] },
    { kind: 'bild', pairs: [['Wachs|ker|ze', '🕯️'], ['Ho|nig|glas', '🍯'], ['Bie|nen|stock', '🐝'], ['Son|nen|blu|me', '🌻'], ['Glüh|bir|ne', '💡']] },
    { kind: 'reim', pairs: [['Februar', 'wunderbar'], ['Kerzenschein', 'Edelstein'], ['Lichterweg', 'Brückensteg'], ['Imkerei', 'Bäckerei']] },
    { kind: 'bild', pairs: [['Mondsichel', '🌙'], ['Sternschnuppe', '🌠'], ['Regenbogen', '🌈'], ['Schneeflocke', '❄️'], ['Sonnenaufgang', '🌅']] }
  ]);

  /* ---- Der Kerzentisch: Malen nach Anweisung und Lückensätze ---- */
  put('malen', 'wk_wi10c', [
    { steps: [{ s: 'Mal die Kerze gelb.', obj: 'kerze', color: 'gelb' }] },
    { steps: [{ s: 'Mal das Herz rot.', obj: 'herz', color: 'rot' }] },
    { steps: [{ s: 'Mal die Sonne orange.', obj: 'sonne', color: 'orange' }] },
    { steps: [{ s: 'Mal die Blume lila.', obj: 'blume', color: 'lila' }] },
    { steps: [{ s: 'Mal das Tuch blau.', obj: 'tuch', color: 'blau' }] }
  ], [
    { steps: [{ s: 'Die neue Kerze ist aus Bienenwachs. Mal sie gelb.', obj: 'kerze', color: 'gelb' }, { s: 'Mal das Herz rot.', obj: 'herz', color: 'rot' }] },
    { steps: [{ s: 'Auf dem Tisch liegt ein Tuch. Mal es blau.', obj: 'tuch', color: 'blau' }, { s: 'Mal die Kerze rosa.', obj: 'kerze', color: 'rosa' }] },
    { steps: [{ s: 'Draußen geht die Sonne unter. Mal sie orange.', obj: 'sonne', color: 'orange' }, { s: 'Mal den Mond gelb.', obj: 'mond', color: 'gelb' }] },
    { steps: [{ s: 'Ein Vogel singt schon vom Frühling. Mal ihn braun.', obj: 'vogel', color: 'braun' }, { s: 'Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }] },
    { steps: [{ s: 'Im Korb liegt ein Apfel. Mal ihn rot.', obj: 'apfel', color: 'rot' }, { s: 'Mal das Ei braun.', obj: 'ei', color: 'braun' }] }
  ], [
    { steps: [{ s: 'An Lichtmess steht eine neue Kerze auf dem Tisch. Sie ist golden wie Honig. Mal sie gelb.', obj: 'kerze', color: 'gelb' }, { s: 'Das Tuch darunter hat die Farbe von Veilchen. Mal es lila.', obj: 'tuch', color: 'lila' }, { s: 'Mal zuletzt das Herz rosa.', obj: 'herz', color: 'rosa' }] },
    { steps: [{ s: 'Das Rotkehlchen am Fenster hat eine orange Brust. Mal den Vogel orange.', obj: 'vogel', color: 'orange' }, { s: 'Hinter ihm geht die Sonne unter. Mal sie rot.', obj: 'sonne', color: 'rot' }] },
    { steps: [{ s: 'Die Imkerin hat eine Kerze mit einem Stern verziert. Mal den Stern gelb.', obj: 'stern', color: 'gelb' }, { s: 'Die Kerze selbst ist aus rotem Wachs. Mal sie an.', obj: 'kerze', color: 'rot' }] },
    { steps: [{ s: 'Am Abend wird der Himmel dunkel. Über dem Haus steht der Mond. Mal ihn gelb.', obj: 'mond', color: 'gelb' }, { s: 'Das Haus ist aus Holz gebaut. Mal es braun.', obj: 'haus', color: 'braun' }] },
    { steps: [{ s: 'Ein Krokus schaut aus dem Schnee. Mal die Blume lila.', obj: 'blume', color: 'lila' }, { s: 'Mal das Blatt daneben grün.', obj: 'blatt', color: 'gruen' }, { s: 'Ein Zitronenfalter flattert vorbei. Mal den Schmetterling gelb.', obj: 'schmetterling', color: 'gelb' }] }
  ]);
  put('luecke', 'wk_wi10c', [
    { s: 'Die Kerze ist _.', ok: 'hell', no: ['Fell', 'Held'] },
    { s: 'Das Wachs ist _.', ok: 'gelb', no: ['Geld', 'Feld'] },
    { s: 'Am Docht ist eine _.', ok: 'Flamme', no: ['Flasche', 'Pflaume'] },
    { s: 'Die Biene macht _.', ok: 'Honig', no: ['König', 'Hose'] },
    { s: 'Im Topf ist heißes _.', ok: 'Wachs', no: ['Dachs', 'Lachs'] }
  ], [
    { s: 'An Lichtmess werden die Tage schon _.', ok: 'länger', no: ['Länder', 'Fänger'] },
    { s: 'Wir tauchen den Docht immer wieder ins _.', ok: 'Wachs', no: ['Dach', 'Wachtel'] },
    { s: 'Mit jeder Schicht wird die Kerze _.', ok: 'dicker', no: ['Ritter', 'Decke'] },
    { s: 'Die neuen Kerzen duften nach _.', ok: 'Honig', no: ['Hose', 'Hobel'] },
    { s: 'Auf dem langen Tisch brennen viele _.', ok: 'Kerzen', no: ['Kerne', 'Ketten'] }
  ], [
    { s: 'Früher brachten die Menschen an Lichtmess ihre Kerzen in die Kirche. Dort wurden sie _.', ok: 'gesegnet', no: ['gesegelt', 'gesungen'] },
    { s: 'Zwischen zwei Tauchgängen muss das Wachs am Docht kurz _.', ok: 'abkühlen', no: ['abholen', 'abbiegen'] },
    { s: 'Eine alte Bauernregel sagt: An Lichtmess kann man bei Tageslicht zu Abend _.', ok: 'essen', no: ['messen', 'Esel'] },
    { s: 'Die Imkerin schmilzt alte Waben. Aus dem sauberen Wachs werden neue _.', ok: 'Kerzen', no: ['Kressen', 'Ketten'] },
    { s: 'Der Docht saugt das flüssige Wachs nach oben, und die Flamme _ ruhig.', ok: 'brennt', no: ['bremst', 'brummt'] }
  ]);

  /* ---- Der Lichterweg: Wege und Verse ---- */
  put('weg', 'wk_wi10d', [
    { text: 'Geh zur Laterne. Dann geh zur Tanne.',
      marks: [M('laterne', '🏮', 'Laterne'), M('tanne', '🌲', 'Tanne'), M('haus', '🏠', 'Haus'), M('bank', '🪑', 'Bank')], order: ['laterne', 'tanne'] },
    { text: 'Geh zu den Bienen. Dann geh zum Tisch.',
      marks: [M('bienen', '🐝', 'Bienen'), M('tisch', '🕯️', 'Tisch'), M('kessel', '🍲', 'Kessel'), M('tanne', '🌲', 'Tanne')], order: ['bienen', 'tisch'] },
    { text: 'Lauf zum Baum. Dann lauf zum Haus.',
      marks: [M('baum', '🌳', 'Baum'), M('haus', '🏠', 'Haus'), M('brunnen', '⛲', 'Brunnen'), M('schneemann', '⛄', 'Schneemann')], order: ['baum', 'haus'] },
    { text: 'Geh zum Schneemann und dann zur Laterne.',
      marks: [M('schneemann', '⛄', 'Schneemann'), M('laterne', '🏮', 'Laterne'), M('tanne', '🌲', 'Tanne'), M('bank', '🪑', 'Bank')], order: ['schneemann', 'laterne'] },
    { text: 'Geh zur Bank. Dann geh zur Kerze.',
      marks: [M('kerze', '🕯️', 'Kerze'), M('bank', '🪑', 'Bank'), M('haus', '🏠', 'Haus'), M('tanne', '🌲', 'Tanne')], order: ['bank', 'kerze'] }
  ], [
    { text: 'Geh erst zum Kessel, dann zu den Bienen und zuletzt zum Tisch.',
      marks: [M('kessel', '🍲', 'Kessel'), M('bienen', '🐝', 'Bienen'), M('tisch', '🕯️', 'Tisch'), M('tanne', '🌲', 'Tanne'), M('laterne', '🏮', 'Laterne')], order: ['kessel', 'bienen', 'tisch'] },
    { text: 'Lauf zuerst zur großen Tanne. Danach gehst du zur Laterne und zur Brücke.',
      marks: [M('tanne', '🌲', 'Tanne'), M('laterne', '🏮', 'Laterne'), M('bruecke', '🌉', 'Brücke'), M('haus', '🏠', 'Haus'), M('bank', '🪑', 'Bank')], order: ['tanne', 'laterne', 'bruecke'] },
    { text: 'Hol eine Kerze vom Tisch. Trag sie zur Laterne. Dann geh nach Hause.',
      marks: [M('tisch', '🕯️', 'Tisch'), M('laterne', '🏮', 'Laterne'), M('haus', '🏠', 'Haus'), M('tanne', '🌲', 'Tanne'), M('bienen', '🐝', 'Bienen')], order: ['tisch', 'laterne', 'haus'] },
    { text: 'Geh zuerst zum Schneemann, dann zur Bank und dann zum Brunnen.',
      marks: [M('schneemann', '⛄', 'Schneemann'), M('bank', '🪑', 'Bank'), M('brunnen', '⛲', 'Brunnen'), M('tanne', '🌲', 'Tanne'), M('haus', '🏠', 'Haus')], order: ['schneemann', 'bank', 'brunnen'] },
    { text: 'Bring das Wachs von den Bienen zum Kessel. Danach gehst du zur Laterne.',
      marks: [M('bienen', '🐝', 'Bienen'), M('kessel', '🍲', 'Kessel'), M('laterne', '🏮', 'Laterne'), M('tisch', '🕯️', 'Tisch'), M('tanne', '🌲', 'Tanne')], order: ['bienen', 'kessel', 'laterne'] }
  ], [
    { text: 'Bevor du zum Kerzentisch gehst, hol am Kessel eine neue Kerze. Zuletzt trägst du sie zur Laterne am Waldrand.',
      marks: [M('tisch', '🕯️', 'Kerzentisch'), M('kessel', '🍲', 'Kessel'), M('laterne', '🏮', 'Laterne'), M('bienen', '🐝', 'Bienen'), M('tanne', '🌲', 'Tanne'), M('haus', '🏠', 'Haus')], order: ['kessel', 'tisch', 'laterne'] },
    { text: 'Der Lichterweg beginnt an der Brücke. Von dort führt er zur großen Tanne und weiter bis zur Bank. Zum Brunnen führt er nicht.',
      marks: [M('bruecke', '🌉', 'Brücke'), M('tanne', '🌲', 'Tanne'), M('bank', '🪑', 'Bank'), M('brunnen', '⛲', 'Brunnen'), M('haus', '🏠', 'Haus'), M('schneemann', '⛄', 'Schneemann')], order: ['bruecke', 'tanne', 'bank'] },
    { text: 'Die Imkerin wartet am Haus. Geh zu ihr, aber schau vorher bei den Bienen nach. Danach geht ihr zusammen zum Kerzentisch.',
      marks: [M('bienen', '🐝', 'Bienen'), M('haus', '🏠', 'Haus'), M('tisch', '🕯️', 'Kerzentisch'), M('kessel', '🍲', 'Kessel'), M('laterne', '🏮', 'Laterne'), M('tanne', '🌲', 'Tanne')], order: ['bienen', 'haus', 'tisch'] },
    { text: 'Zünde zuerst die Laterne an der Tanne an. Dann zündest du die an der Brücke an und zuletzt die am Haus.',
      marks: [M('tanne', '🌲', 'Tanne'), M('bruecke', '🌉', 'Brücke'), M('haus', '🏠', 'Haus'), M('bank', '🪑', 'Bank'), M('brunnen', '⛲', 'Brunnen'), M('schneemann', '⛄', 'Schneemann')], order: ['tanne', 'bruecke', 'haus'] },
    { text: 'Erst holst du am Brunnen Wasser. Dann bringst du es zum Kessel. Danach gehst du zum Kerzentisch und zuletzt nach Hause.',
      marks: [M('brunnen', '⛲', 'Brunnen'), M('kessel', '🍲', 'Kessel'), M('tisch', '🕯️', 'Kerzentisch'), M('haus', '🏠', 'Haus'), M('bienen', '🐝', 'Bienen'), M('laterne', '🏮', 'Laterne')], order: ['brunnen', 'kessel', 'tisch', 'haus'] }
  ]);
  put('vers', 'wk_wi10d', [
    { lines: ['Ich trag mein Licht,', 'ich fürcht mich _.'], ok: 'nicht', no: ['kaum', 'sehr'] },
    { lines: ['Das Licht ist an,', 'ich geh _.'], ok: 'voran', no: ['weiter', 'los'] },
    { lines: ['Das Wachs ist warm,', 'ich halt es im _.'], ok: 'Arm', no: ['Hut', 'Korb'] },
    { lines: ['Am Weg ein Licht,', 'der Wald ist _.'], ok: 'dicht', no: ['groß', 'still'] },
    { lines: ['Die Biene summt,', 'der Bär, der _.'], ok: 'brummt', no: ['schläft', 'tanzt'] }
  ], [
    { lines: ['Zu Lichtmess wird der Tag schon lang,', 'die Meise singt mit hellem _.'], ok: 'Klang', no: ['Ton', 'Lied'] },
    { lines: ['Wir tauchen still den Docht ins Wachs,', 'die Kerze wird so gelb wie _.'], ok: 'Flachs', no: ['Gold', 'Honig'] },
    { lines: ['Laterne, Laterne, du leuchtest so fein,', 'du zeigst mir den Weg in den Wald _.'], ok: 'hinein', no: ['hinaus', 'zurück'] },
    { lines: ['Die Bienen sitzen dicht an dicht,', 'die Kälte draußen stört sie _.'], ok: 'nicht', no: ['sehr', 'kaum'] },
    { lines: ['Ein Licht am Weg, ein Licht am Tor,', 'ein Licht schaut aus dem Fenster _.'], ok: 'vor', no: ['raus', 'heraus'] }
  ], [
    { lines: ['Wir gehen still den Lichterweg,', 'vorbei am Bach und übern Steg.', 'Die Tannen stehen stumm und weit,', 'die Lichter geben uns _.'], ok: 'Geleit', no: ['Mut', 'Ruh'] },
    { lines: ['Die Imkerin rührt das Wachs im Topf,', 'die Mütze rot auf ihrem Kopf.', 'Sie taucht den Docht hinein, hinaus,', 'so wird ein Licht für jedes _.'], ok: 'Haus', no: ['Kind', 'Fenster'] },
    { lines: ['Der Winter hält noch Feld und Wald,', 'die Nächte sind noch lang und kalt.', 'Doch jeden Morgen, hör nur, schon', 'singt früher eine Amsel ihren _.'], ok: 'Ton', no: ['Klang', 'Gesang'] },
    { lines: ['Die Kerzen stehn am langen Tisch,', 'sie duften süß und honigfrisch.', 'Wir zünden eine nach der andern an,', 'bis jeder sie gut sehen _.'], ok: 'kann', no: ['mag', 'will'] },
    { lines: ['Ganz vorne geht ein Kind mit Licht,', 'es eilt nicht und es stolpert nicht.', 'Es trägt die Flamme durch den Schnee', 'bis hin zum stillen, dunklen _.'], ok: 'See', no: ['Wald', 'Haus'] }
  ]);

  C.story.push(
    { id: 'wk_wi10k1', sheet: 'wk_wi10', title: 'Kerzen ziehen', need: 0,
      text: 'Am Morgen von Lichtmess duftet es im ganzen Dorf nach Honig. Die Imkerin hat ihren großen Kessel aufgestellt. Darin schmilzt das goldene Bienenwachs vom Sommer. {name} bekommt einen langen Docht. „Eintauchen, herausziehen, abkühlen lassen“, sagt die Imkerin. „Und dann wieder von vorn.“ Schicht um Schicht wird die Kerze dicker, so wie ein Baum mit seinen Ringen. Am Mittag hängt {name} eine richtige kleine Kerze an das Gestell.' },
    { id: 'wk_wi10k2', sheet: 'wk_wi10', title: 'Das neue Licht', need: 4,
      text: 'Als es dämmert, stehen alle neuen Kerzen auf dem langen Tisch. Die Großmutter zündet die erste an und dann eine nach der anderen. {name} nimmt die alte Laterne und setzt die eigene Kerze hinein. Die Flamme ist ruhig und hell und duftet nach Sommer. Am Waldrand leuchten schon die Laternen auf dem Lichterweg. „Merkst du es?“, fragt die Großmutter. „Es ist schon eine ganze Stunde länger hell als an Weihnachten.“ {name} lächelt und trägt das neue Licht hinaus in den blauen Abend.' }
  );
})(window.L = window.L || {});
