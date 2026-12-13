/* Lieschen – art_jahr.js: Bilder für Frühling und Sommer.
   Läuft nach art.js / art_tal.js und benutzt die Bausteine aus L.art.kit.
   - Kartenblätter (1000×1500): lenz „Am Bach im Frühling“, acker „Acker und Saat“,
     see „Der Seerosensee“, alm „Die Sommeralm“
   - je Ort eine Szene (240×160, eigener Himmel je Stimmung) und ein Stempel (100×100)
   Stil: Aquarell-Lasuren, feine Tuschlinien, Licht von oben; svg() dämpft die Farben zu Pflanzenfarben.
   Tiere und Dinge sind als Zeichen in eigenen Koordinaten gezeichnet (Boden bei y = 0) und werden mit
   G(x, y, Maßstab, Zeichen) gesetzt – so bleibt die Datei klein. */
(function (L) {
  'use strict';
  if (!L.art || !L.art.kit) return;

  var K = L.art.kit, C = K.C, id = K.id, svg = K.svg, mix = K.mix, rng = K.rng, n1 = K.n1;
  var blob = K.blob, hill = K.hill, fir = K.fir, tree = K.tree, grass = K.grass, wash = K.wash, ink = K.ink;
  var smoothOpen = K.smoothOpen, hillLine = K.hillLine, light = K.light, vignette = K.vignette;

  /* ---------- kleine Helfer ---------- */
  function O(v) { return ' opacity="' + v + '"'; }
  function P(d, f, x) { return '<path d="' + d + '" fill="' + f + '"' + (x || '') + '/>'; }
  function S(d, c, w, x) { return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (x || '') + '/>'; }
  function E(cx, cy, rx, ry, f, x) { return '<ellipse cx="' + n1(cx) + '" cy="' + n1(cy) + '" rx="' + n1(rx) + '" ry="' + n1(ry) + '" fill="' + f + '"' + (x || '') + '/>'; }
  function G(x, y, s, inner, rot) {
    return '<g transform="translate(' + n1(x) + ' ' + n1(y) + ')' + (rot ? ' rotate(' + rot + ')' : '') + (s !== 1 ? ' scale(' + s + ')' : '') + '">' + inner + '</g>';
  }
  /* viele Kreise als ein Pfad */
  function dots(list) {
    var d = '';
    list.forEach(function (c) {
      var r = c[2];
      d += 'M' + n1(c[0] - r) + ' ' + n1(c[1]) + 'a' + n1(r) + ' ' + n1(r) + ' 0 1 0 ' + n1(2 * r) + ' 0a' + n1(r) + ' ' + n1(r) + ' 0 1 0 ' + n1(-2 * r) + ' 0';
    });
    return d;
  }
  /* zufällig gestreute Punkte in einem Rechteck */
  function scatter(seed, n, x, y, w, h, r0, r1) {
    var r = rng(seed), out = [];
    for (var i = 0; i < n; i++) out.push([x + r() * w, y + r() * h, r0 + r() * (r1 - r0)]);
    return out;
  }
  /* kleine Bögen (Wellen, ferne Vögel) */
  function arcs(list, w) {
    var d = '';
    list.forEach(function (a) { var s = a[2] || 1; d += 'M' + n1(a[0]) + ' ' + n1(a[1]) + 'q' + n1(4 * s * (w || 1)) + ' ' + n1(-3 * s) + ' ' + n1(8 * s * (w || 1)) + ' 0'; });
    return d;
  }
  function birdsFar(list, col, w) {
    var d = '';
    list.forEach(function (a) { var s = a[2] || 1; d += 'M' + n1(a[0]) + ' ' + n1(a[1]) + 'q' + n1(3 * s) + ' ' + n1(-3 * s) + ' ' + n1(6 * s) + ' 0q' + n1(3 * s) + ' ' + n1(-3 * s) + ' ' + n1(6 * s) + ' 0'; });
    return S(d, col || C.tinte2, w || 1, O('.55'));
  }
  /* Halme */
  function blades(seed, n, x, y, w, h, col, sw) {
    var r = rng(seed), d = '';
    for (var i = 0; i < n; i++) {
      var bx = x + r() * w, bh = h * (0.5 + r() * 0.6), lean = (r() - 0.5) * bh * 0.7;
      d += 'M' + n1(bx) + ' ' + n1(y) + 'q' + n1(lean * 0.2) + ' ' + n1(-bh * 0.6) + ' ' + n1(lean) + ' ' + n1(-bh);
    }
    return S(d, col || '#6f8a52', sw || 1, O('.75'));
  }
  /* Wolke ohne Weiß: zarte Papierlasur mit Unterkante */
  function cloud(x, y, rx, ry, seed, op) {
    return P(blob(x, y, rx, ry, seed, 0.3, 9), '#f3ebda', O(op || '.75')) + P(blob(x + rx * 0.1, y + ry * 0.35, rx * 0.8, ry * 0.45, seed + 1, 0.3, 8), '#d9d3cc', O('.35'));
  }

  /* ---------- Zeichen (eigene Koordinaten, Boden bei y = 0) ---------- */
  var M = {};
  // Kopfweide: dicker Stamm, Kopf, gerade Ruten mit Kätzchen
  M.kopfweide = (function () {
    var g = P('M-9 0C-6 -4 -5 -10 -6 -18C-7 -24 -13 -26 -12 -31C-11 -33 -8 -32 -6 -35C-3 -37 2 -34 4 -36C7 -37 12 -33 12 -30C12 -26 8 -24 7 -18C6 -10 7 -4 10 0Z', '#76604c');
    g += S('M-4 -2C-3 -10 -2 -18 -5 -26M2 -3C3 -12 1 -20 4 -28M5 -6C6 -12 4 -16 6 -22M-9 -30q4 2 8 -2M3 -33q4 0 7 3', '#4e3f34', 0.7, O('.5'));
    var r = rng(7), d = '', kz = [];
    for (var i = 0; i < 17; i++) {
      var u = i / 16 - 0.5, sx = u * 18, ex = u * 84 + (r() - 0.5) * 8, ey = -64 - (1 - Math.abs(u) * 1.5) * 20 - r() * 8;
      d += 'M' + n1(sx) + ' -34Q' + n1(sx + (ex - sx) * 0.15) + ' ' + n1(-34 + (ey + 34) * 0.6) + ' ' + n1(ex) + ' ' + n1(ey);
      for (var k = 1; k < 4; k++) { var t = 0.45 + k * 0.15; kz.push([sx + (ex - sx) * t * t, -34 + (ey + 34) * t, 1.1]); }
    }
    g += S(d, '#866a52', 0.7, O('.85'));
    g += P(dots(kz), '#e6e2d2', O('.95')) + P(dots(kz.filter(function (p, j) { return j % 4 === 0; }).map(function (p) { return [p[0] + 0.4, p[1] + 0.3, 0.8]; })), '#dcc35e', O('.9'));
    return g;
  })();
  // Birke: weißer Stamm mit dunklen Flecken, Schleier aus jungem Grün
  M.birke = (function () {
    var g = P('M-2.6 0L-1.2 -70L1.2 -70L2.6 0Z', '#efe9dc') + S('M2.6 0L1.2 -70', '#a09684', 0.6, O('.6'));
    g += S('M-2 -8h2.4M0.2 -17h2M-2 -27h3M-1 -38h2M0 -48h1.6M-1.4 -57h1.8', '#3b3631', 1.4, O('.8'));
    g += S('M0 -40L-14 -56M0 -50L12 -64M0 -30L11 -42M0 -58L-8 -72', '#6d5a4c', 0.8, O('.7'));
    g += P(blob(0, -64, 22, 18, 41, 0.35, 9), '#c3d08e', O('.45')) + P(blob(-6, -58, 12, 10, 43, 0.4, 8), '#dbe2a8', O('.45'));
    var d = '';
    [[-14, -56], [-10, -52], [12, -64], [8, -60], [11, -42], [-8, -72], [4, -70], [-4, -66]].forEach(function (p, i) {
      d += 'M' + p[0] + ' ' + p[1] + 'q' + (i % 2 ? 2 : -2) + ' 8 ' + (i % 2 ? 1 : -1) + ' 16';
    });
    return g + S(d, '#7d6858', 0.6, O('.55'));
  })();
  // Schlehe: dunkles Dornengeäst mit weißem Blütenschaum (Breite etwa 70)
  function hedge(seed, x0, x1, y, h) {
    var r = rng(seed), w = x1 - x0, n = Math.max(6, Math.round(w / h * 4)), g = '', tw = '', bl = '', bl2 = '';
    g += P(blob(x0 + w / 2, y - h * 0.3, w / 2, h * 0.3, seed, 0.2, 14), '#6e625a', O('.55'));
    for (var i = 0; i < n; i++) {
      var cx = x0 + w * (i + 0.5) / n + (r() - 0.5) * h * 0.3, cy = y - h * (i % 2 ? 0.3 + r() * 0.2 : 0.55 + r() * 0.25), rr = h * (0.16 + r() * 0.1);
      var b = blob(cx, cy, rr * 1.4, rr, seed + 10 + i, 0.55, 8);
      if (i % 3) bl += b; else bl2 += b;
      var tx = (r() - 0.5) * h * 0.4, ty = -h * (0.18 + r() * 0.2);
      tw += 'M' + n1(cx) + ' ' + n1(cy - rr * 0.3) + 'q' + n1(tx * 0.2) + ' ' + n1(ty * 0.6) + ' ' + n1(tx) + ' ' + n1(ty);
      tw += 'M' + n1(cx - rr) + ' ' + n1(y - h * 0.1) + 'q' + n1(rr * 0.5) + ' ' + n1(-h * 0.3) + ' ' + n1(rr * 1.6) + ' ' + n1(-h * 0.5);
    }
    g += P(bl2, '#e6dcd8', O('.9')) + P(bl, '#f3ede8', O('.88')) + S(tw, '#3e322e', n1(h * 0.016), O('.7'));
    g += P(dots(scatter(seed + 50, Math.round(n * 7), x0, y - h * 0.95, w, h * 0.7, h * 0.012, h * 0.03)), '#fbf7f2') + P(dots(scatter(seed + 51, n * 3, x0, y - h * 0.9, w, h * 0.6, h * 0.008, h * 0.015)), '#c4a06c', O('.7'));
    return g;
  }
  M.schlehe = hedge(60, -40, 40, 0, 46);
  // Zugpferd mit Pflug und Bauer (nach links)
  M.pflug = (function () {
    var g = P('M13 -12L13 0L10 0L10 -12ZM-6 -14L-5 0L-8 0L-9 -14Z', '#5a4232');
    g += P('M-30 -30C-30 -34 -28 -38 -25 -40L-23 -45L-21 -41C-16 -38 -12 -34 -6 -32C2 -32 12 -33 18 -32C22 -31 24 -27 23 -22C22 -18 21 -14 20 -10L20 0L16 0L16 -10C15 -13 13 -15 10 -15C4 -14 -4 -14 -9 -15L-10 0L-14 0L-14 -14C-16 -17 -18 -21 -19 -25C-21 -28 -24 -29 -27 -27C-29 -27 -30 -28 -30 -30Z', '#8a5f3e');
    g += P('M-14 -30C-4 -33 8 -32 16 -31C8 -29 -4 -29 -14 -30Z', '#b07e52', O('.5'));
    g += S('M-22 -41C-16 -38 -11 -34 -6 -32', '#4a3326', 2.4) + S('M23 -29C28 -24 28 -16 26 -9', '#4a3326', 2.4);
    g += S('M-14 -1h4M16 -1h4', '#e4dccb', 1.6, O('.8'));
    g += E(-16, -28, 3.6, 7, '#5e3e2a', ' transform="rotate(20 -16 -28)"') + S('M-14 -24L40 -9', '#4a3326', 0.8);
    g += S('M34 -10L54 -3M36 -9L34 0M48 -5L62 -22M51 -4L64 -20', '#5e4634', 1.6) + P('M30 0L38 -3L40 0Z', '#8c8a86');
    g += P('M62 -33h7l1 18l-3 0l-1 15h-2l-1 -15h-2Z', '#5f6a78') + E(65.5, -36, 2.6, 2.8, '#d6b48e') + P('M61 -38h9l-2 -3h-5Z', '#5a4a3a');
    return g;
  })();
  // Krähe (läuft nach rechts)
  M.kraehe = P('M-9 -6C-8 -10 -2 -11 3 -9L8 -10L12 -8L7 -6C5 -3 -1 -2 -5 -3L-11 -4Z', '#2e2c2e') + S('M-1 -3L-2 0M2 -3L2 0', '#2e2c2e', 0.8);
  // Lerche im Steigflug mit Gesang
  M.lerche = P('M0 0C-2 -1 -6 -6 -9 -5C-6 -3 -4 -1 -2 1ZM0 0C2 -1 6 -6 9 -5C6 -3 4 -1 2 1Z', '#7a6448') + E(0, 1, 1.8, 3, '#8a7050') + S('M5 -9q2 -2 4 0M8 -13q3 -3 6 0M12 -17q3 -3 7 0', C.tinte2, 0.6, O('.6'));
  // Amsel mit Halm im Schnabel (nach links)
  M.amsel = P('M-9 -9C-8 -13 -3 -14 1 -12C5 -10 8 -8 16 -11L16 -8C10 -5 4 -2 -2 -3C-6 -4 -9 -6 -9 -9Z', '#2a2828') + '<circle cx="-7.5" cy="-11.5" r="4" fill="#2a2828"/>' +
    P('M-11 -12L-15.5 -11L-11 -10Z', '#d49a3a') + '<circle cx="-8.4" cy="-12.6" r="0.9" fill="#d49a3a"/>' + S('M-2 -3L-3 1M1 -3L1 1', '#5a4a3a', 0.7) +
    S('M-13 -11Q-20 -14 -28 -8M-14 -10.5q-5 4 -11 4M-14 -11q-3 -4 -8 -6', '#d9c27c', 0.9);
  // Hase (sitzt, schaut nach links)
  M.hase = P('M-2 -21C-3 -29 -1 -35 1 -35C2 -31 1 -25 0 -21Z', '#9c7f60') + P('M-5 -20C-8 -27 -8 -33 -6 -34C-4 -30 -3 -25 -3 -20Z', '#b0916e') +
    P('M6 0C14 0 16 -8 13 -14C10 -19 2 -18 -2 -14C-5 -11 -6 -6 -4 -2C-3 0 0 0 6 0Z', '#a8896a') + E(-5, -17, 5.5, 4.5, '#a8896a') +
    E(2, -11, 6, 4, '#c4a98a', O('.5')) + '<circle cx="-6.6" cy="-18" r="0.9" fill="#2a2420"/>' + E(15, -4, 2.6, 2.4, '#efe6d6') + S('M-4 -1h4', '#7a6048', 0.7);
  // Kröte (nach rechts)
  M.kroete = P('M-8 0C-9 -6 -4 -9 1 -9C6 -9 9 -6 9 -3C9 -1 7 0 5 0Z', '#8a7652') + P('M-8 -1C-10 -4 -7 -6 -4 -3L-2 0Z', '#7a6648') +
    P(dots([[-3, -6, 0.9], [1, -7, 0.8], [-5, -3, 0.8], [3, -4, 0.9], [-1, -3, 0.7]]), '#5f5038') + '<circle cx="5" cy="-7.4" r="1.8" fill="#c9a24e"/><circle cx="5.3" cy="-7.4" r="0.8" fill="#221d18"/>';
  // Frosch (nach links, sitzt)
  M.frosch = P('M8 0C10 -5 6 -10 0 -10C-4 -10 -7 -8 -9 -5C-10 -2 -8 0 -5 0Z', '#6f8f44') + P('M7 -1C11 -3 11 -7 6 -6L3 0Z', '#5f7d3a') +
    E(-3, -3, 4.5, 2.2, '#c9cf8e', O('.7')) + '<circle cx="-5" cy="-9.4" r="2" fill="#6f8f44"/><circle cx="-5.2" cy="-9.6" r="0.9" fill="#1f1d18"/>' + S('M-9 -5q2 1 4 0', '#3f4f2a', 0.5);
  // Lamm (nach rechts)
  M.lamm = S('M-5 -5v5M-1 -5v5M4 -5v5M7 -5v5', '#4a4038', 1.4) + P(dots([[0, -9, 6], [5, -10, 5], [-5, -9, 5], [2, -13, 4.5], [-3, -12.5, 4]]), '#f2ebdc') +
    P(dots([[-4, -8, 2], [2, -7, 2.4]]), '#ddd3c0', O('.8')) + E(10, -13, 3.4, 4.4, '#ece1cf', ' transform="rotate(25 10 -13)"') + E(8, -16, 2.4, 1.1, '#d8c8b0', ' transform="rotate(-20 8 -16)"') + '<circle cx="11" cy="-13.5" r="0.7" fill="#2a2420"/>';
  // Mutterschaf (grast, Kopf unten)
  M.schaf = S('M-8 -6v6M-3 -6v6M5 -6v6M9 -6v6', '#3e3630', 1.6) + P(dots([[0, -12, 8], [7, -12, 7], [-7, -12, 7], [3, -17, 6], [-4, -17, 6], [10, -16, 5]]), '#e8e0cf') +
    P(dots([[-5, -10, 3], [4, -9, 3]]), '#d4c9b4', O('.7')) + P('M13 -14C17 -12 19 -6 18 -3C16 -2 14 -5 12 -9Z', '#3a332e');
  // Schmetterling (Farbe über fill der Gruppe)
  M.falter = P('M0 0C-4 -7 -10 -6 -9 -1C-8 2 -3 1 0 0C3 1 8 2 9 -1C10 -6 4 -7 0 0ZM0 0C-3 2 -6 5 -4 6C-2 7 -1 4 0 0C1 4 2 7 4 6C6 5 3 2 0 0Z', 'currentColor') + S('M0 -2v4', '#3a3028', 0.8);
  // Libelle (nach rechts)
  M.libelle = '<g fill="#eaf0ee" stroke="#7a8e98" stroke-width=".4" opacity=".85"><ellipse cx="-3" cy="-4" rx="7" ry="1.8" transform="rotate(-18 -3 -4)"/><ellipse cx="-3" cy="3" rx="7" ry="1.8" transform="rotate(14 -3 3)"/>' +
    '<ellipse cx="4" cy="-4" rx="6.5" ry="1.7" transform="rotate(18 4 -4)"/><ellipse cx="4" cy="3" rx="6" ry="1.6" transform="rotate(-14 4 3)"/></g>' + S('M-16 0.5L3 0', 'currentColor', 1.4) + '<circle cx="5" cy="0" r="1.8" fill="currentColor"/>';
  // Hummel
  M.hummel = E(-1, -6, 3.6, 4.6, '#eef2f2', ' opacity=".8" transform="rotate(-25 -1 -6)"') + E(3, -6, 3, 4, '#eef2f2', ' opacity=".7" transform="rotate(20 3 -6)"') +
    E(0, 0, 6, 4.4, '#3a302a') + P('M-2 -4.2C-1 -1 -1 1 -2 4.2L1 4.4C2 1 2 -1 1 -4.4Z', '#e0b44a') + P('M5 -2.6C6.2 -1 6.2 1 5 2.6L6.4 1.6C6.8 0 6.8 -.5 6.4 -1.6Z', '#efe6d0');
  // Star im Flug
  M.star = P('M-1 0L-12 -4L-9 -1L-2 2ZM1 0L12 -4L9 -1L2 2Z', '#2f3034') + P('M-5 1C-3 -1 3 -1 6 0.4L8 0.2L6 1.6C3 2.6 -2 2.6 -5 1.6L-8 2.4L-7 1Z', '#2f3034');
  // Ente (schwimmt nach links)
  M.ente = P('M-8 -4C-8 -8 -4 -9 -2 -8C0 -7 2 -6 8 -6C11 -6 12 -3 10 0L-6 0C-8 -1 -8 -2 -8 -4Z', '#9a8466') + '<circle cx="-6" cy="-9" r="3" fill="#5a6e52"/>' + P('M-9 -9L-12 -8.4L-9 -7.6Z', '#c9a24a');
  // Seerose: Blatt mit Kerbe und Blüte
  M.blatt = P('M0 0L11.3 -1.5A12 4.5 0 1 0 11.3 1.5Z', '#6f8e5a') + S('M-9 -1.5q9 -2 14 1', '#4f6f42', 0.4, O('.5'));
  M.rose = '<g fill="#f5efe6" stroke="#cdb9a8" stroke-width=".3">' + '<path d="M0 0C-5 -1 -9 -3 -9 -5C-5 -5 -2 -3 0 0ZM0 0C5 -1 9 -3 9 -5C5 -5 2 -3 0 0Z"/><path d="M0 0C-3 -3 -5 -7 -4 -9C-1 -7 0 -4 0 0ZM0 0C3 -3 5 -7 4 -9C1 -7 0 -4 0 0Z"/><path d="M0 0C-1 -4 -1 -8 0 -10C1 -8 1 -4 0 0Z"/></g>' + E(0, -2.6, 1.8, 1.2, '#e2c25a');
  // Rohrkolben / Schilfhalm-Gruppe
  M.schilf = S('M0 0Q-2 -20 -6 -36M4 0Q4 -24 6 -42M8 0Q12 -16 18 -26M-4 0Q-8 -10 -14 -16', '#7a8a50', 1, O('.9')) +
    P('M-6.4 -34l-1.6 -8a1.6 1.6 0 0 1 3 -.4l.4 8.2ZM6 -40l.2 -9a1.7 1.7 0 0 1 3.2 0l-.4 9Z', '#6b4a32') + S('M-8 -42l-1 -5M9.4 -49l.4 -5', '#6b5a40', 0.5);
  // Holzleiter (angelehnt, Höhe 60)
  M.leiter = S('M0 0L14 -60M10 2L24 -58', '#8a6a4a', 1.8) + S('M2 -6h10M4.5 -16h10M7 -26h10M9.5 -36h10M12 -46h10M14 -55h9', '#8a6a4a', 1.4);
  // Heuhocke (Heumandl)
  M.hocke = P('M-10 0C-10 -8 -6 -18 0 -22C6 -18 10 -8 10 0Z', '#d2b56a') + S('M-6 -4q6 -6 12 0M-4 -10q4 -4 8 0M0 -22v-4', '#a88a44', 0.7, O('.7'));
  // Wanderer-Stein: Felsbrocken
  M.fels = P('M-14 0C-16 -8 -10 -16 -2 -17C6 -18 14 -12 15 -4L14 0Z', '#a9a49a') + P('M-2 -17C2 -12 2 -6 -1 0L-14 0C-16 -8 -10 -16 -2 -17Z', '#8f8a82', O('.6')) + S('M-8 -6l5 -6M4 -14l3 4', '#6f6a64', 0.6, O('.5'));
  // Bergkristall (Gruppe von Prismen)
  M.kristall = '<g stroke="#8a9aa8" stroke-width=".5" stroke-linejoin="round">' +
    P('M-4 0L-6 -16L-2 -22L2 -16L1 0Z', '#e6eef2') + P('M-2 -22L2 -16L1 0L-1 0Z', '#c4d4de') +
    P('M2 0L4 -11L8 -15L11 -11L8 0Z', '#dfe9ee') + P('M8 -15L11 -11L8 0L7 0Z', '#bccdd8') + P('M-9 0L-12 -8L-10 -12L-6 -9L-5 0Z', '#e9f0f2') + '</g>' +
    S('M-4 -14l1 -4M5 -10l1 -2', '#ffffff', 0.7, O('.9'));
  // Trauerweide am Ufer (Breite etwa 60)
  M.trauerweide = (function () {
    var g = P('M-5 0C-2 -10 -5 -20 -1 -30L-6 -40L-3 -41L1 -33L6 -42L8 -41L3 -30C2 -20 5 -10 5 0Z', '#7d6650');
    g += P(blob(0, -46, 30, 13, 71, 0.3, 9), '#9fb27a', O('.85')) + P(blob(-8, -49, 16, 8, 72, 0.3, 8), '#c2cf96', O('.7'));
    var r = rng(73), d = '', d2 = '';
    for (var i = 0; i < 19; i++) {
      var u = i / 18 - 0.5, sx = u * 58, sy = -42 + Math.abs(u) * 10, len = 26 + r() * 14 - Math.abs(u) * 12;
      var seg = 'M' + n1(sx) + ' ' + n1(sy) + 'q' + n1(u * 16) + ' ' + n1(len * 0.35) + ' ' + n1(u * 10) + ' ' + n1(len);
      if (i % 2) d += seg; else d2 += seg;
    }
    return g + S(d, '#7a9458', 1.5, O('.75')) + S(d2, '#b0c284', 1.3, O('.85'));
  })();
  // Fachwerkhaus (Breite 56, nach links Giebel)
  M.fachwerk = P('M-28 0V-26H28V0Z', '#efe4cc') + S('M-28 -26H28M-28 -13H28M-28 0V-26M28 0V-26M-14 -26V0M14 -26V0M-28 -13L-14 -26M14 -13L28 -26M0 -26V-13', '#6a4a36', 1.3, O('.75')) +
    P('M-32 -24L0 -50L32 -24Z', '#8f5440') + S('M-32 -24L0 -50L32 -24', '#5e3426', 1, O('.5')) + P('M14 -40v-10h6v15Z', '#8a7a6e') +
    P('M-8 0V-10H-2V0Z', '#5a3a28') + '<rect x="4" y="-22" width="7" height="6" fill="#d6dccf" stroke="#6a4a36" stroke-width=".8"/><rect x="-22" y="-22" width="7" height="6" fill="#d6dccf" stroke="#6a4a36" stroke-width=".8"/>';
  // Steinkrug
  M.krug = P('M-7 0C-10 -4 -10 -14 -6 -20L-6 -24H6V-20C10 -14 10 -4 7 0Z', '#b78c5c') + P('M6 -20C12 -20 13 -12 8 -9', 'none', ' stroke="#9a7048" stroke-width="2"') +
    P('M-5 -16C-6 -10 -5 -5 -3 -2', 'none', ' stroke="#e8d3ac" stroke-width="1.4" opacity=".6"') + S('M-7 -18h14', '#6f8aa0', 1.2, O('.7'));
  // Bergbauernhütte mit Schindeldach und Steinen (Breite 70)
  M.huette = (function () {
    var g = P('M-30 0V-24H30V0Z', '#8a6446');
    var d = ''; for (var y = -21; y < 0; y += 4) d += 'M-30 ' + y + 'H30';
    g += S(d, '#5e4230', 0.6, O('.55')) + P('M-36 -22L0 -42L36 -22Z', '#7a6e64');
    var sh = ''; [-36, -31, -26].forEach(function (y) { var hw = n1(36 * (42 + y) / 20 - 1.5); sh += 'M' + (-hw) + ' ' + y + 'L' + hw + ' ' + y; });
    g += S(sh + 'M-24 -28l2 3M-10 -35l2 3M8 -33l2 3M22 -27l2 3M-30 -24l2 3M14 -24l2 3', '#4f4740', 0.6, O('.6'));
    g += E(-20, -27.6, 3, 1.6, '#b4aea4') + E(-6, -34.6, 2.8, 1.5, '#aaa49a') + E(10, -32.6, 3.2, 1.7, '#b4aea4') + E(24, -25.6, 2.8, 1.5, '#aaa49a') + E(0, -25.6, 2.6, 1.4, '#b4aea4');
    g += P('M18 -36v-12h6v10Z', '#7a7068') + P('M-6 0V-15H5V0Z', '#4e3424') + '<rect x="12" y="-17" width="9" height="7" fill="#d8d6c4" stroke="#4e3424" stroke-width=".9"/>' +
      P('M11 -9h11v3h-11Z', '#6e5038') + P(dots([[13, -10.4, 1.4], [16.5, -11, 1.5], [20, -10.4, 1.4]]), '#b84a3a') + S('M-26 -6h14M-24 -6v6M-14 -6v6', '#6e5038', 1.4);
    return g;
  })();
  // Heuwagen mit hoher Ladung (nach links)
  M.heuwagen = P('M-30 -14C-34 -30 -22 -44 0 -45C22 -44 34 -30 30 -14Z', '#d5bb6c') + P('M-24 -30C-14 -38 8 -40 22 -32', 'none', ' stroke="#b4974c" stroke-width="1" opacity=".6"') +
    P(blob(-6, -36, 14, 6, 81, 0.3, 8), '#ead48e', O('.7')) + S('M-30 -14H30M-28 -10H28', '#7a5a3e', 2) + S('M-30 -12L-46 -4', '#7a5a3e', 1.6) +
    '<g fill="none" stroke="#5a4030" stroke-width="1.8"><circle cx="-18" cy="-6" r="6"/><circle cx="18" cy="-6" r="6"/></g>' + S('M-24 -6h12M-18 -12v12M12 -6h12M18 -12v12', '#5a4030', 0.7);

  /* ---------- Szenen: Grund mit eigenem Himmel ----------
     o.sky [oben, unten, Halt], o.hills [fern, mitte, nah] (null lässt weg), o.y [y0, y1, y2],
     o.sun [x, y, Farbe], o.top (vor den Hügeln), o.lc (Lichtfarbe), o.noLight, o.vig */
  var SKY = {
    lenz: ['#d3dfe0', '#f5eedd'], sommer: ['#c6d9e3', '#f6ead2'], abend: ['#8b87a6', '#eac7a0', 0.82],
    nacht: ['#273049', '#4c4b62', 0.9], berg: ['#c3d3de', '#f2e9d6'], sturm: ['#8c929e', '#e8dcc4', 0.8]
  };
  function base(pid, o, body) {
    var sk = id('jsk'), fid = id('jwc'), seed = K.hash(pid) % 997, sky = o.sky || SKY.lenz, y = o.y || [90, 106, 128];
    var defs = '<defs><linearGradient id="' + sk + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sky[0] + '"/><stop offset="' + (sky[2] || 0.7) + '" stop-color="' + sky[1] + '"/></linearGradient>' +
      K.wcFilter(fid, 1.5, 0.05, seed % 50) + '</defs>';
    var b = '<rect width="240" height="160" fill="url(#' + sk + ')"/>';
    if (o.sun) b += '<circle cx="' + o.sun[0] + '" cy="' + o.sun[1] + '" r="26" fill="' + (o.sun[2] || C.sonne) + '" opacity=".2"/><circle cx="' + o.sun[0] + '" cy="' + o.sun[1] + '" r="11" fill="' + (o.sun[2] || C.sonne) + '" opacity=".75"/>';
    b += o.top || '';
    var h = o.hills || ['#c9d3ae', '#b4c393', '#a5b680'];
    if (h[0]) b += P(hill(y[0], 7, seed, 240, 160, 5), h[0], O('.9')) + ink(hillLine(y[0], 7, seed, 240, 5), 0.6, 0.22);
    if (h[1]) b += P(hill(y[1], 6, seed + 7, 240, 160, 6), h[1]);
    if (h[2]) b += P(hill(y[2], 5, seed + 3, 240, 160, 6), h[2], O('.8'));
    return svg('0 0 240 160', defs + '<g filter="url(#' + fid + ')">' + b + body + '</g>' + (o.over || '') +
      (o.noLight ? '' : light(240, 160, o.lc)) + vignette(240, 160, o.vig || 0.16));
  }
  function scene(pid, o, fn) {
    var f = function () { return fn(); };
    f.full = function () { return base(pid, o, fn()); };
    L.art.addScene(pid, f);
  }
  function F(inner) { return '<g transform="scale(-1 1)">' + inner + '</g>'; }
  /* Blumenfelder: ein Pfad je Farbe */
  function cups(list) {   // Krokus-Kelche [x, y, s]
    var d = '';
    list.forEach(function (c) { var s = c[2]; d += 'M' + n1(c[0] - 2 * s) + ' ' + n1(c[1] - 5 * s) + 'c' + n1(-s) + ' ' + n1(-3 * s) + ' 0 ' + n1(-6.5 * s) + ' ' + n1(2 * s) + ' ' + n1(-7 * s) + 'c' + n1(2 * s) + ' ' + n1(0.5 * s) + ' ' + n1(3 * s) + ' ' + n1(3.5 * s) + ' ' + n1(2 * s) + ' ' + n1(7 * s) + 'z'; });
    return d;
  }
  function stems(list, h) {
    var d = '';
    list.forEach(function (c) { d += 'M' + n1(c[0]) + ' ' + n1(c[1]) + 'v' + n1(-(h || 5) * c[2]); });
    return d;
  }
  function field(seed, n, x, y, w, h, s0, s1) {   // nach hinten kleiner
    var r = rng(seed), out = [];
    for (var i = 0; i < n; i++) { var t = r(); out.push([x + r() * w, y + t * h, s0 + t * (s1 - s0)]); }
    return out;
  }
  function bells(list, col) {   // nickende Glöckchen (Schneeglöckchen, Schlüsselblumen)
    var st = '', bl = '';
    list.forEach(function (c) {
      var s = c[2];
      st += 'M' + n1(c[0]) + ' ' + n1(c[1]) + 'q0 ' + n1(-7 * s) + ' ' + n1(2.5 * s) + ' ' + n1(-9 * s);
      bl += 'M' + n1(c[0] + 1.4 * s) + ' ' + n1(c[1] - 8.4 * s) + 'c' + n1(-1.6 * s) + ' ' + n1(2 * s) + ' ' + n1(-0.4 * s) + ' ' + n1(4.6 * s) + ' ' + n1(1.4 * s) + ' ' + n1(4.6 * s) + 'c' + n1(1.8 * s) + ' 0 ' + n1(2.6 * s) + ' ' + n1(-2.6 * s) + ' ' + n1(1.4 * s) + ' ' + n1(-4.4 * s) + 'z';
    });
    return S(st, '#6f8a52', 0.7, O('.8')) + P(bl, col);
  }
  function eggs(list) {   // [x, y, s, Farbe]: zwiebelschalengefärbt mit Blattabdruck
    var g = '';
    list.forEach(function (e) {
      var s = e[2];
      g += E(e[0], e[1], 3.3 * s, 4.3 * s, e[3]) + P('M' + n1(e[0] - 1.4 * s) + ' ' + n1(e[1] + 1.6 * s) + 'q' + n1(0.4 * s) + ' ' + n1(-2.6 * s) + ' ' + n1(2.6 * s) + ' ' + n1(-3.4 * s) + 'q' + n1(-0.4 * s) + ' ' + n1(2.6 * s) + ' ' + n1(-2.6 * s) + ' ' + n1(3.4 * s) + 'z', '#f0dcb8', O('.75'));
    });
    return g;
  }
  var ONION = ['#a4532e', '#c07a3e', '#8c4428', '#cf9858', '#b2663a'];

  /* ======================================================================
     Frühling – Szenen
     ====================================================================== */
  scene('fr_bach', { sky: SKY.lenz, hills: ['#c9d2b6', '#b9c49c', null], sun: [206, 30, '#efd58c'] }, function () {
    var g = cloud(70, 30, 34, 8, 11) + birdsFar([[150, 34, 0.8], [162, 28, 0.6]]);
    g += G(150, 104, 0.36, M.kopfweide) + G(98, 103, 0.3, F(M.kopfweide)) + G(196, 106, 0.4, M.kopfweide);
    g += P(hill(118, 4, 5, 240, 160, 6), '#adbb8c');
    // tauender Bach
    g += P('M110 106C118 111 128 115 121 122C112 131 84 136 70 146C60 152 52 157 48 162L120 162C124 152 138 142 152 134C166 126 152 116 130 106Z', '#a6bfca');
    g += P('M118 110C124 114 126 118 120 123C110 131 92 136 80 144C92 140 112 134 128 124C136 118 132 113 124 109Z', '#d4e0e0', O('.7'));
    g += S('M88 150q6 -2 12 0M104 140q5 -2 10 0M126 126q4 -2 8 0M70 156q6 -2 12 0', '#eef1ea', 0.8, O('.8'));
    g += P(blob(98, 139, 9, 2.2, 3, 0.4, 7), '#eef0ea') + P(blob(140, 129, 7, 1.8, 4, 0.4, 7), '#eef0ea') + P(blob(60, 153, 9, 2.4, 5, 0.4, 7), '#e6ebe6');
    // Schneereste am Ufer
    g += P(blob(30, 132, 24, 4, 6, 0.4, 9), '#f0eee6', O('.9')) + P(blob(200, 124, 20, 3.4, 7, 0.4, 9), '#f0eee6', O('.85')) + P(blob(176, 150, 16, 3, 8, 0.4, 8), '#eeece4', O('.8'));
    // Steg über den Bach
    g += S('M96 133v9M148 126v9M122 129v9', '#6a5038', 1.4) + P('M90 131L154 123L155 126.4L91 134.6Z', '#9a7a58') + S('M100 130.5l1 3M110 129.3l1 3M120 128l1 3M130 126.8l1 3M140 125.5l1 3', '#6e5440', 0.5, O('.6'));
    g += S('M92 131L93 119L153 111L154 123M93 119L92 131M123 115v12', '#7a5e44', 1);
    // Kopfweiden mit Kätzchen
    g += G(40, 132, 1.05, M.kopfweide) + G(196, 126, 0.92, F(M.kopfweide));
    g += P(dots(field(9, 7, 160, 140, 70, 16, 1, 1.4)), '#e2c35a');   // Huflattich
    g += blades(10, 18, 0, 160, 240, 12, '#7a8f58', 0.8);
    return g;
  });

  scene('fr_wiese', { sky: SKY.lenz, hills: ['#cdd5ba', null, null], sun: [40, 28, '#efd58c'] }, function () {
    var g = cloud(150, 24, 40, 8, 21, '.6');
    g += P('M-10 170V122C50 118 140 98 250 74V170Z', '#bcc79e') + P('M-10 170V138C70 132 160 116 250 100V170Z', '#adbb8a', O('.7'));
    g += S('M-10 122C50 118 140 98 250 74', '#6f7a5a', 0.6, O('.3'));
    // Schneereste im Schatten der Birken
    g += P(blob(182, 92, 30, 4.4, 22, 0.35, 9), '#f2f0ea', O('.9')) + P(blob(122, 110, 18, 3.2, 23, 0.4, 8), '#f2f0ea', O('.85')) + P(blob(60, 128, 14, 2.6, 24, 0.4, 8), '#eeece4', O('.7'));
    g += G(212, 80, 0.95, M.birke) + G(140, 100, 0.72, F(M.birke)) + G(186, 89, 1.08, F(M.birke)) + G(164, 96, 0.8, M.birke);
    // Krokusse und Schneeglöckchen
    var kr = field(25, 46, 0, 112, 240, 46, 0.7, 1.6).filter(function (c) { return c[1] > 128 - c[0] * 0.12; });
    var kr2 = kr.filter(function (c, i) { return i % 4 === 1; }), kr1 = kr.filter(function (c, i) { return i % 4 !== 1; });
    g += S(stems(kr, 4), '#7a9058', 0.7, O('.85')) + P(cups(kr1), '#9a7ab8') + P(cups(kr2), '#c8b6dc') + P(cups(kr1.map(function (c) { return [c[0] + 0.5 * c[2], c[1] - 0.5 * c[2], c[2] * 0.4]; })), '#e6d2ea', O('.6'));
    g += bells(field(26, 16, 10, 118, 200, 40, 0.8, 1.3).filter(function (c) { return c[1] > 128 - c[0] * 0.12; }), '#f4f2ea');
    g += blades(27, 16, 0, 160, 240, 10, '#7a8f58', 0.8);
    return g;
  });

  scene('fr_teich', { sky: SKY.abend, hills: ['#8e8c9c', '#7d8574', null], y: [96, 112, 0], lc: '#f2d6b4', vig: 0.28 }, function () {
    var g = P('M196 24a9 9 0 1 0 7 14a7 7 0 1 1 -7 -14Z', '#f0e2b8') + P(dots([[40, 20, 0.9], [78, 12, 0.7], [128, 26, 0.8], [168, 14, 0.6], [222, 52, 0.7]]), '#f4ead0');
    g += cloud(96, 50, 44, 5, 31, '.35');
    // Teich, spiegelt den Abendhimmel
    g += P(blob(120, 132, 112, 18, 32, 0.12, 12), '#b8a8ac') + P(blob(132, 128, 70, 7, 33, 0.25, 10), '#ecc9a4', O('.6'));
    g += S('M60 136q12 -2 24 0M150 140q10 -2 20 0M100 146q8 -2 16 0', '#efd8bc', 0.8, O('.7'));
    // Laich
    var la = scatter(34, 26, 84, 132, 22, 7, 1, 1.6).concat(scatter(35, 18, 150, 136, 16, 6, 1, 1.5));
    g += P(dots(la), '#dad8c8', O('.8')) + P(dots(la.map(function (c) { return [c[0], c[1], 0.45]; })), '#2e2a26', O('.8'));
    // Schilf und Rohrkolben
    g += G(26, 140, 1.2, M.schilf) + G(206, 136, 1.05, F(M.schilf)) + G(190, 140, 0.8, M.schilf) + G(46, 142, 0.7, F(M.schilf));
    g += P(hill(148, 3, 36, 240, 160, 6), '#6f7458');
    g += G(70, 152, 1.3, M.kroete) + G(160, 154, 1.15, F(M.kroete));
    g += blades(37, 14, 0, 160, 240, 9, '#5f6a48', 0.8);
    return g;
  });

  scene('fr_hecke', { sky: SKY.lenz, hills: ['#c7d0b2', '#b6c296', '#a8b787'], y: [88, 104, 132], sun: [36, 26, '#efd58c'] }, function () {
    var g = cloud(170, 28, 36, 7, 41, '.65') + birdsFar([[120, 30, 0.7]]);
    // Acker hinter der Hecke
    g += P('M-10 106C60 100 160 98 250 102V112C150 108 60 110 -10 116Z', '#b49a74', O('.6')) + S('M20 108l200 -6M20 112l200 -4', '#8c7458', 0.5, O('.4'));
    g += hedge(41, -20, 120, 124, 46) + hedge(45, 100, 260, 122, 52);
    // Pfahl mit Amsel
    g += P('M40 160L42 120H48L49 160Z', '#8a6a4c') + S('M43 126v32', '#5e4634', 0.5, O('.5')) + G(47, 120, 1.75, M.amsel);
    g += P(dots(scatter(42, 12, 50, 126, 170, 30, 0.6, 1)), '#f6f0ec', O('.85'));
    g += P(dots(field(43, 10, 70, 140, 160, 18, 0.9, 1.4)), '#f2eee2') + P(dots(field(43, 10, 70, 140, 160, 18, 0.4, 0.5)), '#e0c35a');
    g += blades(44, 20, 0, 160, 240, 11, '#748a55', 0.8);
    return g;
  });

  scene('fr_ostern', { sky: SKY.lenz, hills: ['#ccd5b4', '#bcc79c', '#b0be8e'], y: [88, 104, 130], sun: [212, 26, '#efd58c'] }, function () {
    var g = cloud(70, 24, 30, 7, 51, '.6');
    g += G(196, 106, 0.8, M.fachwerk);
    // Gartenzaun
    var pk = ''; for (var x = 4; x < 240; x += 9) pk += 'M' + x + ' 122v-16l2 -3l2 3v16z';
    g += P(pk, '#d8c8a8', O('.9')) + S('M0 110H240M0 118H240', '#a88a64', 1);
    // Osterstrauß im Krug
    var br = 'M84 116Q76 90 60 64M84 116Q84 84 82 46M86 116Q96 88 110 62M84 116Q70 100 52 92M86 116Q102 104 118 96M83 100Q72 74 70 52M86 96Q96 72 100 50';
    g += S(br, '#6e5444', 0.9) + P(dots(scatter(52, 26, 50, 46, 70, 56, 0.8, 1.4)), '#b7c77e', O('.8'));
    g += S('M60 64v5M82 46v6M110 62v5M52 92v5M118 96v5M70 52v6M100 50v6M76 74v5M94 80v6', '#6e5444', 0.3);
    g += eggs([[60, 73, 1, ONION[0]], [82, 56, 1, ONION[1]], [110, 71, 1, ONION[2]], [52, 101, 0.95, ONION[3]], [118, 105, 1, ONION[4]], [70, 62, 0.9, ONION[3]], [100, 60, 0.95, ONION[0]], [76, 83, 0.9, ONION[2]], [94, 90, 1, ONION[1]]]);
    g += G(85, 140, 1.15, M.krug);
    g += eggs([[124, 150, 1.1, ONION[1]], [133, 152, 1.1, ONION[0]], [128.5, 146, 1, ONION[3]]]);
    g += G(184, 150, 1.4, M.hase);
    g += P(dots(field(53, 12, 10, 136, 220, 20, 0.9, 1.4)), '#f2eee2') + P(dots(field(54, 8, 10, 138, 220, 20, 1, 1.5)), '#e6c24e', O('.9'));
    g += blades(55, 26, 0, 160, 240, 12, '#748a55', 0.8);
    return g;
  });

  scene('fr_acker', { sky: SKY.lenz, hills: ['#c8d0ae', '#bcc59a', null], y: [86, 98, 0], sun: [200, 26, '#efd58c'] }, function () {
    var g = cloud(110, 26, 40, 7, 61, '.6') + K.blossomTree(28, 100, 0.42, 5) + tree(212, 99, 0.4, 6);
    g += P('M-10 104C80 98 170 98 250 102V170H-10Z', '#a8845f');
    var d1 = '', d2 = '';
    for (var x = -80; x <= 320; x += 14) {
      var top = 120 + (x - 120) * 0.356;
      var seg = 'M' + n1(x) + ' 162L' + n1(top) + ' 102';
      if (x % 28) d1 += seg; else d2 += seg;
    }
    g += S(d1, '#7a5a40', 1.6, O('.55')) + S(d2, '#c9a77c', 1.2, O('.6'));
    // noch ungepflügter Streifen
    g += P('M-10 103C20 102 50 101 72 100L22 170H-10Z', '#adb385', O('.9')) + blades(62, 14, -6, 168, 50, 6, '#8a9a62', 0.6);
    g += G(92, 134, 1.15, M.pflug);
    g += P('M128 134C150 134 190 138 250 150V160C190 150 150 140 126 137Z', '#6e4e36', O('.45'));
    g += G(178, 144, 1.1, M.kraehe) + G(206, 152, 1.2, F(M.kraehe)) + G(152, 154, 1.25, M.kraehe);
    g += birdsFar([[190, 60, 1.2], [214, 70, 1]], '#2e2c2e', 1.2);
    g += G(60, 44, 0.75, M.lerche);
    return g;
  });

  scene('fr_kraeuter', { sky: SKY.lenz, hills: ['#ccd4b2', '#bac69a', null], y: [88, 104, 0], sun: [34, 26, '#efd58c'] }, function () {
    var g = cloud(96, 22, 30, 6, 71, '.6') + K.blossomTree(214, 106, 0.8, 7) + G(140, 106, 1.15, M.fachwerk);
    g += P('M-10 170V112C80 110 160 108 250 110V170Z', '#b2c08f');
    g += P('M116 170L122 118H132L146 170Z', '#d9ccb0');
    function bed(d, front, back, seed) {
      var out = P(d, '#8a6a4e'), st = [], r = rng(seed);
      for (var i = 0; i <= 14; i++) { var t = i / 14; st.push([front[0] + (front[2] - front[0]) * t, front[1] + (front[3] - front[1]) * t + (r() - 0.5), 2.6 + r() * 0.9]); }
      for (i = 0; i <= 16; i++) { var u = i / 16; st.push([back[0] + (back[2] - back[0]) * u, back[1] + (back[3] - back[1]) * u, 1.5 + r() * 0.5]); }
      return out + P(dots(st), '#b6ae9e') + P(dots(st.map(function (c) { return [c[0] - c[2] * 0.3, c[1] - c[2] * 0.35, c[2] * 0.45]; })), '#d6d0c2', O('.8'));
    }
    g += bed('M10 125L112 121L118 148L2 154Z', [2, 154, 118, 148], [10, 125, 112, 121], 72);
    g += bed('M138 120L234 117L242 142L146 146Z', [146, 146, 242, 142], [138, 120, 234, 117], 73);
    // Kräuter: Schnittlauch, Petersilie, Salbei; Salat und Liebstöckel
    var sch = field(74, 16, 14, 126, 40, 18, 0.8, 1.2);
    g += S(stems(sch, 8), '#6f9050', 1.1) + P(dots(sch.filter(function (c, i) { return i % 3 === 0; }).map(function (c) { return [c[0], c[1] - 8.5 * c[2], 1.8]; })), '#a98ab8');
    g += P(dots(field(75, 18, 58, 126, 50, 20, 2, 3.2)), '#5f8448') + P(dots(field(76, 12, 60, 124, 46, 20, 1.2, 2)), '#86a866', O('.8'));
    g += P(dots(field(77, 9, 150, 122, 40, 18, 3, 4.6)), '#a2b896') + P(dots(field(78, 9, 192, 120, 44, 18, 3.4, 4.6)), '#9cc072') + P(dots(field(79, 9, 194, 119, 42, 18, 1.4, 2.2)), '#c4da9a', O('.8'));
    g += G(124, 156, 1.1, P('M-8 0V-12H8V0Z', '#8a9298') + S('M8 -9L16 -16M-7 -12C-8 -18 6 -18 6 -12', '#7a8288', 1.2) + E(16.5, -16.5, 2, 1.2, '#7a8288'));
    g += blades(80, 14, 0, 160, 240, 8, '#748a55', 0.8);
    return g;
  });

  scene('fr_laemmer', { sky: SKY.lenz, hills: ['#cad3b0', '#bac79a', '#adbc8c'], y: [86, 102, 124], sun: [120, 24, '#efd58c'] }, function () {
    var g = cloud(40, 30, 30, 6, 81, '.6') + cloud(200, 22, 28, 6, 82, '.5');
    g += K.blossomTree(128, 100, 0.55, 3) + K.blossomTree(170, 104, 0.7, 4) + K.blossomTree(36, 116, 0.95, 1) + K.blossomTree(214, 114, 1.05, 2);
    var po = ''; for (var x = 6; x < 240; x += 26) po += 'M' + x + ' ' + n1(126 - x * 0.03) + 'v-16';
    g += S(po, '#7a6048', 2) + S('M0 114L240 107M0 121L240 114', '#9c8062', 1.3);
    g += P(dots(field(83, 30, 0, 126, 240, 32, 0.7, 1.3)), '#f2efe4', O('.9')) + P(dots(field(83, 30, 0, 126, 240, 32, 0.3, 0.5)), '#dcc060');
    g += G(64, 146, 1.55, M.schaf) + G(108, 150, 1.35, M.lamm) + G(156, 136, 1.15, M.lamm, -14) + G(198, 152, 1.4, F(M.lamm));
    g += blades(84, 22, 0, 160, 240, 10, '#748a55', 0.8);
    return g;
  });

  scene('fr_rain', { sky: SKY.lenz, hills: ['#c9d2ae', '#aebf82', null], y: [86, 100, 0], sun: [210, 24, '#efd58c'] }, function () {
    var g = cloud(80, 26, 36, 7, 91, '.6');
    var rows = ''; for (var x = -40; x <= 300; x += 10) rows += 'M' + x + ' 104L' + n1(120 + (x - 120) * 1.6) + ' 122';
    g += S(rows, '#c4d098', 0.9, O('.6'));
    g += K.blossomTree(218, 122, 0.95, 95) + tree(186, 116, 0.5, 96);
    g += P('M-10 170V122C60 112 160 116 250 128V170Z', '#b8c48e') + S('M-10 122C60 112 160 116 250 128', '#6f7a54', 0.6, O('.35'));
    g += blades(97, 40, 0, 162, 240, 16, '#8a9c62', 0.7);
    // Schlüsselblumen
    var pr = field(92, 24, 4, 124, 232, 34, 0.9, 1.7), st = '', bl = [];
    pr.forEach(function (c, i) {
      var tx = c[0] + (i % 2 ? 1 : -1), ty = c[1] - 12 * c[2];
      st += 'M' + n1(c[0]) + ' ' + n1(c[1]) + 'Q' + n1(c[0]) + ' ' + n1(c[1] - 6 * c[2]) + ' ' + n1(tx) + ' ' + n1(ty);
      for (var k = 0; k < 5; k++) bl.push([tx + (k - 2) * 1.5 * c[2], ty + (2 - Math.abs(k - 2)) * -0.6 * c[2] + 2 * c[2], 1.3 * c[2]]);
    });
    g += S(st, '#7a9456', 0.8) + P(dots(bl), '#e3c04a') + P(dots(bl.map(function (b) { return [b[0], b[1] + b[2] * 0.4, b[2] * 0.4]; })), '#c8862e', O('.7'));
    g += P(dots(pr.map(function (c) { return [c[0] - 3, c[1], 3 * c[2]]; })), '#8fa668', O('.7'));
    // Wiesenschaumkraut
    var sk = field(93, 18, 0, 120, 240, 36, 0.9, 1.5), st2 = '', bl2 = [];
    sk.forEach(function (c) { st2 += 'M' + n1(c[0]) + ' ' + n1(c[1]) + 'v' + n1(-16 * c[2]); for (var k = 0; k < 4; k++) bl2.push([c[0] + (k % 2 ? 1.6 : -1.6) * c[2], c[1] - 16 * c[2] - (k > 1 ? 1.8 : 0) * c[2], 1.4 * c[2]]); });
    g += S(st2, '#7f9858', 0.6) + P(dots(bl2), '#dccbe2');
    g += G(70, 70, 1.4, '<g color="#e2d27a">' + M.falter + '</g>', -12) + G(160, 58, 1.2, '<g color="#f1ece0">' + M.falter + P(dots([[-7.5, -3, 1.8], [7.5, -3, 1.8]]), '#d88a3a') + '</g>', 16);
    g += S('M58 82q-20 10 -36 4M150 66q18 14 40 10', C.tinte2, 0.5, ' stroke-dasharray="2 3" opacity=".5"');
    g += blades(94, 24, 0, 160, 240, 12, '#748a55', 0.8);
    return g;
  });

  scene('fr_maien', { sky: SKY.lenz, hills: ['#ccd4b2', '#bcc79c', null], y: [86, 102, 0], sun: [36, 24, '#efd58c'] }, function () {
    var g = cloud(170, 26, 34, 6, 101, '.55');
    g += P('M84 100v-30l6 -10l6 10v30Z', '#e6dccb') + P('M82 72l8 -24l8 24Z', '#8f5440') + G(44, 108, 0.8, M.fachwerk) + G(150, 104, 0.62, F(M.fachwerk));
    g += P('M-10 170V114C80 110 160 110 250 116V170Z', '#b4c290') + E(120, 146, 86, 12, '#d8c9a8', O('.8'));
    // Maibaum: Birkenstamm, grüne Krone, Kranz und Bänder
    g += P('M118 150L119 22H121L122 150Z', '#ece4d4') + S('M119 40h2M120 60h2M119 82h2M120 104h2M119 126h2', '#3b3631', 1.2, O('.8'));
    g += P('M120 4C126 10 130 20 128 30C124 26 122 28 120 32C118 28 116 26 112 30C110 20 114 10 120 4Z', '#93ad6c') + S('M120 8q-4 10 -6 20M120 8q4 10 7 18M120 10v18', '#6f8a48', 0.6, O('.7')) + P(dots(scatter(103, 14, 112, 8, 16, 22, 0.7, 1.2)), '#c4d496', O('.9'));
    var rb = [['#a8503e', -16], ['#d0a04a', -9], ['#6f86a8', 9], ['#8fa860', 16], ['#b07a9a', -3]];
    rb.forEach(function (r, i) { g += S('M' + (120 + r[1] * 0.8) + ' 44C' + (120 + r[1] * 1.6) + ' 70 ' + (120 + r[1] * 1.2 - 6) + ' 96 ' + (120 + r[1] * 2.6) + ' ' + (126 + i * 3), r[0], 1.3, O('.9')); });
    g += E(120, 42, 15, 4, 'none', ' stroke="#6f8a48" stroke-width="3.2"') + P(dots([[106, 42, 1.4], [112, 45.5, 1.4], [121, 46, 1.4], [130, 45, 1.4], [134.5, 41, 1.4], [114, 38.5, 1.2], [126, 38.4, 1.2]]), '#e6c24e') + P(dots([[109, 44.5, 1.2], [126, 46, 1.2], [132, 39, 1.1], [118, 38, 1]]), '#c8604a');
    // Apfelbaum mit Bienenschwarm
    g += K.blossomTree(206, 150, 1.25, 104);
    g += S('M200 104q-6 -2 -10 2', '#7d6450', 1.2) + P('M186 106C182 112 184 122 190 126C196 122 196 112 192 106Z', '#8e6a36') + P(dots(scatter(105, 10, 184, 108, 10, 16, 0.5, 0.8)), '#d8b04a', O('.8'));
    g += P(dots(scatter(106, 16, 168, 96, 40, 40, 0.5, 0.7)), '#4a3a2a', O('.7'));
    g += K.blossomTree(26, 146, 0.9, 107);
    g += blades(108, 18, 0, 160, 240, 10, '#748a55', 0.8);
    return g;
  });

  /* ======================================================================
     Sommer – Szenen
     ====================================================================== */
  // Bergkette mit Schneefeldern (für Szenen 240 breit; w/x0 für Karten)
  function peaks(seed, y, amp, col, snow, w, n) {
    var r = rng(seed), pts = [], d, sn = '';
    w = w || 240; n = n || 7;
    for (var i = 0; i <= n; i++) pts.push([-10 + i * (w + 20) / n + (r() - 0.5) * w / n * 0.6, y - (i % 2 ? amp * (0.55 + r() * 0.45) : amp * (0.2 + r() * 0.35))]);
    pts = pts.reduce(function (a, p, i) {   // Schultern zwischen Gipfel und Sattel
      if (i) { var q = a[a.length - 1], t = 0.35 + r() * 0.3; a.push([q[0] + (p[0] - q[0]) * t, q[1] + (p[1] - q[1]) * (0.3 + r() * 0.4) - amp * 0.06]); }
      a.push(p); return a;
    }, []);
    d = 'M' + pts.map(function (p) { return n1(p[0]) + ' ' + n1(p[1]); }).join('L') + 'L' + (w + 10) + ' ' + (y + amp) + 'L-10 ' + (y + amp) + 'Z';
    if (snow) pts.forEach(function (p, i) {
      if (i % 4 !== 2) return;
      var k = amp * 0.16;
      sn += 'M' + n1(p[0] - k * 1.3) + ' ' + n1(p[1] + k * 1.1) + 'L' + n1(p[0]) + ' ' + n1(p[1]) + 'L' + n1(p[0] + k * 1.2) + ' ' + n1(p[1] + k) + 'l' + n1(-k * 0.5) + ' ' + n1(k * 0.3) + 'l' + n1(-k * 0.5) + ' ' + n1(-k * 0.4) + 'l' + n1(-k * 0.5) + ' ' + n1(k * 0.5) + 'Z';
    });
    var ridge = ''; pts.forEach(function (p, i) { if (i % 4 === 2) ridge += 'M' + n1(p[0]) + ' ' + n1(p[1]) + 'q' + n1(amp * 0.1) + ' ' + n1(amp * 0.4) + ' ' + n1(amp * 0.04) + ' ' + n1(amp * 0.8); });
    return P(d, col) + P(d, '#f0e6d8', O('.2') + ' transform="translate(' + n1(amp * 0.1) + ' ' + n1(amp * 0.08) + ')"') + S(ridge, mix(col, '#3a3a48', 0.35), 0.6, O('.35')) + (sn ? P(sn, '#f4f1ea', O('.9')) : '');
  }
  M.kuh = S('M-8 -6v6M-4 -6v6M5 -6v6M9 -6v6', '#4a3a2e', 1.4) + P('M-12 -9C-12 -14 -6 -15 0 -15C6 -15 11 -14 11 -10L11 -5L-11 -5Z', '#9a6a44') +
    P(dots([[2, -11, 3], [-5, -9, 2.2]]), '#efe6d6') + P('M-11 -12L-17 -10L-17 -6L-12 -6Z', '#9a6a44') + S('M11 -13q3 3 2 9', '#6a4a34', 0.8) + E(-14, -9, 1.6, 1.4, '#c49a7a');
  M.reiher = P('M0 -14C4 -16 9 -14 10 -10C8 -8 3 -8 0 -10Z', '#9aa0a4') + S('M1 -13C-2 -18 2 -22 -1 -25M-1 -25l-6 1', '#8a9094', 1.1) + S('M4 -8L3 0M6 -8L7 0', '#6a6a64', 0.6);
  function glow(r, col, op) {
    var gid = id('glut');
    return '<radialGradient id="' + gid + '"><stop offset="0" stop-color="' + col + '" stop-opacity="' + op + '"/><stop offset="1" stop-color="' + col + '" stop-opacity="0"/></radialGradient><circle cy="-10" r="' + r + '" fill="url(#' + gid + ')"/>';
  }
  function fire(x, y, s) {
    return G(x, y, s, glow(46, '#f0a050', 0.55) +
      S('M-14 0L12 -6M-12 -6L14 0M-4 1L2 -8', '#3a2a22', 2.6) +
      P('M-10 -3C-12 -12 -6 -16 -4 -24C-2 -18 2 -20 0 -30C6 -22 10 -16 10 -4Z', '#c8582e') + P('M-6 -3C-8 -10 -3 -13 -2 -19C0 -14 3 -16 2 -23C6 -15 7 -10 6 -3Z', '#e69a3e') +
      P('M-3 -3C-4 -8 -1 -10 0 -14C2 -10 3 -8 3 -3Z', '#f4d27a') + P(dots([[-4, -34, 0.8], [3, -40, 0.7], [-1, -46, 0.6], [6, -32, 0.7], [-7, -42, 0.5], [1, -52, 0.5]]), '#f2c66a'));
  }
  function wreath(x, y, s) {
    return G(x, y, s, '<ellipse rx="10" ry="3" fill="none" stroke="#5f7a44" stroke-width="2.6"/>' + P(dots([[-8, -1, 1.2], [-3, 2.4, 1.2], [4, 2.2, 1.2], [9, 0, 1.1], [2, -2.6, 1], [-6, -2.2, 1]]), '#efe8d4') +
      P(dots([[-5.5, 1.6, 1], [7, 1.4, 1], [-1, -2.8, 0.9]]), '#d6a84a') + P('M-.8 -2v-5h1.6v5Z', '#efe6cc') + P('M0 -11C-1.4 -9 -1 -7.6 0 -7.2C1 -7.6 1.4 -9 0 -11Z', '#f2c66a'));
  }

  scene('so_seerosen', { sky: SKY.sommer, hills: ['#b7c49a', '#a3b688', null], y: [82, 92, 0], sun: [190, 26] }, function () {
    var g = cloud(70, 28, 38, 8, 111, '.65');
    g += P(dots(field(112, 22, -6, 92, 252, 6, 5, 9)), '#7f9a66', O('.85'));
    g += P('M-10 96H250V170H-10Z', '#9bb6b9') + P('M-10 96H250V104H-10Z', '#b6c8bc', O('.7')) + S('M10 110H90M130 114H230M30 124H120M150 132H220', '#cbdad4', 0.8, O('.6'));
    var pads = [[40, 112, 1.1, 8], [86, 118, 1.3, -20], [168, 112, 1, 30], [206, 126, 1.5, -10], [30, 140, 1.9, 15], [70, 150, 2.2, -30], [176, 150, 2.1, 160], [214, 104, 0.8, 0], [126, 108, 0.9, 200], [226, 146, 1.4, 90]];
    pads.forEach(function (p) { g += G(p[0], p[1], p[2], M.blatt, p[3]); });
    g += G(120, 140, 2.6, M.blatt, -160) + E(120, 140, 36, 8, 'none', ' stroke="#d4e0da" stroke-width=".6" opacity=".7"');
    [[46, 110, 1.1], [94, 115, 1.25], [180, 146, 1.9], [210, 122, 1.3], [62, 146, 1.8]].forEach(function (p) { g += G(p[0], p[1], p[2], M.rose); });
    g += G(120, 138, 1.6, M.frosch);
    g += G(12, 162, 1.3, M.schilf) + G(232, 160, 1.15, F(M.schilf));
    return g;
  });

  scene('so_steg', { sky: ['#d3dcdc', '#f1e8d6'], hills: ['#c3cbbd', null, null], y: [90, 0, 0], sun: [60, 30, '#efd58c'], vig: 0.14 }, function () {
    var g = P(dots(field(121, 18, -6, 92, 252, 5, 4, 7)), '#a4b4a0', O('.8'));
    g += P('M-10 96H250V170H-10Z', '#abc0c1') + P(blob(120, 100, 140, 6, 122, 0.3, 10), '#eeebe2', O('.7')) + P(blob(170, 116, 80, 4, 123, 0.3, 9), '#eeebe2', O('.45'));
    g += S('M140 132q8 -2 16 0M60 120q8 -2 16 0M190 146q10 -2 20 0', '#e2ebe6', 0.8, O('.7'));
    g += G(30, 110, 1, M.reiher);
    // Kahn
    g += P('M118 132C140 137 172 137 196 128L192 137C170 144 140 144 122 139Z', '#6a503c') + P('M124 133C144 137 170 137 190 130L189 132C168 139 144 139 125 135Z', '#9a7a58') + S('M150 136L176 120', '#8a6a4a', 1.2);
    g += S('M126 142q30 4 64 -4', '#7a9096', 0.6, O('.6'));
    // Steg
    g += S('M24 160v-18M60 150v-16M92 140v-14M116 132v-12', '#5e4834', 1.6) + P('M-10 148L122 116L130 118L4 160Z', '#9b7b5a');
    g += S('M10 150l6 3M30 144l7 3M50 139l7 3M70 134l6 3M90 129l6 2.6M108 124l6 2.4', '#6a5038', 0.5, O('.6')) + S('M122 116v-10', '#5e4834', 1.6);
    // Netze zum Trocknen
    g += S('M198 142V90M230 144V92', '#6a5038', 1.6) + P('M198 94Q214 102 230 96L228 130Q214 126 200 132Z', '#8a8476', O('.35'));
    var net = ''; for (var i = 0; i < 7; i++) net += 'M' + (200 + i * 4.4) + ' 96L' + (204 + i * 4) + ' 130M' + (200 + i * 4.4) + ' 130L' + (204 + i * 4) + ' 97';
    g += S(net, '#6e6a60', 0.35, O('.6')) + S('M198 94Q214 102 230 96', '#6e6a60', 0.7);
    return g;
  });

  scene('so_schilf', { sky: SKY.sommer, hills: ['#bcc69c', null, null], y: [90, 0, 0], sun: [200, 24] }, function () {
    var g = cloud(80, 26, 34, 7, 131, '.6');
    g += P('M-10 100H250V170H-10Z', '#a2bcbd') + S('M60 112H180M40 124H140M120 138H210', '#c8d8d2', 0.8, O('.6'));
    function reeds(seed, x, w, y, h) {
      var r = rng(seed), d = '', pl = '';
      for (var i = 0; i < 22; i++) {
        var bx = x + r() * w, bh = h * (0.6 + r() * 0.5), lean = (r() - 0.3) * 10;
        d += 'M' + n1(bx) + ' ' + y + 'q' + n1(lean * 0.3) + ' ' + n1(-bh * 0.6) + ' ' + n1(lean) + ' ' + n1(-bh);
        if (i % 3 === 0) pl += 'M' + n1(bx + lean) + ' ' + n1(y - bh) + 'c' + n1(-3) + ' ' + n1(4) + ' ' + n1(-1) + ' ' + n1(10) + ' ' + n1(2) + ' ' + n1(12) + 'c' + n1(2) + ' ' + n1(-3) + ' ' + n1(1) + ' ' + n1(-9) + ' ' + n1(-2) + ' ' + n1(-12) + 'z';
      }
      return S(d, '#7e9052', 1, O('.9')) + P(pl, '#a88a68', O('.85'));
    }
    g += reeds(132, -4, 70, 150, 120) + reeds(133, 170, 74, 148, 110);
    g += G(88, 140, 1.1, M.schilf) + G(160, 142, 1.2, F(M.schilf));
    g += G(130, 120, 0.8, P('M-6 0C-6 -4 -2 -6 2 -5L5 -7L7 -6L5 -4C6 -2 4 0 0 0Z', '#3a3634') + P('M5 -7L8 -6.4L5.6 -5.6Z', '#b8503a'));
    g += G(112, 70, 1.25, '<g color="#4f7fa6">' + M.libelle + '</g>', -8) + G(168, 96, 1, '<g color="#6f9a52">' + M.libelle + '</g>', 12);
    g += reeds(134, 0, 240, 168, 30);
    return g;
  });

  scene('so_bad', { sky: SKY.sommer, hills: ['#bcc79c', null, null], y: [88, 0, 0], sun: [200, 24] }, function () {
    var g = cloud(110, 24, 30, 6, 141, '.6');
    g += P('M-10 96H250V170H-10Z', '#9ebbc0') + S(arcs([[100, 112, 1.4], [150, 104, 1], [190, 116, 1.4], [130, 124, 1.6], [210, 134, 1.6]]), '#e6eeea', 0.7, O('.8'));
    g += P('M-10 170V134C40 126 96 120 146 128C186 134 216 148 250 158V170Z', '#e0c99a') + S('M-10 134C40 126 96 120 146 128C186 134 216 148 250 158', '#b49a6e', 1, O('.5'));
    g += S('M40 130C80 124 120 124 150 132', '#f0e6d0', 1.4, O('.6'));
    g += E(46, 140, 40, 6, '#a48a62', O('.4')) + G(44, 136, 1.45, M.trauerweide);
    // Handtuch und Strohhut
    g += P('M118 150L150 144L156 154L124 160Z', '#c8a49a') + S('M124 149.4l6 9.6M132 148l6 9.6M140 146.4l6 9.6', '#f2ece0', 1.2, O('.8'));
    g += E(178, 154, 10, 3, '#d8b870') + E(178, 151, 5, 3.4, '#c9a85e') + S('M173 151.6h10', '#a8503e', 1);
    g += G(176, 116, 0.8, M.ente) + G(190, 118, 0.45, M.ente) + G(198, 119, 0.45, M.ente) + G(206, 118, 0.42, M.ente);
    return g;
  });

  scene('so_johanni', { sky: SKY.nacht, hills: ['#3a4150', '#2f363c', null], y: [92, 104, 0], noLight: true, vig: 0.3 }, function () {
    var g = P(dots(scatter(151, 40, 0, 0, 240, 80, 0.3, 0.8)), '#f2e8c8', O('.9')) + P(dots([[40, 20, 1.2], [180, 16, 1.1], [120, 30, 1], [210, 50, 1.1]]), '#f6eed6');
    g += P('M-10 106H250V130H-10Z', '#3c4659') + S('M128 110v18M124 114v12M132 112v14', '#e8a050', 1.2, O('.45'));
    g += P(dots(scatter(152, 22, 0, 108, 240, 20, 0.3, 0.6)), '#d8d0b0', O('.5'));
    g += wreath(60, 118, 1.1) + wreath(186, 114, 0.9);
    g += P(hill(128, 3, 153, 240, 160, 6), '#2c322c');
    g += fire(128, 140, 1.35);
    var ff = scatter(154, 16, 6, 118, 228, 40, 0.8, 1.2).filter(function (c) { return Math.abs(c[0] - 128) > 30; });
    g += P(dots(ff.map(function (c) { return [c[0], c[1], c[2] * 3]; })), '#c8d86a', O('.18')) + P(dots(ff), '#e6ec9a');
    g += blades(155, 26, 0, 162, 240, 14, '#4a5444', 0.8);
    return g;
  });

  scene('so_heuwiese', { sky: SKY.sommer, top: peaks(161, 78, 34, '#aeb8c8', true), hills: ['#c2c98e', '#b6bd72', null], y: [94, 108, 0], sun: [40, 24] }, function () {
    var g = cloud(150, 22, 30, 6, 162, '.6') + birdsFar([[188, 40, 1.2]], C.tinte2, 0.9);
    g += S('M-10 120C60 114 160 114 250 120M-10 134C70 126 160 128 250 134M-10 150C70 142 170 144 250 150', '#d2b866', 3, O('.8')) + S('M-10 121C60 115 160 115 250 121M-10 135C70 127 160 129 250 135', '#ead49a', 1, O('.7'));
    g += G(34, 122, 1, M.hocke) + G(214, 120, 0.9, M.hocke) + G(60, 116, 0.7, M.hocke);
    g += G(150, 146, 1.35, M.heuwagen);
    g += S('M88 152L104 98', '#7a5a3e', 1.6) + P('M104 98C94 94 82 96 72 104C84 100 94 100 103 102Z', '#9aa0a2') + S('M94 128l6 2M99 112l-6 -1', '#7a5a3e', 1.4);
    g += S('M224 156L236 104M228 108h14', '#8a6a4a', 1.2) + S('M228 108v-4M232 108v-4M236 108v-4M240 108v-4', '#8a6a4a', 0.8);
    g += blades(163, 24, 0, 162, 240, 10, '#8a9450', 0.8);
    return g;
  });

  scene('so_huette', { sky: SKY.berg, top: peaks(171, 74, 36, '#aab4c6', true), hills: ['#bdc794', '#adb97e', null], y: [94, 110, 0], sun: [206, 24] }, function () {
    var g = G(30, 112, 0.8, M.kuh) + G(58, 108, 0.6, F(M.kuh));
    g += S('M131 76C126 66 136 58 130 46C126 38 134 30 130 22', '#d6d0c8', 3, O('.5'));
    g += G(110, 132, 1.3, M.huette);
    var fe = ''; for (var x = 2; x < 60; x += 11) fe += 'M' + x + ' 152v-14';
    g += S(fe, '#7a5a3e', 1.4) + S('M0 142H62M0 148H62', '#8a6a4a', 1);
    // Käsekessel am Galgen über dem Feuer
    g += S('M178 152V104M178 108H206M206 108v3', '#5e4632', 1.8) + G(206, 150, 0.4, glow(30, '#f0a050', 0.5) + P('M-10 -3C-12 -12 -6 -16 -4 -24C-2 -18 2 -20 0 -30C6 -22 10 -16 10 -4Z', '#d0703a'));
    g += G(206, 0, 0.75, P('M-10 160C-11 172 -7 178 0 178C7 178 11 172 10 160Z', '#b8703e') + E(0, 160, 10, 2.4, '#8a4e2a') + S('M-7 164C-7 170 -5 174 -2 175', '#e8b07a', 1.2, O('.7')) + S('M-10 160Q0 148 10 160', '#5e4632', 0.8));
    g += P(dots(field(172, 14, 0, 140, 240, 18, 0.8, 1.3)), '#efe8d8') + P(dots(field(173, 8, 120, 146, 120, 14, 0.9, 1.3)), '#9a86b8');
    g += blades(174, 20, 0, 162, 240, 10, '#7a8a50', 0.8);
    return g;
  });

  scene('so_kraeuter', { sky: SKY.berg, top: peaks(181, 70, 30, '#b0b9c8', true), hills: ['#c1c991', null, null], y: [90, 0, 0], sun: [200, 24] }, function () {
    var g = P('M-10 170V94C60 104 150 120 250 130V170Z', '#b4bc78') + S('M-10 94C60 104 150 120 250 130', '#6e7448', 0.6, O('.35'));
    var th = field(182, 12, 0, 104, 240, 50, 6, 11);
    th.forEach(function (c, i) { g += P(blob(c[0], c[1], c[2], c[2] * 0.45, 183 + i, 0.35, 8), '#ae8aa6', O('.85')); });
    g += P(dots(th.reduce(function (a, c, i) { return a.concat(scatter(184 + i, 7, c[0] - c[2] * 0.8, c[1] - c[2] * 0.4, c[2] * 1.6, c[2] * 0.5, 0.5, 0.9)); }, [])), '#d4b4cc');
    // Arnika
    var ar = field(185, 12, 6, 110, 228, 44, 0.9, 1.6), st = '', pe = [], ce = [];
    ar.forEach(function (c) {
      var hy = c[1] - 13 * c[2]; st += 'M' + n1(c[0]) + ' ' + n1(c[1]) + 'q' + n1(-1) + ' ' + n1(-7 * c[2]) + ' 0 ' + n1(-13 * c[2]);
      for (var k = 0; k < 9; k++) { var a = k / 9 * Math.PI * 2; pe.push([c[0] + Math.cos(a) * 3.1 * c[2], hy + Math.sin(a) * 2.2 * c[2], 1.2 * c[2]]); }
      ce.push([c[0], hy, 1.5 * c[2]]);
    });
    g += S(st, '#6f8448', 0.8) + P(dots(pe), '#e2ac3c') + P(dots(ce), '#b8722a');
    // Frauenmantel mit Tautropfen
    [[30, 152, 1.6], [196, 156, 1.8], [110, 158, 1.3]].forEach(function (c) {
      g += G(c[0], c[1], c[2], P('M0 0C-8 0 -11 -5 -9 -9C-7 -12 -3 -11 0 -12C3 -11 7 -12 9 -9C11 -5 8 0 0 0Z', '#8aa262') + S('M0 0V-11M0 0L-7 -9M0 0L7 -9', '#6a8448', 0.4) + '<circle cy="-5" r="1.4" fill="#eef2ee"/>');
    });
    g += G(70, 92, 0.95, M.hummel, -10) + G(156, 112, 0.85, M.hummel, 14) + G(208, 96, 0.75, M.hummel, -6);
    g += S('M62 98q-12 6 -22 0M148 116q-10 -10 -24 -6', C.tinte2, 0.5, ' stroke-dasharray="2 3" opacity=".5"');
    return g;
  });

  scene('so_kirsche', { sky: SKY.sommer, top: peaks(191, 76, 24, '#b6bfcc', false), hills: ['#c3cb98', '#b3c084', null], y: [92, 108, 0], sun: [210, 24] }, function () {
    var g = cloud(160, 30, 30, 6, 192, '.6');
    g += P('M70 152C74 136 66 126 72 112C76 102 66 96 70 84L80 84C80 96 88 104 84 114C80 128 90 138 88 152Z', '#6e5442') + S('M74 140C76 128 72 118 76 108M80 98C82 92 80 88 78 84', '#4a382e', 0.8, O('.6'));
    g += S('M74 88C62 76 48 70 34 72M78 86C84 70 100 60 118 58M76 90C72 74 74 58 70 42M80 100C96 94 112 96 124 88', '#6e5442', 3);
    [[60, 56, 34, 22, '#6a874a'], [110, 52, 32, 22, '#6a874a'], [80, 34, 30, 20, '#7a9654'], [40, 72, 22, 14, '#7a9654'], [126, 82, 22, 14, '#6a874a'], [90, 66, 30, 18, '#88a462']].forEach(function (b, i) {
      g += P(blob(b[0], b[1], b[2], b[3], 193 + i, 0.3, 9), b[4], O('.88'));
    });
    var ch = scatter(199, 34, 28, 30, 112, 66, 1.3, 1.7);
    g += S(ch.map(function (c) { return 'M' + n1(c[0]) + ' ' + n1(c[1]) + 'l1.4 -4.4'; }).join(''), '#5a6a3a', 0.4) + P(dots(ch), '#a83238') + P(dots(ch.map(function (c) { return [c[0] - 0.5, c[1] - 0.5, 0.5]; })), '#e8a8a0', O('.8'));
    g += G(98, 152, 1.45, M.leiter);
    g += P('M136 150C136 158 158 158 158 150Z', '#a8844e') + S('M136 150C136 140 158 140 158 150', '#8a6a40', 1) + P(dots([[142, 149, 2], [147, 148, 2.1], [152, 149, 2], [145, 151, 1.8]]), '#a83238');
    g += G(176, 54, 1.2, M.star, -8) + G(204, 68, 1, M.star, 6) + G(190, 40, 0.8, M.star, -4) + G(118, 46, 0.85, F(M.star));
    g += blades(200, 20, 0, 162, 240, 10, '#7a8a50', 0.8);
    return g;
  });

  scene('so_gipfel', { sky: SKY.sturm, top: peaks(201, 72, 44, '#9ea6b6', true), hills: null, sun: [36, 30, '#efd58c'], vig: 0.22, lc: '#f6ecd0' }, function () {
    var g = '';
    // Gewitterwolke
    g += P(blob(186, 26, 64, 20, 202, 0.3, 10), '#6a6e7c', O('.9')) + P(blob(160, 34, 40, 12, 203, 0.35, 9), '#7c808c', O('.8')) + P(blob(204, 18, 36, 12, 204, 0.3, 9), '#888c98', O('.7'));
    g += S('M170 48l-6 18M184 48l-6 20M198 46l-6 18M212 44l-6 18', '#6e7484', 0.8, O('.45')) + S('M190 44l-5 10l4 0l-6 12', '#f2e2a8', 1.1, O('.85'));
    // Blick hinab ins Tal mit dem See
    g += P('M-10 170V96C40 92 90 100 130 112C150 118 170 124 250 120V170Z', '#b7c296') + E(98, 117, 36, 5.6, '#9eb8bf') + E(92, 116, 16, 1.4, '#dce6e4', O('.8')) + P(blob(98, 112, 50, 4, 206, 0.3, 8), '#eeeae0', O('.45'));
    g += P('M-10 170V122C30 116 70 120 100 132C120 140 126 150 130 170Z', '#a8a294') + P('M150 170C156 150 170 140 196 138C220 136 240 142 250 140V170Z', '#9c978a');
    g += G(22, 146, 1.6, M.fels) + G(210, 150, 1.8, F(M.fels)) + G(96, 158, 1.2, M.fels);
    g += S('M60 170C80 150 110 146 130 138', '#c8bca0', 3, O('.7'));
    g += G(140, 156, 2.2, M.kristall);
    g += S('M127 122l0 -6M124 119h6M156 128l0 -4M154 126h4', '#fbf6e6', 0.7, O('.9'));
    g += blades(205, 10, 0, 168, 240, 8, '#7a8458', 0.7);
    return g;
  });

  /* ======================================================================
     Kartenblätter (1000×1500)
     ====================================================================== */
  function far(pts, x, y, d) {   // liegt (x, y) näher als d an einem Ort?
    for (var k in pts) { var dx = pts[k][0] - x, dy = pts[k][1] - y; if (dx * dx + dy * dy < d * d) return true; }
    return false;
  }
  function mapSky(c0, c1, sun, sx, sy) {
    var sk = id('jmsky'), sg = id('jmsun');
    return '<defs><linearGradient id="' + sk + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c0 + '"/><stop offset=".2" stop-color="' + c1 + '"/></linearGradient>' +
      '<radialGradient id="' + sg + '"><stop offset="0" stop-color="' + sun + '" stop-opacity=".55"/><stop offset="1" stop-color="' + sun + '" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="1000" height="1500" fill="url(#' + sk + ')"/><circle cx="' + sx + '" cy="' + sy + '" r="130" fill="url(#' + sg + ')"/><circle cx="' + sx + '" cy="' + sy + '" r="40" fill="' + sun + '" opacity=".8"/>';
  }
  function layer(y, amp, seed, col, op, n, line) {
    return P(hill(y, amp, seed, 1000, 1500, n || 6), col, op ? O(op) : '') + (line ? ink(hillLine(y, amp, seed, 1000, n || 6), 1.6, line) : '');
  }
  function walk(d) {
    return S(d, '#d6c39c', 40, O('.55')) + S(d, '#ece0c2', 22, O('.9')) + S(d, C.erde, 5, ' stroke-dasharray="1 24" opacity=".42"');
  }
  function clearings(pts, col) {
    var g = '', k = 0;
    for (var pid in pts) { var p = pts[pid]; k++; g += P(blob(p[0], p[1], 136, 100, 700 + k, 0.12, 12), col, O('.5')) + P(blob(p[0], p[1], 120, 88, 720 + k, 0.1, 12), '#f6f1e4', O('.75')); }
    return g;
  }
  /* Streu-Deko außerhalb der Orte: fn(x, y, i) */
  function strew(seed, n, x, y, w, h, pts, d, fn) {
    var r = rng(seed), g = '';
    for (var i = 0; i < n; i++) { var px = x + r() * w, py = y + r() * h; if (!far(pts, px, py, d)) g += fn(px, py, i, r); }
    return g;
  }
  function washes(seed, list) {   // große, zarte Lasuren für Aquarell-Tiefe
    return list.map(function (w, i) { return wash(w[0], w[1], 180, 70, w[2], seed + i * 7, 0.55, 1.5); }).join('');
  }
  function cache(fn) { var c = null; return function () { if (!c) c = fn(); return c; }; }
  function sheet(sid, pts, d, bg) {
    L.art.sheets[sid] = { points: pts, pathD: d, background: cache(bg) };
  }
  var FLOWERS_LENZ = ['#9a7ab8', '#f2eee2', '#e3c04a', '#c8b6dc'];

  /* ---------- Am Bach im Frühling ---------- */
  var lenzPts = { fr_bach: [580, 1320], fr_wiese: [320, 1075], fr_teich: [650, 830], fr_hecke: [330, 580], fr_ostern: [610, 318] };
  var lenzPath = 'M580 1320C550 1200 350 1200 320 1075C290 950 630 960 650 830C670 700 360 710 330 580C300 450 590 440 610 318';
  sheet('lenz', lenzPts, lenzPath, function () {
    var g = mapSky('#d0dde0', '#f4eedd', '#efd58c', 180, 120);
    g += cloud(520, 90, 110, 22, 301, '.7') + cloud(830, 150, 90, 18, 302, '.6') + birdsFar([[420, 170, 2.6], [460, 150, 2], [700, 120, 2.2]], C.tinte2, 2.4);
    g += peaks(303, 300, 110, '#c6c8d6', true, 1000, 9);
    g += layer(300, 26, 304, '#ccd4b6', 0, 6, 0.15);
    for (var i = 0; i < 12; i++) g += fir(30 + i * 86 + (i % 3) * 14, 340 + (i % 2) * 12, 1.6 + (i % 3) * 0.3, '#7f9470', 0.55);
    g += layer(380, 30, 305, '#c2cc9e', 0, 7, 0.14) + layer(560, 34, 306, '#b8c595') + layer(820, 36, 307, '#c4cda2', '.9', 6, 0.12) + layer(1080, 30, 308, '#b5c290', '.85') + layer(1300, 28, 309, '#bcc79a', '.85');
    g += washes(318, [[160, 900, '#c9d2a8'], [440, 760, '#d2d4ac'], [760, 1060, '#bfcc9c'], [300, 1380, '#c6cea4'], [700, 560, '#c8d0a6']]);
    // Bach: von den Bergen über den Teich nach unten
    var brook = 'M930 330C900 420 960 500 900 600C850 680 900 760 860 820M880 900C930 980 950 1060 880 1140C820 1210 730 1240 740 1330C750 1420 700 1460 680 1520';
    g += S(brook, '#a8c0c8', 34, O('.85')) + S(brook, '#d6e2e2', 11, O('.85'));
    g += P(blob(870, 865, 120, 56, 310, 0.18, 12), '#a8bcc4') + P(blob(860, 858, 84, 30, 311, 0.25, 10), '#d4dfdf', O('.7'));
    g += S('M900 470q12 -6 24 0M880 700q12 -6 24 0M900 1040q12 -6 24 0M790 1220q12 -6 24 0M720 1400q12 -6 24 0', '#eef0ea', 3, O('.8'));
    g += P(blob(790, 1250, 30, 6, 312, 0.4, 8), '#eef0ea') + P(blob(910, 990, 24, 5, 313, 0.4, 8), '#eef0ea');
    // Schneereste, Schilf am Teich, Kopfweiden am Bach
    [[140, 820, 70, 12], [480, 420, 60, 10], [860, 1460, 60, 10], [200, 1380, 50, 9], [80, 560, 40, 8]].forEach(function (b, i) { g += P(blob(b[0], b[1], b[2], b[3], 314 + i, 0.4, 9), '#f2f0ea', O('.85')); });
    g += G(770, 900, 2.4, M.schilf) + G(960, 880, 2.2, F(M.schilf)) + G(800, 830, 1.6, M.schilf);
    [[905, 720, 1.8], [815, 1170, 2.1], [955, 1250, 1.8], [880, 1450, 2.1], [965, 560, 1.5]].forEach(function (w, i) { g += G(w[0], w[1], w[2], i % 2 ? F(M.kopfweide) : M.kopfweide); });
    // Birkenhain an der Krokuswiese
    [[70, 1010, 2.2], [130, 960, 1.9], [40, 1200, 2.5], [120, 1260, 2.1], [500, 1180, 1.5]].forEach(function (b, i) { g += G(b[0], b[1], b[2], i % 2 ? F(M.birke) : M.birke); });
    var kr = field(320, 110, 10, 1130, 480, 160, 1.2, 2).filter(function (c) { return !far(lenzPts, c[0], c[1], 120); });
    g += P(cups(kr.filter(function (c, i) { return i % 3; })), '#9a7ab8', O('.9')) + P(cups(kr.filter(function (c, i) { return !(i % 3); })), '#f2eee2');
    // Schlehenhecken
    g += G(90, 700, 2.1, M.schlehe) + G(560, 690, 1.6, F(M.schlehe)) + G(250, 460, 1.4, M.schlehe);
    // Ostergarten oben
    g += G(860, 400, 2, M.fachwerk) + K.blossomTree(950, 470, 1.4, 321) + K.blossomTree(420, 330, 1.2, 322);
    var pk = ''; for (var x = 770; x < 1000; x += 18) pk += 'M' + x + ' ' + n1(470 - (x - 770) * 0.05) + 'v-26';
    g += S(pk, '#d8c8a8', 5) + S('M770 456L1000 444', '#a88a64', 2.5);
    g += K.blossomTree(70, 400, 1.3, 323) + K.blossomTree(500, 960, 1.2, 324) + K.blossomTree(120, 1450, 1.5, 325);
    // Blumen und Gras
    g += strew(326, 60, 20, 420, 960, 1060, lenzPts, 150, function (x, y, i) {
      return i % 3 ? P(dots(scatter(330 + i, 5, x - 16, y - 6, 32, 12, 2, 3.4)), FLOWERS_LENZ[i % 4], O('.85')) : grass(x, y, 2.2, '#7a9058');
    });
    g += walk('M580 1320C600 1400 560 1460 540 1520') + walk(lenzPath) + clearings(lenzPts, '#dfe6c8');
    return svg('0 0 1000 1500', g);
  });

  /* ---------- Acker und Saat ---------- */
  function stripes(pid, base, line, w, gap, rot) {
    return '<pattern id="' + pid + '" width="' + gap + '" height="' + gap + '" patternUnits="userSpaceOnUse" patternTransform="rotate(' + rot + ')"><rect width="' + gap + '" height="' + gap + '" fill="' + base + '"/><rect width="' + w + '" height="' + gap + '" fill="' + line + '"/></pattern>';
  }
  function hedgeLine(seed, x0, y0, x1, y1, n, col) {
    var r = rng(seed), l = [];
    for (var i = 0; i <= n; i++) { var t = i / n; l.push([x0 + (x1 - x0) * t + (r() - 0.5) * 8, y0 + (y1 - y0) * t + (r() - 0.5) * 6, 9 + r() * 8]); }
    return P(dots(l), col || '#7f9466', O('.85')) + P(dots(l.map(function (c) { return [c[0] - 3, c[1] - 4, c[2] * 0.5]; })), '#a9bc86', O('.6'));
  }
  function maypole(x, y, s) {
    return G(x, y, s, P('M-1.4 0L-.8 -90H.8L1.4 0Z', '#ece4d4') + P('M0 -104C4 -98 6 -92 5 -84C3 -86 1 -86 0 -82C-1 -86 -3 -86 -5 -84C-6 -92 -4 -98 0 -104Z', '#93ad6c') +
      E(0, -72, 10, 2.6, 'none', ' stroke="#6f8a48" stroke-width="2.2"') + S('M-9 -71C-12 -50 -16 -30 -20 -16M-4 -70C-5 -50 -8 -30 -9 -14M5 -70C6 -50 8 -32 12 -16M9 -71C13 -52 17 -34 22 -20', '#b06a50', 0.9, O('.8')));
  }
  var ackerPts = { fr_acker: [600, 1310], fr_kraeuter: [330, 1068], fr_laemmer: [660, 822], fr_rain: [335, 575], fr_maien: [615, 315] };
  var ackerPath = 'M600 1310C570 1190 360 1195 330 1068C300 945 640 955 660 822C680 690 365 705 335 575C305 445 595 435 615 315';
  sheet('acker', ackerPts, ackerPath, function () {
    var pf = id('furche'), ps = id('saat'), py = id('senf');
    var g = mapSky('#d3dde0', '#f4eedc', '#efd58c', 820, 110);
    g += '<defs>' + stripes(pf, '#ae8a62', '#8a6a4a', 5, 16, 24) + stripes(ps, '#b9c58e', '#9fb478', 5, 15, -12) + stripes(py, '#d8cf86', '#c4c070', 5, 14, 8) + '</defs>';
    g += cloud(260, 100, 100, 20, 401, '.7') + cloud(560, 60, 70, 14, 402, '.55') + birdsFar([[420, 150, 2.4], [450, 132, 1.8]], C.tinte2, 2.4);
    g += layer(270, 24, 403, '#c8d0b2', 0, 6, 0.15);
    for (var i = 0; i < 10; i++) g += K.blossomTree(40 + i * 104 + (i % 2) * 20, 300 + (i % 3) * 8, 0.9 + (i % 3) * 0.15, 404 + i);
    g += layer(330, 28, 414, '#c0cb9c', 0, 7, 0.14) + layer(520, 32, 415, '#b6c493') + layer(780, 34, 416, '#bfca9c', '.9') + layer(1040, 30, 417, '#b3c18e', '.85') + layer(1280, 28, 418, '#bac698', '.85');
    // Felder wie ein Flickenteppich, Hecken und Raine dazwischen
    [['M690 1190L1010 1140L1010 1430L760 1490Z', pf], ['M-10 1290L300 1262L360 1510L-10 1510Z', ps], ['M-10 750L170 724L205 950L-10 985Z', pf],
      ['M780 560L1010 530L1010 690L820 720Z', py], ['M-10 400L240 384L262 470L-10 505Z', ps], ['M830 960L1010 930L1010 1080L862 1100Z', ps], ['M470 460L700 440L720 500L480 520Z', pf]].forEach(function (f) {
      g += P(f[0], 'url(#' + f[1] + ')', O('.9'));
    });
    g += hedgeLine(420, 690, 1182, 1010, 1132, 14) + hedgeLine(421, -10, 1280, 300, 1255, 13) + hedgeLine(422, 170, 724, 205, 950, 9) + hedgeLine(423, 780, 552, 1010, 522, 10) + hedgeLine(424, 830, 952, 1010, 922, 8);
    g += washes(425, [[480, 1000, '#cdd2a6'], [200, 860, '#c6cfa0'], [860, 860, '#c9d0a2']]);
    // Hof mit Kräutergarten
    g += G(110, 1150, 2.3, M.fachwerk) + K.blossomTree(40, 1230, 1.3, 426);
    g += P('M40 1200L180 1196L186 1236L34 1240Z', '#8a6a4e', O('.85')) + P(dots(field(427, 26, 44, 1200, 136, 34, 5, 7)), '#6f9050', O('.85'));
    // Lämmerweide mit Zaun
    var po = ''; for (var x = 800; x < 1000; x += 30) po += 'M' + x + ' ' + n1(800 - (x - 800) * 0.05) + 'v-24';
    g += S(po, '#7a6048', 3.4) + S('M790 786L1000 776M790 798L1000 788', '#9c8062', 2);
    g += G(860, 880, 2.6, M.schaf) + G(930, 900, 2.2, M.lamm) + G(960, 850, 2, F(M.lamm)) + G(820, 920, 2.2, M.lamm);
    g += K.blossomTree(900, 760, 1.4, 428) + K.blossomTree(820, 690, 1.1, 429);
    // Pflug im Feld, Krähen
    g += G(840, 1330, 2.1, M.pflug) + G(930, 1380, 2, M.kraehe) + G(980, 1420, 1.8, F(M.kraehe)) + birdsFar([[880, 1230, 3], [930, 1250, 2.4]], '#2e2c2e', 3);
    // Blumenrain
    g += P(dots(field(430, 60, 20, 600, 200, 60, 2.6, 4)), '#e3c04a', O('.9')) + P(dots(field(431, 40, 470, 560, 180, 50, 2.6, 4)), '#dccbe2', O('.9'));
    // Dorf mit Maibaum oben
    g += G(850, 400, 1.8, F(M.fachwerk)) + G(400, 370, 1.4, M.fachwerk) + P('M940 410v-110l14 -20l14 20v110Z', '#e6dccb') + P('M936 304l18 -52l18 52Z', '#8f5440') + maypole(790, 420, 1.6);
    g += strew(432, 50, 20, 420, 960, 1060, ackerPts, 150, function (x, y, i) {
      return i % 3 ? P(dots(scatter(440 + i, 5, x - 16, y - 6, 32, 12, 2, 3.4)), FLOWERS_LENZ[i % 4], O('.85')) : grass(x, y, 2.2, '#7a9058');
    });
    g += walk('M600 1310C620 1400 680 1450 700 1520') + walk(ackerPath) + clearings(ackerPts, '#dfe6c8');
    return svg('0 0 1000 1500', g);
  });

  /* ---------- Der Seerosensee ---------- */
  var seePts = { so_seerosen: [600, 1318], so_steg: [318, 1078], so_schilf: [655, 828], so_bad: [330, 578], so_johanni: [612, 312] };
  var seePath = 'M600 1318C560 1200 350 1205 318 1078C290 960 630 960 655 828C680 700 360 710 330 578C300 450 590 440 612 312';
  var LAKE = 'M520 1250C460 1150 430 1010 470 900C505 790 470 660 560 570C640 490 800 470 1010 480V1300C900 1330 790 1310 700 1290C620 1275 560 1300 520 1250Z';
  M.schwan = P('M-12 0C-12 -6 -4 -8 4 -7C8 -7 12 -4 12 0Z', '#f2eee4') + S('M8 -6C10 -12 6 -16 4 -20C3 -22 6 -24 8 -22', '#f2eee4', 2.4) + P('M8 -22l4 1.4l-3.6 1Z', '#c8783e');
  sheet('see', seePts, seePath, function () {
    var cl = id('seeclip');
    var g = mapSky('#c6d9e3', '#f6ead2', '#f0c35a', 820, 100);
    g += cloud(240, 110, 110, 22, 501, '.7') + cloud(560, 70, 80, 16, 502, '.6') + birdsFar([[420, 170, 2.4], [455, 150, 2]], C.tinte2, 2.4);
    g += peaks(503, 280, 80, '#c0c8d4', false, 1000, 9);
    g += layer(290, 24, 504, '#bfcba0', 0, 6, 0.15);
    for (var i = 0; i < 16; i++) g += i % 3 === 1 ? fir(20 + i * 64, 338 + (i % 2) * 10, 1.6 + (i % 4) * 0.2, '#6f8a62', 0.8) : tree(20 + i * 64 + (i % 3) * 10, 330 + (i % 2) * 14, 1.1 + (i % 4) * 0.22, 505 + i);
    g += layer(350, 26, 520, '#b4c290', 0, 7, 0.14) + layer(600, 30, 521, '#bac68e') + layer(880, 32, 522, '#c2c995', '.9') + layer(1160, 30, 523, '#b6c28a', '.85') + layer(1380, 26, 524, '#bfc893', '.85');
    g += washes(525, [[180, 860, '#cfd09c'], [200, 1350, '#d2cd98'], [240, 660, '#c4cd98']]);
    // Kornfeld mit Mohn links
    g += P('M-10 900L220 880L250 1000L-10 1030Z', '#d8c47c', O('.85')) + S('M10 900l20 120M50 896l22 122M90 892l24 124M130 888l26 126M170 884l28 128M210 880l28 126', '#c2a860', 1.6, O('.6'));
    g += P(dots(field(526, 30, 0, 890, 240, 130, 2.2, 3.4)), '#b8483a', O('.85'));
    // See
    g += P(LAKE, '#9cb9c0') + P(LAKE, 'none', ' stroke="#7f9a8c" stroke-width="10" opacity=".35"');
    g += P(blob(780, 620, 200, 40, 527, 0.2, 10), '#c4d6d6', O('.6')) + P(blob(820, 1000, 160, 30, 528, 0.2, 10), '#b4cccc', O('.5'));
    g += S(arcs([[640, 700, 3], [860, 760, 3], [720, 1080, 3], [900, 1180, 3], [600, 980, 2.6], [930, 900, 3]]), '#e6eeea', 2.4, O('.8'));
    // Seerosen in der Bucht
    [[740, 1250, 2.6, 10], [800, 1220, 3, -20], [880, 1260, 2.4, 40], [960, 1220, 2.8, 0], [700, 1200, 2, 30], [930, 1150, 2.2, 160], [840, 1170, 2, 200]].forEach(function (p) { g += G(p[0], p[1], p[2], M.blatt, p[3]); });
    [[805, 1216, 2.4], [965, 1216, 2.2], [742, 1246, 2]].forEach(function (p) { g += G(p[0], p[1], p[2], M.rose); });
    g += G(880, 820, 2.2, M.schwan) + G(930, 840, 2, M.schwan) + G(780, 950, 2, M.ente) + G(810, 960, 1.2, M.ente) + G(830, 962, 1.2, M.ente);
    // Steg mit Kahn
    g += P('M440 1118L600 1090L604 1100L444 1130Z', '#9b7b5a') + S('M470 1124v20M530 1112v20M590 1100v20', '#5e4834', 3) + G(640, 1130, 2, P('M-20 0C-6 4 14 4 24 -4L22 4C10 10 -6 10 -18 5Z', '#6a503c'));
    // Schilfgürtel am Westufer
    [[470, 1000, 2.4], [480, 860, 2], [520, 720, 2.2], [455, 1200, 2], [560, 600, 1.8], [500, 1260, 2]].forEach(function (r, i) { g += G(r[0], r[1], r[2], i % 2 ? F(M.schilf) : M.schilf); });
    // Badestelle mit Sand und Weide
    g += P(blob(520, 620, 70, 34, 529, 0.25, 9), '#e2cc9c') + G(130, 660, 2.4, M.trauerweide) + G(130, 1250, 2.2, F(M.trauerweide));
    // Johannifeuer am Nordufer, Kränze
    g += fire(830, 420, 1.6) + wreath(870, 520, 2) + wreath(940, 560, 1.6) + P(dots([[760, 440, 3], [900, 430, 3]]), '#efe8d4');
    // Bohlensteg über das Wasser: Weg, im See als Bretter
    g += walk(seePath) + walk('M600 1318C620 1400 590 1460 570 1520');
    g += '<defs><clipPath id="' + cl + '"><path d="' + LAKE + '"/></clipPath></defs><g clip-path="url(#' + cl + ')">' + S(seePath, '#8f6f50', 30) + S(seePath, '#b89a74', 24) + S(seePath, '#6a5038', 24, ' stroke-dasharray="2 9" stroke-linecap="butt"') + '</g>';
    g += strew(530, 40, 20, 400, 460, 1080, seePts, 150, function (x, y, i) {
      return i % 3 ? P(dots(scatter(540 + i, 5, x - 16, y - 6, 32, 12, 2, 3.4)), ['#b8483a', '#f2eee2', '#e3c04a', '#8f80b4'][i % 4], O('.85')) : grass(x, y, 2.2, '#7a9058');
    });
    g += clearings(seePts, '#e2e4c4');
    return svg('0 0 1000 1500', g);
  });

  /* ---------- Die Sommeralm ---------- */
  var almPts = { so_heuwiese: [590, 1318], so_huette: [325, 1072], so_kraeuter: [660, 826], so_kirsche: [330, 580], so_gipfel: [615, 300] };
  var almPath = 'M590 1318C560 1200 350 1205 325 1072C300 950 640 960 660 826C680 700 360 710 330 580C300 455 600 430 615 300';
  sheet('alm', almPts, almPath, function () {
    var g = mapSky('#c1d2de', '#f2e8d4', '#f0c35a', 150, 110);
    g += cloud(420, 90, 90, 18, 601, '.6');
    g += P(blob(860, 90, 150, 44, 602, 0.3, 10), '#7a7e8c', O('.75')) + P(blob(800, 110, 90, 24, 603, 0.3, 9), '#8c909c', O('.7')) + S('M780 150l-14 40M820 150l-14 44M860 146l-14 40', '#7a808c', 2.4, O('.4'));
    g += peaks(604, 330, 230, '#aab3c6', true, 1000, 7);
    g += peaks(605, 440, 120, '#a9b2a6', false, 1000, 9);
    g += G(420, 460, 3, M.fels) + G(840, 430, 2.6, F(M.fels)) + G(930, 500, 2.4, M.fels) + G(770, 340, 2.2, M.kristall);
    g += layer(520, 30, 606, '#bfc68e', 0, 6, 0.14) + layer(760, 34, 607, '#b6bd7c') + layer(1000, 32, 608, '#c3c890', '.9') + layer(1240, 30, 609, '#b9bf7e', '.85');
    g += washes(610, [[180, 800, '#cdc995'], [820, 1000, '#c8c88c'], [460, 1250, '#d0ca92']]);
    // Tiefblick: der See im Tal (unten links)
    g += P('M-10 1360C80 1330 200 1350 280 1400C320 1430 340 1470 350 1510H-10Z', '#c4ccc0') + E(130, 1440, 110, 26, '#a2bcc2') + E(120, 1436, 60, 6, '#d6e2e0', O('.7')) + P(blob(150, 1390, 160, 14, 611, 0.3, 9), '#eeeae0', O('.55'));
    // Wälder am Rand
    [[40, 760, 2], [100, 790, 2.4], [30, 860, 2.6], [150, 850, 2], [930, 1120, 2.4], [980, 1200, 2.2], [880, 1220, 2.6], [960, 640, 2], [900, 600, 1.6]].forEach(function (f) { g += fir(f[0], f[1], f[2], '#5f7a58', 0.9); });
    // Almhütte, Kühe, Kräuterhang
    g += G(110, 1160, 2.4, M.huette) + G(820, 1050, 2.4, M.kuh) + G(890, 1000, 2, F(M.kuh)) + G(760, 1120, 2.1, M.kuh);
    [[860, 840], [520, 900], [880, 740], [470, 830]].forEach(function (c, i) { g += P(blob(c[0], c[1], 46, 14, 612 + i, 0.35, 8), '#ae8aa6', O('.8')) + P(dots(scatter(616 + i, 8, c[0] - 36, c[1] - 8, 72, 14, 1.4, 2.4)), '#e2ac3c'); });
    // Kirschbaum
    g += P('M96 660C100 640 90 620 98 600L112 600C108 620 118 640 114 660Z', '#6e5442') + P(blob(104, 570, 60, 40, 620, 0.3, 10), '#6a874a', O('.9')) + P(blob(90, 556, 30, 20, 621, 0.3, 8), '#88a462', O('.8')) + P(dots(scatter(622, 24, 54, 540, 100, 60, 2.4, 3.2)), '#a83238');
    g += G(940, 300, 2, M.star) + G(980, 330, 1.6, M.star);
    // Heuernte unten
    g += S('M-10 1300C200 1280 380 1300 620 1290C760 1284 900 1300 1010 1290M400 1380C600 1360 800 1380 1010 1370M380 1460C600 1440 800 1460 1010 1450', '#d2b866', 7, O('.8'));
    g += G(860, 1420, 2.2, M.heuwagen) + G(420, 1330, 2, M.hocke) + G(960, 1340, 1.8, M.hocke) + G(780, 1500, 2.2, M.hocke);
    g += strew(630, 50, 20, 520, 960, 960, almPts, 150, function (x, y, i) {
      return i % 3 ? P(dots(scatter(640 + i, 5, x - 16, y - 6, 32, 12, 2, 3.4)), ['#f2eee2', '#e2ac3c', '#8f80b4', '#ae8aa6'][i % 4], O('.85')) : grass(x, y, 2.2, '#7f8a50');
    });
    g += walk('M590 1318C620 1400 600 1460 610 1520') + walk(almPath) + clearings(almPts, '#e4e2c2');
    return svg('0 0 1000 1500', g);
  });

  /* ======================================================================
     Stempel (100×100, currentColor; cut = ausgesparte Stellen)
     ====================================================================== */
  function ln(d, w) { return '<path d="' + d + '" fill="none" stroke="currentColor" stroke-width="' + (w || 3) + '" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function cl(d, w) { return '<path d="' + d + '" fill="none" stroke="#000" stroke-width="' + (w || 1.6) + '" stroke-linecap="round"/>'; }
  function el(cx, cy, rx, ry, rot) { return '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"' + (rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '') + '/>'; }
  function cc(list) { return list.map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + c[2] + '"/>'; }).join(''); }
  var ST = {
    fr_bach: {
      motif: ln('M27 79Q46 56 73 21', 3) + el(45.4, 66.5, 7.5, 3.8, 40) + el(42.6, 47.5, 7.5, 3.8, 40) + el(61.4, 47.5, 7.5, 3.8, 40) + el(58.6, 28.5, 7, 3.6, 40) + el(28.6, 63.5, 7, 3.6, 40) + el(76, 30, 6.5, 3.4, 40),
      cut: cc([[45.4, 66.5, 1], [42.6, 47.5, 1], [61.4, 47.5, 1], [58.6, 28.5, 1], [28.6, 63.5, 1], [76, 30, 1]])
    },
    fr_wiese: {
      motif: '<path d="M50 20C40 27 38 43 42 51C44 55 48 57 50 57C52 57 56 55 58 51C62 43 60 27 50 20Z"/><path d="M48 56h4v24h-4z"/><path d="M46 80C40 66 36 56 33 42C38 50 44 62 48 78Z"/><path d="M54 80C60 66 64 56 67 42C62 50 56 62 52 78Z"/>' + ln('M28 81h44', 2.4),
      cut: cl('M50 25V54M44 30Q45 45 50 55M56 30Q55 45 50 55', 1.6)
    },
    fr_teich: {
      motif: '<path d="M22 66C20 52 33 42 50 42C66 42 78 50 78 60C78 66 74 70 68 70L28 70C24 70 22 68 22 66Z"/><circle cx="66" cy="44" r="6.5"/><path d="M26 68C18 64 20 53 31 55L40 70Z"/>' + ln('M64 68l3 9h8M36 70l-3 8h-7', 3),
      cut: cc([[67, 43, 2], [40, 52, 1.8], [48, 50, 1.4], [54, 58, 1.8], [36, 60, 1.4], [60, 52, 1.2], [46, 62, 1.2]]) + cl('M72 60q3 2 6 0', 1.4)
    },
    fr_hecke: {
      motif: '<path d="M28 50C28 40 38 35 48 37C58 39 64 45 70 51L87 57L85 63L68 60C60 66 46 68 38 64C31 61 28 56 28 50Z"/><circle cx="35" cy="42" r="9"/><path d="M27 40L19 43L27 46Z"/>' +
        ln('M14 77H86', 3) + ln('M46 66l-2 11M54 66l1 11', 2) + ln('M20 43Q13 40 8 46M20 44q-5 4 -11 5', 1.4) + cc([[22, 76, 3.4], [78, 75, 3.4], [86, 73, 2.6]]),
      cut: '<circle cx="33" cy="40" r="1.8"/>' + cl('M44 50Q54 48 64 54', 1.6) + cc([[22, 76, 1], [78, 75, 1]])
    },
    fr_ostern: {
      motif: el(50, 52, 22, 28) + ln('M24 84q8 -6 16 0M60 84q8 -6 16 0', 2.4),
      cut: '<path d="M50 70C38 62 38 44 50 34C62 44 62 62 50 70Z"/><path d="M50 38V66M50 48l-5 -4M50 56l5 -4M50 60l-5 -4" stroke="#fff" stroke-width="1.4" fill="none"/>'
    },
    fr_acker: {
      motif: ln('M24 48L74 41', 4) + ln('M66 43L82 25M70 42L87 29', 3) + ln('M40 47L38 61', 3) + '<path d="M28 63L52 63L56 56Z"/>' + '<circle cx="21" cy="57" r="8.5" fill="none" stroke="currentColor" stroke-width="3"/>' + ln('M12 76Q50 70 88 76M18 84Q50 78 82 84', 2.6),
      cut: cl('M21 50v14M14 57h14', 1.2)
    },
    fr_kraeuter: {
      motif: ln('M50 84V28', 2.6) + el(40, 70, 11, 5, -35) + el(60, 70, 11, 5, 35) + el(41, 56, 10, 4.6, -40) + el(59, 56, 10, 4.6, 40) + el(43, 42, 8, 3.8, -45) + el(57, 42, 8, 3.8, 45) + el(50, 26, 3.6, 7),
      cut: cl('M32 75L47 66M68 75L53 66M34 61L48 52M66 61L52 52M37 46L48 39M63 46L52 39', 1.2)
    },
    fr_laemmer: {
      motif: cc([[38, 52, 12], [52, 48, 13], [63, 55, 10], [44, 61, 11], [57, 62, 10]]) + el(74, 40, 8, 10, 25) + el(68, 33, 6, 2.6, -25) + ln('M38 66v14M47 68v13M57 68v13M64 64v15', 3.4),
      cut: '<circle cx="76" cy="38" r="1.7"/>' + cc([[42, 48, 1.6], [52, 44, 1.6], [48, 56, 1.6], [60, 54, 1.6], [38, 58, 1.4]])
    },
    fr_rain: {
      motif: ln('M50 86V42', 3) + el(39, 46, 4, 8, 50) + el(43, 52, 4, 8, 25) + el(50, 54, 4, 8, 0) + el(57, 52, 4, 8, -25) + el(61, 46, 4, 8, -50) + el(50, 40, 6, 3) +
        '<path d="M48 84C36 84 26 76 24 66C34 68 44 74 49 82Z"/><path d="M52 84C64 84 74 76 76 66C66 68 56 74 51 82Z"/>',
      cut: cc([[38, 49, 1.4], [43, 56, 1.4], [50, 58.5, 1.4], [57, 56, 1.4], [62, 49, 1.4]]) + cl('M30 70Q40 74 48 81M70 70Q60 74 52 81', 1.2)
    },
    fr_maien: {
      motif: '<path d="M48.5 86L49 24H51L51.5 86Z"/><path d="M50 8C56 14 58 22 56 28C53 26 51 26 50 30C49 26 47 26 44 28C42 22 44 14 50 8Z"/>' +
        '<ellipse cx="50" cy="38" rx="17" ry="5" fill="none" stroke="currentColor" stroke-width="5"/>' + ln('M35 40C30 54 28 68 24 80M42 42C40 56 40 70 36 84M58 42C60 56 60 70 64 84M65 40C70 54 72 68 76 80', 2.2),
      cut: cc([[36, 38, 1.4], [44, 42, 1.4], [56, 42, 1.4], [64, 38, 1.4], [50, 33.4, 1.2]])
    },
    so_seerosen: {
      motif: '<path d="M50 68L80.9 65.4A32 10 0 1 0 80.9 70.6Z"/>' + '<path d="M50 58C42 50 43 38 50 28C57 38 58 50 50 58Z" transform="rotate(-72 50 58)"/><path d="M50 58C42 50 43 38 50 28C57 38 58 50 50 58Z" transform="rotate(-48 50 58)"/><path d="M50 58C42 50 43 38 50 28C57 38 58 50 50 58Z" transform="rotate(-24 50 58)"/><path d="M50 58C42 50 43 38 50 28C57 38 58 50 50 58Z" transform="rotate(0 50 58)"/><path d="M50 58C42 50 43 38 50 28C57 38 58 50 50 58Z" transform="rotate(24 50 58)"/><path d="M50 58C42 50 43 38 50 28C57 38 58 50 50 58Z" transform="rotate(48 50 58)"/><path d="M50 58C42 50 43 38 50 28C57 38 58 50 50 58Z" transform="rotate(72 50 58)"/>' + '<circle cx="50" cy="56" r="4"/>',
      cut: '<path d="M50 58C42 50 43 38 50 28C57 38 58 50 50 58Z" transform="rotate(-72 50 58)" fill="none" stroke="#000" stroke-width="1.1"/><path d="M50 58C42 50 43 38 50 28C57 38 58 50 50 58Z" transform="rotate(-48 50 58)" fill="none" stroke="#000" stroke-width="1.1"/><path d="M50 58C42 50 43 38 50 28C57 38 58 50 50 58Z" transform="rotate(-24 50 58)" fill="none" stroke="#000" stroke-width="1.1"/><path d="M50 58C42 50 43 38 50 28C57 38 58 50 50 58Z" transform="rotate(0 50 58)" fill="none" stroke="#000" stroke-width="1.1"/><path d="M50 58C42 50 43 38 50 28C57 38 58 50 50 58Z" transform="rotate(24 50 58)" fill="none" stroke="#000" stroke-width="1.1"/><path d="M50 58C42 50 43 38 50 28C57 38 58 50 50 58Z" transform="rotate(48 50 58)" fill="none" stroke="#000" stroke-width="1.1"/><path d="M50 58C42 50 43 38 50 28C57 38 58 50 50 58Z" transform="rotate(72 50 58)" fill="none" stroke="#000" stroke-width="1.1"/>' + cl('M50 68L80.9 65.4', 2) + '<circle cx="50" cy="56" r="1.6"/>'
    },
    so_steg: {
      motif: '<path d="M14 54C32 64 66 64 86 52L82 64C64 72 36 72 18 64Z"/>' + ln('M38 42L72 72', 3) + ln('M10 80q6 -4 12 0q6 -4 12 0q6 -4 12 0q6 -4 12 0q6 -4 12 0q6 -4 12 0q6 -4 12 0', 2.4) + ln('M24 30V54M24 30h10', 2.4),
      cut: cl('M22 62C40 66 62 66 80 60', 1.4)
    },
    so_schilf: {
      motif: '<path d="M48.6 32h2.8l1 48h-4.8z"/><circle cx="50" cy="27" r="5"/>' + el(34, 38, 16, 4.6, -12) + el(66, 38, 16, 4.6, 12) + el(35, 48, 14, 4, 14) + el(65, 48, 14, 4, -14),
      cut: cl('M22 40L46 35M78 40L54 35M24 50L46 46M76 50L54 46', 1) + cl('M48.4 46h3.2M48.4 54h3.2M48.4 62h3.2M48.4 70h3.2', 1)
    },
    so_bad: {
      motif: '<circle cx="50" cy="38" r="12"/>' + ln('M50 18v-4M50 62v-4M30 38h-4M74 38h-4M36 24l-3 -3M64 24l3 -3M36 52l-3 3M64 52l3 3', 2.4) +
        ln('M14 70q9 -6 18 0q9 6 18 0q9 -6 18 0q9 6 18 0M20 82q8 -5 15 0q8 5 15 0q8 -5 15 0q8 5 15 0', 3),
      cut: cl('M44 34a7 7 0 0 1 8 -3', 1.6)
    },
    so_johanni: {
      motif: '<path d="M50 16C58 28 67 37 65 53C63 63 57 68 50 68C43 68 37 63 35 53C33 43 41 39 44 29C46 35 48 37 50 40C52 32 52 25 50 16Z"/>' + ln('M28 82L72 70M28 70L72 82', 4.4) + cc([[30, 28, 1.8], [70, 24, 1.6], [76, 40, 1.4], [24, 44, 1.4]]),
      cut: '<path d="M50 46C54 52 57 58 53 64C49 66 44 63 46 57C47 53 49 51 50 46Z"/>'
    },
    so_heuwiese: {
      motif: '<path d="M26 80C26 62 34 42 44 36C54 42 62 62 62 80Z"/>' + ln('M44 36V28', 2.4) + ln('M70 86L80 24', 3) + '<path d="M80 24C68 18 50 20 38 28C52 27 66 27 79 31Z"/>' + ln('M71 64h8', 2.6),
      cut: cl('M32 70q12 -6 24 0M35 58q9 -5 18 0M39 47q5 -3 10 0', 1.4)
    },
    so_huette: {
      motif: '<path d="M24 56H76V82H24Z"/><path d="M14 58L50 30L86 58Z"/><path d="M64 40V26H71V45Z"/>' + cc([[34, 46, 3.6], [50, 37, 3.6], [64, 47, 3.6]]) + ln('M18 82H82', 2.4),
      cut: '<path d="M44 82V66H56V82Z"/><rect x="62" y="62" width="9" height="8"/>' + cl('M27 63H40M27 70H40M27 76H40', 1.1) + '<g fill="none" stroke="#000" stroke-width="1"><circle cx="34" cy="46" r="3.6"/><circle cx="50" cy="37" r="3.6"/><circle cx="64" cy="47" r="3.6"/></g>'
    },
    so_kraeuter: {
      motif: el(54, 56, 18, 13) + '<circle cx="34" cy="52" r="8"/>' + el(52, 36, 11, 7, -25) + el(66, 38, 9, 6, 20) + ln('M28 48l-6 -8M30 46l-2 -10M44 68l-4 10M56 68l0 10M64 66l4 10', 2),
      cut: cl('M46 44v24M58 44v24', 4) + '<circle cx="31" cy="50" r="1.8"/>' + cl('M44 36l14 2M60 37l10 3', 1)
    },
    so_kirsche: {
      motif: '<circle cx="38" cy="66" r="12"/><circle cx="64" cy="70" r="12"/>' + ln('M38 55Q44 36 58 24M64 59Q62 40 58 24', 2.4) + '<path d="M58 24C66 13 80 13 87 19C79 28 66 30 58 24Z"/>',
      cut: cl('M32 61a7 7 0 0 1 5 -4M58 65a7 7 0 0 1 5 -4', 1.8) + cl('M61 23Q72 19 84 19', 1.2)
    },
    so_gipfel: {
      motif: '<path d="M42 82L38 42L48 22L58 42L56 82Z"/><path d="M58 82L62 54L70 44L78 54L74 82Z"/><path d="M24 82L22 62L29 52L38 60L38 82Z"/>' + ln('M16 84H84', 2.4),
      cut: cl('M48 22L48 82M38 42L48 46L58 42M70 44L70 82M62 54L70 57L78 54M29 52L30 82', 1.1)
    }
  };
  Object.keys(ST).forEach(function (k) { L.art.addStamp(k, ST[k]); });

/* ENDE */
})(window.L = window.L || {});
