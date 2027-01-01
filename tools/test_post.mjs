// Prüft die Tagespost (docs/TAGESPOST.md) im Browser.
// Aufruf: (cd app && python3 -m http.server 8377) & node tools/test_post.mjs [teil …]
//   BASE=http://localhost:8377/  OUT=/tmp/post (Bildschirmfotos)  Teile: logik fluss spiele kiste alt klein
// logik:  jeder Tag eines Jahres hat ein spielbares Päckchen (soweit Inhalte da sind); alle Fächer sind spielbar
// fluss:  Startseite → Vorstellung → Brief → Antwort auf der Lieschen-Tastatur → Kapitel → Spiel → Briefmarke,
//         Schlüssel, Schatzkiste, Mappe, Buch, Elternbereich; der Stand übersteht ein Neuladen
// spiele: alle sieben Spiele auf allen drei Stufen, mit Fehlversuch und allen Hilfen
// kiste:  alle Fächer einer Jahreszeit öffnen und durchspielen
// alt:    ein alter Spielstand ohne Post bleibt unverändert; Post lässt sich abschalten
// klein:  nichts ragt am Handy (320 und 390 breit) seitlich hinaus
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch (e) { playwright = require(require.resolve('playwright', { paths: [process.env.NODE_PATH || '/opt/node-tools/node_modules', '/usr/lib/node_modules', '/usr/local/lib/node_modules'] })); }
const { chromium } = playwright;
const BASE = process.env.BASE || 'http://localhost:8377/';
const OUT = process.env.OUT || '/tmp/post';
fs.mkdirSync(OUT, { recursive: true });
const want = process.argv.slice(2).filter(a => !a.startsWith('--'));
const run = t => !want.length || want.includes(t);
const errs = [], notes = [];
// Speicherform eines Monats: 31 Ziffern, am Tag `tag` steht `z` (1 Brief, 2 Kapitel, 4 Spiel)
const M = (tag, z) => '0'.repeat(tag - 1) + z + '0'.repeat(31 - tag);
const E = m => { errs.push(m); console.log('FEHLER ' + m); };
const harmless = t => /Failed to load resource.*404|Service Worker registration blocked|net::ERR_/.test(t);
function watch(page, tag) {
  page.on('pageerror', e => E(`${tag}: Seitenfehler: ${e.message}`));
  page.on('console', m => { if ((m.type() === 'error' || m.type() === 'warning') && !harmless(m.text())) E(`${tag}: Konsole (${m.type()}): ${m.text()}`); });
}
const ready = page => page.waitForFunction(() => window.L && L.ui && L.post && document.querySelector('#app > .screen'), null, { timeout: 20000 });
async function open(page, datum) { await page.goto(BASE + (datum ? '?datum=' + datum : '')); await ready(page); }
async function seed(page, o = {}) {
  await page.evaluate(o => {
    const s = L.store.get();
    s.companion = { kind: 'huhn', color: null, name: 'Mimi' };
    s.settings.autoRead = false; s.settings.sounds = false;
    if (o.post) { s.ext = s.ext || {}; s.ext.post = Object.assign({ v: 1, intro: true, du: 'Lotte', lvl: 2, m: {}, faecher: [], s0: 0 }, o.post); }
    L.store.save();
  }, o);
}
async function fresh(browser, datum, o, vp) {
  const ctx = await browser.newContext({ viewport: vp || { width: 390, height: 844 }, serviceWorkers: 'block' });
  // Protokoll für die Fehlersuche: jeder Klick und jeder Wechsel des Bildschirms
  await ctx.addInitScript(() => {
    window.__log = [];
    const t0 = Date.now(), add = m => { window.__log.push((Date.now() - t0) + ' ' + m); if (window.__log.length > 60) window.__log.shift(); };
    document.addEventListener('click', e => add('klick ' + (e.target.closest('button') || e.target).className), true);
    document.addEventListener('DOMContentLoaded', () => {
      const app = document.getElementById('app'); if (!app) return;
      new MutationObserver(() => { const sc = app.firstElementChild; add('bild ' + (sc ? sc.className : '–')); }).observe(app, { childList: true });
    });
  });
  const page = await ctx.newPage(); watch(page, o && o.tag || 'Seite');
  await open(page, datum); await seed(page, o); await open(page, datum);
  return { ctx, page };
}
const shot = (page, name) => page.screenshot({ path: `${OUT}/${name}.png`, fullPage: true });
// Tippt einen Text auf der Lieschen-Tastatur der Seite (in der Tastatur `sel`)
async function tippe(page, text, sel = '.lt') {
  await page.evaluate(([text, sel]) => {
    const lt = [...document.querySelectorAll(sel)].filter(x => x.offsetParent !== null && !x.classList.contains('lt-zu')).pop();
    if (!lt) throw new Error('keine Tastatur ' + sel);
    const key = z => { const b = [...lt.querySelectorAll('.lt-t')].find(b => b.dataset.z === z); if (!b) throw new Error('Taste fehlt: ' + z); b.click(); };
    for (const ch of text) {
      if (ch === ' ') { key(' '); continue; }
      if (/[.,!?ß]/.test(ch)) { key(ch); continue; }
      const klein = ch.toLowerCase(), gross = ch !== klein, hatShift = !!lt.querySelector('.lt-shift');
      if (hatShift && gross !== lt.classList.contains('lt-shift-an')) key('⇧');
      key(klein);
    }
  }, [text, sel]);
}
const overflow = page => page.evaluate(() => {
  const w = document.documentElement.clientWidth, bad = [];
  if (document.documentElement.scrollWidth > w + 1) bad.push('Seite ist ' + document.documentElement.scrollWidth + ' breit');
  document.querySelectorAll('#app *, .modal-back *').forEach(el => {
    if (el.offsetParent === null) return;
    const r = el.getBoundingClientRect();
    if (r.width > 0 && (r.right > w + 1.5 || r.left < -1.5)) bad.push((el.className && String(el.className).slice(0, 40) || el.tagName) + ' ' + Math.round(r.left) + '–' + Math.round(r.right));
  });
  return bad.slice(0, 6);
});
// Löst die Aufgabe, die gerade in der Runde steht. o.fehler: erst einen Fehlversuch machen; o.hilfe: alle Tipps ansehen.
async function loese(page, o = {}) {
  const info = await page.evaluate(() => { const R = L.ui._round(); return R ? { t: R.task.item._t, item: R.task.item, i: R.i, n: R.items.length, lv: R.level } : null; });
  if (!info) throw new Error('keine Runde');
  const it = info.item, stage = '.stage';
  const help = async () => { if (o.hilfe) for (let k = 0; k < 3; k++) { await page.click('.round-foot .help').catch(() => {}); await page.waitForTimeout(30); } };
  const schreibSatz = async soll => {
    const ws = soll.split(' ');
    for (let k = 0; k < ws.length; k++) {
      if (o.fehler && k === 0) { await tippe(page, ws[0].toLowerCase() === ws[0] ? ws[0].toUpperCase().slice(0, 1) + 'x' : ws[0].toLowerCase()); await tippe(page, ' '); await page.evaluate(() => { const lt = document.querySelector('.stage .lt'); for (let i = 0; i < 30; i++) lt.querySelector('.lt-weg').click(); }); }
      await tippe(page, ws[k]);
      if (k < ws.length - 1) await tippe(page, ' ');
    }
  };
  if (info.t === 'diktat') {
    if (info.lv > 1) await page.click(stage + ' .po-gemerkt');
    await help();
    if (it.w) {
      if (o.fehler) {
        await page.evaluate(() => { const st = [...document.querySelectorAll('.stage .po-stein')].reverse(); for (const s of st) { if (!document.querySelector('.stage .po-platz:not(.po-voll)')) break; s.click(); } });
        await page.waitForTimeout(1000);
      }
      await page.evaluate(w => {
        const platz = [...document.querySelectorAll('.stage .po-platz')];
        [...w].forEach((c, i) => {
          if (platz[i].classList.contains('po-fest')) return;
          if (platz[i].classList.contains('po-voll')) platz[i].click();
        });
        [...w].forEach((c, i) => {
          if (platz[i].classList.contains('po-fest') || platz[i].classList.contains('po-voll')) return;
          // Plättchen füllen immer den ersten freien Platz: der Reihe nach legen
          const s = [...document.querySelectorAll('.stage .po-stein')].find(s => !s.disabled && s.textContent === c);
          if (!s) throw new Error('Plättchen fehlt: ' + c + ' in ' + w);
          s.click();
        });
      }, it.w);
    } else await schreibSatz(it.satz);
  } else if (info.t === 'schild') { await help(); await schreibSatz(it.text); }
  else if (info.t === 'geheim') {
    if (o.fehler) await tippe(page, it.botschaft.replace(/ /g, '').slice(-1) === 'X' ? 'Y' : 'X');
    await help();
    for (let k = 0; k < 60; k++) {
      const c = await page.evaluate(() => { const b = document.querySelector('.stage .po-gz.po-jetzt'); return b ? b.dataset.c : null; });
      if (!c) break;
      await tippe(page, c);
    }
  } else if (info.t === 'satzbau') {
    await help();
    if (o.fehler) await page.click(stage + ' .po-zufall');
    else for (const k of ['wer', 'tut', 'wo']) await page.click(`${stage} .po-rad[data-k="${k}"] .po-karte:nth-child(${1 + (info.i + k.length) % 4})`);
    await page.click(stage + ' .po-nehmen');
    const s = await page.evaluate(() => document.querySelector('.stage').innerText && L.ui._round().task.api.stage._satz);
    await help();
    await schreibSatz(s);
  } else if (info.t === 'zunge') {
    await help();
    for (let k = 0; k < 3; k++) await page.click(`${stage} .po-tempo-btn[data-i="${k}"]`);
    await page.click(`${stage} .po-wie-btn[data-r="${o.fehler ? 3 : 1}"]`);
  } else if (info.t === 'theater') {
    if (o.fehler) await page.click(stage + ' .po-th-partner [data-p="mensch"]');
    await page.click(`${stage} .po-th-rolle[data-i="${o.fehler ? 1 : 0}"]`);
    await help();
    for (let k = 0; k < 400; k++) {
      if (await page.isVisible(stage + ' .po-th-ende')) break;
      if (await page.isVisible(stage + ' .po-th-weiter')) await page.click(stage + ' .po-th-weiter'); else await page.waitForTimeout(60);
    }
    if (!(await page.isVisible(stage + ' .po-th-ende'))) throw new Error('Theater endet nicht');
    const n = await page.evaluate(() => document.querySelectorAll('.stage .po-th-z').length);
    if (n !== it.zeilen.length) throw new Error('Theater: ' + n + ' statt ' + it.zeilen.length + ' Zeilen');
    await page.click(stage + ' .po-th-fertig');
  } else if (info.t === 'wuerfel') {
    await page.click(stage + ' .po-wf-wurf');
    await page.waitForSelector(stage + ' .po-wf-erzaehlt:not([hidden])', { timeout: 6000 });
    await page.click(stage + ' .po-wf-erzaehlt');
    await help();
    if (o.fehler) { await tippe(page, 'Oh'); await page.click(stage + ' .lt-fertig'); }
    await page.click(stage + ' .lt-chip');
    await tippe(page, ' lief ein Huhn davon.');
    await page.click(stage + ' .lt-fertig');
  } else if (info.t === 'minibuch' || info.t === 'raetsel') {
    // vorhandene Formen: über die Daten lösen
    await page.evaluate(async () => {
      const st = document.querySelector('.stage'), R = L.ui._round(), it = R.task.item;
      const sleep = ms => new Promise(r => setTimeout(r, ms));
      for (let k = 0; k < 40 && !R.task.solved; k++) {
        const btns = [...st.querySelectorAll('button:not(.ear-mini):not(:disabled)')].filter(b => b.offsetParent !== null);
        if (!btns.length) { await sleep(40); continue; }
        const ok = it._t === 'minibuch' ? it.q.ok : it.ok;
        const opts = btns.filter(b => b.dataset.i !== undefined || b.classList.contains('opt') || b.classList.contains('choice') || b.classList.contains('word-card'));
        if (it._t === 'minibuch' && !st.querySelector('.mb-frage, .mb-q, [data-i]')) { btns[btns.length - 1].click(); await sleep(20); continue; }
        const b = opts.find(b => +b.dataset.i === ok) || opts[ok];
        if (b) b.click(); else btns[btns.length - 1].click();
        await sleep(30);
      }
    });
  } else throw new Error('unbekannte Form ' + info.t);
  await page.waitForFunction(i => { const R = L.ui._round(); return !R || R.task.solved || R.i !== i; }, info.i, { timeout: 8000 }).catch(() => { throw new Error(`${info.t} (${JSON.stringify(it).slice(0, 90)}) wird nicht gelöst`); });
  // nicht auf das Vorlesen warten
  await page.evaluate(i => { const R = L.ui._round(); if (R && R.i === i) document.querySelector('.round-foot .next').click(); }, info.i);
  return info;
}
async function spieleRunde(page, o) {
  const seen = [];
  for (let k = 0; k < 30; k++) {
    if (!(await page.evaluate(() => !!L.ui._round()))) break;
    seen.push((await loese(page, o)).t);
    await page.waitForTimeout(20);
  }
  if (await page.evaluate(() => !!L.ui._round())) throw new Error('Runde endet nicht');
  return seen;
}

