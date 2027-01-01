/* Lieschen – die zehn Handwerksspiele für Dorf und Handwerkertal (docs/HANDWERKSSPIELE.md).
 * nest, ernte, muehlrad, bauplan, faehrte, mehrzahl, weben, flechten, scherben, wabe
 * Aufbau wie js/exercises_neu.js: L.ex[typ] = { pick(level, placeId), render(api), help(api, stufe), label(item) }.
 * Daten: L.content[typ] (js/zunft_*.js). Welcher Ort wann welches Spiel hat: C.wechsel (unten) und L.zunft.plan(ort).
 * Nichts drängt: keine Uhr, kein Punktabzug. Alles geht mit Tippen.
 * Speicher: ext.zunft = { v, z: { typ: 'id id …' } } – die zuletzt gespielten Aufgaben kommen erst später wieder.
 */
(function (L) {
  'use strict';
  if (!L.ex || !L.ex.util || !L.syl || !L.content) return;
  var TYPES = ['nest', 'ernte', 'muehlrad', 'bauplan', 'faehrte', 'mehrzahl', 'weben', 'flechten', 'scherben', 'wabe'];
  var U = L.ex.util, C = L.content;
  var esc = U.esc, icon = U.icon, shuffle = U.shuffle, rand = U.rand;
  function qa(sel, el) { return [].slice.call(el.querySelectorAll(sel)); }
  TYPES.forEach(function (t) { if (!Array.isArray(C[t])) C[t] = []; });

  /* ---------- Name, Zeichen, Anzahl je Runde, Aufgabe, Lob ---------- */
  var INFO = {
    nest: { name: 'Eiernester', e: '🥚', n: 2, text: 'Wie viele Silben hat das Wort? Leg jedes Ei ins richtige Nest.',
      tip: 'Sprich das Wort und klatsch dazu. Wie oft klatschst du?', lob: ['Alle Eier liegen im Nest.', 'Gut geklatscht und gut gezählt.', 'Die Hennen sind zufrieden.'] },
    ernte: { name: 'Erntekorb', e: '🧺', n: 2, text: 'Lies genau. Was kommt in den Korb?',
      tip: 'Lies noch einmal langsam: Was wird gebraucht? Und wie viel davon?', lob: ['Der Korb ist richtig gepackt.', 'Genau so stand es da.', 'Gut gelesen, gut geerntet.'] },
    muehlrad: { name: 'Mühlrad', e: '🌾', n: 2, text: 'Das Rad dreht sich. Ist das ein echtes Wort?',
      tip: 'Lies das Wort laut. Kennst du so etwas?', lob: ['Das Korn ist von der Spreu getrennt.', 'Alles fein gemahlen.', 'Der Müller nickt zufrieden.'] },
    bauplan: { name: 'Bauplan', e: '📐', n: 2, text: 'Lies den Plan. Setz jedes Teil an seinen Platz.',
      tip: 'Lies zuerst: Welches Teil ist es? Und dann: Wohin kommt es?', lob: ['Genau nach Plan gebaut.', 'Ein sauberes Stück Arbeit.', 'Jedes Teil sitzt.'] },
    faehrte: { name: 'Die Fährte', e: '🐾', n: 2, text: 'Wer war es? Lies den Hinweis. Tipp an, wer es nicht sein kann.',
      tip: 'Nimm jedes einzeln und frag dich: Passt der Hinweis?', lob: ['Du hast die Fährte gelesen.', 'Gut nachgedacht.', 'Gefunden!'] },
    mehrzahl: { name: 'Die Herde', e: '🐑', n: 3, text: 'Eins allein, und dann ganz viele. Wie heißt es dann?',
      tip: 'Sag leise: eins … viele … Was ändert sich am Wort?', lob: ['Die Herde ist beisammen.', 'Gut gehört und gut geschrieben.', 'Nun ist keins mehr allein.'] },
    weben: { name: 'Am Webstuhl', e: '🧵', n: 2, text: 'Lies das Muster. Web die Fäden in dieser Reihenfolge, von oben nach unten.',
      tip: 'Lies, welcher Faden als Nächster kommt.', lob: ['Was für ein schönes Tuch!', 'Faden für Faden richtig gewebt.', 'Das Muster stimmt.'] },
    flechten: { name: 'Sätze flechten', e: '🧶', n: 2, text: 'Welche Hälften gehören zusammen? Flicht die Sätze.',
      tip: 'Lies den Anfang und dann jedes Ende. Was ergibt Sinn?', lob: ['Gut geflochten, das hält.', 'Alle Sätze sind ganz.', 'Da passt eins zum andern.'] },
    scherben: { name: 'Scherben', e: '🏺', n: 2, text: 'Die Wörter sind zerbrochen. Setz sie wieder zusammen.',
      tip: 'Sprich das Wort zum Bild langsam. Womit fängt es an?', lob: ['Alles ist wieder heil.', 'Jede Scherbe hat ihren Platz.', 'Wie neu!'] },
    wabe: { name: 'Honigwabe', e: '🐝', n: 1, text: 'Lies den Hinweis. Schreib das Wort mit den Buchstaben aus der Wabe.',
      tip: 'Sprich das Wort langsam. Welchen Buchstaben hörst du zuerst?', lob: ['Die Wabe ist voll Honig.', 'Fleißig wie eine Biene.', 'Süß wie Honig: alles gefunden.'] }
  };
  C.tasks = C.tasks || {}; C.praise = C.praise || {};
  TYPES.forEach(function (t) { var i = INFO[t]; C.tasks[t] = { text: i.text, tip: i.tip, n: i.n }; C.praise[t] = i.lob; });

  /* ---------- Welcher Ort hat welche Spiele? ---------- */
  var WECHSEL = C.wechsel = {
    hof: ['nest', 'mehrzahl', 'faehrte'], garten: ['ernte', 'flechten', 'wabe'], muehle: ['muehlrad', 'ernte', 'nest'],
    werkstatt: ['bauplan', 'scherben', 'flechten'], wald: ['faehrte', 'wabe', 'bauplan'],
    schaeferei: ['mehrzahl', 'faehrte', 'muehlrad'], weberei: ['weben', 'flechten', 'nest'], korb: ['scherben', 'weben', 'ernte'],
    toepferei: ['scherben', 'bauplan', 'muehlrad'], imkerei: ['wabe', 'mehrzahl', 'weben']
  };
  // Jeder Tag und jede fertige Runde dreht weiter. Abwechselnd spielt der Gast der Jahreszeit mit oder ein zweites Handwerksspiel.
  function plan(ort) {
    var l = (WECHSEL[ort] || []).filter(function (t) { return (C[t] || []).some(function (x) { return gut(t, x); }); });
    if (!l.length) return null;
    var d = L.store.now(), tag = Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
    var r = ((L.store.get().stamps || {})[ort] || []).length;
    // Gast oder zweites Spiel: nur nach fertigen Runden (Tag + Runden zusammen kippt bei einer Runde am Tag nie um)
    var eins = l[(tag + r) % l.length], zwei = r % 2 === 1 && l.length > 2;
    return { spiele: zwei ? l.filter(function (t) { return t !== eins; }).slice(0, 2) : [eins], gast: !zwei };
  }
  // Mischung einer Runde: höchstens 3 bis 4 vertraute Aufgaben, dazu Gast und Handwerksspiele (js/ui.js, pickItems)
  function mische(place, base, gast) {
    var p = plan(place.id); if (!p) return null;
    var mix = {}, feste = Object.keys(base);
    feste.forEach(function (t) { mix[t] = feste.length > 1 ? Math.min(2, base[t] || 2) : 3; });
    if (feste.length > 2) delete mix[feste[L.store.now().getDate() % feste.length]];
    if (p.gast && gast) Object.keys(gast).forEach(function (t) { if (!(t in mix)) mix[t] = gast[t]; });
    p.spiele.forEach(function (t) { mix[t] = INFO[t].n; });
    return mix;
  }
  L.zunft = { types: TYPES, info: INFO, plan: plan, mische: mische, gut: gut };

  /* ---------- Prüfen ---------- */
  function isStr(s) { return typeof s === 'string' && s.length > 0; }
  function isIdx(i, l) { return typeof i === 'number' && i % 1 === 0 && i >= 0 && i < l.length; }
  function ding(x) { return !!x && isStr(x.e) && isStr(x.t); }
  function silben(w) { return String(w).split('|').length; }
  function legbar(w, buch) { var r = buch.slice(); return w.split('').every(function (c) { var i = r.indexOf(c); if (i < 0) return false; r.splice(i, 1); return true; }); }
  var FARBEN = { rot: '#b04a3a', blau: '#4a6a96', gelb: '#dcb545', 'grün': '#64844a', 'weiß': '#f7f1e3', braun: '#8a6242', orange: '#d4813f', lila: '#8568a5', rosa: '#d995a0', grau: '#9a958a' };
  L.zunft.farben = Object.keys(FARBEN);
  var VALID = {
    nest: function (x) { return Array.isArray(x.words) && x.words.length >= 3 && x.words.length <= 6 && x.words.every(isStr) && zahlen(x.words).length >= 2 && zahlen(x.words)[zahlen(x.words).length - 1] <= 5; },
    ernte: function (x) { return isStr(x.text) && Array.isArray(x.things) && x.things.length >= 3 && x.things.every(ding) && Array.isArray(x.need) && x.need.length === x.things.length &&
      x.need.every(function (n) { return n % 1 === 0 && n >= 0 && n <= 9; }) && x.need.some(function (n) { return n > 0; }); },
    muehlrad: function (x) { return isStr(x.ende) && Array.isArray(x.echt) && x.echt.length >= 2 && Array.isArray(x.quatsch) && x.quatsch.length >= 1 && x.echt.concat(x.quatsch).every(isStr); },
    bauplan: function (x) { var pos = {}, teil = {}; return Array.isArray(x.teile) && x.teile.length >= 2 && x.teile.every(ding) && Array.isArray(x.plan) && x.plan.length >= 2 &&
      x.plan.every(function (p) { var ok = p && isStr(p.s) && isIdx(p.t, x.teile) && p.pos % 1 === 0 && p.pos >= 0 && p.pos < 9 && !pos[p.pos] && !teil[p.t]; if (ok) { pos[p.pos] = 1; teil[p.t] = 1; } return ok; }); },
    faehrte: function (x) {
      if (!Array.isArray(x.wer) || x.wer.length < 4 || x.wer.length > 6 || !x.wer.every(ding) || !isIdx(x.ok, x.wer) || !Array.isArray(x.hin) || x.hin.length < 2) return false;
      var weg = {}; return x.hin.every(function (h) { return h && isStr(h.s) && Array.isArray(h.raus) && h.raus.length > 0 && h.raus.every(function (i) { var ok = isIdx(i, x.wer) && i !== x.ok && !weg[i]; weg[i] = 1; return ok; }); }) &&
        Object.keys(weg).length === x.wer.length - 1; },
    mehrzahl: function (x) { return isStr(x.ein) && isStr(x.viele) && isStr(x.e) && Array.isArray(x.no) && x.no.length >= 2 && x.no.every(isStr) && x.no.indexOf(x.viele) < 0; },
    weben: function (x) { return isStr(x.text) && Array.isArray(x.muster) && x.muster.length >= 3 && x.muster.length <= 9 && x.muster.every(function (f) { return !!FARBEN[f]; }); },
    flechten: function (x) { return Array.isArray(x.paare) && x.paare.length >= 2 && x.paare.length <= 4 && x.paare.every(function (p) { return Array.isArray(p) && p.length === 2 && isStr(p[0]) && isStr(p[1]); }); },
    scherben: function (x) { return Array.isArray(x.words) && x.words.length >= 2 && x.words.length <= 4 && x.words.every(function (w) { return w && isStr(w.w) && isStr(w.e) && silben(w.w) >= 2; }); },
    wabe: function (x) { return Array.isArray(x.buch) && x.buch.length >= 5 && x.buch.length <= 7 && x.buch.every(function (b) { return /^[A-ZÄÖÜ]$/.test(b); }) && Array.isArray(x.woerter) && x.woerter.length >= 2 &&
      x.woerter.every(function (w) { return w && isStr(w.w) && isStr(w.h) && legbar(w.w, x.buch); }) && (!x.auch || (Array.isArray(x.auch) && x.auch.every(function (w) { return isStr(w) && legbar(w, x.buch); }))); }
  };
  function zahlen(ws) { var z = []; ws.forEach(function (w) { var n = silben(w); if (z.indexOf(n) < 0) z.push(n); }); return z.sort(); }
  function gut(t, x) { try { return !!x && x.id !== undefined && !!VALID[t](x); } catch (e) { return false; } }

  /* ---------- Auswahl: zuletzt Gespieltes kommt erst später wieder ---------- */
  function merk() {
    var s = L.store.get(); if (!s.ext || typeof s.ext !== 'object') s.ext = {};
    var z = s.ext.zunft; if (!z || typeof z !== 'object' || Array.isArray(z)) z = s.ext.zunft = {};
    z.v = 1; if (!z.z || typeof z.z !== 'object' || Array.isArray(z.z)) z.z = {};
    return z.z;
  }
  function gespielt(t, id) {
    var z = merk(), l = (typeof z[t] === 'string' ? z[t] : '').split(' ').filter(function (x) { return x && x !== String(id); });
    l.push(String(id)); z[t] = l.slice(-12).join(' ');
  }
  function makePick(t) {
    function frisch(x) { var it = {}; Object.keys(x).forEach(function (k) { it[k] = x[k]; }); if (typeof it.lvl !== 'number') it.lvl = 1; it.key = t + ':' + x.id; return it; }
    return function (level, placeId) {
      var n = INFO[t].n, pool = C[t].filter(function (x) { return gut(t, x); });
      if (!pool.length) return [];
      var alt = (typeof merk()[t] === 'string' ? merk()[t] : '').split(' ');
      var l = U.byLevel(pool, level, n, placeId);
      var neu = l.filter(function (x) { return x.lvl === level && alt.indexOf(String(x.id)) < 0; });
      l = neu.concat(l.filter(function (x) { return neu.indexOf(x) < 0; }));
      // Aus der Wiederholungskiste höchstens eine, nicht schwerer als die Stufe und nicht gerade erst gespielt.
      // (U.withBox nähme bis zu zwei: bei so wenigen Aufgaben je Spiel käme sonst nie etwas Neues.)
      var kiste = L.store.boxFor(placeId, t).map(function (b) { return pool.filter(function (y) { return t + ':' + y.id === b.key; })[0]; })
        .filter(function (x) { return x && x.lvl <= level && alt.indexOf(String(x.id)) < 0; })[0];
      if (!kiste) return l.slice(0, n).map(frisch);
      var k = frisch(kiste); k.fromBox = true;
      return shuffle([k].concat(l.filter(function (x) { return x !== kiste; }).slice(0, n - 1).map(frisch)));
    };
  }

  /* ---------- Gemeinsames ---------- */
  function plain(s) { return L.syl.clean(String(s)); }
  function sayOf(s) { return plain(s).replace(/\bie\b/g, 'i e').replace(/\bei\b/g, 'e i'); }
  function snd(n) { try { L.speech.sound[n](); } catch (e) {} }
  function lob(t) { return rand(C.praise[t]); }
  function em(e) { return '<span class="nx-e" aria-hidden="true">' + esc(e) + '</span>'; }
  function ohr(s, label) { return '<button type="button" class="ear-mini zu-ohr" data-say="' + esc(plain(s)) + '" aria-label="' + esc(label || 'Anhören') + '">' + icon('ohr') + '</button>'; }
  function text(s) { return '<div class="zu-text"><p>' + L.syl.textHtml(s) + '</p>' + ohr(s, 'Text anhören') + '</div>'; }
  function leuchten(api, el) { qa('.glow', api.stage).forEach(function (g) { g.classList.remove('glow'); }); if (el) el.classList.add('glow'); }
  // Ein Doppeltipp soll nicht schon die nächste, noch ungelesene Aufgabe beantworten
  function bremse(ms) { var bis = 0; return { zu: function () { return Date.now() < bis; }, an: function () { bis = Date.now() + (L.zunft.ohnePause ? 0 : ms); } }; }
  function nein(api, el, why) { if (el) U.shake(el); api.wrong({ el: el, binary: true, why: why }); }
  function btn(cls, attr, inner) { return '<button type="button" class="' + cls + '" ' + attr + '>' + inner + '</button>'; }
  // baue(api) zeichnet und liefert { zwei, drei }: was die zweite und dritte Hilfe-Stufe zeigt
  function form(t, label, baue) {
    L.ex[t] = {
      pick: makePick(t), label: label,
      render: function (api) {
        api.stage.innerHTML = '<div class="jx nx zu zf-' + t + '"></div>';
        api.stage._zu = baue(api, api.stage.firstChild, api.item) || {};
        api.stage.firstChild.addEventListener('click', function (e) {
          var o = e.target.closest && e.target.closest('.zu-ohr'); if (o) L.speech.say(sayOf(o.dataset.say));
        });
        gespielt(t, api.item.id);
      },
      help: function (api, stufe) {
        var h = api.stage._zu || {}, r = null;
        if (stufe === 2 && h.zwei) r = h.zwei();
        if (stufe >= 3 && h.drei) { r = h.drei() || 'Schau, das Leuchtende ist richtig.'; api.reveal(); }
        r = r || api.item.tip || INFO[t].tip;
        api.feedback(r, { say: sayOf(r) });
      }
    };
  }

  /* ---------- Hühnerhof: Eiernester (Silben zählen) ---------- */
  form('nest', function (it) { return it.words.map(plain).join(', '); }, function (api, el, it) {
    var eier = shuffle(it.words), wahl = null, offen = eier.length;
    // Ohne Silbenfarben: die würden die Antwort verraten
    el.innerHTML = '<div class="zu-eier">' + eier.map(function (w, i) { return btn('zu-ei', 'data-i="' + i + '" data-n="' + silben(w) + '"', esc(plain(w))); }).join('') + '</div>' +
      '<div class="zu-nester">' + zahlen(it.words).map(function (n) {
        return btn('zu-nest', 'data-n="' + n + '" aria-label="Nest für ' + n + (n === 1 ? ' Silbe' : ' Silben') + '"', '<span class="zu-boegen" aria-hidden="true">' + Array(n + 1).join('<i></i>') + '</span><b>' + n + (n === 1 ? ' Silbe' : ' Silben') + '</b><span class="zu-inhalt"></span>'); }).join('') + '</div>';
    var nester = qa('.zu-nest', el);
    function nimm(b) { wahl = b; qa('.zu-ei', el).forEach(function (x) { x.classList.toggle('an', x === b); }); }
    qa('.zu-ei', el).forEach(function (b) { b.addEventListener('click', function () { snd('tap'); leuchten(api); nimm(b); L.speech.say(plain(eier[+b.dataset.i])); }); });
    nester.forEach(function (n) { n.addEventListener('click', function () {
      if (!wahl) { api.feedback('Tipp zuerst ein Ei an.'); return; }
      var w = eier[+wahl.dataset.i];
      if (wahl.dataset.n !== n.dataset.n) { nein(api, wahl, 'Klatsch mit: ' + w.split('|').join(' – ') + '.'); return; }
      n.querySelector('.zu-inhalt').insertAdjacentHTML('beforeend', '<span>' + esc(w.split('|').join('·')) + '</span>');
      wahl.disabled = true; wahl.classList.add('weg'); wahl.classList.remove('an'); wahl = null; leuchten(api); snd('tap');
      if (--offen === 0) api.correct({ say: lob('nest') });
    }); });
    function naechstes() { var b = wahl || qa('.zu-ei:not(.weg)', el)[0]; nimm(b); return b; }
    return { zwei: function () { var w = eier[+naechstes().dataset.i]; return 'Klatsch mit: ' + w.split('|').join(' – ') + '.'; },
      drei: function () { var b = naechstes(); leuchten(api, nester.filter(function (n) { return n.dataset.n === b.dataset.n; })[0]); } };
  });

  /* ---------- Garten: Erntekorb (genau lesen, Mengen) ---------- */
  form('ernte', function (it) { return plain(it.text); }, function (api, el, it) {
    var hab = it.things.map(function () { return 0; }), br = bremse(350);
    el.innerHTML = text(it.text) + '<div class="zu-beet">' + it.things.map(function (d, i) {
      return '<div class="zu-ding" data-i="' + i + '">' + btn('zu-plus', 'data-i="' + i + '" aria-label="' + esc(d.t) + ' in den Korb"', em(d.e) + '<span class="zu-t">' + esc(d.t) + '</span>') +
        btn('zu-minus', 'data-i="' + i + '" aria-label="' + esc(d.t) + ' zurücklegen" hidden', '−') + '<b class="zu-zahl" hidden></b></div>'; }).join('') + '</div>' +
      '<div class="zu-korb" aria-live="polite"><span class="zu-leer">Der Korb ist noch leer.</span></div>' + btn('btn soft zu-fertig', '', '<span>Der Korb ist fertig</span>');
    function mal() {
      hab.forEach(function (n, i) { var d = el.querySelector('.zu-ding[data-i="' + i + '"]'); d.querySelector('.zu-zahl').textContent = n; d.querySelector('.zu-zahl').hidden = d.querySelector('.zu-minus').hidden = !n; });
      el.querySelector('.zu-korb').innerHTML = hab.map(function (n, i) { return Array(n + 1).join(em(it.things[i].e)); }).join('') || '<span class="zu-leer">Der Korb ist noch leer.</span>';
    }
    qa('.zu-plus', el).forEach(function (b) { b.addEventListener('click', function () { var i = +b.dataset.i; if (br.zu()) return; if (hab[i] < 9) hab[i]++; snd('tap'); mal(); }); });
    qa('.zu-minus', el).forEach(function (b) { b.addEventListener('click', function () { var i = +b.dataset.i; if (hab[i]) hab[i]--; br.an(); snd('tap'); mal(); }); });
    function falsch() { for (var i = 0; i < hab.length; i++) if (hab[i] !== it.need[i]) return i; return -1; }
    el.querySelector('.zu-fertig').addEventListener('click', function (e) {
      var i = falsch(); if (i < 0) { leuchten(api); api.correct({ say: lob('ernte') }); return; }
      nein(api, e.currentTarget, hab[i] > it.need[i] ? (it.need[i] ? 'Von einer Sache ist zu viel im Korb.' : 'Im Korb liegt etwas, das nicht hineingehört.') : 'Im Korb fehlt noch etwas.');
    });
    return { zwei: function () { var i = falsch(); if (i < 0) return 'Der Korb stimmt schon. Tipp auf „Der Korb ist fertig“.'; leuchten(api, el.querySelector('.zu-plus[data-i="' + i + '"]')); return 'Schau bei dem Leuchtenden noch einmal nach: Wie viel davon steht im Text?'; },
      drei: function () { hab = it.need.slice(); mal(); leuchten(api, el.querySelector('.zu-fertig')); } };
  });

  /* ---------- Mühle: Mühlrad (echtes Wort oder Quatschwort) ---------- */
  form('muehlrad', function (it) { return it.echt.map(plain).join(', '); }, function (api, el, it) {
    var l = shuffle(it.echt.map(function (w) { return { w: w, r: true }; }).concat(it.quatsch.map(function (w) { return { w: w, r: false }; }))), i = 0, br = bremse(500);
    el.innerHTML = '<div class="zu-rad"><span class="zu-speichen" aria-hidden="true"></span><p class="zu-wort" aria-live="polite"></p></div>' +
      '<div class="zu-saecke">' + btn('zu-sack', 'data-r="1"', '<b>echtes Wort</b><span class="zu-inhalt"></span>') + btn('zu-sack zu-spreu', 'data-r="0"', '<b>Quatschwort</b><span class="zu-inhalt"></span>') + '</div>';
    var rad = el.querySelector('.zu-rad'), sack = qa('.zu-sack', el);
    function mal() {
      var w = l[i].w, k = w.length - it.ende.length;
      el.querySelector('.zu-wort').innerHTML = w.slice(k) === it.ende ? '<b>' + esc(w.slice(0, k)) + '</b>' + esc(it.ende) : esc(w);
      el.querySelector('.zu-speichen').style.transform = 'rotate(' + i * 45 + 'deg)';
    }
    sack.forEach(function (b) { b.addEventListener('click', function () {
      var x = l[i]; if (!x || br.zu()) return;
      if ((b.dataset.r === '1') !== x.r) { nein(api, rad, x.r ? 'Doch, ' + x.w + ' gibt es wirklich.' : x.w + ' gibt es nicht.'); return; }
      b.querySelector('.zu-inhalt').insertAdjacentHTML('beforeend', '<span>' + esc(x.w) + '</span>'); leuchten(api); br.an(); snd('tap');
      if (++i >= l.length) api.correct({ say: lob('muehlrad') }); else mal();
    }); });
    mal();
    return { zwei: function () { return 'Hör genau hin: ' + l[i].w + '. Hast du das schon einmal gehört?'; },
      drei: function () { leuchten(api, sack[l[i].r ? 0 : 1]); } };
  });

  /* ---------- Werkstatt: Bauplan (Lagewörter auf einem 3×3-Brett) ---------- */
  var FELD = ['oben links', 'oben in der Mitte', 'oben rechts', 'in der Mitte links', 'ganz in der Mitte', 'in der Mitte rechts', 'unten links', 'unten in der Mitte', 'unten rechts'];
  form('bauplan', function (it) { return it.plan.map(function (p) { return plain(p.s); }).join(' '); }, function (api, el, it) {
    var s = 0, teil = null, reihe = shuffle(it.teile.map(function (_, i) { return i; }));
    el.innerHTML = '<ol class="zu-plan">' + it.plan.map(function (p) { return '<li><span>' + L.syl.textHtml(p.s) + '</span>' + ohr(p.s, 'Satz anhören') + '</li>'; }).join('') + '</ol>' +
      '<div class="zu-bau"><div class="zu-brett">' + FELD.map(function (f, i) { return btn('zu-feld', 'data-i="' + i + '" aria-label="' + f + '"', ''); }).join('') + '</div>' +
      '<div class="zu-teile">' + reihe.map(function (i) { return btn('zu-teil', 'data-i="' + i + '"', em(it.teile[i].e) + '<span class="zu-t">' + esc(it.teile[i].t) + '</span>'); }).join('') + '</div></div>';
    var li = qa('.zu-plan li', el), feld = qa('.zu-feld', el);
    function mal() { li.forEach(function (x, i) { x.className = i < s ? 'done' : i === s ? 'now' : ''; }); }
    function nimm(b) { teil = b; qa('.zu-teil', el).forEach(function (x) { x.classList.toggle('an', x === b); }); }
    qa('.zu-teil', el).forEach(function (b) { b.addEventListener('click', function () { snd('tap'); leuchten(api); nimm(b); }); });
    feld.forEach(function (f) { f.addEventListener('click', function () {
      if (f.innerHTML) return;
      if (!teil) { api.feedback('Tipp zuerst ein Teil an. Dann den Platz.'); return; }
      var p = it.plan[s];
      if (+teil.dataset.i !== p.t) { nein(api, teil, 'Das ist noch nicht das Teil aus Satz ' + (s + 1) + '.'); return; }
      if (+f.dataset.i !== p.pos) { nein(api, f, 'Das Teil stimmt. Lies noch einmal, wohin es kommt.'); return; }
      f.innerHTML = em(it.teile[p.t].e); teil.disabled = true; teil.classList.add('weg'); nimm(null); leuchten(api); snd('tap'); s++; mal();
      if (s >= it.plan.length) api.correct({ say: lob('bauplan') });
    }); });
    mal();
    function zeigTeil() { var b = qa('.zu-teil', el).filter(function (x) { return +x.dataset.i === it.plan[s].t; })[0]; nimm(b); return b; }
    return { zwei: function () { leuchten(api, zeigTeil()); return 'Dieses Teil ist jetzt dran. Wohin kommt es?'; }, drei: function () { zeigTeil(); leuchten(api, feld[it.plan[s].pos]); } };
  });

  /* ---------- Wald: Die Fährte (Hinweise lesen, ausschließen) ---------- */
  form('faehrte', function (it) { return it.hin.map(function (h) { return plain(h.s); }).join(' '); }, function (api, el, it) {
    var h = 0, rest = it.hin[0].raus.slice(), reihe = shuffle(it.wer.map(function (_, i) { return i; }));
    el.innerHTML = '<ol class="zu-plan zu-hinweise">' + it.hin.map(function (x) { return '<li><span>' + L.syl.textHtml(x.s) + '</span>' + ohr(x.s, 'Hinweis anhören') + '</li>'; }).join('') + '</ol>' +
      '<div class="zu-wer">' + reihe.map(function (i) { return btn('zu-karte', 'data-i="' + i + '"', em(it.wer[i].e) + '<span class="zu-t">' + esc(it.wer[i].t) + '</span>'); }).join('') + '</div><p class="zu-rest" aria-live="polite"></p>';
    var li = qa('.zu-hinweise li', el), karte = qa('.zu-karte', el);
    function mal() {
      li.forEach(function (x, i) { x.className = i < h ? 'done' : i === h ? 'now' : ''; x.hidden = i > h; });
      el.querySelector('.zu-rest').textContent = rest.length > 1 ? 'Noch ' + rest.length + ' passen nicht zu diesem Hinweis.' : rest.length ? 'Noch eins passt nicht zu diesem Hinweis.' : '';
    }
    function weg(b) { b.disabled = true; b.classList.add('weg'); rest.splice(rest.indexOf(+b.dataset.i), 1); }
    karte.forEach(function (b) { b.addEventListener('click', function () {
      if (rest.indexOf(+b.dataset.i) < 0) { nein(api, b, 'Lies den Hinweis noch einmal. Das könnte noch stimmen.'); return; }
      weg(b); leuchten(api); snd('tap');
      if (!rest.length && ++h < it.hin.length) rest = it.hin[h].raus.slice();
      mal();
      if (h >= it.hin.length) { karte.filter(function (x) { return +x.dataset.i === it.ok; })[0].classList.add('right'); api.correct({ say: lob('faehrte') + ' ' + satz(it.wer[it.ok].t) }); }
    }); });
    function satz(t) { return 'Es war: ' + t + '.'; }
    mal();
    return { zwei: function () { return 'Nimm jedes einzeln und frag dich: Stimmt das? ' + plain(it.hin[h].s); },
      drei: function () { leuchten(api, karte.filter(function (x) { return +x.dataset.i === rest[0]; })[0]); return 'Das Leuchtende passt nicht zum Hinweis. Tipp es an.'; } };
  });

  /* ---------- Schäferei: Die Herde (Mehrzahl wählen oder schreiben) ---------- */
  form('mehrzahl', function (it) { return it.ein + ' – viele ' + it.viele; }, function (api, el, it) {
    var schreiben = api.level >= 2 && it.lvl >= 2 && !!L.tasten, feld = null;
    el.innerHTML = '<div class="zu-herde"><div class="zu-eins">' + em(it.e) + '<p>' + esc(it.ein) + '</p></div><div class="zu-viele"><span>' + [1, 2, 3, 4, 5].map(function () { return em(it.e); }).join('') + '</span><p>viele <b class="zu-luecke"></b></p></div></div><div class="zu-unten"></div>';
    var l = el.querySelector('.zu-luecke'), unten = el.querySelector('.zu-unten');
    function fertig() { l.textContent = it.viele; l.classList.add('da'); leuchten(api); api.correct({ say: lob('mehrzahl') + ' ' + it.ein + ', viele ' + it.viele + '.' }); }
    if (!schreiben) {
      unten.innerHTML = '<div class="zu-wahl">' + shuffle(it.no.slice(0, 2).concat(it.viele)).map(function (w) { return btn('card zu-w', 'data-w="' + esc(w) + '"', esc(w)); }).join('') + '</div>';
      qa('.zu-w', el).forEach(function (b) { b.addEventListener('click', function () { if (b.dataset.w === it.viele) { b.classList.add('right'); fertig(); } else { U.disable(b); nein(api, b, INFO.mehrzahl.tip); } }); });
      return { zwei: function () { var b = qa('.zu-w', el).filter(function (x) { return !x.disabled && x.dataset.w !== it.viele; })[0]; if (b) U.disable(b); return 'Sprich jedes Wort mit „viele“ davor. Was klingt richtig?'; },
        drei: function () { leuchten(api, qa('.zu-w', el).filter(function (x) { return x.dataset.w === it.viele; })[0]); } };
    }
    feld = L.tasten.feld(unten, { max: 24, fertig: 'Fertig', label: 'Schreib das Wort für viele',
      onTaste: function (z) { return z !== ' '; },
      onFertig: function () {
        var v = feld.get().trim(); if (v === it.viele) { feld.sperren(true); fertig(); return; }
        nein(api, el.querySelector('.zu-viele'), !v ? 'Schreib das Wort mit den Tasten.' : v.toLowerCase() === it.viele.toLowerCase() ? (v.charAt(0) === it.viele.charAt(0) ? 'Fast! Nur der erste Buchstabe ist groß.' : 'Fast! Namenwörter schreiben wir groß.') : it.viele.indexOf(v) === 0 ? 'Der Anfang stimmt. Es fehlt noch etwas.' : INFO.mehrzahl.tip);
      } });
    return { zwei: function () { return 'Es fängt so an: ' + it.viele.slice(0, Math.ceil(it.viele.length / 2)) + ' …'; }, drei: function () { l.textContent = it.viele; l.classList.add('glow'); } };
  });

  /* ---------- Weberei: Am Webstuhl (Reihenfolge lesen) ---------- */
  form('weben', function (it) { return it.text; }, function (api, el, it) {
    var i = 0, br = bremse(250), da = it.muster.filter(function (f, k, a) { return a.indexOf(f) === k; });
    var extra = shuffle(Object.keys(FARBEN).filter(function (f) { return da.indexOf(f) < 0 && it.text.toLowerCase().indexOf(f) < 0; })).slice(0, Math.max(1, 4 - da.length));
    el.innerHTML = text(it.text) + '<div class="zu-stuhl" aria-label="Webstuhl">' + it.muster.map(function () { return '<span class="zu-faden"></span>'; }).join('') + '</div>' +
      '<div class="zu-spulen">' + shuffle(da.concat(extra)).map(function (f) { return btn('zu-spule', 'data-f="' + f + '"', '<i style="background:' + FARBEN[f] + '" aria-hidden="true"></i><span class="zu-t">' + f + '</span>'); }).join('') + '</div>';
    var faden = qa('.zu-faden', el), spule = qa('.zu-spule', el);
    function dran() { return spule.filter(function (b) { return b.dataset.f === it.muster[i]; })[0]; }
    faden[0].classList.add('jetzt');
    spule.forEach(function (b) { b.addEventListener('click', function () {
      if (i >= it.muster.length || br.zu()) return;
      if (b.dataset.f !== it.muster[i]) { nein(api, b, 'Schau noch einmal: Der ' + (i + 1) + '. Faden hat eine andere Farbe.'); return; }
      faden[i].style.background = FARBEN[b.dataset.f]; faden[i].className = 'zu-faden da'; leuchten(api); br.an(); snd('tap');
      if (++i >= it.muster.length) api.correct({ say: lob('weben') }); else faden[i].classList.add('jetzt');
    }); });
    return { zwei: function () { return i ? 'Zuletzt war der Faden ' + it.muster[i - 1] + '. Was steht danach?' : 'Lies noch einmal. Welche Farbe ist ganz oben?'; }, drei: function () { leuchten(api, dran()); } };
  });

  /* ---------- Korbmacherei und Werkstatt: Sätze flechten (Satzhälften) ---------- */
  form('flechten', function (it) { return it.paare.map(function (p) { return p.map(plain).join(' '); }).join(' '); }, function (api, el, it) {
    var wahl = null, offen = it.paare.length;
    function seite(k) { return shuffle(it.paare.map(function (_, i) { return i; })).map(function (i) { return '<div class="zu-halb">' + btn('zu-rute', 'data-k="' + k + '" data-i="' + i + '"', L.syl.textHtml(it.paare[i][k])) + ohr(it.paare[i][k]) + '</div>'; }).join(''); }
    el.innerHTML = '<div class="zu-ganz" aria-live="polite"></div><div class="zu-seiten"><div>' + seite(0) + '</div><div>' + seite(1) + '</div></div>';
    var rute = qa('.zu-rute', el);
    function nimm(b) { wahl = b; rute.forEach(function (x) { x.classList.toggle('an', x === b); }); }
    rute.forEach(function (b) { b.addEventListener('click', function () {
      if (!wahl || wahl.dataset.k === b.dataset.k) { snd('tap'); leuchten(api); nimm(wahl === b ? null : b); return; }
      if (wahl.dataset.i !== b.dataset.i) { nein(api, b, 'Lies beide Hälften zusammen. Ergibt das Sinn?'); return; }
      var i = +b.dataset.i;
      [wahl, b].forEach(function (x) { x.parentNode.remove(); }); rute = qa('.zu-rute', el); wahl = null; leuchten(api); snd('tap');
      el.querySelector('.zu-ganz').insertAdjacentHTML('beforeend', '<p>' + L.syl.textHtml(it.paare[i].join(' ')) + '</p>');
      if (--offen === 0) api.correct({ say: lob('flechten') });
    }); });
    function links() { return rute.filter(function (x) { return x.dataset.k === '0'; }); }
    function start() { if (!wahl || wahl.dataset.k !== '0') nimm(links()[0]); return wahl; }
    return { zwei: function () { return 'Fang hier an: ' + plain(it.paare[+start().dataset.i][0]) + ' … Wie geht es weiter?'; },
      drei: function () { var i = start().dataset.i; leuchten(api, rute.filter(function (x) { return x.dataset.k === '1' && x.dataset.i === i; })[0]); } };
  });

  /* ---------- Töpferei: Scherben (Wörter aus Silben zusammensetzen) ---------- */
  form('scherben', function (it) { return it.words.map(function (w) { return plain(w.w); }).join(', '); }, function (api, el, it) {
    var w = 0, s = 0, teile = it.words.map(function (x) { return x.w.split('|'); });
    var alle = shuffle([].concat.apply([], teile));
    el.innerHTML = '<div class="zu-toepfe">' + it.words.map(function (x) { return '<div class="zu-topf">' + em(x.e) + '<b></b></div>'; }).join('') + '</div>' +
      '<div class="zu-haufen">' + alle.map(function (t) { return btn('zu-scherbe', 'data-t="' + esc(t) + '"', esc(t)); }).join('') + '</div>';
    var topf = qa('.zu-topf', el), sch = qa('.zu-scherbe', el);
    function mal() { topf.forEach(function (t, i) { t.classList.toggle('jetzt', i === w); t.classList.toggle('heil', i < w); t.querySelector('b').innerHTML = teile[i].map(function (x, k) { return i < w || (i === w && k < s) ? '<span>' + esc(x) + '</span>' : '<span class="leer">…</span>'; }).join(''); }); }
    sch.forEach(function (b) { b.addEventListener('click', function () {
      if (w >= teile.length) return;
      if (b.dataset.t !== teile[w][s]) { nein(api, b, s ? 'Der Anfang steht schon da. Was kommt danach?' : INFO.scherben.tip); return; }
      b.disabled = true; b.classList.add('weg'); leuchten(api); snd('tap');
      if (++s >= teile[w].length) { w++; s = 0; } mal();
      if (w >= teile.length) api.correct({ say: lob('scherben') });
    }); });
    mal();
    return { zwei: function () { return 'Das Wort heißt: ' + plain(it.words[w].w) + '. Welche Scherbe kommt jetzt?'; },
      drei: function () { leuchten(api, sch.filter(function (b) { return !b.disabled && b.dataset.t === teile[w][s]; })[0]); } };
  });

  /* ---------- Imkerei: Honigwabe (Wörter schreiben nach Hinweis) ---------- */
  form('wabe', function (it) { return it.woerter.map(function (w) { return w.w; }).join(', '); }, function (api, el, it) {
    var i = 0, wort = [], extra = [], buch = shuffle(it.buch);
    el.innerHTML = '<ol class="zu-plan zu-hinweise">' + it.woerter.map(function (w) { return '<li><span>' + L.syl.textHtml(w.h) + ' <b class="zu-loes"></b></span>' + ohr(w.h, 'Hinweis anhören') + '</li>'; }).join('') + '</ol>' +
      '<p class="zu-schrift" aria-live="polite"></p><div class="zu-waben">' + buch.map(function (b, k) { return btn('zu-zelle', 'data-k="' + k + '" aria-label="' + b + '"', '<span>' + b + '</span>'); }).join('') + '</div>' +
      '<div class="row">' + btn('btn soft zu-zurueck', '', '<span>Zurück</span>') + btn('btn soft zu-pruef', '', '<span>Prüfen</span>') + '</div><p class="zu-honig" hidden></p>';
    var li = qa('.zu-hinweise li', el), z = qa('.zu-zelle', el);
    function jetzt() { return wort.map(function (k) { return buch[k]; }).join(''); }
    function mal() {
      li.forEach(function (x, k) { x.className = k < i ? 'done' : k === i ? 'now' : ''; x.hidden = k > i; if (k < i) x.querySelector('.zu-loes').textContent = it.woerter[k].w; });
      var n = it.woerter[i] ? it.woerter[i].w.length : 0, j = jetzt();
      el.querySelector('.zu-schrift').innerHTML = Array.apply(null, Array(Math.max(n, j.length))).map(function (_, k) { return '<span>' + esc(j.charAt(k)) + '</span>'; }).join('');
      z.forEach(function (b, k) { b.disabled = wort.indexOf(k) >= 0; });
    }
    z.forEach(function (b) { b.addEventListener('click', function () { snd('tap'); wort.push(+b.dataset.k); leuchten(api); mal(); }); });
    el.querySelector('.zu-zurueck').addEventListener('click', function () { snd('tap'); wort.pop(); leuchten(api); mal(); });
    el.querySelector('.zu-pruef').addEventListener('click', function () {
      var j = jetzt(), w = it.woerter[i]; if (!w) return;
      if (!j) { api.feedback('Tipp zuerst Buchstaben aus der Wabe an.'); return; }
      if (j === w.w) { i++; wort = []; leuchten(api); snd('tap'); mal(); if (i >= it.woerter.length) { el.querySelector('.zu-pruef').disabled = true; api.correct({ say: lob('wabe') }); } return; }
      if (it.woerter.slice(0, i).some(function (x) { return x.w === j; })) { wort = []; mal(); api.feedback('Dieses Wort hast du schon. Lies den neuen Hinweis.'); return; }
      // Ein echtes Wort, aber nicht das gesuchte: kein Fehler, sondern ein Tropfen Honig extra
      if ((it.auch || []).concat(it.woerter.map(function (x) { return x.w; })).indexOf(j) >= 0) {
        wort = []; mal(); var h = el.querySelector('.zu-honig');
        if (extra.indexOf(j) < 0) extra.push(j); h.hidden = false; h.textContent = '🍯 Extra gefunden: ' + extra.join(', ');
        api.feedback('Das ist auch ein Wort! Ein Tropfen Honig extra. Gesucht ist aber ein anderes.'); return;
      }
      nein(api, el.querySelector('.zu-schrift'), 'Das passt noch nicht zum Hinweis.'); wort = []; mal();
    });
    mal();
    function zeig() { var w = it.woerter[i].w, j = jetzt(); while (w.indexOf(j) !== 0) { wort.pop(); j = jetzt(); } mal(); return j.length < w.length ? z.filter(function (b, k) { return !b.disabled && buch[k] === w.charAt(j.length); })[0] : el.querySelector('.zu-pruef'); }
    return { zwei: function () { return 'Es fängt mit ' + it.woerter[i].w.charAt(0) + ' an und hat ' + it.woerter[i].w.length + ' Buchstaben.'; }, drei: function () { leuchten(api, zeig()); } };
  });
})(window.L = window.L || {});
