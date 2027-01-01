/* Lieschen – Elternbereich: Fortschritt, Wörter, Einstellungen, Sichern. */
(function (L) {
  'use strict';

  var S = function () { return L.store.get(); };
  var esc = function (s) { return L.syl.esc(s); };
  var icon = function (n) { return L.ui.icon(n); };
  var tab = 'fortschritt';

  function open(which) {
    if (which) tab = which;
    var el = L.ui.screen('parents', '<header class="sub-head"><button type="button" class="btn soft back">' + icon('karte') + '<span>Zur Karte</span></button></header>' +
      '<h1>Für Erwachsene</h1>' +
      '<nav class="tabs" role="tablist" aria-label="Bereiche">' +
        tabBtn('fortschritt', 'Fortschritt') + tabBtn('woerter', 'Wörter') + tabBtn('einstellungen', 'Einstellungen') + (L.post && L.post.eltern ? tabBtn('post', 'Post und Heft') : '') + tabBtn('sichern', 'Sichern') + tabBtn('info', 'Über die App') +
      '</nav><div class="tab-body" role="tabpanel" tabindex="-1"></div>');
    el.querySelector('.back').addEventListener('click', function () { L.ui.renderMap(); });
    [].slice.call(el.querySelectorAll('.tab')).forEach(function (b) {
      b.addEventListener('click', function () { tab = b.dataset.t; open(); });
    });
    var body = el.querySelector('.tab-body');
    var views = { fortschritt: progress, woerter: words, einstellungen: settings, sichern: backup, info: info, post: function (b) { if (L.post && L.post.eltern) L.post.eltern(b); else progress(b); } };
    (views[tab] || progress)(body);
  }
  function tabBtn(id, label) {
    return '<button type="button" role="tab" class="tab' + (tab === id ? ' on' : '') + '" aria-selected="' + (tab === id) + '" data-t="' + id + '">' + label + '</button>';
  }

  /* ---------- Fortschritt ---------- */
  function sheetName(id) { var sh = L.store.sheetDef(id); return sh ? sh.name : id; }
  var ZEIT = { fruehling: 'Frühling', sommer: 'Sommer', herbst: 'Herbst', winter: 'Winter' };
  var IM = { fruehling: 'im Frühling (ab 1. März)', sommer: 'im Sommer (ab 1. Juni)', herbst: 'im Herbst (ab 1. September)', winter: 'im Winter (ab 1. Dezember)' };
  function statusOf(pl) {
    if (L.store.isOpen(pl)) return 'offen';
    var sh = pl.sheet || 'dorf';
    if (sh !== 'dorf' && !L.store.sheetOpen(sh)) {
      var def = L.store.sheetDef(sh);
      if (def && def.season && def.season !== L.store.season()) return 'ruht, kommt ' + (IM[def.season] || 'später') + ' wieder';
      var pv = L.store.sheetPreview ? L.store.sheetPreview(sh) : null;
      if (pv) return 'öffnet sich ' + (L.wochen ? L.wochen.inTagen(pv.days) : 'bald');
      if (def && (def.first || typeof def.week === 'number')) return 'Blatt noch zu (öffnet, wenn alle Orte im Dorf offen sind)';
      return 'Blatt noch zu (öffnet, wenn alle Orte in „' + (def && def.after ? sheetName(def.after) : 'dem Blatt davor') + '“ offen sind)';
    }
    var miss = L.store.missingFor(pl);
    return 'noch ' + miss + ' Stempel' + (sh !== 'dorf' ? ' auf diesem Blatt' : '');
  }
  function progress(body) {
    var s = S(), p = L.store.practiceToday();
    var mins = Math.round(p.ms / 60000);
    var row = function (pl) {
      var list = s.stamps[pl.id] || [];
      var last = list[list.length - 1];
      var first = 0, total = 0;
      list.slice(-3).forEach(function (r) { first += r.first; total += r.total; });
      return '<tr><th scope="row">' + esc(pl.name) + '</th><td class="num">' + list.length + '</td>' +
        '<td class="num">' + (last ? '★'.repeat(last.lvl) : '–') + '</td>' +
        '<td class="num">' + (total ? Math.round(first / total * 100) + ' %' : '–') + '</td>' +
        '<td class="num">' + (list.length ? '★'.repeat(L.store.suggestLevel(pl.id)) : '★') + '</td>' +
        '<td>' + esc(statusOf(pl)) + '</td></tr>';
    };
    var sheets = (L.content.sheets && L.content.sheets.length) ? L.content.sheets : [{ id: 'dorf', name: 'Das Dorf' }];
    var known = sheets.map(function (x) { return x.id; });
    var cols = '<thead><tr><th>Ort</th><th class="num">Stempel</th><th class="num">Zuletzt</th><th class="num">Beim 1. Versuch</th><th class="num">Vorschlag</th><th>Status</th></tr></thead>';
    var group = function (sh) {
      var pls = L.content.places.filter(function (pl) { return (pl.sheet || 'dorf') === sh.id; });
      if (!pls.length) return '';
      var title = typeof sh.week === 'number' ? sh.week + '. Woche: ' + sh.name : sh.name;
      return (sheets.length > 1 ? '<tr class="grp"><th colspan="6" scope="rowgroup">' + esc(title) + '</th></tr>' : '') + pls.map(row).join('');
    };
    // Jetzt zu sehen: Dorf, Tal, die alten Blätter dieser Jahreszeit und die Wochen bis heute (jüngste zuerst).
    // Alles andere ruht: andere Jahreszeiten und künftige Wochen. Der Fortschritt dort bleibt gespeichert.
    var se = L.store.season(), wNow = L.store.week().week;
    var isWk = function (sh) { return typeof sh.week === 'number'; };
    var nowSheets = sheets.filter(function (sh) { return !sh.season || (sh.season === se && (!isWk(sh) || sh.week <= wNow || L.store.sheetOpen(sh.id))); });
    nowSheets = nowSheets.filter(function (sh) { return !isWk(sh); }).concat(nowSheets.filter(isWk).sort(function (a, b) { return b.week - a.week; }));
    var restSheets = sheets.filter(function (sh) { return nowSheets.indexOf(sh) < 0; });
    var stampsOn = function (sh) { var n = 0; L.content.places.forEach(function (pl) { if ((pl.sheet || 'dorf') === sh.id) n += (s.stamps[pl.id] || []).length; }); return n; };
    var restPlayed = restSheets.filter(function (sh) { return stampsOn(sh) > 0; });
    var rows = nowSheets.map(group).join('') + L.content.places.filter(function (pl) { return known.indexOf(pl.sheet || 'dorf') < 0; }).map(row).join('');
    var restRows = restPlayed.map(group).join('');
    body.innerHTML =
      weekBox() +
      '<div class="kpis">' +
        kpi(s.days.length, s.days.length === 1 ? 'Lesetag' : 'Lesetage') +
        kpi(L.store.totalStamps(), 'Stempel') +
        kpi(mins + ' min', 'heute geübt' + (s.settings.limitMin ? ' (von ' + (s.settings.limitMin + (p.extraMin || 0)) + ')' : '')) +
        kpi(s.outdoor, 'Draußen-Aufträge') +
      '</div>' +
      '<h2>Je Ort</h2>' +
      '<div class="table-scroll"><table>' + cols + '<tbody>' + rows + '</tbody></table></div>' +
      '<p class="note">„Beim 1. Versuch“ zählt die letzten drei Runden. Die App schlägt eine Stufe höher vor, wenn die letzte Runde zu mindestens 80 % auf Anhieb klappte, und eine tiefer unter 50 %. Orte auf weiteren Kartenblättern zählen nur die Stempel, die auf ihrem Blatt gesammelt wurden.</p>' +
      (restRows ? '<details class="wo-ruhe"><summary>Ruhende Blätter aus anderen Jahreszeiten (' + restPlayed.length + ')</summary>' +
        '<p class="note">Diese Blätter sind gerade nicht auf der Karte, weil ihre Jahreszeit nicht dran ist. Alle Stempel und gelesenen Kapitel sind gespeichert und zählen weiter.</p>' +
        '<div class="table-scroll"><table>' + cols + '<tbody>' + restRows + '</tbody></table></div></details>' : '') +
      '<h2>Selbsteinschätzung beim Lesen</h2>' + selfRates() +
      '<h2>Was noch schwerfällt</h2>' + boxList();
  }
  // Überblick: diese Woche, Jahreszeit, nächste Jahreszeit – und der Hinweis, dass nichts verloren geht
  function fmtDay(d) { return d.getDate() + '.' + (d.getMonth() + 1) + '.'; }
  function weekBox() {
    var o = null;
    try { o = L.wochen && L.wochen.overview ? L.wochen.overview() : null; } catch (e) { o = null; }
    if (!o) return '';
    var read = Object.keys(S().readCh || {}).length;
    var thema = o.thema ? '<p class="wo-thema">' + esc(o.thema) + '</p>' : '<p class="note">Für diese Woche gibt es kein eigenes Wochenblatt. Dorf und Tal sind wie immer da.</p>';
    var zu = o.thema && !o.open ? '<p class="note">Das Wochenblatt öffnet sich, sobald alle fünf Orte im Dorf offen sind (oder mit dem Schalter „Alle Orte öffnen“ unter Einstellungen).</p>' : '';
    return '<section class="wo-ueber" aria-label="Diese Woche">' +
      '<h2>Diese Woche</h2>' + thema +
      '<p>' + esc(o.name) + ', Woche ' + o.week + ' von ' + o.weeks + ' (' + esc(fmtDay(o.start)) + ' bis ' + esc(fmtDay(o.end)) + '). ' + esc(o.satz) + '</p>' + zu +
      '<p class="note">Auf der Karte ist immer nur die aktuelle Jahreszeit zu sehen, jede Woche geht ein neues Blatt auf. Vergangene Wochen dieser Jahreszeit bleiben zum Nachspielen offen. ' +
      '<b>Der bisherige Fortschritt bleibt vollständig erhalten:</b> alle ' + L.store.totalStamps() + ' Stempel, ' + read + ' gelesene Kapitel, Fundstücke, Lesetage und der Begleiter. ' +
      'Blätter anderer Jahreszeiten ruhen nur und kommen mit ihrer Jahreszeit wieder; gelesene Kapitel stehen weiter im Buch.</p>' +
      '</section>';
  }
  // Selbsteinschätzung (Lese-Echo, Winterverse): knapp, die letzten Einträge
  function rateLabel(r) {
    if (typeof r === 'number') return ({ 1: 'leicht', 2: 'geht so', 3: 'schwer' })[r] || String(r);
    if (r && typeof r === 'object') return rateLabel(r.r !== undefined ? r.r : r.rate);
    return r === undefined || r === null ? '–' : String(r);
  }
  function textTitle(id) {
    var t = '';
    if (L.winter && L.winter.verses) L.winter.verses.forEach(function (v) { if (v.id === id) t = 'Wintervers „' + v.title + '“'; });
    if (!t && L.content && Array.isArray(L.content.echo)) L.content.echo.forEach(function (e) { if (e && e.id === id) t = e.title || (e.text ? String(e.text).slice(0, 40) + '…' : ''); });
    return t || String(id || 'Text');
  }
  function fmtDate(d) { var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d || ''); return m ? (+m[3]) + '.' + (+m[2]) + '.' + m[1] : (d || ''); }
  function selfRates() {
    var list = (S().selfRate || []).filter(function (x) { return x && typeof x === 'object'; });
    if (!list.length) return '<p class="note">Noch keine. Nach dem Lese-Echo und den Winterversen sagt das Kind selbst, wie das Lesen ging: leicht, geht so oder schwer.</p>';
    var count = {};
    list.forEach(function (x) { var l = rateLabel(x.r); count[l] = (count[l] || 0) + 1; });
    var sum = Object.keys(count).map(function (k) { return count[k] + '× ' + k; }).join(' · ');
    return '<p class="note">Insgesamt: ' + esc(sum) + '. Das ist das eigene Gefühl des Kindes, keine Messung.</p>' +
      '<ul class="rate-list">' + list.slice(-6).reverse().map(function (x) {
        return '<li><span class="rl-d">' + esc(fmtDate(x.d)) + '</span><span>' + esc(textTitle(x.id)) + '</span><span class="rl-r">' + esc(rateLabel(x.r)) + '</span></li>';
      }).join('') + '</ul>';
  }
  function kpi(v, l) { return '<div class="kpi"><b>' + esc(String(v)) + '</b><span>' + esc(l) + '</span></div>'; }
  function boxList() {
    var b = S().box, keys = Object.keys(b);
    if (!keys.length) return '<p class="note">Noch nichts. Hier erscheint alles, was nicht beim ersten Versuch geklappt hat. Es kommt in späteren Runden wieder und verschwindet nach zwei richtigen Antworten.</p>';
    keys.sort(function (x, y) { return b[y].errors - b[x].errors; });
    return '<ul class="box-list">' + keys.map(function (k) {
      var e = b[k], pl = L.content.place(e.place);
      return '<li><span class="box-l">' + esc(e.label) + '</span><span class="box-m">' + esc(pl ? pl.name : '') + ' · ' + e.errors + '× schwer' + (e.good ? ' · ' + e.good + '× richtig' : '') + '</span></li>';
    }).join('') + '</ul>';
  }

  /* ---------- Eigene Wörter ---------- */
  function where(w) {
    var c = L.syl.clean(w), out = [];
    if (L.ex.ieeiOf(c)) out.push('Gemüsegarten (ie/ei)');
    if (/^[bpBP]/.test(c)) out.push('Mühle (B oder P)');
    return out;
  }
  function words(body) {
    var own = S().ownWords;
    body.innerHTML =
      '<p class="note">Tragt hier Wörter ein, die gerade in der Schule dran sind. Wörter mit <b>ie</b> oder <b>ei</b> kommen in den Gemüsegarten, Wörter mit <b>B</b> oder <b>P</b> am Anfang in die Mühle. Pro Runde kommen höchstens zwei eigene Wörter dran.</p>' +
      '<form class="own-form"><label for="own-in">Neues Wort</label><div class="row"><input id="own-in" type="text" autocomplete="off" placeholder="z. B. Bienenstock">' +
      '<button type="submit" class="btn primary">Hinzufügen</button></div>' +
      '<p class="note small">Silben könnt ihr mit einem senkrechten Strich vorgeben, wenn die automatische Trennung danebenliegt: <code>Bie|nen|stock</code>.</p><p class="own-msg" aria-live="polite"></p></form>' +
      (own.length ? '<ul class="own-list">' + own.map(function (o, i) {
        var w = where(o.w);
        return '<li><span class="own-w">' + esc(L.syl.split(o.w).join('·')) + '</span><span class="own-where">' + (w.length ? esc(w.join(', ')) : 'wird noch nicht geübt') + '</span>' +
          '<button type="button" class="icon-btn del" data-i="' + i + '" aria-label="' + esc(L.syl.clean(o.w)) + ' löschen">' + icon('schliessen') + '</button></li>';
      }).join('') + '</ul>' : '<p class="note">Noch keine eigenen Wörter.</p>');
    body.querySelector('.own-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var inp = body.querySelector('#own-in'), w = inp.value.trim().replace(/\s+/g, '');
      var msg = body.querySelector('.own-msg');
      if (!/^[A-Za-zÄÖÜäöüß|]{2,30}$/.test(w)) { msg.textContent = 'Bitte ein einzelnes Wort aus Buchstaben eingeben.'; return; }
      if (own.some(function (o) { return L.syl.clean(o.w).toLowerCase() === L.syl.clean(w).toLowerCase(); })) { msg.textContent = 'Das Wort steht schon in der Liste.'; return; }
      own.push({ w: w }); L.store.save(); open();
    });
    [].slice.call(body.querySelectorAll('.del')).forEach(function (b) {
      b.addEventListener('click', function () { own.splice(+b.dataset.i, 1); L.store.save(); open(); });
    });
  }

  /* ---------- Einstellungen ---------- */
  function settings(body) {
    var st = S().settings;
    var voices = L.speech.voices();
    body.innerHTML =
      '<form class="settings">' +
      '<fieldset><legend>Stimme</legend>' +
        (L.speech.supported ? '' : '<p class="note warn">Dieses Gerät oder dieser Browser hat keine Sprachausgabe.</p>') +
        (L.audioBank ? '<label for="set-vmode">Stimme</label><select id="set-vmode"><option value="aufnahme"' + (st.voiceMode !== 'geraet' ? ' selected' : '') + '>' + esc(L.audioBank.name || 'Aufnahmen') + ' (wo es Aufnahmen gibt), sonst Gerätestimme</option><option value="geraet"' + (st.voiceMode === 'geraet' ? ' selected' : '') + '>Nur Gerätestimme</option></select>' : '') +
        '<label for="set-voice">Gerätestimme</label><select id="set-voice"><option value="">Automatisch (beste deutsche Stimme)</option>' +
        voices.map(function (v) { return '<option value="' + esc(v.name) + '"' + (st.voice === v.name ? ' selected' : '') + '>' + esc(v.name) + (v.localService ? '' : ' (braucht Internet)') + '</option>'; }).join('') + '</select>' +
        '<label for="set-rate">Sprechtempo <output id="rate-out">' + st.rate.toFixed(2) + '</output></label>' +
        '<input id="set-rate" type="range" min="0.6" max="1.1" step="0.02" value="' + st.rate + '">' +
        '<button type="button" class="btn soft test-voice">' + icon('ohr') + '<span>Probe hören</span></button>' +
        '<p class="note small">Auf dem iPad klingen die Stimmen „Anna“ oder „Helena“ am natürlichsten. Bessere Stimmen lassen sich unter Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Deutsch laden.</p>' +
        check('set-auto', 'Aufgabenstellung automatisch vorlesen (Lesetexte nie, die liest das Kind selbst)', st.autoRead) +
      '</fieldset>' +
      '<fieldset><legend>Lesen</legend>' +
        '<label for="set-syl">Silbenhilfe</label><select id="set-syl">' +
          opt('zuschaltbar', 'Zuschaltbar (Knopf „Silben“)', st.syl) + opt('immer', 'Immer an', st.syl) + opt('aus', 'Aus', st.syl) + '</select>' +
        check('set-blitz', 'Blitzwort langsam (das Wort bleibt länger stehen)', !!st.blitzSlow) +
        '<p class="note small">Nach einem Fehler bleibt das Blitzwort in derselben Runde ohnehin länger stehen.</p>' +
      '</fieldset>' +
      '<fieldset><legend>Zeit und Ablauf</legend>' +
        '<label for="set-limit">Übungszeit pro Tag</label><select id="set-limit">' +
          [0, 5, 10, 15, 20].map(function (m) { return opt(String(m), m ? m + ' Minuten, dann sanftes Ende' : 'Kein Limit', String(st.limitMin)); }).join('') + '</select>' +
        '<p class="note small">Eine angefangene Runde darf immer zu Ende gespielt werden.</p>' +
        check('set-sounds', 'Rückmelde-Töne', st.sounds) +
        check('set-open', 'Alle Orte auf der Karte öffnen (auch das Handwerkertal und alle Wochen dieser Jahreszeit)', st.allOpen) +
        '<p class="note small">Blätter anderer Jahreszeiten bleiben auch dann zu: Es ist immer nur die aktuelle Jahreszeit zu sehen.</p>' +
      '</fieldset>' +
      '<fieldset><legend>Jahreszeiten</legend>' +
        check('set-season', 'Jahreszeiten-Schmuck (Schnee und Lichter auf der Karte im Winter)', st.season !== false) +
        check('set-tagesfund', 'Tagesgeheimnis (jeden Tag ein kleines Rätsel, auf der Karte versteckt)', st.tagesfund !== false) +
        check('set-advent', 'Advent: Lichtspirale mit Versen und Nikolausstiefel', st.advent !== false) +
        '<p class="note small">Jeder gelesene Vers zündet drei Lichter an, nach acht Versen ist die Spirale voll. Jeden Tag beginnt eine neue (1. Dezember bis 6. Januar). Halb volle Spiralen sind kein Problem.</p>' +
        (L.winter && L.winter.forced && L.winter.forced() ? '<p class="note warn">Ein Testdatum ist aktiv: ' + esc(L.winter.forced()) + '. Schnee, Lichtspirale und Stiefel richten sich danach.' +
          (/[?&]datum=/.test(location.search) ? ' (aus der Adresse)' : ' <button type="button" class="btn soft forced-off">Testdatum entfernen</button>') + '</p>' : '') +
      '</fieldset>' +
      '<fieldset><legend>Begleiter und Daten</legend>' +
        '<p class="note">Begleiter: <b>' + esc((S().companion || {}).name || '–') + '</b></p>' +
        '<div class="row"><button type="button" class="btn soft new-comp">Begleiter neu wählen</button>' +
        '<button type="button" class="btn danger reset">Fortschritt löschen</button></div>' +
        '<p class="note small">Alle Daten liegen nur auf diesem Gerät. Beim Löschen der Website-Daten im Browser geht der Fortschritt verloren. Unter „Sichern“ lässt sich der Stand als Datei aufheben.</p>' +
      '</fieldset>' +
      '<p class="saved" aria-live="polite"></p></form>';
    var saved = body.querySelector('.saved');
    function done() { L.store.save(); saved.textContent = 'Gespeichert.'; setTimeout(function () { saved.textContent = ''; }, 1500); }
    body.querySelector('#set-voice').addEventListener('change', function (e) { st.voice = e.target.value; done(); });
    var vm = body.querySelector('#set-vmode'); if (vm) vm.addEventListener('change', function (e) { st.voiceMode = e.target.value === 'geraet' ? 'geraet' : 'aufnahme'; done(); });
    body.querySelector('#set-rate').addEventListener('input', function (e) { st.rate = +e.target.value; body.querySelector('#rate-out').textContent = st.rate.toFixed(2); });
    body.querySelector('#set-rate').addEventListener('change', done);
    body.querySelector('.test-voice').addEventListener('click', function () { L.speech.say('Die Bienen summen im Garten. Bie – ne.'); });
    body.querySelector('#set-auto').addEventListener('change', function (e) { st.autoRead = e.target.checked; done(); });
    body.querySelector('#set-syl').addEventListener('change', function (e) { st.syl = e.target.value; done(); });
    body.querySelector('#set-blitz').addEventListener('change', function (e) { st.blitzSlow = e.target.checked; done(); });
    var fd = body.querySelector('.forced-off');
    if (fd) fd.addEventListener('click', function () { L.winter.clearForced(); fd.closest('.note').textContent = 'Testdatum entfernt. Bitte die Seite neu laden.'; });
    body.querySelector('#set-limit').addEventListener('change', function (e) { st.limitMin = +e.target.value; st.limitSet = true; done(); });
    body.querySelector('#set-sounds').addEventListener('change', function (e) { st.sounds = e.target.checked; done(); });
    body.querySelector('#set-open').addEventListener('change', function (e) { st.allOpen = e.target.checked; done(); });
    body.querySelector('#set-season').addEventListener('change', function (e) { st.season = e.target.checked; done(); });
    body.querySelector('#set-tagesfund').addEventListener('change', function (e) { st.tagesfund = e.target.checked; done(); });
    body.querySelector('#set-advent').addEventListener('change', function (e) { st.advent = e.target.checked; done(); });
    body.querySelector('.new-comp').addEventListener('click', function () { L.ui.onboarding(); });
    body.querySelector('.reset').addEventListener('click', function () {
      L.ui.confirmBox('Wirklich alle Stempel, Lesetage und Wörter löschen? Das lässt sich nicht rückgängig machen.', 'Alles löschen', 'Behalten').then(function (yes) {
        if (!yes) return;
        L.store.reset(); L.ui.onboarding();
      });
    });
  }
  function opt(v, l, cur) { return '<option value="' + v + '"' + (v === cur ? ' selected' : '') + '>' + esc(l) + '</option>'; }
  function check(id, label, on) { return '<label class="check" for="' + id + '"><input id="' + id + '" type="checkbox"' + (on ? ' checked' : '') + '><span>' + esc(label) + '</span></label>'; }

  /* ---------- Über die App ---------- */
  function info(body) {
    body.innerHTML =
      '<div class="prose">' +
      '<h2>Auf das iPad oder Handy holen</h2>' +
      '<ol><li>Die App-Adresse in Safari öffnen.</li><li>Auf „Teilen“ tippen, dann „Zum Home-Bildschirm“.</li><li>Ab jetzt startet Lieschen wie eine App und funktioniert auch ohne Internet.</li></ol>' +
      '<h2>Was in diesem Entwurf schon steckt</h2>' +
      '<ul><li>' + placesInfo() + '</li><li>Vorlesen mit Hilfe-Stufen: erst Silben zeigen, dann Silben vorlesen, dann das ganze Wort.</li><li>Sanfter Umgang mit Fehlern und eine Wiederholungskiste.</li><li>Stempel, Lese-Landkarte, ein Begleiter, der mitwächst, und eine Geschichte, die sich Kapitel für Kapitel öffnet.</li><li>Draußen-Aufträge nach jeder Runde und ein sanftes Ende nach der eingestellten Zeit.</li></ul>' +
      '<h2>Was noch Platzhalter ist</h2>' +
      '<ul><li>Die Bilder bei „B oder P“ sind Emoji. Geplant sind eigene Illustrationen.</li><li>Aufgaben, Lob, Ortstexte und Adventsverse spricht Carlotta (Aufnahmen). Einzelne Wörter und Silben spricht die Gerätestimme.</li></ul>' +
      '<h2>Geräte</h2><p>Lieschen braucht auf dem iPad oder iPhone mindestens iOS 13 (iPadOS 13). Auf älteren Geräten fehlen manche Bilder.</p>' +
      '<h2>Datenschutz</h2><p>Kein Konto, keine Werbung, keine Daten, die das Gerät verlassen. Alles liegt im Speicher dieses Browsers. Eine Sicherung gibt es unter „Sichern“.</p>' +
      '<p class="note small">Schrift: Andika von SIL International (SIL Open Font License).</p>' +
      '</div>';
  }

  function placesInfo() {
    var sheets = L.content.sheets || [{ id: 'dorf', name: 'Das Dorf' }];
    var count = function (sh) { return L.content.places.filter(function (pl) { return (pl.sheet || 'dorf') === sh.id; }).length; };
    var fest = sheets.filter(function (sh) { return !sh.season; }).map(function (sh) { var n = count(sh); return n ? n + ' Orte in „' + sh.name + '“' : ''; }).filter(Boolean);
    var zeit = sheets.filter(function (sh) { return !!sh.season; }), wochen = zeit.filter(function (sh) { return typeof sh.week === 'number' && count(sh) > 0; }).length, n = 0;
    zeit.forEach(function (sh) { n += count(sh); });
    if (n) fest.push(n + ' Orte im Jahreskreis' + (wochen ? ' (' + wochen + ' Wochenblätter, jede Woche ein neues)' : ''));
    return esc(fest.join(', ')) + ', jeder mit eigenen Übungsformen und drei Stufen.';
  }

  /* ---------- Sichern ---------- */
  function ymd(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function isIos() {
    var ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }
  function standalone() {
    try { return !!(navigator.standalone || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)); } catch (e) { return false; }
  }
  function noteBackup() {
    var s = S(); if (!s.ext || typeof s.ext !== 'object') s.ext = {};
    s.ext.backup = { last: new Date().toISOString() };
    L.store.save();
  }
  function lastBackup() {
    var b = S().ext && S().ext.backup;
    if (!b || !b.last) return 'Noch keine Sicherung von hier aus.';
    var d = new Date(b.last);
    return 'Letzte Sicherung: ' + d.getDate() + '.' + (d.getMonth() + 1) + '.' + d.getFullYear() + '.';
  }
  // kurzer Überblick über eine Sicherung, bevor sie geladen wird
  function peek(text) {
    var r = L.store.readBackup ? L.store.readBackup(text) : null;
    if (!r || r.err) return null;
    var d = r.data;
    var n = 0; Object.keys(d.stamps).forEach(function (k) { if (Array.isArray(d.stamps[k])) n += d.stamps[k].length; });
    var when = r.saved ? new Date(r.saved) : null;
    var name = d.companion && typeof d.companion.name === 'string' ? d.companion.name.slice(0, 16) : '';
    return { name: name, stamps: n, days: d.days.length,
      when: when && !isNaN(when) ? when.getDate() + '.' + (when.getMonth() + 1) + '.' + when.getFullYear() : '' };
  }

  function backup(body) {
    var ok = !!L.store.persisted, app = standalone();
    body.innerHTML =
      '<div class="backup">' +
      '<section><h2>Warum sichern?</h2>' +
        '<p>Alles, was euer Kind in Lieschen schafft, liegt nur auf diesem Gerät, in diesem Browser. Es gibt kein Konto und keinen Server.</p>' +
        '<p>Safari kann Website-Daten nach einigen Wochen ohne Benutzung von selbst löschen, wenn Lieschen nicht zum Home-Bildschirm hinzugefügt ist. Auch beim Löschen des Verlaufs oder bei einem neuen Gerät ist der Stand weg.</p>' +
        '<p>Deshalb: ab und zu eine Sicherung herunterladen und gut aufheben, zum Beispiel in „Dateien“ oder per Mail an euch selbst.</p>' +
      '</section>' +
      '<section><h2>Zustand auf diesem Gerät</h2>' +
        '<div class="bk-status"><span class="bk-dot' + (ok ? ' ok' : '') + '" aria-hidden="true"></span><p>' +
          (ok ? 'Der Browser hat zugesagt, die Daten dauerhaft zu behalten.'
            : 'Der Browser hat (noch) nicht zugesagt, die Daten dauerhaft zu behalten.' + (app ? '' : ' Zum Home-Bildschirm hinzufügen hilft (siehe „Über die App“).')) +
        '</p></div>' +
        (L.store.saveFailed ? '<p class="note warn">Achtung: Der Browser-Speicher ist voll oder gesperrt. Der Stand liegt nur noch in der zweiten Kopie. Bitte jetzt eine Sicherung herunterladen.</p>' : '') +
        '<p class="note small">' + (app ? 'Lieschen läuft gerade als App vom Home-Bildschirm. ' : '') + 'Eine zweite Kopie liegt zusätzlich im Browser-Speicher (IndexedDB). ' + esc(lastBackup()) + '</p>' +
      '</section>' +
      '<section><h2>Sicherung machen</h2>' +
        '<div class="row"><button type="button" class="btn primary bk-down">Sicherung herunterladen</button>' +
        '<button type="button" class="btn soft bk-copy">Sicherung als Text kopieren</button></div>' +
        '<p class="note small">Der Text eignet sich, um den Stand auf ein anderes Gerät zu bringen: kopieren, z. B. per Nachricht schicken und dort unter „Sicherung laden“ einfügen.</p>' +
        '<div class="bk-copybox" hidden><label class="file-label" for="bk-out">Sicherung als Text (alles markieren und kopieren)</label><textarea id="bk-out" readonly></textarea></div>' +
        '<p class="bk-msg bk-msg-out" role="status"></p>' +
      '</section>' +
      '<section><h2>Sicherung laden</h2>' +
        '<p class="note small">Achtung: Der jetzige Stand auf diesem Gerät wird dabei ersetzt.</p>' +
        '<label class="file-label" for="bk-file">Aus einer Datei</label><input id="bk-file" type="file" accept=".json,application/json,text/plain">' +
        '<label class="file-label" for="bk-in">Oder Text einfügen</label><textarea id="bk-in" autocomplete="off" spellcheck="false" placeholder="{&quot;app&quot;:&quot;lieschen&quot;, …}"></textarea>' +
        '<div class="row"><button type="button" class="btn soft bk-load">Aus Text laden</button></div>' +
        '<p class="bk-msg bk-msg-in" role="status"></p>' +
        (L.store.hasUndo && L.store.hasUndo() ? '<p class="note small">Vor dem letzten Laden wurde der damalige Stand aufgehoben.</p>' +
          '<div class="row"><button type="button" class="btn soft bk-undo">Stand von vor dem Laden zurückholen</button></div>' : '') +
      '</section>' +
      '</div>';

    var out = body.querySelector('.bk-msg-out'), inn = body.querySelector('.bk-msg-in');
    function say(el, text, kind) { el.textContent = text; el.className = 'bk-msg ' + (el.classList.contains('bk-msg-out') ? 'bk-msg-out' : 'bk-msg-in') + (kind ? ' ' + kind : ''); }

    body.querySelector('.bk-down').addEventListener('click', function () {
      var text = L.store.exportData();
      var name = 'lieschen-sicherung-' + ymd(new Date()) + '.json';
      var blob = new Blob([text], { type: 'application/json' });
      var file = null;
      try { file = new File([blob], name, { type: 'application/json' }); } catch (e) { file = null; }
      if (isIos() && file && navigator.canShare && navigator.share) {
        var can = false;
        try { can = navigator.canShare({ files: [file] }); } catch (e) { can = false; }
        if (can) {
          navigator.share({ files: [file], title: name }).then(function () {
            noteBackup(); say(out, 'Gesichert. Hebt die Datei gut auf, z. B. in „Dateien“.', 'ok');
          }).catch(function (e) {
            if (e && e.name === 'AbortError') say(out, 'Abgebrochen. Es wurde nichts gesichert.');
            else download();
          });
          return;
        }
      }
      download();
      function download() {
        try {
          var url = URL.createObjectURL(blob);
          var a = document.createElement('a');
          a.href = url; a.download = name; a.rel = 'noopener'; a.style.display = 'none';
          document.body.appendChild(a); a.click();
          setTimeout(function () { a.remove(); URL.revokeObjectURL(url); }, 4000);
          noteBackup();
          say(out, 'Die Datei „' + name + '“ wird heruntergeladen.', 'ok');
        } catch (e) {
          say(out, 'Herunterladen klappt hier nicht. Nehmt stattdessen „Sicherung als Text kopieren“.', 'err');
        }
      }
    });

    body.querySelector('.bk-copy').addEventListener('click', function () {
      var text = L.store.exportData();
      var box = body.querySelector('.bk-copybox'), ta = body.querySelector('#bk-out');
      function manual() {
        box.hidden = false; ta.value = text;
        try { ta.focus(); ta.select(); } catch (e) {}
        say(out, 'Bitte den Text unten markieren und kopieren.');
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          noteBackup(); box.hidden = true;
          say(out, 'Kopiert. Jetzt könnt ihr den Text z. B. in eine Nachricht an euch selbst einfügen.', 'ok');
        }).catch(manual);
      } else manual();
    });

    function load(text, from) {
      var info = peek(text);
      if (!info) { say(inn, from === 'file' ? 'In dieser Datei steht keine Lieschen-Sicherung.' : 'Das ist keine gültige Lieschen-Sicherung.', 'err'); return; }
      var what = 'Sicherung' + (info.when ? ' vom ' + info.when : '') + ': ' + (info.name ? 'Begleiter ' + info.name + ', ' : '') +
        info.stamps + ' Stempel, ' + info.days + ' ' + (info.days === 1 ? 'Lesetag' : 'Lesetage') + '.';
      L.ui.confirmBox(what + ' Der jetzige Stand auf diesem Gerät wird dabei ersetzt (er wird zur Sicherheit aufgehoben). Weiter?', 'Ersetzen', 'Abbrechen').then(function (yes) {
        if (!yes) { say(inn, 'Abgebrochen. Es hat sich nichts geändert.'); return; }
        var res = L.store.importData(text);
        if (!res || !res.ok) { say(inn, (res && res.msg) || 'Laden hat nicht geklappt.', 'err'); return; }
        // Oberfläche neu starten, dann das Ergebnis zeigen
        L.ui.start(document.getElementById('app'), document.getElementById('live'));
        var m = L.ui.modal('<h2>Sicherung geladen</h2><p class="modal-text">' + esc(res.msg) + '</p>' +
          '<div class="row"><button type="button" class="btn primary close-m">Gut</button></div>');
        m.querySelector('.close-m').addEventListener('click', L.ui.closeModal);
      });
    }
    body.querySelector('#bk-file').addEventListener('change', function (e) {
      var f = e.target.files && e.target.files[0]; if (!f) return;
      if (f.size > 2 * 1024 * 1024) { say(inn, 'Die Datei ist zu groß für eine Lieschen-Sicherung.', 'err'); e.target.value = ''; return; }
      var rd = new FileReader();
      rd.onload = function () { e.target.value = ''; load(String(rd.result || ''), 'file'); };
      rd.onerror = function () { e.target.value = ''; say(inn, 'Die Datei ließ sich nicht lesen.', 'err'); };
      rd.readAsText(f);
    });
    var undo = body.querySelector('.bk-undo');
    if (undo) undo.addEventListener('click', function () {
      L.ui.confirmBox('Den Stand von vor dem letzten Laden zurückholen? Der jetzige Stand wird dabei ersetzt.', 'Zurückholen', 'Abbrechen').then(function (yes) {
        if (!yes) return;
        var res = L.store.undoImport();
        if (!res.ok) { say(inn, res.msg, 'err'); return; }
        L.ui.start(document.getElementById('app'), document.getElementById('live'));
        var m = L.ui.modal('<h2>Zurückgeholt</h2><p class="modal-text">' + esc(res.msg) + '</p>' +
          '<div class="row"><button type="button" class="btn primary close-m">Gut</button></div>');
        m.querySelector('.close-m').addEventListener('click', L.ui.closeModal);
      });
    });
    body.querySelector('.bk-load').addEventListener('click', function () {
      var t = body.querySelector('#bk-in').value;
      if (!t.trim()) { say(inn, 'Bitte zuerst den Sicherungs-Text einfügen.', 'err'); return; }
      load(t, 'text');
    });
  }

  L.parents = { open: open };
})(window.L = window.L || {});
