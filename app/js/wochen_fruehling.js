/* Wocheninhalte fruehling – zusammengesetzt aus tools/wochen_teile/ (node tools/wochen_zusammen.mjs) */
/* ---- fruehling_00_basis.js ---- */
/* Lieschen – wochen_fruehling.js: der Frühling im Wochenkreis (1. März bis 31. Mai).
 * Dreizehn Wochenblätter wk_fr01 … wk_fr13 (docs/WOCHENKREIS.md): je Woche ein Blatt mit Gruß, Vorschau,
 * Wochenspruch und Fundstück, vier Orte (a–d, unlock 0/1/3/5, je zwei Übungsformen), Aufgaben in drei
 * Stufen und eine kleine Geschichte in zwei Kapiteln. Roter Faden der Geschichten: der Wurzelzwerg
 * Moosbart, der mit den Märzenbechern erwacht und {name} durch den Frühling begleitet.
 * Die Ortsnamen folgen den gerenderten Bildern (tools/blender/orte_vorschlag.md).
 * Alle Texte sind eigene Inhalte. Emoji nur bis Unicode 12 (iOS 13). Silbengrenzen mit „|“.
 *
 * Schreibweise: Die Aufgaben stehen in Kurzform (kleine Baufunktionen unten), put() macht daraus die
 * üblichen Einträge und vergibt die ids fest nach Ort, Form, Stufe und Platz in der Stufe:
 *   put('reim', [Stufe 1], [Stufe 2], [Stufe 3])  →  wk_fr01a_reim101, …102, wk_fr01a_reim201 …
 * Neue Aufgaben deshalb immer ANS ENDE einer Stufe hängen (sonst verschieben sich die ids,
 * und die Wiederholungskiste findet ihre Aufgaben nicht mehr).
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
     Woche 1 (1.–7. März) – Erwachen: Weidenkätzchen und Märzenbecher
     Dieses Blatt ist den ganzen Winter über die Vorschau auf den Frühling.
     ====================================================================== */
  blatt(1, 'Der Frühling erwacht', '#8fa97c', {
    thema: 'Weidenkätzchen und Märzenbecher',
    gruss: 'Der Frühling ist da! Am Bach läuten die Märzenbecher, und die Weide trägt weiche, silberne Kätzchen.',
    vorschau: 'Unter dem Schnee warten schon die Märzenbecher. Wenn der Frühling kommt, läuten sie ihn ganz leise ein.',
    spruch: ['Die Weide trägt ihr Silberkleid,', 'der Bach ist wieder wach.', 'Vorbei ist nun die Winterzeit,', 'die Amsel singt vom Dach.'],
    fund: { e: '🌿', t: 'Weidenkätzchen' },
    szene: 'Vorfrühling im Tal: helles, mildes Morgenlicht, letzte Schneeflecken. Vorn eine Weide mit silbernen Kätzchen, in der Mitte der Bach mit Holzbrücke und Ente, am Hang weiße Märzenbecher mit Hase und Zwerg, hinten ein Strohbienenkorb am Zaun.'
  });

  ort({ id: 'wk_fr01a', sheet: 'wk_fr01', name: 'Die Weidenkätzchen', acc: 'die Weidenkätzchen', to: 'zu den Weidenkätzchen', dat: 'den Weidenkätzchen',
    unlock: 0, color: '#9aa58a', mix: { reim: 4, wortleiter: 3 },
    intro: 'Die Weide ist als Erste wach. An ihren Zweigen sitzen silberne Kätzchen, weich wie Fell. Hör auf die Reime und klettere die Wortleiter hinauf.',
    outdoor: [
      'Such draußen eine Weide mit Kätzchen. Streich ganz sacht darüber. Wie fühlen sie sich an?',
      'Lass die Kätzchen am Baum. Sie sind das erste Futter für die Bienen. Schau, ob schon eine Biene kommt.',
      'Such drei Knospen an verschiedenen Zweigen. Welche ist am dicksten?',
      'Stell dich still unter einen Baum und horch. Welcher Vogel singt heute schon?'
    ],
    hands: [
      'Roll aus grauer Wolle oder Watte kleine Kätzchen und kleb sie an einen gemalten Zweig.',
      'Mal einen Weidenzweig mit Wachsstiften: erst braun den Zweig, dann silbergrau die Kätzchen.',
      'Knete aus Bienenwachs ein kleines, weiches Kätzchen zwischen den Fingern.'
    ],
    bild: 'Eine kahle Weide mit silbernen Kätzchen an den Zweigen, ein Kind schaut hinauf, eine Meise sitzt im Geäst.' });
  put('reim', [
    rm('Bach Dach *Ast wach', 'ach'),
    rm('Tau *Bein Bau blau', 'au'),
    rm('Wind Kind Rind *Wand', 'ind'),
    rm('*Wiese Weide Seide Heide', 'eide'),
    rm('Meise Reise *Maus leise', 'eise')
  ], [
    rm('Zweige Geige *Ziege Feige', 'eige'),
    rm('Schnee Klee See *Schuh', 'ee'),
    rm('Kätzchen *Kästchen Plätzchen Lätzchen', 'ätzchen'),
    rm('Licht Gesicht *Nacht Gedicht', 'icht'),
    rm('*Nest erwacht gelacht Nacht', 'acht')
  ], [
    rm('fließen gießen *fliegen sprießen', 'ießen'),
    rm('Quelle Welle helle *Wolle', 'elle'),
    rm('munter *Mutter runter bunter', 'unter'),
    rm('blühen *bleiben glühen sprühen', 'ühen'),
    rm('tauen bauen schauen *tauchen', 'auen')
  ]);
  put('wortleiter', [
    wl('Bach 🏞️', 'Dach 🏠'),
    wl('Hase 🐇', 'Nase 👃', 'Vase 🏺'),
    wl('Maus 🐭', 'Haus 🏡'),
    wl('Wind 🌬️', 'Kind 🧒')
  ], [
    wl('Ente 🦆', 'Ende 🔚', 'Erde 🌍'),
    wl('Meise 🐦', 'Reise 🧳'),
    wl('Wolle 🧶', 'Welle 🌊'),
    wl('Sonne ☀️', 'Tonne 🛢️', 'Tanne 🌲')
  ], [
    wl('Birke 🌳', 'Birne 🍐', 'Biene 🐝'),
    wl('Vogel 🐦', 'Vögel 🐦🐦'),
    wl('Erde 🌍', 'Erle 🌳', 'Eule 🦉'),
    wl('Zweig 🌿', 'Zwerg 🧙')
  ]);

  ort({ id: 'wk_fr01b', sheet: 'wk_fr01', name: 'Der erwachte Bach', acc: 'den erwachten Bach', to: 'zum erwachten Bach', dat: 'dem erwachten Bach',
    unlock: 1, color: '#7c9bb0', mix: { bild: 4, minibuch: 2 },
    intro: 'Den ganzen Winter schlief der Bach unter dem Eis. Jetzt gluckert er wieder und erzählt. Lies die Sätze und die kleinen Bücher vom Bach.',
    outdoor: [
      'Geh mit einem Erwachsenen an einen Bach oder zu einer großen Pfütze. Mach die Augen zu. Wie klingt das Wasser?',
      'Lass mit einem Erwachsenen ein Blatt oder ein Stück Rinde als Schiffchen auf dem Wasser schwimmen.',
      'Such am Wasser drei Steine: einen runden, einen flachen und einen ganz glatten.',
      'Schau, ob noch irgendwo ein Rest Eis oder Schnee liegt. Wo hält er sich am längsten?'
    ],
    hands: [
      'Bau aus einem Stück Rinde, einem Stöckchen und einem Blatt ein kleines Schiff.',
      'Mal mit viel Wasser und blauer Farbe einen Bach, der sich über das ganze Blatt schlängelt.',
      'Lass Wasser langsam von einem Löffel in eine Schale tropfen. Zähl leise die Tropfen.'
    ],
    bild: 'Ein blauer Bach mit Steinen und einer kleinen Holzbrücke, eine Ente am Ufer, gelbe Blumen, ein Kind in Stiefeln.' });
  put('bild', [
    bi('Die Ente schwimmt.', '🦆🌊 🦆🌳 🐟🌊', 0),
    bi('Das Eis taut.', '🧊❄️ 🧊☀️ 🌧️🌷', 1),
    bi('Am Bach ist ein Kind.', '🧒🌳 🐇🏞️ 🧒🏞️', 2),
    bi('Ein Fisch ist im Bach.', '🐟🏞️ 🐸🏞️ 🐟🍽️', 0),
    bi('Die Sonne ist warm.', '🌙⭐ ☀️🌼 🌧️☂️', 1)
  ], [
    bi('Die Ente schwimmt unter der Brücke durch.', '🦆🌉 🦆🌳 🐟🌉', 0),
    bi('Das Kind lässt ein Schiffchen schwimmen.', '🧒🪁 🧒⛵ 🐸⛵', 1),
    bi('Am Ufer blühen gelbe Blumen.', '🌷🏠 🍂🏞️ 🌼🏞️', 2),
    bi('Der Schneemann schmilzt in der Sonne.', '⛄❄️ ⛄☀️ 🌧️🌷', 1),
    bi('Zwei Enten suchen Futter im Bach.', '🦆🦆🏞️ 🦆🏞️ 🦆🦆🌳', 0)
  ], [
    bi('Das Eis ist geschmolzen. Nun fließt der Bach wieder frei durch die Wiese.', '🧊⛄ 🏞️🌼 🏜️☀️', 1),
    bi('Die Ente taucht den Kopf ins Wasser. Am Ufer wartet ein Frosch.', '🦆🐸 🦆🐟 🐔🐸', 0),
    bi('Auf der Brücke steht ein Kind mit Stiefeln. Heute regnet es nicht.', '🧒👢🌧️ 🧒👟☀️ 🧒👢☀️', 2),
    bi('Der Bach trägt ein Blatt davon. Ein Vogel schaut vom Ast aus zu.', '🍃🏞️🐦 🍃🏞️🐟 ⛵🏞️🐦', 0),
    bi('Die Biene fliegt nicht zum Wasser. Sie fliegt zu der gelben Blüte.', '🐝🌊 🐝🌼 🦋🌼', 1)
  ]);
  put('minibuch', [
    mb('Der Bach', '🏞️', ['Der Bach ist wach.', 'Das Eis ist weg.', 'Eine Ente schwimmt im Bach.'], 'Wer schwimmt im Bach?', 'eine Ente | ein Hase | ein Huhn', 0),
    mb('Die Ente', '🦆', ['Die Ente hat Hunger.', 'Sie taucht in den Bach.', 'Da ist gutes Futter.'], 'Was hat die Ente?', 'Durst | Hunger | Angst', 1),
    mb('Am Ufer', '🌼', ['Am Ufer ist es grün.', 'Eine Blume wird wach.', 'Sie ist gelb und klein.'], 'Wie ist die Blume?', 'gelb | rot | blau', 0),
    mb('Die Brücke', '🌉', ['Da ist eine Brücke.', 'Ein Kind läuft darauf.', 'Unten rauscht der Bach.'], 'Wo rauscht der Bach?', 'oben | unten | im Haus', 1)
  ], [
    mb('Das Schiffchen', '⛵', ['{name} baut ein Schiffchen aus Rinde.', 'Ein Blatt wird das Segel.', 'Der Bach trägt das Schiffchen fort.', 'Es schwimmt bis unter die Brücke.'], 'Woraus ist das Segel?', 'aus Papier | aus einem Blatt | aus Stoff', 1),
    mb('Tauwetter', '💧', ['Im Winter schlief der Bach unter dem Eis.', 'Nun scheint die Sonne jeden Tag länger.', 'Das Eis knackt und bricht.', 'Der Bach gluckert wieder.'], 'Wo schlief der Bach im Winter?', 'unter dem Eis | im Wald | im Stall', 0),
    mb('Die Bachstelze', '🐦', ['Am Bach läuft ein kleiner Vogel.', 'Er ist schwarz, weiß und grau.', 'Sein langer Schwanz wippt auf und ab.', 'Das ist die Bachstelze.'], 'Was macht der Schwanz der Bachstelze?', 'Er leuchtet. | Er schläft. | Er wippt.', 2),
    mb('Nasse Füße', '👢', ['Das Kind steigt auf einen Stein im Bach.', 'Der Stein ist glatt und nass.', 'Platsch, da steht ein Fuß im Wasser.', 'Zum Glück hat das Kind Stiefel an.'], 'Was hat das Kind an den Füßen?', 'Sandalen | Stiefel | Socken', 1)
  ], [
    mb('Woher kommt der Bach?', '⛰️', ['Hoch oben am Berg schmilzt der Schnee. Tropfen für Tropfen rinnt das Wasser hinab.', 'Viele kleine Rinnsale fließen zusammen. So wird aus ihnen ein Bach.', 'Der Bach hüpft über Steine und Wurzeln. Er eilt ins Tal hinunter.', 'Unten im Dorf treibt er das Mühlrad an.'], 'Was treibt der Bach im Dorf an?', 'das Mühlrad | die Glocke | das Spinnrad', 0),
    mb('Die Entenmutter', '🦆', ['Im Schilf am Ufer hat die Ente ihr Nest gebaut. Es ist weich gepolstert.', 'Acht Eier liegen darin. Die Ente wärmt sie viele Tage lang.', 'Nur kurz verlässt sie das Nest, um zu fressen. Vorher deckt sie die Eier mit Federn zu.'], 'Womit deckt die Ente ihre Eier zu?', 'mit Laub | mit Federn | mit Gras', 1),
    mb('Der Stein im Bach', '🏞️', ['Mitten im Bach liegt ein großer Stein. Das Wasser fließt links und rechts an ihm vorbei.', 'Im Sommer sonnt sich dort die Libelle. Im Winter trägt der Stein eine Mütze aus Schnee.', 'Jetzt im Frühling ist er nass und glänzt. Eine Bachstelze ruht sich auf ihm aus.'], 'Wer ruht sich im Frühling auf dem Stein aus?', 'die Libelle | die Ente | die Bachstelze', 2),
    mb('Stiefelwetter', '👢', ['Nach dem Tauwetter ist die Wiese am Bach ganz weich. Bei jedem Schritt schmatzt der Boden.', '{name} zieht die Stiefel an und stapft los. In jeder Mulde steht Wasser.', 'Am Abend sind die Stiefel voller Schlamm. Vor der Haustür dürfen sie trocknen.'], 'Wo trocknen die Stiefel am Abend?', 'am Ofen | vor der Haustür | im Bett', 1)
  ]);

  ort({ id: 'wk_fr01c', sheet: 'wk_fr01', name: 'Die Märzenbecher', acc: 'die Märzenbecher', to: 'zu den Märzenbechern', dat: 'den Märzenbechern',
    unlock: 3, color: '#a9b08c', mix: { legen: 3, raus: 4 },
    intro: 'Am Hang stehen die Märzenbecher wie viele kleine weiße Glocken. Ein Hase schaut zu, und ein Zwerg wohnt darunter. Leg Wörter und finde, was nicht dazu passt.',
    outdoor: [
      'Such die ersten Blumen des Jahres. Welche Farben findest du? Pflück sie nicht, schau sie nur an.',
      'Knie dich neben eine kleine Blume. Riecht sie nach etwas?',
      'Such einen Platz, an dem noch altes Laub liegt. Schau vorsichtig darunter: Wächst dort schon etwas Grünes?',
      'Hüpf wie ein Hase über die Wiese: drei kleine Sprünge, dann ein großer.'
    ],
    hands: [
      'Falte aus weißem Papier ein Glöckchen und mal an jede Spitze einen grünen Punkt, wie beim Märzenbecher.',
      'Steck mit einem Erwachsenen eine Blumenzwiebel in einen Topf mit Erde. Gieß sie und warte.',
      'Knete aus Bienenwachs einen kleinen Zwerg mit spitzer Mütze.'
    ],
    bild: 'Eine Gruppe weißer Märzenbecher am Wiesenhang, daneben ein brauner Hase und ein kleiner Zwerg mit roter Mütze.' });
  put('legen', [
    le('Tau', '💧'), le('Ha|se', '🐇'), le('Moos', '🌿'), le('Gras', '🌱'), le('Er|de', '🌍')
  ], [
    le('Blü|te', '🌸'), le('Glo|cke', '🔔'), le('Zwie|bel', '🧅'), le('Knos|pe', '🌱'), le('Wur|zel', '🌿')
  ], [
    le('Früh|ling', '🌷', 'n'), le('Wald|rand', '🌲', 't'), le('Stän|gel', '🌱', 'e'), le('Lich|tung', '☀️', 'k'), le('Zwer|gen|hut', '🧙', 'd')
  ]);
  put('raus', [
    rs('Tulpe Krokus *Hase Rose', 'Die anderen sind Blumen.'),
    rs('weiß gelb blau *weich', 'Die anderen sind Farben.'),
    rs('Hase *Baum Reh Igel', 'Die anderen sind Tiere.'),
    rs('*Mond März April Mai', 'Die anderen sind Monate.'),
    rs('Arm Bein *Hut Hand', 'Die anderen gehören zu deinem Körper.')
  ], [
    rs('Blatt Blüte *Wolke Wurzel', 'Die anderen gehören zu einer Pflanze.'),
    rs('läuten klingen bimmeln *wachsen', 'Die anderen machen einen Klang.'),
    rs('*Meise Hase Reh Fuchs', 'Die anderen haben ein Fell. Die Meise hat Federn.'),
    rs('kalt *warm eisig frostig', 'Die anderen sagen: Es ist kalt.'),
    rs('Zwerg Fee Riese *Lehrer', 'Die anderen sind Märchenwesen.')
  ], [
    rs('Zwiebel Knolle Wurzel *Blüte', 'Die anderen wachsen unter der Erde.'),
    rs('Frühling Sommer *Montag Winter', 'Die anderen sind Jahreszeiten. Der Montag ist ein Wochentag.'),
    rs('sprießen keimen *welken wachsen', 'Bei den anderen wird etwas größer. Was welkt, vergeht.'),
    rs('*Löwenzahn Märzenbecher Schneeglöckchen Maiglöckchen', 'Die anderen tragen weiße Glöckchen. Der Löwenzahn blüht gelb.'),
    rs('Schneeglöckchen Krokus Märzenbecher *Sonnenblume', 'Die anderen blühen ganz früh im Jahr. Die Sonnenblume blüht im Sommer.')
  ]);

  ort({ id: 'wk_fr01d', sheet: 'wk_fr01', name: 'Der Bienenkorb', acc: 'den Bienenkorb', to: 'zum Bienenkorb', dat: 'dem Bienenkorb',
    unlock: 5, color: '#c2a25a', mix: { raetsel: 3, fehler: 4 },
    intro: 'Am Zaun steht der Bienenkorb aus Stroh. An warmen Tagen wagen sich die ersten Bienen hinaus. Löse ihre Rätsel und finde das Quatschwort im Satz.',
    outdoor: [
      'Such eine Blüte, an der eine Biene sitzt. Bleib ruhig stehen und schau ihr zu. Was tut sie?',
      'Summ wie eine Biene und lauf dabei in Schleifen über die Wiese.',
      'Zähl, wie viele verschiedene Blüten du heute schon findest.',
      'Halte dein Gesicht in die Sonne und mach die Augen zu. Spürst du, dass sie schon wärmt?'
    ],
    hands: [
      'Wickle eine dicke Schnur zu einer Schnecke und kleb sie auf: So entsteht ein kleiner Bienenkorb.',
      'Knete aus gelbem Bienenwachs eine Biene. Riech einmal daran.',
      'Mal lauter Sechsecke nebeneinander, bis eine Wabe entsteht.'
    ],
    bild: 'Ein runder Bienenkorb aus Stroh vor einem Holzzaun, kleine Bienen fliegen aus, daneben bunte Frühblüher.' });
  put('raetsel', [
    ra(['Ich bin klein.', 'Ich summe.', 'Ich mache Honig.'], '🐝 Biene, 🐦 Meise, 🐇 Hase', 0),
    ra(['Ich bin süß.', 'Ich bin gelb wie Gold.', 'Die Bienen machen mich.'], '🥛 Milch, 🍯 Honig, 🧀 Käse', 1),
    ra(['Ich bin aus Stroh.', 'Ich bin rund.', 'In mir wohnen Bienen.'], '🎩 Hut, ⚽ Ball, 🧺 Bienenkorb', 2),
    ra(['Ich stehe am Himmel.', 'Ich bin hell und warm.', 'Ich wecke die Bienen.'], '🌙 Mond, ☀️ Sonne, ⭐ Stern', 1)
  ], [
    ra(['Ich bin aus Holz und habe Latten.', 'Ich stehe rund um den Garten.', 'Die Bienen fliegen über mich hinweg.'], '🚪 Tür, 🌉 Brücke, 🏡 Zaun', 2),
    ra(['Ich blühe als eine der Ersten.', 'Ich bin lila, gelb oder weiß.', 'Die Bienen holen bei mir Pollen.'], '🌸 Krokus, 🌻 Sonnenblume, 🍄 Pilz', 0),
    ra(['Ich bin die Größte im Bienenvolk.', 'Ich lege alle Eier.', 'Mein Name klingt nach einer Krone.'], '🐞 Käfer, 👑 Königin, 🦋 Falter', 1),
    ra(['Ich habe sechs Ecken.', 'Ich bin aus Wachs gebaut.', 'In mir lagert der Honig.'], '🍯 Wabe, 🕯️ Kerze, 🧺 Korb', 0)
  ], [
    ra(['Im Winter saßen wir dicht beisammen und wärmten einander.', 'Jetzt lockt uns die Märzsonne hinaus.', 'Wir suchen die ersten Blüten.'], '🐝 Bienen, 🦆 Enten, 🐑 Schafe', 0),
    ra(['Ich bin gelber Staub in der Blüte.', 'Die Biene trägt mich an den Hinterbeinen heim.', 'Ich bin das Futter für die jungen Bienen.'], '🍯 Honig, 🌼 Pollen, 💧 Tau', 1),
    ra(['Ich trage einen Hut mit Schleier.', 'Im Frühling schaue ich nach meinen Völkern.', 'Ich arbeite ruhig, damit keine Biene erschrickt.'], '🧙 Zwerg, 👨‍🍳 Bäcker, 👨‍🌾 Imker', 2),
    ra(['Ich wachse am Bach und trage weiche Kätzchen.', 'Meine Blüten sind das erste Futter im Jahr.', 'Darum lässt man meine Zweige am Baum.'], '🌲 Tanne, 🌳 Weide, 🌹 Rose', 1)
  ]);
  put('fehler', [
    fe('Die Biene summt.', 'Biene', 'Birne', 'Beine'),
    fe('Die Biene macht Honig.', 'Honig', 'Hosen', 'Hunger'),
    fe('Die Sonne ist warm.', 'Sonne', 'Tonne', 'Sahne'),
    fe('Der Korb ist aus Stroh.', 'Stroh', 'Floh', 'Strom'),
    fe('Bienen wohnen im Korb.', 'Korb', 'Kopf', 'Kork')
  ], [
    fe('Die Biene landet auf dem Krokus.', 'Biene', 'Bühne', 'Birne', 'Beine'),
    fe('Der Imker schaut nach seinen Bienen.', 'Imker', 'Eimer', 'Anker', 'Acker'),
    fe('Am Zaun blühen die ersten Tulpen.', 'Tulpen', 'Tuben', 'Lumpen', 'Tupfen'),
    fe('Die Königin legt viele Eier.', 'Eier', 'Eimer', 'Eulen', 'Eisen'),
    fe('Aus Wachs bauen die Bienen Waben.', 'Wachs', 'Lachs', 'Wuchs', 'Dachs')
  ], [
    fe('An warmen Märztagen fliegen die Bienen zum ersten Mal aus.', 'Bienen', 'Bühnen', 'Birnen', 'Bohnen'),
    fe('Der Imker setzt den Hut mit dem Schleier auf.', 'Schleier', 'Schlitten', 'Schleim', 'Schlüssel'),
    fe('Die Weidenkätzchen schenken den Bienen das erste Futter.', 'Futter', 'Gewitter', 'Mutter', 'Kutter'),
    fe('Im Stock halten die Bienen ihre Königin schön warm.', 'Königin', 'Kaninchen', 'Köchin', 'Kusine'),
    fe('Mit ihrem Rüssel saugt die Biene den süßen Nektar.', 'Rüssel', 'Schlüssel', 'Rätsel', 'Sessel')
  ]);

  kap('wk_fr01', 1, 'Der Zwerg unter den Märzenbechern',
    'Am Bach liegt noch ein Rest Schnee. Doch gleich daneben läuten schon die Märzenbecher, ganz leise. {name} beugt sich hinunter und lauscht. Da gähnt jemand unter den weißen Glöckchen. Ein Zwerg mit roter Mütze reibt sich die Augen. „Ist es schon März?“, fragt er. „Dann habe ich viel zu tun. Ich bin Moosbart, und ich wecke den Frühling.“');
  kap('wk_fr01', 2, 'Die Weide wird geweckt',
    'Moosbart klopft mit seinem Stöckchen an den Stamm der Weide. „Aufwachen!“, ruft er. {name} hilft mit und streicht sacht über die Zweige. Da platzen die braunen Hüllen auf, und silberne Kätzchen schauen heraus. Sie sind weich wie das Fell einer kleinen Katze. Schon kommt die erste Biene aus dem Korb geflogen. „Siehst du“, sagt Moosbart, „einer weckt den anderen. So fängt der Frühling an.“');
})(window.L = window.L || {});

