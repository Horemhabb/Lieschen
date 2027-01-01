# Lieschen 4 – „Die Tagespost“ (Bauplan, Januar 2027)

Ausgangslage: Die App wirkt zu statisch. Es dauert zu lange, bis etwas Neues kommt, und es gibt zu wenig
Überraschung. Gewünscht sind neue Spiele zum **Selbst-Schreiben** und zum **Erzählen und Vorlesen**.

Die Regeln aus `docs/JAHRESKREIS.md` („Feste Regeln“) und `docs/WOCHENKREIS.md` gelten weiter: Speichername und
alle ids bleiben; neuer Spielstand nur in `L.store.get().ext.<modul>`; kein Build-Schritt, kein Framework, kein CDN,
Stil `var`/`function`; Emoji nur aus `tools/emoji_erlaubt.txt`; keine Namen oder Angaben echter Personen;
Waldorf-Ton (ruhig, bildhaft, warm, ohne Wettbewerb, ohne Druck, ohne „verpasst“); keine Zeichen `<` `>` in Texten.

## Die Idee

Jeden Morgen bringt **Postbote Emil** ein kleines Päckchen. Es hat drei Teile und dauert etwa zehn Minuten:

1. **Ein Brief** von jemandem aus dem Dorf. Am Ende steht eine Frage an das Kind. Es antwortet: mit einem
   fertigen Satz zum Antippen oder selbst geschrieben auf der Lieschen-Tastatur.
2. **Ein Kapitel** der Wochengeschichte (sieben Teile, jeden Tag einer) mit einer Frage zum Text.
3. **Ein Spiel des Tages** – jeden Tag der Woche eine andere Form.

Wer das Päckchen fertig hat, bekommt die **Briefmarke des Tages** fürs Album und einen **Schlüssel** für die
**Schatzkiste** (ein Setzkasten mit 40 Fächern je Jahreszeit; in jedem Fach wartet ein Extra).
Nichts verfällt: Liegengebliebene Post wartet im Postfach. Es gibt keine Serien und keine Zähler für Versäumtes.

## Kalender

Die Post hängt an den Wochenblättern des Wochenkreises: `L.store.week()` liefert das Blatt der Woche (`wk_wi05`)
und ihren ersten Tag; der Tag in der Woche (0–6) wählt den Eintrag. Damit wandern Fasching, Ostern und Pfingsten
von selbst mit. Die 13. Woche einer Jahreszeit ist 7–9 Tage lang: Für Tag 7 und 8 gibt es je Jahreszeit zwei
**Zwischentage** (`P.zwischen.<jahreszeit>`).

**Wichtig für Texte:** Wochen können sich verschieben. Darum nie „heute ist der 3. Februar“ oder „heute ist
Lichtmess“ schreiben, sondern „in diesen Tagen“, „diese Woche“, „bald“. Ausnahmen mit festem Tag (Woche, Tag-Index):
Nikolaus `wk_wi01` Tag 5 · Lucia `wk_wi02` Tag 5 · Heiligabend `wk_wi04` Tag 2 · Silvester `wk_wi05` Tag 2 ·
Neujahr `wk_wi05` Tag 3 · Dreikönig `wk_wi06` Tag 1 · 1. Mai `wk_fr09` Tag 5 · Johanni `wk_so04` Tag 2 ·
Michaeli `wk_he05` Tag 0 · Martini `wk_he11` Tag 1. Wochentage (Montag …) nie nennen: Tag 0 ist kein fester Wochentag.

## Die Leute im Dorf (Absender, Feld `von`)

