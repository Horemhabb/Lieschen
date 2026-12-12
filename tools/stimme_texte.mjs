// Sammelt die festen Sätze, die Carlotta (ElevenLabs) aufnehmen soll, und zählt die Zeichen.
// Aufruf: node tools/stimme_texte.mjs [--json]  → Liste {key, text}
import fs from 'fs';
import vm from 'vm';
const dir = new URL('../app/js/', import.meta.url).pathname;
const ctx = { window: {}, console, document: { addEventListener() {}, readyState: 'complete' }, navigator: {}, localStorage: { getItem() { return null; }, setItem() {} } };
ctx.window.window = ctx.window; Object.assign(ctx.window, { document: ctx.document, navigator: ctx.navigator, localStorage: ctx.localStorage });
vm.createContext(ctx);
for (const f of ['content', 'content_mehr', 'content_tal', 'syllables']) vm.runInContext(fs.readFileSync(dir + f + '.js', 'utf8'), ctx, { filename: f });
const C = ctx.window.L.content;
const key = t => String(t).replace(/\|/g, '').replace(/[„“”"]/g, '').toLowerCase().replace(/[^a-zäöüß0-9]+/g, ' ').trim();
const KERN = process.argv.includes('--kern');
const out = new Map();
const add1 = t => { if (!t || /\{name\}/.test(t)) return; t = String(t).replace(/\|/g, '').trim(); if (t.length < 2) return; const k = key(t); if (k && !out.has(k)) out.set(k, t); };
// wie ui.js: „ie“/„ei“ werden beim Sprechen als „i e“/„e i“ ausgesprochen
const add = t => { add1(t); if (t) add1(String(t).replace(/\bie\b/g, 'i e').replace(/\bei\b/g, 'e i')); };
const sentences = t => String(t).match(/[^.!?]+[.!?]+[“"]?/g) || [t];
// 1. Aufgabenstellungen und Tipps
Object.values(C.tasks).forEach(t => { add(t.say || t.text); add(t.tip); });
add('Probier es noch einmal.');
// 2. Lob und sanfte Sätze
Object.values(C.praise).forEach(l => l.forEach(add)); C.gentle.forEach(add);
// 3. Orte: Einführung
C.places.forEach(p => add(p.introSay || p.intro));
// 4. Winterverse (aus winter.js gelesen)
const w = fs.readFileSync(dir + 'winter.js', 'utf8');
const vblock = w.slice(w.indexOf('var VERSES'), w.indexOf('];', w.indexOf('var VERSES')));
for (const m of vblock.matchAll(/title:\s*'([^']+)'/g)) add(m[1] + '.');
(C.echo || []).forEach(e => { if (e.title) add(e.title + '.'); sentences(e.text).forEach(x => add(x.trim())); });
for (const m of vblock.matchAll(/lines:\s*\[([^\]]+)\]/g)) {
  const lines = [...m[1].matchAll(/'([^']+)'/g)].map(x => x[1]);
  sentences(lines.join(' ')).forEach(x => add(x.trim()));
}
if (!KERN) for (const m of w.matchAll(/'([A-ZÄÖÜ][^'<{]{14,}[.!?])'/g)) add(m[1]);
// 5. feste Hilfe-Sätze aus den Übungen (nicht im Kern-Satz)

if (!KERN) for (const f of ['exercises.js', 'exercises_tal.js', 'ui.js']) {
  const src = fs.readFileSync(dir + f, 'utf8');
  for (const m of src.matchAll(/(?:feedback|say)\('([^'+]{6,})'\s*[,)]/g)) add(m[1]);
}
// Aussprache für die Aufnahme: Wörter mit langem Vokal, die Carlotta sonst englisch/kurz spricht
// (wie „Web“ → „webb“). Gleiche Wortzahl, damit das Schneiden passt. Schlüssel bleibt der Originaltext.
const SAY = [[/\bWebstuhl/g, 'Wehbstuhl'], [/\bTon\b/g, 'Tohn'], [/\bTunwort/g, 'Tuhnwort'],
  [/\bSchaf\b/g, 'Schaaf'], [/\bSchal\b/g, 'Schaal'], [/\bWeb\b/g, 'Wehb']];
const sayOf = t => SAY.reduce((a, [r, v]) => a.replace(r, v), t);
const list = [...out].map(([k, text]) => sayOf(text) === text ? { key: k, text } : { key: k, text, say: sayOf(text) });
if (process.argv.includes('--json')) console.log(JSON.stringify(list, null, 1));
else { console.log(list.length + ' Sätze, ' + list.reduce((a, b) => a + b.text.length, 0) + ' Zeichen'); }
