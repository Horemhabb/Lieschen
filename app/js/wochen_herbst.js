/* Wocheninhalte herbst – zusammengesetzt aus tools/wochen_teile/ (node tools/wochen_zusammen.mjs) */
/* ---- herbst_00_basis.js ---- */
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

/* ---- wk_he03.js ---- */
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

/* ---- wk_he04.js ---- */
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

/* ---- wk_he05.js ---- */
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

/* ---- wk_he06.js ---- */
/* Lieschen – Herbstwoche 6: Most und Traubensaft pressen (wk_he06). Kurzschrift wie in herbst_00_basis.js. */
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
     Woche 6 (6.–12. Oktober): Most und Traubensaft pressen
     ==================================================================== */
  woche(6, 'Most und Traubensaft pressen', '#7c4a6a', {
    gruss: 'Im Weinberg hängen die Trauben blau und schwer. Heute pressen wir Saft, und die alte Presse knarrt und tropft.',
    vorschau: 'Bald sind die Trauben reif. Dann dreht sich die alte Presse, und süßer Saft rinnt in den Eimer.',
    spruch: ['Die Traube hing am warmen Hang,', 'die Sonne küsste sie so lang.', 'Nun fließt der Saft so süß und klar', 'und schmeckt nach Sommer, Jahr für Jahr.'],
    fund: { e: '🍇', t: 'Weintraube' },
    szene: 'Ein sonniger Herbsthang mit bunten Bäumen. Vorn rechts der Weinberg mit Rebenreihen voller Trauben, einer Helferin und einem Korb, links die hölzerne Presse mit dem Bauern im Hut, einem Kind und Körben voller Obst, in der Mitte ein Wagen mit Fässern und eine graue Katze, hinten der Saftstand mit lila-weiß gestreiftem Dach und bunten Gläsern.'
  });
  ort('wk_he06a', ['Der Weinberg', 'den Weinberg', 'in den Weinberg', 'dem Weinberg'], 0, '#6a4a7a', { ieei: 4, wortleiter: 3 },
    'Am sonnigen Hang stehen die Reben in langen Reihen. Die Trauben hängen blau und grün zwischen den gelben Blättern. Hier sortieren wir Wörter mit ie und ei und klettern die Wortleiter hinauf.',
    ['Such eine Pflanze, die an etwas hochklettert.', 'Leg die Hand auf einen Stein in der Sonne. Ist er warm?', 'Schau eine Traube oder eine Beere ganz genau an. Siehst du den feinen Hauch darauf?', 'Geh einen Hang hinauf und wieder hinunter. Was ist leichter?'],
    ['Zupf Trauben vom Stiel und zähl sie dabei.', 'Leg aus Trauben, Knöpfen oder Perlen eine lange Reihe.', 'Wickle einen Faden um einen Stock, so wie eine Ranke.'],
    'Ein Hang mit Rebenreihen voller blauer und grüner Trauben, gelbes Laub, davor eine Helferin mit einem Korb voller Trauben.');
  add('wk_he06a', 'ieei', 1, ['Biene', 'Stiel', 'Sieb', 'Wiese', 'Wein', 'reif', 'Stein', 'Seil']);
  add('wk_he06a', 'ieei', 2, ['Kie|pe', 'Flie|ge', 'Zie|ge', 'Lied', 'Ei|mer', 'Lei|ter', 'Wein|re|be', 'Ei|dech|se']);
  add('wk_he06a', 'ieei', 3, ['flie|ßen', 'gie|ßen', 'rie|chen', 'schlie|ßen', 'Wein|le|se', 'Wein|trau|be', 'rei|fen', 'Wein|berg|schne|cke']);
  add('wk_he06a', 'wortleiter', 1, [
    ['Glas', '🥛', 'Gras', '🌿'],
    ['Rad', '☸️', 'Bad', '🛁'],
    ['Hose', '👖', 'Rose', '🌹', 'Dose', '🥫'],
    ['Bein', '🦵', 'Wein', '🍷']
  ]);
  add('wk_he06a', 'wortleiter', 2, [
    ['Hase', '🐇', 'Vase', '🏺', 'Nase', '👃'],
    ['Schaf', '🐑', 'Schal', '🧣'],
    ['Rabe', '🐦', 'Rebe', '🍇'],
    ['Brot', '🍞', 'Boot', '⛵']
  ]);
  add('wk_he06a', 'wortleiter', 3, [
    ['Reben', '🍇', 'Raben', '🐦'],
    ['Zelt', '⛺', 'Welt', '🌍'],
    ['Löwe', '🦁', 'Möwe', '🐦'],
    ['Katze', '🐈', 'Tatze', '🐾'],
    ['Rosen', '🌹', 'Hosen', '👖']
  ]);

  ort('wk_he06b', ['Die Presse', 'die Presse', 'zur Presse', 'der Presse'], 1, '#8a5a7a', { tu: 3, luecke: 3 },
    'Unter dem hölzernen Gestell steht die alte Presse. Der Bauer mit dem Hut dreht die Spindel, und aus Trauben und Äpfeln rinnt süßer Saft. Hier lesen wir Aufträge und tun, was sie sagen, und wir füllen Lücken mit dem passenden Wort.',
    ['Drück eine Weintraube zwischen zwei Fingern. Was kommt heraus?', 'Such draußen etwas, das schwer ist, und etwas, das leicht ist.', 'Riech an einer Frucht. Ist sie schon reif?', 'Schau, ob Wespen an süßen Früchten naschen. Bleib dabei ganz ruhig.'],
    ['Press mit einem Erwachsenen eine halbe Orange oder einen Apfel aus.', 'Dreh einen Deckel fest zu und wieder auf, so wie die Spindel der Presse.', 'Zerdrück ein paar Trauben in einer Schüssel mit dem Löffel.'],
    'Eine hölzerne Saftpresse mit Spindel und Fass, daneben Körbe mit Trauben und Äpfeln, ein Mann mit Hut und ein Kind.');
  add('wk_he06b', 'tu', 1, [
    ['Tipp auf die Traube.', ['traube 🍇 Traube', 'apfel 🍎 Apfel', 'birne 🍐 Birne'], 'traube'],
    ['Tipp auf das Glas.', ['glas 🥛 Glas', 'korb 🧺 Korb', 'hut 🎩 Hut'], 'glas'],
    ['Leg den Apfel in den Korb.', ['apfel 🍎 Apfel', 'blatt 🍂 Blatt'], 'apfel', ['korb 🧺 Korb', 'krug svg:krug Krug'], 'korb'],
    ['Tipp auf die Wespe.', ['wespe 🐝 Wespe', 'kaefer 🐞 Käfer', 'schnecke 🐌 Schnecke'], 'wespe'],
    ['Gib der Katze die Milch.', ['milch 🥛 Milch', 'apfel 🍎 Apfel'], 'milch', ['katze 🐈 Katze', 'hund 🐕 Hund'], 'katze']
  ]);
  add('wk_he06b', 'tu', 2, [
    ['Schütte die Trauben in das Fass.', ['traube 🍇 Trauben', 'nuss 🌰 Nuss'], 'traube', ['fass 🛢️ Fass', 'korb 🧺 Korb'], 'fass'],
    ['Gieß den Saft in den Krug.', ['saft 🧃 Saft', 'wasser 💧 Wasser'], 'saft', ['krug svg:krug Krug', 'schale svg:schale Schale'], 'krug'],
    ['Tipp auf die Frucht, die am Weinstock wächst.', ['traube 🍇 Traube', 'apfel 🍎 Apfel', 'kuerbis 🎃 Kürbis'], 'traube'],
    ['Bring dem Bauern den leeren Korb.', ['korb 🧺 Korb', 'hut 🎩 Hut'], 'korb', ['bauer 👨‍🌾 Bauer', 'katze 🐈 Katze'], 'bauer'],
    ['Tipp auf das Tier, das gern an süßen Trauben nascht.', ['wespe 🐝 Wespe', 'fisch 🐟 Fisch', 'kuh 🐄 Kuh'], 'wespe']
  ]);
  add('wk_he06b', 'tu', 3, [
    ['Die Äpfel müssen zuerst gewaschen werden. Leg den Apfel in die Schale mit Wasser.', ['apfel 🍎 Apfel', 'traube 🍇 Traube'], 'apfel', ['schale svg:schale Wasserschale', 'korb 🧺 Korb'], 'schale'],
    ['Der frische Saft ist trüb und süß. Gib das volle Glas dem Kind, das Durst hat.', ['glas 🥛 Glas', 'apfel 🍎 Apfel'], 'glas', ['kind 🧒 Kind', 'katze 🐈 Katze'], 'kind'],
    ['Eine Wespe summt um die Presse. Scheuch sie nicht fort, sondern leg ihr eine Traube auf den Stein.', ['traube 🍇 Traube', 'saft 🧃 Saft'], 'traube', ['stein svg:stein Stein', 'krug svg:krug Krug'], 'stein'],
    ['Der Bauer hat seinen Hut verloren. Bring ihm den Hut zurück.', ['hut 🎩 Hut', 'korb 🧺 Korb'], 'hut', ['bauer 👨‍🌾 Bauer', 'kind 🧒 Kind'], 'bauer'],
    ['Heute pressen wir nur Trauben. Die Birnen sind noch nicht reif. Leg die Birne zurück in den Korb.', ['birne 🍐 Birne', 'traube 🍇 Traube'], 'birne', ['korb 🧺 Korb', 'fass 🛢️ Fass'], 'korb']
  ]);
  add('wk_he06b', 'luecke', 1, [
    ['Der Saft ist _.', 'süß', 'Fuß', 'Sieb'],
    ['Die Traube ist _.', 'blau', 'Bau', 'Frau'],
    ['Wir drehen die _.', 'Presse', 'Pause', 'Nase'],
    ['Im Eimer ist _.', 'Saft', 'Kraft', 'Satz'],
    ['Der Bauer trägt einen _.', 'Hut', 'gut', 'Mut'],
    ['Die Wespe ist _.', 'gelb', 'Geld', 'Feld']
  ]);
  add('wk_he06b', 'luecke', 2, [
    ['Aus den Trauben fließt roter _.', 'Saft', 'Schaft', 'Stift'],
    ['Die Presse ist aus altem _.', 'Holz', 'Hals', 'Salz'],
    ['Wir sammeln die Trauben in einer _.', 'Kiepe', 'Kappe', 'Kuppe'],
    ['Der Saft läuft in den großen _.', 'Eimer', 'Eifer', 'Imker'],
    ['Am Fass nascht eine kleine _.', 'Wespe', 'Weste', 'Wiese'],
    ['Die Äpfel werden zuerst _.', 'gewaschen', 'gewachsen', 'gewaltig']
  ]);
  add('wk_he06b', 'luecke', 3, [
    ['Der Bauer dreht die schwere Spindel, bis kein Tropfen mehr _.', 'kommt', 'kämmt', 'kocht'],
    ['Der frische Most ist trüb und schmeckt nach _ Äpfeln.', 'reifen', 'rufen', 'raufen'],
    ['Was nach dem Pressen übrig bleibt, nennt man _.', 'Trester', 'Tresor', 'Trichter'],
    ['Damit der Saft lange hält, wird er erhitzt und in Flaschen _.', 'gefüllt', 'gefühlt', 'gefallen'],
    ['Im Weinberg hängen die Trauben an langen _.', 'Reben', 'Raben', 'Rädern'],
    ['Aus Äpfeln und Birnen pressen wir einen goldenen _.', 'Most', 'Mist', 'Mast']
  ]);

  ort('wk_he06c', ['Die Fässer', 'die Fässer', 'zu den Fässern', 'den Fässern'], 3, '#8b6a48', { genau: 3, kompo: 3 },
    'Auf dem Wagen liegen dicke Holzfässer. Darin ruht der neue Saft, bis er in Flaschen kommt, und die Katze sitzt daneben und schaut zu. Hier lesen wir ganz genau und setzen lange Wörter aus kurzen zusammen.',
    ['Klopf an eine Tonne, ein Fass oder einen Baumstamm. Klingt es hohl oder voll?', 'Roll etwas Rundes einen kleinen Hang hinunter.', 'Such draußen etwas aus Holz und etwas aus Metall.', 'Schau, ob irgendwo eine Katze in der Sonne sitzt.'],
    ['Füll ein Glas halb mit Wasser und klopf mit einem Löffel daran. Dann füll es ganz und klopf noch einmal.', 'Bau aus Bauklötzen einen Wagen und lade kleine Dinge auf.', 'Roll aus Knete kleine Fässer und stapel sie aufeinander.'],
    'Ein hölzerner Wagen mit dicken Fässern, daneben eine graue Katze, im Hintergrund ein Obstbaum.');
  add('wk_he06c', 'genau', 1, [
    ['Die Katze sitzt am Fass.', 'Die Katze sitzt am Pass.', 'Die Tatze sitzt am Fass.'],
    ['Der Wagen hat Räder.', 'Der Magen hat Räder.', 'Der Wagen hat Ruder.'],
    ['Im Fass ist Most.', 'Im Spaß ist Most.', 'Im Bass ist Most.'],
    ['Der Saft ist süß.', 'Der Saft ist Fuß.', 'Der Schaft ist süß.'],
    ['Wir rollen das Fass.', 'Wir rollen das Gras.', 'Wir sollen das Fass.']
  ]);
  add('wk_he06c', 'genau', 2, [
    ['Die Fässer liegen auf dem Wagen.', 'Die Fässer fliegen auf dem Wagen.', 'Die Fässer liegen auf dem Magen.'],
    ['Die Katze schnurrt in der Sonne.', 'Die Kasse schnurrt in der Sonne.', 'Die Katze schnurrt in der Sohle.'],
    ['Der Most ruht im kühlen Fass.', 'Der Mast ruht im kühlen Fass.', 'Der Most ruht im kühnen Fass.'],
    ['Das Pferd zieht den schweren Wagen.', 'Das Pferd zieht den schweren Magen.', 'Das Pferd zielt den schweren Wagen.'],
    ['Der Deckel sitzt fest auf dem Fass.', 'Der Deckel sitzt fest auf dem Hass.', 'Der Deckel sitzt fett auf dem Fass.']
  ]);
  add('wk_he06c', 'genau', 3, [
    ['Der Küfer bindet eiserne Reifen um das Fass.', 'Der Käfer bindet eiserne Reifen um das Fass.', 'Der Küfer bindet eiserne Raufen um das Fass.'],
    ['Aus dem kleinen Zapfhahn tropft goldener Saft.', 'Aus dem kleinen Zapfhahn tropft goldener Schaft.', 'Aus dem kleinen Zopfhahn tropft goldener Saft.'],
    ['Die Fässer werden im kühlen Keller gelagert.', 'Die Fässer werden im kühlen Teller gelagert.', 'Die Fässer werden im kühlen Keller gelacht.'],
    ['Die Katze jagt eine Maus zwischen den Fässern.', 'Die Katze jagt eine Mauer zwischen den Fässern.', 'Die Katze sagt eine Maus zwischen den Fässern.'],
    ['Wenn das Fass leer ist, klingt es hohl.', 'Wenn das Fass leer ist, klingt es wohl.', 'Wenn das Fass leer ist, klebt es hohl.']
  ]);
  add('wk_he06c', 'kompo', 1, [
    ['Apfel+saft', 'Ap|fel|saft', '🧃'], ['Most+fass', 'Most|fass', '🛢️'], ['Holz+fass', 'Holz|fass', '🛢️'],
    ['Saft+glas', 'Saft|glas', '🥛'], ['Wein+berg', 'Wein|berg', '🍇']
  ]);
  add('wk_he06c', 'kompo', 2, [
    ['Trauben+saft', 'Trau|ben|saft', '🍇'], ['Fass+deckel', 'Fass|de|ckel', '🛢️'], ['Obst+presse', 'Obst|pres|se', '🍎'],
    ['Saft+flasche', 'Saft|fla|sche', '🍾'], ['Holz+wagen', 'Holz|wa|gen', '🛒'], ['Keller+tür', 'Kel|ler|tür', '🚪']
  ]);
  add('wk_he06c', 'kompo', 3, [
    ['Apfel+most', 'Ap|fel|most', '🍎', ['Mist']], ['Zapf+hahn', 'Zapf|hahn', '🚰', ['Huhn']], ['Trauben+lese', 'Trau|ben|le|se', '🍇', ['Leser']],
    ['Fass+reifen', 'Fass|rei|fen', '🛢️', ['Riesen']], ['Katzen+pfote', 'Kat|zen|pfo|te', '🐾', ['Pfoten']], ['Saft+presse', 'Saft|pres|se', '🍇', ['Pause']]
  ]);

  ort('wk_he06d', ['Der Saftstand', 'den Saftstand', 'zum Saftstand', 'dem Saftstand'], 5, '#7c4a6a', { dialog: 3, raus: 3 },
    'Unter dem gestreiften Dach steht der Saftstand. In Gläsern und Flaschen leuchtet der Saft rot, gelb und golden. Hier hören wir den Leuten beim Einkaufen zu und finden das Wort, das nicht dazugehört.',
    ['Schau, wo es bei euch einen Markt oder einen Hofladen gibt.', 'Probier zwei Säfte und sag, wie sie schmecken.', 'Such draußen etwas Rotes, etwas Gelbes und etwas Goldenes.', 'Zähl, wie viele Flaschen oder Gläser du in der Küche findest.'],
    ['Spiel mit jemandem Saftstand: Einer verkauft, einer kauft.', 'Mal ein Schild für einen Saftstand mit Äpfeln und Trauben.', 'Gieß vorsichtig Saft aus einer Kanne in ein Glas, ohne zu kleckern.'],
    'Ein Holzstand mit lila-weiß gestreiftem Dach, darauf bunte Gläser und Flaschen mit Saft, davor eine Verkäuferin und Gläser im Gras.');
  add('wk_he06d', 'dialog', 1, [
    [['Kind', '🧒', 'Verkäuferin', '👩'], 0, 'Einen Saft, bitte.', 1, 'Hier, ganz frisch.'],
    [['Wespe', '🐝', 'Kind', '🧒'], 0, 'Summ, ich mag Saft.', 1, 'Das ist aber mein Glas!'],
    [['Opa', '👴', 'Kind', '🧒'], 1, 'Opa, darf ich probieren?', 0, 'Ja, einen Schluck.'],
    [['Hund', '🐕', 'Kind', '🧒'], 1, 'Du bekommst Wasser.', 0, 'Wau! Danke!'],
    [['Verkäuferin', '👩', 'Mann', '👨'], 1, 'Ist der Saft süß?', 0, 'Ja, so süß wie Honig.']
  ]);
  add('wk_he06d', 'dialog', 2, [
    [['Verkäuferin', '👩', 'Kind', '🧒'], 1, 'Welcher Saft ist heute ganz frisch?', 0, 'Der Traubensaft, er ist von heute Morgen.', 1, 'Dann nehme ich ein Glas davon.'],
    [['Oma', '👵', 'Verkäuferin', '👩'], 0, 'Ich hätte gern zwei Flaschen Apfelsaft.', 1, 'Gern. Soll ich sie in Ihren Korb stellen?', 0, 'Ja, danke, das ist sehr lieb.'],
    [['Kind', '🧒', 'Wespe', '🐝'], 1, 'Darf ich auch mal an deinem Glas naschen?', 0, 'Na gut, ich stelle dir einen Tropfen auf den Tisch.', 1, 'Summ, summ, wie süß!'],
    [['Katze', '🐈', 'Hund', '🐕'], 1, 'Wau, riechst du den Saft?', 0, 'Miau, ich mag lieber Milch.', 1, 'Dann bleibt mehr Saft für die Kinder.'],
    [['Bauer', '👨‍🌾', 'Verkäuferin', '👩'], 0, 'Ich bringe dir noch eine Kiste mit Flaschen.', 1, 'Wie gut, die letzten sind gerade weg.', 0, 'Morgen pressen wir wieder neuen Saft.']
  ]);
  add('wk_he06d', 'dialog', 3, [
    [['Kind', '🧒', 'Verkäuferin', '👩'], 0, 'Warum ist der Apfelsaft so trüb?', 1, 'Weil er frisch gepresst ist und nicht gefiltert.', 0, 'Und warum ist der andere so klar?', 1, 'Der hat lange im Fass geruht.'],
    [['Mann', '👨', 'Kind', '🧒'], 1, 'Möchten Sie den Saft probieren? Ich habe beim Pressen geholfen.', 0, 'Gern! Hast du die Trauben auch selbst gepflückt?', 1, 'Ja, gestern im Weinberg, mit meiner ganzen Familie.'],
    [['Verkäuferin', '👩', 'Oma', '👵'], 1, 'Gibt es auch Saft ohne Zucker für meinen Enkel?', 0, 'In unseren Säften ist gar kein Zucker, nur Obst.', 1, 'Wunderbar, dann nehme ich eine große Flasche.'],
    [['Wespe', '🐝', 'Kind', '🧒'], 0, 'Bitte scheuch mich nicht fort, ich tue dir nichts.', 1, 'Ich bleibe ganz ruhig, aber setz dich nicht auf mein Glas.', 0, 'Dann nasche ich lieber am Apfel im Gras.'],
    [['Kind', '🧒', 'Opa', '👴'], 1, 'Früher haben wir den Saft mit einer kleinen Handpresse gemacht.', 0, 'Hat das nicht furchtbar lange gedauert?', 1, 'Ja, aber dabei haben wir gesungen, und die Zeit verging schnell.']
  ]);
  add('wk_he06d', 'raus', 1, [
    ['Saft Milch Tee *Brot', 'Die anderen kann man trinken.'],
    ['Glas Becher Tasse *Gabel', 'Aus den anderen kann man trinken.'],
    ['Traube Apfel Birne *Stein', 'Die anderen sind Obst.'],
    ['rot gelb blau *süß', 'Die anderen sind Farben.'],
    ['Wespe Biene Fliege *Katze', 'Die anderen können fliegen.']
  ]);
  add('wk_he06d', 'raus', 2, [
    ['Apfelsaft Traubensaft Birnensaft *Apfelbaum', 'Die anderen sind Säfte.'],
    ['Flasche Krug Kanne *Korken', 'In die anderen kann man Saft füllen.'],
    ['süß sauer bitter *laut', 'Die anderen sagen, wie etwas schmeckt.'],
    ['Presse Fass Eimer *Pferd', 'Die anderen braucht man beim Saftpressen.'],
    ['Markt Laden Stand *Wald', 'An den anderen kann man etwas kaufen.']
  ]);
  add('wk_he06d', 'raus', 3, [
    ['Weinberg Obstwiese Kürbisfeld *Kirchturm', 'Auf den anderen wächst etwas, das man ernten kann.'],
    ['pflücken pressen abfüllen *schlafen', 'Die anderen sind Arbeiten auf dem Weg zum Saft.'],
    ['Rebe Traube Kern *Nadel', 'Die anderen gehören zum Weinstock. Die Nadel gehört zur Tanne.'],
    ['Oktober September November *Mittwoch', 'Die anderen sind Monate im Herbst.'],
    ['Flasche Glas Krug *Korb', 'Die anderen halten den Saft. Aus dem Korb würde er herauslaufen.']
  ]);
  kapitel('wk_he06k1', 0, 'Im Weinberg', '{name} und die Bäuerin steigen mit einer Kiepe den Weinberg hinauf. Zwischen den Reben ist es warm, und die Trauben hängen schwer und blau. „Schneide sie vorsichtig ab“, sagt die Bäuerin, „sie platzen leicht.“ Eine Eidechse huscht über einen sonnigen Stein. Wespen summen um die süßen Beeren, aber sie lassen {name} in Ruhe. Bald ist die Kiepe so voll, dass die Bäuerin sie tragen muss. Oben am Hang bleiben die beiden stehen und schauen über das bunte Tal.');
  kapitel('wk_he06k2', 4, 'Süßer Saft', 'Unten am Hof wartet die alte Presse. Der Bauer mit dem Hut schüttet die Trauben hinein, und {name} darf die Spindel drehen. Erst geht es leicht, dann immer schwerer. Da rinnt der erste Saft in den Eimer, dunkel und süß. Die Hofkatze schnuppert daran und dreht sich enttäuscht weg. Am Nachmittag stehen die Flaschen am Saftstand in einer langen Reihe. Die erste Flasche bekommt der Müller, der das Mehl für das Erntebrot gegeben hat. {name} trinkt ein kleines Glas und hat danach einen lila Bart.');
})(window.L = window.L || {});