const browser = await chromium.launch();

/* ---------------- logik ---------------- */
if (run('logik')) {
  const { ctx, page } = await fresh(browser, '2026-12-01', { tag: 'Logik', post: { start: '2026-12-01' } });
  const res = await page.evaluate(() => {
    const T = L.post._test, out = [], fehlt = {}, typen = {}; let tage = 0, da = 0;
    const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    for (let d = new Date(2026, 11, 1, 12); d <= new Date(2028, 10, 30, 12); d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1, 12)) {
      const key = iso(d), i = T.tagInfo(key); tage++;
      if (!(i.idx >= 0 && i.idx <= 8)) out.push(key + ': Tag in der Woche ' + i.idx);
      if (i.idx >= 7 && i.wk.week !== 13) out.push(key + ': Zwischentag außerhalb von Woche 13');
      if (!i.tag) { const k = i.zw ? 'zwischen.' + i.wk.season : i.wk.id; fehlt[k] = (fehlt[k] || 0) + 1; continue; }
      da++;
      const t = i.tag;
      if (!L.post.leute[t.brief.von]) out.push(key + ': Absender ' + t.brief.von);
      if (!Array.isArray(t.brief.wahl) || t.brief.wahl.length !== 3) out.push(key + ': Antwortsätze');
      const f = t.kapitel.frage; if (!f || !(f.ok >= 0 && f.ok < f.opts.length)) out.push(key + ': Kapitelfrage');
      for (const lv of [1, 2, 3]) { const it = L.ex.postItems(t.spiel, key, lv); if (!it.length) out.push(key + ': Spiel ' + t.spiel.typ + ' ergibt keine Aufgabe'); }
      typen[t.spiel.typ] = (typen[t.spiel.typ] || 0) + 1;
    }
    const fach = { n: 0, zeit: {} };
    L.post.schatz.forEach(x => { fach.n++; fach.zeit[x.zeit] = (fach.zeit[x.zeit] || 0) + 1; if (!L.ex.postItems(x, x.id, 2).length) out.push('Fach ' + x.id + ' (' + x.typ + ') ist nicht spielbar'); });
    const ids = L.post.schatz.map(x => x.id); if (new Set(ids).size !== ids.length) out.push('doppelte Fach-ids');
    return { out, fehlt, tage, da, typen, fach };
  });
  res.out.forEach(E);
  notes.push(`logik: ${res.da} von ${res.tage} Tagen haben ein Päckchen · Spiele ${JSON.stringify(res.typen)} · Fächer ${JSON.stringify(res.fach)}`);
  const fk = Object.keys(res.fehlt);
  if (fk.length) notes.push('logik: ohne Inhalt: ' + fk.map(k => k + '×' + res.fehlt[k]).join(' '));
  if (process.argv.includes('--alles') && fk.length) E('Inhalte fehlen: ' + fk.join(' '));
  await ctx.close();
}

