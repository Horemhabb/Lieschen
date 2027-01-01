// Prüft den Wochenkreis (docs/WOCHENKREIS.md): Wochenrechnung, sichtbare Blätter, Vorschau, Oberfläche.
// Aufruf: (cd app && python3 -m http.server 8377) & node tools/test_wochen.mjs [--nur-logik]
//   BASE=http://localhost:8377/  OUT=/tmp/technik (Bildschirmfotos)
// Teil 1 (Logik): jeder Tag vom 1.12.2026 bis 30.11.2027 – Woche/Jahreszeit gültig, genau ein aktuelles
//   Wochenblatt, nur die aktuelle Jahreszeit sichtbar, Countdown > 0, Fortschritt unverändert.
// Teil 2 (Browser): Startseite im Winter (20.12. und 24.12.), Wochenkreis, Vorschau, Wochenspruch, eine Runde
//   auf einem Wochenort, Buch, Elternbereich, Fehlerkarte – Handy hoch (390×844) und iPad quer (1180×820).
// Fehlen echte Wochen-Inhalte (app/js/wochen_*.js), füllt tools/wochen_testinhalt.js die Lücken – nur im Test.
import { createRequire } from 'module';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch (e) { playwright = require(require.resolve('playwright', { paths: [process.env.NODE_PATH || '/opt/node-tools/node_modules', '/usr/lib/node_modules', '/usr/local/lib/node_modules'] })); }
const { chromium } = playwright;
const here = path.dirname(fileURLToPath(import.meta.url));
const BASE = process.env.BASE || 'http://localhost:8377/';
const OUT = process.env.OUT || '/tmp/technik';
const TESTINHALT = path.join(here, 'wochen_testinhalt.js');
fs.mkdirSync(OUT, { recursive: true });
const errs = [];
const E = m => { errs.push(m); };
// fehlende Wochen-Dateien (404) und der im Test gesperrte Service Worker sind keine Fehler der App
const harmless = t => /Failed to load resource.*404|Service Worker registration blocked|net::ERR_/.test(t);
function watch(page, tag) {
  page.on('pageerror', e => E(`${tag}: Seitenfehler: ${e.message}`));
  page.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !harmless(m.text())) E(`${tag}: Konsole (${m.type()}): ${m.text()}`); });
}
// Spielstand, in dem alles Alte gespielt ist (alle Orte ohne Wochenblatt haben Stempel, alle alten Kapitel gelesen)
async function seedFull(page) {
  await page.evaluate(() => {
    const s = L.store.get();
    s.companion = { kind: 'igel', color: null, name: 'Mimi' };
    const wk = id => { const sh = L.store.sheetDef(id); return !!sh && typeof sh.week === 'number'; };
    L.content.places.forEach(p => { if (!wk(p.sheet || 'dorf')) s.stamps[p.id] = Array.from({ length: 10 }, (_, i) => ({ d: '2026-11-' + String(1 + i).padStart(2, '0'), lvl: 2, first: 5, total: 6 })); });
    L.content.story.forEach(c => { if (!wk(c.sheet || 'dorf')) s.readCh[c.id] = '2026-11-20'; });
    s.days = ['2026-11-01', '2026-11-02', '2026-11-03']; s.sheet = 'lenz'; s.settings.autoRead = false; s.settings.sounds = false;
    s.settings.post = false;   // die Tagespost hat ihren eigenen Test (tools/test_post.mjs); ihr Gruß hätte hier Vorrang vor dem Wochengruß
    L.store.save();
  });
}
async function open(page, datum) {
  await page.goto(BASE + (datum ? '?datum=' + datum : ''));
  await page.waitForFunction(() => window.L && L.ui && document.querySelector('#app > .screen'), null, { timeout: 15000 });
  await page.addScriptTag({ path: TESTINHALT });
}

const browser = await chromium.launch();

