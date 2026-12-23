/* Lieschen – Jahreszeitentisch: Fundstücke nach jeder Leserunde, ein Tisch mit jahreszeitlichem Tuch,
   die Jahreskiste, Jahreszeiten-Kleidung für den Begleiter und Begrüßungen zu den Jahresfesten.
   Erweiterung über L.ext (siehe Kopf von js/ui.js). Ohne Punkte, Zähler oder Ranglisten.

   Datum zum Testen: ?datum=2026-04-10 (wie js/winter.js, über L.store.now()).
   Eigener Speicher: L.store.get().ext.jahr = {
     v: 1,
     j: '2026-winter',                                   // Jahreszeit, zu der der Tisch gerade gehört
     tisch: [{ k: 'w_zapfen', x: 42.5, y: 61, r: -6, t: 1765620000000 }],   // Lage in Prozent der Tischfläche
     kiste: { fruehling: ['f_feder'], sommer: [], herbst: [], winter: [] }, // frühere Fundstücke, je Art einmal
     wk: { wk_wi04: '2026-12-24' },                      // Fundstücke der Woche (Wochenkreis): Blatt-id -> Tag des Fundes
     ruhe: [], ruheK: []                                 // Wochen-Fundstücke, deren Inhalt gerade fehlt (gehen nie verloren)
   }
   Fundstück der Woche: L.content.wochen[blattid].fund = { e: Emoji, t: Name } (js/wochen_*.js). Die erste Leserunde
   auf einem Wochenblatt bringt es auf den Tisch; es hat dieselbe id wie das Blatt (wk_wi04).
   Elternschalter: settings.season === false schaltet die Kleidung des Begleiters ab (wie den Winter-Schmuck). */
