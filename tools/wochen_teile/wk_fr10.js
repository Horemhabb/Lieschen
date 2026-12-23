/* Lieschen – Wochenkreis Frühling, Woche 10 (tools/wochen_teile/wk_fr10.js, wird von tools/wochen_zusammen.mjs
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
     Woche 10 (3.–9. Mai) – Löwenzahnwiese
     Kleine Sonnen im Gras, Pusteblumen, die Kühe dürfen auf die Weide, ein Blumenkranz
     (Muttertag fällt oft in diese Woche – nur leise angedeutet).
     ====================================================================== */
  blatt(10, 'Die Löwenzahnwiese', '#b9b45a', {
    thema: 'Löwenzahn und Pusteblumen',
    gruss: 'Die Wiese ist voller kleiner Sonnen. Der Löwenzahn blüht, und die ersten Pusteblumen warten auf deinen Atem.',
    vorschau: 'Bald leuchtet die ganze Wiese gelb, und die Kühe dürfen wieder hinaus.',
    spruch: ['Die kleine Sonne, gelb und rund,', 'sie leuchtet hell im Wiesengrund.', 'Bald trägt sie weiße Schirmchen fein,', 'die fliegen in die Welt hinein.'],
    fund: { e: '🌼', t: 'Löwenzahnblüte' },
    szene: 'Maienwiese im hellen Tageslicht, überall gelber Löwenzahn und weiße Pusteblumen. Vorn ein Hase und eine Biene in den gelben Blüten, links zwei Kinder zwischen hohen Pusteblumen, in der Mitte zwei Kühe am Zaun mit Wassertrog, oben am Hang Kinder mit Blumenkränzen und einem Korb.'
  });

  ort({ id: 'wk_fr10a', sheet: 'wk_fr10', name: 'Die Löwenzahnwiese', acc: 'die Löwenzahnwiese', to: 'zur Löwenzahnwiese', dat: 'der Löwenzahnwiese',
    unlock: 0, color: '#c8b23e', mix: { raetsel: 3, malen: 3 },
    intro: 'Über Nacht ist die Wiese gelb geworden. Tausend kleine Sonnen stehen im Gras, und die Bienen fliegen von einer zur anderen. Löse die Wiesenrätsel und mal, was du liest.',
    outdoor: [
      'Such eine Löwenzahnblüte und halte sie dir unter das Kinn. Leuchtet es gelb?',
      'Schau am Abend nach dem Löwenzahn. Hat er seine Blüte zugemacht?',
      'Zähl die Bienen, die du an einer Ecke der Wiese siehst. Bleib dabei ganz ruhig stehen.',
      'Leg dich ins Gras und schau in den Himmel. Was hörst du, wenn du die Augen schließt?'
    ],
    hands: [
      'Mal mit gelber Wachsmalfarbe lauter kleine Sonnen auf ein grünes Blatt: deine eigene Löwenzahnwiese.',
      'Leg aus Löwenzahnblüten, Grashalmen und kleinen Steinen ein Sonnenbild auf den Boden.',
      'Wasch mit einem Erwachsenen ein paar junge Löwenzahnblätter und probier ein kleines Stück. Wie schmeckt es?'
    ],
    bild: 'Gelber Löwenzahn dicht an dicht im Gras, eine Biene über den Blüten, ein Hase sitzt dazwischen, hinten zwei Kinder bei den Pusteblumen.' });
  put('raetsel', [
    ra(['Ich bin gelb.', 'Ich bin eine Blume.', 'Mein Name hat einen Löwen.'], '🌼 Löwenzahn, 🌷 Tulpe, 🌹 Rose', 0),
    ra(['Ich habe lange Ohren.', 'Ich hoppele.', 'Ich mag Löwenzahn.'], '🐭 Maus, 🐇 Hase, 🐄 Kuh', 1),
    ra(['Ich bin klein und rot.', 'Ich habe Punkte.', 'Ich krabbele am Halm.'], '🐞 Marienkäfer, 🐝 Biene, 🐌 Schnecke', 0),
    ra(['Ich habe vier Beine.', 'Ich sage: Muh!', 'Ich fresse Gras.'], '🐑 Schaf, 🐐 Ziege, 🐄 Kuh', 2)
  ], [
    ra(['Erst bin ich gelb, dann werde ich weiß.', 'Ich trage viele kleine Schirmchen.', 'Wenn du pustest, fliegen sie davon.'], '🍄 Pilz, 🌼 Pusteblume, 🌰 Nuss', 1),
    ra(['Ich fliege von Blüte zu Blüte.', 'Ich sammle Nektar und Pollen.', 'Daraus wird im Stock Honig.'], '🐝 Biene, 🦋 Falter, 🐦 Vogel', 0),
    ra(['Meine Blätter haben spitze Zacken.', 'Ich wachse sogar zwischen Steinen.', 'Kaninchen fressen mich gern.'], '🌲 Tanne, 🌵 Kaktus, 🌼 Löwenzahn', 2),
    ra(['Ich mache am Wiesenrand Männchen.', 'Ich habe einen kleinen weißen Schwanz.', 'Wenn ich renne, schlage ich Haken.'], '🦔 Igel, 🐇 Hase, 🐿️ Eichhörnchen', 1)
  ], [
    ra(['Am Morgen öffne ich mich, am Abend schließe ich mich wieder.', 'Auch wenn Regen kommt, mache ich zu.', 'Ich bin gelb und rund wie eine kleine Sonne.'], '🌼 Löwenzahn, 🍄 Pilz, 🍀 Klee', 0),
    ra(['Ich bin schon im Frühling unterwegs.', 'Meine Flügel sind gelb wie eine Zitrone.', 'Ich trinke gern Nektar aus dem Löwenzahn.'], '🐝 Biene, 🦋 Zitronenfalter, 🐞 Käfer', 1),
    ra(['Ich trage mein Haus auf dem Rücken.', 'Nach dem Regen komme ich heraus.', 'Ich fresse am liebsten zarte Blätter im Garten.'], '🐸 Frosch, 🐛 Raupe, 🐌 Schnecke', 2),
    ra(['In mir summt es den ganzen Tag.', 'Ich bin aus Stroh geflochten.', 'Die Bienen tragen den Nektar zu mir nach Hause.'], '🧺 Bienenkorb, 🏠 Hühnerstall, 📦 Kiste', 0)
  ]);
  put('malen', [
    ma('Mal die Blume gelb.', 'blume', 'gelb'),
    ma('Mal das Blatt grün.', 'blatt', 'gruen'),
    ma('Mal den Vogel braun.', 'vogel', 'braun'),
    ma('Mal die Sonne orange.', 'sonne', 'orange'),
    ma('Mal den Baum grün.', 'baum', 'gruen')
  ], [
    ma('Der Löwenzahn blüht. Mal die Blume gelb.', 'blume', 'gelb', 'Mal das Blatt grün.', 'blatt', 'gruen'),
    ma('Ein Zitronenfalter kommt. Mal ihn gelb.', 'schmetterling', 'gelb', 'Mal die Sonne orange.', 'sonne', 'orange'),
    ma('Die Lerche singt. Mal den Vogel braun.', 'vogel', 'braun', 'Wir sitzen auf einer Decke. Mal das Tuch blau.', 'tuch', 'blau'),
    ma('Mal den Baum rosa wie die Apfelblüte.', 'baum', 'rosa', 'Mal das Haus braun.', 'haus', 'braun'),
    ma('Am Abend kommt der Mond. Mal ihn gelb.', 'mond', 'gelb', 'Mal den Stern orange.', 'stern', 'orange')
  ], [
    ma('Am Morgen öffnet sich der Löwenzahn. Mal die Blume gelb.', 'blume', 'gelb',
       'Seine Blätter haben Zacken. Mal das Blatt grün.', 'blatt', 'gruen',
       'Ein Tagpfauenauge setzt sich auf die Blüte. Mal den Schmetterling rot.', 'schmetterling', 'rot'),
    ma('Die Sonne steht hoch am Himmel. Mal sie gelb.', 'sonne', 'gelb',
       'Unter dem Baum ist es schattig. Mal den Baum grün.', 'baum', 'gruen',
       'Im Baum sitzt eine Blaumeise. Mal den Vogel blau.', 'vogel', 'blau'),
    ma('Der Hase sitzt hinter dem Haus. Mal das Haus rot.', 'haus', 'rot',
       'Auf dem Dach hüpft ein Spatz. Mal den Vogel braun.', 'vogel', 'braun',
       'Vor dem Haus blüht ein Veilchen. Mal die Blume lila.', 'blume', 'lila'),
    ma('Zum Picknick breiten wir ein Tuch aus. Mal es rot.', 'tuch', 'rot',
       'Darauf liegt ein Apfel. Mal ihn grün.', 'apfel', 'gruen',
       'Daneben liegt ein gekochtes Ei. Mal es braun.', 'ei', 'braun'),
    ma('Am Abend geht die Sonne unter. Mal sie orange.', 'sonne', 'orange',
       'Der Mond kommt hervor. Mal ihn gelb.', 'mond', 'gelb',
       'Der Löwenzahn macht seine Blüte zu. Nun sieht man nur noch die grüne Hülle. Mal die Blume grün.', 'blume', 'gruen')
  ]);

  ort({ id: 'wk_fr10b', sheet: 'wk_fr10', name: 'Die Pusteblumen', acc: 'die Pusteblumen', to: 'zu den Pusteblumen', dat: 'den Pusteblumen',
    unlock: 1, color: '#b7b9a4', mix: { wortleiter: 3, vers: 3 },
    intro: 'Hier ist der Löwenzahn schon verblüht. Jetzt trägt er weiße Kugeln aus lauter kleinen Schirmchen. Ein Hauch, und sie fliegen davon. Klettere die Wortleiter hinauf und finde die Reime.',
    outdoor: [
      'Such eine Pusteblume, hol tief Luft und puste. Wie viele Schirmchen bleiben hängen?',
      'Schau einem Schirmchen nach, so lange du kannst. Wo landet es?',
      'Such eine Pusteblume, die noch ganz rund ist, und eine, die schon zerzaust ist.',
      'Lauf so leicht über die Wiese, als wärst du selbst ein Schirmchen im Wind.'
    ],
    hands: [
      'Tupf mit dem Finger weiße Punkte in einem Kreis auf dunkles Papier: So entsteht eine Pusteblume.',
      'Fang ein Schirmchen vorsichtig auf und schau es dir mit einer Lupe an.',
      'Mal mit einem dünnen Stift ein Schirmchen nach: einen Stiel und oben viele feine Strahlen.'
    ],
    bild: 'Hohe weiße Pusteblumen zwischen gelbem Löwenzahn, zwei Kinder stehen mittendrin, ein Falter fliegt vorbei.' });
  put('wortleiter', [
    wl('Haus 🏠', 'Maus 🐭'),
    wl('Brot 🍞', 'Boot ⛵'),
    wl('Mond 🌙', 'Mund 👄'),
    wl('Rad 🚲', 'Bad 🛁'),
    wl('Dose 🥫', 'Rose 🌹')
  ], [
    wl('Löwe 🦁', 'Möwe 🐦'),
    wl('Zahn 🦷', 'Hahn 🐓', 'Huhn 🐔'),
    wl('Nase 👃', 'Hase 🐇', 'Hose 👖'),
    wl('Bett 🛏️', 'Beet 🌱'),
    wl('Gras 🌱', 'Glas 🥛')
  ], [
    wl('Butter 🧈', 'Futter 🌾', 'Mutter 👩'),
    wl('Wolke ☁️', 'Wolle 🧶'),
    wl('Liste 📝', 'Kiste 📦', 'Küste 🏖️'),
    wl('Halm 🌾', 'Helm ⛑️'),
    wl('Kater 🐈', 'Vater 👨')
  ]);
  put('vers', [
    ve(['Puste, puste, eins, zwei, drei,', 'die Schirmchen fliegen _.'], 'frei', 'weg', 'hoch'),
    ve(['Die Wiese ist grün,', 'die Blumen _.'], 'blühn', 'stehen', 'wachsen'),
    ve(['Die Sonne lacht,', 'die Blüte _.'], 'erwacht', 'schläft', 'blüht'),
    ve(['Schirmchen, klein und fein,', 'flieg ins Land _!'], 'hinein', 'hinaus', 'weit')
  ], [
    ve(['Ich puste ganz sacht,', 'und die Pusteblume _.'], 'lacht', 'fliegt', 'zittert'),
    ve(['Gelb ist die Wiese im Mai,', 'die Bienen summen _.'], 'herbei', 'laut', 'los'),
    ve(['Ein Schirmchen fliegt im Wind', 'zu einem kleinen _.'], 'Kind', 'Mann', 'Hund'),
    ve(['Gelbe Blume, klein und rund,', 'du blühst im grünen _.'], 'Grund', 'Gras', 'Wald')
  ], [
    ve(['Der Löwenzahn am Wegesrand', 'ist jedem Kind im Dorf bekannt.', 'Er leuchtet gelb im Maienlicht', 'und fürchtet Wind und Regen _.'], 'nicht', 'sehr', 'kaum'),
    ve(['Die Schirmchen fliegen übers Land,', 'sie fliegen bis zum Waldesrand.', 'Und wo ein Schirmchen landen kann,', 'da fängt ein neuer Löwenzahn _.'], 'an', 'auf', 'zu'),
    ve(['Am Morgen öffnet sich das Tor,', 'die Kühe treten froh hervor.', 'Sie gehen zu der Weide hin', 'und haben nur das Gras im _.'], 'Sinn', 'Kopf', 'Maul'),
    ve(['Ich binde einen Blumenkranz', 'aus Löwenzahn und Klee.', 'Dann drehen wir uns rund im _', 'und singen laut: Juchhe!'], 'Tanz', 'Kreis', 'Ring')
  ]);

  ort({ id: 'wk_fr10c', sheet: 'wk_fr10', name: 'Die Kuhweide', acc: 'die Kuhweide', to: 'zur Kuhweide', dat: 'der Kuhweide',
    unlock: 3, color: '#a6a06e', mix: { dialog: 3, anlaut: 4 },
    intro: 'Den ganzen Winter standen die Kühe im Stall. Heute geht das Gatter auf, und sie springen vor Freude über die Weide. Hör zu, wer was sagt, und finde den ersten Buchstaben: B oder P?',
    outdoor: [
      'Wenn du an einer Weide vorbeikommst: Bleib am Zaun stehen und schau den Kühen eine Weile beim Fressen zu.',
      'Hör genau hin: Wie klingt es, wenn eine Kuh Gras abrupft?',
      'Such auf der Wiese drei Pflanzen, die eine Kuh gern fressen würde.',
      'Spring einmal so fröhlich über die Wiese wie eine Kuh im Frühling.'
    ],
    hands: [
      'Schüttle mit einem Erwachsenen Sahne in einem fest verschlossenen Glas, bis Butter daraus wird.',
      'Knete aus Wachs oder Ton eine kleine Kuh mit einer Glocke um den Hals.',
      'Bau aus Stöckchen und Schnur einen kleinen Weidezaun für deine Tiere.'
    ],
    bild: 'Zwei hölzerne Kühe auf der Weide, dahinter ein Holzzaun und ein Wassertrog, davor gelber Löwenzahn.' });
  put('dialog', [
    dg('👩‍🌾 Bäuerin, 🐄 Kuh', 1, 'Muh! Ich will raus.', 0, 'Komm, das Gatter ist offen.'),
    dg('🧒 Kind, 🐄 Kuh', 0, 'Hallo, große Kuh!', 1, 'Muh! Das Gras ist so gut.'),
    dg('🐄 Kuh, 🐮 Kalb', 1, 'Mama, ich habe Durst.', 0, 'Dort ist der Trog.'),
    dg('👨‍🌾 Bauer, 🐕 Hund', 0, 'Hol die Kühe!', 1, 'Wau! Ich laufe schon.')
  ], [
    dg('🧒 Kind, 👩‍🌾 Bäuerin', 0, 'Warum springen die Kühe so?', 1, 'Sie freuen sich auf das frische Gras.', 0, 'Dann springe ich mit!'),
    dg('🐄 Kuh, 🐝 Biene', 1, 'Pass auf, friss mich nicht mit!', 0, 'Keine Angst, ich fresse nur Gras.', 1, 'Dann fliege ich lieber zum Klee.'),
    dg('👨‍🌾 Bauer, 🧒 Kind', 1, 'Wo trinken die Kühe?', 0, 'Am Trog. Ich fülle ihn jeden Morgen.', 1, 'Darf ich morgen mit dem Eimer helfen?'),
    dg('🐄 Kuh, 🐇 Hase', 1, 'Darf ich aus deinem Trog trinken?', 0, 'Gern, das Wasser reicht für uns beide.', 1, 'Danke, große Kuh!')
  ], [
    dg('🧒 Kind, 👩‍🌾 Bäuerin', 0, 'Warum trägt die Kuh eine Glocke am Hals?', 1, 'Damit ich sie höre, wenn sie weit weg grast.', 0, 'Klingt jede Glocke anders?', 1, 'Ja, ich kenne jede Kuh an ihrem Klang.'),
    dg('🐄 Kuh, 🐮 Kalb', 1, 'Was leuchtet da so gelb im Gras?', 0, 'Das ist Löwenzahn, mein Kleines.', 1, 'Darf ich ihn fressen?', 0, 'Ja, er schmeckt ein wenig bitter, aber gut.'),
    dg('👨‍🌾 Bauer, 🧒 Kind, 🐕 Hund', 0, 'Heute bringen wir die Kühe auf die Weide.', 2, 'Wau! Ich treibe sie zusammen.', 1, 'Und ich halte das Gatter auf.', 0, 'Gut so, dann läuft keine davon.'),
    dg('👵 Großmutter, 🧒 Kind', 0, 'Aus der Sahne mache ich heute Butter.', 1, 'Wie geht das denn?', 0, 'Ich stoße sie lange im Butterfass.', 1, 'Dann darf ich das erste Butterbrot essen!')
  ]);
  put('anlaut', [
    an('Butter', '🧈'), an('Bulle', '🐂'), an('Biene', '🐝'), an('Pute', '🦃'), an('Pilz', '🍄')
  ], [
    an('Blume', '🌼'), an('Brot', '🍞'), an('Pferd', '🐎'), an('Pfütze', '💧'), an('Pflanze', '🌱')
  ], [
    an('Die Bäuerin macht aus Sahne [Butter].'),
    an('Am Zaun steht ein dicker [Pfahl].'),
    an('Der Bulle [brummt] laut.'),
    an('Die Kuh legt sich zur [Pause] in den Schatten.'),
    an('Im Trog [plätschert] das Wasser.')
  ]);

  ort({ id: 'wk_fr10d', sheet: 'wk_fr10', name: 'Der Blumenkranz', acc: 'den Blumenkranz', to: 'zum Blumenkranz', dat: 'dem Blumenkranz',
    unlock: 5, color: '#c79a6a', mix: { sortier: 2, legen: 4 },
    intro: 'Oben am Hang sitzen die Kinder im Gras und binden Kränze aus Löwenzahn und Gänseblümchen. Im Korb liegt noch mehr. Sortier die Wörter in die Körbe und leg Wörter aus Buchstaben.',
    outdoor: [
      'Pflück fünf Löwenzahnblüten mit langen Stielen. Wie fühlt sich der Stiel innen an?',
      'Such Gänseblümchen und zähl ihre Blütenblätter. Kommst du bis zum Ende?',
      'Lauf mit deinem Kranz auf dem Kopf einmal rund um einen Baum.',
      'Schau, welche Blumen am Wegrand blühen. Welche Farbe kommt am häufigsten vor?'
    ],
    hands: [
      'Bind mit einem Erwachsenen einen Kranz aus Löwenzahn: Stiel um Stiel wird um den nächsten gewickelt.',
      'Bind einen kleinen Kranz und schenk ihn jemandem, den du lieb hast.',
      'Leg gepflückte Blumen zwischen zwei Blätter Papier in ein dickes Buch. In einer Woche sind sie gepresst.'
    ],
    bild: 'Ein Kind mit Blumenkranz auf dem Kopf, ein zweiter Kranz liegt im Gras, daneben ein Korb mit Blüten.' });
  put('sortier', [
    so('🌼 gelb, ⚪ weiß', 'Löwenzahn, Butter, Zitrone | Schnee, Milch, Wolke'),
    so('🐄 Tier, 🌱 Pflanze', 'Kuh, Hase, Biene | Klee, Gras, Tulpe'),
    so('🌸 blüht, 🐜 krabbelt', 'Rose, Veilchen, Tulpe | Ameise, Käfer, Raupe'),
    so('🐦 fliegt, 🐾 läuft', 'Biene, Lerche, Falter | Kuh, Hase, Pferd')
  ], [
    so('🐝 Biene, 🐄 Kuh', 'summt, fliegt, sammelt Nektar | muht, kaut, gibt Milch'),
    so('🌼 Wiese, 💧 Bach', 'Löwenzahn, Klee, Grille | Ente, Forelle, Schilf'),
    so('🌷 Mai, 🎄 Dezember', 'Maibaum, Kuckuck, Löwenzahn | Advent, Plätzchen, Schneemann'),
    so('🍞 Brot backen, 💐 Kranz binden', 'Mehl, Teig, Ofen | Blüten, Stiele, Band')
  ], [
    so('🌱 Frühling, ☀️ Sommer, 🍂 Herbst', 'Löwenzahn, Kirschblüte | Erdbeeren, Heuernte | Kastanien, Drachenwind'),
    so('👂 hören, 👃 riechen, 👅 schmecken', 'Kuckucksruf, Kuhglocke | Fliederduft, frisches Heu | Honig, Butterbrot'),
    so('🐄 Kuh, 🐝 Biene, 🐇 Hase', 'Milch, Euter | Honig, Wabe | lange Ohren, Hakenschlagen'),
    so('🌳 Baum, 🌼 Blume, 🐦 Vogel', 'Birke, Linde | Veilchen, Löwenzahn | Lerche, Kuckuck')
  ]);
  put('legen', [
    le('Kuh', '🐄'), le('Korb', '🧺'), le('Gras', '🌱'), le('Blu|me', '🌼'), le('Ro|se', '🌹')
  ], [
    le('Kranz', '💐'), le('Kä|fer', '🐞'), le('Fal|ter', '🦋'), le('Wei|de', '🐄'), le('But|ter', '🧈')
  ], [
    le('Lö|wen|zahn', '🌼', 'm'), le('Mai|kä|fer', '🐞', 'b'), le('Kuh|glo|cke', '🔔', 'p'), le('Blu|men|kranz', '💐', 's'), le('Schirm|chen', '☂️', 't')
  ]);

  kap('wk_fr10', 1, 'Tausend kleine Sonnen',
    'Über Nacht ist die Wiese gelb geworden. {name} läuft hinaus und staunt. Überall leuchten kleine Sonnen im Gras. Mittendrin sitzt Moosbart und hält sich die Hand über die Augen. „So viel Licht!“, sagt er und blinzelt. „Das ist der Löwenzahn. Jede Blüte hat ein Stückchen Sonne eingefangen.“ Eine Biene summt von Blüte zu Blüte und wird ganz gelb vom Pollen.');
  kap('wk_fr10', 2, 'Die Reise der Schirmchen',
    'Ein paar Tage später sind viele Blüten weiß geworden. Sie sehen aus wie kleine Kugeln aus Watte. „Jetzt kommt das Schönste“, flüstert Moosbart. Er pflückt eine Pusteblume und reicht sie {name}. {name} holt tief Luft und pustet. Hundert kleine Schirmchen steigen auf und tanzen davon. „Wohin fliegen sie?“, fragt {name}. „Überallhin“, sagt Moosbart. „Und wo eines landet, wächst im nächsten Jahr ein neuer Löwenzahn.“');
})(window.L = window.L || {});
