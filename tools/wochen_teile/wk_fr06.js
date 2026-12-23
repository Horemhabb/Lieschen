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
