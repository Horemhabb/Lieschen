# Lieschen 3.0 – „Der Wochenkreis“ (Bauplan, Dezember 2026)

Ausgangslage: Wer die ganze App (Dorf, Tal, alle zehn Jahreszeiten-Blätter) durchgespielt hat, braucht Neues.
Ziele:

1. **Immer nur die aktuelle Jahreszeit.** Die Blätter anderer Jahreszeiten sind versteckt, bis ihre Zeit kommt.
2. **Jede Woche ein neues Thema** (13 Wochen je Jahreszeit, also 52 Themen im Jahr), mit eigenem Kartenblatt,
   eigenen Orten, Aufgaben, Kapiteln und Wochenspruch.
3. **Die nächste Jahreszeit nur als Vorschau** mit „wie lange noch“ (im Winter: „Der Frühling kommt in … “).
4. **Fortschritt bleibt** (Stempel, gelesene Kapitel, Fundstücke, Begleiter, Lesetage). Nichts wird zurückgesetzt.
5. **Robuster, umfangreicher, mehr Übungsformen** (acht neue).
6. **Großer Schritt im Aussehen:** gerenderte Bilder (Blender) im Waldorf-Stil statt flacher SVG-Bildchen.

Die Regeln aus `docs/JAHRESKREIS.md` („Feste Regeln“ 1–8) gelten weiter. Kurz: Speichername und alle
bisherigen ids bleiben; neuer Spielstand nur in `L.store.get().ext.<modul>`; bestehende gesprochene Texte
nicht ändern; kein Build-Schritt, kein Framework, kein CDN, Stil `var`/`function`; Emoji nur bis
Unicode 12.0; keine Namen echter Personen; Waldorf-Ton (ruhig, bildhaft, warm, ohne Wettbewerb, ohne
Druck, ohne „verpasst“); Lesestufen 1–3; keine Zeichen `<` `>` in Texten.

## Wochenrechnung

Meteorologische Jahreszeiten (wie `L.store.season()`): Frühling 1.3.–31.5., Sommer 1.6.–31.8.,
Herbst 1.9.–30.11., Winter 1.12.–28./29.2. Woche n (1–13) = `floor(Tage seit Jahreszeitbeginn / 7) + 1`,
höchstens 13 (die 13. Woche ist 7–9 Tage lang). Testdatum wie bisher `?datum=2026-12-24`.

Beispiel Winter: W1 1.–7.12., W2 8.–14.12., W3 15.–21.12., W4 22.–28.12., W5 29.12.–4.1., W6 5.–11.1.,
W7 12.–18.1., W8 19.–25.1., W9 26.1.–1.2., W10 2.–8.2., W11 9.–15.2., W12 16.–22.2., W13 23.2.–Ende Feb.

**Bewegliche Feste:** Fasching (`wk_wi11`), Ostern (`wk_fr05`) und Pfingsten (`wk_fr12`) wandern mit dem Osterdatum,
die Nachbarwochen rücken auf (`order` in `js/store.js`). `week` im Inhalt ist die Stammwoche; zur Laufzeit liefert
`sheet.week` die Woche des jeweiligen Jahres. Die ids bleiben fest, der Fortschritt hängt am Blatt.

## ids (fest, damit Bild, Inhalt und Technik zusammenpassen)

- Wochenblatt: `wk_<sz><nn>` – `sz` = `fr` | `so` | `he` | `wi`, `nn` = 01–13. Beispiel `wk_wi04`.
- Orte (vier je Woche): `wk_wi04a`, `wk_wi04b`, `wk_wi04c`, `wk_wi04d` (`unlock` 0, 1, 3, 5 – Stempel dieses Blatts).
- Kapitel (zwei je Woche): `wk_wi04k1` (`need` 0), `wk_wi04k2` (`need` 4).
- Aufgaben: `wk_wi04a_<form><n>`, z. B. `wk_wi04a_reim3` (höchstens 40 Zeichen, nur `A-Za-z0-9_-`).

## Inhalte je Woche (Dateien `app/js/wochen_<jahreszeit>.js`)

