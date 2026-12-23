/* Lieschen – Herbstwoche 4: Michaeli – Mut, Drache und Ritter (wk_he04). Kurzschrift wie in herbst_00_basis.js. */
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
     Woche 4 (22.–28. September): Michaeli – Mut, Drache und Ritter
     Michaeli ist am 29. September, gleich am Anfang der nächsten Woche.
     ==================================================================== */
  woche(4, 'Michaeli: Mut, Drache und Ritter', '#a65a3c', {
    gruss: 'Bald ist Michaeli, das Fest des Mutes. Ein Ritter reitet durchs Herbstland, und in der Höhle schnaubt ein Drache. Gehst du mit über die Mutbrücke?',
    vorschau: 'Bald feiern wir Michaeli. Dann erzählen wir vom Ritter, der dem Drachen ohne Angst begegnet.',
    spruch: ['Ein Ritter reitet durch das Land,', 'ein helles Licht in seiner Hand.', 'Und faucht der Drache noch so sehr,', 'der Mut, der kommt von innen her.'],
    fund: { e: '💎', t: 'Bergkristall' },
    szene: 'Ein Herbstland mit bunten Bäumen und einem blauen Bach. Vorn liegt ein grüner Drache vor seiner Felshöhle zwischen Kristallen, in der Mitte reitet der Ritter auf einem weißen Pferd, ein Kind steht im Laub und über ihnen leuchtet ein goldener Stern, links führt die Mutbrücke über den Bach, hinten steht die Burg mit Fahne, Wimpeln und einer Wächterin.'
  });
  ort('wk_he04a', ['Die Drachenhöhle', 'die Drachenhöhle', 'zur Drachenhöhle', 'der Drachenhöhle'], 0, '#6f8a5a', { fehler: 4, vers: 3 },
    'Am Fuß des Felsens öffnet sich eine dunkle Höhle. Davor liegt ein grüner Drache und hütet seine Kristalle. Er brummt gern Verse, aber manchmal verdreht er ein Wort. Findest du es?',
    ['Heb einen großen Stein an und schau, ob darunter jemand wohnt. Leg ihn danach behutsam zurück.', 'Stell dich an einen schattigen Ort, etwa unter einen Busch. Wie fühlt es sich dort an?', 'Such einen Stein, der glitzert, wenn die Sonne darauf scheint.', 'Ruf unter einer Brücke oder in einem Tunnel leise deinen Namen. Hörst du ein Echo?'],
    ['Knete aus Ton oder Teig einen kleinen, freundlichen Drachen.', 'Leg aus Steinen den Rücken eines Drachen mit vielen Zacken.', 'Mach mit der Hand ein Drachenmaul und lass es leise fauchen.'],
    'Eine Felshöhle mit dunklem Eingang, davor ein grüner Drache mit Zackenrücken, daneben helle Kristalle und Steine.');
  add('wk_he04a', 'fehler', 1, [
    ['Der Drache hat einen langen Schwanz.', 'Schwanz', 'Schwamm', 'Teller', 'Schrank'],
    ['Der Ritter reitet auf dem Pferd.', 'Pferd', 'Herd', 'Pfeil', 'Pfanne'],
    ['Die Burg hat einen Turm.', 'Turm', 'Wurm', 'Hut', 'Arm'],
    ['Der Drache speit Feuer.', 'Feuer', 'Feder', 'Fisch', 'Futter'],
    ['Das Kind geht über die Brücke.', 'Brücke', 'Mücke', 'Bürste', 'Brille'],
    ['Die Fahne weht im Wind.', 'Wind', 'Rind', 'Hand', 'Hund']
  ]);
  add('wk_he04a', 'fehler', 2, [
    ['Die Kristalle im Fels glitzern in der Sonne.', 'glitzern', 'flüstern', 'klettern', 'gießen'],
    ['Der Ritter trägt einen glänzenden Helm.', 'Helm', 'Halm', 'Himmel', 'Hügel'],
    ['Das Pferd frisst Hafer aus dem Eimer.', 'Hafer', 'Hafen', 'Hammer', 'Hose'],
    ['Über den Bach führt eine schmale Brücke.', 'Brücke', 'Krücke', 'Bürste', 'Brille'],
    ['Auf dem Burgturm weht eine rote Fahne.', 'Fahne', 'Pfanne', 'Sahne', 'Zange'],
    ['Der Drache schläft auf einem Haufen Laub.', 'Laub', 'Lob', 'Lied', 'Lust']
  ]);
  add('wk_he04a', 'fehler', 3, [
    ['Michael zieht sein Schwert aus Licht und geht dem Drachen entgegen.', 'Schwert', 'Schwein', 'Schwamm', 'Schwan'],
    ['Der Ritter gibt dem müden Pferd frisches Wasser aus dem Brunnen.', 'Wasser', 'Messer', 'Wolle', 'Wolken'],
    ['Am Eingang der Höhle funkeln helle Kristalle im Sonnenlicht.', 'funkeln', 'munkeln', 'bellen', 'backen'],
    ['Die Wächterin auf der Burgmauer schaut weit über das herbstliche Land.', 'schaut', 'schält', 'schwimmt', 'schnürt'],
    ['Das Kind nimmt allen Mut zusammen und betritt die wackelige Brücke.', 'Mut', 'Hut', 'Brot', 'Salz'],
    ['Der Drache rollt sich zusammen und schnarcht so laut wie ein Gewitter.', 'Gewitter', 'Gewicht', 'Gitter', 'Kissen']
  ]);
  add('wk_he04a', 'vers', 1, [
    [['Der Drache in dem Stein,', 'der schläft ganz _.'], 'allein', 'still', 'lang'],
    [['Das Pferd ist weiß,', 'es läuft im _.'], 'Kreis', 'Wald', 'Feld'],
    [['Der Ritter hat Mut,', 'sein Herz ist _.'], 'gut', 'warm', 'groß'],
    [['Die Fahne weht im Wind,', 'es freut sich jedes _.'], 'Kind', 'Pferd', 'Tier'],
    [['Am Bach, da steht ein Steg,', 'er ist der kürzeste _.'], 'Weg', 'Pfad', 'Gang']
  ]);
  add('wk_he04a', 'vers', 2, [
    [['Der Drache in der Höhle', 'brummt tief in seiner Kehle.', 'Er hütet seinen Stein,', 'der glitzert hell und _.'], 'fein', 'klar', 'bunt'],
    [['Hoch auf dem Burgturm, seht,', 'die rote Fahne weht.', 'Die Wächterin schaut ins Land', 'und hebt zum Gruß die _.'], 'Hand', 'Mütze', 'Fahne'],
    [['Die Brücke schwankt im Wind,', 'das Wasser rauscht geschwind.', 'Doch Schritt für Schritt, ganz sacht,', 'hab ich es bald _.'], 'gemacht', 'geschafft', 'gewagt'],
    [['Mein Pferd ist weiß wie Schnee,', 'es trinkt am klaren See.', 'Dann trägt es mich nach Haus', 'und ruht im Stall sich _.'], 'aus', 'hin', 'schön'],
    [['Michaeli ist nun nah,', 'der Herbst ist wieder da.', 'Der Ritter hebt sein Licht,', 'es strahlt ihm ins _.'], 'Gesicht', 'Auge', 'Herz']
  ]);
  add('wk_he04a', 'vers', 3, [
    [['Der Drache faucht und speit,', 'die Funken stieben weit.', 'Der Ritter bleibt ganz still', 'und weiß, was er nun _.'], 'will', 'tut', 'macht'],
    [['Am Abend, wenn es dämmert,', 'der Specht nicht länger hämmert,', 'dann zündet auf dem Turm', 'die Wächterin ein Licht, trotz _.'], 'Sturm', 'Regen', 'Nebel'],
    [['Mit Michaels Schwert aus Licht', 'fürcht ich die Drachen nicht.', 'Ich geh durch Wald und Feld', 'und trag mein Licht in die _.'], 'Welt', 'Stadt', 'Nacht'],
    [['Tief drinnen in dem Berg', 'da hämmert still ein Zwerg.', 'Er schlägt aus hartem Stein', 'Kristalle, klar und _.'], 'rein', 'hart', 'hell'],
    [['Der Herbstwind fegt das Laub', 'und wirbelt auf den Staub.', 'Doch auf der Brücke, sieh,', 'steht still das Kind und zittert _.'], 'nie', 'kaum', 'sehr']
  ]);

  ort('wk_he04b', ['Der Ritter', 'den Ritter', 'zum Ritter', 'dem Ritter'], 1, '#b0503c', { brief: 2, wer: 4 },
    'Auf seinem weißen Pferd reitet der Ritter durch das Herbstland. Er trägt keinen Zorn im Herzen, nur Mut und ein helles Licht. Er schreibt dir Briefe, und wir finden heraus, wer mit er, sie oder es gemeint ist.',
    ['Geh einen Weg so aufrecht und ruhig wie ein Ritter.', 'Such einen geraden Stock und halte ihn hoch in die Sonne wie ein Schwert aus Licht.', 'Schau einem Pferd oder einem Hund beim Laufen zu. Wie setzt er die Beine?', 'Sag laut einen Satz, der dir Mut macht.'],
    ['Bastle aus Pappe einen kleinen Schild und mal ein Zeichen darauf.', 'Falte aus Goldpapier einen Stern für den Ritter.', 'Bürste einem Kuscheltier das Fell, so wie ein Ritter sein Pferd pflegt.'],
    'Ein Ritter mit silbernem Helm und rotem Umhang auf einem weißen Pferd, daneben ein Kind im bunten Laub, darüber ein goldener Stern.');
  add('wk_he04b', 'brief', 1, [
    ['Der Ritter', 'Hallo {name}, mein Pferd heißt Schneeweiß. Es mag Äpfel. Bring bitte einen mit.', 'Was mag das Pferd?', 'Äpfel', 'Nüsse', 'Fisch'],
    ['Der Ritter', 'Hallo {name}, bald ist Michaeli. Wir treffen uns an der Brücke.', 'Wo treffen wir uns?', 'an der Brücke', 'an der Burg', 'im Stall'],
    ['Die Wächterin', 'Hallo {name}, auf dem Turm weht eine rote Fahne. Siehst du sie?', 'Welche Farbe hat die Fahne?', 'rot', 'blau', 'grün'],
    ['Der Drache', 'Hallo {name}, ich bin gar nicht böse. Ich bin nur oft allein. Besuchst du mich?', 'Wie ist der Drache oft?', 'allein', 'krank', 'laut'],
    ['Der Ritter', 'Hallo {name}, ich habe einen Stern aus Gold. Er hängt an meinem Schild.', 'Wo hängt der Stern?', 'am Schild', 'am Baum', 'am Helm']
  ]);
  add('wk_he04b', 'brief', 2, [
    ['Der Ritter', 'Guten Morgen, {name}! Heute reite ich zur Höhle am Felsen. Der Drache dort schnaubt schon seit Tagen. Ich möchte sehen, was ihm fehlt. Kommst du mit?', 'Wohin reitet der Ritter?', 'zur Höhle am Felsen', 'zur Burg', 'zur Mühle', 'Was möchte der Ritter wissen?', 'was dem Drachen fehlt', 'wie alt der Drache ist', 'wo das Pferd schläft'],
    ['Die Wächterin', 'Hallo {name}, von meinem Turm aus sehe ich das ganze Land. Heute ziehen dunkle Wolken auf. Nimm deine Jacke mit, wenn du zur Burg kommst.', 'Was soll {name} mitnehmen?', 'die Jacke', 'den Schirm', 'die Laterne'],
    ['Der Drache', 'Hallo {name}, vor meiner Höhle liegen bunte Kristalle. Ich zähle sie jeden Abend. Heute fehlt ein kleiner rosa Kristall. Hast du ihn gesehen?', 'Was fehlt dem Drachen?', 'ein rosa Kristall', 'ein roter Apfel', 'ein goldener Stern'],
    ['Die Bäuerin', 'Hallo {name}, zu Michaeli backen wir ein Drachenbrot. Bring bitte Mehl aus der Mühle mit. Den Teig kneten wir zusammen.', 'Was backen sie zu Michaeli?', 'ein Drachenbrot', 'einen Kuchen', 'Plätzchen', 'Was soll {name} mitbringen?', 'Mehl', 'Butter', 'Honig'],
    ['Der Ritter', 'Hallo {name}, mein Pferd hat ein Hufeisen verloren. Ich bringe es heute zum Schmied. Danach warte ich an der Brücke auf dich.', 'Wohin bringt der Ritter das Pferd?', 'zum Schmied', 'zum Bäcker', 'zum Müller']
  ]);
  add('wk_he04b', 'brief', 3, [
    ['Der Ritter', 'Liebe Freunde im Dorf, am Michaelitag lade ich euch auf die Burg ein. Wir zünden im Hof ein großes Feuer an und erzählen die alte Geschichte vom Drachen. Jedes Kind darf eine kleine Laterne mitbringen. Wer möchte, bekommt einen goldenen Stern aus Papier.',
      'Wohin lädt der Ritter ein?', 'auf die Burg', 'in die Höhle', 'in die Mühle', 'Was dürfen die Kinder mitbringen?', 'eine kleine Laterne', 'einen Drachen', 'ein Pferd', 'Was bekommt man aus Papier?', 'einen goldenen Stern', 'eine Krone', 'ein Schwert'],
    ['Der Drache', 'Lieber Ritter, seit du bei mir warst, schlafe ich ruhiger. Die Laterne, die du mir dagelassen hast, leuchtet in meiner Höhle. Ich fauche nur noch, wenn ich niesen muss. Komm bald wieder und bring das Kind mit.',
      'Was leuchtet in der Höhle?', 'die Laterne vom Ritter', 'ein Feuer', 'der Mond', 'Wann faucht der Drache noch?', 'wenn er niesen muss', 'wenn er Hunger hat', 'wenn es regnet'],
    ['Die Wächterin', 'Hallo {name}, die Brücke über den Bach ist alt und wackelt ein wenig. Halte dich gut am Geländer fest und geh langsam. Auf der anderen Seite wartet der Ritter mit seinem Pferd. Er bringt dich sicher zur Burg.',
      'Woran soll sich {name} festhalten?', 'am Geländer', 'am Pferd', 'am Baum', 'Wer wartet auf der anderen Seite?', 'der Ritter', 'der Drache', 'die Bäuerin'],
    ['Der Müller', 'Hallo {name}, der Ritter hat mir erzählt, dass du über die Mutbrücke gegangen bist. Ich habe dir einen kleinen Sack Mehl gefüllt. Daraus könnt ihr ein Drachenbrot backen. Die Rosinen werden seine Augen.',
      'Was hat der Müller gefüllt?', 'einen Sack Mehl', 'einen Krug Milch', 'einen Korb Äpfel', 'Was werden die Rosinen?', 'die Augen', 'die Zähne', 'die Zacken'],
    ['Der Ritter', 'Guten Tag, {name}! Morgen früh reite ich in den Wald hinter der Mühle. Dort hat sich ein Fohlen verlaufen. Es ist braun und hat einen weißen Fleck auf der Stirn. Hilfst du mir suchen?',
      'Wohin reitet der Ritter?', 'in den Wald hinter der Mühle', 'zur Höhle', 'zum Bach', 'Woran erkennt man das Fohlen?', 'an dem weißen Fleck', 'an der roten Mähne', 'an der Glocke']
  ]);
  add('wk_he04b', 'wer', 1, [
    ['Der Ritter hat ein Pferd. *Es* ist weiß.', 1, 'Ritter', '🛡️', 'Pferd', '🐎'],
    ['Der Drache hat eine Höhle. *Sie* ist dunkel.', 1, 'Drache', '🐉', 'Höhle', '🕳️'],
    ['Die Burg hat einen Turm. *Er* ist hoch.', 1, 'Burg', '🏰', 'Turm', '🗼'],
    ['Das Kind sieht den Ritter. *Er* winkt.', 1, 'Kind', '🧒', 'Ritter', '🛡️'],
    ['Die Fahne hängt am Turm. *Sie* ist rot.', 0, 'Fahne', '🚩', 'Turm', '🗼'],
    ['Der Bach hat eine Brücke. *Sie* ist alt.', 1, 'Bach', '🏞️', 'Brücke', '🌉']
  ]);
  add('wk_he04b', 'wer', 2, [
    ['Der Drache liegt vor der Höhle. Plötzlich niest *er* laut.', 0, 'Drache', '🐉', 'Höhle', '🕳️'],
    ['Die Wächterin steht auf dem Turm. *Sie* schaut weit ins Land.', 0, 'Wächterin', '💂', 'Turm', '🗼'],
    ['Das Pferd trinkt am Bach. Dann trägt *es* den Ritter weiter.', 0, 'Pferd', '🐎', 'Ritter', '🛡️'],
    ['Der Ritter gibt dem Kind einen Stern. *Es* freut sich sehr.', 1, 'Ritter', '🛡️', 'Kind', '🧒'],
    ['Die Brücke führt über den Bach. *Er* rauscht laut.', 1, 'Brücke', '🌉', 'Bach', '🏞️'],
    ['Der Kristall liegt in der Hand. *Sie* ist ganz warm.', 1, 'Kristall', '💎', 'Hand', '✋']
  ]);
  add('wk_he04b', 'wer', 3, [
    ['Der Ritter reitet zur Höhle. Der Drache hebt den Kopf. *Er* hat den Ritter schon gehört.', 1, 'Ritter', '🛡️', 'Drache', '🐉'],
    ['Die Wächterin ruft dem Kind etwas zu. *Es* winkt fröhlich zurück.', 1, 'Wächterin', '💂', 'Kind', '🧒'],
    ['Das Pferd bleibt vor der Brücke stehen. *Sie* wackelt im Wind, und das Pferd hat ein wenig Angst.', 1, 'Pferd', '🐎', 'Brücke', '🌉', 'Ritter', '🛡️'],
    ['Der Drache schenkt dem Kind einen Kristall. *Er* leuchtet rosa im Licht.', 1, 'Drache', '🐉', 'Kristall', '💎', 'Kind', '🧒'],
    ['Der Ritter und das Kind gehen zur Burg. Am Tor hebt *er* das Kind auf das Pferd.', 0, 'Ritter', '🛡️', 'Kind', '🧒', 'Pferd', '🐎'],
    ['Das Kind steht vor der Brücke. *Es* nimmt allen Mut zusammen und geht los.', 0, 'Kind', '🧒', 'Brücke', '🌉', 'Bach', '🏞️']
  ]);

  ort('wk_he04c', ['Die Mutbrücke', 'die Mutbrücke', 'zur Mutbrücke', 'der Mutbrücke'], 3, '#5f86a0', { weg: 3, puzzle: 3 },
    'Über den blauen Bach führt eine schmale Holzbrücke. Sie schwankt ein wenig, wenn man darübergeht, darum heißt sie die Mutbrücke. Hier lesen wir, welchen Weg wir gehen sollen, und legen Sätze Wort für Wort.',
    ['Balanciere über einen Baumstamm oder eine Mauerkante. Die Arme helfen dir dabei.', 'Such einen kleinen Graben oder eine Pfütze und spring darüber.', 'Geh mit geschlossenen Augen drei Schritte, während dich jemand an der Hand hält.', 'Wirf ein Blatt in fließendes Wasser und schau, wohin es schwimmt.'],
    ['Bau aus Stöckchen eine kleine Brücke über zwei Steine.', 'Leg eine Schnur auf den Boden und geh langsam darauf entlang.', 'Leg einen Bach aus blauen Tüchern oder Papierstreifen auf den Boden.'],
    'Eine schmale Holzbrücke mit Geländer über einem blauen Bach, auf der Brücke ein Kind, am Ufer ein heller Kristall.');
  add('wk_he04c', 'weg', 1, [
    ['Geh zur Brücke. Dann geh zur Burg.', ['bruecke 🌉 Brücke', 'burg 🏰 Burg', 'hoehle 🕳️ Höhle', 'baum 🌳 Baum'], 'bruecke burg'],
    ['Geh zum Pferd. Dann geh zum Baum.', ['pferd 🐎 Pferd', 'baum 🌳 Baum', 'pilz 🍄 Pilz', 'fahne 🚩 Fahne'], 'pferd baum'],
    ['Lauf zum Pilz und dann zur Höhle.', ['pilz 🍄 Pilz', 'hoehle 🕳️ Höhle', 'burg 🏰 Burg', 'pferd 🐎 Pferd'], 'pilz hoehle'],
    ['Geh zur Fahne. Dann geh zum Stern.', ['fahne 🚩 Fahne', 'stern ⭐ Stern', 'baum 🌳 Baum', 'bruecke 🌉 Brücke'], 'fahne stern'],
    ['Geh zum Bach. Dann lauf zum Tor.', ['bach 🏞️ Bach', 'tor 🚪 Tor', 'pilz 🍄 Pilz', 'stern ⭐ Stern'], 'bach tor']
  ]);
  add('wk_he04c', 'weg', 2, [
    ['Geh erst zum Kristall, dann über die Brücke und dann zum Pferd.', ['kristall 💎 Kristall', 'bruecke 🌉 Brücke', 'pferd 🐎 Pferd', 'hoehle 🕳️ Höhle', 'pilz 🍄 Pilz'], 'kristall bruecke pferd'],
    ['Lauf zuerst zum Baum. Danach gehst du zur Brücke und zum Turm.', ['baum 🌳 Baum', 'bruecke 🌉 Brücke', 'turm 🗼 Turm', 'bach 🏞️ Bach', 'fahne 🚩 Fahne'], 'baum bruecke turm'],
    ['Geh zum Laub, dann zum Pilz und dann zur Burg.', ['laub 🍂 Laub', 'pilz 🍄 Pilz', 'burg 🏰 Burg', 'pferd 🐎 Pferd', 'hoehle 🕳️ Höhle'], 'laub pilz burg'],
    ['Hol am Bach Wasser. Bring es zum Pferd. Geh dann zum Tor.', ['bach 🏞️ Bach', 'pferd 🐎 Pferd', 'tor 🚪 Tor', 'stern ⭐ Stern', 'baum 🌳 Baum'], 'bach pferd tor'],
    ['Geh von der Höhle zur Brücke und dann weiter zum Baum.', ['hoehle 🕳️ Höhle', 'bruecke 🌉 Brücke', 'baum 🌳 Baum', 'burg 🏰 Burg', 'kristall 💎 Kristall'], 'hoehle bruecke baum']
  ]);
  add('wk_he04c', 'weg', 3, [
    ['Bevor du über die Brücke gehst, hol am Bach einen Schluck Wasser. Zuletzt wartest du am Burgtor.', ['bruecke 🌉 Brücke', 'bach 🏞️ Bach', 'tor 🚪 Burgtor', 'hoehle 🕳️ Höhle', 'pferd 🐎 Pferd', 'pilz 🍄 Pilz'], 'bach bruecke tor'],
    ['Der Ritter reitet zuerst zur Höhle und grüßt den Drachen. Dann reitet er nicht über die Brücke, sondern am Bach entlang zum Turm.', ['hoehle 🕳️ Höhle', 'bruecke 🌉 Brücke', 'bach 🏞️ Bach', 'turm 🗼 Turm', 'baum 🌳 Baum', 'fahne 🚩 Fahne'], 'hoehle bach turm'],
    ['Such zuerst den Kristall im Laub. Bring ihn dem Drachen in die Höhle. Danach gehst du über die Brücke zur Burg.', ['kristall 💎 Kristall', 'hoehle 🕳️ Höhle', 'bruecke 🌉 Brücke', 'burg 🏰 Burg', 'pilz 🍄 Pilz', 'pferd 🐎 Pferd'], 'kristall hoehle bruecke burg'],
    ['Das Pferd ist durstig. Führ es erst zum Bach und dann unter den großen Baum in den Schatten. Den Pilz lässt du stehen. Am Abend bringst du es in den Stall.', ['bach 🏞️ Bach', 'baum 🌳 Baum', 'pilz 🍄 Pilz', 'stall 🐴 Stall', 'burg 🏰 Burg', 'feuer 🔥 Feuer'], 'bach baum stall'],
    ['Die Wächterin schickt dich los. Lauf zuerst zum Baum und dann zur Brücke. Geh nicht in die Höhle! Warte am Bach, bis der Ritter kommt.', ['baum 🌳 Baum', 'bruecke 🌉 Brücke', 'hoehle 🕳️ Höhle', 'bach 🏞️ Bach', 'turm 🗼 Turm', 'pilz 🍄 Pilz'], 'baum bruecke bach']
  ]);
  add('wk_he04c', 'puzzle', 1, ['Der Drache/schläft/in der Höhle.', 'Das Pferd/ist/weiß.', 'Die Brücke/ist/schmal.', 'Der Ritter/hat/Mut.', 'Die Fahne/weht/im Wind.']);
  add('wk_he04c', 'puzzle', 2, ['Der Ritter/reitet/auf einem/weißen Pferd.', 'Das Kind/hält sich/am Geländer/fest.', 'Der Drache/zählt/seine bunten/Kristalle.', 'Die Wächterin/schaut/vom Turm/ins Land.', 'Das Pferd/trinkt/am kühlen/Bach.']);
  add('wk_he04c', 'puzzle', 3, ['Mit kleinen Schritten/geht das Kind/über die/schwankende Brücke.', 'Auf der anderen Seite/wartet der Ritter/mit seinem/weißen Pferd.', 'Unter den alten Brettern/rauscht/das kalte/Wasser.', 'Mitten auf der Brücke/bleibt das Kind/kurz/stehen.', 'Der Herbstwind/spielt/mit den bunten Blättern/am Ufer.']);

  ort('wk_he04d', ['Die Burg', 'die Burg', 'zur Burg', 'der Burg'], 5, '#8a8a86', { minibuch: 2, wortbild: 4 },
    'Oben auf dem Hügel steht die alte Burg. Bunte Wimpel hängen am Tor, und die Wächterin schaut weit ins Land. In der Burgstube liegen kleine Bücher, und an den Wänden hängen Schilder, die man ganz genau lesen muss.',
    ['Such den höchsten Platz in deiner Nähe und schau von dort ins Land.', 'Bau aus Steinen oder Sand eine kleine Mauer.', 'Zähl die Fenster an einem großen Haus.', 'Such eine Fahne oder ein Tuch, das im Wind weht.'],
    ['Bau aus Bauklötzen eine Burg mit einem Turm.', 'Mal einen Wimpel in deiner Lieblingsfarbe und häng ihn auf.', 'Falte aus Papier eine Krone oder einen Helm.'],
    'Eine graue Steinburg mit Turm und Zinnen, oben eine rote Fahne, bunte Wimpel am Tor, davor eine Wächterin mit silbernem Helm.');
  add('wk_he04d', 'minibuch', 1, [
    ['Die Burg', '🏰', ['Die Burg ist alt.', 'Sie hat einen Turm.', 'Oben weht eine Fahne.'], 'Was weht oben?', 'eine Fahne', 'ein Hut', 'ein Blatt'],
    ['Das Pferd', '🐎', ['Das Pferd ist weiß.', 'Es frisst Hafer.', 'Dann schläft es im Stall.'], 'Was frisst das Pferd?', 'Hafer', 'Fisch', 'Eis'],
    ['Der Drache', '🐉', ['Der Drache ist grün.', 'Er hat eine Höhle.', 'Er mag es warm.'], 'Was hat der Drache?', 'eine Höhle', 'ein Boot', 'ein Haus'],
    ['Über die Brücke', '🌉', ['Die Brücke wackelt.', 'Ich halte mich fest.', 'Ich gehe los.', 'Jetzt bin ich drüben!'], 'Was macht die Brücke?', 'Sie wackelt.', 'Sie singt.', 'Sie fliegt.']
  ]);
  add('wk_he04d', 'minibuch', 2, [
    ['Die Wächterin', '💂', ['Die Wächterin wohnt oben im Turm.', 'Jeden Morgen schaut sie weit ins Land.', 'Wenn ein Gast kommt, läutet sie die Glocke.'], 'Wann läutet sie die Glocke?', 'wenn ein Gast kommt', 'wenn es regnet', 'wenn sie Hunger hat'],
    ['Das Burgtor', '🚪', ['Das Burgtor ist aus dickem Holz.', 'Am Abend wird es geschlossen.', 'Am Morgen öffnet es sich knarrend.'], 'Woraus ist das Tor?', 'aus dickem Holz', 'aus Glas', 'aus Papier'],
    ['Das Drachenbrot', '🥖', ['In der Burgküche wird Brot gebacken.', 'Die Köchin formt einen Drachen aus Teig.', 'Er bekommt Augen aus Rosinen.', '{name} darf den Schwanz formen.'], 'Was formt die Köchin?', 'einen Drachen', 'einen Stern', 'ein Pferd'],
    ['Die Wimpel', '🚩', ['Über dem Tor hängt eine lange Schnur.', 'Daran flattern rote und gelbe Wimpel.', 'Zu Michaeli schmücken sie den ganzen Hof.'], 'Welche Farben haben die Wimpel?', 'rot und gelb', 'blau und grün', 'schwarz und weiß']
  ]);
  add('wk_he04d', 'minibuch', 3, [
    ['Das Fest auf der Burg', '🔥', ['Am Michaelitag ist der Burghof voller Menschen. In der Mitte brennt ein großes Feuer.', 'Die Wächterin erzählt die Geschichte vom Ritter und vom Drachen. Alle hören still zu.', 'Zum Schluss bekommt jedes Kind ein Stück vom Drachenbrot. Es schmeckt nach Honig.'], 'Wonach schmeckt das Drachenbrot?', 'nach Honig', 'nach Salz', 'nach Äpfeln'],
    ['Der Ritter kommt heim', '🐎', ['Spät am Abend klappern Hufe über die Zugbrücke. Der Ritter kehrt heim.', 'Er bringt keinen Schatz mit, nur einen kleinen Kristall vom Drachen.', '„Der Drache und ich sind jetzt Freunde“, sagt er und lächelt.'], 'Was bringt der Ritter mit?', 'einen kleinen Kristall', 'einen Sack Gold', 'einen Drachen'],
    ['Die Burgkatze', '🐈', ['Auf der Burgmauer sonnt sich eine graue Katze. Sie hat keine Angst vor der Höhe.', 'Wenn die Mäuse im Kornspeicher rascheln, spitzt sie die Ohren.', 'Am Abend schläft sie am warmen Herd in der Küche.'], 'Wo schläft die Katze am Abend?', 'am warmen Herd', 'auf dem Turm', 'im Pferdestall'],
    ['Der Brief im Turm', '📜', ['Im obersten Turmzimmer steht eine alte Truhe. Darin findet {name} einen Brief.', 'Er ist mit Wachs verschlossen und riecht nach Staub.', 'Darin steht: Wer mutig ist, muss nicht laut sein. {name} denkt lange darüber nach.'], 'Wo steht die Truhe?', 'im obersten Turmzimmer', 'im Keller', 'im Stall']
  ]);
  add('wk_he04d', 'wortbild', 1, [['Burg', 'Brug', 'Berg', '🏰'], ['Turm', 'Trum', 'Turn', '🗼'], ['Pferd', 'Pfred', 'Pferb', '🐎'], ['Tor', 'Tro', 'Ror', '🚪'], ['Stern', 'Strem', 'Stren', '⭐'], ['Fahne', 'Fahme', 'Fanhe', '🚩']]);
  add('wk_he04d', 'wortbild', 2, [['Drache', 'Drahce', 'Dracke', '🐉'], ['Ritter', 'Ritta', 'Ritler', '🛡️'], ['Brücke', 'Brüke', 'Bücke', '🌉'], ['Kristall', 'Kristal', 'Kirstall', '💎'], ['Krone', 'Korne', 'Krohne', '👑'], ['Wimpel', 'Wimbel', 'Wipmel', '🚩']]);
  add('wk_he04d', 'wortbild', 3, [['Zugbrücke', 'Zugbrüke', 'Zuckbrücke', '🌉'], ['Burgmauer', 'Burgmaurer', 'Burgmaure', '🧱'], ['Drachenhöhle', 'Drachenhöle', 'Drachenhölle', '🐉'], ['Ritterrüstung', 'Ritterrüstnug', 'Riterrüstung', '🛡️'], ['Wächterin', 'Wechterin', 'Wächtherin', '💂'], ['Bergkristall', 'Bergkristal', 'Berkristall', '💎']]);
  kapitel('wk_he04k1', 0, 'Das Schnauben am Felsen', 'Seit ein paar Tagen hört man am Felsen ein tiefes Schnauben. „Das ist der Drache in der Höhle“, sagt die Bäuerin. „Bald ist Michaeli, da erzählt man sich, wie ein Ritter ohne Angst zum Drachen ging.“ {name} bekommt ein mulmiges Gefühl im Bauch. Am Nachmittag reitet der Ritter auf seinem weißen Pferd vorbei. Er hält an und schaut {name} freundlich an. „Mut heißt nicht, dass man keine Angst hat“, sagt er. „Mut heißt, dass man trotzdem einen Schritt macht.“ Dann lädt er {name} ein, morgen mit ihm zur Höhle zu gehen.');
  kapitel('wk_he04k2', 4, 'Über die Mutbrücke', 'Am Morgen stehen der Ritter und {name} vor der schmalen Brücke, unter der der Bach rauscht. {name} hält sich am Geländer fest und setzt einen Fuß vor den anderen. Mitten auf der Brücke bleibt {name} kurz stehen, atmet tief und geht weiter. Vor der Höhle liegt der grüne Drache und blinzelt in die Sonne. Er faucht nicht, er niest nur, und eine kleine Rauchwolke steigt auf. Der Ritter stellt eine Laterne vor die dunkle Höhle. „Damit du nachts nicht allein im Dunkeln bist“, sagt er. Da legt der Drache den Kopf ins Laub und schnauft zufrieden. Zum Abschied rollt er {name} einen kleinen Kristall vor die Füße.');
})(window.L = window.L || {});
