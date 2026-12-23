/* Lieschen – Speicher. Alles bleibt auf dem Gerät (localStorage). */
(function (L) {
  'use strict';

  var KEY = 'lieschen-app-v1';

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function fresh() {
    return {
      v: 1,
      rev: 0,                       // Speicherzähler: wächst bei jedem Speichern (für den Abgleich mit der IndexedDB-Kopie)
      created: new Date().toISOString(),
      companion: null,              // {kind, color, name}
      settings: {
        rate: 0.82,                 // Sprechtempo
        voice: '',                  // Name der Gerätestimme ('' = automatisch)
        voiceMode: 'aufnahme',      // 'aufnahme' = Carlottas Aufnahmen, wo vorhanden | 'geraet' = nur Gerätestimme
        autoRead: true,             // Aufgaben automatisch vorlesen
        syl: 'zuschaltbar',         // 'aus' | 'zuschaltbar' | 'immer'
        sounds: true,
        limitMin: 0,                // Zeitlimit in Minuten, 0 = kein Limit (Vorgabe)
        limitSet: false,            // true, sobald Eltern das Zeitlimit selbst gewählt haben
        allOpen: false              // alle Orte offen
      },
      stamps: {},                   // placeId -> [{d, lvl, first, total}]
      lastLvl: {},                  // placeId -> zuletzt gespielte Stufe
      box: {},                      // Wiederholungskiste: key -> {type, place, label, item, errors, good}
      days: [],                     // Lesetage (YYYY-MM-DD)
      practice: { date: '', ms: 0, extraMin: 0 },  // Übungszeit heute
      read: -1,                     // höchstes gelesenes Kapitel im Dorf-Buch (alt, bleibt für ältere Stände)
      readCh: {},                   // gelesene Kapitel: id -> Datum
      sheet: 'dorf',                // zuletzt angesehenes Kartenblatt
      selfRate: [],                 // Selbsteinschätzungen beim Lese-Echo: [{d, id, r}]
      recall: null,                 // „Weißt du noch?“: {d, s} ein Satz aus der letzten Runde
      ext: {},                      // Speicher für Erweiterungen (z. B. Winter: Lichtspirale)
      ownWords: [],                 // eigene Wörter der Eltern
      outdoor: 0,                   // erledigte Draußen-Aufträge
      lastPlace: 'hof'
    };
  }

  var state = null;

  /* ----- Prüfen und Reparieren gespeicherter Daten -----
     Jeder Stand (eigener, alter oder importierter) läuft durch clean(). Unbekannte oder kaputte Werte
     werden ersetzt, nie die ganze Sicherung verworfen. Schlüssel wie __proto__ werden übergangen. */
  var BAD_KEYS = ['__proto__', 'constructor', 'prototype'];
  var DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
  var ID_RE = /^[A-Za-z0-9_-]{1,40}$/;
  var MAX_IMPORT = 2 * 1024 * 1024;   // Zeichen; ein echter Stand hat meist unter 100 KB
  function validId(v) { return typeof v === 'string' && ID_RE.test(v) && BAD_KEYS.indexOf(v) < 0; }
  function own(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function isObj(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }
  function okKey(k) { return typeof k === 'string' && BAD_KEYS.indexOf(k) < 0 && k.length <= 200; }
  function keys(o) { return isObj(o) ? Object.keys(o).filter(okKey) : []; }
  function str(v, max, dflt) { return typeof v === 'string' ? v.slice(0, max) : dflt; }
  function int(v, min, max, dflt) {
    var n = typeof v === 'number' ? v : (typeof v === 'string' && v.trim() !== '' ? +v : NaN);
    if (!isFinite(n)) return dflt;
    n = Math.round(n);
    return Math.max(min, Math.min(max, n));
  }
  function num(v, min, max, dflt) { var n = typeof v === 'number' ? v : +v; return isFinite(n) && v !== null && v !== '' ? Math.max(min, Math.min(max, n)) : dflt; }
  function bool(v, dflt) { return typeof v === 'boolean' ? v : dflt; }
  function dateStr(v) { return typeof v === 'string' && DATE_RE.test(v.slice(0, 10)) ? v.slice(0, 10) : null; }
  // tiefe Kopie nur aus JSON-Grundwerten, ohne gefährliche Schlüssel; Texte mit < oder > gelten als verdächtig
  function plain(v, depth, budget) {
    budget = budget || { n: 2000 };
    if (--budget.n < 0 || depth > 6) return undefined;
    if (v === null || typeof v === 'boolean') return v;
    if (typeof v === 'number') return isFinite(v) ? v : undefined;
    if (typeof v === 'string') return v.length > 2000 || /[<>]/.test(v) ? undefined : v;
    if (Array.isArray(v)) {
      var a = [];
      for (var i = 0; i < v.length && i < 500; i++) { var x = plain(v[i], depth + 1, budget); if (x === undefined) return undefined; a.push(x); }
      return a;
    }
    if (typeof v === 'object') {
      var o = {}, bad = false;
      Object.keys(v).forEach(function (k) {
        if (bad) return;
        if (!okKey(k)) return;
        var y = plain(v[k], depth + 1, budget);
        if (y === undefined) bad = true; else o[k] = y;
      });
      return bad ? undefined : o;
    }
    return undefined;
  }
  var SYL = ['aus', 'zuschaltbar', 'immer'];
  var KINDS = ['huhn', 'igel', 'eule', 'schaf'];
  function clean(s, strict) {
    var f = fresh(), out = {};
    // unbekannte Felder (z. B. aus einer neueren Version) beim eigenen Stand behalten, beim Import nicht
    if (!strict) keys(s).forEach(function (k) { if (!own(f, k)) { var x = plain(s[k], 0); if (x !== undefined) out[k] = x; } });
    out.v = 1;
    out.rev = int(s.rev, 0, 1e12, 0);
    out.created = typeof s.created === 'string' && !isNaN(new Date(s.created)) ? s.created.slice(0, 40) : f.created;

    var c = s.companion;
    if (isObj(c) && typeof c.name === 'string' && c.name.trim()) {
      out.companion = {
        kind: KINDS.indexOf(c.kind) >= 0 ? c.kind : 'huhn',
        color: typeof c.color === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(c.color) ? c.color : null,
        name: c.name.trim().slice(0, 16)
      };
    } else out.companion = null;

    var st = isObj(s.settings) ? s.settings : {}, fs = f.settings, os = {};
    keys(st).forEach(function (k) {   // Erweiterungs-Schalter (z. B. season, advent) behalten, wenn es Grundwerte sind
      var v = st[k];
      if (!own(fs, k) && (typeof v === 'boolean' || (typeof v === 'number' && isFinite(v)) || (typeof v === 'string' && v.length <= 200 && !/[<>]/.test(v)))) os[k] = v;
    });
    os.rate = num(st.rate, 0.5, 1.5, fs.rate);
    os.voice = str(st.voice, 200, fs.voice);
    os.voiceMode = st.voiceMode === 'geraet' ? 'geraet' : 'aufnahme';
    os.autoRead = bool(st.autoRead, fs.autoRead);
    os.syl = SYL.indexOf(st.syl) >= 0 ? st.syl : fs.syl;
    os.sounds = bool(st.sounds, fs.sounds);
    os.limitMin = int(st.limitMin, 0, 240, fs.limitMin);
    os.limitSet = bool(st.limitSet, fs.limitSet);
    // Früher waren 10 Minuten voreingestellt. Ältere Stände, in denen niemand selbst gewählt hat, werden frei.
    if (os.limitMin === 10 && !os.limitSet) os.limitMin = 0;
    os.allOpen = bool(st.allOpen, fs.allOpen);
    out.settings = os;

    out.stamps = {};
    keys(s.stamps).forEach(function (pid) {
      if (!validId(pid) || !Array.isArray(s.stamps[pid])) return;
      var list = s.stamps[pid].filter(isObj).slice(-5000).map(function (r) {
        var total = int(r.total, 0, 1000, 0);
        return { d: dateStr(r.d) || '', lvl: int(r.lvl, 1, 3, 1), first: Math.min(total, int(r.first, 0, 1000, 0)), total: total };
      });
      if (list.length) out.stamps[pid] = list;   // auch Stempel von (noch) unbekannten Orten bleiben erhalten
    });
    out.lastLvl = {};
    keys(s.lastLvl).forEach(function (pid) { if (validId(pid)) out.lastLvl[pid] = int(s.lastLvl[pid], 1, 3, 1); });

    out.box = {};
    keys(s.box).slice(0, 400).forEach(function (k) {
      var e = s.box[k];
      if (!isObj(e)) return;
      var item = plain(e.item, 0);
      if (!isObj(item) || (item.key !== undefined && item.key !== k)) return;
      out.box[k] = {
        type: str(e.type, 40, undefined), place: validId(e.place) ? e.place : '',
        label: str(e.label, 300, ''), item: item,
        errors: int(e.errors, 0, 999, 1), good: int(e.good, 0, 9, 0)
      };
      if (out.box[k].type === undefined || !validId(out.box[k].type)) delete out.box[k].type;
    });

    out.days = [];
    (Array.isArray(s.days) ? s.days : []).forEach(function (d) { d = dateStr(d); if (d && out.days.indexOf(d) < 0) out.days.push(d); });
    out.days = out.days.slice(-5000);

    var pr = isObj(s.practice) ? s.practice : {};
    out.practice = { date: dateStr(pr.date) || '', ms: num(pr.ms, 0, 864e5, 0), extraMin: int(pr.extraMin, 0, 600, 0) };

    out.read = int(s.read, -1, 1000, -1);
    out.readCh = {};
    keys(s.readCh).forEach(function (k) { if (validId(k) && s.readCh[k]) out.readCh[k] = dateStr(s.readCh[k]) || today(); });
    out.sheet = validId(s.sheet) ? s.sheet : 'dorf';

    out.selfRate = (Array.isArray(s.selfRate) ? s.selfRate : []).filter(isObj).slice(-200).map(function (x) {
      var r = typeof x.r === 'number' && isFinite(x.r) ? x.r : (typeof x.r === 'string' && !/[<>]/.test(x.r) ? x.r.slice(0, 30) : null);
      return { d: dateStr(x.d) || '', id: validId(x.id) ? x.id : '', r: r };
    });
    var rc = s.recall;
    out.recall = isObj(rc) && typeof rc.s === 'string' && rc.s.length <= 300
      ? { d: dateStr(rc.d) || '', s: rc.s, shown: dateStr(rc.shown) || undefined } : null;
    if (out.recall && out.recall.shown === undefined) delete out.recall.shown;

    out.ext = {};
    keys(s.ext).forEach(function (k) { var x = plain(s.ext[k], 0); if (x !== undefined) out.ext[k] = x; });

    out.ownWords = [];
    (Array.isArray(s.ownWords) ? s.ownWords : []).slice(0, 300).forEach(function (o) {
      var w = typeof o === 'string' ? o : (isObj(o) ? o.w : null);
      if (typeof w === 'string' && /^[A-Za-zÄÖÜäöüß|]{1,30}$/.test(w.trim())) out.ownWords.push({ w: w.trim() });
    });
    out.outdoor = int(s.outdoor, 0, 1e6, 0);
    out.lastPlace = validId(s.lastPlace) ? s.lastPlace : 'hof';

    // ältere Stände: gelesene Dorf-Kapitel übernehmen
    if (out.read >= 0 && !Object.keys(out.readCh).length) {
      for (var i = 0; i <= out.read; i++) out.readCh['d' + i] = dateStr(out.created) || today();
    }
    return out;
  }

  function parse(raw) {
    if (typeof raw !== 'string' || !raw) return null;
    try { var s = JSON.parse(raw); return isObj(s) ? s : null; } catch (e) { return null; }
  }

  var broken = false;   // localStorage enthielt etwas, das sich nicht lesen ließ
  function load() {
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) { raw = null; }
    var s = parse(raw);
    broken = !!raw && !s;
    if (broken) {
      // Den kaputten Stand nicht stillschweigend überschreiben: einmal beiseitelegen.
      try { if (!localStorage.getItem(KEY + '-defekt')) localStorage.setItem(KEY + '-defekt', raw.slice(0, MAX_IMPORT)); } catch (e) {}
    }
    try { state = s ? clean(s, false) : fresh(); } catch (e) { if (window.console) console.error(e); state = fresh(); }
    persist();
    return state;
  }

  var saveOk = true;
  function save() {
    if (!state) return false;
    state.rev = (state.rev || 0) + 1;
    var json;
    try { json = JSON.stringify(state); } catch (e) { return false; }
    var ok = writeLocal(json);
    // Auch wenn localStorage voll ist: die Kopie in IndexedDB bekommt den Stand trotzdem.
    backupLocal(json, !ok);
    saveOk = ok;
    L.store.saveFailed = !ok;
    return ok;
  }
  function writeLocal(json) {
    try { localStorage.setItem(KEY, json); return true; } catch (e) {}
    // Speicher voll: zuerst eigene Nebenkopien opfern, dann noch einmal versuchen
    try { localStorage.removeItem(KEY + '-defekt'); localStorage.removeItem(KEY + '-vor-import'); localStorage.setItem(KEY, json); return true; } catch (e2) { return false; }
  }
  // Andere Tabs/Fenster mit Lieschen: deren neuer Stand gilt, damit wir ihn nicht mit einem alten überschreiben.
  try {
    window.addEventListener('storage', function (e) {
      if (e.key !== KEY || !e.newValue) return;
      var s = parse(e.newValue);
      if (s && (+s.rev || 0) > ((state && state.rev) || 0)) { try { state = clean(s, false); } catch (err) {} }
    });
  } catch (e) {}

  /* ----- Dauerhaft speichern ----- */
  // Bittet den Browser, die Daten nicht von selbst zu löschen (Safari löscht sonst nach
  // längerer Pause Website-Daten, wenn die App nicht zum Home-Bildschirm hinzugefügt ist).
  var persistAsked = false;
  function persist() {
    if (persistAsked) return; persistAsked = true;
    try {
      if (navigator.storage && navigator.storage.persist) {
        navigator.storage.persisted().then(function (p) { if (!p) return navigator.storage.persist(); return p; })
          .then(function (p) { L.store.persisted = !!p; }).catch(function () {});
      }
    } catch (e) {}
  }
  // Zweite Kopie in IndexedDB: hilft, wenn localStorage einmal leer oder kaputt ist.
  var idb = null, idbWaiting = null;
  function openIdb(cb) {
    if (idb) return cb(idb);
    if (idbWaiting) { idbWaiting.push(cb); return; }
    idbWaiting = [cb];
    function done(db) { var list = idbWaiting; idbWaiting = null; idb = db; list.forEach(function (f) { try { f(db); } catch (e) {} }); }
    try {
      if (!window.indexedDB) return done(null);
      var rq = indexedDB.open('lieschen', 1);
      rq.onupgradeneeded = function () { try { rq.result.createObjectStore('kv'); } catch (e) {} };
      rq.onsuccess = function () {
        var db = rq.result;
        try { db.onversionchange = function () { db.close(); idb = null; }; } catch (e) {}
        done(db);
      };
      rq.onerror = function () { done(null); };
      rq.onblocked = function () { done(null); };
    } catch (e) { done(null); }
  }
  function idbPut(json, key) {
    openIdb(function (db) {
      if (!db) return;
      try {
        var kv = db.transaction('kv', 'readwrite').objectStore('kv');
        if (key && key !== KEY) { kv.put(json, key); return; }
        // Nie eine neuere Kopie überschreiben: Ein leerer Neustart (localStorage weg, IndexedDB zu langsam) hat
        // einen kleinen Zähler; die gute Kopie bleibt dann liegen und wird beim nächsten Start zurückgeholt.
        var rq = kv.get(KEY);
        rq.onsuccess = function () {
          var alt = parse(rq.result), neu = parse(json);
          if (alt && neu && (+alt.rev || 0) > (+neu.rev || 0)) return;
          try { kv.put(json, KEY); } catch (e) {}
        };
      } catch (e) { idb = null; }
    });
  }
  var backupTimer = null, pending = null;
  function backupLocal(json, now) {
    pending = json;
    clearTimeout(backupTimer);
    if (now) { flushBackup(); return; }
    backupTimer = setTimeout(flushBackup, 400);
  }
  function flushBackup() {
    clearTimeout(backupTimer); backupTimer = null;
    if (pending === null) return;
    var json = pending; pending = null;
    idbPut(json);
  }
  // Beim Schließen/Wegwischen der App noch schnell die Kopie schreiben (iOS beendet Seiten ohne Vorwarnung).
  try {
    window.addEventListener('pagehide', flushBackup);
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') flushBackup(); });
  } catch (e) {}

  // Beim Start: Ist localStorage leer oder kaputt – oder ist die IndexedDB-Kopie nachweislich neuer
  // (weil localStorage zuletzt voll war) –, wird die Kopie zurückgeholt. Ein neuerer localStorage-Stand
  // wird nie durch einen älteren ersetzt (Vergleich über den Zähler rev, nicht über die Uhrzeit).
  var restoring = false;
  // late (optional): wird gerufen, wenn die Kopie erst nach dem Start kommt und noch übernommen werden konnte
  function restoreFromIdb(done, late) {
    var finished = false;
    function end(v) { if (finished) return; finished = true; restoring = false; done(v); }
    var raw = null;
    try { raw = localStorage.getItem(KEY); } catch (e) {}
    var cur = parse(raw);
    restoring = true;
    // iOS lässt IndexedDB manchmal hängen: nach 1,5 s ohne Kopie weitermachen
    var guard = setTimeout(function () { end(false); }, 1500);
    openIdb(function (db) {
      if (!db) { clearTimeout(guard); return end(false); }
      try {
        var rq = db.transaction('kv', 'readonly').objectStore('kv').get(KEY);
        rq.onsuccess = function () {
          clearTimeout(guard);
          var bk = parse(rq.result);
          if (finished) {
            // Zu spät für den Start. War localStorage leer und ist noch nichts gestempelt, gilt trotzdem die Kopie.
            if (cur || !bk || (state && (totalStamps() || state.days.length)) || (+bk.rev || 0) <= ((state && state.rev) || 0)) return;
            try { state = clean(bk, false); } catch (e) { return; }
            try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
            if (late) late();
            return;
          }
          var curRev = cur ? (+cur.rev || 0) : -1, bkRev = bk ? (+bk.rev || 0) : -1;
          // in der Zwischenzeit schon gespeichert? Dann gilt der Stand im Speicher.
          if (state && (state.rev || 0) > curRev) curRev = state.rev;
          if (bk && (!cur || bkRev > curRev)) {
            try { state = clean(bk, false); } catch (e) { return end(false); }
            try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
            end(true);
          } else {
            // localStorage ist aktuell: sicherstellen, dass auch die Kopie aktuell ist
            if (cur && (!bk || curRev > bkRev)) idbPut(JSON.stringify(state || cur));
            end(false);
          }
        };
        rq.onerror = function () { clearTimeout(guard); end(false); };
      } catch (e) { clearTimeout(guard); end(false); }
    });
  }

  /* ----- Sicherung als Datei / Text (Elternbereich) ----- */
  function exportData() {
    return JSON.stringify({ app: 'lieschen', version: 2, saved: new Date().toISOString(), data: get() }, null, 1);
  }
  // Prüft einen Sicherungs-Text; liefert die Daten oder null
  function readBackup(text) {
    text = String(text == null ? '' : text);
    if (text.length > MAX_IMPORT) return { err: 'Die Sicherung ist zu groß.' };
    var obj;
    try { obj = JSON.parse(text.trim().replace(/^﻿/, '')); } catch (e) { return { err: 'Das ist keine gültige Sicherung.' }; }
    var d = isObj(obj) && obj.app === 'lieschen' ? obj.data : obj;
    if (!isObj(d) || !isObj(d.stamps) || !Array.isArray(d.days)) return { err: 'In der Datei steht kein Lieschen-Stand.' };
    return { data: d, saved: isObj(obj) && typeof obj.saved === 'string' ? obj.saved : '' };
  }
  // liefert {ok, msg}
  function importData(text) {
    var r = readBackup(text);
    if (r.err) return { ok: false, msg: r.err };
    var next;
    try { next = clean(r.data, true); } catch (e) { return { ok: false, msg: 'In der Datei steht kein Lieschen-Stand.' }; }
    // Den bisherigen Stand als Rückfall aufheben (localStorage und IndexedDB)
    var prev = null;
    try { prev = JSON.stringify(get()); } catch (e) {}
    if (prev) {
      try { localStorage.setItem(KEY + '-vor-import', prev); } catch (e) {}
      idbPut(prev, KEY + '-vor-import');
    }
    next.rev = Math.max(next.rev || 0, (state && state.rev) || 0);
    var old = state;
    state = next;
    if (!save()) {
      // nicht einmal localStorage ging: alten Stand im Speicher lassen
      // und auch die Kopie in IndexedDB wieder auf ihn setzen, sonst käme der fremde Stand beim nächsten Start
      state = old;
      if (state) { state.rev = (next.rev || 0) + 1; backupLocal(JSON.stringify(state), true); }
      return { ok: false, msg: 'Speichern hat nicht geklappt. Der bisherige Stand ist unverändert.' };
    }
    return { ok: true, msg: 'Der Stand ist wiederhergestellt.' };
  }
  function hasUndo() { try { return !!localStorage.getItem(KEY + '-vor-import'); } catch (e) { return false; } }
  // Stellt den Stand von vor dem letzten Import wieder her
  function undoImport() {
    var raw = null;
    try { raw = localStorage.getItem(KEY + '-vor-import'); } catch (e) {}
    var s = parse(raw);
    if (!s) return { ok: false, msg: 'Es gibt keinen früheren Stand.' };
    var next = clean(s, false);
    next.rev = Math.max(next.rev || 0, (state && state.rev) || 0);
    state = next;
    if (!save()) return { ok: false, msg: 'Speichern hat nicht geklappt.' };
    try { localStorage.removeItem(KEY + '-vor-import'); } catch (e) {}
    return { ok: true, msg: 'Der Stand von vor dem Laden ist zurück.' };
  }

  function get() { return state || load(); }

  function reset() {
    var r = (state && state.rev) || 0;
    state = fresh(); state.rev = r;   // Zähler läuft weiter, damit keine ältere Kopie den gelöschten Stand zurückholt
    save(); flushBackup();
    return state;
  }

  /* ----- Ableitungen ----- */
  function totalStamps() {
    var s = get(), n = 0;
    Object.keys(s.stamps).forEach(function (k) { n += s.stamps[k].length; });
    return n;
  }
  function stampsAt(placeId) { return (get().stamps[placeId] || []).length; }

  function sheetOf(place) { return place.sheet || 'dorf'; }
  function sheetStamps(sheetId) {
    var s = get(), n = 0;
    L.content.places.forEach(function (p) { if (sheetOf(p) === sheetId) n += (s.stamps[p.id] || []).length; });
    return n;
  }
  function sheetDef(sheetId) { var r = null; L.content.sheets.forEach(function (x) { if (!r && x.id === sheetId) r = x; }); return r; }
  /* ----- Jahreszeiten -----
     Datum für Tests: ?datum=2026-04-10 an die Adresse hängen oder localStorage 'lieschen-datum' (wie js/winter.js). */
  var SEASONS = ['fruehling', 'sommer', 'herbst', 'winter'];
  var SEASON_MONTH = { fruehling: 2, sommer: 5, herbst: 8, winter: 11 };   // erster Monat (0 = Januar)
  function now() {
    var f = null;
    try { var m = /[?&]datum=(\d{4}-\d{2}-\d{2})/.exec(location.search); if (m) f = m[1]; } catch (e) {}
    if (!f) { try { f = localStorage.getItem('lieschen-datum'); } catch (e) {} }
    if (f && DATE_RE.test(f)) { var p = f.split('-'); var d = new Date(+p[0], +p[1] - 1, +p[2], 12); if (!isNaN(d)) return d; }
    return new Date();
  }
  // März–Mai Frühling, Juni–August Sommer, September–November Herbst, Dezember–Februar Winter
  function season(d) { var m = (d || now()).getMonth(); return SEASONS[Math.floor(((m + 10) % 12) / 3)]; }

  /* ----- Wochenkreis (docs/WOCHENKREIS.md) -----
     Jede Jahreszeit hat 13 Wochen. Woche n = floor(Tage seit Jahreszeitbeginn / 7) + 1, höchstens 13
     (die 13. Woche ist 7 bis 9 Tage lang). Gerechnet wird mit Kalendertagen (mittags), nicht mit Uhrzeiten. */
  var WEEKS = 13;
  function noon(y, m, d) { return new Date(y, m, d, 12); }
  function dayDiff(a, b) { return Math.round((Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) - Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) / 864e5); }
  function addDays(d, n) { return noon(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  // erster Tag der Jahreszeit, in der d liegt (Januar und Februar gehören zum Winter, der im Dezember davor begann)
  function seasonStart(d) {
    d = d || now();
    var se = season(d), y = d.getFullYear();
    if (se === 'winter' && d.getMonth() < 2) y--;
    return noon(y, SEASON_MONTH[se], 1);
  }
  // erster Tag der nächsten Jahreszeit
  function seasonNextStart(d) { var st = seasonStart(d); return noon(st.getFullYear(), st.getMonth() + 3, 1); }
  // Beginn der Woche n (1–13) in der Jahreszeit von d
  function weekStart(n, d) { return addDays(seasonStart(d), (Math.max(1, Math.min(WEEKS, n)) - 1) * 7); }
  // { season, week (1–13), start, end (erster und letzter Tag der Woche), daysLeft (Tage bis zur nächsten Woche, mindestens 1),
  //   day (Tag in der Jahreszeit ab 0), id (Wochenblatt, z. B. 'wk_wi04') }
  function week(d) {
    d = d || now();
    var st = seasonStart(d), next = seasonNextStart(d), day = Math.max(0, dayDiff(st, d));
    var n = Math.min(WEEKS, Math.floor(day / 7) + 1);
    var ws = addDays(st, (n - 1) * 7), we = n >= WEEKS ? addDays(next, -1) : addDays(ws, 6);
    var se = season(d);
    return { season: se, week: n, start: ws, end: we, daysLeft: Math.max(1, dayDiff(d, we) + 1), day: day, id: weekSheetId(se, n, d) };
  }
  // { season (die nächste), start, daysUntil (mindestens 1), weeksUntil (ganze Wochen), weeks, days (Rest-Tage),
  //   passed (vergangene Tage dieser Jahreszeit), total (Tage dieser Jahreszeit) }
  function nextSeason(d) {
    d = d || now();
    var st = seasonStart(d), next = seasonNextStart(d), left = Math.max(1, dayDiff(d, next));
    return { season: season(next), start: next, daysUntil: left, weeksUntil: Math.floor(left / 7), weeks: Math.floor(left / 7), days: left % 7,
      passed: Math.max(0, dayDiff(st, d)), total: dayDiff(st, next) };
  }
  var SEASON_SHORT = { fruehling: 'fr', sommer: 'so', herbst: 'he', winter: 'wi' };
  // Blatt-id der n-ten Woche; d (optional) sagt, um welches Jahr es geht
  function weekSheetId(se, n, d) {
    var nr = order(se, seasonYear(se, d))[n - 1] || n;
    return 'wk_' + SEASON_SHORT[se] + (nr < 10 ? '0' : '') + nr;
  }

  /* ----- Bewegliche Feste -----
     Fasching, Ostern und Pfingsten wandern mit dem Osterdatum. Ihre Wochenblätter (wk_wi11, wk_fr05, wk_fr12)
     wandern mit, die Nachbarn rücken auf. Wochen mit festem Datum (Lichtmess, Maibaum …) bleiben, wo sie sind.
     Die Blatt-ids ändern sich nie, also bleibt jeder Stempel bei seinem Blatt. */
  function easter(y) {
    var a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25),
      g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4,
      l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    return noon(y, Math.floor((h + l - 7 * m + 114) / 31) - 1, ((h + l - 7 * m + 114) % 31) + 1);
  }
  // Jahr, in dem die Jahreszeit se beginnt: die laufende, sonst die nächste
  function seasonYear(se, d) {
    d = d || now();
    if (season(d) === se) return seasonStart(d).getFullYear();
    var y = d.getFullYear();
    return noon(y, SEASON_MONTH[se], 1) < d ? y + 1 : y;
  }
  // Woche eines Festtags. Fällt er auf den ersten Tag einer Woche, gilt die Woche davor (sie bereitet das Fest vor).
  function festWeek(d, st) { var t = dayDiff(st, d); if (t % 7 === 0) t--; return Math.floor(t / 7) + 1; }
  function move(list, from, to) { var x = list.splice(from - 1, 1)[0]; list.splice(to - 1, 0, x); }
  var orders = {};
  // Blatt-Nummern in der Reihenfolge der Wochen 1–13
  function order(se, y) {
    var k = se + y; if (orders[k]) return orders[k];
    var o = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13], st = noon(y, SEASON_MONTH[se], 1), n;
    if (se === 'winter') {
      n = Math.max(10, Math.min(WEEKS, festWeek(addDays(easter(y + 1), -47), st)));   // Faschingsdienstag
      if (n === 10) { o[8] = 10; o[9] = 11; o[10] = 9; }       // sehr früh: Lichtmess eine Woche vor, Spinnstube danach
      else move(o, 11, n);
    } else if (se === 'fruehling') {
      n = festWeek(easter(y), st);
      if (n <= 4) { o[2] = 4; o[3] = 5; o[4] = 3; }            // früh: Tagundnachtgleiche in die 3. Woche (20. März)
      else move(o, 5, Math.min(8, n));                         // spätestens vor der Maibaum-Woche
      n = festWeek(addDays(easter(y), 49), st);
      move(o, 12, Math.max(11, Math.min(WEEKS, n)));           // im Juni: letzte Frühlingswoche, dann heißt es „Bald ist Pfingsten“
    }
    return (orders[k] = o);
  }
  // sheet.week der Wochenblätter richtet sich nach dem Jahr; Begrüßungen, die einen Tag nennen, passen sich an
  function setupWeeks() {
    var C = L.content, W = (C && C.wochen) || {};
    ((C && C.sheets) || []).forEach(function (sh) {
      var m = /^wk_(fr|so|he|wi)(\d\d)$/.exec(sh.id || '');
      if (!m || typeof sh.week !== 'number') return;
      Object.defineProperty(sh, 'week', { enumerable: true, configurable: true, get: function () { return order(sh.season, seasonYear(sh.season)).indexOf(+m[2]) + 1; } });
    });
    function gruss(id, passt, sonst) {
      var w = W[id]; if (!w || typeof w.gruss !== 'string') return;
      var normal = w.gruss, sh = sheetDef(id);
      Object.defineProperty(w, 'gruss', { enumerable: true, configurable: true, get: function () { return passt(sh.week, seasonYear(sh.season)) ? normal : sonst; } });
    }
    gruss('wk_wi10', function (n) { return n === 10; }, 'Bald ist Lichtmess. Wir ziehen Kerzen aus Bienenwachs, und die Tage sind schon spürbar länger.');
    gruss('wk_wi11', function (n, y) { return addDays(easter(y + 1), -52) < noon(y + 1, 2, 1); }, 'Bald ist Fasching. Wir basteln schon Masken, spielen Theater und treiben mit Trommeln den Winter aus.');
    gruss('wk_wi13', function (n) { return n === 13; }, 'Der Winter geht langsam zu Ende. Am Fenster keimt die Saat, und draußen rufen die ersten Vögel schon nach dem Frühling.');
    gruss('wk_fr12', function (n, y) { return addDays(easter(y), 49) < noon(y, 5, 1); }, 'Der Holunder blüht wie weiße Teller voller Sterne. Bald ist Pfingsten, und die Leute holen schon frisches Birkengrün ins Dorf.');
  }
  function isWeekSheet(sh) { return !!sh && typeof sh.week === 'number' && SEASONS.indexOf(sh.season) >= 0; }

  function placesOn(sheetId) { return L.content.places.filter(function (p) { return sheetOf(p) === sheetId; }); }
  function sheetDone(sheetId) { var pl = placesOn(sheetId); return pl.length > 0 && pl.every(isOpen); }
  function allOpen() { return !!get().settings.allOpen; }

  /* ----- Welche Blätter sind da? -----
     Sichtbar ist immer nur die aktuelle Jahreszeit (dazu Dorf und Tal). Blätter anderer Jahreszeiten ruhen,
     bis ihre Zeit kommt; ihr Fortschritt (Stempel, Kapitel) bleibt gespeichert.
     - Dorf: immer. Tal: wenn alle Orte im Dorf offen sind.
     - Wochenblatt (sheet.week): in seiner Jahreszeit, sobald seine Woche begonnen hat und das Dorf ganz offen ist.
       Vergangene Wochen bleiben zum Nachspielen offen. „Alle Orte offen“ öffnet alle Wochen dieser Jahreszeit.
     - Altes Jahreszeiten-Blatt (season ohne week): nur in seiner Jahreszeit; das erste (first), wenn das Dorf ganz
       offen ist, das zweite (after), wenn alle Orte des ersten offen sind. Die frühere Kette über die
       Jahreszeiten hinweg gibt es nicht mehr. */
  function inSeason(sh) { return !sh.season || sh.season === season(); }
  function sheetOpen(sheetId) {
    var sh = sheetDef(sheetId); if (!sh) return false;
    if (!inSeason(sh)) return false;
    if (isWeekSheet(sh)) {
      if (allOpen()) return true;
      return sh.week <= week().week && sheetDone('dorf');
    }
    if (allOpen()) return true;
    if (sh.season && sh.first) return sheetDone('dorf');
    if (!sh.after) return true;
    return placesOn(sh.after).every(isOpen);
  }
  // Vorschau: Wochenblätter der aktuellen Jahreszeit, deren Woche noch kommt. Liefert null oder { days, week, next }
  // (days = Tage bis zum Beginn, next = es ist die allernächste Woche).
  function sheetPreview(sheetId) {
    var sh = sheetDef(sheetId); if (!isWeekSheet(sh) || !inSeason(sh)) return null;
    var w = week();
    if (sh.week <= w.week) return null;
    return { days: Math.max(1, dayDiff(now(), weekStart(sh.week))), week: sh.week, next: sh.week === w.week + 1 };
  }
  // sichtbar = offen oder als Vorschau zu sehen (Blätter anderer Jahreszeiten sind es nie)
  function sheetVisible(sheetId) {
    var sh = sheetDef(sheetId); if (!sh || !inSeason(sh)) return false;
    return sheetOpen(sheetId) || !!sheetPreview(sheetId) || !isWeekSheet(sh);
  }
  // Wochenblätter einer Jahreszeit (ohne Angabe: der aktuellen), nach Woche sortiert
  function weekSheets(se) {
    se = se || season();
    return L.content.sheets.filter(function (x) { return isWeekSheet(x) && x.season === se; }).sort(function (a, b) { return a.week - b.week; });
  }
  // Blatt der laufenden Woche (auch wenn es noch zu ist) oder null, wenn es dafür keine Inhalte gibt
  function currentWeekSheet() {
    var w = week(), r = null;
    weekSheets(w.season).forEach(function (x) { if (x.week === w.week && placesOn(x.id).length) r = x; });
    return r;
  }
  // Blatt für die Startseite: die laufende Woche, sonst die jüngste offene Woche; null, wenn kein Wochenblatt offen ist
  function homeSheet() {
    var best = null;
    weekSheets().forEach(function (x) { if (sheetOpen(x.id) && placesOn(x.id).length && x.week <= week().week) best = x; });
    return best ? best.id : null;
  }

  // Freischalt-Stempel zählen auf dem Dorf-Blatt alle Stempel, auf weiteren Blättern nur die dortigen.
  function unlockCount(place) { return sheetOf(place) === 'dorf' ? totalStamps() : sheetStamps(sheetOf(place)); }
  function isOpen(place) {
    // Orte auf einem ruhenden Blatt (andere Jahreszeit, künftige Woche) sind zu – auch mit „alle Orte offen“
    if (sheetOf(place) !== 'dorf' && !sheetOpen(sheetOf(place))) return false;
    if (allOpen()) return true;
    return unlockCount(place) >= (place.unlock || 0);
  }
  function missingFor(place) { return Math.max(0, (place.unlock || 0) - unlockCount(place)); }
  // Ein gelesenes Kapitel bleibt immer offen (auch wenn sein Blatt gerade ruht): Gelesenes geht nie verloren.
  function chapterOpen(c) {
    if (!c) return false;
    if (get().readCh[c.id]) return true;
    var sh = c.sheet || 'dorf';
    if (sh === 'dorf') return totalStamps() >= (c.need || 0);
    return sheetOpen(sh) && sheetStamps(sh) >= (c.need || 0);
  }
  function chapterMissing(c) { return Math.max(0, (c.need || 0) - ((c.sheet || 'dorf') === 'dorf' ? totalStamps() : sheetStamps(c.sheet))); }
  function markRead(c) { var s = get(); if (!s.readCh[c.id]) { s.readCh[c.id] = today(); save(); } }
  function isRead(c) { return !!get().readCh[c.id]; }

  function stage() {
    var n = totalStamps(), st = 1;
    L.content.growth.forEach(function (g) { if (n >= g.need) st = g.stage; });
    return st;
  }
  function nextGrowth() {
    var n = totalStamps();
    for (var i = 0; i < L.content.growth.length; i++) { var g = L.content.growth[i]; if (n < g.need) return { gift: g.gift, missing: g.need - n }; }
    return null;
  }

  // Stufen-Vorschlag: nach einer leichten Runde eine Stufe höher, nach einer schweren eine tiefer
  function suggestLevel(placeId) {
    var list = get().stamps[placeId] || [];
    if (!list.length) return 1;
    var last = list[list.length - 1];
    var rate = last.total ? last.first / last.total : 0;
    if (rate >= 0.8 && last.lvl < 3) return last.lvl + 1;
    if (rate < 0.5 && last.lvl > 1) return last.lvl - 1;
    return last.lvl;
  }

  /* ----- Übungszeit heute ----- */
  function practiceToday() {
    var s = get(), t = today();
    if (s.practice.date !== t) { s.practice = { date: t, ms: 0, extraMin: 0 }; }
    return s.practice;
  }
  function addPractice(ms) { practiceToday().ms += ms; save(); }
  function timeUp() {
    var s = get(); if (!s.settings.limitMin) return false;
    var p = practiceToday();
    return p.ms >= (s.settings.limitMin + (p.extraMin || 0)) * 60000;
  }

  /* ----- Runde abschließen ----- */
  function finishRound(placeId, lvl, first, total) {
    var s = get();
    var before = { total: totalStamps(), stage: stage(),
      open: L.content.places.filter(isOpen).map(function (p) { return p.id; }),
      ch: L.content.story.filter(chapterOpen).map(function (c) { return c.id; }),
      sheets: L.content.sheets.filter(function (x) { return sheetOpen(x.id); }).map(function (x) { return x.id; }) };
    (s.stamps[placeId] = s.stamps[placeId] || []).push({ d: today(), lvl: lvl, first: first, total: total });
    s.lastLvl[placeId] = lvl;
    s.lastPlace = placeId;
    if (s.days.indexOf(today()) < 0) s.days.push(today());
    save();
    var after = { total: totalStamps(), stage: stage() };
    // Geht das Dorf ganz auf, öffnen sich alle bisherigen Wochen auf einmal: gemeldet wird nur die laufende Woche.
    var wNow = week().week;
    function quiet(sheetId) { var sh = sheetDef(sheetId); return isWeekSheet(sh) && sh.week !== wNow; }
    var newPlaces = s.settings.allOpen ? [] : L.content.places.filter(function (p) { return isOpen(p) && before.open.indexOf(p.id) < 0 && !quiet(sheetOf(p)); });
    var newChapters = L.content.story.filter(function (c) { return chapterOpen(c) && before.ch.indexOf(c.id) < 0 && !quiet(c.sheet || 'dorf'); });
    var newSheets = L.content.sheets.filter(function (x) { return sheetOpen(x.id) && before.sheets.indexOf(x.id) < 0 && !quiet(x.id) && placesOn(x.id).length > 0; });
    return { stageUp: after.stage > before.stage, stage: after.stage, newPlaces: newPlaces, newChapters: newChapters, newSheets: newSheets };
  }

  /* ----- Wiederholungskiste ----- */
  function boxAdd(key, data) {
    var b = get().box;
    if (!b[key]) b[key] = { type: data.type, place: data.place, label: data.label, item: data.item, errors: 0, good: 0 };
    b[key].errors++; b[key].good = 0;
    save();
  }
  function boxGood(key) {
    var b = get().box; if (!b[key]) return;
    b[key].good++;
    if (b[key].good >= 2) delete b[key];
    save();
  }
  function boxFor(placeId, type) {
    var b = get().box;
    return Object.keys(b).filter(function (k) { return b[k].place === placeId && (!type || b[k].type === type); }).map(function (k) { return { key: k, entry: b[k] }; });
  }

  L.store = {
    load: load, save: save, get: get, reset: reset, today: today,
    restoreFromIdb: restoreFromIdb, exportData: exportData, importData: importData, readBackup: readBackup,
    hasUndo: hasUndo, undoImport: undoImport, wasBroken: function () { return broken; }, persisted: false, saveFailed: false,
    sheetStamps: sheetStamps, sheetOpen: sheetOpen, sheetDef: sheetDef, missingFor: missingFor,
    chapterOpen: chapterOpen, chapterMissing: chapterMissing, markRead: markRead, isRead: isRead,
    totalStamps: totalStamps, stampsAt: stampsAt, isOpen: isOpen, stage: stage, nextGrowth: nextGrowth,
    suggestLevel: suggestLevel, practiceToday: practiceToday, addPractice: addPractice, timeUp: timeUp,
    finishRound: finishRound, boxAdd: boxAdd, boxGood: boxGood, boxFor: boxFor,
    season: season, seasons: SEASONS, now: now, sheetDone: sheetDone,
    // Wochenkreis
    easter: easter, week: week, nextSeason: nextSeason, weekStart: weekStart, seasonStart: seasonStart, weekSheetId: weekSheetId, isWeekSheet: isWeekSheet,
    weekSheets: weekSheets, currentWeekSheet: currentWeekSheet, homeSheet: homeSheet, sheetPreview: sheetPreview, sheetVisible: sheetVisible,
    placesOn: placesOn, askPersist: function () { persistAsked = false; persist(); }
  };
  setupWeeks();
})(window.L = window.L || {});
