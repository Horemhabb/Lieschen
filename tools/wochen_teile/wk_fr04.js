/* Lieschen – Wochenkreis Frühling, Woche 04 (wk_fr04). Eigene IIFE; die kleinen Baufunktionen
 * sind dieselben wie in fruehling_00_basis.js (dort erklärt). ids fest nach Ort, Form, Stufe, Platz:
 * neue Aufgaben immer ANS ENDE einer Stufe hängen. Emoji nur bis Unicode 12, Silbengrenzen mit „|“. */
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
     Woche 4 (22.–28. März) – Tagundnachtgleiche: Krokusse und Licht
     ====================================================================== */
  blatt(4, 'Tag und Nacht im Gleichgewicht', '#b7aa78', {
    thema: 'Krokusse und Licht',
    gruss: 'Tag und Nacht sind jetzt gleich lang, und von nun an wächst das Licht. Auf der Wiese öffnen sich die Krokusse in der Sonne.',
    vorschau: 'Bald sind Tag und Nacht gleich lang. Dann öffnen sich die Krokusse im Licht.',
    spruch: ['Der Tag ist lang, die Nacht ist lang,', 'sie gehen beide gleichen Gang.', 'Nun wächst das Licht von Tag zu Tag,', 'weil es die Erde wärmen mag.'],
    fund: { e: '☀️', t: 'Sonnenwarmer Stein' },
    szene: 'Heller Frühlingstag, oben am Himmel stehen Sonne und Mond zugleich. Unten eine Wiese voller Krokusse in Lila, Gelb und Weiß mit einem Hasen und einem Kind. In der Mitte Sonne und Mond aus Holz nebeneinander, davor eine brennende Kerze und Steine. Links ein Strohbienenkorb mit fliegenden Bienen. Oben ein Hügel mit bunter Wimpelkette, roten Tulpen und drei Figuren.'
  });

  ort({ id: 'wk_fr04a', sheet: 'wk_fr04', name: 'Die Krokuswiese', acc: 'die Krokuswiese', to: 'zur Krokuswiese', dat: 'der Krokuswiese',
    unlock: 0, color: '#9b86b0', mix: { wortbild: 4, reim: 3 },
    intro: 'Auf der Wiese stehen die Krokusse dicht an dicht, lila, gelb und weiß. Wenn die Sonne scheint, öffnen sie ihre Kelche. Finde das richtig geschriebene Wort und hör, was sich reimt.',
    outdoor: [
      'Such Krokusse oder andere Frühblüher. Sind ihre Blüten offen oder zu? Schau am Abend noch einmal.',
      'Zähl, wie viele Farben du heute auf einer Wiese findest.',
      'Leg dich auf eine Decke ins Gras und schau eine Weile in den Himmel.',
      'Schau, wo die Sonne heute steht, wenn du zu Mittag isst. Und wo steht sie am Abend?'
    ],
    hands: [
      'Mal mit Wasserfarben lila und gelbe Krokusse: erst die Farbe, dann mit einem dünnen Pinsel die Stiele.',
      'Falte aus einem Papierquadrat eine Blüte, die sich öffnen und schließen kann.',
      'Leg aus Blütenblättern, die schon am Boden liegen, ein kleines Sonnenbild.'
    ],
    bild: 'Eine Wiese voller Krokusse in Lila, Gelb und Weiß, davor ein brauner Hase, dazwischen fliegt eine Biene, ein Kind steht am Rand.' });
  put('wortbild', [
    wb('Hase', 'Hasse Hahse', '🐇'),
    wb('Biene', 'Bine Biehne', '🐝'),
    wb('Blume', 'Bluhme Blumme', '🌼'),
    wb('Gras', 'Graß Grahs', '🌱'),
    wb('Sonne', 'Sone Sohne', '☀️')
  ], [
    wb('Krokus', 'Krockus Krokuss'),
    wb('Wiese', 'Wise Wihse', '🌼'),
    wb('Frühling', 'Früling Frühlink', '🌷'),
    wb('Hummel', 'Humel Hummell', '🐝'),
    wb('Blüte', 'Blühte Blüthe', '🌸')
  ], [
    wb('Krokuswiese', 'Krokusswiese Krockuswiese'),
    wb('Sonnenstrahl', 'Sonenstrahl Sonnenstral', '☀️'),
    wb('Frühlingsanfang', 'Frülingsanfang Frühlingsanfank', '🌷'),
    wb('Gänseblümchen', 'Gänsebümchen Gänseblümschen', '🌼'),
    wb('Weidenkätzchen', 'Weidenkäzchen Weidenkätschen', '🌿')
  ]);
  put('reim', [
    rm('Hase Nase Vase *Gras', 'ase'),
    rm('Licht *Sonne nicht dicht', 'icht'),
    rm('Bein fein *Mond klein', 'ein'),
    rm('*Tor Tag mag lag', 'ag'),
    rm('Hut Mut *Hand gut', 'ut')
  ], [
    rm('Hummel Bummel *Himmel Rummel', 'ummel'),
    rm('Morgen sorgen borgen *Abend', 'orgen'),
    rm('*Bluse Blüte Güte Tüte', 'üte'),
    rm('Nacht *Nest lacht sacht', 'acht'),
    rm('Wiese Riese *Wasser Fliese', 'iese')
  ], [
    rm('Gleiche Eiche *Gleise Teiche', 'eiche'),
    rm('erwachen lachen Drachen *erwarten', 'achen'),
    rm('leuchten *lachten feuchten scheuchten', 'euchten'),
    rm('Waage *Wagen Tage Frage', 'age'),
    rm('Sterne Ferne *Steine gerne', 'erne')
  ]);

  ort({ id: 'wk_fr04b', sheet: 'wk_fr04', name: 'Sonne und Mond', acc: 'Sonne und Mond', to: 'zu Sonne und Mond', dat: 'Sonne und Mond',
    unlock: 1, color: '#c9a35e', mix: { paare: 3, wortleiter: 3 },
    intro: 'Mitten auf der Wiese stehen Sonne und Mond nebeneinander, und davor brennt eine kleine Kerze. In dieser Woche sind Tag und Nacht gleich stark. Finde die Paare und klettere die Wortleiter hinauf.',
    outdoor: [
      'Schau morgens aus dem Fenster: Ist es schon hell, wenn du aufstehst? Wie war es im Winter?',
      'Such den Mond am Himmel, auch am Tag. Manchmal ist er schon am Nachmittag zu sehen.',
      'Stell dich in die Sonne und schau deinen Schatten an. Ist er lang oder kurz?',
      'Such einen Stein, den die Sonne gewärmt hat. Halte ihn in beiden Händen.'
    ],
    hands: [
      'Schneid aus gelbem Papier eine Sonne und aus weißem Papier einen Mond. Häng beide nebeneinander ans Fenster.',
      'Mal ein Bild, das halb Tag und halb Nacht ist: links hell mit Sonne, rechts dunkel mit Mond und Sternen.',
      'Leg aus Steinen einen großen Kreis und stell in die Mitte eine Kerze. Zünde sie nur mit einem Erwachsenen an.'
    ],
    bild: 'Eine Sonne und eine Mondsichel aus Holz stehen nebeneinander im Gras, davor eine brennende Kerze und kleine Steine, rundherum Krokusse.' });
  put('paare', [
    pa('gegenteil', 'Tag-Nacht, hell-dunkel, warm-kalt'),
    pa('bild', 'Sonne-☀️, Mond-🌙, Stern-⭐'),
    pa('reim', 'Licht-nicht, Hut-gut, Bein-fein'),
    pa('gegenteil', 'oben-unten, groß-klein, auf-zu'),
    pa('bild', 'Kerze-🕯️, Wolke-☁️, Blume-🌼, Hase-🐇')
  ], [
    pa('gegenteil', 'Morgen-Abend, aufgehen-untergehen, früh-spät, wach-müde'),
    pa('bild', 'Mondsichel-🌙, Sonnenaufgang-🌅, Sternenhimmel-🌌, Kerzenlicht-🕯️'),
    pa('reim', 'Sonne-Wonne, Nacht-lacht, Stern-gern, Tag-mag'),
    pa('gegenteil', 'Licht-Schatten, laut-leise, schnell-langsam, voll-leer'),
    pa('reim', 'Sterne-Ferne, Wiese-Riese, Blüte-Tüte, Hummel-Bummel')
  ], [
    pa('gegenteil', 'Sonnenaufgang-Sonnenuntergang, erwachen-einschlafen, zunehmen-abnehmen, Mittag-Mitternacht'),
    pa('reim', 'Waage-Tage, Gleiche-Eiche, Strahlen-malen, Himmel-Schimmel'),
    pa('gegenteil', 'gleich-verschieden, Anfang-Ende, Ebbe-Flut, Frühling-Herbst'),
    pa('bild', 'Sonnenblume-🌻, Sternschnuppe-🌠, Vollmond-🌕, Halbmond-🌓'),
    pa('gegenteil', 'Osten-Westen, Vollmond-Neumond, Sommer-Winter, säen-ernten')
  ]);
  put('wortleiter', [
    wl('Mond 🌙', 'Mund 👄', 'Hund 🐕'),
    wl('Hase 🐇', 'Hose 👖', 'Rose 🌹'),
    wl('Mais 🌽', 'Maus 🐭', 'Haus 🏠'),
    wl('Tal 🏞️', 'Wal 🐋'),
    wl('Hand ✋', 'Sand 🏖️', 'Band 🎀')
  ], [
    wl('Fisch 🐟', 'Tisch 🍽️'),
    wl('Hahn 🐓', 'Bahn 🚂', 'Kahn 🛶'),
    wl('Wolke ☁️', 'Wolle 🧶'),
    wl('Bild 🖼️', 'Wild 🦌'),
    wl('Rabe 🐦', 'Gabe 🎁')
  ], [
    wl('Mantel 🧥', 'Mandel 🥜'),
    wl('Löwe 🦁', 'Möwe 🐦'),
    wl('Bauer 👨‍🌾', 'Mauer 🧱'),
    wl('Rasen 🌱', 'Hasen 🐇🐇', 'Nasen 👃👃'),
    wl('Schaf 🐑', 'Schal 🧣')
  ]);

  ort({ id: 'wk_fr04c', sheet: 'wk_fr04', name: 'Der Bienenflug', acc: 'den Bienenflug', to: 'zum Bienenflug', dat: 'dem Bienenflug',
    unlock: 3, color: '#c79a3c', mix: { luecke: 4, weg: 3 },
    intro: 'Am Bienenkorb ist Betrieb: Die Bienen fliegen aus und holen den ersten Blütenstaub. Setz das fehlende Wort ein und folge den Bienen auf ihrem Weg.',
    outdoor: [
      'Such eine blühende Pflanze und warte still. Kommt eine Biene oder eine Hummel?',
      'Lauf wie eine Biene von Blume zu Blume. An jeder Blume bleibst du kurz stehen und summst.',
      'Schau, ob die Bienen gerade Höschen an den Beinen tragen. Welche Farbe haben sie?',
      'Riech an verschiedenen Blüten. Welche duftet am stärksten?'
    ],
    hands: [
      'Roll eine Kerze aus einer Bienenwachsplatte. Riech daran: Sie duftet nach Honig.',
      'Mal einen Bienenkorb aus vielen goldenen Bögen übereinander.',
      'Bastle aus gelber Wolle und einem Pfeifenputzer eine kleine Biene.'
    ],
    bild: 'Ein runder Bienenkorb aus Stroh im Gras, Bienen fliegen zu bunten Frühlingsblumen, dahinter ein Baum mit rosa Blüten.' });
  put('luecke', [
    lu('Die Biene _.', 'summt', 'bellt', 'muht'),
    lu('Der Korb ist aus _.', 'Stroh', 'Glas', 'Eis'),
    lu('Die Blume ist _.', 'gelb', 'laut', 'satt'),
    lu('Die Biene fliegt zur _.', 'Blüte', 'Tür', 'Kuh'),
    lu('Der Honig ist _.', 'süß', 'laut', 'eckig')
  ], [
    lu('Die Bienen fliegen zum ersten Mal aus dem _.', 'Korb', 'Kopf', 'Korn'),
    lu('Am Bein trägt die Biene gelben _.', 'Pollen', 'Polster', 'Pfosten'),
    lu('Die Hummel ist dick und _.', 'pelzig', 'eckig', 'gläsern'),
    lu('Der Krokus öffnet sich in der _.', 'Sonne', 'Suppe', 'Sonde'),
    lu('Die Bienen tanzen vor dem _.', 'Flugloch', 'Kochtopf', 'Schlüsselloch')
  ], [
    lu('Die Wächterbienen passen am Flugloch auf, dass keine fremde _ hineinkommt.', 'Biene', 'Bohne', 'Birne'),
    lu('Hat eine Biene viele Blüten gefunden, zeigt sie es den anderen mit einem _.', 'Tanz', 'Brief', 'Bild'),
    lu('Im Winter saßen die Bienen eng beieinander. Nun putzen sie ihren _.', 'Korb', 'Kork', 'Korn'),
    lu('Weidenkätzchen und Krokusse schenken den Bienen den ersten _.', 'Nektar', 'Nebel', 'Nagel'),
    lu('Mit ihrem Rüssel saugt die Biene den süßen Saft aus der _.', 'Blüte', 'Blase', 'Bluse')
  ]);
  put('weg', [
    wg('Flieg zum Krokus. Dann flieg zum Korb.', '🌷 Krokus, 🧺 Korb, 🌳 Baum, 🌼 Blume', 'Krokus, Korb'),
    wg('Flieg zur Weide. Dann flieg zum Bach.', '🌿 Weide, 🏞️ Bach, 🏠 Haus, 🌷 Tulpe', 'Weide, Bach'),
    wg('Flieg zum Baum. Dann flieg zur Blume.', '🌳 Baum, 🌼 Blume, 🧺 Korb, ⛲ Brunnen', 'Baum, Blume'),
    wg('Flieg zur Tulpe. Dann flieg zum Korb.', '🌷 Tulpe, 🧺 Korb, 🌳 Baum, 🐇 Hase', 'Tulpe, Korb'),
    wg('Flieg zum Klee. Dann flieg zur Weide.', '🍀 Klee, 🌿 Weide, 🌼 Blume, 🏠 Haus', 'Klee, Weide')
  ], [
    wg('Die Biene fliegt erst zum Krokus, dann zur Weide und dann zurück zum Korb.', '🌷 Krokus, 🌿 Weide, 🧺 Korb, 🌳 Baum, 🏞️ Bach', 'Krokus, Weide, Korb'),
    wg('Flieg zuerst zum Bach und trink einen Tropfen. Dann flieg zur Schlehe und danach zur Wiese.', '🏞️ Bach, 🌸 Schlehe, 🌼 Wiese, 🧺 Korb, 🏠 Haus', 'Bach, Schlehe, Wiese'),
    wg('Die Hummel brummt zum Veilchen. Danach besucht sie die Tulpe und dann die Primel.', '🌸 Veilchen, 🌷 Tulpe, 🌼 Primel, 🌳 Baum, 🧺 Korb', 'Veilchen, Tulpe, Primel'),
    wg('Die Biene fliegt am Haus vorbei zum Brunnen. Von dort fliegt sie zum Krokus.', '🏠 Haus, ⛲ Brunnen, 🌷 Krokus, 🌳 Baum, 🧺 Korb', 'Haus, Brunnen, Krokus'),
    wg('Erst geht es zur Weide, dann zum Klee und zuletzt zum Korb.', '🌿 Weide, 🍀 Klee, 🧺 Korb, 🌷 Tulpe, 🏞️ Bach', 'Weide, Klee, Korb')
  ], [
    wg('Die Sammlerin fliegt nicht zum Löwenzahn, der blüht noch nicht. Sie fliegt zuerst zur Weide, dann zu den Krokussen und am Ende heim in den Korb.', '🌼 Löwenzahn, 🌿 Weide, 🌷 Krokussen, 🧺 Korb, 🏞️ Bach', 'Weide, Krokussen, Korb'),
    wg('Bevor die Biene zur Schlehe fliegt, trinkt sie am Bach. Danach besucht sie den Krokus. Zuletzt kehrt sie heim in den Korb.', '🏞️ Bach, 🌸 Schlehe, 🌷 Krokus, 🧺 Korb, 🌳 Linde', 'Bach, Schlehe, Krokus, Korb'),
    wg('Die Hummel startet am Baum. Sie fliegt am Brunnen vorbei, ohne zu landen, und setzt sich auf die Tulpe. Dann summt sie weiter zur Weide.', '🌳 Baum, ⛲ Brunnen, 🌷 Tulpe, 🌿 Weide, 🧺 Korb', 'Baum, Tulpe, Weide'),
    wg('Heute ist der erste warme Tag. Die Biene fliegt zuerst zum Bach, dann zur Weide, danach zum Krokus und schließlich zurück zum Korb.', '🏞️ Bach, 🌿 Weide, 🌷 Krokus, 🧺 Korb, 🌳 Baum, 🏠 Haus', 'Bach, Weide, Krokus, Korb'),
    wg('Die Biene fliegt dem Duft nach: von der Primel zum Veilchen und vom Veilchen weiter zur Schlehe.', '🌼 Primel, 🌷 Veilchen, 🌸 Schlehe, 🧺 Korb, ⛲ Brunnen', 'Primel, Veilchen, Schlehe')
  ]);

  ort({ id: 'wk_fr04d', sheet: 'wk_fr04', name: 'Der Frühlingshügel', acc: 'den Frühlingshügel', to: 'zum Frühlingshügel', dat: 'dem Frühlingshügel',
    unlock: 5, color: '#a3b56f', mix: { bild: 4, echo: 2 },
    intro: 'Oben auf dem Hügel flattert eine bunte Wimpelkette, und rote Tulpen leuchten. Von hier sieht man Sonne und Mond zugleich. Lies die Sätze, wähl das passende Bild und lies dann selbst laut vor.',
    outdoor: [
      'Steig auf einen Hügel oder eine Treppe und schau weit ins Land. Was siehst du ganz hinten?',
      'Breite oben die Arme aus und spür den Wind. Ist er kühl oder schon mild?',
      'Roll dich einen Grashang hinunter, wenn das Gras trocken ist.',
      'Schau am Abend, wo die Sonne untergeht. Merk dir einen Baum oder ein Dach an dieser Stelle.'
    ],
    hands: [
      'Schneid aus bunten Stoffresten Dreiecke und kleb sie an eine Schnur: Fertig ist deine Wimpelkette.',
      'Bind an einen Stock ein paar bunte Bänder und lass sie beim Laufen flattern.',
      'Mal einen grünen Hügel und darüber auf der einen Seite die Sonne, auf der anderen den Mond.'
    ],
    bild: 'Ein grüner Hügel mit einer bunten Wimpelkette zwischen zwei Stangen, darunter drei Holzfiguren und rote Tulpen, am Himmel Sonne und Mond.' });
  put('bild', [
    bi('Die Sonne geht auf.', '🌃 🌅 🌧️', 1),
    bi('Der Mond ist da.', '☀️ 🌈 🌙', 2),
    bi('Ein Hase hoppelt.', '🐇🌼 🐟🌊 🐔🌾', 0),
    bi('Es regnet.', '☀️ 🌧️ ❄️', 1),
    bi('Die Biene fliegt zur Tulpe.', '🦋🌷 🐝🍯 🐝🌷', 2)
  ], [
    bi('Am Abend geht die Sonne unter, und der Mond kommt.', '🌅🐓 🌇🌙 🌧️☂️', 1),
    bi('Drei Hasen sitzen im Gras.', '🐇 🐇🐇🐇 🐑🐑🐑', 1),
    bi('Neben der roten Tulpe blüht eine gelbe Blume.', '🌷🌷 🌼🌼 🌷🌼', 2),
    bi('Die Sonne scheint, aber am Himmel steht schon der Mond.', '☀️☁️ ☀️🌙 🌙⭐', 1),
    bi('Am Morgen kräht der Hahn.', '🌅🐓 🌃🦉 🌅🐄', 0)
  ], [
    bi('Die Sonne ist schon untergegangen. Am Himmel leuchten der Mond und ein erster Stern.', '☀️☁️ 🌙🌧️ 🌙⭐', 2),
    bi('Auf dem Hügel ist es windig, aber es regnet nicht. Die Wolken ziehen schnell.', '🌧️☁️ 🌬️☁️ ☀️🏖️', 1),
    bi('Unten am Hügel sitzt ein Hase. Er schaut nicht zur Sonne, sondern zu den Tulpen.', '🐇🌷 🐇☀️ 🐔🌷', 0),
    bi('Die Kinder zünden eine Kerze an. Draußen ist es schon dunkel.', '🕯️☀️ 🔥🌲 🕯️🌃', 2),
    bi('Nach dem langen Winter blühen endlich die Tulpen. Ein Schmetterling setzt sich darauf.', '🌷🐝 🌷🦋 ❄️🦋', 1)
  ]);
  put('echo', [
    ec('Der Hügel', 'Der Hügel ist grün. Oben weht ein Band. Wir gehen hinauf.'),
    ec('Sonne und Mond', 'Die Sonne geht. Der Mond kommt. Nun ist es still.'),
    ec('Die Tulpe', 'Die Tulpe ist rot. Sie macht die Blüte auf. Die Sonne ist warm.'),
    ec('Der Wind', 'Der Wind ist mild. Er weht um den Hügel. Die Bänder tanzen.')
  ], [
    ec('Gleich lang', 'Heute sind der Tag und die Nacht gleich lang. Morgen wird der Tag ein wenig länger. So wächst das Licht bis in den Sommer.'),
    ec('Auf dem Hügel', 'Drei Kinder steigen auf den Hügel. Oben flattern bunte Wimpel im Wind. Sie breiten die Arme aus und rufen: Frühling, komm!'),
    ec('Die Kerze', 'Am Abend zünden wir eine Kerze an. Draußen ist es noch hell. Wir warten, bis die Sonne ganz untergeht.'),
    ec('Das Abendlied', 'Die Sonne sinkt hinter den Wald. Der Mond steigt auf der anderen Seite auf. Leise singen wir ein Abendlied.')
  ], [
    ec('Die Waage', 'Im Frühling halten Tag und Nacht einander die Waage. Zwölf Stunden Licht und zwölf Stunden Dunkel. Danach neigt sich die Waage, und das Licht wird jeden Tag ein wenig schwerer.'),
    ec('Das Frühlingsfest', 'Auf dem Hügel feiern die Kinder das Frühlingsfest. Sie binden bunte Bänder an einen Stab und tanzen im Kreis. Die Tulpen leuchten rot, und über allem scheint die Sonne.'),
    ec('Sonnenwarm', 'Am Mittag lege ich mich ins Gras. Die Erde ist noch kühl, aber die Sonne wärmt mein Gesicht. Ein Stein neben mir ist ganz warm geworden. Ich nehme ihn mit nach Hause.'),
    ec('Der Mond am Tag', 'Manchmal sieht man den Mond schon am Nachmittag. Er ist blass und dünn wie ein Stück Papier. Erst wenn es dunkel wird, beginnt er zu leuchten.')
  ]);

  kap('wk_fr04', 1, 'Die Waage von Tag und Nacht',
    'Am Abend steigt Moosbart mit {name} auf den Hügel. Im Westen sinkt die Sonne rot hinter den Wald. Im Osten steigt der Mond blass über die Wiese. „Schau“, sagt Moosbart, „heute halten sie einander die Waage. Der Tag ist genau so lang wie die Nacht.“ {name} breitet die Arme aus, eine Hand zur Sonne, eine zum Mond. Für einen Augenblick fühlt es sich an, als stünde die ganze Welt ganz still. Dann ist die Sonne fort, und der erste Stern blinkt.');
  kap('wk_fr04', 2, 'Die Krokusse öffnen sich',
    'Am nächsten Morgen ist die Wiese noch nass vom Tau. Die Krokusse halten ihre Kelche fest geschlossen wie kleine Fäuste. Moosbart setzt sich ins Gras und wartet, und {name} wartet mit ihm. Da schiebt sich die Sonne über den Hügel. Ein Krokus nach dem anderen öffnet sich, lila, gelb und weiß. Schon summt die erste Biene herbei und taucht ganz in eine Blüte hinein. Am Waldrand hoppelt ein Hase vorbei, mit einem Körbchen im Maul. „Nanu“, murmelt Moosbart, „was hat der denn vor?“');
})(window.L = window.L || {});