/* ---------------- fluss ---------------- */
if (run('fluss')) {
  const DAT = '2027-01-02';
  const { ctx, page } = await fresh(browser, DAT, { tag: 'Fluss' });
  try {
  // Startseite: Emil hat Vorrang
  const home = await page.evaluate(() => ({ btn: !!document.querySelector('.po-home-wartet'), gruss: (document.querySelector('.greet-bubble') || {}).innerText || '', sug: document.querySelector('.go-sug').className }));
  if (!home.btn) E('Startseite: Knopf „Post ist da!“ fehlt');
  if (!/Emil/.test(home.gruss)) E('Startseite: Begrüßung nennt die Post nicht: ' + home.gruss);
  if (/primary/.test(home.sug)) E('Startseite: zwei Hauptknöpfe');
  await shot(page, 'fluss-01-start');
  await page.click('.po-home');
  // Vorstellung mit Namen
  await page.waitForSelector('.po-intro');
  await tippe(page, 'Lotte', '.po-intro .lt');
  await shot(page, 'fluss-02-vorstellung');
  await page.click('.po-los');
  await page.waitForSelector('.po-paeck');
  let st = await page.evaluate(() => ({ du: L.post._test.D().du, teile: document.querySelectorAll('.po-teil').length, ok: document.querySelectorAll('.po-teil.po-ok').length, emil: document.querySelector('.po-emil').innerText }));
  if (st.du !== 'Lotte') E('Name nicht gespeichert: ' + st.du);
  if (st.teile !== 3 || st.ok !== 0) E('Päckchen: ' + st.teile + ' Teile, ' + st.ok + ' erledigt');
  if (!/Lotte/.test(st.emil)) E('Emil grüßt nicht mit Namen: ' + st.emil);
  await shot(page, 'fluss-03-postfach');
  // Brief
  await page.click('.po-teil[data-t="b"]');
  await page.waitForSelector('.po-brief');
  await shot(page, 'fluss-04-brief');
  await page.click('.po-antworten');
  await page.waitForSelector('.po-antwort');
  if (await page.isEnabled('.po-senden')) E('Antwort: Abschicken ist schon am Anfang möglich');
  await page.click('.po-antwort .lt-chip');
  await tippe(page, ' und Tee.');
  await shot(page, 'fluss-05-antwort');
  const brief = await page.evaluate(() => document.querySelector('.po-bogen-t').innerText);
  if (!/und Tee\./.test(brief)) E('Antwort: Getipptes steht nicht auf dem Bogen: ' + brief);
  await page.click('.po-senden');
  await page.waitForSelector('.po-paeck', { timeout: 8000 });
  st = await page.evaluate(() => ({ t: L.post._test.bits('2027-01-02'), b: L.post._test.H().briefe, ok: document.querySelectorAll('.po-teil.po-ok').length }));
  if (st.t !== 1 || st.ok !== 1) E('Brief nicht verbucht: ' + JSON.stringify(st));
  if (st.b.length !== 1 || !/^2027-01-02\|[a-z]+\|.*und Tee\.$/.test(st.b[0])) E('Brief nicht im Heft: ' + JSON.stringify(st.b));
  // Kapitel: erst falsch, dann richtig
  await page.click('.po-teil[data-t="k"]');
  await page.waitForSelector('.po-kfrage');
  await shot(page, 'fluss-06-kapitel');
  const ok = await page.evaluate(() => L.post._test.tagInfo('2027-01-02').tag.kapitel.frage.ok);
  await page.click(`.po-kopt[data-i="${(ok + 1) % 3}"]`);
  if (await page.evaluate(() => L.post._test.bits('2027-01-02')) !== 1) E('Kapitel: falsche Antwort zählt');
  await page.click(`.po-kopt[data-i="${(ok + 2) % 3}"]`);
  if (!(await page.evaluate(() => !!document.querySelector('.chunk.po-stelle')))) notes.push('fluss: nach zwei Fehlern wurde keine Textstelle gezeigt');
  await page.click(`.po-kopt[data-i="${ok}"]`);
  await page.click('.po-kweiter');
  await page.waitForSelector('.po-paeck');
  // Spiel des Tages
  await page.click('.po-teil[data-t="s"]');
  await page.waitForSelector('.screen.round');
  await shot(page, 'fluss-07-spiel');
  const seen = await spieleRunde(page, {});
  // Belohnung
  await page.waitForSelector('.po-fest', { timeout: 8000 });
  await page.waitForTimeout(900);
  await shot(page, 'fluss-08-belohnung');
  st = await page.evaluate(() => ({ t: L.post._test.bits('2027-01-02'), keys: L.post._test.schluessel(), fertig: L.post._test.fertig('2027-01-02'), m: L.post._test.D().m }));
  if (!st.fertig || st.keys !== 1) E('Belohnung: ' + JSON.stringify(st) + ' nach ' + seen.join(','));
  // Schatzkiste: ein Fach öffnen und spielen
  await page.click('.po-fest .po-zur-kiste');
  await page.waitForSelector('.po-kasten');
  const faecher = await page.evaluate(() => document.querySelectorAll('.po-fach').length);
  if (faecher) {
    await shot(page, 'fluss-09-kiste');
    await page.click('.po-fach:nth-child(7)');
    await page.waitForSelector('.po-fund');
    await shot(page, 'fluss-10-fund');
    await page.click('.po-fund-los');
    await page.waitForSelector('.screen.round');
    await shot(page, 'fluss-11-fach');
    await spieleRunde(page, {});
    await page.waitForSelector('.po-kasten');
    st = await page.evaluate(() => ({ keys: L.post._test.schluessel(), offen: document.querySelectorAll('.po-fach.po-offen').length, f: L.post._test.D().faecher }));
    if (st.keys !== 0 || st.offen !== 1 || st.f.length !== 1) E('Schatzkiste: ' + JSON.stringify(st));
    // ohne Schlüssel geht kein weiteres Fach auf
    await page.click('.po-fach:nth-child(8)');
    await page.waitForTimeout(100);
    if (await page.evaluate(() => L.post._test.D().faecher.length) !== 1) E('Schatzkiste: Fach ohne Schlüssel geöffnet');
    if (await page.isVisible('.po-fund')) E('Schatzkiste: Fund ohne Schlüssel');
  } else notes.push('fluss: Schatzkiste hat für den Winter noch keine Fächer');
  // Neuladen: alles bleibt
  await open(page, DAT);
  st = await page.evaluate(() => ({ t: L.post._test.bits('2027-01-02'), m: L.post._test.D().m, f: L.post._test.D().faecher.length, du: L.post._test.D().du, wartet: L.post.wartet(), start: L.post._test.D().start, btn: document.querySelector('.po-home') ? document.querySelector('.po-home').innerText : '' }));
  if (st.t !== 7 || st.du !== 'Lotte' || st.wartet || st.start !== '2026-12-29' || JSON.stringify(st.m) !== JSON.stringify({ '2027-01': M(2, 7) })) E('Nach dem Neuladen: ' + JSON.stringify(st));
  if (!/Postfach/.test(st.btn)) E('Startseite nach fertigem Päckchen: ' + st.btn);
  // Mappe
  await page.click('.po-home');
  await page.waitForSelector('.po-paeck');
  await shot(page, 'fluss-12-postfach-fertig');
  await page.click('.po-zur-mappe');
  await page.waitForSelector('.po-album');
  if (await page.evaluate(() => document.querySelectorAll('.po-album .po-marke').length) !== 1) E('Mappe: Briefmarke fehlt');
  await shot(page, 'fluss-13-marken');
  await page.click('.po-tabs [data-t="briefe"]');
  await page.click('.po-brief-zeile');
  await page.waitForSelector('.po-bogen-fertig');
  await shot(page, 'fluss-14-brief-gelesen');
  await page.click('.back');
  await page.click('.po-tabs [data-t="heft"]');
  await page.click('.po-tagebuch');
  await page.waitForSelector('.po-tagebuchseite');
  await page.click('.lt-chip');
  await tippe(page, ' war ich im Schnee.');
  await shot(page, 'fluss-15-tagebuch');
  await page.click('.po-tb-fertig');
  await page.waitForSelector('.po-heft');
  const heft = await page.evaluate(() => L.post._test.H().texte);
  if (!heft.some(x => /\|tagebuch\|Heute war ich im Schnee\.$/.test(x))) E('Tagebuch nicht im Heft: ' + JSON.stringify(heft));
  await shot(page, 'fluss-16-heft');
  // Buch: das Kapitel steht unter „Postgeschichten“
  await page.evaluate(() => L.ui.renderBook());
  const buch = await page.evaluate(() => ({ n: document.querySelectorAll('.po-buch-kap').length, t: [...document.querySelectorAll('.book-part')].map(x => x.innerText) }));
  if (buch.n !== 1 || !buch.t.includes('Postgeschichten')) E('Buch: ' + JSON.stringify(buch));
  await page.click('.po-buch-kap');
  await page.waitForSelector('.po-kapitelseite');
  await page.click('.back');
  await page.waitForSelector('.screen.book');
  // Elternbereich
  await page.evaluate(() => L.parents.open('post'));
  const elt = await page.evaluate(() => document.querySelector('.tab-body').innerText);
  if (!/und Tee\./.test(elt) || !/Schnee/.test(elt)) E('Elternbereich zeigt die Texte des Kindes nicht');
  await shot(page, 'fluss-17-eltern');
  // nächster Tag: neues Päckchen
  await open(page, '2027-01-03');
  st = await page.evaluate(() => ({ wartet: L.post.wartet(), offen: L.post._test.offene(99) }));
  // die Post beginnt am ersten Tag der Woche (29.12.); der 2.1. ist fertig
  if (!st.wartet || st.offen.join() !== '2026-12-29,2026-12-30,2026-12-31,2027-01-01,2027-01-03') E('Nächster Tag: ' + JSON.stringify(st));
  // vier Tage später: nichts verfallen, alles wartet
  await open(page, '2027-01-07');
  await page.click('.po-home');
  await page.waitForSelector('.po-postfach .po-emil');
  st = await page.evaluate(() => {
    const T = L.post._test; let soll = 0; const heute = !!T.tagInfo('2027-01-07').tag;
    for (let i = 0; i <= 9; i++) if (T.tagInfo(T.plus('2026-12-29', i)).tag) soll++;
    return { alt: document.querySelectorAll('.po-alt').length, offen: T.offene(99).length, soll, heute, erste: (document.querySelector('.po-alt b') || {}).innerText };
  });
  // der 2.1. ist fertig; alle anderen Tage mit Inhalt warten (der heutige steht oben als Päckchen, nicht in der Liste)
  if (st.offen !== st.soll - 1 || st.alt !== st.soll - 1 - (st.heute ? 1 : 0)) E('Liegengebliebene Post: ' + JSON.stringify(st));
  if (!/29\. Dezember/.test(st.erste || '')) E('Liegengebliebene Post: das älteste Päckchen steht nicht oben: ' + st.erste);
  await shot(page, 'fluss-18-liegengeblieben');
  const bad = await overflow(page); if (bad.length) E('Postfach ragt hinaus: ' + bad.join(' | '));
  } catch (e) {
    const wo = await page.evaluate(() => ({ screen: (document.querySelector('#app > .screen') || {}).className, modal: !!document.querySelector('.modal-back'), text: document.querySelector('#app').innerText.slice(0, 200) })).catch(() => null);
    E('Fluss bricht ab: ' + e.message.split('\n')[0] + ' · ' + JSON.stringify(wo)); await shot(page, 'fehler-fluss').catch(() => {});
    console.log('  Protokoll: ' + (await page.evaluate(() => (window.__log || []).slice(-14).join(' | ')).catch(() => '–')));
  }
  await ctx.close();
}