| id | Anzeige | Gruß | Wer das ist |
|---|---|---|---|
| `emil` | Postbote Emil | Dein | bringt die Post, kennt jeden Weg, sammelt Briefmarken |
| `hanne` | Bäuerin Hanne | Deine | Hof mit Kühen, Hühnern, Acker |
| `anselm` | Müller Anselm | Dein | Wassermühle am Bach, Mehl an der Nase |
| `gesa` | Müllerin Gesa | Deine | backt im Backhaus Brot und Kuchen |
| `jost` | Imker Jost | Dein | Bienen, Honig, Wachs, ruhig und bedächtig |
| `agathe` | Kräuterfrau Agathe | Deine | Kräuter, Tee, weiß viel über Pflanzen |
| `jakob` | Opa Jakob | Dein | Zimmermann im Ruhestand, schnitzt, erzählt von früher |
| `grete` | Oma Grete | Deine | spinnt, strickt, erzählt Märchen |
| `till` | Till | Dein | Nachbarskind, neugierig, mag Rätsel und Geheimnisse |
| `konrad` | Schmied Konrad | Dein | Schmiede, Hufeisen, kräftig und freundlich |
| `ida` | Weberin Ida | Deine | Webstuhl, Wolle, Pflanzenfarben |
| `rosa` | Töpferin Rosa | Deine | Ton, Krüge, Schalen, Brennofen |

Anrede und Schlussformel setzt die App („Hallo Mia!“ … „Deine Bäuerin Hanne“). Der Brieftext ist nur der Inhalt.
`{name}` steht im Text für die Begleiterin des Kindes (ein Tier). Das Kind selbst wird mit „du“ angesprochen.

## Datenformat

Eine Datei je Abschnitt (`app/js/post_<kürzel>.js`), Gerüst:

```js
/* Lieschen – Tagespost: Winter, Wochen 1–7. Format: docs/TAGESPOST.md */
(function (L) {
  'use strict';
  var P = L.post = L.post || {};
  P.wochen = P.wochen || {};

  P.wochen.wk_wi05 = {
    serie: 'Die Glocke im Schnee',      // Titel der Wochengeschichte
    tage: [                             // genau 7 Tage, Index 0–6
      { marke: '🔔', brief: { … }, kapitel: { … }, spiel: { … } },
      …
    ]
  };
})(window.L = window.L || {});
```

Zwischentage: `P.zwischen = P.zwischen || {}; P.zwischen.winter = [ {…}, {…} ];` (gleiches Tagesformat, das Kapitel
ist dort eine abgeschlossene kleine Geschichte).

### Tag

| Feld | Inhalt |
|---|---|
| `marke` | ein Emoji als Motiv der Briefmarke (aus `tools/emoji_erlaubt.txt`), passend zum Tag. In einer Woche sieben verschiedene. |
| `brief` | siehe unten |
| `kapitel` | siehe unten |
| `spiel` | siehe unten. **In jeder Woche kommt jede der sieben Spielformen genau einmal vor**, in wechselnder Reihenfolge. |

### Brief

```js
brief: {
  von: 'gesa',
  text: 'Heute habe ich Neujahrsbrezeln gebacken. Der Teig war weich und warm. Ich habe ihn zu langen Zöpfen geflochten. Eine Brezel liegt für dich am Fenster. Sie duftet nach Butter und ein wenig nach Zimt.',
  frage: 'Was isst du am liebsten zum Frühstück?',
  wahl: ['Ich esse gern Brot mit Honig.', 'Am liebsten mag ich warmen Brei.', 'Ich esse gern ein Ei.'],
  start: 'Am liebsten esse ich',
  woerter: ['Brot', 'Honig', 'Butter', 'Apfel', 'Milch', 'lecker']
}
```

- `text`: 4–6 Sätze, 35–65 Wörter, kein Satz über 14 Wörter. Ein kleines Erlebnis, eine Beobachtung oder eine Bitte
  aus dem Alltag der Person, passend zum Wochenthema. Keine Anrede, kein Schlussgruß. Nicht belehren.
- `frage`: eine offene, freundliche Frage an das Kind, die es aus seinem eigenen Leben beantworten kann.
- `wahl`: drei fertige Antworten (ganze Sätze, 4–9 Wörter). Alle drei sind passend, keine ist „falsch“.
- `start`: Satzanfang zum Selberschreiben (2–5 Wörter, ohne Satzzeichen am Ende).
- `woerter`: 5–6 Hilfswörter, die das Kind beim Schreiben antippen kann (passend zur Frage, richtig groß/klein).
- In einer Woche schreiben mindestens fünf verschiedene Leute.

### Kapitel

