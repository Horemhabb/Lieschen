/* Lieschen – Herbstwoche 11 (10. bis 16. November): Sankt Martin, Laternen und Teilen. Eigene IIFE, Helfer wie in herbst_00_basis.js. */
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
     Woche 11 (10.–16. November): Sankt Martin – Laternen und Teilen (Martini 11.11.)
     ==================================================================== */
  woche(11, 'Sankt Martin: Laternen und Teilen', '#5a5f7e', {
    gruss: 'Diese Woche ist Sankt Martin. Am Abend ziehen die Laternen leuchtend durch das Dorf. Hol deine Laterne, wir gehen mit!',
    vorschau: 'Bald ist Sankt Martin. Dann leuchten die Laternen, und am Feuer wird geteilt.',
    spruch: ['Mein Licht ist klein, die Nacht ist groß,', 'ich trag es sacht und lass nicht los.', 'Und wer im Dunkeln friert allein,', 'dem soll mein Licht ein Mantel sein.'],
    fund: { e: '🏮', t: 'Kleine Laterne' },
    szene: 'Ein Martinsabend unter Mondsichel und Sternen. Vorn ziehen Kinder mit leuchtenden runden Laternen über die Wiese. In der Mitte reitet Sankt Martin mit rotem Mantel auf einem weißen Pferd, ein Kind mit Laterne geht neben ihm, daneben steht ein Haus mit hellen Fenstern. Beim kahlen Baum sitzt ein armer Mann an einem kleinen Feuer, eine Decke und Wolle liegen bereit. Hinten brennt das Martinsfeuer, daneben eine Gans, ein Korb und ein Kind mit Laterne.'
  });

  ort('wk_he11a', ['Der Laternenzug', 'den Laternenzug', 'zum Laternenzug', 'dem Laternenzug'], 0, '#c98f4a', { weg: 3, reim: 4 },
    'Die Kinder stellen sich in einer Reihe auf. Jede Laterne leuchtet anders: rund wie der Mond, gelb wie die Sonne, mit Sternen aus Papier. Hier lesen wir, welchen Weg der Zug nimmt, und hören auf Reime, so wie in den Laternenliedern.',
    ['Geh am Abend mit einer Laterne oder Taschenlampe ein Stück durch den Garten.', 'Schau in den Abendhimmel. Siehst du den Mond oder einen Stern?', 'Sing draußen leise ein Lied, das du kennst.', 'Geh ganz langsam und vorsichtig, als ob du ein kleines Licht trägst.'],
    ['Schneide aus Papier einen Stern, einen Mond und eine Sonne.', 'Halte eine Taschenlampe hinter ein Blatt Papier und schau, wie es leuchtet.', 'Kleb mit einem Erwachsenen buntes Seidenpapier auf ein Glas, und schon hast du ein Windlicht.'],
    'Kinder mit leuchtenden runden Laternen auf einer Wiese bei Nacht, am Wegrand steht eine kleine Laterne.');
  add('wk_he11a', 'weg', 1, [
    ['Geh zum Tor. Dann geh zum Baum.', ['tor 🚪 Tor', 'baum 🌳 Baum', 'haus 🏠 Haus', 'pferd 🐎 Pferd'], 'tor baum'],
    ['Geh zum Pferd. Dann geh zum Feuer.', ['pferd 🐎 Pferd', 'feuer 🔥 Feuer', 'tor 🚪 Tor', 'bank 🪑 Bank'], 'pferd feuer'],
    ['Lauf zum Brunnen. Dann lauf zum Haus.', ['brunnen ⛲ Brunnen', 'haus 🏠 Haus', 'baum 🌳 Baum', 'tor 🚪 Tor'], 'brunnen haus'],
    ['Geh zur Oma. Dann geh zur Bank.', ['oma 👵 Oma', 'bank 🪑 Bank', 'feuer 🔥 Feuer', 'haus 🏠 Haus'], 'oma bank']
  ]);
  add('wk_he11a', 'weg', 2, [
    ['Der Zug geht erst zum Tor, dann zur Kirche und dann zum Feuer.', ['tor 🚪 Tor', 'kirche ⛪ Kirche', 'feuer 🔥 Feuer', 'brunnen ⛲ Brunnen', 'muehle ⚙️ Mühle'], 'tor kirche feuer'],
    ['Lauf zuerst zum Brunnen. Danach gehst du zur Brücke und zum Pferd.', ['brunnen ⛲ Brunnen', 'bruecke 🌉 Brücke', 'pferd 🐎 Pferd', 'haus 🏠 Haus', 'baum 🌳 Baum'], 'brunnen bruecke pferd'],
    ['Hol deine Laterne im Haus. Geh dann zum Baum und zur Wiese.', ['haus 🏠 Haus', 'baum 🌳 Baum', 'wiese 🌼 Wiese', 'tor 🚪 Tor', 'feuer 🔥 Feuer'], 'haus baum wiese'],
    ['Hol zuerst die Oma ab. Geht dann zusammen zur Mühle und über die Brücke.', ['oma 👵 Oma', 'muehle ⚙️ Mühle', 'bruecke 🌉 Brücke', 'tor 🚪 Tor', 'kirche ⛪ Kirche'], 'oma muehle bruecke']
  ]);
  add('wk_he11a', 'weg', 3, [
    ['Bevor der Zug zur Kirche zieht, geht er einmal am Brunnen vorbei. Nach der Kirche wartet das Feuer.', ['kirche ⛪ Kirche', 'brunnen ⛲ Brunnen', 'feuer 🔥 Feuer', 'tor 🚪 Tor', 'muehle ⚙️ Mühle', 'haus 🏠 Haus'], 'brunnen kirche feuer'],
    ['Sankt Martin reitet voraus zum Stadttor, und die Kinder folgen ihm. Danach ziehen alle über die Brücke zum Feuer.', ['tor 🚪 Stadttor', 'bruecke 🌉 Brücke', 'feuer 🔥 Feuer', 'kirche ⛪ Kirche', 'brunnen ⛲ Brunnen', 'wiese 🌼 Wiese'], 'tor bruecke feuer'],
    ['Die Laternen sind angezündet. Geht nicht gleich zur Wiese, sondern zuerst zum Brunnen. Von dort lauft ihr zur Linde und erst dann zur Wiese.', ['brunnen ⛲ Brunnen', 'linde 🌳 Linde', 'wiese 🌼 Wiese', 'tor 🚪 Tor', 'haus 🏠 Haus'], 'brunnen linde wiese'],
    ['Am Ende des Abends bringst du deine Laterne nach Hause. Du läufst vom Feuer über die Brücke, am Brunnen vorbei bis zur Haustür.', ['feuer 🔥 Feuer', 'bruecke 🌉 Brücke', 'brunnen ⛲ Brunnen', 'haus 🏠 Haustür', 'kirche ⛪ Kirche', 'muehle ⚙️ Mühle'], 'feuer bruecke brunnen haus']
  ]);
  add('wk_he11a', 'reim', 1, [
    ['acht', 'Nacht lacht sacht *Licht'],
    ['and', 'Hand Sand Band *Hund'],
    ['ern', 'Stern fern gern *Sturm'],
    ['ut', 'Hut Mut gut *Hand'],
    ['icht', 'Licht nicht dicht *Loch']
  ]);
  add('wk_he11a', 'reim', 2, [
    ['erne', 'Laterne Sterne Kerne *Lampe'],
    ['eiten', 'reiten gleiten streiten *retten'],
    ['eilen', 'teilen eilen heilen *tauschen'],
    ['ingen', 'singen klingen springen *sagen'],
    ['ecke', 'Decke Ecke Schnecke *Dach']
  ]);
  add('wk_he11a', 'reim', 3, [
    ['ieren', 'frieren verlieren spazieren *spüren'],
    ['ichter', 'Lichter Dichter Gesichter *Lieder'],
    ['eiter', 'Reiter weiter heiter *Ritter'],
    ['erzen', 'Kerzen Herzen Schmerzen *Kirschen'],
    ['ärmen', 'wärmen schwärmen lärmen *wandern']
  ]);

  ort('wk_he11b', ['Sankt Martin', 'Sankt Martin', 'zu Sankt Martin', 'Sankt Martin'], 1, '#a8423a', { folge: 3, tu: 3 },
    'Auf einem weißen Pferd reitet Sankt Martin durch die Nacht. Sein roter Mantel leuchtet im Laternenlicht. Hier bringen wir seine Geschichte in die richtige Reihenfolge und tun, was die Sätze sagen.',
    ['Geh draußen ein paar Schritte wie ein Pferd: erst im Schritt, dann im Trab.', 'Such etwas Rotes, das so leuchtet wie ein Mantel.', 'Wenn du am Abend jemanden mit Laterne siehst, wink ihm zu.', 'Lauf eine große Runde und denk dabei an jemanden, dem du gern etwas schenken würdest.'],
    ['Leg dir eine Decke um die Schultern wie einen Mantel und geh damit durch das Zimmer.', 'Falte ein Tuch einmal in der Mitte. Jetzt hat es zwei Hälften.', 'Klopf mit den Händen auf die Knie wie Pferdehufe: klapp, klapp, klapp.'],
    'Sankt Martin mit rotem Mantel und Helm auf einem weißen Pferd, ein Kind mit Laterne geht neben ihm.');
  add('wk_he11b', 'folge', 1, [
    ['Martin reitet los.', 'Er sieht einen Mann.', 'Er teilt den Mantel.'],
    ['Das Kind holt die Laterne.', 'Mama macht das Licht an.', 'Das Kind geht los.'],
    ['Es wird dunkel.', 'Die Laternen leuchten.', 'Alle singen ein Lied.'],
    ['Wir backen eine Brezel.', 'Wir brechen sie in zwei Teile.', 'Wir essen sie zusammen.']
  ]);
  add('wk_he11b', 'folge', 2, [
    ['Martin reitet durch die kalte Nacht.', 'Am Tor sitzt ein armer Mann.', 'Der Mann friert, er hat keinen Mantel.', 'Martin teilt seinen Mantel mit dem Schwert.'],
    ['Wir schneiden Papier für eine Laterne.', 'Dann kleben wir bunte Sterne darauf.', 'Zum Schluss kommt ein Licht hinein.'],
    ['Der Laternenzug beginnt an der Kirche.', 'Sankt Martin reitet voraus.', 'Die Kinder folgen mit ihren Laternen.', 'Am Ende brennt ein großes Feuer.'],
    ['Das Pferd steht im Stall.', 'Martin legt ihm den Sattel auf.', 'Dann steigt er hinauf.', 'Langsam reiten sie ins Dorf.']
  ]);
  add('wk_he11b', 'folge', 3, [
    ['Es war ein kalter Abend, und Schnee lag auf dem Weg.', 'Am Stadttor saß ein Bettler, der vor Kälte zitterte.', 'Viele Leute gingen vorbei, doch Martin hielt sein Pferd an.', 'Er nahm sein Schwert und teilte seinen Mantel in zwei Hälften.', 'Eine Hälfte legte er dem frierenden Mann um die Schultern.'],
    ['Am Nachmittag knetet die Bäuerin einen süßen Teig.', 'Sie formt daraus kleine Männchen mit Rosinenaugen.', 'Im heißen Ofen werden sie goldbraun.', 'Am Abend verteilt sie die Weckmänner am Feuer.'],
    ['Zuerst schneiden wir aus Pappe einen Kreis aus.', 'Danach bekleben wir ihn mit buntem Seidenpapier.', 'Dann hängt ein Erwachsener eine kleine Lampe hinein.', 'Jetzt leuchtet die Laterne in allen Farben.'],
    ['Der Laternenzug kommt am Martinsfeuer an.', 'Alle stellen sich im Kreis um die Flammen.', 'Sie singen noch einmal ihr Lied.', 'Dann gehen die Kinder müde und froh nach Hause.']
  ]);
  add('wk_he11b', 'tu', 1, [
    ['Tipp auf die Laterne.', ['laterne 🏮 Laterne', 'kerze 🕯️ Kerze', 'mond 🌙 Mond'], 'laterne'],
    ['Tipp auf das Pferd.', ['pferd 🐎 Pferd', 'kuh 🐄 Kuh', 'hund 🐕 Hund'], 'pferd'],
    ['Leg den Mantel auf den Mann.', ['mantel 🧥 Mantel', 'hut 🎩 Hut'], 'mantel', ['mann 🧔 Mann', 'pferd 🐎 Pferd'], 'mann'],
    ['Tipp auf den Mond.', ['mond 🌙 Mond', 'stern ⭐ Stern', 'sonne ☀️ Sonne'], 'mond'],
    ['Gib dem Pferd eine Möhre.', ['moehre 🥕 Möhre', 'brot 🍞 Brot'], 'moehre', ['pferd 🐎 Pferd', 'gans 🦢 Gans'], 'pferd']
  ]);
  add('wk_he11b', 'tu', 2, [
    ['Leg die Brezel in den Korb.', ['brezel 🥨 Brezel', 'apfel 🍎 Apfel', 'kerze 🕯️ Kerze'], 'brezel', ['korb 🧺 Korb', 'topf 🍲 Topf'], 'korb'],
    ['Der Mann friert. Gib ihm den Schal.', ['schal 🧣 Schal', 'ball ⚽ Ball', 'buch 📖 Buch'], 'schal', ['mann 🧔 Mann', 'pferd 🐎 Pferd'], 'mann'],
    ['Martin braucht sein Schwert. Tipp darauf.', ['schwert 🗡️ Schwert', 'schild 🛡️ Schild', 'stiefel 👢 Stiefel'], 'schwert'],
    ['Stell die Kerze in die Laterne.', ['kerze 🕯️ Kerze', 'apfel 🍎 Apfel'], 'kerze', ['laterne 🏮 Laterne', 'korb 🧺 Korb'], 'laterne'],
    ['Tipp auf das Tier, auf dem Martin reitet.', ['pferd 🐎 Pferd', 'gans 🦢 Gans', 'hund 🐕 Hund'], 'pferd']
  ]);
  add('wk_he11b', 'tu', 3, [
    ['Martin teilt seinen Mantel. Leg die eine Hälfte zum Bettler.', ['mantel 🧥 Mantelhälfte', 'schwert 🗡️ Schwert'], 'mantel', ['bettler 🧔 Bettler', 'pferd 🐎 Pferd'], 'bettler'],
    ['Nach dem Umzug sind alle hungrig. Leg die Brezel nicht in den Korb, sondern auf den Teller.', ['brezel 🥨 Brezel', 'apfel 🍎 Apfel'], 'brezel', ['korb 🧺 Korb', 'teller 🍽️ Teller'], 'teller'],
    ['Es ist schon dunkel, und der Weg ist schmal. Tipp auf das, was dir den Weg zeigt.', ['laterne 🏮 Laterne', 'ball ⚽ Ball', 'muetze 🧢 Mütze'], 'laterne'],
    ['Das Pferd hat einen langen Weg hinter sich und ist durstig. Bring ihm Wasser.', ['wasser 💧 Wasser', 'heu 🌾 Heu'], 'wasser', ['pferd 🐎 Pferd', 'gans 🦢 Gans'], 'pferd'],
    ['Der Bettler zittert am Tor. Was wärmt ihn am besten? Tipp darauf.', ['mantel 🧥 Mantel', 'eis 🍦 Eis', 'schirm ☂️ Schirm'], 'mantel']
  ]);

  ort('wk_he11c', ['Der Bettler', 'den Bettler', 'zum Bettler', 'dem Bettler'], 3, '#7d6b5d', { wortfamilie: 3, bild: 4 },
    'Unter dem kahlen Baum sitzt ein armer Mann an einem kleinen Feuer. Ihm ist kalt. Neben ihm liegen eine Decke und ein Knäuel Wolle. Hier sammeln wir Wörter, die zu einer Familie gehören, und lesen Sätze zu Bildern.',
    ['Geh hinaus und spür die kalte Abendluft im Gesicht. Wo wird dir zuerst kalt?', 'Such zwei schöne Blätter und schenk eines davon jemandem.', 'Sammle trockene Zweige für ein Feuer, das nur ein Erwachsener anzündet.', 'Schau, wer im Winter draußen friert: ein Vogel, eine Katze? Was könnte ihm helfen?'],
    ['Teil einen Apfel oder ein Brot mit jemandem, den du magst.', 'Wickle dich in eine Decke und spür, wie langsam die Wärme kommt.', 'Wickle Wolle zu einem kleinen Knäuel.'],
    'Ein armer Mann sitzt unter einem kahlen Baum an einem kleinen Feuer, neben ihm eine Decke und ein Knäuel Wolle.');
  add('wk_he11c', 'wortfamilie', 1, [
    ['teil', '🍞', 'teilen Teil teilt', 'Teig'],
    ['licht', '🕯️', 'Licht Lichter Kerzenlicht', 'Lied'],
    ['frier', '🥶', 'frieren friert erfrieren', 'Frisur'],
    ['mantel', '🧥', 'Mantel Mäntel Wintermantel', 'Mandel'],
    ['feuer', '🔥', 'Feuer feurig Lagerfeuer', 'Feder']
  ]);
  add('wk_he11c', 'wortfamilie', 2, [
    ['schenk', '🎁', 'schenken Geschenk verschenken', 'Schinken'],
    ['reit', '🐎', 'reiten Reiter ausreiten', 'Reis'],
    ['leucht', '🏮', 'leuchten Leuchte Leuchtturm', 'Leute'],
    ['dank', '🙏', 'danken Dank dankbar', 'Tank'],
    ['brot', '🍞', 'Brot Brötchen Brotkorb', 'Boot']
  ]);
  add('wk_he11c', 'wortfamilie', 3, [
    ['teil', '🍞', 'teilen verteilen Anteil Gegenteil', 'Teig Pfeil'],
    ['kalt', '❄️', 'kalt Kälte erkalten eiskalt', 'Kalb halt'],
    ['wärm', '🔥', 'wärmen Wärme aufwärmen Wärmflasche', 'Würmer warten'],
    ['hell', '🏮', 'hell Helligkeit erhellen hellblau', 'Held Hefe'],
    ['nacht', '🌙', 'Nacht nächtlich Mitternacht Nachtlicht', 'Nachbar nachher']
  ]);
  add('wk_he11c', 'bild', 1, [
    ['Der Mann sitzt am Feuer.', '🧔🔥', '🧔🌊', '👧🔥'],
    ['Martin reitet.', '🏇', '🚲', '🏊'],
    ['Der Mond scheint.', '🌙', '☀️', '⭐'],
    ['Das Kind hat eine Laterne.', '🧒🏮', '🧒🎈', '🐕🏮'],
    ['Der Mann bekommt einen Mantel.', '🧔🧥', '🧔🎩', '🧒🧥']
  ]);
  add('wk_he11c', 'bild', 2, [
    ['Ein Mann friert unter dem Baum.', '🥶🌳', '🥵🌳', '🥶🏠'],
    ['Martin teilt den Mantel mit dem Schwert.', '🧥🗡️', '🧥✂️', '🎩🗡️'],
    ['Zwei Kinder teilen sich eine Brezel.', '👧🧒🥨', '👧🥨', '👧🧒🍎'],
    ['Am Feuer sitzt eine Katze und wärmt sich.', '🐈🔥', '🐕🔥', '🐈💧'],
    ['Über dem Baum leuchten drei Sterne.', '🌳⭐⭐⭐', '🌳⭐', '🌲🌙']
  ]);
  add('wk_he11c', 'bild', 3, [
    ['Der arme Mann hat jetzt einen halben Mantel. Er lächelt, denn nun ist ihm warm.', '🧔🧥😊', '🧔🧥😢', '🧔🎩😊'],
    ['Sankt Martin reitet weiter in die Nacht. Über ihm stehen der Mond und die Sterne.', '🏇🌙⭐', '🏇☀️', '🚶🌙⭐'],
    ['Das Feuer ist fast heruntergebrannt. Ein wenig Rauch steigt noch in die Luft.', '🔥💨', '🔥🌊', '❄️💨'],
    ['Ein Kind bringt dem frierenden Mann eine Tasse heißen Tee und ein Stück Brot.', '☕🍞', '🍦🍞', '☕🍰'],
    ['Der Wind weht die letzten Blätter vom kahlen Baum. Sie fallen ins Feuer.', '🍂🔥', '🍂💧', '🌸🔥']
  ]);

  ort('wk_he11d', ['Das Martinsfeuer', 'das Martinsfeuer', 'zum Martinsfeuer', 'dem Martinsfeuer'], 5, '#c66a3a', { rezept: 3, silben: 4 },
    'Am Ende des Laternenzugs brennt ein großes Feuer. Alle stehen im Kreis, und die Gesichter leuchten warm. Im Korb liegen Weckmänner und Brezeln zum Teilen, und eine Gans schaut neugierig zu. Hier lesen wir Rezepte und setzen Wörter aus Silben zusammen.',
    ['Stell dich mit dem Rücken zu einer Lampe. Wie lang ist dein Schatten?', 'Such draußen drei trockene Zweige: einen kurzen, einen langen und einen krummen.', 'Halte die Hände in die Abendluft. Sind sie warm oder kalt?', 'Schau in den Himmel, bis du den ersten Stern findest.'],
    ['Brich ein Brot oder eine Brezel in zwei Teile und verschenk eins davon.', 'Klatsch das Wort Mar-tins-feu-er in Silben.', 'Knete aus Teig oder Knete ein kleines Männchen mit Rosinenaugen.'],
    'Ein großes Feuer bei Nacht, daneben eine Gans, ein Korb mit Gebäck und ein Kind mit Laterne.');
  add('wk_he11d', 'rezept', 1, [
    ['Brezel teilen', 'Wir brauchen eine Brezel und einen Teller.', ['brezel 🥨 Brezel', 'teller 🍽️ Teller', 'apfel 🍎 Apfel', 'kerze 🕯️ Kerze'], 'brezel teller'],
    ['Apfeltee', 'Wir brauchen Tee und einen Apfel.', ['tee 🍵 Tee', 'apfel 🍎 Apfel', 'salz 🧂 Salz', 'ei 🥚 Ei'], 'tee apfel'],
    ['Bratapfel', 'Wir brauchen einen Apfel und Honig.', ['apfel 🍎 Apfel', 'honig 🍯 Honig', 'brot 🍞 Brot', 'milch 🥛 Milch'], 'apfel honig'],
    ['Warme Milch', 'Wir brauchen Milch und Honig.', ['milch 🥛 Milch', 'honig 🍯 Honig', 'apfel 🍎 Apfel', 'kaese 🧀 Käse'], 'milch honig'],
    ['Brot mit Butter', 'Wir brauchen Brot und Butter.', ['brot 🍞 Brot', 'butter 🧈 Butter', 'eis 🍦 Eis', 'fisch 🐟 Fisch'], 'brot butter']
  ]);
  add('wk_he11d', 'rezept', 2, [
    ['Weckmann', 'Wir brauchen Mehl, Milch und Rosinen.', ['mehl 🌾 Mehl', 'milch 🥛 Milch', 'rosinen 🍇 Rosinen', 'salz 🧂 Salz', 'kaese 🧀 Käse'], 'mehl milch rosinen'],
    ['Kinderpunsch', 'Wir brauchen Apfelsaft, Tee und eine Orange.', ['saft 🧃 Apfelsaft', 'tee 🍵 Tee', 'orange 🍊 Orange', 'milch 🥛 Milch', 'brot 🍞 Brot'], 'saft tee orange'],
    ['Martinsbrezel', 'Wir brauchen Mehl, Butter und Zucker.', ['mehl 🌾 Mehl', 'butter 🧈 Butter', 'zucker 🍬 Zucker', 'apfel 🍎 Apfel', 'fisch 🐟 Fisch'], 'mehl butter zucker'],
    ['Bratäpfel', 'Wir brauchen Äpfel, Nüsse und Honig.', ['apfel 🍎 Äpfel', 'nuss 🌰 Nüsse', 'honig 🍯 Honig', 'milch 🥛 Milch', 'salz 🧂 Salz'], 'apfel nuss honig'],
    ['Kartoffeln am Feuer', 'Wir brauchen Kartoffeln, Salz und Butter.', ['kartoffel 🥔 Kartoffeln', 'salz 🧂 Salz', 'butter 🧈 Butter', 'zucker 🍬 Zucker', 'apfel 🍎 Apfel'], 'kartoffel salz butter']
  ]);
  add('wk_he11d', 'rezept', 3, [
    ['Weckmänner backen', 'Zuerst verrühren wir Mehl, Milch und ein Ei zu einem Teig. Daraus formen wir kleine Männchen. Als Augen drücken wir Rosinen hinein.',
      ['mehl 🌾 Mehl', 'milch 🥛 Milch', 'ei 🥚 Ei', 'rosinen 🍇 Rosinen', 'kaese 🧀 Käse', 'kartoffel 🥔 Kartoffel'], 'mehl milch ei rosinen'],
    ['Heißer Apfelpunsch', 'Für den Punsch erwärmen wir Apfelsaft in einem Topf. Wir geben Honig und ein paar Orangenscheiben dazu. Zucker brauchen wir nicht, der Saft ist süß genug.',
      ['saft 🧃 Apfelsaft', 'honig 🍯 Honig', 'orange 🍊 Orange', 'zucker 🍬 Zucker', 'milch 🥛 Milch'], 'saft honig orange'],
    ['Stockbrot am Feuer', 'Für den Teig brauchen wir nur Mehl, Wasser und eine Prise Salz. Wir wickeln ihn um einen Stock und halten ihn über die Glut.',
      ['mehl 🌾 Mehl', 'wasser 💧 Wasser', 'salz 🧂 Salz', 'zucker 🍬 Zucker', 'milch 🥛 Milch', 'ei 🥚 Ei'], 'mehl wasser salz'],
    ['Tüten zum Teilen', 'Die Bäuerin hat einen großen Korb voller Brezeln gebacken. In jede Tüte legen wir eine Brezel und eine Mandarine. Die Äpfel bleiben heute im Korb.',
      ['brezel 🥨 Brezel', 'mandarine 🍊 Mandarine', 'apfel 🍎 Apfel', 'kerze 🕯️ Kerze', 'nuss 🌰 Nuss'], 'brezel mandarine'],
    ['Warme Kartoffelsuppe', 'In den Topf kommen Kartoffeln, Möhren und eine Zwiebel. Alles kocht mit Wasser, bis es weich ist.',
      ['kartoffel 🥔 Kartoffeln', 'moehre 🥕 Möhren', 'zwiebel 🧅 Zwiebel', 'wasser 💧 Wasser', 'apfel 🍎 Apfel', 'honig 🍯 Honig'], 'kartoffel moehre zwiebel wasser']
  ]);
  add('wk_he11d', 'silben', 1, [['Feu|er', '🔥'], ['Bre|zel', '🥨'], ['Ker|ze', '🕯️'], ['Ster|ne', '⭐'], ['Rei|ter', '🏇'], ['Man|tel', '🧥']]);
  add('wk_he11d', 'silben', 2, [['La|ter|ne', '🏮'], ['Ro|si|ne', '🍇'], ['Hand|schu|he', '🧤'], ['A|bend|stern', '⭐'], ['Mar|tins|feu|er', '🔥'], ['Ta|schen|lam|pe', '🔦']]);
  add('wk_he11d', 'silben', 3, [['La|ter|nen|lied', '🎵', 'lie'], ['Mar|tins|bre|zel', '🥨', 'zen'], ['Pfer|de|hu|fe', '🐎', 'fen'], ['Mond|si|chel', '🌙', 'cher'], ['Woll|de|cke', '🧶', 'cken'], ['Trans|pa|rent|pa|pier', '🏮', 'pe']]);

  kapitel('wk_he11k1', 0, 'Die Laternen leuchten', 'Am Abend wird es früh dunkel. {name} hält die Laterne ganz vorsichtig am Stock. Die Bäuerin hat sie zusammen mit {name} aus buntem Papier geklebt. Vor der Kirche warten schon viele Kinder, und jede Laterne leuchtet anders. Da kommt ein Reiter auf einem weißen Pferd, mit einem roten Mantel über den Schultern. „Sankt Martin!“, rufen die Kinder. Langsam setzt sich der Zug in Bewegung, und alle singen leise ihr Laternenlied.');
  kapitel('wk_he11k2', 4, 'Am Martinsfeuer', 'Am Ende des Weges brennt ein großes Feuer. Dort spielen zwei Leute, wie Martin seinen Mantel mit dem frierenden Mann teilt. {name} schaut ganz still zu. Dann reicht die Bäuerin den Korb mit den Weckmännern herum. Ein kleines Kind neben {name} hat keinen mehr bekommen. {name} bricht den eigenen Weckmann in zwei Teile und gibt ihm eine Hälfte. Das Kind lacht, und auf einmal ist {name} ganz warm, viel wärmer als vom Feuer. Auf dem Heimweg leuchten die Laternen wie kleine Sterne.');
})(window.L = window.L || {});