```js
(function (L) {
  'use strict';
  var C = L.content;
  C.wochen = C.wochen || {};
  // je Woche:
  C.sheets.push({ id: 'wk_wi04', name: 'Weihnacht im Stall', book: 'Winter', season: 'winter', week: 4, color: '#6f8496' });
  C.wochen.wk_wi04 = {
    thema: 'Weihnacht im Stall',             // kurzer Titel
    gruss: 'Diese Woche ist Weihnachten. Im Stall ist es warm, und ein Stern steht über dem Dach.', // Begrüßung auf der Karte
    vorschau: 'Bald ist Weihnachten. Im Stall wird es warm und still.', // ein Satz für die Vorschau der Vorwoche
    spruch: ['Vier Zeilen', 'Wochenspruch', 'zum gemeinsamen', 'Sprechen.'], // Vers der Woche (Stufe 2–3)
    fund: { e: '⭐', t: 'Strohstern' },      // Fundstück der Woche für den Jahreszeitentisch
    szene: 'Kurze Bildbeschreibung für das Bild (Landschaft, Licht, was an den vier Orten zu sehen ist).'
  };
  C.places.push({ id: 'wk_wi04a', sheet: 'wk_wi04', name: 'Der Stall', acc: 'den Stall', to: 'zum Stall', dat: 'dem Stall',
    unlock: 0, color: '#a07850', mix: { reim: 3, dialog: 3 }, intro: '…', outdoor: ['…','…','…','…'], hands: ['…','…','…'],
    bild: 'Was am Ort zu sehen ist (für das Bild): ein Holzstall mit Laterne, Ochs und Esel.' });
  C.reim.push({ id: 'wk_wi04a_reim1', lvl: 1, place: 'wk_wi04a', /* Felder wie die Form */ });
  C.story.push({ id: 'wk_wi04k1', sheet: 'wk_wi04', title: '…', need: 0, text: '…' });
  C.story.push({ id: 'wk_wi04k2', sheet: 'wk_wi04', title: '…', need: 4, text: '…' });
})(window.L = window.L || {});
```

- **Vier Orte je Woche**, jeder mischt **zwei Formen** (`mix`, zusammen 6–7 Aufgaben pro Runde).
  In jeder Woche benutzen mindestens zwei Orte eine der acht neuen Formen (unten). Über die 13 Wochen
  einer Jahreszeit kommen alle 29 alten und 8 neuen Formen vor (außer `spur`, `echo` sparsam).
- **Je Ort mindestens 24 Aufgaben**: je Form und Stufe mindestens 4 (also 2 Formen × 3 Stufen × 4).
  Aufgaben tragen nur `place` (kein `season` – die Orte gibt es ohnehin nur in ihrer Jahreszeit).
- Kapitel: kleine, zusammenhängende Wochengeschichte in zwei Teilen (Stufe 2–3, je 5–9 Sätze),
  mit `{name}` für den Begleiter. Die Geschichten einer Jahreszeit dürfen einen roten Faden haben.
- Ton und Lesestufen wie `docs/JAHRESKREIS.md`. Satzanfang groß, Satzende mit Satzzeichen.
- Nach jeder Woche: `node tools/pruefe_inhalte.mjs` muss ohne Fehler durchlaufen.

### Die 52 Wochenthemen