/* ---- wk_fr02.js ---- */
/* Lieschen – Wochenkreis Frühling, Woche 02 (wk_fr02). Eigene IIFE; die kleinen Baufunktionen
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
     Woche 2 (8.–14. März) – Die Zugvögel kehren heim: Storch und Nestbau
     ====================================================================== */
  blatt(2, 'Die Zugvögel kehren heim', '#9fae88', {
    thema: 'Storch und Nestbau',
    gruss: 'Die Zugvögel kehren heim! Auf dem Dach klappert der Storch, und überall tragen die Vögel Halme für ihre Nester.',
    vorschau: 'Bald kehren die Zugvögel heim. Der Storch fliegt schon über das weite Meer.',
    spruch: ['Der Storch kommt übers weite Meer,', 'die Schwalbe fliegt ihm hinterher.', 'Sie bauen Nester, fein und rund,', 'und singen froh zu jeder Stund.'],
    fund: { e: '🌾', t: 'Halm vom Nestbau' },
    szene: 'Frühlingstag im Dorf: Sonne und weiße Wolken. Vorn ein Haus mit rotem Dach und einem großen Storchennest, davor ein Kind, eine Frau und eine Henne. Links ein Baum mit Amselnest, darunter ein Rotkehlchen. In der Mitte ein offener Stall mit Kuh und Schwalben auf dem Draht. Hinten der Storch am Teich zwischen Rohrkolben, mit Fröschen.'
  });

  ort({ id: 'wk_fr02a', sheet: 'wk_fr02', name: 'Das Storchennest', acc: 'das Storchennest', to: 'zum Storchennest', dat: 'dem Storchennest',
    unlock: 0, color: '#b8755c', mix: { wer: 3, wortsuche: 3 },
    intro: 'Auf dem roten Dach liegt ein Nest, so groß wie ein Wagenrad. Der Storch ist zurück und klappert vor Freude. Finde heraus, wer gemeint ist, und such die Wörter im Gitter.',
    outdoor: [
      'Schau heute zum Himmel. Fliegen Vögel in einer langen Reihe oder wie ein großes V?',
      'Stell dich auf ein Bein wie ein Storch. Wie lange kannst du so stehen?',
      'Schau dir die Dächer in deiner Nähe an. Wo könnte ein Vogel gut wohnen?',
      'Klatsch mit flachen Händen schnell hintereinander. So ähnlich klingt das Klappern des Storchs.'
    ],
    hands: [
      'Leg aus Stöckchen und Zweigen ein großes, rundes Nest auf den Boden.',
      'Mal einen Storch: weißer Körper, schwarze Flügelspitzen, rote Beine und ein roter Schnabel.',
      'Falte aus einem weißen Blatt einen Vogel, der mit den Flügeln schlagen kann.'
    ],
    bild: 'Ein kleines Haus mit rotem Dach, oben ein großes Storchennest. Davor ein Kind, eine Frau mit weißer Haube und eine Henne.' });
  put('wer', [
    wr('Der Storch ist da. *Er* klappert.', '🐦 Storch, 🐔 Henne', 0),
    wr('Die Henne sieht den Storch. *Sie* gackert.', '🐔 Henne, 🐦 Storch', 0),
    wr('Das Kind ruft den Storch. *Er* landet.', '🧒 Kind, 🐦 Storch', 1),
    wr('Oma hat einen Hut. *Er* ist rot.', '👵 Oma, 👒 Hut', 1),
    wr('Die Oma sieht das Nest. *Es* ist groß.', '👵 Oma, 🌾 Nest', 1)
  ], [
    wr('Der Storch kommt aus Afrika zurück. *Er* war lange fort.', '🐦 Storch, 🌍 Afrika', 0),
    wr('Die Störchin landet neben dem Storch. *Sie* klappert zur Begrüßung.', '🐦 Störchin, 🐦 Storch', 0),
    wr('Die Henne pickt neben dem Haus. *Es* hat ein rotes Dach.', '🐔 Henne, 🏠 Haus', 1),
    wr('Die Oma holt das Fernglas. *Sie* will den Storch sehen.', '👵 Oma, 🔭 Fernglas', 0),
    wr('Das Kind zeigt auf das Dach. *Es* hat den Storch entdeckt.', '🧒 Kind, 🏠 Dach', 0)
  ], [
    wr('Der Storch und die Störchin stehen im Nest. Sie klappern mit den Schnäbeln. Dann putzt *er* ihr das Gefieder.', '🐦 Storch, 🐦 Störchin, 🌾 Nest', 0),
    wr('Auf dem Dach liegt ein altes Nest. Der Storch bessert *es* mit frischen Zweigen aus.', '🏠 Dach, 🌾 Nest, 🐦 Storch', 1),
    wr('Die Henne schaut zum Storch hinauf. *Ihr* ist der große Vogel nicht ganz geheuer.', '🐔 Henne, 🐦 Storch', 0),
    wr('Lange flog die Störchin über das Meer. Nun ist *sie* müde und ruht sich im Nest aus.', '🐦 Störchin, 🌊 Meer', 0),
    wr('Das Kind und die Oma sitzen auf der Bank. Die Oma erzählt vom Storch. *Er* kommt jedes Jahr in dasselbe Nest zurück.', '🧒 Kind, 👵 Oma, 🐦 Storch', 2)
  ]);
  put('wortsuche', [
    su('NEST DACH', '🌾 🏠'),
    su('HUHN HUT', '🐔 👒'),
    su('OMA KIND', '👵 🧒'),
    su('SONNE HAUS', '☀️ 🏡'),
    su('BEIN ROT', '🦵 🔴')
  ], [
    su('STORCH NEST FLUG', '', 6),
    su('HENNE HAHN KÜKEN', '🐔 🐓 🐥'),
    su('DACH HAUS TÜR', '🏠 🏡 🚪'),
    su('MÄRZ WIND WOLKE', '📅 🌬️ ☁️'),
    su('EIER KORN FUTTER', '🥚 🌾 🥣', 6)
  ], [
    su('STORCH AFRIKA MEER', '🐦 🌍 🌊', 6),
    su('FROSCH WURM KÄFER WIESE', '', 6),
    su('FEDERN ZWEIGE MOOS', '', 6),
    su('GIEBEL DACH KAMIN', '', 6),
    su('REISE HEIMAT FLÜGEL', '', 6)
  ]);

  ort({ id: 'wk_fr02b', sheet: 'wk_fr02', name: 'Der Nestbau', acc: 'den Nestbau', to: 'zum Nestbau', dat: 'dem Nestbau',
    unlock: 1, color: '#8f9a6a', mix: { folge: 3, wortfamilie: 3 },
    intro: 'Im Baum hat die Amsel ihr Nest gebaut, und das Rotkehlchen sammelt noch Halme. Bring die Sätze in die richtige Reihenfolge und sammle die Wörter einer Familie.',
    outdoor: [
      'Such draußen Dinge, aus denen ein Vogel ein Nest bauen könnte: Halme, Moos, kleine Zweige.',
      'Leg etwas Moos und ein paar trockene Halme auf eine Hecke. Schau in den nächsten Tagen, ob sie jemand holt.',
      'Hör am frühen Morgen zu, wer schon singt. Die Amsel singt oft als Erste.',
      'Schau in die Bäume, die noch kahl sind. Kannst du ein Nest entdecken? Geh nicht zu nah heran.'
    ],
    hands: [
      'Forme aus Ton oder Knete eine kleine Nestschale und leg drei Kugeln als Eier hinein.',
      'Flicht drei lange Grashalme zu einem Zopf.',
      'Mal ein Nest mit vielen braunen, gebogenen Strichen, bis es ganz dicht ist.'
    ],
    bild: 'Ein Laubbaum mit einem Nest, auf dem eine Amsel brütet. Darunter ein Rotkehlchen, eine zweite Amsel und ein kleiner Vorrat aus Körnern.' });
  put('folge', [
    fo('Die Amsel holt Gras.', 'Sie baut ein Nest.', 'Sie legt Eier hinein.'),
    fo('Das Ei liegt im Nest.', 'Es knackt.', 'Ein Küken schaut heraus.'),
    fo('Der Vogel sucht Moos.', 'Er fliegt zum Baum.', 'Er legt das Moos ins Nest.'),
    fo('Es regnet.', 'Ein Wurm kommt heraus.', 'Die Amsel pickt ihn auf.'),
    fo('Das Küken hat Hunger.', 'Es piept laut.', 'Die Mutter bringt einen Wurm.')
  ], [
    fo('Die Amsel sucht einen guten Platz im Baum.', 'Sie trägt Halme und Zweige herbei.', 'Mit feuchter Erde klebt sie alles fest.', 'Zuletzt polstert sie das Nest mit Moos.'),
    fo('Das Kind legt Wolle auf die Hecke.', 'Ein Rotkehlchen sieht die Wolle.', 'Es zupft ein Stück davon ab.', 'Damit fliegt es zu seinem Nest.'),
    fo('Vier Eier liegen im Nest.', 'Die Amsel wärmt sie viele Tage lang.', 'Dann schlüpfen die Küken.', 'Die Eltern füttern sie fleißig.'),
    fo('Ein Zweig fällt aus dem Nest.', 'Die Amsel fliegt hinunter.', 'Sie hebt den Zweig mit dem Schnabel auf.', 'Dann baut sie ihn wieder ein.'),
    fo('Am Morgen ist es noch dunkel.', 'Die Amsel singt als Erste.', 'Dann stimmen die anderen Vögel ein.', 'Zuletzt geht die Sonne auf.')
  ], [
    fo('Im März kehren viele Vögel aus dem Süden heim.', 'Jedes Paar sucht sich einen Platz für sein Nest.', 'Tagelang tragen sie Halme, Moos und Federn zusammen.', 'Wenn das Nest fertig ist, legt das Weibchen die Eier.', 'Dann beginnt die lange, stille Zeit des Brütens.'),
    fo('Das Rotkehlchen singt schon, als es noch dunkel ist.', 'Als es hell wird, sucht es auf dem Boden nach Futter.', 'Unter dem alten Laub findet es einen Käfer.', 'Damit fliegt es zurück in die dichte Hecke.'),
    fo('In der Nacht schüttelt ein Sturm den Baum.', 'Am Morgen hängt das halbe Nest schief.', 'Die Amsel betrachtet den Schaden.', 'Geduldig flickt sie das Nest mit neuen Halmen.'),
    fo('Die Küken sind aus dem Ei geschlüpft.', 'Sie sind noch nackt und blind.', 'Nach einigen Tagen wachsen ihnen Federn.', 'Bald sitzen sie am Nestrand und schauen in die Welt.'),
    fo('Die Kinder stellen im Garten einen Korb mit Wollresten auf.', 'Darin liegen Flocken, Moos und kleine Federn.', 'Bald kommt eine Meise und bedient sich.', 'Am Abend ist der Korb fast leer.')
  ]);
  put('wortfamilie', [
    wm('nest', 'Nest Nester *Nase', '🌾'),
    wm('flieg', 'fliegen Fliege *Flasche'),
    wm('sing', 'singen Singvogel *Sand', '🎶'),
    wm('haus', 'Haus Vogelhaus *Hase', '🏡'),
    wm('feder', 'Feder Federn *Felder')
  ], [
    wm('bau', 'bauen Nestbau Baumeister *Baum'),
    wm('brut', 'brüten Brut Brutzeit *Brot', '🥚'),
    wm('zweig', 'Zweig Zweige Zweiglein *Zwerg', '🌿'),
    wm('flug', 'Flug Flügel Abflug *Fluss'),
    wm('wärm', 'wärmen warm Wärme *Wurm', '☀️')
  ], [
    wm('heim', 'Heimat Heimweg heimkehren daheim *Helm *Hemd', '🏡'),
    wm('nest', 'Nest Nesthocker Vogelnest Storchennest *Nessel *Westen', '🌾'),
    wm('feder', 'Feder Federkleid Schwanzfeder federleicht *Fieber *Felder'),
    wm('flieg', 'fliegen Fliege Flieger fliegt *Flieder *Fliese'),
    wm('klapper', 'klappern Klapperstorch Geklapper klappert *Kloster *Klammer', '🐦')
  ]);

  ort({ id: 'wk_fr02c', sheet: 'wk_fr02', name: 'Die Schwalben am Stall', acc: 'die Schwalben am Stall', to: 'zu den Schwalben am Stall', dat: 'den Schwalben am Stall',
    unlock: 3, color: '#a5815a', mix: { dialog: 3, silben: 4 },
    intro: 'Im offenen Stall steht die Kuh im warmen Heu. Draußen auf dem Draht sitzen die ersten Schwalben und zwitschern. Hör, wer was sagt, und leg die Silben zu Wörtern.',
    outdoor: [
      'Schau, ob irgendwo Vögel auf einer Leitung oder einem Zaun sitzen. Wie viele sind es?',
      'Lauf über die Wiese und schwing die Arme wie Flügel. Mal hoch, mal ganz tief wie eine Schwalbe.',
      'Such eine Stelle mit feuchter Erde. Daraus bauen Schwalben ihre Nester.',
      'Riech an Heu oder trockenem Gras. Wonach duftet es?'
    ],
    hands: [
      'Knete aus feuchter Erde oder Ton kleine Kügelchen und setz sie zu einer Schale zusammen, wie ein Schwalbennest.',
      'Schneid aus dunklem Papier eine Schwalbe mit gegabeltem Schwanz aus.',
      'Spann einen Faden zwischen zwei Stühle und häng kleine Papiervögel daran.'
    ],
    bild: 'Ein offener Holzstall mit einer Kuh im Heu, auf einem Draht davor sitzt eine Reihe Schwalben, daneben ein Heuhaufen.' });
  put('dialog', [
    dg('🧒 Kind, 🐄 Kuh', 0, 'Hier ist Heu für dich.', 1, 'Muh, danke!'),
    dg('👨‍🌾 Bauer, 🐦 Schwalbe', 0, 'Willkommen zurück!', 1, 'Ich baue wieder unter deinem Dach.'),
    dg('🐄 Kuh, 🐮 Kalb', 1, 'Mama, wer fliegt da?', 0, 'Das ist die Schwalbe.'),
    dg('🧒 Kind, 👵 Oma', 0, 'Oma, ich sehe eine Schwalbe!', 1, 'Dann wird es bald warm.'),
    dg('🐦 Schwalbe, 🐄 Kuh', 1, 'Muh! Du bist ja wieder da!', 0, 'Ja, ich war im Süden.')
  ], [
    dg('🐦 Schwalbe, 🐄 Kuh', 0, 'Darf ich wieder in deinem Stall wohnen?', 1, 'Gern, hier ist es warm und trocken.', 0, 'Dann baue ich mein Nest über deiner Krippe.'),
    dg('🧒 Kind, 👨‍🌾 Bauer', 0, 'Warum ist das Stallfenster offen?', 1, 'Damit die Schwalben hinein können.', 0, 'Dann lasse ich es auch offen.'),
    dg('🐦 Schwalbe, 🐦 Spatz', 1, 'Wo warst du den ganzen Winter?', 0, 'Ich war weit weg in Afrika.', 1, 'Ich bin hiergeblieben und habe gefroren.'),
    dg('🐄 Kuh, 🐮 Kalb', 1, 'Was baut die Schwalbe da oben?', 0, 'Ein Nest aus Lehm und Halmen, mein Kleines.', 1, 'Dann bekommen wir bald Nachbarn!'),
    dg('🧒 Kind, 🐦 Schwalbe', 0, 'Warum fliegst du so tief?', 1, 'Ich fange Mücken über der Wiese.', 0, 'Dann lass es dir schmecken!')
  ], [
    dg('🧒 Kind, 👨‍🌾 Bauer', 0, 'Woher wissen die Schwalben den Weg zurück?', 1, 'Sie merken sich die Sonne, die Berge und die Flüsse.', 0, 'Und sie finden wirklich unseren Stall wieder?', 1, 'Ja, jedes Jahr dasselbe Nest über der Tür.'),
    dg('🐦 Schwalbe, 🐄 Kuh', 0, 'Ich brauche feuchten Lehm für mein Nest.', 1, 'Am Bach ist die Erde ganz weich.', 0, 'Danke, dort hole ich mir Klümpchen um Klümpchen.'),
    dg('🐮 Kalb, 🐦 Schwalbe, 🐄 Kuh', 0, 'Warum ist dein Schwanz hinten gespalten?', 1, 'Damit lenke ich im Flug wie mit einem Steuer.', 2, 'Und jetzt komm, mein Kleines, es ist Zeit zum Trinken.'),
    dg('🧒 Kind, 👵 Oma', 1, 'Früher hat man gesagt: Schwalben am Haus bringen Glück.', 0, 'Dann haben wir dieses Jahr viel Glück.', 1, 'Ja, schon drei Paare sitzen auf dem Draht.', 0, 'Morgen zähle ich gleich noch einmal nach.'),
    dg('🐦 Schwalbe, 🐦 Spatz', 1, 'Warum ziehst du jeden Herbst so weit fort?', 0, 'Im Winter gibt es hier keine Mücken für mich.', 1, 'Ich esse Körner, die finde ich immer.', 0, 'Darum darfst du bleiben, und ich muss reisen.')
  ]);
  put('silben', [
    si('Schwal|be', '🐦'), si('Kü|he', '🐄'), si('Mü|cke', '🦟'), si('Kat|ze', '🐱'), si('Rin|der', '🐂')
  ], [
    si('Stall|tür', '🚪'), si('Heu|hau|fen', '🌾'), si('Flü|gel', '🐦'), si('Kälb|chen', '🐮'), si('Schwal|ben|nest', '🐦')
  ], [
    si('Mehl|schwal|be', '🐦', 'ka'), si('Fut|ter|krip|pe', '🐄', 'te'), si('Rauch|schwal|be', '🐦', 'mi'), si('Stall|la|ter|ne', '🏮', 'bo'), si('Mü|cken|schwarm', '🦟', 'ri')
  ]);

  ort({ id: 'wk_fr02d', sheet: 'wk_fr02', name: 'Die Froschwiese', acc: 'die Froschwiese', to: 'zur Froschwiese', dat: 'der Froschwiese',
    unlock: 5, color: '#7d9d86', mix: { vers: 3, blitz: 3 },
    intro: 'Hinten am Teich stakst der Storch durch die nasse Wiese. Zwischen den Rohrkolben quaken die Frösche. Find die Reimwörter und schau ganz schnell und genau hin.',
    outdoor: [
      'Geh langsam wie ein Storch: Hebe die Knie ganz hoch und setz die Füße vorsichtig auf.',
      'Horch mit einem Erwachsenen an einem Teich. Quakt schon ein Frosch?',
      'Such auf einer nassen Wiese nach Spuren. Wer ist hier gelaufen?',
      'Spring wie ein Frosch: in die Hocke, und dann hoch und weit!'
    ],
    hands: [
      'Falte aus grünem Papier einen Frosch. Drück hinten drauf, dann hüpft er.',
      'Mal einen Teich mit Rohrkolben: lange grüne Stiele und oben ein brauner Kolben.',
      'Forme aus Knete einen Frosch mit dicken Augen und breitem Mund.'
    ],
    bild: 'Ein Storch steht auf langen Beinen in einem blauen Teich, rundherum Rohrkolben, zwei grüne Frösche am Ufer und ein Weg.' });
  put('vers', [
    ve(['Ein Frosch, ein Frosch', 'sitzt auf dem Stein.', 'Er ist so grün', 'und ist so _.'], 'klein', 'groß', 'Bein'),
    ve(['Im Teich, im Teich,', 'da quakt es _.'], 'gleich', 'laut', 'weich'),
    ve(['Der Storch kommt her', 'weit über das _.'], 'Meer', 'Land', 'Bär'),
    ve(['Der Frosch im Gras', 'macht uns viel _.'], 'Spaß', 'Freude', 'Glas'),
    ve(['Wer klappert dort', 'auf unserm Dach?', 'Der Storch ist da,', 'nun bin ich _.'], 'wach', 'froh', 'Bach')
  ], [
    ve(['Es quakt im Teich', 'bei Tag und Nacht.', 'Der Frosch ist froh,', 'die Sonne _.'], 'lacht', 'scheint', 'Schacht'),
    ve(['Der Storch steht da', 'auf einem Bein', 'und schaut ins Wasser', 'tief _.'], 'hinein', 'herunter', 'Schwein'),
    ve(['Die Wiese ist nass,', 'das Gras ist grün,', 'die ersten Blumen', 'fangen an zu _.'], 'blühn', 'wachsen', 'ziehn'),
    ve(['Im Schilf, da raschelt', 'leis der Wind.', 'Die Frösche quaken', 'laut und _.'], 'geschwind', 'lustig', 'Kind'),
    ve(['Klapper, klapper,', 'Storchenmann,', 'zeig uns, wie man', 'klappern _!'], 'kann', 'soll', 'Mann')
  ], [
    ve(['Weit flog der Storch', 'übers Meer und Land.', 'Nun ist er zurück,', 'wo sein Nest _.'], 'stand', 'war', 'Hand'),
    ve(['Die Frösche erwachen', 'im kühlen Grund.', 'Sie quaken und singen', 'mit breitem _.'], 'Mund', 'Maul', 'Hund'),
    ve(['Die Schwalbe schießt', 'im Bogen hin und her.', 'Sie fängt die Mücken', 'und freut sich _.'], 'sehr', 'viel', 'Meer'),
    ve(['Im Graben glänzt', 'der Froschlaich hell,', 'bald schwimmen Quappen', 'dort klein und _.'], 'schnell', 'flink', 'Fell'),
    ve(['Die Wiese glänzt', 'im Morgentau,', 'der Himmel ist', 'so weit und _.'], 'blau', 'hell', 'Frau')
  ]);
  put('blitz', [
    bl('Gras', 'Glas', 'Gas'), bl('Wiese', 'Riese', 'Wiege'), bl('Schilf', 'Schiff', 'Schild'), bl('Teich', 'Deich', 'Teig'), bl('Bein', 'Wein', 'Bahn')
  ], [
    bl('Kröte', 'Krone', 'Flöte'), bl('Graben', 'Gaben', 'Raben'), bl('hüpfen', 'hupen', 'zupfen'), bl('Schnabel', 'Schnalle', 'Schaufel'), bl('Storch', 'Strauch', 'Stroh')
  ], [
    bl('Froschlaich', 'Froschkönig', 'Froschteich'), bl('Storchennest', 'Storchenbein', 'Starennest'), bl('Rohrkolben', 'Rohrdommel', 'Rohrspatz'),
    bl('Wasserläufer', 'Wasserkäfer', 'Wasserfälle'), bl('Sumpfwiese', 'Sumpfweide', 'Sommerwiese')
  ]);

  kap('wk_fr02', 1, 'Der Storch kommt heim',
    'Moosbart sitzt auf dem Gartenzaun und schaut in den Himmel. „Heute kommt er“, sagt er zu {name}. „Ich spüre es in meinem Bart.“ Lange ist nur Blau zu sehen. Dann taucht weit hinten ein weißer Punkt auf. Er wird größer und größer, bis man die langen Beine sieht. Der Storch kreist einmal über dem Dorf und landet sanft in seinem Nest. Er wirft den Kopf zurück und klappert, dass es über alle Dächer schallt. „Willkommen daheim“, flüstert Moosbart.');
  kap('wk_fr02', 2, 'Wolle für die Nester',
    'Überall wird jetzt gebaut. Die Amsel trägt Halme in den Baum, und die Schwalben holen Lehm vom Bach. „Was können wir schenken?“, fragt {name}. Moosbart zieht ein Knäuel aus seiner Manteltasche. Zusammen zupfen sie weiche Fäden ab und legen sie auf die Hecke. Kaum sind sie zurückgetreten, kommt schon ein Rotkehlchen. Es nimmt einen Faden in den Schnabel und fliegt davon. Am Abend ist die Hecke leer, und irgendwo im Garten liegt ein Nest mit einem bunten Polster.');
})(window.L = window.L || {});

