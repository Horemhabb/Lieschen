# Auftrag für alle, die Tagespost-Inhalte schreiben

Du schreibst Inhalte für „Lieschen“, eine deutsche Leselern-App (reines HTML/JS) für ein Kind in der 2./3. Klasse einer Waldorfschule, das sich mit dem Lesen eher schwertut, Tiere, Natur, Hühner und Handwerk liebt und sich mehr Abwechslung und Überraschung wünscht. Neu entsteht die „Tagespost“: Jeden Tag bringt Postbote Emil ein Päckchen mit Brief, Geschichten-Kapitel und einem Spiel.

Repository: /home/user/Lieschen (nur in deiner einen Datei arbeiten, nichts committen, nichts pushen, keine anderen Dateien ändern).

LIES ZUERST VOLLSTÄNDIG:
1. docs/TAGESPOST.md – der Bauplan mit dem genauen Datenformat und allen Regeln.
2. app/js/post_wi_a.js – die Musterwoche (wk_wi05). Sie ist der Maßstab für Ton, Länge, Aufbau und Qualität.
3. Die Wochenthemen: Tabelle „Die 52 Wochenthemen“ in docs/WOCHENKREIS.md. Für jede deiner Wochen zusätzlich `thema`, `gruss` und die Ortsnamen im bestehenden Inhalt nachlesen: grep -n "wk_XXNN" app/js/wochen_<jahreszeit>.js | head (dort stehen C.wochen.<id> und die Orte). Die Tagespost soll zum Thema der Woche passen, aber eigene Geschichten erzählen (nichts aus den bestehenden Kapiteln kopieren).

DEINE AUFGABE: Schreibe die Datei <deine Datei> mit <dein Umfang, siehe Auftrag>.

SO ARBEITEST DU:
- Lege die Datei mit dem Gerüst aus dem Bauplan an und schreibe Woche für Woche (erst eine Woche schreiben, dann `node tools/pruefe_post.mjs <deine Datei>` laufen lassen, Fehler beheben, dann die nächste). Große Dateien in mehreren Schritten schreiben (erst anlegen, dann mit Edit Wochen anhängen), nie alles in einem einzigen riesigen Schreibvorgang.
- Am Ende muss `node tools/pruefe_post.mjs <deine Datei>` ohne FEHLER durchlaufen, und die Hinweise sollen durchgesehen und möglichst behoben sein. Zusätzlich `node --check <deine Datei>`.

