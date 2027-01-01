// Prüft alle Inhalte von Lieschen: node tools/pruefe_inhalte.mjs [--zahlen] [--mit datei.js …] [--kaputt]
//   --mit datei.js  lädt nach den Inhalten ein weiteres Skript (z. B. tools/test_neu_daten.js mit Beispielen
//                   der acht neuen Formen); --kaputt nimmt dabei auch dessen absichtlich falsche Einträge mit.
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
// Wochenkreis: Inhalte js/wochen_<jahreszeit>.js (nach jahr_winter.js) und die acht neuen Formen js/exercises_neu.js
// (nach exercises_jahr.js) – auch dann laden, wenn index.html sie noch nicht nennt
const wochen = fs.readdirSync(path.join(root, 'js')).filter(f => /^wochen_[a-z]+\.js$/.test(f)).sort().map(f => 'js/' + f);
for (const f of wochen) {
  if (files.includes(f)) continue;
  const at = Math.max(files.indexOf('js/jahr_winter.js'), ...wochen.map(w => files.indexOf(w)));
  files.splice(at >= 0 ? at + 1 : Math.max(0, files.indexOf('js/store.js')), 0, f);
}
if (!files.includes('js/exercises_neu.js') && fs.existsSync(path.join(root, 'js/exercises_neu.js'))) {
  const at = files.indexOf('js/exercises_jahr.js');
  files.splice(at >= 0 ? at + 1 : files.indexOf('js/ui.js'), 0, 'js/exercises_neu.js');
}
// in index.html genannt, aber noch nicht da (andere bauen gerade daran): überspringen und melden
const missing = files.filter(f => !fs.existsSync(path.join(root, f)));
files = files.filter(f => !missing.includes(f));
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
missing.forEach(f => warns.push(`${f} steht in index.html, fehlt aber noch`));
// Zusatzskripte (--mit): relativ zum Aufrufort oder zum Repo
const argv = process.argv.slice(2);
if (argv.includes('--kaputt')) ctx.LIESCHEN_TEST_NEU_KAPUTT = true;
argv.forEach((a, i) => {
  if (a !== '--mit' || !argv[i + 1]) return;
  const f = [path.resolve(argv[i + 1]), path.join(root, '..', argv[i + 1])].find(x => fs.existsSync(x));
  if (!f) { errors.push(`--mit ${argv[i + 1]}: Datei fehlt`); return; }
  try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f }); } catch (e) { errors.push(`${argv[i + 1]}: lädt nicht: ${e.message}`); }
});
const L = ctx.L || {}, C = L.content || {};
const E = msg => errors.push(msg), W = msg => warns.push(msg);
// Sicherheit: Aufträge mit offenem Feuer, Gewässern oder Dunkelheit brauchen einen Erwachsenen
// bewusst freigegeben (gemalt, gebastelt, nur gehört …)
const SICHER = new Set(JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'sicher_freigabe.json'), 'utf8')));
const GEFAHR = /\b(Ufer|Steg|Teich|See|Bach|Fluss|Weiher|Lagerfeuer|Feuer|Flamme|Kerze|Teelicht|Streichh\w*|Herd|dunkel|Dunkelheit)\b/;
(C.places || []).forEach(p => [...(p.outdoor || []), ...(p.hands || [])].forEach(t => {
  t = String(t).replace(/\|/g, '');
  if (GEFAHR.test(t) && !/Erwachsen/.test(t) && !SICHER.has(t)) E(`Sicherheit: ${p.id}: „${t}“ – Erwachsenen nennen oder in tools/sicher_freigabe.json freigeben`);
}));
// Die zehn Handwerksspiele (js/zunft_*.js) prüft tools/pruefe_zunft.mjs
const TYPES = ['reim', 'ieei', 'anlaut', 'genau', 'rf', 'silben', 'blitz', 'puzzle', 'treppe', 'kompo', 'luecke', 'spur', 'tu', 'wer', 'wfrage', 'folge', 'echo',
  'bild', 'raetsel', 'vers', 'sortier', 'paare', 'brief', 'schlange', 'malen', 'legen', 'rezept', 'praep', 'wortbild',
  'wortleiter', 'weg', 'dialog', 'fehler', 'wortsuche', 'minibuch', 'raus', 'wortfamilie'];