/* ---- wk_fr03.js ---- */
/* Lieschen – Wochenkreis Frühling, Woche 03 (wk_fr03). Eigene IIFE; die kleinen Baufunktionen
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
     Woche 3 (15.–21. März) – Pflügen und Säen
     ====================================================================== */
  blatt(3, 'Pflügen und Säen', '#a98a64', {
    thema: 'Pflügen und Säen',
    gruss: 'Der Acker wird wach! Das Pferd zieht den Pflug, der Sämann streut das Korn, und die Vogelscheuche hält Wache.',
    vorschau: 'Bald zieht das Pferd den Pflug über den Acker. Dann wird gesät.',
    spruch: ['Erde, nimm das Korn in Hut,', 'Sonne, mach es warm und gut,', 'Regen, tränk es sacht und lind,', 'wachse, Korn, geschwind, geschwind!'],
    fund: { e: '🌱', t: 'Erster Keimling' },
    szene: 'Klarer Märztag auf den Feldern, Sonne und weiße Wolken, ein Baum mit ersten Knospen. Unten ein Bauer mit Strohhut, der Pferd und Pflug über den braunen Acker führt. In der Mitte ein Acker mit Reihen junger Saat, Krähen und ein Hase. Rechts der Sämann mit einem Kind, einem Saatsack und einem kleinen Schuppen. Oben eine Vogelscheuche mit Hut und blauem Mantel, auf ihrem Arm sitzt eine Krähe.'
  });

  ort({ id: 'wk_fr03a', sheet: 'wk_fr03', name: 'Der Pflug', acc: 'den Pflug', to: 'zum Pflug', dat: 'dem Pflug',
    unlock: 0, color: '#8a6446', mix: { puzzle: 4, weg: 3 },
    intro: 'Das Pferd zieht, der Bauer führt, und hinter dem Pflug glänzt die frische, braune Erde. Leg die Wörter zu Sätzen und finde den richtigen Weg über die Felder.',
    outdoor: [
      'Such ein Stück Erde, das gerade umgegraben wurde. Riech daran. Wie duftet sie?',
      'Zieh mit einem Stock eine lange, gerade Linie in den Sand oder in die Erde. Das ist deine Furche.',
      'Lauf eine Furche entlang und setz dabei einen Fuß genau vor den anderen.',
      'Heb eine Handvoll Erde auf. Ist sie krümelig, klebrig oder trocken?'
    ],
    hands: [
      'Zieh mit einer Gabel Rillen in eine Schale voll Erde oder Sand, wie ein kleiner Pflug.',
      'Mal einen Acker mit braunen Streifen, die alle in dieselbe Richtung laufen.',
      'Forme aus Knete ein Pferd und einen Pflug und lass es über ein Brett ziehen.'
    ],
    bild: 'Ein Bauer mit Strohhut geht hinter einem Pflug, den ein braunes Pferd über den Acker zieht. Dahinter ein Baum und ein Haus.' });
  put('puzzle', [
    pz('Das Pferd | zieht | den Pflug.'),
    pz('Der Bauer | geht | hinterher.'),
    pz('Die Erde | ist | braun.'),
    pz('Ein Wurm | kriecht | heraus.'),
    pz('Die Krähe | sucht | Futter.')
  ], [
    pz('Der Bauer | führt | das Pferd | am Zügel.'),
    pz('Die Pflugschar | schneidet | tief | in die Erde.'),
    pz('Die Erde | riecht | nach | Frühling.'),
    pz('Ein Regenwurm | kriecht | schnell | ins Dunkle.'),
    pz('Das Pferd | bekommt | eine Handvoll | Hafer.')
  ], [
    pz('Langsam | zieht | das starke Pferd | den Pflug | über den Acker.'),
    pz('Der Bauer | hält | den Pflug | mit beiden Händen | fest.'),
    pz('Hinter dem Pflug | liegen | die Schollen | in langen | Reihen.'),
    pz('Eine Schar Krähen | pickt | die Würmer | aus der | dunklen Erde.'),
    pz('Am Mittag | rasten | Bauer und Pferd | unter dem | alten Baum.')
  ]);
  put('weg', [
    wg('Geh zum Pferd. Dann geh zum Haus.', '🐴 Pferd, 🌳 Baum, 🏠 Haus, 🌾 Feld', 'Pferd, Haus'),
    wg('Geh zum Baum. Dann geh zum Bach.', '🌳 Baum, 🏞️ Bach, 🐄 Kuh, 🏠 Haus', 'Baum, Bach'),
    wg('Geh erst zum Tor. Dann geh zum Stall.', '🚪 Tor, 🐴 Stall, 🌳 Baum, 🌾 Acker', 'Tor, Stall'),
    wg('Geh zum Brunnen. Dann geh zum Feld.', '⛲ Brunnen, 🌾 Feld, 🏠 Haus, 🌲 Wald', 'Brunnen, Feld'),
    wg('Geh zur Bank. Dann geh zum Hahn.', '🪑 Bank, 🚪 Tor, 🐓 Hahn, 🌳 Baum', 'Bank, Hahn')
  ], [
    wg('Geh erst zum Stall, dann zum Brunnen und dann aufs Feld.', '🐴 Stall, ⛲ Brunnen, 🌾 Feld, 🏠 Haus, 🌳 Baum', 'Stall, Brunnen, Feld'),
    wg('Das Pferd hat Durst. Führ es zum Bach. Danach geht es zur Wiese und dann zurück in den Stall.', '🏞️ Bach, 🌼 Wiese, 🐴 Stall, 🌲 Wald, 🏠 Haus', 'Bach, Wiese, Stall'),
    wg('Lauf zuerst zur Linde. Von dort gehst du zum Acker und dann zum Haus.', '🌳 Linde, 🌾 Acker, 🏠 Haus, 🐔 Hühner, ⛲ Brunnen', 'Linde, Acker, Haus'),
    wg('Hol am Haus ein Brot. Bring es dem Bauern auf den Acker. Geh danach zum Bach.', '🏠 Haus, 🌾 Acker, 🏞️ Bach, 🌳 Baum, 🐴 Stall', 'Haus, Acker, Bach'),
    wg('Geh zuerst zum Tor. Dann lauf zum Hasen und zuletzt zum Baum.', '🚪 Tor, 🐇 Hasen, 🌳 Baum, 🐦 Krähe, 🏠 Haus', 'Tor, Hasen, Baum')
  ], [
    wg('Bevor du zum Acker gehst, hol am Brunnen Wasser für das Pferd. Zuletzt bringst du den leeren Eimer in den Stall.', '🌾 Acker, ⛲ Brunnen, 🐴 Stall, 🏠 Haus, 🌳 Baum', 'Brunnen, Acker, Stall'),
    wg('Der Bauer pflügt heute das große Feld, nicht den kleinen Garten. Geh zu ihm hin. Danach holst du am Haus den Korb und bringst ihn zur Bank.', '🌾 Feld, 🌻 Garten, 🏠 Haus, 🪑 Bank, 🌳 Baum', 'Feld, Haus, Bank'),
    wg('Zuerst führt der Bauer das Pferd zum Bach. Nach dem Trinken gehen beide zum Acker. Am Abend rasten sie kurz am Baum und kehren dann in den Stall zurück.', '🏞️ Bach, 🌾 Acker, 🌳 Baum, 🐴 Stall, 🏠 Haus, ⛲ Brunnen', 'Bach, Acker, Baum, Stall'),
    wg('Die Krähe fliegt vom Baum aufs Feld. Danach setzt sie sich auf das Tor und schließlich auf das Dach.', '🌳 Baum, 🌾 Feld, 🚪 Tor, 🏠 Dach, ⛲ Brunnen', 'Baum, Feld, Tor, Dach'),
    wg('Der Hase hoppelt nicht über den Acker. Er läuft erst zur Hecke, dann um den Brunnen herum und zuletzt in den Wald.', '🌾 Acker, 🌳 Hecke, ⛲ Brunnen, 🌲 Wald, 🏠 Haus', 'Hecke, Brunnen, Wald')
  ]);

  ort({ id: 'wk_fr03b', sheet: 'wk_fr03', name: 'Der Acker', acc: 'den Acker', to: 'zum Acker', dat: 'dem Acker',
    unlock: 1, color: '#9b7a52', mix: { sortier: 3, genau: 4 },
    intro: 'Auf dem Acker wachsen die ersten grünen Spitzen in langen Reihen. Die Krähen schauen zu, und am Rand sitzt ein Hase. Sortier die Wörter in die Körbe und lies ganz genau.',
    outdoor: [
      'Schau dir einen Acker oder ein Beet an. Siehst du schon grüne Spitzen in Reihen?',
      'Hör den Krähen zu. Wie klingt ihr Ruf? Mach ihn einmal leise nach.',
      'Such die Spuren eines Hasen oder eines Vogels in weicher Erde.',
      'Zähl beim Spaziergang, wie viele verschiedene Felder du siehst. Haben sie verschiedene Farben?'
    ],
    hands: [
      'Leg auf einem Teller mit feuchter Watte Kressesamen in eine Reihe. Gieß jeden Tag ein wenig.',
      'Mal einen Acker mit vielen kleinen grünen Strichen in Reihen.',
      'Leg aus Linsen, Erbsen und Bohnen ein Muster auf den Tisch.'
    ],
    bild: 'Ein brauner Acker mit Reihen junger, grüner Saat. Zwei Krähen stehen dazwischen, am Rand sitzt ein Hase vor einem kleinen Holzhaus.' });
  put('sortier', [
    so('🌾 Korn, 🐦 Vogel', 'Hafer, Roggen, Weizen | Krähe, Amsel, Lerche'),
    so('🐾 Tier, 🧰 Werkzeug', 'Pferd, Hase, Kuh | Rechen, Spaten, Hacke'),
    so('☁️ Himmel, 🌍 Erde', 'Sonne, Wolke, Lerche | Wurm, Wurzel, Maulwurf'),
    so('🏠 im Haus, 🌾 auf dem Feld', 'Tisch, Bett, Ofen | Furche, Scholle, Saat'),
    so('🌱 Pflanze, 🐾 Tier', 'Klee, Gras, Hafer | Hase, Wurm, Maus')
  ], [
    so('🌱 Frühling, 🍂 Herbst', 'Märzenbecher, Krokus, Storch | Kürbis, Kastanie, Drachen'),
    so('🐦 Zugvogel, 🏡 bleibt hier', 'Storch, Schwalbe, Kuckuck | Amsel, Spatz, Meise'),
    so('🐴 Pferd, 🐄 Kuh', 'wiehern, Hufeisen, Mähne | muhen, Euter, Kalb'),
    so('🌾 Getreide, 🥕 Gemüse', 'Weizen, Roggen, Gerste | Möhre, Erbse, Zwiebel'),
    so('💧 nass, ☀️ trocken', 'Pfütze, Regen, Tau | Staub, Sand, Stroh')
  ], [
    so('🌍 in der Erde, 🌾 auf dem Acker, ☁️ in der Luft', 'Regenwurm, Maulwurf, Wurzel | Pflug, Hase, Furche | Lerche, Bussard, Wolke'),
    so('🌱 Frühling, ☀️ Sommer, 🍂 Herbst', 'Aussaat, Krokus, Storch | Heuernte, Glühwürmchen, Erdbeeren | Apfelernte, Kartoffelfeuer, Drachen'),
    so('🌾 Getreide, 🥕 Gemüse, 🌼 Blume', 'Hafer, Gerste, Dinkel | Kohl, Rettich, Lauch | Krokus, Tulpe, Veilchen'),
    so('🌍 Erde, 💧 Wasser, 🔥 Feuer', 'Acker, Scholle, Furche | Regen, Brunnen, Bach | Funke, Glut, Flamme'),
    so('🐾 läuft, 🐦 fliegt, 🐌 kriecht', 'Pferd, Hase, Fuchs | Krähe, Lerche, Taube | Regenwurm, Schnecke, Raupe')
  ]);
  put('genau', [
    gn('Das Pferd zieht den Pflug.', 'Das Pferd zieht den Pflog.', 'Das Pfund zieht den Pflug.'),
    gn('Der Wurm ist in der Erde.', 'Der Turm ist in der Erde.', 'Der Wurm ist in der Ebde.'),
    gn('Die Krähe pickt Körner.', 'Die Kräne pickt Körner.', 'Die Krähe pickt Körper.'),
    gn('Der Hase sitzt im Gras.', 'Der Hase sitzt im Glas.', 'Der Hose sitzt im Gras.'),
    gn('Wir säen das Korn.', 'Wir säen das Horn.', 'Wir sägen das Korn.')
  ], [
    gn('Der Bauer pflügt den Acker.', 'Der Bauer pflückt den Acker.', 'Der Bauer pflügt den Ocker.'),
    gn('Die Furche ist lang und gerade.', 'Die Furche ist lang und gerede.', 'Die Fusche ist lang und gerade.'),
    gn('Ein Regenwurm lockert die Erde.', 'Ein Regenwurm lockt die Erde.', 'Ein Regenturm lockert die Erde.'),
    gn('Die Krähen folgen dem Pflug.', 'Die Krähen folgen dem Flug.', 'Die Kähne folgen dem Pflug.'),
    gn('Der Hase versteckt sich am Feldrand.', 'Der Hase versteckt sich am Geldrand.', 'Der Hase verschreckt sich am Feldrand.')
  ], [
    gn('Das Pferd schnaubt und stampft mit dem Huf.', 'Das Pferd schraubt und stampft mit dem Huf.', 'Das Pferd schnaubt und stempelt mit dem Huf.'),
    gn('Auf dem frisch gepflügten Acker glänzen die Schollen.', 'Auf dem frisch gepflückten Acker glänzen die Schollen.', 'Auf dem frisch gepflügten Acker glänzen die Stollen.'),
    gn('Die Feldlerche steigt singend in den Himmel.', 'Die Feldlerche steigt springend in den Himmel.', 'Die Feldlärche steigt singend in den Himmel.'),
    gn('Der Bauer wendet am Ende des Feldes das Pferd.', 'Der Bauer wendet am Ende des Feldes das Pfand.', 'Der Bauer wandert am Ende des Feldes das Pferd.'),
    gn('Im Frühjahr wird der Boden locker und weich.', 'Im Frühjahr wird der Boden lockig und weich.', 'Im Frühjahr wird der Bogen locker und weich.')
  ]);

  ort({ id: 'wk_fr03c', sheet: 'wk_fr03', name: 'Der Sämann', acc: 'den Sämann', to: 'zum Sämann', dat: 'dem Sämann',
    unlock: 3, color: '#b39a6a', mix: { brief: 2, kompo: 4 },
    intro: 'Neben dem Schuppen steht der Sämann mit seinem großen Saatsack, und ein Kind darf helfen. Lies die Briefe vom Feld und setz aus kleinen Wörtern lange Wörter zusammen.',
    outdoor: [
      'Geh mit großen, ruhigen Schritten über eine Wiese, so wie ein Sämann über den Acker.',
      'Wirf eine Handvoll Sand oder Blätter in einem weiten Bogen. Wie weit verteilt es sich?',
      'Säe mit einem Erwachsenen ein paar Samen in ein Beet oder einen Topf. Merk dir, wo sie liegen.',
      'Schau dir einen Samen ganz genau an. Ist er rund, flach, glatt oder runzlig?'
    ],
    hands: [
      'Näh oder kleb aus einem alten Tuch ein kleines Säckchen für Samen.',
      'Füll Erde in einen Eierkarton und leg in jedes Fach ein Samenkorn.',
      'Mal den Sämann mit weitem Schwung: Der Arm ist ein großer Bogen, und viele Punkte fliegen heraus.'
    ],
    bild: 'Der Sämann mit Strohhut und ein Kind stehen neben einem dicken Saatsack vor einem Holzschuppen am Feldrand.' });
  put('brief', [
    br('Der Sämann', 'Liebes Kind, morgen säe ich Hafer. Bring bitte einen Korb mit. Dein Sämann', fr('Was sät der Sämann?', 'Hafer | Mais | Reis', 0)),
    br('Das Pferd', 'Hallo! Ich ziehe heute den Pflug. Danach möchte ich eine Möhre. Dein Pferd', fr('Was möchte das Pferd?', 'eine Möhre | einen Apfel | ein Ei', 0)),
    br('Die Krähe', 'Kra, kra! Ich sitze auf dem Baum. Ich warte auf die Körner. Deine Krähe', fr('Wo sitzt die Krähe?', 'auf dem Dach | auf dem Baum | im Nest', 1)),
    br('Moosbart', 'Liebes Kind, heute ist es warm. Die Erde ist weich. Komm aufs Feld! Dein Moosbart', fr('Wie ist die Erde?', 'hart | weich | heiß', 1)),
    br('Oma', 'Liebes Kind, ich backe Brot. Das Mehl ist vom Feld. Komm bald! Deine Oma', fr('Was backt Oma?', 'Kuchen | Brot | Brei', 1))
  ], [
    br('Der Sämann', 'Liebes Kind, heute Morgen habe ich das Feld eingesät. Die Körner liegen jetzt in der Erde. Kannst du morgen mit dem Rechen kommen? Wir decken sie gut zu. Viele Grüße, dein Sämann',
      fr('Was liegt jetzt in der Erde?', 'die Körner | die Steine | die Rüben', 0), fr('Was soll das Kind mitbringen?', 'eine Gießkanne | einen Rechen | einen Eimer', 1)),
    br('Die Lerche', 'Hallo von oben! Ich singe hoch über dem Acker. Von hier sehe ich den Bauern und sein Pferd. Mein Nest liegt gut versteckt in einer Furche. Deine Lerche',
      fr('Wo liegt das Nest der Lerche?', 'im Baum | in einer Furche | auf dem Dach', 1), fr('Wen sieht die Lerche?', 'den Bauern und sein Pferd | den Müller und seinen Esel | die Kuh im Stall', 0)),
    br('Das Pferd', 'Lieber Freund, heute war ein langer Tag. Ich habe den Pflug über das ganze Feld gezogen. Jetzt bin ich müde. Bringst du mir Wasser und ein wenig Hafer? Dein Pferd',
      fr('Warum ist das Pferd müde?', 'Es stand im Regen. | Es hat den Pflug gezogen. | Es hat schlecht geschlafen.', 1), fr('Was wünscht sich das Pferd?', 'Wasser und Hafer | Milch und Brot | Heu und Salz', 0)),
    br('Moosbart', 'Liebes Kind, die Bäuerin hat mir ein Säckchen Bohnen geschenkt. Wir wollen sie zusammen in den Garten legen. Ich warte am Zaun auf dich, gleich nach dem Mittag. Dein Moosbart',
      fr('Was hat Moosbart geschenkt bekommen?', 'Erbsen | Bohnen | Nüsse', 1), fr('Wann wartet Moosbart am Zaun?', 'am Morgen | nach dem Mittag | in der Nacht', 1)),
    br('Die Bäuerin', 'Liebes Kind, morgen säen wir den Hafer. Zieh bitte alte Kleider und feste Schuhe an. Zur Brotzeit gibt es Butterbrot und Apfelsaft. Herzliche Grüße, deine Bäuerin',
      fr('Was sät die Bäuerin morgen?', 'den Weizen | den Hafer | die Gerste', 1), fr('Was gibt es zur Brotzeit?', 'Butterbrot und Apfelsaft | Kuchen und Milch | Suppe und Tee', 0))
  ], [
    br('Der alte Sämann', 'Liebes Kind, so säe ich schon seit vielen Jahren: Ich hänge mir das Sätuch um den Hals und fülle es mit Korn. Dann gehe ich ruhig über den Acker. Bei jedem Schritt greife ich eine Handvoll und werfe sie im weiten Bogen aus. So fällt das Korn gleichmäßig auf die Erde. Probier es doch einmal mit Sand im Garten! Dein alter Sämann',
      fr('Worin trägt der Sämann das Korn?', 'in einem Eimer | im Sätuch um den Hals | in der Hosentasche', 1), fr('Wie wirft er das Korn aus?', 'im weiten Bogen | ganz gerade nach vorn | hoch in die Luft', 0), fr('Womit soll das Kind üben?', 'mit Sand | mit Steinen | mit Wasser', 0)),
    br('Die Feldlerche', 'Lieber Mensch, bitte lauf nicht quer über den frisch gesäten Acker. In einer kleinen Mulde zwischen den Schollen habe ich mein Nest gebaut. Von oben ist es kaum zu sehen, weil es so braun ist wie die Erde. Bleib lieber auf dem Feldweg, dann singe ich dir zum Dank mein schönstes Lied. Deine Feldlerche',
      fr('Warum soll man nicht über den Acker laufen?', 'Dort liegt das Nest der Lerche. | Dort schläft der Hase. | Dort ist es zu nass.', 0), fr('Warum ist das Nest kaum zu sehen?', 'Es ist sehr klein. | Es ist braun wie die Erde. | Es liegt unter einem Blatt.', 1), fr('Was schenkt die Lerche zum Dank?', 'eine Feder | ein Lied | ein Ei', 1)),
    br('Moosbart', 'Liebes Kind, heute Nacht hat es sacht geregnet. Das ist gut für die Saat, denn nun quellen die Körner auf. Bald springt ihre harte Schale, und ein weißes Würzelchen wächst nach unten. Erst danach schiebt sich ein grüner Spitz ans Licht. Wir müssen also noch ein wenig warten. Dein Moosbart',
      fr('Was ist gut für die Saat?', 'der sachte Regen | der kalte Wind | die heiße Sonne', 0), fr('Was wächst zuerst?', 'das grüne Blatt | das weiße Würzelchen | die Blüte', 1)),
    br('Die Bäuerin', 'Liebes Kind, auf dem Acker hinter dem Haus wächst bald Hafer für die Pferde. Auf dem kleinen Feld am Bach säen wir Lein. Aus dem Lein spinnen wir im Winter Fäden für Leinentücher. Kommst du am Samstag mit zum Säen? Bring deinen Hut mit, die Sonne scheint schon kräftig. Deine Bäuerin',
      fr('Wofür ist der Hafer?', 'für die Hühner | für die Pferde | für das Brot', 1), fr('Was macht man aus dem Lein?', 'Fäden für Leinentücher | Mehl für Kuchen | Wachs für Kerzen', 0), fr('Was soll das Kind mitbringen?', 'einen Korb | einen Hut | eine Schaufel', 1)),
    br('Der Regenwurm', 'Hallo, hier unten! Man sieht mich selten, aber ich arbeite Tag und Nacht. Ich fresse alte Blätter und mache daraus gute, krümelige Erde. Meine Gänge lassen Luft und Regen in den Boden. Wenn der Pflug kommt, krieche ich schnell in die Tiefe. Dein Regenwurm',
      fr('Was frisst der Regenwurm?', 'alte Blätter | Körner | Steine', 0), fr('Was tun seine Gänge?', 'Sie lassen Luft und Regen in den Boden. | Sie sind Wege für die Mäuse. | Sie halten den Boden trocken.', 0))
  ]);
  put('kompo', [
    ko('Feld+weg', '🌾'), ko('Saat+korn', '🌱'), ko('Korn+feld', '🌾'), ko('Sä+mann', '👨‍🌾'), ko('Hof+tor', '🚪')
  ], [
    ko('Pflug+schar'), ko('Feld+ler|che', '🐦'), ko('Re|gen+wurm'), ko('Saat+sack'), ko('Ha|fer+korn', '🌾')
  ], [
    ko('Ha|fer+saat+sack', '', ['Korb']), ko('Korn+blu|men+feld', '🌾', ['Wald']), ko('Pfer|de+ge|schirr', '🐴', ['Hut']),
    ko('Vo|gel+scheu|che', '', ['Nest']), ko('Früh|lings+a|cker', '🌱', ['Herbst'])
  ]);

  ort({ id: 'wk_fr03d', sheet: 'wk_fr03', name: 'Die Vogelscheuche', acc: 'die Vogelscheuche', to: 'zur Vogelscheuche', dat: 'der Vogelscheuche',
    unlock: 5, color: '#5f7896', mix: { tu: 3, raus: 4 },
    intro: 'Mitten im Beet steht die Vogelscheuche mit Hut und blauem Mantel. Eine Krähe sitzt ganz frech auf ihrem Arm. Lies die Aufträge und tu, was sie sagen. Dann finde, was nicht dazu passt.',
    outdoor: [
      'Stell dich still wie eine Vogelscheuche hin, die Arme weit ausgebreitet. Wer traut sich näher?',
      'Such einen Vogel, der auf dem Boden nach Futter pickt. Was frisst er wohl?',
      'Lass ein Band oder ein Tuch im Wind flattern. Von woher weht der Wind heute?',
      'Häng etwas Glänzendes an einen Zweig und schau, wie es in der Sonne blitzt.'
    ],
    hands: [
      'Bind aus zwei Stöcken ein Kreuz und zieh ihm ein altes Tuch als Mantel an.',
      'Stopf einen alten Handschuh mit Stroh oder Watte aus.',
      'Mal eine Vogelscheuche mit buntem Flickenmantel und großem Hut.'
    ],
    bild: 'Eine Vogelscheuche mit braunem Hut und blauem Mantel steht im Beet mit jungen Pflanzen, auf ihrem Arm sitzt eine Krähe, daneben lehnt ein Rechen.' });
  put('tu', [
    tu('Tipp auf die Krähe.', '🐦 Krähe, 🐇 Hase, 🐴 Pferd', 'Krähe'),
    tu('Gib der Vogelscheuche den Hut.', '👒 Hut, 🥕 Möhre', 'Hut', 'Vogelscheuche', '🧍 Vogelscheuche, 🐴 Pferd'),
    tu('Leg das Korn in den Korb.', '🌾 Korn, 🍎 Apfel', 'Korn', 'Korb', '🧺 Korb, 💧 Wasser'),
    tu('Tipp auf die Sonne.', '☀️ Sonne, 🌙 Mond, ☁️ Wolke', 'Sonne'),
    tu('Gib dem Pferd den Hafer.', '🌾 Hafer, 🐟 Fisch', 'Hafer', 'Pferd', '🐴 Pferd, 🐦 Krähe')
  ], [
    tu('Die Vogelscheuche friert. Gib ihr den Schal.', '🧣 Schal, 🥕 Möhre', 'Schal', 'Vogelscheuche', '🧍 Vogelscheuche, 🐇 Hase'),
    tu('Eine Krähe pickt die Saat. Tipp sie an, dann fliegt sie fort.', '🐇 Hase, 🐦 Krähe, 🐌 Schnecke', 'Krähe'),
    tu('Der Hase hat Hunger. Bring ihm die Möhre, nicht die Nuss.', '🥕 Möhre, 🌰 Nuss', 'Möhre', 'Hase', '🐇 Hase, 🐦 Krähe'),
    tu('Die Saat hat Durst. Bring das Wasser zum Beet.', '💧 Wasser, 🔥 Feuer', 'Wasser', 'Beet', '🌱 Beet, 🏠 Haus'),
    tu('Tipp auf das Tier, das Federn hat.', '🐴 Pferd, 🐦 Krähe, 🐇 Hase', 'Krähe')
  ], [
    tu('Die Vogelscheuche hat ihren Hut verloren. Er liegt im Beet. Setz ihn ihr wieder auf.', '👒 Hut, 🧣 Schal', 'Hut', 'Vogelscheuche', '🧍 Vogelscheuche, 🐴 Pferd'),
    tu('Die Krähe ist nicht böse, sie hat nur Hunger. Bring ihr ein paar Körner an den Feldrand, nicht auf das Beet.', '🌾 Körner, 🥕 Möhre', 'Körner', 'Feldrand', '🌳 Feldrand, 🌱 Beet'),
    tu('Zum Säen braucht der Bauer einen Korb voll Saat. Leg die Saat in den Korb, nicht in die Schüssel.', '🌾 Saat, 🍎 Apfel', 'Saat', 'Korb', '🧺 Korb, 🥣 Schüssel'),
    tu('Nach der Arbeit ist das Pferd durstig. Führ es zum Wassertrog und nicht in den Stall.', '🐴 Pferd, 🐄 Kuh', 'Pferd', 'Wassertrog', '💧 Wassertrog, 🏠 Stall'),
    tu('Auf dem Acker sind drei Tiere. Tipp auf das Tier, das nicht fliegen kann.', '🐦 Krähe, 🐇 Hase, 🦋 Falter', 'Hase')
  ]);
  put('raus', [
    rs('Pferd Kuh Hase *Hut', 'Die anderen sind Tiere.'),
    rs('Hut Schal Jacke *Korn', 'Die anderen kann man anziehen.'),
    rs('Krähe Amsel Meise *Maus', 'Die anderen sind Vögel.'),
    rs('Hafer Weizen Roggen *Rasen', 'Die anderen sind Getreide.'),
    rs('Rechen Spaten Hacke *Wolke', 'Die anderen sind Werkzeuge für den Garten.')
  ], [
    rs('pflügen säen hacken *schlafen', 'Die anderen sind Arbeiten auf dem Acker.'),
    rs('Mantel Hut Schal *Pflug', 'Die anderen trägt die Vogelscheuche.'),
    rs('Krähe Rabe Elster *Storch', 'Die anderen gehören zu den Rabenvögeln.'),
    rs('Saat Korn Samen *Sand', 'Aus den anderen kann etwas wachsen.'),
    rs('krächzen zwitschern singen *wiehern', 'Die anderen Laute machen Vögel. Das Pferd wiehert.')
  ], [
    rs('Pflug Egge Walze *Sense', 'Die anderen braucht man vor dem Säen. Mit der Sense mäht man im Sommer.'),
    rs('Vogelscheuche Windrad Glöckchen *Gießkanne', 'Die anderen halten die Vögel vom Beet fern.'),
    rs('Weizen Roggen Gerste *Löwenzahn', 'Die anderen sind Getreide, aus dem man Brot oder Brei macht.'),
    rs('Regenwurm Maulwurf Wühlmaus *Feldlerche', 'Die anderen leben unter der Erde. Die Feldlerche singt hoch in der Luft.'),
    rs('Sämann Bäuerin Hirte *Vogelscheuche', 'Die anderen sind Menschen. Die Vogelscheuche sieht nur aus wie einer.')
  ]);

  kap('wk_fr03', 1, 'Die erste Furche',
    'Früh am Morgen führt der Bauer sein Pferd auf den Acker. Moosbart und {name} sitzen am Feldrand und schauen zu. Die Pflugschar schneidet in den Boden, und die Erde dreht sich um wie eine dunkle Welle. Es riecht nach Regen und nach Wurzeln. Ein Regenwurm kringelt sich im Licht und kriecht schnell wieder hinab. „Jetzt atmet die Erde“, sagt Moosbart leise. Er legt die Hand auf die frische Scholle, als wollte er sie wärmen.');
  kap('wk_fr03', 2, 'Ein Korn für die Krähe',
    'Am nächsten Tag geht der Sämann über den Acker und wirft das Korn im weiten Bogen. Kaum ist er fort, landen drei Krähen im Feld. „Sie picken alles weg!“, ruft {name}. Zusammen bauen sie aus zwei Stöcken, einem alten Mantel und einem Hut eine Vogelscheuche. Doch eine Krähe setzt sich gleich auf ihren Arm und legt den Kopf schief. Moosbart muss lachen. „Ein Korn für die Krähe, ein Korn für die Maus, und eins für die Erde, dann wächst es heraus“, singt er. Da streut {name} eine Handvoll Körner an den Feldrand, nur für die Krähen.');
})(window.L = window.L || {});

/* ---- wk_fr04.js ---- */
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

