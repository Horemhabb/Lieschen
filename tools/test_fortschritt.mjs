// Prüft, dass ein alter Spielstand (Stand vor Lieschen 2.0) beim Update vollständig erhalten bleibt.
// Start: cd app && python3 -m http.server 8120 ; dann node tools/test_fortschritt.mjs
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const BASE = process.env.BASE || 'http://localhost:8120/';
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
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  page.on('pageerror', e => errs.push(`${w}: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error') errs.push(`${w} console: ${m.text()}`); });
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
  await page.screenshot({ path: `/home/user/shots/fortschritt-${w}.png` });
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
await browser.close();
if (errs.length) { console.log('FEHLER:\n' + errs.join('\n')); process.exit(1); }
console.log('Fortschritt bleibt vollständig erhalten.');
