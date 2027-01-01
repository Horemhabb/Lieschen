/* Lieschen 4 – Die Tagespost (docs/TAGESPOST.md).
 * Jeden Tag bringt Postbote Emil ein Päckchen: ein Brief (mit Antwort), ein Kapitel der Wochengeschichte und ein
 * Spiel des Tages. Ein fertiges Päckchen bringt die Briefmarke des Tages und einen Schlüssel für die Schatzkiste.
 * Nichts verfällt: Liegengebliebene Post wartet im Postfach. Keine Serien, keine Zähler für Versäumtes.
 *
 * Inhalte: L.post.wochen[blatt-id].tage[0–6], L.post.zwischen[jahreszeit][0–1], L.post.schatz (js/post_*.js).
 * Kalender: L.store.week(datum) liefert Blatt und ersten Tag der Woche (bewegliche Feste wandern mit).
 * Speicher (klein halten, js/store.js verwirft Erweiterungsdaten mit mehr als 2000 Werten):
 *   ext.post = { v, start, du, lvl, m: { 'JJJJ-MM': '0370…' }, faecher: [ids], s0, intro, g, e }
 *     m: je Monat eine Zeichenkette mit 31 Ziffern, eine je Tag: 1 = Brief beantwortet, 2 = Kapitel gelesen,
 *     4 = Spiel gespielt (zusammengezählt; 7 = Päckchen fertig). Zwölf Werte im Jahr statt 365.
 *   ext.heft = { v, briefe: ['JJJJ-MM-TT|von|text'], texte: ['JJJJ-MM-TT|art|text'] }
 * Elternschalter: settings.post === false blendet die Post aus. Testdatum: ?datum=2027-01-02.
 */
