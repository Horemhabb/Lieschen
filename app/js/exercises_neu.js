/* Lieschen – die acht Übungsformen des Wochenkreises.
 * wortleiter, weg, dialog, fehler, wortsuche, minibuch, raus, wortfamilie
 * Aufbau wie js/exercises_jahr.js: L.ex[typ] = { pick(level, placeId), render(api), help(api, stufe), label(item) }.
 * Daten: L.content[typ] (Liste, Formate in docs/WOCHENKREIS.md). Einträge mit `place` gelten nur für diesen Ort.
 * Grundregel: erst selbst lesen, die Stimme ist Hilfe (Ohr-Knöpfe, Wörter antippen, Karten lange drücken).
 * Ziehen geht immer auch mit Tippen. Kaputte Einträge werden still übersprungen (die Runde bleibt heil).
 */
(function (L) {
  'use strict';
  if (!L.ex || !L.ex.util || !L.syl) return;

  var TYPES = ['wortleiter', 'weg', 'dialog', 'fehler', 'wortsuche', 'minibuch', 'raus', 'wortfamilie'];
  L.content = L.content || {};
  // Inhalte werden vorher geladen und können die Listen schon angelegt haben – nie überschreiben
  TYPES.forEach(function (t) { if (!Array.isArray(L.content[t])) L.content[t] = []; });

  var U = L.ex.util;
  var C = function () { return L.content; };
  var esc = U.esc, icon = U.icon, shuffle = U.shuffle, rand = U.rand;
  function qa(sel, el) { return [].slice.call(el.querySelectorAll(sel)); }

  /* ---------- Aufgabenstellung und Lob ---------- */
  var TASKS = {
    wortleiter: { text: 'Schau auf das Bild. Welcher Buchstabe macht das neue Wort?', n: 3,
      say: 'Schau auf das Bild. Nur ein Buchstabe ändert sich. Welcher Buchstabe macht das neue Wort?',
      tip: 'Sprich das neue Wort langsam. Welchen Laut hörst du an der leeren Stelle?' },
    weg: { text: 'Lies den Weg. Tipp die Orte der Reihe nach an.', n: 3,
      tip: 'Lies Wort für Wort. Wohin geht es zuerst? Und wohin danach?' },
    dialog: { text: 'Wer sagt das? Gib jede Sprechblase der richtigen Figur.', n: 3,
      say: 'Wer sagt das? Lies die Sprechblase. Dann tipp die Figur an, die das sagt.',
      tip: 'Lies die Sprechblase. Überlege: Wer kann das sagen?' },
    fehler: { text: 'Ein Quatschwort steckt im Satz. Tipp es an.', n: 5,
      say: 'In dem Satz hat sich ein Quatschwort versteckt. Lies genau und tipp es an. Dann such das richtige Wort.',
      tip: 'Lies den Satz langsam. Bei welchem Wort stimmt etwas nicht?' },
    wortsuche: { text: 'Such die Wörter im Buchstabengitter.', n: 2,
      say: 'Such die Wörter im Gitter. Tipp den ersten und den letzten Buchstaben an. Oder wisch mit dem Finger über das Wort.',
      tip: 'Such zuerst den ersten Buchstaben vom Wort. Dann lies von dort weiter.' },
    minibuch: { text: 'Lies das kleine Buch. Am Ende wartet eine Frage.', n: 2,
      tip: 'Lies jede Seite in Ruhe. Du kannst immer zurückblättern.' },
    raus: { text: 'Welches Wort passt nicht zu den anderen?', n: 5,
      tip: 'Lies alle Wörter. Drei gehören zusammen. Was haben sie gemeinsam?' },
    wortfamilie: { text: 'Welche Wörter gehören zur Wortfamilie? Leg sie in den Korb.', n: 3,
      tip: 'Schau genau hin: In welchen Wörtern steckt der gleiche Wortstamm?' }
  };
  var PRAISE = {
    wortleiter: ['Die Leiter ist fertig.', 'Buchstabe für Buchstabe – gut gelesen.', 'Du bist oben angekommen.'],
    weg: ['Du hast den Weg gefunden.', 'Genau diesen Weg.', 'Gut gelesen und gut gewandert.'],
    dialog: ['Jetzt weiß man, wer was sagt.', 'So klingt das Gespräch richtig.', 'Gut gelesen.'],
    fehler: ['Jetzt stimmt der Satz wieder.', 'Gut aufgepasst.', 'Du hast genau gelesen.'],
    wortsuche: ['Alle Wörter gefunden.', 'Gut gesucht.', 'Deine Augen lesen genau.'],
    minibuch: ['Du hast das Buch gut gelesen.', 'Genau, so steht es im Buch.', 'Ein ganzes Buch gelesen!'],
    raus: ['Genau, das passt nicht dazu.', 'Gut überlegt.', 'Richtig gefunden.'],
    wortfamilie: ['Die Familie ist beisammen.', 'Gut hingeschaut.', 'Alle wohnen im selben Korb.']
  };
  C().tasks = C().tasks || {};
  C().praise = C().praise || {};
  TYPES.forEach(function (t) {
    var cur = C().tasks[t] || {};
    Object.keys(TASKS[t]).forEach(function (k) { if (cur[k] === undefined) cur[k] = TASKS[t][k]; });
    C().tasks[t] = cur;
    if (!C().praise[t] || !C().praise[t].length) C().praise[t] = PRAISE[t];
  });

  /* ---------- Gemeinsames ---------- */
  function fill(t) {
    t = String(t == null ? '' : t);
    if (L.ui && L.ui.fill) return L.ui.fill(t);
    var c = L.store && L.store.get && L.store.get().companion;
    var n = (c && c.name) || 'Lieschen';
    return t.replace(/\{name\}/g, function () { return n; });
  }
  function txt(s) { return L.syl.textHtml(fill(s)); }
  function plain(s) { return L.syl.clean(fill(s)); }
  function tipOf(typ, item) {
    if (item && typeof item.tip === 'string' && item.tip) return fill(item.tip);
    var t = C().tasks[typ]; return fill((t && t.tip) || TASKS[typ].tip);
  }
  function praise(typ) { var p = C().praise[typ]; return fill(rand(p && p.length ? p : PRAISE[typ])); }
  function sayOf(text) { return String(text).replace(/\bie\b/g, 'i e').replace(/\bei\b/g, 'e i'); }
  function tip(api, typ) { var t = tipOf(typ, api.item); api.feedback(t, { say: sayOf(t) }); }
  function ear(cls, label) { return '<button type="button" class="ear-mini' + (cls ? ' ' + cls : '') + '" aria-label="' + esc(label || 'Anhören') + '">' + icon('ohr') + '</button>'; }
  function clearGlow(root) { qa('.glow', root).forEach(function (g) { g.classList.remove('glow'); }); }
  function norm(s) { return L.syl.clean(String(s)).toLowerCase().replace(/[^a-zäöüß0-9 ]/g, '').replace(/\s+/g, ' ').trim(); }
  function say(t, o) { return L.speech.say(sayOf(plain(t)), o); }
  function tap() { try { L.speech.sound.tap(); } catch (e) {} }
  function em(e, cls) { return e ? '<span class="nx-e' + (cls ? ' ' + cls : '') + '" aria-hidden="true">' + esc(e) + '</span>' : ''; }
  function buddy() { try { return L.ui && L.ui.companionSvg ? (L.ui.companionSvg() || '') : ''; } catch (e) { return ''; } }
  function isStr(s) { return typeof s === 'string' && s.length > 0; }
  function isIdx(i, list) { return typeof i === 'number' && i % 1 === 0 && i >= 0 && i < list.length; }
  function cap(w) { w = String(w); return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase(); }
  function isUpper(w) { var c = String(w).charAt(0); return c !== c.toLowerCase(); }
  function lock(b) { b.disabled = true; b.setAttribute('aria-disabled', 'true'); }
  // Antippen, das auch dann ankommt, wenn der Browser nach einem Ziehen mit dem Finger den Klick verschluckt:
  // Finger melden sich schon beim Loslassen, Maus und Tastatur wie gewohnt über click.
  function onPress(el, fn) {
    var down = null, pressedAt = 0;
    el.addEventListener('pointerdown', function (e) { down = e.pointerType === 'touch' ? { id: e.pointerId, x: e.clientX, y: e.clientY } : null; });
    el.addEventListener('pointercancel', function () { down = null; });
    el.addEventListener('pointerup', function (e) {
      var d = down; down = null;
      if (!d || d.id !== e.pointerId || Math.abs(e.clientX - d.x) > 10 || Math.abs(e.clientY - d.y) > 10) return;
      pressedAt = Date.now(); fn(e);
    });
    el.addEventListener('click', function (e) { if (e.detail !== 0 && Date.now() - pressedAt < 600) return; fn(e); });
  }
  // Wörter in einem Bereich markieren, die zu Stichwörtern passen (gleiches Wort oder gleicher Wortanfang)
  function markWordsIn(el, keys) {
    var ks = keys.map(norm).filter(function (k) { return k.length > 1; });
    var any = false;
    qa('.w', el).forEach(function (w) {
      var t = norm(w.dataset.w || w.textContent);
      if (ks.some(function (k) { return k === t || (t.length > 3 && k.length > 3 && (k.indexOf(t) === 0 || t.indexOf(k) === 0)); })) { w.classList.add('hl'); any = true; }
    });
    return any;
  }
  var ARTICLES = ['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'mit', 'und'];
  function keyWords(label) { return String(label || '').split(/\s+/).filter(function (w) { return w && ARTICLES.indexOf(w.toLowerCase()) < 0; }); }

  // Fester Zufall aus einem Text (z. B. der id): dieselbe Aufgabe sieht beim Wiederholen gleich aus
  function hash(str) {
    var h = 2166136261; str = String(str);
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function seeded(str) {
    var a = hash(str) || 1;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function seededShuffle(list, rnd) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  // Alle Wörter, die irgendwo in den Inhalten vorkommen (klein geschrieben, 2–8 Buchstaben).
  // Damit entstehen in der Wortleiter und im Buchstabengitter keine zufälligen echten Wörter.
  var KNOWN = null, KNOWN_SIZE = -1;
  var SHORT = ('ab am an da du ei er es im in ja ob so um wo zu uhr ohr tor rot hut mut gut tag weg arm bad bus eis fee ich ihr mir dir wir sie der die das und ist hat war nur mit bei vor aus auf neu alt nie see tee zoo kuh reh uhu aal ast axt bär boot rad rat tal ton tür not nah nuss los lob ort öl ohne oma opa ei eier po popo pipi kacke kack kot sau doof dumm mist furz pups arsch tod tot sex nazi hure fick blöd depp idiot pisse piss kotze bumsen penis busen mord sarg blut hass ss sa')
    .split(' ');
  function knownWords() {
    var c = C(), size = 0;
    Object.keys(c).forEach(function (k) { if (Array.isArray(c[k])) size += c[k].length; });
    if (KNOWN && size === KNOWN_SIZE) return KNOWN;
    var set = {};
    SHORT.forEach(function (w) { set[w] = 1; });
    var re = /[A-Za-zÄÖÜäöüß|]+/g;
    function walk(v, depth) {
      if (typeof v === 'string') {
        var m = v.match(re); if (!m) return;
        for (var i = 0; i < m.length; i++) { var w = m[i].replace(/\|/g, '').toLowerCase(); if (w.length >= 2 && w.length <= 8) set[w] = 1; }
      } else if (v && typeof v === 'object' && depth < 6) {
        if (Array.isArray(v)) { for (var j = 0; j < v.length; j++) walk(v[j], depth + 1); }
        else Object.keys(v).forEach(function (k) { if (k !== 'id' && k !== 'place' && k !== 'sheet' && k !== 'color' && k !== 'obj') walk(v[k], depth + 1); });
      }
    }
    try { Object.keys(c).forEach(function (k) { if (Array.isArray(c[k])) walk(c[k], 0); }); } catch (e) {}
    KNOWN = set; KNOWN_SIZE = size;
    return set;
  }

  /* ---------- Prüfen und Vorbereiten der Einträge ---------- */
  var WORD_RE = /[A-Za-zÄÖÜäöüß]+/g;
  // Stelle, an der sich zwei gleich lange Wörter in genau einem Buchstaben unterscheiden (sonst -1)
  function ladderPos(a, b) {
    a = L.syl.clean(String(a)).toLowerCase(); b = L.syl.clean(String(b)).toLowerCase();
    if (!a.length || a.length !== b.length) return -1;
    var pos = -1;
    for (var i = 0; i < a.length; i++) if (a.charAt(i) !== b.charAt(i)) { if (pos >= 0) return -1; pos = i; }
    return pos;
  }
  // Nummer des Worts im Satz (0, 1, 2 …), erst genau, dann ohne Groß/klein
  function wordIndex(s, word) {
    var ws = String(s).match(WORD_RE) || [], i;
    for (i = 0; i < ws.length; i++) if (ws[i] === word) return i;
    for (i = 0; i < ws.length; i++) if (ws[i].toLowerCase() === String(word).toLowerCase()) return i;
    return -1;
  }
  var VALID = {
    wortleiter: function (x) {
      if (!x.start || !isStr(x.start.w) || !Array.isArray(x.steps) || !x.steps.length) return false;
      var prev = x.start.w;
      return x.steps.every(function (s) { var ok = s && isStr(s.w) && ladderPos(prev, s.w) >= 0; if (ok) prev = s.w; return ok; });
    },
    weg: function (x) {
      if (!isStr(x.text) || !Array.isArray(x.marks) || x.marks.length < 2 || !Array.isArray(x.order) || !x.order.length) return false;
      var ids = x.marks.map(function (m) { return m && m.id; });
      if (ids.some(function (id, i) { return !isStr(id) || ids.indexOf(id) !== i; })) return false;
      return x.order.every(function (id, i) { return ids.indexOf(id) >= 0 && (i === 0 || x.order[i - 1] !== id); });
    },
    dialog: function (x) {
      if (!Array.isArray(x.figs) || x.figs.length < 2 || !Array.isArray(x.lines) || !x.lines.length) return false;
      return x.figs.every(function (f) { return f && (isStr(f.t) || isStr(f.e)); }) &&
        x.lines.every(function (l) { return l && isStr(l.s) && isIdx(l.f, x.figs); });
    },
    fehler: function (x) {
      return isStr(x.s) && Array.isArray(x.swap) && isStr(x.swap[0]) && isStr(x.swap[1]) && x.swap[0] !== x.swap[1] && wordIndex(fill(x.s), fill(x.swap[0])) >= 0;
    },
    wortsuche: function (x) {
      return Array.isArray(x.words) && x.words.length > 0 && x.words.every(function (w, i) {
        return isStr(w) && /^[A-Za-zÄÖÜäöü]{2,8}$/.test(w) && x.words.indexOf(w) === i;
      });
    },
    minibuch: function (x) {
      return isStr(x.title) && Array.isArray(x.pages) && x.pages.length > 0 && x.pages.every(isStr) &&
        !!x.q && isStr(x.q.q) && Array.isArray(x.q.opts) && x.q.opts.length >= 2 && x.q.opts.every(isStr) && isIdx(x.q.ok, x.q.opts);
    },
    raus: function (x) { return Array.isArray(x.words) && x.words.length >= 3 && x.words.every(isStr) && isIdx(x.odd, x.words); },
    wortfamilie: function (x) {
      return isStr(x.stamm) && Array.isArray(x.words) && x.words.length >= 2 && x.words.every(isStr) &&
        Array.isArray(x.ok) && x.ok.length > 0 && x.ok.every(function (i, k) { return isIdx(i, x.words) && x.ok.indexOf(i) === k; });
    }
  };
  // Falsche Angebote für „fehler“: Wörter aus anderen Sätzen, die dem richtigen Wort ähnlich sehen
  var SPARE_NOUN = ['Haus', 'Baum', 'Ball', 'Tisch', 'Hand', 'Wind'], SPARE_LOW = ['blau', 'geht', 'klein', 'singt', 'leise', 'rund'];
  function autoNo(x) {
    var right = plain(x.swap[0]), wrong = plain(x.swap[1]);
    var inS = (plain(x.s).match(WORD_RE) || []).map(function (w) { return w.toLowerCase(); });
    var upper = isUpper(right), seen = {}, cand = [];
    function offer(w) {
      w = plain(w); var lw = w.toLowerCase();
      if (!/^[A-Za-zÄÖÜäöüß]+$/.test(w) || seen[lw] || lw === right.toLowerCase() || lw === wrong.toLowerCase() || inS.indexOf(lw) >= 0 || isUpper(w) !== upper) return;
      seen[lw] = 1;
      var sc = Math.random();
      if (lw.slice(-2) === right.toLowerCase().slice(-2)) sc += 3;
      if (lw.charAt(0) === right.toLowerCase().charAt(0)) sc += 2;
      if (Math.abs(lw.length - right.length) <= 1) sc += 1;
      cand.push({ w: w, sc: sc });
    }
    (C().fehler || []).forEach(function (y) { if (y && y !== x && Array.isArray(y.swap)) y.swap.forEach(function (w) { if (isStr(w)) offer(w); }); });
    (upper ? SPARE_NOUN : SPARE_LOW).forEach(offer);
    cand.sort(function (a, b) { return b.sc - a.sc; });
    var out = cand.slice(0, 2).map(function (c) { return c.w; });
    return out.length ? out : [upper ? 'Wolke' : 'weit'];
  }
  // Optionale Felder bekommen feste Grundwerte, damit Aufgaben aus der Wiederholungskiste dieselbe Form haben
  var PREP = {
    fehler: function (it, x) {
      var right = plain(x.swap[0]).toLowerCase(), wrong = plain(x.swap[1]).toLowerCase();
      var no = (Array.isArray(x.no) ? x.no : []).filter(function (w) { return isStr(w) && [right, wrong].indexOf(plain(w).toLowerCase()) < 0; });
      it.no = no.length ? no.slice() : autoNo(x);
    },
    wortsuche: function (it, x) {
      it.words = x.words.map(function (w) { return String(w).toUpperCase(); });
      var e = Array.isArray(x.e) ? x.e : [];
      it.e = it.words.map(function (_, i) { return isStr(e[i]) ? e[i] : ''; });
      var longest = it.words.reduce(function (m, w) { return Math.max(m, w.length); }, 0);
      var size = typeof x.size === 'number' ? Math.round(x.size) : (longest <= 5 && it.words.length <= 3 ? 5 : 6);
      it.size = Math.min(8, Math.max(size, longest, it.words.length + 1, 4));
    },
    minibuch: function (it, x) { it.e = isStr(x.e) ? x.e : ''; },
    raus: function (it, x) { it.why = isStr(x.why) ? x.why : ''; },
    wortfamilie: function (it, x) { it.e = isStr(x.e) ? x.e : ''; }
  };
  function placeN(placeId, typ) {
    var p = C().place ? C().place(placeId) : null;
    return p && p.mix && +p.mix[typ] > 0 ? +p.mix[typ] : 0;
  }
  function makePick(typ) {
    function fresh(x) {
      var it = {};
      Object.keys(x).forEach(function (k) { it[k] = x[k]; });
      if (PREP[typ]) PREP[typ](it, x);
      if (typeof it.tip !== 'string') it.tip = '';
      if (typeof it.place !== 'string') it.place = '';
      if (typeof it.lvl !== 'number') it.lvl = 1;
      it.key = typ + ':' + x.id;
      return it;
    }
    function good(x) { try { return !!x && typeof x === 'object' && x.id !== undefined && VALID[typ](x); } catch (e) { return false; } }
    return function (level, placeId) {
      var t = C().tasks[typ];
      var n = Math.max((t && t.n) || TASKS[typ].n, placeN(placeId, typ));
      var pool = (C()[typ] || []).filter(function (x) { return good(x) && (!x.place || x.place === placeId); });
      if (!pool.length) return [];
      var items = U.byLevel(pool, level, n, placeId).slice(0, n).map(fresh);
      // Kisten-Einträge immer frisch aus den Inhalten holen (Korrekturen kommen an, Unbekanntes fällt weg)
      return U.withBox(placeId, items, n, function (it) { return it.key; }, typ, function (key) {
        var id = String(key).slice(typ.length + 1);
        var x = pool.filter(function (y) { return String(y.id) === id; })[0];
        return x ? fresh(x) : null;
      });
    };
  }

  /* ---------- Auswahl: eine richtige Antwort unter mehreren ---------- */
  function wireChoice(api, typ, btns, isOk, onRight, why) {
    var miss = 0;
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.disabled || b.classList.contains('nope')) return;
        if (isOk(b)) {
          clearGlow(api.stage);
          b.classList.add('right');
          btns.forEach(function (x) { if (x !== b) x.classList.add('fade'); });
          onRight(b);
        } else {
          miss++;
          U.disable(b); U.shake(b);
          var left = btns.filter(function (x) { return !x.disabled; });
          api.wrong({ el: b, binary: btns.length === 2, why: why || tipOf(typ, api.item) });
          if (left.length === 1) left[0].classList.add('glow');
          else if (miss >= 3) { var r = btns.filter(isOk)[0]; if (r) r.classList.add('glow'); }
        }
      });
    });
  }
  function dropOneWrong(btns, isOk) {
    var wrong = btns.filter(function (b) { return !b.disabled && !isOk(b); });
    if (wrong.length > 1) { U.disable(wrong[0]); return true; }
    return false;
  }
  function showRight(api, btns, isOk) {
    btns.forEach(function (b) { if (!isOk(b) && !b.disabled) U.disable(b); });
    clearGlow(api.stage);
    var r = btns.filter(isOk)[0]; if (r) r.classList.add('glow');
    api.reveal();
  }

  /* ======================================================================
     Wortleiter – ein Buchstabe ändert sich
     ====================================================================== */
  var VOK = 'aeiouäöü';
  // Buchstaben, die ähnlich klingen oder ähnlich aussehen
  var SIM = { a: 'eoä', e: 'iäa', i: 'eüj', o: 'uaö', u: 'oün', 'ä': 'eaö', 'ö': 'oüe', 'ü': 'uiö',
    b: 'dp', d: 'bt', p: 'bd', t: 'dk', k: 'gt', g: 'kd', m: 'nw', n: 'mr', f: 'vw', v: 'fw', w: 'vm', s: 'zc', z: 'st',
    l: 'rt', r: 'ln', h: 'nk', j: 'gl', c: 'kz', q: 'pg', x: 'ks', y: 'ji', 'ß': 'sz' };
  function letterChoices(prev, target, p, level, n) {
    var ch = target.charAt(p), low = ch.toLowerCase(), upper = ch !== low;
    var near = (SIM[low] || '').split('');
    var far = (VOK.indexOf(low) >= 0 ? 'aeiou' : 'bdfghklmnprstwz').split('').filter(function (c) { return near.indexOf(c) < 0; });
    var cand = level <= 1 ? shuffle(far).concat(shuffle(near)) : shuffle(near).concat(shuffle(far));
    var dict = knownWords(), old = prev.charAt(p).toLowerCase(), out = [];
    function collect(strict) {
      cand.forEach(function (c) {
        if (out.length >= n || c === low || c === old || out.indexOf(c) >= 0) return;
        if (strict && dict[(target.slice(0, p) + c + target.slice(p + 1)).toLowerCase()]) return;
        out.push(c);
      });
    }
    collect(true); if (out.length < n) collect(false);
    return out.map(function (c) { return upper ? c.toUpperCase() : c; });
  }
  // Ein Wort als Reihe von Holzklötzchen, nach Silben gruppiert; gapAt = Stelle der Lücke (oder -1)
  function blocks(word, gapAt) {
    var i = 0;
    return L.syl.split(word).map(function (part) {
      return '<span class="s">' + part.split('').map(function (ch) {
        var h = i === gapAt ? '<span class="nx-klotz nx-luecke"></span>' : '<span class="nx-klotz">' + esc(ch) + '</span>';
        i++; return h;
      }).join('') + '</span>';
    }).join('');
  }
  function blockWord(word) {
    return '<span class="w nx-wort" data-w="' + esc(word) + '" data-syl="' + esc(L.syl.split(word).join('|')) + '">' + blocks(word, -1) + '</span>';
  }
  var wortleiter = {
    pick: makePick('wortleiter'),
    label: function (it) { return [it.start].concat(it.steps).map(function (x) { return plain(x.w); }).join(' – '); },
    render: function (api) {
      var it = api.item;
      var words = [it.start].concat(it.steps).map(function (x) { return { w: plain(x.w), e: isStr(x.e) ? x.e : '' }; });
      var k = 1, miss = 0, guide = false, busy = false, moved = false;
      api.stage.innerHTML =
        '<div class="jx nx nx-leiter">' +
          '<div class="nx-leiter-holz"><ol class="nx-sprossen" aria-label="Wortleiter"></ol></div>' +
          '<div class="nx-karten-row">' + ear('nx-leiter-ear', 'Neues Wort anhören') + '<div class="nx-karten" role="group" aria-label="Buchstaben zur Wahl"></div></div>' +
          '<p class="jx-hint">Tipp den passenden Buchstaben an. Oder zieh ihn in die Lücke.</p>' +
        '</div>';
      var list = api.stage.querySelector('.nx-sprossen'), karten = api.stage.querySelector('.nx-karten');
      function target() { return words[Math.min(k, words.length - 1)].w; }
      function pos() { return ladderPos(words[k - 1].w, words[k].w); }
      function draw() {
        list.innerHTML = words.map(function (x, i) {
          var state = i < k ? 'done' : i === k ? 'now' : 'later', inner, pic;
          if (i < k) inner = blockWord(x.w);
          else if (i === k) inner = '<span class="nx-wort nx-wort-offen">' + blocks(x.w, pos()) + '</span>';
          else inner = '<span class="nx-wort nx-wort-leer" aria-hidden="true">' + x.w.split('').map(function () { return '<span class="nx-klotz nx-leer"></span>'; }).join('') + '</span>';
          pic = x.e ? em(x.e, 'nx-sprosse-e') : '<span class="nx-e nx-sprosse-e nx-ohne" aria-hidden="true"></span>';
          return '<li class="nx-sprosse ' + state + (i === k - 1 && moved ? ' neu' : '') + '" data-i="' + i + '">' +
            (i === k - 1 ? '<span class="nx-steher" aria-hidden="true">' + (buddy() || em('🐞')) + '</span>' : '') + pic + inner + '</li>';
        }).join('');
      }
      api.stage.querySelector('.nx-leiter-ear').addEventListener('click', function () { L.speech.say(target(), { slower: true }); });
      function glowRight() {
        clearGlow(api.stage);
        var ch = words[k].w.charAt(pos());
        var b = qa('.nx-karte', karten).filter(function (x) { return x.dataset.ch === ch; })[0];
        if (b) b.classList.add('glow');
      }
      function drawCards() {
        var w = words[k].w, p = pos(), ch = w.charAt(p);
        var opts = shuffle([ch].concat(letterChoices(words[k - 1].w, w, p, api.level, 2)));
        karten.innerHTML = opts.map(function (c) {
          return '<button type="button" class="nx-klotz nx-karte drag" data-ch="' + esc(c) + '" aria-label="Buchstabe ' + esc(c) + '">' + esc(c) + '</button>';
        }).join('');
        qa('.nx-karte', karten).forEach(function (b) {
          U.draggable(b, { targets: function () { var g = list.querySelector('.nx-luecke'); return g ? [g] : []; },
            onDrop: function () { choose(b); }, onTap: function () { choose(b); } });
        });
        if (guide || miss >= 3) glowRight();
      }
      function choose(b) {
        if (busy || b.disabled) { U.back(b); return; }
        b.style.transform = '';
        var w = words[k].w, ch = w.charAt(pos());
        if (b.dataset.ch === ch) {
          clearGlow(api.stage);
          var gap = list.querySelector('.nx-luecke');
          if (gap) { gap.textContent = ch; gap.classList.remove('nx-luecke'); gap.classList.add('nx-gesetzt'); }
          qa('.nx-karte', karten).forEach(function (x) { lock(x); x.classList.add(x === b ? 'fort' : 'fade'); });
          tap();
          busy = true; moved = true;
          var last = k >= words.length - 1;
          if (!last) L.speech.say(w);
          setTimeout(function () {
            if (!api.stage.contains(list)) return;
            busy = false; k++;
            if (last) {
              draw(); karten.innerHTML = '';
              api.stage.querySelector('.nx-leiter').classList.add('fertig');
              var all = words.map(function (x) { return x.w; });
              api.correct({ el: list, say: praise('wortleiter') + ' ' + all.join(', ') + '.', show: all.join(' – ') });
            } else { draw(); drawCards(); }
          }, last ? 450 : 750);
        } else {
          miss++;
          U.back(b); U.shake(b); U.disable(b);
          api.wrong({ el: b });
          var left = qa('.nx-karte', karten).filter(function (x) { return !x.disabled; });
          if (left.length === 1 || miss >= 3) glowRight();
        }
      }
      api.stage._nx = {
        narrow: function () {
          var ch = words[k].w.charAt(pos());
          var wrong = qa('.nx-karte', karten).filter(function (x) { return !x.disabled && x.dataset.ch !== ch; });
          if (wrong.length > 1) U.disable(wrong[0]);
          return target();
        },
        guide: function () { guide = true; glowRight(); }
      };
      draw(); drawCards();
    },
    help: function (api, stage) {
      var nx = api.stage._nx; if (!nx) return;
      if (stage === 1) tip(api, 'wortleiter');
      else if (stage === 2) {
        var w = nx.narrow();
        api.stage.classList.add('syl-on');
        api.feedback('Hör gut zu. Eine Karte lege ich weg.', { silent: true });
        L.speech.sayParts(L.syl.split(w), 550);
      } else { nx.guide(); api.feedback('Schau, der leuchtende Buchstabe passt in die Lücke.'); }
    }
  };

  /* ======================================================================
     Weg – Orte in der richtigen Reihenfolge
     ====================================================================== */
  var SPOTS = {
    2: [[28, 26], [72, 56]],
    3: [[22, 26], [76, 24], [52, 62]],
    4: [[22, 24], [74, 20], [34, 64], [80, 60]],
    5: [[18, 23], [50, 18], [82, 25], [34, 64], [74, 62]],
    6: [[18, 23], [50, 17], [82, 24], [26, 64], [56, 60], [85, 66]]
  };
  var WEG_START = [9, 88];
  function spotsFor(n, rnd) {
    var base = SPOTS[n], out = [];
    if (!base) {
      var cols = n > 8 ? 4 : 3, rows = Math.ceil(n / cols);
      base = [];
      for (var i = 0; i < n; i++) base.push([18 + (i % cols) * (64 / (cols - 1)), 18 + Math.floor(i / cols) * (rows > 1 ? 50 / (rows - 1) : 0)]);
    }
    seededShuffle(base, rnd).forEach(function (s) { out.push([s[0] + (rnd() - 0.5) * 4, s[1] + (rnd() - 0.5) * 4]); });
    return out;
  }
  // Fußspur von a nach b (Karte 400 × 300): kleine Tritte entlang einem sanften Bogen
  function trail(a, b, side, fromStart) {
    var ax = a[0] * 4, ay = a[1] * 3, bx = b[0] * 4, by = b[1] * 3;
    var dx = bx - ax, dy = by - ay, len = Math.sqrt(dx * dx + dy * dy);
    if (len < 30) return '';
    var nx = -dy / len, ny = dx / len;
    var cx = (ax + bx) / 2 + nx * len * 0.14 * side, cy = (ay + by) / 2 + ny * len * 0.14 * side;
    var t0 = (fromStart ? 20 : 40) / len, t1 = 1 - 44 / len;
    if (t1 <= t0) { t0 = 0.3; t1 = 0.7; }
    var steps = Math.max(2, Math.round(len * (t1 - t0) / 15)), out = '';
    for (var i = 0; i <= steps; i++) {
      var t = t0 + (t1 - t0) * i / steps, u = 1 - t;
      var x = u * u * ax + 2 * u * t * cx + t * t * bx, y = u * u * ay + 2 * u * t * cy + t * t * by;
      var tx = 2 * u * (cx - ax) + 2 * t * (bx - cx), ty = 2 * u * (cy - ay) + 2 * t * (by - cy);
      var ang = Math.atan2(ty, tx), off = i % 2 ? 3.4 : -3.4;
      x += -Math.sin(ang) * off; y += Math.cos(ang) * off;
      out += '<g class="nx-tritt" style="animation-delay:' + (i * 80) + 'ms" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + (ang * 180 / Math.PI).toFixed(0) + ')">' +
        '<ellipse cx="1.4" cy="0" rx="3.7" ry="2.4"/><circle cx="-3.9" cy="0" r="1.6"/></g>';
    }
    return out;
  }
  // Zarte Landschaft hinter den Orten: ein heller Feldweg, Grasbüschel, ein paar Tännchen
  function landDeco(rnd) {
    var out = '<path d="M30 270C92 240 66 192 150 172S292 190 320 122S374 62 394 30" fill="none" stroke="#f6edd6" stroke-width="15" stroke-linecap="round" opacity=".6"/>', i, x, y;
    for (i = 0; i < 10; i++) {
      x = (16 + rnd() * 368).toFixed(0); y = (120 + rnd() * 165).toFixed(0);
      out += '<path d="M' + x + ' ' + y + 'l-3-8M' + x + ' ' + y + 'l1-11M' + x + ' ' + y + 'l5-8" fill="none" stroke="#74884f" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>';
    }
    for (i = 0; i < 4; i++) {
      x = (20 + rnd() * 360).toFixed(0); y = (26 + rnd() * 70).toFixed(0);
      out += '<g transform="translate(' + x + ' ' + y + ')" opacity=".42"><path d="M0 26v7" stroke="#6b5136" stroke-width="2.4" stroke-linecap="round"/><path d="M0 0l-7 14h14zM0 8l-9 18h18z" fill="#5f7a52"/></g>';
    }
    return out;
  }
  var weg = {
    pick: makePick('weg'),
    label: function (it) {
      return it.order.map(function (id) { var m = it.marks.filter(function (x) { return x.id === id; })[0]; return plain((m && (m.label || m.id)) || id); }).join(', ');
    },
    render: function (api) {
      var it = api.item, rnd = seeded('weg:' + it.id);
      var spots = spotsFor(it.marks.length, rnd), where = {};
      it.marks.forEach(function (m, i) { where[m.id] = spots[i]; });
      api.stage.innerHTML =
        '<div class="jx nx nx-weg">' +
          '<div class="nx-weg-row"><p class="nx-weg-text">' + txt(it.text) + '</p>' + ear('', 'Weg anhören') + '</div>' +
          '<div class="nx-karte-land" role="group" aria-label="Wegkarte">' +
            '<span class="nx-huegel h1" aria-hidden="true"></span><span class="nx-huegel h2" aria-hidden="true"></span>' +
            '<svg class="nx-land-zier" viewBox="0 0 400 300" aria-hidden="true" focusable="false">' + landDeco(rnd) + '</svg>' +
            '<svg class="nx-spur" viewBox="0 0 400 300" aria-hidden="true" focusable="false"></svg>' +
            '<span class="nx-start" style="left:' + WEG_START[0] + '%;top:' + WEG_START[1] + '%" aria-hidden="true"></span>' +
            it.marks.map(function (m) {
              var s = where[m.id], lab = plain(m.label || m.id);
              return '<span class="nx-ort-platz" style="left:' + s[0].toFixed(1) + '%;top:' + s[1].toFixed(1) + '%"><button type="button" class="nx-ort" data-id="' + esc(m.id) + '" aria-label="' + esc(lab) + '">' +
                em(m.e || '📍', 'nx-ort-e') + '<span class="nx-ort-t">' + esc(lab) + '</span><span class="nx-nrn" aria-hidden="true"></span></button></span>';
            }).join('') +
            '<span class="nx-wanderer" style="left:' + WEG_START[0] + '%;top:' + WEG_START[1] + '%" aria-hidden="true">' + (buddy() || em('🐞')) + '</span>' +
          '</div>' +
        '</div>';
      var textEl = api.stage.querySelector('.nx-weg-text'), svg = api.stage.querySelector('.nx-spur');
      var wand = api.stage.querySelector('.nx-wanderer'), orte = qa('.nx-ort', api.stage);
      var step = 0, miss = 0, guide = false, cur = WEG_START, done = false;
      api.stage.querySelector('.ear-mini').addEventListener('click', function () { api.ear(textEl, plain(it.text)); });
      function elOf(id) { return orte.filter(function (o) { return o.dataset.id === id; })[0]; }
      function glowNext() { clearGlow(api.stage); var n = elOf(it.order[step]); if (n) n.classList.add('glow'); }
      orte.forEach(function (o) {
        o.addEventListener('click', function () {
          if (done || o.disabled) return;
          var id = o.dataset.id;
          if (id === it.order[step]) {
            clearGlow(api.stage);
            var to = where[id];
            svg.insertAdjacentHTML('beforeend', trail(cur, to, step % 2 ? -1 : 1, step === 0));
            wand.style.left = (to[0] - 11) + '%'; wand.style.top = (to[1] + 5) + '%';
            cur = to; step++;
            o.classList.add('besucht');
            var nr = document.createElement('span'); nr.className = 'nx-nr'; nr.textContent = step;
            o.querySelector('.nx-nrn').appendChild(nr);
            o.setAttribute('aria-label', plain((it.marks.filter(function (m) { return m.id === id; })[0] || {}).label || id) + ', besucht');
            tap();
            if (step >= it.order.length) {
              done = true;
              setTimeout(function () { if (api.stage.contains(svg)) api.correct({ el: o, say: praise('weg') }); }, 650);
            } else if (guide || miss >= 3) glowNext();
          } else {
            miss++;
            U.shake(o);
            api.wrong({ el: o });
            if (miss >= 3) glowNext();
          }
        });
      });
      api.stage._nx = {
        mark: function () {
          var m = it.marks.filter(function (x) { return x.id === it.order[step]; })[0];
          qa('.w.hl', textEl).forEach(function (w) { w.classList.remove('hl'); });
          return m ? markWordsIn(textEl, keyWords(plain(m.label || m.id))) : false;
        },
        guide: function () { guide = true; glowNext(); }
      };
    },
    help: function (api, stage) {
      var nx = api.stage._nx; if (!nx) return;
      if (stage === 1) tip(api, 'weg');
      else if (stage === 2) {
        var ok = nx.mark();
        api.stage.classList.add('syl-on');
        api.feedback(ok ? 'Im Text ist der nächste Ort markiert. Such ihn auf der Karte.' : 'Lies den Weg Silbe für Silbe. Wohin geht es jetzt?');
      } else { nx.guide(); api.feedback('Schau, der leuchtende Ort kommt als Nächstes.'); }
    }
  };

  /* ======================================================================
     Dialog – wer sagt was?
     ====================================================================== */
  var dialog = {
    pick: makePick('dialog'),
    label: function (it) { return it.figs.map(function (f) { return plain(f.t || ''); }).join(' und '); },
    render: function (api) {
      var it = api.item, figs = it.figs.slice(0, 3);
      api.stage.innerHTML =
        '<div class="jx nx nx-dialog">' +
          '<div class="nx-figs n' + figs.length + '">' + figs.map(function (f, i) {
            return '<button type="button" class="nx-fig f' + i + '" data-f="' + i + '" aria-label="' + esc(plain(f.t || 'Figur ' + (i + 1))) + '">' +
              '<span class="nx-fig-rund">' + em(f.e || '🙂', 'nx-fig-e') + '</span><span class="nx-fig-t">' + txt(f.t || '') + '</span></button>';
          }).join('') + '</div>' +
          '<ol class="nx-blasen" aria-label="Sprechblasen">' + it.lines.map(function (l, k) {
            return '<li class="nx-blase-row" data-k="' + k + '"><button type="button" class="nx-blase drag" data-k="' + k + '">' + txt(l.s) + '</button>' +
              ear('nx-blase-ear', 'Sprechblase anhören') + '</li>';
          }).join('') + '</ol>' +
          '<p class="jx-hint">Wer sagt das? Tipp die Figur an. Oder zieh die Sprechblase zu ihr.</p>' +
        '</div>';
      var figEls = qa('.nx-fig', api.stage), rows = qa('.nx-blase-row', api.stage);
      var picked = null, miss = 0, guide = false, left = rows.length;
      function open() { return qa('.nx-blase.drag', api.stage).filter(function (b) { return !b.disabled; }); }
      function pick(b) {
        picked = b || null;
        qa('.nx-blase', api.stage).forEach(function (x) { x.classList.toggle('picked', x === picked); });
        if (guide || miss >= 3) glowPair();
      }
      function glowPair() {
        clearGlow(api.stage);
        if (!picked) return;
        picked.classList.add('glow');
        var f = figEls[it.lines[+picked.dataset.k].f]; if (f) f.classList.add('glow');
      }
      function give(b, figEl) {
        if (!b || b.disabled) return;
        b.style.transform = '';
        var k = +b.dataset.k, f = +figEl.dataset.f, row = rows[k];
        if (it.lines[k].f === f) {
          clearGlow(api.stage);
          var fest = document.createElement('div');
          fest.className = 'nx-blase fest'; fest.innerHTML = txt(it.lines[k].s);
          row.replaceChild(fest, b);
          row.classList.add('fest', 'von' + f);
          row.insertAdjacentHTML('afterbegin', '<span class="nx-wer" aria-hidden="true">' + em(figs[f].e || '🙂') + '</span>');
          var who = document.createElement('span'); who.className = 'sr-only'; who.textContent = plain(figs[f].t || '') + ' sagt: ';
          fest.insertBefore(who, fest.firstChild);
          tap();
          left--;
          if (!left) { picked = null; api.stage.querySelector('.nx').classList.add('fertig'); api.correct({ el: figEl, say: praise('dialog') }); }
          else pick(open()[0]);
        } else {
          miss++;
          U.back(b); U.shake(figEl);
          api.wrong({ el: figEl, binary: figs.length === 2, why: 'Lies die Sprechblase noch einmal. Wer kann das sagen?' });
          if (miss >= 3) glowPair();
        }
      }
      qa('.nx-blase', api.stage).forEach(function (b) {
        U.draggable(b, { targets: function () { return figEls; }, onDrop: function (f) { pick(b); give(b, f); },
          onTap: function () { if (!b.disabled) { pick(b); tap(); } }, onLong: function () { say(it.lines[+b.dataset.k].s); } });
      });
      rows.forEach(function (row, k) {
        row.querySelector('.nx-blase-ear').addEventListener('click', function () { say(it.lines[k].s, { slower: true }); });
      });
      figEls.forEach(function (f) {
        onPress(f, function () {
          if (f.disabled) return;
          if (!picked) pick(open()[0]);
          if (picked) give(picked, f);
        });
      });
      api.stage._nx = {
        line: function () { if (!picked) pick(open()[0]); return picked ? it.lines[+picked.dataset.k].s : ''; },
        guide: function () { guide = true; if (!picked) pick(open()[0]); glowPair(); }
      };
      pick(open()[0]);
    },
    help: function (api, stage) {
      var nx = api.stage._nx; if (!nx) return;
      if (stage === 1) tip(api, 'dialog');
      else if (stage === 2) {
        api.stage.classList.add('syl-on');
        api.feedback('Hör gut zu. Wer kann das sagen?', { silent: true });
        say(nx.line(), { slower: true });
      } else { nx.guide(); api.feedback('Schau, die leuchtende Sprechblase gehört zur leuchtenden Figur.'); }
    }
  };

  /* ======================================================================
     Fehler – das Quatschwort finden und das richtige Wort wählen
     ====================================================================== */
  var fehler = {
    pick: makePick('fehler'),
    label: function (it) { return plain(it.s); },
    render: function (api) {
      var it = api.item;
      var s = plain(it.s), right = plain(it.swap[0]), wrong = plain(it.swap[1]);
      var hit = wordIndex(s, right), n = 0, last = 0, m, html = '', shown = '';
      WORD_RE.lastIndex = 0;
      while ((m = WORD_RE.exec(s))) {
        var w = n === hit ? wrong : m[0];
        html += esc(s.slice(last, m.index)) + '<button type="button" class="nx-fw" data-i="' + n + '">' + L.syl.wordHtml(w) + '</button>';
        shown += s.slice(last, m.index) + w;
        last = m.index + m[0].length; n++;
      }
      html += esc(s.slice(last)); shown += s.slice(last);
      var no = (it.no || []).map(plain).filter(function (x, i, a) { return x && x !== right && a.indexOf(x) === i; });
      no = shuffle(no).slice(0, api.level <= 1 ? 1 : 2);
      var opts = shuffle([right].concat(no));
      api.stage.innerHTML =
        '<div class="jx nx nx-fehler">' +
          '<div class="nx-satz-row"><p class="nx-satz">' + html + '</p>' + ear('nx-satz-ear', 'Satz anhören') + '</div>' +
          '<p class="jx-hint nx-fehler-hint" role="status">Welches Wort ist Quatsch?</p>' +
          '<div class="nx-fopts" hidden>' + opts.map(function (o) {
            return '<div class="card-slot"><button type="button" class="card word-card nx-fopt" data-w="' + esc(o) + '">' + L.syl.wordHtml(o) + '</button>' +
              ear('', o + ' anhören') + '</div>';
          }).join('') + '</div>' +
        '</div>';
      var satz = api.stage.querySelector('.nx-satz'), hint = api.stage.querySelector('.nx-fehler-hint');
      var optBox = api.stage.querySelector('.nx-fopts');
      var wordBtns = qa('.nx-fw', api.stage), optBtns = qa('.nx-fopt', api.stage);
      var phase = 1, miss = 0, h1 = 0, h2 = 0;
      function isHit(b) { return +b.dataset.i === hit; }
      function isRight(b) { return b.dataset.w === right; }
      api.stage.querySelector('.nx-satz-ear').addEventListener('click', function () { api.ear(satz, shown); });
      qa('.nx-fopts .ear-mini', api.stage).forEach(function (e, i) { e.addEventListener('click', function () { say(opts[i]); }); });
      wordBtns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (phase !== 1 || b.disabled) return;
          if (isHit(b)) {
            clearGlow(api.stage);
            phase = 2;
            b.classList.add('quatsch');
            wordBtns.forEach(lock);
            hint.textContent = 'Gefunden! Welches Wort gehört wirklich in den Satz?';
            optBox.hidden = false;
            tap();
            if (L.store.get().settings.autoRead) L.speech.say('Welches Wort gehört wirklich in den Satz?');
          } else {
            miss++;
            lock(b); b.classList.add('passt'); U.shake(b);
            api.wrong({ el: b });
            var left = wordBtns.filter(function (x) { return !x.disabled; });
            if (left.length === 1 || miss >= 3) { clearGlow(api.stage); wordBtns[hit].classList.add('glow'); }
          }
        });
      });
      wireChoice(api, 'fehler', optBtns, isRight, function (b) {
        var q = wordBtns[hit];
        q.classList.remove('quatsch'); q.classList.add('heil');
        q.innerHTML = L.syl.wordHtml(right);
        hint.textContent = '';
        api.correct({ el: b, say: praise('fehler') + ' ' + s, show: s });
      }, 'Lies den Satz mit dem Wort. Passt es wirklich?');
      api.stage._nx = {
        help: function () {
          if (phase === 1) {
            h1++;
            if (h1 === 1) tip(api, 'fehler');
            else if (h1 === 2) {
              var others = shuffle(wordBtns.filter(function (b) { return !b.disabled && !isHit(b); }));
              var keep = others.length > 3 ? 2 : 1;
              others.slice(keep).forEach(function (b) { lock(b); b.classList.add('passt'); });
              api.stage.classList.add('syl-on');
              api.feedback('Die Wörter mit dem grünen Strich stimmen. Das Quatschwort ist bei den anderen.');
            } else {
              clearGlow(api.stage); wordBtns[hit].classList.add('glow'); api.reveal();
              api.feedback('Schau, das leuchtende Wort passt nicht in den Satz.');
            }
          } else {
            h2++;
            if (h2 === 1) api.feedback('Lies den Satz mit jedem Wort. Welches Wort ergibt Sinn?');
            else if (h2 === 2 && dropOneWrong(optBtns, isRight)) { api.stage.classList.add('syl-on'); api.feedback('Ein Wort passt sicher nicht. Lies die anderen genau.'); }
            else { showRight(api, optBtns, isRight); api.feedback('Schau, das leuchtende Wort gehört in den Satz.'); }
          }
        }
      };
    },
    help: function (api) { if (api.stage._nx) api.stage._nx.help(); }
  };

  /* ======================================================================
     Wortsuche – Wörter im Buchstabengitter
     ====================================================================== */
  var FILL = 'EEENNNIISSRRAATTDDHHUULLGGMMOOBBWWFFKKZPVCJ', SAFE = 'BCDFGHJKLMNPRSTVWZ', AFTER = 'BDFGHKLMPVWZ', BEFORE = 'JVZXQY';
  var SUCH_HUES = ['#c9a04a', '#8fa6c4', '#a9b98a', '#c98a7a', '#b195b8'];
  // Baut das Gitter: fest aus dem Schlüssel (gleiche Aufgabe = gleiches Gitter). vertical: Wörter dürfen auch senkrecht stehen.
  function buildGrid(words, size, vertical, key) {
    var rnd = seeded('suche:' + key + ':' + size + (vertical ? ':v' : ':h'));
    var grid, own, placed, order = words.map(function (w, i) { return i; }).sort(function (a, b) { return words[b].length - words[a].length || a - b; });
    function cellFree(r, c) { return r >= 0 && c >= 0 && r < size && c < size && grid[r][c] === ''; }
    function fits(w, r, c, v) {
      for (var i = 0; i < w.length; i++) if (!cellFree(v ? r + i : r, v ? c : c + i)) return false;
      // kein anderes Wort direkt davor oder dahinter (sonst lesen sich zwei Wörter wie eines)
      var br = v ? r - 1 : r, bc = v ? c : c - 1, ar = v ? r + w.length : r, ac = v ? c : c + w.length;
      if (br >= 0 && bc >= 0 && own[br][bc] >= 0) return false;
      if (ar < size && ac < size && own[ar][ac] >= 0) return false;
      return true;
    }
    function put(wi, r, c, v) {
      var w = words[wi];
      for (var i = 0; i < w.length; i++) { var rr = v ? r + i : r, cc = v ? c : c + i; grid[rr][cc] = w.charAt(i); own[rr][cc] = wi; }
      placed[wi] = { r: r, c: c, v: v, len: w.length };
    }
    function attempt() {
      grid = []; own = []; placed = [];
      for (var r = 0; r < size; r++) { grid.push([]); own.push([]); for (var c = 0; c < size; c++) { grid[r].push(''); own[r].push(-1); } }
      var anyV = false;
      for (var k = 0; k < order.length; k++) {
        var wi = order[k], w = words[wi], ok = false;
        for (var t = 0; t < 60 && !ok; t++) {
          var v = vertical && (k === 1 && !anyV ? true : rnd() < 0.45);
          var rr = Math.floor(rnd() * (v ? size - w.length + 1 : size)), cc = Math.floor(rnd() * (v ? size : size - w.length + 1));
          if (fits(w, rr, cc, v)) { put(wi, rr, cc, v); ok = true; if (v) anyV = true; }
        }
        if (!ok) return false;
      }
      return true;
    }
    var done = false;
    for (var a = 0; a < 40 && !done; a++) done = attempt();
    if (!done) {   // Notlösung: ein Wort je Zeile, linksbündig versetzt
      grid = []; own = []; placed = [];
      for (var r2 = 0; r2 < size; r2++) { grid.push([]); own.push([]); for (var c2 = 0; c2 < size; c2++) { grid[r2].push(''); own[r2].push(-1); } }
      var rowsFree = seededShuffle(grid.map(function (_, i) { return i; }), rnd);
      words.forEach(function (w, wi) { if (wi < rowsFree.length && w.length <= size) put(wi, rowsFree[wi], Math.floor(rnd() * (size - w.length + 1)), false); });
    }
    // Füllbuchstaben direkt vor und hinter einem Suchwort dürfen es nicht verlängern (ROSE + N, R + EIS):
    // dahinter keine häufigen Endungen (E, N, R, S, T), davor nur Buchstaben, mit denen kaum ein Wort anfängt.
    var guard = grid.map(function (row) { return row.map(function () { return ''; }); });
    placed.forEach(function (p) {
      if (!p) return;
      var br = p.v ? p.r - 1 : p.r, bc = p.v ? p.c : p.c - 1, ar = p.v ? p.r + p.len : p.r, ac = p.v ? p.c : p.c + p.len;
      if (br >= 0 && bc >= 0 && own[br][bc] < 0) guard[br][bc] += 'b';
      if (ar < size && ac < size && own[ar][ac] < 0) guard[ar][ac] += 'a';
    });
    function letterFor(r, c, base) {
      var g = guard[r][c], abc = !g ? base : g.indexOf('a') >= 0 && g.indexOf('b') >= 0 ? 'VZ' : g.indexOf('a') >= 0 ? AFTER : BEFORE;
      return abc.charAt(Math.floor(rnd() * abc.length));
    }
    for (var r3 = 0; r3 < size; r3++) for (var c3 = 0; c3 < size; c3++) if (grid[r3][c3] === '') grid[r3][c3] = letterFor(r3, c3, FILL);
    // Zufällige echte Wörter (und doppelte Suchwörter) aus den Füllbuchstaben entfernen
    var dict = knownWords(), targets = {};
    words.forEach(function (w) { targets[w.toLowerCase()] = 1; });
    function findBad() {
      for (var v = 0; v < 2; v++) for (var i = 0; i < size; i++) for (var s = 0; s < size; s++) for (var len = 2; s + len <= size; len++) {
        var str = '', cells = [], fillers = [];
        for (var j = 0; j < len; j++) {
          var r = v ? s + j : i, c = v ? i : s + j;
          str += grid[r][c]; cells.push([r, c]); if (own[r][c] < 0) fillers.push([r, c]);
        }
        var low = str.toLowerCase();
        if (fillers.length && (dict[low] || targets[low])) return fillers;
      }
      return null;
    }
    for (var g = 0; g < 400; g++) {
      var bad = findBad(); if (!bad) break;
      var cell = bad[Math.floor(rnd() * bad.length)];
      grid[cell[0]][cell[1]] = letterFor(cell[0], cell[1], SAFE);
    }
    return { grid: grid, placed: placed, size: size };
  }
  var wortsuche = {
    pick: makePick('wortsuche'),
    label: function (it) { return it.words.map(cap).join(', '); },
    grid: buildGrid,   // für Tests
    render: function (api) {
      var it = api.item, words = it.words, vertical = api.level >= 3;
      var G = buildGrid(words, it.size, vertical, it.id), size = G.size;
      api.stage.innerHTML =
        '<div class="jx nx nx-suche">' +
          '<ul class="nx-suchliste" aria-label="Diese Wörter suchst du">' + words.map(function (w, k) {
            var c = cap(w), syl = L.syl.split(c);
            return '<li class="nx-suchwort" data-k="' + k + '">' + em(it.e[k], 'nx-suchwort-e') +
              '<span class="w" data-w="' + esc(c) + '" data-syl="' + esc(syl.join('|')) + '">' + syl.map(function (p) { return '<span class="s">' + esc(p.toUpperCase()) + '</span>'; }).join('') + '</span>' +
              '<span class="nx-haken" aria-hidden="true">' + icon('haken') + '</span></li>';
          }).join('') + '</ul>' +
          '<div class="nx-gitter" style="--n:' + size + '" role="group" aria-label="Buchstabengitter">' + G.grid.map(function (row, r) {
            return row.map(function (ch, c) {
              return '<button type="button" class="nx-zelle ' + ((r + c) % 2 ? 'schuss' : 'kette') + '" data-r="' + r + '" data-c="' + c + '" aria-label="' + esc(ch) + ', Zeile ' + (r + 1) + ', Spalte ' + (c + 1) + '">' + esc(ch) + '</button>';
            }).join('');
          }).join('') + '</div>' +
          '<p class="jx-hint">Tipp den ersten und den letzten Buchstaben an. Oder wisch über das Wort.</p>' +
        '</div>';
      var gitter = api.stage.querySelector('.nx-gitter'), cells = qa('.nx-zelle', gitter), items = qa('.nx-suchwort', api.stage);
      var found = words.map(function () { return false; }), anchor = null, miss = 0, left = words.length, swipe = null, swipedAt = 0, tappedAt = 0, done = false;
      function at(r, c) { return cells[r * size + c]; }
      function rc(el) { return [+el.dataset.r, +el.dataset.c]; }
      function line(a, b) {   // Zellen von a nach b, wenn sie in einer Zeile oder Spalte liegen (sonst null)
        var p = rc(a), q = rc(b), out = [], i;
        if (p[0] === q[0]) { for (i = Math.min(p[1], q[1]); i <= Math.max(p[1], q[1]); i++) out.push(at(p[0], i)); return out; }
        if (p[1] === q[1]) { for (i = Math.min(p[0], q[0]); i <= Math.max(p[0], q[0]); i++) out.push(at(i, p[1])); return out; }
        return null;
      }
      function wordCells(k) { var p = G.placed[k], out = []; if (!p) return out; for (var i = 0; i < p.len; i++) out.push(at(p.v ? p.r + i : p.r, p.v ? p.c : p.c + i)); return out; }
      function setAnchor(el) { if (anchor) anchor.classList.remove('anker'); anchor = el; if (el) el.classList.add('anker'); }
      function nextOpen() { for (var k = 0; k < words.length; k++) if (!found[k]) return k; return -1; }
      function hintStart() { clearGlow(api.stage); var k = nextOpen(); if (k < 0) return -1; var cs = wordCells(k); if (cs[0]) cs[0].classList.add('glow'); return k; }
      function check(list) {
        if (done) return;
        setAnchor(null);
        var str = list.map(function (c) { return c.textContent; }).join('');
        var k = -1;
        words.forEach(function (w, i) { if (k < 0 && !found[i] && w === str) k = i; });
        if (k >= 0) {
          clearGlow(api.stage);
          found[k] = true; left--;
          var v = list.length > 1 && list[0].dataset.c === list[1].dataset.c;
          list.forEach(function (c, i) {
            c.classList.add('gefunden', v ? 'senk' : 'waag'); c.style.setProperty('--farbe', SUCH_HUES[k % SUCH_HUES.length]);
            if (i === 0) c.classList.add('anf'); if (i === list.length - 1) c.classList.add('end');
          });
          items[k].classList.add('gefunden'); items[k].style.setProperty('--farbe', SUCH_HUES[k % SUCH_HUES.length]);
          items[k].setAttribute('aria-label', cap(words[k]) + ', gefunden');
          if (L.ui && L.ui.showBubble && left) L.ui.showBubble(cap(words[k]) + ' ist gefunden.', 'good');
          tap();
          if (!left) { done = true; api.stage.querySelector('.nx').classList.add('fertig'); api.correct({ el: gitter, say: praise('wortsuche'), show: words.map(cap).join(', ') }); }
          else L.speech.say(cap(words[k]));
        } else {
          miss++;
          list.forEach(function (c) { U.shake(c); });
          api.wrong({ el: gitter });
          if (miss >= 3) hintStart();
        }
      }
      // Antippen: erster und letzter Buchstabe
      function tapCell(el) {
        if (!el || done || el.disabled) return;
        if (!anchor) { setAnchor(el); tap(); return; }
        if (anchor === el) { setAnchor(null); return; }
        var l = line(anchor, el);
        if (!l) { setAnchor(el); tap(); return; }
        check(l);
      }
      // Finger und Maus melden das Antippen schon beim Loslassen (unten); click bleibt für die Tastatur
      gitter.addEventListener('click', function (e) {
        var now = Date.now();
        if (e.detail !== 0 && (now - swipedAt < 500 || now - tappedAt < 500)) return;   // detail 0 = Tastatur
        tapCell(e.target.closest ? e.target.closest('.nx-zelle') : null);
      });
      // Wischen: mit Finger oder Maus über das Wort fahren
      function cellAt(x, y) { var el = document.elementFromPoint(x, y); el = el && el.closest ? el.closest('.nx-zelle') : null; return el && gitter.contains(el) ? el : null; }
      function clearTrace() { cells.forEach(function (c) { c.classList.remove('spur'); }); }
      gitter.addEventListener('pointerdown', function (e) {
        var el = e.target.closest ? e.target.closest('.nx-zelle') : null;
        if (!el || done) { swipe = null; return; }
        swipe = { id: e.pointerId, from: el, to: el, moved: false };
      });
      gitter.addEventListener('pointermove', function (e) {
        if (!swipe || e.pointerId !== swipe.id) return;
        var el = cellAt(e.clientX, e.clientY);
        if (!el || el === swipe.to) return;
        swipe.to = el; swipe.moved = true;
        clearTrace(); setAnchor(null);
        var l = line(swipe.from, el);
        if (l) l.forEach(function (c) { c.classList.add('spur'); });
      });
      function endSwipe(e) {
        if (!swipe || e.pointerId !== swipe.id) return;
        var s = swipe; swipe = null;
        clearTrace();
        if (e.type !== 'pointerup') return;
        if (!s.moved) { tappedAt = Date.now(); tapCell(s.from); return; }
        swipedAt = Date.now();
        var l = s.to !== s.from ? line(s.from, s.to) : null;
        if (l) check(l);
      }
      gitter.addEventListener('pointerup', endSwipe);
      gitter.addEventListener('pointercancel', endSwipe);
      gitter.addEventListener('pointerleave', function (e) { if (swipe && e.pointerType === 'mouse' && !e.buttons) { swipe = null; clearTrace(); } });
      // Pfeiltasten wandern durch das Gitter
      gitter.addEventListener('keydown', function (e) {
        var el = e.target.closest ? e.target.closest('.nx-zelle') : null; if (!el) return;
        var d = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key]; if (!d) return;
        var p = rc(el), r = p[0] + d[0], c = p[1] + d[1];
        if (r >= 0 && c >= 0 && r < size && c < size) { e.preventDefault(); at(r, c).focus(); }
      });
      api.stage._nx = {
        start: function () { var k = hintStart(); return k < 0 ? '' : cap(words[k]); },
        whole: function () {
          clearGlow(api.stage);
          var k = nextOpen(); if (k < 0) return '';
          wordCells(k).forEach(function (c) { c.classList.add('glow'); });
          return cap(words[k]);
        }
      };
    },
    help: function (api, stage) {
      var nx = api.stage._nx, w; if (!nx) return;
      if (stage === 1) tip(api, 'wortsuche');
      else if (stage === 2) { w = nx.start(); if (w) api.feedback('Das Wort ' + w + ' fängt beim leuchtenden Buchstaben an.'); }
      else { w = nx.whole(); api.reveal(); if (w) api.feedback('Schau, hier steht ' + w + '. Tipp den ersten und den letzten Buchstaben an.'); }
    }
  };

  /* ======================================================================
     Minibuch – blättern, lesen, eine Frage
     ====================================================================== */
  var minibuch = {
    pick: makePick('minibuch'),
    label: function (it) { return plain(it.title); },
    render: function (api) {
      var it = api.item, pages = it.pages, q = it.q, n = pages.length;
      var order = shuffle(q.opts.map(function (_, i) { return i; }));
      if (api.level <= 1 && order.length > 2) order = shuffle([q.ok].concat(shuffle(order.filter(function (i) { return i !== q.ok; })).slice(0, 1)));
      // Seiten: 0 = Deckel, 1…n = Text, n+1 = Frage
      api.stage.innerHTML =
        '<div class="jx nx nx-buch">' +
          '<div class="nx-buch-leib">' +
            '<section class="nx-seite nx-deckel" data-p="0" aria-label="Buchdeckel">' +
              '<span class="nx-deckel-zier" aria-hidden="true"></span>' +
              (it.e ? em(it.e, 'nx-deckel-e') : '') +
              '<h3 class="nx-deckel-titel">' + txt(it.title) + '</h3>' +
              '<button type="button" class="nx-auf">' + icon('buch') + '<span>Aufschlagen</span></button>' +
            '</section>' +
            pages.map(function (p, i) {
              return '<section class="nx-seite nx-blatt" data-p="' + (i + 1) + '" aria-label="Seite ' + (i + 1) + ' von ' + n + '">' +
                '<p class="nx-seitentext">' + txt(p) + '</p>' + ear('nx-seite-ear', 'Seite anhören') +
                '<span class="nx-seitenzahl" aria-hidden="true">' + (i + 1) + '</span></section>';
            }).join('') +
            '<section class="nx-seite nx-blatt nx-frage" data-p="' + (n + 1) + '" aria-label="Frage zum Buch">' +
              '<div class="nx-q-row"><p class="nx-q">' + txt(q.q) + '</p>' + ear('nx-q-ear', 'Frage anhören') + '</div>' +
              '<div class="nx-qopts">' + order.map(function (i) {
                return '<div class="card-slot"><button type="button" class="card nx-qopt" data-i="' + i + '">' + txt(q.opts[i]) + '</button>' + ear('', 'Antwort anhören') + '</div>';
              }).join('') + '</div>' +
            '</section>' +
          '</div>' +
          '<div class="nx-blaettern">' +
            '<button type="button" class="nx-blatt-btn nx-zurueck" aria-label="Seite zurück">' + icon('zurueck') + '</button>' +
            '<ol class="nx-punkte" aria-hidden="true">' + new Array(n + 3).join('<li></li>') + '</ol>' +
            '<button type="button" class="nx-blatt-btn nx-vor" aria-label="Seite weiter">' + icon('play') + '</button>' +
          '</div>' +
        '</div>';
      var seiten = qa('.nx-seite', api.stage), back = api.stage.querySelector('.nx-zurueck'), fwd = api.stage.querySelector('.nx-vor');
      var dots = qa('.nx-punkte li', api.stage), cur = 0, hRead = 0, hQ = 0, timer = null;
      var qBtns = qa('.nx-qopt', api.stage);
      function isOk(b) { return +b.dataset.i === q.ok; }
      function show(p, dir) {
        p = Math.max(0, Math.min(n + 1, p));
        if (p === cur && dir) return;
        L.speech.stop();
        var old = seiten[cur], neu = seiten[p];
        clearTimeout(timer);
        seiten.forEach(function (s) { s.classList.remove('geht', 'kommt', 'unten'); });
        if (dir && old !== neu) {
          // vor: das alte Blatt klappt nach links weg; zurück: das neue Blatt klappt von links herein
          if (dir > 0) { old.classList.add('geht'); neu.classList.add('unten'); }
          else { neu.classList.add('kommt'); old.classList.add('unten'); }
          timer = setTimeout(function () { seiten.forEach(function (s) { s.classList.remove('geht', 'kommt', 'unten'); }); }, 620);
        }
        cur = p;
        seiten.forEach(function (s, i) { s.classList.toggle('now', i === cur); s.setAttribute('aria-hidden', i === cur ? 'false' : 'true'); });
        dots.forEach(function (d, i) { d.className = i === cur ? 'now' : i < cur ? 'war' : ''; });
        back.disabled = cur === 0; fwd.disabled = cur === n + 1;
        back.classList.toggle('aus', cur === 0); fwd.classList.toggle('aus', cur === n + 1);
        api.stage.querySelector('.nx-buch').classList.toggle('zu', cur === 0);
        if (dir) tap();
      }
      back.addEventListener('click', function () { show(cur - 1, -1); });
      fwd.addEventListener('click', function () { show(cur + 1, 1); });
      api.stage.querySelector('.nx-auf').addEventListener('click', function () { show(1, 1); fwd.focus(); });
      qa('.nx-seite-ear', api.stage).forEach(function (e, i) {
        e.addEventListener('click', function () { api.ear(seiten[i + 1].querySelector('.nx-seitentext'), plain(pages[i])); });
      });
      api.stage.querySelector('.nx-q-ear').addEventListener('click', function () { say(q.q, { slower: true }); });
      qa('.nx-qopts .ear-mini', api.stage).forEach(function (e, k) { e.addEventListener('click', function () { say(q.opts[order[k]]); }); });
      wireChoice(api, 'minibuch', qBtns, isOk, function (b) {
        api.correct({ el: b, say: praise('minibuch') + ' ' + plain(q.opts[q.ok]) + (/[.!?]$/.test(plain(q.opts[q.ok])) ? '' : '.'), show: plain(q.opts[q.ok]) });
      }, 'Blättere zurück und lies noch einmal nach.');
      api.stage._nx = {
        show: show,
        help: function () {
          if (cur <= n) {
            hRead++;
            if (cur === 0) { api.feedback('Schlag das Buch auf. Tipp auf Aufschlagen.'); hRead = 0; }
            else if (hRead === 1) tip(api, 'minibuch');
            else if (hRead === 2) { api.stage.classList.add('syl-on'); api.feedback('Lies Silbe für Silbe. Die Farben helfen dir.'); }
            else { api.feedback('Ich lese dir die Seite vor.', { silent: true }); say(pages[cur - 1], { slower: true }); }
          } else {
            hQ++;
            if (hQ === 1) api.feedback('Die Antwort steht im Buch. Du darfst zurückblättern und nachlesen.');
            else if (hQ === 2 && dropOneWrong(qBtns, isOk)) api.feedback('Eine Antwort passt sicher nicht.');
            else { showRight(api, qBtns, isOk); api.feedback('Schau, die leuchtende Antwort steht im Buch.'); }
          }
        }
      };
      show(0, 0);
    },
    help: function (api) { if (api.stage._nx) api.stage._nx.help(); }
  };

  /* ======================================================================
     Raus – welches Wort passt nicht dazu?
     ====================================================================== */
  var raus = {
    pick: makePick('raus'),
    label: function (it) { return it.words.map(plain).join(', '); },
    render: function (api) {
      var it = api.item, order = shuffle(it.words.map(function (_, i) { return i; }));
      api.stage.innerHTML =
        '<div class="jx nx nx-raus">' +
          '<div class="nx-raus-karten n' + order.length + '">' + order.map(function (i) {
            return '<div class="card-slot"><button type="button" class="card word-card nx-raus-karte" data-i="' + i + '">' + L.syl.wordHtml(fill(it.words[i])) + '</button>' +
              ear('', plain(it.words[i]) + ' anhören') + '</div>';
          }).join('') + '</div>' +
          '<p class="nx-warum" role="status" hidden></p>' +
        '</div>';
      var btns = qa('.nx-raus-karte', api.stage), warum = api.stage.querySelector('.nx-warum');
      function isOdd(b) { return +b.dataset.i === it.odd; }
      qa('.ear-mini', api.stage).forEach(function (e, k) { e.addEventListener('click', function () { api.ear(btns[k].querySelector('.w')); }); });
      var miss = 0;
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          if (isOdd(b)) {
            clearGlow(api.stage);
            b.classList.add('struck', 'hinaus');
            btns.forEach(function (x) { if (x !== b) { x.classList.remove('nope'); x.classList.add('gruppe'); } });
            var why = plain(it.why), oddW = plain(it.words[it.odd]);
            if (why) { warum.innerHTML = txt(why); warum.hidden = false; }
            var lob = praise('raus');
            api.correct({ el: b, say: lob + ' ' + (why || oddW + ' passt nicht dazu.'), show: why ? lob : oddW + ' passt nicht dazu.' });
          } else {
            miss++;
            U.disable(b); U.shake(b);
            api.wrong({ el: b });
            var left = btns.filter(function (x) { return !x.disabled; });
            if (left.length === 1 || miss >= 3) { clearGlow(api.stage); btns.filter(isOdd)[0].classList.add('glow'); }
          }
        });
      });
      api.stage._nx = {
        narrow: function () { var fit = btns.filter(function (b) { return !b.disabled && !isOdd(b); }); if (fit.length > 1) { U.disable(shuffle(fit)[0]); return true; } return false; },
        show: function () { btns.forEach(function (b) { if (!isOdd(b) && !b.disabled) U.disable(b); }); clearGlow(api.stage); btns.filter(isOdd)[0].classList.add('glow'); api.reveal(); }
      };
    },
    help: function (api, stage) {
      var nx = api.stage._nx; if (!nx) return;
      if (stage === 1) tip(api, 'raus');
      else if (stage === 2) {
        nx.narrow(); api.stage.classList.add('syl-on');
        api.feedback('Ein Wort gehört sicher dazu, ich lege es weg. Lies die anderen Silbe für Silbe.');
      } else { nx.show(); api.feedback('Schau, das leuchtende Wort passt nicht zu den anderen.'); }
    }
  };

  /* ======================================================================
     Wortfamilie – Wörter mit dem gleichen Stamm sammeln
     ====================================================================== */
  function korbSvg() {
    return '<svg viewBox="0 0 220 96" aria-hidden="true" focusable="false">' +
      '<path d="M14 26h192l-16 56c-2 7-7 10-14 10H44c-7 0-12-3-14-10z" fill="#c9a06a"/>' +
      '<path d="M19 42h182M24 58h172M29 74h162" stroke="#a37a46" stroke-width="3" fill="none" opacity=".75"/>' +
      '<path d="M46 28l6 62M78 28l3 64M110 28v64M142 28l-3 64M174 28l-6 62" stroke="#b48a54" stroke-width="2.4" opacity=".7" fill="none"/>' +
      '<path d="M10 26h200" stroke="#8a6438" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M22 22c12 6 28 6 40 0M68 22c12 6 28 6 40 0M114 22c12 6 28 6 40 0M160 22c12 6 26 6 38 0" stroke="#74522c" stroke-width="2" fill="none" opacity=".55"/></svg>';
  }
  // Stamm im Wort finden: Groß/klein egal, Umlaute zählen wie ihr Grundlaut (back – Bäcker, Haus – Häuser)
  function flat(s) { return String(s).toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u'); }
  // Fehlt am Ende des Stamms etwas (Schnee – schneien), wird der gemeinsame Anfang gezeigt (mindestens drei Buchstaben).
  function stemAt(word, stamm) {
    var w = flat(word), st = flat(stamm);
    for (var len = st.length; len >= Math.max(3, st.length - 2); len--) { var i = w.indexOf(st.slice(0, len)); if (i >= 0) return [i, len]; }
    return null;
  }
  function stemHtml(word, stamm) {
    var at = stemAt(word, stamm), i = at ? at[0] : -1, n = at ? at[1] : 0;
    var inner = i < 0 ? esc(word) : esc(word.slice(0, i)) + '<b class="nx-stamm">' + esc(word.slice(i, i + n)) + '</b>' + esc(word.slice(i + n));
    return '<span class="w nx-fam-tag" data-w="' + esc(word) + '" data-syl="' + esc(L.syl.split(word).join('|')) + '">' + inner + '</span>';
  }
  var wortfamilie = {
    pick: makePick('wortfamilie'),
    label: function (it) { return plain(it.stamm) + ': ' + it.ok.map(function (i) { return plain(it.words[i]); }).join(', '); },
    render: function (api) {
      var it = api.item, stamm = plain(it.stamm), order = shuffle(it.words.map(function (_, i) { return i; }));
      api.stage.innerHTML =
        '<div class="jx nx nx-familie">' +
          '<div class="nx-fam-stapel">' + order.map(function (i) {
            return '<button type="button" class="card nx-fam-wort drag" data-i="' + i + '">' + L.syl.wordHtml(fill(it.words[i])) + '</button>';
          }).join('') + '</div>' +
          '<div class="nx-korb" role="group" aria-label="Korb der Wortfamilie ' + esc(stamm) + '">' +
            '<span class="nx-schild">' + em(it.e) + '<span class="nx-schild-t">' + esc(stamm) + '</span></span>' +
            '<span class="nx-korb-in"></span><span class="nx-korb-art">' + korbSvg() + '</span>' +
          '</div>' +
          '<p class="jx-hint">Tipp die Wörter der Familie an. Oder zieh sie in den Korb.</p>' +
        '</div>';
      var korb = api.stage.querySelector('.nx-korb'), inside = korb.querySelector('.nx-korb-in');
      var els = qa('.nx-fam-wort', api.stage), got = [], miss = 0, guide = false;
      function isFam(b) { return it.ok.indexOf(+b.dataset.i) >= 0; }
      function glowNext() { clearGlow(api.stage); var n = els.filter(function (b) { return !b.disabled && isFam(b); })[0]; if (n) n.classList.add('glow'); }
      function finish() {
        els.forEach(function (b) { if (!isFam(b)) { lock(b); b.classList.add('fade'); } });
        korb.classList.add('voll'); api.stage.querySelector('.nx').classList.add('fertig');
        inside.innerHTML = got.map(function (i) { return stemHtml(plain(it.words[i]), stamm); }).join('');
        api.correct({ el: korb, say: praise('wortfamilie') + ' In allen steckt ' + stamm + '.', show: got.map(function (i) { return plain(it.words[i]); }).join(', ') });
      }
      function put(b) {
        if (b.disabled) return;
        var i = +b.dataset.i;
        if (isFam(b)) {
          clearGlow(api.stage);
          got.push(i);
          lock(b);
          U.flyTo(b, korb, function () {
            b.classList.add('gone');
            if (got.length < it.ok.length) inside.insertAdjacentHTML('beforeend', '<span class="w nx-fam-tag" data-w="' + esc(plain(it.words[i])) + '" data-syl="' + esc(L.syl.split(plain(it.words[i])).join('|')) + '">' + esc(plain(it.words[i])) + '</span>');
          });
          tap();
          if (got.length >= it.ok.length) setTimeout(function () { if (api.stage.contains(korb)) finish(); }, 420);
          else if (guide || miss >= 3) setTimeout(glowNext, 400);
        } else {
          miss++;
          U.back(b); U.shake(b); U.disable(b);
          api.wrong({ el: b, why: 'Dieses Wort klingt ähnlich, gehört aber nicht zur Familie.' });
          if (miss >= 3) glowNext();
        }
      }
      els.forEach(function (b) {
        U.draggable(b, { targets: function () { return [korb]; }, onDrop: function () { put(b); }, onTap: function () { put(b); },
          onLong: function () { say(it.words[+b.dataset.i]); } });
      });
      api.stage._nx = {
        narrow: function () { var no = els.filter(function (b) { return !b.disabled && !isFam(b); }); if (no.length) { U.disable(no[0]); return true; } return false; },
        guide: function () { guide = true; glowNext(); }
      };
    },
    help: function (api, stage) {
      var nx = api.stage._nx; if (!nx) return;
      if (stage === 1) tip(api, 'wortfamilie');
      else if (stage === 2) {
        var ok = nx.narrow(); api.stage.classList.add('syl-on');
        api.feedback(ok ? 'Ein Wort gehört nicht dazu, ich lege es weg. Halte ein Wort lange gedrückt, dann lese ich es dir vor.' : 'Halte ein Wort lange gedrückt, dann lese ich es dir vor.');
      } else { nx.guide(); api.feedback('Schau, das leuchtende Wort gehört in den Korb.'); }
    }
  };

  /* ---------- Anmelden ---------- */
  L.ex.wortleiter = wortleiter; L.ex.weg = weg; L.ex.dialog = dialog; L.ex.fehler = fehler;
  L.ex.wortsuche = wortsuche; L.ex.minibuch = minibuch; L.ex.raus = raus; L.ex.wortfamilie = wortfamilie;
  // für tools/pruefe_inhalte.mjs und Tests
  L.ex.neu = { types: TYPES, valid: VALID, ladderPos: ladderPos, wordIndex: wordIndex, buildGrid: buildGrid, knownWords: knownWords };
})(window.L = window.L || {});