/* ---- wk_fr05.js ---- */
/* Lieschen – Wochenkreis Frühling, Woche 05 (wk_fr05). Eigene IIFE; die kleinen Baufunktionen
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
     Woche 5 (29. März – 4. April) – Osterzeit: Eier färben mit Pflanzenfarben
     Ostern fällt jedes Jahr anders (22. März bis 25. April). Darum ist hier von der
     Osterzeit die Rede, nicht von einem festen Tag.
     ====================================================================== */
  blatt(5, 'Osterzeit', '#c58d6b', {
    thema: 'Eier färben mit Pflanzenfarben',
    gruss: 'Es ist Osterzeit! In den Töpfen dampft die Pflanzenfarbe, und am Brunnen schaukeln bunte Eier im Wind.',
    vorschau: 'Bald ist Osterzeit. Dann färben wir Eier mit Zwiebelschalen und Rotkohl.',
    spruch: ['Das Ei ist rund, das Ei ist klein,', 'ein Küken könnte drinnen sein.', 'Wir färben es mit Pflanzenkraft', 'und freun uns, was der Frühling schafft.'],
    fund: { e: '🥚', t: 'Zwiebelschalen-Ei' },
    szene: 'Sonniger Frühlingstag mit Wolken und einer Schwalbe am Himmel. Unten die Eierfärberei: drei Töpfe mit roter, blauer und gelber Farbe über einem kleinen Feuer, ein Körbchen mit Eiern, eine Frau und ein Kind. In der Mitte ein Osternest aus Zweigen mit bunten Eiern und einem Hasen. Links die Hasenwiese mit drei Hasen zwischen Blumen. Oben der Osterbrunnen mit einem Kranz voller Eier und einer Vase mit gelben Forsythienzweigen.'
  });

  ort({ id: 'wk_fr05a', sheet: 'wk_fr05', name: 'Die Eierfärberei', acc: 'die Eierfärberei', to: 'zur Eierfärberei', dat: 'der Eierfärberei',
    unlock: 0, color: '#b5674c', mix: { rezept: 2, ieei: 4 },
    intro: 'In drei Töpfen dampft die Farbe: rot von der Roten Bete, blau vom Rotkohl, gelb von der Kamille. Lies die Rezepte und hör genau hin: ie oder ei?',
    outdoor: [
      'Such draußen Pflanzen, die färben könnten: Gras, Blüten, Blätter. Reib sie vorsichtig auf ein Stück weißes Papier.',
      'Sammle kleine Blätter und Blüten. Mit ihnen kann man Muster auf die Eier legen.',
      'Schau, welche Farben die Natur heute hat. Findest du Rot, Gelb und Blau?',
      'Halte ein Ei in der Hand. Fühl, wie glatt und rund es ist.'
    ],
    hands: [
      'Sammle mit einem Erwachsenen Zwiebelschalen und färbe damit ein Ei braunrot.',
      'Leg ein kleines Blatt auf ein Ei, wickle einen Strumpf darum und färbe es. Wenn du den Strumpf abnimmst, siehst du das Blatt.',
      'Mal mit Wachsmalblöcken drei Töpfe: einen roten, einen blauen und einen gelben.'
    ],
    bild: 'Drei Töpfe mit roter, blauer und gelber Pflanzenfarbe, unter einem brennt ein kleines Feuer. Daneben ein Körbchen mit bunten Eiern, eine Frau mit weißer Haube und ein Kind.' });
  put('rezept', [
    rz('Gelbe Eier', 'Wir brauchen Kamille, Wasser und Eier.', '🌼 Kamille, 💧 Wasser, 🥚 Eier, 🍎 Apfel, 🧀 Käse', 3),
    rz('Braune Eier', 'Wir brauchen Zwiebeln und Wasser.', '🧅 Zwiebeln, 💧 Wasser, 🥕 Möhre, 🍞 Brot', 2),
    rz('Blaue Eier', 'Nimm Rotkohl, Wasser und Eier.', '🥬 Rotkohl, 💧 Wasser, 🥚 Eier, 🍌 Banane, 🧂 Salz', 3),
    rz('Glanz', 'Reib das Ei mit Butter ein.', '🥚 Ei, 🧈 Butter, 🍯 Honig, 🥛 Milch', 2),
    rz('Grüne Eier', 'Wir brauchen Spinat, Wasser und Eier.', '🥬 Spinat, 💧 Wasser, 🥚 Eier, 🍓 Erdbeere, 🌰 Nuss', 3)
  ], [
    rz('Zwiebelfarbe', 'Für braunrote Eier kochen wir die Schalen von vielen Zwiebeln in Wasser. Dazu kommt ein Schuss Essig.', '🧅 Zwiebelschalen, 💧 Wasser, 🍶 Essig, 🥕 Möhren, 🍋 Zitrone', 3),
    rz('Blaue Farbe', 'Schneid den Rotkohl klein und koch ihn in Wasser. Gib einen Löffel Salz dazu.', '🥬 Rotkohl, 💧 Wasser, 🧂 Salz, 🍬 Zucker, 🍅 Tomate', 3),
    rz('Muster mit Blättern', 'Leg ein kleines Blatt auf das Ei. Wickle ein Stück Strumpf darum. Dann kommt das Ei in die Farbe.', '🍃 Blatt, 🥚 Ei, 🧦 Strumpf, 🧤 Handschuh, 🥄 Löffel', 3),
    rz('Gelbe Farbe', 'Koch Kamillenblüten in Wasser. Dann leg die weißen Eier hinein.', '🌼 Kamille, 💧 Wasser, 🥚 Eier, 🍫 Schokolade, 🧀 Käse', 3),
    rz('Osterfrühstück', 'Auf den Tisch kommen Brot, Butter und die bunten Eier.', '🍞 Brot, 🧈 Butter, 🥚 Eier, 🍉 Melone, 🐟 Fisch', 3)
  ], [
    rz('Eier färben mit Rotkohl', 'Zuerst kochen wir die Eier hart. Inzwischen köchelt im großen Topf Rotkohl mit Wasser. Nach einer Stunde gießen wir die Farbe durch ein Sieb. Die Eier bleiben über Nacht darin liegen.', '🥚 Eier, 🥬 Rotkohl, 💧 Wasser, 🧅 Zwiebel, 🍓 Erdbeeren', 3),
    rz('Marmorierte Eier', 'Für Marmoreier brauchst du hart gekochte Eier, Zwiebelschalen und Rote Bete. Klopf die Schale vorsichtig an, bevor du das Ei in die Farbe legst.', '🥚 Eier, 🧅 Zwiebelschalen, 🍠 Rote Bete, 🍋 Zitrone, 🥦 Brokkoli', 3),
    rz('Der Osterstrauß', 'Für den Osterstrauß brauchst du Forsythienzweige, eine Vase und frisches Wasser. Die Eier hängen wir erst morgen daran.', '🌿 Zweige, 🏺 Vase, 💧 Wasser, 🥚 Eier, 🔨 Hammer', 3),
    rz('Grüne Kräutereier', 'Koch junge Brennnesseln mit Wasser. Leg dann die Eier in die grüne Farbe. Für einen schönen Glanz reibst du sie danach mit Butter ein.', '🌿 Brennnesseln, 💧 Wasser, 🥚 Eier, 🧈 Butter, 🍫 Schokolade', 4),
    rz('Der Osterzopf', 'Für den süßen Osterzopf brauchen wir Mehl, Milch, Butter und ein Ei. Rosinen kommen heute nicht hinein.', '🌾 Mehl, 🥛 Milch, 🧈 Butter, 🥚 Ei, 🍇 Rosinen', 4)
  ]);
  put('ieei', [
    'Biene', 'Wiese', 'vier', 'Lied', 'Ei', 'drei', 'klein', 'weiß'
  ], [
    'Zwiebel', 'Sieb', 'Stiefel', 'Fliege', 'Zweig', 'Eimer', 'Weide', 'Seife'
  ], [
    'riechen', 'Papier', 'Wiesenblume', 'fließen', 'Eigelb', 'Eiweiß', 'Reisig', 'Leinentuch'
  ]);

  ort({ id: 'wk_fr05b', sheet: 'wk_fr05', name: 'Das Osternest', acc: 'das Osternest', to: 'zum Osternest', dat: 'dem Osternest',
    unlock: 1, color: '#8c7a52', mix: { wfrage: 3, wortsuche: 3 },
    intro: 'Unter dem Baum liegt ein Nest aus Zweigen, und darin leuchten bunte Eier. Ein Hase sitzt daneben und schaut ganz unschuldig. Lies genau und tipp die Antwort im Text an. Dann such die Wörter im Gitter.',
    outdoor: [
      'Sammle dünne Zweige, Moos und trockenes Gras für ein Osternest.',
      'Such einen guten Platz für ein Nest: geschützt, weich und ein bisschen versteckt.',
      'Versteck mit einem Erwachsenen etwas Kleines im Garten und lass es suchen. Sag dabei: warm, wärmer, heiß!',
      'Schau, ob du draußen ein echtes Vogelnest entdeckst. Geh nicht zu nah heran.'
    ],
    hands: [
      'Flicht aus biegsamen Zweigen einen kleinen Kranz und leg ihn mit Moos aus. Das ist dein Osternest.',
      'Knete aus Bienenwachs ein kleines Häschen für das Nest.',
      'Mal ein Nest von oben: viele Kreise aus braunen Strichen, in der Mitte bunte Eier.'
    ],
    bild: 'Ein rundes Nest aus Zweigen mit bunten Eiern darin, daneben sitzt ein Hase, weiße Blumen und ein paar Eier liegen im Gras.' });
  put('wfrage', [
    wf('Im Nest liegt ein Ei. Es ist rot.', 'Wie ist das Ei?', 'rot'),
    wf('Der Hase sitzt am Nest. Er hat lange Ohren.', 'Wo sitzt der Hase?', 'Nest'),
    wf('Das Nest ist aus Moos. Es ist weich.', 'Woraus ist das Nest?', 'Moos'),
    wf('Lea findet drei Eier. Eins ist blau.', 'Wie viele Eier findet Lea?', 'drei'),
    wf('Unter dem Busch liegt ein Nest. Darin sind Eier.', 'Wo liegt das Nest?', 'Busch')
  ], [
    wf('Ole baut ein Nest aus Zweigen und Moos. Er legt es unter den Apfelbaum.', 'Wohin legt Ole das Nest?', 'Apfelbaum'),
    wf('Am Morgen ist das Nest nicht mehr leer. Darin liegen bunte Eier und ein kleiner Hase aus Teig.', 'Woraus ist der kleine Hase?', 'Teig'),
    wf('Die Kinder suchen im Garten. Mira findet ein gelbes Ei hinter der Regentonne.', 'Wer findet das gelbe Ei?', 'Mira'),
    wf('Im Nest sitzt kein Hase, sondern eine Amsel. Sie schaut verwundert auf die bunten Eier.', 'Wer sitzt im Nest?', 'Amsel'),
    wf('Der Hase hoppelt über die Wiese. In seinem Korb trägt er fünf Eier.', 'Was trägt der Hase im Korb?', 'Eier')
  ], [
    wf('Schon Tage vorher flechten die Kinder ein Nest aus Weidenzweigen. Sie polstern es mit Moos und legen es in den Schatten der Hecke. Dort bleibt es bis zum Ostermorgen liegen.', 'Woraus flechten die Kinder das Nest?', 'Weidenzweigen'),
    wf('Am Ostermorgen ist der Garten still. Nur ein Rotkehlchen singt im Holunder. Unter seinem Ast entdeckt Jonas das Nest mit den roten Eiern.', 'Wo singt das Rotkehlchen?', 'Holunder'),
    wf('Die Großmutter erzählt: Früher hat man die Eier mit Zwiebelschalen gefärbt. Sie wurden dann braunrot wie Herbstlaub.', 'Womit hat man früher die Eier gefärbt?', 'Zwiebelschalen'),
    wf('Im Nest liegen ein blaues, ein grünes und ein goldgelbes Ei. Das goldgelbe ist das größte. Es ist ein Gänseei vom Nachbarhof.', 'Welches Ei ist das größte?', 'goldgelbe', 'goldgelbes'),
    wf('Hinter dem Haus wächst eine Forsythie. Ihre Zweige leuchten so gelb, dass man das gelbe Ei darunter fast übersieht.', 'Was wächst hinter dem Haus?', 'Forsythie')
  ]);
  put('wortsuche', [
    su('HASE NEST', '🐇 🌾'),
    su('MOOS ROT', '🌿 🔴'),
    su('KORB GRAS', '🧺 🌱'),
    su('BLAU GELB', '🔵 🟡'),
    su('LAMM KÜKEN', '🐑 🐥')
  ], [
    su('OSTERN NEST EIER', '', 6),
    su('KORB HASE LAMM', '🧺 🐇 🐑'),
    su('ROT BLAU GRÜN', '🔴 🔵 🟢'),
    su('MOOS HALM ZWEIG', '', 5),
    su('TULPE BIENE HUMMEL', '', 6)
  ], [
    su('KÜKEN LÄMMER HASEN', '', 6),
    su('NESTER EIER MOOS HALM', '', 6),
    su('FARBE PINSEL WACHS', '', 6),
    su('WEIDE BIRKE HASEL TANNE', '', 6),
    su('MORGEN SONNE GARTEN', '', 6)
  ]);

  ort({ id: 'wk_fr05c', sheet: 'wk_fr05', name: 'Die Hasenwiese', acc: 'die Hasenwiese', to: 'zur Hasenwiese', dat: 'der Hasenwiese',
    unlock: 3, color: '#9db37c', mix: { praep: 4, fehler: 3 },
    intro: 'Auf der Wiese sitzen drei Hasen, ein kleiner ist auch dabei. Zwischen den Blumen liegen ein paar Eier im Gras. Schau genau, wo etwas ist, und finde das Quatschwort.',
    outdoor: [
      'Hüpf wie ein Hase: die Hände vorn auf den Boden, dann die Füße nachziehen.',
      'Such im Gras nach Spuren oder kleinen Mulden, in denen ein Hase geruht haben könnte.',
      'Mach dich ganz klein und still wie ein Hase im Gras. Was hörst du?',
      'Lauf im Zickzack über die Wiese, so wie ein Hase, der einen Haken schlägt.'
    ],
    hands: [
      'Falte aus einem Taschentuch oder einer Serviette ein Häschen mit zwei Ohren.',
      'Mal einen Hasen nur aus Kreisen: ein großer Bauch, ein runder Kopf und zwei lange Ohren.',
      'Leg aus Wolle oder Watte einen kleinen Hasen auf grünes Papier.'
    ],
    bild: 'Drei braune Hasen, einer davon klein, sitzen auf einer grünen Wiese mit weißen und gelben Blumen, im Gras liegen bunte Eier.' });
  put('praep', [
    pp('Der Hase sitzt neben dem Ei.', '🐇 Hase', '🥚 Ei', 'neben', 'auf unter'),
    pp('Das Ei liegt im Korb.', '🥚 Ei', '🧺 Korb', 'in', 'neben über'),
    pp('Der Vogel fliegt über den Hasen.', '🐦 Vogel', '🐇 Hase', 'über', 'unter neben'),
    pp('Das Ei liegt unter dem Busch.', '🥚 Ei', '🌳 Busch', 'unter', 'auf neben'),
    pp('Der Hase sitzt vor dem Baum.', '🐇 Hase', '🌳 Baum', 'vor', 'hinter auf')
  ], [
    pp('Das bunte Ei liegt hinter dem Hasen.', '🥚 Ei', '🐇 Hase', 'hinter', 'vor auf'),
    pp('Ein Schmetterling flattert über der Blume.', '🦋 Schmetterling', '🌼 Blume', 'über', 'unter neben'),
    pp('Die Schnecke kriecht auf dem Blatt.', '🐌 Schnecke', '🍃 Blatt', 'auf', 'unter neben'),
    pp('Der Hase hoppelt neben dem Korb her.', '🐇 Hase', '🧺 Korb', 'neben', 'in hinter'),
    pp('Die Biene sitzt in der Tulpe.', '🐝 Biene', '🌷 Tulpe', 'in', 'unter hinter')
  ], [
    pp('Die Hasenmutter hat das gelbe Ei unter einem großen Huflattichblatt versteckt.', '🥚 Ei', '🍃 Blatt', 'unter', 'auf neben'),
    pp('Hoch über der Hasenwiese zieht ein Bussard seine Kreise.', '🦅 Bussard', '🌼 Wiese', 'über', 'unter in'),
    pp('Vorsichtig schaut der junge Hase hinter dem Baumstamm hervor.', '🐇 Hase', '🌳 Baum', 'hinter', 'vor auf'),
    pp('Mitten auf dem Weg, direkt vor dem Gartentor, liegt ein blaues Ei.', '🥚 Ei', '🚪 Tor', 'vor', 'hinter über'),
    pp('Das Lamm schläft im Gras gleich neben dem großen Hasen.', '🐑 Lamm', '🐇 Hase', 'neben', 'auf vor')
  ]);
  put('fehler', [
    fe('Der Hase hat lange Ohren.', 'Ohren', 'Uhren', 'Ofen', 'Ohne'),
    fe('Das Huhn legt ein Ei.', 'Ei', 'Eis', 'Eule', 'Esel'),
    fe('Der Hase hoppelt.', 'Hase', 'Hose', 'Nase', 'Vase'),
    fe('Im Gras sitzt ein Hase.', 'Gras', 'Gas', 'Glas', 'Graf'),
    fe('Die Sonne scheint.', 'Sonne', 'Sahne', 'Tonne', 'Nonne')
  ], [
    fe('Drei kleine Hasen hoppeln über die Wiese.', 'Wiese', 'Wiege', 'Riese', 'Wolke'),
    fe('Der Hase versteckt ein buntes Ei im Gras.', 'versteckt', 'verschluckt', 'verstaubt', 'versalzen'),
    fe('Die Hasenmutter putzt ihre langen Ohren.', 'Hasenmutter', 'Hasenbutter', 'Hasenfutter', 'Hosentasche'),
    fe('Am Waldrand blühen gelbe Schlüsselblumen.', 'Schlüsselblumen', 'Schüsselblumen', 'Schneeflocken', 'Schlitten'),
    fe('Ein Hase kann sehr schnell laufen.', 'laufen', 'kaufen', 'backen', 'lesen')
  ], [
    fe('Die Hasen haben sich im hohen Gras eine flache Mulde gescharrt.', 'Mulde', 'Mühle', 'Mütze', 'Nudel'),
    fe('Am Ostermorgen suchen die Kinder die Eier unter den Büschen.', 'Büschen', 'Bürsten', 'Pfannen', 'Zähnen'),
    fe('Der Junghase hat ein braunes Fell und große, dunkle Augen.', 'Fell', 'Feld', 'Fass', 'Feuer'),
    fe('Wenn ein Hase Gefahr spürt, schlägt er blitzschnell einen Haken.', 'Haken', 'Hacken', 'Kuchen', 'Hafen'),
    fe('Auf der Wiese wachsen Gänseblümchen, Klee und frischer Löwenzahn.', 'Klee', 'Schnee', 'Kleid', 'Knie')
  ]);

  ort({ id: 'wk_fr05d', sheet: 'wk_fr05', name: 'Der Osterbrunnen', acc: 'den Osterbrunnen', to: 'zum Osterbrunnen', dat: 'dem Osterbrunnen',
    unlock: 5, color: '#6f93a4', mix: { treppe: 3, minibuch: 3 },
    intro: 'Der alte Brunnen trägt einen grünen Kranz mit vielen bunten Eiern, und daneben blühen gelbe Zweige in einer Vase. Lies Stufe für Stufe und blättere in den kleinen Büchern vom Brunnen.',
    outdoor: [
      'Such einen Brunnen, eine Quelle oder einen Wasserhahn im Garten. Halte die Hand ins Wasser. Wie kalt ist es?',
      'Schneid mit einem Erwachsenen ein paar Zweige von einem Strauch und stell sie in eine Vase. Schau jeden Tag, ob sie aufgehen.',
      'Lausche am Wasser: Plätschert es, tropft es oder rauscht es?',
      'Schau dich im Dorf oder in der Stadt um. Wo ist etwas für das Frühlingsfest geschmückt?'
    ],
    hands: [
      'Blas mit einem Erwachsenen ein Ei aus: oben und unten ein kleines Loch, dann vorsichtig pusten.',
      'Bind aus Efeu oder anderen Zweigen einen kleinen Kranz und häng ein buntes Band daran.',
      'Mal ein Ei mit Wasserfarben ganz nass in nass: Die Farben fließen ineinander.'
    ],
    bild: 'Ein runder Steinbrunnen mit Holzdach, oben ein grüner Kranz mit bunten Eiern. Daneben eine Vase mit gelben Forsythienzweigen und ein Kind.' });
  put('treppe', [
    tr(['Der Brunnen.', 'Der Brunnen ist alt.', 'Der alte Brunnen ist geschmückt.'], 'Der Brunnen ist neu.', false),
    tr(['Ein Kranz.', 'Ein Kranz aus Zweigen.', 'Ein Kranz mit bunten Eiern.'], 'Am Kranz hängen Eier.', true),
    tr(['Das Wasser.', 'Das Wasser ist klar.', 'Das Wasser ist klar und kalt.'], 'Das Wasser ist warm.', false),
    tr(['Die Zweige.', 'Die Zweige blühen.', 'Die Zweige blühen gelb.'], 'Die Zweige haben gelbe Blüten.', true),
    tr(['Das Kind.', 'Das Kind holt Wasser.', 'Das Kind holt Wasser am Brunnen.'], 'Das Kind ist am Brunnen.', true)
  ], [
    tr(['Der Osterbrunnen.', 'Der Osterbrunnen steht im Dorf.', 'Der Osterbrunnen steht mitten im Dorf.', 'Der Osterbrunnen steht mitten im Dorf und trägt einen Kranz.'], 'Der Brunnen steht am Waldrand.', false),
    tr(['Die Kinder.', 'Die Kinder bringen Eier.', 'Die Kinder bringen ausgeblasene Eier.', 'Die Kinder bringen ausgeblasene Eier zum Brunnen.'], 'Die Kinder bringen Eier zum Brunnen.', true),
    tr(['Die Forsythie.', 'Die Forsythie blüht.', 'Die Forsythie blüht leuchtend gelb.', 'Die Forsythie blüht leuchtend gelb in der Vase.'], 'Die Forsythie blüht rot.', false),
    tr(['Der Eimer.', 'Der Eimer ist voll.', 'Der Eimer ist voll mit Wasser.', 'Der schwere Eimer ist voll mit Wasser.'], 'Der Eimer ist leer.', false),
    tr(['Die Sonne.', 'Die Sonne scheint.', 'Die Sonne scheint auf den Brunnen.', 'Die Sonne scheint warm auf den Brunnen.'], 'Die Sonne scheint auf den Brunnen.', true)
  ], [
    tr(['Das Wasser.', 'Das Wasser fließt.', 'Das klare Wasser fließt aus der Tiefe.', 'Das klare Wasser fließt kühl und frisch aus der Tiefe herauf.'], 'Das Wasser kommt aus der Tiefe.', true),
    tr(['Der Kranz.', 'Der Kranz ist aus Tannengrün.', 'Der Kranz ist aus Tannengrün und Buchsbaum.', 'Am Kranz aus Tannengrün und Buchsbaum hängen hundert bunte Eier.'], 'Der Kranz ist aus Stroh.', false),
    tr(['Die Leute.', 'Die Leute im Dorf schmücken den Brunnen.', 'Die Leute im Dorf schmücken den Brunnen für die Osterzeit.', 'Die Leute im Dorf schmücken den Brunnen für die Osterzeit, weil Wasser Leben schenkt.'], 'Der Brunnen wird zu Weihnachten geschmückt.', false),
    tr(['Ein Krug.', 'Ein Krug mit Osterwasser.', 'Ein Krug mit Osterwasser, ganz still geschöpft.', 'Ein Krug mit Osterwasser, ganz still am frühen Morgen geschöpft.'], 'Das Osterwasser wird am Abend geschöpft.', false),
    tr(['Die Bänder.', 'Die bunten Bänder flattern.', 'Die bunten Bänder flattern am Brunnendach.', 'Die bunten Bänder flattern im Frühlingswind am Brunnendach.'], 'Am Brunnendach flattern Bänder.', true)
  ]);
  put('minibuch', [
    mb('Der Brunnen', '⛲', ['Im Dorf ist ein Brunnen.', 'Er hat ein Dach.', 'Am Dach hängt ein Kranz.'], 'Was hängt am Dach?', 'ein Kranz | ein Korb | ein Hut', 0),
    mb('Die Eier', '🥚', ['Am Kranz hängen Eier.', 'Sie sind rot und blau.', 'Sie schaukeln im Wind.'], 'Wie sind die Eier?', 'grün und weiß | rot und blau | schwarz', 1),
    mb('Das Wasser', '💧', ['Das Kind holt Wasser.', 'Das Wasser ist kalt.', 'Es trinkt einen Schluck.'], 'Wie ist das Wasser?', 'warm | kalt | süß', 1),
    mb('Die Zweige', '🌿', ['Oma holt Zweige.', 'Sie stellt sie in eine Vase.', 'Bald blühen sie gelb.'], 'Wohin stellt Oma die Zweige?', 'in den Korb | in eine Vase | ins Bett', 1),
    mb('Der Hase', '🐇', ['Ein Hase hoppelt zum Brunnen.', 'Er hat Durst.', 'Er trinkt aus der Pfütze.'], 'Warum kommt der Hase?', 'Er hat Durst. | Er ist müde. | Er will spielen.', 0)
  ], [
    mb('Der Osterbrunnen', '⛲', ['Vor Ostern schmücken die Leute den Brunnen.', 'Sie binden einen Kranz aus grünen Zweigen.', 'Daran hängen sie viele bunte Eier.', 'Nun leuchtet der Brunnen wie ein Garten.'], 'Woraus ist der Kranz?', 'aus Stroh | aus grünen Zweigen | aus Papier', 1),
    mb('Ein Ei für den Brunnen', '🥚', ['{name} hat ein Ei ausgeblasen.', 'Darauf malt {name} kleine Blumen.', 'Dann bringt {name} das Ei zum Brunnen.', 'Dort hängt es nun neben vielen anderen.'], 'Was malt {name} auf das Ei?', 'Sterne | kleine Blumen | Hasen', 1),
    mb('Die Forsythie', '🌼', ['Neben dem Brunnen steht eine Vase.', 'Darin sind Zweige mit gelben Blüten.', 'Das ist die Forsythie.', 'Sie blüht, bevor ihre Blätter kommen.'], 'Welche Farbe haben die Blüten?', 'gelb | rot | blau', 0),
    mb('Am Brunnen', '💧', ['Am Brunnen treffen sich die Leute.', 'Sie holen Wasser und erzählen.', 'Die Kinder spielen im Gras.', 'Niemand hat es eilig.'], 'Was machen die Leute am Brunnen?', 'Sie backen Brot. | Sie holen Wasser und erzählen. | Sie schlafen.', 1)
  ], [
    mb('Osterwasser', '🏺', ['Am Ostermorgen geht die Großmutter ganz früh zum Brunnen. Es ist noch dämmrig, und alle schlafen.', 'Sie schöpft einen Krug Wasser. Dabei spricht sie kein einziges Wort.', 'So hat man es früher gemacht, erzählt sie später. Das stille Wasser sollte frisch und gesund halten.'], 'Wann geht die Großmutter zum Brunnen?', 'am Abend | zu Mittag | am Ostermorgen ganz früh', 2),
    mb('Hundert Eier', '🥚', ['Wochenlang haben die Kinder im Dorf Eier gesammelt und ausgeblasen.', 'Jedes Ei wurde anders bemalt: mit Punkten, Streifen oder kleinen Blüten.', 'Zum Schluss waren es hundert Stück. Alle hängen nun am Kranz über dem Brunnen.'], 'Wie viele Eier sind es zum Schluss?', 'zehn | fünfzig | hundert', 2),
    mb('Die Nachbarin am Brunnen', '👵', ['Frau Linde wohnt gleich neben dem Brunnen. Jeden Morgen schaut sie nach, ob noch alle Eier am Kranz hängen.', 'Einmal fehlt ein blaues Ei. Sie sucht im Gras und unter der Bank.', 'Schließlich findet sie es in einem Vogelnest. Eine Elster hat es mitgenommen.'], 'Wer hat das blaue Ei mitgenommen?', 'eine Elster | ein Hase | ein Kind', 0),
    mb('Wasser ist Leben', '💧', ['Ohne Wasser kann nichts wachsen. Das wussten die Menschen schon immer.', 'Darum danken sie im Frühling dem Brunnen. Sie schmücken ihn mit Grün, Bändern und Eiern.', 'Das Grün steht für das neue Leben, und das Ei steht für den Anfang.'], 'Wofür steht das Ei?', 'für den Winter | für den Anfang | für das Ende', 1)
  ]);

  kap('wk_fr05', 1, 'Die Färberei am Feldweg',
    'Moosbart will wissen, wohin der Hase mit seinem Körbchen läuft. Leise folgen er und {name} ihm über den Feldweg. Dort dampfen drei Töpfe über einem kleinen Feuer, und eine Frau mit weißer Haube rührt darin. Im einen Topf kocht Rotkohl, im zweiten Kamille, im dritten Rote Bete. „Die Farben schenkt uns die Erde“, sagt die Frau und lächelt. {name} darf ein Ei in den blauen Topf legen. Als es wieder herauskommt, ist es so blau wie der Himmel am Morgen. Der Hase aber sitzt im Gras und schaut zufrieden zu.');
  kap('wk_fr05', 2, 'Stilles Wasser am Ostermorgen',
    'Ganz früh, als alle noch schlafen, klopft Moosbart ans Fenster. Zusammen mit {name} geht er zum Osterbrunnen, ohne ein Wort zu sagen. Die Vögel singen schon, und der Kranz mit den Eiern glänzt im ersten Licht. Moosbart schöpft einen Krug Wasser, kühl und klar. Auf dem Heimweg entdeckt {name} unter der Forsythie ein Nest im Moos. Darin liegen ein braunrotes Zwiebelei und ein kleiner Hase aus Bienenwachs. Erst jetzt spricht Moosbart wieder. „Frohe Ostern“, sagt er leise, und in seinem Bart hängt ein Tautropfen.');
})(window.L = window.L || {});

