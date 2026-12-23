/* Lieschen – Herbstwoche 3: Drachenwind auf dem Stoppelfeld (wk_he03). Kurzschrift wie in herbst_00_basis.js. */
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
     Woche 3 (15.–21. September): Drachenwind auf dem Stoppelfeld
     ==================================================================== */
  woche(3, 'Drachenwind auf dem Stoppelfeld', '#c4904a', {
    gruss: 'Über das Stoppelfeld weht ein frischer Herbstwind. Heute steigen die Drachen! Hältst du mit mir die Schnur fest?',
    vorschau: 'Bald pfeift der Herbstwind über die Stoppeln. Dann tanzen bunte Drachen am Himmel.',
    spruch: ['Der Herbstwind singt sein wildes Lied,', 'mein Drache hoch zum Himmel zieht.', 'Ich halt die Schnur mit fester Hand,', 'er grüßt von oben Feld und Land.'],
    fund: { e: '🎀', t: 'Drachenschleife' },
    szene: 'Ein weites Stoppelfeld unter hellem Septemberhimmel. Vorn auf der Drachenwiese lassen zwei Kinder mit dem Hofhund bunte Drachen steigen, daneben das Stoppelfeld mit Strohballen, einer Krähe und einer Feldmaus, in der Mitte die weiße Windmühle mit Mehlsack und dem Müller im Hut, hinten die Drachenwerkstatt: ein Tisch, auf dem ein neuer Drache liegt.'
  });
  ort('wk_he03a', ['Die Drachenwiese', 'die Drachenwiese', 'auf die Drachenwiese', 'der Drachenwiese'], 0, '#c9a24a', { dialog: 3, schlange: 3 },
    'Auf der Drachenwiese zerrt der Wind an den Schnüren. Zwei Drachen tanzen schon am Himmel, und der Hund bellt zu ihnen hinauf. Wir hören, wer was sagt, und trennen Wortschlangen, so lang wie ein Drachenschwanz.',
    ['Stell dich in den Wind. Von welcher Seite kommt er?', 'Wirf ein Blatt hoch in die Luft. Wohin trägt es der Wind?', 'Lauf mit ausgebreiteten Armen über eine Wiese, als wärst du ein Drache.', 'Schau in die Wolken. Wie schnell ziehen sie heute?'],
    ['Binde ein langes Band an einen Stock und lass es im Wind flattern.', 'Knote drei kleine Schleifen in eine Schnur, wie bei einem Drachenschwanz.', 'Puste ein Stück Papier über den Tisch. Wie weit kommt es?'],
    'Eine grüne Wiese im Wind, zwei Kinder lassen bunte Drachen mit Schleifenschwänzen steigen, der Hofhund springt dazwischen.');
  add('wk_he03a', 'dialog', 1, [
    [['Kind', '🧒', 'Hund', '🐕'], 0, 'Komm, lauf mit mir!', 1, 'Wau, wau!'],
    [['Drache', '🪁', 'Wind', '🌬️'], 1, 'Ich blase dich hoch.', 0, 'Juhu, ich fliege!'],
    [['Mama', '👩', 'Kind', '🧒'], 1, 'Mama, halt die Schnur!', 0, 'Ich halte sie fest.'],
    [['Krähe', '🐦', 'Maus', '🐭'], 0, 'Kra, kra!', 1, 'Piep! Ich renne weg.'],
    [['Opa', '👴', 'Kind', '🧒'], 1, 'Opa, darf ich halten?', 0, 'Ja, hier ist die Schnur.']
  ]);
  add('wk_he03a', 'dialog', 2, [
    [['Kind', '🧒', 'Hund', '🐕'], 0, 'Nicht in die Schnur beißen!', 1, 'Wau! Sie wackelt so lustig.', 0, 'Komm, wir rennen lieber zusammen.'],
    [['Drache', '🪁', 'Wolke', '☁️'], 0, 'Darf ich mich auf dich setzen?', 1, 'Nein, ich bin doch nur aus Wasser.', 0, 'Schade, dann fliege ich vorbei.'],
    [['Krähe', '🐦', 'Drache', '🪁'], 0, 'Was bist du für ein bunter Vogel?', 1, 'Ich bin kein Vogel, ich bin aus Papier.', 0, 'Dann kannst du ja gar nicht picken!'],
    [['Oma', '👵', 'Kind', '🧒'], 1, 'Oma, mein Drache fällt!', 0, 'Lauf ein Stück gegen den Wind.', 1, 'Schau, jetzt steigt er wieder.'],
    [['Wind', '🌬️', 'Blatt', '🍂'], 0, 'Komm, ich trage dich mit.', 1, 'Wohin fliegen wir denn?', 0, 'Über das Feld bis zur Mühle.']
  ]);
  add('wk_he03a', 'dialog', 3, [
    [['Kind', '🧒', 'Bäuerin', '👩‍🌾'], 0, 'Darf ich meinen Drachen auf dem Stoppelfeld steigen lassen?', 1, 'Ja, die Ernte ist vorbei. Jetzt gehört das Feld dem Wind.', 0, 'Danke! Dort stört kein Baum die Schnur.'],
    [['Drache', '🪁', 'Kind', '🧒'], 1, 'Du ziehst so fest, ich kann dich kaum halten!', 0, 'Gib mir mehr Schnur, dann fliege ich bis zu den Wolken.', 1, 'Gut, ich wickle die Rolle ein Stück ab.', 0, 'Danke! Von hier oben sehe ich die Mühle.'],
    [['Hund', '🐕', 'Maus', '🐭'], 1, 'Bitte grab mein Loch nicht auf!', 0, 'Ich will doch nur schnuppern, was da raschelt.', 1, 'Hier unter den Stoppeln wohnt meine Familie.', 0, 'Dann lasse ich euch in Ruhe.'],
    [['Müller', '👨‍🌾', 'Wind', '🌬️'], 0, 'Guten Morgen, Wind! Heute brauche ich dich.', 1, 'Ich bin schon da und schiebe deine Flügel an.', 0, 'Wunderbar, dann mahlen die Steine das Korn.'],
    [['Junge', '👦', 'Opa', '👴'], 0, 'Opa, mein Drache hängt oben im Baum fest!', 1, 'Warte, ich hole die lange Stange aus der Scheune.', 0, 'Aber vorsichtig, das Papier reißt so leicht!']
  ]);
  add('wk_he03a', 'schlange', 1, ['Der Wind weht.', 'Mein Drache fliegt.', 'Der Hund bellt.', 'Das Band ist bunt.', 'Wir rennen los.']);
  add('wk_he03a', 'schlange', 2, ['Der Drache hat einen langen Schwanz.', 'Der Wind zerrt an der Schnur.', 'Der Hund springt durch das Gras.', 'Zwei Drachen tanzen am Himmel.', 'Ich halte die Rolle ganz fest.']);
  add('wk_he03a', 'schlange', 3, ['Über dem Stoppelfeld steigen viele bunte Drachen.', 'Der Herbstwind trägt meinen Drachen bis zu den Wolken.', 'Am Abend wickeln wir die lange Schnur wieder auf.', 'Die Schleifen am Drachenschwanz flattern im Wind.', 'Der Hofhund bellt jeden Drachen am Himmel an.']);

  ort('wk_he03b', ['Das Stoppelfeld', 'das Stoppelfeld', 'auf das Stoppelfeld', 'dem Stoppelfeld'], 1, '#b89a5a', { raetsel: 3, paare: 3 },
    'Das Korn ist geschnitten, nur die kurzen Stoppeln stehen noch. Zwischen den Strohballen huscht eine Feldmaus, und eine Krähe sucht nach Körnern. Wer genau liest, löst hier Rätsel und findet Paare.',
    ['Geh über ein abgemähtes Feld oder kurzes Gras. Wie fühlt es sich unter den Schuhen an?', 'Such einen hohlen Halm und blas vorsichtig hinein.', 'Halte am Feldrand Ausschau nach einem Mauseloch.', 'Zähl die Vögel, die über ein Feld fliegen.'],
    ['Flicht aus drei Strohhalmen oder Grashalmen einen kleinen Zopf.', 'Bau aus Heu oder Gras ein kleines Nest für eine Feldmaus.', 'Roll ein Stück Papier fest zusammen, so wie einen Strohballen.'],
    'Ein abgeerntetes Stoppelfeld mit runden Strohballen, eine Krähe und eine Feldmaus zwischen den Stoppeln.');
  add('wk_he03b', 'raetsel', 1, [
    [['Ich bin rund und gelb.', 'Ich liege auf dem Feld.', 'Ich bin aus Stroh.'], 'Strohballen', '🌾', 'Kürbis', '🎃', 'Sonne', '☀️'],
    [['Ich bin klein und grau.', 'Ich wohne im Feld.', 'Ich sage piep.'], 'Maus', '🐭', 'Krähe', '🐦', 'Hund', '🐕'],
    [['Ich bin schwarz.', 'Ich kann fliegen.', 'Ich rufe: Kra!'], 'Krähe', '🐦', 'Maus', '🐭', 'Katze', '🐈'],
    [['Ich bin aus Papier.', 'Ich fliege an der Schnur.', 'Der Wind hebt mich.'], 'Drachen', '🪁', 'Ball', '⚽', 'Hut', '🎩'],
    [['Ich bin oben am Himmel.', 'Ich bin weiß und weich.', 'Ich bringe Regen.'], 'Wolke', '☁️', 'Sonne', '☀️', 'Mond', '🌙']
  ]);
  add('wk_he03b', 'raetsel', 2, [
    [['Ich bin kurz und stachelig.', 'Nach der Ernte bleibe ich auf dem Feld.', 'Barfuß tue ich weh.'], 'Stoppeln', '🌾', 'Blätter', '🍂', 'Federn', '🕊️'],
    [['Ich drehe meine Flügel im Wind.', 'In mir wird Korn zu Mehl.', 'Ich stehe auf dem Hügel.'], 'Windmühle', '⚙️', 'Scheune', '🏚️', 'Brunnen', '⛲'],
    [['Ich wohne unter der Erde.', 'Ich sammle Körner für den Winter.', 'Vor der Krähe verstecke ich mich.'], 'Feldmaus', '🐭', 'Regenwurm', '🐛', 'Igel', '🦔'],
    [['Ich halte den Drachen fest.', 'Ich bin lang und dünn.', 'Man wickelt mich auf eine Rolle.'], 'Schnur', '🧵', 'Stock', '🥢', 'Blatt', '🍃'],
    [['Ich bin hell und warm.', 'Am Mittag stehe ich hoch am Himmel.', 'Im Herbst gehe ich früher schlafen.'], 'Sonne', '☀️', 'Mond', '🌙', 'Stern', '⭐']
  ]);
  add('wk_he03b', 'raetsel', 3, [
    [['Im Sommer stand ich hoch und golden auf dem Feld.', 'Dann wurde ich gemäht und gedroschen.', 'Jetzt liege ich gerollt und gebunden am Feldrand.'], 'Stroh', '🌾', 'Laub', '🍂', 'Moos', '🌿'],
    [['Ich habe einen langen Schwanz mit bunten Schleifen.', 'Ohne Wind falle ich einfach herunter.', 'Kinder halten mich an einer langen Schnur.'], 'Drachen', '🪁', 'Fuchs', '🦊', 'Vogel', '🐦'],
    [['Ich habe vier Beine und eine feuchte Nase.', 'Ich renne jedem Drachen hinterher und belle laut.', 'Am Abend liege ich müde vor dem Hoftor.'], 'Hofhund', '🐕', 'Fuchs', '🦊', 'Katze', '🐈'],
    [['Ich bin unsichtbar, aber du kannst mich spüren.', 'Ich zerzause dir die Haare und rüttle an den Bäumen.', 'Im Herbst bin ich oft kräftig und kühl.'], 'Wind', '🌬️', 'Regen', '🌧️', 'Nebel', '🌫️'],
    [['Ich bin schwarz und sehr klug.', 'Auf dem Stoppelfeld suche ich nach Körnern und Würmern.', 'Vor der Vogelscheuche habe ich keine Angst.'], 'Krähe', '🐦', 'Maus', '🐭', 'Taube', '🕊️']
  ]);
  add('wk_he03b', 'paare', 1, [
    ['bild', 'Maus', '🐭', 'Hund', '🐕', 'Krähe', '🐦', 'Drachen', '🪁'],
    ['gegenteil', 'hoch', 'tief', 'schnell', 'langsam', 'groß', 'klein'],
    ['reim', 'Feld', 'Zelt', 'Maus', 'Haus', 'Wind', 'Kind'],
    ['bild', 'Sonne', '☀️', 'Wolke', '☁️', 'Blatt', '🍂', 'Stroh', '🌾'],
    ['reim', 'Band', 'Hand', 'Hut', 'gut', 'Korn', 'Horn']
  ]);
  add('wk_he03b', 'paare', 2, [
    ['gegenteil', 'laut', 'leise', 'voll', 'leer', 'oben', 'unten', 'stark', 'schwach'],
    ['reim', 'Drachen', 'lachen', 'Mühle', 'Stühle', 'Krähe', 'Nähe', 'Schnur', 'Uhr'],
    ['bild', 'Schnecke', '🐌', 'Igel', '🦔', 'Feldmaus', '🐭', 'Regenwurm', '🐛'],
    ['gegenteil', 'nass', 'trocken', 'hell', 'dunkel', 'früh', 'spät', 'weich', 'hart'],
    ['bild', 'Schleife', '🎀', 'Schere', '✂️', 'Papier', '📄', 'Faden', '🧵']
  ]);
  add('wk_he03b', 'paare', 3, [
    ['gegenteil', 'steigen', 'fallen', 'festhalten', 'loslassen', 'aufwickeln', 'abwickeln', 'mutig', 'ängstlich'],
    ['reim', 'Stoppeln', 'hoppeln', 'Strohballen', 'Krallen', 'flattern', 'knattern', 'Schleife', 'Pfeife'],
    ['gegenteil', 'Anfang', 'Ende', 'Himmel', 'Erde', 'vorwärts', 'rückwärts', 'Tag', 'Nacht'],
    ['reim', 'sausen', 'brausen', 'Feldmaus', 'Vogelhaus', 'Wolkenband', 'Kinderhand'],
    ['bild', 'Sonnenblume', '🌻', 'Regenschirm', '☂️', 'Schneckenhaus', '🐌', 'Gänseblümchen', '🌼']
  ]);

  ort('wk_he03c', ['Die Windmühle', 'die Windmühle', 'zur Windmühle', 'der Windmühle'], 3, '#9d8f7a', { wortfamilie: 3, blitz: 3 },
    'Auf dem Hügel dreht die Windmühle ihre Flügel. Der Müller trägt einen Sack voll Korn hinein, und heraus kommt feines Mehl. An der Mühle sammeln wir Wörter, die zu einer Familie gehören, und lesen blitzschnell.',
    ['Such eine Fahne, ein Windrad oder Wäsche im Wind. Bewegt sie sich?', 'Dreh dich langsam im Kreis wie die Flügel einer Mühle.', 'Halte einen nassen Finger in die Luft. Auf welcher Seite wird er kühl?', 'Such einen hohen Platz und schau, wie weit du sehen kannst.'],
    ['Falte aus einem Blatt Papier ein kleines Windrad.', 'Zerreib ein paar Körner zwischen zwei Steinen, wie in der Mühle.', 'Fühl Mehl zwischen den Fingern. Ist es weich oder rau?'],
    'Eine weiße Windmühle mit hölzernen Flügeln auf dem Hügel, davor ein Mehlsack und der Müller mit Hut.');
  add('wk_he03c', 'wortfamilie', 1, [
    ['wind', '🌬️', 'Wind windig', 'Kind'],
    ['mehl', '🍞', 'Mehl mehlig', 'Meer'],
    ['flieg', '🪁', 'fliegen Flieger', 'liegen'],
    ['korn', '🌾', 'Korn Kornfeld', 'Korb'],
    ['dreh', '🔄', 'drehen dreht', 'Reh']
  ]);
  add('wk_he03c', 'wortfamilie', 2, [
    ['mahl', '⚙️', 'mahlen Mahlstein gemahlen', 'malen Maler'],
    ['wind', '🌬️', 'Windmühle Windrad windig', 'Winter Kind'],
    ['drache', '🪁', 'Drachen Drachenschnur Drachenwiese', 'Dach Rachen'],
    ['feld', '🌾', 'Feld Feldmaus Feldweg', 'Geld Fell'],
    ['stroh', '👒', 'Stroh Strohhut Strohballen', 'Strom Rohr']
  ]);
  add('wk_he03c', 'wortfamilie', 3, [
    ['mahl', '⚙️', 'mahlen Mahlstein gemahlen Mahlwerk', 'malen Maler'],
    ['flug', '🕊️', 'Flug Flügel Vogelflug Mühlenflügel', 'Fluss Flur'],
    ['wind', '🌬️', 'windig Windmühle Rückenwind Windstoß', 'winken Rind'],
    ['korn', '🌾', 'Korn Kornfeld Samenkorn körnig', 'Korb Horn'],
    ['dreh', '🔄', 'drehen Drehung umdrehen Drehstuhl', 'Dreck Reh']
  ]);
  add('wk_he03c', 'blitz', 1, [['Wind', 'Kind', 'Rind'], ['Sack', 'Pack', 'Lack'], ['Korn', 'Horn', 'Dorn'], ['Mehl', 'mehr', 'Meer'], ['Hut', 'Mut', 'gut'], ['Rad', 'Rat', 'Bad']]);
  add('wk_he03c', 'blitz', 2, [['Mühle', 'Mühe', 'kühle'], ['Flügel', 'Flegel', 'Hügel'], ['Müller', 'Füller', 'Mäuler'], ['Körner', 'Körbe', 'Hörner'], ['Wolke', 'Welle', 'Wolle'], ['Treppe', 'Truppe', 'Trappe']]);
  add('wk_he03c', 'blitz', 3, [['Windmühle', 'Windmühlen', 'Wassermühle'], ['Mühlenflügel', 'Mühlenhügel', 'Mühlenflegel'], ['Mehlstaub', 'Mehlsack', 'Mehltau'], ['gemahlen', 'gemalen', 'gemahnt'], ['Mahlwerk', 'Mahlwerke', 'Malwerk']]);

  ort('wk_he03d', ['Die Drachenwerkstatt', 'die Drachenwerkstatt', 'in die Drachenwerkstatt', 'der Drachenwerkstatt'], 5, '#b5643f', { rezept: 3, folge: 3 },
    'Am Waldrand steht ein langer Holztisch. Darauf entstehen neue Drachen aus Stäben, Papier und Schnur. Wir lesen, was man dafür braucht, und bringen die Arbeitsschritte in die richtige Reihenfolge.',
    ['Sammle zwei gerade Stöcke, einen langen und einen kurzen.', 'Such draußen etwas, das ganz leicht ist und gut fliegt.', 'Schau einem Vogel zu, wie er im Wind segelt.', 'Such eine Stelle ohne Bäume, an der ein Drache gut steigen könnte.'],
    ['Leg zwei Stöcke zu einem Kreuz und binde sie mit einer Schnur fest.', 'Mal auf ein Blatt Papier ein freundliches Drachengesicht.', 'Schneide aus buntem Papier kleine Schleifen für einen Drachenschwanz.'],
    'Ein Holztisch im Freien, darauf ein halb fertiger Drache, daneben eine Helferin und ein Kind, am Himmel zwei Drachen.');
  add('wk_he03d', 'rezept', 1, [
    ['Ein kleiner Drache', 'Wir brauchen Papier und Schnur.', ['papier 📄 Papier', 'schnur 🧵 Schnur', 'apfel 🍎 Apfel', 'loeffel 🥄 Löffel'], 'papier schnur'],
    ['Der Drachenschwanz', 'Wir brauchen eine Schere und ein Band.', ['schere ✂️ Schere', 'band 🎀 Band', 'topf 🍲 Topf', 'hut 🎩 Hut'], 'schere band'],
    ['Ein Drachengesicht', 'Wir brauchen einen Pinsel und Farbe.', ['pinsel 🖌️ Pinsel', 'farbe 🎨 Farbe', 'ball ⚽ Ball', 'brot 🍞 Brot'], 'pinsel farbe'],
    ['Das Drachenkreuz', 'Wir brauchen zwei Stäbe und Schnur.', ['stab 🥢 Stäbe', 'schnur 🧵 Schnur', 'pinsel 🖌️ Pinsel', 'tasse ☕ Tasse'], 'stab schnur'],
    ['Die Pause', 'Wir brauchen Tee und einen Apfel.', ['tee 🍵 Tee', 'apfel 🍎 Apfel', 'schere ✂️ Schere', 'pinsel 🖌️ Pinsel'], 'tee apfel']
  ]);
  add('wk_he03d', 'rezept', 2, [
    ['Ein Drache aus Papier', 'Wir brauchen zwei Holzstäbe, buntes Papier und eine lange Schnur.', ['stab 🥢 Holzstäbe', 'papier 📄 Papier', 'schnur 🧵 Schnur', 'loeffel 🥄 Löffel', 'kerze 🕯️ Kerze'], 'stab papier schnur'],
    ['Bunte Schleifen', 'Für die Schleifen nehmen wir eine Schere, rotes Papier und einen Faden.', ['schere ✂️ Schere', 'papier 📄 Papier', 'faden 🧵 Faden', 'hammer 🔨 Hammer', 'glas 🥛 Glas'], 'schere papier faden'],
    ['Augen malen', 'Zum Malen brauchen wir einen Pinsel, Farbe und ein Glas Wasser.', ['pinsel 🖌️ Pinsel', 'farbe 🎨 Farbe', 'wasser 💧 Wasser', 'schnur 🧵 Schnur', 'brot 🍞 Brot'], 'pinsel farbe wasser'],
    ['Picknick am Feld', 'Nach der Arbeit gibt es Brot, Äpfel und warmen Tee.', ['brot 🍞 Brot', 'apfel 🍎 Äpfel', 'tee 🍵 Tee', 'schere ✂️ Schere', 'pinsel 🖌️ Pinsel'], 'brot apfel tee'],
    ['Drachen flicken', 'Ein Loch im Drachen flicken wir mit Kleister und einem Stück Papier.', ['kleister 🥣 Kleister', 'papier 📄 Papier', 'hammer 🔨 Hammer', 'schnur 🧵 Schnur', 'apfel 🍎 Apfel'], 'kleister papier']
  ]);
  add('wk_he03d', 'rezept', 3, [
    ['Der große Drache', 'Für einen großen Drachen brauchen wir zwei lange Holzleisten und festes Papier. Die Schere liegt schon bereit. Farbe und Pinsel brauchen wir heute nicht.', ['leiste 🥢 Holzleisten', 'papier 📄 Papier', 'schere ✂️ Schere', 'pinsel 🖌️ Pinsel', 'farbe 🎨 Farbe'], 'leiste papier schere'],
    ['Der Drachenschwanz', 'Der Schwanz wird aus einer langen Schnur gemacht. Daran knoten wir bunte Schleifen. Eine Schere schneidet die Enden ab. Kleister brauchen wir dafür nicht.', ['schnur 🧵 Schnur', 'band 🎀 Schleifen', 'schere ✂️ Schere', 'kleister 🥣 Kleister', 'papier 📄 Papier'], 'schnur band schere'],
    ['Die Drachenrolle', 'Die Schnur wickeln wir auf eine Rolle. Damit sie nicht in die Finger schneidet, ziehen wir Handschuhe an. Mütze und Schal bleiben heute zu Hause.', ['schnur 🧵 Schnur', 'rolle 🧶 Rolle', 'handschuhe 🧤 Handschuhe', 'muetze 🧢 Mütze', 'schal 🧣 Schal'], 'schnur rolle handschuhe'],
    ['Ein Drache für die Kleinen', 'Der kleine Bruder bekommt einen Drachen aus Seidenpapier. Wir brauchen dafür dünne Stäbe, Seidenpapier und etwas Kleister. Die Farbe ist noch nass, die nehmen wir erst morgen.', ['stab 🥢 Stäbe', 'papier 📄 Seidenpapier', 'kleister 🥣 Kleister', 'farbe 🎨 Farbe', 'tasse ☕ Tasse'], 'stab papier kleister'],
    ['Hinaus aufs Feld', 'Bevor wir losgehen, packen wir den Drachen, die Schnur und eine warme Jacke ein. Auf dem Feld weht heute ein kühler Wind. Die Sonnenbrille brauchen wir nicht.', ['drachen 🪁 Drachen', 'schnur 🧵 Schnur', 'jacke 🧥 Jacke', 'brille 🕶️ Sonnenbrille', 'ball ⚽ Ball'], 'drachen schnur jacke']
  ]);
  add('wk_he03d', 'folge', 1, [
    ['Wir holen Papier.', 'Wir schneiden einen Drachen.', 'Der Drache fliegt.'],
    ['Der Wind kommt.', 'Der Drache steigt.', 'Er tanzt am Himmel.'],
    ['Ich nehme die Schere.', 'Ich schneide ein Band.', 'Ich binde es an.'],
    ['Der Drache fällt.', 'Er liegt im Gras.', 'Ich hebe ihn auf.'],
    ['Wir malen Augen.', 'Die Farbe trocknet.', 'Der Drache ist fertig.']
  ]);
  add('wk_he03d', 'folge', 2, [
    ['Wir legen zwei Stäbe zu einem Kreuz.', 'Wir binden sie mit Schnur fest.', 'Dann kleben wir das Papier darauf.'],
    ['Wir schneiden bunte Schleifen.', 'Wir knoten sie an eine lange Schnur.', 'Jetzt hat der Drache einen Schwanz.'],
    ['Wir gehen auf das Stoppelfeld.', '{name} läuft gegen den Wind.', 'Der Drache steigt hoch hinauf.', 'Wir geben langsam mehr Schnur.'],
    ['Am Abend wird der Wind still.', 'Der Drache sinkt langsam herab.', 'Wir wickeln die Schnur auf.', 'Müde gehen wir nach Hause.'],
    ['Wir rühren den Kleister an.', 'Wir streichen ihn auf die Stäbe.', 'Dann drücken wir das Papier fest.']
  ]);
  add('wk_he03d', 'folge', 3, [
    ['Zuerst suchen wir zwei Holzleisten aus, eine lange und eine kurze.', 'Dann binden wir sie zu einem Kreuz zusammen.', 'Um die Enden spannen wir eine Schnur, so entsteht der Rahmen.', 'Zuletzt kleben wir das Papier auf den Rahmen.'],
    ['Der neue Drache liegt zum Trocknen auf dem Tisch.', 'Am nächsten Morgen weht ein kräftiger Wind.', 'Wir tragen den Drachen hinaus auf das Stoppelfeld.', 'Dort steigt er höher als die Windmühle.'],
    ['Plötzlich reißt die Schnur, und der Drache segelt davon.', 'Er landet weit hinten auf dem Stoppelfeld.', 'Der Hund rennt los und bleibt bei ihm stehen.', 'Wir laufen hinterher und finden ihn zwischen den Strohballen.'],
    ['Wir entdecken ein Loch im Drachenpapier.', 'Wir schneiden ein kleines Stück Papier zurecht.', 'Mit Kleister kleben wir es über das Loch.', 'Am nächsten Tag kann der Drache wieder fliegen.']
  ]);
  kapitel('wk_he03k1', 0, 'Ein alter Drache', 'Auf dem Dachboden der Scheune findet die Bäuerin einen alten Drachen. Das Papier ist eingerissen, und der Schwanz ist ganz kurz. „Mit dem bin ich als Kind über das Stoppelfeld gelaufen“, sagt sie und lächelt. {name} hilft beim Flicken. Zusammen rühren sie Kleister an und schneiden neues Papier zurecht. Aus roten und gelben Bändern knoten sie einen langen Schwanz. Der Hofhund liegt unter dem Tisch und wartet geduldig. Am Abend lehnt der Drache an der Wand und sieht aus wie neu.');
  kapitel('wk_he03k2', 4, 'Hoch über der Mühle', 'Am Morgen pfeift der Wind über das Stoppelfeld. {name} hält die Rolle, und die Bäuerin läuft mit dem Drachen ein Stück gegen den Wind. Dann lässt sie los. Der Drache zittert, schwankt und steigt, höher und immer höher. Bald tanzt er über der Windmühle, und der Müller winkt mit seinem Hut. Der Hofhund springt bellend hinter dem Schatten her. Als die Sonne sinkt, holen sie den Drachen behutsam ein. Eine kleine rote Schleife hat sich gelöst und liegt im Gras. {name} hebt sie auf und steckt sie in die Tasche.');
})(window.L = window.L || {});