| W | Winter (wi) | Frühling (fr) | Sommer (so) | Herbst (he) |
|---|---|---|---|---|
| 1 | Advent beginnt: Barbarazweige und Nikolaus | Erwachen: Weidenkätzchen und Märzenbecher | Erdbeerzeit | Apfelernte |
| 2 | Lucia und die Backstube (Plätzchen) | Die Zugvögel kehren heim: Storch und Nestbau | Heuernte auf der Wiese | Kartoffelfeuer auf dem Acker |
| 3 | Wintersonnenwende: die längste Nacht, Hirten auf dem Feld | Pflügen und Säen | Glühwürmchen und Sommernacht | Drachenwind auf dem Stoppelfeld |
| 4 | Weihnacht im Stall | Tagundnachtgleiche: Krokusse und Licht | Johanni: Johannifeuer und Blumenkranz | Michaeli: Mut, Drache und Ritter |
| 5 | Raunächte und Neujahr: Sternennacht, Glocken, Wünsche | Osterzeit: Eier färben mit Pflanzenfarben | Am Bach: Floß, Steine, Staudamm | Erntedank: Erntekrone und Brot |
| 6 | Drei Könige: Sternsinger und Karawane | Aprilwetter: Regenbogen und Pfützen | Kornfeld und Mohnblumen | Most und Traubensaft pressen |
| 7 | Der Eisweiher: Schlittschuh und Eiskristalle | Am Teich: Froschlaich und Kaulquappen | Gewitter und Regenbogen | Pilze im Herbstwald |
| 8 | Spuren im Schnee und das Futterhaus | Kirschblüte und Bienen | Zelten am See | Kastanien und Eicheln: Basteln mit Herbstschätzen |
| 9 | Spinnstube: Wolle am Ofen, Wintermärchen | Maibaum und Walpurgis | Kräuterwiese und Kräutersträuße | Die Zugvögel ziehen fort |
| 10 | Lichtmess: Kerzen ziehen aus Bienenwachs | Löwenzahnwiese | Beim Imker: Honig schleudern | Nebel, Tau und Spinnweben |
| 11 | Fasching: Masken und Narren | Gemüsebeet und Regenwurm | Getreideernte und Strohpuppen | Sankt Martin: Laternen und Teilen |
| 12 | Schneeglöckchen und Schneeschmelze | Pfingsten und Holunderblüte | Sternschnuppennacht | Igel und Wintervorrat |
| 13 | Saatkästchen am Fenster: Warten auf den Frühling | Schafschur und Wolle waschen | Sonnenblumen und Schwalben sammeln sich | Adventskranz binden |

## Die acht neuen Übungsformen (`app/js/exercises_neu.js`, `app/css/neu_ex.css`)

Gleiches Muster wie `js/exercises_jahr.js` (`L.ex[typ] = { pick, render, help, label }`,
`L.content.tasks[typ]`, `L.content.praise[typ]`, Wiederholungskiste, dreistufige Hilfe).
Jeder Eintrag hat `id`, `lvl` 1–3, `place`, optional `tip`. Bilder: Emoji bis Unicode 12.0.

| typ | Felder | Kind tut | Lese-Ziel |
|---|---|---|---|
| `wortleiter` | `start: {w:'Rose', e:'🌹'}`, `steps: [{w:'Hose', e:'👖'}, {w:'Dose', e:'🥫'}]` (je Schritt genau ein Buchstabe anders, gleiche Länge; 1–3 Schritte) | Bild sehen, den einen Buchstaben tauschen (drei Buchstaben-Karten zur Wahl), Leiter klettert hoch | Graphem-Phonem, genaues Lesen |
| `weg` | `text: 'Geh erst zum Brunnen, dann zur Linde und dann zum Tor.'`, `marks: [{id:'brunnen', e:'⛲', label:'Brunnen'}, … 4–6]`, `order: ['brunnen','linde','tor']` | Wegbeschreibung lesen, Orte in der Reihenfolge antippen (kleine Wegkarte) | Handlungsanweisung, Reihenfolge |
| `dialog` | `figs: [{t:'Bäcker', e:'👨‍🍳'}, {t:'Kind', e:'👧'}]`, `lines: [{s:'Ein Brot, bitte.', f:1}, {s:'Hier, noch warm.', f:0}]` (2–4 Zeilen) | Sprechblasen der richtigen Figur zuordnen | wörtliche Rede, Sinn |
| `fehler` | `s: 'Im Winter fällt Schnee vom Himmel.'`, `swap: ['Schnee', 'Klee']`, `no?: ['Schuh']` | Satz wird mit dem falschen Wort gezeigt (Klee); Kind tippt das Quatschwort, dann wählt es das richtige | genaues Lesen, Sinnkontrolle |
| `wortsuche` | `words: ['EIS', 'SCHAL', 'MOND']` (2–4 Wörter, Großbuchstaben, ohne Umlaut-Probleme: Ä Ö Ü erlaubt, ß nicht), `size?: 5|6`, `e?: ['🧊','🧣','🌙']` | Wörter in einem Buchstabengitter finden (waagerecht, Stufe 3 auch senkrecht) | Wortbild, Buchstabenfolge |
| `minibuch` | `title: '…'`, `pages: ['Satz oder zwei.', '…', '…']` (3–4 Seiten), `q: { q: 'Wer…?', opts: ['…','…','…'], ok: 0 }` | kleines Buch blättern und lesen, am Ende eine Frage | Textverständnis, Lesefreude |
| `raus` | `words: ['Apfel', 'Birne', 'Pflaume', 'Schal']`, `odd: 3`, `why: 'Das andere ist Obst.'` | Welches Wort passt nicht dazu? | Wortbedeutung, Oberbegriffe |
| `wortfamilie` | `stamm: 'back'`, `words: ['backen', 'Bäcker', 'Backofen', 'Bach']`, `ok: [0, 1, 2]`, `e?: '🥨'` | Wörter der gleichen Familie sammeln (in den Korb) | Morphologie, Rechtschreibgefühl (Stufe 2–3) |

