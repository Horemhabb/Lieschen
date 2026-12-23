/* Lieschen – Der Wochenkreis (docs/WOCHENKREIS.md).
   Sichtbar ist immer nur die aktuelle Jahreszeit. Sie hat 13 Wochen, jede mit eigenem Kartenblatt
   (Inhalte: js/wochen_<jahreszeit>.js, L.content.wochen[blattid] = { thema, gruss, vorschau, spruch, fund, szene }).

   Diese Datei zeichnet:
   - den Wochenkreis (Dialog): eine Kette aus 13 Holzperlen, eine je Woche. Die laufende Woche leuchtet,
     vergangene Wochen bleiben zum Nachspielen offen, künftige liegen unter einem Schleier („in 3 Tagen“).
     Darunter Dorf, Tal und die alten Blätter der Jahreszeit sowie die Vorschau auf die nächste Jahreszeit.
   - die Vorschau (Dialog): „Der Frühling kommt“ mit ruhigem Countdown (Wochen und Tage) und einer Kette
     aus Samenkörnern, von denen jeden Tag eines mehr leuchtet.
   - auf der Karte: den Knopf „Wochenspruch“ und die kleine Vorschau-Karte (L.wochen.homeExtras, von js/ui.js gerufen).

   Welche Blätter offen sind, entscheidet allein js/store.js (sheetOpen, sheetPreview, week, nextSeason).
   Läuft auch ohne Wochen-Inhalte und ohne Bilder (js/art_wochen.js): dann zeigt der Kreis schlichte Perlen.
   Eigener Speicher: L.store.get().ext.wochen = { v: 1, seen: 'wk_wi03' }  (zuletzt von selbst gezeigtes Wochenblatt)
   Testdatum: ?datum=2026-12-24 (über L.store.now()). */
