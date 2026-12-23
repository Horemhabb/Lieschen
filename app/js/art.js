/* Lieschen – Illustrationen im Waldorf-Aquarellstil.
   Alle Funktionen liefern eigenständige SVG-Strings ohne width/height. */
(function (L) {
  'use strict';

  var uid = 0;
  function id(p) { return p + '-' + (++uid); }

  var C = {
    papier: '#f8f4ea', papier2: '#f1ebdc', tinte: '#33382c', tinte2: '#6b6b58',
    wiese: '#7da25f', wieseD: '#4f7a3e', himmel: '#9cc3dd', sonne: '#f0c35a',
    krapp: '#c45d43', indigo: '#3d5a9e', erde: '#a77b52', lavendel: '#a99cc8'
  };

  /* ---------- Helfer ---------- */
  // Alle Bilder laufen durch svg(): Dort werden die hellen, reinen Farben in gedämpfte Pflanzenfarben
  // übersetzt (Krapp, Waid, Reseda, Ocker, Walnuss, Moos). So bleibt jede Zeichnung erkennbar, wirkt aber
  // wie mit Pflanzenfarben auf altes Papier gemalt. Eigene Bilder (js/art_jahr.js) bekommen das automatisch.
  function svg(vb, inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" aria-hidden="true" focusable="false">' + muteAll(inner) + '</svg>';
  }
  var HEX_RE = /#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-zA-Z_-])/g, muteCache = {};
  // Farbtöne der Pflanzenfarben (Grad): Krapp, Ocker, Reseda, Moos, Waid, Lavendel
  var HUES = [10, 38, 62, 92, 212, 262];
  function muteAll(str) { return String(str).replace(HEX_RE, function (m) { return mute(m); }); }
  function mute(hex) {
    if (muteCache[hex]) return muteCache[hex];
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var r = parseInt(h.slice(0, 2), 16) / 255, g = parseInt(h.slice(2, 4), 16) / 255, b = parseInt(h.slice(4, 6), 16) / 255;
    var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, s = 0, hu = 0, d = mx - mn;
    if (d > 0.0001) {
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      hu = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      hu *= 60;
    }
    // Farbton sanft zur nächsten Pflanzenfarbe ziehen
    var best = HUES[0], bd = 999;
    HUES.forEach(function (a) { var dd = ((a - hu + 540) % 360) - 180; if (Math.abs(dd) < Math.abs(bd)) { bd = dd; best = a; } });
    hu = (hu + bd * 0.35 + 360) % 360;
    s *= l > 0.86 ? 0.55 : 0.64;
    if (l < 0.5) l = l * 0.96;
    var out = hslHex(hu, s, l);
    // ein Hauch Papier (helle Töne) oder Walnuss (mittlere Töne) darüber: Lasur auf getöntem Grund
    out = l > 0.86 ? mix(out, '#f4ecda', 0.16) : mix(out, '#b9a47e', 0.1);
    muteCache[hex] = out;
    return out;
  }
  function hslHex(hu, s, l) {
    var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((hu / 60) % 2 - 1)), m = l - c / 2, r = 0, g = 0, b = 0;
    if (hu < 60) { r = c; g = x; } else if (hu < 120) { r = x; g = c; } else if (hu < 180) { g = c; b = x; }
    else if (hu < 240) { g = x; b = c; } else if (hu < 300) { r = x; b = c; } else { r = c; b = x; }
    return '#' + [r, g, b].map(function (v) { return ('0' + Math.round(Math.max(0, Math.min(1, v + m)) * 255).toString(16)).slice(-2); }).join('');
  }
  function rgb(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  function mix(a, b, t) {
    var x = rgb(a), y = rgb(b);
    return '#' + [0, 1, 2].map(function (i) {
      var v = Math.round(x[i] + (y[i] - x[i]) * t);
      return ('0' + Math.max(0, Math.min(255, v)).toString(16)).slice(-2);
    }).join('');
  }
  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (s + 0x6D2B79F5) >>> 0;
      var t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function n1(v) { return Math.round(v * 10) / 10; }
  function smoothClosed(p) {
    var n = p.length, d = 'M' + n1(p[0][0]) + ' ' + n1(p[0][1]);
    for (var i = 0; i < n; i++) {
      var p0 = p[(i - 1 + n) % n], p1 = p[i], p2 = p[(i + 1) % n], p3 = p[(i + 2) % n];
      d += 'C' + n1(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + n1(p1[1] + (p2[1] - p0[1]) / 6) + ' ' +
        n1(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + n1(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + n1(p2[0]) + ' ' + n1(p2[1]);
    }
    return d + 'Z';
  }
  function smoothOpen(p) {
    var n = p.length, d = 'M' + n1(p[0][0]) + ' ' + n1(p[0][1]);
    for (var i = 0; i < n - 1; i++) {
      var p0 = p[Math.max(i - 1, 0)], p1 = p[i], p2 = p[i + 1], p3 = p[Math.min(i + 2, n - 1)];
      d += 'C' + n1(p1[0] + (p2[0] - p0[0]) / 6) + ' ' + n1(p1[1] + (p2[1] - p0[1]) / 6) + ' ' +
        n1(p2[0] - (p3[0] - p1[0]) / 6) + ' ' + n1(p2[1] - (p3[1] - p1[1]) / 6) + ' ' + n1(p2[0]) + ' ' + n1(p2[1]);
    }
    return d;
  }
  /* organischer Fleck (Aquarell-Lache) */
  function blob(cx, cy, rx, ry, seed, wob, n) {
    var r = rng(seed), pts = [];
    n = n || 10;
    for (var i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2, k = 1 + (r() - 0.5) * wob;
      pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
    }
    return smoothClosed(pts);
  }
  /* Hügelkante von links nach rechts, nach unten geschlossen */
  function hill(y, amp, seed, w, h, n) {
    var r = rng(seed), pts = [];
    n = n || 7;
    for (var i = 0; i <= n; i++) pts.push([i / n * w, y + (r() - 0.5) * 2 * amp]);
    pts[0][0] = -10; pts[n][0] = w + 10;
    return smoothOpen(pts) + 'L' + (w + 10) + ' ' + h + 'L-10 ' + h + 'Z';
  }
  function wcFilter(fid, scale, freq, seed) {
    return '<filter id="' + fid + '" x="-8%" y="-8%" width="116%" height="116%">' +
      '<feTurbulence type="fractalNoise" baseFrequency="' + (freq || 0.035) + '" numOctaves="2" seed="' + (seed || 3) + '" result="n"/>' +
      '<feDisplacementMap in="SourceGraphic" in2="n" scale="' + (scale || 3) + '" xChannelSelector="R" yChannelSelector="G"/></filter>';
  }
  function frame(x, y, k, inner) { return '<g transform="translate(' + n1(x) + ' ' + n1(y) + ') scale(' + k + ') translate(-100 -182)">' + inner + '</g>'; }

  /* ---------- Landschafts-Bausteine ---------- */
  function tree(x, y, s, seed) {
    var g = '<path d="M' + n1(x - 3.5 * s) + ' ' + n1(y) + 'L' + n1(x - 2 * s) + ' ' + n1(y - 32 * s) + 'L' + n1(x + 2 * s) + ' ' + n1(y - 32 * s) + 'L' + n1(x + 3.5 * s) + ' ' + n1(y) + 'Z" fill="#8a6446"/>';
    g += '<path d="' + blob(x, y - 50 * s, 30 * s, 26 * s, seed, 0.25, 9) + '" fill="#7da25f" opacity=".85"/>';
    g += '<path d="' + blob(x - 11 * s, y - 43 * s, 18 * s, 15 * s, seed + 1, 0.3, 8) + '" fill="#a2c482" opacity=".7"/>';
    g += '<path d="' + blob(x + 10 * s, y - 57 * s, 16 * s, 13 * s, seed + 2, 0.3, 8) + '" fill="#5d8945" opacity=".55"/>';
    return g;
  }
  function fir(x, y, s, col, op) {
    col = col || C.wieseD;
    var g = '<rect x="' + n1(x - 2.5 * s) + '" y="' + n1(y - 10 * s) + '" width="' + n1(5 * s) + '" height="' + n1(10 * s) + '" fill="#7a5a40" opacity="' + (op || 1) + '"/>';
    var tiers = [[0, 26, 30], [-18, 21, 26], [-34, 15, 22]];
    tiers.forEach(function (t, i) {
      var by = y - 8 * s + t[0] * s, hw = t[1] * s, h = t[2] * s;
      g += '<path d="M' + n1(x - hw) + ' ' + n1(by) + 'Q' + n1(x - hw * 0.4) + ' ' + n1(by - h * 0.45) + ' ' + n1(x) + ' ' + n1(by - h) +
        'Q' + n1(x + hw * 0.4) + ' ' + n1(by - h * 0.45) + ' ' + n1(x + hw) + ' ' + n1(by) + 'Q' + n1(x) + ' ' + n1(by + 4 * s) + ' ' + n1(x - hw) + ' ' + n1(by) + 'Z" fill="' + (i === 1 ? mix(col, '#ffffff', 0.12) : col) + '" opacity="' + (op || 0.9) + '"/>';
    });
    return g;
  }
  function flowers(x, y, seed, n, s) {
    var r = rng(seed), g = '', cols = [C.krapp, C.sonne, C.lavendel, '#ffffff', '#e88f6a'];
    s = s || 1;
    for (var i = 0; i < (n || 6); i++) {
      var fx = x + (r() - 0.5) * 60 * s, fy = y + (r() - 0.5) * 22 * s;
      g += '<path d="M' + n1(fx) + ' ' + n1(fy + 7 * s) + 'L' + n1(fx) + ' ' + n1(fy + 1) + '" stroke="#6f9653" stroke-width="' + n1(1.6 * s) + '" stroke-linecap="round"/>';
      g += '<circle cx="' + n1(fx) + '" cy="' + n1(fy) + '" r="' + n1((2.4 + r() * 1.6) * s) + '" fill="' + cols[Math.floor(r() * cols.length)] + '" opacity=".9"/>';
    }
    return g;
  }
  function grass(x, y, s, col) {
    s = s || 1; col = col || '#6f9653';
    return '<path d="M' + n1(x - 5 * s) + ' ' + n1(y) + 'q' + n1(1 * s) + ' ' + n1(-7 * s) + ' ' + n1(-3 * s) + ' ' + n1(-11 * s) +
      'M' + n1(x) + ' ' + n1(y) + 'q' + n1(0) + ' ' + n1(-8 * s) + ' ' + n1(2 * s) + ' ' + n1(-13 * s) +
      'M' + n1(x + 5 * s) + ' ' + n1(y) + 'q' + n1(1 * s) + ' ' + n1(-6 * s) + ' ' + n1(5 * s) + ' ' + n1(-9 * s) +
      '" fill="none" stroke="' + col + '" stroke-width="' + n1(1.8 * s) + '" stroke-linecap="round" opacity=".8"/>';
  }
  function house(x, y, s, roof) {
    var w = 46 * s, h = 34 * s;
    return '<path d="M' + n1(x - w / 2) + ' ' + n1(y) + 'L' + n1(x - w / 2) + ' ' + n1(y - h) + 'L' + n1(x + w / 2) + ' ' + n1(y - h) + 'L' + n1(x + w / 2) + ' ' + n1(y) + 'Z" fill="#f0e4cb" stroke="' + C.erde + '" stroke-opacity=".45" stroke-width="' + n1(1.5 * s) + '"/>' +
      '<path d="M' + n1(x - w / 2 - 6 * s) + ' ' + n1(y - h + 2 * s) + 'L' + n1(x) + ' ' + n1(y - h - 26 * s) + 'L' + n1(x + w / 2 + 6 * s) + ' ' + n1(y - h + 2 * s) + 'Z" fill="' + (roof || '#a8553f') + '" opacity=".9"/>' +
      '<rect x="' + n1(x - 5 * s) + '" y="' + n1(y - 16 * s) + '" width="' + n1(10 * s) + '" height="' + n1(16 * s) + '" rx="' + n1(4 * s) + '" fill="#7a5238"/>' +
      '<rect x="' + n1(x + 10 * s) + '" y="' + n1(y - 26 * s) + '" width="' + n1(8 * s) + '" height="' + n1(8 * s) + '" fill="#cfe0ea" stroke="#7a5238" stroke-width="' + n1(1.2 * s) + '"/>';
  }

  /* ---------- Tiere (Rahmen 200×200, Füße auf y≈182) ---------- */
  function eyeOpen(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + C.tinte + '"/><circle cx="' + n1(x + r * 0.35) + '" cy="' + n1(y - r * 0.35) + '" r="' + n1(r * 0.33) + '" fill="#fff"/>';
  }
  function eyeShut(x, y, w, col) {
    return '<path d="M' + n1(x - w) + ' ' + y + 'Q' + x + ' ' + n1(y + w * 0.95) + ' ' + n1(x + w) + ' ' + y + '" fill="none" stroke="' + (col || C.tinte) + '" stroke-width="2" stroke-linecap="round"/>';
  }

  function hen(c, mood) {
    var dark = mix(c, C.tinte, 0.36), deep = mix(c, C.tinte, 0.55), light = mix(c, '#ffffff', 0.5);
    var comb = '#c8473a', beak = '#e2a23a', leg = '#d9973a';
    var s = '';
    // Schwanzfedern
    s += '<path d="M60 124C38 112 26 86 34 62C44 84 56 98 70 104Z" fill="' + deep + '" opacity=".75"/>';
    s += '<path d="M64 116C48 96 44 66 56 46C62 70 70 86 82 96Z" fill="' + dark + '" opacity=".85"/>';
    s += '<path d="M70 108C62 88 64 62 78 48C78 70 82 84 92 94Z" fill="' + mix(c, C.krapp, 0.2) + '" opacity=".7"/>';
    // Körper
    s += '<path d="M52 122C50 96 76 84 104 88C128 91 146 108 146 130C146 154 122 168 96 167C70 166 54 148 52 122Z" fill="' + c + '" stroke="' + dark + '" stroke-opacity=".4" stroke-width="2"/>';
    s += '<ellipse cx="114" cy="142" rx="26" ry="17" fill="' + light + '" opacity=".5"/>';
    // Hals und Kopf
    s += '<path d="M112 100C112 84 120 70 132 64L152 72C156 88 150 104 136 112Z" fill="' + c + '"/>';
    s += '<ellipse cx="140" cy="70" rx="19" ry="20" fill="' + c + '"/>';
    s += '<path d="M128 62C134 56 146 56 152 62" fill="none" stroke="' + light + '" stroke-opacity=".6" stroke-width="3" stroke-linecap="round"/>';
    // Kamm, Schnabel, Kehllappen
    s += '<path d="M126 56C122 46 130 40 134 47C134 37 146 36 146 46C150 38 160 42 155 53C150 58 132 60 126 56Z" fill="' + comb + '"/>';
    s += '<path d="M156 65C164 65 170 68 174 72C169 75 162 77 156 77Z" fill="' + beak + '"/>';
    s += '<path d="M157 71.5L168 72" stroke="' + mix(beak, C.tinte, 0.4) + '" stroke-width="1.2" stroke-linecap="round"/>';
    s += '<path d="M152 78C148 86 150 96 156 96C162 96 162 86 158 78Z" fill="' + comb + '"/>';
    s += '<ellipse cx="139" cy="78" rx="5" ry="3.4" fill="' + C.krapp + '" opacity=".14"/>';
    s += mood === 'sleep' ? eyeShut(147, 66, 4.5) : eyeOpen(147, 66, 3.5);
    // Flügel
    s += '<path d="M72 118C82 100 114 100 124 118C120 136 98 146 78 136C72 132 70 124 72 118Z" fill="' + dark + '" opacity=".55"/>';
    s += '<path d="M84 124C92 130 104 132 114 128M82 116C92 122 104 124 118 120" fill="none" stroke="' + deep + '" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/>';
    // Beine
    s += '<path d="M90 164L88 180M106 165L108 180" stroke="' + leg + '" stroke-width="4" stroke-linecap="round"/>';
    s += '<path d="M88 180l-8 2M88 180l2 3M88 180l8 1M108 180l-7 2M108 180l3 3M108 180l8 0" stroke="' + leg + '" stroke-width="3" stroke-linecap="round"/>';
    return s;
  }

  function hedgehog(c, mood) {
    var dark = mix(c, C.tinte, 0.35), light = mix(c, '#ffffff', 0.35);
    var face = mix(c, '#f3e4c8', 0.62), faceD = mix(face, C.tinte, 0.2);
    var s = '<ellipse cx="104" cy="171" rx="58" ry="11" fill="' + face + '"/>';
    var cx = 104, cy = 172, rx = 62, ry = 86, pts = [], n = 24, a0 = Math.PI, a1 = Math.PI * 0.22, i;
    for (i = 0; i <= n; i++) {
      var a = a0 + (a1 - a0) * i / n, k = (i % 2) ? 1 : 0.85;
      pts.push(n1(cx + rx * k * Math.cos(a)) + ' ' + n1(cy - ry * k * Math.sin(a)));
    }
    s += '<path d="M' + pts.join('L') + 'L140 152L60 176Z" fill="' + c + '" stroke="' + dark + '" stroke-opacity=".45" stroke-width="1.6" stroke-linejoin="round"/>';
    s += '<path d="M54 170C56 128 82 100 112 100C128 100 140 108 146 120L136 150Z" fill="' + dark + '" opacity=".3"/>';
    var str = '';
    for (i = 0; i < 9; i++) {
      var b = Math.PI * (0.9 - i * 0.075), x1 = cx + 46 * Math.cos(b), y1 = cy - 64 * Math.sin(b);
      str += 'M' + n1(x1) + ' ' + n1(y1) + 'L' + n1(x1 + 12 * Math.cos(b + 0.25)) + ' ' + n1(y1 - 14 * Math.sin(b + 0.25));
    }
    s += '<path d="' + str + '" stroke="' + light + '" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>';
    s += '<path d="M124 116C148 114 168 134 182 148C185 153 181 158 175 158C160 160 140 164 124 160C112 150 112 126 124 116Z" fill="' + face + '" stroke="' + faceD + '" stroke-opacity=".4" stroke-width="1.5"/>';
    s += '<circle cx="136" cy="116" r="6.5" fill="' + faceD + '"/>';
    s += '<circle cx="178" cy="150" r="5" fill="' + C.tinte + '"/>';
    s += '<ellipse cx="152" cy="147" rx="5" ry="3.4" fill="' + C.krapp + '" opacity=".13"/>';
    s += mood === 'sleep' ? eyeShut(153, 134, 4.2) : eyeOpen(153, 134, 3.3);
    s += '<ellipse cx="82" cy="181" rx="9" ry="3.6" fill="' + faceD + '"/><ellipse cx="140" cy="180" rx="8" ry="3.4" fill="' + faceD + '"/>';
    return s;
  }

  function owl(c, mood) {
    var dark = mix(c, C.tinte, 0.35), light = mix(c, '#ffffff', 0.55), disc = mix(c, '#ffffff', 0.68);
    var s = '';
    s += '<path d="M62 68L54 36L82 54Z" fill="' + dark + '"/><path d="M138 68L146 36L118 54Z" fill="' + dark + '"/>';
    s += '<path d="M100 46C132 46 150 78 150 116C150 154 128 178 100 178C72 178 50 154 50 116C50 78 68 46 100 46Z" fill="' + c + '" stroke="' + dark + '" stroke-opacity=".4" stroke-width="2"/>';
    s += '<ellipse cx="100" cy="138" rx="32" ry="34" fill="' + light + '" opacity=".65"/>';
    var v = '';
    [[88, 126], [100, 126], [112, 126], [82, 140], [94, 140], [106, 140], [118, 140], [88, 154], [100, 154], [112, 154]].forEach(function (p) {
      v += 'M' + (p[0] - 4) + ' ' + p[1] + 'q4 4 8 0';
    });
    s += '<path d="' + v + '" fill="none" stroke="' + dark + '" stroke-opacity=".45" stroke-width="1.8" stroke-linecap="round"/>';
    s += '<path d="M54 100C40 120 42 150 62 168C68 150 70 124 64 100Z" fill="' + dark + '" opacity=".75"/>';
    s += '<path d="M146 100C160 120 158 150 138 168C132 150 130 124 136 100Z" fill="' + dark + '" opacity=".75"/>';
    s += '<circle cx="82" cy="88" r="19" fill="' + disc + '" stroke="' + dark + '" stroke-opacity=".3" stroke-width="1.5"/>';
    s += '<circle cx="118" cy="88" r="19" fill="' + disc + '" stroke="' + dark + '" stroke-opacity=".3" stroke-width="1.5"/>';
    if (mood === 'sleep') {
      s += eyeShut(82, 88, 7) + eyeShut(118, 88, 7);
    } else {
      s += '<circle cx="82" cy="88" r="9" fill="' + C.sonne + '"/><circle cx="118" cy="88" r="9" fill="' + C.sonne + '"/>';
      s += eyeOpen(82, 88, 5.8) + eyeOpen(118, 88, 5.8);
    }
    s += '<path d="M95 99L105 99L100 111Z" fill="#d9a14a"/>';
    s += '<ellipse cx="72" cy="104" rx="5" ry="3" fill="' + C.krapp + '" opacity=".12"/><ellipse cx="128" cy="104" rx="5" ry="3" fill="' + C.krapp + '" opacity=".12"/>';
    s += '<path d="M84 177l0 5M89 177l0 5M94 177l0 5M106 177l0 5M111 177l0 5M116 177l0 5" stroke="#d9973a" stroke-width="4" stroke-linecap="round"/>';
    return s;
  }

  function sheep(c, mood) {
    var dark = mix(c, C.tinte, 0.22), faceC = '#4a453e', legC = '#47423b';
    var s = '';
    s += '<path d="M70 150L68 180M86 154L86 181M120 154L120 181M136 150L138 180" stroke="' + legC + '" stroke-width="7" stroke-linecap="round"/>';
    s += '<circle cx="40" cy="122" r="9" fill="' + c + '" stroke="' + dark + '" stroke-opacity=".35" stroke-width="1.5"/>';
    var wool = [[60, 128, 20], [72, 108, 22], [96, 100, 24], [120, 106, 22], [134, 126, 20], [120, 148, 20], [94, 152, 22], [68, 148, 20]];
    var out = '';
    wool.forEach(function (w) { out += '<circle cx="' + w[0] + '" cy="' + w[1] + '" r="' + w[2] + '"/>'; });
    s += '<g fill="' + c + '" stroke="' + dark + '" stroke-opacity=".4" stroke-width="2">' + out + '</g>';
    s += '<g fill="' + c + '">' + out + '<circle cx="98" cy="128" r="32"/></g>';
    s += '<ellipse cx="98" cy="146" rx="40" ry="14" fill="' + dark + '" opacity=".18"/>';
    s += '<ellipse cx="88" cy="112" rx="22" ry="12" fill="#ffffff" opacity=".25"/>';
    s += '<ellipse cx="133" cy="84" rx="10" ry="4.5" fill="' + faceC + '" transform="rotate(-25 133 84)"/>';
    s += '<ellipse cx="171" cy="80" rx="10" ry="4.5" fill="' + faceC + '" transform="rotate(25 171 80)"/>';
    s += '<path d="M138 76C140 66 160 64 166 76C172 90 168 108 156 112C146 114 136 104 136 92C136 86 136 80 138 76Z" fill="' + faceC + '"/>';
    if (mood === 'sleep') {
      s += eyeShut(146, 89, 3.6, '#efe6d6') + eyeShut(160, 89, 3.6, '#efe6d6');
    } else {
      s += '<circle cx="146" cy="88" r="3.8" fill="#f8f4ea"/><circle cx="146.8" cy="88.4" r="2.1" fill="' + C.tinte + '"/>';
      s += '<circle cx="160" cy="88" r="3.8" fill="#f8f4ea"/><circle cx="160.8" cy="88.4" r="2.1" fill="' + C.tinte + '"/>';
    }
    s += '<path d="M149 103q4 3 8 0" fill="none" stroke="#efe6d6" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>';
    s += '<ellipse cx="143" cy="98" rx="4" ry="2.6" fill="' + C.krapp + '" opacity=".15"/>';
    s += '<g fill="' + c + '"><circle cx="144" cy="69" r="9"/><circle cx="156" cy="67" r="9"/><circle cx="150" cy="60" r="8"/></g>';
    return s;
  }

  var KIND = {
    huhn: {
      draw: hen,
      scarf: '<path d="M110 98C124 107 142 106 157 96L160 105C145 117 122 117 107 107Z"/><path d="M120 108C118 120 112 128 106 133L115 135C121 128 125 120 127 110Z"/>',
      flower: [123, 54], basket: [38, 182], basketEggs: true,
      lantern: [118, 124, 176, 98], zz: [164, 44]
    },
    igel: {
      draw: hedgehog,
      scarf: '<path d="M121 113C130 128 133 146 129 163" fill="none" stroke-width="9" stroke-linecap="round"/><path d="M128 148C138 156 142 164 140 172L132 170C133 164 130 158 124 154Z"/>',
      flower: [131, 106], basket: [26, 182],
      lantern: [146, 166, 170, 96], zz: [158, 104]
    },
    eule: {
      draw: owl,
      scarf: '<path d="M60 108C80 121 120 121 140 108L142 118C120 132 80 132 58 118Z"/><path d="M124 121C128 133 128 143 124 151L133 151C137 141 137 131 133 119Z"/>',
      flower: [66, 50], basket: [24, 182],
      lantern: [146, 140, 180, 98], zz: [140, 34]
    },
    schaf: {
      draw: sheep,
      scarf: '<path d="M124 104C132 116 148 120 162 113L164 122C149 131 130 127 119 113Z"/><path d="M134 121C134 133 130 142 124 148L132 152C138 145 142 135 142 123Z"/>',
      flower: [137, 60], basket: [22, 182],
      lantern: [140, 146, 182, 108], zz: [172, 54]
    }
  };

  function flowerAt(x, y, petal) {
    var g = '<path d="M' + (x - 2) + ' ' + (y + 6) + 'q-6 2 -9 -3q6 -2 9 3Z" fill="' + C.wiese + '"/>';
    for (var i = 0; i < 5; i++) {
      var a = i / 5 * Math.PI * 2 - Math.PI / 2;
      g += '<circle cx="' + n1(x + Math.cos(a) * 5.2) + '" cy="' + n1(y + Math.sin(a) * 5.2) + '" r="4.3" fill="' + petal + '"/>';
    }
    return g + '<circle cx="' + x + '" cy="' + y + '" r="3.2" fill="' + C.sonne + '"/>';
  }
  function smallBasket(x, y, eggs) {
    var g = '<ellipse cx="' + x + '" cy="' + (y - 15) + '" rx="15" ry="4" fill="#6e4d33"/>';
    if (eggs) {
      g += '<ellipse cx="' + (x - 5) + '" cy="' + (y - 18) + '" rx="4.6" ry="6" fill="#f6efe0" stroke="#d9c9a6" stroke-width="1"/>';
      g += '<ellipse cx="' + (x + 5) + '" cy="' + (y - 17) + '" rx="4.4" ry="5.6" fill="#e8d2b0" stroke="#cdb48c" stroke-width="1"/>';
    } else {
      g += '<circle cx="' + (x - 5) + '" cy="' + (y - 17) + '" r="5" fill="' + C.krapp + '"/><circle cx="' + (x + 5) + '" cy="' + (y - 16) + '" r="4.6" fill="#d97a4a"/>';
      g += '<path d="M' + (x - 4) + ' ' + (y - 22) + 'q2 -5 6 -5" fill="none" stroke="' + C.wieseD + '" stroke-width="1.6" stroke-linecap="round"/>';
    }
    g += '<path d="M' + (x - 15) + ' ' + (y - 15) + 'L' + (x + 15) + ' ' + (y - 15) + 'L' + (x + 12) + ' ' + (y - 1) + 'Q' + x + ' ' + (y + 1) + ' ' + (x - 12) + ' ' + (y - 1) + 'Z" fill="#b98c5e" stroke="#8a6440" stroke-opacity=".6" stroke-width="1.2"/>';
    g += '<path d="M' + (x - 14) + ' ' + (y - 10) + 'h28M' + (x - 13) + ' ' + (y - 5) + 'h26" stroke="#8a6440" stroke-opacity=".55" stroke-width="1.2"/>';
    g += '<path d="M' + (x - 15) + ' ' + (y - 15) + 'Q' + x + ' ' + (y - 11) + ' ' + (x + 15) + ' ' + (y - 15) + '" fill="none" stroke="#8a6440" stroke-width="2.4" stroke-linecap="round"/>';
    return g;
  }
  function lanternAt(p, gid) {
    var sx = p[0], sy = p[1], ex = p[2], ey = p[3];
    var g = '<path d="M' + sx + ' ' + sy + 'Q' + n1((sx + ex) / 2 + 4) + ' ' + n1((sy + ey) / 2 - 8) + ' ' + ex + ' ' + ey + '" fill="none" stroke="#7a5238" stroke-width="3" stroke-linecap="round"/>';
    g += '<path d="M' + ex + ' ' + ey + 'v6" stroke="' + C.tinte2 + '" stroke-width="1.2"/>';
    g += '<circle cx="' + ex + '" cy="' + (ey + 17) + '" r="24" fill="url(#' + gid + ')"/>';
    g += '<rect x="' + (ex - 9) + '" y="' + (ey + 6) + '" width="18" height="22" rx="7" fill="' + C.sonne + '" stroke="#c98f2e" stroke-opacity=".6" stroke-width="1.2"/>';
    g += '<ellipse cx="' + ex + '" cy="' + (ey + 17) + '" rx="5.5" ry="7" fill="#fff6cf" opacity=".85"/>';
    g += '<path d="M' + (ex - 2.6) + ' ' + (ey + 13) + 'a4.2 4.2 0 1 0 4.6 7.6a3.4 3.4 0 1 1 -4.6 -7.6Z" fill="' + C.krapp + '" opacity=".75"/>';
    g += '<rect x="' + (ex - 7) + '" y="' + (ey + 5) + '" width="14" height="3.4" rx="1.5" fill="' + C.krapp + '"/>';
    g += '<rect x="' + (ex - 7) + '" y="' + (ey + 26) + '" width="14" height="3.4" rx="1.5" fill="' + C.krapp + '"/>';
    return g;
  }
  function zz(x, y) {
    return '<path d="M' + x + ' ' + y + 'h7l-7 8h7M' + (x + 10) + ' ' + (y - 14) + 'h9l-9 10h9" fill="none" stroke="' + C.tinte2 + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>';
  }

  var companionColors = {
    huhn: ['#cf8a4e', '#f2e8d4', '#8e5a3a', '#d8b46a'],
    igel: ['#8b6b4e', '#a98563', '#6e5a49', '#b59673'],
    eule: ['#a77b52', '#8f8a7a', '#c9a26e', '#7d6f94'],
    schaf: ['#f3ecdf', '#dcd5c6', '#b8946e', '#8f8c86']
  };

  function companion(kind, color, stage, opts) {
    if (!Object.prototype.hasOwnProperty.call(KIND, kind)) kind = 'huhn';
    stage = Math.max(1, Math.min(5, Math.round(stage) || 1));
    // Farbe kommt aus dem Speicher: nur echte Farbwerte in das SVG lassen
    color = typeof color === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(color) ? color : companionColors[kind][0];
    var mood = opts && opts.mood === 'sleep' ? 'sleep' : 'happy';
    var K = KIND[kind];
    var sc = [0.7, 0.78, 0.86, 0.93, 1][stage - 1];
    var fid = id('wc'), gid = id('glow');
    var defs = '<defs>' + wcFilter(fid, 2.4, 0.035, 5) +
      '<radialGradient id="' + gid + '"><stop offset="0" stop-color="' + C.sonne + '" stop-opacity=".7"/><stop offset="1" stop-color="' + C.sonne + '" stop-opacity="0"/></radialGradient></defs>';
    var shadow = '<ellipse cx="100" cy="184" rx="' + n1(66 * sc) + '" ry="6" fill="' + C.tinte + '" opacity=".12"/>';
    var body = '';
    if (stage >= 4) body += smallBasket(K.basket[0], K.basket[1], K.basketEggs);
    body += K.draw(color, mood);
    if (stage >= 2) body += '<g fill="' + C.krapp + '" stroke="' + C.krapp + '">' + K.scarf.replace(/<path d="([^"]*)"\/>/g, '<path d="$1" stroke="none"/>') + '</g>';
    if (stage >= 3) body += flowerAt(K.flower[0], K.flower[1], kind === 'eule' ? '#f6efe6' : C.lavendel);
    var extra = stage >= 5 ? lanternAt(K.lantern, gid) : '';
    if (mood === 'sleep') extra += zz(K.zz[0], K.zz[1]);
    return svg('0 0 200 200', defs + shadow +
      '<g transform="translate(100 182) scale(' + sc + ') translate(-100 -182)"><g filter="url(#' + fid + ')">' + body + '</g>' + extra + '</g>');
  }

  /* ---------- Orte (240×160) ---------- */
  function sceneBase(seed, skyId) {
    var g = '<rect width="240" height="160" fill="url(#' + skyId + ')"/>';
    g += '<path d="' + hill(96, 8, seed, 240, 160, 5) + '" fill="#c3d8ab" opacity=".9"/>';
    g += '<path d="' + hill(110, 6, seed + 7, 240, 160, 6) + '" fill="#a9c78e"/>';
    g += '<path d="' + hill(132, 5, seed + 3, 240, 160, 6) + '" fill="#93b878" opacity=".75"/>';
    return g;
  }
  function skyDef(skyId) {
    return '<linearGradient id="' + skyId + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d6e6ef"/><stop offset=".65" stop-color="' + C.papier + '"/></linearGradient>';
  }

  var SCENES = {
    hof: function () {
      var g = '';
      g += '<circle cx="212" cy="26" r="20" fill="' + C.sonne + '" opacity=".25"/><circle cx="212" cy="26" r="11" fill="' + C.sonne + '" opacity=".85"/>';
      // Zaun
      var posts = '';
      for (var x = 128; x <= 228; x += 17) posts += '<rect x="' + x + '" y="82" width="5" height="30" rx="2"/>';
      g += '<path d="M124 92H234M124 104H234" stroke="#c4a77f" stroke-width="3"/>';
      g += '<g fill="#dcc6a2" stroke="#b08a60" stroke-opacity=".5" stroke-width="1">' + posts + '</g>';
      // Hühnerstall
      g += '<path d="M38 110v18M88 110v18" stroke="#8a6440" stroke-width="4" stroke-linecap="round"/>';
      g += '<path d="M30 66H96V112H30Z" fill="#c99d6b" stroke="#8a6440" stroke-opacity=".5" stroke-width="1.5"/>';
      g += '<path d="M40 68V110M50 68V110M60 68V110M70 68V110M80 68V110" stroke="#8a6440" stroke-opacity=".25" stroke-width="1.2"/>';
      g += '<path d="M22 70L63 40L104 70Z" fill="#9c4f3c"/><path d="M22 70L63 40L104 70" fill="none" stroke="#7a3a2c" stroke-opacity=".5" stroke-width="2" stroke-linejoin="round"/>';
      g += '<path d="M54 112V96Q61 88 68 96V112Z" fill="#5d4330"/>';
      g += '<circle cx="82" cy="84" r="6" fill="#efe3c6" stroke="#8a6440" stroke-width="1.5"/>';
      g += '<path d="M61 112L36 140" stroke="#b58a5c" stroke-width="5" stroke-linecap="round"/>';
      g += '<path d="M56 118l4 3M50 124l4 3M44 131l4 3" stroke="#8a6440" stroke-width="1.6" stroke-linecap="round"/>';
      // Nest mit Eiern
      g += '<ellipse cx="112" cy="140" rx="23" ry="8" fill="#e3c27a"/>';
      g += '<path d="M92 138l8 3M100 144l9 -2M116 145l9 -3M124 138l8 2M104 136l-6 -2" stroke="#c9a253" stroke-width="1.4" stroke-linecap="round"/>';
      g += '<ellipse cx="104" cy="133" rx="5" ry="6.4" fill="#f6efe0" stroke="#d9c9a6"/><ellipse cx="114" cy="131" rx="5" ry="6.6" fill="#e9d3b0" stroke="#cdb48c"/><ellipse cx="123" cy="134" rx="4.8" ry="6.2" fill="#f6efe0" stroke="#d9c9a6"/>';
      // Henne
      g += frame(176, 142, 0.34, hen('#cf8a4e', 'happy'));
      g += grass(18, 146, 1) + grass(150, 150, 0.9) + grass(222, 146, 1);
      return g;
    },
    garten: function () {
      var g = '';
      g += '<path d="M8 126L120 120L124 136L6 146Z" fill="#9b7350" opacity=".85"/>';
      g += '<path d="M128 118L232 114L236 130L132 136Z" fill="#9b7350" opacity=".8"/>';
      [[22, 128], [42, 127], [62, 126], [84, 125], [104, 124]].forEach(function (p) {
        g += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="6" fill="#7da25f"/><circle cx="' + (p[0] + 2) + '" cy="' + (p[1] - 2) + '" r="4" fill="#a8c884"/>';
      });
      for (var x = 140; x <= 226; x += 14) {
        g += '<path d="M' + x + ' 122q-4 -8 -6 -11M' + x + ' 122q0 -9 1 -13M' + x + ' 122q4 -7 7 -10" fill="none" stroke="#5f8a47" stroke-width="1.8" stroke-linecap="round"/>';
        g += '<path d="M' + (x - 2) + ' 122h4" stroke="#e08a3e" stroke-width="3" stroke-linecap="round"/>';
      }
      // Bohnenstangen
      g += '<path d="M28 120L52 34M74 120L52 34M52 122L52 32" stroke="#8a6440" stroke-width="3" stroke-linecap="round"/>';
      g += '<path d="M47 36l10 4" stroke="#c4a77f" stroke-width="2"/>';
      var leaves = '';
      [[34, 100, -30], [40, 80, 20], [46, 58, -20], [66, 98, 30], [61, 76, -25], [56, 54, 25], [52, 108, 0], [52, 84, -10], [52, 62, 15]].forEach(function (l) {
        leaves += '<ellipse cx="' + l[0] + '" cy="' + l[1] + '" rx="6" ry="3.6" transform="rotate(' + l[2] + ' ' + l[0] + ' ' + l[1] + ')"/>';
      });
      g += '<g fill="#6f9a52" opacity=".9">' + leaves + '</g>';
      g += '<circle cx="38" cy="90" r="2.4" fill="' + C.krapp + '"/><circle cx="63" cy="70" r="2.4" fill="' + C.krapp + '"/><circle cx="52" cy="96" r="2.4" fill="' + C.krapp + '"/>';
      // Sonnenblume
      g += '<path d="M200 130C198 100 202 72 200 50" fill="none" stroke="#4f7a3e" stroke-width="3.2" stroke-linecap="round"/>';
      g += '<ellipse cx="190" cy="92" rx="11" ry="5" transform="rotate(25 190 92)" fill="#6f9a52"/><ellipse cx="210" cy="78" rx="11" ry="5" transform="rotate(-25 210 78)" fill="#6f9a52"/>';
      var pet = '';
      for (var i = 0; i < 14; i++) pet += '<ellipse cx="200" cy="30" rx="3.6" ry="9" transform="rotate(' + (i * 360 / 14) + ' 200 40)"/>';
      g += '<g fill="' + C.sonne + '">' + pet + '</g>';
      g += '<circle cx="200" cy="40" r="8" fill="#7a5233"/><circle cx="198" cy="38" r="3" fill="#946743"/>';
      // Biene
      g += '<path d="M118 66C130 52 142 58 152 50" fill="none" stroke="' + C.tinte2 + '" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="2 3"/>';
      g += '<ellipse cx="158" cy="44" rx="5" ry="6" fill="#dcebf3" opacity=".85" transform="rotate(-20 158 44)"/><ellipse cx="165" cy="43" rx="4.5" ry="5.5" fill="#dcebf3" opacity=".85" transform="rotate(20 165 43)"/>';
      g += '<ellipse cx="161" cy="50" rx="7" ry="5" fill="' + C.sonne + '"/><path d="M159 45.5v9M163 45.5v9" stroke="#6e4a32" stroke-width="1.8"/><circle cx="168" cy="49" r="1.2" fill="' + C.tinte + '"/>';
      g += grass(12, 150, 1) + grass(120, 152, 0.9);
      return g;
    },
    muehle: function () {
      var g = '';
      // Mühle
      g += '<path d="M22 70H90V132H22Z" fill="#efe6d2" stroke="' + C.erde + '" stroke-opacity=".45" stroke-width="1.5"/>';
      g += '<g fill="' + C.erde + '" opacity=".2"><rect x="28" y="110" width="12" height="6" rx="2"/><rect x="60" y="84" width="14" height="6" rx="2"/><rect x="44" y="122" width="12" height="6" rx="2"/><rect x="72" y="104" width="10" height="6" rx="2"/></g>';
      g += '<path d="M14 74L56 40L98 74Z" fill="#8d5a3d"/>';
      g += '<rect x="34" y="82" width="12" height="12" fill="#cfe0ea" stroke="#7a5238" stroke-width="1.5"/><path d="M40 82v12M34 88h12" stroke="#7a5238" stroke-width="1"/>';
      g += '<path d="M52 132V112Q58 104 64 112V132Z" fill="#6e4a32"/>';
      // Mühlrad
      var spokes = '', pads = '';
      for (var i = 0; i < 8; i++) {
        var a = i / 8 * Math.PI * 2;
        spokes += 'M104 116L' + n1(104 + Math.cos(a) * 24) + ' ' + n1(116 + Math.sin(a) * 24);
        pads += '<rect x="' + n1(104 + Math.cos(a) * 25 - 4) + '" y="' + n1(116 + Math.sin(a) * 25 - 2.5) + '" width="8" height="5" rx="1" transform="rotate(' + n1(a * 180 / Math.PI + 90) + ' ' + n1(104 + Math.cos(a) * 25) + ' ' + n1(116 + Math.sin(a) * 25) + ')"/>';
      }
      g += '<path d="' + spokes + '" stroke="#8a6440" stroke-width="2.4"/>';
      g += '<circle cx="104" cy="116" r="24" fill="none" stroke="#7a5238" stroke-width="4"/>';
      g += '<g fill="#a77b52">' + pads + '</g><circle cx="104" cy="116" r="5" fill="#6e4a32"/>';
      // Bach
      g += '<path d="M-4 128C40 122 76 134 112 140C138 144 152 152 158 164L-4 164Z" fill="' + C.himmel + '" opacity=".88"/>';
      g += '<path d="M10 138q10 -4 20 0M48 142q10 -4 20 0M92 148q10 -4 20 0M120 152q8 -3 16 0" fill="none" stroke="#ffffff" stroke-opacity=".7" stroke-width="1.6" stroke-linecap="round"/>';
      g += '<path d="M120 136q4 -6 8 -2M126 140q5 -5 9 0" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/>';
      // Backhaus
      g += '<path d="M152 88H214V128H152Z" fill="#ead9bb" stroke="' + C.erde + '" stroke-opacity=".45" stroke-width="1.5"/>';
      g += '<rect x="198" y="58" width="9" height="22" fill="#7a5238"/>';
      g += '<path d="M146 92L183 64L220 92Z" fill="#a8553f"/>';
      g += '<circle cx="204" cy="50" r="5" fill="#d8d3dd" opacity=".7"/><circle cx="208" cy="38" r="6.5" fill="#d8d3dd" opacity=".55"/><circle cx="203" cy="25" r="8" fill="#d8d3dd" opacity=".4"/>';
      g += '<path d="M162 128V114Q172 104 182 114V128Z" fill="#5b3a2a"/><ellipse cx="172" cy="123" rx="7" ry="4.6" fill="' + C.sonne + '" opacity=".9"/><ellipse cx="172" cy="124" rx="4" ry="2.6" fill="' + C.krapp + '" opacity=".7"/>';
      g += '<path d="M188 138h30M192 138v10M214 138v10" stroke="#8a6440" stroke-width="3" stroke-linecap="round"/>';
      g += '<path d="M190 136C192 124 214 122 217 136Z" fill="#c98a4a"/><path d="M197 128l4 5M203 126l4 5M209 127l4 5" stroke="#9a6a3a" stroke-width="1.6" stroke-linecap="round"/>';
      g += grass(228, 150, 0.9) + grass(176, 152, 0.8);
      return g;
    },
    werkstatt: function () {
      var g = '';
      g += '<path d="M40 62H150V130H40Z" fill="#f0e4c9"/>';
      g += '<path d="M30 66L95 30L160 66Z" fill="#9c4f3c"/><path d="M44 58L95 32L146 58" fill="none" stroke="#7a3a2c" stroke-opacity=".35" stroke-width="1.5"/>';
      g += '<rect x="50" y="70" width="16" height="16" fill="#cfe0ea"/><path d="M58 70v16M50 78h16" stroke="#6e4a32" stroke-width="1.4"/>';
      g += '<path d="M80 130V104Q95 92 112 104V130Z" fill="#3d2b20"/>';
      g += '<ellipse cx="96" cy="124" rx="11" ry="6" fill="' + C.sonne + '" opacity=".85"/><ellipse cx="96" cy="125" rx="6" ry="3.4" fill="' + C.krapp + '" opacity=".75"/>';
      g += '<path d="M40 62H150V130H40ZM40 96H150M75 62V96M118 62V96M40 96L75 62M118 62L150 96M70 96V130M122 96V130M122 96L150 130" fill="none" stroke="#6e4a32" stroke-width="3.6" stroke-linejoin="round"/>';
      // Zunftschild
      g += '<path d="M150 72H178" stroke="' + C.tinte + '" stroke-width="2.4" stroke-linecap="round"/><path d="M176 70q4 -4 6 0" fill="none" stroke="' + C.tinte + '" stroke-width="1.6"/>';
      g += '<path d="M166 72L164 80M176 72L178 80" stroke="' + C.tinte2 + '" stroke-width="1.2"/>';
      g += '<ellipse cx="171" cy="92" rx="16" ry="12" fill="#d9a94a" stroke="#9a6a3a" stroke-width="1.6"/>';
      g += '<path d="M162 97h18l-2 -3h-14Z" fill="#6e4a32"/><path d="M165 94q-3 -1 -4 -3h6" fill="#6e4a32"/>';
      g += '<path d="M176 84l-6 7" stroke="#6e4a32" stroke-width="2" stroke-linecap="round"/><rect x="173" y="82" width="7" height="4" rx="1" fill="#6e4a32" transform="rotate(40 176.5 84)"/>';
      // Holzstapel
      g += '<g fill="#c49a6c" stroke="#8a6440" stroke-width="1.4"><circle cx="16" cy="140" r="8"/><circle cx="32" cy="140" r="8"/><circle cx="24" cy="127" r="8"/></g>';
      g += '<g fill="none" stroke="#8a6440" stroke-opacity=".6" stroke-width="1"><circle cx="16" cy="140" r="4"/><circle cx="32" cy="140" r="4"/><circle cx="24" cy="127" r="4"/></g>';
      // Amboss auf Klotz
      g += '<path d="M176 128H200V146Q188 150 176 146Z" fill="#9b7350"/><ellipse cx="188" cy="128" rx="12" ry="3.4" fill="#c49a6c"/>';
      g += '<path d="M156 112C162 116 166 117 170 117L170 112H206C206 119 200 121 196 121L194 126H180L178 121C172 121 166 120 156 112Z" fill="#4f5568"/>';
      g += '<path d="M171 112H205" stroke="#7a8196" stroke-width="1.6" stroke-linecap="round"/>';
      g += '<path d="M204 150L226 136" stroke="#8a6440" stroke-width="3.6" stroke-linecap="round"/><rect x="219" y="128" width="16" height="9" rx="1.6" fill="#555b6e" transform="rotate(-33 227 132.5)"/>';
      g += '<path d="M206 104l5 -6M212 108l7 -3M200 102l1 -7" stroke="' + C.sonne + '" stroke-width="1.6" stroke-linecap="round"/>';
      g += grass(60, 150, 0.9) + grass(150, 150, 0.8);
      return g;
    },
    wald: function () {
      var g = '';
      g += fir(18, 108, 1.3, C.wieseD, 0.55) + fir(48, 104, 1.6, C.wieseD, 0.6) + fir(212, 106, 1.5, C.wieseD, 0.55) + fir(234, 110, 1.1, C.wieseD, 0.5);
      g += fir(84, 122, 1.8, '#557f43', 0.9) + fir(196, 124, 1.7, '#557f43', 0.85);
      // Laubbaum mit Specht
      g += '<path d="M135 128L137 66H147L149 128Z" fill="#8a6446"/>';
      g += '<path d="' + blob(142, 56, 32, 27, 41, 0.25, 9) + '" fill="#7da25f" opacity=".9"/>';
      g += '<path d="' + blob(124, 64, 19, 16, 42, 0.3, 8) + '" fill="#a2c482" opacity=".75"/>';
      g += '<path d="' + blob(162, 62, 20, 17, 43, 0.3, 8) + '" fill="#5d8945" opacity=".6"/>';
      g += '<ellipse cx="150.5" cy="98" rx="4.2" ry="7.5" fill="#3f4a3a"/><ellipse cx="152" cy="100" rx="2.2" ry="4.5" fill="#f1ebdc"/><circle cx="151" cy="89.5" r="3.2" fill="' + C.krapp + '"/><path d="M153.5 91l3 0.5" stroke="#3f4a3a" stroke-width="1.4" stroke-linecap="round"/><path d="M149 104l-2 6" stroke="#3f4a3a" stroke-width="2" stroke-linecap="round"/>';
      // Fliegenpilz
      g += '<path d="M58 146C58 138 60 134 62 132H70C72 134 74 138 74 146Z" fill="#f3ead8"/>';
      g += '<path d="M50 134C52 120 80 120 82 134Q66 138 50 134Z" fill="' + C.krapp + '"/>';
      g += '<circle cx="60" cy="127" r="2" fill="#fff"/><circle cx="68" cy="124" r="1.8" fill="#fff"/><circle cx="74" cy="129" r="1.8" fill="#fff"/><circle cx="56" cy="132" r="1.4" fill="#fff"/>';
      g += '<path d="M36 148c4 -8 10 -12 16 -12M40 148c2 -6 6 -9 10 -10" fill="none" stroke="#5f8a47" stroke-width="1.8" stroke-linecap="round"/>';
      g += flowers(120, 146, 7, 5, 0.8);
      g += frame(192, 148, 0.25, hedgehog('#8b6b4e', 'happy'));
      g += grass(108, 150, 0.9) + grass(228, 152, 0.9);
      return g;
    }
  };

  function place(pid) {
    if (!SCENES[pid]) return fallbackScene(pid);
    if (SCENES[pid].full) return SCENES[pid].full();
    var skyId = id('sky'), fid = id('wcp');
    return svg('0 0 240 160', '<defs>' + skyDef(skyId) + wcFilter(fid, 1.6, 0.05, hash(pid) % 50) + '</defs>' +
      '<g filter="url(#' + fid + ')">' + sceneBase(hash(pid) % 1000, skyId) + SCENES[pid]() + '</g>' + light(240, 160));
  }

  /* ---------- Karte (1000×1500) ---------- */
  var mapPoints = { hof: [500, 1330], garten: [300, 1080], muehle: [680, 820], werkstatt: [330, 560], wald: [620, 280] };
  var mapPathD = 'M500 1330C470 1220 330 1200 300 1080C270 960 600 960 680 820C760 680 380 700 330 560C280 420 560 400 620 280';

  function mapBackground() {
    var sky = id('msky'), sun = id('msun');
    var g = '<defs><linearGradient id="' + sky + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe2ee"/><stop offset=".18" stop-color="#e6eff0"/><stop offset=".3" stop-color="' + C.papier + '"/></linearGradient>' +
      '<radialGradient id="' + sun + '"><stop offset="0" stop-color="' + C.sonne + '" stop-opacity=".55"/><stop offset="1" stop-color="' + C.sonne + '" stop-opacity="0"/></radialGradient></defs>';
    g += '<rect width="1000" height="1500" fill="url(#' + sky + ')"/>';
    g += '<circle cx="860" cy="95" r="110" fill="url(#' + sun + ')"/><circle cx="860" cy="95" r="44" fill="' + C.sonne + '" opacity=".85"/>';
    g += '<path d="' + blob(200, 90, 80, 22, 11, 0.3, 9) + '" fill="#ffffff" opacity=".7"/><path d="' + blob(480, 58, 60, 16, 12, 0.3, 9) + '" fill="#ffffff" opacity=".6"/><path d="' + blob(660, 170, 70, 18, 13, 0.3, 9) + '" fill="#ffffff" opacity=".55"/>';
    g += '<path d="M280 150q10 -10 20 0q10 -10 20 0M330 120q8 -8 16 0q8 -8 16 0M590 115q8 -8 16 0q8 -8 16 0" fill="none" stroke="' + C.tinte2 + '" stroke-width="3" stroke-linecap="round" opacity=".5"/>';
    // ferne Hügel
    g += '<path d="' + hill(250, 30, 21, 1000, 1500, 6) + '" fill="#cadcb6"/>';
    g += '<path d="' + hill(250, 30, 21, 1000, 1500, 6) + '" fill="' + C.himmel + '" opacity=".12" transform="translate(0 -6)"/>';
    // Waldsaum hinten
    var trees = '';
    [[60, 300, 2.4], [130, 290, 2.8], [200, 310, 2.2], [380, 300, 2.6], [440, 286, 3], [790, 310, 2.2], [870, 316, 2], [940, 312, 2.2], [995, 300, 2]].forEach(function (t) {
      trees += fir(t[0], t[1], t[2], '#6d9058', 0.55);
    });
    g += trees;
    g += '<path d="' + hill(330, 26, 31, 1000, 1500, 7) + '" fill="#b4cf98"/>';
    var near = '';
    [[90, 400, 3.2], [180, 430, 2.6], [800, 390, 3.4], [880, 420, 3], [950, 380, 2.8], [520, 430, 2.4], [760, 450, 2.6]].forEach(function (t) {
      near += fir(t[0], t[1], t[2], C.wieseD, 0.85);
    });
    g += near;
    // Wiesen-Schichten (Nass-in-Nass)
    g += '<path d="' + hill(470, 30, 41, 1000, 1500, 6) + '" fill="#a9c98b"/>';
    g += '<path d="' + hill(480, 34, 42, 1000, 1500, 6) + '" fill="#c3d9a6" opacity=".5"/>';
    g += '<path d="' + hill(740, 36, 51, 1000, 1500, 6) + '" fill="#9dc080" opacity=".85"/>';
    g += '<path d="' + hill(1000, 34, 61, 1000, 1500, 7) + '" fill="#b3d096" opacity=".75"/>';
    g += '<path d="' + hill(1010, 30, 62, 1000, 1500, 7) + '" fill="' + C.sonne + '" opacity=".08"/>';
    g += '<path d="' + hill(1240, 30, 71, 1000, 1500, 6) + '" fill="#a2c486" opacity=".75"/>';
    // Bach
    var creek = 'M1010 470C900 520 860 600 850 700C840 800 880 900 880 1000C880 1100 780 1180 790 1300C800 1400 900 1450 940 1510';
    g += '<path d="' + creek + '" fill="none" stroke="' + C.himmel + '" stroke-width="38" stroke-linecap="round" opacity=".85"/>';
    g += '<path d="' + creek + '" fill="none" stroke="#c3dceb" stroke-width="14" stroke-linecap="round" opacity=".8"/>';
    g += '<path d="M858 650q12 -6 24 0M846 760q12 -6 24 0M872 920q12 -6 24 0M820 1160q12 -6 24 0M796 1330q12 -6 24 0" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".8"/>';
    // Bäume und Deko
    var deco = '';
    [[120, 1170, 1.6, 1], [70, 900, 1.8, 2], [170, 720, 1.5, 3], [560, 1120, 1.4, 4], [950, 1140, 1.5, 5], [620, 580, 1.4, 6], [730, 600, 1.2, 7], [90, 580, 1.7, 8], [960, 860, 1.4, 9], [40, 1300, 1.5, 11]].forEach(function (t) {
      deco += tree(t[0], t[1], t[2], t[3] * 17);
    });
    [[150, 450, 1.8], [870, 520, 2], [930, 560, 1.6], [230, 760, 1.4]].forEach(function (t) { deco += fir(t[0], t[1], t[2], C.wieseD, 0.9); });
    [[200, 1250, 1], [620, 1190, 2], [760, 990, 3], [150, 990, 4], [480, 790, 5], [700, 420, 6], [240, 840, 7], [700, 1225, 8], [880, 760, 9], [560, 1000, 10], [100, 640, 11]].forEach(function (f) {
      deco += flowers(f[0], f[1], f[2] * 13, 7, 2.2);
    });
    [[300, 1240], [600, 1050], [420, 760], [160, 1080], [780, 560], [420, 300], [260, 640], [940, 1000], [620, 1460]].forEach(function (p) { deco += grass(p[0], p[1], 2.4); });
    // Dorf unten
    deco += house(140, 1360, 2.2, '#a8553f') + house(230, 1440, 1.8, '#8d5a3d') + house(80, 1470, 1.6, '#b36a4c');
    // Zaun und Hühner beim Hof
    var fence = '';
    for (var fx = 650; fx <= 770; fx += 24) fence += '<rect x="' + fx + '" y="' + (1268 - (fx - 650) * 0.25) + '" width="8" height="40" rx="3"/>';
    deco += '<path d="M644 1282L780 1248M644 1300L780 1266" stroke="#c4a77f" stroke-width="4"/>';
    deco += '<g fill="#dcc6a2" stroke="#b08a60" stroke-opacity=".5" stroke-width="1.5">' + fence + '</g>';
    deco += frame(690, 1420, 0.42, hen('#cf8a4e', 'happy')) + frame(740, 1446, 0.36, hen('#f2e8d4', 'happy'));
    deco += '<ellipse cx="640" cy="1446" rx="9" ry="11" fill="#f6efe0" stroke="#d9c9a6" stroke-width="2"/>';
    g += deco;
    // Weg
    g += '<path d="' + mapPathD + '" fill="none" stroke="#d9c095" stroke-width="40" stroke-linecap="round" opacity=".55"/>';
    g += '<path d="' + mapPathD + '" fill="none" stroke="#ead8b4" stroke-width="22" stroke-linecap="round" opacity=".9"/>';
    g += '<path d="' + mapPathD + '" fill="none" stroke="' + C.erde + '" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 24" opacity=".45"/>';
    // Lichtungen
    var k = 0;
    Object.keys(mapPoints).forEach(function (pid) {
      var p = mapPoints[pid];
      k++;
      g += '<path d="' + blob(p[0], p[1], 138, 102, 100 + k, 0.12, 12) + '" fill="#e8efd6" opacity=".7"/>';
      g += '<path d="' + blob(p[0], p[1], 124, 92, 200 + k, 0.1, 12) + '" fill="#f6f3e6" opacity=".92"/>';
    });
    return svg('0 0 1000 1500', g);
  }

  /* ---------- Stempel (100×100, currentColor) ---------- */
  var STAMP = {
    hof: {
      motif: '<path d="M28 58C28 46 38 40 50 42C54 34 60 28 66 30L70 27L72 32L77 34L71 37C73 46 70 58 60 64C50 70 33 68 28 58Z"/><path d="M30 55C22 47 22 37 28 32C30 40 34 45 40 48Z"/><circle cx="62" cy="28" r="2.6"/><circle cx="66" cy="25.5" r="2.6"/><path d="M45 65v9M54 65v9M41 74h7M50 74h7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="71" cy="65" rx="7" ry="9"/>',
      cut: '<circle cx="64" cy="34" r="1.6"/><path d="M38 55C44 60 52 60 58 56" fill="none" stroke="#000" stroke-width="2.2" stroke-linecap="round"/>'
    },
    garten: {
      motif: '<path d="M44 80C40 66 36 52 36 44C40 40 54 40 58 44C58 52 52 66 44 80Z"/><path d="M47 42C42 32 38 24 40 16C48 22 50 30 47 42Z"/><path d="M47 42C50 30 56 22 64 20C62 30 56 38 47 42Z"/><path d="M47 42C44 34 36 30 28 30C32 38 40 42 47 42Z"/><path d="M64 70C64 58 72 50 82 48C82 60 74 68 64 70Z"/><path d="M64 70L78 54" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      cut: '<path d="M40 54h8M42 62h6M44 70h4" stroke="#000" stroke-width="2" stroke-linecap="round"/><path d="M66 66L78 54" stroke="#000" stroke-width="1.6" stroke-linecap="round"/>'
    },
    muehle: {
      motif: '<path d="M34 80L40 22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>' +
        '<ellipse cx="35" cy="32" rx="3.6" ry="6.5" transform="rotate(-30 35 32)"/><ellipse cx="45" cy="34" rx="3.6" ry="6.5" transform="rotate(30 45 34)"/>' +
        '<ellipse cx="34" cy="44" rx="3.6" ry="6.5" transform="rotate(-30 34 44)"/><ellipse cx="44" cy="46" rx="3.6" ry="6.5" transform="rotate(30 44 46)"/>' +
        '<ellipse cx="33" cy="56" rx="3.6" ry="6.5" transform="rotate(-30 33 56)"/><ellipse cx="43" cy="58" rx="3.6" ry="6.5" transform="rotate(30 43 58)"/>' +
        '<path d="M41 18l1 -7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>' +
        '<path d="M48 74C50 56 80 54 84 74Z"/>',
      cut: '<path d="M56 68l6 -8M64 70l6 -9M72 70l5 -7" stroke="#000" stroke-width="2.4" stroke-linecap="round"/>'
    },
    werkstatt: {
      motif: '<g transform="rotate(-38 50 52)"><rect x="46" y="40" width="8" height="42" rx="3"/><rect x="31" y="25" width="38" height="16" rx="3"/></g><path d="M70 30l6 -6M74 38l8 -2M66 24l2 -8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
      cut: '<path d="M32 74h36" stroke="#000" stroke-width="0"/>'
    },
    wald: {
      motif: '<path d="M38 18L54 42H47L59 58H50L62 74H14L26 58H17L29 42H22Z"/><rect x="35" y="73" width="6" height="9" rx="1.5"/><path d="M54 74C56 62 76 62 78 74Z"/><rect x="62" y="73" width="8" height="10" rx="2.5"/>',
      cut: '<circle cx="62" cy="69" r="1.8"/><circle cx="70" cy="66" r="1.6"/><circle cx="73" cy="71" r="1.4"/>'
    }
  };
  function stamp(pid) {
    if (!STAMP[pid]) return fallbackStamp(pid);
    if (STAMP[pid].full) return STAMP[pid].full();
    var r = rng(hash('stempel-' + pid)), mid = id('sm'), spots = '';
    for (var i = 0; i < 16; i++) {
      var a = r() * Math.PI * 2, d = 10 + r() * 36;
      spots += '<circle cx="' + n1(50 + Math.cos(a) * d) + '" cy="' + n1(50 + Math.sin(a) * d) + '" r="' + n1(0.8 + r() * 1.8) + '"/>';
    }
    var mask = '<mask id="' + mid + '" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/><g fill="#000">' + spots + STAMP[pid].cut + '</g></mask>';
    var ring = '<path d="' + blob(50, 50, 44, 44, hash(pid), 0.035, 18) + '" fill="none" stroke="currentColor" stroke-width="5"/>';
    ring += '<circle cx="50" cy="50" r="37.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="3 3.2"/>';
    return svg('0 0 100 100', '<defs>' + mask + '</defs><g mask="url(#' + mid + ')" fill="currentColor" opacity=".92">' + ring + STAMP[pid].motif + '</g>');
  }

  /* ---------- Icons (24×24) ---------- */
  var STAR = 'M12 3.4l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.3-4.1 5.9-.8z';
  var ICONS = {
    ohr: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    lupe: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
    silben: '<path d="M3.5 8.5h7M13.5 8.5h7"/><path d="M3.5 13.5q3.5 5 7 0M13.5 13.5q3.5 5 7 0"/>',
    buch: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5c-3.5-.5-6.5 0-8.5 1.5z"/><path d="M12 6.5v13"/>',
    karte: '<path d="M3.5 6.5l5-2 7 2 5-2v13l-5 2-7-2-5 2z"/><path d="M8.5 4.5v13M15.5 6.5v13"/>',
    schloss: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
    zurueck: '<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>',
    schliessen: '<path d="M6 6l12 12M18 6L6 18"/>',
    stern: '<path d="' + STAR + '" fill="currentColor"/>',
    'stern-leer': '<path d="' + STAR + '"/>',
    haken: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    blatt: '<path d="M5 19c0-9 6-14 14-14 0 8-5 14-14 14z"/><path d="M5 19c4-4 7-7 10-10"/>',
    sonne: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
    zahnrad: '<circle cx="12" cy="12" r="2.6"/><path d="M10.3 3.5h3.4l.5 2.4 1.7.9 2.2-1.1 2.4 2.4-1.1 2.2.9 1.7 2.4.5v3.4l-2.4.5-.9 1.7 1.1 2.2-2.4 2.4-2.2-1.1-1.7.9-.5 2.4h-3.4l-.5-2.4-1.7-.9-2.2 1.1-2.4-2.4 1.1-2.2-.9-1.7-2.4-.5v-3.4l2.4-.5.9-1.7-1.1-2.2 2.4-2.4 2.2 1.1 1.7-.9z"/>',
    stempel: '<circle cx="12" cy="5.5" r="2.5"/><path d="M10.5 8l-.6 5h4.2l-.6-5"/><rect x="4.5" y="13" width="15" height="4" rx="1"/><path d="M5 20.5h14"/>',
    play: '<path d="M8 5.5v13l10-6.5z"/>',
    hand: '<path d="M8 12.5V6.5a1.5 1.5 0 0 1 3 0V11"/><path d="M11 10.5V5a1.5 1.5 0 0 1 3 0v5.5"/><path d="M14 10.5V6.5a1.5 1.5 0 0 1 3 0v7"/><path d="M8 12a1.5 1.5 0 0 0-3 0v2c0 4 2.6 7 6.5 7h.6c3 0 4.9-2.4 4.9-6v-1.5"/>',
    baum: '<path d="M12 21v-6"/><path d="M12 3c-3.5 0-6 2.6-6 5.6 0 1 .3 1.8.8 2.6A3.6 3.6 0 0 0 9 15h6a3.6 3.6 0 0 0 2.2-3.8c.5-.8.8-1.6.8-2.6C18 5.6 15.5 3 12 3z"/>'
  };
  function icon(name) {
    if (!ICONS[name]) return '';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + ICONS[name] + '</svg>';
  }

  /* ---------- Korb (160×120) ---------- */
  function basket() {
    var cid = id('korb');
    var g = '<defs><clipPath id="' + cid + '"><path d="M14 40C18 80 30 108 52 112L108 112C130 108 142 80 146 40C120 54 40 54 14 40Z"/></clipPath></defs>';
    g += '<ellipse cx="80" cy="114" rx="62" ry="5" fill="' + C.tinte + '" opacity=".1"/>';
    g += '<ellipse cx="80" cy="40" rx="66" ry="13" fill="#6e4d33"/>';
    g += '<ellipse cx="80" cy="44" rx="58" ry="8" fill="#5a3e29" opacity=".6"/>';
    g += '<path d="M14 40C18 80 30 108 52 112L108 112C130 108 142 80 146 40C120 54 40 54 14 40Z" fill="#b98c5e"/>';
    var weave = '';
    for (var row = 0; row < 5; row++) {
      var y = 60 + row * 12, d = '';
      for (var x = 0; x <= 160; x += 16) d += (x === 0 ? 'M' : 'Q') + (x === 0 ? '0 ' + (y + (row % 2 ? 3 : -3)) : (x - 8) + ' ' + (y + ((x / 16 + row) % 2 ? 5 : -5)) + ' ' + x + ' ' + y);
      weave += '<path d="' + d + '" fill="none" stroke="' + (row % 2 ? '#8a6440' : '#d1a878') + '" stroke-width="5" opacity=".75"/>';
    }
    var stakes = '';
    for (var sx = 22; sx <= 140; sx += 15) stakes += 'M' + sx + ' 46L' + n1(80 + (sx - 80) * 0.78) + ' 112';
    g += '<g clip-path="url(#' + cid + ')">' + weave + '<path d="' + stakes + '" stroke="#8a6440" stroke-opacity=".35" stroke-width="2"/></g>';
    g += '<path d="M14 40C18 80 30 108 52 112L108 112C130 108 142 80 146 40" fill="none" stroke="#7a5238" stroke-opacity=".5" stroke-width="2"/>';
    g += '<path d="M14 40C40 26 120 26 146 40" fill="none" stroke="#9a7048" stroke-width="7" stroke-linecap="round"/>';
    g += '<path d="M14 40C40 56 120 56 146 40" fill="none" stroke="#8a6440" stroke-width="10" stroke-linecap="round"/>';
    var tw = '';
    for (var t = 0; t <= 1.0001; t += 0.07) {
      var bx = Math.pow(1 - t, 3) * 14 + 3 * Math.pow(1 - t, 2) * t * 40 + 3 * (1 - t) * t * t * 120 + t * t * t * 146;
      var by = Math.pow(1 - t, 3) * 40 + 3 * Math.pow(1 - t, 2) * t * 56 + 3 * (1 - t) * t * t * 56 + t * t * t * 40;
      tw += 'M' + n1(bx - 3) + ' ' + n1(by + 4) + 'l6 -8';
    }
    g += '<path d="' + tw + '" stroke="#c49a6c" stroke-width="2" stroke-linecap="round"/>';
    return svg('0 0 160 120', g);
  }

  /* ---------- App-Icon (512×512) ---------- */
  function appIcon() {
    var sky = id('isky'), fid = id('iwc');
    var g = '<defs><linearGradient id="' + sky + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d4e6ef"/><stop offset=".62" stop-color="' + C.papier + '"/></linearGradient>' + wcFilter(fid, 3, 0.03, 9) + '</defs>';
    g += '<rect width="512" height="512" fill="url(#' + sky + ')"/>';
    g += '<circle cx="408" cy="104" r="70" fill="' + C.sonne + '" opacity=".25"/><circle cx="408" cy="104" r="40" fill="' + C.sonne + '" opacity=".9"/>';
    g += '<path d="' + hill(350, 22, 5, 512, 512, 4) + '" fill="#b9d39c"/>';
    g += '<path d="' + hill(400, 16, 8, 512, 512, 4) + '" fill="#9fc080" opacity=".8"/>';
    // Buch
    g += '<path d="M66 410C150 378 220 384 256 410C292 384 362 378 446 410L446 486C362 458 292 460 256 486C220 460 150 458 66 486Z" fill="' + C.indigo + '"/>';
    g += '<path d="M80 400C150 372 220 376 256 400L256 470C220 446 150 442 80 470Z" fill="#fffaf0" stroke="' + C.tinte2 + '" stroke-opacity=".3" stroke-width="2"/>';
    g += '<path d="M432 400C362 372 292 376 256 400L256 470C292 446 362 442 432 470Z" fill="#fbf4e6" stroke="' + C.tinte2 + '" stroke-opacity=".3" stroke-width="2"/>';
    g += '<path d="M104 410C150 394 200 394 236 410M104 428C150 412 200 412 236 428M104 446C150 430 200 430 236 446M276 410C312 394 362 394 408 410M276 428C312 412 362 412 408 428" fill="none" stroke="' + C.tinte2 + '" stroke-opacity=".35" stroke-width="4" stroke-linecap="round"/>';
    g += '<ellipse cx="262" cy="406" rx="86" ry="10" fill="' + C.tinte + '" opacity=".12"/>';
    // Huhn
    g += '<g filter="url(#' + fid + ')">' + frame(262, 404, 1.55, hen('#cf8a4e', 'happy')) + '</g>';
    return svg('0 0 512 512', g);
  }


  /* ======================================================================
     Neuer Stil „Jahreskreis“: Lasuren, feine Tuschlinien, Jahreszeiten.
     Grundsätze (auch für js/art_jahr.js):
     - Farben einfach hell und klar wählen: svg() dämpft sie zu Pflanzenfarben.
     - Flächen als Lasur: wash() legt Fleck, dunklere Pigmentkante und helles Inneres übereinander.
     - Konturen nur fein und halb durchsichtig: ink(); keine dicken, dunklen Umrisse.
     - Weiche Ränder: wcFilter() höchstens einmal pro Bild auf eine Gruppe legen, nie auf viele Elemente.
     - Licht kommt von oben (light()), Ränder werden zart dunkler (vignette()).
     ====================================================================== */
  var SEASON = {
    fruehling: { id: 'fruehling', label: 'Frühling', color: '#9aab6a', sky: ['#dce6e6', '#f6f0e0'], far: '#cbd6b2',
      hills: ['#bccb98', '#a9bc86', '#cad3a2'], flower: ['#e6b3b0', '#f6efe2', '#c4b4da', '#e8d27c'], sun: '#efd58c', tree: 'bluete' },
    sommer: { id: 'sommer', label: 'Sommer', color: '#d2a94e', sky: ['#cde0ea', '#f7efdc'], far: '#c4d0a6',
      hills: ['#b9c47e', '#a8b56c', '#d9cc8c'], flower: ['#c4553c', '#e8c55a', '#f6efe2', '#8f80b4'], sun: '#f0c35a', tree: 'laub' },
    herbst: { id: 'herbst', label: 'Herbst', color: '#b0603d', sky: ['#e2dccf', '#f5ecd9'], far: '#d6c69e',
      hills: ['#c4c088', '#c9ab72', '#d8c28c'], flower: ['#b8623e', '#d89c4a', '#8a5a3a', '#e2c270'], sun: '#e8b867', tree: 'herbst' },
    winter: { id: 'winter', label: 'Winter', color: '#6f819c', sky: ['#d6dde6', '#f3f1ea'], far: '#dfe4e8',
      hills: ['#eaedee', '#dde4e7', '#f4f4ef'], flower: ['#ffffff', '#e8eef3'], sun: '#f3e2b0', tree: 'schnee' }
  };
  var SEASON_ORDER = ['fruehling', 'sommer', 'herbst', 'winter'];

  /* Lasur: Fleck + dunklere Pigmentkante + helleres Inneres (ohne Filter, billig) */
  function wash(x, y, rx, ry, col, seed, op, sw) {
    op = op === undefined ? 0.8 : op; sw = sw || Math.max(1, Math.min(rx, ry) * 0.04);
    var d = blob(x, y, rx, ry, seed, 0.22, 11);
    return '<path d="' + d + '" fill="' + col + '" opacity="' + n1(op * 0.7) + '"/>' +
      '<path d="' + d + '" fill="none" stroke="' + mix(col, C.tinte, 0.25) + '" stroke-width="' + n1(sw) + '" opacity="' + n1(op * 0.3) + '"/>' +
      '<path d="' + blob(x - rx * 0.12, y - ry * 0.16, rx * 0.62, ry * 0.55, seed + 3, 0.3, 9) + '" fill="' + mix(col, '#ffffff', 0.35) + '" opacity="' + n1(op * 0.4) + '"/>';
  }
  /* feine Tuschlinie */
  function ink(d, w, op, col) {
    return '<path d="' + d + '" fill="none" stroke="' + (col || C.tinte) + '" stroke-width="' + (w || 1.2) + '" stroke-linecap="round" stroke-linejoin="round" opacity="' + (op || 0.45) + '"/>';
  }
  /* Oberkante eines Hügels (gleiche Zufallsfolge wie hill()), für feine Linien */
  function hillLine(y, amp, seed, w, n) {
    var r = rng(seed), pts = [];
    n = n || 7;
    for (var i = 0; i <= n; i++) pts.push([i / n * w, y + (r() - 0.5) * 2 * amp]);
    pts[0][0] = -10; pts[n][0] = w + 10;
    return smoothOpen(pts);
  }
  /* Licht von oben und zarte Vignette (je ein Verlauf, kein Filter) */
  function light(w, h, col) {
    var gid = id('licht');
    return '<defs><linearGradient id="' + gid + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + (col || '#fff6dc') + '" stop-opacity=".45"/>' +
      '<stop offset=".45" stop-color="' + (col || '#fff6dc') + '" stop-opacity="0"/></linearGradient></defs><rect width="' + w + '" height="' + h + '" fill="url(#' + gid + ')"/>';
  }
  function vignette(w, h, strength) {
    var gid = id('vig');
    return '<defs><radialGradient id="' + gid + '" cx=".5" cy=".48" r=".75"><stop offset=".6" stop-color="#5a4a30" stop-opacity="0"/>' +
      '<stop offset="1" stop-color="#5a4a30" stop-opacity="' + (strength || 0.22) + '"/></radialGradient></defs><rect width="' + w + '" height="' + h + '" fill="url(#' + gid + ')"/>';
  }
  /* Bäume der Jahreszeiten */
  function blossomTree(x, y, s, seed) {
    var g = '<path d="M' + n1(x - 3 * s) + ' ' + n1(y) + 'C' + n1(x - 2 * s) + ' ' + n1(y - 16 * s) + ' ' + n1(x - 5 * s) + ' ' + n1(y - 24 * s) + ' ' + n1(x - 1 * s) + ' ' + n1(y - 34 * s) + 'L' + n1(x + 2 * s) + ' ' + n1(y - 34 * s) + 'C' + n1(x + 1 * s) + ' ' + n1(y - 20 * s) + ' ' + n1(x + 4 * s) + ' ' + n1(y - 12 * s) + ' ' + n1(x + 3 * s) + ' ' + n1(y) + 'Z" fill="#7d6450"/>';
    g += wash(x, y - 50 * s, 30 * s, 24 * s, '#ecd2cf', seed, 0.95);
    g += '<path d="' + blob(x + 8 * s, y - 56 * s, 16 * s, 12 * s, seed + 5, 0.3, 8) + '" fill="#f7ece6" opacity=".8"/>';
    var r = rng(seed + 9), dots = '';
    for (var i = 0; i < 14; i++) dots += '<circle cx="' + n1(x + (r() - 0.5) * 52 * s) + '" cy="' + n1(y - 50 * s + (r() - 0.5) * 38 * s) + '" r="' + n1((1 + r() * 1.4) * s) + '"/>';
    return g + '<g fill="#d48f94" opacity=".7">' + dots + '</g>';
  }
  function autumnTree(x, y, s, seed) {
    var g = '<path d="M' + n1(x - 3.5 * s) + ' ' + n1(y) + 'L' + n1(x - 2 * s) + ' ' + n1(y - 32 * s) + 'L' + n1(x + 2 * s) + ' ' + n1(y - 32 * s) + 'L' + n1(x + 3.5 * s) + ' ' + n1(y) + 'Z" fill="#7a5a42"/>';
    g += wash(x, y - 50 * s, 30 * s, 26 * s, '#d89a4a', seed, 0.95);
    g += '<path d="' + blob(x - 10 * s, y - 44 * s, 17 * s, 14 * s, seed + 1, 0.3, 8) + '" fill="#c2643c" opacity=".6"/>';
    g += '<path d="' + blob(x + 11 * s, y - 58 * s, 14 * s, 11 * s, seed + 2, 0.3, 8) + '" fill="#e8c06a" opacity=".6"/>';
    return g;
  }
  function snowFir(x, y, s) {
    var g = fir(x, y, s, '#5f7a62', 0.9);
    [[0, 26, 30], [-18, 21, 26], [-34, 15, 22]].forEach(function (t) {
      var by = y - 8 * s + t[0] * s, hw = t[1] * s, h = t[2] * s;
      g += '<path d="M' + n1(x - hw * 0.8) + ' ' + n1(by - 2 * s) + 'Q' + n1(x - hw * 0.3) + ' ' + n1(by - h * 0.5) + ' ' + n1(x) + ' ' + n1(by - h) + 'Q' + n1(x + hw * 0.3) + ' ' + n1(by - h * 0.5) + ' ' + n1(x + hw * 0.8) + ' ' + n1(by - 2 * s) + 'Q' + n1(x) + ' ' + n1(by - h * 0.3) + ' ' + n1(x - hw * 0.8) + ' ' + n1(by - 2 * s) + 'Z" fill="#ffffff" opacity=".85"/>';
    });
    return g;
  }
  function wheat(x, y, s, seed) {
    var r = rng(seed), g = '';
    for (var i = 0; i < 7; i++) {
      var wx = x + (r() - 0.5) * 30 * s, hgt = (22 + r() * 10) * s, lean = (r() - 0.5) * 6 * s;
      g += '<path d="M' + n1(wx) + ' ' + n1(y) + 'q' + n1(lean * 0.5) + ' ' + n1(-hgt * 0.5) + ' ' + n1(lean) + ' ' + n1(-hgt) + '" stroke="#b89a52" stroke-width="' + n1(1.1 * s) + '" fill="none"/>';
      g += '<ellipse cx="' + n1(wx + lean) + '" cy="' + n1(y - hgt - 4 * s) + '" rx="' + n1(2 * s) + '" ry="' + n1(5.5 * s) + '" fill="#d9b860" transform="rotate(' + n1(lean * 3) + ' ' + n1(wx + lean) + ' ' + n1(y - hgt - 4 * s) + ')"/>';
    }
    return g;
  }
  function seasonTree(season, x, y, s, seed) {
    if (season === 'fruehling') return blossomTree(x, y, s, seed);
    if (season === 'herbst') return autumnTree(x, y, s, seed);
    if (season === 'winter') return snowFir(x, y, s * 0.9);
    return tree(x, y, s, seed);
  }
  function seasonOf(sheetId) {
    var list = (L.content && L.content.sheets) || [], r = null;
    list.forEach(function (x) { if (x.id === sheetId) r = x; });
    return r;
  }
  function placeInfo(pid) {
    var p = null;
    try { p = L.content && L.content.place ? L.content.place(pid) : null; } catch (e) { p = null; }
    var sh = p ? seasonOf(p.sheet || 'dorf') : null;
    return { p: p, sheet: sh, season: sh && sh.season, color: (p && /^#[0-9a-fA-F]{6}$/.test(p.color || '') && p.color) || (sh && sh.color) || C.krapp };
  }

  /* kleine Motive für Ersatz-Szenen (Boden auf y, Breite etwa 70) */
  var MOTIFS = [
    function (x, y, col) { return house(x, y, 1.25, col); },
    function (x, y, col) {   // Kapelle mit Türmchen
      var g = '<path d="M' + (x - 22) + ' ' + y + 'V' + (y - 34) + 'H' + (x + 22) + 'V' + y + 'Z" fill="#efe5cf"/>';
      g += '<path d="M' + (x - 27) + ' ' + (y - 32) + 'L' + x + ' ' + (y - 56) + 'L' + (x + 27) + ' ' + (y - 32) + 'Z" fill="' + col + '"/>';
      g += '<path d="M' + (x - 6) + ' ' + (y - 52) + 'V' + (y - 70) + 'H' + (x + 6) + 'V' + (y - 52) + 'Z" fill="#efe5cf"/><path d="M' + (x - 9) + ' ' + (y - 68) + 'L' + x + ' ' + (y - 84) + 'L' + (x + 9) + ' ' + (y - 68) + 'Z" fill="' + col + '"/>';
      g += '<path d="M' + (x - 6) + ' ' + y + 'V' + (y - 14) + 'Q' + x + ' ' + (y - 22) + ' ' + (x + 6) + ' ' + (y - 14) + 'V' + y + 'Z" fill="#6e4a32"/><circle cx="' + x + '" cy="' + (y - 40) + '" r="4" fill="#e9d9a8"/>';
      return g + ink('M' + x + ' ' + (y - 84) + 'v-6M' + (x - 3) + ' ' + (y - 88) + 'h6', 1.2, 0.6);
    },
    function (x, y, col) {   // Scheune mit Tor
      var g = '<path d="M' + (x - 30) + ' ' + y + 'V' + (y - 28) + 'L' + x + ' ' + (y - 50) + 'L' + (x + 30) + ' ' + (y - 28) + 'V' + y + 'Z" fill="' + mix(col, '#efe5cf', 0.45) + '"/>';
      g += '<path d="M' + (x - 34) + ' ' + (y - 26) + 'L' + x + ' ' + (y - 52) + 'L' + (x + 34) + ' ' + (y - 26) + '" fill="none" stroke="' + mix(col, C.tinte, 0.3) + '" stroke-width="5" stroke-linejoin="round"/>';
      g += '<path d="M' + (x - 12) + ' ' + y + 'V' + (y - 22) + 'H' + (x + 12) + 'V' + y + 'Z" fill="#7a5238"/>' + ink('M' + (x - 12) + ' ' + (y - 22) + 'L' + (x + 12) + ' ' + y + 'M' + (x + 12) + ' ' + (y - 22) + 'L' + (x - 12) + ' ' + y, 1, 0.5, '#efe5cf');
      return g + '<path d="M' + (x + 40) + ' ' + y + 'c0 -10 4 -16 12 -16s12 6 12 16Z" fill="#d9b860"/>';
    },
    function (x, y, col) {   // Brunnen mit Dach
      var g = '<path d="M' + (x - 16) + ' ' + y + 'V' + (y - 14) + 'H' + (x + 16) + 'V' + y + 'Z" fill="#cbbfa8"/>' + ink('M' + (x - 16) + ' ' + (y - 7) + 'H' + (x + 16) + 'M' + (x - 6) + ' ' + (y - 14) + 'V' + (y - 7) + 'M' + (x + 6) + ' ' + (y - 7) + 'V' + y, 1, 0.4);
      g += '<path d="M' + (x - 13) + ' ' + (y - 14) + 'V' + (y - 40) + 'M' + (x + 13) + ' ' + (y - 14) + 'V' + (y - 40) + '" stroke="#7a5238" stroke-width="3"/>';
      g += '<path d="M' + (x - 22) + ' ' + (y - 38) + 'L' + x + ' ' + (y - 54) + 'L' + (x + 22) + ' ' + (y - 38) + 'Z" fill="' + col + '"/>';
      return g + ink('M' + x + ' ' + (y - 38) + 'V' + (y - 24), 1, 0.6) + '<rect x="' + (x - 4) + '" y="' + (y - 26) + '" width="8" height="7" rx="1.5" fill="#9a7048"/>';
    },
    function (x, y, col, season) {   // Bach mit Steinbrücke
      var g = '<path d="M' + (x - 70) + ' ' + (y + 30) + 'C' + (x - 30) + ' ' + (y + 6) + ' ' + (x + 20) + ' ' + (y + 16) + ' ' + (x + 90) + ' ' + (y - 2) + 'L' + (x + 90) + ' ' + (y + 12) + 'C' + (x + 20) + ' ' + (y + 30) + ' ' + (x - 30) + ' ' + (y + 22) + ' ' + (x - 70) + ' ' + (y + 40) + 'Z" fill="' + (season === 'winter' ? '#d3dee6' : C.himmel) + '" opacity=".85"/>';
      g += '<path d="M' + (x - 30) + ' ' + (y + 14) + 'Q' + x + ' ' + (y - 14) + ' ' + (x + 30) + ' ' + (y + 12) + 'L' + (x + 24) + ' ' + (y + 14) + 'Q' + x + ' ' + (y - 2) + ' ' + (x - 24) + ' ' + (y + 16) + 'Z" fill="#c9bca2"/>';
      g += ink('M' + (x - 30) + ' ' + (y + 14) + 'Q' + x + ' ' + (y - 14) + ' ' + (x + 30) + ' ' + (y + 12), 1.2, 0.45);
      return g + '<path d="M' + (x - 30) + ' ' + (y + 6) + 'q30 -22 60 -2" fill="none" stroke="' + col + '" stroke-width="2.4" stroke-linecap="round"/>';
    },
    function (x, y, col, season) {   // Bank unter einem Baum
      var g = seasonTree(season || 'sommer', x - 8, y, 1.3, 77);
      g += '<path d="M' + (x + 8) + ' ' + (y - 10) + 'H' + (x + 44) + '" stroke="' + col + '" stroke-width="4" stroke-linecap="round"/>';
      g += '<path d="M' + (x + 8) + ' ' + (y - 18) + 'H' + (x + 44) + '" stroke="' + col + '" stroke-width="3" stroke-linecap="round"/>';
      return g + ink('M' + (x + 12) + ' ' + (y - 10) + 'V' + y + 'M' + (x + 40) + ' ' + (y - 10) + 'V' + y + 'M' + (x + 12) + ' ' + (y - 18) + 'V' + (y - 10) + 'M' + (x + 40) + ' ' + (y - 18) + 'V' + (y - 10), 1.6, 0.6);
    }
  ];

  /* ---------- Ersatz-Szene für Orte ohne eigenes Bild (240×160) ---------- */
  function fallbackScene(pid) {
    var info = placeInfo(pid), P = SEASON[info.season] || null, seed = hash(pid), col = info.color;
    var skyId = id('sky'), fid = id('wcp'), g = '';
    var sky = P ? P.sky : ['#d6e6ef', C.papier], hills = P ? P.hills : ['#c3d8ab', '#a9c98b', '#93b878'];
    g += '<linearGradient id="' + skyId + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sky[0] + '"/><stop offset=".7" stop-color="' + sky[1] + '"/></linearGradient>';
    var body = '<rect width="240" height="160" fill="url(#' + skyId + ')"/>';
    body += '<circle cx="200" cy="28" r="22" fill="' + (P ? P.sun : C.sonne) + '" opacity=".3"/><circle cx="200" cy="28" r="11" fill="' + (P ? P.sun : C.sonne) + '" opacity=".8"/>';
    body += '<path d="' + hill(92, 9, seed, 240, 160, 5) + '" fill="' + (P ? P.far : '#c3d8ab') + '" opacity=".9"/>';
    body += '<path d="' + hill(108, 6, seed + 7, 240, 160, 6) + '" fill="' + hills[0] + '"/>';
    body += '<path d="' + hill(126, 5, seed + 3, 240, 160, 6) + '" fill="' + hills[1] + '" opacity=".85"/>';
    var season = info.season || 'sommer', r = rng(seed + 11);
    // Ort: ein Motiv (Haus, Kapelle, Scheune, Brunnen, Brücke, Bank unterm Baum) mit Ortsfarbe, Bäume der Jahreszeit
    var hx = 120 + (r() - 0.5) * 40;
    body += seasonTree(season, hx - 70, 128, 1.1, seed + 1) + seasonTree(season, hx + 78, 124, 0.9, seed + 2);
    body += MOTIFS[seed % MOTIFS.length](hx, 124, col, season);
    if (season === 'winter') {
      body += '<path d="' + hill(130, 4, seed + 5, 240, 160, 6) + '" fill="#f6f6f2"/>';
      body += '<rect x="' + n1(hx + 12.5) + '" y="' + n1(124 - 32.5) + '" width="10" height="10" fill="#f3cf7a" opacity=".9"/>';
      body += snowFir(26, 150, 0.8) + snowFir(214, 152, 0.75);
    } else if (season === 'herbst') {
      body += '<path d="' + hill(134, 4, seed + 5, 240, 160, 6) + '" fill="' + hills[2] + '"/>';
      var lv = '';
      for (var i = 0; i < 9; i++) lv += '<ellipse cx="' + n1(20 + r() * 200) + '" cy="' + n1(60 + r() * 90) + '" rx="3" ry="1.6" transform="rotate(' + Math.round(r() * 180) + ' 0 0)"/>';
      body += '<g fill="#c2643c" opacity=".55">' + lv + '</g>';
      body += smallBasket(196, 150, false);
    } else if (season === 'sommer') {
      body += '<path d="' + hill(134, 4, seed + 5, 240, 160, 6) + '" fill="' + hills[2] + '"/>';
      body += wheat(30, 156, 1, seed + 3) + wheat(70, 158, 0.9, seed + 4) + flowers(190, 146, seed + 6, 6, 1);
    } else {
      body += '<path d="' + hill(134, 4, seed + 5, 240, 160, 6) + '" fill="' + hills[2] + '"/>';
      body += flowers(40, 146, seed + 6, 7, 1) + flowers(196, 148, seed + 7, 6, 1);
    }
    body += grass(14, 152, 1) + grass(150, 154, 0.9);
    return svg('0 0 240 160', '<defs>' + g + wcFilter(fid, 1.6, 0.05, seed % 50) + '</defs><g filter="url(#' + fid + ')">' + body + '</g>' + light(240, 160));
  }

  /* ---------- Ersatz-Stempel: Siegel mit Anfangsbuchstabe und Zweigen ---------- */
  function fallbackStamp(pid) {
    var info = placeInfo(pid), name = info.p ? String(info.p.name || '') : String(pid);
    var word = name.split(/\s+/).filter(function (x) { return x && !/^(der|die|das|am|im|auf|zum|zur|beim|an|in|bei|und|vom|von)$/i.test(x); })[0] || name;
    var letter = (word.charAt(0) || '').toUpperCase();
    if (!/^[A-ZÄÖÜ]$/.test(letter)) letter = '';
    var r = rng(hash('stempel-' + pid)), mid = id('sm'), spots = '';
    for (var i = 0; i < 16; i++) {
      var a = r() * Math.PI * 2, d = 10 + r() * 36;
      spots += '<circle cx="' + n1(50 + Math.cos(a) * d) + '" cy="' + n1(50 + Math.sin(a) * d) + '" r="' + n1(0.8 + r() * 1.6) + '"/>';
    }
    var mask = '<mask id="' + mid + '" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/><g fill="#000">' + spots + '</g></mask>';
    var ring = '<path d="' + blob(50, 50, 44, 44, hash(pid), 0.035, 18) + '" fill="none" stroke="currentColor" stroke-width="4"/>';
    ring += '<circle cx="50" cy="50" r="37.5" fill="none" stroke="currentColor" stroke-width="1.2"/>';
    var sprig = function (sx, dir) {
      var g2 = '<path d="M' + sx + ' 78Q' + (sx + dir * 8) + ' 64 ' + (sx + dir * 6) + ' 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>';
      [[78, 70], [72, 62], [66, 55], [60, 50]].forEach(function (lf, k) {
        var ly = lf[0] - 8 - k * 2, lx = sx + dir * (3 + k * 1.6);
        g2 += '<ellipse cx="' + n1(lx + dir * 4) + '" cy="' + ly + '" rx="4.6" ry="2" transform="rotate(' + (dir * -40) + ' ' + n1(lx + dir * 4) + ' ' + ly + ')"/>';
        g2 += '<ellipse cx="' + n1(lx - dir * 1) + '" cy="' + (ly - 3) + '" rx="4.2" ry="1.8" transform="rotate(' + (dir * -100) + ' ' + n1(lx - dir * 1) + ' ' + (ly - 3) + ')"/>';
      });
      return g2;
    };
    var mono = letter ? '<text x="50" y="61" text-anchor="middle" font-family="EB Garamond, Garamond, Georgia, serif" font-weight="600" font-size="38">' + letter + '</text>'
      : '<circle cx="50" cy="48" r="7"/>';
    return svg('0 0 100 100', '<defs>' + mask + '</defs><g mask="url(#' + mid + ')" fill="currentColor" opacity=".92">' + ring + sprig(24, 1) + sprig(76, -1) + mono + '</g>');
  }

  /* ---------- Ersatz-Kartenblatt für Jahreszeiten-Blätter ohne eigene Kunst (1000×1500) ---------- */
  var fbCache = {};
  function autoPoints(ids, seed) {
    var r = rng(seed), n = ids.length, pts = {};
    ids.forEach(function (pid, i) {
      var t = n > 1 ? i / (n - 1) : 0;
      // oben rechts endet der Weg (oben links liegt oft ein Knopf, z. B. der Jahreszeitentisch)
      pts[pid] = [n === 1 ? 500 : Math.round(((n - 1 - i) % 2 ? 320 : 660) + (r() - 0.5) * 70), Math.round(1330 - t * 1010)];
    });
    return pts;
  }
  function sheetFallback(sheet, ids) {
    sheet = sheet || { id: 'x' };
    ids = ids || [];
    var key = sheet.id + '|' + ids.join(',');
    if (fbCache[key]) return fbCache[key];
    var seed = hash(sheet.id), pts = autoPoints(ids, seed);
    var line = ids.map(function (pid) { return pts[pid]; });
    var pathD = line.length > 1 ? smoothOpen(line) : '';
    var cached = null;
    var res = {
      points: pts, pathD: pathD, auto: true,
      background: function () { if (!cached) cached = seasonBackground(sheet, line, pathD); return cached; }
    };
    fbCache[key] = res;
    return res;
  }
  function nearAny(x, y, line, dmin) {
    for (var i = 0; i < line.length; i++) { var dx = line[i][0] - x, dy = line[i][1] - y; if (dx * dx + dy * dy < dmin * dmin) return true; }
    return false;
  }
  function seasonBackground(sheet, line, pathD) {
    var P = SEASON[sheet.season] || SEASON.sommer, seed = hash(sheet.id), r = rng(seed + 1);
    var col = /^#[0-9a-fA-F]{6}$/.test(sheet.color || '') ? sheet.color : P.color;
    var sky = id('fsky'), sun = id('fsun');
    var g = '<defs><linearGradient id="' + sky + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + P.sky[0] + '"/><stop offset=".26" stop-color="' + P.sky[1] + '"/></linearGradient>' +
      '<radialGradient id="' + sun + '"><stop offset="0" stop-color="' + P.sun + '" stop-opacity=".6"/><stop offset="1" stop-color="' + P.sun + '" stop-opacity="0"/></radialGradient></defs>';
    g += '<rect width="1000" height="1500" fill="url(#' + sky + ')"/>';
    var sx = 160 + r() * 680;
    g += '<circle cx="' + n1(sx) + '" cy="110" r="120" fill="url(#' + sun + ')"/><circle cx="' + n1(sx) + '" cy="110" r="40" fill="' + P.sun + '" opacity=".8"/>';
    for (var c = 0; c < 3; c++) g += '<path d="' + blob(120 + c * 330 + r() * 80, 70 + r() * 120, 70 + r() * 30, 16 + r() * 6, seed + c, 0.3, 9) + '" fill="#ffffff" opacity=".55"/>';
    g += ink('M' + n1(sx - 300) + ' 170q10 -10 20 0q10 -10 20 0M' + n1(sx - 250) + ' 140q8 -8 16 0q8 -8 16 0', 2.4, 0.35);
    // Hügel in Schichten, dazwischen Baumreihen
    g += '<path d="' + hill(250, 32, seed + 2, 1000, 1500, 6) + '" fill="' + P.far + '"/>';
    for (var t = 0; t < 9; t++) g += seasonTree(P.id, 40 + t * 120 + r() * 40, 300 + r() * 20, 1.8 + r() * 0.8, seed + 20 + t);
    g += '<path d="' + hill(340, 26, seed + 3, 1000, 1500, 7) + '" fill="' + P.hills[0] + '"/>';
    g += ink(hillLine(340, 26, seed + 3, 1000, 7), 2, 0.18);
    g += '<path d="' + hill(480, 32, seed + 4, 1000, 1500, 6) + '" fill="' + P.hills[1] + '"/>';
    g += '<path d="' + hill(760, 36, seed + 5, 1000, 1500, 6) + '" fill="' + P.hills[2] + '" opacity=".85"/>';
    g += ink(hillLine(760, 36, seed + 5, 1000, 6), 2, 0.14);
    g += '<path d="' + hill(1010, 34, seed + 6, 1000, 1500, 7) + '" fill="' + P.hills[0] + '" opacity=".8"/>';
    g += '<path d="' + hill(1250, 30, seed + 7, 1000, 1500, 6) + '" fill="' + P.hills[1] + '" opacity=".75"/>';
    // Lasur in der Blattfarbe
    g += '<path d="' + hill(900, 60, seed + 8, 1000, 1500, 5) + '" fill="' + col + '" opacity=".12"/>';
    // Wasser
    var creek = 'M1010 520C880 600 870 700 880 820C890 940 820 1040 840 1160C860 1280 920 1400 960 1510';
    g += '<path d="' + creek + '" fill="none" stroke="' + (P.id === 'winter' ? '#c9d6e0' : C.himmel) + '" stroke-width="36" stroke-linecap="round" opacity=".8"/>';
    g += '<path d="' + creek + '" fill="none" stroke="#e2ecf0" stroke-width="12" stroke-linecap="round" opacity=".8"/>';
    // Bäume, Blumen, Blätter, Schnee – nicht auf den Orten
    var deco = '';
    for (var k = 0; k < 16; k++) {
      var x = 40 + r() * 920, y = 440 + r() * 1020;
      if (nearAny(x, y, line, 210) || (x > 780 && x < 960 && y > 560)) continue;
      deco += seasonTree(P.id, x, y, 1.3 + r() * 0.6, seed + 40 + k);
    }
    for (var f = 0; f < 22; f++) {
      var fx = 40 + r() * 920, fy = 480 + r() * 1000;
      if (nearAny(fx, fy, line, 170)) continue;
      if (P.id === 'winter') deco += '<path d="' + blob(fx, fy, 40, 9, seed + 90 + f, 0.3, 8) + '" fill="#ffffff" opacity=".7"/>';
      else if (P.id === 'herbst') deco += '<ellipse cx="' + n1(fx) + '" cy="' + n1(fy) + '" rx="9" ry="4.5" fill="' + P.flower[f % 4] + '" opacity=".6" transform="rotate(' + Math.round(r() * 180) + ' ' + n1(fx) + ' ' + n1(fy) + ')"/>';
      else if (P.id === 'sommer' && f % 3 === 0) deco += wheat(fx, fy, 2.2, seed + f);
      else deco += flowers(fx, fy, seed + 100 + f, 7, 2.2);
      if (P.id !== 'winter' && f % 2) deco += grass(fx + 40, fy + 20, 2.2);
    }
    g += deco;
    // Weg
    if (pathD) {
      g += '<path d="' + pathD + '" fill="none" stroke="#d6c39c" stroke-width="40" stroke-linecap="round" opacity=".55"/>';
      g += '<path d="' + pathD + '" fill="none" stroke="#efe3c6" stroke-width="22" stroke-linecap="round" opacity=".9"/>';
      g += '<path d="' + pathD + '" fill="none" stroke="' + C.erde + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 22" opacity=".4"/>';
    }
    // Lichtungen
    line.forEach(function (p, i) {
      g += '<path d="' + blob(p[0], p[1], 138, 102, 300 + i, 0.12, 12) + '" fill="' + mix(P.hills[2], '#ffffff', 0.4) + '" opacity=".7"/>';
      g += '<path d="' + blob(p[0], p[1], 124, 92, 400 + i, 0.1, 12) + '" fill="#f6f2e6" opacity=".9"/>';
    });
    return svg('0 0 1000 1500', g + light(1000, 1500) + vignette(1000, 1500, 0.18));
  }

  /* ---------- Jahresrad (400×400) ----------
     Viertel: Frühling oben links, Sommer oben rechts, Herbst unten rechts, Winter unten links.
     current = aktuelle Jahreszeit (leuchtet). Knöpfe legt js/ui.js darüber. */
  var WHEEL = { r0: 98, r1: 174, r2: 198, quarters: { fruehling: [180, 270], sommer: [270, 360], herbst: [0, 90], winter: [90, 180] } };
  function polar(cx, cy, r, deg) { var a = deg * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }
  function sector(r0, r1, a0, a1) {
    var p0 = polar(200, 200, r1, a0), p1 = polar(200, 200, r1, a1), p2 = polar(200, 200, r0, a1), p3 = polar(200, 200, r0, a0);
    return 'M' + n1(p0[0]) + ' ' + n1(p0[1]) + 'A' + r1 + ' ' + r1 + ' 0 0 1 ' + n1(p1[0]) + ' ' + n1(p1[1]) +
      'L' + n1(p2[0]) + ' ' + n1(p2[1]) + 'A' + r0 + ' ' + r0 + ' 0 0 0 ' + n1(p3[0]) + ' ' + n1(p3[1]) + 'Z';
  }
  function emblem(season, x, y) {
    if (season === 'fruehling') {
      var g = '';
      for (var i = 0; i < 5; i++) { var a = i * 72 - 90, p = polar(x, y, 8, a); g += '<ellipse cx="' + n1(p[0]) + '" cy="' + n1(p[1]) + '" rx="5.5" ry="7.5" transform="rotate(' + (a + 90) + ' ' + n1(p[0]) + ' ' + n1(p[1]) + ')"/>'; }
      return '<g fill="#e6b9b4">' + g + '</g><circle cx="' + x + '" cy="' + y + '" r="4" fill="#e3c46a"/>';
    }
    if (season === 'sommer') {
      var rays = '';
      for (var j = 0; j < 12; j++) { var q0 = polar(x, y, 13, j * 30), q1 = polar(x, y, 19, j * 30); rays += 'M' + n1(q0[0]) + ' ' + n1(q0[1]) + 'L' + n1(q1[0]) + ' ' + n1(q1[1]); }
      return ink(rays, 1.6, 0.6, '#c79a3a') + '<circle cx="' + x + '" cy="' + y + '" r="10" fill="#e8c260"/>';
    }
    if (season === 'herbst') {
      return '<path d="M' + x + ' ' + (y + 16) + 'C' + (x - 16) + ' ' + (y + 6) + ' ' + (x - 14) + ' ' + (y - 12) + ' ' + x + ' ' + (y - 18) + 'C' + (x + 14) + ' ' + (y - 12) + ' ' + (x + 16) + ' ' + (y + 6) + ' ' + x + ' ' + (y + 16) + 'Z" fill="#c8743f"/>' +
        ink('M' + x + ' ' + (y + 20) + 'L' + x + ' ' + (y - 12) + 'M' + x + ' ' + (y + 2) + 'l-7 -6M' + x + ' ' + (y + 8) + 'l7 -6', 1.2, 0.5, '#7a4026');
    }
    var fl = '';
    for (var k = 0; k < 6; k++) {
      var e = polar(x, y, 16, k * 60), m = polar(x, y, 10, k * 60);
      fl += 'M' + x + ' ' + y + 'L' + n1(e[0]) + ' ' + n1(e[1]);
      var b1 = polar(m[0], m[1], 5, k * 60 + 135), b2 = polar(m[0], m[1], 5, k * 60 - 135);
      fl += 'M' + n1(m[0]) + ' ' + n1(m[1]) + 'L' + n1(b1[0]) + ' ' + n1(b1[1]) + 'M' + n1(m[0]) + ' ' + n1(m[1]) + 'L' + n1(b2[0]) + ' ' + n1(b2[1]);
    }
    return ink(fl, 1.8, 0.75, '#5d7090');
  }
  function wheel(current) {
    var W = WHEEL, g = '';
    g += '<defs>';
    SEASON_ORDER.forEach(function (sn) {
      var q = W.quarters[sn], top = sn === 'fruehling' || sn === 'sommer';
      var a0 = top ? q[0] + 8 : q[1] - 8, a1 = top ? q[1] - 8 : q[0] + 8, rr = top ? 181 : 193;
      var p0 = polar(200, 200, rr, a0), p1 = polar(200, 200, rr, a1);
      g += '<path id="rad-arc-' + sn + '" d="M' + n1(p0[0]) + ' ' + n1(p0[1]) + 'A' + rr + ' ' + rr + ' 0 0 ' + (top ? 1 : 0) + ' ' + n1(p1[0]) + ' ' + n1(p1[1]) + '"/>';
    });
    g += '</defs>';
    // Leuchten der aktuellen Jahreszeit (ruhig, ohne Blinken)
    if (W.quarters[current]) {
      var qa0 = polar(200, 200, W.r2 - 2, W.quarters[current][0] + 2), qa1 = polar(200, 200, W.r2 - 2, W.quarters[current][1] - 2);
      var arc = 'M' + n1(qa0[0]) + ' ' + n1(qa0[1]) + 'A' + (W.r2 - 2) + ' ' + (W.r2 - 2) + ' 0 0 1 ' + n1(qa1[0]) + ' ' + n1(qa1[1]);
      g += '<path d="' + arc + '" fill="none" stroke="#f0d68a" stroke-width="18" stroke-linecap="round" opacity=".55"/>';
      g += '<path d="' + arc + '" fill="none" stroke="#f0d68a" stroke-width="9" stroke-linecap="round" opacity=".4"/>';
    }
    g += '<circle cx="200" cy="200" r="' + W.r2 + '" fill="#f7f1e2"/>';
    SEASON_ORDER.forEach(function (sn, i) {
      var q = W.quarters[sn], on = sn === current, P = SEASON[sn];
      g += '<path d="' + sector(W.r0, W.r2, q[0], q[1]) + '" fill="' + P.color + '" opacity="' + (on ? 0.5 : 0.2) + '"/>';
      g += '<path d="' + sector(W.r1, W.r2, q[0], q[1]) + '" fill="' + P.color + '" opacity="' + (on ? 0.38 : 0.16) + '"/>';
      // zarte Lasurflecken im Viertel
      var m2 = polar(200, 200, 140, (q[0] + q[1]) / 2);
      g += '<path d="' + blob(m2[0], m2[1], 46, 30, 70 + i, 0.4, 9) + '" fill="' + mix(P.color, '#ffffff', 0.3) + '" opacity=".35"/>';
      g += '<text font-family="EB Garamond, Garamond, Georgia, serif" font-style="italic" font-size="19" letter-spacing="1.5" fill="' + mix(P.color, C.tinte, 0.55) + '"><textPath href="#rad-arc-' + sn + '" xlink:href="#rad-arc-' + sn + '" startOffset="50%" text-anchor="middle">' + P.label + (on ? ' · jetzt' : '') + '</textPath></text>';
      var ce = [[34, 34], [366, 34], [366, 366], [34, 366]][i];
      g += emblem(sn, ce[0], ce[1]);
    });
    // feine Ringe und Speichen
    var sp = '';
    [0, 90, 180, 270].forEach(function (a) { var p0 = polar(200, 200, W.r0, a), p1 = polar(200, 200, W.r2, a); sp += 'M' + n1(p0[0]) + ' ' + n1(p0[1]) + 'L' + n1(p1[0]) + ' ' + n1(p1[1]); });
    g += ink(sp, 1.2, 0.45);
    g += '<circle cx="200" cy="200" r="' + W.r2 + '" fill="none" stroke="' + C.tinte + '" stroke-width="1.6" opacity=".55"/>';
    g += '<circle cx="200" cy="200" r="' + (W.r2 - 4) + '" fill="none" stroke="' + C.tinte + '" stroke-width=".8" opacity=".35"/>';
    g += '<circle cx="200" cy="200" r="' + W.r1 + '" fill="none" stroke="' + C.tinte + '" stroke-width=".8" opacity=".3" stroke-dasharray="2 4"/>';
    if (W.quarters[current]) {
      var q2 = W.quarters[current], e0 = polar(200, 200, W.r2 + 1, q2[0] + 1), e1 = polar(200, 200, W.r2 + 1, q2[1] - 1);
      g += '<path d="M' + n1(e0[0]) + ' ' + n1(e0[1]) + 'A' + (W.r2 + 1) + ' ' + (W.r2 + 1) + ' 0 0 1 ' + n1(e1[0]) + ' ' + n1(e1[1]) + '" fill="none" stroke="#c9a24a" stroke-width="4" stroke-linecap="round" opacity=".8"/>';
    }
    // Mitte: Dorf und Tal
    g += '<circle cx="200" cy="200" r="' + W.r0 + '" fill="#fbf7ec"/>';
    g += '<circle cx="200" cy="200" r="' + W.r0 + '" fill="none" stroke="' + C.tinte + '" stroke-width="1.4" opacity=".5"/>';
    g += '<circle cx="200" cy="200" r="' + (W.r0 - 5) + '" fill="none" stroke="' + C.tinte + '" stroke-width=".7" opacity=".3"/>';
    return svg('0 0 400 400', g);
  }
  // kleines Rad für den Knopf auf der Karte (24×24, currentColor + Jahreszeitenfarben)
  function wheelMini(current) {
    var g = '';
    SEASON_ORDER.forEach(function (sn) {
      var q = WHEEL.quarters[sn], a0 = q[0] * Math.PI / 180, a1 = q[1] * Math.PI / 180;
      g += '<path d="M12 12L' + n1(12 + 10 * Math.cos(a0)) + ' ' + n1(12 + 10 * Math.sin(a0)) + 'A10 10 0 0 1 ' + n1(12 + 10 * Math.cos(a1)) + ' ' + n1(12 + 10 * Math.sin(a1)) + 'Z" fill="' + SEASON[sn].color + '" opacity="' + (sn === current ? 0.95 : 0.4) + '"/>';
    });
    g += '<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".7"/><circle cx="12" cy="12" r="4.2" fill="#fbf7ec" stroke="currentColor" stroke-width="1"/>';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + muteAll(g) + '</svg>';
  }

  L.art = {
    companionKinds: [{ id: 'huhn', label: 'Huhn' }, { id: 'igel', label: 'Igel' }, { id: 'eule', label: 'Eule' }, { id: 'schaf', label: 'Schaf' }],
    companionColors: companionColors,
    companion: companion,
    place: place,
    mapPoints: mapPoints,
    mapPathD: mapPathD,
    mapBackground: mapBackground,
    // Kartenblätter: weitere Blätter (z. B. das Handwerkertal) trägt js/art_tal.js ein
    sheets: { dorf: { points: mapPoints, pathD: mapPathD, background: mapBackground } },
    // Erweiterung: neue Orte und Stempel eintragen (scene: function () -> SVG-Inhalt für 240×160)
    addScene: function (pid, fn) { SCENES[pid] = fn; },
    addStamp: function (pid, def) { STAMP[pid] = def; },
    // Bausteine für Erweiterungen
    kit: { C: C, id: id, svg: svg, mix: mix, rng: rng, hash: hash, n1: n1, blob: blob, hill: hill, wcFilter: wcFilter,
      frame: frame, tree: tree, fir: fir, flowers: flowers, grass: grass, house: house, hen: hen, hedgehog: hedgehog,
      owl: owl, sheep: sheep, smallBasket: smallBasket, lanternAt: lanternAt, sceneBase: sceneBase, skyDef: skyDef,
      smoothClosed: smoothClosed, smoothOpen: smoothOpen, eyeOpen: eyeOpen, eyeShut: eyeShut,
      // neuer Stil (Jahreskreis)
      mute: mute, muteAll: muteAll, wash: wash, ink: ink, hillLine: hillLine, light: light, vignette: vignette,
      blossomTree: blossomTree, autumnTree: autumnTree, snowFir: snowFir, wheat: wheat, seasonTree: seasonTree,
      seasons: SEASON, autoPoints: autoPoints, placeInfo: placeInfo },
    // Jahreszeiten: Farben, Himmel, Hügel (für Ersatzbilder und eigene Blätter)
    seasons: SEASON,
    mute: mute,
    muteAll: muteAll,
    // Ersatz für Blätter/Orte ohne eigene Kunst (js/ui.js benutzt das automatisch)
    sheetFallback: sheetFallback,
    fallbackScene: fallbackScene,
    fallbackStamp: fallbackStamp,
    hasScene: function (pid) { return !!SCENES[pid]; },
    hasStamp: function (pid) { return !!STAMP[pid]; },
    // Jahresrad
    wheel: wheel, wheelMini: wheelMini, wheelGeo: WHEEL,
    stamp: stamp,
    icon: icon,
    basket: basket,
    appIcon: appIcon
  };
})(window.L = window.L || {});
