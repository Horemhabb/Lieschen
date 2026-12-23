/* Lieschen – Start. */
(function (L) {
  'use strict';

  /* ----- Fehlerfang -----
     Ein unerwarteter Fehler soll nie eine weiße oder eingefrorene Seite hinterlassen: Es erscheint die ruhige
     Karte „Etwas hat geklemmt“ (js/ui.js, oops) mit dem Weg zurück zur Karte. Der Spielstand ist davon nicht
     berührt (er wird nach jeder Runde gespeichert). Nicht jeder Fehler ist einer von uns: Meldungen fremder
     Skripte, abgebrochene Töne oder ein Bild, das nicht lädt, lösen die Karte nicht aus. */
  var booted = false;
  function ours(err) {
    if (!err || typeof err !== 'object') return false;
    var n = err.name || '';
    // nur echte Programmfehler; DOMException (z. B. Ton ohne Berührung, abgebrochene Übertragung) gehört nicht dazu
    return n === 'TypeError' || n === 'ReferenceError' || n === 'RangeError' || n === 'SyntaxError' || n === 'Error' || n === 'URIError';
  }
  function trouble(err) {
    try { if (window.console) console.warn('Lieschen: etwas hat geklemmt –', err && (err.stack || err.message || err)); } catch (e) {}
    try {
      if (L.ui && L.ui.oops) { L.ui.oops(); return; }
    } catch (e) {}
    plainCard();
  }
  // Notfall-Karte ohne die Oberfläche (falls js/ui.js selbst nicht läuft)
  function plainCard() {
    try {
      if (document.querySelector('.klemm-back')) return;
      var d = document.createElement('div');
      d.className = 'klemm-back';
      d.innerHTML = '<div class="klemm" role="alertdialog"><h2>Etwas hat geklemmt</h2><p class="klemm-text">Das macht nichts. Deine Stempel und dein Buch sind gut aufgehoben.</p>' +
        '<div class="row"><button type="button" class="btn primary big">Neu anfangen</button></div></div>';
      document.body.appendChild(d);
      d.querySelector('button').addEventListener('click', function () { try { location.reload(); } catch (e) {} });
    } catch (e) {}
  }
  try {
    window.addEventListener('error', function (ev) {
      // Ladefehler von Bildern/Skripten kommen hier nicht an (sie steigen nicht auf); „Script error.“ stammt von fremden Seiten
      // Vor dem Start (ein Inhalts-Skript lädt nicht sauber) läuft die App ohne diese Datei weiter: keine Karte
      if (!booted || !ev || !ev.error || !ours(ev.error)) return;
      if (ev.filename && ev.filename.indexOf(location.origin) !== 0) return;
      trouble(ev.error);
    });
    window.addEventListener('unhandledrejection', function (ev) {
      if (!booted || !ev || !ours(ev.reason) || ev.reason.name === 'Error') return;   // nur eindeutige Programmfehler
      trouble(ev.reason);
    });
  } catch (e) {}

  function boot() {
    try { L.store.load(); } catch (e) { trouble(e); return; }
    var root = document.getElementById('app');
    var live = document.getElementById('live');
    if (!L.art || !L.ui || !L.content || !L.speech) { root.textContent = 'Lieschen konnte nicht geladen werden. Bitte die Seite neu laden.'; return; }
    // iOS gibt Ton und Sprache erst nach der ersten Berührung frei
    // WebKit zählt erst touchend/click als Nutzergeste (pointerdown reicht dort nicht immer).
    var evs = ['touchend', 'click', 'keydown'];
    function unlock() {
      try { L.speech.unlock(); } catch (e) {}
      // dauerhaften Speicher noch einmal erbitten: manche Browser sagen erst nach einer Berührung zu
      try { if (!L.store.persisted && L.store.askPersist) L.store.askPersist(); } catch (e) {}
      evs.forEach(function (n) { document.removeEventListener(n, unlock, true); });
    }
    evs.forEach(function (n) { document.addEventListener(n, unlock, true); });
    // Ist der Speicher leer, aber eine Sicherung in IndexedDB vorhanden, wird sie zuerst zurückgeholt.
    L.store.restoreFromIdb(function () {
      try { L.ui.start(root, live); booted = true; }
      catch (e) {
        // Die Karte ließ sich nicht zeichnen (z. B. ein fehlerhafter Inhalt): auf dem Dorf-Blatt noch einmal versuchen
        booted = true;
        try { if (window.console) console.warn(e); } catch (x) {}
        try { L.store.get().sheet = 'dorf'; L.ui.renderMap(false, 'dorf'); } catch (e2) { trouble(e2); }
      }
      try { registerWorker(); } catch (e) {}
      try { warmRecordings(); } catch (e) {}
      try { warmImages(); } catch (e) {}
    }, function () {
      // Die Sicherungskopie kam erst nach dem Start (langsames IndexedDB): Karte mit dem alten Stand zeigen
      try { if (!(L.ui._round && L.ui._round())) L.ui.start(root, live); } catch (e) {}
    });
  }

  // Bilder der laufenden Jahreszeit (Wochenblätter und ihre Orte) einmal im Hintergrund holen, damit sie auch
  // ohne Netz da sind. Der Service Worker hebt sie in einem eigenen Bilder-Speicher auf (bleibt bei Updates).
  // Andere Jahreszeiten werden nicht vorab geladen; ihre Bilder kommen, wenn ihre Zeit da ist.
  function warmImages() {
    if (!window.fetch || !('serviceWorker' in navigator) || navigator.onLine === false) return;
    if (!L.art || !L.store.weekSheets) return;
    var se = L.store.season(), w = L.store.week(), mark = 'lieschen-bilder-3', key = se + '-' + L.store.seasonStart().getFullYear();
    try { if (localStorage.getItem(mark) === key) return; } catch (e) {}
    var list = [], ort = L.art.wochenOrt || {}, sheets = L.art.sheets || {};
    function add(u) { if (typeof u === 'string' && u && !/^data:/.test(u) && list.indexOf(u) < 0) list.push(u); }
    function srcOf(html) { var m = /<img\b[^>]*\bsrc="([^"]+)"/i.exec(String(html || '')); return m ? m[1].replace(/&amp;/g, '&') : ''; }
    function sheetImg(id) { try { return sheets[id] && typeof sheets[id].background === 'function' ? srcOf(sheets[id].background()) : ''; } catch (e) { return ''; } }
    // zuerst die laufende Woche, dann die übrigen Wochen der Jahreszeit, zuletzt das erste Bild der nächsten Jahreszeit
    var ws = L.store.weekSheets(se).slice().sort(function (a, b) { return Math.abs(a.week - w.week) - Math.abs(b.week - w.week); });
    ws.forEach(function (sh) {
      add(sheetImg(sh.id));
      L.store.placesOn(sh.id).forEach(function (p) { add(ort[p.id]); });
    });
    add(sheetImg(L.store.weekSheetId(L.store.nextSeason().season, 1)));
    // Stoffe des Rahmens (css/lieschen3.css): Papier, Holz, Filz, Perlen und die Titelbilder der Jahreszeiten
    var tex = L.art.wochenTextur || {}, zeit = L.art.wochenZeit || {}, perle = L.art.wochenPerle || {};
    Object.keys(tex).forEach(function (k) { add(tex[k]); });
    add(zeit[se]); add(perle[se]); add(perle[L.store.nextSeason().season]);
    if (!list.length) return;
    var i = 0, failed = 0;
    function step() {
      if (navigator.onLine === false) return;
      if (i >= list.length) { if (!failed) { try { localStorage.setItem(mark, key); } catch (e) {} } return; }
      fetch(list[i++]).then(function (r) { if (!r || !r.ok) failed++; }, function () { failed++; }).then(function () { setTimeout(step, 250); });
    }
    setTimeout(step, 5000);
  }

  // Offline-Betrieb: nur auf der eigenen Seite (nicht in eingebetteten Vorschauen)
  // Aufnahmen nach und nach im Hintergrund laden, damit sie auch offline da sind (der Service Worker hebt sie auf)
  function warmRecordings() {
    var b = L.audioBank; if (!b || !b.files || !window.fetch) return;
    if (!('serviceWorker' in navigator) || navigator.onLine === false) return;
    var list = Object.keys(b.files).map(function (k) { return (b.base || '') + b.files[k]; })
      .filter(function (v, i, a) { return a.indexOf(v) === i; });
    var i = 0;
    function step() {
      if (i >= list.length || navigator.onLine === false) return;
      var u = list[i++];
      // schon aufgehoben? Dann nicht noch einmal lesen
      (window.caches ? caches.match(u) : Promise.resolve(null)).catch(function () { return null; }).then(function (hit) {
        if (hit) { setTimeout(step, 5); return; }
        fetch(u).catch(function () {}).then(function () { setTimeout(step, 150); });
      });
    }
    setTimeout(step, 8000);
  }

  function registerWorker() {
    try {
      if (!('serviceWorker' in navigator)) return;
      if (window.top !== window.self) return;
      if (location.protocol !== 'https:' && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
      var sw = navigator.serviceWorker;
      var hadController = !!sw.controller;   // beim allerersten Besuch nicht neu laden
      sw.register('sw.js').then(function (reg) {
        // Als Home-Bildschirm-App bleibt Lieschen oft tagelang offen: beim Zurückkehren nach Updates schauen
        var last = Date.now();
        document.addEventListener('visibilitychange', function () {
          if (document.visibilityState === 'visible' && Date.now() - last > 30 * 60000) { last = Date.now(); reg.update().catch(function () {}); }
        });
      }).catch(function () {});
      sw.addEventListener('controllerchange', function () {
        if (!hadController) { hadController = true; return; }
        reloadWhenIdle();
      });
    } catch (e) {}
  }
  // Neue Version: einmal neu laden, aber erst, wenn das Kind auf der Karte ist (nie mitten in einer Runde).
  var reloadTimer = null;
  function reloadWhenIdle() {
    if (reloadTimer) return;
    var guard = 'lieschen-reload';
    reloadTimer = setInterval(function () {
      // Schutz gegen Neulade-Schleifen: höchstens einmal pro Minute
      try { if (Date.now() - (+sessionStorage.getItem(guard) || 0) < 60000) return; } catch (e) {}
      var scr = document.querySelector('#app > .screen');
      var idle = scr && scr.classList.contains('home') && !document.querySelector('.modal-back');
      if (!idle || document.visibilityState !== 'visible') return;
      clearInterval(reloadTimer);
      try { sessionStorage.setItem(guard, String(Date.now())); } catch (e) {}
      try { L.store.save(); } catch (e) {}
      location.reload();
    }, 2000);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window.L = window.L || {});
