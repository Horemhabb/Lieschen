/* Lieschen – Illustrationen fürs Handwerkertal und für den Winter.
   Läuft nach art.js und benutzt dessen Bausteine (L.art.kit).
   - L.art.sheets.tal: zweites Kartenblatt (1000×1500)
   - fünf Szenen (240×160) und fünf Stempel (100×100) für die Tal-Orte
   - L.art.winter: Schnee-Overlay, Adventsspirale, Nikolausstiefel, Stern */
(function (L) {
  'use strict';
  if (!L.art || !L.art.kit) return;

  var K = L.art.kit, C = K.C, id = K.id, svg = K.svg, mix = K.mix, rng = K.rng, n1 = K.n1;
  var blob = K.blob, hill = K.hill, fir = K.fir, tree = K.tree, grass = K.grass, flowers = K.flowers;
  var house = K.house, frame = K.frame, sheep = K.sheep, smoothOpen = K.smoothOpen;

  /* ---------- kleine Helfer ---------- */
  function P(d, fill, extra) { return '<path d="' + d + '" fill="' + fill + '"' + (extra || '') + '/>'; }
  function S(d, col, w, extra) { return '<path d="' + d + '" fill="none" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round"' + (extra || '') + '/>'; }
  /* mehrere Kreise als ein einziger Pfad (spart Elemente) */
  function dots(list) {
    var d = '';
    list.forEach(function (c) {
      var x = c[0], y = c[1], r = c[2];
      d += 'M' + n1(x - r) + ' ' + n1(y) + 'a' + n1(r) + ' ' + n1(r) + ' 0 1 0 ' + n1(2 * r) + ' 0a' + n1(r) + ' ' + n1(r) + ' 0 1 0 ' + n1(-2 * r) + ' 0';
    });
    return d;
  }

  /* Trauerweide am Wasser: kurzer Stamm, hängende Zweige */
  function willow(x, y, s, seed) {
    var r = rng(seed), g = '';
    g += P('M' + n1(x - 4 * s) + ' ' + n1(y) + 'C' + n1(x - 3 * s) + ' ' + n1(y - 14 * s) + ' ' + n1(x - 6 * s) + ' ' + n1(y - 24 * s) + ' ' + n1(x - 2 * s) + ' ' + n1(y - 36 * s) +
      'L' + n1(x + 3 * s) + ' ' + n1(y - 36 * s) + 'C' + n1(x + 2 * s) + ' ' + n1(y - 24 * s) + ' ' + n1(x + 5 * s) + ' ' + n1(y - 12 * s) + ' ' + n1(x + 4 * s) + ' ' + n1(y) + 'Z', '#8a7255');
    g += P(blob(x, y - 44 * s, 30 * s, 17 * s, seed, 0.3, 9), '#9fb57f', ' opacity=".9"');
    g += P(blob(x - 8 * s, y - 49 * s, 17 * s, 9 * s, seed + 1, 0.3, 8), '#c4d4a0', ' opacity=".75"');
    var d = '', d2 = '';
    for (var i = 0; i < 17; i++) {
      var u = i / 16 - 0.5, sx = x + u * 56 * s + (r() - 0.5) * 3 * s, sy = y - 42 * s + Math.abs(u) * 10 * s;
      var len = (24 + r() * 12 - Math.abs(u) * 10) * s, dx = u * 12 * s;
      var seg = 'M' + n1(sx) + ' ' + n1(sy) + 'q' + n1(dx * 1.4) + ' ' + n1(len * 0.35) + ' ' + n1(dx) + ' ' + n1(len);
      if (i % 2) d += seg; else d2 += seg;
    }
    g += S(d, '#7f9c5f', n1(1.7 * s), ' opacity=".75"');
    g += S(d2, '#b3c78d', n1(1.5 * s), ' opacity=".85"');
    return g;
  }

  /* Bienenkorb aus Stroh (Kuppel), Boden auf y */
  function skep(x, y, s) {
    var w = 15 * s, h = 22 * s, g = '';
    g += P('M' + n1(x - w) + ' ' + n1(y) + 'C' + n1(x - w) + ' ' + n1(y - h * 0.9) + ' ' + n1(x - w * 0.5) + ' ' + n1(y - h) + ' ' + n1(x) + ' ' + n1(y - h) +
      'C' + n1(x + w * 0.5) + ' ' + n1(y - h) + ' ' + n1(x + w) + ' ' + n1(y - h * 0.9) + ' ' + n1(x + w) + ' ' + n1(y) + 'Z', '#ddb466');
    var rings = '';
    [0.2, 0.4, 0.6, 0.8].forEach(function (t) {
      var yy = y - h * t, hw = w * Math.sqrt(1 - Math.pow(t, 2.4)) * 0.98;
      rings += 'M' + n1(x - hw) + ' ' + n1(yy) + 'Q' + n1(x) + ' ' + n1(yy + 3 * s) + ' ' + n1(x + hw) + ' ' + n1(yy);
    });
    g += S(rings, '#b0843f', n1(1.6 * s), ' opacity=".7"');
    g += P('M' + n1(x - w * 0.55) + ' ' + n1(y - h * 0.55) + 'Q' + n1(x - w * 0.5) + ' ' + n1(y - h * 0.9) + ' ' + n1(x - w * 0.1) + ' ' + n1(y - h * 0.95) + 'Q' + n1(x - w * 0.6) + ' ' + n1(y - h * 0.8) + ' ' + n1(x - w * 0.55) + ' ' + n1(y - h * 0.55) + 'Z', '#f2d99a', ' opacity=".7"');
    g += '<ellipse cx="' + n1(x) + '" cy="' + n1(y - 2.6 * s) + '" rx="' + n1(3.4 * s) + '" ry="' + n1(2.2 * s) + '" fill="#5a4026"/>';
    return g;
  }
  function bee(x, y, s, rot) {
    s = s || 1;
    return '<g transform="translate(' + n1(x) + ' ' + n1(y) + ') rotate(' + (rot || 0) + ') scale(' + s + ')">' +
      '<ellipse cx="-2" cy="-5" rx="3.4" ry="4.4" fill="#e6f0f5" opacity=".9" transform="rotate(-20 -2 -5)"/><ellipse cx="3" cy="-5" rx="3" ry="4" fill="#e6f0f5" opacity=".9" transform="rotate(20 3 -5)"/>' +
      '<ellipse cx="0" cy="0" rx="5.4" ry="3.8" fill="' + C.sonne + '"/><path d="M-1.6 -3.4v6.8M1.8 -3.4v6.8" stroke="#6e4a32" stroke-width="1.4"/><circle cx="5" cy="-.6" r="1" fill="' + C.tinte + '"/></g>';
  }
  /* Werkstatthaus mit Werkstatt-Zeichen (ohne Schrift) */
  function workshop(x, y, s, roof, sign) {
    var g = house(x, y, s, roof);
    if (sign) g += sign(x - 23 * s - 2 * s, y - 24 * s, s);
    return g;
  }
  function kilnSmall(x, y, s) {
    var g = P('M' + n1(x - 18 * s) + ' ' + n1(y) + 'C' + n1(x - 18 * s) + ' ' + n1(y - 26 * s) + ' ' + n1(x + 18 * s) + ' ' + n1(y - 26 * s) + ' ' + n1(x + 18 * s) + ' ' + n1(y) + 'Z', '#b8704f');
    g += P('M' + n1(x - 7 * s) + ' ' + n1(y) + 'v' + n1(-7 * s) + 'a' + n1(7 * s) + ' ' + n1(7 * s) + ' 0 0 1 ' + n1(14 * s) + ' 0v' + n1(7 * s) + 'Z', '#5b3a2a');
    g += '<ellipse cx="' + n1(x) + '" cy="' + n1(y - 3 * s) + '" rx="' + n1(5 * s) + '" ry="' + n1(3 * s) + '" fill="' + C.sonne + '" opacity=".9"/>';
    g += P(dots([[x + 4 * s, y - 30 * s, 4 * s], [x + 8 * s, y - 40 * s, 5.5 * s], [x + 5 * s, y - 52 * s, 7 * s]]), '#d8d3dd', ' opacity=".55"');
    return g;
  }
  function jug(x, y, s, col) {
    col = col || '#b0643c';
    var g = P('M' + n1(x - 4 * s) + ' ' + n1(y - 22 * s) + 'h' + n1(8 * s) + 'c0 ' + n1(4 * s) + ' ' + n1(7 * s) + ' ' + n1(6 * s) + ' ' + n1(7 * s) + ' ' + n1(13 * s) +
      'c0 ' + n1(6 * s) + ' ' + n1(-4 * s) + ' ' + n1(9 * s) + ' ' + n1(-11 * s) + ' ' + n1(9 * s) + 'c' + n1(-7 * s) + ' 0 ' + n1(-11 * s) + ' ' + n1(-3 * s) + ' ' + n1(-11 * s) + ' ' + n1(-9 * s) +
      'c0 ' + n1(-7 * s) + ' ' + n1(7 * s) + ' ' + n1(-9 * s) + ' ' + n1(7 * s) + ' ' + n1(-13 * s) + 'Z', col);
    g += S('M' + n1(x + 4 * s) + ' ' + n1(y - 19 * s) + 'c' + n1(7 * s) + ' ' + n1(-1 * s) + ' ' + n1(9 * s) + ' ' + n1(6 * s) + ' ' + n1(4 * s) + ' ' + n1(10 * s), col, n1(2.2 * s));
    g += S('M' + n1(x - 7 * s) + ' ' + n1(y - 10 * s) + 'q' + n1(7 * s) + ' ' + n1(3 * s) + ' ' + n1(14 * s) + ' 0', mix(col, '#ffffff', 0.45), n1(1.6 * s), ' opacity=".8"');
    return g;
  }

  /* ======================================================================
     Kartenblatt „Das Handwerkertal“ (1000×1500)
     ====================================================================== */
  var talPoints = { schaeferei: [590, 1320], weberei: [330, 1070], korb: [640, 810], toepferei: [330, 560], imkerei: [620, 300] };
  var talPathD = 'M590 1320C560 1200 360 1210 330 1070C300 940 620 950 640 810C660 670 360 690 330 560C300 430 590 420 620 300';
  var talRiver = 'M893 300C866 400 944 470 928 580C912 690 846 720 858 840C870 960 952 1000 944 1110C936 1210 920 1270 1012 1336';
  // gemeinsame Daten für Hintergrund und Schnee
  var T = {
    hills: [[392, 22, 301, 6, '#b8d29c'], [520, 28, 311, 6, '#a9c98b'], [770, 34, 321, 6, '#9dc080'], [1020, 30, 331, 7, '#b3d096'], [1260, 28, 341, 6, '#a2c486']],
    firsBack: [[40, 352, 2.2], [100, 344, 2.6], [165, 356, 2.2], [225, 348, 2.4], [430, 354, 2], [760, 352, 2.2], [980, 360, 2]],
    firsEdge: [[60, 420, 2.8], [130, 406, 3.2], [205, 424, 2.6], [470, 420, 2.2], [790, 440, 2.6], [990, 450, 2.2]],
    firsMid: [[60, 760, 1.8], [150, 1120, 1.6]],
    trees: [[90, 980, 1.5, 21], [520, 1140, 1.3, 22], [210, 700, 1.3, 23]],
    willows: [[808, 640, 2.0, 31], [985, 700, 1.7, 32], [800, 990, 2.1, 33], [990, 930, 1.6, 34], [860, 1230, 1.8, 35]],
    houses: [[110, 905, 1.9, '#8d5a3d', 'web'], [96, 510, 1.8, '#a8553f', 'topf'], [850, 1470, 2.1, '#a8553f'], [955, 1500, 1.8, '#b36a4c'], [720, 1505, 1.5, '#8d5a3d']],
    cart: [300, 1452, 1.5]
  };

  function signWeb(x, y, s) { // kleines Tuch als Zunftzeichen
    return '<rect x="' + n1(x - 7 * s) + '" y="' + n1(y) + '" width="' + n1(14 * s) + '" height="' + n1(10 * s) + '" fill="#a4506a" opacity=".85"/>' +
      S('M' + n1(x - 7 * s) + ' ' + n1(y + 4 * s) + 'h' + n1(14 * s), C.sonne, n1(1.6 * s));
  }
  function signTopf(x, y, s) { return jug(x, y + 12 * s, s * 0.55, '#b0643c'); }

  function shepherdCart(x, y, s) {
    var g = '';
    g += P('M' + n1(x - 30 * s) + ' ' + n1(y - 14 * s) + 'H' + n1(x + 30 * s) + 'V' + n1(y - 44 * s) + 'H' + n1(x - 30 * s) + 'Z', '#b7835a');
    g += S('M' + n1(x - 20 * s) + ' ' + n1(y - 44 * s) + 'v' + n1(30 * s) + 'M' + n1(x - 10 * s) + ' ' + n1(y - 44 * s) + 'v' + n1(30 * s) + 'M' + n1(x + 10 * s) + ' ' + n1(y - 44 * s) + 'v' + n1(30 * s) + 'M' + n1(x + 20 * s) + ' ' + n1(y - 44 * s) + 'v' + n1(30 * s), '#8a6440', n1(1 * s), ' opacity=".35"');
    g += P('M' + n1(x - 35 * s) + ' ' + n1(y - 42 * s) + 'Q' + n1(x) + ' ' + n1(y - 66 * s) + ' ' + n1(x + 35 * s) + ' ' + n1(y - 42 * s) + 'Z', '#6f5a4a');
    g += '<rect x="' + n1(x + 6 * s) + '" y="' + n1(y - 38 * s) + '" width="' + n1(10 * s) + '" height="' + n1(9 * s) + '" fill="#cfe0ea" stroke="#6e4a32" stroke-width="' + n1(1.2 * s) + '"/>';
    g += P('M' + n1(x - 22 * s) + ' ' + n1(y - 14 * s) + 'V' + n1(y - 34 * s) + 'H' + n1(x - 10 * s) + 'V' + n1(y - 14 * s) + 'Z', '#6e4a32');
    g += '<circle cx="' + n1(x - 18 * s) + '" cy="' + n1(y - 8 * s) + '" r="' + n1(8 * s) + '" fill="none" stroke="#5a4030" stroke-width="' + n1(2.4 * s) + '"/>';
    g += '<circle cx="' + n1(x + 18 * s) + '" cy="' + n1(y - 8 * s) + '" r="' + n1(8 * s) + '" fill="none" stroke="#5a4030" stroke-width="' + n1(2.4 * s) + '"/>';
    g += S('M' + n1(x - 26 * s) + ' ' + n1(y - 8 * s) + 'h' + n1(16 * s) + 'M' + n1(x - 18 * s) + ' ' + n1(y - 16 * s) + 'v' + n1(16 * s) + 'M' + n1(x + 10 * s) + ' ' + n1(y - 8 * s) + 'h' + n1(16 * s) + 'M' + n1(x + 18 * s) + ' ' + n1(y - 16 * s) + 'v' + n1(16 * s), '#5a4030', n1(1.2 * s));
    return g;
  }

  function mountains() {
    var g = '', far = [[-10, 300], [70, 236], [170, 180], [270, 226], [370, 150], [480, 222], [580, 170], [690, 238], [790, 162], [890, 208], [1010, 170]];
    var near = [[-10, 330], [90, 284], [210, 300], [320, 262], [430, 306], [560, 272], [680, 314], [800, 262], [900, 290], [1010, 268]];
    g += P(smoothOpen(far) + 'L1010 520L-10 520Z', '#bcc4dc', ' opacity=".9"');
    // Licht auf den Hängen (Nass-in-Nass)
    g += P(smoothOpen(far.map(function (p) { return [p[0] + 14, p[1] + 10]; })) + 'L1010 520L-10 520Z', '#d9cfe0', ' opacity=".35"');
    g += P(smoothOpen(near) + 'L1010 520L-10 520Z', '#a6bcbd', ' opacity=".85"');
    g += P(smoothOpen(near.map(function (p) { return [p[0] - 10, p[1] + 14]; })) + 'L1010 520L-10 520Z', '#b5cda8', ' opacity=".5"');
    return g;
  }

  function talBackground() {
    var sky = id('tsky'), sun = id('tsun');
    var g = '<defs><linearGradient id="' + sky + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3e3ee"/><stop offset=".16" stop-color="#ebeff0"/><stop offset=".28" stop-color="' + C.papier + '"/></linearGradient>' +
      '<radialGradient id="' + sun + '"><stop offset="0" stop-color="' + C.sonne + '" stop-opacity=".5"/><stop offset="1" stop-color="' + C.sonne + '" stop-opacity="0"/></radialGradient></defs>';
    g += '<rect width="1000" height="1500" fill="url(#' + sky + ')"/>';
    g += '<circle cx="150" cy="100" r="105" fill="url(#' + sun + ')"/><circle cx="150" cy="100" r="40" fill="' + C.sonne + '" opacity=".8"/>';
    g += P(blob(420, 70, 74, 18, 51, 0.3, 9), '#ffffff', ' opacity=".7"') + P(blob(760, 96, 66, 16, 52, 0.3, 9), '#ffffff', ' opacity=".6"');
    g += S('M520 130q9 -9 18 0q9 -9 18 0M600 104q7 -7 14 0q7 -7 14 0', C.tinte2, 3, ' opacity=".45"');
    g += mountains();
    // Quellbach aus den Bergen
    g += S('M846 236C862 260 880 270 893 300', C.himmel, 12, ' opacity=".8"');
    // Waldsaum hinten
    T.firsBack.forEach(function (t) { g += fir(t[0], t[1], t[2], '#6d9058', 0.6); });
    // Wiesen
    T.hills.forEach(function (h, i) {
      g += P(hill(h[0], h[1], h[2], 1000, 1500, h[3]), h[4], i ? ' opacity=".85"' : '');
      if (i === 1) g += P(hill(h[0] + 12, h[1] + 4, h[2] + 1, 1000, 1500, h[3]), '#c3d9a6', ' opacity=".45"');
      if (i === 3) g += P(hill(h[0] + 10, h[1], h[2] + 1, 1000, 1500, h[3]), C.sonne, ' opacity=".08"');
    });
    // Waldrand (Bienen)
    T.firsEdge.forEach(function (t) { g += fir(t[0], t[1], t[2], C.wieseD, 0.85); });
    T.firsMid.forEach(function (t) { g += fir(t[0], t[1], t[2], C.wieseD, 0.9); });
    // Fluss
    g += S(talRiver, C.himmel, 46, ' opacity=".85"');
    g += S(talRiver, '#c3dceb', 16, ' opacity=".8"');
    g += S('M900 400q12 -6 24 0M904 560q12 -6 24 0M856 820q12 -6 24 0M920 1040q12 -6 24 0M936 1240q12 -6 24 0', '#ffffff', 3, ' opacity=".8"');
    // Schilf am Ufer
    var reed = '';
    [[822, 760], [968, 840], [832, 1120], [902, 520]].forEach(function (p) {
      reed += 'M' + p[0] + ' ' + p[1] + 'q-4 -22 -10 -34M' + (p[0] + 7) + ' ' + p[1] + 'q1 -24 4 -38M' + (p[0] + 14) + ' ' + p[1] + 'q5 -18 12 -28';
    });
    g += S(reed, '#6f9653', 3, ' opacity=".8"');
    // Weiden am Fluss
    T.willows.forEach(function (w) { g += willow(w[0], w[1], w[2], w[3]); });
    // Laubbäume
    T.trees.forEach(function (t) { g += tree(t[0], t[1], t[2], t[3]); });
    // Werkstätten
    T.houses.forEach(function (h) {
      g += workshop(h[0], h[1], h[2], h[3], h[4] === 'web' ? signWeb : h[4] === 'topf' ? signTopf : null);
    });
    // Tücher auf der Leine (Weberei)
    g += S('M30 806L196 790', '#8a6440', 2, ' opacity=".6"') + S('M30 806v52M196 790v56', '#8a6440', 5);
    [[50, '#a4506a'], [86, C.indigo], [122, C.sonne], [158, '#7da25f']].forEach(function (c, i) {
      var x = c[0], yy = 804 - (x - 30) * 0.096;
      g += P('M' + x + ' ' + n1(yy) + 'h26l-2 ' + (34 + (i % 2) * 8) + 'q-11 4 -22 0Z', c[1], ' opacity=".8"');
    });
    // Brennofen und Krüge (Töpferei)
    g += kilnSmall(196, 690, 2.1);
    g += jug(56, 650, 1.3) + jug(84, 654, 1.1, '#c98a5a');
    // Bienenstand am Waldrand (Imkerei)
    g += S('M264 452h150', '#8a6440', 6) + S('M276 452v20M402 452v20', '#8a6440', 5);
    g += P('M254 396L340 372L424 396Z', '#9c6a4a', ' opacity=".9"') + S('M262 396v56M416 396v56', '#8a6440', 4);
    g += skep(296, 450, 1.25) + skep(339, 450, 1.25) + skep(382, 450, 1.25);
    g += bee(450, 410, 1.6, -10) + bee(480, 372, 1.4, 15) + bee(236, 400, 1.4, -20);
    g += S('M440 420q-14 -12 -36 -6M472 380q-14 6 -20 22', C.tinte2, 1.6, ' stroke-dasharray="3 5" opacity=".5"');
    // Schafweide unten links
    var fence = '', fx;
    for (fx = 40; fx <= 420; fx += 38) fence += '<rect x="' + fx + '" y="' + n1(1258 + (fx - 40) * 0.06) + '" width="8" height="40" rx="3"/>';
    g += S('M36 1272L430 1296M36 1290L430 1314', '#c4a77f', 4);
    g += '<g fill="#dcc6a2" stroke="#b08a60" stroke-opacity=".5" stroke-width="1.5">' + fence + '</g>';
    g += frame(110, 1380, 0.5, sheep('#f3ecdf', 'happy')) + frame(220, 1350, 0.42, sheep('#dcd5c6', 'happy')) +
      frame(360, 1400, 0.46, sheep('#f3ecdf', 'happy')) + frame(170, 1460, 0.4, sheep('#8f8c86', 'happy'));
    g += shepherdCart(T.cart[0], T.cart[1], T.cart[2]);
    // Blumen und Gras
    [[240, 1220, 1], [740, 1170, 2], [560, 680, 3], [760, 560, 4], [130, 1060, 5], [480, 960, 6], [250, 820, 7], [760, 1340, 8], [520, 470, 9]].forEach(function (f) {
      g += flowers(f[0], f[1], f[2] * 29, 7, 2.2);
    });
    [[470, 1250], [780, 1060], [200, 600], [560, 600], [440, 880], [700, 400], [80, 1180], [690, 1400], [140, 1300]].forEach(function (p) { g += grass(p[0], p[1], 2.4); });
    // Weg ins Dorf (nach unten)
    var toVillage = 'M590 1320C620 1400 700 1420 780 1520';
    g += S(toVillage, '#d9c095', 34, ' opacity=".5"') + S(toVillage, '#ead8b4', 18, ' opacity=".85"');
    g += S('M660 1440v-46', '#8a6440', 6) + P('M636 1400h48l10 9l-10 9h-48Z', '#c99d6b');
    // Weg
    g += S(talPathD, '#d9c095', 40, ' opacity=".55"');
    g += S(talPathD, '#ead8b4', 22, ' opacity=".9"');
    g += S(talPathD, C.erde, 5, ' stroke-dasharray="1 24" opacity=".45"');
    // Lichtungen
    var k = 0;
    Object.keys(talPoints).forEach(function (pid) {
      var p = talPoints[pid];
      k++;
      g += P(blob(p[0], p[1], 138, 102, 400 + k, 0.12, 12), '#e8efd6', ' opacity=".7"');
      g += P(blob(p[0], p[1], 124, 92, 500 + k, 0.1, 12), '#f6f3e6', ' opacity=".92"');
    });
    return svg('0 0 1000 1500', g);
  }

  L.art.sheets = L.art.sheets || {};
  L.art.sheets.tal = { points: talPoints, pathD: talPathD, background: talBackground };

  /* ======================================================================
     Szenen (240×160, ohne Himmel/Hügel)
     ====================================================================== */
  function sun(x, y) {
    return '<circle cx="' + x + '" cy="' + y + '" r="20" fill="' + C.sonne + '" opacity=".25"/><circle cx="' + x + '" cy="' + y + '" r="11" fill="' + C.sonne + '" opacity=".85"/>';
  }
  function yarnBall(x, y, r, col) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '"/>' +
      S('M' + n1(x - r * 0.8) + ' ' + n1(y - r * 0.2) + 'q' + n1(r * 0.8) + ' ' + n1(-r * 0.7) + ' ' + n1(r * 1.6) + ' ' + n1(r * 0.1) + 'M' + n1(x - r * 0.7) + ' ' + n1(y + r * 0.3) + 'q' + n1(r * 0.8) + ' ' + n1(-r * 0.6) + ' ' + n1(r * 1.5) + ' ' + n1(r * 0.1) + 'M' + n1(x - r * 0.3) + ' ' + n1(y - r * 0.8) + 'q' + n1(r * 0.7) + ' ' + n1(r * 0.6) + ' ' + n1(r * 0.4) + ' ' + n1(r * 1.6), mix(col, C.tinte, 0.3), 1.2, ' opacity=".6"');
  }

  var SC = {
    schaeferei: function () {
      var g = sun(210, 26);
      // Schäferkarren
      g += shepherdCart(58, 132, 1.25);
      // Hirtenstab an den Karren gelehnt
      g += S('M100 140L108 62', '#7a5238', 2.6) + S('M108 62q2 -10 -5 -10q-6 0 -5 6', '#7a5238', 2.6);
      // Korb mit Wolle
      g += P('M110 128h30l-3 16q-12 3 -24 0Z', '#b98c5e') + S('M111 134h28M112 139h26', '#8a6440', 1.2, ' opacity=".55"');
      g += P(dots([[116, 126, 6], [125, 123, 7], [134, 126, 6]]), '#f6f0e4') + P(dots([[121, 124, 3], [131, 123, 3]]), '#e4dccb', ' opacity=".8"');
      // Schafe
      g += frame(178, 150, 0.4, sheep('#f3ecdf', 'happy'));
      g += frame(212, 132, 0.27, sheep('#dcd5c6', 'happy'));
      g += flowers(160, 150, 77, 4, 0.7);
      g += grass(18, 150, 1) + grass(148, 152, 0.9) + grass(232, 150, 0.9);
      return g;
    },
    weberei: function () {
      var g = '';
      // Leine mit Garnsträngen
      g += S('M172 44L236 40', '#8a6440', 1.4, ' opacity=".7"');
      [[184, '#a4506a'], [202, C.indigo], [220, C.sonne]].forEach(function (c) {
        g += S('M' + (c[0] - 5) + ' 43q5 30 10 0', c[1], 4, ' opacity=".85"');
      });
      // Webstuhl
      var wood = '#9a6f48';
      g += S('M58 142L64 36M166 142L160 36M52 142h18M154 142h18', wood, 5);
      g += '<rect x="56" y="32" width="112" height="9" rx="3" fill="' + wood + '"/>';
      var warp = '';
      for (var x = 70; x <= 154; x += 5) warp += 'M' + x + ' 42V114';
      g += S(warp, '#efe6d2', 1.2, ' opacity=".9"');
      // Tuch in Streifen
      var cols = [C.krapp, C.sonne, C.indigo, '#7da25f', C.lavendel, C.krapp], y0 = 82;
      cols.forEach(function (c, i) { g += '<rect x="68" y="' + (y0 + i * 5.4) + '" width="88" height="5.6" fill="' + c + '" opacity=".88"/>'; });
      g += S('M70 86l4 2 4 -2 4 2 4 -2 4 2 4 -2 4 2 4 -2 4 2 4 -2 4 2 4 -2 4 2 4 -2 4 2 4 -2 4 2 4 -2 4 2 4 -2 4 2', '#f6efe0', 1.1, ' opacity=".7"');
      g += '<rect x="62" y="113" width="100" height="8" rx="3" fill="' + mix(wood, C.tinte, 0.15) + '"/>';
      // Kamm (Lade) und Schiffchen
      g += '<rect x="64" y="64" width="96" height="5" rx="2" fill="#c49a6c"/>';
      g += P('M112 78Q130 71 150 78Q130 85 112 78Z', '#b0855a') + '<ellipse cx="131" cy="78" rx="7" ry="1.8" fill="' + C.krapp + '"/>';
      g += S('M124 78Q100 80 80 82', C.krapp, 1.2, ' opacity=".8"');
      // Garnkorb
      g += P('M184 128h40l-4 18q-16 3 -32 0Z', '#b98c5e') + S('M185 134h38M186 140h36', '#8a6440', 1.2, ' opacity=".55"');
      g += yarnBall(194, 124, 7, C.krapp) + yarnBall(208, 122, 8, C.indigo) + yarnBall(219, 126, 6, C.sonne);
      // Spinnrad klein
      g += '<circle cx="28" cy="108" r="16" fill="none" stroke="#8a6440" stroke-width="2.6"/>';
      g += S('M28 92v32M12 108h32M17 97l22 22M39 97l-22 22', '#8a6440', 1.2, ' opacity=".7"');
      g += S('M28 108l-6 36M28 108l10 36M14 144h30', '#8a6440', 3);
      g += grass(176, 152, 0.9) + grass(12, 152, 0.9);
      return g;
    },
    korb: function () {
      var g = '';
      // Wasser
      g += P('M120 132C150 124 196 122 244 124L244 164L96 164C100 150 108 138 120 132Z', C.himmel, ' opacity=".88"');
      g += S('M132 142q10 -4 20 0M170 136q10 -4 20 0M200 150q10 -4 20 0M150 156q8 -3 16 0', '#ffffff', 1.6, ' opacity=".75"');
      // Weide
      g += willow(196, 128, 1.25, 7);
      // Ruten im Wasser
      g += S('M160 150L176 118M166 152L186 122M172 152L192 126', '#8f5a3c', 1.8, ' opacity=".85"');
      // Rutenbündel
      var rods = '';
      for (var i = 0; i < 9; i++) rods += 'M' + (18 + i * 2.6) + ' 144Q' + (16 + i * 3) + ' 90 ' + (8 + i * 4.6) + ' ' + (36 + (i % 3) * 5);
      g += S(rods, '#9a5f3e', 1.8);
      g += S('M14 120h26', '#c9a15e', 3.4);
      // Liegendes Bündel
      g += S('M40 150L96 140M40 152L98 143M42 155L97 146', '#a8763f', 2);
      // Großer Korb
      var cid = id('kb');
      g += '<defs><clipPath id="' + cid + '"><path d="M56 104h70l-8 38q-27 6 -54 0Z"/></clipPath></defs>';
      g += '<ellipse cx="91" cy="104" rx="36" ry="7" fill="#6e4d33"/>';
      g += P('M56 104h70l-8 38q-27 6 -54 0Z', '#b98c5e');
      var weave = '';
      for (var r = 0; r < 5; r++) {
        var y = 110 + r * 7, d = 'M50 ' + y;
        for (var x = 50; x < 130; x += 8) d += 'q4 ' + ((x / 8 + r) % 2 ? 3 : -3) + ' 8 0';
        weave += '<path d="' + d + '" fill="none" stroke="' + (r % 2 ? '#8a6440' : '#d6ae7e') + '" stroke-width="3.4" opacity=".75"/>';
      }
      g += '<g clip-path="url(#' + cid + ')">' + weave + '</g>';
      g += S('M55 104Q91 114 127 104', '#8a6440', 5);
      g += S('M62 104Q91 54 120 104', '#9a7048', 4);
      // Angefangener Korb
      g += '<ellipse cx="146" cy="138" rx="14" ry="4" fill="#9a6f48"/>';
      g += S('M134 138l-4 -18M140 138l-2 -20M146 138v-21M152 138l2 -20M158 138l4 -18', '#a8763f', 1.6);
      g += P('M132 138h28l-2 8q-12 3 -24 0Z', '#b98c5e');
      g += grass(220, 152, 0.7) + grass(112, 152, 0.9);
      return g;
    },
    toepferei: function () {
      var g = '';
      // Brennofen
      g += P('M10 140C10 92 26 72 48 72C70 72 86 92 86 140Z', '#b8704f');
      g += S('M14 120h68M12 104h72M22 88h52M30 80h36M30 120v20M52 120v20M70 120v20M38 104v16M62 104v16M44 88v16', '#8f4e36', 1, ' opacity=".4"');
      g += P('M32 140V122Q48 106 64 122V140Z', '#4a2e22');
      g += '<ellipse cx="48" cy="133" rx="12" ry="6" fill="' + C.sonne + '" opacity=".9"/><ellipse cx="48" cy="134" rx="7" ry="3.6" fill="' + C.krapp + '" opacity=".8"/>';
      g += '<rect x="58" y="62" width="10" height="16" fill="#9b5a40"/>';
      g += P(dots([[64, 54, 5], [69, 42, 6.5], [64, 28, 8]]), '#d8d3dd', ' opacity=".55"');
      // Drehscheibe
      g += '<ellipse cx="128" cy="144" rx="26" ry="5" fill="#7a5238"/>';
      g += S('M128 142V112', '#6e4a32', 4);
      g += S('M110 124h36', '#8a6440', 3) + S('M112 124l-6 20M144 124l6 20', '#8a6440', 3);
      g += '<ellipse cx="128" cy="112" rx="20" ry="4.6" fill="#8a6440"/>';
      // Ton-Gefäß in Arbeit
      g += P('M116 110C114 98 120 94 120 86C120 82 118 80 118 78H138C138 80 136 82 136 86C136 94 142 98 140 110Z', '#c47a52');
      g += '<ellipse cx="128" cy="78" rx="10" ry="2.6" fill="#8f4e36"/>';
      g += S('M119 98q9 3 18 0M118 104q10 3 20 0', '#e0a27c', 1.2, ' opacity=".7"');
      // Brett mit Krügen
      g += S('M170 98h64M176 98v44M228 98v44', '#8a6440', 4);
      g += jug(182, 97, 1, '#b0643c') + jug(204, 97, 0.85, '#c98a5a') + jug(224, 97, 0.7, '#9a5a3c');
      g += jug(192, 146, 1.1, '#c47a52') + jug(216, 146, 0.8, '#b0643c');
      g += grass(96, 152, 0.8) + grass(236, 152, 0.8);
      return g;
    },
    imkerei: function () {
      var g = sun(214, 24);
      // Bienenstand
      g += P('M6 66L58 50L114 66Z', '#9c6a4a');
      g += S('M14 66v60M106 66v60', '#8a6440', 4) + S('M10 112h100', '#8a6440', 5);
      g += skep(30, 110, 0.95) + skep(60, 110, 0.95) + skep(90, 110, 0.95);
      g += bee(124, 72, 1, -10) + bee(140, 98, 0.9, 20) + bee(116, 126, 0.9, 10);
      g += S('M98 100q14 -24 22 -28M120 110q10 -10 16 -12', C.tinte2, 1, ' stroke-dasharray="2 3" opacity=".5"');
      // Kerzenziehen: Stab mit hängenden Kerzen
      g += S('M146 46H234M152 46v96M228 46v96', '#8a6440', 3.4);
      [[166, 30], [180, 36], [196, 28], [212, 34]].forEach(function (c) {
        var x = c[0], len = c[1];
        g += S('M' + x + ' 46v6', '#efe6d2', 1);
        g += P('M' + (x - 3) + ' 52h6l-0.6 ' + len + 'q-2.4 3 -4.8 0Z', '#ecc35e');
        g += S('M' + (x - 1.2) + ' 55v' + (len - 6), '#f7e3a4', 1.2, ' opacity=".8"');
      });
      // brennende Kerze
      var gl = id('kg');
      g += '<defs><radialGradient id="' + gl + '"><stop offset="0" stop-color="' + C.sonne + '" stop-opacity=".75"/><stop offset="1" stop-color="' + C.sonne + '" stop-opacity="0"/></radialGradient></defs>';
      g += '<circle cx="190" cy="112" r="22" fill="url(#' + gl + ')"/>';
      g += '<rect x="185" y="114" width="10" height="24" rx="2" fill="#efc865"/>';
      g += '<ellipse cx="190" cy="140" rx="14" ry="4" fill="#a77b52"/>';
      g += P('M190 112c-5 -5 -3 -11 0 -15c3 4 5 10 0 15Z', '#f39a3a') + P('M190 111c-2 -2 -1.6 -5 0 -7c1.6 2 2 5 0 7Z', '#fff0b8');
      g += flowers(60, 146, 91, 7, 0.9);
      g += grass(134, 152, 0.9) + grass(230, 152, 0.8);
      return g;
    }
  };
  Object.keys(SC).forEach(function (k) { L.art.addScene(k, SC[k]); });

  /* ======================================================================
     Stempel (100×100, Formen in currentColor, Aussparungen in #000)
     ====================================================================== */
  var CS = ' fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  var ST = {
    schaeferei: {
      motif: '<path d="' + dots([[34, 54, 11], [42, 44, 11], [54, 43, 11], [63, 52, 10], [55, 61, 11], [41, 62, 11]]) + '"/>' +
        '<circle cx="48" cy="53" r="14"/>' +
        '<ellipse cx="73" cy="44" rx="8" ry="10" transform="rotate(-18 73 44)"/><ellipse cx="66" cy="37" rx="6" ry="2.8" transform="rotate(-30 66 37)"/>' +
        '<path d="M36 66v12M45 68v11M55 68v11M62 64v13"' + CS + ' stroke-width="4"/>',
      cut: '<circle cx="76" cy="42" r="1.8"/><path d="M66 36q-4 9 0 18" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round"/><path d="M34 50q3 -3 6 0M46 44q3 -3 6 0M52 56q3 -3 6 0M40 60q3 -3 6 0" fill="none" stroke="#000" stroke-width="1.8" stroke-linecap="round"/>'
    },
    weberei: {
      motif: '<path d="M30 74V24M70 74V24M26 24h48"' + CS + ' stroke-width="5"/>' +
        '<path d="M36 28V44M41 28V44M46 28V44M51 28V44M56 28V44M61 28V44M66 28V44"' + CS + ' stroke-width="1.4"/>' +
        '<rect x="32" y="44" width="36" height="24" rx="1.5"/>' +
        '<path d="M26 82Q50 74 74 82Q50 90 26 82Z"/>',
      cut: '<path d="M33 50l4 3 4 -3 4 3 4 -3 4 3 4 -3 4 3 4 -3M33 62l4 -3 4 3 4 -3 4 3 4 -3 4 3 4 -3 4 3" fill="none" stroke="#000" stroke-width="2" stroke-linejoin="round"/><ellipse cx="50" cy="82" rx="9" ry="1.8"/>'
    },
    korb: {
      motif: '<path d="M30 46Q50 8 70 46"' + CS + ' stroke-width="5"/>' +
        '<path d="M22 46H78L71 74Q50 82 29 74Z"/><ellipse cx="50" cy="46" rx="29" ry="5"/>',
      cut: '<path d="M27 55H73M29 63H71M32 71H68" fill="none" stroke="#000" stroke-width="2"/><path d="M36 50v4M50 50v4M64 50v4M43 58v4M57 58v4M36 66v4M50 66v4M64 66v4" fill="none" stroke="#000" stroke-width="2.2"/>'
    },
    toepferei: {
      motif: '<path d="M41 22h18v7c0 5 15 11 15 27c0 15 -9 24 -24 24c-15 0 -24 -9 -24 -24c0 -16 15 -22 15 -27Z"/>' +
        '<path d="M41 22l-9 -3 6 10Z"/>' +
        '<path d="M59 32c16 -4 22 14 9 26"' + CS + ' stroke-width="5"/>',
      cut: '<path d="M31 52q19 6 38 0" fill="none" stroke="#000" stroke-width="2.2" stroke-linecap="round"/><path d="M32 61l4 4 4 -4 4 4 4 -4 4 4 4 -4 4 4 4 -4 4 4" fill="none" stroke="#000" stroke-width="2" stroke-linejoin="round"/><path d="M44 27h12" stroke="#000" stroke-width="1.6"/>'
    },
    imkerei: {
      motif: '<path d="M22 72C22 44 32 30 42 30C52 30 62 44 62 72Z"/><rect x="24" y="72" width="38" height="5" rx="2"/>' +
        '<rect x="68" y="48" width="8" height="26" rx="1.6"/><path d="M72 46c-5 -5 -3 -11 0 -15c3 4 5 10 0 15Z"/><rect x="64" y="73" width="16" height="4" rx="2"/>',
      cut: '<path d="M25 63h34M27 54h30M30 45h24M35 37h14" fill="none" stroke="#000" stroke-width="2.2" stroke-linecap="round"/><ellipse cx="42" cy="68" rx="5" ry="3.2"/><path d="M72 43v-4" stroke="#000" stroke-width="1.6" stroke-linecap="round"/>'
    }
  };
  Object.keys(ST).forEach(function (k) { L.art.addStamp(k, ST[k]); });

  /* ======================================================================
     Winter (für js/winter.js)
     ====================================================================== */
  // Was im Dorf-Hintergrund (art.js, mapBackground) steht – nur so genau wie nötig
  var DORF = {
    hills: [[250, 30, 21, 6], [330, 26, 31, 7], [470, 30, 41, 6], [740, 36, 51, 6], [1000, 34, 61, 7], [1240, 30, 71, 6]],
    firs: [[60, 300, 2.4], [130, 290, 2.8], [200, 310, 2.2], [380, 300, 2.6], [440, 286, 3], [790, 310, 2.2], [870, 316, 2], [940, 312, 2.2], [995, 300, 2],
      [90, 400, 3.2], [180, 430, 2.6], [800, 390, 3.4], [880, 420, 3], [950, 380, 2.8], [520, 430, 2.4], [760, 450, 2.6],
      [150, 450, 1.8], [870, 520, 2], [930, 560, 1.6], [230, 760, 1.4]],
    trees: [[120, 1170, 1.6], [70, 900, 1.8], [170, 720, 1.5], [560, 1120, 1.4], [950, 1140, 1.5], [620, 580, 1.4], [730, 600, 1.2], [90, 580, 1.7], [960, 860, 1.4], [40, 1300, 1.5]],
    houses: [[140, 1360, 2.2], [230, 1440, 1.8], [80, 1470, 1.6]]
  };
  function talSnowData() {
    return {
      hills: [[300, 0, 0, 0, 'mtn']].concat(T.hills.map(function (h) { return [h[0], h[1], h[2], h[3]]; })),
      firs: T.firsBack.concat(T.firsEdge, T.firsMid),
      trees: T.trees.concat(T.willows.map(function (w) { return [w[0], w[1] + 6 * w[2], w[2] * 0.9]; })),
      houses: T.houses.map(function (h) { return [h[0], h[1], h[2]]; })
    };
  }

  function snowFirs(list) {
    var d = '';
    list.forEach(function (f) {
      var x = f[0], y = f[1], s = f[2];
      [[0, 26, 30], [-18, 21, 26], [-34, 15, 22]].forEach(function (t) {
        var by = y - 8 * s + t[0] * s, hw = t[1] * s, h = t[2] * s;
        d += 'M' + n1(x - hw * 0.62) + ' ' + n1(by - h * 0.2) + 'Q' + n1(x - hw * 0.3) + ' ' + n1(by - h * 0.52) + ' ' + n1(x) + ' ' + n1(by - h * 0.96) +
          'Q' + n1(x + hw * 0.3) + ' ' + n1(by - h * 0.52) + ' ' + n1(x + hw * 0.62) + ' ' + n1(by - h * 0.2);
      });
    });
    return d;
  }
  function snowRoofs(list) {
    var d = '';
    list.forEach(function (hs) {
      var x = hs[0], y = hs[1], s = hs[2], w = 46 * s, h = 34 * s;
      d += 'M' + n1(x - w / 2 - 4 * s) + ' ' + n1(y - h) + 'L' + n1(x) + ' ' + n1(y - h - 24 * s) + 'L' + n1(x + w / 2 + 4 * s) + ' ' + n1(y - h);
    });
    return d;
  }

  function snow(sheetId) {
    var data = sheetId === 'tal' ? talSnowData() : DORF;
    var g = '<defs>', fills = '';
    data.hills.forEach(function (h, i) {
      var gid = id('sn');
      if (h[4] === 'mtn') {
        // Schneekappen auf den Bergen
        g += '<linearGradient id="' + gid + '" gradientUnits="userSpaceOnUse" x1="0" y1="140" x2="0" y2="300"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset=".55" stop-color="#ffffff" stop-opacity=".55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>';
        var far = [[-10, 300], [70, 236], [170, 180], [270, 226], [370, 150], [480, 222], [580, 170], [690, 238], [790, 162], [890, 208], [1010, 170]];
        fills += P(smoothOpen(far) + 'L1010 330L-10 330Z', 'url(#' + gid + ')');
        return;
      }
      var top = h[0] - h[1] - 6;
      g += '<linearGradient id="' + gid + '" gradientUnits="userSpaceOnUse" x1="0" y1="' + top + '" x2="0" y2="' + (h[0] + h[1] + 70) + '"><stop offset="0" stop-color="#ffffff" stop-opacity=".85"/><stop offset=".45" stop-color="#ffffff" stop-opacity=".35"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>';
      fills += P(hill(h[0], h[1], h[2], 1000, 1500, h[3]), 'url(#' + gid + ')', i === 0 ? '' : ' opacity=".9"');
    });
    g += '</defs>';
    g += '<rect width="1000" height="1500" fill="#f2f6f9" opacity=".14"/>';
    g += fills;
    g += S(snowFirs(data.firs), '#ffffff', 5, ' stroke-linejoin="round" opacity=".85"');
    var caps = data.trees.map(function (t) { return [t[0], t[1] - 66 * t[2], 0]; });
    var tc = '';
    caps.forEach(function (c, i) { tc += P(blob(c[0], c[1], 20 * data.trees[i][2], 7 * data.trees[i][2], 900 + i, 0.3, 8), '#ffffff', ' opacity=".7"'); });
    g += tc;
    g += S(snowRoofs(data.houses), '#ffffff', 9, ' stroke-linejoin="round" opacity=".95"');
    // Flocken: drei Schichten (Klassen zum Animieren in winter.js/CSS)
    var r = rng(sheetId === 'tal' ? 4711 : 1712), layers = [[], [], []];
    for (var i = 0; i < 110; i++) {
      var L3 = i % 3, rad = [2.4, 3.8, 5.6][L3] * (0.75 + r() * 0.5);
      layers[L3].push([r() * 1000, r() * 1500, rad]);
    }
    layers.forEach(function (lst, li) {
      g += '<path class="flakes flakes-' + (li + 1) + '" d="' + dots(lst) + '" fill="#ffffff" stroke="#b9c8d8" stroke-opacity=".55" stroke-width="1.2" opacity="' + [0.75, 0.85, 0.95][li] + '"/>';
    });
    // ein paar Kristalle
    var cr = '';
    for (i = 0; i < 10; i++) {
      var cx = r() * 1000, cy = r() * 1500, R = 7 + r() * 4;
      for (var a = 0; a < 3; a++) {
        var an = a * Math.PI / 3 + 0.3;
        cr += 'M' + n1(cx - Math.cos(an) * R) + ' ' + n1(cy - Math.sin(an) * R) + 'L' + n1(cx + Math.cos(an) * R) + ' ' + n1(cy + Math.sin(an) * R);
      }
    }
    g += S(cr, '#ffffff', 2.4, ' class="flakes flakes-3" opacity=".95"');
    g += S(cr, '#b9c8d8', 0.8, ' class="flakes flakes-3" opacity=".5"');
    return svg('0 0 1000 1500', g);
  }

  /* Adventsspirale: total Plätze von innen nach außen, die ersten nLit brennen */
  function spiral(nLit, total) {
    total = Math.max(1, Math.round(total) || 24);
    nLit = Math.max(0, Math.min(total, Math.round(nLit) || 0));
    var gid = id('ag'), cg = id('acg'), fid = id('awc'), bg = id('abg');
    var cx = 200, cy = 204, r0 = 56, r1 = 168, turns = 2.4, th1 = turns * Math.PI * 2, b = (r1 - r0) / th1, a0 = Math.PI * 0.5;
    function pt(th) { var rr = r0 + b * th, a = a0 + th; return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]; }
    var pts = [], steps = 160, i;
    for (i = 0; i <= steps; i++) pts.push(pt(th1 * i / steps));
    // Bogenlänge
    var acc = [0];
    for (i = 1; i <= steps; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    var Ltot = acc[steps];
    function atLen(l) {
      for (var j = 1; j <= steps; j++) if (acc[j] >= l) {
        var t = (l - acc[j - 1]) / (acc[j] - acc[j - 1] || 1);
        return [pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * t, pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * t];
      }
      return pts[steps];
    }
    var spD = smoothOpen(pts.filter(function (_, k) { return k % 4 === 0 || k === steps; }));
    var g = '<defs>' + K.wcFilter(fid, 3, 0.04, 7) +
      '<radialGradient id="' + bg + '" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#3f4f7a"/><stop offset=".75" stop-color="#2e3a5e"/><stop offset="1" stop-color="#26304f"/></radialGradient>' +
      '<radialGradient id="' + gid + '"><stop offset="0" stop-color="' + C.sonne + '" stop-opacity=".75"/><stop offset=".4" stop-color="' + C.sonne + '" stop-opacity=".25"/><stop offset="1" stop-color="' + C.sonne + '" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + cg + '"><stop offset="0" stop-color="#ffe6a0" stop-opacity=".55"/><stop offset="1" stop-color="#ffe6a0" stop-opacity="0"/></radialGradient></defs>';
    g += '<circle cx="200" cy="200" r="192" fill="url(#' + bg + ')"/>';
    g += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (90 + nLit / total * 100) + '" fill="url(#' + cg + ')"/>';
    // Tannengrün
    var needles = '', r = rng(99);
    for (var l = 6; l < Ltot; l += 7) {
      var p = atLen(l), q = atLen(Math.min(Ltot, l + 2));
      var ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
      [-1, 1].forEach(function (sgn) {
        var a = ang + sgn * (0.9 + r() * 0.4), len = 9 + r() * 6;
        needles += 'M' + n1(p[0]) + ' ' + n1(p[1]) + 'l' + n1(Math.cos(a) * len) + ' ' + n1(Math.sin(a) * len);
      });
    }
    g += '<g filter="url(#' + fid + ')">' + S(spD, '#2f5634', 30, ' opacity=".95"') + S(needles, '#4f7a3e', 3, ' opacity=".9"') + S(spD, '#6d9a55', 6, ' opacity=".55"') + '</g>';
    // goldene Sternchen in den Zwischenräumen
    var gold = '';
    for (i = 0; i < 22; i++) {
      var th = th1 * (0.05 + 0.9 * i / 22) - Math.PI, rr = r0 + b * th + b * Math.PI, aa = a0 + th;
      if (th < 0) continue;
      var sx = cx + Math.cos(aa) * rr, sy = cy + Math.sin(aa) * rr;
      gold += 'M' + n1(sx) + ' ' + n1(sy - 4) + 'l1.2 2.8 2.8 1.2 -2.8 1.2 -1.2 2.8 -1.2 -2.8 -2.8 -1.2 2.8 -1.2Z';
    }
    g += P(gold, C.sonne, ' opacity=".8"');
    // Mittelkerze auf Moos
    g += P(blob(cx, cy + 18, 30, 12, 5, 0.25, 9), '#4f7a3e');
    g += '<circle cx="' + cx + '" cy="' + (cy - 46) + '" r="44" fill="url(#' + gid + ')"/>';
    g += '<rect x="' + (cx - 8) + '" y="' + (cy - 36) + '" width="16" height="54" rx="3" fill="#f3e2b0"/><rect x="' + (cx - 8) + '" y="' + (cy - 36) + '" width="5" height="54" rx="2" fill="#fff6dc" opacity=".7"/>';
    g += P('M' + cx + ' ' + (cy - 38) + 'c-8 -8 -5 -18 0 -24c5 6 8 16 0 24Z', '#f39a3a') + P('M' + cx + ' ' + (cy - 40) + 'c-3 -4 -2.6 -9 0 -12c2.6 3 3 8 0 12Z', '#fff0b8');
    // Plätze (innen → außen)
    var start = 70, end = Ltot - 14, step = total > 1 ? (end - start) / (total - 1) : 0, apples = '', glows = '';
    for (i = 0; i < total; i++) {
      var pp = atLen(start + step * i), x = n1(pp[0]), y = n1(pp[1]), lit = i < nLit;
      if (lit) glows += '<circle cx="' + x + '" cy="' + n1(y - 16) + '" r="26" fill="url(#' + gid + ')"/>';
      apples += '<circle cx="' + x + '" cy="' + n1(y + 2) + '" r="9" fill="#c4463a"/><circle cx="' + n1(x - 3) + '" cy="' + n1(y - 1) + '" r="3" fill="#e98a6a" opacity=".7"/>';
      apples += '<rect x="' + n1(x - 2.4) + '" y="' + n1(y - 18) + '" width="4.8" height="14" rx="1.2" fill="#f3e2b0"/>';
      if (lit) apples += P('M' + x + ' ' + n1(y - 19) + 'c-3.6 -3.6 -2.4 -8 0 -11c2.4 3 3.6 7.4 0 11Z', '#f6b04a') + P('M' + x + ' ' + n1(y - 20) + 'c-1.4 -1.6 -1 -3.6 0 -5c1 1.4 1.4 3.4 0 5Z', '#fff4c4');
      else apples += S('M' + x + ' ' + n1(y - 18) + 'v-3', '#4a3a30', 1.2);
    }
    g += glows + apples;
    return svg('0 0 400 400', g);
  }

  function boot() {
    var fid = id('bwc');
    var g = '<defs>' + K.wcFilter(fid, 1.6, 0.06, 11) + '</defs><g filter="url(#' + fid + ')">';
    g += '<ellipse cx="54" cy="90" rx="34" ry="4" fill="' + C.tinte + '" opacity=".12"/>';
    // Inhalt
    g += S('M58 26q8 -14 20 -16', '#4f7a3e', 3) + S('M64 20l-4 -6M70 15l-2 -7M74 12l3 -6M66 18l6 -2M72 13l6 0', '#4f7a3e', 2);
    g += '<circle cx="40" cy="22" r="10" fill="#e8913a"/><path d="M36 17q4 -3 8 0" fill="none" stroke="#f5b46a" stroke-width="1.6" stroke-linecap="round"/>';
    g += '<circle cx="56" cy="22" r="9" fill="#c4463a"/><path d="M56 13q1 -4 4 -5" fill="none" stroke="#6e4a32" stroke-width="1.6" stroke-linecap="round"/>';
    g += '<ellipse cx="29" cy="26" rx="5" ry="4" fill="#a77b52"/><ellipse cx="48" cy="28" rx="4.4" ry="3.6" fill="#8a6440"/>';
    // Stiefel
    g += P('M24 30H62V58C62 62 66 64 72 66C82 69 88 74 88 82C88 86 85 88 80 88H28C24 88 22 85 22 80Z', '#b84a3a');
    g += P('M22 80C22 85 24 88 28 88H80C85 88 88 86 88 82L22 82Z', '#6e3a2e');
    g += S('M30 38C31 54 31 68 34 78', '#d7735d', 3, ' opacity=".6"');
    // Wollstulpe
    g += P(blob(43, 31, 23, 7, 3, 0.18, 12), '#f3ecdf') + P(dots([[26, 32, 3], [34, 28, 3], [44, 34, 3], [54, 29, 3], [61, 33, 2.6]]), '#e2d9c6', ' opacity=".8"');
    // Stern auf dem Stiefel
    g += P('M48 56l2.4 5 5.4 .6 -4 3.8 1 5.4 -4.8 -2.6 -4.8 2.6 1 -5.4 -4 -3.8 5.4 -.6Z', C.sonne);
    return svg('0 0 100 100', g + '</g>');
  }

  function star() {
    var gl = id('sg');
    var g = '<defs><radialGradient id="' + gl + '"><stop offset="0" stop-color="' + C.sonne + '" stop-opacity=".45"/><stop offset="1" stop-color="' + C.sonne + '" stop-opacity="0"/></radialGradient></defs>';
    g += '<circle cx="50" cy="50" r="49" fill="url(#' + gl + ')"/>';
    var big = '', small = '';
    for (var i = 0; i < 8; i++) {
      big += '<path d="M50 50L43.5 27L50 5L56.5 27Z" transform="rotate(' + (i * 45) + ' 50 50)"/>';
      small += '<path d="M50 50L45 32L50 16L55 32Z" transform="rotate(' + (i * 45 + 22.5) + ' 50 50)"/>';
    }
    g += '<g fill="#f2c14f" opacity=".6">' + big + '</g>';
    g += '<g fill="#e89a3c" opacity=".5">' + small + '</g>';
    g += '<circle cx="50" cy="50" r="5" fill="#fff4c4" opacity=".8"/>';
    return svg('0 0 100 100', g);
  }

  L.art.winter = { snow: snow, spiral: spiral, boot: boot, star: star };
})(window.L = window.L || {});
