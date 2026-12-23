// Prüft, dass ein alter Spielstand beim Update vollständig erhalten bleibt:
//   Teil 1: ein Stand von vor Lieschen 2.0 (Dorf und Tal angespielt),
//   Teil 2: ein Stand, in dem ALLES gespielt ist (alle Orte mit Stempeln, alle Kapitel gelesen, Jahreszeitentisch voll)
//           – nach dem Update auf den Wochenkreis (nur die aktuelle Jahreszeit sichtbar) geht nichts verloren.
// Start: (cd app && python3 -m http.server 8377) & node tools/test_fortschritt.mjs     [BASE=…  OUT=/tmp/technik]
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch (e) { playwright = require(require.resolve('playwright', { paths: [process.env.NODE_PATH || '/opt/node-tools/node_modules', '/usr/lib/node_modules', '/usr/local/lib/node_modules'] })); }
const { chromium } = playwright;
const BASE = process.env.BASE || 'http://localhost:8377/';
const OUT = process.env.OUT || '/tmp/technik';
fs.mkdirSync(OUT, { recursive: true });
// fehlende Wochen-Dateien (404) und der im Test gesperrte Service Worker sind keine Fehler der App
const harmless = t => /Failed to load resource.*404|Service Worker registration blocked|net::ERR_/.test(t);
const d = (n) => { const x = new Date(2026, 10, 1 + n); return x.toISOString().slice(0, 10); };
const st = (n, lvl) => Array.from({ length: n }, (_, i) => ({ d: d(i), lvl: lvl || 2, first: 5, total: 6 }));
const OLD = {
  v: 1, rev: 321, created: '2026-11-01T08:00:00.000Z',
  companion: { kind: 'eule', color: '#8a6d9e', name: 'Frieda' },
  settings: { rate: 0.9, voice: '', voiceMode: 'aufnahme', autoRead: true, syl: 'immer', sounds: false, limitMin: 15, allOpen: false, season: true, advent: true },
  stamps: { hof: st(5), garten: st(4), muehle: st(3, 3), werkstatt: st(2), wald: st(2), schaeferei: st(3), weberei: st(2), korb: st(1) },
  lastLvl: { hof: 3, garten: 2, schaeferei: 1 },
  box: { 'reim:r5': { type: 'reim', place: 'hof', label: 'Kuh, Schuh, Schaf, du', item: { id: 'r5', lvl: 1, words: ['Kuh', 'Schuh', 'Schaf', 'du'], odd: 2, rime: 'uh', key: 'reim:r5' }, errors: 2, good: 1 } },
  days: [d(0), d(1), d(2), d(5), d(9)],
  practice: { date: '', ms: 0, extraMin: 0 }, read: 4,
  readCh: { d0: d(0), d1: d(1), d2: d(2), d3: d(3), d4: d(4), t0: d(6), t1: d(7) },
  sheet: 'tal', selfRate: [{ d: d(3), id: 'ec1', r: 2 }], recall: { d: d(9), s: 'Die Kuh frisst Gras.' },
  ext: { winter: { lights: { '2026-12-01': true, '2026-12-02': true }, verses: { wv1: true } } },
  ownWords: [{ w: 'Lieschen' }], outdoor: 7, lastPlace: 'weberei'
};
const KEEP = ['companion', 'stamps', 'lastLvl', 'box', 'days', 'readCh', 'selfRate', 'recall', 'ownWords', 'outdoor', 'lastPlace', 'created'];
const errs = [];
const browser = await chromium.launch();
for (const [w, h] of [[375, 812], [1180, 820]]) {
  const page = await (await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' })).newPage();
  page.on('pageerror', e => errs.push(`${w}: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error' && !harmless(m.text())) errs.push(`${w} console: ${m.text()}`); });
  await page.addInitScript(s => { if (!sessionStorage.getItem('done')) { localStorage.clear(); localStorage.setItem('lieschen-app-v1', s); sessionStorage.setItem('done', '1'); } }, JSON.stringify(OLD));
  await page.goto(BASE + '?datum=2026-12-13');
  await page.waitForTimeout(1500);
  const after = await page.evaluate(() => JSON.parse(localStorage.getItem('lieschen-app-v1')));
  for (const k of KEEP) if (JSON.stringify(after[k]) !== JSON.stringify(OLD[k])) errs.push(`${w}: ${k} verändert`);
  for (const k of Object.keys(OLD.settings)) if (after.settings[k] !== OLD.settings[k]) errs.push(`${w}: settings.${k} verändert`);
  if (JSON.stringify(after.ext.winter) !== JSON.stringify(OLD.ext.winter)) errs.push(`${w}: ext.winter verändert`);
  const info = await page.evaluate(() => ({
    open: L.content.places.filter(L.store.isOpen).map(p => p.id),
    sheets: L.content.sheets.filter(s => L.store.sheetOpen(s.id)).map(s => s.id),
    total: L.store.totalStamps(), stage: L.store.stage(), season: L.store.season()
  }));
  for (const id of ['hof', 'garten', 'muehle', 'werkstatt', 'wald', 'schaeferei', 'weberei', 'korb', 'toepferei'])
    if (!info.open.includes(id)) errs.push(`${w}: Ort ${id} ist zu`);
  if (info.total !== 22) errs.push(`${w}: Stempel ${info.total} statt 22`);
  if (!info.sheets.includes('winterwald')) errs.push(`${w}: Winterwald (aktuelle Jahreszeit) nicht offen`);
  if (info.sheets.includes('lenz')) errs.push(`${w}: Frühling zu früh offen`);
  console.log(`${w}×${h}: Jahreszeit ${info.season}, offene Blätter ${info.sheets.join(', ')}, offene Orte ${info.open.length}, Stempel ${info.total}, Stufe ${info.stage}`);
  await page.screenshot({ path: `${OUT}/fortschritt-${w}.png` });
  // Neu laden: Stand bleibt
  await page.reload(); await page.waitForTimeout(1000);
  const again = await page.evaluate(() => JSON.parse(localStorage.getItem('lieschen-app-v1')));
  if (JSON.stringify(again.stamps) !== JSON.stringify(OLD.stamps)) errs.push(`${w}: Stempel nach Neuladen verändert`);
  // Sicherung exportieren und wieder einspielen: neue ext-Daten bleiben
  const rt = await page.evaluate(() => {
    const s = L.store.get(); s.ext.jahr = s.ext.jahr || { v: 1 }; s.ext.jahr.testmarke = 'bleibt'; L.store.save();
    const txt = L.store.exportData(); const r = L.store.importData(txt);
    return { ok: r !== false, mark: (L.store.get().ext.jahr || {}).testmarke, stamps: L.store.totalStamps() };
  });
  if (rt.mark !== 'bleibt' || rt.stamps !== 22) errs.push(`${w}: Sicherung verliert Daten ${JSON.stringify(rt)}`);
  await page.close();
}

/* ---------- Teil 2: alles gespielt ---------- */
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  const T = 'alles gespielt';
  page.on('pageerror', e => errs.push(`${T}: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error' && !harmless(m.text())) errs.push(`${T} console: ${m.text()}`); });
  const ready = () => page.waitForFunction(() => window.L && L.ui && document.querySelector('#app > .screen'), null, { timeout: 15000 });
  // Den vollen Stand aus den Inhalten bauen (alle Orte und Kapitel, die es vor dem Wochenkreis gab) und als „alten“ Stand ablegen
  await page.goto(BASE + '?datum=2026-11-28'); await ready();
  const FULL = await page.evaluate(() => {
    const isWk = id => { const sh = L.store.sheetDef(id); return !!sh && typeof sh.week === 'number'; };
    const day = i => { const d = new Date(2026, 5, 1 + i, 12); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
    const s = { v: 1, rev: 900, created: '2026-06-01T08:00:00.000Z', companion: { kind: 'schaf', color: '#f0e6d2', name: 'Wolke' },
      settings: { rate: 0.86, voice: '', voiceMode: 'aufnahme', autoRead: false, syl: 'zuschaltbar', sounds: false, limitMin: 20, allOpen: false, season: true, advent: true, tagesfund: true },
      stamps: {}, lastLvl: {}, box: {}, days: Array.from({ length: 150 }, (_, i) => day(i)), practice: { date: '', ms: 0, extraMin: 0 }, read: 9, readCh: {},
      sheet: 'ernte', selfRate: [{ d: day(3), id: 'ec1', r: 1 }], recall: { d: day(149), s: 'Der Igel schläft im Laub.' }, ext: {}, ownWords: [{ w: 'Laterne' }], outdoor: 41, lastPlace: 'he_muehle' };
    L.content.places.forEach((p, k) => { if (isWk(p.sheet || 'dorf')) return; s.stamps[p.id] = Array.from({ length: 9 + (k % 4) }, (_, i) => ({ d: day(i * 3 + k % 5), lvl: 1 + (i % 3), first: 5, total: 6 })); s.lastLvl[p.id] = 3; });
    L.content.story.forEach((c, k) => { if (!isWk(c.sheet || 'dorf')) s.readCh[c.id] = day(k); });
    const all = se => L.jahr.itemsOf(se).map(it => it.id);
    s.ext.jahr = { v: 1, j: '2026-herbst', tisch: all('herbst').slice(0, 20).map((k, i) => ({ k, x: 10 + i * 4, y: 20 + (i % 5) * 12, r: i - 8, t: 1000 + i })),
      kiste: { fruehling: all('fruehling'), sommer: all('sommer'), herbst: all('herbst').slice(20), winter: [] } };
    s.ext.winter = { lights: { '2025-12-01': true }, verses: { wv1: true } };
    s.ext.tagesfund = { d: day(140), tage: [day(100), day(140)] };
    s.ext.backup = { last: '2026-11-01T10:00:00.000Z' };
    return s;
  });
  const nStamps = Object.values(FULL.stamps).reduce((a, l) => a + l.length, 0), nRead = Object.keys(FULL.readCh).length;
  const finds = [...FULL.ext.jahr.tisch.map(e => e.k), ...Object.values(FULL.ext.jahr.kiste).flat()].sort().join(',');
  await ctx.addInitScript(st => { if (!sessionStorage.getItem('voll')) { localStorage.clear(); localStorage.setItem('lieschen-app-v1', st); sessionStorage.setItem('voll', '1'); } }, JSON.stringify(FULL));
  const KEEP2 = ['companion', 'stamps', 'lastLvl', 'days', 'readCh', 'selfRate', 'recall', 'ownWords', 'outdoor', 'lastPlace', 'created', 'read'];
  for (const datum of ['2026-12-20', '2027-01-15', '2027-03-01', '2027-07-10', '2027-10-05']) {
    await page.goto(BASE + '?datum=' + datum); await ready(); await page.waitForTimeout(500);
    const st = await page.evaluate(() => JSON.parse(localStorage.getItem('lieschen-app-v1')));
    for (const k of KEEP2) if (JSON.stringify(st[k]) !== JSON.stringify(FULL[k])) errs.push(`${T} ${datum}: ${k} verändert`);
    for (const k of ['winter', 'tagesfund', 'backup']) if (JSON.stringify(st.ext[k]) !== JSON.stringify(FULL.ext[k])) errs.push(`${T} ${datum}: ext.${k} verändert`);
    const info = await page.evaluate(() => {
      const se = L.store.season();
      L.jahr.openTable('dorf');                       // Tisch öffnen: Fundstücke früherer Jahreszeiten wandern in die Kiste, keines verschwindet
      const j = L.jahr.data();
      const finds = j.tisch.map(e => e.k).concat(j.kiste.fruehling, j.kiste.sommer, j.kiste.herbst, j.kiste.winter).sort().join(',');
      L.ui.renderBook();
      const shown = [].map.call(document.querySelectorAll('.book .chapter-btn:not(.locked)'), b => L.content.story[+b.dataset.i].id);
      const missing = Object.keys(L.store.get().readCh).filter(id => shown.indexOf(id) < 0);
      // ein gelesenes Kapitel eines ruhenden Blatts lässt sich weiter aufschlagen
      const rest = L.content.story.find(c => { const sh = L.store.sheetDef(c.sheet || 'dorf'); return sh && sh.season && sh.season !== se && L.store.isRead(c); });
      let reader = true;
      if (rest) { L.ui.openChapter(L.content.story.indexOf(rest)); reader = !!document.querySelector('.reader .story-text'); }
      L.ui.renderMap();
      const sheet = L.store.get().sheet, def = L.store.sheetDef(sheet);
      return { se, total: L.store.totalStamps(), stage: L.store.stage(), finds, missing, reader, sheet, sheetOk: L.store.sheetOpen(sheet) && (!def.season || def.season === se),
        other: L.content.sheets.filter(x => x.season && x.season !== se && L.store.sheetOpen(x.id)).map(x => x.id), pins: document.querySelectorAll('.home .pin').length,
        dorfTal: L.store.sheetOpen('dorf') && L.store.sheetOpen('tal') };
    });
    if (info.total !== nStamps) errs.push(`${T} ${datum}: Stempel ${info.total} statt ${nStamps}`);
    if (info.stage !== 5) errs.push(`${T} ${datum}: Begleiter-Stufe ${info.stage}`);
    if (info.finds !== finds) errs.push(`${T} ${datum}: Fundstücke verändert`);
    if (info.missing.length) errs.push(`${T} ${datum}: im Buch fehlen gelesene Kapitel: ${info.missing.slice(0, 8).join(', ')}`);
    if (!info.reader) errs.push(`${T} ${datum}: gelesenes Kapitel eines ruhenden Blatts lässt sich nicht öffnen`);
    if (!info.sheetOk || !info.pins) errs.push(`${T} ${datum}: Karte zeigt ${info.sheet} (${info.pins} Orte)`);
    if (info.other.length) errs.push(`${T} ${datum}: andere Jahreszeit offen: ${info.other.join(', ')}`);
    if (!info.dorfTal) errs.push(`${T} ${datum}: Dorf oder Tal ist zu`);
    const again = await page.evaluate(() => JSON.parse(localStorage.getItem('lieschen-app-v1')));
    if (JSON.stringify(again.stamps) !== JSON.stringify(FULL.stamps) || JSON.stringify(again.readCh) !== JSON.stringify(FULL.readCh)) errs.push(`${T} ${datum}: Stempel/Kapitel nach dem Spielen verändert`);
    console.log(`${T} ${datum}: ${info.se}, Karte ${info.sheet}, ${info.total} Stempel, ${nRead} gelesene Kapitel im Buch, Fundstücke vollständig.`);
    if (datum === '2026-12-20') await page.screenshot({ path: `${OUT}/fortschritt-voll-karte.png` });
  }
  // Sicherung: Export -> alles löschen -> Import ergibt denselben Stand; auch eine alte Sicherung (ohne Hülle) lässt sich laden
  const rt = await page.evaluate(old => {
    const pick = s => JSON.stringify([s.stamps, s.readCh, s.days, s.companion, s.ext.jahr, s.ext.winter, s.ext.wochen, s.ownWords, s.outdoor, s.lastLvl]);
    const before = pick(L.store.get()), n = L.store.totalStamps();
    const txt = L.store.exportData();
    L.store.reset();
    const empty = L.store.totalStamps();
    const r = L.store.importData(txt);
    const same = pick(L.store.get()) === before;
    const u = L.store.undoImport ? L.store.hasUndo() : false;
    const r2 = L.store.importData(JSON.stringify(old));      // alte Sicherung: nur die Daten, ohne { app: 'lieschen' }
    const s2 = L.store.get();
    const oldOk = r2.ok && Object.keys(s2.stamps).length === Object.keys(old.stamps).length && s2.readCh.d4 && s2.companion.name === old.companion.name;
    const r3 = L.store.importData(txt);                      // und wieder zurück auf den vollen Stand
    return { ok: r.ok, same, n, empty, after: L.store.totalStamps(), undo: u, oldOk, back: r3.ok && pick(L.store.get()) === before };
  }, OLD);
  if (!rt.ok || !rt.same || rt.empty !== 0 || rt.after !== rt.n) errs.push(`${T}: Export -> Import nicht rund ${JSON.stringify(rt)}`);
  if (!rt.oldOk) errs.push(`${T}: alte Sicherung lässt sich nicht laden`);
  if (!rt.back) errs.push(`${T}: Rückweg nach dem Laden einer alten Sicherung verliert Daten`);
  console.log(`${T}: Sicherung rund (${rt.n} Stempel), alte Sicherung ladbar: ${rt.oldOk}`);
  await ctx.close();
}
await browser.close();
if (errs.length) { console.log('FEHLER:\n' + errs.join('\n')); process.exit(1); }
console.log('Fortschritt bleibt vollständig erhalten.');
