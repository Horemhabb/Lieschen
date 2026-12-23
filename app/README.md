# Lieschen – die App

Leselern-Web-App (PWA) ohne Build-Schritt: reines HTML, CSS und JavaScript.
Läuft im Browser, lässt sich auf iPad/Handy zum Home-Bildschirm hinzufügen
und funktioniert danach offline. Alle Daten bleiben im Browser des Geräts.

## Lokal starten

```sh
cd app && python3 -m http.server 8000
# dann http://localhost:8000 öffnen
```

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Gerüst, lädt alle Skripte in fester Reihenfolge |
| `css/app.css` | Gestaltung (ein helles Aquarell-Thema) |
| `js/content.js` | **Alle Inhalte:** Orte, Wortlisten, Sätze, Geschichte, Lob, Draußen-Aufträge |
| `js/syllables.js` | Silbentrennung (Regel + Ausnahmeliste) und Wort-HTML |
| `js/store.js` | Speicher: Stempel, Lesetage, Wiederholungskiste, Einstellungen |
| `js/speech.js` | Sprachausgabe (Gerätestimme) und Rückmelde-Töne |
| `js/art.js` | Alle Illustrationen als SVG (Begleiter, Orte, Karte, Stempel, Icons) |
| `js/exercises.js` | Die fünf Übungsformen |
| `js/ui.js` | Bildschirme: Start, Karte, Ort, Runde, Ende, Buch, Begleiter |
| `js/parents.js` | Elternbereich |
| `js/content_tal.js` | Handwerkertal: fünf Orte, Inhalte der neuen Übungen, zweiter Buchteil |
| `js/art_tal.js` | Bilder des Handwerkertals und Winterbilder |
| `js/exercises_tal.js` | Zwölf neue Übungsformen (Silben-Baukasten, Blitzwort, Satzpuzzle, Lese-Echo …) |
| `js/winter.js` | Winter und Advent: Schnee, Lichtspirale mit Versen, Nikolausstiefel (Testdatum: `?datum=2026-12-06`) |
| `js/main.js` | Start und Offline-Registrierung |
| `sw.js` | Offline-Speicher (bei Änderungen `VERSION` hochzählen) |

## Inhalte ändern

Fast alles Inhaltliche steht in `js/content.js`. Silben trennt die App
selbst; wo sie irrt, im Wort mit `|` vorgeben (`Huf|ei|sen`) oder die
Ausnahme in `js/syllables.js` eintragen.

## Vorschau als Claude-Artifact

```sh
node tools/build-preview.mjs   # → dist/lieschen-vorschau.html (eine Datei)
```

## Veröffentlichen

`.github/workflows/pages.yml` veröffentlicht `app/` bei jedem Push auf
`main` über GitHub Pages. Dafür einmalig unter Settings → Pages die Quelle
„GitHub Actions“ wählen. Das Repository muss dafür öffentlich sein
(oder ein bezahlter GitHub-Plan).

## Speichern

Alles bleibt auf dem Gerät: localStorage plus eine zweite Kopie in IndexedDB.
Die App bittet den Browser, die Daten dauerhaft zu behalten. Im Elternbereich
unter „Sichern“ lässt sich der Stand als Datei oder Text sichern und auf einem
anderen Gerät wiederherstellen.