/* ---------------- spiele ---------------- */
if (run('spiele')) {
  // die Musterwoche wk_wi05 (29.12.–4.1.) hat jedes Spiel einmal
  const TAGE = ['2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03', '2027-01-04'];
  for (const lv of [1, 2, 3]) {
    const { ctx, page } = await fresh(browser, '2027-01-04', { tag: 'Spiele Stufe ' + lv, post: { start: '2026-12-29', lvl: lv } });
    const typen = [];
    for (const key of TAGE) {
      try {
        await page.evaluate(k => L.post._test.spiel(k), key);
        await page.waitForSelector('.screen.round', { timeout: 5000 });
        const typ = await page.evaluate(() => L.ui._round().task.item._t);
        if (lv === 2) { await shot(page, 'spiel-' + typ); const bad = await overflow(page); if (bad.length) E(`${typ}: ragt hinaus: ${bad.join(' | ')}`); }
        const seen = await spieleRunde(page, { fehler: lv !== 2, hilfe: lv === 1 });
        typen.push(seen[0]);
        await page.waitForSelector('.po-paeck, .po-fest', { timeout: 8000 });
        if (!(await page.evaluate(k => L.post._test.hat(k, 's'), key))) E(`Stufe ${lv}, ${key}: Spiel nicht verbucht`);
      } catch (e) { E(`Stufe ${lv}, ${key}: ${e.message.split('\n')[0]}`); await shot(page, `fehler-${lv}-${key}`); await open(page, '2027-01-04'); }
    }
    if (new Set(typen).size !== 7) E(`Stufe ${lv}: nur ${[...new Set(typen)].join(',')}`);
    const heft = await page.evaluate(() => L.post._test.H().texte.map(x => x.split('|')[1]));
    for (const art of ['satz', 'geschichte', 'botschaft']) if (!heft.includes(art)) E(`Stufe ${lv}: „${art}“ fehlt im Heft`);
    // Speicher bleibt klein und sauber (js/store.js verwirft sonst die Erweiterungsdaten)
    await open(page, '2027-01-04');
    const nach = await page.evaluate(T => ({ s: T.filter(k => L.post._test.bits(k) === 4).length, h: L.post._test.H().texte.length, m: L.post._test.D().m }), TAGE);
    if (nach.s !== 7 || nach.h < 3 || Object.keys(nach.m).length !== 2) E(`Stufe ${lv}: Stand nach dem Neuladen ${JSON.stringify(nach)}`);
    await ctx.close();
  }
}

