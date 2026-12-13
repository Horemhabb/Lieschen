# Lieschen 2.0 – „Der Jahreskreis“ (Bauplan, Dezember 2026)

Arbeitsgrundlage für die dritte große Ausbaustufe. Grundlage: Konzept A „Jahreskreis“,
mit Schwerpunkt **neues Aussehen** und **neue Übungsformen**. Ziel: insgesamt etwa
fünfmal so viel wie heute. Recherche: `docs/recherche/lesedidaktik.md`,
`docs/recherche/waldorf-winter-handwerk.md`. Schnittstellen der bisherigen Formen:
`docs/ERWEITERUNG-TAL.md` (gilt weiter).

## Feste Regeln (für alle, die mitbauen)

1. **Fortschritt bleibt.** Speichername `lieschen-app-v1`, Adresse, alle bisherigen Orts-,
   Blatt- und Kapitel-ids (`hof garten muehle werkstatt wald schaeferei weberei korb toepferei
   imkerei`, `d0`–`d9`, `t0`–`t9`) und Item-ids bleiben unverändert. Neuer Spielstand kommt
   **nur** nach `L.store.get().ext.<modul>` (nur JSON-Grundwerte, keine Texte mit `<` oder `>`).
   `ext` übersteht Laden, Sichern und Zurückspielen (js/store.js `clean`).
2. **Keine neuen Aufnahmen (Carlotta pausiert).** Neue Texte spricht die Gerätestimme
   (geht automatisch). **Bestehende gesprochene Texte nicht ändern**, sonst passt die
   Aufnahme nicht mehr (js/stimme.js sucht nach dem Wortlaut).
3. **Kein Build-Schritt, alles offline.** Reines HTML/CSS/JS im Stil des Bestands
   (`var`, `function`, kein `class`/Arrow nötig, kein Framework, kein CDN). Neue Dateien in
   `app/index.html` (Reihenfolge!) und in `app/sw.js` (`FILES`, `VERSION` hochzählen) eintragen –
   das macht die Zusammenführung.
4. **Emoji nur bis Unicode 12.0** (läuft ab iOS 13). Im Zweifel ein älteres Emoji nehmen.
5. **Keine persönlichen Angaben.** Das Repo ist öffentlich. Keine Namen oder Details echter
   Kinder oder Familien. Die Begleiterin heißt im Text `{name}`.
6. **Waldorf-Ton:** ruhig, bildhaft, warm, ohne Ironie, ohne Wettbewerb, ohne Zahlen-Belohnungen,
   ohne Druck („Du hast X verpasst“). Natur, Jahreszeiten, Handwerk, Feste, Lieder.
7. **Lesestufen:** Stufe 1 = kurze, lautgetreue Wörter und Sätze bis 5 Wörter; Stufe 2 = Sätze bis
   8 Wörter, häufige Mehrgraphen (sch, ch, ei, ie, eu, au); Stufe 3 = zwei bis vier Sätze,
   zusammengesetzte Wörter, Dehnungs-h, ß, Doppelkonsonanten. Satzanfang groß, Satzende mit Punkt.
8. Prüfen: `node tools/pruefe_inhalte.mjs` muss ohne Fehler durchlaufen.

## Jahreszeiten und Kartenblätter

`L.store.season()` liefert `'fruehling' | 'sommer' | 'herbst' | 'winter'` (Testdatum wie beim
Winter: `?datum=2026-04-10`). Ein Blatt mit `season` und `first: true` geht auf, sobald das Dorf
ganz offen ist und es die aktuelle Jahreszeit ist; die anderen Jahreszeiten folgen im Lauf des
Jahres (wenn das erste Blatt der Jahreszeit davor ganz offen ist). Das zweite Blatt einer
Jahreszeit hat `after: <erstes Blatt>`. Das Handwerkertal bleibt wie es ist (`after: 'dorf'`).

| Jahreszeit | Datei | erstes Blatt (`first`) | zweites Blatt (`after`) | id-Präfix |
|---|---|---|---|---|
| Frühling | `js/jahr_fruehling.js` | `lenz` | `acker` | `fr` |
| Sommer | `js/jahr_sommer.js` | `see` | `alm` | `so` |
| Herbst | `js/jahr_herbst.js` | `obst` | `ernte` | `he` |
| Winter | `js/jahr_winter.js` | `winterwald` | `lichtmess` | `wi` |

