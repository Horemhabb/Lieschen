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
      'Leg ein paar Wollfäden oder Haare aus der Bürste auf eine Hecke. Schau in den nächsten Tagen, ob sie jemand holt.',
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
    fo('Die Kinder stellen im Garten einen Korb mit Wollresten auf.', 'Darin liegen Fäden, Moos und kleine Federn.', 'Bald kommt eine Meise und bedient sich.', 'Am Abend ist der Korb fast leer.')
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
      'Horch an einem Teich oder Graben. Quakt schon ein Frosch?',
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
