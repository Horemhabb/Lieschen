// Prüft alle Inhalte von Lieschen: node tools/pruefe_inhalte.mjs [--zahlen]
// Lädt die Skripte wie der Browser (Reihenfolge aus app/index.html) in einer Sandbox und prüft
// ids, Verweise, Pflichtfelder, Stufen, Emoji (nur bis Unicode 12) und verdächtige Zeichen.
import fs from 'fs';
import vm from 'vm';
import path from 'path';
import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'app');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let files = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
// neue Dateien, die noch nicht in index.html stehen, trotzdem prüfen (vor ui.js)
for (const f of ['js/exercises_jahr.js', 'js/jahr_fruehling.js', 'js/jahr_sommer.js', 'js/jahr_herbst.js', 'js/jahr_winter.js']) {
  if (!files.includes(f) && fs.existsSync(path.join(root, f))) files.splice(files.indexOf('js/ui.js'), 0, f);
}
files = files.filter(f => !['js/ui.js', 'js/parents.js', 'js/main.js', 'js/winter.js', 'js/jahr.js'].includes(f));
const noop = () => {};
const el = () => ({ style: {}, classList: { add: noop, remove: noop, toggle: noop, contains: () => false }, addEventListener: noop, appendChild: noop, setAttribute: noop, querySelector: () => null, querySelectorAll: () => [] });
const store = {};
const ctx = { console, setTimeout: noop, clearTimeout: noop, location: { search: '' }, navigator: {},
  localStorage: { getItem: k => store[k] ?? null, setItem: (k, v) => { store[k] = String(v); }, removeItem: k => { delete store[k]; } },
  document: { addEventListener: noop, createElement: el, getElementById: () => null, querySelector: () => null, body: el(), documentElement: el() },
  Audio: function () { return { play: () => Promise.resolve(), addEventListener: noop }; }, speechSynthesis: undefined };
ctx.window = ctx; ctx.self = ctx;
vm.createContext(ctx);
const errors = [], warns = [];
for (const f of files) {
  try { vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }); }
  catch (e) { errors.push(`${f}: lädt nicht: ${e.message}`); }
}
const L = ctx.L || {}, C = L.content || {};
const E = msg => errors.push(msg), W = msg => warns.push(msg);
const TYPES = ['reim', 'ieei', 'anlaut', 'genau', 'rf', 'silben', 'blitz', 'puzzle', 'treppe', 'kompo', 'luecke', 'spur', 'tu', 'wer', 'wfrage', 'folge', 'echo',
  'bild', 'raetsel', 'vers', 'sortier', 'paare', 'brief', 'schlange', 'malen', 'legen', 'rezept', 'praep', 'wortbild'];
const NEED = { bild: ['s', 'opts', 'ok'], raetsel: ['lines', 'opts', 'ok'], vers: ['lines', 'ok', 'no'], sortier: ['cats', 'words'], paare: ['pairs', 'kind'],
  brief: ['from', 'text', 'qs'], schlange: ['s'], malen: ['steps'], legen: ['w'], rezept: ['title', 'text', 'things', 'need'], praep: ['s', 'obj', 'ref', 'ok', 'opts'],
  wortbild: ['w', 'opts'], silben: ['w'], blitz: ['w', 'no'], kompo: ['parts', 'w'], luecke: ['s', 'ok', 'no'], puzzle: ['s'], treppe: ['steps', 'check'],
  tu: ['s', 'things', 'ans'], wer: ['s', 'opts', 'ok'], wfrage: ['text', 'q', 'a'], folge: ['steps'], echo: ['text'], spur: ['form'],
  reim: ['words', 'odd', 'rime'], genau: ['ok', 'no'], rf: ['s', 'r'], ieei: ['w'], anlaut: ['w'] };
