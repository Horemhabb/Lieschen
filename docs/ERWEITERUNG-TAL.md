# Erweiterung „Handwerkertal“ und Winter (Dezember 2026)

Arbeitsgrundlage für die zweite große Ausbaustufe. Recherche-Grundlagen:
`docs/recherche/lesedidaktik.md` und `docs/recherche/waldorf-winter-handwerk.md`.

## Überblick

- **Zweites Kartenblatt „Das Handwerkertal“** (`sheet: 'tal'`). Es geht auf, sobald alle
  fünf Orte im Dorf offen sind. Orte im Tal zählen ihre Freischalt-Stempel nur im Tal
  (`unlock` 0, 2, 4, 6, 8).
- **Fünf neue Orte**, jeder mischt zwei bis drei neue Übungsformen (`mix`):

| id | Name | Übungsformen (`mix`) | Farbe |
|---|---|---|---|
| `schaeferei` | Schäferei | `silben` 4, `blitz` 3 | `#8d8f6b` |
| `weberei` | Weberei | `puzzle` 4, `treppe` 2 | `#a4506a` |
| `korb` | Korbmacherei | `kompo` 3, `luecke` 3, `spur` 1 | `#a0783a` |
| `toepferei` | Töpferei | `tu` 3, `wer` 3 | `#b0643c` |
| `imkerei` | Imkerei und Kerzen | `wfrage` 3, `folge` 2 | `#c8962a` |

- **Lese-Echo** (`echo`) für die Advents-Verse der Lichtspirale (js/winter.js).
- **Winter** (js/winter.js): Schnee auf den Karten (Dez.–Feb.), Lichtspirale im Advent
  (1.–24.12.) mit einem Vers für je drei Tage, Nikolausstiefel am 6.12., winterliche
  Draußen-Aufträge, Epochen-Vorschlag (Dezember: Imkerei und Kerzen).
- **Waldorf-Impulse** im Kern: „Weißt du noch?“ zum Rundenstart (ein Satz von einem
  früheren Tag), Hände-Aufträge je Ort (`place.hands`), Formen-Spur wie Formenzeichnen.
- **Speichern**: localStorage + zweite Kopie in IndexedDB, `navigator.storage.persist()`,
  Sicherung als Datei/Text im Elternbereich (Export/Import).

## Schnittstellen

### Ort (js/content_tal.js → `L.content.places.push(...)`)

```js
{ id, sheet: 'tal', name, acc /* Akkusativ fürs Rundenende */, to, dat, unlock, color,
  mix: { silben: 4, blitz: 3 }, intro, introSay?, outdoor: [3+ Sätze], hands: [3+ Sätze] }
```

`L.content.tasks[typ] = { text, say?, tip }` für jede neue Übungsform.
Kapitel: `L.content.story.push({ id: 't0', sheet: 'tal', title, need /* Tal-Stempel */, text })`.
Blatt: `L.content.sheets.push({ id: 'tal', name: 'Das Handwerkertal', book: '…', after: 'dorf' })`.

### Datenformate der neuen Übungsformen (`L.content[typ]` = Liste)

Jeder Eintrag hat `id` (eindeutig, z. B. `'si1'`), `lvl` (1–3) und optional `place`
(Ort-id; ohne `place` gilt der Eintrag für jeden Ort mit dieser Übungsform).
Silbengrenzen wie überall mit `|` (`Spinn|rad`) oder als Eintrag in `EXCEPTIONS` (js/syllables.js).
Bilder sind Emoji nur bis Unicode 12.0 (läuft ab iOS 13) oder eigene Bilder als `'svg:krug'`
(`krug`, `topf`, `schale`, `kanne`, `ton`, `ofen`, `stein`, `holz`; js/exercises_tal.js, `ICONS`).
Optional hat jeder Eintrag `tip` (eigener Tipp für Hilfe-Stufe 1, z. B. wenn der Standard-Tipp nicht passt).
Die Wiederholungskiste holt Tal-Aufgaben beim Ziehen frisch aus `L.content[typ]` (Korrekturen kommen an).
Hilfe-Stufe 3 (die Lösung leuchtet) zählt nicht als „auf Anhieb richtig“ (js/ui.js, `makeApi`).

