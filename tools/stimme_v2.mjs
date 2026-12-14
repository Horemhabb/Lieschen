// Sammelt für den Jahreskreis (Version 2) die Texte, die Carlotta noch nicht spricht, nach Wichtigkeit.
// Aufruf: node tools/stimme_v2.mjs [--json] [--woerter N]
//   Stufe 1 „fest“:    Aufgaben, Tipps, Lob, Begleiter-Sätze, feste Hilfe-Sätze aus den Übungen und dem Jahreskreis
//   Stufe 2 „wort“:    einzelne Wörter (Übungswörter zuerst, dann nach Häufigkeit in allen Lesetexten)
//   Stufe 3 „ort“:     Einführungstexte der Orte
// Schlüssel = L.speech.key(text). Was schon in app/js/stimme.js steht, fällt weg.
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'app');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1])
  .filter(f => !['js/ui.js', 'js/parents.js', 'js/main.js', 'js/winter.js', 'js/jahr.js'].includes(f));
const noop = () => {};
const el = () => ({ style: {}, classList: { add: noop, remove: noop, toggle: noop, contains: () => false }, addEventListener: noop, appendChild: noop, setAttribute: noop, querySelector: () => null, querySelectorAll: () => [] });
const st = {};
const ctx = { console, setTimeout: noop, clearTimeout: noop, location: { search: '' }, navigator: {},
  localStorage: { getItem: k => st[k] ?? null, setItem: (k, v) => { st[k] = String(v); }, removeItem: noop },
  document: { addEventListener: noop, createElement: el, getElementById: () => null, querySelector: () => null, body: el(), documentElement: el() },
  Audio: function () { return { play: () => Promise.resolve(), addEventListener: noop }; } };
