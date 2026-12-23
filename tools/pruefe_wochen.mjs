// Prüft die Wochenblätter des Wochenkreises (docs/WOCHENKREIS.md): node tools/pruefe_wochen.mjs [--streng] [wi|fr|so|he]
// Lädt die Inhalts-Skripte wie der Browser (Reihenfolge aus app/index.html) in einer Sandbox.
// Fehlende Wochen sind nur ein Hinweis (die App läuft auch ohne sie); mit --streng sind sie ein Fehler.
// Alles andere, was nicht zum Bauplan passt, ist ein Fehler: ids, vier Orte (unlock 0/1/3/5), je Ort mindestens
// 24 Aufgaben und je Form und Stufe mindestens 4, zwei Kapitel (need 0 und 4), die Felder in C.wochen.
// Die Aufgaben selbst (Pflichtfelder der Formen, Emoji, Lesestufen) prüft tools/pruefe_inhalte.mjs.
import fs from 'fs';
import vm from 'vm';
import path from 'path';
import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'app');
const args = process.argv.slice(2), streng = args.includes('--streng'), nur = args.filter(a => /^(wi|fr|so|he)$/.test(a));
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
let files = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1])
  .filter(f => !['js/ui.js', 'js/parents.js', 'js/main.js', 'js/winter.js', 'js/jahr.js', 'js/wochen.js', 'js/tagesfund.js', 'js/stimme.js'].includes(f));
const noop = () => {};
const el = () => ({ style: {}, dataset: {}, classList: { add: noop, remove: noop, toggle: noop, contains: () => false }, addEventListener: noop, appendChild: noop, setAttribute: noop, querySelector: () => null, querySelectorAll: () => [] });
const mem = {};
const ctx = { console, setTimeout: noop, clearTimeout: noop, location: { search: '?datum=2029-01-15' } /* Musterjahr: bewegliche Feste liegen auf ihren Stammwochen */, navigator: {},
  localStorage: { getItem: k => mem[k] ?? null, setItem: (k, v) => { mem[k] = String(v); }, removeItem: k => { delete mem[k]; } },
  document: { addEventListener: noop, createElement: el, getElementById: () => null, querySelector: () => null, body: el(), documentElement: el() },
  Audio: function () { return { play: () => Promise.resolve(), addEventListener: noop }; }, speechSynthesis: undefined };
