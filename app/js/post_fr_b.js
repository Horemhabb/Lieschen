/* Lieschen – Tagespost: Frühling, Wochen 8–13 und die zwei Zwischentage. Format: docs/TAGESPOST.md */
(function (L) {
  'use strict';
  var P = L.post = L.post || {};
  P.wochen = P.wochen || {};
  P.zwischen = P.zwischen || {};

  /* ---- wk_fr08: Kirschblüte und Bienen ---- */
  P.wochen.wk_fr08 = {
    serie: 'Die Bienen im alten Pfahl',
    tage: [
      {
        marke: '🌸',
        brief: {
          von: 'jost',
          text: 'Heute früh war es endlich warm genug. Meine Bienen sind aus dem Stock gekrochen und losgeflogen. Sie fliegen geradewegs zum Kirschbaum, der ganz weiß blüht. Ich sitze auf meiner Bank und schaue ihnen zu. Der ganze Baum summt und brummt. Das ist für mich die schönste Musik im Frühling.',
          frage: 'Welche Geräusche hörst du im Frühling gern?',
          wahl: ['Ich höre gern die Vögel singen.', 'Ich mag das Summen der Bienen.', 'Ich höre gern den Regen am Fenster.'],
          start: 'Im Frühling höre ich gern',
          woerter: ['Vögel', 'Bienen', 'Regen', 'Wind', 'singen', 'summen']
        },
        kapitel: {
          titel: 'Die Biene am Zaun',
          text: 'Der alte Kirschbaum in Opa Jakobs Garten blüht. Till liegt im Gras, und {name} schaut in die weißen Zweige. Überall summen Bienen. Eine kleine Biene fliegt aber nicht zu den Blüten. Sie ist rund und hat einen braunen Pelz. Sie landet auf dem alten Zaunpfahl neben dem Baum. Dort krabbelt sie in ein winziges Loch und ist fort. Till setzt sich auf. „Eine Biene, die im Holz wohnt?“, staunt er. {name} geht ganz nah heran und lauscht. Im Pfahl raschelt es leise. Was macht die kleine Biene dort drinnen?',
          frage: { q: 'Wohin krabbelt die kleine Biene?', opts: ['unter einen Stein', 'in ein winziges Loch', 'in einen Blumentopf'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Biene', 'Der Imker', 'Das Huhn', 'Opa Jakob'],
          tut: ['summt', 'schläft', 'sucht eine Blüte', 'träumt vom Honig'],
          wo: ['im Kirschbaum', 'auf der Bank', 'hinter dem Zaun', 'unter den Blüten'] }
      },
      {
        marke: '🐝',
        brief: {
          von: 'gesa',
          text: 'Vor dem Backhaus steht ein junger Kirschbaum. Heute hat der Wind seine Blütenblätter bis auf mein Fensterbrett geweht. Es sah aus, als hätte jemand Zucker gestreut. Ich habe einen Hefezopf gebacken und ans Fenster gestellt. Nun liegen drei weiße Blättchen oben darauf. So schön habe ich noch keinen Zopf verziert.',
          frage: 'Welchen Kuchen oder welches Gebäck magst du gern?',
          wahl: ['Ich mag Streuselkuchen am liebsten.', 'Am liebsten esse ich Hefezopf mit Butter.', 'Ich mag Kuchen mit Kirschen.'],
          start: 'Am liebsten mag ich',
          woerter: ['Kuchen', 'Zopf', 'Streusel', 'Kirschen', 'Butter', 'süß']
        },
        kapitel: {
          titel: 'Gelber Staub am Bauch',
          text: 'Till und {name} warten still neben dem Pfahl. Da kommt die kleine Biene wieder heraus. Sie putzt sich und fliegt in den Kirschbaum. Nach einer Weile kehrt sie zurück. Ihr Bauch ist ganz gelb vom Blütenstaub. Sie schlüpft in das Loch und bleibt lange drinnen. Da kommt Imker Jost am Zaun vorbei. „Ist das eine von deinen Bienen?“, fragt Till. Jost beugt sich vor und lächelt. „Nein, das ist eine Mauerbiene. Sie lebt allein und baut ihr Nest in kleine Löcher. Den gelben Staub sammelt sie für ihre Kinder.“',
          frage: { q: 'Wie nennt Jost die kleine Biene?', opts: ['Mauerbiene', 'Honigbiene', 'Hummel'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Biene', 'Blüte', 'Pfahl', 'gelb'], satz: 'Die Biene sammelt gelben Staub.' }
      },
      {
        marke: '✉️',
        brief: {
          von: 'emil',
          text: 'Mein Weg führt in diesen Tagen unter lauter blühenden Bäumen entlang. Gestern ist mir eine Blüte in die Posttasche gefallen. Sie lag genau auf einem Brief für Oma Grete. Ich habe sie darauf liegen lassen. Oma Grete hat sich sehr gefreut. Manchmal schickt eben auch ein Baum einen Gruß.',
          frage: 'Wem würdest du gern einen Brief schreiben?',
          wahl: ['Ich schreibe gern meiner Oma.', 'Ich würde meiner Tante schreiben.', 'Ich schreibe gern an Emil.'],
          start: 'Ich schreibe gern an',
          woerter: ['Oma', 'Opa', 'Tante', 'Freundin', 'Freund', 'Emil']
        },
        kapitel: {
          titel: 'Der morsche Zaun',
          text: 'Am nächsten Morgen steht Opa Jakob mit dem Spaten am Zaun. Er rüttelt an dem alten Pfahl. „Der ist ganz morsch“, sagt er. „Der Zaun muss neu gemacht werden, bevor er umfällt.“ Till erschrickt. „Aber in dem Pfahl wohnt eine Biene!“ Opa Jakob setzt die Brille auf und schaut genau hin. In dem Holz sind viele kleine Löcher. Drei davon sind mit Lehm verschlossen. „Sieh an“, brummt er. „Da hat schon jemand Türen gemauert.“ Er kratzt sich am Kopf. Wohin nur mit den kleinen Bienen?',
          frage: { q: 'Womit sind drei Löcher verschlossen?', opts: ['mit Wachs', 'mit Moos', 'mit Lehm'], ok: 2 }
        },
        spiel: { typ: 'theater', titel: 'Besuch am Zaunpfahl', rollen: ['Till', 'Imker Jost'],
          zeilen: [[0, 'Jost, warum wohnt die Biene ganz allein?'], [1, 'Mauerbienen brauchen kein großes Volk.'],
            [0, 'Hat sie denn keine Königin?'], [1, 'Nein. Jede baut ihr eigenes kleines Nest.'],
            [0, 'Sticht sie mich, wenn ich zuschaue?'], [1, 'Sie ist sehr sanft. Bleib einfach ruhig stehen.'],
            [0, 'Dann schaue ich ihr noch lange zu.'], [1, 'Tu das. Ich setze mich zu dir.']] }
      },
      {
        marke: '🐣',
        brief: {
          von: 'hanne',
          text: 'Draußen blühen die Kirschbäume, doch meine Henne Hilde bleibt im Stall. Sie sitzt seit vielen Tagen auf ihrem Nest. Nur kurz steht sie auf, um zu fressen und zu trinken. Heute habe ich ein leises Piepen gehört. Bald schlüpfen die Küken, da bin ich sicher. Ich bin schon ganz gespannt.',
          frage: 'Worauf freust du dich gerade?',
          wahl: ['Ich freue mich auf den Sommer.', 'Ich freue mich auf meinen Geburtstag.', 'Ich freue mich auf einen Ausflug.'],
          start: 'Ich freue mich auf',
          woerter: ['Sommer', 'Ferien', 'Geburtstag', 'Besuch', 'Ausflug', 'Fest']
        },
        kapitel: {
          titel: 'In Opa Jakobs Werkstatt',
          text: '„Wir bauen ihnen ein neues Haus“, sagt Opa Jakob. In der Werkstatt sucht er ein dickes Stück Eichenholz aus. Es ist hart und trocken. Dann spannt er es fest und nimmt den Bohrer. Der Bohrer surrt, und helle Späne fliegen. Loch um Loch bohrt er in das Holz, tief und gerade. Till darf die Ränder mit Sandpapier glatt schleifen. „Ganz glatt muss es sein“, erklärt Opa Jakob. „Sonst reißen sich die Bienen die zarten Flügel auf.“ {name} schnuppert an den frischen Spänen. Zum Schluss nagelt Opa Jakob ein kleines Dach darauf.',
          frage: { q: 'Aus welchem Holz ist das neue Haus?', opts: ['aus Eichenholz', 'aus Birkenholz', 'aus Tannenholz'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'jakob', anlass: 'Opa Jakob braucht zwei Schilder für Werkstatt und Garten.', texte: ['Werkstatt offen', 'Hier wohnen Bienen'] }
      },
      {
        marke: '🌧️',
        brief: {
          von: 'agathe',
          text: 'Heute hat es den ganzen Tag geregnet. Die Bienen bleiben dann zu Hause, und die Gänseblümchen schließen ihre Blüten. Ich habe am Fenster gesessen und Kräuter sortiert. Der Regen hat auf das Dach getrommelt wie kleine Finger. Nach dem Regen riecht der Garten am allerbesten. Dann gehe ich hinaus und atme tief ein.',
          frage: 'Was machst du gern, wenn es regnet?',
          wahl: ['Ich male gern, wenn es regnet.', 'Ich höre dann gern Geschichten.', 'Ich springe gern in die Pfützen.'],
          start: 'Bei Regen mag ich',
          woerter: ['malen', 'lesen', 'spielen', 'Pfützen', 'Geschichten', 'basteln']
        },
        kapitel: {
          titel: 'Warten im Regen',
          text: 'Das Bienenhaus hängt nun an der Schuppenwand, gleich beim Kirschbaum. Dort scheint die Sonne am längsten hin. Doch heute scheint keine Sonne. Es regnet, und die Tropfen klopfen auf das kleine Dach. Till steht mit {name} unter dem Vordach und wartet. Keine einzige Biene lässt sich sehen. „Sie mögen unser Haus nicht“, sagt Till leise. Opa Jakob legt ihm die Hand auf die Schulter. „Bei Regen fliegt keine Biene aus. Hab Geduld bis morgen.“ Till nickt. Aber in der Nacht träumt er von lauter leeren Löchern.',
          frage: { q: 'Wo hängt das Bienenhaus?', opts: ['am Gartentor', 'an der Schuppenwand', 'am Backhaus'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Bienen brummen um blühende Birnbäume.', 'Kleine Kinder können keine Kirschkerne knacken.'] }
      },
      {
        marke: '🧵',
        brief: {
          von: 'ida',
          text: 'Ich webe gerade ein Tuch, so weiß wie die Kirschblüten. Das Schiffchen saust hin und her durch die Fäden. Klack, klack, macht der Webstuhl dazu. Durchs offene Fenster weht der Duft vom Obstgarten herein. Manchmal fliegt eine Biene ins Zimmer und schaut mir zu. Dann fliegt sie wieder hinaus zu den Blüten.',
          frage: 'Welche Farbe magst du am liebsten?',
          wahl: ['Meine liebste Farbe ist Blau.', 'Ich mag Rot am liebsten.', 'Am schönsten finde ich Grün.'],
          start: 'Meine liebste Farbe ist',
          woerter: ['Blau', 'Rot', 'Gelb', 'Grün', 'Rosa', 'Weiß']
        },
        kapitel: {
          titel: 'Lehm für die Türen',
          text: 'Am Morgen scheint die Sonne warm auf die Schuppenwand. Till und {name} sitzen still davor. Da! Eine Mauerbiene landet auf dem neuen Haus. Sie krabbelt in ein Loch, kommt heraus und probiert das nächste. Dann fliegt sie fort. „Sie sucht etwas“, flüstert Till. Da fällt ihm der Lehm am alten Pfahl ein. Er rennt zu Töpferin Rosa. Sie gibt ihm eine Schale mit feuchtem Lehm. Till stellt sie unter das Bienenhaus. Bald sitzt die Biene am Schalenrand. Sie rollt ein Kügelchen Lehm und trägt es in ihr Loch.',
          frage: { q: 'Wer gibt Till die Schale mit Lehm?', opts: ['Töpferin Rosa', 'Weberin Ida', 'Müllerin Gesa'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'DIE BIENEN SIND DA' }
      },
      {
        marke: '🍒',
        brief: {
          von: 'till',
          text: 'Ich kenne jetzt einen guten Platz. Man legt sich unter einen blühenden Baum und schaut nach oben. Dann sieht man nur Weiß und ein wenig Blau. Wenn der Wind kommt, schneit es Blütenblätter. Eins ist mir genau auf die Nase gefallen. Ich habe ganz still gehalten, bis es weitergeflogen ist.',
          frage: 'Wo ist dein liebster Platz draußen?',
          wahl: ['Mein liebster Platz ist im Garten.', 'Ich bin am liebsten auf der Wiese.', 'Am liebsten sitze ich unter einem Baum.'],
          start: 'Mein liebster Platz ist',
          woerter: ['Garten', 'Wiese', 'Baum', 'Schaukel', 'Park', 'Hof']
        },
        kapitel: {
          titel: 'Der alte Pfahl darf bleiben',
          text: 'Nach ein paar Tagen sind fünf Löcher im neuen Haus mit Lehm verschlossen. Opa Jakob hat inzwischen den Zaun neu gebaut. Den alten Pfahl hat er aber nicht fortgeworfen. Er steht jetzt an der Schuppenwand, gleich neben dem Bienenhaus. „Hinter den Lehmtüren schlafen die Bienenkinder“, sagt Opa Jakob. „Sie schlüpfen erst im nächsten Frühling.“ Till staunt. So lange muss er warten? {name} schaut hinauf in den Kirschbaum. Die Blüten fallen schon, und winzige grüne Kirschen sitzen an den Zweigen. „Dann warten wir eben zusammen“, sagt Till. Eine Mauerbiene summt an seinem Ohr vorbei.',
          frage: { q: 'Wann schlüpfen die jungen Bienen?', opts: ['im Herbst', 'in einer Woche', 'im nächsten Frühling'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐝', t: 'die Biene' }, { e: '👴', t: 'der Opa' }, { e: '🐔', t: 'das Huhn' }, { e: '🦋', t: 'der Schmetterling' }, { e: '👦', t: 'der Junge' }, { e: '🐈', t: 'die Katze' }],
          wo: [{ e: '🌸', t: 'im Kirschbaum' }, { e: '🏡', t: 'im Garten' }, { e: '🪑', t: 'auf der Bank' }, { e: '🌷', t: 'im Blumenbeet' }, { e: '🏚️', t: 'im Schuppen' }, { e: '🌳', t: 'unter dem Baum' }],
          ding: [{ e: '🍯', t: 'einen Honigtopf' }, { e: '🔨', t: 'einen Hammer' }, { e: '🍒', t: 'eine Kirsche' }, { e: '🧺', t: 'einen Korb' }, { e: '🔑', t: 'einen Schlüssel' }, { e: '🥚', t: 'ein Ei' }] }
      }
    ]
  };

  /* ---- wk_fr09: Maibaum und Walpurgis (Tag 5 ist der 1. Mai) ---- */
  P.wochen.wk_fr09 = {
    serie: 'Das blaue Band',
    tage: [
      {
        marke: '⚒️',
        brief: {
          von: 'konrad',
          text: 'In der Schmiede habe ich heute einen großen Eisenring geschmiedet. Er kommt oben an den Maibaum und hält den Kranz. Das Eisen hat geglüht wie die Abendsonne. Mit jedem Hammerschlag wurde der Ring runder. Nun kühlt er im Eimer ab und zischt dabei. Bald steht der Baum mitten im Dorf.',
          frage: 'Was hast du zuletzt mit deinen Händen gemacht?',
          wahl: ['Ich habe ein Bild gemalt.', 'Ich habe etwas aus Holz gebaut.', 'Ich habe beim Backen geholfen.'],
          start: 'Ich habe zuletzt',
          woerter: ['gemalt', 'gebaut', 'gebacken', 'geknetet', 'Bild', 'Teig']
        },
        kapitel: {
          titel: 'Sieben Bänder',
          text: 'Bald wird der Maibaum aufgestellt. Weberin Ida hat dafür sieben lange Bänder gewebt. Eins ist rot, eins gelb, eins grün und eins blau. Dazu kommen ein weißes, ein rosa und ein violettes Band. Till und {name} helfen beim Aufhängen. Die Bänder sind frisch gewaschen und sollen im Garten trocknen. Sie flattern an der Leine wie ein Regenbogen. „Das blaue ist das schönste“, sagt Till. Ida nickt. „Die Farbe stammt von einer Pflanze. Dafür habe ich lange gebraucht.“ Am Abend hängen die Bänder noch draußen. „Morgen rollen wir sie auf“, sagt Ida.',
          frage: { q: 'Wie viele Bänder hat Ida gewebt?', opts: ['fünf', 'sieben', 'zehn'], ok: 1 }
        },
        spiel: { typ: 'geheim', von: 'ida', botschaft: 'KOMM ZUM MAIBAUM' }
      },
      {
        marke: '🎀',
        brief: {
          von: 'anselm',
          text: 'Heute früh hing Nebel über der Mühle. Das Mühlrad hat sich trotzdem fleißig gedreht. Ich habe Mehl für den großen Maikuchen gemahlen. Gesa will ihn für das ganze Dorf backen. Jetzt habe ich wieder Mehl an der Nase und in den Haaren. Die Spatzen warten schon auf die Körner vor der Tür.',
          frage: 'Wobei hilfst du zu Hause gern?',
          wahl: ['Ich helfe gern beim Kochen.', 'Ich decke gern den Tisch.', 'Ich gieße gern die Blumen.'],
          start: 'Ich helfe gern beim',
          woerter: ['Kochen', 'Backen', 'Aufräumen', 'Gießen', 'Tischdecken', 'Einkaufen']
        },
        kapitel: {
          titel: 'Eines fehlt',
          text: 'Am Morgen läuft Till mit {name} in Idas Garten. Die Bänder hängen still an der Leine. Till zählt: eins, zwei, drei, vier, fünf, sechs. Er zählt noch einmal. Es bleiben sechs. Das blaue Band ist fort! Ida kommt aus dem Haus und schaut unter die Leine. Dort liegt nichts. „Der Wind war es nicht“, sagt sie. „Die Nacht war ganz still.“ {name} schnuppert am Gartenzaun und bleibt plötzlich stehen. An einer Latte hängt ein blauer Faden. Er zittert ein wenig in der Morgenluft. Till zupft ihn ab. Wohin führt diese Spur?',
          frage: { q: 'Was hängt an der Zaunlatte?', opts: ['eine Feder', 'ein grünes Blatt', 'ein blauer Faden'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐈', t: 'die Katze' }, { e: '👧', t: 'das Mädchen' }, { e: '🐦', t: 'der Vogel' }, { e: '👵', t: 'die Oma' }, { e: '🐐', t: 'die Ziege' }, { e: '🧚', t: 'die Fee' }],
          wo: [{ e: '🌳', t: 'unter der Birke' }, { e: '🏠', t: 'im Haus' }, { e: '🌾', t: 'im Heu' }, { e: '⛰️', t: 'auf dem Hügel' }, { e: '🚪', t: 'hinter der Tür' }, { e: '🌉', t: 'auf der Brücke' }],
          ding: [{ e: '🎀', t: 'ein Band' }, { e: '🥁', t: 'eine Trommel' }, { e: '👒', t: 'einen Hut' }, { e: '🌼', t: 'eine Blume' }, { e: '🧺', t: 'einen Korb' }, { e: '🎈', t: 'einen Luftballon' }] }
      },
      {
        marke: '👒',
        brief: {
          von: 'grete',
          text: 'Als ich ein Kind war, habe ich auch um den Maibaum getanzt. Ich hatte einen Kranz aus Gänseblümchen im Haar. Mein Band war gelb wie eine Butterblume. Einmal bin ich falsch herum gelaufen, und alles hat sich verknotet. Da haben wir so gelacht, dass keiner mehr tanzen konnte. Daran denke ich heute gern.',
          frage: 'Worüber hast du zuletzt gelacht?',
          wahl: ['Ich habe über einen Witz gelacht.', 'Ich habe über unsere Katze gelacht.', 'Ich habe beim Spielen gelacht.'],
          start: 'Ich habe gelacht über',
          woerter: ['Witz', 'Katze', 'Hund', 'Spiel', 'lustig', 'Freunde']
        },
        kapitel: {
          titel: 'Die Spur aus Fäden',
          text: 'Till und {name} suchen weiter. Am Rosenbusch hängt der nächste blaue Faden. Ein dritter liegt mitten auf dem Weg. Die Spur führt aus dem Garten hinaus und den Hang hinab. {name} läuft voraus, die Nase dicht am Boden. Unten liegt der Hof von Bäuerin Hanne. Vor der Scheune finden sie noch einen Faden. Er klemmt im Spalt des großen Tores. Das Tor steht eine Handbreit offen. Till späht hinein. Drinnen ist es dämmrig und still. Es riecht nach Heu und Sommer. Ganz oben im Heu raschelt es leise.',
          frage: { q: 'Wohin führt die Spur?', opts: ['zur Scheune', 'zur Mühle', 'zum Backhaus'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Band', 'Faden', 'Scheune', 'blau'], satz: 'Das blaue Band ist fort.' }
      },
      {
        marke: '🐈',
        brief: {
          von: 'rosa',
          text: 'Für das Maifest habe ich viele kleine Becher getöpfert. Jeder bekommt einen Kranz aus Punkten am Rand. Heute durften sie in den Brennofen. Der Ofen ist sehr heiß, darum bleibe ich immer dabei. Morgen mache ich die Tür auf und schaue nach. Das ist jedes Mal wie ein Geschenk auspacken.',
          frage: 'Was würdest du gern aus Ton formen?',
          wahl: ['Ich würde eine Schale formen.', 'Ich möchte ein kleines Tier formen.', 'Ich würde einen Becher machen.'],
          start: 'Aus Ton forme ich',
          woerter: ['Schale', 'Becher', 'Tier', 'Kugel', 'Schnecke', 'Vase']
        },
        kapitel: {
          titel: 'Im Heu',
          text: 'Till holt Bäuerin Hanne. Zusammen steigen sie die Leiter zum Heuboden hinauf. {name} wartet unten und lauscht. Oben in einer Mulde liegt Hannes graue Katze Minka. An ihrem Bauch liegen drei winzige Kätzchen. Und unter ihnen schimmert es blau. Minka hat das Band ins Heu getragen und ein Nest daraus gemacht. „Darum war sie gestern verschwunden“, flüstert Hanne. Die Kätzchen haben die Augen noch fest geschlossen. Eines gähnt ganz klein. Till wagt kaum zu atmen. Das Band kann er nicht wegnehmen. Aber was wird nun aus dem Maibaum?',
          frage: { q: 'Wie viele Kätzchen liegen im Heu?', opts: ['zwei', 'drei', 'fünf'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Blaue Bänder baumeln bunt am blanken Birkenbaum.', 'Der Maibaum macht im Mai manchen Maikäfer munter.'] }
      },
      {
        marke: '🌿',
        brief: {
          von: 'agathe',
          text: 'Heute Abend brennt am Hügel das Walpurgisfeuer. Die Großen hüten es bis zum Schluss. Ich werfe ein Bündel trockener Kräuter hinein. Dann duftet der Rauch nach Salbei und Thymian. So sagen wir dem Winter Lebewohl. Morgen früh beginnt der Mai.',
          frage: 'Welchen Duft magst du besonders gern?',
          wahl: ['Ich mag den Duft von Blumen.', 'Ich rieche gern frisches Brot.', 'Ich mag den Duft nach Regen.'],
          start: 'Besonders gern rieche ich',
          woerter: ['Blumen', 'Brot', 'Regen', 'Kuchen', 'Gras', 'Zimt']
        },
        kapitel: {
          titel: 'Ein Zopf aus Wolle',
          text: 'Ida schüttelt den Kopf. „Zum Weben reicht die Zeit nicht mehr. Morgen ist schon das Fest.“ Till lässt die Schultern hängen. Da klopft Oma Grete an die Tür. Sie hat ein Knäuel blaue Wolle im Korb. „Dann flechten wir eben ein Band“, sagt sie. Sie knotet drei lange Fäden an die Türklinke. Till flicht, Grete hält, und Ida misst nach. {name} passt auf, dass das Knäuel nicht davonrollt. Der Zopf wird länger und länger. Draußen wird es Abend. Noch fehlt ein gutes Stück. Ob sie rechtzeitig fertig werden?',
          frage: { q: 'Wer bringt die blaue Wolle?', opts: ['Oma Grete', 'Bäuerin Hanne', 'Müllerin Gesa'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Vor dem Fest', rollen: ['Till', 'Weberin Ida'],
          zeilen: [[0, 'Ida, ist der Zopf nun lang genug?'], [1, 'Halt ihn einmal hoch. Ja, er reicht.'],
            [0, 'Er ist nicht so glatt wie deine Bänder.'], [1, 'Dafür ist er mit vielen Händen gemacht.'],
            [0, 'Darf ich ihn morgen beim Tanzen halten?'], [1, 'Natürlich. Du hast ihn ja geflochten.'],
            [0, 'Dann übe ich heute schon die Schritte.'], [1, 'Gut. Und ich knote ihn oben fest.']] }
      },
      {
        marke: '🥁',
        brief: {
          von: 'emil',
          text: 'Heute ist der erste Mai, und ich trage keine Post aus. Dafür habe ich meine Mütze mit Birkengrün geschmückt. Auf dem Dorfplatz spielt die Musik. Alle haben sich fein gemacht, sogar der Hund vom Schmied trägt eine Schleife. Ich tanze nicht so gut, aber ich klatsche laut. Das kann ich nämlich richtig gut.',
          frage: 'Welches Fest feierst du am liebsten?',
          wahl: ['Ich feiere am liebsten Geburtstag.', 'Am liebsten mag ich Weihnachten.', 'Ich mag das Sommerfest am liebsten.'],
          start: 'Am liebsten feiere ich',
          woerter: ['Geburtstag', 'Weihnachten', 'Ostern', 'Sommerfest', 'Fasching', 'Musik']
        },
        kapitel: {
          titel: 'Der Tanz um den Maibaum',
          text: 'Am ersten Maimorgen steht das ganze Dorf auf dem Platz. Schmied Konrad und Müller Anselm richten den Maibaum auf. Oben hängt der grüne Kranz. Sieben Bänder flattern herab: sechs gewebte und ein geflochtenes. Der blaue Zopf schwingt lustig im Wind. Die Trommel schlägt, und die Kinder greifen zu. Till hält den Zopf fest in der Hand. Sie tanzen im Kreis, die einen links herum, die anderen rechts herum. Die Bänder legen sich bunt um den Stamm. {name} hüpft im Takt nebenher. Ida steht am Rand und lächelt. „Das blaue ist doch das schönste“, sagt sie leise.',
          frage: { q: 'Wer richtet den Maibaum auf?', opts: ['Emil und Jost', 'Opa Jakob und Till', 'Konrad und Anselm'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'gesa', anlass: 'Gesa braucht zwei Schilder für ihren Kuchenstand am Maifest.', texte: ['Frischer Maikuchen', 'Bitte zugreifen'] }
      },
      {
        marke: '🍰',
        brief: {
          von: 'gesa',
          text: 'Vom großen Maikuchen ist kein Krümel übrig geblieben. Das freut eine Bäckerin am meisten. Heute räume ich das Backhaus auf und summe die Tanzlieder. Meine Füße sind noch müde vom Fest. Am Maibaum flattern die Bänder weiter im Wind. Er bleibt den ganzen Monat stehen.',
          frage: 'Welches Lied singst du gern?',
          wahl: ['Ich singe gern Frühlingslieder.', 'Ich singe am liebsten beim Wandern.', 'Ich summe gern vor mich hin.'],
          start: 'Ich singe gern',
          woerter: ['Lied', 'Frühling', 'laut', 'leise', 'summen', 'tanzen']
        },
        kapitel: {
          titel: 'Besuch bei Minka',
          text: 'Nach dem Fest ist es still im Dorf. Till und {name} schleichen mit Hanne auf den Heuboden. Minka liegt in ihrem Nest und schnurrt. Die drei Kätzchen schlafen dicht an dicht auf dem blauen Band. Eines ist grau, eines schwarz und eines getigert. Das graue hebt den Kopf und blinzelt. Zum ersten Mal sind seine Augen einen Spalt offen. „Es schaut dich an“, flüstert Hanne. Till lächelt. „Das Band darf für immer hierbleiben.“ Unten wartet Ida. „Im nächsten Jahr webe ich acht Bänder“, sagt sie. „Eins davon gehört gleich der Katze.“',
          frage: { q: 'Worauf schlafen die Kätzchen?', opts: ['auf dem blauen Band', 'auf einem Kissen', 'auf einer Decke'], ok: 0 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Katze', 'Der Trommler', 'Das Kätzchen', 'Weberin Ida'],
          tut: ['tanzt', 'schnurrt', 'sucht ein Band', 'wartet auf das Fest'],
          wo: ['im Heu', 'unter dem Maibaum', 'auf dem Dorfplatz', 'hinter der Scheune'] }
      }
    ]
  };

  /* ---- wk_fr10: Löwenzahnwiese ---- */
  P.wochen.wk_fr10 = {
    serie: 'Die Reise des Schirmchens',
    tage: [
      {
        marke: '🐄',
        brief: {
          von: 'hanne',
          text: 'Heute durften meine Kühe zum ersten Mal wieder auf die Weide. Den ganzen Winter standen sie im Stall. Als das Tor aufging, sind sie losgesprungen wie junge Kälber. Die Wiese ist gelb vom Löwenzahn. Den fressen sie besonders gern. Am Abend roch die Milch nach Frühling, das schwöre ich.',
          frage: 'Was machst du draußen am liebsten?',
          wahl: ['Ich renne gern über die Wiese.', 'Ich klettere gern auf Bäume.', 'Ich spiele am liebsten Fangen.'],
          start: 'Draußen mag ich',
          woerter: ['rennen', 'klettern', 'Fangen', 'schaukeln', 'Wiese', 'Ball']
        },
        kapitel: {
          titel: 'Eine Pusteblume am Zaun',
          text: 'Die Wiese hinter dem Hof leuchtet gelb vom Löwenzahn. Am Zaun steht schon eine weiße Pusteblume. Till pflückt sie und holt tief Luft. Er pustet, so fest er kann. Hundert kleine Schirmchen steigen auf und tanzen davon. Die meisten landen gleich im Gras. Nur eines steigt höher und höher. Es schwebt über den Zaun und über den Weg. {name} schaut ihm mit großen Augen nach. „Dem laufen wir hinterher!“, ruft Till. „Ich will wissen, wo es landet.“ Schon rennen die beiden los. Das Schirmchen segelt auf die Mühle zu.',
          frage: { q: 'Wohin segelt das Schirmchen?', opts: ['auf die Mühle zu', 'zum Wald', 'zum Kirchturm'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Pusteblumen pusten Peter und Paula prustend durch den Park.', 'Wenn der Wind weht, wehen weiße Wölkchen weit weg.'] }
      },
      {
        marke: '🐝',
        brief: {
          von: 'jost',
          text: 'Meine Bienen kommen heute ganz gelb nach Hause. Sie waren im Löwenzahn und haben sich im Blütenstaub gewälzt. An den Hinterbeinen tragen sie dicke gelbe Höschen. So nennen wir Imker die kleinen Päckchen aus Blütenstaub. Ich sitze am Flugloch und zähle sie. Bei hundert höre ich auf und staune nur noch.',
          frage: 'Welches kleine Tier beobachtest du gern?',
          wahl: ['Ich beobachte gern Ameisen.', 'Ich schaue gern den Vögeln zu.', 'Ich mag Schnecken und Käfer.'],
          start: 'Ich beobachte gern',
          woerter: ['Ameisen', 'Käfer', 'Schnecken', 'Vögel', 'Bienen', 'Schmetterlinge']
        },
        kapitel: {
          titel: 'Mehl an der Nase',
          text: 'Vor der Mühle steht Müller Anselm und klopft einen Mehlsack aus. Eine weiße Wolke stäubt um ihn herum. Das Schirmchen sinkt tiefer und tiefer. Es landet mitten auf Anselms Nase. Dort ist es vom Mehl kaum zu sehen. „Nicht bewegen!“, ruft Till außer Atem. Anselm schielt auf seine Nasenspitze. Es kitzelt. Seine Nase zuckt, einmal, zweimal. „Hatschi!“ Das Schirmchen fliegt in hohem Bogen davon. Anselm lacht und wischt sich die Augen. „Gute Reise, kleiner Gast!“ Till und {name} winken und laufen weiter. Jetzt treibt der Wind das Schirmchen zur Schmiede.',
          frage: { q: 'Wo landet das Schirmchen?', opts: ['auf dem Mühlrad', 'auf Anselms Nase', 'auf einem Hut'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'anselm', anlass: 'Müller Anselm braucht zwei Schilder für die Mühle.', texte: ['Frisches Mehl', 'Bitte Tür schließen'] }
      },
      {
        marke: '🌼',
        brief: {
          von: 'agathe',
          text: 'Der Löwenzahn ist für mich kein Unkraut. Seine Blüten sind kleine Sonnen, und seine Wurzel reicht tief in die Erde. Heute habe ich einen Korb voll Blüten gesammelt. Daraus koche ich einen goldenen Sirup, süß wie Honig. Das ganze Haus duftet danach. Ein Glas stelle ich für den Winter zurück.',
          frage: 'Welche Blume gefällt dir am besten?',
          wahl: ['Mir gefällt die Sonnenblume am besten.', 'Ich mag Gänseblümchen am liebsten.', 'Am schönsten finde ich Tulpen.'],
          start: 'Am besten gefällt mir',
          woerter: ['Sonnenblume', 'Tulpe', 'Rose', 'Löwenzahn', 'Gänseblümchen', 'gelb']
        },
        kapitel: {
          titel: 'Über der Schmiede',
          text: 'In der Schmiede glüht die Esse. Schmied Konrad hämmert an einem Hufeisen. Durch die offene Tür schwebt das Schirmchen herein. Till bleibt draußen stehen, denn drinnen ist es heiß. Über der Glut steigt warme Luft auf. Sie hebt das Schirmchen hoch wie eine unsichtbare Hand. Es wirbelt hinauf bis unter das Dach. Dort schlüpft es durch die Luke ins Freie. „Da oben ist es!“, ruft Till. Konrad tritt vor die Tür und schaut hinauf. Das Schirmchen ist nur noch ein heller Punkt am Himmel. Und von Westen ziehen graue Wolken heran.',
          frage: { q: 'Was hebt das Schirmchen hoch?', opts: ['ein Vogel', 'ein Besen', 'warme Luft'], ok: 2 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Löwenzahn', 'Die Kuh', 'Das Schirmchen', 'Müller Anselm'],
          tut: ['tanzt', 'niest', 'träumt vom Fliegen', 'wartet auf den Wind'],
          wo: ['auf der Wiese', 'vor der Mühle', 'über dem Dach', 'im Regen'] }
      },
      {
        marke: '🧶',
        brief: {
          von: 'ida',
          text: 'Heute habe ich Wolle gelb gefärbt. Dafür nehme ich Birkenblätter, die geben ein helles Gelb. Die Wolle zieht lange im warmen Topf. Dann hänge ich sie an die Leine. Nun leuchtet sie wie die Wiese vor meinem Fenster. Daraus webe ich ein Tuch für den Sommer.',
          frage: 'Was ist bei dir zu Hause gelb?',
          wahl: ['Bei uns ist eine Tasse gelb.', 'Mein Pullover ist gelb.', 'Wir haben gelbe Blumen am Fenster.'],
          start: 'Gelb ist bei uns',
          woerter: ['Tasse', 'Pullover', 'Blumen', 'Kissen', 'Butter', 'Zitrone']
        },
        kapitel: {
          titel: 'Mit der Post unterwegs',
          text: 'Die ersten Tropfen fallen. Till und {name} stellen sich unter die Linde am Dorfplatz. Hoch oben wird das Schirmchen feucht. Es faltet seine feinen Härchen zusammen wie einen Regenschirm. Nun kann es nicht mehr fliegen und sinkt herab. Unten kommt gerade Postbote Emil vorbei. Das Schirmchen fällt genau auf seine Mütze. Emil merkt nichts davon. Er zieht die Mütze tiefer und geht weiter. „Es reist mit der Post!“, flüstert Till. Die beiden folgen Emil von Haus zu Haus. Das Schirmchen klebt still auf dem blauen Stoff. An welcher Tür steigt es wohl aus?',
          frage: { q: 'Worauf fällt das Schirmchen?', opts: ['auf die Posttasche', 'auf Emils Mütze', 'auf einen Brief'], ok: 1 }
        },
        spiel: { typ: 'geheim', von: 'emil', botschaft: 'POST VOM WIND' }
      },
      {
        marke: '🌧️',
        brief: {
          von: 'jakob',
          text: 'Früher haben wir Kinder aus Löwenzahn Ketten gemacht. Man steckt einen Stängel in den anderen, Ring an Ring. Meine Kette reichte einmal um den ganzen Dorfbrunnen. Die Finger waren danach braun vom Saft. Das ging tagelang nicht ab. Meine Mutter hat nur geschmunzelt.',
          frage: 'Was hast du schon einmal aus Blumen oder Blättern gemacht?',
          wahl: ['Ich habe einen Kranz geflochten.', 'Ich habe Blätter gepresst.', 'Ich habe einen Strauß gepflückt.'],
          start: 'Ich habe einmal',
          woerter: ['Kranz', 'Strauß', 'Kette', 'Blätter', 'gepflückt', 'gebunden']
        },
        kapitel: {
          titel: 'Bei Oma Grete',
          text: 'Emil klopft bei Oma Grete. Sie bittet ihn auf eine Tasse Tee herein. Seine nasse Mütze hängt er an einen Haken neben dem Ofen. Till und {name} dürfen auch in die warme Stube. Langsam trocknet die Mütze. Das Schirmchen spreizt seine Härchen wieder auf. Da öffnet Oma Grete das Fenster, um frische Luft hereinzulassen. Ein Windhauch streicht durch die Stube. Er hebt das Schirmchen von der Mütze. Es schwebt über den Tisch, über das Spinnrad und zum Fenster hinaus. „Hinterher!“, ruft Till. Emil schaut verdutzt. Oma Grete lacht nur.',
          frage: { q: 'Wohin hängt Emil seine Mütze?', opts: ['über einen Stuhl', 'an die Türklinke', 'an einen Haken'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐄', t: 'die Kuh' }, { e: '🐇', t: 'der Hase' }, { e: '👨‍🌾', t: 'der Bauer' }, { e: '🐝', t: 'die Biene' }, { e: '👧', t: 'das Mädchen' }, { e: '🐌', t: 'die Schnecke' }],
          wo: [{ e: '🌼', t: 'auf der Wiese' }, { e: '🌬️', t: 'im Wind' }, { e: '🏠', t: 'auf dem Dach' }, { e: '🏡', t: 'im Garten' }, { e: '🌳', t: 'unter der Linde' }, { e: '🧺', t: 'im Korb' }],
          ding: [{ e: '🌻', t: 'eine Blume' }, { e: '🎩', t: 'einen Hut' }, { e: '✉️', t: 'einen Brief' }, { e: '🥛', t: 'ein Glas Milch' }, { e: '☂️', t: 'einen Regenschirm' }, { e: '🪁', t: 'einen Drachen' }] }
      },
      {
        marke: '🏺',
        brief: {
          von: 'rosa',
          text: 'Heute stand meine Werkstatttür weit offen. Da wehte der Wind lauter weiße Flocken von der Wiese herein. Eine ist auf einer frischen Schale gelandet und kleben geblieben. Ich habe sie nicht weggenommen. Nun hat die Schale ein winziges Muster im Ton. Das hätte ich mir nicht schöner ausdenken können.',
          frage: 'Was hat der Wind dir schon einmal weggeweht?',
          wahl: ['Der Wind hat meine Mütze weggeweht.', 'Mir ist ein Blatt Papier davongeflogen.', 'Der Wind hat meinen Drachen geholt.'],
          start: 'Der Wind hat',
          woerter: ['Mütze', 'Papier', 'Drachen', 'Hut', 'Schal', 'weggeweht']
        },
        kapitel: {
          titel: 'Die Ritze in der Mauer',
          text: 'Der Regen hat aufgehört. Die Sonne kommt hervor, und alles glänzt. Das Schirmchen fliegt nur noch ein kleines Stück. Es ist müde von der langen Reise. Vor Tills Haus sinkt es herab. Dort ist neben der Tür eine alte Mauer aus Stein. Zwischen zwei Steinen ist eine Ritze mit ein wenig Erde. Genau dort bleibt das Schirmchen stecken. Till kniet sich hin. „Einmal durch das ganze Dorf“, staunt er. „Und dann landest du bei mir.“ {name} schnuppert vorsichtig an der Ritze. Aber kann in so wenig Erde etwas wachsen?',
          frage: { q: 'Wo bleibt das Schirmchen stecken?', opts: ['in einer Ritze', 'in einem Blumentopf', 'in einem Vogelnest'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Wiese', 'Mauer', 'Regen', 'müde'], satz: 'Das Schirmchen fliegt weit.' }
      },
      {
        marke: '☀️',
        brief: {
          von: 'gesa',
          text: 'Heute gibt es im Backhaus Sonnenbrötchen. Sie sind rund und gelb, weil ich etwas mehr Butter hineingebe. Oben ritze ich Strahlen in den Teig. Die Kinder vom Dorf holen sie noch warm ab. Eines lege ich für dich zur Seite. Es passt zu der gelben Wiese vor der Tür.',
          frage: 'Was schmeckt für dich nach Frühling?',
          wahl: ['Erdbeeren schmecken nach Frühling.', 'Für mich schmeckt Kresse nach Frühling.', 'Radieschen schmecken nach Frühling.'],
          start: 'Nach Frühling schmeckt',
          woerter: ['Erdbeeren', 'Kresse', 'Radieschen', 'Salat', 'Eis', 'frisch']
        },
        kapitel: {
          titel: 'Eine kleine Sonne',
          text: 'Jeden Morgen schaut Till nun nach der Ritze. Er gießt sie mit ein paar Tropfen aus der Kanne. Lange geschieht nichts. Doch nach vielen Tagen zeigt sich eine grüne Spitze. Bald sind es zwei kleine Blätter. „Es wächst!“, ruft Till, und {name} freut sich mit. Opa Jakob kommt vorbei und nickt. „Der Löwenzahn ist stark. Er braucht nicht viel.“ Die Blätter werden größer und bekommen Zacken wie Löwenzähne. „Im nächsten Frühling blüht hier eine kleine Sonne“, sagt Till. „Und dann puste ich ihre Schirmchen wieder auf die Reise.“',
          frage: { q: 'Was zeigt sich nach vielen Tagen?', opts: ['ein Käfer', 'eine grüne Spitze', 'eine gelbe Blüte'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Die Pusteblume', rollen: ['Till', 'Opa Jakob'],
          zeilen: [[0, 'Opa Jakob, warum heißt der Löwenzahn so?'], [1, 'Schau dir die Blätter an. Siehst du die Zacken?'],
            [0, 'Sie sehen aus wie spitze Zähne.'], [1, 'Wie die Zähne von einem Löwen, sagt man.'],
            [0, 'Und warum wird die gelbe Blüte weiß?'], [1, 'Aus jeder Blüte werden viele Samen mit Schirmchen.'],
            [0, 'Dann puste ich sie jetzt in die Welt.'], [1, 'Nur zu. Der Wind hilft dir dabei.']] }
      }
    ]
  };

  /* ---- wk_fr11: Gemüsebeet und Regenwurm (Woche kann sich verschieben) ---- */
  P.wochen.wk_fr11 = {
    serie: 'Wer wühlt im Beet?',
    tage: [
      {
        marke: '🌱',
        brief: {
          von: 'agathe',
          text: 'In meinem Garten habe ich heute Bohnen gesteckt. Jede Bohne bekommt ein kleines Loch, so tief wie mein Daumen. Dann decke ich sie zu und sage leise: Schlaf gut. Daneben stecke ich lange Stangen in die Erde. Daran klettern die Bohnen später hinauf. Bis zum Sommer sind sie größer als ich.',
          frage: 'Was würdest du gern in einem Garten pflanzen?',
          wahl: ['Ich würde Erdbeeren pflanzen.', 'Ich möchte Sonnenblumen säen.', 'Ich würde Möhren und Erbsen pflanzen.'],
          start: 'In meinem Garten wachsen',
          woerter: ['Erdbeeren', 'Möhren', 'Erbsen', 'Sonnenblumen', 'Tomaten', 'Kürbis']
        },
        kapitel: {
          titel: 'Das neue Beet',
          text: 'In Oma Gretes Garten riecht es nach frischer Erde. Till hat das Beet mit dem Rechen glatt gezogen. Nun sät Oma Grete Radieschen und Möhren in feine Rillen. Dazwischen setzt sie kleine Salatpflanzen. {name} schaut zu, wie ein dicker Regenwurm in der Erde verschwindet. „Der lockert uns den Boden“, sagt Oma Grete. Till steckt für jede Reihe ein Holzschild in die Erde. Dann gießen sie alles mit der Kanne. Das Beet sieht ordentlich aus wie ein Schulheft. „Bald zeigen sich die ersten Blättchen“, sagt Oma Grete zufrieden.',
          frage: { q: 'Was sät Oma Grete?', opts: ['Radieschen und Möhren', 'Bohnen und Erbsen', 'Kürbis und Gurken'], ok: 0 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐔', t: 'das Huhn' }, { e: '🐌', t: 'die Schnecke' }, { e: '👵', t: 'die Oma' }, { e: '🐛', t: 'die Raupe' }, { e: '🐭', t: 'die Maus' }, { e: '👩‍🌾', t: 'die Gärtnerin' }],
          wo: [{ e: '🥬', t: 'im Salatbeet' }, { e: '🧺', t: 'im Korb' }, { e: '🏚️', t: 'im Schuppen' }, { e: '🌱', t: 'zwischen den Bohnen' }, { e: '🚪', t: 'am Gartentor' }, { e: '🌧️', t: 'im Regen' }],
          ding: [{ e: '🥕', t: 'eine Möhre' }, { e: '🥔', t: 'eine Kartoffel' }, { e: '🧅', t: 'eine Zwiebel' }, { e: '👢', t: 'einen Stiefel' }, { e: '🥒', t: 'eine Gurke' }, { e: '🧤', t: 'einen Handschuh' }] }
      },
      {
        marke: '🌧️',
        brief: {
          von: 'emil',
          text: 'Heute früh hat es geregnet. Auf meinem Weg lagen überall Regenwürmer. Ich bin ganz langsam gegangen, damit ich auf keinen trete. Drei habe ich vom Pflaster ins Gras getragen. Sie haben sich in meiner Hand gekringelt. Darum kam die Post heute ein wenig später.',
          frage: 'Welchem Tier hast du schon einmal geholfen?',
          wahl: ['Ich habe eine Schnecke vom Weg getragen.', 'Ich habe einen Käfer umgedreht.', 'Ich habe Vögel im Winter gefüttert.'],
          start: 'Geholfen habe ich',
          woerter: ['Schnecke', 'Käfer', 'Vogel', 'Wurm', 'Katze', 'getragen']
        },
        kapitel: {
          titel: 'Mulden im Beet',
          text: 'Am nächsten Morgen bleibt Till am Gartentor stehen. Das schöne Beet ist ganz zerwühlt! Überall sind kleine Mulden in der Erde. Krümel liegen bis auf den Weg verstreut. Ein Salatpflänzchen liegt schief auf der Seite. Zwei Holzschilder sind umgefallen. Oma Grete stemmt die Hände in die Hüften. „Nanu, wer war denn hier zu Gast?“ Till setzt den Salat wieder ein und drückt die Erde fest. {name} läuft am Beet entlang und schaut in jede Mulde. Wer hat hier gegraben? Und was hat er wohl gesucht?',
          frage: { q: 'Was ist umgefallen?', opts: ['die Gießkanne', 'zwei Holzschilder', 'der Spaten'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Am zerwühlten Beet', rollen: ['Oma Grete', 'Till'],
          zeilen: [[0, 'Till, schau dir das Beet an!'], [1, 'Oh je. Wer hat denn hier gegraben?'],
            [0, 'Das möchte ich auch gern wissen.'], [1, 'Ich setze den Salat wieder ein.'],
            [0, 'Gut. Drück die Erde schön fest.'], [1, 'Morgen passe ich auf wie ein Wachhund.'],
            [0, 'Dann koche ich dir vorher einen Kakao.'], [1, 'Abgemacht. Wir finden es heraus.']] }
      },
      {
        marke: '🔧',
        brief: {
          von: 'konrad',
          text: 'Heute habe ich für Agathe eine kleine Hacke geschmiedet. Damit lockert sie die Erde zwischen ihren Kräutern. Den Stiel hat Opa Jakob aus Eschenholz gemacht. Das Blatt der Hacke habe ich scharf geschliffen. Nun liegt sie gut in der Hand. Gutes Werkzeug macht die Gartenarbeit leicht.',
          frage: 'Welches Werkzeug benutzt du gern?',
          wahl: ['Ich benutze gern die Schere.', 'Ich arbeite gern mit dem Hammer.', 'Ich mag die kleine Schaufel.'],
          start: 'Gern benutze ich',
          woerter: ['Schere', 'Hammer', 'Schaufel', 'Pinsel', 'Säge', 'Gießkanne']
        },
        kapitel: {
          titel: 'Drei Zehen',
          text: 'Till überlegt. „Vielleicht war es ein Maulwurf.“ Oma Grete schüttelt den Kopf. „Dann wäre hier ein Hügel.“ „Oder die Katze?“ Doch die Katze schläft satt auf der Gartenbank. „Die Schnecken?“ „Die fressen Blätter, aber sie graben keine Mulden.“ Da bleibt {name} an der weichen Erde am Beetrand stehen. Till beugt sich hinunter. Im Boden sind kleine Abdrücke: drei Zehen nach vorn, eine nach hinten. Daneben liegt eine braune Feder. Till dreht sie zwischen den Fingern. „Ein Vogel“, flüstert er. „Aber ein ziemlich großer.“ Morgen früh will er sich auf die Lauer legen.',
          frage: { q: 'Was liegt neben den Abdrücken?', opts: ['ein Schneckenhaus', 'ein Knopf', 'eine braune Feder'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'WER WAR IM BEET' }
      },
      {
        marke: '🐔',
        brief: {
          von: 'gesa',
          text: 'Hinter dem Backhaus habe ich ein winziges Beet. Dort wachsen Schnittlauch und Petersilie für meine Kräuterbrötchen. Heute habe ich die ersten Halme geschnitten. Sie duften frisch und ein wenig scharf. Ich streue sie auf den Teig, bevor er in den Ofen kommt. Die Brötchen sind grün gesprenkelt wie eine Wiese.',
          frage: 'Was isst du gern aufs Brot?',
          wahl: ['Ich esse gern Butter und Schnittlauch.', 'Am liebsten mag ich Käse.', 'Ich esse gern Honig aufs Brot.'],
          start: 'Aufs Brot esse ich gern',
          woerter: ['Butter', 'Käse', 'Honig', 'Quark', 'Marmelade', 'Kräuter']
        },
        kapitel: {
          titel: 'Auf der Lauer',
          text: 'Früh am Morgen ist es schon hell. Till und {name} hocken hinter der Regentonne. Oma Grete schaut vom Küchenfenster aus zu. Lange rührt sich nichts. Dann raschelt es unten am Zaun. Durch eine Lücke zwischen zwei Latten schiebt sich etwas Braunes. Es ist ein Huhn! Es schüttelt sich und stolziert geradewegs ins Beet. Dort scharrt es mit beiden Füßen, dass die Erde fliegt. Dann pickt es blitzschnell einen dicken Wurm. „Das ist ja Berta!“, flüstert Till. Berta ist die klügste Henne von Bäuerin Hanne.',
          frage: { q: 'Wer kommt durch die Lücke im Zaun?', opts: ['ein Huhn', 'ein Hase', 'ein Igel'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Beet', 'Zaun', 'Huhn', 'Wurm'], satz: 'Das Huhn scharrt im Beet.' }
      },
      {
        marke: '🐝',
        brief: {
          von: 'jost',
          text: 'Im Mai wird es oft noch einmal kalt. Die Leute nennen das die Eisheiligen. Dann rücken meine Bienen im Stock eng zusammen und wärmen sich. Ich lasse sie in Ruhe und schaue nur von Weitem. Die jungen Pflanzen im Garten decke ich abends mit Tüchern zu. So übersteht jeder die kühlen Nächte.',
          frage: 'Was hält dich warm, wenn es kühl wird?',
          wahl: ['Meine dicke Jacke hält mich warm.', 'Ich kuschle mich in eine Decke.', 'Warmer Tee hält mich warm.'],
          start: 'Mich wärmt',
          woerter: ['Jacke', 'Decke', 'Tee', 'Mütze', 'Pullover', 'Socken']
        },
        kapitel: {
          titel: 'Berta findet jede Lücke',
          text: 'Till trägt Berta auf dem Arm zurück zum Hof. Sie gackert leise und lässt es sich gefallen. Bäuerin Hanne seufzt. „Berta findet jede Lücke. Sie weiß, wo die Erde weich ist.“ Till stopft die Lücke im Zaun mit einem Brett zu. Doch am nächsten Morgen scharrt Berta wieder im Beet. Diesmal ist sie an einer anderen Stelle durchgeschlüpft. Oma Grete schaut auf ihre Radieschenreihen. Die Hälfte der Samen liegt obenauf. „So wird das nichts mit der Ernte“, sagt sie. Till zählt die Zaunlatten. Viele sind locker. Da muss ein Zimmermann her.',
          frage: { q: 'Womit stopft Till die Lücke zu?', opts: ['mit Stroh', 'mit einem Brett', 'mit Steinen'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Henne', 'Der Regenwurm', 'Das Radieschen', 'Oma Grete'],
          tut: ['schläft', 'lacht', 'sucht einen Freund', 'wartet auf den Regen'],
          wo: ['im Beet', 'hinter dem Zaun', 'unter dem Salat', 'neben der Gießkanne'] }
      },
      {
        marke: '🏺',
        brief: {
          von: 'rosa',
          text: 'Heute habe ich Blumentöpfe gedreht, einen nach dem anderen. Jeder bekommt unten ein kleines Loch. Dort läuft das Wasser ab, damit die Wurzeln nicht nass stehen. Hanne hat gleich zwölf Töpfe für ihre Tomaten bestellt. Meine Hände sind ganz braun vom Ton. Das ist der schönste Schmutz, den ich kenne.',
          frage: 'Wobei machst du dir gern die Hände schmutzig?',
          wahl: ['Ich matsche gern im Sand.', 'Ich grabe gern in der Erde.', 'Ich male gern mit den Fingern.'],
          start: 'Schmutzig werde ich beim',
          woerter: ['Matschen', 'Graben', 'Malen', 'Kneten', 'Buddeln', 'Pflanzen']
        },
        kapitel: {
          titel: 'Der Zaun wird dicht',
          text: 'Opa Jakob kommt mit Hammer, Nägeln und neuen Latten. Till hält jede Latte gerade, und Opa Jakob schlägt die Nägel ein. Klopf, klopf, klopf, hallt es durch den Garten. {name} läuft am Zaun entlang und prüft jede Stelle. Am Abend ist keine einzige Lücke mehr zu finden. Oma Grete sät die Radieschen noch einmal neu. Draußen vor dem Zaun steht Berta. Sie legt den Kopf schief und schaut durch die Latten. Dann scharrt sie im harten Weg und findet nichts. Till wird es schwer ums Herz. „Berta will doch nur Würmer“, sagt er. Da hat er eine Idee.',
          frage: { q: 'Wer schlägt die Nägel ein?', opts: ['Opa Jakob', 'Schmied Konrad', 'Müller Anselm'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Hinter Hannes Hühnerhaus hacken hundert Hühner Hirse.', 'Wühlende Würmer wohnen weich in warmer Wiesenerde.'] }
      },
      {
        marke: '🥔',
        brief: {
          von: 'anselm',
          text: 'Neben der Mühle habe ich Kartoffeln gelegt. Ein Rotkehlchen ist mir dabei auf Schritt und Tritt gefolgt. Sobald ich die Erde aufgrub, holte es sich einen Käfer. Am Ende saß es auf meinem Spatenstiel und sang. So einen fröhlichen Gehilfen hatte ich noch nie. Lohn wollte es auch keinen.',
          frage: 'Welchen Vogel kennst du gut?',
          wahl: ['Ich kenne die Amsel gut.', 'Ich kenne den Spatz am besten.', 'Ich erkenne das Rotkehlchen.'],
          start: 'Ich kenne gut',
          woerter: ['Amsel', 'Spatz', 'Meise', 'Rotkehlchen', 'Taube', 'Specht']
        },
        kapitel: {
          titel: 'Ein Scharrplatz für Berta',
          text: 'Till läuft zu Bäuerin Hanne und erzählt von seiner Idee. Hinter dem Hühnerstall liegt der Komposthaufen. Mit der Schubkarre holen sie Laub, Erde und alten Kompost. Daraus schütten sie im Hühnerhof einen lockeren Hügel auf. Darin wimmelt es von Würmern und Käfern. Berta kommt als Erste angelaufen. Sie scharrt und pickt und gackert vor Vergnügen. Bald scharren alle Hühner mit. In Oma Gretes Beet bleibt es von nun an ruhig. Nach ein paar Tagen zeigen sich grüne Blättchen in geraden Reihen. Und Berta bekommt das erste Radieschenblatt geschenkt.',
          frage: { q: 'Wer kommt als Erste zum Hügel?', opts: ['die Katze', 'eine Amsel', 'Berta'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'grete', anlass: 'Oma Grete braucht zwei Schilder für ihr Gemüsebeet.', texte: ['Hier wachsen Möhren', 'Bitte nicht scharren'] }
      }
    ]
  };

  /* ---- wk_fr12: Pfingsten und Holunderblüte (Woche wandert mit Pfingsten) ---- */
  P.wochen.wk_fr12 = {
    serie: 'Die müde Taube',
    tage: [
      {
        marke: '💮',
        brief: {
          von: 'agathe',
          text: 'Der Holunder blüht, und ich habe meinen Korb geholt. Die Blüten sehen aus wie kleine weiße Teller. Ich schneide nur ein paar Dolden ab. Die anderen bleiben für die Käfer und später für die Vögel. Aus den Blüten mache ich Sirup. Die ganze Küche duftet dann nach Frühsommer.',
          frage: 'Was trinkst du gern, wenn es warm ist?',
          wahl: ['Ich trinke gern Wasser mit Sirup.', 'Am liebsten mag ich Apfelsaft.', 'Ich trinke gern kalten Tee.'],
          start: 'An warmen Tagen trinke ich',
          woerter: ['Wasser', 'Saft', 'Sirup', 'Tee', 'Milch', 'kalt']
        },
        kapitel: {
          titel: 'Ein Gast im Holunder',
          text: 'Am Dorfplatz blüht der Holunder. Seine Blüten sind weiß und duften süß. Till und {name} sitzen auf der Bank daneben. Da landet eine graue Taube im Busch. Sie ist zerzaust und lässt den Kopf hängen. Die weißen Tauben vom Taubenhaus kennen sie nicht. „Die kommt nicht von hier“, sagt Till leise. Die Taube flattert auf den Boden und bleibt sitzen. An ihrem Bein glänzt etwas. Es ist ein Ring mit einer kleinen Hülse. {name} hält ganz still, um sie nicht zu erschrecken. In diesem Augenblick kommt Postbote Emil um die Ecke.',
          frage: { q: 'Was glänzt am Bein der Taube?', opts: ['ein Faden', 'ein Ring', 'ein Tropfen'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'agathe', anlass: 'Agathe braucht zwei Schilder für ihren Stand mit Holundersirup.', texte: ['Frischer Sirup', 'Blüten vom Holunder'] }
      },
      {
        marke: '🌿',
        brief: {
          von: 'grete',
          text: 'Bald ist Pfingsten. Als Kind habe ich dann mit meiner Mutter Birkenzweige geholt. Wir haben sie an die Haustür und ans Gartentor gesteckt. Das ganze Dorf roch nach frischem Grün. Heute hole ich die Zweige mit Opa Jakob. Er trägt sie, und ich suche die schönsten aus.',
          frage: 'Womit schmückst du gern dein Zuhause?',
          wahl: ['Ich schmücke gern mit Blumen.', 'Ich hänge gern Bilder auf.', 'Ich stelle gern Zweige in die Vase.'],
          start: 'Ich schmücke gern mit',
          woerter: ['Blumen', 'Zweigen', 'Bildern', 'Steinen', 'Muscheln', 'Sternen']
        },
        kapitel: {
          titel: 'Eine Brieftaube',
          text: 'Emil geht in die Hocke und schaut genau hin. „Das ist eine Brieftaube“, sagt er. „In der Hülse steckt eine Nachricht. Sie fliegt damit nach Hause.“ „Dürfen wir sie lesen?“, fragt Till. Emil schüttelt freundlich den Kopf. „Fremde Post bleibt zu. Das gilt auch für Taubenpost.“ Die Taube schließt müde die Augen. „Sie hat einen weiten Weg hinter sich“, meint Emil. „Sie braucht Wasser, Körner und Ruhe.“ Till holt eine flache Schale und füllt sie am Brunnen. Die Taube trinkt in langen Zügen. Doch zum Fliegen ist sie noch viel zu schwach.',
          frage: { q: 'Was steckt in der Hülse?', opts: ['eine Nachricht', 'ein Samenkorn', 'eine Münze'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Tausend Tauben trippeln tapfer über taunasse Treppen.', 'Hinter Hollers Haus hängen hundert helle Holunderblüten.'] }
      },
      {
        marke: '🔔',
        brief: {
          von: 'konrad',
          text: 'In der Pfingstzeit läutet bei uns die große Glocke besonders lange. Ich habe gestern den Klöppel neu aufgehängt. Dafür musste ich hoch in den Turm steigen. Von dort oben sieht man das ganze Tal. Die Tauben sind um mich herumgeflogen. Unten waren die Leute so klein wie Ameisen.',
          frage: 'Von wo hast du schon einmal weit hinuntergeschaut?',
          wahl: ['Ich habe von einem Turm geschaut.', 'Ich war auf einem hohen Berg.', 'Ich habe vom Balkon hinuntergeschaut.'],
          start: 'Ich stand einmal auf',
          woerter: ['Turm', 'Berg', 'Balkon', 'Hügel', 'hoch', 'klein']
        },
        kapitel: {
          titel: 'Ein Bett im Taubenhaus',
          text: 'Wohin mit der müden Taube? Auf dem Boden ist sie nicht sicher vor der Katze. Bäuerin Hanne weiß Rat. Im Taubenhaus ist ganz unten ein Fach frei. Till streut Stroh hinein und stellt die Schale mit Körnern dazu. Behutsam hebt Hanne die Taube hinauf. Die weißen Tauben rücken zusammen und gurren erstaunt. Dann lassen sie den Gast in Ruhe. Die graue Taube steckt den Kopf ins Gefieder. Till und {name} schauen noch lange hinauf. „Schlaf dich aus“, flüstert Till. Ob sie morgen schon wieder fliegen kann?',
          frage: { q: 'Was streut Till in das Fach?', opts: ['Sand', 'Laub', 'Stroh'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🕊️', t: 'die Taube' }, { e: '👧', t: 'das Mädchen' }, { e: '🐂', t: 'der Ochse' }, { e: '👴', t: 'der Großvater' }, { e: '🐈', t: 'die Katze' }, { e: '🧑', t: 'das Kind' }],
          wo: [{ e: '🌳', t: 'im Holunderbusch' }, { e: '⛪', t: 'auf dem Kirchturm' }, { e: '🏠', t: 'auf dem Dach' }, { e: '📮', t: 'am Briefkasten' }, { e: '🚪', t: 'vor der Tür' }, { e: '🌿', t: 'unter der Birke' }],
          ding: [{ e: '✉️', t: 'einen Brief' }, { e: '🔔', t: 'eine Glocke' }, { e: '💍', t: 'einen Ring' }, { e: '🧺', t: 'einen Korb' }, { e: '🌹', t: 'eine Rose' }, { e: '📦', t: 'ein Päckchen' }] }
      },
      {
        marke: '🕊️',
        brief: {
          von: 'jost',
          text: 'In diesen Tagen blüht alles auf einmal. Meine Bienen wissen kaum, wohin sie zuerst fliegen sollen. Abends riecht es am Bienenstand süß nach Honig. Ich lege mein Ohr an den Kasten und lausche. Drinnen brummt es tief und zufrieden. Das klingt, als würde das ganze Volk schnurren.',
          frage: 'Welches Geräusch macht dich ruhig?',
          wahl: ['Das Schnurren einer Katze macht mich ruhig.', 'Ich mag das Rauschen der Blätter.', 'Leise Musik macht mich ruhig.'],
          start: 'Ruhig werde ich bei',
          woerter: ['Musik', 'Regen', 'Schnurren', 'Rauschen', 'Summen', 'leise']
        },
        kapitel: {
          titel: 'Ein Gruß für die Reise',
          text: 'Am Morgen pickt die Taube schon eifrig Körner. Aber fliegen mag sie noch nicht. Till hat eine Idee. „Wir dürfen den Brief nicht lesen. Aber wir können einen dazulegen!“ Emil schmunzelt und schneidet einen schmalen Streifen Papier zurecht. Till schreibt mit seiner schönsten Schrift darauf. „Deine Taube hat bei uns gerastet. Grüße aus dem Dorf an der Mühle.“ Emil rollt den Streifen ganz klein zusammen. Vorsichtig schiebt er ihn zu der anderen Nachricht in die Hülse. {name} schnuppert an dem Röllchen. Nun trägt die Taube zwei Briefe.',
          frage: { q: 'Wie viele Briefe trägt die Taube nun?', opts: ['zwei', 'drei', 'vier'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Taubenpost', rollen: ['Till', 'Postbote Emil'],
          zeilen: [[0, 'Emil, wie findet die Taube nach Hause?'], [1, 'Das weiß niemand ganz genau.'],
            [0, 'Hat sie eine Landkarte im Kopf?'], [1, 'So ähnlich. Sie spürt, wo ihr Zuhause liegt.'],
            [0, 'Dann ist sie ein besserer Postbote als du!'], [1, 'Schneller ist sie. Aber sie kennt nur einen Weg.'],
            [0, 'Und du kennst alle Wege im Dorf.'], [1, 'Genau. Darum brauchen wir einander.']] }
      },
      {
        marke: '🚩',
        brief: {
          von: 'ida',
          text: 'Für das Pfingstfest webe ich lange Wimpel. Sie werden rot, gelb und weiß. Wenn sie fertig sind, hängen wir sie quer über den Dorfplatz. Dann flattern sie wie kleine Fahnen im Wind. Meine Katze will immer nach den Fäden haschen. Ich muss gut auf mein Garn aufpassen.',
          frage: 'Was würdest du auf einen Wimpel malen?',
          wahl: ['Ich würde eine Sonne malen.', 'Ich male einen bunten Vogel.', 'Ich würde viele Blumen malen.'],
          start: 'Auf meinen Wimpel male ich',
          woerter: ['Sonne', 'Vogel', 'Blumen', 'Herz', 'Stern', 'Regenbogen']
        },
        kapitel: {
          titel: 'Der Abflug',
          text: 'Nach zwei Tagen ist die Taube wieder kräftig. Ihr Gefieder liegt glatt und glänzt. Sie trippelt auf dem Brett vor dem Taubenhaus hin und her. Dann breitet sie die Flügel aus und steigt auf. Sie fliegt einen großen Kreis über dem Dorf. Noch einen Kreis zieht sie, höher als der Kirchturm. „Sie sucht die Richtung“, sagt Emil. Plötzlich schießt sie davon, geradewegs über den Hügel. Till winkt, bis sie nur noch ein Punkt ist. „Ob sie gut ankommt?“, fragt er leise. {name} schaut lange in den leeren Himmel. Das werden sie wohl nie erfahren.',
          frage: { q: 'Wohin fliegt die Taube davon?', opts: ['über den Wald', 'über den Hügel', 'über die Mühle'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Taube', 'Brief', 'Ring', 'Gruß'], satz: 'Die Taube trägt zwei Briefe.' }
      },
      {
        marke: '🥨',
        brief: {
          von: 'gesa',
          text: 'Heute backe ich Pfingstzöpfe mit Rosinen. Ich flechte jeden Zopf aus drei Strängen. Obenauf kommt ein wenig Hagelzucker. Der Duft zieht durch das Fenster bis auf die Gasse. Schon stehen zwei Spatzen auf dem Fensterbrett und betteln. Ein paar Krümel bekommen sie natürlich.',
          frage: 'Was backst du gern mit?',
          wahl: ['Ich backe gern Plätzchen mit.', 'Ich helfe gern beim Brotbacken.', 'Ich rühre gern den Kuchenteig.'],
          start: 'Ich backe gern',
          woerter: ['Plätzchen', 'Brot', 'Kuchen', 'Waffeln', 'Teig', 'rühren']
        },
        kapitel: {
          titel: 'Post für Till',
          text: 'Ein paar Tage vergehen. Das Dorf macht sich schön für Pfingsten. An den Türen steckt frisches Birkengrün. Da kommt Emil mit wehender Tasche angelaufen. „Post für dich, Till!“ Es ist ein richtiger Brief mit einer Marke darauf. Till liest ihn laut vor, und {name} hört zu. „Meine Taube Wolke ist gut heimgekommen. Danke, dass ihr sie gepflegt habt. Ich heiße Marie und wohne im Nachbardorf. Darf ich euch in der Pfingstzeit besuchen?“ Tills Herz klopft vor Freude. „Sie ist angekommen!“, ruft er. Gleich schreibt er eine Antwort: „Ja, komm!“',
          frage: { q: 'Wie heißt die Taube?', opts: ['Wolke', 'Flocke', 'Perle'], ok: 0 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Taube', 'Der Ochse', 'Das Mädchen', 'Postbote Emil'],
          tut: ['schläft', 'singt', 'träumt von der Reise', 'wartet auf Post'],
          wo: ['im Taubenhaus', 'unter dem Holunder', 'auf dem Dorfplatz', 'hinter der Kirche'] }
      },
      {
        marke: '🐂',
        brief: {
          von: 'hanne',
          text: 'Unser Ochse Ferdinand hat heute einen Kranz bekommen. Die Kinder haben ihn aus Birkengrün und Pfingstrosen gebunden. Ferdinand hat ganz stillgehalten und nur mit den Ohren gewackelt. Dann ist er langsam durchs Dorf geschritten. Alle haben ihm zugewinkt. Ich glaube, er war ein bisschen stolz.',
          frage: 'Wann warst du zuletzt stolz auf dich?',
          wahl: ['Ich war stolz, als ich geholfen habe.', 'Ich war stolz auf mein Bild.', 'Ich bin stolz, wenn ich etwas schaffe.'],
          start: 'Stolz war ich, als',
          woerter: ['geholfen', 'geschafft', 'gelesen', 'gemalt', 'gebaut', 'mutig']
        },
        kapitel: {
          titel: 'Besuch aus dem Nachbardorf',
          text: 'An einem hellen Morgen hält ein Wagen am Dorfplatz. Ein Mädchen mit einem Korb springt herunter. Es ist Marie, und ihr Großvater ist auch dabei. Im Korb sitzt die graue Taube und gurrt. „Sie soll euch selbst Danke sagen“, lacht Marie. Gesa bringt Kuchen, und alle sitzen unter dem blühenden Holunder. Dann öffnet Marie den Korb. Wolke fliegt auf und dreht eine Runde um das Taubenhaus. Die weißen Tauben fliegen mit. „Sie findet allein nach Hause“, sagt Marie. „Und wir schreiben uns weiter.“ Till nickt. „Mit der Post. Oder mit der Taube.“',
          frage: { q: 'Wer kommt mit Marie ins Dorf?', opts: ['ihre Tante', 'ihr Bruder', 'ihr Großvater'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'KOMM BALD WIEDER' }
      }
    ]
  };

  /* ---- wk_fr13: Schafschur und Wolle waschen (Woche kann sich verschieben) ---- */
  P.wochen.wk_fr13 = {
    serie: 'Flöckchen sucht seine Mutter',
    tage: [
      {
        marke: '🐑',
        brief: {
          von: 'ida',
          text: 'Ich freue mich schon auf die neue Wolle. Bald werden die Schafe geschoren. Dann habe ich wieder Körbe voll weicher Flocken in der Stube. Daraus werden Garn, Tücher und warme Decken. Im Winter trägst du vielleicht eine Mütze davon. Dann denk an die Schafe auf der Weide.',
          frage: 'Welches Kleidungsstück trägst du am liebsten?',
          wahl: ['Ich trage am liebsten meinen Pullover.', 'Am liebsten mag ich mein Kleid.', 'Ich mag meine bunte Mütze.'],
          start: 'Am liebsten trage ich',
          woerter: ['Pullover', 'Hose', 'Kleid', 'Mütze', 'Jacke', 'weich']
        },
        kapitel: {
          titel: 'Der Abend vor der Schur',
          text: 'Auf der Weide am Hang grasen die Schafe. Ihre Wolle ist dick und schwer geworden. Das Lamm Flöckchen springt um seine Mutter herum. Sie heißt Hulda und ist das größte Schaf der Herde. Flöckchen kuschelt sich gern in ihre warme Wolle. Der Schäfer lehnt am Zaun und schaut zum Himmel. „Morgen bleibt es trocken“, sagt er. „Morgen ist Schurtag.“ Till und {name} helfen, die Herde in den Pferch zu treiben. Die Schafe drängen sich blökend durch das Gatter. Flöckchen bleibt dicht bei Hulda. Es ahnt nicht, was morgen geschieht.',
          frage: { q: 'Wie heißt die Mutter von Flöckchen?', opts: ['Stern', 'Hulda', 'Liese'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Am Weidezaun', rollen: ['Till', 'Der Schäfer'],
          zeilen: [[0, 'Tut den Schafen das Scheren weh?'], [1, 'Nein. Es ist wie Haare schneiden.'],
            [0, 'Frieren sie danach nicht?'], [1, 'Jetzt ist es warm genug. Sie sind froh darüber.'],
            [0, 'Und was geschieht mit der Wolle?'], [1, 'Sie wird gewaschen, gesponnen und gestrickt.'],
            [0, 'Darf ich morgen die Wolle tragen?'], [1, 'Gern. Ich kann jede Hand gebrauchen.']] }
      },
      {
        marke: '📦',
        brief: {
          von: 'emil',
          text: 'Heute hatte ich ein Paket für den Schäfer dabei. Als ich an die Weide kam, stand ich plötzlich mitten in der Herde. Die Schafe haben an meiner Tasche geknabbert. Eines wollte sogar einen Brief probieren. Ich habe ihn gerade noch gerettet. Die Ecke ist jetzt ein bisschen feucht.',
          frage: 'Was ist dir schon einmal Lustiges mit einem Tier passiert?',
          wahl: ['Ein Hund hat meinen Schuh geklaut.', 'Eine Ziege hat an mir geknabbert.', 'Eine Katze saß auf meinem Heft.'],
          start: 'Einmal hat ein Tier',
          woerter: ['Hund', 'Katze', 'Ziege', 'geklaut', 'geknabbert', 'gelacht']
        },
        kapitel: {
          titel: 'Schurtag',
          text: 'Der Schäfer breitet eine große Plane auf der Wiese aus. Ein Schaf nach dem anderen kommt an die Reihe. Ruhig hält er es fest, und die Schere surrt. Die Wolle fällt in einem Stück herab wie ein dicker Mantel. Till trägt sie zum Korb. Sie ist warm und riecht nach Schaf. Nun ist Hulda dran. Flöckchen steht am Zaun und schaut zu. Als Hulda aufsteht, ist sie dünn und schneeweiß. Sie schüttelt sich und trabt zu den anderen. Alle geschorenen Schafe sehen gleich aus. Flöckchen blökt leise. Wo ist denn nur seine Mutter?',
          frage: { q: 'Wohin trägt Till die Wolle?', opts: ['zum Korb', 'zum Wagen', 'in die Scheune'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'HEUTE IST SCHURTAG' }
      },
      {
        marke: '🐝',
        brief: {
          von: 'jost',
          text: 'Es wird nun richtig warm. Abends sitzen viele Bienen draußen vor dem Flugloch. Das sieht aus wie ein kleiner brauner Bart. Sie fächeln mit den Flügeln, damit es im Stock kühl bleibt. Ich setze mich dazu und fächle mir mit dem Hut Luft zu. So kühlen wir uns gemeinsam ab.',
          frage: 'Was machst du, wenn dir heiß ist?',
          wahl: ['Ich setze mich in den Schatten.', 'Ich trinke ein Glas Wasser.', 'Ich esse gern ein Eis.'],
          start: 'Bei Hitze mag ich',
          woerter: ['Schatten', 'Wasser', 'Eis', 'Hut', 'barfuß', 'kühl']
        },
        kapitel: {
          titel: 'Lauter fremde Schafe',
          text: 'Flöckchen läuft zwischen den Schafen hin und her. Es sucht die dicke, warme Wolle. Doch überall stehen nur dünne weiße Schafe. Es schnuppert an einem. Das Schaf dreht sich weg. Es läuft zum nächsten. Auch das ist nicht die Mutter. Flöckchen blökt lauter und lauter. Andere Lämmer rufen ebenfalls. Auf der ganzen Weide ist ein großes Durcheinander. Till kann es kaum mit ansehen. „Es findet seine Mama nicht!“, sagt er. {name} drückt sich an seine Seite. Der Schäfer schert ruhig weiter. „Warte ab“, sagt er nur. „Das wird schon.“',
          frage: { q: 'Wie sehen die Schafe jetzt aus?', opts: ['dick und grau', 'braun gefleckt', 'dünn und weiß'], ok: 2 }
        },
        spiel: { typ: 'zunge', verse: ['Schäfer Schorsch schert schnell sieben scheue Schafe.', 'Weiße Wolle wäscht man wohl in warmem Wasser.'] }
      },
      {
        marke: '🏺',
        brief: {
          von: 'rosa',
          text: 'Der Schäfer hat bei mir einen Krug bestellt. Er nimmt ihn mit auf die Weide, damit das Wasser kühl bleibt. Ton hält nämlich schön kalt. Ich habe ein kleines Schaf in den Henkel geritzt. Nun weiß jeder, wem der Krug gehört. Das Schaf lächelt sogar ein wenig.',
          frage: 'Welches Tier würdest du auf deinen Becher malen?',
          wahl: ['Ich würde ein Schaf malen.', 'Ich male ein Huhn darauf.', 'Ich würde einen Igel malen.'],
          start: 'Auf meinem Becher ist',
          woerter: ['Schaf', 'Huhn', 'Igel', 'Eule', 'Pferd', 'Katze']
        },
        kapitel: {
          titel: 'Till will helfen',
          text: 'Till hält es nicht mehr aus. Er hebt Flöckchen hoch und trägt es zu einem großen Schaf. „Hier, das ist bestimmt deine Mama.“ Doch das Schaf stampft mit dem Fuß und geht fort. Es war das falsche. Till versucht es bei einem zweiten Schaf. Wieder nichts. Flöckchen zappelt und blökt kläglich. Der Schäfer kommt herüber und nimmt Till das Lamm sanft ab. „Mit den Augen finden sie sich heute nicht“, sagt er. „Aber ein Schaf kennt die Stimme seines Lammes. Und seinen Geruch. Lass ihnen Zeit.“ Till setzt sich ins Gras. Warten ist schwer.',
          frage: { q: 'Woran erkennt ein Schaf sein Lamm?', opts: ['an der Farbe', 'an der Stimme', 'an den Ohren'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐑', t: 'das Schaf' }, { e: '🐏', t: 'der Widder' }, { e: '🐕', t: 'der Hund' }, { e: '👨‍🌾', t: 'der Schäfer' }, { e: '👵', t: 'die Oma' }, { e: '🐈', t: 'die Katze' }],
          wo: [{ e: '🌳', t: 'unter dem Baum' }, { e: '⛰️', t: 'am Hang' }, { e: '🧺', t: 'im Korb' }, { e: '🏚️', t: 'im Stall' }, { e: '🌼', t: 'auf der Weide' }, { e: '🌉', t: 'auf der Brücke' }],
          ding: [{ e: '🧶', t: 'ein Wollknäuel' }, { e: '✂️', t: 'eine Schere' }, { e: '🧦', t: 'eine Socke' }, { e: '🔔', t: 'eine Glocke' }, { e: '🧣', t: 'einen Schal' }, { e: '🧢', t: 'eine Mütze' }] }
      },
      {
        marke: '✂️',
        brief: {
          von: 'konrad',
          text: 'Heute habe ich die Schere des Schäfers geschliffen. Eine Schafschere muss ganz scharf sein. Dann geht das Scheren schnell und tut nicht weh. Die Funken sind vom Schleifstein gesprungen wie kleine Sterne. Danach habe ich die Schere mit Öl eingerieben. Nun gleitet sie wie durch Butter.',
          frage: 'Wer schneidet dir die Haare?',
          wahl: ['Meine Mama schneidet mir die Haare.', 'Ich gehe zum Friseur.', 'Mein Papa schneidet sie mir.'],
          start: 'Die Haare schneidet mir',
          woerter: ['Mama', 'Papa', 'Oma', 'Friseur', 'Schere', 'kurz']
        },
        kapitel: {
          titel: 'Eine Stimme am Abend',
          text: 'Am Abend ist die Schur vorbei. Es wird ruhig auf der Weide. Die Sonne steht tief über dem Hang. Da hebt ein Schaf den Kopf und ruft. Es ist ein tiefes, langes Mäh. Flöckchen spitzt die Ohren. Diese Stimme kennt es! Es antwortet hell und läuft los. Das Schaf ruft noch einmal. Flöckchen rennt quer über die Wiese, so schnell es kann. Dann stehen die beiden Nase an Nase. Hulda schnuppert an ihrem Lamm. Flöckchen schnuppert an seiner Mutter. Gleich darauf trinkt es und wackelt mit dem Schwänzchen. Till atmet auf, und {name} freut sich.',
          frage: { q: 'Wann ruft das Schaf nach seinem Lamm?', opts: ['am Abend', 'am Mittag', 'in der Nacht'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'ida', anlass: 'Weberin Ida braucht zwei Schilder für ihre Wollkörbe.', texte: ['Frische Wolle', 'Bitte nicht zupfen'] }
      },
      {
        marke: '🐦',
        brief: {
          von: 'anselm',
          text: 'Heute war es so warm, dass ich die Mühlentür offen ließ. Eine Schwalbe ist hereingeflogen und hat eine Runde gedreht. Sie baut ihr Nest unter meinem Dach. Den ganzen Tag trägt sie kleine Klumpen Lehm herbei. Ich schaue ihr gern bei der Arbeit zu. Sie ist die fleißigste Maurerin im Dorf.',
          frage: 'Wobei schaust du gern zu?',
          wahl: ['Ich schaue gern beim Backen zu.', 'Ich sehe gern beim Kochen zu.', 'Ich schaue gern beim Bauen zu.'],
          start: 'Ich schaue gern zu beim',
          woerter: ['Backen', 'Kochen', 'Bauen', 'Malen', 'Nähen', 'Melken']
        },
        kapitel: {
          titel: 'Wolle waschen',
          text: 'Am nächsten Tag wird die Wolle gewaschen. Oma Grete und der Schäfer füllen den großen Holztrog. Till darf die Wolle ins Wasser drücken. Das Wasser wird braun, und die Wolle wird hell. Dreimal wechseln sie das Wasser. Dann hängen sie die nassen Flocken über die Leine. Der warme Wind streicht hindurch. {name} läuft unter der Leine entlang und schaut hinauf. „Welche Wolle ist von Hulda?“, fragt Till. Der Schäfer zeigt auf einen Korb. „Die da. Die weichste von allen.“ Till bekommt eine Handvoll geschenkt. Er weiß schon, was daraus werden soll.',
          frage: { q: 'Wie oft wechseln sie das Wasser?', opts: ['einmal', 'zehnmal', 'dreimal'], ok: 2 }
        },
        spiel: { typ: 'satzbau', wer: ['Das Lamm', 'Der Schäfer', 'Die Wolle', 'Oma Grete'],
          tut: ['trocknet', 'schläft', 'träumt vom Sommer', 'wartet auf den Wind'],
          wo: ['auf der Weide', 'an der Leine', 'im Korb', 'neben dem Spinnrad'] }
      },
      {
        marke: '🌹',
        brief: {
          von: 'agathe',
          text: 'Die Tage sind jetzt lang und hell. Abends sitze ich noch spät auf meiner Bank vor dem Haus. Die Rosen fangen an zu blühen, und die Amsel singt. Ich binde Kräuter zu kleinen Sträußen und hänge sie auf. Dabei denke ich schon an den Sommer. Er riecht für mich nach Heu.',
          frage: 'Wonach riecht für dich der Sommer?',
          wahl: ['Der Sommer riecht nach Heu.', 'Für mich riecht er nach Erdbeeren.', 'Der Sommer riecht nach Sonnencreme.'],
          start: 'Der Sommer riecht nach',
          woerter: ['Heu', 'Erdbeeren', 'Gras', 'Blumen', 'Regen', 'Sonne']
        },
        kapitel: {
          titel: 'Ein Band für Flöckchen',
          text: 'Die Wolle ist trocken und duftet nach Sonne. Oma Grete setzt sich ans Spinnrad. Ihr Fuß tritt, das Rad surrt. Aus Huldas Flocken wird ein langer, weicher Faden. Till flicht daraus ein kleines Band. Damit geht er auf die Weide. Flöckchen kommt neugierig näher. Till bindet ihm das Band locker um den Hals. „Jetzt hast du immer ein Stück von deiner Mama bei dir“, sagt er. Hulda steht daneben und kaut zufrieden. Ihre Wolle wächst schon ein wenig nach. Flöckchen macht einen Luftsprung. Dann laufen Mutter und Lamm zusammen den Hang hinauf. {name} schaut ihnen nach. Der Sommer kann kommen.',
          frage: { q: 'Was flicht Till aus dem Faden?', opts: ['eine Mütze', 'ein kleines Band', 'einen Korb'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Schaf', 'Lamm', 'Wolle', 'weich'], satz: 'Das Lamm findet seine Mutter.' }
      }
    ]
  };

  /* ---- Zwischentage im Frühling (Ende Mai): Vorfreude auf den Sommer ---- */
  P.zwischen.fruehling = [
    {
      marke: '🍓',
      brief: {
        von: 'till',
        text: 'Bald beginnt der Sommer. Ich habe schon meine Sandalen aus dem Schrank geholt. Sie passen noch, aber nur gerade so. Heute bin ich zum ersten Mal barfuß über die Wiese gelaufen. Das Gras hat an den Zehen gekitzelt. So fühlt sich für mich der Sommer an.',
        frage: 'Worauf freust du dich im Sommer?',
        wahl: ['Ich freue mich auf die Ferien.', 'Ich freue mich auf Erdbeeren.', 'Ich freue mich auf die langen Abende.'],
        start: 'Im Sommer will ich',
        woerter: ['Ferien', 'Erdbeeren', 'barfuß', 'Eis', 'zelten', 'spielen']
      },
      kapitel: {
        titel: 'Die erste Erdbeere',
        text: 'In Hannes Garten wachsen Erdbeeren. Noch sind fast alle klein und grün. Jeden Tag schauen Till und {name} unter die Blätter. Heute leuchtet dort etwas Rotes. Es ist die erste reife Erdbeere des Jahres. Till pflückt sie vorsichtig und trägt sie zu Hanne. „Die hast du entdeckt, also gehört sie dir“, sagt Hanne. Till überlegt. Dann schneidet er sie mit Hanne in vier Stücke. Eins bekommt Hanne, eins Opa Jakob und eins Oma Grete. Das letzte isst Till selbst. Es ist winzig, aber es schmeckt nach dem ganzen Sommer.',
        frage: { q: 'In wie viele Stücke wird die Erdbeere geschnitten?', opts: ['in zwei', 'in vier', 'in zehn'], ok: 1 }
      },
      spiel: { typ: 'geheim', von: 'hanne', botschaft: 'DER SOMMER KOMMT' }
    },
    {
      marke: '⛵',
      brief: {
        von: 'grete',
        text: 'Heute habe ich die Wintersachen in die Truhe gelegt. Mützen, Schals und dicke Socken schlafen nun bis zum Herbst. Dazwischen lege ich Säckchen mit Lavendel. Dann habe ich die Strohhüte vom Schrank geholt. Meiner hat ein blaues Band. Jetzt darf der Sommer gern kommen.',
        frage: 'Was ziehst du im Sommer gern an?',
        wahl: ['Ich trage gern kurze Hosen.', 'Ich ziehe gern Sandalen an.', 'Ich mag meinen Sonnenhut.'],
        start: 'Im Sommer trage ich gern',
        woerter: ['Sandalen', 'Hose', 'Kleid', 'Hut', 'barfuß', 'leicht']
      },
      kapitel: {
        titel: 'Der lange Abend',
        text: 'Die Sonne will heute gar nicht untergehen. Till und {name} sitzen mit Opa Jakob auf der Bank vor dem Haus. Die Schwalben jagen hoch über den Dächern. „Fliegen sie hoch, bleibt das Wetter schön“, sagt Opa Jakob. Am Gartenzaun öffnet sich die erste Rose. Vom Backhaus weht der Duft von frischem Brot herüber. Opa Jakob schnitzt an einem Stück Holz. Langsam wird ein kleines Boot daraus. „Das ist für den Sommer“, sagt er und reicht es Till. Till hält es fest in beiden Händen. Er freut sich auf alles, was kommt.',
        frage: { q: 'Was schnitzt Opa Jakob?', opts: ['einen Löffel', 'einen Vogel', 'ein kleines Boot'], ok: 2 }
      },
      spiel: { typ: 'satzbau', wer: ['Die Schwalbe', 'Der Sommer', 'Das Boot', 'Opa Jakob'],
        tut: ['wartet', 'lacht', 'träumt von Erdbeeren', 'sucht den Schatten'],
        wo: ['auf der Bank', 'über den Dächern', 'im Garten', 'vor dem Haus'] }
    }
  ];
})(window.L = window.L || {});