### Umsetzung der acht Übungsformen (Hinweise für alle, die Inhalte schreiben)

Gebaut in `app/js/exercises_neu.js` und `app/css/neu_ex.css`; Beispiele je Form und Stufe in `tools/test_neu_daten.js`,
zum Anschauen `tools/test_neu.html` (im Repo `python3 -m http.server 8103`, dann `/tools/test_neu.html`).
Die Felder der Tabelle gelten unverändert. Dazu:

- **Liste anlegen:** Die Inhaltsdateien laden vor den Übungsformen, also immer `C.wortleiter = C.wortleiter || [];`
  (ebenso `weg`, `dialog`, `fehler`, `wortsuche`, `minibuch`, `raus`, `wortfamilie`) vor dem ersten `push`.
- **Runde:** Aufgaben je Runde ohne `mix`-Angabe: wortleiter 3, weg 3, dialog 3, fehler 5, wortsuche 2, minibuch 2,
  raus 5, wortfamilie 3 – `mix: { wortsuche: 3 }` am Ort gilt wie bei den anderen Formen.
- **Kaputte Einträge** überspringt die App still (die Runde bleibt heil); `node tools/pruefe_inhalte.mjs` meldet sie als FEHLER.
- **Optionale Felder** (alle Formen: `tip`): `minibuch.e` (ein Bild auf dem Buchdeckel), `wortsuche.e` (je Wort ein Bild,
  gleiche Reihenfolge wie `words`), `wortfamilie.e` (Bild am Schild), `fehler.no` (falsche Angebote für den zweiten Schritt).
- `wortleiter`: Die Stelle des Tauschs und die zwei falschen Buchstaben-Karten findet die App selbst (Stufe 1 deutlich
  verschieden, ab Stufe 2 ähnlich klingend oder aussehend wie b/d/p, m/n, e/i); Karten, die ein anderes bekanntes Wort
  ergäben, werden vermieden. **Jedes Wort braucht ein Bild `e`** – ohne Bild kann das Kind das neue Wort nur am Ohr-Knopf hören.
  Groß/klein zählt nicht als Unterschied (`Hund` → `rund` geht). Wörter bis etwa 6 Buchstaben (Handybreite), kein Wort doppelt.
- `weg`: 4–6 `marks` (jede mit `id`, `e`, `label`), `order` 2–4 Orte daraus; mindestens ein Ort sollte übrig bleiben.
  `label` kurz (bis 12 Zeichen) und möglichst so, wie das Wort im `text` steht (dann kann Hilfe 2 es im Text markieren).
  Die Lage der Orte auf der Karte ist je Aufgabe fest (aus der `id`). Ein Ort darf zweimal vorkommen, aber nicht direkt hintereinander.
- `dialog`: zwei Figuren (drei gehen auch, jede mit `t` und `e`), 2–4 Zeilen in der Reihenfolge des Gesprächs; jede Figur
  sollte etwas sagen. Die Zeilen müssen sich durch den Sinn zuordnen lassen (nicht nur durch Abwechseln).
