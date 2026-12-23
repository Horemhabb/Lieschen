/* Lieschen – Wochenkreis Frühling, Woche 13 (tools/wochen_teile/wk_fr13.js, wird von tools/wochen_zusammen.mjs
 * an app/js/wochen_fruehling.js angehängt). Eigene IIFE mit denselben kleinen Baufunktionen wie
 * fruehling_00_basis.js. Roter Faden: der Wurzelzwerg Moosbart begleitet {name} durch den Frühling.
 * Ids fest nach Ort, Form, Stufe und Platz (put): neue Aufgaben nur ANS ENDE einer Stufe hängen.
 * Alle Texte sind eigene Inhalte. Emoji nur bis Unicode 12 (iOS 13). Silbengrenzen mit „|“.
 */
(function (L) {
  'use strict';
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
     Woche 13 (24.–31. Mai) – Schafschur und Wolle waschen
     Die letzte Frühlingswoche: Die Schafe geben ihr Winterfell her, die Wolle wird gewaschen und
     getrocknet. Moosbart bekommt eine neue Mütze und verabschiedet sich in den Sommer.
     ====================================================================== */
  blatt(13, 'Die Schafschur', '#c4b9a0', {
    thema: 'Schafschur und Wolle waschen',
    gruss: 'Der Schäfer schert die Schafe, und ihr dickes Winterfell wird zu Wolle. Am Bach wird sie gewaschen und dann zum Trocknen aufgehängt.',
    vorschau: 'Bald bekommen die Schafe ihr leichtes Sommerkleid. Ihre dicke Wolle wird geschoren und gewaschen.',
    spruch: ['Das Schaf gibt seine Wolle her,', 'im Sommer braucht es sie nicht mehr.', 'Wir waschen sie im Bach ganz rein', 'und spinnen sie im Winter fein.'],
    fund: { e: '🧶', t: 'Wollflocke' },
    szene: 'Später Frühling an der Schafweide in hellem Licht. Vorn der Schurplatz mit dem Schäfer im Strohhut, einem Schaf auf einer hellen Decke, Wollflocken und einem Korb. Rechts am Bach der hölzerne Waschtrog mit nasser Wolle, Körbe und Trittsteine. In der Mitte die Wollleine zwischen zwei Pfosten mit weißen und bunten Wollsträngen, ein Kind, ein Korb und eine Katze. Oben am Hang der Pferch mit Schafen und Lämmern, ein Hund und blühende Bäume.'
  });

  ort({ id: 'wk_fr13a', sheet: 'wk_fr13', name: 'Der Schurplatz', acc: 'den Schurplatz', to: 'zum Schurplatz', dat: 'dem Schurplatz',
    unlock: 0, color: '#b9a27c', mix: { kompo: 3, rf: 4 },
    intro: 'Auf dem Schurplatz liegt eine große Decke. Der Schäfer schert ein Schaf nach dem anderen, ganz ruhig und vorsichtig. Die Wolle bleibt dabei in einem Stück. Setz Wörter zusammen und sag, ob die Sätze stimmen.',
    outdoor: [
      'Wenn du Schafe siehst: Haben sie noch ihr dickes Fell, oder sind sie schon geschoren?',
      'Such an einem Zaun oder an einem Busch eine Wollflocke, die ein Schaf verloren hat.',
      'Fühl an einem Pullover aus Wolle. Kratzt er, oder ist er weich?',
      'Krabbel wie ein Lamm auf allen vieren über die Wiese und ruf einmal laut: Mäh!'
    ],
    hands: [
      'Zupf eine Flocke Schafwolle ganz langsam auseinander, bis sie so dünn ist wie eine Wolke.',
      'Mal zwei Schafe: eines mit dickem Winterfell und eines, das frisch geschoren ist.',
      'Roll eine Wollflocke mit warmem Seifenwasser zwischen den Händen, immer rundherum. So entsteht eine kleine Filzkugel.'
    ],
    bild: 'Ein Schaf steht auf einer hellen Decke, daneben der Schäfer mit Strohhut, dicke Wollflocken liegen am Boden und in einem Korb.' });
  put('kompo', [
    ko('Schaf+stall', '🐑'),
    ko('Woll+korb', '🧺'),
    ko('Stroh+hut', '👒'),
    ko('Gras+halm', '🌱'),
    ko('Lamm+fell', '🐑')
  ], [
    ko('Schaf+wol|le', '🐑'),
    ko('Schaf+sche|re', '✂️'),
    ko('Woll+de|cke', '🛏️'),
    ko('Win|ter+fell', '❄️'),
    ko('Hir|ten+stab')
  ], [
    ko('Schaf+schur+fest', '🐑', ['Kuh']),
    ko('Lamm+woll+de|cke', '🛏️', ['Hund']),
    ko('Schä|fer+kar|ren', '🛒', ['Nest']),
    ko('Woll+knäu|el', '🧶', ['Gras']),
    ko('Hir|ten+hund', '🐕', ['Lamm'])
  ]);
  put('rf', [
    ja('Schafe haben Wolle.'),
    no('Schafe legen Eier.', 'Schafe bekommen Lämmer. Eier legen die Hühner.'),
    ja('Lämmer trinken Milch.'),
    no('Wolle ist aus Stein.', 'Wolle wächst am Schaf. Sie ist weich.')
  ], [
    ja('Im Frühsommer werden die Schafe geschoren.'),
    no('Nach der Schur frieren die Schafe im Sommer.', 'Im Sommer ist es warm. Ohne das dicke Fell ist es den Schafen angenehm.'),
    ja('Die Wolle wächst wieder nach.'),
    no('Beim Scheren tut es dem Schaf weh.', 'Die Wolle spürt nichts, so wie deine Haare beim Schneiden.')
  ], [
    ja('Ein geübter Schäfer schert ein Schaf in wenigen Minuten. Die Wolle bleibt dabei in einem Stück.'),
    no('Frisch geschorene Wolle ist sauber und duftet nach Seife.', 'Frische Wolle ist fettig und riecht nach Schaf. Darum wird sie gewaschen.'),
    ja('In der Wolle steckt ein Fett, das sie vor dem Regen schützt.'),
    no('Die Lämmer werden schon geschoren, wenn sie ein paar Tage alt sind.', 'Lämmer haben noch kurze, weiche Wolle. Sie werden erst später geschoren.')
  ]);

  ort({ id: 'wk_fr13b', sheet: 'wk_fr13', name: 'Der Waschtrog', acc: 'den Waschtrog', to: 'zum Waschtrog', dat: 'dem Waschtrog',
    unlock: 1, color: '#7f9fae', mix: { tu: 3, ieei: 4 },
    intro: 'Am Bach steht der hölzerne Waschtrog. Die frische Wolle ist fettig und voller Heu. Im warmen Seifenwasser wird sie gewaschen, ganz sacht, damit sie nicht verfilzt. Tu, was die Sätze sagen, und hör genau hin: ie oder ei?',
    introSay: 'Am Bach steht der hölzerne Waschtrog. Die frische Wolle ist fettig und voller Heu. Im warmen Seifenwasser wird sie gewaschen, ganz sacht, damit sie nicht verfilzt. Tu, was die Sätze sagen, und hör genau hin: i e oder e i?',
    outdoor: [
      'Halt deine Hand erst in kaltes und dann in warmes Wasser. Was fühlt sich angenehmer an?',
      'Such am Bach oder an einer Pfütze einen flachen Stein, auf dem man etwas trocknen lassen könnte.',
      'Wasch mit einem Erwachsenen ein kleines Tuch von Hand in einer Schüssel. Wie schwer ist es, wenn es nass ist?',
      'Leg eine Wollflocke auf das Wasser. Schwimmt sie, oder geht sie unter?'
    ],
    hands: [
      'Wasch eine Flocke Schafwolle in einer Schüssel mit warmem Seifenwasser. Drück sie nur sanft, sonst verfilzt sie.',
      'Leg die gewaschene Wolle auf ein Tuch in die Sonne und schau, wie lange sie zum Trocknen braucht.',
      'Rühr mit einem Erwachsenen Seifenwasser an und blas mit einem Strohhalm Blasen.'
    ],
    bild: 'Ein hölzerner Trog voller nasser Wolle am Bach, daneben eine Frau mit weißem Kopftuch, zwei Körbe mit Wolle, Trittsteine und ein Schaf.' });
  put('tu', [
    tu('Tipp auf das Schaf.', '🐑 Schaf, 🐄 Kuh, 🐐 Ziege', 'Schaf'),
    tu('Leg die Wolle in den Korb.', '🧶 Wolle, 🥕 Möhre', 'Wolle', 'Korb', '🧺 Korb, 💧 Bach'),
    tu('Tipp auf die Seife.', '🧼 Seife, 🧽 Schwamm, 🥄 Löffel', 'Seife'),
    tu('Gib dem Lamm die Milch.', '🥛 Milch, ☕ Kaffee', 'Milch', 'Lamm', '🐑 Lamm, 🐈 Katze')
  ], [
    tu('Die Wolle ist nass. Leg sie in die Sonne.', '🧶 Wolle, 🧼 Seife', 'Wolle', 'Sonne', '☀️ Sonne, 🌙 Mond'),
    tu('Tipp auf das, womit man die Wolle wäscht.', '🧼 Seife, 🍯 Honig, 🧂 Salz', 'Seife'),
    tu('Die Katze mag kein Wasser. Bring sie zum Korb.', '🐈 Katze, 🐟 Fisch', 'Katze', 'Korb', '🧺 Korb, 🛁 Trog'),
    tu('Das Schaf hat Durst. Bring es zum Bach.', '🐑 Schaf, 🐔 Huhn', 'Schaf', 'Bach', '💧 Bach, 🔥 Feuer')
  ], [
    tu('Zuerst kommt die Wolle ins warme Wasser. Zieh sie in den Trog, nicht in den Korb.', '🧶 Wolle, 🐑 Schaf', 'Wolle', 'Trog', '🧺 Korb, 🛁 Trog'),
    tu('Zum Waschen braucht man warmes Wasser. Tipp nicht auf das Eis, sondern auf das, was das Wasser heiß macht.', '🧊 Eis, 🔥 Feuer, ❄️ Schnee', 'Feuer'),
    tu('Die gewaschene Wolle soll trocknen. Bring sie nicht in den Regen, sondern in die Sonne.', '🧶 Wolle, 🧦 Socke', 'Wolle', 'Sonne', '🌧️ Regen, ☀️ Sonne'),
    tu('Der Hund hat Matsch im Fell. Bring ihn zum Waschtrog, aber lass die Katze im Trockenen.', '🐕 Hund, 🐈 Katze', 'Hund', 'Waschtrog', '🛁 Waschtrog, 🏠 Haus')
  ]);
  put('ieei', [
    'Seife', 'Wiese', 'Eimer', 'Ziege', 'tief'
  ], [
    'reiben', 'Stiefel', 'Weide', 'Fliege', 'Seil'
  ], [
    'Schaf|wei|de', 'Sei|fen|was|ser', 'Wie|sen|blu|me', 'Wei|den|korb', 'Lieb|lings|lamm'
  ]);

  ort({ id: 'wk_fr13c', sheet: 'wk_fr13', name: 'Die Wollleine', acc: 'die Wollleine', to: 'zur Wollleine', dat: 'der Wollleine',
    unlock: 3, color: '#c7a5a5', mix: { minibuch: 2, paare: 4 },
    intro: 'Zwischen zwei Pfosten ist eine Leine gespannt. Daran hängt die gewaschene Wolle zum Trocknen, weiße Stränge und ein paar bunt gefärbte. Die Katze schaut zu. Lies die kleinen Bücher und finde die Paare.',
    outdoor: [
      'Häng mit einem Erwachsenen Wäsche auf die Leine. Wie viele Klammern brauchst du?',
      'Spür den Wind auf deinem Gesicht. Aus welcher Richtung weht er heute?',
      'Such draußen etwas Gelbes, etwas Grünes und etwas Braunes, mit dem man Wolle färben könnte.',
      'Leg ein nasses Tuch in die Sonne und eines in den Schatten. Welches ist zuerst trocken?'
    ],
    hands: [
      'Spann eine Schnur zwischen zwei Stühle und häng kleine Tücher mit Klammern daran auf.',
      'Färb mit einem Erwachsenen ein Stück Wolle mit Zwiebelschalen. Sie wird goldgelb.',
      'Wickle Wollfäden um ein Stück Pappe, bis daraus ein kleines Knäuel wird.'
    ],
    bild: 'Eine Leine zwischen zwei Holzpfosten mit weißen, rosa und blauen Wollsträngen, darunter ein Kind und ein Korb voller Wolle, daneben sitzt eine Katze.' });
  put('minibuch', [
    mb('Die Wolle', '🧶', ['Die Wolle ist nass.', 'Sie hängt an der Leine.', 'Die Sonne macht sie warm.'], 'Wo hängt die Wolle?', 'an der Leine | im Baum | im Stall', 0),
    mb('Die Katze', '🐈', ['Die Katze sitzt im Gras.', 'Sie sieht die Wolle.', 'Sie will mit ihr spielen.'], 'Was will die Katze?', 'schlafen | spielen | fressen', 1),
    mb('Der Wind', '🌬️', ['Der Wind weht.', 'Die Wolle tanzt.', 'Bald ist sie trocken.'], 'Was tanzt im Wind?', 'die Katze | das Kind | die Wolle', 2),
    mb('Der Korb', '🧺', ['Das Kind hat einen Korb.', 'Im Korb ist Wolle.', 'Die Wolle ist weich.'], 'Wie ist die Wolle?', 'weich | hart | nass', 0)
  ], [
    mb('Gelbe Wolle', '🧅', ['Oma kocht Zwiebelschalen in einem Topf.', 'Das Wasser wird goldgelb.', 'Sie legt die weiße Wolle hinein.', 'Am Abend ist die Wolle gelb wie die Sonne.'], 'Womit färbt Oma die Wolle?', 'mit Zwiebelschalen | mit Kirschen | mit Gras', 0),
    mb('Die Klammern', '🧺', ['{name} hilft beim Aufhängen.', 'Jeder Strang bekommt zwei Klammern.', 'Ein Strang fällt ins Gras.', 'Die Katze bringt ihn nicht zurück. Sie legt sich darauf.'], 'Was macht die Katze mit dem Strang?', 'Sie bringt ihn zurück. | Sie legt sich darauf. | Sie frisst ihn.', 1),
    mb('Regen!', '🌧️', ['Am Nachmittag ziehen Wolken auf.', 'Es fängt an zu tröpfeln.', 'Schnell nehmen alle die Wolle ab.', 'Unter dem Vordach darf sie weitertrocknen.'], 'Wo trocknet die Wolle weiter?', 'unter dem Vordach | im Bach | auf der Weide', 0),
    mb('Blaue Wolle', '💙', ['Die Färberin hat Wolle blau gefärbt.', 'Die Farbe kommt aus einer Pflanze.', 'Die Pflanze heißt Waid.', 'Die blaue Wolle hängt neben der weißen.'], 'Wie heißt die Pflanze?', 'Waid | Weide | Wiese', 0)
  ], [
    mb('Vom Schaf zum Faden', '🐑', ['Im Frühsommer schert der Schäfer die Schafe. Die Wolle ist fettig und voller Heu.', 'Am Bach wird sie in warmem Seifenwasser gewaschen. Dann trocknet sie an der Leine.', 'Danach wird die Wolle gekämmt, bis alle Fasern in eine Richtung liegen.', 'Im Winter wird sie am Spinnrad zu einem langen Faden gesponnen.'], 'Wann wird die Wolle gesponnen?', 'im Sommer | im Winter | im Frühling', 1),
    mb('Die Wollkatze', '🐈', ['Die Katze vom Schäfer liebt die Zeit der Schafschur. Überall liegen weiche Flocken herum.', 'Am liebsten schläft sie im Korb mit der trockenen Wolle. Dort ist es warm wie in einem Nest.', 'Wenn die Leine im Wind schaukelt, springt sie nach den Fäden. Erwischen will sie sie aber nie.'], 'Wo schläft die Katze am liebsten?', 'im Korb mit der Wolle | auf der Leine | im Pferch', 0),
    mb('Moosbarts neue Mütze', '🧙', ['Die Mütze von Moosbart ist ganz dünn geworden. An einer Stelle schaut schon sein Haar hindurch.', '{name} sucht an der Leine eine Flocke rote Wolle aus. Die Färberin schenkt sie gern her.', 'Zusammen filzen sie mit warmem Seifenwasser eine neue Mütze. Sie ist spitz, rot und herrlich weich.'], 'Welche Farbe hat die neue Mütze?', 'rot | blau | gelb', 0),
    mb('Warum Wolle wärmt', '🧶', ['Jedes Wollhaar ist ein wenig gekräuselt. Darum bleibt zwischen den Haaren viel Luft.', 'Diese Luft hält die Wärme fest. So friert das Schaf auch im Schnee nicht.', 'Aus dem gleichen Grund wärmt dich im Winter ein Pullover aus Schafwolle.'], 'Was bleibt zwischen den Wollhaaren?', 'Wasser | Luft | Sand', 1)
  ]);
  put('paare', [
    pa('bild', 'Schaf-🐑, Hund-🐕, Katze-🐈, Kuh-🐄'),
    pa('gegenteil', 'nass-trocken, weich-hart, dick-dünn, sauber-schmutzig'),
    pa('reim', 'Hut-gut, Lamm-Kamm, Bach-Dach, Wind-Kind'),
    pa('bild', 'Wolle-🧶, Seife-🧼, Korb-🧺, Sonne-☀️'),
    pa('reim', 'Fell-hell, Leine-Steine, Lamm-Schwamm, Haus-Maus')
  ], [
    pa('gegenteil', 'Sommer-Winter, aufhängen-abnehmen, füllen-leeren, Tag-Nacht'),
    pa('bild', 'Schere-✂️, Faden-🧵, Knäuel-🧶, Socke-🧦, Schal-🧣'),
    pa('reim', 'Wolle-Rolle, Schere-Beere, Seife-Pfeife, Wiese-Riese'),
    pa('bild', 'Schäfer-👨‍🌾, Hund-🐕, Lamm-🐑, Ziege-🐐'),
    pa('gegenteil', 'langsam-schnell, viel-wenig, oben-unten, laut-leise')
  ], [
    pa('gegenteil', 'zuerst-zuletzt, vorsichtig-grob, sauber-schmutzig, gekräuselt-glatt'),
    pa('reim', 'Wäscheleine-Kieselsteine, Seifenschaum-Apfelbaum, Sonnenschein-Kerzenschein, Lämmerschar-wunderbar'),
    pa('bild', 'Schäferhund-🐕, Regenschirm-☂️, Sonnenblume-🌻, Wollknäuel-🧶, Strohhut-👒'),
    pa('gegenteil', 'zusammen-allein, gefunden-verloren, ankommen-abfahren, Anfang-Schluss'),
    pa('reim', 'Wiesenrand-Sonnenbrand, Lammfell-blitzschnell, Wollsocke-Haarlocke, Morgentau-himmelblau')
  ]);

  ort({ id: 'wk_fr13d', sheet: 'wk_fr13', name: 'Die Schafweide', acc: 'die Schafweide', to: 'zur Schafweide', dat: 'der Schafweide',
    unlock: 5, color: '#9fb07a', mix: { weg: 3, reim: 4 },
    intro: 'Oben auf der Weide stehen die geschorenen Schafe im Pferch. Sie sehen jetzt ganz schmal aus, doch die Lämmer erkennen ihre Mütter an der Stimme. Der Hund passt auf. Folge den Wegen über die Weide und hör, was sich nicht reimt.',
    outdoor: [
      'Denk dir einen Weg über die Wiese aus: erst zum Baum, dann zum Zaun, dann zurück. Lauf ihn ab.',
      'Ruf einmal wie ein Lamm: Mäh! Ruft jemand zurück?',
      'Schau, wie ein Hund läuft, schnüffelt und sich hinlegt. Mach es nach.',
      'Such unter einem blühenden Baum ein Blütenblatt, das schon heruntergefallen ist.'
    ],
    hands: [
      'Bau aus Stöckchen einen Pferch und setz Schafe aus Wolle oder Watte hinein.',
      'Mal einen Weg über die Weide und zeichne am Rand alles ein, was du unterwegs triffst.',
      'Wickle Wolle um einen kleinen Stock und forme daraus ein Lamm mit vier Beinen.'
    ],
    bild: 'Ein Holzpferch am Hang mit zwei großen Schafen und zwei Lämmern, davor ein brauner Hund bei gelben Blumen, dahinter blühende Bäume.' });
  put('weg', [
    wg('Geh zum Hund. Dann geh zum Lamm.', '🐕 Hund, 🐑 Lamm, 🌳 Baum, 🌼 Blume', 'Hund, Lamm'),
    wg('Geh zum Pferch. Dann geh zum Baum.', '🐑 Pferch, 🌳 Baum, 💧 Bach, 🏠 Haus', 'Pferch, Baum'),
    wg('Lauf zum Bach. Dann lauf zum Haus.', '💧 Bach, 🏠 Haus, 🐕 Hund, 🌼 Blume', 'Bach, Haus'),
    wg('Geh zur Blume. Dann geh zum Schaf.', '🌼 Blume, 🐑 Schaf, 🌳 Baum, 🧺 Korb', 'Blume, Schaf')
  ], [
    wg('Geh erst zum Tor, dann zum Pferch und dann zur Tränke.', '🚪 Tor, 🐑 Pferch, 💧 Tränke, 🌳 Baum, 🐕 Hund', 'Tor, Pferch, Tränke'),
    wg('Der Hund läuft zuerst zum Lamm. Danach läuft er zum Schäfer.', '🐑 Lamm, 👨‍🌾 Schäfer, 🌳 Baum, 🌼 Blumen, 💧 Bach', 'Lamm, Schäfer'),
    wg('Hol am Bach Wasser. Bring es zum Trog. Dann geh zum Baum.', '💧 Bach, 🛁 Trog, 🌳 Baum, 🏠 Haus, 🐑 Pferch', 'Bach, Trog, Baum'),
    wg('Lauf zur Leine, dann zum Korb und dann zur Katze.', '🧶 Leine, 🧺 Korb, 🐈 Katze, 🐕 Hund, 🌳 Baum', 'Leine, Korb, Katze')
  ], [
    wg('Bevor die Schafe in den Pferch dürfen, trinken sie am Bach. Danach zählt der Schäfer sie am Tor.', '🐑 Pferch, 💧 Bach, 🚪 Tor, 🌳 Baum, 🏠 Hütte, 🌼 Wiese', 'Bach, Tor, Pferch'),
    wg('Der Hund holt das Lamm von der Wiese. Er bringt es nicht zum Baum, sondern zu seiner Mutter im Pferch.', '🌼 Wiese, 🌳 Baum, 🐑 Pferch, 💧 Bach, 🏠 Hütte', 'Wiese, Pferch'),
    wg('Zuerst trägt der Schäfer die Wolle zum Waschtrog. Danach hängt sie an der Leine. Zuletzt kommt sie trocken in die Scheune.', '🛁 Waschtrog, 🧶 Leine, 🏠 Scheune, 🐑 Pferch, 🌳 Baum, 💧 Bach', 'Waschtrog, Leine, Scheune'),
    wg('Moosbart wandert zum blühenden Baum. Von dort sieht er den Hund und läuft zu ihm. Mit dem Hund geht er zum Tor, aber nicht in den Pferch.', '🌳 Baum, 🐕 Hund, 🚪 Tor, 🐑 Pferch, 💧 Bach, 🌼 Blumen', 'Baum, Hund, Tor')
  ]);
  put('reim', [
    rm('Schaf Graf *Schal Schlaf', 'af'),
    rm('Lamm Kamm *Lampe Damm', 'amm'),
    rm('Hund rund Mund *Hand', 'und'),
    rm('Fell hell *Feld schnell', 'ell'),
    rm('Wolle Rolle *Welle Knolle', 'olle')
  ], [
    rm('Schere Beere *Schale Leere', 'ere'),
    rm('Leine Steine Beine *Laune', 'eine'),
    rm('Wiese Riese *Ziege Fliese', 'iese'),
    rm('Schäfer Käfer *Schaufel Schläfer', 'äfer'),
    rm('Seife reife Pfeife *Seide', 'eife')
  ], [
    rm('Wäscheleine Kieselsteine Pferdebeine *Wollknäuel', 'eine'),
    rm('Lämmerschar wunderbar sonderbar *Lämmerstall', 'ar'),
    rm('Seifenschaum Apfelbaum Pflaumenbaum *Seifenblase', 'aum'),
    rm('Morgentau himmelblau silbergrau *Morgenrot', 'au'),
    rm('geschoren *gesponnen verloren erfroren', 'oren')
  ]);

  kap('wk_fr13', 1, 'Der Schurtag',
    'Heute ist Schurtag. Der Schäfer breitet eine große Decke auf der Wiese aus. Ganz ruhig hält er das erste Schaf und schert ihm die dicke Wolle ab. Sie fällt in einem einzigen Stück herunter, wie ein weicher Mantel. {name} darf die Wolle in den Korb legen. Sie riecht nach Schaf und nach Sommer. Da zupft jemand an einer Flocke. Es ist Moosbart. „Daraus wird meine neue Mütze“, sagt er und lacht.');
  kap('wk_fr13', 2, 'Abschied vom Frühling',
    'Am Bach wird die Wolle gewaschen, und an der Leine trocknet sie im warmen Wind. Aus einer roten Flocke filzen {name} und Moosbart eine neue Mütze. Moosbart setzt sie auf und dreht sich im Kreis. „Jetzt bin ich bereit für den Sommer“, sagt er. „Wenn es heiß wird, ruhe ich mich im kühlen Moos unter den Wurzeln aus.“ {name} wird ein wenig still. Doch Moosbart zwinkert. „An einem warmen Abend schaue ich vielleicht einmal heraus. Und im nächsten Frühling wecken wir zusammen wieder die Märzenbecher.“');
})(window.L = window.L || {});
