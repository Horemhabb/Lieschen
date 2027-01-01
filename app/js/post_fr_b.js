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
          text: 'Der alte Kirschbaum in Opa Jakobs Garten blüht. Till liegt im Gras, und {name} schaut in die weißen Zweige. Überall summen Bienen. Eine kleine Biene fliegt aber nicht zu den Blüten. Sie ist rund und hat einen rotbraunen Pelz. Sie landet auf dem alten Zaunpfahl neben dem Baum. Dort krabbelt sie in ein winziges Loch und ist fort. Till setzt sich auf. „Eine Biene, die im Holz wohnt?“, staunt er. {name} geht ganz nah heran und lauscht. Im Pfahl raschelt es leise. Was macht die kleine Biene dort drinnen?',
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

  /* ==WEITER== */
})(window.L = window.L || {});