```js
kapitel: {
  titel: 'Ein Klang im Wind',
  text: 'Es schneit seit dem Morgen. … (6–10 Sätze)',
  frage: { q: 'Was hört Till im Wind?', opts: ['eine Glocke', 'einen Hund', 'ein Lied'], ok: 0 }
}
```

- Sieben Kapitel erzählen **eine** zusammenhängende Geschichte: Anfang (Tag 0), etwas kommt ins Rollen, eine
  kleine Schwierigkeit, eine Wendung, ein gutes Ende (Tag 6). Jedes Kapitel endet so, dass man wissen will, wie es
  weitergeht – sanft, ohne Angst.
- `text`: 60–110 Wörter, kein Satz über 14 Wörter, Wortschatz der 3. Klasse. Schlichte, bildhafte, leise
  poetische Sprache. Figuren: die Leute im Dorf, Till, Tiere, `{name}`. Keine Gewalt, kein Spott, keine Moralkeule.
- `frage`: eine Frage, deren Antwort wörtlich oder fast wörtlich im Kapitel steht. Drei kurze Antworten
  (1–4 Wörter), genau eine richtig (`ok` = ihr Index), die falschen sind eindeutig falsch, aber nicht albern.
  Die richtige Antwort steht nicht immer an derselben Stelle.
- Sachlich richtig bleiben (Tiere, Pflanzen, Handwerk, Jahreszeit). Igel halten Winterschlaf, Schwalben sind im
  Winter fort, Bienen fliegen nicht bei Frost.

### Die sieben Spiele

```js
// 1. Merk-Diktat: Wort anschauen, merken, mit Plättchen legen; am Ende ein Satz auf der Tastatur
{ typ: 'diktat', woerter: ['Schnee', 'Glocke', 'Stern', 'leise'], satz: 'Die Glocke klingt leise.' }
//    vier Wörter (3–9 Buchstaben, aus Brief oder Geschichte der Woche, richtig groß/klein), ein Satz mit 3–6 Wörtern

// 2. Schilder-Werkstatt: für jemanden im Dorf zwei Schilder abschreiben
{ typ: 'schild', wer: 'gesa', anlass: 'Gesa braucht zwei Schilder für das Backhaus.', texte: ['Frisches Brot', 'Heute Zimtsterne'] }
//    zwei Texte mit je 2–4 Wörtern, höchstens 22 Zeichen, ohne Satzzeichen

// 3. Geheimschrift: eine Botschaft aus Zeichen entschlüsseln
{ typ: 'geheim', von: 'till', botschaft: 'KOMM ZUM STALL' }
//    GROSSBUCHSTABEN, 2–4 Wörter, zusammen 8–18 Buchstaben, nur A–Z Ä Ö Ü (kein ß, keine Satzzeichen)

// 4. Satz-Werkstatt: aus drei Rädern einen eigenen Satz bauen und aufschreiben
{ typ: 'satzbau', wer: ['Der Fuchs', 'Die Bäuerin', 'Das Schaf', 'Der Schneemann'],
  tut: ['schläft', 'tanzt', 'singt ein Lied', 'sucht eine Mütze'], wo: ['im Stall', 'auf dem Dach', 'hinter dem Ofen', 'im Schnee'] }
//    je vier Einträge. JEDE Kombination „wer tut wo.“ muss ein richtiger deutscher Satz sein
//    (wer: Einzahl im Werfall mit Begleiter, groß beginnend; tut: 3. Person Einzahl; wo: Ortsangabe). Quatsch darf sein.

// 5. Zungenbrecher: langsam, mittel, schnell sprechen
{ typ: 'zunge', verse: ['Schneeschaufler schaufeln schnell schweren Schnee.', 'Zwanzig Zwerge zeigen zwei Ziegen den Zaun.'] }
//    zwei Zungenbrecher mit je 4–10 Wörtern; überlieferte oder selbst erfundene, passend zur Woche

// 6. Lesetheater: ein Gespräch mit verteilten Rollen
{ typ: 'theater', titel: 'Am warmen Ofen', rollen: ['Oma Grete', 'Till'],
  zeilen: [[0, 'Komm herein, Till. Draußen ist es kalt.'], [1, 'Danke! Meine Finger sind ganz steif.'], [0, 'Dann halt sie an den Ofen.'], …] }
//    zwei Rollen, 6–10 Zeilen im Wechsel (beginnend mit Rolle 0), jede Zeile höchstens 10 Wörter, ein kleiner Bogen mit Schluss

// 7. Geschichten-Würfel: drei Würfel, daraus eine eigene Geschichte erzählen und den ersten Satz schreiben
{ typ: 'wuerfel',
  wer: [{ e: '🦊', t: 'der Fuchs' }, { e: '👵', t: 'die Oma' }, … genau 6],
  wo:  [{ e: '🏠', t: 'im Stall' }, … genau 6],
  ding: [{ e: '🔔', t: 'eine Glocke' }, … genau 6] }
//    je sechs Bild-Wort-Paare; Emoji aus tools/emoji_erlaubt.txt; `wer` im Werfall mit Begleiter (klein beginnend),
//    `wo` als Ortsangabe, `ding` im Wenfall mit „ein/eine/einen“
```

