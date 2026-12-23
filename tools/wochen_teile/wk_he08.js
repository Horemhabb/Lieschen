/* Lieschen – Herbstwoche 8: Kastanien und Eicheln – Basteln mit Herbstschätzen (wk_he08). Kurzschrift wie in herbst_00_basis.js. */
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
     Woche 8 (20.–26. Oktober): Kastanien und Eicheln – Basteln mit Herbstschätzen
     ==================================================================== */
  woche(8, 'Kastanien und Eicheln', '#8a5a3a', {
    gruss: 'Unter dem Kastanienbaum liegen glänzende Kastanien im Laub. Heute sammeln wir Herbstschätze und basteln daraus kleine Figuren.',
    vorschau: 'Bald fallen die Kastanien. Dann sammeln wir Herbstschätze und basteln kleine Männchen.',
    spruch: ['Die Kastanie, braun und rund,', 'fällt aus der Schale auf den Grund.', 'Die Eichel trägt ein Hütchen fein,', 'wir sammeln sie ins Körbchen ein.'],
    fund: { e: '🌰', t: 'Glänzende Kastanie' },
    szene: 'Ein heller Herbsthain mit großen Kastanien- und Eichenbäumen. Vorn rechts der Kastanienbaum mit einem Kind, einem Korb und Kastanien im Gras, links der Basteltisch mit drei Kastanienmännchen, zwei Kindern und einem Korb voller Schätze, in der Mitte die Eichhörnchen-Eiche mit Eicheln und einem Eichhörnchen im Laub, hinten die Schatzkiste: drei Körbe voller Nüsse, eine Maus und ein Zapfen.'
  });
  ort('wk_he08a', ['Der Kastanienbaum', 'den Kastanienbaum', 'zum Kastanienbaum', 'dem Kastanienbaum'], 0, '#8a5a3a', { legen: 3, fehler: 3 },
    'Plopp! Wieder fällt eine stachlige Schale ins Gras und springt auf. Darin glänzt eine Kastanie, braun wie poliertes Holz. Wir legen Wörter aus Buchstaben und suchen das Quatschwort im Satz.',
    ['Such unter einem Baum eine Kastanie oder eine Eichel.', 'Halte eine Kastanie in der Hand. Ist sie glatt oder rau?', 'Schau hinauf in einen Baum. Hängen noch Früchte daran?', 'Stell dich unter einen Baum und horch, ob etwas herunterfällt.'],
    ['Reib eine Kastanie an deiner Jacke, bis sie glänzt.', 'Leg aus Kastanien den ersten Buchstaben deines Namens.', 'Zähl zehn Kastanien in einen Korb und wieder hinaus.'],
    'Ein großer Kastanienbaum mit braunen Früchten, darunter ein Kind mit einem Korb, im Gras liegen Kastanien und bunte Blätter.');
  add('wk_he08a', 'legen', 1, [['Ast', '🌿'], ['Nuss', '🌰'], ['Laub', '🍂'], ['Maus', '🐭'], ['Hut', '🎩']]);
  add('wk_he08a', 'legen', 2, [['Eichel', '🌰'], ['Zapfen', '🌲'], ['Igel', '🦔'], ['Nüsse', '🌰'], ['Kette', '📿']]);
  add('wk_he08a', 'legen', 3, [['Kas|ta|nie', '🌰', 'd'], ['Ha|sel|nuss', '🌰', 'ß'], ['Eich|hörn|chen', '🐿️', 'a'], ['Herbst|laub', '🍂', 'p'], ['Ei|chel|hut', '🎩', 'f']]);
  add('wk_he08a', 'fehler', 1, [
    ['Die Kastanie ist braun.', 'braun', 'blau', 'lila', 'weiß'],
    ['Im Korb liegt eine Nuss.', 'Nuss', 'Kuh', 'Bank', 'Wolke'],
    ['Der Igel hat Stacheln.', 'Stacheln', 'Stiefel', 'Flügel', 'Räder'],
    ['Das Blatt fällt vom Baum.', 'Blatt', 'Bett', 'Haus', 'Pferd'],
    ['Die Maus frisst eine Eichel.', 'Maus', 'Mauer', 'Tür', 'Bank'],
    ['Opa sammelt Kastanien.', 'Kastanien', 'Wolken', 'Brücken', 'Wellen']
  ]);
  add('wk_he08a', 'fehler', 2, [
    ['Die Kastanie fällt mit einem Plopp ins Gras.', 'Gras', 'Glas', 'Buch', 'Ohr'],
    ['Die grüne Schale hat viele Stacheln.', 'Schale', 'Schule', 'Wolke', 'Pfütze'],
    ['Das Eichhörnchen vergräbt eine Eichel.', 'vergräbt', 'verkauft', 'kocht', 'malt'],
    ['Unter dem Baum liegt buntes Laub.', 'Laub', 'Lamm', 'Licht', 'Lied'],
    ['Wir reiben die Kastanie, bis sie glänzt.', 'reiben', 'reisen', 'regnen', 'rennen'],
    ['Die Eichel trägt ein kleines Hütchen.', 'Hütchen', 'Hühnchen', 'Höschen', 'Brötchen']
  ]);
  add('wk_he08a', 'fehler', 3, [
    ['Aus der aufgeplatzten Schale rollt eine glänzende Kastanie heraus.', 'rollt', 'redet', 'reitet', 'rennt'],
    ['Im Herbst färben sich die Blätter des Kastanienbaums gelb und braun.', 'Blätter', 'Bretter', 'Brillen', 'Betten'],
    ['Rehe und Wildschweine fressen im Winter gern Kastanien und Eicheln.', 'fressen', 'fragen', 'fliegen', 'falten'],
    ['Mit einem Handbohrer macht Papa ein kleines Loch in die Kastanie.', 'Loch', 'Lob', 'Licht', 'Lied'],
    ['Der Wind schüttelt die Zweige, und viele Kastanien prasseln auf den Weg.', 'prasseln', 'plaudern', 'putzen', 'packen'],
    ['Die Kinder fädeln die Kastanien zu einer langen Kette auf.', 'Kette', 'Kiste', 'Katze', 'Kelle']
  ]);

  ort('wk_he08b', ['Der Basteltisch', 'den Basteltisch', 'zum Basteltisch', 'dem Basteltisch'], 1, '#b08a4a', { rezept: 3, treppe: 3 },
    'Auf dem Basteltisch stehen schon drei Kastanienmännchen in einer Reihe. Daneben liegen Eicheln, Zahnstocher und ein Handbohrer. Wir lesen, was man zum Basteln braucht, und steigen Satztreppen hinauf.',
    ['Sammle Dinge zum Basteln: Kastanien, Eicheln, Zapfen und kleine Stöckchen.', 'Such eine Eichel, die noch ihr Hütchen trägt.', 'Such einen besonders schönen Zapfen.', 'Halte Ausschau nach einer Feder oder einem bunten Blatt.'],
    ['Bau mit einem Erwachsenen ein Kastanienmännchen mit Zahnstochern.', 'Mal einer Eichel mit einem Stift ein kleines Gesicht.', 'Leg aus Kastanien und Blättern ein Tier auf den Tisch.'],
    'Ein Holztisch mit drei Kastanienmännchen, daneben zwei Kinder und ein Korb voller Kastanien und Eicheln.');
  add('wk_he08b', 'rezept', 1, [
    ['Ein Kastanienmann', 'Wir brauchen Kastanien und Stäbchen.', ['kastanie 🌰 Kastanien', 'stab 🥢 Stäbchen', 'apfel 🍎 Apfel', 'loeffel 🥄 Löffel'], 'kastanie stab'],
    ['Eine Kette', 'Wir brauchen Kastanien und eine Schnur.', ['kastanie 🌰 Kastanien', 'schnur 🧵 Schnur', 'tasse ☕ Tasse', 'ball ⚽ Ball'], 'kastanie schnur'],
    ['Ein Blätterbild', 'Wir brauchen Blätter und Papier.', ['blatt 🍂 Blätter', 'papier 📄 Papier', 'hammer 🔨 Hammer', 'brot 🍞 Brot'], 'blatt papier'],
    ['Ein Gesicht', 'Wir brauchen eine Eichel und einen Stift.', ['eichel 🌰 Eichel', 'stift ✏️ Stift', 'hut 🎩 Hut', 'schuh 👞 Schuh'], 'eichel stift'],
    ['Ein Nussboot', 'Wir brauchen eine Nussschale und ein Blatt.', ['nuss 🌰 Nussschale', 'blatt 🍃 Blatt', 'tasse ☕ Tasse', 'hammer 🔨 Hammer'], 'nuss blatt']
  ]);
  add('wk_he08b', 'rezept', 2, [
    ['Kastanienmännchen', 'Wir brauchen Kastanien, Zahnstocher und einen Handbohrer.', ['kastanie 🌰 Kastanien', 'stab 🥢 Zahnstocher', 'bohrer 🔩 Handbohrer', 'schere ✂️ Schere', 'pinsel 🖌️ Pinsel'], 'kastanie stab bohrer'],
    ['Eine Eichelfamilie', 'Für die Eichelfamilie nehmen wir Eicheln, Farbe und einen feinen Pinsel.', ['eichel 🌰 Eicheln', 'farbe 🎨 Farbe', 'pinsel 🖌️ Pinsel', 'schnur 🧵 Schnur', 'loeffel 🥄 Löffel'], 'eichel farbe pinsel'],
    ['Ein Zapfenigel', 'Wir stecken Blätter in einen Zapfen. Für die Nase nehmen wir eine Beere.', ['zapfen 🌲 Zapfen', 'blatt 🍂 Blätter', 'beere 🍒 Beere', 'apfel 🍎 Apfel', 'stift ✏️ Stift'], 'zapfen blatt beere'],
    ['Ein Herbstkranz', 'Wir binden Zweige, Blätter und rote Beeren zu einem Kranz.', ['zweig 🌿 Zweige', 'blatt 🍂 Blätter', 'beere 🍒 Beeren', 'kastanie 🌰 Kastanien', 'pinsel 🖌️ Pinsel'], 'zweig blatt beere'],
    ['Die Schatzkiste', 'In die Kiste kommen Zapfen, bunte Blätter und Schneckenhäuser.', ['zapfen 🌲 Zapfen', 'blatt 🍁 Blätter', 'schnecke 🐌 Schneckenhäuser', 'apfel 🍎 Apfel', 'brot 🍞 Brot'], 'zapfen blatt schnecke']
  ]);
  add('wk_he08b', 'rezept', 3, [
    ['Ein Kastanienpferd', 'Für das Pferd brauchen wir eine große und eine kleine Kastanie. Dazu kommen vier Zahnstocher als Beine. Mit dem Handbohrer machen wir die Löcher vor. Farbe brauchen wir nicht.', ['kastanie 🌰 Kastanien', 'stab 🥢 Zahnstocher', 'bohrer 🔩 Handbohrer', 'farbe 🎨 Farbe', 'schnur 🧵 Schnur'], 'kastanie stab bohrer'],
    ['Die Kastanienkette', 'Erst machen wir mit dem Handbohrer ein Loch in jede Kastanie. Dann fädeln wir die Kastanien mit einer dicken Nadel auf eine Schnur. Pinsel und Farbe bleiben im Schrank.', ['bohrer 🔩 Handbohrer', 'kastanie 🌰 Kastanien', 'nadel 🧷 Nadel', 'schnur 🧵 Schnur', 'pinsel 🖌️ Pinsel'], 'bohrer kastanie nadel schnur'],
    ['Ein Herbstbild', 'Wir kleben bunte Blätter auf ein Blatt Papier. Dafür brauchen wir Kleister. Die Kastanien bleiben heute im Korb.', ['blatt 🍁 Blätter', 'papier 📄 Papier', 'kleister 🥣 Kleister', 'kastanie 🌰 Kastanien', 'stab 🥢 Zahnstocher'], 'blatt papier kleister'],
    ['Eichelmännchen', 'Die Eicheln bekommen Gesichter. Wir malen mit einem feinen Stift Augen und einen Mund. Ihre Hütchen kleben wir mit etwas Leim wieder fest.', ['eichel 🌰 Eicheln', 'stift ✏️ Stift', 'leim 🥣 Leim', 'schere ✂️ Schere', 'bohrer 🔩 Handbohrer'], 'eichel stift leim'],
    ['Für die Vögel', 'Aus Zapfen machen wir Futter für die Vögel. Wir brauchen Zapfen, eine Schnur und Körner. Die Körner drücken wir zwischen die Schuppen.', ['zapfen 🌲 Zapfen', 'schnur 🧵 Schnur', 'korn 🌾 Körner', 'farbe 🎨 Farbe', 'tasse ☕ Tasse'], 'zapfen schnur korn']
  ]);
  add('wk_he08b', 'treppe', 1, [
    [['Die Kastanie.', 'Die Kastanie ist braun.', 'Die braune Kastanie glänzt.'], 'Die Kastanie ist braun.', 1],
    [['Der Mann.', 'Der Mann ist klein.', 'Der kleine Mann ist aus Kastanien.'], 'Der Mann ist groß.', 0],
    [['Die Eichel.', 'Die Eichel hat einen Hut.', 'Die Eichel hat einen kleinen Hut.'], 'Die Eichel hat einen Hut.', 1],
    [['Der Tisch.', 'Der Tisch ist voll.', 'Auf dem vollen Tisch liegen Kastanien.'], 'Der Tisch ist leer.', 0],
    [['Das Blatt.', 'Das Blatt ist rot.', 'Das rote Blatt ist groß.'], 'Das Blatt ist rot.', 1]
  ]);
  add('wk_he08b', 'treppe', 2, [
    [['Wir bohren ein Loch.', 'Wir bohren ein Loch in die Kastanie.', 'Wir bohren vorsichtig ein kleines Loch in die Kastanie.'], 'Wir bohren ein Loch in die Eichel.', 0],
    [['Das Männchen steht.', 'Das Männchen steht auf dem Tisch.', 'Das kleine Kastanienmännchen steht auf dem Basteltisch.'], 'Das Männchen steht auf dem Tisch.', 1],
    [['Die Kinder basteln.', 'Die Kinder basteln mit Kastanien.', 'Die Kinder basteln am Nachmittag mit Kastanien und Eicheln.'], 'Die Kinder basteln am Morgen.', 0],
    [['Das Pferd hat Beine.', 'Das Pferd hat vier Beine.', 'Das Kastanienpferd hat vier Beine aus Zahnstochern.'], 'Die Beine sind aus Zahnstochern.', 1],
    [['Die Kette ist lang.', 'Die Kette ist lang und braun.', 'Die Kastanienkette ist lang, braun und ein bisschen schwer.'], 'Die Kette ist leicht wie eine Feder.', 0]
  ]);
  add('wk_he08b', 'treppe', 3, [
    [['Die Kastanien trocknen.', 'Nach ein paar Tagen trocknen die Kastanien.', 'Nach ein paar Tagen trocknen die Kastanien und werden runzelig.'], 'Getrocknete Kastanien werden glatter.', 0],
    [['Die Männchen stehen am Fenster.', 'Die Männchen stehen in einer Reihe am Fenster.', 'Die Kastanienmännchen stehen in einer Reihe am Fenster und schauen hinaus.'], 'Die Männchen stehen am Fenster.', 1],
    [['Das Eichhörnchen schaut zu.', 'Draußen schaut ein Eichhörnchen durch das Fenster.', 'Draußen schaut ein Eichhörnchen neugierig durch das Fenster auf die vielen Kastanien.'], 'Das Eichhörnchen sitzt im Haus.', 0],
    [['Wir bauen eine Familie.', 'Wir bauen eine ganze Familie aus Kastanien.', 'Wir bauen eine ganze Familie aus Kastanien, mit Eichelhütchen als Mützen.'], 'Die Mützen sind aus Eichelhütchen.', 1],
    [['Der Handbohrer ist spitz.', 'Der Handbohrer ist spitz, darum hilft ein Erwachsener.', 'Der Handbohrer ist spitz, darum hilft ein Erwachsener beim Bohren der Löcher.'], 'Beim Bohren hilft ein Erwachsener.', 1]
  ]);

  ort('wk_he08c', ['Die Eichhörnchen-Eiche', 'die Eichhörnchen-Eiche', 'zur Eichhörnchen-Eiche', 'der Eichhörnchen-Eiche'], 3, '#9a6a3c', { wortfamilie: 3, wer: 3 },
    'Hoch in der alten Eiche wohnt ein Eichhörnchen. Flink springt es von Ast zu Ast und versteckt Eicheln für den Winter. Wir sammeln Wörter aus einer Familie und finden heraus, wer mit er, sie oder es gemeint ist.',
    ['Such eine Eiche. Woran erkennst du ihre Blätter?', 'Halte Ausschau nach einem Eichhörnchen. Wohin springt es?', 'Versteck eine Eichel und such sie morgen wieder.', 'Schau, ob du am Boden angeknabberte Zapfen oder Nussschalen findest.'],
    ['Leg ein Eichenblatt unter Papier und reib mit einem Wachsmalstift darüber.', 'Spring wie ein Eichhörnchen von einem Bein auf das andere.', 'Vergrab eine Nuss in einem Blumentopf.'],
    'Eine große Eiche mit vielen Eicheln, ein rotbraunes Eichhörnchen sitzt am Stamm, ein zweites im Laub, daneben ein Laubhaufen mit Nüssen.');
  add('wk_he08c', 'wortfamilie', 1, [
    ['eich', '🌳', 'Eiche Eichel', 'Eimer'],
    ['nuss', '🌰', 'Nuss Nüsse', 'Nase'],
    ['spring', '🐿️', 'springen springt', 'Ring'],
    ['blatt', '🍂', 'Blatt Blätter', 'Brett'],
    ['ast', '🌿', 'Ast Äste', 'Asche']
  ]);
  add('wk_he08c', 'wortfamilie', 2, [
    ['eich', '🌳', 'Eiche Eichel Eichhörnchen', 'Eimer'],
    ['grab', '🕳️', 'graben vergraben ausgraben', 'Krabbe Garbe'],
    ['samm', '🧺', 'sammeln Sammlung Sammelkorb', 'Semmel Samen'],
    ['kletter', '🧗', 'klettern Kletterbaum Kletterseil', 'Kette Klee'],
    ['nuss', '🌰', 'Nuss Nüsse Haselnuss', 'Nase Nest']
  ]);
  add('wk_he08c', 'wortfamilie', 3, [
    ['eich', '🌳', 'Eiche Eichel Eichhörnchen Eichenblatt', 'Eimer Teich'],
    ['grab', '🕳️', 'graben vergraben ausgraben umgraben', 'Krabbe Garbe'],
    ['spring', '🐿️', 'springen Springmaus Springseil herumspringen', 'Ring Spinne'],
    ['winter', '❄️', 'Winter winterlich Wintervorrat Winterschlaf', 'Wind Windel'],
    ['schlaf', '💤', 'schlafen Schlaf Winterschlaf schläfrig', 'Schlauch Schaf']
  ]);
  add('wk_he08c', 'wer', 1, [
    ['Das Eichhörnchen hat eine Nuss. *Sie* ist rund.', 1, 'Eichhörnchen', '🐿️', 'Nuss', '🌰'],
    ['Die Eiche hat einen Ast. *Er* ist dick.', 1, 'Eiche', '🌳', 'Ast', '🌿'],
    ['Der Junge sieht das Eichhörnchen. *Es* springt.', 1, 'Junge', '👦', 'Eichhörnchen', '🐿️'],
    ['Die Maus hat ein Blatt. *Es* ist rot.', 1, 'Maus', '🐭', 'Blatt', '🍁'],
    ['Der Igel sucht das Laub. *Es* ist warm.', 1, 'Igel', '🦔', 'Laub', '🍂']
  ]);
  add('wk_he08c', 'wer', 2, [
    ['Das Eichhörnchen springt auf den Ast. Dort knabbert *es* an einer Eichel.', 0, 'Eichhörnchen', '🐿️', 'Ast', '🌿'],
    ['Die Eichel fällt vom Baum. *Sie* rollt unter ein Blatt.', 0, 'Eichel', '🌰', 'Baum', '🌳'],
    ['Oma zeigt dem Kind die Eiche. *Es* staunt, wie groß sie ist.', 1, 'Oma', '👵', 'Kind', '🧒'],
    ['Der Wind schüttelt die Zweige. *Er* ist heute kalt.', 0, 'Wind', '🌬️', 'Zweige', '🌿'],
    ['Der Eichelhäher ruft laut. *Er* hat das Eichhörnchen gesehen.', 0, 'Eichelhäher', '🐦', 'Eichhörnchen', '🐿️']
  ]);
  add('wk_he08c', 'wer', 3, [
    ['Das Eichhörnchen vergräbt eine Haselnuss. Im Winter wird *es* sie suchen.', 0, 'Eichhörnchen', '🐿️', 'Haselnuss', '🌰', 'Winter', '❄️'],
    ['Das Eichhörnchen vergräbt eine Haselnuss. Im Frühling wächst aus *ihr* ein kleiner Strauch.', 1, 'Eichhörnchen', '🐿️', 'Haselnuss', '🌰', 'Erde', '🌍'],
    ['Der Förster und der Junge beobachten die Eiche. *Sie* ist über zweihundert Jahre alt.', 1, 'Junge', '👦', 'Eiche', '🌳', 'Förster', '🌲'],
    ['Ein Eichelhäher fliegt mit einer Eichel davon. Er versteckt *sie* im Moos.', 1, 'Eichelhäher', '🐦', 'Eichel', '🌰', 'Moos', '🌿'],
    ['Die Maus findet das Versteck des Eichhörnchens. Doch *sie* nimmt nur eine einzige Nuss.', 0, 'Maus', '🐭', 'Eichhörnchen', '🐿️', 'Nuss', '🌰']
  ]);

  ort('wk_he08d', ['Die Schatzkiste', 'die Schatzkiste', 'zur Schatzkiste', 'der Schatzkiste'], 5, '#9a7a4a', { raus: 4, paare: 3 },
    'Am Waldrand stehen drei Körbe voller Herbstschätze: Kastanien, Eicheln, Nüsse und Zapfen. Eine Maus schaut neugierig hinein. Wir finden das Ding, das nicht zu den anderen passt, und legen Paare zusammen.',
    ['Such fünf verschiedene Herbstschätze und leg sie nebeneinander.', 'Such zwei Dinge, die gleich aussehen, und eins, das ganz anders ist.', 'Halte Ausschau nach einer Maus oder einem Mauseloch.', 'Such einen Zapfen und schau, ob seine Schuppen offen oder geschlossen sind.'],
    ['Sortier deine Herbstschätze in drei Schalen: rund, spitz und flach.', 'Spiel mit jemandem ein Paar-Spiel mit Kastanien und Eicheln.', 'Mal ein Schild für deine Schatzkiste.'],
    'Drei geflochtene Körbe voller Kastanien und Nüsse im Gras, daneben eine kleine Maus, ein Zapfen und bunte Blätter.');
  add('wk_he08d', 'raus', 1, [
    ['Nuss Eichel Kastanie *Schuh', 'Die anderen wachsen am Baum.'],
    ['Maus Igel Reh *Zapfen', 'Die anderen sind Tiere.'],
    ['Korb Kiste Sack *Ast', 'In die anderen kann man etwas legen.'],
    ['braun rot gelb *rund', 'Die anderen sind Farben.'],
    ['Eiche Buche Tanne *Wolke', 'Die anderen sind Bäume.']
  ]);
  add('wk_he08d', 'raus', 2, [
    ['Kastanie Eichel Haselnuss *Himbeere', 'Die anderen haben eine harte Schale.'],
    ['Eichhörnchen Maus Eichelhäher *Fisch', 'Die anderen sammeln Vorräte für den Winter.'],
    ['Zapfen Nadel Harz *Eichel', 'Die anderen gehören zur Tanne.'],
    ['bohren fädeln kleben *schlafen', 'Die anderen tut man beim Basteln.'],
    ['stachelig glatt rau *laut', 'Die anderen sagen, wie sich etwas anfühlt.']
  ]);
  add('wk_he08d', 'raus', 3, [
    ['Rosskastanie Eichel Buchecker *Erdbeere', 'Die anderen fallen im Herbst von großen Bäumen. Die Erdbeere wächst im Sommer am Boden.'],
    ['Eichhörnchen Igel Siebenschläfer *Hirsch', 'Die anderen schlafen im Winter viel. Der Hirsch bleibt wach.'],
    ['Laub Moos Zapfen *Schnee', 'Die anderen findet man jetzt im Herbstwald.'],
    ['Handbohrer Zahnstocher Kastanie *Gießkanne', 'Die anderen braucht man für ein Kastanienmännchen.'],
    ['sammeln vergraben verstecken *verschenken', 'Die anderen tut das Eichhörnchen mit seinen Nüssen.']
  ]);
  add('wk_he08d', 'paare', 1, [
    ['bild', 'Nuss', '🌰', 'Maus', '🐭', 'Blatt', '🍂', 'Igel', '🦔'],
    ['gegenteil', 'groß', 'klein', 'hart', 'weich', 'oben', 'unten'],
    ['reim', 'Nuss', 'Bus', 'Ast', 'Gast', 'Laub', 'Staub'],
    ['bild', 'Zapfen', '🌲', 'Eichhörnchen', '🐿️', 'Korb', '🧺', 'Pilz', '🍄'],
    ['gegenteil', 'voll', 'leer', 'alt', 'neu', 'dick', 'dünn']
  ]);
  add('wk_he08d', 'paare', 2, [
    ['reim', 'Zapfen', 'stapfen', 'Hütchen', 'Tütchen', 'Kiste', 'Liste', 'Stachel', 'Kachel'],
    ['gegenteil', 'glatt', 'rau', 'schwer', 'leicht', 'sammeln', 'verstreuen', 'finden', 'verlieren'],
    ['bild', 'Baum', '🌳', 'Tanne', '🌲', 'Blatt', '🍁', 'Ast', '🌿'],
    ['reim', 'Schale', 'Wale', 'Rinde', 'Linde', 'Mütze', 'Pfütze'],
    ['gegenteil', 'früh', 'spät', 'hinauf', 'hinunter', 'vorne', 'hinten', 'außen', 'innen']
  ]);
  add('wk_he08d', 'paare', 3, [
    ['gegenteil', 'verstecken', 'finden', 'aufmachen', 'zumachen', 'ausgraben', 'vergraben', 'zuerst', 'zuletzt'],
    ['reim', 'Kastanien', 'Geranien', 'Haselnuss', 'Regenguss', 'Bastelei', 'Malerei'],
    ['bild', 'Handbohrer', '🔩', 'Schatzkiste', '📦', 'Kastanienkette', '📿', 'Laubhaufen', '🍂'],
    ['gegenteil', 'langsam', 'flink', 'mutig', 'ängstlich', 'geizig', 'großzügig', 'stachelig', 'glatt'],
    ['reim', 'Zweige', 'Geige', 'Schachtel', 'Wachtel', 'Hecke', 'Schnecke', 'Becher', 'Dächer']
  ]);
  kapitel('wk_he08k1', 0, 'Plopp!', 'Über Nacht hat der Wind am Kastanienbaum gerüttelt. Am Morgen liegen überall stachlige Schalen im Gras. {name} drückt eine vorsichtig auf, und darin glänzt eine Kastanie, braun wie poliertes Holz. Bald ist der Korb schwer. Die Bäuerin bringt einen Handbohrer und eine Schachtel Zahnstocher. Am Basteltisch entsteht ein Männchen nach dem anderen: eins mit Eichelhut, eins mit langen Beinen, eins mit einem runden Bauch. „Das sieht aus wie der Müller“, lacht {name}. Am Abend stehen alle Männchen in einer Reihe auf dem Fensterbrett.');
  kapitel('wk_he08k2', 4, 'Das Eichhörnchen und die Schatzkiste', 'Neben der alten Eiche hat {name} einen Korb mit Schätzen stehen lassen. Am nächsten Morgen fehlen drei Haselnüsse. Kleine Schalenstücke führen bis zur Eiche hinüber. Oben auf dem Ast sitzt das Eichhörnchen und knabbert, als wäre nichts gewesen. „Du darfst sie behalten“, ruft {name} hinauf. Das Eichhörnchen springt herunter, vergräbt eine Nuss im Laub und flitzt wieder davon. Die Bäuerin lächelt. „Vielleicht vergisst es diese Nuss“, sagt sie, „dann wächst dort im Frühling ein kleiner Haselstrauch.“ {name} legt eine Kastanie als Zeichen auf die Stelle.');
})(window.L = window.L || {});
