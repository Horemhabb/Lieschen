/* Lieschen – Tagespost: Winter, Wochen 10–13 (Lichtmess, Fasching, Schneeschmelze, Saatkästchen) und die zwei Zwischentage. Format: docs/TAGESPOST.md */
(function (L) {
  'use strict';
  var P = L.post = L.post || {};
  P.wochen = P.wochen || {};
  P.zwischen = P.zwischen || {};

  /* ---- wk_wi10: Lichtmess – Kerzen ziehen aus Bienenwachs ---- */
  P.wochen.wk_wi10 = {
    serie: 'Ein Licht für jedes Haus',
    tage: [
      {
        marke: '🐝',
        brief: {
          von: 'jost',
          text: 'Heute war ich bei meinen Bienen. Auf den Kästen liegt noch Schnee. Ich habe mein Ohr an das Holz gelegt. Drinnen summt es leise und tief. Die Bienen sitzen eng beisammen und wärmen einander. So warten sie geduldig auf den Frühling.',
          frage: 'Welches Geräusch hörst du gern?',
          wahl: ['Ich höre gern den Regen am Fenster.', 'Ich höre gern, wenn Vögel singen.', 'Ich mag das Schnurren einer Katze.'],
          start: 'Ich höre gern',
          woerter: ['Regen', 'Vögel', 'Musik', 'Wind', 'Katze', 'leise']
        },
        kapitel: {
          titel: 'Die Truhe voll Wachs',
          text: 'In diesen Tagen werden die Abende schon heller. Bald ist Lichtmess. Imker Jost öffnet die alte Truhe in seiner Werkstatt. Darin liegt das Bienenwachs vom Sommer, gelb wie Butter. „Jedes Haus im Dorf soll eine neue Kerze bekommen“, sagt er. Till und {name} dürfen beim Zählen helfen. Im Dorf stehen zwanzig Häuser. Jost wiegt die Wachsblöcke in der Hand und wird still. „Das reicht nur für zehn Kerzen“, sagt er leise. „Die Bienen hatten einen nassen Sommer.“ Till schaut {name} an. Was nun?',
          frage: { q: 'Wo liegt das Bienenwachs?', opts: ['im Keller', 'in der alten Truhe', 'auf dem Dachboden'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Biene', 'Der Imker', 'Das Huhn', 'Oma Grete'],
          tut: ['summt leise', 'träumt vom Sommer', 'sucht einen Docht', 'zählt die Kerzen'],
          wo: ['im Bienenkorb', 'am warmen Ofen', 'hinter der Truhe', 'unter dem Dach'] }
      },
      {
        marke: '🍯',
        brief: {
          von: 'gesa',
          text: 'Heute habe ich Honigkuchen gebacken. Den Honig hat mir Imker Jost gebracht. Er ist dunkel und duftet nach Wald. Ich habe den Teig gerührt, bis mein Arm müde war. Jetzt zieht der Duft durch das ganze Backhaus. Sogar die Spatzen sitzen vor der Tür und warten.',
          frage: 'Welchen Duft magst du gern?',
          wahl: ['Ich mag den Duft von frischem Brot.', 'Ich rieche gern an Blumen.', 'Ich mag, wie es nach Regen riecht.'],
          start: 'Ich rieche gern',
          woerter: ['Brot', 'Blumen', 'Kuchen', 'Regen', 'Heu', 'Zimt']
        },
        kapitel: {
          titel: 'Tills Einfall',
          text: 'Am Abend sitzt Till am Küchentisch. Seine Mutter hat eine Kerze angezündet und strickt. Die Kerze ist schon kurz. Daneben liegt ein alter Stummel vom Adventskranz. Till dreht ihn in den Fingern. Da hat er einen Einfall. „In jedem Haus liegen solche Stummel!“, ruft er. „Daraus kann Jost neues Wachs schmelzen.“ Am nächsten Morgen läuft er mit {name} zum Imker. Jost hört zu und reibt sich das Kinn. „Altes Wachs wird wieder wie neu“, sagt er. Dann lacht er. „Holt den großen Korb!“',
          frage: { q: 'Was liegt neben der Kerze?', opts: ['ein roter Apfel', 'ein Löffel', 'ein alter Stummel'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Wachs', 'Kerze', 'Stummel', 'Korb'], satz: 'Till holt den Korb.' }
      },
      {
        marke: '🧺',
        brief: {
          von: 'emil',
          text: 'Merkst du es auch? Die Tage werden länger. Im tiefen Winter war es schon finster, wenn ich die letzte Post brachte. Jetzt scheint noch die Sonne auf meinen Heimweg. Gestern hat sogar eine Meise gesungen. Da bin ich ein bisschen langsamer gegangen.',
          frage: 'Was machst du gern, wenn es abends noch hell ist?',
          wahl: ['Ich spiele gern noch draußen.', 'Ich fahre gern mit dem Rad.', 'Ich schaue den Vögeln zu.'],
          start: 'Abends kann ich noch',
          woerter: ['draußen', 'spielen', 'Rad', 'fahren', 'Garten', 'Vögel']
        },
        kapitel: {
          titel: 'Von Tür zu Tür',
          text: 'Till und {name} ziehen mit dem Korb durch das Dorf. Zuerst klopfen sie am Backhaus. Müllerin Gesa bringt vier rote Stummel. Schmied Konrad legt eine dicke halbe Kerze dazu. Oma Grete sucht lange in ihrer Schublade. Dann findet sie sieben kleine Reste, in ein Tuch gewickelt. „Die habe ich aufgehoben“, sagt sie. „Wachs wirft man nicht weg.“ An jeder Tür wird der Korb ein wenig schwerer. {name} läuft schon voraus zum nächsten Haus. Am Mittag ist der Korb bis zum Rand voll. Ob das wohl reicht?',
          frage: { q: 'Was legt Schmied Konrad in den Korb?', opts: ['eine dicke halbe Kerze', 'einen Topf Honig', 'ein Hufeisen'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'An Oma Gretes Tür', rollen: ['Till', 'Oma Grete'],
          zeilen: [[0, 'Guten Morgen, Oma Grete! Hast du alte Kerzen?'], [1, 'Alte Kerzen? Wozu brauchst du die denn?'],
            [0, 'Jost schmilzt daraus neues Wachs.'], [1, 'Das ist klug. Warte, ich schaue nach.'],
            [0, 'Unser Korb ist schon halb voll.'], [1, 'Hier sind sieben Reste aus meiner Schublade.'],
            [0, 'Danke! Jetzt wird der Korb richtig schwer.'], [1, 'Grüß mir den Jost. Und kommt bald wieder!']] }
      },
      {
        marke: '☀️',
        brief: {
          von: 'grete',
          text: 'Früher hörte man um Lichtmess mit dem Spinnen auf. Die Abende wurden heller, und draußen wartete neue Arbeit. Ich spinne trotzdem weiter, weil ich es so gern tue. Das Rad schnurrt, und der Faden läuft durch meine Finger. Dabei werde ich ganz ruhig.',
          frage: 'Was tust du gern ganz in Ruhe?',
          wahl: ['Ich male gern in Ruhe.', 'Ich schaue gern Bücher an.', 'Ich baue gern etwas in Ruhe.'],
          start: 'Ganz in Ruhe mag ich',
          woerter: ['malen', 'bauen', 'lesen', 'kneten', 'träumen', 'Buch']
        },
        kapitel: {
          titel: 'Flüssige Sonne',
          text: 'In Josts Werkstatt steht ein Kessel im heißen Wasserbad. Jost schüttet die Stummel hinein. „An den Herd gehe nur ich“, sagt er. „Ihr schaut von der Bank aus zu.“ Langsam werden die Stummel weich und sinken zusammen. Es duftet nach Honig und nach Sommer. {name} schnuppert lange. Oben schwimmen alte Dochte und dunkle Krümel. Jost gießt das Wachs durch ein Tuch. Nun ist es klar und golden. „Es sieht aus wie flüssige Sonne“, flüstert Till. Jost nickt. „Morgen ziehen wir Kerzen. Dazu braucht man viel Geduld.“',
          frage: { q: 'Wonach duftet es in der Werkstatt?', opts: ['nach Rauch', 'nach Honig', 'nach Zimt'], ok: 1 }
        },
        spiel: { typ: 'geheim', von: 'jost', botschaft: 'WIR ZIEHEN KERZEN' }
      },
      {
        marke: '🧵',
        brief: {
          von: 'ida',
          text: 'Ich habe Wolle gelb gefärbt. Dazu habe ich einen ganzen Topf Zwiebelschalen gekocht. Die Wolle wurde gelb wie eine Kerzenflamme. Jetzt hängt sie zum Trocknen am Fenster. Wenn die Sonne darauf scheint, leuchtet die ganze Stube. Daraus webe ich ein Tuch für den Frühling.',
          frage: 'Welche Farbe magst du am liebsten?',
          wahl: ['Meine liebste Farbe ist Gelb.', 'Ich mag Blau am liebsten.', 'Am liebsten mag ich Rot.'],
          start: 'Meine liebste Farbe ist',
          woerter: ['Gelb', 'Rot', 'Blau', 'Grün', 'Rosa', 'bunt']
        },
        kapitel: {
          titel: 'Schicht um Schicht',
          text: 'Till bekommt einen langen Docht. Jost stellt den Topf mit dem warmen Wachs vor ihn hin. „Tauchen, ziehen, warten“, sagt er. „Und dann noch einmal.“ Till taucht den Docht ein. Zuerst sieht man fast nichts. {name} schaut geduldig zu. Nach zehn Runden ist die Kerze dünn wie ein Grashalm. Nach vielen Runden ist sie dick wie ein Finger. Aber Till wollte zu schnell sein. Seine Kerze ist krumm geworden wie eine Mondsichel. „Die ist ja ganz schief“, sagt er traurig. Jost lächelt nur. „Häng sie auf. Jede Kerze findet ihren Platz.“',
          frage: { q: 'Wie ist Tills Kerze geworden?', opts: ['krumm', 'bunt', 'winzig'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'jost', anlass: 'Imker Jost braucht zwei Schilder für seine Werkstatt.', texte: ['Frische Kerzen', 'Honig vom Imker'] }
      },
      {
        marke: '🏡',
        brief: {
          von: 'rosa',
          text: 'Ich habe heute Leuchter aus Ton geformt. Jeder bekommt eine kleine Mulde für die Kerze. In den Rand drücke ich Muster mit einem Holzstab. Dann müssen die Leuchter eine Woche trocknen. Erst danach kommen sie in den heißen Brennofen. Ton braucht viel Zeit, genau wie ich.',
          frage: 'Was hast du schon einmal aus Ton oder Knete geformt?',
          wahl: ['Ich habe eine kleine Schale geformt.', 'Ich habe ein Tier geknetet.', 'Ich habe eine Schnecke geformt.'],
          start: 'Ich habe einmal',
          woerter: ['Schale', 'Tier', 'Kugel', 'Schnecke', 'Knete', 'geformt']
        },
        kapitel: {
          titel: 'Eine fehlt',
          text: 'Am Gestell hängen die neuen Kerzen in einer langen Reihe. Till zählt sie mit dem Finger. Jost zählt noch einmal nach. Es sind neunzehn gerade Kerzen. Das Dorf hat aber zwanzig Häuser. Für ein Haus bleibt nichts, und das Wachs ist aufgebraucht. „Wer wohnt im letzten Haus?“, fragt Till. „Opa Jakob, ganz am Ende vom Weg“, sagt Jost. Till wird still. Hinten am Gestell hängt noch seine krumme Kerze. {name} stupst ihn sanft an. Da weiß Till, was er tun will.',
          frage: { q: 'Wer wohnt im letzten Haus?', opts: ['Weberin Ida', 'Postbote Emil', 'Opa Jakob'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐝', t: 'die Biene' }, { e: '👴', t: 'der Opa' }, { e: '🐈', t: 'die Katze' }, { e: '👦', t: 'der Junge' }, { e: '🦊', t: 'der Fuchs' }, { e: '👵', t: 'die Oma' }],
          wo: [{ e: '🏠', t: 'im Haus' }, { e: '🌲', t: 'im Wald' }, { e: '🚪', t: 'vor der Tür' }, { e: '🌉', t: 'auf der Brücke' }, { e: '🏚️', t: 'im Schuppen' }, { e: '⛰️', t: 'auf dem Berg' }],
          ding: [{ e: '🕯️', t: 'eine Kerze' }, { e: '🍯', t: 'einen Topf Honig' }, { e: '🧺', t: 'einen Korb' }, { e: '🔑', t: 'einen Schlüssel' }, { e: '🏮', t: 'eine Laterne' }, { e: '🧶', t: 'ein Knäuel Wolle' }] }
      },
      {
        marke: '🕯️',
        brief: {
          von: 'till',
          text: 'Ich habe etwas herausgefunden. Mittags scheint die Sonne wieder in unsere Küche. Den ganzen Winter kam sie nicht über das Nachbardach. Jetzt liegt ein heller Fleck auf dem Tisch. Unsere Katze hat ihn als Erste entdeckt. Sie liegt mittendrin und rührt sich nicht.',
          frage: 'Wo ist dein liebster Platz im Haus?',
          wahl: ['Mein liebster Platz ist mein Bett.', 'Ich sitze gern am Fenster.', 'Am liebsten bin ich in der Küche.'],
          start: 'Mein liebster Platz ist',
          woerter: ['Bett', 'Fenster', 'Küche', 'Sofa', 'Ecke', 'gemütlich']
        },
        kapitel: {
          titel: 'Das krumme Licht',
          text: 'Am Abend tragen Jost und Till die Kerzen von Haus zu Haus. Überall stellen die Großen ein Licht ins Fenster. Zuletzt klopft Till bei Opa Jakob. „Sie ist krumm geworden“, sagt er und hält ihm seine Kerze hin. Opa Jakob dreht sie in den Händen. „Die hast du selbst gezogen? Dann ist sie die schönste.“ Er steckt sie in einen Leuchter und zündet sie an. Die Flamme brennt ruhig und hell. Nun leuchtet in jedem Fenster ein Licht. {name} schaut lange hin. Das krumme Licht scheint am wärmsten.',
          frage: { q: 'Wohin steckt Opa Jakob die Kerze?', opts: ['in ein Glas', 'in einen Leuchter', 'in eine Laterne'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Wer weiches Wachs wiegt, weiß, wie wenig Wachs wiegt.', 'Kleine krumme Kerzen kleckern kaum.'] }
      }
    ]
  };

  /* ---- wk_wi11: Fasching – Masken und Narren ---- */
  P.wochen.wk_wi11 = {
    serie: 'Wer steckt im Strohbären?',
    tage: [
      {
        marke: '🎭',
        brief: {
          von: 'gesa',
          text: 'In diesen Tagen backe ich Krapfen. Sie schwimmen im heißen Fett und werden goldbraun. Danach fülle ich sie mit Marmelade. Zum Schluss schneit es Puderzucker darauf. Meine Schürze ist schon ganz weiß. Einen Krapfen habe ich für dich zur Seite gelegt.',
          frage: 'Welches Gebäck isst du am liebsten?',
          wahl: ['Ich esse am liebsten Krapfen.', 'Ich mag Kuchen mit Streuseln.', 'Am liebsten esse ich Waffeln.'],
          start: 'Am liebsten esse ich',
          woerter: ['Krapfen', 'Kuchen', 'Waffeln', 'Kekse', 'Marmelade', 'süß']
        },
        kapitel: {
          titel: 'Ein Bär aus Stroh',
          text: 'In diesen Tagen feiert das Dorf Fasching. Zwischen den Häusern hängen bunte Bänder. Till trägt eine Fuchsmaske, und {name} läuft neben ihm her. Auf dem Dorfplatz üben die Musikanten ihr Lied. Da stapft etwas Großes um die Ecke. Es ist ein Bär, ganz aus Stroh gebunden. Er dreht sich im Kreis und winkt den Kindern zu. Dann verbeugt er sich tief und verschwindet hinter dem Backhaus. „Wer war das?“, fragt Till. Niemand weiß es. Die Musikanten zucken nur mit den Schultern. „Das finden wir heraus“, sagt Till zu {name}.',
          frage: { q: 'Woraus ist der Bär gemacht?', opts: ['aus Stroh', 'aus Wolle', 'aus Papier'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Sieben Strohbären stapfen stolz durch stillen Schnee.', 'Närrische Narren nähen neun neue Narrenkappen.'] }
      },
      {
        marke: '🐾',
        brief: {
          von: 'ida',
          text: 'Bei mir stapeln sich die bunten Stoffe. Alle wollen in diesen Tagen ein Kostüm. Ich habe einen Umhang für einen König genäht. Dann kam ein Kleid für eine Blumenfee. Aus den Resten schneide ich lange Bänder. Die flattern so schön, wenn man tanzt.',
          frage: 'Als was möchtest du dich verkleiden?',
          wahl: ['Ich möchte ein Ritter sein.', 'Ich verkleide mich gern als Katze.', 'Ich wäre gern eine Fee.'],
          start: 'Ich verkleide mich als',
          woerter: ['Ritter', 'Katze', 'Fee', 'König', 'Räuber', 'Zwerg']
        },
        kapitel: {
          titel: 'Große Spuren',
          text: 'Hinter dem Backhaus ist der Bär nicht mehr zu sehen. Aber im Schnee sind Spuren. Sie sind groß und rund, wie von dicken Strohschuhen. {name} schnuppert und findet einen Halm. Ein Stück weiter liegt noch einer. Die Halme führen über den Dorfplatz bis zur Scheune von Bäuerin Hanne. Hanne steht am Tor und lacht. „Ja, jemand hat drei Bündel Stroh geholt“, sagt sie. „Aber den Namen verrate ich nicht. Das ist ein Faschingsgeheimnis.“ Till seufzt. Hier endet die Spur. Doch morgen tanzt der Bär bestimmt wieder.',
          frage: { q: 'Wohin führen die Halme?', opts: ['zur Mühle', 'zum Waldrand', 'zur Scheune'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🤹', t: 'der Narr' }, { e: '🤴', t: 'der Prinz' }, { e: '🐻', t: 'der Bär' }, { e: '👧', t: 'das Mädchen' }, { e: '🐈', t: 'die Katze' }, { e: '🧚', t: 'die Fee' }],
          wo: [{ e: '⛲', t: 'am Brunnen' }, { e: '🏰', t: 'im Schloss' }, { e: '🌲', t: 'im Wald' }, { e: '🏚️', t: 'in der Scheune' }, { e: '🌉', t: 'auf der Brücke' }, { e: '🛒', t: 'auf dem Markt' }],
          ding: [{ e: '🎩', t: 'einen Hut' }, { e: '🥁', t: 'eine Trommel' }, { e: '👑', t: 'eine Krone' }, { e: '🍩', t: 'einen Krapfen' }, { e: '🎭', t: 'eine Maske' }, { e: '🔔', t: 'eine Schelle' }] }
      },
      {
        marke: '🧦',
        brief: {
          von: 'rosa',
          text: 'Ich habe kleine Pfeifen aus Ton gebrannt. Sie sehen aus wie Vögel. Wenn man hineinbläst, zwitschern sie hell. Die Musikanten haben gleich fünf Stück geholt. Jetzt pfeift und trillert es im ganzen Dorf. Meine Katze sucht überall nach den Vögeln.',
          frage: 'Welches Instrument gefällt dir?',
          wahl: ['Mir gefällt die Flöte.', 'Ich mag die Trommel am liebsten.', 'Mir gefällt die Geige.'],
          start: 'Mir gefällt',
          woerter: ['Flöte', 'Trommel', 'Geige', 'Leier', 'Glocke', 'laut']
        },
        kapitel: {
          titel: 'Rote Socken',
          text: 'Am nächsten Tag tanzt der Strohbär vor dem Krapfenstand. Er hebt die Beine und stampft im Takt. Till sitzt ganz vorn und schaut genau hin. Da blitzt unter dem Stroh etwas Rotes hervor. Es sind rote Socken aus dicker Wolle! „Solche Socken strickt nur Oma Grete“, flüstert Till. Am Abend klopft er mit {name} an ihre Tür. Oma Grete sitzt am Spinnrad. „Rote Socken?“, sagt sie und lächelt still. „Die habe ich für Emil, Anselm und Konrad gestrickt.“ Drei Namen! Einer von ihnen muss der Bär sein.',
          frage: { q: 'Welche Farbe haben die Socken unter dem Stroh?', opts: ['blau', 'rot', 'grün'], ok: 1 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'WER IST DER BÄR' }
      },
      {
        marke: '📯',
        brief: {
          von: 'jakob',
          text: 'Als ich ein Junge war, ging ich als Schornsteinfeger. Mein Gesicht habe ich mit Ruß schwarz gemacht. Meine Mutter hat mich erst gar nicht erkannt. Sie hat höflich gefragt, wer ich bin. Da musste ich so lachen, dass mir der Hut herunterfiel. Daran denke ich jedes Jahr.',
          frage: 'Worüber hast du zuletzt gelacht?',
          wahl: ['Ich habe über einen Witz gelacht.', 'Ich habe beim Spielen gelacht.', 'Ich habe über ein lustiges Tier gelacht.'],
          start: 'Ich musste lachen über',
          woerter: ['Witz', 'Spiel', 'Tier', 'Freund', 'lustig', 'Quatsch']
        },
        kapitel: {
          titel: 'Emil und Anselm',
          text: 'Till will es genau wissen. Am Nachmittag tanzt der Bär wieder auf dem Dorfplatz. Da kommt Postbote Emil mit seiner Tasche um die Ecke. Er bleibt neben Till stehen und klatscht im Takt. „Emil ist es also nicht“, flüstert Till. Schnell läuft er mit {name} zur Mühle. Drinnen rumpelt das Mahlwerk. Müller Anselm steht am Trichter, ganz weiß von Mehl. „Der Bär? Der tanzt doch gerade oben im Dorf“, sagt er. Anselm ist es auch nicht. Till zählt an den Fingern ab. Nun bleibt nur noch einer übrig: Schmied Konrad.',
          frage: { q: 'Wer bleibt neben Till stehen?', opts: ['Postbote Emil', 'Imker Jost', 'Opa Jakob'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Stroh', 'Socken', 'Maske', 'tanzen'], satz: 'Der Bär tanzt im Schnee.' }
      },
      {
        marke: '🔨',
        brief: {
          von: 'hanne',
          text: 'Mein Hahn ist heute ganz aufgeregt. Vom Dorfplatz hört man die Trommeln bis in den Stall. Bei jedem Schlag kräht er laut dagegen an. Ich glaube, er will bei den Musikanten mitmachen. Die Hühner stört der Lärm gar nicht. Sie scharren einfach weiter im Stroh.',
          frage: 'Wann bist du gern laut?',
          wahl: ['Ich bin gern laut beim Singen.', 'Ich bin gern laut beim Toben.', 'Ich bin lieber leise.'],
          start: 'Laut bin ich beim',
          woerter: ['Singen', 'Toben', 'Spielen', 'Rufen', 'Lachen', 'Fangen']
        },
        kapitel: {
          titel: 'In der Schmiede',
          text: 'Aus der Schmiede klingt der Hammer: pling, pling, pling. Till schiebt die Tür auf, und {name} folgt ihm. Schmied Konrad steht am Amboss und biegt ein Stück Eisen. „Komm herein, kleiner Fuchs!“, ruft er. Till schaut auf Konrads Füße. Aus den Stiefeln schauen graue Socken heraus. Und gerade jetzt stapft draußen der Strohbär am Fenster vorbei! Er winkt sogar herein. Till bleibt der Mund offen stehen. Konrad lacht, dass es durch die Schmiede dröhnt. „Mich hast du im Verdacht gehabt?“ Nun weiß Till gar nichts mehr. Alle drei sind es nicht.',
          frage: { q: 'Was biegt Schmied Konrad?', opts: ['einen Draht', 'einen Ast', 'ein Stück Eisen'], ok: 2 }
        },
        spiel: { typ: 'theater', titel: 'Der Fuchs fragt den Schmied', rollen: ['Till', 'Schmied Konrad'],
          zeilen: [[0, 'Guten Tag, Konrad! Darf ich dich etwas fragen?'], [1, 'Nur zu, kleiner Fuchs. Was gibt es?'],
            [0, 'Bist du der Strohbär vom Dorfplatz?'], [1, 'Ich? Schau doch einmal aus dem Fenster!'],
            [0, 'Da tanzt er ja! Und du stehst hier.'], [1, 'Siehst du. Ich kann nicht zweimal da sein.'],
            [0, 'Dann weiß ich gar nichts mehr.'], [1, 'Such weiter. Jedes Rätsel hat eine Lösung.']] }
      },
      {
        marke: '🧶',
        brief: {
          von: 'agathe',
          text: 'Heute kamen viele Kinder in meine Küche. Ich habe rote Bete gerieben und den Saft ausgedrückt. Damit male ich rote Backen und rote Nasen. Das ist meine Schminke aus dem Garten. Mit Wasser geht sie wieder ab. Nur meine Finger bleiben wohl eine Woche lang rosa.',
          frage: 'Was malst du gern?',
          wahl: ['Ich male gern Tiere.', 'Ich male gern Blumen und Bäume.', 'Ich male gern mit vielen Farben.'],
          start: 'Ich male gern',
          woerter: ['Tiere', 'Blumen', 'Häuser', 'Sonne', 'Pinsel', 'bunt']
        },
        kapitel: {
          titel: 'Ein Halm auf der Schwelle',
          text: 'Ratlos geht Till noch einmal zu Oma Grete. Er klopft, aber niemand öffnet. Die Tür steht einen Spalt offen. In der Stube ist es still, das Spinnrad steht. {name} schnuppert an der Schwelle und bleibt stehen. Dort liegt ein Strohhalm. Im Flur liegt noch einer, und neben dem Ofen ein ganzes Büschel. Auf dem Stuhl wartet ein Korb mit roter Wolle. Till schaut {name} an. „Oma Grete hat drei Namen genannt“, sagt er langsam. „Aber vielleicht hat sie vier Paar gestrickt.“ Vom Dorfplatz klingen schon die Trommeln.',
          frage: { q: 'Was liegt auf der Schwelle?', opts: ['eine Feder', 'ein Strohhalm', 'ein Handschuh'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Strohbär', 'Die Müllerin', 'Das Pferd', 'Der Narr'],
          tut: ['tanzt', 'lacht laut', 'isst einen Krapfen', 'schlägt die Trommel'],
          wo: ['auf dem Dorfplatz', 'vor dem Backhaus', 'unter den Wimpeln', 'hinter der Bühne'] }
      },
      {
        marke: '🥁',
        brief: {
          von: 'till',
          text: 'Ich übe gerade Jonglieren. Dazu nehme ich drei kleine Äpfel aus dem Keller. Zwei kann ich schon fangen. Der dritte rollt immer unter den Schrank. Dann krieche ich hinterher und fange von vorn an. Irgendwann schaffe ich alle drei.',
          frage: 'Welches Kunststück kannst du?',
          wahl: ['Ich kann auf einem Bein hüpfen.', 'Ich kann einen Purzelbaum.', 'Ich kann ganz laut pfeifen.'],
          start: 'Ich kann',
          woerter: ['hüpfen', 'pfeifen', 'Purzelbaum', 'Rad', 'balancieren', 'zaubern']
        },
        kapitel: {
          titel: 'Der Bär nimmt den Kopf ab',
          text: 'Der große Umzug zieht durch das Dorf. Vorn tanzt der Strohbär, dahinter kommen Trommeln und Pfeifen. Alle rufen: „Winter, zieh aus!“ Auf dem Dorfplatz bleibt der Bär stehen. Langsam hebt er den Strohkopf ab. Darunter lacht Oma Grete mit roten Wangen. „Habt ihr gedacht, eine Oma kann nicht tanzen?“, ruft sie. Das ganze Dorf jubelt. Till zeigt auf ihre Füße. „Das vierte Paar Socken!“ Oma Grete zwinkert ihm zu. „Gut geraten, kleiner Fuchs. Im nächsten Jahr tanzt du als Bärenkind neben mir.“ {name} hüpft vor Freude.',
          frage: { q: 'Wer steckt im Strohbären?', opts: ['Schmied Konrad', 'Müller Anselm', 'Oma Grete'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'gesa', anlass: 'Müllerin Gesa braucht zwei Schilder für den Krapfenstand.', texte: ['Frische Krapfen', 'Mit Marmelade'] }
      }
    ]
  };

  /* ---- wk_wi12: Schneeglöckchen und Schneeschmelze ---- */
  P.wochen.wk_wi12 = {
    serie: 'Herr Weiß geht auf Reisen',
    tage: [
      {
        marke: '💧',
        brief: {
          von: 'konrad',
          text: 'An meinem Schmiededach hingen lange Eiszapfen. Heute tropfen sie in die Regentonne. Plink, plink, plink, so geht es den ganzen Tag. Ich hämmere im gleichen Takt dazu. So machen das Dach und ich zusammen Musik. Jetzt am Abend sind die Eiszapfen nur noch so kurz wie mein Daumen.',
          frage: 'Wann singst oder summst du gern?',
          wahl: ['Ich singe gern beim Spazierengehen.', 'Ich summe gern beim Malen.', 'Ich singe gern am Morgen.'],
          start: 'Ich singe gern',
          woerter: ['beim', 'Malen', 'Spielen', 'Wandern', 'morgens', 'abends']
        },
        kapitel: {
          titel: 'Es tropft',
          text: 'In der Nacht hat der Wind gedreht. Am Morgen tropft es von allen Dächern. Till läuft mit {name} in den Garten. Dort steht Herr Weiß, der Schneemann. Till hat ihn vor vielen Wochen gebaut. Herr Weiß trägt einen alten Hut und hat eine Möhre als Nase. Heute glänzt er nass in der Sonne. Sein Bauch ist dünner geworden. Der Hut ist ihm über ein Auge gerutscht. „Du schwitzt ja, Herr Weiß“, sagt Till leise. {name} schaut den Tropfen nach, die von der Möhre fallen. Till macht sich Sorgen.',
          frage: { q: 'Was hat Herr Weiß als Nase?', opts: ['einen Stein', 'eine Möhre', 'einen Zapfen'], ok: 1 }
        },
        spiel: { typ: 'geheim', von: 'emil', botschaft: 'ZIEH STIEFEL AN' }
      },
      {
        marke: '⛄',
        brief: {
          von: 'hanne',
          text: 'Auf meinem Hof ist alles voller Matsch. Der Schnee taut, und überall stehen Pfützen. Meine Hühner freuen sich darüber. In der weichen Erde finden sie die ersten Würmer. Nur die Katze hebt jede Pfote einzeln hoch. Nasse Füße mag sie gar nicht.',
          frage: 'Was ziehst du an, wenn es draußen nass ist?',
          wahl: ['Ich ziehe meine Gummistiefel an.', 'Ich nehme die Regenjacke.', 'Ich ziehe eine Matschhose an.'],
          start: 'Bei Regen trage ich',
          woerter: ['Gummistiefel', 'Regenjacke', 'Mütze', 'Matschhose', 'Schirm', 'nass']
        },
        kapitel: {
          titel: 'Till will ihn retten',
          text: 'Till holt die Schaufel. Hinter dem Schuppen liegt noch Schnee im Schatten. Den klopft er Herrn Weiß auf den Bauch und auf den Rücken. Dann spannt er ein altes Laken als Sonnendach auf. {name} weicht nicht von seiner Seite. Am Mittag sieht Herr Weiß wieder rund und fest aus. Till ist zufrieden. Doch die Sonne steigt jeden Tag höher. Am Nachmittag scheint sie unter dem Laken hindurch. Es tropft schon wieder von der Möhre. „Bleib doch noch“, bittet Till. Aber der Schnee hinter dem Schuppen ist aufgebraucht.',
          frage: { q: 'Was spannt Till als Sonnendach auf?', opts: ['ein altes Laken', 'einen Regenschirm', 'eine Wolldecke'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Tausend Tropfen tropfen tapfer vom Tannenzweig.', 'Schmelzender Schnee schmatzt unter schweren Schuhen.'] }
      },
      {
        marke: '🥕',
        brief: {
          von: 'agathe',
          text: 'Am Haselstrauch hängen gelbe Kätzchen. Wenn ich an den Zweig tippe, stäubt eine gelbe Wolke heraus. Das ist Blütenstaub, fein wie Mehl. An den Knospen sitzen winzige rote Blüten. Man muss genau hinschauen, um sie zu finden. Ich entdecke jedes Jahr wieder etwas Neues.',
          frage: 'Was hast du draußen zuletzt entdeckt?',
          wahl: ['Ich habe einen schönen Stein entdeckt.', 'Ich habe eine Feder gefunden.', 'Ich habe einen Vogel beobachtet.'],
          start: 'Draußen habe ich',
          woerter: ['Stein', 'Feder', 'Blume', 'Käfer', 'Vogel', 'gefunden']
        },
        kapitel: {
          titel: 'Die Möhre fällt',
          text: 'Am nächsten Morgen ist Herr Weiß nur noch halb so groß. Ein Arm aus Reisig liegt im Gras. Dann macht es plumps. Die Möhre ist heruntergefallen. Eine Amsel hüpft heran und schaut sie neugierig an. Till setzt sich auf die Gartenbank und sagt nichts. {name} rückt ganz nah an ihn heran. So sitzen sie eine Weile. Da kommt Oma Grete über den Gartenweg. Sie sieht den kleinen Schneemann und den stillen Till. „Ach so“, sagt sie nur und setzt sich dazu. „Soll ich dir verraten, wohin Herr Weiß geht?“',
          frage: { q: 'Wer kommt über den Gartenweg?', opts: ['Opa Jakob', 'Bäuerin Hanne', 'Oma Grete'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Möhre', 'Amsel', 'Garten', 'tropft'], satz: 'Die Amsel hüpft im Garten.' }
      },
      {
        marke: '🌊',
        brief: {
          von: 'anselm',
          text: 'Das Eis an meinem Mühlrad ist getaut. Heute früh hat es laut geknackt. Dann fing das Rad an, sich zu drehen. Erst ging es langsam, dann immer schneller. Jetzt klappert die Mühle wieder, und ich kann Korn mahlen. Mir ist, als wäre ein alter Freund zurück.',
          frage: 'Worüber hast du dich heute gefreut?',
          wahl: ['Ich habe mich über die Sonne gefreut.', 'Ich habe mich über Besuch gefreut.', 'Ich habe mich über ein Spiel gefreut.'],
          start: 'Ich habe mich gefreut über',
          woerter: ['Sonne', 'Besuch', 'Spiel', 'Essen', 'Freunde', 'Post']
        },
        kapitel: {
          titel: 'Wohin der Schnee geht',
          text: '„Schnee verschwindet nicht“, sagt Oma Grete. „Er geht auf Reisen.“ Sie zeigt auf den Boden. Vom Schneemann rinnt ein dünnes Wasser durch das Gras. „Das läuft den Hang hinab bis zum Bach. Der Bach trägt es zum Fluss, und der Fluss trägt es ins Meer.“ {name} hört genau zu. „Und dann?“, fragt Till. „Dann hebt die Sonne es hoch in die Wolken. Im nächsten Winter fällt es wieder als Schnee herab.“ Till schaut dem kleinen Rinnsal nach. „Darf ich Herrn Weiß ein Stück begleiten?“ Oma Grete nickt. „Opa Jakob geht mit dir.“',
          frage: { q: 'Wohin trägt der Fluss das Wasser?', opts: ['ins Meer', 'in den Brunnen', 'in den Wald'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'agathe', anlass: 'Kräuterfrau Agathe braucht zwei Schilder für ihren Garten.', texte: ['Bitte nicht pflücken', 'Hier blüht es bald'] }
      },
      {
        marke: '⛵',
        brief: {
          von: 'emil',
          text: 'Heute bin ich in eine tiefe Pfütze getreten. Das Wasser lief mir oben in den Stiefel. Quietsch, quatsch, ging es bei jedem Schritt. Die Briefe sind zum Glück trocken geblieben. Bäuerin Hanne hat mir trockene Socken geliehen. Sie sind gelb wie Küken.',
          frage: 'Was spielst du am liebsten draußen?',
          wahl: ['Ich springe gern in Pfützen.', 'Ich spiele gern Fangen.', 'Ich baue gern Hütten aus Ästen.'],
          start: 'Draußen spiele ich gern',
          woerter: ['Pfützen', 'Fangen', 'Verstecken', 'Ball', 'Matsch', 'Hütte']
        },
        kapitel: {
          titel: 'Ein Schiff aus Rinde',
          text: 'Opa Jakob schnitzt aus einem Stück Rinde ein kleines Schiff. Als Segel steckt Till ein trockenes Blatt darauf. Dann folgen sie dem Rinnsal den Hang hinab. {name} bleibt dicht bei ihnen. Unten rauscht der Bach, voll und braun vom Schmelzwasser. Opa Jakob hält Till fest an der Hand. Er selbst setzt das Schiff auf das Wasser. Es dreht sich einmal und schwimmt dann schnell davon. „Gute Reise, Herr Weiß!“, ruft Till. Das Segel wird kleiner und kleiner. Dann ist es hinter den Weiden verschwunden. Till winkt noch lange.',
          frage: { q: 'Woraus schnitzt Opa Jakob das Schiff?', opts: ['aus Papier', 'aus Rinde', 'aus einer Nuss'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '⛄', t: 'der Schneemann' }, { e: '🦆', t: 'die Ente' }, { e: '🐿️', t: 'das Eichhörnchen' }, { e: '👴', t: 'der Opa' }, { e: '🐸', t: 'der Frosch' }, { e: '🐦', t: 'der Vogel' }],
          wo: [{ e: '🛶', t: 'im Boot' }, { e: '🌉', t: 'unter der Brücke' }, { e: '☁️', t: 'auf einer Wolke' }, { e: '🌳', t: 'unter dem Baum' }, { e: '🏡', t: 'im Garten' }, { e: '🌈', t: 'unter dem Regenbogen' }],
          ding: [{ e: '⛵', t: 'ein Schiff' }, { e: '🎩', t: 'einen Hut' }, { e: '🥕', t: 'eine Möhre' }, { e: '👢', t: 'einen Stiefel' }, { e: '☂️', t: 'einen Schirm' }, { e: '🌼', t: 'eine Blume' }] }
      },
      {
        marke: '🎩',
        brief: {
          von: 'grete',
          text: 'Heute habe ich alle Betten ans offene Fenster gehängt. Ich habe sie geschüttelt wie Frau Holle. Es hat aber nicht geschneit. Nur ein paar Federn sind in den Garten geflogen. Ein Spatz hat gleich eine davongetragen. Er denkt wohl schon an sein Nest.',
          frage: 'Wobei hilfst du zu Hause gern?',
          wahl: ['Ich helfe gern beim Kochen.', 'Ich decke gern den Tisch.', 'Ich gieße gern die Blumen.'],
          start: 'Ich helfe gern beim',
          woerter: ['Kochen', 'Backen', 'Aufräumen', 'Tischdecken', 'Gießen', 'Einkaufen']
        },
        kapitel: {
          titel: 'Was übrig bleibt',
          text: 'Zwei Tage später liegt im Garten nur noch ein kleiner Rest Schnee. Darauf liegen der alte Hut und zwei Knöpfe aus Kohle. Till hebt alles auf. Er legt die Sachen in eine Schachtel und schreibt darauf: Für Herrn Weiß. „Die bekommt er im nächsten Winter wieder“, sagt er. Da bleibt {name} stehen und schaut auf den Boden. Rings um den letzten Schnee ist die Erde aufgebrochen. Viele grüne Spitzen schieben sich hervor. Sie stehen dicht beisammen in einem Kreis. Till kniet sich hin. Was wächst denn da?',
          frage: { q: 'Wohin legt Till den Hut und die Knöpfe?', opts: ['in einen Korb', 'auf das Fensterbrett', 'in eine Schachtel'], ok: 2 }
        },
        spiel: { typ: 'theater', titel: 'Till und die Amsel', rollen: ['Till', 'Amsel'],
          zeilen: [[0, 'Guten Morgen, Amsel! Was suchst du im Gras?'], [1, 'Ich suche Würmer. Die Erde ist endlich weich.'],
            [0, 'Hast du gesehen, was hier wächst?'], [1, 'Grüne Spitzen! Ich sehe sie jeden Morgen.'],
            [0, 'Weißt du, was daraus wird?'], [1, 'Das verrate ich nicht. Hab nur Geduld.'],
            [0, 'Dann komme ich morgen wieder und schaue nach.'], [1, 'Tu das. Ich singe dir so lange etwas vor.']] }
      },
      {
        marke: '💮',
        brief: {
          von: 'jost',
          text: 'Heute war es mittags zum ersten Mal warm. Da kamen meine Bienen aus dem Kasten. Sie flogen eine kleine Runde in der Sonne. Einige saßen schon auf den Haselkätzchen. Mit gelben Höschen voll Blütenstaub kamen sie heim. Ich habe lange zugeschaut und mich gefreut.',
          frage: 'Welches kleine Tier beobachtest du gern?',
          wahl: ['Ich beobachte gern Bienen.', 'Ich schaue gern den Ameisen zu.', 'Ich mag Marienkäfer am liebsten.'],
          start: 'Ich beobachte gern',
          woerter: ['Bienen', 'Ameisen', 'Käfer', 'Schnecken', 'Vögel', 'Spinnen']
        },
        kapitel: {
          titel: 'Ein Gruß von Herrn Weiß',
          text: 'Ein paar warme Tage vergehen. Dann ruft Till durch das ganze Haus: „Kommt schnell in den Garten!“ Wo der Schneemann stand, blühen Schneeglöckchen. Sie stehen in einem runden Kranz und nicken im Wind. Ihre Blüten sind so weiß wie frischer Schnee. „Die hat Herr Weiß gegossen“, sagt Oma Grete. „Mit seinem letzten Wasser.“ Till lacht. „Dann hat er uns einen Gruß dagelassen.“ {name} schnuppert vorsichtig an einer Blüte. Eine Biene summt vorbei. Hoch über dem Garten zieht eine kleine weiße Wolke. Till winkt ihr zu.',
          frage: { q: 'Was blüht dort, wo der Schneemann stand?', opts: ['Krokusse', 'Schneeglöckchen', 'Tulpen'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Schneemann', 'Die Amsel', 'Das Schneeglöckchen', 'Oma Grete'],
          tut: ['wartet auf die Sonne', 'pfeift ein Lied', 'träumt vom Meer', 'sucht einen Hut'],
          wo: ['im Garten', 'am Zaun', 'unter dem Haselstrauch', 'hinter dem Schuppen'] }
      }
    ]
  };

  /* ---- wk_wi13: Saatkästchen am Fenster – Warten auf den Frühling ---- */
  P.wochen.wk_wi13 = {
    serie: 'Grünes für Berta',
    tage: [
      {
        marke: '🐔',
        brief: {
          von: 'agathe',
          text: 'Heute habe ich meine Samenkiste geöffnet. Darin liegen viele kleine Tüten aus Papier. In jeder schläft etwas anderes: Ringelblumen, Kamille, Dill und Bohnen. Manche Samen sind rund, manche krumm wie kleine Würmchen. Bald dürfen sie in die Erde. Dann fängt für mich das Gartenjahr an.',
          frage: 'Was würdest du gern einmal säen?',
          wahl: ['Ich möchte Sonnenblumen säen.', 'Ich würde gern Radieschen säen.', 'Ich möchte bunte Blumen säen.'],
          start: 'Ich möchte',
          woerter: ['Sonnenblumen', 'Radieschen', 'Kresse', 'Erbsen', 'Blumen', 'säen']
        },
        kapitel: {
          titel: 'Berta am Zaun',
          text: 'Auf dem Hof von Bäuerin Hanne scharren die Hühner. Der Schnee ist fast fort, doch die Erde ist noch kahl. Berta, die braune Henne mit dem weißen Fleck, steht am Zaun. Sie reckt den Hals nach einem welken Halm. „Sie sehnen sich nach etwas Grünem“, sagt Hanne. „Den ganzen Winter gab es nur Körner. Und das Gras wächst noch lange nicht.“ Till schaut auf den braunen Boden. {name} schaut auf Berta. Auf dem Heimweg denkt Till lange nach. Dann bleibt er plötzlich stehen. „Man muss doch nicht auf die Wiese warten!“',
          frage: { q: 'Wie heißt die Henne am Zaun?', opts: ['Berta', 'Emma', 'Lotte'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'hanne', anlass: 'Bäuerin Hanne braucht zwei Schilder für den Hühnerhof.', texte: ['Hier wohnen Hühner', 'Tor bitte schließen'] }
      },
      {
        marke: '🌾',
        brief: {
          von: 'jakob',
          text: 'Heute habe ich die Nistkästen sauber gemacht. Das alte Moos vom letzten Jahr kam heraus. Dann habe ich ein loses Brett wieder festgenagelt. Kaum stand ich wieder unten, kam schon eine Meise. Sie schaute zum Loch hinein und wieder heraus. Ich glaube, die Wohnung gefällt ihr.',
          frage: 'Welchen Vogel hast du schon einmal gesehen?',
          wahl: ['Ich habe eine Amsel gesehen.', 'Ich habe eine Meise gesehen.', 'Ich habe einen Specht gesehen.'],
          start: 'Ich habe',
          woerter: ['Amsel', 'Meise', 'Spatz', 'Specht', 'Taube', 'gesehen']
        },
        kapitel: {
          titel: 'Ein Kästchen und zwei Tüten',
          text: 'Till klopft bei Kräuterfrau Agathe. „Was wächst schnell und schmeckt den Hühnern?“, fragt er. Agathe holt zwei Tüten aus ihrer Samenkiste. „Weizen und Kresse“, sagt sie. „Die keimen auch am Fenster.“ Opa Jakob nagelt aus alten Brettern ein flaches Kästchen. Till füllt es mit dunkler Erde. Dann streut er die Körner hinein, dicht an dicht. {name} schaut genau zu. Zum Schluss gießt Till vorsichtig mit der kleinen Kanne. Das Kästchen kommt auf das Fensterbrett in die Sonne. „Und jetzt?“, fragt Till. „Jetzt wartest du“, sagt Opa Jakob.',
          frage: { q: 'Welche Samen holt Agathe aus der Kiste?', opts: ['Bohnen und Erbsen', 'Weizen und Kresse', 'Hafer und Mohn'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Henne', 'Der Gärtner', 'Das Samenkorn', 'Müller Anselm'],
          tut: ['gähnt laut', 'wartet auf den Regen', 'streckt sich', 'sucht die Sonne'],
          wo: ['im Saatkästchen', 'auf dem Fensterbrett', 'neben dem Regenfass', 'unter der Gießkanne'] }
      },
      {
        marke: '⏳',
        brief: {
          von: 'rosa',
          text: 'Ich drehe in diesen Tagen viele kleine Blumentöpfe. Jeder bekommt unten ein Loch, damit das Wasser ablaufen kann. Nach dem Brennen sind sie rot wie Ziegel. Ein Topf ist für dich. In seinen Rand habe ich ein kleines Blatt geritzt.',
          frage: 'Welches Muster magst du gern?',
          wahl: ['Ich mag bunte Punkte.', 'Am liebsten mag ich Streifen.', 'Mir gefallen kleine Sterne.'],
          start: 'Ich mag',
          woerter: ['Punkte', 'Streifen', 'Sterne', 'Blumen', 'Herzen', 'bunt']
        },
        kapitel: {
          titel: 'Warten ist schwer',
          text: 'Am ersten Tag sieht Till zehnmal nach dem Kästchen. Die Erde ist braun und still. Am zweiten Tag ist sie immer noch braun. „Vielleicht sind die Körner gar nicht mehr da“, sagt Till. Er streckt den Finger aus und will ein wenig graben. {name} stupst ihn an. Da steht Opa Jakob in der Tür. „Lass sie in Ruhe“, sagt er freundlich. „Unter der Erde ist viel los. Man sieht es nur nicht.“ Till zieht die Hand zurück. Er gießt noch einmal. In der Nacht träumt er von einer grünen Wiese.',
          frage: { q: 'Wovon träumt Till in der Nacht?', opts: ['von einem Fest', 'von einem großen Schiff', 'von einer grünen Wiese'], ok: 2 }
        },
        spiel: { typ: 'zunge', verse: ['Kleine Kressekörner keimen im Kasten am Küchenfenster.', 'Hundert hungrige Hühner hüpfen hinter Hannes Haus.'] }
      },
      {
        marke: '🌱',
        brief: {
          von: 'konrad',
          text: 'Heute kamen alle mit ihren Gartengeräten zu mir. Ich habe Spaten geschärft und Hacken gerichtet. Ein alter Rechen bekam drei neue Zinken. Bald wird überall gegraben und gesät. Dann soll das Werkzeug gut in der Hand liegen. Am Abend roch die ganze Schmiede nach Eisen und Erde.',
          frage: 'Mit welchem Werkzeug arbeitest du gern?',
          wahl: ['Ich arbeite gern mit der Schaufel.', 'Ich nehme gern den Hammer.', 'Ich arbeite gern mit der Schere.'],
          start: 'Ich arbeite gern mit',
          woerter: ['Schaufel', 'Hammer', 'Schere', 'Säge', 'Rechen', 'Pinsel']
        },
        kapitel: {
          titel: 'Es wird grün',
          text: 'Am dritten Morgen ruft Till laut durch das Haus. Die Erde im Kästchen hat feine Risse. Überall schauen helle Spitzen heraus. Die Kresse trägt schon winzige Blätter. Der Weizen steht da wie kleine grüne Nadeln. Till holt {name} ans Fenster. „Schau nur, unsere Wiese!“ Jeden Tag wächst sie ein Stück höher. Eines Morgens öffnet Till das Fenster einen Spalt, damit frische Luft hereinkommt. Dann läuft er zur Schule. Vom Nachbarhof flattert jemand herüber und landet auf dem Fensterbrett. Es ist Berta. Sie legt den Kopf schief und schaut herein.',
          frage: { q: 'Wie sieht der Weizen aus?', opts: ['wie grüne Nadeln', 'wie rote Fäden', 'wie weiße Kugeln'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Berta und der Hahn', rollen: ['Berta', 'Hahn'],
          zeilen: [[0, 'Hahn, ich habe etwas Grünes gesehen!'], [1, 'Etwas Grünes? Jetzt schon? Du träumst wohl.'],
            [0, 'Nein! Es steht hinter einem Fenster.'], [1, 'Hinter Glas? Da kommst du nicht heran.'],
            [0, 'Das Fenster steht aber einen Spalt offen.'], [1, 'Berta, Berta. Das gehört dir doch nicht.'],
            [0, 'Ich will ja nur einmal schauen.'], [1, 'Nur schauen? Das glaube ich dir nicht!']] }
      },
      {
        marke: '🍃',
        brief: {
          von: 'emil',
          text: 'In meiner Posttasche raschelt es heute. In vielen Briefen stecken kleine Tüten mit Samen. Sie klingen wie leise Rasseln. Opa Jakob bekommt Bohnen, Oma Grete bekommt Wicken. Ich rate bei jedem Brief, was darin steckt. Meistens liege ich richtig.',
          frage: 'Von wem bekommst du gern Post?',
          wahl: ['Ich bekomme gern Post von Oma.', 'Ich freue mich über Post von Freunden.', 'Ich mag Post von allen.'],
          start: 'Ich bekomme gern Post von',
          woerter: ['Oma', 'Opa', 'Tante', 'Onkel', 'Freunden', 'dir']
        },
        kapitel: {
          titel: 'Berta war da',
          text: 'Als Till mit {name} heimkommt, bleibt er wie angewurzelt stehen. Auf dem Fensterbrett liegt Erde. Das halbe Kästchen ist leer gezupft und zerscharrt. Mittendrin sitzt Berta und gluckst zufrieden. An ihrem Schnabel hängt noch ein grüner Halm. „Meine Wiese!“, ruft Till. Ihm steigen Tränen in die Augen. Bäuerin Hanne kommt gelaufen und nimmt Berta auf den Arm. „Ach, Berta, du Naschkatze“, sagt sie. Till wischt sich über das Gesicht. Dann muss er doch ein wenig lachen. „Es war ja für sie“, sagt er. „Aber für alle Hühner, nicht nur für eine.“',
          frage: { q: 'Was hängt an Bertas Schnabel?', opts: ['eine Feder', 'ein grüner Halm', 'ein Wurm'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Henne', 'Körner', 'Fenster', 'grün'], satz: 'Berta sitzt am Fenster.' }
      },
      {
        marke: '🛠️',
        brief: {
          von: 'ida',
          text: 'Am Webstuhl braucht man Geduld. Faden für Faden wächst das Tuch. Heute webe ich ein grünes Band, hell wie junges Gras. Ich kann den Frühling kaum erwarten. Darum webe ich ihn mir einfach schon. Vor dem Fenster übt die Amsel ihr Lied.',
          frage: 'Worauf wartest du gerade?',
          wahl: ['Ich warte auf den Frühling.', 'Ich warte auf meinen Geburtstag.', 'Ich warte auf die Ferien.'],
          start: 'Ich warte auf',
          woerter: ['Frühling', 'Geburtstag', 'Ferien', 'Besuch', 'Sommer', 'lange']
        },
        kapitel: {
          titel: 'Noch einmal von vorn',
          text: 'Die eine Hälfte vom Kästchen ist heil geblieben. In die andere streut Till neue Körner. Opa Jakob baut einen Deckel aus Leisten und Draht. „Da kommt Licht hinein, aber kein Schnabel“, sagt er. Hanne bringt noch ein zweites Kästchen vom Hof. Nun stehen zwei kleine Wiesen am Fenster. Till gießt sie jeden Morgen. {name} hält Wache auf dem Fensterbrett. Berta kommt noch zweimal und schaut durch das Gitter. Dann wartet auch sie. Nach einer Woche ist der Weizen so hoch wie Tills Hand. Es ist so weit.',
          frage: { q: 'Woraus baut Opa Jakob den Deckel?', opts: ['aus Leisten und Draht', 'aus Pappe', 'aus Stroh'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'agathe', botschaft: 'BALD WIRD ES GRÜN' }
      },
      {
        marke: '🥚',
        brief: {
          von: 'anselm',
          text: 'Heute habe ich die Mühle gefegt. Der Staub vom Winter musste hinaus. Da fand ich hinter einem Sack ein Häuflein Körner. Eine Maus hatte sich einen Vorrat angelegt. Ich habe ihn liegen lassen. Bis zum Frühling braucht sie ihn noch.',
          frage: 'Was sammelst du gern?',
          wahl: ['Ich sammle schöne Steine.', 'Ich sammle gern Federn.', 'Ich sammle bunte Bilder.'],
          start: 'Ich sammle',
          woerter: ['Steine', 'Federn', 'Bilder', 'Muscheln', 'Kastanien', 'Schatz']
        },
        kapitel: {
          titel: 'Ein Fest im Hühnerhof',
          text: 'Till trägt die beiden Kästchen hinüber auf den Hof. {name} läuft voraus. Hanne schneidet das Grün mit der Schere ab. Till streut es in weitem Bogen über den Boden. Da kommen alle Hühner gerannt, Berta allen voran. Sie picken und zupfen und gackern vor Freude. Sogar der Hahn vergisst das Krähen. Am nächsten Morgen klopft Hanne ans Fenster. In ihrer Hand liegt ein braunes Ei, noch warm. „Bertas erstes Ei nach dem langen Winter“, sagt sie. „Das ist für dich.“ Till hält es ganz vorsichtig. Draußen scheint die Sonne.',
          frage: { q: 'Was liegt in Hannes Hand?', opts: ['ein Apfel', 'ein Brief', 'ein braunes Ei'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐔', t: 'die Henne' }, { e: '🐓', t: 'der Hahn' }, { e: '👩‍🌾', t: 'die Bäuerin' }, { e: '🐭', t: 'die Maus' }, { e: '🐈', t: 'die Katze' }, { e: '🐦', t: 'die Meise' }],
          wo: [{ e: '🏡', t: 'im Garten' }, { e: '🌱', t: 'im Beet' }, { e: '🧺', t: 'im Korb' }, { e: '🌳', t: 'auf dem Baum' }, { e: '🏚️', t: 'im Schuppen' }, { e: '🚪', t: 'hinter der Tür' }],
          ding: [{ e: '🥚', t: 'ein Ei' }, { e: '🌻', t: 'eine Sonnenblume' }, { e: '👒', t: 'einen Strohhut' }, { e: '🌰', t: 'eine Nuss' }, { e: '✉️', t: 'einen Brief' }, { e: '🥄', t: 'einen Löffel' }] }
      }
    ]
  };

  /* ---- Zwischentage im Winter (Tag 7 und 8 der 13. Woche): letzte Wintertage ---- */
  P.zwischen.winter = [
    {
      marke: '🐦',
      brief: {
        von: 'hanne',
        text: 'Heute durften meine Kühe kurz auf den Hof. Sie haben die Nasen in den Wind gehoben. Es riecht schon nach nasser Erde und ein wenig nach Frühling. Die älteste Kuh hat sogar einen kleinen Sprung gemacht. Das tut sie sonst nie. Ich musste laut lachen.',
        frage: 'Was machst du im Frühling zuerst?',
        wahl: ['Ich fahre wieder mit dem Rad.', 'Ich spiele lange draußen.', 'Ich suche die ersten Blumen.'],
        start: 'Im Frühling will ich',
        woerter: ['Rad', 'fahren', 'draußen', 'spielen', 'Blumen', 'suchen']
      },
      kapitel: {
        titel: 'Das Lied auf dem Dach',
        text: 'Es ist Abend, und der Himmel ist noch hell. Till bringt mit {name} eine Kanne Milch zu Oma Grete. Da hören sie ein Lied. Es klingt wie eine kleine Flöte, mal hoch, mal tief. {name} bleibt stehen und lauscht. Ganz oben auf dem Dachfirst sitzt ein schwarzer Vogel. Sein Schnabel leuchtet gelb. „Das ist die Amsel“, sagt Oma Grete leise. „Den ganzen Winter war sie still. Heute singt sie zum ersten Mal.“ Sie stellt zwei Stühle vor die Tür. So sitzen sie da und hören zu, bis der erste Stern kommt.',
        frage: { q: 'Wo sitzt die Amsel?', opts: ['im Apfelbaum', 'auf dem Dachfirst', 'am Futterhaus'], ok: 1 }
      },
      spiel: { typ: 'diktat', woerter: ['Vogel', 'Abend', 'Lied', 'Stern'], satz: 'Der Vogel singt am Abend.' }
    },
    {
      marke: '🧤',
      brief: {
        von: 'grete',
        text: 'Heute habe ich die dicken Wintersachen gewaschen. Mützen, Schals und Handschuhe hängen an der Leine. Sie flattern im Wind wie bunte Fähnchen. Bald lege ich sie mit einem Säckchen Lavendel in die Truhe. Dort schlafen sie bis zum nächsten Winter.',
        frage: 'Was hat dir in diesem Winter am besten gefallen?',
        wahl: ['Mir hat das Schlittenfahren gefallen.', 'Am schönsten war das Schneemannbauen.', 'Ich mochte die gemütlichen Abende.'],
        start: 'Am besten gefiel mir',
        woerter: ['Schlitten', 'Schnee', 'Schneemann', 'Kerzen', 'Plätzchen', 'gemütlich']
      },
      kapitel: {
        titel: 'Die Kraniche',
        text: 'Till hilft Bäuerin Hanne am Weidezaun. Er hält die Latte, und Hanne schlägt den Nagel ein. Da klingt es hoch über ihnen wie ferne Trompeten. {name} schaut nach oben. Am Himmel zieht eine lange Reihe großer Vögel. Sie fliegen in einer Form wie ein Keil. „Die Kraniche kommen zurück“, sagt Hanne. „Den Winter über waren sie im warmen Süden.“ Till zählt, so schnell er kann. Bei vierzig hört er auf. Die Vögel rufen noch einmal und ziehen weiter nach Norden. Till schwenkt seine Mütze. „Willkommen daheim!“, ruft er.',
        frage: { q: 'Welche Vögel ziehen am Himmel?', opts: ['Schwalben', 'Störche', 'Kraniche'], ok: 2 }
      },
      spiel: { typ: 'theater', titel: 'Der Winter und der Frühling', rollen: ['Winter', 'Frühling'],
        zeilen: [[0, 'Wer klopft da so früh an meine Tür?'], [1, 'Ich bin es, der Frühling. Darf ich herein?'],
          [0, 'Schon? Ich habe doch noch Schnee im Sack.'], [1, 'Den kannst du oben auf den Bergen lassen.'],
          [0, 'Und wer passt auf meine Eiszapfen auf?'], [1, 'Die tropfen schon. Hör nur: plink, plink.'],
          [0, 'Na gut. Dann lege ich mich schlafen.'], [1, 'Schlaf gut, Winter. Bis zum nächsten Jahr!']] }
    }
  ];
})(window.L = window.L || {});
