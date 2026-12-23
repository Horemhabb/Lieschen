/* Lieschen – Das Tagesgeheimnis.
   Jeden Tag liegt auf dem Dorf- oder Talblatt etwas Kleines versteckt (ein Fundstück der Jahreszeit),
   jeden Tag an einer anderen Stelle. Wer es findet, liest das Rätsel des Tages; die Lösung bringt das
   Fundstück auf den Jahreszeitentisch. Dazu der Wochentag im Waldorf-Rhythmus (Farbe und Korn des Tages).
   Wer es nicht findet, verpasst nichts: Am nächsten Tag liegt ein neues da. Keine Zähler, keine Serien.

   Rätsel: L.content.tagesfund[jahreszeit] (js/heimat_*.js), Format wie die Übungsform raetsel.
   Speicher: L.store.get().ext.tagesfund = { d: 'YYYY-MM-DD' (zuletzt gefunden), tage: ['YYYY-MM-DD', …] (höchstens 60) }
   Elternschalter: settings.tagesfund === false blendet das Geheimnis aus.
   Testdatum: ?datum=2026-12-16 (über L.store.now()). */
(function (L) {
  'use strict';

  var S = function () { return L.store.get(); };
  var esc = function (s) { return L.syl.esc(s); };
  function icon(n) { return L.ui && L.ui.icon ? L.ui.icon(n) : ''; }
  function say(t) { try { L.speech.say(t); } catch (e) {} }
  function sound(n) { try { L.speech.sound[n](); } catch (e) {} }
  function fill(t) { return L.ui && L.ui.fill ? L.ui.fill(t) : String(t); }

  function dkey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function today() { return dkey(L.store.now()); }
  // kleine feste Zufallszahl aus dem Datum: derselbe Tag ergibt immer dasselbe Versteck
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function seeded(seed) { var x = seed || 1; return function () { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }

  /* ---------- Wochentage im Waldorf-Rhythmus ---------- */
  var TAGE = [
    { n: 'Sonntag', farbe: 'Weiß und Gold', korn: 'der Weizen', c: '#d8b75a' },
    { n: 'Montag', farbe: 'Violett', korn: 'der Reis', c: '#8a7cb0' },
    { n: 'Dienstag', farbe: 'Rot', korn: 'die Gerste', c: '#b5523b' },
    { n: 'Mittwoch', farbe: 'Gelb', korn: 'die Hirse', c: '#cdb75a' },
    { n: 'Donnerstag', farbe: 'Orange', korn: 'der Roggen', c: '#d4813f' },
    { n: 'Freitag', farbe: 'Grün', korn: 'der Hafer', c: '#62804a' },
    { n: 'Samstag', farbe: 'Blau', korn: 'der Mais', c: '#4f6d8f' }
  ];
  function tagSatz(d) {
    var t = TAGE[d.getDay()];
    return 'Heute ist ' + t.n + '. Seine Farbe ist ' + t.farbe + ', sein Korn ist ' + t.korn + '.';
  }

  /* ---------- Speicher ---------- */
  function isObj(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }
  function D() {
    var s = S();
    if (!isObj(s.ext)) s.ext = {};
    var t = s.ext.tagesfund;
    if (!isObj(t)) t = s.ext.tagesfund = {};
    if (typeof t.d !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(t.d)) t.d = '';
    t.tage = (Array.isArray(t.tage) ? t.tage : []).filter(function (x) { return typeof x === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(x); }).slice(-60);
    return t;
  }
  function on() { var st = S().settings || {}; return st.tagesfund !== false && !!S().companion; }
  function foundToday() { return D().d === today(); }

  /* ---------- Das Geheimnis des Tages ---------- */
  // Auf welchem Blatt? Dorf immer; das Tal nur, wenn es schon offen ist.
  function sheetsWith() {
    var list = ['dorf'];
    try { if (L.store.sheetOpen('tal')) list.push('tal'); } catch (e) {}
    return list;
  }
  function secret() {
    var d = L.store.now(), key = dkey(d), rnd = seeded(hash('lieschen-' + key));
    var sheets = sheetsWith(), sheet = sheets[Math.floor(rnd() * sheets.length)];
    var se = L.store.season(d);
    var finds = L.jahr && L.jahr.itemsOf ? L.jahr.itemsOf(se) : [];
    var find = finds.length ? finds[Math.floor(rnd() * finds.length)] : null;
    return { key: key, sheet: sheet, season: se, find: find, spot: spotFor(sheet, rnd) };
  }
  // Versteck: eine Stelle mit Abstand zu allen Orten, zum Tisch-Knopf und zum Rand (Prozent der Karte)
  function pinPoints(sheet) {
    var pts = (L.art && L.art.sheets && L.art.sheets[sheet] && L.art.sheets[sheet].points) || {};
    return Object.keys(pts).map(function (k) { return [pts[k][0] / 10, pts[k][1] / 15]; });
  }
  function spotFor(sheet, rnd) {
    var pins = pinPoints(sheet), cands = [];
    for (var y = 12; y <= 92; y += 4) {
      for (var x = 8; x <= 92; x += 4) {
        if (x < 26 && y < 22) continue;                  // Jahreszeitentisch oben links
        var ok = pins.every(function (p) {
          var dx = (p[0] - x), dy = (p[1] - y) * 1.5;  // Karte ist 2:3, Pins sind breiter als hoch
          return Math.abs(dx) > 17 || Math.abs(dy) > 19;
        });
        if (ok) cands.push([x, y]);
      }
    }
    if (!cands.length) cands = [[88, 50], [12, 60]];
    var c = cands[Math.floor(rnd() * cands.length)];
    return [c[0] + (rnd() * 2 - 1), c[1] + (rnd() * 2 - 1)];
  }

  // Rätsel passend zur Stufe, die das Kind zuletzt meist gewählt hat
  function level() {
    var ll = S().lastLvl || {}, ks = Object.keys(ll);
    if (!ks.length) return 1;
    var sum = 0; ks.forEach(function (k) { sum += ll[k] || 1; });
    return Math.max(1, Math.min(3, Math.round(sum / ks.length)));
  }
  function riddleFor(sec) {
    var all = (L.content.tagesfund && L.content.tagesfund[sec.season]) || [];
    if (!all.length) return null;
    var lv = level(), list = all.filter(function (r) { return r.lvl === lv; });
    if (!list.length) list = all;
    return list[hash(sec.key + '-r') % list.length];
  }

  /* ---------- Fundstück auf den Tisch ---------- */
  function toTable(id) {
    if (!L.jahr || !L.jahr.data || !id) return false;
    var j = L.jahr.data(), it = L.jahr.byId[id];
    if (!it) return false;
    var onT = j.tisch.some(function (e) { return e.k === id; });
    var cur = L.store.season();
    if (it.s === cur && !onT && j.tisch.length < 20) {
      j.tisch.push({ k: id, x: Math.round((12 + Math.random() * 76) * 10) / 10, y: Math.round((18 + Math.random() * 66) * 10) / 10, r: Math.round(Math.random() * 30 - 15), t: Date.now() });
      return true;
    }
    if (j.kiste[it.s] && j.kiste[it.s].indexOf(id) < 0) j.kiste[it.s].push(id);
    return onT;
  }

  /* ---------- Fenster mit dem Rätsel ---------- */
  function open(sec) {
    var r = riddleFor(sec), find = sec.find;
    var findName = find ? find.a : 'etwas Schönes';
    var tag = tagSatz(L.store.now()), tc = TAGE[L.store.now().getDay()].c;
    var lines = r ? r.lines : [];
    var m = L.ui.modal(
      '<div class="tf-modal">' +
        '<div class="tf-head"><span class="tf-art" aria-hidden="true">' + (find && L.jahr ? L.jahr.itemSvg(find.id) : '') + '</span>' +
        '<div><h2>Das Tagesgeheimnis</h2><p class="tf-tag"><span class="tf-dot" style="background:' + tc + '"></span>' + L.syl.textHtml(tag) + '</p></div></div>' +
        (r ? '<p class="tf-lead">' + L.syl.textHtml('Hier hat sich etwas versteckt. Lies das Rätsel, dann darfst du es mitnehmen.') + '</p>' +
          '<div class="tf-raetsel"><div class="tf-lines">' + lines.map(function (l) { return '<p>' + L.syl.textHtml(fill(l)) + '</p>'; }).join('') + '</div>' +
          '<button type="button" class="ear-mini tf-ear" aria-label="Vorlesen">' + icon('ohr') + '</button></div>' +
          '<div class="tf-opts">' + r.opts.map(function (o, i) {
            return '<button type="button" class="btn soft tf-opt" data-i="' + i + '"><span class="tf-e" aria-hidden="true">' + esc(o.e || '') + '</span><span>' + esc(o.t) + '</span></button>';
          }).join('') + '</div>' : '') +
        '<p class="tf-msg" aria-live="polite"></p>' +
        '<div class="row"><button type="button" class="btn soft close-m">' + (r ? 'Später' : 'Schön') + '</button></div>' +
      '</div>', 'tf-dialog');
    if (L.ui.bindWords) qa(m, '.tf-lines, .tf-lead, .tf-tag').forEach(function (el) { try { L.ui.bindWords(el); } catch (e) {} });
    var msg = m.querySelector('.tf-msg');
    function done() {
      var t = D();
      t.d = sec.key;
      if (t.tage.indexOf(sec.key) < 0) t.tage.push(sec.key);
      t.tage = t.tage.slice(-60);
      var onTable = find ? toTable(find.id) : false;
      L.store.save();
      var line = 'Richtig! Du hast ' + findName + ' gefunden.' + (find ? (onTable ? ' Es liegt jetzt auf deinem Jahreszeitentisch.' : ' Es liegt jetzt in deiner Jahreskiste.') : '');
      msg.innerHTML = L.syl.textHtml(line);
      say(line);
      sound('good');
      qa(m, '.tf-opt').forEach(function (b) { b.disabled = true; });
      var c = m.querySelector('.close-m'); if (c) c.textContent = 'Schön';
      var hid = document.querySelector('.tf-spot'); if (hid) hid.parentNode.removeChild(hid);
    }
    qa(m, '.tf-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.disabled) return;
        if (+b.dataset.i === r.ok) { b.classList.add('ok'); done(); }
        else {
          b.classList.add('nope'); b.disabled = true;
          msg.innerHTML = L.syl.textHtml('Hm, lies das Rätsel noch einmal.');
          say('Hm, lies das Rätsel noch einmal.');
        }
      });
    });
    var ear = m.querySelector('.tf-ear');
    if (ear) ear.addEventListener('click', function () { say(lines.map(fill).join(' ')); });
    m.querySelector('.close-m').addEventListener('click', function () { L.ui.closeModal(); });
    say(tag);
  }
  function qa(el, sel) { return [].slice.call(el.querySelectorAll(sel)); }

  /* ---------- Erweiterung ---------- */
  L.ext = L.ext || [];
  L.ext.push({
    id: 'tagesfund',
    mapExtras: function (sheetId) {
      if (!on() || foundToday()) return '';
      var sec;
      try { sec = secret(); } catch (e) { return ''; }
      if (sec.sheet !== (sheetId || 'dorf') || !sec.find) return '';
      return '<button type="button" class="tf-spot" style="left:' + sec.spot[0].toFixed(1) + '%;top:' + sec.spot[1].toFixed(1) + '%" aria-label="Da liegt etwas versteckt">' +
        '<span class="tf-spot-art" aria-hidden="true">' + L.jahr.itemSvg(sec.find.id) + '</span></button>';
    },
    afterMap: function (screenEl) {
      var b = screenEl && screenEl.querySelector('.tf-spot');
      if (b) b.addEventListener('click', function () { sound('tap'); open(secret()); });
    }
  });

  // für Tests und den Elternbereich
  L.tagesfund = { secret: secret, open: function () { open(secret()); }, foundToday: foundToday, data: D, tagSatz: tagSatz, level: level };
})(window.L = window.L || {});
