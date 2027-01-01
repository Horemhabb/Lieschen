// Prüft die Inhalte der Tagespost (docs/TAGESPOST.md).
// Aufruf: node tools/pruefe_post.mjs [datei.js …] [--alles] [--silben]
//   ohne Datei: alle app/js/post_*.js; --alles verlangt zusätzlich alle 52 Wochen, 8 Zwischentage und 160 Fächer;
//   --silben listet Wörter, deren Silbentrennung verdächtig aussieht.
import fs from 'fs';
import vm from 'vm';
import path from 'path';
import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const js = path.join(here, '..', 'app', 'js');
const args = process.argv.slice(2);
const ALLES = args.includes('--alles'), SILBEN = args.includes('--silben');
let files = args.filter(a => !a.startsWith('--')).map(a => path.resolve(a));
if (!files.length) files = fs.readdirSync(js).filter(f => /^post_[a-z0-9_]+\.js$/.test(f)).sort().map(f => path.join(js, f));

const ctx = { console };
ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(js, 'syllables.js'), 'utf8'), ctx, { filename: 'syllables.js' });
const errors = [], warns = [];
for (const f of files) {
  try { vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f }); }
  catch (e) { errors.push(`${path.basename(f)}: lädt nicht: ${e.message}`); }
}
const L = ctx.L || {}, P = L.post || {};
const E = m => errors.push(m), W = m => warns.push(m);

const LEUTE = ['emil', 'hanne', 'anselm', 'gesa', 'jost', 'agathe', 'jakob', 'grete', 'till', 'konrad', 'ida', 'rosa'];
const SPIELE = ['diktat', 'schild', 'geheim', 'satzbau', 'zunge', 'theater', 'wuerfel'];
const ZEITEN = { wi: 'winter', fr: 'fruehling', so: 'sommer', he: 'herbst' };
const EMOJI = new Set(fs.readFileSync(path.join(here, 'emoji_erlaubt.txt'), 'utf8').trim().split(/\s+/));
const GEFAHR = /\b(Ufer|Steg|Teich|See|Bach|Fluss|Weiher|Lagerfeuer|Feuer|Flamme|Kerze|Teelicht|Streichh\w*|Herd|dunkel|Dunkelheit)\b/;