- `fehler`: `swap[0]` muss genau so (Groß/klein) als eigenes Wort in `s` stehen, getauscht wird das erste Vorkommen;
  `swap[1]` darf nicht im Satz stehen. Erst tippt das Kind das Quatschwort, dann wählt es das richtige Wort
  (Stufe 1: zwei Angebote, sonst drei). Ohne `no` nimmt die App ähnlich aussehende Wörter aus anderen `fehler`-Aufgaben –
  **wenn so ein Wort auch in den Satz passen könnte, bitte `no` angeben** (zwei Wörter, die sicher nicht passen).
- `wortsuche`: nur Großbuchstaben A–Z, Ä, Ö, Ü, kein ß; Wörter höchstens so lang wie `size` (5 oder 6; ohne Angabe 5,
  wenn alles hineinpasst, sonst 6); kein Wort darf in einem anderen stecken. Das Gitter entsteht fest aus der `id`
  (beim Wiederholen gleich), Stufe 1–2 nur waagerecht, Stufe 3 auch senkrecht, nie rückwärts oder schräg; Füllbuchstaben
  ergeben keine Wörter, die in den Inhalten vorkommen. Vorgelesen wird das Wort normal geschrieben (`EIS` → „Eis“).
- `minibuch`: 3–4 Seiten mit je ein bis zwei kurzen Sätzen (auf dem Handy ohne Rollen lesbar, höchstens etwa 170 Zeichen),
  `q.opts` 2–3 Antworten (Stufe 1 zeigt zwei). `{name}` ist erlaubt. Die Antwort muss im Buch stehen.
- `raus`: genau vier Wörter, `why` als ganzer Satz über die drei anderen („Die anderen sind Obst.“) – er wird nach der
  Lösung gezeigt und vorgelesen. Die Karten werden gemischt.
- `wortfamilie`: 3–6 Wörter, mindestens zwei in `ok` und mindestens eines nicht. Der Stamm wird nach der Lösung in den
  Wörtern hervorgehoben, Umlaute zählen wie ihr Grundlaut (`back` – Bäcker); fehlt am Stammende etwas, wird der gemeinsame
  Anfang gezeigt (`schnee` – schneien). Bei Ablaut (fahren – fuhr) gibt es keine Hervorhebung; die Prüfung gibt dann nur einen Hinweis.
- **Hilfe-Stufen** aller acht Formen: 1 Tipp (eigener `tip` oder der allgemeine), 2 eingrenzen (ein falsches Angebot weglegen,
  Silbenfarben, im Text markieren, vorlesen), 3 die Lösung leuchtet – dann zählt die Aufgabe nicht als „auf Anhieb“ und kommt
  in die Wiederholungskiste.

## Technik (Wochenblätter, Vorschau, Fortschritt)

- `L.store.week(d?)` → `{ season, week, start, end, daysLeft, day, id }`; `L.store.nextSeason(d?)` → `{ season, start, daysUntil, weeksUntil, weeks, days, passed, total }`.
- **Sichtbar ist nur die aktuelle Jahreszeit**: Wochenblätter der aktuellen Jahreszeit mit `week ≤ aktuelle Woche`
  sind offen (vergangene Wochen bleiben im Wochenbuch zum Nachspielen); künftige Wochen erscheinen als zarte Vorschau
  („in 3 Tagen“); andere Jahreszeiten sind unsichtbar (nur die nächste als Vorschau mit Countdown).
  Die alten Jahreszeiten-Blätter (`lenz`, `acker`, `see`, `alm`, `obst`, `ernte`, `winterwald`, `lichtmess`) sind
  nur in ihrer Jahreszeit sichtbar (dort wie bisher). Dorf und Tal bleiben immer da.
- Ein Wochenblatt ist offen, sobald das Dorf ganz offen ist (oder Elternschalter „alle Orte offen“).
- **Fortschritt bleibt**: Stempel, Kapitel, Fundstücke bleiben gespeichert, auch für versteckte Blätter.
  Gelesene Kapitel bleiben immer im Buch. Zeigt `s.sheet` auf ein verstecktes Blatt, öffnet die Karte das aktuelle Wochenblatt.
- Bilder: `app/img/wochen/<blattid>.webp` (1000×1500, Karte) und `app/img/wochen/<ortid>.webp` (480×320, Ortsbild).
  Registriert in `app/js/art_wochen.js`: `L.art.sheets[blattid] = { points, pathD, background }`, `L.art.wochenOrt[ortid] = url`.
  Fehlt ein Bild oder lädt es nicht, greift der Aquarell-Ersatz (`L.art.sheetFallback`).

