/* Lieschen – Sprachausgabe und Töne.
 * Stimme: die eingebaute Sprachausgabe des Geräts (Web Speech API).
 * Alles läuft über L.speech, damit die Stimme später austauschbar ist
 * (z. B. vorproduzierte Aufnahmen oder Familienstimmen).
 */
(function (L) {
  'use strict';

  var synth = window.speechSynthesis || null;
  var supported = !!(synth && window.SpeechSynthesisUtterance);
  var voices = [];
  var token = 0; // jede neue Ausgabe bricht die alte ab

  function loadVoices() {
    if (!supported) return [];
    try { voices = synth.getVoices().filter(function (v) { return /^de(-|_|$)/i.test(v.lang); }); } catch (e) { voices = []; }
    return voices;
  }
  if (supported) {
    loadVoices();
    try { synth.addEventListener('voiceschanged', loadVoices); } catch (e) { synth.onvoiceschanged = loadVoices; }
  }

  function score(v) {
    var s = 0, n = v.name || '';
    if (/premium|enhanced|erweitert|neural|natural/i.test(n)) s += 4;
    if (/anna|petra|helena|marlene|vicki|katja|yannick|markus|sandy|shelley/i.test(n)) s += 1;
    if (v.localService) s += 2;     // offline nutzbar
    if (/de-DE/i.test(v.lang)) s += 1;
    return s;
  }

  function voice() {
    if (!voices.length) loadVoices();
    var want = L.store.get().settings.voice;
    if (want) { for (var i = 0; i < voices.length; i++) if (voices[i].name === want) return voices[i]; }
    return voices.slice().sort(function (a, b) { return score(b) - score(a); })[0] || null;
  }

  // Text für die Stimme etwas aufbereiten (Gänsefüßchen, „ie/ei“ als Laute)
  function prep(text) {
    return String(text)
      .replace(/\|/g, '')
      .replace(/[„“”"]/g, '')
      .replace(/\{name\}/g, function () { return (L.store.get().companion || {}).name || ''; });
  }

  function speakOne(text, rate, myToken) {
    return new Promise(function (resolve) {
      if (!supported || myToken !== token) return resolve();
      var u = new SpeechSynthesisUtterance(prep(text));
      var v = voice();
      if (v) u.voice = v;
      u.lang = (v && v.lang) || 'de-DE';
      u.rate = rate;
      u.pitch = 1.05;
      var done = false;
      var finish = function () { if (!done) { done = true; resolve(); } };
      u.onend = finish; u.onerror = finish;
      // Sicherheitsnetz, falls ein Browser onend verschluckt
      setTimeout(finish, 1200 + prep(text).length * 140 / rate);
      try { synth.speak(u); } catch (e) { finish(); }
    });
  }

  // Sagt einen Text. Gibt ein Promise zurück, das nach dem Sprechen erfüllt ist.
  function say(text, opts) {
    opts = opts || {};
    stop();
    var my = ++token;
    if (!supported || !text) return Promise.resolve();
    var rate = (opts.rate || L.store.get().settings.rate) * (opts.slower ? 0.8 : 1);
    return speakOne(text, rate, my);
  }

  // Sagt mehrere Teile mit Pausen (z. B. Silben: „Bie“ – „ne“)
  function sayParts(parts, gapMs, opts) {
    opts = opts || {};
    stop();
    var my = ++token;
    if (!supported) return Promise.resolve();
    var rate = (opts.rate || L.store.get().settings.rate) * 0.85;
    var p = Promise.resolve();
    parts.forEach(function (part, i) {
      p = p.then(function () { return speakOne(part, rate, my); })
           .then(function () { return i < parts.length - 1 ? wait(gapMs || 280) : null; });
    });
    return p;
  }

  // Liest Sätze nacheinander und meldet, welcher gerade dran ist (für Hervorhebung)
  function sayList(list, onIndex) {
    stop();
    var my = ++token;
    if (!supported) return Promise.resolve();
    var rate = L.store.get().settings.rate;
    var p = Promise.resolve();
    list.forEach(function (t, i) {
      p = p.then(function () { if (my !== token) return; if (onIndex) onIndex(i); return speakOne(t, rate, my); })
           .then(function () { return wait(180); });
    });
    return p.then(function () { if (my === token && onIndex) onIndex(-1); });
  }

  function stop() {
    token++;
    if (supported) { try { synth.cancel(); } catch (e) {} }
  }

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  /* ---------- Kurze Rückmelde-Töne (ohne Audiodateien) ---------- */
  var ctx = null;
  function audio() {
    if (!L.store.get().settings.sounds) return null;
    try {
      if (!ctx) { var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ctx = new AC(); }
      // iOS: nach Anruf/Hintergrund steht der Zustand auf 'interrupted' oder 'suspended'
      if (ctx.state !== 'running' && ctx.resume) { try { var pr = ctx.resume(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {} }
      return ctx;
    } catch (e) { return null; }
  }
  function tone(freq, start, dur, type, vol) {
    var c = audio(); if (!c) return;
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    var t = c.currentTime + (start || 0);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol || 0.12, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  var sound = {
    good: function () { tone(659, 0, 0.35); tone(988, 0.12, 0.5); },
    soft: function () { tone(330, 0, 0.3, 'triangle', 0.08); tone(294, 0.12, 0.35, 'triangle', 0.06); },
    tap: function () { tone(880, 0, 0.08, 'sine', 0.05); },
    stamp: function () {
      var c = audio(); if (!c) return;
      var len = Math.floor(c.sampleRate * 0.18), buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
      var src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
      f.type = 'lowpass'; f.frequency.value = 420; g.gain.value = 0.5;
      src.buffer = buf; src.connect(f); f.connect(g); g.connect(c.destination); src.start();
      tone(196, 0, 0.25, 'sine', 0.15);
    },
    unlock: function () { tone(523, 0, 0.4); tone(659, 0.14, 0.4); tone(784, 0.28, 0.6); }
  };

  // iOS braucht eine erste Ausgabe innerhalb einer Berührung
  function unlock() {
    audio();
    if (supported) { try { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; synth.speak(u); } catch (e) {} }
  }

  // App in den Hintergrund: Vorlesen beenden, sonst hängt iOS die Warteschlange an und liest später alles auf einmal
  try {
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') stop(); });
  } catch (e) {}

  L.speech = {
    get supported() { return supported; },
    voices: function () { return loadVoices(); }, voice: voice,
    say: say, sayParts: sayParts, sayList: sayList, stop: stop, wait: wait, unlock: unlock, sound: sound
  };
})(window.L = window.L || {});