/* ---- wk_fr06.js ---- */
/* Lieschen – Wochenkreis Frühling, Woche 6: Aprilwetter – Regenbogen und Pfützen
 * Eigener Teil (tools/wochen_teile/wk_fr06.js), wird mit node tools/wochen_zusammen.mjs in app/js/wochen_fruehling.js gebaut.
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
     Woche 6 (5.–11. April) – Aprilwetter: Regenbogen und Pfützen
     ====================================================================== */
  blatt(6, 'Aprilwetter', '#8ea6b3', {
    thema: 'Regenbogen und Pfützen',
    gruss: 'Heute Regen, morgen Sonne: Der April macht, was er will. Zieh die Stiefel an! Nach dem Schauer steht ein Regenbogen über der Wiese.',
    vorschau: 'Bald kommt das Aprilwetter: Pfützen zum Hineinspringen und ein bunter Regenbogen.',
    spruch: ['Tropfen fallen, tipp und tapp,', 'von dem Dach und Schirm herab.', 'Dann lacht Sonne durch das Grau', 'und malt den Bogen rot und blau.'],
    fund: { e: '🌈', t: 'Regenbogentuch' },
    szene: 'Aprilwetter auf der Frühlingswiese: Oben zieht eine graue Wolke mit Regenfäden über eine Gärtnerin mit gelbem Hut, daneben kriechen Schnecke und Regenwurm. Hinten scheint schon die Sonne auf eine Bank mit Katze unter einem blühenden Baum. Am Weg glänzen Pfützen mit Kindern, gelben Gummistiefeln, Frosch und Ente. Vorn steht ein Regenbogen aus Holz zwischen Tulpen, davor ein Kind und ein Zwerg mit roter Mütze.'
  });

  ort({ id: 'wk_fr06a', sheet: 'wk_fr06', name: 'Der Regenbogen', acc: 'den Regenbogen', to: 'zum Regenbogen', dat: 'dem Regenbogen',
    unlock: 0, color: '#b9776a', mix: { malen: 3, rf: 4 },
    intro: 'Der Regen ist vorbei, und über der Wiese leuchtet ein Regenbogen. Moosbart, der Zwerg, ist schon da. Hier malst du mit den Farben des Regenbogens und prüfst, ob ein Satz stimmt.',
    outdoor: [
      'Wenn die Sonne nach einem Schauer scheint, stell dich mit dem Rücken zur Sonne. Siehst du irgendwo einen Regenbogen?',
      'Such draußen etwas Rotes, etwas Gelbes, etwas Grünes und etwas Blaues.',
      'Sprüh mit einem Erwachsenen an einem sonnigen Tag feinen Wassernebel aus dem Gartenschlauch. Vielleicht zeigt sich ein kleiner Regenbogen.',
      'Leg dich nach dem Regen auf eine Decke und schau den Wolken nach. Welche Formen siehst du?'
    ],
    hands: [
      'Mal mit Wasserfarben einen Regenbogen: oben Rot, dann Orange, Gelb, Grün, Blau und ganz innen Lila.',
      'Leg aus bunten Wollfäden einen Bogen auf den Tisch, Farbe neben Farbe.',
      'Stell ein Glas Wasser in die Sonne aufs Fensterbrett. Findest du die bunten Farben an der Wand?'
    ],
    bild: 'Ein Regenbogen aus Holz in sanften Farben steht auf der Wiese, davor ein Kind mit roter Mütze und ein Zwerg mit spitzer roter Mütze, daneben gelbe und rosa Tulpen.' });
  put('malen', [
    ma('Mal die Sonne gelb.', 'sonne', 'gelb'),
    ma('Mal die Blume rot.', 'blume', 'rot'),
    ma('Mal das Blatt grün.', 'blatt', 'gruen'),
    ma('Mal den Vogel blau.', 'vogel', 'blau'),
    ma('Mal das Tuch lila.', 'tuch', 'lila')
  ], [
    ma('Im Regenbogen ist Rot ganz oben. Mal das Herz rot.', 'herz', 'rot', 'Dann kommt Orange. Mal den Pilz orange.', 'pilz', 'orange'),
    ma('Die Sonne kommt hinter der Wolke hervor. Mal sie gelb.', 'sonne', 'gelb', 'Mal die Blume darunter rosa.', 'blume', 'rosa'),
    ma('Nach dem Regen ist das Gras frisch. Mal das Blatt grün.', 'blatt', 'gruen', 'Mal den Schmetterling blau.', 'schmetterling', 'blau'),
    ma('Der Zwerg hat einen Apfel. Mal den Apfel rot.', 'apfel', 'rot', 'Mal den Baum grün.', 'baum', 'gruen'),
    ma('Am Himmel fliegt ein Vogel. Mal ihn braun.', 'vogel', 'braun', 'Mal das Tuch des Zwergs lila.', 'tuch', 'lila')
  ], [
    ma('Ganz innen im Regenbogen leuchtet Lila. Mal das Tuch lila.', 'tuch', 'lila', 'Darüber kommt Blau. Mal den Fisch blau.', 'fisch', 'blau', 'Dann folgt Grün. Mal das Blatt grün.', 'blatt', 'gruen'),
    ma('Die Tulpen am Regenbogen blühen rot und gelb. Mal die Blume gelb.', 'blume', 'gelb', 'Mal das Herz für Moosbart rot.', 'herz', 'rot'),
    ma('Hinter dem Regenbogen steht ein Haus. Mal das Haus braun.', 'haus', 'braun', 'Die Sonne scheint auf das Dach. Mal die Sonne orange.', 'sonne', 'orange'),
    ma('Ein Schmetterling trocknet seine Flügel. Mal ihn gelb.', 'schmetterling', 'gelb', 'Er sitzt auf einer Blume. Mal die Blume lila.', 'blume', 'lila', 'Mal den Baum daneben grün.', 'baum', 'gruen'),
    ma('Im Teich unter dem Regenbogen schwimmt ein Fisch. Mal ihn orange.', 'fisch', 'orange', 'Auf dem Wasser schaukelt ein Boot. Mal das Boot braun.', 'boot', 'braun')
  ]);
  put('rf', [
    ja('Der Regen ist nass.'),
    no('Die Sonne ist kalt.', 'Die Sonne wärmt.'),
    ja('Im April regnet es oft.'),
    no('Ein Zwerg ist riesig.', 'Ein Zwerg ist ganz klein.'),
    ja('Tulpen sind Blumen.')
  ], [
    ja('Ein Regenbogen hat viele Farben.'),
    no('Den Regenbogen sieht man nur nachts.', 'Man sieht ihn, wenn die Sonne in den Regen scheint.'),
    ja('Nach dem Regen sind die Wege nass.'),
    no('Ein Regenbogen ist eckig wie ein Tisch.', 'Ein Regenbogen ist ein runder Bogen.'),
    ja('Der Zwerg trägt eine spitze Mütze.')
  ], [
    ja('Ein Regenbogen entsteht, wenn die Sonne in die Regentropfen scheint. Die Sonne steht dann hinter dir.'),
    no('Im April ist das Wetter jeden Tag gleich. Es regnet nie.', 'Im April wechselt das Wetter oft: Regen, Sonne, manchmal sogar Schnee.'),
    ja('Das Ende eines Regenbogens kann man nicht erreichen. Er wandert mit, wenn man geht.'),
    no('Die Farben im Regenbogen stehen jedes Mal anders. Mal ist Grün oben, mal Rot.', 'Die Farben stehen immer in derselben Reihe. Rot ist außen, Lila ist innen.'),
    no('Nach einem Aprilschauer sind die Tulpen vertrocknet.', 'Nach dem Regen sind die Tulpen frisch und voller Tropfen.')
  ]);

  ort({ id: 'wk_fr06b', sheet: 'wk_fr06', name: 'Die Pfützen', acc: 'die Pfützen', to: 'zu den Pfützen', dat: 'den Pfützen',
    unlock: 1, color: '#7f9fb4', mix: { praep: 4, dialog: 3 },
    intro: 'Am Weg glänzen die Pfützen. Zwei Kinder springen hinein, dass es spritzt, und ein Frosch schaut zu. Lies, wo jeder ist, und wer was sagt.',
    outdoor: [
      'Zieh Gummistiefel an und spring in eine Pfütze. Wie hoch spritzt das Wasser?',
      'Schau in eine stille Pfütze wie in einen Spiegel. Was siehst du darin?',
      'Wirf ein kleines Steinchen in die Pfütze. Zähl die Ringe, die sich ausbreiten.',
      'Such nach dem Regen Tiere, die jetzt herauskommen: Schnecken, Regenwürmer, Amseln.'
    ],
    hands: [
      'Falte aus Papier ein Schiffchen und lass es in einer Pfütze oder in einer Schüssel schwimmen.',
      'Stell eine Schale nach draußen und fang den Regen auf. Wie viel ist es am Abend?',
      'Mal mit dem nassen Finger Kreise auf einen Stein und schau zu, wie sie trocknen.'
    ],
    bild: 'Pfützen am Sandweg, zwei Kinder mit gelber und blauer Mütze, gelbe Gummistiefel, ein grüner Frosch am Wasser und eine braune Ente.' });
  put('praep', [
    pp('Der Frosch ist in der Pfütze.', '🐸 Frosch', '💧 Pfütze', 'in', 'auf neben'),
    pp('Die Ente ist neben dem Stiefel.', '🦆 Ente', '👢 Stiefel', 'neben', 'in auf'),
    pp('Die Wolke ist über dem Haus.', '☁️ Wolke', '🏠 Haus', 'über', 'unter neben'),
    pp('Die Katze ist unter dem Schirm.', '🐈 Katze', '☂️ Schirm', 'unter', 'auf neben'),
    pp('Die Schnecke sitzt auf dem Pilz.', '🐌 Schnecke', '🍄 Pilz', 'auf', 'unter neben')
  ], [
    pp('Der Frosch sitzt hinter dem Stiefel.', '🐸 Frosch', '👢 Stiefel', 'hinter', 'vor auf'),
    pp('Ein Tropfen hängt unter dem Blatt.', '💧 Tropfen', '🍃 Blatt', 'unter', 'über auf'),
    pp('Der Regenbogen steht über der Wiese.', '🌈 Regenbogen', '🌼 Wiese', 'über', 'unter in'),
    pp('Die Schnecke kriecht vor dem Pilz.', '🐌 Schnecke', '🍄 Pilz', 'vor', 'hinter auf'),
    pp('Die Ente steht zwischen zwei Pfützen.', '🦆 Ente', '💧 Pfütze', 'zwischen', 'in neben')
  ], [
    pp('Es regnet heftig. Die Katze sitzt trocken unter der Bank.', '🐈 Katze', '🪑 Bank', 'unter', 'auf neben hinter'),
    pp('Die Sonne kommt hervor. Der Regenbogen leuchtet hinter dem Baum.', '🌈 Regenbogen', '🌳 Baum', 'hinter', 'vor über neben'),
    pp('Das Kind hat die Stiefel ausgezogen. Sie stehen jetzt neben der Pfütze.', '👢 Stiefel', '💧 Pfütze', 'neben', 'in hinter vor'),
    pp('Der Frosch ist müde vom Hüpfen. Er ruht sich auf einem großen Blatt aus.', '🐸 Frosch', '🍃 Blatt', 'auf', 'unter neben hinter'),
    pp('Zwei Wolken ziehen vorbei. Die Sonne scheint zwischen den Wolken hervor.', '☀️ Sonne', '☁️ Wolke', 'zwischen', 'über unter hinter')
  ]);
  put('dialog', [
    dg('🧒 Kind, 🐸 Frosch', 0, 'Darf ich in die Pfütze?', 1, 'Quak, spring nur!'),
    dg('👩 Mama, 🧒 Kind', 0, 'Zieh die Stiefel an!', 1, 'Ja, Mama.'),
    dg('🧒 Kind, 🐈 Katze', 0, 'Komm mit in den Regen!', 1, 'Miau, nein! Ich mag kein Wasser.'),
    dg('👴 Opa, 🧒 Kind', 0, 'Nimm den Schirm mit!', 1, 'Danke, Opa!'),
    dg('🦆 Ente, 🐌 Schnecke', 0, 'Ich schwimme gern.', 1, 'Ich krieche lieber.')
  ], [
    dg('🧒 Kind, 🐸 Frosch', 0, 'Warum sitzt du in der Pfütze?', 1, 'Meine Haut muss nass bleiben.', 0, 'Dann ist der April für dich schön.'),
    dg('🦆 Ente, 🐸 Frosch', 1, 'Ich springe mit langen Beinen weit.', 0, 'Ich watschle auf platten Füßen hinterher.', 0, 'Meine Federn bleiben dabei trocken.'),
    dg('👩 Mutter, 🧒 Kind', 0, 'Warum sind deine Socken so nass?', 1, 'Das Wasser ist in den Stiefel gelaufen.', 0, 'Komm, wir hängen sie zum Trocknen auf.'),
    dg('🧒 Kind, 🐌 Schnecke', 0, 'Wohin kriechst du, kleine Schnecke?', 1, 'Ich trage mein Haus zum Salat.', 0, 'Dann pass gut auf dich auf!'),
    dg('👴 Opa, 🧒 Kind', 1, 'Opa, schau, in der Pfütze ist ein Himmel!', 0, 'Ja, die Pfütze ist ein Spiegel.', 1, 'Dann springe ich mitten in die Wolke.')
  ], [
    dg('🧒 Kind, 🐸 Frosch, 🦆 Ente', 0, 'Wer von euch beiden mag den Regen am liebsten?', 1, 'Ich! Dann bleibt meine Haut schön feucht.', 2, 'Mir ist er gleich, meine Federn halten das Wasser ab.', 0, 'Und ich habe meine Gummistiefel an.'),
    dg('👩 Mutter, 🧒 Kind', 1, 'Darf ich in den Regen hinaus?', 0, 'Ja, aber zieh die Regenjacke und die Gummistiefel an.', 1, 'Und wenn ich trotzdem nass werde?', 0, 'Dann gibt es nachher einen warmen Tee am Ofen.'),
    dg('🐌 Schnecke, 🐸 Frosch', 0, 'Endlich regnet es! Ich strecke meine Fühler weit heraus.', 1, 'Und ich strecke meine lange Zunge heraus und fange Mücken.', 0, 'Bitte fang mich nicht, ich bin doch keine Mücke!', 1, 'Keine Sorge, ich mag nur Fliegen und Mücken.'),
    dg('👦 Junge, 🦆 Ente', 0, 'Warum wirst du im Regen gar nicht nass?', 1, 'Meine Federn sind gut eingefettet, da perlt das Wasser ab.', 0, 'Ich habe dafür meine gelbe Regenjacke an.', 1, 'Dann sind wir beide gut angezogen für den April.'),
    dg('🧒 Kind, 👵 Oma', 0, 'Oma, warum ist das Wetter im April so launisch?', 1, 'Der Winter und der Frühling ziehen noch beide am Wetter.', 0, 'Und wer bleibt am Ende da?', 1, 'Der Frühling. Der Winter legt sich schlafen bis zum Dezember.')
  ]);

  ort({ id: 'wk_fr06c', sheet: 'wk_fr06', name: 'Die Regenwolke', acc: 'die Regenwolke', to: 'zur Regenwolke', dat: 'der Regenwolke',
    unlock: 3, color: '#8a9298', mix: { schlange: 3, wortsuche: 3 },
    intro: 'Über dem Garten hängt eine dicke graue Wolke und gießt die Beete. Die Gärtnerin mit dem gelben Hut freut sich, und der Regenwurm kommt heraus. Trenn die Wortschlangen und such die Wörter im Gitter.',
    outdoor: [
      'Stell dich unter ein Dach oder einen Baum und hör dem Regen zu. Klingt er auf Blättern anders als auf Stein?',
      'Riech nach dem Regen an der Erde. Wie duftet sie?',
      'Such nach einem Schauer einen Regenwurm. Schau ihn an, ohne ihn festzuhalten, und lass ihn weiterkriechen.',
      'Schau in den Himmel: Woher kommen die Wolken, und wohin ziehen sie?'
    ],
    hands: [
      'Tupf mit grauer und weißer Farbe eine dicke Wolke aufs Papier und zieh mit dem Pinsel feine Regenfäden darunter.',
      'Füll ein Glas mit Wasser und leg obendrauf eine Wolke aus Watte. Tropf blaue Farbe darauf, bis es darunter regnet.',
      'Säe mit einem Erwachsenen Kresse auf feuchte Watte und gieß sie jeden Tag ein wenig.'
    ],
    bild: 'Eine graue Regenwolke mit feinen Regenfäden über der Wiese, darunter eine Gärtnerin mit gelbem Hut, ein Regenwurm, eine Schnecke und gelbe Blumen.' });
  put('schlange', [
    sl('Es regnet.'),
    sl('Die Wolke ist grau.'),
    sl('Der Wurm ist nass.'),
    sl('Die Schnecke kriecht.'),
    sl('Der Hut ist gelb.')
  ], [
    sl('Die Gärtnerin trägt einen gelben Hut.'),
    sl('Der Regen gießt die Beete.'),
    sl('Die Schnecke kriecht zum Salat.'),
    sl('Aus der Wolke fallen dicke Tropfen.'),
    sl('Der Regenwurm kommt aus der Erde.')
  ], [
    sl('Nach dem Regen duftet die Erde.'),
    sl('Die Regenwürmer lockern den Boden.'),
    sl('Im April wechseln Sonne und Regen.'),
    sl('Die Wolke zieht über den Garten.'),
    sl('Die Gärtnerin freut sich über den Regen.')
  ]);
  put('wortsuche', [
    su('REGEN NASS', '🌧️ 💧'),
    su('WOLKE HUT', '☁️ 👒'),
    su('WIND SONNE', '🌬️ ☀️'),
    su('BEET ERDE', '🌱 🌍'),
    su('SCHIRM TAU', '☂️ 💧', 6)
  ], [
    su('SCHIRM NASS WIND', '☂️ 💧 🌬️', 6),
    su('PFÜTZE ENTE FROSCH', '💧 🦆 🐸', 6),
    su('TULPE BEET ERDE', '🌷 🌱 🌍'),
    su('WOLKE REGEN HUT', '☁️ 🌧️ 👒'),
    su('HAGEL GRAU KALT', '🧊 ☁️ 🥶')
  ], [
    su('REGEN WOLKE SONNE WIND', '', 6),
    su('PFÜTZE SCHIRM KAPUZE', '', 6),
    su('KANNE BEET SALAT ERBSE', '', 6),
    su('WURM KRESSE ERDE BOHNE', '', 6),
    su('WETTER APRIL GRAU HELL', '', 6)
  ]);

  ort({ id: 'wk_fr06d', sheet: 'wk_fr06', name: 'Der Sonnenfleck', acc: 'den Sonnenfleck', to: 'zum Sonnenfleck', dat: 'dem Sonnenfleck',
    unlock: 5, color: '#c9a95a', mix: { sortier: 3, treppe: 3 },
    intro: 'Hinter der Wolke scheint schon die Sonne. Auf der Bank unter dem blühenden Baum liegt die Katze im warmen Sonnenfleck. Sortier die Wörter in die Körbe und lass die Sätze Stufe für Stufe wachsen.',
    outdoor: [
      'Such draußen einen Sonnenfleck und einen Schattenplatz. Leg die Hand auf den Boden: Wo ist es wärmer?',
      'Setz dich still in die Sonne wie eine Katze und mach die Augen zu. Was hörst du?',
      'Schau, welche Blumen sich in der Sonne öffnen und welche im Schatten noch geschlossen sind.',
      'Stell dich in die Sonne und schau deinen Schatten an. Kannst du ihn zum Tanzen bringen?'
    ],
    hands: [
      'Leg ein Blatt Papier in die Sonne und stell kleine Dinge darauf. Fahr am Nachmittag ihre Schatten mit dem Stift nach.',
      'Mal eine große Sonne und klebe gelbe Blüten oder Papierschnipsel als Strahlen daran.',
      'Knete aus Bienenwachs eine kleine Katze, die sich zusammengerollt hat.'
    ],
    bild: 'Eine Holzbank im Sonnenschein, darauf eine Katze, dahinter ein blühender Baum und gelbe Blumen, oben die Sonne und eine abziehende Wolke.' });
  put('sortier', [
    so('☀️ Sonne, 🌧️ Regen', 'warm, hell, trocken | nass, grau, Tropfen'),
    so('👒 bei Sonne, ☂️ bei Regen', 'Hut, Eis, Ball | Schirm, Stiefel, Kapuze'),
    so('🐸 mag Regen, 🐈 mag Sonne', 'Frosch, Schnecke, Wurm | Katze, Biene, Falter'),
    so('☁️ am Himmel, 🌱 am Boden', 'Wolke, Sonne, Vogel | Erde, Wurm, Pfütze'),
    so('🌷 Blume, 🌳 Baum', 'Tulpe, Rose, Krokus | Birke, Eiche, Linde')
  ], [
    so('☀️ Sonnenwetter, 🌧️ Regenwetter', 'Sonnenstrahl, Schatten, trocken, Sonnenhut | Regentropfen, Pfütze, Wolke, Gummistiefel'),
    so('🐈 Katze, 🐸 Frosch', 'Fell, Pfote, schnurren, Milch | quaken, Teich, Laich, hüpfen'),
    so('🌱 Frühling, ❄️ Winter', 'Knospe, Tulpe, Nestbau, Aprilregen | Schneemann, Schlitten, Eiszapfen, Schneeflocke'),
    so('☂️ hält trocken, 💧 macht nass', 'Schirm, Kapuze, Dach, Regenjacke | Gießkanne, Pfütze, Regenschauer, Gartenschlauch'),
    so('👀 sehen, 👂 hören', 'Regenbogen, Farben, Licht, Schatten | Donner, Rauschen, Prasseln, Vogelgesang')
  ], [
    so('☀️ Sonne, 🌧️ Regen, 🌬️ Wind', 'Sonnenstrahl, blendend, Schatten | prasseln, Regenschauer, Pfütze | pusten, wehen, Drachen'),
    so('🐸 am Teich, 🌳 im Baum, 🌱 in der Erde', 'Frosch, Ente, Seerose | Amsel, Eichhörnchen, Knospe | Regenwurm, Maulwurf, Wurzel'),
    so('👒 Kopf, 🧥 Körper, 👢 Füße', 'Mütze, Kapuze, Sonnenhut | Regenjacke, Pullover, Mantel | Gummistiefel, Socken, Sandalen'),
    so('🌧️ Regen, ❄️ Schnee, ☀️ Sonne', 'Schauer, Nieselregen, Regentropfen | Schneeflocke, Schneeball, Schlitten | Sonnenstrahl, Sonnenhut, Sonnenblume'),
    so('🐈 Katze, 🐌 Schnecke, 🐦 Amsel', 'Schnurrhaare, Samtpfoten, Fell | Schneckenhaus, Fühler, Schleimspur | Schnabel, Federn, Nest')
  ]);
  put('treppe', [
    tr(['Die Katze.', 'Die Katze schläft.', 'Die Katze schläft auf der Bank.'], 'Die Katze schläft auf dem Dach.', false),
    tr(['Die Sonne.', 'Die Sonne scheint.', 'Die Sonne scheint warm.'], 'Die Sonne ist warm.', true),
    tr(['Der Baum.', 'Der Baum blüht.', 'Der Baum blüht rosa.'], 'Der Baum blüht blau.', false),
    tr(['Die Bank.', 'Die alte Bank.', 'Die alte Bank ist aus Holz.'], 'Die Bank ist aus Stein.', false),
    tr(['Blumen.', 'Gelbe Blumen.', 'Gelbe Blumen am Weg.'], 'Am Weg sind gelbe Blumen.', true)
  ], [
    tr(['Ein Fleck.', 'Ein heller Fleck.', 'Ein heller Fleck auf der Wiese.', 'Ein heller Sonnenfleck liegt auf der Wiese.'], 'Auf der Wiese liegt ein dunkler Fleck.', false),
    tr(['Die Katze.', 'Die graue Katze.', 'Die graue Katze putzt sich.', 'Die graue Katze putzt sich in der Sonne.'], 'Die Katze putzt sich.', true),
    tr(['Der Regen.', 'Der Regen hört auf.', 'Der Regen hört auf, die Sonne kommt.'], 'Es regnet immer weiter.', false),
    tr(['Tropfen.', 'Tropfen glitzern.', 'Tropfen glitzern an den Blüten.', 'Viele Tropfen glitzern an den Blüten.'], 'An den Blüten glitzern Tropfen.', true),
    tr(['Der Baum.', 'Der alte Baum.', 'Der alte Baum blüht.', 'Der alte Baum blüht zart rosa.'], 'Der Baum hat noch keine Blüten.', false)
  ], [
    tr(['Die Bank.', 'Die Bank steht in der Sonne.', 'Die Holzbank steht im warmen Sonnenfleck.', 'Die Holzbank steht im warmen Sonnenfleck, und die Katze döst darauf.'], 'Die Katze liegt im Schatten unter der Bank.', false),
    tr(['Die Wolke.', 'Die Wolke zieht weiter.', 'Die dunkle Regenwolke zieht langsam weiter.', 'Die dunkle Regenwolke zieht langsam weiter, und ein Sonnenstrahl bricht hervor.'], 'Nach der Wolke kommt die Sonne.', true),
    tr(['Die gelben Blumen.', 'Die gelben Blumen öffnen sich.', 'Die gelben Blumen öffnen sich, wenn die Sonne scheint.', 'Die gelben Blumen öffnen sich, wenn die Sonne scheint. Bei Regen schließen sie sich.'], 'Die Blumen schließen sich, wenn es regnet.', true),
    tr(['Eine Biene.', 'Eine Biene summt.', 'Eine Biene summt um den blühenden Baum.', 'Eine Biene summt um den blühenden Baum und sammelt Pollen.'], 'Die Biene schläft im Bienenkorb.', false),
    tr(['Das Kind.', 'Das Kind setzt sich.', 'Das Kind setzt sich neben die Katze.', 'Das Kind setzt sich neben die Katze und wärmt sich in der Sonne.'], 'Das Kind und die Katze sitzen in der Sonne.', true)
  ]);

  kap('wk_fr06', 1, 'Unter der Tulpe',
    'Am Morgen scheint die Sonne. Doch kaum ist {name} auf der Wiese, da zieht eine dicke graue Wolke heran. Schon prasseln die Tropfen auf die Blätter. Moosbart kriecht schnell unter eine große gelbe Tulpe. „Komm her, hier bleibt man trocken!“, ruft er. {name} hockt sich dicht daneben und lauscht dem Regen. Bald wird es heller, und die Wolke zieht weiter. Da steht ein Regenbogen über der Wiese, so bunt wie ein Tuch aus Seide.');
  kap('wk_fr06', 2, 'Wo die Blumen ihre Farben holen',
    'Moosbart zeigt auf den Bogen. „Weißt du, woher die Blumen ihre Farben haben?“, fragt er. „Nach jedem Aprilregen borgen sie sich ein wenig vom Regenbogen.“ Die Tulpe nimmt sich Rot und Gelb, das Veilchen ein bisschen Lila. {name} springt durch die Pfützen bis zur Bank. Dort liegt die Katze im warmen Sonnenfleck und blinzelt. In jeder Pfütze spiegelt sich jetzt ein Stück Himmel. „Morgen regnet es bestimmt wieder“, sagt Moosbart zufrieden. „Dann bekommen die Blumen noch mehr Farbe.“');
})(window.L = window.L || {});

/* ---- wk_fr07.js ---- */
/* Lieschen – Wochenkreis Frühling, Woche 7: Am Teich – Froschlaich und Kaulquappen
 * Eigener Teil (tools/wochen_teile/wk_fr07.js), wird mit node tools/wochen_zusammen.mjs in app/js/wochen_fruehling.js gebaut.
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
     Woche 7 (12.–18. April) – Am Teich: Froschlaich und Kaulquappen
     ====================================================================== */
  blatt(7, 'Am Teich', '#6f9a8f', {
    thema: 'Froschlaich und Kaulquappen',
    gruss: 'Am Teich ist es lebendig. Im flachen Wasser liegt Froschlaich wie kleine Glasperlen, und im Schilf bauen die Schwäne ihr Nest.',
    vorschau: 'Bald quakt es am Teich. Im flachen Wasser warten kleine Perlen darauf, Kaulquappen zu werden.',
    spruch: ['Im Teich liegt Laich, so rund und klar,', 'bald schwimmt darin die Quappenschar.', 'Sie wachsen still im Sonnenschein,', 'dann werden es kleine Frösche sein.'],
    fund: { e: '🌾', t: 'Rohrkolben' },
    szene: 'Ein blauer Teich mitten im Grünen, rundherum hohes Schilf mit braunen Rohrkolben. Auf dem Wasser schwimmen zwei weiße Schwäne und braune Enten, am Ufer liegt ein Nest mit Eiern. Vorn ein Holzsteg mit Trittsteinen, links unten zwei Frösche mit ihrem Laich und ein Kind mit roter Mütze. Hinten unter einem großen Baum steht ein alter Fischer mit Strohhut und Angel neben einer Bank.'
  });

  ort({ id: 'wk_fr07a', sheet: 'wk_fr07', name: 'Der Froschlaich', acc: 'den Froschlaich', to: 'zum Froschlaich', dat: 'dem Froschlaich',
    unlock: 0, color: '#7fa37a', mix: { folge: 3, wortleiter: 3 },
    intro: 'Am flachen Ufer sitzen zwei Frösche. Neben ihnen liegt der Laich wie ein Klumpen aus Glasperlen. Bring die Sätze in die richtige Reihenfolge und spring auf der Wortleiter von Wort zu Wort wie ein Frosch.',
    outdoor: [
      'Geh mit einem Erwachsenen an einen Teich und such im flachen Wasser nach Froschlaich. Schau ihn nur an, er bleibt im Teich.',
      'Geh mit einem Erwachsenen ans Ufer und warte ganz still. Hörst du einen Frosch quaken oder ins Wasser platschen?',
      'Spring wie ein Frosch: in die Hocke, Hände auf den Boden, und dann weit nach vorn!',
      'Schau dir mit einem Erwachsenen das Wasser am Ufer genau an. Was schwimmt, krabbelt oder wächst darin?'
    ],
    hands: [
      'Mal einen Frosch in vier Bildern: Laich, Kaulquappe, Kaulquappe mit Beinen, kleiner Frosch.',
      'Knete aus grünem Bienenwachs einen Frosch, der auf einem Seerosenblatt sitzt.',
      'Leg aus kleinen Glasmurmeln oder Linsen einen Laichklumpen und tupf mit dem Filzstift Punkte auf ein Papier darunter.'
    ],
    bild: 'Zwei grüne Frösche am flachen Ufer, daneben ein Klumpen Froschlaich, ein Kind mit roter Mütze und ein kleiner Eimer, dahinter Schilf und Blumen.' });
  put('folge', [
    fo('Der Frosch legt Laich.', 'Aus dem Laich kommen Quappen.', 'Die Quappe wird ein Frosch.'),
    fo('Das Kind schaut ins Wasser.', 'Es sieht den Laich.', 'Es lässt ihn im Teich.'),
    fo('Der Frosch sitzt am Teich.', 'Er sieht eine Fliege.', 'Schnapp, er hat sie.'),
    fo('Die Sonne geht auf.', 'Der Teich wird warm.', 'Die Frösche quaken.'),
    fo('Der Frosch hüpft los.', 'Er springt ins Wasser.', 'Das Wasser spritzt.')
  ], [
    fo('Im März wandern die Frösche zum Teich.', 'Dort legt die Froschmutter ihren Laich.', 'Nach ein paar Tagen zappeln die schwarzen Punkte.', 'Dann schlüpfen kleine Kaulquappen.'),
    fo('Das Kind schöpft mit dem Eimer etwas Wasser.', 'Darin schwimmen zwei Kaulquappen.', 'Das Kind schaut sie ganz genau an.', 'Dann gießt es sie vorsichtig zurück.'),
    fo('Die Kaulquappe hat einen langen Schwanz.', 'Dann wachsen ihr zwei Hinterbeine.', 'Danach kommen die Vorderbeine.', 'Zuletzt verschwindet der Schwanz.'),
    fo('Ein Frosch sitzt auf einem Stein.', 'Er bläst seine Schallblase auf.', 'Laut quakt er über den Teich.', 'Von drüben quakt ein zweiter zurück.'),
    fo('Am Abend wird es still am Teich.', 'Die Sonne sinkt hinter die Bäume.', 'Da fangen die Frösche an zu quaken.', 'Ihr Lied klingt bis ins Dorf.')
  ], [
    fo('Im Frühjahr erwachen die Kröten aus ihrer Winterstarre.', 'In einer milden Nacht wandern sie zu dem Teich, in dem sie selbst geschlüpft sind.', 'Dort wickelt das Weibchen lange Laichschnüre um die Wasserpflanzen.', 'Wochen später krabbeln viele winzige Kröten an Land.'),
    fo('Moosbart findet am Ufer einen Klumpen aus durchsichtigen Perlen.', '„Das ist Froschlaich“, erklärt er {name}.', 'Jeden Tag schauen die beiden nach, was sich verändert.', 'Nach zwei Wochen wimmelt es im Wasser von Kaulquappen.'),
    fo('Die jungen Kaulquappen knabbern Algen von den Steinen.', 'Sie wachsen schnell und bekommen Beine.', 'Bald atmen sie nicht mehr mit Kiemen, sondern mit Lungen.', 'Nun klettern die kleinen Frösche aus dem Wasser.'),
    fo('Ein Reiher stelzt langsam durch das flache Wasser.', 'Die Frösche sehen ihn und tauchen schnell ab.', 'Der Reiher wartet vergeblich und fliegt weiter.', 'Erst dann strecken die Frösche wieder die Köpfe heraus.'),
    fo('{name} legt sich bäuchlings ans Ufer.', 'Das Gesicht ist ganz nah über dem Wasser.', 'Zuerst ist nur das eigene Spiegelbild zu sehen.', 'Doch dann huschen darunter viele kleine Kaulquappen vorbei.')
  ]);
  put('wortleiter', [
    wl('Hand ✋', 'Sand 🏖️', 'Wand 🧱'),
    wl('Boot ⛵', 'Brot 🍞'),
    wl('Reh 🦌', 'Zeh 🦶'),
    wl('Maus 🐭', 'Mais 🌽'),
    wl('Mond 🌙', 'Mund 👄', 'Hund 🐕')
  ], [
    wl('Kahn 🛶', 'Hahn 🐓', 'Zahn 🦷'),
    wl('Löwe 🦁', 'Möwe 🐦'),
    wl('Tanne 🌲', 'Wanne 🛁'),
    wl('Bad 🛁', 'Rad 🚲'),
    wl('Nase 👃', 'Hase 🐇', 'Hose 👖')
  ], [
    wl('Wolke ☁️', 'Wolle 🧶', 'Welle 🌊'),
    wl('Brille 👓', 'Grille 🦗'),
    wl('Glocke 🔔', 'Flocke ❄️'),
    wl('Hummel 🐝', 'Himmel 🌌'),
    wl('Schaf 🐑', 'Schal 🧣')
  ]);

  ort({ id: 'wk_fr07b', sheet: 'wk_fr07', name: 'Der Steg', acc: 'den Steg', to: 'zum Steg', dat: 'dem Steg',
    unlock: 1, color: '#a8875e', mix: { weg: 3, luecke: 4 },
    intro: 'Ein alter Holzsteg führt ein Stück in den Teich hinein. Vorn sitzt ein Kind und lässt die Füße baumeln, und am Ufer führen Trittsteine entlang. Folge den Wegen um den Teich und finde das Wort, das in die Lücke passt.',
    outdoor: [
      'Geh mit einem Erwachsenen auf eine Brücke mit Geländer und schaut zusammen aufs Wasser. Was seht ihr?',
      'Lauf über eine Reihe Steine, ohne den Boden zu berühren. Halt dabei die Arme aus wie Flügel.',
      'Wirf ein Blatt ins Wasser und schau, wohin es treibt. Fließt das Wasser, oder steht es still?',
      'Zähl beim Gehen über einen Holzsteg die Bretter. Knarrt eines davon?'
    ],
    hands: [
      'Bau aus Eisstielen oder kleinen Stöckchen einen Steg und kleb ihn auf zwei Bauklötze.',
      'Mal eine Karte von einem Teich mit Steg, Schilf und Trittsteinen. Zeichne mit dem Finger einen Weg darauf.',
      'Leg aus flachen Steinen im Garten oder auf dem Tisch eine Reihe Trittsteine.'
    ],
    bild: 'Ein Holzsteg ragt in den blauen Teich, vorn sitzt ein Kind, am Ufer steht die Großmutter, daneben eine Ente und eine Reihe grauer Trittsteine.' });
  put('weg', [
    wg('Geh zum Steg. Dann geh zur Ente.', '🌉 Steg, 🦆 Ente, 🐸 Frosch, 🌳 Baum', 'Steg, Ente'),
    wg('Geh zum Frosch. Dann geh zum Schilf.', '🐸 Frosch, 🌾 Schilf, 🦢 Schwan, 🪑 Bank', 'Frosch, Schilf'),
    wg('Lauf zum Baum. Dann lauf zur Bank.', '🌳 Baum, 🪑 Bank, 🌉 Steg, 🦆 Ente', 'Baum, Bank'),
    wg('Geh zum Nest. Dann geh zum Steg.', '🥚 Nest, 🌉 Steg, 🐟 Fisch, 🌷 Tulpe', 'Nest, Steg'),
    wg('Hüpf zum Stein. Dann hüpf zum Frosch.', '⚪ Stein, 🐸 Frosch, 🦆 Ente, 🌾 Schilf', 'Stein, Frosch')
  ], [
    wg('Geh erst über die Trittsteine, dann auf den Steg und dann zur Ente.', '⚪ Trittsteine, 🌉 Steg, 🦆 Ente, 🦢 Schwan, 🌳 Weide', 'Trittsteine, Steg, Ente'),
    wg('Lauf zuerst zur Bank. Dann gehst du zum Schilf und danach zum Nest.', '🪑 Bank, 🌾 Schilf, 🥚 Nest, 🐸 Frosch, 🌉 Steg', 'Bank, Schilf, Nest'),
    wg('Geh zuerst zum Frosch, dann zum Schwan und zum Schluss zur Weide.', '🐸 Frosch, 🦢 Schwan, 🌳 Weide, 🦆 Ente, 🪑 Bank', 'Frosch, Schwan, Weide'),
    wg('Erst besuchst du die Ente. Danach gehst du zum Steg und dann zum Fischer.', '🦆 Ente, 🌉 Steg, 🎣 Fischer, 🌾 Schilf, 🐸 Frosch', 'Ente, Steg, Fischer'),
    wg('Geh zum Schilf, dann zum Teich und zuletzt zur Bank.', '🌾 Schilf, 🏞️ Teich, 🪑 Bank, 🌳 Weide, 🦢 Schwan', 'Schilf, Teich, Bank')
  ], [
    wg('Bevor du auf den Steg gehst, schau beim Froschlaich vorbei. Zuletzt setzt du dich zum Fischer.', '🌉 Steg, 🐸 Froschlaich, 🎣 Fischer, 🦢 Schwan, 🌾 Schilf, 🦆 Ente', 'Froschlaich, Steg, Fischer'),
    wg('Lauf über die Trittsteine zum Schilf. Geh dann zum Nest, aber nicht zu nah an den Schwan. Zum Schluss ruhst du dich auf der Bank aus.', '⚪ Trittsteine, 🌾 Schilf, 🥚 Nest, 🦢 Schwan, 🪑 Bank, 🌳 Weide', 'Trittsteine, Schilf, Nest, Bank'),
    wg('Der Fischer ruft: Hol bitte den Eimer vom Steg und bring ihn mir unter die Weide! Danach darfst du zu den Enten gehen.', '🌉 Steg, 🌳 Weide, 🦆 Enten, 🐸 Frosch, 🌾 Schilf', 'Steg, Weide, Enten'),
    wg('Erst gehst du zum Ufer, wo die Frösche quaken. Danach läufst du um das Schilf herum bis zum Steg. Dort wartet die Ente auf dich.', '🐸 Frösche, 🌾 Schilf, 🌉 Steg, 🦆 Ente, 🦢 Schwan, 🪑 Bank', 'Frösche, Schilf, Steg, Ente'),
    wg('Geh nicht gleich auf den Steg. Schau zuerst nach dem Nest im Schilf und dann nach den Fischen. Erst danach gehst du auf den Steg.', '🌉 Steg, 🥚 Nest, 🐟 Fische, 🦢 Schwan, 🌳 Weide', 'Nest, Fische, Steg')
  ]);
  put('luecke', [
    lu('Die Ente schwimmt im _.', 'Teich', 'Ofen', 'Schrank'),
    lu('Der Frosch _.', 'quakt', 'bellt', 'muht'),
    lu('Das Kind sitzt auf dem _.', 'Steg', 'Mond', 'Wal'),
    lu('Der Fisch hat _.', 'Flossen', 'Federn', 'Hufe'),
    lu('Im Teich ist _.', 'Wasser', 'Brot', 'Wolle')
  ], [
    lu('Das Kind lässt die Füße ins _ baumeln.', 'Wasser', 'Feuer', 'Mehl'),
    lu('Am Steg ist ein kleines _ festgebunden.', 'Boot', 'Buch', 'Brot'),
    lu('Die Ente taucht und sucht _.', 'Futter', 'Schuhe', 'Kreide'),
    lu('Unter dem Steg flitzen kleine _ hin und her.', 'Fische', 'Kühe', 'Häuser'),
    lu('Die Bretter vom Steg sind aus _.', 'Holz', 'Wolle', 'Zucker')
  ], [
    lu('Der alte Steg knarrt bei jedem Schritt, denn seine _ sind schon morsch.', 'Bretter', 'Fenster', 'Federn'),
    lu('Vom Steg aus sieht man die Kaulquappen, die im _ Wasser am Ufer wimmeln.', 'flachen', 'trockenen', 'heißen'),
    lu('Die Ente führt ihre Küken ans Ufer, wo sie sich im _ verstecken.', 'Schilf', 'Ofen', 'Schornstein'),
    lu('Wenn ein Stein ins Wasser fällt, breiten sich kreisrunde _ aus.', 'Wellen', 'Wolken', 'Würfel'),
    lu('Die Großmutter steht am Ufer und hält ihre Hand ins kühle _.', 'Wasser', 'Brot', 'Papier')
  ]);

  ort({ id: 'wk_fr07c', sheet: 'wk_fr07', name: 'Das Schilf', acc: 'das Schilf', to: 'zum Schilf', dat: 'dem Schilf',
    unlock: 3, color: '#8b7a4f', mix: { wer: 3, silben: 4 },
    intro: 'Am Rand des Teichs wächst hohes Schilf mit braunen Rohrkolben. Dazwischen haben die Schwäne ihr Nest gebaut, und die Enten schwimmen vorbei. Finde heraus, wer gemeint ist, und setz die Silben zusammen.',
    outdoor: [
      'Such am Wasser Schilf oder hohes Gras. Hör zu, wie der Wind darin raschelt.',
      'Beobachte Enten oder Schwäne aus der Ferne. Wie schwimmen sie? Wie tauchen sie?',
      'Bleib an einem Schilfgürtel stehen und lausche. Singt irgendwo ein kleiner Vogel im Schilf?',
      'Geh ganz leise wie ein Reiher: ein langsamer Schritt, stehen bleiben, schauen, wieder ein Schritt.'
    ],
    hands: [
      'Schneid mit einem Erwachsenen einen trockenen Schilfhalm ab und blas hinein. Kannst du einen Ton machen?',
      'Mal mit Wachsblöckchen hohes Schilf mit braunen Kolben und einen weißen Schwan dazwischen.',
      'Bau aus Zweigen, Gras und Moos ein kleines Nest und leg drei Steinchen als Eier hinein.'
    ],
    bild: 'Hohes grünes Schilf mit braunen Rohrkolben am Teichufer, zwei weiße Schwäne und braune Enten auf dem Wasser, am Ufer ein Nest mit hellen Eiern.' });
  put('wer', [
    wr('Der Schwan ist weiß. *Er* schwimmt.', '🦢 Schwan, 🦆 Ente', 0),
    wr('Die Ente hat ein Nest. *Es* ist im Schilf.', '🦆 Ente, 🥚 Nest', 1),
    wr('Die Ente sieht den Fisch. *Er* ist klein.', '🦆 Ente, 🐟 Fisch', 1),
    wr('Der Schwan sieht die Ente. *Sie* ist braun.', '🦢 Schwan, 🦆 Ente', 1),
    wr('Das Schilf ist hoch. *Es* rauscht.', '🌾 Schilf, 🦢 Schwan', 0)
  ], [
    wr('Die Schwanenmutter sitzt auf dem Nest. *Sie* wärmt die Eier.', '🦢 Schwanenmutter, 🥚 Nest', 0),
    wr('Der Wind weht durch das Schilf. *Es* raschelt leise.', '🌬️ Wind, 🌾 Schilf', 1),
    wr('Die Ente führt das Küken ans Ufer. *Es* piepst ganz leise.', '🦆 Ente, 🐣 Küken', 1),
    wr('Der kleine Vogel baut sein Nest im Schilf. *Es* hängt zwischen den Halmen.', '🐦 Vogel, 🥚 Nest', 1),
    wr('Die Ente schimpft mit dem Schwan. *Er* ist ihr zu nah gekommen.', '🦆 Ente, 🦢 Schwan', 1)
  ], [
    wr('Zwischen den Halmen liegt das Nest der Schwäne. Fünf große Eier liegen darin, und die Mutter wärmt *sie* Tag und Nacht.', '🥚 Eier, 🌾 Halme', 0),
    wr('Die Ente schwimmt mit ihren Küken durch das Schilf. Plötzlich bleibt *eines* zurück und piepst.', '🦆 Ente, 🐣 Küken', 1),
    wr('Der Rohrkolben trägt eine braune Kappe. Im Herbst platzt *sie* auf, und weiße Wolle fliegt heraus.', '🌾 Rohrkolben, 🟤 Kappe', 1),
    wr('Der Schwan stellt die Flügel auf, als die Katze kommt. *Sie* bekommt einen Schreck und läuft fort.', '🦢 Schwan, 🐈 Katze', 1),
    wr('Am Ufer wartet ein Frosch auf eine Mücke. Als *sie* vorbeisummt, schnappt er zu.', '🐸 Frosch, 🦟 Mücke', 1)
  ]);
  put('silben', [
    si('En|te', '🦆'), si('Was|ser', '💧'), si('Kü|ken', '🐣'), si('Schwä|ne', '🦢'), si('U|fer', '🏞️')
  ], [
    si('Schilf|rohr', '🌾'), si('Frö|sche', '🐸'), si('Schwa|nen|nest', '🦢'), si('Ru|der|boot', '🛶'), si('Wel|len', '🌊')
  ], [
    si('Kaul|quap|pe', '🐸', 'ku'), si('Rohr|kol|ben', '🌾', 'lo'), si('Was|ser|lin|se', '💧', 'ra'), si('Frosch|kö|nig', '👑', 'ka'), si('Schwa|nen|fe|der', '🦢', 'ri')
  ]);

  ort({ id: 'wk_fr07d', sheet: 'wk_fr07', name: 'Die alte Weide', acc: 'die alte Weide', to: 'zur alten Weide', dat: 'der alten Weide',
    unlock: 5, color: '#7d8a5a', mix: { brief: 2, raus: 4 },
    intro: 'Unter der alten Weide steht der Fischer mit seinem Strohhut. Er angelt nur selten, lieber schnitzt er kleine Fische aus Holz und schaut dem Teich zu. Heute hat er Briefe für dich. Und finde das Wort, das nicht zu den anderen passt.',
    outdoor: [
      'Such einen alten Baum und leg beide Arme um seinen Stamm. Reichen deine Arme herum?',
      'Setz dich mit einem Erwachsenen still an einen Teich oder Bach wie der alte Fischer. Was bewegt sich, wenn du lange genug schaust?',
      'Sammle unter einem Baum kleine Zweige und Rindenstücke für ein Bild.',
      'Schau, ob die Bäume schon grüne Blätter haben. Welcher Baum ist der erste?'
    ],
    hands: [
      'Schnitz mit einem Erwachsenen aus einem weichen Stück Holz oder aus Seife einen kleinen Fisch.',
      'Flecht aus drei langen Grashalmen oder Wollfäden einen Zopf.',
      'Schreib oder mal einen kleinen Brief an jemanden, den du gern hast.'
    ],
    bild: 'Unter einem großen alten Baum steht ein Fischer mit Strohhut und Angel, daneben eine Holzbank mit einem geschnitzten Fisch und bunte Frühlingsblumen.' });
  put('brief', [
    br('Der Fischer', 'Hallo {name}! Ich sitze unter der Weide. Komm doch zu mir.', fr('Wo sitzt der Fischer?', 'unter der Weide | im Boot | auf dem Dach', 0)),
    br('Die Ente', 'Hallo {name}! Ich habe sechs Küken. Sie sind gelb und klein.', fr('Wie sind die Küken?', 'groß und grau | gelb und klein | rot und rund', 1)),
    br('Der Frosch', 'Hallo {name}! Heute Abend singe ich am Teich. Hör gut zu!', fr('Wann singt der Frosch?', 'am Morgen | am Mittag | am Abend', 2)),
    br('Moosbart', 'Hallo {name}! Ich warte am Steg. Bring bitte den Eimer mit.', fr('Was soll {name} mitbringen?', 'den Eimer | den Hut | den Ball', 0)),
    br('Der Schwan', 'Hallo {name}! Bitte geh nicht so nah ans Schilf. Dort ist mein Nest.', fr('Was ist im Schilf?', 'ein Boot | das Nest | ein Fisch', 1))
  ], [
    br('Der alte Fischer', 'Hallo {name}! Ich habe einen kleinen Fisch aus Holz geschnitzt. Er liegt auf der Bank unter der Weide. Er gehört dir.', fr('Woraus ist der Fisch?', 'aus Holz | aus Stein | aus Wolle', 0), fr('Wo liegt der Fisch?', 'im Teich | auf der Bank | im Boot', 1)),
    br('Die Großmutter', 'Hallo {name}! Am Samstag gehen wir zum Teich. Zieh Stiefel an, das Ufer ist matschig. Ich bringe Tee mit.', fr('Warum soll {name} Stiefel anziehen?', 'Das Ufer ist matschig. | Es schneit. | Der Weg ist weit.', 0)),
    br('Die Weide', 'Hallo {name}! Ich bin schon sehr alt. Mein Stamm ist innen hohl. Darin wohnt eine kleine Meise.', fr('Wer wohnt im Stamm der Weide?', 'ein Fuchs | eine Meise | eine Eule', 1)),
    br('Moosbart', 'Hallo {name}! Der Froschlaich hat schwarze Punkte bekommen. Bald schlüpfen die Kaulquappen. Komm morgen früh!', fr('Was hat der Froschlaich bekommen?', 'schwarze Punkte | grüne Blätter | weiße Federn', 0), fr('Wann soll {name} kommen?', 'heute Abend | morgen früh | im Sommer', 1)),
    br('Die Ente', 'Hallo {name}! Meine Küken lernen heute schwimmen. Das Kleinste traut sich noch nicht. Magst du ihm Mut machen?', fr('Was lernen die Küken heute?', 'fliegen | schwimmen | singen', 1))
  ], [
    br('Der alte Fischer', 'Hallo {name}! Seit vielen Jahren sitze ich unter dieser Weide. Ich angle nur noch selten. Viel lieber schaue ich dem Teich zu: den Schwänen im Schilf, den Fröschen am Ufer und den Fischen im klaren Wasser. Wer still sitzt, sieht am meisten.', fr('Was tut der Fischer am liebsten?', 'Er angelt den ganzen Tag. | Er schaut dem Teich zu. | Er rudert über den Teich.', 1), fr('Wer sieht am meisten?', 'wer still sitzt | wer schnell läuft | wer laut ruft', 0)),
    br('Moosbart', 'Hallo {name}! Heute Nacht sind viele Kröten über den Weg zum Teich gewandert. Ein paar Kinder haben ihnen mit Eimern geholfen, damit sie sicher ankommen. Morgen Abend helfen wir auch mit. Nimm eine Taschenlampe mit.', fr('Wohin wandern die Kröten?', 'in den Wald | zum Teich | ins Dorf', 1), fr('Was soll {name} mitnehmen?', 'eine Taschenlampe | einen Eimer | eine Decke', 0)),
    br('Die Weide', 'Hallo {name}! Im Winter war ich kahl und grau. Jetzt hängen meine langen Zweige bis ins Wasser, und kleine grüne Blätter wachsen daran. Die Fische schwimmen gern in meinem Schatten. Wenn du willst, schneidet dir der Fischer eine Rute ab, und ihr flechtet ein Körbchen.', fr('Wohin hängen die Zweige der Weide?', 'bis ins Wasser | bis zum Himmel | bis zum Haus', 0), fr('Was kann man aus der Rute flechten?', 'eine Mütze | ein Körbchen | einen Schal', 1)),
    br('Die Schwanenmutter', 'Hallo {name}! Im Schilf liegen meine fünf großen Eier. Wenn ich fresse, bewacht der Schwanenvater das Nest. Bitte komm uns nicht zu nah, sonst faucht er. In einem Monat schwimmen wir mit den Jungen über den Teich.', fr('Wie viele Eier liegen im Nest?', 'drei | fünf | acht', 1), fr('Wer bewacht das Nest, wenn die Mutter frisst?', 'der Schwanenvater | die Ente | der Fischer', 0)),
    br('Die Großmutter', 'Hallo {name}! Weißt du, warum die Frösche abends so laut quaken? Die Männchen rufen nach den Weibchen. Jeder Frosch hat eine eigene Stimme. Wenn wir still am Ufer sitzen, können wir sie auseinanderhalten. Ich freue mich auf unseren Abend am Teich.', fr('Wer quakt am Abend so laut?', 'die Männchen | die Weibchen | die Kaulquappen', 0), fr('Wo wollen die beiden sitzen?', 'auf dem Steg | still am Ufer | im Boot', 1))
  ]);
  put('raus', [
    rs('Frosch Fisch Ente *Bett', 'Die anderen leben am Teich.'),
    rs('*Brot Weide Birke Eiche', 'Die anderen sind Bäume.'),
    rs('Teich See Bach *Berg', 'Bei den anderen ist Wasser.'),
    rs('Ast Zweig Blatt *Fisch', 'Die anderen gehören zu einem Baum.'),
    rs('Ente Schwan Gans *Hund', 'Die anderen sind Vögel.')
  ], [
    rs('Frosch Kröte Molch *Maus', 'Die anderen leben im Wasser und an Land.'),
    rs('Angel Kescher Köder *Kissen', 'Die anderen braucht man zum Angeln.'),
    rs('Schilf Seerose Rohrkolben *Kaktus', 'Die anderen wachsen am Wasser.'),
    rs('schwimmen tauchen paddeln *klettern', 'Die anderen tut man im Wasser.'),
    rs('Forelle Karpfen Hecht *Amsel', 'Die anderen sind Fische.')
  ], [
    rs('Weidenkätzchen Weidenrute Weidenkorb *Kuhweide', 'Die anderen kommen vom Weidenbaum. Auf der Kuhweide grasen Kühe.'),
    rs('Kiemen Flossen Schuppen *Federn', 'Die anderen hat ein Fisch. Federn hat ein Vogel.'),
    rs('Seerose Wasserlinse Rohrkolben *Gänseblümchen', 'Die anderen wachsen im oder am Wasser. Das Gänseblümchen wächst auf der Wiese.'),
    rs('Laich Kaulquappe Jungfrosch *Raupe', 'Die anderen gehören zum Leben eines Frosches. Aus der Raupe wird ein Schmetterling.'),
    rs('morsch alt knorrig *flink', 'Die anderen passen zu einem alten Baum.')
  ]);

  kap('wk_fr07', 1, 'Perlen im Teich',
    'Am Teich ist es noch kühl. {name} kniet am Ufer und schaut ins flache Wasser. Dort liegt ein Klumpen aus vielen durchsichtigen Perlen. In jeder Perle sitzt ein kleiner schwarzer Punkt. „Das ist Froschlaich“, sagt Moosbart leise. „Wir lassen ihn hier, wo er hingehört. Die Sonne wärmt das Wasser, und die Punkte wachsen.“ Vom Schilf her quakt ein Frosch, als wollte er sagen: Genau so ist es.');
  kap('wk_fr07', 2, 'Ein gutes Frühlingskitzeln',
    'Ein paar Tage später sitzen Moosbart und {name} vorn auf dem Steg. Unter ihnen wimmelt es von kleinen schwarzen Kaulquappen. Sie wedeln mit den Schwänzchen und knabbern an den Wasserpflanzen. Unter der alten Weide steht der Fischer und lächelt. „Im Sommer haben sie Beine“, ruft er herüber, „dann hüpfen sie euch vor die Füße.“ Moosbart lässt die Beine baumeln, bis seine Zehen das Wasser berühren. „Kitzelt das?“, fragt {name}. „Ein wenig“, lacht Moosbart. „Aber es ist ein gutes Frühlingskitzeln.“');
})(window.L = window.L || {});

