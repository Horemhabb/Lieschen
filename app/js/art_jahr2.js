/* Lieschen – art_jahr2.js: Bilder für Herbst und Winter im Jahreskreis.
   Läuft nach art.js (und art_tal.js, art_jahr.js) und benutzt L.art.kit.
   - Kartenblätter (1000×1500): obst, ernte (Herbst), winterwald, lichtmess (Winter)
   - je Ort eine Szene (240×160, eigener Himmel über .full) und ein Stempel (100×100)
   Stil: Lasuren, feine Tuschlinien, gedämpfte Pflanzenfarben (svg() dämpft alle Hex-Farben),
   Licht von oben, ein Aquarellfilter pro Bild. Kleine Dinge werden an (0,0) gezeichnet
   (Boden auf y=0) und mit T() verschoben und skaliert – das hält die Datei klein. */
(function (L) {
  'use strict';
  if (!L.art || !L.art.kit) return;

  var K = L.art.kit, id = K.id, svg = K.svg, rng = K.rng, n1 = K.n1, blob = K.blob, hill = K.hill;
  var wash = K.wash, ink = K.ink, hillLine = K.hillLine, light = K.light, vignette = K.vignette, grass = K.grass;
  var autumnTree = K.autumnTree, snowFir = K.snowFir, fir = K.fir, wcFilter = K.wcFilter, smoothOpen = K.smoothOpen;

  /* ---------- Helfer ---------- */
  var DEFS = '';   // Verläufe des gerade entstehenden Bildes
  function op(o) { return o === undefined ? '' : ' opacity="' + o + '"'; }
  function P(d, f, o) { return '<path d="' + d + '" fill="' + f + '"' + op(o) + '/>'; }
  function S(d, c, w, o, x) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + op(o) + (x || '') + '/>'; }
  function E(cx, cy, rx, ry, f, o) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + op(o) + '/>'; }
  function R(x, y, w, h, f, o) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + f + '"' + op(o) + '/>'; }
  function T(x, y, s, inner, rot) { return '<g transform="translate(' + n1(x) + ' ' + n1(y) + ')' + (s !== 1 ? ' scale(' + s + ')' : '') + (rot ? ' rotate(' + rot + ')' : '') + '">' + inner + '</g>'; }
  function M(x, y, s, inner) { return T(x, y, s, '<g transform="scale(-1 1)">' + inner + '</g>'); }   // gespiegelt
  /* mehrere Kreise als ein Pfad */
  function dots(list) {
    var d = '';
    list.forEach(function (c) {
      var r = c[2];
      d += 'M' + n1(c[0] - r) + ' ' + n1(c[1]) + 'a' + r + ' ' + r + ' 0 1 0 ' + n1(2 * r) + ' 0a' + r + ' ' + r + ' 0 1 0 ' + n1(-2 * r) + ' 0';
    });
    return d;
  }
  function lin(stops, x2, y2) {
    var g = id('j2l');
    DEFS += '<linearGradient id="' + g + '" x1="0" y1="0" x2="' + (x2 || 0) + '" y2="' + (y2 === undefined ? 1 : y2) + '">' + stops.map(function (s) {
      return '<stop offset="' + s[0] + '" stop-color="' + s[1] + '"' + (s[2] === undefined ? '' : ' stop-opacity="' + s[2] + '"') + '/>';
    }).join('') + '</linearGradient>';
    return 'url(#' + g + ')';
  }
  function glow(col, o) {
    var g = id('j2g');
    DEFS += '<radialGradient id="' + g + '"><stop offset="0" stop-color="' + col + '" stop-opacity="' + (o || 0.7) + '"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></radialGradient>';
    return 'url(#' + g + ')';
  }
  function C0(x, y, r, f, o) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + op(o) + '/>'; }
  /* Punkte nicht auf Medaillons legen */
  function free(x, y, pts, d) {
    for (var k in pts) { var p = pts[k], dx = p[0] - x, dy = (p[1] - y) * 1.25; if (dx * dx + dy * dy < d * d) return false; }
    return true;
  }
  /* kleine Vögel in der Ferne (Tusche) */
  function vees(list, col, w) {
    var d = '';
    list.forEach(function (v) { var s = v[2] || 1; d += 'M' + v[0] + ' ' + v[1] + 'q' + n1(4 * s) + ' ' + n1(-4 * s) + ' ' + n1(8 * s) + ' 0q' + n1(4 * s) + ' ' + n1(-4 * s) + ' ' + n1(8 * s) + ' 0'; });
    return S(d, col || '#4a4a48', w || 1.2, 0.55);
  }
  /* Laub am Boden */
  function leaves(x0, y0, w, h, n, seed, s, pts) {
    var r = rng(seed), cols = ['#c2643c', '#d89a4a', '#a8743e', '#e0b85a'], out = ['', '', '', ''];
    s = s || 1;
    for (var i = 0; i < n; i++) {
      var x = x0 + r() * w, y = y0 + r() * h, k = i % 4;
      if (pts && !free(x, y, pts, 170)) continue;
      out[k] += 'M' + n1(x) + ' ' + n1(y) + 'q' + n1(3 * s) + ' ' + n1(-3 * s) + ' ' + n1(7 * s) + ' ' + n1((r() - 0.5) * 3 * s) + 'q' + n1(-3 * s) + ' ' + n1(3 * s) + ' ' + n1(-7 * s) + ' ' + n1((r() - 0.5) * 3 * s) + 'Z';
    }
    return out.map(function (d, k) { return d ? P(d, cols[k], 0.75) : ''; }).join('');
  }
  /* Schneeflecken / Schneeschatten */
  function drift(x, y, rx, ry, seed, col, o) { return P(blob(x, y, rx, ry, seed, 0.25, 9), col || '#f6f5f0', o === undefined ? 0.9 : o); }

  /* ======================================================================
     Dinge (lokal: Boden auf y=0, Mitte x=0)
     ====================================================================== */
  /* alter, krummer Apfelbaum (Höhe ≈ 80, Breite ≈ 90) */
  function appleTree(seed, fruit) {
    var r = rng(seed), l = n1((r() - 0.5) * 12), g = '';
    g += P('M-6 0C-5 -12 ' + (l - 10) + ' -20 ' + (l - 6) + ' -30C' + (l - 4) + ' -36 ' + (l - 14) + ' -42 ' + (l - 22) + ' -48L' + (l - 18) + ' -51C' + (l - 8) + ' -45 ' + (l - 2) + ' -41 ' + l + ' -36C' + (l + 3) + ' -43 ' + (l + 10) + ' -49 ' + (l + 19) + ' -51L' + (l + 21) + ' -48C' + (l + 12) + ' -43 ' + (l + 6) + ' -35 ' + (l + 5) + ' -27C4 -16 7 -8 8 0Z', '#76583f');
    g += ink('M-3 -6c2 -6 -1 -12 1 -18M3 -4c1 -5 0 -9 2 -14', 0.8, 0.35, '#4a3626');
    g += wash(l, -62, 42, 22, '#a3a25a', seed, 0.92) + wash(l - 22, -55, 22, 14, '#c4ae60', seed + 1, 0.8) + wash(l + 20, -66, 22, 15, '#86904e', seed + 2, 0.75);
    g += ink('M' + (l - 6) + ' -44q-14 -6 -27 -2M' + (l + 4) + ' -43q12 -8 25 -6M' + l + ' -40q2 -10 -3 -20', 1, 0.35, '#4a3626');
    if (fruit !== false) {
      var red = [], yel = [];
      for (var i = 0; i < 16; i++) (i % 4 ? red : yel).push([n1(l + (r() - 0.5) * 74), n1(-62 + (r() - 0.5) * 34), 2.6 + r() * 0.8]);
      g += P(dots(red), '#c4553c', 0.92) + P(dots(yel), '#dcaa48', 0.92);
    }
    return g;
  }
  /* kahler Laubbaum (Höhe ≈ 80) – Winter */
  function bareTree(seed, snowy) {
    var r = rng(seed), d = '', sn = '';
    function br(x, y, a, len, w, lv) {
      var x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
      d += 'M' + n1(x) + ' ' + n1(y) + 'Q' + n1((x + x2) / 2 + (r() - 0.5) * len * 0.3) + ' ' + n1((y + y2) / 2) + ' ' + n1(x2) + ' ' + n1(y2);
      if (snowy && lv < 3 && Math.cos(a) * Math.cos(a) > 0.2) sn += 'M' + n1(x + (x2 - x) * 0.2) + ' ' + n1(y + (y2 - y) * 0.2 - 1) + 'L' + n1(x2) + ' ' + n1(y2 - 1);
      if (lv > 0) { br(x2, y2, a - 0.45 - r() * 0.3, len * 0.72, w * 0.7, lv - 1); br(x2, y2, a + 0.4 + r() * 0.3, len * 0.68, w * 0.7, lv - 1); }
    }
    br(0, 0, -Math.PI / 2 + (r() - 0.5) * 0.2, 30, 5, 4);
    return P('M-3.5 0L-1.5 -30L1.5 -30L3.5 0Z', '#6e5a4a') + S(d, '#6e5a4a', 1.4, 0.8) + (sn ? S(sn, '#f6f5f0', 1.8, 0.9) : '');
  }
  /* Birke im Schnee */
  function birch(seed) {
    var g = R(-2.5, -70, 5, 70, '#ece8de') + ink('M-2 -12h2M1 -24h1.6M-2 -38h2.4M0 -52h2M-2 -62h1.6', 1.4, 0.7, '#3e3a36');
    var r = rng(seed), d = '';
    for (var i = 0; i < 9; i++) { var y = -30 - i * 5, s = i % 2 ? 1 : -1; d += 'M0 ' + y + 'q' + (s * 10) + ' -4 ' + (s * (14 + r() * 8)) + ' ' + (4 + r() * 6); }
    return g + S(d, '#7a6656', 0.8, 0.7);
  }
  /* Leiter, angelehnt */
  function ladder(h) {
    var d = 'M0 0L' + n1(h * 0.18) + ' ' + (-h) + 'M10 0L' + n1(10 + h * 0.18) + ' ' + (-h), rr = '';
    for (var y = 7; y < h; y += 8) rr += 'M' + n1(y * 0.18) + ' ' + (-y) + 'h10';
    return S(d, '#8a6440', 2) + S(rr, '#8a6440', 1.4);
  }
  /* Korb mit Äpfeln (Breite ≈ 34) */
  function appleBasket(full) {
    var g = E(0, -16, 17, 4.5, '#6e4d33');
    if (full !== false) g += P(dots([[-9, -19, 5.4], [1, -20, 5.8], [10, -18, 5], [-4, -24, 5], [6, -25, 4.6]]), '#c4553c') + P(dots([[-2, -21, 5]]), '#dcaa48') + P(dots([[-6, -26, 1.4], [4, -27, 1.2]]), '#f4e0c8', 0.6);
    g += P('M-17 -16H17L13 0Q0 3 -13 0Z', '#b98c5e') + ink('M-16 -11H16M-15 -6H15M-8 -16l-1 16M0 -16v17M8 -16l1 16', 0.9, 0.45, '#6e4d33');
    return g + S('M-17 -16Q0 -12 17 -16', '#8a6440', 2.2);
  }
  /* Holzeimer mit Saft */
  function bucket() {
    return P('M-9 -16H9L7 0H-7Z', '#a77b52') + E(0, -16, 9, 2.4, '#dda23e') + ink('M-8.6 -11h17M-7.6 -4h15', 1, 0.5, '#5a3e28') + S('M-9 -16Q0 -29 9 -16', '#5a4a3e', 0.9, 0.7);
  }
  /* Mostpresse aus Holz (Breite ≈ 80, Höhe ≈ 90) */
  function press() {
    var g = R(-34, -74, 6, 74, '#6e4a32') + R(28, -74, 6, 74, '#6e4a32') + R(-38, -82, 76, 9, '#76503a');
    g += P('M-30 -14H30L27 0H-27Z', '#8a6440') + P('M27 -9h11v3h-11Z', '#6e4a32') + S('M37 -5q2 6 1 11', '#dda23e', 2.2, 0.9);
    g += R(-20, -38, 40, 24, '#a8784e') + ink('M-14 -38v24M-7 -38v24M0 -38v24M7 -38v24M14 -38v24', 1.3, 0.55, '#4a3626') + S('M-20 -33h40M-20 -19h40', '#4f3a2a', 1.6, 0.6);
    g += E(0, -38, 20, 3, '#c98c4a') + R(-23, -46, 46, 6, '#6e4a32');
    g += R(-3, -90, 6, 44, '#5e5248') + ink('M-3 -86l6 2M-3 -80l6 2M-3 -74l6 2M-3 -68l6 2M-3 -62l6 2M-3 -56l6 2', 0.9, 0.5, '#2e2a26');
    return g + S('M-24 -90H24', '#7a5238', 3.2) + C0(-24, -90, 2.4, '#5a3e28') + C0(24, -90, 2.4, '#5a3e28');
  }
  /* Haselstrauch mit Nüssen (Breite ≈ 80, Höhe ≈ 55) */
  function hazel(seed) {
    var r = rng(seed), g = '', nuts = [], husk = '';
    g += ink('M-10 0q-4 -20 -18 -36M0 0q2 -24 -3 -46M10 0q6 -18 20 -32', 1.6, 0.5, '#6e5a40');
    g += wash(0, -32, 40, 24, '#b0a65a', seed, 0.9) + wash(-18, -26, 20, 15, '#d4b45a', seed + 1, 0.8) + wash(16, -38, 20, 14, '#8f9150', seed + 2, 0.7);
    for (var i = 0; i < 7; i++) {
      var x = n1((r() - 0.5) * 62), y = n1(-32 + (r() - 0.5) * 34);
      nuts.push([x, y, 2.4], [n1(x + 3.4), n1(y + 1), 2.2]);
      husk += 'M' + (x - 3) + ' ' + (y - 2) + 'q4 -5 8 -1q-4 1 -8 1Z';
    }
    return g + P(husk, '#9fa25a', 0.9) + P(dots(nuts), '#a2703e');
  }
  /* Eichhörnchen (sitzend, nach rechts, Höhe ≈ 34) */
  var SQUIRREL = P('M-6 -6C-22 -6 -25 -26 -15 -35C-8 -40 -1 -33 -8 -27C-14 -21 -10 -13 -4 -12Z', '#b0643c') +
    P('M-6 -2C-10 -12 -4 -22 4 -22C10 -22 12 -14 10 -6C9 -2 4 0 -6 -2Z', '#b86a3e') + E(9, -24, 6, 5, '#b86a3e') +
    P('M6 -27l1 -7 4 5Z', '#a85e36') + E(6, -10, 3, 6, '#ead2b0', 0.8) + C0(11, -25, 1, '#2e2a26') + E(14, -16, 2.6, 3, '#8a5a32') +
    ink('M-14 -30q4 -4 6 0M-18 -22q4 -2 6 2', 0.8, 0.45, '#5a3220');
  /* Zaunfeld mit Spinnennetz (Pfosten bei x=0 und x=60) */
  function web(cx, cy, rr, seed) {
    var r = rng(seed), sp = '', dw = [], i, k;
    for (i = 0; i < 9; i++) { var a = i / 9 * Math.PI * 2; sp += 'M' + cx + ' ' + cy + 'L' + n1(cx + Math.cos(a) * rr) + ' ' + n1(cy + Math.sin(a) * rr); }
    for (k = 1; k <= 5; k++) {
      var rad = rr * k / 5.4;
      for (i = 0; i <= 9; i++) {
        var b = i / 9 * Math.PI * 2, x = n1(cx + Math.cos(b) * rad), y = n1(cy + Math.sin(b) * rad);
        sp += (i ? 'Q' + n1(cx + Math.cos(b - 0.35) * rad * 0.86) + ' ' + n1(cy + Math.sin(b - 0.35) * rad * 0.86) + ' ' : 'M') + x + ' ' + y;
        if (r() < 0.45) dw.push([x, y, 0.5 + r() * 0.7]);
      }
    }
    return S(sp, '#f8f6f0', 0.45, 0.85) + P(dots(dw), '#fdfcf8', 0.95);
  }
  /* Drachen mit Schwanz (Mitte 0,0) */
  function kite(tailSeed) {
    var g = P('M0 -22L14 0L0 26L-14 0Z', '#c4553c') + P('M0 -22L14 0L0 0Z', '#e0b24a', 0.9) + P('M0 0L-14 0L0 26Z', '#4f6a9e', 0.7);
    g += ink('M0 -22V26M-14 0H14', 0.9, 0.55, '#3e2c20');
    var r = rng(tailSeed || 3), d = 'M0 26', bows = '', x = 0, y = 26;
    for (var i = 0; i < 5; i++) {
      var nx = x + (r() - 0.3) * 10 - 4, ny = y + 12;
      d += 'Q' + n1(x + 8) + ' ' + n1(y + 6) + ' ' + n1(nx) + ' ' + ny;
      bows += 'M' + n1(nx - 4) + ' ' + (ny - 3) + 'L' + n1(nx + 4) + ' ' + (ny + 3) + 'L' + n1(nx + 4) + ' ' + (ny - 3) + 'L' + n1(nx - 4) + ' ' + (ny + 3) + 'Z';
      x = nx; y = ny;
    }
    return g + S(d, '#5a4a3e', 0.8, 0.7) + P(bows, '#c4553c', 0.85);
  }
  /* Krähe (nach rechts, Länge ≈ 24) */
  var CROW = P('M-12 -3L-5 -7C0 -10 6 -10 8 -7L13 -6L9 -3.5C8 0 3 2 -3 1Z', '#3b3a36') + ink('M-1 1l-1 5M2 1l1 5', 0.8, 0.8, '#3b3a36');
  var CROW_PICK = P('M-12 -9L-5 -9C0 -9 4 -6 6 -3L10 2L5 0C2 1 -4 0 -7 -3Z', '#3b3a36') + ink('M-3 -1l-2 4M0 0l0 4', 0.8, 0.8, '#3b3a36');
  /* Feuerchen mit Rauch */
  function fire(sm) {
    var g = S('M-12 0L10 -5M-10 -5L12 0', '#5a3e28', 2.6);
    g += P('M0 -2c-9 -4 -7 -15 0 -24c2 7 9 9 7 16c-1 4 -3 6 -7 8Z', '#dc8a3c') + P('M0 -3c-4 -3 -3 -8 0 -13c2 5 4 6 3 9c0 2 -1 3 -3 4Z', '#f2c860');
    if (sm !== false) g += P(blob(-4, -40, 8, 6, 3, 0.3, 8), '#cfc8c0', 0.5) + P(blob(-12, -60, 12, 7, 4, 0.3, 8), '#cfc8c0', 0.4) + P(blob(-26, -80, 16, 8, 5, 0.3, 8), '#cfc8c0', 0.3);
    return g;
  }
  /* Erntekrone (Spitze bei 0,0, Höhe ≈ 40) */
  function crown() {
    return S('M0 -6v-8', '#8a6440', 1.2) + S('M-12 14Q-12 -6 0 -8Q12 -6 12 14M-6 14Q-6 -8 0 -8Q6 -8 6 14', '#d6ae4c', 3.2) +
      E(0, 14, 13, 3.4, '#c9963c') + S('M-10 17q-3 8 1 15', '#b84e3a', 1.6) + S('M10 17q3 8 -1 15', '#4f6a9e', 1.6) + S('M0 18v14', '#e0b24a', 1.6) +
      ink('M-12 6h24M-11 0h22', 0.8, 0.4, '#8a6440');
  }
  /* Garbe (Hocke) (Höhe ≈ 32) */
  var STOOK = P('M-11 0L-4 -20L4 -20L11 0Z', '#d4b25c') + P('M-5 -19L-14 -32L-2 -25L0 -34L2 -25L14 -32L5 -19Z', '#e2c46c') +
    ink('M-7 0l4 -19M0 0v-19M7 0l-4 -19', 0.8, 0.45, '#8f7036') + S('M-5.6 -13h11.2', '#8a6440', 1.6);
  /* Kürbis */
  var PUMPKIN = E(0, -7, 11, 7, '#d4833c') + ink('M-5 -13q-3 6 0 13M5 -13q3 6 0 13M0 -14v14', 0.9, 0.4, '#8a4a26') + S('M0 -13q1 -4 4 -5', '#6e7a40', 1.6);
  /* Scheune (Breite ≈ 130, Höhe ≈ 90) */
  function barn(glowUrl) {
    var g = P('M-56 0V-44L0 -78L56 -44V0Z', '#a2603f');
    g += ink('M-44 0V-50M-32 0V-58M-20 0V-66M20 0V-66M32 0V-58M44 0V-50M-8 -40V-72M8 -40V-72', 0.9, 0.3, '#5a3020');
    g += P('M-66 -38L0 -90L66 -38L60 -36L0 -82L-60 -36Z', '#6a5446');
    g += P('M-23 0V-40H23V0Z', '#4a3426');
    if (glowUrl) g += E(0, -12, 40, 26, glowUrl);
    g += P('M-21 0C-18 -10 -10 -16 0 -16C10 -16 18 -10 21 0Z', '#dcb658') + ink('M-14 -2l4 -8M-4 -2l1 -10M6 -2l-2 -9M14 -2l-3 -7', 0.8, 0.5, '#a8843a');
    g += P('M-23 0V-40L-38 -36V3Z', '#8a5236') + P('M23 0V-40L38 -36V3Z', '#8a5236') + ink('M-30 -36V2M30 -36V2', 0.8, 0.35, '#3e2216');
    g += R(-8, -66, 16, 13, '#4a3426');
    return g + T(0, -62, 0.42, crown());
  }
  /* Kranich (stehend, nach rechts, Höhe ≈ 48) */
  function crane(pick) {
    var g = S('M-2 0L0 -18M4 0L3 -18', '#4a4a48', 1.1);
    g += P('M-14 -20C-12 -30 4 -33 10 -27C12 -22 8 -18 0 -17C-6 -16 -12 -16 -14 -20Z', '#9ea3a6');
    g += P('M-13 -21C-21 -20 -24 -12 -19 -9C-17 -13 -12 -16 -7 -17Z', '#5e6064');
    if (pick) return g + S('M8 -26C14 -24 18 -18 19 -10', '#9ea3a6', 3) + S('M9 -25C14 -23 17 -18 18 -12', '#3a3a3a', 1.4) + C0(19, -9, 2.6, '#3a3a3a') + C0(18, -11, 1.2, '#c0503a') + S('M20 -7l2 5', '#6a6458', 1.1);
    return g + S('M8 -27C12 -34 12 -40 10 -44', '#9ea3a6', 3.2) + S('M9.6 -30C12 -36 12 -40 10.6 -43', '#3a3a3a', 1.5) +
      C0(10, -45, 2.8, '#3a3a3a') + C0(9.4, -47.2, 1.3, '#c0503a') + E(11, -43.6, 1.4, 1, '#f2ede0') + S('M12.4 -45l6.2 2', '#6a6458', 1.2);
  }
  /* fliegender Kranich (Seitenansicht, Länge ≈ 40) */
  var CRANE_FLY = P('M-18 0C-8 -2 8 -2 14 -1L22 -2L14 1C6 2 -8 2 -18 0Z', '#6e7276') + P('M-4 -1C-2 -10 4 -16 10 -18C6 -10 6 -4 6 -1Z', '#7f8488') + P('M-2 1C2 8 6 12 12 14C8 8 7 4 7 1Z', '#5e6064', 0.8);
  /* Pilze */
  var BOLETE = P('M-5 0C-7 -6 -6 -12 -4 -14H4C6 -12 7 -6 5 0Z', '#ece2c8') + P('M-11 -12C-11 -23 11 -23 11 -12Q0 -9 -11 -12Z', '#8a5a36') + P('M-7 -17q4 -4 9 -3', '#b88a5a', 0.6);
  var FLYAGARIC = P('M-4 0C-5 -6 -4 -11 -3 -13H3C4 -11 5 -6 4 0Z', '#f0e8d6') + P('M-12 -11C-10 -24 10 -24 12 -11Q0 -8 -12 -11Z', '#c44a36') +
    P(dots([[-6, -16, 1.6], [1, -19, 1.5], [6, -14, 1.4], [-1, -13, 1.1]]), '#f6efe0') + P('M-4 -7h8l-1 2h-6Z', '#f0e8d6');
  function shrooms(seed) {
    var r = rng(seed), g = '';
    for (var i = 0; i < 3; i++) g += T(n1(i * 7 - 7 + r() * 3), 0, n1(0.35 + r() * 0.2), P('M-3 0V-14h6V0Z', '#d8c8a8') + P('M-12 -12Q0 -26 12 -12Z', '#a8845a'));
    return g;
  }
  /* Moospolster */
  function moss(x, y, rx, seed) { return P(blob(x, y, rx, rx * 0.32, seed, 0.3, 9), '#7f8a4a', 0.85) + P(blob(x - rx * 0.2, y - rx * 0.1, rx * 0.6, rx * 0.16, seed + 1, 0.3, 8), '#a9a85e', 0.7); }
  /* Laterne an einem Stab (Stab steht bei 0,0; Laterne hängt rechts oben) */
  function lantern(glowUrl, col) {
    return S('M0 0V-42q0 -6 10 -8', '#5a3e28', 1.6) + S('M10 -50v5', '#3e2c20', 0.7) + C0(10, -36, 17, glowUrl) +
      E(10, -36, 7.5, 8.5, col || '#e2944a') + E(10, -36, 3.6, 5, '#f8dc96', 0.9) + ink('M3 -36h14M4 -40q6 -2 12 0M4 -32q6 2 12 0', 0.6, 0.4, '#8a4a26') +
      R(6, -46, 8, 2.4, '#6e4a32') + R(6, -28.4, 8, 2.4, '#6e4a32');
  }
  /* Mond (Sichel) */
  function moon(x, y, r, glowUrl) {
    return C0(x, y, r * 3.2, glowUrl) + P('M' + (x - r * 0.2) + ' ' + (y - r) + 'a' + r + ' ' + r + ' 0 1 0 ' + n1(r * 0.9) + ' ' + n1(r * 1.92) + 'a' + n1(r * 0.82) + ' ' + n1(r * 0.82) + ' 0 1 1 ' + n1(-r * 0.7) + ' ' + n1(-r * 1.92) + 'Z', '#f2e6c4');
  }
  function starDots(x0, y0, w, h, n, seed) {
    var r = rng(seed), l = [];
    for (var i = 0; i < n; i++) l.push([n1(x0 + r() * w), n1(y0 + r() * h), n1(0.4 + r() * 0.9)]);
    return P(dots(l), '#f6ecc8', 0.85);
  }
  /* Rauchfahne */
  function smoke(x, y, s, seed) {
    var g = '';
    for (var i = 0; i < 4; i++) g += P(blob(x - i * 6 * s, y - i * 14 * s, (4 + i * 3) * s, (3 + i * 1.6) * s, seed + i, 0.3, 8), '#bdb8b6', n1(0.55 - i * 0.1));
    return g;
  }
  /* Blockhütte mit Schneedach (Breite ≈ 100, Höhe ≈ 70) */
  function cabin(glowUrl) {
    var g = R(-40, -38, 80, 38, '#86603f') + ink('M-40 -32h80M-40 -26h80M-40 -20h80M-40 -14h80M-40 -8h80', 0.9, 0.45, '#4a3220');
    g += P(dots([[-41, -35, 2.6], [-41, -29, 2.6], [-41, -23, 2.6], [-41, -17, 2.6], [-41, -11, 2.6], [41, -35, 2.6], [41, -29, 2.6], [41, -23, 2.6], [41, -17, 2.6], [41, -11, 2.6]]), '#c9a27a');
    g += R(20, -66, 8, 20, '#7a6a5e') + P('M-48 -34L0 -64L48 -34Z', '#5e4a3c');
    g += P('M-51 -33L0 -66L51 -33Q46 -28 40 -32Q20 -38 0 -35Q-20 -39 -40 -31Q-47 -28 -51 -33Z', '#f6f5f0') + P('M19 -66h10l-1 -3h-8Z', '#f6f5f0');
    if (glowUrl) g += C0(18, -20, 22, glowUrl);
    g += R(10, -28, 16, 12, '#f0c468') + ink('M18 -28v12M10 -22h16', 1, 0.6, '#4a3220');
    g += R(-22, -28, 13, 28, '#56402c') + ink('M-15.5 -27v26', 0.8, 0.4, '#2e2016');
    return g + P(blob(0, 1, 50, 5, 9, 0.3, 9), '#f6f5f0');
  }
  /* Holzstapel (Breite ≈ 44) */
  function woodpile(snowy) {
    var l = [], i, j;
    for (j = 0; j < 4; j++) for (i = 0; i < 6 - (j > 2 ? 2 : 0); i++) l.push([n1(-18 + i * 7.2 + (j % 2) * 3.6 + (j > 2 ? 7 : 0)), -4 - j * 6.6, 3.4]);
    var g = P(dots(l), '#c9a27a') + P(dots(l.map(function (c) { return [c[0], c[1], 1.2]; })), '#a07a52', 0.8);
    return g + (snowy ? P('M-22 -28Q0 -36 22 -28Q14 -24 0 -26Q-14 -24 -22 -28Z', '#f6f5f0') : '');
  }
  /* Pferd mit Holzschlitten (Pferd nach links, Länge ≈ 120) */
  var HORSE_SLED = S('M-20 -2V-17M-14 0V-17M8 0V-17M14 -2V-17', '#5a3e2a', 3) +
    P('M-24 -15C-26 -28 -18 -32 -6 -32H10C18 -32 22 -26 20 -16C18 -11 -20 -11 -24 -15Z', '#7a5238') +
    P('M-17 -27C-23 -34 -27 -42 -29 -46L-38 -42C-40 -40 -40 -36 -36 -35.5L-30 -36C-28 -30 -26 -24 -21 -19Z', '#7a5238') +
    S('M-19 -30C-23 -36 -26 -42 -28.5 -46', '#3e2c20', 2.4) + P('M-27 -46l-1 -5 3 4Z', '#5a3e2a') + C0(-32, -41, 0.9, '#1e1a16') +
    P('M-10 -32H10L12 -17H-8Z', '#a8553f', 0.9) + ink('M-9 -28h20', 1, 0.5, '#e0b24a') + S('M20 -26q6 4 4 14', '#3e2c20', 2.2) +
    S('M-22 -2h4M-16 0h4M6 0h4M12 -2h4', '#e8e4dc', 2.2) +
    P(blob(-46, -40, 5, 3, 7, 0.3, 7), '#e8e8e6', 0.55) +
    S('M14 -20L30 -10', '#3e2c20', 1) + S('M26 -2H70q7 0 7 -7', '#5a3e2a', 2) + ink('M32 -2v-6M62 -2v-6', 1.4, 0.8, '#5a3e2a') +
    R(26, -10, 44, 3, '#8a6446') + R(28, -16, 40, 6, '#9a7650') + R(30, -22, 36, 6, '#8a6446') +
    P(dots([[68, -13, 3.2], [66, -19, 3.2]]), '#d0ab82') + P('M28 -23Q48 -27 68 -22Q58 -20 48 -21Q38 -20 28 -23Z', '#f6f5f0');
  /* Futterhaus auf dem Pfahl (Höhe ≈ 92) */
  var FEEDER = R(-2.4, -62, 4.8, 62, '#76583f') + R(-20, -62, 40, 4, '#8a6446') + R(-16, -76, 3, 14, '#8a6446') + R(13, -76, 3, 14, '#8a6446') +
    P(dots([[-8, -63, 1], [-4, -64, 1.1], [3, -63, 1], [8, -64, 1]]), '#a8743e') +
    P('M-24 -74L0 -90L24 -74Z', '#8a5a42') + P('M-26 -73L0 -92L26 -73Q18 -71 10 -74Q0 -79 -10 -74Q-18 -71 -26 -73Z', '#f6f5f0') +
    P(blob(0, 0, 14, 3, 5, 0.3, 7), '#f6f5f0');
  /* kleine Vögel (sitzend, nach rechts, Länge ≈ 18): Kohlmeise, Rotkehlchen, Gimpel, Blaumeise */
  var BIRDS = {
    meise: ['#7f8a4a', '#e0c04a', '#2e2e2e', '#f2ede0'],
    blau: ['#7f9aa8', '#e2c85a', '#4f6a9e', '#f2ede0'],
    rot: ['#8a7a5a', '#d4793e', '#8a7a5a', ''],
    gimpel: ['#7f8790', '#c8645a', '#2e2e2e', '']
  };
  function bird(kind) {
    var c = BIRDS[kind] || BIRDS.meise;
    var g = P('M-6 -2L-13 1L-12 -2.6Z', c[0]) + P('M-6 0C-8 -4 -6 -9 -1 -10C4 -11 7 -8 7 -5C7 -1 3 1 -6 0Z', c[0]);
    g += P('M-3 -1C2 -1 6 -2 6.4 -5.4C5 -7 1 -6 -3 -1Z', c[1]) + C0(5, -9, 3.6, c[2]);
    if (kind === 'rot' || kind === 'gimpel') g += P('M6 -6.4C8 -7 8.6 -9 7.6 -10.6C5 -9 3 -7.4 3.2 -4Z', c[1]);
    if (c[3]) g += E(5.6, -8.4, 1.8, 1.3, c[3]);
    if (kind === 'gimpel') g += P('M2 -10.6a3.6 3.6 0 0 1 6 0Z', '#2e2e2e');
    g += ink('M-5 -5q4 -2 7 0', 0.6, 0.35, '#2e2a26');
    return g + P('M8.2 -9.6l2.6 0.9l-2.6 0.7Z', '#4a4038') + C0(6.2, -9.7, 0.75, '#1e1a16') + ink('M-1 0l-1 3M2 0l0 3', 0.6, 0.7, '#4a4038');
  }
  /* Fuchs (stehend, nach rechts, Länge ≈ 64) */
  var FOX = P('M-14 -10C-26 -9 -33 -2 -35 5C-28 3 -21 1 -15 -4Z', '#c4703c') + P('M-35 5C-34 1 -31 -1 -28 0C-30 2 -32 4 -35 5Z', '#f2ede0') +
    S('M-12 -6V0M-6 -6V0M6 -6V0M11 -7V0', '#4a3428', 1.8) +
    P('M-16 -8C-16 -16 -6 -18 4 -17C10 -17 14 -14 14 -10C14 -6 8 -5 -2 -5C-10 -5 -16 -4 -16 -8Z', '#c8743e') +
    P('M11 -13C13 -20 20 -22 24 -18L31 -15L24 -11.6C20 -10 14 -9.6 11 -13Z', '#c8743e') +
    P('M15 -19L15.6 -26L19.6 -20Z', '#a85e36') + P('M19 -20L21.6 -26.4L22.6 -19Z', '#a85e36') +
    P('M23 -13.6L31 -15L24 -11.6Z', '#f2ede0') + C0(31, -15, 0.9, '#1e1a16') + ink('M20.6 -17.4l2 0.4', 0.8, 0.8, '#1e1a16') +
    E(12.6, -10.6, 2.4, 3, '#f2ede0') + ink('M-10 -15q8 -2 18 0', 0.7, 0.3, '#7a3a1e');
  /* Fuchs zusammengerollt im Schnee */
  var FOX_CURL = P('M-16 0C-18 -12 -6 -18 6 -16C16 -14 20 -6 16 0Z', '#c8743e') + P('M-18 0C-24 -6 -18 -14 -8 -12C-14 -8 -12 -4 -4 -2Z', '#b0643c') +
    P('M-8 -10C-4 -13 0 -12 0 -10C-3 -10 -6 -9 -8 -10Z', '#f2ede0') + P('M6 -15L8 -21L11 -15Z', '#a85e36') + ink('M2 -10q3 1 5 0', 0.8, 0.7, '#1e1a16');
  /* Weiher (Mitte 0,0), Schilf mit Raureif */
  function reeds(seed, n, h) {
    var r = rng(seed), d = '', rime = [], tops = [];
    for (var i = 0; i < n; i++) {
      var x = n1((r() - 0.5) * 30), hh = (h || 30) * (0.6 + r() * 0.5), lean = n1((r() - 0.5) * 10);
      d += 'M' + x + ' 0q' + n1(lean * 0.3) + ' ' + n1(-hh * 0.5) + ' ' + lean + ' ' + n1(-hh);
      rime.push([n1(x + lean * 0.7), n1(-hh * 0.75), 1], [n1(x + lean * 0.95), n1(-hh * 0.95), 0.9]);
      if (i % 3 === 0) tops.push([n1(x + lean * 0.62), n1(-hh * 0.7)]);
    }
    var cat = '';
    tops.forEach(function (t) { cat += 'M' + t[0] + ' ' + n1(t[1] - 4) + 'v8'; });
    return S(d, '#a8996e', 1.1) + S(cat, '#7a5a3a', 3) + P(dots(rime), '#fbfaf6', 0.9);
  }
  /* Steg mit Eiszapfen (Länge ≈ 70, nach rechts ins Wasser) */
  var JETTY = P('M0 -6L66 -2L66 2L0 -2Z', '#8a6a4e') + P('M0 -8L66 -4L66 -2L0 -6Z', '#f6f5f0') + ink('M10 -5.4v-1M20 -4.8v-1M30 -4.2v-1M40 -3.6v-1M50 -3v-1', 0.6, 0.4, '#4a3220') +
    S('M8 -2v14M30 0v12M52 1v11', '#6e5040', 2.4) + P('M4 -2l1 6 1 -6ZM14 -1.6l1 4 1 -4ZM24 -1l1 7 1 -7ZM36 -0.6l1 5 1 -5ZM46 0l1 6 1 -6ZM58 0.6l1 4 1 -4Z', '#dfe9ee');
  /* Dorfhaus im Schnee mit Licht (Breite ≈ 64) */
  function cottage(glowUrl, roof) {
    var g = R(-26, -30, 52, 30, '#e6d8be') + ink('M-26 -15h52M-13 -30V0M13 -30V0M-26 -30L-13 -15M13 -15L26 -30', 0.9, 0.35, '#6e5038');
    g += P('M-32 -28L0 -54L32 -28Z', roof || '#7a5a4a') + P('M-34 -27L0 -56L34 -27Q28 -24 20 -28Q0 -34 -20 -28Q-28 -24 -34 -27Z', '#f6f5f0');
    g += R(12, -62, 6, 14, '#8a7266') + R(11, -64, 8, 3, '#f6f5f0');
    if (glowUrl) g += C0(-14, -15, 18, glowUrl) + C0(14, -15, 18, glowUrl);
    g += R(-19, -23, 10, 10, '#f0c468') + R(9, -23, 10, 10, '#f0c468') + ink('M-14 -23v10M-19 -18h10M14 -23v10M9 -18h10', 0.8, 0.55, '#4a3220');
    return g + R(-4, -14, 8, 14, '#6e4a32') + P(blob(0, 1, 34, 4, 11, 0.3, 9), '#f6f5f0');
  }
  /* Stern am Stab (Spitze ≈ -80) */
  function starStaff(glowUrl) {
    var st = '', i;
    for (i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 5.4 : 13; st += (i ? 'L' : 'M') + n1(Math.cos(a) * rr) + ' ' + n1(-72 + Math.sin(a) * rr); }
    return S('M0 0V-60', '#6e4a32', 2.2) + C0(0, -72, 28, glowUrl) + P(st + 'Z', '#e8b84a') + P('M0 -85L2.4 -74L0 -72L-2.4 -74Z', '#f8e4a4', 0.8) +
      S('M-3 -60q-6 10 -2 20M3 -60q7 8 4 18', '#b84e3a', 1.4, 0.8);
  }
  /* Schneeglöckchen (Höhe ≈ 24) */
  var SNOWDROP = S('M0 0q1 -10 -1 -18q-1 -3 2 -5', '#6f8f5a', 0.9) + S('M-1 0q-4 -8 -3 -14M1 0q5 -6 4 -12', '#7f9a64', 1.5) +
    P('M1 -22c-2.6 2 -3.6 6 -1.6 9.6c1.4 -2.4 1.8 -6.4 1.6 -9.6Z', '#f8f6f0') + P('M1 -22c2.6 2 3.6 6 1.6 9.6c-1.4 -2.4 -1.8 -6.4 -1.6 -9.6Z', '#eeeae0') + C0(1, -22.4, 1, '#7f9a64');
  function snowdrops(seed, n) {
    var r = rng(seed), g = '';
    for (var i = 0; i < n; i++) g += T(n1((r() - 0.5) * 30), n1(r() * 4), n1(0.7 + r() * 0.4), SNOWDROP);
    return g;
  }
  /* Kerze mit Flamme */
  function candle(glowUrl, h) {
    h = h || 16;
    return (glowUrl ? C0(0, -h - 5, 14, glowUrl) : '') + R(-2.6, -h, 5.2, h, '#efe2c2') + P('M0 ' + (-h - 1) + 'c-3 -3 -2 -7 0 -10c2 3 3 7 0 10Z', '#f0a040') + E(0, -h - 4, 1, 2, '#fff2c0');
  }
  /* Kachelofen mit Bank (Breite ≈ 96, Höhe ≈ 100) */
  function stove(glowUrl) {
    var g = R(-30, -58, 60, 58, '#6f8f74') + R(-24, -96, 48, 38, '#7a9a7e') + R(-28, -100, 56, 6, '#5f7f64') + R(-33, -60, 66, 5, '#5f7f64');
    var grid = '';
    for (var y = -50; y < 0; y += 11) grid += 'M-30 ' + y + 'h60';
    for (var x = -18; x < 30; x += 12) grid += 'M' + x + ' -58v58';
    for (y = -88; y < -58; y += 10) grid += 'M-24 ' + y + 'h48';
    for (x = -12; x < 24; x += 12) grid += 'M' + x + ' -96v38';
    g += ink(grid, 0.8, 0.35, '#2e4a36') + P(dots([[-24, -44, 1.6], [-12, -33, 1.6], [0, -44, 1.6], [12, -33, 1.6], [24, -44, 1.6], [-6, -77, 1.6], [6, -67, 1.6]]), '#e8e0c8', 0.5);
    g += R(-12, -40, 24, 14, '#3a2a20');
    if (glowUrl) g += C0(0, -33, 14, glowUrl);
    g += P(dots([[-6, -29.6, 3.4], [2, -29.6, 3.2], [8.6, -29.8, 2.6]]), '#b84e36') + S('M-6 -33v-2M2 -33v-2', '#5a3e20', 0.8);
    g += S('M-2 -44q-3 -6 1 -10M5 -44q-2 -5 1 -9', '#efe6d6', 1, 0.5);
    return g + R(-50, -22, 100, 6, '#8a6446') + S('M-46 -16v16M46 -16v16', '#6e4a32', 3.4);
  }
  /* Katze, eingerollt (Breite ≈ 30) */
  var CAT = P('M-14 0C-16 -10 -6 -15 4 -14C12 -13 16 -7 15 0Z', '#9a8268') + P('M-15 0C-18 -6 -12 -9 -8 -7C-11 -5 -10 -2 -6 -1Z', '#867058') +
    E(10, -10, 6, 5, '#9a8268') + P('M6 -14l1 -5 3 4ZM12 -14l2 -5 2 5Z', '#867058') + ink('M8 -9q1.4 1 2.6 0M12 -9q1.4 1 2.6 0M-6 -12q2 4 0 10M0 -13q2 4 0 11', 0.7, 0.5, '#3e2e22');
  /* Spinnrad (Rad bei y=-40, Breite ≈ 70) */
  var WHEEL = '<circle cx="0" cy="-40" r="22" fill="none" stroke="#7a5238" stroke-width="2.6"/><circle cx="0" cy="-40" r="18" fill="none" stroke="#9a7048" stroke-width="0.8" opacity=".6"/>' +
    ink('M0 -62v44M-22 -40h44M-15.6 -55.6l31.2 31.2M15.6 -55.6l-31.2 31.2', 1, 0.7, '#7a5238') + C0(0, -40, 3, '#5a3e28') +
    S('M0 -40L8 0M0 -40L-14 0M-30 0H18M-30 -6L-8 -4', '#7a5238', 2.2) + S('M-24 -30L-34 -26', '#6e4a32', 3) + S('M-36 -30v-36', '#7a5238', 1.6) +
    P(blob(-36, -66, 7, 9, 3, 0.3, 8), '#ece4d2') + S('M-31 -28Q-12 -36 0 -62', '#ece4d2', 0.6, 0.7);
  /* Wollkorb */
  function woolBasket(cols) {
    var l = [[-8, -14, 6.4], [4, -15, 7], [13, -12, 5]], g = '';
    l.forEach(function (c, i) { g += C0(c[0], c[1], c[2], cols[i % cols.length]); });
    return g + ink('M-12 -16q4 -4 8 0M0 -17q4 -5 9 0M10 -13q3 -3 6 0', 0.7, 0.4, '#3e2e22') + P('M-16 -10H20L17 0Q2 2 -13 0Z', '#b98c5e') + ink('M-15 -5H19', 0.8, 0.45, '#6e4d33');
  }
  /* Schnitzbank mit Holzvogel */
  var CARVE = R(-30, -22, 60, 6, '#9a7048') + S('M-26 -16l-4 16M26 -16l4 16M-20 -16l2 16M20 -16l-2 16', '#7a5238', 2.6) + R(18, -30, 8, 8, '#6e4a32') +
    T(0, -22, 1, P('M-12 0C-10 -8 -2 -10 4 -6L10 -8L7 -4C6 -1 0 0 -12 0Z', '#d8b07a') + C0(2, -5, 0.8, '#3e2e22')) +
    S('M-24 -16q3 4 6 2M12 -16q2 5 6 3M-6 -14q2 3 5 2', '#e2c48e', 1, 0.8) + S('M14 -26L30 -40', '#8a8a86', 1.6) + R(26, -46, 4, 8, '#6e4a32');
  var WOODBIRD = P('M-12 0C-10 -8 -2 -10 4 -6L10 -8L7 -4C6 -1 0 0 -12 0Z', '#d8b07a') + C0(2, -5, 0.8, '#3e2e22') + ink('M-6 -3q4 -2 8 0', 0.7, 0.4, '#8a6440');
  /* Hängelampe (Lichtkegel nach unten) */
  function lamp(glowUrl) {
    return S('M0 -40V-6', '#3e2e22', 0.8) + C0(0, 4, 34, glowUrl) + P('M-11 4Q0 -10 11 4Z', '#9a7048') + E(0, 5, 5, 3, '#fbe6a8');
  }
  /* Sprossenfenster (innen, Fläche x,y,w,h) */
  function windowFrame(x, y, w, h, outside, col) {
    col = col || '#e8dcc4';
    var cp = id('j2c'), g, fr = '';
    DEFS += '<clipPath id="' + cp + '"><rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"/></clipPath>';
    g = '<g clip-path="url(#' + cp + ')">' + outside + '</g>';
    fr += 'M' + x + ' ' + y + 'h' + w + 'v' + h + 'h' + (-w) + 'Z';
    var bars = 'M' + n1(x + w / 2) + ' ' + y + 'v' + h + 'M' + x + ' ' + n1(y + h / 2) + 'h' + w;
    g += S(fr, col, 7) + S(bars, col, 4.4) + ink(fr + bars, 0.7, 0.3, '#5a4030');
    return g + R(x - 10, y + h + 2, w + 20, 6, mix2(col)) + ink('M' + (x - 10) + ' ' + (y + h + 8) + 'h' + (w + 20), 0.8, 0.35, '#5a4030');
  }
  function mix2(c) { return K.mix(c, '#8a6446', 0.3); }
  /* Eisfarn (Tusche, hell) */
  function frost(x, y, a, len, lv, r) {
    var x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len, d = 'M' + n1(x) + ' ' + n1(y) + 'L' + n1(x2) + ' ' + n1(y2);
    if (lv > 0) {
      for (var t = 0.25; t < 1; t += 0.22) {
        var px = x + (x2 - x) * t, py = y + (y2 - y) * t, l2 = len * (0.42 - t * 0.2);
        d += frost(px, py, a - 0.8 - r() * 0.2, l2, lv - 1, r) + frost(px, py, a + 0.8 + r() * 0.2, l2, lv - 1, r);
      }
    }
    return d;
  }

  /* ======================================================================
     Szenen (240×160) – eigener Himmel und Boden je Stimmung (.full)
     ====================================================================== */
  var BASE = {
    herbst: { sky: [[0, '#dccab0'], [0.7, '#f4e6cc']], far: '#c4b8a8', mid: '#cdb47c', near: '#b8a76a', sun: '#e8b867' },
    nebel: { sky: [[0, '#d8d5cc'], [0.8, '#eee8dc']], far: '#d2cdc0', mid: '#c4bb98', near: '#aca67a' },
    abend: { sky: [[0, '#6f6f92'], [0.55, '#b9939a'], [0.9, '#e6c292']], far: '#8a7f92', mid: '#7f7258', near: '#665f46', dark: 1 },
    morgen: { sky: [[0, '#a8bcd8'], [0.6, '#ece0d8'], [0.95, '#f4d8b4']], far: '#c4cedb', mid: '#e8ecef', near: '#f1f2f0', snow: 1, sun: '#f0d29a' },
    daemmer: { sky: [[0, '#77839f'], [0.6, '#b4a7b8'], [0.95, '#e0c2a6']], far: '#97a1bb', mid: '#c6cbd9', near: '#d6d9e4', snow: 1 },
    nacht: { sky: [[0, '#3c4868'], [0.7, '#69728f'], [1, '#8a8aa2']], far: '#58627f', mid: '#a7afc4', near: '#bcc2d4', snow: 1, dark: 1 }
  };
  function base(k, seed, h) {
    var B = BASE[k], g = R(0, 0, 240, 160, lin(B.sky));
    h = h || 96;
    if (B.sun) g += C0(196, h - 30, 30, glow(B.sun, 0.6)) + C0(196, h - 30, 9, B.sun, 0.75);
    g += P(hill(h, 8, seed, 240, 160, 5), B.far, 0.85);
    g += P(hill(h + 12, 6, seed + 7, 240, 160, 6), B.mid) + ink(hillLine(h + 12, 6, seed + 7, 240, 6), 0.7, 0.2);
    g += P(hill(h + 32, 5, seed + 3, 240, 160, 6), B.near, 0.92);
    if (B.snow) g += P(blob(60, h + 44, 70, 6, seed, 0.3, 9), '#c9d2df', 0.45) + P(blob(190, h + 52, 60, 5, seed + 1, 0.3, 9), '#c9d2df', 0.4);
    return g;
  }
  /* Innenraum: Wand, Dielen, warmes Licht */
  function room(wall, floor, glowX) {
    var g = R(0, 0, 240, 160, lin([[0, K.mix(wall, '#5a4632', 0.25)], [0.7, wall]]));
    g += R(0, 122, 240, 38, floor) + ink('M0 122h240M0 132h240M0 144h240M30 122l-8 38M100 122l-3 38M170 122l3 38M226 122l8 38', 0.8, 0.3, '#4a3220');
    g += ink('M0 30h240', 1, 0.25, '#5a4030');
    if (glowX !== undefined) g += C0(glowX, 80, 120, glow('#f0c878', 0.35));
    return g;
  }
  var SCN = {};
  function scene(pid, fn) {
    var f = function () { return ''; };
    f.full = function () {
      DEFS = '';
      var seed = K.hash(pid), out = fn(seed), soft = out[0], crisp = out[1] || '', fid = id('j2f');
      return svg('0 0 240 160', '<defs>' + DEFS + wcFilter(fid, 1.3, 0.05, seed % 50) + '</defs><g filter="url(#' + fid + ')">' + soft + '</g>' + crisp +
        light(240, 160, out[2] || '#fff4dc') + vignette(240, 160, 0.2));
    };
    SCN[pid] = f;
    L.art.addScene(pid, f);
  }

  /* ---------- Herbst: Obstgarten ---------- */
  scene('he_apfel', function (s) {
    var g = base('herbst', s, 92);
    g += T(214, 104, 0.42, appleTree(s + 5)) + T(16, 106, 0.38, appleTree(s + 6));
    g += P(hill(142, 3, s + 9, 240, 160, 6), '#a89a5e', 0.8);
    g += T(70, 140, 1.25, appleTree(s + 1)) + T(176, 132, 0.95, appleTree(s + 2));
    g += T(86, 140, 1, ladder(72), 4);
    g += T(128, 152, 1, appleBasket()) + T(152, 150, 0.8, appleBasket());
    g += P(dots([[40, 150, 2.4], [104, 152, 2.2], [196, 150, 2.4], [208, 156, 2.2], [114, 146, 2]]), '#c4553c') + P(dots([[52, 154, 2.2], [222, 148, 2]]), '#dcaa48');
    g += leaves(0, 136, 240, 22, 26, s, 1.1);
    return [g, grass(20, 158, 0.9) + grass(234, 156, 0.8) + vees([[110, 30, 0.8], [124, 24, 0.7]])];
  });
  scene('he_presse', function (s) {
    var g = base('herbst', s, 98);
    g += T(196, 120, 0.9, appleTree(s + 3));
    // Scheunenwand links
    g += R(0, 34, 54, 112, '#a2603f') + ink('M10 34v112M22 34v112M34 34v112M46 34v112', 0.8, 0.3, '#5a3020') + P('M-4 30L58 30L54 38H-4Z', '#6a5446');
    g += R(14, 60, 22, 30, '#4a3426') + ink('M25 60v30M14 75h22', 1, 0.5, '#2e2016');
    g += T(112, 146, 1.08, press());
    g += T(162, 152, 1, bucket()) + T(178, 154, 0.8, bucket()) + T(66, 150, 0.9, appleBasket());
    g += P(dots([[198, 152, 3], [204, 148, 2.8], [210, 153, 3], [192, 155, 2.6]]), '#c4553c') + P(dots([[204, 154, 2.6]]), '#dcaa48');
    g += leaves(40, 140, 200, 18, 12, s, 1);
    var b = P(dots([[150, 120, 1.6], [166, 112, 1.5], [174, 128, 1.5]]), '#d8a83c');
    return [g, b + ink('M146 124q2 -3 5 -1M162 116q2 -3 5 -1M170 132q2 -3 5 -1', 0.6, 0.5) + grass(228, 156, 0.8)];
  });
  scene('he_hasel', function (s) {
    var g = base('herbst', s, 88);
    g += T(40, 100, 0.55, autumnTree(0, 0, 1, s)) + T(210, 96, 0.5, autumnTree(0, 0, 1, s + 3));
    g += T(30, 128, 1.15, hazel(s + 1)) + T(110, 124, 1.25, hazel(s + 2)) + T(196, 130, 1.1, hazel(s + 3));
    g += P(hill(136, 3, s + 4, 240, 160, 6), '#b09a62');
    g += T(150, 148, 0.85, SQUIRREL);
    g += P(dots([[60, 146, 2.4], [70, 150, 2.2], [176, 152, 2.2], [92, 152, 2]]), '#a2703e');
    g += leaves(0, 136, 240, 24, 34, s, 1.1);
    return [g, grass(14, 158, 0.9) + grass(226, 158, 0.9)];
  });
  scene('he_tau', function (s) {
    var g = base('nebel', s, 92);
    g += '<g opacity=".45">' + T(40, 104, 0.6, appleTree(s, false)) + T(190, 100, 0.55, appleTree(s + 1, false)) + '</g>';
    g += P(blob(120, 100, 150, 14, s, 0.3, 10), '#efebe2', 0.75);
    // Zaun schräg ins Bild
    var posts = [[14, 150, 56], [84, 140, 50], [150, 132, 44], [208, 126, 38]], pd = '';
    posts.forEach(function (p) { g += P('M' + (p[0] - 3) + ' ' + p[1] + 'l1 ' + (-p[2]) + 'l3 -3l3 3l1 ' + p[2] + 'Z', '#8f8576'); });
    pd = 'M14 112L84 106L150 101L208 97M14 132L84 124L150 117L208 112';
    g += S(pd, '#9a8f7e', 3.2) + ink(pd, 0.6, 0.35, '#3e3a32');
    g += P(blob(120, 150, 160, 10, s + 2, 0.3, 10), '#ece7dc', 0.6);
    var webs = web(50, 116, 22, s) + web(118, 108, 18, s + 1) + web(180, 104, 14, s + 2);
    var dew = [];
    for (var x = 18; x < 210; x += 7) dew.push([x, n1(112.4 - (x - 14) * 0.078), 0.9]);
    return [g, webs + P(dots(dew), '#fdfcf8', 0.85) + ink('M118 108l0 4', 0.6, 0.6) + C0(118, 113, 1.6, '#4a4038') + grass(30, 158, 1, '#8a9a70') + grass(200, 158, 0.9, '#8a9a70')];
  });
  scene('he_drachen', function (s) {
    var g = base('herbst', s, 118);
    g += P(blob(70, 40, 40, 8, s, 0.3, 9), '#e8dccb', 0.7) + P(blob(150, 64, 30, 6, s + 1, 0.3, 9), '#e8dccb', 0.6);
    g += P('M-10 160L-10 120C40 104 110 96 170 106C210 112 236 122 250 130L250 160Z', '#b7a568') + ink('M-10 120C40 104 110 96 170 106C210 112 236 122 250 130', 0.8, 0.3);
    // vom Wind gebogener Baum
    g += T(196, 116, 0.8, '<g transform="skewX(-14)">' + autumnTree(0, 0, 1, s + 2) + '</g>');
    g += T(150, 38, 0.95, kite(s), 14) + T(64, 64, 0.55, kite(s + 4), -10);
    g += leaves(20, 20, 200, 80, 8, s + 3, 1.2);
    var str = S('M150 66Q120 110 96 150', '#5a4a3e', 0.6, 0.6) + S('M66 78Q70 110 60 150', '#5a4a3e', 0.5, 0.5);
    var wind = ink('M20 90q20 -8 40 0M150 92q16 -6 30 0M100 20q14 -5 26 0', 0.7, 0.3, '#6b6b58');
    return [g, str + wind + grass(30, 156, 1.2) + grass(120, 154, 1) + grass(220, 156, 1)];
  });

  /* ---------- Herbst: Erntefelder ---------- */
  scene('he_acker', function (s) {
    var g = base('herbst', s, 84);
    g += P('M-10 160L-10 104C60 96 180 96 250 102L250 160Z', '#9a7a58');
    var fu = '';
    for (var i = -6; i <= 12; i++) fu += 'M' + (120 + i * 6) + ' 100L' + (120 + i * 34) + ' 164';
    g += ink(fu, 1.4, 0.35, '#5a3e28') + ink(fu.replace(/M(\d+)/g, function (m, a) { return 'M' + (+a + 3); }), 1, 0.2, '#c8a882');
    g += T(52, 130, 1, appleBasket(false)) + P(dots([[46, 112, 3], [52, 110, 3.2], [58, 112, 2.8], [52, 114.6, 3]]), '#d6b07a');
    g += P(dots([[80, 140, 2.6], [96, 150, 3], [140, 138, 2.6], [130, 152, 3], [72, 156, 2.6]]), '#d6b07a');
    g += T(198, 132, 1, fire(true));
    g += C0(198, 126, 18, glow('#f0a048', 0.45));
    g += T(110, 118, 0.7, CROW) + T(150, 124, 0.8, CROW_PICK) + T(86, 112, 0.55, CROW_PICK);
    // Grabegabel
    g += S('M30 152L42 110', '#7a5238', 2) + ink('M26 156l2 -6M29 157l2 -6M32 158l2 -6', 1, 0.7, '#5a5a58');
    return [g, vees([[150, 40, 0.9], [168, 34, 0.8], [182, 44, 0.7]], '#3b3a36', 1.3)];
  });
  scene('he_scheune', function (s) {
    var g = base('herbst', s, 104);
    g += T(118, 140, 1.02, barn(glow('#f0c060', 0.6)));
    g += T(30, 150, 1, STOOK) + T(52, 154, 0.9, STOOK) + T(202, 152, 1, STOOK) + T(222, 146, 0.8, STOOK);
    g += T(76, 152, 0.9, PUMPKIN) + T(88, 155, 0.7, PUMPKIN) + T(160, 154, 0.8, PUMPKIN);
    g += P('M0 156Q120 146 240 156V160H0Z', '#c8b06a', 0.6);
    return [g, vees([[24, 40], [40, 32, 0.8]])];
  });
  scene('he_kranich', function (s) {
    var g = base('herbst', s, 98);
    g += P('M-10 160L-10 118C60 110 180 110 250 116L250 160Z', '#a9a06a');
    g += P(blob(70, 138, 46, 7, s, 0.3, 9), '#c3cfd6', 0.85) + P(blob(176, 148, 40, 6, s + 1, 0.3, 9), '#c3cfd6', 0.8) + P(blob(150, 126, 26, 4, s + 2, 0.3, 8), '#c3cfd6', 0.7);
    g += T(60, 140, 1, crane()) + T(98, 132, 0.85, crane(true)) + T(168, 146, 1.08, crane()) + M(208, 128, 0.7, crane());
    var refl = ink('M56 142q4 1 8 0M164 148q4 1 8 0', 0.8, 0.5, '#6e7276');
    var keil = vees([[118, 24, 0.7], [128, 29, 0.65], [138, 34, 0.6], [108, 29, 0.65], [98, 34, 0.6], [88, 39, 0.55], [148, 39, 0.55]], '#4a4a52', 1);
    return [g, refl + keil + grass(14, 156, 0.9) + grass(230, 156, 0.9) + grass(122, 158, 0.8)];
  });
  scene('he_pilz', function (s) {
    var g = R(0, 0, 240, 160, lin([[0, '#c8c6b4'], [0.8, '#e4ddca']]));
    var tr = [[18, 0.9], [60, 1.2], [108, 0.7], [150, 1.1], [200, 0.8], [232, 1.3]];
    tr.forEach(function (t, i) {
      var w = 3 * t[1], x = t[0];
      g += P('M' + n1(x - w) + ' -2C' + n1(x - w * 1.2) + ' 50 ' + n1(x - w * 0.8) + ' 100 ' + n1(x - w * 1.8) + ' 130H' + n1(x + w * 1.8) + 'C' + n1(x + w * 0.8) + ' 100 ' + n1(x + w * 1.2) + ' 50 ' + n1(x + w) + ' -2Z', i % 2 ? '#6e6252' : '#857865', n1(0.45 + t[1] * 0.35));
      g += ink('M' + n1(x - w * 0.3) + ' 20v14M' + n1(x + w * 0.2) + ' 60v18M' + n1(x - w * 0.2) + ' 96v12', 0.8, 0.3, '#3e3428');
    });
    g += P(blob(120, 66, 160, 18, s, 0.3, 10), '#ece6d8', 0.6);
    g += T(200, 108, 0.7, fir(0, 0, 1, '#4f6a4c', 0.8)) + T(30, 112, 0.6, fir(0, 0, 1, '#4f6a4c', 0.7));
    g += P('M-10 160L-10 116C60 108 180 110 250 114L250 160Z', '#8f8a5a');
    g += moss(52, 132, 40, s) + moss(176, 140, 46, s + 1) + moss(120, 152, 30, s + 2);
    g += P('M80 128C84 118 98 116 108 124L104 130Z', '#6e5a40');
    g += T(60, 138, 1.15, BOLETE) + T(76, 142, 0.7, BOLETE) + T(150, 146, 1.25, FLYAGARIC) + T(196, 132, 0.9, shrooms(s)) + T(118, 150, 0.8, shrooms(s + 1));
    g += P(blob(120, 100, 150, 8, s + 3, 0.3, 10), '#ece6d8', 0.5);
    g += leaves(0, 124, 240, 34, 22, s, 1);
    var fern = ink('M14 156q4 -14 18 -22M20 152l-4 -6M24 147l-4 -6M28 142l-3 -6M20 152l5 -3M24 147l5 -3', 1, 0.55, '#5f7a4a');
    return [g, fern + ink('M168 138q2 -2 4 0', 0.8, 0.5)];
  });
  scene('he_laterne', function (s) {
    var g = base('abend', s, 104), gl = glow('#f2b860', 0.65);
    g += moon(194, 34, 11, glow('#f2e6c4', 0.4)) + starDots(10, 6, 220, 50, 14, s);
    g += T(36, 112, 0.6, bareTree(s)) + T(214, 108, 0.5, bareTree(s + 1));
    g += P('M96 160C104 140 118 124 140 112L150 112C140 126 140 142 150 160Z', '#a89a80', 0.75);
    g += T(76, 150, 1.1, lantern(gl)) + T(170, 154, 1.2, lantern(gl, '#d86a48')) + T(118, 128, 0.7, lantern(gl, '#e0b24a')) + T(156, 116, 0.5, lantern(gl));
    g += C0(150, 156, 40, glow('#f2b860', 0.2));
    return [g, grass(24, 158, 1, '#4f5a3e') + grass(220, 158, 1, '#4f5a3e'), '#c8c0d8'];
  });

  /* ---------- Winter: Winterwald ---------- */
  scene('wi_lichtung', function (s) {
    var g = base('morgen', s, 96);
    g += C0(190, 74, 60, glow('#f2d6a0', 0.45));
    [[14, 110, 0.8], [40, 104, 1.05], [68, 108, 0.7], [178, 104, 0.85], [212, 110, 1.1], [236, 104, 0.75]].forEach(function (f) { g += snowFir(f[0], f[1], f[2]); });
    g += P('M-10 160L-10 122C60 114 180 114 250 120L250 160Z', '#f4f4f0');
    g += P(blob(120, 140, 90, 10, s, 0.3, 10), '#d6dde8', 0.45);
    g += P('M150 30L120 130L170 130Z', '#f6e6c4', 0.18) + P('M200 30L176 130L216 130Z', '#f6e6c4', 0.14);
    var tr = [], i;
    for (i = 0; i < 9; i++) tr.push([n1(30 + i * 15 + (i % 2) * 3), n1(156 - i * 3.6 + (i % 2) * 2), 1.4]);
    var hare = [];
    for (i = 0; i < 4; i++) { var hx = 210 - i * 22, hy = 150 - i * 6; hare.push([hx, hy, 1.8], [hx + 4, hy + 2, 1.8], [hx - 6, hy - 2, 1.1], [hx - 6, hy + 3, 1.1]); }
    var bd = '';
    [[100, 134], [106, 132], [112, 135], [118, 133]].forEach(function (b) { bd += 'M' + b[0] + ' ' + b[1] + 'l2 -2M' + b[0] + ' ' + b[1] + 'l2 0M' + b[0] + ' ' + b[1] + 'l2 2'; });
    return [g, P(dots(tr), '#9aa8bc', 0.8) + P(dots(hare), '#9aa8bc', 0.8) + ink(bd, 0.8, 0.6, '#7f8ca2') + T(126, 128, 0.7, bird('rot'))];
  });
  scene('wi_futterhaus', function (s) {
    var g = base('morgen', s, 100);
    g += snowFir(26, 112, 0.9) + snowFir(214, 110, 1.1);
    g += P('M-10 160L-10 128C60 120 180 120 250 126L250 160Z', '#f4f4f0');
    g += T(112, 148, 1.32, FEEDER);
    // verschneiter Ast oben
    g += S('M160 30Q190 40 250 34M190 37q10 -10 22 -10M214 35q6 8 16 10', '#6e5a4a', 2.4) + S('M162 28Q190 37 248 31', '#f6f5f0', 2.2);
    g += T(212, 33, 1.1, bird('gimpel')) + T(100, 66, 1, bird('meise')) + M(126, 66, 1, bird('blau')) + T(150, 150, 1.2, bird('rot'));
    g += P(dots([[140, 152, 0.8], [146, 153, 0.8], [160, 152, 0.9]]), '#a8743e');
    return [g, ink('M60 154l4 -2M60 154l4 0M60 154l4 2M66 150l4 -2M66 150l4 0M66 150l4 2', 0.8, 0.6, '#7f8ca2')];
  });
  scene('wi_huette', function (s) {
    var g = base('morgen', s, 94);
    g += snowFir(16, 108, 1) + snowFir(48, 100, 1.2) + snowFir(226, 104, 1.1);
    g += P('M-10 160L-10 124C60 116 180 116 250 122L250 160Z', '#f4f4f0');
    var gl = glow('#f0c060', 0.5);
    g += T(84, 128, 1.05, cabin(gl)) + smoke(112, 52, 1, s);
    g += T(214, 128, 0.85, woodpile(true)) + R(176, 120, 8, 6, '#9a7650') + S('M178 120l6 -14', '#7a5238', 1.6) + P('M180 106l8 -2l-1 5Z', '#8a8a86');
    g += M(136, 156, 0.85, HORSE_SLED);
    return [g, ink('M10 150q30 -4 60 2', 0.8, 0.25, '#7f8ca2')];
  });
  scene('wi_weiher', function (s) {
    var g = base('morgen', s, 94);
    g += T(30, 104, 0.85, birch(s)) + T(52, 108, 0.7, birch(s + 1)) + snowFir(206, 106, 0.95) + snowFir(232, 112, 0.7);
    g += P('M-10 160L-10 114C60 108 180 108 250 114L250 160Z', '#f4f4f0');
    g += E(128, 134, 96, 18, '#bfcfda') + E(120, 130, 70, 9, '#d8e3ea', 0.8) + ink('M70 136l30 -2M130 140l40 -3M90 128l20 -1', 0.8, 0.5, '#f6f8f8');
    g += E(128, 134, 96, 18, 'none') + P('M32 134Q128 112 224 134Q128 120 32 134Z', '#f6f5f0', 0.9);
    g += T(156, 132, 1, JETTY);
    g += T(42, 140, 1, reeds(s, 9, 36)) + T(214, 142, 0.9, reeds(s + 1, 7, 32)) + T(96, 148, 0.7, reeds(s + 2, 5, 26));
    return [g, ink('M110 140c2 -1 4 -1 6 0', 0.8, 0.35, '#6e7a8a')];
  });
  scene('wi_fuchsbau', function (s) {
    var g = base('daemmer', s, 84);
    g += starDots(10, 6, 140, 30, 6, s) + C0(54, 22, 1.6, '#f6ecc8');
    g += P('M-10 160L-10 92C60 84 140 96 250 128L250 160Z', '#d3d7e3');
    [[20, 92, 1.1], [52, 92, 1.3], [86, 98, 1], [118, 104, 0.9], [150, 112, 0.8]].forEach(function (f) { g += snowFir(f[0], f[1], f[2]); });
    g += P('M-10 160L-10 118C60 112 150 116 250 140L250 160Z', '#e1e3eb');
    g += snowFir(92, 118, 1.5) + P('M76 122C78 114 90 112 96 120Z', '#3e3a44') + ink('M70 122q4 -10 14 -12M88 110q8 0 14 10M80 116q-6 -2 -10 2', 1.2, 0.6, '#5a4632') + drift(88, 123, 24, 3, s + 4, '#e1e3eb', 1);
    g += P(blob(150, 148, 70, 6, s, 0.3, 9), '#b7bfd2', 0.5);
    g += T(150, 142, 1.15, FOX) + P(blob(150, 143, 30, 2.6, s + 1, 0.3, 8), '#e1e3eb');
    var tr = [];
    for (var i = 0; i < 8; i++) tr.push([n1(220 - i * 9), n1(152 - i * 1.6 + (i % 2) * 1.4), 1.2]);
    return [g, P(dots(tr), '#8a93ac', 0.8), '#d8d0e0'];
  });

  /* ---------- Winter: die stille Zeit ---------- */
  scene('wi_stube', function (s) {
    var g = room('#e2cfae', '#a07a54', 80);
    g += windowFrame(160, 36, 56, 56, R(160, 36, 56, 56, '#9aa6c0') + P(hill(76, 4, s, 240, 92, 4), '#e8eaf0') + starDots(160, 38, 56, 20, 4, s) + snowFir(196, 80, 0.4) + P(dots([[170, 50, 1], [184, 60, 1.1], [204, 48, 0.9], [176, 70, 1]]), '#f6f5f0'));
    g += T(70, 128, 1.05, stove(glow('#f0a048', 0.6)));
    g += T(36, 105, 0.95, CAT);
    g += R(150, 102, 72, 5, '#8a6446') + S('M156 107v21M216 107v21', '#6e4a32', 3);
    g += R(176, 93, 22, 4, '#d8cbb0') + T(170, 101, 0.6, PUMPKIN.replace('#d4833c', '#c4553c')) + T(204, 102, 0.9, candle(glow('#f0c060', 0.6), 10));
    g += P('M120 132q30 -6 60 0l-4 10q-26 4 -52 0Z', '#a8553f', 0.85) + ink('M126 136q24 -3 48 0', 0.8, 0.4, '#e0b24a');
    return [g, ''];
  });
  scene('wi_spinnstube', function (s) {
    var g = room('#d8c6a6', '#96714e', 120);
    g += R(0, 30, 240, 4, '#7a5a42');
    g += T(120, 42, 1, lamp(glow('#f6d080', 0.6)));
    g += windowFrame(176, 46, 40, 40, R(176, 46, 40, 40, '#55608a') + starDots(176, 46, 40, 40, 5, s) + P(hill(78, 3, s, 240, 86, 4), '#c8cce0'));
    g += T(84, 140, 1.15, WHEEL);
    g += T(132, 150, 1.05, woolBasket(['#c4553c', '#4f6a9e', '#e0b24a'])) + T(30, 146, 0.9, woolBasket(['#ece4d2', '#7f9a64', '#a8553f']));
    g += T(192, 140, 1.05, CARVE);
    g += P('M100 128h44v3h-44Z', '#8a6446', 0.6);
    return [g, ''];
  });
  scene('wi_sternweg', function (s) {
    var g = base('nacht', s, 100), gl = glow('#f2c060', 0.55);
    g += starDots(6, 4, 228, 60, 26, s) + moon(30, 26, 8, glow('#f2e6c4', 0.35));
    g += T(36, 120, 0.9, cottage(gl, '#6a5446')) + T(204, 118, 0.85, cottage(gl, '#7a5a4a')) + T(118, 104, 0.5, cottage(gl));
    g += P('M80 160C96 140 110 120 118 106L126 106C130 124 140 142 170 160Z', '#d6d9e4');
    g += T(144, 146, 1, starStaff(glow('#f2c060', 0.7)));
    return [g, P(dots([[96, 150, 1.2], [100, 140, 1], [134, 130, 1.1], [150, 156, 1]]), '#7f87a0', 0.6), '#9aa0c0'];
  });
  scene('wi_eisblumen', function (s) {
    var g = room('#e0ccaa', '#a07a54');
    var out = R(40, 14, 160, 104, lin([[0, '#b8c4d4'], [1, '#e6e8ea']])) + P(hill(92, 6, s, 240, 118, 5), '#f2f2ee') + snowFir(70, 94, 0.7) + snowFir(176, 90, 0.9) + T(120, 92, 0.5, bareTree(s, true));
    out += R(40, 104, 160, 14, '#f6f5f0');
    g += windowFrame(40, 14, 160, 104, out, '#efe4cc');
    g += T(136, 104, 1.5, bird('rot'));
    g += T(66, 126, 1, candle(glow('#f0c060', 0.55), 12)) + T(178, 122, 1, WOODBIRD);
    var r = rng(s), fr = '';
    [[44, 116, -1.1], [44, 18, 0.7], [196, 116, -2], [196, 18, 2.4], [124, 62, -0.6], [116, 66, 3.6], [124, 116, -1.6], [116, 18, 1.2]].forEach(function (f) { fr += frost(f[0], f[1], f[2], 26 + r() * 10, 2, r); });
    return [g, S(fr, '#fbfbf8', 0.6, 0.85)];
  });
  scene('wi_lichtgarten', function (s) {
    var g = base('morgen', s, 98);
    g += C0(196, 70, 50, glow('#f2d29a', 0.5));
    g += T(54, 124, 1.05, cottage(glow('#f2c060', 0.55), '#7a5a4a'));
    g += P('M-10 160L-10 126C60 120 180 120 250 128L250 160Z', '#a8a070');
    g += drift(40, 140, 50, 8, s) + drift(190, 150, 46, 6, s + 1) + drift(120, 156, 30, 4, s + 2, '#f6f5f0', 0.8);
    g += T(150, 130, 0.7, bareTree(s + 3)) + P(dots([[136, 90, 1.4], [160, 86, 1.4], [150, 76, 1.2], [128, 104, 1.2]]), '#9fb06a');
    g += T(100, 150, 0.85, snowdrops(s, 7)) + T(160, 152, 0.75, snowdrops(s + 1, 6)) + T(214, 154, 0.7, snowdrops(s + 2, 5)) + T(130, 140, 0.55, snowdrops(s + 4, 5)) + T(24, 156, 0.7, snowdrops(s + 3, 4));
    return [g, ink('M84 152q6 -2 12 0', 0.7, 0.3) + vees([[180, 40, 0.7]])];
  });

  /* ======================================================================
     Kartenblätter (1000×1500)
     Medaillons: Mitte auf dem Punkt, Breite ≈ 270, Höhe mit Namen ≈ 290.
     Oben links liegt der Knopf „Jahreszeitentisch“, rechts unten im Advent die Lichtspirale.
     ====================================================================== */
  function sheet(sid, pts, way, draw) {
    var line = [];
    Object.keys(pts).forEach(function (p, i) { line.push(pts[p]); if (way[i]) line.push(way[i]); });
    var pathD = smoothOpen(line), cache = '', trail = [];
    line.forEach(function (a, i) {
      var b = line[i + 1];
      if (!b) return;
      for (var t = 0; t < 1; t += 0.1) trail.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    });
    // frei: nicht auf einem Medaillon (dp) und nicht auf dem Weg (dt)
    function ok(x, y, dp, dt) { return free(x, y, pts, dp || 165) && free(x, y, trail, dt || 70); }
    L.art.sheets[sid] = {
      points: pts, pathD: pathD,
      background: function () {
        if (!cache) {
          DEFS = '';
          var body = draw(pathD, pts, ok);
          cache = svg('0 0 1000 1500', '<defs>' + DEFS + '</defs>' + body + light(1000, 1500) + vignette(1000, 1500, 0.2));
        }
        return cache;
      }
    };
  }
  function track(pd, a, b, dotCol) {
    return S(pd, a, 42, 0.55) + S(pd, b, 22, 0.9) + S(pd, dotCol || '#a77b52', 4, 0.4, ' stroke-dasharray="1 22"');
  }
  function clearings(pts, a, b) {
    var g = '', k = 0;
    Object.keys(pts).forEach(function (pid) {
      var p = pts[pid];
      k++;
      g += P(blob(p[0], p[1], 140, 104, 700 + k, 0.12, 12), a, 0.6) + P(blob(p[0], p[1], 124, 92, 800 + k, 0.1, 12), b, 0.85);
    });
    return g;
  }
  function layers(list) {
    return list.map(function (h) { return P(hill(h[0], h[1], h[2], 1000, 1500, h[3]), h[4], h[5]) + (h[6] ? ink(hillLine(h[0], h[1], h[2], 1000, h[3]), 2, h[6]) : ''); }).join('');
  }
  function many(list, fn) { return list.map(fn).join(''); }
  function tufts(list, col) { return many(list, function (p) { return grass(p[0], p[1], 2.4, col); }); }
  function farmhouse() {
    return R(-30, -34, 60, 34, '#e8dcc2') + ink('M-30 -17h60M-15 -34V0M15 -34V0M-30 -34L-15 -17M15 -17L30 -34', 0.9, 0.4, '#6e5038') +
      P('M-38 -32L0 -62L38 -32Z', '#a8553f') + ink('M-38 -32L0 -62L38 -32', 1, 0.35) + R(-23, -28, 10, 9, '#5a6a7a') + R(13, -28, 10, 9, '#5a6a7a') + R(-5, -16, 10, 16, '#6e4a32');
  }
  function chapel(gl) {
    return R(-18, -38, 36, 38, '#e6d8be') + P('M-24 -36L0 -56L24 -36Z', '#6a5446') + P('M-26 -35L0 -58L26 -35Q14 -38 0 -36Q-14 -38 -26 -35Z', '#f6f5f0') +
      R(-7, -74, 14, 26, '#e6d8be') + P('M-10 -72L0 -96L10 -72Z', '#6a5446') + S('M0 -96v-8M-3 -101h6', '#5a4632', 1.2) +
      C0(0, -20, 18, gl) + P('M-5 -10v-12a5 5 0 0 1 10 0v12Z', '#f0c468') + R(-3, -66, 6, 8, '#f0c468');
  }

  /* Schnee in Schichten: oben warm beschienen, unten blau verschattet */
  function snowLayers(list) {
    return list.map(function (h) {
      var g = id('j2s');
      DEFS += '<linearGradient id="' + g + '" gradientUnits="userSpaceOnUse" x1="0" y1="' + (h[0] - h[1] - 10) + '" x2="0" y2="' + (h[0] + 260) + '"><stop offset="0" stop-color="' + h[4] + '"/><stop offset="1" stop-color="' + h[5] + '"/></linearGradient>';
      return P(hill(h[0], h[1], h[2], 1000, 1500, h[3]), 'url(#' + g + ')', h[6]) + ink(hillLine(h[0], h[1], h[2], 1000, h[3]), 2, 0.12, '#5a6a88');
    }).join('');
  }
  /* Tanne mit blauem Schatten */
  function sFir(x, y, s) { return E(n1(x + 12 * s), n1(y + 2), n1(30 * s), n1(5 * s), '#aebbd2', 0.5) + snowFir(x, y, s); }
  function placeAll(list, ok, fn, lift) {
    return list.filter(function (t) { return ok(t[0], t[1]) && ok(t[0], t[1] - (lift || 50) * t[2]); })
      .sort(function (a, b) { return a[1] - b[1]; }).map(fn).join('');
  }

  /* ---------- Der Obstgarten (Herbst, goldener Nachmittag) ---------- */
  sheet('obst', { he_apfel: [500, 1320], he_presse: [290, 1062], he_hasel: [690, 806], he_tau: [322, 548], he_drachen: [660, 286] },
    [[400, 1190], [470, 940], [520, 680], [470, 400]],
    function (pd, pts, ok) {
      var g = R(0, 0, 1000, 1500, lin([[0, '#d6bea2'], [0.1, '#ecd4b0'], [0.2, '#f4e2c2'], [0.27, '#f4ead6']]));
      g += C0(870, 130, 330, glow('#f0c070', 0.45)) + C0(870, 130, 40, '#eebd6a', 0.75);
      g += P(blob(450, 80, 100, 16, 31, 0.3, 9), '#efd9bc', 0.7) + P(blob(760, 196, 70, 12, 32, 0.3, 9), '#efd9bc', 0.6);
      g += vees([[330, 150, 2], [370, 130, 1.6], [560, 90, 1.8]], '#5a5048', 2.4);
      g += layers([[250, 30, 41, 6, '#c4b8b0', 1, 0.15]]);
      var r = rng(5);
      for (var x = 20; x < 1000; x += 58) g += (x % 4 ? autumnTree(x + r() * 20, 318 + r() * 20, 1.1 + r() * 0.5, 50 + x) : fir(x + r() * 20, 322 + r() * 10, 1.6, '#7a8a62', 0.7));
      g += P(blob(500, 300, 600, 30, 36, 0.3, 10), '#f2e2c6', 0.45);
      g += layers([[330, 22, 42, 7, '#d6c392', 1, 0.15]]);
      // Drachenhügel
      g += P('M320 560C430 360 760 250 1010 300V700H320Z', '#cbb77c') + ink('M320 560C430 360 760 250 1010 300', 2, 0.18);
      g += layers([[480, 30, 43, 6, '#c8b276', 0.9], [760, 34, 44, 6, '#b9ac6c', 0.92, 0.12], [1010, 32, 45, 7, '#b2a86a', 0.88], [1250, 28, 46, 6, '#a9a466', 0.85, 0.1]]);
      // Wiesenflecken in Grün und Gold
      g += many([[150, 980, 160, '#a6ae6a'], [820, 930, 180, '#a6ae6a'], [780, 1360, 200, '#d8c27c'], [240, 820, 150, '#d8c27c'], [860, 480, 160, '#a6ae6a']], function (b, i) {
        return P(blob(b[0], b[1], b[2], b[2] * 0.25, 37 + i, 0.3, 9), b[3], 0.35);
      });
      // Nebel am Silberzaun
      g += P(blob(150, 720, 200, 40, 33, 0.3, 10), '#f2ebdd', 0.6) + P(blob(480, 640, 160, 24, 34, 0.3, 10), '#f2ebdd', 0.4);
      g += track(pd, '#d8c296', '#eee0c0') + clearings(pts, '#ece2c6', '#f6f0e0');
      // Drachen
      g += S('M445 175Q520 260 560 330', '#5a4a3e', 1.2, 0.5) + T(430, 120, 2.6, kite(5), 12);
      g += S('M905 360Q880 420 830 470', '#5a4a3e', 1, 0.45) + T(910, 320, 1.6, kite(9), -8);
      // Haselhecke
      g += many([[600, 650, 2], [720, 640, 2.3], [850, 650, 2.1], [975, 640, 2.2]], function (h, i) { return T(h[0], h[1], h[2], hazel(60 + i)); });
      g += T(905, 662, 1.8, SQUIRREL);
      // Silberzaun mit Netzen
      var fp = '';
      for (var i = 0; i < 5; i++) { var fx = 20 + i * 50, fy = 770 - i * 14; fp += 'M' + (fx - 5) + ' ' + fy + 'l2 -70l3 -4l3 4l2 70Z'; }
      g += P(fp, '#8f8576') + S('M20 722L220 666M20 748L220 692', '#9a8f7e', 5);
      var webs = web(70, 730, 26, 3) + web(170, 702, 22, 4);
      // alte Apfelbäume
      var trees = [[60, 640, 1.3], [90, 905, 1.7], [80, 1230, 1.5], [330, 1430, 1.4], [560, 1010, 1.2], [660, 1130, 1.8], [890, 1070, 2.2], [940, 1330, 1.6], [740, 1290, 1.3], [990, 870, 1.4], [450, 760, 1.1]];
      g += placeAll(trees, ok, function (t, k) { return T(t[0], t[1], t[2], appleTree(71 + t[0])); });
      g += T(905, 1072, 2.2, ladder(70), 4);
      g += T(760, 1160, 2.2, appleBasket()) + T(820, 1176, 1.8, appleBasket()) + T(700, 1176, 1.6, bucket());
      // Hof unten links mit Bank und Körben
      g += T(150, 1450, 2.8, farmhouse()) + R(240, 1440, 70, 8, '#8a6446') + S('M248 1448v24M302 1448v24', '#6e4a32', 5) + T(276, 1440, 1.2, appleBasket());
      g += T(780, 1470, 2, appleBasket()) + T(850, 1478, 1.6, appleBasket(false)) + T(900, 1490, 1.6, bucket());
      g += P(dots([[620, 1450, 6], [660, 1470, 6], [700, 1440, 5.5], [560, 1480, 6], [880, 1230, 6], [940, 1250, 5.5], [180, 980, 6], [60, 1000, 5.5]]), '#c4553c', 0.9);
      g += leaves(0, 480, 1000, 1020, 90, 35, 3, pts);
      g += tufts([[440, 1460], [600, 980], [960, 820], [40, 620], [520, 760], [980, 1420], [40, 1160]]);
      return g + webs;
    });

  /* ---------- Die Erntefelder (Herbst, Abendrot) ---------- */
  sheet('ernte', { he_acker: [480, 1322], he_scheune: [300, 1064], he_kranich: [684, 804], he_pilz: [330, 548], he_laterne: [654, 288] },
    [[560, 1190], [380, 930], [560, 690], [500, 420]],
    function (pd, pts, ok) {
      var g = R(0, 0, 1000, 1500, lin([[0, '#9c92b8'], [0.1, '#dcae9c'], [0.19, '#f0d6b2'], [0.27, '#f3e6d0']]));
      g += C0(520, 280, 360, glow('#f0b878', 0.4));
      g += moon(880, 110, 26, glow('#f2e6c4', 0.45)) + starDots(320, 20, 680, 60, 10, 7);
      // Kraniche im Keil
      g += vees([[330, 150, 2.2], [370, 128, 2.1], [410, 106, 2], [450, 84, 2], [372, 172, 2.1], [414, 192, 2], [456, 212, 1.9], [492, 62, 1.9], [498, 232, 1.8]], '#4a4a52', 2.2);
      g += layers([[250, 28, 51, 6, '#b5a2a8', 1, 0.15], [320, 22, 52, 7, '#cdb994', 1, 0.12]]);
      // Wald links (Pilzwald)
      var fr = [[40, 470, 3], [120, 430, 2.6], [30, 620, 3.4], [110, 690, 2.8], [190, 400, 2.2], [470, 470, 2]];
      g += many(fr, function (f) { return fir(f[0], f[1], f[2], '#56704e', 0.85); });
      g += many([[80, 560, 2], [170, 350, 1.6], [520, 360, 1.5]], function (t, i) { return autumnTree(t[0], t[1], t[2], 90 + i); });
      g += P(blob(160, 600, 220, 34, 53, 0.3, 10), '#eee6d8', 0.5);
      // Stoppelfeld
      g += P('M520 470C700 436 900 426 1010 446V700C850 706 700 712 520 700Z', '#dcc27c', 0.9) + ink('M540 520C700 494 860 486 1010 496M540 600C700 584 860 576 1010 584', 1.4, 0.2, '#8f7036');
      g += layers([[760, 30, 54, 6, '#b8aa6a', 0.9, 0.12]]);
      // nasse Wiese
      g += P(blob(220, 830, 220, 60, 55, 0.2, 10), '#a9a06a', 0.9) + P(blob(150, 850, 70, 12, 56, 0.3, 9), '#c3cfd6', 0.8) + P(blob(330, 880, 60, 10, 57, 0.3, 9), '#c3cfd6', 0.8);
      g += layers([[1020, 30, 58, 7, '#b4a66a', 0.88]]);
      // Kartoffelacker
      g += P('M-10 1250C300 1226 700 1234 1010 1254V1510H-10Z', '#9a7a58');
      var fu = '';
      for (var y = 1280; y < 1500; y += 24) fu += 'M-10 ' + y + 'C300 ' + (y - 22) + ' 700 ' + (y - 16) + ' 1010 ' + (y + 4);
      g += ink(fu, 2.2, 0.3, '#5a3e28');
      g += track(pd, '#d6bf92', '#ecdcba') + clearings(pts, '#ebe0c4', '#f6efe0');
      var sk = [[580, 540], [670, 520], [760, 510], [850, 506], [940, 504], [620, 640], [720, 632], [820, 628], [920, 626]];
      g += many(sk, function (p, i) { return free(p[0], p[1], pts, 150) ? T(p[0] + (i % 3) * 8, p[1], 2 + (i % 2) * 0.3, STOOK) : ''; });
      g += T(110, 870, 2.1, crane()) + T(210, 856, 1.8, crane(true)) + T(400, 900, 2, crane()) + M(320, 830, 1.5, crane());
      g += T(800, 1196, 2.3, barn(glow('#f0c060', 0.6))) + T(620, 1170, 2, STOOK) + T(960, 1180, 2, STOOK) + T(680, 1200, 1.8, PUMPKIN) + T(720, 1210, 1.4, PUMPKIN);
      g += T(60, 760, 2.2, FLYAGARIC) + T(100, 770, 1.8, BOLETE) + T(160, 760, 1.6, shrooms(3));
      var gl = glow('#f2b860', 0.6);
      g += T(486, 418, 2, lantern(gl)) + T(850, 346, 2.4, lantern(gl, '#d86a48')) + T(560, 640, 1.6, lantern(gl, '#e0b24a'));
      g += C0(870, 1400, 90, glow('#f0a048', 0.35)) + T(870, 1430, 2.6, fire(true));
      g += T(150, 1430, 2.4, appleBasket(false)) + P(dots([[132, 1384, 8], [150, 1380, 8.6], [168, 1386, 7.6], [150, 1392, 8]]), '#d6b07a');
      g += T(250, 1380, 1.8, CROW) + T(700, 1360, 2, CROW_PICK) + T(340, 1460, 2, CROW_PICK) + T(760, 1450, 1.8, CROW);
      g += vees([[200, 1300, 1.6], [240, 1280, 1.4]], '#3b3a36', 2.4);
      g += leaves(0, 700, 1000, 560, 50, 59, 3, pts);
      return g + tufts([[960, 900], [40, 1150], [600, 980], [880, 760]]);
    });

  /* ---------- Der Winterwald (Morgen, Schnee) ---------- */
  sheet('winterwald', { wi_lichtung: [500, 1322], wi_futterhaus: [292, 1062], wi_huette: [686, 806], wi_weiher: [328, 548], wi_fuchsbau: [656, 288] },
    [[390, 1200], [470, 930], [520, 680], [470, 400]],
    function (pd, pts, ok) {
      var g = R(0, 0, 1000, 1500, lin([[0, '#90a6cc'], [0.09, '#d2d4e0'], [0.17, '#f2d6b4'], [0.24, '#f4eadc']]));
      g += C0(880, 240, 330, glow('#f4cc94', 0.5)) + C0(880, 240, 34, '#f4d8a8', 0.8);
      g += P(blob(420, 90, 110, 14, 61, 0.3, 9), '#e6e0e6', 0.5) + P(blob(700, 150, 80, 10, 62, 0.3, 9), '#f0dcc8', 0.5);
      g += layers([[250, 30, 61, 6, '#a6b4d0', 1, 0.15], [300, 24, 62, 7, '#c4cee2', 1, 0.1]]);
      var r = rng(9), fb = '', x;
      for (x = -10; x < 1010; x += 34) fb += snowFir(x + r() * 16, 340 + r() * 20, 1.1 + r() * 0.6);
      for (x = 10; x < 1010; x += 52) fb += snowFir(x + r() * 16, 372 + r() * 26, 1.4 + r() * 0.8);
      g += fb;
      g += snowLayers([[400, 24, 63, 7, '#fbf3e4', '#d3dcec', 1], [580, 30, 64, 6, '#fbf4e6', '#d0daea', 1], [820, 34, 65, 6, '#faf4e8', '#ccd7e8', 0.97], [1070, 32, 66, 7, '#fbf5ea', '#cfd9ea', 0.97], [1300, 28, 67, 6, '#faf5ec', '#d2dbea', 0.97]]);
      // zugefrorener Weiher
      g += E(220, 800, 200, 46, '#b9cadb') + E(200, 792, 140, 22, '#d8e3ea', 0.8) + ink('M80 806l60 -4M240 812l80 -5M160 790l40 -2', 1.6, 0.5, '#f6f8f8');
      g += P('M20 800Q220 744 420 800Q220 762 20 800Z', '#f8f6f0', 0.9);
      g += track(pd, '#c6d0e0', '#f6f3ec', '#8a98b0') + clearings(pts, '#e8ecf2', '#f8f6f0');
      g += T(40, 810, 2.2, reeds(1, 9, 40)) + T(420, 800, 2, reeds(2, 7, 36)) + T(300, 790, 1.8, JETTY);
      // Hütte mit Rauch
      var gl = glow('#f0c060', 0.6);
      g += C0(900, 600, 120, glow('#f0c878', 0.3)) + T(860, 640, 2.2, cabin(gl)) + smoke(920, 490, 2.6, 4) + T(612, 620, 1.6, woodpile(true));
      // Tannengruppen, Birken
      var tr = [[30, 640, 2.4], [90, 700, 1.8], [140, 610, 1.4], [960, 790, 2.2], [900, 850, 1.6], [990, 910, 1.8], [40, 1060, 2.4], [100, 1120, 1.8], [60, 1250, 2], [170, 1300, 1.5],
        [960, 1300, 2], [910, 1390, 1.5], [560, 1010, 1.6], [990, 560, 2], [770, 570, 1.3], [40, 470, 2.2], [240, 1460, 2.2], [980, 1490, 1.8], [620, 920, 1.2], [520, 520, 1.4]];
      g += placeAll(tr, ok, function (f) { return sFir(f[0], f[1], f[2]); });
      g += T(850, 1000, 1.7, birch(3)) + T(900, 1010, 1.4, birch(4)) + T(130, 1190, 1.6, bareTree(5, true)) + T(560, 760, 1.2, bareTree(6, true));
      // Futterhaus, Pferd mit Schlitten, Fuchs
      g += T(660, 1160, 1.8, FEEDER) + T(626, 1056, 1.6, bird('meise')) + M(700, 1054, 1.6, bird('blau')) + T(700, 1166, 2, bird('rot'));
      g += T(790, 1470, 2.2, HORSE_SLED);
      g += T(150, 410, 2.2, FOX);
      var tk = [], i;
      for (i = 0; i < 12; i++) tk.push([n1(30 + i * 24 + (i % 2) * 6), n1(1330 + i * 6 + (i % 2) * 6), 3]);
      for (i = 0; i < 10; i++) tk.push([n1(640 + i * 30), n1(1300 - i * 9 + (i % 2) * 6), 3.2]);
      for (i = 0; i < 9; i++) tk.push([n1(140 + i * 26 + (i % 2) * 5), n1(470 + i * 8), 2.6]);
      return g + P(dots(tk), '#8c9ab4', 0.7);
    });

  /* ---------- Die stille Zeit (Dämmerung im Dorf, das Licht kehrt zurück) ---------- */
  sheet('lichtmess', { wi_stube: [500, 1322], wi_spinnstube: [292, 1064], wi_sternweg: [684, 806], wi_eisblumen: [326, 550], wi_lichtgarten: [656, 288] },
    [[570, 1190], [400, 930], [540, 690], [480, 410]],
    function (pd, pts, ok) {
      var g = R(0, 0, 1000, 1500, lin([[0, '#34437e'], [0.07, '#6a6aa0'], [0.14, '#c890a0'], [0.2, '#f0c49c'], [0.27, '#efe0cc']]));
      g += starDots(300, 10, 700, 100, 40, 11) + starDots(0, 10, 300, 30, 8, 12) + moon(900, 80, 22, glow('#f2e6c4', 0.4));
      g += C0(660, 300, 330, glow('#f4c088', 0.5));
      g += layers([[250, 26, 71, 6, '#8e92b8', 1, 0.15], [320, 22, 72, 7, '#bfbcd6', 1, 0.12]]);
      var r = rng(13), fb = '';
      for (var x = 0; x < 1010; x += 44) fb += snowFir(x + r() * 20, 344 + r() * 18, 1.1 + r() * 0.6);
      g += fb;
      g += snowLayers([[400, 24, 73, 7, '#f6e6e2', '#c8cce4', 1], [580, 30, 74, 6, '#f4e8e6', '#c4c8e2', 1], [820, 34, 75, 6, '#f2e8ea', '#c0c6e0', 0.97], [1070, 32, 76, 7, '#f2e8ec', '#bec4e0', 0.97], [1300, 28, 77, 6, '#f0e8ec', '#bcc2de', 0.97]]);
      // Lichtgarten: der Schnee taut
      g += many([[620, 600, 70], [760, 570, 80], [900, 620, 70], [700, 660, 50]], function (b, i) { return P(blob(b[0], b[1], b[2], b[2] * 0.3, 81 + i, 0.3, 9), '#9c9a6a', 0.8); });
      g += track(pd, '#c4c6dc', '#f2eeee', '#8a8aa8') + clearings(pts, '#e8e4ee', '#f7f4f2');
      var gl = glow('#f2c060', 0.75);
      g += T(150, 460, 2.2, chapel(gl));
      g += many([[620, 606, 1.5], [760, 578, 1.6], [900, 626, 1.5], [700, 664, 1.3], [820, 590, 1.2]], function (p, i) { return T(p[0], p[1], p[2], snowdrops(90 + i, 6)); });
      g += T(930, 540, 1.7, cottage(gl, '#7a5a4a'));
      // Dorfgasse mit Sternsingern
      g += T(90, 890, 1.9, cottage(gl, '#6a5446')) + T(236, 868, 1.7, cottage(gl, '#7a5a4a')) + T(400, 892, 1.6, cottage(gl, '#6a5446'));
      g += T(510, 790, 2.2, starStaff(glow('#f2c060', 0.75)));
      g += T(690, 1150, 2.2, cottage(gl, '#7a5a4a')) + T(940, 1130, 1.4, cottage(gl, '#6a5446'));
      g += T(150, 1460, 2.4, cottage(gl, '#6a5446')) + T(860, 1470, 2.2, cottage(gl, '#7a5a4a'));
      var tr = [[40, 640, 2], [150, 700, 1.4], [960, 800, 1.8], [40, 1180, 2], [560, 1000, 1.6], [960, 1360, 1.6], [320, 1440, 1.8], [660, 1460, 1.6], [990, 980, 1.6], [30, 1000, 1.6]];
      g += placeAll(tr, ok, function (f) { return sFir(f[0], f[1], f[2]); });
      var lg = glow('#f2b860', 0.6);
      g += T(560, 1460, 1.6, lantern(lg)) + T(420, 1180, 1.4, lantern(lg)) + T(840, 960, 1.4, lantern(lg));
      return g;
    });

  /* ======================================================================
     Stempel (100×100, Formen in currentColor, Aussparungen in #000)
     ====================================================================== */
  var CS = ' fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  function line(d, w) { return '<path d="' + d + '"' + CS + ' stroke-width="' + w + '"/>'; }
  function cutLine(d, w) { return '<path d="' + d + '" fill="none" stroke="#000" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function shape(d) { return '<path d="' + d + '"/>'; }
  var webD = (function () {
    var d = '', i, k;
    for (i = 0; i < 8; i++) { var a = i / 8 * Math.PI * 2 + 0.2; d += 'M50 50L' + n1(50 + Math.cos(a) * 32) + ' ' + n1(50 + Math.sin(a) * 32); }
    for (k = 1; k <= 4; k++) {
      for (i = 0; i <= 8; i++) {
        var b = i / 8 * Math.PI * 2 + 0.2, rr = k * 7.4;
        d += (i ? 'Q' + n1(50 + Math.cos(b - 0.39) * rr * 0.86) + ' ' + n1(50 + Math.sin(b - 0.39) * rr * 0.86) + ' ' : 'M') + n1(50 + Math.cos(b) * rr) + ' ' + n1(50 + Math.sin(b) * rr);
      }
    }
    return d;
  })();
  var starD = (function () {
    var d = '';
    for (var i = 0; i < 10; i++) { var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? 7.6 : 18; d += (i ? 'L' : 'M') + n1(50 + Math.cos(a) * rr) + ' ' + n1(38 + Math.sin(a) * rr); }
    return d + 'Z';
  })();
  var ST = {
    he_apfel: {
      motif: shape('M50 34C42 26 25 28 25 48C25 67 38 80 50 76C62 80 75 67 75 48C75 28 58 26 50 34Z') + line('M50 34q0 -8 4 -12', 3) + shape('M54 25C60 15 71 17 73 21C67 28 60 28 54 25Z'),
      cut: '<ellipse cx="37" cy="46" rx="3.6" ry="8" transform="rotate(20 37 46)"/>' + cutLine('M57 24q7 -2 12 -3', 1.2)
    },
    he_presse: {
      motif: shape('M27 26h6v52h-6ZM67 26h6v52h-6ZM23 20h54v8H23ZM47 10h6v34h-6Z') + line('M34 12H66', 3.4) + shape('M36 46h28v18H36ZM34 42h32v4H34ZM29 66h42l-3 12H32Z') + line('M71 72q5 2 5 8', 2.4),
      cut: cutLine('M42 48v14M50 48v14M58 48v14', 1.6) + cutLine('M47 16l6 2M47 22l6 2M47 28l6 2M47 34l6 2', 1.2)
    },
    he_hasel: {
      motif: shape('M66 30C78 30 84 42 80 52C74 46 66 44 58 46C56 38 60 30 66 30Z') + line('M58 46Q50 30 40 22', 2.2) +
        shape('M44 82C30 80 24 64 30 54C34 48 46 46 54 50C62 56 60 78 44 82Z') + shape('M30 54C28 44 36 36 44 38L46 32L50 38L56 36L56 44C56 50 46 50 40 50C36 50 32 52 30 54Z'),
      cut: cutLine('M33 56q10 -6 22 -2', 1.6) + '<ellipse cx="38" cy="66" rx="2.6" ry="5" transform="rotate(20 38 66)"/>' + cutLine('M78 48Q70 40 62 38', 1.2)
    },
    he_tau: {
      motif: line(webD, 1.6) + '<path d="' + dots([[57.4, 50, 2.4], [42.6, 50, 2.2], [50, 35, 2.2], [64, 62, 2.2], [36, 38, 2], [72, 40, 2], [28, 62, 2], [50, 72, 2.2]]) + '"/>' + line('M50 18V6', 1.4),
      cut: ''
    },
    he_drachen: {
      motif: shape('M48 14L70 40L48 70L26 40Z') + line('M48 70Q58 76 52 84Q44 92 56 96', 1.6) + shape('M50 76l8 -4v8ZM50 76l-8 -4v8ZM52 88l8 -4v8ZM52 88l-8 -4v8Z'),
      cut: cutLine('M48 16V68M28 40H68', 1.8)
    },
    he_acker: {
      motif: shape('M24 62C22 50 34 44 46 48C56 52 58 62 52 70C44 78 26 74 24 62Z') + shape('M52 56C54 44 68 40 76 48C82 56 78 68 68 70C58 72 50 66 52 56Z') + line('M50 44C48 34 42 28 34 26M50 44C54 34 60 30 68 30', 2.4) + shape('M30 22C34 16 42 18 42 24C38 28 32 28 30 22ZM62 26C66 20 74 22 74 28C70 32 64 32 62 26Z'),
      cut: '<circle cx="34" cy="58" r="1.8"/><circle cx="44" cy="66" r="1.6"/><circle cx="62" cy="54" r="1.8"/><circle cx="70" cy="62" r="1.6"/>'
    },
    he_scheune: {
      motif: line('M30 66Q30 30 50 26Q70 30 70 66M40 66Q40 28 50 26Q60 28 60 66', 4.4) + '<ellipse cx="50" cy="66" rx="22" ry="6"/>' + line('M50 26V14', 2.2) + line('M32 70q-4 8 0 16M68 70q4 8 0 16M50 72v14', 2.4),
      cut: cutLine('M30 66h40', 1.4) + cutLine('M32 50h36M31 40h38', 1.2)
    },
    he_kranich: {
      motif: shape('M14 54C30 48 58 46 72 48L88 44L76 53C62 58 32 58 14 54Z') + shape('M36 50C38 34 52 20 68 16C60 30 58 42 58 50Z') + shape('M40 56C44 66 52 74 62 78C56 68 54 62 54 56Z') + line('M16 54L6 58M16 54L6 54', 1.6),
      cut: '<circle cx="80" cy="47" r="1.4"/>' + cutLine('M74 48q-4 2 -8 1', 1.2)
    },
    he_pilz: {
      motif: shape('M36 80C32 68 34 56 38 52H54C58 56 60 68 56 80Z') + shape('M22 52C22 28 70 28 70 52Q46 58 22 52Z') + shape('M70 80C68 74 68 70 70 68H76C78 70 78 74 76 80ZM62 68Q73 54 84 68Z'),
      cut: cutLine('M40 64q6 2 12 0M40 72q6 2 12 0', 1.4) + cutLine('M30 42q8 -8 18 -6', 1.6)
    },
    he_laterne: {
      motif: line('M26 86L38 34q4 -10 16 -10', 2.6) + line('M54 24v6', 1.4) + '<ellipse cx="56" cy="52" rx="16" ry="19"/>' + shape('M47 30h18v4H47ZM47 70h18v4H47Z'),
      cut: '<path d="M60 42a10 10 0 1 0 0 20a8 8 0 1 1 0 -20Z"/>'
    },
    wi_lichtung: {
      motif: shape('M40 14L58 40H50L64 58H54L68 76H12L26 58H16L30 40H22Z') + shape('M37 76h6v8h-6Z') + '<path d="' + dots([[66, 86, 2.4], [74, 82, 2.4], [80, 88, 2.4], [88, 84, 2.4]]) + '"/>',
      cut: cutLine('M32 40q8 4 16 0M26 58q14 5 28 0', 1.8)
    },
    wi_futterhaus: {
      motif: shape('M47 46h6v38h-6ZM26 44h48v4H26ZM30 30h4v14h-4ZM66 30h4v14h-4ZM20 32L50 14L80 32Z') + shape('M58 40C58 34 64 32 68 34L72 33L70 36C70 40 66 42 58 40Z') + line('M52 40l-6 2', 2),
      cut: cutLine('M24 31Q50 20 76 31', 1.6) + '<circle cx="67" cy="35.4" r="1"/>'
    },
    wi_huette: {
      motif: shape('M24 78V50H76V78Z') + shape('M18 52L50 30L82 52Z') + shape('M62 22h8v18h-8Z') + '<path d="' + dots([[68, 14, 4], [62, 6, 5]]) + '"/>',
      cut: cutLine('M24 58h52M24 66h52M24 72h52', 1.4) + '<rect x="56" y="56" width="12" height="10"/><rect x="32" y="58" width="10" height="20"/>'
    },
    wi_weiher: {
      motif: line('M18 60Q34 56 50 60Q66 64 82 60', 3) + line('M30 60Q28 40 22 24M38 60Q38 38 42 20M46 60Q48 44 56 30', 1.8) + '<ellipse cx="25" cy="34" rx="3" ry="7" transform="rotate(-15 25 34)"/><ellipse cx="41" cy="30" rx="3" ry="7"/>' +
        shape('M48 76C54 70 66 70 72 76L80 71L78 77L80 83L72 78C66 84 54 84 48 76Z'),
      cut: '<circle cx="53" cy="75" r="1.2"/>' + cutLine('M60 74q2 2 0 5', 1)
    },
    wi_fuchsbau: {
      motif: shape('M24 60C24 50 36 46 50 47C60 47 66 50 68 54L72 44L76 50L80 43L82 52C86 54 90 56 92 59L84 62C80 65 74 65 68 63C66 65 62 65 58 65L60 78H55L52 65H40L38 78H33L33 64C29 63 26 62 24 60Z') +
        shape('M26 58C14 56 6 64 6 76C14 72 20 68 28 63Z') + line('M8 82H92', 2),
      cut: '<circle cx="82" cy="54" r="1.4"/>' + '<path d="M6 76C7 71 9 68 12 66C11 70 10 73 6 76Z"/>' + cutLine('M66 58q8 3 16 2', 1.2)
    },
    wi_stube: {
      motif: shape('M30 80V44H70V80ZM34 44V20H66V44ZM30 16H70V22H30Z') + shape('M16 64H84V70H16Z') + line('M20 70v14M80 70v14', 3),
      cut: cutLine('M30 54h40M42 44v20M58 44v20M34 32h32M50 22v22', 1.4) + '<rect x="42" y="72" width="16" height="8"/>'
    },
    wi_spinnstube: {
      motif: '<circle cx="54" cy="42" r="22" fill="none" stroke="currentColor" stroke-width="4"/>' + line('M54 20v44M32 42h44M38.4 26.4l31.2 31.2M69.6 26.4l-31.2 31.2', 1.6) +
        line('M54 42L64 84M54 42L40 84M28 84h44M30 58L18 64M18 66V24', 3) + '<ellipse cx="18" cy="22" rx="7" ry="9"/>',
      cut: ''
    },
    wi_sternweg: {
      motif: shape(starD) + line('M50 56V90', 3.2) + line('M47 58q-8 10 -4 22M53 58q8 8 6 20', 1.8),
      cut: '<circle cx="50" cy="38" r="4"/>'
    },
    wi_eisblumen: {
      motif: line('M22 20H78V76H22ZM50 20V76M22 48H78', 4) + line('M26 72L44 54M30 64l-4 -4M34 60l-4 -4M30 64l4 4M34 60l4 4M74 24L56 42M66 32l4 4M70 28l4 4M66 32l-4 -4M70 28l-4 -4', 1.4) + shape('M16 80H84V86H16Z'),
      cut: ''
    },
    wi_lichtgarten: {
      motif: line('M50 86Q52 60 48 42Q46 34 52 30', 2.4) + shape('M46 86Q36 70 38 52Q44 66 50 86ZM54 86Q66 72 64 56Q58 68 52 86Z') +
        shape('M52 32C46 36 42 48 46 58C50 52 52 42 52 32Z') + shape('M52 32C58 36 62 48 58 58C54 52 52 42 52 32Z') + shape('M52 32C50 40 50 50 52 60C54 50 54 40 52 32Z'),
      cut: cutLine('M48 56q2 -3 4 0', 1.2)
    }
  };
  Object.keys(ST).forEach(function (k) { L.art.addStamp(k, ST[k]); });

  /* Winter-Schnee aus js/winter.js: Die Schneedecke von art_tal.js ist auf Dorf und Tal zugeschnitten
     (Tannen und Dächer an deren Stellen). Auf diesen Blättern lieber nur die schlichte Schneeschicht
     mit fallenden Flocken (Ersatz in winter.js) – die Winterblätter sind ohnehin schon verschneit. */
  var OWN = { obst: 1, ernte: 1, winterwald: 1, lichtmess: 1 };
  if (L.art.winter && typeof L.art.winter.snow === 'function') {
    var snow0 = L.art.winter.snow;
    L.art.winter.snow = function (sid) { return OWN[sid] ? '' : snow0.apply(this, arguments); };
  }

  L.art.jahr2 = { scenes: SCN, base: base };
})(window.L = window.L || {});
