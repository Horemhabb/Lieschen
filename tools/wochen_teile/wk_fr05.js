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
    fe('Das Ei ist bunt.', 'Ei', 'Eis', 'Eule', 'Esel'),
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
