// Prüft die Inhalte der zehn Handwerksspiele (docs/HANDWERKSSPIELE.md).
// node tools/pruefe_zunft.mjs [datei.js …] [--soll 15] – ohne Dateien: app/js/zunft_*.js
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), js = f => path.join(root, 'app/js', f);
const argv = process.argv.slice(2), si = argv.indexOf('--soll'), soll = si >= 0 ? +argv.splice(si, 2)[1] : 0;
const files = argv.length ? argv : fs.readdirSync(path.join(root, 'app/js')).filter(f => /^zunft_/.test(f)).map(js);
const ctx = { console }; ctx.window = ctx; ctx.L = { content: {}, ex: { util: { esc: s => s } } }; vm.createContext(ctx);
const run = f => vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
run(js('syllables.js')); files.forEach(run); run(js('exercises_zunft.js'));
const { content: C, zunft: Z, syl } = ctx.L, err = [], warn = [];
const E = m => err.push(m), W = m => warn.push(m);
const erlaubt = new Set(fs.readFileSync(path.join(root, 'tools/emoji_erlaubt.txt'), 'utf8').split(/\s+/).map(e => e.replace(/\uFE0F/g, '')));
const WORTE = { ernte: [14, 20, 30], weben: [22, 30, 40] };
const KL = { rot: /\brot/i, blau: /\bblau/i, gelb: /\bgelb/i, 'grün': /\bgrün/i, 'weiß': /\bweiß/i, braun: /\bbraun/i, orange: /\borange/i, lila: /\blila/i, rosa: /\brosa/i, grau: /\bgrau/i };
const texte = new Map();
for (const t of Z.types) {
  const ids = new Set(), n = [0, 0, 0];
  for (const x of C[t]) {
    const w = `${t}[${x && x.id}]`;
    if (!Z.gut(t, x)) { E(`${w}: Form stimmt nicht`); continue; }
    if (!/^[a-z0-9]{1,8}$/.test(x.id)) E(`${w}: id nur a–z und 0–9, höchstens 8 Zeichen`);
    if (ids.has(x.id)) E(`${w}: id doppelt`); ids.add(x.id);
    if (![1, 2, 3].includes(x.lvl)) E(`${w}: lvl`); else n[x.lvl - 1]++;
    (function geh(v, k) {
      if (typeof v === 'string') {
        if (/[<>{}]/.test(v)) E(`${w}: verbotenes Zeichen in „${v}“`);
        if (/["']/.test(v)) E(`${w}: gerade Anführungszeichen in „${v}“`);
        if (k === 'e' && !erlaubt.has(v.replace(/\uFE0F/g, ''))) E(`${w}: Emoji ${v} nicht erlaubt`);
        if (k !== 'e' && /\p{Extended_Pictographic}/u.test(v)) E(`${w}: Emoji im Text`);
      } else if (v && typeof v === 'object') for (const q of Object.keys(v)) geh(v[q], q === 'e' ? 'e' : Array.isArray(v) ? k : q);
    })(x, '');
    const dop = (a, was) => { const s = a.map(y => String(y).toLowerCase()); if (new Set(s).size !== s.length) E(`${w}: ${was} doppelt`); };
    const lang = (s, m) => s.split(/[.!?:]+/).forEach(z => { const c = z.trim().split(/\s+/).filter(Boolean).length; if (c > m) W(`${w}: Satz mit ${c} Wörtern: „${z.trim()}“`); });
    const max = [9, 11, 14][x.lvl - 1];
    if (t === 'nest') { dop(x.words, 'Wort'); x.words.forEach(s => { const a = syl.split(s.replace(/\|/g, '')); if (Array.isArray(a) && a.length !== s.split('|').length) W(`${w}: Silben ${s} – Trenner sagt ${a.join('|')}`); }); }
    if (t === 'scherben') { dop(x.words.map(s => s.w), 'Wort'); dop(x.words.map(s => s.e), 'Bild'); }
    if (t === 'ernte') { lang(x.text, max); dop(x.things.map(d => d.e), 'Bild'); const c = x.text.split(/\s+/).length; if (c > WORTE.ernte[x.lvl - 1]) W(`${w}: ${c} Wörter`); }
    if (t === 'muehlrad') { dop(x.echt.concat(x.quatsch), 'Wort'); x.echt.concat(x.quatsch).forEach(s => { if (!s.endsWith(x.ende)) E(`${w}: ${s} endet nicht auf ${x.ende}`); }); }
    if (t === 'bauplan') { x.plan.forEach(p => lang(p.s, max)); dop(x.teile.map(d => d.e), 'Bild'); x.plan.forEach(p => { if (!p.s.toLowerCase().includes(x.teile[p.t].t.toLowerCase())) W(`${w}: „${x.teile[p.t].t}“ steht nicht in „${p.s}“`); }); }
    if (t === 'faehrte') { x.hin.forEach(h => lang(h.s, max)); dop(x.wer.map(d => d.e), 'Bild'); }
    if (t === 'mehrzahl') { dop(x.no, 'falsche Form'); if (!/^[A-ZÄÖÜ][a-zäöüß]+$/.test(x.viele)) E(`${w}: viele „${x.viele}“`); if (!/^eine? /.test(x.ein)) E(`${w}: ein „${x.ein}“`); }
    if (t === 'weben') { lang(x.text, max); const c = x.text.split(/\s+/).length; if (c > WORTE.weben[x.lvl - 1]) W(`${w}: ${c} Wörter`); x.muster.forEach(f => { if (!KL[f].test(x.text)) E(`${w}: Farbe ${f} steht nicht im Text`); }); Object.keys(KL).forEach(f => { if (KL[f].test(x.text) && !x.muster.includes(f)) W(`${w}: ${f} steht im Text, aber nicht im Muster`); }); }
    if (t === 'flechten') { x.paare.forEach(p => { lang(p.join(' '), max + 2); if (!/[.!?]$/.test(p[1])) E(`${w}: Satzende fehlt: ${p[1]}`); }); dop(x.paare.map(p => p[0]), 'Anfang'); dop(x.paare.map(p => p[1]), 'Ende'); }
    if (t === 'wabe') { dop(x.woerter.map(s => s.w).concat(x.auch || []), 'Wort'); const u = new Set(x.woerter.map(s => s.w).join('')); x.buch.forEach(b => { if (!u.has(b)) W(`${w}: Buchstabe ${b} wird nie gebraucht`); }); x.woerter.forEach(s => lang(s.h, max)); }
    const k = t + JSON.stringify(Object.assign({}, x, { id: 0, lvl: 0 })); if (texte.has(k)) E(`${w}: gleich wie ${texte.get(k)}`); texte.set(k, w);
  }
  if (C[t].length) console.log(`${t}: ${C[t].length} (${n.join('/')})`);
  if (soll && C[t].length) n.forEach((c, i) => { if (c < soll) E(`${t}: Stufe ${i + 1} hat nur ${c} von ${soll}`); });
}
warn.forEach(w => console.log('Hinweis: ' + w)); err.forEach(e => console.log('FEHLER: ' + e));
console.log(`${err.length} Fehler, ${warn.length} Hinweise`); process.exit(err.length ? 1 : 0);
