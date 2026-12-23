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
    ['Am Haus hängt ein Kranz.', 'Am Hals hängt ein Kranz.', 'Am Haus hängt ein Kran.'],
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