/* ---- wk_fr08.js ---- */
/* Lieschen – Wochenkreis Frühling, Woche 8: Kirschblüte und Bienen
 * Eigener Teil (tools/wochen_teile/wk_fr08.js), wird mit node tools/wochen_zusammen.mjs in app/js/wochen_fruehling.js gebaut.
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
     Woche 8 (19.–25. April) – Kirschblüte und Bienen
     ====================================================================== */
  blatt(8, 'Kirschblüte', '#c99aa3', {
    thema: 'Kirschblüte und Bienen',
    gruss: 'Der Kirschbaum blüht so weiß, als hätte es geschneit. Überall summt es: Die Bienen fliegen aus und holen sich den ersten süßen Nektar.',
    vorschau: 'Bald blühen die Kirschbäume weiß wie Schnee, und in den Zweigen summen die Bienen.',
    spruch: ['Der Kirschbaum steht im weißen Kleid,', 'die Bienen summen weit und breit.', 'Sie tragen Staub von Blüt zu Blüt,', 'damit im Sommer Frucht erglüht.'],
    fund: { e: '🌸', t: 'Kirschblütenzweig' },
    szene: 'Ein Obstgarten in voller Blüte unter hellem Himmel: Viele Bäume tragen weiße und rosa Blüten. Vorn rechts lehnt eine Leiter an einem großen Kirschbaum, darunter liegen Blütenblätter und ein Kind schaut hinauf. Links drei bunte Bienenkästen mit Bienen, in der Mitte eine Wiese mit roten Tulpen und Schmetterlingen. Hinten sitzt die Imkerin mit Hut auf einer Bank neben einem Bienenkorb aus Stroh.'
  });

  ort({ id: 'wk_fr08a', sheet: 'wk_fr08', name: 'Der Kirschbaum', acc: 'den Kirschbaum', to: 'zum Kirschbaum', dat: 'dem Kirschbaum',
    unlock: 0, color: '#d3a3ab', mix: { kompo: 3, fehler: 4 },
    intro: 'Der alte Kirschbaum blüht über und über. An seinem Stamm lehnt eine Leiter, und in der Krone summen die Bienen. Setz lange Wörter aus ihren Teilen zusammen und finde das Quatschwort im Satz.',
    outdoor: [
      'Such einen blühenden Baum. Stell dich darunter und schau nach oben. Hörst du die Bienen?',
      'Riech an einer Blüte, ohne sie abzupflücken. Duftet sie?',
      'Sammle ein paar Blütenblätter, die schon am Boden liegen, und lass sie aus deiner Hand fliegen wie Schnee.',
      'Leg die Hand an den Stamm eines Obstbaums. Fühlt sich die Rinde rau oder glatt an?'
    ],
    hands: [
      'Tupf mit dem Finger weiße und rosa Farbe als Blüten auf einen gemalten braunen Ast.',
      'Kleb heruntergefallene Blütenblätter auf ein Papier und mal einen Baum dazu.',
      'Füll mit einem Erwachsenen ein Säckchen mit Kirschkernen und näh es zu. Im Winter wird daraus ein warmes Kissen.'
    ],
    bild: 'Ein großer Kirschbaum voller weißer Blüten, an seinem Stamm lehnt eine Leiter, darunter liegen Blütenblätter im Gras, ein Kind schaut hinauf, eine Biene fliegt.' });
  put('kompo', [
    ko('Kirsch+baum', '🌸'),
    ko('Baum+stamm', '🌳'),
    ko('Kirsch+kern', '🍒'),
    ko('Gras+halm', '🌱'),
    ko('Nest+bau', '🐦')
  ], [
    ko('Blü|ten+blatt', '🌸'),
    ko('Lei|ter+spros|se'),
    ko('Bie|nen+flug', '🐝'),
    ko('Früh|lings+duft', '🌷'),
    ko('Kir|schen+korb', '🧺')
  ], [
    ko('Blü|ten+schnee', '🌸', ['Eis']),
    ko('Bie|nen+wei|de', '🐝', ['Hut']),
    ko('Kirsch+kern+kis|sen', '🍒', ['Stein']),
    ko('Baum+kro|ne', '🌳', ['Rad']),
    ko('Ap|fel+baum+blü|te', '🍎', ['Ast'])
  ]);
  put('fehler', [
    fe('Der Baum blüht weiß.', 'Baum', 'Bauch', 'Daumen', 'Raupe'),
    fe('Ich steige auf die Leiter.', 'Leiter', 'Liter', 'Lineal', 'Löffel'),
    fe('Die Biene fliegt zur Blüte.', 'Blüte', 'Bluse', 'Butter', 'Brille'),
    fe('Im Baum singt ein Vogel.', 'Vogel', 'Nagel', 'Hobel', 'Sattel'),
    fe('Die Blüten sind weiß.', 'weiß', 'heiß', 'laut', 'eckig')
  ], [
    fe('Unter dem Kirschbaum liegen weiße Blütenblätter.', 'Blütenblätter', 'Butterbrote', 'Briefmarken', 'Bettdecken'),
    fe('Die Bienen holen Nektar aus den Blüten.', 'Nektar', 'Nebel', 'Nudeln', 'Nadeln'),
    fe('Auf dem Ast sitzt eine Amsel.', 'Amsel', 'Ampel', 'Angel', 'Achsel'),
    fe('Die Biene trägt gelben Pollen an den Beinen.', 'Pollen', 'Pudding', 'Pfeffer', 'Pullover'),
    fe('Im Frühling blühen die Kirschbäume.', 'Frühling', 'Frühstück', 'Fernseher', 'Fahrrad')
  ], [
    fe('Wenn der Kirschbaum blüht, sieht er aus, als hätte es geschneit.', 'geschneit', 'geschnitten', 'gestrickt', 'gesungen'),
    fe('Ohne die Bienen gäbe es im Sommer kaum Kirschen.', 'Kirschen', 'Kissen', 'Kisten', 'Kirchen'),
    fe('Der Gärtner stellt die Leiter vorsichtig an den Stamm.', 'Stamm', 'Strand', 'Strumpf', 'Stern'),
    fe('Die Blütenblätter segeln wie Schneeflocken zu Boden.', 'Schneeflocken', 'Schneebesen', 'Schnecken', 'Schnürsenkel'),
    fe('Der Duft der Blüten lockt viele Insekten an.', 'Insekten', 'Inseln', 'Kartoffeln', 'Eimer')
  ]);

  ort({ id: 'wk_fr08b', sheet: 'wk_fr08', name: 'Die Bienenstöcke', acc: 'die Bienenstöcke', to: 'zu den Bienenstöcken', dat: 'den Bienenstöcken',
    unlock: 1, color: '#c9a24f', mix: { wfrage: 3, wortfamilie: 3 },
    intro: 'Am Rand der Obstwiese stehen drei Bienenkästen: ein gelber, ein grauer und ein rosa Kasten. Vor jedem Flugloch summt es. Lies genau und tipp das Wort an, das die Frage beantwortet. Und sammle die Wörter, die zu einer Familie gehören.',
    outdoor: [
      'Schau aus sicherem Abstand einem Bienenkasten oder einer blühenden Hecke zu. Wie viele Bienen siehst du in einer Minute?',
      'Bleib ruhig stehen, wenn eine Biene um dich fliegt. Sie sucht Blüten, nicht dich.',
      'Such eine Biene auf einer Blüte. Siehst du die gelben Pollen an ihren Beinen?',
      'Stell im Garten eine flache Schale mit Wasser und Steinen auf. So haben die Bienen eine Tränke.'
    ],
    hands: [
      'Mal drei Bienenkästen in deinen Lieblingsfarben und viele kleine Bienen davor.',
      'Bau aus einer leeren Dose und Bambusröhrchen oder hohlen Stängeln ein kleines Haus für Wildbienen.',
      'Leg aus Strohhalmstücken oder Zahnstochern Sechsecke wie die Zellen einer Wabe.'
    ],
    bild: 'Drei Bienenkästen aus Holz in Gelb, Grau und Rosa auf der Wiese, davor fliegen Bienen, daneben gelbe und weiße Blumen.' });
  put('wfrage', [
    wf('Die Bienen wohnen im Kasten. Er ist gelb.', 'Wo wohnen die Bienen?', 'Kasten'),
    wf('Eine Biene fliegt zur Tulpe. Sie holt Nektar.', 'Wohin fliegt die Biene?', 'Tulpe'),
    wf('Die Bienen summen laut. Die Sonne ist warm.', 'Wie ist die Sonne?', 'warm'),
    wf('Am Kasten ist ein Loch. Da fliegen die Bienen hinein.', 'Was ist am Kasten?', 'Loch'),
    wf('Die Königin legt Eier. Sie ist groß.', 'Wer legt Eier?', 'Königin')
  ], [
    wf('Vor den Bienenkästen blühen gelbe Blumen. Die Bienen fliegen den ganzen Tag hin und her.', 'Welche Farbe haben die Blumen?', 'gelbe'),
    wf('Im grauen Kasten wohnt das größte Volk. Dort summt es am lautesten.', 'In welchem Kasten wohnt das größte Volk?', 'grauen'),
    wf('Die Wächterbienen sitzen am Flugloch. Sie passen auf, dass keine fremde Biene hineinkommt.', 'Wo sitzen die Wächterbienen?', 'Flugloch'),
    wf('Am Morgen fliegen die Bienen aus. Am Abend kommen sie mit gelben Pollen zurück.', 'Wann fliegen die Bienen aus?', 'Morgen'),
    wf('Eine Biene tanzt auf der Wabe. So zeigt sie den anderen, wo die Kirschblüten sind.', 'Was zeigt die Biene den anderen?', 'Kirschblüten')
  ], [
    wf('In einem Bienenvolk leben im Frühling viele tausend Bienen. Fast alle sind Arbeiterinnen. Es gibt nur eine einzige Königin, und im Sommer kommen noch die Drohnen dazu.', 'Wie viele Königinnen hat ein Volk?', 'eine', 'einzige'),
    wf('Die jungen Bienen bleiben zuerst im Stock. Sie putzen die Zellen, füttern die Larven und bauen Waben. Erst später fliegen sie hinaus und sammeln Nektar.', 'Was bauen die jungen Bienen?', 'Waben'),
    wf('Die Imkerin stellt die Bienenkästen im Frühling an den Rand der Obstwiese. Dort finden die Bienen viele Blüten. Dafür tragen sie den Blütenstaub von Baum zu Baum.', 'Wohin stellt die Imkerin die Kästen?', 'Rand', 'Obstwiese'),
    wf('Bei Regen bleiben die Bienen lieber zu Hause. Dann ist es im Stock eng und warm. Sobald die Sonne scheint, summt es wieder vor dem Flugloch.', 'Wann bleiben die Bienen zu Hause?', 'Regen'),
    wf('Wenn eine Biene viele Blüten gefunden hat, fliegt sie zurück zum Stock. Dort tanzt sie auf der Wabe einen kleinen Kreis. Die anderen Bienen riechen den Duft an ihr und fliegen los.', 'Was riechen die anderen Bienen?', 'Duft')
  ]);
  put('wortfamilie', [
    wm('bien', 'Biene Bienenkorb *Birne', '🐝'),
    wm('summ', 'summen summt *Sonne', '🐝'),
    wm('blüh', 'blühen blüht *Bluse', '🌸'),
    wm('flieg', 'fliegen Fliege *Flöte', '🐝'),
    wm('honig', 'Honig Honigbrot *Hose', '🍯')
  ], [
    wm('bien', 'Biene Bienenstock Bienenwachs *Birne *Bühne', '🐝'),
    wm('wabe', 'Wabe Honigwabe Wabenbau *Waage', '🍯'),
    wm('imker', 'Imker Imkerin Imkerei *Eimer', '🐝'),
    wm('samm', 'sammeln Sammlerin Sammelkorb *Samen *Salami', '🧺'),
    wm('stech', 'stechen stechend Stechmücke *Stecker *strecken', '🐝')
  ], [
    wm('flieg', 'fliegen Fliege Flieger fliegt *Flieder *Fliese', '🐝'),
    wm('flug', 'Flug Flugloch Ausflug *Pflug *Fluss', '🐝'),
    wm('honig', 'Honig Honigglas honigsüß Waldhonig *Hornisse', '🍯'),
    wm('wachs', 'Wachs Bienenwachs Wachskerze wächsern *wachsen *Wachtel', '🕯️'),
    wm('blüh', 'blühen Blüte Blütenstaub verblüht *Bluse *blutig', '🌸')
  ]);

  ort({ id: 'wk_fr08c', sheet: 'wk_fr08', name: 'Die Blütenwiese', acc: 'die Blütenwiese', to: 'zur Blütenwiese', dat: 'der Blütenwiese',
    unlock: 3, color: '#c7785c', mix: { paare: 3, genau: 4 },
    intro: 'Mitten im Obstgarten leuchtet eine Wiese voller Tulpen. Schmetterlinge flattern darüber, und im Gras sitzt ein Hase. Such die Karten, die zusammengehören, und lies ganz genau.',
    outdoor: [
      'Geh auf eine Wiese und zähl, wie viele verschiedene Blumen du findest.',
      'Folge mit den Augen einem Schmetterling. Wo landet er?',
      'Leg dich ins Gras und schau zwischen den Halmen hindurch. Welche kleinen Tiere krabbeln dort?',
      'Pflück mit Erlaubnis ein paar Gänseblümchen und leg zu Hause einen kleinen Kranz auf den Tisch.'
    ],
    hands: [
      'Falte ein Papier in der Mitte, tropf Farbe auf eine Hälfte und klapp es zu. Es entsteht ein Schmetterling.',
      'Press eine Blüte zwischen zwei Blättern Papier in einem dicken Buch.',
      'Mal eine Tulpe mit Wachsfarbe: erst den grünen Stängel, dann die rote Blüte wie einen Kelch.'
    ],
    bild: 'Eine Blumenwiese mit roten und rosa Tulpen und kleinen gelben und lila Blumen, darüber flattern ein weißer und ein gelber Schmetterling.' });
  put('paare', [
    pa('bild', 'Biene-🐝, Tulpe-🌷, Hase-🐇, Falter-🦋, Sonne-☀️'),
    pa('reim', 'Hase-Nase, Gras-Glas, Blatt-satt, Tau-blau, Wiese-Riese'),
    pa('gegenteil', 'groß-klein, warm-kalt, hell-dunkel, laut-leise, nass-trocken'),
    pa('bild', 'Blume-🌼, Raupe-🐛, Käfer-🐞, Kirsche-🍒, Vogel-🐦'),
    pa('reim', 'Maus-Haus, Bein-Stein, Ball-Stall, Hut-gut, Rose-Hose')
  ], [
    pa('gegenteil', 'früh-spät, oben-unten, viel-wenig, langsam-schnell, offen-geschlossen'),
    pa('reim', 'Blüte-Güte, Wiese-Brise, Falter-Alter, Biene-Schiene, Hummel-Bummel'),
    pa('bild', 'Schmetterling-🦋, Marienkäfer-🐞, Schnecke-🐌, Löwenzahn-🌼, Hummel-🐝'),
    pa('gegenteil', 'aufwachen-einschlafen, kommen-gehen, lachen-weinen, finden-verlieren, geben-nehmen'),
    pa('bild', 'Tulpe-🌷, Rose-🌹, Sonnenblume-🌻, Kirschblüte-🌸, Kleeblatt-🍀')
  ], [
    pa('gegenteil', 'aufblühen-verblühen, Anfang-Ende, gesund-krank, mutig-ängstlich, sammeln-verstreuen'),
    pa('reim', 'Kirschbaum-Blütentraum, Wiesengras-Wasserglas, Schmetterling-Fingerring, Löwenzahn-Wetterhahn, Sonnenschein-Kämmerlein'),
    pa('bild', 'Marienkäfer-🐞, Honigwabe-🍯, Regenbogen-🌈, Schneckenhaus-🐌, Gänseblümchen-🌼'),
    pa('gegenteil', 'Sonnenaufgang-Sonnenuntergang, Sommer-Winter, Vormittag-Nachmittag, Ankunft-Abschied, hinauf-hinunter'),
    pa('reim', 'Blütenzweig-Kuchenteig, Bienenhaus-Fledermaus, Wiesenrand-Gartenland, Frühlingswind-Wirbelwind, Vogelnest-Maienfest')
  ]);
  put('genau', [
    gn('Die Biene summt.', 'Die Birne summt.', 'Die Bohne summt.'),
    gn('Der Hase hüpft.', 'Der Hase hupt.', 'Die Nase hüpft.'),
    gn('Die Tulpe ist rot.', 'Die Tulpe isst rot.', 'Die Tulpe ist Brot.'),
    gn('Ein Falter fliegt.', 'Ein Falter flickt.', 'Ein Filter fliegt.'),
    gn('Im Gras sitzt ein Hase.', 'Im Glas sitzt ein Hase.', 'Im Gras sitzt eine Hose.')
  ], [
    gn('Der Schmetterling sitzt auf der Tulpe.', 'Der Schmetterling sitzt auf der Tube.', 'Der Schmetterling schwitzt auf der Tulpe.'),
    gn('Die Hummel brummt über die Wiese.', 'Der Himmel brummt über die Wiese.', 'Die Hummel brummt über die Riese.'),
    gn('Das Kind pflückt einen Strauß Blumen.', 'Das Kind pflückt einen Strauß Blusen.', 'Das Rind pflückt einen Strauß Blumen.'),
    gn('Auf der Wiese blühen Gänseblümchen.', 'Auf der Wiese glühen Gänseblümchen.', 'Auf der Wiese blühen Gänsefüßchen.'),
    gn('Der Marienkäfer hat schwarze Punkte.', 'Der Marienkäfer hat schwarze Pumpen.', 'Der Marienkäfer hat schwere Punkte.')
  ], [
    gn('Die Biene sammelt Pollen und trägt ihn heim.', 'Die Biene sammelt Pollen und trägt ihn Leim.', 'Die Bühne sammelt Pollen und trägt ihn heim.'),
    gn('Der Schmetterling trinkt mit seinem Rüssel Nektar.', 'Der Schmetterling trinkt mit seinem Schlüssel Nektar.', 'Der Schmetterling trinkt mit seinem Rüssel Nebel.'),
    gn('Zwischen den Tulpen hoppelt ein junger Hase.', 'Zwischen den Tulpen hoppelt ein junger Hafen.', 'Zwischen den Tulpen hobelt ein junger Hase.'),
    gn('Am Morgen glitzert der Tau auf den Blüten.', 'Am Morgen glitzert der Bau auf den Blüten.', 'Am Morgen flüstert der Tau auf den Blüten.'),
    gn('Die Wiese duftet süß nach Klee und Blüten.', 'Die Wiese duftet süß nach Kleid und Blüten.', 'Die Wiese dichtet süß nach Klee und Blüten.')
  ]);

  ort({ id: 'wk_fr08d', sheet: 'wk_fr08', name: 'Die Imkerbank', acc: 'die Imkerbank', to: 'zur Imkerbank', dat: 'der Imkerbank',
    unlock: 5, color: '#b48a52', mix: { rezept: 3, wortbild: 3 },
    intro: 'Unter den blühenden Bäumen sitzt die Imkerin mit ihrem Hut auf der Bank. Neben ihr steht ein alter Bienenkorb aus Stroh, und im Korb hat sie etwas Gutes mitgebracht. Lies ihre Rezepte und finde das richtig geschriebene Wort.',
    outdoor: [
      'Such eine Bank unter einem Baum und setz dich eine Weile. Was summt, was singt, was raschelt?',
      'Probier mit einem Erwachsenen einen Löffel Honig. Wonach schmeckt er?',
      'Säe mit einem Erwachsenen Blumen für die Bienen, zum Beispiel Ringelblumen oder Kornblumen.',
      'Schau, welche Blüten heute die meisten Bienen besuchen. Welche Farbe haben sie?'
    ],
    hands: [
      'Roll aus einer Platte Bienenwachs und einem Docht eine kleine Kerze.',
      'Mal ein Honigglas und schreib darauf, nach welchen Blüten der Honig schmecken soll.',
      'Wickle aus einer Kordel eine Schnecke und kleb sie zu einem kleinen Bienenkorb auf.'
    ],
    bild: 'Die Imkerin mit hellem Hut sitzt auf einer Holzbank unter blühenden Obstbäumen, daneben ein Bienenkorb aus Stroh und ein runder Korb im Gras.' });
  put('rezept', [
    rz('Honigbrot', 'Wir brauchen Brot und Honig.', '🍞 Brot, 🍯 Honig, 🧀 Käse, 🥕 Möhre', 2),
    rz('Honigmilch', 'Wir brauchen Milch und Honig.', '🥛 Milch, 🍯 Honig, 🍋 Zitrone, 🧂 Salz', 2),
    rz('Blütentee', 'Wir brauchen Wasser und Blüten.', '💧 Wasser, 🌸 Blüten, 🥚 Ei, 🍞 Brot', 2),
    rz('Apfel mit Honig', 'Wir brauchen einen Apfel und Honig.', '🍎 Apfel, 🍯 Honig, 🧅 Zwiebel, 🧀 Käse', 2),
    rz('Kerze', 'Wir brauchen Wachs und einen Docht.', '🟡 Wachs, 🧵 Docht, 🍞 Brot, 🥛 Milch', 2)
  ], [
    rz('Honigquark', 'Für den Honigquark brauchen wir Quark, Honig und ein wenig Milch.', '🥣 Quark, 🍯 Honig, 🥛 Milch, 🧂 Salz, 🥒 Gurke', 3),
    rz('Kräutertee', 'Wir kochen Wasser, legen Pfefferminze hinein und rühren einen Löffel Honig unter.', '💧 Wasser, 🌿 Pfefferminze, 🍯 Honig, 🧅 Zwiebel, 🍫 Schokolade', 3),
    rz('Honigbutter', 'Weiche Butter wird mit Honig verrührt. Dazu kommt eine Prise Salz.', '🧈 Butter, 🍯 Honig, 🧂 Salz, 🍅 Tomate, 🥕 Möhre', 3),
    rz('Pfannkuchen', 'Wir brauchen Mehl, Milch und Eier. Obendrauf kommt Honig.', '🌾 Mehl, 🥛 Milch, 🥚 Eier, 🍯 Honig, 🧅 Zwiebel, 🐟 Fisch', 4),
    rz('Warme Honigmilch', 'Wir wärmen Milch im Topf und rühren Honig hinein. Zum Schluss kommt eine Prise Zimt dazu.', '🥛 Milch, 🍯 Honig, 🟤 Zimt, 🍋 Zitrone, 🥚 Ei', 3)
  ], [
    rz('Honigkuchen', 'Für den Honigkuchen verrühren wir Mehl, Honig und Butter. Zuletzt kommen ein Ei und eine Prise Zimt dazu. Salz und Zucker brauchen wir heute nicht.', '🌾 Mehl, 🍯 Honig, 🧈 Butter, 🥚 Ei, 🟤 Zimt, 🧂 Salz, 🍬 Zucker', 5),
    rz('Eine Kerze rollen', 'Wir brauchen eine Platte Bienenwachs und einen Docht. Wir legen den Docht an den Rand und rollen das Wachs fest auf. Eine Schere brauchen wir nicht, denn der Docht hat schon die richtige Länge.', '🟡 Bienenwachs, 🧵 Docht, ✂️ Schere, 🥄 Löffel, 🧂 Salz', 2),
    rz('Frühlingssalat', 'In den Salat kommen junge Löwenzahnblätter, Gänseblümchen und ein paar Radieschen. Darüber träufeln wir etwas Honig. Zwiebeln mag heute niemand.', '🌿 Löwenzahn, 🌼 Gänseblümchen, 🔴 Radieschen, 🍯 Honig, 🧅 Zwiebeln, 🍫 Schokolade', 4),
    rz('Tee für die Imkerin', 'Die Imkerin mag ihren Tee mit Salbei und Zitrone. Den Honig rührt sie erst hinein, wenn der Tee nicht mehr ganz heiß ist. Milch nimmt sie nie.', '🌿 Salbei, 🍋 Zitrone, 🍯 Honig, 🥛 Milch, 🍫 Schokolade', 3),
    rz('Eine Bienentränke', 'Auch Bienen haben Durst. In eine flache Schale legen wir Steine und Moos und gießen Wasser darüber. So können die Bienen trinken, ohne hineinzufallen. Honig gehört nicht hinein.', '🥣 Schale, ⚪ Steine, 🌿 Moos, 💧 Wasser, 🍯 Honig, 🧂 Salz', 4)
  ]);
  put('wortbild', [
    wb('Honig', 'Hönig Honich', '🍯'),
    wb('Biene', 'Bine Bihne', '🐝'),
    wb('Wabe', 'Wape Waabe', '🍯'),
    wb('Korb', 'Korp Kob', '🧺'),
    wb('Blüte', 'Blühte Blüde', '🌸')
  ], [
    wb('Imkerin', 'Imgerin Immkerin', '👩‍🌾'),
    wb('Bienenkorb', 'Binenkorb Bienenkorp', '🧺'),
    wb('Kirschblüte', 'Kierschblüte Kirschblühte', '🌸'),
    wb('Schleier', 'Schlaier Schleiher', '👒'),
    wb('Bienenwachs', 'Bienenwaks Binenwachs', '🕯️')
  ], [
    wb('Honigschleuder', 'Honichschleuder Honigschloider', '🍯'),
    wb('Blütenstaub', 'Blütenschtaub Blühtenstaub', '🌼'),
    wb('Bienenkönigin', 'Bienenkönichin Binenkönigin', '👑'),
    wb('Wachskerze', 'Wakskerze Wachskertze', '🕯️'),
    wb('Obstbaumblüte', 'Obstbaumblühte Obsbaumblüte', '🌸')
  ]);

  kap('wk_fr08', 1, 'Schnee im April',
    'Über Nacht hat der Kirschbaum alle Knospen geöffnet. Er steht da wie in einem weißen Kleid. Moosbart klettert die Leiter hinauf, Sprosse für Sprosse, und {name} hält sie unten gut fest. „Hörst du das?“, ruft Moosbart von oben. Der ganze Baum summt, als würde er singen. Hunderte Bienen fliegen von Blüte zu Blüte. Da kommt ein Windstoß, und weiße Blütenblätter rieseln herab wie Schnee im April.');
  kap('wk_fr08', 2, 'Bei der Imkerin',
    'Unter den Bäumen sitzt die Imkerin auf ihrer Bank. Neben ihr steht ein alter Bienenkorb aus Stroh. „Ohne die Bienen gäbe es im Sommer keine Kirschen“, erklärt sie. „Sie tragen den Blütenstaub von Blüte zu Blüte.“ Moosbart nickt eifrig, als hätte er das schon immer gewusst. Dann reicht die Imkerin {name} ein Stück Brot mit hellem Honig. Es schmeckt nach Sonne und nach Blüten. „Diesen Honig haben die Bienen im letzten Sommer gesammelt“, sagt sie. „Jetzt fangen sie schon wieder von vorn an.“');
})(window.L = window.L || {});

