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
