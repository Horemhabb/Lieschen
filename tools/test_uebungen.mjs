// Testlauf für die zwölf Übungsformen des Jahreskreises (js/exercises_jahr.js) und die acht des
// Wochenkreises (js/exercises_neu.js: wortleiter, weg, dialog, fehler, wortsuche, minibuch, raus, wortfamilie).
// Spielt jede Form im Browser durch (falsch, richtig, Hilfe 1–3, Ziehen) bei 375×812 und 1180×820
// (die acht neuen bei 390×844 und 1180×820), dazu Einzelprüfungen der neuen Formen (Gitter, Blättern,
// Wischen, Tastatur, Berührung, kaputte Einträge, Prüfregeln).
// Die Beispiel-Aufgaben stehen nur hier bzw. in tools/test_neu_daten.js, nicht in der App.
// Aufruf: (cd app && python3 -m http.server 8102) & node tools/test_uebungen.mjs [typ …]
//   OUT=/tmp/uebungen legt die Bildschirmfotos dorthin. Steht js/exercises_neu.js noch nicht in index.html,
//   setzt der Test Skript und Stil selbst in die Seite.
import { createRequire } from 'module';
import fs from 'fs';
import vm from 'vm';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawnSync } from 'child_process';
const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch (e) { playwright = require(require.resolve('playwright', { paths: [process.env.NODE_PATH || '/usr/lib/node_modules', '/usr/local/lib/node_modules'] })); }
const { chromium } = playwright;

const BASE = process.env.BASE || 'http://localhost:8102/';
const OUT = process.env.OUT || '/home/user/shots/uebungen';
fs.mkdirSync(OUT, { recursive: true });

const P = 'jx_test';
const ITEMS = {
  bild: [
    { id: 'tb1', lvl: 1, place: P, s: 'Der Regen fällt auf die Tulpen.', opts: ['🌧️🌷', '☀️🌷', '🌧️🍂'], ok: 0 },
    { id: 'tb2', lvl: 2, place: P, s: 'Die Katze schläft in der Sonne.', opts: ['🐈☀️', '🐈🌙', '🐕☀️'], ok: 0 },
    { id: 'tb3', lvl: 2, s: 'Im Teich schwimmt ein Fisch.', opts: ['🐟', '🐦', '🐌'], ok: 0 },
    { id: 'tb4', lvl: 3, place: P, s: 'Am Abend leuchten die Sterne über dem Haus.', opts: ['🌟🏠', '☀️🏠', '🌧️🏠'], ok: 0 },
    { id: 'tbX', lvl: 2, place: 'jx_fremd', s: 'FREMD darf nicht kommen.', opts: ['❌', '❌'], ok: 0 }
  ],
  raetsel: [
    { id: 'tr1', lvl: 1, place: P, lines: ['Ich bin rund und rot.', 'Ich hänge am Baum.'], opts: [{ t: 'Apfel', e: '🍎' }, { t: 'Ball', e: '⚽' }, { t: 'Birne', e: '🍐' }], ok: 0 },
    { id: 'tr2', lvl: 2, place: P, lines: ['Ich habe Stacheln.', 'Im Winter schlafe ich unter dem Laub.'], opts: [{ t: 'Igel', e: '🦔' }, { t: 'Maus', e: '🐭' }, { t: 'Eule', e: '🦉' }], ok: 0 },
    { id: 'tr3', lvl: 3, place: P, lines: ['Ich bin weiß und kalt.', 'Ich falle leise vom Himmel.', 'Im Frühling schmelze ich.'], opts: [{ t: 'Regen', e: '🌧️' }, { t: 'Schnee', e: '❄️' }, { t: 'Wolke', e: '☁️' }], ok: 1 }
  ],
  vers: [
    { id: 'tv1', lvl: 1, place: P, lines: ['Die Sonne lacht,', 'der Tag erwacht,', 'die Lerche singt,', 'das Bächlein _.'], ok: 'springt', no: ['fließt', 'rauscht'] },
    { id: 'tv2', lvl: 2, place: P, lines: ['Der Wind, der weht,', 'das Gras sich dreht,', 'die Biene summt,', 'die Hummel _.'], ok: 'brummt', no: ['fliegt', 'singt'] },
    { id: 'tv3', lvl: 3, lines: ['Im Garten blüht der Flieder,', 'die Amsel singt ihr _.'], ok: 'Lieder', no: ['Lied', 'Nest'] }
  ],
  sortier: [
    { id: 'ts1', lvl: 1, place: P, cats: [{ t: 'Frühling', e: '🌷' }, { t: 'Herbst', e: '🍂' }], words: [{ w: 'Krokus', c: 0 }, { w: 'Kastanie', c: 1 }, { w: 'Tulpe', c: 0 }, { w: 'Drachen', c: 1 }] },
    { id: 'ts2', lvl: 2, place: P, cats: [{ t: 'Tiere', e: '🐾' }, { t: 'Pflanzen', e: '🌿' }], words: [{ w: 'Igel', c: 0 }, { w: 'Moos', c: 1 }, { w: 'Eule', c: 0 }, { w: 'Farn', c: 1 }, { w: 'Dachs', c: 0 }, { w: 'Eiche', c: 1 }] },
    { id: 'ts3', lvl: 3, place: P, cats: [{ t: 'Wasser', e: '💧' }, { t: 'Luft', e: '🌬️' }, { t: 'Erde', e: '🌱' }], words: [{ w: 'Fisch', c: 0 }, { w: 'Vogel', c: 1 }, { w: 'Wurm', c: 2 }, { w: 'Frosch', c: 0 }, { w: 'Falter', c: 1 }, { w: 'Maulwurf', c: 2 }] }
  ],
  paare: [
    { id: 'tp1', lvl: 1, place: P, kind: 'gegenteil', pairs: [['warm', 'kalt'], ['hell', 'dunkel'], ['groß', 'klein'], ['laut', 'leise']] },
    { id: 'tp2', lvl: 2, place: P, kind: 'bild', pairs: [['Igel', '🦔'], ['Apfel', '🍎'], ['Mond', '🌙'], ['Schnecke', '🐌']] },
    { id: 'tp3', lvl: 3, place: P, kind: 'reim', pairs: [['Haus', 'Maus'], ['Hand', 'Sand'], ['Baum', 'Traum'], ['Kerze', 'Herze'], ['Tisch', 'Fisch']] }
  ],
  brief: [
    { id: 'tbr1', lvl: 1, place: P, from: 'Die Imkerin', text: 'Liebe {name}, morgen ernten wir den Honig. Bring bitte Kerzen mit. Deine Imkerin.', qs: [{ q: 'Was soll {name} mitbringen?', opts: ['Honig', 'Kerzen', 'Wolle'], ok: 1 }] },
    { id: 'tbr2', lvl: 2, place: P, from: 'Der Schäfer', text: 'Hallo {name}! Die Lämmer sind da. Sie sind weiß und noch ganz klein. Komm am Sonntag auf die Weide.', qs: [{ q: 'Wer ist da?', opts: ['die Lämmer', 'die Kühe', 'die Gänse'], ok: 0 }, { q: 'Wann soll {name} kommen?', opts: ['am Montag', 'am Sonntag', 'heute'], ok: 1 }] }
  ],
  schlange: [
    { id: 'tsl1', lvl: 1, place: P, s: 'Der Hahn kräht laut.' },
    { id: 'tsl2', lvl: 2, place: P, s: 'Die Katze trinkt Milch.' },
    { id: 'tsl3', lvl: 3, place: P, s: 'Im Herbst fallen bunte Blätter.' },
    { id: 'tsl4', lvl: 2, place: P, s: 'Der Fuß ist groß.' }
  ],
  malen: [
    { id: 'tm1', lvl: 1, place: P, steps: [{ s: 'Mal den Apfel rot.', obj: 'apfel', color: 'rot' }] },
    { id: 'tm2', lvl: 2, place: P, steps: [{ s: 'Mal den Mond gelb.', obj: 'mond', color: 'gelb' }, { s: 'Das Boot ist braun.', obj: 'boot', color: 'braun' }] },
    { id: 'tm3', lvl: 3, place: P, steps: [{ s: 'Der Fisch wird blau.', obj: 'fisch', color: 'blau' }, { s: 'Mal die Blume rosa.', obj: 'blume', color: 'rosa' }, { s: 'Das Herz wird lila.', obj: 'herz', color: 'lila' }] }
  ],
  legen: [
    { id: 'tl1', lvl: 1, place: P, w: 'Nest', e: '🐣' },
    { id: 'tl2', lvl: 2, place: P, w: 'Sonne', e: '☀️' },
    { id: 'tl3', lvl: 3, place: P, w: 'Kerze', e: 'svg:kerze', decoy: 'k' },
    { id: 'tl4', lvl: 2, place: P, w: 'Igel', e: '🦔' }
  ],
  rezept: [
    { id: 'trz1', lvl: 1, place: P, title: 'Kräuterquark', text: 'Wir brauchen Quark, Schnittlauch und Salz.', things: [{ id: 'quark', e: '🥛', label: 'Quark' }, { id: 'schnitt', e: '🌿', label: 'Schnittlauch' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'honig', e: '🍯', label: 'Honig' }], need: ['quark', 'schnitt', 'salz'] },
    { id: 'trz2', lvl: 3, place: P, title: 'Apfelmus', text: 'Für Apfelmus nimmst du Äpfel, Zucker und ein wenig Zimt. Butter brauchst du nicht.', things: [{ id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'zimt', e: '🟫', label: 'Zimt' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'ei', e: '🥚', label: 'Ei' }], need: ['apfel', 'zucker', 'zimt'] }
  ],
  praep: [
    { id: 'tpr1', lvl: 1, place: P, s: 'Der Igel schläft unter dem Laub.', obj: { e: '🦔', t: 'Igel' }, ref: { e: '🍂', t: 'Laub' }, ok: 'unter', opts: ['auf', 'unter', 'neben'] },
    { id: 'tpr2', lvl: 2, place: P, s: 'Die Katze sitzt auf dem Stuhl.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🪑', t: 'Stuhl' }, ok: 'auf', opts: ['auf', 'unter', 'hinter'] },
    { id: 'tpr3', lvl: 3, place: P, s: 'Die Maus sitzt zwischen den Kürbissen.', obj: { e: '🐭', t: 'Maus' }, ref: { e: '🎃', t: 'Kürbis' }, ok: 'zwischen', opts: ['zwischen', 'vor', 'über', 'in'] },
    { id: 'tpr4', lvl: 2, place: P, s: 'Der Vogel fliegt über den Baum.', obj: { e: '🐦', t: 'Vogel' }, ref: { e: '🌳', t: 'Baum' }, ok: 'über', opts: ['über', 'hinter', 'neben'] }
  ],
  wortbild: [
    { id: 'twb1', lvl: 1, place: P, w: 'Schneeglöckchen', opts: ['Schneeglöckchen', 'Schneeflöckchen', 'Schneegöckchen'], e: '❄️' },
    { id: 'twb2', lvl: 2, place: P, w: 'Kastanie', opts: ['Kastanie', 'Kastanei', 'Kasstanie'], e: '🌰' },
    { id: 'twb3', lvl: 3, place: P, w: 'Eichhörnchen', opts: ['Eichhörnchen', 'Eichörnchen', 'Eichhörnschen'] }
  ]
};
// Die acht neuen Formen: Beispiele aus tools/test_neu_daten.js (dort Ort nx_test, hier der Test-Ort P)
const HERE = path.dirname(fileURLToPath(import.meta.url));
const NEU = (() => { const g = {}; vm.runInNewContext(fs.readFileSync(path.join(HERE, 'test_neu_daten.js'), 'utf8'), { window: g }); return g.LIESCHEN_TEST_NEU; })();
const NEU_TYPES = Object.keys(NEU.items);
for (const t of NEU_TYPES) {
  ITEMS[t] = NEU.items[t].map(it => ({ ...it, place: P }));
  ITEMS[t].push({ ...NEU.items[t][0], id: NEU.items[t][0].id + 'X', place: 'jx_fremd' });
}
const TYPES = Object.keys(ITEMS);
const only = process.argv.slice(2).filter(a => TYPES.includes(a));
// „neu“ allein: nur die Einzelprüfungen der acht neuen Formen
const run = only.length ? only : process.argv.includes('neu') ? [] : TYPES;

