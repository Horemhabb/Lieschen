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
      'Hock dich ans Ufer und warte ganz still. Hörst du einen Frosch quaken oder ins Wasser platschen?',
      'Spring wie ein Frosch: in die Hocke, Hände auf den Boden, und dann weit nach vorn!',
      'Schau dir das Wasser am Ufer genau an. Was schwimmt, krabbelt oder wächst darin?'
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
      'Such am Wasser einen Steg oder eine Brücke. Leg dich auf den Bauch und schau hinunter. Was siehst du?',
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
      'Setz dich still an einen Teich oder Bach wie der alte Fischer. Was bewegt sich, wenn du lange genug schaust?',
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
