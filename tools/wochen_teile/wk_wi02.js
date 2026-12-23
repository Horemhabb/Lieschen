/* Lieschen – Wochenkreis Winter, Woche 2 (8.–14.12.): Lucia und die Backstube (Plätzchen).
 * Orte (Bilder: tools/blender/orte_vorschlag.md): a Die Backstube, b Der Plätzchentisch, c Lucia,
 * d Die Mühle im Schnee. Roter Faden: {name} trägt die kleine Laterne vom Nikolaus beim Luciazug mit.
 * Aufgaben-ids: <ortid>_<form><nr>, fortlaufend je Ort und Form – neue Aufgaben nur hinten anhängen.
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
  function T(t, e) { return { t: t, e: e }; }
  function M(id, e, label) { return { id: id, e: e, label: label }; }
  // Sortier-Wörter: S(0, 'Mehl', 'Zucker') → [{ w: 'Mehl', c: 0 }, { w: 'Zucker', c: 0 }]
  function S(c) { return [].slice.call(arguments, 1).map(function (w) { return { w: w, c: c }; }); }

  C.sheets.push({ id: 'wk_wi02', name: 'Lucia und die Backstube', book: 'Winter', season: 'winter', week: 2, color: '#c08a4a' });
  C.wochen.wk_wi02 = {
    thema: 'Lucia und die Backstube',
    gruss: 'Diese Woche duftet es nach Plätzchen. In der Backstube glüht der Ofen, und am Luciatag kommt ein Mädchen mit einem Lichterkranz.',
    vorschau: 'Bald wird gebacken. Dann kommt Lucia mit ihrem Lichterkranz.',
    spruch: ['Aus Korn wird Mehl, aus Mehl wird Brot,', 'der Ofen glüht so warm und rot.', 'Lucia bringt im Haar das Licht,', 'die dunkle Zeit, sie schreckt uns nicht.'],
    fund: { e: '🍪', t: 'Zimtstern' },
    szene: 'Abend im Schnee: vorn die Backstube mit rundem Lehmofen, in dem ein Feuer glüht, Brötchen, Mehlsack und Bäckerin, dahinter der Plätzchentisch mit rotem Tuch, zwei Tellern Plätzchen, Kerzen und zwei Kindern, in der Mitte Lucia mit dem Lichterkranz auf dem Kopf, Kinder und ein Sternträger mit Krone, oben die Windmühle im Schnee mit Esel, Mehlsäcken und Schlitten. Abendhimmel mit Mondsichel und Sternen.'
  };

  C.places.push(
    { id: 'wk_wi02a', sheet: 'wk_wi02', name: 'Die Backstube', acc: 'die Backstube', to: 'zur Backstube', dat: 'der Backstube',
      unlock: 0, color: '#b8763c', mix: { rezept: 3, kompo: 3 },
      intro: 'Vor dem kleinen Haus steht ein runder Ofen aus Lehm. Drinnen glüht das Feuer, und davor liegen frische Brötchen. Die Bäckerin klopft sich das Mehl von der Schürze.',
      outdoor: [
        'Riech draußen an der kalten Luft. Riechst du irgendwo Rauch oder etwas Gebackenes?',
        'Such feuchte Erde oder ein Stück Lehm und knete es zwischen den Fingern.',
        'Schau, ob du einen Schornstein siehst, aus dem Rauch aufsteigt.',
        'Sammle trockene Zweige, mit denen man einen Ofen anheizen könnte.'
      ],
      hands: [
        'Knete einen Teig aus Mehl, Wasser und einer Prise Salz und forme kleine Brötchen.',
        'Back mit einem Erwachsenen Plätzchen und stich Sterne und Herzen aus.',
        'Form aus Knete oder Ton einen kleinen runden Ofen.'
      ],
      bild: 'Ein kleines Haus mit einem runden Lehmofen, in dem ein Feuer glüht, davor Brötchen, ein Mehlsack und die Bäckerin.' },
    { id: 'wk_wi02b', sheet: 'wk_wi02', name: 'Der Plätzchentisch', acc: 'den Plätzchentisch', to: 'zum Plätzchentisch', dat: 'dem Plätzchentisch',
      unlock: 1, color: '#a6503c', mix: { sortier: 3, paare: 3 },
      intro: 'Auf dem Tisch mit dem roten Tuch stehen zwei Teller voller Plätzchen. Auf dem einen liegen Sterne im Kreis, auf dem anderen Herzen und Monde. Zwei Kinder dürfen kosten, und die Kerzen brennen dazu.',
      outdoor: [
        'Such draußen Dinge, die wie Plätzchen aussehen: runde Steine, Blätter wie Herzen oder Sterne aus Eis.',
        'Streu den Vögeln ein paar Körner und Haferflocken und schau, wer zuerst kommt.',
        'Bring einem Nachbarn ein paar Plätzchen auf einem Teller.',
        'Schau, ob am Fenster Eisblumen wachsen. Welche Formen siehst du darin?'
      ],
      hands: [
        'Leg Plätzchen in Reihen: Sterne, Herzen und Monde. Von welcher Form gibt es die meisten?',
        'Deck den Tisch für eine Adventsstunde mit Tuch, Tellern und einer Kerze.',
        'Mal einen großen Teller voller Plätzchen in allen Formen.'
      ],
      bild: 'Ein Tisch mit rotem Tuch, darauf zwei Teller mit Plätzchen, daneben zwei Kinder aus Holz und zwei brennende Kerzen.' },
    { id: 'wk_wi02c', sheet: 'wk_wi02', name: 'Lucia', acc: 'Lucia', to: 'zu Lucia', dat: 'Lucia',
      unlock: 3, color: '#d2a64a', mix: { puzzle: 4, minibuch: 2 },
      intro: 'Lucia trägt ein helles Kleid und auf dem Kopf einen grünen Kranz mit fünf Kerzen. Die Kinder gehen mit ihr. Ein Sternträger mit goldener Krone hält den Stern hoch, und auf einem Teller liegen Luciabrötchen.',
      outdoor: [
        'Geh am frühen Morgen hinaus, wenn es noch dunkel ist. Wo siehst du schon ein Licht?',
        'Trag eine Laterne durch den Garten und schau, wie weit ihr Licht reicht.',
        'Such am Himmel einen Stern, der besonders hell leuchtet.',
        'Weck jemanden aus deiner Familie mit einem leisen Lied und einem kleinen Frühstück.'
      ],
      hands: [
        'Flicht aus grünen Zweigen oder Papierstreifen einen Kranz für deinen Kopf.',
        'Back mit einem Erwachsenen Luciabrötchen in Form eines S.',
        'Mal Lucia mit ihrem Lichterkranz und den Kindern hinter ihr.'
      ],
      bild: 'Lucia im hellen Kleid mit einem Kranz aus fünf brennenden Kerzen auf dem Kopf, daneben zwei Kinder, ein Sternträger mit Krone und Sternstab und ein Teller mit Luciabrötchen.' },
    { id: 'wk_wi02d', sheet: 'wk_wi02', name: 'Die Mühle im Schnee', acc: 'die Mühle im Schnee', to: 'zur Mühle im Schnee', dat: 'der Mühle im Schnee',
      unlock: 5, color: '#9a8a6a', mix: { anlaut: 4, fehler: 3 },
      intro: 'Oben auf dem Hügel steht die Windmühle. Ihre Flügel drehen sich langsam im Winterwind. Davor stehen zwei Mehlsäcke, und der Esel wartet beim Schlitten.',
      outdoor: [
        'Stell dich draußen in den Wind. Aus welcher Richtung weht er heute?',
        'Halt ein Band oder ein Tuch in den Wind und schau, wie es flattert.',
        'Zieh einen Schlitten oder eine Kiste einen Hügel hinauf. Ist das schwer?',
        'Such Körner oder Samen, zum Beispiel unter dem Futterhaus oder an trockenen Gräsern.'
      ],
      hands: [
        'Bastle mit einem Erwachsenen ein Windrad aus Papier.',
        'Zerreib ein paar Körner zwischen zwei Steinen. Wird schon Mehl daraus?',
        'Füll ein Säckchen mit Sand oder Reis und trag es wie ein Müller auf der Schulter.'
      ],
      bild: 'Eine Windmühle mit Schnee auf dem Dach, davor zwei Mehlsäcke, ein Esel und ein Schlitten.' }
  );

  /* ---- Die Backstube: Rezepte und zusammengesetzte Wörter ---- */
  put('rezept', 'wk_wi02a', [
    { title: 'Plätzchenteig', text: 'Wir brauchen Mehl, Butter und Zucker.',
      things: [M('mehl', '🌾', 'Mehl'), M('fisch', '🐟', 'Fisch'), M('butter', '🧈', 'Butter'), M('zucker', '🍬', 'Zucker'), M('zwiebel', '🧅', 'Zwiebel')],
      need: ['mehl', 'butter', 'zucker'] },
    { title: 'Brot', text: 'Wir brauchen Mehl, Wasser und Salz.',
      things: [M('apfel', '🍎', 'Apfel'), M('mehl', '🌾', 'Mehl'), M('wasser', '💧', 'Wasser'), M('kaese', '🧀', 'Käse'), M('salz', '🧂', 'Salz')],
      need: ['mehl', 'wasser', 'salz'] },
    { title: 'Milchbrötchen', text: 'Wir brauchen Mehl, Milch und ein Ei.',
      things: [M('mehl', '🌾', 'Mehl'), M('milch', '🥛', 'Milch'), M('nuss', '🌰', 'Nuss'), M('ei', '🥚', 'Ei'), M('moehre', '🥕', 'Möhre')],
      need: ['mehl', 'milch', 'ei'] },
    { title: 'Kakao', text: 'Wir brauchen Milch und Kakao.',
      things: [M('salz', '🧂', 'Salz'), M('milch', '🥛', 'Milch'), M('brot', '🍞', 'Brot'), M('kakao', '🍫', 'Kakao'), M('ei', '🥚', 'Ei')],
      need: ['milch', 'kakao'] },
    { title: 'Nussplätzchen', text: 'Wir brauchen Nüsse, Mehl und Honig.',
      things: [M('nuss', '🌰', 'Nüsse'), M('zwiebel', '🧅', 'Zwiebel'), M('mehl', '🌾', 'Mehl'), M('fisch', '🐟', 'Fisch'), M('honig', '🍯', 'Honig')],
      need: ['nuss', 'mehl', 'honig'] }
  ], [
    { title: 'Lebkuchen', text: 'Für Lebkuchen brauchen wir Honig, Mehl, Nüsse und ein Ei.',
      things: [M('honig', '🍯', 'Honig'), M('kartoffel', '🥔', 'Kartoffeln'), M('mehl', '🌾', 'Mehl'), M('nuss', '🌰', 'Nüsse'), M('kaese', '🧀', 'Käse'), M('ei', '🥚', 'Ei')],
      need: ['honig', 'mehl', 'nuss', 'ei'] },
    { title: 'Luciabrötchen', text: 'Für die Luciabrötchen brauchen wir Mehl, Milch, Butter und Rosinen.',
      things: [M('zwiebel', '🧅', 'Zwiebel'), M('mehl', '🌾', 'Mehl'), M('milch', '🥛', 'Milch'), M('butter', '🧈', 'Butter'), M('rosinen', '🍇', 'Rosinen'), M('kaese', '🧀', 'Käse')],
      need: ['mehl', 'milch', 'butter', 'rosinen'] },
    { title: 'Brezeln', text: 'Für Brezeln brauchen wir Mehl, Wasser, Salz und ein Stück Butter.',
      things: [M('mehl', '🌾', 'Mehl'), M('honig', '🍯', 'Honig'), M('wasser', '💧', 'Wasser'), M('salz', '🧂', 'Salz'), M('apfel', '🍎', 'Apfel'), M('butter', '🧈', 'Butter')],
      need: ['mehl', 'wasser', 'salz', 'butter'] },
    { title: 'Apfelkuchen', text: 'Für den Kuchen brauchen wir Äpfel, Mehl, Eier und Zucker.',
      things: [M('apfel', '🍎', 'Äpfel'), M('zwiebel', '🧅', 'Zwiebel'), M('mehl', '🌾', 'Mehl'), M('ei', '🥚', 'Eier'), M('kartoffel', '🥔', 'Kartoffeln'), M('zucker', '🍬', 'Zucker')],
      need: ['apfel', 'mehl', 'ei', 'zucker'] }
  ], [
    { title: 'Zimtsterne', text: 'Für Zimtsterne nehmen wir gemahlene Nüsse und Zucker. Dazu kommt das Weiße vom Ei. Mehl brauchen wir für diese Sterne nicht.',
      things: [M('nuss', '🌰', 'Nüsse'), M('mehl', '🌾', 'Mehl'), M('zucker', '🍬', 'Zucker'), M('milch', '🥛', 'Milch'), M('ei', '🥚', 'Ei'), M('butter', '🧈', 'Butter')],
      need: ['nuss', 'zucker', 'ei'] },
    { title: 'Butterplätzchen', text: 'Zuerst verkneten wir Mehl, Butter und Zucker. Dann kommt ein Ei dazu. Nüsse und Rosinen lassen wir heute weg.',
      things: [M('nuss', '🌰', 'Nüsse'), M('mehl', '🌾', 'Mehl'), M('butter', '🧈', 'Butter'), M('rosinen', '🍇', 'Rosinen'), M('zucker', '🍬', 'Zucker'), M('ei', '🥚', 'Ei')],
      need: ['mehl', 'butter', 'zucker', 'ei'] },
    { title: 'Ein Festbrot für den Müller', text: 'Der Müller bekommt ein großes Brot. Die Bäckerin mischt Mehl, Wasser und Salz. Weil es ein Festbrot ist, kommen noch Nüsse hinein.',
      things: [M('mehl', '🌾', 'Mehl'), M('honig', '🍯', 'Honig'), M('wasser', '💧', 'Wasser'), M('apfel', '🍎', 'Apfel'), M('salz', '🧂', 'Salz'), M('nuss', '🌰', 'Nüsse')],
      need: ['mehl', 'wasser', 'salz', 'nuss'] },
    { title: 'Heiße Milch am Abend', text: 'Wir wärmen Milch im Topf. Ein Löffel Honig macht sie süß. Kakao gibt es heute nicht, denn gleich ist Schlafenszeit.',
      things: [M('kakao', '🍫', 'Kakao'), M('milch', '🥛', 'Milch'), M('zucker', '🍬', 'Zucker'), M('honig', '🍯', 'Honig'), M('ei', '🥚', 'Ei')],
      need: ['milch', 'honig'] },
    { title: 'Haferkekse', text: 'Für die Kekse brauchen wir Haferflocken, Butter und Honig. Obendrauf streuen wir Rosinen. Ein Ei brauchen wir nicht.',
      things: [M('hafer', '🥣', 'Haferflocken'), M('ei', '🥚', 'Ei'), M('butter', '🧈', 'Butter'), M('milch', '🥛', 'Milch'), M('honig', '🍯', 'Honig'), M('rosinen', '🍇', 'Rosinen')],
      need: ['hafer', 'butter', 'honig', 'rosinen'] }
  ]);
  put('kompo', 'wk_wi02a', [
    { parts: ['Back', 'ofen'], w: 'Back|o|fen', e: '🔥' },
    { parts: ['Mehl', 'sack'], w: 'Mehl|sack' },
    { parts: ['Brot', 'korb'], w: 'Brot|korb', e: '🧺' },
    { parts: ['Back', 'blech'], w: 'Back|blech' },
    { parts: ['Teig', 'rolle'], w: 'Teig|rol|le' }
  ], [
    { parts: ['Plätzchen', 'dose'], w: 'Plätz|chen|do|se', e: '🍪' },
    { parts: ['Bäcker', 'mütze'], w: 'Bä|cker|müt|ze' },
    { parts: ['Holz', 'löffel'], w: 'Holz|löf|fel', e: '🥄' },
    { parts: ['Lehm', 'ofen'], w: 'Lehm|o|fen', e: '🔥' },
    { parts: ['Butter', 'brezel'], w: 'But|ter|bre|zel', e: '🥨' }
  ], [
    { parts: ['Weihnachts', 'bäckerei'], w: 'Weih|nachts|bä|cke|rei', e: '🍪', decoy: ['Weich'] },
    { parts: ['Back', 'stuben', 'tür'], w: 'Back|stu|ben|tür', decoy: ['Bach'] },
    { parts: ['Lebkuchen', 'herz'], w: 'Leb|ku|chen|herz', e: '❤️', decoy: ['Leber'] },
    { parts: ['Sauer', 'teig', 'brot'], w: 'Sau|er|teig|brot', e: '🍞', decoy: ['Sauber'] },
    { parts: ['Ausstech', 'form'], w: 'Aus|stech|form', e: '⭐', decoy: ['Ausflug'],
      tip: 'Lies jeden Teil für sich: Ausstech und Form. Mit der Ausstechform sticht man Sterne aus dem Teig.' }
  ]);

  /* ---- Der Plätzchentisch: Sortieren und Paare ---- */
  put('sortier', 'wk_wi02b', [
    { cats: [T('Plätzchen', '🍪'), T('Obst', '🍎')], words: S(0, 'Zimtstern', 'Lebkuchen', 'Keks').concat(S(1, 'Apfel', 'Birne', 'Pflaume')) },
    { cats: [T('süß', '🍯'), T('salzig', '🧂')], words: S(0, 'Honig', 'Zucker', 'Plätzchen').concat(S(1, 'Salz', 'Brezel', 'Salzstange')) },
    { cats: [T('zum Essen', '🍞'), T('zum Trinken', '🥛')], words: S(0, 'Brot', 'Kuchen', 'Keks').concat(S(1, 'Milch', 'Tee', 'Saft')) },
    { cats: [T('rund', '⚪'), T('eckig', '⬛')], words: S(0, 'Teller', 'Ball', 'Apfel').concat(S(1, 'Tisch', 'Kiste', 'Buch')) },
    { cats: [T('Tier', '🐾'), T('Pflanze', '🌿')], words: S(0, 'Esel', 'Katze', 'Maus').concat(S(1, 'Tanne', 'Moos', 'Hafer')) }
  ], [
    { cats: [T('Zutat', '🌾'), T('Werkzeug', '🥄')], words: S(0, 'Mehl', 'Zucker', 'Butter', 'Eier').concat(S(1, 'Löffel', 'Schüssel', 'Nudelholz', 'Backblech')) },
    { cats: [T('Weihnachtsgebäck', '🍪'), T('Brot', '🍞')], words: S(0, 'Zimtstern', 'Lebkuchen', 'Spekulatius', 'Vanillekipferl').concat(S(1, 'Roggenbrot', 'Brötchen', 'Vollkornbrot', 'Bauernbrot')) },
    { cats: [T('vom Tier', '🐄'), T('von der Pflanze', '🌱')], words: S(0, 'Milch', 'Butter', 'Eier', 'Honig').concat(S(1, 'Mehl', 'Zucker', 'Nüsse', 'Zimt')) },
    { cats: [T('Winter', '❄️'), T('Sommer', '☀️')], words: S(0, 'Plätzchen', 'Adventskranz', 'Lebkuchen', 'Pudelmütze').concat(S(1, 'Erdbeeren', 'Badehose', 'Sonnenhut', 'Kirschen')) }
  ], [
    { cats: [T('Bäckerin', '🥨'), T('Müller', '🌾'), T('Imker', '🐝')], words: S(0, 'Backofen', 'Teig').concat(S(1, 'Mühlstein', 'Mehlsack'), S(2, 'Bienenkorb', 'Honigwabe')) },
    { cats: [T('aus Korn', '🌾'), T('aus Milch', '🥛'), T('aus Bienenwachs', '🐝')], words: S(0, 'Mehl', 'Brot').concat(S(1, 'Butter', 'Käse'), S(2, 'Kerze', 'Wachsengel')) },
    { cats: [T('schmeckt süß', '🍯'), T('schmeckt sauer', '🍋'), T('schmeckt salzig', '🧂')], words: S(0, 'Honig', 'Zuckerguss').concat(S(1, 'Zitrone', 'Essiggurke'), S(2, 'Salzbrezel', 'Salzstange')) },
    { cats: [T('Tier', '🐾'), T('Werkzeug', '🥄'), T('Zutat', '🌾')], words: S(0, 'Esel', 'Katze').concat(S(1, 'Nudelholz', 'Schneebesen'), S(2, 'Mehl', 'Zimt')) },
    { cats: [T('Herbst', '🍂'), T('Winter', '❄️'), T('Frühling', '🌷')], words: S(0, 'Kastanie', 'Apfelernte').concat(S(1, 'Plätzchen', 'Schlitten'), S(2, 'Krokus', 'Osterei')) }
  ]);
  put('paare', 'wk_wi02b', [
    { kind: 'bild', pairs: [['Keks', '🍪'], ['Brot', '🍞'], ['Milch', '🥛'], ['Ei', '🥚'], ['Kerze', '🕯️']] },
    { kind: 'gegenteil', pairs: [['warm', 'kalt'], ['süß', 'sauer'], ['voll', 'leer'], ['hell', 'dunkel']] },
    { kind: 'reim', pairs: [['Brot', 'rot'], ['Stern', 'fern'], ['Teig', 'Zweig'], ['Licht', 'dicht']] },
    { kind: 'bild', pairs: [['Herz', '❤️'], ['Mond', '🌙'], ['Stern', '⭐'], ['Tanne', '🌲']] }
  ], [
    { kind: 'bild', pairs: [['Brezel', '🥨'], ['Kuchen', '🍰'], ['Honig', '🍯'], ['Butter', '🧈'], ['Löffel', '🥄']] },
    { kind: 'gegenteil', pairs: [['roh', 'gebacken'], ['weich', 'hart'], ['heiß', 'kalt'], ['viel', 'wenig']] },
    { kind: 'reim', pairs: [['Kuchen', 'suchen'], ['Butter', 'Futter'], ['backen', 'packen'], ['Plätzchen', 'Schätzchen']] },
    { kind: 'gegenteil', pairs: [['Tag', 'Nacht'], ['innen', 'außen'], ['oben', 'unten'], ['geben', 'nehmen']] }
  ], [
    { kind: 'bild', pairs: [['Mandarine', '🍊'], ['Rosinen', '🍇'], ['Zitrone', '🍋'], ['Haselnuss', '🌰'], ['Kirsche', '🍒']] },
    { kind: 'reim', pairs: [['Lichterkranz', 'Sternentanz'], ['Mandelkern', 'Abendstern'], ['Plätzchenduft', 'Winterluft'], ['Kerzenschein', 'Engelein']] },
    { kind: 'gegenteil', pairs: [['anzünden', 'auspusten'], ['aufwachen', 'einschlafen'], ['zuschließen', 'aufschließen'], ['süß', 'bitter'], ['frisch', 'altbacken']] },
    { kind: 'bild', pairs: [['Krone', '👑'], ['Laterne', '🏮'], ['Glocke', '🔔'], ['Engel', '👼'], ['Geschenk', '🎁']] }
  ]);

  /* ---- Lucia: Satzpuzzle und kleine Bücher ---- */
  put('puzzle', 'wk_wi02c', [
    { s: 'Lucia trägt ein Licht.', chunks: ['Lucia', 'trägt', 'ein', 'Licht.'] },
    { s: 'Die Kerzen brennen hell.', chunks: ['Die', 'Kerzen', 'brennen', 'hell.'] },
    { s: 'Wir singen ein Lied.', chunks: ['Wir', 'singen', 'ein', 'Lied.'] },
    { s: 'Der Stern ist aus Gold.', chunks: ['Der', 'Stern', 'ist', 'aus Gold.'] },
    { s: 'Das Kleid ist weiß.', chunks: ['Das', 'Kleid', 'ist', 'weiß.'] }
  ], [
    { s: 'Lucia kommt am frühen Morgen.', chunks: ['Lucia', 'kommt', 'am frühen', 'Morgen.'] },
    { s: 'Auf ihrem Kopf trägt sie einen Kranz.', chunks: ['Auf ihrem Kopf', 'trägt', 'sie', 'einen Kranz.'] },
    { s: 'Die Kinder gehen hinter ihr her.', chunks: ['Die Kinder', 'gehen', 'hinter ihr', 'her.'] },
    { s: 'Der Sternträger hält den Stern hoch.', chunks: ['Der Sternträger', 'hält', 'den Stern', 'hoch.'] },
    { s: 'Auf dem Teller liegen Luciabrötchen.', chunks: ['Auf dem Teller', 'liegen', 'Luciabrötchen.'] }
  ], [
    { s: 'Am dreizehnten Dezember feiern die Kinder das Luciafest.', chunks: ['Am dreizehnten Dezember', 'feiern', 'die Kinder', 'das Luciafest.'] },
    { s: 'Der Name Lucia bedeutet die Leuchtende.', chunks: ['Der Name', 'Lucia', 'bedeutet', 'die Leuchtende.'] },
    { s: 'In der dunkelsten Zeit des Jahres bringt Lucia das Licht.', chunks: ['In der dunkelsten Zeit', 'des Jahres', 'bringt Lucia', 'das Licht.'] },
    { s: 'Die Kinder singen ein altes Lied und tragen Kerzen in den Händen.', chunks: ['Die Kinder', 'singen ein altes Lied', 'und tragen Kerzen', 'in den Händen.'] },
    { s: 'Nach dem Umzug gibt es warme Milch und süße Brötchen.', chunks: ['Nach dem Umzug', 'gibt es', 'warme Milch', 'und süße Brötchen.'] }
  ]);
  put('minibuch', 'wk_wi02c', [
    { title: 'Lucia', e: '🕯️', pages: ['Lucia ist da.', 'Sie hat Kerzen auf dem Kopf.', 'Nun ist es hell.'],
      q: { q: 'Wo sind die Kerzen?', opts: ['auf dem Kopf', 'im Korb', 'am Baum'], ok: 0 } },
    { title: 'Der Stern', e: '⭐', pages: ['Ein Kind hat einen Stern.', 'Der Stern ist aus Gold.', 'Das Kind hält ihn hoch.'],
      q: { q: 'Woraus ist der Stern?', opts: ['aus Holz', 'aus Gold', 'aus Eis'], ok: 1 } },
    { title: 'Die Brötchen', e: '🍞', pages: ['Die Brötchen sind warm.', 'Sie sind gelb.', 'Wir essen sie mit Lucia.'],
      q: { q: 'Wie sind die Brötchen?', opts: ['kalt', 'nass', 'warm'], ok: 2 } },
    { title: 'Das Lied', e: '🎵', pages: ['Lucia singt.', 'Die Kinder singen mit.', 'Das Lied ist leise.'],
      q: { q: 'Wer singt mit?', opts: ['die Kinder', 'die Hunde', 'die Vögel'], ok: 0 } }
  ], [
    { title: 'Früh am Morgen', e: '🌅', pages: ['Draußen ist es noch dunkel.', 'Da geht leise die Tür auf.', 'Lucia kommt mit ihrem Lichterkranz herein.', 'Sie bringt warme Milch und Brötchen.'],
      q: { q: 'Was bringt Lucia?', opts: ['Äpfel und Nüsse', 'Milch und Brötchen', 'Tee und Kuchen'], ok: 1 } },
    { title: 'Der Kranz', e: '🕯️', pages: ['Die Großmutter bindet einen Kranz aus grünen Zweigen.', 'Sie steckt fünf Kerzen hinein.', 'Das älteste Mädchen im Dorf trägt den Kranz.', '{name} geht mit einer Laterne hinter ihr.'],
      q: { q: 'Wie viele Kerzen kommen in den Kranz?', opts: ['drei', 'fünf', 'sieben'], ok: 1 } },
    { title: 'Der Sternträger', e: '⭐', pages: ['Hinter Lucia geht ein Junge mit einer goldenen Krone.', 'In der Hand hält er einen langen Stab.', 'Oben am Stab leuchtet ein Stern.', 'Er ist der Sternträger.'],
      q: { q: 'Was trägt der Junge auf dem Kopf?', opts: ['eine Mütze', 'einen Kranz', 'eine goldene Krone'], ok: 2 } },
    { title: 'Die Luciabrötchen', e: '🍞', pages: ['Die Luciabrötchen sehen aus wie ein S.', 'An jedem Ende steckt eine Rosine.', 'Man nennt sie auch Luciakatzen.', 'Sie sind gelb und duften süß.'],
      q: { q: 'Was steckt an jedem Ende?', opts: ['eine Rosine', 'eine Nuss', 'eine Mandel'], ok: 0 } }
  ], [
    { title: 'Die Lichterkönigin', e: '👑',
      pages: ['In Schweden ist der dreizehnte Dezember ein besonderer Tag. Früh am Morgen ziehen Kinder in weißen Kleidern durch die Häuser.', 'Vorn geht Lucia. Auf dem Kopf trägt sie einen grünen Kranz mit Lichtern.', 'Die Kinder singen ein Lied vom Licht, das durch die dunkle Nacht kommt.', 'Wer noch im Bett liegt, wacht davon auf und freut sich.'],
      q: { q: 'Welche Farbe haben die Kleider der Kinder?', opts: ['rot', 'weiß', 'blau'], ok: 1 } },
    { title: 'Das Licht in der Höhle', e: '🕯️',
      pages: ['Vor langer Zeit lebte ein Mädchen, das Lucia hieß. Sie brachte armen Menschen heimlich Essen.', 'Die Menschen wohnten in dunklen Höhlen unter der Erde. Dort gab es kein Licht.', 'Lucia brauchte beide Hände für die Körbe. Darum setzte sie sich einen Kranz mit Kerzen auf den Kopf.', 'So konnte sie im Dunkeln sehen und trotzdem alles tragen.'],
      q: { q: 'Warum trug Lucia die Kerzen auf dem Kopf?', opts: ['Weil es schön aussah.', 'Weil sie beide Hände für die Körbe brauchte.', 'Weil es draußen windig war.'], ok: 1 } },
    { title: 'Die Backstube am Luciatag', e: '🔥',
      pages: ['Schon vor Sonnenaufgang heizt die Bäckerin den Lehmofen ein. Das Feuer knistert, und bald glühen die Steine.', 'Dann formt sie aus dem gelben Teig lauter kleine S. In jede Schlinge drückt sie eine Rosine.', '{name} hilft beim Formen. Manche Brötchen werden ein bisschen schief.', 'Die Bäckerin lacht: Die schiefen schmecken genauso gut.'],
      q: { q: 'Wann heizt die Bäckerin den Ofen ein?', opts: ['am Mittag', 'am Abend', 'vor Sonnenaufgang'], ok: 2 } },
    { title: 'Der Weg zur Mühle', e: '🌾',
      pages: ['Am Abend fährt {name} mit dem Schlitten zur Mühle. Der Esel zieht, und vorn am Schlitten schaukelt die kleine Laterne.', 'Der Müller hat zwei Säcke Mehl für die Bäckerin bereitgestellt.', 'Gemeinsam laden sie die Säcke auf. Der Esel schnaubt, denn die Säcke sind schwer.', 'Auf dem Heimweg leuchten über dem Hügel schon die ersten Sterne.'],
      q: { q: 'Was hat der Müller bereitgestellt?', opts: ['zwei Säcke Mehl', 'einen Korb Äpfel', 'drei Brote'], ok: 0 } }
  ]);

  /* ---- Die Mühle im Schnee: B oder P? und Quatschwörter ---- */
  put('anlaut', 'wk_wi02d', [
    { w: 'Brot', e: '🍞' },
    { w: 'Berg', e: '⛰️' },
    { w: 'Bach', e: '🏞️' },
    { w: 'Pferd', e: '🐎' },
    { w: 'Pilz', e: '🍄' }
  ], [
    { w: 'Bä|cke|rin', e: '👩‍🍳' },
    { w: 'Bröt|chen', e: '🍞' },
    { w: 'Bre|zel', e: '🥨' },
    { w: 'pus|ten', e: '🌬️' },
    { w: 'Pfann|ku|chen', e: '🥞' }
  ], [
    { w: 'Pfef|fer|ku|chen', e: '🍪' },
    { w: 'Back|o|fen', e: '🔥' },
    { w: 'Bau|ern|brot', e: '🍞' },
    { w: 'Pu|der|zu|cker', e: '🍬' },
    { w: 'Pu|del|müt|ze', e: '🧢' }
  ]);
  put('fehler', 'wk_wi02d', [
    { s: 'Die Mühle hat Flügel.', swap: ['Flügel', 'Hügel'], no: ['Igel', 'Kugel'] },
    { s: 'Der Esel zieht den Schlitten.', swap: ['Esel', 'Essig'], no: ['Eimer', 'Nebel'] },
    { s: 'Im Sack ist Mehl.', swap: ['Mehl', 'Meer'], no: ['Bär', 'Tor'] },
    { s: 'Der Wind ist kalt.', swap: ['Wind', 'Rind'], no: ['Kind', 'Wand'] },
    { s: 'Die Mühle steht auf dem Hügel.', swap: ['Hügel', 'Spiegel'], no: ['Flügel', 'Zügel'] }
  ], [
    { s: 'Die Flügel der Mühle drehen sich im Wind.', swap: ['Wind', 'Kind'], no: ['Wand', 'Rind'] },
    { s: 'Aus dem Korn wird feines Mehl.', swap: ['Korn', 'Horn'], no: ['Dorn', 'Zorn'] },
    { s: 'Der Esel trägt zwei schwere Säcke.', swap: ['Säcke', 'Socken'], no: ['Schnecken', 'Becken'] },
    { s: 'Die Bäckerin holt Mehl beim Müller.', swap: ['Müller', 'Mantel'], no: ['Mütze', 'Löffel'] },
    { s: 'Im Winter ist der Bach zugefroren.', swap: ['Bach', 'Buch'], no: ['Bauch', 'Koch'] }
  ], [
    { s: 'Weil kein Wind weht, stehen die Flügel der Mühle heute still.', swap: ['Wind', 'Wurm'], no: ['Wand', 'Wolf'] },
    { s: 'Der Müller schüttet die Körner zwischen die schweren Mühlsteine.', swap: ['Körner', 'Hörner'], no: ['Körbe', 'Kröten'] },
    { s: 'Mit dem Schlitten bringt der Esel das Mehl hinunter ins Dorf.', swap: ['Esel', 'Igel'], no: ['Nebel', 'Eimer'] },
    { s: 'Am Abend klopft der Müller den weißen Staub aus seiner Jacke.', swap: ['Staub', 'Stab'], no: ['Stube', 'Stuhl'] },
    { s: 'Wenn der Sturm zu stark wird, dreht der Müller die Mühle aus dem Wind.', swap: ['Sturm', 'Turm'], no: ['Storch', 'Strumpf'] }
  ]);

  C.story.push(
    { id: 'wk_wi02k1', sheet: 'wk_wi02', title: 'Mehl für die Backstube', need: 0,
      text: 'Diese Woche wird gebacken. Schon früh am Morgen trägt {name} die kleine Laterne zur Backstube. Im Lehmofen knistert das Feuer, und die Bäckerin knetet den Teig. „Gut, dass du da bist“, sagt sie. „Uns fehlt noch Mehl. Fährst du mit dem Esel zur Mühle?“ {name} spannt den Esel vor den Schlitten. Oben auf dem Hügel drehen sich die Flügel der Mühle langsam im Wind. Der Müller winkt schon von weitem.' },
    { id: 'wk_wi02k2', sheet: 'wk_wi02', title: 'Das Licht im Kranz', need: 4,
      text: 'Am Luciatag ist es noch dunkel, als sich die Kinder vor der Backstube treffen. Das älteste Mädchen aus dem Dorf trägt den grünen Kranz mit den fünf Kerzen. Hinter ihr hält ein Junge mit goldener Krone den Stern hoch. {name} geht mit der kleinen Laterne ganz am Schluss. Leise singen sie ihr Lied vom Licht in der dunklen Nacht, und überall gehen die Fenster auf. Danach sitzen alle am Plätzchentisch und essen warme Luciabrötchen. „Dein Licht war das kleinste“, sagt die Bäckerin zu {name}. „Aber man hat es bis hinauf zur Mühle gesehen.“' }
  );
})(window.L = window.L || {});
