/* Lieschen – Herbstwoche 9 (27. Oktober bis 2. November): Die Zugvögel ziehen fort. Eigene IIFE, Helfer wie in herbst_00_basis.js. */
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
     Woche 9 (27. Oktober – 2. November): Die Zugvögel ziehen fort
     ==================================================================== */
  woche(9, 'Die Zugvögel ziehen fort', '#a27a55', {
    gruss: 'Hoch am Himmel rufen die Wildgänse. Sie ziehen nach Süden, und die Schwalben sind schon fort. Komm, wir winken ihnen nach!',
    vorschau: 'Bald sammeln sich die Zugvögel. Dann ziehen die Wildgänse rufend über das leere Feld.',
    spruch: ['Die Gänse ziehen hoch und weit,', 'der Weg ist lang, die Welt ist breit.', 'Lebt wohl, ihr Vögel, gute Reise,', 'im Frühling singt ihr wieder leise.'],
    fund: { e: '🦢', t: 'Weiße Gänsefeder' },
    szene: 'Ein Herbstabend über Feld und See, am Himmel zieht ein Keil Wildgänse nach Süden. Vorn rasten weiße Gänse auf dem Acker, ein Kind schaut zu, daneben ein Strohballen. Am Haus sitzen Schwalben auf dem Draht. Am See sammeln sich Gänse, Schwäne und eine Ente, ein Storch steht im Schilf. Hinten trägt ein kahler Baum ein leeres Nest, darunter sitzt ein Eichhörnchen im bunten Laub.'
  });

  ort('wk_he09a', ['Die Wildgänse', 'die Wildgänse', 'zu den Wildgänsen', 'den Wildgänsen'], 0, '#b08f5a', { dialog: 3, vers: 3 },
    'Auf dem abgeernteten Acker rasten die Wildgänse. Sie schnattern und fressen sich satt für den langen Flug. Hier hören wir, wer was sagt, und finden Reimwörter für kleine Verse.',
    ['Schau in den Himmel. Siehst du Vögel, die in einer langen Reihe fliegen?', 'Hör genau hin: Ruft draußen ein Vogel? Mach den Ruf ganz leise nach.', 'Lauf wie eine Gans mit kleinen, wackligen Schritten über die Wiese.', 'Stell dich mit dem Gesicht in den Wind. Woher kommt er heute?'],
    ['Falte aus Papier einen Vogel und lass ihn durch das Zimmer segeln.', 'Breite die Arme aus und schlag sie langsam auf und ab, zehnmal.', 'Leg aus Bohnen oder Steinchen einen Keil, so wie die Gänse fliegen.'],
    'Weiße Wildgänse auf dem braunen Acker, ein Kind schaut ihnen zu, daneben ein runder Strohballen und ein Mensch auf dem Feldweg.');
  add('wk_he09a', 'dialog', 1, [
    [['Gans', '🦢', 'Kind', '👧'], 1, 'Wohin fliegst du?', 0, 'Ich fliege nach Süden.'],
    [['Gans', '🦢', 'Maus', '🐭'], 1, 'Du bist so groß!', 0, 'Und du bist so klein.'],
    [['Gans', '🦢', 'Hund', '🐕'], 1, 'Wau! Darf ich mit?', 0, 'Du hast keine Flügel.'],
    [['Gans', '🦢', 'Kind', '🧒'], 1, 'Bleib doch hier!', 0, 'Hier wird es bald kalt.'],
    [['Gans', '🦢', 'Bäuerin', '👩‍🌾'], 1, 'Gute Reise, ihr Gänse!', 0, 'Danke! Bis zum Frühling!']
  ]);
  add('wk_he09a', 'dialog', 2, [
    [['Mutter Gans', '🦢', 'Gänseküken', '🐥'], 1, 'Ist der Weg sehr weit?', 0, 'Ja, aber wir fliegen zusammen.', 1, 'Dann habe ich keine Angst.'],
    [['Kind', '🧒', 'Bäuerin', '👩‍🌾'], 0, 'Warum fliegen die Gänse in einem Keil?', 1, 'So spart jede Gans ein wenig Kraft.', 0, 'Dann wechseln sie sich vorne bestimmt ab.'],
    [['Gans', '🦢', 'Krähe', '🐦'], 1, 'Warum ruft ihr so laut?', 0, 'Damit keiner von uns verloren geht.', 1, 'Ich bleibe lieber den Winter hier.'],
    [['Hofhund', '🐕', 'Gans', '🦢'], 1, 'Wir fressen nur die liegen gebliebenen Körner.', 0, 'Dann dürft ihr bleiben, bis ihr satt seid.', 1, 'Danke! Morgen früh ziehen wir weiter.'],
    [['Igel', '🦔', 'Gans', '🦢'], 0, 'Ich fliege nicht weg, ich schlafe im Laub.', 1, 'Und wir fliegen dahin, wo es warm ist.', 0, 'Dann träume ich im Winter von euch.']
  ]);
  add('wk_he09a', 'dialog', 3, [
    [['Großvater', '👴', 'Kind', '🧒'], 1, 'Woher kennen die Gänse den Weg in den Süden?', 0, 'Die Alten fliegen ihn jedes Jahr und zeigen ihn den Jungen.', 1, 'Und im Frühling finden sie wieder zurück?', 0, 'Ja, oft sogar auf denselben Acker.'],
    [['Wildgans', '🦢', 'Ente', '🦆'], 1, 'Ich bleibe den ganzen Winter auf unserem See.', 0, 'Wir fliegen weiter, bis das Wasser nicht mehr zufriert.', 1, 'Dann grüß die Sonne im Süden von mir!'],
    [['Bäuerin', '👩‍🌾', 'Kind', '🧒'], 1, 'Hörst du das laute Rufen hoch am Himmel?', 0, 'Das sind die Wildgänse. Jetzt kommt bald der Winter.', 1, 'Ich winke ihnen, bis sie hinter dem Wald verschwinden.'],
    [['Leitgans', '🦢', 'Junge Gans', '🐥'], 1, 'Meine Flügel sind schon ganz müde.', 0, 'Flieg dicht hinter mir, dann trägt dich mein Wind.', 1, 'Danke, so geht es viel leichter.', 0, 'Bald rasten wir an einem stillen See.']
  ]);
  add('wk_he09a', 'vers', 1, [
    [['Der Wind ist kalt,', 'der Winter kommt _.'], 'bald', 'spät', 'heute'],
    [['Die Gans fliegt fort', 'an einen warmen _.'], 'Ort', 'Platz', 'Berg'],
    [['Die Feder ist weich,', 'sie fällt in den _.'], 'Teich', 'See', 'Bach'],
    [['Das Feld ist leer,', 'die Gans fliegt übers _.'], 'Meer', 'Land', 'Dach'],
    [['Ich seh die Gans,', 'sie fliegt wie im _.'], 'Tanz', 'Spiel', 'Traum']
  ]);
  add('wk_he09a', 'vers', 2, [
    [['Die Blätter fallen, bunt und leicht,', 'der Sommer hat sein End erreicht.', 'Die Schwalben sammeln sich am Haus', 'und fliegen bald nach Süden _.'], 'hinaus', 'fort', 'weg'],
    [['Die Gänse rufen laut und klar,', 'so ziehen sie fort in jedem Jahr.', 'Sie fliegen über Wald und Feld', 'und sehen viel von unsrer _.'], 'Welt', 'Erde', 'Stadt'],
    [['Der Storch steht still auf einem Bein,', 'bald wird er schon im Süden sein.', 'Er klappert noch ein letztes Mal', 'und fliegt dann fort aus unserm _.'], 'Tal', 'Dorf', 'Wald'],
    [['Im Apfelbaum das Nest ist leer,', 'dort piept kein kleiner Vogel _.'], 'mehr', 'hier', 'laut'],
    [['Die Wildgans hebt sich in die Luft,', 'es riecht nach Laub und Herbstesduft.', 'Sie zieht davon in langer Reih', 'und ruft uns zu: Wir sind so _.'], 'frei', 'froh', 'weit']
  ]);
  add('wk_he09a', 'vers', 3, [
    [['Wenn morgens Nebel liegt im Tal', 'und Felder werden leer und kahl,', 'dann sammeln sich die Schwalben schon', 'und singen einen leisen _.'], 'Ton', 'Klang', 'Laut'],
    [['Der Storch braucht keinen Koffer, nein,', 'er packt nur Wind und Sonne ein.', 'Er fliegt bis an das warme Meer', 'und kommt im Frühling wieder _.'], 'her', 'hin', 'an'],
    [['Am See, da rastet Schwan und Gans,', 'die Sonne gibt den letzten Glanz.', 'Dann steigen sie mit lautem Schrei', 'hoch in die Luft, der Tag ist _.'], 'vorbei', 'aus', 'fort'],
    [['Die Wildgans kennt den weiten Weg,', 'sie braucht kein Schild und keinen Steg.', 'Sie folgt dem Fluss, sie folgt dem Licht,', 'und ihre Heimat vergisst sie _.'], 'nicht', 'gern', 'gut'],
    [['Die Kraniche, so grau und groß,', 'sie fliegen über Feld und Moos.', 'Ihr Rufen klingt wie ein Gedicht,', 'dann sind sie fort, man sieht sie _.'], 'nicht', 'gern', 'oft']
  ]);

  ort('wk_he09b', ['Der Schwalbendraht', 'den Schwalbendraht', 'zum Schwalbendraht', 'dem Schwalbendraht'], 1, '#8c7a6e', { schlange: 3, wortfamilie: 3 },
    'Am Haus spannt sich ein langer Draht von Pfahl zu Pfahl. Dort saßen die Schwalben dicht an dicht und zwitscherten zum Abschied. Hier trennen wir Wortschlangen und sammeln Wörter einer Familie.',
    ['Such draußen eine Leitung, einen Zaun oder einen Ast. Sitzt dort ein Vogel?', 'Schau unter ein Dach. Klebt dort vielleicht ein altes Nest?', 'Lauf so schnell und leicht wie eine Schwalbe im Zickzack über die Wiese.', 'Zähl die Vögel, die du heute draußen siehst.'],
    ['Spann einen Faden zwischen zwei Stühle und häng kleine Papiervögel daran.', 'Mal mit dem Finger einen Schwalbenschwanz in die Luft: eine Gabel mit zwei Spitzen.', 'Wink mit einem Tuch zum Abschied, erst langsam, dann schnell.'],
    'Ein kleines Haus mit rotem Dach, davor ein langer Draht zwischen zwei Pfählen mit vielen Schwalben, ein Kind schaut hinauf.');
  add('wk_he09b', 'schlange', 1, ['Die Schwalbe fliegt.', 'Der Draht ist lang.', 'Wir winken dir.', 'Das Nest ist leer.', 'Sie fliegt weit weg.']);
  add('wk_he09b', 'schlange', 2, ['Die Schwalben sitzen auf dem Draht.', 'Bald fliegen sie in den Süden.', 'Unter dem Dach klebt ein Nest.', 'Die Jungen können schon gut fliegen.', 'Sie zwitschern laut zum Abschied.']);
  add('wk_he09b', 'schlange', 3, ['Die Schwalben fangen Mücken im Flug.', 'Im Frühling kommen sie zum alten Nest zurück.', 'Auf der Leitung sitzen viele Schwalben dicht an dicht.', 'Im Stall haben die Schwalben den ganzen Sommer gebrütet.', 'Ihr Schwanz sieht aus wie eine kleine Gabel.']);
  add('wk_he09b', 'wortfamilie', 1, [
    ['nest', '🐣', 'Nest Nester Vogelnest', 'Netz'],
    ['ruf', '📢', 'rufen Ruf ruft', 'Rabe'],
    ['wink', '👋', 'winken winkt Wink', 'Wind'],
    ['draht', '🐦', 'Draht Drähte Drahtzaun', 'Rad'],
    ['schwalb', '🐦', 'Schwalbe Schwalben Schwalbennest', 'Schwan']
  ]);
  add('wk_he09b', 'wortfamilie', 2, [
    ['zieh', '🦢', 'ziehen zieht wegziehen', 'Ziege'],
    ['warm', '☀️', 'warm Wärme erwärmen', 'Wurm'],
    ['reis', '🧳', 'reisen Reise Reisetasche', 'Riese'],
    ['flieg', '🐦', 'fliegen fliegt davonfliegen', 'Fliese'],
    ['sing', '🎵', 'singen singt Singvogel', 'Sinn']
  ]);
  add('wk_he09b', 'wortfamilie', 3, [
    ['flug', '🦢', 'Flug Abflug Vogelflug Flügel', 'Pflug Fluss'],
    ['abschied', '👋', 'Abschied verabschieden Abschiedslied', 'Abschnitt Scheibe'],
    ['zug', '🦢', 'Zug Zugvogel Vogelzug', 'Zunge Zucker'],
    ['nest', '🐣', 'Nest Nester Vogelnest Schwalbennest', 'Nebel Westen'],
    ['süd', '🧭', 'Süden südlich Südwind', 'Suppe süß']
  ]);

  ort('wk_he09c', ['Der Sammelplatz am See', 'den Sammelplatz am See', 'zum Sammelplatz am See', 'dem Sammelplatz am See'], 3, '#6f8a9a', { paare: 3, ieei: 4 },
    'Am stillen See treffen sich die Vögel, bevor sie weiterziehen. Gänse und Schwäne ruhen auf dem Wasser, im Schilf steht ein Storch. Hier finden wir Paare und hören, ob ein Wort mit ie oder mit ei geschrieben wird.',
    ['Geh an ein Wasser, einen Teich oder eine Pfütze. Was spiegelt sich darin?', 'Wirf ein Blatt auf das Wasser und schau, wohin es treibt.', 'Steh still auf einem Bein wie ein Storch. Wie lange klappt es?', 'Such einen glatten Stein am Ufer oder am Weg.'],
    ['Leg zwei gleiche Dinge nebeneinander: zwei Blätter, zwei Steine, zwei Stöckchen.', 'Mach mit beiden Händen einen Schnabel und lass ihn klappern.', 'Blas über eine Schüssel Wasser und schau den kleinen Wellen zu.'],
    'Ein blauer See mit Schilf, darauf zwei weiße Gänse, ein Schwan und eine Ente, am Ufer steht ein Storch.');
  add('wk_he09c', 'paare', 1, [
    ['bild', 'Ente', '🦆', 'Schwan', '🦢', 'Frosch', '🐸', 'Fisch', '🐟'],
    ['bild', 'Eule', '🦉', 'Hahn', '🐓', 'Pfau', '🦚', 'Adler', '🦅'],
    ['gegenteil', 'kalt', 'warm', 'hoch', 'tief', 'nah', 'fern', 'laut', 'leise'],
    ['reim', 'See', 'Fee', 'Gans', 'Tanz', 'Nest', 'Fest', 'Teich', 'weich'],
    ['bild', 'Schnecke', '🐌', 'Igel', '🦔', 'Maus', '🐭', 'Käfer', '🐞']
  ]);
  add('wk_he09c', 'paare', 2, [
    ['gegenteil', 'kommen', 'gehen', 'früh', 'spät', 'oben', 'unten', 'schnell', 'langsam'],
    ['reim', 'Schwan', 'Kahn', 'Storch', 'horch', 'fliegen', 'liegen', 'Reise', 'leise'],
    ['bild', 'Welle', '🌊', 'Wolke', '☁️', 'Ente', '🦆', 'Blatt', '🍂'],
    ['gegenteil', 'nass', 'trocken', 'leer', 'voll', 'hell', 'dunkel', 'stark', 'schwach']
  ]);
  add('wk_he09c', 'paare', 3, [
    ['gegenteil', 'abfliegen', 'landen', 'Abschied', 'Wiedersehen', 'Sommer', 'Winter', 'Süden', 'Norden'],
    ['reim', 'Flügel', 'Hügel', 'Feder', 'Leder', 'Reiher', 'Weiher', 'Wellen', 'Quellen'],
    ['gegenteil', 'zusammen', 'allein', 'vorne', 'hinten', 'zuerst', 'zuletzt', 'ruhig', 'unruhig'],
    ['reim', 'Storch', 'horch', 'Schnabel', 'Gabel', 'Insel', 'Pinsel', 'Kiesel', 'Wiesel']
  ]);
  add('wk_he09c', 'ieei', 1, ['Tier', 'Ziel', 'tief', 'Wiese', 'Lied', 'Teich', 'weit', 'drei', 'leise', 'Stein']);
  add('wk_he09c', 'ieei', 2, ['fliegen', 'ziehen', 'Kiesel', 'Spiegel', 'wieder', 'Reiher', 'Weiher', 'Reise', 'Kreis', 'weiter']);
  add('wk_he09c', 'ieei', 3, ['Abschied', 'Gefieder', 'Wiedersehen', 'Federvieh', 'liegen', 'Reisezeit', 'Eisvogel', 'Weidenbaum', 'Heimweg', 'Teichufer']);

  ort('wk_he09d', ['Das leere Nest', 'das leere Nest', 'zum leeren Nest', 'dem leeren Nest'], 5, '#9a6b4b', { minibuch: 2, wer: 4 },
    'Im kahlen Baum hängt ein Nest. Im Sommer war es gut versteckt, jetzt sieht man es von weitem. Die Vögel sind fort, nur ein Eichhörnchen schaut vorbei. Hier lesen wir kleine Bücher und finden heraus, wer gemeint ist.',
    ['Schau in einen Baum ohne Blätter. Entdeckst du ein Nest?', 'Sammle ein paar bunte Blätter und leg sie zu einem kleinen Kreis.', 'Such ein Eichhörnchen oder einen Vogel und schau, was er gerade tut.', 'Heb ein Stück Moos auf. Ist es weich wie ein Nest?'],
    ['Form aus Knete oder Lehm ein kleines Nest und leg einen Stein als Ei hinein.', 'Flechte aus Grashalmen einen Ring.', 'Leg die Hände zu einer Schale zusammen, als ob du ein Ei hältst.'],
    'Ein kahler Baum mit einem runden Nest in der Astgabel, darunter ein Eichhörnchen in buntem Laub und ein Kind.');
  add('wk_he09d', 'minibuch', 1, [
    ['Das Nest', '🐦', ['Im Baum ist ein Nest.', 'Das Nest ist leer.', 'Die Vögel sind weg.'], 'Wie ist das Nest?', 'leer', 'voll', 'nass'],
    ['Das Eichhörnchen', '🐿️', ['Ein Eichhörnchen kommt.', 'Es guckt in das Nest.', 'Da ist eine Nuss!'], 'Was ist im Nest?', 'eine Nuss', 'ein Ei', 'ein Hut'],
    ['Das Blatt', '🍂', ['Ein Blatt fällt.', 'Es fällt in das Nest.', 'Jetzt ist das Nest rot.'], 'Wohin fällt das Blatt?', 'in das Nest', 'auf das Dach', 'in den See'],
    ['Tschüss!', '👋', ['Die Schwalbe ruft.', 'Sie fliegt weit weg.', 'Im Mai kommt sie wieder.'], 'Wann kommt sie wieder?', 'im Mai', 'im Winter', 'heute']
  ]);
  add('wk_he09d', 'minibuch', 2, [
    ['Wer wohnte hier?', '🐦', ['{name} findet ein Nest im Laub.', 'Es ist rund und aus Gras gebaut.', 'Innen liegt eine kleine weiche Feder.', 'Hier haben im Sommer Vögel gewohnt.'], 'Was liegt im Nest?', 'eine Feder', 'ein Stein', 'ein Apfel'],
    ['Der Wind', '🌬️', ['Der Wind schüttelt den Baum.', 'Die letzten Blätter fliegen davon.', 'Nur das Nest bleibt oben hängen.'], 'Was bleibt oben hängen?', 'das Nest', 'ein Blatt', 'ein Drachen'],
    ['Ein neuer Gast', '🐿️', ['Das Eichhörnchen sucht ein Haus für den Winter.', 'Es findet das leere Nest.', 'Es trägt Moos und Laub hinein.', 'Jetzt wohnt wieder jemand im Nest.'], 'Was trägt es hinein?', 'Moos und Laub', 'Äpfel und Birnen', 'Sand und Steine'],
    ['Für den Jahreszeitentisch', '🍂', ['Die Bäuerin bringt ein altes Nest aus dem Garten.', '{name} legt es auf den Jahreszeitentisch.', 'Daneben liegen Kastanien und bunte Blätter.'], 'Wohin legt {name} das Nest?', 'auf den Jahreszeitentisch', 'in den Ofen', 'auf das Dach']
  ]);
  add('wk_he09d', 'minibuch', 3, [
    ['Die Schwalbenfamilie', '🐦', ['Im Frühling bauten zwei Schwalben ein Nest aus Lehm. Es klebte unter dem Dach vom Stall.', 'Bald piepten darin vier Junge. Die Eltern brachten ihnen den ganzen Tag Mücken.', 'Jetzt ist es Herbst. Die ganze Familie ist nach Süden geflogen.', 'Das Nest bleibt hängen. Im Frühling wartet es auf sie.'],
      'Woraus ist das Schwalbennest?', 'aus Lehm', 'aus Stroh', 'aus Holz'],
    ['Was der Baum verrät', '🌳', ['Der alte Baum hat keine Blätter mehr. Zwischen seinen Ästen sieht man jetzt das Nest.', 'Im Sommer war es gut versteckt. Niemand hat es bemerkt.', 'Nun zeigt der Baum sein Geheimnis jedem, der hinaufschaut.'],
      'Warum sieht man das Nest jetzt?', 'Der Baum hat keine Blätter mehr.', 'Das Nest ist größer geworden.', 'Ein Vogel singt darin.'],
    ['Die Feder im Nest', '🍃', ['{name} steigt mit der Bäuerin auf die Leiter. Ganz vorsichtig schauen sie in das alte Nest.', 'Darin liegt eine graue Feder. Sie ist so leicht, dass der Wind sie fast davonträgt.', '{name} hält sie gut fest und steckt sie an den Hut.'],
      'Wohin steckt {name} die Feder?', 'an den Hut', 'in die Tasche', 'zurück in das Nest'],
    ['Wer schläft im Kobel?', '🐿️', ['Am Waldrand steht eine Eiche. Hoch oben ist ein großes Nest aus Zweigen.', 'Es ist kein Vogelnest. Hier wohnt ein Eichhörnchen, und so ein Nest heißt Kobel.', 'Im Winter schläft das Eichhörnchen darin, warm in seinen buschigen Schwanz gewickelt.'],
      'Wie heißt das Nest vom Eichhörnchen?', 'Kobel', 'Kokon', 'Höhle']
  ]);
  add('wk_he09d', 'wer', 1, [
    ['Die Gans sieht den Hund. *Sie* fliegt weg.', 0, 'Gans', '🦢', 'Hund', '🐕'],
    ['Der Igel sieht ein Blatt. *Er* schnuppert.', 0, 'Igel', '🦔', 'Blatt', '🍂'],
    ['Die Ente hat ein Blatt. *Es* ist rot.', 1, 'Ente', '🦆', 'Blatt', '🍂'],
    ['Der Baum hat eine Nuss. *Sie* fällt.', 1, 'Baum', '🌳', 'Nuss', '🌰'],
    ['Das Kind sieht den Vogel. *Er* fliegt weg.', 1, 'Kind', '🧒', 'Vogel', '🐦']
  ]);
  add('wk_he09d', 'wer', 2, [
    ['Das Eichhörnchen findet eine Nuss. *Es* versteckt sie im Moos.', 0, 'Eichhörnchen', '🐿️', 'Nuss', '🌰'],
    ['Die Schwalbe sitzt auf dem Dach. *Sie* putzt ihre Federn.', 0, 'Schwalbe', '🐦', 'Dach', '🏠'],
    ['Der Wind schüttelt die Eiche. *Sie* verliert ihre Blätter.', 1, 'Wind', '🌬️', 'Eiche', '🌳'],
    ['Der Igel sucht die Maus. *Sie* schläft schon im Laub.', 1, 'Igel', '🦔', 'Maus', '🐭'],
    ['Das Laub liegt unter dem Baum. *Er* ist jetzt ganz kahl.', 1, 'Laub', '🍂', 'Baum', '🌳']
  ]);
  add('wk_he09d', 'wer', 3, [
    ['Die Gans und der Spatz sitzen am Stall. *Er* bleibt den ganzen Winter hier. Die Gans fliegt bald fort.', 1, 'Gans', '🦢', 'Spatz', '🐦'],
    ['Die Bäuerin stellt den Korb neben die Tür. *Sie* geht noch einmal in den Garten.', 0, 'Bäuerin', '👩‍🌾', 'Korb', '🧺', 'Tür', '🚪'],
    ['Am Abend fliegt die letzte Schwalbe über das Haus. *Es* hat ein rotes Dach. Morgen ist sie fort.', 1, 'Schwalbe', '🐦', 'Haus', '🏠'],
    ['Der Kobel hängt hoch in der Eiche. *Er* ist aus Zweigen und Moos gebaut.', 0, 'Kobel', '🐿️', 'Eiche', '🌳'],
    ['Das Eichhörnchen sieht die Krähe am Nest. *Sie* sucht dort nach Futter, doch das Nest ist leer.', 1, 'Eichhörnchen', '🐿️', 'Krähe', '🐦']
  ]);

  kapitel('wk_he09k1', 0, 'Ein Keil am Himmel', 'Am Nachmittag hört {name} ein Rufen hoch oben. Am Himmel zieht ein großer Keil aus Wildgänsen vorbei. „Sie fliegen in den Süden“, sagt die Bäuerin und hält die Hand über die Augen. Auf dem Acker landen noch ein paar Gänse und picken die letzten Körner. {name} geht ganz leise näher. Eine Gans hebt den Kopf und schaut {name} lange an. Dann schnattert sie, als wollte sie sagen: Bis zum Frühling!');
  kapitel('wk_he09k2', 4, 'Das leere Nest', 'Am Stall ist es still geworden. Die Schwalben sitzen nicht mehr auf dem Draht, und unter dem Dach klebt nur noch ihr Nest aus Lehm. „Es wartet auf den Frühling“, sagt die Bäuerin. Im kahlen Apfelbaum entdeckt {name} noch ein zweites Nest. Ein Eichhörnchen sitzt darunter und knabbert eine Nuss. Und im Laub raschelt es: Der kleine Igel ist noch da. „Du bleibst bei uns, nicht wahr?“, flüstert {name}. Der Igel schnauft, als ob er nickt.');
})(window.L = window.L || {});