/* ---------------- kiste ---------------- */
if (run('kiste')) {
  for (const [zeit, datum] of [['winter', '2027-01-04'], ['fruehling', '2027-04-10'], ['sommer', '2027-07-10'], ['herbst', '2027-10-10']]) {
    if (process.env.ZEIT && process.env.ZEIT !== zeit) continue;   // ZEIT=winter: nur eine Jahreszeit (läuft dann schneller)
    const { ctx, page } = await fresh(browser, datum, { tag: 'Kiste ' + zeit, post: { start: datum, s0: -1000 } });
    // 200 Stempel seit dem Post-Start: 40 Schlüssel
    await page.evaluate(() => { const s = L.store.get(), p = L.content.places[0]; s.stamps[p.id] = Array.from({ length: 200 }, () => ({ d: '2026-11-01', lvl: 2, first: 5, total: 6 })); L.post._test.D().s0 = 0; L.store.save(); });
    const ids = await page.evaluate(z => L.post.schatz.filter(x => x.zeit === z).map(x => x.id), zeit);
    if (!ids.length) { notes.push('kiste: ' + zeit + ' hat noch keine Fächer'); await ctx.close(); continue; }
    await page.evaluate(() => L.post.kiste());
    await page.waitForSelector('.po-kasten');
    const typen = {};
    for (const id of ids) {
      try {
        await page.click(`.po-fach[data-id="${id}"]`);
        await page.waitForSelector('.po-fund', { timeout: 3000 });
        await page.click('.po-fund-los');
        await page.waitForSelector('.screen.round', { timeout: 3000 });
        const seen = await spieleRunde(page, {});
        typen[seen[0]] = (typen[seen[0]] || 0) + 1;
        await page.waitForSelector('.po-kasten', { timeout: 5000 });
      } catch (e) { E(`Fach ${id}: ${e.message.split('\n')[0]}`); await shot(page, 'fehler-' + id); await open(page, datum); await page.evaluate(() => L.post.kiste()); await page.waitForSelector('.po-kasten'); }
    }
    const st = await page.evaluate(() => ({ offen: document.querySelectorAll('.po-fach.po-offen').length, alle: document.querySelectorAll('.po-fach').length, satz: document.querySelector('.po-kiste-satz').innerText }));
    if (st.offen !== ids.length) E(`Kiste ${zeit}: ${st.offen} von ${ids.length} offen`);
    notes.push(`kiste ${zeit}: ${st.offen}/${st.alle} Fächer gespielt ${JSON.stringify(typen)}`);
    await shot(page, 'kiste-voll-' + zeit);
    await ctx.close();
  }
}

