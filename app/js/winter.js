/* Lieschen – Winter: Schnee auf der Karte, Lichtspirale im Advent, Nikolausstiefel,
   winterliche Draußen-Aufträge und Epochen-Vorschlag. Erweiterung über L.ext (siehe Kopf von js/ui.js).

   Datum zum Testen erzwingen (nur für Tests):
     ?datum=2026-12-06 an die Adresse hängen  oder
     localStorage.setItem('lieschen-datum', '2026-12-06')   (wieder weg: localStorage.removeItem('lieschen-datum'))
   Eigener Speicher: L.store.get().ext.winter = { lights: {'2026-12-03': true}, verses: {wv1: '2026-12-03'}, nik: '2026-12-06',
     heute: { d: '2026-12-23', v: ['wv8'], base: 0 }, voll: {'2026-12-22': true} }
     heute = Spirale des Tages (v: gelesene Verse, base: mitgebrachte Lichter), voll = Tage mit ganz gefüllter Spirale
   Elternschalter: settings.season (Schnee und Lichter), settings.advent (Lichtspirale und Stiefel); fehlt = an. */
(function (L) {
  'use strict';

  var S = function () { return L.store.get(); };
  var esc = function (s) { return L.syl.esc(s); };
  function icon(n) { return L.ui && L.ui.icon ? L.ui.icon(n) : ''; }
  function rand(list) { return list[Math.floor(Math.random() * list.length)]; }

  /* ---------- Datum ---------- */
  var DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
  function clearForced() { try { localStorage.removeItem('lieschen-datum'); } catch (e) {} }
  function forced() {
    var f = null;
    try { var m = /[?&]datum=(\d{4}-\d{2}-\d{2})/.exec(location.search); if (m) f = m[1]; } catch (e) {}
    if (!f) { try { f = localStorage.getItem('lieschen-datum'); } catch (e) {} }
    return f && DATE_RE.test(f) ? f : null;
  }
  function now() {
    var f = forced();
    if (f) { var m = DATE_RE.exec(f); return new Date(+m[1], +m[2] - 1, +m[3], 12, 0, 0); }
    return new Date();
  }
  function key(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function today() { return key(now()); }
  function month() { return now().getMonth() + 1; }
  function day() { return now().getDate(); }

  function isWinter() { var m = month(); return m === 12 || m === 1 || m === 2; }
  function isAdvent() { return month() === 12 && day() <= 24; }
  function isNikolaus() { return month() === 12 && day() === 6; }
  // Die Lichtspirale leuchtet vom 1. Dezember bis Dreikönig (6. Januar), jeden Tag beginnt eine neue.
  function spiralTime() { var m = month(), d = day(); return m === 12 || (m === 1 && d <= 6); }
  function adventYear() { var d = now(); return d.getMonth() === 0 ? d.getFullYear() - 1 : d.getFullYear(); }

  function settingOn(k) { return S().settings[k] !== false; }
  function decoOn() { return settingOn('season'); }
  function adventOn() { return settingOn('advent'); }

  function W() {
    var s = S();
    if (!s.ext || typeof s.ext !== 'object') s.ext = {};
    var w = s.ext.winter;
    if (!w || typeof w !== 'object') w = s.ext.winter = {};
    if (!w.lights || typeof w.lights !== 'object') w.lights = {};
    if (!w.verses || typeof w.verses !== 'object') w.verses = {};
    return w;
  }
  function litCount(year) {
    var pre = (year || adventYear()) + '-12-', n = 0;
    Object.keys(W().lights).forEach(function (k) { if (k.indexOf(pre) === 0 && W().lights[k]) n++; });
    return Math.min(24, n);
  }
  /* Spirale des Tages: 24 Lichter, jeder Vers zündet drei an – nach acht Versen ist sie voll. */
  var PLAETZE = 24, JE_VERS = 3;
  // liest nur; gespeichert wird erst, wenn ein Vers gelesen ist (done in openSpiral)
  function heute() {
    var h = W().heute, t = today();
    if (h && typeof h === 'object' && Array.isArray(h.v)) return h.d === t ? h : { d: t, v: [], base: 0 };
    // Stand von früher (ein Licht am Tag): Die gesammelten Lichter kommen in die erste neue Spirale mit.
    return { d: t, v: [], base: litCount() };
  }
  function litNow() { var h = heute(); return Math.min(PLAETZE, (+h.base || 0) + h.v.length * JE_VERS); }
  function isFull() { return litNow() >= PLAETZE; }
  function fullCount() { var v = W().voll; return v && typeof v === 'object' ? Object.keys(v).length : 0; }
  function litToday() { return heute().v.length > 0; }
  function lightWaits() { return adventOn() && spiralTime() && !litToday() && !isFull(); }

  /* ---------- Verse: jeden Tag beginnt ein anderer ---------- */
  var VERSES = [
    { id: 'wv1', title: 'Schnee', lines: ['Der Schnee fällt still und leise,', 'er deckt den Garten zu.', 'Ich stapfe meine Kreise', 'in meinem warmen Schuh.'] },
    { id: 'wv2', title: 'Die Tanne', lines: ['Die Tanne steht im Wald,', 'im Winter ist es kalt.', 'Sie bleibt das ganze Jahr', 'so grün, wie sie schon war.'] },
    { id: 'wv3', title: 'Das Schaf', lines: ['Das Schaf steht warm im Stall', 'und frisst sein Heu ganz still.', 'Und draußen, überall,', 'liegt Schnee, so viel er will.'] },
    { id: 'wv4', title: 'Die Kerze', lines: ['Wir zünden eine Kerze an,', 'so hell, so warm, so klein.', 'Sie leuchtet, wie sie kann,', 'ins dunkle Haus hinein.'] },
    { id: 'wv5', title: 'Die Meise', lines: ['Die Meise sitzt im Baum,', 'sie friert und hungert kaum:', 'Ich streu ihr Körner aus,', 'sie pickt und fliegt nach Haus.'] },
    { id: 'wv6', title: 'Der Stern', lines: ['Ein Stern steht überm Haus,', 'er sieht so freundlich aus.', 'Er funkelt in der Nacht,', 'bis früh die Sonne lacht.'] },
    { id: 'wv7', title: 'Das Apfel-Licht', lines: ['Im Apfel steht ein kleines Licht,', 'ich trag es fein und lösch es nicht.', 'Ich trag es langsam, Schritt für Schritt,', 'und alle gehen leise mit.'] },
    { id: 'wv8', title: 'Ein kleines Licht', lines: ['Ein kleines Licht im Dunkeln', 'fängt leise an zu funkeln.', 'Kommt noch ein Licht dazu,', 'wird es ganz hell im Nu.'] }
  ];
  // nächster noch nicht gelesener Vers von heute (null, wenn alle gelesen sind)
  function verseToday() {
    var h = heute(), start = (now().getMonth() * 31 + day()) % VERSES.length;
    for (var i = 0; i < VERSES.length; i++) { var v = VERSES[(start + i) % VERSES.length]; if (h.v.indexOf(v.id) < 0) return v; }
    return null;
  }
  function verseText(v) { return v.lines.join('\n'); }

  var LIT_LINES = [
    'Schau, drei neue Lichter brennen. Die Spirale ist heller geworden.',
    'Drei Lichter mehr in der Spirale. Wie schön sie leuchten!',
    'Du hast gelesen, und jetzt brennen drei neue Lichter. Ich wärme mich ein bisschen daran.',
    'Die Lichter flackern ganz ruhig. Danke, dass du den Vers gelesen hast.'
  ];
  var FULL_LINE = 'Alle Lichter brennen! Deine Spirale ist voll. Morgen wartet eine neue auf dich.';

  /* ---------- Bilder (mit Ersatz, falls js/art_tal.js sie nicht liefert) ---------- */
  function hasArt(fn) { return !!(L.art && L.art.winter && typeof L.art.winter[fn] === 'function'); }
  function seeded(seed) { var x = seed || 1; return function () { x = (x * 16807) % 2147483647; return (x - 1) / 2147483646; }; }
  function r1(n) { return Math.round(n * 10) / 10; }

  function snowFallback(sheetId) {
    var rnd = seeded(sheetId === 'dorf' ? 7 : 13), a = '', b = '';
    for (var i = 0; i < 90; i++) {
      var c = '<circle cx="' + r1(rnd() * 1000) + '" cy="' + r1(rnd() * 1500) + '" r="' + r1(2 + rnd() * 4.5) + '" opacity="' + r1(.55 + rnd() * .4) + '"/>';
      if (i % 2) a += c; else b += c;
    }
    var drift = 'M0 1440C120 1410 220 1430 340 1418S560 1400 680 1422S900 1408 1000 1425L1000 1500L0 1500Z';
    return '<svg viewBox="0 0 1000 1500" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
      '<rect width="1000" height="1500" fill="#eef4fa" opacity=".18"/>' +
      '<path d="M0 0H1000V40C860 66 700 30 520 52S180 30 0 56Z" fill="#fff" opacity=".55"/>' +
      '<path d="' + drift + '" fill="#fff" opacity=".7"/>' +
      '<g class="wi-flakes wi-flakes-a" fill="#fff">' + a + '</g><g class="wi-flakes wi-flakes-b" fill="#fff">' + b + '</g></svg>';
  }
  function lightsLayer(sheetId) {
    var art = L.art && L.art.sheets && L.art.sheets[sheetId];
    var pts = (art && art.points) || {};
    // Zwei Ebenen, die abwechselnd funkeln. Animiert wird die ganze Ebene (opacity, läuft auf der GPU),
    // nicht jedes Licht im SVG – das zwang schwache iPads, die Karte ständig neu zu zeichnen.
    var g = ['', ''], k = 0, n = 0;
    Object.keys(pts).forEach(function (pid) {
      var p = pts[pid];
      if (!p || !isFinite(p[0]) || !isFinite(p[1])) return;
      [[-168, 30], [166, 58]].forEach(function (o, j) {
        if ((k++ + j) % 2) return;  // nur jedes zweite Licht: dezent
        var x = Math.max(24, Math.min(976, p[0] + o[0])), y = Math.max(24, Math.min(1476, p[1] + o[1]));
        g[n++ % 2] += '<circle cx="' + x + '" cy="' + y + '" r="30" fill="#ffd27a" opacity=".28"/>' +
          '<circle cx="' + x + '" cy="' + y + '" r="9" fill="#ffe7a8"/><circle cx="' + x + '" cy="' + y + '" r="4" fill="#fff6d8"/>';
      });
    });
    return g.map(function (h) { return '<svg viewBox="0 0 1000 1500" preserveAspectRatio="none" aria-hidden="true" focusable="false">' + h + '</svg>'; });
  }

  // Lichtspirale 400×400: 24 Plätze von außen nach innen, in der Mitte die große Kerze
  function spiralPoints(total) {
    var dense = [], i, turns = 2.55, rMax = 168, rMin = 40;
    for (i = 0; i <= 720; i++) {
      var t = i / 720, th = t * turns * 2 * Math.PI - Math.PI / 2, r = rMax - (rMax - rMin) * t;
      dense.push([200 + r * Math.cos(th), 200 + r * Math.sin(th)]);
    }
    var len = [0];
    for (i = 1; i < dense.length; i++) len.push(len[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
    var L0 = len[len.length - 1], pts = [], j = 0;
    for (var n = 0; n < total; n++) {
      var want = L0 * (0.03 + 0.92 * n / Math.max(1, total - 1));
      while (j < len.length - 1 && len[j] < want) j++;
      pts.push(dense[j]);
    }
    return { dense: dense, pts: pts };
  }
  function spiralFallback(nLit, total, nextIdx) {
    total = total || 24;
    var sp = spiralPoints(total);
    var d = 'M' + sp.dense.map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L');
    var g = '<defs><radialGradient id="wi-night" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#3d4b72"/><stop offset="1" stop-color="#1f2740"/></radialGradient>' +
      '<radialGradient id="wi-halo"><stop offset="0" stop-color="#ffe08a" stop-opacity=".75"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient></defs>';
    g += '<rect width="400" height="400" rx="42" fill="url(#wi-night)"/>';
    var rs = seeded(3), stars = '';
    for (var k = 0; k < 26; k++) stars += '<circle cx="' + r1(rs() * 400) + '" cy="' + r1(rs() * 400) + '" r="' + r1(.8 + rs() * 1.4) + '" fill="#fff" opacity="' + r1(.3 + rs() * .5) + '"/>';
    g += stars;
    g += '<path d="' + d + '" fill="none" stroke="#2f5a2c" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>';
    g += '<path d="' + d + '" fill="none" stroke="#5f8f45" stroke-width="16" stroke-linecap="round" stroke-dasharray="2 5" opacity=".9"/>';
    // Mitte: große Kerze, sie brennt immer
    g += '<circle cx="200" cy="200" r="44" fill="url(#wi-halo)"/>';
    g += '<rect x="191" y="196" width="18" height="34" rx="3" fill="#f6ead0"/><path d="M200 172c7 9 8 15 0 22c-8-7-7-13 0-22z" fill="#ffc94d"/><path d="M200 181c3 4 3 7 0 10c-3-3-3-6 0-10z" fill="#fff4cf"/>';
    sp.pts.forEach(function (p, i) {
      var x = r1(p[0]), y = r1(p[1]), lit = i < nLit;
      if (lit) g += '<circle cx="' + x + '" cy="' + (y - 8) + '" r="24" fill="url(#wi-halo)"/>';
      if (i === nextIdx) g += '<circle class="wi-next" cx="' + x + '" cy="' + y + '" r="16" fill="none" stroke="#ffe08a" stroke-width="2.5" stroke-dasharray="4 4"/>';
      g += '<circle cx="' + x + '" cy="' + (y + 2) + '" r="8.5" fill="' + (lit ? '#c8452e' : '#8f3a2a') + '"' + (lit ? '' : ' opacity=".75"') + '/>';
      g += '<path d="M' + (x - 2) + ' ' + (y - 5) + 'q2 -3 4 0" fill="none" stroke="#3f6b2b" stroke-width="1.6"/>';
      g += '<rect x="' + (x - 2) + '" y="' + (y - 13) + '" width="4" height="9" rx="1" fill="#f6ead0"' + (lit ? '' : ' opacity=".7"') + '/>';
      if (lit) g += '<path d="M' + x + ' ' + (y - 22) + 'c3.5 4 4 6.5 0 9c-4-2.5-3.5-5 0-9z" fill="#ffc94d"/>';
    });
    return '<svg viewBox="0 0 400 400" role="img" aria-label="Lichtspirale mit ' + nLit + ' von ' + total + ' Lichtern" focusable="false">' + g + '</svg>';
  }
  function spiralSvg(nLit, nextIdx) {
    if (hasArt('spiral')) { try { var s = L.art.winter.spiral(nLit, 24); if (s) return s; } catch (e) {} }
    return spiralFallback(nLit, 24, nextIdx);
  }
  function miniSpiral() {
    var sp = spiralPoints(10), d = 'M' + sp.dense.filter(function (_, i) { return i % 12 === 0; }).map(function (p) { return r1(p[0]) + ' ' + r1(p[1]); }).join('L');
    return '<svg viewBox="0 0 400 400" aria-hidden="true" focusable="false"><circle cx="200" cy="200" r="200" fill="#2b3554"/>' +
      '<path d="' + d + '" fill="none" stroke="#5f8f45" stroke-width="30" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="200" cy="200" r="60" fill="#ffe08a" opacity=".35"/><rect x="186" y="196" width="28" height="50" rx="5" fill="#f6ead0"/>' +
      '<path d="M200 140c12 15 13 26 0 38c-13-12-12-23 0-38z" fill="#ffc94d"/></svg>';
  }
  function bootSvg() {
    if (hasArt('boot')) { try { var s = L.art.winter.boot(); if (s) return s; } catch (e) {} }
    return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
      '<path d="M36 22h30v44c0 0 4 2 14 6c8 3 10 10 6 14H30c-4 0-6-3-6-7V30z" fill="#b9533a"/>' +
      '<path d="M30 14h40v14H30z" fill="#fffdf7"/><path d="M30 14h40v14H30z" fill="none" stroke="#e4dbc6" stroke-width="2"/>' +
      '<circle cx="42" cy="12" r="7" fill="#e88a2e"/><circle cx="56" cy="10" r="6" fill="#9a6a3a"/><circle cx="64" cy="13" r="5" fill="#c8452e"/>' +
      '<path d="M26 86h62" stroke="#7a3a26" stroke-width="5" stroke-linecap="round"/></svg>';
  }
  function starSvg() {
    if (hasArt('star')) { try { var s = L.art.winter.star(); if (s) return s; } catch (e) {} }
    return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path d="M50 8l11 27 29 2-22 19 7 28-25-15-25 15 7-28-22-19 29-2z" fill="#f0c35a" stroke="#a87a12" stroke-width="3" stroke-linejoin="round"/></svg>';
  }

  /* ---------- Gesichter für die Selbsteinschätzung (Ersatz-Leser) ---------- */
  // r wie beim Lese-Echo (js/exercises_tal.js): 1 = leicht, 2 = geht so, 3 = schwer
  function face(kind) {
    var mouth = kind === 1 ? 'M34 60q16 16 32 0' : kind === 2 ? 'M36 64h28' : 'M36 66q14 -8 28 0';
    return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="42" fill="' + (kind === 1 ? '#e4edd6' : kind === 2 ? '#fbefcd' : '#e4eff6') + '" stroke="#66674f" stroke-width="4"/>' +
      '<circle cx="36" cy="42" r="5" fill="#33382c"/><circle cx="64" cy="42" r="5" fill="#33382c"/><path d="' + mouth + '" fill="none" stroke="#33382c" stroke-width="5" stroke-linecap="round"/></svg>';
  }

  /* ---------- Einfacher Lese-Echo-Ersatz ---------- */
  function simpleEcho(box, o) {
    var lines = o.lines;
    box.innerHTML =
      '<div class="wi-echo">' + (o.title ? '<h2>' + esc(o.title) + '</h2>' : '') +
        '<p class="wi-echo-step" aria-live="polite">Hör erst zu. Dann lies selbst.</p>' +
        '<div class="wi-verse story-text">' + lines.map(function (ln, k) { return '<span class="chunk" data-k="' + k + '">' + L.syl.textHtml(ln) + '</span>'; }).join('<br>') + '</div>' +
        '<div class="row wi-echo-actions">' +
          '<button type="button" class="btn soft wi-listen">' + icon('ohr') + '<span>Vorlesen</span></button>' +
          '<button type="button" class="btn primary wi-self">' + icon('play') + '<span>Ich lese selbst</span></button>' +
        '</div>' +
        '<div class="wi-rate" hidden><p>Wie ging das Lesen?</p><div class="wi-rate-row">' +
          [[1, 'leicht'], [2, 'geht so'], [3, 'schwer']].map(function (x) {
            return '<button type="button" class="wi-rate-btn" data-r="' + x[0] + '">' + face(x[0]) + '<span>' + x[1] + '</span></button>';
          }).join('') + '</div></div>' +
      '</div>';
    var verse = box.querySelector('.wi-verse');
    L.ui.bindWords(verse);
    var step = box.querySelector('.wi-echo-step'), listen = box.querySelector('.wi-listen'), self = box.querySelector('.wi-self');
    var reading = false;
    function mark(k) { [].slice.call(box.querySelectorAll('.chunk')).forEach(function (c) { c.classList.toggle('reading', +c.dataset.k === k); }); }
    listen.addEventListener('click', function () {
      if (reading) { L.speech.stop(); reading = false; mark(-1); listen.innerHTML = icon('ohr') + '<span>Vorlesen</span>'; return; }
      reading = true; listen.innerHTML = icon('schliessen') + '<span>Stopp</span>';
      L.speech.sayList(lines, function (k) { mark(k); }).then(function () {
        reading = false; mark(-1); listen.innerHTML = icon('ohr') + '<span>Noch einmal hören</span>';
        step.textContent = 'Jetzt lies du. Zeig mit dem Finger mit.';
      });
    });
    self.addEventListener('click', function () {
      L.speech.stop(); reading = false; mark(-1);
      if (!self.classList.contains('done-read')) {
        self.classList.add('done-read');
        self.innerHTML = icon('haken') + '<span>Fertig gelesen</span>';
        step.textContent = 'Lies den Vers laut. Tippe ein Wort an, wenn du Hilfe brauchst.';
        L.speech.say('Lies den Vers laut. Wenn du fertig bist, drück auf fertig.');
        return;
      }
      box.querySelector('.wi-echo-actions').hidden = true;
      box.querySelector('.wi-rate').hidden = false;
      step.textContent = 'Geschafft!';
      L.speech.say('Wie ging das Lesen?');
    });
    [].slice.call(box.querySelectorAll('.wi-rate-btn')).forEach(function (b) {
      b.addEventListener('click', function () {
        [].slice.call(box.querySelectorAll('.wi-rate-btn')).forEach(function (x) { x.disabled = true; x.classList.toggle('on', x === b); });
        o.onDone({ r: +b.dataset.r, own: true });
      });
    });
  }

  // Das Lese-Echo setzt den Text als Fließtext; für den Vers die Zeilenumbrüche wieder einfügen.
  function verseBreaks(box, lines) {
    try {
      var words = [].slice.call(box.querySelectorAll('.echo-text .w'));
      if (!words.length) return;
      var re = /[A-Za-zÄÖÜäöüß|]+/g, idx = 0;
      lines.slice(0, -1).forEach(function (ln) {
        idx += (ln.match(re) || []).length;
        var w = words[idx - 1]; if (!w) return;
        var n = w.nextSibling, br = document.createElement('br');
        if (n && n.nodeType === 3) {
          var head = /^\S*/.exec(n.data)[0], rest = n.data.slice(head.length);
          n.data = head;
          n.parentNode.insertBefore(br, n.nextSibling);
          if (rest) br.parentNode.insertBefore(document.createTextNode(rest), br.nextSibling);
        } else w.parentNode.insertBefore(br, w.nextSibling);
      });
      var t = box.querySelector('.echo-text'); if (t) t.classList.add('wi-verse-echo');
    } catch (e) {}
  }

  function rateOf(r) {
    if (typeof r === 'number') return r;
    if (r && typeof r === 'object') return r.r !== undefined ? r.r : (r.rate !== undefined ? r.rate : r.self);
    return r;
  }
  function noteSelfRate(id, r) {
    var s = S(), rv = rateOf(r);
    if (rv === undefined || rv === null || rv === '') return;
    if (!Array.isArray(s.selfRate)) s.selfRate = [];
    var t = L.store.today();
    var has = s.selfRate.some(function (x) { return x && x.id === id && x.d === t; });
    if (!has) { s.selfRate.push({ d: t, id: id, r: rv }); if (s.selfRate.length > 200) s.selfRate.splice(0, s.selfRate.length - 200); }
  }

  /* ---------- Lichtspirale ---------- */
  function openSpiral() {
    var lit = litNow(), v = verseToday(), full = isFull() || !v, voll = fullCount();
    var head = '<header class="sub-head"><button type="button" class="btn soft back">' + icon('karte') + '<span>Karte</span></button></header>';
    var status = full ? 'Alle Lichter brennen. Morgen wartet eine neue Spirale auf dich.'
      : (litToday() ? 'Lies noch einen Vers. Dann brennen drei Lichter mehr.' : 'Heute beginnt eine neue Spirale. Lies einen Vers, dann zünden wir drei Lichter an.');
    var el = L.ui.screen('winter-spiral' + (full ? ' wi-after' : ''), head +
      '<div class="wi-grid">' +
        '<div class="wi-spiral-wrap"><div class="wi-spiral">' + spiralSvg(lit, full ? -1 : lit) + '</div>' +
          '<p class="wi-count"><b>' + lit + '</b> ' + (lit === 1 ? 'Licht brennt' : 'Lichter brennen') + '</p>' +
          (voll ? '<p class="wi-voll">' + (voll === 1 ? 'Eine Spirale' : voll + ' Spiralen') + ' hast du schon ganz zum Leuchten gebracht.</p>' : '') + '</div>' +
        '<div class="wi-side">' +
          '<h1>Die Lichtspirale</h1>' +
          '<p class="lead wi-status">' + esc(status) + '</p>' +
          (full ? afterVerses()
            : '<section class="wi-card" aria-label="Vers"><p class="wi-kicker">' + (litToday() ? 'Der nächste Vers' : 'Der erste Vers') + '</p>' +
              '<div class="wi-echo-box"></div></section>') +
          '<div class="bubble wi-bubble" hidden><span class="bubble-av" aria-hidden="true">' + L.ui.companionSvg() + '</span><p class="bubble-text" role="status"></p></div>' +
        '</div>' +
      '</div>');
    el.querySelector('.back').addEventListener('click', function () { L.ui.renderMap(false, S().sheet || 'dorf'); });
    if (full) { bindVerses(el); L.speech.say(status); return; }
    var box = el.querySelector('.wi-echo-box');
    var opts = { text: verseText(v), title: v.title, id: v.id, lines: v.lines, onDone: function (r) { done(r); } };
    var mounted = false;
    if (L.ex && L.ex.echo && typeof L.ex.echo.mount === 'function') {
      try { L.ex.echo.mount(box, opts); mounted = true; } catch (e) { if (window.console) console.error(e); box.innerHTML = ''; }
      if (mounted) verseBreaks(box, v.lines);
    }
    if (!mounted) simpleEcho(box, opts);
    L.speech.say(status);

    var finished = false;
    function done(r) {
      if (finished) return; finished = true;
      var w = W(), h = w.heute = heute(), t = today();
      if (h.v.indexOf(v.id) < 0) h.v.push(v.id);
      w.verses[v.id] = w.verses[v.id] || t;
      w.lights[t] = true;
      var ganz = isFull();
      if (ganz) { if (!w.voll || typeof w.voll !== 'object') w.voll = {}; w.voll[t] = true; }
      noteSelfRate(v.id, r);
      L.store.save();
      var n = litNow();
      var wrap = el.querySelector('.wi-spiral');
      if (wrap) { wrap.innerHTML = spiralSvg(n, -1); wrap.classList.remove('wi-lit'); void wrap.offsetWidth; wrap.classList.add('wi-lit'); }
      var cnt = el.querySelector('.wi-count'); if (cnt) cnt.innerHTML = '<b>' + n + '</b> Lichter brennen';
      var st = el.querySelector('.wi-status'); if (st) st.textContent = ganz ? 'Deine Spirale ist voll.' : 'Drei Lichter mehr brennen.';
      var line = ganz ? FULL_LINE : L.ui.fill(rand(LIT_LINES));
      var bub = el.querySelector('.wi-bubble');
      bub.hidden = false; bub.classList.add('good');
      bub.querySelector('.bubble-text').textContent = line;
      var mehr = document.createElement('div');
      mehr.className = 'row wi-more';
      mehr.innerHTML = ganz
        ? '<button type="button" class="btn primary wi-fertig">' + icon('karte') + '<span>Zur Karte</span></button>'
        : '<button type="button" class="btn primary wi-weiter">' + icon('play') + '<span>Noch ein Vers</span></button>';
      bub.parentNode.insertBefore(mehr, bub.nextSibling);
      mehr.firstChild.addEventListener('click', function () { if (ganz) L.ui.renderMap(false, S().sheet || 'dorf'); else openSpiral(); });
      L.speech.sound.unlock();
      L.speech.wait(700).then(function () { if (el.isConnected) L.speech.say(line); });
      setTimeout(function () { try { mehr.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {} }, 200);
    }
  }

  function readVerses() { var w = W(); return VERSES.filter(function (v) { return w.verses[v.id]; }); }
  function versesHtml(list) {
    return '<div class="wi-verses">' + list.map(function (v) {
      return '<article class="wi-vcard"><div class="wi-vhead"><h3>' + esc(v.title) + '</h3>' +
        '<button type="button" class="ear-mini wi-vsay" data-v="' + v.id + '" aria-label="' + esc(v.title) + ' vorlesen">' + icon('ohr') + '</button></div>' +
        '<p class="wi-vtext">' + v.lines.map(function (ln) { return L.syl.textHtml(ln); }).join('<br>') + '</p></article>';
    }).join('') + '</div>';
  }
  function afterVerses() {
    var list = readVerses();
    return list.length ? '<h2>Deine Winterverse</h2>' + versesHtml(list) : '';
  }
  function bindVerses(el) {
    [].slice.call(el.querySelectorAll('.wi-vtext')).forEach(function (p) { L.ui.bindWords(p); });
    [].slice.call(el.querySelectorAll('.wi-vsay')).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = VERSES.filter(function (x) { return x.id === b.dataset.v; })[0];
        if (v) L.speech.sayList([v.title + '.'].concat(v.lines));
      });
    });
  }

  /* ---------- Nikolaus ---------- */
  var RIDDLES = [
    { s: 'Im Stiefel liegt etwas Rundes. Es ist orange und duftet. Was ist es?', ok: 0,
      opts: [{ e: '🍊', t: 'Mandarine' }, { e: '🥜', t: 'Nuss' }, { e: '🍎', t: 'Apfel' }],
      hint: 'Schau noch einmal: Es ist orange.', yes: 'Ja, eine Mandarine! Sie duftet nach Winter.' },
    { s: 'Im Stiefel liegt etwas Kleines. Es ist braun und hart. Man muss es knacken. Was ist es?', ok: 1,
      opts: [{ e: '🍊', t: 'Mandarine' }, { e: '🥜', t: 'Nuss' }, { e: '🍎', t: 'Apfel' }],
      hint: 'Schau noch einmal: Es ist braun und hart.', yes: 'Ja, eine Nuss! „Knack!“, macht die Schale.' },
    { s: 'Im Stiefel liegt etwas Rotes. Es ist rund und hat einen Stiel. Was ist es?', ok: 2,
      opts: [{ e: '🍊', t: 'Mandarine' }, { e: '🥜', t: 'Nuss' }, { e: '🍎', t: 'Apfel' }],
      hint: 'Schau noch einmal: Es ist rot und hat einen Stiel.', yes: 'Ja, ein Apfel! Er ist rot und knackig.' }
  ];
  function nikDone() { return W().nik === today(); }
  function openBoot() {
    var rd = RIDDLES[adventYear() % RIDDLES.length];
    if (nikDone()) {
      var m0 = L.ui.modal('<div class="wi-boot-big">' + bootSvg() + '</div><h2>Der Stiefel</h2>' +
        '<p class="modal-text">Heute hast du den Stiefel schon ausgepackt. ' + esc(rd.yes.replace(/^Ja, /, 'Es war ').replace(/!.*$/, '.')) + '</p>' +
        '<div class="row"><button type="button" class="btn primary close-m">Schön</button></div>', 'wi-modal');
      m0.querySelector('.close-m').addEventListener('click', L.ui.closeModal);
      L.speech.say('Heute hast du den Stiefel schon ausgepackt.');
      return;
    }
    var m = L.ui.modal('<div class="wi-boot-big">' + bootSvg() + '</div><h2>Was liegt im Stiefel?</h2>' +
      '<div class="intro-row wi-riddle-row"><p class="wi-riddle">' + L.syl.textHtml(rd.s) + '</p>' +
      '<button type="button" class="ear-mini wi-rsay" aria-label="Vorlesen">' + icon('ohr') + '</button></div>' +
      '<div class="wi-answers">' + rd.opts.map(function (o, i) {
        return '<button type="button" class="wi-ans" data-i="' + i + '"><span class="wi-ans-e" aria-hidden="true">' + o.e + '</span><span class="wi-ans-t">' + esc(o.t) + '</span></button>';
      }).join('') + '</div>' +
      '<p class="wi-rmsg" role="status"></p>' +
      '<div class="row"><button type="button" class="btn soft close-m">Später</button></div>', 'wi-modal');
    L.ui.bindWords(m.querySelector('.wi-riddle'));
    m.querySelector('.wi-rsay').addEventListener('click', function () { L.speech.say(rd.s, { slower: true }); });
    m.querySelector('.close-m').addEventListener('click', L.ui.closeModal);
    var msg = m.querySelector('.wi-rmsg');
    [].slice.call(m.querySelectorAll('.wi-ans')).forEach(function (b) {
      b.addEventListener('click', function () {
        if (+b.dataset.i === rd.ok) {
          W().nik = today(); L.store.save();
          [].slice.call(m.querySelectorAll('.wi-ans')).forEach(function (x) { x.disabled = true; });
          b.classList.add('right');
          var line = rd.yes + ' ' + L.ui.fill('{name} freut sich mit dir.');
          msg.textContent = line; msg.className = 'wi-rmsg good';
          var c = m.querySelector('.close-m'); c.textContent = 'Danke!'; c.className = 'btn primary close-m';
          L.speech.sound.good(); L.speech.say(line);
          var mb = document.querySelector('.wi-boot'); if (mb) mb.classList.add('done');
        } else {
          b.classList.add('wi-no');
          msg.textContent = rd.hint; msg.className = 'wi-rmsg';
          L.speech.sound.soft(); L.speech.say(rd.hint);
        }
      });
    });
  }

  /* ---------- Draußen im Winter ---------- */
  var OUTDOOR = [
    'Wenn Schnee liegt: Such Spuren im Schnee. War das ein Vogel, ein Hund oder ein Mensch?',
    'Finde draußen einen Zapfen, ein Stück Rinde und einen Stein für deinen Jahreszeitentisch.',
    'Lauf eine Form in den Schnee oder ins Gras: einen großen Kreis oder eine Schnecke.',
    'Schau eine Weile den Vögeln zu. Welcher Vogel ist der kleinste?',
    'Hauch in die kalte Luft. Siehst du deine Atemwolke? Mach eine kleine und eine große.',
    'Fang eine Schneeflocke mit dem Handschuh und schau sie dir ganz genau an.',
    'Such einen Zweig, der noch grün ist, und einen, der kahl ist. Leg beide auf deinen Tisch.',
    'Stell dich ganz still hin und horch. Was hörst du draußen im Winter?'
  ];

  /* ---------- Die Erweiterung ---------- */
  L.ext = L.ext || [];
  L.ext.push({
    id: 'winter',

    mapOverlay: function (sheetId) {
      if (!isWinter() || !decoOn()) return '';
      // Schnee nur auf Dorf, Tal und den Winterblättern – nicht auf Frühlings-, Sommer- oder Herbstblättern
      var shDef = L.store.sheetDef && L.store.sheetDef(sheetId);
      if (shDef && shDef.season && shDef.season !== 'winter') return '';
      var snow = '';
      if (hasArt('snow')) { try { snow = L.art.winter.snow(sheetId) || ''; } catch (e) { snow = ''; } }
      if (!snow) snow = snowFallback(sheetId);
      var li = lightsLayer(sheetId);
      return '<div class="wi-layer wi-snow">' + snow + '</div><div class="wi-layer wi-lights wi-lights-a">' + li[0] + '</div><div class="wi-layer wi-lights wi-lights-b">' + li[1] + '</div>';
    },

    // Lichtspirale auf jedem Kartenblatt, der Stiefel steht im Dorf
    mapExtras: function (sheetId) {
      if (!adventOn()) return '';
      var out = '';
      if (spiralTime()) {
        var waits = lightWaits();
        out += '<button type="button" class="wi-spiral-btn' + (waits ? ' waits' : '') + '" aria-label="Lichtspirale' + (waits ? ', heute wartet ein Licht' : '') + '">' +
          '<span class="wi-spiral-art">' + miniSpiral() + '</span><span class="wi-btn-name">Lichtspirale</span></button>';
      }
      if (isNikolaus() && sheetId === 'dorf') {
        out += '<button type="button" class="wi-boot' + (nikDone() ? ' done' : '') + '" aria-label="Nikolausstiefel">' +
          '<span class="wi-boot-art">' + bootSvg() + '</span><span class="wi-btn-name">Stiefel</span></button>';
      }
      return out;
    },

    afterMap: function (screenEl) {
      var sb = screenEl.querySelector('.wi-spiral-btn');
      if (sb) sb.addEventListener('click', function () { L.speech.sound.tap(); openSpiral(); });
      var bt = screenEl.querySelector('.wi-boot');
      if (bt) bt.addEventListener('click', function () { L.speech.sound.tap(); openBoot(); });
    },

    greeting: function (sheetId) {
      if (!adventOn()) return '';
      if (isNikolaus() && !nikDone() && sheetId === 'dorf') return 'Heute ist Nikolaus. Im Dorf steht ein Stiefel. Schau mal hinein!';
      if (lightWaits() && Math.random() < 0.5) return 'Heute wartet ein Licht in der Spirale.';
      return '';
    },

    suggest: function (open) {
      var want = { 12: 'imkerei', 1: 'schaeferei', 2: 'weberei' }[month()];
      if (!want) return '';
      var hit = (open || []).filter(function (p) { return p && p.id === want; })[0];
      return hit && L.store.isOpen(hit) ? want : '';
    },

    outdoor: function () { return isWinter() ? OUTDOOR.slice() : null; },

    // höchstens einmal am Tag nach einer Runde an das Licht erinnern
    endCards: function () {
      if (!lightWaits()) return '';
      var w = W();
      if (w.waitShown === today()) return '';
      w.waitShown = today(); L.store.save();
      return '<div class="end-card wi-end"><span class="end-card-art wi-end-art">' + miniSpiral() + '</span><div><h3>Ein Licht wartet</h3>' +
        '<p>In der Lichtspirale wartet heute ein Licht auf dich.</p>' +
        '<button type="button" class="btn soft wi-to-spiral">' + icon('play') + '<span>Zur Lichtspirale</span></button></div></div>';
    },

    afterEnd: function (screenEl) {
      var b = screenEl.querySelector('.wi-to-spiral');
      if (b) b.addEventListener('click', openSpiral);
    },

    bookParts: function () {
      var list = readVerses();
      if (!list.length) return null;
      return { title: 'Winterverse', html: versesHtml(list) };
    },

    afterBook: function (screenEl) { bindVerses(screenEl); }
  });

  // für Elternbereich und Tests
  L.winter = {
    today: today, forced: forced, clearForced: clearForced, isWinter: isWinter, isAdvent: isAdvent, verses: VERSES, verseToday: verseToday,
    litCount: litCount, litNow: litNow, isFull: isFull, fullCount: fullCount, litToday: litToday, openSpiral: openSpiral, openBoot: openBoot, spiralFallback: spiralFallback
  };
})(window.L = window.L || {});
