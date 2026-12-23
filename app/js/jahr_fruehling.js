/* Lieschen – jahr_fruehling.js: der Frühling im Jahreskreis (März bis Mai).
 * Zwei Kartenblätter: „Am Bach im Frühling“ (lenz) und „Acker und Saat“ (acker),
 * zehn Orte, die Übungsdaten aller Formen (jede Aufgabe mit place) und
 * zwanzig Kapitel der Geschichte. Waldorf-Epoche: Ackerbau. Feste: Lichtmess-Nachklang,
 * Ostern, Maienfest. Alle Texte sind eigene Inhalte. Silbengrenzen mit „|“.
 * Emoji nur bis Unicode 12 (iOS 13). Läuft nach content_tal.js, vor exercises_jahr.js.
 */
(function (L) {
  'use strict';
  var C = L.content;

  // trägt den Ort in jeden Eintrag einer Liste ein
  function at(place, list) {
    list.forEach(function (x) { x.place = place; });
    return list;
  }
  // hängt an eine Liste an, ohne sie zu ersetzen
  function add(typ, list) {
    C[typ] = C[typ] || [];
    Array.prototype.push.apply(C[typ], list);
  }

  /* ---------- Kartenblätter ---------- */
  C.sheets.push(
    { id: 'lenz', name: 'Am Bach im Frühling', book: 'Wenn das Eis am Bach taut', season: 'fruehling', first: true, color: '#8a9f7e' },
    { id: 'acker', name: 'Acker und Saat', book: 'Vom Pflug zum Maienkranz', season: 'fruehling', after: 'lenz', color: '#a68d62' }
  );

  /* ---------- Orte: Am Bach im Frühling ---------- */
  C.places.push(
    {
      id: 'fr_bach', sheet: 'lenz', name: 'Am Weidenbach', acc: 'den Weidenbach', to: 'zum Weidenbach', dat: 'dem Weidenbach',
      unlock: 0, color: '#7f9a8c', mix: { bild: 3, legen: 2, anlaut: 2 },
      intro: 'Am Bach taut das letzte Eis. Die Weiden tragen silberne Kätzchen, und das Wasser gluckert wieder. Lies genau, dann siehst du die Bilder vor dir.',
      outdoor: [
        'Geh zu einer Pfütze oder mit einem Erwachsenen an einen Bach. Hörst du das Wasser? Wie klingt es?',
        'Such eine Weide mit Kätzchen. Streich ganz sacht darüber. Sind sie weich?',
        'Wirf mit einem Erwachsenen ein Blatt in einen Bach und lauf ein Stück mit ihm mit.',
        'Such am Wasser drei Steine: einen runden, einen flachen und einen glatten.'
      ],
      hands: [
        'Stell ein paar Weidenzweige in eine Vase mit Wasser. Nach einigen Tagen wachsen kleine Wurzeln.',
        'Bau aus Rinde, einem Stöckchen und einem Blatt ein kleines Schiff.',
        'Leg mit Kieselsteinen einen Bach auf den Tisch, der sich in Bögen schlängelt.'
      ]
    },
    {
      id: 'fr_wiese', sheet: 'lenz', name: 'Die Krokuswiese', acc: 'die Krokuswiese', to: 'zur Krokuswiese', dat: 'der Krokuswiese',
      unlock: 2, color: '#9a86a8', mix: { wortbild: 3, ieei: 3, blitz: 2 },
      intro: 'Unter den Birken schmilzt der Schnee. Schneeglöckchen läuten ganz leise, und die Krokusse öffnen sich in der Sonne. Schau genau hin, jedes Wort ist eine kleine Blüte.',
      outdoor: [
        'Such die ersten Blumen des Jahres. Welche Farbe haben sie?',
        'Schau am Morgen und am Mittag nach einem Krokus. Ist seine Blüte offen oder zu?',
        'Leg dich auf eine Decke und schau in den Himmel. Welche Vögel hörst du?',
        'Such ein Stück Wiese, auf dem noch Schnee oder Reif liegt, und eins, wo schon Gras wächst.'
      ],
      hands: [
        'Mal mit Wasserfarben einen lila Krokus auf nasses Papier. Die Farbe läuft ganz weich.',
        'Leg eine Zwiebel auf ein Glas mit Wasser, sodass sie es nur berührt. Schau jeden Tag nach den Wurzeln.',
        'Falte aus einem weißen Papier ein kleines Schneeglöckchen.'
      ]
    },
    {
      id: 'fr_teich', sheet: 'lenz', name: 'Am Krötenteich', acc: 'den Krötenteich', to: 'zum Krötenteich', dat: 'dem Krötenteich',
      unlock: 4, color: '#6f8a86', mix: { praep: 3, wer: 2, puzzle: 2 },
      intro: 'Wenn die Abende milder werden, wandern die Kröten zum Teich. Im Wasser liegen Schnüre und Ballen aus Laich. Wo ist wer? Lies es genau.',
      outdoor: [
        'Geh mit einem Erwachsenen an einen Teich und schau still ins Wasser. Siehst du Laich oder kleine Kaulquappen?',
        'Hör am Abend nach draußen. Rufen irgendwo Frösche oder Kröten?',
        'Such mit einem Erwachsenen einen Stein am Ufer. Was wohnt unter ihm? Leg ihn danach behutsam zurück.',
        'Zähl mit einem Erwachsenen, wie viele verschiedene Pflanzen am Ufer wachsen.'
      ],
      hands: [
        'Forme aus Knete eine Kröte mit dicken Augen und kurzen Beinen.',
        'Mal den Weg einer Kröte vom Wald zum Teich auf ein großes Blatt.',
        'Bastle aus einem Stück Pappe ein Schild mit einer Kröte, für eine Krötenwanderung.'
      ]
    },
    {
      id: 'fr_hecke', sheet: 'lenz', name: 'Die Schlehenhecke', acc: 'die Schlehenhecke', to: 'zur Schlehenhecke', dat: 'der Schlehenhecke',
      unlock: 6, color: '#b3a9a0', mix: { raetsel: 2, vers: 2, genau: 2 },
      intro: 'Die Schlehe blüht weiß wie Schnee, noch bevor sie Blätter hat. Tief in der Hecke bauen die Vögel ihre Nester. Hör gut zu, wie sie singen, und lies ihre Rätsel.',
      outdoor: [
        'Such eine Hecke und hör den Vögeln zu. Wie viele verschiedene Stimmen hörst du?',
        'Schau, ob ein Vogel etwas im Schnabel trägt: einen Halm, Moos oder eine Feder.',
        'Such eine Amsel. Hüpft sie oder läuft sie?',
        'Wenn du ein Nest findest, schau es nur von Weitem an. Die Vögel brauchen jetzt Ruhe.'
      ],
      hands: [
        'Leg für die Vögel etwas Moos und trockene Halme auf eine Mauer. Vielleicht holt sie einer für sein Nest.',
        'Forme aus einer Handvoll Heu ein kleines Nest und leg drei Kieselsteine hinein.',
        'Mal einen Zweig mit weißen Schlehenblüten.'
      ]
    },
    {
      id: 'fr_ostern', sheet: 'lenz', name: 'Im Ostergarten', acc: 'den Ostergarten', to: 'in den Ostergarten', dat: 'dem Ostergarten',
      unlock: 8, color: '#c2a46a', mix: { brief: 1, reim: 3, echo: 2 }, fest: 'Ostern',
      intro: 'Im Garten hängen gefärbte Eier an einem Strauß aus Zweigen. Sie sind braun und golden von Zwiebelschalen. Ein Hase sitzt still im Gras. Hier kommt Post, und hier wird gereimt und gelesen.',
      outdoor: [
        'Schneide mit einem Erwachsenen ein paar Zweige für einen Osterstrauß.',
        'Such im Gras nach Spuren von einem Hasen.',
        'Such draußen ein Blatt oder eine kleine Blüte, die du auf ein Ei legen kannst.',
        'Schau, welche Bäume schon grüne Blätter haben.'
      ],
      hands: [
        'Sammle braune Zwiebelschalen. Daraus wird die Farbe für die Eier.',
        'Leg ein kleines Blatt auf ein Ei, wickle einen alten Strumpf darum und färbe es mit einem Erwachsenen.',
        'Säe Kresse in eine Schale. Bis Ostern wird ein kleines grünes Nest daraus.'
      ]
    }
  );

  /* ---------- Orte: Acker und Saat ---------- */
  C.places.push(
    {
      id: 'fr_acker', sheet: 'acker', name: 'Der Pflugacker', acc: 'den Pflugacker', to: 'zum Pflugacker', dat: 'dem Pflugacker',
      unlock: 0, color: '#9c7a58', mix: { sortier: 2, rf: 3, folge: 2 },
      intro: 'Das Pferd zieht den Pflug, und die Erde bricht in braunen Schollen auf. Hoch oben singt die Lerche. Erst pflügen, dann säen: Hier kommt alles in die richtige Ordnung.',
      outdoor: [
        'Nimm eine Handvoll Erde. Ist sie krümelig, feucht oder hart? Wie riecht sie?',
        'Such einen Regenwurm und schau ihm zu. Danach setz ihn zurück in die Erde.',
        'Geh an einem Feld entlang. Siehst du die langen Furchen?',
        'Hör in den Himmel. Singt dort eine Lerche?'
      ],
      hands: [
        'Zieh mit einem Stock eine gerade Furche in die Erde oder in den Sand.',
        'Leg Bohnen auf feuchte Watte. Schau jeden Tag, wann sie keimen.',
        'Säe ein paar Körner in einen Topf und gieß sie behutsam.'
      ]
    },
    {
      id: 'fr_kraeuter', sheet: 'acker', name: 'Der Kräutergarten', acc: 'den Kräutergarten', to: 'in den Kräutergarten', dat: 'dem Kräutergarten',
      unlock: 2, color: '#7e9466', mix: { rezept: 2, kompo: 3, silben: 2 },
      intro: 'Im Kräutergarten duftet es nach Schnittlauch, Minze und Melisse. Aus den Kräutern machen wir Quark und Tee. Aus kleinen Wörtern bauen wir lange.',
      outdoor: [
        'Such Brennnesseln. Schau sie nur an, nicht anfassen. Wo wachsen sie gern?',
        'Riech an drei Kräutern. Welches duftet am stärksten?',
        'Such Gänseblümchen und Löwenzahn auf der Wiese.',
        'Schau, ob am Waldrand schon Bärlauch wächst. Pflücken nur mit einem Erwachsenen.'
      ],
      hands: [
        'Zupf mit einem Erwachsenen ein paar Blätter Minze und brüh einen Tee auf.',
        'Schneide Schnittlauch in kleine Röllchen für ein Butterbrot.',
        'Säe Kresse oder Petersilie in einen Blumentopf auf der Fensterbank.'
      ]
    },
    {
      id: 'fr_laemmer', sheet: 'acker', name: 'Die Lämmerweide', acc: 'die Lämmerweide', to: 'zur Lämmerweide', dat: 'der Lämmerweide',
      unlock: 4, color: '#a5ab7c', mix: { paare: 2, luecke: 3, treppe: 2 },
      intro: 'Auf der Weide springen die jungen Lämmer, und ihre Mütter grasen ruhig daneben. Die Obstbäume blühen weiß und rosa. Was gehört zusammen? Was fehlt im Satz?',
      outdoor: [
        'Wenn du Schafe siehst: Findest du ein Lamm, das bei seiner Mutter steht?',
        'Spring auf einer Wiese wie ein Lamm, mit allen vier Beinen zugleich.',
        'Such einen blühenden Obstbaum und riech an den Blüten.',
        'Puste eine Pusteblume aus und schau, wohin die Schirmchen fliegen.'
      ],
      hands: [
        'Klebe auf ein Bild von einem Lamm kleine Flocken aus Watte oder Wolle.',
        'Flicht aus Gänseblümchen einen kleinen Kranz.',
        'Forme aus Wolle oder Watte ein kleines Lamm.'
      ]
    },
    {
      id: 'fr_rain', sheet: 'acker', name: 'Der Blumenrain', acc: 'den Blumenrain', to: 'zum Blumenrain', dat: 'dem Blumenrain',
      unlock: 6, color: '#c49a5e', mix: { malen: 2, tu: 3, spur: 1 },
      intro: 'Am Feldrand blühen Schlüsselblumen und Wiesenschaumkraut. Ein Zitronenfalter gaukelt vorbei. Lies den Auftrag, nimm die Farbe und lass die Wiese leuchten.',
      outdoor: [
        'Such einen Schmetterling und lauf ihm ein paar Schritte nach. Fliegt er gerade oder in Bögen?',
        'Zähl, wie viele Farben auf einem Wiesenrand blühen.',
        'Bleib bei einer Blüte stehen und warte. Kommt eine Biene oder eine Hummel?',
        'Lauf die Form von heute draußen nach, groß und langsam.'
      ],
      hands: [
        'Falte ein Papier in der Mitte. Mal einen Flügel mit dicker Farbe und klapp es zu. Fertig ist ein Schmetterling.',
        'Press eine kleine Blüte zwischen zwei Blättern in einem dicken Buch.',
        'Leg aus Blüten und Blättern ein Bild auf den Boden.'
      ]
    },
    {
      id: 'fr_maien', sheet: 'acker', name: 'Der Maienplatz', acc: 'den Maienplatz', to: 'zum Maienplatz', dat: 'dem Maienplatz',
      unlock: 8, color: '#b88a8e', mix: { schlange: 4, wfrage: 3 }, fest: 'Maienfest',
      intro: 'Mitten im Dorf steht der Maibaum mit einem grünen Kranz und bunten Bändern. Am alten Apfelbaum hängt ein Bienenschwarm wie eine Traube. Lies genau, Wort für Wort.',
      outdoor: [
        'Such einen Baum, der jetzt blüht. Summen Bienen in seinen Blüten?',
        'Lauf mit einem Band oder einem Tuch im Kreis, wie beim Tanz um den Maibaum.',
        'Such Flieder oder Maiglöckchen und riech daran. Maiglöckchen sind giftig, nur anschauen.',
        'Schau am Abend, wie lange es jetzt hell bleibt.'
      ],
      hands: [
        'Binde aus Gräsern und Blumen einen kleinen Maienkranz.',
        'Flicht aus drei bunten Bändern einen Zopf.',
        'Mal einen Maibaum mit Kranz und vielen Bändern.'
      ]
    }
  );

  /* ====================================================================
     Am Weidenbach: Welches Bild passt? · Wort legen · B oder P
     ==================================================================== */
  add('bild', at('fr_bach', [
    { id: 'frbild1', lvl: 1, s: 'Die Ente paddelt.', opts: ['🦆💧', '🦆🌳', '🐸🌳'], ok: 0 },
    { id: 'frbild2', lvl: 1, s: 'Im Bach ist ein Fisch.', opts: ['🐦🌊', '🐟🌊', '🐟🌳'], ok: 1 },
    { id: 'frbild3', lvl: 1, s: 'Heute scheint die Sonne.', opts: ['🌧️', '❄️', '☀️'], ok: 2 },
    { id: 'frbild4', lvl: 1, s: 'Es regnet am Bach.', opts: ['🌧️🌊', '☀️🌊', '❄️🌊'], ok: 0 },
    { id: 'frbild5', lvl: 1, s: 'Ein Frosch sitzt am Ufer.', opts: ['🐟🌿', '🐸🌿', '🐸☁️'], ok: 1 },
    { id: 'frbild6', lvl: 1, s: 'Zwei Enten schwimmen.', opts: ['🦆', '🦢🦢', '🦆🦆'], ok: 2 },
    { id: 'frbild7', lvl: 1, s: 'Ein Vogel trinkt Wasser.', opts: ['🐦💧', '🐦🌰', '🐟💧'], ok: 0 },
    { id: 'frbild8', lvl: 1, s: 'Am Himmel ist ein Regenbogen.', opts: ['☁️', '🌈', '🌙'], ok: 1 },
    { id: 'frbild9', lvl: 1, s: 'Das Boot schwimmt.', opts: ['⛵🌳', '🐟🌊', '⛵🌊'], ok: 2 },
    { id: 'frbild10', lvl: 1, s: 'Die Schnecke kriecht.', opts: ['🐌', '🐇', '🐦'], ok: 0 },
    { id: 'frbild11', lvl: 2, s: 'Die Ente brütet im Schilf.', opts: ['🐔🥚', '🦆🥚', '🦆🐟'], ok: 1 },
    { id: 'frbild12', lvl: 2, s: 'Am Ufer blühen gelbe Sumpfdotterblumen.', opts: ['🌼🌊', '🌷🌊', '🍂🌊'], ok: 0 },
    { id: 'frbild13', lvl: 2, s: 'Das Eis schmilzt in der warmen Sonne.', opts: ['⛄❄️', '🧊🌙', '🧊☀️'], ok: 2 },
    { id: 'frbild14', lvl: 2, s: 'Ein kleiner Vogel badet in der Pfütze.', opts: ['🐦💧', '🐦🌳', '🐸💧'], ok: 0 },
    { id: 'frbild15', lvl: 2, s: 'Der Regen hört auf, und die Sonne kommt.', opts: ['🌧️', '🌦️', '❄️'], ok: 1 },
    { id: 'frbild16', lvl: 2, s: 'Ein Käfer krabbelt über ein grünes Blatt.', opts: ['🐞🍂', '🐌🍃', '🐞🍃'], ok: 2 },
    { id: 'frbild17', lvl: 2, s: 'Im Bach schwimmen drei kleine Fische.', opts: ['🐟🐟🐟', '🐟', '🐸🐸🐸'], ok: 0 },
    { id: 'frbild18', lvl: 2, s: 'Die Bienen fliegen zu den Weidenkätzchen.', opts: ['🐞🌿', '🐝🌿', '🐝❄️'], ok: 1 },
    { id: 'frbild19', lvl: 2, s: 'Ein Igel trinkt am Bach.', opts: ['🦔🍎', '🐇💧', '🦔💧'], ok: 2 },
    { id: 'frbild20', lvl: 2, s: 'Die Frösche quaken laut am Abend.', opts: ['🐸🌙', '🐸☀️', '🦆🌙'], ok: 0 },
    { id: 'frbild21', lvl: 3, s: 'Am Morgen liegt noch Reif auf der Wiese. Am Mittag scheint schon die Sonne.', opts: ['❄️🌙', '❄️☀️', '🌧️🌙'], ok: 1 },
    { id: 'frbild22', lvl: 3, s: 'Nach der Schneeschmelze ist der Bach ganz voll. Das Wasser rauscht und schäumt.', opts: ['💧', '🧊', '🌊🌊'], ok: 2 },
    { id: 'frbild23', lvl: 3, s: 'Die Entenmutter schwimmt voraus. Hinter ihr paddeln zwei Küken.', opts: ['🦆🐥🐥', '🦆🐥', '🐔🐥🐥'], ok: 0 },
    { id: 'frbild24', lvl: 3, s: 'Die Weidenkätzchen sind nicht mehr silbern. Jetzt stäuben sie gelb, und die Bienen kommen.', opts: ['🐝❄️', '🐝🌼', '🐌🌼'], ok: 1 },
    { id: 'frbild25', lvl: 3, s: 'Es ist schon dunkel. Der Mond spiegelt sich im Wasser.', opts: ['☀️🌊', '🌙🌲', '🌙🌊'], ok: 2 },
    { id: 'frbild26', lvl: 3, s: 'Über dem Bach steht ein Regenbogen. Vorher hat es geregnet, jetzt scheint die Sonne.', opts: ['🌈☀️', '🌈❄️', '⛄☀️'], ok: 0 },
    { id: 'frbild27', lvl: 3, s: 'Zwei Schwäne gleiten über den Bach. Eine Ente schwimmt hinterher.', opts: ['🦆🦆🦢', '🦢🦢🦆', '🦢🦆'], ok: 1 },
    { id: 'frbild28', lvl: 3, s: 'Nicht die Ente, sondern der Frosch springt ins Wasser.', opts: ['🦆💧', '🐸🌳', '🐸💧'], ok: 2 }
  ]));

  add('legen', at('fr_bach', [
    { id: 'frleg1', lvl: 1, w: 'Er|le' },
    { id: 'frleg2', lvl: 1, w: 'I|gel', e: '🦔' },
    { id: 'frleg3', lvl: 1, w: 'Tal' },
    { id: 'frleg4', lvl: 1, w: 'U|fer' },
    { id: 'frleg5', lvl: 1, w: 'Tau', e: '💧' },
    { id: 'frleg6', lvl: 1, w: 'Ne|bel', e: '🌫️' },
    { id: 'frleg7', lvl: 1, w: 'Lu|pe', e: '🔍' },
    { id: 'frleg8', lvl: 1, w: 'Ra|be', e: '🐦' },
    { id: 'frleg9', lvl: 2, w: 'Molch' },
    { id: 'frleg10', lvl: 2, w: 'Hecht', e: '🐟' },
    { id: 'frleg11', lvl: 2, w: 'Teich', e: '🌊' },
    { id: 'frleg12', lvl: 2, w: 'Sumpf' },
    { id: 'frleg13', lvl: 2, w: 'Wei|de', e: '🌳' },
    { id: 'frleg14', lvl: 2, w: 'Moos' },
    { id: 'frleg15', lvl: 2, w: 'Kie|sel' },
    { id: 'frleg16', lvl: 2, w: 'Frosch', e: '🐸' },
    { id: 'frleg17', lvl: 3, w: 'Bach|stel|ze', e: '🐦', decoy: 'f' },
    { id: 'frleg18', lvl: 3, w: 'Pfüt|ze', e: '💧', decoy: 'b' },
    { id: 'frleg19', lvl: 3, w: 'Eis|vo|gel', e: '🐦', decoy: 'f' },
    { id: 'frleg20', lvl: 3, w: 'Brü|cke', e: '🌉', decoy: 'g' },
    { id: 'frleg21', lvl: 3, w: 'Quel|le', decoy: 'k' },
    { id: 'frleg22', lvl: 3, w: 'Strö|mung', decoy: 'h' },
    { id: 'frleg23', lvl: 3, w: 'Schnee|schmel|ze', e: '❄️', decoy: 's' }
  ]));

  add('anlaut', at('fr_bach', [
    { id: 'fran1', w: 'Birke', e: '🌳', lvl: 1 },
    { id: 'fran2', w: 'Borke', lvl: 1 },
    { id: 'fran3', w: 'Pollen', lvl: 1 },
    { id: 'fran4', w: 'Bast', lvl: 1 },
    { id: 'fran5', w: 'Beet', e: '🌱', lvl: 1 },
    { id: 'fran6', w: 'Pumpe', lvl: 1 },
    { id: 'fran7', w: 'Bach|lauf', e: '🏞️', lvl: 2 },
    { id: 'fran8', w: 'Bläu|ling', e: '🦋', lvl: 2 },
    { id: 'fran9', w: 'Bläss|huhn', e: '🐦', lvl: 2 },
    { id: 'fran10', w: 'plät|schern', e: '💦', lvl: 2 },
    { id: 'fran11', w: 'Buch|fink', e: '🐦', lvl: 2 },
    { id: 'fran12', w: 'Primel', e: '🌸', lvl: 2 },
    { id: 'fran13', s: 'Der _iber baut eine Burg aus Ästen.', w: 'Biber', lvl: 3 },
    { id: 'fran14', s: 'Über den Bach führt ein schmaler _fad.', w: 'Pfad', lvl: 3 },
    { id: 'fran15', s: 'Am Ufer _lüht die Sumpfdotterblume.', w: 'blüht', lvl: 3 },
    { id: 'fran16', s: 'Die _uche bekommt zarte Blätter.', w: 'Buche', lvl: 3 },
    { id: 'fran17', s: 'Im Schilf _iepst ein Entenküken.', w: 'piepst', lvl: 3 },
    { id: 'fran18', s: 'Die Kinder _lanschen im flachen Wasser.', w: 'planschen', lvl: 3 }
  ]));

  /* ====================================================================
     Krokuswiese: Wortbild · ie oder ei · Blitzwort
     ==================================================================== */
  add('wortbild', at('fr_wiese', [
    { id: 'frwb1', lvl: 1, w: 'Krokus', opts: ['Krokus', 'Krokos', 'Grokus'] },
    { id: 'frwb2', lvl: 1, w: 'Biene', opts: ['Bine', 'Biene', 'Biehne'], e: '🐝' },
    { id: 'frwb3', lvl: 1, w: 'Wiese', opts: ['Wise', 'Wieße', 'Wiese'], e: '🌱' },
    { id: 'frwb4', lvl: 1, w: 'Blume', opts: ['Blume', 'Blumme', 'Plume'], e: '🌼' },
    { id: 'frwb5', lvl: 1, w: 'Sonne', opts: ['Sone', 'Sonne', 'Zonne'], e: '☀️' },
    { id: 'frwb6', lvl: 1, w: 'Wurm', opts: ['Wurn', 'Wuhrm', 'Wurm'], e: '🐛' },
    { id: 'frwb7', lvl: 1, w: 'Birke', opts: ['Birke', 'Birge', 'Bierke'], e: '🌳' },
    { id: 'frwb8', lvl: 1, w: 'Hase', opts: ['Haase', 'Hase', 'Hasse'], e: '🐇' },
    { id: 'frwb9', lvl: 1, w: 'Gras', opts: ['Graß', 'Kras', 'Gras'], e: '🌱' },
    { id: 'frwb10', lvl: 2, w: 'Schnecke', opts: ['Schnecke', 'Schneke', 'Schnegge'], e: '🐌' },
    { id: 'frwb11', lvl: 2, w: 'Veilchen', opts: ['Feilchen', 'Veilchen', 'Veilchem'] },
    { id: 'frwb12', lvl: 2, w: 'Hummel', opts: ['Humel', 'Hummal', 'Hummel'], e: '🐝' },
    { id: 'frwb13', lvl: 2, w: 'Frühling', opts: ['Frühling', 'Früling', 'Frühlink'], e: '🌷' },
    { id: 'frwb14', lvl: 2, w: 'Amsel', opts: ['Amßel', 'Amsel', 'Amsl'], e: '🐦' },
    { id: 'frwb15', lvl: 2, w: 'Knospe', opts: ['Gnospe', 'Knosbe', 'Knospe'] },
    { id: 'frwb16', lvl: 2, w: 'Lerche', opts: ['Lerche', 'Lärche', 'Lerge'], e: '🐦' },
    { id: 'frwb17', lvl: 2, w: 'Regenwurm', opts: ['Regenwum', 'Regenwurm', 'Rehgenwurm'], e: '🐛' },
    { id: 'frwb18', lvl: 2, w: 'Tulpe', opts: ['Tulbe', 'Tulppe', 'Tulpe'], e: '🌷' },
    { id: 'frwb19', lvl: 3, w: 'Schneeglöckchen', opts: ['Schneeglöckchen', 'Schneeglökchen', 'Schneegläckchen'], e: '🔔' },
    { id: 'frwb20', lvl: 3, w: 'Märzenbecher', opts: ['Merzenbecher', 'Märzenbecher', 'Märzenbächer'] },
    { id: 'frwb21', lvl: 3, w: 'Gänseblümchen', opts: ['Gänsebliemchen', 'Gänseblümschen', 'Gänseblümchen'], e: '🌼' },
    { id: 'frwb22', lvl: 3, w: 'Löwenzahn', opts: ['Löwenzahn', 'Löwensahn', 'Lowenzahn'], e: '🌼' },
    { id: 'frwb23', lvl: 3, w: 'Wiesenschaumkraut', opts: ['Wiesenschaumgraut', 'Wiesenschaumkraut', 'Wisenschaumkraut'] },
    { id: 'frwb24', lvl: 3, w: 'Schlüsselblume', opts: ['Schlüßelblume', 'Schlüsselbume', 'Schlüsselblume'] },
    { id: 'frwb25', lvl: 3, w: 'Maulwurfshügel', opts: ['Maulwurfshügel', 'Maulwurfshügal', 'Mauhlwurfshügel'] },
    { id: 'frwb26', lvl: 3, w: 'Sonnenstrahl', opts: ['Sonnenstral', 'Sonnenstrahl', 'Sonenstrahl'], e: '☀️' },
    { id: 'frwb27', lvl: 3, w: 'Haselstrauch', opts: ['Haselstrauh', 'Hasselstrauch', 'Haselstrauch'] }
  ]));

  add('ieei', at('fr_wiese', [
    { id: 'frie1', w: 'piepen', lvl: 1 },
    { id: 'frie2', w: 'Vieh', lvl: 1 },
    { id: 'frie3', w: 'Wiesel', lvl: 1 },
    { id: 'frie4', w: 'frei', lvl: 1 },
    { id: 'frie5', w: 'Keim', lvl: 1 },
    { id: 'frie6', w: 'Weide', lvl: 1 },
    { id: 'frie7', w: 'Eile', lvl: 1 },
    { id: 'frie8', w: 'Fliege', lvl: 1 },
    { id: 'frie9', w: 'sprießen', lvl: 2 },
    { id: 'frie10', w: 'Biegung', lvl: 2 },
    { id: 'frie11', w: 'Bie|nen|korb', lvl: 2 },
    { id: 'frie12', w: 'Veilchen', lvl: 2 },
    { id: 'frie13', w: 'keimen', lvl: 2 },
    { id: 'frie14', w: 'schleichen', lvl: 2 },
    { id: 'frie15', w: 'Zeisig', lvl: 2 },
    { id: 'frie16', w: 'Weizen', lvl: 2 },
    { id: 'frie17', w: 'Kro|kus|wie|se', lvl: 3 },
    { id: 'frie18', w: 'Wei|den|zweig', lvl: 3 },
    { id: 'frie19', w: 'Weiß|dorn', lvl: 3 },
    { id: 'frie20', w: 'Wie|sen|rand', lvl: 3 },
    { id: 'frie21', w: 'Mei|sen|nest', lvl: 3 },
    { id: 'frie22', w: 'Wie|sen|schaum|kraut', lvl: 3 },
    { id: 'frie23', w: 'Wie|sen|pie|per', lvl: 3 },
    { id: 'frie24', w: 'Rei|her|fe|der', lvl: 3 }
  ]));

  add('blitz', at('fr_wiese', [
    { id: 'frbl1', lvl: 1, w: 'Saat', no: ['Staat', 'satt'] },
    { id: 'frbl2', lvl: 1, w: 'Tau', no: ['Bau', 'Tal'] },
    { id: 'frbl3', lvl: 1, w: 'Halm', no: ['Helm', 'Hals'] },
    { id: 'frbl4', lvl: 1, w: 'Beet', no: ['Bett', 'Boot'] },
    { id: 'frbl5', lvl: 1, w: 'Wurm', no: ['Turm', 'warm'] },
    { id: 'frbl6', lvl: 1, w: 'Reif', no: ['Reis', 'rief'] },
    { id: 'frbl7', lvl: 2, w: 'Krokus', no: ['Krokant', 'Kraken', 'Kokos'] },
    { id: 'frbl8', lvl: 2, w: 'Birken', no: ['Birnen', 'Bilder', 'Barken'] },
    { id: 'frbl9', lvl: 2, w: 'Amsel', no: ['Ampel', 'Assel', 'Ameise'] },
    { id: 'frbl10', lvl: 2, w: 'Knospe', no: ['Knolle', 'Knoten', 'Knöpfe'] },
    { id: 'frbl11', lvl: 2, w: 'Lerche', no: ['Lärche', 'lernen', 'Kirche'] },
    { id: 'frbl12', lvl: 2, w: 'Primel', no: ['Pinsel', 'Prise', 'Pudel'] },
    { id: 'frbl13', lvl: 3, w: 'Schneeglöckchen', no: ['Schneeflöckchen', 'Schneeglocke', 'Schellenglocke'] },
    { id: 'frbl14', lvl: 3, w: 'Krokuswiese', no: ['Krokusblüte', 'Kräuterwiese', 'Kuhwiese'] },
    { id: 'frbl15', lvl: 3, w: 'Frühlingssonne', no: ['Frühlingsbote', 'Morgensonne', 'Frühlingsfest'] },
    { id: 'frbl16', lvl: 3, w: 'Birkenstamm', no: ['Birnenstamm', 'Buchenstamm', 'Birkenblatt'] },
    { id: 'frbl17', lvl: 3, w: 'Regenwolke', no: ['Regenwurm', 'Gewitterwolke', 'Regenbogen'] },
    { id: 'frbl18', lvl: 3, w: 'Vogelstimme', no: ['Vogelnest', 'Vogelstimmen', 'Waldstimme'] }
  ]));

  /* ====================================================================
     Am Krötenteich: Wo ist es? · Wer ist gemeint? · Satzpuzzle
     ==================================================================== */
  add('praep', at('fr_teich', [
    { id: 'frpr1', lvl: 1, s: 'Der Frosch sitzt auf dem Blatt.', obj: { e: '🐸', t: 'Frosch' }, ref: { e: '🍃', t: 'Blatt' }, ok: 'auf', opts: ['auf', 'unter', 'neben'] },
    { id: 'frpr2', lvl: 1, s: 'Der Frosch sitzt in einer Pfütze.', obj: { e: '🐸', t: 'Frosch' }, ref: { e: '💧', t: 'Pfütze' }, ok: 'in', opts: ['neben', 'in', 'über'] },
    { id: 'frpr3', lvl: 1, s: 'Der Vogel fliegt über dem Wasser.', obj: { e: '🐦', t: 'Vogel' }, ref: { e: '🌊', t: 'Wasser' }, ok: 'über', opts: ['unter', 'neben', 'über'] },
    { id: 'frpr4', lvl: 1, s: 'Die Kröte sitzt unter dem Blatt.', obj: { e: '🐸', t: 'Kröte' }, ref: { e: '🍃', t: 'Blatt' }, ok: 'unter', opts: ['unter', 'auf', 'hinter'] },
    { id: 'frpr5', lvl: 1, s: 'Die Ente steht neben dem Schilf.', obj: { e: '🦆', t: 'Ente' }, ref: { e: '🌾', t: 'Schilf' }, ok: 'neben', opts: ['über', 'neben', 'in'] },
    { id: 'frpr6', lvl: 1, s: 'Die Schnecke ist hinter dem Pilz.', obj: { e: '🐌', t: 'Schnecke' }, ref: { e: '🍄', t: 'Pilz' }, ok: 'hinter', opts: ['auf', 'vor', 'hinter'] },
    { id: 'frpr7', lvl: 1, s: 'Der Igel sitzt vor dem Busch.', obj: { e: '🦔', t: 'Igel' }, ref: { e: '🌳', t: 'Busch' }, ok: 'vor', opts: ['vor', 'über', 'unter'] },
    { id: 'frpr8', lvl: 1, s: 'Der Käfer sitzt auf der Blume.', obj: { e: '🐞', t: 'Käfer' }, ref: { e: '🌼', t: 'Blume' }, ok: 'auf', opts: ['neben', 'auf', 'unter'] },
    { id: 'frpr9', lvl: 1, s: 'Der Fisch ist unter dem Boot.', obj: { e: '🐟', t: 'Fisch' }, ref: { e: '⛵', t: 'Boot' }, ok: 'unter', opts: ['in', 'über', 'unter'] },
    { id: 'frpr10', lvl: 2, s: 'Die Kröte sitzt zwischen zwei Schilfhalmen.', obj: { e: '🐸', t: 'Kröte' }, ref: { e: '🌾', t: 'Schilf' }, ok: 'zwischen', opts: ['zwischen', 'neben', 'vor'] },
    { id: 'frpr11', lvl: 2, s: 'Die Ente versteckt sich hinter dem Schilf.', obj: { e: '🦆', t: 'Ente' }, ref: { e: '🌾', t: 'Schilf' }, ok: 'hinter', opts: ['vor', 'hinter', 'auf'] },
    { id: 'frpr12', lvl: 2, s: 'Die Mücken tanzen über dem Wasser.', obj: { e: '🦟', t: 'Mücke' }, ref: { e: '🌊', t: 'Wasser' }, ok: 'über', opts: ['in', 'neben', 'über'] },
    { id: 'frpr13', lvl: 2, s: 'Der Frosch springt neben die Ente.', obj: { e: '🐸', t: 'Frosch' }, ref: { e: '🦆', t: 'Ente' }, ok: 'neben', opts: ['neben', 'auf', 'hinter'] },
    { id: 'frpr14', lvl: 2, s: 'Die Schnecke kriecht unter das Blatt.', obj: { e: '🐌', t: 'Schnecke' }, ref: { e: '🍃', t: 'Blatt' }, ok: 'unter', opts: ['auf', 'unter', 'zwischen'] },
    { id: 'frpr15', lvl: 2, s: 'Ein Fisch schwimmt vor dem Boot.', obj: { e: '🐟', t: 'Fisch' }, ref: { e: '⛵', t: 'Boot' }, ok: 'vor', opts: ['unter', 'hinter', 'vor'] },
    { id: 'frpr16', lvl: 2, s: 'Der Marienkäfer krabbelt auf das Schilf.', obj: { e: '🐞', t: 'Marienkäfer' }, ref: { e: '🌾', t: 'Schilf' }, ok: 'auf', opts: ['auf', 'neben', 'unter'] },
    { id: 'frpr17', lvl: 2, s: 'Der Frosch taucht in das Wasser.', obj: { e: '🐸', t: 'Frosch' }, ref: { e: '🌊', t: 'Wasser' }, ok: 'in', opts: ['über', 'in', 'neben'] },
    { id: 'frpr18', lvl: 2, s: 'Die Biene sitzt zwischen zwei Blüten.', obj: { e: '🐝', t: 'Biene' }, ref: { e: '🌼', t: 'Blüte' }, ok: 'zwischen', opts: ['auf', 'über', 'zwischen'] },
    { id: 'frpr19', lvl: 3, s: 'Am Abend wandern die Kröten zum Teich. Eine Kröte wartet hinter dem Busch.', obj: { e: '🐸', t: 'Kröte' }, ref: { e: '🌳', t: 'Busch' }, ok: 'hinter', opts: ['hinter', 'vor', 'neben'] },
    { id: 'frpr20', lvl: 3, s: 'Es ist Nacht. Der Mond steht über dem Teich, und die Frösche quaken.', obj: { e: '🌙', t: 'Mond' }, ref: { e: '🌊', t: 'Teich' }, ok: 'über', opts: ['in', 'über', 'unter'] },
    { id: 'frpr21', lvl: 3, s: 'Die Krötenhelferin trägt einen Eimer. Eine Kröte sitzt neben ihrem Stiefel.', obj: { e: '🐸', t: 'Kröte' }, ref: { e: '👢', t: 'Stiefel' }, ok: 'neben', opts: ['in', 'auf', 'neben'] },
    { id: 'frpr22', lvl: 3, s: 'Der Fisch ist nicht über dem Blatt, sondern unter dem Blatt.', obj: { e: '🐟', t: 'Fisch' }, ref: { e: '🍃', t: 'Blatt' }, ok: 'unter', opts: ['unter', 'über', 'neben'] },
    { id: 'frpr23', lvl: 3, s: 'Der Frosch sitzt nicht auf dem Blatt, sondern vor dem Blatt.', obj: { e: '🐸', t: 'Frosch' }, ref: { e: '🍃', t: 'Blatt' }, ok: 'vor', opts: ['auf', 'vor', 'hinter'] },
    { id: 'frpr24', lvl: 3, s: 'Die Sonne wärmt das Ufer. Eine Eidechse sonnt sich zwischen zwei Grasbüscheln.', obj: { e: '🦎', t: 'Eidechse' }, ref: { e: '🌿', t: 'Gras' }, ok: 'zwischen', opts: ['neben', 'hinter', 'zwischen'] },
    { id: 'frpr25', lvl: 3, s: 'Die Entenmutter schwimmt voraus. Das Küken paddelt hinter ihr her.', obj: { e: '🐥', t: 'Küken' }, ref: { e: '🦆', t: 'Ente' }, ok: 'hinter', opts: ['hinter', 'vor', 'auf'] },
    { id: 'frpr26', lvl: 3, s: 'Ein Schmetterling flattert über die Blumen am Ufer.', obj: { e: '🦋', t: 'Schmetterling' }, ref: { e: '🌼', t: 'Blume' }, ok: 'über', opts: ['unter', 'über', 'in'] },
    { id: 'frpr27', lvl: 3, s: 'Es fängt an zu regnen. Der kleine Käfer krabbelt schnell unter den Pilz.', obj: { e: '🐞', t: 'Käfer' }, ref: { e: '🍄', t: 'Pilz' }, ok: 'unter', opts: ['auf', 'neben', 'unter'] }
  ]));

  add('wer', at('fr_teich', [
    { id: 'frwe1', lvl: 1, s: 'Die Kröte sieht den Teich. *Sie* wandert los.', opts: [{ t: 'Kröte', e: '🐸' }, { t: 'Teich', e: '🌊' }], ok: 0 },
    { id: 'frwe2', lvl: 1, s: 'Der Frosch sitzt im Schilf. *Er* quakt.', opts: [{ t: 'Frosch', e: '🐸' }, { t: 'Schilf', e: '🌾' }], ok: 0 },
    { id: 'frwe3', lvl: 1, s: 'Das Kind sieht eine Ente. *Es* winkt.', opts: [{ t: 'Kind', e: '🧒' }, { t: 'Ente', e: '🦆' }], ok: 0 },
    { id: 'frwe4', lvl: 1, s: 'Die Ente hat ein Küken. *Es* ist gelb.', opts: [{ t: 'Ente', e: '🦆' }, { t: 'Küken', e: '🐥' }], ok: 1 },
    { id: 'frwe5', lvl: 1, s: 'Oma hat einen Korb. *Er* ist voll.', opts: [{ t: 'Oma', e: '👵' }, { t: 'Korb', e: '🧺' }], ok: 1 },
    { id: 'frwe6', lvl: 1, s: 'Der Fisch sieht die Mücke. *Sie* tanzt.', opts: [{ t: 'Fisch', e: '🐟' }, { t: 'Mücke', e: '🦟' }], ok: 1 },
    { id: 'frwe7', lvl: 1, s: 'Die Schnecke kriecht auf ein Blatt. *Es* ist nass.', opts: [{ t: 'Schnecke', e: '🐌' }, { t: 'Blatt', e: '🍃' }], ok: 1 },
    { id: 'frwe8', lvl: 2, s: 'Die Kröte krabbelt unter den Busch. *Er* ist dicht und dunkel.', opts: [{ t: 'Kröte', e: '🐸' }, { t: 'Busch', e: '🌳' }], ok: 1 },
    { id: 'frwe9', lvl: 2, s: 'Der Junge trägt die Kröte über die Straße. *Er* geht ganz vorsichtig.', opts: [{ t: 'Junge', e: '👦' }, { t: 'Kröte', e: '🐸' }], ok: 0 },
    { id: 'frwe10', lvl: 2, s: 'Das Mädchen findet einen Frosch. *Es* staunt.', opts: [{ t: 'Mädchen', e: '👧' }, { t: 'Frosch', e: '🐸' }], ok: 0 },
    { id: 'frwe11', lvl: 2, s: 'Die Entenmutter schwimmt voraus. Die Küken folgen *ihr*.', opts: [{ t: 'Entenmutter', e: '🦆' }, { t: 'Küken', e: '🐥' }], ok: 0 },
    { id: 'frwe12', lvl: 2, s: 'Im Wasser schwimmt ein Fisch. Die Ente sieht *ihn*.', opts: [{ t: 'Wasser', e: '💧' }, { t: 'Fisch', e: '🐟' }, { t: 'Ente', e: '🦆' }], ok: 1 },
    { id: 'frwe13', lvl: 2, s: 'Die Kröten wandern zum Teich. *Sie* wollen dort Laich ablegen.', opts: [{ t: 'Kröten', e: '🐸' }, { t: 'Teich', e: '🌊' }], ok: 0 },
    { id: 'frwe14', lvl: 2, s: 'Die Mücke sitzt auf dem Schilf. Gleich fliegt *sie* weiter.', opts: [{ t: 'Mücke', e: '🦟' }, { t: 'Schilf', e: '🌾' }], ok: 0 },
    { id: 'frwe15', lvl: 3, s: 'Oma und Ben helfen den Kröten. Oma trägt den Eimer, und Ben zählt die Tiere. *Er* schreibt die Zahl in ein Heft.', opts: [{ t: 'Oma', e: '👵' }, { t: 'Ben', e: '👦' }, { t: 'Kröten', e: '🐸' }], ok: 1 },
    { id: 'frwe16', lvl: 3, s: 'Am Ufer steht ein Reiher. Ein Frosch sitzt im Gras. Der Reiher sieht *ihn* nicht.', opts: [{ t: 'Reiher', e: '🐦' }, { t: 'Frosch', e: '🐸' }, { t: 'Gras', e: '🌿' }], ok: 1 },
    { id: 'frwe17', lvl: 3, s: 'Die Ente ruft nach dem Küken. Der Wind ist kalt. *Es* paddelt schnell zu ihr.', opts: [{ t: 'Ente', e: '🦆' }, { t: 'Küken', e: '🐥' }, { t: 'Wind', e: '💨' }], ok: 1 },
    { id: 'frwe18', lvl: 3, s: 'Lena und Opa gehen am Abend zum Teich. Lena entdeckt eine Kröte und zeigt *sie* dem Opa.', opts: [{ t: 'Lena', e: '👧' }, { t: 'Opa', e: '👴' }, { t: 'Kröte', e: '🐸' }], ok: 2 },
    { id: 'frwe19', lvl: 3, s: 'Der Frosch springt ins Wasser. Die Kinder hören es platschen. Dann sehen sie *ihn* wieder auftauchen.', opts: [{ t: 'Frosch', e: '🐸' }, { t: 'Kinder', e: '🧒' }, { t: 'Wasser', e: '💧' }], ok: 0 },
    { id: 'frwe20', lvl: 3, s: 'Die Kaulquappen wachsen im Teich. Zuerst bekommen *sie* Hinterbeine, dann Vorderbeine.', opts: [{ t: 'Kaulquappen', e: '🐸' }, { t: 'Teich', e: '🌊' }], ok: 0 },
    { id: 'frwe21', lvl: 3, s: 'Mia gibt dem Fisch kein Brot. Brot ist nicht gut für *ihn*.', opts: [{ t: 'Mia', e: '👧' }, { t: 'Fisch', e: '🐟' }, { t: 'Brot', e: '🍞' }], ok: 1 }
  ]));

  add('puzzle', at('fr_teich', [
    { id: 'frpu1', lvl: 1, s: 'Die Kröte wandert.', chunks: ['Die', 'Kröte', 'wandert.'] },
    { id: 'frpu2', lvl: 1, s: 'Der Frosch quakt laut.', chunks: ['Der', 'Frosch', 'quakt', 'laut.'] },
    { id: 'frpu3', lvl: 1, s: 'Im Teich ist Laich.', chunks: ['Im', 'Teich', 'ist', 'Laich.'] },
    { id: 'frpu4', lvl: 1, s: 'Die Ente taucht.', chunks: ['Die', 'Ente', 'taucht.'] },
    { id: 'frpu5', lvl: 1, s: 'Das Wasser ist kalt.', chunks: ['Das', 'Wasser', 'ist', 'kalt.'] },
    { id: 'frpu6', lvl: 1, s: 'Wir gehen zum Teich.', chunks: ['Wir', 'gehen', 'zum', 'Teich.'] },
    { id: 'frpu7', lvl: 1, s: 'Der Mond scheint hell.', chunks: ['Der', 'Mond', 'scheint', 'hell.'] },
    { id: 'frpu8', lvl: 2, s: 'Am Abend wandern die Kröten los.', chunks: ['Am Abend', 'wandern', 'die Kröten', 'los.'] },
    { id: 'frpu9', lvl: 2, s: 'Die Kröte trägt ihr Männchen huckepack.', chunks: ['Die Kröte', 'trägt', 'ihr Männchen', 'huckepack.'] },
    { id: 'frpu10', lvl: 2, s: 'Der Krötenlaich liegt in langen Schnüren.', chunks: ['Der Krötenlaich', 'liegt', 'in langen', 'Schnüren.'] },
    { id: 'frpu11', lvl: 2, s: 'Froschlaich liegt in dicken Ballen im Wasser.', chunks: ['Froschlaich', 'liegt', 'in dicken Ballen', 'im Wasser.'] },
    { id: 'frpu12', lvl: 2, s: 'Die Helfer tragen die Kröten über die Straße.', chunks: ['Die Helfer', 'tragen', 'die Kröten', 'über die Straße.'] },
    { id: 'frpu13', lvl: 2, s: 'Aus dem Laich schlüpfen Kaulquappen.', chunks: ['Aus dem Laich', 'schlüpfen', 'Kaulquappen.'] },
    { id: 'frpu14', lvl: 2, s: 'Die Frösche quaken im Schilf.', chunks: ['Die Frösche', 'quaken', 'im Schilf.'] },
    { id: 'frpu15', lvl: 3, s: 'Die Kröten wandern jedes Jahr zu dem Teich, in dem sie geschlüpft sind.', chunks: ['Die Kröten', 'wandern jedes Jahr', 'zu dem Teich,', 'in dem sie geschlüpft sind.'] },
    { id: 'frpu16', lvl: 3, s: 'Am Straßenrand steht ein niedriger Zaun, damit die Kröten nicht auf die Straße laufen.', chunks: ['Am Straßenrand', 'steht ein niedriger Zaun,', 'damit die Kröten', 'nicht auf die Straße laufen.'] },
    { id: 'frpu17', lvl: 3, s: 'Aus den Kaulquappen werden im Sommer kleine Frösche.', chunks: ['Aus den Kaulquappen', 'werden', 'im Sommer', 'kleine Frösche.'] },
    { id: 'frpu18', lvl: 3, s: 'Zuerst wachsen den Kaulquappen die Hinterbeine und dann die Vorderbeine.', chunks: ['Zuerst', 'wachsen den Kaulquappen', 'die Hinterbeine', 'und dann die Vorderbeine.'] },
    { id: 'frpu19', lvl: 3, s: 'In der Dämmerung leuchten die Lampen der Krötenhelfer.', chunks: ['In der Dämmerung', 'leuchten', 'die Lampen', 'der Krötenhelfer.'] },
    { id: 'frpu20', lvl: 3, s: 'Wenn die Abende mild und feucht sind, beginnt die Krötenwanderung.', chunks: ['Wenn die Abende', 'mild und feucht sind,', 'beginnt', 'die Krötenwanderung.'] }
  ]));

  /* ====================================================================
     Schlehenhecke: Rätsel · Vers · Lies genau
     ==================================================================== */
  add('raetsel', at('fr_hecke', [
    { id: 'frrae1', lvl: 1, lines: ['Ich bin schwarz.', 'Mein Schnabel leuchtet gelb.', 'Ich singe am Abend.'], opts: [{ t: 'Amsel', e: '🐦' }, { t: 'Kröte', e: '🐸' }, { t: 'Biene', e: '🐝' }], ok: 0 },
    { id: 'frrae2', lvl: 1, lines: ['Ich bin klein und rot.', 'Ich habe schwarze Punkte.', 'Ich krabble über die Blätter.'], opts: [{ t: 'Erdbeere', e: '🍓' }, { t: 'Marienkäfer', e: '🐞' }, { t: 'Biene', e: '🐝' }], ok: 1 },
    { id: 'frrae3', lvl: 1, lines: ['Ich habe ein Haus.', 'Ich trage es auf dem Rücken.', 'Ich bin langsam.'], opts: [{ t: 'Igel', e: '🦔' }, { t: 'Hase', e: '🐇' }, { t: 'Schnecke', e: '🐌' }], ok: 2 },
    { id: 'frrae4', lvl: 1, lines: ['Ich bin rund.', 'Ich liege im Nest.', 'Bald schlüpft ein Küken aus mir.'], opts: [{ t: 'Ei', e: '🥚' }, { t: 'Ball', e: '⚽' }, { t: 'Apfel', e: '🍎' }], ok: 0 },
    { id: 'frrae5', lvl: 1, lines: ['Ich summe.', 'Ich fliege zu den Blüten.', 'Ich mache Honig.'], opts: [{ t: 'Mücke', e: '🦟' }, { t: 'Biene', e: '🐝' }, { t: 'Marienkäfer', e: '🐞' }], ok: 1 },
    { id: 'frrae6', lvl: 1, lines: ['Ich bin gelb und rund.', 'Ich blühe auf der Wiese.', 'Später werde ich eine Pusteblume.'], opts: [{ t: 'Sonne', e: '☀️' }, { t: 'Zitrone', e: '🍋' }, { t: 'Löwenzahn', e: '🌼' }], ok: 2 },
    { id: 'frrae7', lvl: 1, lines: ['Ich habe lange Ohren.', 'Ich springe über das Feld.'], opts: [{ t: 'Hase', e: '🐇' }, { t: 'Hund', e: '🐕' }, { t: 'Schaf', e: '🐑' }], ok: 0 },
    { id: 'frrae8', lvl: 2, lines: ['Ich baue mein Nest aus Lehm.', 'Ich wohne gern im Stall.', 'Im Herbst fliege ich in den Süden.'], opts: [{ t: 'Fledermaus', e: '🦇' }, { t: 'Schwalbe', e: '🐦' }, { t: 'Biene', e: '🐝' }], ok: 1 },
    { id: 'frrae9', lvl: 2, lines: ['Ich habe viele Stacheln.', 'Ich schnüffle nachts unter der Hecke.', 'Im Frühling wache ich aus dem Winterschlaf auf.'], opts: [{ t: 'Igel', e: '🦔' }, { t: 'Kastanie', e: '🌰' }, { t: 'Maus', e: '🐭' }], ok: 0 },
    { id: 'frrae10', lvl: 2, lines: ['Ich trommle laut an alte Stämme.', 'Ich hole Käfer aus dem Holz.', 'Meine Höhle zimmere ich selbst.'], opts: [{ t: 'Eichhörnchen', e: '🐿️' }, { t: 'Igel', e: '🦔' }, { t: 'Specht', e: '🐦' }], ok: 2 },
    { id: 'frrae11', lvl: 2, lines: ['Ich blühe weiß und sehr früh.', 'Ich habe spitze Dornen.', 'Im Herbst trage ich blaue Früchte.'], opts: [{ t: 'Schlehe', e: '🌸' }, { t: 'Rose', e: '🌹' }, { t: 'Tanne', e: '🌲' }], ok: 0 },
    { id: 'frrae12', lvl: 2, lines: ['Ich wohne am Teich.', 'Ich quake am Abend.', 'Ich kann weit springen.'], opts: [{ t: 'Fisch', e: '🐟' }, { t: 'Frosch', e: '🐸' }, { t: 'Ente', e: '🦆' }], ok: 1 },
    { id: 'frrae13', lvl: 2, lines: ['Ich bin bunt.', 'Früher war ich eine Raupe.', 'Jetzt flattere ich von Blüte zu Blüte.'], opts: [{ t: 'Biene', e: '🐝' }, { t: 'Vogel', e: '🐦' }, { t: 'Schmetterling', e: '🦋' }], ok: 2 },
    { id: 'frrae14', lvl: 2, lines: ['Ich habe eine rote Brust.', 'Ich bin ein kleiner, runder Vogel.', 'Ich singe schon früh am Morgen.'], opts: [{ t: 'Rotkehlchen', e: '🐦' }, { t: 'Marienkäfer', e: '🐞' }, { t: 'Apfel', e: '🍎' }], ok: 0 },
    { id: 'frrae15', lvl: 2, lines: ['Ich bin klein und wohne im Teich.', 'Ich habe einen runden Kopf und einen Schwanz.', 'Später bekomme ich Beine.'], opts: [{ t: 'Fisch', e: '🐟' }, { t: 'Kaulquappe', e: '🐸' }, { t: 'Schnecke', e: '🐌' }], ok: 1 },
    { id: 'frrae16', lvl: 3, lines: ['Ich wohne unter der Erde.', 'Mein Fell ist schwarz und weich.', 'Meine Hände sind wie Schaufeln.', 'Auf der Wiese siehst du meine Hügel.'], opts: [{ t: 'Regenwurm', e: '🐛' }, { t: 'Igel', e: '🦔' }, { t: 'Maulwurf', e: '🐾' }], ok: 2 },
    { id: 'frrae17', lvl: 3, lines: ['Ich bin keine Katze, und doch heiße ich fast so.', 'Ich bin weich und silbern.', 'Ich wachse an einem Baum am Bach.', 'Die Bienen besuchen mich als Erste.'], opts: [{ t: 'Weidenkätzchen', e: '🌿' }, { t: 'Katze', e: '🐈' }, { t: 'Wolke', e: '☁️' }], ok: 0 },
    { id: 'frrae18', lvl: 3, lines: ['Ich bin ein kleiner, brauner Vogel.', 'Ich steige hoch über das Feld.', 'Dabei singe ich ohne Pause.', 'Mein Nest baue ich auf dem Boden.'], opts: [{ t: 'Schwalbe', e: '🐦' }, { t: 'Lerche', e: '🐦' }, { t: 'Eule', e: '🦉' }], ok: 1 },
    { id: 'frrae19', lvl: 3, lines: ['Mein Haus ist aus Wachs.', 'Im Mai ziehe ich mit meiner Königin aus.', 'Dann hänge ich wie eine Traube an einem Ast.'], opts: [{ t: 'Weintraube', e: '🍇' }, { t: 'Vogelnest', e: '🐦' }, { t: 'Bienenschwarm', e: '🐝' }], ok: 2 },
    { id: 'frrae20', lvl: 3, lines: ['Ich bin klein und braun.', 'Ich wohne am Haus, gern unter dem Dach.', 'Ich tschilpe laut und bade gern im Staub.'], opts: [{ t: 'Spatz', e: '🐦' }, { t: 'Maus', e: '🐭' }, { t: 'Taube', e: '🕊️' }], ok: 0 },
    { id: 'frrae21', lvl: 3, lines: ['Im Herbst kam ich als Zwiebel in die Erde.', 'Im Februar schiebe ich mich durch den Schnee.', 'Meine weiße Blüte hängt wie eine kleine Glocke.'], opts: [{ t: 'Tulpe', e: '🌷' }, { t: 'Schneeglöckchen', e: '❄️' }, { t: 'Löwenzahn', e: '🌼' }], ok: 1 }
  ]));

  add('vers', at('fr_hecke', [
    { id: 'frve1', lvl: 1, lines: ['Im Bach, im Bach,', 'die Ente wird _.'], ok: 'wach', no: ['müde', 'still'] },
    { id: 'frve2', lvl: 1, lines: ['Die Biene summt,', 'die Hummel _.'], ok: 'brummt', no: ['fliegt', 'singt'] },
    { id: 'frve3', lvl: 1, lines: ['Der Frosch im Teich', 'springt ins Wasser _.'], ok: 'gleich', no: ['schnell', 'bald'] },
    { id: 'frve4', lvl: 1, lines: ['Im Nest, im Nest,', 'da sitzt die Amsel _.'], ok: 'fest', no: ['still', 'gern'] },
    { id: 'frve5', lvl: 1, lines: ['Es regnet sacht', 'die ganze _.'], ok: 'Nacht', no: ['Woche', 'Zeit'] },
    { id: 'frve6', lvl: 1, lines: ['Der Krokus blüht,', 'die Sonne _.'], ok: 'glüht', no: ['scheint', 'lacht'] },
    { id: 'frve7', lvl: 1, lines: ['Ein Vogel singt,', 'das Bächlein _.'], ok: 'klingt', no: ['rauscht', 'fließt'] },
    { id: 'frve8', lvl: 1, lines: ['Der Wind weht leis,', 'es schmilzt das _.'], ok: 'Eis', no: ['Wasser', 'Schnee'] },
    { id: 'frve9', lvl: 2, lines: ['Schneeglöckchen, weiß und klein,', 'läutet leis den Frühling ein.', 'Läutet hell und läutet lang,', 'horch, da kommt der Amsel _.'], ok: 'Gesang', no: ['Lied', 'Ruf'] },
    { id: 'frve10', lvl: 2, lines: ['Es tropft vom Dach,', 'es gluckert im Bach,', 'die Sonne ist da,', 'der Frühling ist _.'], ok: 'nah', no: ['hier', 'fern'] },
    { id: 'frve11', lvl: 2, lines: ['Kleine Kröte, hüpf geschwind', 'durch den kühlen Abendwind.', 'Hüpf zum Wasser, ruh dich aus,', 'denn der Teich ist dein _.'], ok: 'Haus', no: ['Nest', 'Bett'] },
    { id: 'frve12', lvl: 2, lines: ['Der Vogel baut sein Nest im Strauch,', 'aus Moos und Gras und Federn _.'], ok: 'auch', no: ['viel', 'fein'] },
    { id: 'frve13', lvl: 2, lines: ['Die Schlehe blüht, so weiß wie Schnee,', 'dahinter glitzert still der _.'], ok: 'See', no: ['Teich', 'Bach'] },
    { id: 'frve14', lvl: 2, lines: ['Rotkehlchen mit der roten Brust,', 'du singst so laut, du singst mit _.'], ok: 'Lust', no: ['Freude', 'Kraft'] },
    { id: 'frve15', lvl: 2, lines: ['Im Nest liegen Eier, blau und klein,', 'die Drossel hüllt sie warm _.'], ok: 'ein', no: ['zu', 'auf'] },
    { id: 'frve16', lvl: 2, lines: ['Wenn der Kuckuck ruft im Wald,', 'kommt der Mai, der kommt nun _.'], ok: 'bald', no: ['heute', 'gleich'] },
    { id: 'frve17', lvl: 3, lines: ['Hinter der Hecke, im dichten Strauch,', 'wohnt die Amsel, der Zaunkönig auch.', 'Sie singen am Morgen, sie singen spät,', 'bis über die Hecke der Abendwind _.'], ok: 'weht', no: ['bläst', 'zieht'] },
    { id: 'frve18', lvl: 3, lines: ['Die Lerche steigt ins Himmelszelt', 'und singt hinab auf Wald und _.', 'Sie steigt und singt und singt und steigt,', 'bis sie im Blau sich nicht mehr zeigt.'], ok: 'Feld', no: ['Acker', 'Wiese'] },
    { id: 'frve19', lvl: 3, lines: ['Es knospt und sprießt in Busch und Baum,', 'die Welt erwacht aus ihrem _.', 'Die Knospen springen, eins, zwei, drei,', 'und bald ist auch der Mai dabei.'], ok: 'Traum', no: ['Schlaf', 'Bett'] },
    { id: 'frve20', lvl: 3, lines: ['Die Schwalbe kommt von weit her,', 'sie flog über Land und _.', 'Nun baut sie unter unserm Dach', 'ihr Nest aus Lehm vom nahen Bach.'], ok: 'Meer', no: ['Berg', 'Wald'] },
    { id: 'frve21', lvl: 3, lines: ['Die Hecke trägt ein weißes Kleid,', 'die Blüten duften weit und _.', 'Darunter sitzt der Igel still', 'und weiß genau, was er jetzt will.'], ok: 'breit', no: ['lang', 'hoch'] },
    { id: 'frve22', lvl: 3, lines: ['Leise, leise, Schritt für Schritt,', 'nimm nur deine Augen _.', 'Schau ins Nest von Weitem nur', 'und folge still der Vogelspur.'], ok: 'mit', no: ['auf', 'zu'] },
    { id: 'frve23', lvl: 3, lines: ['Am Morgen, wenn die Sonne lacht,', 'ist schon der ganze Wald _.', 'Die Vögel singen, Ast um Ast,', 'und keiner hält jetzt Mittagsrast.'], ok: 'erwacht', no: ['munter', 'wach'] },
    { id: 'frve24', lvl: 3, lines: ['Ich bin die kleine Meise', 'und singe meine _.', 'Ich hüpfe durch die Hecke', 'und such in jeder Ecke.'], ok: 'Weise', no: ['Lieder', 'Töne'] }
  ]));

  add('genau', at('fr_hecke', [
    { id: 'frge1', lvl: 1, ok: 'Die Amsel singt.', no: ['Die Ampel singt.', 'Die Amsel sinkt.'] },
    { id: 'frge2', lvl: 1, ok: 'Das Nest ist aus Moos.', no: ['Das Nest ist aus Mus.', 'Das Nest ist aus Maus.'] },
    { id: 'frge3', lvl: 1, ok: 'Der Spatz badet.', no: ['Der Spaß badet.', 'Der Platz badet.'] },
    { id: 'frge4', lvl: 1, ok: 'Die Hecke blüht.', no: ['Die Hecke brüht.', 'Die Decke blüht.'] },
    { id: 'frge5', lvl: 1, ok: 'Der Vogel hat Federn.', no: ['Der Vogel hat Fenster.', 'Der Vogel hat Feder.'] },
    { id: 'frge6', lvl: 1, ok: 'Ein Ei liegt im Nest.', no: ['Ein Ei liegt im Rest.', 'Ein Eis liegt im Nest.'] },
    { id: 'frge7', lvl: 1, ok: 'Die Meise pickt.', no: ['Die Meise packt.', 'Die Reise pickt.'] },
    { id: 'frge8', lvl: 2, ok: 'Die Schlehe blüht schon im März.', no: ['Die Schlehe blüht schon im Herz.', 'Die Schlehe glüht schon im März.'] },
    { id: 'frge9', lvl: 2, ok: 'Der Zaunkönig baut ein Nest aus Moos.', no: ['Der Zaunkönig baut ein Nest aus Moor.', 'Der Zaunkönig haut ein Nest aus Moos.'] },
    { id: 'frge10', lvl: 2, ok: 'Das Rotkehlchen singt im Busch.', no: ['Das Rotkehlchen sinkt im Busch.', 'Das Rotkehlchen singt im Bus.'] },
    { id: 'frge11', lvl: 2, ok: 'Die Vögel tragen Halme zum Nest.', no: ['Die Vögel tragen Helme zum Nest.', 'Die Vögel fragen Halme zum Nest.'] },
    { id: 'frge12', lvl: 2, ok: 'Die Amsel sucht einen Wurm.', no: ['Die Amsel sucht einen Turm.', 'Die Amsel sucht einen Wurf.'] },
    { id: 'frge13', lvl: 2, ok: 'Im Nest piepen vier Junge.', no: ['Im Nest piepen vier Zunge.', 'Im Nest pieken vier Junge.'] },
    { id: 'frge14', lvl: 2, ok: 'Der Igel schnuppert an der Hecke.', no: ['Der Igel schnuppert an der Hecht.', 'Der Igel schuppert an der Hecke.'] },
    { id: 'frge15', lvl: 3, ok: 'Die Schwalben kommen im April aus dem Süden zurück.', no: ['Die Schwalben kommen im April aus dem Süden zurecht.', 'Die Schwalben kommen im Apfel aus dem Süden zurück.'] },
    { id: 'frge16', lvl: 3, ok: 'Der Kuckuck legt sein Ei in ein fremdes Nest.', no: ['Der Kuckuck legt sein Ei in ein fremdes Fest.', 'Der Kuckuck legt sein Eis in ein fremdes Nest.'] },
    { id: 'frge17', lvl: 3, ok: 'Die Schlehe blüht, bevor ihre Blätter wachsen.', no: ['Die Schlehe blüht, bevor ihre Blätter waschen.', 'Die Schlehe blüht, bevor ihre Bretter wachsen.'] },
    { id: 'frge18', lvl: 3, ok: 'Der Buchfink schmettert sein Lied vom Zweig.', no: ['Der Buchfink schmettert sein Lid vom Zweig.', 'Der Buchfink schmettert sein Lied vom Zwerg.'] },
    { id: 'frge19', lvl: 3, ok: 'Die Vogeleltern füttern ihre Jungen den ganzen Tag.', no: ['Die Vogeleltern füttern ihre Jungen den ganzen Tank.', 'Die Vogeleltern fühlen ihre Jungen den ganzen Tag.'] },
    { id: 'frge20', lvl: 3, ok: 'In der dichten Hecke sind die Nester gut versteckt.', no: ['In der dichten Decke sind die Nester gut versteckt.', 'In der dichten Hecke sind die Nester gut verschreckt.'] },
    { id: 'frge21', lvl: 3, ok: 'Der Specht trommelt mit dem Schnabel an den Stamm.', no: ['Der Specht trommelt mit dem Schnabel an den Schwamm.', 'Der Speck trommelt mit dem Schnabel an den Stamm.'] }
  ]));

  /* ====================================================================
     Im Ostergarten: Brief · Reime · Lese-Echo
     ==================================================================== */
  add('brief', at('fr_ostern', [
    { id: 'frbr1', lvl: 1, from: 'Die Gärtnerin', text: 'Hallo {name}! Morgen färben wir Eier. Bring bitte Zwiebelschalen mit.',
      qs: [{ q: 'Was braucht die Gärtnerin zum Eierfärben?', opts: ['Zwiebelschalen', 'Mehl', 'Wolle'], ok: 0 }] },
    { id: 'frbr2', lvl: 1, from: 'Der Hase', text: 'Hallo {name}! Ich sitze im Gras hinter dem Haus. Komm leise, dann siehst du mich.',
      qs: [{ q: 'Wo sitzt der Hase?', opts: ['im Teich', 'im Gras', 'auf dem Dach'], ok: 1 }] },
    { id: 'frbr3', lvl: 1, from: 'Die Amsel', text: 'Hallo {name}! In meinem Nest liegen drei Eier. Bitte sei leise am Busch.',
      qs: [{ q: 'Wie viele Eier liegen im Nest?', opts: ['zwei', 'vier', 'drei'], ok: 2 }] },
    { id: 'frbr4', lvl: 1, from: 'Der Gärtner', text: 'Hallo {name}! Die Kresse ist schon gewachsen. Sie steht am Fenster.',
      qs: [{ q: 'Wo steht die Kresse?', opts: ['am Fenster', 'im Keller', 'im Stall'], ok: 0 }] },
    { id: 'frbr5', lvl: 1, from: 'Die Nachbarin', text: 'Hallo {name}! Heute binden wir einen Osterstrauß aus Birkenzweigen. Komm am Nachmittag.',
      qs: [{ q: 'Woraus ist der Osterstrauß?', opts: ['aus Tannenzweigen', 'aus Birkenzweigen', 'aus Stroh'], ok: 1 }] },
    { id: 'frbr6', lvl: 2, from: 'Die Bäckerin', text: 'Hallo {name}! Am Samstag backe ich einen Osterzopf. Dafür brauche ich Eier und Rosinen. Kannst du mir die Eier vom Hof holen?',
      qs: [{ q: 'Was will die Bäckerin backen?', opts: ['einen Osterzopf', 'eine Torte', 'Brötchen'], ok: 0 },
           { q: 'Was soll {name} holen?', opts: ['Rosinen', 'Eier', 'Mehl'], ok: 1 }] },
    { id: 'frbr7', lvl: 2, from: 'Oma', text: 'Hallo {name}! Hast du schon Eier gefärbt? Mit Zwiebelschalen werden sie braun und golden. Mit Roter Bete werden sie rosa. Ich freue mich auf dich.',
      qs: [{ q: 'Womit werden die Eier braun?', opts: ['mit Roter Bete', 'mit Zwiebelschalen', 'mit Spinat'], ok: 1 },
           { q: 'Welche Farbe macht Rote Bete?', opts: ['grün', 'gelb', 'rosa'], ok: 2 }] },
    { id: 'frbr8', lvl: 2, from: 'Der Igel', text: 'Hallo {name}! Ich bin aus meinem Winterschlaf erwacht. Jetzt habe ich großen Hunger. Unter der Hecke finde ich Käfer und Würmer. Besuch mich doch am Abend.',
      qs: [{ q: 'Woraus ist der Igel erwacht?', opts: ['aus dem Winterschlaf', 'aus dem Mittagsschlaf', 'aus dem Teich'], ok: 0 },
           { q: 'Wann soll {name} den Igel besuchen?', opts: ['am Morgen', 'am Mittag', 'am Abend'], ok: 2 }] },
    { id: 'frbr9', lvl: 2, from: 'Die Kinder aus dem Dorf', text: 'Hallo {name}! Am Ostermorgen suchen wir Eier im Garten. Wer eins findet, legt es in den großen Korb. Danach frühstücken wir zusammen.',
      qs: [{ q: 'Wo suchen die Kinder die Eier?', opts: ['im Wald', 'im Garten', 'im Stall'], ok: 1 },
           { q: 'Wohin kommen die Eier?', opts: ['in die Tasche', 'in den Topf', 'in den großen Korb'], ok: 2 }] },
    { id: 'frbr10', lvl: 2, from: 'Die Gärtnerin', text: 'Hallo {name}! Die Tulpen und die Narzissen blühen schon. Ich schneide dir einen bunten Strauß. Bring bitte eine Vase mit, aber keine Schere.',
      qs: [{ q: 'Welche Blumen blühen schon?', opts: ['Rosen und Astern', 'Tulpen und Narzissen', 'Sonnenblumen'], ok: 1 },
           { q: 'Was soll {name} nicht mitbringen?', opts: ['eine Schere', 'eine Vase', 'einen Korb'], ok: 0 }] },
    { id: 'frbr11', lvl: 3, from: 'Der Hase', text: 'Hallo {name}! Ich bin der Hase aus dem Ostergarten. Tagsüber ruhe ich in meiner Sasse. Das ist eine flache Mulde im Feld. Erst in der Dämmerung hoppele ich los und fresse Gras und Kräuter. Meine Jungen kommen schon mit Fell und offenen Augen auf die Welt. Besuch mich, aber ganz leise.',
      qs: [{ q: 'Wie heißt die Mulde, in der der Hase ruht?', opts: ['Sasse', 'Nest', 'Höhle'], ok: 0 },
           { q: 'Wann hoppelt der Hase los?', opts: ['am Mittag', 'in der Dämmerung', 'um Mitternacht'], ok: 1 },
           { q: 'Wie kommen junge Hasen auf die Welt?', opts: ['nackt und blind', 'mit Federn', 'mit Fell und offenen Augen'], ok: 2 }] },
    { id: 'frbr12', lvl: 3, from: 'Oma', text: 'Hallo {name}! So färben wir Eier mit Zwiebelschalen: Zuerst legen wir ein kleines Blatt auf das Ei. Dann wickeln wir ein Stück Strumpf fest darum. Danach kocht das Ei mit den Zwiebelschalen im Topf. Zum Schluss nehmen wir den Strumpf ab. Wo das Blatt lag, bleibt das Ei hell.',
      qs: [{ q: 'Was legen wir zuerst auf das Ei?', opts: ['ein Blatt', 'einen Stein', 'eine Feder'], ok: 0 },
           { q: 'Womit kocht das Ei im Topf?', opts: ['mit Kartoffeln', 'mit Milch', 'mit Zwiebelschalen'], ok: 2 },
           { q: 'Wo bleibt das Ei hell?', opts: ['überall', 'wo das Blatt lag', 'nirgends'], ok: 1 }] },
    { id: 'frbr13', lvl: 3, from: 'Die Gärtnerin', text: 'Hallo {name}! Vor Ostern stelle ich Zweige in eine Vase: Kirschzweige, Birkenzweige und Weidenzweige mit Kätzchen. In der warmen Stube gehen die Knospen auf. Dann hänge ich die gefärbten Eier daran. Hilfst du mir am Samstag?',
      qs: [{ q: 'Was hängt die Gärtnerin an die Zweige?', opts: ['Kerzen', 'gefärbte Eier', 'Äpfel'], ok: 1 },
           { q: 'Wo gehen die Knospen auf?', opts: ['in der warmen Stube', 'im kalten Keller', 'im Schnee'], ok: 0 },
           { q: 'An welchem Tag soll {name} helfen?', opts: ['am Ostermontag', 'am Sonntag', 'am Samstag'], ok: 2 }] },
    { id: 'frbr14', lvl: 3, from: 'Der Hahn', text: 'Hallo {name}! Ich bin der Hahn vom Hof. Jeden Morgen krähe ich, wenn die Sonne aufgeht. Im Frühling legen meine Hennen viele Eier, fast jeden Tag eins. Ein paar Eier dürfen sie behalten und ausbrüten. Nach drei Wochen schlüpfen die Küken.',
      qs: [{ q: 'Wann kräht der Hahn?', opts: ['wenn die Sonne aufgeht', 'wenn es regnet', 'um Mitternacht'], ok: 0 },
           { q: 'Wie oft legt eine Henne im Frühling ein Ei?', opts: ['einmal im Monat', 'fast jeden Tag', 'nie'], ok: 1 },
           { q: 'Wann schlüpfen die Küken?', opts: ['nach drei Tagen', 'nach drei Monaten', 'nach drei Wochen'], ok: 2 }] }
  ]));

  add('reim', at('fr_ostern', [
    { id: 'frre1', lvl: 1, words: ['Ei', 'zwei', 'frei', 'Huhn'], odd: 3, rime: 'ei' },
    { id: 'frre2', lvl: 1, words: ['Glocke', 'Socke', 'Blume', 'Flocke'], odd: 2, rime: 'ocke' },
    { id: 'frre3', lvl: 1, words: ['Teich', 'Bach', 'weich', 'gleich'], odd: 1, rime: 'eich' },
    { id: 'frre4', lvl: 1, words: ['Busch', 'Strauch', 'Bauch', 'Rauch'], odd: 0, rime: 'auch' },
    { id: 'frre5', lvl: 1, words: ['Pflug', 'Krug', 'Zug', 'Pferd'], odd: 3, rime: 'ug' },
    { id: 'frre6', lvl: 1, words: ['Kahn', 'Schwan', 'Plan', 'Ente'], odd: 3, rime: 'an' },
    { id: 'frre7', lvl: 1, words: ['Weide', 'Wiese', 'Seide', 'Heide'], odd: 1, rime: 'eide' },
    { id: 'frre8', lvl: 1, words: ['Saat', 'Rat', 'Draht', 'Korn'], odd: 3, rime: 'at' },
    { id: 'frre9', lvl: 1, words: ['Ei', 'Huhn', 'tun', 'nun'], odd: 0, rime: 'un' },
    { id: 'frre10', lvl: 1, words: ['Wurm', 'Turm', 'Käfer', 'Sturm'], odd: 2, rime: 'urm' },
    { id: 'frre11', lvl: 1, words: ['Eis', 'Kreis', 'weiß', 'Schnee'], odd: 3, rime: 'eis' },
    { id: 'frre12', lvl: 2, words: ['Biene', 'Schiene', 'Bohne', 'Miene'], odd: 2, rime: 'iene' },
    { id: 'frre13', lvl: 2, words: ['Kühe', 'Mühe', 'Brühe', 'Küken'], odd: 3, rime: 'ühe' },
    { id: 'frre14', lvl: 2, words: ['Rinde', 'Linde', 'Rinne', 'Winde'], odd: 2, rime: 'inde' },
    { id: 'frre15', lvl: 2, words: ['Krone', 'Kröte', 'Flöte', 'Röte'], odd: 0, rime: 'öte' },
    { id: 'frre16', lvl: 2, words: ['Scholle', 'Wolle', 'Knolle', 'Schale'], odd: 3, rime: 'olle' },
    { id: 'frre17', lvl: 2, words: ['Hummel', 'Bummel', 'Himmel', 'Rummel'], odd: 2, rime: 'ummel' },
    { id: 'frre18', lvl: 2, words: ['Ameise', 'leise', 'Reise', 'Wiesel'], odd: 3, rime: 'eise' },
    { id: 'frre19', lvl: 2, words: ['trocken', 'Locken', 'Socken', 'Tropfen'], odd: 3, rime: 'ocken' },
    { id: 'frre20', lvl: 2, words: ['Hennen', 'Hühner', 'rennen', 'kennen'], odd: 1, rime: 'ennen' },
    { id: 'frre21', lvl: 2, words: ['Fohlen', 'holen', 'Sohlen', 'Fahnen'], odd: 3, rime: 'ohlen' },
    { id: 'frre22', lvl: 2, words: ['Feder', 'Fieber', 'Leder', 'jeder'], odd: 1, rime: 'eder' },
    { id: 'frre23', lvl: 3, words: ['Raupe', 'Haube', 'Taube', 'Laube'], odd: 0, rime: 'aube' },
    { id: 'frre24', lvl: 3, words: ['Kätzchen', 'Plätzchen', 'Spätzchen', 'Häschen'], odd: 3, rime: 'ätzchen' },
    { id: 'frre25', lvl: 3, words: ['Lilie', 'Familie', 'Linie', 'Petersilie'], odd: 2, rime: 'ilie' },
    { id: 'frre26', lvl: 3, words: ['blühen', 'blasen', 'glühen', 'sprühen'], odd: 1, rime: 'ühen' },
    { id: 'frre27', lvl: 3, words: ['sprießen', 'gießen', 'fließen', 'spielen'], odd: 3, rime: 'ießen' },
    { id: 'frre28', lvl: 3, words: ['Mais', 'Mai', 'Hai', 'Ei'], odd: 0, rime: 'ai, ei' },
    { id: 'frre29', lvl: 3, words: ['Bienen', 'dienen', 'Birnen', 'Schienen'], odd: 2, rime: 'ienen' },
    { id: 'frre30', lvl: 3, words: ['Schwalbe', 'Salbe', 'halbe', 'Schale'], odd: 3, rime: 'albe' },
    { id: 'frre31', lvl: 3, words: ['Regen', 'Segen', 'Rechen', 'legen'], odd: 2, rime: 'egen' },
    { id: 'frre32', lvl: 3, words: ['Weizen', 'heizen', 'Weiden', 'reizen'], odd: 2, rime: 'eizen' }
  ]));

  add('echo', at('fr_ostern', [
    { id: 'frec1', lvl: 1, title: 'Die Weidenkätzchen', text: 'Am Bach steht die Weide. Sie hat weiche Kätzchen. Sie sind grau wie Silber.' },
    { id: 'frec2', lvl: 1, title: 'Der Hase', text: 'Im Gras sitzt ein Hase. Er stellt die langen Ohren auf. Dann hoppelt er davon.' },
    { id: 'frec3', lvl: 1, title: 'Regen', text: 'Es regnet sacht. Die Erde trinkt. Bald wächst das Gras.' },
    { id: 'frec4', lvl: 1, title: 'Das Ei', text: 'Das Ei ist braun und rund. Ich halte es ganz sacht. Es ist noch warm.' },
    { id: 'frec5', lvl: 2, title: 'Ostermorgen', text: 'Früh am Morgen ist der Garten still. Tau glitzert im Gras. Zwischen den Blumen liegt ein buntes Ei. Eine Amsel singt dazu.' },
    { id: 'frec6', lvl: 2, title: 'Schneeglöckchen', text: 'Schneeglöckchen im Schnee, du kleines, weißes Licht. Du läutest ganz leise. Hören kann man dich nicht. Aber der Frühling hört dich doch.' },
    { id: 'frec7', lvl: 2, title: 'Der Osterstrauß', text: 'In der Vase stehen Zweige von Birke und Weide. Daran hängen Eier, braun und golden. Jeden Tag wird ein Blatt größer. Bald ist der ganze Strauß grün.' },
    { id: 'frec8', lvl: 2, title: 'Zwiebelschalen', text: 'Im Topf brodelt das Wasser. Die Zwiebelschalen färben es braun. Darin färben sich die Eier, langsam, langsam, golden wie die Sonne.' },
    { id: 'frec9', lvl: 3, title: 'Frühlingslied', text: 'Der Schnee ist fort, der Bach ist frei. Die Weide blüht, die Amsel singt dabei. Die Erde duftet nach Regen und nach Licht. Ich schau mich um und staune. Siehst du es nicht?' },
    { id: 'frec10', lvl: 3, title: 'Die Krötenwanderung', text: 'Es ist ein milder Abend im März. Leise fällt der Regen. Am Waldrand machen sich die Kröten auf den Weg zum Teich, so wie in jedem Jahr. Mit den Erwachsenen leuchten wir mit Lampen und tragen sie behutsam über die Straße.' },
    { id: 'frec11', lvl: 3, title: 'Das Nest in der Hecke', text: 'Tief in der Hecke ist ein Nest. Es ist aus Halmen, Moos und Federn gebaut. Darin liegen vier blaugrüne Eier. Die Amsel sitzt ganz still darauf und wärmt sie. Ich schaue nur von Weitem und gehe leise weiter.' },
    { id: 'frec12', lvl: 3, title: 'Der Hase im Mondlicht', text: 'Der Mond ist rund und hell. Auf der Wiese sitzt ein Hase und frisst Klee. Er hebt die langen Ohren und lauscht. Dann hoppelt er weiter, über den Acker und in die Nacht hinein.' }
  ]));

  /* ====================================================================
     Der Pflugacker: Körbe sortieren · Stimmt das? · Was kommt zuerst?
     ==================================================================== */
  add('sortier', at('fr_acker', [
    { id: 'frso1', lvl: 1, cats: [{ t: 'Tier', e: '🐇' }, { t: 'Pflanze', e: '🌱' }],
      words: [{ w: 'Lerche', c: 0 }, { w: 'Krokus', c: 1 }, { w: 'Hase', c: 0 }, { w: 'Klee', c: 1 }, { w: 'Regenwurm', c: 0 }, { w: 'Tulpe', c: 1 }] },
    { id: 'frso2', lvl: 1, cats: [{ t: 'fliegt', e: '🐦' }, { t: 'kriecht', e: '🐌' }],
      words: [{ w: 'Biene', c: 0 }, { w: 'Schnecke', c: 1 }, { w: 'Schwalbe', c: 0 }, { w: 'Raupe', c: 1 }, { w: 'Schmetterling', c: 0 }, { w: 'Regenwurm', c: 1 }] },
    { id: 'frso3', lvl: 1, cats: [{ t: 'auf dem Acker', e: '🌾' }, { t: 'im Teich', e: '🌊' }],
      words: [{ w: 'Pflug', c: 0 }, { w: 'Kröte', c: 1 }, { w: 'Furche', c: 0 }, { w: 'Laich', c: 1 }, { w: 'Saat', c: 0 }, { w: 'Schilf', c: 1 }] },
    { id: 'frso4', lvl: 1, cats: [{ t: 'warm', e: '☀️' }, { t: 'kalt', e: '❄️' }],
      words: [{ w: 'Sonne', c: 0 }, { w: 'Schnee', c: 1 }, { w: 'Feuer', c: 0 }, { w: 'Eis', c: 1 }, { w: 'Ofen', c: 0 }, { w: 'Frost', c: 1 }] },
    { id: 'frso5', lvl: 1, cats: [{ t: 'Frühling', e: '🌷' }, { t: 'Winter', e: '⛄' }],
      words: [{ w: 'Krokus', c: 0 }, { w: 'Schlitten', c: 1 }, { w: 'Lämmer', c: 0 }, { w: 'Schneemann', c: 1 }, { w: 'Knospen', c: 0 }, { w: 'Eiszapfen', c: 1 }] },
    { id: 'frso6', lvl: 1, cats: [{ t: 'Gerät', e: '🔨' }, { t: 'Tier', e: '🐴' }],
      words: [{ w: 'Pflug', c: 0 }, { w: 'Pferd', c: 1 }, { w: 'Egge', c: 0 }, { w: 'Kuh', c: 1 }, { w: 'Spaten', c: 0 }, { w: 'Lerche', c: 1 }] },
    { id: 'frso7', lvl: 2, cats: [{ t: 'Frühling', e: '🌷' }, { t: 'Herbst', e: '🍂' }],
      words: [{ w: 'Schneeglöckchen', c: 0 }, { w: 'Kastanien', c: 1 }, { w: 'Weidenkätzchen', c: 0 }, { w: 'Apfelernte', c: 1 },
              { w: 'Krötenwanderung', c: 0 }, { w: 'buntes Laub', c: 1 }, { w: 'Ostereier', c: 0 }, { w: 'Kartoffelernte', c: 1 }] },
    { id: 'frso8', lvl: 2, cats: [{ t: 'wächst unter der Erde', e: '🟫' }, { t: 'wächst über der Erde', e: '🌿' }],
      words: [{ w: 'Kartoffel', c: 0 }, { w: 'Salat', c: 1 }, { w: 'Möhre', c: 0 }, { w: 'Erbse', c: 1 },
              { w: 'Radieschen', c: 0 }, { w: 'Bohne', c: 1 }, { w: 'Zwiebel', c: 0 }, { w: 'Kohl', c: 1 }] },
    { id: 'frso9', lvl: 2, cats: [{ t: 'Vogel', e: '🐦' }, { t: 'Insekt', e: '🐝' }],
      words: [{ w: 'Lerche', c: 0 }, { w: 'Hummel', c: 1 }, { w: 'Amsel', c: 0 }, { w: 'Marienkäfer', c: 1 },
              { w: 'Star', c: 0 }, { w: 'Zitronenfalter', c: 1 }, { w: 'Meise', c: 0 }, { w: 'Ameise', c: 1 }] },
    { id: 'frso10', lvl: 2, cats: [{ t: 'Jungtier', e: '🐣' }, { t: 'erwachsenes Tier', e: '🐔' }],
      words: [{ w: 'Lamm', c: 0 }, { w: 'Schaf', c: 1 }, { w: 'Fohlen', c: 0 }, { w: 'Stute', c: 1 },
              { w: 'Kalb', c: 0 }, { w: 'Kuh', c: 1 }, { w: 'Küken', c: 0 }, { w: 'Henne', c: 1 }] },
    { id: 'frso11', lvl: 2, cats: [{ t: 'beim Bauern', e: '🌾' }, { t: 'bei der Imkerin', e: '🐝' }],
      words: [{ w: 'Saatkorn', c: 0 }, { w: 'Bienenkasten', c: 1 }, { w: 'Sätuch', c: 0 }, { w: 'Schleier', c: 1 },
              { w: 'Egge', c: 0 }, { w: 'Wabe', c: 1 }, { w: 'Pflug', c: 0 }, { w: 'Honigschleuder', c: 1 }] },
    { id: 'frso12', lvl: 2, cats: [{ t: 'kann man riechen', e: '👃' }, { t: 'kann man hören', e: '👂' }],
      words: [{ w: 'Flieder', c: 0 }, { w: 'Lerchengesang', c: 1 }, { w: 'Bärlauch', c: 0 }, { w: 'Kuckucksruf', c: 1 },
              { w: 'frische Erde', c: 0 }, { w: 'Froschkonzert', c: 1 }, { w: 'Pferdewiehern', c: 1 }] },
    { id: 'frso13', lvl: 3, cats: [{ t: 'Frühling', e: '🌷' }, { t: 'Sommer', e: '☀️' }, { t: 'Herbst', e: '🍂' }],
      words: [{ w: 'Schneeglöckchen', c: 0 }, { w: 'Heuernte', c: 1 }, { w: 'Kastanien', c: 2 }, { w: 'Krokus', c: 0 },
              { w: 'Kirschen', c: 1 }, { w: 'Kürbisse', c: 2 }, { w: 'Lämmer', c: 0 }, { w: 'Johannisbeeren', c: 1 }] },
    { id: 'frso14', lvl: 3, cats: [{ t: 'Acker', e: '🌾' }, { t: 'Garten', e: '🌷' }, { t: 'Wald', e: '🌲' }],
      words: [{ w: 'Pflug', c: 0 }, { w: 'Kräuterbeet', c: 1 }, { w: 'Specht', c: 2 }, { w: 'Furche', c: 0 },
              { w: 'Gießkanne', c: 1 }, { w: 'Moos', c: 2 }, { w: 'Weizenfeld', c: 0 }, { w: 'Gartenzaun', c: 1 }] },
    { id: 'frso15', lvl: 3, cats: [{ t: 'fliegt', e: '🦋' }, { t: 'schwimmt', e: '🐟' }, { t: 'kriecht', e: '🐛' }],
      words: [{ w: 'Schwalbe', c: 0 }, { w: 'Kaulquappe', c: 1 }, { w: 'Regenwurm', c: 2 }, { w: 'Hummel', c: 0 },
              { w: 'Forelle', c: 1 }, { w: 'Schnecke', c: 2 }, { w: 'Libelle', c: 0 }, { w: 'Raupe', c: 2 }] },
    { id: 'frso16', lvl: 3, cats: [{ t: 'Getreide', e: '🌾' }, { t: 'Gemüse', e: '🥕' }, { t: 'Kräuter', e: '🌿' }],
      words: [{ w: 'Roggen', c: 0 }, { w: 'Möhre', c: 1 }, { w: 'Schnittlauch', c: 2 }, { w: 'Hafer', c: 0 },
              { w: 'Erbse', c: 1 }, { w: 'Petersilie', c: 2 }, { w: 'Gerste', c: 0 }, { w: 'Lauch', c: 1 }] },
    { id: 'frso17', lvl: 3, cats: [{ t: 'Pferd', e: '🐴' }, { t: 'Schaf', e: '🐑' }, { t: 'Biene', e: '🐝' }],
      words: [{ w: 'zieht den Pflug', c: 0 }, { w: 'gibt Wolle', c: 1 }, { w: 'macht Honig', c: 2 }, { w: 'hat eine Mähne', c: 0 },
              { w: 'blökt', c: 1 }, { w: 'hat einen Stachel', c: 2 }, { w: 'wiehert', c: 0 }, { w: 'summt', c: 2 }] },
    { id: 'frso18', lvl: 3, cats: [{ t: 'Ei', e: '🥚' }, { t: 'Küken', e: '🐣' }, { t: 'Henne', e: '🐔' }],
      words: [{ w: 'hat eine Schale', c: 0 }, { w: 'piept', c: 1 }, { w: 'gackert', c: 2 }, { w: 'wird ausgebrütet', c: 0 },
              { w: 'ist flauschig und gelb', c: 1 }, { w: 'legt Eier', c: 2 }, { w: 'ist ganz glatt', c: 0 }, { w: 'scharrt im Sand', c: 2 }] }
  ]));

  add('rf', at('fr_acker', [
    { id: 'frrf1', lvl: 1, s: 'Im Frühling blühen Blumen.', r: true },
    { id: 'frrf2', lvl: 1, s: 'Lämmer sind junge Schafe.', r: true },
    { id: 'frrf3', lvl: 1, s: 'Ein Pferd zieht den Pflug.', r: true },
    { id: 'frrf4', lvl: 1, s: 'Regenwürmer leben in der Erde.', r: true },
    { id: 'frrf5', lvl: 1, s: 'Im Frühling liegt immer Schnee.', r: false, why: 'Im Frühling schmilzt der Schnee.' },
    { id: 'frrf6', lvl: 1, s: 'Eine Lerche ist ein Fisch.', r: false, why: 'Die Lerche ist ein Vogel.' },
    { id: 'frrf7', lvl: 1, s: 'Aus Samen wachsen Pflanzen.', r: true },
    { id: 'frrf8', lvl: 1, s: 'Der Bauer sät im Frühling.', r: true },
    { id: 'frrf9', lvl: 1, s: 'Ein Fohlen hat vier Beine.', r: true },
    { id: 'frrf10', lvl: 1, s: 'Ein Pflug ist aus Wolle.', r: false, why: 'Ein Pflug ist aus Eisen und Holz.' },
    { id: 'frrf11', lvl: 2, s: 'Die Lerche singt hoch über dem Feld.', r: true },
    { id: 'frrf12', lvl: 2, s: 'Im Frühling werden die Tage länger.', r: true },
    { id: 'frrf13', lvl: 2, s: 'Im März blühen die Kartoffeln.', r: false, why: 'Kartoffeln blühen erst im Sommer.' },
    { id: 'frrf14', lvl: 2, s: 'Der Regenwurm lockert die Erde.', r: true },
    { id: 'frrf15', lvl: 2, s: 'Ein Hase legt Eier.', r: false, why: 'Hasen bekommen lebende Junge. Eier legen die Hühner.' },
    { id: 'frrf16', lvl: 2, s: 'Mit der Egge macht der Bauer die Erde krümelig.', r: true },
    { id: 'frrf17', lvl: 2, s: 'Die Saat braucht Regen und Sonne.', r: true },
    { id: 'frrf18', lvl: 2, s: 'Schwalben bleiben im Winter bei uns im Schnee.', r: false, why: 'Schwalben fliegen im Herbst nach Afrika.' },
    { id: 'frrf19', lvl: 2, s: 'Der Löwenzahn blüht gelb.', r: true },
    { id: 'frrf20', lvl: 2, s: 'Im Frühling schlafen die Bienen den ganzen Tag.', r: false, why: 'Im Frühling fliegen die Bienen zu den ersten Blüten.' },
    { id: 'frrf21', lvl: 3, s: 'Mit dem Pflug wendet der Bauer die Erde, damit Luft hineinkommt.', r: true },
    { id: 'frrf22', lvl: 3, s: 'Weizen, Roggen und Gerste sind Getreide.', r: true },
    { id: 'frrf23', lvl: 3, s: 'Der Kuckuck baut ein großes Nest und brütet seine Eier selbst aus.', r: false, why: 'Der Kuckuck legt seine Eier in fremde Nester.' },
    { id: 'frrf24', lvl: 3, s: 'Aus einer Raupe wird ein Schmetterling.', r: true, why: 'Zuerst wird die Raupe eine Puppe. Daraus schlüpft der Schmetterling.' },
    { id: 'frrf25', lvl: 3, s: 'Ein Samenkorn braucht zum Keimen kein Wasser.', r: false, why: 'Ohne Wasser kann kein Samen keimen.' },
    { id: 'frrf26', lvl: 3, s: 'Wenn im Frühling Frost kommt, können die Obstblüten erfrieren.', r: true },
    { id: 'frrf27', lvl: 3, s: 'Im Frühling zieht manchmal ein Teil vom Bienenvolk als Schwarm aus.', r: true, why: 'Die alte Königin fliegt mit vielen Bienen davon und sucht eine neue Wohnung.' },
    { id: 'frrf28', lvl: 3, s: 'Die Schafe werden geschoren, damit ihnen im Sommer nicht zu warm ist.', r: true },
    { id: 'frrf29', lvl: 3, s: 'Im Mai ist es so kalt, dass alle Bäche zufrieren.', r: false, why: 'Im Mai ist es meist schon warm. Nur nachts kann es noch kühl sein.' }
  ]));

  add('folge', at('fr_acker', [
    { id: 'frfo1', lvl: 1, steps: ['Der Bauer pflügt den Acker.', 'Dann sät er das Korn.', 'Bald wächst das Getreide.'] },
    { id: 'frfo2', lvl: 1, steps: ['Ich mache ein Loch in die Erde.', 'Ich lege einen Samen hinein.', 'Dann gieße ich ihn.'] },
    { id: 'frfo3', lvl: 1, steps: ['Es regnet.', 'Die Erde wird nass.', 'Dann keimt die Saat.'] },
    { id: 'frfo4', lvl: 1, steps: ['Die Henne sitzt auf dem Ei.', 'Das Ei bekommt einen Riss.', 'Das Küken schlüpft.'] },
    { id: 'frfo5', lvl: 1, steps: ['Der Schnee schmilzt.', 'Das Gras wird grün.', 'Die Lämmer gehen auf die Weide.'] },
    { id: 'frfo6', lvl: 1, steps: ['Die Raupe frisst Blätter.', 'Sie wird eine Puppe.', 'Dann schlüpft ein Schmetterling.'] },
    { id: 'frfo7', lvl: 2, steps: ['Zuerst spannt der Bauer das Pferd an.', 'Dann zieht das Pferd den Pflug über den Acker.', 'Hinter dem Pflug liegen lange Furchen.'] },
    { id: 'frfo8', lvl: 2, steps: ['Am Morgen ist der Acker noch hart.', 'Mit der Egge wird die Erde krümelig.', 'Dann kann der Bauer säen.'] },
    { id: 'frfo9', lvl: 2, steps: ['Das Samenkorn liegt in der Erde.', 'Es bekommt eine kleine Wurzel.', 'Dann schiebt sich ein grüner Keim nach oben.'] },
    { id: 'frfo10', lvl: 2, steps: ['Die Bohne liegt auf nasser Watte.', 'Nach drei Tagen platzt die Schale auf.', 'Eine kleine Wurzel kommt heraus.'] },
    { id: 'frfo11', lvl: 2, steps: ['Im März wird der Acker gepflügt.', 'Im April wächst die junge Saat.', 'Im Mai ist das Feld schon grün.'] },
    { id: 'frfo12', lvl: 2, steps: ['Die Lerche fliegt auf.', 'Sie steigt singend in den Himmel.', 'Dann lässt sie sich wieder ins Feld fallen.'] },
    { id: 'frfo13', lvl: 3, steps: ['Zuerst pflügt der Bauer den Acker, damit die Erde locker wird.', 'Danach zieht er die Egge darüber, bis die Erde fein und krümelig ist.', 'Dann streut er die Körner mit Schwung aus dem Sätuch.', 'Zum Schluss deckt die Egge die Körner mit Erde zu.'] },
    { id: 'frfo14', lvl: 3, steps: ['Im Herbst fällt eine Eichel auf den Boden.', 'Im Winter liegt sie unter Laub und Schnee.', 'Im Frühling bricht ein kleiner Keim aus der Schale.', 'Nach vielen Jahren steht dort eine junge Eiche.'] },
    { id: 'frfo15', lvl: 3, steps: ['Im März wacht die Kröte aus der Winterstarre auf.', 'An einem milden Abend wandert sie zum Teich.', 'Dort legt sie lange Laichschnüre ab.', 'Nach einigen Wochen schwimmen Kaulquappen im Wasser.'] },
    { id: 'frfo16', lvl: 3, steps: ['Im Frühling fliegt die Schwalbe aus Afrika zurück.', 'Sie sucht sich einen Platz im Stall.', 'Dann baut sie aus Lehm und Halmen ein Nest.', 'Bald liegen kleine Eier darin.'] },
    { id: 'frfo17', lvl: 3, steps: ['Eine Biene findet eine blühende Wiese.', 'Sie fliegt zurück in den Stock.', 'Dort tanzt sie für die anderen Bienen.', 'Dann fliegen viele Bienen zu der Wiese.'] },
    { id: 'frfo18', lvl: 3, steps: ['Im Frühling schert der Schäfer die Schafe.', 'Die Wolle wird gewaschen und gekämmt.', 'Dann wird sie zu einem Faden gesponnen.', 'Aus dem Faden strickt Oma warme Socken.'] }
  ]));

  /* ====================================================================
     Der Kräutergarten: Rezept · Wörter-Werkstatt · Silben
     ==================================================================== */
  add('rezept', at('fr_kraeuter', [
    { id: 'frrz1', lvl: 1, title: 'Schnittlauchbrot', text: 'Wir brauchen Brot, Butter und Schnittlauch.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'schnitt', e: '🌿', label: 'Schnittlauch' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      need: ['brot', 'butter', 'schnitt'] },
    { id: 'frrz2', lvl: 1, title: 'Minztee', text: 'Wir brauchen Wasser und Minze.',
      things: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'minze', e: '🌿', label: 'Minze' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'salz', e: '🧂', label: 'Salz' }],
      need: ['wasser', 'minze'] },
    { id: 'frrz3', lvl: 1, title: 'Honigbrot', text: 'Wir brauchen Brot und Honig.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }],
      need: ['brot', 'honig'] },
    { id: 'frrz4', lvl: 1, title: 'Petersilienquark', text: 'Wir brauchen Quark, Salz und Petersilie.',
      things: [{ id: 'quark', e: '🥛', label: 'Quark' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'peter', e: '🌿', label: 'Petersilie' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'ei', e: '🥚', label: 'Ei' }],
      need: ['quark', 'salz', 'peter'] },
    { id: 'frrz5', lvl: 1, title: 'Möhrensalat', text: 'Wir brauchen Möhren, einen Apfel und Zitrone.',
      things: [{ id: 'moehre', e: '🥕', label: 'Möhren' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffel' }, { id: 'brot', e: '🍞', label: 'Brot' }],
      need: ['moehre', 'apfel', 'zitrone'] },
    { id: 'frrz6', lvl: 1, title: 'Frühstücksei', text: 'Wir brauchen ein Ei und Salz.',
      things: [{ id: 'ei', e: '🥚', label: 'Ei' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      need: ['ei', 'salz'] },
    { id: 'frrz7', lvl: 2, title: 'Bärlauchbutter', text: 'Den Bärlauch pflückt ein Erwachsener, denn er sieht giftigen Pflanzen ähnlich. Für die Bärlauchbutter brauchen wir weiche Butter, Bärlauch und eine Prise Salz.',
      things: [{ id: 'butter', e: '🧈', label: 'Butter' }, { id: 'baer', e: '🌿', label: 'Bärlauch' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'milch', e: '🥛', label: 'Milch' }],
      need: ['butter', 'baer', 'salz'] },
    { id: 'frrz8', lvl: 2, title: 'Gänseblümchenbrot', text: 'Auf das Brot kommt Quark. Obendrauf legen wir Gänseblümchen und Kresse.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'quark', e: '🥛', label: 'Quark' }, { id: 'gaense', e: '🌼', label: 'Gänseblümchen' }, { id: 'kresse', e: '🌱', label: 'Kresse' }, { id: 'honig', e: '🍯', label: 'Honig' }],
      need: ['brot', 'quark', 'gaense', 'kresse'] },
    { id: 'frrz9', lvl: 2, title: 'Kräuterkartoffeln', text: 'Wir kochen Kartoffeln. Dazu gibt es Butter und frische Petersilie. Salz brauchen wir heute nicht.',
      things: [{ id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'peter', e: '🌿', label: 'Petersilie' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      need: ['kartoffel', 'butter', 'peter'] },
    { id: 'frrz10', lvl: 2, title: 'Brennnesseltee', text: 'Wir pflücken junge Brennnesseln, aber nur mit Handschuhen. Dazu kommen heißes Wasser und ein Löffel Honig.',
      things: [{ id: 'nessel', e: '🌿', label: 'Brennnesseln' }, { id: 'handschuh', e: '🧤', label: 'Handschuhe' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'salz', e: '🧂', label: 'Salz' }],
      need: ['nessel', 'handschuh', 'wasser', 'honig'] },
    { id: 'frrz11', lvl: 2, title: 'Gurkenquark', text: 'In den Quark kommen Gurke, Schnittlauch und Salz. Zucker kommt nicht hinein.',
      things: [{ id: 'quark', e: '🥛', label: 'Quark' }, { id: 'gurke', e: '🥒', label: 'Gurke' }, { id: 'schnitt', e: '🌿', label: 'Schnittlauch' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'zucker', e: '🍬', label: 'Zucker' }],
      need: ['quark', 'gurke', 'schnitt', 'salz'] },
    { id: 'frrz12', lvl: 2, title: 'Erdbeerquark', text: 'Ende Mai sind die ersten Erdbeeren reif. Für den Erdbeerquark brauchen wir Erdbeeren, Quark und etwas Honig.',
      things: [{ id: 'erdbeere', e: '🍓', label: 'Erdbeeren' }, { id: 'quark', e: '🥛', label: 'Quark' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'salz', e: '🧂', label: 'Salz' }],
      need: ['erdbeere', 'quark', 'honig'] },
    { id: 'frrz13', lvl: 3, title: 'Osterfrühstück', text: 'Auf den Ostertisch kommen gefärbte Eier, frisches Brot und Butter. Den Honig haben wir heute vergessen.',
      things: [{ id: 'ei', e: '🥚', label: 'Eier' }, { id: 'brot', e: '🍞', label: 'Brot' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      need: ['ei', 'brot', 'butter'] },
    { id: 'frrz14', lvl: 3, title: 'Kräutersuppe', text: 'Für die Kräutersuppe schneiden wir eine Zwiebel und drei Kartoffeln. Dann kochen wir alles in Wasser. Zum Schluss kommen viele grüne Kräuter dazu.',
      things: [{ id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'kraeuter', e: '🌿', label: 'Kräuter' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'honig', e: '🍯', label: 'Honig' }],
      need: ['zwiebel', 'kartoffel', 'wasser', 'kraeuter'] },
    { id: 'frrz15', lvl: 3, title: 'Pfannkuchen', text: 'Für die Pfannkuchen verrühren wir Mehl, Milch und Eier. Vom Salz kommt nur eine Prise hinein.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'ei', e: '🥚', label: 'Eier' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'moehre', e: '🥕', label: 'Möhre' }],
      need: ['mehl', 'milch', 'ei', 'salz'] },
    { id: 'frrz16', lvl: 3, title: 'Kressebrot', text: 'Wir schneiden die Kresse aus der Schale. Dann streichen wir Butter auf das Brot und streuen die Kresse darauf. Käse brauchen wir nicht.',
      things: [{ id: 'kresse', e: '🌱', label: 'Kresse' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'brot', e: '🍞', label: 'Brot' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'honig', e: '🍯', label: 'Honig' }],
      need: ['kresse', 'butter', 'brot'] },
    { id: 'frrz17', lvl: 3, title: 'Apfel-Möhren-Salat', text: 'Wir reiben zwei Möhren und einen Apfel. Dazu kommen ein paar Nüsse und ein Spritzer Zitrone.',
      things: [{ id: 'moehre', e: '🥕', label: 'Möhren' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'nuss', e: '🥜', label: 'Nüsse' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'gurke', e: '🥒', label: 'Gurke' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffel' }],
      need: ['moehre', 'apfel', 'nuss', 'zitrone'] },
    { id: 'frrz18', lvl: 3, title: 'Löwenzahnsalat', text: 'Wir waschen junge Löwenzahnblätter. Dazu kommen ein gekochtes Ei und ein Spritzer Zitrone.',
      things: [{ id: 'loewen', e: '🥬', label: 'Löwenzahnblätter' }, { id: 'ei', e: '🥚', label: 'Ei' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffel' }],
      need: ['loewen', 'ei', 'zitrone'] }
  ]));

  add('kompo', at('fr_kraeuter', [
    { id: 'frko1', lvl: 1, parts: ['Kräuter', 'beet'], w: 'Kräu|ter|beet', e: '🌿' },
    { id: 'frko2', lvl: 1, parts: ['Garten', 'tor'], w: 'Gar|ten|tor' },
    { id: 'frko3', lvl: 1, parts: ['Blumen', 'topf'], w: 'Blu|men|topf', e: '🌷' },
    { id: 'frko4', lvl: 1, parts: ['Minz', 'tee'], w: 'Minz|tee', e: '🍵' },
    { id: 'frko5', lvl: 1, parts: ['Beet', 'rand'], w: 'Beet|rand' },
    { id: 'frko6', lvl: 1, parts: ['Salat', 'kopf'], w: 'Sa|lat|kopf', e: '🥬' },
    { id: 'frko7', lvl: 1, parts: ['Gemüse', 'beet'], w: 'Ge|mü|se|beet', e: '🥕' },
    { id: 'frko8', lvl: 2, parts: ['Schnitt', 'lauch'], w: 'Schnitt|lauch', e: '🌿' },
    { id: 'frko9', lvl: 2, parts: ['Bär', 'lauch'], w: 'Bär|lauch', e: '🌿', tip: 'Lies jeden Teil für sich: Bär und Lauch. Bärlauch ist kein Bär, sondern ein Kraut, das nach Knoblauch duftet. Pflück ihn nur mit einem Erwachsenen.' },
    { id: 'frko10', lvl: 2, parts: ['Bohnen', 'stange'], w: 'Boh|nen|stan|ge' },
    { id: 'frko11', lvl: 2, parts: ['Erbsen', 'schote'], w: 'Erb|sen|scho|te' },
    { id: 'frko12', lvl: 2, parts: ['Pfeffer', 'minze'], w: 'Pfef|fer|min|ze', e: '🌿' },
    { id: 'frko13', lvl: 2, parts: ['Garten', 'schere'], w: 'Gar|ten|sche|re', e: '✂️' },
    { id: 'frko14', lvl: 2, parts: ['Regen', 'tonne'], w: 'Re|gen|ton|ne' },
    { id: 'frko15', lvl: 2, parts: ['Samen', 'tüte'], w: 'Sa|men|tü|te' },
    { id: 'frko16', lvl: 3, parts: ['Brenn', 'nessel'], w: 'Brenn|nes|sel', e: '🌿', decoy: ['Brei'], tip: 'Lies jeden Teil für sich: Brenn und Nessel. Weil beide Teile ein n mitbringen, stehen in der Mitte drei n.' },
    { id: 'frko17', lvl: 3, parts: ['Zitronen', 'melisse'], w: 'Zi|tro|nen|me|lis|se', e: '🍋', decoy: ['Melone'] },
    { id: 'frko18', lvl: 3, parts: ['Kräuter', 'garten'], w: 'Kräu|ter|gar|ten', e: '🌿', decoy: ['karten'] },
    { id: 'frko19', lvl: 3, parts: ['Ringel', 'blume'], w: 'Rin|gel|blu|me', e: '🌼', decoy: ['Ring'] },
    { id: 'frko20', lvl: 3, parts: ['Schnecken', 'haus'], w: 'Schne|cken|haus', e: '🐌', decoy: ['hase'] },
    { id: 'frko21', lvl: 3, parts: ['Kompost', 'haufen'], w: 'Kom|post|hau|fen', decoy: ['hafen'] },
    { id: 'frko22', lvl: 3, parts: ['Früh', 'beet'], w: 'Früh|beet', decoy: ['bett'] },
    { id: 'frko23', lvl: 3, parts: ['Wild', 'kräuter', 'salat'], w: 'Wild|kräu|ter|sa|lat', e: '🥗', decoy: ['salz'] }
  ]));

  add('silben', at('fr_kraeuter', [
    { id: 'frsi1', lvl: 1, w: 'Min|ze', e: '🌿' },
    { id: 'frsi2', lvl: 1, w: 'Kres|se', e: '🌱' },
    { id: 'frsi3', lvl: 1, w: 'Sa|lat', e: '🥬' },
    { id: 'frsi4', lvl: 1, w: 'Tul|pe', e: '🌷' },
    { id: 'frsi5', lvl: 1, w: 'Möh|re', e: '🥕' },
    { id: 'frsi6', lvl: 1, w: 'Gur|ke', e: '🥒' },
    { id: 'frsi7', lvl: 1, w: 'Rau|pe', e: '🐛' },
    { id: 'frsi8', lvl: 1, w: 'Spa|ten' },
    { id: 'frsi9', lvl: 2, w: 'Pe|ter|si|lie', e: '🌿' },
    { id: 'frsi10', lvl: 2, w: 'Kar|tof|fel', e: '🥔' },
    { id: 'frsi11', lvl: 2, w: 'Rha|bar|ber' },
    { id: 'frsi12', lvl: 2, w: 'Ros|ma|rin', e: '🌿' },
    { id: 'frsi13', lvl: 2, w: 'Ka|mil|le', e: '🌼' },
    { id: 'frsi14', lvl: 2, w: 'Ho|lun|der' },
    { id: 'frsi15', lvl: 2, w: 'Me|lis|se', e: '🌿' },
    { id: 'frsi16', lvl: 2, w: 'Thy|mi|an', e: '🌿' },
    { id: 'frsi17', lvl: 3, w: 'Kräu|ter|tee', e: '🍵', decoy: 'tä' },
    { id: 'frsi18', lvl: 3, w: 'Re|gen|wür|mer', e: '🐛', decoy: 'wur' },
    { id: 'frsi19', lvl: 3, w: 'Erd|beer|pflan|ze', e: '🍓', decoy: 'bir' },
    { id: 'frsi20', lvl: 3, w: 'Sa|men|kör|ner', e: '🌱', decoy: 'kor' },
    { id: 'frsi21', lvl: 3, w: 'La|ven|del', e: '🌸', decoy: 'fen' },
    { id: 'frsi22', lvl: 3, w: 'Schnitt|lauch|brot', e: '🍞', decoy: 'lau' },
    { id: 'frsi23', lvl: 3, w: 'Ka|pu|zi|ner|kres|se', e: '🌼', decoy: 'ka' },
    { id: 'frsi24', lvl: 3, w: 'Blu|men|wie|se', e: '🌷', decoy: 'wi' }
  ]));

  /* ====================================================================
     Die Lämmerweide: Paare · Lückensatz · Satztreppe
     ==================================================================== */
  add('paare', at('fr_laemmer', [
    { id: 'frpa1', lvl: 1, kind: 'gegenteil', pairs: [['groß', 'klein'], ['warm', 'kalt'], ['nass', 'trocken'], ['laut', 'leise'], ['hell', 'dunkel']] },
    { id: 'frpa2', lvl: 1, kind: 'gegenteil', pairs: [['jung', 'alt'], ['schnell', 'langsam'], ['oben', 'unten'], ['weich', 'hart'], ['voll', 'leer']] },
    { id: 'frpa3', lvl: 2, kind: 'gegenteil', pairs: [['Tag', 'Nacht'], ['Frühling', 'Herbst'], ['Sommer', 'Winter'], ['Anfang', 'Ende'], ['Morgen', 'Abend']] },
    { id: 'frpa4', lvl: 2, kind: 'gegenteil', pairs: [['säen', 'ernten'], ['kommen', 'gehen'], ['wachen', 'schlafen'], ['lachen', 'weinen'], ['geben', 'nehmen']] },
    { id: 'frpa5', lvl: 3, kind: 'gegenteil', pairs: [['blühen', 'welken'], ['aufwachen', 'einschlafen'], ['früh', 'spät'], ['dick', 'dünn'], ['wild', 'zahm']] },
    { id: 'frpa6', lvl: 3, kind: 'gegenteil', pairs: [['vorwärts', 'rückwärts'], ['innen', 'außen'], ['zart', 'kräftig'], ['sauer', 'süß'], ['gesund', 'krank']] },
    { id: 'frpa7', lvl: 1, kind: 'bild', pairs: [['Lamm', '🐑'], ['Hase', '🐇'], ['Huhn', '🐔'], ['Pferd', '🐴'], ['Kuh', '🐄']] },
    { id: 'frpa8', lvl: 1, kind: 'bild', pairs: [['Biene', '🐝'], ['Schnecke', '🐌'], ['Käfer', '🐞'], ['Raupe', '🐛'], ['Falter', '🦋']] },
    { id: 'frpa9', lvl: 2, kind: 'bild', pairs: [['Tulpe', '🌷'], ['Kirschblüte', '🌸'], ['Löwenzahn', '🌼'], ['Klee', '☘️'], ['Rose', '🌹']] },
    { id: 'frpa10', lvl: 2, kind: 'bild', pairs: [['Regen', '🌧️'], ['Regenbogen', '🌈'], ['Gewitter', '⛈️'], ['Wolke', '☁️'], ['Sonne', '☀️']] },
    { id: 'frpa11', lvl: 3, kind: 'bild', pairs: [['Küken', '🐥'], ['Ei', '🥚'], ['Henne', '🐔'], ['Hahn', '🐓'], ['Ente', '🦆']] },
    { id: 'frpa12', lvl: 3, kind: 'bild', pairs: [['Igel', '🦔'], ['Eichhörnchen', '🐿️'], ['Maus', '🐭'], ['Fledermaus', '🦇'], ['Eule', '🦉']] },
    { id: 'frpa13', lvl: 1, kind: 'reim', pairs: [['Lamm', 'Kamm'], ['Weide', 'Seide'], ['Baum', 'Traum'], ['Gras', 'Glas'], ['Stall', 'Ball']] },
    { id: 'frpa14', lvl: 1, kind: 'reim', pairs: [['Hase', 'Nase'], ['Maus', 'Haus'], ['Wiese', 'Riese'], ['Bach', 'Dach'], ['Nest', 'Fest']] },
    { id: 'frpa15', lvl: 2, kind: 'reim', pairs: [['Wolle', 'Knolle'], ['Hecke', 'Schnecke'], ['Biene', 'Schiene'], ['Feld', 'Welt'], ['Kranz', 'Tanz']] },
    { id: 'frpa16', lvl: 2, kind: 'reim', pairs: [['Blüte', 'Tüte'], ['Schaf', 'brav'], ['Mai', 'Brei'], ['Klee', 'Schnee'], ['Halm', 'Qualm']] },
    { id: 'frpa17', lvl: 3, kind: 'reim', pairs: [['Hummel', 'Bummel'], ['Pfütze', 'Mütze'], ['Lämmer', 'Hämmer'], ['Kröte', 'Flöte'], ['Regenwurm', 'Kirchturm']] },
    { id: 'frpa18', lvl: 3, kind: 'reim', pairs: [['Zwiebel', 'Giebel'], ['Fohlen', 'Sohlen'], ['Eier', 'Weiher'], ['Rinde', 'Linde'], ['Wiesel', 'Kiesel']] }
  ]));

  add('luecke', at('fr_laemmer', [
    { id: 'frlu1', lvl: 1, s: 'Das Lamm trinkt _.', ok: 'Milch', no: ['Mehl', 'Mist'] },
    { id: 'frlu2', lvl: 1, s: 'Das Schaf frisst _.', ok: 'Gras', no: ['Glas', 'Graf'] },
    { id: 'frlu3', lvl: 1, s: 'Das Lamm springt über die _.', ok: 'Wiese', no: ['Riese', 'Wolke'] },
    { id: 'frlu4', lvl: 1, s: 'Der Baum blüht _.', ok: 'weiß', no: ['heiß', 'weit'] },
    { id: 'frlu5', lvl: 1, s: 'Die Biene fliegt zur _.', ok: 'Blüte', no: ['Tüte', 'Bluse'] },
    { id: 'frlu6', lvl: 1, s: 'Das Fohlen läuft zur _.', ok: 'Stute', no: ['Stube', 'Stufe'] },
    { id: 'frlu7', lvl: 1, s: 'Die Schirmchen fliegen im _.', ok: 'Wind', no: ['Kind', 'Rind'] },
    { id: 'frlu8', lvl: 1, s: 'Die Kuh steht im _.', ok: 'Stall', no: ['Ball', 'Stuhl'] },
    { id: 'frlu9', lvl: 1, s: 'Das Schaf ruft sein _.', ok: 'Lamm', no: ['Lampe', 'Kamm'] },
    { id: 'frlu10', lvl: 2, s: 'Die Lämmer springen mit allen vier _.', ok: 'Beinen', no: ['Bienen', 'Steinen'] },
    { id: 'frlu11', lvl: 2, s: 'Das Mutterschaf erkennt sein Lamm an der _.', ok: 'Stimme', no: ['Stirne', 'Stimmung'] },
    { id: 'frlu12', lvl: 2, s: 'Am Apfelbaum öffnen sich die rosa _.', ok: 'Blüten', no: ['Tüten', 'Hüte'] },
    { id: 'frlu13', lvl: 2, s: 'Der Schäfer zählt am Abend seine _.', ok: 'Schafe', no: ['Schalen', 'Strafe'] },
    { id: 'frlu14', lvl: 2, s: 'Der Hirtenhund passt auf die _ auf.', ok: 'Herde', no: ['Erde', 'Hürde'] },
    { id: 'frlu15', lvl: 2, s: 'Im Wind fallen die Blüten wie _.', ok: 'Schnee', no: ['Schnecke', 'Klee'] },
    { id: 'frlu16', lvl: 2, s: 'Das Lamm schläft eng an seiner _.', ok: 'Mutter', no: ['Butter', 'Futter'] },
    { id: 'frlu17', lvl: 2, s: 'Auf der Weide wächst saftiger _.', ok: 'Klee', no: ['Kleid', 'Schnee'] },
    { id: 'frlu18', lvl: 2, s: 'Die Bienen summen in den _.', ok: 'Kirschblüten', no: ['Kirschkernen', 'Kirchtürmen'] },
    { id: 'frlu19', lvl: 3, s: 'Ein Lamm, das keine Mutter hat, bekommt Milch aus der _.', ok: 'Flasche', no: ['Tasche', 'Flosse'] },
    { id: 'frlu20', lvl: 3, s: 'Wenn das Schaf blökt, antwortet das Lamm mit einem hellen _.', ok: 'Mäh', no: ['Mehl', 'Muh'] },
    { id: 'frlu21', lvl: 3, s: 'Die Pusteblume ist der Samenstand vom _.', ok: 'Löwenzahn', no: ['Löwenmaul', 'Lindenbaum'] },
    { id: 'frlu22', lvl: 3, s: 'Jeder Samen fliegt an einem kleinen _ davon.', ok: 'Schirmchen', no: ['Schirmständer', 'Schürzchen'] },
    { id: 'frlu23', lvl: 3, s: 'Wenn der Kirschbaum blüht, summen in seiner Krone viele _.', ok: 'Bienen', no: ['Birnen', 'Bühnen'] },
    { id: 'frlu24', lvl: 3, s: 'Das Lamm stupst das Euter der Mutter an, damit die _ fließt.', ok: 'Milch', no: ['Wolle', 'Mühle'] },
    { id: 'frlu25', lvl: 3, s: 'Im Mai wird das Gras so hoch, dass man die kleinen Lämmer kaum noch _.', ok: 'sieht', no: ['zieht', 'siebt'] },
    { id: 'frlu26', lvl: 3, s: 'Kurz nach der Geburt steht das Lamm schon auf seinen wackeligen _.', ok: 'Beinchen', no: ['Bienchen', 'Steinchen'] }
  ]));

  add('treppe', at('fr_laemmer', [
    { id: 'frtr1', lvl: 1, steps: ['Das Lamm.', 'Das Lamm springt.', 'Das kleine Lamm springt.'], check: { s: 'Das Lamm ist klein.', r: true } },
    { id: 'frtr2', lvl: 1, steps: ['Der Baum.', 'Der Baum blüht.', 'Der Baum blüht weiß.'], check: { s: 'Der Baum blüht rot.', r: false } },
    { id: 'frtr3', lvl: 1, steps: ['Das Schaf.', 'Das Schaf frisst.', 'Das Schaf frisst Gras.'], check: { s: 'Das Schaf frisst Steine.', r: false } },
    { id: 'frtr4', lvl: 1, steps: ['Die Biene.', 'Die Biene summt.', 'Die Biene summt laut.'], check: { s: 'Die Biene summt.', r: true } },
    { id: 'frtr5', lvl: 1, steps: ['Der Wind.', 'Der Wind weht.', 'Der warme Wind weht.'], check: { s: 'Der Wind ist kalt.', r: false } },
    { id: 'frtr6', lvl: 1, steps: ['Das Fohlen.', 'Das Fohlen läuft.', 'Das Fohlen läuft zur Stute.'], check: { s: 'Das Fohlen läuft zur Stute.', r: true } },
    { id: 'frtr7', lvl: 2, steps: ['Die Lämmer.', 'Die Lämmer springen.', 'Die Lämmer springen über die Wiese.', 'Die jungen Lämmer springen über die Wiese.'], check: { s: 'Die Lämmer schlafen.', r: false } },
    { id: 'frtr8', lvl: 2, steps: ['Der Apfelbaum.', 'Der Apfelbaum blüht.', 'Der Apfelbaum blüht rosa und weiß.', 'Der alte Apfelbaum blüht rosa und weiß.'], check: { s: 'Der Apfelbaum ist alt.', r: true } },
    { id: 'frtr9', lvl: 2, steps: ['Die Pusteblume.', 'Ich puste die Pusteblume an.', 'Ich puste die Pusteblume kräftig an.', 'Ich puste die weiße Pusteblume kräftig an.'], check: { s: 'Die Pusteblume ist weiß.', r: true } },
    { id: 'frtr10', lvl: 2, steps: ['Der Schäfer.', 'Der Schäfer ruft.', 'Der Schäfer ruft seine Schafe.', 'Der Schäfer ruft seine Schafe zum Stall.'], check: { s: 'Der Schäfer ruft die Kühe.', r: false } },
    { id: 'frtr11', lvl: 2, steps: ['Das Gras.', 'Das Gras wächst.', 'Das grüne Gras wächst.', 'Das grüne Gras wächst jeden Tag.'], check: { s: 'Das Gras wächst.', r: true } },
    { id: 'frtr12', lvl: 2, steps: ['Die Schafe.', 'Die Schafe grasen.', 'Die Schafe grasen unter dem Baum.', 'Die Schafe grasen unter dem blühenden Baum.'], check: { s: 'Der Baum blüht.', r: true } },
    { id: 'frtr13', lvl: 3, steps: ['Das Lamm.', 'Das Lamm trinkt.', 'Das Lamm trinkt Milch.', 'Das Lamm trinkt Milch bei seiner Mutter.', 'Das kleine Lamm trinkt Milch bei seiner Mutter.'], check: { s: 'Das Lamm trinkt Wasser aus dem Bach.', r: false } },
    { id: 'frtr14', lvl: 3, steps: ['Der Kirschbaum.', 'Der Kirschbaum blüht.', 'Der Kirschbaum am Feldrand blüht.', 'Der Kirschbaum am Feldrand blüht schneeweiß.', 'Im April blüht der Kirschbaum am Feldrand schneeweiß.'], check: { s: 'Der Kirschbaum blüht im April.', r: true } },
    { id: 'frtr15', lvl: 3, steps: ['Die Wolle.', 'Die Wolle ist dick.', 'Die Wolle der Schafe ist dick.', 'Im Frühling ist die Wolle der Schafe dick und warm.'], check: { s: 'Im Frühling haben die Schafe keine Wolle.', r: false } },
    { id: 'frtr16', lvl: 3, steps: ['Die Schirmchen.', 'Die Schirmchen fliegen.', 'Die Schirmchen fliegen weit.', 'Die kleinen Schirmchen der Pusteblume fliegen weit über die Wiese.'], check: { s: 'Die Schirmchen fliegen über die Wiese.', r: true } },
    { id: 'frtr17', lvl: 3, steps: ['Es regnet.', 'Es regnet leise.', 'Es regnet leise auf die Weide.', 'Es regnet leise auf die Weide, und die Lämmer drängen sich unter den Baum.'], check: { s: 'Die Lämmer stehen unter dem Baum.', r: true } },
    { id: 'frtr18', lvl: 3, steps: ['Der Hirtenhund.', 'Der Hirtenhund rennt.', 'Der Hirtenhund rennt um die Herde.', 'Der Hirtenhund rennt in großen Bögen um die Herde.'], check: { s: 'Der Hirtenhund schläft im Stall.', r: false } }
  ]));

  /* ====================================================================
     Der Blumenrain: Malen · Lies und tu · Formen-Spur
     ==================================================================== */
  add('malen', at('fr_rain', [
    { id: 'frma1', lvl: 1, steps: [{ s: 'Mal den Schmetterling gelb.', obj: 'schmetterling', color: 'gelb' }] },
    { id: 'frma2', lvl: 1, steps: [{ s: 'Mal die Blume blau.', obj: 'blume', color: 'blau' }] },
    { id: 'frma3', lvl: 1, steps: [{ s: 'Mal das Ei blau.', obj: 'ei', color: 'blau' }] },
    { id: 'frma4', lvl: 1, steps: [{ s: 'Mal die Sonne gelb.', obj: 'sonne', color: 'gelb' }] },
    { id: 'frma5', lvl: 1, steps: [{ s: 'Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }] },
    { id: 'frma6', lvl: 1, steps: [{ s: 'Mal den Vogel orange.', obj: 'vogel', color: 'orange' }] },
    { id: 'frma7', lvl: 1, steps: [{ s: 'Mal den Baum rosa.', obj: 'baum', color: 'rosa' }] },
    { id: 'frma8', lvl: 1, steps: [{ s: 'Mal den Fisch blau.', obj: 'fisch', color: 'blau' }] },
    { id: 'frma9', lvl: 2, steps: [{ s: 'Die Sonne scheint. Mal sie orange.', obj: 'sonne', color: 'orange' }, { s: 'Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }] },
    { id: 'frma10', lvl: 2, steps: [{ s: 'Der Zitronenfalter ist gelb. Mal ihn an.', obj: 'schmetterling', color: 'gelb' }, { s: 'Mal die Blume lila.', obj: 'blume', color: 'lila' }] },
    { id: 'frma11', lvl: 2, steps: [{ s: 'Mal das Ei braun wie Zwiebelschalen.', obj: 'ei', color: 'braun' }, { s: 'Mal das Tuch gelb.', obj: 'tuch', color: 'gelb' }] },
    { id: 'frma12', lvl: 2, steps: [{ s: 'Mal den Baum rosa wie Kirschblüten.', obj: 'baum', color: 'rosa' }, { s: 'Mal den Vogel braun.', obj: 'vogel', color: 'braun' }] },
    { id: 'frma13', lvl: 2, steps: [{ s: 'Im Frühling wächst die Morchel. Mal den Pilz braun.', obj: 'pilz', color: 'braun' }, { s: 'Mal das Haus rot.', obj: 'haus', color: 'rot' }] },
    { id: 'frma14', lvl: 2, steps: [{ s: 'Mal das Boot blau.', obj: 'boot', color: 'blau' }, { s: 'Mal den Fisch orange.', obj: 'fisch', color: 'orange' }] },
    { id: 'frma15', lvl: 2, steps: [{ s: 'Mal den Mond gelb.', obj: 'mond', color: 'gelb' }, { s: 'Mal das Haus braun.', obj: 'haus', color: 'braun' }] },
    { id: 'frma16', lvl: 2, steps: [{ s: 'Mal das Herz rosa.', obj: 'herz', color: 'rosa' }, { s: 'Mal die Osterkerze rot.', obj: 'kerze', color: 'rot' }] },
    { id: 'frma17', lvl: 3, steps: [{ s: 'Im Frühling sind die Blätter hellgrün. Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }, { s: 'Der Himmel ist klar, und die Sonne lacht. Mal die Sonne gelb.', obj: 'sonne', color: 'gelb' }, { s: 'Ein Tagpfauenauge fliegt vorbei. Mal den Schmetterling rot.', obj: 'schmetterling', color: 'rot' }] },
    { id: 'frma18', lvl: 3, steps: [{ s: 'Mal das Ei nicht blau, sondern rot.', obj: 'ei', color: 'rot' }, { s: 'Mal das Tuch lila.', obj: 'tuch', color: 'lila' }, { s: 'Mal die Blume gelb wie eine Schlüsselblume.', obj: 'blume', color: 'gelb' }] },
    { id: 'frma19', lvl: 3, steps: [{ s: 'Der Baum hat schon Blätter. Mal ihn grün.', obj: 'baum', color: 'gruen' }, { s: 'Mal das Haus gelb.', obj: 'haus', color: 'gelb' }, { s: 'Es ist schon Abend. Mal die Sonne orange.', obj: 'sonne', color: 'orange' }] },
    { id: 'frma20', lvl: 3, steps: [{ s: 'Am Osterstrauß hängt ein Ei. Mal es braun.', obj: 'ei', color: 'braun' }, { s: 'Daneben hängt ein Herz. Mal es rot.', obj: 'herz', color: 'rot' }, { s: 'Unter dem Strauß liegt ein Tuch. Mal es gelb.', obj: 'tuch', color: 'gelb' }] },
    { id: 'frma21', lvl: 3, steps: [{ s: 'Am Wegrand blühen Veilchen. Mal die Blume lila.', obj: 'blume', color: 'lila' }, { s: 'Ein Zitronenfalter setzt sich darauf. Mal den Schmetterling gelb.', obj: 'schmetterling', color: 'gelb' }, { s: 'Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }] },
    { id: 'frma22', lvl: 3, steps: [{ s: 'Mal nicht die Sonne, sondern den Mond gelb.', obj: 'mond', color: 'gelb' }, { s: 'Neben dem Mond steht ein Stern. Mal ihn auch gelb.', obj: 'stern', color: 'gelb' }, { s: 'Mal das Boot braun.', obj: 'boot', color: 'braun' }] },
    { id: 'frma23', lvl: 3, steps: [{ s: 'Im Bach schwimmt eine Forelle. Mal den Fisch braun.', obj: 'fisch', color: 'braun' }, { s: 'Auf dem Bach fährt ein kleines Boot. Mal es rot.', obj: 'boot', color: 'rot' }, { s: 'Über dem Bach scheint die Sonne. Mal sie gelb.', obj: 'sonne', color: 'gelb' }] },
    { id: 'frma24', lvl: 3, steps: [{ s: 'Am Maibaum flattern bunte Bänder. Mal das Tuch blau.', obj: 'tuch', color: 'blau' }, { s: 'Am Kranz hängt ein Herz. Mal das Herz rot.', obj: 'herz', color: 'rot' }, { s: 'Über dem Baum steht die Sonne. Mal sie orange.', obj: 'sonne', color: 'orange' }] }
  ]));

  add('tu', at('fr_rain', [
    { id: 'frtu1', lvl: 1, s: 'Tipp auf den Schmetterling.',
      things: [{ id: 'falter', e: '🦋', label: 'Schmetterling' }, { id: 'biene', e: '🐝', label: 'Biene' }, { id: 'kaefer', e: '🐞', label: 'Käfer' }], ans: { tap: 'falter' } },
    { id: 'frtu2', lvl: 1, s: 'Tipp auf die Biene.',
      things: [{ id: 'muecke', e: '🦟', label: 'Mücke' }, { id: 'biene', e: '🐝', label: 'Biene' }, { id: 'raupe', e: '🐛', label: 'Raupe' }], ans: { tap: 'biene' } },
    { id: 'frtu3', lvl: 1, s: 'Tipp auf die kleine Blume.',
      things: [{ id: 'gross', e: '🌼', label: 'Blume', size: 1.3 }, { id: 'klein', e: '🌼', label: 'Blume', size: 0.7 }], ans: { tap: 'klein' } },
    { id: 'frtu4', lvl: 1, s: 'Leg das Blatt zur Raupe.',
      things: [{ id: 'blatt', e: '🍃', label: 'Blatt' }, { id: 'nuss', e: '🌰', label: 'Nuss' }],
      targets: [{ id: 'raupe', e: '🐛', label: 'Raupe' }, { id: 'fisch', e: '🐟', label: 'Fisch' }], ans: { drag: 'blatt', to: 'raupe' } },
    { id: 'frtu5', lvl: 1, s: 'Stell die Blume in die Vase.',
      things: [{ id: 'blume', e: '🌷', label: 'Blume' }, { id: 'loeffel', e: '🥄', label: 'Löffel' }],
      targets: [{ id: 'vase', e: '🏺', label: 'Vase' }, { id: 'korb', e: '🧺', label: 'Korb' }], ans: { drag: 'blume', to: 'vase' } },
    { id: 'frtu6', lvl: 1, s: 'Tipp auf die Sonne.',
      things: [{ id: 'mond', e: '🌙', label: 'Mond' }, { id: 'stern', e: '⭐', label: 'Stern' }, { id: 'sonne', e: '☀️', label: 'Sonne' }], ans: { tap: 'sonne' } },
    { id: 'frtu7', lvl: 1, s: 'Leg das Ei in den Korb.',
      things: [{ id: 'ei', e: '🥚', label: 'Ei' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'wasser', e: '💧', label: 'Wasser' }], ans: { drag: 'ei', to: 'korb' } },
    { id: 'frtu8', lvl: 1, s: 'Gib dem Hasen die Möhre.',
      things: [{ id: 'moehre', e: '🥕', label: 'Möhre' }, { id: 'nuss', e: '🥜', label: 'Nuss' }],
      targets: [{ id: 'hase', e: '🐇', label: 'Hase' }, { id: 'vogel', e: '🐦', label: 'Vogel' }], ans: { drag: 'moehre', to: 'hase' } },
    { id: 'frtu9', lvl: 1, s: 'Tipp auf den großen Schmetterling.',
      things: [{ id: 'klein', e: '🦋', label: 'Schmetterling', size: 0.7 }, { id: 'gross', e: '🦋', label: 'Schmetterling', size: 1.3 }], ans: { tap: 'gross' } },
    { id: 'frtu10', lvl: 2, s: 'Die Biene will zur Blume. Zieh sie hin.',
      things: [{ id: 'biene', e: '🐝', label: 'Biene' }, { id: 'kaefer', e: '🐞', label: 'Marienkäfer' }],
      targets: [{ id: 'blume', e: '🌼', label: 'Blume' }, { id: 'pilz', e: '🍄', label: 'Pilz' }], ans: { drag: 'biene', to: 'blume' } },
    { id: 'frtu11', lvl: 2, s: 'Leg die Raupe auf das Blatt, nicht auf die Blüte.',
      things: [{ id: 'raupe', e: '🐛', label: 'Raupe' }, { id: 'schnecke', e: '🐌', label: 'Schnecke' }],
      targets: [{ id: 'bluete', e: '🌸', label: 'Blüte' }, { id: 'blatt', e: '🍃', label: 'Blatt' }], ans: { drag: 'raupe', to: 'blatt' } },
    { id: 'frtu12', lvl: 2, s: 'Tipp auf den kleinen Marienkäfer.',
      things: [{ id: 'gross', e: '🐞', label: 'Marienkäfer', size: 1.3 }, { id: 'biene', e: '🐝', label: 'Biene', size: 0.7 }, { id: 'klein', e: '🐞', label: 'Marienkäfer', size: 0.7 }], ans: { tap: 'klein' } },
    { id: 'frtu13', lvl: 2, s: 'Bring dem Vogel die Raupe.',
      things: [{ id: 'raupe', e: '🐛', label: 'Raupe' }, { id: 'nuss', e: '🌰', label: 'Nuss' }],
      targets: [{ id: 'fisch', e: '🐟', label: 'Fisch' }, { id: 'vogel', e: '🐦', label: 'Vogel' }], ans: { drag: 'raupe', to: 'vogel' } },
    { id: 'frtu14', lvl: 2, s: 'Die Blume hat Durst. Bring ihr Wasser.',
      things: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'laub', e: '🍂', label: 'Laub' }],
      targets: [{ id: 'blume', e: '🌷', label: 'Blume' }, { id: 'fisch', e: '🐟', label: 'Fisch' }], ans: { drag: 'wasser', to: 'blume' } },
    { id: 'frtu15', lvl: 2, s: 'Tipp auf die gelbe Blume.',
      things: [{ id: 'tulpe', e: '🌷', label: 'Tulpe' }, { id: 'gelb', e: '🌼', label: 'Blume' }, { id: 'rose', e: '🌹', label: 'Rose' }], ans: { tap: 'gelb' } },
    { id: 'frtu16', lvl: 2, s: 'Der Schmetterling ist müde. Setz ihn auf die Blume.',
      things: [{ id: 'falter', e: '🦋', label: 'Schmetterling' }, { id: 'biene', e: '🐝', label: 'Biene' }],
      targets: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'blume', e: '🌸', label: 'Blume' }], ans: { drag: 'falter', to: 'blume' } },
    { id: 'frtu17', lvl: 2, s: 'Leg das Ei nicht in die Tasse, sondern in den Korb.',
      things: [{ id: 'ei', e: '🥚', label: 'Ei' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      targets: [{ id: 'tasse', e: '☕', label: 'Tasse' }, { id: 'korb', e: '🧺', label: 'Korb' }], ans: { drag: 'ei', to: 'korb' } },
    { id: 'frtu18', lvl: 2, s: 'Der Igel hat Hunger. Gib ihm den Käfer.',
      things: [{ id: 'kaefer', e: '🐞', label: 'Käfer' }, { id: 'blume', e: '🌼', label: 'Blume' }],
      targets: [{ id: 'hase', e: '🐇', label: 'Hase' }, { id: 'igel', e: '🦔', label: 'Igel' }], ans: { drag: 'kaefer', to: 'igel' } },
    { id: 'frtu19', lvl: 3, s: 'Die Hummel sucht Nektar. Bring sie zur Blüte, nicht zum Pilz.',
      things: [{ id: 'hummel', e: '🐝', label: 'Hummel' }, { id: 'kaefer', e: '🐞', label: 'Käfer' }],
      targets: [{ id: 'pilz', e: '🍄', label: 'Pilz' }, { id: 'bluete', e: '🌸', label: 'Blüte' }], ans: { drag: 'hummel', to: 'bluete' } },
    { id: 'frtu20', lvl: 3, s: 'Im Nest der Henne liegen ein großes und ein kleines Ei. Leg das kleine Ei in den Korb.',
      things: [{ id: 'gross', e: '🥚', label: 'Ei', size: 1.3 }, { id: 'klein', e: '🥚', label: 'Ei', size: 0.7 }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'pfanne', e: '🍳', label: 'Pfanne' }], ans: { drag: 'klein', to: 'korb' } },
    { id: 'frtu21', lvl: 3, s: 'Es fängt an zu regnen. Die Biene will nach Hause. Zieh sie zum Bienenhaus.',
      things: [{ id: 'biene', e: '🐝', label: 'Biene' }, { id: 'falter', e: '🦋', label: 'Schmetterling' }],
      targets: [{ id: 'schirm', e: '🌂', label: 'Schirm' }, { id: 'haus', e: '🏠', label: 'Bienenhaus' }], ans: { drag: 'biene', to: 'haus' } },
    { id: 'frtu22', lvl: 3, s: 'Tipp nicht auf die Biene und nicht auf den Käfer, sondern auf die Raupe.',
      things: [{ id: 'biene', e: '🐝', label: 'Biene' }, { id: 'kaefer', e: '🐞', label: 'Käfer' }, { id: 'raupe', e: '🐛', label: 'Raupe' }], ans: { tap: 'raupe' } },
    { id: 'frtu23', lvl: 3, s: 'Der Hase hat am Abend Hunger. Gib ihm keinen Pilz, sondern Klee.',
      things: [{ id: 'pilz', e: '🍄', label: 'Pilz' }, { id: 'klee', e: '☘️', label: 'Klee' }],
      targets: [{ id: 'hase', e: '🐇', label: 'Hase' }, { id: 'igel', e: '🦔', label: 'Igel' }], ans: { drag: 'klee', to: 'hase' } },
    { id: 'frtu24', lvl: 3, s: 'Die kleine Raupe will sich satt fressen. Leg ihr das große Blatt hin.',
      things: [{ id: 'klein', e: '🍃', label: 'Blatt', size: 0.7 }, { id: 'gross', e: '🍃', label: 'Blatt', size: 1.3 }],
      targets: [{ id: 'raupe', e: '🐛', label: 'Raupe' }, { id: 'schnecke', e: '🐌', label: 'Schnecke' }], ans: { drag: 'gross', to: 'raupe' } },
    { id: 'frtu25', lvl: 3, s: 'Die Sonne ist untergegangen. Tipp auf das, was jetzt am Himmel leuchtet.',
      things: [{ id: 'sonne', e: '☀️', label: 'Sonne' }, { id: 'mond', e: '🌙', label: 'Mond' }, { id: 'regenbogen', e: '🌈', label: 'Regenbogen' }], ans: { tap: 'mond' } },
    { id: 'frtu26', lvl: 3, s: 'Ein Marienkäfer krabbelt über die Wiese. Er möchte zur Blume, nicht zur Biene.',
      things: [{ id: 'kaefer', e: '🐞', label: 'Marienkäfer' }, { id: 'schnecke', e: '🐌', label: 'Schnecke' }],
      targets: [{ id: 'biene', e: '🐝', label: 'Biene' }, { id: 'blume', e: '🌼', label: 'Blume' }], ans: { drag: 'kaefer', to: 'blume' } }
  ]));

  add('spur', at('fr_rain', [
    { id: 'frsp1', lvl: 1, form: 'gerade', say: 'Fahr die gerade Linie nach, wie eine Furche auf dem Acker. Danach lauf draußen eine lange, gerade Furche.' },
    { id: 'frsp2', lvl: 1, form: 'bogen', say: 'Fahr den Bogen nach, rund wie ein Regenbogen. Danach lauf draußen einen großen Bogen.' },
    { id: 'frsp3', lvl: 1, form: 'bogen', say: 'Fahr den Bogen nach, wie ein Lamm, das in die Luft springt. Danach spring draußen in kleinen Bögen.' },
    { id: 'frsp4', lvl: 2, form: 'welle', say: 'Fahr die Welle nach, auf und ab, wie ein Schmetterling im Flug. Danach flattere draußen in Wellen über die Wiese.' },
    { id: 'frsp5', lvl: 2, form: 'zacke', say: 'Fahr die Zacken nach, wie den Rand von einem Löwenzahnblatt. Danach lauf draußen im Zickzack.' },
    { id: 'frsp6', lvl: 2, form: 'welle', say: 'Fahr die Welle nach, wie der Wind, der über das junge Korn streicht. Danach lauf draußen in Wellen.' },
    { id: 'frsp7', lvl: 3, form: 'spirale', say: 'Fahr die Spirale nach, von außen nach innen, wie ein junger Farn, der noch eingerollt ist. Danach lauf draußen eine Spirale.' },
    { id: 'frsp8', lvl: 3, form: 'flechtband', say: 'Fahr das Flechtband nach, drüber und drunter, wie die Bänder am Maibaum. Danach flicht aus drei Bändern einen Zopf.' }
  ]));

  /* ====================================================================
     Der Maienplatz: Wortschlange · W-Fragen
     ==================================================================== */
  add('schlange', at('fr_maien', [
    { id: 'frsch1', lvl: 1, s: 'Der Mai ist da.' },
    { id: 'frsch2', lvl: 1, s: 'Die Bienen summen.' },
    { id: 'frsch3', lvl: 1, s: 'Wir tanzen im Kreis.' },
    { id: 'frsch4', lvl: 1, s: 'Der Baum ist hoch.' },
    { id: 'frsch5', lvl: 1, s: 'Oben hängt ein Kranz.' },
    { id: 'frsch6', lvl: 1, s: 'Die Bänder wehen.' },
    { id: 'frsch7', lvl: 1, s: 'Der Flieder duftet.' },
    { id: 'frsch8', lvl: 1, s: 'Wir singen ein Mailied.' },
    { id: 'frsch9', lvl: 1, s: 'Die Sonne wärmt uns.' },
    { id: 'frsch10', lvl: 1, s: 'Der Kuckuck ruft.' },
    { id: 'frsch11', lvl: 1, s: 'Ein Schwarm fliegt.' },
    { id: 'frsch12', lvl: 1, s: 'Mama bindet Blumen.' },
    { id: 'frsch13', lvl: 2, s: 'Im Mai blüht der Apfelbaum.' },
    { id: 'frsch14', lvl: 2, s: 'Die Kinder tanzen um den Maibaum.' },
    { id: 'frsch15', lvl: 2, s: 'Am Ast hängt ein Bienenschwarm.' },
    { id: 'frsch16', lvl: 2, s: 'Der Imker holt die Bienen.' },
    { id: 'frsch17', lvl: 2, s: 'Er schüttelt sie in einen Korb.' },
    { id: 'frsch18', lvl: 2, s: 'Die bunten Bänder flattern im Wind.' },
    { id: 'frsch19', lvl: 2, s: 'Wir binden einen Kranz aus Blumen.' },
    { id: 'frsch20', lvl: 2, s: 'Am Abend singt die Amsel.' },
    { id: 'frsch21', lvl: 2, s: 'Die Maiglöckchen blühen im Wald.' },
    { id: 'frsch22', lvl: 2, s: 'Der Kuckuck ruft seinen Namen.' },
    { id: 'frsch23', lvl: 2, s: 'Auf der Wiese blüht der Löwenzahn.' },
    { id: 'frsch24', lvl: 2, s: 'Die Bienen suchen ein neues Zuhause.' },
    { id: 'frsch25', lvl: 3, s: 'Am ersten Mai stellen die Leute im Dorf den Maibaum auf.' },
    { id: 'frsch26', lvl: 3, s: 'Der Bienenschwarm hängt wie eine große Traube am Ast.' },
    { id: 'frsch27', lvl: 3, s: 'Mitten im Schwarm sitzt die alte Königin.' },
    { id: 'frsch28', lvl: 3, s: 'Der Imker bleibt ganz ruhig und spricht leise.' },
    { id: 'frsch29', lvl: 3, s: 'Beim Tanzen flechten die Kinder die Bänder um den Baum.' },
    { id: 'frsch30', lvl: 3, s: 'Der Kranz aus Birkengrün leuchtet hell in der Sonne.' },
    { id: 'frsch31', lvl: 3, s: 'In der Nacht duftet der Flieder bis in die Stube.' },
    { id: 'frsch32', lvl: 3, s: 'Nach dem Tanz sitzen alle unter dem blühenden Kastanienbaum.' },
    { id: 'frsch33', lvl: 3, s: 'Die Schwalben fliegen hoch und das Wetter bleibt schön.' },
    { id: 'frsch34', lvl: 3, s: 'Im Mai bleibt es bis spät am Abend hell.' }
  ]));

  add('wfrage', at('fr_maien', [
    { id: 'frwf1', lvl: 1, text: 'Mitten im Dorf steht der Maibaum. Oben hängt ein Kranz.', q: 'Was hängt oben?', a: ['Kranz'] },
    { id: 'frwf2', lvl: 1, text: 'Lea tanzt um den Maibaum. Sie hält ein rotes Band.', q: 'Was hält Lea?', a: ['Band'] },
    { id: 'frwf3', lvl: 1, text: 'Am Apfelbaum hängt ein Bienenschwarm. Er summt laut.', q: 'Wo hängt der Bienenschwarm?', a: ['Apfelbaum'] },
    { id: 'frwf4', lvl: 1, text: 'Der Imker heißt Herr Klee. Er trägt einen Schleier.', q: 'Wie heißt der Imker?', a: ['Herr Klee', 'Klee'] },
    { id: 'frwf5', lvl: 1, text: 'Im Mai blüht der Flieder. Er duftet süß.', q: 'Was blüht im Mai?', a: ['Flieder'] },
    { id: 'frwf6', lvl: 1, text: 'Tom bindet einen Kranz. Er nimmt Gras und Blumen.', q: 'Wer bindet einen Kranz?', a: ['Tom'] },
    { id: 'frwf7', lvl: 1, text: 'Der Kuckuck ruft im Wald. Wir hören ihn gut.', q: 'Wo ruft der Kuckuck?', a: ['Wald'] },
    { id: 'frwf8', lvl: 1, text: 'Die Bienen fliegen zum Rapsfeld. Es leuchtet gelb.', q: 'Welches Feld leuchtet gelb?', a: ['Rapsfeld'] },
    { id: 'frwf9', lvl: 1, text: 'Oma backt einen Kuchen. Sie nimmt Rhabarber.', q: 'Was nimmt Oma für den Kuchen?', a: ['Rhabarber'] },
    { id: 'frwf10', lvl: 2, text: 'Am ersten Mai stellen die Leute den Maibaum auf. Viele Hände helfen mit. Zum Schluss steht der Baum ganz gerade.', q: 'In welchem Monat stellen die Leute den Maibaum auf?', a: ['Mai'] },
    { id: 'frwf11', lvl: 2, text: 'Der Bienenschwarm hängt am Ast. Der Imker hält einen Korb darunter. Dann schüttelt er den Ast.', q: 'Was hält der Imker unter den Schwarm?', a: ['Korb'] },
    { id: 'frwf12', lvl: 2, text: 'Mia und Paul flechten Bänder um den Baum. Mias Band ist grün. Pauls Band ist blau.', q: 'Welche Farbe hat Pauls Band?', a: ['blau'] },
    { id: 'frwf13', lvl: 2, text: 'Die Kastanie blüht. Ihre Blüten sehen aus wie kleine Kerzen.', q: 'Wie sehen die Blüten aus?', a: ['Kerzen', 'kleine Kerzen'] },
    { id: 'frwf14', lvl: 2, text: 'Im Mai kommen die Kühe auf die Weide. Sie springen vor Freude. Das Gras ist frisch und saftig.', q: 'Wohin kommen die Kühe im Mai?', a: ['Weide'] },
    { id: 'frwf15', lvl: 2, text: 'Die Maiglöckchen blühen im Schatten der Bäume. Sie duften fein. Aber sie sind giftig.', q: 'Wo blühen die Maiglöckchen?', a: ['Schatten'] },
    { id: 'frwf16', lvl: 2, text: 'Der Imker heißt Herr Klee. Er hat sieben Bienenvölker. Im Mai haben die Bienen viel Arbeit.', q: 'Wie viele Bienenvölker hat Herr Klee?', a: ['sieben'] },
    { id: 'frwf17', lvl: 2, text: 'Nach dem Tanz gibt es Kuchen und Saft. Alle sitzen auf langen Bänken unter dem Baum.', q: 'Worauf sitzen alle?', a: ['Bänken'] },
    { id: 'frwf18', lvl: 2, text: 'Die Schwalben bauen ihr Nest im Stall. Den Lehm holen sie vom Bach.', q: 'Woher holen die Schwalben den Lehm?', a: ['Bach'] },
    { id: 'frwf19', lvl: 3, text: 'Im Frühling wird ein Bienenvolk oft sehr groß. Dann fliegt die alte Königin mit vielen Bienen aus. Sie suchen eine neue Wohnung. Bis sie eine gefunden haben, hängen sie als Traube an einem Ast.', q: 'Wer fliegt mit vielen Bienen aus?', a: ['Königin', 'alte Königin'] },
    { id: 'frwf20', lvl: 3, text: 'Der Maibaum ist ein langer, gerader Stamm. Die Äste werden abgeschnitten. Nur ganz oben bleibt ein grüner Wipfel stehen. Darunter hängt der Kranz mit den Bändern.', q: 'Was bleibt ganz oben stehen?', a: ['Wipfel', 'grüner Wipfel'] },
    { id: 'frwf21', lvl: 3, text: 'Lotte bindet einen Maienkranz. Sie nimmt Efeu, Gänseblümchen und Vergissmeinnicht. Ihr Bruder bringt noch ein paar Zweige vom Weißdorn.', q: 'Wer bringt Zweige vom Weißdorn?', a: ['Bruder'] },
    { id: 'frwf22', lvl: 3, text: 'Am Abend wird es jetzt nicht mehr so früh dunkel. Die Kinder spielen draußen, bis die Amsel ihr Abendlied singt. Dann ruft Mama zum Essen.', q: 'Wer singt ein Abendlied?', a: ['Amsel'] },
    { id: 'frwf23', lvl: 3, text: 'Herr Klee stellt einen leeren Bienenkasten auf. Am Nachmittag zieht der Schwarm ein. Jetzt hat der Imker ein neues Volk.', q: 'Wann zieht der Schwarm ein?', a: ['Nachmittag'] },
    { id: 'frwf24', lvl: 3, text: 'Auf dem Rapsfeld blüht alles gelb. Es duftet süß und ein wenig nach Honig. Tausende Bienen sammeln dort Nektar.', q: 'Was sammeln die Bienen auf dem Rapsfeld?', a: ['Nektar'] },
    { id: 'frwf25', lvl: 3, text: 'Beim Maientanz gehen die Kinder im Kreis. Die einen gehen links herum, die anderen rechts herum. So flechten sich die Bänder um den Baum.', q: 'Was wird um den Baum geflochten?', a: ['Bänder'] },
    { id: 'frwf26', lvl: 3, text: 'Der Holunder blüht erst im Juni. Aber der Weißdorn in der Hecke ist im Mai schon ganz weiß. Seine Blüten riechen ein wenig streng.', q: 'Welcher Strauch ist im Mai schon ganz weiß?', a: ['Weißdorn'] }
  ]));

  /* ---------- Die Geschichte: ein Frühling am Bach und auf dem Acker ---------- */
  // need: so viele Stempel auf dem jeweiligen Blatt braucht es für dieses Kapitel
  C.story.push(
    { id: 'fr0', sheet: 'lenz', title: 'Das Licht kehrt zurück', need: 0, text: 'Es ist Anfang März. Auf der Fensterbank steht noch die Kerze von Lichtmess. Jeden Morgen wird es ein bisschen früher hell. Vom Dach tropft es: tipp, tapp, tipp. Die Eiszapfen werden kleiner und kleiner. {name} öffnet das Fenster. Die Luft riecht anders, nach nasser Erde und nach etwas Neuem. Eine Amsel sitzt auf dem Zaun und singt. „Hörst du?“, fragt der Wind. „Der Winter packt seine Sachen. Komm, wir gehen zum Bach.“' },
    { id: 'fr1', sheet: 'lenz', title: 'Silberne Kätzchen', need: 1, text: 'Am Bach liegt nur noch am Rand ein wenig Eis. Das Wasser gluckert und glitzert. Es ist kalt und klar. An den Weiden sitzen kleine graue Kätzchen, weich wie Samt. {name} streicht mit dem Finger darüber. Einige sind schon aufgeblüht und leuchten gelb. „Das sind die ersten Blüten für die Bienen“, sagt eine alte Frau am Ufer. Da summt es auch schon. Eine Biene landet auf einem Kätzchen und wird ganz gelb vom Blütenstaub. {name} lacht leise. Der Frühling hat angefangen.' },
    { id: 'fr2', sheet: 'lenz', title: 'Die Krokuswiese', need: 2, text: 'Unter den Birken ist der Schnee fast weg. Überall schauen kleine Spitzen aus dem Gras. Weiße Schneeglöckchen lassen ihre Köpfe hängen, als ob sie leise läuten. Daneben öffnen sich die Krokusse, lila, weiß und gelb. Wenn die Sonne scheint, gehen sie weit auf. Wenn eine Wolke kommt, schließen sie sich wieder. {name} legt sich bäuchlings ins Gras und schaut ganz nah hin. In einem Krokus sitzt eine Hummel und brummt. „Guten Morgen“, flüstert {name}. Die Hummel brummt zurück.' },
    { id: 'fr3', sheet: 'lenz', title: 'Aprilwetter', need: 3, text: 'Am Morgen scheint die Sonne. Am Mittag kommen dunkle Wolken, und es prasselt Graupel auf die Wiese. Kleine weiße Körner hüpfen über den Weg. {name} stellt sich unter die große Weide. Dann ist der Schauer vorbei, so schnell, wie er gekommen ist. Die Sonne kommt zurück, und über dem Bach steht ein Regenbogen: Rot, Orange, Gelb, Grün, Blau und Lila. Die Pfützen glänzen wie Spiegel. {name} springt mitten hinein. Platsch! „So ist der April“, sagt der Wind. „Er weiß nie, was er will.“' },
    { id: 'fr4', sheet: 'lenz', title: 'Die Wanderung im Dunkeln', need: 4, text: 'An einem milden Abend regnet es leise. Am Waldrand raschelt es im Laub. {name} leuchtet mit einer Lampe auf den Weg. Da krabbelt eine Kröte, langsam und schwer. Und noch eine. Und noch eine! Eine Kröte trägt sogar eine kleinere auf dem Rücken. „Sie wandern zum Teich“, sagt ein Junge mit einem Eimer. „Dort sind sie selbst einmal geschlüpft.“ Am Weg steht ein niedriger Zaun. Dahinter sammeln die Helfer die Kröten ein und tragen sie behutsam über die Straße. {name} hilft mit. Eine Kröte schaut {name} mit goldenen Augen an.' },
    { id: 'fr5', sheet: 'lenz', title: 'Perlen im Teich', need: 5, text: 'Ein paar Tage später ist der Teich voller Leben. Im Wasser liegen lange Schnüre wie Ketten aus schwarzen Perlen. Das ist der Laich der Kröten. Daneben schwimmen dicke Ballen aus Froschlaich. Die Sonne wärmt das flache Wasser am Ufer. {name} sitzt ganz still auf einem Stein und schaut. Zwei Wochen später kommt {name} wieder. Da zappelt es in den Perlen. Kleine schwarze Kaulquappen schlüpfen und schwimmen davon, mit winzigen wedelnden Schwänzen. „Bald bekommt ihr Beine“, sagt {name}. „Dann kommt ihr an Land.“' },
    { id: 'fr6', sheet: 'lenz', title: 'Die weiße Hecke', need: 6, text: 'Am Feldweg steht eine lange Hecke. Über Nacht ist sie weiß geworden, als hätte es noch einmal geschneit. Aber es ist kein Schnee. Es sind die Blüten der Schlehe. Sie blühen, bevor die Blätter kommen. Tief drinnen zwischen den Dornen raschelt es. Eine Amsel fliegt hinein, im Schnabel einen Halm. Sie fliegt wieder hinaus, holt Moos und verschwindet in der Hecke. „Sie baut ein Nest“, denkt {name} und geht ein paar Schritte zurück. Ein Nest schaut man nur von Weitem an. Die Amsel soll in Ruhe bauen können.' },
    { id: 'fr7', sheet: 'lenz', title: 'Heimkehr aus dem Süden', need: 7, text: 'Eines Morgens ruft es aus dem Wald: „Kuckuck! Kuckuck!“ {name} bleibt stehen und lauscht. Am Himmel über dem Hof flitzen schmale Vögel mit langen, gegabelten Schwänzen. Die Schwalben sind wieder da! Sie waren den ganzen Winter in Afrika. Über Berge und über das Meer sind sie geflogen. Jetzt sausen sie in den Stall, wo ihr altes Nest unter dem Balken klebt. „Woher kennt ihr nur den Weg?“, fragt {name}. Die Schwalben zwitschern. Aber sie verraten es nicht.' },
    { id: 'fr8', sheet: 'lenz', title: 'Eier färben', need: 8, text: 'In der Küche duftet es nach Zwiebeln. Auf dem Tisch liegt ein Berg aus braunen Zwiebelschalen. {name} sucht im Garten kleine Blätter: Petersilie, Klee und ein winziges Farnblatt. Jedes Blatt wird auf ein Ei gelegt. Dann kommt ein Stück alter Strumpf darum, fest zugebunden. Im großen Topf brodeln die Eier mit den Schalen. Das Wasser wird rotbraun. Als die Eier fertig sind, schneidet {name} die Strümpfe auf. Da leuchten die Eier golden und braun, und auf jedem schimmert hell ein Blatt. In der Vase wartet schon der Osterstrauß aus Birkenzweigen.' },
    { id: 'fr9', sheet: 'lenz', title: 'Der Ostermorgen', need: 9, text: 'Am Ostermorgen ist {name} ganz früh wach. Draußen ist es noch kühl, und auf dem Gras liegt Tau. Langsam steigt die Sonne über den Hügel. Alles beginnt zu glitzern. Am Rand der Wiese sitzt ein Hase. Er stellt die langen Ohren auf, schaut kurz herüber und hoppelt davon. Unter dem Busch liegt etwas Rundes. Es ist ein goldbraunes Ei mit einem hellen Kleeblatt. Im Dorf läuten die Glocken. {name} hält das Ei in beiden Händen. Am Bach blühen jetzt die Sumpfdotterblumen, gelb wie kleine Sonnen. Der Frühling ist ganz da.' },
    { id: 'fr10', sheet: 'acker', title: 'Das Pferd vor dem Pflug', need: 0, text: 'Hinter dem Dorf liegt ein großer Acker. Dort wartet ein starkes braunes Pferd. Es heißt Bruno und hat eine lange, helle Mähne. Der Bauer spannt es vor den Pflug. „Hü!“, ruft er leise, und Bruno zieht. Das Eisen vom Pflug schneidet in den Boden und dreht die Erde um. Braune Schollen glänzen in der Sonne. Es riecht nach feuchter Erde. Hinter dem Pflug hüpfen Krähen und picken nach Würmern. {name} geht neben Bruno her, Furche um Furche, bis zum Ende vom Feld und wieder zurück.' },
    { id: 'fr11', sheet: 'acker', title: 'Die Saat', need: 1, text: 'Der Acker ist gepflügt, und die Egge hat die Erde fein und krümelig gemacht. Jetzt bindet sich der Bauer ein Tuch um. Das ist das Sätuch, und darin liegen die Körner. Mit weitem Schwung wirft er sie aus, Schritt für Schritt, Wurf für Wurf. Die Körner fliegen wie ein goldener Fächer. Auch {name} darf eine Handvoll werfen. Hoch über dem Feld steigt eine Lerche auf. Sie singt und singt, immer höher, bis sie nur noch ein Punkt im Blau ist. „Sie singt für die Saat“, sagt der Bauer.' },
    { id: 'fr12', sheet: 'acker', title: 'Der Duft der Kräuter', need: 2, text: 'Neben dem Bauernhaus liegt der Kräutergarten. Die Beete sind mit kleinen Steinen eingefasst. Der Schnittlauch steht schon in grünen Büscheln. Die Minze schiebt ihre ersten Blätter aus der Erde. {name} reibt ein Blatt der Zitronenmelisse zwischen den Fingern. Es duftet frisch wie eine Zitrone. Am Zaun wachsen Brennnesseln. „Die pflücken wir nur mit Handschuhen“, sagt die Bäuerin. „Aus den jungen Spitzen kochen wir Tee.“ Zum Abendbrot gibt es Brot mit Quark und frischem Schnittlauch. So schmeckt der Frühling, findet {name}.' },
    { id: 'fr13', sheet: 'acker', title: 'Was unter der Erde geschieht', need: 3, text: 'Ein paar Tage lang regnet es sanft. {name} geht jeden Morgen zum Acker und schaut. Zuerst sieht man nichts als braune Erde. Aber unter der Erde geschieht etwas. Jedes Korn trinkt Wasser und wird dick. Es schickt eine winzige Wurzel nach unten und einen Keim nach oben. Ein Regenwurm schiebt sich vorbei und lockert den Boden. Und dann, an einem sonnigen Morgen, liegt ein grüner Hauch über dem ganzen Feld. Tausend feine Spitzen stehen in langen Reihen. „Die Saat ist aufgegangen!“, ruft {name}.' },
    { id: 'fr14', sheet: 'acker', title: 'Die Lämmer', need: 4, text: 'Auf der Weide am Hang stehen die Mutterschafe. Neben ihnen springen die Lämmer. Sie hüpfen mit allen vier Beinen zugleich in die Luft, als wären ihre Beine aus Federn. Dann rennen sie im Kreis und purzeln übereinander. Ein Lamm ist noch ganz klein und wackelig. Es ruft „mäh“, und seine Mutter antwortet sofort. Die Schäferin lächelt. „Jede Mutter kennt die Stimme von ihrem Lamm“, sagt sie. Das kleine Lamm kommt näher und schnuppert an der Hand von {name}. Seine Nase ist warm und weich.' },
    { id: 'fr15', sheet: 'acker', title: 'Die Apfelblüte', need: 5, text: 'Im Mai blühen die Obstbäume. Die Apfelbäume tragen rosa Knospen. Wenn sie aufgehen, sind die Blüten weiß mit einem rosa Rand. In den Kronen summen die Bienen. Doch in einer Nacht wird es noch einmal kalt. Am Morgen liegt Reif auf der Wiese. „Hoffentlich erfrieren die Blüten nicht“, sagt die Bäuerin. {name} legt die Hand an einen Stamm und wartet. Die Sonne steigt, der Reif schmilzt, und die Blüten leuchten weiter. Ein paar Tage später fallen die Blütenblätter wie Schnee ins Gras.' },
    { id: 'fr16', sheet: 'acker', title: 'Am Blumenrain', need: 6, text: 'Am Rand vom Feld wächst ein bunter Streifen. Hier blühen Schlüsselblumen, Wiesenschaumkraut und Hahnenfuß. Hier darf alles wachsen, wie es will. An einem Stängel hängt eine kleine Puppe. {name} hockt sich hin und wartet ganz still. Die Puppe bewegt sich. Sie reißt auf, und heraus kriecht ein Schmetterling mit nassen, zerknitterten Flügeln. Langsam werden die Flügel glatt. Sie sind weiß, und an den Spitzen leuchten sie orange. „Ein Aurorafalter“, flüstert {name}. Der Falter öffnet die Flügel, schließt sie, öffnet sie wieder und fliegt davon, über das junge Korn.' },
    { id: 'fr17', sheet: 'acker', title: 'Der Schwarm', need: 7, text: 'An einem warmen Mittag braust es über dem Dorf. Tausende Bienen fliegen wie eine dunkle Wolke durch die Luft. Dann setzen sie sich an einen Ast vom alten Apfelbaum. Dort hängen sie als große, summende Traube. „Ein Schwarm“, sagt der Imker ruhig. „Die alte Königin ist mit vielen Bienen ausgezogen. Sie suchen eine neue Wohnung.“ Er hält einen Korb aus Stroh unter den Ast und schüttelt einmal kräftig. Die Traube plumpst in den Korb. {name} steht mit Abstand da und hält den Atem an. Am Abend summt das neue Volk zufrieden in seinem Korb.' },
    { id: 'fr18', sheet: 'acker', title: 'Der Maibaum', need: 8, text: 'Am ersten Mai ist das ganze Dorf auf dem Platz. Ein langer, gerader Stamm liegt im Gras. Oben ist ein grüner Wipfel, darunter ein Kranz aus Birkengrün mit vielen bunten Bändern. Mit Stangen und Seilen richten die Leute den Baum auf, langsam, Stück für Stück, bis er ganz gerade steht. Dann nimmt jedes Kind ein Band. {name} hält ein gelbes. Die Musik beginnt. Die einen gehen links herum, die anderen rechts herum, drunter und drüber. So flechten sich die Bänder um den Stamm wie ein bunter Zopf.' },
    { id: 'fr19', sheet: 'acker', title: 'Der Maienabend', need: 9, text: 'Der Tanz ist vorbei. Alle sitzen unter der blühenden Kastanie, und es gibt Rhabarberkuchen. Die Tage sind jetzt lang. Es ist schon Abend, aber es ist noch hell. {name} geht noch einmal über die Felder. Das Korn steht schon eine Handbreit hoch. Die Lämmer schlafen bei ihren Müttern. Im Teich quaken die Frösche, und über dem Bach jagen die Schwalben. Eine Amsel singt ihr Abendlied vom Dach. {name} denkt an das Eis am Bach, an die Kröten und an die Saat. So viel ist gewachsen. „Und nun?“, fragt {name}. Der Wind ist warm und flüstert: „Nun kommt der Sommer.“' }
  );

})(window.L = window.L || {});