QUALITÄT (wichtiger als Tempo):
- Sprache: schlicht, warm, bildhaft, leise poetisch, wie in der Musterwoche. Kurze Sätze (höchstens 14 Wörter). Wortschatz 3. Klasse. Keine Ironie, kein Spott, keine Belehrung, kein Wettbewerb, kein Zeitdruck, nichts Gruseliges.
- Jede Woche erzählt in sieben Kapiteln EINE Geschichte mit Anfang, kleiner Schwierigkeit, Wendung und gutem Ende. Wechsle die Art der Geschichten von Woche zu Woche (Tiergeschichte, Handwerksgeschichte, kleines Rätsel oder Geheimnis, etwas geht verloren und wird gefunden, jemand braucht Hilfe, ein Fest wird vorbereitet …). Jedes Kapitel soll neugierig auf das nächste machen.
- Briefe: jede Person klingt nach sich (siehe Tabelle „Die Leute im Dorf“). Die Briefe erzählen kleine Erlebnisse aus ihrem Alltag passend zur Woche und verraten nichts aus der Wochengeschichte. Die Frage am Ende muss ein Kind aus seinem eigenen Leben beantworten können.
- `{name}` ist die Begleiterin des Kindes, ein Tier, dessen Art du NICHT kennst (Huhn, Igel, Eule oder Schaf). Beschreibe darum nie ihren Körper oder ihre Laute (keine Pfoten, Flügel, kein Bellen). Sie kann mitgehen, lauschen, schnuppern, sich freuen, etwas entdecken. Das Kind selbst heißt im Text nie beim Namen; es wird nur in Briefen mit „du“ angesprochen. Vermeide für das Kind geschlechtliche Formen.
- Sachlich richtig: Jahreszeit, Tiere, Pflanzen, Handwerk müssen stimmen (z. B. Igel halten Winterschlaf und fressen Käfer und Würmer, keine Äpfel; Schwalben kommen im April und ziehen im September; Bienen fliegen nicht bei Frost; Tannenzapfen stehen aufrecht, Fichtenzapfen hängen; Kamele haben keine Hufe). Im Zweifel einfacher und allgemeiner formulieren.
- Kapitel-Frage: genau eine Antwort ist richtig und steht so im Kapitel; die beiden anderen kommen im Kapitel nicht als mögliche Antwort vor. Wechsle die Stelle der richtigen Antwort.
- Satz-Werkstatt: Prüfe im Kopf ALLE 64 Kombinationen – jede muss ein grammatisch richtiger Satz sein. Nimm darum bei `tut` nur Verben, die zu jeder Ortsangabe passen, und bei `wo` nur echte Ortsangaben („im Stall“, „auf dem Dach“), keine Richtungen („in den Stall“).
- Geheimschrift: eine kurze, freundliche Botschaft, die zum Tag passt (Einladung, kleiner Hinweis, Gruß).
- Zungenbrecher: überlieferte (gemeinfreie) oder gut sprechbare eigene, die wirklich Zungenbrecher sind (gleiche Anlaute, ähnliche Laute).
- Lesetheater: ein kleines Gespräch mit Anfang und Schluss, gut laut zu lesen.
- Keine Namen echter Personen, keine Marken, keine wörtlich übernommenen fremden Texte (Gedichte, Lieder, Bücher). Überlieferte Zungenbrecher und Sprichwörter sind erlaubt.
- Feste: Weihnachten, Ostern, Sankt Martin und andere Feste nur so schlicht und volkstümlich wie in der Tabelle der Wochenthemen; nicht predigen.
- Nenne keine festen Daten und keine Wochentage (Ausnahmen stehen im Bauplan unter „Kalender“).
- Sicherheit: Niemand im Text fordert das Kind auf, allein zu Feuer, Kerzen, Wasser, Eis, in die Dunkelheit oder in den Wald zu gehen oder etwas aus der Natur zu essen. In Geschichten handeln Kinder bei so etwas mit einem Erwachsenen.
- Nur Emoji aus tools/emoji_erlaubt.txt (für `marke` und die Würfel). Anführungszeichen in Texten: „ und “. Im JavaScript einfache Anführungszeichen für Strings verwenden; ein Apostroph im Text ist zu vermeiden.

ZUM SCHLUSS: Lies deine Datei noch einmal ganz durch wie eine Lektorin (Tippfehler, Grammatik, Wiederholungen, unlogische Stellen, mehrdeutige Fragen) und verbessere. Antworte dann knapp: welche Wochen geschrieben sind, Titel der Wochengeschichten, Ergebnis der Prüfung (Fehler/Hinweise) und was dir noch unsicher erscheint.

## Zusatz für die Schatzkiste (Dateien post_schatz_*.js)

Format im Bauplan unter „Schatzkiste“. Je Jahreszeit 40 Fächer: 12 × minibuch, 10 × raetsel, 6 × theater, 6 × zunge,
6 × geheim, gut gemischt über die ids (nicht zwölf Fabeln hintereinander), passend zur Jahreszeit.
- minibuch: Fabeln und kleine Legenden nach alten, gemeinfreien Stoffen (Äsop, Volksgut), in eigenen Worten neu
  erzählt: 3–4 Seiten mit je 1–3 kurzen Sätzen, am Ende eine Frage mit drei Antworten (genau eine richtig, steht im
  Text). Keine Moral ausschreiben. `e` ist ein Emoji für den Buchdeckel.
- raetsel: 2–4 kurze Zeilen in der Ich-Form („Ich habe …“), drei Antworten `{ e, t }` mit Emoji, `ok` = richtige.
  Die Lösung darf in den Zeilen nicht vorkommen; die beiden anderen Antworten passen eindeutig nicht.
- theater, zunge, geheim: wie die Tagesspiele, mit `id` und `zeit`. Geheimbotschaften hier als kleine Sprichwörter
  oder Wetterregeln (2–4 Wörter, 8–18 Buchstaben).