const NEU = ['wortleiter', 'weg', 'dialog', 'fehler', 'wortsuche', 'minibuch', 'raus', 'wortfamilie'];
const NEED = { bild: ['s', 'opts', 'ok'], raetsel: ['lines', 'opts', 'ok'], vers: ['lines', 'ok', 'no'], sortier: ['cats', 'words'], paare: ['pairs', 'kind'],
  brief: ['from', 'text', 'qs'], schlange: ['s'], malen: ['steps'], legen: ['w'], rezept: ['title', 'text', 'things', 'need'], praep: ['s', 'obj', 'ref', 'ok', 'opts'],
  wortbild: ['w', 'opts'], silben: ['w'], blitz: ['w', 'no'], kompo: ['parts', 'w'], luecke: ['s', 'ok', 'no'], puzzle: ['s'], treppe: ['steps', 'check'],
  tu: ['s', 'things', 'ans'], wer: ['s', 'opts', 'ok'], wfrage: ['text', 'q', 'a'], folge: ['steps'], echo: ['text'], spur: ['form'],
  reim: ['words', 'odd', 'rime'], genau: ['ok', 'no'], rf: ['s', 'r'], ieei: ['w'], anlaut: ['w'],
  wortleiter: ['start', 'steps'], weg: ['text', 'marks', 'order'], dialog: ['figs', 'lines'], fehler: ['s', 'swap'], wortsuche: ['words'],
  minibuch: ['title', 'pages', 'q'], raus: ['words', 'odd', 'why'], wortfamilie: ['stamm', 'words', 'ok'] };