### Umsetzung (Stand Dezember 2026)

**Speicher (`js/store.js`).** Nichts wird gelöscht oder umgeschrieben; der Speichername bleibt `lieschen-app-v1`.
- Wochen: `week()`, `nextSeason()`, `weekStart(n)`, `seasonStart()`, `weekSheetId(season, n)`, `isWeekSheet(sheet)`,
  `weekSheets(season?)`, `currentWeekSheet()`, `homeSheet()` (Blatt für die Startseite), `placesOn(sheetId)`.
  `daysLeft` = Tage bis zur nächsten Woche (mindestens 1). Die 13. Woche ist 6–9 Tage lang (Winter ohne Schalttag: 6).
- `sheetOpen(id)`: Blätter anderer Jahreszeiten sind nie offen (auch nicht mit „alle Orte offen“). Wochenblatt:
  `week ≤ aktuelle Woche` und Dorf ganz offen; „alle Orte offen“ öffnet alle 13 Wochen der aktuellen Jahreszeit.
  Alte Jahreszeiten-Blätter: `first` → Dorf ganz offen, `after` → alle Orte des ersten offen. Die frühere Kette über
  die Jahreszeiten gibt es nicht mehr.
- `sheetPreview(id)` → `null` oder `{ days, week, next }` für künftige Wochen der aktuellen Jahreszeit;
  `sheetVisible(id)` → offen oder Vorschau (andere Jahreszeiten: nie).
- `isOpen(place)`: Orte auf ruhenden Blättern sind zu. Wochenorte zählen die Stempel ihres Blatts (`unlock` 0, 1, 3, 5).
- `chapterOpen(c)`: ein gelesenes Kapitel ist immer offen. `finishRound` meldet keine ruhenden Blätter; öffnet sich
  das Dorf gerade ganz, wird von den Wochenblättern nur das der laufenden Woche als neu gemeldet.
- Neuer Spielstand nur in `ext`: `ext.wochen = { v, seen }` (zuletzt von selbst gezeigtes Wochenblatt),
  `ext.jahr.wk = { blattid: Datum }` (Fundstück der Woche gefunden), `ext.jahr.ruhe/ruheK` (Wochen-Fundstücke, deren
  Inhalt gerade nicht geladen ist – sie verschwinden nicht, sondern kommen zurück).

**Karte und Runde (`js/ui.js`).**
- Start der App und Beginn einer neuen Woche: Die Karte zeigt von selbst das Blatt der laufenden Woche
  (`resolveSheet`). Begrüßung auf einem Wochenblatt = `C.wochen[blatt].gruss`.
- Über der Karte: Knopf `.rad-btn` (Name des Blatts, darunter `.rad-btn-sub` „Winter · 3. Woche“) öffnet den Wochenkreis.
  Unter der Begrüßung `.home-extra` mit `.ws-btn` (Wochenspruch) und `.vs-karte` (Vorschau-Karte).
- Bilder: `L.ui.placeArt(ortid)` liefert `img.ort-bild[data-ort]` (wenn `L.art.wochenOrt[ortid]`), sonst das gezeichnete
  Ortsbild; `L.ui.bindImgs(el, blattid)` hängt an jedes Bild den Ersatz (`span.bild-ersatz` mit SVG). Kartenbild:
  liefert `background()` ein `img`, bekommt `.map` die Klasse `.map-bild` (kein Schnee-Schleier darüber); lädt es nicht,
  kommt `L.ui.sheetFallbackBg(blattid)` und `.map` trägt `.map-ersatz`.
- Buch: je Kartenblatt ein Teil; die Wochenblätter einer Jahreszeit bilden einen Teil („Winter: Woche für Woche“,
  `.book-part-woche`, je Woche `.book-week`, jüngste Woche oben). Ruhende Blätter zeigen nur ihre gelesenen Kapitel.