Blatt: `C.sheets.push({ id, name, book, season, first?: true, after?, color })` – `book` = Titel
des Buchteils. Jede Datei: zwei Blätter, **zehn Orte** (fünf pro Blatt, `unlock` 0, 2, 4, 6, 8),
**zwanzig Kapitel** (zehn pro Blatt, `need` 0–9, ids `fr0`–`fr19`), dazu Gedichte/Lieder der Jahreszeit.
Ort-ids beginnen mit dem Präfix und Unterstrich (`fr_bach`). Item-ids beginnen mit dem Präfix
(`frrf1`, `frbild12`). Alle Items einer Jahreszeit tragen `place` (eine Ort-id dieser Datei),
damit Schneeglöckchen nicht im Hochsommer auftauchen.

Ort (wie im Tal): `{ id, sheet, name, acc, to, dat, unlock, color: '#rrggbb', mix: { typ: Anzahl },
intro, outdoor: [4 Sätze], hands: [3 Sätze], fest?: 'Johanni' }`. `mix` mischt zwei bis drei
Formen, mindestens eine davon neu (Tabelle unten), insgesamt 6–8 Aufgaben pro Runde.

## Umfang (heute → Ziel)

| | heute | neu dazu | gesamt |
|---|---|---|---|
| Kartenblätter | 2 | 8 | 10 |
| Orte | 10 | 40 | 50 |
| Übungsformen | 17 | 12 | 29 |
| Aufgaben | 605 | ≥ 2.400 (≥ 600 je Jahreszeit) | ≥ 3.000 |
| Kapitel | 20 | 80 | 100 |
| Lese-Echo-Texte | 8 | 32 | 40 |

## Zwölf neue Übungsformen (`js/exercises_jahr.js`)

Gleiches Muster wie js/exercises_tal.js: `L.ex[typ] = { pick, render, help, label }`, Aufgabenstellung
in `L.content.tasks[typ] = { text, say?, tip, n }`, Lob in `L.content.praise[typ]`. Jeder Eintrag
hat `id`, `lvl` (1–3), `place` (optional, aber in den Jahreszeiten Pflicht), optional `tip`.

| typ | Felder | Kind tut | Lese-Ziel |
|---|---|---|---|
| `bild` | `s: 'Der Regen fällt auf die Tulpen.'`, `opts: ['🌧️🌷','☀️🌷','🌧️🍂']`, `ok: 0` | Satz lesen, passendes Bild (1–3 Emoji) wählen | Sinnentnahme Satz |
| `raetsel` | `lines: ['Ich bin rund und rot.', 'Ich hänge am Baum.']`, `opts: [{t:'Apfel',e:'🍎'},…3]`, `ok: 0` | Rätsel lesen, Lösung wählen | Sinnentnahme Text |
| `vers` | `lines: ['Die Sonne lacht,', 'der Tag erwacht,', 'die Lerche singt,', 'das Bächlein _.']`, `ok: 'springt'`, `no: ['fließt','rauscht']` | Reimwort am Versende einsetzen | Reim + Sinn |
| `sortier` | `cats: [{t:'Frühling',e:'🌷'},{t:'Herbst',e:'🍂'}]`, `words: [{w:'Krokus',c:0},{w:'Kastanie',c:1},…4–8]` | Wörter in zwei (Stufe 3: drei) Körbe legen | Wortbedeutung |
| `paare` | `pairs: [['warm','kalt'],['hell','dunkel'],…3–5]`, `kind: 'gegenteil'|'bild'|'reim'` (bei `bild`: `['Igel','🦔']`) | zusammengehörige Karten finden | Wortschatz |
| `brief` | `from: 'Die Imkerin'`, `text: '…'`, `qs: [{q:'Was soll {name} mitbringen?', opts:['Honig','Kerzen','Wolle'], ok:1}]` | Brief lesen, 1–3 Fragen beantworten | Textverständnis |
| `schlange` | `s: 'Der Hahn kräht laut.'` | Wortschlange (`DERHAHNKRÄHTLAUT`, Stufe 1 mit Groß/klein) an den Wortgrenzen trennen | Wortgrenzen |
| `malen` | `steps: [{s:'Mal den Apfel rot.', obj:'apfel', color:'rot'}]` | Anweisung lesen, Ding im Bild einfärben (Pflanzenfarben) | Handlungsanweisung |
| `legen` | `w: 'Nest'`, `e: '🐣'?`, `decoy?: 'k'` | Wort aus Buchstabenkarten legen (Bild hilft) | Graphem-Folge |
| `rezept` | `title: 'Kräuterquark'`, `text: 'Wir brauchen Quark, Schnittlauch und Salz.'`, `things: [{id:'quark',e:'🥛',label:'Quark'},…5]`, `need: ['quark','schnitt','salz']` | Rezept lesen, die richtigen Zutaten in die Schüssel legen | Liste lesen |
| `praep` | `s: 'Der Igel schläft unter dem Laub.'`, `obj: {e:'🦔',t:'Igel'}`, `ref: {e:'🍂',t:'Laub'}`, `ok: 'unter'`, `opts: ['auf','unter','neben']` | Bild mit der richtigen Lage wählen (auf, unter, neben, in, hinter, vor, über, zwischen) | Lagewörter |
| `wortbild` | `w: 'Schneeglöckchen'`, `opts: ['Schneeglöckchen','Schneeflöckchen','Schneegöckchen']`, `e: '❄️'?` | das richtig geschriebene Wort zum Bild finden (Wortbild-Lesen) | genaues Lesen |

