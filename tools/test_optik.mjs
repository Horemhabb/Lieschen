// Prüft das Aussehen der Wochenblätter und des Rahmens (css/lieschen3.css) auf allen Zielgrößen.
// Aufruf: (cd app && python3 -m http.server 8377) & node tools/test_optik.mjs [--bilder]
//   BASE=http://localhost:8377/  OUT=/tmp/optik (Bildschirmfotos mit --bilder)
// Je Jahreszeit (Datum) und Größe (Handy hoch 390×844 und 375×667, Handy quer 844×390, iPad hoch 820×1180,
// iPad quer 1180×820) werden alle 13 Wochenblätter gezeichnet („alle Orte offen“). Geprüft wird:
//   - Lichtspirale, Jahreszeitentisch und Stiefel überdecken keinen Ort (Ortsbild, Namensschild, Schloss/Stempel)
//     und liegen ganz auf der Karte (js/wochen.js, freiePlaetze);
//   - kein waagerechtes Rollen, alle Knöpfe mindestens 44 × 44 px;
//   - Ort, Runde, Rundenende, Buch, Wochenkreis und Vorschau: kein waagerechtes Rollen, Tippflächen ≥ 44 px,
//     Dialoge passen auf den Bildschirm.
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
const OUT = process.env.OUT || '/tmp/optik';
const BILDER = process.argv.includes('--bilder');
const TESTINHALT = path.join(here, 'wochen_testinhalt.js');
if (BILDER) fs.mkdirSync(OUT, { recursive: true });
const errs = [];
const E = m => { errs.push(m); };
const harmless = t => /Failed to load resource.*404|Service Worker registration blocked|net::ERR_/.test(t);

// NUR=winter,handy schränkt auf Jahreszeiten und Größen ein (Name enthalten)
const NUR = (process.env.NUR || '').split(',').filter(Boolean);
const passt = n => !NUR.length || NUR.some(x => n.includes(x));
const DATEN = [['2026-12-24', 'winter'], ['2027-04-10', 'fruehling'], ['2027-07-10', 'sommer'], ['2027-10-05', 'herbst']].filter(d => !NUR.some(x => /winter|fruehling|sommer|herbst/.test(x)) || passt(d[1]));
const GROESSEN = [[390, 844, 'handy'], [375, 667, 'handy-klein'], [844, 390, 'handy-quer'], [820, 1180, 'ipad-hoch'], [1180, 820, 'ipad-quer']].filter(g => !NUR.some(x => /handy|ipad/.test(x)) || NUR.includes(g[2]));

async function seed(page) {
  await page.evaluate(() => {
    const s = L.store.get();
    s.companion = { kind: 'igel', color: null, name: 'Mimi' };
    const wk = id => { const sh = L.store.sheetDef(id); return !!sh && typeof sh.week === 'number'; };
    L.content.places.forEach(p => { if (!wk(p.sheet || 'dorf')) s.stamps[p.id] = Array.from({ length: 10 }, (_, i) => ({ d: '2026-11-' + String(1 + i).padStart(2, '0'), lvl: 2, first: 5, total: 6 })); });
    L.content.story.forEach(c => { if (!wk(c.sheet || 'dorf')) s.readCh[c.id] = '2026-11-20'; });
    s.days = ['2026-11-01', '2026-11-02', '2026-11-03']; s.settings.autoRead = false; s.settings.sounds = false; s.settings.allOpen = true;
    L.store.save();
  });
}
async function ready(page) {
  await page.waitForFunction(() => window.L && L.ui && document.querySelector('#app > .screen'), null, { timeout: 15000 });
  await page.addScriptTag({ path: TESTINHALT });
}
// misst auf der Startseite: Ortsteile, Extras, Karte, kleine Knöpfe, Breite
const MESSEN = () => {
  const map = document.querySelector('.home .map'), M = map.getBoundingClientRect();
  const box = el => { const r = el.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; };
  const parts = el => [].map.call(el.children, box).filter(b => b.w && b.h);
  const pins = [].map.call(map.querySelectorAll('.pin'), p => ({ id: p.dataset.id, parts: parts(p) }));
  const extras = [].map.call(map.querySelectorAll('.wi-spiral-btn, .jt-map-btn, .wi-boot'), x => ({ cls: x.className.split(' ')[0], parts: parts(x), all: box(x) }));
  const small = [].filter.call(document.querySelectorAll('.home button'), b => { const r = b.getBoundingClientRect(); return r.width > 0 && (r.width < 43.5 || r.height < 43.5); }).map(b => b.className.split(' ')[0]);
  return { M: box(map), pins, extras, small, wide: document.documentElement.scrollWidth - window.innerWidth };
};
const ueber = (a, b) => Math.max(0, Math.min(a.r, b.r) - Math.max(a.l, b.l)) * Math.max(0, Math.min(a.b, b.b) - Math.max(a.t, b.t));