| typ | Felder | Kind tut |
|---|---|---|
| `silben` | `w: 'Spinn|rad'`, `e: '🧶'`, `decoy?: 'ka'` (Stufe 3) | Silbenkarten in richtiger Reihenfolge antippen/ziehen |
| `blitz` | `w: 'Wolle'`, `no: ['Wolke','Welle']` | Wort kurz sehen, dann unter ähnlichen wiederfinden |
| `kompo` | `parts: ['Schaf','wolle']`, `w: 'Schaf|wol|le'`, `e?`, `decoy?: ['Korb']` | Wortteile zusammensetzen (parts.join == Wort ohne `|`, Groß/klein beachten) |
| `luecke` | `s: 'Der Korbmacher flicht einen _.'`, `ok: 'Korb'`, `no: ['Kopf','Korn']` | passendes Wort für die Lücke antippen |
| `puzzle` | `s: 'Der Töpfer formt einen Topf.'`, `chunks?: ['Der Töpfer','formt','einen Topf.']`, `alt?: [[…weitere gültige Reihenfolge…]]` | Wortkarten in die richtige Reihenfolge legen |
| `treppe` | `steps: ['Der Krug.','Der Krug ist rund.', …]`, `check: { s: 'Der Krug ist eckig.', r: false }` | Satz wächst Stufe für Stufe; am Ende Stimmt/Quatsch |
| `tu` | `s: 'Leg die Kerze in den Korb.'`, `things: [{id,e,label,size?}]`, `targets?: [{id,e,label}]`, `ans: { drag: 'kerze', to: 'korb' }` oder `{ tap: 'kerze' }` | Auftrag lesen und in der Szene ausführen |
| `wer` | `s: 'Mia hat ein Lamm. *Es* ist noch klein.'`, `opts: [{t:'Mia',e:'👧'},{t:'Lamm',e:'🐑'}]`, `ok: 1` | markiertes Fürwort: wer ist gemeint? |
| `wfrage` | `text: '…'`, `q: 'Wo wohnt Opa Jo?'`, `a: ['Waldrand']` | Antwortwort im Text antippen |
| `folge` | `steps: ['Satz 1.','Satz 2.','Satz 3.']` (richtige Reihenfolge) | Sätze in die richtige Reihenfolge bringen |
| `echo` | `text: '…'`, `title?` | gleich selbst lesen (oder erst zuhören, mit Markierung) → Selbsteinschätzung |
| `spur` | `form: 'gerade'|'bogen'|'welle'|'zacke'|'spirale'|'flechtband'`, `say` | Form mit dem Finger nachfahren; danach draußen laufen |

### Übungsform (js/exercises_tal.js → `L.ex[typ] = {...}`)

Wie die fünf alten Formen in js/exercises.js: `pick(level, placeId)`, `render(api)`,
`help(api, stufe 1–3)`, `label(item)`. Werkzeuge: `L.ex.util`. `pick` liefert Items mit
eindeutigem `key` (`typ:id`) und benutzt `util.withBox(placeId, items, n, keyOf, typ)`.

### Kunst (js/art_tal.js)

`L.art.sheets.tal = { points: {id:[x,y]}, pathD, background() }` (Karte 1000×1500),
`L.art.addScene(id, fn)` (Szene 240×160, Inhalt ohne Himmel/Hügel – die kommen aus
`sceneBase`), `L.art.addStamp(id, {motif, cut})` (100×100). Bausteine: `L.art.kit`.

### Erweiterungen (js/winter.js → `L.ext.push({...})`)

Haken: `mapOverlay`, `mapExtras`, `afterMap`, `greeting`, `suggest`, `outdoor`,
`endCards`, `afterEnd`, `bookParts`, `afterBook` (siehe Kopf von js/ui.js).
Eigener Speicher: `L.store.get().ext.winter`.
