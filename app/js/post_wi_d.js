/* Lieschen – Tagespost: Winter, Wochen 1–4 (Advent, Lucia, längste Nacht, Weihnacht im Stall). Format: docs/TAGESPOST.md */
(function (L) {
  'use strict';
  var P = L.post = L.post || {};
  P.wochen = P.wochen || {};

  /* ====================================================================
     Woche 1 – Advent beginnt: Barbarazweige und Nikolaus (Tag 5 = Nikolaus)
     ==================================================================== */
  P.wochen.wk_wi01 = {
    serie: 'Drei Zweige für Oma Grete',
    tage: [
      {
        marke: '🕯️',
        brief: {
          von: 'emil',
          text: 'Nun hat der Advent begonnen. In meiner Tasche stecken die ersten Briefe mit Sternen darauf. Abends sehe ich an vielen Fenstern eine Kerze brennen. Das macht meinen Weg hell und froh. An der Tür vom Backhaus hängt ein Kranz aus Tanne. Er duftet bis auf die Straße.',
          frage: 'Was gefällt dir im Advent am besten?',
          wahl: ['Mir gefallen die vielen Kerzen.', 'Ich mag das Backen im Advent.', 'Am schönsten ist das Warten auf Weihnachten.'],
          start: 'Im Advent mag ich',
          woerter: ['Kerzen', 'Plätzchen', 'Lieder', 'Sterne', 'Kranz', 'gemütlich']
        },
        kapitel: {
          titel: 'Die leere Vase',
          text: 'Oma Grete sitzt am Ofen und hustet. Um ihren Hals liegt ein dicker Schal. Till und {name} bringen ihr Tee von Kräuterfrau Agathe. Auf dem Fensterbrett steht eine blaue Vase. Sie ist leer. „In diesen Tagen schneide ich sonst Kirschzweige“, sagt Oma Grete. „Man stellt sie in die warme Stube. Dann blühen sie mitten im Winter, genau zu Weihnachten.“ Sie seufzt. „Aber mit diesem Husten darf ich nicht hinaus.“ Till schaut auf die leere Vase. Dann schaut er {name} an. „Wir holen dir die Zweige“, sagt er. Oma Grete lächelt. „Das ist gar nicht so leicht“, sagt sie.',
          frage: { q: 'Was steht auf dem Fensterbrett?', opts: ['ein Korb', 'eine blaue Vase', 'eine Lampe'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Zwischen zwei Zweigen zwitschern zwei Zeisige.', 'Nikolaus knackt neun knackige Nüsse.'] }
      },
      {
        marke: '🌳',
        brief: {
          von: 'agathe',
          text: 'Im Herbst habe ich Hagebutten gesammelt und getrocknet. Jetzt koche ich daraus roten Tee. Er schmeckt ein wenig sauer und wärmt den Bauch. Auf dem Ofen trocknen dünne Apfelringe. Bald duftet die ganze Stube. Mein Kater liegt daneben und blinzelt zufrieden.',
          frage: 'Welchen Duft magst du im Winter?',
          wahl: ['Ich mag den Duft von Zimt.', 'Mir gefällt der Duft von Tannen.', 'Ich rieche gern frische Plätzchen.'],
          start: 'Im Winter rieche ich gern',
          woerter: ['Zimt', 'Tanne', 'Apfel', 'Plätzchen', 'Orange', 'Tee']
        },
        kapitel: {
          titel: 'Der alte Kirschbaum',
          text: 'Der alte Kirschbaum steht hinter dem Hof von Bäuerin Hanne. Seine Äste sind schwarz und kahl. Auf jedem Zweig liegt ein schmaler weißer Streifen. Till reckt sich und springt. Aber die Zweige hängen viel zu hoch. Er versucht es mit einem langen Stock. Da rieselt ihm nur Schnee in den Kragen. {name} läuft um den Stamm und schaut hinauf. Ganz oben sitzen die dicksten Knospen. „So geht es nicht“, sagt Till und schüttelt sich. „Wir brauchen eine Leiter. Und jemanden, der keine Angst vor der Höhe hat.“ Da fällt ihm Opa Jakob ein.',
          frage: { q: 'Was rieselt Till in den Kragen?', opts: ['Schnee', 'Sand', 'Laub'], ok: 0 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Nikolaus', 'Die Ziege', 'Das Rotkehlchen', 'Opa Jakob'],
          tut: ['wartet', 'knackt eine Nuss', 'sucht einen Stiefel', 'summt leise'],
          wo: ['im Schnee', 'unter dem Kirschbaum', 'vor der Tür', 'hinter dem Ofen'] }
      },
      {
        marke: '🐔',
        brief: {
          von: 'hanne',
          text: 'Meine Hühner mögen den Schnee nicht. Sie stehen an der Stalltür und schauen nur hinaus. Dann streue ich Stroh auf den Weg. Nun trippeln sie doch ein Stück ins Freie. Im Winter legen sie nur wenige Eier. Darum freue ich mich über jedes einzelne.',
          frage: 'Was machst du am liebsten im Schnee?',
          wahl: ['Ich baue gern einen Schneemann.', 'Am liebsten fahre ich Schlitten.', 'Ich stapfe gern durch den tiefen Schnee.'],
          start: 'Im Schnee kann ich',
          woerter: ['Schlitten', 'fahren', 'Schneemann', 'bauen', 'rutschen', 'toben']
        },
        kapitel: {
          titel: 'Opa Jakob und die Leiter',
          text: 'Opa Jakob kommt mit der Leiter und einem scharfen Messer. Er lehnt die Leiter fest an den Stamm. „Halt sie unten gut fest“, sagt er zu Till. Dann steigt er langsam hinauf. {name} schaut von unten zu. „Siehst du die runden Knospen?“, ruft Opa Jakob. „Darin schlafen die Blüten.“ Er schneidet drei Zweige ab und reicht sie herunter. „Der Frost hat sie schon geweckt. Nun brauchen sie Wasser und eine warme Stube.“ Till nimmt die Zweige in den Arm. Sie sind kalt und glatt. „Bring sie gleich zu Oma Grete“, sagt Opa Jakob. Till nickt und läuft los. Am Gatter steht die Ziege Zilli und schaut ihm entgegen.',
          frage: { q: 'Wie viele Zweige schneidet Opa Jakob ab?', opts: ['zwei', 'fünf', 'drei'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Zweig', 'Knospe', 'Leiter', 'Frost'], satz: 'Die Blüten schlafen im Zweig.' }
      },
      {
        marke: '🐐',
        brief: {
          von: 'konrad',
          text: 'Heute habe ich etwas Kleines geschmiedet. Es ist ein Kerzenhalter für den Adventskranz im Backhaus. Das heiße Eisen habe ich zu einer Schnecke gerollt. Das geht nur, solange es glüht. Danach zischt es im kalten Wasser und wird hart. Nun hält die Schnecke eine dicke rote Kerze.',
          frage: 'Was kannst du mit deinen Händen gut?',
          wahl: ['Ich kann gut kneten und formen.', 'Ich kann gut malen und schneiden.', 'Ich kann schon gut Schleifen binden.'],
          start: 'Mit meinen Händen kann ich',
          woerter: ['malen', 'kneten', 'bauen', 'stricken', 'schneiden', 'gut']
        },
        kapitel: {
          titel: 'Die Ziege am Gatter',
          text: 'Am Gatter bleibt Till stehen. Sein Schuhband ist aufgegangen. Er legt die Zweige auf den Zaun und bückt sich. Da streckt die Ziege Zilli ihren Hals durch die Latten. Knack, knack, macht es. {name} merkt es zuerst und rennt aufgeregt hin und her. Zu spät! Zilli kaut schon zufrieden. Zwei Zweige hat sie kahl gefressen. Alle Knospen sind fort. Nur ein einziger Zweig ist noch ganz. Till drückt ihn fest an sich. „Ach, Zilli“, sagt er leise. „Die waren doch für Oma Grete.“ Die Ziege meckert nur. Was soll er jetzt tun?',
          frage: { q: 'Wer frisst die Knospen?', opts: ['die Ziege', 'ein Reh', 'der Hund'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Till und die Ziege', rollen: ['Till', 'Zilli'],
          zeilen: [[0, 'Zilli, was kaust du denn da?'], [1, 'Mäh! Etwas sehr Feines.'],
            [0, 'Das waren die Zweige für Oma Grete!'], [1, 'Oh. Das wusste ich nicht.'],
            [0, 'Jetzt habe ich nur noch einen.'], [1, 'Das tut mir leid, Till.'],
            [0, 'Schon gut. Du hattest eben Hunger.'], [1, 'Morgen fresse ich nur Heu. Versprochen!']] }
      },
      {
        marke: '👢',
        brief: {
          von: 'till',
          text: 'Bald kommt der Nikolaus. Ich habe meine Stiefel schon geputzt. Erst mit der Bürste und dann mit einem weichen Lappen. Jetzt glänzen sie wie nasse Kastanien. Neben die Stiefel lege ich ein Bündel Heu. Das ist für den Esel, falls er Hunger hat.',
          frage: 'Was würdest du für den Esel vom Nikolaus hinlegen?',
          wahl: ['Ich lege eine Möhre hin.', 'Der Esel bekommt von mir Heu.', 'Ich lege ihm einen Apfel hin.'],
          start: 'Für den Esel lege ich',
          woerter: ['Möhren', 'Heu', 'Äpfel', 'Hafer', 'Stroh', 'hin']
        },
        kapitel: {
          titel: 'Ein einziger Zweig',
          text: 'Oma Grete hört die Geschichte und lacht. Dann muss sie wieder husten. „Ziegen mögen Knospen eben auch“, sagt sie. „Ein Zweig ist besser als keiner.“ Till stellt ihn in die blaue Vase mit lauwarmem Wasser. Draußen wird es dämmrig. „Morgen kommt der Nikolaus“, sagt Oma Grete. „Stellst du auch meine Stiefel vor die Tür?“ Till putzt sie, bis sie glänzen. Dann stellt er sie neben die Haustür. {name} schnuppert in die kalte Luft. Im Dorf ist es ganz still. Nur von weit her klingt ein feines Glöckchen.',
          frage: { q: 'Was stellt Till vor die Tür?', opts: ['einen Besen', 'die Stiefel', 'einen Korb'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'hanne', anlass: 'Bäuerin Hanne verkauft Äpfel und Nüsse für die Nikolausstiefel. Sie braucht zwei Schilder.', texte: ['Rote Äpfel', 'Nüsse vom Hof'] }
      },
      {
        marke: '🎅',
        brief: {
          von: 'gesa',
          text: 'Heute ist Nikolaustag. Ich bin sehr früh aufgestanden und habe Männlein aus süßem Teig gebacken. Jedes hat Augen aus Rosinen und einen Knopf aus einer Nuss. Die Kinder holen sie warm am Backhaus ab. Eines hebe ich für dich auf. Es hat einen besonders dicken Bauch.',
          frage: 'Was naschst du im Advent am liebsten?',
          wahl: ['Ich nasche gern Nüsse.', 'Am liebsten mag ich Lebkuchen.', 'Ich esse gern einen roten Apfel.'],
          start: 'Am liebsten nasche ich',
          woerter: ['Nüsse', 'Lebkuchen', 'Apfel', 'Mandarine', 'Plätzchen', 'süß']
        },
        kapitel: {
          titel: 'Spuren im Schnee',
          text: 'Am Nikolausmorgen läuft Till gleich zu Oma Grete. {name} ist schneller und wartet schon an der Tür. In den Stiefeln liegen rote Äpfel und Nüsse. Aber da ist noch etwas. Aus dem linken Stiefel ragen zwei Kirschzweige mit dicken, runden Knospen. Till traut seinen Augen kaum. „Oma Grete, schau!“, ruft er. Im Schnee vor der Tür sind Spuren. Große Stiefel sind hier gegangen und daneben vier kleine Hufe. Die Spuren führen aus dem Dorf hinaus zum Wald. Till schaut ihnen lange nach. Wer hat gewusst, dass genau zwei Zweige fehlen?',
          frage: { q: 'Was ragt aus dem linken Stiefel?', opts: ['zwei Kirschzweige', 'ein Tannenzweig', 'eine Kerze'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'DER NIKOLAUS WAR DA' }
      },
      {
        marke: '🐝',
        brief: {
          von: 'jost',
          text: 'Meine Bienen fliegen jetzt nicht mehr aus. Sie sitzen dicht beieinander im Kasten und wärmen sich. Manchmal lege ich mein Ohr an das Holz. Dann höre ich ein leises, tiefes Summen. Es klingt wie ein Lied ohne Worte. So warten die Bienen geduldig auf den Frühling.',
          frage: 'Worauf wartest du gerade?',
          wahl: ['Ich warte auf Weihnachten.', 'Ich warte auf den ersten Schnee.', 'Ich warte auf meinen Geburtstag.'],
          start: 'Ich warte auf',
          woerter: ['Weihnachten', 'Schnee', 'Besuch', 'meinen Geburtstag', 'den Frühling', 'den Sommer']
        },
        kapitel: {
          titel: 'Drei Zweige am Fenster',
          text: 'Nun stehen wieder drei Zweige in der blauen Vase. Oma Grete hustet kaum noch. Sie sitzt am Fenster und strickt. „Der Nikolaus sieht eben viel“, sagt sie und lächelt. Jeden Morgen schaut Till nach den Zweigen. {name} schaut mit. Noch sind die Knospen fest und braun. „Warten gehört dazu“, sagt Oma Grete. „Zu Weihnachten blühen sie weiß wie Schnee.“ Till denkt an Zilli. Eigentlich hatte sie nur Hunger. Er bringt ihr ein Bündel Heu ans Gatter. Die Ziege frisst und schaut ihn freundlich an. So hat auch sie etwas vom Advent.',
          frage: { q: 'Was bringt Till der Ziege?', opts: ['einen Apfel', 'frisches Brot', 'ein Bündel Heu'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🎅', t: 'der Nikolaus' }, { e: '🐐', t: 'die Ziege' }, { e: '👵', t: 'die Oma' }, { e: '🐴', t: 'der Esel' }, { e: '🐦', t: 'das Rotkehlchen' }, { e: '👦', t: 'der Junge' }],
          wo: [{ e: '🚪', t: 'vor der Tür' }, { e: '🌳', t: 'unter dem Kirschbaum' }, { e: '🏠', t: 'im Haus' }, { e: '🌲', t: 'im Wald' }, { e: '❄️', t: 'im Schnee' }, { e: '⛪', t: 'bei der Kirche' }],
          ding: [{ e: '👢', t: 'einen Stiefel' }, { e: '🍎', t: 'einen Apfel' }, { e: '🌰', t: 'eine Nuss' }, { e: '🌿', t: 'einen Zweig' }, { e: '🔔', t: 'ein Glöckchen' }, { e: '🧣', t: 'einen Schal' }] }
      }
    ]
  };

  /* ====================================================================
     Woche 2 – Lucia und die Backstube (Tag 5 = Lucia)
     ==================================================================== */
  P.wochen.wk_wi02 = {
    serie: 'Das Mühlrad steht still',
    tage: [
      {
        marke: '🍪',
        brief: {
          von: 'gesa',
          text: 'Diese Woche duftet das Backhaus nach Zimt und Butter. Ich steche Sterne, Monde und Herzen aus dem Teig. Die Reste knete ich wieder zusammen. Daraus wird am Ende ein krummes kleines Tier. Ob es ein Hase ist oder ein Hund, weiß ich selbst nicht. Aber es schmeckt am besten.',
          frage: 'Welche Form stichst du am liebsten aus?',
          wahl: ['Ich steche am liebsten Sterne aus.', 'Ich mag Herzen am liebsten.', 'Am liebsten steche ich Tiere aus.'],
          start: 'Am liebsten steche ich',
          woerter: ['Sterne', 'Herzen', 'Monde', 'Tannen', 'Tiere', 'aus']
        },
        kapitel: {
          titel: 'Die leere Mehlkiste',
          text: 'Im Backhaus ist es warm. Müllerin Gesa zählt an den Fingern. „Bald ist Luciatag“, sagt sie. „Dann backe ich goldene Brötchen für das ganze Dorf.“ Till und {name} schauen in die große Kiste an der Wand. Ganz unten liegt nur noch ein kleiner weißer Rest. „Das Mehl reicht nicht einmal für ein Blech“, sagt Gesa. „Lauft zur Mühle und bittet Anselm um zwei Säcke.“ Till nimmt den Schlitten. Der Weg führt über die verschneite Wiese. Sonst hört man das Mühlrad schon von weitem klappern. Aber heute ist alles still. {name} bleibt stehen und lauscht.',
          frage: { q: 'Was fehlt im Backhaus?', opts: ['Holz', 'Salz', 'Mehl'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'gesa', anlass: 'Gesa stellt Plätzchen zum Probieren vor das Backhaus. Sie braucht zwei Schilder.', texte: ['Plätzchen zum Kosten', 'Frisch vom Blech'] }
      },
      {
        marke: '🧵',
        brief: {
          von: 'ida',
          text: 'An meinem Webstuhl wird es jetzt früh dunkel. Darum webe ich in diesen Wochen nur helle Farben. Heute ist ein Tuch in Gelb und Weiß fertig geworden. Das Gelb habe ich im Sommer aus Birkenblättern gekocht. Wenn ich das Tuch ansehe, denke ich an die Sonne.',
          frage: 'Welche Farbe macht dich froh?',
          wahl: ['Gelb macht mich froh.', 'Ich mag Rot am liebsten.', 'Blau wie der Himmel macht mich froh.'],
          start: 'Meine liebste Farbe ist',
          woerter: ['Gelb', 'Rot', 'Blau', 'Grün', 'Orange', 'hell']
        },
        kapitel: {
          titel: 'Stille an der Mühle',
          text: 'Müller Anselm steht vor dem großen Rad. Er hat Mehl an der Nase und Falten auf der Stirn. Das Mühlrad ist dick mit Eis bedeckt. Lange Zapfen hängen von den Schaufeln. „Der Bach ist in der Nacht zugefroren“, sagt Anselm. „Ohne Wasser dreht sich kein Rad. Und ohne Rad gibt es kein Mehl.“ Till schaut durch die Tür auf die stillen Mahlsteine. {name} schnuppert an einem leeren Sack. „Und die Brötchen für Lucia?“, fragt Till. Anselm kratzt sich am Kopf. „Wir holen den Schmied“, sagt er. „Vielleicht weiß Konrad einen Rat.“',
          frage: { q: 'Womit ist das Mühlrad bedeckt?', opts: ['mit dickem Eis', 'mit nassem Laub', 'mit grünem Moos'], ok: 0 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐈', t: 'die Katze' }, { e: '🐴', t: 'der Esel' }, { e: '👩‍🍳', t: 'die Bäckerin' }, { e: '🐭', t: 'die Maus' }, { e: '👧', t: 'das Mädchen' }, { e: '👴', t: 'der Opa' }],
          wo: [{ e: '🏠', t: 'im Backhaus' }, { e: '🌉', t: 'auf der Brücke' }, { e: '🪑', t: 'unter dem Stuhl' }, { e: '❄️', t: 'im Schnee' }, { e: '⛰️', t: 'auf dem Hügel' }, { e: '🧺', t: 'im Korb' }],
          ding: [{ e: '🍪', t: 'ein Plätzchen' }, { e: '🥄', t: 'einen Löffel' }, { e: '🕯️', t: 'eine Kerze' }, { e: '⭐', t: 'einen Stern' }, { e: '🥚', t: 'ein Ei' }, { e: '🌾', t: 'eine Ähre' }] }
      },
      {
        marke: '🐈',
        brief: {
          von: 'anselm',
          text: 'In der Mühle wohnt eine graue Katze. Sie heißt Flocke und fängt die Mäuse im Kornspeicher. Heute saß sie ganz oben auf dem höchsten Sack. Von dort schaute sie auf mich herunter. Wenn ich Mehl an der Nase habe, muss sie niesen. Dann lachen wir beide.',
          frage: 'Welches Tier bringt dich zum Lachen?',
          wahl: ['Ein junger Hund bringt mich zum Lachen.', 'Ich lache über freche Spatzen.', 'Katzen sind lustig, wenn sie spielen.'],
          start: 'Ich lache über',
          woerter: ['Katzen', 'Hunde', 'Spatzen', 'Ziegen', 'Hühner', 'lustig']
        },
        kapitel: {
          titel: 'Hammer und Eis',
          text: 'Schmied Konrad kommt mit seinem schweren Hammer. Zusammen mit Anselm klopft er das Eis vom Rad. Till und {name} schauen vom Mühlentor aus zu. Die Eiszapfen klirren wie Glas. Dann stemmen sich die beiden Männer gegen die Speichen. Das Rad ächzt und bewegt sich eine Handbreit. Gleich darauf steht es wieder still. „Es hilft nichts“, sagt Konrad und wischt sich die Stirn. „Der Bach muss erst wieder fließen.“ Anselm seufzt. „Und das Korn liegt fertig im Speicher.“ Till denkt an die leere Mehlkiste. Bis zum Luciatag sind es nur noch drei Tage.',
          frage: { q: 'Womit klopft Konrad das Eis ab?', opts: ['mit einem Besen', 'mit dem Hammer', 'mit einem Stock'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Bäcker Braun backt braune Brezeln.', 'Der müde Müller mahlt mit Mühe mehr Mehl.'] }
      },
      {
        marke: '🥄',
        brief: {
          von: 'jakob',
          text: 'In diesen Tagen schnitze ich Löffel aus Birnbaumholz. Mit so einem Löffel rührt Gesa ihren Teig. Das Holz ist hell und ganz glatt. Früher bekam jedes Kind im Dorf seinen eigenen Löffel. Meiner hatte einen Stern am Griff. Ich habe ihn heute noch.',
          frage: 'Was hebst du schon lange auf?',
          wahl: ['Ich hebe einen schönen Stein auf.', 'Ich habe noch meinen ersten Teddy.', 'Ich hebe ein altes Bilderbuch auf.'],
          start: 'Schon lange habe ich',
          woerter: ['Stein', 'Teddy', 'Buch', 'Muschel', 'Decke', 'Kiste']
        },
        kapitel: {
          titel: 'Die Mühle vom Dachboden',
          text: 'Am Abend erzählt Till Opa Jakob von der Mühle. Opa Jakob legt sein Schnitzmesser weg. „Als ich klein war, fror der Bach jeden Winter zu“, sagt er. „Dann hat meine Großmutter mit der Hand gemahlen.“ Er steigt mit Till auf den Dachboden. Unter einem Tuch liegen zwei runde Steine, einer auf dem anderen. Oben steckt ein Griff aus Holz. „Das ist eine Handmühle“, sagt Opa Jakob. „Man füllt Korn in das Loch und dreht.“ {name} schnuppert am kalten Stein. Till fasst den Griff und dreht. Der Stein knirscht und läuft rund. „Sie geht noch!“, ruft er.',
          frage: { q: 'Wo liegt die Handmühle?', opts: ['im Keller', 'im Stall', 'auf dem Dachboden'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'jakob', botschaft: 'DREH DEN ALTEN STEIN' }
      },
      {
        marke: '🏺',
        brief: {
          von: 'rosa',
          text: 'Gestern habe ich den Brennofen geöffnet. Darin standen zwölf kleine Schalen für das Luciafest. Sie sind außen braun und innen gelb wie Butter. In jede Schale passt genau ein Brötchen. Eine Schale hat einen feinen Riss bekommen. Die behalte ich selbst, denn schön ist sie trotzdem.',
          frage: 'Was würdest du in eine kleine Schale legen?',
          wahl: ['Ich lege Nüsse in die Schale.', 'In meine Schale kommen schöne Steine.', 'Ich fülle sie mit Plätzchen.'],
          start: 'In meine Schale lege ich',
          woerter: ['Nüsse', 'Steine', 'Plätzchen', 'Murmeln', 'Muscheln', 'Perlen']
        },
        kapitel: {
          titel: 'Alle drehen mit',
          text: 'Am nächsten Morgen steht die Handmühle im Backhaus. Der Esel Grauchen trägt einen Sack Korn von der Mühle herbei. Gesa füllt Körner in das Loch. Till dreht. Unten rieselt Mehl heraus, grob und ein wenig grau. Nach hundert Drehungen tun ihm die Arme weh. Da nimmt Bäuerin Hanne den Griff. Nach ihr kommt Emil, dann Ida, dann Rosa. Alle drehen, so lange sie können. {name} läuft von einem zum anderen. Am Abend ist die Mehlkiste halb voll. „Das reicht“, sagt Gesa und strahlt. „Morgen früh wird gebacken.“',
          frage: { q: 'Wie ist die Mehlkiste am Abend?', opts: ['halb voll', 'ganz leer', 'zerbrochen'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Mühle', 'Korn', 'Mehl', 'drehen'], satz: 'Alle drehen die Mühle.' }
      },
      {
        marke: '🕯️',
        brief: {
          von: 'grete',
          text: 'Heute ist Luciatag. Als ich ein Kind war, durfte ich einmal den Lichterkranz tragen. Ich ging ganz langsam, damit kein Licht ausging. Alle Leute standen an den Fenstern. Danach gab es süße Brötchen und warme Milch. Daran denke ich jedes Jahr an diesem Morgen.',
          frage: 'Was hast du schon einmal ganz vorsichtig getragen?',
          wahl: ['Ich habe eine volle Tasse getragen.', 'Ich habe ein Ei vorsichtig getragen.', 'Ich habe meine Laterne getragen.'],
          start: 'Ganz vorsichtig trage ich',
          woerter: ['Tasse', 'Ei', 'Laterne', 'Suppe', 'Glas', 'Teller']
        },
        kapitel: {
          titel: 'Goldene Brötchen',
          text: 'Am Luciatag glüht der Ofen schon vor dem ersten Licht. Gesa zieht Blech um Blech heraus. Die Brötchen sind goldgelb und duften süß. Dann kommen die Kinder mit ihren Laternen. Vorn geht ein großes Mädchen mit dem Lichterkranz im Haar. Gesa und Hanne gehen neben ihr. Till darf den Korb mit den Brötchen tragen. An jeder Tür bleiben sie stehen und singen. Jedes Haus bekommt ein warmes Brötchen. „Die schmecken ja nach Nuss!“, staunt Emil. „Das macht das Mehl aus der Handmühle“, sagt Gesa. Da bleibt {name} stehen und lauscht. Vom Bach her knackt es leise.',
          frage: { q: 'Wonach schmecken die Brötchen?', opts: ['nach Zimt', 'nach Nuss', 'nach Honig'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Früh am Ofen', rollen: ['Gesa', 'Till'],
          zeilen: [[0, 'Till, riechst du das? Die Brötchen sind fertig.'], [1, 'Oh ja! Sie sind ganz golden.'],
            [0, 'Fass sie noch nicht an. Das Blech ist heiß.'], [1, 'Ich warte. Wie viele sind es?'],
            [0, 'Für jedes Haus im Dorf eines.'], [1, 'Und für uns beide?'],
            [0, 'Das größte habe ich für dich versteckt.'], [1, 'Danke, Gesa! Nun kann Lucia kommen.']] }
      },
      {
        marke: '📦',
        brief: {
          von: 'emil',
          text: 'In dieser Woche trage ich viele kleine Päckchen aus. Manche duften nach Zimt und manche nach Anis. Dann rate ich, was wohl darin ist. Ein Päckchen hat heute bei jedem Schritt geklappert. Ich glaube, es waren Nüsse. Aber ein Postbote schaut nicht nach, er rät nur.',
          frage: 'Wem würdest du gern ein Päckchen schicken?',
          wahl: ['Ich schicke meiner Oma ein Päckchen.', 'Mein Päckchen ist für einen Freund.', 'Ich schicke eines an meinen Opa.'],
          start: 'Mein Päckchen ist für',
          woerter: ['meine', 'meinen', 'Oma', 'Opa', 'Freund', 'Freundin']
        },
        kapitel: {
          titel: 'Klipp, klapp',
          text: 'In der Nacht dreht der Wind. Nun weht er mild über die Hügel. Am Morgen tropft es von allen Dächern. Till und {name} gehen mit Anselm zur Mühle. Im Bach gluckert wieder das Wasser. Anselm zieht das Brett vor dem Rad hoch. Das Wasser schießt auf die Schaufeln. Das große Rad ruckt, ächzt und beginnt sich zu drehen. Klipp, klapp, macht es, klipp, klapp. Anselm wirft vor Freude seine Mütze in die Luft. Drinnen mahlen die Steine das erste Korn. Die kleine Handmühle aber bekommt einen Ehrenplatz im Backhaus. Dort wartet sie auf den nächsten kalten Winter.',
          frage: { q: 'Was wirft Anselm in die Luft?', opts: ['einen Schneeball', 'einen Sack', 'seine Mütze'], ok: 2 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Müller', 'Die Katze', 'Das Mühlrad', 'Der Esel'],
          tut: ['tanzt', 'gähnt laut', 'knabbert ein Brötchen', 'sucht das Mehl'],
          wo: ['im Backhaus', 'am Bach', 'auf dem Dachboden', 'unter dem Tisch'] }
      }
    ]
  };

  /* ====================================================================
     Woche 3 – Wintersonnenwende: die längste Nacht, Hirten auf dem Feld
     ==================================================================== */
  P.wochen.wk_wi03 = {
    serie: 'Wolke und die längste Nacht',
    tage: [
      {
        marke: '🐑',
        brief: {
          von: 'till',
          text: 'Ich habe etwas gemerkt. Wenn ich aus der Schule komme, ist die Sonne schon müde. Sie hängt ganz tief über dem Wald. Mein Schatten ist dann so lang wie ein Baum. Ich wollte ihm davonlaufen. Aber er war immer genauso schnell wie ich.',
          frage: 'Was machst du an langen Winterabenden?',
          wahl: ['Ich spiele etwas mit den anderen.', 'Ich male oder bastle am Tisch.', 'Ich kuschle mich in eine Decke.'],
          start: 'An Winterabenden',
          woerter: ['spiele', 'male', 'lese', 'bastle', 'kuschle', 'ich']
        },
        kapitel: {
          titel: 'Der Hirte auf dem Feld',
          text: 'Hinter dem Dorf liegt das weite Feld. Dort lagert in diesen Wochen der alte Hirte mit seinen Schafen. Till und {name} bringen ihm mit Opa Jakob ein warmes Brot. Der Hirtenhund Wacker läuft ihnen entgegen. Die Schafe stehen dicht beieinander im Pferch. Ihr Atem dampft in der kalten Luft. Ein Schaf ist runder und langsamer als alle anderen. „Das ist Wolke“, sagt der Hirte. „Sie trägt ein Lamm im Bauch.“ Till streicht über die dichte Wolle. „Wann kommt es denn?“, fragt er. Der Hirte schaut zum Himmel. „Vielleicht in der längsten Nacht.“',
          frage: { q: 'Wie heißt das runde Schaf?', opts: ['Locke', 'Wolke', 'Bella'], ok: 1 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'KOMM MIT ZUM HIRTEN' }
      },
      {
        marke: '🧶',
        brief: {
          von: 'grete',
          text: 'Die Abende sind jetzt lang. Da hole ich mein Spinnrad in die Stube. Das Rad surrt, und der Faden läuft durch meine Finger. Die Wolle stammt von den Schafen draußen auf dem Feld. Sie riecht noch ein wenig nach Stall. Aus dem Faden stricke ich bald warme Handschuhe.',
          frage: 'Was hält dich im Winter schön warm?',
          wahl: ['Meine dicke Mütze hält mich warm.', 'Ich habe warme Handschuhe.', 'Mein Schal ist weich und warm.'],
          start: 'Mich wärmt',
          woerter: ['meine', 'mein', 'Mütze', 'Schal', 'Jacke', 'Decke']
        },
        kapitel: {
          titel: 'Die Tage werden kurz',
          text: 'Jeden Tag geht die Sonne ein wenig früher unter. Schon am Nachmittag werden die Schatten lang und blau. Till darf dem Hirten helfen. Er trägt Heu zur Raufe und streut frisches Stroh in den Pferch. {name} weicht ihm nicht von der Seite. Wacker umkreist die Herde und passt auf. „Morgen ist die längste Nacht“, sagt der Hirte. „Danach kehrt die Sonne um.“ Am Abend zählt er seine Schafe. Das tut er immer, bevor es dunkel wird. „Dreißig“, murmelt er zufrieden. „Alle sind da.“ Nur Wolke steht ganz am Rand und schaut zum Hügel hinüber.',
          frage: { q: 'Wie viele Schafe zählt der Hirte?', opts: ['dreißig', 'zwölf', 'hundert'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Hirte', 'Schaf', 'Stroh', 'Abend'], satz: 'Der Hirte zählt seine Schafe.' }
      },
      {
        marke: '🍯',
        brief: {
          von: 'jost',
          text: 'Heute habe ich ein Glas Honig vom Sommer geöffnet. Er ist fest geworden und hell wie Butter. Ich streiche ihn dick auf mein Brot. Dabei denke ich an die Lindenblüten im Juni. In jedem Löffel steckt ein Stück Sommer. Das schmeckt in der dunklen Zeit besonders gut.',
          frage: 'Was erinnert dich an den Sommer?',
          wahl: ['Erdbeeren erinnern mich an den Sommer.', 'Ich denke an warme Abende im Garten.', 'Mich erinnert Honig an den Sommer.'],
          start: 'An den Sommer erinnert mich',
          woerter: ['Erdbeeren', 'Sonne', 'Wiese', 'Blumen', 'Honig', 'Eis']
        },
        kapitel: {
          titel: 'Eines fehlt',
          text: 'Am nächsten Abend zählt der Hirte wieder. Er zählt langsam, Schaf für Schaf. Dann stockt er und beginnt noch einmal von vorn. Wieder fehlt eines. „Wolke fehlt“, sagt er leise. Till und {name} schauen sich um. Am Pferch ist eine Latte locker. Dahinter führt eine schmale Spur durch den Schnee. Wacker schnuppert daran und winselt. „Sie sucht sich einen stillen Platz“, sagt der Hirte. „Das tun Schafe, wenn das Lamm kommt.“ Da kommt Opa Jakob über das Feld. Er will Till abholen und hat eine Laterne dabei. „Dann suchen wir alle zusammen“, sagt er. Am Himmel geht der erste Stern auf.',
          frage: { q: 'Was ist am Pferch locker?', opts: ['ein Seil', 'ein Stein', 'eine Latte'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐑', t: 'das Schaf' }, { e: '🐕', t: 'der Hund' }, { e: '🦉', t: 'die Eule' }, { e: '👨‍🌾', t: 'der Hirte' }, { e: '🦊', t: 'der Fuchs' }, { e: '👧', t: 'das Mädchen' }],
          wo: [{ e: '🌌', t: 'unter den Sternen' }, { e: '🏚️', t: 'in der Scheune' }, { e: '⛰️', t: 'auf dem Hügel' }, { e: '🌲', t: 'am Waldrand' }, { e: '❄️', t: 'im Schnee' }, { e: '🌙', t: 'im Mondlicht' }],
          ding: [{ e: '🏮', t: 'eine Laterne' }, { e: '🔔', t: 'eine Glocke' }, { e: '🧶', t: 'ein Wollknäuel' }, { e: '🥖', t: 'ein Brot' }, { e: '⭐', t: 'einen Stern' }, { e: '🧤', t: 'einen Handschuh' }] }
      },
      {
        marke: '❄️',
        brief: {
          von: 'agathe',
          text: 'Unter dem Schnee schlafen jetzt meine Kräuter. Man sieht nichts von ihnen, nur kleine weiße Hügel. Aber die Wurzeln leben und warten. Ich gehe jeden Tag einmal durch den Garten. Dann sage ich leise: Schlaft gut, ihr Lieben. Im Frühling sehen wir uns wieder.',
          frage: 'Was machst du, bevor du schlafen gehst?',
          wahl: ['Ich höre noch eine Geschichte.', 'Ich singe ein leises Lied.', 'Ich schaue noch einmal aus dem Fenster.'],
          start: 'Vor dem Schlafen',
          woerter: ['höre', 'singe', 'lese', 'ich', 'Geschichte', 'Lied']
        },
        kapitel: {
          titel: 'Die Spur im Schnee',
          text: 'Wacker läuft mit der Nase am Boden voran. Hinter ihm gehen der Hirte, Opa Jakob und Till. {name} bleibt dicht bei der Laterne. Die Spur führt am Feld entlang. Dann biegt sie ab, den Hügel hinauf. Es wird kälter, und der Schnee knirscht. Einmal ruft ein Käuzchen vom Eulenbaum. Till zuckt zusammen, aber Opa Jakob lacht leise. „Das ist nur der Nachtwächter vom Wald“, sagt er. Plötzlich bleibt Wacker stehen und bellt zweimal kurz. Vor ihnen steht die alte Feldscheune. Das Tor ist einen Spalt offen. Von drinnen kommt ein leises Blöken.',
          frage: { q: 'Wohin führt die Spur?', opts: ['zur Feldscheune', 'zum Backhaus', 'zur Schmiede'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'ida', anlass: 'Weberin Ida verkauft warme Sachen aus Schafwolle. Sie braucht zwei Schilder.', texte: ['Warme Socken', 'Wolle vom Schaf'] }
      },
      {
        marke: '🔔',
        brief: {
          von: 'konrad',
          text: 'Wenn es früh dunkel wird, leuchtet mein Feuer in der Schmiede am schönsten. Die Kohlen glühen rot und orange. Heute habe ich eine Schafglocke geschmiedet. Der alte Hirte braucht sie für seine Herde. Sie klingt tief und ein wenig rau. So findet er seine Schafe auch im Nebel.',
          frage: 'Welches Geräusch hörst du besonders gern?',
          wahl: ['Ich höre gern Glocken läuten.', 'Ich mag das Knistern im Ofen.', 'Ich höre gern den Regen am Fenster.'],
          start: 'Besonders gern höre ich',
          woerter: ['Glocken', 'Regen', 'Vögel', 'Musik', 'Wind', 'Lachen']
        },
        kapitel: {
          titel: 'In der Feldscheune',
          text: 'Der Hirte schiebt das Tor auf und hebt die Laterne. Im weichen Heu liegt Wolke. Neben ihr liegt etwas Kleines, Nasses. Es ist ein weißes Lamm, eben erst geboren. Wolke leckt es trocken und brummelt dabei leise. Das Lamm hebt den Kopf. Dann will es aufstehen. Seine Beine sind lang und wackelig. Zweimal fällt es ins Heu zurück. Beim dritten Mal steht es. Till und {name} schauen ganz still zu. Das Lamm sucht bei seiner Mutter und beginnt zu trinken. „Gut gemacht, Wolke“, flüstert der Hirte. Dann stutzt er. „Wartet. Da kommt noch etwas.“',
          frage: { q: 'Wo liegt Wolke?', opts: ['im kalten Schnee', 'im weichen Heu', 'unter einem Baum'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Sechzig Schafe schlafen schon im schiefen Schuppen.', 'Hundert Hirten hüten hinter hohen Hecken hungrige Hammel.'] }
      },
      {
        marke: '🌟',
        brief: {
          von: 'emil',
          text: 'Heute bin ich mit der Laterne durch das Dorf gegangen. Schon am Nachmittag war es dämmrig. Auf dem Heimweg sah ich den ersten Stern. Er stand ganz allein über dem Kirchturm. Ich habe ihm einen Gruß hinaufgeschickt. Vielleicht gibt er ihn an dich weiter.',
          frage: 'Was siehst du abends am Himmel?',
          wahl: ['Ich sehe den Mond.', 'Ich sehe viele kleine Sterne.', 'Manchmal sehe ich nur Wolken.'],
          start: 'Am Himmel sehe ich',
          woerter: ['den Mond', 'Sterne', 'Wolken', 'Vögel', 'viele', 'helle']
        },
        kapitel: {
          titel: 'Die längste Nacht',
          text: 'Ein zweites Lamm kommt zur Welt. Es ist schwarz wie die Nacht. Nur auf der Stirn hat es einen weißen Fleck. „Zwillinge“, sagt der Hirte und reibt es mit Stroh trocken. Nun bleiben alle in der Scheune. Opa Jakob hängt die Laterne an einen Haken. Till und {name} kuscheln sich ins Heu. Durch das Tor sieht man die Sterne. „Das ist die längste Nacht des Jahres“, sagt der Hirte. „Von morgen an wird jeder Tag ein wenig heller.“ Till möchte aufbleiben, bis es hell wird. Er zählt die Atemzüge der Lämmer. Bei hundert weiß er nicht mehr weiter.',
          frage: { q: 'Welche Farbe hat das zweite Lamm?', opts: ['braun', 'grau', 'schwarz'], ok: 2 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Hirte', 'Die Eule', 'Das Lamm', 'Der Hund'],
          tut: ['wacht', 'blinzelt', 'zählt die Sterne', 'träumt vom Sommer'],
          wo: ['am Waldrand', 'auf dem Hügel', 'im Heu', 'unter dem Mond'] }
      },
      {
        marke: '🌅',
        brief: {
          von: 'hanne',
          text: 'Am Morgen ist es im Kuhstall noch finster. Ich melke beim Licht der Laterne. Die warme Milch dampft im Eimer. Wenn ich fertig bin, wird es draußen endlich hell. Dann krähen die Hähne im ganzen Dorf. Ich glaube, sie rufen die Sonne herbei.',
          frage: 'Wie wirst du morgens am liebsten wach?',
          wahl: ['Ich werde gern mit einem Lied geweckt.', 'Mich weckt am liebsten die Sonne.', 'Ich wache gern von selbst auf.'],
          start: 'Am Morgen weckt mich',
          woerter: ['die Sonne', 'der Wecker', 'ein Lied', 'die Vögel', 'sanft', 'früh']
        },
        kapitel: {
          titel: 'Ein Hahnenschritt',
          text: 'Till wacht auf, weil ihn etwas an der Hand kitzelt. Es ist das schwarze Lamm. Durch das Tor fällt rotes Licht. Die Sonne steigt über den Hügel. „Da ist sie wieder“, sagt der Hirte. „Heute bleibt sie einen Hahnenschritt länger.“ Die Lämmer staksen schon durch das Heu. {name} läuft neben ihnen her. „Du hast gut gesucht, Till“, sagt der Hirte. „Du darfst ihnen Namen geben.“ Till überlegt nicht lange. „Stern und Nacht“, sagt er. „Das weiße kam am Abend und das schwarze mitten in der Nacht.“ Wolke blökt leise. Das heißt wohl: Ja.',
          frage: { q: 'Wie heißen die beiden Lämmer?', opts: ['Mond und Wind', 'Stern und Nacht', 'Schnee und Kohle'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Die Sonne kehrt um', rollen: ['Till', 'Hirte'],
          zeilen: [[0, 'Hirte, warum war die Nacht so lang?'], [1, 'Weil die Sonne im Winter tief steht.'],
            [0, 'Kommt sie jetzt wieder höher?'], [1, 'Ja. Jeden Tag ein kleines Stück.'],
            [0, 'Wie groß ist so ein Stück?'], [1, 'So groß wie der Schritt von einem Hahn.'],
            [0, 'Das ist aber wenig!'], [1, 'Viele kleine Schritte machen einen langen Sommertag.']] }
      }
    ]
  };

  /* ====================================================================
     Woche 4 – Weihnacht im Stall (Tag 2 = Heiligabend)
     ==================================================================== */
  P.wochen.wk_wi04 = {
    serie: 'Drei Wünsche im Stall',
    tage: [
      {
        marke: '⭐',
        brief: {
          von: 'ida',
          text: 'In diesen Tagen binde ich Sterne aus Stroh. Ich weiche die Halme ein, damit sie nicht brechen. Dann lege ich sie über Kreuz und wickle roten Faden darum. Ein Stern hängt schon an meinem Webstuhl. Im Licht der Lampe glänzt er wie Gold.',
          frage: 'Womit schmückst du dein Zimmer im Winter?',
          wahl: ['Ich hänge Sterne ans Fenster.', 'Ich stelle Tannenzweige in eine Vase.', 'Ich male ein Bild für die Wand.'],
          start: 'Ich schmücke mein Zimmer mit',
          woerter: ['Sternen', 'Zweigen', 'Bildern', 'Lichtern', 'Papier', 'bunten']
        },
        kapitel: {
          titel: 'Was Oma Grete erzählt',
          text: 'Oma Grete sitzt am Ofen und erzählt. Till und {name} hören zu. „In der Heiligen Nacht geschieht etwas Besonderes“, sagt sie. „Um Mitternacht können die Tiere im Stall sprechen. So haben es die alten Leute erzählt.“ Till macht große Augen. „Wirklich? Auch der Ochs von Bäuerin Hanne?“ „Vielleicht“, sagt Oma Grete. „Aber nur wer ganz still ist, kann es hören.“ Till denkt an den warmen Stall. Er denkt an den Ochsen, an das Pferd Bruno und an die Hühner. Was würden sie wohl sagen? „Ich will es hören“, flüstert er {name} zu. „Kommst du mit?“',
          frage: { q: 'Wann können die Tiere sprechen?', opts: ['um Mitternacht', 'beim Abendessen', 'am frühen Morgen'], ok: 0 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Ochs', 'Die Henne', 'Das Lamm', 'Der Esel'],
          tut: ['kaut', 'staunt', 'flüstert', 'sucht den Stern'],
          wo: ['im Stall', 'neben der Krippe', 'unter der Tanne', 'auf dem Hügel'] }
      },
      {
        marke: '🕯️',
        brief: {
          von: 'jost',
          text: 'Bald ist Weihnachten. Heute habe ich Kerzen für den großen Christbaum gebracht. Sie sind aus dem Wachs meiner Bienen. Jede Kerze riecht ein wenig nach Honig. Die Bienen wissen nichts vom Fest. Aber sie schenken uns trotzdem ihr Licht.',
          frage: 'Was kann man schenken, ohne es zu kaufen?',
          wahl: ['Man kann ein Lied schenken.', 'Ich schenke ein selbst gemaltes Bild.', 'Man kann Zeit zum Spielen schenken.'],
          start: 'Ich verschenke gern',
          woerter: ['ein', 'einen', 'Lied', 'Bild', 'Brief', 'Zeit']
        },
        kapitel: {
          titel: 'Der Esel zieht um',
          text: 'Till fragt Bäuerin Hanne, ob er im Stall wachen darf. Sie überlegt eine Weile. „Gut“, sagt sie. „Aber nur, wenn Opa Jakob bei dir bleibt.“ Opa Jakob ist einverstanden. Nun wird der Stall bereit gemacht. Till streut frisches Stroh und füllt die Raufen mit Heu. Hanne bürstet den Ochsen, bis sein Fell glänzt. „Einer fehlt noch“, sagt sie. „In dieser Nacht gehören Ochs und Esel zusammen.“ So holt Till den Esel Grauchen von der Mühle. Grauchen trottet brav neben ihm durch den Schnee. {name} läuft voraus. Über dem Stalldach steht schon ein heller Stern.',
          frage: { q: 'Woher holt Till den Esel?', opts: ['vom Markt', 'von der Mühle', 'aus dem Wald'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'hanne', anlass: 'In der Heiligen Nacht kommen viele Leute in den Stall. Bäuerin Hanne braucht zwei Schilder für die Stalltür.', texte: ['Bitte leise sein', 'Tür gut schließen'] }
      },
      {
        marke: '🎄',
        brief: {
          von: 'emil',
          text: 'Heute ist der Heilige Abend. Das ist meine letzte Runde vor dem Fest. In jedem Haus riecht es anders gut. Bei Hanne duftet es nach gebratenen Äpfeln und bei Gesa nach Stollen. Alle wünschen mir frohe Weihnachten. Diesen Wunsch trage ich nun weiter zu dir.',
          frage: 'Worauf freust du dich an Weihnachten am meisten?',
          wahl: ['Ich freue mich auf den Christbaum.', 'Ich freue mich auf das Singen.', 'Am meisten freue ich mich auf das Essen.'],
          start: 'Ich freue mich auf',
          woerter: ['den Christbaum', 'die Lieder', 'die Kerzen', 'das Essen', 'Besuch', 'alles']
        },
        kapitel: {
          titel: 'Heilige Nacht',
          text: 'Am Heiligen Abend kommen viele Leute in den Stall. Jeder bringt eine Laterne mit. Auch der alte Hirte ist da, mit einem Lamm auf dem Arm. Sie singen leise, und die Tiere hören zu. Oma Grete erzählt vom Kind in der Krippe. Dann gehen alle heim durch den Schnee. Nur Till, {name} und Opa Jakob bleiben. Sie sitzen im Heu unter einer warmen Decke. Die Laterne hängt hoch am Haken. Der Ochs kaut, und der Esel schnauft. Till will wach bleiben. Doch seine Augen werden schwer. Da hört er eine tiefe, langsame Stimme.',
          frage: { q: 'Wer bringt ein Lamm mit?', opts: ['Schmied Konrad', 'Imker Jost', 'der alte Hirte'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'emil', botschaft: 'FROHE WEIHNACHTEN' }
      },
      {
        marke: '🌸',
        brief: {
          von: 'grete',
          text: 'Meine Kirschzweige blühen! Vor drei Wochen waren sie noch kahl und braun. Nun sitzen weiße Blüten an jedem Zweig, mitten im Winter. Ich habe die Vase auf den Tisch gestellt. Wer hereinkommt, bleibt stehen und staunt. So ein kleiner Zweig macht die ganze Stube hell.',
          frage: 'Worüber hast du zuletzt gestaunt?',
          wahl: ['Ich habe über den Schnee gestaunt.', 'Ich staune über die vielen Sterne.', 'Ich habe über einen Regenbogen gestaunt.'],
          start: 'Gestaunt habe ich über',
          woerter: ['Schnee', 'Sterne', 'Regenbogen', 'Blumen', 'einen Vogel', 'den Mond']
        },
        kapitel: {
          titel: 'Ochs und Esel',
          text: '„Das Heu ist gut in diesem Jahr“, sagt der Ochs. „Ja“, sagt der Esel. „Und heute war der Stall voller Lichter.“ Till wagt kaum zu atmen. Auch {name} liegt ganz still. „Hast du einen Wunsch, Bruder Ochs?“, fragt der Esel. Der Ochs brummt. „Hinter mir ist ein Spalt in der Wand. Da pfeift der Wind herein.“ „Ich wünsche mir einen Gang durch den Schnee“, sagt der Esel. „Nur so, ohne Sack auf dem Rücken.“ Da gackert es leise von der Stange. „Und ich hätte gern ein weiches Nest“, sagt die Henne Berta. Dann wird es still. Till schläft tief und fest.',
          frage: { q: 'Was wünscht sich die Henne Berta?', opts: ['ein weiches Nest', 'frisches Wasser', 'einen Apfel'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Gute Nacht im Stall', rollen: ['Ochs', 'Esel'],
          zeilen: [[0, 'Esel, bist du noch wach?'], [1, 'Ja. Ich schaue den Stern an.'],
            [0, 'Er steht genau über unserem Dach.'], [1, 'So hell war noch keine Nacht.'],
            [0, 'Rück näher. Dann wird uns beiden warm.'], [1, 'Gern. Dein Fell riecht nach Heu.'],
            [0, 'Und deines nach Schnee. Gute Nacht, Esel.'], [1, 'Gute Nacht, Ochs. Träum schön.']] }
      },
      {
        marke: '🐴',
        brief: {
          von: 'rosa',
          text: 'Zum Fest habe ich kleine Figuren aus Ton geformt. Es sind ein Ochs, ein Esel und drei Schafe. Dem Esel ist beim Trocknen ein Ohr abgebrochen. Ich habe ihm ein neues angesetzt. Nun ist es ein wenig größer als das andere. Gerade darum mag ich ihn am liebsten.',
          frage: 'Welche Figur würdest du aus Ton formen?',
          wahl: ['Ich würde ein Schaf formen.', 'Ich forme einen kleinen Hund.', 'Am liebsten forme ich ein Huhn.'],
          start: 'Aus Ton forme ich',
          woerter: ['ein Schaf', 'einen Hund', 'ein Huhn', 'eine Katze', 'einen Igel', 'eine Schale']
        },
        kapitel: {
          titel: 'Nur ein Traum?',
          text: 'Am Morgen weckt Opa Jakob Till. Er hält ihm warme Milch hin. „Frohe Weihnachten“, sagt er. Till reibt sich die Augen. „Opa Jakob, die Tiere haben gesprochen!“ Opa Jakob schmunzelt. „Dann habe ich wohl zu fest geschlafen.“ War es nur ein Traum? Till geht zum Ochsen und schaut hinter ihn. {name} schnuppert an der Wand entlang und bleibt stehen. Dort, zwischen zwei Brettern, ist ein Spalt. Er ist so breit wie ein Finger. Kalte Luft zieht herein. Tills Herz klopft. „Das konnte ich doch nicht wissen“, flüstert er. „Opa Jakob, hast du einen Hammer?“',
          frage: { q: 'Was findet Till in der Wand?', opts: ['ein Nest', 'einen Spalt', 'einen Nagel'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐂', t: 'der Ochs' }, { e: '🐴', t: 'der Esel' }, { e: '🐔', t: 'die Henne' }, { e: '🐑', t: 'das Schaf' }, { e: '👼', t: 'der Engel' }, { e: '👨‍🌾', t: 'der Hirte' }],
          wo: [{ e: '🏠', t: 'im Stall' }, { e: '🎄', t: 'unter dem Christbaum' }, { e: '⛪', t: 'in der Kapelle' }, { e: '⛰️', t: 'auf dem Hügel' }, { e: '🌌', t: 'unter den Sternen' }, { e: '🛷', t: 'auf dem Schlitten' }],
          ding: [{ e: '⭐', t: 'einen Stern' }, { e: '🎁', t: 'ein Geschenk' }, { e: '🥚', t: 'ein Ei' }, { e: '🔨', t: 'einen Hammer' }, { e: '🏮', t: 'eine Laterne' }, { e: '🍎', t: 'einen Apfel' }] }
      },
      {
        marke: '🌰',
        brief: {
          von: 'till',
          text: 'Ich habe ein Spiel erfunden. Ich lege zehn Nüsse in einer Reihe auf den Tisch. Dann schnipse ich eine Nuss gegen die anderen. Jede Nuss, die ich treffe, darf ich knacken. Opa Jakob hat es auch versucht. Er hat gleich drei auf einmal getroffen.',
          frage: 'Welches Spiel spielst du am liebsten?',
          wahl: ['Ich spiele am liebsten Verstecken.', 'Ich mag Spiele mit Würfeln.', 'Am liebsten spiele ich draußen Fangen.'],
          start: 'Am liebsten spiele ich',
          woerter: ['Verstecken', 'Fangen', 'Würfel', 'Karten', 'Ball', 'draußen']
        },
        kapitel: {
          titel: 'Ein Brett und ein Spaziergang',
          text: 'Opa Jakob holt ein Brett, Nägel und den Hammer. Till hält das Brett fest, und Opa Jakob schlägt die Nägel ein. Nun pfeift kein Wind mehr durch die Wand. Der Ochs dreht den Kopf und schnaubt warm. Dann nimmt Till den Esel am Strick. Hanne geht mit, und {name} läuft voraus. Sie gehen einmal um den ganzen Hof, ohne Sack und ohne Eile. Plötzlich legt sich Grauchen hin und wälzt sich im Schnee. Seine Beine zappeln in der Luft. Till lacht. „Zwei Wünsche sind erfüllt“, sagt er. „Jetzt fehlt nur noch das Nest für Berta.“ Aber wo ist Berta?',
          frage: { q: 'Was macht Grauchen im Schnee?', opts: ['Er frisst Heu', 'Er schläft ein', 'Er wälzt sich'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Stall', 'Esel', 'Wunsch', 'Brett'], satz: 'Der Esel wälzt sich im Schnee.' }
      },
      {
        marke: '🐔',
        brief: {
          von: 'gesa',
          text: 'An den Festtagen bleibt mein Backofen kalt. Das Brot habe ich vorher gebacken. Nun sitze ich am Fenster und tue einmal gar nichts. Ich schaue zu, wie die Spatzen Krümel picken. Anselm liest mir aus einem alten Buch vor. Das ist für mich das Schönste am Fest.',
          frage: 'Was tust du gern, wenn du einmal nichts tun musst?',
          wahl: ['Dann schaue ich aus dem Fenster.', 'Ich liege auf dem Sofa und träume.', 'Dann spiele ich einfach vor mich hin.'],
          start: 'Dann mag ich',
          woerter: ['träumen', 'spielen', 'lesen', 'liegen', 'schauen', 'Ruhe']
        },
        kapitel: {
          titel: 'Bertas Nest',
          text: 'Berta sitzt nicht auf der Stange und nicht im Hühnerhaus. Till sucht im ganzen Stall. Da entdeckt {name} etwas in der Krippe vom Ochsen. Mitten im Heu hat sich Berta eine Mulde gedreht. Sie sitzt darin und blinzelt zufrieden. „Sie hat sich ihr Nest selbst gesucht“, sagt Hanne. Till polstert die Mulde mit weicher Wolle von Ida. Der Ochs frisst ruhig daneben weiter. Am Abend liegt ein Ei im Heu, noch ganz warm. Till legt die Hand auf den Hals vom Esel. „Danke“, flüstert er. Grauchen wackelt mit einem Ohr. Mehr verrät er nicht.',
          frage: { q: 'Wo hat Berta ihr Nest?', opts: ['in der Krippe', 'auf dem Dach', 'im Schlitten'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Esel essen Nesseln nicht, Nesseln essen Esel nicht.', 'Wenn Hennen hinter Hennen rennen, rennen Hennen Hennen nach.'] }
      }
    ]
  };
})(window.L = window.L || {});