const PREPS = ['auf', 'unter', 'neben', 'in', 'hinter', 'vor', 'über', 'zwischen'];
const MAL_OBJ = 'apfel birne blatt blume baum haus sonne mond stern vogel fisch kerze ei pilz schmetterling herz tuch boot'.split(' ');
const MAL_COL = 'rot gelb blau gruen braun lila orange rosa'.split(' ');
// Emoji jünger als Unicode 12 (iOS 13): grobe Sperrliste
function badEmoji(s) {
  for (const ch of s) {
    const c = ch.codePointAt(0);
    if (c >= 0x1FA70 && c <= 0x1FAFF) {
      const ok12 = (c >= 0x1FA70 && c <= 0x1FA73) || (c >= 0x1FA78 && c <= 0x1FA7A) || (c >= 0x1FA80 && c <= 0x1FA82) || (c >= 0x1FA90 && c <= 0x1FA95);
      if (!ok12) return ch;
    }
    if ([0x1F6D6, 0x1F6D7, 0x1F6DC, 0x1F6DD, 0x1F6DE, 0x1F6DF, 0x1F6FB, 0x1F6FC, 0x1F90C, 0x1F972, 0x1F977, 0x1F978, 0x1F979, 0x1F9A3, 0x1F9A4, 0x1F9AB, 0x1F9AC, 0x1F9AD, 0x1F9CB, 0x1F9CC, 0x1F7F0, 0x1F92B + 0x1000].includes(c)) return ch;
    if (c >= 0x1FAC0 && c <= 0x1FAFF) return ch;
  }
  return null;
}
function walkStrings(v, fn, p = '') {
  if (typeof v === 'string') fn(v, p);
  else if (Array.isArray(v)) v.forEach((x, i) => walkStrings(x, fn, p + '[' + i + ']'));
  else if (v && typeof v === 'object') for (const k of Object.keys(v)) walkStrings(v[k], fn, p + '.' + k);
}
// Blätter
const sheetIds = new Set();
(C.sheets || []).forEach(s => { if (sheetIds.has(s.id)) E(`Blatt doppelt: ${s.id}`); sheetIds.add(s.id); });
(C.sheets || []).forEach(s => { if (s.after && !sheetIds.has(s.after)) E(`Blatt ${s.id}: after ${s.after} unbekannt`);
  if (s.season && !['fruehling', 'sommer', 'herbst', 'winter'].includes(s.season)) E(`Blatt ${s.id}: season ${s.season}`); });
// Orte
const placeIds = new Map();
(C.places || []).forEach(p => {
  if (placeIds.has(p.id)) E(`Ort doppelt: ${p.id}`); placeIds.set(p.id, p);
  if (!/^[A-Za-z0-9_-]{1,40}$/.test(p.id)) E(`Ort-id ungültig: ${p.id}`);
  if (!sheetIds.has(p.sheet || 'dorf')) E(`Ort ${p.id}: Blatt ${p.sheet} unbekannt`);
  for (const k of ['name', 'acc', 'to', 'dat', 'intro']) if (typeof p[k] !== 'string' || !p[k]) E(`Ort ${p.id}: ${k} fehlt`);
  const mix = p.mix || { [p.type]: 0 };
  for (const t of Object.keys(mix)) { if (!TYPES.includes(t)) E(`Ort ${p.id}: Übungsform ${t} unbekannt`); else if (L.ex && !L.ex[t]) W(`Ort ${p.id}: Übungsform ${t} noch nicht gebaut`); }
});
// Kapitel
const chIds = new Set();
(C.story || []).forEach(c => { if (chIds.has(c.id)) E(`Kapitel doppelt: ${c.id}`); chIds.add(c.id);
  if (!sheetIds.has(c.sheet || 'dorf')) E(`Kapitel ${c.id}: Blatt ${c.sheet} unbekannt`);
  if (typeof c.text !== 'string' || c.text.length < 40) E(`Kapitel ${c.id}: Text fehlt/zu kurz`); });