/* ---------------- Teil 1: Logik für jeden Tag des Jahres ---------------- */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  const page = await ctx.newPage(); watch(page, 'Logik');
  await open(page);
  await seedFull(page);
  await page.reload();
  await page.waitForFunction(() => window.L && L.ui && document.querySelector('#app > .screen'));
  await page.addScriptTag({ path: TESTINHALT });
  const res = await page.evaluate(() => {
    const out = [], SE = ['fruehling', 'sommer', 'herbst', 'winter'];
    const total0 = L.store.totalStamps(), read0 = Object.keys(L.store.get().readCh).length;
    const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    const isWk = sh => typeof sh.week === 'number';
    let prev = null, days = 0, seenWeeks = {};
    for (let d = new Date(2026, 11, 1, 12); d <= new Date(2027, 10, 30, 12); d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 12)) {
      const key = iso(d); days++;
      const bad = m => out.push(key + ': ' + m);
      localStorage.setItem('lieschen-datum', key);
      if (iso(L.store.now()) !== key) { bad('Testdatum greift nicht'); break; }
      const w = L.store.week(), se = L.store.season(), ns = L.store.nextSeason();
      if (SE.indexOf(w.season) < 0 || w.season !== se) bad('Jahreszeit ungültig ' + w.season);
      if (!(w.week >= 1 && w.week <= 13) || Math.round(w.week) !== w.week) bad('Woche ungültig ' + w.week);
      if (!(w.start <= d && d <= w.end)) bad('Tag liegt nicht in seiner Woche');
      if (!/^wk_(fr|so|he|wi)(0[1-9]|1[0-3])$/.test(w.id)) bad('Blatt-id ' + w.id);
      if (!(w.daysLeft >= 1 && w.daysLeft <= 9)) bad('daysLeft ' + w.daysLeft);
      if (prev) {
        if (prev.season === w.season && !(w.week === prev.week || w.week === prev.week + 1)) bad('Woche springt ' + prev.week + ' -> ' + w.week);
        if (prev.season !== w.season && (w.week !== 1 || prev.week !== 13)) bad('Jahreszeitwechsel ' + prev.season + ' W' + prev.week + ' -> ' + w.season + ' W' + w.week);
      }
      prev = w; seenWeeks[w.id] = (seenWeeks[w.id] || 0) + 1;
      // Vorschau-Countdown
      if (!(ns.daysUntil > 0)) bad('Countdown nicht > 0');
      if (ns.weeks * 7 + ns.days !== ns.daysUntil || ns.weeksUntil !== ns.weeks) bad('Wochen/Tage passen nicht zu daysUntil');
      if (ns.season !== SE[(SE.indexOf(se) + 1) % 4]) bad('nächste Jahreszeit ' + ns.season);
      const real = Math.round((ns.start - d) / 864e5);
      if (real !== ns.daysUntil || ns.start.getDate() !== 1) bad('Countdown ' + ns.daysUntil + ' statt ' + real);
      if (ns.passed + ns.daysUntil !== ns.total || ns.total < 89 || ns.total > 92) bad('Tage der Jahreszeit ' + ns.passed + '+' + ns.daysUntil + ' != ' + ns.total);
      const cd = L.wochen.countdown();
      if (!cd.satz || !cd.noch || !cd.knapp || /undefined|NaN/.test(cd.satz + cd.noch + cd.knapp)) bad('Countdown-Text ' + JSON.stringify([cd.satz, cd.noch, cd.knapp]));
      // sichtbare Blätter
      const openSheets = L.content.sheets.filter(x => L.store.sheetOpen(x.id));
      openSheets.forEach(x => { if (x.season && x.season !== se) bad('Blatt anderer Jahreszeit offen: ' + x.id); });
      L.content.sheets.forEach(x => {
        if (x.season && x.season !== se && (L.store.sheetVisible(x.id) || L.store.sheetPreview(x.id))) bad('Blatt anderer Jahreszeit sichtbar: ' + x.id);
        const pv = L.store.sheetPreview(x.id), fut = isWk(x) && x.season === se && x.week > w.week;
        if (!!pv !== fut) bad('Vorschau falsch für ' + x.id);
        if (pv && !(pv.days >= 1 && pv.days <= 91)) bad('Vorschau-Tage ' + x.id + ' ' + pv.days);
      });
      const wkOpen = openSheets.filter(isWk).map(x => x.week).sort((a, b) => a - b);
      const want = Array.from({ length: w.week }, (_, i) => i + 1);
      if (JSON.stringify(wkOpen) !== JSON.stringify(want)) bad('offene Wochen ' + wkOpen.join(',') + ' statt 1–' + w.week);
      const cur = L.store.currentWeekSheet();
      if (!cur || cur.id !== w.id || !L.store.sheetOpen(cur.id)) bad('aktuelles Wochenblatt fehlt oder ist zu');
      if (openSheets.filter(x => isWk(x) && x.week === w.week).length !== 1) bad('nicht genau ein aktuelles Wochenblatt');
      if (L.store.homeSheet() !== w.id) bad('Startblatt ' + L.store.homeSheet());
      ['dorf', 'tal'].forEach(id => { if (!L.store.sheetOpen(id)) bad(id + ' ist zu'); });
      // alte Jahreszeiten-Blätter: nur die der aktuellen Jahreszeit
      const oldOpen = openSheets.filter(x => x.season && !isWk(x)).map(x => x.id).sort().join(',');
      const oldWant = L.content.sheets.filter(x => x.season === se && !isWk(x)).map(x => x.id).sort().join(',');
      if (oldOpen !== oldWant) bad('alte Blätter ' + oldOpen + ' statt ' + oldWant);
      // Orte: keiner auf einem ruhenden Blatt offen; Wochenorte: frisch ist nur der erste offen (unlock 0)
      L.content.places.forEach(p => {
        const sh = L.store.sheetDef(p.sheet || 'dorf'), o = L.store.isOpen(p);
        if (o && sh.season && sh.season !== se) bad('Ort auf ruhendem Blatt offen: ' + p.id);
        if (isWk(sh) && sh.season === se && sh.week <= w.week && o !== ((p.unlock || 0) === 0)) bad('Wochenort ' + p.id + ' offen=' + o + ' bei unlock ' + p.unlock);
      });
      // Fortschritt: nichts verloren, Gelesenes bleibt offen
      if (L.store.totalStamps() !== total0) bad('Stempel ' + L.store.totalStamps() + ' statt ' + total0);
      const closedRead = L.content.story.filter(c => L.store.isRead(c) && !L.store.chapterOpen(c)).length;
      if (closedRead) bad(closedRead + ' gelesene Kapitel sind zu');
      // „alle Orte offen“: alle 13 Wochen dieser Jahreszeit, nie andere Jahreszeiten
      L.store.get().settings.allOpen = true;
      const all = L.content.sheets.filter(x => L.store.sheetOpen(x.id));
      if (all.some(x => x.season && x.season !== se)) bad('allOpen öffnet andere Jahreszeit');
      if (all.filter(isWk).length !== 13) bad('allOpen: ' + all.filter(isWk).length + ' Wochen statt 13');
      if (L.content.places.some(p => { const sh = L.store.sheetDef(p.sheet || 'dorf'); return sh.season && sh.season !== se && L.store.isOpen(p); })) bad('allOpen öffnet Ort anderer Jahreszeit');
      L.store.get().settings.allOpen = false;
      // Oberfläche zeichnet sich an jedem Tag (Karte, Wochenkreis, Vorschau, Buch)
      try {
        L.store.get().sheet = 'obst';   // ein Blatt, das meist ruht: die Karte muss das Wochenblatt zeigen
        L.ui.start(document.getElementById('app'), document.getElementById('live'));
        if (L.store.get().sheet !== w.id) bad('Karte zeigt ' + L.store.get().sheet + ' statt ' + w.id);
        if (!document.querySelector('.home .map .pin')) bad('Karte ohne Orte');
        if (!document.querySelector('.home-extra .vs-karte')) bad('Vorschau-Karte fehlt');
        L.wochen.openKreis(w.id);
        const per = document.querySelectorAll('.wk-modal .wk-perle[data-w]');
        if (per.length !== 13) bad('Wochenkreis mit ' + per.length + ' Perlen');
        if (document.querySelectorAll('.wk-modal .wk-now').length !== 1) bad('nicht genau eine leuchtende Perle');
        if (document.querySelectorAll('.wk-modal .wk-future:not(.wk-offen)').length !== 13 - w.week) bad('verschleierte Perlen falsch');
        if ([].some.call(document.querySelectorAll('.wk-modal .wk-blatt'), b => { const sh = L.store.sheetDef(b.dataset.s); return sh.season && sh.season !== se; })) bad('Wochenkreis zeigt Blatt anderer Jahreszeit');
        L.wochen.openVorschau(w.id);
        if (document.querySelectorAll('.vs-modal .vs-korn').length !== ns.total) bad('Kette hat ' + document.querySelectorAll('.vs-modal .vs-korn').length + ' statt ' + ns.total + ' Körner');
        if (document.querySelectorAll('.vs-modal .vs-korn.an').length !== ns.passed + 1) bad('leuchtende Körner falsch');
        L.ui.closeModal();
        if (days % 9 === 1) { L.ui.renderBook(); const n = document.querySelectorAll('.book .chapter-btn:not(.locked)').length; if (n < read0) bad('Buch zeigt ' + n + ' offene Kapitel, gelesen sind ' + read0); }
      } catch (e) { bad('Oberfläche wirft: ' + e.message); }
    }
    localStorage.removeItem('lieschen-datum');
    const weeks = Object.keys(seenWeeks);
    if (weeks.length !== 52) out.push('es gab ' + weeks.length + ' statt 52 Wochenblätter im Jahr');
    weeks.forEach(id => { const n = seenWeeks[id]; if (n < 6 || n > 9) out.push(id + ' dauert ' + n + ' Tage'); });
    return { out, days, total0, read0, test: (window.__wochenTest || []).length };
  });
  res.out.slice(0, 40).forEach(E);
  if (res.out.length > 40) E(`… und ${res.out.length - 40} weitere`);
  console.log(`Logik: ${res.days} Tage geprüft, ${res.total0} Stempel und ${res.read0} gelesene Kapitel bleiben; Platzhalter für ${res.test} von 52 Wochen (der Rest ist echter Inhalt).`);

  // finishRound: Geht das Dorf gerade ganz auf, wird nur die laufende Woche als neu gemeldet – nie ein ruhendes Blatt
  const fr = await page.evaluate(() => {
    localStorage.setItem('lieschen-datum', '2026-12-20');
    const s = L.store.get(), keep = JSON.stringify(s.stamps);
    s.stamps = { hof: Array.from({ length: 5 }, () => ({ d: '2026-12-01', lvl: 1, first: 5, total: 6 })) };
    const r = L.store.finishRound('hof', 1, 5, 6);
    const o = { sheets: r.newSheets.map(x => x.id), places: r.newPlaces.map(p => p.id), ch: r.newChapters.map(c => c.id) };
    s.stamps = JSON.parse(keep); L.store.save(); localStorage.removeItem('lieschen-datum');
    return o;
  });
  const wkNew = fr.sheets.filter(id => /^wk_/.test(id));
  if (wkNew.length !== 1 || wkNew[0] !== 'wk_wi03') E('finishRound meldet Wochenblätter: ' + wkNew.join(','));
  if (fr.sheets.some(id => ['lenz', 'acker', 'see', 'alm', 'obst', 'ernte'].includes(id))) E('finishRound meldet ruhendes Blatt: ' + fr.sheets.join(','));
  if (fr.places.some(id => /^wk_/.test(id) && !/^wk_wi03/.test(id))) E('finishRound meldet Orte anderer Wochen: ' + fr.places.join(','));
  console.log(`finishRound (Dorf wird fertig): neue Blätter ${fr.sheets.join(', ')}; neue Orte ${fr.places.join(', ')}`);
  await ctx.close();
}

