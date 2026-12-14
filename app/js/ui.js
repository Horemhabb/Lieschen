/* Lieschen – Oberfläche: Bildschirme, Runde, Karte, Buch, Begleiter. */
(function (L) {
  'use strict';

  var root = null, live = null;
  var R = null;            // laufende Runde
  var greeted = false;     // Begrüßung einmal pro Sitzung vorlesen
  var sentenceHint = false;

  var S = function () { return L.store.get(); };
  var esc = function (s) { return L.syl.esc(s); };
  function icon(n) { return L.art && L.art.icon ? L.art.icon(n) : ''; }
  function rand(list) { return list[Math.floor(Math.random() * list.length)]; }
  function q(sel, el) { return (el || root).querySelector(sel); }
  function qa(sel, el) { return [].slice.call((el || root).querySelectorAll(sel)); }
  function cname() { return (S().companion || {}).name || 'Lieschen'; }
  function fill(t) { var n = cname(); return String(t).replace(/\{name\}/g, function () { return n; }); }
  function companionSvg(stage, mood) {
    var c = S().companion;
    if (!c || !L.art || !L.art.companion) return '';
    var svg = L.art.companion(c.kind, c.color, stage || L.store.stage(), { mood: mood || 'happy' });
    // companionWear(kind, stage) -> SVG-Teil im Koordinatensystem des Begleiters (z. B. Jahreszeiten-Kleidung)
    var wear = hook('companionWear', c.kind, stage || L.store.stage()).join('');
    if (wear && L.art.muteAll) wear = L.art.muteAll(wear);   // Kleidung in denselben Pflanzenfarben
    return wear ? svg.replace(/<\/svg>\s*$/, wear + '</svg>') : svg;
  }
  var COLORS_BASE = { krapp: 'var(--krapp)', wiese: 'var(--wiese-dunkel)', sonne: 'var(--sonne-dunkel)', erde: 'var(--erde)', indigo: 'var(--indigo)', lavendel: 'var(--lavendel, #8a7cb0)' };
  // unbekannte Farbnamen (neue Orte) werden direkt als CSS-Farbe benutzt
  // (Hex-Farben werden wie alle Bilder zu Pflanzenfarben gedämpft)
  function muteCol(k) { return typeof k === 'string' && /^#[0-9a-fA-F]{6}$/.test(k) && L.art && L.art.mute ? L.art.mute(k) : k; }
  var COLORS = typeof Proxy === 'function' ? new Proxy(COLORS_BASE, { get: function (o, k) { return o[k] || muteCol(k); } }) : COLORS_BASE;

  /* ---------- Erweiterungen (Winter, Jahreszeiten …) ----------
     Eine Erweiterung legt ein Objekt in L.ext ab. Mögliche Methoden:
       mapOverlay(sheetId) -> SVG/HTML über dem Kartenhintergrund (viewBox 1000×1500)
       mapExtras(sheetId)  -> HTML-Elemente auf der Karte (absolut, Prozent-Positionen)
       afterMap(screenEl, sheetId)
       greeting(sheetId)   -> eigener Begrüßungssatz (der erste gewinnt)
       suggest(openPlaces) -> id eines Orts, der vorgeschlagen werden soll (Epoche)
       outdoor(place)      -> Liste zusätzlicher Draußen-Aufträge
       endCards(place, res)-> HTML-Karten fürs Rundenende; afterEnd(screenEl)
       bookParts()         -> zusätzliche Buch-Abschnitte [{title, html}] */
  function hook(name) {
    var args = [].slice.call(arguments, 1), out = [];
    (L.ext || []).forEach(function (x) {
      if (x && typeof x[name] === 'function') {
        try { var r = x[name].apply(x, args); if (r !== undefined && r !== null && r !== '') out.push(r); } catch (e) { if (window.console) console.error(e); }
      }
    });
    return out;
  }
  var FALLBACK_POINTS = { hof: [500, 1330], garten: [300, 1080], muehle: [680, 820], werkstatt: [330, 560], wald: [620, 280] };

  /* ---------- Grundgerüst ---------- */
  function screen(cls, html) {
    L.speech.stop();
    closeModal();
    root.innerHTML = '<section class="screen ' + cls + '">' + html + '</section>';
    window.scrollTo(0, 0);
    var el = root.firstElementChild;
    var hd = el.querySelector('h1');
    if (hd) { hd.setAttribute('tabindex', '-1'); try { hd.focus({ preventScroll: true }); } catch (e) {} }
    return el;
  }
  function announce(t) { if (!live) return; live.textContent = ''; setTimeout(function () { live.textContent = t; }, 40); }

  /* ---------- Dialoge (ohne alert/confirm) ---------- */
  var modalEl = null;
  function modal(html, cls) {
    closeModal();
    modalEl = document.createElement('div');
    modalEl.className = 'modal-back';
    modalEl.innerHTML = '<div class="modal ' + (cls || '') + '" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(modalEl);
    var dlg = modalEl.firstElementChild, hd = dlg.querySelector('h2, .modal-text');
    if (hd) { hd.id = hd.id || 'modal-titel'; dlg.setAttribute('aria-labelledby', hd.id); }
    modalReturn = document.activeElement;
    var f = modalEl.querySelector('input, button'); if (f) setTimeout(function () { try { f.focus(); } catch (e) {} }, 30);
    // Tastatur: Esc schließt (wie „Abbrechen“), Tab bleibt im Dialog
    modalEl.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var no = modalEl.querySelector('[data-a="no"], .close-m');
        if (no) no.click(); else closeModal();
        e.preventDefault(); return;
      }
      if (e.key !== 'Tab') return;
      var list = [].slice.call(modalEl.querySelectorAll('button, input, select, textarea, [href]')).filter(function (x) { return !x.disabled && x.offsetParent !== null; });
      if (!list.length) return;
      var first = list[0], last = list[list.length - 1];
      if (e.shiftKey && document.activeElement === first) { last.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === last) { first.focus(); e.preventDefault(); }
    });
    return modalEl.firstElementChild;
  }
  var modalReturn = null;
  function closeModal() {
    if (!modalEl) return;
    modalEl.remove(); modalEl = null;
    var r = modalReturn; modalReturn = null;
    if (r && r.isConnected && r.focus) { try { r.focus({ preventScroll: true }); } catch (e) {} }
  }

  function confirmBox(text, yes, no) {
    return new Promise(function (resolve) {
      var m = modal('<p class="modal-text">' + esc(text) + '</p><div class="row">' +
        '<button type="button" class="btn soft" data-a="no">' + esc(no || 'Abbrechen') + '</button>' +
        '<button type="button" class="btn primary" data-a="yes">' + esc(yes || 'Ja') + '</button></div>');
      m.addEventListener('click', function (e) {
        var b = e.target.closest('[data-a]'); if (!b) return;
        closeModal(); resolve(b.dataset.a === 'yes');
      });
    });
  }

  // Elternschranke: eine Rechenaufgabe, die Grundschulkinder meist noch nicht im Kopf lösen
  function gate() {
    return new Promise(function (resolve) {
      var a = 12 + Math.floor(Math.random() * 8), b = 3 + Math.floor(Math.random() * 7);
      var m = modal(
        '<h2>Für Erwachsene</h2><p class="modal-text">Wie viel ist ' + a + ' × ' + b + '?</p>' +
        '<form class="gate"><input id="gate-in" type="text" inputmode="numeric" autocomplete="off" aria-label="Ergebnis">' +
        '<p class="gate-msg" aria-live="polite"></p>' +
        '<div class="row"><button type="button" class="btn soft" data-a="no">Abbrechen</button><button type="submit" class="btn primary">Weiter</button></div></form>');
      var form = m.querySelector('form');
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (+m.querySelector('#gate-in').value === a * b) { closeModal(); resolve(true); }
        else { m.querySelector('.gate-msg').textContent = 'Das stimmt leider nicht.'; }
      });
      m.querySelector('[data-a="no"]').addEventListener('click', function () { closeModal(); resolve(false); });
    });
  }

  /* ---------- Vorlesen mit Hilfe-Stufen ----------
     Wort: 1. Tippen zeigt die Silben, 2. liest die Silben einzeln, 3. liest das ganze Wort.
     Satz: 1. Tippen färbt die Silben, 2. liest den Satz langsam vor.
     Ist die Silbenhilfe schon an, fällt die erste Stufe weg. */
  function sylMode() { return S().settings.syl; }
  function isSylOn(el) { return !!el.closest('.syl-on') || el.classList.contains('syl-show'); }

  function ear(el, text) {
    if (!el) { if (text) L.speech.say(text); return; }
    if (el.dataset.taps === undefined) el.dataset.skip = (isSylOn(el) || sylMode() === 'aus') ? '1' : '0';
    var n = (+el.dataset.taps || 0) + 1; el.dataset.taps = n;
    var stage = n + (+el.dataset.skip);
    var showSyl = sylMode() !== 'aus';
    if (el.classList.contains('w')) {
      var word = el.dataset.w || el.textContent;
      var parts = (el.dataset.syl || word).split('|');
      if (parts.length < 2) { L.speech.say(word); return; }
      if (stage === 1) { el.classList.add('syl-show'); L.speech.sound.tap(); return; }
      if (stage === 2) { if (showSyl) el.classList.add('syl-show'); L.speech.sayParts(parts, 380); return; }
      L.speech.say(word);
    } else {
      if (stage === 1) {
        el.classList.add('syl-on'); L.speech.sound.tap();
        if (!sentenceHint) { sentenceHint = true; L.speech.say('Lies es erst selbst. Wenn du noch einmal drückst, lese ich vor.'); }
        return;
      }
      L.speech.say(text || el.textContent, { slower: true });
    }
  }
  function bindWords(container) {
    container.addEventListener('click', function (e) {
      var w = e.target.closest('.w');
      if (!w || !container.contains(w) || w.closest('button')) return;
      ear(w);
    });
  }

  /* ======================================================================
     Erster Start: Begleiter wählen
     ====================================================================== */
  function onboarding() {
    var pick = { kind: null, color: null, name: '' };
    var el = screen('onboard', '<div class="onb-center">' +
      '<div class="onb-art">' + (L.art && L.art.appIcon ? L.art.appIcon() : '') + '</div>' +
      '<h1 class="title-big">Lieschen</h1>' +
      '<p class="lead">Hallo! Hier wartet ein kleiner Begleiter auf dich. Er wandert mit dir über den Hühnerhof, durch den Garten, zur Mühle, in die Werkstätten und in den Wald.</p>' +
      '<button type="button" class="btn primary big start">Los geht’s</button></div>');
    q('.start').addEventListener('click', function () { L.speech.unlock(); stepKind(); });

    function stepKind() {
      screen('onboard', '<h1>Wer soll dich begleiten?</h1><p class="lead">Es ist noch klein. Es wächst, wenn du liest.</p>' +
        '<div class="choose">' + L.art.companionKinds.map(function (k) {
          return '<button type="button" class="choice" data-k="' + k.id + '"><span class="choice-art">' + L.art.companion(k.id, L.art.companionColors[k.id][0], 2, {}) + '</span><span class="choice-l">' + esc(k.label) + '</span></button>';
        }).join('') + '</div>');
      L.speech.say('Wer soll dich begleiten?');
      qa('.choice').forEach(function (b) {
        b.addEventListener('click', function () { pick.kind = b.dataset.k; L.speech.say(b.textContent); stepColor(); });
      });
    }
    function stepColor() {
      var cols = L.art.companionColors[pick.kind];
      screen('onboard', '<h1>Welche Farbe gefällt dir?</h1>' +
        '<div class="choose">' + cols.map(function (c) {
          return '<button type="button" class="choice" data-c="' + c + '" aria-label="Farbe"><span class="choice-art">' + L.art.companion(pick.kind, c, 2, {}) + '</span><span class="swatch" style="background:' + muteCol(c) + '"></span></button>';
        }).join('') + '</div><button type="button" class="btn soft back">' + icon('zurueck') + '<span>Zurück</span></button>');
      L.speech.say('Welche Farbe gefällt dir?');
      qa('.choice').forEach(function (b) { b.addEventListener('click', function () { pick.color = b.dataset.c; stepName(); }); });
      q('.back').addEventListener('click', stepKind);
    }
    function stepName() {
      screen('onboard', '<div class="name-step"><div class="name-art">' + L.art.companion(pick.kind, pick.color, 2, {}) + '</div>' +
        '<div><h1>Wie soll es heißen?</h1>' +
        '<form class="name-form"><input id="name-in" type="text" maxlength="16" autocomplete="off" autocapitalize="words" placeholder="Name" aria-label="Name des Begleiters">' +
        '<div class="ideas">' + L.content.nameIdeas.map(function (n) { return '<button type="button" class="chip-btn" data-n="' + esc(n) + '">' + esc(n) + '</button>'; }).join('') + '</div>' +
        '<div class="row"><button type="button" class="btn soft back">' + icon('zurueck') + '<span>Zurück</span></button>' +
        '<button type="submit" class="btn primary">Fertig</button></div></form></div></div>');
      L.speech.say('Wie soll es heißen? Du kannst dir einen Namen ausdenken.');
      var inp = q('#name-in');
      qa('.chip-btn').forEach(function (b) { b.addEventListener('click', function () { inp.value = b.dataset.n; L.speech.say(b.dataset.n); }); });
      q('.back').addEventListener('click', stepColor);
      q('.name-form').addEventListener('submit', function (e) {
        e.preventDefault();
        var name = inp.value.trim();
        if (!name) { inp.focus(); L.speech.say('Wie soll es heißen?'); return; }
        S().companion = { kind: pick.kind, color: pick.color, name: name.slice(0, 16) };
        L.store.save();
        L.speech.sound.unlock();
        renderMap(true);
      });
    }
  }

  /* ======================================================================
     Lese-Landkarte
     ====================================================================== */
  function suggestedPlace(sheetId) {
    var open = L.content.places.filter(function (p) { return L.store.isOpen(p) && (!sheetId || (p.sheet || 'dorf') === sheetId); });
    if (!open.length) open = L.content.places.filter(L.store.isOpen);
    var pref = hook('suggest', open)[0];
    if (pref) { var pp = L.content.place(pref); if (pp && open.indexOf(pp) >= 0) return pp; }
    var best = open[0];
    open.forEach(function (p) {
      var n = L.store.stampsAt(p.id), bn = L.store.stampsAt(best.id);
      if (n < bn || (n === bn && p.unlock > best.unlock)) best = p;
    });
    return best;
  }
  function unreadList() { return L.content.story.filter(function (c) { return L.store.chapterOpen(c) && !L.store.isRead(c); }); }
  function unreadChapters() { return unreadList().length; }

  function sheetById(id) { var r = null; L.content.sheets.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function placesOnSheet(id) { return L.content.places.filter(function (p) { return (p.sheet || 'dorf') === id; }); }
  // Bild eines Kartenblatts: eigene Kunst (L.art.sheets), sonst ein Aquarell-Ersatz in der Blattfarbe/Jahreszeit
  // mit automatisch verteilten Punkten. Fehlt einem Ort ein Punkt, kommt er aus dem Ersatz.
  function sheetArtFor(sheetId, places) {
    var own = L.art && L.art.sheets && L.art.sheets[sheetId];
    if (sheetId === 'dorf' && !own) own = { points: (L.art && L.art.mapPoints) || FALLBACK_POINTS, pathD: L.art && L.art.mapPathD, background: L.art && L.art.mapBackground };
    var ids = places.slice().sort(function (a, b) { return (a.unlock || 0) - (b.unlock || 0); }).map(function (p) { return p.id; });
    var fb = L.art && L.art.sheetFallback ? L.art.sheetFallback(sheetById(sheetId), ids) : null;
    if (!own) return fb || { points: {}, pathD: '', background: null };
    var pts = own.points || {};
    if (fb && ids.some(function (pid) { return !pts[pid]; })) {
      var merged = {}; Object.keys(fb.points).forEach(function (k) { merged[k] = pts[k] || fb.points[k]; });
      return { points: merged, pathD: own.pathD, background: own.background || fb.background };
    }
    return own.background ? own : { points: pts, pathD: own.pathD || (fb && fb.pathD), background: fb && fb.background };
  }

  function renderMap(first, sheetId) {
    var s = S(), total = L.store.totalStamps();
    if (sheetId) { s.sheet = sheetId; L.store.save(); }
    sheetId = s.sheet || 'dorf';
    if (!sheetById(sheetId) || !L.store.sheetOpen(sheetId) || !placesOnSheet(sheetId).length) sheetId = 'dorf';
    var places = placesOnSheet(sheetId);
    var sheetArt = sheetArtFor(sheetId, places);
    var pts = sheetArt.points;
    var curSheet = sheetById(sheetId) || { id: 'dorf', name: 'Das Dorf' };
    var sug = suggestedPlace(sheetId);
    var openCount = places.filter(L.store.isOpen).length;
    var walked = places.length > 1 ? Math.round((openCount - 1) / (places.length - 1) * 100) : 100;
    var showRad = L.content.sheets.length > 1;
    var unread = unreadChapters();
    var greeting = first ? 'Hallo! Ich bin ' + cname() + '. Komm, wir gehen zuerst ' + sug.to + '.'
      : (unread ? 'In deinem Buch wartet ein neues Kapitel. Oder gehen wir ' + sug.to + '?'
        : 'Schön, dass du da bist. Wie wäre es mit ' + sug.dat + '?');

    var pin = function (p) {
      var open = L.store.isOpen(p), pt = pts[p.id] || FALLBACK_POINTS[p.id] || [500, 750], n = L.store.stampsAt(p.id);
      return '<button type="button" class="pin' + (open ? '' : ' locked') + (p.id === sug.id ? ' suggest' : '') + '" data-id="' + p.id + '" ' +
        'style="left:' + (pt[0] / 10) + '%;top:' + (pt[1] / 15) + '%" aria-label="' + esc(p.name) + (open ? '' : ', noch geschlossen') + '">' +
        '<span class="pin-art">' + (L.art ? L.art.place(p.id) : '') + '</span>' +
        '<span class="pin-name">' + esc(p.name) + '</span>' +
        (open ? (n ? '<span class="pin-stamps" style="color:' + COLORS[p.color] + '">' + icon('stempel') + '<b>' + n + '</b></span>' : '')
          : '<span class="pin-lock">' + icon('schloss') + '<span>bald</span></span>') +
        '</button>';
    };
    var lastP = L.content.place(s.lastPlace);
    var here = (lastP && (lastP.sheet || 'dorf') === sheetId && pts[s.lastPlace]) || pts[places[0].id] || FALLBACK_POINTS[places[0].id] || [500, 1330];
    var greet2 = hook('greeting', sheetId)[0];
    if (greet2 && !first) greeting = greet2;

    screen('home', '<header class="topbar">' +
        '<h1 class="brand">Lieschen</h1>' +
        '<div class="chips"><span class="chip" title="Lesetage">' + icon('sonne') + '<b>' + s.days.length + '</b><span class="chip-l">' + (s.days.length === 1 ? 'Lesetag' : 'Lesetage') + '</span></span>' +
        '<span class="chip" title="Stempel">' + icon('stempel') + '<b>' + total + '</b><span class="chip-l">Stempel</span></span></div>' +
        '<div class="top-actions"><button type="button" class="icon-btn book-btn" aria-label="Mein Buch">' + icon('buch') + (unread ? '<span class="dot-new" aria-hidden="true"></span>' : '') + '</button>' +
        '<button type="button" class="icon-btn adult" aria-label="Für Erwachsene">' + icon('schloss') + '</button></div>' +
      '</header>' +
      '<div class="home-grid">' +
        '<aside class="greet">' +
          '<button type="button" class="greet-av" aria-label="' + esc(cname()) + ' antippen">' + companionSvg() + '</button>' +
          '<div class="greet-bubble"><p>' + esc(greeting) + '</p>' +
          '<div class="greet-actions"><button type="button" class="btn primary go-sug">' + esc(sug.name) + '</button>' +
          (unread ? '<button type="button" class="btn soft go-book">' + icon('buch') + '<span>Weiterlesen</span></button>' : '') + '</div></div>' +
        '</aside>' +
        '<div class="map-wrap">' +
          (showRad ? '<nav class="sheet-nav" aria-label="Kartenblätter"><button type="button" class="rad-btn" aria-haspopup="dialog" aria-label="Jahresrad öffnen. Jetzt: ' + esc(curSheet.name) + '">' +
            '<span class="rad-btn-icon">' + (L.art && L.art.wheelMini ? L.art.wheelMini(L.store.season ? L.store.season() : '') : '') + '</span>' +
            '<span class="rad-btn-name">' + esc(curSheet.name) + '</span><span class="rad-btn-more" aria-hidden="true">' + icon('karte') + '</span></button></nav>' : '') +
          '<div class="map map-' + sheetId + (curSheet.season ? ' map-zeit-' + curSheet.season : '') + (sheetArt.auto ? ' map-auto' : '') + '"' + (curSheet.color && /^#[0-9a-fA-F]{6}$/.test(curSheet.color) ? ' style="--blattfarbe:' + muteCol(curSheet.color) + '"' : '') + '>' +
          '<div class="map-bg">' + (sheetArt.background ? sheetArt.background() : '') + '</div>' +
          hook('mapOverlay', sheetId).map(function (h) { return '<div class="map-season" aria-hidden="true">' + h + '</div>'; }).join('') +
          (sheetArt.pathD ? '<svg class="map-walk" viewBox="0 0 1000 1500" aria-hidden="true" preserveAspectRatio="none"><path d="' + sheetArt.pathD + '" pathLength="100" style="stroke-dasharray:' + walked + ' 100"/></svg>' : '') +
          places.map(pin).join('') +
          hook('mapExtras', sheetId).join('') +
          '<button type="button" class="map-companion" style="left:' + (here[0] / 10 > 35 ? here[0] / 10 - 29 : here[0] / 10 + 14) + '%;top:' + (here[1] / 15 - 8) + '%" aria-label="' + esc(cname()) + '">' + companionSvg() + '</button>' +
        '</div></div>' +
      '</div>');

    qa('.pin').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = L.content.place(b.dataset.id);
        if (!L.store.isOpen(p)) {
          // ohne Zähler (Stempel-Countdown); Stempel zählen nur auf dem eigenen Kartenblatt
          var where = (p.sheet || 'dorf') === 'dorf' ? 'im Dorf' : (p.sheet === 'tal' ? 'im Tal' : 'auf diesem Blatt');
          L.speech.say(p.name + ' ist noch zu. Lies weiter ' + where + ', dann öffnet sich der Weg dorthin.');
          b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
          return;
        }
        renderPlace(p.id);
      });
    });
    q('.go-sug').addEventListener('click', function () { renderPlace(sug.id); });
    var gb = q('.go-book'); if (gb) gb.addEventListener('click', function () { var u = unreadList()[0]; openChapter(u ? L.content.story.indexOf(u) : 0); });
    var rb = q('.rad-btn'); if (rb) rb.addEventListener('click', function () { L.speech.sound.tap(); yearWheel(sheetId); });
    q('.book-btn').addEventListener('click', renderBook);
    q('.adult').addEventListener('click', function () { gate().then(function (ok) { if (ok) L.parents.open(); }); });
    q('.greet-av').addEventListener('click', companionModal);
    q('.map-companion').addEventListener('click', companionModal);
    hook('afterMap', root.firstElementChild, sheetId);
    if (!greeted || first) { greeted = true; L.speech.say(greeting); }
  }

  /* ---------- Jahresrad: Kartenblätter wählen ----------
     Vier Viertel für die Jahreszeiten (je bis zu zwei Blätter), Dorf und Tal in der Mitte.
     Die aktuelle Jahreszeit leuchtet ruhig. Geschlossene Blätter sind zart sichtbar, aber gesperrt. */
  function yearWheel(curId) {
    var season = L.store.season ? L.store.season() : '';
    var G = (L.art && L.art.wheelGeo) || { r0: 98, r1: 174, quarters: { fruehling: [180, 270], sommer: [270, 360], herbst: [0, 90], winter: [90, 180] } };
    var labels = { fruehling: 'Frühling', sommer: 'Sommer', herbst: 'Herbst', winter: 'Winter' };
    var btn = function (x, cls, style) {
      var open = L.store.sheetOpen(x.id), on = x.id === curId;
      return '<button type="button" class="rad-sheet ' + cls + (open ? '' : ' locked') + (on ? ' on' : '') + '" data-s="' + esc(x.id) + '"' + (style ? ' style="' + style + '"' : '') +
        (open ? '' : ' aria-disabled="true"') + (on ? ' aria-current="true"' : '') +
        ' aria-label="' + esc(x.name) + (x.season ? ', ' + labels[x.season] : '') + (open ? '' : ', noch geschlossen') + (on ? ', hier bist du' : '') + '">' +
        (open ? '' : '<span class="rad-lock" aria-hidden="true">' + icon('schloss') + '</span>') + '<span class="rad-sheet-name">' + esc(x.name) + '</span></button>';
    };
    var center = L.content.sheets.filter(function (x) { return !x.season; });
    var ring = '';
    Object.keys(labels).forEach(function (sn) {
      var list = L.content.sheets.filter(function (x) { return x.season === sn; });
      list.sort(function (a, b) { return (a.first ? 0 : 1) - (b.first ? 0 : 1); });
      var q2 = G.quarters[sn], mid = (q2[0] + q2[1]) / 2, rr = (G.r0 + G.r1) / 2 + 2;
      list.slice(0, 2).forEach(function (x, i) {
        var ang = list.length > 1 ? mid + (i ? 21 : -21) : mid, a = ang * Math.PI / 180;
        var px = (200 + rr * Math.cos(a)) / 4, py = (200 + rr * Math.sin(a)) / 4;
        ring += btn(x, 'rad-ring rad-' + sn + (sn === season ? ' rad-now' : ''), 'left:' + px.toFixed(2) + '%;top:' + py.toFixed(2) + '%');
      });
    });
    var m = modal('<h2 class="rad-title">Das Jahresrad</h2>' +
      '<div class="rad" role="group" aria-label="Kartenblätter im Jahreskreis">' +
        '<div class="rad-art" aria-hidden="true">' + (L.art && L.art.wheel ? L.art.wheel(season) : '') + '</div>' +
        '<div class="rad-center">' + center.map(function (x) { return btn(x, 'rad-mid', ''); }).join('') + '</div>' +
        ring +
      '</div>' +
      '<p class="rad-hint">' + (season ? 'Jetzt ist ' + labels[season] + '.' : '') + '</p>' +
      '<div class="row"><button type="button" class="btn soft close-m">Schließen</button></div>', 'rad-modal');
    m.addEventListener('click', function (e) {
      var b = e.target.closest('.rad-sheet');
      if (b) {
        if (b.classList.contains('locked')) {
          L.speech.say('Dieses Blatt öffnet sich später im Jahr. Lies einfach weiter.');
          b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
          return;
        }
        L.speech.sound.tap(); closeModal(); renderMap(false, b.dataset.s);
        return;
      }
      if (e.target.closest('.close-m')) closeModal();
    });
  }

  /* ======================================================================
     Ort: Stufe wählen, Stempelkarte, losgehen
     ====================================================================== */
  function renderPlace(id) {
    var p = L.content.place(id), sug = L.store.suggestLevel(id);
    var list = S().stamps[id] || [];
    var chosen = S().lastLvl[id] ? sug : 1;
    var slots = Math.max(10, Math.ceil((list.length + 1) / 5) * 5);
    var labels = ['leicht', 'mittel', 'für Profis'];
    var el = screen('place', '<header class="sub-head"><button type="button" class="btn soft back">' + icon('karte') + '<span>Karte</span></button></header>' +
      '<div class="place-grid">' +
        '<div class="place-art">' + (L.art ? L.art.place(id) : '') + '</div>' +
        '<div class="place-info">' +
          '<h1>' + esc(p.name) + '</h1>' +
          '<div class="intro-row"><p class="intro">' + L.syl.textHtml(p.intro) + '</p><button type="button" class="ear-mini" aria-label="Vorlesen">' + icon('ohr') + '</button></div>' +
          '<div class="levels" role="radiogroup" aria-label="Stufe">' + [1, 2, 3].map(function (l) {
            return '<button type="button" class="level' + (l === chosen ? ' on' : '') + '" role="radio" aria-checked="' + (l === chosen) + '" data-l="' + l + '">' +
              '<span class="stars">' + stars(l) + '</span><span class="level-l">' + labels[l - 1] + '</span>' +
              (l === sug && list.length ? '<span class="level-tip">Vorschlag</span>' : '') + '</button>';
          }).join('') + '</div>' +
          '<button type="button" class="btn primary big go">' + icon('play') + '<span>Los geht’s</span></button>' +
        '</div>' +
      '</div>' +
      '<section class="stampcard" aria-label="Stempelkarte"><h2>Meine Stempel hier</h2><div class="stamps">' +
        Array.from({ length: slots }).map(function (_, i) {
          var st = list[i];
          return st ? '<span class="stamp-slot full" style="color:' + COLORS[p.color] + ';--r:' + ((i * 37) % 17 - 8) + 'deg" title="' + esc(st.d) + '">' + L.art.stamp(id) + '<i>' + stars(st.lvl) + '</i></span>'
            : '<span class="stamp-slot"></span>';
        }).join('') + '</div></section>');
    var level = chosen;
    qa('.level').forEach(function (b) {
      b.addEventListener('click', function () {
        level = +b.dataset.l;
        qa('.level').forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b); });
        L.speech.sound.tap();
      });
    });
    var intro = q('.intro');
    bindWords(intro);
    q('.ear-mini').addEventListener('click', function () { L.speech.say(p.introSay || p.intro); });
    q('.back').addEventListener('click', function () { renderMap(false, p.sheet || 'dorf'); });
    q('.go').addEventListener('click', function () { startRound(id, level); });
    // Der Ortstext ist Lesetext: nicht automatisch vorlesen (nur auf Tipp, Ohr-Knopf oder Wort antippen)
  }
  function stars(n) { var s = ''; for (var i = 0; i < 3; i++) s += i < n ? icon('stern') : icon('stern-leer'); return s; }

  /* ======================================================================
     Runde
     ====================================================================== */
  // Aufgaben einer Runde: ein Ort kann mehrere Übungsformen mischen (place.mix = {typ: Anzahl}).
  // Die Übungsformen kommen in Blöcken, damit die Aufgabenstellung nicht ständig wechselt.
  function pickItems(place, level) {
    var mix = {}, base = place.mix || {};
    Object.keys(base).forEach(function (t) { mix[t] = base[t]; });
    if (!place.mix) mix[place.type] = 0;
    // Gast-Übungsform der Jahreszeit (js/heimat_*.js): Dorf und Tal bekommen je Jahreszeit eine andere dazu
    var se = L.store.season ? L.store.season() : '', extra = place.seasonMix && place.seasonMix[se];
    if (extra) Object.keys(extra).forEach(function (t) { if (!(t in mix)) mix[t] = extra[t]; });
    var items = [];
    Object.keys(mix).forEach(function (t) {
      if (!L.ex[t]) return;
      var list = L.ex[t].pick(level, place.id) || [];
      if (mix[t]) list = list.slice(0, mix[t]);
      list.forEach(function (it) { it._t = t; });
      items = items.concat(list);
    });
    return items;
  }
  function typeOf(item) { return (item && item._t) || R.place.type; }
  function taskOf(item) { return L.content.tasks[typeOf(item)] || { text: '', tip: '' }; }
  function startRound(placeId, level) {
    if (L.store.timeUp()) { showRest(); return; }
    var place = L.content.place(placeId);
    var items = pickItems(place, level);
    if (!items.length) { renderPlace(placeId); return; }
    var type = L.ex[items[0]._t];
    R = { place: place, type: type, level: level, items: items, i: 0, first: 0, t0: Date.now(), memo: {}, adv: 0, sylOn: sylMode() === 'immer' };
    sentenceHint = false;
    var task = taskOf(items[0]);
    var sylBtn = sylMode() === 'zuschaltbar'
      ? '<button type="button" class="icon-btn syl-toggle" aria-pressed="false">' + icon('silben') + '<span>Silben</span></button>' : '<span></span>';
    screen('round round-' + items[0]._t,
      '<header class="round-head">' +
        '<button type="button" class="icon-btn close" aria-label="Runde beenden">' + icon('schliessen') + '</button>' +
        '<ol class="dots" aria-label="Aufgaben">' + items.map(function () { return '<li></li>'; }).join('') + '</ol>' +
        sylBtn +
      '</header>' +
      '<div class="instr"><button type="button" class="ear" aria-label="Aufgabe vorlesen">' + icon('ohr') + '</button><p>' + esc(task.text) + '</p></div>' +
      '<div class="stage"></div>' +
      '<div class="bubble" hidden><span class="bubble-av" aria-hidden="true">' + companionSvg() + '</span><p class="bubble-text" role="status"></p></div>' +
      '<footer class="round-foot">' +
        '<button type="button" class="btn soft help">' + icon('hand') + '<span>Tipp</span></button>' +
        '<button type="button" class="btn primary next" hidden><span>Weiter</span>' + icon('play') + '</button>' +
      '</footer>');
    bindWords(q('.stage'));
    q('.ear').addEventListener('click', function () { var tk = taskOf(R && R.task && R.task.item); L.speech.say(tk.say || tk.text); });
    q('.close').addEventListener('click', function () {
      confirmBox('Möchtest du die Runde beenden? Den Stempel gibt es erst am Ende.', 'Beenden', 'Weiterlesen').then(function (yes) {
        if (yes) { L.store.addPractice(Math.min(Date.now() - R.t0, 15 * 60000)); R = null; renderPlace(placeId); }
      });
    });
    var st = q('.syl-toggle');
    if (st) st.addEventListener('click', function () {
      R.sylOn = !R.sylOn; st.setAttribute('aria-pressed', R.sylOn);
      q('.stage').classList.toggle('syl-on', R.sylOn);
    });
    q('.help').addEventListener('click', function () {
      var t = R && R.task; if (!t || t.solved) return;
      t.help = Math.min(3, t.help + 1);
      L.ex[typeOf(t.item)].help(t.api, t.help);
    });
    q('.next').addEventListener('click', next);
    showTask(true);
  }

  function showTask(first) {
    var item = R.items[R.i], task = taskOf(item);
    var prev = R.i > 0 ? R.items[R.i - 1] : null;
    var switched = prev && typeOf(prev) !== typeOf(item);
    R.type = L.ex[typeOf(item)];
    var scr = root.firstElementChild;
    scr.className = scr.className.replace(/\bround-[a-z0-9_]+/g, '') .replace(/\s+/g, ' ').trim() + ' round-' + typeOf(item);
    q('.instr p').textContent = task.text;
    var stage = q('.stage');
    stage.className = 'stage' + (R.sylOn ? ' syl-on' : '');
    stage.innerHTML = '';
    qa('.dots li').forEach(function (li, i) { li.className = i < R.i ? 'done' : (i === R.i ? 'now' : ''); });
    hideBubble();
    q('.next').hidden = true;
    q('.help').disabled = false;
    var t = R.task = { attempts: 0, help: 0, item: item, solved: false };
    t.api = makeApi(stage, item, t);
    R.type.render(t.api);
    if ((first || switched) && S().settings.autoRead) L.speech.say(task.say || task.text);
    if (first) recallBubble();
  }

  /* „Weißt du noch?“ – ein Satz aus einer früheren Runde (Rückschau wie im Hauptunterricht) */
  function recallBubble() {
    var rc = S().recall;
    if (!rc || !rc.s || rc.d === L.store.today() || rc.shown === L.store.today()) return;
    rc.shown = L.store.today(); L.store.save();
    showBubble('Weißt du noch? ' + rc.s, 'recall');
  }
  function rememberSentence(item, type) {
    var lab = '';
    try { lab = L.ex[type].label(item) || ''; } catch (e) {}
    lab = L.syl.clean(String(lab));
    // nur Aussagesätze: keine Aufträge (tu), keine Fragen ohne ihren Text (wfrage)
    if (['tu', 'wfrage'].indexOf(type) >= 0) return;
    if (/\s/.test(lab) && /\.$/.test(lab) && lab.length <= 70) S().recall = { d: L.store.today(), s: lab };
  }

  function showBubble(text, kind) {
    var b = q('.bubble'); if (!b) return;
    b.hidden = false; b.className = 'bubble ' + (kind || '');
    q('.bubble-text').textContent = fill(text);
    announce(fill(text));
  }
  function hideBubble() { var b = q('.bubble'); if (b) b.hidden = true; }

  function makeApi(stage, item, t) {
    return {
      item: item, level: R.level, stage: stage, memo: R.memo, place: R.place.id,
      ear: ear,
      reveal: function () { t.revealed = true; },   // eine Übungsform zeigt die Lösung (wie Hilfe-Stufe 3)
      feedback: function (text, o) { o = o || {}; showBubble(text); if (!o.silent) L.speech.say(o.say || text); },
      correct: function (o) {
        if (t.solved) return; t.solved = true;
        var ty = typeOf(item);
        // Hilfe-Stufe 3 zeigt die Lösung (leuchtendes Teil): das zählt nicht als „auf Anhieb“ und kommt in die Kiste
        var helped = t.help >= 3 || t.revealed;
        if (t.attempts === 0 && !helped) { R.first++; if (item.fromBox) L.store.boxGood(item.key); rememberSentence(item, ty); }
        else L.store.boxAdd(item.key, { type: ty, place: R.place.id, label: L.ex[ty].label(item), item: item });
        L.speech.sound.good();
        qa('.stage button:not(.ear-mini)').forEach(function (b) { b.disabled = true; });
        showBubble(o.show || o.say, 'good');
        q('.help').disabled = true;
        q('.next').hidden = false;
        var my = ++R.adv;
        var spoken = L.speech.say(o.say);
        Promise.all([spoken, L.speech.wait(o.quick ? 700 : 1300)])
          .then(function () { return L.speech.wait(o.quick ? 150 : 500); })
          .then(function () { if (R && my === R.adv && R.task === t) next(); });
      },
      wrong: function (o) {
        t.attempts++;
        L.speech.sound.soft();
        var tip = (typeof item.tip === 'string' && item.tip) || taskOf(item).tip, msg;
        if (o.binary) msg = (o.why || tip) + ' Probier es noch einmal.';
        else if (t.attempts === 1) msg = rand(L.content.gentle);
        else if (t.attempts === 2) msg = tip;
        else msg = 'Schau, das Leuchtende ist richtig.';
        showBubble(msg, 'soft');
        var sp = function (x) { return x.replace(/\bie\b/g, 'i e').replace(/\bei\b/g, 'e i'); };
        // in zwei Teilen sprechen, damit beide Teile als Aufnahme vorliegen können
        if (o.binary) L.speech.sayList([sp(o.why || tip), 'Probier es noch einmal.']);
        else L.speech.say(sp(msg));
      }
    };
  }

  function next() {
    if (!R) return;
    R.adv++;
    L.speech.stop();
    R.i++;
    if (R.i >= R.items.length) finishRound(); else showTask(false);
  }

  function finishRound() {
    L.store.addPractice(Math.min(Date.now() - R.t0, 15 * 60000));
    var res = L.store.finishRound(R.place.id, R.level, R.first, R.items.length);
    renderEnd(res);
  }

  /* ---------- Rundenende: Stempel, Neuigkeiten, Draußen-Auftrag ---------- */
  function renderEnd(res) {
    var p = R.place, level = R.level, sug = L.store.suggestLevel(p.id);
    var timeUp = L.store.timeUp();
    var lines = ['Geschafft! Ein Stempel für ' + art(p) + '.'];
    var cards = [];
    if (res.stageUp) {
      var g = L.content.growth[res.stage - 1];
      cards.push('<div class="end-card grow"><span class="end-card-art">' + companionSvg(res.stage) + '</span><div><h3>' + esc(cname()) + ' ist gewachsen!</h3><p>' + esc(cname()) + ' hat jetzt ' + esc(g.gift) + '.</p></div></div>');
      lines.push(cname() + ' ist gewachsen und hat jetzt ' + g.gift + '.');
    }
    res.newPlaces.forEach(function (np) {
      cards.push('<div class="end-card place-new"><span class="end-card-art">' + L.art.place(np.id) + '</span><div><h3>Neuer Ort</h3><p>' + esc(np.name) + ' ist jetzt offen.</p></div></div>');
      lines.push('Neu auf der Karte: ' + np.name + '.');
    });
    // neue Kapitel: eine Karte und ein Satz, auch wenn es mehrere sind (nicht zu viel auf einmal)
    if (res.newChapters.length) {
      var c0 = res.newChapters[0], idx = L.content.story.indexOf(c0), more = res.newChapters.length > 1;
      cards.push('<div class="end-card chapter"><span class="end-card-icon">' + icon('buch') + '</span><div><h3>' + (more ? 'Neue Kapitel' : 'Neues Kapitel') + '</h3><p>„' + esc(c0.title) + '“' + (more ? ' und mehr warten' : ' wartet') + ' in deinem Buch.</p>' +
        '<button type="button" class="btn soft read-ch" data-i="' + idx + '">' + icon('buch') + '<span>Jetzt lesen</span></button></div></div>');
      lines.push(more ? 'In deinem Buch warten neue Kapitel.' : 'In deinem Buch wartet ein neues Kapitel.');
    }
    (res.newSheets || []).forEach(function (sh) {
      cards.push('<div class="end-card place-new"><span class="end-card-icon">' + icon('karte') + '</span><div><h3>Ein neues Kartenblatt</h3><p>' + esc(sh.name) + ' ist jetzt offen.</p></div></div>');
      lines.push('Auf der Karte gibt es jetzt ' + sh.name + '.');
    });
    cards = cards.concat(hook('endCards', p, res));
    // Hände-Auftrag nur, wenn nicht schon viel Neues da ist (höchstens vier Karten)
    if (p.hands && p.hands.length && cards.length < 3) {
      var hd = rand(p.hands);
      cards.push('<div class="end-card hands"><span class="end-card-icon">' + icon('hand') + '</span><div><h3>Hände-Auftrag</h3><p class="end-read">' + L.syl.textHtml(hd) + '</p></div></div>');
    }
    var outdoor = rand((p.outdoor || []).concat.apply(p.outdoor || [], hook('outdoor', p)));
    cards.push('<div class="end-card outdoor"><span class="end-card-icon">' + icon('blatt') + '</span><div><h3>Draußen-Auftrag</h3><p class="end-read">' + L.syl.textHtml(outdoor) + '</p>' +
      '<button type="button" class="btn soft did">' + icon('haken') + '<span>Gemacht!</span></button></div></div>');
    var hint = sug > level ? 'Das ging ja leicht. Nächstes Mal vielleicht eine Stufe höher?'
      : sug < level ? 'Nächstes Mal üben wir eine Stufe leichter. Auch Meister fangen klein an.' : '';

    screen('end', '<div class="end-top"><div class="stamp-big" style="color:' + COLORS[p.color] + '">' + L.art.stamp(p.id) + '</div>' +
      '<div><h1>Geschafft!</h1><p class="lead">Ein Stempel für ' + esc(art(p)) + '.' + (hint ? ' ' + esc(hint) : '') + '</p></div></div>' +
      '<div class="end-cards">' + cards.join('') + '</div>' +
      '<div class="row end-actions">' +
        (timeUp ? '<button type="button" class="btn primary big rest-btn">' + icon('sonne') + '<span>Für heute fertig</span></button>'
          : '<button type="button" class="btn soft again">' + icon('play') + '<span>Noch eine Runde</span></button>' +
            '<button type="button" class="btn primary big to-map">' + icon('karte') + '<span>Zur Karte</span></button>') +
      '</div>');
    setTimeout(function () { L.speech.sound.stamp(); }, 380);
    if (res.stageUp || res.newPlaces.length) setTimeout(function () { L.speech.sound.unlock(); }, 1100);
    L.speech.wait(700).then(function () { L.speech.say(lines.join(' ') + (hint ? ' ' + hint : '')); });
    qa('.read-ch').forEach(function (b) { b.addEventListener('click', function () { openChapter(+b.dataset.i); }); });
    qa('.end-read').forEach(bindWords);   // Wörter in den Aufträgen antippen: Einzelwort-Hilfe
    var did = q('.did');
    did.addEventListener('click', function () {
      S().outdoor++; L.store.save();
      did.disabled = true; did.innerHTML = icon('blatt') + '<span>Wunderbar!</span>';
      L.speech.sound.good(); L.speech.say('Wunderbar. Die Welt draußen ist das schönste Buch.');
    });
    var a = q('.again'); if (a) a.addEventListener('click', function () { startRound(p.id, sug); });
    var m = q('.to-map'); if (m) m.addEventListener('click', function () { renderMap(false, p.sheet || 'dorf'); });
    var r = q('.rest-btn'); if (r) r.addEventListener('click', showRest);
    hook('afterEnd', root.firstElementChild, p, res);
    R = null;
  }
  function art(p) {
    return p.acc || p.name;
  }

  /* ---------- Sanftes Ende ---------- */
  function showRest() {
    screen('rest', '<div class="rest-art">' + companionSvg(null, 'sleep') + '</div>' +
      '<h1>Für heute ist genug gelesen.</h1>' +
      '<p class="lead">' + esc(cname()) + ' schläft schon. Morgen geht es weiter.</p>' +
      '<div class="row"><button type="button" class="btn soft to-book">' + icon('buch') + '<span>Im Buch blättern</span></button>' +
      '<button type="button" class="btn primary to-map">' + icon('karte') + '<span>Zur Karte</span></button></div>' +
      '<button type="button" class="link adult-more">Für Erwachsene: 10 Minuten verlängern</button>');
    L.speech.say('Für heute ist genug gelesen. ' + cname() + ' schläft schon. Morgen geht es weiter.');
    q('.to-book').addEventListener('click', renderBook);
    q('.to-map').addEventListener('click', function () { renderMap(); });
    q('.adult-more').addEventListener('click', function () {
      gate().then(function (ok) { if (ok) { L.store.practiceToday().extraMin += 10; L.store.save(); renderMap(); } });
    });
  }

  /* ======================================================================
     Mein Buch: die Geschichte
     ====================================================================== */
  function renderBook() {
    var parts = L.content.sheets.filter(function (sh) { return sh.id === 'dorf' || L.store.sheetOpen(sh.id); });
    var html = parts.map(function (sh) {
      var chs = L.content.story.filter(function (c) { return (c.sheet || 'dorf') === sh.id; });
      var nr = 0;   // jeder Buchteil zählt ab 1, wie im Leser („Kapitel 1“)
      return '<h2 class="book-part">' + esc(sh.book || sh.name) + '</h2><ol class="chapters">' + chs.map(function (c) {
        var i = L.content.story.indexOf(c), open = L.store.chapterOpen(c), fresh = open && !L.store.isRead(c);
        nr++;
        return '<li><button type="button" class="chapter-btn' + (open ? '' : ' locked') + (fresh ? ' fresh' : '') + '" data-i="' + i + '"' + (open ? '' : ' aria-disabled="true"') + '>' +
          '<span class="ch-nr">' + nr + '</span><span class="ch-title">' + esc(c.title) + '</span>' +
          (open ? (fresh ? '<span class="ch-new">neu</span>' : '') : '<span class="ch-lock">' + icon('schloss') + '</span>') +
          '</button></li>';
      }).join('') + '</ol>';
    }).join('');
    var extra = hook('bookParts').map(function (bp) { return '<h2 class="book-part">' + esc(bp.title) + '</h2>' + bp.html; }).join('');
    screen('book', '<header class="sub-head"><button type="button" class="btn soft back">' + icon('karte') + '<span>Karte</span></button></header>' +
      '<h1>Mein Buch</h1><p class="lead">Wenn du liest, öffnen sich nach und nach neue Kapitel.</p>' +
      html + extra +
      '<p class="soon">Fortsetzung folgt …</p>');
    q('.back').addEventListener('click', function () { renderMap(); });
    qa('.chapter-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.classList.contains('locked')) { L.speech.say('Dieses Kapitel öffnet sich bald. Lies einfach weiter.'); return; }
        openChapter(+b.dataset.i);
      });
    });
    hook('afterBook', root.firstElementChild);
  }

  function sentencesOf(text) { return text.match(/[^.!?]+[.!?]+[“"]?/g) || [text]; }

  function openChapter(i) {
    var ch = L.content.story[i];
    if (!ch || !L.store.chapterOpen(ch)) { renderBook(); return; }
    var same = L.content.story.filter(function (c) { return (c.sheet || 'dorf') === (ch.sheet || 'dorf'); });
    var k0 = same.indexOf(ch), prevCh = same[k0 - 1], nextCh = same[k0 + 1];
    var sents = sentencesOf(fill(ch.text)).map(function (s) { return s.trim(); });
    var sylBtn = sylMode() === 'zuschaltbar' ? '<button type="button" class="icon-btn syl-toggle" aria-pressed="false">' + icon('silben') + '<span>Silben</span></button>' : '';
    var prevOpen = !!prevCh, nextOpen = !!(nextCh && L.store.chapterOpen(nextCh));
    screen('reader', '<header class="sub-head"><button type="button" class="btn soft back">' + icon('buch') + '<span>Buch</span></button>' + sylBtn + '</header>' +
      '<article class="story' + (sylMode() === 'immer' ? ' syl-on' : '') + '"><p class="ch-kicker">Kapitel ' + (k0 + 1) + '</p><h1>' + esc(ch.title) + '</h1>' +
      '<p class="story-text">' + sents.map(function (s, k) { return '<span class="chunk" data-k="' + k + '">' + L.syl.textHtml(s) + '</span>'; }).join(' ') + '</p></article>' +
      '<p class="reader-tip">Tipp ein Wort an, wenn du Hilfe brauchst.</p>' +
      '<footer class="reader-foot">' +
        '<button type="button" class="icon-btn prev" aria-label="Kapitel davor"' + (prevOpen ? '' : ' disabled') + '>' + icon('zurueck') + '</button>' +
        '<button type="button" class="btn primary read-all">' + icon('play') + '<span>Vorlesen</span></button>' +
        '<button type="button" class="icon-btn nextch" aria-label="Nächstes Kapitel"' + (nextOpen ? '' : ' disabled') + '><span class="flip">' + icon('zurueck') + '</span></button>' +
      '</footer>');
    L.store.markRead(ch);
    if ((ch.sheet || 'dorf') === 'dorf' && k0 > S().read) { S().read = k0; L.store.save(); }
    var story = q('.story');
    bindWords(story);
    var reading = false, btn = q('.read-all');
    btn.addEventListener('click', function () {
      if (reading) { L.speech.stop(); reading = false; mark(-1); btn.innerHTML = icon('play') + '<span>Vorlesen</span>'; return; }
      reading = true; btn.innerHTML = icon('schliessen') + '<span>Stopp</span>';
      L.speech.sayList([ch.title + '.'].concat(sents), function (k) { mark(k - 1); }).then(function () {
        reading = false; mark(-1); btn.innerHTML = icon('play') + '<span>Vorlesen</span>';
      });
    });
    function mark(k) { qa('.chunk').forEach(function (c) { c.classList.toggle('reading', +c.dataset.k === k); }); }
    var st = q('.syl-toggle');
    if (st) st.addEventListener('click', function () { var on = !story.classList.contains('syl-on'); story.classList.toggle('syl-on', on); st.setAttribute('aria-pressed', on); });
    q('.back').addEventListener('click', renderBook);
    q('.prev').addEventListener('click', function () { if (prevCh) openChapter(L.content.story.indexOf(prevCh)); });
    q('.nextch').addEventListener('click', function () { if (nextCh) openChapter(L.content.story.indexOf(nextCh)); });
  }

  /* ======================================================================
     Begleiter
     ====================================================================== */
  function companionModal() {
    var st = L.store.stage(), ng = L.store.nextGrowth();
    var m = modal('<button type="button" class="comp-big" aria-label="' + esc(cname()) + ' etwas sagen lassen">' + companionSvg() + '</button>' +
      '<h2>' + esc(cname()) + '</h2>' +
      '<div class="growth" aria-label="Stufe ' + st + ' von 5">' + [1, 2, 3, 4, 5].map(function (n) { return '<span class="' + (n <= st ? 'on' : '') + '"></span>'; }).join('') + '</div>' +
      '<p class="modal-text">' + (ng ? 'Wenn du weiter liest, wächst ' + esc(cname()) + ' mit. Bald gibt es eine Überraschung.' : esc(cname()) + ' ist ganz groß geworden. Danke fürs Lesen!') + '</p>' +
      '<div class="row"><button type="button" class="btn soft close-m">Schließen</button></div>', 'comp');
    m.querySelector('.comp-big').addEventListener('click', function () { L.speech.say(rand(L.content.companionLines)); });
    m.querySelector('.close-m').addEventListener('click', closeModal);
    L.speech.say(rand(L.content.companionLines));
  }

  /* ---------- Start ---------- */
  function start(rootEl, liveEl) {
    root = rootEl; live = liveEl;
    if (!S().companion) onboarding(); else renderMap();
  }

  L.ui = {
    start: start, screen: screen, modal: modal, closeModal: closeModal, confirmBox: confirmBox, gate: gate,
    icon: icon, bindWords: bindWords, ear: ear, renderMap: renderMap, onboarding: onboarding, renderBook: renderBook,
    renderPlace: function (id) { renderPlace(id); }, openChapter: function (i) { openChapter(i); }, startRound: function (id, l) { startRound(id, l); },
    showBubble: function (t, k) { showBubble(t, k); }, companionSvg: companionSvg, cname: cname, fill: fill, hook: hook, sentencesOf: function (t) { return sentencesOf(t); },
    _round: function () { return R; }   // nur für automatische Tests
  };
})(window.L = window.L || {});