const browser = await chromium.launch();
let blaetter = 0, extrasGezaehlt = 0;
for (const [datum, zeit] of DATEN) {
  for (const [w, h, tag] of GROESSEN) {
    const T = `${zeit} ${tag}`;
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, serviceWorkers: 'block', hasTouch: w < 900 });
    const page = await ctx.newPage();
    page.on('pageerror', e => E(`${T}: Seitenfehler: ${e.message}`));
    page.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !harmless(m.text())) E(`${T}: Konsole: ${m.text()}`); });
    await page.goto(BASE + '?datum=' + datum); await ready(page);
    await seed(page);
    await page.reload(); await ready(page);
    await page.evaluate(() => L.ui.start(document.getElementById('app'), document.getElementById('live')));
    await page.evaluate(() => document.fonts && document.fonts.ready);
    const ids = await page.evaluate(() => L.store.weekSheets(L.store.season()).map(s => s.id));
    if (ids.length !== 13) E(`${T}: ${ids.length} Wochenblätter`);
    for (const id of ids) {
      await page.evaluate(id => L.ui.renderMap(false, id), id);
      await page.waitForTimeout(60);
      const m = await page.evaluate(MESSEN);
      blaetter++;
      if (m.wide > 1) E(`${T} ${id}: Startseite ${m.wide}px zu breit`);
      if (m.small.length) E(`${T} ${id}: Tippflächen unter 44px: ${m.small.join(', ')}`);
      if (zeit === 'winter' && !m.extras.some(x => x.cls === 'wi-spiral-btn')) E(`${T} ${id}: Lichtspirale fehlt (Advent)`);
      if (!m.extras.some(x => x.cls === 'jt-map-btn')) E(`${T} ${id}: Jahreszeitentisch fehlt`);
      m.extras.forEach((x, i) => {
        extrasGezaehlt++;
        if (x.all.w < 43.5 || x.all.h < 43.5) E(`${T} ${id}: ${x.cls} kleiner als 44px`);
        x.parts.forEach(q => {
          if (q.l < m.M.l - 1 || q.r > m.M.r + 1 || q.t < m.M.t - 1 || q.b > m.M.b + 1) E(`${T} ${id}: ${x.cls} ragt aus der Karte`);
          m.pins.forEach(p => p.parts.forEach(pp => { if (ueber(q, pp) > 1) E(`${T} ${id}: ${x.cls} überdeckt den Ort ${p.id}`); }));
          m.extras.forEach((y, j) => { if (j > i) y.parts.forEach(yy => { if (ueber(q, yy) > 1) E(`${T} ${id}: ${x.cls} überdeckt ${y.cls}`); }); });
        });
      });
      if (BILDER && (id.endsWith('04') || id.endsWith('01'))) await page.screenshot({ path: path.join(OUT, `${zeit}-${tag}-${id}.png`) });
    }
    // die übrigen Bildschirme der laufenden Woche
    const wk = await page.evaluate(() => L.store.week().id);
    await page.evaluate(id => L.ui.renderMap(false, id), wk); await page.waitForTimeout(100);
    const pruefe = async (was, sel) => {
      const r = await page.evaluate(sel => {
        const scope = sel ? document.querySelector(sel) : document;
        const small = [].filter.call((scope || document).querySelectorAll('button'), b => { const q = b.getBoundingClientRect(); return q.width > 0 && q.height > 0 && (q.width < 43.5 || q.height < 43.5) && !b.closest('[hidden]'); }).map(b => b.className.split(' ')[0]);
        const m = document.querySelector('.modal');
        const fit = !m || (m.getBoundingClientRect().top >= -1 && m.getBoundingClientRect().bottom <= innerHeight + 1);
        return { small, fit, wide: document.documentElement.scrollWidth - innerWidth };
      }, sel);
      if (r.wide > 1) E(`${T} ${was}: ${r.wide}px zu breit`);
      if (r.small.length) E(`${T} ${was}: Tippflächen unter 44px: ${r.small.join(', ')}`);
      if (!r.fit) E(`${T} ${was}: Dialog passt nicht auf den Bildschirm`);
      if (BILDER) await page.screenshot({ path: path.join(OUT, `${zeit}-${tag}-${was}.png`) });
    };
    await page.click('.rad-btn'); await page.waitForSelector('.wk-modal'); await page.waitForTimeout(150); await pruefe('wochenkreis', '.modal');
    await page.click('.wk-modal .close-m');
    await page.click('.home-extra .vs-karte'); await page.waitForSelector('.vs-modal'); await page.waitForTimeout(150); await pruefe('vorschau', '.modal');
    await page.click('.vs-modal .close-m');
    await page.click('.pin:not(.locked)'); await page.waitForSelector('.place .go'); await pruefe('ort');
    await page.click('.place .go'); await page.waitForSelector('.round .stage'); await page.waitForTimeout(250); await pruefe('runde', '.screen');
    const n = await page.evaluate(() => L.ui._round().items.length);
    for (let i = 0; i < n; i++) {
      await page.evaluate(() => L.ui._round().task.api.correct({ say: '', quick: true }));
      await page.waitForTimeout(60); await page.click('.round .next'); await page.waitForTimeout(80);
    }
    await page.waitForSelector('.screen.end', { timeout: 8000 }); await page.waitForTimeout(400); await pruefe('rundenende');
    await page.evaluate(() => L.ui.renderBook()); await page.waitForTimeout(100); await pruefe('buch');
    await ctx.close();
  }
}
await browser.close();
console.log(`${blaetter} Wochenblätter in ${GROESSEN.length} Größen geprüft, ${extrasGezaehlt} Knöpfe (Lichtspirale/Tisch) gelegt.`);
if (errs.length) { console.log('FEHLER (' + errs.length + '):'); [...new Set(errs)].slice(0, 80).forEach(e => console.log(' - ' + e)); process.exit(1); }
console.log('Alles in Ordnung.');