(function (L) {
  'use strict';

  var S = function () { return L.store.get(); };
  var esc = function (s) { return L.syl.esc(s); };
  function icon(n) { return L.ui && L.ui.icon ? L.ui.icon(n) : ''; }
  function say(t) { try { return L.speech.say(t); } catch (e) { return null; } }
  function sound(n) { try { L.speech.sound[n](); } catch (e) {} }
  function fill(t) { return L.ui && L.ui.fill ? L.ui.fill(t) : String(t); }
  function qa(el, sel) { return [].slice.call(el.querySelectorAll(sel)); }
  function safe(fn, dflt) { try { var r = fn(); return r === undefined || r === null ? (dflt || '') : r; } catch (e) { try { if (window.console) console.warn(e); } catch (x) {} return dflt || ''; } }
  function str(v) { return typeof v === 'string' ? v : ''; }

  var ZEIT = {
    fruehling: { name: 'Frühling', der: 'Der Frühling', e: '🌱', korn: 'ein Samenkorn', dann: 'Dann blühen die Krokusse, und die Vögel kommen zurück.' },
    sommer: { name: 'Sommer', der: 'Der Sommer', e: '🌼', korn: 'eine Knospe', dann: 'Dann sind die Tage lang und warm, und die Erdbeeren werden rot.' },
    herbst: { name: 'Herbst', der: 'Der Herbst', e: '🍂', korn: 'eine Beere', dann: 'Dann werden die Äpfel reif, und die Blätter färben sich bunt.' },
    winter: { name: 'Winter', der: 'Der Winter', e: '⭐', korn: 'ein Stern', dann: 'Dann wird es still und kalt, und im Advent leuchten die Lichter.' }
  };
  var WEEKS = 13;

  /* ---------- Speicher ---------- */
  function isObj(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }
  function W() {
    var s = S();
    if (!isObj(s.ext)) s.ext = {};
    var w = s.ext.wochen;
    if (!isObj(w)) w = s.ext.wochen = {};
    w.v = 1;
    if (typeof w.seen !== 'string' || !/^[A-Za-z0-9_-]{1,40}$/.test(w.seen)) w.seen = '';
    return w;
  }
  // ohne Wert: liefert das zuletzt von selbst gezeigte Wochenblatt; mit Wert: merkt es sich
  function seen(id) {
    var w = W();
    if (id === undefined) return w.seen;
    if (w.seen !== id) { w.seen = String(id); L.store.save(); }
    return w.seen;
  }

  /* ---------- Inhalte ---------- */
  function info(sheetId) { var w = L.content.wochen && L.content.wochen[sheetId]; return isObj(w) ? w : null; }
  function sheetOfWeek(n, season) {
    var id = L.store.weekSheetId(season || L.store.season(), n), sh = L.store.sheetDef(id);
    return sh && L.store.isWeekSheet(sh) && L.store.placesOn(id).length ? sh : null;
  }
  function found(sheetId) { return safe(function () { return !!(L.jahr && L.jahr.weekFound && L.jahr.weekFound(sheetId)); }, false) === true; }
  // alle Orte des Blatts haben schon einen Stempel: die Perle bekommt einen goldenen Rand
  function ganz(sheetId) {
    var pl = L.store.placesOn(sheetId);
    return pl.length > 0 && pl.every(function (p) { return L.store.stampsAt(p.id) > 0; });
  }

  /* ---------- Zeit in Worten (ruhig, ohne Druck) ---------- */
  function inTagen(n) { return n <= 1 ? 'morgen' : (n === 2 ? 'übermorgen' : 'in ' + n + ' Tagen'); }
  // dativ = true: „in 10 Wochen und einem Tag“, sonst „10 Wochen und ein Tag“
  function dauer(weeks, days, dativ) {
    var parts = [];
    if (weeks) parts.push(weeks === 1 ? (dativ ? 'einer Woche' : 'eine Woche') : weeks + ' Wochen');
    if (days) parts.push(days === 1 ? (dativ ? 'einem Tag' : 'ein Tag') : days + (dativ ? ' Tagen' : ' Tage'));
    return parts.join(' und ');
  }
  function countdown() {
    var ns = L.store.nextSeason(), z = ZEIT[ns.season] || ZEIT.fruehling, morgen = ns.daysUntil <= 1;
    return {
      ns: ns, z: z,
      kurz: morgen ? 'morgen' : 'in ' + dauer(ns.weeks, ns.days, true),          // „in 10 Wochen und einem Tag“
      knapp: ns.weeks >= 2 ? 'in ' + (ns.days ? 'gut ' : '') + ns.weeks + ' Wochen' : (morgen ? 'morgen' : 'in ' + ns.daysUntil + ' Tagen'),   // für die kleine Karte
      noch: morgen ? 'nur noch einmal schlafen' : 'noch ' + dauer(ns.weeks, ns.days, false),   // „noch 10 Wochen und ein Tag“
      satz: morgen ? 'Morgen beginnt ' + z.der.replace(/^Der/, 'der') + '.' : z.der + ' kommt in ' + dauer(ns.weeks, ns.days, true) + '.'
    };
  }

  /* ---------- Bilder ---------- */
  // Bild eines Wochenblatts (rund beschnitten im Kreis, als Fenster in der Vorschau). Mit Bild aus
  // js/art_wochen.js, sonst der Aquarell-Ersatz. schleier = true: künftige Woche, weich verhüllt.
  function sheetBild(sheetId, season, schleier) {
    var own = L.art && L.art.sheets && L.art.sheets[sheetId], html = '';
    if (own && typeof own.background === 'function') html = safe(function () { return own.background(); });
    if (/^\s*<img\b/i.test(html)) html = html.replace(/^\s*<img\b/i, '<img data-blatt="' + esc(sheetId) + '" loading="lazy" decoding="async"');
    if (!html && L.store.sheetDef(sheetId)) html = safe(function () { return L.ui.sheetFallbackBg(sheetId); });
    if (!html) html = safe(function () { return L.art.sheetFallback({ id: sheetId, season: season }, []).background(); });
    // gezeichneter Ersatz: den Ausschnitt füllen statt das ganze Blatt klein zu zeigen
    if (/^\s*<svg\b/i.test(html) && !/preserveAspectRatio/.test(html.slice(0, 300))) html = html.replace(/^\s*<svg\b/i, '<svg preserveAspectRatio="xMidYMid slice"');
    return '<span class="wk-bild' + (schleier ? ' wk-schleier' : '') + '" aria-hidden="true">' + html + '</span>';
  }

  /* ======================================================================
     Der Wochenkreis
     ====================================================================== */
  function openKreis(curId) {
    var w = L.store.week(), se = w.season, z = ZEIT[se] || ZEIT.winter, cd = countdown();
    var allOpen = !!S().settings.allOpen;
    var weeks = [];
    for (var n = 1; n <= WEEKS; n++) {
      var sh = sheetOfWeek(n, se), id = L.store.weekSheetId(se, n);
      var when = n < w.week ? 'past' : (n === w.week ? 'now' : 'future');
      var open = !!sh && L.store.sheetOpen(id);
      var pv = L.store.sheetPreview(id) || (n > w.week ? { days: Math.max(1, Math.round((L.store.weekStart(n) - L.store.now()) / 864e5)), week: n, next: n === w.week + 1 } : null);
      weeks.push({ n: n, id: id, sh: sh, wi: sh ? info(id) : null, when: when, open: open, pv: open ? null : pv,
        found: !!sh && found(id), ganz: !!sh && ganz(id) });
    }
    // Start-Auswahl: das Blatt, auf dem man gerade ist, sonst die laufende Woche
    var sel = w.week;
    weeks.forEach(function (x) { if (x.id === curId) sel = x.n; });

    // Perlen im Kreis: 14 Plätze, oben (Platz 0) die Knospe der nächsten Jahreszeit, dann im Uhrzeigersinn Woche 1–13
    function pos(k) { var a = (-90 + k * 360 / 14) * Math.PI / 180; return 'left:' + (50 + 41 * Math.cos(a)).toFixed(2) + '%;top:' + (50 + 41 * Math.sin(a)).toFixed(2) + '%'; }
    function perle(x) {
      var label = x.n + '. Woche';
      if (x.sh && (x.open || x.when !== 'future')) label += ': ' + x.sh.name;
      if (x.when === 'now') label += ', diese Woche';
      if (x.pv) label += ', kommt ' + inTagen(x.pv.days);
      var fund = x.found && x.wi && x.wi.fund && str(x.wi.fund.e);
      return '<button type="button" class="wk-perle wk-' + x.when + (x.open ? ' wk-offen' : '') + (x.sh ? '' : ' wk-leer') + (x.found ? ' wk-fund' : '') + (x.ganz ? ' wk-ganz' : '') +
        (x.id === curId ? ' wk-hier' : '') + '" data-w="' + x.n + '" style="' + pos(x.n) + '" aria-label="' + esc(label) + '" aria-pressed="' + (x.n === sel) + '">' +
        '<span class="wk-perle-in">' + (fund ? '<span class="wk-perle-e">' + esc(fund) + '</span>' : '<span class="wk-perle-nr">' + x.n + '</span>') + '</span></button>';
    }
    var others = L.content.sheets.filter(function (x) { return !L.store.isWeekSheet(x) && L.store.sheetVisible(x.id) && L.store.placesOn(x.id).length; });
    var blatt = function (x) {
      var open = L.store.sheetOpen(x.id), on = x.id === curId;
      return '<button type="button" class="wk-blatt' + (open ? '' : ' locked') + (on ? ' on' : '') + (x.season ? ' wk-blatt-zeit' : '') + '" data-s="' + esc(x.id) + '"' +
        (open ? '' : ' aria-disabled="true"') + (on ? ' aria-current="true"' : '') + ' aria-label="' + esc(x.name) + (open ? '' : ', noch geschlossen') + (on ? ', hier bist du' : '') + '">' +
        (open ? '' : '<span class="wk-blatt-lock" aria-hidden="true">' + icon('schloss') + '</span>') + '<span>' + esc(x.name) + '</span></button>';
    };

    var m = L.ui.modal(
      '<h2 class="wk-title">Der Wochenkreis</h2>' +
      '<p class="wk-zeit">' + esc(z.name + ' · ' + w.week + '. Woche') + '</p>' +
      '<div class="wk-grid">' +
        '<div class="wk-kreis wk-zeit-' + se + '" role="group" aria-label="Die 13 Wochen im ' + esc(z.name) + '">' +
          '<svg class="wk-faden" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="41"/></svg>' +
          '<button type="button" class="wk-perle wk-knospe wk-zeit-' + cd.ns.season + '" style="' + pos(0) + '" aria-label="Vorschau: ' + esc(cd.satz) + '">' +
            '<span class="wk-perle-in"><span class="wk-perle-e">' + cd.z.e + '</span></span></button>' +
          weeks.map(perle).join('') +
          '<button type="button" class="wk-mitte" aria-label="Dorthin gehen"></button>' +
        '</div>' +
        '<div class="wk-seite">' +
          '<div class="wk-info" aria-live="polite"></div>' +
          (others.length ? '<div class="wk-blaetter" role="group" aria-label="Weitere Kartenblätter">' + others.map(blatt).join('') + '</div>' : '') +
          '<button type="button" class="vs-karte vs-karte-kreis vs-zeit-' + cd.ns.season + '" aria-haspopup="dialog">' + karteInnen(cd) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="row"><button type="button" class="btn soft close-m">Schließen</button></div>', 'wk-modal');

    var infoEl = m.querySelector('.wk-info'), mitte = m.querySelector('.wk-mitte');
    function show(n, speak) {
      sel = n;
      var x = weeks[n - 1];
      qa(m, '.wk-perle[data-w]').forEach(function (b) { var on = +b.dataset.w === n; b.classList.toggle('wk-sel', on); b.setAttribute('aria-pressed', on); });
      var kicker, title = '', text = '', go = false, spoken;
      if (x.open) {
        kicker = x.when === 'now' ? 'Diese Woche' : x.n + '. Woche';
        title = x.sh.name; go = true;
        spoken = (x.when === 'now' ? 'Diese Woche: ' : '') + title + '.';
      } else if (x.pv) {
        kicker = 'Kommt ' + inTagen(x.pv.days);
        if (x.pv.next && x.wi && str(x.wi.vorschau)) text = fill(x.wi.vorschau);
        else text = x.sh || !L.store.weekSheets(se).length ? 'Was dann wohl wartet? Das zeigt sich, wenn die Woche da ist.' : 'Dann geht der ' + z.name + ' weiter.';
        spoken = 'Diese Woche kommt ' + inTagen(x.pv.days) + '. ' + text;
      } else if (x.sh) {
        kicker = x.when === 'now' ? 'Diese Woche' : x.n + '. Woche';
        title = x.sh.name;
        text = 'Dieses Blatt öffnet sich, wenn alle Orte im Dorf offen sind.';
        spoken = title + '. ' + text;
      } else {
        kicker = x.when === 'now' ? 'Diese Woche' : x.n + '. Woche';
        text = 'Für diese Woche gibt es kein eigenes Blatt. Im Dorf und im Tal ist immer etwas los.';
        spoken = text;
      }
      infoEl.innerHTML = '<p class="wk-info-k">' + esc(kicker) + '</p>' +
        (title ? '<h3 class="wk-info-t">' + esc(title) + '</h3>' : '') +
        (text ? '<p class="wk-info-x">' + L.syl.textHtml(text) + '</p>' : '') +
        (go ? '<button type="button" class="btn primary wk-geh">' + icon('karte') + '<span>' + (x.id === curId ? 'Hier bin ich' : 'Dorthin') + '</span></button>' : '');
      safe(function () { L.ui.bindWords(infoEl); });
      mitte.className = 'wk-mitte' + (go ? ' wk-mitte-offen' : '') + (x.sh ? '' : ' wk-mitte-leer');
      mitte.disabled = !go;
      mitte.setAttribute('aria-label', go ? 'Dorthin gehen: ' + title : kicker);
      mitte.innerHTML = (x.sh ? sheetBild(x.id, se, !x.open) : '<span class="wk-bild wk-bild-leer" aria-hidden="true"><span class="wk-bild-e">' + z.e + '</span></span>') +
        (x.open ? '' : '<span class="wk-mitte-schleier" aria-hidden="true"></span>');
      safe(function () { L.ui.bindImgs(mitte); });
      if (speak) say(spoken);
    }
    function go(n) {
      var x = weeks[n - 1];
      if (!x || !x.open) return;
      sound('tap'); L.ui.closeModal(); L.ui.renderMap(false, x.id);
    }
    m.addEventListener('click', function (e) {
      var t = e.target;
      var p = t.closest('.wk-perle');
      if (p && p.classList.contains('wk-knospe')) { sound('tap'); openVorschau(curId); return; }
      if (p) {
        var n = +p.dataset.w;
        if (n === sel && weeks[n - 1].open) { go(n); return; }   // zweites Tippen auf dieselbe Perle: hingehen
        sound('tap'); show(n, true);
        if (!weeks[n - 1].open) { p.classList.remove('wk-wackel'); void p.offsetWidth; p.classList.add('wk-wackel'); }
        return;
      }
      if (t.closest('.wk-geh') || t.closest('.wk-mitte')) { go(sel); return; }
      var b = t.closest('.wk-blatt');
      if (b) {
        if (b.classList.contains('locked')) {
          say('Dieses Blatt öffnet sich bald. Lies einfach weiter.');
          b.classList.remove('wk-wackel'); void b.offsetWidth; b.classList.add('wk-wackel');
          return;
        }
        sound('tap'); L.ui.closeModal(); L.ui.renderMap(false, b.dataset.s);
        return;
      }
      if (t.closest('.vs-karte')) { sound('tap'); openVorschau(curId); return; }
      if (t.closest('.close-m')) L.ui.closeModal();
    });
    show(sel, false);
    if (allOpen) m.classList.add('wk-alles-offen');
  }

  /* ======================================================================
     Vorschau auf die nächste Jahreszeit
     ====================================================================== */
  // Kette: je Woche eine Perle (img/ui/perle_<jahreszeit>.webp, über css/lieschen3.css), am Ende die Perle der
  // nächsten Jahreszeit. Vergangene Wochen sind volle Perlen, künftige liegen noch als blasse Samen da.
  // Die Tage stecken als Körner in ihrer Woche (unsichtbar); nur die laufende Woche zeigt ihre Körner darunter:
  // jeden Tag leuchtet eines mehr. Zusammen gibt es genau ns.total Körner, ns.passed + 1 davon leuchten.
  function kette(ns) {
    var reihe = '', tage = '', day = 0, total = Math.max(1, ns.total), lit = Math.min(total, ns.passed + 1);
    var jetzt = Math.min(WEEKS - 1, Math.floor((lit - 1) / 7));
    for (var wn = 0; wn < WEEKS; wn++) {
      var len = wn === WEEKS - 1 ? total - day : 7, g = '';
      for (var i = 0; i < len && day < total; i++, day++) g += '<i class="vs-korn' + (day < lit - 1 ? ' an' : (day === lit - 1 ? ' an heute' : '')) + '"></i>';
      var st = wn < jetzt ? 'vorbei' : (wn === jetzt ? 'jetzt' : 'kommt');
      if (wn === jetzt) { tage = g; g = ''; }
      reihe += '<span class="vs-woche vs-w-' + st + '"><span class="vs-perle"></span>' + g + '</span>';
    }
    return '<span class="vs-reihe">' + reihe + '<span class="vs-woche vs-ziel"><span class="vs-perle"></span></span></span>' +
      '<span class="vs-tage"><span class="vs-tage-l">diese Woche</span><span class="vs-tage-k">' + tage + '</span></span>';
  }
  // kleine Kette für die Karte: 13 Perlen, vergangene Wochen leuchten
  function miniKette() {
    var w = L.store.week().week, out = '';
    for (var n = 1; n <= WEEKS; n++) out += '<i class="' + (n < w ? 'an' : (n === w ? 'an heute' : '')) + '"></i>';
    return '<span class="vs-mini" aria-hidden="true">' + out + '</span>';
  }
  function karteInnen(cd) {
    return '<span class="vs-karte-e" aria-hidden="true">' + cd.z.e + '</span>' +
      '<span class="vs-karte-t"><span class="vs-karte-wer">' + esc(cd.ns.daysUntil <= 1 ? 'Morgen beginnt ' + cd.z.der.replace(/^Der/, 'der') : cd.z.der + ' kommt') + '</span>' +
      (cd.ns.daysUntil <= 1 ? '' : '<span class="vs-karte-wann">' + esc(cd.knapp) + '</span>') + '</span>' + miniKette();
  }
  function openVorschau(backId) {
    var cd = countdown(), ns = cd.ns, z = cd.z, cur = ZEIT[L.store.season()] || ZEIT.winter;
    var firstId = L.store.weekSheetId(ns.season, 1), wi = info(firstId);
    var dann = wi && str(wi.vorschau) ? fill(wi.vorschau) : z.dann;
    var bis = 'Bis dahin ist noch ' + cur.name + '. Jede Woche wartet hier ein neues Blatt auf dich.';
    var kornSatz = 'Jeden Tag leuchtet ' + z.korn + ' mehr.';
    var m = L.ui.modal(
      '<div class="vs vs-zeit-' + ns.season + '">' +
        '<div class="vs-fenster">' + sheetBild(firstId, ns.season, true) + '<span class="vs-fenster-e" aria-hidden="true">' + z.e + '</span></div>' +
        '<h2 class="vs-title">' + esc(z.der + ' kommt') + '</h2>' +
        '<p class="vs-noch">' + esc(cd.noch) + '</p>' +
        '<div class="vs-kette" role="img" aria-label="' + esc(cd.satz) + '">' + kette(ns) + '</div>' +
        '<p class="vs-korn-satz">' + esc(kornSatz) + '</p>' +
        '<div class="vs-lese"><p class="vs-text">' + L.syl.textHtml(dann) + ' ' + L.syl.textHtml(bis) + '</p>' +
        '<button type="button" class="ear-mini vs-ear" aria-label="Vorlesen">' + icon('ohr') + '</button></div>' +
        '<div class="row"><button type="button" class="btn soft vs-zurueck">' + icon('zurueck') + '<span>Wochenkreis</span></button>' +
        '<button type="button" class="btn primary close-m">Schön</button></div>' +
      '</div>', 'vs-modal');
    safe(function () { L.ui.bindImgs(m); });
    safe(function () { L.ui.bindWords(m.querySelector('.vs-text')); });
    var all = cd.satz + ' ' + kornSatz + ' ' + dann + ' ' + bis;
    m.querySelector('.vs-ear').addEventListener('click', function () { say(all); });
    m.querySelector('.close-m').addEventListener('click', function () { L.ui.closeModal(); });
    m.querySelector('.vs-zurueck').addEventListener('click', function () { sound('tap'); openKreis(backId || S().sheet); });
    say(cd.satz);
  }

  /* ======================================================================
     Wochenspruch
     ====================================================================== */
  // Blatt, dessen Spruch gerade gilt: das gezeigte Wochenblatt, sonst das Blatt der laufenden Woche (wenn es offen ist)
  function spruchSheet(sheetId) {
    var a = info(sheetId);
    if (a && Array.isArray(a.spruch) && a.spruch.length && L.store.sheetOpen(sheetId)) return sheetId;
    var cur = L.store.currentWeekSheet(), b = cur ? info(cur.id) : null;
    return cur && b && Array.isArray(b.spruch) && b.spruch.length && L.store.sheetOpen(cur.id) ? cur.id : '';
  }
  function openSpruch(sheetId) {
    var id = spruchSheet(sheetId); if (!id) return;
    var wi = info(id), sh = L.store.sheetDef(id), lines = wi.spruch.filter(function (l) { return typeof l === 'string' && l; }).slice(0, 8).map(fill);
    var m = L.ui.modal(
      '<div class="ws">' +
        '<p class="ws-k">' + esc(sh ? sh.week + '. Woche · ' + sh.name : 'Diese Woche') + '</p>' +
        '<h2 class="ws-title">Der Wochenspruch</h2>' +
        '<div class="ws-vers">' + lines.map(function (l, i) { return '<p class="ws-zeile" data-k="' + i + '">' + L.syl.textHtml(l) + '</p>'; }).join('') + '</div>' +
        '<p class="ws-tipp">Lies den Spruch erst selbst. Dann könnt ihr ihn zusammen sprechen.</p>' +
        '<div class="row"><button type="button" class="btn soft ws-vor">' + icon('ohr') + '<span>Vorlesen</span></button>' +
        '<button type="button" class="btn primary close-m">Schön</button></div>' +
      '</div>', 'ws-modal');
    safe(function () { L.ui.bindWords(m.querySelector('.ws-vers')); });
    var reading = false, btn = m.querySelector('.ws-vor');
    function mark(k) { qa(m, '.ws-zeile').forEach(function (p) { p.classList.toggle('reading', +p.dataset.k === k); }); }
    function stop() { reading = false; mark(-1); btn.innerHTML = icon('ohr') + '<span>Vorlesen</span>'; }
    btn.addEventListener('click', function () {
      if (reading) { try { L.speech.stop(); } catch (e) {} stop(); return; }
      reading = true; btn.innerHTML = icon('schliessen') + '<span>Stopp</span>';
      var p = safe(function () { return L.speech.sayList(lines, function (k) { mark(k); }); }, null);
      if (p && p.then) p.then(stop, stop); else stop();
    });
    m.querySelector('.close-m').addEventListener('click', function () { try { L.speech.stop(); } catch (e) {} L.ui.closeModal(); });
  }

  /* ======================================================================
     Auf der Karte: Wochenspruch und Vorschau-Karte (unter der Begrüßung)
     ====================================================================== */
  function homeExtras(sheetId) {
    if (!S().companion) return '';
    var cd = countdown(), sp = spruchSheet(sheetId);
    return (sp ? '<button type="button" class="ws-btn" aria-haspopup="dialog">' + icon('buch') + '<span>Wochenspruch</span></button>' : '') +
      '<button type="button" class="vs-karte vs-zeit-' + cd.ns.season + '" aria-haspopup="dialog" aria-label="Vorschau: ' + esc(cd.satz) + '">' + karteInnen(cd) + '</button>';
  }
  /* ---------- Knöpfe auf dem Wochenblatt an freie Stellen legen ----------
     Lichtspirale (js/winter.js) und Jahreszeitentisch (js/jahr.js) stehen auf den alten Blättern an festen
     Stellen. Auf den Wochenblättern liegen die Orte überall anders: Darum wird hier nachgemessen, wo Platz ist
     (Ortsbild, Namensschild und Schloss/Stempel jedes Orts, dazu schon gelegte Knöpfe), und jeder Knopf kommt
     an den ersten freien Platz am Rand – der Tisch bevorzugt oben links, die Spirale unten rechts. Bei jeder
     Größenänderung wird neu gelegt. Gemessen wird in px, gesetzt in % (bleibt beim Zoomen an seinem Platz). */
  var EXTRAS = '.wi-spiral-btn, .jt-map-btn, .wi-boot';
  function rectIn(r, M) { return { l: r.left - M.left, t: r.top - M.top, r: r.right - M.left, b: r.bottom - M.top }; }
  function teile(el, M) {
    var out = [];
    [].forEach.call(el.children, function (c) { var r = c.getBoundingClientRect(); if (r.width && r.height) out.push(rectIn(r, M)); });
    if (!out.length) { var r = el.getBoundingClientRect(); if (r.width) out.push(rectIn(r, M)); }
    return out;
  }
  function huelle(list) {
    return list.reduce(function (a, b) { return { l: Math.min(a.l, b.l), t: Math.min(a.t, b.t), r: Math.max(a.r, b.r), b: Math.max(a.b, b.b) }; });
  }
  function ueber(a, b, pad) {
    var w = Math.min(a.r, b.r + pad) - Math.max(a.l, b.l - pad), h = Math.min(a.b, b.b + pad) - Math.max(a.t, b.t - pad);
    return w > 0 && h > 0 ? w * h : 0;
  }
  function freiePlaetze(scope) {
    var map = scope && scope.querySelector ? scope.querySelector('.map.map-woche') : null;
    if (!map) return;
    var extras = qa(map, EXTRAS);
    if (!extras.length) return;
    var M = map.getBoundingClientRect(), W0 = M.width, H0 = M.height;
    if (!W0 || !H0) return;
    var belegt = [];
    qa(map, '.pin').forEach(function (p) { belegt = belegt.concat(teile(p, M)); });
    var comp = map.querySelector('.map-companion'), weich = comp ? teile(comp, M) : [];
    var rand = Math.max(6, W0 * 0.025);
    extras.forEach(function (x) {
      x.classList.add('wk-frei');
      x.style.left = '0px'; x.style.top = '0px';
      var X = x.getBoundingClientRect(), h = huelle(teile(x, M));
      var ox = h.l - (X.left - M.left), oy = h.t - (X.top - M.top), w = h.r - h.l, hh = h.b - h.t;
      // Kandidaten: linke und rechte Kante von oben nach unten, obere und untere Kante, dann das Innere
      var L0 = rand, R0 = W0 - w - rand, T0 = rand, B0 = H0 - hh - rand, cand = [], st = Math.max(8, H0 / 40);
      var oben = x.classList.contains('jt-map-btn');
      var ecken = oben ? [[L0, T0], [R0, T0], [L0, B0], [R0, B0]] : [[R0, B0], [L0, B0], [R0, T0], [L0, T0]];
      cand = cand.concat(ecken);
      var ys = []; for (var y = T0; y <= B0; y += st) ys.push(y);
      if (!oben) ys.reverse();
      ys.forEach(function (y2) { cand.push([oben ? L0 : R0, y2]); cand.push([oben ? R0 : L0, y2]); });
      for (var x2 = L0; x2 <= R0; x2 += st) { cand.push([x2, T0]); cand.push([x2, B0]); }
      for (var y3 = T0; y3 <= B0; y3 += st) for (var x3 = L0; x3 <= R0; x3 += st) cand.push([x3, y3]);
      var best = null, bestS = Infinity;
      for (var k = 0; k < cand.length; k++) {
        var c = cand[k], box = { l: c[0], t: c[1], r: c[0] + w, b: c[1] + hh }, sc = 0;
        belegt.forEach(function (o) { sc += ueber(box, o, 4) * 100; });
        weich.forEach(function (o) { sc += ueber(box, o, 0); });
        if (sc < bestS) { bestS = sc; best = c; }
        if (sc === 0) break;
      }
      if (!best) return;
      x.style.left = ((best[0] - ox) / W0 * 100).toFixed(2) + '%';
      x.style.top = ((best[1] - oy) / H0 * 100).toFixed(2) + '%';
      belegt.push({ l: best[0], t: best[1], r: best[0] + w, b: best[1] + hh });
    });
  }
  var legeWartet = 0;
  function neuLegen() {
    clearTimeout(legeWartet);
    legeWartet = setTimeout(function () { safe(function () { freiePlaetze(document.querySelector('.screen.home')); }); }, 120);
  }
  try {
    window.addEventListener('resize', neuLegen);
    window.addEventListener('orientationchange', neuLegen);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(neuLegen);
  } catch (e) {}

  function bindHome(screenEl, sheetId) {
    if (!screenEl) return;
    safe(function () { freiePlaetze(screenEl); });
    var a = screenEl.querySelector('.home-extra .ws-btn');
    if (a) a.addEventListener('click', function () { sound('tap'); openSpruch(sheetId); });
    var b = screenEl.querySelector('.home-extra .vs-karte');
    if (b) b.addEventListener('click', function () { sound('tap'); openVorschau(sheetId); });
  }

  // Überblick für den Elternbereich: { season, name, week, thema, sheet, open, ns: nextSeason, satz }
  function overview() {
    var w = L.store.week(), sh = sheetOfWeek(w.week, w.season), cd = countdown();
    return { season: w.season, name: (ZEIT[w.season] || {}).name || '', week: w.week, weeks: WEEKS, start: w.start, end: w.end,
      sheet: sh ? sh.id : '', thema: sh ? ((info(sh.id) || {}).thema || sh.name) : '', open: !!sh && L.store.sheetOpen(sh.id),
      next: cd.ns, nextName: cd.z.name, satz: cd.satz, count: L.store.weekSheets(w.season).length };
  }

  L.wochen = {
    openKreis: openKreis, openVorschau: openVorschau, openSpruch: openSpruch, homeExtras: homeExtras, bindHome: bindHome,
    seen: seen, info: info, countdown: countdown, overview: overview, inTagen: inTagen, dauer: dauer, zeiten: ZEIT, data: W,
    freiePlaetze: freiePlaetze
  };
})(window.L = window.L || {});