function state() {
  return {
    v: 1, rev: 0, created: new Date().toISOString(), companion: { kind: 'katze', color: 'grau', name: 'Mimi' },
    settings: { rate: 0.82, voice: '', voiceMode: 'geraet', autoRead: false, syl: 'zuschaltbar', sounds: false, limitMin: 0, allOpen: true },
    stamps: {}, lastLvl: {}, box: {}, days: [], practice: { date: '', ms: 0, extraMin: 0 }, read: -1, readCh: {}, sheet: 'dorf',
    selfRate: [], recall: null, ext: {}, ownWords: [], outdoor: 0, lastPlace: 'hof'
  };
}

const errors = [];
const results = [];
// index.html nennt manchmal schon Dateien, die andere gerade erst bauen: deren 404 ist hier kein Fehler
const KOMMT = /(wochen_[a-z]+\.js|art_wochen\.js|\/img\/wochen\/|wochen\.css|wochen\.js)/;
function watch(page, tag) {
  const st = { other404: 0, known404: 0 };
  page.on('response', r => { if (r.status() === 404) { if (KOMMT.test(r.url())) st.known404++; else { st.other404++; errors.push(`${tag} 404: ${r.url()}`); } } });
  page.on('console', m => { if (m.type() !== 'error') return; if (/Failed to load resource/.test(m.text()) && st.known404 > 0) return; errors.push(`${tag} Konsole: ${m.text()}`); });
  page.on('pageerror', e => errors.push(`${tag} Seitenfehler: ${e.message}`));
}
async function ensureNeu(page) {
  if (await page.evaluate(() => !!(window.L.ex && window.L.ex.wortleiter))) return;
  await page.addStyleTag({ path: path.join(HERE, '..', 'app', 'css', 'neu_ex.css') });
  await page.addScriptTag({ path: path.join(HERE, '..', 'app', 'js', 'exercises_neu.js') });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function setup(page, typ) {
  await page.evaluate(({ typ, items, P }) => {
    const C = window.L.content;
    C[typ] = C[typ] || [];
    items.forEach(it => { if (!C[typ].some(x => x.id === it.id)) C[typ].push(it); });
    if (!C.place(P)) C.places.push({ id: P, sheet: 'dorf', name: 'Testwiese', acc: 'die Testwiese', to: 'zur Testwiese', dat: 'auf der Testwiese', unlock: 0, color: '#8a9a6a', mix: {}, intro: 'Test.', outdoor: ['a', 'b', 'c', 'd'], hands: ['a', 'b', 'c'] });
    if (!C.place('jx_fremd')) C.places.push({ id: 'jx_fremd', sheet: 'dorf', name: 'Fremd', acc: 'x', to: 'x', dat: 'x', unlock: 99, color: '#888888', mix: {}, intro: 'x', outdoor: [], hands: [] });
    const p = C.place(P); p.mix = {}; p.mix[typ] = 4;
    window.__speech = [];
    const s0 = window.L.speech.say;
    window.L.speech.say = function (t, o) { window.__speech.push(String(t)); return Promise.resolve(); };
    window.L.speech.sayParts = function (parts) { window.__speech.push(parts.join('-')); return Promise.resolve(); };
    window.L.speech.sayList = function (list, on) { window.__speech.push(list.join(' / ')); return Promise.resolve(); };
    void s0;
  }, { typ, items: ITEMS[typ], P });
}
async function start(page, level) {
  await page.evaluate(({ P, level }) => window.L.ui.startRound(P, level), { P, level });
  await sleep(700);
}
const item = page => page.evaluate(() => { const R = window.L.ui._round(); return R && R.task ? JSON.parse(JSON.stringify(R.task.item)) : null; });
const task = page => page.evaluate(() => { const R = window.L.ui._round(); return R && R.task ? { solved: R.task.solved, help: R.task.help, attempts: R.task.attempts, first: R.first, i: R.i, n: R.items.length, level: R.level } : null; });
async function nextTask(page) {
  const t = await task(page);
  if (!t) return false;
  if (t.i >= t.n - 1) return false;
  await page.click('.next');
  await sleep(250);
  return true;
}
async function clickSel(page, sel) {
  const el = await page.$(sel);
  if (!el) throw new Error('nicht gefunden: ' + sel);
  await el.scrollIntoViewIfNeeded();
  await el.click();
  await sleep(140);
}
async function dragTo(page, fromSel, toSel) {
  const a = await page.$(fromSel), b = await page.$(toSel);
  await a.scrollIntoViewIfNeeded();
  const ra = await a.boundingBox(); const rb = await b.boundingBox();
  await page.mouse.move(ra.x + ra.width / 2, ra.y + ra.height / 2);
  await page.mouse.down();
  const steps = 8;
  for (let i = 1; i <= steps; i++) await page.mouse.move(ra.x + ra.width / 2 + (rb.x + rb.width / 2 - ra.x - ra.width / 2) * i / steps, ra.y + ra.height / 2 + (rb.y + rb.height / 2 - ra.y - ra.height / 2) * i / steps);
  await page.mouse.up();
  await sleep(450);
}
const q = s => JSON.stringify(String(s));

// Pro Form: wrong(page, it) macht einen Fehler, solve(page, it, {drag}) löst die Aufgabe
const S = {
  bild: {
    wrong: async (p, it) => { const i = await p.evaluate(ok => { const b = [...document.querySelectorAll('.jx-pic')].find(x => +x.dataset.i !== ok && !x.disabled); return b ? b.dataset.i : null; }, it.ok); if (i !== null) await clickSel(p, `.jx-pic[data-i="${i}"]`); },
    solve: async (p, it) => clickSel(p, `.jx-pic[data-i="${it.ok}"]`)
  },
  raetsel: {
    wrong: async (p, it) => { const i = await p.evaluate(ok => { const b = [...document.querySelectorAll('.jx-ans')].find(x => +x.dataset.i !== ok && !x.disabled); return b ? b.dataset.i : null; }, it.ok); if (i !== null) await clickSel(p, `.jx-ans[data-i="${i}"]`); },
    solve: async (p, it) => clickSel(p, `.jx-ans[data-i="${it.ok}"]`)
  },
  vers: {
    wrong: async (p, it) => { const w = await p.evaluate(ok => { const b = [...document.querySelectorAll('.jx-opt')].find(x => x.dataset.w !== ok && !x.disabled); return b ? b.dataset.w : null; }, it.ok); if (w) await clickSel(p, `.jx-opt[data-w=${q(w)}]`); },
    solve: async (p, it, o) => { if (o.drag) await dragTo(p, `.jx-opt[data-w=${q(it.ok)}]`, '.jx-slot'); else await clickSel(p, `.jx-opt[data-w=${q(it.ok)}]`); }
  },
  sortier: {
    wrong: async p => {
      const pair = await p.evaluate(() => { const w = [...document.querySelectorAll('.jx-word')].find(x => !x.disabled); const b = [...document.querySelectorAll('.jx-basket')].find(k => k.dataset.c !== w.dataset.c); return [w.dataset.k, b.dataset.c]; });
      await clickSel(p, `.jx-word[data-k="${pair[0]}"]`); await clickSel(p, `.jx-basket[data-c="${pair[1]}"]`);
    },
    solve: async (p, it, o) => {
      for (let guard = 0; guard < 12; guard++) {
        const pair = await p.evaluate(() => { const w = [...document.querySelectorAll('.jx-word')].find(x => !x.disabled); return w ? [w.dataset.k, w.dataset.c] : null; });
        if (!pair) break;
        if (o.drag && guard === 0) await dragTo(p, `.jx-word[data-k="${pair[0]}"]`, `.jx-basket[data-c="${pair[1]}"]`);
        else { await clickSel(p, `.jx-word[data-k="${pair[0]}"]`); await clickSel(p, `.jx-basket[data-c="${pair[1]}"]`); await sleep(300); }
      }
      await sleep(600);
    }
  },
  paare: {
    wrong: async p => {
      const pr = await p.evaluate(() => { const a = [...document.querySelectorAll('.jx-pair[data-side="a"]')].find(x => !x.disabled); const b = [...document.querySelectorAll('.jx-pair[data-side="b"]')].find(x => !x.disabled && x.dataset.i !== a.dataset.i); return [a.dataset.i, b.dataset.i]; });
      await clickSel(p, `.jx-pair[data-side="a"][data-i="${pr[0]}"]`); await clickSel(p, `.jx-pair[data-side="b"][data-i="${pr[1]}"]`);
    },
    solve: async (p, it, o) => {
      for (let guard = 0; guard < 8; guard++) {
        const i = await p.evaluate(() => { const a = [...document.querySelectorAll('.jx-pair[data-side="a"]')].find(x => !x.disabled); return a ? a.dataset.i : null; });
        if (i === null) break;
        if (o.drag && guard === 0) await dragTo(p, `.jx-pair[data-side="a"][data-i="${i}"]`, `.jx-pair[data-side="b"][data-i="${i}"]`);
        else { await clickSel(p, `.jx-pair[data-side="b"][data-i="${i}"]`); await clickSel(p, `.jx-pair[data-side="a"][data-i="${i}"]`); }
        await sleep(200);
      }
    }
  },
  brief: {
    wrong: async (p) => {
      if (await p.$('.jx-umschlag:not([hidden])')) await clickSel(p, '.jx-umschlag');
      const i = await p.evaluate(() => { const R = window.L.ui._round(); const b = [...document.querySelectorAll('.jx-qopt')].find(x => !x.disabled && !window.L.ui._round().task.api.stage._isOk(x)); void R; return b ? b.dataset.i : null; });
      if (i !== null) await clickSel(p, `.jx-qopt[data-i="${i}"]`);
    },
    solve: async (p, it) => {
      if (await p.$('.jx-umschlag:not([hidden])')) await clickSel(p, '.jx-umschlag');
      for (let k = 0; k < it.qs.length; k++) {
        await p.waitForSelector(`.jx-qopt[data-i="${it.qs[k].ok}"]`);
        await clickSel(p, `.jx-qopt[data-i="${it.qs[k].ok}"]`);
        if (k < it.qs.length - 1) await sleep(1300);
      }
    }
  },
  schlange: {
    bounds: it => { const ws = it.s.match(/[A-Za-zÄÖÜäöüß]+/g); const out = []; let pos = 0; ws.forEach((w, k) => { pos += w.length; if (k < ws.length - 1) out.push(pos); }); return out; },
    wrong: async (p, it) => { const b = S.schlange.bounds(it); let i = 1; while (b.includes(i)) i++; await clickSel(p, `.jx-cut[data-i="${i}"]`); },
    solve: async (p, it) => { for (const i of S.schlange.bounds(it)) { const open = await p.$(`.jx-cut.open[data-i="${i}"]`); if (!open) await clickSel(p, `.jx-cut[data-i="${i}"]`); } }
  },
  malen: {
    wrong: async (p, it) => {
      const cur = await p.evaluate(() => [...document.querySelectorAll('.jx-step')].findIndex(x => x.classList.contains('now')));
      const st = it.steps[Math.max(0, cur)];
      const other = ['rot', 'blau', 'gelb'].find(c => c !== st.color);
      await clickSel(p, `.jx-farbe[data-c="${other}"]`); await clickSel(p, `.jx-thing[data-o="${st.obj}"]`);
    },
    solve: async (p, it) => {
      for (let k = 0; k < it.steps.length; k++) {
        const done = await p.evaluate(k => { const li = document.querySelectorAll('.jx-step')[k]; return li.classList.contains('fertig'); }, k);
        if (done) continue;
        await clickSel(p, `.jx-thing[data-o="${it.steps[k].obj}"]`); await clickSel(p, `.jx-farbe[data-c="${it.steps[k].color}"]`);
        await sleep(650);
      }
    }
  },
  legen: {
    wrong: async (p) => {
      const ch = await p.evaluate(() => { const it = window.L.ui._round().task.item; const filled = document.querySelectorAll('.jx-reihe .jx-letter').length; const want = it.w.replace(/\|/g, '')[filled]; const b = [...document.querySelectorAll('.jx-letters .jx-letter')].find(x => x.dataset.ch !== want); return b ? b.dataset.ch : null; });
      if (ch) await clickSel(p, `.jx-letters .jx-letter[data-ch=${q(ch)}]`);
    },
    solve: async (p, it, o) => {
      const w = it.w.replace(/\|/g, '');
      for (let guard = 0; guard < 20; guard++) {
        const filled = await p.evaluate(() => document.querySelectorAll('.jx-reihe .jx-letter').length);
        if (filled >= w.length) break;
        const sel = `.jx-letters .jx-letter[data-ch=${q(w[filled])}]`;
        if (o.drag && guard === 0) await dragTo(p, sel, '.jx-reihe'); else await clickSel(p, sel);
        await sleep(320);
      }
    }
  },
  rezept: {
    wrong: async (p, it) => { const bad = it.things.find(t => !it.need.includes(t.id)); await clickSel(p, `.jx-zutat[data-id="${bad.id}"]`); },
    solve: async (p, it, o) => {
      let first = true;
      for (const id of it.need) { if (o.drag && first) await dragTo(p, `.jx-zutat[data-id="${id}"]`, '.jx-schuessel'); else await clickSel(p, `.jx-zutat[data-id="${id}"]`); first = false; await sleep(250); }
      await sleep(600);
    }
  },
  praep: {
    wrong: async (p, it) => { const w = await p.evaluate(ok => { const b = [...document.querySelectorAll('.jx-pic')].find(x => x.dataset.p !== ok && !x.disabled); return b ? b.dataset.p : null; }, it.ok); if (w) await clickSel(p, `.jx-pic[data-p=${q(w)}]`); },
    solve: async (p, it) => clickSel(p, `.jx-pic[data-p=${q(it.ok)}]`)
  },
  wortbild: {
    wrong: async (p, it) => { const w = await p.evaluate(ok => { const b = [...document.querySelectorAll('.jx-wb')].find(x => x.dataset.w !== ok && !x.disabled); return b ? b.dataset.w : null; }, it.w); if (w) await clickSel(p, `.jx-wb[data-w=${q(w)}]`); },
    solve: async (p, it) => clickSel(p, `.jx-wb[data-w=${q(it.w)}]`)
  }
};

// ---------- Die acht neuen Formen (js/exercises_neu.js) ----------
async function untilSolved(p, ms = 1500) { for (let t = 0; t < ms; t += 80) { const k = await task(p); if (!k || k.solved) return true; await sleep(80); } return false; }
const leiter = p => p.evaluate(() => {
  const it = window.L.ui._round().task.item, ws = [it.start].concat(it.steps).map(x => x.w.replace(/\|/g, ''));
  const k = document.querySelectorAll('.nx-sprosse.done').length;
  if (k >= ws.length) return null;
  return { k, ch: ws[k][window.L.ex.neu.ladderPos(ws[k - 1], ws[k])] };
});
// Lage der noch nicht gefundenen Wörter im Gitter (aus dem Bild gelesen, nicht aus dem Programm)
const sucheOffen = p => p.evaluate(() => {
  const cells = [...document.querySelectorAll('.nx-zelle')], n = Math.round(Math.sqrt(cells.length));
  const g = []; cells.forEach(c => { (g[+c.dataset.r] = g[+c.dataset.r] || [])[+c.dataset.c] = c.textContent; });
  const it = window.L.ui._round().task.item, out = [];
  it.words.forEach((w, k) => {
    if (document.querySelector(`.nx-suchwort[data-k="${k}"]`).classList.contains('gefunden')) return;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      if (c + w.length <= n && g[r].slice(c, c + w.length).join('') === w) out.push({ w, r1: r, c1: c, r2: r, c2: c + w.length - 1, v: false });
      if (r + w.length <= n) { let s = ''; for (let i = 0; i < w.length; i++) s += g[r + i][c]; if (s === w) out.push({ w, r1: r, c1: c, r2: r + w.length - 1, c2: c, v: true }); }
    }
  });
  return out;
});
const zelle = (r, c) => `.nx-zelle[data-r="${r}"][data-c="${c}"]`;
async function zurFrage(p) { for (let i = 0; i < 8 && !(await p.$('.nx-frage.now')); i++) { await p.click('.nx-vor'); await sleep(150); } await sleep(700); }
Object.assign(S, {
  wortleiter: {
    wrong: async p => { const c = await leiter(p); const w = await p.evaluate(ch => { const b = [...document.querySelectorAll('.nx-karte')].find(x => !x.disabled && x.dataset.ch !== ch); return b ? b.dataset.ch : null; }, c.ch); if (w) await clickSel(p, `.nx-karte[data-ch=${q(w)}]`); },
    solve: async (p, it, o) => {
      for (let guard = 0; guard < 6; guard++) {
        const c = await leiter(p); if (!c) break;
        const sel = `.nx-karte[data-ch=${q(c.ch)}]`;
        if (o.drag && guard === 0) await dragTo(p, sel, '.nx-luecke'); else await clickSel(p, sel);
        for (let t = 0; t < 25; t++) { const d = await leiter(p); if (!d || d.k !== c.k) break; await sleep(80); }
      }
      await untilSolved(p);
    }
  },
  weg: {
    wrong: async p => { const id = await p.evaluate(() => { const it = window.L.ui._round().task.item, step = document.querySelectorAll('.nx-nr').length; return [...document.querySelectorAll('.nx-ort')].find(x => x.dataset.id !== it.order[step]).dataset.id; }); await clickSel(p, `.nx-ort[data-id="${id}"]`); },
    solve: async (p, it) => { const step = await p.evaluate(() => document.querySelectorAll('.nx-nr').length); for (const id of it.order.slice(step)) { await clickSel(p, `.nx-ort[data-id="${id}"]`); await sleep(120); } await untilSolved(p); }
  },
  dialog: {
    wrong: async p => { const f = await p.evaluate(() => { const it = window.L.ui._round().task.item, k = +document.querySelector('.nx-blase.picked').dataset.k; return [...document.querySelectorAll('.nx-fig')].find(x => +x.dataset.f !== it.lines[k].f).dataset.f; }); await clickSel(p, `.nx-fig[data-f="${f}"]`); },
    solve: async (p, it, o) => {
      for (let guard = 0; guard < 6; guard++) {
        const k = await p.evaluate(() => { const b = document.querySelector('.nx-blase.picked') || document.querySelector('button.nx-blase'); return b ? +b.dataset.k : -1; });
        if (k < 0) break;
        if (o.drag && guard === 0) await dragTo(p, `button.nx-blase[data-k="${k}"]`, `.nx-fig[data-f="${it.lines[k].f}"]`); else await clickSel(p, `.nx-fig[data-f="${it.lines[k].f}"]`);
      }
      await untilSolved(p);
    }
  },
  fehler: {
    hit: it => (it.s.match(/[A-Za-zÄÖÜäöüß]+/g) || []).indexOf(it.swap[0]),
    wrong: async (p, it) => { const i = await p.evaluate(hit => { const b = [...document.querySelectorAll('.nx-fw')].find(x => !x.disabled && +x.dataset.i !== hit); return b ? b.dataset.i : null; }, S.fehler.hit(it)); if (i !== null) await clickSel(p, `.nx-fw[data-i="${i}"]`); },
    solve: async (p, it) => { if (await p.$('.nx-fopts[hidden]')) await clickSel(p, `.nx-fw[data-i="${S.fehler.hit(it)}"]`); await clickSel(p, `.nx-fopt[data-w=${q(it.swap[0])}]`); }
  },
  wortsuche: {
    wrong: async p => { await clickSel(p, zelle(0, 0)); await clickSel(p, zelle(0, 1)); },
    solve: async (p, it, o) => {
      const open = await sucheOffen(p);
      for (let k = 0; k < open.length; k++) {
        const w = open[k];
        if (o.drag && k === 0) await dragTo(p, zelle(w.r1, w.c1), zelle(w.r2, w.c2)); else { await clickSel(p, zelle(w.r1, w.c1)); await clickSel(p, zelle(w.r2, w.c2)); }
        await sleep(120);
      }
      await untilSolved(p);
    }
  },
  minibuch: {
    wrong: async (p, it) => { await zurFrage(p); const i = await p.evaluate(ok => { const b = [...document.querySelectorAll('.nx-qopt')].find(x => !x.disabled && +x.dataset.i !== ok); return b ? b.dataset.i : null; }, it.q.ok); if (i !== null) await clickSel(p, `.nx-qopt[data-i="${i}"]`); },
    solve: async (p, it) => { await zurFrage(p); await clickSel(p, `.nx-qopt[data-i="${it.q.ok}"]`); }
  },
  raus: {
    wrong: async (p, it) => { const i = await p.evaluate(odd => { const b = [...document.querySelectorAll('.nx-raus-karte')].find(x => !x.disabled && +x.dataset.i !== odd); return b ? b.dataset.i : null; }, it.odd); if (i !== null) await clickSel(p, `.nx-raus-karte[data-i="${i}"]`); },
    solve: async (p, it) => clickSel(p, `.nx-raus-karte[data-i="${it.odd}"]`)
  },
  wortfamilie: {
    wrong: async (p, it) => { const i = it.words.findIndex((_, k) => !it.ok.includes(k)); await clickSel(p, `.nx-fam-wort[data-i="${i}"]`); },
    solve: async (p, it, o) => {
      let first = true;
      for (const i of it.ok) {
        const sel = `.nx-fam-wort[data-i="${i}"]`;
        if (await p.$(sel + ':disabled')) continue;
        if (o.drag && first) await dragTo(p, sel, '.nx-korb'); else await clickSel(p, sel);
        first = false; await sleep(150);
      }
      await untilSolved(p);
    }
  }
});

