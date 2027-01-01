# Handwerksspiele für Dorf und Handwerkertal (Januar 2027)

**Warum:** Jeder Ort im Dorf hatte eine feste Übungsform und einen Gast je Jahreszeit. Nach wenigen Tagen kannte man alles.
**Was:** Zehn neue Spiele, jedes aus der Arbeit eines Ortes. Jeder Ort hat drei davon und wechselt **bei jeder Runde**.

| Ort | Spiele | Ort | Spiele |
|---|---|---|---|
| hof | nest, mehrzahl, faehrte | schaeferei | mehrzahl, faehrte, muehlrad |
| garten | ernte, flechten, wabe | weberei | weben, flechten, nest |
| muehle | muehlrad, ernte, nest | korb | scherben, weben, ernte |
| werkstatt | bauplan, scherben, flechten | toepferei | scherben, bauplan, muehlrad |
| wald | faehrte, wabe, bauplan | imkerei | wabe, mehrzahl, weben |

Technik: `app/js/exercises_zunft.js` (`L.zunft.plan(ort)`, `L.zunft.mische`), eingehängt in `pickItems` (`js/ui.js`). Runden abwechselnd: vertraute
Aufgaben + Gast der Jahreszeit + ein Handwerksspiel, dann vertraute Aufgaben + zwei Handwerksspiele. Speicher nur `ext.zunft` (zuletzt Gespieltes).
Keine ids, Orte, Stempel geändert. Stimme: Gerätestimme.

## Inhalte schreiben

Muster für jedes Spiel: `tools/zunft_muster.js`. Dateien: `app/js/zunft_a.js` bis `zunft_d.js`, gleicher Aufbau wie das Muster (`add(typ, liste)`),
ES5, einfache Anführungszeichen für Strings. Je Spiel **45 Aufgaben, 15 je Stufe** (`lvl` 1–3). ids kurz: `a1`, `a2` … (je Spiel eindeutig).
Prüfen: `node tools/pruefe_zunft.mjs app/js/zunft_a.js --soll 15` (0 Fehler; Hinweise einzeln ansehen, begründete dürfen bleiben).

**Für wen:** ein Kind der 2./3. Klasse, das mühsam liest und schnell entmutigt ist. Ton: ruhig, warm, Waldorf, Natur und Handwerk. Echte Dinge,
sachlich richtig, keine Ironie, keine Noten, keine Marken, keine Technik, nichts Beängstigendes, nichts Gefährliches zum Nachmachen.
Welt: Hof mit Hühnern, Garten, Mühle und Backhaus, Werkstätten, Wald; Schäferei, Weberei, Korbmacherei, Töpferei, Imkerei. Alle vier Jahreszeiten mischen.
Jede Aufgabe hat **genau eine** richtige Lösung. Deutsche Rechtschreibung und Silbentrennung nach Duden. Emoji nur aus `tools/emoji_erlaubt.txt`;
das Bild muss eindeutig das Wort zeigen. Keine `<` `>` `{` `}`, im Text keine geraden Anführungszeichen (sonst „…“).

Stufen: 1 = kurze, lautgetreue Wörter, Sätze bis 9 Wörter · 2 = längere Wörter, Sätze bis 11 Wörter · 3 = zusammengesetzte Wörter, Sätze bis 14 Wörter, ein Denkschritt mehr.

