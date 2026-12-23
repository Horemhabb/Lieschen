/* Lieschen – Wochenkreis Frühling, Woche 9: Maibaum und Walpurgis
 * Eigener Teil (tools/wochen_teile/wk_fr09.js), wird mit node tools/wochen_zusammen.mjs in app/js/wochen_fruehling.js gebaut.
 * Kurzformen und put()/ort()/kap() wie in fruehling_00_basis.js (dort erklärt); ids fest nach Ort, Form, Stufe, Platz.
 * Neue Aufgaben deshalb immer ANS ENDE einer Stufe hängen. Roter Faden: der Wurzelzwerg Moosbart und {name}.
 */
(function (L) {
  var C = L.content;
  C.wochen = C.wochen || {};
  // Die Inhalte laden vor den acht neuen Übungsformen: Listen anlegen
  C.wortleiter = C.wortleiter || []; C.weg = C.weg || []; C.dialog = C.dialog || []; C.fehler = C.fehler || [];
  C.wortsuche = C.wortsuche || []; C.minibuch = C.minibuch || []; C.raus = C.raus || []; C.wortfamilie = C.wortfamilie || [];

  /* ---------- Gerüst: Blatt, Ort, Aufgaben, Kapitel ---------- */
  var ORT = '';   // der Ort, für den gerade Aufgaben angelegt werden
  function blatt(nr, name, color, woche) {
    var id = 'wk_fr' + (nr < 10 ? '0' : '') + nr;
    C.sheets.push({ id: id, name: name, book: 'Frühling', season: 'fruehling', week: nr, color: color });
    C.wochen[id] = woche;
  }
  function ort(o) { C.places.push(o); ORT = o.id; }
  function put(typ, l1, l2, l3) {
    C[typ] = C[typ] || [];
    [l1, l2, l3].forEach(function (list, k) {
      list.forEach(function (x, i) {
        if (typeof x === 'string') x = { w: x };
        x.id = ORT + '_' + typ + ((k + 1) * 100 + i + 1); x.lvl = k + 1; x.place = ORT;
        C[typ].push(x);
      });
    });
  }
  function kap(blattid, n, title, text) {
    C.story.push({ id: blattid + 'k' + n, sheet: blattid, title: title, need: n === 1 ? 0 : 4, text: text });
  }

  /* ---------- Kurzformen ---------- */
  function rest(args, from) { return Array.prototype.slice.call(args, from); }
  function slug(s) { return s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]+/g, ''); }
  // '🐝 Biene' → { e, t };  '🐝 Biene, 🐞 Käfer' → Liste
  function paar(s) { s = s.trim(); var i = s.indexOf(' '); return { e: s.slice(0, i), t: s.slice(i + 1) }; }
  function figs(s) { return s.split(', ').map(paar); }
  function dinge(s) { return s.split(', ').map(function (x) { var p = paar(x); return { id: slug(p.t), e: p.e, label: p.t }; }); }
  // 'Hahn Zahn *Ei Bahn' → Wörter und die Stelle des Sternchen-Worts
  function stern(s) {
    var odd = [], ws = s.split(' ').map(function (w, i) { if (w.charAt(0) === '*') { odd.push(i); return w.slice(1); } return w; });
    return { ws: ws, odd: odd };
  }
  // Dorf-Formen
  function rm(s, rime) { var x = stern(s); return { words: x.ws, odd: x.odd[0], rime: rime }; }            // * = reimt nicht
  function an(w, e) {                                                                                        // 'Birke', '🌳' oder 'Ein [Pilz] wächst.'
    var m = /\[([^\]]+)\]/.exec(w), o;
    if (m) return { s: w.replace(m[0], '_' + m[1].slice(1)), w: m[1] };
    o = { w: w }; if (e) o.e = e; return o;
  }
  function gn(ok, no1, no2) { return { ok: ok, no: [no1, no2] }; }
  function ja(s, why) { var o = { s: s, r: true }; if (why) o.why = why; return o; }
  function no(s, why) { return { s: s, r: false, why: why }; }
  // Tal-Formen
  function si(w, e, decoy) { var o = { w: w }; if (e) o.e = e; if (decoy) o.decoy = decoy; return o; }
  function bl(w, no1, no2) { return { w: w, no: [no1, no2] }; }
  function ko(w, e, decoy) {                                                                                 // 'Wei|den+korb'
    var o = { parts: w.split('+').map(function (p) { return p.replace(/\|/g, ''); }), w: w.replace(/\+/g, '|') };
    if (e) o.e = e; if (decoy) o.decoy = decoy; return o;
  }
  function lu(s, ok, no1, no2) { return { s: s, ok: ok, no: [no1, no2] }; }
  function pz(s) { var ch = s.split(' | '); return { s: ch.join(' '), chunks: ch }; }                         // 'Die Kröte | wandert | los.'
  function tr(steps, check, r) { return { steps: steps, check: { s: check, r: r } }; }
  function tu(s, things, was, wohin, targets) {                                                              // tippen oder ziehen
    var o = { s: s, things: dinge(things) };
    if (wohin) { o.targets = dinge(targets); o.ans = { drag: slug(was), to: slug(wohin) }; } else o.ans = { tap: slug(was) };
    return o;
  }
  function wr(s, wer, ok) { return { s: s, opts: figs(wer), ok: ok }; }
  function wf(text, q) { return { text: text, q: q, a: rest(arguments, 2) }; }
  function fo() { return { steps: rest(arguments, 0) }; }
  function ec(title, text) { return { title: title, text: text }; }
  function sp(form, say) { return { form: form, say: say }; }
  // Jahreskreis-Formen
  function bi(s, opts, ok) { return { s: s, opts: opts.split(' '), ok: ok }; }
  function ra(lines, wer, ok) { return { lines: lines, opts: figs(wer), ok: ok }; }
  function ve(lines, ok, no1, no2) { return { lines: lines, ok: ok, no: [no1, no2] }; }
  function so(cats, words) {                                                                                 // 'Lerche, Hase | Krokus, Klee'
    var ws = [];
    words.split(' | ').forEach(function (g, c) { g.split(', ').forEach(function (w) { ws.push({ w: w, c: c }); }); });
    return { cats: figs(cats).map(function (p) { return { t: p.t, e: p.e }; }), words: ws };
  }
  function pa(kind, pairs) { return { kind: kind, pairs: pairs.split(', ').map(function (p) { return p.split('-'); }) }; }
  function fr(q, opts, ok) { return { q: q, opts: opts.split(' | '), ok: ok }; }
  function br(from, text) { return { from: from, text: text, qs: rest(arguments, 2) }; }
  function sl(s) { return { s: s }; }
  function ma() {                                                                                            // Satz, Ding, Farbe (auch mehrmals)
    var a = arguments, steps = [], i;
    for (i = 0; i + 2 < a.length; i += 3) steps.push({ s: a[i], obj: a[i + 1], color: a[i + 2] });
    return { steps: steps };
  }
  function le(w, e, decoy) { var o = { w: w }; if (e) o.e = e; if (decoy) o.decoy = decoy; return o; }
  function rz(title, text, things, n) {                                                                      // die ersten n Dinge gehören hinein
    var th = dinge(things);
    return { title: title, text: text, things: th, need: th.slice(0, n).map(function (t) { return t.id; }) };
  }
  function pp(s, obj, ref, ok, andere) { return { s: s, obj: paar(obj), ref: paar(ref), ok: ok, opts: [ok].concat(andere.split(' ')) }; }
  function wb(w, falsch, e) {
    var opts = falsch.split(' '), o;
    opts.splice(w.length % (opts.length + 1), 0, w);
    o = { w: w, opts: opts }; if (e) o.e = e; return o;
  }
  // die acht neuen Formen
  function wl() {                                                                                            // 'Rose 🌹', 'Hose 👖', …
    var a = rest(arguments, 0).map(function (s) { var i = s.indexOf(' '); return { w: s.slice(0, i), e: s.slice(i + 1) }; });
    return { start: a[0], steps: a.slice(1) };
  }
  function wg(text, marks, order) {
    return { text: text, marks: dinge(marks), order: order.split(', ').map(slug) };
  }
  function dg(wer) {                                                                                         // Figuren, dann: Nummer, Satz, Nummer, Satz …
    var a = rest(arguments, 1), lines = [], i;
    for (i = 0; i + 1 < a.length; i += 2) lines.push({ s: a[i + 1], f: a[i] });
    return { figs: figs(wer), lines: lines };
  }
  function fe(s, ok, quatsch) { var o = { s: s, swap: [ok, quatsch] }, n = rest(arguments, 3); if (n.length) o.no = n; return o; }
  function su(words, e, size) { var o = { words: words.split(' ') }; if (e) o.e = e.split(' '); if (size) o.size = size; return o; }
  function mb(title, e, pages, q, opts, ok) {
    var o = { title: title, pages: pages, q: { q: q, opts: opts.split(' | '), ok: ok } }; if (e) o.e = e; return o;
  }
  function rs(s, why) { var x = stern(s); return { words: x.ws, odd: x.odd[0], why: why }; }               // * = passt nicht
  function wm(stamm, s, e) {                                                                                 // * = gehört nicht zur Familie
    var x = stern(s), ok = [], o;
    x.ws.forEach(function (w, i) { if (x.odd.indexOf(i) < 0) ok.push(i); });
    o = { stamm: stamm, words: x.ws, ok: ok }; if (e) o.e = e; return o;
  }

  /* ======================================================================
     Woche 9 (26. April – 2. Mai) – Maibaum und Walpurgis
     Walpurgisnacht (30. April) und der erste Mai fallen immer in diese Woche.
     ====================================================================== */
  blatt(9, 'Der Maibaum', '#9c7f8f', {
    thema: 'Maibaum und Walpurgis',
    gruss: 'In der letzten Aprilnacht brennt das Walpurgisfeuer, und am ersten Mai tanzen alle um den Maibaum. Die Bänder sind schon bereit.',
    vorschau: 'Bald brennt das Walpurgisfeuer, und am ersten Mai tanzen alle um den Maibaum.',
    spruch: ['Der Mai ist da, der Mai ist hier,', 'mit bunten Bändern, Kranz und Zier.', 'Wir tanzen rund im Sonnenschein,', 'der Winter soll vergessen sein.'],
    fund: { e: '🎀', t: 'Maibaumband' },
    szene: 'Ein Frühlingsabend im Dorf, der Himmel wird rosa, oben stehen Mondsichel und Sterne. Vorn ragt der Maibaum mit grünem Kranz und langen bunten Bändern auf, drei Kinder stehen davor, daneben ein Haus mit rotem Dach und eine leuchtende Laterne. In der Mitte ein Tanzplatz mit Musikant und Trommel unter bunten Wimpeln. Rechts brennt das Walpurgisfeuer neben einem Holzstapel, dabei die Kräuterfrau mit spitzem Hut, eine Katze und eine Eule. Hinten steht die Maienbirke mit Wimpeln und einem Kranz.'
  });

  ort({ id: 'wk_fr09a', sheet: 'wk_fr09', name: 'Der Maibaum', acc: 'den Maibaum', to: 'zum Maibaum', dat: 'dem Maibaum',
    unlock: 0, color: '#8f9f6b', mix: { puzzle: 4, minibuch: 2 },
    intro: 'Auf dem Dorfplatz steht der Maibaum, so hoch wie drei Häuser. Oben hängt ein grüner Kranz, und lange bunte Bänder wehen herab. Leg die Wortkarten zu Sätzen und lies die kleinen Bücher vom Mai.',
    outdoor: [
      'Such im Dorf oder in der Stadt einen Maibaum. Wie viele Bänder oder Schilder hängen daran?',
      'Stell dich ganz gerade hin wie ein Maibaum und streck die Arme hoch. Kannst du so stehen, bis du bis zehn gezählt hast?',
      'Lauf mit einem Band oder Tuch in der Hand im Kreis und lass es hinter dir flattern.',
      'Such draußen etwas, das im Mai neu gewachsen ist.'
    ],
    hands: [
      'Steck einen Stock in einen Blumentopf, bind oben bunte Wollfäden fest und mach dir einen kleinen Maibaum.',
      'Flecht aus drei bunten Bändern einen Zopf.',
      'Bind aus Gras und kleinen Blumen einen Kranz für deinen Jahreszeitentisch.'
    ],
    bild: 'Ein hoher Maibaum mit grünem Kranz und bunten Bändern, davor drei Kinder, daneben ein Haus mit rotem Dach und eine leuchtende Laterne am Abend.' });
  put('puzzle', [
    pz('Der Maibaum | ist | hoch.'),
    pz('Oben | hängt | ein Kranz.'),
    pz('Die Kinder | tanzen | im Kreis.'),
    pz('Die Bänder | sind | bunt.'),
    pz('Wir | singen | ein Lied.')
  ], [
    pz('Die Männer | stellen | den Maibaum | auf.'),
    pz('Am Kranz | flattern | bunte | Bänder.'),
    pz('Die Kinder | flechten | einen Kranz | aus Birkenzweigen.'),
    pz('Alle Leute | tanzen | um den Maibaum | herum.'),
    pz('Jedes Kind | hält | ein langes Band.')
  ], [
    pz('Am ersten Mai | stellen die Leute | einen Maibaum | auf.'),
    pz('Die bunten Bänder | wickeln sich | Runde um Runde | um den Stamm.'),
    pz('Der Kranz | aus Birkengrün | hängt | ganz oben | am Baum.'),
    pz('Der Musikant | schlägt | auf seine Trommel, | und alle | tanzen los.'),
    pz('Am Abend | leuchtet | eine Laterne | vor dem Haus.')
  ]);
  put('minibuch', [
    mb('Der Maibaum', '🌳', ['Der Baum ist hoch.', 'Oben ist ein Kranz.', 'Bunte Bänder hängen am Kranz.'], 'Was ist oben?', 'ein Kranz | ein Nest | ein Hut', 0),
    mb('Der Tanz', '🎶', ['Die Kinder tanzen.', 'Sie gehen im Kreis.', 'Jedes hat ein Band.'], 'Was hat jedes Kind?', 'einen Ball | ein Band | ein Buch', 1),
    mb('Das Haus', '🏠', ['Am Platz ist ein Haus.', 'Das Dach ist rot.', 'Im Fenster ist Licht.'], 'Wie ist das Dach?', 'rot | blau | grün', 0),
    mb('Die Laterne', '🏮', ['Es wird Abend.', 'Die Laterne ist an.', 'Sie macht es hell.'], 'Was ist an?', 'der Ofen | die Laterne | das Radio', 1),
    mb('Der Mai', '🌸', ['Jetzt ist Mai.', 'Alles blüht.', 'Wir sind froh.'], 'Welcher Monat ist jetzt?', 'März | Juni | Mai', 2)
  ], [
    mb('Der Kranz', '🌿', ['{name} hilft beim Kranzbinden.', 'Der Kranz ist aus Birkenzweigen.', 'Dazwischen stecken Blumen.', 'Zuletzt kommen lange Bänder daran.'], 'Woraus ist der Kranz?', 'aus Stroh | aus Birkenzweigen | aus Papier', 1),
    mb('Hoch hinauf', '🌳', ['Viele Leute helfen mit.', 'Sie ziehen an langen Seilen.', 'Langsam richtet sich der Baum auf.', 'Alle klatschen und jubeln.'], 'Woran ziehen die Leute?', 'an Seilen | an Bändern | an Ästen', 0),
    mb('Die Trommel', '🥁', ['Ein Mann mit Hut schlägt die Trommel.', 'Bum, bum, bum, klingt es über den Platz.', 'Die Kinder klatschen im Takt.'], 'Was schlägt der Mann?', 'die Glocke | die Trommel | den Teppich', 1),
    mb('Der Maikäfer', '🌳', ['Am Abend brummt es im Baum.', 'Ein brauner Käfer fliegt herum.', 'Das ist ein Maikäfer.', 'Man sieht ihn im Frühling.'], 'Welche Farbe hat der Käfer?', 'rot | blau | braun', 2),
    mb('Die Bänder', '🎀', ['Jedes Band hat eine andere Farbe.', 'Es gibt ein rotes, ein gelbes und ein blaues.', '{name} sucht sich das grüne Band aus.', 'Es passt gut zum Frühling.'], 'Welches Band nimmt {name}?', 'das rote | das blaue | das grüne', 2)
  ], [
    mb('Wie der Maibaum ins Dorf kam', '🌳', ['Ein paar Tage vor dem ersten Mai gehen die Leute in den Wald. Dort suchen sie eine hohe, gerade Birke aus.', 'Mit Pferden ziehen sie den Baum ins Dorf. Die Kinder laufen nebenher und singen.', 'Auf dem Dorfplatz schmücken sie ihn mit einem Kranz und bunten Bändern. Am ersten Mai steht er hoch und stolz da.'], 'Womit ziehen die Leute den Baum ins Dorf?', 'mit einem Traktor | mit Pferden | mit einem Seil', 1),
    mb('Der Bändertanz', '🎀', ['Unter dem Maibaum hängen viele lange Bänder. Jedes Kind nimmt sich eines.', 'Die einen gehen rechts herum, die anderen links herum. Sie weichen einander aus, mal innen, mal außen.', 'So flechten sie die Bänder um den Stamm. Am Ende trägt der Baum ein buntes Kleid.'], 'Was trägt der Baum am Ende?', 'ein buntes Kleid | einen Hut | eine Krone', 0),
    mb('Die Maibaumwache', '🌙', ['In der Nacht vor dem ersten Mai bleiben einige Leute beim Maibaum wach.', 'Sie passen auf, dass niemand aus dem Nachbardorf den Baum stibitzt. Das ist ein alter, fröhlicher Brauch.', 'Sie sitzen bei einer Laterne und erzählen Geschichten, bis die Sonne aufgeht.'], 'Wann bleiben die Leute wach?', 'am Mittag | in der Nacht vor dem ersten Mai | im Winter', 1),
    mb('Die Maiglöckchen', '🌿', ['Im Schatten unter den Buchen blühen jetzt die Maiglöckchen.', 'Ihre kleinen weißen Glocken duften süß. Man darf sie anschauen und riechen, aber nicht essen, denn sie sind giftig.', '{name} kniet sich neben Moosbart, und zusammen schnuppern sie an den Blüten.'], 'Warum darf man Maiglöckchen nicht essen?', 'Sie sind zu klein. | Sie sind giftig. | Sie sind zu hart.', 1),
    mb('Der erste Mai', '☀️', ['Am Morgen des ersten Mai weckt die Sonne das ganze Dorf. Die Vögel singen schon lange.', 'Alle ziehen ihre schönsten Kleider an und gehen zum Dorfplatz. Dort steht der Maibaum mit seinem Kranz.', 'Es gibt Musik, Kuchen und Tanz, bis die Sonne untergeht.'], 'Wohin gehen alle am Morgen?', 'zum Dorfplatz | zum Bahnhof | in den Wald', 0)
  ]);

  ort({ id: 'wk_fr09b', sheet: 'wk_fr09', name: 'Der Tanzplatz', acc: 'den Tanzplatz', to: 'zum Tanzplatz', dat: 'dem Tanzplatz',
    unlock: 1, color: '#b0806a', mix: { tu: 3, reim: 4 },
    intro: 'Unter den bunten Wimpeln ist der Tanzplatz. Der Musikant mit dem großen Hut schlägt die Trommel, und die Kinder drehen sich im Takt. Lies die Aufträge und tu, was dort steht. Und hör, welches Wort nicht mitreimt.',
    outdoor: [
      'Klatsch einen Takt in die Hände und lauf dazu im Kreis: zwei Schritte, ein Hüpfer, zwei Schritte, ein Hüpfer.',
      'Trommel mit zwei Stöcken auf einen Baumstamm, einen Eimer und einen Stein. Wie klingen sie?',
      'Fass mit anderen die Hände und tanzt zusammen einen Kreis. Wer kennt ein Mailied?',
      'Spann mit einem Erwachsenen eine Schnur zwischen zwei Bäume und häng bunte Tücher daran.'
    ],
    hands: [
      'Schneid aus buntem Papier kleine Dreiecke und kleb sie an eine Schnur. So entsteht eine Wimpelkette.',
      'Bau aus einer Dose mit Deckel eine Trommel und spiel einen ruhigen Takt.',
      'Mal Kinder, die sich an den Händen fassen und im Kreis tanzen.'
    ],
    bild: 'Ein Tanzplatz unter bunten Wimpeln, ein Musikant mit großem Hut und einer Trommel, daneben Kinder und ein Haus mit rotem Dach.' });
  put('tu', [
    tu('Tipp die Trommel an.', '🥁 Trommel, 🎀 Band, 🌸 Blume', 'Trommel'),
    tu('Tipp das Band an.', '🏮 Laterne, 🎀 Band, 🥁 Trommel', 'Band'),
    tu('Leg die Blume in den Korb.', '🌸 Blume, 🥁 Trommel', 'Blume', 'Korb', '🧺 Korb, 🏠 Haus'),
    tu('Leg das Band an den Baum.', '🎀 Band, 👒 Hut', 'Band', 'Baum', '🌳 Baum, 🧺 Korb'),
    tu('Tipp den Hut an.', '🎀 Band, 🥁 Trommel, 👒 Hut', 'Hut')
  ], [
    tu('Gib dem Musikanten die Trommel.', '🥁 Trommel, 🏮 Laterne, 🌸 Blume', 'Trommel', 'Musikant', '👨 Musikant, 🧒 Kind'),
    tu('Häng die Laterne an das Haus.', '🎀 Band, 🏮 Laterne, 🥁 Trommel', 'Laterne', 'Haus', '🏠 Haus, 🌳 Baum, 🧺 Korb'),
    tu('Das Kind möchte tanzen. Gib ihm ein Band.', '🍞 Brot, 👒 Hut, 🎀 Band', 'Band', 'Kind', '🧒 Kind, 🐈 Katze'),
    tu('Leg den Kuchen auf die Bank.', '🍰 Kuchen, 🥁 Trommel, 🎀 Band', 'Kuchen', 'Bank', '🪑 Bank, 🧺 Korb'),
    tu('Tipp das Ding an, mit dem man Musik macht.', '🍰 Kuchen, 🏮 Laterne, 🥁 Trommel, 🌸 Blume', 'Trommel')
  ], [
    tu('Es wird dunkel auf dem Tanzplatz. Bring die Laterne zu den Kindern, damit sie weitertanzen können.', '🏮 Laterne, 🥁 Trommel, 🎀 Band, 🍰 Kuchen', 'Laterne', 'Kinder', '👧 Kinder, 👨 Musikant, 🏠 Haus'),
    tu('Der Musikant hat Durst vom Spielen. Bring ihm nicht den Kuchen, sondern den Saft.', '🍰 Kuchen, 🧃 Saft, 🎀 Band', 'Saft', 'Musikant', '👨 Musikant, 🧒 Kind, 🐈 Katze'),
    tu('Für den Kranz fehlt noch etwas Grünes. Leg die Birkenzweige in den Korb, die Blumen sind schon drin.', '🌸 Blumen, 🌿 Birkenzweige, 🥁 Trommel', 'Birkenzweige', 'Korb', '🧺 Korb, 🏠 Haus'),
    tu('Die Katze hat sich ein Band geschnappt. Tipp das Tier an, das mit dem Band spielt.', '🐕 Hund, 🦉 Eule, 🐈 Katze', 'Katze'),
    tu('Nach dem Tanz wird aufgeräumt. Die Trommel kommt ins Haus, aber die Bänder bleiben am Maibaum.', '🎀 Bänder, 🥁 Trommel, 🏮 Laterne', 'Trommel', 'Haus', '🌳 Maibaum, 🏠 Haus')
  ]);
  put('reim', [
    rm('Mai Ei Brei *Baum', 'ei'),
    rm('Band Hand *Hund Sand', 'and'),
    rm('Kranz Tanz Glanz *Kreis', 'anz'),
    rm('Hut gut Mut *Haus', 'ut'),
    rm('*Rad Baum Traum Saum', 'aum')
  ], [
    rm('singen springen klingen *sagen', 'ingen'),
    rm('Bänder Länder Ränder *Bäume', 'änder'),
    rm('Reigen Geigen schweigen *Regen', 'eigen'),
    rm('tanzen *tauchen Ranzen pflanzen', 'anzen'),
    rm('Leute heute Beute *Laute', 'eute')
  ], [
    rm('Walpurgisnacht *Walpurgisfeuer Mitternacht entfacht', 'acht'),
    rm('Feuer Abenteuer ungeheuer *Funken', 'euer'),
    rm('Maibaumtanz Blütenkranz Sonnenglanz *Maibaumfest', 'anz'),
    rm('Trommelschlag Frühlingstag Feiertag *Trommelfell', 'ag'),
    rm('flackern *flattern gackern ackern', 'ackern')
  ]);

  ort({ id: 'wk_fr09c', sheet: 'wk_fr09', name: 'Das Walpurgisfeuer', acc: 'das Walpurgisfeuer', to: 'zum Walpurgisfeuer', dat: 'dem Walpurgisfeuer',
    unlock: 3, color: '#b8693f', mix: { raetsel: 3, legen: 3 },
    intro: 'In der letzten Nacht im April brennt am Hügel ein Feuer. Damit sagt man dem Winter Lebewohl. Die Kräuterfrau mit dem spitzen Hut wacht dabei, die Katze wärmt sich, und die Eule schaut vom Holzstapel zu. Löse die Rätsel am Feuer und leg die Wörter aus Buchstaben.',
    outdoor: [
      'Sammle mit einem Erwachsenen trockene Zweige und schichte sie zu einem kleinen Stapel. Wie riecht trockenes Holz?',
      'Schau am Abend in den Himmel, wenn es dunkel wird. Welcher Stern leuchtet zuerst?',
      'Setz dich an ein Lagerfeuer oder an eine Kerze und schau still in die Flamme. Welche Farben siehst du?',
      'Horch in der Dämmerung: Ruft irgendwo eine Eule?'
    ],
    hands: [
      'Mal mit Wachsfarben ein Feuer: unten Rot, in der Mitte Orange, oben Gelb.',
      'Bind aus einem Stock und Reisig einen kleinen Besen.',
      'Knete aus Bienenwachs eine Eule, die auf einem Ast sitzt.'
    ],
    bild: 'Ein Feuer brennt hell neben einem Stapel Holzscheite und runden Steinen, dabei eine Kräuterfrau mit spitzem dunklem Hut, eine Katze und eine Eule im Abendlicht.' });
  put('raetsel', [
    ra(['Ich bin heiß.', 'Ich bin hell.', 'Ich knistere.'], '🔥 Feuer, 🧊 Eis, 🌧️ Regen', 0),
    ra(['Ich habe große Augen.', 'Ich fliege nachts.', 'Ich rufe: Schuhu!'], '🐈 Katze, 🦉 Eule, 🐟 Fisch', 1),
    ra(['Ich habe weiches Fell.', 'Ich sage miau.', 'Ich sitze am Feuer.'], '🐕 Hund, 🦉 Eule, 🐈 Katze', 2),
    ra(['Ich stehe am Himmel.', 'Ich bin krumm.', 'Ich leuchte in der Nacht.'], '☀️ Sonne, 🌙 Mond, 🌈 Regenbogen', 1),
    ra(['Ich bin aus Holz.', 'Ich liege im Stapel.', 'Bald brenne ich.'], '🌳 Holz, 🧱 Ziegel, 🧊 Eis', 0)
  ], [
    ra(['Ich fege die Stube sauber.', 'Ich habe einen langen Stiel.', 'Im Märchen fliegt man auf mir.'], '🧹 Besen, 🥄 Löffel, 🔨 Hammer', 0),
    ra(['Ich springe aus dem Feuer.', 'Ich glühe kurz und rot.', 'Dann bin ich schon verloschen.'], '💧 Tropfen, ✨ Funke, ❄️ Flocke', 1),
    ra(['Ich sammle Kräuter auf der Wiese.', 'Ich trage einen spitzen Hut.', 'Am Feuer erzähle ich Geschichten.'], '👩‍🍳 Bäckerin, 🧙 Kräuterfrau, 👨‍🌾 Bauer', 1),
    ra(['Ich steige vom Feuer in den Himmel.', 'Ich bin grau und leicht.', 'Man kann mich riechen.'], '💨 Rauch, ☁️ Wolke, 🌫️ Nebel', 0),
    ra(['Ich habe Flügel aus Haut.', 'Ich schlafe kopfüber.', 'Abends flattere ich ums Feuer.'], '🦉 Eule, 🐦 Amsel, 🦇 Fledermaus', 2)
  ], [
    ra(['Ich wohne in der Scheune und jage nachts Mäuse.', 'Mein Gesicht ist hell und rund wie ein Herz.', 'Am Walpurgisfeuer sitze ich still auf dem Holzstapel.'], '🦉 Schleiereule, 🐈 Katze, 🦇 Fledermaus', 0),
    ra(['Man schichtet mich aus trockenen Ästen und altem Reisig auf.', 'Wenn es dunkel wird, zündet man mich an.', 'Mit mir sagt man dem Winter Lebewohl.'], '🕯️ Kerze, 🏮 Laterne, 🔥 Walpurgisfeuer', 2),
    ra(['Ich bin ein Kraut mit lila Blüten und rieche würzig.', 'Man legt mich in Säckchen in den Schrank.', 'Mein Duft hält die Motten fern.'], '🌻 Sonnenblume, 🌿 Lavendel, 🍀 Klee', 1),
    ra(['Ich liege nach dem Feuer warm und grau am Boden.', 'Früher hat man mich auf die Felder gestreut.', 'Ich bin, was vom Holz übrig bleibt.'], '⚫ Asche, 🌾 Stroh, 🌍 Erde', 0),
    ra(['Ich bin die Nacht, in der angeblich die Hexen tanzen.', 'Doch eigentlich freuen sich die Menschen, dass der Mai kommt.', 'Ich komme jedes Jahr am letzten Tag im April.'], '🎆 Silvesternacht, 🌙 Walpurgisnacht, ⭐ Sternschnuppennacht', 1)
  ]);
  put('legen', [
    le('Mond', '🌙'), le('Holz', '🌳'), le('Eu|le', '🦉'), le('Hut', '👒'), le('Ast', '🌿')
  ], [
    le('Feu|er', '🔥'), le('Fun|ke', '✨'), le('Be|sen', '🧹'), le('Kat|ze', '🐈'), le('Stern', '⭐')
  ], [
    le('Holz|sta|pel', '🌳', 'b'), le('Fle|der|maus', '🦇', 'w'), le('Kräu|ter|frau', '🧙', 'e'), le('Mit|ter|nacht', '🌙', 'd'), le('Fun|ken|flug', '✨', 'p')
  ]);

  ort({ id: 'wk_fr09d', sheet: 'wk_fr09', name: 'Die Maienbirke', acc: 'die Maienbirke', to: 'zur Maienbirke', dat: 'der Maienbirke',
    unlock: 5, color: '#9fae72', mix: { bild: 4, wortsuche: 3 },
    intro: 'Am Rand des Dorfs steht eine junge Birke mit zartem grünem Laub. Zum Mai hat man sie mit Wimpeln geschmückt, und im Gras liegt ein Kranz bereit. Such das Bild, das zum Satz passt, und find die Wörter im Gitter.',
    outdoor: [
      'Such eine Birke. Schau dir ihre weiße Rinde mit den dunklen Flecken an.',
      'Streich über junge Birkenblätter. Fühlen sie sich weich oder klebrig an?',
      'Steh unter einem Baum, wenn der Wind weht. Wie klingt das Rauschen in den Blättern?',
      'Bring jemandem, den du gern hast, einen kleinen Maistrauß aus Gräsern und Blumen.'
    ],
    hands: [
      'Mal eine Birke: Lass einen weißen Streifen frei und tupf mit Schwarz kleine Striche darauf. Oben kommt zartes Grün dazu.',
      'Flecht aus Gras und ein paar Blüten einen kleinen Kranz und häng ihn an die Tür.',
      'Fädle bunte Papierstücke auf einen Faden und häng die Kette an einen Zweig.'
    ],
    bild: 'Eine junge Birke mit hellgrünem Laub, eine Leine mit bunten Wimpeln daran, ein grüner Kranz mit roten Beeren an einem Stab im Gras, dahinter Abendhimmel.' });
  put('bild', [
    bi('Das Kind tanzt.', '🧒🎶 🧒😴 🧒🍞', 0),
    bi('Der Baum ist grün.', '🍂 🌳 🌲❄️', 1),
    bi('Am Baum hängt ein Band.', '🌳🍎 🏠🎀 🌳🎀', 2),
    bi('Es ist Abend.', '🌙⭐ ☀️🌼 🌧️☂️', 0),
    bi('Die Katze schläft.', '🐈🎶 🐈💤 🐕💤', 1)
  ], [
    bi('Vor dem Haus steht eine junge Birke.', '🏠🌲 🏰🌳 🏠🌳', 2),
    bi('An der Birke flattern bunte Bänder.', '🌳🎀 🌳🍂 🌲❄️', 0),
    bi('Die Kinder tanzen zur Musik.', '👧🧒📚 👧🧒🎶 🐑🐑🎶', 1),
    bi('Der Mond scheint über der Birke.', '☀️🌳 🌙🌊 🌙🌳', 2),
    bi('Ein Vogel singt im Birkenbaum.', '🐦🎶🌳 🐦💤🌳 🐟🎶🌊', 0)
  ], [
    bi('Am Abend vor dem ersten Mai stellen die Leute eine Birke vor das Haus. Sie schmücken sie mit Bändern.', '🏠🎄⭐ 🏠🌳🎀 🏠🌲❄️', 1),
    bi('Es ist schon dunkel. Nur die Laterne leuchtet noch vor dem Haus.', '🌙🏮🏠 ☀️🏮🏠 🌙🏠', 0),
    bi('Das Kind trägt Blumen im Haar. Es lacht.', '🧒🎩😢 🧒🌸😢 🧒🌸😊', 2),
    bi('Die Katze ist nicht beim Tanz. Sie schläft lieber im warmen Haus.', '🐈🎶 🏠🐈💤 🐈🌳', 1),
    bi('Ein Wind kommt auf. Die bunten Wimpel an der Leine flattern.', '🌬️🚩 🌧️🚩 🌬️🍂', 0)
  ]);
  put('wortsuche', [
    su('MAI BAND', '🌸 🎀'),
    su('BAUM MOND', '🌳 🌙'),
    su('LIED HUT', '🎶 👒'),
    su('BIRKE AST', '🌳 🌿'),
    su('KRANZ TANZ')
  ], [
    su('BIRKE BAND KRANZ', '🌳 🎀 🌿'),
    su('WIMPEL LIED MAI', '🚩 🎶 🌸', 6),
    su('GRÜN LAUB ZWEIG', '🌿 🍃 🌱'),
    su('MOND STERN NACHT', '🌙 ⭐ 🌌'),
    su('FEST MUSIK KUCHEN', '🎉 🎶 🍰', 6)
  ], [
    su('BIRKE ZWEIG KRANZ BAND', '', 6),
    su('WIMPEL LEINE WIND BUNT', '', 6),
    su('ABEND MOND STERN NACHT', '', 6),
    su('REIGEN TANZ LIED FEST', '', 6),
    su('BLATT RINDE STAMM ZWEIG', '', 6)
  ]);

  kap('wk_fr09', 1, 'Das Feuer in der letzten Aprilnacht',
    'Am letzten Abend im April brennt am Hügel ein großes Feuer. Die Kräuterfrau mit dem spitzen Hut wirft ein Bündel trockener Kräuter hinein. Funken fliegen hoch in den dunklen Himmel. Auf dem Holzstapel sitzt die Eule, und die Katze wärmt sich an den Steinen. Moosbart hält seine Hände in die Wärme. „Heute Nacht sagen wir dem Winter Lebewohl“, flüstert er {name} zu. „Morgen früh ist Mai.“ Über dem Wald steht der Mond wie eine silberne Sichel.');
  kap('wk_fr09', 2, 'Bänder um den Maibaum',
    'Am Morgen ist der ganze Dorfplatz voller Leute. In der Mitte steht der Maibaum, und oben hängt der grüne Kranz. Der Musikant schlägt die Trommel, und die Kinder greifen nach den bunten Bändern. {name} nimmt das grüne Band, Moosbart das gelbe. Sie gehen im Kreis, mal innen, mal außen, und die Bänder flechten sich um den Stamm. Auf einmal hat sich Moosbart ganz in sein Band gewickelt. Er sieht aus wie ein kleines gelbes Paket. Da muss er selbst so lachen, dass alle mitlachen.');
})(window.L = window.L || {});
