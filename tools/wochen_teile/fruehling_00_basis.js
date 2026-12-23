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
      'Leg ein Blatt oder ein Stück Rinde aufs Wasser und lauf ein Stück mit deinem Schiffchen mit.',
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