/* ---------------- Teil 2: im Browser spielen ---------------- */
if (!process.argv.includes('--nur-logik')) {
  for (const [w, h, tag] of [[390, 844, 'handy'], [1180, 820, 'ipad']]) {
    for (const datum of ['2026-12-20', '2026-12-24']) {
      const T = `${tag} ${datum}`;
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, serviceWorkers: 'block', hasTouch: tag === 'handy' });
      const page = await ctx.newPage(); watch(page, T);
      const shot = n => page.screenshot({ path: path.join(OUT, `${tag}-${datum.slice(5)}-${n}.png`) });
      await open(page, datum);
      await seedFull(page);
      await page.reload();
      await page.waitForFunction(() => window.L && L.ui && document.querySelector('#app > .screen'));
      await page.addScriptTag({ path: TESTINHALT });
      await page.evaluate(() => L.ui.start(document.getElementById('app'), document.getElementById('live')));
      await page.waitForTimeout(900);
      const wkId = await page.evaluate(() => L.store.week().id);
      const home = await page.evaluate(() => ({ sheet: L.store.get().sheet, greet: (document.querySelector('.greet-bubble p') || {}).textContent, gruss: (L.wochen.info(L.store.week().id) || {}).gruss,
        name: (document.querySelector('.rad-btn-name') || {}).textContent, pins: document.querySelectorAll('.pin').length, wide: document.documentElement.scrollWidth - window.innerWidth,
        small: [].filter.call(document.querySelectorAll('.home button'), b => { const r = b.getBoundingClientRect(); return r.width > 0 && (r.width < 43.5 || r.height < 43.5); }).map(b => b.className) }));
      if (home.sheet !== wkId) E(`${T}: Startseite zeigt ${home.sheet} statt ${wkId}`);
      if (home.gruss && home.greet !== home.gruss.replace(/\{name\}/g, 'Mimi')) E(`${T}: Begrüßung ist nicht der Wochengruß: ${home.greet}`);
      if (home.pins !== 4) E(`${T}: ${home.pins} Orte auf dem Wochenblatt`);
      if (home.wide > 1) E(`${T}: Startseite ist ${home.wide}px zu breit`);
      if (home.small.length) E(`${T}: Tippflächen unter 44px: ${home.small.join(' | ')}`);
      await shot('1-start');

      // Wochenkreis
      await page.click('.rad-btn'); await page.waitForSelector('.wk-modal'); await page.waitForTimeout(400);
      const kreis = await page.evaluate(() => { const m = document.querySelector('.wk-modal'), r = m.getBoundingClientRect();
        return { fit: r.top >= 0 && r.bottom <= window.innerHeight + 1 && m.scrollHeight <= m.clientHeight + 1, now: (m.querySelector('.wk-now') || {}).dataset.w, t: (m.querySelector('.wk-info-t') || {}).textContent,
          small: [].filter.call(m.querySelectorAll('button'), b => { const q = b.getBoundingClientRect(); return q.width < 43.5 || q.height < 43.5; }).map(b => b.className) }; });
      if (!kreis.fit) E(`${T}: Wochenkreis passt nicht ohne Rollen auf den Bildschirm`);
      if (kreis.small.length) E(`${T}: Wochenkreis: Tippflächen unter 44px: ${kreis.small.join(' | ')}`);
      await shot('2-wochenkreis');
      const nowW = +kreis.now;
      await page.click(`.wk-perle[data-w="${nowW + 1}"]`); await page.waitForTimeout(300);
      const fut = await page.evaluate(() => ({ k: (document.querySelector('.wk-info-k') || {}).textContent, x: (document.querySelector('.wk-info-x') || {}).textContent, go: !!document.querySelector('.wk-geh'), dis: document.querySelector('.wk-mitte').disabled }));
      if (!/Kommt (morgen|übermorgen|in \d+ Tagen)/.test(fut.k || '') || !fut.x || fut.go || !fut.dis) E(`${T}: künftige Woche nicht verschleiert: ${JSON.stringify(fut)}`);
      await shot('3-wochenkreis-naechste-woche');
      await page.click('.wk-perle[data-w="1"]'); await page.waitForTimeout(200);
      await page.click('.wk-geh'); await page.waitForTimeout(500);
      if (await page.evaluate(() => L.store.get().sheet) !== wkId.slice(0, 5) + '01') E(`${T}: vergangene Woche lässt sich nicht öffnen`);
      await shot('4-woche-1');
      // Dorf bleibt erreichbar
      await page.click('.rad-btn'); await page.waitForSelector('.wk-modal');
      await page.click('.wk-blatt[data-s="dorf"]'); await page.waitForTimeout(400);
      if (await page.evaluate(() => L.store.get().sheet) !== 'dorf') E(`${T}: Dorf nicht erreichbar`);
      // Vorschau
      await page.click('.home-extra .vs-karte'); await page.waitForSelector('.vs-modal'); await page.waitForTimeout(400);
      const vs = await page.evaluate(() => { const m = document.querySelector('.vs-modal'), r = m.getBoundingClientRect();
        return { t: m.querySelector('.vs-title').textContent, n: m.querySelector('.vs-noch').textContent, fit: r.top >= 0 && r.bottom <= window.innerHeight + 1 && m.scrollHeight <= m.clientHeight + 1, broken: [].filter.call(m.querySelectorAll('img'), i => i.complete && !i.naturalWidth).length }; });
      if (vs.t !== 'Der Frühling kommt' || !/^noch \d+ Wochen/.test(vs.n)) E(`${T}: Vorschau-Text: ${JSON.stringify(vs)}`);
      if (!vs.fit) E(`${T}: Vorschau passt nicht auf den Bildschirm`);
      if (vs.broken) E(`${T}: kaputtes Bild in der Vorschau`);
      await shot('5-vorschau');
      await page.click('.vs-modal .close-m');
      // zurück zur laufenden Woche, Wochenspruch
      await page.evaluate(id => L.ui.renderMap(false, id), wkId); await page.waitForTimeout(300);
      if (await page.$('.ws-btn')) {
        await page.click('.ws-btn'); await page.waitForSelector('.ws-modal'); await page.waitForTimeout(300);
        if ((await page.$$('.ws-zeile')).length < 2) E(`${T}: Wochenspruch ohne Zeilen`);
        await shot('6-wochenspruch');
        await page.click('.ws-modal .close-m');
      } else E(`${T}: Knopf Wochenspruch fehlt`);

      // eine Runde auf dem ersten Wochenort (die Aufgaben selbst prüft tools/test_uebungen.mjs)
      await page.click('.pin:not(.locked)'); await page.waitForSelector('.place .go'); await page.waitForTimeout(300);
      await shot('7-ort');
      await page.click('.place .go'); await page.waitForSelector('.round .stage'); await page.waitForTimeout(500);
      await shot('8-runde');
      const n = await page.evaluate(() => L.ui._round().items.length);
      if (n < 3) E(`${T}: Runde hat nur ${n} Aufgaben`);
      for (let i = 0; i < n; i++) {
        await page.evaluate(() => { const t = L.ui._round().task; t.api.correct({ say: '', quick: true }); });
        await page.waitForTimeout(120);
        await page.click('.round .next');
        await page.waitForTimeout(200);
      }
      await page.waitForSelector('.screen.end', { timeout: 8000 }).catch(() => E(`${T}: Rundenende erscheint nicht`));
      await page.waitForTimeout(700);
      const end = await page.evaluate(id => ({ stamps: L.store.sheetStamps(id), found: L.jahr.weekFound(id), card: !!document.querySelector('.jt-end-woche'), tisch: L.jahr.data().tisch.some(e => e.k === id),
        open: L.store.placesOn(id).filter(L.store.isOpen).length, broken: [].filter.call(document.querySelectorAll('img'), i => i.complete && !i.naturalWidth).length }), wkId);
      if (end.stamps !== 1) E(`${T}: Stempel auf dem Wochenblatt: ${end.stamps}`);
      if (!end.found || !end.card || !end.tisch) E(`${T}: Fundstück der Woche fehlt ${JSON.stringify(end)}`);
      if (end.open !== 2) E(`${T}: nach einer Runde sind ${end.open} Wochenorte offen (erwartet 2: unlock 0 und 1)`);
      await shot('9-rundenende');
      // Jahreszeitentisch zeigt das Fundstück
      await page.click('.jt-to-table'); await page.waitForSelector('.jahr-tisch'); await page.waitForTimeout(400);
      await shot('10-tisch');
      await page.click('.jahr-tisch .back'); await page.waitForTimeout(300);
      // zweite Runde bringt kein zweites Wochen-Fundstück; Perle zeigt das Fundstück
      await page.click('.rad-btn'); await page.waitForSelector('.wk-modal'); await page.waitForTimeout(300);
      if (!(await page.$('.wk-now.wk-fund .wk-perle-e'))) E(`${T}: Perle der Woche zeigt das Fundstück nicht`);
      await shot('11-wochenkreis-mit-fund');
      await page.click('.wk-modal .close-m');
      // Buch und Elternbereich
      await page.click('.book-btn'); await page.waitForSelector('.book'); await shot('12-buch');
      const book = await page.evaluate(() => ({ open: document.querySelectorAll('.chapter-btn:not(.locked)').length, read: Object.keys(L.store.get().readCh).length, wk: !!document.querySelector('.book-part-woche') }));
      if (book.open < book.read || !book.wk) E(`${T}: Buch: ${JSON.stringify(book)}`);
      await page.evaluate(() => L.parents.open('fortschritt')); await page.waitForSelector('.wo-ueber'); await shot('13-eltern');
      const par = await page.evaluate(() => document.querySelector('.wo-ueber').textContent);
      if (!/Woche \d+ von 13/.test(par) || !/bleibt vollständig erhalten/.test(par)) E(`${T}: Elternübersicht: ${par.slice(0, 120)}`);
      // Fehlerkarte: ein Programmfehler in einem Klick zeigt die ruhige Karte, „Zur Karte“ führt zurück
      await page.evaluate(() => { L.ui.renderMap(); setTimeout(() => { null.klemmt; }, 0); });   // absichtlich
      await page.waitForSelector('.klemm', { timeout: 3000 }).catch(() => E(`${T}: Fehlerkarte erscheint nicht`));
      await shot('14-geklemmt');
      if (await page.$('.klemm-karte')) { await page.click('.klemm-karte'); await page.waitForTimeout(300); }
      if (!(await page.$('.home .map')) || (await page.$('.klemm'))) E(`${T}: nach der Fehlerkarte ist die Karte nicht da`);
      // die beiden absichtlichen Meldungen wieder herausnehmen
      for (let i = errs.length - 1; i >= 0; i--) if (errs[i].startsWith(T) && /klemmt|geklemmt/.test(errs[i])) errs.splice(i, 1);
      // Neu laden: Stand bleibt, Start wieder auf dem Wochenblatt
      const before = await page.evaluate(() => L.store.totalStamps());
      await page.reload(); await page.waitForFunction(() => window.L && L.ui && document.querySelector('#app > .screen'));
      const after = await page.evaluate(() => ({ n: L.store.totalStamps(), wk: (L.store.get().ext.jahr.wk || {}) }));
      if (after.n !== before || !after.wk[wkId]) E(`${T}: nach Neuladen Stempel ${after.n}/${before}, Fund ${JSON.stringify(after.wk)}`);
      console.log(`${T}: Start ${home.sheet} „${home.name}“, Vorschau „${vs.t}, ${vs.n}“, Runde mit ${n} Aufgaben gespielt, Fundstück der Woche da.`);
      await ctx.close();
    }
  }
}

