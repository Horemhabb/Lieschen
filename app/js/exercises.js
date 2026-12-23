/* Lieschen – die fünf Übungsformen.
 * Jede Übungsform hat: pick(level, placeId) -> Aufgaben, render(api), help(api, stufe), label(item).
 * Die Runde (js/ui.js) stellt das api-Objekt bereit:
 *   api.item, api.level, api.stage (DOM), api.memo (Rundengedächtnis)
 *   api.correct({el, say, quick}), api.wrong({el, why, binary})
 *   api.ear(el, text)  – Vorlesen mit Hilfe-Stufen
 *   api.feedback(text) – Nachricht anzeigen und vorlesen
 */
(function (L) {
  'use strict';

  var C = function () { return L.content; };
  var esc = function (s) { return L.syl.esc(s); };
  var icon = function (n) { return L.art && L.art.icon ? L.art.icon(n) : ''; };

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  // placeId (optional): Einträge mit place === placeId kommen innerhalb jeder Stufe zuerst, dann Einträge ohne place;
  // Einträge für einen anderen Ort werden nie gezogen. Ohne placeId bleibt alles wie früher.
  // Jahreszeiten-Aufgaben für Dorf und Tal (Feld season, js/heimat_*.js): nur in ihrer Jahreszeit.
  // Sie kommen abwechselnd mit den festen Aufgaben, damit eine Runde halb neu und halb vertraut ist.
  function curSeason() { try { return L.store && L.store.season ? L.store.season() : ''; } catch (e) { return ''; } }
  function interleave(a, b) {
    var out = [], i = 0;
    while (i < a.length || i < b.length) { if (i < a.length) out.push(a[i]); if (i < b.length) out.push(b[i]); i++; }
    return out;
  }
  function byLevel(pool, level, n, placeId) {
    var mine = false, se = curSeason();
    pool = pool.filter(function (x) { return !x.season || x.season === se; });
    if (placeId !== undefined && placeId !== null) {
      pool = pool.filter(function (x) { return !x.place || x.place === placeId; });
      mine = pool.some(function (x) { return !!x.place && !x.season; });
    }
    function group(test) {
      var a = pool.filter(test);
      var zeit = shuffle(a.filter(function (x) { return !!x.season; }));
      a = a.filter(function (x) { return !x.season; });
      var base = !mine ? shuffle(a) : shuffle(a.filter(function (x) { return !!x.place; })).concat(shuffle(a.filter(function (x) { return !x.place; })));
      return zeit.length ? interleave(zeit, base) : base;
    }
    var same = group(function (x) { return x.lvl === level; });
    if (same.length >= n) return same;
    var lower = group(function (x) { return x.lvl < level; });
    var higher = group(function (x) { return x.lvl > level; });
    return same.concat(lower, higher);
  }
  // Mischt bis zu zwei Wörter aus der Wiederholungskiste nach vorn
  // resolve(key, gespeicherteAufgabe): optional; holt die Aufgabe frisch aus den Inhalten (null = verwerfen),
  // damit korrigierte Inhalte auch bei Wörtern ankommen, die schon in der Kiste liegen.
  function withBox(placeId, items, n, keyOf, type, resolve) {
    // Einträge aus der Kiste kommen aus dem Speicher (evtl. aus einer alten Version oder einer Sicherung):
    // nur nehmen, was zur Übungsform passt und dieselbe Form hat wie frische Aufgaben.
    var sample = items[0], prefix = sample && typeof sample.key === 'string' ? sample.key.split(':')[0] + ':' : null;
    function fits(it) {
      if (!it || typeof it !== 'object' || !sample || !prefix) return false;
      if (typeof it.key !== 'string' || it.key.indexOf(prefix) !== 0) return false;
      return Object.keys(sample).every(function (k) {
        if (k === 'own' || k === 'fromBox' || k === '_t') return true;
        var a = sample[k], b = it[k];
        if (a === null || a === undefined) return true;
        if (Array.isArray(a)) return Array.isArray(b) && b.length > 0;
        return typeof b === typeof a;
      });
    }
    var fromBox = L.store.boxFor(placeId, type).map(function (b) {
      if (!resolve) return b.entry.item;
      try { return resolve(b.key, b.entry.item); } catch (e) { return null; }
    }).filter(function (it) {
      if (it && it.season && it.season !== curSeason()) return false;
      // Mit resolve ist die Aufgabe frisch aus den Inhalten; Formvergleich nur bei Einträgen aus dem Speicher
      // (sonst fallen Aufgaben heraus, denen ein optionales Feld wie season, e oder tip fehlt).
      return resolve ? !!it && typeof it.key === 'string' : fits(it);
    }).slice(0, 2)
      .map(function (it) { it.fromBox = true; return it; });
    var keys = fromBox.map(keyOf);
    var rest = items.filter(function (it) { return keys.indexOf(keyOf(it)) < 0; });
    return shuffle(fromBox.concat(rest.slice(0, n - fromBox.length)));
  }
  // Vier Karten nebeneinander nur bei kurzen Wörtern; lange brauchen zwei Spalten, sehr lange auch kleinere Schrift
  function langKlasse(words) {
    var m = Math.max.apply(null, words.map(function (w) { return L.syl.clean(String(w)).length; }));
    return m > 13 ? ' lang sehr-lang' : m > 9 ? ' lang mittel-lang' : m > 6 ? ' lang' : '';
  }
  function ownWords(test) {
    return (L.store.get().ownWords || []).filter(function (o) { return test(L.syl.clean(o.w)); });
  }
  function disable(el) { el.classList.add('nope'); el.setAttribute('aria-disabled', 'true'); el.disabled = true; }
  function glowLast(list) {
    var left = list.filter(function (x) { return !x.disabled; });
    if (left.length === 1) left[0].classList.add('glow');
  }

  /* ---------- Gemeinsames Ziehen und Ablegen ---------- */
  // el wird gezogen; targets() liefert mögliche Ziele; onDrop(target) bei Treffer; onTap() bei kurzem Antippen;
  // onLong() (optional) bei langem Drücken ohne Ziehen – z. B. „lies mir diese Karte vor“
  var LONG_MS = 550;
  function draggable(el, opts) {
    var sx = 0, sy = 0, dragging = false, id = null, longT = null, longDone = false;
    el.style.touchAction = 'none';
    function noLong() { clearTimeout(longT); longT = null; }
    el.addEventListener('pointerdown', function (e) {
      if (el.disabled || el.classList.contains('nope')) return;
      id = e.pointerId; sx = e.clientX; sy = e.clientY; dragging = false; longDone = false;
      try { el.setPointerCapture(id); } catch (err) {}
      noLong();
      if (opts.onLong) longT = setTimeout(function () { longT = null; if (id !== null && !dragging) { longDone = true; el.classList.add('long'); opts.onLong(); setTimeout(function () { el.classList.remove('long'); }, 400); } }, LONG_MS);
    });
    el.addEventListener('contextmenu', function (e) { if (opts.onLong) e.preventDefault(); });
    el.addEventListener('pointermove', function (e) {
      if (e.pointerId !== id) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!dragging && !longDone && Math.hypot(dx, dy) > 8) { dragging = true; noLong(); el.classList.add('dragging'); }
      if (dragging) {
        el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(1.06)';
        (opts.targets() || []).forEach(function (t) { t.classList.toggle('over', hit(t, e.clientX, e.clientY)); });
      }
    });
    function end(e) {
      if (e.pointerId !== id) return;
      id = null; noLong();
      var targets = opts.targets() || [];
      targets.forEach(function (t) { t.classList.remove('over'); });
      if (longDone) { longDone = false; el.style.transform = ''; return; }
      if (!dragging) { el.style.transform = ''; if (e.type === 'pointerup' && opts.onTap) opts.onTap(); return; }
      dragging = false; el.classList.remove('dragging');
      var target = null;
      targets.forEach(function (t) { if (!target && !t.disabled && hit(t, e.clientX, e.clientY)) target = t; });
      if (target) opts.onDrop(target); else back(el);
    }
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    // Tastatur: Enter/Leertaste = antippen
    el.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && opts.onTap) { e.preventDefault(); opts.onTap(); } });
  }
  function hit(t, x, y) { var r = t.getBoundingClientRect(); return x >= r.left - 12 && x <= r.right + 12 && y >= r.top - 12 && y <= r.bottom + 12; }
  function back(el) {
    el.classList.add('snap');
    el.style.transform = '';
    setTimeout(function () { el.classList.remove('snap'); }, 260);
  }
  function flyTo(el, target, cb) {
    var a = el.getBoundingClientRect(), b = target.getBoundingClientRect();
    var dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height * 0.35 - (a.top + a.height / 2);
    el.classList.add('fly');
    el.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(0.35)';
    el.style.opacity = '0';
    setTimeout(cb, 380);
  }
  function shake(el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }

  /* ======================================================================
     Hühnerhof – Was reimt sich nicht?
     ====================================================================== */
  var reim = {
    pick: function (level, placeId) {
      var n = C().tasks.reim.n;
      var items = byLevel(C().reim, level, n, placeId).map(function (r) {
        var oddWord = r.words[r.odd];
        var words = shuffle(r.words);
        return { key: 'reim:' + r.id, id: r.id, words: words, odd: words.indexOf(oddWord), rime: r.rime };
      });
      return withBox(placeId, items, n, function (it) { return it.key; });
    },
    label: function (it) { return it.words.join(', '); },
    render: function (api) {
      var it = api.item;
      api.stage.innerHTML = '<div class="cards4' + langKlasse(it.words) + '">' + it.words.map(function (w, i) {
        return '<div class="card-slot"><button type="button" class="card word-card" data-i="' + i + '">' + L.syl.wordHtml(w) +
          '</button><button type="button" class="ear-mini" data-i="' + i + '" aria-label="' + esc(L.syl.clean(w)) + ' anhören">' + icon('ohr') + '</button>' +
          '<span class="rime" hidden></span></div>';
      }).join('') + '</div>';
      var cards = [].slice.call(api.stage.querySelectorAll('.word-card'));
      cards.forEach(function (card) {
        var i = +card.dataset.i;
        card.addEventListener('click', function () {
          if (card.disabled) return;
          if (i === it.odd) {
            card.classList.add('struck', 'right');
            reim.showRimes(api, cards);
            var oddW = L.syl.clean(it.words[it.odd]);
            api.correct({ el: card, say: rand(C().praise.reim) + ' ' + oddW + ' reimt sich nicht.' });
          } else {
            disable(card); shake(card);
            api.wrong({ el: card });
            glowLast(cards);
          }
        });
      });
      [].slice.call(api.stage.querySelectorAll('.ear-mini')).forEach(function (b) {
        b.addEventListener('click', function () { api.ear(cards[+b.dataset.i].querySelector('.w')); });
      });
    },
    showRimes: function (api, cards) {
      var it = api.item;
      [].slice.call(api.stage.querySelectorAll('.rime')).forEach(function (r, i) {
        if (i === it.odd) return;
        r.textContent = '…' + it.rime; r.hidden = false;
      });
    },
    help: function (api, stage) {
      var it = api.item;
      if (stage === 1) api.feedback(C().tasks.reim.tip);
      else if (stage === 2) { api.feedback('Hör gut zu.', { silent: true }); L.speech.sayParts(it.words.map(L.syl.clean), 650); }
      else { api.feedback('Drei Wörter enden gleich. Hör auf das Ende: …' + it.rime + '.'); }
    }
  };

  /* ======================================================================
     Gemüsegarten – ie oder ei
     ====================================================================== */
  function ieeiOf(w) {
    var l = L.syl.clean(w).toLowerCase(), ie = l.indexOf('ie') >= 0, ei = l.indexOf('ei') >= 0;
    if (ie && !ei) return 'ie'; if (ei && !ie) return 'ei'; return null;
  }
  var ieei = {
    pick: function (level, placeId) {
      var n = C().tasks.ieei.n;
      var pool = byLevel(C().ieei, level, 99, placeId);
      var ie = pool.filter(function (x) { return ieeiOf(x.w) === 'ie'; }).slice(0, n / 2);
      var ei = pool.filter(function (x) { return ieeiOf(x.w) === 'ei'; }).slice(0, n / 2);
      var own = shuffle(ownWords(function (w) { return !!ieeiOf(w); })).slice(0, 2);
      var items = own.concat(shuffle(ie.concat(ei))).slice(0, n).map(function (x) {
        return { key: 'ieei:' + L.syl.clean(x.w), w: x.w, ans: ieeiOf(x.w), own: !x.lvl };
      });
      return withBox(placeId, items, n, function (it) { return it.key; });
    },
    label: function (it) { return L.syl.clean(it.w); },
    render: function (api) {
      var it = api.item;
      var memo = api.memo.ieei = api.memo.ieei || { ie: [], ei: [] };
      var basket = function (k) {
        return '<button type="button" class="basket" data-k="' + k + '" aria-label="Korb ' + k + '">' +
          '<span class="basket-art">' + (L.art && L.art.basket ? L.art.basket() : '') + '</span>' +
          '<span class="basket-label">' + k + '</span>' +
          '<span class="basket-words">' + memo[k].map(function (w) { return '<span>' + esc(L.syl.clean(w)) + '</span>'; }).join('') + '</span></button>';
      };
      api.stage.innerHTML =
        '<div class="sort">' +
          '<div class="sort-card-row"><div class="card-slot"><button type="button" class="card big-word drag" aria-label="Wortkarte">' + L.syl.wordHtml(it.w) + '</button>' +
          '<button type="button" class="ear-mini" aria-label="Wort anhören">' + icon('ohr') + '</button></div></div>' +
          '<div class="baskets">' + basket('ie') + basket('ei') + '</div>' +
        '</div>';
      var card = api.stage.querySelector('.drag');
      var baskets = [].slice.call(api.stage.querySelectorAll('.basket'));
      function choose(b) {
        if (b.disabled) { back(card); return; }
        var k = b.dataset.k;
        if (k === it.ans) {
          flyTo(card, b, function () {
            memo[k].push(it.w);
            var list = b.querySelector('.basket-words');
            var tag = document.createElement('span'); tag.textContent = L.syl.clean(it.w); tag.className = 'new';
            list.appendChild(tag);
          });
          b.classList.add('right');
          api.correct({ el: b, say: L.syl.clean(it.w) + '. Mit ' + (k === 'ie' ? 'i e' : 'e i') + '.', show: L.syl.clean(it.w) + ' – mit ' + k + '.', quick: true });
        } else {
          back(card); shake(b); disable(b);
          api.wrong({ el: b, binary: true, why: C().tasks.ieei.tip });
          glowLast(baskets);
        }
      }
      draggable(card, { targets: function () { return baskets; }, onDrop: choose, onTap: function () { api.ear(card.querySelector('.w')); } });
      baskets.forEach(function (b) { b.addEventListener('click', function () { choose(b); }); });
      api.stage.querySelector('.ear-mini').addEventListener('click', function () { api.ear(card.querySelector('.w')); });
    },
    help: function (api, stage) {
      var it = api.item, card = api.stage.querySelector('.drag');
      if (stage === 1) api.feedback(C().tasks.ieei.tip, { say: C().tasks.ieei.tip.replace(/\bie\b/g, 'i e').replace(/\bei\b/g, 'e i') });
      else if (stage === 2) { api.feedback('Hör genau hin.', { silent: true }); L.speech.sayParts(L.syl.split(it.w), 450); }
      else if (card) {
        var w = L.syl.clean(it.w);
        card.innerHTML = '<span class="w">' + esc(w).replace(/(ie|ei)/i, '<mark>$1</mark>') + '</span>';
        api.feedback('Schau auf die markierten Buchstaben.');
      }
    }
  };

  /* ======================================================================
     Mühle und Backhaus – B oder P am Anfang
     ====================================================================== */
  var anlaut = {
    pick: function (level, placeId) {
      var n = C().tasks.anlaut.n;
      var pool = byLevel(C().anlaut, level, n, placeId);
      var own = shuffle(ownWords(function (w) { return /^[bpBP]/.test(w); })).slice(0, 2).map(function (o) { return { w: o.w, own: true }; });
      var items = own.concat(pool).slice(0, n).map(function (x) {
        var w = L.syl.clean(x.w);
        return { key: 'anlaut:' + (x.s || w), w: x.w, s: x.s || null, e: x.e || '', ans: w[0].toUpperCase(), lower: w[0] === w[0].toLowerCase() };
      });
      return withBox(placeId, items, n, function (it) { return it.key; });
    },
    label: function (it) { return L.syl.clean(it.w); },
    wordWithSlot: function (w) {
      var parts = L.syl.split(w);
      var first = parts[0];
      return '<span class="w gapword" data-w="' + esc(L.syl.clean(w)) + '" data-syl="' + esc(parts.join('|')) + '">' +
        '<span class="s"><span class="slot" aria-label="Lücke">&#8199;</span>' + esc(first.slice(1)) + '</span>' +
        parts.slice(1).map(function (p) { return '<span class="s">' + esc(p) + '</span>'; }).join('') + '</span>';
    },
    render: function (api) {
      var it = api.item;
      var letters = it.lower ? ['b', 'p'] : ['B', 'P'];
      var line;
      if (it.s) {
        var i = it.s.indexOf('_');
        var before = it.s.slice(0, i), after = it.s.slice(i + 1);
        var m = after.match(/^[A-Za-zÄÖÜäöüß]+/), frag = m ? m[0] : '', tail = after.slice(frag.length);
        line = '<p class="sentence gap-sentence">' + L.syl.textHtml(before) + '<span class="w gapword" data-w="' + esc(L.syl.clean(it.w)) + '"><span class="slot" aria-label="Lücke">&#8199;</span>' + esc(frag) + '</span>' + L.syl.textHtml(tail) + '</p>';
      } else {
        line = '<p class="gapline">' + anlaut.wordWithSlot(it.w) + '</p>';
      }
      api.stage.innerHTML =
        '<div class="anlaut">' +
          (it.e ? '<div class="pic" aria-hidden="true"><span>' + it.e + '</span></div>' : (it.own ? '<div class="pic pic-empty" aria-hidden="true"><span>' + icon('ohr') + '</span></div>' : '')) +
          '<div class="gaprow">' + line + '<button type="button" class="ear-mini" aria-label="Anhören">' + icon('ohr') + '</button></div>' +
          '<div class="tiles">' + letters.map(function (l) { return '<button type="button" class="tile drag" data-l="' + l + '">' + l + '</button>'; }).join('') + '</div>' +
        '</div>';
      var slot = api.stage.querySelector('.slot');
      var tiles = [].slice.call(api.stage.querySelectorAll('.tile'));
      function choose(tile) {
        if (tile.disabled) return;
        if (tile.dataset.l.toUpperCase() === it.ans) {
          slot.textContent = tile.dataset.l; slot.classList.add('filled');
          tile.classList.add('right'); tile.style.transform = '';
          tiles.forEach(function (t) { if (t !== tile) t.classList.add('fade'); });
          api.correct({ el: tile, say: rand(C().praise.anlaut) + ' ' + L.syl.clean(it.w) + '.', quick: false });
        } else {
          back(tile); shake(tile); disable(tile);
          api.wrong({ el: tile, binary: true, why: C().tasks.anlaut.tip });
          glowLast(tiles);
        }
      }
      tiles.forEach(function (t) {
        draggable(t, { targets: function () { return [slot]; }, onDrop: function () { choose(t); }, onTap: function () { choose(t); } });
      });
      api.stage.querySelector('.ear-mini').addEventListener('click', function () {
        if (it.s) api.ear(api.stage.querySelector('.sentence'), it.s.replace('_', it.ans === 'B' ? (it.lower ? 'b' : 'B') : (it.lower ? 'p' : 'P')));
        else api.ear(api.stage.querySelector('.gapword'));
      });
    },
    help: function (api, stage) {
      var it = api.item, w = L.syl.clean(it.w);
      if (stage === 1) api.feedback(C().tasks.anlaut.tip);
      else if (stage === 2) { api.feedback('Hör genau auf den Anfang.', { silent: true }); L.speech.say(w, { slower: true }); }
      else {
        var anchor = C().anchors[it.ans];
        api.feedback('Hör genau: ' + w + '. Fängt es an wie ' + anchor + '?');
      }
    }
  };

  /* ======================================================================
     Werkstätten – Lies genau!
     ====================================================================== */
  function words(s) { return s.split(/\s+/); }
  function diffIdx(a, b) {
    var wa = words(a), wb = words(b), out = [];
    for (var i = 0; i < Math.max(wa.length, wb.length); i++) if (wa[i] !== wb[i]) out.push(i);
    return out;
  }
  function markWords(sentence, idx) {
    return words(sentence).map(function (w, i) {
      var html = L.syl.textHtml(w);
      return idx.indexOf(i) >= 0 ? '<mark class="diff">' + html + '</mark>' : html;
    }).join(' ');
  }
  var genau = {
    pick: function (level, placeId) {
      var n = C().tasks.genau.n;
      var items = byLevel(C().genau, level, n, placeId).map(function (g) {
        var no = g.lvl === 1 && level === 1 ? [g.no[0]] : g.no;
        return { key: 'genau:' + g.id, ok: g.ok, options: shuffle([g.ok].concat(no)) };
      });
      return withBox(placeId, items, n, function (it) { return it.key; });
    },
    label: function (it) { return it.ok; },
    render: function (api) {
      var it = api.item;
      api.stage.innerHTML = '<div class="sentences">' + it.options.map(function (s, i) {
        return '<div class="sent-row"><button type="button" class="sent" data-i="' + i + '"><span class="box" aria-hidden="true"></span><span class="sent-text">' + L.syl.textHtml(s) + '</span></button>' +
          '<button type="button" class="ear-mini" data-i="' + i + '" aria-label="Satz anhören">' + icon('ohr') + '</button></div>';
      }).join('') + '</div>';
      var rows = [].slice.call(api.stage.querySelectorAll('.sent'));
      rows.forEach(function (row) {
        row.addEventListener('click', function () {
          if (row.disabled) return;
          var s = it.options[+row.dataset.i];
          if (s === it.ok) {
            row.classList.add('right');
            api.correct({ el: row, say: rand(C().praise.genau) });
          } else {
            disable(row); shake(row);
            row.querySelector('.sent-text').innerHTML = markWords(s, diffIdx(s, it.ok));
            api.wrong({ el: row });
            glowLast(rows);
          }
        });
      });
      [].slice.call(api.stage.querySelectorAll('.ear-mini')).forEach(function (b) {
        b.addEventListener('click', function () { api.ear(rows[+b.dataset.i].querySelector('.sent-text'), it.options[+b.dataset.i]); });
      });
    },
    help: function (api, stage) {
      var it = api.item;
      if (stage === 1) api.feedback(C().tasks.genau.tip);
      else if (stage === 2) { api.stage.classList.add('syl-on'); api.feedback('Lies Silbe für Silbe. Die Farben helfen dir.'); }
      else {
        // zeigt, WO sich die Sätze unterscheiden – nicht, welcher richtig ist
        var idx = [];
        it.options.forEach(function (s) { diffIdx(s, it.options[0]).forEach(function (i) { if (idx.indexOf(i) < 0) idx.push(i); }); });
        [].slice.call(api.stage.querySelectorAll('.sent')).forEach(function (row) {
          if (!row.disabled) row.querySelector('.sent-text').innerHTML = markWords(it.options[+row.dataset.i], idx);
        });
        api.feedback('Schau auf die markierten Wörter. Dort sind die Sätze verschieden.');
      }
    }
  };

  /* ======================================================================
     Wald und Wiese – Richtig oder falsch?
     ====================================================================== */
  var rf = {
    pick: function (level, placeId) {
      var n = C().tasks.rf.n;
      var pool = byLevel(C().rf, level, n, placeId);
      var yes = pool.filter(function (x) { return x.r; }), no = pool.filter(function (x) { return !x.r; });
      var take = shuffle(yes.slice(0, Math.ceil(n / 2)).concat(no.slice(0, Math.floor(n / 2))));
      if (take.length < n) take = take.concat(pool.filter(function (x) { return take.indexOf(x) < 0; })).slice(0, n);
      var items = take.map(function (f) { return { key: 'rf:' + f.id, s: f.s, r: f.r, why: f.why || '' }; });
      return withBox(placeId, items, n, function (it) { return it.key; });
    },
    label: function (it) { return it.s; },
    render: function (api) {
      var it = api.item;
      api.stage.innerHTML =
        '<div class="rf">' +
          '<div class="statement-row"><p class="statement">' + L.syl.textHtml(it.s) + '</p>' +
          '<button type="button" class="ear-mini" aria-label="Satz anhören">' + icon('ohr') + '</button></div>' +
          '<div class="rf-buttons">' +
            '<button type="button" class="rf-btn yes" data-v="1">' + icon('haken') + '<span>Stimmt</span></button>' +
            '<button type="button" class="rf-btn no" data-v="0">' + icon('schliessen') + '<span>Quatsch</span></button>' +
          '</div>' +
        '</div>';
      var stmt = api.stage.querySelector('.statement');
      var btns = [].slice.call(api.stage.querySelectorAll('.rf-btn'));
      btns.forEach(function (b) {
        b.addEventListener('click', function () {
          if (b.disabled) return;
          var v = b.dataset.v === '1';
          if (v === it.r) {
            b.classList.add('right');
            var line = rand(C().praise.rf) + (it.why ? ' ' + it.why : '');
            api.correct({ el: b, say: line });
          } else {
            disable(b); shake(b);
            api.wrong({ el: b, binary: true, why: it.why || C().tasks.rf.tip });
            glowLast(btns);
          }
        });
      });
      api.stage.querySelector('.ear-mini').addEventListener('click', function () { api.ear(stmt, it.s); });
    },
    help: function (api, stage) {
      var it = api.item;
      if (stage === 1) api.feedback(C().tasks.rf.tip);
      else if (stage === 2) { api.stage.classList.add('syl-on'); api.feedback('Lies Silbe für Silbe.'); }
      else { api.feedback('Ich lese dir den Satz vor.', { silent: true }); L.speech.say(it.s, { slower: true }); }
    }
  };

  function rand(list) { return list[Math.floor(Math.random() * list.length)]; }

  L.ex = { reim: reim, ieei: ieei, anlaut: anlaut, genau: genau, rf: rf, shuffle: shuffle, rand: rand, ieeiOf: ieeiOf,
    // Werkzeuge für weitere Übungsformen (js/exercises_tal.js)
    util: { shuffle: shuffle, byLevel: byLevel, withBox: withBox, ownWords: ownWords, disable: disable, glowLast: glowLast,
      draggable: draggable, hit: hit, back: back, flyTo: flyTo, shake: shake, rand: rand, icon: icon, esc: esc,
      words: words, diffIdx: diffIdx, markWords: markWords } };
})(window.L = window.L || {});
