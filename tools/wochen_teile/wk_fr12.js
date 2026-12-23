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
