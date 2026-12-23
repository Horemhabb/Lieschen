/* Lieschen – Herbstwoche 7: Pilze im Herbstwald (wk_he07). Kurzschrift wie in herbst_00_basis.js. */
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
     Woche 7 (13.–19. Oktober): Pilze im Herbstwald
     Pilze nur anschauen – sammeln nur mit jemandem, der sich auskennt.
     ==================================================================== */
  woche(7, 'Pilze im Herbstwald', '#8a6a46', {
    gruss: 'Im Herbstwald riecht es nach Moos und feuchter Erde. Unter den Tannen stehen Pilze mit roten und braunen Hüten. Gehst du leise mit?',
    vorschau: 'Bald stehen im Wald die Pilze. Dann riecht es nach Moos, und unter den Tannen leuchten rote Hüte.',
    spruch: ['Im Wald, wo weiches Moos sich dehnt,', 'ein Pilz sich an die Tanne lehnt.', 'Er trägt den Hut mit Tupfen weiß,', 'und alle Tiere gehen leis.'],
    fund: { e: '🍄', t: 'Pilz aus Filz' },
    szene: 'Ein Herbstwald mit grünen Tannen und bunten Laubbäumen. Vorn links ein Kreis aus Fliegenpilzen mit einem kleinen Zwerg und einer Schnecke, rechts unter zwei Tannen dicke Steinpilze auf Moos mit einem Eichhörnchen und einem Reh, links in der Mitte der Pilzkorb mit dem Förster im Hut und einem Kind, hinten der Moosstumpf mit Schnecke, Igel und hellen Pilzen, auf dem Weg ein Fuchs.'
  });
  ort('wk_he07a', ['Der Fliegenpilzkreis', 'den Fliegenpilzkreis', 'zum Fliegenpilzkreis', 'dem Fliegenpilzkreis'], 0, '#b8483a', { malen: 3, reim: 3 },
    'Mitten im Moos stehen Fliegenpilze im Kreis, rot mit weißen Tupfen. Man darf sie nur anschauen, denn sie sind giftig. Ein kleiner Zwerg wohnt hier und malt gern. Wir malen mit Pflanzenfarben und hören auf Reime.',
    ['Such im Wald oder im Park einen Pilz. Schau ihn nur an und fass ihn nicht an.', 'Leg aus Blättern oder Steinen einen Kreis auf den Boden.', 'Such etwas Rotes im Wald.', 'Knie dich hin und schau, was ganz unten am Boden wächst.'],
    ['Mal einen Fliegenpilz: einen roten Hut mit weißen Punkten.', 'Form aus Knete einen kleinen Pilz mit Stiel und Hut.', 'Bau aus Zweigen und Moos ein Haus für einen Zwerg.'],
    'Ein Kreis aus roten Fliegenpilzen mit weißen Tupfen auf grünem Moos, dazwischen ein kleiner Zwerg mit roter Mütze und eine Schnecke.');
  add('wk_he07a', 'malen', 1, [
    ['Mal den Pilz rot.', 'pilz', 'rot'],
    ['Mal das Blatt gelb.', 'blatt', 'gelb'],
    ['Mal den Baum grün.', 'baum', 'gruen'],
    ['Mal den Vogel braun.', 'vogel', 'braun'],
    ['Mal die Sonne orange.', 'sonne', 'orange']
  ]);
  add('wk_he07a', 'malen', 2, [
    ['Der Pilz hat einen roten Hut.', 'pilz', 'rot', 'Daneben liegt ein braunes Blatt.', 'blatt', 'braun'],
    ['Über dem Wald scheint eine gelbe Sonne.', 'sonne', 'gelb', 'Die Tanne ist dunkelgrün.', 'baum', 'gruen'],
    ['Ein Schmetterling ist lila.', 'schmetterling', 'lila', 'Er sitzt auf einer gelben Blume.', 'blume', 'gelb'],
    ['Der Steinpilz hat einen braunen Hut.', 'pilz', 'braun', 'Das Blatt daneben ist orange.', 'blatt', 'orange'],
    ['Der Zwerg malt ein rotes Herz.', 'herz', 'rot', 'Daneben steht ein grüner Baum.', 'baum', 'gruen']
  ]);
  add('wk_he07a', 'malen', 3, [
    ['Im Herbstwald steht ein Pilz mit einem Hut so rot wie eine Erdbeere.', 'pilz', 'rot', 'Über ihm fliegt ein kleiner Vogel. Er ist braun wie Rinde.', 'vogel', 'braun', 'Die Sonne scheint gelb durch die Zweige.', 'sonne', 'gelb'],
    ['Am Abend leuchtet der Mond. Er ist gelb wie Honig.', 'mond', 'gelb', 'Daneben glitzert ein kleiner blauer Stern.', 'stern', 'blau', 'Der Baum darunter ist schon dunkel. Mal ihn braun.', 'baum', 'braun'],
    ['Der Zwerg malt ein Bild vom Wald. Das Blatt am Boden ist orange.', 'blatt', 'orange', 'Der Pilz daneben bekommt einen braunen Hut.', 'pilz', 'braun', 'Ganz oben setzt er einen rosa Schmetterling hin.', 'schmetterling', 'rosa'],
    ['Ein Vogel sitzt auf dem Ast. Seine Brust ist orange.', 'vogel', 'orange', 'Unter dem Baum wächst ein Pilz mit rotem Hut.', 'pilz', 'rot', 'Der Baum selbst hat schon gelbe Blätter.', 'baum', 'gelb'],
    ['Im Moos liegt ein Herz aus Blättern. Mal es rot.', 'herz', 'rot', 'Daneben blüht noch eine letzte lila Blume.', 'blume', 'lila', 'Über allem leuchtet die blasse Herbstsonne. Mal sie gelb.', 'sonne', 'gelb']
  ]);
  add('wk_he07a', 'reim', 1, [
    ['ut', 'Hut gut Mut *Moos'],
    ['ase', 'Hase Nase Vase *Moos'],
    ['ock', 'Stock Rock Bock *Wurm'],
    ['aus', 'Haus Maus raus *Igel'],
    ['ein', 'Stein klein fein *Moos']
  ]);
  add('wk_he07a', 'reim', 2, [
    ['ecke', 'Schnecke Hecke Decke *Schnake'],
    ['anne', 'Tanne Kanne Wanne *Tante'],
    ['aub', 'Laub Staub taub *Lob'],
    ['eiß', 'weiß heiß Fleiß *Wiese'],
    ['ocken', 'trocken Socken Flocken *Tropfen']
  ]);
  add('wk_he07a', 'reim', 3, [
    ['eichen', 'schleichen Eichen weichen *Eicheln'],
    ['ichten', 'Fichten dichten richten *Fächern'],
    ['upfen', 'Tupfen zupfen rupfen *Tropfen'],
    ['inde', 'Rinde Linde Winde *Rente'],
    ['iefer', 'Kiefer tiefer schiefer *Käfer']
  ]);

  ort('wk_he07b', ['Die Steinpilze', 'die Steinpilze', 'zu den Steinpilzen', 'den Steinpilzen'], 1, '#8a6a46', { praep: 4, wortsuche: 2 },
    'Unter den Tannen wachsen dicke Steinpilze mit braunen Hüten. Ein Eichhörnchen sitzt daneben, und ein Reh schaut zwischen den Stämmen hervor. Wir schauen genau, wo jemand ist, und suchen Wörter im Buchstabenfeld.',
    ['Such einen Baum mit weichem Moos am Stamm. Auf welcher Seite wächst es?', 'Schau unter eine Tanne. Was liegt dort auf dem Boden?', 'Halte Ausschau nach einem Eichhörnchen oder einem Reh.', 'Riech am Waldboden. Wie duftet er?'],
    ['Leg einen Stein auf, unter und neben ein Blatt.', 'Versteck ein kleines Spielzeug hinter, vor oder zwischen zwei Dingen und lass es suchen.', 'Mal einen Steinpilz mit einem dicken Stiel und einem braunen Hut.'],
    'Dicke Steinpilze mit braunen Hüten auf grünem Moos unter zwei Tannen, daneben ein Eichhörnchen und ein Reh.');
  add('wk_he07b', 'praep', 1, [
    ['Der Pilz steht unter der Tanne.', '🍄', 'Pilz', '🌲', 'Tanne', 'unter', 'unter auf neben'],
    ['Die Schnecke sitzt auf dem Pilz.', '🐌', 'Schnecke', '🍄', 'Pilz', 'auf', 'auf unter neben'],
    ['Das Reh steht neben der Tanne.', '🦌', 'Reh', '🌲', 'Tanne', 'neben', 'neben auf unter'],
    ['Das Blatt liegt im Korb.', '🍂', 'Blatt', '🧺', 'Korb', 'in', 'in neben auf'],
    ['Das Eichhörnchen sitzt vor dem Baum.', '🐿️', 'Eichhörnchen', '🌳', 'Baum', 'vor', 'vor auf unter']
  ]);
  add('wk_he07b', 'praep', 2, [
    ['Das Eichhörnchen versteckt sich hinter der Tanne.', '🐿️', 'Eichhörnchen', '🌲', 'Tanne', 'hinter', 'hinter vor auf'],
    ['Ein Käfer krabbelt unter dem Pilz.', '🐞', 'Käfer', '🍄', 'Pilz', 'unter', 'unter auf hinter'],
    ['Die Wolke schwebt über dem Wald.', '☁️', 'Wolke', '🌲', 'Wald', 'über', 'über unter neben'],
    ['Der Pilz wächst zwischen den Tannen.', '🍄', 'Pilz', '🌲', 'Tanne', 'zwischen', 'zwischen auf vor'],
    ['Der Igel liegt im Laub.', '🦔', 'Igel', '🍂', 'Laub', 'in', 'in auf hinter']
  ]);
  add('wk_he07b', 'praep', 3, [
    ['Das Reh hat etwas gehört. Es bleibt hinter dem dicken Baum stehen.', '🦌', 'Reh', '🌳', 'Baum', 'hinter', 'hinter neben vor'],
    ['Eine Schnecke kriecht langsam den Pilz hinauf. Jetzt sitzt sie oben auf dem Hut.', '🐌', 'Schnecke', '🍄', 'Pilz', 'auf', 'auf unter neben'],
    ['Der Förster stellt seinen Korb ab. Der Korb steht nun direkt vor der Tanne.', '🧺', 'Korb', '🌲', 'Tanne', 'vor', 'vor hinter auf'],
    ['Ein Vogel fliegt hoch über die Pilze hinweg. Er sucht einen Platz für die Nacht.', '🐦', 'Vogel', '🍄', 'Pilz', 'über', 'über unter zwischen'],
    ['Der Fuchs ist müde. Er rollt sich neben dem alten Baum zusammen.', '🦊', 'Fuchs', '🌳', 'Baum', 'neben', 'neben auf in']
  ]);
  add('wk_he07b', 'wortsuche', 1, [['PILZ MOOS', '🍄 🌿'], ['REH HUT', '🦌 🎩'], ['WALD ZWERG', '🌲 🧙'], ['IGEL LAUB', '🦔 🍂'], ['FUCHS AST', '🦊 🌿']]);
  add('wk_he07b', 'wortsuche', 2, [['PILZ MOOS TANNE', '🍄 🌿 🌲'], ['REH FUCHS IGEL', '🦌 🦊 🦔'], ['KORB HUT STIEL', '🧺 🎩 🍄'], ['WALD BAUM BLATT', '🌲 🌳 🍃'], ['REGEN NEBEL WIND', '🌧️ 🌫️ 🌬️']]);
  add('wk_he07b', 'wortsuche', 3, [['PILZE STIELE HÜTE', '', 6], ['TANNEN FICHTE MOOS', '', 6], ['FUCHS DACHS MARDER IGEL', '', 6], ['ZWERGE KORB MESSER', '', 6], ['RINDE ZAPFEN NADEL', '', 6]]);

  ort('wk_he07c', ['Der Pilzkorb', 'den Pilzkorb', 'zum Pilzkorb', 'dem Pilzkorb'], 3, '#a07850', { rf: 4, minibuch: 2 },
    'Am Waldweg wartet der Förster mit seinem Korb. Er kennt jeden Pilz und sagt: „Pilze sammeln wir nur mit jemandem, der sich gut auskennt.“ Wir prüfen, ob ein Satz stimmt, und lesen kleine Bücher aus dem Wald.',
    ['Geh mit einem Erwachsenen in den Wald und zähl, wie viele verschiedene Pilze ihr seht. Pflückt sie nicht.', 'Such einen Pilz und schau vorsichtig unter seinen Hut. Siehst du feine Blätter oder kleine Röhren?', 'Hör im Wald genau hin. Was raschelt?', 'Such einen schmalen Pfad, den die Tiere gehen.'],
    ['Flicht aus Gras oder Papierstreifen einen kleinen Korb.', 'Leg Blätter, Zapfen und Nüsse in einen Korb und ordne sie.', 'Mal einen Pilz von unten mit vielen feinen Strichen.'],
    'Ein Waldweg mit einem Weidenkorb, daneben der Förster mit grünem Hut und ein Kind, ringsum helle Pilze und rotes Laub.');
  add('wk_he07c', 'rf', 1, [
    ['Ein Pilz hat einen Hut.', 1], ['Pilze wachsen im Wald.', 1], ['Der Fliegenpilz ist rot.', 1],
    ['Ein Pilz kann laufen.', 0, 'Ein Pilz steht still an seinem Platz.'],
    ['Der Korb ist aus Eis.', 0, 'Der Korb ist aus Weide geflochten.'],
    ['Der Fuchs hat Flügel.', 0, 'Der Fuchs hat vier Beine.']
  ]);
  add('wk_he07c', 'rf', 2, [
    ['Den Fliegenpilz darf man nicht essen.', 1, 'Der Fliegenpilz ist giftig.'],
    ['Nach dem Regen wachsen viele Pilze.', 1],
    ['Pilze sammelt man mit jemandem, der sich auskennt.', 1],
    ['Pilze wachsen am liebsten im heißen Sand.', 0, 'Pilze mögen es feucht und schattig.'],
    ['Der Steinpilz hat einen blauen Hut.', 0, 'Der Steinpilz hat einen braunen Hut.'],
    ['Im Herbst gibt es im Wald keine Pilze.', 0, 'Gerade im Herbst wachsen viele Pilze.']
  ]);
  add('wk_he07c', 'rf', 3, [
    ['Unter der Erde hat ein Pilz ein feines Geflecht aus Fäden.', 1, 'Dieses Geflecht ist oft viel größer als der Pilz, den wir sehen.'],
    ['Viele Tiere fressen Pilze, zum Beispiel Schnecken und Eichhörnchen.', 1],
    ['Wer einen Pilz nicht kennt, kann ihn ruhig probieren.', 0, 'Unbekannte Pilze isst man nie. Manche sind sehr giftig.'],
    ['Pilze brauchen viel Sonne, sonst können sie nicht wachsen.', 0, 'Pilze brauchen kein Sonnenlicht. Sie mögen es feucht und schattig.'],
    ['Ein Fliegenpilz ist rot und hat weiße Tupfen.', 1],
    ['Der Förster schneidet die Pilze ab, damit das Geflecht in der Erde heil bleibt.', 1]
  ]);
  add('wk_he07c', 'minibuch', 1, [
    ['Der Pilz', '🍄', ['Im Wald steht ein Pilz.', 'Er hat einen Hut.', 'Der Hut ist rot.'], 'Wie ist der Hut?', 'rot', 'blau', 'grün'],
    ['Die Schnecke', '🐌', ['Die Schnecke ist am Pilz.', 'Sie ist sehr langsam.', 'Sie hat Hunger.'], 'Wo ist die Schnecke?', 'am Pilz', 'im Haus', 'am See'],
    ['Der Korb', '🧺', ['Opa hat einen Korb.', 'Er geht in den Wald.', 'Der Korb wird voll.'], 'Wer hat einen Korb?', 'Opa', 'Oma', 'der Fuchs'],
    ['Regen', '🌧️', ['Es regnet im Wald.', 'Der Boden ist nass.', 'Bald wachsen Pilze.'], 'Was wächst bald?', 'Pilze', 'Äpfel', 'Rosen']
  ]);
  add('wk_he07c', 'minibuch', 2, [
    ['Mit dem Förster', '🌲', ['Der Förster kennt jeden Pilz im Wald.', 'Er zeigt {name} einen dicken Steinpilz.', 'Den Fliegenpilz lassen sie stehen.', 'Er ist schön, aber giftig.'], 'Welchen Pilz lassen sie stehen?', 'den Fliegenpilz', 'den Steinpilz', 'den Pfifferling'],
    ['Das Eichhörnchen', '🐿️', ['Das Eichhörnchen findet einen kleinen Pilz.', 'Es trägt ihn auf einen Ast.', 'Dort lässt es ihn in der Sonne trocknen.'], 'Wohin trägt es den Pilz?', 'auf einen Ast', 'in ein Loch', 'in den Bach'],
    ['Der Pilzkorb', '🧺', ['Im Korb liegt Moos.', 'Darauf legt der Förster die Pilze.', 'So werden sie nicht gedrückt.'], 'Was liegt unten im Korb?', 'Moos', 'Sand', 'Papier'],
    ['Pilzsuppe', '🍲', ['Am Abend kocht der Förster eine Suppe.', 'Er schneidet die Pilze klein.', 'Die ganze Hütte duftet nach Wald.'], 'Wonach duftet die Hütte?', 'nach Wald', 'nach Kuchen', 'nach Fisch']
  ]);
  add('wk_he07c', 'minibuch', 3, [
    ['Die Pilzregel', '🍄', ['Bevor sie losgehen, sagt der Förster eine Regel: Wir essen nur Pilze, die wir ganz sicher kennen.', 'Im Wald finden sie viele Pilze mit gelben, braunen und roten Hüten.', 'Einen Pilz kennt der Förster nicht. Er lässt ihn stehen und malt ihn nur in sein Heft.'], 'Was macht der Förster mit dem fremden Pilz?', 'Er lässt ihn stehen.', 'Er nimmt ihn mit.', 'Er isst ihn sofort.'],
    ['Der Hexenring', '⭕', ['Auf einer Lichtung stehen viele kleine Pilze in einem Kreis.', 'Früher sagten die Leute, dort hätten in der Nacht Hexen getanzt.', 'Der Förster lächelt. Er weiß, dass das Geflecht unter der Erde in einem Kreis wächst.'], 'Was wächst unter der Erde im Kreis?', 'das Geflecht', 'eine Wurzel', 'ein Regenwurm'],
    ['Pilze trocknen', '🧵', ['Zu Hause schneidet der Förster die Steinpilze in dünne Scheiben.', 'Mit Nadel und Faden fädelt {name} sie zu einer langen Kette auf.', 'Die Kette hängt über dem Ofen, bis die Pilze trocken und leicht sind.'], 'Wo hängt die Pilzkette?', 'über dem Ofen', 'am Fenster', 'im Keller'],
    ['Die Schnecke und der Pilz', '🐌', ['Eine Weinbergschnecke kriecht über einen Pilz und frisst ein kleines Loch hinein.', '{name} möchte sie wegnehmen, aber der Förster schüttelt den Kopf.', '„Der Wald gehört allen Tieren“, sagt er. „Wir nehmen nur, was wir brauchen.“'], 'Was frisst die Schnecke?', 'ein Loch in den Pilz', 'ein Blatt', 'eine Beere']
  ]);

  ort('wk_he07d', ['Der Moosstumpf', 'den Moosstumpf', 'zum Moosstumpf', 'dem Moosstumpf'], 5, '#6f7f4a', { silben: 3, weg: 3 },
    'Auf einem alten Baumstumpf wächst weiches Moos. Daneben stehen helle Pilze, oben ruht eine Schnecke, und ein Igel schnuppert im Laub. Wir legen Wörter aus Silben und lesen, welchen Weg die Tiere nehmen.',
    ['Such einen alten Baumstumpf und zähl die Ringe, so weit du kannst.', 'Streich mit der Hand über Moos. Ist es nass oder trocken?', 'Such ein leeres Schneckenhaus.', 'Folge einem Waldweg bis zur nächsten Kreuzung und merk dir, woran du vorbeikommst.'],
    ['Leg ein Stück Moos auf einen Teller und sprüh etwas Wasser darauf.', 'Klatsch das Wort Baum-stumpf in Silben. Findest du ein Wort mit drei Silben?', 'Bau aus Moos, Zapfen und Steinen einen kleinen Wald auf einem Brett.'],
    'Ein alter Baumstumpf mit grünem Moos, oben eine Schnecke, daneben ein Igel und helle Pilze, im Hintergrund Tannen.');
  add('wk_he07d', 'silben', 1, [['Pil|ze', '🍄'], ['I|gel', '🦔'], ['Schne|cke', '🐌'], ['Tan|ne', '🌲'], ['Ra|be', '🐦'], ['Bie|ne', '🐝']]);
  add('wk_he07d', 'silben', 2, [['Eich|hörn|chen', '🐿️'], ['Fle|der|maus', '🦇'], ['Baum|stumpf', '🌳'], ['Tan|nen|zap|fen', '🌲'], ['Stein|pilz', '🍄'], ['Spin|nen|netz', '🕸️']]);
  add('wk_he07d', 'silben', 3, [['Flie|gen|pilz', '🍄', 'gel'], ['Schne|cken|haus', '🐌', 'cke'], ['Wald|bo|den', '🍂', 'ben'], ['Pilz|samm|ler', '🧺', 'mel'], ['Moos|pols|ter', '🌿', 'ster'], ['Förs|ter|hut', '🎩', 'tor']]);
  add('wk_he07d', 'weg', 1, [
    ['Geh zum Igel. Dann geh zur Tanne.', ['igel 🦔 Igel', 'tanne 🌲 Tanne', 'pilz 🍄 Pilz', 'reh 🦌 Reh'], 'igel tanne'],
    ['Geh zum Pilz. Dann geh zum Moos.', ['pilz 🍄 Pilz', 'moos 🌿 Moos', 'fuchs 🦊 Fuchs', 'korb 🧺 Korb'], 'pilz moos'],
    ['Lauf zum Reh und dann zum Bach.', ['reh 🦌 Reh', 'bach 🏞️ Bach', 'igel 🦔 Igel', 'tanne 🌲 Tanne'], 'reh bach'],
    ['Geh zur Schnecke. Dann geh zum Korb.', ['schnecke 🐌 Schnecke', 'korb 🧺 Korb', 'pilz 🍄 Pilz', 'laub 🍂 Laub'], 'schnecke korb'],
    ['Geh zum Laub. Dann geh zum Fuchs.', ['laub 🍂 Laub', 'fuchs 🦊 Fuchs', 'moos 🌿 Moos', 'reh 🦌 Reh'], 'laub fuchs']
  ]);
  add('wk_he07d', 'weg', 2, [
    ['Geh erst zur Tanne, dann zum Moos und dann zum Igel.', ['tanne 🌲 Tanne', 'moos 🌿 Moos', 'igel 🦔 Igel', 'pilz 🍄 Pilz', 'bach 🏞️ Bach'], 'tanne moos igel'],
    ['Die Schnecke kriecht zuerst zum Pilz. Danach kriecht sie ins Laub und zum Moos.', ['pilz 🍄 Pilz', 'laub 🍂 Laub', 'moos 🌿 Moos', 'reh 🦌 Reh', 'korb 🧺 Korb'], 'pilz laub moos'],
    ['Lauf zum Korb, dann zur Hütte und dann zum Bach.', ['korb 🧺 Korb', 'huette 🏠 Hütte', 'bach 🏞️ Bach', 'fuchs 🦊 Fuchs', 'tanne 🌲 Tanne'], 'korb huette bach'],
    ['Der Igel sucht Futter. Er läuft zum Laub, dann zur Eiche und dann zum Pilz.', ['laub 🍂 Laub', 'eiche 🌳 Eiche', 'pilz 🍄 Pilz', 'bach 🏞️ Bach', 'reh 🦌 Reh'], 'laub eiche pilz'],
    ['Geh vom Bach zum Reh und dann weiter zur Tanne.', ['bach 🏞️ Bach', 'reh 🦌 Reh', 'tanne 🌲 Tanne', 'moos 🌿 Moos', 'korb 🧺 Korb'], 'bach reh tanne']
  ]);
  add('wk_he07d', 'weg', 3, [
    ['Der Förster sucht Steinpilze. Er geht zuerst zu den Tannen und dann zum Moos. Zum Bach geht er heute nicht, sondern gleich weiter zur Hütte.', ['tanne 🌲 Tannen', 'moos 🌿 Moos', 'bach 🏞️ Bach', 'huette 🏠 Hütte', 'fuchs 🦊 Fuchs', 'pilz 🍄 Pilz'], 'tanne moos huette'],
    ['Bevor du zum Korb gehst, schau beim Igel vorbei. Danach gehst du zur Eiche, und zuletzt wartest du an der Hütte.', ['korb 🧺 Korb', 'igel 🦔 Igel', 'eiche 🌳 Eiche', 'huette 🏠 Hütte', 'reh 🦌 Reh', 'laub 🍂 Laub'], 'igel korb eiche huette'],
    ['Das Eichhörnchen hat eine Nuss im Moos versteckt. Es holt sie und trägt sie zur Eiche. Dann klettert es nicht auf die Tanne, sondern springt hinunter ins Laub.', ['moos 🌿 Moos', 'eiche 🌳 Eiche', 'tanne 🌲 Tanne', 'laub 🍂 Laub', 'pilz 🍄 Pilz', 'bach 🏞️ Bach'], 'moos eiche laub'],
    ['Der Fuchs schleicht leise am Bach entlang. Er bleibt kurz beim Pilz stehen und verschwindet dann hinter der großen Tanne.', ['bach 🏞️ Bach', 'pilz 🍄 Pilz', 'tanne 🌲 Tanne', 'huette 🏠 Hütte', 'moos 🌿 Moos', 'korb 🧺 Korb'], 'bach pilz tanne'],
    ['Hol zuerst den Korb. Geh dann zu den Pilzen und danach zur Hütte des Försters. Zum Schluss bringst du dem Reh eine Kastanie.', ['korb 🧺 Korb', 'pilz 🍄 Pilze', 'huette 🏠 Hütte', 'reh 🦌 Reh', 'bach 🏞️ Bach', 'tanne 🌲 Tanne'], 'korb pilz huette reh']
  ]);
  kapitel('wk_he07k1', 0, 'Mit dem Förster im Wald', 'Nach einer regnerischen Nacht riecht der Wald nach Moos und Erde. Der Förster nimmt {name} und den Hofhund mit auf seinen Weg. Unter den Tannen stehen dicke Steinpilze mit braunen Hüten. „Die kenne ich gut“, sagt der Förster und schneidet einen ab. Ein Stück weiter leuchtet ein Kreis aus Fliegenpilzen. {name} möchte einen anfassen, aber der Förster schüttelt sanft den Kopf. „Den lassen wir stehen“, sagt er. „Er ist giftig, und er ist der Schmuck des Waldes.“ So gehen sie leise weiter, und bald liegen im Korb drei Pilze auf weichem Moos.');
  kapitel('wk_he07k2', 4, 'Der Igel am Moosstumpf', 'Am Rand der Lichtung steht ein alter Baumstumpf voller Moos. Daneben schnuppert ein kleiner Igel im Laub. Ob das der Igel von der Apfelwiese ist? {name} glaubt ganz fest daran. Er ist rund geworden, aber für den Winter braucht er noch mehr Futter. Der Förster hebt ein Stück Rinde an, und darunter krabbeln Käfer. Der Igel schmatzt zufrieden und verschwindet dann im Laub. Auf dem Heimweg trägt {name} den Korb ganz allein. Zu Hause fädeln sie die Pilze auf einen Faden und hängen sie zum Trocknen über den Ofen.');
})(window.L = window.L || {});
