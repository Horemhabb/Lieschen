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
        'Geh hinaus, wenn es dunkel wird. Wie früh ist es heute schon Nacht?',
        'Such draußen trockene kleine Zweige und schichte sie wie für ein Feuer auf.',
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
        'Bring den Tieren draußen etwas mit: Körner für die Vögel oder einen Apfel für die Rehe.',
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
        'Mach einen Abendspaziergang mit einer Laterne oder Taschenlampe, so wie die Hirten in der Nacht.',
        'Bleib draußen stehen und lausche. Welche Geräusche hörst du in der Dunkelheit?',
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
        'Falte ein Blatt Papier und schneide ein Fenster hinein. Stell ein Teelicht im Glas dahinter.'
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