- Robust: `pickItems` füllt eine Runde aus den anderen Formen des Orts auf, wenn eine Form fehlt oder zu wenig
  Aufgaben hat; ohne spielbare Aufgabe erscheint ein ruhiger Hinweis. Eine Aufgabe, die beim Zeichnen einen Fehler
  wirft, wird übersprungen. Zeichenfunktionen und Haken laufen in `try/catch`.
- Fehlerkarte „Etwas hat geklemmt“ (`L.ui.oops()`, Markup `.klemm-back > .klemm`, Knopf `.klemm-karte`): `js/main.js`
  fängt `error` und `unhandledrejection` (nur Programmfehler nach dem Start) und zeigt die Karte; „Zur Karte“
  zeichnet die Karte neu, beim dritten Mal lädt die App neu. Der Spielstand ist davon nicht berührt.

**Wochenkreis, Vorschau, Wochenspruch (`js/wochen.js`, `css/wochen.css`).** `L.wochen = { openKreis(blattid),
openVorschau(), openSpruch(blattid), homeExtras, bindHome, countdown(), overview(), info(blattid), seen() }`.
- Wochenkreis (`.modal.wk-modal`): `.wk-title`, `.wk-zeit`, `.wk-grid` > `.wk-kreis.wk-zeit-<jahreszeit>` mit Faden
  `.wk-faden`, 13 Perlen `button.wk-perle[data-w]` und der Knospe `.wk-perle.wk-knospe` (nächste Jahreszeit) oben;
  Mitte `button.wk-mitte` mit `.wk-bild` (künftig: `.wk-schleier` + `.wk-mitte-schleier`). Zustände der Perle:
  `.wk-past`, `.wk-now` (leuchtet), `.wk-future`, `.wk-offen`, `.wk-leer` (kein Inhalt), `.wk-sel` (gewählt),
  `.wk-hier`, `.wk-fund` (Fundstück gefunden, zeigt `.wk-perle-e` statt `.wk-perle-nr`), `.wk-ganz` (alle vier Orte
  haben einen Stempel). Daneben `.wk-seite`: `.wk-info` (`.wk-info-k`, `.wk-info-t`, `.wk-info-x`, Knopf `.wk-geh`),
  `.wk-blaetter` > `button.wk-blatt[.on|.locked]` (Dorf, Tal, alte Blätter der Jahreszeit), `.vs-karte.vs-karte-kreis`.
  Tippen wählt eine Woche (Name wird vorgelesen), „Dorthin“ oder die Mitte geht hin. Künftige Wochen: „Kommt in N Tagen“;
  den `vorschau`-Satz zeigt nur die allernächste Woche, spätere bleiben ein Geheimnis.
- Vorschau (`.modal.vs-modal` > `.vs.vs-zeit-<nächste>`): `.vs-fenster` (verschleiertes erstes Wochenbild der nächsten
  Jahreszeit, wenn in `L.art.sheets` eingetragen, sonst Aquarell-Ersatz), `.vs-title`, `.vs-noch` („noch 10 Wochen und
  ein Tag“), `.vs-kette` > `.vs-woche` > `i.vs-korn[.an|.heute]` (ein Korn je Tag der Jahreszeit), `.vs-text`.
  Vorschau-Karte: `.vs-karte` > `.vs-karte-e`, `.vs-karte-wer`, `.vs-karte-wann`, `.vs-mini`.
- Wochenspruch (`.modal.ws-modal` > `.ws`): `.ws-k`, `.ws-title`, `.ws-vers` > `p.ws-zeile[.reading]`, Knopf `.ws-vor`.
- Fundstück der Woche (`js/jahr.js`): Die erste Runde auf einem Wochenblatt bringt `C.wochen[blatt].fund` auf den
  Jahreszeitentisch (Karte `.jt-end-woche`); es trägt die id des Blatts. `L.jahr.weekFound(blattid)`.

**Service Worker (`sw.js`, `VERSION` lieschen-v13).** Programm-Dateien wie bisher gemeinsam je Version; die Dateien
des Wochenkreises und `css/lieschen3.css` gehören fest dazu (`OPTIONAL` ist leer). Bilder unter `img/`
liegen in einem eigenen Speicher (`BILDER` = `lieschen-bilder-v1`, cache-first, übersteht Updates); geändert werden
Bilder über neue Dateinamen oder durch Hochzählen von `BILDER`. `js/main.js` (`warmImages`) holt einmal je
Jahreszeit die Bilder der Wochenblätter und Orte dieser Jahreszeit im Hintergrund.

