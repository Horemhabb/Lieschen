/* Lieschen – Offline-Speicher. Bei jeder Änderung an den Dateien VERSION hochzählen.
   Strategie: Alle Programm-Dateien einer Version liegen gemeinsam in einem Cache (cache-first), damit nie
   alte und neue Dateien gemischt werden. Eine neue Version wird beim Installieren komplett am
   HTTP-Cache vorbei geladen; die Seite (js/main.js) lädt danach einmal neu, sobald das Kind auf der Karte ist.

   Bilder (img/…) liegen in einem eigenen Speicher (BILDER), der Updates übersteht: Sie werden nicht vorab
   geladen, sondern beim ersten Ansehen aufgehoben (cache-first). js/main.js holt die Bilder der laufenden
   Jahreszeit einmal im Hintergrund. Ändert sich ein Bild, bekommt es einen neuen Dateinamen – oder BILDER
   wird hochgezählt (dann werden alle Bilder neu geholt). */
var VERSION = 'lieschen-v20';
var BILDER = 'lieschen-bilder-v1';
// Aufnahmen (audio/…) ebenso: eigener Speicher, der Updates übersteht. Neue Aufnahme = neuer Dateiname, sonst TON hochzählen.
var TON = 'lieschen-ton-v1';
var FILES = [
  './', 'index.html', 'manifest.webmanifest', 'css/app.css', 'css/tal.css', 'css/winter.css', 'css/jahr_ex.css', 'css/jahr.css', 'css/tagesfund.css', 'css/neu_ex.css', 'css/wochen.css', 'css/post.css', 'css/zunft.css', 'css/lieschen3.css',
  'js/content.js', 'js/content_mehr.js', 'js/content_tal.js', 'js/jahr_fruehling.js', 'js/jahr_sommer.js', 'js/jahr_herbst.js', 'js/jahr_winter.js', 'js/heimat_fruehling.js', 'js/heimat_sommer.js', 'js/heimat_herbst.js', 'js/heimat_winter.js', 'js/syllables.js', 'js/store.js', 'js/speech.js', 'js/stimme.js', 'js/wochen_winter.js', 'js/wochen_fruehling.js', 'js/wochen_sommer.js', 'js/wochen_herbst.js',
  'js/art.js', 'js/art_tal.js', 'js/art_jahr.js', 'js/art_jahr2.js', 'js/art_wochen.js',
  'js/exercises.js', 'js/exercises_tal.js', 'js/exercises_jahr.js', 'js/exercises_neu.js', 'js/tasten.js', 'js/exercises_post.js', 'js/exercises_zunft.js', 'js/zunft_a.js', 'js/zunft_b.js', 'js/zunft_c.js', 'js/zunft_d.js', 'js/ui.js', 'js/parents.js', 'js/winter.js', 'js/jahr.js', 'js/wochen.js', 'js/tagesfund.js', 'js/post.js', 'js/main.js',
  'fonts/andika-latin-400-normal.woff2', 'fonts/andika-latin-700-normal.woff2', 'fonts/eb-garamond-latin-500-normal.woff2', 'fonts/eb-garamond-latin-600-normal.woff2', 'fonts/eb-garamond-latin-400-italic.woff2',
  'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'
];
// Früher optionale Dateien (Wochenkreis) gehören jetzt fest dazu. Die Liste bleibt für künftige Zusätze:
// Fehlt eine Datei daraus (404), bricht die Installation nicht ab.
var OPTIONAL = [];
// Inhalte der Tagespost (js/post_*.js): Liste pflegt tools/post_einbinden.py
var POST = ['js/post_fr_a.js', 'js/post_fr_b.js', 'js/post_he_a.js', 'js/post_he_b.js', 'js/post_schatz_a.js', 'js/post_schatz_b.js', 'js/post_so_a.js', 'js/post_so_b.js', 'js/post_wi_a.js', 'js/post_wi_b.js', 'js/post_wi_c.js', 'js/post_wi_d.js'];
function load(c, f, optional) {
  // cache: 'reload' umgeht den HTTP-Cache (GitHub Pages: max-age=600), sonst landen alte Dateien in der neuen Version
  return fetch(new Request(f, { cache: 'reload' })).then(function (res) {
    if (optional && (res.status === 404 || res.status === 410)) return null;
    if (!res.ok) throw new Error('Fehlt: ' + f);
    return c.put(f, res);
  });
}
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(FILES.concat(POST).map(function (f) { return load(c, f, false); }).concat(OPTIONAL.map(function (f) { return load(c, f, true); })));
  }).then(retteTon).then(function () { return self.skipWaiting(); }));
});
// Bis v16 lagen die Aufnahmen im Speicher der Programmversion: einmal umziehen, statt 17 MB neu zu laden.
// Ein Fehler dabei hält das Update nicht auf.
function retteTon() {
  return caches.keys().then(function (keys) {
    return caches.open(TON).then(function (ziel) {
      return keys.filter(function (k) { return /^lieschen-v\d+$/.test(k) && k !== VERSION; }).reduce(function (p, k) {
        return p.then(function () { return caches.open(k); }).then(function (alt) {
          return alt.keys().then(function (reqs) {
            return reqs.filter(function (r) { return isTon(new URL(r.url)); }).reduce(function (q, r) {
              return q.then(function () { return alt.match(r); }).then(function (res) { return res ? ziel.put(r, res) : null; });
            }, Promise.resolve());
          });
        });
      }, Promise.resolve());
    });
  }).catch(function () {});
}
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('lieschen-') === 0 && k !== VERSION && k !== BILDER && k !== TON; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
// Die Seite kann eine wartende Version sofort übernehmen lassen (falls skipWaiting beim Installieren nicht griff)
self.addEventListener('message', function (e) {
  if (e.data === 'skipWaiting' || (e.data && e.data.type === 'skipWaiting')) self.skipWaiting();
});
function isTon(url) { return /\/audio\/.+\.(mp3|m4a|ogg)$/i.test(url.pathname); }
function isImage(url) { return /\/img\/.+\.(webp|png|jpe?g|avif|svg)$/i.test(url.pathname); }
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  if (isImage(url)) { e.respondWith(image(req)); return; }
  if (isTon(url)) { e.respondWith(ton(req)); return; }
  var nav = req.mode === 'navigate' && /\/(index\.html)?$/.test(url.pathname);
  e.respondWith(caches.open(VERSION).then(function (c) {
    // Seitenaufrufe (auch mit ?datum=…) bekommen immer die index.html dieser Version
    var key = nav ? 'index.html' : req;
    return c.match(key, { ignoreSearch: true }).then(function (hit) {
      if (hit && req.headers.get('range')) return partial(hit, req.headers.get('range'));
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic' && !nav) c.put(req, res.clone()).catch(function () {});
        return res;
      }).catch(function () {
        return nav ? c.match('index.html').then(function (r) { return r || Response.error(); }) : Response.error();
      });
    });
  }).catch(function () { return fetch(req); }));
});
// Bilder: zuerst aus dem Bilder-Speicher, sonst aus dem Netz holen und aufheben. Ein fehlendes Bild ist kein
// Fehler der App: Die Seite zeigt dann den gezeichneten Ersatz (js/ui.js, bindImgs).
function image(req) {
  return caches.open(BILDER).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') c.put(req, res.clone()).catch(function () {});
        return res;
      });
    });
  }).catch(function () { return fetch(req); });
}