const str = v => typeof v === 'string' && v.trim().length > 0;
const words = t => String(t).replace(/\{name\}/g, 'Frieda').split(/\s+/).filter(w => /[A-Za-zÄÖÜäöüß]/.test(w));
const sentences = t => String(t).match(/[^.!?]+[.!?]+[“"]?/g) || [String(t)];
const norm = s => String(s).toLowerCase().replace(/[^a-zäöüß ]/g, ' ').replace(/\s+/g, ' ').trim();
const seenWords = new Map();
function text(where, t, o = {}) {
  if (!str(t)) { E(`${where}: Text fehlt`); return; }
  if (/[<>]/.test(t)) E(`${where}: < oder > im Text`);
  if (/\|/.test(t)) E(`${where}: Zeichen | im Text`);
  const brace = t.replace(/\{name\}/g, '');
  if (/[{}]/.test(brace)) E(`${where}: unbekannter Platzhalter (nur {name} ist erlaubt)`);
  if (/\s{2,}/.test(t) || t !== t.trim()) W(`${where}: doppelte oder überflüssige Leerzeichen`);
  if (/\b(Montag|Dienstag|Mittwoch|Donnerstag|Freitag|Samstag|Sonntag)s?\b/.test(t) && !o.tage) W(`${where}: nennt einen Wochentag`);
  const n = words(t).length;
  if (o.min && n < o.min) (n < o.min * 0.85 ? E : W)(`${where}: nur ${n} Wörter (mindestens ${o.min})`);
  if (o.max && n > o.max) (n > o.max * 1.1 ? E : W)(`${where}: ${n} Wörter (höchstens ${o.max})`);
  if (o.satz) sentences(t).forEach(s => { const k = words(s).length; if (k > o.satz + 2) E(`${where}: Satz mit ${k} Wörtern: „${s.trim().slice(0, 60)}…“`); else if (k > o.satz) W(`${where}: Satz mit ${k} Wörtern: „${s.trim().slice(0, 50)}…“`); });
  (t.match(/[A-Za-zÄÖÜäöüß]{5,}/g) || []).forEach(w => { if (!seenWords.has(w)) seenWords.set(w, where); });
}
function frageOpts(where, f) {
  if (!f || typeof f !== 'object') { E(`${where}: frage fehlt`); return; }
  text(where + '.q', f.q); if (str(f.q) && !/\?$/.test(f.q.trim())) E(`${where}.q: endet nicht mit ?`);
  if (!Array.isArray(f.opts) || f.opts.length !== 3 || !f.opts.every(str)) { E(`${where}.opts: genau drei Antworten`); return; }
  if (new Set(f.opts.map(norm)).size !== 3) E(`${where}.opts: Antworten doppelt`);
  f.opts.forEach((o, i) => { text(`${where}.opts[${i}]`, o); if (words(o).length > 5) W(`${where}.opts[${i}]: lange Antwort`); });
  if (!Number.isInteger(f.ok) || f.ok < 0 || f.ok > 2) E(`${where}.ok: muss 0, 1 oder 2 sein`);
}
function emoji(where, e) { if (!str(e) || !EMOJI.has(e)) E(`${where}: Emoji „${e}“ steht nicht in tools/emoji_erlaubt.txt`); }

const CHECK = {
  diktat(w, s) {
    if (!Array.isArray(s.woerter) || s.woerter.length !== 4) E(`${w}: woerter – genau vier`);
    else s.woerter.forEach((x, i) => { if (!str(x) || !/^[A-Za-zÄÖÜäöüß]{3,9}$/.test(x)) E(`${w}.woerter[${i}]: „${x}“ – ein Wort mit 3–9 Buchstaben`); });
    text(w + '.satz', s.satz); const n = str(s.satz) ? words(s.satz).length : 0;
    if (n < 3 || n > 6) E(`${w}.satz: ${n} Wörter (3–6)`);
    if (str(s.satz) && !/^[A-ZÄÖÜ]/.test(s.satz)) E(`${w}.satz: beginnt nicht groß`);
    if (str(s.satz) && !/[.!?]$/.test(s.satz)) E(`${w}.satz: Satzzeichen am Ende fehlt`);
    if (str(s.satz) && /[,;:„“"]/.test(s.satz)) E(`${w}.satz: nur Buchstaben und ein Satzzeichen am Ende`);
  },
  schild(w, s) {
    if (!LEUTE.includes(s.wer)) E(`${w}.wer: unbekannt`);
    text(w + '.anlass', s.anlass);
    if (!Array.isArray(s.texte) || s.texte.length !== 2) { E(`${w}.texte: genau zwei`); return; }
    s.texte.forEach((t, i) => { if (!str(t) || t.length > 22 || !/^[A-Za-zÄÖÜäöüß ]+$/.test(t) || words(t).length < 2 || words(t).length > 4) E(`${w}.texte[${i}]: „${t}“ – 2–4 Wörter, höchstens 22 Zeichen, nur Buchstaben`); });
  },
  geheim(w, s) {
    if (s.von !== undefined && !LEUTE.includes(s.von)) E(`${w}.von: unbekannt`);
    const b = s.botschaft;
    if (!str(b) || !/^[A-ZÄÖÜ]+( [A-ZÄÖÜ]+){1,3}$/.test(b)) { E(`${w}.botschaft: „${b}“ – 2–4 Wörter in GROSSBUCHSTABEN (A–Z, Ä, Ö, Ü)`); return; }
    const n = b.replace(/ /g, '').length; if (n < 8 || n > 18) E(`${w}.botschaft: ${n} Buchstaben (8–18)`);
  },
  satzbau(w, s) {
    ['wer', 'tut', 'wo'].forEach(k => {
      if (!Array.isArray(s[k]) || s[k].length !== 4 || !s[k].every(str)) { E(`${w}.${k}: genau vier Einträge`); return; }
      s[k].forEach((t, i) => { text(`${w}.${k}[${i}]`, t); if (/[.!?,]/.test(t)) E(`${w}.${k}[${i}]: ohne Satzzeichen`); });
      if (new Set(s[k]).size !== 4) E(`${w}.${k}: Einträge doppelt`);
    });
    (s.wer || []).forEach((t, i) => { if (str(t) && !/^[A-ZÄÖÜ]/.test(t)) E(`${w}.wer[${i}]: beginnt nicht groß`); });
    (s.tut || []).forEach((t, i) => { if (str(t) && !/^[a-zäöü]/.test(t)) E(`${w}.tut[${i}]: beginnt nicht klein`); });
    (s.wo || []).forEach((t, i) => { if (str(t) && !/^[a-zäöü]/.test(t)) E(`${w}.wo[${i}]: beginnt nicht klein`); });
  },
  zunge(w, s) {
    if (!Array.isArray(s.verse) || s.verse.length !== 2) { E(`${w}.verse: genau zwei`); return; }
    s.verse.forEach((t, i) => { text(`${w}.verse[${i}]`, t); const n = str(t) ? words(t).length : 0; if (n < 4 || n > 12) E(`${w}.verse[${i}]: ${n} Wörter (4–10)`); });
  },
  theater(w, s) {
    text(w + '.titel', s.titel);
    if (!Array.isArray(s.rollen) || s.rollen.length !== 2 || !s.rollen.every(str)) E(`${w}.rollen: genau zwei`);
    const z = s.zeilen;
    if (!Array.isArray(z) || z.length < 6 || z.length > 10) { E(`${w}.zeilen: 6–10 Zeilen`); return; }
    z.forEach((x, i) => {
      if (!Array.isArray(x) || x.length !== 2 || (x[0] !== 0 && x[0] !== 1)) { E(`${w}.zeilen[${i}]: Form [0|1, 'Text']`); return; }
      if (x[0] !== i % 2) E(`${w}.zeilen[${i}]: Rollen wechseln sich ab, beginnend mit 0`);
      text(`${w}.zeilen[${i}]`, x[1]); const n = str(x[1]) ? words(x[1]).length : 0; if (n > 12) E(`${w}.zeilen[${i}]: ${n} Wörter (höchstens 10)`); else if (n > 10) W(`${w}.zeilen[${i}]: ${n} Wörter`);
    });
  },
  wuerfel(w, s) {
    ['wer', 'wo', 'ding'].forEach(k => {
      if (!Array.isArray(s[k]) || s[k].length !== 6) { E(`${w}.${k}: genau sechs`); return; }
      s[k].forEach((x, i) => { if (!x || typeof x !== 'object') { E(`${w}.${k}[${i}]: Form { e, t }`); return; } emoji(`${w}.${k}[${i}].e`, x.e); text(`${w}.${k}[${i}].t`, x.t); });
      if (new Set(s[k].map(x => x && x.t)).size !== 6) E(`${w}.${k}: Einträge doppelt`);
    });
    (s.ding || []).forEach((x, i) => { if (x && str(x.t) && !/^(ein|eine|einen) /.test(x.t)) W(`${w}.ding[${i}]: „${x.t}“ beginnt nicht mit ein/eine/einen`); });
  },
  minibuch(w, s) {
    text(w + '.title', s.title);
    if (s.e !== undefined) emoji(w + '.e', s.e);
    if (!Array.isArray(s.pages) || s.pages.length < 3 || s.pages.length > 4) { E(`${w}.pages: 3–4 Seiten`); return; }
    s.pages.forEach((p, i) => { text(`${w}.pages[${i}]`, p, { satz: 14 }); if (str(p) && sentences(p).length > 3) W(`${w}.pages[${i}]: mehr als drei Sätze`); });
    frageOpts(w + '.q', s.q);
  },
  raetsel(w, s) {
    if (!Array.isArray(s.lines) || s.lines.length < 2 || s.lines.length > 4) E(`${w}.lines: 2–4 Zeilen`);
    else s.lines.forEach((l, i) => text(`${w}.lines[${i}]`, l));
    if (!Array.isArray(s.opts) || s.opts.length !== 3) { E(`${w}.opts: genau drei`); return; }
    s.opts.forEach((o, i) => { if (!o || typeof o !== 'object') { E(`${w}.opts[${i}]: Form { e, t }`); return; } emoji(`${w}.opts[${i}].e`, o.e); text(`${w}.opts[${i}].t`, o.t); });
    if (!Number.isInteger(s.ok) || s.ok < 0 || s.ok > 2) E(`${w}.ok: muss 0, 1 oder 2 sein`);
  }
};

function tag(where, t, inWeek) {
  if (!t || typeof t !== 'object') { E(`${where}: fehlt`); return null; }
  emoji(where + '.marke', t.marke);
  const b = t.brief || {};
  if (!LEUTE.includes(b.von)) E(`${where}.brief.von: „${b.von}“ unbekannt`);
  text(where + '.brief.text', b.text, { min: 35, max: 65, satz: 14, tage: false });
  text(where + '.brief.frage', b.frage);
  if (str(b.frage) && !/\?$/.test(b.frage.trim())) E(`${where}.brief.frage: endet nicht mit ?`);
  if (str(b.frage) && GEFAHR.test(b.frage)) W(`${where}.brief.frage: nennt Feuer, Wasser oder Dunkelheit`);
  if (!Array.isArray(b.wahl) || b.wahl.length !== 3 || !b.wahl.every(str)) E(`${where}.brief.wahl: genau drei Sätze`);
  else b.wahl.forEach((s, i) => { text(`${where}.brief.wahl[${i}]`, s); const n = words(s).length; if (n < 3 || n > 10) E(`${where}.brief.wahl[${i}]: ${n} Wörter (4–9)`); if (!/[.!]$/.test(s)) E(`${where}.brief.wahl[${i}]: Satzzeichen am Ende fehlt`); });
  text(where + '.brief.start', b.start);
  if (str(b.start)) { const n = words(b.start).length; if (n < 2 || n > 6) E(`${where}.brief.start: ${n} Wörter (2–5)`); if (/[.!?,]$/.test(b.start.trim())) E(`${where}.brief.start: ohne Satzzeichen am Ende`); }
  if (!Array.isArray(b.woerter) || b.woerter.length < 5 || b.woerter.length > 6 || !b.woerter.every(str)) E(`${where}.brief.woerter: 5–6 Hilfswörter`);
  else b.woerter.forEach((x, i) => { if (!/^[A-Za-zÄÖÜäöüß]+( [A-Za-zÄÖÜäöüß]+)?$/.test(x)) E(`${where}.brief.woerter[${i}]: „${x}“ – nur Buchstaben`); });
  const k = t.kapitel || {};
  text(where + '.kapitel.titel', k.titel);
  text(where + '.kapitel.text', k.text, { min: 60, max: 110, satz: 14 });
  frageOpts(where + '.kapitel.frage', k.frage);
  if (k.frage && Array.isArray(k.frage.opts) && str(k.text) && Number.isInteger(k.frage.ok) && str(k.frage.opts[k.frage.ok])) {
    const kt = norm(k.text), key = words(k.frage.opts[k.frage.ok]).map(norm).filter(x => x.length > 3);
    if (key.length && !key.some(x => kt.includes(x.slice(0, Math.max(4, x.length - 2))))) W(`${where}.kapitel.frage: richtige Antwort „${k.frage.opts[k.frage.ok]}“ kommt im Text nicht vor`);
  }
  const s = t.spiel || {};
  if (!SPIELE.includes(s.typ)) { E(`${where}.spiel.typ: „${s.typ}“ unbekannt`); return null; }
  CHECK[s.typ](where + '.spiel', s);
  return { typ: s.typ, von: b.von, marke: t.marke };
}

let nWochen = 0, nTage = 0;
Object.keys(P.wochen || {}).sort().forEach(id => {
  const m = /^wk_(wi|fr|so|he)(0[1-9]|1[0-3])$/.exec(id);
  if (!m) { E(`${id}: unbekannte Wochen-id`); return; }
  const w = P.wochen[id]; nWochen++;
  text(id + '.serie', w && w.serie);
  if (!w || !Array.isArray(w.tage) || w.tage.length !== 7) { E(`${id}: genau sieben Tage (sind ${w && w.tage ? w.tage.length : 0})`); return; }
  const info = w.tage.map((t, i) => tag(`${id}[${i}]`, t)).filter(Boolean); nTage += w.tage.length;
  const typen = info.map(x => x.typ).sort().join(',');
  if (info.length === 7 && typen !== SPIELE.slice().sort().join(',')) E(`${id}: jede Spielform genau einmal (ist: ${info.map(x => x.typ).join(', ')})`);
  if (new Set(info.map(x => x.von)).size < 5) E(`${id}: mindestens fünf verschiedene Absender (sind ${new Set(info.map(x => x.von)).size})`);
  if (new Set(info.map(x => x.marke)).size < 7) E(`${id}: sieben verschiedene Briefmarken`);
  const ok = w.tage.map(t => t && t.kapitel && t.kapitel.frage && t.kapitel.frage.ok);
  if (new Set(ok).size === 1) W(`${id}: die richtige Antwort steht in allen Kapiteln an derselben Stelle`);
});
let nZw = 0;
Object.keys(P.zwischen || {}).forEach(z => {
  if (!Object.values(ZEITEN).includes(z)) { E(`zwischen.${z}: unbekannte Jahreszeit`); return; }
  const list = P.zwischen[z];
  if (!Array.isArray(list) || list.length !== 2) { E(`zwischen.${z}: genau zwei Tage`); return; }
  list.forEach((t, i) => { tag(`zwischen.${z}[${i}]`, t); nZw++; });
});
const ids = new Set(), je = {};
(P.schatz || []).forEach((x, i) => {
  const w = `schatz[${x && x.id ? x.id : i}]`;
  if (!x || typeof x !== 'object') { E(`${w}: fehlt`); return; }
  const m = /^sk_(wi|fr|so|he)(\d\d)$/.exec(x.id || '');
  if (!m) E(`${w}: id wie sk_wi01`); else if (x.zeit !== ZEITEN[m[1]]) E(`${w}: zeit passt nicht zur id`);
  if (ids.has(x.id)) E(`${w}: id doppelt`); ids.add(x.id);
  if (!['minibuch', 'raetsel', 'theater', 'zunge', 'geheim'].includes(x.typ)) { E(`${w}.typ: „${x.typ}“ unbekannt`); return; }
  CHECK[x.typ](w, x);
  je[x.zeit] = je[x.zeit] || {}; je[x.zeit][x.typ] = (je[x.zeit][x.typ] || 0) + 1;
});
if (ALLES) {
  for (const k of Object.keys(ZEITEN)) for (let n = 1; n <= 13; n++) { const id = `wk_${k}${String(n).padStart(2, '0')}`; if (!(P.wochen || {})[id]) E(`${id}: Woche fehlt`); }
  for (const z of Object.values(ZEITEN)) {
    if (!(P.zwischen || {})[z]) E(`zwischen.${z}: fehlt`);
    const c = je[z] || {}, soll = { minibuch: 12, raetsel: 10, theater: 6, zunge: 6, geheim: 6 };
    for (const t of Object.keys(soll)) if ((c[t] || 0) !== soll[t]) E(`schatz ${z}: ${c[t] || 0} × ${t} (soll ${soll[t]})`);
  }
}
if (SILBEN) {
  const bad = [];
  for (const [w] of seenWords) {
    const s = L.syl.split(w).join('-');
    if (/(^|-)[^aeiouäöüyAEIOUÄÖÜY-]+(-|$)/.test(s) || /[bdfgkptz]-[lr]/.test(s) || /[^-]s-ch/.test(s) || /-[^aeiouäöüy-]{3,}[aeiouäöü]/.test(s) && !/-(sch|str|spr|pfl|schw|schl|schm|schn|schr)/.test(s)) bad.push(s);
  }
  console.log(`Silben: ${bad.length} verdächtig von ${seenWords.size} Wörtern\n` + bad.sort().join('  '));
}
errors.forEach(e => console.log('FEHLER: ' + e));
warns.slice(0, 60).forEach(w => console.log('Hinweis: ' + w)); if (warns.length > 60) console.log(`… ${warns.length - 60} weitere Hinweise`);
console.log(`Tagespost: ${nWochen} Wochen (${nTage} Tage), ${nZw} Zwischentage, ${(P.schatz || []).length} Fächer · ${errors.length} Fehler, ${warns.length} Hinweise`);
process.exit(errors.length ? 1 : 0);
