// Spielt die Handwerksspiele im Browser (docs/HANDWERKSSPIELE.md).
// BASE=http://localhost:8377/ OUT=/tmp/zunft node tools/test_zunft.mjs [muster] [alle] [runden] [optik] [typ …]
//   muster: Musteraufgaben statt der Inhalte · alle: jede Aufgabe lösen · runden: ganze Runden an allen zehn Orten · optik: Breiten 320–1180 mit Bildern
import { createRequire } from 'module'; import fs from 'fs';
const { chromium } = createRequire(import.meta.url)('playwright');
const BASE = process.env.BASE || 'http://localhost:8377/', OUT = process.env.OUT || ''; if (OUT) fs.mkdirSync(OUT, { recursive: true });
const arg = process.argv.slice(2), will = a => arg.includes(a);
const T = ['nest', 'ernte', 'muehlrad', 'bauplan', 'faehrte', 'mehrzahl', 'weben', 'flechten', 'scherben', 'wabe'];
const typen = T.filter(will).length ? T.filter(will) : T, fehler = [], F = m => { fehler.push(m); console.log('  FEHLER ' + m); };
const state = { v: 1, rev: 0, created: new Date().toISOString(), companion: { kind: 'katze', color: 'grau', name: 'Mimi' }, settings: { rate: 0.82, voice: '', voiceMode: 'geraet', autoRead: false, syl: 'zuschaltbar', sounds: false, limitMin: 0, allOpen: true, post: false }, stamps: {}, lastLvl: {}, box: {}, days: [], practice: { date: '', ms: 0, extraMin: 0 }, read: -1, readCh: {}, sheet: 'dorf', selfRate: [], recall: null, ext: {}, ownWords: [], outdoor: 0, lastPlace: 'hof' };
const browser = await chromium.launch();
async function seite(w, h, st) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, serviceWorkers: 'block' });
  await ctx.addInitScript(s => { if (!localStorage.getItem('lieschen-app-v1')) localStorage.setItem('lieschen-app-v1', s); }, JSON.stringify(Object.assign({}, state, st || {})));
  if (will('muster')) await ctx.route('**/js/zunft_a.js', r => r.fulfill({ contentType: 'text/javascript', body: fs.readFileSync(new URL('./zunft_muster.js', import.meta.url), 'utf8') }));
  const p = await ctx.newPage(); p.on('pageerror', e => F('Skript: ' + e.message)); p.on('console', m => { if (m.type() === 'warning' || m.type() === 'error') if (!/Failed to load|net::|Service Worker/.test(m.text())) F('Konsole: ' + m.text()); });
  await p.goto(BASE); await p.waitForFunction(() => window.L && L.ui && L.zunft && document.querySelector('.screen'));
  await p.evaluate(() => { L.zunft.ohnePause = true; L.speech.say = L.speech.sayList = L.speech.sayParts = () => Promise.resolve(); L.speech.wait = () => new Promise(() => {}); });
  return p;
}
// Löst die Aufgabe auf dem Schirm durch echte Klick-Ereignisse. falsch: macht vorher absichtlich einen Fehler.
const loese = (p, falsch) => p.evaluate(async falsch => {
  const r = L.ui._round(), it = r.task.item, t = it._t, lv = r.level, S = document.querySelector('.stage');
  const q = (s, f) => [...S.querySelectorAll(s)].find(f || (() => 1)), k = b => { if (!b) throw new Error('Knopf fehlt in ' + t + ' ' + it.id); if (b.disabled) throw new Error('Knopf gesperrt in ' + t + ' ' + it.id); b.click(); };
  const sagt = () => { const b = document.querySelector('.bubble'); return b && !b.hidden; };
  const schlecht = b => { if (!falsch || !b) return; b.click(); if (!sagt()) throw new Error('Fehler ohne Rückmeldung: ' + t); if (r.task.solved) throw new Error('Fehler gilt als gelöst: ' + t); falsch = false; };
  if (t === 'nest') for (const w of it.words) { const n = String(w.split('|').length), c = w.replace(/\|/g, ''); k(q('.zu-ei', b => b.textContent === c && !b.disabled)); schlecht(q('.zu-nest', b => b.dataset.n !== n)); if (S.querySelector('.zu-ei.an') === null) k(q('.zu-ei', b => b.textContent === c)); k(q('.zu-nest', b => b.dataset.n === n)); }
  if (t === 'ernte') { schlecht(q('.zu-fertig')); it.need.forEach((n, i) => { for (let j = 0; j < n; j++) k(q('.zu-plus', b => +b.dataset.i === i)); }); k(q('.zu-fertig')); }
  if (t === 'muehlrad') for (let i = it.echt.length + it.quatsch.length; i--;) { const e = it.echt.includes(S.querySelector('.zu-wort').textContent); schlecht(q('.zu-sack', b => (b.dataset.r === '1') !== e)); k(q('.zu-sack', b => (b.dataset.r === '1') === e)); }
  if (t === 'bauplan') for (const x of it.plan) { k(q('.zu-teil', b => +b.dataset.i === x.t)); schlecht(q('.zu-feld', b => +b.dataset.i !== x.pos && !b.innerHTML)); k(q('.zu-feld', b => +b.dataset.i === x.pos)); }
  if (t === 'faehrte') for (const h of it.hin) for (const i of h.raus) { schlecht(q('.zu-karte', b => +b.dataset.i === it.ok)); k(q('.zu-karte', b => +b.dataset.i === i)); }
  if (t === 'mehrzahl') { if (lv === 1) { schlecht(q('.zu-w', b => b.dataset.w !== it.viele)); k(q('.zu-w', b => b.dataset.w === it.viele)); } else { schlecht(q('.lt-fertig')); for (const c of it.viele) { const ziel = b => b.dataset.z && b.dataset.z.toLowerCase() === c.toLowerCase(), gr = c !== c.toLowerCase(), an = () => { const b = q('.lt-t', ziel); return b && b.textContent === b.textContent.toUpperCase() && /[A-ZÄÖÜ]/.test(b.textContent); }; if (c !== 'ß' && gr !== an()) k(q('.lt-t', b => b.dataset.z === '⇧')); k(q('.lt-t', ziel)); } if (!r.task.solved) k(q('.lt-fertig')); } }
  if (t === 'weben') for (const f of it.muster) { schlecht(q('.zu-spule', b => b.dataset.f !== f)); k(q('.zu-spule', b => b.dataset.f === f)); }
  if (t === 'flechten') for (let i = 0; i < it.paare.length; i++) { const a = b => +b.dataset.i === i && b.dataset.k === '0', e = b => +b.dataset.i === i && b.dataset.k === '1'; k(q('.zu-rute', a)); schlecht(q('.zu-rute', b => b.dataset.k === '1' && +b.dataset.i !== i)); k(q('.zu-rute', e)); }
  if (t === 'scherben') for (const w of it.words) for (const s of w.w.split('|')) { schlecht(q('.zu-scherbe', b => !b.disabled && b.dataset.t !== s)); k(q('.zu-scherbe', b => !b.disabled && b.dataset.t === s)); }
  if (t === 'wabe') for (const w of it.woerter) { if (falsch) { k(q('.zu-zelle')); schlecht(q('.zu-pruef')); } for (const c of w.w) k(q('.zu-zelle', b => !b.disabled && b.textContent === c)); k(q('.zu-pruef')); }
  return { solved: r.task.solved, t, id: it.id };
}, falsch);
const zeige = (p, t, i, lv) => p.evaluate(([t, i, lv]) => { const x = Object.assign({}, L.content[t][i], { _t: t, key: t + ':' + L.content[t][i].id }); L.ui.playItems({ items: [x], level: lv || x.lvl, onDone() {}, onQuit() {} }); }, [t, i, lv]);

