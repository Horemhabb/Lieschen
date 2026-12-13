/* Lieschen – die zwölf Übungsformen des Jahreskreises.
 * bild, raetsel, vers, sortier, paare, brief, schlange, malen, legen, rezept, praep, wortbild
 * Aufbau wie js/exercises_tal.js: L.ex[typ] = { pick(level, placeId), render(api), help(api, stufe), label(item) }.
 * Daten: L.content[typ] (Liste, Formate in docs/JAHRESKREIS.md). Einträge mit `place` gelten nur für diesen Ort.
 * Grundregel: erst selbst lesen, die Stimme ist Hilfe (Ohr-Knöpfe, Wörter antippen, Karten lange drücken).
 * Ziehen geht immer auch mit Tippen (erst das Ding, dann das Ziel).
 */
(function (L) {
  'use strict';

  var TYPES = ['bild', 'raetsel', 'vers', 'sortier', 'paare', 'brief', 'schlange', 'malen', 'legen', 'rezept', 'praep', 'wortbild'];
  L.content = L.content || {};
  // Inhalte werden vorher geladen und können die Listen schon angelegt haben – nie überschreiben
  L.content.bild = L.content.bild || [];
  L.content.raetsel = L.content.raetsel || [];
  L.content.vers = L.content.vers || [];
  L.content.sortier = L.content.sortier || [];
  L.content.paare = L.content.paare || [];
  L.content.brief = L.content.brief || [];
  L.content.schlange = L.content.schlange || [];
  L.content.malen = L.content.malen || [];
  L.content.legen = L.content.legen || [];
  L.content.rezept = L.content.rezept || [];
  L.content.praep = L.content.praep || [];
  L.content.wortbild = L.content.wortbild || [];

  var U = L.ex.util;
  var C = function () { return L.content; };
  var esc = U.esc, icon = U.icon, shuffle = U.shuffle, rand = U.rand;
  function qa(sel, el) { return [].slice.call(el.querySelectorAll(sel)); }

  /* ---------- Aufgabenstellung und Lob ---------- */
  var TASKS = {
    bild: { text: 'Lies den Satz. Welches Bild passt?', n: 6,
      tip: 'Lies den Satz Wort für Wort. Stell dir das Bild im Kopf vor.' },
    raetsel: { text: 'Lies das Rätsel. Wer oder was ist das?', n: 5,
      tip: 'Lies jede Zeile langsam. Jede Zeile verrät ein bisschen mehr.' },
    vers: { text: 'Welches Wort passt an das Ende vom Vers?', n: 5,
      tip: 'Lies den Vers laut. Das Wort am Ende soll sich reimen und passen.' },
    sortier: { text: 'Lies die Wörter. Leg jedes Wort in den richtigen Korb.', n: 3,
      tip: 'Lies das Wort und überlege: Wozu gehört es?' },
    paare: { text: 'Welche Karten gehören zusammen? Tipp zwei Karten an.', n: 3,
      tip: 'Lies eine Karte links. Dann such rechts die Karte, die dazu passt.' },
    brief: { text: 'Ein Brief ist gekommen. Lies ihn und beantworte die Frage.', n: 2,
      tip: 'Lies den Brief in Ruhe. Dann lies die Frage und such die Antwort im Brief.' },
    schlange: { text: 'Die Wörter sind zusammengerutscht. Tipp dahin, wo ein Wort aufhört.', n: 5,
      say: 'Die Wörter sind zu einer Schlange zusammengerutscht. Tipp zwischen die Buchstaben, wo ein Wort aufhört.',
      tip: 'Lies ganz langsam, Buchstabe für Buchstabe. Wo ist ein Wort zu Ende?' },
    malen: { text: 'Lies den Auftrag. Nimm die Farbe und mal das Ding an.', n: 3,
      tip: 'Lies genau: Welches Ding sollst du malen? Und mit welcher Farbe?' },
    legen: { text: 'Leg das Wort aus den Buchstaben.', n: 6,
      tip: 'Sprich das Wort langsam. Welchen Laut hörst du zuerst?' },
    rezept: { text: 'Lies das Rezept. Leg die richtigen Sachen in die Schüssel.', n: 3,
      tip: 'Lies das Rezept Wort für Wort. Was brauchen wir?' },
    praep: { text: 'Lies den Satz. Welches Bild zeigt, wo es ist?', n: 6,
      tip: 'Schau auf das kleine Wort: auf, unter, neben, in, hinter, vor, über oder zwischen.' },
    wortbild: { text: 'Welches Wort ist richtig geschrieben?', n: 6,
      tip: 'Lies jedes Wort Buchstabe für Buchstabe. Nur eines ist ganz richtig.' }
  };
  var PRAISE = {
    bild: ['Das Bild passt.', 'Gut gelesen und gut geschaut.', 'Genau so sieht es aus.'],
    raetsel: ['Du hast das Rätsel gelöst.', 'Gut geraten – nein, gut gelesen!', 'Richtig, das bin ich.'],
    vers: ['Das reimt sich schön.', 'Jetzt klingt der Vers.', 'Gut gehört und gut gelesen.'],
    sortier: ['Alles liegt im richtigen Korb.', 'Schön sortiert.', 'Gut überlegt.'],
    paare: ['Alle Paare gefunden.', 'Das passt zusammen.', 'Gut gelesen.'],
    brief: ['Du hast den Brief gut gelesen.', 'Genau, so steht es im Brief.', 'Richtig beantwortet.'],
    schlange: ['Jetzt kann man den Satz lesen.', 'Gut getrennt.', 'Wort für Wort – genau.'],
    malen: ['Wie schön das leuchtet.', 'Genau so gemalt.', 'Ein schönes Bild.'],
    legen: ['Das Wort ist fertig.', 'Buchstabe für Buchstabe – schön gelegt.', 'Richtig gelegt.'],
    rezept: ['Alles ist in der Schüssel.', 'Jetzt können wir anfangen.', 'Gut gelesen, alles da.'],
    praep: ['Genau da ist es.', 'Richtig geschaut.', 'Gut gelesen.'],
    wortbild: ['Genau so schreibt man es.', 'Gut hingeschaut.', 'Richtig gelesen.']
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
  function sentences(text) { return L.ui && L.ui.sentencesOf ? L.ui.sentencesOf(text) : (String(text).match(/[^.!?]+[.!?]+[“"]?/g) || [text]); }
  function say(t, o) { L.speech.say(sayOf(fill(t)), o); }
  function tap() { try { L.speech.sound.tap(); } catch (e) {} }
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

  // Bilder: Emoji (bis Unicode 12) oder 'svg:<ding>' mit einem der gemalten Dinge (apfel, kerze, boot …)
  function pic(e) {
    var m = /^svg:([a-z]+)$/.exec(String(e || ''));
    if (m && THINGS[m[1]]) return thingSvg(m[1], NATURAL[m[1]], 'jx-svg');
    return esc(e || '');
  }

  // Optionale Felder bekommen feste Grundwerte, damit Aufgaben aus der Wiederholungskiste dieselbe Form haben
  var OPTIONAL = { legen: { e: '', decoy: '' }, wortbild: { e: '' }, bild: {}, raetsel: {}, vers: {}, sortier: {}, paare: {},
    brief: {}, schlange: {}, malen: {}, rezept: {}, praep: {} };
  function placeN(placeId, typ) {
    var p = C().place ? C().place(placeId) : null;
    return p && p.mix && +p.mix[typ] > 0 ? +p.mix[typ] : 0;
  }
  function makePick(typ) {
    function fresh(x) {
      var it = {};
      Object.keys(x).forEach(function (k) { it[k] = x[k]; });
      var opt = OPTIONAL[typ] || {};
      Object.keys(opt).forEach(function (k) { if (it[k] === undefined || it[k] === null) it[k] = opt[k]; });
      if (typeof it.tip !== 'string') it.tip = '';
      if (typeof it.place !== 'string') it.place = '';
      if (typeof it.lvl !== 'number') it.lvl = 1;
      it.key = typ + ':' + x.id;
      return it;
    }
    return function (level, placeId) {
      var t = C().tasks[typ];
      var n = Math.max((t && t.n) || 6, placeN(placeId, typ));
      var pool = (C()[typ] || []).filter(function (x) { return x && x.id !== undefined && (!x.place || x.place === placeId); });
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

  /* ---------- Auswahl: eine richtige Antwort unter mehreren ----------
     btns: Knöpfe; isOk(b); onRight(b); why: Text für zwei Möglichkeiten */
  function wireChoice(api, btns, isOk, onRight, why) {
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
          api.wrong({ el: b, binary: btns.length === 2, why: why || tipOf(api._typ, api.item) });
          if (left.length === 1) left[0].classList.add('glow');
          else if (miss >= 3) { var r = btns.filter(isOk)[0]; if (r) r.classList.add('glow'); }
        }
      });
    });
  }
  // Hilfe 2: ein falsches Angebot weglegen; Hilfe 3: alle falschen weg, das richtige leuchtet
  function dropOneWrong(btns, isOk) {
    var wrong = btns.filter(function (b) { return !b.disabled && !isOk(b); });
    if (wrong.length > 1) { U.disable(wrong[0]); return true; }
    return false;
  }
  function showRight(api, btns, isOk) {
    btns.forEach(function (b) { if (!isOk(b) && !b.disabled) U.disable(b); });
    clearGlow(api.stage);
    var r = btns.filter(isOk)[0]; if (r) r.classList.add('glow');
  }
  // Bei Stufe 1 höchstens zwei falsche Angebote weniger: von drei bleiben zwei
  function trimOpts(list, okIdx, level, keep) {
    var idx = list.map(function (_, i) { return i; });
    if (level === 1 && list.length > keep) {
      var wrong = shuffle(idx.filter(function (i) { return i !== okIdx; })).slice(0, keep - 1);
      idx = [okIdx].concat(wrong);
    }
    return shuffle(idx);
  }

  /* ======================================================================
     Bild zum Satz
     ====================================================================== */
  var bild = {
    pick: makePick('bild'),
    label: function (it) { return fill(it.s); },
    render: function (api) {
      var it = api.item; api._typ = 'bild';
      var order = trimOpts(it.opts, it.ok, api.level, 2);
      api.stage.innerHTML =
        '<div class="jx jx-bild">' +
          '<div class="statement-row"><p class="statement jx-s">' + txt(it.s) + '</p>' + ear('', 'Satz anhören') + '</div>' +
          '<div class="jx-pics n' + order.length + '">' + order.map(function (i) {
            return '<button type="button" class="jx-pic" data-i="' + i + '" aria-label="Bild ' + (order.indexOf(i) + 1) + '"><span class="jx-pic-e" aria-hidden="true">' + pic(it.opts[i]) + '</span></button>';
          }).join('') + '</div>' +
        '</div>';
      var sent = api.stage.querySelector('.jx-s');
      api.stage.querySelector('.ear-mini').addEventListener('click', function () { api.ear(sent, fill(it.s)); });
      var btns = qa('.jx-pic', api.stage);
      api.stage._isOk = function (b) { return +b.dataset.i === it.ok; };
      wireChoice(api, btns, api.stage._isOk, function (b) {
        api.correct({ el: b, say: praise('bild') + ' ' + fill(it.s), show: fill(it.s) });
      }, 'Lies den Satz noch einmal und schau die Bilder genau an.');
    },
    help: function (api, stage) {
      var btns = qa('.jx-pic', api.stage);
      if (stage === 1) tip(api, 'bild');
      else if (stage === 2) {
        dropOneWrong(btns, api.stage._isOk);
        api.stage.classList.add('syl-on');
        api.feedback('Ein Bild passt sicher nicht. Lies den Satz Silbe für Silbe.');
      } else { showRight(api, btns, api.stage._isOk); api.feedback('Schau, das leuchtende Bild passt zum Satz.'); }
    }
  };

  /* ======================================================================
     Rätsel
     ====================================================================== */
  var raetsel = {
    pick: makePick('raetsel'),
    label: function (it) { var o = it.opts[it.ok]; return o ? o.t : ''; },
    render: function (api) {
      var it = api.item; api._typ = 'raetsel';
      var order = trimOpts(it.opts, it.ok, api.level, 2);
      var noPic = api.level >= 3;   // Stufe 3: nur Wörter, das Bild kommt nach dem Lösen
      api.stage.innerHTML =
        '<div class="jx jx-raetsel">' +
          '<div class="jx-tafel"><span class="jx-tafel-q" aria-hidden="true">?</span>' +
            '<p class="jx-lines">' + it.lines.map(function (l, k) { return '<span class="chunk jx-line" data-k="' + k + '">' + txt(l) + '</span>'; }).join('') + '</p>' +
            ear('jx-tafel-ear', 'Rätsel anhören') + '</div>' +
          '<div class="jx-answers' + (noPic ? ' no-pic' : '') + '">' + order.map(function (i) {
            var o = it.opts[i];
            return '<div class="card-slot"><button type="button" class="card jx-ans" data-i="' + i + '">' +
              '<span class="jx-ans-e" aria-hidden="true">' + pic(o.e) + '</span><span class="jx-ans-t">' + txt(o.t) + '</span></button>' +
              ear('', fill(o.t) + ' anhören') + '</div>';
          }).join('') + '</div>' +
        '</div>';
      var linesEl = api.stage.querySelector('.jx-lines');
      api.stage.querySelector('.jx-tafel-ear').addEventListener('click', function () {
        var chunks = qa('.jx-line', linesEl);
        L.speech.sayList(it.lines.map(function (l) { return sayOf(fill(l)); }), function (k) { chunks.forEach(function (c, j) { c.classList.toggle('reading', j === k); }); })
          .then(function () { chunks.forEach(function (c) { c.classList.remove('reading'); }); });
      });
      qa('.jx-answers .ear-mini', api.stage).forEach(function (e, k) {
        e.addEventListener('click', function () { say(it.opts[order[k]].t); });
      });
      var btns = qa('.jx-ans', api.stage);
      api.stage._isOk = function (b) { return +b.dataset.i === it.ok; };
      wireChoice(api, btns, api.stage._isOk, function (b) {
        api.stage.querySelector('.jx-answers').classList.remove('no-pic');
        var o = it.opts[it.ok];
        api.correct({ el: b, say: praise('raetsel') + ' ' + fill(o.t) + '.', show: fill(o.t) });
      });
    },
    help: function (api, stage) {
      var btns = qa('.jx-ans', api.stage);
      if (stage === 1) tip(api, 'raetsel');
      else if (stage === 2) {
        dropOneWrong(btns, api.stage._isOk);
        api.stage.querySelector('.jx-answers').classList.remove('no-pic');
        api.stage.classList.add('syl-on');
        api.feedback('Eine Antwort passt sicher nicht. Jetzt siehst du auch die Bilder.');
      } else { showRight(api, btns, api.stage._isOk); api.feedback('Schau, das Leuchtende ist die Lösung.'); }
    }
  };

  /* ======================================================================
     Reimvers – das letzte Wort fehlt
     ====================================================================== */
  function lastWord(line) { var m = String(line).replace(/_/g, '').match(/[A-Za-zÄÖÜäöüß]+(?=[^A-Za-zÄÖÜäöüß]*$)/); return m ? m[0] : ''; }
  function rhymePartner(lines, gi, ok) {
    var end = norm(ok).slice(-3), best = -1;
    lines.forEach(function (l, k) { if (k !== gi && best < 0 && end.length >= 2 && norm(lastWord(l)).slice(-3) === end) best = k; });
    if (best < 0) best = gi % 2 ? gi - 1 : gi + 1;
    if (best >= lines.length) best = gi - 1;
    return best;
  }
  var vers = {
    pick: makePick('vers'),
    label: function (it) { return it.lines.map(function (l) { return fill(l).replace('_', it.ok); }).join(' '); },
    render: function (api) {
      var it = api.item; api._typ = 'vers';
      var no = [].concat(it.no || []);
      if (api.level === 1 && no.length > 1) no = shuffle(no).slice(0, 1);
      var opts = shuffle([it.ok].concat(no));
      var gi = 0; it.lines.forEach(function (l, k) { if (String(l).indexOf('_') >= 0) gi = k; });
      api.stage.innerHTML =
        '<div class="jx jx-vers">' +
          '<div class="jx-gedicht"><div class="jx-verse">' + it.lines.map(function (l, k) {
            l = fill(l);
            if (k !== gi) return '<p class="jx-vl" data-k="' + k + '">' + L.syl.textHtml(l) + '</p>';
            var i = l.indexOf('_');
            return '<p class="jx-vl jx-vl-gap" data-k="' + k + '">' + L.syl.textHtml(l.slice(0, i)) +
              '<span class="slot jx-slot" aria-label="Lücke">&#8199;&#8199;&#8199;</span>' + L.syl.textHtml(l.slice(i + 1)) + '</p>';
          }).join('') + '</div>' + ear('jx-vers-ear', 'Vers anhören') + '</div>' +
          '<div class="tal-opts jx-opts">' + opts.map(function (w) {
            return '<button type="button" class="card word-card jx-opt drag" data-w="' + esc(w) + '">' + L.syl.textHtml(w) + '</button>';
          }).join('') + '</div>' +
        '</div>';
      var slot = api.stage.querySelector('.jx-slot');
      var btns = qa('.jx-opt', api.stage), miss = 0;
      api.stage._gi = gi;
      function choose(b) {
        if (b.disabled) { U.back(b); return; }
        b.style.transform = '';
        if (b.dataset.w === it.ok) {
          clearGlow(api.stage);
          slot.textContent = it.ok; slot.classList.add('filled');
          b.classList.add('right');
          btns.forEach(function (x) { if (x !== b) x.classList.add('fade'); });
          var full = it.lines.map(function (l) { return fill(l).replace('_', it.ok); });
          api.correct({ el: b, say: praise('vers') + ' ' + full.join(' '), show: full[gi] });
        } else {
          miss++;
          U.back(b); U.shake(b); U.disable(b);
          api.wrong({ el: b, binary: btns.length === 2, why: 'Das reimt sich nicht oder passt nicht. Lies die Zeile davor noch einmal.' });
          U.glowLast(btns);
          if (miss >= 3) { var r = btns.filter(function (x) { return x.dataset.w === it.ok; })[0]; if (r) r.classList.add('glow'); }
        }
      }
      btns.forEach(function (b) {
        U.draggable(b, { targets: function () { return [slot]; }, onDrop: function () { choose(b); }, onTap: function () { choose(b); },
          onLong: function () { say(b.dataset.w); } });
      });
      api.stage.querySelector('.jx-vers-ear').addEventListener('click', function () {
        api.ear(api.stage.querySelector('.jx-verse'), it.lines.map(function (l) { return fill(l).replace('_', ' … '); }).join(' '));
      });
    },
    help: function (api, stage) {
      var it = api.item, btns = qa('.jx-opt', api.stage), gi = api.stage._gi || 0;
      if (stage === 1) tip(api, 'vers');
      else if (stage === 2) {
        var pk = rhymePartner(it.lines, gi, it.ok);
        var line = api.stage.querySelector('.jx-vl[data-k="' + pk + '"]');
        var lw = lastWord(fill(it.lines[pk] || ''));
        if (line && lw) markWordsIn(line, [lw]);
        api.stage.classList.add('syl-on');
        api.feedback(lw ? 'Hör auf das Ende: ' + lw + '. Welches Wort klingt so ähnlich?' : 'Lies den Vers laut und hör auf das Ende.');
      } else {
        btns.forEach(function (b) { if (b.dataset.w !== it.ok && !b.disabled) U.disable(b); });
        clearGlow(api.stage);
        var r = btns.filter(function (b) { return b.dataset.w === it.ok; })[0]; if (r) r.classList.add('glow');
        api.feedback('Schau, das leuchtende Wort reimt sich und passt.');
      }
    }
  };

  /* ======================================================================
     Wörter in Körbe sortieren
     ====================================================================== */
  function basketSvg() {
    return '<svg viewBox="0 0 120 70" aria-hidden="true" focusable="false"><path d="M10 22h100l-10 40c-1 4-4 6-8 6H28c-4 0-7-2-8-6z" fill="#c9a06a"/>' +
      '<path d="M14 34h92M18 46h84M22 58h76" stroke="#a37a46" stroke-width="2.4" fill="none" opacity=".8"/>' +
      '<path d="M34 24v40M52 24v42M70 24v42M88 24v40" stroke="#b48a54" stroke-width="2" opacity=".7"/>' +
      '<path d="M8 22h104" stroke="#8a6438" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M30 22c4-22 56-22 60 0" fill="none" stroke="#8a6438" stroke-width="3.5" stroke-linecap="round"/></svg>';
  }
  var sortier = {
    pick: makePick('sortier'),
    label: function (it) { return it.cats.map(function (c) { return fill(c.t); }).join(' – '); },
    render: function (api) {
      var it = api.item; api._typ = 'sortier';
      var cats = it.cats.map(function (c, i) { return { t: c.t, e: c.e, i: i }; });
      var words = it.words.slice();
      // zwei Körbe bis Stufe 2, drei ab Stufe 3
      if (api.level < 3 && cats.length > 2) {
        var keep = words.filter(function (w) { return w.c < 2; });
        if (keep.length >= 2) { cats = cats.slice(0, 2); words = keep; }
      }
      if (api.level === 1 && words.length > 6) {
        // gleichmäßig aus den Körben nehmen
        var by = cats.map(function (c) { return shuffle(words.filter(function (w) { return w.c === c.i; })); }), out = [];
        for (var r = 0; out.length < 6 && r < 10; r++) by.forEach(function (l) { if (l[r] && out.length < 6) out.push(l[r]); });
        words = out;
      }
      words = shuffle(words);
      api.stage.innerHTML =
        '<div class="jx jx-sortier">' +
          '<div class="jx-pile">' + words.map(function (w, k) {
            return '<button type="button" class="card jx-word drag" data-k="' + k + '" data-c="' + w.c + '">' + txt(w.w) + '</button>';
          }).join('') + '</div>' +
          '<div class="jx-baskets n' + cats.length + '">' + cats.map(function (c) {
            return '<button type="button" class="jx-basket" data-c="' + c.i + '" aria-label="Korb ' + esc(fill(c.t)) + '">' +
              '<span class="jx-basket-head"><span class="jx-basket-e" aria-hidden="true">' + pic(c.e) + '</span><span class="jx-basket-t">' + txt(c.t) + '</span></span>' +
              '<span class="jx-basket-art">' + basketSvg() + '</span><span class="jx-basket-in"></span></button>';
          }).join('') + '</div>' +
          '<p class="jx-hint">Tipp ein Wort an und dann den Korb. Oder zieh es hinein.</p>' +
        '</div>';
      var wordEls = qa('.jx-word', api.stage), baskets = qa('.jx-basket', api.stage);
      var picked = null, miss = 0, left = wordEls.length, guide = false;
      function select(b) {
        if (b.disabled) return;
        picked = picked === b ? null : b;
        wordEls.forEach(function (x) { x.classList.toggle('picked', x === picked); });
        tap();
      }
      function nextPair() {
        var w = wordEls.filter(function (x) { return !x.disabled; })[0];
        if (!w) return;
        clearGlow(api.stage);
        w.classList.add('glow');
        baskets.filter(function (k) { return k.dataset.c === w.dataset.c; })[0].classList.add('glow');
      }
      api.stage._nextPair = function () { guide = true; nextPair(); };
      function put(w, k) {
        if (!w || w.disabled) return;
        w.style.transform = '';
        if (w.dataset.c === k.dataset.c) {
          clearGlow(api.stage);
          w.classList.remove('picked'); picked = null;
          var word = wordEls.indexOf(w) >= 0 ? words[+w.dataset.k].w : '';
          U.flyTo(w, k, function () {
            w.classList.add('gone');
            var tag = document.createElement('span'); tag.className = 'jx-tag'; tag.innerHTML = txt(word);
            k.querySelector('.jx-basket-in').appendChild(tag);
          });
          w.disabled = true; w.setAttribute('aria-disabled', 'true');
          tap();
          left--;
          if (!left) {
            setTimeout(function () { api.correct({ el: api.stage.querySelector('.jx-baskets'), say: praise('sortier') }); }, 420);
          } else if (guide || miss >= 3) setTimeout(nextPair, 400);
        } else {
          miss++;
          U.back(w); U.shake(k);
          w.classList.remove('picked'); picked = null;
          api.wrong({ el: k, binary: cats.length === 2, why: 'Lies das Wort noch einmal. Wozu gehört es?' });
          if (miss >= 3) nextPair();
        }
      }
      wordEls.forEach(function (w) {
        U.draggable(w, { targets: function () { return baskets; }, onDrop: function (k) { put(w, k); }, onTap: function () { select(w); },
          onLong: function () { say(words[+w.dataset.k].w); } });
      });
      baskets.forEach(function (k) {
        k.addEventListener('click', function () {
          if (!picked) { U.shake(k); api.feedback('Tipp zuerst ein Wort an. Dann tipp den Korb.'); return; }
          put(picked, k);
        });
      });
    },
    help: function (api, stage) {
      if (stage === 1) tip(api, 'sortier');
      else if (stage === 2) {
        api.stage.classList.add('syl-on');
        api.feedback('Die Farben zeigen die Silben. Halte ein Wort lange gedrückt, dann lese ich es dir vor.');
      } else if (api.stage._nextPair) { api.stage._nextPair(); api.feedback('Schau, das leuchtende Wort gehört in den leuchtenden Korb.'); }
    }
  };

  /* ======================================================================
     Paare finden
     ====================================================================== */
  var PAIR_TIPS = {
    gegenteil: 'Such das Gegenteil. Was ist ganz anders, wie heiß und kalt?',
    bild: 'Lies das Wort. Welches Bild zeigt es?',
    reim: 'Sprich die Wörter leise. Welche klingen am Ende gleich?'
  };
  var PAIR_HUES = ['#c98a7a', '#8fa6c4', '#a9b98a', '#d1b06c', '#b195b8', '#d49a73'];
  var paare = {
    pick: makePick('paare'),
    label: function (it) { return it.pairs.map(function (p) { return p.join(' – '); }).join(', '); },
    render: function (api) {
      var it = api.item; api._typ = 'paare';
      var max = api.level === 1 ? 3 : api.level === 2 ? 4 : 5;
      var pairs = shuffle(it.pairs.map(function (p, i) { return { a: p[0], b: p[1], i: i }; })).slice(0, max);
      var isPic = it.kind === 'bild';
      var left = shuffle(pairs), right = shuffle(pairs);
      function card(p, side) {
        var t = side === 'a' ? p.a : p.b;
        var inner = side === 'b' && isPic ? '<span class="jx-pair-e" aria-hidden="true">' + pic(t) + '</span>' : txt(t);
        return '<button type="button" class="card jx-pair drag" data-i="' + p.i + '" data-side="' + side + '"' +
          (side === 'b' && isPic ? ' aria-label="Bild ' + (right.indexOf(p) + 1) + '"' : '') + '>' + inner + '</button>';
      }
      api.stage.innerHTML =
        '<div class="jx jx-paare kind-' + esc(it.kind || 'gegenteil') + '">' +
          '<div class="jx-cols"><div class="jx-col jx-col-a">' + left.map(function (p) { return card(p, 'a'); }).join('') + '</div>' +
          '<div class="jx-col jx-col-b">' + right.map(function (p) { return card(p, 'b'); }).join('') + '</div></div>' +
        '</div>';
      var cards = qa('.jx-pair', api.stage), picked = null, miss = 0, found = 0, hue = 0;
      function other(c) { return cards.filter(function (x) { return x.dataset.side !== c.dataset.side && !x.disabled; }); }
      function select(c) {
        if (c.disabled) return;
        if (picked && picked !== c && picked.dataset.side !== c.dataset.side) { match(picked, c); return; }
        picked = picked === c ? null : c;
        cards.forEach(function (x) { x.classList.toggle('picked', x === picked); });
        tap();
      }
      function glowPair() {
        var a = cards.filter(function (x) { return !x.disabled && x.dataset.side === 'a'; })[0];
        if (!a) return;
        clearGlow(api.stage);
        a.classList.add('glow');
        cards.filter(function (x) { return x.dataset.side === 'b' && x.dataset.i === a.dataset.i; })[0].classList.add('glow');
      }
      api.stage._glowPair = glowPair;
      function match(a, b) {
        a.style.transform = ''; b.style.transform = '';
        cards.forEach(function (x) { x.classList.remove('picked'); });
        picked = null;
        if (a.dataset.i === b.dataset.i) {
          clearGlow(api.stage);
          var col = PAIR_HUES[hue++ % PAIR_HUES.length];
          [a, b].forEach(function (x) { x.classList.add('matched'); x.style.setProperty('--pair', col); x.disabled = true; x.setAttribute('aria-disabled', 'true'); });
          tap();
          found++;
          if (found >= pairs.length) api.correct({ el: b, say: praise('paare') });
          else if (miss >= 3 || api.stage._guide) setTimeout(glowPair, 300);
        } else {
          miss++;
          U.shake(a); U.shake(b);
          api.wrong({ el: b });
          if (miss >= 3) glowPair();
        }
      }
      cards.forEach(function (c) {
        U.draggable(c, { targets: function () { return other(c); }, onDrop: function (t) { match(c, t); }, onTap: function () { select(c); },
          onLong: function () {
            var p = it.pairs[+c.dataset.i]; var t = c.dataset.side === 'a' ? p[0] : p[1];
            if (!(isPic && c.dataset.side === 'b')) say(t);
          } });
      });
    },
    help: function (api, stage) {
      var it = api.item;
      if (stage === 1) { var t = it.tip || PAIR_TIPS[it.kind] || tipOf('paare', it); api.feedback(fill(t)); }
      else if (stage === 2) {
        api.stage.classList.add('syl-on');
        api.feedback(it.kind === 'reim' ? 'Halte eine Karte lange gedrückt, dann lese ich sie dir vor. Hör auf das Ende.' : 'Halte eine Karte lange gedrückt, dann lese ich sie dir vor.');
      } else { api.stage._guide = true; if (api.stage._glowPair) api.stage._glowPair(); api.feedback('Schau, die beiden leuchtenden Karten gehören zusammen.'); }
    }
  };

  /* ======================================================================
     Ein Brief
     ====================================================================== */
  var brief = {
    pick: makePick('brief'),
    label: function (it) { return 'Brief von ' + fill(it.from); },
    render: function (api) {
      var it = api.item; api._typ = 'brief';
      var qs = it.qs.filter(function (q) { return q && q.opts && q.opts.length; });
      var sents = sentences(fill(it.text)).map(function (s) { return s.trim(); }).filter(Boolean);
      api.stage.innerHTML =
        '<div class="jx jx-brief">' +
          '<button type="button" class="jx-umschlag" aria-label="Brief öffnen"><span class="jx-siegel" aria-hidden="true"></span>' +
            '<span class="jx-umschlag-t">Post für <b>' + esc(fill('{name}')) + '</b></span><span class="jx-umschlag-from">Absender: ' + esc(fill(it.from)) + '</span>' +
            '<span class="jx-umschlag-tap">Tipp, um ihn zu öffnen</span></button>' +
          '<div class="jx-papier" hidden>' +
            '<div class="jx-brieftext-row"><p class="jx-brieftext">' + sents.map(function (s, k) { return '<span class="chunk" data-k="' + k + '">' + L.syl.textHtml(s) + '</span>'; }).join(' ') + '</p>' +
            ear('jx-brief-ear', 'Brief anhören') + '</div>' +
          '</div>' +
          '<div class="jx-fragen" hidden></div>' +
        '</div>';
      var env = api.stage.querySelector('.jx-umschlag'), paper = api.stage.querySelector('.jx-papier'), box = api.stage.querySelector('.jx-fragen');
      var textEl = api.stage.querySelector('.jx-brieftext');
      var qi = 0;
      function open() {
        if (!env.isConnected || env.hidden) return;
        env.hidden = true; paper.hidden = false; box.hidden = false;
        tap();
        showQ();
      }
      api.stage._open = open;
      env.addEventListener('click', open);
      if (api.level >= 2 && api.memo.briefOpened) open();   // nach dem ersten Brief geht es gleich los
      api.memo.briefOpened = true;
      api.stage.querySelector('.jx-brief-ear').addEventListener('click', function () { api.ear(textEl, fill(it.text)); });
      function showQ() {
        var q = qs[qi]; if (!q) return;
        var order = shuffle(q.opts.map(function (_, i) { return i; }));
        box.innerHTML = (qs.length > 1 ? '<p class="jx-qnum">Frage ' + (qi + 1) + ' von ' + qs.length + '</p>' : '') +
          '<div class="wf-q-row"><span class="wf-lupe" aria-hidden="true">' + icon('lupe') + '</span><p class="wf-q jx-q">' + txt(q.q) + '</p>' + ear('jx-q-ear', 'Frage anhören') + '</div>' +
          '<div class="jx-qopts">' + order.map(function (i) {
            return '<button type="button" class="card jx-qopt" data-i="' + i + '">' + txt(q.opts[i]) + '</button>';
          }).join('') + '</div>';
        box.querySelector('.jx-q-ear').addEventListener('click', function () { api.ear(box.querySelector('.jx-q'), fill(q.q)); });
        var btns = qa('.jx-qopt', box);
        api.stage._isOk = function (b) { return +b.dataset.i === q.ok; };
        api.stage._btns = btns;
        wireChoice(api, btns, api.stage._isOk, function (b) {
          qa('.chunk', textEl).forEach(function (c) { c.classList.remove('reading'); });
          if (qi < qs.length - 1) {
            tap();
            api.feedback(praise('brief'), { silent: false });
            setTimeout(function () { qi++; showQ(); }, 1100);
          } else api.correct({ el: b, say: praise('brief') + ' ' + fill(q.opts[q.ok]) + '.', show: fill(q.opts[q.ok]) });
        }, 'Lies im Brief nach. Dort steht die Antwort.');
      }
    },
    help: function (api, stage) {
      var it = api.item;
      if (api.stage._open) api.stage._open();
      var btns = api.stage._btns || [], isOk = api.stage._isOk;
      if (stage === 1) tip(api, 'brief');
      else if (stage === 2) {
        var right = btns.filter(isOk)[0], words = right ? keyWords(right.textContent) : [];
        var hit = false;
        qa('.jx-brieftext .chunk', api.stage).forEach(function (c) {
          var tmp = c.cloneNode(true);
          if (!hit && markWordsIn(tmp, words)) { c.classList.add('reading'); hit = true; }
        });
        api.stage.classList.add('syl-on');
        api.feedback(hit ? 'Die Antwort steht im hellen Satz.' : 'Lies den Brief Satz für Satz.');
      } else if (isOk) { showRight(api, btns, isOk); api.feedback('Schau, die leuchtende Antwort ist richtig.'); }
      void it;
    }
  };

  /* ======================================================================
     Wortschlange – Wortgrenzen finden
     ====================================================================== */
  function snakeWords(s) { return (fill(s).match(/[A-Za-zÄÖÜäöüß]+/g) || []); }
  function upper(ch) { return ch === 'ß' ? 'ß' : ch.toUpperCase(); }
  var schlange = {
    pick: makePick('schlange'),
    label: function (it) { return fill(it.s); },
    render: function (api) {
      var it = api.item; api._typ = 'schlange';
      var ws = snakeWords(it.s);
      var caps = api.level >= 2;
      var letters = [], bounds = {}, pos = 0;
      ws.forEach(function (w, k) {
        for (var j = 0; j < w.length; j++) letters.push(caps ? upper(w[j]) : w[j]);
        pos += w.length;
        if (k < ws.length - 1) bounds[pos] = true;   // Grenze vor Buchstabe pos
      });
      var need = Object.keys(bounds).length;
      var html = '';
      letters.forEach(function (ch, i) {
        if (i > 0) html += '<button type="button" class="jx-cut" data-i="' + i + '" aria-label="Zwischen ' + esc(letters[i - 1]) + ' und ' + esc(ch) + ' trennen"><span></span></button>';
        html += '<span class="jx-ch" aria-hidden="true">' + esc(ch) + '</span>';
      });
      var endMark = (fill(it.s).match(/[.!?]$/) || [''])[0];
      api.stage.innerHTML =
        '<div class="jx jx-schlange">' +
          '<div class="jx-snake' + (caps ? ' caps' : '') + '" role="group" aria-label="Wortschlange">' + html + (endMark ? '<span class="jx-ch jx-end" aria-hidden="true">' + esc(endMark) + '</span>' : '') + '</div>' +
          '<p class="jx-result" hidden></p>' +
          '<p class="jx-hint">Tipp zwischen zwei Buchstaben, wo ein Wort aufhört.</p>' +
        '</div>';
      var snake = api.stage.querySelector('.jx-snake'), cuts = qa('.jx-cut', snake);
      var found = 0, miss = 0, done = false, guide = false;
      function glowNext() {
        clearGlow(snake);
        var c = cuts.filter(function (x) { return bounds[x.dataset.i] && !x.classList.contains('open'); })[0];
        if (c) c.classList.add('glow');
      }
      api.stage._glowNext = function () { guide = true; glowNext(); };
      function choose(c) {
        if (done || !c || c.classList.contains('open') || c.classList.contains('nope')) return;
        if (bounds[c.dataset.i]) {
          c.classList.remove('glow');
          c.classList.add('open'); c.setAttribute('aria-pressed', 'true');
          tap();
          found++;
          if (found >= need) {
            done = true;
            var res = api.stage.querySelector('.jx-result');
            res.innerHTML = txt(it.s); res.hidden = false;
            snake.classList.add('done');
            api.correct({ el: res, say: praise('schlange') + ' ' + fill(it.s), show: fill(it.s) });
          } else if (guide || miss >= 3) glowNext();
        } else {
          miss++;
          c.classList.add('miss');
          setTimeout(function () { c.classList.remove('miss'); }, 700);
          api.wrong({ el: c });
          if (miss >= 3) glowNext();
        }
      }
      // Tippen irgendwo auf die Schlange: die nächste Lücke zwischen zwei Buchstaben zählt (große Tippfläche)
      var downAt = null;
      snake.addEventListener('pointerdown', function (e) { downAt = [e.clientX, e.clientY]; });
      snake.addEventListener('pointerup', function (e) {
        if (!downAt || Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 14) { downAt = null; return; }
        downAt = null;
        var best = null, bd = 1e9;
        cuts.forEach(function (c) {
          var r = c.getBoundingClientRect();
          var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
          var dy = Math.abs(e.clientY - cy); if (dy > r.height * 0.75 + 10) return;
          var d = Math.abs(e.clientX - cx) + dy * 0.5;
          if (d < bd) { bd = d; best = c; }
        });
        if (best && bd < 40) { e.preventDefault(); choose(best); }
      });
      // Tastatur: Enter/Leertaste auf einer Lücke
      cuts.forEach(function (c) {
        c.addEventListener('click', function (e) { if (e.detail === 0) choose(c); });
      });
    },
    help: function (api, stage) {
      var it = api.item;
      if (stage === 1) tip(api, 'schlange');
      else if (stage === 2) { api.feedback('Ich lese dir den Satz langsam vor. Hör, wo ein Wort aufhört.', { silent: true }); L.speech.say(sayOf(fill(it.s)), { slower: true }); }
      else if (api.stage._glowNext) { api.stage._glowNext(); api.feedback('Schau, an der leuchtenden Stelle hört ein Wort auf.'); }
    }
  };

  /* ======================================================================
     Malen nach Anweisung – Dinge und Pflanzenfarben
     ====================================================================== */
  var COLORS = {
    rot: { c: '#c25b46', t: 'rot' }, gelb: { c: '#e3b94f', t: 'gelb' }, blau: { c: '#5f82b0', t: 'blau' },
    gruen: { c: '#7f9d5c', t: 'grün' }, braun: { c: '#8d6446', t: 'braun' }, lila: { c: '#8e6fa3', t: 'lila' },
    orange: { c: '#dc8d4f', t: 'orange' }, rosa: { c: '#e3a4a6', t: 'rosa' }
  };
  var COLOR_ORDER = ['rot', 'orange', 'gelb', 'gruen', 'blau', 'lila', 'rosa', 'braun'];
  function circ(cx, cy, r) { return 'M' + (cx - r) + ' ' + cy + 'a' + r + ' ' + r + ' 0 1 0 ' + (2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + (-2 * r) + ' 0z'; }
  function starD(cx, cy, R, r) {
    var d = '';
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R;
      d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1);
    }
    return d + 'Z';
  }
  function raysD() {
    var d = '';
    for (var i = 0; i < 10; i++) {
      var a = i * Math.PI / 5, a1 = a - 0.13, a2 = a + 0.13, r1 = 27, r2 = 44;
      d += 'M' + (50 + r1 * Math.cos(a1)).toFixed(1) + ' ' + (50 + r1 * Math.sin(a1)).toFixed(1) +
        'L' + (50 + r2 * Math.cos(a)).toFixed(1) + ' ' + (50 + r2 * Math.sin(a)).toFixed(1) +
        'L' + (50 + r1 * Math.cos(a2)).toFixed(1) + ' ' + (50 + r1 * Math.sin(a2)).toFixed(1) + 'Z';
    }
    return d;
  }
  var LINE = '#6b5a45', STEM = '#7a5a3c', LEAF = '#94aa72';
  // under: liegt unter der Malfläche, paint: Pfade der Malfläche, over: liegt darüber (Augen, Linien)
  var THINGS = {
    apfel: { name: 'Apfel', under: '',
      paint: ['M50 30C32 18 13 32 16 56c3 22 20 34 34 28c14 6 31-6 34-28c3-24-16-38-34-26z'],
      over: '<path d="M50 30c0-8 2-13 6-18" stroke="' + STEM + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M54 20c6-9 17-9 21-5c-6 7-14 9-21 5z" fill="' + LEAF + '" stroke="' + LINE + '" stroke-width="1.2"/><path d="M30 44c-3 5-4 10-3 15" stroke="#fff" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/>' },
    birne: { name: 'Birne', under: '',
      paint: ['M50 16c-8 0-10 11-10 18c0 10-18 17-18 36c0 15 13 22 28 22s28-7 28-22c0-19-18-26-18-36c0-7-2-18-10-18z'],
      over: '<path d="M50 16c0-5 2-9 5-12" stroke="' + STEM + '" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M36 60c-2 6-2 11 0 16" stroke="#fff" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/>' },
    blatt: { name: 'Blatt', under: '',
      paint: ['M16 84C12 52 32 18 86 14C88 50 64 84 16 84z'],
      over: '<path d="M16 84C38 62 58 40 82 18M36 64l-2-14M36 64l14 2M52 48l-2-14M52 48l14 1M66 34l-1-10M66 34l10 0" stroke="' + LINE + '" stroke-width="1.3" fill="none" opacity=".7" stroke-linecap="round"/>' },
    blume: { name: 'Blume',
      under: '<path d="M50 50v44" stroke="#6f8a52" stroke-width="3.5" stroke-linecap="round"/><path d="M50 76c-8-8-20-8-24-4c6 8 18 8 24 4z" fill="' + LEAF + '" stroke="' + LINE + '" stroke-width="1.2"/>',
      paint: [circ(50, 21, 12), circ(64.3, 31.4, 12), circ(58.8, 48.1, 12), circ(41.2, 48.1, 12), circ(35.7, 31.4, 12)],
      over: '<circle cx="50" cy="36" r="9" fill="#d9a441" stroke="' + LINE + '" stroke-width="1.3"/><circle cx="47" cy="34" r="1.6" fill="#8a6430"/><circle cx="53" cy="37" r="1.6" fill="#8a6430"/>' },
    baum: { name: 'Baum',
      under: '<path d="M44 66l-3 28h18l-3-28z" fill="#8d6446" stroke="' + LINE + '" stroke-width="1.4"/>',
      paint: ['M50 10c-16 0-24 12-22 20c-12 2-16 16-8 24c-4 12 10 20 22 14c4 6 16 6 20 0c12 6 24-4 18-14c8-10 2-24-8-24c2-10-8-20-22-20z'],
      over: '<path d="M36 36c4-4 10-5 14-3M58 48c5-1 9 1 12 4" stroke="' + LINE + '" stroke-width="1.2" fill="none" opacity=".5" stroke-linecap="round"/>' },
    haus: { name: 'Haus',
      under: '<path d="M64 30v-12h8v19" fill="#9a7b66" stroke="' + LINE + '" stroke-width="1.3"/>',
      paint: ['M22 50h56v40H22z'],
      over: '<path d="M14 52L50 20l36 32z" fill="#8f7564" stroke="' + LINE + '" stroke-width="1.5" stroke-linejoin="round"/><path d="M44 90V68c0-4 3-6 6-6s6 2 6 6v22z" fill="#7a5a3c" stroke="' + LINE + '" stroke-width="1.3"/><rect x="28" y="58" width="11" height="11" rx="1.5" fill="#eef1ea" stroke="' + LINE + '" stroke-width="1.3"/><path d="M33.5 58v11M28 63.5h11" stroke="' + LINE + '" stroke-width="1"/><rect x="62" y="58" width="11" height="11" rx="1.5" fill="#eef1ea" stroke="' + LINE + '" stroke-width="1.3"/><path d="M67.5 58v11M62 63.5h11" stroke="' + LINE + '" stroke-width="1"/>' },
    sonne: { name: 'Sonne', under: '',
      paint: [circ(50, 50, 22), raysD()],
      over: '<path d="M42 54c4 4 12 4 16 0" stroke="' + LINE + '" stroke-width="1.4" fill="none" opacity=".55" stroke-linecap="round"/>' },
    mond: { name: 'Mond', under: '',
      paint: ['M62 10C38 12 20 32 22 54c2 22 22 38 46 34C50 80 40 66 41 48c1-18 9-30 21-38z'],
      over: '<circle cx="36" cy="44" r="2.4" fill="' + LINE + '" opacity=".5"/>' },
    stern: { name: 'Stern', under: '', paint: [starD(50, 53, 42, 18)], over: '' },
    vogel: { name: 'Vogel',
      under: '<path d="M44 72l-3 12M54 72l2 12M38 84h7M53 84h7" stroke="' + STEM + '" stroke-width="2" stroke-linecap="round"/>',
      paint: ['M24 60c0-14 12-22 26-20c6-10 22-12 28 0c4 8 0 16-4 20c-6 10-18 14-30 12c-8 0-16-4-20-12z', 'M24 60L6 50l4 16z'],
      over: '<path d="M80 42l12 3l-12 4z" fill="#d9a441" stroke="' + LINE + '" stroke-width="1.2" stroke-linejoin="round"/><circle cx="71" cy="41" r="2.4" fill="#3b3226"/><path d="M36 56c8-4 18-2 22 6c-8 4-18 2-22-6z" fill="none" stroke="' + LINE + '" stroke-width="1.4"/>' },
    fisch: { name: 'Fisch',
      under: '<path d="M8 86c10-4 20 4 30 0s20-4 30 0s20 4 26 0" stroke="#9cb6c9" stroke-width="2" fill="none" stroke-linecap="round"/>',
      paint: ['M14 50C28 28 62 26 78 50C62 72 28 72 14 50z', 'M76 50L94 34l-3 16l3 16z'],
      over: '<circle cx="28" cy="46" r="3" fill="#3b3226"/><path d="M38 38c4 8 4 16 0 24" stroke="' + LINE + '" stroke-width="1.4" fill="none" opacity=".7"/><path d="M50 40c4-2 8-2 12 0M50 60c4 2 8 2 12 0" stroke="' + LINE + '" stroke-width="1.1" fill="none" opacity=".5"/>' },
    kerze: { name: 'Kerze',
      under: '<ellipse cx="50" cy="90" rx="24" ry="5" fill="#b8a07e" stroke="' + LINE + '" stroke-width="1.3"/>',
      paint: ['M36 38h28v50H36z'],
      over: '<path d="M50 38v-7" stroke="#3b3226" stroke-width="2"/><path d="M50 8c-7 9-8 16-4 21c2 2 6 2 8 0c4-5 3-12-4-21z" fill="#f0c45c" stroke="#c99a3a" stroke-width="1"/><path d="M50 18c-3 4-3 8-1 10c1 1 2 1 3 0c1-3 1-6-2-10z" fill="#fbecc0"/><path d="M42 42v40" stroke="#fff" stroke-width="3" opacity=".45" stroke-linecap="round"/>' },
    ei: { name: 'Ei', under: '',
      paint: ['M50 10C30 10 20 44 20 62c0 18 14 30 30 30s30-12 30-30C80 44 70 10 50 10z'],
      over: '<path d="M34 40c-3 6-5 12-5 18" stroke="#fff" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/>' },
    pilz: { name: 'Pilz',
      under: '<path d="M40 54c-2 16-4 28-2 36h24c2-8 0-20-2-36z" fill="#efe5d0" stroke="' + LINE + '" stroke-width="1.4"/>',
      paint: ['M10 58C10 30 30 14 50 14S90 30 90 58c-14 4-66 4-80 0z'],
      over: '<circle cx="34" cy="34" r="5" fill="#fbf6ea" stroke="' + LINE + '" stroke-width="1"/><circle cx="58" cy="26" r="4" fill="#fbf6ea" stroke="' + LINE + '" stroke-width="1"/><circle cx="70" cy="44" r="5" fill="#fbf6ea" stroke="' + LINE + '" stroke-width="1"/><circle cx="48" cy="46" r="3.5" fill="#fbf6ea" stroke="' + LINE + '" stroke-width="1"/>' },
    schmetterling: { name: 'Schmetterling', under: '',
      paint: ['M48 46C38 18 12 14 10 32c-2 14 18 20 38 16z', 'M52 46C62 18 88 14 90 32c2 14-18 20-38 16z',
        'M48 52C32 52 16 62 22 76c6 10 22 2 26-20z', 'M52 52c16 0 32 10 26 24c-6 10-22 2-26-20z'],
      over: '<path d="M50 34c-4 0-5 6-5 14s1 30 5 30s5-22 5-30s-1-14-5-14z" fill="#5a4636" stroke="' + LINE + '" stroke-width="1"/><path d="M48 36c-4-10-10-16-16-18M52 36c4-10 10-16 16-18" stroke="#5a4636" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="26" cy="32" r="4" fill="#fbf6ea" opacity=".7"/><circle cx="74" cy="32" r="4" fill="#fbf6ea" opacity=".7"/>' },
    herz: { name: 'Herz', under: '',
      paint: ['M50 86C20 64 10 48 10 34c0-14 12-22 22-22c10 0 16 8 18 14c2-6 8-14 18-14c10 0 22 8 22 22c0 14-10 30-40 52z'],
      over: '<path d="M24 26c-4 4-5 9-4 13" stroke="#fff" stroke-width="3" opacity=".5" fill="none" stroke-linecap="round"/>' },
    tuch: { name: 'Tuch', under: '',
      paint: ['M14 22L86 18c-2 24 2 46-2 64L16 86c2-24-4-42-2-64z'],
      over: '<path d="M34 22c2 20-2 42 2 62M62 20c-2 22 2 42-2 63" stroke="' + LINE + '" stroke-width="1.1" fill="none" opacity=".45"/><path d="M20 86v8M28 86v8M36 85v8M44 85v8M52 84v8M60 84v8M68 83v8M76 83v8M84 82v8" stroke="' + LINE + '" stroke-width="1.4" stroke-linecap="round" opacity=".8"/>' },
    boot: { name: 'Boot',
      under: '<path d="M50 60V12" stroke="' + STEM + '" stroke-width="3"/><path d="M52 14c18 10 26 26 28 42H52z" fill="#f3ecdc" stroke="' + LINE + '" stroke-width="1.3"/><path d="M48 20c-12 10-18 22-20 36h20z" fill="#ece3cf" stroke="' + LINE + '" stroke-width="1.3"/>',
      paint: ['M8 60h84c-6 14-18 22-42 22S14 74 8 60z'],
      over: '<path d="M4 90c10-4 20 4 30 0s20-4 30 0s20 4 32 0" stroke="#9cb6c9" stroke-width="2" fill="none" stroke-linecap="round"/>' }
  };
  // Farben, in denen ein Ding als Bild (e: 'svg:apfel') erscheint
  var NATURAL = { apfel: 'rot', birne: 'gelb', blatt: 'gruen', blume: 'rosa', baum: 'gruen', haus: 'gelb', sonne: 'gelb', mond: 'gelb',
    stern: 'gelb', vogel: 'braun', fisch: 'blau', kerze: 'gelb', ei: 'braun', pilz: 'rot', schmetterling: 'lila', herz: 'rot', tuch: 'blau', boot: 'braun' };
  var svgN = 0;
  function thingSvg(id, color, cls) {
    var t = THINGS[id]; if (!t) return '';
    var fillC = color && COLORS[color] ? COLORS[color].c : '#fffdf7';
    var fid = 'jx-aq-' + (++svgN);
    return '<svg class="' + (cls || 'jx-thing-svg') + '" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
      '<defs><filter id="' + fid + '" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="' + (svgN % 7 + 1) + '" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" xChannelSelector="R" yChannelSelector="G"/></filter></defs>' +
      t.under +
      '<g class="jx-paint' + (color ? ' painted' : '') + '" filter="url(#' + fid + ')" style="--fill:' + fillC + '">' + t.paint.map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '</g>' +
      '<g class="jx-outline">' + t.paint.map(function (d) { return '<path d="' + d + '"/>'; }).join('') + '</g>' +
      t.over + '</svg>';
  }
  function colorWord(c) { return COLORS[c] ? COLORS[c].t : c; }
  var malen = {
    pick: makePick('malen'),
    label: function (it) { return it.steps.map(function (s) { return fill(s.s); }).join(' '); },
    things: THINGS, colors: COLORS, svg: thingSvg,
    render: function (api) {
      var it = api.item; api._typ = 'malen';
      var steps = it.steps.filter(function (s) { return s && THINGS[s.obj] && COLORS[s.color]; });
      var objs = [];
      steps.forEach(function (s) { if (objs.indexOf(s.obj) < 0) objs.push(s.obj); });
      // dazu ein oder zwei andere Dinge, damit das Lesen entscheidet
      var extra = shuffle(Object.keys(THINGS).filter(function (k) { return objs.indexOf(k) < 0; })).slice(0, Math.max(0, Math.min(api.level === 1 ? 1 : 2, 4 - objs.length)));
      var all = shuffle(objs.concat(extra));
      api.stage.innerHTML =
        '<div class="jx jx-malen">' +
          '<ol class="jx-steps">' + steps.map(function (s, k) {
            return '<li class="jx-step" data-k="' + k + '"' + (k ? ' hidden' : '') + '><span class="jx-step-mark" aria-hidden="true"></span><p class="statement jx-step-s">' + txt(s.s) + '</p>' + ear('', 'Auftrag anhören') + '</li>';
          }).join('') + '</ol>' +
          '<div class="jx-bildtafel n' + all.length + '">' + all.map(function (o) {
            return '<button type="button" class="jx-thing" data-o="' + o + '" aria-label="' + esc(THINGS[o].name) + '">' + thingSvg(o) + '</button>';
          }).join('') + '</div>' +
          '<div class="jx-farbkasten" role="radiogroup" aria-label="Farbkasten">' + COLOR_ORDER.map(function (c) {
            return '<button type="button" class="jx-farbe" role="radio" aria-checked="false" data-c="' + c + '" style="--c:' + COLORS[c].c + '"><span class="jx-napf" aria-hidden="true"></span><span class="jx-farbe-t">' + esc(COLORS[c].t) + '</span></button>';
          }).join('') + '</div>' +
        '</div>';
      var stepEls = qa('.jx-step', api.stage), thingEls = qa('.jx-thing', api.stage), pots = qa('.jx-farbe', api.stage);
      var cur = 0, color = null, obj = null, miss = 0, guide = false;
      api.stage._steps = steps; api.stage._cur = function () { return cur; };
      stepEls.forEach(function (li, k) {
        li.querySelector('.ear-mini').addEventListener('click', function () { api.ear(li.querySelector('.jx-step-s'), fill(steps[k].s)); });
      });
      function mark() {
        stepEls.forEach(function (li, k) { li.hidden = k > cur; li.classList.toggle('now', k === cur); li.classList.toggle('fertig', k < cur); });
      }
      mark();
      function glowStep() {
        var s = steps[cur]; if (!s) return;
        clearGlow(api.stage);
        thingEls.filter(function (b) { return b.dataset.o === s.obj; })[0].classList.add('glow');
        pots.filter(function (b) { return b.dataset.c === s.color; })[0].classList.add('glow');
      }
      api.stage._glowStep = function () { guide = true; glowStep(); };
      function setColor(c) {
        color = c;
        pots.forEach(function (p) { var on = p.dataset.c === c; p.classList.toggle('on', on); p.setAttribute('aria-checked', on); });
      }
      function check() {
        if (!color || !obj) return;
        var s = steps[cur], b = thingEls.filter(function (x) { return x.dataset.o === obj; })[0];
        thingEls.forEach(function (x) { x.classList.remove('picked'); });
        if (obj !== s.obj) {
          miss++; obj = null;
          U.shake(b);
          api.wrong({ el: b, binary: true, why: 'Lies noch einmal, welches Ding du malen sollst.' });
          if (miss >= 3) glowStep();
          return;
        }
        if (color !== s.color) {
          miss++; obj = null;
          U.shake(b);
          var pot = pots.filter(function (p) { return p.dataset.c === color; })[0]; if (pot) U.shake(pot);
          setColor(null);
          api.wrong({ el: b, binary: true, why: 'Das Ding stimmt. Lies noch einmal, welche Farbe es bekommt.' });
          if (miss >= 3) glowStep();
          return;
        }
        clearGlow(api.stage);
        var g = b.querySelector('.jx-paint');
        g.style.setProperty('--fill', COLORS[color].c); g.classList.add('painted');
        b.classList.add('done-paint');
        tap();
        obj = null; setColor(null);
        cur++;
        if (cur >= steps.length) {
          stepEls.forEach(function (li) { li.classList.remove('now'); li.classList.add('fertig'); });
          api.correct({ el: api.stage.querySelector('.jx-bildtafel'), say: praise('malen') });
        } else {
          setTimeout(function () {
            mark();
            var li = stepEls[cur];
            if (li.scrollIntoView) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            if (guide || miss >= 3) glowStep();
          }, 500);
        }
      }
      pots.forEach(function (p) {
        p.addEventListener('click', function () { setColor(color === p.dataset.c ? null : p.dataset.c); tap(); check(); });
      });
      thingEls.forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.classList.contains('done-paint') && steps.slice(cur).every(function (s) { return s.obj !== b.dataset.o; })) { U.shake(b); return; }
          obj = b.dataset.o;
          thingEls.forEach(function (x) { x.classList.toggle('picked', x === b); });
          if (!color) { tap(); api.feedback('Jetzt nimm eine Farbe aus dem Farbkasten.', { silent: true }); return; }
          check();
        });
      });
    },
    help: function (api, stage) {
      var steps = api.stage._steps || [], s = steps[api.stage._cur ? api.stage._cur() : 0];
      if (stage === 1) tip(api, 'malen');
      else if (stage === 2 && s) {
        var li = api.stage.querySelector('.jx-step.now') || api.stage.querySelector('.jx-step');
        markWordsIn(li, [THINGS[s.obj].name, colorWord(s.color), s.color]);
        api.stage.classList.add('syl-on');
        api.feedback('Schau auf die markierten Wörter: Sie sagen dir das Ding und die Farbe.');
      } else if (api.stage._glowStep) { api.stage._glowStep(); api.feedback('Schau, was leuchtet: dieses Ding und diese Farbe.'); }
    }
  };

  /* ======================================================================
     Wort legen – Buchstabenkarten
     ====================================================================== */
  var legen = {
    pick: makePick('legen'),
    label: function (it) { return L.syl.clean(it.w); },
    render: function (api) {
      var it = api.item; api._typ = 'legen';
      var word = L.syl.clean(fill(it.w)), seq = word.split('');
      var given = api.level === 2 && seq.length > 3 ? 1 : 0;   // Stufe 2: der erste Buchstabe liegt schon
      var decoys = api.level >= 3 && it.decoy ? String(it.decoy).split('') : [];
      var tiles = seq.map(function (ch, i) { return { ch: ch, i: i }; }).slice(given).concat(decoys.map(function (ch) { return { ch: ch, i: -1 }; }));
      var order = shuffle(tiles);
      for (var t = 0; t < 5 && order.length > 2 && order.map(function (x) { return x.ch; }).join('') === seq.slice(given).join(''); t++) order = shuffle(tiles);
      api.stage.innerHTML =
        '<div class="jx jx-legen">' +
          '<div class="jx-legen-top">' +
            (it.e ? '<div class="pic jx-legen-pic" aria-hidden="true"><span>' + pic(it.e) + '</span></div>' : '') +
            (api.level === 1 ? '<p class="jx-vorbild">' + L.syl.wordHtml(fill(it.w)) + '</p>' : '') +
            ear('jx-legen-ear', 'Wort anhören') +
          '</div>' +
          '<div class="jx-reihe" aria-label="Hier entsteht das Wort">' + seq.map(function (ch, i) {
            return '<span class="jx-platz" data-n="' + i + '">' + (i < given ? '<span class="jx-letter placed given">' + esc(ch) + '</span>' : '') + '</span>';
          }).join('') + '</div>' +
          '<div class="jx-letters">' + order.map(function (x) {
            return '<button type="button" class="jx-letter drag" data-ch="' + esc(x.ch) + '">' + esc(x.ch) + '</button>';
          }).join('') + '</div>' +
        '</div>';
      var reihe = api.stage.querySelector('.jx-reihe'), pool = api.stage.querySelector('.jx-letters');
      var slots = qa('.jx-platz', reihe), pos = given, miss = 0, done = false, guide = false, lastAt = 0;
      function poolTiles() { return qa('.jx-letter', pool).filter(function (b) { return !b.disabled; }); }
      function glowNext() {
        clearGlow(api.stage);
        var n = poolTiles().filter(function (b) { return b.dataset.ch === seq[pos]; })[0];
        if (n) n.classList.add('glow');
      }
      api.stage._glowNext = function () { guide = true; glowNext(); };
      function place(b) {
        if (done || b.disabled) return;
        var now = Date.now();
        if (b.parentNode !== pool) { if (now - (b._at || 0) > 400) unplace(b); return; }
        if (now - lastAt < 250) { b.style.transform = ''; return; }
        b.style.transform = '';
        if (b.dataset.ch === seq[pos]) {
          clearGlow(api.stage);
          slots[pos].appendChild(b);
          b.classList.add('placed'); b._at = lastAt = now;
          tap();
          pos++;
          if (pos >= seq.length) {
            done = true;
            poolTiles().forEach(function (x) { x.classList.add('fade'); x.disabled = true; });
            reihe.classList.add('done');
            api.correct({ el: reihe, say: praise('legen') + ' ' + word + '.', show: word });
          } else if (guide || miss >= 3) glowNext();
        } else {
          miss++;
          U.back(b); U.shake(b);
          api.wrong({ el: b });
          if (miss >= 3) glowNext();
        }
      }
      function unplace(b) {
        var k = slots.indexOf(b.parentNode);
        if (k < given || k < 0 || done) return;
        for (var j = pos - 1; j >= k; j--) {
          var x = slots[j].querySelector('.jx-letter');
          if (x) { x.classList.remove('placed'); pool.appendChild(x); }
        }
        pos = k; tap();
        if (guide || miss >= 3) glowNext();
      }
      qa('.jx-letter.drag', api.stage).forEach(function (b) {
        U.draggable(b, { targets: function () { return b.parentNode === pool ? [reihe] : []; }, onDrop: function () { place(b); }, onTap: function () { place(b); } });
      });
      api.stage.querySelector('.jx-legen-ear').addEventListener('click', function () { L.speech.say(word, { slower: true }); });
    },
    help: function (api, stage) {
      var it = api.item;
      if (stage === 1) tip(api, 'legen');
      else if (stage === 2) { api.feedback('Hör gut zu.', { silent: true }); L.speech.sayParts(L.syl.split(fill(it.w)), 550); }
      else if (api.stage._glowNext) { api.stage._glowNext(); api.feedback('Schau, der leuchtende Buchstabe kommt als Nächstes.'); }
    }
  };

  /* ======================================================================
     Rezept – die richtigen Zutaten
     ====================================================================== */
  function bowlSvg() {
    return '<svg viewBox="0 0 160 80" aria-hidden="true" focusable="false"><ellipse cx="80" cy="22" rx="74" ry="14" fill="#e6d6bb" stroke="' + LINE + '" stroke-width="1.5"/>' +
      '<path d="M6 22c4 34 34 52 74 52s70-18 74-52c-6 8-36 14-74 14S12 30 6 22z" fill="#c9a37a" stroke="' + LINE + '" stroke-width="1.5"/>' +
      '<path d="M20 40c14 12 36 18 60 18s46-6 60-18" stroke="#efe2c8" stroke-width="3" fill="none" opacity=".7"/></svg>';
  }
  var rezept = {
    pick: makePick('rezept'),
    label: function (it) { return fill(it.title); },
    render: function (api) {
      var it = api.item; api._typ = 'rezept';
      var things = shuffle(it.things || []);
      var named = api.level < 3;   // Stufe 3: nur Bilder, das Rezept entscheidet
      api.stage.innerHTML =
        '<div class="jx jx-rezept' + (named ? ' named' : '') + '">' +
          '<div class="jx-rezeptkarte"><h3 class="jx-rezept-title">' + txt(it.title) + '</h3>' +
            '<div class="jx-rezept-row"><p class="jx-rezept-text">' + txt(it.text) + '</p>' + ear('jx-rezept-ear', 'Rezept anhören') + '</div></div>' +
          '<div class="jx-kueche">' +
            '<div class="jx-regal">' + things.map(function (t) {
              return '<button type="button" class="jx-zutat drag" data-id="' + esc(t.id) + '" aria-label="' + esc(fill(t.label || t.id)) + '"><span class="jx-zutat-e" aria-hidden="true">' + pic(t.e) + '</span><span class="jx-zutat-l">' + esc(fill(t.label || '')) + '</span></button>';
            }).join('') + '</div>' +
            '<button type="button" class="jx-schuessel" aria-label="Schüssel"><span class="jx-schuessel-in" aria-hidden="true"></span>' + bowlSvg() + '</button>' +
          '</div>' +
          '<p class="jx-hint">Tipp die Sachen an, die wir brauchen. Oder zieh sie in die Schüssel.</p>' +
        '</div>';
      var bowl = api.stage.querySelector('.jx-schuessel'), inside = bowl.querySelector('.jx-schuessel-in');
      var els = qa('.jx-zutat', api.stage), need = [].concat(it.need), got = [], miss = 0, guide = false;
      function glowNext() {
        clearGlow(api.stage);
        var n = els.filter(function (b) { return !b.disabled && need.indexOf(b.dataset.id) >= 0 && got.indexOf(b.dataset.id) < 0; })[0];
        if (n) { n.classList.add('glow'); }
      }
      api.stage._glowNext = function () { guide = true; glowNext(); };
      function put(b) {
        if (b.disabled) return;
        var id = b.dataset.id;
        if (need.indexOf(id) >= 0 && got.indexOf(id) < 0) {
          clearGlow(api.stage);
          got.push(id);
          b.disabled = true; b.setAttribute('aria-disabled', 'true');
          U.flyTo(b, bowl, function () {
            b.classList.add('gone');
            var s = document.createElement('span'); s.className = 'jx-drin'; s.innerHTML = b.querySelector('.jx-zutat-e').innerHTML;
            inside.appendChild(s);
          });
          tap();
          if (got.length >= need.length) {
            setTimeout(function () { api.correct({ el: bowl, say: praise('rezept') }); }, 420);
          } else if (guide || miss >= 3) setTimeout(glowNext, 400);
        } else {
          miss++;
          U.back(b); U.shake(b); U.disable(b);
          api.wrong({ el: b, why: 'Das steht nicht im Rezept. Lies noch einmal.' });
          if (miss >= 3) glowNext();
        }
      }
      els.forEach(function (b) {
        U.draggable(b, { targets: function () { return [bowl]; }, onDrop: function () { put(b); }, onTap: function () { put(b); } });
      });
      bowl.addEventListener('click', function () { api.feedback('Tipp eine Sache an, dann kommt sie in die Schüssel.', { silent: true }); });
      api.stage.querySelector('.jx-rezept-ear').addEventListener('click', function () { api.ear(api.stage.querySelector('.jx-rezept-text'), fill(it.text)); });
    },
    help: function (api, stage) {
      var it = api.item;
      if (stage === 1) tip(api, 'rezept');
      else if (stage === 2) {
        var root = api.stage.querySelector('.jx-rezept');
        if (root) root.classList.add('named');
        var labels = [];
        (it.things || []).forEach(function (t) { if (it.need.indexOf(t.id) >= 0) labels = labels.concat(keyWords(fill(t.label || t.id))); });
        var ok = markWordsIn(api.stage.querySelector('.jx-rezept-text'), labels);
        api.stage.classList.add('syl-on');
        api.feedback(ok ? 'Im Rezept sind die Sachen markiert. Unter den Bildern stehen jetzt die Namen.' : 'Unter den Bildern stehen jetzt die Namen. Lies das Rezept noch einmal.');
      } else if (api.stage._glowNext) { api.stage._glowNext(); api.feedback('Schau, das Leuchtende brauchen wir.'); }
    }
  };

  /* ======================================================================
     Lagewörter – wo ist es?
     ====================================================================== */
  // Lage von obj (o) und ref (r) im Bildchen: x, y in %, s = Größe in em, z = vorne/hinten
  var LAGE = {
    auf: { r: [50, 70, 2.5, 1], o: [50, 30, 1.8, 2] },
    unter: { r: [50, 38, 2.5, 2], o: [50, 74, 1.8, 1] },
    neben: { r: [32, 60, 2.3, 1], o: [72, 60, 1.8, 2] },
    'in': { r: [50, 58, 2.9, 1], o: [50, 60, 1.3, 2] },
    hinter: { r: [44, 62, 2.7, 2], o: [62, 44, 1.6, 1] },
    vor: { r: [50, 42, 2.4, 1], o: [52, 72, 2.0, 2] },
    'über': { r: [50, 78, 2.1, 1], o: [50, 20, 1.7, 2] },
    zwischen: { r: [20, 60, 2.0, 1], r2: [80, 60, 2.0, 1], o: [50, 60, 1.8, 2] }
  };
  function lageHtml(it, prep) {
    var L0 = LAGE[prep] || LAGE.neben;
    function el(p, e, cls) { return '<span class="jx-lage-e ' + cls + '" style="left:' + p[0] + '%;top:' + p[1] + '%;font-size:' + p[2] + 'em;z-index:' + p[3] + '">' + pic(e) + '</span>'; }
    return '<span class="jx-lage" aria-hidden="true"><span class="jx-boden"></span>' + el(L0.r, it.ref.e, 'ref') + (L0.r2 ? el(L0.r2, it.ref.e, 'ref') : '') + el(L0.o, it.obj.e, 'obj') + '</span>';
  }
  var praep = {
    pick: makePick('praep'),
    label: function (it) { return fill(it.s); },
    render: function (api) {
      var it = api.item; api._typ = 'praep';
      var opts = [].concat(it.opts || []);
      if (opts.indexOf(it.ok) < 0) opts.push(it.ok);
      if (api.level === 1 && opts.length > 2) opts = [it.ok].concat(shuffle(opts.filter(function (o) { return o !== it.ok; })).slice(0, 1));
      opts = shuffle(opts);
      api.stage.innerHTML =
        '<div class="jx jx-praep">' +
          '<div class="statement-row"><p class="statement jx-s">' + txt(it.s) + '</p>' + ear('', 'Satz anhören') + '</div>' +
          '<div class="jx-pics n' + opts.length + '">' + opts.map(function (o, k) {
            return '<button type="button" class="jx-pic jx-lage-btn" data-p="' + esc(o) + '" aria-label="Bild ' + (k + 1) + '">' + lageHtml(it, o) + '</button>';
          }).join('') + '</div>' +
        '</div>';
      var sent = api.stage.querySelector('.jx-s');
      api.stage.querySelector('.ear-mini').addEventListener('click', function () { api.ear(sent, fill(it.s)); });
      var btns = qa('.jx-pic', api.stage);
      api.stage._isOk = function (b) { return b.dataset.p === it.ok; };
      wireChoice(api, btns, api.stage._isOk, function (b) {
        api.correct({ el: b, say: praise('praep') + ' ' + fill(it.s), show: fill(it.s) });
      }, 'Lies noch einmal genau: Wo ist es?');
    },
    help: function (api, stage) {
      var it = api.item, btns = qa('.jx-pic', api.stage);
      if (stage === 1) tip(api, 'praep');
      else if (stage === 2) {
        markWordsIn(api.stage.querySelector('.jx-s'), [it.ok]);
        qa('.jx-s .w', api.stage).forEach(function (w) { if (norm(w.dataset.w) === norm(it.ok)) w.classList.add('hl'); });
        dropOneWrong(btns, api.stage._isOk);
        api.feedback('Schau auf das markierte Wort: ' + it.ok + '.');
      } else { showRight(api, btns, api.stage._isOk); api.feedback('Schau, das leuchtende Bild zeigt es.'); }
    }
  };

  /* ======================================================================
     Wortbild – welches Wort ist richtig geschrieben?
     ====================================================================== */
  function diffMark(w, ok) {
    var a = String(w), b = String(ok), s = 0, e = 0;
    while (s < a.length && s < b.length && a[s] === b[s]) s++;
    while (e < a.length - s && e < b.length - s && a[a.length - 1 - e] === b[b.length - 1 - e]) e++;
    var mid = a.slice(s, a.length - e) || (a.length < b.length ? '' : '');
    return '<span class="w" data-w="' + esc(a) + '">' + esc(a.slice(0, s)) + (mid ? '<mark class="diff">' + esc(mid) + '</mark>' : '<mark class="diff jx-gap">&#8202;</mark>') + esc(a.slice(a.length - e)) + '</span>';
  }
  var wortbild = {
    pick: makePick('wortbild'),
    label: function (it) { return L.syl.clean(fill(it.w)); },
    render: function (api) {
      var it = api.item; api._typ = 'wortbild';
      var w = String(it.w), opts = [].concat(it.opts || []).map(String);
      if (opts.indexOf(w) < 0) opts.push(w);
      if (api.level === 1 && opts.length > 2) opts = [w].concat(shuffle(opts.filter(function (o) { return o !== w; })).slice(0, 1));
      opts = shuffle(opts);
      api.stage.innerHTML =
        '<div class="jx jx-wortbild">' +
          '<div class="jx-wb-top">' + (it.e ? '<div class="pic jx-wb-pic" aria-hidden="true"><span>' + pic(it.e) + '</span></div>' : '') +
            ear('jx-wb-ear', 'Wort anhören') + '</div>' +
          '<div class="jx-wb-opts">' + opts.map(function (o) {
            return '<button type="button" class="card word-card jx-wb" data-w="' + esc(o) + '">' + L.syl.wordHtml(o) + '</button>';
          }).join('') + '</div>' +
        '</div>';
      api.stage.querySelector('.jx-wb-ear').addEventListener('click', function () { L.speech.say(L.syl.clean(w)); });
      var btns = qa('.jx-wb', api.stage);
      api.stage._isOk = function (b) { return b.dataset.w === w; };
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (!b.disabled && !api.stage._isOk(b)) setTimeout(function () { b.innerHTML = diffMark(b.dataset.w, L.syl.clean(w)); }, 10);
        });
      });
      wireChoice(api, btns, api.stage._isOk, function (b) {
        api.correct({ el: b, say: praise('wortbild') + ' ' + L.syl.clean(w) + '.', show: L.syl.clean(w) });
      }, 'Schau dir jeden Buchstaben genau an.');
    },
    help: function (api, stage) {
      var btns = qa('.jx-wb', api.stage);
      if (stage === 1) tip(api, 'wortbild');
      else if (stage === 2) {
        dropOneWrong(btns, api.stage._isOk);
        api.stage.classList.add('syl-on');
        api.feedback('Ein Wort ist sicher falsch. Lies die anderen Silbe für Silbe.');
      } else { showRight(api, btns, api.stage._isOk); api.feedback('Schau, das leuchtende Wort ist richtig geschrieben.'); }
    }
  };

  /* ---------- Anmelden ---------- */
  L.ex.bild = bild; L.ex.raetsel = raetsel; L.ex.vers = vers; L.ex.sortier = sortier;
  L.ex.paare = paare; L.ex.brief = brief; L.ex.schlange = schlange; L.ex.malen = malen;
  L.ex.legen = legen; L.ex.rezept = rezept; L.ex.praep = praep; L.ex.wortbild = wortbild;
})(window.L = window.L || {});
