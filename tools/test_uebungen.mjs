// Testlauf für die zwölf Übungsformen des Jahreskreises (js/exercises_jahr.js).
// Spielt jede Form im Browser durch (falsch, richtig, Hilfe 1–3, Ziehen) bei 375×812 und 1180×820.
// Die Beispiel-Aufgaben stehen nur hier, nicht in der App.
// Aufruf: (cd app && python3 -m http.server 8102) & node tools/test_uebungen.mjs [typ …]
import { createRequire } from 'module';
import fs from 'fs';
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
const TYPES = Object.keys(ITEMS);
const only = process.argv.slice(2).filter(a => TYPES.includes(a));
const run = only.length ? only : TYPES;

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

async function check(cond, msg) { if (!cond) { errors.push(msg); console.log('  FEHLER: ' + msg); } }

const browser = await chromium.launch();
for (const vp of [{ width: 375, height: 812, tag: '375' }, { width: 1180, height: 820, tag: '1180' }]) {
  for (const typ of run) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, hasTouch: false, deviceScaleFactor: 1 });
    const page = await ctx.newPage();
    page.on('console', m => { if (m.type() === 'error') errors.push(`${typ}@${vp.tag} Konsole: ${m.text()}`); });
    page.on('pageerror', e => errors.push(`${typ}@${vp.tag} Seitenfehler: ${e.message}`));
    await page.addInitScript(s => { localStorage.setItem('lieschen-app-v1', JSON.stringify(s)); }, state());
    await page.goto(BASE + '?test=1');
    await page.waitForFunction(() => window.L && window.L.ui && window.L.ex && window.L.ex.bild);
    await sleep(300);
    await setup(page, typ);
    const levels = vp.tag === '375' ? [1, 2, 3] : [2, 3];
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