if (!will('runden') && !will('optik') || will('alle')) {
  const p = await seite(390, 844);
  for (const t of typen) {
    const n = await p.evaluate(t => L.content[t].length, t); let ok = 0; if (!n) F(t + ': keine Aufgaben');
    for (let i = 0; i < n; i++) for (const lv of will('muster') ? [1, 2, 3] : [0]) {
      try { await zeige(p, t, i, lv); const r = await loese(p, true); if (r.solved) ok++; else F(`${t} ${r.id}: nicht gelöst`);
        await zeige(p, t, i, lv); // alle drei Hilfe-Stufen, dann lösen
        for (const s of [1, 2, 3]) { await p.evaluate(() => document.querySelector('.help').click()); if (!await p.evaluate(() => !document.querySelector('.bubble').hidden && document.querySelector('.bubble-text').textContent.length > 5)) F(`${t} ${i}: Hilfe ${s} leer`); }
        if (!await p.evaluate(() => !!document.querySelector('.stage .glow'))) F(`${t} ${i}: Hilfe 3 zeigt nichts`);
      } catch (e) { F(`${t} ${i}: ${e.message.split('\n')[0]}`); }
    }
    console.log(`${t}: ${ok} Aufgaben mit Fehler, Hilfe und Lösung gespielt`);
  }
  await p.context().close();
}
if (will('runden')) {
  { // belegte Fehler aus der Gegenprüfung dürfen nicht wiederkommen
    const p = await seite(390, 844), i = t => p.evaluate(([t]) => L.content[t].findIndex(x => x.lvl === 1), [t]);
    await p.evaluate(() => { L.zunft.ohnePause = false; });
    await zeige(p, 'muehlrad', await i('muehlrad')); await p.waitForTimeout(900);
    const e = await p.evaluate(() => L.ui._round().task.item.echt.includes(document.querySelector('.zu-wort').textContent));
    await p.locator(e ? '.zu-sack[data-r="1"]' : '.zu-sack[data-r="0"]').dblclick();
    if (await p.evaluate(() => document.querySelectorAll('.zu-sack .zu-inhalt span').length !== 1 || L.ui._round().task.attempts)) F('muehlrad: Doppeltipp beantwortet das nächste Wort');
    await zeige(p, 'ernte', await i('ernte')); await p.waitForTimeout(900); await p.locator('.zu-plus').first().click(); await p.locator('.zu-minus').first().dblclick();
    if (await p.evaluate(() => !document.querySelector('.zu-zahl').hidden)) F('ernte: Doppeltipp auf Minus legt zurück');
    await zeige(p, 'flechten', await i('flechten')); await p.evaluate(() => { for (let k = 0; k < 3; k++) document.querySelector('.help').click(); const a = document.querySelector('.zu-rute.an'); [...document.querySelectorAll('.zu-rute')].find(b => b.dataset.k === '0' && b !== a).click(); });
    if (await p.evaluate(() => !!document.querySelector('.stage .glow'))) F('flechten: Leuchten bleibt nach neuer Auswahl');
    const ein = await p.evaluate(() => { const s = L.store.get(), aus = {}; for (const t of L.zunft.types) { const pl = Object.keys(L.content.wechsel).find(o => L.content.wechsel[o].includes(t)); s.ext = {}; s.box = {}; const ids = new Set();
      for (let r = 0; r < 8; r++) L.ex[t].pick(1, pl).forEach(it => { ids.add(it.id); L.store.boxAdd(it.key, { type: t, place: pl, label: '', item: it }); const z = L.store.get().ext.zunft; z.z[t] = ((z.z[t] || '') + ' ' + it.id).trim().split(' ').slice(-12).join(' '); }); aus[t] = [ids.size, 8 * L.zunft.info[t].n]; } s.ext = {}; s.box = {};
      const art = new Set(), d0 = L.store.now; for (let d = 0; d < 6; d++) { L.store.now = () => new Date(2027, 0, 1 + d, 12); s.stamps.hof = Array.from({ length: d }, () => ({ d: '2027-01-01', lvl: 1 })); art.add(L.zunft.plan('hof').gast); } L.store.now = d0; s.stamps.hof = []; aus.gast = art.size; return aus; });
    for (const t of T) if (ein[t][0] < Math.min(12, ein[t][1]) - 1) F(`${t}: nur ${ein[t][0]} verschiedene in 8 Runden mit Fehlern`);
    if (ein.gast !== 2) F('Eine Runde am Tag: Gast und Doppelspiel wechseln nicht'); console.log('Verschiedene Aufgaben in 8 Runden voller Fehler: ' + T.map(t => t + ' ' + ein[t][0]).join(', '));
    await p.context().close();
  }
  const p = await seite(390, 844), orte = await p.evaluate(() => Object.keys(L.content.wechsel)); const arten = {};
  for (const o of orte) { let vor = '', misch = [];
    for (let r = 0; r < 6; r++) {
      const m = await p.evaluate(([o, r]) => { const s = L.store.get(); s.stamps[o] = Array.from({ length: r }, () => ({ d: '2027-01-01', lvl: 1 })); return [1, 2, 3].map(l => L.ui.pickItems(L.content.place(o), l).map(i => i._t)); }, [o, r]);
      m.forEach((x, l) => { if (x.length < 5 || x.length > 10) F(`${o} Runde ${r} Stufe ${l + 1}: ${x.length} Aufgaben`); if (!x.some(t => T.includes(t))) F(`${o} Runde ${r}: kein Handwerksspiel`); });
      const k = [...new Set(m[0])].sort().join('+'); if (k === vor) F(`${o}: Runde ${r} gebaut wie die davor`); vor = k; misch.push(k); m[0].forEach(t => { arten[t] = 1; });
    }
    console.log(`${o}: ${misch.join(' | ')}`);
    // Ankündigung auf dem Ortsblatt stimmt mit der Runde überein
    await p.evaluate(o => { L.store.get().stamps[o] = []; L.ui.renderPlace ? L.ui.renderPlace(o) : 0; }, o);
    const gleich = await p.evaluate(o => { const pl = L.zunft.plan(o).spiele.slice().sort().join(), it = L.ui.pickItems(L.content.place(o), 1).map(i => i._t).filter(t => L.zunft.types.includes(t)); return pl === [...new Set(it)].sort().join(); }, o); if (!gleich) F(`${o}: Ankündigung passt nicht zur Runde`);
  }
  console.log('Formen in Dorf und Tal: ' + Object.keys(arten).length);
  await p.context().close();
}
if (will('optik')) for (const [w, h] of [[320, 568], [390, 844], [820, 1180], [1180, 820]]) {
  const p = await seite(w, h); if (w === 390) await p.emulateMedia({ reducedMotion: 'reduce' });
  for (const t of typen) {
    const l = await p.evaluate(t => [1, 2, 3].flatMap(v => L.content[t].map((x, i) => [x, i]).filter(a => a[0].lvl === v).sort((a, b) => JSON.stringify(b[0]).length - JSON.stringify(a[0]).length).slice(0, 2).map(a => a[1])), t);
    for (const i of l) { await zeige(p, t, i);
      const m = await p.evaluate(() => { const de = document.documentElement, aus = [...document.querySelectorAll('.stage *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > innerWidth + 1 || r.left < -1); }).length, klein = [...document.querySelectorAll('.stage button')].filter(b => { const r = b.getBoundingClientRect(); return r.width && !b.closest('.lt') && (r.width < 43 || r.height < 43); }).map(b => b.className), eng = [...document.querySelectorAll('.stage button')].filter(b => b.scrollWidth > b.clientWidth + 2).map(b => b.textContent); return { breit: de.scrollWidth > innerWidth + 1, aus, klein, eng }; });
      if (m.breit || m.aus) F(`${t} ${i} bei ${w}: ragt hinaus (${m.aus})`); if (m.klein.length) F(`${t} ${i} bei ${w}: kleine Tippfläche ${m.klein[0]}`); if (m.eng.length) F(`${t} ${i} bei ${w}: Text zu breit „${m.eng[0]}“`); }
    if (w === 390) { await zeige(p, t, l[0]); const ok = await p.evaluate(() => { for (let k = 0; k < 3; k++) document.querySelector('.help').click(); const g = document.querySelector('.stage .glow'); return !!g && (g.classList.contains('zu-zelle') || /224, 169, 46/.test(getComputedStyle(g).boxShadow)); }); if (!ok) F(t + ': Leuchten ohne Bewegung unsichtbar'); }
    if (OUT && l.length) { await zeige(p, t, l[0]); await p.waitForTimeout(1200); await p.screenshot({ path: `${OUT}/${t}-${w}.png`, fullPage: true }); }
  }
  await p.context().close();
}
await browser.close(); console.log(fehler.length ? fehler.length + ' FEHLER' : 'Handwerksspiele: alles in Ordnung'); process.exit(fehler.length ? 1 : 0);