/* ---- wk_he07.js ---- */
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
    ['Geh mit einem Erwachsenen in den Wald und zähl, wie viele verschiedene Pilze ihr seht. Pflückt sie nicht.', 'Such einen Pilz und schau ihn dir an, ohne ihn anzufassen. Welche Farbe hat sein Hut?', 'Hör im Wald genau hin. Was raschelt?', 'Such einen schmalen Pfad, den die Tiere gehen.'],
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

/* ---- wk_he08.js ---- */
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

/* ---- wk_he09.js ---- */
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
    ['Schau in eine Pfütze. Was spiegelt sich darin?', 'Wirf ein Blatt auf das Wasser und schau, wohin es treibt.', 'Steh still auf einem Bein wie ein Storch. Wie lange klappt es?', 'Such einen glatten Stein am Weg.'],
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

/* ---- wk_he10.js ---- */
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
    ['Lass mit einem Strohhalm einen Wassertropfen auf ein Blatt fallen.', 'Fädle kleine Perlen auf einen Faden.', 'Mal mit nassem Pinsel einen Kreis und tupf Farbe hinein.'],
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

/* ---- wk_he11.js ---- */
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

/* ---- wk_he12.js ---- */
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

/* ---- wk_he13.js ---- */
/* Lieschen – Herbstwoche 13 (24. bis 30. November): Adventskranz binden. Eigene IIFE, Helfer wie in herbst_00_basis.js. */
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
     Woche 13 (24.–30. November): Adventskranz binden (der erste Advent fällt in diese Woche)
     ==================================================================== */
  woche(13, 'Adventskranz binden', '#5f6b4a', {
    gruss: 'Draußen wird es früh dunkel. Wir binden einen Kranz aus Tannenzweigen, und bald zünden wir die erste Kerze an.',
    vorschau: 'Bald binden wir den Adventskranz. Dann duftet das ganze Haus nach Tannengrün.',
    spruch: ['Aus Tannengrün ein runder Kranz,', 'vier Kerzen warten auf den Glanz.', 'Wir zünden still die erste an,', 'dass nun Advent beginnen kann.'],
    fund: { e: '🌲', t: 'Tannenzweig' },
    szene: 'Ein Adventsabend am Waldrand, am Himmel stehen die Mondsichel und die ersten Sterne. Vorn steht ein Tisch mit einem grünen Kranz und Kerzen, daneben ein Korb mit Zapfen und Nüssen, eine Frau und ein Kind binden mit. Bei den Tannen steht ein Mann mit Hut neben einer Schubkarre voller Zweige, davor brennt eine Kerze. In der Mitte leuchtet eine Reihe Kerzen neben einem Korb. Hinten hängt ein Kranz an der Tür des Hauses, davor sitzt eine Katze, und eine Laterne leuchtet.'
  });

  ort('wk_he13a', ['Der Kranztisch', 'den Kranztisch', 'zum Kranztisch', 'dem Kranztisch'], 0, '#6b7a4e', { kompo: 4, minibuch: 2 },
    'Auf dem großen Tisch liegen Tannenzweige, Draht, Zapfen und Nüsse. Zweig um Zweig wird der Kranz rund und dicht. Hier bauen wir lange Wörter aus kurzen und lesen kleine Bücher vom Advent.',
    ['Such draußen etwas Grünes, das auch im Winter grün bleibt.', 'Sammle Zapfen, Nüsse oder Hagebutten für einen Kranz.', 'Riech an einem Tannenzweig. Woran erinnert dich der Duft?', 'Geh einmal ganz langsam im Kreis, so rund wie ein Kranz.'],
    ['Bind mit einem Faden drei kleine Zweige zu einem Bündel.', 'Leg aus Zapfen, Nüssen oder Steinen einen Kreis auf den Tisch.', 'Wickle ein rotes Band um deinen Finger, rundherum wie um einen Kranz.'],
    'Ein Holztisch mit einem grünen Kranz und Kerzen, daneben ein Korb mit Zapfen und Nüssen, eine Frau und ein Kind beim Binden.');
  add('wk_he13a', 'kompo', 1, [
    ['Kranz+band', 'Kranz|band', '🎀'], ['Tisch+decke', 'Tisch|de|cke', '🍽️'], ['Nuss+korb', 'Nuss|korb', '🧺'],
    ['Stroh+stern', 'Stroh|stern', '⭐'], ['Kerzen+licht', 'Ker|zen|licht', '🕯️'], ['Holz+tisch', 'Holz|tisch', '🪑']
  ]);
  add('wk_he13a', 'kompo', 2, [
    ['Tannen+zweig', 'Tan|nen|zweig', '🌲'], ['Advents+kranz', 'Ad|vents|kranz', '🕯️'], ['Tannen+zapfen', 'Tan|nen|zap|fen', '🌲'],
    ['Wachs+kerze', 'Wachs|ker|ze', '🕯️'], ['Bienen+wachs', 'Bie|nen|wachs', '🐝'], ['Winter+abend', 'Win|ter|a|bend', '🌙']
  ]);
  add('wk_he13a', 'kompo', 3, [
    ['Advents+kalender', 'Ad|vents|ka|len|der', '📅', ['Kanne']], ['Tannen+duft', 'Tan|nen|duft', '🌲', ['Dach']],
    ['Kerzen+docht', 'Ker|zen|docht', '🕯️', ['Dorf']], ['Bienen+wachs+kerze', 'Bie|nen|wachs|ker|ze', '🐝', ['Wäsche']],
    ['Tannen+grün', 'Tan|nen|grün', '🌲', ['Grund']], ['Licht+schein', 'Licht|schein', '🕯️', ['Schwein']]
  ]);
  add('wk_he13a', 'minibuch', 1, [
    ['Der Kranz', '🌲', ['Wir binden einen Kranz.', 'Er ist grün und rund.', 'Er duftet gut.'], 'Wie ist der Kranz?', 'grün und rund', 'rot und eckig', 'blau und klein'],
    ['Vier Kerzen', '🕯️', ['Auf dem Kranz sind Kerzen.', 'Es sind vier Kerzen.', 'Sie sind rot.'], 'Wie viele Kerzen sind es?', 'vier', 'drei', 'zehn'],
    ['Die Zapfen', '🌲', ['Im Korb sind Zapfen.', 'Oma nimmt einen Zapfen.', 'Er kommt an den Kranz.'], 'Was ist im Korb?', 'Zapfen', 'Eier', 'Socken'],
    ['Das Band', '🎀', ['Das Band ist rot.', 'Es ist lang.', 'Wir machen eine Schleife.'], 'Was machen wir?', 'eine Schleife', 'einen Hut', 'ein Bild']
  ]);
  add('wk_he13a', 'minibuch', 2, [
    ['Der erste Advent', '🕯️', ['Am Sonntag ist der erste Advent.', 'Der Kranz liegt auf dem Tisch.', 'Am Abend zünden wir eine Kerze an.', 'Ihr Licht ist klein und warm.'], 'Wie viele Kerzen brennen?', 'eine', 'vier', 'keine'],
    ['Zweig um Zweig', '🌲', ['Die Bäuerin legt einen Zweig auf den Ring.', 'Dann wickelt sie Draht darum.', 'Zweig um Zweig wird der Kranz dicht.'], 'Was wickelt sie um die Zweige?', 'Draht', 'Wolle', 'Papier'],
    ['Das Geschenk der Tanne', '🌲', ['Die Tanne im Wald ist sehr groß.', 'Der Förster schneidet ein paar Zweige ab.', 'Die Tanne schenkt sie gern für den Kranz.'], 'Wer schneidet die Zweige?', 'der Förster', 'der Bäcker', 'die Katze'],
    ['Nüsse und Zapfen', '🌰', ['{name} sucht schöne Zapfen aus.', 'Dazu kommen Nüsse und rote Hagebutten.', 'Alles wird mit Draht am Kranz festgemacht.'], 'Was ist rot?', 'die Hagebutten', 'die Zapfen', 'die Nüsse']
  ]);
  add('wk_he13a', 'minibuch', 3, [
    ['Warum der Kranz rund ist', '🌲', ['Ein Kranz hat keinen Anfang und kein Ende. Man kann immer weiter rundherum gehen.', 'So ist es auch mit dem Jahr. Nach dem Winter kommt der Frühling, und nach dem Herbst kommt wieder der Winter.', 'Darum binden wir im Advent einen runden Kranz. Er erinnert uns daran, dass alles wiederkommt.'],
      'Was hat ein Kranz nicht?', 'einen Anfang', 'grüne Zweige', 'eine runde Form'],
    ['Die vier Kerzen', '🕯️', ['Auf dem Adventskranz stehen vier Kerzen. An jedem Sonntag im Advent wird eine mehr angezündet.', 'Am ersten Sonntag brennt nur eine Kerze. Am vierten Sonntag leuchten alle vier.', 'Dann ist es nicht mehr weit bis Weihnachten.'],
      'Wann leuchten alle vier Kerzen?', 'am vierten Sonntag', 'am ersten Sonntag', 'an jedem Morgen'],
    ['Damit der Kranz grün bleibt', '🌲', ['Ein frischer Kranz duftet stark nach Wald. Doch im warmen Zimmer werden die Nadeln mit der Zeit trocken.', 'Darum sprüht die Bäuerin jeden Morgen ein wenig Wasser darauf.', 'So bleibt der Kranz bis Weihnachten grün.'],
      'Was macht die Bäuerin jeden Morgen?', 'Sie sprüht Wasser auf den Kranz.', 'Sie zündet alle Kerzen an.', 'Sie bindet einen neuen Kranz.'],
    ['Zweige für den Igel', '🦔', ['{name} hat ein paar Zweige übrig. Sie liegen noch auf dem Tisch.', '„Die bringen wir zum Laubhaufen“, sagt die Bäuerin. „Dann liegt der Igel noch wärmer.“', '{name} legt die Zweige ganz leise über das Laub. Darunter schläft der Igel tief und fest.'],
      'Wohin bringt {name} die Zweige?', 'zum Laubhaufen', 'in den Ofen', 'zum Bach']
  ]);

  ort('wk_he13b', ['Die Tannenzweige', 'die Tannenzweige', 'zu den Tannenzweigen', 'den Tannenzweigen'], 1, '#4f6a4f', { wortbild: 3, rf: 4 },
    'Am Waldrand schneidet der Förster ein paar Zweige von den großen Tannen und legt sie in die Schubkarre. Es duftet nach Harz und Wald. Hier finden wir das richtig geschriebene Wort und prüfen, ob ein Satz stimmt.',
    ['Such eine Tanne oder Fichte und fühl ihre Nadeln. Pieksen sie?', 'Heb einen Zapfen auf und zähl seine Schuppen, so weit du kommst.', 'Riech an deinen Fingern, nachdem du einen Nadelbaum berührt hast.', 'Schieb eine Schubkarre oder einen Wagen ein kleines Stück.'],
    ['Leg Tannenzweige zu einem Stern auf den Boden.', 'Mal einen Tannenbaum mit vielen kleinen Strichen.', 'Stell einen kleinen Zweig in ein Glas mit Wasser.'],
    'Hohe Tannen, davor ein Mann mit Hut und eine Schubkarre voller grüner Zweige, ein Zapfen und eine brennende Kerze.');
  add('wk_he13b', 'wortbild', 1, [
    ['Tanne', 'Tane', 'Tanen', '🌲'], ['Zweig', 'Zweik', 'Zwieg', '🌿'], ['Kerze', 'Kerse', 'Kärze', '🕯️'],
    ['Zapfen', 'Zapfn', 'Zabfen', '🌲'], ['Band', 'Bant', 'Pand', '🎀']
  ]);
  add('wk_he13b', 'wortbild', 2, [
    ['Nadel', 'Nahdel', 'Nadl', '🌲'], ['Schleife', 'Schleiffe', 'Schlaife', '🎀'], ['Advent', 'Atvent', 'Advend', '🕯️'],
    ['Fichte', 'Fichde', 'Vichte', '🌲'], ['Schubkarre', 'Schubkare', 'Schupkarre', '🛒'], ['Förster', 'Första', 'Försder', '👨‍🌾']
  ]);
  add('wk_he13b', 'wortbild', 3, [
    ['Adventskranz', 'Adventsgranz', 'Advendskranz', '🕯️'], ['Tannenzapfen', 'Tanenzapfen', 'Tannenzapfn', '🌲'], ['Weihnachten', 'Weinachten', 'Weihnachden', '⭐'],
    ['Bienenwachs', 'Binenwachs', 'Bienenwax', '🐝'], ['Hagebutte', 'Hagebute', 'Hagebutde', '🌹'], ['Tannennadel', 'Tannennahdel', 'Tanennadel', '🌲']
  ]);
  add('wk_he13b', 'rf', 1, [
    ['Die Tanne ist grün.', 1], ['Die Tanne hat Nadeln.', 1], ['Wir binden den Kranz mit Draht.', 1],
    ['Der Kranz ist eckig.', 0, 'Ein Kranz ist rund.'],
    ['Die Schubkarre kann fliegen.', 0, 'Eine Schubkarre hat ein Rad und rollt.'],
    ['Ein Zapfen ist süß wie Zucker.', 0, 'Ein Zapfen ist hart und holzig.']
  ]);
  add('wk_he13b', 'rf', 2, [
    ['Der Adventskranz hat vier Kerzen.', 1], ['Frische Tannenzweige duften nach Wald.', 1], ['Eichhörnchen fressen gern die Samen aus den Zapfen.', 1],
    ['Die Tanne verliert im Herbst alle Nadeln.', 0, 'Die Tanne bleibt auch im Winter grün.'],
    ['Tannenzapfen wachsen an Apfelbäumen.', 0, 'Zapfen wachsen an Nadelbäumen.'],
    ['Im Advent werden die Tage immer länger.', 0, 'Im Advent werden die Tage noch kürzer.']
  ]);
  add('wk_he13b', 'rf', 3, [
    ['Der erste Advent ist immer an einem Sonntag.', 1],
    ['Weil Nadelbäume im Winter grün bleiben, nimmt man ihre Zweige für den Kranz.', 1],
    ['Eine Kerze aus Bienenwachs riecht ein wenig nach Honig.', 1],
    ['Ein Kranz aus frischen Zweigen wird im warmen Zimmer mit der Zeit trocken.', 1],
    ['Stellt man einen Tannenzweig ins Wasser, wird er sofort braun.', 0, 'Im Wasser bleibt der Zweig länger frisch.'],
    ['Den Adventskranz bindet man erst nach Weihnachten.', 0, 'Man bindet ihn vor dem ersten Advent.']
  ]);

  ort('wk_he13c', ['Die Kerzenkiste', 'die Kerzenkiste', 'zur Kerzenkiste', 'der Kerzenkiste'], 3, '#c2873e', { fehler: 4, legen: 3 },
    'In der alten Holzkiste liegen die Kerzen vom letzten Jahr: rote, gelbe und welche aus Bienenwachs. Jetzt stehen sie in einer Reihe und warten auf ihr Licht. Hier suchen wir das Quatschwort im Satz und legen Wörter aus Buchstaben.',
    ['Geh in der Dämmerung hinaus. Wann gehen die ersten Lichter in den Fenstern an?', 'Such einen Stein, der so glatt ist wie eine Kerze.', 'Halte deine Hände erst in die kalte Luft und dann an eine warme Tasse.', 'Schau, ob du am Abendhimmel einen hellen Stern entdeckst.'],
    ['Roll mit einem Erwachsenen eine Wachsplatte zu einer kleinen Kerze.', 'Riech an einer Kerze aus Bienenwachs. Riecht sie nach Honig?', 'Stell vier Dinge in eine Reihe, so wie Kerzen auf dem Kranz.'],
    'Eine Reihe roter und gelber Kerzen auf Holzscheiben, daneben ein Korb, ein Kind schaut ins Licht.');
  add('wk_he13c', 'fehler', 1, [
    ['Die Kerze brennt.', 'Kerze', 'Kirsche', 'Hose', 'grün'],
    ['Das Licht ist warm.', 'warm', 'Wurm', 'Hut', 'Bein'],
    ['Im Korb sind Kerzen.', 'Korb', 'Kopf', 'laut', 'Mond'],
    ['Die Kiste ist alt.', 'alt', 'Salz', 'Fuß', 'Ohr'],
    ['Wir zünden eine Kerze an.', 'Kerze', 'Gurke', 'Wolke', 'Hose']
  ]);
  add('wk_he13c', 'fehler', 2, [
    ['Die Kerzen liegen in einer alten Holzkiste.', 'liegen', 'fliegen', 'singen', 'bellen'],
    ['Die Flamme flackert leise im Luftzug.', 'Flamme', 'Pflaume', 'Wolke', 'Tasse'],
    ['Bienenwachs duftet ein wenig nach Honig.', 'Honig', 'König', 'Schnee', 'Fisch'],
    ['Das Kind stellt die Kerze vorsichtig auf den Teller.', 'Teller', 'Keller', 'Himmel', 'Regen'],
    ['Am Abend wird es früh dunkel.', 'dunkel', 'Dackel', 'laut', 'Tisch']
  ]);
  add('wk_he13c', 'fehler', 3, [
    ['Aus dem Docht steigt nach dem Auspusten ein feiner Rauch auf.', 'Rauch', 'Bauch', 'Ball', 'Stein'],
    ['Die Bäuerin bewahrt die Kerzenreste in einer Dose auf, um neue Kerzen zu gießen.', 'Dose', 'Rose', 'Wolke', 'Pfütze'],
    ['Wenn das Wachs warm wird, kann man es formen wie Knete.', 'Knete', 'Kröte', 'Wasser', 'Glas'],
    ['Im dunklen Zimmer wirft die Kerze lange Schatten an die Wand.', 'Schatten', 'Schachteln', 'Löcher', 'Nudeln'],
    ['Eine gelbe Kerze aus Bienenwachs leuchtet golden wie die Sonne.', 'Sonne', 'Sahne', 'Gurke', 'Socke']
  ]);
  add('wk_he13c', 'legen', 1, [['Korb', '🧺'], ['Stern', '⭐'], ['Band', '🎀'], ['Kiste', '📦'], ['Licht', '🕯️']]);
  add('wk_he13c', 'legen', 2, [['Kerze', '🕯️'], ['Flamme', '🔥'], ['Honig', '🍯'], ['Biene', '🐝'], ['Teller', '🍽️']]);
  add('wk_he13c', 'legen', 3, [['Ker|zen|licht', '🕯️', 'g'], ['Bie|nen|wachs', '🐝', 'p'], ['Ad|vents|kranz', '🌲', 't'], ['Tan|nen|zweig', '🌲', 'k'], ['Streich|holz', '🔥', 'd']]);

  ort('wk_he13d', ['Die Haustür', 'die Haustür', 'zur Haustür', 'der Haustür'], 5, '#8a4a3c', { genau: 4, echo: 2 },
    'An der Haustür hängt schon ein kleiner Kranz. Die Laterne leuchtet, und die Katze wartet auf der Schwelle. Bald ist der erste Advent. Hier lesen wir ganz genau und lesen kleine Texte selbst vor.',
    ['Geh zu eurer Haustür und schau sie dir genau an. Welche Farbe hat sie?', 'Klopf dreimal leise an eine Tür und hör auf den Klang.', 'Such draußen einen Zweig, der gut an eure Tür passen würde.', 'Schau am Abend, in welchen Fenstern schon ein Licht brennt.'],
    ['Bind aus einem kleinen Zweig und einem roten Band einen Türschmuck.', 'Mal ein Haus mit einer Tür und einem Kranz daran.', 'Öffne und schließ eine Tür ganz leise, ohne dass sie klappert.'],
    'Ein Haus mit rotem Dach, an der Tür ein grüner Kranz, davor eine Katze und eine leuchtende Laterne, daneben eine Tanne.');
  add('wk_he13d', 'genau', 1, [
    ['Die Katze sitzt an der Tür.', 'Die Tatze sitzt an der Tür.', 'Die Katze sitzt an der Uhr.'],
    ['Am Haus hängt ein Kranz.', 'Am Haus hängt ein ganz.', 'Am Haus hängt ein Tanz.'],
    ['Die Laterne ist hell.', 'Die Laterne ist Fell.', 'Die Laterne isst hell.'],
    ['Wir gehen ins Haus.', 'Wir gehen ins Maus.', 'Wir drehen ins Haus.'],
    ['Die Tanne ist grün.', 'Die Panne ist grün.', 'Die Tanne isst grün.']
  ]);
  add('wk_he13d', 'genau', 2, [
    ['Der Kranz hängt an einem roten Band.', 'Der Kranz hängt an einem roten Hand.', 'Der Kranz fängt an einem roten Band.'],
    ['Die Katze wartet auf der Schwelle.', 'Die Katze wartet auf der Schnelle.', 'Die Kasse wartet auf der Schwelle.'],
    ['Im Fenster brennt eine Kerze.', 'Im Fenster brennt eine Kerbe.', 'Im Fenster bremst eine Kerze.'],
    ['Die Tür knarrt beim Öffnen.', 'Die Tür knurrt beim Öffnen.', 'Die Tier knarrt beim Öffnen.'],
    ['Neben dem Haus steht eine Tanne.', 'Neben dem Haus steht eine Panne.', 'Neben dem Hals steht eine Tanne.']
  ]);
  add('wk_he13d', 'genau', 3, [
    ['Am ersten Advent leuchtet die erste Kerze.', 'Am ersten Advent leuchtet die erste Kerbe.', 'Am ersten Advent läutet die erste Kerze.'],
    ['Die Laterne vor der Haustür leuchtet die ganze Nacht.', 'Die Laterne vor der Hausmaus leuchtet die ganze Nacht.', 'Die Laterne vor der Haustür leuchtet die ganze Macht.'],
    ['Der Duft von Tannenzweigen zieht durch das ganze Haus.', 'Der Duft von Tannenzweigen zieht durch das ganze Hans.', 'Der Durst von Tannenzweigen zieht durch das ganze Haus.'],
    ['Die Katze schnurrt zufrieden auf der warmen Fußmatte.', 'Die Katze schnurrt zufrieden auf der warmen Fußmappe.', 'Die Tatze schnurrt zufrieden auf der warmen Fußmatte.'],
    ['Am Abend klopft der Wind leise an die Fensterscheibe.', 'Am Abend klopft der Wind leise an die Fensterschreibe.', 'Am Abend kocht der Wind leise an die Fensterscheibe.']
  ]);
  add('wk_he13d', 'echo', 1, [
    ['Der Kranz', 'Der Kranz ist grün. Er hängt an der Tür. Die Katze sitzt davor.'],
    ['Das Licht', 'Die Laterne ist an. Ihr Licht ist warm. Komm rein, es ist kalt.'],
    ['Die erste Kerze', 'Bald ist Advent. Eine Kerze brennt. Wir sind ganz still.'],
    ['Die Katze', 'Die Katze ist müde. Sie liegt auf der Matte. Sie schnurrt leise.']
  ]);
  add('wk_he13d', 'echo', 2, [
    ['Advent', 'Draußen wird es früh dunkel. Drinnen duftet es nach Tannengrün. Auf dem Tisch wartet der Kranz mit vier Kerzen.'],
    ['Die Haustür', 'An unserer Haustür hängt ein kleiner Kranz. Er hat ein rotes Band und zwei Zapfen. Jeder, der kommt, sieht ihn zuerst.'],
    ['Am Fenster', 'Am Fenster steht eine Kerze. Ihr Licht fällt hinaus in den Garten. Vielleicht sieht es der Igel im Laub.'],
    ['Warten', 'Bis Weihnachten ist es noch eine Weile hin. Doch jede Kerze am Kranz bringt uns ein Stück näher. Wir warten ganz in Ruhe.']
  ]);
  add('wk_he13d', 'echo', 3, [
    ['Das Licht wandert', 'Am ersten Sonntag brennt eine Kerze, am zweiten brennen zwei. So wird es Woche für Woche heller, obwohl die Nächte lang sind. Das Licht wandert langsam rund um den Kranz.'],
    ['Der Herbst sagt Lebewohl', 'Die Bäume sind kahl, die Zugvögel sind fort, und der Igel schläft. Der Herbst packt seine bunten Farben ein. Leise klopft der Winter an die Tür, und wir zünden ein Licht für ihn an.'],
    ['Abend im Advent', 'Die Laterne an der Tür leuchtet, und die Katze kommt herein. In der Stube duftet es nach Bienenwachs und Bratäpfeln. Wir sitzen zusammen und erzählen Geschichten, bis die Kerze klein geworden ist.'],
    ['Ein Vers zum Advent', 'Wir binden Zweige grün und rund, vier Kerzen stehen drauf. Und wenn die Nacht am längsten scheint, geht still ein Licht uns auf.']
  ]);

  kapitel('wk_he13k1', 0, 'Zweige für den Kranz', 'Der Wind ist kalt geworden, und die Bäume sind kahl. Am Waldrand wartet der Förster mit der Schubkarre. „Ein paar Zweige darf jeder mitnehmen“, sagt er und schneidet sie vorsichtig ab. {name} trägt einen Armvoll Tannengrün nach Hause, und die Hände riechen nach Harz und Wald. In der Stube hat die Bäuerin schon alles bereitgelegt: Draht, rote Bänder, Zapfen und Nüsse aus dem Vorrat. „Jetzt binden wir den Kranz“, sagt sie und lächelt.');
  kapitel('wk_he13k2', 4, 'Die erste Kerze', 'Zweig um Zweig wird der Kranz rund und dicht. {name} steckt die vier Kerzen hinein, und die Bäuerin hängt einen kleinen Kranz an die Haustür. Am Sonntagabend ist es ganz still im Haus. Die Katze rollt sich auf der Bank zusammen. Dann zündet die Bäuerin die erste Kerze an. Das Licht ist klein, aber es leuchtet bis in die Ecken. {name} denkt an die Wildgänse im Süden und an den Igel unter dem Laub. „Jetzt ist der Herbst vorbei“, flüstert {name}, „und der Winter darf kommen.“');
})(window.L = window.L || {});