/* ---- wk_fr09.js ---- */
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
      'Setz dich mit einem Erwachsenen an ein Feuer oder an eine Kerze und schaut still in die Flamme. Welche Farben seht ihr?',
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

/* ---- wk_fr10.js ---- */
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

/* ---- wk_fr11.js ---- */
/* Lieschen – Wochenkreis Frühling, Woche 11 (tools/wochen_teile/wk_fr11.js, wird von tools/wochen_zusammen.mjs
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
     Woche 11 (10.–16. Mai) – Gemüsebeet und Regenwurm
     Säen und Pflanzen, der Regenwurm Wühlo, die Eisheiligen (11.–15. Mai): Erst danach dürfen
     Bohnen und Tomaten hinaus.
     ====================================================================== */
  blatt(11, 'Im Gemüsegarten', '#8f9a63', {
    thema: 'Gemüsebeet und Regenwurm',
    gruss: 'Im Garten wird gesät und gepflanzt. Tief in der Erde lockert der Regenwurm den Boden, und bald dürfen die Bohnen hinaus.',
    vorschau: 'Bald wird im Garten gepflanzt. Der Regenwurm lockert schon die Erde für uns.',
    spruch: ['Der Regenwurm im dunklen Grund', 'gräbt still und fleißig, Stund um Stund.', 'Er macht die Erde locker, fein,', 'da schlüpft die kleine Saat hinein.'],
    fund: { e: '🐌', t: 'Schneckenhaus' },
    szene: 'Ein Gemüsegarten im hellen Maienlicht. Vorn Holzbeete mit Salat und jungen Pflanzen, eine blaue Gießkanne und eine Gärtnerin mit Strohhut. In der Mitte ein Komposthaufen mit Schnecke, Regenwürmern und einer Amsel am Zaun. Links das Frühbeet mit Glasdeckel, Keimlingen und einem Kind vor dem Schuppen, oben am Hang ein Zaun mit Tulpen und eine Schubkarre voller Möhren.'
  });

  ort({ id: 'wk_fr11a', sheet: 'wk_fr11', name: 'Das Gemüsebeet', acc: 'das Gemüsebeet', to: 'zum Gemüsebeet', dat: 'dem Gemüsebeet',
    unlock: 0, color: '#8b7a55', mix: { wortfamilie: 3, praep: 4 },
    intro: 'In den Beeten wächst schon der Salat, und daneben schauen die ersten Möhrenblätter aus der Erde. Die Gärtnerin hat ihre Gießkanne gefüllt. Sammle Wortfamilien und finde heraus, wo alles steckt.',
    outdoor: [
      'Gieß ein Beet oder eine Blumenschale. Gieß ganz langsam, damit das Wasser in die Erde sickern kann.',
      'Such ein Pflänzchen, das gerade erst aus der Erde kommt. Wie viele Blätter hat es schon?',
      'Nimm eine Handvoll Gartenerde und riech daran. Wonach duftet sie?',
      'Zupf mit einem Erwachsenen ein wenig Unkraut aus einem Beet. Frag vorher, was stehen bleiben darf.'
    ],
    hands: [
      'Leg eine Bohne auf feuchte Watte in ein Glas. Schau jeden Tag nach, wie sie keimt.',
      'Mal ein Beet mit drei Reihen: eine Reihe Salat, eine Reihe Möhren und eine Reihe Bohnen.',
      'Steck mit einem Erwachsenen Radieschensamen in einen Blumentopf. In vier Wochen kannst du ernten.'
    ],
    bild: 'Hölzerne Beete mit runden Salatköpfen und kleinen Pflanzen, eine blaue Gießkanne, daneben eine Gärtnerin mit Strohhut.' });
  put('wortfamilie', [
    wm('garten', 'Garten Gärtner Gartentor *Karte', '🌻'),
    wm('gieß', 'gießen Gießkanne *Riese begießen', '💧'),
    wm('wurm', 'Wurm *Turm Regenwurm Würmchen'),
    wm('beet', 'Beet Gemüsebeet *Bett Blumenbeet', '🌱')
  ], [
    wm('pflanz', 'pflanzen Pflanze *Pflaume Pflänzchen', '🌱'),
    wm('erd', 'Erde Erdloch *Herde Blumenerde'),
    wm('saat', 'Saat *Salat Aussaat Saatkorn', '🌾'),
    wm('wachs', 'wachsen Gewächshaus *waschen Wachstum')
  ], [
    wm('grab', 'graben *Krabbe eingraben Grabegabel'),
    wm('wurzel', 'Wurzel Wurzelzwerg *Würfel Wurzelwerk', '🌿'),
    wm('ernt', 'ernten Ernte *ernst Erntekorb', '🧺'),
    wm('keim', 'keimen Keimling *Kerne Keimblatt', '🌱')
  ]);
  put('praep', [
    pp('Die Schnecke sitzt auf dem Salat.', '🐌 Schnecke', '🥬 Salat', 'auf', 'unter neben'),
    pp('Die Möhre liegt neben dem Korb.', '🥕 Möhre', '🧺 Korb', 'neben', 'in auf'),
    pp('Die Biene fliegt über dem Beet.', '🐝 Biene', '🌱 Beet', 'über', 'unter in'),
    pp('Die Kröte sitzt unter dem Salat.', '🐸 Kröte', '🥬 Salat', 'unter', 'auf hinter'),
    pp('Die Katze sitzt vor dem Haus.', '🐈 Katze', '🏠 Haus', 'vor', 'hinter auf')
  ], [
    pp('Der Marienkäfer krabbelt unter das Blatt.', '🐞 Marienkäfer', '🍃 Blatt', 'unter', 'auf neben'),
    pp('Die Erdbeere liegt auf dem Stroh.', '🍓 Erdbeere', '🌾 Stroh', 'auf', 'unter hinter'),
    pp('Die Gärtnerin steht hinter dem Kohl.', '👩‍🌾 Gärtnerin', '🥦 Kohl', 'hinter', 'vor auf'),
    pp('Der Falter flattert über dem Salat.', '🦋 Falter', '🥬 Salat', 'über', 'unter in'),
    pp('Die Kartoffeln liegen in der Kiste.', '🥔 Kartoffeln', '📦 Kiste', 'in', 'neben unter')
  ], [
    pp('Nach dem Regen kriecht die Schnecke langsam unter das große Blatt.', '🐌 Schnecke', '🍃 Blatt', 'unter', 'auf neben hinter'),
    pp('Die Hummel brummt. Sie fliegt hoch über dem Bohnenbeet.', '🐝 Hummel', '🌱 Bohnenbeet', 'über', 'in neben unter'),
    pp('Der Igel hat sich versteckt. Er schläft hinter dem Komposthaufen.', '🦔 Igel', '🍂 Komposthaufen', 'hinter', 'auf vor in'),
    pp('Die Katze döst in der Sonne. Sie liegt neben dem Blumentopf.', '🐈 Katze', '🌷 Blumentopf', 'neben', 'in auf hinter'),
    pp('Die Gärtnerin legt die Möhren nicht neben den Korb, sondern in den Korb.', '🥕 Möhren', '🧺 Korb', 'in', 'neben auf unter')
  ]);

  ort({ id: 'wk_fr11b', sheet: 'wk_fr11', name: 'Der Komposthaufen', acc: 'den Komposthaufen', to: 'zum Komposthaufen', dat: 'dem Komposthaufen',
    unlock: 1, color: '#a0683a', mix: { raus: 4, wfrage: 3 },
    intro: 'Hinter dem Zaun liegt der Komposthaufen. Hier wird aus alten Blättern und Schalen wieder gute Erde. Die Regenwürmer helfen dabei, und die Amsel schaut zu. Finde, was nicht dazu passt, und such die Antworten im Text.',
    outdoor: [
      'Heb nach einem Regen vorsichtig ein Brett oder einen Stein an. Wer wohnt darunter? Leg ihn danach sanft zurück.',
      'Such einen Regenwurm und lass ihn über deine flache Hand kriechen. Setz ihn danach wieder auf feuchte Erde.',
      'Schau einer Amsel zu, wie sie auf dem Rasen nach Würmern sucht. Wie legt sie den Kopf schief?',
      'Bring mit einem Erwachsenen Gemüseschalen aus der Küche zum Kompost.'
    ],
    hands: [
      'Füll ein großes Glas mit Schichten aus Erde, Sand und Laub. Setz zwei Regenwürmer hinein und stell es ins Dunkle. Nach ein paar Tagen siehst du ihre Gänge. Dann dürfen sie zurück in den Garten.',
      'Roll aus brauner Knete oder Bienenwachs einen langen, runden Regenwurm.',
      'Mal ein Schneckenhaus als Spirale, von außen ganz langsam nach innen.'
    ],
    bild: 'Ein Komposthaufen aus braunem Laub vor einem Holzzaun, davor eine Schnecke und zwei Regenwürmer, daneben sitzt eine Amsel.' });
  put('raus', [
    rs('Wurm Käfer Schnecke *Sonne', 'Die anderen sind kleine Tiere.'),
    rs('Salat Möhre Kohl *Stein', 'Die anderen sind Gemüse.'),
    rs('Rose Tulpe *Rabe Veilchen', 'Die anderen sind Blumen.'),
    rs('Amsel *Maus Meise Spatz', 'Die anderen sind Vögel.'),
    rs('Apfel Birne *Kartoffel Kirsche', 'Die anderen sind Obst. Die Kartoffel ist Gemüse.')
  ], [
    rs('Regenwurm Maulwurf Wühlmaus *Amsel', 'Die anderen wohnen unter der Erde.'),
    rs('Spaten Rechen *Teller Hacke', 'Die anderen sind Gartengeräte.'),
    rs('Apfelschale *Glasscherbe Laub Kaffeesatz', 'Die anderen dürfen auf den Kompost.'),
    rs('Radieschen Möhre *Bohne Kartoffel', 'Bei den anderen wächst das, was wir essen, in der Erde.'),
    rs('kriechen schleichen krabbeln *fliegen', 'Bei den anderen bleibt man am Boden.')
  ], [
    rs('Schnecke *Marienkäfer Regenwurm Nacktschnecke', 'Die anderen haben keine Beine.'),
    rs('säen pflanzen gießen *ernten', 'Die anderen tut man, damit etwas wächst. Beim Ernten ist es schon gewachsen.'),
    rs('Kompost Mist *Kies Laub', 'Aus den anderen wird mit der Zeit gute Erde.'),
    rs('Amsel Igel *Hase Kröte', 'Die anderen fressen Schnecken oder Würmer. Der Hase frisst Pflanzen.'),
    rs('Eisheilige *Hitzewelle Frostnacht Raureif', 'Die anderen bringen Kälte.')
  ]);
  put('wfrage', [
    wf('Der Wurm ist im Beet. Er gräbt in der Erde.', 'Wo gräbt der Wurm?', 'Erde', 'Beet'),
    wf('Die Amsel sitzt am Zaun. Sie ist schwarz.', 'Wie ist die Amsel?', 'schwarz'),
    wf('Ina hat einen Eimer. Darin ist Laub.', 'Was ist im Eimer?', 'Laub'),
    wf('Die Schnecke frisst Salat. Sie ist langsam.', 'Was frisst die Schnecke?', 'Salat')
  ], [
    wf('Auf den Kompost kommen Schalen und Laub. Nach einem Jahr ist daraus Erde geworden.', 'Was ist nach einem Jahr daraus geworden?', 'Erde'),
    wf('Der Regenwurm hat keine Augen. Trotzdem spürt er, wo es hell ist.', 'Was hat der Regenwurm nicht?', 'Augen'),
    wf('Die Amsel zieht einen Wurm aus dem Rasen. Sie bringt ihn zu ihren Jungen.', 'Zu wem bringt die Amsel den Wurm?', 'Jungen'),
    wf('Opa Jakob setzt den Kompost um. Er nimmt dafür eine Gabel.', 'Was nimmt Opa Jakob dafür?', 'Gabel')
  ], [
    wf('Nach einem warmen Regen kommen viele Regenwürmer nach oben. Sie mögen es feucht, aber nicht nass. In ihren Gängen fließt das Wasser gut ab.', 'Wie mögen es die Regenwürmer?', 'feucht'),
    wf('Im Komposthaufen ist es innen ganz warm. Dort arbeiten winzige Tiere, die man nicht sieht. Im Winter schläft manchmal ein Igel am Rand.', 'Wer schläft im Winter manchmal am Rand?', 'Igel'),
    wf('Die Schnecke kriecht auf einer Spur aus Schleim. So gleitet sie sogar über scharfe Steine, ohne sich zu verletzen.', 'Worauf kriecht die Schnecke?', 'Spur', 'Schleim'),
    wf('Moosbart kennt alle Würmer im Garten beim Namen. Der dickste heißt Wühlo. Er wohnt seit drei Sommern unter dem Rhabarber.', 'Wo wohnt Wühlo?', 'Rhabarber')
  ]);

  ort({ id: 'wk_fr11c', sheet: 'wk_fr11', name: 'Das Frühbeet', acc: 'das Frühbeet', to: 'zum Frühbeet', dat: 'dem Frühbeet',
    unlock: 3, color: '#9cae7a', mix: { folge: 2, wortbild: 4 },
    intro: 'Neben dem Schuppen steht das Frühbeet mit seinem gläsernen Deckel. Darunter ist es warm, und die jungen Pflänzchen sind sicher vor kalten Nächten. Bring die Gartenarbeit in die richtige Reihenfolge und finde das richtig geschriebene Wort.',
    outdoor: [
      'Leg die Hand auf ein Fenster, auf das die Sonne scheint. Ist das Glas warm?',
      'Such im Garten oder auf dem Balkon eine Pflanze, die zugedeckt ist. Wovor wird sie geschützt?',
      'Schau früh am Morgen, ob Tau oder sogar Reif auf dem Gras liegt.',
      'Zähl die Keimlinge in einem Saatkasten oder in einem Blumentopf.'
    ],
    hands: [
      'Säe Kresse auf feuchtes Küchenpapier in einer Schale. Nach ein paar Tagen kannst du sie aufs Brot streuen.',
      'Stülp ein großes Glas über einen kleinen Blumentopf. So hast du ein Frühbeet für das Fensterbrett.',
      'Mal kleine Schilder für deine Saat: Kresse, Bohne, Ringelblume. Steck sie an Stöckchen in die Erde.'
    ],
    bild: 'Ein Holzkasten mit Keimlingen vor dem Gartenschuppen, darüber eine schräge Glasscheibe, davor steht ein Kind, daneben ein kleiner Eimer.' });
  put('folge', [
    fo('Der Samen liegt in der Erde.', 'Ein Keim kommt heraus.', 'Er bekommt zwei Blätter.'),
    fo('Die Sonne scheint auf das Glas.', 'Unter dem Glas wird es warm.', 'Die Pflanzen wachsen gut.'),
    fo('Das Kind füllt den Eimer.', 'Es trägt ihn zum Beet.', 'Es gießt die Pflanzen.'),
    fo('Am Abend wird es kalt.', 'Die Gärtnerin macht den Deckel zu.', 'Die Pflanzen bleiben warm.')
  ], [
    fo('Die Gärtnerin füllt Erde in den Saatkasten.', 'Sie streut die kleinen Samen darauf.', 'Dann drückt sie die Erde sanft fest.', 'Zum Schluss gießt sie mit einer feinen Brause.'),
    fo('Die Bohne liegt in der feuchten Erde.', 'Sie wird dick und platzt auf.', 'Eine kleine Wurzel wächst nach unten.', 'Dann schiebt sich ein Keim nach oben.'),
    fo('Die Eisheiligen sind vorbei.', 'Die Nächte bleiben jetzt warm.', 'Die jungen Pflanzen dürfen ins Beet.'),
    fo('Das Kind gräbt ein kleines Loch.', 'Es setzt das Pflänzchen hinein.', 'Es drückt die Erde rundherum fest.', 'Dann bekommt das Pflänzchen Wasser.')
  ], [
    fo('Im März hat die Gärtnerin Tomaten im Haus gesät. Am Fenster hatten sie es warm.', 'Im April sind die kleinen Pflanzen ins Frühbeet umgezogen.', 'Mitte Mai, nach den Eisheiligen, setzt sie die Tomaten ins Beet.', 'Im Sommer werden die ersten Früchte rot.'),
    fo('Am Abend sagt der Wetterbericht Frost an.', 'Die Gärtnerin legt eine Decke über das Frühbeet.', 'In der Nacht glitzert Reif auf der Wiese.', 'Am Morgen sind die Keimlinge unter der Decke heil geblieben.'),
    fo('Moosbart klopft leise an die Glasscheibe des Frühbeets.', 'Ein Keimling streckt sich und öffnet seine zwei Blättchen.', '„Willkommen“, flüstert Moosbart.', 'Dann geht er weiter zum nächsten Kasten.'),
    fo('Die Sonne scheint lange auf das Frühbeet.', 'Unter dem Glas wird es heiß.', 'Die Gärtnerin klappt den Deckel ein Stück auf.', 'Frische Luft strömt hinein, und die Pflänzchen atmen auf.')
  ]);
  put('wortbild', [
    wb('Beet', 'Bet Beed', '🌱'),
    wb('Saat', 'Sat Saad', '🌾'),
    wb('Glas', 'Klas Glaas', '🥛'),
    wb('Erde', 'Ärde Erdee'),
    wb('Eimer', 'Aimer Eimmer')
  ], [
    wb('Pflanze', 'Planze Pflanse', '🌱'),
    wb('Schuppen', 'Schupen Schuppne', '🏠'),
    wb('Tomate', 'Tomahte Domate', '🍅'),
    wb('Kresse', 'Kreße Gresse', '🌿'),
    wb('Gärtnerin', 'Gertnerin Gärtnarin', '👩‍🌾')
  ], [
    wb('Frühbeet', 'Frühbet Früheet Frübeet', '🌱'),
    wb('Keimling', 'Keimlink Kaimling Keimlinng'),
    wb('Eisheilige', 'Eisheilge Eißheilige Eisheilie', '❄️'),
    wb('Gießkanne', 'Gieskanne Gießkane Gießkanno', '💧'),
    wb('Saatkasten', 'Satkasten Saatkassten Saatkaste', '📦')
  ]);

  ort({ id: 'wk_fr11d', sheet: 'wk_fr11', name: 'Der Gartenzaun', acc: 'den Gartenzaun', to: 'zum Gartenzaun', dat: 'dem Gartenzaun',
    unlock: 5, color: '#c0705a', mix: { puzzle: 3, genau: 3 },
    intro: 'Oben am Gartenzaun leuchten rote und gelbe Tulpen. Die Schubkarre ist voll mit den letzten Wintermöhren aus dem Keller. Hier legst du Sätze aus Wortkarten und liest ganz genau.',
    outdoor: [
      'Geh an einem Zaun entlang und zähl die Latten bis zur nächsten Ecke.',
      'Schau, was alles an einem Zaun wächst oder an ihm hinaufklettert.',
      'Schieb mit einem Erwachsenen eine Schubkarre. Wie fühlt es sich an, wenn sie voll ist?',
      'Such eine Tulpe und schau vorsichtig in ihre Blüte hinein. Was siehst du in der Mitte?'
    ],
    hands: [
      'Bau aus Stöckchen und Schnur einen kleinen Gartenzaun und steck ihn in einen Blumentopf.',
      'Schneide aus rotem und gelbem Papier Tulpen aus und kleb sie an einen gemalten Zaun.',
      'Schab mit einem Erwachsenen eine Möhre und iss sie roh. Hörst du, wie sie knackt?'
    ],
    bild: 'Ein Holzzaun am Hang, davor hohe rote, rosa und gelbe Tulpen, eine Schubkarre voller Möhren, daneben ein Gartenhäuschen und ein Haus mit rotem Dach.' });
  put('puzzle', [
    pz('Die | Tulpe | ist | rot.'),
    pz('Der | Zaun | ist | aus | Holz.'),
    pz('Die | Karre | ist | voll.'),
    pz('Ich | esse | eine | Möhre.'),
    pz('Das | Huhn | scharrt | am | Zaun.')
  ], [
    pz('Die Schubkarre | steht | am Zaun.'),
    pz('Am Zaun | blühen | gelbe Tulpen.'),
    pz('Der Gärtner | schiebt | die Karre | zum Beet.'),
    pz('Die Möhren | kommen | aus dem Keller.'),
    pz('Eine Amsel | singt | auf dem Pfosten.')
  ], [
    pz('Nach den Eisheiligen | pflanzt | die Gärtnerin | die Bohnen | ins Beet.'),
    pz('Die rote Tulpe | öffnet | am Morgen | ihre Blüte.'),
    { s: 'Die Hühner scharren im Garten nach Würmern.', chunks: ['Die Hühner', 'scharren', 'im Garten', 'nach Würmern.'],
      alt: [['Die Hühner', 'im Garten', 'scharren', 'nach Würmern.']] },
    pz('Hinter dem Zaun | wächst | ein großer Rhabarber.'),
    pz('Die Gärtnerin | schiebt | die volle Schubkarre | zum Schuppen.')
  ]);
  put('genau', [
    gn('Der Wurm gräbt.', 'Der Turm gräbt.', 'Der Wurm grabt.'),
    gn('Die Tulpe ist rot.', 'Die Tulpe ist Brot.', 'Die Tulpe ist Rat.'),
    gn('Ich esse eine Möhre.', 'Ich esse eine Röhre.', 'Ich Esel eine Möhre.'),
    gn('Die Karre ist voll.', 'Die Karre ist Volk.', 'Die Karre ist Wolle.')
  ], [
    gn('Die Gärtnerin gießt die Bohnen.', 'Die Gärtnerin grüßt die Bohnen.', 'Die Gärtnerin gießt die Bohrer.'),
    gn('Am Zaun blühen die Tulpen.', 'Am Zaun glühen die Tulpen.', 'Am Saum blühen die Tulpen.'),
    gn('Die Amsel sitzt auf dem Pfosten.', 'Die Ampel sitzt auf dem Pfosten.', 'Die Amsel schwitzt auf dem Pfosten.'),
    gn('Die Möhren liegen in der Karre.', 'Die Möhren fliegen in der Karre.', 'Die Möhren liegen in der Kanne.')
  ], [
    gn('Nach den Eisheiligen dürfen die Bohnen ins Beet.', 'Nach den Eisheiligen dürfen die Bohnen ins Bett.', 'Nach den Eisheiligen dürfen die Bohnen ins Boot.'),
    gn('Der Regenwurm lockert die Erde im Garten.', 'Der Regenwurm lockert die Ente im Garten.', 'Der Regenwurm lockt die Erde im Garten.'),
    gn('Im Schuppen hängen Harke, Spaten und Schaufel.', 'Im Schuppen hängen Harfe, Spaten und Schaufel.', 'Im Schuppen hängen Harke, Spatzen und Schaufel.'),
    gn('Die Schnecke kriecht langsam über das Salatblatt.', 'Die Schnecke kriecht langsam über das Salzblatt.', 'Die Schnecke kracht langsam über das Salatblatt.')
  ]);

  kap('wk_fr11', 1, 'Wühlo, der Regenwurm',
    'Im Garten riecht es nach frischer Erde. {name} hilft der Gärtnerin, das Beet umzugraben. Da ruft eine feine Stimme: „Vorsicht, nicht so tief!“ Es ist Moosbart. Neben ihm schaut ein dicker Regenwurm aus der Erde. „Das ist Wühlo“, sagt Moosbart. „Er gräbt Tag und Nacht Gänge, damit Luft und Wasser zu den Wurzeln kommen.“ {name} legt den Spaten sacht zur Seite. Langsam kriecht Wühlo zurück in seinen dunklen Gang.');
  kap('wk_fr11', 2, 'Die kalte Nacht',
    'Am Abend wird es plötzlich kalt. Moosbart zieht seine Mütze tief über die Ohren. „Das sind die Eisheiligen“, sagt er. „Heute Nacht kann noch einmal Frost kommen.“ Schnell holen {name} und die Gärtnerin alte Tücher und Säcke. Sie decken damit die jungen Bohnen und den Salat zu. Moosbart schließt den gläsernen Deckel des Frühbeets. In der Nacht glitzert Reif auf der Wiese. Doch am Morgen stehen alle Pflänzchen frisch und grün da.');
})(window.L = window.L || {});

