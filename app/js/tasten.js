/* Lieschen – die Lieschen-Tastatur.
 * Eine eigene große Tastatur für Briefe, Heft und Schreibspiele: ohne Autokorrektur, ohne Wortvorschläge,
 * ohne die Tastatur des Geräts. Geschrieben wird immer am Ende des Textes (kein Cursor zum Verschieben).
 *
 *   var f = L.tasten.feld(host, { wert, max, gross, zeilen, platz, fertig, chips, label, onChange(v), onFertig(v), onTaste(z) });
 *   f.get() · f.set(v) · f.zeige('a') (Taste leuchten lassen, '' = aus) · f.sperren(true) · f.weg()
 *
 *   gross:  nur Großbuchstaben (Geheimschrift), ohne Satzzeichen
 *   fertig: Beschriftung der Fertig-Taste ('' = keine)
 *   chips:  Wörter zum Antippen über der Tastatur; sie werden mit Leerzeichen angefügt
 *   onTaste(z): wird vor dem Einfügen gerufen; gibt sie false zurück, wird das Zeichen nicht geschrieben
 * Eine Tastatur am Gerät (Rechner) schreibt mit.
 */
(function (L) {
  'use strict';

  function esc(s) { return L.syl.esc(s); }
  function tap() { try { L.speech.sound.tap(); } catch (e) {} }

  var REIHEN = [
    ['q', 'w', 'e', 'r', 't', 'z', 'u', 'i', 'o', 'p', 'ü'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', 'ö', 'ä'],
    ['⇧', 'y', 'x', 'c', 'v', 'b', 'n', 'm', 'ß', '⌫']
  ];
  var ERLAUBT = /^[A-Za-zÄÖÜäöüß .,!?]$/;
  var aktiv = null;   // das Feld, das gerade die Tasten des Rechners bekommt

  function feld(host, o) {
    o = o || {};
    var max = o.max || 120, gross = !!o.gross, wert = '', shift = false, gesperrt = false, leuchte = '';
    var el = document.createElement('div');
    el.className = 'lt' + (gross ? ' lt-gross' : '') + (o.zeilen > 1 ? ' lt-mehr' : '');
    function taste(z) {
      var cls = 'lt-t', lab = z, aria = z;
      if (z === '⇧') { cls += ' lt-shift'; aria = 'Großschreiben'; }
      else if (z === '⌫') { cls += ' lt-weg'; aria = 'Löschen'; }
      return '<button type="button" class="' + cls + '" data-z="' + z + '" aria-label="' + aria + '">' + lab + '</button>';
    }
    var rows = REIHEN.map(function (r) {
      var keys = r.filter(function (z) { return !(gross && (z === '⇧' || z === 'ß')); });
      return '<div class="lt-reihe">' + keys.map(taste).join('') + '</div>';
    }).join('');
    var unten = '<div class="lt-reihe lt-unten">' +
      (gross ? '' : [',', '.', '?', '!'].map(function (z) { return '<button type="button" class="lt-t lt-zeichen" data-z="' + z + '" aria-label="' + ({ ',': 'Komma', '.': 'Punkt', '?': 'Fragezeichen', '!': 'Ausrufezeichen' })[z] + '">' + z + '</button>'; }).join('')) +
      '<button type="button" class="lt-t lt-leer" data-z=" " aria-label="Leertaste"><span aria-hidden="true">Leertaste</span></button>' +
      (o.fertig ? '<button type="button" class="lt-t lt-fertig" data-z="↵">' + esc(o.fertig) + '</button>' : '') + '</div>';
    el.innerHTML =
      '<div class="lt-feld" role="textbox" tabindex="0" aria-label="' + esc(o.label || 'Schreibfeld') + '" aria-multiline="' + (o.zeilen > 1) + '">' +
        '<span class="lt-text"></span><span class="lt-caret" aria-hidden="true"></span><span class="lt-platz" aria-hidden="true">' + esc(o.platz || '') + '</span></div>' +
      '<div class="lt-chips"></div>' +
      '<div class="lt-tasten" role="group" aria-label="Tastatur">' + rows + unten + '</div>';
    host.appendChild(el);
    var textEl = el.querySelector('.lt-text'), platzEl = el.querySelector('.lt-platz'), feldEl = el.querySelector('.lt-feld');
    var chipsEl = el.querySelector('.lt-chips');

    function satzAnfang() { return !gross && (wert === '' || /[.!?] $/.test(wert)); }
    function zeichne() {
      textEl.textContent = wert;
      platzEl.hidden = wert !== '';
      el.classList.toggle('lt-shift-an', shift);
      // am Satzanfang erinnert die Großschreib-Taste leise an den großen Buchstaben
      el.classList.toggle('lt-shift-tipp', satzAnfang() && !shift);
      [].forEach.call(el.querySelectorAll('.lt-t'), function (b) {
        var z = b.dataset.z;
        if (z.length === 1 && /[a-zäöü]/i.test(z) && z !== 'ß') b.textContent = (gross || shift) ? z.toUpperCase() : z.toLowerCase();
        b.classList.toggle('lt-leuchte', !!leuchte && (z.toLowerCase() === leuchte.toLowerCase() || (leuchte === ' ' && z === ' ')) );
      });
      if (leuchte && !gross) {
        var braucht = leuchte !== leuchte.toLowerCase() && !shift;
        var sb = el.querySelector('.lt-shift'); if (sb) sb.classList.toggle('lt-leuchte', braucht);
        if (braucht) [].forEach.call(el.querySelectorAll('.lt-t'), function (b) { if (b.dataset.z !== '⇧') b.classList.remove('lt-leuchte'); });
      }
    }
    function melde() { if (o.onChange) { try { o.onChange(wert); } catch (e) {} } }
    function schreibe(z) {
      if (gesperrt) return;
      if (z === '⇧') { shift = !shift; zeichne(); return; }
      if (z === '⌫') {
        if (o.onTaste && o.onTaste('⌫', wert) === false) return;
        if (wert) { wert = wert.slice(0, -1); zeichne(); melde(); }
        return;
      }
      if (z === '↵') { if (o.onFertig) o.onFertig(wert); return; }
      if (!ERLAUBT.test(z)) return;
      if (gross) { if (/[.,!?ß]/.test(z)) return; z = z.toUpperCase(); }
      else if (/[a-zäöü]/i.test(z) && z !== 'ß') z = shift ? z.toUpperCase() : z.toLowerCase();
      if (z === ' ' && (wert === '' || / $/.test(wert)) && !o.leerImmer) return;   // kein Leerzeichen am Anfang, keine doppelten
      if (wert.length >= max) return;
      if (o.onTaste && o.onTaste(z, wert) === false) return;
      wert += z; shift = false;
      zeichne(); melde();
    }
    el.querySelector('.lt-tasten').addEventListener('click', function (e) {
      var b = e.target.closest('.lt-t'); if (!b || b.disabled) return;
      tap(); schreibe(b.dataset.z);
    });
    function setChips(list) {
      chipsEl.innerHTML = (list || []).map(function (w) { return '<button type="button" class="lt-chip" data-w="' + esc(w) + '">' + esc(w) + '</button>'; }).join('');
      chipsEl.hidden = !(list && list.length);
    }
    chipsEl.addEventListener('click', function (e) {
      var b = e.target.closest('.lt-chip'); if (!b || gesperrt) return;
      var w = b.dataset.w, neu = wert;
      if (neu && !/ $/.test(neu)) neu += ' ';
      // am Satzanfang groß, mitten im Satz so, wie das Wort in der Liste steht
      if (satzAnfang() && /^[a-zäöü]/.test(w)) w = w.charAt(0).toUpperCase() + w.slice(1);
      neu += w;
      if (neu.length > max) return;
      tap(); wert = neu; shift = false; zeichne(); melde();
    });
    setChips(o.chips);
    feldEl.addEventListener('focus', function () { aktiv = api; });
    feldEl.addEventListener('click', function () { aktiv = api; });

    var api = {
      el: el,
      get: function () { return wert; },
      set: function (v) { wert = String(v == null ? '' : v).slice(0, max); shift = false; zeichne(); },
      zeige: function (z) { leuchte = z || ''; zeichne(); },
      chips: setChips,
      sperren: function (an) { gesperrt = !!an; el.classList.toggle('lt-zu', gesperrt); },
      taste: schreibe,
      weg: function () { if (aktiv === api) aktiv = null; if (el.parentNode) el.parentNode.removeChild(el); }
    };
    api.set(o.wert || '');
    aktiv = api;
    return api;
  }

  // Tastatur des Rechners: schreibt in das zuletzt benutzte Feld, solange es noch auf der Seite steht
  try {
    document.addEventListener('keydown', function (e) {
      if (!aktiv || !aktiv.el.isConnected) { aktiv = null; return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      var t = e.target;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
      if (document.querySelector('.modal-back') && !aktiv.el.closest('.modal-back')) return;
      if (e.key === 'Backspace') { aktiv.taste('⌫'); e.preventDefault(); return; }
      if (e.key === 'Enter') { if (t && t.tagName === 'BUTTON' && !t.classList.contains('lt-t')) return; aktiv.taste('↵'); e.preventDefault(); return; }
      if (e.key && e.key.length === 1 && ERLAUBT.test(e.key)) {
        if (e.key === ' ' && t && t.tagName === 'BUTTON' && !t.classList.contains('lt-t')) return;
        // der Rechner liefert den Buchstaben schon groß oder klein: direkt übernehmen
        var f = aktiv, z = e.key;
        if (/[A-ZÄÖÜ]/.test(z)) { f.taste('⇧'); if (!f.el.classList.contains('lt-shift-an')) f.taste('⇧'); }
        else if (f.el.classList.contains('lt-shift-an') && /[a-zäöüß]/.test(z)) f.taste('⇧');
        f.taste(z); e.preventDefault();
      }
    });
  } catch (e) {}

  L.tasten = { feld: feld };
})(window.L = window.L || {});
