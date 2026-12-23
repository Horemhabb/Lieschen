/* Wocheninhalte winter – zusammengesetzt aus tools/wochen_teile/ (node tools/wochen_zusammen.mjs) */
/* ---- winter_00_basis.js ---- */
/* Lieschen – wochen_winter.js: der Wochenkreis im Winter (Dezember bis Februar).
 * Dreizehn Wochenblätter wk_wi01 … wk_wi13, je vier Orte (a–d, unlock 0/1/3/5), je Ort zwei
 * Übungsformen (mix), zwei Kapitel je Woche (k1 need 0, k2 need 4), Wochenspruch und Fundstück.
 * Bauplan: docs/WOCHENKREIS.md. Formate der Formen: docs/JAHRESKREIS.md, docs/ERWEITERUNG-TAL.md.
 * Die Ortsnamen gehören zu den gerenderten Bildern (tools/blender/orte_vorschlag.md) – nicht umbenennen.
 * Roter Faden der Kapitel: {name} bekommt am Nikolaustag eine kleine Laterne und hütet ihr Licht
 * durch den ganzen Winter, bis im Saatkästchen das erste Grün kommt.
 * Aufgaben-ids: <ortid>_<form><nr>, fortlaufend je Ort und Form in der Reihenfolge dieser Datei –
 * neue Aufgaben einer Stufe deshalb nur als neuen put-Aufruf hinten anhängen (sonst verrutschen ids).
 * Silbengrenzen mit „|“. Emoji nur bis Unicode 12.0. Eis nur mit Erwachsenen.
 */
(function (L) {
  'use strict';
  var C = L.content;
  C.wochen = C.wochen || {};

  // put('reim', 'wk_wi04a', [Stufe 1 …], [Stufe 2 …], [Stufe 3 …])
  // hängt Aufgaben an (nie überschreiben), setzt lvl, place und id (wk_wi04a_reim1, wk_wi04a_reim2 …).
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
  // Kurzformen für Bildkarten: T('Stern', '⭐') → { t, e }, M('stern', '⭐', 'Stern') → { id, e, label }, W('Rose', '🌹') → { w, e }
  function T(t, e) { return { t: t, e: e }; }
  function M(id, e, label) { return { id: id, e: e, label: label }; }
  function W(w, e) { return { w: w, e: e }; }

  /* ====================================================================
     Woche 3 (15.–21.12.) – Wintersonnenwende: die längste Nacht
     ==================================================================== */
  C.sheets.push({ id: 'wk_wi03', name: 'Die längste Nacht', book: 'Winter', season: 'winter', week: 3, color: '#5b6f8f' });
  C.wochen.wk_wi03 = {
    thema: 'Wintersonnenwende: die längste Nacht',
    gruss: 'Diese Woche ist die längste Nacht des Jahres. Die Hirten wachen am Feuer, und über dem Hügel stehen die Sterne.',
    vorschau: 'Bald kommt die längste Nacht. Die Hirten zünden ihr Feuer an.',
    spruch: ['Die Nacht ist lang, der Tag ist klein,', 'doch brennt ein Feuer hell am Rain.', 'Und morgen, eh der Hahn noch kräht,', 'hat sich die Sonne umgedreht.'],
    fund: { e: '💎', t: 'Bergkristall' },
    szene: 'Sternennacht auf dem Feld: vorn das Hirtenfeuer mit Hirte, Kind, Hund und Lamm, daneben der Schafpferch mit Heuhaufen, in der Mitte der kahle Eulenbaum mit Laterne und Schneehase, oben der Sternenhügel mit Fernrohr, Kerze und Bergkristall. Tiefblaue Nacht.'
  };

  C.places.push(
    { id: 'wk_wi03a', sheet: 'wk_wi03', name: 'Das Hirtenfeuer', acc: 'das Hirtenfeuer', to: 'zum Hirtenfeuer', dat: 'dem Hirtenfeuer',
      unlock: 0, color: '#b86f3c', mix: { rf: 4, wortleiter: 3 },
      intro: 'Auf dem Feld brennt ein kleines Feuer. Der Hirte und sein Hund sitzen dicht dabei. Die Funken fliegen hinauf zu den Sternen.',
      outdoor: [
        'Geh mit einem Erwachsenen hinaus, wenn es dunkel wird. Wie früh ist es heute schon Nacht?',
        'Such draußen trockene kleine Zweige und schichte sie wie für ein Feuer auf. Zünde es nicht an.',
        'Reib deine Hände fest aneinander, bis sie warm werden wie am Feuer.',
        'Schau am Morgen, wo die Sonne aufgeht, und am Abend, wo sie untergeht.'
      ],
      hands: [
        'Leg aus roten, gelben und orangen Tüchern oder Blättern ein Feuer auf den Boden.',
        'Mal mit Wachsstiften ein Feuer in der dunklen Nacht.',
        'Zünde mit einem Erwachsenen eine Kerze an und schau eine Weile still in die Flamme.'
      ],
      bild: 'Ein kleines Feuer im Schnee, daneben ein Hirte mit Hut, ein Kind, ein Hund und ein Lamm.' },
    { id: 'wk_wi03b', sheet: 'wk_wi03', name: 'Der Schafpferch', acc: 'den Schafpferch', to: 'zum Schafpferch', dat: 'dem Schafpferch',
      unlock: 1, color: '#9c8f76', mix: { silben: 4, raus: 3 },
      intro: 'Im Pferch stehen die Schafe dicht an dicht. So halten sie einander warm. Daneben liegt ein großer Haufen Heu.',
      outdoor: [
        'Stellt euch draußen eng zusammen wie die Schafe im Pferch. Wird es wärmer?',
        'Such einen Zaun und zähl seine Pfähle, so weit du kommst.',
        'Schau, ob du irgendwo Schafe, Pferde oder Kühe im Winterfell siehst.',
        'Riech an Heu oder trockenem Gras. Es duftet nach Sommer.'
      ],
      hands: [
        'Bau aus Stöckchen oder Bauklötzen einen Pferch für deine Tiere.',
        'Wickle einen Wollfaden zu einem kleinen Knäuel.',
        'Fühl ein Stück Schafwolle oder einen Wollpullover. Wie fühlt sich das an?'
      ],
      bild: 'Ein Pferch aus Holzstangen im Schnee, darin weiße Schafe und ein Lamm, daneben ein Heuhaufen.' },
    { id: 'wk_wi03c', sheet: 'wk_wi03', name: 'Der Eulenbaum', acc: 'den Eulenbaum', to: 'zum Eulenbaum', dat: 'dem Eulenbaum',
      unlock: 3, color: '#6b6f86', mix: { wer: 3, wortsuche: 3 },
      intro: 'Auf dem kahlen Baum sitzt eine Eule. Sie dreht langsam den Kopf. An einem Ast hängt eine Laterne für die Tiere der Nacht.',
      outdoor: [
        'Geh in der Dämmerung hinaus und sei ganz leise. Ruft irgendwo ein Vogel?',
        'Such einen kahlen Baum. Kannst du ein altes Nest in den Ästen entdecken?',
        'Dreh den Kopf langsam nach links und nach rechts wie eine Eule. Was siehst du alles?',
        'Schleich so leise über den Weg, dass niemand deine Schritte hört.'
      ],
      hands: [
        'Leg die Hände wie zwei runde Eulenaugen um deine Augen und schau dich um.',
        'Mal eine Eule auf einem Ast. Vergiss die großen Augen nicht.',
        'Falte ein Blatt Papier zu einer kleinen Laterne.'
      ],
      bild: 'Ein kahler Baum im Schnee mit einer Eule auf dem Ast und einer Laterne, darunter ein Schneehase.' },
    { id: 'wk_wi03d', sheet: 'wk_wi03', name: 'Der Sternenhügel', acc: 'den Sternenhügel', to: 'zum Sternenhügel', dat: 'dem Sternenhügel',
      unlock: 5, color: '#4f5f8a', mix: { bild: 3, minibuch: 3 },
      intro: 'Ganz oben auf dem Hügel steht ein Fernrohr. Von hier sieht man den ganzen Himmel. Eine Kerze brennt, und im Schnee funkelt ein Bergkristall.',
      outdoor: [
        'Schau an einem klaren Abend zum Himmel. Findest du den Großen Wagen?',
        'Such den Mond. Ist er heute rund, halb oder nur eine schmale Sichel?',
        'Steig auf einen Hügel oder eine Bank und schau in die Ferne.',
        'Leg dich warm eingepackt auf eine Decke und schau zwei Minuten nur nach oben.'
      ],
      hands: [
        'Roll ein Blatt Papier zu einem Fernrohr und schau hindurch.',
        'Stich mit einem Erwachsenen kleine Löcher in dunkles Papier und halt es gegen das Licht.',
        'Leg aus hellen Steinchen oder Knöpfen ein Sternbild auf ein dunkles Tuch.'
      ],
      bild: 'Ein verschneiter Hügel mit Fernrohr, davor ein Erwachsener und ein Kind, eine Kerze und ein Bergkristall.' }
  );

  /* ---- Das Hirtenfeuer: Stimmt das? und Wortleitern ---- */
  put('rf', 'wk_wi03a', [
    { s: 'Das Feuer ist heiß.', r: true },
    { s: 'Der Hund hat vier Beine.', r: true },
    { s: 'Ein Lamm kann fliegen.', r: false, why: 'Ein Lamm hat keine Flügel. Es springt.' },
    { s: 'Die Nacht ist hell wie der Tag.', r: false, why: 'In der Nacht ist es dunkel.' },
    { s: 'Holz kann brennen.', r: true }
  ], [
    { s: 'Im Dezember sind die Nächte lang.', r: true },
    { s: 'Die Hirten wärmen sich am Schnee.', r: false, why: 'Schnee ist kalt. Die Hirten wärmen sich am Feuer.' },
    { s: 'Ein Hirtenhund passt auf die Schafe auf.', r: true },
    { s: 'Funken fliegen vom Feuer in die Nacht.', r: true },
    { s: 'Der Rauch vom Feuer fällt nach unten.', r: false, why: 'Rauch steigt nach oben.' }
  ], [
    { s: 'In der längsten Nacht des Jahres geht die Sonne gar nicht mehr auf.', r: false, why: 'Die Sonne geht auch am kürzesten Tag auf. Sie bleibt nur nicht lange.' },
    { s: 'Nach der Wintersonnenwende werden die Tage langsam wieder länger.', r: true },
    { s: 'Trockenes Holz brennt besser als nasses Holz.', r: true },
    { s: 'Die Schafe tragen im Winter ein dünnes Sommerfell.', r: false, why: 'Im Winter ist die Wolle der Schafe dick und warm.' },
    { s: 'Wenn das Feuer niederbrennt, bleibt rote Glut zurück.', r: true }
  ]);
  put('wortleiter', 'wk_wi03a', [
    { start: W('Hand', '✋'), steps: [W('Sand', '🏖️'), W('Wand', '🧱')] },
    { start: W('Reh', '🦌'), steps: [W('Zeh', '🦶')] },
    { start: W('Heu', '🌾'), steps: [W('neu', '✨')] },
    { start: W('Mond', '🌙'), steps: [W('Mund', '👄'), W('Hund', '🐕')] }
  ], [
    { start: W('Feuer', '🔥'), steps: [W('Feier', '🎉')] },
    { start: W('Horn', '📯'), steps: [W('Korn', '🌾'), W('Kern', '🌰')] },
    { start: W('Schal', '🧣'), steps: [W('Schaf', '🐑')] },
    { start: W('Lamm', '🐑'), steps: [W('Lama', '🦙')] }
  ], [
    { start: W('Himmel', '🌌'), steps: [W('Hummel', '🐝'), W('Hammel', '🐏')] },
    { start: W('Wolke', '☁️'), steps: [W('Wolle', '🧶'), W('Welle', '🌊')] },
    { start: W('Ring', '💍'), steps: [W('Rind', '🐄'), W('Kind', '🧒'), W('Wind', '🌬️')] },
    { start: W('Mantel', '🧥'), steps: [W('Mandel', '🥜')] }
  ]);

  /* ---- Der Schafpferch: Silben und Was passt nicht? ---- */
  put('silben', 'wk_wi03b', [
    { w: 'Wol|le', e: '🧶' },
    { w: 'Hir|te', e: '👨‍🌾' },
    { w: 'Fut|ter', e: '🌾' },
    { w: 'Läm|mer', e: '🐑' },
    { w: 'Win|ter', e: '❄️' }
  ], [
    { w: 'Schä|fer|hund', e: '🐕' },
    { w: 'Heu|hau|fen', e: '🌾' },
    { w: 'Hir|ten|stab' },
    { w: 'Schaf|her|de', e: '🐑' },
    { w: 'La|ter|ne', e: '🏮' }
  ], [
    { w: 'Son|nen|wen|de', e: '☀️', decoy: 'wan' },
    { w: 'Hir|ten|feu|er', e: '🔥', decoy: 'fei' },
    { w: 'Schaf|wol|le', e: '🧶', decoy: 'wel' },
    { w: 'Fut|ter|krip|pe', decoy: 'krap' },
    { w: 'Mit|ter|nacht', e: '🌃', decoy: 'mut' }
  ]);
  put('raus', 'wk_wi03b', [
    { words: ['Schaf', 'Lamm', 'Hund', 'Zaun'], odd: 3, why: 'Die anderen sind Tiere.' },
    { words: ['Heu', 'Gras', 'Eis', 'Klee'], odd: 2, why: 'Die anderen frisst das Schaf.' },
    { words: ['Mond', 'Stall', 'Stern', 'Sonne'], odd: 1, why: 'Die anderen stehen am Himmel.' },
    { words: ['rot', 'weiß', 'kalt', 'blau'], odd: 2, why: 'Die anderen sind Farben.' },
    { words: ['Blume', 'Mütze', 'Schal', 'Jacke'], odd: 0, why: 'Die anderen ziehst du an.' }
  ], [
    { words: ['Schäfer', 'Bäcker', 'Müller', 'Schaukel'], odd: 3, why: 'Die anderen sind Berufe.' },
    { words: ['blöken', 'stricken', 'bellen', 'wiehern'], odd: 1, why: 'Die anderen sind Tierstimmen.' },
    { words: ['Dezember', 'Januar', 'Montag', 'Februar'], odd: 2, why: 'Die anderen sind Monate.' },
    { words: ['Wolle', 'Fell', 'Federn', 'Stein'], odd: 3, why: 'Die anderen halten Tiere warm.' },
    { words: ['Wolke', 'Pferch', 'Stall', 'Scheune'], odd: 0, why: 'In den anderen stehen Tiere oder liegt Heu.' }
  ], [
    { words: ['Morgen', 'Mittag', 'Abend', 'Winter'], odd: 3, why: 'Die anderen sind Tageszeiten. Der Winter ist eine Jahreszeit.' },
    { words: ['Mutterschaf', 'Ziegenbock', 'Lamm', 'Widder'], odd: 1, why: 'Die anderen sind Schafe.' },
    { words: ['Schafschere', 'Spinnrad', 'Schlitten', 'Webstuhl'], odd: 2, why: 'Mit den anderen wird Wolle geschoren, gesponnen und gewebt.' },
    { words: ['Raureif', 'Glut', 'Schnee', 'Eiszapfen'], odd: 1, why: 'Die anderen sind gefroren und kalt.' },
    { words: ['wachen', 'hüten', 'beschützen', 'vergessen'], odd: 3, why: 'Die anderen bedeuten: gut aufpassen.' }
  ]);

  /* ---- Der Eulenbaum: Wer ist gemeint? und Wörter suchen ---- */
  put('wer', 'wk_wi03c', [
    { s: 'Die Eule sitzt im Baum. *Er* ist kahl.', opts: [T('Eule', '🦉'), T('Baum', '🌳')], ok: 1 },
    { s: 'Der Hase sieht die Eule. *Sie* ruft: Schuhu!', opts: [T('Hase', '🐇'), T('Eule', '🦉')], ok: 1 },
    { s: 'Die Laterne hängt am Ast. *Sie* ist hell.', opts: [T('Laterne', '🏮'), T('Ast', '🌿')], ok: 0 },
    { s: 'Der Mond scheint auf die Eule. *Er* ist rund.', opts: [T('Mond', '🌙'), T('Eule', '🦉')], ok: 0 }
  ], [
    { s: 'Die Eule hat große Augen. Mit *ihnen* sieht sie auch bei Nacht.', opts: [T('Eule', '🦉'), T('Augen', '👀')], ok: 1 },
    { s: 'Der Schneehase duckt sich unter den Baum. *Sein* Fell ist weiß wie Schnee.', opts: [T('Schneehase', '🐇'), T('Baum', '🌳')], ok: 0 },
    { s: 'Die Maus sieht den Uhu kommen. Schnell huscht *sie* in ihr Loch.', opts: [T('Maus', '🐭'), T('Uhu', '🦉')], ok: 0 },
    { s: 'Das Kind hängt eine Laterne in den Baum. Nun leuchtet *sie* für die Tiere.', opts: [T('Kind', '🧒'), T('Laterne', '🏮')], ok: 1 }
  ], [
    { s: 'Die Eule, der Hase und die Maus sind wach. *Er* hat lange Ohren und ein weißes Fell.', opts: [T('Eule', '🦉'), T('Hase', '🐇'), T('Maus', '🐭')], ok: 1 },
    { s: 'Die Eule fliegt lautlos über die Maus hinweg. *Ihre* Federn sind so weich, dass man keinen Flügelschlag hört.', opts: [T('Eule', '🦉'), T('Maus', '🐭'), T('Schnee', '❄️')], ok: 0 },
    { s: 'In der längsten Nacht hängt der Großvater die Laterne an den Eulenbaum. *Er* will, dass kein Tier im Dunkeln den Weg verliert.', opts: [T('Großvater', '👴'), T('Eulenbaum', '🌳'), T('Laterne', '🏮')], ok: 0 },
    { s: 'Das Käuzchen ruft, und der Fuchs bleibt stehen. *Es* sitzt hoch oben und schaut auf ihn herab.', opts: [T('Käuzchen', '🦉'), T('Fuchs', '🦊'), T('Schnee', '❄️')], ok: 0 }
  ]);
  put('wortsuche', 'wk_wi03c', [
    { words: ['EULE', 'AST'], e: ['🦉', '🌿'] },
    { words: ['UHU', 'MOND'], e: ['🦉', '🌙'] },
    { words: ['MAUS', 'LOCH'], e: ['🐭', '🕳️'] },
    { words: ['NACHT', 'OHR'], e: ['🌃', '👂'] }
  ], [
    { words: ['EULE', 'FEDER', 'MAUS'], e: ['🦉', '✒️', '🐭'] },
    { words: ['HASE', 'SPUR', 'BAUM'], e: ['🐇', '🐾', '🌳'] },
    { words: ['KAUZ', 'STERN', 'AST'], e: ['🦉', '⭐', '🌿'] },
    { words: ['FLUG', 'NACHT', 'UHU'] }
  ], [
    { words: ['FLÜGEL', 'KRALLE', 'EULE'], size: 6 },
    { words: ['SCHNEE', 'HASE', 'ZWEIG', 'MOND'], size: 6, e: ['❄️', '🐇', '🌿', '🌙'] },
    { words: ['DUNKEL', 'LICHT', 'KAUZ'], size: 6, e: ['🌑', '💡', '🦉'] },
    { words: ['WINTER', 'NACHT', 'FEDER', 'UHU'], size: 6, e: ['❄️', '🌃', '✒️', '🦉'] }
  ]);

  /* ---- Der Sternenhügel: Satz und Bild, kleine Bücher ---- */
  put('bild', 'wk_wi03d', [
    { s: 'Der Mond ist am Himmel.', opts: ['☀️', '🌙', '☁️'], ok: 1 },
    { s: 'Ich sehe drei Sterne.', opts: ['⭐⭐⭐', '⭐', '⭐⭐'], ok: 0 },
    { s: 'Die Kerze ist an.', opts: ['🧊', '🍎', '🕯️'], ok: 2 },
    { s: 'Es ist Nacht.', opts: ['🌞', '🌃', '🌈'], ok: 1 },
    { s: 'Der Hund sieht den Mond.', opts: ['🐕🌙', '🐈🌙', '🐕☀️'], ok: 0 }
  ], [
    { s: 'Durch das Fernrohr sieht das Kind den Mond.', opts: ['🔭☀️', '🔍🌙', '🔭🌙'], ok: 2 },
    { s: 'Ein Stern fällt vom Himmel herab.', opts: ['🌧️', '🌠', '🍂'], ok: 1 },
    { s: 'Auf dem Hügel brennt eine Kerze im Schnee.', opts: ['🕯️❄️', '🕯️🌷', '🔥🌲'], ok: 0 },
    { s: 'Die Sonne geht hinter dem Berg auf.', opts: ['🌧️', '🌈', '🌄'], ok: 2 },
    { s: 'Zwei Kinder schauen zu den Sternen.', opts: ['🧒⭐', '🧒🧒⭐', '🧒🧒☀️'], ok: 1 }
  ], [
    { s: 'Heute ist die längste Nacht. Der Mond steht über dem verschneiten Berg.', opts: ['☀️🏔️', '🌙🏔️', '🌙🏖️'], ok: 1 },
    { s: 'Der Großvater zeigt nach oben. Dort leuchten viele Sterne, aber kein Mond.', opts: ['⭐⭐⭐', '🌙⭐', '☁️☁️'], ok: 0 },
    { s: 'Erst wird es dunkel. Dann zünden wir die Laterne an.', opts: ['☀️🏮', '🌑🧊', '🌑🏮'], ok: 2 },
    { s: 'Am Morgen nach der langen Nacht geht die Sonne auf. Der Hahn kräht.', opts: ['🌅🐓', '🌙🐓', '🌅🦉'], ok: 0 },
    { s: 'Der Bergkristall funkelt im Kerzenlicht wie ein kleiner Stern.', opts: ['💎☀️', '💎🕯️', '🍎🕯️'], ok: 1 }
  ]);
  put('minibuch', 'wk_wi03d', [
    { title: 'Der Stern', e: '⭐', pages: ['Am Himmel ist ein Stern.', 'Er ist weit weg.', 'Er blinkt mir zu.'],
      q: { q: 'Wo ist der Stern?', opts: ['am Himmel', 'im See', 'im Haus'], ok: 0 } },
    { title: 'Die Nacht', e: '🌙', pages: ['Die Nacht ist lang.', 'Der Mond ist da.', 'Ich habe ein Licht.'],
      q: { q: 'Wie ist die Nacht?', opts: ['kurz', 'lang', 'bunt'], ok: 1 } },
    { title: 'Auf dem Berg', e: '⛰️', pages: ['Opa ist auf dem Berg.', 'Er hat ein Fernrohr.', 'Er sieht den Mond.'],
      q: { q: 'Was sieht Opa?', opts: ['den Mond', 'ein Reh', 'den See'], ok: 0 } },
    { title: 'Der Tag', e: '☀️', pages: ['Der Tag ist kurz.', 'Bald ist es dunkel.', 'Dann kommen die Sterne.'],
      q: { q: 'Was kommt, wenn es dunkel ist?', opts: ['die Bienen', 'die Sterne', 'die Hühner'], ok: 1 } }
  ], [
    { title: 'Die längste Nacht', e: '🌃', pages: ['Heute ist der kürzeste Tag im Jahr.', 'Schon am Nachmittag wird es dunkel.', 'Die Nacht ist so lang wie sonst nie.', 'Aber ab morgen wird jeder Tag ein wenig heller.'],
      q: { q: 'Was geschieht ab morgen?', opts: ['Die Tage werden heller.', 'Es schneit jeden Tag.', 'Die Nächte werden länger.'], ok: 0 } },
    { title: 'Das Fernrohr', e: '🔭', pages: ['Der Großvater stellt sein Fernrohr auf.', 'Zuerst darf das Kind hindurchschauen.', 'Der Mond sieht ganz nah aus.', 'Man sieht Berge und Täler auf ihm.'],
      q: { q: 'Was sieht man auf dem Mond?', opts: ['Bäume und Häuser', 'Berge und Täler', 'Schafe und Hirten'], ok: 1 } },
    { title: 'Der Bergkristall', e: '💎', pages: ['Im Schnee liegt ein heller Stein.', 'Es ist ein Bergkristall.', 'Das Kind hält ihn vor die Kerze.', 'Da funkelt er in vielen Farben.'],
      q: { q: 'Wovor hält das Kind den Stein?', opts: ['vor den Mond', 'vor das Fenster', 'vor die Kerze'], ok: 2 } },
    { title: 'Sterne zählen', e: '✨', pages: ['{name} liegt auf einer Decke im Schnee.', 'Über dem Hügel stehen viele Sterne.', '{name} zählt bis zwanzig.', 'Dann werden die Augen müde.'],
      q: { q: 'Bis wohin wird gezählt?', opts: ['bis zehn', 'bis zwanzig', 'bis hundert'], ok: 1 } }
  ], [
    { title: 'Die Wintersonnenwende', e: '☀️',
      pages: ['Am einundzwanzigsten Dezember ist Wintersonnenwende. Die Sonne steht nur kurz am Himmel.', 'Früher zündeten die Menschen in dieser Nacht große Feuer an. Sie wollten der Sonne Mut machen.', 'Am nächsten Morgen freuten sie sich. Die Sonne war wiedergekommen.', 'Von nun an bleibt sie jeden Tag ein kleines bisschen länger.'],
      q: { q: 'Warum zündeten die Menschen Feuer an?', opts: ['Sie wollten der Sonne Mut machen.', 'Sie wollten Brot backen.', 'Sie wollten den Schnee schmelzen.'], ok: 0 } },
    { title: 'Der Große Wagen', e: '⭐',
      pages: ['Am Winterhimmel stehen sieben helle Sterne beisammen. Sie sehen aus wie ein Wagen mit einer Deichsel.', 'Die Menschen nennen ihn den Großen Wagen. In jeder klaren Nacht kann man ihn sehen.', 'Wer den Wagen findet, findet auch den Polarstern. Er zeigt immer nach Norden.', 'So fanden die Hirten früher ihren Weg.'],
      q: { q: 'Wie viele Sterne hat der Große Wagen?', opts: ['fünf', 'sieben', 'zwölf'], ok: 1 } },
    { title: 'Ein Licht auf dem Hügel', e: '🕯️',
      pages: ['In der längsten Nacht steigt {name} mit dem Großvater auf den Hügel. Sie tragen eine Kerze im Glas.', 'Oben ist es windig. Der Großvater baut aus Schnee eine kleine Mauer.', 'Dahinter brennt die Kerze ruhig. Man sieht sie bis ins Dorf.', 'Die Leute unten sagen: Schaut, ein neuer Stern!'],
      q: { q: 'Woraus baut der Großvater die Mauer?', opts: ['aus Steinen', 'aus Holz', 'aus Schnee'], ok: 2 } },
    { title: 'Der Hahnenschritt', e: '🐓',
      pages: ['Nach der Sonnenwende wachsen die Tage. Aber sie wachsen sehr langsam.', 'Die Großmutter sagt: An Neujahr ist der Tag einen Hahnenschritt länger.', 'An Dreikönig ist es schon ein Hirschsprung.', 'Und an Lichtmess ist es eine ganze Stunde.'],
      q: { q: 'Wie viel länger ist der Tag an Lichtmess?', opts: ['einen Hahnenschritt', 'einen Hirschsprung', 'eine ganze Stunde'], ok: 2 } }
  ]);

  C.story.push(
    { id: 'wk_wi03k1', sheet: 'wk_wi03', title: 'Die längste Nacht', need: 0,
      text: 'Heute geht die Sonne früh schlafen. Schon am Nachmittag wird es dunkel. {name} zündet die kleine Laterne an und steigt hinauf zum Feld. Dort sitzen die Hirten an ihrem Feuer. „Setz dich zu uns“, sagt der alte Hirte. „Heute ist die längste Nacht des Jahres.“ Der Hirtenhund rückt ein Stück zur Seite. Im Pferch drängen sich die Schafe eng aneinander. Ein Lamm blökt leise im Schlaf. Das Feuer knistert, und die Funken fliegen hinauf zu den Sternen.' },
    { id: 'wk_wi03k2', sheet: 'wk_wi03', title: 'Der neue Stern', need: 4,
      text: 'Um Mitternacht steigen sie auf den Sternenhügel. Vom Eulenbaum ruft ein Käuzchen. Der alte Hirte zeigt zum Himmel. „Von morgen an wird jeder Tag ein wenig länger“, sagt er. „Erst nur einen Hahnenschritt.“ Da sieht {name} einen Stern, der heller ist als alle anderen. Er steht tief über den Hügeln. „Den habe ich noch nie gesehen“, flüstert der Hirte. „Ich glaube, er will uns etwas zeigen.“ {name} hält die Laterne ganz still und schaut lange hinauf.' }
  );

  /* ====================================================================
     Woche 4 (22.–28.12.) – Weihnacht im Stall
     ==================================================================== */
  C.sheets.push({ id: 'wk_wi04', name: 'Weihnacht im Stall', book: 'Winter', season: 'winter', week: 4, color: '#6f8496' });
  C.wochen.wk_wi04 = {
    thema: 'Weihnacht im Stall',
    gruss: 'Diese Woche ist Weihnachten. Im Stall ist es warm, und ein Stern steht über dem Dach.',
    vorschau: 'Bald ist Weihnachten. Im Stall wird es warm und still.',
    spruch: ['Im Stall, da liegt auf Heu und Stroh', 'ein Kind, und alle Welt wird froh.', 'Der Stern steht still, die Nacht wird hell,', 'kommt, Hirten, kommt und seht es schnell!'],
    fund: { e: '⭐', t: 'Strohstern' },
    szene: 'Heilige Nacht im Schnee: vorn der Holzstall mit Krippe, Ochs und Esel unter einem goldenen Stern, daneben die Hirten am Feuer mit Schafen, in der Mitte die Lichtertanne mit Reh, Hase und Rotkehlchen, oben auf dem Hügel die Kapelle mit Glockenturm und Engel. Blaue Nacht, Mond und Sterne.'
  };

  C.places.push(
    { id: 'wk_wi04a', sheet: 'wk_wi04', name: 'Der Stall', acc: 'den Stall', to: 'zum Stall', dat: 'dem Stall',
      unlock: 0, color: '#a07850', mix: { reim: 3, dialog: 3 },
      intro: 'Unter dem goldenen Stern steht ein kleiner Stall aus Holz. Drinnen ist es warm vom Atem der Tiere. Ochs und Esel schauen in die Krippe.',
      outdoor: [
        'Geh am Abend vor die Tür und such den hellsten Stern am Himmel.',
        'Bring den Vögeln draußen Körner mit und schau ihnen aus der Ferne zu.',
        'Hauch in die kalte Luft. Siehst du deinen Atem? So wärmen Ochs und Esel den Stall.',
        'Such draußen trockene Halme oder Zweige und leg daraus einen Stern in den Schnee oder auf die Erde.'
      ],
      hands: [
        'Bau mit Holzklötzen oder Schachteln einen kleinen Stall für deine Tiere.',
        'Binde aus ein paar Strohhalmen oder Grashalmen einen Stern.',
        'Roll aus Knete oder Bienenwachs einen kleinen Esel mit langen Ohren.'
      ],
      bild: 'Ein Holzstall mit Schnee auf dem Dach und einem goldenen Stern darüber, davor Ochs und Esel, in der Mitte die Krippe mit dem Kind, daneben zwei Holzfiguren und eine Laterne.' },
    { id: 'wk_wi04b', sheet: 'wk_wi04', name: 'Die Hirten', acc: 'die Hirten', to: 'zu den Hirten', dat: 'den Hirten',
      unlock: 1, color: '#b8834a', mix: { wfrage: 3, fehler: 4 },
      intro: 'Draußen auf dem Feld sitzen die Hirten am Feuer. Die Schafe liegen dicht beieinander. Über ihnen funkelt der große Stern.',
      outdoor: [
        'Mach mit einem Erwachsenen einen Abendspaziergang mit einer Laterne oder Taschenlampe, so wie die Hirten in der Nacht.',
        'Bleib mit einem Erwachsenen draußen stehen und lausche. Welche Geräusche hörst du in der Dunkelheit?',
        'Lauf wie ein Hirte mit einem Stock als Hirtenstab eine große Runde ums Haus.',
        'Schau, ob du am Himmel drei Sterne in einer Reihe findest.'
      ],
      hands: [
        'Zupf ein bisschen Watte oder Wolle auseinander und form daraus ein kleines Schaf.',
        'Schnitz mit einem Erwachsenen die Rinde von einem Stock. Dann hast du einen Hirtenstab.',
        'Falte aus einem Tuch einen Hirtenmantel und leg ihn dir um die Schultern.'
      ],
      bild: 'Zwei Hirten aus Holz am kleinen Feuer im Schnee, um sie herum weiße Schafe und ein Lamm.' },
    { id: 'wk_wi04c', sheet: 'wk_wi04', name: 'Die Lichtertanne', acc: 'die Lichtertanne', to: 'zur Lichtertanne', dat: 'der Lichtertanne',
      unlock: 3, color: '#6f8a5c', mix: { malen: 3, wortsuche: 3 },
      intro: 'Mitten im Schnee steht eine Tanne voller Kerzen. Das Reh, der Hase und das Rotkehlchen sind gekommen. Auch die Tiere im Wald feiern Weihnacht.',
      outdoor: [
        'Schmück draußen einen Baum oder Busch für die Tiere: mit Apfelringen, Nüssen oder Meisenknödeln.',
        'Such eine Tanne oder Fichte und fühl ihre Nadeln. Sind sie spitz oder weich?',
        'Geh um einen Baum herum, erst rechts herum, dann links herum, ganz langsam wie ein Reh.',
        'Sammle einen Tannenzapfen und leg ihn zu Hause an einen warmen Platz. Was geschieht mit ihm?'
      ],
      hands: [
        'Fädle mit einem Erwachsenen Apfelringe oder Nüsse auf eine Schnur für den Vogelbaum.',
        'Schneide aus Goldpapier oder buntem Papier einen Stern aus.',
        'Mal mit Wachsstiften eine Tanne mit vielen kleinen Lichtern.'
      ],
      bild: 'Eine verschneite Tanne mit brennenden Kerzen und einem Stern an der Spitze, davor ein Reh, ein Schneehase und ein Rotkehlchen.' },
    { id: 'wk_wi04d', sheet: 'wk_wi04', name: 'Die Kapelle', acc: 'die Kapelle', to: 'zur Kapelle', dat: 'der Kapelle',
      unlock: 5, color: '#8a7c9c', mix: { vers: 3, minibuch: 3 },
      intro: 'Oben auf dem Hügel steht die kleine Kapelle. Im Turm hängt eine goldene Glocke. Ein Engel aus Holz hält vor der Tür ein Licht.',
      outdoor: [
        'Horch am Abend hinaus: Hörst du irgendwo Glocken läuten?',
        'Geh einen kleinen Hügel hinauf und schau von oben auf die Lichter in den Fenstern.',
        'Sing draußen ein Weihnachtslied. Wie klingt deine Stimme in der kalten Luft?',
        'Stell mit einem Erwachsenen ein Windlicht vor die Haustür.'
      ],
      hands: [
        'Schwing deinen Arm wie eine Glocke hin und her und sag dazu: Bim, bam, bim, bam.',
        'Forme aus Bienenwachs oder Knete einen kleinen Engel.',
        'Falte ein Blatt Papier und schneide ein Fenster hinein. Halte es vor eine Lampe und schau, wie es leuchtet.'
      ],
      bild: 'Eine kleine Kapelle mit rotem Turmdach und goldener Glocke, die Fenster leuchten warm, davor ein Engel aus Holz und eine Kerze.' }
  );

  /* ---- Der Stall: Reime und Gespräche ---- */
  put('reim', 'wk_wi04a', [
    { words: ['Stall', 'Knall', 'Schall', 'Stroh'], odd: 3, rime: 'all' },
    { words: ['Rind', 'Dach', 'Kind', 'Wind'], odd: 1, rime: 'ind' },
    { words: ['Heu', 'Hof', 'neu', 'treu'], odd: 1, rime: 'eu' },
    { words: ['Nacht', 'sacht', 'Tür', 'wacht'], odd: 2, rime: 'acht' },
    { words: ['Stroh', 'froh', 'so', 'Heu'], odd: 3, rime: 'o' }
  ], [
    { words: ['Krippe', 'Lippe', 'Rippe', 'Wiege'], odd: 3, rime: 'ippe' },
    { words: ['Dach', 'Decke', 'Ecke', 'Hecke'], odd: 0, rime: 'ecke' },
    { words: ['Reise', 'still', 'leise', 'Weise'], odd: 1, rime: 'eise' },
    { words: ['Licht', 'Schein', 'klein', 'Stein'], odd: 0, rime: 'ein' },
    { words: ['Laterne', 'Sterne', 'Lampe', 'Ferne'], odd: 2, rime: 'erne' }
  ], [
    { words: ['Engelein', 'Kerzenschein', 'klitzeklein', 'Sternenlicht'], odd: 3, rime: 'ein' },
    { words: ['Flammen', 'Flocken', 'Glocken', 'Socken'], odd: 0, rime: 'ocken' },
    { words: ['Winterzeit', 'Heiterkeit', 'Winternacht', 'Dunkelheit'], odd: 2, rime: 'eit' },
    { words: ['schlafen', 'wiegen', 'liegen', 'fliegen'], odd: 0, rime: 'iegen' },
    { words: ['erwacht', 'Morgenlicht', 'gebracht', 'Mitternacht'], odd: 1, rime: 'acht' }
  ]);
  put('dialog', 'wk_wi04a', [
    { figs: [T('Ochs', '🐂'), T('Esel', '🐴')], lines: [{ s: 'Muh! Ich bin der Ochs.', f: 0 }, { s: 'I-a! Ich bin der Esel.', f: 1 }] },
    { figs: [T('Hirte', '👨‍🌾'), T('Schaf', '🐑')], lines: [{ s: 'Komm mit zum Stall.', f: 0 }, { s: 'Mäh! Ich komme.', f: 1 }] },
    { figs: [T('Kind', '🧒'), T('Stern', '⭐')], lines: [{ s: 'Stern, wo ist der Stall?', f: 0 }, { s: 'Geh nur meinem Licht nach.', f: 1 }] },
    { figs: [T('Maria', '👩'), T('Esel', '🐴')], lines: [{ s: 'Esel, hier ist Heu für dich.', f: 0 }, { s: 'I-a! Das Heu ist gut.', f: 1 }] }
  ], [
    { figs: [T('Hirte', '👨‍🌾'), T('Kind', '🧒')],
      lines: [{ s: 'Hirte, was leuchtet dort so hell?', f: 1 }, { s: 'Das ist der Stern, mein Kind.', f: 0 }, { s: 'Darf ich mit dir und deinen Schafen gehen?', f: 1 }] },
    { figs: [T('Ochs', '🐂'), T('Esel', '🐴')],
      lines: [{ s: 'Esel, rück ein Stück. Es kommt Besuch.', f: 0 }, { s: 'Gern, Ochs. Im Stall ist Platz für alle.', f: 1 }, { s: 'Muh! Dann wärme ich das Kind mit meinem Atem.', f: 0 }] },
    { figs: [T('Engel', '👼'), T('Hirte', '👨‍🌾')],
      lines: [{ s: 'Fürchte dich nicht, Hirte.', f: 0 }, { s: 'Wer bist du, helles Licht?', f: 1 }, { s: 'Ich bin ein Engel und bringe frohe Kunde.', f: 0 }] },
    { figs: [T('Kind', '🧒'), T('Lamm', '🐑')],
      lines: [{ s: 'Kleines Lamm, frierst du im Schnee?', f: 0 }, { s: 'Mäh, meine Wolle hält mich warm.', f: 1 }, { s: 'Darf ich meine Hände in deine Wolle stecken?', f: 0 }] }
  ], [
    { figs: [T('Josef', '🧔'), T('Wirt', '👨')],
      lines: [{ s: 'Guter Wirt, hast du ein Zimmer für uns?', f: 0 }, { s: 'Alle Zimmer sind voll. Aber im Stall ist noch Platz.', f: 1 }, { s: 'Der Stall ist uns recht. Wir sind weit gewandert.', f: 0 }, { s: 'Dann bringe ich euch frisches Stroh aus meiner Scheune.', f: 1 }] },
    { figs: [T('Alter Hirte', '👴'), T('Hirtenjunge', '👦')],
      lines: [{ s: 'Großvater, warum sind die Schafe heute so still?', f: 1 }, { s: 'Sie spüren, dass dies eine besondere Nacht ist, mein Junge.', f: 0 }, { s: 'Darf ich dem Kind in der Krippe mein Lamm zeigen?', f: 1 }, { s: 'Ja. Ich zeige dir, wie man es behutsam auf dem Arm trägt.', f: 0 }] },
    { figs: [T('Esel', '🐴'), T('Ochs', '🐂')],
      lines: [{ s: 'Ochs, wer liegt da in unserer Futterkrippe?', f: 0 }, { s: 'Ein kleines Kind, Esel. Es schläft auf unserem Heu.', f: 1 }, { s: 'I-a, dann fresse ich heute ganz leise, damit es nicht aufwacht.', f: 0 }, { s: 'Muh. Und ich stelle mich vor die Tür, damit kein Wind hereinweht.', f: 1 }] },
    { figs: [T('Maria', '👩'), T('Hirte', '👨‍🌾')],
      lines: [{ s: 'Guten Abend. Wir Hirten haben den Stern gesehen.', f: 1 }, { s: 'Kommt nur herein. Mein Kind schläft gerade.', f: 0 }, { s: 'Wir haben ein Schaffell von unserer Herde mitgebracht.', f: 1 }, { s: 'Ich danke euch. Ich lege es gleich zu meinem Kind in die Krippe.', f: 0 }] }
  ]);

  /* ---- Die Hirten: Antwort im Text finden und Quatschwörter ---- */
  put('wfrage', 'wk_wi04b', [
    { text: 'Der Hirte sitzt am Feuer. Sein Hund liegt im Schnee.', q: 'Wo sitzt der Hirte?', a: ['Feuer'] },
    { text: 'Das Lamm ist klein. Es trinkt Milch.', q: 'Was trinkt das Lamm?', a: ['Milch'] },
    { text: 'Am Himmel steht ein Stern. Er ist ganz hell.', q: 'Was steht am Himmel?', a: ['Stern'] },
    { text: 'Die Hirten haben Brot. Sie teilen es.', q: 'Was teilen die Hirten?', a: ['Brot'] }
  ], [
    { text: 'In der Nacht wachen die Hirten bei den Schafen. Das Feuer hält sie warm.', q: 'Was hält die Hirten warm?', a: ['Feuer'] },
    { text: 'Ein Hirte spielt leise auf der Flöte. Die Schafe hören zu und werden ruhig.', q: 'Worauf spielt der Hirte?', a: ['Flöte'] },
    { text: 'Der Hirtenjunge trägt ein Lamm auf dem Arm. Er bringt es zum Stall.', q: 'Wohin bringt der Junge das Lamm?', a: ['Stall'] },
    { text: 'Der Hund läuft um die Herde. Er passt auf, dass kein Schaf fortläuft.', q: 'Wer läuft um die Herde?', a: ['Hund'] }
  ], [
    { text: 'Die Hirten sehen ein helles Licht am Himmel. Zuerst erschrecken sie. Dann hören sie eine freundliche Stimme. Sie sagt: Fürchtet euch nicht.', q: 'Was sehen die Hirten am Himmel?', a: ['Licht'] },
    { text: 'Jeder Hirte bringt ein Geschenk mit. Der erste trägt einen Krug Milch. Der zweite bringt ein warmes Fell. Der jüngste schenkt seine Flöte.', q: 'Was schenkt der jüngste Hirte?', a: ['Flöte'] },
    { text: 'Der Weg zum Stall führt über den verschneiten Hügel. Die Hirten gehen hintereinander. Vorn leuchtet die Laterne. Hinten trottet der Hund.', q: 'Was leuchtet vorn?', a: ['Laterne'] },
    { text: 'Als die Hirten zurückkommen, ist das Feuer fast aus. Sie legen trockene Äste nach. Bald knistert es wieder. Die Schafe drängen sich dicht zusammen.', q: 'Was legen die Hirten nach?', a: ['Äste'] }
  ]);
  put('fehler', 'wk_wi04b', [
    { s: 'Das Schaf hat Wolle.', swap: ['Wolle', 'Welle'], no: ['Wolke', 'Rolle'] },
    { s: 'Das Feuer ist warm.', swap: ['warm', 'Wurm'], no: ['Arm', 'Turm'] },
    { s: 'Der Stern ist hell.', swap: ['hell', 'Fell'], no: ['Hals', 'Hemd'] },
    { s: 'Das Lamm ruft Mäh.', swap: ['Lamm', 'Kamm'], no: ['Damm', 'Lack'] },
    { s: 'Der Hund liegt im Schnee.', swap: ['Schnee', 'Tee'], no: ['Zeh', 'Reh'] }
  ], [
    { s: 'Die Hirten wärmen sich am Feuer.', swap: ['Feuer', 'Fieber'], no: ['Futter', 'Feder'] },
    { s: 'Der Hund bewacht die ganze Herde.', swap: ['Herde', 'Erde'], no: ['Herbst', 'Hände'] },
    { s: 'Ein Schaf hat weiche Wolle.', swap: ['Wolle', 'Wolke'], no: ['Wanne', 'Rolle'] },
    { s: 'In der Nacht leuchten viele Sterne.', swap: ['Sterne', 'Stiefel'], no: ['Stühle', 'Stimmen'] },
    { s: 'Der Hirte stützt sich auf seinen Stab.', swap: ['Stab', 'Staub'], no: ['Stall', 'Stern'] }
  ], [
    { s: 'Die Hirten hüllen sich in dicke Mäntel aus Schafwolle.', swap: ['Mäntel', 'Mandeln'], no: ['Möbel', 'Märchen'] },
    { s: 'Über dem Feld funkelt ein besonders heller Stern.', swap: ['Stern', 'Stier'], no: ['Stuhl', 'Sturm'] },
    { s: 'Der Hirtenjunge bläst ein Lied auf seiner Flöte.', swap: ['Flöte', 'Flocke'], no: ['Fliege', 'Flamme'] },
    { s: 'Vorsichtig trägt der Hirte das neugeborene Lamm durch den Schnee.', swap: ['Lamm', 'Lied'], no: ['Land', 'Laub'] },
    { s: 'Um Mitternacht schlafen die Schafe dicht aneinandergedrängt im Pferch.', swap: ['Schafe', 'Schiffe'], no: ['Schuhe', 'Schalen'] }
  ]);

  /* ---- Die Lichtertanne: Malen nach Anweisung und Wörter suchen ---- */
  put('malen', 'wk_wi04c', [
    { steps: [{ s: 'Mal den Stern gelb.', obj: 'stern', color: 'gelb' }] },
    { steps: [{ s: 'Mal den Baum grün.', obj: 'baum', color: 'gruen' }] },
    { steps: [{ s: 'Mal die Kerze rot.', obj: 'kerze', color: 'rot' }] },
    { steps: [{ s: 'Mal den Vogel braun.', obj: 'vogel', color: 'braun' }] }
  ], [
    { steps: [{ s: 'Die Tanne steht im Schnee. Mal den Baum grün.', obj: 'baum', color: 'gruen' }, { s: 'Mal den Stern an der Spitze gelb.', obj: 'stern', color: 'gelb' }] },
    { steps: [{ s: 'Am Zweig hängt ein Apfel. Mal ihn rot.', obj: 'apfel', color: 'rot' }, { s: 'Mal die Kerze gelb.', obj: 'kerze', color: 'gelb' }] },
    { steps: [{ s: 'Ein Rotkehlchen sitzt im Schnee. Mal den Vogel orange.', obj: 'vogel', color: 'orange' }, { s: 'Mal das Herz rot.', obj: 'herz', color: 'rot' }] },
    { steps: [{ s: 'Der Mond scheint auf die Tanne. Mal den Mond gelb.', obj: 'mond', color: 'gelb' }, { s: 'Mal das Haus braun.', obj: 'haus', color: 'braun' }] }
  ], [
    { steps: [{ s: 'Ganz oben auf der Lichtertanne sitzt ein goldener Stern. Mal ihn gelb.', obj: 'stern', color: 'gelb' }, { s: 'Die Kerze darunter ist aus rotem Wachs. Mal sie an.', obj: 'kerze', color: 'rot' }, { s: 'Mal zuletzt die Tanne grün.', obj: 'baum', color: 'gruen' }] },
    { steps: [{ s: 'Für die Vögel hängt ein Apfel am Zweig. Er ist rot. Mal ihn an.', obj: 'apfel', color: 'rot' }, { s: 'Das Rotkehlchen hat eine orange Brust. Mal den Vogel.', obj: 'vogel', color: 'orange' }] },
    { steps: [{ s: 'Aus Papier schneiden wir ein Herz für den Baum. Mal es rosa.', obj: 'herz', color: 'rosa' }, { s: 'Das Tuch unter der Tanne ist blau wie die Nacht. Mal es an.', obj: 'tuch', color: 'blau' }, { s: 'Mal den Stern orange.', obj: 'stern', color: 'orange' }] },
    { steps: [{ s: 'Hinter der Tanne geht der Mond auf. Er leuchtet gelb. Mal ihn an.', obj: 'mond', color: 'gelb' }, { s: 'In der Kapelle brennt Licht. Mal das Haus braun.', obj: 'haus', color: 'braun' }] }
  ]);
  put('wortsuche', 'wk_wi04c', [
    { words: ['REH', 'MOND'], e: ['🦌', '🌙'] },
    { words: ['HASE', 'NUSS'], e: ['🐇', '🌰'] },
    { words: ['STERN', 'OHR'], e: ['⭐', '👂'] },
    { words: ['BAUM', 'EIS'], e: ['🌲', '🧊'] }
  ], [
    { words: ['TANNE', 'KERZE', 'REH'], e: ['🌲', '🕯️', '🦌'] },
    { words: ['SCHNEE', 'HASE'], size: 6, e: ['❄️', '🐇'] },
    { words: ['LICHT', 'VOGEL', 'AST'], e: ['💡', '🐦', '🌿'] },
    { words: ['APFEL', 'NUSS', 'STERN'], e: ['🍎', '🌰', '⭐'] }
  ], [
    { words: ['ZWEIG', 'KERZE', 'HASE', 'REH'], size: 6, e: ['🌿', '🕯️', '🐇', '🦌'] },
    { words: ['SCHNEE', 'FLOCKE', 'MOND'], size: 6, e: ['⛄', '❄️', '🌙'] },
    { words: ['TANNE', 'LICHT', 'VOGEL', 'NACHT'], size: 6, e: ['🌲', '💡', '🐦', '🌃'] },
    { words: ['GLOCKE', 'STERN', 'APFEL'], size: 6, e: ['🔔', '⭐', '🍎'] }
  ]);

  /* ---- Die Kapelle: Verse und kleine Bücher ---- */
  put('vers', 'wk_wi04d', [
    { lines: ['Die Glocke klingt,', 'der Engel _.'], ok: 'singt', no: ['ruft', 'lacht'] },
    { lines: ['Das Licht ist klein,', 'doch hell sein _.'], ok: 'Schein', no: ['Glanz', 'Docht'] },
    { lines: ['Still ist die Nacht,', 'ein Stern hält _.'], ok: 'Wacht', no: ['Ruh', 'still'] },
    { lines: ['Schnee auf dem Dach,', 'die Maus ist _.'], ok: 'wach', no: ['da', 'klein'] }
  ], [
    { lines: ['Vom Turm die Glocke ruft uns sacht:', 'Heut ist die stille, Heilige _.'], ok: 'Nacht', no: ['Zeit', 'Stunde'] },
    { lines: ['Ein Engel steht im Kerzenschein,', 'er lädt uns alle freundlich _.'], ok: 'ein', no: ['her', 'zu'] },
    { lines: ['Der Schnee fällt leis auf Turm und Tor,', 'von drinnen singt ein froher _.'], ok: 'Chor', no: ['Kreis', 'Gesang'] },
    { lines: ['Zünd deine Kerze an bei mir,', 'dann trag das Licht nach Haus mit _.'], ok: 'dir', no: ['uns', 'ihm'] }
  ], [
    { lines: ['Die Kapelle steht am Waldesrand,', 'verschneit ist rings das ganze Land.', 'Im Fenster brennt ein warmes Licht,', 'das Dunkel, nein, das fürcht ich _.'], ok: 'nicht', no: ['kaum', 'nie'] },
    { lines: ['Es läutet hell vom Glockenturm,', 'verstummt sind Wind und Wintersturm.', 'Die Sterne funkeln klar und weit', 'in dieser stillen, hellen _.'], ok: 'Zeit', no: ['Nacht', 'Welt'] },
    { lines: ['Ein Engel wacht am Kirchentor,', 'die Kinder singen leis im Chor.', 'Wer friert, der kommt herein geschwind,', 'weil drinnen Licht und Wärme _.'], ok: 'sind', no: ['warten', 'bleiben'] },
    { lines: ['Wir stapfen heim durch tiefen Schnee,', 'vorbei am zugefrornen See.', 'Ein jeder trägt sein Licht nach Haus,', 'und keine Kerze geht uns _.'], ok: 'aus', no: ['fort', 'ein'] }
  ]);
  put('minibuch', 'wk_wi04d', [
    { title: 'Die Glocke', e: '🔔', pages: ['Im Turm ist eine Glocke.', 'Sie ruft: Bim, bam!', 'Alle kommen zur Kapelle.'],
      q: { q: 'Wo ist die Glocke?', opts: ['im Turm', 'im Stall', 'im Wald'], ok: 0 } },
    { title: 'Der Engel', e: '👼', pages: ['Vor der Tür steht ein Engel.', 'Er ist aus Holz.', 'Er hält ein Licht.'],
      q: { q: 'Was hält der Engel?', opts: ['ein Brot', 'ein Licht', 'ein Buch'], ok: 1 } },
    { title: 'Die Kerze', e: '🕯️', pages: ['Die Kerze ist am Fenster.', 'Sie brennt hell.', 'Das Licht ist warm.'],
      q: { q: 'Wo ist die Kerze?', opts: ['am Fenster', 'im Schnee', 'am Baum'], ok: 0 } },
    { title: 'Im Schnee', e: '❄️', pages: ['Der Weg ist weiß.', '{name} geht zur Kapelle.', 'Dort singen alle ein Lied.'],
      q: { q: 'Wie ist der Weg?', opts: ['grün', 'weiß', 'nass'], ok: 1 } }
  ], [
    { title: 'Die kleine Kapelle', e: '⛪', pages: ['Am Waldrand steht eine kleine Kapelle.', 'Auf dem Dach liegt dicker Schnee.', 'Heute Abend läutet die Glocke lange.', 'Aus allen Häusern kommen Leute mit Laternen.'],
      q: { q: 'Was tragen die Leute?', opts: ['Laternen', 'Körbe', 'Schlitten'], ok: 0 } },
    { title: 'Das Licht im Fenster', e: '🕯️', pages: ['In der Nacht ist es draußen dunkel.', 'Aber im Fenster der Kapelle brennt eine Kerze.', 'Ein Wanderer sieht das Licht von weitem.', 'Nun findet er den Weg ins Dorf.'],
      q: { q: 'Was zeigt dem Wanderer den Weg?', opts: ['der Mond', 'das Licht im Fenster', 'ein Hund'], ok: 1 } },
    { title: 'Der Holzengel', e: '👼', pages: ['Der Großvater hat einen Engel geschnitzt.', 'Der Engel bekommt Flügel aus hellem Holz.', 'Er steht nun vor der Tür der Kapelle.', 'In den Händen hält er eine Kerze.'],
      q: { q: 'Wer hat den Engel geschnitzt?', opts: ['der Hirte', 'die Bäckerin', 'der Großvater'], ok: 2 } },
    { title: 'Das Lied', e: '🎵', pages: ['In der Kapelle ist es ganz still.', 'Dann fängt ein Kind leise an zu singen.', 'Nach und nach singen alle mit.', 'Das Lied klingt bis hinaus in den Schnee.'],
      q: { q: 'Wer fängt an zu singen?', opts: ['ein Kind', 'der Hirte', 'die Glocke'], ok: 0 } }
  ], [
    { title: 'Die Glocke im Turm', e: '🔔',
      pages: ['Hoch oben im Turm hängt die alte Glocke. Sie ist schwer und glänzt wie Gold.', 'Am Heiligen Abend zieht der Glöckner am langen Seil. Die Glocke beginnt zu schwingen.', 'Ihr Klang zieht über die verschneiten Dächer. Sogar die Hirten auf dem Feld hören ihn.', 'Da wissen alle: Jetzt beginnt die Weihnacht.'],
      q: { q: 'Wer zieht am Seil?', opts: ['der Glöckner', 'der Hirte', 'der Müller'], ok: 0 } },
    { title: 'Der Weg zur Kapelle', e: '🏮',
      pages: ['{name} geht mit der Laterne den Hügel hinauf. Der Schnee knirscht unter den Füßen.', 'Am Wegrand stehen zwei verschneite Tannen. Dazwischen leuchtet ein Engel aus Holz.', 'Die Tür der Kapelle steht offen. Drinnen brennen viele Kerzen.', '{name} stellt die Laterne dazu. Nun ist es noch ein wenig heller.'],
      q: { q: 'Was steht zwischen den Tannen?', opts: ['ein Schneemann', 'ein Engel aus Holz', 'ein Schlitten'], ok: 1 } },
    { title: 'Die Maus in der Kapelle', e: '🐭',
      pages: ['Unter der Bank in der Kapelle wohnt eine kleine Maus. Im Winter ist es dort kalt.', 'Am Weihnachtsabend kommen viele Menschen. Sie bringen Wärme und Lichter mit.', 'Ein Kind lässt ein Stück Lebkuchen fallen. Die Maus trägt es schnell in ihr Nest.', 'So feiert auch die kleine Maus ein Fest.'],
      q: { q: 'Was trägt die Maus in ihr Nest?', opts: ['eine Nuss', 'ein Stück Lebkuchen', 'eine Kerze'], ok: 1 } },
    { title: 'Das Licht geht nach Hause', e: '🕯️',
      pages: ['Wenn das Singen zu Ende ist, zündet jeder seine Kerze an der großen Kerze an.', 'Dann gehen alle langsam nach Hause. Jeder schützt die Flamme mit der Hand.', 'Von oben sieht das Dorf aus wie ein Sternenhimmel. Überall wandern kleine Lichter.', 'Zu Hause kommt das Licht auf den Tisch.'],
      q: { q: 'Womit schützt jeder die Flamme?', opts: ['mit dem Hut', 'mit einem Tuch', 'mit der Hand'], ok: 2 } }
  ]);

  C.story.push(
    { id: 'wk_wi04k1', sheet: 'wk_wi04', title: 'Der Weg zum Stall', need: 0,
      text: 'Es ist die Heilige Nacht. Die Hirten löschen ihr Feuer und nehmen ihre Stäbe. „Komm mit, {name}“, sagt der alte Hirte. „Der Stern ist stehen geblieben.“ {name} hält die kleine Laterne hoch und geht voran durch den Schnee. Hinter dem Hügel steht ein Stall aus Holz. Durch die Ritzen schimmert warmes Licht. Drinnen stehen ein Ochs und ein Esel. Zwischen ihnen liegt ein Kind in der Krippe, auf Heu und Stroh. Ganz leise treten die Hirten ein.' },
    { id: 'wk_wi04k2', sheet: 'wk_wi04', title: 'Ein Licht für alle', need: 4,
      text: 'Der jüngste Hirte legt sein Lamm neben die Krippe. {name} stellt die Laterne dazu. Ihr Licht fällt auf das schlafende Kind. Da beginnt oben in der Kapelle die Glocke zu läuten. Draußen an der Lichtertanne heben das Reh und der Hase die Köpfe. Aus allen Häusern kommen Menschen mit Kerzen den Hügel herauf. „Nimm dein Licht wieder mit, {name}“, sagt der alte Hirte leise. „Die Nächte sind noch lang.“ {name} nickt und trägt die Laterne behutsam durch den Schnee nach Hause.' }
  );
})(window.L = window.L || {});

/* ---- wk_wi01.js ---- */
/* Lieschen – Wochenkreis Winter, Woche 1 (1.–7.12.): Advent beginnt – Barbarazweige und Nikolaus.
 * Orte (Bilder: tools/blender/orte_vorschlag.md): a Der Adventskranz, b Die Barbarazweige, c Der Nikolaus,
 * d Die Stiefel vor der Tür. Roter Faden: Am Nikolausmorgen findet {name} im Stiefel eine kleine Laterne
 * und soll ihr Licht den ganzen Winter lang hüten.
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

  C.sheets.push({ id: 'wk_wi01', name: 'Barbarazweig und Nikolaus', book: 'Winter', season: 'winter', week: 1, color: '#8a5a4a' });
  C.wochen.wk_wi01 = {
    thema: 'Advent beginnt: Barbarazweige und Nikolaus',
    gruss: 'Der Advent hat begonnen. Am Kranz brennt die erste Kerze, und bald stellt jeder seine Stiefel vor die Tür.',
    vorschau: 'Bald beginnt der Advent. Dann brennt am Kranz die erste Kerze.',
    spruch: ['Ein Licht im Kranz, so klein und still,', 'ein Zweig, der bald erblühen will,', 'ein Stiefel vor der Tür bereit:', 'nun ist sie da, die Wartezeit.'],
    fund: { e: '🌿', t: 'Barbarazweig' },
    szene: 'Adventsabend im Schnee: vorn der Adventskranz auf grünem Moos mit zwei Kindern und einem Rotkehlchen, dahinter der Tisch mit den Barbarazweigen in der Vase und zwei Kerzen, in der Mitte der Nikolaus im roten Mantel mit Stab, Esel, Laterne, Sack und Apfelkorb, oben das verschneite Haus mit drei Stiefeln, Äpfeln, Nüssen und einer Kerze vor der Tür. Abendhimmel mit Mondsichel und Sternen.'
  };

  C.places.push(
    { id: 'wk_wi01a', sheet: 'wk_wi01', name: 'Der Adventskranz', acc: 'den Adventskranz', to: 'zum Adventskranz', dat: 'dem Adventskranz',
      unlock: 0, color: '#6f8a5c', mix: { raetsel: 3, wortfamilie: 3 },
      intro: 'Auf dem Moos liegt ein Kranz aus Tannenzweigen. Kerzen stecken darin, und eine brennt schon. Zwei Kinder und ein Rotkehlchen schauen in das kleine Licht.',
      outdoor: [
        'Such draußen Zweige, die auch im Winter grün bleiben. Wie viele verschiedene findest du?',
        'Geh am Abend hinaus und schau: In welchen Fenstern brennt schon ein Licht?',
        'Leg draußen aus Zapfen, Steinen oder Zweigen einen großen Kreis.',
        'Riech an einem Tannenzweig. Wonach duftet er?'
      ],
      hands: [
        'Leg aus grünen Zweigen, Wolle oder Papierstreifen einen Kranz auf den Tisch.',
        'Roll aus Bienenwachs vier kleine Kerzen für deinen Kranz.',
        'Zünde mit einem Erwachsenen die erste Kerze an und sprecht zusammen den Wochenspruch.'
      ],
      bild: 'Ein Adventskranz aus Tannengrün mit Kerzen, die mittlere brennt, auf einem grünen Moosfleck; daneben zwei Kinder aus Holz und ein Rotkehlchen.' },
    { id: 'wk_wi01b', sheet: 'wk_wi01', name: 'Die Barbarazweige', acc: 'die Barbarazweige', to: 'zu den Barbarazweigen', dat: 'den Barbarazweigen',
      unlock: 1, color: '#b07a8c', mix: { folge: 3, wortbild: 4 },
      intro: 'Auf einem kleinen Tisch steht eine Vase mit kahlen Zweigen. Sie wurden am Barbaratag vom Kirschbaum geschnitten. Wenn man sie gut pflegt, blühen sie zu Weihnachten.',
      outdoor: [
        'Schneide mit einem Erwachsenen am Barbaratag einen Zweig vom Kirschbaum oder von der Forsythie.',
        'Such an einem kahlen Baum die Knospen. Sind sie dick oder dünn?',
        'Fühl die Rinde von zwei verschiedenen Bäumen. Welche ist glatter?',
        'Schau dir einen Strauch genau an und zähl, wie viele Knospen an einem Zweig sitzen.'
      ],
      hands: [
        'Stell deinen Zweig in eine Vase mit lauwarmem Wasser an einen hellen Platz.',
        'Mal einen kahlen Zweig und dazu die Blüten, die bald kommen sollen.',
        'Gib deinem Barbarazweig alle paar Tage frisches Wasser und schau, was sich verändert.'
      ],
      bild: 'Ein kleiner Tisch mit rotem Tuch, darauf eine Vase mit Kirschzweigen voller weißer Knospen, daneben zwei brennende Kerzen und eine kleine Holzfigur mit weißer Mütze.' },
    { id: 'wk_wi01c', sheet: 'wk_wi01', name: 'Der Nikolaus', acc: 'den Nikolaus', to: 'zum Nikolaus', dat: 'dem Nikolaus',
      unlock: 3, color: '#b0473c', mix: { brief: 2, dialog: 4 },
      intro: 'Durch den Schnee kommt der Nikolaus in seinem roten Mantel. Er stützt sich auf einen langen Stab. Sein Esel trägt den Sack, und eine Laterne leuchtet ihnen den Weg.',
      outdoor: [
        'Stell am Abend vor dem Nikolaustag deine geputzten Stiefel vor die Tür.',
        'Geh in der Dämmerung hinaus und horch: Klingt irgendwo ein Glöckchen?',
        'Such Spuren im Schnee oder im Matsch. Sind es Spuren von Menschen oder von Tieren?',
        'Bring einem Nachbarn einen Apfel oder ein paar Nüsse, so wie der Nikolaus.'
      ],
      hands: [
        'Putz deine Stiefel blank, bis sie glänzen.',
        'Mal einen Nikolaus mit rotem Mantel, langem Stab und seinem Esel.',
        'Pack ein kleines Säckchen mit Nüssen und Äpfeln für jemanden, den du gern hast.'
      ],
      bild: 'Der Nikolaus im roten Mantel mit Stab, neben ihm ein Esel aus Holz, eine Laterne, ein Sack und ein Korb mit Äpfeln und Nüssen.' },
    { id: 'wk_wi01d', sheet: 'wk_wi01', name: 'Die Stiefel vor der Tür', acc: 'die Stiefel vor der Tür', to: 'zu den Stiefeln vor der Tür', dat: 'den Stiefeln vor der Tür',
      unlock: 5, color: '#8c6a4f', mix: { tu: 3, weg: 3 },
      intro: 'Vor dem verschneiten Haus stehen drei kleine Stiefel in einer Reihe: ein roter, ein blauer und ein gelber. Daneben liegen Äpfel und Nüsse. Eine Kerze hat in der Nacht Wache gehalten.',
      outdoor: [
        'Stapf in Stiefeln durch Schnee oder Matsch und schau dir deine Spuren an.',
        'Such draußen drei Dinge, die so klein sind, dass sie in einen Stiefel passen.',
        'Geh einmal ganz leise um das Haus herum, als wärst du der Nikolaus.',
        'Stell mit einem Erwachsenen ein Licht vor die Haustür, damit Besucher den Weg finden.'
      ],
      hands: [
        'Stell alle Stiefel und Schuhe im Haus der Größe nach in eine Reihe.',
        'Knack mit einem Erwachsenen ein paar Nüsse und teilt sie gerecht.',
        'Leg in jeden Schuh der Familie einen kleinen Gruß aus Papier.'
      ],
      bild: 'Ein verschneites Haus mit warm leuchtendem Fenster, davor drei Stiefel in Rot, Blau und Gelb, Äpfel, Nüsse und eine brennende Kerze.' }
  );

  /* ---- Der Adventskranz: Rätsel und Wortfamilien ---- */
  put('raetsel', 'wk_wi01a', [
    { lines: ['Ich bin rund und grün.', 'Ich habe vier Kerzen.', 'Im Advent liege ich auf dem Tisch.'], opts: [T('Kranz', '🌲'), T('Ball', '⚽'), T('Teller', '🍽️')], ok: 0 },
    { lines: ['Ich bin aus Wachs.', 'Oben habe ich einen Docht.', 'Wenn ich brenne, werde ich klein.'], opts: [T('Apfel', '🍎'), T('Kerze', '🕯️'), T('Stern', '⭐')], ok: 1 },
    { lines: ['Ich bin klein und braun.', 'Meine Schale ist hart.', 'Man muss mich knacken.'], opts: [T('Apfel', '🍎'), T('Pilz', '🍄'), T('Nuss', '🌰')], ok: 2 },
    { lines: ['Ich bin ein kleiner Vogel.', 'Meine Brust ist rot.', 'Ich singe auch im Winter.'], opts: [T('Rotkehlchen', '🐦'), T('Ente', '🦆'), T('Eule', '🦉')], ok: 0 },
    { lines: ['Ich bin grün und spitz.', 'Ich wachse an der Tanne.', 'Ich piekse ein bisschen.'], opts: [T('Blatt', '🍃'), T('Tannennadel', '🌲'), T('Moos', '🌿')], ok: 1 }
  ], [
    { lines: ['Jeden Sonntag im Advent wird eine von uns angezündet.', 'Erst brennt eine, dann zwei.', 'Am Ende brennen wir alle vier.'], opts: [T('Laternen', '🏮'), T('Sterne', '⭐'), T('Adventskerzen', '🕯️')], ok: 2 },
    { lines: ['Man hat mich aus grünen Zweigen gebunden.', 'In meiner Mitte ist ein Loch.', 'Im Advent trage ich die Kerzen.'], opts: [T('Korb', '🧺'), T('Kranz', '🌲'), T('Besen', '🧹')], ok: 1 },
    { lines: ['Ich hänge an der Tanne.', 'Ich bin braun und habe viele Schuppen.', 'In mir stecken kleine Samen.'], opts: [T('Tannenzapfen', '🌲'), T('Haselnuss', '🌰'), T('Apfel', '🍎')], ok: 0 },
    { lines: ['Ich bin warm und gelb.', 'Ich tanze oben auf der Kerze.', 'Wenn man pustet, bin ich fort.'], opts: [T('Wachs', '🕯️'), T('Wind', '🌬️'), T('Flamme', '🔥')], ok: 2 },
    { lines: ['Ich zähle die Tage bis Weihnachten.', 'Jeden Morgen öffnet man eine Tür an mir.', 'Hinter jeder Tür wartet ein Bild.'], opts: [T('Adventskalender', '📅'), T('Schrank', '🚪'), T('Briefkasten', '📫')], ok: 0 }
  ], [
    { lines: ['Ich bin aus vielen grünen Zweigen gebunden und habe weder Anfang noch Ende.', 'In der dunklen Zeit liege ich auf dem Tisch.', 'Woche für Woche wird es an mir heller.'], opts: [T('Blumenstrauß', '💐'), T('Adventskranz', '🌲'), T('Weidenkorb', '🧺')], ok: 1 },
    { lines: ['Ich bin ein Vogel, der im Winter nicht fortfliegt.', 'Wenn jemand im Garten gräbt, hüpfe ich ganz nah heran.', 'Meine Kehle leuchtet orangerot.'], opts: [T('Amsel', '🐦'), T('Storch', '🐦'), T('Rotkehlchen', '🐦')], ok: 2 },
    { lines: ['Ich werde aus dem Wachs der Bienen gemacht.', 'Wenn ich brenne, duftet die Stube ein wenig nach Honig.', 'Im Advent stehe ich auf dem Kranz.'], opts: [T('Bienenwachskerze', '🕯️'), T('Honigglas', '🍯'), T('Bienenkorb', '🐝')], ok: 0 },
    { lines: ['Ich bin vier Wochen lang und eine Zeit des Wartens.', 'In mir werden die Tage immer kürzer.', 'An meinem Ende steht das Weihnachtsfest.'], opts: [T('Sommerferien', '☀️'), T('Advent', '🕯️'), T('Fasching', '🎭')], ok: 1 },
    { lines: ['Ich wachse auf dem Waldboden und bin weich wie ein Kissen.', 'Auch im Winter bleibe ich grün.', 'Unter den Adventskranz legt man mich gern.'], opts: [T('Laub', '🍂'), T('Schnee', '❄️'), T('Moos', '🌿')], ok: 2 }
  ]);
  put('wortfamilie', 'wk_wi01a', [
    { stamm: 'licht', words: ['Licht', 'Lichter', 'Kerzenlicht', 'dicht'], ok: [0, 1, 2], e: '🕯️' },
    { stamm: 'kranz', words: ['Kranz', 'Kran', 'Kränze', 'Adventskranz'], ok: [0, 2, 3], e: '🌲' },
    { stamm: 'stern', words: ['Stirn', 'Stern', 'Sterne', 'Strohstern'], ok: [1, 2, 3], e: '⭐' },
    { stamm: 'tanne', words: ['Tanne', 'Tannen', 'Kanne', 'Tannenzweig'], ok: [0, 1, 3], e: '🌲' }
  ], [
    { stamm: 'brenn', words: ['brennen', 'Brunnen', 'brennt', 'Brennholz', 'Brett'], ok: [0, 2, 3], e: '🔥' },
    { stamm: 'wart', words: ['warten', 'Wartezeit', 'wärmen', 'erwarten'], ok: [0, 1, 3], e: '⏳' },
    { stamm: 'kerz', words: ['Kirsche', 'Kerze', 'Kerzen', 'Kerzenschein'], ok: [1, 2, 3], e: '🕯️' },
    { stamm: 'sing', words: ['singen', 'Singvogel', 'sinken', 'vorsingen'], ok: [0, 1, 3], e: '🎵' }
  ], [
    { stamm: 'grün', words: ['grün', 'Grund', 'Tannengrün', 'grünlich', 'grüßen'], ok: [0, 2, 3], e: '🌿' },
    { stamm: 'zünd', words: ['anzünden', 'Zunge', 'Zündholz', 'zündet', 'zehn'], ok: [0, 2, 3], e: '🔥' },
    { stamm: 'leucht', words: ['leuchten', 'Leute', 'Leuchtturm', 'leicht', 'beleuchtet', 'leuchtet'], ok: [0, 2, 4, 5], e: '💡' },
    { stamm: 'feier', words: ['Feuer', 'feiern', 'Feiertag', 'Feder', 'feierlich', 'Adventsfeier'], ok: [1, 2, 4, 5], e: '🎉' },
    { stamm: 'woche', words: ['Woche', 'Wolke', 'Wochenende', 'wöchentlich', 'Adventswoche'], ok: [0, 2, 3, 4], e: '📅' }
  ]);

  /* ---- Die Barbarazweige: Reihenfolge und Wortbilder ---- */
  put('folge', 'wk_wi01b', [
    { steps: ['Wir schneiden einen Zweig.', 'Wir stellen ihn ins Wasser.', 'Der Zweig blüht.'] },
    { steps: ['Der Zweig ist kahl.', 'Die Knospen werden dick.', 'Eine Blüte geht auf.'] },
    { steps: ['Ich hole eine Vase.', 'Ich fülle Wasser hinein.', 'Ich stelle den Zweig hinein.'] },
    { steps: ['Opa nimmt ein Streichholz.', 'Er zündet die Kerze an.', 'Nun brennt ein Licht.'] }
  ], [
    { steps: ['Am vierten Dezember ist Barbaratag.', 'Wir gehen zum Kirschbaum im Garten.', 'Wir schneiden ein paar Zweige ab.', 'Zu Hause kommen sie in eine Vase.'] },
    { steps: ['Die Zweige stehen im warmen Zimmer.', 'Nach einigen Tagen werden die Knospen dick.', 'Dann schaut etwas Weißes heraus.', 'An Weihnachten blühen die Zweige.'] },
    { steps: ['Das Wasser in der Vase ist alt.', 'Wir gießen es weg.', 'Wir füllen frisches Wasser ein.', 'Die Zweige können wieder trinken.'] },
    { steps: ['Im Frühling blüht der Kirschbaum.', 'Im Sommer hängen rote Kirschen an ihm.', 'Im Herbst fallen seine Blätter ab.', 'Im Winter steht er kahl im Schnee.'] },
    { steps: ['Wir legen ein rotes Tuch auf den Tisch.', 'Darauf stellen wir die Vase.', 'Neben die Vase kommen zwei Kerzen.', 'Am Abend zünden wir sie an.'] }
  ], [
    { steps: ['Zuerst schneidet der Großvater die Zweige mit einer scharfen Schere schräg an.', 'Danach legt er sie über Nacht in eine Wanne mit lauwarmem Wasser.', 'Am nächsten Morgen stellt er sie in eine Vase.', 'Die Vase bekommt einen hellen Platz am Fenster.'] },
    { steps: ['Draußen steht der Kirschbaum kahl in der Kälte.', 'Doch seine Knospen hat er schon im Sommer angelegt.', 'Im warmen Zimmer glauben die abgeschnittenen Zweige, der Frühling sei da.', 'Darum öffnen sie ihre Blüten mitten im Winter.'] },
    { steps: ['Vor langer Zeit wurde ein Mädchen namens Barbara in einen Turm gesperrt.', 'Auf dem Weg dorthin blieb ein Zweig an ihrem Kleid hängen.', 'Im Turm stellte sie ihn in einen Becher mit Wasser.', 'An einem dunklen Wintertag blühte der Zweig und schenkte ihr Mut.'] },
    { steps: ['Am Morgen des ersten Advents holen wir den Kranz aus der Kammer.', 'Wir stecken vier Kerzen hinein.', 'Am Abend zünden wir die erste Kerze an.', 'An jedem Sonntag danach kommt eine weitere Kerze dazu.'] },
    { steps: ['Anfang Dezember sind die Zweige noch ganz kahl.', 'Mitte Dezember zeigen sich kleine grüne Spitzen.', 'Kurz vor Weihnachten platzen die Knospen auf.', 'Am Heiligen Abend steht der Zweig in voller Blüte.'] }
  ]);
  put('wortbild', 'wk_wi01b', [
    { w: 'Zweig', opts: ['Zweig', 'Zwieg', 'Zweik'], e: '🌿' },
    { w: 'Vase', opts: ['Wase', 'Vase', 'Vasse'], e: '🏺' },
    { w: 'Knospe', opts: ['Knosbe', 'Kospe', 'Knospe'], e: '🌱' },
    { w: 'Kerze', opts: ['Kerze', 'Kärze', 'Kerse'], e: '🕯️' },
    { w: 'kahl', opts: ['kal', 'kahl', 'kaal'] }
  ], [
    { w: 'Kirschzweig', opts: ['Kirschzwieg', 'Kirschzweig', 'Kischzweig'], e: '🍒' },
    { w: 'Blüte', opts: ['Blüte', 'Blühte', 'Blüthe'], e: '🌸' },
    { w: 'Wasser', opts: ['Waser', 'Wassa', 'Wasser'], e: '💧' },
    { w: 'Advent', opts: ['Atvent', 'Advent', 'Advend'], e: '🕯️' },
    { w: 'Schere', opts: ['Schere', 'Scheere', 'Schäre'], e: '✂️' }
  ], [
    { w: 'Barbarazweig', opts: ['Barbarazweik', 'Babarazweig', 'Barbarazweig'], e: '🌿' },
    { w: 'Kirschblüte', opts: ['Kirschblüte', 'Kirschblühte', 'Kierschblüte'], e: '🌸' },
    { w: 'Fensterbank', opts: ['Fensterbang', 'Fensterbank', 'Fänsterbank'] },
    { w: 'Adventskranz', opts: ['Adventzkranz', 'Advendskranz', 'Adventskranz'], e: '🌲' },
    { w: 'blühen', opts: ['blühen', 'blüen', 'blüehen'], e: '🌸' }
  ]);

  /* ---- Der Nikolaus: Briefe und Gespräche ---- */
  put('brief', 'wk_wi01c', [
    { from: 'Der Nikolaus', text: 'Liebes Kind! Heute Nacht komme ich. Stell deine Stiefel vor die Tür. Dein Nikolaus',
      qs: [{ q: 'Wohin sollen die Stiefel?', opts: ['vor die Tür', 'auf das Dach', 'in den Schrank'], ok: 0 }] },
    { from: 'Der Esel', text: 'Hallo {name}! Ich trage den Sack. Er ist schwer. Hast du eine Möhre für mich?',
      qs: [{ q: 'Was möchte der Esel?', opts: ['eine Nuss', 'eine Möhre', 'einen Hut'], ok: 1 }] },
    { from: 'Die Oma', text: 'Hallo {name}! Ich habe Nüsse. Komm, wir knacken sie. Deine Oma',
      qs: [{ q: 'Was hat die Oma?', opts: ['Kerzen', 'Äpfel', 'Nüsse'], ok: 2 }] },
    { from: 'Der Nikolaus', text: 'Liebes Kind! Der Weg ist weit. Mein Esel ist müde. Bald sind wir bei dir.',
      qs: [{ q: 'Wer ist müde?', opts: ['der Esel', 'das Kind', 'der Hund'], ok: 0 }] }
  ], [
    { from: 'Der Nikolaus', text: 'Liebes Kind! In meinem Sack sind Äpfel, Nüsse und Lebkuchen. Ich komme in der Nacht, wenn alle schlafen. Vergiss die Stiefel nicht!',
      qs: [{ q: 'Wann kommt der Nikolaus?', opts: ['am Mittag', 'in der Nacht', 'am Morgen'], ok: 1 },
        { q: 'Was soll das Kind nicht vergessen?', opts: ['die Stiefel', 'die Mütze', 'den Schal'], ok: 0 }] },
    { from: 'Der alte Hirte', text: 'Hallo {name}! Heute Nacht habe ich den Nikolaus gesehen. Er ging mit seinem Esel über das Feld. Seine Laterne leuchtete hell.',
      qs: [{ q: 'Mit wem ging der Nikolaus über das Feld?', opts: ['mit einem Pferd', 'mit seinem Esel', 'mit dem Hirten'], ok: 1 }] },
    { from: 'Das Rotkehlchen', text: 'Hallo {name}! Ich wohne in der Hecke hinter dem Haus. Heute Nacht hat der Nikolaus Körner für mich gestreut. Danke, lieber Nikolaus!',
      qs: [{ q: 'Was hat der Nikolaus für das Rotkehlchen gestreut?', opts: ['Krümel', 'Rosinen', 'Körner'], ok: 2 }] },
    { from: 'Die Nachbarin', text: 'Hallo {name}! Heute Morgen lagen vor meiner Tür ein Apfel und drei Nüsse. Ich habe niemanden gesehen. War das wohl der Nikolaus?',
      qs: [{ q: 'Wie viele Nüsse lagen vor der Tür?', opts: ['zwei', 'drei', 'vier'], ok: 1 }] }
  ], [
    { from: 'Die Großmutter', text: 'Hallo {name}! Vor langer Zeit lebte in einer Stadt am Meer ein Bischof, der Nikolaus hieß. Er hatte ein gutes Herz und half den Armen. Oft legte er seine Gaben heimlich vor die Türen, damit ihm niemand danken musste. Darum stellen die Kinder bis heute ihre Stiefel vor die Tür.',
      qs: [{ q: 'Wem half Nikolaus?', opts: ['den Königen', 'den Armen', 'den Rittern'], ok: 1 },
        { q: 'Warum legte er die Gaben heimlich hin?', opts: ['Damit ihm niemand danken musste.', 'Weil er keine Zeit hatte.', 'Weil es draußen dunkel war.'], ok: 0 }] },
    { from: 'Der Nikolaus', text: 'Liebes Kind! Ich danke dir für die geputzten Stiefel und für die Möhre. Mein Esel hat sie gleich vor deiner Tür gefressen. In deinem Stiefel findest du etwas, das im Dunkeln leuchtet. Pass gut darauf auf, den ganzen Winter lang.',
      qs: [{ q: 'Wer hat die Möhre gefressen?', opts: ['der Nikolaus', 'das Rotkehlchen', 'der Esel'], ok: 2 },
        { q: 'Was liegt im Stiefel?', opts: ['etwas, das leuchtet', 'ein Paar Handschuhe', 'ein Brief'], ok: 0 }] },
    { from: 'Der Esel', text: 'Hallo {name}! Heute war ein langer Tag. Wir sind durch drei Dörfer gestapft, und der Sack wurde immer leichter. Am Abend hat mir der Nikolaus den Rücken gebürstet. Jetzt stehe ich im warmen Stall und kaue Heu.',
      qs: [{ q: 'Wo steht der Esel jetzt?', opts: ['auf dem Feld', 'vor der Kapelle', 'im warmen Stall'], ok: 2 },
        { q: 'Was hat der Nikolaus am Abend getan?', opts: ['Er hat dem Esel den Rücken gebürstet.', 'Er hat Plätzchen gebacken.', 'Er hat einen Brief geschrieben.'], ok: 0 }] },
    { from: 'Der Großvater', text: 'Hallo {name}! Als ich klein war, habe ich am Nikolausabend kaum geschlafen. Ich lag im Bett und horchte auf Schritte im Schnee. Am Morgen lagen in meinem Stiefel ein Apfel, ein paar Nüsse und eine kleine Holzfigur. Die Figur habe ich heute noch.',
      qs: [{ q: 'Was hat der Großvater heute noch?', opts: ['den Apfel', 'die Holzfigur', 'den Stiefel'], ok: 1 }] }
  ]);
  put('dialog', 'wk_wi01c', [
    { figs: [T('Nikolaus', '🎅'), T('Kind', '🧒')], lines: [{ s: 'Wer klopft da?', f: 1 }, { s: 'Ich bin der Nikolaus.', f: 0 }] },
    { figs: [T('Nikolaus', '🎅'), T('Esel', '🐴')], lines: [{ s: 'Komm, Esel, wir gehen los.', f: 0 }, { s: 'I-a! Der Sack ist schwer.', f: 1 }] },
    { figs: [T('Kind', '🧒'), T('Oma', '👵')], lines: [{ s: 'Oma, mein Stiefel ist voll!', f: 0 }, { s: 'Was ist denn darin?', f: 1 }] },
    { figs: [T('Esel', '🐴'), T('Kind', '🧒')], lines: [{ s: 'I-a! Hast du eine Möhre für mich?', f: 0 }, { s: 'Ja, hier, lieber Esel.', f: 1 }] },
    { figs: [T('Nikolaus', '🎅'), T('Rotkehlchen', '🐦')], lines: [{ s: 'Hier sind Körner für dich.', f: 0 }, { s: 'Piep! Danke!', f: 1 }] }
  ], [
    { figs: [T('Nikolaus', '🎅'), T('Kind', '🧒')],
      lines: [{ s: 'Guten Abend, Nikolaus!', f: 1 }, { s: 'Guten Abend. Hast du deine Stiefel geputzt?', f: 0 }, { s: 'Ja, sie glänzen wie neu.', f: 1 }] },
    { figs: [T('Kind', '🧒'), T('Großvater', '👴')],
      lines: [{ s: 'Opa, warum hat der Nikolaus einen Stab?', f: 0 }, { s: 'Damit er im Schnee nicht ausrutscht.', f: 1 }, { s: 'Dann braucht er ihn wirklich.', f: 0 }] },
    { figs: [T('Esel', '🐴'), T('Nikolaus', '🎅')],
      lines: [{ s: 'Nikolaus, mir ist kalt an den Ohren.', f: 0 }, { s: 'Ich lege dir meinen Schal um.', f: 1 }, { s: 'I-a, jetzt ist mir warm.', f: 0 }] },
    { figs: [T('Nachbarin', '👩'), T('Kind', '🧒')],
      lines: [{ s: 'Hast du den Nikolaus gesehen?', f: 0 }, { s: 'Nein, ich habe tief geschlafen.', f: 1 }, { s: 'Aber er war da. Schau in deinen Stiefel!', f: 0 }] },
    { figs: [T('Nikolaus', '🎅'), T('Hirte', '👨‍🌾')],
      lines: [{ s: 'Guten Abend, Hirte. Geht es hier ins Dorf?', f: 0 }, { s: 'Ja, gleich hinter dem Hügel.', f: 1 }, { s: 'Danke. Hier ist ein Apfel für dich.', f: 0 }] }
  ], [
    { figs: [T('Kind', '🧒'), T('Nikolaus', '🎅')],
      lines: [{ s: 'Nikolaus, wohin gehst du heute noch?', f: 0 }, { s: 'In das Dorf hinter dem Wald. Dort warten viele Stiefel.', f: 1 }, { s: 'Darf ich dir mit der Laterne den Weg leuchten?', f: 0 }, { s: 'Gern, aber nur bis zum Waldrand. Dann gehst du nach Hause.', f: 1 }] },
    { figs: [T('Großmutter', '👵'), T('Kind', '🧒')],
      lines: [{ s: 'Weißt du, woher der Nikolaus seine Äpfel hat?', f: 0 }, { s: 'Vielleicht aus einem großen Garten im Himmel?', f: 1 }, { s: 'Er hat sie im Herbst gesammelt, genau wie wir.', f: 0 }, { s: 'Dann helfe ich nächstes Jahr beim Sammeln.', f: 1 }] },
    { figs: [T('Esel', '🐴'), T('Nikolaus', '🎅')],
      lines: [{ s: 'Nikolaus, der Sack wird immer leichter.', f: 0 }, { s: 'Das ist gut so. Jedes Haus hat etwas bekommen.', f: 1 }, { s: 'Bleibt am Ende auch etwas für mich übrig?', f: 0 }, { s: 'Ja, eine ganze Möhre und ein Bündel Heu.', f: 1 }] },
    { figs: [T('Nikolaus', '🎅'), T('Kind', '🧒'), T('Esel', '🐴')],
      lines: [{ s: 'In meinem Sack ist noch eine kleine Laterne.', f: 0 }, { s: 'Oh, wie schön sie leuchtet!', f: 1 }, { s: 'I-a, nimm sie, dann findest du im Dunkeln heim.', f: 2 }, { s: 'Danke, ich passe gut auf ihr Licht auf.', f: 1 }] }
  ]);

  /* ---- Die Stiefel vor der Tür: Aufträge und Wege ---- */
  put('tu', 'wk_wi01d', [
    { s: 'Tipp auf den Stiefel.',
      things: [M('socke', '🧦', 'Socke'), M('stiefel', '👢', 'Stiefel'), M('schal', '🧣', 'Schal')], ans: { tap: 'stiefel' } },
    { s: 'Leg den Apfel in den Stiefel.',
      things: [M('apfel', '🍎', 'Apfel'), M('stein', 'svg:stein', 'Stein')],
      targets: [M('stiefel', '👢', 'Stiefel'), M('korb', '🧺', 'Korb')], ans: { drag: 'apfel', to: 'stiefel' } },
    { s: 'Leg die Nuss in den Korb.',
      things: [M('kerze', '🕯️', 'Kerze'), M('nuss', '🌰', 'Nuss')],
      targets: [M('stiefel', '👢', 'Stiefel'), M('korb', '🧺', 'Korb')], ans: { drag: 'nuss', to: 'korb' } },
    { s: 'Tipp auf die Kerze.',
      things: [M('apfel', '🍎', 'Apfel'), M('stern', '⭐', 'Stern'), M('kerze', '🕯️', 'Kerze')], ans: { tap: 'kerze' } },
    { s: 'Gib dem Esel die Möhre.',
      things: [M('moehre', '🥕', 'Möhre'), M('nuss', '🌰', 'Nuss')],
      targets: [M('katze', '🐈', 'Katze'), M('esel', '🐴', 'Esel')], ans: { drag: 'moehre', to: 'esel' } }
  ], [
    { s: 'Tipp auf den kleinen Stiefel.',
      things: [{ id: 'gross', e: '👢', label: 'Stiefel', size: 1.3 }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'klein', e: '👢', label: 'Stiefel', size: 0.7 }], ans: { tap: 'klein' } },
    { s: 'Der Nikolaus füllt den Stiefel. Leg die Mandarine hinein.',
      things: [M('schal', '🧣', 'Schal'), M('mandarine', '🍊', 'Mandarine')],
      targets: [M('stiefel', '👢', 'Stiefel'), M('tuer', '🚪', 'Tür')], ans: { drag: 'mandarine', to: 'stiefel' } },
    { s: 'Die Kerze soll vor das Haus. Zieh sie zum Haus.',
      things: [M('kerze', '🕯️', 'Kerze'), M('nuss', '🌰', 'Nuss')],
      targets: [M('tanne', '🌲', 'Tanne'), M('haus', '🏠', 'Haus')], ans: { drag: 'kerze', to: 'haus' } },
    { s: 'Tipp auf den großen Apfel.',
      things: [{ id: 'klein', e: '🍎', label: 'Apfel', size: 0.7 }, { id: 'nuss', e: '🌰', label: 'Nuss', size: 1.3 }, { id: 'gross', e: '🍎', label: 'Apfel', size: 1.3 }], ans: { tap: 'gross' } },
    { s: 'Der Esel hat Durst. Bring ihm das Wasser.',
      things: [M('brot', '🍞', 'Brot'), M('wasser', '💧', 'Wasser')],
      targets: [M('esel', '🐴', 'Esel'), M('stiefel', '👢', 'Stiefel')], ans: { drag: 'wasser', to: 'esel' } }
  ], [
    { s: 'Der Apfel gehört nicht in den Korb, sondern in den Stiefel. Leg ihn richtig hin.',
      things: [M('apfel', '🍎', 'Apfel'), M('nuss', '🌰', 'Nuss')],
      targets: [M('korb', '🧺', 'Korb'), M('stiefel', '👢', 'Stiefel')], ans: { drag: 'apfel', to: 'stiefel' } },
    { s: 'Der Nikolaus hat noch eine Nuss übrig. Leg sie nicht in den Stiefel, sondern in den Korb.',
      things: [M('nuss', '🌰', 'Nuss'), M('apfel', '🍎', 'Apfel')],
      targets: [M('stiefel', '👢', 'Stiefel'), M('korb', '🧺', 'Korb')], ans: { drag: 'nuss', to: 'korb' } },
    { s: 'In der Nacht ist es draußen dunkel. Tipp auf das, was den Weg erhellt.',
      things: [M('stiefel', '👢', 'Stiefel'), M('laterne', '🏮', 'Laterne'), M('nuss', '🌰', 'Nuss')], ans: { tap: 'laterne' } },
    { s: 'Das Rotkehlchen friert im Schnee. Es pickt gern Körner. Bring ihm sein Futter.',
      things: [M('moehre', '🥕', 'Möhre'), M('koerner', '🌾', 'Körner')],
      targets: [M('esel', '🐴', 'Esel'), M('vogel', '🐦', 'Rotkehlchen')], ans: { drag: 'koerner', to: 'vogel' } },
    { s: 'Tipp weder auf den Apfel noch auf die Nuss, sondern auf den Stiefel.',
      things: [M('apfel', '🍎', 'Apfel'), M('stiefel', '👢', 'Stiefel'), M('nuss', '🌰', 'Nuss')], ans: { tap: 'stiefel' } }
  ]);
  put('weg', 'wk_wi01d', [
    { text: 'Geh zum Haus. Dann geh zur Tanne.',
      marks: [M('haus', '🏠', 'Haus'), M('tanne', '🌲', 'Tanne'), M('esel', '🐴', 'Esel'), M('baum', '🌳', 'Baum')], order: ['haus', 'tanne'] },
    { text: 'Geh zum Esel. Dann geh zum Stall.',
      marks: [M('esel', '🐴', 'Esel'), M('stall', '🐮', 'Stall'), M('tor', '🚪', 'Tor'), M('kerze', '🕯️', 'Kerze')], order: ['esel', 'stall'] },
    { text: 'Geh zur Kerze. Dann geh zum Stiefel.',
      marks: [M('kerze', '🕯️', 'Kerze'), M('stiefel', '👢', 'Stiefel'), M('nuss', '🌰', 'Nuss'), M('haus', '🏠', 'Haus')], order: ['kerze', 'stiefel'] },
    { text: 'Geh zur Tanne. Dann geh zum Schlitten.',
      marks: [M('brunnen', '⛲', 'Brunnen'), M('haus', '🏠', 'Haus'), M('tanne', '🌲', 'Tanne'), M('schlitten', '🛷', 'Schlitten')], order: ['tanne', 'schlitten'] }
  ], [
    { text: 'Der Nikolaus geht erst zur Mühle, dann zum Bäcker und dann zur Schule.',
      marks: [M('muehle', '🌾', 'Mühle'), M('baecker', '🥨', 'Bäcker'), M('schule', '🏫', 'Schule'), M('kapelle', '⛪', 'Kapelle'), M('brunnen', '⛲', 'Brunnen')], order: ['muehle', 'baecker', 'schule'] },
    { text: 'Zuerst geht der Esel zum Brunnen. Dann trinkt er am Bach. Zuletzt ruht er im Stall.',
      marks: [M('brunnen', '⛲', 'Brunnen'), M('bach', '🏞️', 'Bach'), M('stall', '🐮', 'Stall'), M('wiese', '🌼', 'Wiese'), M('tor', '🚪', 'Tor')], order: ['brunnen', 'bach', 'stall'] },
    { text: 'Bring den Apfel erst zur Oma, dann zum Opa und dann zum Hirten.',
      marks: [M('oma', '👵', 'Oma'), M('opa', '👴', 'Opa'), M('hirte', '👨‍🌾', 'Hirte'), M('katze', '🐈', 'Katze'), M('hund', '🐕', 'Hund')], order: ['oma', 'opa', 'hirte'] },
    { text: 'Geh mit der Laterne zum Tor. Danach gehst du zur Tanne und dann zum Haus.',
      marks: [M('tor', '🚪', 'Tor'), M('tanne', '🌲', 'Tanne'), M('haus', '🏠', 'Haus'), M('brunnen', '⛲', 'Brunnen'), M('schlitten', '🛷', 'Schlitten')], order: ['tor', 'tanne', 'haus'] }
  ], [
    { text: 'Bevor der Nikolaus zum Haus mit den Stiefeln geht, füttert er den Esel an der Krippe. Zuletzt stellt er die Laterne an den Brunnen.',
      marks: [M('haus', '🏠', 'Haus'), M('krippe', '🌾', 'Krippe'), M('brunnen', '⛲', 'Brunnen'), M('tanne', '🌲', 'Tanne'), M('tor', '🚪', 'Tor')], order: ['krippe', 'haus', 'brunnen'] },
    { text: 'Der Nikolaus klopft zuerst beim Müller an, danach bei der Bäckerin. Den Hirten besucht er ganz zum Schluss.',
      marks: [M('muehle', '🌾', 'Müller'), M('baeckerin', '🥨', 'Bäckerin'), M('hirte', '👨‍🌾', 'Hirte'), M('wald', '🌲', 'Wald'), M('kapelle', '⛪', 'Kapelle')], order: ['muehle', 'baeckerin', 'hirte'] },
    { text: 'Geh nicht zuerst zur Kapelle. Geh erst über die Brücke, dann zur Kapelle und zuletzt zum Schneemann.',
      marks: [M('kapelle', '⛪', 'Kapelle'), M('bruecke', '🌉', 'Brücke'), M('schneemann', '⛄', 'Schneemann'), M('tanne', '🌲', 'Tanne'), M('haus', '🏠', 'Haus')], order: ['bruecke', 'kapelle', 'schneemann'] },
    { text: 'Der Esel hat Hunger. Führ ihn zuerst zur Heuraufe, danach zum Wassertrog. Erst dann darf er in den warmen Stall.',
      marks: [M('heu', '🌾', 'Heuraufe'), M('trog', '💧', 'Wassertrog'), M('stall', '🐮', 'Stall'), M('tanne', '🌲', 'Tanne'), M('tor', '🚪', 'Tor')], order: ['heu', 'trog', 'stall'] }
  ]);

  C.story.push(
    { id: 'wk_wi01k1', sheet: 'wk_wi01', title: 'Die Stiefel vor der Tür', need: 0,
      text: 'Heute ist der Abend vor dem Nikolaustag. {name} putzt die Stiefel, bis sie glänzen, und stellt sie vor die Tür. Am Adventskranz brennt die erste Kerze. Auf dem Tisch stehen die Barbarazweige in ihrer Vase. Noch sind sie kahl, aber die Knospen sind schon dick. Draußen fällt leise der Schnee. „Ob er wohl kommt?“, fragt {name}. Die Großmutter lächelt nur und löscht das Licht.' },
    { id: 'wk_wi01k2', sheet: 'wk_wi01', title: 'Die kleine Laterne', need: 4,
      text: 'Mitten in der Nacht klingt draußen ein Glöckchen. Leise schleicht {name} ans Fenster. Im Schnee steht ein Esel mit einem Sack auf dem Rücken. Daneben bückt sich eine Gestalt im roten Mantel über die Stiefel. Dann sind beide zwischen den Tannen verschwunden. Am Morgen liegen Äpfel und Nüsse in den Stiefeln. Und im roten Stiefel steckt eine kleine Laterne aus Holz und Glas. „Die ist für dich“, sagt die Großmutter. „Hüte ihr Licht gut, den ganzen Winter lang.“' }
  );
})(window.L = window.L || {});

/* ---- wk_wi02.js ---- */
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
        'Geh mit einem Erwachsenen am frühen Morgen hinaus, wenn es noch dunkel ist. Wo siehst du schon ein Licht?',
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

/* ---- wk_wi05.js ---- */
/* Woche 5 (29.12.–4.1.) – Raunächte und Neujahr: Sternennacht, Glocken, Wünsche.
 * Orte (Bild): Der Glockenturm, Der Sternenweiher, Der Wunschbaum, Das Neujahrstor.
 * Roter Faden: {name} trägt die kleine Laterne durch die zwölf stillen Nächte; der helle Stern
 * aus der längsten Nacht steht noch immer am Himmel und „wartet auf jemanden“ (Woche 6: die Könige).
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

  C.sheets.push({ id: 'wk_wi05', name: 'Die Raunächte', book: 'Winter', season: 'winter', week: 5, color: '#4a5a86' });
  C.wochen.wk_wi05 = {
    thema: 'Raunächte und Neujahr: Sternennacht, Glocken, Wünsche',
    gruss: 'Diese Woche sind die stillen Raunächte. Um Mitternacht läutet die Glocke das neue Jahr ein.',
    vorschau: 'Bald läuten die Glocken das neue Jahr ein. Am Wunschbaum flattern die Wünsche.',
    spruch: ['Zwölf stille Nächte, Stern um Stern,', 'die Glocke ruft von nah und fern.', 'Das alte Jahr geht sacht zur Ruh,', 'das neue Jahr kommt leis dazu.'],
    fund: { e: '🔔', t: 'Glöckchen' },
    szene: 'Sternennacht im Schnee: vorn der helle Glockenturm mit rotem Dach und goldener Glocke, davor eine Kerze, eine zweite Glocke und zwei Figuren; rechts der zugefrorene Sternenweiher mit Schwan, Laterne und zwei goldenen Sternen; in der Mitte der kahle Wunschbaum mit gelben Wunschkugeln, bunten Wimpeln und einer Kerze; oben das Neujahrstor aus Tannengrün mit zwei Laternen, Kerzen, einem kleinen Glücksschwein und weißen Christrosen. Mondsichel und Sterne am tiefblauen Himmel.'
  };

  C.places.push(
    { id: 'wk_wi05a', sheet: 'wk_wi05', name: 'Der Glockenturm', acc: 'den Glockenturm', to: 'zum Glockenturm', dat: 'dem Glockenturm',
      unlock: 0, color: '#a5574a', mix: { schlange: 3, wortfamilie: 3 },
      intro: 'Mitten im Dorf steht der Glockenturm mit dem roten Dach. Oben im Fenster glänzt die goldene Glocke. Heute um Mitternacht läutet sie das neue Jahr ein.',
      outdoor: [
        'Horch in der Silvesternacht oder am Neujahrsmorgen hinaus. Hörst du irgendwo Glocken läuten?',
        'Such draußen den höchsten Turm oder das höchste Dach, das du sehen kannst.',
        'Klopf mit einem Stöckchen an einen Zaun, an einen Stein und an einen Eimer. Was klingt am hellsten?',
        'Geh am Neujahrstag einen kleinen Weg, den du noch nie gegangen bist.'
      ],
      hands: [
        'Häng drei Löffel an eine Schnur und lass sie sacht aneinanderklingen wie kleine Glocken.',
        'Füll Gläser verschieden hoch mit Wasser und klopf vorsichtig mit einem Löffel daran.',
        'Mal mit Wachsfarben eine große goldene Glocke in einem hohen Turm.'
      ],
      bild: 'Ein heller Glockenturm mit rotem Dach und goldener Glocke im Fenster, davor eine zweite Glocke im Schnee, eine Kerze, ein Erwachsener im blauen Mantel und ein Kind.' },
    { id: 'wk_wi05b', sheet: 'wk_wi05', name: 'Der Sternenweiher', acc: 'den Sternenweiher', to: 'zum Sternenweiher', dat: 'dem Sternenweiher',
      unlock: 1, color: '#5d7fa6', mix: { praep: 4, raus: 3 },
      intro: 'Der Weiher ist zugefroren und glatt wie ein Spiegel. Zwei goldene Sterne liegen am Ufer, als wären sie vom Himmel gefallen. Ein weißer Schwan schaut ihnen zu.',
      outdoor: [
        'Such draußen eine gefrorene Pfütze. Spiegelt sich der Himmel darin?',
        'Schau an einem klaren Abend zum Himmel. Findest du einen Stern, der funkelt und flackert?',
        'Geh mit einem Erwachsenen zu einem Teich oder Bach. Aufs Eis gehst du nur, wenn ein Erwachsener es erlaubt.',
        'Stell eine Schale mit Wasser hinaus und schau am nächsten Morgen nach, ob sie gefroren ist.'
      ],
      hands: [
        'Schneide aus gelbem Papier einen Stern mit fünf Zacken.',
        'Stell mit einem Erwachsenen ein Teelicht im Glas vor einen Spiegel. Wie viele Lichter siehst du jetzt?',
        'Falte aus weißem Papier ein kleines Schiff und lass es auf einer Schüssel Wasser schwimmen.'
      ],
      bild: 'Ein zugefrorener Weiher, am Ufer zwei Holzfiguren mit roter und blauer Mütze, zwei goldene Sterne, ein weißer Schwan und eine Laterne.' },
    { id: 'wk_wi05c', sheet: 'wk_wi05', name: 'Der Wunschbaum', acc: 'den Wunschbaum', to: 'zum Wunschbaum', dat: 'dem Wunschbaum',
      unlock: 3, color: '#c59a3a', mix: { brief: 2, legen: 4 },
      intro: 'An dem kahlen Baum hängen kleine goldene Kugeln, und davor flattern bunte Wimpel. Jede Kugel ist ein guter Wunsch für das neue Jahr. Unter dem Baum brennt eine Kerze.',
      outdoor: [
        'Such draußen einen kahlen Baum und schau dir seine Äste genau an. Wie viele kannst du zählen?',
        'Bind mit einem Erwachsenen ein Band oder einen Wollfaden an einen Zweig. Denk dabei an einen guten Wunsch.',
        'Leg deine Hand auf die Rinde eines Baumes und flüstere ihm einen Wunsch für das neue Jahr zu.',
        'Schau nach, ob an den kahlen Zweigen schon kleine Knospen sitzen.'
      ],
      hands: [
        'Schneide aus buntem Papier kleine Wimpel und fädle sie auf eine Schnur.',
        'Mal auf einen Zettel ein Bild von deinem Wunsch für das neue Jahr und roll ihn zusammen.',
        'Knete aus Bienenwachs kleine goldene Kugeln.'
      ],
      bild: 'Ein kahler Baum mit gelben Kugeln an den Zweigen, davor eine Leine mit bunten Wimpeln, eine Kerze und zwei Figuren mit Mützen.' },
    { id: 'wk_wi05d', sheet: 'wk_wi05', name: 'Das Neujahrstor', acc: 'das Neujahrstor', to: 'zum Neujahrstor', dat: 'dem Neujahrstor',
      unlock: 5, color: '#6f8f5a', mix: { folge: 3, vers: 3 },
      intro: 'Oben am Waldrand steht ein Tor aus Tannengrün. Daran hängen zwei Laternen. Davor blühen weiße Christrosen im Schnee, und ein kleines Glücksschwein wartet auf das neue Jahr.',
      outdoor: [
        'Such draußen zwei Bäume oder Pfosten, die wie ein Tor beieinanderstehen. Geh langsam hindurch.',
        'Schau, ob irgendwo eine Blume im Schnee blüht. Manche Blumen blühen mitten im Winter.',
        'Sammle draußen ein paar abgefallene Tannenzweige für einen kleinen Kranz.',
        'Stell dich am Neujahrsmorgen ans Fenster und schau, wie das neue Jahr draußen aussieht.'
      ],
      hands: [
        'Bieg einen biegsamen Zweig zu einem kleinen Bogen und stell ihn als Tor auf den Tisch.',
        'Forme aus rosa Knete oder Bienenwachs ein kleines Glücksschwein.',
        'Leg aus Tannenzweigen und Zapfen ein Tor und lass ein Spieltier hindurchgehen.'
      ],
      bild: 'Ein Bogen aus Tannengrün mit weißen und gelben Kugeln und zwei Laternen, davor zwei brennende Kerzen, ein kleines rosa Schwein und weiße Christrosen.' }
  );

  /* ---- Der Glockenturm: Wortschlangen und Wortfamilien ---- */
  put('schlange', 'wk_wi05a', [
    { s: 'Die Glocke ist aus Gold.' },
    { s: 'Der Turm ist hoch.' },
    { s: 'Oma hört die Glocke.' },
    { s: 'Das Jahr ist neu.' },
    { s: 'Im Turm brennt Licht.' }
  ], [
    { s: 'Um Mitternacht läutet die Glocke.' },
    { s: 'Der Glöckner zieht am Seil.' },
    { s: 'Wir wünschen uns ein gutes Jahr.' },
    { s: 'Die Glocke schwingt hin und her.' },
    { s: 'Das Turmdach ist rot wie Rost.' }
  ], [
    { s: 'Zum neuen Jahr läuten alle Glocken im Tal.' },
    { s: 'Der alte Glöckner steigt die steile Treppe hinauf.' },
    { s: 'Das Läuten klingt weit über die verschneiten Felder.' },
    { s: 'Zwölfmal schlägt die Turmuhr in der Silvesternacht.' },
    { s: 'Nach dem letzten Glockenschlag ist das neue Jahr da.' }
  ]);
  put('wortfamilie', 'wk_wi05a', [
    { stamm: 'glock', words: ['Glocke', 'Glöckchen', 'Glockenturm', 'Socke'], ok: [0, 1, 2], e: '🔔' },
    { stamm: 'turm', words: ['Turm', 'Türme', 'Turmuhr', 'Wurm'], ok: [0, 1, 2] },
    { stamm: 'stern', words: ['Stern', 'Sterne', 'Sternchen', 'Stein'], ok: [0, 1, 2], e: '⭐' },
    { stamm: 'jahr', words: ['Jacke', 'Jahr', 'Neujahr', 'Jahre'], ok: [1, 2, 3] },
    { stamm: 'licht', words: ['Licht', 'Lied', 'Lichter', 'Kerzenlicht'], ok: [0, 2, 3], e: '🕯️' }
  ], [
    { stamm: 'läut', words: ['läuten', 'Geläut', 'Leute', 'Glockenläuten'], ok: [0, 1, 3], e: '🔔' },
    { stamm: 'wunsch', words: ['Wunsch', 'wünschen', 'Wunschbaum', 'Wurst'], ok: [0, 1, 2], e: '🌟' },
    { stamm: 'feier', words: ['Feuer', 'feiern', 'Feier', 'Feiertag'], ok: [1, 2, 3], e: '🎉' },
    { stamm: 'schlag', words: ['schlagen', 'Glockenschlag', 'Schlange', 'Schläge'], ok: [0, 1, 3] },
    { stamm: 'nacht', words: ['Nacht', 'Nächte', 'Nachbar', 'Mitternacht'], ok: [0, 1, 3], e: '🌃' }
  ], [
    { stamm: 'neu', words: ['Neujahr', 'erneuern', 'Neuschnee', 'Nebel', 'Neuigkeit', 'Nest'], ok: [0, 1, 2, 4] },
    { stamm: 'glück', words: ['Glück', 'glücklich', 'Glocke', 'Glücksschwein', 'Lücke', 'beglückt'], ok: [0, 1, 3, 5], e: '🍀' },
    { stamm: 'kling', words: ['klingen', 'Klinke', 'Klingel', 'klingeln', 'Klee'], ok: [0, 2, 3], e: '🔔' },
    { stamm: 'feuer', words: ['Lagerfeuer', 'Feder', 'Feuerstelle', 'teuer', 'Feuerholz', 'feuerrot'], ok: [0, 2, 4, 5], e: '🔥' },
    { stamm: 'wach', words: ['wachen', 'Wachs', 'aufwachen', 'wach', 'Wachtel', 'Nachtwache'], ok: [0, 2, 3, 5] }
  ]);

  /* ---- Der Sternenweiher: Lagewörter und Was passt nicht? ---- */
  put('praep', 'wk_wi05b', [
    { s: 'Der Schwan ist auf dem Eis.', obj: T('Schwan', '🦢'), ref: T('Eis', '🧊'), ok: 'auf', opts: ['auf', 'unter', 'neben'] },
    { s: 'Der Fisch ist unter dem Eis.', obj: T('Fisch', '🐟'), ref: T('Eis', '🧊'), ok: 'unter', opts: ['unter', 'auf', 'hinter'] },
    { s: 'Der Stern ist über dem Schwan.', obj: T('Stern', '⭐'), ref: T('Schwan', '🦢'), ok: 'über', opts: ['über', 'unter', 'neben'] },
    { s: 'Die Ente ist neben dem Schwan.', obj: T('Ente', '🦆'), ref: T('Schwan', '🦢'), ok: 'neben', opts: ['neben', 'auf', 'unter'] },
    { s: 'Das Kind steht vor dem Baum.', obj: T('Kind', '🧒'), ref: T('Baum', '🌲'), ok: 'vor', opts: ['vor', 'auf', 'über'] }
  ], [
    { s: 'Der goldene Stern liegt neben der Laterne.', obj: T('Stern', '⭐'), ref: T('Laterne', '🏮'), ok: 'neben', opts: ['neben', 'in', 'über'] },
    { s: 'Der Hase hockt hinter der Tanne.', obj: T('Hase', '🐇'), ref: T('Tanne', '🌲'), ok: 'hinter', opts: ['hinter', 'auf', 'über'] },
    { s: 'Die Kinder stehen zwischen den Sternen.', obj: T('Kinder', '🧒'), ref: T('Sterne', '⭐'), ok: 'zwischen', opts: ['zwischen', 'unter', 'auf'] },
    { s: 'Die Kerze steht in der Laterne.', obj: T('Kerze', '🕯️'), ref: T('Laterne', '🏮'), ok: 'in', opts: ['in', 'neben', 'unter'] },
    { s: 'Eine Eule fliegt über den Weiher.', obj: T('Eule', '🦉'), ref: T('Weiher', '🧊'), ok: 'über', opts: ['über', 'unter', 'vor'] }
  ], [
    { s: 'Der kleine Fisch schwimmt langsam unter der dicken Eisdecke.', obj: T('Fisch', '🐟'), ref: T('Eisdecke', '🧊'), ok: 'unter', opts: ['unter', 'auf', 'neben'] },
    { s: 'Am Ufer steht die Laterne zwischen zwei verschneiten Tannen.', obj: T('Laterne', '🏮'), ref: T('Tannen', '🌲'), ok: 'zwischen', opts: ['zwischen', 'hinter', 'vor'] },
    { s: 'Die Ente watschelt vorsichtig hinter dem großen Schwan her.', obj: T('Ente', '🦆'), ref: T('Schwan', '🦢'), ok: 'hinter', opts: ['hinter', 'vor', 'auf'] },
    { s: 'Hoch am Himmel steht der Mond über dem gefrorenen Weiher.', obj: T('Mond', '🌙'), ref: T('Weiher', '🧊'), ok: 'über', opts: ['über', 'unter', 'neben'] },
    { s: 'Der Schal ist vom Hals gerutscht und liegt jetzt auf dem Eis.', obj: T('Schal', '🧣'), ref: T('Eis', '🧊'), ok: 'auf', opts: ['auf', 'unter', 'in'] }
  ]);
  put('raus', 'wk_wi05b', [
    { words: ['Eis', 'Schnee', 'Sonne', 'Frost'], odd: 2, why: 'Die anderen sind kalt.' },
    { words: ['Schwan', 'Hund', 'Ente', 'Gans'], odd: 1, why: 'Die anderen sind Vögel am Wasser.' },
    { words: ['Stern', 'Fisch', 'Mond', 'Wolke'], odd: 1, why: 'Die anderen sind oben am Himmel.' },
    { words: ['Löffel', 'Mütze', 'Schal', 'Hut'], odd: 0, why: 'Die anderen ziehst du an.' },
    { words: ['eins', 'zwei', 'drei', 'rot'], odd: 3, why: 'Die anderen sind Zahlen.' }
  ], [
    { words: ['Weiher', 'Wiese', 'Teich', 'See'], odd: 1, why: 'In den anderen ist Wasser.' },
    { words: ['Schlitten', 'Schlittschuh', 'Fahrrad', 'Ski'], odd: 2, why: 'Mit den anderen fährt man auf Schnee und Eis.' },
    { words: ['funkeln', 'glänzen', 'frieren', 'leuchten'], odd: 2, why: 'Die anderen Wörter sagen, wie ein Licht scheint.' },
    { words: ['Silvester', 'Ostern', 'Neujahr', 'Raunacht'], odd: 1, why: 'Die anderen liegen alle um den Jahreswechsel.' },
    { words: ['Feder', 'Flügel', 'Schnabel', 'Flosse'], odd: 3, why: 'Die anderen hat ein Vogel.' }
  ], [
    { words: ['Eiszapfen', 'Regenbogen', 'Raureif', 'Schneeflocke'], odd: 1, why: 'Die anderen sind aus gefrorenem Wasser.' },
    { words: ['Abendstern', 'Mondsichel', 'Sonnenblume', 'Sternschnuppe'], odd: 2, why: 'Die anderen sieht man am Nachthimmel.' },
    { words: ['draußen', 'gestern', 'heute', 'morgen'], odd: 0, why: 'Die anderen sagen, wann etwas ist.' },
    { words: ['Graureiher', 'Eisvogel', 'Schwan', 'Eichhörnchen'], odd: 3, why: 'Die anderen sind Vögel am Wasser.' },
    { words: ['spiegeln', 'glitzern', 'schnarchen', 'schimmern'], odd: 2, why: 'Die anderen Wörter beschreiben, wie Licht auf Eis und Wasser aussieht.' }
  ]);

  /* ---- Der Wunschbaum: Briefe und Wörter legen ---- */
  put('brief', 'wk_wi05c', [
    { from: 'Die Großmutter', text: 'Hallo {name}! Heute ist Silvester. Komm zum Wunschbaum. Bring ein Band mit.',
      qs: [{ q: 'Was soll {name} mitbringen?', opts: ['ein Band', 'einen Ball', 'ein Brot'], ok: 0 }] },
    { from: 'Der Glöckner', text: 'Liebe Kinder! Um zwölf läutet die Glocke. Dann ist das neue Jahr da.',
      qs: [{ q: 'Wann läutet die Glocke?', opts: ['um zwölf', 'um eins', 'um drei'], ok: 0 }] },
    { from: 'Die Kinder', text: 'Hallo {name}! Wir hängen Kugeln an den Baum. Sie sind gelb wie die Sonne.',
      qs: [{ q: 'Wie sind die Kugeln?', opts: ['rot', 'gelb', 'blau'], ok: 1 }] },
    { from: 'Der Großvater', text: 'Hallo {name}! Heute Nacht ist es kalt. Nimm deine Mütze mit. Wir gehen zum Baum.',
      qs: [{ q: 'Was soll {name} mitnehmen?', opts: ['den Schal', 'die Mütze', 'die Laterne'], ok: 1 }] }
  ], [
    { from: 'Die Großmutter', text: 'Hallo {name}! In den Raunächten erzähle ich am Ofen Geschichten. Jeden Abend gibt es eine neue. Komm nach dem Abendbrot und bring deine Laterne mit.',
      qs: [{ q: 'Wo erzählt die Großmutter Geschichten?', opts: ['am Ofen', 'am Weiher', 'im Stall'], ok: 0 },
        { q: 'Wann soll {name} kommen?', opts: ['am Morgen', 'nach dem Abendbrot', 'zu Mittag'], ok: 1 }] },
    { from: 'Der Glöckner', text: 'Hallo {name}! Das Seil der Glocke ist sehr lang. Heute Nacht darfst du mir beim Läuten helfen. Zieh ganz ruhig, dann schwingt die Glocke von allein.',
      qs: [{ q: 'Wobei darf {name} helfen?', opts: ['beim Backen', 'beim Läuten', 'beim Schneeschippen'], ok: 1 },
        { q: 'Wie soll {name} ziehen?', opts: ['ganz ruhig', 'ganz schnell', 'mit einem Ruck'], ok: 0 }] },
    { from: 'Die Nachbarin', text: 'Hallo {name}! Am Wunschbaum hängt eine rote Kugel nur für dich. Ein Kind hat dir etwas Gutes gewünscht. Schau sie dir morgen an.',
      qs: [{ q: 'Welche Farbe hat die Kugel?', opts: ['gelb', 'rot', 'grün'], ok: 1 }] },
    { from: 'Der alte Hirte', text: 'Hallo {name}! Den Schafen geht es gut, und das Lamm wird jeden Tag größer. Ich wünsche dir ein frohes neues Jahr. Deine Laterne soll immer hell brennen.',
      qs: [{ q: 'Wer wird jeden Tag größer?', opts: ['der Hund', 'das Lamm', 'der Hirte'], ok: 1 }] }
  ], [
    { from: 'Die Großmutter', text: 'Hallo {name}! Weißt du, was die Raunächte sind? Es sind die zwölf Nächte zwischen Weihnachten und dem Dreikönigstag. Früher sagte man: Jede Nacht gehört zu einem Monat im neuen Jahr. Darum merken wir uns, was wir in jeder Nacht träumen.',
      qs: [{ q: 'Wie viele Raunächte gibt es?', opts: ['sieben', 'zwölf', 'zwanzig'], ok: 1 },
        { q: 'Was merken wir uns?', opts: ['unsere Träume', 'das Wetter', 'die Namen der Sterne'], ok: 0 }] },
    { from: 'Der Großvater', text: 'Hallo {name}! Morgen schneiden wir Bänder für den Wunschbaum. Jeder schreibt einen guten Wunsch darauf, aber nicht für sich selbst. Der Wunsch ist immer für einen anderen Menschen. So wird der Baum ein Baum für alle.',
      qs: [{ q: 'Für wen ist der Wunsch?', opts: ['für sich selbst', 'für einen anderen Menschen', 'für den Baum'], ok: 1 },
        { q: 'Was schneiden sie morgen?', opts: ['Bänder', 'Zweige', 'Brot'], ok: 0 }] },
    { from: 'Der Glöckner', text: 'Hallo {name}! Unsere Glocke ist schon über hundert Jahre alt. Wenn sie um Mitternacht läutet, hört man sie bis hinunter zum Weiher. Danach antworten die Glocken aus den Nachbardörfern. Dann klingt das ganze Tal.',
      qs: [{ q: 'Wie alt ist die Glocke?', opts: ['zehn Jahre', 'über hundert Jahre', 'ein Jahr'], ok: 1 },
        { q: 'Bis wohin hört man die Glocke?', opts: ['bis zum Weiher', 'bis zum Meer', 'bis zum Mond'], ok: 0 },
        { q: 'Wer antwortet der Glocke?', opts: ['die Eulen', 'die Glocken aus den Nachbardörfern', 'die Kinder'], ok: 1 }] },
    { from: 'Die Kinder vom Dorf', text: 'Hallo {name}! Am Neujahrsmorgen gehen wir durch das Tor aus Tannengrün. Wer hindurchgeht, lässt das alte Jahr hinter sich. Danach trinken wir zusammen warmen Apfelsaft. Kommst du mit?',
      qs: [{ q: 'Woraus ist das Tor?', opts: ['aus Eis', 'aus Tannengrün', 'aus Stein'], ok: 1 },
        { q: 'Was trinken die Kinder danach?', opts: ['kalte Milch', 'warmen Apfelsaft', 'Tee mit Honig'], ok: 1 }] }
  ]);
  put('legen', 'wk_wi05c', [
    { w: 'Ast', e: '🌿' },
    { w: 'Band', e: '🎀' },
    { w: 'Baum', e: '🌳' },
    { w: 'Mond', e: '🌙' },
    { w: 'Kerze', e: '🕯️' }
  ], [
    { w: 'Wunsch', e: '🌟' },
    { w: 'Zweig', e: '🌿' },
    { w: 'Wimpel', e: '🚩' },
    { w: 'Glocke', e: '🔔' },
    { w: 'Schleife', e: '🎀' }
  ], [
    { w: 'Wunsch|baum', e: '🌳', decoy: 'p' },
    { w: 'Sil|ves|ter', e: '🎆', decoy: 'w' },
    { w: 'Christ|ro|se', e: '🌼', decoy: 'k' },
    { w: 'Mit|ter|nacht', e: '🌃', decoy: 'd' },
    { w: 'Ker|zen|licht', e: '🕯️', decoy: 'g' }
  ]);

  /* ---- Das Neujahrstor: Reihenfolge und Verse ---- */
  put('folge', 'wk_wi05d', [
    { steps: ['Es wird Nacht.', 'Die Glocke läutet.', 'Das Jahr ist neu.'] },
    { steps: ['Ich nehme ein Band.', 'Ich gehe zum Baum.', 'Ich binde das Band an.'] },
    { steps: ['Opa zündet die Kerze an.', 'Die Kerze brennt.', 'Opa bläst sie aus.'] },
    { steps: ['Wir gehen zum Tor.', 'Wir gehen durch das Tor.', 'Wir winken dem neuen Jahr.'] },
    { steps: ['Der Schnee fällt.', 'Alles wird weiß.', 'Wir bauen einen Schneemann.'] }
  ], [
    { steps: ['Am Abend sitzen alle am Ofen.', 'Die Großmutter erzählt eine Geschichte.', 'Dann gehen die Kinder schlafen.', 'In der Nacht träumen sie etwas Schönes.'] },
    { steps: ['Der Glöckner steigt in den Turm.', 'Er wartet, bis die Uhr zwölf schlägt.', 'Dann zieht er am Seil.', 'Die Glocke läutet das neue Jahr ein.'] },
    { steps: ['Wir schneiden ein buntes Band ab.', 'Wir denken an einen guten Wunsch.', 'Wir binden das Band an den Wunschbaum.', 'Der Wind lässt das Band flattern.'] },
    { steps: ['Am Morgen ist es noch dunkel.', 'Wir ziehen die Stiefel an.', 'Wir gehen mit der Laterne hinaus.', 'Am Neujahrstor geht die Sonne auf.'] },
    { steps: ['Die Christrose ist noch eine Knospe.', 'Die Knospe wird dicker.', 'Die Blüte öffnet sich ein wenig.', 'Nun blüht sie weiß im Schnee.'] }
  ], [
    { steps: ['In der Silvesternacht bleiben die Kinder lange wach.', 'Kurz vor Mitternacht gehen alle hinaus in den Schnee.', 'Die Turmuhr schlägt zwölfmal.', 'Dann läuten die Glocken, und alle wünschen sich ein gutes neues Jahr.'] },
    { steps: ['Die Großmutter schmilzt ein Stück Bienenwachs in einem alten Löffel.', 'Vorsichtig gießt sie das flüssige Wachs in kaltes Wasser.', 'Zischend wird das Wachs sofort fest.', 'Alle raten, welche Form daraus geworden ist.'] },
    { steps: ['Am Neujahrsmorgen liegt frischer Schnee, in dem noch keine einzige Spur ist.', 'Das Kind stapft als Erstes zum Tor aus Tannengrün.', 'Hinter dem Tor bleibt es stehen und schaut zurück.', 'Im Schnee sieht es die ersten Spuren des neuen Jahres.'] },
    { steps: ['Im Herbst haben wir Apfelringe getrocknet.', 'Jetzt holen wir sie aus der Dose.', 'Wir fädeln sie mit Nüssen auf eine lange Schnur.', 'Die Kette hängen wir für die Vögel an das Neujahrstor.'] },
    { steps: ['Die Raunächte beginnen nach dem Weihnachtsfest.', 'Zwölf Nächte lang ist es still und früh dunkel.', 'Mitten in den Raunächten feiern wir Silvester und Neujahr.', 'Am Ende der zwölf Nächte kommt der Dreikönigstag.'] }
  ]);
  put('vers', 'wk_wi05d', [
    { lines: ['Die Glocke klingt,', 'das Kind _.'], ok: 'singt', no: ['lacht', 'tanzt'] },
    { lines: ['Es schneit, es schneit,', 'der Weg ist _.'], ok: 'weit', no: ['lang', 'kalt'] },
    { lines: ['Die Nacht ist kalt,', 'wir gehn in den _.'], ok: 'Wald', no: ['Turm', 'Stall'] },
    { lines: ['Laternen hell,', 'wir kommen _.'], ok: 'schnell', no: ['bald', 'gern'] },
    { lines: ['Ein kleines Schwein,', 'so rosa und _.'], ok: 'fein', no: ['rund', 'dick'] }
  ], [
    { lines: ['Das alte Jahr geht still zur Ruh,', 'das neue schaut schon leise _.'], ok: 'zu', no: ['her', 'hin'] },
    { lines: ['Wir binden Bänder an den Baum,', 'für jeden Wunsch und jeden _.'], ok: 'Traum', no: ['Tag', 'Stern'] },
    { lines: ['Die Sterne glänzen auf dem See,', 'der Schwan ruht weiß im kalten _.'], ok: 'Schnee', no: ['Eis', 'Wind'] },
    { lines: ['Zwölf Nächte sind so still und lang,', 'wir hören nur der Glocken _.'], ok: 'Klang', no: ['Ton', 'Lied'] },
    { lines: ['Durchs grüne Tor geht unser Schritt,', 'das Glücksschwein läuft ein Stückchen _.'], ok: 'mit', no: ['vor', 'fort'] }
  ], [
    { lines: ['In zwölf Nächten, still und klar,', 'träumen wir vom neuen Jahr.', 'Jeder Traum, ob groß, ob klein,', 'soll ein Licht im Monat _.'], ok: 'sein', no: ['werden', 'bleiben'] },
    { lines: ['Um Mitternacht vom hohen Turm', 'ruft die Glocke durch den Sturm.', 'Sie ruft es über Feld und Haus:', 'Das alte Jahr ist nun _.'], ok: 'aus', no: ['vorbei', 'zu Ende'] },
    { lines: ['Am Wunschbaum hängt ein goldnes Band,', 'das knüpfte eine Kinderhand.', 'Es flattert froh im Winterwind', 'und grüßt ein jedes kleine _.'], ok: 'Kind', no: ['Tier', 'Haus'] },
    { lines: ['Die Christrose blüht im Schnee,', 'ganz weiß und zart am kalten See.', 'Sie sagt: Auch wenn es friert und schneit,', 'bald kommt die warme _.'], ok: 'Zeit', no: ['Luft', 'Stunde'] },
    { lines: ['Wir gehen durch das grüne Tor', 'und nehmen uns was Gutes vor.', 'Die Laternen leuchten sacht,', 'vorbei ist nun die lange _.'], ok: 'Nacht', no: ['Zeit', 'Woche'] }
  ]);

  C.story.push(
    { id: 'wk_wi05k1', sheet: 'wk_wi05', title: 'Die stillen Nächte', need: 0,
      text: 'Nach Weihnachten wird es im Dorf ganz still. „Jetzt beginnen die Raunächte“, sagt die Großmutter. „Zwölf Nächte, in denen das alte Jahr leise geht.“ Jeden Abend sitzt {name} mit der kleinen Laterne am Ofen und hört eine Geschichte. Draußen glänzt der Weiher wie ein Spiegel voller Sterne. Am letzten Abend des Jahres bindet {name} ein gelbes Band an den Wunschbaum. Es ist ein Wunsch für den alten Hirten und seine Schafe. Der Wind spielt mit dem Band, als hätte er den Wunsch gehört.' },
    { id: 'wk_wi05k2', sheet: 'wk_wi05', title: 'Das neue Jahr', need: 4,
      text: 'Kurz vor Mitternacht stehen alle Leute vor dem Glockenturm. Der Glöckner nickt {name} zu, und zusammen ziehen sie ganz ruhig am langen Seil. Bim, bam! Die goldene Glocke ruft das neue Jahr über Feld und Weiher. Dann gehen alle mit ihren Lichtern hinauf zum Tor aus Tannengrün. Unter dem Bogen hält {name} die Laterne hoch, und die Kinder rufen: „Ein gutes neues Jahr!“ Am Himmel funkelt noch immer der helle Stern aus der längsten Nacht. „Er wartet auf jemanden“, flüstert die Großmutter.' }
  );
})(window.L = window.L || {});

/* ---- wk_wi06.js ---- */
/* Woche 6 (5.–11.1.) – Drei Könige: Sternsinger und Karawane.
 * Orte (Bild): Die Karawane, Die Sternsinger, Das Königszelt, Der Stern über dem Stall.
 * Roter Faden: Der helle Stern aus der längsten Nacht hat auf die Könige gewartet. {name} zeigt ihnen
 * mit der kleinen Laterne den Weg zum Stall und findet am Ende eine kleine goldene Krone im Schnee.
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

  C.sheets.push({ id: 'wk_wi06', name: 'Die Drei Könige', book: 'Winter', season: 'winter', week: 6, color: '#8a5a7a' });
  C.wochen.wk_wi06 = {
    thema: 'Drei Könige: Sternsinger und Karawane',
    gruss: 'Diese Woche kommen die Drei Könige mit ihren Kamelen. Die Sternsinger ziehen mit dem Stern von Haus zu Haus.',
    vorschau: 'Bald kommen drei Könige von weit her. Ein Stern zeigt ihnen den Weg.',
    spruch: ['Drei Könige aus fernem Land,', 'ein heller Stern hat sie gesandt.', 'Sie bringen Gold und Weihrauch mit', 'und gehen still mit leisem Schritt.'],
    fund: { e: '👑', t: 'Königskrone' },
    szene: 'Abendlicht im Schnee: vorn auf einem hellen Sandweg die Karawane mit zwei Kamelen und drei Königen in Lila, Gelb und Rot; rechts daneben ein verschneites Haus, vor dem drei Sternsinger mit Kronen und Sternstäben stehen; in der Mitte das rote Königszelt mit gestreiftem Teppich, einem Korb voll Früchte, Kerzen und einer Laterne; oben der offene Holzstall mit Krippe, einer Figur und einem Schaf, über dem Dach ein goldener Schweifstern. Der Himmel glüht rosa und blau.'
  };

  C.places.push(
    { id: 'wk_wi06a', sheet: 'wk_wi06', name: 'Die Karawane', acc: 'die Karawane', to: 'zur Karawane', dat: 'der Karawane',
      unlock: 0, color: '#b08a5a', mix: { weg: 3, paare: 3 },
      intro: 'Über den Sandweg kommen zwei Kamele. Neben ihnen gehen drei Könige mit goldenen Kronen. Sie sind von weit her gereist und folgen dem Stern.',
      outdoor: [
        'Geh mit einem Erwachsenen eine lange Runde und stell dir vor, du bist ein König auf großer Reise.',
        'Schau am Abend, ob du den hellsten Stern am Himmel findest. In welche Richtung leuchtet er?',
        'Geht hintereinander wie eine Karawane, ganz langsam und gleichmäßig, Schritt für Schritt.',
        'Such draußen Spuren im Schnee oder im Matsch. Wer ist hier gegangen?'
      ],
      hands: [
        'Bastle aus goldenem Papier eine Krone mit Zacken.',
        'Forme aus Knete oder Bienenwachs ein Kamel mit einem Höcker.',
        'Leg mit einer Schnur einen langen Weg durch das Zimmer und lass deine Spielfiguren darauf reisen.'
      ],
      bild: 'Zwei Kamele aus Holz auf einem hellen Sandweg im Schnee, davor drei Könige mit goldenen Kronen in Lila, Gelb und Rot.' },
    { id: 'wk_wi06b', sheet: 'wk_wi06', name: 'Die Sternsinger', acc: 'die Sternsinger', to: 'zu den Sternsingern', dat: 'den Sternsingern',
      unlock: 1, color: '#c9a040', mix: { dialog: 3, genau: 4 },
      intro: 'Vor dem verschneiten Haus stehen drei Kinder mit Kronen und goldenen Sternen an langen Stäben. Es sind die Sternsinger. Sie singen ein Lied und wünschen dem Haus Segen für das neue Jahr.',
      outdoor: [
        'Schau beim Spazierengehen, ob über einer Haustür ein Segen mit Kreide geschrieben steht.',
        'Sing draußen vor der Haustür ein Lied, das du gut kennst.',
        'Nimm einen Stock als Sternstab und geh feierlich langsam einmal um das Haus.',
        'Klopf mit einem Erwachsenen bei Nachbarn an und wünscht ihnen ein gutes neues Jahr.'
      ],
      hands: [
        'Schneide aus Goldpapier einen großen Stern und kleb ihn an einen Stock.',
        'Mal mit Kreide einen Stern auf eine Tafel oder auf die Steine vor dem Haus.',
        'Leg dir ein großes Tuch als Königsmantel um die Schultern.'
      ],
      bild: 'Ein verschneites Haus mit warm leuchtendem Fenster, davor drei Sternsinger mit Kronen und Sternstäben, eine Figur an der Tür und eine Kerze im Schnee.' },
    { id: 'wk_wi06c', sheet: 'wk_wi06', name: 'Das Königszelt', acc: 'das Königszelt', to: 'zum Königszelt', dat: 'dem Königszelt',
      unlock: 3, color: '#c4553a', mix: { sortier: 3, wortbild: 3 },
      intro: 'Am Waldrand haben die Könige ein rotes Zelt aufgeschlagen. Davor liegt ein gestreifter Teppich, und im Korb sind Früchte für die Reise. Eine Laterne und zwei Kerzen leuchten im Schnee.',
      outdoor: [
        'Bau mit einem Erwachsenen draußen aus Ästen und einer alten Decke ein kleines Zelt.',
        'Such einen Tannenzapfen und schau, ob seine Schuppen offen oder geschlossen sind.',
        'Setz dich draußen auf eine Decke und lausche, wie still es am Abend wird.',
        'Pack einen kleinen Korb mit Proviant und mach mit einem Erwachsenen eine Winterwanderung.'
      ],
      hands: [
        'Spann ein Tuch über zwei Stühle. Das ist dein Königszelt.',
        'Flicht aus bunten Papierstreifen einen kleinen Teppich.',
        'Leg in einen Korb drei kleine Schätze, die du für die Könige findest.'
      ],
      bild: 'Ein rotes Zelt im Schnee, davor ein gestreifter Teppich in Lila und Gold, ein Korb mit Früchten, ein Tannenzapfen, zwei Kerzen und eine Laterne.' },
    { id: 'wk_wi06d', sheet: 'wk_wi06', name: 'Der Stern über dem Stall', acc: 'den Stern über dem Stall', to: 'zum Stern über dem Stall', dat: 'dem Stern über dem Stall',
      unlock: 5, color: '#d6a94a', mix: { treppe: 3, fehler: 4 },
      intro: 'Über dem kleinen Stall leuchtet ein goldener Stern mit einem langen Schweif. Drinnen liegt das Kind in der Krippe. Ein Schaf steht vor der Tür, als ob es Wache hält.',
      outdoor: [
        'Schau am Abend nach dem hellsten Stern. Bleib stehen und stell dir vor, er zeigt dir einen Weg.',
        'Such draußen etwas Goldenes oder Gelbes: ein Blatt, einen Stein oder ein Licht im Fenster.',
        'Geh ganz leise wie die Könige zu einem Ort, an dem du gern bist.',
        'Schau, ob bei euch ein Stall, eine Scheune oder ein Schuppen steht. Wer wohnt darin?'
      ],
      hands: [
        'Schneide aus Goldpapier einen Stern mit einem langen Schweif.',
        'Forme aus Knete oder Bienenwachs drei kleine Geschenke, wie sie die Könige bringen.',
        'Bau aus Bauklötzen einen Stall und stell einen Stern aus Papier auf das Dach.'
      ],
      bild: 'Ein offener Holzstall mit Schnee auf dem Dach und einem goldenen Schweifstern darüber, darin die Krippe mit dem Kind, davor eine graue Figur und ein Schaf.' }
  );

  /* ---- Die Karawane: Wege lesen und Paare finden ---- */
  var KAMEL = M('kamel', '🐫', 'Kamel'), ZELT = M('zelt', '⛺', 'Zelt'), STERN = M('stern', '⭐', 'Stern'), TANNE = M('tanne', '🌲', 'Tanne'),
    PALME = M('palme', '🌴', 'Palme'), BRUNNEN = M('brunnen', '⛲', 'Brunnen'), BURG = M('burg', '🏰', 'Burg'), HAUS = M('haus', '🏠', 'Haus'),
    STALL = M('stall', '🐑', 'Stall'), BERG = M('berg', '⛰️', 'Berg'), BRUECKE = M('bruecke', '🌉', 'Brücke'), FLUSS = M('fluss', '🌊', 'Fluss');
  put('weg', 'wk_wi06a', [
    { text: 'Geh zum Kamel. Dann geh zum Zelt.', marks: [KAMEL, ZELT, STERN, TANNE], order: ['kamel', 'zelt'] },
    { text: 'Geh zur Palme. Dann geh zum Brunnen.', marks: [PALME, BRUNNEN, BURG, ZELT], order: ['palme', 'brunnen'] },
    { text: 'Geh zum Haus. Dann geh zum Stall.', marks: [HAUS, STALL, BERG, TANNE], order: ['haus', 'stall'] },
    { text: 'Geh zum Berg. Dann geh zum Stern.', marks: [BERG, STERN, KAMEL, HAUS], order: ['berg', 'stern'] },
    { text: 'Geh zur Burg. Dann geh zur Tanne.', marks: [BURG, TANNE, PALME, STALL], order: ['burg', 'tanne'] }
  ], [
    { text: 'Die Könige reiten erst zur Burg, dann über die Brücke und dann zur Palme.', marks: [BURG, BRUECKE, PALME, BERG, ZELT], order: ['burg', 'bruecke', 'palme'] },
    { text: 'Geh zuerst zum Brunnen und gib den Kamelen Wasser. Danach geht es zum Zelt und dann zum Berg.', marks: [BRUNNEN, ZELT, BERG, HAUS, STERN], order: ['brunnen', 'zelt', 'berg'] },
    { text: 'Die Karawane zieht vom Zelt zur Tanne. Von der Tanne geht sie weiter zum Stall.', marks: [ZELT, TANNE, STALL, BRUNNEN, BURG], order: ['zelt', 'tanne', 'stall'] },
    { text: 'Erst geht es über den Fluss, dann zum Berg und zuletzt zum Haus.', marks: [FLUSS, BERG, HAUS, PALME, STERN], order: ['fluss', 'berg', 'haus'] },
    { text: 'Kaspar reitet zur Palme und rastet dort. Dann reitet er zum Brunnen und weiter zur Burg.', marks: [PALME, BRUNNEN, BURG, ZELT, BRUECKE], order: ['palme', 'brunnen', 'burg'] }
  ], [
    { text: 'Bevor die Könige zum Stall gehen, fragen sie in der Burg nach dem Weg. Dazwischen machen sie Rast am Brunnen.', marks: [BURG, BRUNNEN, STALL, ZELT, PALME, BERG], order: ['burg', 'brunnen', 'stall'] },
    { text: 'Die Karawane rastet zuerst bei der Palme. Danach zieht sie über die Brücke, aber nicht zur Burg. Zuletzt steigt sie auf den Berg.', marks: [PALME, BRUECKE, BURG, BERG, HAUS], order: ['palme', 'bruecke', 'berg'] },
    { text: 'Der Stern führt dich zuerst zum Brunnen, dann zum Fluss. Vom Fluss gehst du zur Tanne und von dort zum Stall.', marks: [BRUNNEN, FLUSS, TANNE, STALL, BURG, BERG], order: ['brunnen', 'fluss', 'tanne', 'stall'] },
    { text: 'Melchior hat seinen Beutel am Zelt vergessen. Er reitet vom Brunnen zurück zum Zelt. Dann holt er die anderen ein, die an der Brücke warten.', marks: [BRUNNEN, ZELT, BRUECKE, PALME, HAUS], order: ['brunnen', 'zelt', 'bruecke'] },
    { text: 'Am Abend geht die Karawane zuerst zum Haus und bittet um Wasser. Danach steigt sie auf den Berg. Von oben sehen die Könige den Stall und gehen hinunter zu ihm.', marks: [HAUS, BERG, STALL, BURG, FLUSS, PALME], order: ['haus', 'berg', 'stall'] }
  ]);
  put('paare', 'wk_wi06a', [
    { kind: 'bild', pairs: [['Kamel', '🐫'], ['Krone', '👑'], ['Stern', '⭐'], ['Zelt', '⛺']] },
    { kind: 'bild', pairs: [['Palme', '🌴'], ['Mond', '🌙'], ['Kerze', '🕯️'], ['Schaf', '🐑']] },
    { kind: 'gegenteil', pairs: [['groß', 'klein'], ['alt', 'jung'], ['hell', 'dunkel'], ['nah', 'fern']] },
    { kind: 'reim', pairs: [['Stern', 'gern'], ['Sand', 'Hand'], ['Haus', 'Maus'], ['Zelt', 'Feld']] },
    { kind: 'bild', pairs: [['Berg', '⛰️'], ['Haus', '🏠'], ['Burg', '🏰'], ['Brunnen', '⛲']] }
  ], [
    { kind: 'bild', pairs: [['Karawane', '🐫🐫'], ['König', '🤴'], ['Geschenk', '🎁'], ['Laterne', '🏮'], ['Wüste', '🏜️']] },
    { kind: 'gegenteil', pairs: [['kommen', 'gehen'], ['reich', 'arm'], ['schnell', 'langsam'], ['vorn', 'hinten'], ['laut', 'leise']] },
    { kind: 'reim', pairs: [['König', 'wenig'], ['Krone', 'Bohne'], ['Reise', 'leise'], ['Kamel', 'Mehl'], ['Sterne', 'Ferne']] },
    { kind: 'gegenteil', pairs: [['Morgen', 'Abend'], ['oben', 'unten'], ['müde', 'wach'], ['warm', 'kalt'], ['nass', 'trocken']] },
    { kind: 'bild', pairs: [['Kamel', '🐫'], ['Palme', '🌴'], ['Wüste', '🏜️'], ['Sonne', '☀️'], ['Wasser', '💧']] }
  ], [
    { kind: 'gegenteil', pairs: [['ankommen', 'abreisen'], ['Anfang', 'Ende'], ['hungrig', 'satt'], ['Tag', 'Nacht'], ['geben', 'nehmen']] },
    { kind: 'reim', pairs: [['Karawane', 'Fahne'], ['Sternsinger', 'Finger'], ['Weihrauch', 'Bauch'], ['Morgenland', 'Sand'], ['Geschenke', 'Bänke']] },
    { kind: 'bild', pairs: [['Schweifstern', '🌠'], ['Königskrone', '👑'], ['Geschenkband', '🎀'], ['Wüstensand', '🏜️'], ['Kerzenlicht', '🕯️']] },
    { kind: 'gegenteil', pairs: [['Osten', 'Westen'], ['zuerst', 'zuletzt'], ['wenig', 'viel'], ['leicht', 'schwer'], ['fremd', 'bekannt']] },
    { kind: 'reim', pairs: [['Reiseweg', 'Holzsteg'], ['Wüstenwind', 'Königskind'], ['Abendrot', 'Hirtenbrot'], ['Morgenstern', 'Haselkern'], ['Sternenzelt', 'Winterfeld']] }
  ]);

  /* ---- Die Sternsinger: Gespräche und genau lesen ---- */
  put('dialog', 'wk_wi06b', [
    { figs: [T('Sternsinger', '👑'), T('Frau', '👩')], lines: [{ s: 'Wir bringen den Segen.', f: 0 }, { s: 'Kommt herein!', f: 1 }] },
    { figs: [T('Kind', '🧒'), T('König', '🤴')], lines: [{ s: 'Wohin reist du, König?', f: 0 }, { s: 'Ich folge dem Stern.', f: 1 }] },
    { figs: [T('Kamel', '🐫'), T('König', '🤴')], lines: [{ s: 'Steig auf, ich trage dich.', f: 0 }, { s: 'Danke, gutes Kamel.', f: 1 }] },
    { figs: [T('Mann', '👨'), T('Sternsinger', '👑')], lines: [{ s: 'Wer klopft da an meine Tür?', f: 0 }, { s: 'Die Sternsinger!', f: 1 }] },
    { figs: [T('Hund', '🐕'), T('Kind', '🧒')], lines: [{ s: 'Wau, wau!', f: 0 }, { s: 'Psst, Hund, wir singen.', f: 1 }] }
  ], [
    { figs: [T('Sternsinger', '👑'), T('Großmutter', '👵')],
      lines: [{ s: 'Wir sind die Sternsinger und singen für Sie.', f: 0 }, { s: 'Wie schön! Kommt in die warme Stube.', f: 1 }, { s: 'Danke, aber wir müssen noch zu vielen Häusern.', f: 0 }] },
    { figs: [T('Kind', '🧒'), T('Mutter', '👩')],
      lines: [{ s: 'Darf ich dieses Jahr mit den Sternsingern gehen?', f: 0 }, { s: 'Ja, aber zieh dir warme Stiefel an.', f: 1 }, { s: 'Und ich setze meine goldene Krone auf.', f: 0 }] },
    { figs: [T('König', '🤴'), T('Kamel', '🐫')],
      lines: [{ s: 'Kamel, bist du müde?', f: 0 }, { s: 'Ein wenig. Meine Hufe sind kalt vom Schnee.', f: 1 }, { s: 'Dann rasten wir bald am Brunnen.', f: 0 }] },
    { figs: [T('Mann', '👨'), T('Sternsinger', '👑')],
      lines: [{ s: 'Was schreibt ihr da mit Kreide an meine Tür?', f: 0 }, { s: 'Das ist ein Segen für Ihr Haus.', f: 1 }, { s: 'Dann soll er das ganze Jahr dort stehen bleiben.', f: 0 }] },
    { figs: [T('Kind', '🧒'), T('Stern', '⭐')],
      lines: [{ s: 'Stern, warum leuchtest du so hell?', f: 0 }, { s: 'Damit die Könige den Weg finden.', f: 1 }, { s: 'Dann leuchte bitte die ganze Nacht.', f: 0 }] }
  ], [
    { figs: [T('Großvater', '👴'), T('Sternsinger', '👑')],
      lines: [{ s: 'Ihr seht ja aus wie richtige Könige!', f: 0 }, { s: 'Wir haben die Kronen selbst aus Goldpapier gebastelt.', f: 1 }, { s: 'Und wer von euch darf den Stern tragen?', f: 0 }, { s: 'Das darf ich, weil ich die Stange am besten halten kann.', f: 1 }] },
    { figs: [T('König', '🤴'), T('Wirtin', '👩'), T('Kamel', '🐫')],
      lines: [{ s: 'Gute Frau, habt Ihr Wasser für unsere Tiere?', f: 0 }, { s: 'Der Brunnen ist gleich hinter meinem Haus.', f: 1 }, { s: 'Endlich! Ich bin so durstig nach dem langen Weg.', f: 2 }, { s: 'Danke. Morgen ziehen wir weiter, dem Stern nach.', f: 0 }] },
    { figs: [T('Mutter', '👩'), T('Sternsinger', '👑')],
      lines: [{ s: 'Ihr habt so schön gesungen. Wofür sammelt ihr?', f: 0 }, { s: 'Wir sammeln für Kinder, die es nicht so warm haben wie wir.', f: 1 }, { s: 'Dann gebe ich euch gern etwas in eure Dose.', f: 0 }, { s: 'Vielen Dank, und ein gesegnetes neues Jahr!', f: 1 }] },
    { figs: [T('König', '🤴'), T('Hirte', '👨‍🌾')],
      lines: [{ s: 'Hirte, hast du einen hellen Stern gesehen?', f: 0 }, { s: 'Ja, er steht seit Tagen über dem kleinen Stall.', f: 1 }, { s: 'Kannst du uns hinführen? Wir kommen von weit her.', f: 0 }, { s: 'Gern. Folgt mir und meinem Hund durch den Schnee.', f: 1 }] },
    { figs: [T('Kind', '🧒'), T('König', '🤴')],
      lines: [{ s: 'Warum habt ihr so kostbare Geschenke dabei?', f: 0 }, { s: 'Wir bringen sie einem Kind, das in einem Stall geboren ist.', f: 1 }, { s: 'In einem Stall? Da wohnen doch nur Ochs und Esel!', f: 0 }, { s: 'Gerade darum ist es ein besonderes Kind.', f: 1 }] }
  ]);
  put('genau', 'wk_wi06b', [
    { ok: 'Der König hat eine Krone.', no: ['Der König hat eine Kröne.', 'Der Honig hat eine Krone.'] },
    { ok: 'Das Kind trägt einen Stern.', no: ['Das Kind trägt einen Stirn.', 'Das Rind trägt einen Stern.'] },
    { ok: 'Wir singen ein Lied.', no: ['Wir sinken ein Lied.', 'Wir singen ein Lid.'] },
    { ok: 'Die Tür ist zu.', no: ['Die Tür ist Zoo.', 'Die Uhr ist zu.'] },
    { ok: 'Das Haus hat ein Dach.', no: ['Das Haus hat ein Bach.', 'Das Haus hat ein Dachs.'] }
  ], [
    { ok: 'Die Sternsinger klopfen an die Tür.', no: ['Die Sternsinger klopfen an die Tier.', 'Die Sternsinger klopfen an die Uhr.'] },
    { ok: 'Mit Kreide schreiben sie den Segen.', no: ['Mit Kreise schreiben sie den Segen.', 'Mit Kreide schreiben sie den Regen.'] },
    { ok: 'Der goldene Stern glänzt im Licht.', no: ['Der goldene Stern gänzt im Licht.', 'Der goldene Stern glänzt im Lich.'] },
    { ok: 'Die Kinder tragen lange Mäntel.', no: ['Die Kinder tragen lange Mandeln.', 'Die Rinder tragen lange Mäntel.'] },
    { ok: 'Die Frau öffnet die Haustür.', no: ['Die Frau öffnet die Hautür.', 'Die Frau ölfnet die Haustür.'] }
  ], [
    { ok: 'Über der Haustür steht der Segen mit Kreide geschrieben.', no: ['Über der Haustür steht der Segel mit Kreide geschrieben.', 'Über der Haustür steht der Segen mit Kreide geschrieen.'] },
    { ok: 'Die Sternsinger sammeln für Kinder in fernen Ländern.', no: ['Die Sternsinger sammeln für Rinder in fernen Ländern.', 'Die Sternsinger sammeln für Kinder in fernen Länden.'] },
    { ok: 'Der Stern an der Stange dreht sich im Wind.', no: ['Der Stern an der Stange dreht sich im Kind.', 'Der Stern an der Strange dreht sich im Wind.'] },
    { ok: 'Nach dem Singen bekommen die Kinder warmen Tee.', no: ['Nach dem Sinken bekommen die Kinder warmen Tee.', 'Nach dem Singen bekommen die Kinder warmen Klee.'] },
    { ok: 'Die drei Könige reisen auf Kamelen durch die Wüste.', no: ['Die drei Könige reisen auf Kamelen durch die Würste.', 'Die drei Könige reisen auf Kamillen durch die Wüste.'] }
  ]);

  /* ---- Das Königszelt: Sortieren und Wortbilder ---- */
  put('sortier', 'wk_wi06c', [
    { cats: [T('im Zelt', '⛺'), T('am Himmel', '🌌')], words: [{ w: 'Decke', c: 0 }, { w: 'Korb', c: 0 }, { w: 'Kissen', c: 0 }, { w: 'Stern', c: 1 }, { w: 'Mond', c: 1 }, { w: 'Wolke', c: 1 }] },
    { cats: [T('Tiere', '🐾'), T('Dinge', '📦')], words: [{ w: 'Kamel', c: 0 }, { w: 'Schaf', c: 0 }, { w: 'Esel', c: 0 }, { w: 'Krone', c: 1 }, { w: 'Zelt', c: 1 }, { w: 'Korb', c: 1 }] },
    { cats: [T('Obst', '🍎'), T('Nüsse', '🌰')], words: [{ w: 'Apfel', c: 0 }, { w: 'Birne', c: 0 }, { w: 'Dattel', c: 0 }, { w: 'Walnuss', c: 1 }, { w: 'Haselnuss', c: 1 }, { w: 'Mandel', c: 1 }] },
    { cats: [T('hell', '☀️'), T('dunkel', '🌑')], words: [{ w: 'Kerze', c: 0 }, { w: 'Sonne', c: 0 }, { w: 'Laterne', c: 0 }, { w: 'Nacht', c: 1 }, { w: 'Höhle', c: 1 }, { w: 'Keller', c: 1 }] },
    { cats: [T('anziehen', '🧥'), T('essen', '🍞')], words: [{ w: 'Mantel', c: 0 }, { w: 'Mütze', c: 0 }, { w: 'Schal', c: 0 }, { w: 'Brot', c: 1 }, { w: 'Feige', c: 1 }, { w: 'Käse', c: 1 }] }
  ], [
    { cats: [T('Geschenke der Könige', '🎁'), T('Sachen für die Reise', '🎒')], words: [{ w: 'Gold', c: 0 }, { w: 'Weihrauch', c: 0 }, { w: 'Myrrhe', c: 0 }, { w: 'Zelt', c: 1 }, { w: 'Decke', c: 1 }, { w: 'Wasserschlauch', c: 1 }] },
    { cats: [T('Wüste', '🏜️'), T('Winter', '❄️')], words: [{ w: 'Sand', c: 0 }, { w: 'Palme', c: 0 }, { w: 'Hitze', c: 0 }, { w: 'Schnee', c: 1 }, { w: 'Schlitten', c: 1 }, { w: 'Eiszapfen', c: 1 }] },
    { cats: [T('am Tag', '☀️'), T('in der Nacht', '🌙')], words: [{ w: 'Mittag', c: 0 }, { w: 'Sonnenschein', c: 0 }, { w: 'Frühstück', c: 0 }, { w: 'Sterne', c: 1 }, { w: 'Mondschein', c: 1 }, { w: 'Traum', c: 1 }] },
    { cats: [T('aus Holz', '🌲'), T('aus Stoff', '🧵')], words: [{ w: 'Zeltstange', c: 0 }, { w: 'Holzlöffel', c: 0 }, { w: 'Wanderstab', c: 0 }, { w: 'Teppich', c: 1 }, { w: 'Mantel', c: 1 }, { w: 'Kissen', c: 1 }] },
    { cats: [T('trinken', '🥛'), T('essen', '🍞')], words: [{ w: 'Wasser', c: 0 }, { w: 'Milch', c: 0 }, { w: 'Tee', c: 0 }, { w: 'Datteln', c: 1 }, { w: 'Brot', c: 1 }, { w: 'Feigen', c: 1 }] }
  ], [
    { cats: [T('Kamel', '🐫'), T('König', '🤴'), T('Zelt', '⛺')], words: [{ w: 'Höcker', c: 0 }, { w: 'Hufe', c: 0 }, { w: 'Zepter', c: 1 }, { w: 'Krone', c: 1 }, { w: 'Zeltstange', c: 2 }, { w: 'Zeltplane', c: 2 }] },
    { cats: [T('Gold', '🥇'), T('Stoff', '🧵'), T('Holz', '🌲')], words: [{ w: 'Krone', c: 0 }, { w: 'Ring', c: 0 }, { w: 'Mantel', c: 1 }, { w: 'Teppich', c: 1 }, { w: 'Wanderstab', c: 2 }, { w: 'Zeltstange', c: 2 }] },
    { cats: [T('Morgen', '🌅'), T('Mittag', '☀️'), T('Abend', '🌇')], words: [{ w: 'Sonnenaufgang', c: 0 }, { w: 'Frühstück', c: 0 }, { w: 'Mittagessen', c: 1 }, { w: 'Mittagshitze', c: 1 }, { w: 'Sonnenuntergang', c: 2 }, { w: 'Abendstern', c: 2 }] },
    { cats: [T('hören', '👂'), T('sehen', '👀'), T('riechen', '👃')], words: [{ w: 'Glockenklang', c: 0 }, { w: 'Gesang', c: 0 }, { w: 'Sternenlicht', c: 1 }, { w: 'Kerzenschein', c: 1 }, { w: 'Weihrauch', c: 2 }, { w: 'Tannenduft', c: 2 }] },
    { cats: [T('Wüste', '🏜️'), T('Wald', '🌲'), T('Wasser', '🌊')], words: [{ w: 'Sanddüne', c: 0 }, { w: 'Kaktus', c: 0 }, { w: 'Tannenzapfen', c: 1 }, { w: 'Eichhörnchen', c: 1 }, { w: 'Fisch', c: 2 }, { w: 'Welle', c: 2 }] }
  ]);
  put('wortbild', 'wk_wi06c', [
    { w: 'Krone', opts: ['Krone', 'Krohne', 'Grone'], e: '👑' },
    { w: 'Zelt', opts: ['Zeld', 'Zelt', 'Selt'], e: '⛺' },
    { w: 'Korb', opts: ['Korp', 'Kob', 'Korb'], e: '🧺' },
    { w: 'Kamel', opts: ['Kamel', 'Kammel', 'Kamehl'], e: '🐫' },
    { w: 'Gold', opts: ['Golt', 'Gold', 'Gols'], e: '🥇' }
  ], [
    { w: 'Teppich', opts: ['Tepich', 'Teppisch', 'Teppich'] },
    { w: 'Laterne', opts: ['Laterne', 'Lalerne', 'Latärne'], e: '🏮' },
    { w: 'König', opts: ['Könich', 'König', 'Köning'], e: '🤴' },
    { w: 'Kerze', opts: ['Kerse', 'Kärze', 'Kerze'], e: '🕯️' },
    { w: 'Wüste', opts: ['Wüste', 'Wüßte', 'Wüstte'], e: '🏜️' }
  ], [
    { w: 'Weihrauch', opts: ['Weirauch', 'Weihrauch', 'Weihrauh'] },
    { w: 'Karawane', opts: ['Karavane', 'Karawahne', 'Karawane'], e: '🐫' },
    { w: 'Sternsinger', opts: ['Sternsinger', 'Sternsiger', 'Stärnsinger'], e: '🌟' },
    { w: 'Geschenk', opts: ['Geschänk', 'Geschenk', 'Gescheng'], e: '🎁' },
    { w: 'Dattelpalme', opts: ['Datelpalme', 'Dattelpalmme', 'Dattelpalme'], e: '🌴' }
  ]);

  /* ---- Der Stern über dem Stall: Satztreppen und Quatschwörter ---- */
  put('treppe', 'wk_wi06d', [
    { steps: ['Der Stern.', 'Der Stern ist hell.', 'Der Stern ist hell und gelb.'], check: { s: 'Der Stern ist dunkel.', r: false } },
    { steps: ['Das Schaf.', 'Das Schaf ist weiß.', 'Das Schaf ist weiß und weich.'], check: { s: 'Das Schaf ist weiß.', r: true } },
    { steps: ['Der Stall.', 'Der Stall ist klein.', 'Der Stall ist klein und warm.'], check: { s: 'Der Stall ist groß.', r: false } },
    { steps: ['Die Krone.', 'Die Krone ist aus Gold.', 'Die Krone ist aus Gold und glänzt.'], check: { s: 'Die Krone glänzt.', r: true } },
    { steps: ['Das Kamel.', 'Das Kamel ist müde.', 'Das Kamel ist müde und legt sich hin.'], check: { s: 'Das Kamel rennt.', r: false } }
  ], [
    { steps: ['Die Könige.', 'Die Könige kommen.', 'Die Könige kommen zum Stall.', 'Die Könige kommen mit Geschenken zum Stall.'], check: { s: 'Die Könige bringen Geschenke.', r: true } },
    { steps: ['Der Stern.', 'Der Stern bleibt stehen.', 'Der Stern bleibt über dem Stall stehen.', 'Der goldene Stern bleibt über dem Stall stehen.'], check: { s: 'Der Stern fliegt weiter.', r: false } },
    { steps: ['Das Kind.', 'Das Kind schläft.', 'Das Kind schläft in der Krippe.', 'Das kleine Kind schläft ruhig in der Krippe.'], check: { s: 'Das Kind schläft im Schnee.', r: false } },
    { steps: ['Das Schaf.', 'Das Schaf steht.', 'Das Schaf steht vor der Tür.', 'Das weiße Schaf steht ganz still vor der Tür.'], check: { s: 'Das Schaf ist still.', r: true } },
    { steps: ['Kaspar.', 'Kaspar kniet.', 'Kaspar kniet vor der Krippe.', 'Kaspar kniet und legt Gold vor die Krippe.'], check: { s: 'Kaspar bringt Gold.', r: true } }
  ], [
    { steps: ['Die Könige reisen.', 'Die Könige reisen lange.', 'Die Könige reisen viele Wochen lang.', 'Die Könige reisen viele Wochen lang durch Wüste und Schnee.', 'Die drei Könige reisen viele Wochen lang durch Wüste und Schnee zum Stall.'], check: { s: 'Die Könige waren nur einen Tag unterwegs.', r: false } },
    { steps: ['Der Schweif leuchtet.', 'Der lange Schweif leuchtet.', 'Der lange Schweif des Sterns leuchtet.', 'Der lange Schweif des Sterns leuchtet golden über dem Dach.'], check: { s: 'Der Stern hat einen Schweif.', r: true } },
    { steps: ['Melchior schenkt.', 'Melchior schenkt Weihrauch.', 'Melchior schenkt dem Kind Weihrauch.', 'Melchior schenkt dem Kind duftenden Weihrauch in einer Schale.'], check: { s: 'Der Weihrauch liegt in einem Korb.', r: false } },
    { steps: ['Balthasar öffnet.', 'Balthasar öffnet ein Kästchen.', 'Balthasar öffnet ein kleines Kästchen mit Myrrhe.', 'Balthasar öffnet langsam ein kleines Kästchen mit Myrrhe.'], check: { s: 'Im Kästchen ist Myrrhe.', r: true } },
    { steps: ['Die Könige ziehen heim.', 'Die Könige ziehen auf einem anderen Weg heim.', 'Am Morgen ziehen die Könige auf einem anderen Weg heim.', 'Am Morgen ziehen die Könige still auf einem anderen Weg in ihr Land.'], check: { s: 'Die Könige nehmen denselben Weg zurück.', r: false } }
  ]);
  put('fehler', 'wk_wi06d', [
    { s: 'Im Stall ist es warm.', swap: ['Stall', 'Ball'], no: ['Stein', 'Stich'] },
    { s: 'Das Kind liegt im Heu.', swap: ['Heu', 'Hai'], no: ['Hut', 'Hahn'] },
    { s: 'Der König trägt eine Krone auf dem Kopf.', swap: ['Krone', 'Kirche'], no: ['Kerne', 'Kröte'] },
    { s: 'Das Kamel hat einen Höcker.', swap: ['Höcker', 'Hocker'], no: ['Henkel', 'Hecht'] },
    { s: 'Das Schaf frisst Gras.', swap: ['Gras', 'Glas'], no: ['Gans', 'Grab'] }
  ], [
    { s: 'Über dem Stall leuchtet ein Stern.', swap: ['Stern', 'Stuhl'], no: ['Sturm', 'Stich'] },
    { s: 'Die Könige bringen dem Kind Geschenke.', swap: ['Geschenke', 'Gespenster'], no: ['Gesichter', 'Gewitter'] },
    { s: 'Josef hält eine Laterne in der Hand.', swap: ['Laterne', 'Lawine'], no: ['Laune', 'Lehne'] },
    { s: 'Das Kamel trinkt Wasser aus dem Brunnen.', swap: ['Brunnen', 'Brummen'], no: ['Brillen', 'Bürsten'] },
    { s: 'Der Schweif des Sterns ist golden.', swap: ['Schweif', 'Schweiß'], no: ['Schrank', 'Scheich'] }
  ], [
    { s: 'Die drei Könige folgen dem Stern viele Nächte lang.', swap: ['Stern', 'Strand'], no: ['Stock', 'Strumpf'] },
    { s: 'Vor der Krippe knien die Könige nieder und legen ihre Gaben ab.', swap: ['Gaben', 'Gabeln'], no: ['Gassen', 'Gardinen'] },
    { s: 'In der Nacht träumen die Könige, dass sie einen anderen Weg nehmen sollen.', swap: ['Weg', 'Wecker'], no: ['Wal', 'Wind'] },
    { s: 'Das Schaf hat sich vor die Stalltür gelegt und hält Wache.', swap: ['Wache', 'Wanne'], no: ['Wange', 'Wolke'] },
    { s: 'Der Wüstenwind hat den Mantel des Königs mit Sand bestäubt.', swap: ['Sand', 'Senf'], no: ['Saft', 'Salat'] }
  ]);

  C.story.push(
    { id: 'wk_wi06k1', sheet: 'wk_wi06', title: 'Die Karawane', need: 0,
      text: 'Ein paar Tage nach Neujahr hört {name} ein fremdes Glöckchen bimmeln. Über den Hügel kommt eine Karawane: zwei Kamele und drei Könige in Mänteln aus Lila, Gelb und Rot. „Wir kommen von weit her“, sagt der König im roten Mantel. „Wir folgen einem hellen Stern, aber im Schnee haben wir den Weg verloren.“ Am Waldrand schlagen die Könige ihr rotes Zelt auf. {name} bringt ihnen einen Korb mit Äpfeln und Nüssen. Am Abend hält {name} die kleine Laterne hoch und zeigt zum Himmel. Dort steht der Stern, der so lange auf jemanden gewartet hat.' },
    { id: 'wk_wi06k2', sheet: 'wk_wi06', title: 'Gold, Weihrauch und Myrrhe', need: 4,
      text: 'Am Dreikönigstag ziehen die Sternsinger mit ihrem goldenen Stern von Haus zu Haus. Sie singen, und über jede Tür schreiben sie mit Kreide einen Segen. Die Könige gehen mit ihnen, und {name} trägt die Laterne voran. Oben am Hügel steht der kleine Stall, und genau darüber bleibt der Stern stehen. Leise treten die Könige ein und knien vor der Krippe nieder. Sie legen Gold, Weihrauch und Myrrhe in das Stroh, und das Schaf an der Tür blökt zufrieden. Am nächsten Morgen ist das rote Zelt verschwunden. Nur im Schnee liegt eine kleine goldene Krone, gerade so groß, dass sie {name} passt.' }
  );
})(window.L = window.L || {});

/* ---- wk_wi07.js ---- */
/* Woche 7 (12.–18.1.) – Der Eisweiher: Schlittschuh und Eiskristalle.
 * Orte (Bild): Der Eisweiher, Der Schlittenhang, Die Eiskristalle, Die Wärmhütte.
 * Roter Faden: Der Großvater prüft das Eis, die Holzente zeigt, wo es sicher ist. Am Waldrand lässt
 * {name} die kleine Laterne in den Eiskristallen funkeln. Eis nur mit Erwachsenen.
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
  function W(w, e) { return { w: w, e: e }; }

  C.sheets.push({ id: 'wk_wi07', name: 'Der Eisweiher', book: 'Winter', season: 'winter', week: 7, color: '#7d9bb5' });
  C.wochen.wk_wi07 = {
    thema: 'Der Eisweiher: Schlittschuh und Eiskristalle',
    gruss: 'Diese Woche ist der Weiher fest zugefroren. Die Kinder gleiten über das Eis, und am Waldrand funkeln Eiskristalle.',
    vorschau: 'Bald friert der Weiher zu. Dann holen wir Schlitten und Schlittschuhe hervor.',
    spruch: ['Glitzer, Glitzer, Eis und Schnee,', 'still schläft unten tief der See.', 'Oben gleiten wir im Kreis,', 'leicht wie Federn auf dem Eis.'],
    fund: { e: '❄️', t: 'Eiskristall' },
    szene: 'Heller Wintertag mit Sonne und Wolke: vorn der zugefrorene Eisweiher mit vier Kindern, einem kleinen Schlitten und einer Holzente; links dahinter der Schlittenhang mit Schneemann, zwei Kindern und zwei Schlitten; rechts in der Mitte große Eiskristalle mit Schneehase und einem kleinen Zwerg; oben vor den Tannen die Wärmhütte mit Holzstapel, Bank, einem Kessel über dem Feuer und einer Figur mit roter Mütze.'
  };

  C.places.push(
    { id: 'wk_wi07a', sheet: 'wk_wi07', name: 'Der Eisweiher', acc: 'den Eisweiher', to: 'zum Eisweiher', dat: 'dem Eisweiher',
      unlock: 0, color: '#8fb3cc', mix: { luecke: 4, wortleiter: 3 },
      intro: 'Der Weiher ist dick zugefroren. Vier Kinder gleiten vorsichtig über das blanke Eis, und eine Holzente schaut ihnen zu. Der Großvater hat vorher genau geprüft, ob das Eis trägt.',
      outdoor: [
        'Geh nur mit einem Erwachsenen aufs Eis, und nur dort, wo es sicher trägt.',
        'Schlitter auf einer festgetretenen Schneespur ein Stück wie auf Schlittschuhen.',
        'Stell abends einen Becher Wasser hinaus. Wie dick ist das Eis am Morgen?',
        'Schau dir gefrorenes Wasser genau an. Sind kleine Luftblasen im Eis eingeschlossen?'
      ],
      hands: [
        'Zieh dicke Socken an und gleite auf einem glatten Boden wie auf dem Eis.',
        'Friere mit einem Erwachsenen Wasser mit Beeren und Blättern in einer flachen Schale ein und häng die Eisscheibe in einen Baum.',
        'Mal mit dem Finger Kreise und Achten auf ein beschlagenes Fenster, so wie Kufen auf dem Eis.'
      ],
      bild: 'Ein zugefrorener Weiher, darauf vier Kinder aus Holz mit bunten Mützen, ein kleiner Schlitten und eine Holzente.' },
    { id: 'wk_wi07b', sheet: 'wk_wi07', name: 'Der Schlittenhang', acc: 'den Schlittenhang', to: 'zum Schlittenhang', dat: 'dem Schlittenhang',
      unlock: 1, color: '#b9734f', mix: { kompo: 3, blitz: 3 },
      intro: 'Am Hang neben den Tannen steht ein Schneemann mit schwarzem Hut. Zwei Kinder ziehen ihre Schlitten hinauf. Gleich sausen sie wieder hinunter.',
      outdoor: [
        'Such dir einen kleinen Hang und rodle mit einem Erwachsenen hinunter.',
        'Bau einen Schneemann und gib ihm einen Hut oder eine Mütze.',
        'Lass dich rücklings in den Schnee fallen und mach mit Armen und Beinen einen Schneeengel.',
        'Zieh einen Schlitten mit einem Stofftier den Hang hinauf. Ist er schwer?'
      ],
      hands: [
        'Roll aus Knete drei Kugeln, eine große, eine mittlere und eine kleine, und bau daraus einen Schneemann.',
        'Bau aus Stöckchen und Bindfaden einen kleinen Schlitten.',
        'Reiß weißes Papier in Stücke und kleb damit einen Schneemann auf dunkles Papier.'
      ],
      bild: 'Ein verschneiter Hang mit einem Schneemann mit schwarzem Hut, davor zwei Kinder aus Holz und zwei Schlitten.' },
    { id: 'wk_wi07c', sheet: 'wk_wi07', name: 'Die Eiskristalle', acc: 'die Eiskristalle', to: 'zu den Eiskristallen', dat: 'den Eiskristallen',
      unlock: 3, color: '#9fbfd6', mix: { ieei: 4, wortsuche: 3 },
      intro: 'Am Waldrand ragen große Eiskristalle aus dem Schnee. Sie glänzen wie Glas in der Sonne. Ein Schneehase sitzt davor, und ein kleiner Zwerg mit weißer Mütze bestaunt das Funkeln.',
      outdoor: [
        'Fang eine Schneeflocke auf einem dunklen Ärmel und schau sie dir ganz genau an. Wie viele Zacken hat sie?',
        'Such an Zweigen, Gräsern oder Zäunen nach Raureif. Er sieht aus wie feine Federn aus Eis.',
        'Such einen Eiszapfen und schau von der Seite, wie das Licht durch ihn hindurchscheint. Stell dich nie darunter.',
        'Geh am Morgen ans Fenster und schau, ob Eisblumen daran gewachsen sind.'
      ],
      hands: [
        'Falte ein Blatt Papier mehrmals und schneide Zacken hinein. Falte es auf: ein Schneekristall!',
        'Leg mit Zahnstochern einen Stern mit sechs Strahlen.',
        'Mal mit weißer Kreide Eiskristalle auf dunkles Papier.'
      ],
      bild: 'Große, durchscheinende Eiskristalle im Schnee, davor ein Schneehase und ein kleiner Zwerg mit weißer Mütze.' },
    { id: 'wk_wi07d', sheet: 'wk_wi07', name: 'Die Wärmhütte', acc: 'die Wärmhütte', to: 'zur Wärmhütte', dat: 'der Wärmhütte',
      unlock: 5, color: '#a8744a', mix: { tu: 3, minibuch: 3 },
      intro: 'Oben vor den Tannen steht die Wärmhütte. Neben der Tür liegt ein Stapel Holz, und über dem Feuer dampft ein Kessel mit heißem Apfelsaft. Wer vom Eis kommt, darf sich hier auf der Bank aufwärmen.',
      outdoor: [
        'Hol mit einem Erwachsenen ein paar Holzscheite herein und schichte sie ordentlich auf.',
        'Komm nach dem Spielen im Schnee herein und spür, wie deine Finger langsam warm werden.',
        'Schau, aus welchen Schornsteinen Rauch aufsteigt. Wohin weht der Wind ihn?',
        'Klopf dir vor der Tür den Schnee von den Stiefeln, bevor du hineingehst.'
      ],
      hands: [
        'Mach mit einem Erwachsenen warmen Apfelsaft mit einer Zimtstange.',
        'Leg deine nassen Handschuhe zum Trocknen an einen warmen Ort.',
        'Bau aus Holzklötzen einen Holzstapel, so ordentlich wie vor der Hütte.'
      ],
      bild: 'Eine kleine Holzhütte mit Schnee auf dem Dach, daneben ein Holzstapel und eine Bank, davor eine Figur mit roter Mütze und ein Kessel über dem Feuer.' }
  );

  /* ---- Der Eisweiher: Lückensätze und Wortleitern ---- */
  put('luecke', 'wk_wi07a', [
    { s: 'Die Ente ruft: _!', ok: 'Quak', no: ['Muh', 'Mäh'] },
    { s: 'Im Winter ist es _.', ok: 'kalt', no: ['heiß', 'grün'] },
    { s: 'Der Hase hat lange _.', ok: 'Ohren', no: ['Hosen', 'Socken'] },
    { s: 'Auf dem Weiher ist _.', ok: 'Eis', no: ['Sand', 'Brot'] },
    { s: 'Wir rodeln mit dem _.', ok: 'Schlitten', no: ['Schlüssel', 'Schinken'] }
  ], [
    { s: 'Das Eis auf dem Weiher ist dick und _.', ok: 'fest', no: ['weich', 'warm'] },
    { s: 'Unter dem Eis schwimmen die _.', ok: 'Fische', no: ['Vögel', 'Hasen'] },
    { s: 'Mit den Schlittschuhen gleiten wir über das _.', ok: 'Eis', no: ['Dach', 'Feuer'] },
    { s: 'Wenn das Eis knackt, gehen wir sofort ans _.', ok: 'Ufer', no: ['Ohr', 'Dach'] },
    { s: 'Die Ente watschelt über das glatte Eis und _.', ok: 'rutscht', no: ['schwimmt', 'taucht'] }
  ], [
    { s: 'Bevor wir aufs Eis gehen, prüft der Großvater, ob es uns _.', ok: 'trägt', no: ['schmeckt', 'singt'] },
    { s: 'Im blanken Eis sind kleine Luftblasen wie Perlen _.', ok: 'eingefroren', no: ['eingepackt', 'eingeladen'] },
    { s: 'Die Kinder fassen sich an den Händen und laufen eine lange _.', ok: 'Schlange', no: ['Schlinge', 'Schlucht'] },
    { s: 'Wenn es tagelang friert, wird das Eis jeden Tag ein wenig _.', ok: 'dicker', no: ['dünner', 'wärmer'] },
    { s: 'Nach dem Eislaufen sind unsere Wangen rot und die Zehen _.', ok: 'kalt', no: ['grün', 'heiß'] }
  ]);
  put('wortleiter', 'wk_wi07a', [
    { start: W('Tee', '🍵'), steps: [W('See', '🌊'), W('Fee', '🧚')] },
    { start: W('Maus', '🐭'), steps: [W('Haus', '🏠')] },
    { start: W('Hase', '🐇'), steps: [W('Nase', '👃'), W('Vase', '🏺')] },
    { start: W('Wind', '🌬️'), steps: [W('Kind', '🧒'), W('Rind', '🐄')] },
    { start: W('Zahn', '🦷'), steps: [W('Hahn', '🐓'), W('Kahn', '🛶')] }
  ], [
    { start: W('Bach', '🏞️'), steps: [W('Dach', '🏠')] },
    { start: W('Tanne', '🌲'), steps: [W('Wanne', '🛁')] },
    { start: W('Wurst', '🌭'), steps: [W('Durst', '🥤')] },
    { start: W('Kiste', '📦'), steps: [W('Küste', '🏖️')] },
    { start: W('Rose', '🌹'), steps: [W('Hose', '👖'), W('Hase', '🐇')] }
  ], [
    { start: W('Flocke', '❄️'), steps: [W('Glocke', '🔔')] },
    { start: W('Becher', '🥤'), steps: [W('Bücher', '📚')] },
    { start: W('Mauer', '🧱'), steps: [W('Bauer', '👨‍🌾')] },
    { start: W('Gabel', '🍴'), steps: [W('Kabel', '🔌')] },
    { start: W('Hammer', '🔨'), steps: [W('Hummer', '🦞')] }
  ]);

  /* ---- Der Schlittenhang: Wörter zusammensetzen und Blitzlesen ---- */
  put('kompo', 'wk_wi07b', [
    { parts: ['Schnee', 'ball'], w: 'Schnee|ball', e: '❄️' },
    { parts: ['Eis', 'bahn'], w: 'Eis|bahn', e: '⛸️' },
    { parts: ['Hand', 'schuh'], w: 'Hand|schuh', e: '🧤' },
    { parts: ['Wind', 'jacke'], w: 'Wind|ja|cke', e: '🧥' },
    { parts: ['Rodel', 'bahn'], w: 'Ro|del|bahn', e: '🛷' }
  ], [
    { parts: ['Schlitten', 'hang'], w: 'Schlit|ten|hang', e: '🛷' },
    { parts: ['Winter', 'stiefel'], w: 'Win|ter|stie|fel', e: '🥾' },
    { parts: ['Schnee', 'engel'], w: 'Schnee|en|gel', e: '👼' },
    { parts: ['Möhren', 'nase'], w: 'Möh|ren|na|se', e: '🥕' },
    { parts: ['Zipfel', 'mütze'], w: 'Zip|fel|müt|ze', e: '🧢' }
  ], [
    { parts: ['Schnee', 'mann', 'hut'], w: 'Schnee|mann|hut', e: '🎩', decoy: ['Hund'] },
    { parts: ['Winter', 'sonnen', 'schein'], w: 'Win|ter|son|nen|schein', e: '☀️', decoy: ['Topf'] },
    { parts: ['Schnee', 'flocken', 'tanz'], w: 'Schnee|flo|cken|tanz', e: '❄️', decoy: ['Hut'] },
    { parts: ['Holz', 'schlitten', 'kufe'], w: 'Holz|schlit|ten|ku|fe', e: '🛷', decoy: ['Stein'] },
    { parts: ['Berg', 'hütten', 'tee'], w: 'Berg|hüt|ten|tee', e: '🍵', decoy: ['Kuh'] }
  ]);
  put('blitz', 'wk_wi07b', [
    { w: 'Hang', no: ['Hand', 'Gang'] },
    { w: 'Hut', no: ['Mut', 'Hund'] },
    { w: 'Rodel', no: ['Rudel', 'Nudel'] },
    { w: 'Schnee', no: ['Schere', 'Schnecke'] },
    { w: 'Nase', no: ['Hase', 'Nest'] }
  ], [
    { w: 'Schlitten', no: ['Schlitzen', 'Schnitten'] },
    { w: 'Möhre', no: ['Mühle', 'Röhre'] },
    { w: 'Kohle', no: ['Kehle', 'Kohl'] },
    { w: 'Mütze', no: ['Pfütze', 'Mücke'] },
    { w: 'Kufen', no: ['Kugeln', 'Kuchen'] }
  ], [
    { w: 'Schneemann', no: ['Schneeman', 'Schnemann'] },
    { w: 'rodeln', no: ['radeln', 'rudern'] },
    { w: 'Schlittenhang', no: ['Schlittenhund', 'Schlittenfang'] },
    { w: 'Zipfelmütze', no: ['Zipfelmuster', 'Zapfenmütze'] },
    { w: 'hinuntersausen', no: ['hinunterlaufen', 'hinaufsausen'] }
  ]);

  /* ---- Die Eiskristalle: ie oder ei, Wörter suchen ---- */
  put('ieei', 'wk_wi07c', [
    { w: 'Eis' }, { w: 'Reif' }, { w: 'weiß' }, { w: 'Tier' }, { w: 'Lied' }, { w: 'tief' }
  ], [
    { w: 'Kreis' }, { w: 'Zweig' }, { w: 'Eiszapfen' }, { w: 'Spiegel' }, { w: 'frieren' }, { w: 'Riese' }
  ], [
    { w: 'Raureif' }, { w: 'gleiten' }, { w: 'Eiskristall' }, { w: 'gefrieren' }, { w: 'zierlich' }, { w: 'niedlich' }
  ]);
  put('wortsuche', 'wk_wi07c', [
    { words: ['EIS', 'HASE'], e: ['🧊', '🐇'] },
    { words: ['REIF', 'SONNE'], e: ['❄️', '☀️'] },
    { words: ['ZWERG', 'MÜTZE'] },
    { words: ['KALT', 'HELL'] },
    { words: ['SCHNEE', 'OHR'], e: ['⛄', '👂'] }
  ], [
    { words: ['ZACKE', 'GLANZ', 'EIS'] },
    { words: ['FROST', 'REIF', 'HASE'], e: ['🥶', '❄️', '🐇'] },
    { words: ['LICHT', 'SONNE', 'EIS'], e: ['💡', '☀️', '🧊'] },
    { words: ['ZWERG', 'STERN', 'GLAS'] },
    { words: ['FLOCKE', 'WIND', 'EIS'], size: 6, e: ['❄️', '🌬️', '🧊'] }
  ], [
    { words: ['ZAPFEN', 'KÄLTE', 'REIF'], size: 6 },
    { words: ['FUNKEN', 'SPITZE', 'EIS'], size: 6 },
    { words: ['ZWERG', 'MÜTZE', 'HASE', 'EIS'], size: 6 },
    { words: ['FROST', 'WINTER', 'KALT'], size: 6 },
    { words: ['SCHNEE', 'STERN', 'LICHT', 'REIF'], size: 6 }
  ]);

  /* ---- Die Wärmhütte: Aufträge ausführen und kleine Bücher ---- */
  put('tu', 'wk_wi07d', [
    { s: 'Tipp auf den Kessel.', things: [M('kessel', 'svg:topf', 'Kessel'), M('bank', '🪑', 'Bank'), M('holz', 'svg:holz', 'Holz')], ans: { tap: 'kessel' } },
    { s: 'Tipp auf die Mütze.', things: [M('schal', '🧣', 'Schal'), M('muetze', '🧢', 'Mütze'), M('handschuh', '🧤', 'Handschuh')], ans: { tap: 'muetze' } },
    { s: 'Gib dem Hasen die Möhre.', things: [M('moehre', '🥕', 'Möhre'), M('eis', '🧊', 'Eis')], targets: [M('hase', '🐇', 'Hase'), M('ente', '🦆', 'Ente')], ans: { drag: 'moehre', to: 'hase' } },
    { s: 'Leg den Schal auf die Bank.', things: [M('apfel', '🍎', 'Apfel'), M('schal', '🧣', 'Schal')], targets: [M('feuer', '🔥', 'Feuer'), M('bank', '🪑', 'Bank')], ans: { drag: 'schal', to: 'bank' } },
    { s: 'Tipp auf den Becher.', things: [M('kanne', 'svg:kanne', 'Kanne'), M('teller', '🍽️', 'Teller'), M('becher', '☕', 'Becher')], ans: { tap: 'becher' } }
  ], [
    { s: 'Stell die nassen Stiefel neben den Ofen.', things: [M('stiefel', '👢', 'Stiefel'), M('buch', '📖', 'Buch')], targets: [M('tuer', '🚪', 'Tür'), M('ofen', 'svg:ofen', 'Ofen')], ans: { drag: 'stiefel', to: 'ofen' } },
    { s: 'Gieß mit der Kanne Apfelsaft in den Becher.', things: [M('schnee', '❄️', 'Schnee'), M('kanne', 'svg:kanne', 'Kanne')], targets: [M('becher', '☕', 'Becher'), M('stiefel', '👢', 'Stiefel')], ans: { drag: 'kanne', to: 'becher' } },
    { s: 'Leg einen Apfel in den Kessel.', things: [M('apfel', '🍎', 'Apfel'), M('stein', 'svg:stein', 'Stein')], targets: [M('schlitten', '🛷', 'Schlitten'), M('kessel', 'svg:topf', 'Kessel')], ans: { drag: 'apfel', to: 'kessel' } },
    { s: 'Tipp auf das, was uns wärmt.', things: [M('eis', '🧊', 'Eis'), M('feuer', '🔥', 'Feuer'), M('schnee', '❄️', 'Schnee')], ans: { tap: 'feuer' } },
    { s: 'Leg den nassen Handschuh auf die Bank am Feuer.', things: [M('handschuh', '🧤', 'Handschuh'), M('hut', '🎩', 'Hut')], targets: [M('bank', '🪑', 'Bank'), M('weiher', '🧊', 'Weiher')], ans: { drag: 'handschuh', to: 'bank' } }
  ], [
    { s: 'In der Hütte fehlt noch Holz. Trag ein Scheit vom Stapel zum Feuer unter dem Kessel.', things: [M('schnee', '❄️', 'Schnee'), M('holz', 'svg:holz', 'Scheit'), M('apfel', '🍎', 'Apfel')], targets: [M('feuer', '🔥', 'Feuer'), M('bank', '🪑', 'Bank')], ans: { drag: 'holz', to: 'feuer' } },
    { s: 'Der Apfelsaft ist fertig. Tipp nicht auf die Kanne, sondern auf den Becher, aus dem du trinkst.', things: [M('kanne', 'svg:kanne', 'Kanne'), M('becher', '☕', 'Becher'), M('kessel', 'svg:topf', 'Kessel')], ans: { tap: 'becher' } },
    { s: 'Draußen ist es kalt geworden. Leg dem Schneemann den Schal um, damit er nicht friert.', things: [M('kerze', '🕯️', 'Kerze'), M('schal', '🧣', 'Schal'), M('holz', 'svg:holz', 'Holz')], targets: [M('hase', '🐇', 'Hase'), M('schneemann', '⛄', 'Schneemann')], ans: { drag: 'schal', to: 'schneemann' } },
    { s: 'Die Schlittschuhe sind nass. Leg sie zum Trocknen nicht in den Schnee, sondern auf die Bank.', things: [M('schlittschuh', '⛸️', 'Schlittschuhe'), M('apfel', '🍎', 'Apfel')], targets: [M('schnee', '❄️', 'Schnee'), M('bank', '🪑', 'Bank')], ans: { drag: 'schlittschuh', to: 'bank' } },
    { s: 'Der Zwerg möchte sich aufwärmen. Bring ihn zur Hütte und nicht zum Eis.', things: [M('zwerg', '🧙', 'Zwerg'), M('hase', '🐇', 'Hase')], targets: [M('eis', '🧊', 'Eis'), M('huette', '🏠', 'Hütte')], ans: { drag: 'zwerg', to: 'huette' } }
  ]);
  put('minibuch', 'wk_wi07d', [
    { title: 'Die Hütte', e: '🏠', pages: ['Die Hütte ist klein.', 'Drinnen ist es warm.', 'Wir sitzen auf der Bank.'],
      q: { q: 'Wie ist es in der Hütte?', opts: ['nass', 'warm', 'laut'], ok: 1 } },
    { title: 'Der Kessel', e: '🔥', pages: ['Das Feuer brennt.', 'Der Kessel ist heiß.', 'Es dampft und duftet.'],
      q: { q: 'Was ist heiß?', opts: ['die Bank', 'der Schnee', 'der Kessel'], ok: 2 } },
    { title: 'Kalte Hände', e: '🧤', pages: ['Mir ist kalt.', 'Ich puste in die Hände.', 'Nun sind sie warm.'],
      q: { q: 'Wohin pustet das Kind?', opts: ['in die Hände', 'in den Schnee', 'in den Tee'], ok: 0 } },
    { title: 'Das Holz', e: '🌲', pages: ['Opa hackt Holz.', 'Ich trage es zur Hütte.', 'Wir legen es auf den Stapel.'],
      q: { q: 'Wer hackt Holz?', opts: ['Oma', 'Opa', 'der Hase'], ok: 1 } },
    { title: 'Der Hase', e: '🐇', pages: ['Ein Hase hoppelt vorbei.', 'Er sieht das Feuer.', 'Dann hoppelt er weiter.'],
      q: { q: 'Was sieht der Hase?', opts: ['das Eis', 'das Feuer', 'den Mond'], ok: 1 } }
  ], [
    { title: 'Nach dem Eislaufen', e: '⛸️', pages: ['Die Kinder kommen vom Weiher.', 'Ihre Wangen sind rot vor Kälte.', 'In der Hütte ziehen sie die Stiefel aus.', 'Dann setzen sie sich ans Feuer.'],
      q: { q: 'Wo setzen sich die Kinder hin?', opts: ['an den Weiher', 'ans Feuer', 'auf den Schlitten'], ok: 1 } },
    { title: 'Heißer Apfelsaft', e: '🍎', pages: ['Im Kessel wird Apfelsaft warm.', 'Die Großmutter gibt eine Zimtstange hinein.', 'Bald duftet die ganze Hütte.', 'Jeder bekommt einen vollen Becher.'],
      q: { q: 'Was gibt die Großmutter hinein?', opts: ['eine Zimtstange', 'einen Löffel Honig', 'eine Möhre'], ok: 0 } },
    { title: 'Der Holzstapel', e: '🌲', pages: ['Neben der Hütte liegt viel Holz.', 'Im Sommer hat der Großvater es gehackt.', 'Jetzt ist es schön trocken.', 'Es brennt gut und hält die Hütte warm.'],
      q: { q: 'Wann hat der Großvater das Holz gehackt?', opts: ['im Winter', 'gestern', 'im Sommer'], ok: 2 } },
    { title: 'Nasse Handschuhe', e: '🧤', pages: ['Die Handschuhe sind ganz nass vom Schnee.', '{name} hängt sie neben das Feuer.', 'Bald dampfen sie ein bisschen.', 'Nach einer Weile sind sie trocken und warm.'],
      q: { q: 'Wohin hängt {name} die Handschuhe?', opts: ['neben das Feuer', 'an den Baum', 'in den Schnee'], ok: 0 } },
    { title: 'Der Hüttenwirt', e: '🏠', pages: ['Vor der Hütte steht ein Mann mit roter Mütze.', 'Er passt gut auf das Feuer auf.', 'Wer friert, bekommt bei ihm einen Platz auf der Bank.', 'Für die Kinder hat er warme Decken.'],
      q: { q: 'Was hat der Mann für die Kinder?', opts: ['Schlittschuhe', 'warme Decken', 'Schneebälle'], ok: 1 } }
  ], [
    { title: 'Warum das Eis trägt', e: '🧊',
      pages: ['Wenn es viele Nächte lang friert, wird das Wasser im Weiher zu Eis. Zuerst ist die Eisschicht ganz dünn.', 'Mit jeder kalten Nacht wird sie dicker. Erst wenn sie dick genug ist, darf man darauf gehen.', 'Darum prüfen die Erwachsenen das Eis immer zuerst. Sie wissen, wo es sicher ist.', 'Unter dem Eis ist das Wasser nicht gefroren. Dort schwimmen die Fische ganz langsam.'],
      q: { q: 'Wo schwimmen die Fische im Winter?', opts: ['auf dem Eis', 'unter dem Eis', 'im Kessel'], ok: 1 } },
    { title: 'Die Holzente', e: '🦆',
      pages: ['Auf dem Weiher steht eine Ente aus Holz. Der Großvater hat sie geschnitzt.', 'Sie zeigt den Kindern, bis wohin das Eis sicher ist.', 'Hinter der Ente ist das Eis zu dünn. Dort darf niemand hinlaufen.', 'So passt die kleine Holzente auf alle auf.'],
      q: { q: 'Was zeigt die Holzente?', opts: ['wo die Hütte steht', 'wo das Eis sicher ist', 'wo die Fische schlafen'], ok: 1 } },
    { title: 'Das Feuer unter dem Kessel', e: '🔥',
      pages: ['Unter dem Kessel brennt ein kleines Feuer. Es knistert und knackt.', 'Der Mann mit der roten Mütze legt nur trockenes Holz nach. Nasses Holz würde qualmen.', 'Die Kinder halten ihre Hände in die Wärme. Ihre Finger kribbeln.', 'Das Kribbeln zeigt: Jetzt kommt die Wärme zurück in die Finger.'],
      q: { q: 'Warum legt der Mann nur trockenes Holz nach?', opts: ['Nasses Holz würde qualmen.', 'Trockenes Holz ist schwerer.', 'Nasses Holz ist zu laut.'], ok: 0 } },
    { title: 'Eine Pause auf der Bank', e: '🪑',
      pages: ['{name} sitzt auf der Bank vor der Hütte und hält den warmen Becher fest.', 'Von hier kann man den ganzen Weiher sehen. Die Kinder ziehen dort ihre Kreise.', 'Die Sonne steht schon tief über den Tannen. Bald wird es dunkel.', 'Dann zündet {name} die kleine Laterne an, und alle gehen gemeinsam heim.'],
      q: { q: 'Was zündet {name} an?', opts: ['das Feuer', 'die kleine Laterne', 'eine Kerze im Fenster'], ok: 1 } },
    { title: 'Ein Kessel für alle', e: '🍵',
      pages: ['Jeder, der zur Wärmhütte kommt, bringt etwas mit. Der Bäcker bringt Brot, die Nachbarin bringt Äpfel.', 'Die Kinder sammeln trockene Zweige für das Feuer.', 'Alles kommt zusammen in die Hütte. So reicht es für alle.', 'Am Ende des Tages ist der Kessel leer, aber alle sind satt und warm.'],
      q: { q: 'Was bringt die Nachbarin mit?', opts: ['Brot', 'Äpfel', 'Zweige'], ok: 1 } }
  ]);

  C.story.push(
    { id: 'wk_wi07k1', sheet: 'wk_wi07', title: 'Auf dem Eis', need: 0,
      text: 'Nach vielen kalten Nächten ist der Weiher fest zugefroren. Der Großvater klopft mit seinem Stock aufs Eis und horcht. „Es trägt“, sagt er und stellt die kleine Holzente dorthin, wo das sichere Eis aufhört. Dann gleiten die Kinder los, und {name} gleitet mit. Erst geht es wackelig, dann immer leichter, wie eine Feder im Wind. Am Hang daneben sausen die Schlitten an einem Schneemann mit schwarzem Hut vorbei. Unter dem blanken Eis sieht {name} einen Fisch, der ganz langsam seine Kreise zieht. „Er schläft fast“, flüstert der Großvater.' },
    { id: 'wk_wi07k2', sheet: 'wk_wi07', title: 'Licht im Eis', need: 4,
      text: 'Am Nachmittag entdeckt {name} am Waldrand etwas Wunderbares. Dort ragen große Eiskristalle aus dem Schnee, klar wie Glas. Ein Schneehase sitzt davor, und ein kleiner Zwerg mit weißer Mütze nickt {name} freundlich zu. „Die hat der Frost in den kalten Nächten gebaut“, sagt der Zwerg. „Halt einmal dein Licht daran.“ {name} hält die kleine Laterne ganz nah an das Eis. Da funkeln die Kristalle in allen Farben, rot, gelb und blau. Danach wärmen sich alle in der Hütte am Kessel mit heißem Apfelsaft.' }
  );
})(window.L = window.L || {});

/* ---- wk_wi08.js ---- */
/* Woche 8 (19.–25.1.) – Spuren im Schnee und das Futterhaus.
 * Orte (Bild): Das Futterhaus, Die Hasenspur, Der Fuchsbau, Die Futterkrippe.
 * Roter Faden: Der Großvater lehrt {name}, die Spuren im Schnee zu lesen; mit dem Förster geht es zur
 * Futterkrippe, und in der Dämmerung leuchtet wieder die kleine Laterne.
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

  C.sheets.push({ id: 'wk_wi08', name: 'Spuren im Schnee', book: 'Winter', season: 'winter', week: 8, color: '#7a8a6a' });
  C.wochen.wk_wi08 = {
    thema: 'Spuren im Schnee und das Futterhaus',
    gruss: 'Diese Woche erzählt der Schnee Geschichten. Wer ist hier gelaufen? Am Futterhaus warten schon die Vögel.',
    vorschau: 'Bald lesen wir Spuren im Schnee. Das Futterhaus wird für die Vögel gefüllt.',
    spruch: ['Ein Hase hüpft, ein Fuchs schleicht sacht,', 'ein Reh kam leise in der Nacht.', 'Der Schnee hat alles aufgeschrieben,', 'die Spuren sind für uns geblieben.'],
    fund: { e: '🌰', t: 'Haselnuss' },
    szene: 'Sonniger Wintertag im Wald: vorn das Futterhaus auf einem Pfahl mit Amsel, Meise, Nüssen und einem Kind; rechts in der Mitte die Hasenspur am Busch mit roten Beeren und einem Schneehasen; links der Fuchsbau unter einem verschneiten Felsen mit dem Fuchs und einer Pfotenspur davor; oben die Futterkrippe mit Heu, an der ein Reh, ein Hirsch und ein Schneehase fressen. Am Weg sitzt ein Eichhörnchen, am Himmel fliegt ein Vogel.'
  };

  C.places.push(
    { id: 'wk_wi08a', sheet: 'wk_wi08', name: 'Das Futterhaus', acc: 'das Futterhaus', to: 'zum Futterhaus', dat: 'dem Futterhaus',
      unlock: 0, color: '#9a7b4f', mix: { rezept: 3, wortfamilie: 3 },
      intro: 'Am Weg steht ein kleines Futterhaus auf einem Pfahl. Das Kind hat Körner und Nüsse hineingestreut. Schon kommen die Amsel und die Meise und picken.',
      outdoor: [
        'Häng mit einem Erwachsenen Futter für die Vögel auf und schau, wer zuerst kommt.',
        'Stell eine flache Schale mit Wasser hinaus. Auch Vögel haben im Winter Durst.',
        'Bleib ganz still in der Nähe eines Futterhauses stehen. Wie viele verschiedene Vögel siehst du?',
        'Schau, welcher Vogel am Boden pickt und welcher lieber oben im Futterhaus sitzt.'
      ],
      hands: [
        'Mach mit einem Erwachsenen einen Meisenknödel aus Fett, Haferflocken und Körnern.',
        'Fädle Erdnüsse in der Schale auf einen Faden und häng die Kette in einen Strauch.',
        'Mal eine Meise mit gelbem Bauch und blauer Mütze.'
      ],
      bild: 'Ein Futterhaus mit verschneitem Dach auf einem Holzpfahl, darunter eine Amsel, eine gelbe Meise und Nüsse im Schnee, daneben ein Kind mit blauer Mütze.' },
    { id: 'wk_wi08b', sheet: 'wk_wi08', name: 'Die Hasenspur', acc: 'die Hasenspur', to: 'zur Hasenspur', dat: 'der Hasenspur',
      unlock: 1, color: '#b8ad96', mix: { weg: 3, raetsel: 3 },
      intro: 'Am Busch mit den roten Beeren sitzt ein Schneehase. Im Schnee sieht man seine Spur: zwei lange Abdrücke vorn und zwei kleine dahinter. Wohin ist er überall gehoppelt?',
      outdoor: [
        'Such draußen Spuren im Schnee oder im Matsch. Sind es Spuren von Menschen, Hunden oder Vögeln?',
        'Lauf im frischen Schnee eine Spur und lass ein anderes Kind ihr folgen.',
        'Hüpf wie ein Hase: erst die Hände nach vorn auf den Boden, dann die Füße weit hinterher.',
        'Such einen Busch mit roten Beeren. Die Beeren sind für die Vögel, nicht für uns.'
      ],
      hands: [
        'Drück deine Hand, einen Finger und deine Faust in Knete. Welche Spuren entstehen?',
        'Tupf mit Fingerfarbe eine Hasenspur über ein großes Blatt Papier.',
        'Schneide mit einem Erwachsenen aus einer Kartoffel einen Stempel und druck damit Spuren.'
      ],
      bild: 'Ein Busch mit roten Beeren im Schnee, davor ein weißer Schneehase und viele kleine Spuren, die über den Weg führen.' },
    { id: 'wk_wi08c', sheet: 'wk_wi08', name: 'Der Fuchsbau', acc: 'den Fuchsbau', to: 'zum Fuchsbau', dat: 'dem Fuchsbau',
      unlock: 3, color: '#c2663a', mix: { reim: 3, wfrage: 3 },
      intro: 'Unter einem großen Felsen hat der Fuchs seinen Bau. Gerade schaut er heraus und schnuppert. Vor dem Eingang sieht man seine Spur, Pfote vor Pfote wie an einer Schnur.',
      outdoor: [
        'Geh ganz leise wie ein Fuchs und setz einen Fuß genau vor den anderen.',
        'Such draußen ein Loch in der Erde oder unter Wurzeln. Wer könnte darin wohnen? Steck nicht die Hand hinein.',
        'Schnupper wie ein Fuchs in die Luft. Was kannst du riechen?',
        'Lauf eine schnurgerade Spur durch den Schnee und schau dann zurück.'
      ],
      hands: [
        'Bau aus einer Decke und Kissen einen gemütlichen Fuchsbau zum Hineinkriechen.',
        'Forme aus orangefarbener Knete einen Fuchs mit buschigem Schwanz.',
        'Mal einen Fuchs, der aus seinem Bau schaut.'
      ],
      bild: 'Ein verschneiter Felsen mit einem dunklen Loch, davor ein roter Fuchs und eine Pfotenspur, daneben ein kahler Baum.' },
    { id: 'wk_wi08d', sheet: 'wk_wi08', name: 'Die Futterkrippe', acc: 'die Futterkrippe', to: 'zur Futterkrippe', dat: 'der Futterkrippe',
      unlock: 5, color: '#8a6a44', mix: { puzzle: 3, rf: 4 },
      intro: 'Mitten im Schnee steht die Futterkrippe des Försters. Ihr Dach ist dick verschneit, und darunter liegt duftendes Heu. Ein Reh und ein Hirsch fressen in aller Ruhe, und ein Schneehase hockt dabei.',
      outdoor: [
        'Halte mit einem Erwachsenen im Wald Ausschau nach einer Futterkrippe. Bleib weit weg, damit die Tiere keine Angst bekommen.',
        'Such Spuren von Rehen. Sie sehen aus wie zwei schmale Hälften eines Herzens.',
        'Riech an Heu oder trockenem Gras und erzähl, wonach es duftet.',
        'Bleib am Waldrand ganz still stehen. Vielleicht siehst du ein Reh?'
      ],
      hands: [
        'Bau aus Stöckchen eine kleine Futterkrippe mit einem Dach.',
        'Leg aus Zweigen ein Geweih und halte es dir an den Kopf.',
        'Füll eine Schachtel mit Heu oder Papierschnipseln und lass deine Spieltiere daraus fressen.'
      ],
      bild: 'Eine hölzerne Futterkrippe mit verschneitem Dach und Heu, davor ein Reh, ein Hirsch mit Geweih und ein kleiner Schneehase.' }
  );

  /* ---- Das Futterhaus: Rezepte und Wortfamilien ---- */
  put('rezept', 'wk_wi08a', [
    { title: 'Futter für die Meise', text: 'Wir brauchen Körner, Nüsse und Fett.',
      things: [M('korn', '🌾', 'Körner'), M('salz', '🧂', 'Salz'), M('nuss', '🥜', 'Nüsse'), M('kuchen', '🍰', 'Kuchen'), M('fett', '🧈', 'Fett')], need: ['korn', 'nuss', 'fett'] },
    { title: 'Futter für das Reh', text: 'Wir bringen Heu und Äpfel.',
      things: [M('kuchen', '🍰', 'Kuchen'), M('heu', '🌾', 'Heu'), M('fisch', '🐟', 'Fisch'), M('apfel', '🍎', 'Äpfel'), M('wurst', '🌭', 'Wurst')], need: ['heu', 'apfel'] },
    { title: 'Futter für das Eichhörnchen', text: 'Es mag Nüsse und Zapfen.',
      things: [M('nuss', '🌰', 'Nüsse'), M('kaese', '🧀', 'Käse'), M('zapfen', '🌲', 'Zapfen'), M('fisch', '🐟', 'Fisch'), M('keks', '🍪', 'Keks')], need: ['nuss', 'zapfen'] },
    { title: 'Futter für die Amsel', text: 'Die Amsel mag Äpfel und Rosinen.',
      things: [M('wurst', '🌭', 'Wurst'), M('apfel', '🍎', 'Äpfel'), M('keks', '🍪', 'Keks'), M('rosine', '🍇', 'Rosinen'), M('salz', '🧂', 'Salz')], need: ['apfel', 'rosine'] },
    { title: 'Futter für den Hasen', text: 'Wir bringen Möhren und Heu.',
      things: [M('kaese', '🧀', 'Käse'), M('moehre', '🥕', 'Möhren'), M('keks', '🍪', 'Keks'), M('wurst', '🌭', 'Wurst'), M('heu', '🌾', 'Heu')], need: ['moehre', 'heu'] }
  ], [
    { title: 'Ein Teller für die Vögel', text: 'Auf den Teller kommen Sonnenblumenkerne, Haferflocken und ein halber Apfel.',
      things: [M('kerne', '🌻', 'Kerne'), M('brot', '🍞', 'Brot'), M('hafer', '🥣', 'Haferflocken'), M('milch', '🥛', 'Milch'), M('apfel', '🍎', 'Apfel')], need: ['kerne', 'hafer', 'apfel'] },
    { title: 'Die Futterkette', text: 'Für die Kette brauchen wir einen Faden, Erdnüsse und eine Schere.',
      things: [M('loeffel', '🥄', 'Löffel'), M('faden', '🧵', 'Faden'), M('nuss', '🥜', 'Erdnüsse'), M('stift', '🖍️', 'Stifte'), M('schere', '✂️', 'Schere')], need: ['faden', 'nuss', 'schere'] },
    { title: 'Futter für die Rehe', text: 'In die Krippe legen wir Heu, ein paar Möhren und Kastanien.',
      things: [M('heu', '🌾', 'Heu'), M('schoko', '🍫', 'Schokolade'), M('moehre', '🥕', 'Möhren'), M('saft', '🧃', 'Saft'), M('kastanie', '🌰', 'Kastanien')], need: ['heu', 'moehre', 'kastanie'] },
    { title: 'Das Vogelbad', text: 'Wir brauchen eine flache Schale und frisches Wasser. Ein Stein kommt in die Mitte.',
      things: [M('seife', '🧼', 'Seife'), M('schale', 'svg:schale', 'Schale'), M('wasser', '💧', 'Wasser'), M('brot', '🍞', 'Brot'), M('stein', 'svg:stein', 'Stein')], need: ['schale', 'wasser', 'stein'] },
    { title: 'Der Spurenkorb', text: 'Wir packen eine Lupe, ein Heft und einen Stift ein. So können wir die Spuren aufmalen.',
      things: [M('lupe', '🔍', 'Lupe'), M('ball', '⚽', 'Ball'), M('heft', '📒', 'Heft'), M('teller', '🍽️', 'Teller'), M('stift', '✏️', 'Stift')], need: ['lupe', 'heft', 'stift'] }
  ], [
    { title: 'Meisenknödel', text: 'Zuerst lassen wir Fett in einem Topf schmelzen. Dann rühren wir Haferflocken und Sonnenblumenkerne hinein. Salz und Zucker kommen nicht hinein, sie schaden den Vögeln.',
      things: [M('salz', '🧂', 'Salz'), M('fett', '🧈', 'Fett'), M('zucker', '🍬', 'Zucker'), M('hafer', '🥣', 'Haferflocken'), M('kerne', '🌻', 'Kerne')], need: ['fett', 'hafer', 'kerne'] },
    { title: 'Weiches Futter', text: 'Amsel und Rotkehlchen fressen nicht gern harte Körner. Sie mögen lieber Rosinen, Apfelstücke und Haferflocken. Das Futter streuen wir unter einen Busch.',
      things: [M('korn', '🌾', 'Körner'), M('rosine', '🍇', 'Rosinen'), M('brot', '🍞', 'Brot'), M('apfel', '🍎', 'Apfel'), M('hafer', '🥣', 'Haferflocken')], need: ['rosine', 'apfel', 'hafer'] },
    { title: 'Die Raufe im Wald', text: 'Im tiefen Schnee finden Reh und Hirsch kaum Futter. Darum füllt der Förster die Raufe mit duftendem Heu. Dazu legt er Rüben und ein paar Eicheln. Brot bekommen die Tiere nicht, davon tut ihnen der Bauch weh.',
      things: [M('brot', '🍞', 'Brot'), M('heu', '🌾', 'Heu'), M('ruebe', '🥕', 'Rüben'), M('kuchen', '🍰', 'Kuchen'), M('eichel', '🌰', 'Eicheln')], need: ['heu', 'ruebe', 'eichel'] },
    { title: 'Der Spurensucher-Rucksack', text: 'Wer Spuren sucht, nimmt eine Lupe und ein Heft zum Zeichnen mit. Ein Lineal hilft beim Messen der Abdrücke. Die Brotdose bleibt heute zu Hause, wir sind bald zurück.',
      things: [M('lupe', '🔍', 'Lupe'), M('brotdose', '🍱', 'Brotdose'), M('heft', '📒', 'Heft'), M('ball', '⚽', 'Ball'), M('lineal', '📏', 'Lineal')], need: ['lupe', 'heft', 'lineal'] },
    { title: 'Ein Futterhaus bauen', text: 'Für das Futterhaus brauchen wir Bretter, Nägel und einen Hammer. Zum Schluss streichen wir das Dach mit Pflanzenfarbe. Kleber brauchen wir nicht.',
      things: [M('brett', 'svg:holz', 'Bretter'), M('kleber', '🧴', 'Kleber'), M('nagel', '🔩', 'Nägel'), M('hammer', '🔨', 'Hammer'), M('farbe', '🎨', 'Farbe')], need: ['brett', 'nagel', 'hammer', 'farbe'] }
  ]);
  put('wortfamilie', 'wk_wi08a', [
    { stamm: 'vogel', words: ['Vogel', 'Nagel', 'Vögel', 'Vogelhaus'], ok: [0, 2, 3], e: '🐦' },
    { stamm: 'futter', words: ['Futter', 'Butter', 'Futterhaus', 'füttern'], ok: [0, 2, 3], e: '🌾' },
    { stamm: 'korn', words: ['Korn', 'Körner', 'Kornfeld', 'Horn'], ok: [0, 1, 2] },
    { stamm: 'nuss', words: ['Nase', 'Nuss', 'Nüsse', 'Haselnuss'], ok: [1, 2, 3], e: '🌰' },
    { stamm: 'schnee', words: ['Schnee', 'Schnecke', 'Schneemann', 'Schneeball'], ok: [0, 2, 3], e: '❄️' }
  ], [
    { stamm: 'spur', words: ['Spur', 'Spuren', 'Sport', 'Hasenspur'], ok: [0, 1, 3], e: '🐾' },
    { stamm: 'fress', words: ['fressen', 'Messer', 'Fressnapf', 'gefressen'], ok: [0, 2, 3] },
    { stamm: 'fuchs', words: ['Fuchs', 'Füchse', 'Fuchsbau', 'Luchs'], ok: [0, 1, 2], e: '🦊' },
    { stamm: 'hüpf', words: ['Hüfte', 'hüpfen', 'Hüpfer', 'gehüpft'], ok: [1, 2, 3] },
    { stamm: 'wald', words: ['Wald', 'Walnuss', 'Wälder', 'Waldweg'], ok: [0, 2, 3], e: '🌲' }
  ], [
    { stamm: 'schleich', words: ['schleichen', 'Schleife', 'Schleichweg', 'herumschleichen', 'schlecht'], ok: [0, 2, 3] },
    { stamm: 'winter', words: ['Winter', 'Winde', 'winterlich', 'Winterfutter', 'Wimper', 'überwintern'], ok: [0, 2, 3, 5], e: '❄️' },
    { stamm: 'nest', words: ['Nest', 'Netz', 'Nester', 'Vogelnest', 'Westen', 'Nesthocker'], ok: [0, 2, 3, 5] },
    { stamm: 'fell', words: ['Fell', 'Fels', 'Winterfell', 'Felle', 'fallen', 'Hasenfell'], ok: [0, 2, 3, 5] },
    { stamm: 'kalt', words: ['kalt', 'Kälte', 'Kalb', 'eiskalt', 'Kante', 'erkälten'], ok: [0, 1, 3, 5] }
  ]);

  /* ---- Die Hasenspur: Wege lesen und Rätsel ---- */
  var BUSCH = M('busch', '🌿', 'Busch'), TANNE = M('tanne', '🌲', 'Tanne'), BACH = M('bach', '🌊', 'Bach'), GARTEN = M('garten', '🏡', 'Garten'),
    KOHL = M('kohl', '🥬', 'Kohl'), FUTTERHAUS = M('futterhaus', '🏠', 'Futterhaus'), KRIPPE = M('krippe', '🌾', 'Krippe'),
    BRUECKE = M('bruecke', '🌉', 'Brücke'), FUCHSBAU = M('fuchsbau', '🦊', 'Fuchsbau');
  put('weg', 'wk_wi08b', [
    { text: 'Der Hase hoppelt zum Busch. Dann hoppelt er zur Tanne.', marks: [BUSCH, TANNE, BACH, GARTEN], order: ['busch', 'tanne'] },
    { text: 'Der Hase geht zum Kohl. Dann geht er zum Bach.', marks: [KOHL, BACH, TANNE, FUTTERHAUS], order: ['kohl', 'bach'] },
    { text: 'Geh zur Krippe. Dann geh zum Busch.', marks: [KRIPPE, BUSCH, GARTEN, BRUECKE], order: ['krippe', 'busch'] },
    { text: 'Die Spur führt zum Garten. Dann führt sie zur Brücke.', marks: [GARTEN, BRUECKE, KRIPPE, KOHL], order: ['garten', 'bruecke'] },
    { text: 'Der Hase sitzt erst am Bach. Dann hüpft er zum Kohl.', marks: [BACH, KOHL, BUSCH, TANNE], order: ['bach', 'kohl'] }
  ], [
    { text: 'Die Hasenspur führt erst zur Brücke, dann zum Kohl und zuletzt zur Tanne.', marks: [BRUECKE, KOHL, TANNE, BACH, KRIPPE], order: ['bruecke', 'kohl', 'tanne'] },
    { text: 'Folge der Spur vom Busch über die Brücke bis zur Krippe.', marks: [BUSCH, BRUECKE, KRIPPE, FUTTERHAUS, BACH], order: ['busch', 'bruecke', 'krippe'] },
    { text: 'Am Morgen hoppelt der Hase zur Krippe. Danach knabbert er am Kohl. Dann versteckt er sich im Busch.', marks: [KRIPPE, KOHL, BUSCH, TANNE, BACH], order: ['krippe', 'kohl', 'busch'] },
    { text: 'Zuerst trinkt der Hase am Bach. Dann läuft er zum Futterhaus und weiter zur Tanne.', marks: [BACH, FUTTERHAUS, TANNE, BRUECKE, KOHL], order: ['bach', 'futterhaus', 'tanne'] },
    { text: 'Die Spur geht von der Tanne zum Fuchsbau. Dort dreht sie schnell um und führt zum Busch.', marks: [TANNE, FUCHSBAU, BUSCH, BACH, KRIPPE], order: ['tanne', 'fuchsbau', 'busch'] }
  ], [
    { text: 'Bevor der Hase zum Kohl läuft, schaut er an der Krippe nach Heu. Zum Schluss ruht er unter der Tanne.', marks: [KRIPPE, KOHL, TANNE, BACH, BRUECKE, BUSCH], order: ['krippe', 'kohl', 'tanne'] },
    { text: 'Der Hase macht einen großen Bogen um den Fuchsbau. Er hoppelt vom Busch zum Bach und dann über die Brücke zur Krippe.', marks: [FUCHSBAU, BUSCH, BACH, BRUECKE, KRIPPE, TANNE], order: ['busch', 'bach', 'bruecke', 'krippe'] },
    { text: 'Am Abend kommt der Hase aus dem Busch. Er läuft nicht zum Garten, sondern gleich zur Krippe. Danach kehrt er zurück in seinen Busch.', marks: [BUSCH, GARTEN, KRIPPE, TANNE, BACH], order: ['busch', 'krippe', 'busch'] },
    { text: 'Zuerst schaut der Hase vorsichtig hinter der Tanne hervor. Dann springt er mit großen Sätzen zum Kohl. Als er etwas rascheln hört, flieht er bis zur Brücke.', marks: [TANNE, KOHL, BRUECKE, FUCHSBAU, BUSCH, BACH], order: ['tanne', 'kohl', 'bruecke'] },
    { text: 'Lies die Spur von hinten: Jetzt sitzt der Hase am Bach. Davor war er am Futterhaus, und ganz am Anfang war er an der Tanne.', marks: [TANNE, FUTTERHAUS, BACH, KOHL, KRIPPE], order: ['tanne', 'futterhaus', 'bach'] }
  ]);
  put('raetsel', 'wk_wi08b', [
    { lines: ['Ich habe lange Ohren.', 'Mein Fell ist im Winter weiß.', 'Ich hoppele.'], opts: [T('Hase', '🐇'), T('Fuchs', '🦊'), T('Reh', '🦌')], ok: 0 },
    { lines: ['Ich bin klein und rot.', 'Ich hänge am Busch.', 'Die Vögel fressen mich.'], opts: [T('Möhre', '🥕'), T('Beere', '🍒'), T('Schnee', '❄️')], ok: 1 },
    { lines: ['Ich bin weiß und kalt.', 'Ich liege auf dem Weg.', 'Tiere laufen über mich.'], opts: [T('Sonne', '☀️'), T('Wolke', '☁️'), T('Schnee', '❄️')], ok: 2 },
    { lines: ['Mein Schwanz ist dick und buschig.', 'Ich klettere auf Bäume.', 'Ich mag Nüsse.'], opts: [T('Ente', '🦆'), T('Eichhörnchen', '🐿️'), T('Hase', '🐇')], ok: 1 },
    { lines: ['Ich habe vier Pfoten.', 'Ich belle.', 'Ich tobe gern im Schnee.'], opts: [T('Katze', '🐈'), T('Hase', '🐇'), T('Hund', '🐕')], ok: 2 }
  ], [
    { lines: ['Ich bin schlau und rot.', 'Mein Schwanz ist buschig.', 'Ich wohne in einem Bau unter der Erde.'], opts: [T('Eichhörnchen', '🐿️'), T('Fuchs', '🦊'), T('Dachs', '🦡')], ok: 1 },
    { lines: ['Meine Spur sieht aus wie kleine Gabeln.', 'Ich habe zwei Beine und Federn.', 'Ich picke Körner.'], opts: [T('Vogel', '🐦'), T('Hase', '🐇'), T('Reh', '🦌')], ok: 0 },
    { lines: ['Ich trage ein Geweih auf dem Kopf.', 'Im Winter werfe ich es ab.', 'Im Frühling wächst mir ein neues.'], opts: [T('Hase', '🐇'), T('Fuchs', '🦊'), T('Hirsch', '🦌')], ok: 2 },
    { lines: ['Ich habe viele Stacheln.', 'Im Winter schlafe ich unter dem Laub.', 'Darum siehst du keine Spur von mir im Schnee.'], opts: [T('Fuchs', '🦊'), T('Igel', '🦔'), T('Maus', '🐭')], ok: 1 },
    { lines: ['Ich bin ein kleiner Vogel mit roter Brust.', 'Ich bleibe auch im Winter hier.', 'Ich hüpfe gern am Boden herum.'], opts: [T('Rotkehlchen', '🐦'), T('Ente', '🦆'), T('Eule', '🦉')], ok: 0 }
  ], [
    { lines: ['Wenn ich laufe, setze ich meine Hinterbeine vor die Vorderbeine.', 'Darum sieht meine Spur so aus: zwei lange Abdrücke vorn, zwei kleine dahinter.', 'Im Winter ist mein Fell weiß wie der Schnee.'], opts: [T('Schneehase', '🐇'), T('Fuchs', '🦊'), T('Reh', '🦌')], ok: 0 },
    { lines: ['Meine Spur ist eine schnurgerade Linie, Pfote vor Pfote.', 'Ich schleiche lautlos durch den Wald.', 'Am Tag schlafe ich oft in meinem Bau.'], opts: [T('Hase', '🐇'), T('Eichhörnchen', '🐿️'), T('Fuchs', '🦊')], ok: 2 },
    { lines: ['Im Herbst vergrabe ich viele Nüsse im Boden.', 'Im Winter suche ich sie wieder, aber ich finde nicht alle.', 'Aus den vergessenen Nüssen wachsen neue Bäume.'], opts: [T('Maus', '🐭'), T('Eichhörnchen', '🐿️'), T('Amsel', '🐦')], ok: 1 },
    { lines: ['Ich bin aus Holz und stehe im Wald.', 'Der Förster füllt mich mit Heu.', 'Rehe und Hirsche fressen bei mir, wenn der Schnee hoch liegt.'], opts: [T('Futterhaus', '🏠'), T('Schlitten', '🛷'), T('Futterkrippe', '🌾')], ok: 2 },
    { lines: ['Mein Gefieder ist schwarz, nur mein Schnabel ist gelb.', 'Am Abend singe ich vom Dach.', 'Im Winter picke ich gern Äpfel und Rosinen.'], opts: [T('Meise', '🐦'), T('Amsel', '🐦'), T('Rotkehlchen', '🐦')], ok: 1 }
  ]);

  /* ---- Der Fuchsbau: Reime und Antworten im Text ---- */
  put('reim', 'wk_wi08c', [
    { words: ['Bau', 'Frau', 'Fuchs', 'blau'], odd: 2, rime: 'au' },
    { words: ['Koch', 'Loch', 'Hund', 'noch'], odd: 2, rime: 'och' },
    { words: ['Pfote', 'Spur', 'Uhr', 'nur'], odd: 0, rime: 'ur' },
    { words: ['Nase', 'Hase', 'Vase', 'Wald'], odd: 3, rime: 'ase' },
    { words: ['Schwanz', 'Maus', 'Tanz', 'Kranz'], odd: 1, rime: 'anz' }
  ], [
    { words: ['schlau', 'grau', 'klug', 'Bau'], odd: 2, rime: 'au' },
    { words: ['springen', 'schleichen', 'weichen', 'reichen'], odd: 0, rime: 'eichen' },
    { words: ['Pfote', 'Bote', 'Spur', 'Note'], odd: 2, rime: 'ote' },
    { words: ['Röhre', 'Möhre', 'Höhle', 'Föhre'], odd: 2, rime: 'öhre' },
    { words: ['Fell', 'hell', 'schnell', 'Feld'], odd: 3, rime: 'ell' }
  ], [
    { words: ['Fuchsbau', 'Abendstern', 'Himmelblau', 'Morgentau'], odd: 1, rime: 'au' },
    { words: ['Pfotenspur', 'Kuckucksuhr', 'Waldesrand', 'Wiesenflur'], odd: 2, rime: 'ur' },
    { words: ['Felsenloch', 'Fuchsgesicht', 'Mauseloch', 'Suppenkoch'], odd: 1, rime: 'och' },
    { words: ['verstecken', 'entdecken', 'verschwinden', 'erschrecken'], odd: 2, rime: 'ecken' },
    { words: ['Schneegestöber', 'Felsenwand', 'Waldesrand', 'Ackerland'], odd: 0, rime: 'and' }
  ]);
  put('wfrage', 'wk_wi08c', [
    { text: 'Der Fuchs ist rot. Er wohnt im Bau.', q: 'Wo wohnt der Fuchs?', a: ['Bau'] },
    { text: 'Der Fuchs hat einen langen Schwanz. Der Schwanz ist buschig.', q: 'Was ist buschig?', a: ['Schwanz'] },
    { text: 'Im Schnee ist eine Spur. Sie ist vom Fuchs.', q: 'Was ist im Schnee?', a: ['Spur'] },
    { text: 'Der Fuchs hat Hunger. Er sucht eine Maus.', q: 'Was sucht der Fuchs?', a: ['Maus'] },
    { text: 'Am Tag schläft der Fuchs. In der Nacht ist er wach.', q: 'Wann ist der Fuchs wach?', a: ['Nacht'] }
  ], [
    { text: 'Unter dem Felsen ist ein dunkles Loch. Dort hat der Fuchs seinen Bau gegraben.', q: 'Wo ist das dunkle Loch?', a: ['Felsen'] },
    { text: 'Der Fuchs hört eine Maus unter dem Schnee. Er springt hoch und taucht mit der Nase in den Schnee.', q: 'Was hört der Fuchs?', a: ['Maus'] },
    { text: 'Im Winter hat der Fuchs ein dickes Fell. Beim Schlafen legt er seinen Schwanz um die Nase.', q: 'Was legt der Fuchs um die Nase?', a: ['Schwanz'] },
    { text: 'Die Spur des Fuchses ist schnurgerade. Er setzt eine Pfote genau vor die andere.', q: 'Wie ist die Spur des Fuchses?', a: ['schnurgerade'] },
    { text: 'Im Januar rufen die Füchse nachts im Wald. Es klingt wie ein heiseres Bellen.', q: 'Wann rufen die Füchse?', a: ['nachts', 'Januar'] }
  ], [
    { text: 'Der Fuchsbau hat mehrere Eingänge. Wenn Gefahr droht, kann der Fuchs durch einen anderen Gang entwischen. Manchmal wohnt im selben Bau auch ein Dachs.', q: 'Wer wohnt manchmal im selben Bau?', a: ['Dachs'] },
    { text: 'Das Kind findet am Felsen ein Büschel roter Haare. Der Großvater sieht es sich genau an. Er sagt: Das sind Haare vom Fuchs. Er hat sich hier am Stein gerieben.', q: 'Woran hat sich der Fuchs gerieben?', a: ['Stein'] },
    { text: 'Füchse fressen nicht nur Mäuse. Im Winter suchen sie auch nach Beeren, Käfern und alten Äpfeln. Manchmal schleichen sie sogar bis an die Gärten im Dorf.', q: 'Bis wohin schleichen die Füchse manchmal?', a: ['Gärten'] },
    { text: 'Am frühen Morgen ist der Schnee ganz glatt. Nur eine einzige Spur führt vom Felsen zum Bach. Dort hat der Fuchs getrunken und ist dann zurückgekehrt.', q: 'Wo hat der Fuchs getrunken?', a: ['Bach'] },
    { text: 'Der junge Fuchs wurde im Frühling geboren. Jetzt im Winter ist er schon groß und sucht sein Futter allein. Seine Mutter wohnt in einem Bau gleich nebenan.', q: 'Wann wurde der junge Fuchs geboren?', a: ['Frühling'] }
  ]);

  /* ---- Die Futterkrippe: Satzpuzzle und Stimmt das? ---- */
  put('puzzle', 'wk_wi08d', [
    { s: 'Das Reh frisst Heu.', chunks: ['Das', 'Reh', 'frisst', 'Heu.'] },
    { s: 'Der Hase ist weiß.', chunks: ['Der', 'Hase', 'ist', 'weiß.'] },
    { s: 'Der Hirsch hat ein Geweih.', chunks: ['Der', 'Hirsch', 'hat', 'ein', 'Geweih.'] },
    { s: 'Die Krippe hat ein Dach.', chunks: ['Die', 'Krippe', 'hat', 'ein', 'Dach.'] },
    { s: 'Im Wald ist es still.', chunks: ['Im', 'Wald', 'ist', 'es', 'still.'] }
  ], [
    { s: 'Der Förster bringt frisches Heu.', chunks: ['Der Förster', 'bringt', 'frisches Heu.'] },
    { s: 'Am Morgen kommen die Rehe zur Krippe.', chunks: ['Am Morgen', 'kommen', 'die Rehe', 'zur Krippe.'] },
    { s: 'Der Hase knabbert an einer Möhre.', chunks: ['Der Hase', 'knabbert', 'an einer Möhre.'] },
    { s: 'Auf dem Dach liegt viel Schnee.', chunks: ['Auf dem Dach', 'liegt', 'viel Schnee.'] },
    { s: 'Der Hirsch hebt langsam den Kopf.', chunks: ['Der Hirsch', 'hebt', 'langsam', 'den Kopf.'] }
  ], [
    { s: 'Wenn der Schnee hoch liegt, füllt der Förster die Krippe.', chunks: ['Wenn der Schnee', 'hoch liegt,', 'füllt der Förster', 'die Krippe.'] },
    { s: 'Das Reh und der Hirsch fressen friedlich nebeneinander.', chunks: ['Das Reh', 'und der Hirsch', 'fressen', 'friedlich nebeneinander.'] },
    { s: 'Im Winter wirft der Hirsch sein Geweih ab.', chunks: ['Im Winter', 'wirft', 'der Hirsch', 'sein Geweih ab.'] },
    { s: 'Der kleine Schneehase hockt zwischen den Hufen.', chunks: ['Der kleine Schneehase', 'hockt', 'zwischen', 'den Hufen.'] },
    { s: 'Leise gehen wir zurück, damit die Tiere ruhig fressen können.', chunks: ['Leise', 'gehen wir zurück,', 'damit die Tiere', 'ruhig fressen können.'] }
  ]);
  put('rf', 'wk_wi08d', [
    { s: 'Ein Reh hat vier Beine.', r: true },
    { s: 'Der Hase frisst Heu.', r: true },
    { s: 'Der Hirsch kann fliegen.', r: false, why: 'Ein Hirsch hat keine Flügel. Er läuft.' },
    { s: 'Schnee ist warm.', r: false, why: 'Schnee ist kalt.' },
    { s: 'Die Krippe ist aus Holz.', r: true }
  ], [
    { s: 'Rehe fressen im Winter Heu aus der Krippe.', r: true },
    { s: 'Der Hirsch trägt ein Geweih auf dem Kopf.', r: true },
    { s: 'Der Schneehase hat im Winter ein braunes Fell.', r: false, why: 'Im Winter ist das Fell des Schneehasen weiß.' },
    { s: 'Im Schnee kann man die Spuren der Tiere sehen.', r: true },
    { s: 'Der Förster bringt den Rehen Schokolade.', r: false, why: 'Schokolade ist nichts für Rehe. Sie bekommen Heu.' }
  ], [
    { s: 'Rehe und Hirsche sind oft in der Dämmerung unterwegs.', r: true },
    { s: 'Ein Hirsch behält sein Geweih sein ganzes Leben lang.', r: false, why: 'Der Hirsch wirft sein Geweih jedes Jahr ab. Dann wächst ihm ein neues.' },
    { s: 'Wenn wir an der Krippe laut sind, laufen die Tiere davon.', r: true },
    { s: 'Ein Hase kann viel schneller laufen als ein Mensch.', r: true },
    { s: 'Im Winter wachsen im Wald frische Blätter und saftiges Gras.', r: false, why: 'Im Winter liegt Schnee. Darum bringt der Förster Heu.' }
  ]);

  C.story.push(
    { id: 'wk_wi08k1', sheet: 'wk_wi08', title: 'Spuren im Schnee', need: 0,
      text: 'Über Nacht ist frischer Schnee gefallen. Am Morgen ist der Weg voller Spuren, als hätte jemand eine Geschichte hineingeschrieben. „Lies mit mir“, sagt der Großvater zu {name}. „Hier ist der Hase gehoppelt, und dort ist der Fuchs geschlichen, Pfote vor Pfote.“ Die Fuchsspur führt zu einem Felsen mit einem dunklen Loch. Ganz kurz blitzt im Eingang ein rotes Fell auf. Am Busch mit den roten Beeren sitzt der Schneehase und rührt sich nicht. {name} hält den Atem an und geht leise weiter.' },
    { id: 'wk_wi08k2', sheet: 'wk_wi08', title: 'Zusammen durch den Winter', need: 4,
      text: 'Am Nachmittag füllt {name} das Futterhaus mit Körnern und Nüssen. Sofort kommt eine Meise mit gelbem Bauch, dann eine Amsel. Später stapfen alle mit dem Förster zur Futterkrippe im Wald, und er schüttet duftendes Heu in die Raufe. Kaum sind sie ein Stück zurückgegangen, treten ein Reh und ein Hirsch zwischen den Tannen hervor. Ein Schneehase hoppelt dazu und frisst zwischen ihren Hufen. Als es dämmert, zündet {name} die kleine Laterne an. „Der Winter ist lang“, sagt der Förster leise. „Aber zusammen kommen alle gut hindurch.“' }
  );
})(window.L = window.L || {});

/* ---- wk_wi09.js ---- */
/* Lieschen – Wochenkreis Winter, Woche 9 (26.1.–1.2.): Spinnstube – Wolle am Ofen, Wintermärchen.
 * Orte (Namen gehören zu den gerenderten Bildern): a Das Spinnrad, b Die Ofenbank, c Der Wollkorb, d Der Märchenstuhl.
 * Roter Faden: {name} trägt die Laterne vom Nikolaustag in die Spinnstube; die Kerze darin ist klein geworden –
 * an Lichtmess (Woche 10) werden neue Kerzen gezogen.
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
  function T(t, e) { return { t: t, e: e }; }
  function W(w, e) { return { w: w, e: e }; }

  C.sheets.push({ id: 'wk_wi09', name: 'Die Spinnstube', book: 'Winter', season: 'winter', week: 9, color: '#8c6f7e' });
  C.wochen.wk_wi09 = {
    thema: 'Spinnstube: Wolle am Ofen, Wintermärchen',
    gruss: 'Diese Woche schnurrt das Spinnrad am warmen Ofen. Draußen ist es kalt, und drinnen erzählt die Großmutter Märchen.',
    vorschau: 'Bald schnurrt in der Spinnstube das Spinnrad, und die Großmutter erzählt Märchen.',
    spruch: ['Das Rädchen schnurrt, der Faden spinnt,', 'und draußen weht der kalte Wind.', 'Am Ofen, wo die Kerze brennt,', 'sitzt Großmutter, die Märchen kennt.'],
    fund: { e: '🧶', t: 'Wollknäuel' },
    szene: 'Winterabend rund um die Spinnstube: vorn das Spinnrad mit der Großmutter auf dem Hocker, einer Katze und einem Wollkörbchen, links die Holzbank am grünen Kachelofen mit Kind, Katze, Kerze, Stiefeln und Holzstapel, in der Mitte das Gestell mit gefärbter Wolle, zwei Wollkörbe, Schaf und Lamm, oben der Märchenstuhl mit Kerze, Buch und drei lauschenden Kindern. Verschneite Tannen, Häuser mit warmen Fenstern, Mondsichel und Stern.'
  };

  C.places.push(
    { id: 'wk_wi09a', sheet: 'wk_wi09', name: 'Das Spinnrad', acc: 'das Spinnrad', to: 'zum Spinnrad', dat: 'dem Spinnrad',
      unlock: 0, color: '#a4785a', mix: { kompo: 3, wortfamilie: 3 },
      intro: 'Am Spinnrad sitzt die Großmutter auf ihrem Hocker. Ihr Fuß tritt, das große Rad schnurrt, und aus der weißen Wolle wird ein Faden. Die Katze schaut zu.',
      outdoor: [
        'Such draußen etwas, das sich dreht: ein Windrad, eine Wetterfahne oder ein Rad am Wagen.',
        'Dreh dich draußen ganz langsam im Kreis wie das Spinnrad, erst links herum und dann rechts herum.',
        'Schau, ob du Schafe, Ziegen oder Pferde siehst. Wie dick ist ihr Winterfell?',
        'Nimm ein paar trockene Grashalme und dreh sie zwischen den Fingern zu einer dünnen Schnur.'
      ],
      hands: [
        'Zupf ein Stück Wolle oder Watte locker auseinander und dreh es zwischen den Fingern zu einem Faden.',
        'Wickle einen Wollfaden erst um zwei Finger und dann zu einem kleinen Knäuel.',
        'Tritt mit dem Fuß im Takt auf den Boden, so wie die Großmutter am Spinnrad.'
      ],
      bild: 'Ein Spinnrad aus Holz mit großem Rad, davor die Großmutter auf einem Hocker, ein Körbchen mit Wolle und eine graue Katze.' },
    { id: 'wk_wi09b', sheet: 'wk_wi09', name: 'Die Ofenbank', acc: 'die Ofenbank', to: 'zur Ofenbank', dat: 'der Ofenbank',
      unlock: 1, color: '#7f9a78', mix: { praep: 4, fehler: 3 },
      intro: 'Am grünen Kachelofen steht eine Holzbank. Nirgends sitzt man so warm wie hier. Die Katze döst, ein Kind wärmt sich die Hände, und daneben liegt das Brennholz.',
      outdoor: [
        'Schau beim Spazierengehen auf die Dächer. Aus welchem Schornstein steigt Rauch?',
        'Trag ein paar Zweige oder Holzstücke zusammen und schichte sie zu einem ordentlichen Stapel.',
        'Stapf mit deinen Stiefeln durch Schnee oder Matsch. Wie sehen sie danach aus?',
        'Leg die Hand an eine Mauer in der Sonne und dann an eine im Schatten. Welche ist wärmer?'
      ],
      hands: [
        'Stell deine Stiefel nach dem Spaziergang ordentlich zum Trocknen hin.',
        'Halt deine Hände um eine Tasse mit warmem Tee und spür, wie die Wärme in die Finger kriecht.',
        'Bau aus Bauklötzen einen Kachelofen mit einer Bank darum herum.'
      ],
      bild: 'Ein grüner Kachelofen mit einer Holzbank, darauf ein Kind und eine Katze, davor eine brennende Kerze, ein Paar Stiefel und ein Stapel Brennholz.' },
    { id: 'wk_wi09c', sheet: 'wk_wi09', name: 'Der Wollkorb', acc: 'den Wollkorb', to: 'zum Wollkorb', dat: 'dem Wollkorb',
      unlock: 3, color: '#b08a8e', mix: { sortier: 3, wortleiter: 3 },
      intro: 'An einem Holzgestell hängt gefärbte Wolle zum Trocknen: gelb, rosa, blau und grün. Darunter stehen zwei Körbe voller Knäuel. Das Schaf und sein Lamm schauen neugierig herüber.',
      outdoor: [
        'Such draußen nach Farben. Was ist gelb, was ist grün, was ist braun?',
        'Sammle trockene Birkenblätter oder Zwiebelschalen. Damit kann man Wolle färben.',
        'Schau, ob irgendwo Wäsche im Wind flattert, so wie die Wolle am Gestell.',
        'Wenn Schafe in der Nähe sind, besuch sie und hör, wie sie rufen.'
      ],
      hands: [
        'Sortier deine Wollreste oder Stifte nach Farben in kleine Häufchen.',
        'Wickle aus einem langen Faden ein festes, rundes Knäuel.',
        'Leg aus bunten Fäden oder Bändern einen Regenbogen auf den Tisch.'
      ],
      bild: 'Ein Holzgestell mit gefärbten Wollsträngen in Gelb, Rosa, Blau und Grün, darunter zwei Körbe mit Wollknäueln, ein Schaf und ein Lamm im Schnee.' },
    { id: 'wk_wi09d', sheet: 'wk_wi09', name: 'Der Märchenstuhl', acc: 'den Märchenstuhl', to: 'zum Märchenstuhl', dat: 'dem Märchenstuhl',
      unlock: 5, color: '#b0705a', mix: { raetsel: 3, folge: 3 },
      intro: 'Auf dem Märchenstuhl sitzt die Großmutter. Drei Kinder sitzen vor ihr auf dem Teppich und hören zu. Eine Kerze brennt, und daneben liegt das alte Märchenbuch.',
      outdoor: [
        'Such draußen einen alten Baum. Was könnte er erzählen, wenn er sprechen könnte?',
        'Schau in eine Pfütze. In welchem Märchen fällt ein Mädchen in den Brunnen?',
        'Wenn es schneit, schau den Flocken zu. Man sagt: Jetzt schüttelt Frau Holle ihre Betten.',
        'Geh einen Weg vom Anfang bis zum Ende, ohne abzubiegen, wie im Märchen.'
      ],
      hands: [
        'Bau aus Kissen und Decken einen Märchenstuhl und erzähl jemandem ein Märchen.',
        'Mal ein Bild zu deinem liebsten Märchen.',
        'Spiel mit Figuren oder Tüchern ein kleines Märchen nach.'
      ],
      bild: 'Die Großmutter auf einem Holzstuhl, vor ihr drei Kinder als kleine Holzfiguren auf einem roten Teppich, daneben eine Kerze und ein aufgeschlagenes Buch.' }
  );

  /* ---- Das Spinnrad: lange Wörter bauen und Wortfamilien ---- */
  put('kompo', 'wk_wi09a', [
    { parts: ['Spinn', 'rad'], w: 'Spinn|rad', e: '🧶' },
    { parts: ['Woll', 'korb'], w: 'Woll|korb', e: '🧺' },
    { parts: ['Ofen', 'bank'], w: 'O|fen|bank' },
    { parts: ['Haus', 'schuh'], w: 'Haus|schuh', e: '🥿' },
    { parts: ['Schaf', 'fell'], w: 'Schaf|fell', e: '🐑' }
  ], [
    { parts: ['Spinn', 'stube'], w: 'Spinn|stu|be', e: '🧶' },
    { parts: ['Woll', 'knäuel'], w: 'Woll|knäu|el', e: '🧶' },
    { parts: ['Strick', 'nadel'], w: 'Strick|na|del' },
    { parts: ['Finger', 'hut'], w: 'Fin|ger|hut' },
    { parts: ['Katzen', 'korb'], w: 'Kat|zen|korb', e: '🐈' }
  ], [
    { parts: ['Hand', 'spindel'], w: 'Hand|spin|del', decoy: ['Hund'] },
    { parts: ['Woll', 'faden'], w: 'Woll|fa|den', e: '🧵', decoy: ['Fladen'] },
    { parts: ['Märchen', 'stunde'], w: 'Mär|chen|stun|de', e: '📖', decoy: ['Mädchen'] },
    { parts: ['Kachel', 'ofen', 'bank'], w: 'Ka|chel|o|fen|bank', decoy: ['Kugel'] },
    { parts: ['Woll', 'socken'], w: 'Woll|so|cken', e: '🧦', decoy: ['Wolf'] }
  ]);
  put('wortfamilie', 'wk_wi09a', [
    { stamm: 'spinn', words: ['spinnen', 'Spinnrad', 'Spinat', 'Spinnstube'], ok: [0, 1, 3], e: '🧶' },
    { stamm: 'woll', words: ['Wolle', 'Wollsocke', 'wollig', 'Wolke'], ok: [0, 1, 2], e: '🧶' },
    { stamm: 'schaf', words: ['Schaf', 'Schafe', 'Schäfer', 'Schal'], ok: [0, 1, 2], e: '🐑' },
    { stamm: 'rad', words: ['Rad', 'Spinnrad', 'Räder', 'Rabe'], ok: [0, 1, 2] },
    { stamm: 'katz', words: ['Katze', 'Kätzchen', 'Katzenkorb', 'Kasse'], ok: [0, 1, 2], e: '🐈' }
  ], [
    { stamm: 'strick', words: ['stricken', 'Strickzeug', 'Stricknadel', 'Strich'], ok: [0, 1, 2], e: '🧦' },
    { stamm: 'warm', words: ['warm', 'Wärme', 'wärmen', 'Wurm'], ok: [0, 1, 2], e: '🔥' },
    { stamm: 'näh', words: ['nähen', 'Nähkorb', 'Näherin', 'Nase'], ok: [0, 1, 2] },
    { stamm: 'faden', words: ['Faden', 'Fäden', 'Fadenrolle', 'Fladen'], ok: [0, 1, 2], e: '🧵' },
    { stamm: 'wasch', words: ['waschen', 'Wäsche', 'Waschzuber', 'Wasser'], ok: [0, 1, 2] }
  ], [
    { stamm: 'spinn', words: ['Spinnerin', 'Spinat', 'spinnen', 'Spitze', 'Spinnstube', 'Handspindel'], ok: [0, 2, 4, 5], e: '🧶' },
    { stamm: 'farb', words: ['Farbe', 'färben', 'Fahrrad', 'farbig', 'Färberin', 'Pflanzenfarbe'], ok: [0, 1, 3, 4, 5], e: '🎨' },
    { stamm: 'sitz', words: ['sitzen', 'Sitzbank', 'spitz', 'Sitzkissen', 'Sitz'], ok: [0, 1, 3, 4] },
    { stamm: 'web', words: ['weben', 'Wespe', 'Weberin', 'Webstuhl', 'Gewebe', 'Weg'], ok: [0, 2, 3, 4] },
    { stamm: 'dreh', words: ['drehen', 'Drehung', 'Drache', 'umdrehen', 'Drehscheibe'], ok: [0, 1, 3, 4] }
  ]);

  /* ---- Die Ofenbank: Wo ist es? und Quatschwörter ---- */
  put('praep', 'wk_wi09b', [
    { s: 'Die Katze ist auf der Bank.', obj: T('Katze', '🐈'), ref: T('Bank', '🪑'), ok: 'auf', opts: ['auf', 'unter', 'neben'] },
    { s: 'Der Stiefel ist unter der Bank.', obj: T('Stiefel', '👢'), ref: T('Bank', '🪑'), ok: 'unter', opts: ['unter', 'auf', 'über'] },
    { s: 'Die Maus ist hinter dem Korb.', obj: T('Maus', '🐭'), ref: T('Korb', '🧺'), ok: 'hinter', opts: ['hinter', 'auf', 'über'] },
    { s: 'Die Wolle liegt im Korb.', obj: T('Wolle', '🧶'), ref: T('Korb', '🧺'), ok: 'in', opts: ['in', 'neben', 'unter'] },
    { s: 'Der Schal hängt über der Bank.', obj: T('Schal', '🧣'), ref: T('Bank', '🪑'), ok: 'über', opts: ['über', 'unter', 'neben'] }
  ], [
    { s: 'Die Katze schläft neben dem Wollkorb.', obj: T('Katze', '🐈'), ref: T('Wollkorb', '🧺'), ok: 'neben', opts: ['neben', 'in', 'über'] },
    { s: 'Die nassen Stiefel stehen vor dem Feuer.', obj: T('Stiefel', '👢'), ref: T('Feuer', '🔥'), ok: 'vor', opts: ['vor', 'über', 'in'] },
    { s: 'Ein Apfel liegt zwischen den Socken.', obj: T('Apfel', '🍎'), ref: T('Socken', '🧦'), ok: 'zwischen', opts: ['zwischen', 'auf', 'unter'] },
    { s: 'Die Maus sitzt unter der Ofenbank.', obj: T('Maus', '🐭'), ref: T('Ofenbank', '🪑'), ok: 'unter', opts: ['unter', 'auf', 'hinter'] },
    { s: 'Die Kerze steht hinter dem Buch.', obj: T('Kerze', '🕯️'), ref: T('Buch', '📖'), ok: 'hinter', opts: ['hinter', 'vor', 'in'] }
  ], [
    { s: 'Es ist schon spät. Die Katze liegt zusammengerollt auf der Ofenbank.', obj: T('Katze', '🐈'), ref: T('Ofenbank', '🪑'), ok: 'auf', opts: ['auf', 'unter', 'neben'] },
    { s: 'Die Großmutter sucht ihr Wollknäuel. Es ist unter den Stuhl gerollt.', obj: T('Wollknäuel', '🧶'), ref: T('Stuhl', '🪑'), ok: 'unter', opts: ['unter', 'auf', 'hinter'] },
    { s: 'Die Handschuhe sind nass. Sie liegen zum Trocknen neben dem Feuer.', obj: T('Handschuhe', '🧤'), ref: T('Feuer', '🔥'), ok: 'neben', opts: ['neben', 'in', 'über'] },
    { s: 'Der alte Hund döst vor der Tür. Er wartet auf den Großvater.', obj: T('Hund', '🐕'), ref: T('Tür', '🚪'), ok: 'vor', opts: ['vor', 'hinter', 'auf'] },
    { s: 'Auf dem Tisch stehen zwei Kerzen. Zwischen ihnen liegt das Märchenbuch.', obj: T('Buch', '📖'), ref: T('Kerzen', '🕯️'), ok: 'zwischen', opts: ['zwischen', 'neben', 'unter'] }
  ]);
  put('fehler', 'wk_wi09b', [
    { s: 'Die Katze schläft.', swap: ['Katze', 'Kette'], no: ['Kiste', 'Kasse'] },
    { s: 'Im Ofen ist Glut.', swap: ['Glut', 'Hut'], no: ['Gut', 'Mut'] },
    { s: 'Oma sitzt auf der Bank.', swap: ['Bank', 'Bart'], no: ['Bach', 'Ball'] },
    { s: 'Die Stiefel sind nass.', swap: ['nass', 'Nase'], no: ['Nest', 'Nuss'] },
    { s: 'Ich trinke Tee.', swap: ['Tee', 'Zeh'], no: ['Reh', 'See'] }
  ], [
    { s: 'Die Katze schnurrt auf der warmen Ofenbank.', swap: ['Katze', 'Kanne'], no: ['Kiste', 'Kirsche'] },
    { s: 'Neben dem Ofen trocknen die Stiefel.', swap: ['Stiefel', 'Stimme'], no: ['Sterne', 'Stunden'] },
    { s: 'Opa legt ein Holzscheit in den Ofen.', swap: ['Holzscheit', 'Holzschuh'], no: ['Hosenbein', 'Halstuch'] },
    { s: 'Der Kachelofen wärmt die ganze Stube.', swap: ['Stube', 'Stufe'], no: ['Stute', 'Stunde'] },
    { s: 'Die Äpfel braten im Ofenrohr.', swap: ['Äpfel', 'Ärmel'], no: ['Esel', 'Eimer'] }
  ], [
    { s: 'Wenn es draußen stürmt, wärmt sich die Familie am Kachelofen.', swap: ['stürmt', 'stimmt'], no: ['staunt', 'stammt'] },
    { s: 'Die Katze rollt sich auf der Ofenbank zu einer Kugel zusammen.', swap: ['Kugel', 'Kegel'], no: ['Gabel', 'Nudel'] },
    { s: 'Unter der Bank stehen die nassen Stiefel zum Trocknen.', swap: ['Trocknen', 'Trommeln'], no: ['Träumen', 'Turnen'] },
    { s: 'Der Großvater stapelt das Brennholz ordentlich neben dem Ofen.', swap: ['Brennholz', 'Brennnesseln'], no: ['Brillen', 'Brunnen'] },
    { s: 'Aus dem Ofenrohr duften die Bratäpfel bis in den Flur.', swap: ['duften', 'dürfen'], no: ['dösen', 'dichten'] }
  ]);

  /* ---- Der Wollkorb: Körbe füllen und Wortleitern ---- */
  put('sortier', 'wk_wi09c', [
    { cats: [T('weich', '🧶'), T('hart', '🧱')], words: [{ w: 'Wolle', c: 0 }, { w: 'Fell', c: 0 }, { w: 'Kissen', c: 0 }, { w: 'Stein', c: 1 }, { w: 'Holz', c: 1 }, { w: 'Nuss', c: 1 }] },
    { cats: [T('aus Wolle', '🧶'), T('aus Holz', '🌳')], words: [{ w: 'Schal', c: 0 }, { w: 'Socke', c: 0 }, { w: 'Mütze', c: 0 }, { w: 'Bank', c: 1 }, { w: 'Löffel', c: 1 }, { w: 'Spinnrad', c: 1 }] },
    { cats: [T('Farben', '🎨'), T('Tiere', '🐾')], words: [{ w: 'rot', c: 0 }, { w: 'blau', c: 0 }, { w: 'gelb', c: 0 }, { w: 'Schaf', c: 1 }, { w: 'Lamm', c: 1 }, { w: 'Katze', c: 1 }] },
    { cats: [T('drinnen', '🏠'), T('draußen', '🌲')], words: [{ w: 'Ofen', c: 0 }, { w: 'Bett', c: 0 }, { w: 'Tisch', c: 0 }, { w: 'Schnee', c: 1 }, { w: 'Wald', c: 1 }, { w: 'Weide', c: 1 }] },
    { cats: [T('Menschen', '🧑'), T('Tiere', '🐾')], words: [{ w: 'Oma', c: 0 }, { w: 'Kind', c: 0 }, { w: 'Opa', c: 0 }, { w: 'Schaf', c: 1 }, { w: 'Kater', c: 1 }, { w: 'Maus', c: 1 }] }
  ], [
    { cats: [T('zum Spinnen', '🧶'), T('zum Backen', '🍞')], words: [{ w: 'Spindel', c: 0 }, { w: 'Spinnrad', c: 0 }, { w: 'Schafwolle', c: 0 }, { w: 'Faden', c: 0 }, { w: 'Mehl', c: 1 }, { w: 'Teig', c: 1 }, { w: 'Hefe', c: 1 }, { w: 'Backblech', c: 1 }] },
    { cats: [T('Kleidung', '👕'), T('Werkzeug', '🔨')], words: [{ w: 'Mütze', c: 0 }, { w: 'Schal', c: 0 }, { w: 'Socken', c: 0 }, { w: 'Jacke', c: 0 }, { w: 'Schere', c: 1 }, { w: 'Nadel', c: 1 }, { w: 'Hammer', c: 1 }, { w: 'Säge', c: 1 }] },
    { cats: [T('Farbe', '🎨'), T('Form', '🔷')], words: [{ w: 'rot', c: 0 }, { w: 'gelb', c: 0 }, { w: 'grün', c: 0 }, { w: 'blau', c: 0 }, { w: 'Kreis', c: 1 }, { w: 'Dreieck', c: 1 }, { w: 'Viereck', c: 1 }, { w: 'Stern', c: 1 }] },
    { cats: [T('hat Wolle', '🐑'), T('hat Federn', '🐦')], words: [{ w: 'Schaf', c: 0 }, { w: 'Lamm', c: 0 }, { w: 'Alpaka', c: 0 }, { w: 'Lama', c: 0 }, { w: 'Huhn', c: 1 }, { w: 'Gans', c: 1 }, { w: 'Ente', c: 1 }, { w: 'Meise', c: 1 }] },
    { cats: [T('in der Stube', '🏠'), T('draußen im Schnee', '❄️')], words: [{ w: 'Ka|chel|o|fen', c: 0 }, { w: 'Spinnrad', c: 0 }, { w: 'Wollkorb', c: 0 }, { w: 'Ofenbank', c: 0 }, { w: 'Schneemann', c: 1 }, { w: 'Waldweg', c: 1 }, { w: 'Eiszapfen', c: 1 }, { w: 'Futterhaus', c: 1 }] }
  ], [
    { cats: [T('Tier', '🐾'), T('Pflanze', '🌿'), T('Werkzeug', '🔨')], words: [{ w: 'Schaf', c: 0 }, { w: 'Seidenraupe', c: 0 }, { w: 'Flachs', c: 1 }, { w: 'Baumwolle', c: 1 }, { w: 'Spindel', c: 2 }, { w: 'Schere', c: 2 }] },
    { cats: [T('weich', '🧶'), T('hart', '🧱'), T('spitz', '📌')], words: [{ w: 'Schafwolle', c: 0 }, { w: 'Federkissen', c: 0 }, { w: 'Kieselstein', c: 1 }, { w: 'Holzklotz', c: 1 }, { w: 'Stricknadel', c: 2 }, { w: 'Tannennadel', c: 2 }] },
    { cats: [T('Frühling', '🌷'), T('Sommer', '☀️'), T('Winter', '❄️')], words: [{ w: 'Krokus', c: 0 }, { w: 'Osterei', c: 0 }, { w: 'Erdbeere', c: 1 }, { w: 'Badesee', c: 1 }, { w: 'Schlitten', c: 2 }, { w: 'Eiszapfen', c: 2 }] },
    { cats: [T('färbt rot', '🔴'), T('färbt gelb', '🟡'), T('färbt blau', '🔵')], words: [{ w: 'Krapp|wur|zel', c: 0 }, { w: 'Rote Bete', c: 0 }, { w: 'Birkenblätter', c: 1 }, { w: 'Kamille', c: 1 }, { w: 'Waid', c: 2 }, { w: 'Heidelbeeren', c: 2 }] },
    { cats: [T('im Stall', '🐄'), T('in der Stube', '🏠'), T('im Wald', '🌲')], words: [{ w: 'Futterkrippe', c: 0 }, { w: 'Heuraufe', c: 0 }, { w: 'Spinnrad', c: 1 }, { w: 'Ka|chel|o|fen', c: 1 }, { w: 'Fuchsbau', c: 2 }, { w: 'Hochsitz', c: 2 }] }
  ]);
  put('wortleiter', 'wk_wi09c', [
    { start: W('Maus', '🐭'), steps: [W('Mais', '🌽')] },
    { start: W('Glas', '🥛'), steps: [W('Gras', '🌿')] },
    { start: W('Koch', '👨‍🍳'), steps: [W('Loch', '🕳️')] },
    { start: W('Zelt', '⛺'), steps: [W('Welt', '🌍')] },
    { start: W('Bett', '🛏️'), steps: [W('Beet', '🌱')] }
  ], [
    { start: W('Wolle', '🧶'), steps: [W('Wolke', '☁️')] },
    { start: W('Katze', '🐈'), steps: [W('Tatze', '🐾')] },
    { start: W('Korb', '🧺'), steps: [W('Korn', '🌾'), W('Horn', '📯')] },
    { start: W('Faden', '🧵'), steps: [W('Laden', '🏪')] },
    { start: W('Birne', '🍐'), steps: [W('Birke', '🌳')] }
  ], [
    { start: W('Huhn', '🐔'), steps: [W('Hahn', '🐓'), W('Zahn', '🦷'), W('Kahn', '🛶')] },
    { start: W('Hose', '👖'), steps: [W('Hase', '🐇'), W('Nase', '👃'), W('Vase', '🏺')] },
    { start: W('Kater', '🐈'), steps: [W('Vater', '👨')] },
    { start: W('Kugel', '🔮'), steps: [W('Kegel', '🎳')] },
    { start: W('Hand', '✋'), steps: [W('Hund', '🐕'), W('Mund', '👄'), W('Mond', '🌙')] }
  ]);

  /* ---- Der Märchenstuhl: Rätsel und Reihenfolgen ---- */
  put('raetsel', 'wk_wi09d', [
    { lines: ['Ich bin weich.', 'Ich komme vom Schaf.', 'Man kann mich spinnen.'], opts: [T('Wolle', '🧶'), T('Holz', '🌳'), T('Stein', '🧱')], ok: 0 },
    { lines: ['Ich habe vier Pfoten.', 'Ich schnurre gern.', 'Ich mag die warme Bank.'], opts: [T('Hund', '🐕'), T('Katze', '🐈'), T('Maus', '🐭')], ok: 1 },
    { lines: ['Ich bin aus Papier.', 'In mir stehen Märchen.', 'Man kann mich lesen.'], opts: [T('Brot', '🍞'), T('Ball', '⚽'), T('Buch', '📖')], ok: 2 },
    { lines: ['Ich bin aus Wachs.', 'Ich habe einen Docht.', 'Ich mache Licht.'], opts: [T('Kerze', '🕯️'), T('Mond', '🌙'), T('Tasse', '☕')], ok: 0 },
    { lines: ['Ich bin klein und weiß.', 'Ich rufe: Mäh!', 'Meine Mutter ist ein Schaf.'], opts: [T('Hase', '🐇'), T('Lamm', '🐑'), T('Huhn', '🐔')], ok: 1 }
  ], [
    { lines: ['Man kommt durch einen Brunnen zu mir.', 'Ich schüttle meine Betten aus.', 'Dann schneit es unten auf der Erde.'], opts: [T('Frau Holle', '👵'), T('Rotkäppchen', '👧'), T('der Wolf', '🐺')], ok: 0 },
    { lines: ['Ich trage eine rote Kappe.', 'Ich bringe der Großmutter einen Korb.', 'Im Wald treffe ich den Wolf.'], opts: [T('Frau Holle', '👵'), T('Rotkäppchen', '👧'), T('Gretel', '🧒')], ok: 1 },
    { lines: ['Ich bin ein kleines Männchen.', 'Ich spinne Stroh zu Gold.', 'Niemand soll meinen Namen wissen.'], opts: [T('der König', '🤴'), T('der Wolf', '🐺'), T('Rumpelstilzchen', '🧙')], ok: 2 },
    { lines: ['Ich habe sieben Geißlein.', 'Ich gehe in den Wald.', 'Der Wolf soll nicht ins Haus.'], opts: [T('die alte Geiß', '🐐'), T('die Henne', '🐔'), T('die Kuh', '🐄')], ok: 0 },
    { lines: ['Wir sind zwei Geschwister.', 'Im Wald finden wir ein Haus aus Lebkuchen.', 'Darin wohnt eine Hexe.'], opts: [T('Rotkäppchen', '👧'), T('Hänsel und Gretel', '🧒'), T('Frau Holle', '👵')], ok: 1 }
  ], [
    { lines: ['Ich bin ein armes Mädchen und verschenke mein letztes Stück Brot.', 'Zuletzt gebe ich sogar mein Hemd her.', 'Da fallen die Sterne als blanke Taler vom Himmel.'], opts: [T('Sterntaler', '🌟'), T('Rotkäppchen', '👧'), T('Dornröschen', '👸')], ok: 0 },
    { lines: ['Ich steche mich an einer Spindel.', 'Danach schlafe ich hundert Jahre lang.', 'Um mein Schloss wächst eine Hecke aus Dornen.'], opts: [T('Frau Holle', '👵'), T('Dornröschen', '👸'), T('Sterntaler', '🌟')], ok: 1 },
    { lines: ['Ich arbeite fleißig bei Frau Holle.', 'Ich schüttle die Betten, bis die Federn fliegen.', 'Am Tor regnet es Gold auf mich herab.'], opts: [T('Pechmarie', '🖤'), T('Rotkäppchen', '👧'), T('Goldmarie', '✨')], ok: 2 },
    { lines: ['Ich bin ein Gerät aus Holz.', 'Mein großes Rad dreht sich, wenn man mit dem Fuß tritt.', 'Aus Wolle mache ich einen langen Faden.'], opts: [T('Spinnrad', '🧶'), T('Webstuhl', '🧵'), T('Schlitten', '🛷')], ok: 0 },
    { lines: ['Im Dezember bin ich besonders lang.', 'Jetzt im Januar werde ich schon ein wenig kürzer.', 'Über mir leuchten der Mond und die Sterne.'], opts: [T('der Tag', '☀️'), T('die Nacht', '🌙'), T('der Schnee', '❄️')], ok: 1 }
  ]);
  put('folge', 'wk_wi09d', [
    { steps: ['Der Bauer schert das Schaf.', 'Oma wäscht die Wolle.', 'Oma spinnt einen Faden.'] },
    { steps: ['Es wird dunkel.', 'Oma zündet die Kerze an.', 'Sie erzählt ein Märchen.'] },
    { steps: ['Die Katze ist müde.', 'Sie springt auf die Bank.', 'Dann schläft sie ein.'] },
    { steps: ['Opa holt Holz.', 'Er legt es in den Ofen.', 'Bald ist es warm.'] },
    { steps: ['Ich ziehe die Stiefel aus.', 'Ich stelle sie an den Ofen.', 'Am Morgen sind sie trocken.'] }
  ], [
    { steps: ['Die Großmutter zupft die Wolle locker.', 'Sie hält die Wolle an das Spinnrad.', 'Das Rad dreht sich, und ein Faden entsteht.', 'Den fertigen Faden wickelt sie zu einem Knäuel.'] },
    { steps: ['Die Nachbarn klopfen an die Tür.', 'Sie stellen ihre Laternen ab.', 'Alle setzen sich um den warmen Ofen.', 'Dann wird gesponnen und erzählt.'] },
    { steps: ['Im Märchen fällt das Mädchen in den Brunnen.', 'Es wacht auf einer schönen Wiese auf.', 'Es kommt zum Haus von Frau Holle.', 'Dort schüttelt es jeden Tag die Betten.'] },
    { steps: ['Das Knäuel fällt vom Tisch.', 'Die Katze springt hinterher.', 'Sie rollt es durch die ganze Stube.', 'Nun ist der Faden ganz verwickelt.'] },
    { steps: ['Am Abend wird es in der Stube still.', 'Die Großmutter legt die Spindel weg.', 'Sie setzt sich auf den Märchenstuhl.', 'Alle Kinder rücken nah zu ihr heran.'] }
  ], [
    { steps: ['Der Müller prahlt, seine Tochter könne Stroh zu Gold spinnen.', 'Der König sperrt sie in eine Kammer voller Stroh.', 'Ein kleines Männchen kommt und spinnt das Stroh zu Gold.', 'Am Ende errät die Königin den Namen des Männchens.'] },
    { steps: ['Im Herbst sammelt die Großmutter Birkenblätter.', 'Sie kocht die Blätter lange in einem großen Topf.', 'Dann legt sie die weiße Wolle in den Sud.', 'Nach einem Tag ist die Wolle zart gelb.', 'Zum Trocknen hängt sie die Wolle an das Gestell.'] },
    { steps: ['Ein armes Mädchen geht mit einem Stück Brot hinaus in die Welt.', 'Es schenkt das Brot einem hungrigen Mann.', 'Dann verschenkt es seine Mütze und sein Kleid.', 'Zuletzt fallen die Sterne als blanke Taler vom Himmel.'] },
    { steps: ['Am Nachmittag geht die Sonne schon früh unter.', 'Das Kind läuft mit der Laterne zur Spinnstube.', 'Drinnen schnurrt das Spinnrad, und der Ofen knackt.', 'Spät am Abend ist das Märchen zu Ende, und alle gehen heim.'] },
    { steps: ['Eine Fee ist gekränkt und sagt: Die Königstochter soll sich an einer Spindel stechen.', 'Viele Jahre später findet die Königstochter im Turm eine alte Spinnerin.', 'Sie greift nach der Spindel und sticht sich in den Finger.', 'Da fällt das ganze Schloss in einen tiefen Schlaf.'] }
  ]);

  C.story.push(
    { id: 'wk_wi09k1', sheet: 'wk_wi09', title: 'In der Spinnstube', need: 0,
      text: 'Draußen ist es bitterkalt, und der Wind pfeift ums Haus. {name} trägt die kleine Laterne durch den Schnee zur Spinnstube. Drinnen ist es warm vom grünen Kachelofen. Die Großmutter sitzt am Spinnrad, und ihr Fuß tritt im Takt. Das Rad schnurrt wie die Katze auf der Ofenbank. Aus der weichen Wolle wird ein langer, feiner Faden. „Setz dich zu mir“, sagt die Großmutter. „Heute Abend kommen die Nachbarn, und dann wird erzählt.“' },
    { id: 'wk_wi09k2', sheet: 'wk_wi09', title: 'Der Sonnenfaden', need: 4,
      text: 'Als alle um den Ofen sitzen, legt die Großmutter die Wolle zur Seite. Sie setzt sich auf den Märchenstuhl und beginnt: „Es war einmal ein Mädchen, das spann einen Faden aus Sonnenlicht.“ Jeden Tag wurde der Faden ein kleines Stück länger, so wie die Tage jetzt im Winter. Die Kinder hören ganz still zu. {name} schaut in die Laterne. Die Kerze darin ist klein geworden. „Bald ist Lichtmess“, sagt die Großmutter leise. „Dann ziehen wir neue Kerzen, und dein Licht bekommt frische Kraft.“' }
  );
})(window.L = window.L || {});

/* ---- wk_wi10.js ---- */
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
        'Schau dir von der Seite einen Eiszapfen an. Stell dich nie darunter. Er wächst wie eine Kerze, Tropfen für Tropfen.',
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
        'Stellt mit einem Erwachsenen kleine Lichter in Gläsern an einen Weg und geht dann von Licht zu Licht.',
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

/* ---- wk_wi11.js ---- */
/* Lieschen – Wochenkreis Winter, Woche 11 (9.–15.2.): Fasching – Masken und Narren.
 * Orte (Namen gehören zu den gerenderten Bildern): a Die Narrenbühne, b Die Maskenwerkstatt, c Der Krapfenstand, d Die Musikanten.
 * Roter Faden: {name} bastelt eine Eulenmaske (eine Eule sieht auch im Dunkeln) und hilft, mit Musik den Winter auszutreiben.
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
  function T(t, e) { return { t: t, e: e }; }
  function M(id, e, label, size) { var o = { id: id, e: e, label: label }; if (size) o.size = size; return o; }

  C.sheets.push({ id: 'wk_wi11', name: 'Fasching', book: 'Winter', season: 'winter', week: 11, color: '#b5553f' });
  C.wochen.wk_wi11 = {
    thema: 'Fasching: Masken und Narren',
    gruss: 'Diese Woche ist Fasching. Wir basteln Masken, spielen Theater und treiben mit Trommeln den Winter aus.',
    vorschau: 'Bald ist Fasching. Dann gibt es Masken, Krapfen und fröhliche Musik.',
    spruch: ['Trommel, Pfeife, Schellenklang,', 'der Winter ist schon viel zu lang.', 'Wir ziehn mit Masken durch den Schnee', 'und rufen: Winter, Winter, geh!'],
    fund: { e: '🎭', t: 'Maske' },
    szene: 'Faschingstag im Schnee unter blauem Himmel mit Sonne und Wolken: vorn die Narrenbühne mit rotem Vorhang, zwei Narren mit spitzen Mützen und drei Kinder davor, in der Mitte die Maskenwerkstatt mit Eulen- und Katzenmaske auf dem Tisch, bunten Tüchern am Gestell, der Maskenmacherin mit rotem Hut, einem Kind und einem Schneemann, links der Krapfenstand mit rot-gelb gestreiftem Dach, oben die Musikanten mit Trommel unter bunten Wimpelketten. Verschneite Tannen und kleine Häuser.'
  };

  C.places.push(
    { id: 'wk_wi11a', sheet: 'wk_wi11', name: 'Die Narrenbühne', acc: 'die Narrenbühne', to: 'zur Narrenbühne', dat: 'der Narrenbühne',
      unlock: 0, color: '#b5503c', mix: { dialog: 3, puzzle: 3 },
      intro: 'Auf der kleinen Bühne mit dem roten Vorhang stehen zwei Narren mit spitzen Mützen. Sie spielen ein lustiges Stück. Drei Kinder sitzen davor und schauen gespannt zu.',
      outdoor: [
        'Such draußen einen Baumstumpf, eine Mauer oder eine Stufe und mach daraus deine Bühne.',
        'Lauf draußen wie ein Narr: mit großen, wackeligen Schritten und schlenkernden Armen.',
        'Spielt Spiegel: Einer macht eine Bewegung vor, der andere macht sie genau nach.',
        'Ruf draußen: Hört her, hört her! Wie weit trägt deine Stimme in der kalten Luft?'
      ],
      hands: [
        'Bau aus einem Tuch und zwei Stühlen eine Bühne mit Vorhang.',
        'Zieh eine Socke über die Hand und lass sie als Handpuppe sprechen.',
        'Mach drei Gesichter hintereinander: ein frohes, ein müdes und ein staunendes.'
      ],
      bild: 'Eine kleine Holzbühne mit rotem Vorhang, darauf zwei Narren mit spitzen Mützen in Rot und Gelb, davor drei Kinder als Holzfiguren.' },
    { id: 'wk_wi11b', sheet: 'wk_wi11', name: 'Die Maskenwerkstatt', acc: 'die Maskenwerkstatt', to: 'zur Maskenwerkstatt', dat: 'der Maskenwerkstatt',
      unlock: 1, color: '#9a6f9c', mix: { tu: 3, raus: 3 },
      intro: 'Auf dem Werktisch liegen zwei fertige Masken: eine Eule und eine Katze. Am Gestell hängen bunte Tücher. Die Maskenmacherin mit dem roten Hut zeigt einem Kind, wie man eine Maske bemalt.',
      outdoor: [
        'Such draußen ein Tier und schau es dir genau an. Was für eine Maske könnte man daraus machen?',
        'Sammle Federn, Blätter oder kleine Zapfen, mit denen man eine Maske schmücken kann.',
        'Bau einen kleinen Schneemann und leg ihm ein lustiges Gesicht aus Steinen und Zweigen.',
        'Schleich draußen wie eine Katze und flieg dann mit ausgebreiteten Armen wie eine Eule.'
      ],
      hands: [
        'Schneide mit einem Erwachsenen aus Pappe eine Maske mit zwei Augenlöchern.',
        'Bemal deine Maske mit Wasserfarben in deinen liebsten Farben.',
        'Leg dir ein Tuch um die Schultern und spiel das Tier, das deine Maske zeigt.'
      ],
      bild: 'Ein Werktisch mit einer Eulenmaske und einer Katzenmaske, dahinter ein Gestell mit bunten Tüchern, davor die Maskenmacherin mit rotem Hut, ein Kind und ein kleiner Schneemann.' },
    { id: 'wk_wi11c', sheet: 'wk_wi11', name: 'Der Krapfenstand', acc: 'den Krapfenstand', to: 'zum Krapfenstand', dat: 'dem Krapfenstand',
      unlock: 3, color: '#c79a3e', mix: { brief: 2, anlaut: 4 },
      intro: 'Unter dem rot-gelb gestreiften Dach duftet es nach frischen Krapfen. Sie sind rund und weich und mit Puderzucker bestreut. Ein Kind mit gelber Mütze schaut schon sehnsüchtig hinauf.',
      outdoor: [
        'Riech beim Spazierengehen: Duftet es irgendwo nach Gebäck, nach Rauch oder nach Schnee?',
        'Such draußen Dinge, die so rund sind wie ein Krapfen.',
        'Schau, ob du einen Marktstand oder ein Geschäft mit gestreiftem Dach findest.',
        'Schau beim Bäcker ins Schaufenster. Was gibt es dort zum Fasching?'
      ],
      hands: [
        'Roll aus Knete oder Teig kleine runde Krapfen.',
        'Bau aus einem Tuch und zwei Stühlen einen Stand und verkauf deine Knetkrapfen.',
        'Back mit einem Erwachsenen Pfannkuchen und streu Puderzucker darüber.'
      ],
      bild: 'Ein Marktstand mit rot-gelb gestreiftem Dach, auf dem Tisch braune Krapfen, davor ein Kind mit gelber Mütze.' },
    { id: 'wk_wi11d', sheet: 'wk_wi11', name: 'Die Musikanten', acc: 'die Musikanten', to: 'zu den Musikanten', dat: 'den Musikanten',
      unlock: 5, color: '#c9733a', mix: { silben: 4, reim: 3 },
      intro: 'Unter den bunten Wimpeln spielen die Musikanten. Einer trägt eine gelbe Zipfelmütze, der andere einen orangen Hut. Die Trommel ruft: Bum, bum, bum, der Winter soll gehen!',
      outdoor: [
        'Trommle mit zwei Stöcken auf einen Baumstamm, einen Eimer und einen Stein. Wie klingt es jedes Mal?',
        'Zieht draußen mit Topfdeckeln, Löffeln und Rasseln in einem kleinen Umzug ums Haus.',
        'Klatsch beim Gehen bei jedem Schritt in die Hände: links, rechts, links, rechts.',
        'Ruft draußen alle zusammen ganz laut: Winter, Winter, geh nach Haus!'
      ],
      hands: [
        'Füll eine kleine Dose mit Reis oder Erbsen und verschließ sie gut. Fertig ist die Rassel.',
        'Klatsch deinen Namen in Silben: für jede Silbe einmal.',
        'Fädle Papierdreiecke auf eine Schnur. So entsteht eine bunte Wimpelkette.'
      ],
      bild: 'Zwei Musikanten unter einer bunten Wimpelkette, einer mit gelber Zipfelmütze und einer mit orangem Hut, davor eine rote Trommel.' }
  );

  /* ---- Die Narrenbühne: Wer sagt was? und Sätze legen ---- */
  put('dialog', 'wk_wi11a', [
    { figs: [T('Narr', '🤹'), T('Kind', '🧒')], lines: [{ s: 'Ich habe eine Mütze mit Glöckchen.', f: 0 }, { s: 'Und ich sitze vor der Bühne.', f: 1 }] },
    { figs: [T('Eule', '🦉'), T('Maus', '🐭')], lines: [{ s: 'Schuhu! Ich fliege in der Nacht.', f: 0 }, { s: 'Piep! Ich laufe schnell in mein Loch.', f: 1 }] },
    { figs: [T('König', '🤴'), T('Narr', '🤹')], lines: [{ s: 'Ich trage eine goldene Krone.', f: 0 }, { s: 'Und ich mache einen Purzelbaum.', f: 1 }] },
    { figs: [T('Kind', '👧'), T('Mama', '👩')], lines: [{ s: 'Mama, schau, ich bin eine Katze!', f: 0 }, { s: 'Oh, eine Katze! Möchtest du Milch?', f: 1 }] },
    { figs: [T('Hase', '🐇'), T('Igel', '🦔')], lines: [{ s: 'Ich habe lange Beine und renne los.', f: 0 }, { s: 'Ich bin schon da!', f: 1 }] }
  ], [
    { figs: [T('Narr', '🤹'), T('König', '🤴')],
      lines: [{ s: 'König, warum schaust du so traurig?', f: 0 }, { s: 'Mein Schloss ist so still und grau.', f: 1 }, { s: 'Dann schlage ich einen Purzelbaum für dich!', f: 0 }] },
    { figs: [T('Prinzessin', '👸'), T('Drache', '🐉')],
      lines: [{ s: 'Drache, bist du gefährlich?', f: 0 }, { s: 'Nein, ich bin nur ein Faschingsdrache aus Pappe.', f: 1 }, { s: 'Dann darfst du mit mir tanzen!', f: 0 }] },
    { figs: [T('Kind', '🧒'), T('Narr', '🤹')],
      lines: [{ s: 'Wie heißt euer Theaterstück?', f: 0 }, { s: 'Es heißt: Der Narr und der Winter.', f: 1 }, { s: 'Darf ich auch mitspielen?', f: 0 }] },
    { figs: [T('Winter', '❄️'), T('Sonne', '☀️')],
      lines: [{ s: 'Ich bleibe noch lange hier!', f: 0 }, { s: 'Nein, Winter, deine Zeit ist bald vorbei.', f: 1 }, { s: 'Ach, dann schicke ich noch einmal Schnee.', f: 0 }] },
    { figs: [T('Hund', '🐕'), T('Katze', '🐱')],
      lines: [{ s: 'Wau! Wer bist du denn?', f: 0 }, { s: 'Miau, ich bin eine Katze aus Pappe.', f: 1 }, { s: 'Dann jage ich dich heute nicht.', f: 0 }] }
  ], [
    { figs: [T('Narr', '🤹'), T('König', '🤴')],
      lines: [{ s: 'Majestät, im ganzen Land liegt noch Schnee.', f: 0 }, { s: 'Ich weiß, Narr. Der Winter will einfach nicht gehen.', f: 1 }, { s: 'Wir müssen ihn mit Musik und Lärm vertreiben!', f: 0 }, { s: 'Gut, dann ruf alle Musikanten zusammen.', f: 1 }] },
    { figs: [T('Prinzessin', '👸'), T('Narr', '🤹')],
      lines: [{ s: 'Narr, warum trägst du Glöckchen an der Mütze?', f: 0 }, { s: 'Damit jeder hört, wenn ich komme, Prinzessin.', f: 1 }, { s: 'Kannst du auch einmal leise sein?', f: 0 }, { s: 'Nur wenn ich schlafe, und das tue ich selten.', f: 1 }] },
    { figs: [T('Winter', '❄️'), T('Frühling', '🌷')],
      lines: [{ s: 'Wer klopft da so leise an meine Tür?', f: 0 }, { s: 'Ich bin es, der Frühling. Ich bringe die ersten Blumen.', f: 1 }, { s: 'Aber meine Schneedecke ist doch noch dick.', f: 0 }, { s: 'Warte nur, die Sonne wird sie bald schmelzen.', f: 1 }] },
    { figs: [T('Großmutter', '👵'), T('Kind', '🧒')],
      lines: [{ s: 'Großmutter, sind die Narren auf der Bühne echt?', f: 1 }, { s: 'Nein, das sind Kinder aus dem Dorf in Kostümen.', f: 0 }, { s: 'Dann will ich nächstes Jahr auch mitspielen!', f: 1 }, { s: 'Gut, dann nähe ich dir eine Mütze mit Glöckchen.', f: 0 }] },
    { figs: [T('Narr', '🤹'), T('Eule', '🦉'), T('Katze', '🐱')],
      lines: [{ s: 'Ihr beiden, warum seid ihr so still?', f: 0 }, { s: 'Schuhu, ich warte auf die Nacht.', f: 1 }, { s: 'Und ich warte auf eine Maus.', f: 2 }, { s: 'Dann spiele ich die Maus, und das Stück beginnt!', f: 0 }] }
  ]);
  put('puzzle', 'wk_wi11a', [
    { s: 'Der Narr lacht.', chunks: ['Der', 'Narr', 'lacht.'] },
    { s: 'Die Bühne ist rot.', chunks: ['Die', 'Bühne', 'ist', 'rot.'] },
    { s: 'Wir spielen Theater.', chunks: ['Wir', 'spielen', 'Theater.'] },
    { s: 'Der Vorhang geht auf.', chunks: ['Der', 'Vorhang', 'geht', 'auf.'] },
    { s: 'Alle Kinder klatschen.', chunks: ['Alle', 'Kinder', 'klatschen.'] }
  ], [
    { s: 'Der Narr trägt eine Mütze mit Glöckchen.', chunks: ['Der Narr', 'trägt', 'eine Mütze', 'mit Glöckchen.'] },
    { s: 'Hinter dem Vorhang warten die Spieler.', chunks: ['Hinter dem Vorhang', 'warten', 'die Spieler.'] },
    { s: 'Die Kinder sitzen vor der Bühne.', chunks: ['Die Kinder', 'sitzen', 'vor der', 'Bühne.'] },
    { s: 'Am Ende verbeugen sich alle Narren.', chunks: ['Am Ende', 'verbeugen sich', 'alle', 'Narren.'] },
    { s: 'Der König sucht seine goldene Krone.', chunks: ['Der König', 'sucht', 'seine goldene', 'Krone.'] }
  ], [
    { s: 'Zum Fasching wollen die Leute den Winter mit Lärm vertreiben.', chunks: ['Zum Fasching', 'wollen die Leute', 'den Winter', 'mit Lärm vertreiben.'] },
    { s: 'Der Narr stolpert über seine eigenen Füße, und alle lachen.', chunks: ['Der Narr', 'stolpert über', 'seine eigenen Füße,', 'und alle lachen.'] },
    { s: 'Wenn der Vorhang aufgeht, wird es vor der Bühne ganz still.', chunks: ['Wenn der Vorhang aufgeht,', 'wird es', 'vor der Bühne', 'ganz still.'] },
    { s: 'Die Kostüme haben die Kinder selbst genäht und bemalt.', chunks: ['Die Kostüme', 'haben die Kinder', 'selbst genäht', 'und bemalt.'] },
    { s: 'Nach dem Stück bekommt jedes Kind einen warmen Krapfen.', chunks: ['Nach dem Stück', 'bekommt', 'jedes Kind', 'einen warmen Krapfen.'] }
  ]);

  /* ---- Die Maskenwerkstatt: Aufträge ausführen und Was passt nicht? ---- */
  put('tu', 'wk_wi11b', [
    { s: 'Tipp auf die Eule.',
      things: [M('eule', '🦉', 'Eule'), M('katze', '🐈', 'Katze'), M('hut', '🎩', 'Hut')], ans: { tap: 'eule' } },
    { s: 'Tipp auf die Katze.',
      things: [M('maus', '🐭', 'Maus'), M('katze', '🐈', 'Katze'), M('hund', '🐕', 'Hund')], ans: { tap: 'katze' } },
    { s: 'Leg den Stern auf die Maske.',
      things: [M('stern', '⭐', 'Stern'), M('apfel', '🍎', 'Apfel')],
      targets: [M('maske', '🎭', 'Maske'), M('korb', '🧺', 'Korb')], ans: { drag: 'stern', to: 'maske' } },
    { s: 'Gib dem Kind den Hut.',
      things: [M('hut', '🎩', 'Hut'), M('schal', '🧣', 'Schal')],
      targets: [M('kind', '🧒', 'Kind'), M('schneemann', '⛄', 'Schneemann')], ans: { drag: 'hut', to: 'kind' } },
    { s: 'Tipp auf die große Maske.',
      things: [M('klein', '🎭', 'Maske', 0.7), M('gross', '🎭', 'Maske', 1.3)], ans: { tap: 'gross' } }
  ], [
    { s: 'Setz dem Schneemann den Hut auf.',
      things: [M('krone', '👑', 'Krone'), M('hut', '🎩', 'Hut')],
      targets: [M('kind', '🧒', 'Kind'), M('schneemann', '⛄', 'Schneemann')], ans: { drag: 'hut', to: 'schneemann' } },
    { s: 'Die Katzenmaske kommt in den Korb.',
      things: [M('eule', '🦉', 'Eulenmaske'), M('katze', '🐱', 'Katzenmaske')],
      targets: [M('korb', '🧺', 'Korb'), M('stuhl', '🪑', 'Stuhl')], ans: { drag: 'katze', to: 'korb' } },
    { s: 'Tipp auf das Tier, das in der Nacht ruft.',
      things: [M('hahn', '🐓', 'Hahn'), M('kuh', '🐄', 'Kuh'), M('eule', '🦉', 'Eule')], ans: { tap: 'eule' } },
    { s: 'Leg den Pinsel zu den Farben.',
      things: [M('pinsel', '🖌️', 'Pinsel'), M('schere', '✂️', 'Schere')],
      targets: [M('farben', '🎨', 'Farben'), M('schuh', '👞', 'Schuh')], ans: { drag: 'pinsel', to: 'farben' } },
    { s: 'Tipp auf das Ding, mit dem man Papier schneidet.',
      things: [M('pinsel', '🖌️', 'Pinsel'), M('loeffel', '🥄', 'Löffel'), M('schere', '✂️', 'Schere')], ans: { tap: 'schere' } }
  ], [
    { s: 'Die Maske braucht noch Augenlöcher. Bring der Maskenmacherin die Schere.',
      things: [M('schere', '✂️', 'Schere'), M('pinsel', '🖌️', 'Pinsel'), M('faden', '🧵', 'Faden')],
      targets: [M('kind', '🧒', 'Kind'), M('frau', '👩‍🎨', 'Maskenmacherin')], ans: { drag: 'schere', to: 'frau' } },
    { s: 'Nicht die Eule, sondern die Katzenmaske soll auf die Bank.',
      things: [M('eule', '🦉', 'Eulenmaske'), M('katze', '🐱', 'Katzenmaske'), M('hut', '🎩', 'Hut')],
      targets: [M('bank', '🪑', 'Bank'), M('korb', '🧺', 'Korb')], ans: { drag: 'katze', to: 'bank' } },
    { s: 'Der Narr hat seine Glöckchen verloren. Gib sie ihm zurück.',
      things: [M('stern', '⭐', 'Stern'), M('gloeckchen', '🔔', 'Glöckchen')],
      targets: [M('koenig', '🤴', 'König'), M('narr', '🤹', 'Narr')], ans: { drag: 'gloeckchen', to: 'narr' } },
    { s: 'Tipp auf die Maske, die kein Tier zeigt.',
      things: [M('eule', '🦉', 'Eulenmaske'), M('katze', '🐱', 'Katzenmaske'), M('sonne', '🌞', 'Sonnenmaske'), M('fuchs', '🦊', 'Fuchsmaske')], ans: { tap: 'sonne' } },
    { s: 'Leg die kleinere der beiden Masken in die Schachtel.',
      things: [M('gross', '🎭', 'Maske', 1.3), M('klein', '🎭', 'Maske', 0.7)],
      targets: [M('korb', '🧺', 'Korb'), M('schachtel', '📦', 'Schachtel')], ans: { drag: 'klein', to: 'schachtel' } }
  ]);
  put('raus', 'wk_wi11b', [
    { words: ['Hut', 'Eule', 'Katze', 'Fuchs'], odd: 0, why: 'Die anderen sind Tiere.' },
    { words: ['grün', 'leise', 'lila', 'rosa'], odd: 1, why: 'Die anderen sind Farben.' },
    { words: ['Hut', 'Mütze', 'Apfel', 'Krone'], odd: 2, why: 'Die anderen trägt man auf dem Kopf.' },
    { words: ['Pinsel', 'Schere', 'Kleber', 'Kuchen'], odd: 3, why: 'Mit den anderen bastelt man.' },
    { words: ['Trommel', 'Gabel', 'Flöte', 'Geige'], odd: 1, why: 'Mit den anderen macht man Musik.' }
  ], [
    { words: ['Maske', 'Kostüm', 'Schminke', 'Schlitten'], odd: 3, why: 'Die anderen braucht man zum Verkleiden.' },
    { words: ['Königin', 'Schneemann', 'Prinz', 'Prinzessin'], odd: 1, why: 'Die anderen wohnen im Märchen in einem Schloss.' },
    { words: ['lachen', 'kichern', 'weinen', 'schmunzeln'], odd: 2, why: 'Bei den anderen ist man fröhlich.' },
    { words: ['Kerze', 'Krapfen', 'Brezel', 'Kuchen'], odd: 0, why: 'Die anderen kann man essen.' },
    { words: ['Papier', 'Pappe', 'Glas', 'Karton'], odd: 2, why: 'Die anderen kann man leicht schneiden und falten.' }
  ], [
    { words: ['Fasching', 'Lichtmess', 'Fastnacht', 'Karneval'], odd: 1, why: 'Die anderen sind Namen für dasselbe Fest. Lichtmess ist ein anderes Fest.' },
    { words: ['Eulenmaske', 'Fuchsmaske', 'Sonnenmaske', 'Katzenmaske'], odd: 2, why: 'Die anderen Masken zeigen ein Tier.' },
    { words: ['Flöte', 'Trommel', 'Pauke', 'Becken'], odd: 0, why: 'Auf die anderen schlägt man. In die Flöte bläst man.' },
    { words: ['Narr', 'Clown', 'Ritter', 'Spaßmacher'], odd: 2, why: 'Die anderen bringen die Leute zum Lachen.' },
    { words: ['Schneeglöckchen', 'Krokus', 'Winterling', 'Tulpe'], odd: 3, why: 'Die anderen blühen oft schon im Februar. Die Tulpe kommt erst später.' }
  ]);

  /* ---- Der Krapfenstand: Briefe und B oder P ---- */
  put('brief', 'wk_wi11c', [
    { from: 'Der Krapfenbäcker', text: 'Hallo {name}! Ich backe Krapfen. Sie sind rund und süß. Komm vorbei!',
      qs: [{ q: 'Was backt der Bäcker?', opts: ['Krapfen', 'Brot', 'Brezeln'], ok: 0 }] },
    { from: 'Die Narren', text: 'Hallo {name}! Heute spielen wir Theater. Komm zur Bühne! Deine Narren',
      qs: [{ q: 'Wohin soll {name} kommen?', opts: ['zum Stall', 'zur Bühne', 'zum See'], ok: 1 }] },
    { from: 'Die Maskenmacherin', text: 'Hallo {name}! Deine Maske ist fertig. Es ist eine Eule. Hol sie ab!',
      qs: [{ q: 'Was für eine Maske ist es?', opts: ['eine Katze', 'ein Fuchs', 'eine Eule'], ok: 2 }] },
    { from: 'Die Großmutter', text: 'Hallo {name}! Ich habe dir eine Mütze genäht. Sie hat ein Glöckchen.',
      qs: [{ q: 'Was hat die Mütze?', opts: ['ein Glöckchen', 'eine Feder', 'einen Stern'], ok: 0 }] },
    { from: 'Die Musikanten', text: 'Hallo {name}! Wir trommeln heute. Bring einen Topf mit!',
      qs: [{ q: 'Was soll {name} mitbringen?', opts: ['einen Ball', 'einen Topf', 'ein Buch'], ok: 1 }] }
  ], [
    { from: 'Der Krapfenbäcker', text: 'Hallo {name}! Am Dienstag ist Fasching. Dann backe ich hundert Krapfen. Einige fülle ich mit Marmelade, andere mit Apfelmus. Hilfst du mir beim Bestreuen mit Zucker?',
      qs: [{ q: 'Wann ist Fasching?', opts: ['am Montag', 'am Dienstag', 'am Sonntag'], ok: 1 },
        { q: 'Wobei soll {name} helfen?', opts: ['beim Bestreuen mit Zucker', 'beim Kneten', 'beim Verkaufen'], ok: 0 }] },
    { from: 'Die Maskenmacherin', text: 'Hallo {name}! Für deine Maske brauchen wir Pappe, Farbe und ein Gummiband. Die Pappe habe ich schon. Bring bitte deine Wasserfarben mit.',
      qs: [{ q: 'Was hat die Maskenmacherin schon?', opts: ['die Pappe', 'die Farben', 'das Gummiband'], ok: 0 },
        { q: 'Was soll {name} mitbringen?', opts: ['Pappe', 'Wasserfarben', 'eine Schere'], ok: 1 }] },
    { from: 'Der Narr', text: 'Hallo {name}! Ich habe meine Mütze mit den Glöckchen verloren. Sie ist rot und gelb. Vielleicht liegt sie hinter der Bühne. Hilfst du mir suchen?',
      qs: [{ q: 'Welche Farben hat die Mütze?', opts: ['rot und gelb', 'blau und grün', 'schwarz und weiß'], ok: 0 },
        { q: 'Wo liegt sie vielleicht?', opts: ['im Schnee', 'hinter der Bühne', 'am Krapfenstand'], ok: 1 }] },
    { from: 'Die Musikanten', text: 'Hallo {name}! Morgen ziehen wir mit Trommeln durch das Dorf. Wir wollen den Winter vertreiben. Wir treffen uns am Brunnen, wenn die Glocke zehnmal schlägt.',
      qs: [{ q: 'Was wollen die Musikanten vertreiben?', opts: ['den Fuchs', 'den Winter', 'die Krähen'], ok: 1 },
        { q: 'Wo treffen sie sich?', opts: ['am Brunnen', 'an der Kirche', 'am Bach'], ok: 0 }] },
    { from: 'Die Nachbarskinder', text: 'Hallo {name}! Wir verkleiden uns als Tiere. Ich bin ein Fuchs, und mein Bruder ist ein Bär. Was möchtest du sein? Komm am Nachmittag zu uns.',
      qs: [{ q: 'Als was verkleidet sich der Bruder?', opts: ['als Fuchs', 'als Bär', 'als Hase'], ok: 1 },
        { q: 'Wann soll {name} kommen?', opts: ['am Morgen', 'am Nachmittag', 'am Abend'], ok: 1 }] }
  ], [
    { from: 'Der Krapfenbäcker', text: 'Hallo {name}! Weißt du, warum man zu Fasching Krapfen backt? Nach dem Fasching beginnt die Fastenzeit. Früher hat man dann wochenlang kaum Fett und nichts Süßes gegessen. Darum wurden vorher die Vorräte an Fett und Mehl verbacken. So entstanden die Krapfen.',
      qs: [{ q: 'Was beginnt nach dem Fasching?', opts: ['der Sommer', 'die Fastenzeit', 'die Schule'], ok: 1 },
        { q: 'Was wurde vorher verbacken?', opts: ['Fett und Mehl', 'Äpfel und Nüsse', 'Honig und Wachs'], ok: 0 }] },
    { from: 'Die Maskenmacherin', text: 'Hallo {name}! Deine Eulenmaske braucht noch Federn. Sammle beim Spazierengehen ein paar Federn, aber nur die, die schon auf dem Boden liegen. Am Samstag kleben wir sie fest. Danach malen wir den Schnabel gelb an.',
      qs: [{ q: 'Welche Federn soll {name} sammeln?', opts: ['nur die auf dem Boden', 'die schönsten vom Vogel', 'die aus dem Kissen'], ok: 0 },
        { q: 'Wann kleben sie die Federn fest?', opts: ['am Freitag', 'am Samstag', 'am Sonntag'], ok: 1 },
        { q: 'Welche Farbe bekommt der Schnabel?', opts: ['rot', 'gelb', 'blau'], ok: 1 }] },
    { from: 'Der alte Narr', text: 'Hallo {name}! Seit vielen Jahren spiele ich am Fasching den Narren. Ich trage eine Kappe mit drei Zipfeln, und an jedem Zipfel hängt ein Glöckchen. In diesem Jahr gebe ich meine Kappe weiter. Ich glaube, du könntest ein guter Narr werden.',
      qs: [{ q: 'Wie viele Zipfel hat die Kappe?', opts: ['zwei', 'drei', 'vier'], ok: 1 },
        { q: 'Was macht der alte Narr in diesem Jahr?', opts: ['Er gibt seine Kappe weiter.', 'Er näht eine neue Kappe.', 'Er verliert seine Kappe.'], ok: 0 }] },
    { from: 'Die Großmutter', text: 'Hallo {name}! Als ich klein war, sind wir zu Fasching mit Rasseln und Kuhglocken durch das Dorf gezogen. Wir haben gerufen: Winter, geh nach Haus! Danach gab es beim Bäcker heiße Milch und Krapfen. So machen wir es dieses Jahr wieder.',
      qs: [{ q: 'Womit sind die Kinder früher durch das Dorf gezogen?', opts: ['mit Laternen', 'mit Rasseln und Kuhglocken', 'mit Schlitten'], ok: 1 },
        { q: 'Was gab es danach?', opts: ['Tee und Brot', 'heiße Milch und Krapfen', 'Suppe und Äpfel'], ok: 1 }] },
    { from: 'Die Musikantin', text: 'Hallo {name}! Unsere Trommel hat ein Loch. Der Schuster flickt es mit einem Stück Leder. Bis Fasching ist sie wieder ganz. Bis dahin üben wir mit Kochtöpfen und Holzlöffeln. Das klingt fast genauso schön.',
      qs: [{ q: 'Wer flickt die Trommel?', opts: ['der Schuster', 'der Bäcker', 'der Schmied'], ok: 0 },
        { q: 'Womit üben sie bis dahin?', opts: ['mit Flöten', 'mit Kochtöpfen und Holzlöffeln', 'mit Glocken'], ok: 1 }] }
  ]);
  // B oder P am Anfang
  put('anlaut', 'wk_wi11c', [
    { w: 'Pauke', e: '🥁' },
    { w: 'Bühne', e: '🎭' },
    { w: 'Pfanne', e: '🍳' },
    { w: 'Becher', e: '🥤' },
    { w: 'Pute', e: '🦃' },
    { w: 'Bein', e: '🦵' }
  ], [
    { w: 'Pfann|ku|chen', e: '🥞' },
    { w: 'Ber|li|ner', e: '🍩' },
    { w: 'Bal|lon', e: '🎈' },
    { w: 'Bon|bon', e: '🍬' },
    { w: 'Papp|na|se', e: '👃' },
    { w: 'Pu|der|zu|cker' }
  ], [
    { s: 'Der Krapfen ist mit _uderzucker bestreut.', w: 'Puderzucker' },
    { s: 'In der Mitte steckt rote _eerenmarmelade.', w: 'Beerenmarmelade' },
    { s: 'Der Bäcker _ackt die Krapfen in heißem Fett.', w: 'backt' },
    { s: 'Wir _usten, weil der Krapfen noch heiß ist.', w: 'pusten' },
    { s: 'Am Stand gibt es auch _unte Bonbons.', w: 'bunte' },
    { s: 'Ein Narr _robiert den ersten Krapfen.', w: 'probiert' }
  ]);

  /* ---- Die Musikanten: Silben klatschen und Reime ---- */
  put('silben', 'wk_wi11d', [
    { w: 'Trom|mel', e: '🥁' },
    { w: 'Gei|ge', e: '🎻' },
    { w: 'Mas|ke', e: '🎭' },
    { w: 'Nar|ren', e: '🤹' },
    { w: 'Wim|pel', e: '🚩' }
  ], [
    { w: 'Trom|pe|te', e: '🎺' },
    { w: 'Kon|fet|ti', e: '🎊' },
    { w: 'Luft|schlan|ge', e: '🎉' },
    { w: 'Fa|schings|zug', e: '🎭' },
    { w: 'Glo|cken|spiel', e: '🔔' }
  ], [
    { w: 'Mu|si|kan|ten', e: '🎺', decoy: 'kon' },
    { w: 'Zip|fel|müt|ze', decoy: 'zap' },
    { w: 'Wim|pel|ket|te', e: '🚩', decoy: 'kat' },
    { w: 'Nar|ren|kap|pe', e: '🤹', decoy: 'kip' },
    { w: 'Fa|schings|krap|fen', e: '🍩', decoy: 'krep' }
  ]);
  put('reim', 'wk_wi11d', [
    { words: ['Hut', 'Hund', 'Mut', 'gut'], odd: 1, rime: 'ut' },
    { words: ['Nase', 'Hase', 'Hose', 'Vase'], odd: 2, rime: 'ase' },
    { words: ['Mantel', 'Mütze', 'Pfütze', 'Stütze'], odd: 0, rime: 'ütze' },
    { words: ['klein', 'Stein', 'Schwein', 'Kuh'], odd: 3, rime: 'ein' },
    { words: ['Tanz', 'Kranz', 'Topf', 'Schwanz'], odd: 2, rime: 'anz' }
  ], [
    { words: ['Geige', 'Glocke', 'Feige', 'Zweige'], odd: 1, rime: 'eige' },
    { words: ['Krapfen', 'Zapfen', 'Kragen', 'stapfen'], odd: 2, rime: 'apfen' },
    { words: ['Kuppe', 'Kappe', 'Pappe', 'Mappe'], odd: 0, rime: 'appe' },
    { words: ['Flöte', 'Kröte', 'Röte', 'Flocke'], odd: 3, rime: 'öte' },
    { words: ['lachen', 'machen', 'lochen', 'krachen'], odd: 2, rime: 'achen' }
  ], [
    { words: ['Musikanten', 'Sandalen', 'Elefanten', 'Tanten'], odd: 1, rime: 'anten' },
    { words: ['Narrenhut', 'Narrenzeit', 'Heiterkeit', 'Fröhlichkeit'], odd: 0, rime: 'eit' },
    { words: ['Zipfelmütze', 'Regenpfütze', 'Zitrone', 'Stütze'], odd: 2, rime: 'ütze' },
    { words: ['Luftschlangen', 'angefangen', 'gegangen', 'Laternen'], odd: 3, rime: 'angen' },
    { words: ['Faschingszug', 'klug', 'Faschingsball', 'genug'], odd: 2, rime: 'ug' }
  ]);

  C.story.push(
    { id: 'wk_wi11k1', sheet: 'wk_wi11', title: 'Die Eulenmaske', need: 0,
      text: 'Heute ist im Dorf alles bunt. Über dem Platz flattern Wimpel, und am Krapfenstand duftet es süß. In der Maskenwerkstatt bekommt {name} eine Maske aus Pappe. „Was möchtest du sein?“, fragt die Maskenmacherin. {name} muss nicht lange überlegen: „Eine Eule, die auch im Dunkeln sieht!“ Mit braunen und goldenen Wachsmalstiften malt {name} Federn auf die Pappe. Die Laterne steht daneben auf dem Werktisch und leuchtet ein wenig mit.' },
    { id: 'wk_wi11k2', sheet: 'wk_wi11', title: 'Winter, geh nach Haus!', need: 4,
      text: 'Auf der Narrenbühne spielen die Kinder ein Stück vom Winter und vom Frühling. Der Winter trägt einen weißen Mantel und brummt: „Ich bleibe!“ Da kommen die Musikanten mit Trommel und Flöte. Alle rasseln, klatschen und rufen: „Winter, Winter, geh nach Haus!“ {name} ruft mit der Eulenmaske kräftig mit. Da verbeugt sich der Winter und geht langsam von der Bühne. „Er kommt noch ein paar Mal zurück“, sagt die Großmutter und lacht. „Aber jetzt weiß er, dass seine Zeit bald um ist.“' }
  );
})(window.L = window.L || {});

/* ---- wk_wi12.js ---- */
/* Lieschen – Wochenkreis Winter, Woche 12 (16.–22.2.): Schneeglöckchen und Schneeschmelze.
 * Orte (Namen gehören zu den gerenderten Bildern): a Die Schneeglöckchen, b Der Schmelzbach, c Der Schneemann, d Der Haselstrauch.
 * Roter Faden: Es taut; die Laterne vom Nikolaustag wird abends kaum noch gebraucht – in Woche 13 darf sie ruhen.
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
  // ie oder ei: nur das Wort (Silbengrenzen mit |, wo die Regel irren könnte)
  function ws(list) { return list.map(function (w) { return { w: w }; }); }

  C.sheets.push({ id: 'wk_wi12', name: 'Schneeglöckchen', book: 'Winter', season: 'winter', week: 12, color: '#8fa58a' });
  C.wochen.wk_wi12 = {
    thema: 'Schneeglöckchen und Schneeschmelze',
    gruss: 'Diese Woche taut der Schnee. Der Bach rauscht, die Schneeglöckchen läuten, und am Haselstrauch hängen gelbe Kätzchen.',
    vorschau: 'Bald taut der Schnee, und die ersten Schneeglöckchen schauen heraus.',
    spruch: ['Es tropft vom Dach, es rinnt der Bach,', 'im Garten wird ein Glöckchen wach.', 'Es läutet leise, weiß und klein:', 'Bald wird es wieder Frühling sein.'],
    fund: { e: '🌿', t: 'Haselzweig mit Kätzchen' },
    szene: 'Tauwetter unter blauem Himmel mit Sonne und Wolke: vorn die grüne Wiese voller Schneeglöckchen mit einem Zwerg mit roter Mütze und einer Biene, in der Mitte der Schmelzbach mit Holzbrücke, einer Ente, einem kleinen Floß mit roter Fahne und einem Kind, links der Schneemann mit schwarzem Hut und Möhrennase zwischen zwei Kindern, oben die Haselsträucher mit gelben Kätzchen, einer Amsel, einem zweiten Vogel und einem Eichhörnchen. Zwischen dem tauenden Schnee kommen grüne Flecken hervor.'
  };

  C.places.push(
    { id: 'wk_wi12a', sheet: 'wk_wi12', name: 'Die Schneeglöckchen', acc: 'die Schneeglöckchen', to: 'zu den Schneeglöckchen', dat: 'den Schneeglöckchen',
      unlock: 0, color: '#8fb07a', mix: { wortbild: 3, minibuch: 3 },
      intro: 'Wo der Schnee getaut ist, schauen die Schneeglöckchen heraus. Ihre weißen Blüten hängen wie kleine Glocken. Ein Zwerg mit roter Mütze hütet sie, und die erste Biene summt vorbei.',
      outdoor: [
        'Such im Garten oder im Park die ersten Schneeglöckchen. Schau sie an, aber lass sie stehen.',
        'Geh in die Hocke und schau eine Blüte von unten an. Wie viele weiße Blätter hat sie?',
        'Such eine Stelle, an der der Schnee schon getaut ist. Was kommt darunter zum Vorschein?',
        'Bleib an einem sonnigen Platz stehen und horch. Summt schon eine Biene?'
      ],
      hands: [
        'Falte aus weißem Papier kleine Glöckchen und kleb sie an einen grünen Stiel.',
        'Stell eine Blumenzwiebel auf ein Glas mit etwas Wasser und schau jeden Tag nach den Wurzeln.',
        'Mal ein Schneeglöckchen mit schmalen grünen Blättern und einer weißen Glocke.'
      ],
      bild: 'Eine grüne Wiese voller Schneeglöckchen mit weißen, hängenden Blüten, darin ein Zwerg mit roter Mütze und eine kleine Biene.' },
    { id: 'wk_wi12b', sheet: 'wk_wi12', name: 'Der Schmelzbach', acc: 'den Schmelzbach', to: 'zum Schmelzbach', dat: 'dem Schmelzbach',
      unlock: 1, color: '#6f94b0', mix: { treppe: 3, wortfamilie: 3 },
      intro: 'Der Schnee schmilzt, und der Bach ist voll und laut. Über ihn führt eine kleine Holzbrücke. Ein Kind lässt ein Floß mit roter Fahne schwimmen, und am Ufer watschelt eine Ente.',
      outdoor: [
        'Geh mit einem Erwachsenen zu einem Bach oder Graben. Wie klingt das Wasser heute?',
        'Bau aus Rinde oder einem Stück Holz ein Schiffchen und lass es in einer Pfütze fahren.',
        'Folge einem Rinnsal aus Schmelzwasser. Wohin fließt es?',
        'Lass mit einem Erwachsenen ein Blatt auf fließendem Wasser schwimmen und schau ihm nach.'
      ],
      hands: [
        'Leg einen Eiswürfel auf einen Teller und schau zu, wie er schmilzt.',
        'Bind aus kleinen Zweigen und einer Schnur ein Floß.',
        'Füll eine Schüssel mit Wasser und puste ein Papierschiffchen von einer Seite zur anderen.'
      ],
      bild: 'Ein blauer Bach mit einer kleinen Holzbrücke, am Ufer eine Ente, ein Kind mit roter Mütze und ein kleines Floß mit roter Fahne.' },
    { id: 'wk_wi12c', sheet: 'wk_wi12', name: 'Der Schneemann', acc: 'den Schneemann', to: 'zum Schneemann', dat: 'dem Schneemann',
      unlock: 3, color: '#9fb4c8', mix: { ieei: 4, legen: 3 },
      intro: 'Der Schneemann mit dem schwarzen Hut wird jeden Tag ein bisschen kleiner. Die Sonne wärmt ihm den Bauch. Zwei Kinder stehen bei ihm und sagen leise auf Wiedersehen.',
      outdoor: [
        'Bau aus dem letzten Schnee einen kleinen Schneemann. Liegt keiner mehr, stapel einen Steinmann aus flachen Steinen.',
        'Schau jeden Tag nach deinem Schneemann. Wie viel kleiner ist er geworden?',
        'Such Stellen, an denen der Schnee in der Sonne schon weg ist und im Schatten noch liegt.',
        'Fang mit der Hand einen Tropfen, der von einem Ast oder vom Dach fällt.'
      ],
      hands: [
        'Roll aus Knete oder Watte drei Kugeln und bau daraus einen Schneemann.',
        'Mal einen Schneemann mit Hut, Schal und Möhrennase.',
        'Füll eine Schüssel mit Schnee und stell sie ins Haus. Wie lange dauert es, bis nur noch Wasser da ist?'
      ],
      bild: 'Ein großer Schneemann mit schwarzem Hut, Möhrennase und Kohleknöpfen, davor zwei Kinder mit blauer und rosa Mütze und ein paar Schneeglöckchen.' },
    { id: 'wk_wi12d', sheet: 'wk_wi12', name: 'Der Haselstrauch', acc: 'den Haselstrauch', to: 'zum Haselstrauch', dat: 'dem Haselstrauch',
      unlock: 5, color: '#b9a24e', mix: { bild: 3, schlange: 3 },
      intro: 'Am Haselstrauch hängen gelbe Kätzchen. Wenn der Wind weht, stäuben sie goldenen Staub. Auf dem Ast singt die Amsel, und unten sucht das Eichhörnchen nach seinen Nüssen.',
      outdoor: [
        'Such einen Haselstrauch und schau dir die gelben Kätzchen an. Tipp sie sacht an: Staubt es?',
        'Hör am Morgen genau hin. Singt schon die Amsel?',
        'Schau, ob du ein Eichhörnchen siehst. Was macht es gerade?',
        'Such an einem Zweig die dicken Knospen. Was steckt wohl darin?'
      ],
      hands: [
        'Schneide mit einem Erwachsenen einen kleinen Haselzweig ab und stell ihn zu Hause in eine Vase mit Wasser.',
        'Knack mit einem Erwachsenen ein paar Haselnüsse und leg aus den Schalen ein Muster.',
        'Pfeif oder summ ein kleines Lied wie die Amsel.'
      ],
      bild: 'Kahle Haselsträucher mit vielen gelben Kätzchen, auf einem Ast eine Amsel, darunter ein Eichhörnchen, ein brauner Vogel und Schneeglöckchen.' }
  );

  /* ---- Die Schneeglöckchen: Wortbilder und kleine Bücher ---- */
  put('wortbild', 'wk_wi12a', [
    { w: 'Glocke', opts: ['Glocke', 'Gloke', 'Klocke'], e: '🔔' },
    { w: 'Biene', opts: ['Bine', 'Biene', 'Bihne'], e: '🐝' },
    { w: 'Blume', opts: ['Bluhme', 'Plume', 'Blume'], e: '🌼' },
    { w: 'Zwerg', opts: ['Zwerg', 'Zwerk', 'Zwärg'] },
    { w: 'Sonne', opts: ['Sone', 'Sonne', 'Sonnne'], e: '☀️' }
  ], [
    { w: 'Blüte', opts: ['Blühte', 'Blüde', 'Blüte'], e: '🌸' },
    { w: 'Wiese', opts: ['Wiese', 'Wise', 'Wieße'], e: '🌿' },
    { w: 'Knospe', opts: ['Knosbe', 'Knospe', 'Gnospe'], e: '🌱' },
    { w: 'Zwiebel', opts: ['Zwibel', 'Zwiebl', 'Zwiebel'], e: '🧅' },
    { w: 'Mütze', opts: ['Mütze', 'Müze', 'Mütse'], e: '🧢' }
  ], [
    { w: 'Schneeglöckchen', opts: ['Schneeglökchen', 'Schneeglöckchen', 'Schneegleckchen'] },
    { w: 'Frühlingsbote', opts: ['Frühlingsbote', 'Frühlingsbothe', 'Früglingsbote'] },
    { w: 'Blütenblätter', opts: ['Blütenbläter', 'Blühtenblätter', 'Blütenblätter'] },
    { w: 'Märzenbecher', opts: ['Merzenbecher', 'Märzenbecher', 'Märzenbächer'] },
    { w: 'Sonnenstrahl', opts: ['Sonnenstrahl', 'Sonnenstral', 'Sonenstrahl'], e: '☀️' }
  ]);
  put('minibuch', 'wk_wi12a', [
    { title: 'Die Glocke', e: '🔔', pages: ['Im Gras ist eine Blume.', 'Sie ist weiß.', 'Sie sieht aus wie eine Glocke.'],
      q: { q: 'Wie ist die Blume?', opts: ['weiß', 'rot', 'blau'], ok: 0 } },
    { title: 'Der Zwerg', e: '🍄', pages: ['Der Zwerg hat eine rote Mütze.', 'Er sitzt bei den Blumen.', 'Er passt auf sie auf.'],
      q: { q: 'Was hat der Zwerg?', opts: ['einen Hund', 'eine rote Mütze', 'ein Rad'], ok: 1 } },
    { title: 'Die Biene', e: '🐝', pages: ['Die Sonne ist warm.', 'Da kommt eine Biene.', 'Sie summt um die Blumen.'],
      q: { q: 'Wer kommt?', opts: ['eine Maus', 'ein Hase', 'eine Biene'], ok: 2 } },
    { title: 'Der Schnee ist weg', e: '🌱', pages: ['Der Schnee taut.', 'Das Gras ist grün.', 'Die Blumen sind da.'],
      q: { q: 'Wie ist das Gras?', opts: ['grün', 'weiß', 'gelb'], ok: 0 } },
    { title: 'Ganz leise', e: '👂', pages: ['{name} ist ganz leise.', '{name} hört eine Glocke.', 'Es ist ein Schneeglöckchen.'],
      q: { q: 'Was hört {name}?', opts: ['einen Hund', 'eine Glocke', 'einen Bach'], ok: 1 } }
  ], [
    { title: 'Der Schneemann wird klein', e: '⛄', pages: ['Die Sonne scheint warm auf den Schneemann.', 'Von seinem Hut tropft es.', 'Jeden Tag wird er ein bisschen kleiner.', 'Am Ende liegen nur noch Hut und Möhre im Gras.'],
      q: { q: 'Was liegt am Ende im Gras?', opts: ['Hut und Möhre', 'Schal und Besen', 'zwei Steine'], ok: 0 } },
    { title: 'Die erste Biene', e: '🐝', pages: ['Heute ist es mittags schon warm.', 'Eine Biene krabbelt aus dem Korb.', 'Sie fliegt zu den Schneeglöckchen.', 'Dort findet sie ein wenig Blütenstaub.'],
      q: { q: 'Wohin fliegt die Biene?', opts: ['zum Bach', 'zu den Schneeglöckchen', 'zum Schneemann'], ok: 1 } },
    { title: 'Der Zwerg und die Glocken', e: '🔔', pages: ['Ein Zwerg wohnt unter der Wiese.', 'Im Winter hat er die Blumen gut zugedeckt.', 'Jetzt zieht er die Decke aus Schnee fort.', 'Da läuten die Schneeglöckchen ganz leise.'],
      q: { q: 'Was zieht der Zwerg fort?', opts: ['seine Mütze', 'das Gras', 'die Decke aus Schnee'], ok: 2 } },
    { title: 'Eine Blume im Schnee', e: '❄️', pages: ['{name} findet eine Blume mitten im Schnee.', 'Ihre Blüte ist weiß und hängt nach unten.', 'Die Großmutter sagt: Das ist ein Schneeglöckchen.', 'Es ist eine der ersten Blumen im Jahr.'],
      q: { q: 'Wer weiß, wie die Blume heißt?', opts: ['die Großmutter', 'der Zwerg', 'die Biene'], ok: 0 } },
    { title: 'Grüne Spitzen', e: '🌱', pages: ['Im Beet schauen grüne Spitzen aus der Erde.', 'Gestern lag hier noch Schnee.', 'Die Spitzen werden jeden Tag ein Stück länger.', 'Bald kommen Blüten daraus.'],
      q: { q: 'Was schaut aus der Erde?', opts: ['kleine Steine', 'grüne Spitzen', 'ein Wurm'], ok: 1 } }
  ], [
    { title: 'Warum der Schnee weiß ist', e: '❄️',
      pages: ['Eine alte Geschichte erzählt: Als die Welt noch neu war, hatte der Schnee keine Farbe. Er bat die Blumen, ihm eine zu schenken.', 'Die Rose wollte ihr Rot nicht hergeben, und das Veilchen behielt sein Lila. Alle Blumen schüttelten die Köpfe.', 'Nur das kleine Schneeglöckchen sagte: Nimm mein Weiß, wenn es dir gefällt.', 'Seitdem ist der Schnee weiß. Und das Schneeglöckchen darf als erste Blume durch ihn hindurchwachsen.'],
      q: { q: 'Wer schenkte dem Schnee seine Farbe?', opts: ['die Rose', 'das Veilchen', 'das Schneeglöckchen'], ok: 2 } },
    { title: 'Die Schneeschmelze', e: '💧',
      pages: ['Im Februar scheint die Sonne schon länger und kräftiger. Am Mittag tropft es von allen Dächern.', 'Das Schmelzwasser sammelt sich in kleinen Rinnen. Sie fließen alle zum Bach.', 'Der Bach wird breit und laut. Er trägt Äste und Blätter mit sich fort.', 'Nachts friert es manchmal noch einmal. Dann glitzern am Morgen dünne Eisränder am Ufer.'],
      q: { q: 'Wohin fließen die kleinen Rinnen?', opts: ['zum Bach', 'in den Keller', 'zum Schneemann'], ok: 0 } },
    { title: 'Abschied vom Schneemann', e: '⛄',
      pages: ['Die Kinder haben den Schneemann im Januar gebaut. Er hat einen schwarzen Hut und eine Möhrennase.', 'Jetzt ist schon Mitte Februar. Jeden Tag wird der Schneemann ein wenig schiefer und kleiner.', 'Die Kinder holen seinen Hut und bringen ihn in den Schuppen. Die Möhre bekommt ein Hase.', 'Nächsten Winter darf der Hut wieder auf einen neuen Schneemann.'],
      q: { q: 'Wer bekommt die Möhre?', opts: ['ein Vogel', 'ein Hase', 'das Eichhörnchen'], ok: 1 } },
    { title: 'Das Floß', e: '🛶',
      pages: ['{name} baut aus Zweigen ein kleines Floß. Oben darauf steckt eine rote Fahne aus Stoff.', 'Am Schmelzbach setzt {name} das Floß vorsichtig aufs Wasser. Gleich trägt die Strömung es davon.', 'Es schaukelt unter der Brücke hindurch, vorbei an der Ente.', 'Hinter der Biegung bleibt es an einem Stein hängen. Dort fischt der Großvater es mit einem langen Stock heraus.'],
      q: { q: 'Wo bleibt das Floß hängen?', opts: ['an der Brücke', 'bei der Ente', 'an einem Stein'], ok: 2 } },
    { title: 'Die Amsel singt', e: '🐦',
      pages: ['Es ist früh am Morgen und noch ganz dunkel. Doch auf dem Dachfirst sitzt schon die Amsel.', 'Sie singt ein langes, flötendes Lied. Im Winter hat man sie kaum gehört.', 'Die Großmutter öffnet das Fenster und lauscht.', 'Sie sagt: Wenn die Amsel singt, ist der Frühling nicht mehr weit.'],
      q: { q: 'Wo sitzt die Amsel?', opts: ['auf dem Dachfirst', 'im Schnee', 'am Bach'], ok: 0 } }
  ]);

  /* ---- Der Schmelzbach: Satztreppen und Wortfamilien ---- */
  put('treppe', 'wk_wi12b', [
    { steps: ['Der Bach.', 'Der Bach rauscht.', 'Der Bach rauscht laut.'], check: { s: 'Der Bach ist still.', r: false } },
    { steps: ['Das Eis.', 'Das Eis schmilzt.', 'Das Eis schmilzt in der Sonne.'], check: { s: 'Das Eis schmilzt.', r: true } },
    { steps: ['Die Ente.', 'Die Ente schwimmt.', 'Die Ente schwimmt im Bach.'], check: { s: 'Die Ente sitzt im Baum.', r: false } },
    { steps: ['Das Floß.', 'Das Floß ist klein.', 'Das kleine Floß hat eine Fahne.'], check: { s: 'Das Floß hat eine Fahne.', r: true } },
    { steps: ['Es tropft.', 'Es tropft vom Dach.', 'Es tropft laut vom Dach.'], check: { s: 'Es schneit vom Dach.', r: false } }
  ], [
    { steps: ['Die Brücke.', 'Die Brücke ist aus Holz.', 'Die kleine Brücke ist aus Holz.', 'Die kleine Brücke aus Holz führt über den Bach.'], check: { s: 'Die Brücke ist aus Stein.', r: false } },
    { steps: ['Das Wasser.', 'Das Wasser fließt.', 'Das kalte Wasser fließt schnell.', 'Das kalte Wasser fließt schnell ins Tal.'], check: { s: 'Das Wasser fließt ins Tal.', r: true } },
    { steps: ['Der Schnee.', 'Der Schnee taut.', 'Der Schnee taut am Ufer.', 'Der letzte Schnee taut am Ufer.'], check: { s: 'Am Ufer liegt noch viel Schnee.', r: false } },
    { steps: ['Das Kind.', 'Das Kind lacht.', 'Das Kind lacht und winkt.', 'Das Kind auf der Brücke lacht und winkt.'], check: { s: 'Das Kind steht auf der Brücke.', r: true } },
    { steps: ['Die Steine.', 'Die Steine sind nass.', 'Die Steine im Bach sind nass.', 'Die runden Steine im Bach sind nass und glatt.'], check: { s: 'Die Steine im Bach sind trocken.', r: false } }
  ], [
    { steps: ['Das Schmelzwasser rinnt.', 'Das Schmelzwasser rinnt den Hang hinab.', 'Das Schmelzwasser rinnt in vielen kleinen Rinnen den Hang hinab.', 'Das Schmelzwasser rinnt in vielen kleinen Rinnen den Hang hinab bis in den Bach.'], check: { s: 'Das Wasser fließt den Hang hinauf.', r: false } },
    { steps: ['Die Ente gründelt.', 'Die Ente gründelt im Bach.', 'Die Ente gründelt im flachen Wasser am Ufer.', 'Die Ente gründelt im flachen Wasser am Ufer und sucht nach Futter.'], check: { s: 'Die Ente sucht im Wasser nach Futter.', r: true } },
    { steps: ['Das Floß treibt.', 'Das Floß treibt unter der Brücke hindurch.', 'Das kleine Floß mit der roten Fahne treibt unter der Brücke hindurch.', 'Das kleine Floß mit der roten Fahne treibt schaukelnd unter der Brücke hindurch.'], check: { s: 'Die Fahne auf dem Floß ist blau.', r: false } },
    { steps: ['Der Bach ist voll.', 'Nach der Schneeschmelze ist der Bach voll.', 'Nach der Schneeschmelze ist der Bach voll und reißend.', 'Nach der Schneeschmelze ist der Bach voll und reißend, darum spielen wir nur am Ufer.'], check: { s: 'Wenn der Bach reißend ist, bleiben wir am Ufer.', r: true } },
    { steps: ['Die Eiszapfen tropfen.', 'Die Eiszapfen an der Brücke tropfen.', 'Die langen Eiszapfen an der Brücke tropfen in der Sonne.', 'Die langen Eiszapfen an der Brücke tropfen in der Mittagssonne in den Bach.'], check: { s: 'Die Eiszapfen wachsen in der Mittagssonne.', r: false } }
  ]);
  put('wortfamilie', 'wk_wi12b', [
    { stamm: 'bach', words: ['Bach', 'Bäche', 'Dach', 'Bächlein'], ok: [0, 1, 3], e: '🏞️' },
    { stamm: 'eis', words: ['Eis', 'eisig', 'Eiszapfen', 'Hose'], ok: [0, 1, 2], e: '🧊' },
    { stamm: 'schnee', words: ['Schuh', 'Schnee', 'Schneemann', 'Schneeball'], ok: [1, 2, 3], e: '❄️' },
    { stamm: 'brück', words: ['Brücke', 'Brücken', 'Holzbrücke', 'Rücken'], ok: [0, 1, 2], e: '🌉' },
    { stamm: 'wasser', words: ['Wasser', 'Waffel', 'Wasserrad', 'Regenwasser'], ok: [0, 2, 3], e: '💧' }
  ], [
    { stamm: 'schmelz', words: ['schmelzen', 'Schmelzwasser', 'Schmetterling', 'Schneeschmelze'], ok: [0, 1, 3], e: '💧' },
    { stamm: 'fließ', words: ['fließen', 'Fliege', 'fließend', 'Fließband'], ok: [0, 2, 3] },
    { stamm: 'tropf', words: ['Tropfen', 'tropfnass', 'Regentropfen', 'Topf'], ok: [0, 1, 2], e: '💧' },
    { stamm: 'schwimm', words: ['schwimmen', 'schwingen', 'Schwimmerin', 'Schwimmflügel'], ok: [0, 2, 3], e: '🦆' },
    { stamm: 'tau', words: ['tauen', 'Tauwetter', 'Taube', 'Morgentau'], ok: [0, 1, 3] }
  ], [
    { stamm: 'wasser', words: ['Wasserfall', 'Schmelzwasser', 'Waschlappen', 'wässern', 'Wasserrad', 'Bewässerung'], ok: [0, 1, 3, 4, 5], e: '💧' },
    { stamm: 'fahr', words: ['fahren', 'Fahrt', 'Farbe', 'Fähre', 'Floßfahrt'], ok: [0, 1, 3, 4], e: '🛶' },
    { stamm: 'grün', words: ['grün', 'Grund', 'Grünspecht', 'begrünt', 'grünlich'], ok: [0, 2, 3, 4], e: '🌱' },
    { stamm: 'blüh', words: ['blühen', 'Bluse', 'Blüte', 'verblüht', 'Blütenblatt'], ok: [0, 2, 3, 4], e: '🌸' },
    { stamm: 'spring', words: ['springen', 'Springbrunnen', 'Spinne', 'Springseil', 'herumspringen'], ok: [0, 1, 3, 4] }
  ]);

  /* ---- Der Schneemann: ie oder ei und Wörter legen ---- */
  put('ieei', 'wk_wi12c',
    ws(['Stiel', 'Kies', 'Sieb', 'sieben', 'weiß', 'Reif', 'Kleid', 'heiß']),
    ws(['Spiel', 'niesen', 'Zie|gel', 'Rie|gel', 'Krei|sel', 'Mei|se', 'Sei|fe', 'Rei|fen']),
    ws(['Ab|schied', 'vier|zig', 'Pa|pier|hut', 'Wie|sen|rand', 'Eis|zap|fen', 'Wei|den|kätz|chen', 'Rei|sig|be|sen', 'Zwei|ge']));
  put('legen', 'wk_wi12c', [
    { w: 'Hut', e: '🎩' },
    { w: 'Nase', e: '👃' },
    { w: 'Besen', e: '🧹' },
    { w: 'Schal', e: '🧣' },
    { w: 'Arm', e: '💪' }
  ], [
    { w: 'Möhre', e: '🥕' },
    { w: 'Tropfen', e: '💧' },
    { w: 'Sonne', e: '☀️' },
    { w: 'Kugel', e: '⚪' },
    { w: 'Mütze', e: '🧢' }
  ], [
    { w: 'Schnee|mann', e: '⛄', decoy: 'w' },
    { w: 'Möh|ren|na|se', e: '🥕', decoy: 'ü' },
    { w: 'Tau|wet|ter', e: '💧', decoy: 'd' },
    { w: 'Rei|sig|be|sen', e: '🧹', decoy: 'z' },
    { w: 'Zy|lin|der', e: '🎩', decoy: 'ü' }
  ]);

  /* ---- Der Haselstrauch: Satz und Bild, Wortschlangen ---- */
  put('bild', 'wk_wi12d', [
    { s: 'Die Amsel singt.', opts: ['🐦🎵', '🐈🎵', '🐦💤'], ok: 0 },
    { s: 'Das Eichhörnchen hat eine Nuss.', opts: ['🐿️🍎', '🐿️🌰', '🐇🌰'], ok: 1 },
    { s: 'Die Sonne ist am Himmel.', opts: ['🌙', '☁️', '☀️'], ok: 2 },
    { s: 'Zwei Vögel sitzen am Ast.', opts: ['🐦', '🐦🐦', '🐦🐦🐦'], ok: 1 },
    { s: 'Der Hase sitzt im Gras.', opts: ['🐇🌿', '🐇❄️', '🦔🌿'], ok: 0 }
  ], [
    { s: 'Die Amsel sitzt auf dem Ast und singt.', opts: ['🦉🎵', '🐦🎵', '🐦💧'], ok: 1 },
    { s: 'Das Eichhörnchen sucht im Schnee nach Nüssen.', opts: ['🐿️🌰❄️', '🐿️🍎❄️', '🦔🌰❄️'], ok: 0 },
    { s: 'Die Sonne scheint, und der Schnee schmilzt.', opts: ['🌙❄️', '☀️🔥', '☀️💧'], ok: 2 },
    { s: 'Eine Biene fliegt zur ersten Blume.', opts: ['🐞🌼', '🐝🌼', '🐝🍂'], ok: 1 },
    { s: 'Der Wind weht die Wolken fort.', opts: ['🌬️☁️', '🌧️☁️', '🌬️🍂'], ok: 0 }
  ], [
    { s: 'Die Amsel singt schon im Morgengrauen. Der Mond steht noch am Himmel.', opts: ['🐦☀️', '🐦🌙', '🦉🌙'], ok: 1 },
    { s: 'Der Schnee ist fast weg. Nur unter der Tanne liegt noch ein weißer Rest.', opts: ['🌲❄️', '🌴❄️', '🌲🍂'], ok: 0 },
    { s: 'Das Eichhörnchen hat sein Versteck gefunden. Darin liegen drei Haselnüsse.', opts: ['🐿️🌰', '🐿️🍎🍎🍎', '🐿️🌰🌰🌰'], ok: 2 },
    { s: 'Ein Zitronenfalter ist aufgewacht. Er flattert hinaus in die Sonne.', opts: ['🐝☀️', '🦋☀️', '🦋🌧️'], ok: 1 },
    { s: 'Am Morgen ist alles gefroren. Am Mittag tropft es von den Ästen.', opts: ['❄️➡️💧', '💧➡️❄️', '☀️➡️🌙'], ok: 0 }
  ]);
  put('schlange', 'wk_wi12d', [
    { s: 'Die Amsel singt.' },
    { s: 'Der Schnee taut.' },
    { s: 'Es tropft vom Ast.' },
    { s: 'Ich sehe gelbe Kätzchen.' },
    { s: 'Wo ist die Nuss?' }
  ], [
    { s: 'Am Haselstrauch hängen gelbe Kätzchen.' },
    { s: 'Das Eichhörnchen sucht seine Nüsse.' },
    { s: 'Die Amsel singt schon am Morgen.' },
    { s: 'Der Wind bläst den gelben Staub fort.' },
    { s: 'Unter dem Strauch blühen Schneeglöckchen.' }
  ], [
    { s: 'Im Wind stäuben die Haselkätzchen wie Wolken.' },
    { s: 'Die Amsel singt auf dem höchsten Ast.' },
    { s: 'Das Eichhörnchen hat im Herbst Nüsse versteckt.' },
    { s: 'Die Bienen holen Blütenstaub vom Haselstrauch.' },
    { s: 'Am Waldrand blühen gelbe Winterlinge.' }
  ]);

  C.story.push(
    { id: 'wk_wi12k1', sheet: 'wk_wi12', title: 'Es taut', need: 0,
      text: 'In der Nacht hat es geregnet, und am Morgen tropft es von allen Dächern. Der Schnee wird grau und weich. Der Schneemann mit dem schwarzen Hut steht schon ein wenig schief. Am Bach rauscht das Schmelzwasser unter der kleinen Brücke hindurch. {name} lässt ein Floß aus Zweigen schwimmen und läuft am Ufer nebenher. Auf der Wiese sitzt ein kleiner Zwerg mit roter Mütze. „Psst“, sagt er und zeigt auf den Boden. „Hier wacht gerade etwas auf.“' },
    { id: 'wk_wi12k2', sheet: 'wk_wi12', title: 'Das erste Läuten', need: 4,
      text: 'Wo der Schnee getaut ist, stehen auf einmal die Schneeglöckchen. Sie lassen ihre weißen Köpfchen hängen wie kleine Glocken. Eine Biene summt vorbei und besucht eine Blüte nach der anderen. Am Haselstrauch hängen gelbe Kätzchen, und auf dem Ast singt die Amsel. Am Abend stellt {name} die Laterne ins Fenster und schaut hinaus. Draußen ist es noch lange hell. „Bald darfst du dich ausruhen“, flüstert {name} der kleinen Flamme zu. Im Garten läuten die Schneeglöckchen ganz leise den Frühling herbei.' }
  );
})(window.L = window.L || {});

/* ---- wk_wi13.js ---- */
/* Lieschen – Wochenkreis Winter, Woche 13 (23.2.–Ende Februar): Saatkästchen am Fenster – Warten auf den Frühling.
 * Orte (Bilder: tools/blender/orte_vorschlag.md): a Das Fensterbrett, b Der Gartenschuppen, c Das Frühbeet,
 * d Das Regenfass. Roter Faden (Ende): Im Saatkästchen kommt das erste Grün; {name} dankt der kleinen Laterne
 * und stellt sie bis zum nächsten Winter ins Regal.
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
  function W(w, e) { return { w: w, e: e }; }
  // Lagewort-Aufgabe: P('Satz.', '🐦', 'Meise', '🛢️', 'Fass', 'auf', ['auf', 'unter', 'neben'])
  function P(s, oe, ot, re, rt, ok, opts) { return { s: s, obj: T(ot, oe), ref: T(rt, re), ok: ok, opts: opts }; }

  C.sheets.push({ id: 'wk_wi13', name: 'Das Saatkästchen', book: 'Winter', season: 'winter', week: 13, color: '#7f9a62' });
  C.wochen.wk_wi13 = {
    thema: 'Saatkästchen am Fenster: Warten auf den Frühling',
    gruss: 'Dies ist die letzte Woche im Winter. Am Fenster keimt die Saat, und draußen rufen die ersten Vögel schon nach dem Frühling.',
    vorschau: 'Bald säen wir Samen in ein Kästchen am Fenster. Der Frühling ist nicht mehr weit.',
    spruch: ['Ein Korn ist klein, die Erde warm,', 'die Sonne hält es lind im Arm.', 'Bald bricht ein grüner Keim hervor –', 'der Frühling steht schon vor dem Tor.'],
    fund: { e: '🌱', t: 'Keimling' },
    szene: 'Später Winter in der Sonne: vorn das Fensterbrett mit zwei Saatkästchen voller Keimlinge, Katze, Kind und blauer Gießkanne, rechts der Gartenschuppen mit Schubkarre, Sack, Rechen und Amsel, in der Mitte das Frühbeet mit aufgeklapptem Glasdeckel, die Gärtnerin mit Strohhut und bunte Krokusse, oben das Haus mit dem roten Dach und dem Regenfass, auf dem eine Meise sitzt, dazu Schneeglöckchen. Am Himmel ziehen Wildgänse heim, auf den Wiesen schmelzen die letzten Schneereste, an den Zweigen schwellen Knospen.'
  };

  C.places.push(
    { id: 'wk_wi13a', sheet: 'wk_wi13', name: 'Das Fensterbrett', acc: 'das Fensterbrett', to: 'zum Fensterbrett', dat: 'dem Fensterbrett',
      unlock: 0, color: '#c9a26b', mix: { legen: 3, wortleiter: 3 },
      intro: 'Am Fenster stehen zwei kleine Kästchen mit Erde. Daraus schauen schon die ersten grünen Keimlinge. Die Katze sitzt daneben und blinzelt in die Sonne.',
      outdoor: [
        'Füll draußen einen kleinen Topf mit Erde für deine Saat.',
        'Such im Garten oder am Wegrand die ersten grünen Spitzen, die aus der Erde kommen.',
        'Halt dein Gesicht in die Sonne. Wärmt sie schon ein bisschen?',
        'Sammle leere Eierschalen oder Becher, in die man Samen säen kann.'
      ],
      hands: [
        'Leg ein paar Kressesamen auf feuchte Watte und schau jeden Tag nach ihnen.',
        'Steck Erbsen oder Bohnen in ein Kästchen mit Erde und gieß sie vorsichtig.',
        'Mal ein Schild für dein Saatkästchen, damit man weiß, was darin wächst.'
      ],
      bild: 'Ein Fenster mit zwei Saatkästchen voller Keimlinge auf dem Brett, davor eine Katze, ein Kind und eine blaue Gießkanne.' },
    { id: 'wk_wi13b', sheet: 'wk_wi13', name: 'Der Gartenschuppen', acc: 'den Gartenschuppen', to: 'zum Gartenschuppen', dat: 'dem Gartenschuppen',
      unlock: 1, color: '#9c7a52', mix: { blitz: 3, raus: 4 },
      intro: 'Hinter dem Haus steht der Gartenschuppen aus Holz. Davor warten die Schubkarre, der Rechen, die Gießkanne und ein Sack mit Erde. Eine Amsel hüpft heran und schaut, ob schon gegraben wird.',
      outdoor: [
        'Hilf beim Aufräumen im Schuppen oder Keller. Welche Gartengeräte findest du?',
        'Hör am frühen Morgen genau hin: Singt schon eine Amsel?',
        'Fahr eine Schubkarre oder einen Bollerwagen eine Runde durch den Garten.',
        'Harke mit einem Rechen altes Laub von einem Beet.'
      ],
      hands: [
        'Putz mit einem Erwachsenen die Gartengeräte mit Wasser und einer Bürste.',
        'Mal Schilder für die Beete: Möhren, Bohnen, Ringelblumen.',
        'Füll Erde in einen Eimer und fühl mit der Hand, ob sie noch kalt ist.'
      ],
      bild: 'Ein Gartenschuppen aus Holz, davor eine Schubkarre, ein Sack, eine Gießkanne, ein Rechen und eine Amsel.' },
    { id: 'wk_wi13c', sheet: 'wk_wi13', name: 'Das Frühbeet', acc: 'das Frühbeet', to: 'zum Frühbeet', dat: 'dem Frühbeet',
      unlock: 3, color: '#7a8f4a', mix: { genau: 3, wortsuche: 3 },
      intro: 'Mitten im Garten steht ein Kasten aus Holz mit einem Deckel aus Glas. Das ist das Frühbeet. Darunter ist es warm, und die ersten Pflänzchen stehen schon in Reihen. Die Gärtnerin mit dem Strohhut schaut nach ihnen.',
      outdoor: [
        'Leg die Hand auf die Erde in der Sonne und dann auf die Erde im Schatten. Wo ist es wärmer?',
        'Such Krokusse oder Schneeglöckchen und zähl ihre Blütenblätter.',
        'Stell ein Glas umgedreht über ein kleines Pflänzchen. Was siehst du am nächsten Morgen innen am Glas?',
        'Geh durch den Garten und such Stellen, an denen der Schnee schon geschmolzen ist.'
      ],
      hands: [
        'Bau aus einer Kiste und einer durchsichtigen Folie ein kleines Frühbeet für die Fensterbank.',
        'Zieh mit dem Finger Rillen in eine Schale mit Erde und streu Samen hinein.',
        'Mal ein Beet mit vielen kleinen grünen Reihen.'
      ],
      bild: 'Ein Frühbeet aus Holz mit aufgeklapptem Glasdeckel und Reihen kleiner Keimlinge, daneben die Gärtnerin mit Strohhut und bunte Krokusse im schmelzenden Schnee.' },
    { id: 'wk_wi13d', sheet: 'wk_wi13', name: 'Das Regenfass', acc: 'das Regenfass', to: 'zum Regenfass', dat: 'dem Regenfass',
      unlock: 5, color: '#6a8aa0', mix: { praep: 3, ieei: 4 },
      intro: 'Am Haus mit dem roten Dach steht ein großes Regenfass aus Holz. Auf seinem Rand sitzt eine Meise. Ringsum blühen Schneeglöckchen und Krokusse, und die Gießkanne wartet schon auf das erste Gießen.',
      outdoor: [
        'Stell einen Becher nach draußen und schau nach einem Regentag, wie viel Wasser darin ist.',
        'Such eine Regenrinne und folge mit den Augen dem Weg des Wassers.',
        'Schau zum Himmel: Fliegen schon Wildgänse in einer langen Reihe nach Norden?',
        'Gieß mit Regenwasser eine Pflanze im Haus oder im Garten.'
      ],
      hands: [
        'Lass ein kleines Schiff aus Rinde oder Papier in einer Schüssel mit Wasser schwimmen.',
        'Füll Wasser von einem Becher in den anderen, ohne etwas zu verschütten.',
        'Mal eine Meise auf dem Rand eines Fasses.'
      ],
      bild: 'Ein Haus mit rotem Dach, daneben ein Regenfass aus Holz mit einer Meise auf dem Rand, eine Gießkanne, ein kleiner Blumentopf, Schneeglöckchen und Krokusse.' }
  );

  /* ---- Das Fensterbrett: Wörter legen und Wortleitern ---- */
  put('legen', 'wk_wi13a', [
    { w: 'Keim', e: '🌱' },
    { w: 'Sonne', e: '☀️' },
    { w: 'Katze', e: '🐈' },
    { w: 'Blume', e: '🌼' },
    { w: 'Dose', e: '🥫' }
  ], [
    { w: 'Kresse', e: '🌱' },
    { w: 'Wasser', e: '💧' },
    { w: 'Garten', e: '🏡' },
    { w: 'Wolke', e: '☁️' },
    { w: 'Schnecke', e: '🐌' }
  ], [
    { w: 'Keim|ling', e: '🌱', decoy: 'h' },
    { w: 'Son|nen|blu|me', e: '🌻', decoy: 'p' },
    { w: 'Früh|ling', e: '🌷', decoy: 'b' },
    { w: 'Sa|men|korn', e: '🌰', decoy: 'g', tip: 'Lies langsam: Sa – men – korn. Aus einem Samenkorn wächst eine Pflanze.' },
    { w: 'Fens|ter|brett', decoy: 'p' }
  ]);
  put('wortleiter', 'wk_wi13a', [
    { start: W('Hase', '🐇'), steps: [W('Nase', '👃'), W('Vase', '🏺')] },
    { start: W('Rad', '🚲'), steps: [W('Bad', '🛁')] },
    { start: W('Sonne', '☀️'), steps: [W('Tonne', '🛢️')] },
    { start: W('Tanne', '🌲'), steps: [W('Wanne', '🛁')] }
  ], [
    { start: W('Korn', '🌾'), steps: [W('Horn', '📯')] },
    { start: W('Maus', '🐭'), steps: [W('Mais', '🌽')] },
    { start: W('Katze', '🐈'), steps: [W('Tatze', '🐾')] },
    { start: W('Birke', '🌳'), steps: [W('Birne', '🍐'), W('Biene', '🐝')] }
  ], [
    { start: W('Zahn', '🦷'), steps: [W('Hahn', '🐓'), W('Huhn', '🐔')] },
    { start: W('Butter', '🧈'), steps: [W('Mutter', '👩'), W('Futter', '🌾')] },
    { start: W('Löwe', '🦁'), steps: [W('Möwe', '🐦')] },
    { start: W('Rabe', '🐦'), steps: [W('Rübe', '🥕')] }
  ]);

  /* ---- Der Gartenschuppen: Blitzlesen und Was passt nicht? ---- */
  put('blitz', 'wk_wi13b', [
    { w: 'Sack', no: ['Sand', 'Lack'] },
    { w: 'Beet', no: ['Bett', 'Boot'] },
    { w: 'Erde', no: ['Ente', 'Herde'] },
    { w: 'Korb', no: ['Kopf', 'Dorf'] },
    { w: 'Saat', no: ['Salz', 'Staat'] }
  ], [
    { w: 'Rechen', no: ['Rachen', 'Reben', 'Becken'] },
    { w: 'Schuppen', no: ['Schuppe', 'Suppen', 'Schippen'] },
    { w: 'Amsel', no: ['Ampel', 'Assel', 'Achsel'] },
    { w: 'Spaten', no: ['Spatzen', 'Braten', 'Spalten'] },
    { w: 'Samen', no: ['Namen', 'Rasen', 'Sahne'] }
  ], [
    { w: 'Schub|kar|re', no: ['Schub|la|de', 'Schutz|kap|pe', 'Sack|kar|re'] },
    { w: 'Gieß|kan|ne', no: ['Kaf|fee|kan|ne', 'Gieß|bach', 'Grieß|brei'] },
    { w: 'Gar|ten|schup|pen', no: ['Gar|ten|zaun', 'Holz|schup|pen', 'Gar|ten|schu|he'] },
    { w: 'Saat|kar|tof|feln', no: ['Salz|kar|tof|feln', 'Saat|kör|ner', 'Brat|kar|tof|feln'] },
    { w: 'Blu|men|zwie|bel', no: ['Blu|men|bee|te', 'Kü|chen|zwie|bel', 'Blu|men|wie|se'] }
  ]);
  put('raus', 'wk_wi13b', [
    { words: ['Rechen', 'Spaten', 'Schaufel', 'Kuchen'], odd: 3, why: 'Mit den anderen arbeitet man im Garten.' },
    { words: ['Amsel', 'Maus', 'Meise', 'Spatz'], odd: 1, why: 'Die anderen sind Vögel.' },
    { words: ['Erde', 'Sand', 'Milch', 'Kies'], odd: 2, why: 'Die anderen findet man im Garten auf dem Boden.' },
    { words: ['Tulpe', 'Krokus', 'Hammer', 'Rose'], odd: 2, why: 'Die anderen sind Blumen.' },
    { words: ['Bett', 'Sonne', 'Regen', 'Wind'], odd: 0, why: 'Die anderen gehören zum Wetter.' }
  ], [
    { words: ['Schubkarre', 'Gießkanne', 'Rechen', 'Kochtopf'], odd: 3, why: 'Die anderen sind Gartengeräte.' },
    { words: ['säen', 'gießen', 'schwimmen', 'pflanzen'], odd: 2, why: 'Die anderen tut man, damit im Garten etwas wächst.' },
    { words: ['Möhre', 'Tulpe', 'Radieschen', 'Salat'], odd: 1, why: 'Die anderen sind Gemüse.' },
    { words: ['März', 'Sommer', 'April', 'Mai'], odd: 1, why: 'Die anderen sind Monate.' },
    { words: ['Amsel', 'Star', 'Fledermaus', 'Meise'], odd: 2, why: 'Die anderen sind Vögel. Die Fledermaus kann fliegen, ist aber kein Vogel.' }
  ], [
    { words: ['Samenkorn', 'Keimling', 'Wurzel', 'Gartenzaun'], odd: 3, why: 'Die anderen gehören zu einer Pflanze, die wächst.' },
    { words: ['Sonnenblume', 'Schneeglöckchen', 'Krokus', 'Winterling'], odd: 0, why: 'Die anderen blühen schon am Ende des Winters. Die Sonnenblume blüht erst im Sommer.' },
    { words: ['Storch', 'Amsel', 'Wildgans', 'Kranich'], odd: 1, why: 'Die anderen sind Zugvögel. Die Amsel bleibt meist auch im Winter hier.' },
    { words: ['umgraben', 'gießen', 'schaukeln', 'harken'], odd: 2, why: 'Die anderen sind Arbeiten im Garten.' },
    { words: ['Wärme', 'Wasser', 'Eiszapfen', 'Erde'], odd: 2, why: 'Die anderen braucht ein Samenkorn, damit es keimen kann.' }
  ]);

  /* ---- Das Frühbeet: Genau lesen und Wörter suchen ---- */
  put('genau', 'wk_wi13c', [
    { ok: 'Der Keim ist grün.', no: ['Der Reim ist grün.', 'Der Keim ist gern.'] },
    { ok: 'Die Sonne scheint.', no: ['Die Tonne scheint.', 'Die Sonne schreit.'] },
    { ok: 'Die Erde ist nass.', no: ['Die Erde ist Nase.', 'Die Erde isst nass.'] },
    { ok: 'Ich gieße das Beet.', no: ['Ich gieße das Bett.', 'Ich niese das Beet.'] },
    { ok: 'Die Katze sitzt am Fenster.', no: ['Die Tatze sitzt am Fenster.', 'Die Katze sitzt am Fester.'] }
  ], [
    { ok: 'Unter dem Glas ist es warm.', no: ['Unter dem Glas isst es warm.', 'Unter dem Glas ist es Wurm.'] },
    { ok: 'Die Gärtnerin trägt einen Strohhut.', no: ['Die Gärtnerin trägt einen Strohhund.', 'Die Gärtnerin trägt einen Strauhut.'] },
    { ok: 'Die Krokusse blühen im Schnee.', no: ['Die Krokusse blühen im Schee.', 'Die Krokusse brühen im Schnee.'] },
    { ok: 'Die Pflänzchen stehen in Reihen.', no: ['Die Pflänzchen stehen in Riesen.', 'Die Pfännchen stehen in Reihen.'] },
    { ok: 'Am Morgen ist das Glas beschlagen.', no: ['Am Morgen ist das Glas beschlafen.', 'Am Sorgen ist das Glas beschlagen.'] }
  ], [
    { ok: 'Die Gärtnerin klappt den Glasdeckel auf, damit frische Luft hereinkommt.', no: ['Die Gärtnerin klappt den Glasdackel auf, damit frische Luft hereinkommt.', 'Die Gärtnerin klappt den Glasdeckel auf, damit frische Lust hereinkommt.'] },
    { ok: 'In der Mittagssonne wird es unter dem Glas schnell warm.', no: ['In der Mittagssahne wird es unter dem Glas schnell warm.', 'In der Mittagssonne wird es unter dem Glas schnell warn.'] },
    { ok: 'Die kleinen Salatpflanzen wachsen hier schneller als draußen.', no: ['Die kleinen Salatpflanzen waschen hier schneller als draußen.', 'Die kleinen Salatpfannen wachsen hier schneller als draußen.'] },
    { ok: 'Nachts legt die Gärtnerin eine Decke auf das Frühbeet, damit kein Frost hineinkommt.', no: ['Nachts legt die Gärtnerin eine Decke auf das Frühbeet, damit kein Forst hineinkommt.', 'Nachts legt die Gärtnerin eine Decke auf das Frühbrot, damit kein Frost hineinkommt.'] },
    { ok: 'Zwischen den Reihen zieht die Gärtnerin mit dem Finger eine feine Rille.', no: ['Zwischen den Reihen zieht die Gärtnerin mit dem Finger eine feine Rolle.', 'Zwischen den Reihen zieht die Gärtnerin mit dem Fänger eine feine Rille.'] }
  ]);
  put('wortsuche', 'wk_wi13c', [
    { words: ['BEET', 'SAAT'], e: ['🌱', '🌾'] },
    { words: ['GLAS', 'HUT'], e: ['🥛', '👒'] },
    { words: ['ERDE', 'KEIM'], e: ['🟫', '🌱'] },
    { words: ['SONNE', 'TAU'], e: ['☀️', '💧'] }
  ], [
    { words: ['KROKUS', 'BEET', 'HUT'], size: 6, e: ['🌷', '🌱', '👒'] },
    { words: ['SAMEN', 'ERDE', 'GLAS'], e: ['🌰', '🟫', '🥛'] },
    { words: ['WURZEL', 'KEIM', 'TAU'], size: 6 },
    { words: ['RILLE', 'SALAT', 'HAND'], e: ['〰️', '🥬', '✋'] }
  ], [
    { words: ['KROKUS', 'SCHNEE', 'GLAS', 'ERDE'], size: 6, e: ['🌷', '❄️', '🥛', '🟫'] },
    { words: ['DECKEL', 'REIHEN', 'SAAT'], size: 6 },
    { words: ['FROST', 'WÄRME', 'LICHT', 'KEIM'], size: 6, e: ['🥶', '🔥', '💡', '🌱'] },
    { words: ['STROH', 'SALAT', 'WURZEL'], size: 6, e: ['🌾', '🥬', '🌱'] }
  ]);

  /* ---- Das Regenfass: Wo ist es? und ie oder ei ---- */
  put('praep', 'wk_wi13d', [
    P('Die Meise sitzt auf dem Fass.', '🐦', 'Meise', '🛢️', 'Fass', 'auf', ['auf', 'unter', 'neben']),
    P('Die Katze sitzt neben dem Fass.', '🐈', 'Katze', '🛢️', 'Fass', 'neben', ['auf', 'neben', 'über']),
    P('Die Sonne steht über dem Haus.', '☀️', 'Sonne', '🏠', 'Haus', 'über', ['unter', 'neben', 'über']),
    P('Die Schnecke ist unter dem Blatt.', '🐌', 'Schnecke', '🍃', 'Blatt', 'unter', ['unter', 'auf', 'neben']),
    P('Der Vogel sitzt vor dem Haus.', '🐦', 'Vogel', '🏠', 'Haus', 'vor', ['auf', 'vor', 'über'])
  ], [
    P('Eine Wolke schwebt über dem Regenfass.', '☁️', 'Wolke', '🛢️', 'Regenfass', 'über', ['über', 'neben', 'unter']),
    P('Der Krokus blüht neben dem Regenfass.', '🌷', 'Krokus', '🛢️', 'Regenfass', 'neben', ['in', 'neben', 'auf']),
    P('Die Katze schläft hinter dem Regenfass.', '🐈', 'Katze', '🛢️', 'Regenfass', 'hinter', ['auf', 'vor', 'hinter']),
    P('Die Meise sitzt zwischen den Krokussen.', '🐦', 'Meise', '🌷', 'Krokus', 'zwischen', ['zwischen', 'über', 'in']),
    P('Ein Blatt schwimmt auf dem Wasser.', '🍃', 'Blatt', '💧', 'Wasser', 'auf', ['unter', 'auf', 'hinter'])
  ], [
    P('Ein kleiner Frosch hat sich unter dem großen Blatt versteckt. Dort ist es feucht und kühl.', '🐸', 'Frosch', '🍃', 'Blatt', 'unter', ['auf', 'neben', 'unter']),
    P('Die Amsel badet nicht im Fass. Sie sitzt daneben und putzt ihr Gefieder.', '🐦', 'Amsel', '🛢️', 'Fass', 'neben', ['neben', 'in', 'auf']),
    P('Die Sonne scheint, doch nun schiebt sich eine Wolke vor die Sonne.', '☁️', 'Wolke', '☀️', 'Sonne', 'vor', ['hinter', 'vor', 'unter']),
    P('Die Katze liegt nicht auf dem Dach. Sie hat sich vor das Haus in die Sonne gelegt.', '🐈', 'Katze', '🏠', 'Haus', 'vor', ['auf', 'hinter', 'vor']),
    P('Hoch über dem Haus ziehen die Wildgänse nach Norden.', '🦢', 'Wildgänse', '🏠', 'Haus', 'über', ['über', 'vor', 'neben'])
  ]);
  // ie oder ei (jedes Wort hat genau eins von beiden, je Stufe drei mit ie und drei mit ei)
  put('ieei', 'wk_wi13d', [
    { w: 'Mei|se' },
    { w: 'Wie|se' },
    { w: 'Ei|mer' },
    { w: 'tief' },
    { w: 'Reif' },
    { w: 'Stiel' }
  ], [
    { w: 'Kei|me' },
    { w: 'Zwie|bel' },
    { w: 'Rei|he' },
    { w: 'gie|ßen' },
    { w: 'Wei|de' },
    { w: 'flie|gen' }
  ], [
    { w: 'Was|ser|spie|gel' },
    { w: 'Keim|ling' },
    { w: 'Ra|dies|chen' },
    { w: 'Fens|ter|schei|be' },
    { w: 'Blu|men|zwie|bel' },
    { w: 'Wei|den|kätz|chen' }
  ]);

  C.story.push(
    { id: 'wk_wi13k1', sheet: 'wk_wi13', title: 'Das Saatkästchen', need: 0,
      text: 'Die Tage sind schon viel länger geworden. Am Abend braucht {name} die kleine Laterne kaum noch. Heute füllt die Großmutter zwei Kästchen mit Erde. {name} drückt mit dem Finger kleine Mulden hinein und legt in jede ein Samenkorn. Dann kommen die Kästchen auf das Fensterbrett, gleich neben die Laterne. „Jetzt heißt es warten“, sagt die Großmutter. „Heute ist Matthiastag, und Matthias bricht das Eis.“ Die Katze legt sich in die Sonne und wartet mit.' },
    { id: 'wk_wi13k2', sheet: 'wk_wi13', title: 'Das erste Grün', need: 4,
      text: 'Jeden Morgen schaut {name} nach den Kästchen. Erst ist nur braune Erde zu sehen. Doch eines Morgens schieben sich winzige grüne Bögen hervor. Am nächsten Tag stehen sie aufrecht und tragen zwei kleine Blätter. Draußen ziehen Wildgänse in einer langen Reihe über das Haus, und am Regenfass singt die Meise. Da putzt {name} die kleine Laterne blank. „Danke für dein Licht“, flüstert {name}. „Jetzt scheint die Sonne für uns beide.“ Die Laterne bekommt einen Platz im Regal, bis der nächste Winter kommt.' }
  );
})(window.L = window.L || {});