/* ---------------- Teil 3: Bilder mit Ersatz ---------------- */
if (!process.argv.includes('--nur-logik')) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  const page = await ctx.newPage(); watch(page, 'Bilder');
  await open(page, '2026-12-24');
  await seedFull(page);
  await page.reload();
  await page.waitForFunction(() => window.L && L.ui && document.querySelector('#app > .screen'));
  await page.addScriptTag({ path: TESTINHALT });
  // Kunst wie aus js/art_wochen.js: ein gutes Kartenbild und Ortsbild (winziges eingebettetes Bild) und je ein Bild, das fehlt
  const r = await page.evaluate(async () => {
    const ok = 'data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==';
    const wait = ms => new Promise(f => setTimeout(f, ms));
    L.art.wochenOrt = L.art.wochenOrt || {};
    const pts = { wk_wi04a: [300, 1250], wk_wi04b: [700, 950], wk_wi04c: [320, 620], wk_wi04d: [680, 300] };
    const keep = L.art.sheets.wk_wi04, keepOrt = Object.assign({}, L.art.wochenOrt);
    L.art.sheets.wk_wi04 = { points: pts, pathD: 'M300 1250L700 950L320 620L680 300', background: () => '<img src="' + ok + '" alt="">' };
    L.art.wochenOrt.wk_wi04a = ok; L.art.wochenOrt.wk_wi04b = 'img/wochen/gibt-es-nicht.webp';
    L.ui.renderMap(false, 'wk_wi04'); await wait(900);
    const a = { bg: !!document.querySelector('.map-bild .map-bg img'), good: (document.querySelector('.pin[data-id="wk_wi04a"] img') || {}).naturalWidth > 0,
      fb: !!document.querySelector('.pin[data-id="wk_wi04b"] .bild-ersatz svg'), broken: [].filter.call(document.querySelectorAll('img'), i => i.complete && !i.naturalWidth).length,
      snow: document.querySelectorAll('.map-season').length };
    // das Kartenbild fehlt: der gezeichnete Ersatz tritt an seine Stelle
    L.art.sheets.wk_wi04.background = () => '<img src="img/wochen/gibt-es-auch-nicht.webp" alt="">';
    L.ui.renderMap(false, 'wk_wi04'); await wait(900);
    const b = { fb: !!document.querySelector('.map-bg .bild-ersatz svg'), broken: [].filter.call(document.querySelectorAll('img'), i => i.complete && !i.naturalWidth).length, pins: document.querySelectorAll('.pin').length };
    // ganz ohne Kunst (kein Eintrag): Karte und Orte gezeichnet
    delete L.art.sheets.wk_wi04; ['a','b','c','d'].forEach(k => delete L.art.wochenOrt['wk_wi04' + k]);
    L.ui.renderMap(false, 'wk_wi04'); await wait(300);
    const c = { svg: !!document.querySelector('.map-bg svg'), imgs: document.querySelectorAll('.map img').length, pins: document.querySelectorAll('.pin .pin-art svg').length };
    if (keep) L.art.sheets.wk_wi04 = keep; Object.assign(L.art.wochenOrt, keepOrt);
    L.ui.renderMap(false, 'wk_wi04'); await wait(1200);
    const d = { broken: [].filter.call(document.querySelectorAll('img'), i => i.complete && !i.naturalWidth).length, imgs: document.querySelectorAll('.map img').length };
    return { a, b, c, d };
  });
  if (!r.a.bg || !r.a.good || !r.a.fb || r.a.broken) E('Bilder: gutes/fehlendes Ortsbild: ' + JSON.stringify(r.a));
  if (r.a.snow) E('Bilder: Schnee-Schleier liegt über einem gemalten Kartenbild');
  if (!r.b.fb || r.b.broken || r.b.pins !== 4) E('Bilder: fehlendes Kartenbild ohne Ersatz: ' + JSON.stringify(r.b));
  if (!r.c.svg || r.c.imgs || r.c.pins !== 4) E('Bilder: ohne Kunst nicht gezeichnet: ' + JSON.stringify(r.c));
  if (r.d.broken) E('Bilder: kaputtes Bild mit der echten Kunst');
  await page.screenshot({ path: path.join(OUT, 'bilder-woche-4.png') });
  console.log(`Bilder: Ersatz greift (Ort und Karte), ohne Kunst gezeichnet; mit der vorhandenen Kunst ${r.d.imgs} Bilder auf dem Blatt wk_wi04, keines kaputt.`);
  await ctx.close();
}
await browser.close();
if (errs.length) { console.log('FEHLER:\n' + errs.join('\n')); process.exit(1); }
console.log('Wochenkreis: alles in Ordnung. Bildschirmfotos in ' + OUT);
