/* Lieschen – die Übungsformen des Handwerkertals.
 * silben, blitz, kompo, luecke, puzzle, treppe, tu, wer, wfrage, folge, echo, spur
 * Aufbau wie js/exercises.js: L.ex[typ] = { pick(level, placeId), render(api), help(api, stufe), label(item) }.
 * Daten: L.content[typ] (Liste). Einträge mit `place` gelten nur für diesen Ort.
 * Grundregel: erst selbst lesen, die Stimme ist Hilfe (Ohr-Knöpfe, Wörter antippen).
 */
(function (L) {
  'use strict';

  var U = L.ex.util;
  var C = function () { return L.content; };
  var esc = U.esc, icon = U.icon, shuffle = U.shuffle, rand = U.rand;
  function qa(sel, el) { return [].slice.call(el.querySelectorAll(sel)); }

  /* ---------- Gemeinsames ---------- */
  var TIPS = {
    silben: 'Sprich die Silben leise. Welche Silbe hörst du zuerst?',
    blitz: 'Schau dir den Anfang und das Ende vom Wort genau an.',
    kompo: 'Lange Wörter sind aus kurzen Wörtern gebaut. Welches Wort kommt zuerst?',
    luecke: 'Lies den ganzen Satz. Welches Wort passt in die Lücke?',
    puzzle: 'Ein Satz fängt groß an und hört mit einem Punkt auf.',
    treppe: 'Lies jede Stufe langsam. Bei jeder Stufe kommt etwas Neues dazu.',
    tu: 'Lies den Auftrag Wort für Wort. Was sollst du tun?',
    wer: 'Lies den Satz vor dem markierten Wort noch einmal.',
    wfrage: 'Lies die Frage. Dann such die Antwort im Text.',
    folge: 'Was passiert zuerst? Was passiert danach?',
    echo: 'Lies selbst, ganz in Ruhe. Zuhören darfst du vorher auch.',
    spur: 'Fang beim grünen Punkt an und fahr langsam mit dem Finger.'
  };
  var PRAISE = {
    silben: ['Richtig zusammengesetzt.', 'Silbe für Silbe – genau!', 'Schön gebaut.'],
    blitz: ['Gut geschaut!', 'Du hast genau hingesehen.', 'Richtig erkannt.'],
    kompo: ['Gut gebaut!', 'Zwei Wörter, ein neues Wort.', 'Richtig zusammengesetzt.'],
    luecke: ['Das passt!', 'Genau gelesen.', 'Richtig überlegt.'],
    puzzle: ['Der Satz stimmt.', 'Schön gelegt.', 'Richtig gebaut.'],
    treppe: ['Gut gelesen und gut überlegt.', 'Genau so ist es.', 'Richtig.'],
    tu: ['Genau so!', 'Gut gelesen und gemacht.', 'Richtig.'],
    wer: ['Genau.', 'Gut aufgepasst.', 'Richtig gelesen.'],
    wfrage: ['Gefunden!', 'Gut gesucht.', 'Richtig, da steht es.'],
    folge: ['Die Reihenfolge stimmt.', 'Gut überlegt.', 'Genau so geht es.'],
    echo: ['Schön gelesen.'],
    spur: ['Schön!']
  };
  function tipOf(typ, item) {
    if (item && typeof item.tip === 'string' && item.tip) return item.tip;   // eigener Tipp eines Eintrags (z. B. Zaunkönig)
    var t = C().tasks && C().tasks[typ]; return (t && t.tip) || TIPS[typ];
  }
  function praise(typ) { var p = C().praise && C().praise[typ]; return rand(p && p.length ? p : PRAISE[typ]); }
  function sayOf(text) { return String(text).replace(/\bie\b/g, 'i e').replace(/\bei\b/g, 'e i'); }
  function tip(api, typ) { var t = tipOf(typ, api.item); api.feedback(t, { say: sayOf(t) }); }

  /* Eigene kleine Bilder für Dinge, die es als Emoji nicht gibt oder erst ab iOS 14 (Krug, Topf, Ton, Ofen …).
     In den Inhalten: e: 'svg:krug'. Alles andere ist ein Emoji (nur bis Unicode 12, also iOS 13). */
  var ICONS = {
    krug: '<path d="M24 10h16v7c7 5 11 13 11 23 0 12-8 18-19 18S13 52 13 40c0-10 4-18 11-23z" fill="#b0643c"/><path d="M50 24c9 0 9 18 0 18" fill="none" stroke="#8a4a2c" stroke-width="4" stroke-linecap="round"/><path d="M22 10h20" stroke="#8a4a2c" stroke-width="4" stroke-linecap="round"/><path d="M17 38h30" stroke="#e6b48a" stroke-width="3" opacity=".7"/>',
    topf: '<path d="M10 24h44v24c0 6-4 10-10 10H20c-6 0-10-4-10-10z" fill="#8d5a3d"/><rect x="7" y="20" width="50" height="7" rx="3.5" fill="#6f4430"/><path d="M10 31H3M54 31h7" stroke="#6f4430" stroke-width="5" stroke-linecap="round"/><path d="M15 40h34" stroke="#c99470" stroke-width="3" opacity=".6"/>',
    schale: '<path d="M5 30h54c0 14-12 24-27 24S5 44 5 30z" fill="#c47a4a"/><ellipse cx="32" cy="30" rx="27" ry="6" fill="#e0a070"/><ellipse cx="32" cy="30" rx="21" ry="3.5" fill="#9c5a34"/><rect x="24" y="53" width="16" height="4" rx="2" fill="#9c5a34"/>',
    kanne: '<ellipse cx="30" cy="40" rx="19" ry="16" fill="#5d7fa8"/><path d="M47 36c7-2 10-10 13-14" fill="none" stroke="#4a6890" stroke-width="5" stroke-linecap="round"/><path d="M12 30c-9 2-9 18 1 19" fill="none" stroke="#4a6890" stroke-width="4" stroke-linecap="round"/><path d="M18 26c4-5 20-5 24 0z" fill="#4a6890"/><circle cx="30" cy="20" r="3.5" fill="#4a6890"/><path d="M16 42h28" stroke="#bcd0e6" stroke-width="3" opacity=".7"/>',
    ton: '<path d="M10 46c-4-10 5-20 16-20 5-9 20-8 23 2 9 2 11 14 3 20-9 7-36 7-42-2z" fill="#9a6a4a"/><path d="M22 34c4-3 9-3 12 0M38 30c3 0 6 2 7 5" fill="none" stroke="#c4946c" stroke-width="2.5" stroke-linecap="round"/>',
    ofen: '<path d="M7 58V34C7 19 18 8 32 8s25 11 25 26v24z" fill="#a8553f"/><path d="M7 58h50" stroke="#7a3a26" stroke-width="4"/><path d="M20 58V42c0-7 5-12 12-12s12 5 12 12v16z" fill="#3a2a22"/><path d="M32 56c-7 0-9-6-5-12 1 3 3 4 4 3-1-5 2-9 6-11-1 5 5 8 4 14-1 4-4 6-9 6z" fill="#f0a030"/><path d="M14 30h8M42 22h8M24 18h6" stroke="#c97a5c" stroke-width="2.5"/>',
    stein: '<path d="M7 46c0-12 11-22 25-22s26 8 26 21c0 9-9 13-25 13S7 55 7 46z" fill="#8f8f88"/><path d="M18 36c4-4 10-5 15-4" fill="none" stroke="#c4c4bc" stroke-width="3" stroke-linecap="round"/>',
    holz: '<rect x="6" y="24" width="46" height="20" rx="4" fill="#8d5a3d"/><path d="M10 30h30M14 38h26" stroke="#6f4430" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="52" cy="34" rx="7" ry="10" fill="#d9a46c"/><ellipse cx="52" cy="34" rx="3.5" ry="5" fill="none" stroke="#a8743f" stroke-width="2"/>'
  };
  function pic(e) {
    var m = /^svg:([a-z]+)$/.exec(String(e || ''));
    if (m && ICONS[m[1]]) return '<svg class="tal-svg" viewBox="0 0 64 64" aria-hidden="true" focusable="false">' + ICONS[m[1]] + '</svg>';
    return esc(e || '');
  }

  // Einträge für diesen Ort und Einträge ohne place; fremde Orte nie (U.byLevel zieht die eigenen zuerst)
  function poolOf(typ, placeId) {
    return (C()[typ] || []).filter(function (x) { return !x.place || x.place === placeId; });
  }
  // Gemeinsames pick: Stufe beachten, Wiederholungskiste dazumischen
  function makePick(typ, map) {
    function fresh(x, level) {
      var it = {};
      Object.keys(x).forEach(function (k) { it[k] = x[k]; });
      it.key = typ + ':' + x.id;
      return map ? map(it, level) : it;
    }
    return function (level, placeId) {
      var t = C().tasks && C().tasks[typ];
      var n = (t && t.n) || 6;
      var pool = poolOf(typ, placeId);
      var items = U.byLevel(pool, level, n, placeId).slice(0, n).map(function (x) { return fresh(x, level); });
      // Kisten-Einträge immer frisch aus den Inhalten holen (Korrekturen kommen an, Unbekanntes fällt weg)
      return U.withBox(placeId, items, n, function (it) { return it.key; }, typ, function (key) {
        var id = String(key).slice(typ.length + 1);
        var x = pool.filter(function (y) { return y.id === id; })[0];
        return x ? fresh(x, level) : null;
      });
    };
  }
  // Vergleich ohne Satzzeichen, Groß/klein egal
  function norm(s) { return L.syl.clean(String(s)).toLowerCase().replace(/[^a-zäöüß0-9 ]/g, '').replace(/\s+/g, ' ').trim(); }
  function sentences(text) { return L.ui && L.ui.sentencesOf ? L.ui.sentencesOf(text) : (text.match(/[^.!?]+[.!?]+[“"]?/g) || [text]); }
  function ear(cls, label) { return '<button type="button" class="ear-mini' + (cls ? ' ' + cls : '') + '" aria-label="' + esc(label || 'Anhören') + '">' + icon('ohr') + '</button>'; }
  function clearGlow(root) { qa('.glow', root).forEach(function (g) { g.classList.remove('glow'); }); }
  // Wörter in einem Bereich markieren, deren Form zu einem der Stichwörter passt
  function markWordsIn(el, keys) {
    var ks = keys.map(norm).filter(function (k) { return k.length > 1; });
    var hitAny = false;
    qa('.w', el).forEach(function (w) {
      var t = norm(w.dataset.w || w.textContent);
      if (ks.some(function (k) { return k === t || (t.length > 3 && k.length > 3 && (k.indexOf(t) === 0 || t.indexOf(k) === 0 || (t.length > 4 && k.length > 4 && t.slice(0, 5) === k.slice(0, 5)))); })) { w.classList.add('hl'); hitAny = true; }
    });
    return hitAny;
  }
  var ARTICLES = ['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'mit', 'auf', 'in', 'im'];
  function keyWords(label) { return String(label || '').split(/\s+/).filter(function (w) { return w && ARTICLES.indexOf(w.toLowerCase()) < 0; }); }

  /* ======================================================================
     Baukasten: Teile in der richtigen Reihenfolge legen
     (silben, kompo, puzzle, folge)
     o: { seq, decoys, html(t), kind: 'row'|'col'|'word', top, onDone(), readLabel }
     ====================================================================== */
  function build(api, o) {
    var seq = o.seq, given = api.level === 1 && seq.length > 1 ? 1 : 0;
    // weitere gültige Reihenfolgen (z. B. Satzpuzzle mit alt: [[…]]); nur solche mit denselben Teilen zählen
    var key = function (a) { return a.slice().sort().join('\u0001'); };
    var seqs = [seq].concat((o.alt || []).filter(function (a) { return Array.isArray(a) && a.length === seq.length && key(a) === key(seq) && (!given || a[0] === seq[0]); }));
    var got = given ? [seq[0]] : [];
    function okSeqs() { return seqs.filter(function (s) { return got.every(function (t, k) { return s[k] === t; }); }); }
    var pieces = seq.map(function (t, i) { return { t: t, i: i }; }).concat((o.decoys || []).map(function (t) { return { t: t, i: -1 }; }));
    var loose = pieces.filter(function (p) { return p.i !== 0 || !given; });
    var order = shuffle(loose);
    // nicht schon fertig gemischt anbieten
    for (var tries = 0; tries < 6 && order.length > 1 && order.every(function (p, k) { return k === 0 || p.i === -1 || order[k - 1].i < p.i; }); tries++) order = shuffle(loose);
    var piece = function (p) {
      return '<button type="button" class="bau-piece drag" data-i="' + p.i + '" data-t="' + esc(p.t) + '">' + o.html(p.t) + '</button>';
    };
    api.stage.innerHTML =
      '<div class="bau bau-' + o.kind + '">' + (o.top || '') +
        '<div class="bau-tray" aria-label="Hier ablegen">' + seq.map(function (_, i) {
          return '<span class="bau-slot" data-n="' + (i + 1) + '">' + (i === 0 && given ? piece(pieces[0]) : '') + '</span>';
        }).join('') + '</div>' +
        '<div class="bau-poolrow"><div class="bau-pool">' + order.map(piece).join('') + '</div>' +
        ear('bau-ear', o.readLabel || 'Teile vorlesen') + '</div>' +
      '</div>';
    var root = api.stage.querySelector('.bau');
    var tray = root.querySelector('.bau-tray'), pool = root.querySelector('.bau-pool');
    var slots = qa('.bau-slot', tray);
    var pos = given, miss = 0, done = false;
    if (given) { var g0 = slots[0].firstElementChild; g0.classList.add('placed', 'given'); g0.disabled = true; g0.setAttribute('aria-disabled', 'true'); }

    function poolPieces() { return qa('.bau-piece', pool); }
    function nextRight() {
      var want = (okSeqs()[0] || seq)[pos];
      return poolPieces().filter(function (b) { return b.dataset.t === want; })[0];
    }
    var lastPlaced = 0;
    function glowNext() { clearGlow(root); var n = nextRight(); if (n) n.classList.add('glow'); }
    function place(b) {
      if (done || b.disabled) return;
      var now = Date.now();
      // Doppeltipp: ein gerade gelegtes Teil nicht gleich wieder zurücknehmen,
      // und kurz nach dem Legen keinen Tipp auf das nachgerutschte Teil werten
      if (b.parentNode !== pool) { if (now - (b._placedAt || 0) >= 400) unplace(b); return; }
      if (now - lastPlaced < 300) { b.style.transform = ''; return; }
      b.style.transform = '';
      var fit = okSeqs().filter(function (s) { return s[pos] === b.dataset.t; });
      if (fit.length) {
        clearGlow(root);
        got.push(b.dataset.t);
        slots[pos].appendChild(b);
        b._placedAt = lastPlaced = now;
        b.classList.add('placed');
        L.speech.sound.tap();
        pos++;
        if (pos >= seq.length) {
          done = true;
          poolPieces().forEach(function (x) { x.classList.add('fade'); });
          root.classList.add('done');
          o.onDone(b);
        } else if (miss >= 3) glowNext();
      } else {
        miss++;
        U.back(b); U.shake(b);
        api.wrong({ el: b });
        if (miss >= 3) glowNext();
      }
    }
    // gelegtes Teil antippen: es und alle Teile dahinter kommen zurück
    function unplace(b) {
      var k = slots.indexOf(b.parentNode);
      if (k < given || k < 0) return;
      for (var j = pos - 1; j >= k; j--) {
        var x = slots[j].firstElementChild;
        if (x) { x.classList.remove('placed'); pool.appendChild(x); }
      }
      pos = k; got = got.slice(0, k);
      L.speech.sound.tap();
      if (miss >= 3) glowNext();
    }
    qa('.bau-piece', root).forEach(function (b) {
      if (b.classList.contains('given')) return;
      U.draggable(b, {
        targets: function () { return b.parentNode === pool ? [tray] : []; },
        onDrop: function () { place(b); },
        onTap: function () { place(b); },
        // lange drücken: nur diese Karte vorlesen (Einzelwort-Hilfe, denn Antippen legt die Karte)
        onLong: function () { L.speech.say(o.speak ? o.speak(b.dataset.t) : L.syl.clean(b.dataset.t)); }
      });
    });
    // Ohr: liest die noch losen Teile nacheinander vor und zeigt, welches gerade dran ist
    root.querySelector('.bau-ear').addEventListener('click', function () {
      var list = poolPieces().filter(function (b) { return !b.classList.contains('fade'); });
      if (!list.length) list = qa('.bau-piece', tray);
      L.speech.sayList(list.map(function (b) { return o.speak ? o.speak(b.dataset.t) : b.dataset.t; }), function (k) {
        list.forEach(function (b, j) { b.classList.toggle('reading', j === k); });
      });
    });
    return { glowNext: glowNext, root: root, pool: pool, tray: tray };
  }
  var LONG_HINT = ' Halte eine Karte lange gedrückt, dann lese ich sie dir vor.';
  function buildHelp3(api) {
    var b = api.stage._bau;
    if (b) { b.glowNext(); api.feedback('Schau, das Leuchtende kommt als Nächstes.'); }
  }

  /* ======================================================================
     Schäferei – Silben-Baukasten
     ====================================================================== */
  var silben = {
    pick: makePick('silben'),
    label: function (it) { return L.syl.clean(it.w); },
    render: function (api) {
      var it = api.item, parts = L.syl.split(it.w), word = L.syl.clean(it.w);
      var decoys = api.level >= 3 && it.decoy ? [].concat(it.decoy) : [];
      api.stage._bau = build(api, {
        seq: parts, decoys: decoys, kind: 'word',
        html: function (t) { return '<span class="syl-card">' + esc(t) + '</span>'; },
        top: it.e ? '<div class="pic tal-pic" aria-hidden="true"><span>' + pic(it.e) + '</span></div>' : '',
        readLabel: 'Silben vorlesen',
        onDone: function () {
          var tray = api.stage.querySelector('.bau-tray');
          tray.insertAdjacentHTML('afterend', '<p class="bau-result">' + L.syl.wordHtml(it.w, 'syl-show') + '</p>');
          api.correct({ el: tray, say: praise('silben') + ' ' + word + '.', show: word + '.' });
        }
      });
    },
    help: function (api, stage) {
      var it = api.item;
      if (stage === 1) tip(api, 'silben');
      else if (stage === 2) { api.feedback('Hör die Silben.', { silent: true }); L.speech.sayParts(L.syl.split(it.w), 500); }
      else buildHelp3(api);
    }
  };

  /* ======================================================================
     Schäferei – Blitzwort
     ====================================================================== */
  var BLITZ_MS = { 1: 2500, 2: 1800, 3: 1300 };
  var blitz = {
    pick: makePick('blitz'),
    label: function (it) { return L.syl.clean(it.w); },
    render: function (api) {
      var it = api.item, word = L.syl.clean(it.w);
      var opts = shuffle([it.w].concat(it.no || []));
      api.stage.innerHTML =
        '<div class="blitz">' +
          '<div class="blitz-card" aria-live="polite"><span class="blitz-word" hidden>' + L.syl.wordHtml(it.w) + '</span>' +
          '<span class="blitz-wait" aria-hidden="true">' + icon('lupe') + '</span></div>' +
          '<button type="button" class="btn primary blitz-show">' + icon('play') + '<span>Zeig mir das Wort</span></button>' +
          '<div class="blitz-opts is-hidden">' + opts.map(function (w) {
            return '<button type="button" class="card word-card blitz-opt" data-w="' + esc(L.syl.clean(w)) + '">' + L.syl.wordHtml(w) + '</button>';
          }).join('') + '</div>' +
        '</div>';
      var root = api.stage.querySelector('.blitz');
      var wEl = root.querySelector('.blitz-word'), wait = root.querySelector('.blitz-wait');
      var showBtn = root.querySelector('.blitz-show'), optBox = root.querySelector('.blitz-opts');
      var btns = qa('.blitz-opt', root);
      var timer = null, extra = 0, stay = false;
      var base = (BLITZ_MS[api.level] || 2500) * (L.store.get().settings.blitzSlow ? 1.6 : 1);
      if (api.memo.blitzMiss) extra = Math.round(base * 0.5);   // nach einem Fehler in dieser Runde bleibt es länger stehen
      function show() {
        clearTimeout(timer);
        wEl.hidden = false; wait.hidden = true;
        optBox.classList.add('is-hidden');
        showBtn.disabled = true;
        timer = setTimeout(function () {
          if (stay) return;
          wEl.hidden = true; wait.hidden = false;
          optBox.classList.remove('is-hidden');
          showBtn.disabled = false;
          showBtn.querySelector('span').textContent = 'Noch einmal zeigen';
          showBtn.classList.remove('primary'); showBtn.classList.add('soft');
        }, base + extra);
      }
      root._show = function (ms, keep) {
        extra = Math.max(extra, ms || 0);
        if (keep) { stay = true; clearTimeout(timer); wEl.hidden = false; wait.hidden = true; optBox.classList.remove('is-hidden'); showBtn.disabled = true; return; }
        show();
      };
      showBtn.addEventListener('click', show);
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled || optBox.classList.contains('is-hidden')) return;
          if (b.dataset.w === word) {
            b.classList.add('right');
            wEl.hidden = false; wait.hidden = true;
            api.correct({ el: b, say: praise('blitz') + ' ' + word + '.', show: word + '.' });
          } else {
            U.disable(b); U.shake(b);
            api.memo.blitzMiss = true;
            extra = Math.max(extra, Math.round(base * 0.5));
            api.wrong({ el: b });
            U.glowLast(btns);
          }
        });
      });
    },
    help: function (api, stage) {
      var root = api.stage.querySelector('.blitz');
      if (stage === 1) tip(api, 'blitz');
      else if (stage === 2) {
        api.stage.classList.add('syl-on');
        if (root) root._show(1500);
        api.feedback('Ich zeige es dir länger. Die Farben zeigen die Silben.');
      } else {
        api.stage.classList.add('syl-on');
        if (root) root._show(0, true);
        api.feedback('Jetzt bleibt das Wort stehen. Such das gleiche Wort unten.');
      }
    }
  };

  /* ======================================================================
     Korbmacherei – Wörter-Werkstatt (Komposita)
     ====================================================================== */
  var kompo = {
    pick: makePick('kompo'),
    label: function (it) { return L.syl.clean(it.w || it.parts.join('')); },
    render: function (api) {
      var it = api.item, word = L.syl.clean(it.w || it.parts.join(''));
      var decoys = api.level >= 2 && it.decoy ? [].concat(it.decoy) : [];
      api.stage._bau = build(api, {
        seq: it.parts, decoys: decoys, kind: 'word',
        html: function (t) { return L.syl.wordHtml(t); },
        top: it.e ? '<div class="pic tal-pic" aria-hidden="true"><span>' + pic(it.e) + '</span></div>' : '',
        readLabel: 'Wortteile vorlesen',
        onDone: function () {
          var tray = api.stage.querySelector('.bau-tray');
          tray.insertAdjacentHTML('afterend', '<p class="bau-result">' + L.syl.wordHtml(it.w || word, 'syl-show') + '</p>');
          api.correct({ el: tray, say: praise('kompo') + ' ' + it.parts.join(' und ') + ' gibt ' + word + '.', show: it.parts.join(' + ') + ' = ' + word });
        }
      });
    },
    help: function (api, stage) {
      var it = api.item;
      if (stage === 1) tip(api, 'kompo');
      else if (stage === 2) { api.feedback('Hör gut zu.' + LONG_HINT, { silent: true }); L.speech.sayParts(it.parts, 600); }
      else buildHelp3(api);
    }
  };

  /* ======================================================================
     Korbmacherei – Lückensatz
     ====================================================================== */
  var luecke = {
    pick: makePick('luecke'),
    label: function (it) { return it.s.replace('_', it.ok); },
    render: function (api) {
      var it = api.item, i = it.s.indexOf('_');
      var before = it.s.slice(0, i), after = it.s.slice(i + 1);
      var opts = shuffle([it.ok].concat(it.no || []));
      api.stage.innerHTML =
        '<div class="luecke">' +
          '<div class="statement-row"><p class="gap-sentence luecke-s">' + L.syl.textHtml(before) +
            '<span class="slot luecke-slot" aria-label="Lücke">&#8199;&#8199;&#8199;</span>' + L.syl.textHtml(after) + '</p>' +
            ear('', 'Satz anhören') + '</div>' +
          '<div class="tal-opts">' + opts.map(function (w) {
            return '<button type="button" class="card word-card tal-opt drag" data-w="' + esc(w) + '">' + L.syl.textHtml(w) + '</button>';
          }).join('') + '</div>' +
        '</div>';
      var slot = api.stage.querySelector('.luecke-slot'), sent = api.stage.querySelector('.luecke-s');
      var btns = qa('.tal-opt', api.stage);
      function choose(b) {
        if (b.disabled) { U.back(b); return; }
        if (b.dataset.w === it.ok) {
          b.style.transform = '';
          slot.textContent = it.ok; slot.classList.add('filled');
          b.classList.add('right');
          btns.forEach(function (x) { if (x !== b) x.classList.add('fade'); });
          api.correct({ el: b, say: praise('luecke') + ' ' + it.s.replace('_', it.ok) });
        } else {
          U.back(b); U.shake(b); U.disable(b);
          api.wrong({ el: b });
          U.glowLast(btns);
        }
      }
      btns.forEach(function (b) {
        U.draggable(b, { targets: function () { return [slot]; }, onDrop: function () { choose(b); }, onTap: function () { choose(b); },
          onLong: function () { L.speech.say(b.dataset.w); } });
      });
      api.stage.querySelector('.ear-mini').addEventListener('click', function () { api.ear(sent, it.s.replace('_', ' … ')); });
    },
    help: function (api, stage) {
      var btns = qa('.tal-opt', api.stage), it = api.item;
      var wrong = btns.filter(function (b) { return !b.disabled && b.dataset.w !== it.ok; });
      if (stage === 1) tip(api, 'luecke');
      else if (stage === 2) {
        if (wrong.length > 1) U.disable(wrong[0]);
        api.stage.classList.add('syl-on');
        api.feedback('Ein Wort passt sicher nicht. Lies die anderen in Ruhe.' + LONG_HINT.replace('Karte', 'Wortkarte'));
      } else {
        wrong.forEach(U.disable); U.glowLast(btns);
        api.feedback('Lies den Satz mit dem leuchtenden Wort.');
      }
    }
  };

  /* ======================================================================
     Weberei – Satzpuzzle
     ====================================================================== */
  function chunksOf(it) { return it.chunks && it.chunks.length ? it.chunks.slice() : it.s.split(/\s+/); }
  var puzzle = {
    pick: makePick('puzzle'),
    label: function (it) { return it.s; },
    render: function (api) {
      var it = api.item;
      api.stage._bau = build(api, {
        seq: chunksOf(it), alt: it.alt, kind: 'row',
        html: function (t) { return L.syl.textHtml(t); },
        readLabel: 'Wortkarten vorlesen',
        onDone: function () { api.correct({ el: api.stage.querySelector('.bau-tray'), say: praise('puzzle') + ' ' + it.s, show: it.s }); }
      });
    },
    help: function (api, stage) {
      if (stage === 1) tip(api, 'puzzle');
      else if (stage === 2) {
        var seq = chunksOf(api.item), last = seq[seq.length - 1];
        qa('.bau-pool .bau-piece', api.stage).forEach(function (b) {
          if (b.dataset.t === seq[0] || b.dataset.t === last) b.classList.add('hint');
        });
        api.stage.classList.add('syl-on');
        api.feedback('Schau auf die hellen Karten: Eine kommt an den Anfang, die mit dem Punkt ans Ende.' + LONG_HINT);
      } else buildHelp3(api);
    }
  };

  /* ======================================================================
     Imkerei – Was kommt zuerst?
     ====================================================================== */
  var TIMEWORDS = ['zuerst', 'dann', 'danach', 'später', 'zuletzt', 'schluss', 'ende', 'endlich', 'morgens', 'abends', 'nachher', 'vorher', 'anfang', 'erst'];
  var folge = {
    pick: makePick('folge'),
    label: function (it) { return it.steps.join(' '); },
    render: function (api) {
      var it = api.item;
      api.stage._bau = build(api, {
        seq: it.steps, kind: 'col',
        html: function (t) { return '<span class="sent-text">' + L.syl.textHtml(t) + '</span>'; },
        readLabel: 'Sätze vorlesen',
        onDone: function () { api.correct({ el: api.stage.querySelector('.bau-tray'), say: praise('folge') }); }
      });
    },
    help: function (api, stage) {
      if (stage === 1) tip(api, 'folge');
      else if (stage === 2) {
        var any = false;
        qa('.bau-piece', api.stage).forEach(function (b) {
          qa('.w', b).forEach(function (w) {
            var t = norm(w.dataset.w);
            if (TIMEWORDS.indexOf(t) >= 0) { w.classList.add('hl'); any = true; }
          });
        });
        api.stage.classList.add('syl-on');
        api.feedback((any ? 'Schau auf die markierten Wörter. Sie verraten die Reihenfolge.' : 'Stell dir vor, wie es wirklich passiert. Was muss zuerst geschehen?') + LONG_HINT);
      } else buildHelp3(api);
    }
  };

  /* ======================================================================
     Weberei – Satztreppe
     ====================================================================== */
  function newWordIdx(prev, cur) {
    var have = {};
    (prev ? prev.split(/\s+/) : []).forEach(function (w) { var k = norm(w); have[k] = (have[k] || 0) + 1; });
    var out = [];
    cur.split(/\s+/).forEach(function (w, i) { var k = norm(w); if (have[k]) have[k]--; else out.push(i); });
    return out;
  }
  var treppe = {
    pick: makePick('treppe'),
    label: function (it) { return it.steps[it.steps.length - 1]; },
    render: function (api) {
      var it = api.item, steps = it.steps;
      api.stage.innerHTML =
        '<div class="treppe">' +
          '<ol class="treppe-steps">' + steps.map(function (s, i) {
            var html = i ? U.markWords(s, newWordIdx(steps[i - 1], s)).replace(/<mark class="diff">/g, '<mark class="neu">') : L.syl.textHtml(s);
            return '<li class="treppe-step" style="--i:' + i + '"' + (i ? ' hidden' : '') + '><p class="treppe-s">' + html + '</p>' + ear('', 'Stufe anhören') + '</li>';
          }).join('') + '</ol>' +
          '<button type="button" class="btn primary treppe-next">' + icon('play') + '<span>Weiter lesen</span></button>' +
          '<div class="treppe-check rf" hidden>' +
            '<p class="treppe-q">Stimmt das?</p>' +
            '<div class="statement-row"><p class="statement">' + L.syl.textHtml(it.check.s) + '</p>' + ear('check-ear', 'Satz anhören') + '</div>' +
            '<div class="rf-buttons">' +
              '<button type="button" class="rf-btn yes" data-v="1">' + icon('haken') + '<span>Stimmt</span></button>' +
              '<button type="button" class="rf-btn no" data-v="0">' + icon('schliessen') + '<span>Quatsch</span></button>' +
            '</div></div>' +
        '</div>';
      var root = api.stage.querySelector('.treppe');
      var lis = qa('.treppe-step', root), nextBtn = root.querySelector('.treppe-next'), check = root.querySelector('.treppe-check');
      var shown = 1;
      function reveal(n) {
        shown = Math.min(n, steps.length);
        lis.forEach(function (li, i) { li.hidden = i >= shown; });
        if (shown >= steps.length) {
          nextBtn.querySelector('span').textContent = 'Zur Frage';
        }
      }
      root._reveal = function (all) { reveal(steps.length); if (all) { nextBtn.hidden = true; check.hidden = false; } };
      nextBtn.addEventListener('click', function () {
        if (shown < steps.length) { reveal(shown + 1); L.speech.sound.tap(); var li = lis[shown - 1]; if (li.scrollIntoView) li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; }
        nextBtn.hidden = true; check.hidden = false;
        if (check.scrollIntoView) check.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      });
      lis.forEach(function (li, i) {
        li.querySelector('.ear-mini').addEventListener('click', function () { api.ear(li.querySelector('.treppe-s'), steps[i]); });
      });
      root.querySelector('.check-ear').addEventListener('click', function () { api.ear(check.querySelector('.statement'), it.check.s); });
      var btns = qa('.rf-btn', check);
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          if ((b.dataset.v === '1') === !!it.check.r) {
            b.classList.add('right');
            api.correct({ el: b, say: praise('treppe') + (it.check.r ? '' : ' ' + steps[steps.length - 1]) });
          } else {
            U.disable(b); U.shake(b);
            api.wrong({ el: b, binary: true, why: 'Lies die letzte Stufe noch einmal.' });
            U.glowLast(btns);
          }
        });
      });
    },
    help: function (api, stage) {
      var root = api.stage.querySelector('.treppe'), it = api.item, last = it.steps[it.steps.length - 1];
      if (stage === 1) tip(api, 'treppe');
      else if (stage === 2) {
        if (root) root._reveal(false);
        api.stage.classList.add('syl-on');
        api.feedback('Die neuen Wörter sind markiert. Lies die letzte Stufe noch einmal.');
      } else {
        if (root) root._reveal(true);
        var st = api.stage.querySelector('.treppe-check .statement');
        if (st) st.innerHTML = U.markWords(it.check.s, newWordIdx(last, it.check.s));
        api.feedback('Vergleiche die markierten Wörter mit der Treppe.', { silent: true });
        L.speech.say(last, { slower: true });
      }
    }
  };

  /* ======================================================================
     Töpferei – Lies und tu
     ====================================================================== */
  var tu = {
    pick: makePick('tu'),
    label: function (it) { return it.s; },
    render: function (api) {
      var it = api.item, ans = it.ans || {};
      var mode = ans.drag ? 'drag' : 'tap';
      var things = shuffle(it.things || []);
      api.stage.innerHTML =
        '<div class="tu tu-' + mode + '">' +
          '<div class="statement-row"><p class="statement tu-s">' + L.syl.textHtml(it.s) + '</p>' + ear('', 'Auftrag anhören') + '</div>' +
          '<div class="tu-scene">' +
            '<div class="tu-things">' + things.map(function (t) {
              var sz = Math.max(0.5, Math.min(1.7, +t.size || 1));
              return '<button type="button" class="tu-thing' + (mode === 'drag' ? ' drag' : '') + '" data-id="' + esc(t.id) + '" aria-label="' + esc(t.label || t.id) + '" style="--sz:' + sz + '"><span class="tu-e">' + pic(t.e) + '</span><span class="tu-l">' + esc(t.label || '') + '</span></button>';
            }).join('') + '</div>' +
            (it.targets && it.targets.length ? '<div class="tu-targets">' + it.targets.map(function (t) {
              return '<button type="button" class="tu-target" data-id="' + esc(t.id) + '" aria-label="' + esc(t.label || t.id) + '"><span class="tu-e">' + pic(t.e) + '</span><span class="tu-in"></span><span class="tu-l">' + esc(t.label || '') + '</span></button>';
            }).join('') + '</div>' : '') +
          '</div>' +
        '</div>';
      var thingEls = qa('.tu-thing', api.stage), targetEls = qa('.tu-target', api.stage);
      var picked = null;
      api.stage.querySelector('.ear-mini').addEventListener('click', function () { api.ear(api.stage.querySelector('.tu-s'), it.s); });
      function pick(b) {
        if (b.disabled) return;
        if (mode === 'tap') {
          if (b.dataset.id === ans.tap) {
            b.classList.add('right', 'tu-done');
            api.correct({ el: b, say: praise('tu') });
          } else {
            U.shake(b); U.disable(b);
            api.wrong({ el: b, why: tipOf('tu', it) });
            U.glowLast(thingEls);
          }
          return;
        }
        thingEls.forEach(function (x) { x.classList.toggle('picked', x === b && picked !== b); });
        picked = picked === b ? null : b;
        L.speech.sound.tap();
      }
      function put(thing, target) {
        if (!thing || thing.disabled) return;
        if (thing.dataset.id !== ans.drag) {
          U.back(thing); U.shake(thing); U.disable(thing);
          thing.classList.remove('picked'); picked = null;
          api.wrong({ el: thing, why: 'Lies noch einmal genau, welches Ding gemeint ist.', binary: thingEls.length === 2 });
          U.glowLast(thingEls);
          return;
        }
        if (target.dataset.id !== ans.to) {
          U.back(thing); U.shake(target); U.disable(target);
          api.wrong({ el: target, why: 'Das Ding stimmt. Lies noch einmal, wohin es soll.', binary: targetEls.length === 2 });
          U.glowLast(targetEls);
          return;
        }
        thing.classList.remove('picked', 'glow');
        target.classList.add('right');
        U.flyTo(thing, target, function () {
          thing.style.visibility = 'hidden';
          target.querySelector('.tu-in').innerHTML = '<span class="tu-e" style="--sz:' + esc(thing.style.getPropertyValue('--sz') || 1) + '">' + thing.querySelector('.tu-e').innerHTML + '</span>';
        });
        api.correct({ el: target, say: praise('tu') });
      }
      thingEls.forEach(function (b) {
        if (mode === 'drag') {
          U.draggable(b, { targets: function () { return targetEls; }, onDrop: function (t) { put(b, t); }, onTap: function () { pick(b); } });
        } else b.addEventListener('click', function () { pick(b); });
      });
      targetEls.forEach(function (t) {
        t.addEventListener('click', function () {
          if (t.disabled) return;
          if (mode !== 'drag') return;
          if (!picked) { U.shake(t); api.feedback('Tipp zuerst das Ding an. Dann tipp, wohin es soll.'); return; }
          put(picked, t);
        });
      });
    },
    help: function (api, stage) {
      var it = api.item, ans = it.ans || {};
      var find = function (list, id) { return (list || []).filter(function (x) { return x.id === id; })[0] || {}; };
      var thing = find(it.things, ans.drag || ans.tap), target = find(it.targets, ans.to);
      if (stage === 1) tip(api, 'tu');
      else if (stage === 2) {
        var s = api.stage.querySelector('.tu-s');
        // bei gleichen Dingen in zwei Größen entscheidet „klein“ oder „groß“
        var sizeWord = +thing.size < 1 ? ['klein'] : +thing.size > 1 ? ['groß'] : [];
        var ok = markWordsIn(s, keyWords(thing.label).concat(keyWords(target.label), sizeWord));
        api.stage.classList.add('syl-on', 'tu-named');   // jetzt stehen die Namen unter den Bildern
        api.feedback(ok ? 'Schau auf die markierten Wörter. Unter den Bildern stehen jetzt die Namen.' : 'Lies Silbe für Silbe. Unter den Bildern stehen jetzt die Namen.');
      } else {
        clearGlow(api.stage);
        var a = api.stage.querySelector('.tu-thing[data-id="' + (ans.drag || ans.tap) + '"]');
        if (a) a.classList.add('glow');
        if (ans.to) { var b = api.stage.querySelector('.tu-target[data-id="' + ans.to + '"]'); if (b) b.classList.add('glow'); }
        api.feedback(ans.to ? 'Das Leuchtende gehört zusammen.' : 'Schau, was leuchtet.');
      }
    }
  };

  /* ======================================================================
     Töpferei – Wer ist gemeint?
     ====================================================================== */
  function pronHtml(s) {
    return s.split(/(\*[^*]+\*)/).map(function (part) {
      if (/^\*[^*]+\*$/.test(part)) return '<mark class="pron">' + L.syl.textHtml(part.slice(1, -1)) + '</mark>';
      return L.syl.textHtml(part);
    }).join('');
  }
  var wer = {
    pick: makePick('wer'),
    label: function (it) { return it.s.replace(/\*/g, ''); },
    render: function (api) {
      var it = api.item;
      var order = shuffle(it.opts.map(function (o, i) { return i; }));
      api.stage.innerHTML =
        '<div class="wer">' +
          '<div class="statement-row"><p class="statement wer-s">' + pronHtml(it.s) + '</p>' + ear('', 'Sätze anhören') + '</div>' +
          '<div class="wer-opts">' + order.map(function (i) {
            var o = it.opts[i];
            return '<div class="card-slot"><button type="button" class="card wer-opt" data-i="' + i + '"><span class="wer-e" aria-hidden="true">' + pic(o.e) + '</span><span class="wer-t">' + L.syl.textHtml(o.t) + '</span></button>' +
              ear('', esc(o.t) + ' anhören') + '</div>';
          }).join('') + '</div>' +
        '</div>';
      var btns = qa('.wer-opt', api.stage);
      var sent = api.stage.querySelector('.wer-s');
      api.stage.querySelector('.statement-row .ear-mini').addEventListener('click', function () { api.ear(sent, it.s.replace(/\*/g, '')); });
      qa('.wer-opts .ear-mini', api.stage).forEach(function (e, k) {
        e.addEventListener('click', function () { L.speech.say(it.opts[order[k]].t); });
      });
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          var i = +b.dataset.i;
          if (i === it.ok) {
            b.classList.add('right');
            var pron = (it.s.match(/\*([^*]+)\*/) || [])[1] || '';
            api.correct({ el: b, say: praise('wer') + (pron ? ' ' + pron + ' meint: ' + it.opts[i].t + '.' : ''), show: pron ? '„' + pron + '“ – ' + it.opts[i].t : '' });
          } else {
            U.disable(b); U.shake(b);
            api.wrong({ el: b, binary: it.opts.length === 2, why: tipOf('wer', it) });
            U.glowLast(btns);
          }
        });
      });
    },
    help: function (api, stage) {
      var it = api.item;
      if (stage === 1) tip(api, 'wer');
      else if (stage === 2) { api.stage.classList.add('syl-on'); api.feedback('Ich lese dir die Sätze vor.', { silent: true }); L.speech.say(it.s.replace(/\*/g, ''), { slower: true }); }
      else {
        var sent = api.stage.querySelector('.wer-s');
        markWordsIn(sent, keyWords(it.opts[it.ok].t));
        api.feedback('Schau: Das markierte Wort ist gemeint.');
      }
    }
  };

  /* ======================================================================
     Imkerei – W-Fragen-Detektiv
     ====================================================================== */
  var QWORDS = {
    wer: 'Wer? Da suchst du eine Person oder ein Tier.', wo: 'Wo? Da suchst du einen Ort.', wohin: 'Wohin? Da suchst du einen Ort.',
    was: 'Was? Da suchst du ein Ding oder etwas, das jemand tut.', wann: 'Wann? Da suchst du eine Zeit.',
    wie: 'Wie? Da suchst du, wie etwas ist.', womit: 'Womit? Da suchst du ein Ding.', wen: 'Wen? Da suchst du eine Person oder ein Tier.',
    wem: 'Wem? Da suchst du eine Person oder ein Tier.', woraus: 'Woraus? Da suchst du, woraus etwas gemacht ist.', warum: 'Warum? Da suchst du einen Grund.',
    welche: 'Welche? Da suchst du ein genaues Ding.', welcher: 'Welcher? Da suchst du ein genaues Ding.', welches: 'Welches? Da suchst du ein genaues Ding.', wie_viele: 'Wie viele? Da suchst du eine Zahl.'
  };
  function answerSet(a) {
    var full = [], parts = [];
    [].concat(a || []).forEach(function (x) {
      var n = norm(x); full.push(n);
      var ws = n.split(' ');
      if (ws.length > 1) ws.forEach(function (w) { if (w.length >= 3 && ARTICLES.indexOf(w) < 0) parts.push(w); });
    });
    return function (w) { w = norm(w); return full.indexOf(w) >= 0 || parts.indexOf(w) >= 0; };
  }
  var wfrage = {
    pick: makePick('wfrage'),
    label: function (it) { return it.q; },
    render: function (api) {
      var it = api.item, isAns = answerSet(it.a);
      var sents = sentences(it.text).map(function (s) { return s.trim(); });
      api.stage.innerHTML =
        '<div class="wfrage">' +
          '<div class="wf-text-row"><p class="wf-text">' + sents.map(function (s, k) { return '<span class="chunk" data-k="' + k + '">' + L.syl.textHtml(s) + '</span>'; }).join(' ') + '</p>' + ear('wf-text-ear', 'Text anhören') + '</div>' +
          '<div class="wf-q-row"><span class="wf-lupe" aria-hidden="true">' + icon('lupe') + '</span><p class="wf-q">' + L.syl.textHtml(it.q) + '</p>' + ear('wf-q-ear', 'Frage anhören') + '</div>' +
          '<div class="wf-foot"><p class="wf-hint">Tipp im Text auf das Wort, das die Antwort ist.</p>' +
          '<button type="button" class="btn soft wf-listen" aria-pressed="false">' + icon('ohr') + '<span>Wort hören</span></button></div>' +
        '</div>';
      var textEl = api.stage.querySelector('.wf-text'), qEl = api.stage.querySelector('.wf-q');
      var miss = 0, done = false;
      // „Wort hören“: solange an, liest Antippen ein Wort vor, statt es als Antwort zu nehmen
      var listenBtn = api.stage.querySelector('.wf-listen'), listen = false;
      function setListen(on) {
        listen = on; listenBtn.setAttribute('aria-pressed', on); listenBtn.classList.toggle('on', on);
        textEl.classList.toggle('wf-listening', on);
        api.stage.querySelector('.wf-hint').textContent = on ? 'Tipp ein Wort an, dann hörst du es.' : 'Tipp im Text auf das Wort, das die Antwort ist.';
      }
      listenBtn.addEventListener('click', function () { setListen(!listen); L.speech.sound.tap(); });
      textEl.addEventListener('click', function (e) {
        var w = e.target.closest('.w');
        e.stopPropagation(); // nicht vorlesen: hier ist Tippen eine Antwort
        if (w && listen && !done) { if (L.ui && L.ui.ear) L.ui.ear(w); return; }
        if (!w || done || w.classList.contains('nope')) return;
        if (isAns(w.dataset.w)) {
          done = true; setListen(false);
          w.classList.add('wf-right');
          api.correct({ el: w, say: praise('wfrage') + ' ' + it.q + ' ' + w.dataset.w + '.', show: w.dataset.w });
        } else {
          miss++;
          w.classList.add('nope'); U.shake(w);
          api.wrong({ el: w });
          if (miss >= 3) wfrage.glowAnswer(api);
        }
      });
      api.stage.querySelector('.wf-text-ear').addEventListener('click', function () { api.ear(textEl, it.text); });
      api.stage.querySelector('.wf-q-ear').addEventListener('click', function () { api.ear(qEl, it.q); });
    },
    glowAnswer: function (api) {
      var isAns = answerSet(api.item.a);
      clearGlow(api.stage);
      var hit = qa('.wf-text .w', api.stage).filter(function (w) { return isAns(w.dataset.w); })[0];
      if (hit) hit.classList.add('glow');
      return hit;
    },
    help: function (api, stage) {
      var it = api.item;
      if (stage === 1) tip(api, 'wfrage');
      else if (stage === 2) {
        var isAns = answerSet(it.a);
        qa('.wf-text .chunk', api.stage).forEach(function (c) {
          if (qa('.w', c).some(function (w) { return isAns(w.dataset.w); })) c.classList.add('reading');
        });
        var first = norm(it.q).split(' ');
        var key = first[0] === 'wie' && first[1] === 'viele' ? 'wie_viele' : first[0];
        var expl = QWORDS[key] || '';
        api.feedback('Die Antwort steht im hellen Satz. ' + expl);
      } else {
        wfrage.glowAnswer(api);
        api.feedback('Schau, das leuchtende Wort.');
      }
    }
  };

  /* ======================================================================
     Lese-Echo: hören – selbst lesen – wie ging es?
     ====================================================================== */
  var FACES = [
    { r: 1, l: 'leicht', mouth: 'M15 27q9 8 18 0' },
    { r: 2, l: 'geht so', mouth: 'M15 29h18' },
    { r: 3, l: 'schwer', mouth: 'M15 31q9-7 18 0' }
  ];
  function faceSvg(f) {
    return '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="currentColor" opacity=".22"/><circle cx="24" cy="24" r="21" fill="none" stroke="currentColor" stroke-width="2.5"/>' +
      '<circle cx="17" cy="19" r="2.6" fill="currentColor"/><circle cx="31" cy="19" r="2.6" fill="currentColor"/>' +
      '<path d="' + f.mouth + '" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>';
  }
  // Lese-Echo in einen beliebigen Behälter setzen (auch außerhalb einer Runde, z. B. js/winter.js)
  // opts: { text, title?, id?, record?: true (Selbsteinschätzung in store.selfRate ablegen), onDone(r) }
  // r: 1 = leicht, 2 = geht so, 3 = schwer
  function mountEcho(container, opts) {
    opts = opts || {};
    var text = String(opts.text || '');
    var sents = sentences(text).map(function (s) { return s.trim(); }).filter(Boolean);
    var title = opts.title || '';
    container.innerHTML =
      '<div class="echo" data-phase="1">' +
        (title ? '<h2 class="echo-title">' + L.syl.textHtml(title) + '</h2>' : '') +
        '<p class="echo-text">' + sents.map(function (s, k) { return '<span class="chunk" data-k="' + k + '">' + L.syl.textHtml(s) + '</span>'; }).join(' ') + '</p>' +
        '<div class="echo-step echo-1">' +
          '<p class="echo-hint">Du kannst gleich selbst lesen. Oder du hörst erst zu und liest leise mit.</p>' +
          '<div class="row"><button type="button" class="btn soft echo-play">' + icon('ohr') + '<span>Erst zuhören</span></button>' +
          '<button type="button" class="btn primary echo-self">' + icon('buch') + '<span>Ich lese selbst</span></button></div>' +
        '</div>' +
        '<div class="echo-step echo-2" hidden>' +
          '<p class="echo-hint">Jetzt liest du. Lies laut. Tipp ein Wort an, wenn du Hilfe brauchst.</p>' +
          '<div class="row"><button type="button" class="btn soft echo-again">' + icon('ohr') + '<span>Noch einmal hören</span></button>' +
          '<button type="button" class="btn primary echo-fertig">' + icon('haken') + '<span>Fertig gelesen</span></button></div>' +
        '</div>' +
        '<div class="echo-step echo-3" hidden>' +
          '<p class="echo-hint">Wie ging das Lesen?</p>' +
          '<div class="echo-faces">' + FACES.map(function (f) {
            return '<button type="button" class="echo-face f' + f.r + '" data-r="' + f.r + '">' + faceSvg(f) + '<span>' + f.l + '</span></button>';
          }).join('') + '</div>' +
        '</div>' +
      '</div>';
    var root = container.querySelector('.echo');
    var chunks = qa('.chunk', root);
    var playBtn = root.querySelector('.echo-play'), selfBtn = root.querySelector('.echo-self');
    var reading = false, rated = false, alive = true;
    function mark(k) { chunks.forEach(function (c) { c.classList.toggle('reading', +c.dataset.k === k); }); }
    function phase(n) {
      root.dataset.phase = n;
      [1, 2, 3].forEach(function (i) { root.querySelector('.echo-' + i).hidden = i !== n; });
      if (n !== 1) { stopRead(); }
    }
    function stopRead() {
      if (reading) { L.speech.stop(); reading = false; }
      mark(-1);
      playBtn.innerHTML = icon('ohr') + '<span>Erst zuhören</span>';
    }
    function play() {
      if (reading) { stopRead(); return; }
      phase(1);
      reading = true;
      playBtn.innerHTML = icon('schliessen') + '<span>Stopp</span>';
      var list = (title ? [title + '.'] : []).concat(sents), off = title ? 1 : 0;
      L.speech.sayList(list, function (k) { if (alive && reading) mark(k - off); }).then(function () {
        if (!alive) return;
        reading = false; mark(-1);
        playBtn.innerHTML = icon('ohr') + '<span>Noch einmal hören</span>';
      });
    }
    playBtn.addEventListener('click', play);
    selfBtn.addEventListener('click', function () { phase(2); L.speech.sound.tap(); });
    root.querySelector('.echo-again').addEventListener('click', play);
    root.querySelector('.echo-fertig').addEventListener('click', function () { phase(3); L.speech.say('Wie ging das Lesen?'); });
    // Wörter antippen liest vor (eigener Handler, damit es in einer Runde nicht doppelt liest)
    root.addEventListener('click', function (e) {
      var w = e.target.closest('.w');
      if (!w || w.closest('button')) return;
      e.stopPropagation();
      if (reading) return;
      if (L.ui && L.ui.ear) L.ui.ear(w);
    });
    qa('.echo-face', root).forEach(function (b) {
      b.addEventListener('click', function () {
        if (rated) return;
        rated = true;
        var r = +b.dataset.r;
        qa('.echo-face', root).forEach(function (x) { x.classList.toggle('on', x === b); if (x !== b) x.classList.add('fade'); });
        if (opts.record !== false) {
          var s = L.store.get();
          if (!Array.isArray(s.selfRate)) s.selfRate = [];
          s.selfRate.push({ d: L.store.today(), id: opts.id || 'echo', r: r });
          if (s.selfRate.length > 400) s.selfRate = s.selfRate.slice(-400);
          L.store.save();
        }
        if (opts.onDone) opts.onDone(r, b);
      });
    });
    return {
      el: root, play: play, phase: phase,
      destroy: function () { alive = false; stopRead(); }
    };
  }
  var ECHO_SAY = {
    1: 'Prima. Das ging schon leicht.',
    2: 'Gut gemacht. Mit jedem Lesen wird es leichter.',
    3: 'Danke, dass du es versucht hast. Beim nächsten Mal geht es leichter.'
  };
  var echo = {
    pick: makePick('echo'),
    label: function (it) { return it.title || it.text; },
    mount: mountEcho,
    render: function (api) {
      var it = api.item;
      api.stage._echo = mountEcho(api.stage, {
        text: it.text, title: it.title, id: it.id,
        onDone: function (r, b) { api.correct({ el: b, say: ECHO_SAY[r] }); }
      });
    },
    help: function (api, stage) {
      var e = api.stage._echo;
      if (stage === 1) tip(api, 'echo');
      else if (stage === 2) { api.stage.classList.add('syl-on'); api.feedback('Tipp ein Wort an, dann lese ich es dir vor. Die Farben zeigen die Silben.'); }
      else if (e) { api.feedback('Ich lese es dir noch einmal vor. Lies leise mit.', { silent: true }); e.play(); }
    }
  };

  /* ======================================================================
     Korbmacherei – Formen-Spur (wie Formenzeichnen)
     ====================================================================== */
  var W = 400, H = 260;
  function polyD(pts) { return pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' '); }
  function sine(phase, amp, waves) {
    var pts = [];
    for (var x = 30; x <= 370; x += 5) pts.push([x, 130 + amp * Math.sin((x - 30) / 340 * waves * 2 * Math.PI + phase)]);
    return pts;
  }
  var FORMS = {
    gerade: function () { return 'M40 200 L360 60'; },
    bogen: function () { return 'M40 220 C 70 20, 330 20, 360 220'; },
    welle: function () { return polyD(sine(0, 70, 2)); },
    zacke: function () { return 'M30 200 L87 60 L144 200 L201 60 L258 200 L315 60 L370 190'; },
    spirale: function () {
      var pts = [], turns = 2.2, steps = 150;
      for (var i = 0; i <= steps; i++) {
        var t = i / steps, a = t * turns * 2 * Math.PI, r = 112 * (1 - t) + 8;
        pts.push([200 + r * 1.35 * Math.cos(a), 130 + r * Math.sin(a)]);
      }
      return polyD(pts);
    },
    flechtband: function () { return polyD(sine(0, 70, 2)) + ' ' + polyD(sine(Math.PI, 70, 2)); }
  };
  var FORM_NAMES = { gerade: 'Gerade', bogen: 'Bogen', welle: 'Welle', zacke: 'Zacke', spirale: 'Spirale', flechtband: 'Flechtband' };
  var spur = {
    pick: makePick('spur'),
    label: function (it) { return FORM_NAMES[it.form] || it.form; },
    render: function (api) {
      var it = api.item, d = (FORMS[it.form] || FORMS.welle)();
      api.stage.innerHTML =
        '<div class="spur">' +
          '<svg class="spur-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc((FORM_NAMES[it.form] || 'Form') + ' zum Nachfahren') + '">' +
            '<path class="spur-guide" d="' + d + '"/>' +
            '<path class="spur-done" d=""/>' +
            '<circle class="spur-start" r="13"/>' +
            '<circle class="spur-dot" r="11" hidden/>' +
          '</svg>' +
          '<p class="spur-hint">Fahr die Linie mit dem Finger nach.</p>' +
        '</div>';
      var svg = api.stage.querySelector('.spur-svg');
      var guide = svg.querySelector('.spur-guide'), doneP = svg.querySelector('.spur-done');
      var total = guide.getTotalLength ? guide.getTotalLength() : 0;
      var N = Math.max(60, Math.round(total / 6)), step = total / N;
      var pts = [], covered = [];
      for (var i = 0; i <= N; i++) { var p = guide.getPointAtLength(i * step); pts.push([p.x, p.y]); covered.push(false); }
      var start = svg.querySelector('.spur-start');
      start.setAttribute('cx', pts[0][0]); start.setAttribute('cy', pts[0][1]);
      // Formen aus mehreren Strängen (Flechtband): jeder Strang bekommt einen eigenen Startpunkt
      for (var s2 = 1; s2 < pts.length; s2++) {
        if (Math.hypot(pts[s2][0] - pts[s2 - 1][0], pts[s2][1] - pts[s2 - 1][1]) > step * 3) {
          var c2 = start.cloneNode(); c2.setAttribute('cx', pts[s2][0]); c2.setAttribute('cy', pts[s2][1]); c2.classList.add('spur-start2');
          svg.insertBefore(c2, start);
        }
      }
      // Nachfahren in Richtung der Form: nur Punkte kurz vor dem weitesten Punkt zählen (Kritzeln reicht nicht)
      var R = 26, AHEAD = 14, head = -1, finished = false, down = null, last = null;
      function toSvg(e) {
        var m = svg.getScreenCTM(); if (!m) return null;
        var pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
        var q = pt.matrixTransform(m.inverse()); return [q.x, q.y];
      }
      function coverAt(x, y) {
        var lim = Math.min(pts.length - 1, head + AHEAD);
        for (var k = 0; k <= lim; k++) {
          if (covered[k]) continue;
          var dx = pts[k][0] - x, dy = pts[k][1] - y;
          if (dx * dx + dy * dy <= R * R) {
            covered[k] = true;
            if (k > head) { head = k; lim = Math.min(pts.length - 1, head + AHEAD); }
          }
        }
      }
      function redraw() {
        var out = '', run = false;
        for (var k = 0; k < pts.length; k++) {
          var jump = k > 0 && Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]) > step * 3;
          if (covered[k] && (!run || jump)) { out += 'M' + pts[k][0].toFixed(1) + ' ' + pts[k][1].toFixed(1); run = true; }
          else if (covered[k]) out += 'L' + pts[k][0].toFixed(1) + ' ' + pts[k][1].toFixed(1);
          else run = false;
        }
        doneP.setAttribute('d', out);
      }
      function progress() { return covered.filter(Boolean).length / covered.length; }
      function move(e) {
        var p = toSvg(e); if (!p) return;
        if (last) {
          var dist = Math.hypot(p[0] - last[0], p[1] - last[1]), n = Math.ceil(dist / 6);
          for (var j = 1; j <= n; j++) coverAt(last[0] + (p[0] - last[0]) * j / n, last[1] + (p[1] - last[1]) * j / n);
        } else coverAt(p[0], p[1]);
        last = p;
        redraw();
        if (!finished && progress() >= 0.85) finish();
      }
      function finish() {
        finished = true;
        for (var k = 0; k < covered.length; k++) covered[k] = true;
        redraw();
        svg.classList.add('spur-fertig');
        spur.stopDot(api);
        api.correct({ el: svg, say: 'Schön! ' + (it.say || 'Lauf die Form nachher draußen nach.') });
      }
      svg.addEventListener('pointerdown', function (e) {
        if (finished) return;
        e.preventDefault();
        down = e.pointerId; last = null;
        try { svg.setPointerCapture(e.pointerId); } catch (err) {}
        move(e);
      });
      svg.addEventListener('pointermove', function (e) { if (down === e.pointerId && !finished) move(e); });
      function up(e) { if (down === e.pointerId) { down = null; last = null; } }
      svg.addEventListener('pointerup', up);
      svg.addEventListener('pointercancel', up);
      svg._progress = progress;
    },
    stopDot: function (api) { var svg = api.stage.querySelector('.spur-svg'); if (svg) svg._dotRun = (svg._dotRun || 0) + 1; },
    help: function (api, stage) {
      var svg = api.stage.querySelector('.spur-svg');
      if (stage === 1) tip(api, 'spur');
      else if (stage === 2) {
        if (svg) svg.classList.add('spur-wide');
        api.feedback('Fang beim grünen Punkt an. Die Linie ist jetzt dicker.');
      } else if (svg) {
        api.feedback('Schau, der Punkt zeigt dir den Weg. Fahr hinterher.');
        var guide = svg.querySelector('.spur-guide'), dot = svg.querySelector('.spur-dot');
        var total = guide.getTotalLength(), my = svg._dotRun = (svg._dotRun || 0) + 1, t0 = null, dur = Math.max(2600, total * 6);
        dot.removeAttribute('hidden');
        var tick = function (ts) {
          if (svg._dotRun !== my || !svg.isConnected) { dot.setAttribute('hidden', ''); return; }
          if (t0 === null) t0 = ts;
          var f = ((ts - t0) % (dur + 700)) / dur;
          var p = guide.getPointAtLength(Math.min(1, f) * total);
          dot.setAttribute('cx', p.x); dot.setAttribute('cy', p.y);
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }
  };

  /* ---------- Anmelden ---------- */
  L.ex.silben = silben; L.ex.blitz = blitz; L.ex.kompo = kompo; L.ex.luecke = luecke;
  L.ex.puzzle = puzzle; L.ex.treppe = treppe; L.ex.tu = tu; L.ex.wer = wer;
  L.ex.wfrage = wfrage; L.ex.folge = folge; L.ex.echo = echo; L.ex.spur = spur;
})(window.L = window.L || {});