ctx.window = ctx; ctx.self = ctx;
vm.createContext(ctx);
const errors = [], hints = [];
const E = m => errors.push(m), H = m => hints.push(m);
const fehlt = [];
for (const f of files) {
  const p = path.join(root, f);
  if (!fs.existsSync(p)) { fehlt.push(f); continue; }
  try { vm.runInContext(fs.readFileSync(p, 'utf8'), ctx, { filename: f }); }
  catch (e) { E(`${f}: lädt nicht: ${e.message}`); }
}
// EXTRA=datei.js: eine weitere Inhalts-Datei mitprüfen (z. B. tools/wochen_testinhalt.js oder ein Entwurf)
for (const f of (process.env.EXTRA || '').split(',').filter(Boolean)) {
  try { vm.runInContext(fs.readFileSync(path.resolve(f), 'utf8'), ctx, { filename: f }); } catch (e) { E(`${f}: lädt nicht: ${e.message}`); }
}
if (fehlt.length) H('Dateien aus index.html, die es (noch) nicht gibt: ' + fehlt.join(', '));
const L = ctx.L || {}, C = L.content || {};
const WO = C.wochen || {};
const Z = { wi: ['winter', 'Winter'], fr: ['fruehling', 'Frühling'], so: ['sommer', 'Sommer'], he: ['herbst', 'Herbst'] };
const NEU = ['wortleiter', 'weg', 'dialog', 'fehler', 'wortsuche', 'minibuch', 'raus', 'wortfamilie'];
const ID = /^[A-Za-z0-9_-]{1,40}$/;
const str = v => typeof v === 'string' && v.trim().length > 0;
const hex = v => typeof v === 'string' && /^#[0-9a-fA-F]{6}$/.test(v);
const satz = v => str(v) && /[.!?…“"]$/.test(v.trim());
function noAngle(v, wo) { JSON.stringify(v, (k, x) => { if (typeof x === 'string' && /[<>]/.test(x)) E(`${wo}: Text mit < oder >: ${x.slice(0, 40)}`); return x; }); }

// Aufgaben je Ort und Form einsammeln
const types = Object.keys(C).filter(k => Array.isArray(C[k]) && C[k].length && C[k].some(x => x && typeof x === 'object' && 'lvl' in x && 'id' in x));
const tasks = {};      // ort -> typ -> [items]
const allIds = {};
for (const t of types) for (const it of C[t]) {
  if (!it || typeof it !== 'object') continue;
  if (typeof it.place === 'string' && /^wk_/.test(it.place)) ((tasks[it.place] = tasks[it.place] || {})[t] = tasks[it.place][t] || []).push(it);
  if (typeof it.id === 'string' && /^wk_/.test(it.id)) { const k = t + ':' + it.id; if (allIds[k]) E(`Aufgabe ${it.id} (${t}) gibt es doppelt`); allIds[k] = true; }
}
const sheets = (C.sheets || []).filter(s => s && (typeof s.week === 'number' || /^wk_/.test(String(s.id))));
const byId = {}; for (const s of sheets) { if (byId[s.id]) E(`Blatt ${s.id} gibt es doppelt`); byId[s.id] = s; }
const places = (C.places || []).filter(p => p && /^wk_/.test(String(p.sheet || p.id)));
const story = (C.story || []).filter(c => c && /^wk_/.test(String(c.sheet || c.id)));
const placeIds = {}; for (const p of C.places || []) { if (placeIds[p.id] && /^wk_/.test(p.id)) E(`Ort ${p.id} gibt es doppelt`); placeIds[p.id] = true; }

let ganz = 0, aufgaben = 0;
const fehlend = {};
for (const sz of Object.keys(Z)) {
  if (nur.length && !nur.includes(sz)) continue;
  fehlend[sz] = [];
  for (let n = 1; n <= 13; n++) {
    const id = 'wk_' + sz + String(n).padStart(2, '0'), sh = byId[id];
    if (!sh) { fehlend[sz].push(n); if (WO[id]) E(`${id}: C.wochen-Eintrag ohne Blatt in C.sheets`); continue; }
    const before = errors.length;
    // Blatt
    if (sh.season !== Z[sz][0]) E(`${id}: season ist ${sh.season}, erwartet ${Z[sz][0]}`);
    if (sh.week !== n) E(`${id}: week ist ${sh.week}, erwartet ${n}`);
    if (!str(sh.name)) E(`${id}: name fehlt`);
    if (!str(sh.book)) E(`${id}: book fehlt`);
    if (!hex(sh.color)) E(`${id}: color muss #rrggbb sein`);
    if (sh.first || sh.after) E(`${id}: Wochenblätter haben weder first noch after`);
    // C.wochen
    const w = WO[id];
    if (!w || typeof w !== 'object') E(`${id}: C.wochen.${id} fehlt`);
    else {
      for (const k of ['thema', 'gruss', 'vorschau', 'szene']) if (!str(w[k])) E(`${id}: C.wochen.${k} fehlt`);
      for (const k of ['gruss', 'vorschau']) if (str(w[k]) && !satz(w[k])) E(`${id}: C.wochen.${k} endet nicht mit Satzzeichen`);
      if (str(w.gruss) && w.gruss.length > 170) H(`${id}: gruss ist lang (${w.gruss.length} Zeichen) – die Begrüßung steht in einer kleinen Sprechblase`);
      if (str(w.vorschau) && w.vorschau.length > 140) H(`${id}: vorschau ist lang (${w.vorschau.length} Zeichen)`);
      if (!Array.isArray(w.spruch) || w.spruch.length < 2 || w.spruch.length > 8 || !w.spruch.every(str)) E(`${id}: C.wochen.spruch braucht 2–8 Zeilen (üblich: vier)`);
      else if (w.spruch.length !== 4) H(`${id}: Wochenspruch hat ${w.spruch.length} Zeilen (üblich: vier)`);
      if (!w.fund || !str(w.fund.e) || !str(w.fund.t)) E(`${id}: C.wochen.fund braucht { e: Emoji, t: Name }`);
      else if ([...w.fund.e].length > 4) E(`${id}: fund.e soll ein einzelnes Emoji sein`);
      noAngle(w, id + ' C.wochen');
    }
    // Orte
    const pl = places.filter(p => p.sheet === id);
    const want = { a: 0, b: 1, c: 3, d: 5 };
    for (const k of Object.keys(want)) {
      const pid = id + k, p = pl.find(x => x.id === pid);
      if (!p) { E(`${id}: Ort ${pid} fehlt`); continue; }
      if (p.unlock !== want[k]) E(`${pid}: unlock ist ${p.unlock}, erwartet ${want[k]}`);
      for (const f of ['name', 'acc', 'to', 'dat', 'intro']) if (!str(p[f])) E(`${pid}: ${f} fehlt`);
      if (!hex(p.color)) E(`${pid}: color muss #rrggbb sein`);
      if (!Array.isArray(p.outdoor) || p.outdoor.length < 4 || !p.outdoor.every(str)) E(`${pid}: outdoor braucht 4 Sätze`);
      if (!Array.isArray(p.hands) || p.hands.length < 3 || !p.hands.every(str)) E(`${pid}: hands braucht 3 Sätze`);
      if (!str(p.bild)) H(`${pid}: bild (Beschreibung für das Ortsbild) fehlt`);
      noAngle(p, pid);
      const mix = p.mix && typeof p.mix === 'object' ? p.mix : null;
      if (!mix) { E(`${pid}: mix fehlt`); continue; }
      const forms = Object.keys(mix);
      if (forms.length !== 2) E(`${pid}: mix soll genau zwei Formen mischen (hat ${forms.length})`);
      const sum = forms.reduce((a, t) => a + (+mix[t] || 0), 0);
      if (sum < 6 || sum > 7) E(`${pid}: mix ergibt ${sum} Aufgaben pro Runde (erwartet 6–7)`);
      let total = 0;
      for (const t of forms) {
        if (!(mix[t] >= 1)) E(`${pid}: mix.${t} muss mindestens 1 sein`);
        if (!Array.isArray(C[t])) { E(`${pid}: Übungsform ${t} gibt es nicht (L.content.${t} fehlt)`); continue; }
        if (L.ex && Object.keys(L.ex).length > 5 && !L.ex[t]) E(`${pid}: Übungsform ${t} ist nicht in L.ex`);
        const list = (tasks[pid] || {})[t] || [];
        total += list.length;
        for (let l = 1; l <= 3; l++) {
          const c = list.filter(x => x.lvl === l).length;
          if (c < 4) E(`${pid}: ${t} Stufe ${l} hat ${c} Aufgaben (mindestens 4)`);
          if (c < mix[t]) E(`${pid}: ${t} Stufe ${l} hat weniger Aufgaben (${c}) als eine Runde braucht (${mix[t]})`);
        }
        for (const it of list) {
          if (!ID.test(String(it.id))) E(`${pid}: Aufgaben-id ungültig: ${it.id}`);
          else if (it.id.indexOf(pid + '_') !== 0) E(`${pid}: Aufgaben-id ${it.id} soll mit ${pid}_ beginnen`);
          if (![1, 2, 3].includes(it.lvl)) E(`${it.id}: lvl muss 1, 2 oder 3 sein`);
          if (it.season) E(`${it.id}: Wochen-Aufgaben tragen kein season`);
        }
      }
      if (total < 24) E(`${pid}: nur ${total} Aufgaben (mindestens 24)`);
      aufgaben += total;
      for (const t of Object.keys(tasks[pid] || {})) if (!forms.includes(t)) H(`${pid}: ${tasks[pid][t].length} Aufgaben der Form ${t} stehen nicht im mix (werden nie gespielt)`);
    }
    for (const p of pl) if (!(p.id in { [id + 'a']: 1, [id + 'b']: 1, [id + 'c']: 1, [id + 'd']: 1 })) E(`${id}: überzähliger Ort ${p.id}`);
    const neu = pl.filter(p => p.mix && Object.keys(p.mix).some(t => NEU.includes(t))).length;
    if (pl.length === 4 && neu < 2) H(`${id}: nur ${neu} Orte nutzen eine der acht neuen Übungsformen (Bauplan: mindestens zwei)`);
    // Kapitel
    const ch = story.filter(c => c.sheet === id);
    for (const [k, need] of [['k1', 0], ['k2', 4]]) {
      const c = ch.find(x => x.id === id + k);
      if (!c) { E(`${id}: Kapitel ${id + k} fehlt`); continue; }
      if (c.need !== need) E(`${id + k}: need ist ${c.need}, erwartet ${need}`);
      if (!str(c.title)) E(`${id + k}: title fehlt`);
      if (!str(c.text)) E(`${id + k}: text fehlt`);
      else { const n2 = (c.text.match(/[.!?]+[“"]?(\s|$)/g) || []).length; if (n2 < 4 || n2 > 11) H(`${id + k}: ${n2} Sätze (Bauplan: 5–9)`); }
      noAngle(c, id + k);
    }
    for (const c of ch) if (c.id !== id + 'k1' && c.id !== id + 'k2') E(`${id}: überzähliges Kapitel ${c.id}`);
    if (errors.length === before) ganz++;
  }
}
// Verwaistes
for (const s of sheets) if (!/^wk_(wi|fr|so|he)(0[1-9]|1[0-3])$/.test(String(s.id))) E(`Blatt ${s.id}: id passt nicht zu wk_<sz><nn>`);
for (const p of places) if (!byId[p.sheet]) E(`Ort ${p.id}: Blatt ${p.sheet} gibt es nicht`);
for (const c of story) if (!byId[c.sheet]) E(`Kapitel ${c.id}: Blatt ${c.sheet} gibt es nicht`);
for (const pid of Object.keys(tasks)) if (!placeIds[pid]) E(`${Object.values(tasks[pid]).flat().length} Aufgaben für unbekannten Ort ${pid}`);
for (const k of Object.keys(WO)) if (!/^wk_(wi|fr|so|he)(0[1-9]|1[0-3])$/.test(k)) E(`C.wochen.${k}: Schlüssel passt nicht zu wk_<sz><nn>`);

for (const sz of Object.keys(fehlend)) {
  const f = fehlend[sz];
  const line = `${Z[sz][1]}: ${13 - f.length} von 13 Wochen vorhanden` + (f.length ? `, es fehlen Woche ${f.join(', ')}` : '');
  if (f.length && streng) E(line); else if (f.length) H(line); else console.log(line + '.');
}
if (hints.length) console.log('\nHinweise (' + hints.length + '):\n  ' + hints.join('\n  '));
console.log(`\n${ganz} Wochenblätter ohne Beanstandung, ${aufgaben} Aufgaben auf Wochenorten.`);
if (errors.length) { console.log('\nFEHLER (' + errors.length + '):\n  ' + errors.join('\n  ')); process.exit(1); }
console.log('Wochenblätter: keine Fehler.');