async function check(cond, msg) { if (!cond) { errors.push(msg); console.log('  FEHLER: ' + msg); } }

const browser = await chromium.launch();
for (const gross of [false, true]) {
  for (const typ of run) {
    const vp = gross ? { width: 1180, height: 820, tag: '1180' } : NEU_TYPES.includes(typ) ? { width: 390, height: 844, tag: '390' } : { width: 375, height: 812, tag: '375' };
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, hasTouch: false, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    watch(page, `${typ}@${vp.tag}`);
    await page.addInitScript(s => { localStorage.setItem('lieschen-app-v1', JSON.stringify(s)); }, state());
    await page.goto(BASE + '?test=1');
    await page.waitForFunction(() => window.L && window.L.ui && window.L.ex && window.L.ex.bild);
    await sleep(300);
    await ensureNeu(page);
    await setup(page, typ);
    const levels = gross ? [2, 3] : [1, 2, 3];
    for (const level of levels) {
      await start(page, level);
      const shot = n => page.screenshot({ path: `${OUT}/${typ}-${vp.tag}-s${level}-${n}.png`, fullPage: true });
      // Aufgabe 1: ansehen, Fehler, dann lösen (mit Ziehen, wo möglich)
      let it = await item(page);
      await check(it, `${typ}: keine Aufgabe (Stufe ${level})`);
      if (!it) continue;
      await check(!String(it.id).endsWith('X'), `${typ}: fremder Ort gezogen (${it.id})`);
      await shot('a-start');
      await S[typ].wrong(page, it);
      await sleep(250);
      let t = await task(page);
      await check(t.attempts >= 1, `${typ}@${vp.tag} s${level}: falsch zählt nicht`);
      await shot('b-falsch');
      await S[typ].solve(page, it, { drag: true });
      await sleep(400);
      t = await task(page);
      await check(t.solved, `${typ}@${vp.tag} s${level}: Aufgabe 1 (${it.id}) nicht gelöst`);
      await shot('c-geloest');
      // Aufgabe 2: Hilfe 1–3, dann lösen – zählt nicht als auf Anhieb
      if (await nextTask(page)) {
        it = await item(page);
        const before = (await task(page)).first;
        for (let h = 1; h <= 3; h++) { await page.click('.help'); await sleep(250); if (h === 2 && level === 2) await shot('d-hilfe2'); }
        await shot('e-hilfe3');
        await S[typ].solve(page, it, {});
        await sleep(400);
        t = await task(page);
        await check(t.solved, `${typ}@${vp.tag} s${level}: Aufgabe 2 (${it.id}) nach Hilfe nicht gelöst`);
        await check(t.first === before, `${typ}@${vp.tag} s${level}: Hilfe 3 zählt als auf Anhieb`);
      }
      // Aufgabe 3: direkt lösen – zählt als auf Anhieb
      if (await nextTask(page)) {
        it = await item(page);
        const before = (await task(page)).first;
        await S[typ].solve(page, it, {});
        await sleep(400);
        t = await task(page);
        await check(t.solved && t.first === before + 1, `${typ}@${vp.tag} s${level}: Aufgabe 3 (${it.id}) nicht auf Anhieb gezählt`);
      }
      // Tippflächen messen (sichtbare Knöpfe in der Bühne)
      const small = await page.evaluate(() => [...document.querySelectorAll('.stage button')].filter(b => b.offsetParent && !b.classList.contains('jx-cut') && !b.classList.contains('gone')).map(b => { const r = b.getBoundingClientRect(); return { c: b.className, w: Math.round(r.width), h: Math.round(r.height) }; }).filter(r => r.w < 44 || r.h < 44));
      await check(!small.length, `${typ}@${vp.tag} s${level}: kleine Tippflächen ${JSON.stringify(small.slice(0, 3))}`);
      results.push(`${typ}@${vp.tag} s${level} ok`);
    }
    // Wiederholungskiste: nach Fehlern liegt etwas drin und kommt frisch zurück
    const box = await page.evaluate(typ => Object.keys(window.L.store.get().box).filter(k => k.indexOf(typ + ':') === 0), typ);
    await check(box.length > 0, `${typ}@${vp.tag}: Wiederholungskiste leer`);
    const picked = await page.evaluate(({ typ, P }) => window.L.ex[typ].pick(2, P).map(x => x.id + (x.fromBox ? '*' : '')), { typ, P });
    await check(picked.some(x => x.endsWith('*')), `${typ}@${vp.tag}: Kiste kommt nicht zurück (${picked.join(',')})`);
    await ctx.close();
  }
}
// ---------- Einzelprüfungen der acht neuen Formen ----------
async function neuSeite(opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: opts.width || 390, height: opts.height || 844 }, hasTouch: !!opts.touch, deviceScaleFactor: 1 });
  const page = await ctx.newPage();
  watch(page, opts.tag || 'neu');
  await page.addInitScript(s => { localStorage.setItem('lieschen-app-v1', JSON.stringify(s)); }, state());
  await page.goto(BASE + '?test=1');
  await page.waitForFunction(() => window.L && window.L.ui && window.L.ex && window.L.ex.bild);
  await sleep(300);
  await ensureNeu(page);
  return { ctx, page };
}
// eine bestimmte Aufgabe als einzige der Runde starten
async function nur(page, typ, id, level) {
  await setup(page, typ);
  await page.evaluate(({ typ, id, P }) => { const C = window.L.content; window.__alle = window.__alle || {}; window.__alle[typ] = window.__alle[typ] || C[typ].slice(); C[typ].length = 0; window.__alle[typ].forEach(x => { if (x.id === id) C[typ].push(x); }); C.place(P).mix = { [typ]: 1 }; window.L.store.get().box = {}; window.__speech = []; }, { typ, id, P });
  await start(page, level);
  const it = await item(page);
  await check(it && it.id === id, `${typ}: Aufgabe ${id} startet nicht`);
  return it;
}
const speech = page => page.evaluate(() => window.__speech.join(' | '));
async function neuTests() {
  console.log('Einzelprüfungen der neuen Formen …');
  // 1) Logik: jede Aufgabe auf jeder Stufe zeichnen und alle Hilfen rufen; kaputte Einträge; Gitter; Leiter; Fehler-Angebote
  {
    const { ctx, page } = await neuSeite({ tag: 'neu-logik' });
    for (const t of NEU_TYPES) await setup(page, t);
    const r = await page.evaluate(({ types, kaputt, P }) => {
      const L = window.L, C = L.content, out = { render: [], grid: [], leiter: [], fehler: [], kaputt: [], n: 0 };
      const api = (it, level, stage) => ({ item: it, level, stage, memo: {}, place: P, ear() {}, reveal() {}, feedback() {}, correct() {}, wrong() {} });
      for (const t of types) for (const level of [1, 2, 3]) for (const raw of C[t].filter(x => x.place === P)) {
        try {
          const one = C[t].slice(); C[t].length = 0; C[t].push(raw);
          const it = L.ex[t].pick(level, P)[0]; C[t].length = 0; one.forEach(x => C[t].push(x));
          if (!it) { out.render.push(`${t} ${raw.id}: pick leer`); continue; }
          const stage = document.createElement('div'); stage.className = 'stage'; document.body.appendChild(stage);
          const a = api(it, level, stage);
          L.ex[t].render(a); for (const h of [1, 2, 3, 3]) L.ex[t].help(a, h);
          if (typeof L.ex[t].label(it) !== 'string' || !L.ex[t].label(it)) out.render.push(`${t} ${raw.id}: label leer`);
          if (!stage.querySelector('.nx')) out.render.push(`${t} ${raw.id}: nichts gezeichnet`);
          if (t === 'wortleiter') {
            const cs = [...stage.querySelectorAll('.nx-karte')].map(b => b.dataset.ch);
            const ws = [it.start].concat(it.steps).map(x => x.w), pos = L.ex.neu.ladderPos(ws[0], ws[1]);
            if (cs.length !== 3 || new Set(cs.map(c => c.toLowerCase())).size !== 3 || !cs.includes(ws[1][pos]) || cs.map(c => c.toLowerCase()).includes(ws[0][pos].toLowerCase())) out.leiter.push(`${raw.id}: Karten ${cs.join('')}`);
            // kein falscher Buchstabe ergibt ein Wort, das die Inhalte kennen
            const dict = L.ex.neu.knownWords();
            cs.forEach(c => { if (c !== ws[1][pos] && dict[(ws[1].slice(0, pos) + c + ws[1].slice(pos + 1)).toLowerCase()]) out.leiter.push(`${raw.id}: ${c} ergibt ein echtes Wort`); });
          }
          if (t === 'fehler') {
            const s = it.s.match(/[A-Za-zÄÖÜäöüß]+/g).map(w => w.toLowerCase());
            if (!it.no.length || it.no.some(w => it.swap.map(x => x.toLowerCase()).includes(w.toLowerCase()) || s.includes(w.toLowerCase()))) out.fehler.push(`${raw.id}: no ${it.no.join(',')}`);
            const shown = [...stage.querySelectorAll('.nx-fw')].map(b => b.textContent);
            if (!shown.includes(it.swap[1]) || shown.includes(it.swap[0])) out.fehler.push(`${raw.id}: Satz zeigt ${shown.join(' ')}`);
          }
          stage.remove(); out.n++;
        } catch (e) { out.render.push(`${t} ${raw.id} Stufe ${level}: ${e.message}`); }
      }
      // Gitter: fest je id, jedes Wort genau einmal, Stufe 1–2 nur waagerecht, keine zufälligen Wörter
      const dict = L.ex.neu.knownWords();
      function scan(G, words, vertical) {
        const n = G.size, lines = [], bad = [];
        for (let i = 0; i < n; i++) { lines.push(G.grid[i].join('')); let c = ''; for (let j = 0; j < n; j++) c += G.grid[j][i]; lines.push(c); }
        words.forEach(w => { let cnt = 0; lines.forEach(l => { let at = -1; while ((at = l.indexOf(w, at + 1)) >= 0) cnt++; }); if (cnt !== 1) bad.push(`${w} ${cnt}-mal`); });
        if (!vertical && G.placed.some(p => p.v)) bad.push('senkrecht auf Stufe 1–2');
        if (G.placed.filter(Boolean).length !== words.length) bad.push('nicht alle Wörter gelegt');
        // fremde Wörter: jede Zeichenfolge ab 2 Buchstaben, die nicht ganz in einem Suchwort liegt
        const own = G.grid.map(r => r.map(() => -1));
        G.placed.forEach((p, k) => { for (let i = 0; i < p.len; i++) own[p.v ? p.r + i : p.r][p.v ? p.c : p.c + i] = k; });
        // direkt hinter einem Suchwort steht keine Endung, die es verlängert (ROSE + N)
        G.placed.forEach((p, k) => { const ar = p.v ? p.r + p.len : p.r, ac = p.v ? p.c : p.c + p.len; if (ar < n && ac < n && own[ar][ac] < 0 && 'ENRST'.includes(G.grid[ar][ac])) bad.push(`${words[k]} + ${G.grid[ar][ac]}`); });
        for (let v = 0; v < 2; v++) for (let i = 0; i < n; i++) for (let a = 0; a < n; a++) for (let len = 2; a + len <= n; len++) {
          let str = '', filler = false;
          for (let j = 0; j < len; j++) { const r = v ? a + j : i, c = v ? i : a + j; str += G.grid[r][c]; if (own[r][c] < 0) filler = true; }
          if (filler && dict[str.toLowerCase()]) bad.push('Zusatzwort ' + str);
        }
        return bad;
      }
      for (const raw of C.wortsuche.filter(x => x.place === P)) for (const level of [1, 2, 3]) {
        const one = C.wortsuche.slice(); C.wortsuche.length = 0; C.wortsuche.push(raw);
        const it = L.ex.wortsuche.pick(level, P)[0]; C.wortsuche.length = 0; one.forEach(x => C.wortsuche.push(x));
        const a = L.ex.neu.buildGrid(it.words, it.size, level >= 3, it.id), b = L.ex.neu.buildGrid(it.words, it.size, level >= 3, it.id);
        if (JSON.stringify(a.grid) !== JSON.stringify(b.grid)) out.grid.push(`${raw.id}: Gitter nicht fest`);
        scan(a, it.words, level >= 3).forEach(x => out.grid.push(`${raw.id} Stufe ${level}: ${x}`));
      }
      let senk = 0;
      for (let i = 0; i < 300; i++) {
        const words = [['EIS', 'SCHAL', 'MOND', 'IGEL'], ['OFEN', 'KERZE', 'STERN'], ['HUT', 'NUSS'], ['BÄR', 'MÜTZE', 'TÜR', 'ÖL']][i % 4], v = i % 2 === 0;
        const G = L.ex.neu.buildGrid(words, i % 3 ? 6 : 5, v, 'zufall' + i);
        if (G.placed.some(p => p && p.v)) senk++;
        scan(G, words, v).forEach(x => out.grid.push(`zufall${i}: ${x}`));
      }
      if (senk < 100) out.grid.push(`senkrecht nur ${senk}-mal von 150`);
      // kaputte Einträge: werden nie gezogen, nichts bricht ab
      for (const t of types) {
        (kaputt[t] || []).forEach(x => C[t].push(Object.assign({}, x, { place: P })));
        try { for (const level of [1, 2, 3]) { const got = L.ex[t].pick(level, P); if (!got.length) out.kaputt.push(`${t}: pick leer`); } } catch (e) { out.kaputt.push(`${t}: pick bricht ab: ${e.message}`); }
        (kaputt[t] || []).forEach(x => { C[t].splice(C[t].findIndex(y => y.id === x.id), 1); });
      }
      C.wortleiter.push({ id: 'kx1', lvl: 1, place: P, start: { w: 'Rose' }, steps: [{ w: 'Rasen' }] }, { id: 'kx2', lvl: 1, place: P }, null, { id: 'kx3', lvl: 1, place: P, start: 5, steps: 'x' });
      const ids = L.ex.wortleiter.pick(1, P).map(x => x.id);
      if (ids.some(i => /^kx/.test(i))) out.kaputt.push('wortleiter: kaputter Eintrag gezogen');
      C.wortleiter.splice(C.wortleiter.length - 4, 4);
      return out;
    }, { types: NEU_TYPES, kaputt: NEU.kaputt, P });
    await check(r.n === NEU_TYPES.length * 6 * 3, `neu: nur ${r.n} von ${NEU_TYPES.length * 18} Aufgaben gezeichnet`);
    for (const k of ['render', 'grid', 'leiter', 'fehler', 'kaputt']) await check(!r[k].length, `neu ${k}: ${r[k].slice(0, 6).join(' · ')}`);
    await ctx.close();
  }
  // 2) Bedienung mit der Maus und der Tastatur, Vorlesen, Silben, Hilfen in beiden Schritten
  {
    const { ctx, page } = await neuSeite({ tag: 'neu-bedienung' });
    const shot = n => page.screenshot({ path: `${OUT}/neu-${n}.png`, fullPage: true });
    let it, t;
    // Wortsuche: Anker setzen/lösen/umsetzen, falsch wischen, richtig wischen, Tastatur, Hilfe 2 und 3
    it = await nur(page, 'wortsuche', 'nxws3', 2);
    await clickSel(page, zelle(0, 0));
    await check(await page.$(zelle(0, 0) + '.anker'), 'wortsuche: erster Tipp setzt keinen Anker');
    await clickSel(page, zelle(0, 0));
    await check(!(await page.$('.nx-zelle.anker')), 'wortsuche: zweiter Tipp löst den Anker nicht');
    await clickSel(page, zelle(0, 0)); await clickSel(page, zelle(1, 1));
    await check(await page.$(zelle(1, 1) + '.anker') && (await task(page)).attempts === 0, 'wortsuche: schräger Tipp soll nur den Anker umsetzen');
    await clickSel(page, zelle(1, 1));
    let open = await sucheOffen(page);
    await check(open.length === 3 && open.every(w => !w.v), 'wortsuche Stufe 2: Wörter nicht alle waagerecht ' + JSON.stringify(open));
    await dragTo(page, zelle(open[0].r1, open[0].c1), zelle(open[0].r2 === 0 ? 1 : open[0].r2 - 1, open[0].c1));   // senkrecht: kein Wort
    await check((await task(page)).attempts === 1, 'wortsuche: falsches Wischen zählt nicht');
    await dragTo(page, zelle(open[0].r2, open[0].c2), zelle(open[0].r1, open[0].c1));   // rückwärts wischen gilt auch
    await check(await page.$('.nx-suchwort.gefunden'), 'wortsuche: Wischen (rückwärts) findet das Wort nicht');
    await check((await speech(page)).includes(open[0].w[0] + open[0].w.slice(1).toLowerCase()), 'wortsuche: gefundenes Wort wird nicht gesagt');
    await page.focus(zelle(open[1].r1, open[1].c1)); await page.keyboard.press('Enter');
    for (let i = 0; i < open[1].w.length - 1; i++) await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Enter'); await sleep(200);
    await check((await page.$$('.nx-suchwort.gefunden')).length === 2, 'wortsuche: Tastatur (Enter, Pfeile, Enter) findet das Wort nicht');
    await page.click('.help'); await page.click('.help'); await sleep(150);
    await check((await page.$$('.nx-zelle.glow')).length === 1, 'wortsuche Hilfe 2: Anfangsbuchstabe leuchtet nicht');
    await page.click('.help'); await sleep(150);
    await check((await page.$$('.nx-zelle.glow')).length === open[2].w.length, 'wortsuche Hilfe 3: Wort leuchtet nicht ganz');
    await shot('wortsuche-hilfe3');
    await S.wortsuche.solve(page, it, {});
    await check((await task(page)).solved, 'wortsuche: nicht gelöst');
    it = await nur(page, 'wortsuche', 'nxws5', 3);
    open = await sucheOffen(page);
    await check(open.length === 4 && open.some(w => w.v), 'wortsuche Stufe 3: kein senkrechtes Wort ' + JSON.stringify(open));
    const g1 = await page.evaluate(() => [...document.querySelectorAll('.nx-zelle')].map(c => c.textContent).join(''));
    await start(page, 3);
    const g2 = await page.evaluate(() => [...document.querySelectorAll('.nx-zelle')].map(c => c.textContent).join(''));
    await check(g1 === g2 && g1.length === 36, 'wortsuche: Gitter beim Wiederholen anders');
    await S.wortsuche.solve(page, it, { drag: true });
    await check((await task(page)).solved && (await task(page)).first === 1, 'wortsuche Stufe 3: nicht auf Anhieb gelöst');
    await shot('wortsuche-stufe3-geloest');

    // Minibuch: Deckel, blättern vor und zurück, Seite vorlesen, Wort antippen, Frage falsch/Hilfe/richtig
    it = await nur(page, 'minibuch', 'nxmb3', 2);
    await check(await page.$('.nx-deckel.now') && await page.$('.nx-zurueck:disabled'), 'minibuch: beginnt nicht mit dem Deckel');
    await page.click('.nx-auf'); await sleep(750);
    await check(await page.$('.nx-seite[data-p="1"].now'), 'minibuch: Aufschlagen zeigt Seite 1 nicht');
    await shot('minibuch-seite1');
    await page.click('.nx-seite.now .nx-seite-ear'); await page.click('.nx-seite.now .nx-seite-ear'); await sleep(100);
    await check((await speech(page)).includes(it.pages[0]), 'minibuch: Seite wird nicht vorgelesen');
    await page.click('.nx-seite.now .nx-seitentext .w'); await page.click('.nx-seite.now .nx-seitentext .w'); await page.click('.nx-seite.now .nx-seitentext .w'); await sleep(100);
    await check((await speech(page)).includes('Der'), 'minibuch: Wort antippen liest nicht vor');
    await page.click('.nx-vor'); await sleep(750);
    await page.click('.nx-vor'); await sleep(300);
    await shot('minibuch-blaettern');
    await sleep(500);
    await check(await page.$('.nx-seite[data-p="3"].now'), 'minibuch: Weiterblättern');
    await page.click('.nx-zurueck'); await sleep(750);
    await check(await page.$('.nx-seite[data-p="2"].now'), 'minibuch: Zurückblättern');
    await page.click('.help'); await page.click('.help'); await page.click('.help'); await sleep(100);
    await check((await speech(page)).includes(it.pages[1]), 'minibuch Hilfe 3 beim Lesen: Seite wird nicht vorgelesen');
    await check(!(await page.$('.nx-qopt.glow')), 'minibuch: Hilfe beim Lesen verrät die Antwort');
    await page.focus('.nx-vor'); for (let i = 0; i < 3; i++) { await page.keyboard.press('Enter'); await sleep(700); }
    await check(await page.$('.nx-frage.now') && await page.$('.nx-vor:disabled'), 'minibuch: Frage kommt nicht am Ende (Tastatur)');
    await shot('minibuch-frage');
    await page.click('.help'); await sleep(100);
    await check(!(await page.$('.nx-qopt.glow')), 'minibuch: erste Hilfe an der Frage zeigt schon die Lösung');
    await page.click('.help'); await sleep(100);
    await check((await page.$$('.nx-qopt.nope')).length === 1, 'minibuch Hilfe 2 an der Frage: keine Antwort weggelegt');
    await page.click('.help'); await sleep(100);
    await check(await page.$(`.nx-qopt.glow[data-i="${it.q.ok}"]`), 'minibuch Hilfe 3 an der Frage: Lösung leuchtet nicht');
    await clickSel(page, `.nx-qopt[data-i="${it.q.ok}"]`);
    t = await task(page);
    await check(t.solved && t.first === 0, 'minibuch: gelöst mit Hilfe 3 darf nicht als auf Anhieb zählen');
    await check((await speech(page)).includes('Er knetet ihn.'), 'minibuch: Antwort wird nicht gesagt');

    // Fehler: zwei Schritte, Hilfen in beiden, falsches Wort im zweiten Schritt
    it = await nur(page, 'fehler', 'nxfe5', 3);
    await check(await page.$('.nx-fopts[hidden]'), 'fehler: Wortwahl schon am Anfang sichtbar');
    await page.click('.nx-satz-ear'); await page.click('.nx-satz-ear'); await sleep(100);
    await check((await speech(page)).includes('eine Katze an'), 'fehler: Ohr liest nicht den gezeigten Satz (mit Quatschwort)');
    await page.click('.help'); await page.click('.help'); await sleep(100);
    const passt = await page.$$('.nx-fw.passt');
    await check(passt.length >= 3 && !(await page.$(`.nx-fw.passt[data-i="${S.fehler.hit(it)}"]`)), 'fehler Hilfe 2: grenzt nicht ein');
    await shot('fehler-hilfe2');
    await page.click('.help'); await sleep(100);
    await check(await page.$(`.nx-fw.glow[data-i="${S.fehler.hit(it)}"]`), 'fehler Hilfe 3: Quatschwort leuchtet nicht');
    await clickSel(page, `.nx-fw[data-i="${S.fehler.hit(it)}"]`);
    await check(!(await page.$('.nx-fopts[hidden]')) && (await page.$$('.nx-fopt')).length === 3 && await page.$('.nx-fw.quatsch'), 'fehler: zweiter Schritt erscheint nicht');
    await shot('fehler-schritt2');
    const falsch = await page.evaluate(ok => [...document.querySelectorAll('.nx-fopt')].find(b => b.dataset.w !== ok).dataset.w, it.swap[0]);
    await clickSel(page, `.nx-fopt[data-w=${q(falsch)}]`);
    await check((await task(page)).attempts === 1 && !(await task(page)).solved, 'fehler: falsches Wort im zweiten Schritt zählt nicht');
    await clickSel(page, `.nx-fopt[data-w=${q(it.swap[0])}]`);
    await check((await task(page)).solved && (await page.$eval('.nx-fw.heil', b => b.textContent)) === 'Kerze', 'fehler: richtiges Wort steht am Ende nicht im Satz');
    await check((await speech(page)).includes(it.s), 'fehler: richtiger Satz wird nicht gesagt');
    it = await nur(page, 'fehler', 'nxfe2', 1);
    await clickSel(page, `.nx-fw[data-i="${S.fehler.hit(it)}"]`);
    await check((await page.$$('.nx-fopt')).length === 2, 'fehler Stufe 1: nicht zwei Wörter zur Wahl');
    await page.focus(`.nx-fopt[data-w=${q(it.swap[0])}]`); await page.keyboard.press('Enter'); await sleep(150);
    await check((await task(page)).solved && (await task(page)).first === 1, 'fehler: Tastatur löst nicht auf Anhieb');

    // Raus: Begründung erscheint und wird gesagt; Tastatur
    it = await nur(page, 'raus', 'nxra5', 3);
    await page.click('.card-slot .ear-mini'); await sleep(100);
    await page.focus(`.nx-raus-karte[data-i="${it.odd}"]`); await page.keyboard.press('Enter'); await sleep(200);
    await check((await page.$eval('.nx-warum', e => e.hidden ? '' : e.textContent)) === it.why, 'raus: Begründung nicht gezeigt');
    await check((await speech(page)).includes(it.why) && (await task(page)).solved, 'raus: Begründung nicht gesagt');
    await shot('raus-warum');

    // Wortfamilie: Stamm nach der Lösung hervorgehoben (auch mit Umlaut), Tastatur, Wort im Korb antippen
    it = await nur(page, 'wortfamilie', 'nxwf3', 2);
    for (const i of it.ok) { await page.focus(`.nx-fam-wort[data-i="${i}"]`); await page.keyboard.press('Enter'); await sleep(250); }
    await untilSolved(page); await sleep(200);
    const stems = await page.$$eval('.nx-korb .nx-stamm', l => l.map(b => b.textContent).sort().join(','));
    await check(stems === 'Back,Bäck,back', 'wortfamilie: Stamm nicht hervorgehoben (' + stems + ')');
    await check((await task(page)).solved && (await task(page)).first === 1, 'wortfamilie: Tastatur löst nicht auf Anhieb');
    await shot('wortfamilie-stamm');

    // Weg: Fußspur, Zahlen, Begleiter wandert; Hilfe 2 markiert den nächsten Ort im Text; Wort antippen liest vor
    it = await nur(page, 'weg', 'nxweg3', 2);
    const w0 = await page.$eval('.nx-wanderer', e => e.style.left + e.style.top);
    await page.click('.help'); await page.click('.help'); await sleep(100);
    await check((await page.$$eval('.nx-weg-text .w.hl', l => l.map(w => w.textContent).join(','))) === 'Brunnen', 'weg Hilfe 2: nächster Ort im Text nicht markiert');
    await page.focus(`.nx-ort[data-id="${it.order[0]}"]`); await page.keyboard.press('Enter'); await sleep(900);
    await check((await page.$$('.nx-tritt')).length >= 3, 'weg: keine Fußspur');
    await check((await page.$eval(`.nx-ort[data-id="${it.order[0]}"] .nx-nr`, e => e.textContent)) === '1', 'weg: Ort bekommt keine Nummer');
    await check((await page.$eval('.nx-wanderer', e => e.style.left + e.style.top)) !== w0, 'weg: Begleiter wandert nicht mit');
    await page.click('.help'); await sleep(100);
    await check(await page.$(`.nx-ort.glow[data-id="${it.order[1]}"]`), 'weg Hilfe 3: nächster Ort leuchtet nicht');
    await shot('weg-hilfe3');
    await S.weg.solve(page, it, {});
    await check((await task(page)).solved, 'weg: nicht gelöst');

    // Dialog: ziehen auf die falsche und die richtige Figur, Ohr an der Sprechblase, Reihen stehen bei der Figur
    it = await nur(page, 'dialog', 'nxdia3', 2);
    await page.click('.nx-blase-row[data-k="1"] .nx-blase-ear'); await sleep(100);
    await check((await speech(page)).includes(it.lines[1].s), 'dialog: Ohr liest die Sprechblase nicht');
    await dragTo(page, 'button.nx-blase[data-k="1"]', `.nx-fig[data-f="0"]`);
    await check((await task(page)).attempts === 1, 'dialog: Ziehen zur falschen Figur zählt nicht');
    await dragTo(page, 'button.nx-blase[data-k="1"]', `.nx-fig[data-f="1"]`);
    await check(await page.$('.nx-blase-row.von1[data-k="1"]'), 'dialog: Ziehen zur richtigen Figur ordnet nicht zu');
    await clickSel(page, 'button.nx-blase[data-k="2"]'); await clickSel(page, '.nx-fig[data-f="0"]');
    await page.focus('button.nx-blase[data-k="0"]'); await page.keyboard.press('Enter'); await page.focus('.nx-fig[data-f="0"]'); await page.keyboard.press('Enter'); await sleep(200);
    await check((await task(page)).solved && (await page.$$('.nx-blase-row.von0')).length === 2, 'dialog: nicht gelöst');

    // Wortleiter: Silbenknopf, fertiges Wort antippen liest vor, Ohr sagt das neue Wort, Tastatur
    it = await nur(page, 'wortleiter', 'nxwl5', 3);
    await page.click('.syl-toggle');
    await check(await page.$('.stage.syl-on'), 'Silbenknopf schaltet die Bühne nicht um');
    await page.click('.nx-leiter-ear'); await sleep(100);
    await check((await speech(page)).includes('Tanne'), 'wortleiter: Ohr sagt das neue Wort nicht');
    await page.click('.nx-sprosse.done .nx-wort'); await page.click('.nx-sprosse.done .nx-wort'); await page.click('.nx-sprosse.done .nx-wort'); await sleep(100);
    await check(/Wan-ne|Wanne/.test(await speech(page)), 'wortleiter: fertiges Wort antippen liest nicht vor');
    for (let i = 0; i < 3; i++) { const c = await leiter(page); await page.focus(`.nx-karte[data-ch=${q(c.ch)}]`); await page.keyboard.press(i % 2 ? ' ' : 'Enter'); await sleep(950); }
    await untilSolved(page);
    t = await task(page);
    await check(t.solved && t.first === 1, 'wortleiter: Tastatur löst die Leiter nicht auf Anhieb');
    await check((await page.$$('.nx-sprosse.done')).length === 4, 'wortleiter: nicht alle Sprossen fertig');
    await shot('wortleiter-fertig');
    await ctx.close();
  }
  // 3) Berührung (Handy): tippen und mit dem Finger wischen/ziehen
  {
    const { ctx, page } = await neuSeite({ tag: 'neu-touch', touch: true });
    const cdp = await ctx.newCDPSession(page);
    const mitte = async sel => { const el = await page.$(sel); await el.scrollIntoViewIfNeeded(); const b = await el.boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
    const tippe = async sel => { const m = await mitte(sel); await page.touchscreen.tap(m.x, m.y); await sleep(150); };
    const wische = async (von, nach) => {
      const a = await mitte(von), b = await mitte(nach);
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: a.x, y: a.y }] });
      for (let i = 1; i <= 8; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: a.x + (b.x - a.x) * i / 8, y: a.y + (b.y - a.y) * i / 8 }] });
      await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
      await sleep(450);
    };
    let it = await nur(page, 'wortsuche', 'nxws4', 1);
    let open = await sucheOffen(page);
    await wische(zelle(open[0].r1, open[0].c1), zelle(open[0].r2, open[0].c2));
    await check((await page.$$('.nx-suchwort.gefunden')).length === 1, 'Berührung: Wischen über das Wort findet es nicht');
    await tippe(zelle(open[1].r1, open[1].c1)); await tippe(zelle(open[1].r2, open[1].c2));
    await check((await page.$$('.nx-suchwort.gefunden')).length === 2, 'Berührung: erster und letzter Buchstabe findet das Wort nicht');
    await wische(zelle(open[2].r2, open[2].c2), zelle(open[2].r1, open[2].c1));
    await check((await task(page)).solved && (await task(page)).first === 1, 'Berührung: Wortsuche nicht gelöst');
    it = await nur(page, 'dialog', 'nxdia1', 1);
    await wische('button.nx-blase[data-k="0"]', '.nx-fig[data-f="1"]');
    await check(await page.$('.nx-blase-row.von1[data-k="0"]'), 'Berührung: Sprechblase ziehen');
    await tippe('.nx-fig[data-f="0"]');
    await check((await task(page)).solved, 'Berührung: Dialog nicht gelöst');
    it = await nur(page, 'wortleiter', 'nxwl1', 1);
    let c = await leiter(page);
    await wische(`.nx-karte[data-ch=${q(c.ch)}]`, '.nx-luecke'); await sleep(700);
    await check((await leiter(page)).k === 2, 'Berührung: Buchstabe in die Lücke ziehen');
    c = await leiter(page); await tippe(`.nx-karte[data-ch=${q(c.ch)}]`); await untilSolved(page);
    await check((await task(page)).solved, 'Berührung: Wortleiter nicht gelöst');
    it = await nur(page, 'wortfamilie', 'nxwf1', 1);
    await wische(`.nx-fam-wort[data-i="${it.ok[0]}"]`, '.nx-korb');
    await tippe(`.nx-fam-wort[data-i="${it.ok[1]}"]`); await sleep(200); await tippe(`.nx-fam-wort[data-i="${it.ok[2]}"]`); await untilSolved(page);
    await check((await task(page)).solved && (await task(page)).first === 1, 'Berührung: Wortfamilie nicht gelöst');
    for (const [typ, id, lvl] of [['weg', 'nxweg1', 1], ['raus', 'nxra1', 1], ['minibuch', 'nxmb1', 1], ['fehler', 'nxfe1', 1]]) {
      it = await nur(page, typ, id, lvl);
      await S[typ].solve({ evaluate: page.evaluate.bind(page), $: async sel => { const el = await page.$(sel); return el ? { scrollIntoViewIfNeeded: () => el.scrollIntoViewIfNeeded(), click: () => tippe(sel) } : null; }, click: async sel => tippe(sel) }, it, {});
      await untilSolved(page);
      await check((await task(page)).solved && (await task(page)).first === 1, `Berührung: ${typ} nicht gelöst`);
    }
    await ctx.close();
  }
  // 4) Prüfregeln in tools/pruefe_inhalte.mjs: gute Beispiele ohne Fehler, jedes kaputte Beispiel wird gemeldet
  {
    const lauf = extra => spawnSync(process.execPath, [path.join(HERE, 'pruefe_inhalte.mjs'), '--mit', path.join(HERE, 'test_neu_daten.js'), ...extra], { encoding: 'utf8' }).stdout || '';
    const gut = lauf([]).split('\n').filter(l => /^FEHLER: .*\[nx/.test(l));
    await check(!gut.length, 'pruefe_inhalte: gute Beispiele gemeldet: ' + gut.slice(0, 3).join(' · '));
    const schlecht = lauf(['--kaputt']);
    for (const t of NEU_TYPES) for (const x of NEU.kaputt[t] || []) await check(new RegExp(`FEHLER: ${t}\\[${x.id}\\]`).test(schlecht), `pruefe_inhalte: ${t}[${x.id}] nicht gemeldet`);
    const eigen = `(function(){var C=L.content,P='nx_test';
      C.wortleiter.push({id:'p1',lvl:1,place:P,start:{w:'rose',e:'🌹'},steps:[{w:'Hose',e:'👖'}]});
      C.wortleiter.push({id:'p2',lvl:1,place:P,start:{w:'Rose',e:'🪿'},steps:[{w:'Hose',e:'👖'}]});
      C.raus.push({id:'p3',lvl:1,place:P,words:['a','b','c','d'],odd:0,why:'x <b>'});
      C.wortsuche.push({id:'p4',lvl:1,place:P,words:['Eis','MOND']});
      C.fehler.push({id:'p5',lvl:1,place:P,s:'Der Hund bellt.',swap:['hund','Mund']});
      C.minibuch.push({id:'p6',lvl:1,place:P,title:'T',pages:['a','b','c','d','e'],q:{q:'?',opts:['a','b'],ok:1}});})();`;
    const tmp = path.join(OUT, 'pruef_extra.js'); fs.writeFileSync(tmp, eigen);
    const out3 = spawnSync(process.execPath, [path.join(HERE, 'pruefe_inhalte.mjs'), '--mit', path.join(HERE, 'test_neu_daten.js'), '--mit', tmp], { encoding: 'utf8' }).stdout || '';
    fs.unlinkSync(tmp);
    await check(!/FEHLER: wortleiter\[p1\]/.test(out3), 'pruefe_inhalte: rose → Hose muss gelten (Groß/klein egal)');
    for (const id of ['wortleiter\\[p2\\].*Emoji', 'raus\\[p3\\].*< oder >', 'wortsuche\\[p4\\]', 'fehler\\[p5\\]', 'minibuch\\[p6\\]']) await check(new RegExp('FEHLER: ' + id).test(out3), 'pruefe_inhalte: nicht gemeldet: ' + id);
  }
  results.push('neue Formen: Einzelprüfungen');
}
if (!only.length || only.some(t => NEU_TYPES.includes(t)) || process.argv.includes('neu')) await neuTests();