/* ---------------- alt ---------------- */
if (run('alt')) {
  const { ctx, page } = await fresh(browser, '2027-01-02', { tag: 'Alt' });
  // Spielstand mit Fortschritt: bleibt unverändert, auch wenn die Post dazu kommt
  await page.evaluate(() => { const s = L.store.get(), p = L.content.places[0]; s.stamps[p.id] = [{ d: '2026-11-01', lvl: 2, first: 5, total: 6 }]; s.ext.winter = s.ext.winter || {}; L.store.save(); });
  const vor = await page.evaluate(() => JSON.stringify([L.store.get().stamps, L.store.get().readCh, L.store.get().box, L.store.totalStamps()]));
  await open(page, '2027-01-02');
  await page.click('.po-home'); await page.waitForSelector('.po-intro'); await page.click('.po-spaeter'); await page.waitForSelector('.po-paeck');
  const nach = await page.evaluate(() => JSON.stringify([L.store.get().stamps, L.store.get().readCh, L.store.get().box, L.store.totalStamps()]));
  if (vor !== nach) E('Die Post verändert den alten Fortschritt');
  if (await page.evaluate(() => /Guten Tag!/.test(document.querySelector('.po-emil').innerText)) !== true) E('Ohne Namen: Emil grüßt nicht neutral');
  // abschalten
  await page.evaluate(() => { L.store.get().settings.post = false; L.store.save(); });
  await open(page, '2027-01-02');
  if (await page.evaluate(() => !!document.querySelector('.po-home') || L.post.on())) E('Abgeschaltete Post ist noch zu sehen');
  // unbrauchbare Daten im Speicher machen nichts kaputt
  await page.evaluate(() => { const s = L.store.get(); s.settings.post = true; s.ext.post = { tage: { '2027-01-02': 'bks' }, m: { x: 5, '2027-01': 'kaputt', '2027-02': '9'.repeat(31), '2026-12': '0'.repeat(28) + '500' }, faecher: 'nein', lvl: 9, start: 'gestern', du: 12 }; s.ext.heft = { briefe: 'x', texte: [1, 'kaputt', '2027-01-01|satz|Ein Satz.'] }; L.store.save(); });
  await open(page, '2027-01-02');
  const heil = await page.evaluate(() => ({ d: L.post._test.D(), h: L.post._test.H(), btn: !!document.querySelector('.po-home'), b: L.post._test.bits('2026-12-29') }));
  if (!heil.btn || heil.b !== 5 || Object.keys(heil.d.m).join() !== '2026-12' || heil.d.tage || heil.d.lvl !== 2 || heil.d.faecher.length || heil.h.texte.length !== 1 || heil.h.briefe.length) E('Kaputte Daten: ' + JSON.stringify(heil));
  await ctx.close();
}

