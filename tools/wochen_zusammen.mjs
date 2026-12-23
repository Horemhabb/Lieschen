// Baut app/js/wochen_<jahreszeit>.js aus den Teilen in tools/wochen_teile/ zusammen.
// Teile: <jahreszeit>_00_basis.js und wk_<sz><nn>.js (je eine Woche, eigene IIFE). Reihenfolge: Basis, dann Wochen.
import fs from 'node:fs'; import path from 'node:path';
const dir = new URL('./wochen_teile/', import.meta.url).pathname;
const app = new URL('../app/js/', import.meta.url).pathname;
const SZ = { winter: 'wi', fruehling: 'fr', sommer: 'so', herbst: 'he' };
for (const [s, k] of Object.entries(SZ)) {
  const files = fs.readdirSync(dir).filter(f => f === s + '_00_basis.js' || new RegExp('^wk_' + k + '\\d\\d\\.js$').test(f)).sort();
  const out = '/* Wocheninhalte ' + s + ' – zusammengesetzt aus tools/wochen_teile/ (node tools/wochen_zusammen.mjs) */\n' +
    files.map(f => '/* ---- ' + f + ' ---- */\n' + fs.readFileSync(path.join(dir, f), 'utf8').trim() + '\n').join('\n');
  const tmp = path.join(app, '.wochen_' + s + '.' + process.pid + '.tmp');
  fs.writeFileSync(tmp, out); fs.renameSync(tmp, path.join(app, 'wochen_' + s + '.js'));
  console.log(s + ': ' + files.length + ' Teile');
}