ctx.window = ctx; ctx.self = ctx; vm.createContext(ctx);
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const C = ctx.L.content;
const bank = JSON.parse(fs.readFileSync(path.join(root, 'js/stimme.js'), 'utf8').match(/files: (\{.*\})\s*\};/s)[1]);
const key = t => String(t).replace(/\|/g, '').replace(/[„“”"]/g, '').toLowerCase().replace(/[^a-zäöüß0-9]+/g, ' ').trim();
const SAY = [[/\bWebstuhl/g, 'Wehbstuhl'], [/\bTon\b/g, 'Tohn'], [/\bTunwort/g, 'Tuhnwort'], [/\bSchaf\b/g, 'Schaaf'],
  [/\bSchal\b/g, 'Schaal'], [/\bWeb\b/g, 'Wehb'], [/\bweb\b/g, 'wehb'], [/\bTal\b/g, 'Taal'], [/\bHof\b/g, 'Hohf']];
const sayOf = t => SAY.reduce((a, [r, v]) => a.replace(r, v), t);
const out = new Map();
function add(t, cat) {
  if (!t || /\{|\}/.test(t)) return;
  t = String(t).replace(/\|/g, '').replace(/\*/g, '').trim();
  if (t.length < 2) return;
  const k = key(t);
  if (!k || bank[k] || out.has(k)) return;
  const e = { key: k, text: t, cat }; if (sayOf(t) !== t) e.say = sayOf(t);
  out.set(k, e);
}
// ie/ei werden in den Übungen als „i e“/„e i“ gesprochen
const addIe = (t, cat) => { if (!t) return; const s = String(t).replace(/\bie\b/g, 'i e').replace(/\bei\b/g, 'e i'); add(s, cat); if (s === t) return; };

/* ---------- Stufe 1: feste Sätze ---------- */
Object.values(C.tasks).forEach(t => { addIe(t.say || t.text, 'fest'); addIe(t.tip, 'fest'); });
Object.values(C.praise).forEach(l => l.forEach(x => addIe(x, 'fest')));
C.gentle.forEach(x => add(x, 'fest'));
(C.companionLines || []).forEach(x => add(x, 'fest'));
for (const f of ['exercises.js', 'exercises_tal.js', 'exercises_jahr.js', 'ui.js', 'jahr.js', 'winter.js']) {
  const src = fs.readFileSync(path.join(root, 'js', f), 'utf8');
  // vollständige Sätze in einfachen Anführungszeichen, ohne Verkettung
  for (const m of src.matchAll(/'([A-ZÄÖÜ][^'<>{}+\\]{8,}[.!?])'/g)) {
    const t = m[1];
    if (/[=;()]|\bnew\b|function/.test(t)) continue;
    (f === 'exercises_jahr.js' ? addIe : add)(t, 'fest');
  }
}

/* ---------- Stufe 2: Wörter ---------- */
const freq = new Map(), core = new Set();
const word = w => String(w).replace(/\|/g, '').replace(/^[^A-Za-zÄÖÜäöüß]+|[^A-Za-zÄÖÜäöüß]+$/g, '');
function words(text, isCore) {
  for (const raw of String(text).replace(/\*/g, '').split(/[\s/–—-]+/)) {
    const w = word(raw); if (!w || /[^A-Za-zÄÖÜäöüß]/.test(w)) continue;
    const k = w.toLowerCase();
    if (isCore) core.add(k);
    const e = freq.get(k) || { w, n: 0 }; e.n++; if (/^[A-ZÄÖÜ]/.test(w)) e.w = w; freq.set(k, e);
  }
}
function walk(v, isCore) {
  if (typeof v === 'string') { if (!/^(svg:|#)/.test(v) && !/^[a-z_0-9]+$/.test(v) || /\s/.test(v)) words(v, isCore); return; }
  if (Array.isArray(v)) return v.forEach(x => walk(x, isCore));
  if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) {
    if (['id', 'place', 'e', 'kind', 'color', 'obj', 'sheet', 'season', 'lvl', 'form'].includes(k) && typeof x === 'string') continue;
    // Übungswörter: werden direkt angetippt oder lange gedrückt
    const c = isCore || ['w', 'ok', 'no', 'opts', 'words', 'pairs', 'label', 't', 'parts', 'decoy', 'a'].includes(k);
    walk(x, c);
  }
}
const TYPES = Object.keys(C).filter(k => Array.isArray(C[k]) && C[k][0] && C[k][0].place !== undefined);
TYPES.forEach(t => C[t].forEach(it => walk(it, false)));
(C.story || []).forEach(ch => walk(ch, false));
C.places.forEach(p => { words(p.intro); (p.outdoor || []).forEach(x => words(x)); (p.hands || []).forEach(x => words(x)); });
const ranked = [...freq.entries()].map(([k, e]) => ({ k, w: e.w, n: e.n, core: core.has(k) }))
  .filter(e => !bank[e.k] && e.k.length > 1 && e.k !== 'name')
  .sort((a, b) => (b.core - a.core) || (b.n - a.n) || a.k.localeCompare(b.k));
const N = +(process.argv[process.argv.indexOf('--woerter') + 1] || 0) || ranked.length;
// einzelne Wörter mit langem Vokal: so schreiben, wie Carlotta sie sprechen soll (wie SAY_SYL in speech.js)
const LANG = { schaf: 'Schaaf', gras: 'Grahs', huf: 'Huhf', rad: 'Raad', ton: 'Tohn', brot: 'Broht', hof: 'Hohf', tal: 'Taal',
  wal: 'Waal', mus: 'Muhs', zug: 'Zuhg', web: 'Wehb', schal: 'Schaal', tun: 'tuhn', spät: 'spähd' };
ranked.slice(0, N).forEach(e => { add(e.w + '.', 'wort'); const x = out.get(e.k); if (x && LANG[e.k]) x.say = LANG[e.k] + '.'; });

/* ---------- Stufe 3: Ortstexte ---------- */
C.places.forEach(p => add(p.introSay || p.intro, 'ort'));

const list = [...out.values()];
if (process.argv.includes('--json')) console.log(JSON.stringify(list, null, 1));
else {
  const sum = {}; list.forEach(e => { sum[e.cat] = sum[e.cat] || [0, 0]; sum[e.cat][0]++; sum[e.cat][1] += (e.say || e.text).length + 2; });
  console.log(sum, 'Übungswörter:', ranked.filter(e => e.core).length, 'Wörter gesamt:', ranked.length);
}