// Ortsauswahl der alten Formen: eigene zuerst, ohne Ort danach, fremde nie
{
  const ctx = await browser.newContext({ viewport: { width: 800, height: 800 } });
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push('Ort-Test: ' + e.message));
  await page.addInitScript(s => { localStorage.setItem('lieschen-app-v1', JSON.stringify(s)); }, state());
  await page.goto(BASE);
  await page.waitForFunction(() => window.L && window.L.ui);
  const r = await page.evaluate(() => {
    const C = window.L.content, out = {};
    C.rf.push({ id: 'rfP1', lvl: 1, s: 'Hier ist es schön.', r: true, place: 'wald' }, { id: 'rfX1', lvl: 1, s: 'Fremd.', r: true, place: 'hof' });
    C.silben.push({ id: 'siP1', lvl: 1, w: 'Ha|se', place: 'jx_ort' }, { id: 'siX1', lvl: 1, w: 'Fremd', place: 'wald' }, { id: 'siF1', lvl: 1, w: 'Ro|se' });
    const rf = window.L.ex.rf.pick(1, 'wald').map(x => x.key);
    const si = window.L.ex.silben.pick(1, 'jx_ort').map(x => x.key);
    const rfHof = window.L.ex.rf.pick(1, 'wald');
    out.rfOwn = rf.includes('rf:rfP1'); out.rfForeign = rf.includes('rf:rfX1');
    out.siOwn = si[0] === 'silben:siP1' || si.includes('silben:siP1') && si.includes('silben:siF1'); out.si = si.join(','); out.siForeign = si.includes('silben:siX1');
    out.rfCount = rfHof.length;
    return out;
  });
  await check(r.rfOwn && !r.rfForeign && r.siOwn && !r.siForeign && r.rfCount > 0, 'Ortsauswahl alte Formen: ' + JSON.stringify(r));
  console.log('Ortsauswahl:', JSON.stringify(r));
  await ctx.close();
}
await browser.close();
console.log(results.length + ' Durchläufe ok');
if (errors.length) { console.log('\n' + errors.length + ' Fehler:'); errors.forEach(e => console.log(' - ' + e)); process.exit(1); }
console.log('Keine Fehler.');