(function (L) {
  'use strict';

  var S = function () { return L.store.get(); };
  var esc = function (s) { return L.syl.esc(s); };
  function icon(n) { return L.ui && L.ui.icon ? L.ui.icon(n) : ''; }
  function rand(list) { return list[Math.floor(Math.random() * list.length)]; }
  function r1(n) { return Math.round(n * 10) / 10; }
  function say(t, o) { try { L.speech.say(t, o); } catch (e) {} }
  function sound(n) { try { L.speech.sound[n](); } catch (e) {} }

  var SEASONS = ['fruehling', 'sommer', 'herbst', 'winter'];
  var SNAME = { fruehling: 'Frühling', sommer: 'Sommer', herbst: 'Herbst', winter: 'Winter' };
  var SPREFIX = { f: 'fruehling', s: 'sommer', h: 'herbst', w: 'winter' };
  var TABLE_MAX = 20;

  /* ======================================================================
     Zeichnungen: fein, aquarellig, gedämpfte Pflanzenfarben (viewBox 0 0 100 100)
     ====================================================================== */
  var K = {
    krapp: '#b5523b', krappD: '#7f3426', rose: '#e2b3a8', roseD: '#b77f74',
    waid: '#4f6d8f', waidH: '#a9b9c9', waidD: '#3b5068',
    reseda: '#cdb75a', ocker: '#c8964a', ockerH: '#e8cc95', ockerD: '#8e6630',
    walnuss: '#6b4a33', walnussH: '#a07b58',
    gruen: '#62804a', gruenH: '#a9bd84', gruenD: '#3f5a33', moos: '#7f8c4c',
    violett: '#7f6aa0', violettH: '#b8a9d0', violettD: '#55466f',
    creme: '#f3ead6', weiss: '#fbf8f1', grau: '#9b988e', grauH: '#d2cfc6', grauD: '#6c6960',
    gold: '#c9a23a', orange: '#d4813f', tinte: '#4a4436'
  };
  var FILTER = '<defs><filter id="jt-wc" x="-12%" y="-12%" width="124%" height="124%">' +
    '<feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="2" seed="4" result="n"/>' +
    '<feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="d"/>' +
    '<feGaussianBlur in="d" stdDeviation=".3"/></filter></defs>';

  // Fläche (aquarellig) mit feiner Linie
  function sh(d, f, s, o) {
    return '<path d="' + d + '" fill="' + f + '" opacity="' + (o || 0.9) + '" filter="url(#jt-wc)"/>' +
      (s ? '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width=".9" stroke-linejoin="round" stroke-linecap="round" opacity=".6"/>' : '');
  }
  function el(cx, cy, rx, ry, rot, f, s, o) {
    var tr = rot ? ' transform="rotate(' + rot + ' ' + r1(cx) + ' ' + r1(cy) + ')"' : '';
    var a = ' cx="' + r1(cx) + '" cy="' + r1(cy) + '" rx="' + r1(rx) + '" ry="' + r1(ry) + '"' + tr;
    return '<ellipse' + a + ' fill="' + f + '" opacity="' + (o || 0.9) + '" filter="url(#jt-wc)"/>' +
      (s ? '<ellipse' + a + ' fill="none" stroke="' + s + '" stroke-width=".9" opacity=".6"/>' : '');
  }
  function ln(d, s, w, o) {
    return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + (w || 1) + '" stroke-linecap="round" stroke-linejoin="round" opacity="' + (o || 0.85) + '"/>';
  }
  function hi(d, f, o) { return '<path d="' + d + '" fill="' + (f || '#fff') + '" opacity="' + (o || 0.35) + '"/>'; }
  function dot(x, y, r, f, o) { return '<circle cx="' + r1(x) + '" cy="' + r1(y) + '" r="' + r1(r) + '" fill="' + f + '" opacity="' + (o || 0.9) + '"/>'; }

  // Blatt von (x1,y1) bis zur Spitze (x2,y2), Breite w; mit Mittelrippe
  function leaf(x1, y1, x2, y2, w, f, s, rib) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1;
    var px = -dy / len * w, py = dx / len * w;
    var d = 'M' + r1(x1) + ' ' + r1(y1) + 'Q' + r1(mx + px) + ' ' + r1(my + py) + ' ' + r1(x2) + ' ' + r1(y2) +
      'Q' + r1(mx - px) + ' ' + r1(my - py) + ' ' + r1(x1) + ' ' + r1(y1) + 'Z';
    return sh(d, f, s) + (rib === false ? '' : ln('M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(x1 + dx * 0.85) + ' ' + r1(y1 + dy * 0.85), s || K.gruenD, 0.6, 0.45));
  }
  // gelapptes Blatt entlang einer Achse (Eiche, Efeu-artig): Rand aus Punkten
  function lobed(x1, y1, x2, y2, W, lobes, depth, f, s) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / len, ny = dx / len, A = [], B = [], n = 48;
    for (var i = 0; i <= n; i++) {
      var t = i / n, w = W * Math.pow(Math.sin(Math.PI * t), 0.75) * (1 - depth + depth * Math.abs(Math.sin(lobes * Math.PI * t)));
      var cx = x1 + dx * t, cy = y1 + dy * t;
      A.push(r1(cx + nx * w) + ' ' + r1(cy + ny * w)); B.unshift(r1(cx - nx * w) + ' ' + r1(cy - ny * w));
    }
    var d = 'M' + A.join('L') + 'L' + B.join('L') + 'Z';
    return sh(d, f, s) + ln('M' + r1(x1) + ' ' + r1(y1) + 'L' + r1(x1 + dx * 0.9) + ' ' + r1(y1 + dy * 0.9), s, 0.7, 0.5);
  }
  // sternförmiges Blatt (Ahorn, Efeu): Radius wechselt mit den Lappen
  function starLeaf(cx, cy, R, lobes, depth, rot, f, s) {
    var pts = [], n = 120;
    for (var i = 0; i <= n; i++) {
      var th = (i / n) * Math.PI * 2, a = th + (rot || 0) * Math.PI / 180;
      var k = Math.pow(Math.abs(Math.cos(th * lobes / 2)), 0.55);
      var serr = 1 + 0.05 * Math.sin(th * lobes * 5);
      var r = R * (1 - depth + depth * k) * serr;
      pts.push(r1(cx + Math.sin(a) * r) + ' ' + r1(cy - Math.cos(a) * r));
    }
    var d = 'M' + pts.join('L') + 'Z';
    var veins = '';
    for (var j = 0; j < lobes; j++) {
      var b = (j / lobes) * Math.PI * 2 + (rot || 0) * Math.PI / 180;
      veins += 'M' + r1(cx) + ' ' + r1(cy) + 'L' + r1(cx + Math.sin(b) * R * 0.85) + ' ' + r1(cy - Math.cos(b) * R * 0.85);
    }
    return sh(d, f, s) + ln(veins, s, 0.6, 0.45);
  }
  function spiral(cx, cy, r0, r2, turns, start) {
    var p = [], n = Math.round(turns * 30);
    for (var i = 0; i <= n; i++) {
      var t = i / n, th = (start || 0) + t * turns * Math.PI * 2, r = r0 + (r2 - r0) * t;
      p.push(r1(cx + Math.cos(th) * r) + ' ' + r1(cy + Math.sin(th) * r));
    }
    return 'M' + p.join('L');
  }
  // Blütenblätter rund um eine Mitte
  function petals(cx, cy, n, len, wid, rot0, f, s, o) {
    var g = '';
    for (var i = 0; i < n; i++) {
      var a = (rot0 || 0) + i * 360 / n;
      g += '<g transform="rotate(' + r1(a) + ' ' + r1(cx) + ' ' + r1(cy) + ')">' + el(cx, cy - len / 2 - 1, wid, len / 2, 0, f, s, o) + '</g>';
    }
    return g;
  }
  function feather(base, dark, tip) {
    var g = sh('M26 90C26 66 42 38 78 10C80 34 70 62 36 84Z', base, dark);
    g += sh('M26 90C22 70 34 44 62 22C52 40 42 60 34 80Z', base, dark, 0.7);
    if (tip) g += sh('M64 22C70 16 74 12 78 10C80 18 78 26 74 32Z', tip, null, 0.75);
    var barbs = '';
    for (var i = 0; i < 9; i++) { var t = 0.18 + i * 0.08, x = 24 + 52 * t, y = 94 - 82 * t; barbs += 'M' + r1(x) + ' ' + r1(y) + 'l' + r1(10 + i) + ' ' + r1(2 - i * 0.6); }
    g += ln(barbs, dark, 0.5, 0.4);
    g += ln('M20 98C28 74 44 44 78 10', K.walnuss, 1.2, 0.8);
    g += ln('M26 84C24 80 22 78 20 77M28 80C26 77 23 76 21 74', base, 0.8, 0.7);
    return g;
  }
  function apple(c1, c2) {
    var d = 'M50 30C40 22 17 26 17 52C17 74 33 90 50 86C67 90 83 74 83 52C83 26 60 22 50 30Z';
    return sh(d, c1, K.krappD) + sh('M50 32C64 26 80 34 80 52C80 64 74 74 66 80C70 66 66 44 50 32Z', c2, null, 0.55) +
      hi('M28 42C30 36 36 33 40 34C36 38 32 42 30 48Z') + ln('M50 32C50 24 52 18 56 14', K.walnuss, 2.2) + leaf(53, 20, 74, 12, 6, K.gruenH, K.gruen);
  }
  function walnut(f, s, shine) {
    var d = 'M50 18C68 18 80 32 80 52C80 72 68 86 50 86C32 86 20 72 20 52C20 32 32 18 50 18Z';
    return sh(d, f, s) + ln('M50 18C46 34 54 50 48 66C46 76 50 82 50 86', s, 1.2, 0.7) +
      ln('M32 34C36 40 30 46 34 52M66 32C62 40 70 46 64 54M30 62C36 66 34 72 40 76M70 62C64 66 68 72 60 78', s, 0.8, 0.5) +
      hi('M30 30C34 24 40 22 46 22C38 28 34 34 32 40Z', '#fff', shine || 0.3);
  }
  function daisy(cx, cy, n, len, wid, petal, edge, mid) {
    return petals(cx, cy, n, len, wid, 0, petal, edge, 0.95) + el(cx, cy, len * 0.36, len * 0.36, 0, mid, K.ockerD) +
      dot(cx - len * 0.1, cy - len * 0.1, len * 0.1, '#fff', 0.35);
  }

  var ITEMS = [
    /* ---------- Frühling ---------- */
    { id: 'f_krokus', n: 'Krokus', a: 'einen Krokus', draw: function () {
      return sh('M48 95C40 78 38 62 41 47C44 62 47 78 50 95Z', K.gruenH, K.gruen) + sh('M52 95C60 80 63 66 61 51C57 66 54 80 50 95Z', K.gruenH, K.gruen) +
        ln('M50 95C50 82 50 72 50 61', '#ddd3bd', 3) +
        sh('M50 63C38 57 35 37 43 22C48 31 52 47 50 63Z', K.violett, K.violettD) + sh('M50 63C62 57 65 37 57 22C52 31 48 47 50 63Z', K.violett, K.violettD) +
        sh('M50 63C44 49 44 31 50 16C56 31 56 49 50 63Z', K.violettH, K.violettD) + ln('M50 58L50 25M46 56L44 32M54 56L56 32', K.violettD, 0.6, 0.45) +
        ln('M50 52L50 36M48 52L47 40M52 52L53 40', K.orange, 1.4);
    } },
    { id: 'f_feder', n: 'Vogelfeder', a: 'eine Vogelfeder', draw: function () { return feather('#aab4bd', '#5f6b77', '#6c625a'); } },
    { id: 'f_kaetzchen', n: 'Weidenkätzchen', a: 'ein Weidenkätzchen', draw: function () {
      var g = ln('M14 92C30 74 48 52 86 12', K.walnuss, 2.6);
      [[28, 76, 1], [42, 60, -1], [56, 45, 1], [70, 29, -1]].forEach(function (p) {
        var x = p[0] + p[2] * 6, y = p[1] - 4 + p[2] * 2;
        g += el(p[0] + p[2] * 2, p[1] + 1, 2.4, 3.2, 40, K.walnussH, K.walnuss) + el(x, y, 5.4, 8.6, p[2] > 0 ? 40 : -20, '#d9d4c9', '#8f8a80') +
          dot(x - 1.5, y - 2, 1.6, '#fff', 0.5);
      });
      return g + dot(72, 21, 1, K.reseda) + dot(69, 24, 1, K.reseda) + dot(74, 26, 0.9, K.reseda);
    } },
    { id: 'f_schnecke', n: 'Schneckenhaus', a: 'ein Schneckenhaus', draw: function () {
      return sh('M48 82C30 82 20 70 20 54C20 38 32 26 48 26C64 26 76 38 76 54C76 64 72 72 66 76L80 84Z', K.ockerH, K.ockerD) +
        ln(spiral(47, 54, 1.5, 26, 2.6, 0), '#b9814a', 5, 0.35) + ln(spiral(47, 54, 1.5, 26, 2.6, 0), K.walnuss, 1.1, 0.75) +
        sh('M66 76C72 80 78 86 82 86C76 90 66 88 60 82Z', K.creme, K.ockerD) + hi('M30 40C34 34 40 31 46 31C40 35 35 40 32 46Z');
    } },
    { id: 'f_ei', n: 'gefärbtes Ei', a: 'ein gefärbtes Ei', draw: function () {
      var g = sh('M50 12C67 12 80 40 80 60C80 79 67 92 50 92C33 92 20 79 20 60C20 40 33 12 50 12Z', '#c4825a', '#8a5634');
      g += ln('M50 82L50 30', '#efd6b8', 1.3, 0.8);
      for (var i = 0; i < 6; i++) { var y = 74 - i * 8, w = 11 - i * 1.3; g += el(50 - w / 2 - 1, y - 2, w / 2, 2.2, -25, '#efd6b8', null, 0.8) + el(50 + w / 2 + 1, y - 2, w / 2, 2.2, 25, '#efd6b8', null, 0.8); }
      return g + hi('M32 34C36 24 42 18 48 17C42 24 38 30 35 40Z', '#fff', 0.3);
    } },
    { id: 'f_schneegloeckchen', n: 'Schneeglöckchen', a: 'ein Schneeglöckchen', draw: function () {
      return sh('M44 96C38 78 38 60 42 44C44 60 46 78 47 96Z', K.gruenH, K.gruen) + sh('M56 96C60 80 60 66 57 54C54 66 53 80 52 96Z', K.gruenH, K.gruen) +
        ln('M50 96C50 62 52 34 64 26C70 23 72 27 72 31', K.gruen, 1.6) + el(72, 34, 2.4, 3, 0, K.gruen) +
        sh('M72 37C63 42 61 56 65 65C70 59 72 49 72 37Z', K.weiss, K.grau) + sh('M72 37C81 42 83 56 79 65C74 59 72 49 72 37Z', K.weiss, K.grau) +
        sh('M72 37C68 46 68 58 72 66C76 58 76 46 72 37Z', '#eef0e6', K.grau) + ln('M70 63Q72 60 74 63', K.gruen, 1.2);
    } },
    { id: 'f_gaensebluemchen', n: 'Gänseblümchen', a: 'ein Gänseblümchen', draw: function () {
      return ln('M50 96C50 82 52 66 50 52', K.gruen, 1.6) + leaf(50, 94, 30, 84, 4, K.gruenH, K.gruen) + leaf(50, 94, 70, 86, 4, K.gruenH, K.gruen) +
        petals(50, 40, 20, 19, 2.4, 0, K.weiss, K.roseD, 0.95) + petals(50, 40, 20, 6, 1.6, 9, K.rose, null, 0.5) +
        el(50, 40, 6.5, 6.5, 0, K.gold, K.ockerD) + dot(48, 38, 1.8, '#fff', 0.4);
    } },
    { id: 'f_pusteblume', n: 'Pusteblume', a: 'eine Pusteblume', draw: function () {
      var g = ln('M50 97C50 82 49 66 50 50', '#8fa070', 1.6), rays = '', tufts = '';
      for (var i = 0; i < 30; i++) {
        var a = i * Math.PI * 2 / 30, x = 50 + Math.cos(a) * 23, y = 36 + Math.sin(a) * 23;
        rays += 'M' + r1(50 + Math.cos(a) * 4) + ' ' + r1(36 + Math.sin(a) * 4) + 'L' + r1(x) + ' ' + r1(y);
        tufts += 'M' + r1(x) + ' ' + r1(y) + 'l' + r1(Math.cos(a - 0.5) * 3.5) + ' ' + r1(Math.sin(a - 0.5) * 3.5) + 'M' + r1(x) + ' ' + r1(y) + 'l' + r1(Math.cos(a + 0.5) * 3.5) + ' ' + r1(Math.sin(a + 0.5) * 3.5);
      }
      return g + '<circle cx="50" cy="36" r="27" fill="#eef0ea" opacity=".5" filter="url(#jt-wc)"/>' + ln(rays, '#b9b8ae', 0.6, 0.8) + ln(tufts, '#9d9b90', 0.6, 0.8) + el(50, 36, 4.5, 4.5, 0, '#a99b74', K.walnuss);
    } },
    { id: 'f_schluesselblume', n: 'Schlüsselblume', a: 'eine Schlüsselblume', draw: function () {
      var g = leaf(50, 94, 30, 70, 9, K.gruenH, K.gruen) + leaf(50, 94, 70, 72, 9, K.gruenH, K.gruen) + ln('M50 96C50 70 50 48 52 34', '#97a56c', 2);
      [[36, 30], [44, 22], [56, 20], [66, 28], [62, 40], [40, 42]].forEach(function (p) {
        g += ln('M52 34L' + p[0] + ' ' + p[1], '#97a56c', 1.1) + el(p[0], p[1], 3.4, 6, Math.atan2(p[0] - 52, 34 - p[1]) * 57, '#c9c98e', K.gruen) +
          el(p[0] + (p[0] - 52) * 0.25, p[1] - (34 - p[1]) * 0.25, 4.6, 4.6, 0, '#e8c34e', K.ockerD) + dot(p[0] + (p[0] - 52) * 0.25, p[1] - (34 - p[1]) * 0.25, 1.4, K.orange);
      });
      return g;
    } },
    { id: 'f_veilchen', n: 'Veilchen', a: 'ein Veilchen', draw: function () {
      return sh('M30 92C18 80 20 62 32 60C38 60 42 66 42 72C42 62 50 58 54 64C60 74 46 88 30 92Z', K.gruenH, K.gruen) +
        ln('M50 96C52 80 54 60 56 46', K.gruen, 1.4) +
        el(48, 32, 7, 10, -20, K.violett, K.violettD) + el(64, 32, 7, 10, 20, K.violett, K.violettD) +
        el(46, 46, 7, 6, -40, K.violettH, K.violettD) + el(66, 46, 7, 6, 40, K.violettH, K.violettD) +
        el(56, 54, 8, 8, 0, K.violett, K.violettD) + ln('M56 48L56 56M53 48L51 54M59 48L61 54', K.violettD, 0.6, 0.6) + dot(56, 45, 2.4, '#f2e8c8') + dot(56, 45, 1.1, K.gold);
    } },
    { id: 'f_knospe', n: 'Kastanienknospe', a: 'eine Kastanienknospe', draw: function () {
      return ln('M24 96C34 80 42 66 50 50', K.walnussH, 3.6) + ln('M30 86Q36 88 40 82', K.walnuss, 0.9) + dot(36, 76, 0.9, K.creme) + dot(44, 64, 0.9, K.creme) +
        leaf(52, 40, 22, 26, 8, K.gruenH, K.gruen) + leaf(52, 40, 50, 6, 7, '#b8c98f', K.gruen) + leaf(52, 40, 82, 20, 8, K.gruenH, K.gruen) + leaf(52, 40, 80, 46, 6, '#b8c98f', K.gruen) +
        sh('M46 54C42 48 44 40 50 34C56 38 58 46 54 54Z', '#8a4f33', K.walnuss) + sh('M45 56C40 50 40 44 42 40C46 46 48 52 50 56Z', '#a1603d', K.walnuss, 0.8) +
        hi('M47 48C47 44 48 40 50 38C49 42 49 46 49 50Z', '#fff', 0.5);
    } },
    { id: 'f_moos', n: 'Moospolster', a: 'ein Moospolster', draw: function () {
      var g = sh('M12 78C14 56 30 42 50 44C70 42 86 56 88 78C70 84 30 84 12 78Z', K.moos, K.gruenD), t = '';
      for (var i = 0; i < 46; i++) { var x = 18 + (i * 37 % 64), y = 52 + (i * 23 % 26), a = (i % 5) - 2; if ((x - 50) * (x - 50) / 1300 + (y - 70) * (y - 70) / 600 < 1) t += 'M' + x + ' ' + y + 'l' + a + ' -3'; }
      g += ln(t, K.gruenH, 1, 0.8);
      return g + ln('M38 46C38 36 36 28 34 22M58 46C58 34 60 26 62 18', '#9a7d4c', 0.7) + el(34, 20, 1.6, 3, -10, K.walnussH) + el(62, 16, 1.6, 3, 12, K.walnussH);
    } },
    { id: 'f_eierschale', n: 'blaue Eierschale', a: 'eine blaue Eierschale', draw: function () {
      return sh('M20 52C20 74 33 90 50 90C67 90 80 74 80 52L74 47L67 54L59 45L51 53L43 45L35 53L27 46Z', '#9fc4c0', '#5f8d88') +
        sh('M27 50L35 57L43 49L51 57L59 49L67 58L74 51C72 56 68 58 64 60C54 62 44 62 34 60C30 58 28 54 27 50Z', '#d6e8e4', null, 0.7) +
        dot(40, 72, 1.3, '#6f6450', 0.5) + dot(58, 78, 1, '#6f6450', 0.5) + dot(64, 68, 1.4, '#6f6450', 0.45) + dot(34, 80, 0.9, '#6f6450', 0.5) +
        hi('M28 66C30 76 36 82 42 85C34 82 28 74 27 66Z', '#fff', 0.45);
    } },
    { id: 'f_kiesel', n: 'Bachkiesel', a: 'einen Bachkiesel', draw: function () {
      return sh('M16 62C16 45 33 34 52 34C71 34 86 45 86 60C86 75 69 84 50 84C31 84 16 77 16 62Z', '#a7a196', '#6f6b62') +
        ln('M20 54C34 64 66 66 84 54', '#f0ede4', 2, 0.75) + sh('M22 66C30 76 50 80 70 76C60 82 34 82 22 66Z', '#8b867b', null, 0.45) + hi('M30 44C38 39 48 38 56 39C46 41 38 44 32 48Z', '#fff', 0.5);
    } },
    { id: 'f_birkenzweig', n: 'Birkenzweig', a: 'einen Birkenzweig', draw: function () {
      var g = ln('M12 90C32 72 56 46 88 14', '#7d5a42', 1.6);
      [[26, 77, 14, 60], [40, 62, 54, 72], [52, 50, 40, 34], [64, 38, 80, 46], [76, 26, 66, 10], [86, 16, 96, 8]].forEach(function (p, i) {
        g += leaf(p[0], p[1], p[2], p[3], 5 - (i > 4 ? 1.5 : 0), i % 2 ? '#b9cb8c' : '#a7bd78', K.gruen);
      });
      return g + el(80, 20, 2, 6, 40, '#9b7a52', K.walnuss);
    } },
    { id: 'f_apfelbluete', n: 'Apfelblüte', a: 'eine Apfelblüte', draw: function () {
      return ln('M50 96C48 82 48 72 50 62', K.walnussH, 2) + leaf(50, 70, 24, 80, 7, K.gruenH, K.gruen) + leaf(50, 72, 78, 84, 7, K.gruenH, K.gruen) +
        petals(50, 44, 5, 22, 10, 0, '#f6e6e2', K.roseD, 0.95) + petals(50, 44, 5, 10, 5, 0, K.rose, null, 0.55) +
        ln('M50 44L50 36M50 44L57 40M50 44L56 48M50 44L44 48M50 44L43 40', '#c8a060', 0.7) + dot(50, 36, 1.2, K.gold) + dot(57, 40, 1.2, K.gold) + dot(56, 48, 1.2, K.gold) + dot(44, 48, 1.2, K.gold) + dot(43, 40, 1.2, K.gold) + dot(50, 44, 2, '#b8c070');
    } },

    /* ---------- Sommer ---------- */
    { id: 's_muschel', n: 'Muschel', a: 'eine Muschel', draw: function () {
      var g = sh('M50 84L17 46C19 26 33 15 50 15C67 15 81 26 83 46Z', '#ead2bc', '#a77c5f'), r = '';
      for (var i = 0; i <= 10; i++) { var a = Math.PI * (1.12 + i * 0.076), x = 50 + Math.cos(a) * 38, y = 52 + Math.sin(a) * 36; r += 'M50 84L' + r1(x) + ' ' + r1(y); }
      g += ln(r, '#b38a6a', 0.9, 0.6) + sh('M50 84L30 62C34 48 42 40 50 38C58 40 66 48 70 62Z', K.rose, null, 0.4);
      return g + sh('M38 84L62 84L59 93L41 93Z', '#dcc0a4', '#a77c5f') + hi('M28 34C34 26 42 22 48 21C42 26 36 32 32 40Z', '#fff', 0.45);
    } },
    { id: 's_kirschen', n: 'Kirschen', a: 'zwei Kirschen', draw: function () {
      return ln('M36 62C38 44 50 24 62 13', K.gruen, 1.4) + ln('M64 64C62 46 62 28 62 13', K.gruen, 1.4) + leaf(62, 14, 86, 24, 7, K.gruenH, K.gruen) +
        el(35, 72, 13, 12.5, 0, '#a8322f', '#6e1f1d') + el(65, 74, 13, 12.5, 0, '#9a2b2b', '#6e1f1d') +
        hi('M27 66C29 62 33 60 36 60C33 63 31 66 30 70Z', '#fff', 0.5) + hi('M57 68C59 64 63 62 66 62C63 65 61 68 60 72Z', '#fff', 0.5);
    } },
    { id: 's_mohnkapsel', n: 'Mohnkapsel', a: 'eine Mohnkapsel', draw: function () {
      var g = ln('M50 97C50 82 50 70 50 58', '#8a9a72', 2.4) + sh('M34 42C34 27 66 27 66 42C66 56 59 62 50 62C41 62 34 56 34 42Z', '#a2b08c', '#68755a');
      g += el(50, 29, 15, 4.5, 0, '#7f8a6a', '#55604a') + ln('M36 29L64 29M38 26L62 32M38 32L62 26M50 25L50 33', '#55604a', 0.6, 0.6);
      return g + ln('M42 34C42 44 44 54 46 60M58 34C58 44 56 54 54 60', '#7d8a66', 0.7, 0.5) + hi('M38 38C40 33 44 31 47 31C44 34 41 38 40 44Z', '#fff', 0.35);
    } },
    { id: 's_bergkristall', n: 'Bergkristall', a: 'einen Bergkristall', draw: function () {
      return sh('M18 86C28 79 72 79 84 86C76 93 26 93 18 86Z', K.grau, K.grauD) +
        sh('M29 87L24 62L30 50L37 62L39 87Z', '#eaf0f2', K.waid, 0.85) + sh('M57 87L59 52L68 35L76 53L71 87Z', '#d6e2ea', K.waid, 0.85) +
        sh('M39 88L34 40L44 15L54 40L56 88Z', '#e3ecf0', K.waid, 0.85) +
        ln('M44 15L44 88M34 40L44 46L54 40M68 35L67 88M59 52L67 58L76 53M30 50L31 87', K.waidH, 0.7, 0.7) +
        hi('M37 44L42 22L42 60Z', '#fff', 0.6) + hi('M61 56L67 40L66 70Z', '#fff', 0.5);
    } },
    { id: 's_aehre', n: 'Kornähre', a: 'eine Kornähre', draw: function () {
      var g = ln('M50 98C50 80 50 64 50 48', K.reseda, 1.6), aw = '';
      for (var i = 0; i < 8; i++) {
        var y = 50 - i * 5, s = i % 2 ? 1 : -1;
        g += el(50 + s * 3.6, y, 3.4, 5.6, s * 24, K.ocker, K.ockerD);
        aw += 'M' + r1(50 + s * 5) + ' ' + r1(y - 4) + 'L' + r1(50 + s * (14 + i)) + ' ' + r1(y - 22 - i * 1.5);
      }
      return g + el(50, 12, 2.6, 4.5, 0, K.ocker, K.ockerD) + ln(aw + 'M50 8L50 -6', '#bfa25a', 0.6, 0.8);
    } },
    { id: 's_kornblume', n: 'Kornblume', a: 'eine Kornblume', draw: function () {
      var g = ln('M50 98C50 80 49 64 50 50', '#8a9b78', 1.6) + leaf(50, 80, 36, 60, 2.6, '#a3b08f', '#6d7a5c') + leaf(50, 74, 64, 58, 2.4, '#a3b08f', '#6d7a5c');
      g += sh('M42 52C42 42 58 42 58 52C58 58 54 60 50 60C46 60 42 58 42 52Z', '#a3b08f', '#6d7a5c') + ln('M44 50L56 50M45 55L55 55', '#6d7a5c', 0.5, 0.6);
      for (var i = 0; i < 11; i++) {
        var a = -160 + i * 14, rad = a * Math.PI / 180, x = 50 + Math.cos(rad) * 15, y = 42 + Math.sin(rad) * 15;
        g += '<g transform="rotate(' + r1(a + 90) + ' ' + r1(x) + ' ' + r1(y) + ')">' + sh('M' + r1(x - 3) + ' ' + r1(y + 7) + 'L' + r1(x - 5) + ' ' + r1(y - 7) + 'L' + r1(x - 2) + ' ' + r1(y - 5) + 'L' + r1(x) + ' ' + r1(y - 8) + 'L' + r1(x + 2) + ' ' + r1(y - 5) + 'L' + r1(x + 5) + ' ' + r1(y - 7) + 'L' + r1(x + 3) + ' ' + r1(y + 7) + 'Z', '#5a7fb6', '#3e5584') + '</g>';
      }
      return g + el(50, 44, 6, 5, 0, '#3e4f84', null, 0.9);
    } },
    { id: 's_erdbeere', n: 'Walderdbeere', a: 'eine Walderdbeere', draw: function () {
      var g = ln('M50 8C52 16 50 22 50 30', K.gruen, 1.4) + sh('M50 88C36 80 27 62 30 48C34 38 66 38 70 48C73 62 64 80 50 88Z', '#bf443a', '#86302a');
      [[40, 52], [50, 50], [60, 52], [44, 62], [56, 62], [50, 72], [38, 64], [62, 64], [46, 80], [54, 80]].forEach(function (p) { g += dot(p[0], p[1], 1, K.ockerH); });
      return g + petals(50, 40, 6, 12, 3, 0, K.gruenH, K.gruen) + hi('M36 48C38 44 42 43 45 43C41 46 38 50 37 55Z', '#fff', 0.4);
    } },
    { id: 's_lavendel', n: 'Lavendel', a: 'einen Lavendelzweig', draw: function () {
      var g = '';
      [[38, -10], [50, 0], [62, 10]].forEach(function (s) {
        var tx = s[0] + s[1] * 0.4;
        g += ln('M50 96Q' + s[0] + ' 60 ' + tx + ' 22', '#8a9a78', 1.3);
        for (var i = 0; i < 7; i++) { var t = i / 7, x = tx + (s[0] - tx) * t * 0.9, y = 22 + t * 28; g += el(x - 2, y, 2.4, 3.6, -20, K.violett, K.violettD) + el(x + 2, y + 2, 2.4, 3.6, 20, K.violettH, K.violettD); }
      });
      return g + ln('M46 92Q40 88 36 80M54 92Q60 88 64 82', '#8a9a78', 1.2);
    } },
    { id: 's_moewenfeder', n: 'Möwenfeder', a: 'eine Möwenfeder', draw: function () { return feather('#eceae4', '#8e8d88', '#5e5c58'); } },
    { id: 's_johanniskraut', n: 'Johanniskraut', a: 'eine Johanniskraut-Blüte', draw: function () {
      var g = ln('M50 98C50 80 50 66 50 54', K.gruen, 1.6) + leaf(50, 78, 30, 70, 4, K.gruenH, K.gruen) + leaf(50, 78, 70, 70, 4, K.gruenH, K.gruen);
      g += petals(50, 40, 5, 22, 7, 12, '#e8c13f', '#a7801c');
      var st = '';
      for (var i = 0; i < 24; i++) { var a = i * Math.PI * 2 / 24, r = 8 + (i % 3) * 2.5; st += 'M50 40L' + r1(50 + Math.cos(a) * r) + ' ' + r1(40 + Math.sin(a) * r); }
      return g + ln(st, '#c19a2a', 0.6, 0.9) + el(50, 40, 3, 3, 0, '#9fa64a') + dot(30, 30, 0.9, K.krappD, 0.6) + dot(68, 30, 0.9, K.krappD, 0.6);
    } },
    { id: 's_seekiesel', n: 'Seekiesel', a: 'einen Seekiesel', draw: function () {
      return sh('M14 58C14 44 30 36 50 36C72 36 88 44 88 58C88 72 72 80 50 80C28 80 14 72 14 58Z', '#8e9aa0', '#5c666b') +
        ln('M24 46C40 60 58 64 82 70', '#f2efe8', 2.6, 0.8) + ln('M30 74C48 70 60 72 72 76', '#b5bfc3', 1, 0.6) + hi('M26 46C34 41 44 40 52 40C44 43 36 46 30 50Z', '#fff', 0.45);
    } },
    { id: 's_himbeere', n: 'Himbeere', a: 'eine Himbeere', draw: function () {
      var g = ln('M50 6C50 14 50 20 50 26', K.gruen, 1.4) + petals(50, 30, 5, 12, 3, 36, K.gruenH, K.gruen);
      [[40, 42], [50, 40], [60, 42], [36, 52], [46, 51], [56, 51], [65, 53], [40, 62], [50, 61], [60, 62], [44, 72], [55, 72], [50, 81]].forEach(function (p) {
        g += el(p[0], p[1], 6, 5.8, 0, '#c4545e', '#8a2e3a') + dot(p[0] - 2, p[1] - 2, 1.3, '#fff', 0.45);
      });
      return g;
    } },
    { id: 's_klee', n: 'Kleeblatt', a: 'ein Kleeblatt', draw: function () {
      var g = ln('M50 96C50 80 48 64 50 50', K.gruen, 1.6);
      [0, 120, 240].forEach(function (a) {
        g += '<g transform="rotate(' + a + ' 50 40)">' + sh('M50 40C42 34 36 24 40 16C44 10 50 13 50 18C50 13 56 10 60 16C64 24 58 34 50 40Z', '#8fae6a', K.gruenD) +
          ln('M44 24Q50 28 56 24', '#d6e2c0', 1.2, 0.8) + ln('M50 38L50 18', K.gruenD, 0.6, 0.45) + '</g>';
      });
      return g;
    } },
    { id: 's_kamille', n: 'Kamille', a: 'eine Kamille', draw: function () {
      return ln('M50 98C50 82 48 66 40 48M50 76C54 64 60 54 66 44M48 66C46 56 52 40 54 26', '#8a9a68', 1.2) +
        daisy(40, 44, 14, 10, 1.8, K.weiss, K.grau, '#e2b83a') + daisy(66, 40, 14, 9, 1.7, K.weiss, K.grau, '#e2b83a') + daisy(54, 22, 14, 11, 2, K.weiss, K.grau, '#e2b83a');
    } },
    { id: 's_meerschnecke', n: 'Meeresschnecke', a: 'eine Meeresschnecke', draw: function () {
      var g = '', ax = 40, ay = 74, bx = 70, by = 14, n = 6;
      for (var i = n - 1; i >= 0; i--) {
        var t = i / n, x = ax + (bx - ax) * t, y = ay + (by - ay) * t, w = 22 * (1 - t) + 3;
        g += el(x, y, w, w * 0.62, -27, i % 2 ? '#e7cfae' : '#dcbf98', '#9a7656') + ln('M' + r1(x - w * 0.85) + ' ' + r1(y + w * 0.1) + 'Q' + r1(x) + ' ' + r1(y + w * 0.75) + ' ' + r1(x + w * 0.85) + ' ' + r1(y - w * 0.6), '#b0805a', 0.8, 0.55);
      }
      return g + sh('M26 78C22 66 34 60 44 64C52 70 50 84 40 88C32 88 28 84 26 78Z', '#f3e0cc', '#a77c5f') + sh('M32 78C32 72 38 70 42 72C46 76 44 82 38 84C34 82 32 80 32 78Z', '#e9b9a4', null, 0.7) +
        hi('M48 50C54 42 60 36 66 30C62 38 56 46 50 54Z', '#fff', 0.45);
    } },
    { id: 's_heckenrose', n: 'Heckenrose', a: 'eine Heckenrose', draw: function () {
      return leaf(50, 60, 20, 82, 7, K.gruenH, K.gruen) + leaf(50, 60, 82, 80, 7, K.gruenH, K.gruen) +
        petals(50, 44, 5, 24, 12, 18, '#e6aeb2', '#b77278') + petals(50, 44, 5, 12, 6, 18, '#f4d8d6', null, 0.6) +
        el(50, 44, 5, 5, 0, '#d9b54a', K.ockerD) + petals(50, 44, 16, 9, 0.7, 0, '#c9a040', null, 0.8);
    } },

    /* ---------- Herbst ---------- */
    { id: 'h_kastanie', n: 'Kastanie', a: 'eine Kastanie', draw: function () {
      return sh('M50 20C70 20 82 38 80 58C78 78 64 88 50 88C34 88 20 76 20 56C20 36 32 20 50 20Z', '#7a3f22', '#4d2716') +
        sh('M30 70C36 82 64 84 72 70C64 76 38 76 30 70Z', '#cdb08a', '#8a6a48', 0.9) +
        ln('M36 34C44 30 52 30 60 34M30 46C42 40 58 40 70 46', '#9a5c38', 0.8, 0.55) +
        hi('M32 38C36 28 44 24 52 24C44 28 38 34 35 44Z', '#fff', 0.4);
    } },
    { id: 'h_eichel', n: 'Eichel', a: 'eine Eichel', draw: function () {
      var g = ln('M50 28L55 12', K.walnuss, 2.4) + sh('M34 50C34 72 42 90 50 92C58 90 66 72 66 50Z', '#b88a4a', K.walnuss) + hi('M38 56C38 70 42 80 46 86C42 78 40 68 40 56Z', '#fff', 0.35);
      g += sh('M27 52C27 36 37 27 50 27C63 27 73 36 73 52C64 57 36 57 27 52Z', '#8b6d4a', K.walnuss);
      return g + ln('M32 44L40 36M38 48L50 34M46 50L60 34M56 50L68 38M34 38L46 50M44 32L60 50M56 30L70 46', '#6e5338', 0.6, 0.55);
    } },
    { id: 'h_hagebutte', n: 'Hagebutte', a: 'eine Hagebutte', draw: function () {
      return ln('M50 8C48 16 48 22 50 28', K.walnussH, 1.6) + leaf(49, 14, 30, 8, 5, K.gruenH, K.gruen) +
        sh('M50 28C64 28 72 46 70 62C68 78 58 86 50 86C42 86 32 78 30 62C28 46 36 28 50 28Z', '#c24a2c', '#7f2c1a') +
        ln('M50 86L42 96M50 86L50 98M50 86L58 96M50 86L38 90M50 86L62 90', '#4a3424', 0.9, 0.8) + hi('M38 44C40 36 44 32 48 31C44 36 41 42 40 50Z', '#fff', 0.45);
    } },
    { id: 'h_ahornfluegel', n: 'Ahornflügel', a: 'einen Ahornflügel', draw: function () {
      return sh('M46 70C40 58 24 40 12 26C22 20 40 34 52 64Z', '#d4b06e', K.walnussH) + sh('M54 70C60 58 76 40 88 26C78 20 60 34 48 64Z', '#cfa868', K.walnussH) +
        ln('M44 66C36 54 26 40 16 28M56 66C64 54 74 40 84 28M42 60C34 52 28 44 22 38M58 60C66 52 72 44 78 38', '#a88250', 0.6, 0.5) +
        el(44, 71, 7, 5.4, -30, '#a4774a', K.walnuss) + el(56, 71, 7, 5.4, 30, '#9c6f44', K.walnuss) + ln('M50 72L50 86', K.walnuss, 1);
    } },
    { id: 'h_ahornblatt', n: 'Ahornblatt', a: 'ein Ahornblatt', draw: function () {
      return ln('M50 54L52 97', '#8a4a2a', 1.6) + starLeaf(50, 46, 38, 5, 0.58, 0, '#c4582f', '#7c3218') +
        '<circle cx="50" cy="46" r="14" fill="#d8a043" opacity=".45" filter="url(#jt-wc)"/>';
    } },
    { id: 'h_apfel', n: 'Apfel', a: 'einen Apfel', draw: function () { return apple('#b8493a', '#c9b452'); } },
    { id: 'h_haselnuss', n: 'Haselnuss', a: 'eine Haselnuss', draw: function () {
      return sh('M50 34C66 34 74 50 74 64C74 80 64 90 50 90C36 90 26 80 26 64C26 50 34 34 50 34Z', '#a26f3e', '#5f3f22') +
        sh('M34 76C40 86 60 86 66 76C60 80 40 80 34 76Z', '#d0b88f', null, 0.9) + ln('M36 56C40 54 44 54 48 56M54 48C58 46 62 46 66 50', '#7a5230', 0.7, 0.5) +
        sh('M30 44C26 30 36 20 42 26C42 14 56 12 58 24C64 14 76 22 70 36C64 30 58 38 50 36C42 38 36 32 30 44Z', '#a9b46c', '#6d7a3e') + hi('M36 54C38 46 42 42 46 41C42 46 40 52 39 58Z', '#fff', 0.4);
    } },
    { id: 'h_buchecker', n: 'Buchecker', a: 'eine Buchecker', draw: function () {
      return ln('M50 96L50 76', K.walnuss, 2) + sh('M50 78C36 78 22 64 18 48C30 52 40 62 50 72Z', '#8d6a48', K.walnuss) + sh('M50 78C64 78 78 64 82 48C70 52 60 62 50 72Z', '#8d6a48', K.walnuss) +
        sh('M50 74C44 66 38 50 40 36C46 48 50 60 50 74Z', '#9a7652', K.walnuss) + sh('M50 74C56 66 62 50 60 36C54 48 50 60 50 74Z', '#9a7652', K.walnuss) +
        ln('M22 50l-4 -3M28 58l-4 -2M36 66l-3 -3M78 50l4 -3M72 58l4 -2M64 66l3 -3', K.walnuss, 0.8, 0.6) +
        sh('M41 68L36 30L48 26Z', '#6f4530', '#3f2618') + sh('M59 68L64 30L52 26Z', '#7a4c34', '#3f2618') + hi('M40 34L45 30L42 56Z', '#fff', 0.35);
    } },
    { id: 'h_kuerbis', n: 'Zierkürbis', a: 'einen Zierkürbis', draw: function () {
      return el(34, 60, 18, 24, -6, '#cf7a33', '#8a4a1e') + el(66, 60, 18, 24, 6, '#cf7a33', '#8a4a1e') + el(50, 60, 16, 26, 0, '#de8c40', '#8a4a1e') +
        ln('M50 36C48 30 50 24 54 18', '#6e6a3a', 3) + ln('M54 20C60 16 66 20 64 26', '#7f8c4c', 1, 0.7) + hi('M44 44C46 40 50 38 53 38C50 42 48 46 47 52Z', '#fff', 0.35);
    } },
    { id: 'h_vogelbeeren', n: 'Vogelbeeren', a: 'einen Zweig Vogelbeeren', draw: function () {
      var g = ln('M50 98C50 84 48 72 46 60', K.walnussH, 1.6) + ln('M46 62L40 50M46 62L50 48M46 62L58 52', '#8c6a4e', 1);
      for (var i = 0; i < 5; i++) { g += leaf(60 + i * 6, 90 - i * 8, 52 + i * 6, 82 - i * 8, 3, K.gruenH, K.gruen) + leaf(60 + i * 6, 90 - i * 8, 70 + i * 6, 88 - i * 8, 3, K.gruenH, K.gruen); }
      [[34, 46], [42, 44], [38, 38], [48, 40], [52, 46], [58, 42], [44, 34], [54, 34], [62, 48], [30, 40]].forEach(function (p) { g += el(p[0], p[1], 4.6, 4.4, 0, '#d0502c', '#8a2e18') + dot(p[0] - 1.4, p[1] - 1.4, 1, '#fff', 0.5); });
      return g;
    } },
    { id: 'h_eichenblatt', n: 'Eichenblatt', a: 'ein Eichenblatt', draw: function () {
      return ln('M50 92L52 98', '#7a5a30', 2) + lobed(50, 92, 46, 8, 20, 4.5, 0.42, '#b48a3c', '#6f5222') + ln('M50 70L36 64M49 56L64 50M48 42L34 36M47 28L58 22', '#6f5222', 0.5, 0.45);
    } },
    { id: 'h_walnuss', n: 'Walnuss', a: 'eine Walnuss', draw: function () { return walnut('#a88458', '#6a4f30'); } },
    { id: 'h_sonnenblume', n: 'Sonnenblumenkopf', a: 'einen Sonnenblumenkopf', draw: function () {
      var g = petals(50, 50, 22, 40, 4.6, 0, '#d6a63a', '#99701e') + petals(50, 50, 22, 34, 3.4, 8, '#c99530', '#99701e', 0.8) + el(50, 50, 22, 22, 0, '#5a3d26', '#3a2717');
      for (var i = 0; i < 70; i++) { var a = i * 2.39996, r = 1.9 * Math.sqrt(i); g += dot(50 + Math.cos(a) * r, 50 + Math.sin(a) * r, 0.9, '#a67c4a', 0.8); }
      return g;
    } },
    { id: 'h_birne', n: 'Birne', a: 'eine Birne', draw: function () {
      return sh('M50 18C58 18 60 30 62 42C64 52 78 58 78 72C78 86 64 92 50 92C36 92 22 86 22 72C22 58 36 52 38 42C40 30 42 18 50 18Z', '#bdb55e', '#7c7430') +
        '<ellipse cx="64" cy="72" rx="10" ry="12" fill="#c9774a" opacity=".35" filter="url(#jt-wc)"/>' +
        ln('M50 20C50 14 52 10 56 6', K.walnuss, 2) + dot(38, 66, 0.8, '#6e6a30', 0.6) + dot(44, 80, 0.8, '#6e6a30', 0.6) + dot(60, 84, 0.8, '#6e6a30', 0.6) + hi('M32 66C34 58 38 54 42 53C38 58 36 64 35 72Z', '#fff', 0.4);
    } },
    { id: 'h_aehrenbund', n: 'Ährenbund', a: 'einen Ährenbund', draw: function () {
      var g = '';
      [-24, -12, 0, 12, 24].forEach(function (a) {
        var t = '';
        for (var i = 0; i < 6; i++) { var y = 34 - i * 4.4, s = i % 2 ? 1 : -1; t += el(50 + s * 2.6, y, 2.4, 4, s * 24, K.ocker, K.ockerD); }
        g += '<g transform="rotate(' + a + ' 50 70)">' + ln('M50 96L50 34', K.reseda, 1.2) + t + ln('M48 14L44 2M52 14L56 2', '#bfa25a', 0.5, 0.8) + '</g>';
      });
      return g + sh('M42 64L58 64L58 70L42 70Z', K.krapp, K.krappD) + sh('M50 67C42 60 36 62 38 68C40 72 46 70 50 67Z', K.krapp, K.krappD) + sh('M50 67C58 60 64 62 62 68C60 72 54 70 50 67Z', K.krapp, K.krappD) +
        ln('M48 70L42 82M52 70L58 82', K.krapp, 2);
    } },
    { id: 'h_laterne', n: 'Laterne', a: 'eine kleine Laterne', draw: function () {
      return ln('M50 6L50 20', K.walnuss, 1.2) + ln('M30 30Q50 14 70 30', K.grauD, 0.9) +
        '<circle cx="50" cy="56" r="34" fill="#f3c46a" opacity=".22" filter="url(#jt-wc)"/>' +
        sh('M50 26C70 26 80 40 80 56C80 72 70 86 50 86C30 86 20 72 20 56C20 40 30 26 50 26Z', '#e9a447', '#a8651e') +
        sh('M50 38C60 38 66 46 66 56C66 66 60 74 50 74C40 74 34 66 34 56C34 46 40 38 50 38Z', '#f7d98c', null, 0.8) +
        ln('M24 48Q50 42 76 48M22 64Q50 70 78 64', '#c27b2e', 0.8, 0.6) + sh('M38 26L62 26L60 30L40 30Z', K.walnuss) + sh('M40 82L60 82L62 88L38 88Z', K.walnuss) +
        sh('M50 50C53 54 53 58 50 61C47 58 47 54 50 50Z', '#fff4cf', null, 0.9);
    } },

    /* ---------- Winter ---------- */
    { id: 'w_zapfen', n: 'Tannenzapfen', a: 'einen Tannenzapfen', draw: function () {
      var g = ln('M50 4L50 14', K.walnuss, 2) + sh('M50 12C64 14 70 34 70 54C70 76 60 94 50 94C40 94 30 76 30 54C30 34 36 14 50 12Z', '#8a5a36', '#4e321e'), sc = '';
      for (var row = 0; row < 9; row++) {
        var y = 20 + row * 8.4, w = 18 * Math.sin(Math.PI * (row + 1) / 10) + 4;
        for (var k = -1; k <= 1; k++) { var x = 50 + k * w * 0.62 + (row % 2 ? w * 0.3 : 0); if (Math.abs(x - 50) < w) sc += 'M' + r1(x - w * 0.34) + ' ' + r1(y) + 'Q' + r1(x) + ' ' + r1(y + 6) + ' ' + r1(x + w * 0.34) + ' ' + r1(y); }
      }
      return g + ln(sc, '#c49a6a', 1, 0.75) + hi('M38 30C40 22 44 18 48 17C44 24 42 32 41 42Z', '#fff', 0.3);
    } },
    { id: 'w_eiskristall', n: 'Eiskristall', a: 'einen Eiskristall', draw: function () {
      var arms = '';
      for (var i = 0; i < 6; i++) {
        var a = i * Math.PI / 3, c = Math.cos(a), s = Math.sin(a);
        var P = function (r, off) { var b = a + off; return r1(50 + Math.cos(b) * r) + ' ' + r1(50 + Math.sin(b) * r); };
        arms += 'M50 50L' + r1(50 + c * 38) + ' ' + r1(50 + s * 38);
        arms += 'M' + P(16, 0) + 'L' + P(22, 0.42) + 'M' + P(16, 0) + 'L' + P(22, -0.42) + 'M' + P(27, 0) + 'L' + P(32, 0.3) + 'M' + P(27, 0) + 'L' + P(32, -0.3);
      }
      return '<circle cx="50" cy="50" r="40" fill="#dfe8f0" opacity=".55" filter="url(#jt-wc)"/>' + ln(arms, '#7f9cb8', 2.2, 0.9) + ln(arms, '#f4f8fb', 0.7, 0.9) +
        '<path d="M50 43L56 46.5L56 53.5L50 57L44 53.5L44 46.5Z" fill="#c8d8e6" stroke="#7f9cb8" stroke-width=".8"/>';
    } },
    { id: 'w_kerzlein', n: 'Bienenwachs-Kerzlein', a: 'ein Bienenwachs-Kerzlein', draw: function () {
      var hex = '';
      for (var r = 0; r < 5; r++) for (var c = 0; c < 4; c++) { var x = 41 + c * 6 + (r % 2) * 3, y = 52 + r * 7; hex += 'M' + x + ' ' + y + 'l3 -2l3 2l0 3.5l-3 2l-3 -2Z'; }
      return '<circle cx="50" cy="30" r="22" fill="#ffe2a0" opacity=".35" filter="url(#jt-wc)"/>' +
        sh('M37 46L63 46L63 88C63 91 37 91 37 88Z', '#e3b75a', '#a87a2a') + ln(hex, '#b98a32', 0.5, 0.55) + hi('M40 48L44 48L44 86L40 86Z', '#fff', 0.3) +
        ln('M50 46L50 38', K.tinte, 1.2) + sh('M50 16C56 24 58 32 50 39C42 32 44 24 50 16Z', '#f0b23c', null, 0.9) + sh('M50 25C53 29 53 33 50 36C47 33 47 29 50 25Z', '#fff4cf', null, 0.95);
    } },
    { id: 'w_strohstern', n: 'Strohstern', a: 'einen Strohstern', draw: function () {
      var g = '';
      for (var i = 0; i < 8; i++) { g += '<g transform="rotate(' + (i * 22.5) + ' 50 50)">' + el(50, 50, 2.4, 40, 0, i % 2 ? '#e8cf8e' : '#dcb86a', '#a8813a') + ln('M50 12L50 88', '#f6e6b6', 0.5, 0.8) + '</g>'; }
      return g + '<circle cx="50" cy="50" r="5" fill="none" stroke="' + K.krapp + '" stroke-width="2"/>' + ln('M47 46L44 41M53 46L56 41', K.krapp, 1.2) + ln('M50 10Q44 2 50 0Q56 2 50 10', K.krapp, 0.8);
    } },
    { id: 'w_tannenzweig', n: 'Tannenzweig', a: 'einen Tannenzweig', draw: function () {
      var g = ln('M18 92C34 70 56 44 84 12', '#6b4a33', 2), n = '';
      for (var i = 0; i < 22; i++) {
        var t = 0.06 + i * 0.042, x = 18 + 66 * t + Math.sin(t * 3) * 2, y = 92 - 80 * t;
        n += 'M' + r1(x) + ' ' + r1(y) + 'l' + r1(-9 + Math.sin(i) * 2) + ' ' + r1(-5) + 'M' + r1(x) + ' ' + r1(y) + 'l' + r1(8) + ' ' + r1(5 + Math.cos(i) * 2);
      }
      return g + ln(n, '#3f5f45', 2.2, 0.85) + ln(n, '#7f9a72', 0.6, 0.6);
    } },
    { id: 'w_mistel', n: 'Mistelzweig', a: 'einen Mistelzweig', draw: function () {
      var g = ln('M50 96L50 64M50 64L34 40M50 64L66 40M34 40L26 24M34 40L42 22M66 40L58 22M66 40L74 24', '#9aa05a', 2.2);
      g += leaf(26, 24, 14, 6, 4.4, '#b7bb72', '#7a7e3a') + leaf(42, 22, 46, 4, 4.4, '#b7bb72', '#7a7e3a') + leaf(58, 22, 54, 4, 4.4, '#b7bb72', '#7a7e3a') + leaf(74, 24, 86, 6, 4.4, '#b7bb72', '#7a7e3a');
      return g + [[50, 62], [46, 66], [54, 66], [34, 38], [66, 38]].map(function (p) { return el(p[0], p[1], 3.6, 3.6, 0, '#f3f1e6', K.grau) + dot(p[0] - 1, p[1] - 1, 0.9, '#fff', 0.8); }).join('');
    } },
    { id: 'w_stechpalme', n: 'Stechpalmenzweig', a: 'einen Stechpalmenzweig', draw: function () {
      function holly(rot) {
        return '<g transform="rotate(' + rot + ' 50 60)">' + sh('M50 60C46 52 38 50 40 44C34 42 36 34 30 32C34 28 30 22 34 18C38 22 44 20 46 24C48 20 54 22 56 26C58 22 64 24 64 28C60 32 64 38 60 42C62 48 56 54 50 60Z', '#3f6a4a', '#2a4632') +
          ln('M50 60L38 22', '#8fae94', 0.7, 0.7) + hi('M40 36C40 30 42 26 44 24C43 28 42 32 42 38Z', '#fff', 0.35) + '</g>';
      }
      return holly(-34) + holly(28) + el(46, 64, 5.4, 5.4, 0, '#b8322a', '#7a1f1a') + el(56, 64, 5.4, 5.4, 0, '#b8322a', '#7a1f1a') + el(51, 72, 5.4, 5.4, 0, '#a82c26', '#7a1f1a') +
        dot(44.5, 62.5, 1.2, '#fff', 0.6) + dot(54.5, 62.5, 1.2, '#fff', 0.6) + dot(49.5, 70.5, 1.2, '#fff', 0.6);
    } },
    { id: 'w_goldnuss', n: 'goldene Nuss', a: 'eine goldene Nuss', draw: function () { return walnut('#cfa840', '#8a6a1c', 0.6) + dot(36, 30, 1.4, '#fff8dc', 0.9) + dot(64, 60, 1, '#fff8dc', 0.8); } },
    { id: 'w_mandarine', n: 'Mandarine', a: 'eine Mandarine', draw: function () {
      var g = sh('M50 26C68 26 82 38 82 56C82 74 68 86 50 86C32 86 18 74 18 56C18 38 32 26 50 26Z', '#d9782f', '#975018');
      for (var i = 0; i < 18; i++) g += dot(26 + (i * 41 % 50), 36 + (i * 29 % 42), 0.7, '#b85f20', 0.6);
      return g + ln('M50 28C50 22 52 18 54 16', K.walnuss, 1.6) + leaf(53, 18, 76, 12, 6, '#577a45', K.gruenD) + hi('M28 46C32 38 38 34 44 33C38 38 34 44 32 52Z', '#fff', 0.4);
    } },
    { id: 'w_sternanis', n: 'Sternanis', a: 'einen Sternanis', draw: function () {
      var g = '';
      for (var i = 0; i < 8; i++) {
        g += '<g transform="rotate(' + (i * 45) + ' 50 50)">' + sh('M50 50C44 40 44 24 50 14C56 24 56 40 50 50Z', '#8a4f2e', '#4e2a16') + el(50, 30, 2.6, 4, 0, '#c99a62', '#7a4a26') + '</g>';
      }
      return g + el(50, 50, 4, 4, 0, '#6e3c22');
    } },
    { id: 'w_wolle', n: 'Schafwolle', a: 'ein Büschel Schafwolle', draw: function () {
      var g = '';
      [[34, 58, 16], [50, 50, 18], [66, 58, 16], [44, 68, 15], [58, 68, 14], [28, 68, 11], [72, 68, 11]].forEach(function (c) { g += el(c[0], c[1], c[2], c[2] * 0.8, 0, '#efe4cb', '#a89c82'); });
      return g + ln('M36 56c3 -4 6 0 4 3M52 48c3 -4 6 0 4 3M62 64c3 -4 6 0 4 3M44 66c-3 -3 -6 1 -4 4', '#a89c82', 0.9, 0.9);
    } },
    { id: 'w_rinde', n: 'Birkenrinde', a: 'ein Stück Birkenrinde', draw: function () {
      return sh('M18 36C30 28 70 28 84 36C88 50 88 64 84 74C70 82 30 82 18 74C14 62 14 48 18 36Z', '#efebe2', '#9a958a') +
        sh('M84 36C90 42 90 68 84 74C80 64 80 46 84 36Z', '#c9a888', '#8a6a4e') +
        ln('M26 44L38 44M48 40L54 40M30 58L46 58M60 52L72 52M36 70L44 70M58 66L68 66M22 50L26 50M66 42L76 42', '#3f3a34', 1.6, 0.75) + ln('M20 52L80 50M20 64L80 62', '#d9d3c6', 0.6, 0.7);
    } },
    { id: 'w_laerchenzapfen', n: 'Lärchenzapfen', a: 'einen Lärchenzapfen', draw: function () {
      var g = ln('M10 90C30 80 56 70 92 66', '#7a5a42', 1.8) + ln('M50 74L50 62', '#7a5a42', 1.6) + ln('M72 70l6 -8M80 68l8 -6M64 72l4 -10', '#8aa46e', 0.8, 0.8);
      g += el(50, 40, 17, 22, 0, '#8a5a36', '#4e321e');
      [[56, 3, 13], [48, 4, 15], [40, 4, 15], [32, 3, 13], [24, 2, 10]].forEach(function (row, k) {
        var y = row[0], cnt = row[1], w = row[2];
        for (var i = 0; i < cnt; i++) {
          var x = 50 - w + (2 * w) * (i + 0.5) / cnt;
          g += sh('M' + r1(x - 6) + ' ' + y + 'C' + r1(x - 6) + ' ' + (y - 8) + ' ' + r1(x + 6) + ' ' + (y - 8) + ' ' + r1(x + 6) + ' ' + y + 'C' + r1(x + 3) + ' ' + (y + 2) + ' ' + r1(x - 3) + ' ' + (y + 2) + ' ' + r1(x - 6) + ' ' + y + 'Z', k % 2 ? '#b07e52' : '#a3714a', '#5e3c22');
        }
      });
      return g + hi('M38 30C40 24 44 21 47 20C44 25 42 30 41 36Z', '#fff', 0.3);
    } },
    { id: 'w_efeu', n: 'Efeuranke', a: 'eine Efeuranke', draw: function () {
      return ln('M12 90C30 80 40 62 50 50C60 38 72 30 90 22', '#7a5a42', 1.4) +
        starLeaf(30, 76, 14, 5, 0.32, -20, '#3d5f44', '#24402c') + starLeaf(56, 44, 13, 5, 0.32, 15, '#4a6e4e', '#24402c') + starLeaf(80, 24, 10, 5, 0.32, 40, '#557a58', '#24402c') +
        ln('M30 76L30 66M30 76L22 70M30 76L38 70', '#a9c0a6', 0.6, 0.6);
    } },
    { id: 'w_winterapfel', n: 'roter Winterapfel', a: 'einen roten Winterapfel', draw: function () { return apple('#a8322f', '#c0573a'); } },
    { id: 'w_zimt', n: 'Zimtstange', a: 'zwei Zimtstangen', draw: function () {
      function stick(y, rot) {
        return '<g transform="rotate(' + rot + ' 50 ' + y + ')">' + sh('M16 ' + (y - 6) + 'L84 ' + (y - 6) + 'L84 ' + (y + 6) + 'L16 ' + (y + 6) + 'Z', '#9a5a32', '#5e3418') +
          ln('M20 ' + (y - 2) + 'L80 ' + (y - 2), '#b97a4a', 0.8, 0.7) + el(84, y, 3, 6, 0, '#b2733f', '#5e3418') + ln(spiral(84, y, 0.5, 4.6, 1.6, 0), '#5e3418', 0.6, 0.8) + '</g>';
      }
      return stick(46, -14) + stick(62, -4);
    } }
  ];
  var BY_ID = {};
  ITEMS.forEach(function (it) { it.s = SPREFIX[it.id.charAt(0)]; BY_ID[it.id] = it; });
  // Fundstücke der Woche: kommen aus den Wochen-Inhalten dazu (nicht in ITEMS, damit sie nie zufällig gezogen werden)
  var WK_RE = /^wk_(fr|so|he|wi)\d\d$/, WK_SEASON = { fr: 'fruehling', so: 'sommer', he: 'herbst', wi: 'winter' };
  function syncWeekItems() {
    var wo = L.content && L.content.wochen;
    if (!wo || typeof wo !== 'object') return;
    Object.keys(wo).forEach(function (id) {
      var m = WK_RE.exec(id), f = wo[id] && wo[id].fund;
      if (!m || BY_ID[id] || !f || typeof f.t !== 'string' || !f.t || typeof f.e !== 'string' || !f.e) return;
      var e = esc(f.e);
      BY_ID[id] = { id: id, n: f.t, a: f.t, s: WK_SEASON[m[1]], wk: true, e: f.e, draw: function () {
        return '<circle cx="50" cy="52" r="40" fill="#fbf6e9" opacity=".55" filter="url(#jt-wc)"/>' +
          '<text x="50" y="54" font-size="56" text-anchor="middle" dominant-baseline="central">' + e + '</text>';
      } };
    });
  }
  syncWeekItems();
  function itemsOf(season) { return ITEMS.filter(function (it) { return it.s === season; }); }

  var artCache = {};
  function itemSvg(id, label) {
    var it = BY_ID[id]; if (!it) return '';
    if (!artCache[id]) { try { artCache[id] = it.draw(); } catch (e) { artCache[id] = ''; } }
    return '<svg viewBox="-4 -8 108 108" ' + (label ? 'role="img" aria-label="' + esc(it.n) + '"' : 'aria-hidden="true"') + ' focusable="false">' + FILTER + artCache[id] + '</svg>';
  }

  /* ======================================================================
     Datum, Jahreszeit, Feste
     ====================================================================== */
  function now() { return L.store && L.store.now ? L.store.now() : new Date(); }
  function dkey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function seasonOf(d) { return L.store && L.store.season ? L.store.season(d) : SEASONS[Math.floor(((d.getMonth() + 10) % 12) / 3)]; }
  // Schlüssel der laufenden Jahreszeit: Januar und Februar gehören zum Winter des Vorjahres
  function seasonKey(d) { d = d || now(); var s = seasonOf(d), y = d.getFullYear(); if (s === 'winter' && d.getMonth() < 2) y--; return y + '-' + s; }

  // Ostersonntag (Gaußsche Osterformel, gregorianisch)
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
      g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451), mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(y, mo - 1, da, 12);
  }
  function firstSundayOct(y) { var d = new Date(y, 9, 1, 12); while (d.getDay() !== 0) d.setDate(d.getDate() + 1); return d; }
  function daysBetween(a, b) { return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5); }

  // Feste: Tag, Fenster davor (pre) und danach (post), Begrüßung „bald“ und „heute“
  var FESTE = [
    { id: 'lichtmess', name: 'Lichtmess', item: 'w_kerzlein', date: function (y) { return new Date(y, 1, 2, 12); }, pre: 2, post: 0,
      soon: 'Bald ist Lichtmess. Die Tage werden schon wieder länger.',
      today: 'Heute ist Lichtmess. Die Tage werden wieder länger, und viele Menschen zünden am Abend Kerzen an.' },
    { id: 'ostern', name: 'Ostern', item: 'f_ei', date: easter, pre: 1, post: 1,
      soon: 'Morgen ist Ostern. Heute werden Eier mit Zwiebelschalen und Blättern gefärbt.',
      today: 'Frohe Ostern! Im Gras liegen bunte Eier versteckt, und die Weidenkätzchen blühen.' },
    { id: 'johanni', name: 'Johanni', item: 's_johanniskraut', date: function (y) { return new Date(y, 5, 24, 12); }, pre: 2, post: 0,
      soon: 'Bald ist Johanni. Die Tage sind jetzt am längsten.',
      today: 'Heute ist Johanni. Die Tage sind lang und hell, und am Abend brennt vielerorts ein Johannifeuer.' },
    { id: 'michaeli', name: 'Michaeli', item: 'h_ahornfluegel', date: function (y) { return new Date(y, 8, 29, 12); }, pre: 2, post: 0,
      soon: 'Bald ist Michaeli. Der Herbstwind ist gut für die Drachen.',
      today: 'Heute ist Michaeli. Im Herbstwind steigen bunte Drachen hoch in den Himmel, und man erzählt sich von Mut und Kraft.' },
    { id: 'erntedank', name: 'Erntedank', item: 'h_aehrenbund', date: firstSundayOct, pre: 2, post: 0,
      soon: 'Bald ist Erntedank. Das Korn ist eingebracht, die Äpfel sind gepflückt.',
      today: 'Heute ist Erntedank. Die Erntekrone aus Ähren ist geschmückt, und alle sagen Danke für Brot, Obst und Gemüse.' },
    { id: 'martini', name: 'Martini', item: 'h_laterne', date: function (y) { return new Date(y, 10, 11, 12); }, pre: 3, post: 0,
      soon: 'Bald ist Martini. Leuchtet deine Laterne schon?',
      today: 'Heute ist Martini. Am Abend gehen die Kinder mit Laternen durch die Straßen und singen Laternenlieder.' }
  ];
  function festNow(d) {
    d = d || now();
    for (var i = 0; i < FESTE.length; i++) {
      var f = FESTE[i], diff = daysBetween(d, f.date(d.getFullYear()));   // > 0: Fest kommt noch
      if (diff <= f.pre && diff >= -f.post) return { f: f, today: diff <= 0, soon: diff > 0 };
    }
    return null;
  }
  function norm(s) { return String(s || '').toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z]/g, ''); }

  /* ======================================================================
     Speicher ext.jahr (nur Grundwerte, robust gegen alte und kaputte Werte)
     ====================================================================== */
  function isObj(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }
  function num(v, min, max, dflt) { return typeof v === 'number' && isFinite(v) ? Math.max(min, Math.min(max, v)) : dflt; }
  function J() {
    var s = S();
    if (!isObj(s.ext)) s.ext = {};
    var j = s.ext.jahr;
    if (!isObj(j)) j = s.ext.jahr = {};
    j.v = 1;
    syncWeekItems();
    // Wochen-Fundstücke, deren Inhalt gerade nicht geladen ist, ruhen (statt zu verschwinden) und kommen zurück
    var ruhe = (Array.isArray(j.ruhe) ? j.ruhe : []).filter(function (e) { return isObj(e) && typeof e.k === 'string' && WK_RE.test(e.k); });
    var ruheK = (Array.isArray(j.ruheK) ? j.ruheK : []).filter(function (id) { return typeof id === 'string' && WK_RE.test(id); });
    if (Array.isArray(j.tisch)) j.tisch.forEach(function (e) { if (isObj(e) && typeof e.k === 'string' && WK_RE.test(e.k) && !BY_ID[e.k]) ruhe.push(e); });
    if (isObj(j.kiste)) SEASONS.forEach(function (se) {
      (Array.isArray(j.kiste[se]) ? j.kiste[se] : []).forEach(function (id) { if (typeof id === 'string' && WK_RE.test(id) && !BY_ID[id] && ruheK.indexOf(id) < 0) ruheK.push(id); });
    });
    var back = ruhe.filter(function (e) { return BY_ID[e.k]; }), backK = ruheK.filter(function (id) { return BY_ID[id]; });
    if (back.length) j.tisch = (Array.isArray(j.tisch) ? j.tisch : []).concat(back);
    if (backK.length) { if (!isObj(j.kiste)) j.kiste = {}; backK.forEach(function (id) { var se = BY_ID[id].s; if (!Array.isArray(j.kiste[se])) j.kiste[se] = []; j.kiste[se].push(id); }); }
    j.ruhe = ruhe.filter(function (e) { return !BY_ID[e.k]; }).slice(0, 60);
    j.ruheK = ruheK.filter(function (id) { return !BY_ID[id]; }).slice(0, 60);
    var wkIn = isObj(j.wk) ? j.wk : {}, wk2 = {};
    Object.keys(wkIn).forEach(function (id) { if (WK_RE.test(id) && typeof wkIn[id] === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(wkIn[id])) wk2[id] = wkIn[id]; });
    j.wk = wk2;
    if (typeof j.j !== 'string' || !/^\d{4}-(fruehling|sommer|herbst|winter)$/.test(j.j)) j.j = seasonKey();
    var kiste = isObj(j.kiste) ? j.kiste : {}, k2 = {};
    SEASONS.forEach(function (se) {
      var seen = {};
      k2[se] = (Array.isArray(kiste[se]) ? kiste[se] : []).filter(function (id) {
        if (typeof id !== 'string' || !BY_ID[id] || BY_ID[id].s !== se || seen[id]) return false;
        seen[id] = true; return true;
      });
    });
    j.kiste = k2;
    j.tisch = (Array.isArray(j.tisch) ? j.tisch : []).filter(function (e) { return isObj(e) && typeof e.k === 'string' && BY_ID[e.k]; }).map(function (e) {
      return { k: e.k, x: r1(num(e.x, 0, 100, 50)), y: r1(num(e.y, 0, 100, 50)), r: Math.round(num(e.r, -40, 40, 0)), t: Math.round(num(e.t, 0, 9e15, 0)) };
    });
    return j;
  }
  function toKiste(j, id) { var it = BY_ID[id]; if (!it) return; var a = j.kiste[it.s]; if (a.indexOf(id) < 0) a.push(id); }
  // Neue Jahreszeit: alles vom Tisch still in die Jahreskiste
  function roll(j) {
    var cur = seasonKey();
    if (j.j === cur) return false;
    j.tisch.forEach(function (e) { toKiste(j, e.k); });
    j.tisch = []; j.j = cur;
    return true;
  }
  function trim(j) {
    while (j.tisch.length > TABLE_MAX) {
      var oldest = 0;
      j.tisch.forEach(function (e, i) { if (e.t < j.tisch[oldest].t) oldest = i; });
      toKiste(j, j.tisch[oldest].k);
      j.tisch.splice(oldest, 1);
    }
  }
  // freier Platz auf dem Tuch: der Punkt mit dem größten Abstand zu den anderen (aus ein paar Versuchen)
  function freeSpot(list) {
    var best = null, bd = -1;
    for (var n = 0; n < 24; n++) {
      var x = 8 + Math.random() * 84, y = 14 + Math.random() * 72, md = 1e9;
      list.forEach(function (e) { var dx = e.x - x, dy = (e.y - y) * 0.7; md = Math.min(md, dx * dx + dy * dy); });
      if (md > bd) { bd = md; best = [x, y]; }
    }
    return best;
  }

  /* ---------- Fundstück wählen ---------- */
  function seasonOfPlace(place) {
    var sh = place && L.store.sheetDef ? L.store.sheetDef(place.sheet || 'dorf') : null;
    return sh && SEASONS.indexOf(sh.season) >= 0 ? sh.season : seasonOf(now());
  }
  function pickItem(season, j) {
    var fe = festNow();
    if (fe && fe.today && BY_ID[fe.f.item] && BY_ID[fe.f.item].s === season) {
      var onT = j.tisch.some(function (e) { return e.k === fe.f.item; });
      if (!onT) return fe.f.item;
    }
    var all = itemsOf(season).map(function (it) { return it.id; });
    var onTable = {}; j.tisch.forEach(function (e) { onTable[e.k] = true; });
    var fresh = all.filter(function (id) { return !onTable[id] && j.kiste[season].indexOf(id) < 0; });
    if (fresh.length) return rand(fresh);
    var notOn = all.filter(function (id) { return !onTable[id]; });
    return rand(notOn.length ? notOn : all);
  }
  // Fundstück eintragen; liefert {id, table: true/false}
  // Fundstück der Woche: das Blatt des Orts hat eins (C.wochen[blatt].fund) und es wurde noch nicht gefunden
  function weekFindFor(place, j) {
    var sid = place && place.sheet;
    if (!sid || !WK_RE.test(sid) || !BY_ID[sid] || !BY_ID[sid].wk) return '';
    if (j.wk[sid]) return '';
    var has = j.tisch.some(function (e) { return e.k === sid; }) || SEASONS.some(function (se) { return j.kiste[se].indexOf(sid) >= 0; });
    return has ? '' : sid;
  }
  function weekFound(sheetId) {
    var j = J();
    return !!j.wk[sheetId] || j.tisch.some(function (e) { return e.k === sheetId; }) || SEASONS.some(function (se) { return j.kiste[se].indexOf(sheetId) >= 0; });
  }
  function addFind(place) {
    var j = J(); roll(j);
    var wkId = weekFindFor(place, j);
    var season = wkId ? BY_ID[wkId].s : seasonOfPlace(place), id = wkId || pickItem(season, j), cur = seasonOf(now());
    var res = { id: id, table: season === cur, week: !!wkId };
    if (wkId) j.wk[wkId] = dkey(now());
    if (res.table) {
      var p = freeSpot(j.tisch);
      j.tisch.push({ k: id, x: r1(p[0]), y: r1(p[1]), r: Math.round(Math.random() * 30 - 15), t: Date.now() });
      trim(j);
    } else toKiste(j, id);
    j.last = dkey(now());
    L.store.save();
    return res;
  }

  /* ======================================================================
     Der Tisch (Bild): Wand, Seidentuch, Tisch mit Tuch, Zweig in der Vase
     ====================================================================== */
  var CLOTH = {
    fruehling: { c: '#b7cd94', d: '#86a466', l: '#dbe8c4', silk: '#e3edd2' },
    sommer: { c: '#e1c063', d: '#b8932f', l: '#f1dc9e', silk: '#f5e8be' },
    herbst: { c: '#b4613e', d: '#83402a', l: '#d39272', silk: '#ecd2c2' },
    winter: { c: '#6d6ba2', d: '#4c4a7c', l: '#9c9ac4', silk: '#d9d6ea' }
  };
  function wallSvg(se) {
    var c = CLOTH[se];
    return '<svg class="jt-wall-svg" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
      '<defs><filter id="jt-silk"><feTurbulence type="fractalNoise" baseFrequency=".012 .05" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="8"/><feGaussianBlur stdDeviation="1.4"/></filter>' +
      '<linearGradient id="jt-wallg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6f0e2"/><stop offset="1" stop-color="#ece2cc"/></linearGradient>' +
      '<radialGradient id="jt-light" cx=".5" cy=".1" r=".8"><stop offset="0" stop-color="#fffaf0" stop-opacity=".9"/><stop offset="1" stop-color="#fffaf0" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="1000" height="600" fill="url(#jt-wallg)"/><rect width="1000" height="600" fill="url(#jt-light)"/>' +
      '<g filter="url(#jt-silk)" opacity=".9">' +
        '<path d="M120 0H880C870 120 900 260 860 420C760 470 640 440 500 470C360 440 240 470 140 420C100 260 130 120 120 0Z" fill="' + c.silk + '" opacity=".85"/>' +
        '<path d="M120 0C180 60 260 70 330 40C360 140 330 300 300 450C240 460 180 450 140 420C100 260 130 120 120 0Z" fill="' + c.l + '" opacity=".35"/>' +
        '<path d="M880 0C820 60 740 70 670 40C640 140 670 300 700 450C760 460 820 450 860 420C900 260 870 120 880 0Z" fill="' + c.l + '" opacity=".35"/>' +
        '<path d="M330 40C420 90 580 90 670 40C650 200 660 330 640 440C560 430 440 430 360 440C340 330 350 200 330 40Z" fill="#fff" opacity=".14"/>' +
      '</g>' +
      '<path d="M120 2C300 60 700 60 880 2" fill="none" stroke="' + c.d + '" stroke-width="3" opacity=".3"/>' +
      '</svg>';
  }
  function clothSvg(se) {
    var c = CLOTH[se], folds = '', wash = '';
    for (var i = 0; i < 10; i++) { var x = 40 + i * 104 + (i % 2) * 16; folds += '<path d="M' + x + ' 338C' + (x - 8) + ' 360 ' + (x + 10) + ' 384 ' + (x - 4) + ' 414" stroke="' + (i % 2 ? c.d : c.l) + '" stroke-width="' + (12 + (i % 3) * 6) + '" fill="none" opacity=".3"/>'; }
    for (var k = 0; k < 5; k++) { var y = 60 + k * 56; wash += '<path d="M' + (60 - k * 8) + ' ' + y + 'C300 ' + (y - 14) + ' 700 ' + (y + 18) + ' ' + (940 + k * 8) + ' ' + (y - 4) + '" stroke="' + (k % 2 ? c.l : c.d) + '" stroke-width="26" fill="none" opacity=".12"/>'; }
    return '<svg class="jt-cloth-svg" viewBox="0 0 1000 440" preserveAspectRatio="none" aria-hidden="true" focusable="false">' +
      '<defs><filter id="jt-cl"><feTurbulence type="fractalNoise" baseFrequency=".018 .01" numOctaves="2" seed="11"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>' +
      '<linearGradient id="jt-top-' + se + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.l + '"/><stop offset=".55" stop-color="' + c.c + '" stop-opacity=".92"/><stop offset="1" stop-color="' + c.c + '"/></linearGradient>' +
      '<linearGradient id="jt-front-' + se + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c.d + '" stop-opacity=".9"/><stop offset="1" stop-color="' + c.c + '"/></linearGradient></defs>' +
      '<path d="M0 438L1000 438L1000 424L0 424Z" fill="#5a4636" opacity=".22"/>' +
      '<g filter="url(#jt-cl)">' +
        '<path d="M60 8L940 8L1000 336L0 336Z" fill="url(#jt-top-' + se + ')"/>' + wash +
        '<path d="M0 334L1000 334L1000 404C940 420 880 396 820 412C740 430 680 400 600 414C520 428 460 400 380 416C300 430 240 402 160 414C100 424 50 404 0 414Z" fill="url(#jt-front-' + se + ')"/>' +
        folds +
      '</g>' +
      '<path d="M60 8L940 8" stroke="#fff" stroke-width="2" opacity=".35"/><path d="M0 335L1000 335" stroke="' + c.d + '" stroke-width="2" opacity=".35"/>' +
      '<path d="M0 410C50 400 100 420 160 410C240 398 300 426 380 412C460 396 520 424 600 410C680 396 740 426 820 408C880 392 940 416 1000 400" fill="none" stroke="#fffaf0" stroke-width="2.4" opacity=".55" stroke-dasharray="1 9" stroke-linecap="round"/>' +
      '</svg>';
  }
  // Zweig in der Vase hinten auf dem Tisch, je nach Jahreszeit
  function vaseSvg(se) {
    var g = '<path d="M80 300C60 300 54 280 58 250C62 226 74 214 76 196L124 196C126 214 138 226 142 250C146 280 140 300 120 300Z" fill="#c9b79c" opacity=".92" filter="url(#jt-wc)"/>' +
      '<path d="M76 196L124 196" stroke="#8f7c62" stroke-width="2" opacity=".6"/><path d="M70 240C66 262 68 282 80 292" stroke="#fff" stroke-width="5" opacity=".3" fill="none" stroke-linecap="round"/>';
    var tw = '', i;
    if (se === 'fruehling') {
      tw += ln('M100 200C96 150 80 100 60 40M100 200C104 140 120 90 146 30M100 200C100 150 100 110 98 60', '#6b4a33', 2.4);
      for (i = 0; i < 9; i++) { var t = 0.2 + i * 0.09; tw += el(60 + (100 - 60) * (1 - t) + 2, 40 + 160 * (1 - t) - 30, 5, 8, 30, '#d9d4c9', '#8f8a80') + el(146 - 46 * (1 - t) - 4, 30 + 170 * (1 - t) - 26, 5, 8, -30, '#d9d4c9', '#8f8a80'); }
      tw += petals(98, 60, 5, 12, 6, 0, '#f6e6e2', K.roseD) + dot(98, 60, 2, K.gold) + petals(126, 96, 5, 10, 5, 20, '#f6e6e2', K.roseD) + dot(126, 96, 2, K.gold);
    } else if (se === 'sommer') {
      for (i = 0; i < 7; i++) { var a = -30 + i * 10, rad = a * Math.PI / 180, x = 100 + Math.sin(rad) * 170, y = 200 - Math.cos(rad) * 170; tw += ln('M100 200L' + r1(x) + ' ' + r1(y), '#b9a25a', 1.6); tw += el(x, y + 8, 4, 14, a, K.ocker, K.ockerD) + ln('M' + r1(x) + ' ' + r1(y) + 'l' + r1(Math.sin(rad) * 24) + ' ' + r1(-24), '#bfa25a', 0.8); }
      tw += petals(70, 80, 10, 12, 3, 0, '#5a7fb6', '#3e5584') + dot(70, 80, 3, '#3e4f84') + petals(134, 70, 10, 11, 3, 0, '#5a7fb6', '#3e5584') + dot(134, 70, 3, '#3e4f84') + petals(100, 52, 14, 10, 1.8, 0, K.weiss, K.grau) + dot(100, 52, 3.5, '#e2b83a');
    } else if (se === 'herbst') {
      tw += ln('M100 200C90 150 70 110 50 70M100 200C108 150 126 110 150 74M100 200C100 150 100 100 104 40', '#6b4a33', 2.4);
      [[50, 70, '#c4582f'], [70, 108, '#d8a043'], [150, 74, '#b48a3c'], [130, 116, '#c24a2c'], [104, 40, '#d6a03c'], [96, 96, '#b8643f']].forEach(function (p, k) { tw += starLeaf(p[0], p[1], 15, 5, 0.5, k * 30, p[2], '#7c3218'); });
      tw += [[118, 140], [124, 146], [112, 146]].map(function (p) { return el(p[0], p[1], 4.4, 4.4, 0, '#d0502c', '#8a2e18'); }).join('');
    } else {
      tw += ln('M100 200C92 150 74 110 46 70M100 200C108 150 128 112 156 78M100 200C100 150 100 100 100 50', '#5a4030', 2.2);
      var nd = '';
      [[46, 70, 100, 200], [156, 78, 100, 200], [100, 50, 100, 200]].forEach(function (b) {
        for (var k = 0; k < 12; k++) { var t = k / 12, x = b[0] + (b[2] - b[0]) * t * 0.85, y = b[1] + (b[3] - b[1]) * t * 0.85; nd += 'M' + r1(x) + ' ' + r1(y) + 'l-12 -4M' + r1(x) + ' ' + r1(y) + 'l12 -4'; }
      });
      tw += ln(nd, '#3f5f45', 2.6, 0.85) + el(66, 116, 5, 5, 0, '#b8322a', '#7a1f1a') + el(140, 120, 5, 5, 0, '#c9a23a', '#8a6a1c') + el(100, 92, 5, 5, 0, '#b8322a', '#7a1f1a');
    }
    return '<svg viewBox="0 0 200 310" aria-hidden="true" focusable="false">' + FILTER + tw + g + '</svg>';
  }
  function candleSvg() {
    return '<svg viewBox="0 0 100 160" aria-hidden="true" focusable="false">' + FILTER +
      '<circle cx="50" cy="42" r="34" fill="#ffe2a0" opacity=".35" filter="url(#jt-wc)"/>' +
      sh('M38 64L62 64L62 150L38 150Z', '#e3b75a', '#a87a2a') + hi('M40 66L44 66L44 148L40 148Z', '#fff', 0.3) +
      el(50, 152, 26, 6, 0, '#b2a28a', '#7d6d58') + ln('M50 64L50 54', K.tinte, 1.4) +
      '<g class="jt-flame">' + sh('M50 22C58 34 60 44 50 54C40 44 42 34 50 22Z', '#f0b23c', null, 0.9) + sh('M50 34C54 39 54 45 50 49C46 45 46 39 50 34Z', '#fff4cf', null, 0.95) + '</g></svg>';
  }
  // kleines Bild für den Knopf auf der Karte
  function miniTable(se) {
    var c = CLOTH[se], pick = { fruehling: 'f_krokus', sommer: 's_muschel', herbst: 'h_kastanie', winter: 'w_zapfen' }[se];
    return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + FILTER +
      '<circle cx="50" cy="50" r="50" fill="#f5eedf"/><path d="M22 0H78C76 20 80 40 76 56H24C20 40 24 20 22 0Z" fill="' + c.silk + '" opacity=".9"/>' +
      '<path d="M10 58L90 58L96 72L4 72Z" fill="' + c.l + '"/><path d="M4 72L96 72L96 100L4 100Z" fill="' + c.c + '"/>' +
      '<path d="M20 72C18 82 22 92 18 100M50 72C48 84 52 92 50 100M80 72C78 82 82 90 80 100" stroke="' + c.d + '" stroke-width="4" opacity=".25" fill="none"/>' +
      '<svg x="30" y="28" width="40" height="40" viewBox="0 0 100 100">' + (BY_ID[pick] ? BY_ID[pick].draw() : '') + '</svg></svg>';
  }

  /* ---------- Bildschirm Jahreszeitentisch ---------- */
  var backSheet = 'dorf';
  function openTable(fromSheet) {
    if (fromSheet) backSheet = fromSheet;
    var j = J(); if (roll(j)) L.store.save();
    var se = seasonOf(now());
    var head = '<header class="sub-head"><button type="button" class="btn soft back">' + icon('karte') + '<span>Karte</span></button>' +
      '<button type="button" class="btn soft jt-kiste-btn">' + kisteIcon() + '<span>Jahreskiste</span></button></header>';
    var empty = !j.tisch.length;
    var el0 = L.ui.screen('jahr-tisch jt-' + se, head +
      '<div class="jt-head"><h1>Der Jahreszeitentisch</h1><p class="jt-season">' + esc(SNAME[se]) + '</p></div>' +
      '<p class="lead jt-lead">' + (empty ? 'Nach jeder Leserunde findest du etwas für deinen Tisch.' : 'Hier liegen deine Fundstücke. Du kannst sie mit dem Finger verschieben.') + '</p>' +
      '<div class="jt-scene" role="group" aria-label="Jahreszeitentisch im ' + esc(SNAME[se]) + '">' +
        '<div class="jt-wall">' + wallSvg(se) + '</div>' +
        '<div class="jt-vase">' + vaseSvg(se) + '</div>' +
        (se === 'winter' ? '<div class="jt-candle">' + candleSvg() + '</div>' : '') +
        '<div class="jt-cloth">' + clothSvg(se) + '</div>' +
        '<div class="jt-zone"></div>' +
      '</div>' +
      '<p class="jt-say" role="status" aria-live="polite"></p>');
    var zone = el0.querySelector('.jt-zone'), sayEl = el0.querySelector('.jt-say');
    j.tisch.forEach(function (e, i) { zone.appendChild(makePiece(e, i)); });
    el0.querySelector('.back').addEventListener('click', function () { L.ui.renderMap(false, backSheet || S().sheet || 'dorf'); });
    el0.querySelector('.jt-kiste-btn').addEventListener('click', function () { sound('tap'); openKiste(); });
    bindDrag(zone, sayEl);
    say(empty ? 'Der Jahreszeitentisch. Nach jeder Leserunde findest du etwas für deinen Tisch.' : 'Der Jahreszeitentisch. Du kannst deine Fundstücke mit dem Finger verschieben.');
  }
  function makePiece(e, i) {
    var it = BY_ID[e.k], b = document.createElement('button');
    b.type = 'button';
    b.className = 'jt-piece';
    b.dataset.i = i;
    b.setAttribute('aria-label', it.n + ' (zum Verschieben ziehen oder Pfeiltasten)');
    b.style.left = e.x + '%'; b.style.top = e.y + '%';
    b.style.zIndex = String(10 + i);
    b.style.setProperty('--r', e.r + 'deg');
    b.innerHTML = '<span class="jt-shadow" aria-hidden="true"></span>' + itemSvg(e.k);
    return b;
  }
  function bindDrag(zone, sayEl) {
    var drag = null, ztop = 100;
    function entry(b) { var j = J(), i = +b.dataset.i; return j.tisch[i] ? { j: j, e: j.tisch[i] } : null; }
    function show(name) { if (sayEl) { sayEl.textContent = name; } }
    zone.addEventListener('pointerdown', function (ev) {
      var b = ev.target.closest ? ev.target.closest('.jt-piece') : null;
      if (!b || (ev.button !== undefined && ev.button > 0)) return;
      var rect = zone.getBoundingClientRect(), br = b.getBoundingClientRect();
      drag = { b: b, id: ev.pointerId, sx: ev.clientX, sy: ev.clientY, ox: ev.clientX - (br.left + br.width / 2), oy: ev.clientY - (br.top + br.height / 2), rect: rect, moved: false };
      try { b.setPointerCapture(ev.pointerId); } catch (e) {}
      b.classList.add('lift'); b.style.zIndex = String(++ztop);
      ev.preventDefault();
    });
    zone.addEventListener('pointermove', function (ev) {
      if (!drag || ev.pointerId !== drag.id) return;
      if (!drag.moved && Math.abs(ev.clientX - drag.sx) + Math.abs(ev.clientY - drag.sy) < 6) return;
      drag.moved = true;
      var r = drag.rect;
      var x = Math.max(0, Math.min(100, (ev.clientX - drag.ox - r.left) / r.width * 100));
      var y = Math.max(0, Math.min(100, (ev.clientY - drag.oy - r.top) / r.height * 100));
      drag.b.style.left = x + '%'; drag.b.style.top = y + '%';
      drag.x = x; drag.y = y;
      ev.preventDefault();
    });
    function end(ev) {
      if (!drag || (ev && ev.pointerId !== drag.id)) return;
      var d = drag; drag = null;
      d.b.classList.remove('lift');
      var en = entry(d.b);
      if (!en) return;
      if (d.moved && d.x !== undefined) {
        en.e.x = r1(d.x); en.e.y = r1(d.y);
        // nach oben legen: ans Ende der Liste (Reihenfolge = Stapel)
        var i = +d.b.dataset.i, list = en.j.tisch;
        list.push(list.splice(i, 1)[0]);
        [].slice.call(zone.querySelectorAll('.jt-piece')).forEach(function (pb) {
          var pi = +pb.dataset.i;
          if (pi === i) pb.dataset.i = list.length - 1; else if (pi > i) pb.dataset.i = pi - 1;
        });
        L.store.save();
        sound('tap');
      } else {
        var it = BY_ID[en.e.k];
        show(it.n);
        say(it.n);
      }
    }
    zone.addEventListener('pointerup', end);
    zone.addEventListener('pointercancel', end);
    zone.addEventListener('lostpointercapture', end);
    zone.addEventListener('click', function (ev) {
      // Tastatur (Enter/Leertaste): Namen vorlesen; Maus/Finger laufen über pointerup
      if (ev.detail !== 0) return;
      var b = ev.target.closest ? ev.target.closest('.jt-piece') : null; if (!b) return;
      var en = entry(b); if (!en) return;
      show(BY_ID[en.e.k].n); say(BY_ID[en.e.k].n);
    });
    zone.addEventListener('keydown', function (ev) {
      var b = ev.target.closest ? ev.target.closest('.jt-piece') : null; if (!b) return;
      var dx = { ArrowLeft: -3, ArrowRight: 3 }[ev.key] || 0, dy = { ArrowUp: -4, ArrowDown: 4 }[ev.key] || 0;
      if (!dx && !dy) return;
      ev.preventDefault();
      var en = entry(b); if (!en) return;
      en.e.x = r1(Math.max(0, Math.min(100, en.e.x + dx))); en.e.y = r1(Math.max(0, Math.min(100, en.e.y + dy)));
      b.style.left = en.e.x + '%'; b.style.top = en.e.y + '%';
      L.store.save();
    });
  }

  /* ---------- Jahreskiste ---------- */
  function kisteIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<path d="M3 10h18v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/><path d="M2 7l2-3h16l2 3v3H2z"/><path d="M10 14h4"/></svg>';
  }
  function openKiste() {
    var j = J(), cur = seasonOf(now()), start = SEASONS.indexOf(cur);
    // ab der Jahreszeit nach der jetzigen: die älteste zuerst, die jüngste zuletzt
    var order = [1, 2, 3, 0].map(function (k) { return SEASONS[(start + k) % 4]; });
    var any = order.some(function (se) { return j.kiste[se].length; });
    var body = any ? order.filter(function (se) { return j.kiste[se].length; }).map(function (se) {
      return '<section class="jt-fach jt-' + se + '"><h3>' + esc(SNAME[se]) + '</h3><div class="jt-fach-items">' +
        j.kiste[se].map(function (id) {
          return '<button type="button" class="jt-k-item" data-k="' + id + '"><span class="jt-k-art">' + itemSvg(id) + '</span><span class="jt-k-name">' + esc(BY_ID[id].n) + '</span></button>';
        }).join('') + '</div></section>';
    }).join('') : '<p class="modal-text">Die Jahreskiste ist noch leer. Wenn eine Jahreszeit vorbei ist, kommen deine Fundstücke hier hinein.</p>';
    var m = L.ui.modal('<h2 class="jt-k-title">Die Jahreskiste</h2>' +
      (any ? '<p class="jt-k-lead">Hier liegen die Fundstücke aus früheren Jahreszeiten.</p>' : '') +
      '<div class="jt-kiste">' + body + '</div>' +
      '<div class="row"><button type="button" class="btn primary close-m">Kiste schließen</button></div>', 'jt-modal');
    m.querySelector('.close-m').addEventListener('click', L.ui.closeModal);
    [].slice.call(m.querySelectorAll('.jt-k-item')).forEach(function (b) {
      b.addEventListener('click', function () { var it = BY_ID[b.dataset.k]; if (it) say(it.n); });
    });
    say(any ? 'Die Jahreskiste. Hier liegen die Fundstücke aus früheren Jahreszeiten.' : 'Die Jahreskiste ist noch leer.');
  }

  /* ======================================================================
     Begleiter-Kleidung (Koordinaten von L.art.companion, viewBox 0 0 200 200)
     ====================================================================== */
  // Kopf je Tier bei Stufe 5: Mitte oben (x, y), Kopfbreite w, Neigung r (Grad)
  var HEAD = {
    huhn: { x: 142, y: 46, w: 38, r: 8 },
    igel: { x: 151, y: 124, w: 42, r: 20 },
    eule: { x: 100, y: 56, w: 74, r: 0 },
    schaf: { x: 152, y: 66, w: 44, r: 6 }
  };
  var STAGE_SC = [0.7, 0.78, 0.86, 0.93, 1];
  // Teile in eigenem Maß: Kopfbreite 100, (0,0) = Mitte oben auf dem Kopf
  function wreath(colors, kind) {
    var g = ln('M-52 6C-30 20 30 20 52 6', '#6b7f4a', 3, 0.9), i;
    for (i = 0; i < 9; i++) {
      var t = i / 8, x = -50 + 100 * t, y = 6 + Math.sin(Math.PI * t) * 12;
      if (kind === 'leaves') g += starLeaf(x, y, 9, 5, 0.5, (i * 47) % 360, colors[i % colors.length], '#6e3a1e');
      else g += leaf(x, y + 2, x + (i % 2 ? 9 : -9), y - 8, 4, '#8fae6a', '#4f6d3a', false);
    }
    if (kind !== 'leaves') {
      [[-36, 13], [-12, 19], [12, 19], [36, 13], [0, 20]].forEach(function (p, k) { g += petals(p[0], p[1], 5, 7, 3.4, k * 20, colors[k % colors.length], '#8a6a7a', 0.95) + dot(p[0], p[1], 2, '#e2b83a'); });
    } else {
      g += [[-22, 16], [20, 17]].map(function (p) { return el(p[0], p[1], 4, 4, 0, '#d0502c', '#8a2e18'); }).join('');
    }
    return g;
  }
  function strawHat() {
    var straw = '';
    for (var i = 0; i < 6; i++) straw += 'M' + (-60 + i * 4) + ' ' + (8 + i * 1.2) + 'C' + (-20) + ' ' + (22 + i) + ' 20 ' + (22 + i) + ' ' + (60 - i * 4) + ' ' + (8 + i * 1.2);
    return '<ellipse cx="0" cy="10" rx="72" ry="17" fill="#e4c983" opacity=".95" filter="url(#jt-wc)"/>' + ln(straw, '#b8964a', 0.7, 0.5) +
      '<ellipse cx="0" cy="10" rx="72" ry="17" fill="none" stroke="#a8843a" stroke-width="1.2" opacity=".6"/>' +
      sh('M-34 8C-36 -14 -26 -32 0 -32C26 -32 36 -14 34 8C20 14 -20 14 -34 8Z', '#e9d293', '#a8843a') +
      sh('M-35 0C-20 6 20 6 35 0L34 8C20 14 -20 14 -34 8Z', '#5a7fb6', '#3e5584') +
      petals(24, 4, 5, 6, 3, 0, '#f6e6e2', '#b77f74') + dot(24, 4, 1.8, '#e2b83a') +
      ln('M-20 -24C-10 -28 10 -28 20 -24M-28 -10C-10 -14 10 -14 28 -10', '#b8964a', 0.7, 0.5);
  }
  function woolCap() {
    var rib = '';
    for (var i = -40; i <= 40; i += 6) rib += 'M' + i + ' 4L' + i + ' 16';
    return sh('M-44 8C-46 -24 -26 -44 0 -44C26 -44 46 -24 44 8Z', '#5d6a96', '#3b4468') +
      ln('M-40 -14C-14 -20 14 -20 40 -14M-30 -32C-10 -36 10 -36 30 -32', '#d9d2bd', 3, 0.85) +
      sh('M-48 4C-20 0 20 0 48 4L48 18C20 14 -20 14 -48 18Z', '#c9c2ad', '#7d7663') + ln(rib, '#9d9682', 0.7, 0.6) +
      el(0, -48, 11, 10, 0, '#efe6d0', '#a59c86') + ln('M-4 -52c2 -2 5 0 4 2M3 -46c2 -2 5 0 3 3', '#b4aa92', 0.7, 0.8);
  }
  function wearSvg(kind, stage, season) {
    var h = HEAD[kind]; if (!h) return '';
    var part = season === 'fruehling' ? wreath(['#f6e6e2', K.violettH, '#e8c34e', '#f4f1ea'], 'flowers')
      : season === 'sommer' ? strawHat()
        : season === 'herbst' ? wreath(['#c4582f', '#d8a043', '#b48a3c', '#a8322f'], 'leaves')
          : woolCap();
    var sc = STAGE_SC[Math.max(1, Math.min(5, Math.round(stage) || 1)) - 1];
    return '<g class="jt-wear" aria-hidden="true">' + FILTER + '<g transform="translate(100 182) scale(' + sc + ') translate(-100 -182)">' +
      '<g transform="translate(' + h.x + ' ' + h.y + ') rotate(' + h.r + ') scale(' + (h.w / 100) + ')">' + part + '</g></g></g>';
  }

  /* ======================================================================
     Die Erweiterung
     ====================================================================== */
  function decoOn() { var st = S().settings || {}; return st.season !== false; }

  L.ext = L.ext || [];
  L.ext.push({
    id: 'jahr',

    mapExtras: function (sheetId) {
      var se = seasonOf(now());
      return '<button type="button" class="jt-map-btn" data-sheet="' + esc(sheetId || 'dorf') + '" aria-label="Jahreszeitentisch">' +
        '<span class="jt-map-art">' + miniTable(se) + '</span><span class="jt-btn-name">Jahreszeitentisch</span></button>';
    },

    afterMap: function (screenEl, sheetId) {
      var b = screenEl && screenEl.querySelector('.jt-map-btn');
      if (b) b.addEventListener('click', function () { sound('tap'); openTable(sheetId || b.dataset.sheet); });
    },

    greeting: function () {
      var fe = festNow();
      if (!fe) return '';
      return fe.today ? fe.f.today : fe.f.soon;
    },

    suggest: function (open) {
      var fe = festNow();
      if (!fe) return '';
      var want = norm(fe.f.name), hit = (open || []).filter(function (p) { return p && p.fest && norm(p.fest) === want && L.store.isOpen(p); })[0];
      return hit ? hit.id : '';
    },

    companionWear: function (kind, stage) {
      if (!decoOn()) return '';
      return wearSvg(kind, stage, seasonOf(now()));
    },

    // nach jeder abgeschlossenen Runde ein Fundstück, als ruhige Karte
    endCards: function (place) {
      var f;
      try { f = addFind(place); } catch (e) { if (window.console) console.error(e); return ''; }
      var it = BY_ID[f.id];
      var where = place && place.to ? 'Auf dem Weg ' + place.to : 'Beim Lesen';
      var line = f.week ? 'Das ist das Fundstück dieser Woche: ' + it.n + '.' : where + ' hast du ' + it.a + ' gefunden.';
      var line2 = f.table ? 'Dein Fundstück liegt jetzt auf dem Jahreszeitentisch.' : 'Dein Fundstück liegt jetzt in der Jahreskiste.';
      lastLine = line + ' ' + line2;
      return '<div class="end-card jt-end' + (f.week ? ' jt-end-woche' : '') + '"><span class="end-card-art jt-end-art">' + itemSvg(f.id, true) + '</span><div><h3>' + (f.week ? 'Das Fundstück der Woche' : 'Ein Fundstück') + '</h3>' +
        '<p class="end-read">' + L.syl.textHtml(line) + ' ' + L.syl.textHtml(line2) + '</p>' +
        '<div class="jt-end-row"><button type="button" class="ear-mini jt-end-say" aria-label="Vorlesen">' + icon('ohr') + '</button>' +
        '<button type="button" class="btn soft jt-to-table" data-sheet="' + esc((place && place.sheet) || 'dorf') + '">' + miniIcon() + '<span>' + (f.table ? 'Zum Tisch' : 'Zur Jahreskiste') + '</span></button></div></div></div>';
    },

    afterEnd: function (screenEl) {
      var b = screenEl.querySelector('.jt-to-table');
      if (b) b.addEventListener('click', function () {
        if (/Jahreskiste/.test(b.textContent)) { openTable(b.dataset.sheet); openKiste(); } else openTable(b.dataset.sheet);
      });
      var e = screenEl.querySelector('.jt-end-say');
      if (e) e.addEventListener('click', function () { say(lastLine); });
    }
  });
  var lastLine = '';
  function miniIcon() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<path d="M3 11h18M5 11l-1 9M19 11l1 9M8 11c0-3 1-5 4-5s4 2 4 5"/></svg>';
  }

  // für Tests und den Elternbereich
  L.jahr = {
    items: ITEMS, byId: BY_ID, itemsOf: itemsOf, itemSvg: itemSvg, openTable: openTable, openKiste: openKiste,
    addFind: addFind, festNow: festNow, easter: easter, seasonKey: seasonKey, wearSvg: wearSvg, head: HEAD, data: J,
    // Wochenkreis: ist das Fundstück der Woche schon gefunden? (Blatt-id, z. B. 'wk_wi04')
    weekFound: weekFound, syncWeekItems: syncWeekItems
  };
})(window.L = window.L || {});