/* ---------------- klein ---------------- */
if (run('klein')) {
  for (const w of [320, 390, 820]) {
    const { ctx, page } = await fresh(browser, '2027-01-04', { tag: 'Breite ' + w, post: { start: '2026-12-29', m: { '2026-12': M(29, 7) } } }, { width: w, height: w > 500 ? 1180 : 700 });
    const check = async name => { const bad = await overflow(page); if (bad.length) E(`${w}px ${name}: ${bad.join(' | ')}`); if (w !== 390) await shot(page, `b${w}-${name}`); };
    await page.evaluate(() => L.post.open()); await page.waitForSelector('.po-paeck'); await check('postfach');
    await page.evaluate(() => L.post._test.brief('2027-01-04')); await page.waitForSelector('.po-brief'); await check('brief');
    await page.evaluate(() => L.post._test.antwort('2027-01-04')); await page.waitForSelector('.po-antwort'); await check('antwort');
    await page.evaluate(() => L.post._test.kapitel('2027-01-04')); await page.waitForSelector('.po-kfrage'); await check('kapitel');
    for (const key of ['2026-12-29', '2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03', '2027-01-04']) {
      await page.evaluate(k => L.post._test.spiel(k), key); await page.waitForSelector('.screen.round');
      const typ = await page.evaluate(() => L.ui._round().task.item._t);
      if (typ === 'diktat' && await page.isVisible('.po-gemerkt')) await page.click('.po-gemerkt');
      if (typ === 'satzbau') { await page.click('.stage .po-zufall'); await check(typ + '-wahl'); await page.click('.stage .po-nehmen'); }
      if (typ === 'theater') { await page.click('.stage .po-th-rolle'); }
      if (typ === 'wuerfel') { await page.click('.stage .po-wf-wurf'); await page.waitForSelector('.stage .po-wf-erzaehlt:not([hidden])'); await page.click('.stage .po-wf-erzaehlt'); }
      await check(typ);
      await page.evaluate(() => { L.ui._round().custom.onQuit = function () {}; });
    }
    await page.evaluate(() => L.post._test.belohnung('2026-12-29')); await page.waitForSelector('.po-fest'); await page.waitForTimeout(800); await check('belohnung');
    await page.evaluate(() => L.post.kiste()); await page.waitForSelector('.po-kiste'); await check('kiste');
    await page.evaluate(() => L.post.mappe()); await page.waitForSelector('.po-mappe'); await check('mappe');
    await ctx.close();
  }
}

await browser.close();
notes.forEach(n => console.log('· ' + n));
console.log(errs.length ? `\n${errs.length} FEHLER` : '\nTagespost: alles in Ordnung');
process.exit(errs.length ? 1 : 0);