// Hilfen für die acht neuen Formen (docs/WOCHENKREIS.md)
const str = v => typeof v === 'string' && v.trim().length > 0;
const idx = (i, list) => Number.isInteger(i) && Array.isArray(list) && i >= 0 && i < list.length;
const bare = w => String(w).replace(/\|/g, '');
const WORT = /^[A-Za-zÄÖÜäöüß|]+$/;
// Stelle, an der sich zwei gleich lange Wörter in genau einem Buchstaben unterscheiden (Groß/klein egal), sonst -1
function leiterStelle(a, b) {
  a = bare(a).toLowerCase(); b = bare(b).toLowerCase();
  if (!a.length || a.length !== b.length) return -1;
  let pos = -1;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) { if (pos >= 0) return -1; pos = i; }
  return pos;
}
const woerter = s => String(s).match(/[A-Za-zÄÖÜäöüß]+/g) || [];
function pruefeNeu(t, it, where) {
  const bad = msg => E(`${where}: ${msg}`);
  if (it.id !== undefined && !/^[A-Za-z0-9_-]{1,40}$/.test(String(it.id))) bad('id nur A-Za-z0-9_- und höchstens 40 Zeichen');
  if (![1, 2, 3].includes(it.lvl)) bad('lvl fehlt (1–3)');
  if (it.tip !== undefined && !str(it.tip)) bad('tip ist leer');
  if (t === 'wortleiter') {
    if (!it.start || !str(it.start.w)) { bad('start.w fehlt'); return; }
    if (!Array.isArray(it.steps) || it.steps.length < 1 || it.steps.length > 3) { bad('steps: 1–3 Schritte'); return; }
    let prev = it.start.w; const seen = [bare(prev).toLowerCase()];
    [it.start, ...it.steps].forEach((s, i) => {
      const name = i ? `Schritt ${i}` : 'start';
      if (!s || !str(s.w)) { bad(`${name}: w fehlt`); return; }
      if (!WORT.test(s.w)) bad(`${name}: ${s.w} – nur Buchstaben`);
      if (s.e !== undefined && !str(s.e)) bad(`${name}: e ist leer`);
      if (s.e === undefined) W(`${where}: ${name} (${s.w}) ohne Bild e – das Kind kann das Wort nur hören`);
      if (!i) return;
      if (bare(s.w).length !== bare(prev).length) bad(`${prev} → ${s.w}: nicht gleich lang`);
      else if (leiterStelle(prev, s.w) < 0) bad(`${prev} → ${s.w}: nicht genau ein Buchstabe anders`);
      if (seen.includes(bare(s.w).toLowerCase())) bad(`${s.w} kommt doppelt vor`);
      seen.push(bare(s.w).toLowerCase()); prev = s.w;
    });
  }
  if (t === 'weg') {
    if (!str(it.text)) bad('text fehlt');
    if (!Array.isArray(it.marks) || it.marks.length < 4 || it.marks.length > 6) { bad('marks: 4–6 Orte'); return; }
    const ids = it.marks.map(m => m && m.id);
    it.marks.forEach((m, i) => {
      if (!m || !str(m.id)) { bad(`marks[${i}]: id fehlt`); return; }
      if (ids.indexOf(m.id) !== i) bad(`marks: id ${m.id} doppelt`);
      if (!str(m.e)) bad(`marks ${m.id}: e fehlt`);
      if (!str(m.label)) bad(`marks ${m.id}: label fehlt`);
      else if (m.label.length > 12) W(`${where}: label ${m.label} ist lang (über 12 Zeichen, wird auf dem Handy eng)`);
    });
    if (!Array.isArray(it.order) || it.order.length < 2) { bad('order: mindestens 2 Orte'); return; }
    it.order.forEach((o, i) => { if (!ids.includes(o)) bad(`order ${o} nicht in marks`); if (i && it.order[i - 1] === o) bad(`order: ${o} zweimal hintereinander`); });
    if (it.order.length >= it.marks.length) W(`${where}: alle Orte liegen auf dem Weg (kein Ort bleibt übrig)`);
  }
  if (t === 'dialog') {
    if (!Array.isArray(it.figs) || it.figs.length < 2 || it.figs.length > 3) { bad('figs: 2 (höchstens 3) Figuren'); return; }
    it.figs.forEach((f, i) => { if (!f || !str(f.t)) bad(`figs[${i}]: t fehlt`); if (!f || !str(f.e)) bad(`figs[${i}]: e fehlt`); });
    if (!Array.isArray(it.lines) || it.lines.length < 2 || it.lines.length > 4) { bad('lines: 2–4 Zeilen'); return; }
    it.lines.forEach((l, i) => { if (!l || !str(l.s)) bad(`lines[${i}]: s fehlt`); if (!l || !idx(l.f, it.figs)) bad(`lines[${i}]: f ${l && l.f} zeigt auf keine Figur`); });
    it.figs.forEach((f, i) => { if (!it.lines.some(l => l && l.f === i)) W(`${where}: Figur ${f && f.t} sagt nichts`); });
  }
  if (t === 'fehler') {
    if (!str(it.s)) { bad('s fehlt'); return; }
    if (!Array.isArray(it.swap) || it.swap.length !== 2 || !str(it.swap[0]) || !str(it.swap[1])) { bad('swap: [richtiges Wort, Quatschwort]'); return; }
    const [ok, no] = it.swap, ws = woerter(it.s);
    if (!WORT.test(ok) || !WORT.test(no)) bad('swap: nur einzelne Wörter aus Buchstaben');
    if (ok.toLowerCase() === no.toLowerCase()) bad('swap: beide Wörter gleich');
    if (!ws.includes(ok)) bad(`swap[0] ${ok} steht nicht (genau so) als Wort im Satz s`);
    else if (ws.filter(w => w === ok).length > 1) W(`${where}: ${ok} steht mehrmals im Satz – getauscht wird das erste`);
    if (ws.includes(no)) bad(`Quatschwort ${no} steht schon im Satz`);
    if (it.no !== undefined) {
      if (!Array.isArray(it.no) || !it.no.every(str)) bad('no: Liste von Wörtern');
      else it.no.forEach(w => { if ([ok.toLowerCase(), no.toLowerCase()].includes(w.toLowerCase())) bad(`no: ${w} steht schon in swap`); if (ws.includes(w)) bad(`no: ${w} steht im Satz`); });
    }
  }
  if (t === 'wortsuche') {
    if (!Array.isArray(it.words) || it.words.length < 2 || it.words.length > 4) { bad('words: 2–4 Wörter'); return; }
    if (it.size !== undefined && ![5, 6].includes(it.size)) bad(`size ${it.size} (erlaubt 5 oder 6)`);
    const size = it.size || 6;
    it.words.forEach((w, i) => {
      if (!str(w)) { bad(`words[${i}] fehlt`); return; }
      if (/ß/i.test(w)) bad(`${w}: kein ß im Gitter`);
      else if (!/^[A-ZÄÖÜ]+$/.test(w)) bad(`${w}: nur Großbuchstaben A–Z, Ä, Ö, Ü`);
      if (w.length < 2) bad(`${w}: zu kurz`);
      if (w.length > size) bad(`${w}: passt nicht ins Gitter (${w.length} Buchstaben, Gitter ${size})`);
      if (it.words.indexOf(w) !== i) bad(`${w} doppelt`);
      it.words.forEach((v, j) => { if (j !== i && str(v) && v !== w && v.includes(w)) bad(`${w} steckt in ${v}`); });
    });
    if (it.words.length > size - 1) bad('zu viele Wörter für das Gitter');
    if (it.e !== undefined && (!Array.isArray(it.e) || it.e.length !== it.words.length || !it.e.every(str))) bad('e: je Wort ein Bild');
  }
  if (t === 'minibuch') {
    if (!str(it.title)) bad('title fehlt');
    if (!Array.isArray(it.pages) || it.pages.length < 3 || it.pages.length > 4) bad('pages: 3–4 Seiten');
    else it.pages.forEach((p, i) => { if (!str(p)) bad(`pages[${i}] leer`); else if (p.length > 170) W(`${where}: Seite ${i + 1} ist lang (${p.length} Zeichen)`); });
    const q = it.q;
    if (!q || !str(q.q) || !Array.isArray(q.opts)) { bad('q: { q, opts, ok } fehlt'); return; }
    if (q.opts.length < 2 || q.opts.length > 3 || !q.opts.every(str)) bad('q.opts: 2–3 Antworten');
    if (!idx(q.ok, q.opts)) bad(`q.ok ${q.ok} passt nicht zu q.opts`);
    if (new Set(q.opts).size !== q.opts.length) bad('q.opts: Antwort doppelt');
    if (it.e !== undefined && !str(it.e)) bad('e ist leer');
  }
  if (t === 'raus') {
    if (!Array.isArray(it.words) || it.words.length !== 4 || !it.words.every(str)) { bad('words: genau 4 Wörter'); return; }
    if (!idx(it.odd, it.words)) bad(`odd ${it.odd} passt nicht zu words`);
    if (new Set(it.words.map(w => bare(w).toLowerCase())).size !== 4) bad('words: Wort doppelt');
    if (!str(it.why)) bad('why fehlt');
  }
  if (t === 'wortfamilie') {
    if (!str(it.stamm) || !WORT.test(it.stamm)) bad('stamm fehlt (ein Wortstamm aus Buchstaben)');
    if (!Array.isArray(it.words) || it.words.length < 3 || it.words.length > 6 || !it.words.every(str)) { bad('words: 3–6 Wörter'); return; }
    if (!Array.isArray(it.ok) || it.ok.length < 2) { bad('ok: mindestens 2 Wörter der Familie'); return; }
    it.ok.forEach((i, k) => { if (!idx(i, it.words)) bad(`ok ${i} passt nicht zu words`); if (it.ok.indexOf(i) !== k) bad(`ok ${i} doppelt`); });
    if (it.ok.length >= it.words.length) bad('kein Wort bleibt draußen (mindestens ein falsches Wort)');
    if (new Set(it.words.map(w => bare(w).toLowerCase())).size !== it.words.length) bad('words: Wort doppelt');
    if (it.e !== undefined && !str(it.e)) bad('e ist leer');
    // Stamm sichtbar? (Umlaut zählt wie Grundlaut: back – Bäcker.) Nur ein Hinweis: fahren – fuhr ist auch Familie.
    const flach = w => bare(w).toLowerCase().replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u');
    const zuSehen = w => { const st = flach(it.stamm); for (let n = st.length; n >= Math.max(3, st.length - 2); n--) if (flach(w).includes(st.slice(0, n))) return true; return false; };
    if (str(it.stamm)) it.ok.forEach(i => { if (idx(i, it.words) && !zuSehen(it.words[i])) W(`${where}: in ${it.words[i]} ist der Stamm ${it.stamm} nicht zu sehen (wird nicht hervorgehoben)`); });
  }
}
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
    if (NEU.includes(t)) { try { pruefeNeu(t, it, where); } catch (e) { E(`${where}: Prüfung bricht ab (${e.message})`); } }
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