**Rahmen (`css/lieschen3.css`, zuletzt geladen).** Aquarellpapier (`img/ui/papier.webp`) als Grund, Knöpfe und
Antwortkarten aus hellem Holz (`holz.webp`), Hauptknopf aus Moosfilz (`filz.webp`), Kartenblatt und Ortsbild im
Holzrahmen, Dialoge mit Lesebändchen in der Jahreszeitfarbe. `js/ui.js` (`screen`) setzt `html.zeit-<jahreszeit>`;
daraus kommen `--zeit`, `--zeit-hell`, `--zeit-tief` (und `--wk-zeit*`). Übung: `.runde-band` (Ortsbild der Woche,
sonst Titelbild `img/zeit/<jahreszeit>.webp`); Rundenende: `.end-karte` (Ortsbild als Postkarte, Stempel darauf);
Buch: `.buch-kopf` mit dem Titelbild der Jahreszeit. Vorschau-Kette: 13 Perlen (`.vs-woche.vs-w-vorbei|jetzt|kommt`
mit `perle_<jahreszeit>.webp`), am Ende `.vs-ziel` (Perle der nächsten Jahreszeit), darunter `.vs-tage` mit den
Körnern der laufenden Woche. Lichtspirale/Jahreszeitentisch/Stiefel legt `L.wochen.freiePlaetze` auf Wochenblättern
an eine freie Stelle (gemessen, bei Größenänderung neu). Prüfen: `node tools/test_optik.mjs [--bilder]` (52 Blätter ×
5 Größen: keine Überdeckung, kein waagerechtes Rollen, Tippflächen ≥ 44 px).

**Elternbereich.** Kasten „Diese Woche“ (`.wo-ueber`: Thema, Woche n von 13, Countdown, Hinweis auf den erhaltenen
Fortschritt); die Tabelle zeigt die sichtbaren Blätter, ruhende Blätter mit Stempeln stehen eingeklappt darunter.

**Prüfen.** `node tools/pruefe_wochen.mjs [--streng] [wi|fr|so|he]` (Aufbau der Wochenblätter; fehlende Wochen nur
als Hinweis), `node tools/test_wochen.mjs` (jeder Tag 1.12.2026–30.11.2027, dazu Start, Wochenkreis, Vorschau,
Runde, Bilder-Ersatz, Fehlerkarte auf Handy und iPad), `node tools/test_fortschritt.mjs` (alter und ganz
durchgespielter Stand bleiben erhalten, Sicherung rund). Beide Browser-Tests brauchen
`(cd app && python3 -m http.server 8377)`; fehlende Wochen füllt im Test `tools/wochen_testinhalt.js`.

## Wer baut was

| Bereich | Dateien |
|---|---|
| Technik, Speicher, Jahresrad/Wochenkreis, Vorschau, Robustheit, Service Worker, Tests | `js/store.js`, `js/ui.js`, `js/wochen.js` (neu), `js/jahr.js`, `js/parents.js`, `js/main.js`, `index.html`, `sw.js`, `css/wochen.css` (neu), `tools/test_*.mjs`, `tools/pruefe_wochen.mjs` (neu) |
| Acht neue Übungsformen | `js/exercises_neu.js`, `css/neu_ex.css`, `tools/pruefe_inhalte.mjs` (Prüfregeln der neuen Formen), `tools/test_uebungen.mjs` |
| Bilder (Blender) | `tools/blender/*`, `app/img/**`, `js/art_wochen.js` |
| Inhalte Winter / Frühling / Sommer / Herbst | `js/wochen_winter.js` / `js/wochen_fruehling.js` / `js/wochen_sommer.js` / `js/wochen_herbst.js` |

Ladereihenfolge in `index.html`: `wochen_*.js` nach `jahr_winter.js` (vor `heimat_*.js`), `art_wochen.js` nach
`art_jahr2.js`, `exercises_neu.js` nach `exercises_jahr.js`, `wochen.js` nach `jahr.js`.
