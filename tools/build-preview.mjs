// Baut aus app/ eine einzelne HTML-Datei für die Vorschau als Claude-Artifact.
// Aufruf: node tools/build-preview.mjs  →  dist/lieschen-vorschau.html
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const app = join(root, 'app');
const html = readFileSync(join(app, 'index.html'), 'utf8');

let css = readFileSync(join(app, 'css/app.css'), 'utf8');
css = css.replace(/url\(\.\.\/fonts\/([^)]+)\)/g, (_, f) =>
  `url(data:font/woff2;base64,${readFileSync(join(app, 'fonts', f)).toString('base64')})`);

const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
const js = scripts.map(src => `<script>\n/* ${src} */\n${readFileSync(join(app, src), 'utf8').replace(/<\/script/gi, '<\\/script')}\n</script>`).join('\n');
const body = html.slice(html.indexOf('<body>') + 6, html.indexOf('<script'));

const out = `<title>Lieschen</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>
${css}
</style>
${body.trim()}
${js}
`;
mkdirSync(join(root, 'dist'), { recursive: true });
writeFileSync(join(root, 'dist/lieschen-vorschau.html'), out);
console.log('dist/lieschen-vorschau.html', Math.round(out.length / 1024) + ' KB');
