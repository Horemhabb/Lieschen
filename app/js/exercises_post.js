/* Lieschen – die sieben Spielformen der Tagespost.
 * diktat, schild, geheim, satzbau, zunge, theater, wuerfel (docs/TAGESPOST.md)
 * Aufbau wie js/exercises_neu.js: L.ex[typ] = { render(api), help(api, stufe), label(item) }.
 * Die Aufgaben kommen nicht aus Listen für Orte, sondern aus dem Päckchen des Tages: L.ex.postItems(spiel, schlüssel, stufe)
 * macht daraus die Aufgaben einer Runde (js/ui.js, playItems). Auch Fächer der Schatzkiste laufen darüber
 * (dort zusätzlich die vorhandenen Formen minibuch und raetsel).
 * Geschrieben wird mit Buchstaben-Plättchen (kurze Wörter) und mit der Lieschen-Tastatur (js/tasten.js).
 * Stufen: 1 = Vorlage bleibt sichtbar, 2 = Vorlage verschwindet nach dem Anschauen, 3 = dazu Ablenker und weniger Hilfen.
 */
(function (L) {
  'use strict';
  if (!L.ex || !L.ex.util || !L.syl || !L.tasten) return;

  var TYPES = ['diktat', 'schild', 'geheim', 'satzbau', 'zunge', 'theater', 'wuerfel'];
  var U = L.ex.util;
  var C = function () { return L.content; };
  var esc = U.esc, icon = U.icon, shuffle = U.shuffle, rand = U.rand;
  function qa(sel, el) { return [].slice.call(el.querySelectorAll(sel)); }

  var TASKS = {
    diktat: { text: 'Schau dir das Wort genau an. Dann schreib es.', n: 5,
      say: 'Schau dir das Wort genau an und merk es dir. Dann schreib es auf.',
      tip: 'Sprich das Wort leise in Silben. Welche Buchstaben hörst du?' },
    schild: { text: 'Schreib das Schild genau so ab.', n: 2,
      say: 'Hier wird ein Schild gebraucht. Schreib den Text genau so ab, wie er auf dem Zettel steht.',
      tip: 'Schau genau auf den Zettel: Welche Buchstaben sind groß, welche klein?' },
    geheim: { text: 'Eine geheime Botschaft! Welcher Buchstabe gehört zu welchem Zeichen?', n: 1,
      say: 'Eine geheime Botschaft! Schau in den Schlüssel: Zu jedem Zeichen gehört ein Buchstabe. Tipp ihn ein.',
      tip: 'Such das Zeichen im Schlüssel. Daneben steht sein Buchstabe.' },
    satzbau: { text: 'Bau dir einen Satz, der dir gefällt. Dann schreib ihn auf.', n: 1,
      say: 'Bau dir einen Satz. Wähle in jeder Reihe ein Kärtchen. Es darf auch ein Quatschsatz sein. Dann schreib ihn auf.',
      tip: 'Lies deinen Satz laut. Dann schreib Wort für Wort.' },
    zunge: { text: 'Ein Zungenbrecher! Sprich ihn dreimal: langsam, flinker, schnell.', n: 2,
      tip: 'Sprich zuerst jede Silbe einzeln. Die Farben helfen dir.' },
    theater: { text: 'Lesetheater: Lies deine Rolle laut vor.', n: 1,
      say: 'Jetzt spielen wir Lesetheater. Such dir eine Rolle aus und lies sie laut vor.',
      tip: 'Lies deinen Satz erst leise für dich. Dann sprich ihn so, wie die Figur ihn sagen würde.' },
    wuerfel: { text: 'Würfle und erzähl eine kleine Geschichte.', n: 1,
      say: 'Würfle. Dann erzähl eine kleine Geschichte, in der alle drei Bilder vorkommen.',
      tip: 'Wer ist in deiner Geschichte? Wo ist er? Und was geschieht mit dem Ding?' }
  };
  var PRAISE = {
    diktat: ['Genau so schreibt man es.', 'Buchstabe für Buchstabe richtig.', 'Gut gemerkt und gut geschrieben.'],
    schild: ['Das Schild hängt. Jeder kann es lesen.', 'Sauber abgeschrieben.', 'So ein schönes Schild!'],
    geheim: ['Du hast die Botschaft entschlüsselt.', 'Geheimnis gelüftet!', 'Kein Zeichen bleibt dir verborgen.'],
    satzbau: ['Dein Satz steht jetzt in deinem Heft.', 'Ein eigener Satz, selbst gebaut und selbst geschrieben.', 'Den Satz gibt es nur von dir.'],
    zunge: ['Deine Zunge ist flink!', 'Das war ein schöner Knoten.', 'Gut gesprochen.'],
    theater: ['Applaus! Das war schönes Theater.', 'Der Vorhang fällt. Gut gelesen!', 'So lebendig vorgelesen.'],
    wuerfel: ['Deine Geschichte steht jetzt in deinem Heft.', 'Eine ganz eigene Geschichte.', 'Schön erzählt und aufgeschrieben.']
  };
  L.content = L.content || {};
  C().tasks = C().tasks || {};
  C().praise = C().praise || {};
  TYPES.forEach(function (t) {
    var cur = C().tasks[t] || {};
    Object.keys(TASKS[t]).forEach(function (k) { if (cur[k] === undefined) cur[k] = TASKS[t][k]; });
    C().tasks[t] = cur;
    if (!C().praise[t] || !C().praise[t].length) C().praise[t] = PRAISE[t];
  });

  /* ---------- Gemeinsames ---------- */
  function fill(t) { t = String(t == null ? '' : t); return L.ui && L.ui.fill ? L.ui.fill(t) : t; }
  function txt(s) { return L.syl.textHtml(fill(s)); }
  function praise(typ) { return fill(rand(C().praise[typ] || PRAISE[typ])); }
  function tipOf(typ) { var t = C().tasks[typ]; return fill((t && t.tip) || TASKS[typ].tip); }
  function say(t, o) { try { return L.speech.say(fill(t), o); } catch (e) { return Promise.resolve(); } }
  function snd(n) { try { L.speech.sound[n](); } catch (e) {} }
  function ear(cls, label) { return '<button type="button" class="ear-mini' + (cls ? ' ' + cls : '') + '" aria-label="' + esc(label || 'Anhören') + '">' + icon('ohr') + '</button>'; }
  function shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
  function isStr(s) { return typeof s === 'string' && s.length > 0; }
  function heft(art, text) { try { if (L.post && L.post.heft) L.post.heft(art, text); } catch (e) {} }
  function hash(str) { var h = 2166136261; str = String(str); for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function seeded(str) {
    var a = hash(str) || 1;
    return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function seededShuffle(list, rnd) { var a = list.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function zeichenName(z) { return { '.': 'der Punkt', '!': 'das Ausrufezeichen', '?': 'das Fragezeichen' }[z] || 'das Satzzeichen'; }

  /* ---------- Wort für Wort schreiben ----------
     Ein Text wird Wort für Wort auf der Lieschen-Tastatur geschrieben. Die Leertaste schließt ein Wort ab;
     stimmt es, rückt es in die Zeile, sonst bleibt es zum Verbessern stehen. Das letzte Wort schließt von selbst ab.
     o: { soll, glow (Taste des nächsten Buchstabens leuchtet), onFalsch(grund), onFertig(), onWort(i) } */
  function wortweise(host, o) {
    var soll = String(o.soll).split(' '), i = 0, glow = !!o.glow, fertig = false;
    var zeile = document.createElement('div');
    zeile.className = 'ww-zeile';
    host.appendChild(zeile);
    function mal() {
      var cur = feld ? feld.get() : '';
      zeile.innerHTML = soll.map(function (w, k) {
        if (k < i) return '<span class="ww-w ww-da">' + esc(w) + '</span>';
        if (k === i && !fertig) return '<span class="ww-w ww-jetzt">' + esc(cur) + '<span class="lt-caret" aria-hidden="true"></span></span>';
        return '<span class="ww-w ww-offen" style="min-width:' + Math.max(1.2, w.length * 0.55) + 'em"></span>';
      }).join(' ');
      if (feld) {
        var want = soll[i] || '';
        if (!glow || fertig) feld.zeige('');
        else if (want.indexOf(cur) === 0) feld.zeige(cur.length < want.length ? want.charAt(cur.length) : ' ');
        else feld.zeige('⌫');
      }
    }
    function pruefe() {
      var cur = feld.get(), want = soll[i];
      if (cur === want) {
        i++; feld.set('');
        if (o.onWort) o.onWort(i);
        if (i >= soll.length) { fertig = true; feld.sperren(true); mal(); if (o.onFertig) o.onFertig(); return true; }
        snd('tap'); mal(); return true;
      }
      var grund = 'anders';
      if (cur.toLowerCase() === want.toLowerCase()) grund = 'gross';
      else if (/[.!?]$/.test(want) && cur === want.slice(0, -1)) grund = 'zeichen:' + want.slice(-1);
      else if (want.indexOf(cur) === 0) grund = 'kurz';
      var w = zeile.querySelector('.ww-jetzt'); shake(w);
      if (o.onFalsch) o.onFalsch(grund, want);
      return false;
    }
    var feld = L.tasten.feld(host, {
      max: 40, fertig: 'Weiter', label: 'Schreib das nächste Wort',
      onTaste: function (z, wert) {
        if (fertig) return false;
        if (z === ' ') { if (wert) pruefe(); return false; }
        return true;
      },
      onChange: function (v) {
        mal();
        // das letzte Wort schließt von selbst ab, sobald es ganz dasteht
        if (i === soll.length - 1 && v === soll[i]) pruefe();
      },
      onFertig: function (v) { if (v) pruefe(); }
    });
    feld.el.classList.add('lt-ohne-feld');
    mal();
    return {
      feld: feld, zeile: zeile,
      glow: function (an) { glow = !!an; mal(); },
      fertig: function () { return fertig; }
    };
  }
  function falschText(grund) {
    if (grund === 'gross') return 'Fast. Schau noch einmal: groß oder klein?';
    if (grund.indexOf('zeichen:') === 0) return 'Am Ende fehlt noch ' + zeichenName(grund.slice(8)) + '.';
    if (grund === 'kurz') return 'Das Wort ist noch nicht fertig.';
    return 'Da stimmt ein Buchstabe noch nicht. Lösch ihn und probier es noch einmal.';
  }

  /* Vorlage, die sich zeigen und verstecken lässt: „Schau – merk – schreib“ */
  function vorlage(text, cls) {
    return '<div class="po-vorlage ' + (cls || '') + '"><span class="po-vorlage-t">' + txt(text) + '</span>' + ear('po-vorlage-ear', 'Anhören') + '</div>';
  }

  /* ======================================================================
     1. Merk-Diktat
     ====================================================================== */
  var diktat = {
    label: function (it) { return it.w || it.satz || ''; },
    render: function (api) {
      var it = api.item, lv = api.level, st = api.stage;
      var soll = it.w || it.satz, istSatz = !it.w;
      st.innerHTML = '<div class="po po-diktat">' + vorlage(soll, 'po-merk') +
        '<div class="po-merk-knopf">' + (lv > 1 ? '<button type="button" class="btn primary po-gemerkt">' + icon('haken') + '<span>Gemerkt!</span></button>' : '') + '</div>' +
        '<div class="po-schreib"></div></div>';
      var vor = st.querySelector('.po-vorlage'), schreib = st.querySelector('.po-schreib');
      st.querySelector('.po-vorlage-ear').addEventListener('click', function () { say(soll, { slower: true }); });
      function verstecke() { vor.classList.add('po-zu'); }
      function zeigeKurz(ms) { vor.classList.remove('po-zu'); if (ms) setTimeout(function () { if (vor.isConnected && !st._fest) verstecke(); }, ms); }
      st._zeige = zeigeKurz;
      function start() {
        var k = st.querySelector('.po-merk-knopf'); if (k) k.hidden = true;
        if (lv > 1) verstecke();
        if (istSatz) {
          st._ww = wortweise(schreib, { soll: soll,
            onFalsch: function (g) { api.wrong({ binary: true, why: falschText(g) }); },
            onFertig: function () { vor.classList.remove('po-zu'); api.correct({ say: praise('diktat'), quick: false }); } });
        } else plaettchen();
      }
      function plaettchen() {
        var letters = soll.split(''), extra = lv >= 3 ? 2 : (lv === 2 ? 1 : 0);
        var pool = 'aeinrstlmhdugbko'.split('').filter(function (c) { return soll.toLowerCase().indexOf(c) < 0; });
        var tiles = shuffle(letters.concat(shuffle(pool).slice(0, extra)));
        schreib.innerHTML = '<div class="po-plaetze" style="--n:' + letters.length + '">' + letters.map(function (_, i) { return '<button type="button" class="po-platz" data-i="' + i + '" aria-label="Platz ' + (i + 1) + '"></button>'; }).join('') + '</div>' +
          '<div class="po-vorrat">' + tiles.map(function (c, i) { return '<button type="button" class="po-stein" data-k="' + i + '">' + esc(c) + '</button>'; }).join('') + '</div>';
        var platz = qa('.po-platz', schreib), steine = qa('.po-stein', schreib), belegt = letters.map(function () { return null; });
        function frei() { for (var i = 0; i < belegt.length; i++) if (!belegt[i]) return i; return -1; }
        function setze(stein) {
          var i = frei(); if (i < 0 || stein.disabled) return;
          belegt[i] = stein; stein.disabled = true; stein.classList.add('po-weg');
          platz[i].textContent = stein.textContent; platz[i].classList.add('po-voll');
          snd('tap');
          if (frei() < 0) pruefe();
        }
        function nimm(i) {
          var s = belegt[i]; if (!s || platz[i].classList.contains('po-fest')) return;
          belegt[i] = null; s.disabled = false; s.classList.remove('po-weg');
          platz[i].textContent = ''; platz[i].classList.remove('po-voll', 'po-falsch');
        }
        function pruefe() {
          var falsch = [];
          platz.forEach(function (p, i) { if (p.textContent !== letters[i]) falsch.push(i); });
          if (!falsch.length) {
            platz.forEach(function (p) { p.classList.add('po-fest', 'po-gut'); });
            vor.classList.remove('po-zu');
            api.correct({ say: praise('diktat') + ' ' + soll + '.', show: soll, quick: true });
            return;
          }
          // richtige Buchstaben bleiben liegen, die anderen wandern zurück
          platz.forEach(function (p, i) { if (falsch.indexOf(i) < 0) p.classList.add('po-fest'); else p.classList.add('po-falsch'); });
          var nurGross = falsch.every(function (i) { return platz[i].textContent.toLowerCase() === letters[i].toLowerCase(); });
          api.wrong({ binary: true, why: nurGross ? 'Fast. Schau noch einmal: groß oder klein?' : 'Noch nicht ganz. Die hellen Buchstaben liegen schon richtig.' });
          setTimeout(function () { falsch.forEach(nimm); }, 900);
        }
        steine.forEach(function (s) { s.addEventListener('click', function () { setze(s); }); });
        platz.forEach(function (p, i) { p.addEventListener('click', function () { nimm(i); }); });
      }
      if (lv > 1) st.querySelector('.po-gemerkt').addEventListener('click', start); else start();
    },
    help: function (api, stufe) {
      var it = api.item, st = api.stage, soll = it.w || it.satz;
      if (stufe === 1) {
        api.feedback(tipOf('diktat'), { silent: true });
        if (it.w) { try { L.speech.sayParts(L.syl.split(it.w), 420); } catch (e) {} } else say(soll, { slower: true });
      } else if (stufe === 2) { if (st._zeige) st._zeige(3000); api.feedback('Schau noch einmal hin. Gleich ist es wieder weg.'); }
      else { st._fest = true; if (st._zeige) st._zeige(0); if (st._ww) st._ww.glow(true); api.reveal(); api.feedback('Jetzt bleibt es stehen. Schreib es in Ruhe ab.'); }
    }
  };

  /* ======================================================================
     2. Schilder-Werkstatt
     ====================================================================== */
  var schild = {
    label: function (it) { return it.text || ''; },
    render: function (api) {
      var it = api.item, st = api.stage;
      st.innerHTML = '<div class="po po-schild">' +
        (it.anlass ? '<p class="po-anlass">' + txt(it.anlass) + '</p>' : '') +
        '<div class="po-zettel">' + vorlage(it.text, '') + '</div>' +
        '<div class="po-brett"><span class="po-nagel" aria-hidden="true"></span><span class="po-nagel po-nagel-r" aria-hidden="true"></span><div class="po-brett-text"></div></div>' +
        '<div class="po-schreib"></div></div>';
      st.querySelector('.po-vorlage-ear').addEventListener('click', function () { say(it.text, { slower: true }); });
      var brett = st.querySelector('.po-brett-text');
      st._ww = wortweise(st.querySelector('.po-schreib'), { soll: it.text, glow: false,
        onFalsch: function (g) { api.wrong({ binary: true, why: falschText(g) }); },
        onFertig: function () { st.querySelector('.po-brett').classList.add('po-haengt'); snd('stamp'); api.correct({ say: praise('schild') }); } });
      // die geschriebene Zeile steht auf dem Brett
      brett.appendChild(st._ww.zeile);
    },
    help: function (api, stufe) {
      var st = api.stage;
      if (stufe === 1) api.feedback(tipOf('schild'));
      else { if (st._ww) st._ww.glow(true); if (stufe >= 3) api.reveal(); api.feedback('Die Taste für den nächsten Buchstaben leuchtet.'); }
    }
  };

  /* ======================================================================
     3. Geheimschrift
     ====================================================================== */
  var ZEICHEN = [
    '<circle cx="12" cy="12" r="8"/>', '<rect x="5" y="5" width="14" height="14"/>', '<path d="M12 4 21 20H3Z"/>',
    '<path d="M12 3l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L12 17.2 6.4 20.3l1.2-6.3L3 9.6l6.3-.8z"/>',
    '<path d="M16 4.5A8 8 0 1 0 19.5 16 6.5 6.5 0 0 1 16 4.5z"/>',
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    '<path d="M12 20S4 14.5 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 5.5-8 11-8 11z"/>',
    '<path d="M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11z"/>', '<path d="M12 4v16M4 12h16"/>', '<path d="M5 5l14 14M19 5 5 19"/>',
    '<path d="M3 12c3-5 6-5 9 0s6 5 9 0"/>', '<path d="M4 11 12 4l8 7v9H4z"/>', '<path d="M6 21V4h12l-3 4 3 4H6"/>',
    '<path d="M12 20V5M6 11l6-6 6 6"/>', '<path d="M12 3l8 9-8 9-8-9z"/>', '<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>',
    '<path d="M3 16l4.5-8 4.5 8 4.5-8 4.5 8"/>', '<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15zM5 19l8-8"/>',
    '<path d="M12 3l6 8h-3l4 6H5l4-6H6zM12 17v4"/>', '<path d="M6 17h12l-1.5-3V10a4.5 4.5 0 0 0-9 0v4zM10.5 20h3"/>',
    '<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4M15 12v3"/>', '<path d="M3 12c4-6 10-6 14 0-4 6-10 6-14 0zM17 12l4-4v8z"/>',
    '<path d="M4 12a8 8 0 0 1 16 0zM10 12v7h4v-7"/>', '<path d="M6 4h12l-6 8 6 8H6l6-8z"/>',
    '<path d="M7 18a4 4 0 0 1 0-8 5.5 5.5 0 0 1 10.5 1.5A3.5 3.5 0 0 1 17 18z"/>', '<path d="M9 3v18M15 3v18M9 8h6M9 13h6M9 18h6"/>'
  ];
  function zeichenSvg(i) { return '<svg class="po-z" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + ZEICHEN[i % ZEICHEN.length] + '</svg>'; }
  var ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ'.split('');
  var geheim = {
    label: function (it) { return it.botschaft || ''; },
    render: function (api) {
      var it = api.item, lv = api.level, st = api.stage, msg = String(it.botschaft);
      var rnd = seeded('geheim' + msg);
      var used = []; msg.replace(/ /g, '').split('').forEach(function (c) { if (used.indexOf(c) < 0) used.push(c); });
      var syms = seededShuffle(ZEICHEN.map(function (_, i) { return i; }), rnd);
      var map = {}; used.forEach(function (c, i) { map[c] = syms[i]; });
      var falsche = seededShuffle(ABC.filter(function (c) { return used.indexOf(c) < 0; }), rnd).slice(0, lv >= 3 ? 5 : (lv === 2 ? 3 : 0));
      falsche.forEach(function (c, i) { map[c] = syms[used.length + i]; });
      var tafel = used.concat(falsche);
      tafel = lv >= 3 ? seededShuffle(tafel, rnd) : tafel.slice().sort(function (a, b) { return a.localeCompare(b, 'de'); });
      var known = {};   // Buchstabe -> schon entschlüsselt
      if (lv === 1) known[msg.charAt(0)] = true;   // Stufe 1: der erste Buchstabe steht schon da
      var pos = [];     // Reihenfolge der Zeichen in der Botschaft (ohne Leerzeichen)
      var html = msg.split(' ').map(function (w) {
        return '<span class="po-gw">' + w.split('').map(function (c) {
          pos.push(c);
          return '<button type="button" class="po-gz" data-c="' + esc(c) + '" data-n="' + (pos.length - 1) + '">' + zeichenSvg(map[c]) + '<span class="po-gb"></span></button>';
        }).join('') + '</span>';
      }).join('');
      st.innerHTML = '<div class="po po-geheim">' +
        (it.von && L.post && L.post.leute && L.post.leute[it.von] ? '<p class="po-anlass">' + esc('Ein Zettel von ' + L.post.leute[it.von].kurz + ':') + '</p>' : '') +
        '<div class="po-botschaft" aria-label="Geheime Botschaft">' + html + '</div>' +
        '<div class="po-schluessel" aria-label="Schlüssel">' + tafel.map(function (c) { return '<span class="po-sl" data-c="' + esc(c) + '">' + zeichenSvg(map[c]) + '<b>' + esc(c) + '</b></span>'; }).join('') + '</div>' +
        '<div class="po-schreib"></div></div>';
      var boxes = qa('.po-gz', st), cur = -1;
      function mal() {
        boxes.forEach(function (b, n) {
          var c = b.dataset.c, da = !!known[c];
          b.querySelector('.po-gb').textContent = da ? c : '';
          b.classList.toggle('po-da', da);
          b.classList.toggle('po-jetzt', n === cur && !da);
        });
        qa('.po-sl', st).forEach(function (s) { s.classList.toggle('po-benutzt', !!known[s.dataset.c]); });
      }
      function naechste(from) {
        for (var k = 0; k < pos.length; k++) { var n = (from + k) % pos.length; if (!known[pos[n]]) return n; }
        return -1;
      }
      function fertig() {
        feld.sperren(true); cur = -1; mal();
        var klar = msg.charAt(0) + msg.slice(1).toLowerCase();
        heft('botschaft', klar);
        api.correct({ say: praise('geheim') + ' Die Botschaft heißt: ' + klar + '.', show: praise('geheim') + ' „' + klar + '“' });
      }
      function loese(c) { known[c] = true; var n = naechste(cur < 0 ? 0 : cur); if (n < 0) { fertig(); return; } cur = n; mal(); }
      st._loese = function () { if (cur >= 0) loese(pos[cur]); };
      st._haeufig = function () {
        var cnt = {}, best = null; pos.forEach(function (c) { if (!known[c]) { cnt[c] = (cnt[c] || 0) + 1; if (!best || cnt[c] > cnt[best]) best = c; } });
        if (best) loese(best);
      };
      boxes.forEach(function (b, n) { b.addEventListener('click', function () { if (!known[b.dataset.c]) { cur = n; mal(); snd('tap'); } }); });
      var feld = L.tasten.feld(st.querySelector('.po-schreib'), { gross: true, max: 1, label: 'Buchstabe für das markierte Zeichen',
        onTaste: function (z) {
          if (z === '⌫' || z === ' ' || cur < 0) return false;
          if (z === pos[cur]) { snd('tap'); loese(z); }
          else { shake(boxes[cur]); api.wrong({ binary: true, why: 'Schau noch einmal in den Schlüssel. Welcher Buchstabe steht bei diesem Zeichen?' }); }
          return false;
        } });
      feld.el.classList.add('lt-ohne-feld');
      cur = naechste(0); mal();
    },
    help: function (api, stufe) {
      var st = api.stage;
      if (stufe === 1) api.feedback(tipOf('geheim'));
      else if (stufe === 2) { if (st._haeufig) st._haeufig(); api.feedback('Ein Buchstabe ist verraten. Er kommt öfter vor.'); }
      else { api.reveal(); if (st._loese) st._loese(); api.feedback('Dieses Zeichen ist gelöst. Weiter geht es mit dem nächsten.'); }
    }
  };

  /* ======================================================================
     4. Satz-Werkstatt
     ====================================================================== */
  var satzbau = {
    label: function () { return ''; },
    render: function (api) {
      var it = api.item, lv = api.level, st = api.stage, wahl = { wer: -1, tut: -1, wo: -1 };
      var REIHEN = [['wer', 'Wer?'], ['tut', 'Was tut er oder sie?'], ['wo', 'Wo?']];
      st.innerHTML = '<div class="po po-satzbau">' +
        '<div class="po-raeder">' + REIHEN.map(function (r) {
          return '<div class="po-rad" data-k="' + r[0] + '"><span class="po-rad-l">' + r[1] + '</span><div class="po-rad-w">' + it[r[0]].map(function (t, i) {
            return '<button type="button" class="po-karte" data-i="' + i + '">' + txt(t) + '</button>'; }).join('') + '</div></div>';
        }).join('') + '</div>' +
        '<div class="po-satz-reihe"><p class="po-satz" aria-live="polite"></p>' + ear('po-satz-ear', 'Satz anhören') + '</div>' +
        '<div class="row po-satz-knoepfe"><button type="button" class="btn soft po-zufall">' + icon('stern') + '<span>Überrasch mich</span></button>' +
        '<button type="button" class="btn primary po-nehmen" disabled>' + icon('haken') + '<span>Diesen Satz schreibe ich</span></button></div>' +
        '<div class="po-schreib" hidden></div></div>';
      var satzEl = st.querySelector('.po-satz'), nehmen = st.querySelector('.po-nehmen');
      function satz() { return wahl.wer < 0 || wahl.tut < 0 || wahl.wo < 0 ? '' : fill(it.wer[wahl.wer] + ' ' + it.tut[wahl.tut] + ' ' + it.wo[wahl.wo] + '.'); }
      function mal() {
        qa('.po-rad', st).forEach(function (r) { var k = r.dataset.k; qa('.po-karte', r).forEach(function (b, i) { b.classList.toggle('po-gewaehlt', i === wahl[k]); b.setAttribute('aria-pressed', i === wahl[k]); }); });
        var teile = ['wer', 'tut', 'wo'].map(function (k) { return wahl[k] < 0 ? '<span class="po-luecke"></span>' : txt(it[k][wahl[k]]); });
        satzEl.innerHTML = teile.join(' ') + (satz() ? '.' : '');
        nehmen.disabled = !satz();
      }
      qa('.po-rad', st).forEach(function (r) {
        var k = r.dataset.k;
        qa('.po-karte', r).forEach(function (b, i) { b.addEventListener('click', function () { wahl[k] = i; snd('tap'); mal(); }); });
      });
      st.querySelector('.po-zufall').addEventListener('click', function () {
        ['wer', 'tut', 'wo'].forEach(function (k) { wahl[k] = Math.floor(Math.random() * it[k].length); });
        snd('tap'); mal(); say(satz());
      });
      st.querySelector('.po-satz-ear').addEventListener('click', function () { if (satz()) say(satz(), { slower: true }); });
      nehmen.addEventListener('click', function () {
        var s = satz(); if (!s) return;
        st.querySelector('.po-raeder').hidden = true; st.querySelector('.po-satz-knoepfe').hidden = true;
        st.querySelector('.po-satz-reihe').classList.add('po-vorlage-satz');
        var schreib = st.querySelector('.po-schreib'); schreib.hidden = false;
        st._satz = s;
        if (lv >= 3) setTimeout(function () { if (satzEl.isConnected && !st._fest) satzEl.classList.add('po-zu'); }, 4000);
        st._zeige = function () { satzEl.classList.remove('po-zu'); };
        st._ww = wortweise(schreib, { soll: s,
          onFalsch: function (g) { api.wrong({ binary: true, why: falschText(g) }); },
          onFertig: function () { satzEl.classList.remove('po-zu'); heft('satz', s); api.correct({ say: praise('satzbau') }); } });
        say('Jetzt schreib deinen Satz auf. Wort für Wort.');
      });
      mal();
    },
    help: function (api, stufe) {
      var st = api.stage;
      if (!st._ww) { api.feedback('Tipp in jeder Reihe ein Kärtchen an. Oder drück auf „Überrasch mich“.'); return; }
      if (stufe === 1) api.feedback(tipOf('satzbau'));
      else { st._fest = true; if (st._zeige) st._zeige(); st._ww.glow(true); if (stufe >= 3) api.reveal(); api.feedback('Die Taste für den nächsten Buchstaben leuchtet.'); }
    }
  };

  /* ======================================================================
     5. Zungenbrecher
     ====================================================================== */
  var GESICHTER = [[1, 'leicht', 'M34 60q16 16 32 0'], [2, 'geht so', 'M36 64h28'], [3, 'Knoten in der Zunge', 'M36 66q14 -8 28 0']];
  function gesicht(g) {
    return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><circle cx="50" cy="50" r="42" fill="' + (g[0] === 1 ? '#e4edd6' : g[0] === 2 ? '#fbefcd' : '#e4eff6') + '" stroke="#66674f" stroke-width="4"/>' +
      '<circle cx="36" cy="42" r="5" fill="#33382c"/><circle cx="64" cy="42" r="5" fill="#33382c"/><path d="' + g[2] + '" fill="none" stroke="#33382c" stroke-width="5" stroke-linecap="round"/></svg>';
  }
  function gesichterHtml(frage) {
    return '<div class="po-wie" hidden><p>' + esc(frage) + '</p><div class="po-wie-reihe">' + GESICHTER.map(function (g) {
      return '<button type="button" class="po-wie-btn" data-r="' + g[0] + '">' + gesicht(g) + '<span>' + g[1] + '</span></button>'; }).join('') + '</div></div>';
  }
  var zunge = {
    label: function (it) { return it.vers || ''; },
    render: function (api) {
      var it = api.item, st = api.stage, schritt = 0;
      var STUFEN = [['🐌', 'ganz langsam'], ['🦆', 'etwas flinker'], ['🐇', 'so schnell du kannst']];
      st.classList.add('syl-on');
      st.innerHTML = '<div class="po po-zunge"><div class="po-zunge-karte"><p class="po-zunge-t">' + txt(it.vers) + '</p>' + ear('po-zunge-ear', 'Zungenbrecher anhören') + '</div>' +
        '<ol class="po-tempo">' + STUFEN.map(function (s, i) { return '<li><button type="button" class="po-tempo-btn" data-i="' + i + '"' + (i ? ' disabled' : '') + '><span class="po-tempo-e" aria-hidden="true">' + s[0] + '</span><span>' + s[1] + '</span></button></li>'; }).join('') + '</ol>' +
        '<p class="po-zunge-sag" aria-live="polite">Sprich den Satz laut. Dann tipp die Schnecke an.</p>' +
        gesichterHtml('Wie ging es?') + '</div>';
      st.querySelector('.po-zunge-ear').addEventListener('click', function () { say(it.vers, { slower: true }); });
      var btns = qa('.po-tempo-btn', st), sag = st.querySelector('.po-zunge-sag');
      btns.forEach(function (b, i) {
        b.addEventListener('click', function () {
          if (i !== schritt) return;
          b.classList.add('po-geschafft'); b.disabled = true; snd('tap'); schritt++;
          if (schritt < btns.length) { btns[schritt].disabled = false; sag.textContent = schritt === 1 ? 'Und jetzt etwas flinker!' : 'Und jetzt so schnell du kannst!'; say(sag.textContent); }
          else { sag.hidden = true; st.querySelector('.po-wie').hidden = false; say('Wie ging es?'); }
        });
      });
      qa('.po-wie-btn', st).forEach(function (b) {
        b.addEventListener('click', function () {
          qa('.po-wie-btn', st).forEach(function (x) { x.disabled = true; x.classList.toggle('an', x === b); });
          api.correct({ say: +b.dataset.r === 3 ? 'Ein Knoten in der Zunge gehört dazu. Morgen geht es schon leichter.' : praise('zunge') });
        });
      });
    },
    help: function (api, stufe) {
      if (stufe === 1) api.feedback(tipOf('zunge'));
      else { api.feedback('Hör zu. So klingt er langsam.', { silent: true }); say(api.item.vers, { slower: true }); }
    }
  };

  /* ======================================================================
     6. Lesetheater
     ====================================================================== */
  var theater = {
    label: function (it) { return it.titel || ''; },
    render: function (api) {
      var it = api.item, st = api.stage, rolle = -1, partner = 'stimme', n = 0, lauf = 0;
      st.innerHTML = '<div class="po po-theater"><h2 class="po-th-titel">' + txt(it.titel) + '</h2>' +
        '<div class="po-th-wahl"><p>Welche Rolle liest du?</p><div class="row">' + it.rollen.map(function (r, i) {
          return '<button type="button" class="btn primary po-th-rolle" data-i="' + i + '">' + esc(fill(r)) + '</button>'; }).join('') + '</div>' +
          '<p class="po-th-wer">Die andere Rolle liest</p><div class="row po-th-partner"><button type="button" class="btn soft po-an" data-p="stimme" aria-pressed="true">die Stimme</button>' +
          '<button type="button" class="btn soft" data-p="mensch" aria-pressed="false">jemand bei mir</button></div></div>' +
        '<div class="po-th-buehne" hidden><ol class="po-th-zeilen"></ol>' +
          '<div class="row po-th-fuss"><button type="button" class="btn primary po-th-weiter">' + icon('haken') + '<span>Gelesen</span></button></div></div>' +
        '<div class="po-th-ende" hidden><p>Der Vorhang fällt.</p><div class="row"><button type="button" class="btn soft po-th-tausch">Noch einmal mit getauschten Rollen</button>' +
          '<button type="button" class="btn primary po-th-fertig">' + icon('haken') + '<span>Fertig</span></button></div></div></div>';
      var liste = st.querySelector('.po-th-zeilen'), weiter = st.querySelector('.po-th-weiter');
      qa('.po-th-partner button', st).forEach(function (b) {
        b.addEventListener('click', function () { partner = b.dataset.p; qa('.po-th-partner button', st).forEach(function (x) { x.classList.toggle('po-an', x === b); x.setAttribute('aria-pressed', x === b); }); snd('tap'); });
      });
      function zeige() {
        var my = ++lauf;
        if (n >= it.zeilen.length) {
          st.querySelector('.po-th-buehne').querySelector('.po-th-fuss').hidden = true;
          st.querySelector('.po-th-ende').hidden = false; snd('good'); return;
        }
        var z = it.zeilen[n], ich = z[0] === rolle, text = fill(z[1]);
        var li = document.createElement('li');
        li.className = 'po-th-z ' + (ich ? 'po-th-ich' : 'po-th-du') + ' po-th-r' + z[0];
        li.innerHTML = '<span class="po-th-name">' + esc(fill(it.rollen[z[0]])) + (ich ? ' (du)' : '') + '</span><span class="po-th-text">' + L.syl.textHtml(text) + '</span>';
        qa('.po-th-jetzt', liste).forEach(function (x) { x.classList.remove('po-th-jetzt'); });
        li.classList.add('po-th-jetzt');
        liste.appendChild(li);
        try { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) {}
        st._zeile = text; st._ich = ich;
        if (ich) { weiter.hidden = false; weiter.querySelector('span').textContent = 'Gelesen'; }
        else if (partner === 'mensch') { weiter.hidden = false; weiter.querySelector('span').textContent = 'Weiter'; }
        else {
          weiter.hidden = true;
          Promise.all([say(text), L.speech.wait(900)]).then(function () { if (my === lauf && li.isConnected) { n++; zeige(); } });
        }
      }
      function start(r) {
        rolle = r; n = 0; liste.innerHTML = '';
        st.querySelector('.po-th-wahl').hidden = true; st.querySelector('.po-th-ende').hidden = true;
        var b = st.querySelector('.po-th-buehne'); b.hidden = false; b.querySelector('.po-th-fuss').hidden = false;
        zeige();
      }
      qa('.po-th-rolle', st).forEach(function (b) { b.addEventListener('click', function () { snd('tap'); start(+b.dataset.i); }); });
      weiter.addEventListener('click', function () { snd('tap'); n++; zeige(); });
      st.querySelector('.po-th-tausch').addEventListener('click', function () { snd('tap'); start(rolle === 0 ? 1 : 0); });
      st.querySelector('.po-th-fertig').addEventListener('click', function () { st.querySelector('.po-th-ende').hidden = true; api.correct({ say: praise('theater') }); });
    },
    help: function (api, stufe) {
      var st = api.stage;
      if (stufe === 1 || !st._zeile || !st._ich) api.feedback(tipOf('theater'));
      else { api.feedback('Hör zu. Dann lies du.', { silent: true }); say(st._zeile, { slower: true }); }
    }
  };

  /* ======================================================================
     7. Geschichten-Würfel
     ====================================================================== */
  var wuerfel = {
    label: function () { return ''; },
    render: function (api) {
      var it = api.item, lv = api.level, st = api.stage, wurf = null, rollt = false;
      var K = ['wer', 'wo', 'ding'], FRAGE = { wer: 'Wer?', wo: 'Wo?', ding: 'Was?' };
      st.innerHTML = '<div class="po po-wuerfel">' +
        '<div class="po-wf-reihe">' + K.map(function (k) { return '<div class="po-wf" data-k="' + k + '"><span class="po-wf-l">' + FRAGE[k] + '</span><span class="po-wf-bild" aria-hidden="true">?</span><span class="po-wf-wort"></span></div>'; }).join('') + '</div>' +
        '<div class="row po-wf-knoepfe"><button type="button" class="btn primary big po-wf-wurf">' + icon('stern') + '<span>Würfeln</span></button>' +
        '<button type="button" class="btn soft po-wf-erzaehlt" hidden>' + icon('haken') + '<span>Ich habe erzählt</span></button></div>' +
        '<p class="po-wf-sag" aria-live="polite"></p>' +
        '<div class="po-schreib" hidden></div></div>';
      var sag = st.querySelector('.po-wf-sag'), erz = st.querySelector('.po-wf-erzaehlt'), wurfBtn = st.querySelector('.po-wf-wurf');
      function zeig(k, x) {
        var w = st.querySelector('.po-wf[data-k="' + k + '"]');
        w.querySelector('.po-wf-bild').textContent = x.e; w.querySelector('.po-wf-wort').textContent = fill(x.t);
      }
      wurfBtn.addEventListener('click', function () {
        if (rollt) return; rollt = true; snd('tap');
        var ziel = {}; K.forEach(function (k) { ziel[k] = it[k][Math.floor(Math.random() * it[k].length)]; });
        var t = 0, timer = setInterval(function () {
          if (!st.isConnected) { clearInterval(timer); return; }
          t++;
          K.forEach(function (k, i) { if (t < 6 + i * 3) zeig(k, it[k][Math.floor(Math.random() * it[k].length)]); else zeig(k, ziel[k]); });
          if (t >= 6 + 2 * 3) {
            clearInterval(timer); rollt = false; wurf = ziel; snd('good');
            qa('.po-wf', st).forEach(function (w) { w.classList.add('po-wf-da'); });
            wurfBtn.classList.remove('primary', 'big'); wurfBtn.classList.add('soft'); wurfBtn.querySelector('span').textContent = 'Noch einmal würfeln';
            erz.hidden = false;
            sag.textContent = 'Erzähl jemandem eine kleine Geschichte mit diesen drei. Oder erzähl sie ' + fill('{name}') + '.';
            say(sag.textContent);
          }
        }, 110);
      });
      erz.addEventListener('click', function () {
        if (!wurf) return; snd('tap');
        st.querySelector('.po-wf-knoepfe').hidden = true;
        sag.textContent = 'Schreib den ersten Satz deiner Geschichte auf.'; say(sag.textContent);
        var schreib = st.querySelector('.po-schreib'); schreib.hidden = false;
        var chips = ['Eines Tages', 'Es war einmal', fill(wurf.wer.t), fill(wurf.wo.t), fill(wurf.ding.t), 'fand', 'suchte', 'sah', 'und'];
        if (lv >= 3) chips = chips.slice(0, 5);
        var feld = L.tasten.feld(schreib, { max: 140, zeilen: 2, fertig: 'Ins Heft', chips: chips, platz: 'Eines Tages …', label: 'Der erste Satz deiner Geschichte',
          onFertig: function (v) {
            v = v.trim();
            if (v.split(/\s+/).length < 3) { api.feedback('Schreib noch ein bisschen mehr. Wer tut was?'); shake(feld.el.querySelector('.lt-feld')); return; }
            feld.sperren(true); heft('geschichte', v);
            api.correct({ say: praise('wuerfel') });
          } });
        st._feld = feld; st._wurf = wurf;
      });
    },
    help: function (api, stufe) {
      var st = api.stage;
      if (!st._feld || stufe === 1) { api.feedback(tipOf('wuerfel')); return; }
      var w = st._wurf, s = 'Eines Tages fand ' + fill(w.wer.t) + ' ' + fill(w.wo.t) + ' ' + fill(w.ding.t) + '.';
      api.feedback('So könnte es anfangen: ' + s);
    }
  };

  L.ex.diktat = diktat; L.ex.schild = schild; L.ex.geheim = geheim; L.ex.satzbau = satzbau;
  L.ex.zunge = zunge; L.ex.theater = theater; L.ex.wuerfel = wuerfel;

  /* ---------- Aus einem Spiel (Tag oder Fach) werden die Aufgaben einer Runde ---------- */
  function ok(x) { return !!x && typeof x === 'object'; }
  function list(a, n) { return Array.isArray(a) && a.length >= n && a.every(isStr); }
  L.ex.postItems = function (sp, key, level) {
    if (!ok(sp) || !isStr(sp.typ)) return [];
    var out = [];
    function add(t, o, k) { o._t = t; o.key = 'post:' + key + (k === undefined ? '' : ':' + k); o.lvl = level || 2; o.tip = ''; o.place = ''; out.push(o); }
    try {
      if (sp.typ === 'diktat') {
        (Array.isArray(sp.woerter) ? sp.woerter : []).filter(isStr).forEach(function (w, i) { add('diktat', { w: w }, i); });
        if (isStr(sp.satz)) add('diktat', { satz: sp.satz }, 's');
      } else if (sp.typ === 'schild') {
        (Array.isArray(sp.texte) ? sp.texte : []).filter(isStr).forEach(function (t, i) {
          var wer = L.post && L.post.leute && L.post.leute[sp.wer];
          add('schild', { text: t, anlass: i === 0 ? (sp.anlass || '') : (wer ? 'Und noch ein Schild für ' + wer.kurz + '.' : '') }, i);
        });
      } else if (sp.typ === 'geheim') {
        if (isStr(sp.botschaft) && /^[A-ZÄÖÜ]+( [A-ZÄÖÜ]+)*$/.test(sp.botschaft)) add('geheim', { botschaft: sp.botschaft, von: sp.von || '' });
      } else if (sp.typ === 'satzbau') {
        if (list(sp.wer, 2) && list(sp.tut, 2) && list(sp.wo, 2)) add('satzbau', { wer: sp.wer.slice(), tut: sp.tut.slice(), wo: sp.wo.slice() });
      } else if (sp.typ === 'zunge') {
        (Array.isArray(sp.verse) ? sp.verse : []).filter(isStr).forEach(function (v, i) { add('zunge', { vers: v }, i); });
      } else if (sp.typ === 'theater') {
        var z = (Array.isArray(sp.zeilen) ? sp.zeilen : []).filter(function (x) { return Array.isArray(x) && (x[0] === 0 || x[0] === 1) && isStr(x[1]); });
        if (z.length >= 2 && list(sp.rollen, 2)) add('theater', { titel: sp.titel || 'Lesetheater', rollen: sp.rollen.slice(0, 2), zeilen: z });
      } else if (sp.typ === 'wuerfel') {
        var gut = function (a) { return Array.isArray(a) && a.length >= 2 && a.every(function (x) { return ok(x) && isStr(x.e) && isStr(x.t); }); };
        if (gut(sp.wer) && gut(sp.wo) && gut(sp.ding)) add('wuerfel', { wer: sp.wer, wo: sp.wo, ding: sp.ding });
      } else if (sp.typ === 'minibuch' && L.ex.minibuch) {
        if (isStr(sp.title) && list(sp.pages, 1) && ok(sp.q) && list(sp.q.opts, 2)) add('minibuch', { id: key, title: sp.title, pages: sp.pages.slice(), q: { q: sp.q.q, opts: sp.q.opts.slice(), ok: sp.q.ok }, e: isStr(sp.e) ? sp.e : '' });
      } else if (sp.typ === 'raetsel' && L.ex.raetsel) {
        if (list(sp.lines, 1) && Array.isArray(sp.opts) && sp.opts.length >= 2) add('raetsel', { id: key, lines: sp.lines.slice(), opts: sp.opts.map(function (o) { return { e: o.e, t: o.t }; }), ok: sp.ok });
      }
    } catch (e) { out = []; }
    return out;
  };
  L.ex.postTypes = TYPES.slice();
  L.ex.wortweise = wortweise;
  L.ex.gesichter = { html: gesichterHtml };
})(window.L = window.L || {});