## Schatzkiste (`app/js/post_schatz1.js`, `post_schatz2.js`)

40 Fächer je Jahreszeit, ids `sk_wi01`–`sk_wi40`, `sk_fr…`, `sk_so…`, `sk_he…`. Jedes Fach ist ein Extra, das man
nach dem Öffnen beliebig oft spielen kann:

```js
P.schatz = P.schatz || [];
P.schatz.push({ id: 'sk_wi01', zeit: 'winter', typ: 'minibuch', e: '🦊',
  title: 'Der Fuchs und die Trauben', pages: ['…', '…', '…'], q: { q: 'Warum geht der Fuchs fort?', opts: ['…', '…', '…'], ok: 1 } });
```

Je Jahreszeit: **12 × `minibuch`** (Fabeln und kurze Legenden, frei nacherzählt; 3–4 Seiten mit je 1–3 Sätzen;
Frage mit drei Antworten), **10 × `raetsel`** (`lines`: 2–4 kurze Zeilen in der Ich-Form, `opts`: drei
`{ e, t }`, `ok`), **6 × `theater`**, **6 × `zunge`**, **6 × `geheim`** (Formate wie oben, zusätzlich `id`, `zeit`).
Fabeln nur nach alten, gemeinfreien Stoffen (Äsop, Volksgut) in eigenen Worten; keine wörtlich übernommenen Texte.

## Prüfen

```sh
node tools/pruefe_post.mjs                 # alle Post-Dateien
node tools/pruefe_post.mjs app/js/post_wi1.js   # nur eine Datei
```

Das Werkzeug prüft Aufbau, Längen, die sieben Spielformen je Woche, Antwort-Indizes, Emoji, verbotene Zeichen,
die Silbentrennung auffälliger Wörter und die Sicherheitsregel (Feuer, Wasser, Dunkelheit nur mit Erwachsenem).
Es muss ohne FEHLER durchlaufen.

## Technik

| Datei | Inhalt |
|---|---|
| `js/tasten.js` | Lieschen-Tastatur (groß, ohne Autokorrektur) und Schreibfeld |
| `js/exercises_post.js` | die sieben Spielformen als `L.ex[typ]` (wie `js/exercises_neu.js`) |
| `js/post.js` | Postfach, Päckchen, Brief und Antwort, Kapitel, Schatzkiste, Mappe (Briefe, Heft, Marken) |
| `js/post_*.js` | Inhalte |
| `css/post.css` | Gestaltung |

Speicher: `ext.post = { v, start, du, lvl, m: { 'JJJJ-MM': '31 Ziffern' }, faecher: [ids], s0 }` (je Tag eine Ziffer: 1 Brief + 2 Kapitel + 4 Spiel, 7 = fertig) und
`ext.heft = { v, briefe: ['JJJJ-MM-TT|an|text'], texte: ['JJJJ-MM-TT|art|text'] }`. Beide bleiben klein
(js/store.js verwirft Erweiterungsdaten mit mehr als 2000 Werten oder Texten über 2000 Zeichen).
Schlüssel = fertige Päckchen + ein Schlüssel je fünf neue Stempel − geöffnete Fächer.
