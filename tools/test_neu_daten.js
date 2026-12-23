/* Lieschen – Beispiel-Aufgaben für die acht Übungsformen des Wochenkreises (js/exercises_neu.js).
 * Nur zum Testen: je Form sechs Aufgaben (zwei je Stufe) am Test-Ort `nx_test`. Steht NICHT in der App.
 * Benutzt von tools/test_neu.html (zum Anschauen), tools/test_uebungen.mjs (Browsertest) und
 * `node tools/pruefe_inhalte.mjs --mit tools/test_neu_daten.js` (Prüfregeln).
 */
(function (G) {
  'use strict';
  var P = 'nx_test';
  var ITEMS = {
    wortleiter: [
      { id: 'nxwl1', lvl: 1, place: P, start: { w: 'Rose', e: '🌹' }, steps: [{ w: 'Hose', e: '👖' }, { w: 'Dose', e: '🥫' }] },
      { id: 'nxwl2', lvl: 1, place: P, start: { w: 'Hand', e: '✋' }, steps: [{ w: 'Hund', e: '🐕' }, { w: 'Mund', e: '👄' }] },
      { id: 'nxwl3', lvl: 2, place: P, start: { w: 'Nase', e: '👃' }, steps: [{ w: 'Hase', e: '🐇' }, { w: 'Hose', e: '👖' }] },
      { id: 'nxwl4', lvl: 2, place: P, start: { w: 'Buch', e: '📖' }, steps: [{ w: 'Bach', e: '🏞️' }, { w: 'Dach', e: '🏠' }] },
      { id: 'nxwl5', lvl: 3, place: P, start: { w: 'Wanne', e: '🛁' }, steps: [{ w: 'Tanne', e: '🌲' }, { w: 'Tonne', e: '🛢️' }, { w: 'Sonne', e: '☀️' }] },
      { id: 'nxwl6', lvl: 3, place: P, start: { w: 'Wind', e: '🌬️' }, steps: [{ w: 'Kind', e: '🧒' }, { w: 'Rind', e: '🐄' }] }
    ],
    weg: [
      { id: 'nxweg1', lvl: 1, place: P, text: 'Geh zum Baum. Dann geh zum Haus.',
        marks: [{ id: 'baum', e: '🌳', label: 'Baum' }, { id: 'haus', e: '🏠', label: 'Haus' }, { id: 'teich', e: '🦆', label: 'Teich' }, { id: 'berg', e: '⛰️', label: 'Berg' }], order: ['baum', 'haus'] },
      { id: 'nxweg2', lvl: 1, place: P, text: 'Geh zur Kuh. Dann geh zum Hahn.',
        marks: [{ id: 'kuh', e: '🐄', label: 'Kuh' }, { id: 'hahn', e: '🐓', label: 'Hahn' }, { id: 'schaf', e: '🐑', label: 'Schaf' }, { id: 'pferd', e: '🐎', label: 'Pferd' }], order: ['kuh', 'hahn'] },
      { id: 'nxweg3', lvl: 2, place: P, text: 'Geh erst zum Brunnen, dann zur Linde und dann zum Tor.',
        marks: [{ id: 'brunnen', e: '⛲', label: 'Brunnen' }, { id: 'linde', e: '🌳', label: 'Linde' }, { id: 'tor', e: '🚪', label: 'Tor' }, { id: 'bank', e: '🪑', label: 'Bank' }, { id: 'stall', e: '🐴', label: 'Stall' }], order: ['brunnen', 'linde', 'tor'] },
      { id: 'nxweg4', lvl: 2, place: P, text: 'Lauf zuerst zur Brücke. Danach gehst du zur Mühle und zum Bäcker.',
        marks: [{ id: 'bruecke', e: '🌉', label: 'Brücke' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'baecker', e: '🥨', label: 'Bäcker' }, { id: 'kirche', e: '⛪', label: 'Kirche' }, { id: 'wiese', e: '🌼', label: 'Wiese' }], order: ['bruecke', 'muehle', 'baecker'] },
      { id: 'nxweg5', lvl: 3, place: P, text: 'Bevor du zum Futterhaus gehst, schau beim Schneemann vorbei. Zuletzt läufst du zur Hütte.',
        marks: [{ id: 'futterhaus', e: '🐦', label: 'Futterhaus' }, { id: 'schneemann', e: '⛄', label: 'Schneemann' }, { id: 'huette', e: '🏠', label: 'Hütte' }, { id: 'tanne', e: '🌲', label: 'Tanne' }, { id: 'weiher', e: '🧊', label: 'Weiher' }, { id: 'schlitten', e: '🛷', label: 'Schlitten' }], order: ['schneemann', 'futterhaus', 'huette'] },
      { id: 'nxweg6', lvl: 3, place: P, text: 'Hol zuerst Wasser am Brunnen. Bring es in den Garten. Geh danach durch das Tor zum Stall, aber nicht zur Scheune.',
        marks: [{ id: 'brunnen', e: '⛲', label: 'Brunnen' }, { id: 'garten', e: '🌻', label: 'Garten' }, { id: 'tor', e: '🚪', label: 'Tor' }, { id: 'stall', e: '🐴', label: 'Stall' }, { id: 'scheune', e: '🌾', label: 'Scheune' }, { id: 'hof', e: '🐓', label: 'Hühnerhof' }], order: ['brunnen', 'garten', 'tor', 'stall'] }
    ],
    dialog: [
      { id: 'nxdia1', lvl: 1, place: P, figs: [{ t: 'Bäcker', e: '👨‍🍳' }, { t: 'Kind', e: '👧' }], lines: [{ s: 'Ein Brot, bitte.', f: 1 }, { s: 'Hier, noch warm.', f: 0 }] },
      { id: 'nxdia2', lvl: 1, place: P, figs: [{ t: 'Oma', e: '👵' }, { t: 'Katze', e: '🐈' }], lines: [{ s: 'Komm, hier ist Milch.', f: 0 }, { s: 'Miau!', f: 1 }] },
      { id: 'nxdia3', lvl: 2, place: P, figs: [{ t: 'Gärtnerin', e: '👩‍🌾' }, { t: 'Igel', e: '🦔' }],
        lines: [{ s: 'Wer raschelt da im Laub?', f: 0 }, { s: 'Ich suche Schnecken.', f: 1 }, { s: 'Dann bleib gern in meinem Garten.', f: 0 }] },
      { id: 'nxdia4', lvl: 2, place: P, figs: [{ t: 'Schäfer', e: '👨‍🌾' }, { t: 'Schaf', e: '🐑' }],
        lines: [{ s: 'Kommt, wir gehen auf die Weide.', f: 0 }, { s: 'Mäh, ich habe Hunger!', f: 1 }, { s: 'Dort wächst frisches Gras für euch.', f: 0 }] },
      { id: 'nxdia5', lvl: 3, place: P, figs: [{ t: 'Müller', e: '👨' }, { t: 'Kind', e: '🧒' }],
        lines: [{ s: 'Darf ich beim Mahlen zuschauen?', f: 1 }, { s: 'Gern. Aber halte Abstand vom Mühlrad.', f: 0 }, { s: 'Wie wird aus dem Korn denn Mehl?', f: 1 }, { s: 'Die schweren Steine reiben es ganz fein.', f: 0 }] },
      { id: 'nxdia6', lvl: 3, place: P, figs: [{ t: 'Eule', e: '🦉' }, { t: 'Maus', e: '🐭' }],
        lines: [{ s: 'Warum bist du in der Nacht noch wach?', f: 1 }, { s: 'Ich schlafe am Tag und jage im Dunkeln.', f: 0 }, { s: 'Dann husche ich lieber schnell in mein Loch.', f: 1 }] }
    ],
    fehler: [
      { id: 'nxfe1', lvl: 1, place: P, s: 'Der Hund bellt laut.', swap: ['Hund', 'Mund'], no: ['Hut'] },
      { id: 'nxfe2', lvl: 1, place: P, s: 'Die Kuh gibt Milch.', swap: ['Kuh', 'Schuh'] },
      { id: 'nxfe3', lvl: 2, place: P, s: 'Im Winter fällt Schnee vom Himmel.', swap: ['Schnee', 'Klee'], no: ['Schuh'] },
      { id: 'nxfe4', lvl: 2, place: P, s: 'Die Biene sammelt Nektar in der Blüte.', swap: ['Biene', 'Birne'] },
      { id: 'nxfe5', lvl: 3, place: P, s: 'Am Abend zündet die Großmutter eine Kerze an.', swap: ['Kerze', 'Katze'], no: ['Kirsche', 'Kette'] },
      { id: 'nxfe6', lvl: 3, place: P, s: 'Der Bäcker schiebt das Brot in den heißen Ofen.', swap: ['Ofen', 'Regen'] }
    ],
    wortsuche: [
      { id: 'nxws1', lvl: 1, place: P, words: ['EIS', 'MOND'], e: ['🧊', '🌙'] },
      { id: 'nxws2', lvl: 1, place: P, words: ['HUT', 'ROSE', 'NASE'], e: ['🎩', '🌹', '👃'] },
      { id: 'nxws3', lvl: 2, place: P, words: ['SCHAL', 'MOND', 'EIS'], e: ['🧣', '🌙', '🧊'] },
      { id: 'nxws4', lvl: 2, place: P, words: ['IGEL', 'LAUB', 'NUSS'], e: ['🦔', '🍂', '🌰'] },
      { id: 'nxws5', lvl: 3, place: P, words: ['KERZE', 'STERN', 'TANNE', 'BÄR'], size: 6, e: ['🕯️', '⭐', '🌲', '🐻'] },
      { id: 'nxws6', lvl: 3, place: P, words: ['SCHNEE', 'MÜTZE', 'OFEN'], size: 6 }
    ],
    minibuch: [
      { id: 'nxmb1', lvl: 1, place: P, title: 'Der Igel', e: '🦔', pages: ['Der Igel ist wach.', 'Er sucht Laub.', 'Im Laub ist es warm.'],
        q: { q: 'Was sucht der Igel?', opts: ['Laub', 'Milch', 'Sand'], ok: 0 } },
      { id: 'nxmb2', lvl: 1, place: P, title: 'Die Ente', e: '🦆', pages: ['Die Ente ist am See.', 'Sie holt ein Blatt.', 'Das Blatt ist ihr Boot.'],
        q: { q: 'Wo ist die Ente?', opts: ['im Haus', 'am See', 'im Wald'], ok: 1 } },
      { id: 'nxmb3', lvl: 2, place: P, title: 'Das Brot', e: '🍞', pages: ['Der Bäcker steht früh auf.', 'Er knetet den Teig mit beiden Händen.', 'Dann schiebt er das Brot in den Ofen.', 'Bald duftet das ganze Haus.'],
        q: { q: 'Was macht der Bäcker mit dem Teig?', opts: ['Er knetet ihn.', 'Er isst ihn.', 'Er malt ihn an.'], ok: 0 } },
      { id: 'nxmb4', lvl: 2, place: P, title: 'Der erste Schnee', pages: ['In der Nacht schneit es leise.', 'Am Morgen ist der Garten weiß.', '{name} zieht die Stiefel an und läuft hinaus.'],
        q: { q: 'Wann schneit es?', opts: ['am Mittag', 'in der Nacht', 'am Abend'], ok: 1 } },
      { id: 'nxmb5', lvl: 3, place: P, title: 'Die Laterne', e: '🏮',
        pages: ['Im Herbst werden die Tage kürzer. Am Nachmittag wird es schon dunkel.', 'Das Kind bastelt eine Laterne aus buntem Papier. Der Vater hilft beim Kleben.', 'Am Abend ziehen viele Kinder durch das Dorf. Jede Laterne leuchtet anders.', 'Zu Hause stellt das Kind die Laterne ans Fenster. Sie leuchtet noch lange.'],
        q: { q: 'Woraus bastelt das Kind die Laterne?', opts: ['aus Holz', 'aus buntem Papier', 'aus Stroh'], ok: 1 } },
      { id: 'nxmb6', lvl: 3, place: P, title: 'Der Wintervorrat', e: '🐿️',
        pages: ['Das Eichhörnchen sammelt im Herbst Nüsse und Eicheln. Es vergräbt sie unter dem Laub.', 'Im Winter liegt Schnee auf dem Waldboden. Das Eichhörnchen hat Hunger.', 'Es schnuppert und gräbt. Da findet es eine Haselnuss wieder.'],
        q: { q: 'Wo versteckt das Eichhörnchen die Nüsse?', opts: ['im Nest', 'unter dem Laub', 'im Bach'], ok: 1 } }
    ],
    raus: [
      { id: 'nxra1', lvl: 1, place: P, words: ['Apfel', 'Birne', 'Pflaume', 'Schal'], odd: 3, why: 'Die anderen sind Obst.' },
      { id: 'nxra2', lvl: 1, place: P, words: ['Hund', 'Katze', 'Maus', 'Tisch'], odd: 3, why: 'Die anderen sind Tiere.' },
      { id: 'nxra3', lvl: 2, place: P, words: ['Mütze', 'Löffel', 'Schal', 'Handschuh'], odd: 1, why: 'Die anderen halten dich warm.' },
      { id: 'nxra4', lvl: 2, place: P, words: ['rot', 'blau', 'laut', 'grün'], odd: 2, why: 'Die anderen sind Farben.' },
      { id: 'nxra5', lvl: 3, place: P, words: ['Amsel', 'Meise', 'Forelle', 'Rotkehlchen'], odd: 2, why: 'Die anderen sind Vögel. Die Forelle ist ein Fisch.' },
      { id: 'nxra6', lvl: 3, place: P, words: ['Hammer', 'Säge', 'Zange', 'Schüssel'], odd: 3, why: 'Die anderen sind Werkzeuge.' }
    ],
    wortfamilie: [
      { id: 'nxwf1', lvl: 1, place: P, stamm: 'haus', words: ['Haus', 'Häuser', 'Hausschuh', 'Maus'], ok: [0, 1, 2], e: '🏠' },
      { id: 'nxwf2', lvl: 1, place: P, stamm: 'ball', words: ['Ball', 'Bälle', 'Fußball', 'Bad'], ok: [0, 1, 2], e: '⚽' },
      { id: 'nxwf3', lvl: 2, place: P, stamm: 'back', words: ['backen', 'Bäcker', 'Backofen', 'Bach'], ok: [0, 1, 2], e: '🥨' },
      { id: 'nxwf4', lvl: 2, place: P, stamm: 'fahr', words: ['fahren', 'Fahrrad', 'Fähre', 'Farbe'], ok: [0, 1, 2], e: '🚲' },
      { id: 'nxwf5', lvl: 3, place: P, stamm: 'spiel', words: ['spielen', 'Spielzeug', 'Mitspieler', 'Spiegel', 'Spiel', 'spitz'], ok: [0, 1, 2, 4], e: '🎲' },
      { id: 'nxwf6', lvl: 3, place: P, stamm: 'schnee', words: ['Schneemann', 'schneien', 'verschneit', 'Schnecke', 'Schneeflocke', 'schnell'], ok: [0, 1, 2, 4] }
    ]
  };
  // Kaputte Einträge: Die App überspringt sie still, tools/pruefe_inhalte.mjs meldet jeden als FEHLER (--mit … --kaputt).
  var KAPUTT = {
    wortleiter: [
      { id: 'nxwlX1', lvl: 1, place: P, start: { w: 'Rose', e: '🌹' }, steps: [{ w: 'Rasen', e: '🌱' }] },
      { id: 'nxwlX2', lvl: 1, place: P, start: { w: 'Rose', e: '🌹' }, steps: [{ w: 'Dame', e: '👩' }] }
    ],
    weg: [{ id: 'nxwegX1', lvl: 1, place: P, text: 'Geh zum Mond.', marks: [{ id: 'baum', e: '🌳', label: 'Baum' }, { id: 'haus', e: '🏠', label: 'Haus' }, { id: 'teich', e: '🦆', label: 'Teich' }, { id: 'berg', e: '⛰️', label: 'Berg' }], order: ['baum', 'mond'] }],
    dialog: [{ id: 'nxdiaX1', lvl: 1, place: P, figs: [{ t: 'Oma', e: '👵' }, { t: 'Kind', e: '👧' }], lines: [{ s: 'Guten Morgen.', f: 0 }, { s: 'Hallo Oma.', f: 2 }] }],
    fehler: [{ id: 'nxfeX1', lvl: 1, place: P, s: 'Der Hund bellt laut.', swap: ['Katze', 'Tatze'] }],
    wortsuche: [
      { id: 'nxwsX1', lvl: 1, place: P, words: ['STRAßE', 'EIS'] },
      { id: 'nxwsX2', lvl: 1, place: P, words: ['SCHNEEMANN', 'EIS'], size: 5 }
    ],
    minibuch: [
      { id: 'nxmbX1', lvl: 1, place: P, title: 'Zu kurz', pages: ['Nur eine Seite.'], q: { q: 'Was?', opts: ['a', 'b'], ok: 0 } },
      { id: 'nxmbX2', lvl: 1, place: P, title: 'Falsche Antwort', pages: ['Eins.', 'Zwei.', 'Drei.'], q: { q: 'Was?', opts: ['a', 'b'], ok: 5 } }
    ],
    raus: [
      { id: 'nxraX1', lvl: 1, place: P, words: ['Apfel', 'Birne', 'Schal'], odd: 2, why: 'Nur drei Wörter.' },
      { id: 'nxraX2', lvl: 1, place: P, words: ['Apfel', 'Birne', 'Pflaume', 'Schal'], odd: 4, why: 'odd zeigt ins Leere.' }
    ],
    wortfamilie: [{ id: 'nxwfX1', lvl: 1, place: P, stamm: 'haus', words: ['Haus', 'Häuser', 'Maus'], ok: [0, 5] }]
  };
  // Legt den Test-Ort und die Aufgaben in L.content an (mehrfach aufrufbar)
  function install(L, mitKaputt) {
    var C = L && L.content; if (!C) return false;
    var mix = {};
    Object.keys(ITEMS).forEach(function (t) {
      mix[t] = 2;
      C[t] = C[t] || [];
      ITEMS[t].concat(mitKaputt ? (KAPUTT[t] || []) : []).forEach(function (it) { if (!C[t].some(function (x) { return x.id === it.id; })) C[t].push(it); });
    });
    if (C.places && !C.places.some(function (p) { return p.id === P; })) {
      C.places.push({ id: P, sheet: 'dorf', name: 'Die Testwiese', acc: 'die Testwiese', to: 'zur Testwiese', dat: 'der Testwiese', unlock: 0, color: '#8a9a6a', mix: mix,
        intro: 'Hier werden die neuen Übungen ausprobiert.', outdoor: ['Such draußen ein Blatt.', 'Hör auf einen Vogel.', 'Zähl drei Steine.', 'Schau in die Wolken.'], hands: ['Kneif die Augen zu.', 'Klatsch einmal.', 'Mal einen Kreis in die Luft.'] });
    }
    return true;
  }
  G.LIESCHEN_TEST_NEU = { place: P, items: ITEMS, kaputt: KAPUTT, install: install };
  if (G.L && G.L.content && !G.LIESCHEN_TEST_NEU_NICHT_SELBST) install(G.L, !!G.LIESCHEN_TEST_NEU_KAPUTT);
})(typeof window !== 'undefined' ? window : globalThis);
