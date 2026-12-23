/* Lieschen – Herbstwoche 5: Erntedank – Erntekrone und Brot (wk_he05). Kurzschrift wie in herbst_00_basis.js. */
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
     Woche 5 (29. September – 5. Oktober): Erntedank – Erntekrone und Brot
     Michaeli am 29. September, Erntedank am ersten Sonntag im Oktober.
     ==================================================================== */
  woche(5, 'Erntedank: Erntekrone und Brot', '#c08a3a', {
    gruss: 'Die Felder sind abgeerntet. Jetzt sagen wir Danke: Wir binden eine Erntekrone und backen Brot aus dem neuen Korn.',
    vorschau: 'Bald ist Erntedank. Dann binden wir eine Krone aus Ähren und backen Brot aus dem neuen Korn.',
    spruch: ['Aus Sonne, Regen, Erd und Wind', 'die Ähren groß geworden sind.', 'Nun backen wir das Brot im Haus', 'und teilen es mit allen aus.'],
    fund: { e: '🌾', t: 'Goldene Ähre' },
    szene: 'Ein warmes Herbstdorf im goldenen Licht. Vorn steht die Erntekrone aus Ähren mit bunten Bändern zwischen Garben, davor zwei Kinder, rechts das Backhaus mit dem runden Lehmofen, Mehlsäcken und frischen Broten, in der Mitte der Erntetisch mit rotem Tuch, Kerze, Äpfeln und einem Korb, hinten das Kürbisfeld mit Schubkarre und der kleine Glockenturm.'
  });
  ort('wk_he05a', ['Die Erntekrone', 'die Erntekrone', 'zur Erntekrone', 'der Erntekrone'], 0, '#c9a640', { sortier: 4, wortsuche: 2 },
    'Aus den letzten Ähren hat das ganze Dorf eine Erntekrone gebunden. Bunte Bänder hängen daran und wehen im Wind. Rund um die Krone sortieren wir Wörter in Körbe und suchen Wörter im Buchstabenfeld.',
    ['Such draußen etwas, das in diesem Jahr gewachsen ist.', 'Sammle Gräser oder Halme und binde sie zu einem kleinen Strauß.', 'Schau, wo bei euch ein Feld oder ein Garten abgeerntet ist.', 'Sag einem Baum, einem Beet oder einem Strauch leise Danke.'],
    ['Bind aus Halmen und einem Band einen kleinen Kranz.', 'Leg aus Körnern, Nüssen und Blättern ein Erntebild auf den Tisch.', 'Knote bunte Bänder an einen Ast und häng ihn ans Fenster.'],
    'Eine goldene Erntekrone aus Ähren mit bunten Bändern auf einem Ständer, ringsum Garben, davor zwei Kinder.');
  add('wk_he05a', 'sortier', 1, [
    [['Obst', '🍎', 'Gemüse', '🥕'], 'Apfel Birne Pflaume', 'Möhre Kohl Bohne'],
    [['Tier', '🐾', 'Pflanze', '🌱'], 'Maus Kuh Huhn', 'Ähre Rose Klee'],
    [['gelb', '🌽', 'rot', '🍓'], 'Mais Stroh Butter', 'Tomate Erdbeere Kirsche'],
    [['zum Essen', '🍽️', 'zum Basteln', '✂️'], 'Brot Apfel Suppe', 'Band Schere Kleber'],
    [['aus Korn', '🌾', 'aus Milch', '🥛'], 'Brot Mehl Nudeln', 'Butter Käse Quark']
  ]);
  add('wk_he05a', 'sortier', 2, [
    [['wächst im Feld', '🌾', 'wächst am Baum', '🌳'], 'Weizen Roggen Hafer Gerste', 'Apfel Birne Walnuss Pflaume'],
    [['kommt in die Krone', '👑', 'kommt ins Brot', '🍞'], 'Ähren Bänder Blumen', 'Mehl Wasser Salz Hefe'],
    [['Herbst', '🍂', 'Frühling', '🌷'], 'Ernte Kürbis Laub Drachen', 'Krokus Nest Blüte Saat'],
    [['kann man hören', '👂', 'kann man riechen', '👃'], 'Glocke Lied Wind Regen', 'Brot Rauch Rose Zimt'],
    [['im Backhaus', '🥖', 'auf dem Feld', '🌾'], 'Ofen Teig Mehlsack Brot', 'Pflug Ähre Garbe Stoppel']
  ]);
  add('wk_he05a', 'sortier', 3, [
    [['Getreide', '🌾', 'Gemüse', '🥕', 'Obst', '🍎'], 'Weizen Roggen Hafer', 'Kürbis Möhre Lauch', 'Apfel Birne Quitte'],
    [['vor der Ernte', '🌱', 'bei der Ernte', '🧺', 'nach der Ernte', '🍞'], 'pflügen säen wachsen', 'mähen pflücken dreschen', 'mahlen backen feiern'],
    [['Feld', '🌾', 'Wald', '🌲', 'Wasser', '💧'], 'Garbe Ähre Stoppel', 'Pilz Moos Tanne', 'Fisch Ente Schilf'],
    [['rund', '⚪', 'lang', '📏', 'spitz', '🔺'], 'Kürbis Apfel Erbse', 'Ähre Band Bohne', 'Dorn Nadel Stachel'],
    [['Mensch', '🧑', 'Tier', '🐾', 'Pflanze', '🌱'], 'Bäuerin Müller Bäcker', 'Gans Pferd Maus', 'Weizen Kürbis Mohn']
  ]);
  add('wk_he05a', 'wortsuche', 1, [['KORN BROT', '🌾 🍞'], ['MAUS ÄHRE', '🐭 🌾'], ['BAND KRONE', '🎀 👑'], ['APFEL NUSS', '🍎 🌰'], ['DANK LIED', '🙏 🎵']]);
  add('wk_he05a', 'wortsuche', 2, [['ÄHRE KRONE BAND', '🌾 👑 🎀'], ['BROT MEHL OFEN', '🍞 🥣 🔥'], ['KÜRBIS APFEL KORN', '🎃 🍎 🌾'], ['ERNTE BROT DANK', '🧺 🍞 🙏'], ['GLOCKE TURM FEST', '🔔 🗼 🎉']]);
  add('wk_he05a', 'wortsuche', 3, [['ÄHREN KRONE GARBE BAND', '', 6], ['WEIZEN ROGGEN HAFER', '', 6], ['KÜRBIS BIRNE TRAUBE', '', 6], ['GLOCKE KERZE TISCH', '', 6], ['BÄCKER OFEN TEIG MEHL', '', 6]]);

  ort('wk_he05b', ['Das Brotbacken', 'das Brotbacken', 'zum Brotbacken', 'dem Brotbacken'], 1, '#b07a4a', { anlaut: 4, wortfamilie: 3 },
    'Im Backhaus glüht der runde Lehmofen. Die Bäckerin knetet den Teig aus dem neuen Korn, und bald duftet das ganze Dorf. Hier hören wir, ob ein Wort mit B oder mit P beginnt, und sammeln Wörter aus einer Familie.',
    ['Riech an einem frischen Brot. Wonach duftet es?', 'Such draußen etwas, das sich so warm anfühlt wie ein Ofen.', 'Halte die Hand vor den Mund und sag: Brot, Pilz, Birne, Pflaume. Wo spürst du einen Windstoß?', 'Schau dir eine Ähre genau an und zähl ihre Körner.'],
    ['Knete mit einem Erwachsenen einen kleinen Teig aus Mehl und Wasser.', 'Form aus Teig oder Knete eine Brezel.', 'Klopf unten auf ein Brot. Klingt es hohl?'],
    'Ein runder Lehmbackofen mit glühender Öffnung, davor Brote auf einer Bank, ein Korb und Mehlsäcke, daneben die Bäckerin.');
  add('wk_he05b', 'anlaut', 1, [['Brot', '🍞'], ['Birne', '🍐'], ['Biene', '🐝'], ['Butter', '🧈'], ['Pilz', '🍄'], ['Paket', '📦'], ['Pinsel', '🖌️'], ['Pony', '🐴']]);
  add('wk_he05b', 'anlaut', 2, [['Bre|zel', '🥨'], ['Bä|cker', '👨‍🍳'], ['Blu|me', '🌼'], ['Brei', '🥣'], ['Pfan|ne', '🍳'], ['Pfir|sich', '🍑'], ['Pfo|te', '🐾'], ['Pfau', '🦚']]);
  add('wk_he05b', 'anlaut', 3, [
    ['Im Ofen backt das _rot.', 'Brot'], ['Die _äckerin knetet den Teig.', 'Bäckerin'], ['Wir streuen Salz auf die _rezel.', 'Brezel'], ['Auf dem Kuchen liegen _flaumen.', 'Pflaumen'],
    ['Der _flug zieht Furchen durch das Feld.', 'Pflug'], ['Der Teig muss eine _ause machen.', 'Pause'], ['Neben dem Ofen steht eine _ank.', 'Bank'], ['Zum Dank _flücken wir die letzten Äpfel.', 'pflücken']
  ]);
  add('wk_he05b', 'wortfamilie', 1, [
    ['back', '🥖', 'backen Bäcker', 'Bach'],
    ['brot', '🍞', 'Brot Brötchen', 'Boot'],
    ['ofen', '🔥', 'Ofen Backofen', 'offen'],
    ['teig', '🥣', 'Teig Teigrolle', 'Tag'],
    ['knet', '✋', 'kneten Knete', 'Knie']
  ]);
  add('wk_he05b', 'wortfamilie', 2, [
    ['back', '🥖', 'backen Bäcker Backofen Bäckerin', 'Bach'],
    ['brot', '🍞', 'Brot Brotkorb Butterbrot', 'Boot Bote'],
    ['ernt', '🧺', 'Ernte ernten Erntekrone', 'Ente Ende'],
    ['dank', '🙏', 'danken Dank dankbar', 'Bank Tank'],
    ['salz', '🧂', 'Salz salzig Salzstreuer', 'Satz Saft']
  ]);
  add('wk_he05b', 'wortfamilie', 3, [
    ['back', '🥖', 'backen Bäcker Backofen Backstube gebacken', 'Bach'],
    ['brot', '🍞', 'Brot Brötchen Brotteig Roggenbrot', 'Boot Brett'],
    ['ernt', '🧺', 'Ernte ernten Erntedank Kartoffelernte', 'Ente Ende'],
    ['dank', '🙏', 'danken Dank dankbar Erntedank', 'Bank Tank'],
    ['süß', '🍯', 'süß Süße süßlich versüßen', 'Gruß Fuß']
  ]);

  ort('wk_he05c', ['Der Erntetisch', 'den Erntetisch', 'zum Erntetisch', 'dem Erntetisch'], 3, '#a8643c', { bild: 5, echo: 1 },
    'Auf dem Erntetisch liegt ein rotes Tuch. Darauf liegen Äpfel und Brot, daneben brennt eine Kerze, und ein Korb steht im Gras. Hier lesen wir Sätze zu Bildern und sprechen zum Schluss einen Erntevers.',
    ['Such draußen etwas Schönes, das du auf einen Erntetisch legen möchtest.', 'Geh durch den Garten oder den Park und such Früchte, Samen oder Nüsse.', 'Schau, welche Farben der Herbst heute draußen hat.', 'Hör auf die Glocken oder auf den Wind. Welches Lied singt der Herbst?'],
    ['Deck mit einem Tuch einen kleinen Tisch und leg deine Herbstschätze darauf.', 'Zünde mit einem Erwachsenen eine Kerze an und sag Danke für etwas Gutes.', 'Reib einen Apfel, bis er glänzt, und leg ihn in die Mitte des Tisches.'],
    'Ein Holztisch mit rotem Tuch, darauf Äpfel und ein Brot, daneben eine brennende Kerze, ein Korb und eine Garbe.');
  add('wk_he05c', 'bild', 1, [
    ['Die Kerze brennt.', '🕯️', '💡', '🌙'],
    ['Im Korb sind Nüsse.', '🧺🌰', '🧺🍎', '📦🌰'],
    ['Der Kürbis ist groß.', '🎃', '🍎', '🥕'],
    ['Da liegen ein Apfel und ein Brot.', '🍎🍞', '🍐🍞', '🍎🥨'],
    ['Die Maus hat ein Korn.', '🐭🌾', '🐭🧀', '🐦🌾'],
    ['Die Glocke läutet.', '🔔', '🔕', '🥁']
  ]);
  add('wk_he05c', 'bild', 2, [
    ['Auf dem Tisch liegen drei Äpfel.', '🍎🍎🍎', '🍎🍎', '🍐🍐🍐'],
    ['Neben dem Brot brennt eine Kerze.', '🍞🕯️', '🍞💡', '🧀🕯️'],
    ['Die Bäuerin trägt einen Korb mit Trauben.', '👩‍🌾🧺🍇', '👩‍🌾🧺🍎', '👨‍🍳🧺🍇'],
    ['Der Kürbis liegt im Wagen.', '🛒🎃', '🛒🍎', '🧺🎃'],
    ['Zum Fest gibt es Brot, Honig und Milch.', '🍞🍯🥛', '🍞🍯🧃', '🥨🍯🥛'],
    ['Eine Wespe sitzt auf der Birne.', '🐝🍐', '🐝🍎', '🐞🍐']
  ]);
  add('wk_he05c', 'bild', 3, [
    ['Zu Erntedank liegen Äpfel, Birnen und Trauben auf dem Tisch. Ein Kürbis ist auch dabei.', '🍎🍐🍇🎃', '🍎🍐🍇🥕', '🍎🍋🍇🎃'],
    ['Der Wind hat die Kerze ausgeblasen. Jetzt liegt nur noch das Brot im Dunkeln.', '🌬️🍞', '🔥🍞', '🌬️🥨'],
    ['Eine kleine Maus hat sich unter das Tuch geschlichen. Sie knabbert an einem Weizenkorn.', '🐭🌾', '🐭🧀', '🐿️🌾'],
    ['Am Abend leuchten am Himmel die ersten Sterne. Im Dorf läuten die Glocken.', '⭐🔔', '☀️🔔', '⭐🎺'],
    ['Die Kinder tragen die Erntekrone durch das Dorf. Ein Hund läuft fröhlich hinterher.', '👧👦👑🐕', '👧👦👑🐈', '👧👦🎩🐕'],
    ['Die Bäckerin holt drei runde Brote aus dem Ofen. Sie sind noch heiß.', '🍞🍞🍞🔥', '🍞🍞🔥', '🥨🥨🥨🔥']
  ]);
  add('wk_he05c', 'echo', 1, [
    ['Danke', 'Danke, Sonne. Danke, Regen. Danke für das Brot.'],
    ['Der Tisch', 'Der Tisch ist gedeckt. Da liegt ein Apfel. Die Kerze brennt.'],
    ['Die Krone', 'Die Krone ist aus Korn. Sie ist gelb. Bunte Bänder wehen.'],
    ['Das Brot', 'Das Brot ist warm. Es duftet gut. Wir teilen es.']
  ]);
  add('wk_he05c', 'echo', 2, [
    ['Erntelied', 'Das Korn ist reif, die Ernte ist da. Wir singen und danken, so wie jedes Jahr.'],
    ['Am Erntetisch', 'Auf dem Tisch liegen Äpfel, Nüsse und Brot. In der Mitte brennt eine kleine Kerze. Wir sitzen zusammen und sind still.'],
    ['Der Kürbis', 'Der Kürbis ist rund und schwer. Er ist im Sommer groß geworden. Jetzt liegt er orange im Gras.'],
    ['Die Glocke', 'Die Glocke im Turm läutet hell. Sie ruft das ganze Dorf zum Fest. Alle bringen etwas aus ihrem Garten mit.']
  ]);
  add('wk_he05c', 'echo', 3, [
    ['Vom Korn zum Brot', 'Im Frühling hat der Bauer das Korn gesät. Sonne und Regen haben es wachsen lassen. Im Sommer wurde es gemäht, und der Müller hat es gemahlen. Heute backen wir daraus das erste Brot.'],
    ['Erntedank', 'Wir danken der Erde, die uns trägt, der Sonne, die uns wärmt, und dem Regen, der alles wachsen lässt. Wir danken allen Händen, die gesät und geerntet haben.'],
    ['Die Erntekrone', 'Aus den schönsten Ähren binden die Leute im Dorf eine Krone. Sie schmücken sie mit Bändern und Blumen. Beim Fest hängt sie hoch über dem Tisch, damit alle sie sehen.'],
    ['Teilen', 'Am Abend kommt eine alte Frau am Tisch vorbei. Sie hat keinen Garten mehr. Wir schenken ihr ein Brot und einen Korb voll Äpfel. Geteilt schmeckt die Ernte doppelt gut.']
  ]);

  ort('wk_he05d', ['Das Kürbisfeld', 'das Kürbisfeld', 'zum Kürbisfeld', 'dem Kürbisfeld'], 5, '#d07a34', { treppe: 3, wfrage: 3 },
    'Hinter dem Glockenturm leuchtet das Kürbisfeld orange. Die Kürbisse sind rund und schwer, und die Schubkarre steht schon bereit. Hier steigen wir Satztreppen hinauf und suchen Antworten im Text.',
    ['Such den größten und den kleinsten Apfel, Kürbis oder Stein, den du finden kannst.', 'Klopf auf einen Kürbis oder einen Baumstamm. Wie klingt es?', 'Schau, ob du eine Ranke findest, die sich irgendwo festhält.', 'Schieb eine Schubkarre oder einen Wagen ein Stück weit und spür das Gewicht.'],
    ['Mal mit dem Finger ein freundliches Gesicht auf einen Kürbis.', 'Hol mit einem Erwachsenen die Kerne aus einem Kürbis und leg sie zum Trocknen hin.', 'Wieg zwei Früchte in den Händen. Welche ist schwerer?'],
    'Ein braunes Feld mit vielen orangefarbenen Kürbissen und grünen Blättern, dazwischen eine hölzerne Schubkarre voller Kürbisse und eine Helferin.');
  add('wk_he05d', 'treppe', 1, [
    [['Der Kürbis.', 'Der Kürbis ist rund.', 'Der runde Kürbis ist schwer.'], 'Der Kürbis ist eckig.', 0],
    [['Das Feld.', 'Das Feld ist braun.', 'Auf dem braunen Feld liegen Kürbisse.'], 'Das Feld ist braun.', 1],
    [['Die Karre.', 'Die Karre ist voll.', 'In der vollen Karre liegen Kürbisse.'], 'Die Karre ist leer.', 0],
    [['Das Blatt.', 'Das Blatt ist groß.', 'Das große Blatt ist grün.'], 'Das Blatt ist grün.', 1],
    [['Die Ranke.', 'Die Ranke ist lang.', 'Die lange Ranke liegt auf dem Feld.'], 'Die Ranke ist kurz.', 0]
  ]);
  add('wk_he05d', 'treppe', 2, [
    [['Der Kürbis wächst.', 'Der Kürbis wächst den ganzen Sommer.', 'Der Kürbis wächst den ganzen Sommer und wird orange.'], 'Der Kürbis ist im Sommer gewachsen.', 1],
    [['Die Bäuerin schiebt.', 'Die Bäuerin schiebt die Karre.', 'Die Bäuerin schiebt die schwere Karre zum Hof.'], 'Die Karre ist leicht.', 0],
    [['Ein Igel schläft.', 'Ein Igel schläft unter einem Blatt.', 'Ein kleiner Igel schläft unter einem großen Kürbisblatt.'], 'Der Igel schläft unter einem Blatt.', 1],
    [['Wir tragen Kürbisse.', 'Wir tragen Kürbisse zum Erntetisch.', 'Wir tragen die schönsten Kürbisse zum Erntetisch.'], 'Die Kürbisse kommen in den Keller.', 0],
    [['Die Glocke läutet.', 'Die Glocke im Turm läutet.', 'Die Glocke im Turm läutet zum Erntefest.'], 'Die Glocke läutet zum Fest.', 1]
  ]);
  add('wk_he05d', 'treppe', 3, [
    [['Der Kürbis ist reif.', 'Der Kürbis ist reif, denn sein Stiel ist trocken.', 'Der Kürbis ist reif, denn sein Stiel ist trocken und hart wie Holz.'], 'Am reifen Kürbis ist der Stiel noch weich und grün.', 0],
    [['Aus dem Kürbis wird Suppe.', 'Aus dem großen Kürbis kocht die Bäuerin Suppe.', 'Aus dem großen Kürbis kocht die Bäuerin eine Suppe für das ganze Erntefest.'], 'Die Suppe reicht für viele Gäste.', 1],
    [['Die Kerne trocknen.', 'Die Kerne trocknen auf dem Fensterbrett.', 'Die Kerne trocknen auf dem Fensterbrett, damit wir sie im Frühling säen können.'], 'Die Kerne werden sofort gegessen.', 0],
    [['Die Ranken kriechen.', 'Die Ranken kriechen weit über den Acker.', 'Die langen Ranken kriechen weit über den Acker bis an den Zaun.'], 'Die Ranken reichen bis an den Zaun.', 1],
    [['Der Kürbis leuchtet.', 'Am Abend leuchtet der ausgehöhlte Kürbis.', 'Am Abend leuchtet der ausgehöhlte Kürbis mit einer Kerze darin vor der Tür.'], 'Im Kürbis steckt eine Taschenlampe.', 0]
  ]);
  add('wk_he05d', 'wfrage', 1, [
    ['Der Kürbis ist groß. Er ist orange.', 'Welche Farbe hat der Kürbis?', 'orange'],
    ['Opa schiebt die Karre. Sie ist voll.', 'Wer schiebt die Karre?', 'Opa'],
    ['Im Feld sitzt eine Maus. Sie frisst Kerne.', 'Was frisst die Maus?', 'Kerne'],
    ['Die Glocke läutet. Das Fest beginnt.', 'Was beginnt?', 'Fest'],
    ['Das Blatt ist groß. Darunter schläft ein Igel.', 'Wer schläft unter dem Blatt?', 'Igel']
  ]);
  add('wk_he05d', 'wfrage', 2, [
    ['Die Bäuerin klopft auf den Kürbis. Er klingt hohl, also ist er reif.', 'Worauf klopft die Bäuerin?', 'Kürbis'],
    ['Zehn Kürbisse liegen in der Schubkarre. Der kleinste ist für {name}.', 'Wie viele Kürbisse liegen in der Schubkarre?', 'Zehn'],
    ['Aus den Kernen wachsen im nächsten Jahr neue Kürbisse. Darum trocknen wir sie im Herbst.', 'Wann trocknen wir die Kerne?', 'Herbst'],
    ['Die Krähe pickt an einem kaputten Kürbis. Der Hofhund jagt sie fort.', 'Wer jagt die Krähe fort?', 'Hofhund'],
    ['Am Rand des Feldes steht der Glockenturm. Seine Glocke ist aus Messing.', 'Woraus ist die Glocke?', 'Messing']
  ]);
  add('wk_he05d', 'wfrage', 3, [
    ['Der größte Kürbis auf dem Feld ist so schwer, dass ihn niemand allein tragen kann. Darum rollen ihn zwei Kinder vorsichtig in die Schubkarre. Dann bringen sie ihn zum Erntetisch.', 'Wohin bringen sie den Kürbis?', 'Erntetisch'],
    ['Kürbisse brauchen viel Platz und viel Wasser. Ihre Ranken kriechen weit über den Boden. Die Blätter sind so groß wie ein Regenschirm.', 'Wie groß sind die Blätter?', 'Regenschirm'],
    ['Beim Erntefest bekommt jede Familie einen Kürbis geschenkt. Daraus kocht man Suppe oder backt Kuchen. Die Schalen bekommen die Schweine.', 'Wer bekommt die Schalen?', 'Schweine'],
    ['Nachts kommt manchmal ein Reh aus dem Wald auf das Kürbisfeld. Es knabbert an den Blättern, aber die harten Kürbisse lässt es liegen.', 'Woran knabbert das Reh?', 'Blättern'],
    ['Ein ganz besonderer Kürbis ist grün und hat Streifen. Die Bäuerin nennt ihn den Turbankürbis. Er kommt nicht in die Suppe, sondern als Schmuck auf den Tisch.', 'Wie nennt die Bäuerin den Kürbis?', 'Turbankürbis']
  ]);
  kapitel('wk_he05k1', 0, 'Die Erntekrone', 'Im Dorf liegen die letzten Ähren auf einem großen Tuch. Die Bäuerin zeigt {name}, wie man sie bündelt und mit Bast festbindet. Bund um Bund wächst eine goldene Krone. Die Kinder knoten rote, gelbe und blaue Bänder daran. {name} darf das letzte Band ganz oben an die Spitze binden. Als die Krone fertig ist, heben zwei Nachbarn sie hoch auf den Ständer. Der Wind spielt mit den Bändern, und alle schauen still hinauf. „Jetzt kann das Fest kommen“, sagt die Bäuerin.');
  kapitel('wk_he05k2', 4, 'Das erste Brot', 'Am Morgen des Erntefestes glüht schon früh der Backofen. Die Bäckerin hat Mehl vom Müller geholt, aus dem Korn dieses Sommers. {name} knetet mit, bis die Hände ganz weiß sind. Dann schiebt die Bäckerin die Brote in die Glut. Als sie herauskommen, knistert die Kruste. Auf dem Erntetisch liegen Äpfel, Kürbisse und Nüsse, und in der Mitte brennt eine Kerze. Die Glocke läutet, und das ganze Dorf kommt zusammen. Das erste Brot wird gebrochen und geteilt, bis jeder ein Stück hat. {name} schmeckt den Sommer darin, die Sonne und den Regen.');
})(window.L = window.L || {});