// Aufnahmen: aus dem Ton-Speicher, sonst aus dem Netz holen und aufheben
function ton(req) {
  return caches.open(TON).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return req.headers.get('range') ? partial(hit, req.headers.get('range')) : hit;
      return fetch(req).then(function (res) {
        if (res && res.status === 200 && res.type === 'basic') c.put(req, res.clone()).catch(function () {});
        return res;
      });
    });
  }).catch(function () { return fetch(req); });
}

// Safari spielt Audio aus dem Speicher nur mit Teilantworten (Range → 206)
function partial(res, range) {
  return res.arrayBuffer().then(function (buf) {
    var m = /bytes=(\d*)-(\d*)/.exec(range) || [];
    var size = buf.byteLength;
    var start = m[1] ? parseInt(m[1], 10) : 0;
    var end = m[2] ? Math.min(parseInt(m[2], 10), size - 1) : size - 1;
    if (!m[1] && m[2]) { start = Math.max(0, size - parseInt(m[2], 10)); end = size - 1; }
    return new Response(buf.slice(start, end + 1), { status: 206, statusText: 'Partial Content', headers: {
      'Content-Type': res.headers.get('Content-Type') || 'audio/mpeg',
      'Content-Range': 'bytes ' + start + '-' + end + '/' + size,
      'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
  });
}
