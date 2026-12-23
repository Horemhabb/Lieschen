/* Lieschen – Herbstwoche 10 (3. bis 9. November): Nebel, Tau und Spinnweben. Eigene IIFE, Helfer wie in herbst_00_basis.js. */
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
     Woche 10 (3.–9. November): Nebel, Tau und Spinnweben
     ==================================================================== */
  woche(10, 'Nebel, Tau und Spinnweben', '#8e958f', {
    gruss: 'Am Morgen liegt Nebel über der Wiese. An jedem Grashalm hängt ein Tautropfen, und die Spinnennetze glitzern wie Silber.',
    vorschau: 'Bald steigt morgens Nebel aus der Wiese. Dann glitzern Tau und Spinnweben im ersten Licht.',
    spruch: ['Der Nebel kommt auf leisen Zehen,', 'man kann den Zaun fast nicht mehr sehen.', 'Doch an dem Netz, so zart und fein,', 'glänzt jeder Tropfen wie ein Stein.'],
    fund: { e: '🕸️', t: 'Spinnennetz mit Tau' },
    szene: 'Ein stiller Novembermorgen mit weißen Nebelbänken über den Wiesen. Vorn spannt sich ein Spinnennetz zwischen zwei Stäben, ein Rotkehlchen hüpft im Laub, ein Kind schaut zu. In der Mitte stehen ein Hirsch und ein Reh im Nebel. Bei den letzten Blumen glitzern Tauperlen, eine Schnecke kriecht, und ein kleiner Wichtel mit roter Mütze passt auf. Hinten am Zaun hängen Spinnweben in der milden Sonne.'
  });

  ort('wk_he10a', ['Das Spinnennetz', 'das Spinnennetz', 'zum Spinnennetz', 'dem Spinnennetz'], 0, '#a89a86', { wortleiter: 3, puzzle: 3 },
    'Zwischen zwei Stäben hat die Spinne in der Nacht ein Netz gewebt, Faden für Faden, Runde um Runde. Hier klettern wir auf der Wortleiter und legen Sätze aus Wortkarten, so ordentlich wie ein Netz.',
    ['Such am Morgen ein Spinnennetz. Wo sitzt die Spinne?', 'Puste ganz vorsichtig gegen ein Netz und schau, wie es schwingt.', 'Halte Ausschau nach einem Rotkehlchen. Woran erkennst du es?', 'Zähl die Speichen eines Netzes, so weit du kommst.'],
    ['Wickle einen Wollfaden rundherum um drei Finger, wie ein kleines Netz.', 'Mal eine Spirale auf Papier, langsam von außen nach innen.', 'Lass deine Finger wie eine Spinne über den Tisch krabbeln.'],
    'Ein großes Spinnennetz zwischen zwei Stäben, darunter buntes Laub, ein Rotkehlchen und ein Kind.');
  add('wk_he10a', 'wortleiter', 1, [
    ['Tau', '💧', 'Tal', '🏞️', 'Wal', '🐋'],
    ['Nase', '👃', 'Hase', '🐇', 'Vase', '🏺'],
    ['Mond', '🌙', 'Mund', '👄', 'Hund', '🐕'],
    ['Rind', '🐄', 'Kind', '🧒', 'Wind', '🌬️'],
    ['Hand', '✋', 'Sand', '🏖️', 'Band', '🎀']
  ]);
  add('wk_he10a', 'wortleiter', 2, [
    ['Rabe', '🐦', 'Rebe', '🍇'],
    ['Pilz', '🍄', 'Pelz', '🧥'],
    ['Mais', '🌽', 'Maus', '🐭', 'Haus', '🏠'],
    ['Dorn', '🌹', 'Horn', '📯', 'Korn', '🌾'],
    ['Faden', '🧵', 'Laden', '🏪']
  ]);
  add('wk_he10a', 'wortleiter', 3, [
    ['Kugel', '🔮', 'Kegel', '🎳', 'Segel', '⛵'],
    ['Rasen', '🌱', 'Hasen', '🐇', 'Hosen', '👖', 'Rosen', '🌹'],
    ['Hecke', '🌳', 'Decke', '🛏️'],
    ['Mantel', '🧥', 'Mandel', '🥜'],
    ['Birne', '🍐', 'Birke', '🌳']
  ]);
  add('wk_he10a', 'puzzle', 1, ['Die Spinne/webt/ein Netz.', 'Der Tau/ist/nass.', 'Das Netz/glitzert/hell.', 'Ein Rotkehlchen/singt/im Laub.', 'Der Nebel/ist/grau.']);
  add('wk_he10a', 'puzzle', 2, ['Am Morgen/hängt Tau/an jedem/Faden.', 'Die Spinne/wartet/in der Mitte/vom Netz.', 'Das Rotkehlchen/hüpft/durch das bunte/Laub.', 'Der dünne Faden/ist/sehr/fest.', 'Die Sonne/macht/das Netz/trocken.']);
  add('wk_he10a', 'puzzle', 3, ['In der Nacht/hat/die Spinne/ein großes Netz/gewebt.', 'Jeder Tropfen/glänzt/wie eine/kleine/Perle.', 'Das Rotkehlchen/sitzt/auf dem Zaun/und singt/sein Herbstlied.', 'Eine Fliege/hat sich/im klebrigen/Netz/verfangen.', 'Am Morgen/flickt/die Spinne/die kaputten/Fäden.']);

  ort('wk_he10b', ['Die Nebelwiese', 'die Nebelwiese', 'auf die Nebelwiese', 'der Nebelwiese'], 1, '#a7aba6', { raetsel: 3, fehler: 4 },
    'Über der Wiese liegt dichter Nebel. Ganz still stehen ein Hirsch und ein Reh darin und lauschen. Hier lösen wir Rätsel und suchen das Quatschwort, das sich im Nebel versteckt hat.',
    ['Geh an einem nebligen Morgen hinaus. Wie weit kannst du sehen?', 'Hauch gegen eine kalte Scheibe und mal etwas in deinen Atem.', 'Lausche ganz still wie ein Reh. Was hörst du im Nebel?', 'Such Spuren von Tieren im weichen Boden.'],
    ['Halte die Hände über den Kopf wie ein Geweih und geh ganz langsam und stolz.', 'Leg ein dünnes Tuch über ein Bild. Erkennst du es noch?', 'Puste in die kalte Luft und schau deinem Atem nach.'],
    'Weiße Nebelbänke über einer Wiese, darin stehen ein Hirsch mit Geweih und ein Reh.');
  add('wk_he10b', 'raetsel', 1, [
    [['Ich bin grau.', 'Ich bin nass.', 'Man sieht nicht weit.'], 'Nebel', '🌫️', 'Sonne', '☀️', 'Schnee', '❄️'],
    [['Ich bin ein Tier.', 'Ich habe ein Geweih.'], 'Hirsch', '🦌', 'Hase', '🐇', 'Hund', '🐕'],
    [['Ich bin klein und nass.', 'Ich hänge am Gras.'], 'Tau', '💧', 'Laub', '🍂', 'Pilz', '🍄'],
    [['Ich habe acht Beine.', 'Ich baue ein Netz.'], 'Spinne', '🕷️', 'Käfer', '🐞', 'Maus', '🐭'],
    [['Ich bin rund und rot.', 'Ich bin ein Hut im Wald.'], 'Pilz', '🍄', 'Apfel', '🍎', 'Ball', '⚽']
  ]);
  add('wk_he10b', 'raetsel', 2, [
    [['Ich komme am Morgen aus der Wiese.', 'Ich bin weiß wie Watte.', 'Wenn die Sonne kommt, gehe ich fort.'], 'Nebel', '🌫️', 'Schnee', '❄️', 'Rauch', '💨'],
    [['Ich bin ein scheues Tier.', 'Ich bin braun und habe dünne, lange Beine.', 'Ich lebe am Waldrand.'], 'Reh', '🦌', 'Fuchs', '🦊', 'Eichhörnchen', '🐿️'],
    [['Meine Brust ist rot wie eine Kirsche.', 'Ich singe auch im Herbst.', 'Ich hüpfe gern durch das Laub.'], 'Rotkehlchen', '🐦', 'Marienkäfer', '🐞', 'Apfel', '🍎'],
    [['Am Morgen sitze ich auf jedem Blatt.', 'Ich glitzere wie eine Perle.', 'Mittags bin ich verschwunden.'], 'Tautropfen', '💧', 'Schnecke', '🐌', 'Stern', '⭐'],
    [['Ich bin ganz fein und dünn.', 'Im Herbst fliege ich durch die Luft.', 'Eine kleine Spinne reist mit mir.'], 'Spinnfaden', '🕸️', 'Drachen', '🪁', 'Blatt', '🍂']
  ]);
  add('wk_he10b', 'raetsel', 3, [
    [['Ich trage eine Krone, doch ich bin kein König.', 'Jedes Jahr fällt sie ab und wächst wieder neu.', 'Im Herbst röhre ich laut durch den Nebel.'], 'Hirsch', '🦌', 'Hahn', '🐓', 'Baum', '🌳'],
    [['Ich habe keine Hände und baue doch ein Haus.', 'Mein Haus ist aus Fäden und hat viele Ecken.', 'Wer hineinfliegt, bleibt kleben.'], 'Spinne', '🕷️', 'Biene', '🐝', 'Vogel', '🐦'],
    [['Ich bin ein Wetter, das man fast anfassen kann.', 'Ich verschlucke Bäume, Häuser und Wege.', 'Doch ich mache dabei keinen Lärm.'], 'Nebel', '🌫️', 'Gewitter', '⛈️', 'Sturm', '🌬️'],
    [['Ich trage mein Haus immer bei mir.', 'Ich liebe nasse Morgen und krieche ganz langsam.', 'Hinter mir glänzt eine silberne Spur.'], 'Schnecke', '🐌', 'Igel', '🦔', 'Käfer', '🐞'],
    [['In der Nacht komme ich ganz leise.', 'Am Morgen sitze ich auf jedem Grashalm.', 'Wenn du barfuß gehst, werden deine Füße nass von mir.'], 'Tau', '💧', 'Sand', '🏖️', 'Laub', '🍂']
  ]);
  add('wk_he10b', 'fehler', 1, [
    ['Das Reh frisst Gras.', 'Gras', 'Glas', 'Hose', 'Topf'],
    ['Die Spinne webt ein Netz.', 'Netz', 'Nest', 'gelb', 'laut'],
    ['Am Gras hängt Tau.', 'Tau', 'Bau', 'Rad', 'Hut'],
    ['Der Vogel singt.', 'Vogel', 'Nagel', 'Stuhl', 'Kamm'],
    ['Die Schnecke kriecht ins Moos.', 'Moos', 'Mus', 'Eis', 'Hemd']
  ]);
  add('wk_he10b', 'fehler', 2, [
    ['Am Morgen liegt dichter Nebel über der Wiese.', 'Nebel', 'Nabel', 'Teller', 'Schuh'],
    ['Das Reh hebt den Kopf und lauscht.', 'Kopf', 'Topf', 'Korb', 'Tisch'],
    ['Die Tropfen glitzern wie kleine Perlen.', 'glitzern', 'klettern', 'bellen', 'kochen'],
    ['Der Hirsch röhrt laut im Wald.', 'röhrt', 'rührt', 'kocht', 'malt'],
    ['Die Spinne sitzt in der Mitte vom Netz.', 'Mitte', 'Mütze', 'Küche', 'Kanne'],
    ['Die Sonne vertreibt den Nebel.', 'Sonne', 'Tonne', 'Wanne', 'Kanne']
  ]);
  add('wk_he10b', 'fehler', 3, [
    ['Das Rotkehlchen singt auch im November sein Lied.', 'Lied', 'Lid', 'Brot', 'Bett'],
    ['Wenn die Sonne aufgeht, verschwindet der Nebel langsam.', 'Sonne', 'Sohle', 'Socke', 'Suppe'],
    ['Die Spinne hat ihr Netz zwischen zwei Halmen gespannt.', 'Halmen', 'Helmen', 'Tassen', 'Wolken'],
    ['Der Nebel ist so dicht, dass man den Zaun kaum sieht.', 'Zaun', 'Zahn', 'laut', 'gestern'],
    ['Am Abend kriecht feuchte Kälte aus dem Boden.', 'Boden', 'Bogen', 'singen', 'grün']
  ]);

  ort('wk_he10c', ['Die Tauperlen', 'die Tauperlen', 'zu den Tauperlen', 'den Tauperlen'], 3, '#8faa8a', { anlaut: 4, malen: 2 },
    'Bei den letzten Blumen glitzern Tautropfen wie Perlen. Eine Schnecke zieht ihre Spur, und ein kleiner Wichtel mit roter Mütze passt auf. Hier hören wir auf den Anfang, B oder P, und malen mit Pflanzenfarben.',
    ['Streich am Morgen mit der Hand über nasses Gras. Wie fühlt es sich an?', 'Such einen Tautropfen und schau hinein. Siehst du darin den Himmel?', 'Folge einer Schneckenspur, so weit sie geht.', 'Such eine Blume, die im November noch blüht.'],
    ['Lass mit einem Strohhalm einen Wassertropfen auf ein Blatt fallen.', 'Fädle kleine Perlen oder Beeren auf einen Faden.', 'Mal mit nassem Pinsel einen Kreis und tupf Farbe hinein.'],
    'Orange Herbstblumen an einem Busch, darauf glitzernde Tauperlen, eine Schnecke im Gras und ein kleiner Wichtel mit roter Mütze.');
  add('wk_he10c', 'anlaut', 1, [['Baum', '🌳'], ['Bach', '🏞️'], ['Besen', '🧹'], ['Busch', '🌿'], ['Pilz', '🍄'], ['Pinsel', '🖌️'], ['Pute', '🦃'], ['Pudel', '🐩']]);
  add('wk_he10c', 'anlaut', 2, [['Blume', '🌼'], ['Blatt', '🍂'], ['Brücke', '🌉'], ['Blüte', '🌸'], ['Pfote', '🐾'], ['Pflanze', '🌱'], ['Pfütze', '💧'], ['Pfanne', '🍳']]);
  add('wk_he10c', 'anlaut', 3, [
    ['Die _erle glitzert im Gras.', 'Perle'], ['Der _usch ist voller Tropfen.', 'Busch'], ['Die Schnecke kriecht über den _ilz.', 'Pilz'],
    ['Der Wichtel trägt eine _udelmütze.', 'Pudelmütze'], ['Die _lumen sind nass vom Tau.', 'Blumen'], ['Ein Tropfen fällt in die _fütze.', 'Pfütze'],
    ['Die Sonne trocknet die _lätter.', 'Blätter'], ['Die Spinne _aut ein neues Netz.', 'baut']
  ]);
  add('wk_he10c', 'malen', 1, [
    ['Mal die Blume lila.', 'blume', 'lila'], ['Mal den Pilz rot.', 'pilz', 'rot'], ['Mal das Blatt gelb.', 'blatt', 'gelb'],
    ['Mal den Vogel braun.', 'vogel', 'braun'], ['Mal den Apfel rot.', 'apfel', 'rot']
  ]);
  add('wk_he10c', 'malen', 2, [
    ['Mal den Pilz braun.', 'pilz', 'braun', 'Mal die Blume lila.', 'blume', 'lila'],
    ['Mal das Blatt orange.', 'blatt', 'orange', 'Mal die Sonne gelb.', 'sonne', 'gelb'],
    ['Mal den Vogel braun.', 'vogel', 'braun', 'Mal den Apfel rot.', 'apfel', 'rot'],
    ['Mal das Haus rot.', 'haus', 'rot', 'Mal den Baum grün.', 'baum', 'gruen']
  ]);
  add('wk_he10c', 'malen', 3, [
    ['Am Morgen glitzert der Tau auf einem Blatt. Das Blatt ist schon herbstlich gelb.', 'blatt', 'gelb', 'Die Blume daneben blüht noch lila.', 'blume', 'lila'],
    ['Der Wichtel sitzt unter einem Pilz. Der Pilz hat einen roten Hut.', 'pilz', 'rot', 'Über ihm steht die Sonne, blass und gelb.', 'sonne', 'gelb'],
    ['Auf dem Zaun sitzt ein kleiner Vogel. Sein Rücken ist braun.', 'vogel', 'braun', 'Hinter ihm steht ein Baum, dessen Blätter orange leuchten.', 'baum', 'orange'],
    ['Am Abend geht der Mond auf. Er leuchtet gelb durch den Nebel.', 'mond', 'gelb', 'Im Haus brennt eine Kerze. Ihre Flamme ist orange.', 'kerze', 'orange']
  ]);

  ort('wk_he10d', ['Der Altweibersommer', 'den Altweibersommer', 'zum Altweibersommer', 'dem Altweibersommer'], 5, '#c0a36a', { brief: 2, raus: 4 },
    'Noch einmal scheint die Sonne mild. Am Zaun hängen feine Fäden, und kleine Spinnen segeln daran durch die Luft. So einen milden Herbsttag nennt man Altweibersommer. Hier lesen wir Briefe und suchen das Wort, das nicht dazu passt.',
    ['Such in der Sonne einen langen, glänzenden Faden an einem Zaun oder Strauch.', 'Setz dich in die Sonne und schließ die Augen. Spürst du die Wärme?', 'Sammle drei Blätter in drei verschiedenen Farben.', 'Halte ein Blatt hoch in den Wind und lass es los. Wohin fliegt es?'],
    ['Leg einen Wollfaden in Wellen auf den Tisch.', 'Mal mit einem Erwachsenen einen kleinen Gruß für jemanden, den du gern hast.', 'Fädle Blätter auf einen Faden zu einer Herbstkette.'],
    'Ein Holzzaun in milder Sonne, daran glänzende Spinnweben, davor eine Figur im bunten Laub.');
  add('wk_he10d', 'brief', 1, [
    ['Die Bäuerin', 'Hallo {name}! Die Sonne ist warm. Komm in den Garten. Ich habe Tee.', 'Was hat die Bäuerin?', 'Tee', 'Saft', 'Brot'],
    ['Die kleine Spinne', 'Hallo! Ich bin eine kleine Spinne. Ich fliege an einem Faden. Der Wind trägt mich weit.', 'Woran fliegt die Spinne?', 'an einem Faden', 'an einem Ballon', 'an einem Ast'],
    ['Das Rotkehlchen', 'Hallo {name}! Ich bleibe im Winter hier. Ich singe für dich. Hast du ein paar Körner?', 'Was möchte das Rotkehlchen?', 'Körner', 'Milch', 'Kekse'],
    ['Der Igel', 'Hallo {name}! Das Laub ist so bunt. Ich baue mir bald ein Bett. Bis bald!', 'Was baut der Igel?', 'ein Bett', 'ein Boot', 'einen Turm']
  ]);
  add('wk_he10d', 'brief', 2, [
    ['Die Bäuerin', 'Hallo {name}! Heute ist ein milder Tag, fast wie im Sommer. Am Gartenzaun glitzern lange Fäden. Komm am Nachmittag, dann trinken wir Apfeltee auf der Bank.',
      'Was glitzert am Zaun?', 'lange Fäden', 'kleine Steine', 'nasse Blätter', 'Wann soll {name} kommen?', 'am Nachmittag', 'am Morgen', 'in der Nacht'],
    ['Die Spinne Fadenfein', 'Hallo {name}! Ich bin noch jung und will die Welt sehen. Darum spinne ich einen langen Faden. Der Wind hebt mich hoch, und ich segle über die Wiese.',
      'Was hebt die Spinne hoch?', 'der Wind', 'ein Vogel', 'die Bäuerin', 'Worüber segelt sie?', 'über die Wiese', 'über das Meer', 'über den Berg'],
    ['Der Hofhund', 'Wuff, {name}! Ich liege in der warmen Sonne vor der Scheune. Mein Fell ist ganz warm. Kommst du und kraulst mich hinter den Ohren?',
      'Wo liegt der Hofhund?', 'vor der Scheune', 'im Bach', 'auf dem Dach', 'Wo soll {name} ihn kraulen?', 'hinter den Ohren', 'am Schwanz', 'an den Pfoten'],
    ['Der Wichtel', 'Hallo {name}! Ich wohne unter dem großen Busch. Bald wird es kalt. Ich sammle schon Moos für meine Decke. Hilfst du mir?',
      'Wo wohnt der Wichtel?', 'unter dem Busch', 'im Baum', 'im Keller', 'Was sammelt er?', 'Moos', 'Steine', 'Pilze']
  ]);
  add('wk_he10d', 'brief', 3, [
    ['Die Bäuerin', 'Guten Tag, {name}! Die Sonne meint es noch einmal gut mit uns. Die Leute nennen diese Tage Altweibersommer. Das kommt von den feinen Fäden, die durch die Luft fliegen. Sie glänzen silbern wie graues Haar. Morgen pflücken wir die letzten Hagebutten am Zaun.',
      'Woher kommt der Name Altweibersommer?', 'von den feinen Fäden', 'von einem alten Lied', 'von einem Kuchen', 'Was pflücken sie morgen?', 'Hagebutten', 'Äpfel', 'Blumen'],
    ['Das Rotkehlchen', 'Guten Morgen, {name}! Die anderen Vögel sind in den Süden geflogen. Ich bin geblieben, denn ich mag euren Garten. Im Nebel singe ich mein Herbstlied, damit niemand traurig wird. Wenn du mir ein paar Haferflocken auf das Fensterbrett streust, singe ich auch für dich.',
      'Warum ist das Rotkehlchen geblieben?', 'Es mag den Garten.', 'Es kann nicht fliegen.', 'Es hat den Weg vergessen.', 'Was soll {name} hinstreuen?', 'Haferflocken', 'Zucker', 'Sand'],
    ['Die kleine Spinne', 'Lieber Zaun, danke, dass ich bei dir wohnen durfte. Den ganzen Sommer habe ich zwischen deinen Latten mein Netz gespannt. Heute ist es sonnig, und ein leichter Wind weht, genau richtig für eine Reise. Ich lasse einen langen Faden wachsen und fliege davon. Vielleicht lande ich im Garten von {name}.',
      'An wen schreibt die Spinne?', 'an den Zaun', 'an den Wind', 'an die Bäuerin', 'Wie ist das Wetter heute?', 'sonnig mit leichtem Wind', 'nass und kalt', 'neblig und still'],
    ['Der Igel', 'Hallo {name}! Ich bin jetzt schön rund. Den ganzen Herbst habe ich Käfer, Schnecken und Würmer gesucht. Bald suche ich mir ein Bett unter dem Holzstapel. Dort schlafe ich, bis der Frühling kommt. Bitte fegt das Laub dort nicht weg!',
      'Wo will der Igel schlafen?', 'unter dem Holzstapel', 'im Hühnerstall', 'auf dem Zaun', 'Worum bittet der Igel?', 'das Laub liegen zu lassen', 'laut zu singen', 'Äpfel zu pflücken']
  ]);
  add('wk_he10d', 'raus', 1, [
    ['Netz Faden Spinne *Hose', 'Bei den anderen geht es um die Spinne und ihr Netz.'],
    ['Reh Hirsch Hase *Tisch', 'Die anderen sind Tiere.'],
    ['rot gelb braun *nass', 'Die anderen sind Farben.'],
    ['Laub Blatt Ast *Bus', 'Die anderen gehören zum Baum.'],
    ['Sonne Mond Stern *Topf', 'Die anderen leuchten am Himmel.']
  ]);
  add('wk_he10d', 'raus', 2, [
    ['Nebel Tau Regen *Sonne', 'Die anderen sind nass.'],
    ['Faden Schnur Seil *Stein', 'Mit den anderen kann man etwas festbinden.'],
    ['Hirsch Reh Wildschwein *Kuh', 'Die anderen leben frei im Wald.'],
    ['Rotkehlchen Amsel Meise *Schwalbe', 'Die anderen bleiben im Winter hier. Die Schwalbe zieht fort.'],
    ['mild sonnig warm *eisig', 'Die anderen passen zu einem milden Herbsttag.']
  ]);
  add('wk_he10d', 'raus', 3, [
    ['Spinne Käfer Ameise *Schnecke', 'Die anderen haben Beine. Die Schnecke kriecht ohne Beine.'],
    ['Hagebutte Brombeere Holunder *Tannenzapfen', 'Die anderen sind Früchte an einem Strauch.'],
    ['Nebel Morgentau Raureif *Sonnenstrahl', 'Die anderen sind aus Wasser.'],
    ['Zaunlatte Pfosten Gartentor *Gießkanne', 'Die anderen gehören zum Zaun.'],
    ['flüstern lauschen horchen *rennen', 'Bei den anderen geht es um leise Töne.']
  ]);

  kapitel('wk_he10k1', 0, 'Silberfäden am Morgen', 'Heute ist die Wiese weiß. Der Nebel liegt so dicht, dass {name} den Zaun kaum sieht. Leise geht {name} mit der Bäuerin den Weg entlang. Da bleibt die Bäuerin stehen und zeigt nach vorn. Zwischen zwei Stäben hängt ein Spinnennetz, und an jedem Faden glitzert ein Tropfen. „Wie eine Kette aus Perlen“, flüstert {name}. Ein Rotkehlchen hüpft herbei und legt den Kopf schief, als wollte es auch schauen.');
  kapitel('wk_he10k2', 4, 'Die Tiere im Nebel', 'Langsam steigt die Sonne höher, und der Nebel wird dünn wie ein Schleier. Auf einmal stehen ein Hirsch und ein Reh am Waldrand. Sie heben die Köpfe und lauschen. {name} hält den Atem an und rührt sich nicht. Dann springen die beiden davon, ganz ohne einen Laut. Am Zaun glänzen jetzt lange Fäden in der Sonne. „Altweibersommer“, sagt die Bäuerin. „Das sind die letzten warmen Stunden, bevor der Winter anklopft.“');
})(window.L = window.L || {});