- **nest** `{ words: ['Hen|ne', …] }` – 4–6 Wörter, Sprechsilben mit `|`, mindestens zwei verschiedene Silbenzahlen (St. 1: 1–2, St. 2: 1–3, St. 3: 2–4). Nur Wörter mit eindeutiger Silbenzahl; ein einzelner Vokal am Anfang zählt als Silbe beim Sprechen (A|mei|se). Keine Wörter wie Familie, Linie.
- **ernte** `{ text, things: [{e,t}], need: [3,1,0] }` – `need` in derselben Reihenfolge wie `things` (0 = bleibt liegen). 3/4/5–6 Dinge. St. 2: auch „kein“ und „Die … bleiben liegen“. St. 3: ein Denkschritt (doppelt so viele, für jedes Kind eins, alles außer …). Höchstens 6 je Ding. Rollen: Garten, Backhaus, Werkstatt, Korb packen.
- **muehlrad** `{ ende: 'aus', echt: ['Haus','Maus'], quatsch: ['Waus'] }` – gleiches Ende, 3–4 echte und 2–3 Quatschwörter. Quatschwörter dürfen in keiner Form echte Wörter sein (auch nicht klein geschrieben, gebeugt, mundartlich oder als Name) und nicht anstößig klingen. St. 1 einfacher Anlaut, St. 2 Anlaut mit zwei Buchstaben, St. 3 mit Sch/Str/Spr/Pf oder zweisilbig.
- **bauplan** `{ teile: [{e,t}], plan: [{ s, t: teil-nr, pos: 0–8 }] }` – Brett 3×3, `pos` 0 oben links, 2 oben rechts, 4 Mitte, 6 unten links, 8 unten rechts. 3/4/4–5 Sätze. Nur eindeutige Ortsangaben („nach oben links“, „ganz in die Mitte“, „nach unten in die Mitte“, „in der Mitte nach rechts“). Ab St. 2 auch „direkt über/unter“, „links/rechts neben“ zu einem Teil, das schon liegt. Jeder Satz nennt das Teil (`t` wörtlich, ohne Artikel). St. 1 ein Ablenker-Teil höchstens, sonst 1–2.
- **faehrte** `{ wer: [{e,t}] (4/5/6), hin: [{ s, raus: [nr] }], ok }` – Tiere, Pflanzen, Werkzeuge, Leute. Jeder Hinweis schließt genau die in `raus` aus; **alle anderen noch übrigen müssen sicher passen**. Am Ende bleibt nur `ok`. Sachlich wasserdicht, für Kinder bekannt. Hinweise mit „Es …“ oder „Dieses Tier …“.
- **mehrzahl** `{ e, ein: 'ein Schaf', viele: 'Schafe', no: ['Schafen','Schafs'] }` – `no`: zwei falsche, glaubhafte Formen, die auf „viele …“ nicht passen und nicht richtig sind. St. 2/3 schreibt das Kind das Wort: nur Wörter mit genau einer richtigen Mehrzahl (keine Doppelformen), auch Umlaute (Hühner, Äpfel).
- **weben** `{ text, muster: ['rot','blau'] }` – Farben: rot, blau, gelb, grün, weiß, braun, orange, lila, rosa, grau. 3–4 / 5–6 / 6–9 Fäden. Der Text beschreibt die Reihenfolge eindeutig. Abwechslungsreich erzählen (ein Schal für Opa, ein Band in den Farben des Herbstes …), nicht 15-mal „Zuerst … dann“. Jede Farbe im Text kommt im Muster vor.
- **flechten** `{ paare: [['Die Henne','legt ein Ei.'], …] }` – 3 Paare (St. 3: 3–4). Jeder Anfang passt **nur** zu seinem Ende: jede falsche Kombination muss grammatisch oder im Sinn klar falsch sein. St. 2 mit und/aber/denn, St. 3 mit weil/wenn/damit/obwohl/bis.
- **scherben** `{ words: [{ w: 'Ker|ze', e: '🕯️' }] }` – 2/3/3–4 Wörter aus Sprechsilben, Bild zeigt genau das Wort. St. 1 zweisilbig, St. 3 drei- und viersilbig.
- **wabe** `{ buch: ['R','O',…] (5–7), woerter: [{ w: 'ROSE', h: 'Eine Blume mit Dornen' }] (2/3/3–4), auch: ['TOR'] }` – jeder Buchstabe aus `buch` je Wort höchstens so oft, wie er in `buch` steht. Hinweis führt zu genau einem Wort. Großbuchstaben, kein ß. Jeder Buchstabe wird gebraucht. `auch`: möglichst **alle** anderen geläufigen Wörter, die man legen kann (auch kleine wie ROT, SO, ER), ohne Anstößiges.
