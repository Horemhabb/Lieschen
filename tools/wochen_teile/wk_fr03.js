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
