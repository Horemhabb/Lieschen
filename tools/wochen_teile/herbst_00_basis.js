/* Lieschen – wochen_herbst.js: die 13 Herbstwochen des Wochenkreises (September bis November).
 * Je Woche ein Kartenblatt (wk_he01 … wk_he13) mit vier Orten (a–d), zwei Kapiteln (k1, k2),
 * Wochenspruch und Fundstück. Bauplan: docs/WOCHENKREIS.md. Bilder: app/img/wochen/wk_heNN*.webp.
 * Feste: Michaeli (Woche 4), Erntedank (Woche 5), Sankt Martin (Woche 11), Advent naht (Woche 13).
 * Alle Texte sind eigene Inhalte. Silbengrenzen mit „|“. Emoji nur bis Unicode 12.
 *
 * Kurzschrift: add(ort, form, stufe, [aufgaben]) – jede Aufgabe ist eine kurze Liste, die Bauer
 * in F machen daraus die Felder der Form (docs/JAHRESKREIS.md, docs/ERWEITERUNG-TAL.md,
 * docs/WOCHENKREIS.md). Die id entsteht aus Ort, Form, Stufe und laufender Nummer
 * (wk_he01a_reim101 = Stufe 1, erste Aufgabe). Darum: Neue Aufgaben innerhalb einer Stufe
 * immer HINTEN anhängen und keine Aufgabe löschen oder umstellen, sonst wandern die ids
 * (die Wiederholungskiste merkt sich Aufgaben über ihre id).
 */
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
     Woche 1 (1.–7. September): Apfelernte
     ==================================================================== */
  woche(1, 'Apfelernte', '#b0603f', {
    gruss: 'Der Herbst beginnt. Die Äpfel sind reif, und die Körbe warten schon unter den Bäumen. Komm mit zur Apfelernte!',
    vorschau: 'Bald sind die Äpfel reif. Dann lehnt die Leiter am Baum, und die Körbe werden schwer.',
    spruch: ['Am Ast, da hängt der Apfel schwer,', 'der Wind, der wiegt ihn hin und her.', 'Die Sonne gab ihm süßen Saft,', 'die Erde gab ihm ihre Kraft.'],
    fund: { e: '🍎', t: 'Roter Apfel' },
    szene: 'Eine sanfte Obstwiese im goldenen Septemberlicht. Vorn ein alter Apfelbaum mit Leiter und Kind, daneben volle Körbe und eine Schubkarre, auf der Wiese Schafe und ein Igel, hinten der Eingang zum Apfelkeller mit Fass und Gestell.'
  });
  ort('wk_he01a', ['Der Apfelbaum', 'den Apfelbaum', 'zum Apfelbaum', 'dem Apfelbaum'], 0, '#b0603f', { wortleiter: 3, reim: 3 },
    'Am alten Apfelbaum lehnt eine Leiter. Sprosse für Sprosse geht es hinauf zu den roten Äpfeln. Hier klettern wir auf der Wortleiter und hören auf Reime.',
    ['Such einen Baum mit Früchten. Wie viele kannst du vom Boden aus zählen?', 'Heb einen Apfel oder ein Blatt auf und riech daran.', 'Leg die Hand an einen Baumstamm. Ist die Rinde warm oder kühl?', 'Schau in eine Baumkrone. Siehst du ein Stück Himmel zwischen den Blättern?'],
    ['Dreh den Stiel eines Apfels und sag bei jeder Drehung einen Buchstaben.', 'Schneide mit einem Erwachsenen einen Apfel quer durch und such den Stern.', 'Reib einen Apfel mit einem Tuch, bis er glänzt.'],
    'Ein alter Apfelbaum voller roter Äpfel, eine Holzleiter am Stamm, ein Kind mit Korb.');
  add('wk_he01a', 'wortleiter', 1, [
    ['Korb', '🧺', 'Korn', '🌾', 'Horn', '📯'],
    ['Wurm', '🐛', 'Turm', '🗼'],
    ['Hand', '✋', 'Hund', '🐕', 'Mund', '👄'],
    ['Haus', '🏠', 'Maus', '🐭', 'Mais', '🌽']
  ]);
  add('wk_he01a', 'wortleiter', 2, [
    ['Hahn', '🐓', 'Zahn', '🦷', 'Bahn', '🚂'],
    ['Buch', '📖', 'Bach', '🏞️', 'Dach', '🏠'],
    ['Wein', '🍷', 'Bein', '🦵', 'Beil', '🪓'],
    ['Birne', '🍐', 'Biene', '🐝']
  ]);
  add('wk_he01a', 'wortleiter', 3, [
    ['Sonne', '☀️', 'Tonne', '🛢️', 'Tanne', '🌲', 'Wanne', '🛁'],
    ['Liste', '📋', 'Kiste', '📦', 'Küste', '🏖️'],
    ['Wolke', '☁️', 'Wolle', '🧶', 'Welle', '🌊'],
    ['Nadel', '🧷', 'Nudel', '🍝', 'Pudel', '🐩']
  ]);
  add('wk_he01a', 'reim', 1, [
    ['aum', 'Baum Traum *Blatt Raum'],
    ['ast', 'Ast Gast Mast *Korb'],
    ['ot', 'rot Brot *Saft Not'],
    ['und', 'rund Hund *Wurm Mund'],
    ['ern', 'Kern Stern gern *Kiste']
  ]);
  add('wk_he01a', 'reim', 2, [
    ['eiter', 'Leiter weiter *Leder heiter'],
    ['anne', 'Kanne Tanne *Kante Wanne'],
    ['ücken', 'pflücken bücken Rücken *pflügen'],
    ['iel', 'Stiel Spiel viel *still'],
    ['eife', 'Reife Seife Schleife *Scheibe']
  ]);
  add('wk_he01a', 'reim', 3, [
    ['üte', 'Blüte Tüte Güte *Bluse'],
    ['aft', 'Saft Kraft *Hast Haft'],
    ['eller', 'Keller Teller schneller *Kelle'],
    ['ecken', 'schmecken stecken wecken *schmücken'],
    ['auer', 'sauer Bauer Mauer *Sauger']
  ]);

  ort('wk_he01b', ['Die Apfelkörbe', 'die Apfelkörbe', 'zu den Apfelkörben', 'den Apfelkörben'], 1, '#a9743c', { raus: 4, legen: 3 },
    'Unter dem Baum stehen die Körbe in einer Reihe. In jeden kommt nur, was hineingehört. Hier suchen wir das Wort, das nicht dazu passt, und legen Wörter aus Buchstaben.',
    ['Sammle draußen fünf Dinge und leg sie in eine Reihe: vom kleinsten zum größten.', 'Trag etwas Schweres ein Stück weit, so wie einen vollen Korb.', 'Such drei Dinge, die rund sind.', 'Such etwas Rotes, etwas Gelbes und etwas Grünes.'],
    ['Leg aus Apfelkernen oder kleinen Steinen den ersten Buchstaben deines Namens.', 'Flechte drei Grashalme zu einem kleinen Zopf.', 'Roll einen Apfel von einer Hand in die andere, zehnmal hin und her.'],
    'Geflochtene Weidenkörbe voller Äpfel im Gras, daneben eine Schubkarre und eine Helferin.');
  add('wk_he01b', 'raus', 1, [
    ['Apfel Birne *Eimer Nuss', 'Die anderen kann man essen.'],
    ['Korb Eimer Sack *Apfel', 'In die anderen kann man etwas hineintun.'],
    ['rot gelb *rund grün', 'Die anderen sind Farben.'],
    ['Ast Blatt Stamm *Hut', 'Die anderen sind am Baum.'],
    ['Igel Maus *Gras Wurm', 'Die anderen sind Tiere.']
  ]);
  add('wk_he01b', 'raus', 2, [
    ['pflücken sammeln ernten *schlafen', 'Bei den anderen hilft man bei der Ernte.'],
    ['Leiter Korb Schubkarre *Kissen', 'Die anderen braucht man bei der Apfelernte.'],
    ['süß sauer *laut saftig', 'Die anderen sagen, wie ein Apfel schmeckt.'],
    ['Apfelmus Apfelsaft Apfelkuchen *Apfelbaum', 'Die anderen kann man essen oder trinken.'],
    ['Wespe Biene Hummel *Schnecke', 'Die anderen können fliegen.']
  ]);
  add('wk_he01b', 'raus', 3, [
    ['Kernhaus Stiel Schale *Wurzel', 'Die anderen gehören zum Apfel. Die Wurzel gehört zum Baum.'],
    ['Herbst Winter *Montag Frühling', 'Die anderen sind Jahreszeiten.'],
    ['Schubkarre Leiterwagen Handkarren *Gießkanne', 'Die anderen haben Räder.'],
    ['Pflaume Zwetschge Birne *Möhre', 'Die anderen wachsen am Baum. Die Möhre wächst in der Erde.']
  ]);
  add('wk_he01b', 'legen', 1, [['Korb', '🧺'], ['Saft', '🧃'], ['Wurm', '🐛'], ['Baum', '🌳'], ['Mus', '🥣']]);
  add('wk_he01b', 'legen', 2, [['Apfel', '🍎'], ['Birne', '🍐'], ['Kiste', '📦'], ['Blatt', '🍃'], ['Wespe', '🐝']]);
  add('wk_he01b', 'legen', 3, [['Ap|fel|saft', '🧃', 'b'], ['Ap|fel|ku|chen', '🥧', 'g'], ['Obst|korb', '🧺', 'p'], ['Birn|baum', '🍐', 'p']]);

  ort('wk_he01c', ['Die Streuobstwiese', 'die Streuobstwiese', 'auf die Streuobstwiese', 'der Streuobstwiese'], 3, '#8a9a5b', { bild: 3, praep: 3 },
    'Zwischen den Obstbäumen grasen die Schafe. Im hohen Gras raschelt ein Igel. Hier lesen wir Sätze zu Bildern und schauen genau, wo jemand ist.',
    ['Leg dich ins Gras und schau von unten in einen Baum.', 'Such etwas, das unter einem Baum liegt, und etwas, das neben ihm steht.', 'Geh ganz leise über eine Wiese. Was raschelt?', 'Halte Ausschau nach einem Tier, das im Gras wohnt.'],
    ['Leg einen Stein auf deine Hand, dann unter deine Hand, dann neben sie.', 'Bau aus Blättern ein kleines Dach für einen Käfer.', 'Zeig mit beiden Armen: über, unter, vor, hinter.'],
    'Eine weite Wiese mit Obstbäumen, zwei Schafe, ein Igel im Gras, ein kleiner Haufen Äpfel.');
  add('wk_he01c', 'bild', 1, [
    ['Das Schaf ist im Gras.', '🐑🌿', '🐄🌿', '🐑🏠'],
    ['Der Igel hat einen Apfel.', '🦔🍎', '🦔🍐', '🐭🍎'],
    ['Am Baum ist ein Apfel.', '🌳🍎', '🌳🍐', '🧺🍎'],
    ['Die Maus hat eine Nuss.', '🐭🌰', '🐭🧀', '🐿️🌰'],
    ['Im Korb sind Birnen.', '🧺🍐', '🧺🍎', '📦🍐']
  ]);
  add('wk_he01c', 'bild', 2, [
    ['Zwei Schafe stehen unter dem Baum.', '🐑🐑🌳', '🐑🌳', '🐄🐄🌳'],
    ['Der Igel schnuppert an einer Birne.', '🦔🍐', '🦔🍎', '🐇🍐'],
    ['Die Wespe sitzt auf dem Apfel.', '🐝🍎', '🐝🌼', '🐞🍎'],
    ['Im Gras liegen ein Apfel und ein Blatt.', '🍎🍂', '🍎🍎', '🍐🍂'],
    ['Die Sonne scheint auf den Apfelbaum.', '☀️🌳🍎', '🌧️🌳🍎', '☀️🌲']
  ]);
  add('wk_he01c', 'bild', 3, [
    ['Das Schaf frisst einen Apfel, der ins Gras gefallen ist. Der Igel schaut zu.', '🐑🍎🦔', '🐑🍐🦔', '🐄🍎🦔'],
    ['Es regnet auf die Obstwiese. Der Igel versteckt sich im Laub.', '🌧️🦔🍂', '☀️🦔🍂', '🌧️🐑🍂'],
    ['Auf der Streuobstwiese stehen Apfelbäume und Birnbäume. Darunter grasen Schafe.', '🍎🍐🐑', '🍎🍒🐑', '🍎🍐🐄'],
    ['Die Bäuerin bringt einen Korb. Sie sammelt die Äpfel auf, bevor die Schafe sie fressen.', '👩‍🌾🧺🍎', '👩‍🌾🧺🥔', '👩‍🌾📦🍐']
  ]);
  add('wk_he01c', 'praep', 1, [
    ['Der Apfel liegt unter dem Baum.', '🍎', 'Apfel', '🌳', 'Baum', 'unter', 'unter auf neben'],
    ['Der Igel sitzt neben dem Korb.', '🦔', 'Igel', '🧺', 'Korb', 'neben', 'neben in auf'],
    ['Die Birne liegt im Korb.', '🍐', 'Birne', '🧺', 'Korb', 'in', 'in neben unter'],
    ['Der Vogel sitzt auf dem Schaf.', '🐦', 'Vogel', '🐑', 'Schaf', 'auf', 'auf unter neben'],
    ['Das Schaf steht vor dem Baum.', '🐑', 'Schaf', '🌳', 'Baum', 'vor', 'vor auf unter']
  ]);
  add('wk_he01c', 'praep', 2, [
    ['Der Igel versteckt sich hinter dem Korb.', '🦔', 'Igel', '🧺', 'Korb', 'hinter', 'hinter vor auf'],
    ['Die Wespe fliegt über dem Apfel.', '🐝', 'Wespe', '🍎', 'Apfel', 'über', 'über unter neben'],
    ['Das Lamm steht zwischen den Bäumen.', '🐑', 'Lamm', '🌳', 'Baum', 'zwischen', 'zwischen auf hinter'],
    ['Die Maus schläft unter dem Blatt.', '🐭', 'Maus', '🍂', 'Blatt', 'unter', 'unter auf vor']
  ]);
  add('wk_he01c', 'praep', 3, [
    ['Ein Apfel ist vom Ast gefallen. Jetzt liegt er vor dem Igel.', '🍎', 'Apfel', '🦔', 'Igel', 'vor', 'vor hinter auf'],
    ['Das Schaf ist müde. Es legt sich neben den alten Birnbaum.', '🐑', 'Schaf', '🌳', 'Birnbaum', 'neben', 'neben auf hinter'],
    ['Der Schmetterling ruht sich aus. Er sitzt auf der reifen Birne.', '🦋', 'Schmetterling', '🍐', 'Birne', 'auf', 'auf unter über'],
    ['Die Schnecke möchte zum Apfel. Doch sie ist noch hinter dem großen Korb.', '🐌', 'Schnecke', '🧺', 'Korb', 'hinter', 'hinter vor in']
  ]);

  ort('wk_he01d', ['Der Apfelkeller', 'den Apfelkeller', 'in den Apfelkeller', 'dem Apfelkeller'], 5, '#7d6a58', { minibuch: 2, genau: 4 },
    'Im Keller ist es kühl und dunkel. Auf den Gestellen liegen die Äpfel für den Winter, und es duftet süß. Hier blättern wir in kleinen Büchern und lesen ganz genau.',
    ['Geh an einen kühlen, schattigen Ort. Was riechst du dort?', 'Such einen Platz, an dem es draußen ganz still ist.', 'Schau, wo bei euch Vorräte liegen. Was hält dort lange?', 'Such einen Apfel ohne einen einzigen Fleck.'],
    ['Leg Äpfel so auf einen Teller, dass keiner den anderen berührt.', 'Wickle einen Apfel in ein Blatt Papier, wie für den Winter.', 'Schreib mit einem Erwachsenen ein kleines Schild: Äpfel vom Herbst.'],
    'Ein Kellergewölbe mit Holzgestell voller Äpfel, ein Fass, ein Korb, warmes Licht von der Tür.');
  add('wk_he01d', 'minibuch', 1, [
    ['Im Keller', '🍎', ['Der Keller ist kalt.', 'Da ist ein Korb.', 'Im Korb sind Äpfel.'], 'Was ist im Korb?', 'Äpfel', 'Nüsse', 'Eier'],
    ['Das Fass', '🛢️', ['Im Keller ist ein Fass.', 'Im Fass ist Saft.', 'Der Saft ist gut.'], 'Was ist im Fass?', 'Saft', 'Sand', 'Milch'],
    ['Die Maus', '🐭', ['Eine Maus kommt.', 'Sie will einen Apfel.', 'Der Apfel ist zu groß.'], 'Was will die Maus?', 'einen Apfel', 'ein Brot', 'einen Hut'],
    ['Oma holt Mus', '🥣', ['Oma geht in den Keller.', 'Sie holt ein Glas.', 'Im Glas ist Apfelmus.'], 'Wer geht in den Keller?', 'Oma', 'Opa', 'die Katze']
  ]);
  add('wk_he01d', 'minibuch', 2, [
    ['Äpfel für den Winter', '🍎', ['Wir tragen die Äpfel in den Keller.', 'Dort ist es kühl und dunkel.', 'Jeder Apfel liegt einzeln auf dem Gestell.', 'So bleiben sie lange frisch.'], 'Wo liegen die Äpfel?', 'auf dem Gestell', 'auf dem Boden', 'im Wasser'],
    ['Der Apfel mit dem Fleck', '🍏', ['{name} schaut die Äpfel genau an.', 'Ein Apfel hat einen braunen Fleck.', 'Er darf nicht bei den anderen liegen.', 'Wir schneiden ihn klein und kochen Mus.'], 'Was hat der eine Apfel?', 'einen braunen Fleck', 'ein grünes Blatt', 'einen langen Stiel'],
    ['Licht im Keller', '🏮', ['Im Keller brennt eine kleine Laterne.', 'Ihr Licht fällt auf die Körbe.', 'Die Äpfel leuchten rot und gelb.'], 'Worauf fällt das Licht?', 'auf die Körbe', 'auf das Fass', 'auf die Treppe'],
    ['Es duftet', '👃', ['Die Kellertür geht auf.', 'Es riecht nach Äpfeln und nach Erde.', '{name} atmet tief ein.', 'So riecht der Herbst.'], 'Wonach riecht es?', 'nach Äpfeln', 'nach Rauch', 'nach Fisch']
  ]);
  add('wk_he01d', 'minibuch', 3, [
    ['Der Vorrat', '🧺', ['Im September sind die Äpfel reif. Die Bäuerin pflückt nur die schönsten für den Keller.', 'Sie legt jeden Apfel vorsichtig hin. Kein Apfel darf einen anderen berühren.', 'Im Winter holt sie jede Woche einen Korb herauf. Dann duftet die Küche nach Bratäpfeln.'],
      'Worauf achtet die Bäuerin im Keller?', 'Die Äpfel dürfen sich nicht berühren.', 'Die Äpfel müssen alle grün sein.', 'Die Äpfel sollen im Wasser liegen.'],
    ['Die Kellermaus', '🐭', ['Hinter dem großen Fass wohnt eine kleine Maus. Jede Nacht kommt sie hervor.', 'Sie knabbert nur an dem Apfel, der heruntergefallen ist. Die anderen lässt sie liegen.', 'Am Morgen findet {name} winzige Zahnspuren. Die Bäuerin lacht und lässt der Maus ihren Apfel.'],
      'Wo wohnt die Maus?', 'hinter dem großen Fass', 'unter der Treppe', 'im Apfelkorb'],
    ['Das Mostfass', '🛢️', ['Im Keller steht ein Fass aus Eichenholz. Darin ruht der Most vom letzten Herbst.', 'Der Bauer klopft an das Holz. Es klingt dumpf und voll.', 'Er dreht den kleinen Hahn auf. Goldener Saft fließt in den Krug.'],
      'Woraus ist das Fass?', 'aus Eichenholz', 'aus Blech', 'aus Stein'],
    ['Jeder Apfel hat einen Namen', '🍎', ['Im Apfelkeller liegen viele Sorten. Manche sind rot, manche gelb mit Streifen.', 'An jedem Gestell hängt ein kleines Schild. Darauf steht der Name der Sorte.', '{name} liest die Schilder langsam vor. Das Wort Goldparmäne ist am schwersten.'],
      'Was steht auf den Schildern?', 'der Name der Sorte', 'der Preis', 'das Wetter']
  ]);
  add('wk_he01d', 'genau', 1, [
    ['Im Keller ist es kalt.', 'Im Teller ist es kalt.', 'Im Keller ist es Wald.'],
    ['Das Fass ist voll Saft.', 'Das Fass ist toll Saft.', 'Das Fass isst voll Saft.'],
    ['Die Maus mag den Apfel.', 'Das Haus mag den Apfel.', 'Die Maus mag den Gipfel.'],
    ['Oma holt ein Glas Mus.', 'Oma holt ein Gras Mus.', 'Oma holt ein Glas Bus.'],
    ['Wir legen Äpfel in den Korb.', 'Wir legen Äpfel in den Kopf.', 'Wir regen Äpfel in den Korb.']
  ]);
  add('wk_he01d', 'genau', 2, [
    ['Die Äpfel liegen auf dem Gestell.', 'Die Äpfel fliegen auf dem Gestell.', 'Die Äpfel liegen auf dem Gebell.'],
    ['Im Keller riecht es nach Erde.', 'Im Keller reicht es nach Erde.', 'Im Keller riecht es nach Herde.'],
    ['Die Laterne leuchtet auf die Treppe.', 'Die Laterne leuchtet auf die Truppe.', 'Die Laterne läuft auf die Treppe.'],
    ['Der Most ruht im Fass aus Holz.', 'Der Mast ruht im Fass aus Holz.', 'Der Most ruft im Fass aus Holz.'],
    ['Wir schneiden den Apfel in Scheiben.', 'Wir schneien den Apfel in Scheiben.', 'Wir schneiden den Apfel in Schreiben.']
  ]);
  add('wk_he01d', 'genau', 3, [
    ['Die Bäuerin trägt den Korb die Kellertreppe hinunter.', 'Die Bäuerin trägt den Kopf die Kellertreppe hinunter.', 'Die Bäuerin trägt den Korb die Tellertreppe hinunter.'],
    ['Jeder Apfel bekommt einen Platz im Regal.', 'Jeder Apfel bekommt einen Spatz im Regal.', 'Jeder Zipfel bekommt einen Platz im Regal.'],
    ['Im Winter backen wir Bratäpfel mit Zimt.', 'Im Winter backen wir Bratäpfel mit Zelt.', 'Im Winter backen wir Blattäpfel mit Zimt.'],
    ['Die Kellertür quietscht, wenn man sie öffnet.', 'Die Kellertür quetscht, wenn man sie öffnet.', 'Die Tellertür quietscht, wenn man sie öffnet.'],
    ['Im Dunkeln glänzen die Äpfel wie kleine Laternen.', 'Im Dunkeln glänzen die Äpfel wie kleine Lawinen.', 'Im Dunkeln grenzen die Äpfel wie kleine Laternen.']
  ]);
  kapitel('wk_he01k1', 0, 'Der erste Korb', 'Am Morgen liegt Tau auf der Wiese. {name} läuft mit der Bäuerin zum alten Apfelbaum. Die Leiter lehnt schon am Stamm. „Dreh den Apfel ein wenig“, sagt die Bäuerin, „dann löst er sich von selbst.“ {name} dreht, und der Apfel liegt kühl und schwer in der Hand. Einer nach dem anderen wandert in den Korb. Da raschelt es im Gras. Ein kleiner Igel schnuppert an einem Apfel, der heruntergefallen ist. „Der gehört dir“, flüstert {name}.');
  kapitel('wk_he01k2', 4, 'Hinunter in den Keller', 'Am Abend sind alle Körbe voll. Die Bäuerin und {name} tragen sie die Kellertreppe hinunter. Unten ist es kühl, und es riecht nach Erde und nach Äpfeln. Jeder Apfel bekommt seinen Platz auf dem Gestell. „So halten sie bis zum Winter“, sagt die Bäuerin. Einen Apfel behält {name} in der Hand. Draußen wartet der kleine Igel am Zaun. {name} legt ihm den Apfel ins Gras. „Friss dich rund“, sagt {name} leise, „der Herbst ist noch lang.“');

  /* ====================================================================
     Woche 2 (8.–14. September): Kartoffelfeuer auf dem Acker
     ==================================================================== */
  woche(2, 'Kartoffelfeuer auf dem Acker', '#8c6a4a', {
    gruss: 'Auf dem Acker werden die Kartoffeln geerntet. Am Abend brennt ein kleines Feuer am Feldrand. Riechst du den Rauch?',
    vorschau: 'Bald holen wir die Kartoffeln aus der Erde. Am Abend knistert das Kartoffelfeuer.',
    spruch: ['In dunkler Erde, tief und still,', 'wuchs, was uns nun nähren will.', 'Das Feuer knistert, Funken sprühn,', 'die Sterne überm Acker glühn.'],
    fund: { e: '🥔', t: 'Herzkartoffel' },
    szene: 'Ein brauner Acker im warmen Abendlicht. Vorn graben Bäuerin und Kind Kartoffeln aus, am Feldrand brennt ein kleines Feuer, daneben ein Holzkarren mit Säcken und Hofhund, hinten eine Vogelscheuche mit Krähen.'
  });
  ort('wk_he02a', ['Der Kartoffelacker', 'den Kartoffelacker', 'auf den Kartoffelacker', 'dem Kartoffelacker'], 0, '#8c6a4a', { fehler: 4, silben: 3 },
    'In langen Reihen liegt die braune Erde. Wer gräbt, findet Knolle um Knolle. Hier suchen wir das Quatschwort im Satz und setzen Wörter aus Silben zusammen.',
    ['Grab mit den Händen ein kleines Loch in die Erde. Wie riecht sie?', 'Such draußen etwas, das in der Erde wächst.', 'Geh ein Stück barfuß oder in Stiefeln über weichen Boden. Wie fühlt es sich an?', 'Zieh mit einem Stock eine gerade Furche in die Erde.'],
    ['Wasch eine Kartoffel und bürste sie sauber.', 'Klatsch das Wort Kar-tof-fel in Silben. Findest du noch ein Wort mit drei Silben?', 'Drück einen Finger in feuchte Erde und schau dir den Abdruck an.'],
    'Ein brauner Acker mit Furchen, eine Bäuerin mit Grabegabel, ein Kind mit Korb voller Kartoffeln.');
  add('wk_he02a', 'fehler', 1, [
    ['Opa gräbt mit dem Spaten.', 'Spaten', 'Braten', 'Garten', 'Spatz'],
    ['Die Kartoffel ist rund.', 'rund', 'Hund', 'Mund', 'und'],
    ['Im Sack sind Kartoffeln.', 'Sack', 'Dach', 'Saft', 'Satz'],
    ['Der Hund bellt am Acker.', 'Hund', 'Hut', 'Mund', 'Hand'],
    ['Wir sammeln in den Korb.', 'Korb', 'Kopf', 'Kork', 'Zorn'],
    ['Mama kocht die Kartoffeln.', 'kocht', 'kämmt', 'kracht', 'kommt']
  ]);
  add('wk_he02a', 'fehler', 2, [
    ['Der Bauer gräbt die Kartoffeln aus der Erde.', 'Erde', 'Ente', 'Ehre', 'Elle'],
    ['Die Kinder sammeln die Knollen in den Korb.', 'Knollen', 'Wolken', 'Knoten', 'Kronen'],
    ['Am Feldrand steht eine alte Schubkarre.', 'Schubkarre', 'Schulkarte', 'Schuhsohle', 'Schubkatze'],
    ['Der Regenwurm kriecht durch den Boden.', 'kriecht', 'kräht', 'kracht', 'kreist'],
    ['An der Kartoffel klebt noch feuchte Erde.', 'klebt', 'klopft', 'kleidet', 'klagt'],
    ['Die Hacke lockert den harten Boden.', 'Hacke', 'Jacke', 'Hecke', 'Backe']
  ]);
  add('wk_he02a', 'fehler', 3, [
    ['Aus einer einzigen Saatkartoffel wachsen viele neue Knollen.', 'Knollen', 'Kannen', 'Knallen', 'Kronen'],
    ['Die Bäuerin schüttelt das welke Kraut von den Kartoffeln.', 'Kraut', 'Kreuz', 'Krach', 'Kran'],
    ['Mit bloßen Händen wühlen die Kinder in der lockeren Erde.', 'Händen', 'Hunden', 'Hemden', 'Hütten'],
    ['Der schwere Sack wird auf den Wagen gehoben.', 'Sack', 'Sinn', 'Satz', 'Saft'],
    ['Kleine Kartoffeln bleiben oft im Acker liegen.', 'liegen', 'fliegen', 'lügen', 'siegen'],
    ['Die Furchen ziehen sich schnurgerade über das Feld.', 'Furchen', 'Fichten', 'Fackeln', 'Flaschen']
  ]);
  add('wk_he02a', 'silben', 1, [['Er|de', '🌍'], ['Re|gen', '🌧️'], ['Bau|er', '👨‍🌾'], ['Kä|fer', '🐞'], ['Knol|le', '🥔'], ['Wol|ke', '☁️']]);
  add('wk_he02a', 'silben', 2, [['Kar|tof|fel', '🥔'], ['Re|gen|wurm', '🐛'], ['Hand|schuh', '🧤'], ['Schub|kar|re', '🛒'], ['Bäu|e|rin', '👩‍🌾'], ['Gum|mi|stie|fel', '👢']]);
  add('wk_he02a', 'silben', 3, [['Kar|tof|fel|feu|er', '🔥', 'ter'], ['Kar|tof|fel|sack', '🥔', 'sa'], ['Vo|gel|scheu|che', '🌾', 'ge'], ['Re|gen|ja|cke', '🧥', 'cken'], ['Ern|te|wa|gen', '🛒', 'ter'], ['Sup|pen|topf', '🍲', 'pe']]);

  ort('wk_he02b', ['Das Kartoffelfeuer', 'das Kartoffelfeuer', 'zum Kartoffelfeuer', 'dem Kartoffelfeuer'], 1, '#b5633a', { wfrage: 3, luecke: 3 },
    'Am Feldrand knistert das Feuer. In der Glut garen die Kartoffeln, und alle rücken zusammen. Hier suchen wir Antworten im Text und das passende Wort für die Lücke.',
    ['Schau am Abend in den Himmel. Wann siehst du den ersten Stern?', 'Riech an deiner Jacke, wenn du am Feuer warst. Wonach duftet sie?', 'Such draußen trockene Zweige und leg sie zu einem kleinen Haufen.', 'Halte die Hände in die Abendsonne. Spürst du noch Wärme?'],
    ['Reib die Hände schnell aneinander, bis sie warm werden.', 'Iss mit einem Erwachsenen eine heiße Kartoffel mit etwas Salz.', 'Mal mit einem verkohlten Holzstück einen Strich auf Papier.'],
    'Ein kleines Feuer am Feldrand im Abendlicht, Kartoffeln in der Glut, ein Erwachsener und ein Kind auf Strohballen.');
  add('wk_he02b', 'wfrage', 1, [
    ['Das Feuer ist heiß. Opa legt Holz nach.', 'Was legt Opa nach?', 'Holz'],
    ['Die Kartoffel liegt in der Glut. Sie wird weich.', 'Wo liegt die Kartoffel?', 'Glut'],
    ['Der Rauch steigt hoch. Er riecht gut.', 'Was steigt hoch?', 'Rauch'],
    ['Am Abend ist es kalt. Die Decke ist warm.', 'Was ist warm?', 'Decke']
  ]);
  add('wk_he02b', 'wfrage', 2, [
    ['Der Bauer macht ein Feuer aus trockenem Kraut. Die Kinder holen kleine Kartoffeln.', 'Woraus macht der Bauer das Feuer?', 'Kraut'],
    ['Die Kartoffeln liegen lange in der Glut. Mit einem Stock holt Papa sie heraus.', 'Womit holt Papa sie heraus?', 'Stock'],
    ['Die Schale ist schwarz wie Kohle. Innen ist die Kartoffel gelb.', 'Welche Farbe hat die Kartoffel innen?', 'gelb'],
    ['{name} pustet auf die heiße Kartoffel. Dann kommt ein wenig Salz darauf.', 'Was kommt auf die Kartoffel?', 'Salz']
  ]);
  add('wk_he02b', 'wfrage', 3, [
    ['Wenn die Ernte vorbei ist, bleibt das welke Kraut auf dem Acker. Der Bauer recht es zu einem Haufen zusammen. Am Abend zündet er ihn an. Früher sagte man dazu auch Erdäpfelfeuer.', 'Wie sagte man früher dazu?', 'Erdäpfelfeuer'],
    ['Ein Feuer braucht Luft, sonst geht es aus. Darum stochert die Bäuerin mit einem langen Ast in der Glut. Funken fliegen in den dunklen Himmel wie kleine Sterne.', 'Was braucht ein Feuer?', 'Luft'],
    ['Rund um das Feuer sitzen alle auf Strohballen. Der Großvater erzählt eine Geschichte von einem Riesen. Die Kinder rücken näher zusammen und hören still zu.', 'Von wem erzählt der Großvater?', 'Riesen'],
    ['Ganz zuletzt wird das Feuer gelöscht. Der Bauer gießt zwei Eimer Wasser über die Glut. Es zischt laut, und weißer Dampf steigt auf.', 'Was steigt am Ende auf?', 'Dampf']
  ]);
  add('wk_he02b', 'luecke', 1, [
    ['Das Feuer ist _.', 'warm', 'Wurm', 'Arm'],
    ['Der Rauch ist _.', 'grau', 'Frau', 'genau'],
    ['Opa holt _.', 'Holz', 'Hals', 'stolz'],
    ['Die Glut ist _.', 'rot', 'Brot', 'Rad'],
    ['Wir essen am _.', 'Feuer', 'teuer', 'Feder'],
    ['Der Mond ist _.', 'rund', 'Hund', 'Mund']
  ]);
  add('wk_he02b', 'luecke', 2, [
    ['Die Funken fliegen in den _.', 'Himmel', 'Hammel', 'Schimmel'],
    ['Die Kartoffel hat eine schwarze _.', 'Schale', 'Schule', 'Schaukel'],
    ['Wir sitzen im Kreis um das _.', 'Feuer', 'Fieber', 'Futter'],
    ['Der Stock ist lang und _.', 'dünn', 'Dorn', 'dann'],
    ['Das Holz knackt in der _.', 'Glut', 'Hut', 'gut'],
    ['Salz macht die Kartoffel _.', 'würzig', 'winzig', 'wolkig']
  ]);
  add('wk_he02b', 'luecke', 3, [
    ['Der Abendwind trägt den Rauch über das abgeerntete _.', 'Feld', 'Geld', 'Zelt'],
    ['Vorsichtig wickelt {name} die heiße Kartoffel in ein _.', 'Tuch', 'Buch', 'Tor'],
    ['Als es dunkel wird, leuchtet nur noch die rote _.', 'Glut', 'Wut', 'Flut'],
    ['Die Kinder wärmen ihre kalten Hände an den _.', 'Flammen', 'Flaschen', 'Pflaumen'],
    ['Am nächsten Morgen ist von dem Feuer nur graue _ übrig.', 'Asche', 'Tasche', 'Achse'],
    ['Zum Abschied singen alle zusammen ein leises _.', 'Lied', 'Leid', 'Lid']
  ]);

  ort('wk_he02c', ['Der Kartoffelkarren', 'den Kartoffelkarren', 'zum Kartoffelkarren', 'dem Kartoffelkarren'], 3, '#9a7b4f', { weg: 3, kompo: 3 },
    'Der Holzkarren steht am Feldweg. Sack für Sack wird aufgeladen, und der Hofhund passt auf. Hier lesen wir, wohin der Weg führt, und bauen lange Wörter aus kurzen.',
    ['Geh einen Weg, den du kennst, und sag laut, woran du vorbeikommst.', 'Schieb oder zieh etwas mit Rädern ein Stück weit. Rollt es leicht?', 'Such drei Dinge, die ein Rad haben.', 'Trag etwas gemeinsam mit jemandem. Geht es zu zweit leichter?'],
    ['Zeichne auf ein Blatt den Weg von deiner Tür bis zu einem Baum.', 'Füll einen kleinen Beutel mit Sand oder Erde und binde ihn zu.', 'Leg zwei kurze Wörter auf Zetteln zusammen, bis ein langes Wort entsteht.'],
    'Ein hölzerner Leiterwagen mit prallen Kartoffelsäcken auf dem Feldweg, davor ein freundlicher Hofhund.');
  add('wk_he02c', 'weg', 1, [
    ['Geh zum Sack. Dann geh zum Wagen.', ['sack 🥔 Sack', 'wagen 🛒 Wagen', 'hund 🐕 Hund', 'feuer 🔥 Feuer'], 'sack wagen'],
    ['Geh zum Hund. Dann geh zum Feuer.', ['hund 🐕 Hund', 'feuer 🔥 Feuer', 'korb 🧺 Korb', 'baum 🌳 Baum'], 'hund feuer'],
    ['Lauf zum Korb. Dann lauf zum Acker.', ['korb 🧺 Korb', 'acker 🌾 Acker', 'wagen 🛒 Wagen', 'hund 🐕 Hund'], 'korb acker'],
    ['Geh zum Baum und dann zum Sack.', ['baum 🌳 Baum', 'sack 🥔 Sack', 'feuer 🔥 Feuer', 'korb 🧺 Korb'], 'baum sack']
  ]);
  add('wk_he02c', 'weg', 2, [
    ['Hol erst den Korb, geh dann zum Acker und zuletzt zum Wagen.', ['korb 🧺 Korb', 'acker 🌾 Acker', 'wagen 🛒 Wagen', 'hund 🐕 Hund', 'feuer 🔥 Feuer'], 'korb acker wagen'],
    ['Lauf zuerst zum Hund. Danach gehst du zur Scheune und zum Brunnen.', ['hund 🐕 Hund', 'scheune 🏚️ Scheune', 'brunnen ⛲ Brunnen', 'wagen 🛒 Wagen', 'acker 🌾 Acker'], 'hund scheune brunnen'],
    ['Geh zum Sack, dann zum Wagen und dann zur Scheune.', ['sack 🥔 Sack', 'wagen 🛒 Wagen', 'scheune 🏚️ Scheune', 'feuer 🔥 Feuer', 'baum 🌳 Baum'], 'sack wagen scheune'],
    ['Geh am Feuer vorbei zum Brunnen und dann zum Pferd.', ['feuer 🔥 Feuer', 'brunnen ⛲ Brunnen', 'pferd 🐎 Pferd', 'hund 🐕 Hund', 'korb 🧺 Korb'], 'feuer brunnen pferd']
  ]);
  add('wk_he02c', 'weg', 3, [
    ['Bevor du zum Wagen gehst, füll den Korb am Acker. Zuletzt bringst du dem Pferd eine Möhre.', ['wagen 🛒 Wagen', 'acker 🌾 Acker', 'pferd 🐎 Pferd', 'scheune 🏚️ Scheune', 'feuer 🔥 Feuer', 'hund 🐕 Hund'], 'acker wagen pferd'],
    ['Der Karren ist voll. Fahr ihn zuerst zur Waage und dann zur Scheune. Geh nicht zum Feuer, sondern danach gleich zum Brunnen.', ['waage ⚖️ Waage', 'scheune 🏚️ Scheune', 'feuer 🔥 Feuer', 'brunnen ⛲ Brunnen', 'acker 🌾 Acker'], 'waage scheune brunnen'],
    ['Der Hund läuft voraus zum Tor. Folge ihm, und geh dann über die Brücke zur Mühle. Am Abend kommst du zurück zum Feuer.', ['tor 🚪 Tor', 'bruecke 🌉 Brücke', 'muehle ⚙️ Mühle', 'feuer 🔥 Feuer', 'acker 🌾 Acker', 'hund 🐕 Hund'], 'tor bruecke muehle feuer'],
    ['Hol zuerst Wasser am Brunnen und bring es zum Pferd. Wenn es getrunken hat, geht ihr zusammen zum Acker und danach zur Scheune.', ['brunnen ⛲ Brunnen', 'pferd 🐎 Pferd', 'acker 🌾 Acker', 'scheune 🏚️ Scheune', 'feuer 🔥 Feuer', 'tor 🚪 Tor'], 'brunnen pferd acker scheune']
  ]);
  add('wk_he02c', 'kompo', 1, [
    ['Hand+wagen', 'Hand|wa|gen', '🛒'], ['Feld+weg', 'Feld|weg', '🌾'], ['Holz+rad', 'Holz|rad', '☸️'],
    ['Hof+hund', 'Hof|hund', '🐕'], ['Sack+karre', 'Sack|kar|re', '🛒'], ['Obst+korb', 'Obst|korb', '🧺']
  ]);
  add('wk_he02c', 'kompo', 2, [
    ['Kartoffel+sack', 'Kar|tof|fel|sack', '🥔'], ['Pferde+wagen', 'Pfer|de|wa|gen', '🐎'], ['Wagen+rad', 'Wa|gen|rad', '☸️'],
    ['Ernte+korb', 'Ern|te|korb', '🧺'], ['Feld+maus', 'Feld|maus', '🐭'], ['Stroh+hut', 'Stroh|hut', '👒']
  ]);
  add('wk_he02c', 'kompo', 3, [
    ['Kartoffel+feuer', 'Kar|tof|fel|feu|er', '🔥', ['Feier']], ['Leiter+wagen', 'Lei|ter|wa|gen', '🛒', ['Waage']],
    ['Schub+karre', 'Schub|kar|re', '🛒', ['Karte']], ['Kartoffel+ernte', 'Kar|tof|fel|ern|te', '🥔', ['Ente']],
    ['Hunde+hütte', 'Hun|de|hüt|te', '🐕', ['Hüte']], ['Feld+rand', 'Feld|rand', '🌾', ['Rind']]
  ]);

  ort('wk_he02d', ['Die Krähen', 'die Krähen', 'zu den Krähen', 'den Krähen'], 5, '#5f6470', { rf: 4, wortsuche: 2 },
    'Auf dem leeren Acker steht die Vogelscheuche. Die Krähen sitzen trotzdem ganz in ihrer Nähe und schauen zu. Hier prüfen wir, ob ein Satz stimmt, und suchen Wörter im Buchstabenfeld.',
    ['Halte Ausschau nach schwarzen Vögeln. Wie viele sitzen zusammen?', 'Hör zu, wie eine Krähe ruft. Kannst du den Ruf nachmachen?', 'Schau am Abend, wohin die Vögel fliegen.', 'Stell dich still hin wie eine Vogelscheuche. Wie lange schaffst du es?'],
    ['Bau aus zwei Stöckchen und einem Faden ein kleines Kreuz für eine Vogelscheuche.', 'Stopf einen alten Handschuh mit Stroh oder Papier aus.', 'Breite die Arme aus und flieg wie eine Krähe einmal durch das Zimmer.'],
    'Ein abgeernteter Acker mit einer Vogelscheuche aus Stroh, drei schwarze Krähen picken in den Furchen.');
  add('wk_he02d', 'rf', 1, [
    ['Die Krähe ist schwarz.', 1], ['Die Krähe kann fliegen.', 1], ['Krähen legen Eier.', 1],
    ['Eine Krähe hat vier Beine.', 0, 'Eine Krähe hat zwei Beine.'],
    ['Die Krähe bellt laut.', 0, 'Die Krähe krächzt.'],
    ['Die Vogelscheuche läuft weg.', 0, 'Die Vogelscheuche steht still.']
  ]);
  add('wk_he02d', 'rf', 2, [
    ['Die Vogelscheuche trägt einen alten Hut.', 1], ['Krähen suchen Würmer auf dem Acker.', 1], ['Am Abend fliegen die Krähen zu ihren Schlafbäumen.', 1],
    ['Die Vogelscheuche frisst gern Kartoffeln.', 0, 'Die Vogelscheuche ist aus Stroh und frisst nichts.'],
    ['Krähen bauen ihre Nester unter der Erde.', 0, 'Krähen bauen ihre Nester hoch in den Bäumen.'],
    ['Eine Krähe ist kleiner als eine Maus.', 0, 'Eine Krähe ist viel größer als eine Maus.']
  ]);
  add('wk_he02d', 'rf', 3, [
    ['Krähen sind kluge Vögel. Sie merken sich, wo es Futter gibt.', 1],
    ['Wenn der Bauer pflügt, folgen ihm die Krähen. Sie picken Würmer aus der frischen Erde.', 1],
    ['Im Herbst sammeln sich viele Krähen zu großen Schwärmen.', 1],
    ['Die Vogelscheuche ist aus Stroh und alten Kleidern gebaut. Nachts geht sie spazieren.', 0, 'Eine Vogelscheuche kann nicht gehen.'],
    ['Krähen haben ein buntes Gefieder wie ein Papagei.', 0, 'Krähen haben schwarzes Gefieder.'],
    ['Krähen können nicht rufen. Sie sind immer stumm.', 0, 'Krähen rufen laut: kra, kra.']
  ]);
  add('wk_he02d', 'wortsuche', 1, [['HUT RABE', '🎩 🐦'], ['FELD ERDE', '🌾 🌍'], ['WURM NEST', '🐛 🐣'], ['KORN ARM', '🌾 💪']]);
  add('wk_he02d', 'wortsuche', 2, [['KRÄHE STROH HUT', '🐦 🌾 🎩'], ['ACKER WURM FELD', '🌱 🐛 🌾'], ['VOGEL NEST BAUM', '🐦 🐣 🌳'], ['ABEND WIND MOND', '🌆 🌬️ 🌙']]);
  add('wk_he02d', 'wortsuche', 3, [['KRÄHEN FURCHE STROH', '', 6], ['HERBST ABEND KNOLLE WIND', '', 6], ['VOGEL FELDER SCHNUR HUT', '', 6], ['FLÜGEL NEBEL ACKER', '', 6]]);
  kapitel('wk_he02k1', 0, 'Schätze in der Erde', 'Heute geht es auf den Acker. Die Bäuerin sticht die Grabegabel in die Erde und hebt sie an. Da kullern die Kartoffeln heraus, große und kleine. {name} kniet sich hin und sammelt sie in den Korb. Die Erde ist kühl und krümelig. Eine Kartoffel sieht aus wie ein Herz. „Die heben wir auf“, sagt die Bäuerin und lacht. Der Hofhund schnuppert an jedem Sack, als müsste er alle zählen.');
  kapitel('wk_he02k2', 4, 'Am Feuer', 'Als die Sonne tief steht, brennt am Feldrand ein kleines Feuer. Die Bäuerin legt ein paar Kartoffeln in die Glut und passt gut auf. Alle sitzen auf Strohballen und warten. Die Krähen fliegen über den Acker zu ihren Schlafbäumen. Endlich rollt die Bäuerin die Kartoffeln mit einem Stock heraus. Die Schale ist schwarz, aber innen dampft es gelb und weich. {name} pustet lange und beißt dann hinein. So schmeckt der Herbst, denkt {name}, nach Rauch und nach Erde.');
})(window.L = window.L || {});
