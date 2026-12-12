/* Lieschen – Start. */
(function (L) {
  'use strict';

  function boot() {
    L.store.load();
    var root = document.getElementById('app');
    var live = document.getElementById('live');
    if (!L.art || !L.ui) { root.textContent = 'Lieschen konnte nicht geladen werden.'; return; }
    // iOS gibt Ton und Sprache erst nach der ersten Berührung frei
    // WebKit zählt erst touchend/click als Nutzergeste (pointerdown reicht dort nicht immer).
    var evs = ['touchend', 'click', 'keydown'];
    function unlock() {
      try { L.speech.unlock(); } catch (e) {}
      evs.forEach(function (n) { document.removeEventListener(n, unlock, true); });
    }
    evs.forEach(function (n) { document.addEventListener(n, unlock, true); });
    // Ist der Speicher leer, aber eine Sicherung in IndexedDB vorhanden, wird sie zuerst zurückgeholt.
    L.store.restoreFromIdb(function () {
      L.ui.start(root, live);
      registerWorker();
      warmRecordings();
    });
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
      fetch(list[i++]).catch(function () {}).then(function () { setTimeout(step, 150); });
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