// Aufgaben
const perPlace = {};
for (const t of TYPES) {
  const list = C[t]; if (!list) { W(`Liste ${t} fehlt`); continue; }
  if (!Array.isArray(list)) { E(`${t} ist keine Liste`); continue; }
  const ids = new Set();
  list.forEach((it, i) => {
    const where = `${t}[${it && it.id || i}]`;
    if (!it || typeof it !== 'object') { E(`${where}: kein Objekt`); return; }
    if (it.id !== undefined) { if (ids.has(it.id)) E(`${where}: id doppelt`); ids.add(it.id); }
    else if (!['ieei', 'anlaut'].includes(t)) E(`${where}: id fehlt`);
    if (it.lvl !== undefined && ![1, 2, 3].includes(it.lvl)) E(`${where}: lvl ${it.lvl}`);
    if (it.season !== undefined && !['fruehling', 'sommer', 'herbst', 'winter'].includes(it.season)) E(`${where}: season ${it.season}`);
    if (it.season !== undefined && !it.place) E(`${where}: season ohne place`);
    if (it.place !== undefined) { if (!placeIds.has(it.place)) E(`${where}: Ort ${it.place} unbekannt`); else perPlace[it.place] = (perPlace[it.place] || 0) + 1;
      const pl = placeIds.get(it.place); if (pl) { const mix = Object.assign({}, pl.mix || { [pl.type]: 0 }, it.season && pl.seasonMix ? pl.seasonMix[it.season] : {}); if (!(t in mix)) W(`${where}: Ort ${it.place} hat ${t} nicht im mix`); } }
    for (const k of NEED[t] || []) if (it[k] === undefined) E(`${where}: Feld ${k} fehlt`);
    walkStrings(it, (s, p) => { if (/[<>]/.test(s)) E(`${where}${p}: < oder >`); const b = badEmoji(s); if (b) E(`${where}${p}: Emoji ${b} zu neu (nach Unicode 12)`); });
    // Formen-Details
    if (t === 'bild' && (!Array.isArray(it.opts) || !(it.ok >= 0 && it.ok < it.opts.length))) E(`${where}: ok passt nicht zu opts`);
    if (t === 'raetsel' && (!Array.isArray(it.opts) || !(it.ok >= 0 && it.ok < it.opts.length))) E(`${where}: ok passt nicht zu opts`);
    if (t === 'vers' && !(Array.isArray(it.lines) && it.lines.some(l => l.includes('_')))) E(`${where}: keine Lücke _`);
    if (t === 'sortier' && (!Array.isArray(it.words) || it.words.some(w => !(w.c >= 0 && w.c < (it.cats || []).length)))) E(`${where}: c passt nicht zu cats`);
    if (t === 'brief' && (!Array.isArray(it.qs) || it.qs.some(q => !(q.ok >= 0 && q.ok < (q.opts || []).length)))) E(`${where}: qs.ok passt nicht`);
    if (t === 'malen' && Array.isArray(it.steps)) it.steps.forEach(st => { if (!MAL_OBJ.includes(st.obj)) E(`${where}: malen-Ding ${st.obj}`); if (!MAL_COL.includes(st.color)) E(`${where}: Farbe ${st.color}`); });
    if (t === 'rezept' && Array.isArray(it.need)) it.need.forEach(n => { if (!(it.things || []).some(x => x.id === n)) E(`${where}: need ${n} nicht in things`); });
    if (t === 'praep' && (!PREPS.includes(it.ok) || !(it.opts || []).includes(it.ok))) E(`${where}: ok/opts Lagewort`);
    if (t === 'wortbild' && !(it.opts || []).map(String).includes(String(it.w))) E(`${where}: w nicht in opts`);
    if (t === 'luecke' && !String(it.s).includes('_')) E(`${where}: keine Lücke _`);
    if (t === 'rf' && typeof it.r !== 'boolean') E(`${where}: r muss true/false sein`);
  });
}
// Jahreszeiten-Bilanz
const seasonOf = {}; (C.sheets || []).forEach(s => { if (s.season) seasonOf[s.id] = s.season; });
const bal = {};
for (const [id, p] of placeIds) { const s = seasonOf[p.sheet]; if (!s) continue; bal[s] = bal[s] || { orte: 0, aufgaben: 0, kapitel: 0, leer: [] }; bal[s].orte++; bal[s].aufgaben += perPlace[id] || 0; if ((perPlace[id] || 0) < 30) bal[s].leer.push(`${id}:${perPlace[id] || 0}`); }
(C.story || []).forEach(c => { const s = seasonOf[c.sheet]; if (s && bal[s]) bal[s].kapitel++; });
let total = 0; for (const t of TYPES) total += (C[t] || []).length;
console.log(`Blätter ${sheetIds.size} · Orte ${placeIds.size} · Kapitel ${chIds.size} · Aufgaben ${total} · Übungsformen gebaut ${L.ex ? TYPES.filter(t => L.ex[t]).length : '?'}/${TYPES.length}`);
for (const [s, b] of Object.entries(bal)) console.log(`  ${s}: ${b.orte} Orte, ${b.aufgaben} Aufgaben, ${b.kapitel} Kapitel${b.leer.length ? ' · wenig (<30): ' + b.leer.join(' ') : ''}`);
if (process.argv.includes('--zahlen')) for (const t of TYPES) console.log(`  ${t}: ${(C[t] || []).length}`);
warns.slice(0, 40).forEach(w => console.log('Hinweis: ' + w)); if (warns.length > 40) console.log(`… ${warns.length - 40} weitere Hinweise`);
errors.slice(0, 80).forEach(e => console.log('FEHLER: ' + e)); if (errors.length > 80) console.log(`… ${errors.length - 80} weitere Fehler`);
process.exit(errors.length ? 1 : 0);
