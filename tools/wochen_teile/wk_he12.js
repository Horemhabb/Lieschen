/* Lieschen – Herbstwoche 12 (17. bis 23. November): Igel und Wintervorrat. Eigene IIFE, Helfer wie in herbst_00_basis.js. */
(function (L) {
  'use strict';
  var C = L.content;
  C.wochen = C.wochen || {};
  // Die acht neuen Formen laden erst nach den Inhalten: Listen hier anlegen.
  C.wortleiter = C.wortleiter || []; C.weg = C.weg || []; C.dialog = C.dialog || []; C.fehler = C.fehler || [];
  C.wortsuche = C.wortsuche || []; C.minibuch = C.minibuch || []; C.raus = C.raus || []; C.wortfamilie = C.wortfamilie || [];

  /* ---------- Kurzschrift ---------- */
  function sp(s) { return String(s).split(' '); }
  // 'Feld Geld *Korb Held' -> Wörter und Stelle des Wortes mit Stern
  function star(s) {
    var odd = -1, words = sp(s).map(function (x, i) { if (x.charAt(0) === '*') { odd = i; return x.slice(1); } return x; });
    return { words: words, odd: odd };
  }
  // ['apfel 🍎 Äpfel', …] -> [{ id, e, label }]
  function trio(list) {
    return list.map(function (s) { var i = s.indexOf(' '), j = s.indexOf(' ', i + 1); return { id: s.slice(0, i), e: s.slice(i + 1, j), label: s.slice(j + 1) }; });
  }
  // [… 'Pilz', '🍄', 'Baum', '🌳'] ab Stelle from -> [{ t, e }]
  function te(a, from) { var out = [], i; for (i = from; i + 1 < a.length; i += 2) out.push({ t: a[i], e: a[i + 1] }); return out; }
  var F = {
    reim: function (a) { var s = star(a[1]); return { words: s.words, odd: s.odd, rime: a[0] }; },                 // [Reim, 'Wörter mit *']
    ieei: function (a) { return { w: a }; },                                                                        // 'Wort'
    anlaut: function (a) { return a[0].indexOf('_') >= 0 ? { s: a[0], w: a[1] } : { w: a[0], e: a[1] }; },          // [Wort, Bild] oder [Satz mit _, Wort]
    genau: function (a) { return { ok: a[0], no: [a[1], a[2]] }; },                                                 // [richtig, falsch, falsch]
    rf: function (a) { var o = { s: a[0], r: !!a[1] }; if (a[2]) o.why = a[2]; return o; },                         // [Satz, 1|0, warum?]
    silben: function (a) { var o = { w: a[0], e: a[1] }; if (a[2]) o.decoy = a[2]; return o; },                     // [Wort mit |, Bild, Blindsilbe?]
    blitz: function (a) { return { w: a[0], no: [a[1], a[2]] }; },                                                  // [Wort, ähnlich, ähnlich]
    puzzle: function (a) { return { s: a.replace(/\//g, ' '), chunks: a.split('/') }; },                            // 'Der Igel/schläft/im Laub.'
    treppe: function (a) { return { steps: a[0], check: { s: a[1], r: !!a[2] } }; },                                // [[Stufen], Prüfsatz, 1|0]
    kompo: function (a) { var o = { parts: a[0].split('+'), w: a[1] }; if (a[2]) o.e = a[2]; if (a[3]) o.decoy = a[3]; return o; }, // ['Teil+teil', Wort mit |, Bild?, [Blindteil]?]
    luecke: function (a) { return { s: a[0], ok: a[1], no: [a[2], a[3]] }; },                                       // [Satz mit _, richtig, falsch, falsch]
    spur: function (a) { return { form: a[0], say: a[1] }; },
    tu: function (a) {                                                                                              // [Satz, [Dinge], tippen] oder [Satz, [Dinge], ziehen, [Ziele], wohin]
      var o = { s: a[0], things: trio(a[1]) };
      if (a.length > 3) { o.targets = trio(a[3]); o.ans = { drag: a[2], to: a[4] }; } else o.ans = { tap: a[2] };
      return o;
    },
    wer: function (a) { return { s: a[0], opts: te(a, 2), ok: a[1] }; },                                            // [Text mit *Fürwort*, Lösung, t, e, t, e …]
    wfrage: function (a) { return { text: a[0], q: a[1], a: [].concat(a[2]) }; },                                   // [Text, Frage, Antwortwort]
    folge: function (a) { return { steps: a }; },                                                                   // [Satz, Satz, Satz …]
    echo: function (a) { return { title: a[0], text: a[1] }; },
    bild: function (a) { return { s: a[0], opts: [a[1], a[2], a[3]], ok: 0 }; },                                    // [Satz, richtig, falsch, falsch]
    raetsel: function (a) { return { lines: a[0], opts: te(a, 1), ok: 0 }; },                                       // [[Zeilen], Lösung, Bild, t, e, t, e]
    vers: function (a) { return { lines: a[0], ok: a[1], no: [a[2], a[3]] }; },                                     // [[Zeilen mit _], Reimwort, falsch, falsch]
    sortier: function (a) {                                                                                         // [[t, e, t, e …], 'Wörter Korb 1', 'Wörter Korb 2' …]
      var words = [];
      a.slice(1).forEach(function (s, c) { sp(s).forEach(function (w) { words.push({ w: w, c: c }); }); });
      return { cats: te(a[0], 0), words: words };
    },
    paare: function (a) { var p = [], i; for (i = 1; i + 1 < a.length; i += 2) p.push([a[i], a[i + 1]]); return { kind: a[0], pairs: p }; }, // [Art, a, b, a, b …]
    brief: function (a) {                                                                                           // [von, Text, Frage, richtig, falsch, falsch, (Frage …)]
      var qs = [], i;
      for (i = 2; i + 3 < a.length; i += 4) qs.push({ q: a[i], opts: [a[i + 1], a[i + 2], a[i + 3]], ok: 0 });
      return { from: a[0], text: a[1], qs: qs };
    },
    schlange: function (a) { return { s: a }; },                                                                    // 'Satz.'
    malen: function (a) { var st = [], i; for (i = 0; i + 2 < a.length; i += 3) st.push({ s: a[i], obj: a[i + 1], color: a[i + 2] }); return { steps: st }; }, // [Satz, Ding, Farbe, …]
    legen: function (a) { var o = { w: a[0] }; if (a[1]) o.e = a[1]; if (a[2]) o.decoy = a[2]; return o; },         // [Wort, Bild, Blindbuchstabe?]
    rezept: function (a) { return { title: a[0], text: a[1], things: trio(a[2]), need: sp(a[3]) }; },               // [Titel, Text, [Dinge], 'ids']
    praep: function (a) { return { s: a[0], obj: { e: a[1], t: a[2] }, ref: { e: a[3], t: a[4] }, ok: a[5], opts: sp(a[6]) }; },
    wortbild: function (a) { var o = { w: a[0], opts: [a[0], a[1], a[2]] }; if (a[3]) o.e = a[3]; return o; },      // [richtig, falsch, falsch, Bild?]
    wortleiter: function (a) { var w = te(a, 0).map(function (x) { return { w: x.t, e: x.e }; }); return { start: w[0], steps: w.slice(1) }; }, // [Wort, Bild, Wort, Bild …]
    weg: function (a) { return { text: a[0], marks: trio(a[1]), order: sp(a[2]) }; },                               // [Text, [Orte], 'ids in Reihenfolge']
    dialog: function (a) { var l = [], i; for (i = 1; i + 1 < a.length; i += 2) l.push({ s: a[i + 1], f: a[i] }); return { figs: te(a[0], 0), lines: l }; }, // [[t, e, t, e], wer, Satz, wer, Satz …]
    fehler: function (a) { var o = { s: a[0], swap: [a[1], a[2]] }; if (a.length > 3) o.no = a.slice(3); return o; }, // [Satz, richtig, Quatschwort, falsch, falsch]
    wortsuche: function (a) { var o = { words: sp(a[0]) }; if (a[1]) o.e = sp(a[1]); if (a[2]) o.size = a[2]; return o; }, // ['WORT WORT', 'Bild Bild', Größe?]
    minibuch: function (a) { return { title: a[0], e: a[1], pages: a[2], q: { q: a[3], opts: a.slice(4), ok: 0 } }; }, // [Titel, Bild, [Seiten], Frage, richtig, falsch, falsch]
    raus: function (a) { var s = star(a[0]); return { words: s.words, odd: s.odd, why: a[1] }; },                   // ['Wörter mit *', Begründung]
    wortfamilie: function (a) {                                                                                     // [Stamm, Bild, 'Familie', 'fremde Wörter']
      var ja = sp(a[2]);
      return { stamm: a[0], e: a[1], words: ja.concat(sp(a[3])), ok: ja.map(function (_, i) { return i; }) };
    }
  };
  var zahl = {};
  function add(ort, form, stufe, liste) {
    C[form] = C[form] || [];
    liste.forEach(function (a) {
      var k = ort + '_' + form + stufe, o = F[form](a);
      zahl[k] = (zahl[k] || 0) + 1;
      o.id = k + (zahl[k] < 10 ? '0' : '') + zahl[k]; o.lvl = stufe; o.place = ort;
      C[form].push(o);
    });
  }
  function woche(n, name, color, w) {
    var id = 'wk_he' + (n < 10 ? '0' : '') + n;
    C.sheets.push({ id: id, name: name, book: 'Herbst', season: 'herbst', week: n, color: color });
    w.thema = name; C.wochen[id] = w;
  }
  // ort(id, [Name, wen, wohin, wem], unlock, Farbe, mix, intro, draußen[4], Hände[3], Bild)
  function ort(id, n, unlock, color, mix, intro, outdoor, hands, bild) {
    C.places.push({ id: id, sheet: id.slice(0, 7), name: n[0], acc: n[1], to: n[2], dat: n[3], unlock: unlock, color: color, mix: mix,
      intro: intro, outdoor: outdoor, hands: hands, bild: bild });
  }
  function kapitel(id, need, title, text) { C.story.push({ id: id, sheet: id.slice(0, 7), title: title, need: need, text: text }); }

  /* ====================================================================
     Woche 12 (17.–23. November): Igel und Wintervorrat
     ==================================================================== */
  woche(12, 'Igel und Wintervorrat', '#a8763e', {
    gruss: 'Die Tiere machen sich bereit für den Winter. Der Igel baut ein Bett aus Laub, und das Eichhörnchen versteckt Nüsse. Hilfst du mit?',
    vorschau: 'Bald baut der Igel sein Winternest, und überall wird Vorrat gesammelt.',
    spruch: ['Der Igel rollt sich kugelrund', 'ins Laub hinein am Waldesgrund.', 'Die Maus trägt Korn, das Eichhorn Nuss,', 'bis dann der Winter kommen muss.'],
    fund: { e: '🌰', t: 'Versteckte Haselnuss' },
    szene: 'Ein heller Spätherbsttag am Waldrand. Vorn schlafen zwei Igel unter einem großen Laubhaufen, ringsum liegen Nüsse und Blätter. Auf einem Baumstumpf sitzt ein Eichhörnchen bei seinem Vorrat aus Nüssen und Zapfen. In einem kleinen Erdhügel hat die Maus ihre Kammer, davor liegen Körner und eine Garbe. Hinten steht eine Hütte mit Fass, Holzstapel und Korb, eine Katze sitzt daneben.'
  });

  ort('wk_he12a', ['Das Igelnest', 'das Igelnest', 'zum Igelnest', 'dem Igelnest'], 0, '#b07a46', { praep: 4, wortsuche: 2 },
    'Unter dem großen Laubhaufen ist es warm und trocken. Hier haben sich die Igel ihr Winternest gebaut. Hier schauen wir genau, wo etwas liegt, und suchen Wörter im Buchstabengitter.',
    ['Such im Garten eine stille Ecke mit Laub. Könnte hier ein Igel wohnen?', 'Heb ein Blatt hoch und schau, wer darunter wohnt.', 'Schieb mit den Füßen Laub zu einem kleinen Haufen zusammen.', 'Lauf ganz leise auf Zehenspitzen, damit kein Igel aufwacht.'],
    ['Roll dich auf dem Teppich ein wie ein Igel und zähl langsam bis zehn.', 'Steck Zahnstocher in einen Apfel, und schon hast du einen kleinen Igel.', 'Mal mit Fingerfarbe einen Igel mit vielen Stacheln.'],
    'Zwei Igel unter einem großen Haufen aus orangem Laub, ringsum Nüsse und Blätter.');
  add('wk_he12a', 'praep', 1, [
    ['Der Igel schläft im Laub.', '🦔', 'Igel', '🍂', 'Laub', 'in', 'in auf neben'],
    ['Die Nuss liegt neben dem Igel.', '🌰', 'Nuss', '🦔', 'Igel', 'neben', 'neben auf unter'],
    ['Das Blatt liegt auf dem Igel.', '🍂', 'Blatt', '🦔', 'Igel', 'auf', 'auf unter neben'],
    ['Der Igel sitzt unter dem Busch.', '🦔', 'Igel', '🌳', 'Busch', 'unter', 'unter auf neben'],
    ['Der Apfel liegt vor dem Igel.', '🍎', 'Apfel', '🦔', 'Igel', 'vor', 'vor auf in']
  ]);
  add('wk_he12a', 'praep', 2, [
    ['Der Igel versteckt sich hinter dem Korb.', '🦔', 'Igel', '🧺', 'Korb', 'hinter', 'hinter vor auf'],
    ['Ein Vogel fliegt über den Igel.', '🐦', 'Vogel', '🦔', 'Igel', 'über', 'über unter hinter'],
    ['Der Igel liegt zwischen den Blättern.', '🦔', 'Igel', '🍂', 'Blatt', 'zwischen', 'zwischen auf vor'],
    ['Der Käfer krabbelt auf dem Pilz.', '🐞', 'Käfer', '🍄', 'Pilz', 'auf', 'auf unter neben'],
    ['Die Maus sitzt neben dem Laubhaufen.', '🐭', 'Maus', '🍂', 'Laubhaufen', 'neben', 'neben in über']
  ]);
  add('wk_he12a', 'praep', 3, [
    ['Der Igel hat Hunger. Er sucht die Schnecke, die unter dem Blatt sitzt.', '🐌', 'Schnecke', '🍂', 'Blatt', 'unter', 'unter auf neben'],
    ['Es wird kalt. Der Igel kriecht tief in den Laubhaufen hinein.', '🦔', 'Igel', '🍂', 'Laubhaufen', 'in', 'in auf hinter'],
    ['Die Katze ist neugierig. Sie sitzt direkt vor dem Igelnest und wartet.', '🐈', 'Katze', '🍂', 'Igelnest', 'vor', 'vor in auf'],
    ['Ein letztes Blatt schwebt vom Baum. Noch hängt es in der Luft über dem schlafenden Igel.', '🍂', 'Blatt', '🦔', 'Igel', 'über', 'über unter neben'],
    ['Zwei Igel schlafen im Laub. Ein Apfel liegt genau zwischen den beiden Igeln.', '🍎', 'Apfel', '🦔', 'Igel', 'zwischen', 'zwischen vor auf']
  ]);
  add('wk_he12a', 'wortsuche', 1, [['IGEL LAUB', '🦔 🍂'], ['NUSS MAUS', '🌰 🐭'], ['BLATT MOOS', '🍃 🌿'], ['WURM KÄFER', '🐛 🐞']]);
  add('wk_he12a', 'wortsuche', 2, [['IGEL LAUB NUSS', '🦔 🍂 🌰'], ['KÄFER WURM MOOS', '🐞 🐛 🌿'], ['APFEL BIRNE NUSS', '🍎 🍐 🌰'], ['WINTER KALT LAUB', '', 6]]);
  add('wk_he12a', 'wortsuche', 3, [['HECKE IGEL NEST VORRAT', '', 6], ['SCHLAF WINTER LAUB HÖHLE', '', 6], ['MÄUSE NÜSSE KÄFER', '', 6], ['KÄLTE DECKE MOOS STILL', '', 6]]);

  ort('wk_he12b', ['Der Eichhörnchen-Vorrat', 'den Eichhörnchen-Vorrat', 'zum Eichhörnchen-Vorrat', 'dem Eichhörnchen-Vorrat'], 1, '#a5643a', { sortier: 3, wfrage: 3 },
    'Auf dem alten Baumstumpf sitzt das Eichhörnchen. Es sammelt Nüsse, Eicheln und Zapfen und versteckt sie an vielen Stellen. Hier sortieren wir Wörter in Körbe und suchen Antworten im Text.',
    ['Such unter einem Baum Nüsse, Eicheln oder Zapfen.', 'Versteck einen Stein im Garten und schau morgen, ob du ihn wiederfindest.', 'Schau hoch in die Bäume. Siehst du ein Eichhörnchen oder einen Kobel?', 'Spring von einem Stein zum nächsten, so flink wie ein Eichhörnchen.'],
    ['Knack mit einem Erwachsenen eine Nuss und schau dir die Schale an.', 'Leg deine Schätze in kleine Häufchen: Nüsse, Zapfen und Eicheln.', 'Halte eine Nuss in beiden Händen und tu so, als ob du knabberst wie ein Eichhörnchen.'],
    'Ein Eichhörnchen auf einem Baumstumpf, um ihn herum Nüsse, Zapfen und ein Schneckenhaus.');
  add('wk_he12b', 'sortier', 1, [
    [['Tier', '🐿️', 'Futter', '🌰'], 'Maus Igel Reh', 'Nuss Korn Apfel'],
    [['hart', '🌰', 'weich', '🧸'], 'Nuss Stein Holz', 'Moos Fell Wolle'],
    [['oben', '☁️', 'unten', '🍂'], 'Ast Nest Mond', 'Wurm Stein Wurzel'],
    [['Obst', '🍎', 'Gemüse', '🥕'], 'Apfel Birne Pflaume', 'Möhre Kohl Rübe']
  ]);
  add('wk_he12b', 'sortier', 2, [
    [['hält Winterschlaf', '😴', 'bleibt wach', '👀'], 'Igel Haselmaus Fledermaus', 'Reh Fuchs Meise'],
    [['Nuss', '🌰', 'Zapfen', '🌲'], 'Haselnuss Walnuss Kokosnuss', 'Fichtenzapfen Kiefernzapfen Tannenzapfen'],
    [['wohnt im Baum', '🌳', 'wohnt in der Erde', '🕳️'], 'Eichhörnchen Specht Eule', 'Maulwurf Regenwurm Feldmaus'],
    [['Vorrat', '🧺', 'Werkzeug', '🔨'], 'Nüsse Äpfel Kartoffeln', 'Hammer Säge Schaufel'],
    [['Laubbaum', '🍂', 'Nadelbaum', '🌲'], 'Eiche Buche Linde', 'Tanne Fichte Kiefer']
  ]);
  add('wk_he12b', 'sortier', 3, [
    [['Herbst', '🍂', 'Winter', '❄️', 'Frühling', '🌷'], 'Kastanie Drachen Erntedank', 'Schlitten Schneemann Eiszapfen', 'Krokus Osterei Kirschblüte'],
    [['Säugetier', '🐿️', 'Vogel', '🐦', 'Insekt', '🐞'], 'Igel Dachs Eichhörnchen', 'Meise Specht Amsel', 'Käfer Ameise Biene'],
    [['aus Holz', '🌳', 'aus Wolle', '🧶', 'aus Ton', '🏺'], 'Holzscheit Kochlöffel Bauklotz', 'Socke Mütze Schal', 'Krug Vase Tonschale'],
    [['im Keller', '🧺', 'im Kobel', '🐿️', 'im Holzschuppen', '🏠'], 'Kartoffeln Möhren Apfelmus', 'Haselnüsse Bucheckern', 'Holzscheite Reisig'],
    [['frisst Nüsse', '🌰', 'frisst Würmer', '🐛', 'frisst Gras', '🌿'], 'Eichhörnchen Haselmaus', 'Amsel Igel Maulwurf', 'Kuh Schaf Reh']
  ]);
  add('wk_he12b', 'wfrage', 1, [
    ['Das Eichhörnchen hat eine Nuss. Es versteckt sie im Moos.', 'Wo versteckt es die Nuss?', 'Moos'],
    ['Der Zapfen ist braun. Er liegt am Stumpf.', 'Wo liegt der Zapfen?', 'Stumpf'],
    ['Das Eichhörnchen ist rot. Sein Schwanz ist buschig.', 'Welche Farbe hat das Eichhörnchen?', 'rot'],
    ['Im Baum ist ein Kobel. Da schläft das Eichhörnchen.', 'Wo schläft das Eichhörnchen?', 'Kobel'],
    ['Die Nuss ist hart. Das Eichhörnchen knackt sie.', 'Was macht das Eichhörnchen mit der Nuss?', 'knackt']
  ]);
  add('wk_he12b', 'wfrage', 2, [
    ['Das Eichhörnchen vergräbt viele Nüsse im Boden. Später findet es nicht alle wieder. Daraus wachsen im Frühling kleine Bäume.', 'Was wächst im Frühling daraus?', 'Bäume'],
    ['Mit seinem buschigen Schwanz hält das Eichhörnchen das Gleichgewicht. Im Winter deckt es sich damit zu.', 'Womit deckt es sich zu?', 'Schwanz'],
    ['Das Eichhörnchen hält keinen Winterschlaf. An warmen Wintertagen kommt es heraus und sucht seine Vorräte.', 'Was sucht es an warmen Tagen?', 'Vorräte'],
    ['Auf dem Baumstumpf liegen abgenagte Zapfen. Hier hat das Eichhörnchen gefrühstückt. Es mag die Samen in den Zapfen besonders gern.', 'Was mag es besonders gern?', 'Samen'],
    ['Im Kobel liegt ein kleines Eichhörnchen. Es hat sich in seinen Schwanz gewickelt und schläft. Draußen fällt der erste Frost.', 'Was fällt draußen?', 'Frost']
  ]);
  add('wk_he12b', 'wfrage', 3, [
    ['Im Herbst hat das Eichhörnchen viel zu tun. Es sammelt Haselnüsse, Bucheckern und Eicheln. Jede Nuss trägt es einzeln im Maul zu einem Versteck. Manchmal legt es mehr als tausend Verstecke an.', 'Womit trägt es die Nüsse?', 'Maul'],
    ['Das Eichhörnchen findet seine Verstecke vor allem mit der Nase. Selbst unter dem Schnee riecht es, wo eine Nuss liegt. Dann gräbt es mit den Vorderpfoten ein Loch.', 'Womit findet es die Verstecke?', 'Nase'],
    ['Der Kobel des Eichhörnchens hat zwei Eingänge. Wenn ein Marder kommt, kann es durch den zweiten Ausgang fliehen. Innen ist der Kobel mit Moos und weichem Gras gepolstert.', 'Wie viele Eingänge hat der Kobel?', 'zwei'],
    ['Am Waldrand steht ein alter Baumstumpf. Das Eichhörnchen benutzt ihn als Tisch. Dort sitzt es aufrecht, hält eine Nuss in den Pfoten und dreht sie, bis die Schale bricht.', 'Was benutzt das Eichhörnchen als Tisch?', 'Baumstumpf'],
    ['Nicht nur das Eichhörnchen sammelt Vorräte. Der Eichelhäher versteckt im Herbst Eicheln im Waldboden. Er merkt sich die Stellen erstaunlich gut. Aus vergessenen Verstecken wachsen junge Eichen.', 'Was versteckt der Eichelhäher?', 'Eicheln']
  ]);

  ort('wk_he12c', ['Die Mäusekammer', 'die Mäusekammer', 'zur Mäusekammer', 'der Mäusekammer'], 3, '#8a7a68', { wortleiter: 3, blitz: 4 },
    'Im kleinen Erdhügel hat die Feldmaus ihre Kammer. Dort liegen Körner aus der Garbe, gut versteckt für den Winter. Hier klettern wir auf der Wortleiter und schauen blitzschnell ganz genau hin.',
    ['Such am Feldrand oder im Garten ein kleines Loch in der Erde. Wer könnte da wohnen?', 'Sammle ein paar Samen oder Körner und leg sie in eine kleine Schachtel.', 'Husch wie eine Maus mit kleinen, leisen Schritten von Busch zu Busch.', 'Riech an Erde, an Stroh und an Laub. Was riecht am stärksten?'],
    ['Bau aus einem Schuhkarton eine Mäusekammer mit einer kleinen Tür.', 'Sortiere Bohnen, Linsen oder Körner in kleine Häufchen.', 'Bind ein paar Halme mit einem Faden zu einer kleinen Garbe.'],
    'Ein runder Erdhügel mit einem Mauseloch, davor zwei Mäuse, ein paar Körner und eine kleine Garbe.');
  add('wk_he12c', 'wortleiter', 1, [
    ['Tee', '🍵', 'See', '🏞️', 'Fee', '🧚'],
    ['Koch', '👨‍🍳', 'Loch', '🕳️'],
    ['Feld', '🌾', 'Geld', '💰'],
    ['Glas', '🥛', 'Gras', '🌿'],
    ['Nuss', '🌰', 'Kuss', '💋']
  ]);
  add('wk_he12c', 'wortleiter', 2, [
    ['Hahn', '🐓', 'Huhn', '🐔'],
    ['Rock', '👗', 'Bock', '🐐'],
    ['Zelt', '⛺', 'Welt', '🌍'],
    ['Hase', '🐇', 'Hose', '👖', 'Rose', '🌹'],
    ['Topf', '🍲', 'Kopf', '🧑', 'Zopf', '👧']
  ]);
  add('wk_he12c', 'wortleiter', 3, [
    ['Garbe', '🌾', 'Farbe', '🎨'],
    ['Halme', '🌾', 'Palme', '🌴'],
    ['Keller', '🏚️', 'Teller', '🍽️'],
    ['Schaf', '🐑', 'Schal', '🧣'],
    ['Nüsse', '🌰', 'Küsse', '💋']
  ]);
  add('wk_he12c', 'blitz', 1, [['Maus', 'Haus', 'Mais'], ['Korn', 'Horn', 'Kern'], ['Loch', 'Koch', 'Lachs'], ['Erde', 'Ente', 'Herde'], ['Feld', 'Geld', 'Fell'], ['Nuss', 'Nase', 'Kuss']]);
  add('wk_he12c', 'blitz', 2, [['Garbe', 'Farbe', 'Gabel'], ['Kammer', 'Hammer', 'Kummer'], ['Vorrat', 'Vorhang', 'Verrat'], ['Körner', 'Hörner', 'Kerne'], ['Mäuse', 'Häuser', 'Meise'], ['Halme', 'Palme', 'Helme']]);
  add('wk_he12c', 'blitz', 3, [['Feldmaus', 'Feldhaus', 'Fledermaus'], ['Wintervorrat', 'Wintervorhang', 'Wintervogel'], ['Mauseloch', 'Mausefalle', 'Rauchloch'], ['Getreide', 'Gelände', 'Getränke'], ['Weizenkorn', 'Weizenkorb', 'Weidenkorn'], ['Erdhügel', 'Erdhöhle', 'Erdkugel']]);

  ort('wk_he12d', ['Der Holzstapel', 'den Holzstapel', 'zum Holzstapel', 'dem Holzstapel'], 5, '#7a5a3e', { treppe: 3, luecke: 3 },
    'Neben der Hütte ist das Brennholz hoch aufgestapelt. Daneben stehen ein Fass und ein Korb, und die Katze wärmt sich in der letzten Sonne. Hier steigen wir Satztreppen hinauf und füllen Lücken in Sätzen.',
    ['Such draußen einen Holzstapel oder ein paar Äste. Wie riecht das Holz?', 'Trag ein Stück Holz oder einen dicken Ast ein Stück weit.', 'Schau, wo sich draußen Tiere vor der Kälte verstecken könnten.', 'Klopf mit einem Stock auf Holz. Klingt es hohl oder voll?'],
    ['Bau aus Bauklötzen einen Holzstapel, ordentlich Reihe um Reihe.', 'Leg kleine Stöckchen kreuz und quer zu einem Nest.', 'Streichle eine Katze oder ein weiches Kissen und spür, wie warm es ist.'],
    'Eine kleine Hütte mit Fass, daneben ein hoher Holzstapel, ein Korb mit Äpfeln und eine Katze.');
  add('wk_he12d', 'treppe', 1, [
    [['Das Holz.', 'Das Holz ist trocken.', 'Das trockene Holz liegt hoch.'], 'Das Holz ist nass.', 0],
    [['Die Katze.', 'Die Katze ist grau.', 'Die graue Katze schläft.'], 'Die Katze schläft.', 1],
    [['Der Korb.', 'Der Korb ist voll.', 'Der volle Korb steht da.'], 'Der Korb ist leer.', 0],
    [['Das Fass.', 'Das Fass ist rund.', 'Das runde Fass ist alt.'], 'Das Fass ist rund.', 1],
    [['Der Igel.', 'Der Igel schläft.', 'Der Igel schläft im Holz.'], 'Der Igel ist wach.', 0]
  ]);
  add('wk_he12d', 'treppe', 2, [
    [['Der Holzstapel.', 'Der Holzstapel ist hoch.', 'Der Holzstapel an der Hütte ist hoch.', 'Der hohe Holzstapel reicht bis zum Dach.'], 'Der Holzstapel ist ganz klein.', 0],
    [['Die Katze.', 'Die Katze liegt in der Sonne.', 'Die graue Katze liegt in der Sonne.', 'Die graue Katze liegt auf dem warmen Fass.'], 'Die Katze liegt auf dem Fass.', 1],
    [['Der Großvater hackt.', 'Der Großvater hackt Holz.', 'Der Großvater hackt Holz für den Winter.', 'Der Großvater hackt Holz für den Ofen im Winter.'], 'Das Holz ist für den Ofen.', 1],
    [['Im Korb.', 'Im Korb liegen Äpfel.', 'Im Korb liegen rote Äpfel.', 'Im Korb neben der Hütte liegen rote Äpfel.'], 'Der Korb steht im Wasser.', 0]
  ]);
  add('wk_he12d', 'treppe', 3, [
    [['Unter dem Holz.', 'Unter dem Holz ist es trocken.', 'Unter dem Holzstapel ist es trocken und still.', 'Unter dem Holzstapel schläft der Igel, bis die Frühlingssonne ihn weckt.'], 'Der Igel schläft bis zum Frühling.', 1],
    [['Das Feuer.', 'Das Feuer im Ofen knistert.', 'Das Feuer im Ofen knistert und wärmt die Stube.', 'Das Holz vom Stapel brennt im Ofen und wärmt die ganze Stube.'], 'Im Ofen brennt Wasser.', 0],
    [['Die Bäuerin.', 'Die Bäuerin trägt Holz.', 'Die Bäuerin trägt einen Korb voller Holz.', 'Die Bäuerin trägt einen schweren Korb voller Holz in die Hütte.'], 'Der Korb ist leicht und leer.', 0],
    [['Das Fass.', 'Das Fass ist aus Eichenholz.', 'Im Fass aus Eichenholz ist Regenwasser.', 'Im alten Fass aus Eichenholz sammelt sich das Regenwasser vom Dach.'], 'Das Wasser kommt vom Dach.', 1]
  ]);
  add('wk_he12d', 'luecke', 1, [
    ['Das Holz ist _.', 'trocken', 'Socken', 'Brocken'],
    ['Die Katze ist _.', 'grau', 'Frau', 'Bau'],
    ['Im Fass ist _.', 'Wasser', 'Messer', 'Kissen'],
    ['Der Igel schläft im _.', 'Laub', 'Saft', 'Lob'],
    ['Opa hackt _.', 'Holz', 'Hals', 'Salz'],
    ['Die Hütte hat ein _.', 'Dach', 'Bach', 'Krach']
  ]);
  add('wk_he12d', 'luecke', 2, [
    ['Das Brennholz liegt neben der _.', 'Hütte', 'Hüte', 'Mitte'],
    ['Die Katze wärmt sich in der _.', 'Sonne', 'Sahne', 'Sohle'],
    ['Unter dem Holzstapel schläft der _.', 'Igel', 'Iglu', 'Spiegel'],
    ['Im Winter brennt das Holz im _.', 'Ofen', 'Hafen', 'offen'],
    ['Die Äpfel im Korb duften _.', 'süß', 'Fuß', 'Gruß'],
    ['Aus dem Fass tropft _.', 'Regenwasser', 'Regenbogen', 'Regenwurm']
  ]);
  add('wk_he12d', 'luecke', 3, [
    ['Der Großvater spaltet die Holzklötze mit einem scharfen _.', 'Beil', 'Seil', 'Teil'],
    ['Zwischen den Scheiten bleibt Platz, damit der Wind das Holz _ kann.', 'trocknen', 'trinken', 'tragen'],
    ['Die Katze lauert vor dem Holzstapel, doch der Igel rollt sich zu einer stacheligen _ zusammen.', 'Kugel', 'Kegel', 'Gurke'],
    ['Hinter der Hütte steht ein großes _, in dem die Bäuerin Regenwasser sammelt.', 'Fass', 'Fest', 'Gras'],
    ['Wenn es draußen stürmt, ist es in der Hütte am warmen Ofen besonders _.', 'gemütlich', 'gefährlich', 'gemein']
  ]);

  kapitel('wk_he12k1', 0, 'Wer wohnt im Laubhaufen?', 'Neben dem Holzstapel liegt ein großer Laubhaufen. Die Bäuerin hat ihn mit Absicht nicht weggefegt. „Der ist für den Igel“, sagt sie. {name} legt sich auf den Bauch und schaut ganz vorsichtig hinein. Da schnauft es leise. Zwischen den Blättern sieht {name} eine spitze Nase und viele Stacheln. Es ist der kleine Igel vom Apfelbaum, und er ist richtig rund geworden. Daneben schläft sogar ein zweiter Igel. „Schlaft gut bis zum Frühling“, flüstert {name} und legt noch eine Handvoll Laub obendrauf.');
  kapitel('wk_he12k2', 4, 'Vorrat für alle', 'Am Nachmittag helfen alle beim Holz. Der Großvater hackt, und {name} trägt die Scheite zum Stapel neben der Hütte. Die Katze sitzt auf dem Fass und schaut zu. Auf dem Baumstumpf vergräbt das Eichhörnchen eine Nuss nach der anderen. Am Feldrand huscht eine Maus mit einem Korn im Maul in ihr Loch. „Jeder macht sich bereit für den Winter“, sagt die Bäuerin und trägt Äpfel und Kartoffeln in den Keller. {name} steckt eine Haselnuss in die Tasche, für einen ganz kalten Tag.');
})(window.L = window.L || {});
