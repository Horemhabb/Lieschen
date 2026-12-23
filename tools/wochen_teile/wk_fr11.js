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
    gn('Die Tulpe ist rot.', 'Die Tulpe ist Brot.', 'Die Puppe ist rot.'),
    gn('Ich esse eine Möhre.', 'Ich esse eine Röhre.', 'Ich messe eine Möhre.'),
    gn('Die Karre ist voll.', 'Die Karte ist voll.', 'Die Karre ist toll.')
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