/* ---- wk_fr12.js ---- */
/* Lieschen – Wochenkreis Frühling, Woche 12 (tools/wochen_teile/wk_fr12.js, wird von tools/wochen_zusammen.mjs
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
     Woche 12 (17.–23. Mai) – Pfingsten und Holunderblüte
     Pfingsten liegt in den meisten Jahren um diese Zeit (frühestens 10. Mai, spätestens 13. Juni):
     Birkengrün an den Türen, der geschmückte Pfingstochse, die Taube, Glockengeläut. Dazu blüht der Holunder.
     ====================================================================== */
  blatt(12, 'Pfingsten', '#a7b48c', {
    thema: 'Pfingsten und Holunderblüte',
    gruss: 'Der Holunder blüht wie weiße Teller voller Sterne. Zu Pfingsten steckt Birkengrün an den Türen, und der Ochse trägt einen Kranz.',
    vorschau: 'Bald blüht der Holunder, und zu Pfingsten schmücken grüne Birkenzweige das Dorf.',
    spruch: ['Der Holler blüht so weiß und fein,', 'er duftet in den Tag hinein.', 'Die Taube fliegt so hoch und weit:', 'Nun kommt die helle Pfingstenzeit.'],
    fund: { e: '💮', t: 'Holunderblüte' },
    szene: 'Ein heller Pfingsttag mit Sonne und weißen Wolken. Vorn ein großer Holunderbusch mit weißen Blütendolden, darunter ein Kind mit einem Korb und kleinen Gläsern. In der Mitte der Pfingstochse mit Kranz auf den Hörnern, daneben der Hirte mit Hut und Stab und roter Mohn. Links ein Taubenhaus auf einem Pfahl, weiße Tauben picken Körner. Hinten der Glockenturm zwischen hohen Bäumen, eine Bank und bunte Wimpel.'
  });

  ort({ id: 'wk_fr12a', sheet: 'wk_fr12', name: 'Der Holunderbusch', acc: 'den Holunderbusch', to: 'zum Holunderbusch', dat: 'dem Holunderbusch',
    unlock: 0, color: '#d4cfae', mix: { rezept: 3, blitz: 4 },
    intro: 'Der Holunderbusch trägt große weiße Blütendolden. Sie duften süß, und die Bienen summen darin. Unter dem Busch stehen ein Korb und kleine Gläser bereit. Lies die Rezepte und schau ganz schnell hin, welches Wort aufblitzt.',
    outdoor: [
      'Such einen blühenden Holunder und riech an einer Dolde. Wie duftet sie?',
      'Schüttle eine Dolde sacht über deiner Hand. Was rieselt heraus?',
      'Zähl, wie viele Bienen und Käfer du in einem Holunderbusch entdeckst.',
      'Schau dir eine Dolde genau an: Wie viele kleine Sternchen kannst du zählen?'
    ],
    hands: [
      'Leg mit einem Erwachsenen eine Holunderdolde für eine Nacht in Wasser mit einer Zitronenscheibe. Am Morgen ist Holunderwasser daraus geworden.',
      'Druck mit einem Korken weiße Tupfen dicht an dicht auf grünes Papier: So entsteht eine Holunderdolde.',
      'Back mit einem Erwachsenen Holunderküchle: Blütendolden in Teig tauchen und goldbraun ausbacken.'
    ],
    bild: 'Ein großer Holunderbusch mit weißen Blütendolden, darunter ein Kind, ein Korb und drei kleine Gläser im Gras.' });
  put('rezept', [
    rz('Holunderwasser', 'Wir brauchen Wasser und Holunderblüten.', '💧 Wasser, 💮 Holunderblüten, 🧂 Salz, 🥕 Möhre', 2),
    rz('Butterbrot', 'Wir brauchen Brot und Butter.', '🍞 Brot, 🧈 Butter, 🐟 Fisch, 🍋 Zitrone', 2),
    rz('Picknickkorb', 'In den Korb kommen Äpfel, Brot und Saft.', '🍎 Äpfel, 🍞 Brot, 🧃 Saft, 👟 Schuh, 🔨 Hammer', 3),
    rz('Kranz für den Ochsen', 'Für den Kranz brauchen wir Blumen und Birkenzweige.', '🌼 Blumen, 🌿 Birkenzweige, 🥄 Löffel, 🧀 Käse', 2)
  ], [
    rz('Holunderküchle', 'Für die Holunderküchle brauchen wir Mehl, Milch, Eier und Holunderblüten.', '🌾 Mehl, 🥛 Milch, 🥚 Eier, 💮 Holunderblüten, 🧅 Zwiebel, 🍫 Schokolade', 4),
    rz('Pfingstfrühstück', 'Auf den Tisch kommen Brot, Honig und Milch.', '🍞 Brot, 🍯 Honig, 🥛 Milch, 🧦 Socken, 🔑 Schlüssel', 3),
    rz('Holundersirup', 'Wir brauchen Holunderblüten, Wasser, Zucker und eine Zitrone.', '💮 Holunderblüten, 💧 Wasser, 🍬 Zucker, 🍋 Zitrone, 🧅 Zwiebel, 🍄 Pilz', 4),
    rz('Taubenfutter', 'Die Tauben bekommen Körner und frisches Wasser. Brot und Kuchen bekommen sie nicht.', '🌾 Körner, 💧 Wasser, 🍞 Brot, 🍰 Kuchen', 2)
  ], [
    rz('Holunderblütensirup', 'Die Blüten pflücken wir an einem sonnigen Morgen. Sie ziehen einen Tag lang in Wasser mit Zitronenscheiben. Danach kocht ein Erwachsener alles mit Zucker auf.', '💮 Blüten, 💧 Wasser, 🍋 Zitrone, 🍬 Zucker, 🧀 Käse, 🥔 Kartoffel', 4),
    rz('Pfingstkranz', 'Der Hirte bindet den Kranz aus Birkenzweigen, Blumen und einem bunten Band. Die Glocke hängt er dem Ochsen nicht an den Kranz, sondern um den Hals.', '🌿 Birkenzweige, 🌼 Blumen, 🎀 Band, 🔔 Glocke, 🍞 Brot', 3),
    rz('Picknick unter dem Holunder', 'Für das Picknick packen wir Brote, die ersten Erdbeeren und Holunderwasser ein. Stiefel und Schirm bleiben zu Hause, denn die Sonne scheint.', '🍞 Brote, 🍓 Erdbeeren, 🥤 Holunderwasser, 👢 Stiefel, ☂️ Schirm', 3),
    rz('Holunderküchle backen', 'Zuerst rühren wir einen Teig aus Mehl, Milch und Eiern. Dann tauchen wir die Blütendolden hinein. Ein Erwachsener backt sie in der Pfanne aus.', '🌾 Mehl, 🥛 Milch, 🥚 Eier, 💮 Blütendolden, 🧅 Zwiebel, 🐟 Fisch', 4)
  ]);
  put('blitz', [
    bl('Saft', 'Sand', 'sanft'),
    bl('Busch', 'Bus', 'Buch'),
    bl('Glas', 'Gras', 'Gans'),
    bl('Duft', 'Luft', 'Dorf'),
    bl('weiß', 'heiß', 'Weide')
  ], [
    bl('Zweig', 'Zwerg', 'Zeug'),
    bl('Dolde', 'Dohle', 'Dose'),
    bl('Pfanne', 'Panne', 'Pflanze'),
    bl('Zucker', 'Zecke', 'Zunder'),
    bl('Blüte', 'Bluse', 'Brühe')
  ], [
    bl('Birkenzweig', 'Birnenzweig', 'Birkenzwerg'),
    bl('Blütenduft', 'Blütenluft', 'Blütendurst'),
    bl('Flaschen', 'Taschen', 'Flechten'),
    bl('Holunder', 'Holländer', 'Hunderte'),
    bl('Pfingstrose', 'Pfingsthose', 'Pfingstreise')
  ]);

  ort({ id: 'wk_fr12b', sheet: 'wk_fr12', name: 'Der Pfingstochse', acc: 'den Pfingstochsen', to: 'zum Pfingstochsen', dat: 'dem Pfingstochsen',
    unlock: 1, color: '#9c7454', mix: { treppe: 3, fehler: 4 },
    intro: 'Zu Pfingsten wird der schönste Ochse des Dorfes geschmückt. Er trägt einen Kranz aus Blumen und Birkengrün und zieht mit dem Hirten hinauf auf die Sommerweide. Lass die Sätze wachsen und finde das Quatschwort.',
    outdoor: [
      'Sammle Blumen und grüne Zweige und leg daraus einen Kranz auf den Boden.',
      'Wenn du Rinder auf einer Weide siehst: Schau, ob sie Hörner haben.',
      'Geh einen Weg bergauf, ganz ruhig und gleichmäßig, wie ein großer Ochse.',
      'Such roten Mohn am Wegrand und streich ganz zart über ein Blütenblatt.'
    ],
    hands: [
      'Flecht aus drei bunten Bändern einen Zopf und bind ihn zu einem kleinen Kranz.',
      'Knete aus Bienenwachs einen Ochsen mit kleinen Hörnern und setz ihm einen Kranz aus Wollfäden auf.',
      'Mal einen Ochsen und schmück ihn mit allen Blumen, die dir einfallen.'
    ],
    bild: 'Ein großer brauner Ochse mit einem grünen Kranz auf den Hörnern, daneben der Hirte mit breitem Hut und Stab, vorn rote Mohnblumen.' });
  put('treppe', [
    tr(['Der Ochse.', 'Der Ochse ist groß.', 'Der Ochse ist groß und braun.'], 'Der Ochse ist klein.', false),
    tr(['Der Kranz.', 'Der Kranz ist grün.', 'Der Kranz ist grün und rund.'], 'Der Kranz ist rund.', true),
    tr(['Der Hirte.', 'Der Hirte geht.', 'Der Hirte geht los.'], 'Der Hirte schläft.', false),
    tr(['Der Mohn.', 'Der Mohn blüht.', 'Der Mohn blüht rot.'], 'Der Mohn ist rot.', true)
  ], [
    tr(['Der Ochse trägt einen Kranz.', 'Der Ochse trägt einen Kranz aus Blumen.', 'Der Ochse trägt einen Kranz aus Blumen auf den Hörnern.'], 'Der Kranz liegt auf seinem Rücken.', false),
    tr(['Der Hirte hat einen Stab.', 'Der Hirte hat einen langen Stab.', 'Der Hirte hat einen langen Stab und einen Hut.'], 'Der Hirte trägt einen Hut.', true),
    tr(['Die Glocke klingt.', 'Die Glocke am Hals klingt.', 'Die Glocke am Hals des Ochsen klingt hell.'], 'Die Glocke hängt am Hals.', true),
    tr(['Sie gehen.', 'Sie gehen den Berg hinauf.', 'Sie gehen den Berg hinauf zur Sommerweide.'], 'Sie gehen in den Stall.', false)
  ], [
    tr(['Zu Pfingsten wird der Ochse geschmückt.', 'Zu Pfingsten wird der schönste Ochse des Dorfes geschmückt.', 'Zu Pfingsten wird der schönste Ochse des Dorfes mit Blumen und Birkengrün geschmückt.'], 'Der Ochse bekommt Birkengrün.', true),
    tr(['Die Herde zieht los.', 'Die ganze Herde zieht hinauf auf die Alm.', 'Die ganze Herde zieht hinauf auf die Alm, und der Ochse läuft vorneweg.'], 'Der Ochse läuft ganz hinten.', false),
    tr(['Der Hirte bleibt oben.', 'Der Hirte bleibt den ganzen Sommer oben.', 'Der Hirte bleibt den ganzen Sommer oben bei den Tieren auf der Weide.'], 'Der Hirte bleibt nur eine Nacht.', false),
    tr(['Der Mohn leuchtet.', 'Am Wegrand leuchtet der Mohn.', 'Am Wegrand leuchtet der Mohn so rot wie ein kleines Feuer.'], 'Der Mohn ist rot.', true)
  ]);
  put('fehler', [
    fe('Der Ochse frisst Gras.', 'Gras', 'Glas', 'Gans', 'Graf'),
    fe('Der Hirte trägt einen Hut.', 'Hut', 'Haut', 'Hai', 'Hof'),
    fe('Der Mohn ist rot.', 'rot', 'Brot', 'Boot', 'Rad'),
    fe('Die Glocke klingt.', 'Glocke', 'Socke', 'Locke', 'Flocke'),
    fe('Der Kranz ist rund.', 'rund', 'Hund', 'Mund', 'Pfund')
  ], [
    fe('Der Ochse trägt Blumen auf den Hörnern.', 'Hörnern', 'Körnern', 'Kernen', 'Hosen'),
    fe('Die Herde zieht auf die Sommerweide.', 'Herde', 'Erde', 'Hürde', 'Herd'),
    fe('Der Hirte bläst auf seinem Horn.', 'Horn', 'Korn', 'Dorn', 'Zorn'),
    fe('Am Weg blüht roter Mohn.', 'Mohn', 'Sohn', 'Lohn', 'Thron'),
    fe('Die Birken haben grüne Blätter.', 'Blätter', 'Bretter', 'Butter', 'Bläser')
  ], [
    fe('Früher wurde der Pfingstochse mit Kränzen und Bändern geschmückt.', 'Bändern', 'Rändern', 'Ländern', 'Wänden'),
    fe('Der Hirte zählt am Abend alle Tiere seiner Herde.', 'Tiere', 'Türen', 'Biere', 'Tische'),
    fe('Die Glocke am Hals des Ochsen klingt bei jedem Schritt.', 'Schritt', 'Schnitt', 'Schrank', 'Schlitten'),
    fe('Hoch oben auf der Alm wächst saftiges Gras für die Tiere.', 'Gras', 'Gas', 'Glas', 'Gans'),
    fe('Der Ochse schnaubt und wackelt mit den Ohren.', 'Ohren', 'Uhren', 'Toren', 'Rosen')
  ]);

  ort({ id: 'wk_fr12c', sheet: 'wk_fr12', name: 'Das Taubenhaus', acc: 'das Taubenhaus', to: 'zum Taubenhaus', dat: 'dem Taubenhaus',
    unlock: 3, color: '#c9a99a', mix: { wer: 3, wortsuche: 3 },
    intro: 'Auf einem hohen Pfahl steht das Taubenhaus mit dem roten Dach. Die weißen Tauben gurren und picken Körner aus dem Gras. Zu Pfingsten sind sie ein Zeichen für Frieden. Finde heraus, wer gemeint ist, und such die Wörter im Gitter.',
    outdoor: [
      'Streu an einem ruhigen Platz ein paar Körner aus und warte still. Welcher Vogel kommt zuerst?',
      'Hör auf das Gurren einer Taube. Kannst du es nachmachen?',
      'Schau einer Taube beim Gehen zu. Was macht ihr Kopf bei jedem Schritt?',
      'Such eine Feder und streich mit ihr ganz leicht über deine Hand.'
    ],
    hands: [
      'Falte aus weißem Papier eine Taube und häng sie an einem Faden ans Fenster.',
      'Bau aus einem kleinen Karton und Stöckchen ein Taubenhaus für deine Spieltiere.',
      'Mal ein Taubenhaus mit runden Fluglöchern und in jedes Loch einen kleinen Taubenkopf.'
    ],
    bild: 'Ein Taubenhaus mit rotem Dach auf einem hohen Pfahl, eine weiße Taube sitzt darauf, zwei picken Körner im Gras, daneben steht ein Kind.' });
  put('wer', [
    wr('Die Taube sitzt auf dem Dach. *Sie* gurrt.', '🕊️ Taube, 🏠 Dach', 0),
    wr('Das Kind hat Körner. *Es* streut sie aus.', '🧒 Kind, 🌾 Körner', 0),
    wr('Die Taube sieht den Hund. *Er* bellt.', '🕊️ Taube, 🐕 Hund', 1),
    wr('Der Junge ruft die Taube. *Sie* fliegt zu ihm.', '👦 Junge, 🕊️ Taube', 1)
  ], [
    wr('Die Taube pickt neben der Katze. *Sie* hat Hunger auf Körner.', '🕊️ Taube, 🐈 Katze', 0),
    wr('Der Hund sieht den Vogel. *Er* fliegt schnell davon.', '🐕 Hund, 🐦 Vogel', 1),
    wr('Die Bäuerin füllt die Schale. *Sie* ist jetzt voll Wasser.', '👩‍🌾 Bäuerin, 🥣 Schale', 1),
    wr('Das Kind sieht das Küken. *Es* ruft: Piep, piep!', '🧒 Kind, 🐣 Küken', 1)
  ], [
    wr('Die Taube landet neben der Amsel. *Sie* gurrt leise und plustert sich auf.', '🕊️ Taube, 🐦 Amsel', 0),
    wr('Der Taubenschlag steht im Garten des Müllers. *Er* hat zwölf kleine Fluglöcher.', '🏠 Taubenschlag, 👨 Müller', 0),
    wr('Die Katze schleicht um den Pfahl, doch die Taube bleibt oben. *Sie* weiß, dass sie dort sicher ist.', '🐈 Katze, 🕊️ Taube', 1),
    wr('Die weiße Taube fliegt über die Kirche. *Sie* hat einen hohen, spitzen Turm.', '🕊️ Taube, ⛪ Kirche', 1)
  ]);
  put('wortsuche', [
    su('TAUBE DACH', '🕊️ 🏠'),
    su('KORN EI', '🌾 🥚'),
    su('OCHSE KUH', '🐂 🐄'),
    su('HUT STAB'),
    su('MOHN ROSE')
  ], [
    su('KRANZ BAND BLUME', '💐 🎀 🌼'),
    su('HIRTE HORN HUND', '👨‍🌾 📯 🐕'),
    su('SAFT GLAS ZUCKER', '🧃 🥛 🍬'),
    su('BIRKE ZWEIG GRÜN'),
    su('FEDER FLUG NEST')
  ], [
    su('BIRKE TAUBE OCHSE GLOCKE', '🌳 🕊️ 🐂 🔔'),
    su('DOLDE BLÜTE SIRUP', '💮 🌸 🍯'),
    su('MOHN KORN HORN DORN'),
    su('SOMMER WEIDE ALM HIRTE'),
    su('FLÜGEL FEDER SCHLAG')
  ]);

  ort({ id: 'wk_fr12d', sheet: 'wk_fr12', name: 'Der Birkenhain', acc: 'den Birkenhain', to: 'zum Birkenhain', dat: 'dem Birkenhain',
    unlock: 5, color: '#b8c49a', mix: { brief: 2, silben: 4 },
    intro: 'Hinter dem Glockenturm stehen hohe Bäume, und zwischen ihnen flattern bunte Wimpel. Zu Pfingsten holt man von hier frische Birkenzweige ins Haus. Lies die Briefe aus dem Dorf und setz Wörter aus Silben zusammen.',
    outdoor: [
      'Such eine Birke. Streich über ihre weiße Rinde. Ist sie glatt oder rau?',
      'Setz dich auf eine Bank unter Bäumen und hör, wie der Wind in den Blättern rauscht.',
      'Horch am Sonntag, ob irgendwo Glocken läuten. Wie lange klingen sie?',
      'Such drei verschiedene Blätter und vergleich ihre Ränder: glatt, gezackt oder gewellt?'
    ],
    hands: [
      'Stell mit einem Erwachsenen einen grünen Zweig in eine Vase und schmück damit den Tisch.',
      'Mal eine Birke: einen weißen Stamm mit schwarzen Strichen und hellgrünen Blättern.',
      'Bastle eine Wimpelkette aus bunten Papierdreiecken und einer langen Schnur.'
    ],
    bild: 'Ein heller Glockenturm mit goldener Glocke zwischen hohen Bäumen, daneben eine Holzbank und eine bunte Wimpelkette.' });
  put('brief', [
    br('Die Tante', 'Hallo {name}! Bald ist Pfingsten. Ich komme mit dem Zug.', fr('Wie kommt die Tante?', 'mit dem Zug | mit dem Rad | zu Fuß', 0)),
    br('Der Hirte', 'Hallo {name}! Der Ochse hat einen Kranz. Komm und schau!', fr('Was hat der Ochse?', 'einen Hut | einen Kranz | eine Decke', 1)),
    br('Moosbart', 'Hallo {name}! Ich sitze unter der Birke. Bring Brot mit!', fr('Wo sitzt Moosbart?', 'unter der Birke | im Turm | am Bach', 0)),
    br('Die Glöcknerin', 'Hallo {name}! Am Sonntag läutet die Glocke. Sie klingt hell.', fr('Wie klingt die Glocke?', 'dumpf | hell | leise', 1))
  ], [
    br('Oma Grete', 'Liebe {name}, der Holunder in meinem Garten blüht. Wir machen Sirup. Bring bitte zwei leere Flaschen mit. Deine Oma',
      fr('Was blüht im Garten?', 'der Flieder | der Holunder | die Rose', 1), fr('Was soll {name} mitbringen?', 'zwei Flaschen | zwei Eier | zwei Körbe', 0)),
    br('Die Lehrerin', 'Liebe Kinder, am Freitag gehen wir in den Birkenhain. Wir holen Zweige für das Fest. Zieht feste Schuhe an!',
      fr('Wohin gehen die Kinder?', 'zum See | in den Birkenhain | auf den Berg', 1), fr('Was sollen die Kinder anziehen?', 'feste Schuhe | Hausschuhe | Badeschuhe', 0)),
    br('Die Nachbarin', 'Hallo {name}, unsere Taube hat zwei Eier gelegt. Sie brütet im Taubenhaus. Bitte sei leise, wenn du vorbeigehst.',
      fr('Wie viele Eier hat die Taube gelegt?', 'eins | zwei | drei', 1), fr('Wie soll {name} sein?', 'leise | schnell | laut', 0)),
    br('Moosbart', 'Hallo {name}! Morgen früh hängen wir Wimpel zwischen die Birken. Ich bringe die Schnur mit. Bringst du die Wimpel?',
      fr('Wohin kommen die Wimpel?', 'an den Turm | zwischen die Birken | an den Zaun', 1), fr('Wer bringt die Schnur mit?', 'Moosbart | die Tante | der Hirte', 0))
  ], [
    br('Großvater', 'Liebe {name}, als ich ein Kind war, haben wir zu Pfingsten den Ochsen geschmückt. Er bekam einen Kranz aus Birkengrün und bunte Bänder an die Hörner. Dann zog die ganze Herde mit Glockengeläut hinauf auf die Sommerweide. Ich durfte vorne gehen und den Weg zeigen. Dein Großvater',
      fr('Woraus war der Kranz?', 'aus Stroh | aus Birkengrün | aus Papier', 1), fr('Wohin zog die Herde?', 'auf die Sommerweide | in den Stall | zum Markt', 0), fr('Wo durfte der Großvater gehen?', 'ganz hinten | vorne | neben dem Hund', 1)),
    br('Die Imkerin', 'Hallo {name}, jetzt summt es im Holunder! Die Bienen lieben seine Blüten. Wenn du Holunderblüten pflückst, nimm nur so viele, wie du brauchst. Aus den anderen werden im Herbst dunkle Beeren für die Vögel.',
      fr('Wer liebt die Holunderblüten?', 'die Bienen | die Mäuse | die Fische', 0), fr('Was wird im Herbst aus den Blüten?', 'Nüsse | dunkle Beeren | Blätter', 1)),
    br('Moosbart', 'Liebe {name}, heute Nacht habe ich im Birkenhain eine Nachtigall singen hören, so schön wie noch nie. Ich habe mich ganz still auf die Bank gesetzt und zugehört, bis der Mond unterging. Komm doch heute Abend mit! Dein Moosbart',
      fr('Wer hat im Birkenhain gesungen?', 'eine Amsel | eine Nachtigall | eine Eule', 1), fr('Wo hat Moosbart gesessen?', 'auf der Bank | auf dem Turm | im Gras', 0), fr('Wie lange hat er zugehört?', 'bis die Sonne aufging | bis der Mond unterging | eine Stunde', 1)),
    br('Die Glöcknerin', 'Hallo {name}, am Pfingstsonntag läuten wir die große Glocke. Damit sie schön klingt, putze ich sie vorher blank. Möchtest du mir helfen? Wir müssen dafür die schmale Treppe im Turm hinaufsteigen, sechzig Stufen.',
      fr('Was macht die Glöcknerin vor dem Läuten?', 'Sie putzt die Glocke. | Sie malt die Glocke an. | Sie schläft.', 0), fr('Wie viele Stufen hat die Treppe?', 'sechs | sechzehn | sechzig', 2))
  ]);
  put('silben', [
    si('Bir|ke', '🌳'), si('Glo|cke', '🔔'), si('Tau|be', '🕊️'), si('Ro|se', '🌹'), si('Wim|pel', '🚩')
  ], [
    si('Ho|lun|der', '💮'), si('Glo|cken|turm', '🔔'), si('Bir|ken|zweig', '🌿'), si('Tau|ben|haus', '🕊️'), si('Pfingst|ro|se', '🌸')
  ], [
    si('Ho|lun|der|blü|te', '💮', 'ra'), si('Wim|pel|ket|te', '🚩', 'lo'), si('Pfingst|och|se', '🐂', 'te'), si('Som|mer|wei|de', '🐄', 'ber'), si('Bir|ken|wäld|chen', '🌳', 'mo')
  ]);

  kap('wk_fr12', 1, 'Die weißen Teller',
    'Am Gartenrand blüht der Holunder. Seine Blüten sehen aus wie weiße Teller voller winziger Sterne. Moosbart sitzt darunter und schnuppert. „Riechst du das?“, fragt er. „So duftet der Frühsommer.“ {name} hält den Korb, und Moosbart zeigt, welche Dolden sie pflücken dürfen. „Nur ein paar“, sagt er. „Die anderen gehören den Bienen und im Herbst den Vögeln.“ Am Abend steht ein großes Glas mit Blüten und Wasser in der Küche und duftet.');
  kap('wk_fr12', 2, 'Der Pfingstmorgen',
    'Am Pfingstmorgen läuten die Glocken über das ganze Tal. An jeder Haustür steckt ein frischer Birkenzweig. Der Hirte führt den Ochsen durch das Dorf. Der Ochse trägt einen Kranz aus Blumen auf den Hörnern und schreitet ganz stolz dahin. Moosbart sitzt auf der Schulter von {name} und winkt. Über dem Taubenhaus kreisen die weißen Tauben. „Heute ist ein Fest für alle“, sagt Moosbart leise. „Für die Menschen, für die Tiere und für die Blumen.“');
})(window.L = window.L || {});

/* ---- wk_fr13.js ---- */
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
      'Such auf dem Weg einen flachen Stein, auf dem man etwas trocknen lassen könnte.',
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
