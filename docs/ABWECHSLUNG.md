# Abwechslung für Dorf und Handwerkertal (Dezember 2026)

Beobachtung: Dorf und Handwerkertal sind immer gleich. Nach zwei, drei Tagen kennt ein Kind
viele Aufgaben dort schon, während sich der Jahreskreis weiterdreht. Lösung in zwei Teilen,
beide im Waldorf-Ton (ruhig, ohne Zähler, ohne „verpasst“):

1. **Jahreszeiten-Aufgaben für Dorf und Tal** (`js/heimat_<jahreszeit>.js`): Jeder der zehn Orte
   bekommt je Jahreszeit eigene Aufgaben in seinen bekannten Übungsformen **und** eine
   **Gast-Übungsform**, die nur in dieser Jahreszeit mitspielt. Im Winter liest das Kind am Hühnerhof
   also Reime über Schnee und dazu einen Brief der Bäuerin; im Frühling Küken-Reime und
   Buchstaben-Legen. Alle drei Monate ist ein Ort wieder anders.
2. **Das Tagesgeheimnis** (`js/tagesfund.js`, Speicher `ext.tagesfund`): Jeden Tag ist auf dem
   Dorf- oder Talblatt etwas Kleines versteckt (Feder, Nuss, Schneckenhaus …), an einer anderen
   Stelle. Wer es findet, liest ein kleines Rätsel des Tages. Die Lösung ist ein Fundstück für den
   Jahreszeitentisch. Dazu der Wochentag im Waldorf-Rhythmus (Farbe und Korn des Tages).
   Wer es nicht findet, verpasst nichts: Am nächsten Tag liegt ein neues da.

## Regeln (gelten weiter wie in docs/JAHRESKREIS.md)

- Fortschritt bleibt: keine ids, Orte, Stempel ändern. Neuer Spielstand nur in `ext.tagesfund`.
- Bestehende Texte nicht ändern (Aufnahmen von Carlotta hängen am Wortlaut).
- Emoji nur bis Unicode 12, keine `<` `>` in Texten, Lesestufen 1–3 wie im Bauplan.
- Prüfen: `node tools/pruefe_inhalte.mjs`.

## Technik

- Feld `season` an einer Aufgabe (`'fruehling' | 'sommer' | 'herbst' | 'winter'`), immer zusammen
  mit `place`. `U.byLevel` (js/exercises.js) zieht Aufgaben mit `season` nur in ihrer Jahreszeit und
  mischt sie abwechselnd mit den festen Aufgaben (halb neu, halb vertraut).
- `place.seasonMix = { winter: { brief: 2 }, … }`: Gast-Übungsform je Jahreszeit; `pickItems` in
  js/ui.js hängt sie an den normalen `mix` an.
- Datei-Muster:

```js
(function (L) {
  'use strict';
  var C = L.content, SE = 'winter';
  function add(typ, place, list) {
    list.forEach(function (x) { x.place = place; x.season = SE; });
    C[typ] = (C[typ] || []).concat(list);
  }
  function gast(place, mix) {
    var p = C.place(place); p.seasonMix = p.seasonMix || {}; p.seasonMix[SE] = mix;
  }
  // … add('reim', 'hof', [ … ]); gast('hof', { brief: 2 }); add('brief', 'hof', [ … ]);
  C.tagesfund = C.tagesfund || {};
  C.tagesfund[SE] = [ /* Rätsel im raetsel-Format */ ];
})(window.L = window.L || {});
```

## Umfang je Jahreszeit

| Ort | feste Formen (neue Aufgaben) | Gast F / S / H / W |
|---|---|---|
| hof (Hühnerhof) | reim 15 | legen / bild / raetsel / brief |
| garten (Gemüsegarten) | ieei 15 | malen / rezept / sortier / wortbild |
| muehle (Mühle und Backhaus) | anlaut 15 | schlange / praep / rezept / vers |
| werkstatt (Werkstätten) | genau 15 | brief / wortbild / legen / raetsel |
| wald (Wald und Wiese) | rf 15 | raetsel / vers / praep / bild |
| schaeferei | silben 8, blitz 8 | paare / sortier / brief / legen |
| weberei | puzzle 8, treppe 8 | bild / malen / wortbild / schlange |
| korb | kompo 8, luecke 8 | sortier / raetsel / vers / praep |
| toepferei | tu 8, wer 8 | praep / legen / malen / rezept |
| imkerei | wfrage 8, folge 8 | vers / brief / bild / paare |

Gast-Form: 9 Aufgaben (3 je Stufe), `gast(ort, { form: 2 })`. Tagesrätsel: 21 je Jahreszeit
(7 je Stufe). Zusammen etwa 245 neue Aufgaben je Jahreszeit, rund 980 im Jahr.