(function (L) {
  'use strict';
  var P = L.post = L.post || {};
  P.wochen = P.wochen || {}; P.zwischen = P.zwischen || {}; P.schatz = P.schatz || [];

  var S = function () { return L.store.get(); };
  var esc = function (s) { return L.syl.esc(s); };
  function icon(n) { return L.ui && L.ui.icon ? L.ui.icon(n) : ''; }
  function say(t, o) { try { return L.speech.say(fill(t), o); } catch (e) { return Promise.resolve(); } }
  function snd(n) { try { L.speech.sound[n](); } catch (e) {} }
  function txt(t) { return L.syl.textHtml(fill(t)); }
  function qa(sel, el) { return [].slice.call(el.querySelectorAll(sel)); }
  function isObj(o) { return !!o && typeof o === 'object' && !Array.isArray(o); }
  function isStr(s) { return typeof s === 'string' && s.length > 0; }
  function rein(t, max) { return String(t == null ? '' : t).replace(/[<>|{}\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max || 300); }

  /* ---------- Die Leute im Dorf ---------- */
  var LEUTE = P.leute = {
    emil: { name: 'Postbote Emil', kurz: 'Emil', dein: 'Dein', lieb: 'Lieber', e: '📯', c: '#b5823b' },
    hanne: { name: 'Bäuerin Hanne', kurz: 'Hanne', dein: 'Deine', lieb: 'Liebe', e: '🐄', c: '#7d8f4e' },
    anselm: { name: 'Müller Anselm', kurz: 'Anselm', dein: 'Dein', lieb: 'Lieber', e: '🌾', c: '#c2a24a' },
    gesa: { name: 'Müllerin Gesa', kurz: 'Gesa', dein: 'Deine', lieb: 'Liebe', e: '🥨', c: '#b8763f' },
    jost: { name: 'Imker Jost', kurz: 'Jost', dein: 'Dein', lieb: 'Lieber', e: '🐝', c: '#d0a936' },
    agathe: { name: 'Kräuterfrau Agathe', kurz: 'Agathe', dein: 'Deine', lieb: 'Liebe', e: '🌿', c: '#5f8757' },
    jakob: { name: 'Opa Jakob', kurz: 'Opa Jakob', dein: 'Dein', lieb: 'Lieber', e: '🪓', c: '#8a6a48' },
    grete: { name: 'Oma Grete', kurz: 'Oma Grete', dein: 'Deine', lieb: 'Liebe', e: '🧶', c: '#a8596a' },
    till: { name: 'Till', kurz: 'Till', dein: 'Dein', lieb: 'Lieber', e: '🪁', c: '#4f7fa3' },
    konrad: { name: 'Schmied Konrad', kurz: 'Konrad', dein: 'Dein', lieb: 'Lieber', e: '🔨', c: '#5d6470' },
    ida: { name: 'Weberin Ida', kurz: 'Ida', dein: 'Deine', lieb: 'Liebe', e: '🧵', c: '#8a6fa8' },
    rosa: { name: 'Töpferin Rosa', kurz: 'Rosa', dein: 'Deine', lieb: 'Liebe', e: '🏺', c: '#b5603f' }
  };
  function wer(id) { return LEUTE[id] || LEUTE.emil; }
  var SPIEL = {
    diktat: ['Merk-Diktat', '✏️'], schild: ['Schilder-Werkstatt', '🔨'], geheim: ['Geheimschrift', '🔑'], satzbau: ['Satz-Werkstatt', '🧱'],
    zunge: ['Zungenbrecher', '👅'], theater: ['Lesetheater', '🎭'], wuerfel: ['Geschichten-Würfel', '🎲'],
    minibuch: ['Eine Geschichte', '📖'], raetsel: ['Ein Rätsel', '❓']
  };
  var TAGE = [['Sonntag', '#d8b75a'], ['Montag', '#8a7cb0'], ['Dienstag', '#b5523b'], ['Mittwoch', '#cdb75a'], ['Donnerstag', '#d4813f'], ['Freitag', '#62804a'], ['Samstag', '#4f6d8f']];
  var MONAT = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  var ZEIT = { winter: 'Winter', fruehling: 'Frühling', sommer: 'Sommer', herbst: 'Herbst' };

  /* ---------- Datum ---------- */
  function dkey(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function dvon(key) { var p = String(key).split('-'); return new Date(+p[0], +p[1] - 1, +p[2], 12); }
  function heute() { return dkey(L.store.now()); }
  function plus(key, n) { var d = dvon(key); return dkey(new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12)); }
  function abstand(a, b) { return Math.round((dvon(b) - dvon(a)) / 864e5); }
  function wann(key) {
    var n = abstand(key, heute()), d = dvon(key);
    if (n === 0) return 'heute'; if (n === 1) return 'gestern'; if (n === 2) return 'vorgestern';
    return 'vom ' + d.getDate() + '. ' + MONAT[d.getMonth()];
  }

  /* ---------- Speicher ---------- */
  var DATUM = /^\d{4}-\d{2}-\d{2}$/;
  function D() {
    var s = S(); if (!isObj(s.ext)) s.ext = {};
    var p = s.ext.post; if (!isObj(p)) p = s.ext.post = {};
    p.v = 1;
    if (!isStr(p.start) || !DATUM.test(p.start)) p.start = '';
    p.du = isStr(p.du) ? rein(p.du, 16) : '';
    p.lvl = p.lvl === 1 || p.lvl === 3 ? p.lvl : 2;
    // an Ort und Stelle aufräumen (kein neues Objekt: wer p.m schon in der Hand hat, schreibt sonst ins Leere)
    if (!isObj(p.m)) p.m = {};
    Object.keys(p.m).forEach(function (k) { if (!(/^\d{4}-\d{2}$/.test(k) && typeof p.m[k] === 'string' && /^[0-7]{31}$/.test(p.m[k]) && /[1-7]/.test(p.m[k]))) delete p.m[k]; });
    delete p.tage;
    p.faecher = (Array.isArray(p.faecher) ? p.faecher : []).filter(function (x, i, a) { return isStr(x) && /^sk_[a-z]{2}\d\d$/.test(x) && a.indexOf(x) === i; });
    p.s0 = typeof p.s0 === 'number' && isFinite(p.s0) ? Math.max(0, Math.round(p.s0)) : 0;
    p.intro = p.intro === true;
    return p;
  }
  function H() {
    var s = S(); if (!isObj(s.ext)) s.ext = {};
    var h = s.ext.heft; if (!isObj(h)) h = s.ext.heft = {};
    h.v = 1;
    ['briefe', 'texte'].forEach(function (k) {
      h[k] = (Array.isArray(h[k]) ? h[k] : []).filter(function (x) { return isStr(x) && /^\d{4}-\d{2}-\d{2}\|[a-z]+\|/.test(x) && !/[<>]/.test(x); }).slice(-150);
    });
    return h;
  }
  function eintrag(x) { var p = String(x).split('|'); return { d: p[0], art: p[1], text: p.slice(2).join(' ') }; }
  P.heft = function (art, text) {
    text = rein(text, 300); if (!text || !/^[a-z]+$/.test(art)) return;
    var h = H(); h.texte.push(heute() + '|' + art + '|' + text); h.texte = h.texte.slice(-150); L.store.save();
  };
  function du() { return D().du; }
  function fill(t) { t = String(t == null ? '' : t); return L.ui && L.ui.fill ? L.ui.fill(t) : t; }

  function on() { var st = S().settings || {}; return st.post !== false && !!S().companion && Object.keys(P.wochen).length > 0; }
  // Die Post beginnt mit dem ersten Tag der laufenden Woche: So lässt sich die Wochengeschichte von vorn lesen.
  function wochenbeginn(key) { var w = L.store.week(dvon(key)); return plus(key, -Math.min(6, Math.max(0, w.day - (w.week - 1) * 7))); }
  function start() {
    var p = D(), h = heute();
    if (!p.start) { p.start = wochenbeginn(h); p.s0 = L.store.totalStamps(); L.store.save(); }
    else if (abstand(p.start, h) < 0) { p.start = wochenbeginn(h); L.store.save(); }   // Uhr zurückgestellt (oder Testdatum)
    return p.start;
  }

  /* ---------- Der Tag ---------- */
  function tagInfo(key) {
    var d = dvon(key), wk = L.store.week(d), idx = wk.day - (wk.week - 1) * 7;
    var woche = P.wochen[wk.id], tag = null;
    if (idx >= 0 && idx < 7) tag = woche && Array.isArray(woche.tage) ? woche.tage[idx] : null;
    else if (idx >= 7) { var z = P.zwischen[wk.season]; tag = Array.isArray(z) ? z[idx - 7] : null; }
    var ok = isObj(tag) && isObj(tag.brief) && isObj(tag.kapitel) && isObj(tag.spiel) && isStr(tag.brief.text) && isStr(tag.kapitel.text);
    return { key: key, d: d, wk: wk, idx: idx, woche: woche || null, tag: ok ? tag : null, zw: idx >= 7, serie: idx < 7 && woche && isStr(woche.serie) ? woche.serie : '' };
  }
  var BIT = { b: 1, k: 2, s: 4 }, LEER = '0000000000000000000000000000000';
  function bits(key) { var m = D().m[key.slice(0, 7)]; return m ? +m.charAt(+key.slice(8) - 1) || 0 : 0; }
  function hat(key, c) { return (bits(key) & BIT[c]) !== 0; }
  function fertig(key) { return bits(key) === 7; }
  // liefert true, wenn das Päckchen damit gerade fertig geworden ist
  function setze(key, c) {
    if (!DATUM.test(key) || !BIT[c] || hat(key, c)) return false;
    var neu = bits(key) | BIT[c], p = D(), mk = key.slice(0, 7), t = +key.slice(8) - 1, m = p.m[mk] || LEER;
    p.m[mk] = m.slice(0, t) + neu + m.slice(t + 1); L.store.save();
    return fertig(key);
  }
  // Tage aus dem Speicher, deren Ziffer die Prüfung besteht (neueste zuerst); ohne Kalender, darum schnell
  function gemerkt(test) {
    var p = D(), out = [];
    Object.keys(p.m).sort().forEach(function (mk) { for (var t = 0; t < 31; t++) if (test(+p.m[mk].charAt(t))) out.push(mk + '-' + String(t + 1).padStart(2, '0')); });
    return out.reverse();
  }
  function fertige() { return gemerkt(function (z) { return z === 7; }); }
  // unfertige Päckchen seit dem ersten Post-Tag: die jüngsten zuerst gesucht (höchstens `max`), dann der Reihe nach
  function offene(max) {
    var a = start(), h = heute(), out = [], n = Math.min(abstand(a, h), 370);
    for (var i = 0; i <= n && out.length < (max || 400); i++) { var k = plus(h, -i); if (!fertig(k) && tagInfo(k).tag) out.push(k); }
    return out.reverse();
  }
  function schluessel() {
    var p = D(), verdient = fertige().length + Math.floor(Math.max(0, L.store.totalStamps() - p.s0) / 5);
    return Math.max(0, verdient - p.faecher.length);
  }
  function wartet() { var h = heute(); return on() && !!tagInfo(h).tag && !fertig(h); }

  /* ---------- Bausteine ---------- */
  function siegel(id, cls) { var w = wer(id); return '<span class="po-siegel ' + (cls || '') + '" style="--siegel:' + w.c + '" aria-hidden="true">' + w.e + '</span>'; }
  function markeHtml(key, cls) {
    var info = tagInfo(key), d = info.d, t = TAGE[d.getDay()];
    return '<span class="po-marke ' + (cls || '') + '" style="--marke:' + t[1] + '" role="img" aria-label="Briefmarke vom ' + d.getDate() + '. ' + MONAT[d.getMonth()] + '">' +
      '<span class="po-marke-bild" aria-hidden="true">' + esc((info.tag && info.tag.marke) || '✉️') + '</span>' +
      '<span class="po-marke-t">' + d.getDate() + '. ' + MONAT[d.getMonth()].slice(0, 3) + '.</span></span>';
  }
  function kopf(zurueck, rechts) {
    return '<header class="sub-head"><button type="button" class="btn soft back">' + icon(zurueck === 'Karte' ? 'karte' : 'zurueck') + '<span>' + zurueck + '</span></button>' + (rechts || '') + '</header>';
  }
  function zeit(t0) { try { L.store.addPractice(Math.min(Date.now() - t0, 5 * 60000)); } catch (e) {} }
  function ruhe() { try { if (L.ui.timeUp()) { L.ui.showRest(); return true; } } catch (e) {} return false; }
  function zurKarte() { L.ui.renderMap(false, S().sheet || 'dorf'); }
  function lesen(el, btn, saetze) {
    var liest = false;
    function mark(k) { qa('.chunk', el).forEach(function (c) { c.classList.toggle('reading', +c.dataset.k === k); }); }
    function aus() { liest = false; mark(-1); btn.innerHTML = icon('play') + '<span>Vorlesen</span>'; }
    btn.addEventListener('click', function () {
      if (liest) { L.speech.stop(); aus(); return; }
      liest = true; btn.innerHTML = icon('schliessen') + '<span>Stopp</span>';
      L.speech.sayList(saetze, function (k) { mark(k); }).then(function () { if (btn.isConnected) aus(); });
    });
  }
  function saetze(t) { return (L.ui.sentencesOf(fill(t)) || [fill(t)]).map(function (s) { return s.trim(); }); }
  function chunks(t) { return saetze(t).map(function (s, k) { return '<span class="chunk" data-k="' + k + '">' + L.syl.textHtml(s) + '</span>'; }).join(' '); }

  /* ======================================================================
     Das Postfach: das Päckchen eines Tages und die liegengebliebene Post
     ====================================================================== */
  function open(key) {
    if (!on()) { zurKarte(); return; }
    start();
    var p = D(), h = heute();
    if (!p.intro) { intro(function () { open(key); }); return; }
    key = key && tagInfo(key).tag ? key : h;
    var info = tagInfo(key), ist = key === h;
    var liegt = offene(14).filter(function (k) { return k !== key; }), mehr = liegt.length > 12; liegt = liegt.slice(-12);
    var erste = liegt.length && !Object.keys(p.m).length;
    var n = schluessel(), anrede = du() ? ', ' + du() : '';
    var emil;
    if (!info.tag) emil = 'Heute habe ich keine Post für dich. Morgen schaue ich wieder vorbei.';
    else if (fertig(key)) emil = ist ? 'Für heute ist alles ausgepackt. Morgen komme ich wieder!' : 'Dieses Päckchen ist ganz ausgepackt.';
    else if (!bits(key)) emil = ist ? 'Guten Tag' + anrede + '! Ich habe ein Päckchen für dich: einen Brief, eine Geschichte und ein Spiel.' + (erste ? ' Die Post der letzten Tage habe ich auch dabei.' : '') : 'Dieses Päckchen hat auf dich gewartet. Post läuft nicht weg.';
    else emil = 'Im Päckchen liegt noch etwas für dich.';
    var teil = function (c, bild, titel, unter) {
      var ok = hat(key, c);
      return '<button type="button" class="po-teil' + (ok ? ' po-ok' : '') + '" data-t="' + c + '">' + bild +
        '<span class="po-teil-t"><b>' + esc(titel) + '</b><span>' + esc(unter) + '</span></span>' +
        '<span class="po-teil-ok" aria-hidden="true">' + (ok ? icon('haken') : icon('play')) + '</span>' + (ok ? '<span class="sr-only">erledigt</span>' : '') + '</button>';
    };
    var paeck = '';
    if (info.tag) {
      var t = info.tag, sp = SPIEL[t.spiel.typ] || ['Spiel', '🎲'];
      paeck = '<section class="po-paeck" aria-label="Päckchen">' +
        '<div class="po-paeck-kopf">' + markeHtml(key, fertig(key) ? '' : 'po-marke-blass') + '<h2>' + (ist ? 'Das Päckchen von heute' : 'Päckchen ' + wann(key)) + '</h2></div>' +
        teil('b', siegel(t.brief.von), 'Ein Brief', 'von ' + wer(t.brief.von).name) +
        teil('k', '<span class="po-teil-bild" aria-hidden="true">📖</span>', info.serie || 'Eine kleine Geschichte', info.zw ? fill(t.kapitel.titel) : 'Teil ' + (info.idx + 1) + ' von 7: ' + fill(t.kapitel.titel)) +
        teil('s', '<span class="po-teil-bild" aria-hidden="true">' + sp[1] + '</span>', 'Spiel des Tages', sp[0]) +
        '</section>';
    }
    var el = L.ui.screen('po po-postfach', kopf('Karte',
        '<div class="po-kopf-r"><button type="button" class="btn soft po-zur-mappe">' + icon('buch') + '<span>Mappe</span></button>' +
        '<button type="button" class="btn soft po-zur-kiste">' + icon('schloss') + '<span>Schatzkiste</span>' + (n ? '<b class="po-zahl">' + n + '</b>' : '') + '</button></div>') +
      '<h1>Tagespost</h1>' +
      '<div class="po-emil">' + siegel('emil', 'po-siegel-gross') + '<div class="greet-bubble"><p>' + esc(emil) + '</p></div></div>' +
      paeck +
      (!ist ? '<div class="row"><button type="button" class="btn soft po-heute">' + icon('zurueck') + '<span>Zur Post von heute</span></button></div>' : '') +
      (liegt.length ? '<section class="po-liegt"><h2>Im Postfach wartet noch</h2><ul>' + liegt.slice(0, 12).map(function (k) {
        var i2 = tagInfo(k);
        return '<li><button type="button" class="po-alt" data-k="' + k + '">' + markeHtml(k, 'po-marke-klein po-marke-blass') +
          '<span class="po-alt-t"><b>Päckchen ' + wann(k) + '</b><span>' + esc(i2.serie ? i2.serie + ', Teil ' + (i2.idx + 1) : 'Brief, Geschichte und Spiel') + '</span></span></button></li>';
      }).join('') + '</ul>' + (mehr ? '<p class="note">Ältere Päckchen kommen nach, wenn diese ausgepackt sind.</p>' : '') + '</section>' : '') +
      (ist && info.tag ? '<p class="po-morgen">' + (fertig(key) ? 'Morgen bringt Emil ein neues Päckchen.' : 'Jeden Tag bringt Emil ein neues Päckchen.') + '</p>' : '') +
      '<div class="po-stufe" role="group" aria-label="Stufe der Post"><span>Stufe</span>' + [1, 2, 3].map(function (l) {
        return '<button type="button" class="po-stufe-btn' + (p.lvl === l ? ' an' : '') + '" data-l="' + l + '" aria-pressed="' + (p.lvl === l) + '" aria-label="Stufe ' + l + '">' + new Array(l + 1).join('★') + '</button>'; }).join('') + '</div>');
    el.querySelector('.back').addEventListener('click', zurKarte);
    el.querySelector('.po-zur-mappe').addEventListener('click', function () { snd('tap'); mappe(); });
    el.querySelector('.po-zur-kiste').addEventListener('click', function () { snd('tap'); kiste(); });
    var hb = el.querySelector('.po-heute'); if (hb) hb.addEventListener('click', function () { open(); });
    qa('.po-teil', el).forEach(function (b) {
      b.addEventListener('click', function () { snd('tap'); ({ b: brief, k: kapitel, s: spiel })[b.dataset.t](key); });
    });
    qa('.po-alt', el).forEach(function (b) { b.addEventListener('click', function () { snd('tap'); open(b.dataset.k); }); });
    qa('.po-stufe-btn', el).forEach(function (b) {
      b.addEventListener('click', function () { D().lvl = +b.dataset.l; L.store.save(); snd('tap'); qa('.po-stufe-btn', el).forEach(function (x) { x.classList.toggle('an', x === b); x.setAttribute('aria-pressed', x === b); }); });
    });
    if (p.g !== h && ist) { p.g = h; L.store.save(); say(emil); }
  }
  // nach einem Teil: zurück zum Päckchen oder, wenn es gerade fertig wurde, zur Belohnung
  function nachTeil(key, neu) { if (neu) belohnung(key); else open(key); }

  function intro(dann) {
    var m = L.ui.modal(
      '<div class="po-intro">' + siegel('emil', 'po-siegel-gross') + '<h2>Neu im Dorf: die Tagespost</h2>' +
      '<p class="modal-text">Ich bin Emil, der Postbote. Ab heute bringe ich dir jeden Tag ein kleines Päckchen: einen Brief, eine Geschichte und ein Spiel.</p>' +
      '<p class="modal-text"><b>Wie sollen dich die Leute im Dorf nennen?</b></p>' +
      '<div class="po-intro-feld"></div>' +
      '<p class="note small">Der Name bleibt nur auf diesem Gerät.</p>' +
      '<div class="row"><button type="button" class="btn soft po-spaeter">Ohne Namen</button><button type="button" class="btn primary po-los">Los geht’s</button></div></div>', 'po-modal');
    var feld = L.tasten.feld(m.querySelector('.po-intro-feld'), { max: 14, platz: 'Dein Name', label: 'Dein Name für die Post', wert: D().du });
    function zu(name) { var p = D(); p.intro = true; p.du = rein(name, 14); L.store.save(); L.ui.closeModal(); dann(); }
    m.querySelector('.po-spaeter').addEventListener('click', function () { zu(''); });
    m.querySelector('.po-los').addEventListener('click', function () { zu(feld.get()); });
    say('Ich bin Emil, der Postbote. Ab heute bringe ich dir jeden Tag ein kleines Päckchen. Wie sollen dich die Leute im Dorf nennen?');
  }

  /* ======================================================================
     Der Brief und die Antwort
     ====================================================================== */
  function antwortAuf(key) {
    var list = H().briefe, r = null;
    list.forEach(function (x) { var e = eintrag(x); if (e.d === key) r = e; });
    return r;
  }
  function brief(key, ausMappe) {
    var info = tagInfo(key); if (!info.tag) { open(); return; }
    if (!hat(key, 'b') && ruhe()) return;
    var b = info.tag.brief, w = wer(b.von), ant = antwortAuf(key), t0 = Date.now();
    var el = L.ui.screen('po po-briefseite', kopf(ausMappe ? 'Mappe' : 'Post') +
      '<article class="po-brief">' + siegel(b.von, 'po-siegel-gross') +
        '<p class="po-anrede">' + esc(du() ? 'Hallo ' + du() + '!' : 'Hallo!') + '</p>' +
        '<p class="po-brief-t story-text">' + chunks(b.text) + '</p>' +
        '<p class="po-gruss">' + esc(w.dein + ' ' + w.name) + '</p>' +
        '<div class="row po-brief-knopf"><button type="button" class="btn soft read-all">' + icon('play') + '<span>Vorlesen</span></button></div>' +
      '</article>' +
      '<section class="po-frage"><h1 class="po-frage-t">' + esc(w.kurz + ' fragt: ') + txt(b.frage) + '</h1>' +
        (ant ? '<div class="po-bogen po-bogen-fertig"><p class="po-anrede">' + esc(w.lieb + ' ' + w.kurz + ',') + '</p><p class="po-bogen-t">' + esc(ant.text) + '</p><p class="po-gruss">' + esc(du() ? 'Viele Grüße von ' + du() : 'Viele Grüße') + '</p></div>' +
          '<p class="note">Dein Brief ist unterwegs.</p>'
          : '<div class="row"><button type="button" class="btn primary big po-antworten">' + icon('blatt') + '<span>Antworten</span></button></div>') +
      '</section>');
    var bt = el.querySelector('.po-brief-t'); L.ui.bindWords(bt);
    lesen(el, el.querySelector('.read-all'), saetze(b.text));
    el.querySelector('.back').addEventListener('click', function () { zeit(t0); if (ausMappe) mappe('briefe'); else open(key); });
    var a = el.querySelector('.po-antworten'); if (a) a.addEventListener('click', function () { zeit(t0); snd('tap'); antwort(key); });
  }
  function antwort(key) {
    var info = tagInfo(key); if (!info.tag) { open(); return; }
    var b = info.tag.brief, w = wer(b.von), lvl = D().lvl, modus = lvl === 1 ? 'wahl' : 'selbst', text = '', t0 = Date.now();
    var el = L.ui.screen('po po-antwort', kopf('Brief') +
      '<h1>' + esc('Dein Brief an ' + w.kurz) + '</h1>' +
      '<p class="po-frage-klein">' + txt(b.frage) + '</p>' +
      '<div class="po-modus" role="group" aria-label="Wie möchtest du antworten?"><button type="button" class="po-modus-btn" data-m="wahl">Satz aussuchen</button><button type="button" class="po-modus-btn" data-m="selbst">Selbst schreiben</button></div>' +
      '<div class="po-bogen"><p class="po-anrede">' + esc(w.lieb + ' ' + w.kurz + ',') + '</p><p class="po-bogen-t" aria-live="polite"></p><p class="po-gruss">' + esc(du() ? 'Viele Grüße von ' + du() : 'Viele Grüße') + '</p></div>' +
      '<div class="po-wahl">' + b.wahl.map(function (s, i) { return '<button type="button" class="po-wahl-btn" data-i="' + i + '">' + txt(s) + '</button>'; }).join('') + '</div>' +
      '<div class="po-schreib"></div>' +
      '<div class="row po-senden-reihe"><button type="button" class="btn primary big po-senden" disabled>' + icon('play') + '<span>Brief abschicken</span></button></div>');
    var bogen = el.querySelector('.po-bogen-t'), senden = el.querySelector('.po-senden'), wahlEl = el.querySelector('.po-wahl'), schreib = el.querySelector('.po-schreib');
    var startText = rein(b.start, 60);
    var feld = L.tasten.feld(schreib, { max: 160, zeilen: 3, wert: startText + ' ', chips: b.woerter, label: 'Dein Brief', platz: startText + ' …', leerImmer: false,
      onChange: function (v) { if (modus === 'selbst') { text = v; mal(); } } });
    feld.el.classList.add('lt-ohne-feld');
    function genug() {
      if (modus === 'wahl') return !!text;
      var v = rein(text), mehr = v.length > startText.length + 2 && v.split(/\s+/).length >= startText.split(/\s+/).length + 1;
      return mehr || (v.split(/\s+/).length >= 3 && v.indexOf(startText) !== 0);
    }
    function mal() {
      qa('.po-modus-btn', el).forEach(function (x) { x.classList.toggle('an', x.dataset.m === modus); x.setAttribute('aria-pressed', x.dataset.m === modus); });
      wahlEl.hidden = modus !== 'wahl'; schreib.hidden = modus !== 'selbst';
      bogen.innerHTML = text ? esc(text) + (modus === 'selbst' ? '<span class="lt-caret" aria-hidden="true"></span>' : '') : '<span class="po-leer">' + (modus === 'wahl' ? 'Tipp einen Satz an.' : '…') + '</span>';
      senden.disabled = !genug();
    }
    qa('.po-modus-btn', el).forEach(function (x) {
      x.addEventListener('click', function () { modus = x.dataset.m; text = modus === 'selbst' ? feld.get() : ''; qa('.po-wahl-btn', el).forEach(function (y) { y.classList.remove('an'); }); snd('tap'); mal(); });
    });
    qa('.po-wahl-btn', el).forEach(function (x) {
      x.addEventListener('click', function () { text = L.syl.clean(fill(b.wahl[+x.dataset.i])); qa('.po-wahl-btn', el).forEach(function (y) { y.classList.toggle('an', y === x); }); snd('tap'); mal(); });
    });
    el.querySelector('.back').addEventListener('click', function () { brief(key); });
    senden.addEventListener('click', function () {
      if (!genug()) return;
      var v = rein(text, 200); if (modus === 'selbst' && !/[.!?]$/.test(v)) v += '.';
      var h = H(); h.briefe = h.briefe.filter(function (x) { return eintrag(x).d !== key; });
      h.briefe.push(key + '|' + b.von + '|' + v); h.briefe = h.briefe.slice(-150);
      var neu = setze(key, 'b'); L.store.save(); zeit(t0);
      senden.disabled = true; el.querySelector('.po-bogen').classList.add('po-fliegt'); snd('unlock');
      var satz = 'Dein Brief ist unterwegs zu ' + w.kurz + '.';
      Promise.all([say(satz), L.speech.wait(1100)]).then(function () { if (el.isConnected) nachTeil(key, neu); });
    });
    text = modus === 'selbst' ? feld.get() : '';
    mal();
    say(modus === 'wahl' ? 'Such dir einen Satz aus. Oder schreib selbst.' : 'Schreib ' + w.kurz + ' einen Satz. Die Wörter oben helfen dir.');
  }

  /* ======================================================================
     Das Kapitel
     ====================================================================== */
  function kapitel(key, ausBuch) {
    var info = tagInfo(key); if (!info.tag) { open(); return; }
    if (!hat(key, 'k') && ruhe()) return;
    var k = info.tag.kapitel, f = k.frage, schon = hat(key, 'k'), t0 = Date.now(), fehl = 0;
    var syl = S().settings.syl;
    var frueher = [];
    if (!info.zw) for (var i = 0; i < info.idx; i++) { var ki = plus(key, i - info.idx), ti = tagInfo(ki); if (ti.tag && ti.wk.id === info.wk.id) frueher.push(ti); }
    var el = L.ui.screen('po reader po-kapitelseite', kopf(ausBuch ? 'Buch' : 'Post',
        syl === 'zuschaltbar' ? '<button type="button" class="icon-btn syl-toggle" aria-pressed="false">' + icon('silben') + '<span>Silben</span></button>' : '') +
      '<article class="story' + (syl === 'immer' ? ' syl-on' : '') + '"><p class="ch-kicker">' + esc(info.zw ? 'Eine kleine Geschichte' : info.serie + ' · Teil ' + (info.idx + 1) + ' von 7') + '</p>' +
        '<h1>' + txt(k.titel) + '</h1><p class="story-text">' + chunks(k.text) + '</p></article>' +
      '<div class="row po-kap-knoepfe">' + (frueher.length ? '<button type="button" class="btn soft po-bisher">' + icon('buch') + '<span>Was bisher geschah</span></button>' : '') +
        '<button type="button" class="btn soft read-all">' + icon('play') + '<span>Vorlesen</span></button></div>' +
      '<section class="po-kfrage' + (schon ? ' po-geloest' : '') + '"><h2 class="po-kfrage-q">' + txt(f.q) + '</h2>' +
        '<div class="po-kopts">' + f.opts.map(function (o, i2) { return '<button type="button" class="po-kopt' + (schon && i2 === f.ok ? ' right' : '') + '" data-i="' + i2 + '"' + (schon ? ' disabled' : '') + '>' + txt(o) + '</button>'; }).join('') + '</div>' +
        '<p class="po-kmsg" role="status"></p>' +
        '<div class="row"><button type="button" class="btn primary po-kweiter"' + (schon ? '' : ' hidden') + '><span>Weiter</span>' + icon('play') + '</button></div></section>');
    var story = el.querySelector('.story');
    L.ui.bindWords(story);
    lesen(el, el.querySelector('.read-all'), saetze(k.text));
    var st = el.querySelector('.syl-toggle');
    if (st) st.addEventListener('click', function () { var an = !story.classList.contains('syl-on'); story.classList.toggle('syl-on', an); st.setAttribute('aria-pressed', an); });
    var bb = el.querySelector('.po-bisher');
    if (bb) bb.addEventListener('click', function () {
      snd('tap');
      var m = L.ui.modal('<h2>Was bisher geschah</h2><div class="po-bisher-liste">' + frueher.map(function (ti) {
        return '<h3>' + txt(ti.tag.kapitel.titel) + '</h3><p>' + txt(ti.tag.kapitel.text) + '</p>'; }).join('') + '</div><div class="row"><button type="button" class="btn primary close-m">Weiterlesen</button></div>', 'po-modal po-modal-breit');
      L.ui.bindWords(m.querySelector('.po-bisher-liste'));
      m.querySelector('.close-m').addEventListener('click', L.ui.closeModal);
    });
    function weg() { zeit(t0); if (ausBuch) L.ui.renderBook(); else open(key); }
    el.querySelector('.back').addEventListener('click', weg);
    var msg = el.querySelector('.po-kmsg'), weiter = el.querySelector('.po-kweiter'), neu = false;
    qa('.po-kopt', el).forEach(function (b) {
      b.addEventListener('click', function () {
        if (+b.dataset.i === f.ok) {
          qa('.po-kopt', el).forEach(function (x) { x.disabled = true; }); b.classList.add('right');
          neu = setze(key, 'k'); snd('good');
          var lob = ['Genau. Du hast gut gelesen.', 'Richtig, so steht es in der Geschichte.', 'Ja! Gut aufgepasst.'][Math.floor(Math.random() * 3)];
          if (info.idx < 6 && !info.zw) lob += ' Morgen geht die Geschichte weiter.';
          msg.textContent = lob; msg.className = 'po-kmsg good'; weiter.hidden = false; say(lob);
        } else {
          fehl++; b.disabled = true; b.classList.add('nope'); snd('soft');
          var hin = 'Lies noch einmal nach. Die Antwort steht in der Geschichte.';
          if (fehl >= 2) {
            // die Stelle im Text leise zeigen
            var ziel = L.syl.clean(fill(f.opts[f.ok])).toLowerCase().split(/\s+/).filter(function (x) { return x.length > 3; });
            var ch = qa('.chunk', el).filter(function (c) { var t = c.textContent.toLowerCase(); return ziel.some(function (z) { return t.indexOf(z.slice(0, Math.max(4, z.length - 2))) >= 0; }); })[0];
            if (ch) { ch.classList.add('po-stelle'); hin = 'Schau, ich habe dir die Stelle hell gemacht. Lies sie noch einmal.'; try { ch.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }
          }
          msg.textContent = hin; msg.className = 'po-kmsg soft'; say(hin);
        }
      });
    });
    weiter.addEventListener('click', function () { zeit(t0); if (ausBuch) L.ui.renderBook(); else nachTeil(key, neu); });
  }

  /* ======================================================================
     Das Spiel des Tages
     ====================================================================== */
  function spiel(key) {
    var info = tagInfo(key); if (!info.tag) { open(); return; }
    if (ruhe()) return;
    var items = L.ex && L.ex.postItems ? L.ex.postItems(info.tag.spiel, key, D().lvl) : [];
    if (!items.length) { open(key); return; }
    L.ui.playItems({ items: items, level: D().lvl, name: 'Spiel des Tages',
      onDone: function () { var neu = setze(key, 's'); nachTeil(key, neu); },
      onQuit: function () { open(key); } });
  }

  /* ======================================================================
     Belohnung: Briefmarke und Schlüssel
     ====================================================================== */
  function belohnung(key) {
    var el = L.ui.screen('po po-fest',
      '<div class="po-fest-mitte">' + markeHtml(key, 'po-marke-gross') +
      '<h1>Päckchen ausgepackt!</h1>' +
      '<p class="lead">Die Briefmarke klebt jetzt in deinem Album. Und im Päckchen lag noch etwas: ein Schlüssel für die Schatzkiste.</p>' +
      '<div class="po-schluessel-bild" aria-hidden="true">🔑</div>' +
      '<div class="row"><button type="button" class="btn primary big po-zur-kiste">' + icon('schloss') + '<span>Zur Schatzkiste</span></button>' +
      '<button type="button" class="btn soft po-zur-post">' + icon('zurueck') + '<span>Postfach</span></button>' +
      '<button type="button" class="btn soft po-karte">' + icon('karte') + '<span>Zur Karte</span></button></div></div>');
    setTimeout(function () { snd('stamp'); }, 350); setTimeout(function () { snd('unlock'); }, 1000);
    L.speech.wait(600).then(function () { if (el.isConnected) say('Päckchen ausgepackt! Die Briefmarke klebt in deinem Album. Und du hast einen Schlüssel für die Schatzkiste.'); });
    el.querySelector('.po-zur-kiste').addEventListener('click', function () { kiste(); });
    el.querySelector('.po-zur-post').addEventListener('click', function () { open(); });
    el.querySelector('.po-karte').addEventListener('click', zurKarte);
  }

  /* ======================================================================
     Die Schatzkiste: ein Setzkasten mit 40 Fächern je Jahreszeit
     ====================================================================== */
  function fachVon(id) { for (var i = 0; i < P.schatz.length; i++) if (P.schatz[i] && P.schatz[i].id === id) return P.schatz[i]; return null; }
  function fachTitel(x) {
    var sp = SPIEL[x.typ] || ['Ein Extra', '🎁'];
    if (x.typ === 'minibuch') return 'Eine Geschichte: „' + fill(x.title) + '“';
    if (x.typ === 'theater') return 'Ein Theaterstück: „' + fill(x.titel) + '“';
    if (x.typ === 'zunge') return 'Zwei Zungenbrecher';
    if (x.typ === 'geheim') return 'Eine geheime Botschaft';
    return sp[0];
  }
  function kiste(zeitWahl) {
    if (!on()) { zurKarte(); return; }
    var p = D(), jetzt = L.store.season(), se = zeitWahl || jetzt, n = schluessel();
    var list = P.schatz.filter(function (x) { return isObj(x) && x.zeit === se && isStr(x.id); });
    var andere = Object.keys(ZEIT).filter(function (z) { return z !== se && (z === jetzt || p.faecher.some(function (id) { var f = fachVon(id); return f && f.zeit === z; })); });
    var offenAlle = list.length > 0 && list.every(function (x) { return p.faecher.indexOf(x.id) >= 0; });
    var satz = !list.length ? 'Dieser Kasten ist noch leer.'
      : (se !== jetzt ? 'Das ist der Kasten vom ' + ZEIT[se] + '. Was schon offen ist, kannst du immer wieder ansehen.'
        : (offenAlle ? 'Alle Fächer sind offen. Wenn die Jahreszeit wechselt, steht hier ein neuer Kasten.'
          : (n ? 'Du hast ' + (n === 1 ? 'einen Schlüssel' : n + ' Schlüssel') + '. Such dir ein Fach aus!' : 'Jedes fertige Päckchen bringt einen Schlüssel. Dann geht hier ein Fach auf.')));
    var el = L.ui.screen('po po-kiste', kopf('Post') +
      '<h1>Schatzkiste</h1>' +
      '<p class="lead po-kiste-satz"><span class="po-kiste-zahl" aria-hidden="true">🔑 ' + n + '</span> ' + esc(satz) + '</p>' +
      '<div class="po-kasten po-kasten-' + se + '" role="group" aria-label="' + ZEIT[se] + 'kasten">' + list.map(function (x, i) {
        var offen = p.faecher.indexOf(x.id) >= 0, sp = SPIEL[x.typ] || ['Extra', '🎁'];
        return '<button type="button" class="po-fach' + (offen ? ' po-offen' : '') + '" data-id="' + esc(x.id) + '" aria-label="Fach ' + (i + 1) + (offen ? ': ' + esc(fachTitel(x)) : ', verschlossen') + '">' +
          (offen ? '<span class="po-fach-e" aria-hidden="true">' + esc(isStr(x.e) && x.typ === 'minibuch' ? x.e : sp[1]) + '</span>' : '<span class="po-fach-loch" aria-hidden="true"></span>') +
          '<span class="po-fach-nr" aria-hidden="true">' + (i + 1) + '</span></button>';
      }).join('') + '</div>' +
      (andere.length ? '<div class="row po-kasten-wahl">' + andere.map(function (z) { return '<button type="button" class="btn soft" data-z="' + z + '">' + (z === jetzt ? 'Zum Kasten von jetzt' : ZEIT[z] + 'kasten') + '</button>'; }).join('') + '</div>' : ''));
    el.querySelector('.back').addEventListener('click', function () { open(); });
    qa('.po-kasten-wahl button', el).forEach(function (b) { b.addEventListener('click', function () { snd('tap'); kiste(b.dataset.z === jetzt ? '' : b.dataset.z); }); });
    qa('.po-fach', el).forEach(function (b) {
      b.addEventListener('click', function () {
        var x = fachVon(b.dataset.id); if (!x) return;
        if (D().faecher.indexOf(x.id) >= 0) { zeige(x, false); return; }
        if (se !== jetzt) { var t1 = 'Dieses Fach schläft, bis wieder ' + ZEIT[se] + ' ist.'; shake(b); L.ui.showBubble && 0; hinweis(el, t1); return; }
        if (schluessel() < 1) { shake(b); hinweis(el, 'Dafür brauchst du einen Schlüssel. In jedem fertigen Päckchen von Emil steckt einer.'); return; }
        D().faecher.push(x.id); L.store.save(); snd('unlock');
        b.classList.add('po-offen', 'po-neu');
        zeige(x, true);
      });
    });
    function zeige(x, neu) {
      var sp = SPIEL[x.typ] || ['Extra', '🎁'];
      var m = L.ui.modal('<div class="po-fund"><div class="po-fund-e" aria-hidden="true">' + esc(isStr(x.e) && x.typ === 'minibuch' ? x.e : sp[1]) + '</div>' +
        '<h2>' + (neu ? 'Im Fach liegt …' : 'Aus deiner Schatzkiste') + '</h2><p class="modal-text">' + esc(fachTitel(x)) + '</p>' +
        '<div class="row"><button type="button" class="btn soft close-m">Später</button><button type="button" class="btn primary po-fund-los">' + icon('play') + '<span>Ansehen</span></button></div></div>', 'po-modal');
      m.querySelector('.close-m').addEventListener('click', function () { L.ui.closeModal(); kiste(zeitWahl); });
      m.querySelector('.po-fund-los').addEventListener('click', function () { L.ui.closeModal(); fachSpielen(x, zeitWahl); });
      say((neu ? 'Im Fach liegt: ' : '') + fachTitel(x).replace(/[„“]/g, ''));
    }
  }
  function shake(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
  function hinweis(el, text) { var s = el.querySelector('.po-kiste-satz'); if (s) { s.lastChild.textContent = ' ' + text; } snd('soft'); say(text); }
  function fachSpielen(x, zeitWahl) {
    if (ruhe()) return;
    var items = L.ex && L.ex.postItems ? L.ex.postItems(x, x.id, D().lvl) : [];
    if (!items.length) { kiste(zeitWahl); return; }
    L.ui.playItems({ items: items, level: D().lvl, name: 'Schatzkiste', onDone: function () { kiste(zeitWahl); }, onQuit: function () { kiste(zeitWahl); } });
  }

  /* ======================================================================
     Die Mappe: Briefmarken, Briefe, Heft
     ====================================================================== */
  var ART = { satz: 'Mein Satz', geschichte: 'Meine Geschichte', tagebuch: 'Tagebuch', botschaft: 'Geheime Botschaft' };
  var FRAGEN = ['Was war heute schön?', 'Was hast du heute draußen gesehen?', 'Worauf freust du dich morgen?', 'Was hast du heute gelernt?', 'Wem hast du heute geholfen?',
    'Was hast du heute gespielt?', 'Welches Tier hast du heute gesehen?', 'Was hat dich heute zum Lachen gebracht?', 'Wie war das Wetter heute?', 'Was hast du heute gegessen?'];
  function mappe(tab) {
    tab = tab || 'marken';
    var done = fertige(), h = H();
    var innen;
    if (tab === 'marken') {
      innen = done.length ? '<div class="po-album">' + done.map(function (k) { return markeHtml(k); }).join('') + '</div>' +
        '<p class="note">' + (done.length === 1 ? 'Eine Briefmarke' : done.length + ' Briefmarken') + '. Jedes fertige Päckchen bringt eine neue.</p>'
        : '<p class="lead">Dein Album ist noch leer. Die erste Briefmarke gibt es, wenn ein Päckchen ganz ausgepackt ist.</p>';
    } else if (tab === 'briefe') {
      var bl = gemerkt(function (z) { return (z & 1) !== 0; }).filter(function (k) { return !!tagInfo(k).tag; });
      innen = bl.length ? '<ul class="po-liste">' + bl.map(function (k) {
        var t = tagInfo(k).tag.brief;
        return '<li><button type="button" class="po-alt po-brief-zeile" data-k="' + k + '">' + siegel(t.von) + '<span class="po-alt-t"><b>' + esc('Brief von ' + wer(t.von).name) + '</b><span>' + esc(wann(k)) + '</span></span></button></li>';
      }).join('') + '</ul>' : '<p class="lead">Hier sammeln sich die Briefe, auf die du geantwortet hast.</p>';
    } else {
      var tx = h.texte.map(eintrag).reverse();
      innen = '<div class="row"><button type="button" class="btn primary po-tagebuch">' + icon('blatt') + '<span>Ins Tagebuch schreiben</span></button></div>' +
        (tx.length ? '<ul class="po-heft">' + tx.map(function (e) {
          return '<li><span class="po-heft-art">' + esc((ART[e.art] || 'Text') + ' · ' + wann(e.d)) + '</span><p class="po-heft-t">' + L.syl.textHtml(e.text) + '</p></li>'; }).join('') + '</ul>'
          : '<p class="lead">In dein Heft kommt alles, was du selbst schreibst: Sätze, Geschichten und dein Tagebuch.</p>');
    }
    var el = L.ui.screen('po po-mappe', kopf('Post') + '<h1>Meine Mappe</h1>' +
      '<nav class="tabs po-tabs" role="tablist">' + [['marken', 'Briefmarken'], ['briefe', 'Briefe'], ['heft', 'Mein Heft']].map(function (t) {
        return '<button type="button" role="tab" class="tab' + (t[0] === tab ? ' on' : '') + '" aria-selected="' + (t[0] === tab) + '" data-t="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</nav>' +
      '<div class="po-mappe-innen">' + innen + '</div>');
    el.querySelector('.back').addEventListener('click', function () { open(); });
    qa('.tab', el).forEach(function (b) { b.addEventListener('click', function () { snd('tap'); mappe(b.dataset.t); }); });
    qa('.po-brief-zeile', el).forEach(function (b) { b.addEventListener('click', function () { snd('tap'); brief(b.dataset.k, true); }); });
    var hl = el.querySelector('.po-heft'); if (hl) L.ui.bindWords(hl);
    var tb = el.querySelector('.po-tagebuch'); if (tb) tb.addEventListener('click', function () { snd('tap'); tagebuch(); });
  }
  function tagebuch() {
    var d = L.store.now(), frage = FRAGEN[(d.getDate() + d.getMonth() * 3) % FRAGEN.length];
    var el = L.ui.screen('po po-tagebuchseite', kopf('Mappe') + '<h1>Mein Tagebuch</h1><p class="lead po-tb-frage">' + esc(frage) + '</p><div class="po-schreib"></div>' +
      '<div class="row"><button type="button" class="btn primary big po-tb-fertig" disabled>' + icon('haken') + '<span>Ins Heft</span></button></div>');
    var btn = el.querySelector('.po-tb-fertig');
    var feld = L.tasten.feld(el.querySelector('.po-schreib'), { max: 220, zeilen: 3, platz: 'Heute …', label: 'Dein Tagebuch',
      chips: ['Heute', 'Ich habe', 'Draußen', 'Am schönsten war', 'Ich freue mich auf', 'und', 'weil'],
      onChange: function (v) { btn.disabled = rein(v).split(/\s+/).length < 3; } });
    el.querySelector('.back').addEventListener('click', function () { mappe('heft'); });
    btn.addEventListener('click', function () { var v = rein(feld.get(), 220); if (!v) return; P.heft('tagebuch', v); snd('good'); mappe('heft'); });
    say(frage);
  }

  /* ======================================================================
     Andocken: Startseite, Rundenende, Buch, Elternbereich
     ====================================================================== */
  L.ext = L.ext || [];
  L.ext.push({
    id: 'post',
    homeActions: function () {
      if (!on()) return '';
      var n = schluessel();
      return wartet() ? '<button type="button" class="btn primary po-home po-home-wartet">' + siegel('emil') + '<span>Post ist da!</span></button>'
        : '<button type="button" class="btn soft po-home">' + siegel('emil') + '<span>Postfach</span>' + (n ? '<b class="po-zahl">' + n + '</b>' : '') + '</button>';
    },
    greetingTop: function () {
      if (!wartet() || D().g === heute()) return '';
      return 'Emil war da! Ein Päckchen wartet auf dich.';
    },
    afterMap: function (el) {
      if (!on()) return;
      start();
      var b = el.querySelector('.po-home');
      if (b) b.addEventListener('click', function () { snd('tap'); open(); });
      // wenn Post wartet, ist sie der Hauptknopf
      var g = el.querySelector('.go-sug'); if (g && wartet()) { g.classList.remove('primary'); g.classList.add('soft'); }
    },
    endCards: function () {
      if (!on()) return '';
      var p = D(), neu = L.store.totalStamps() - p.s0, out = '';
      if (neu > 0 && neu % 5 === 0) out += '<div class="end-card po-end"><span class="end-card-icon" aria-hidden="true">🔑</span><div><h3>Ein Schlüssel!</h3><p>Fünf neue Stempel: Das gibt einen Schlüssel für die Schatzkiste.</p>' +
        '<button type="button" class="btn soft po-end-kiste">' + icon('schloss') + '<span>Zur Schatzkiste</span></button></div></div>';
      if (wartet() && p.e !== heute()) {
        p.e = heute(); L.store.save();
        out += '<div class="end-card po-end"><span class="end-card-icon">' + siegel('emil') + '</span><div><h3>Post für dich</h3><p>Emil hat heute ein Päckchen gebracht.</p>' +
          '<button type="button" class="btn soft po-end-post">' + icon('play') + '<span>Zur Post</span></button></div></div>';
      }
      return out;
    },
    afterEnd: function (el) {
      var a = el.querySelector('.po-end-kiste'); if (a) a.addEventListener('click', function () { kiste(); });
      var b = el.querySelector('.po-end-post'); if (b) b.addEventListener('click', function () { open(); });
    },
    bookParts: function () {
      if (!on()) return null;
      var gelesen = gemerkt(function (z) { return (z & 2) !== 0; }).filter(function (k) { return !!tagInfo(k).tag; }).reverse();
      if (!gelesen.length) return null;
      var gruppen = [], nach = {};
      gelesen.forEach(function (k) {
        var i = tagInfo(k), id = i.zw ? 'zw' + k : i.wk.id + i.wk.start.getFullYear();
        if (!nach[id]) { nach[id] = { titel: i.serie || fill(i.tag.kapitel.titel), tage: [] }; gruppen.push(nach[id]); }
        nach[id].tage.push(i);
      });
      return { title: 'Postgeschichten', html: gruppen.reverse().map(function (g) {
        return '<h3 class="book-week">' + esc(g.titel) + '</h3><ol class="chapters">' + g.tage.map(function (i) {
          return '<li><button type="button" class="chapter-btn po-buch-kap" data-k="' + i.key + '"><span class="ch-nr">' + (i.zw ? '•' : i.idx + 1) + '</span><span class="ch-title">' + esc(fill(i.tag.kapitel.titel)) + '</span></button></li>'; }).join('') + '</ol>';
      }).join('') };
    },
    afterBook: function (el) {
      qa('.po-buch-kap', el).forEach(function (b) { b.addEventListener('click', function () { kapitel(b.dataset.k, true); }); });
    }
  });

  // Elternbereich: Überblick und alles, was das Kind geschrieben hat
  P.eltern = function (body) {
    var p = D(), h = H(), st = S().settings;
    var briefe = h.briefe.map(eintrag).reverse(), texte = h.texte.map(eintrag).reverse();
    var zeile = function (e, kopfText) { return '<li><span class="box-m">' + esc(kopfText + ' · ' + e.d) + '</span><span class="box-l">' + esc(e.text) + '</span></li>'; };
    body.innerHTML =
      '<p class="note">Jeden Tag bringt Postbote Emil ein Päckchen mit Brief, Geschichte und Spiel. Fertige Päckchen bringen eine Briefmarke und einen Schlüssel für die Schatzkiste. Liegengebliebene Post bleibt im Postfach.</p>' +
      '<div class="kpis"><div class="kpi"><b>' + fertige().length + '</b><span>Päckchen ausgepackt</span></div><div class="kpi"><b>' + offene(99).length + '</b><span>warten im Postfach</span></div>' +
        '<div class="kpi"><b>' + p.faecher.length + '</b><span>Fächer geöffnet</span></div><div class="kpi"><b>' + schluessel() + '</b><span>Schlüssel übrig</span></div></div>' +
      '<form class="settings"><fieldset><legend>Tagespost</legend>' +
        '<label class="check" for="po-an"><input id="po-an" type="checkbox"' + (st.post !== false ? ' checked' : '') + '><span>Tagespost anzeigen</span></label>' +
        '<label for="po-lvl">Stufe der Post</label><select id="po-lvl">' + [[1, '★ – Vorlagen bleiben sichtbar, Antwortsätze zum Aussuchen'], [2, '★★ – Vorlagen verschwinden nach dem Anschauen'], [3, '★★★ – dazu Ablenker, weniger Hilfen']].map(function (o) {
          return '<option value="' + o[0] + '"' + (p.lvl === o[0] ? ' selected' : '') + '>' + o[1] + '</option>'; }).join('') + '</select>' +
        '<label for="po-du">Name des Kindes in den Briefen (bleibt nur auf diesem Gerät)</label><input id="po-du" type="text" maxlength="14" autocomplete="off" value="' + esc(p.du) + '">' +
      '</fieldset><p class="saved" aria-live="polite"></p></form>' +
      '<h2>Briefe des Kindes</h2>' + (briefe.length ? '<ul class="box-list">' + briefe.map(function (e) { return zeile(e, 'an ' + wer(e.art).name); }).join('') + '</ul>' : '<p class="note">Noch keine.</p>') +
      '<h2>Heft des Kindes</h2>' + (texte.length ? '<ul class="box-list">' + texte.map(function (e) { return zeile(e, ART[e.art] || 'Text'); }).join('') + '</ul>' : '<p class="note">Noch nichts.</p>') +
      '<p class="note small">Die Texte stehen so da, wie das Kind sie geschrieben hat. Die App verbessert freie Texte nicht.</p>';
    var saved = body.querySelector('.saved');
    function done() { L.store.save(); saved.textContent = 'Gespeichert.'; setTimeout(function () { saved.textContent = ''; }, 1500); }
    body.querySelector('#po-an').addEventListener('change', function (e) { st.post = e.target.checked; done(); });
    body.querySelector('#po-lvl').addEventListener('change', function (e) { D().lvl = +e.target.value; done(); });
    body.querySelector('#po-du').addEventListener('change', function (e) { D().du = rein(e.target.value, 14); done(); });
  };

  P.open = open; P.kiste = kiste; P.mappe = mappe; P.on = on; P.wartet = wartet;
  // für Tests
  P._test = { D: D, H: H, tagInfo: tagInfo, heute: heute, plus: plus, fertig: fertig, hat: hat, bits: bits, schluessel: schluessel, offene: offene, fertige: fertige, setze: setze, start: start, belohnung: belohnung, brief: brief, antwort: antwort, kapitel: kapitel, spiel: spiel };
})(window.L = window.L || {});