`malen`-Dinge (`obj`): `apfel birne blatt blume baum haus sonne mond stern vogel fisch kerze ei
pilz schmetterling herz tuch boot` – Farben (`color`): `rot gelb blau gruen braun lila orange rosa`.

Die Wiederholungskiste (`util.withBox`) und die dreistufige Hilfe gelten für alle neuen Formen.
Die bisherigen Formen (auch die fünf Dorf-Formen in js/exercises.js) bevorzugen Items mit
`place === placeId`, dann Items ohne `place`; Items für einen anderen Ort werden nicht gezogen.

## Jahreszeitentisch (`js/jahr.js`, Speicher `ext.jahr`)

- Nach jeder Leserunde ein **Fundstück** der Jahreszeit des Orts (Kastanie, Feder, Schneckenhaus,
  Bergkristall …) als Karte am Rundenende (`endCards`). Kein Zähler, keine Zahl.
- Auf der Karte ein Knopf „Jahreszeitentisch“ (`mapExtras`): ein Tisch mit jahreszeitlichem Tuch,
  darauf die Fundstücke der aktuellen Jahreszeit; das Kind darf sie verschieben (Lage wird gespeichert).
  Ältere Jahreszeiten liegen in der „Jahreskiste“ zum Anschauen.
- Der Begleiter trägt etwas Jahreszeitliches (Blumenkranz, Strohhut, Schal, Wollmütze) über `L.art`.
- Jahresfeste (Lichtmess 2.2., Ostern, Johanni 24.6., Michaeli 29.9., Erntedank, Martini 11.11.,
  Advent kommt schon aus js/winter.js) als Begrüßung (`greeting`) und Epochen-Vorschlag (`suggest`).

## Neues Aussehen („weniger kindlich, idyllisch-romantisch, Ursprung erkennbar“)

- Bleibt: Begleiter-Tiere, Kartenblatt-Prinzip, Stempel, Buch, Lesefarbe/Schrift Andika für Lesetext.
- Neu: gedämpfte Pflanzenfarben (Krapp, Waid, Reseda, Ocker, Walnuss), Papier- und
  Aquarell-Anmutung (SVG-Filter, sanfte Lasuren, weiche Kanten, Licht von oben), feine Linien statt
  dicker Konturen, Rahmen wie alte Buchtafeln, eine Antiqua für Überschriften (OFL, lokal in `fonts/`).
- Navigation über ein **Jahresrad**: Statt zehn Reitern ein Rad mit vier Jahreszeiten, Dorf und Tal
  in der Mitte; die aktuelle Jahreszeit leuchtet.
- Muss auf Handy und iPad, hoch und quer, gut aussehen und bedienbar bleiben (Tippflächen ≥ 44 px).

## Wer baut was (Dateien)

| Bereich | Dateien |
|---|---|
| Speicher, Jahreszeiten, Prüfung, Zusammenführung | `js/store.js`, `tools/pruefe_inhalte.mjs`, `index.html`, `sw.js`, Tests |
| Aussehen + Jahresrad | `css/*.css`, `js/art.js`, `js/art_tal.js`, `js/ui.js`, `fonts/` |
| Neue Übungsformen | `js/exercises_jahr.js`, `js/exercises.js` (nur `place`-Filter), `js/exercises_tal.js` (nur `place`-Filter) |
| Inhalte je Jahreszeit | `js/jahr_fruehling.js`, `js/jahr_sommer.js`, `js/jahr_herbst.js`, `js/jahr_winter.js` |
| Bilder der neuen Blätter | `js/art_jahr.js` |
| Jahreszeitentisch | `js/jahr.js`, `css/jahr.css` |
