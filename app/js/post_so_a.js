/* Lieschen – Tagespost: Sommer, Wochen 1–7 (Erdbeerzeit bis Gewitter und Regenbogen). Format: docs/TAGESPOST.md */
(function (L) {
  'use strict';
  var P = L.post = L.post || {};
  P.wochen = P.wochen || {};

  /* ================= Woche 1: Erdbeerzeit ================= */
  P.wochen.wk_so01 = {
    serie: 'Erdbeeren für das ganze Dorf',
    tage: [
      {
        marke: '🍓',
        brief: {
          von: 'gesa',
          text: 'Im Backhaus duftet es heute nach Erdbeeren. Ich habe einen hellen Tortenboden gebacken. Darauf lege ich die Beeren dicht an dicht, mit der Spitze nach oben. Obendrauf kommt ein Klecks Sahne. Das erste Stück hebe ich für dich auf.',
          frage: 'Welchen Kuchen magst du am liebsten?',
          wahl: ['Ich mag Erdbeerkuchen am liebsten.', 'Am liebsten esse ich Apfelkuchen.', 'Ich mag Kuchen mit Streuseln.'],
          start: 'Am liebsten mag ich',
          woerter: ['Kuchen', 'Erdbeeren', 'Sahne', 'Streusel', 'Apfel', 'lecker']
        },
        kapitel: {
          titel: 'Alles ist rot',
          text: 'Über Nacht hat es warm geregnet. Am Morgen scheint die Sonne auf das Erdbeerfeld. Till und {name} bleiben am Zaun stehen. Gestern war das Feld noch grün. Heute leuchtet es rot, Reihe um Reihe. Bäuerin Hanne steht mittendrin und stemmt die Hände in die Hüften. „So viele auf einmal!“, ruft sie. „Die schaffe ich nie allein.“ Sie hebt ein Blatt an. Darunter hängen sieben dicke Beeren. {name} schnuppert, denn die Luft riecht süß. „Wir helfen dir“, sagt Till. Hanne lacht. „Dann hol Körbe. Und hol alle, die zwei Hände haben!“',
          frage: { q: 'Was soll Till holen?', opts: ['Eimer', 'Körbe', 'Säcke'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Amsel', 'Die Schnecke', 'Das Huhn', 'Bäuerin Hanne'],
          tut: ['nascht', 'sucht Erdbeeren', 'zählt die Körbe', 'macht ein Schläfchen'],
          wo: ['im Erdbeerfeld', 'unter der Hecke', 'auf dem Stroh', 'hinter dem Zaun'] }
      },
      {
        marke: '🐝',
        brief: {
          von: 'jost',
          text: 'Weißt du, wer bei den Erdbeeren geholfen hat? Das waren meine Bienen. Im Mai haben sie jede weiße Blüte besucht. Nur so wird aus der Blüte eine Beere. Jetzt sitze ich am Bienenhaus und esse eine Schale voll. Ich lasse mir Zeit dabei.',
          frage: 'Welches Obst schmeckt dir am besten?',
          wahl: ['Mir schmecken Erdbeeren am besten.', 'Am liebsten esse ich Kirschen.', 'Ich mag Äpfel und Birnen.'],
          start: 'Am besten schmecken mir',
          woerter: ['Erdbeeren', 'Kirschen', 'Äpfel', 'Birnen', 'süß', 'saftig']
        },
        kapitel: {
          titel: 'Viele Hände',
          text: 'Postbote Emil hört als Erster, dass Hanne Hilfe braucht. Er erzählt es an jeder Tür. Bald kommen sie alle den Feldweg herauf. Opa Jakob bringt seinen Hocker mit. Weberin Ida trägt drei Körbe auf einmal. Sogar Emil pflückt mit, als seine Tasche leer ist. Das Stroh unter den Pflanzen piekst ein wenig an den Knien. {name} entdeckt die reifsten Beeren tief unter den Blättern. Am Abend hat Till rote Hände und einen roten Mund. Zwanzig volle Körbe stehen in Hannes kühlem Keller. Hanne zählt sie zweimal. Dann wird sie still. „Erdbeeren halten nur zwei Tage“, sagt sie. „Wer soll die alle essen?“',
          frage: { q: 'Wie viele Körbe stehen im Keller?', opts: ['zwölf', 'vierzig', 'zwanzig'], ok: 2 }
        },
        spiel: { typ: 'zunge', verse: ['Elf eifrige Enten ernten emsig Erdbeeren.', 'Kleine Kinder können keine Kirschkerne knacken.'] }
      },
      {
        marke: '🧺',
        brief: {
          von: 'emil',
          text: 'Du weißt ja, dass ich Briefmarken sammle. Heute klebte auf einem Brief eine Marke mit einer Erdbeere. Oma Grete hat sie vorsichtig für mich abgelöst. Jetzt steckt sie in meinem Album, gleich neben der Marke mit der Kirsche. Das Album ist schon halb voll.',
          frage: 'Was sammelst du gern?',
          wahl: ['Ich sammle schöne Steine.', 'Ich sammle gern Bilder von Tieren.', 'Ich sammle Muscheln und Federn.'],
          start: 'Ich sammle gern',
          woerter: ['Steine', 'Muscheln', 'Federn', 'Bilder', 'Karten', 'bunt']
        },
        kapitel: {
          titel: 'Der Stand am Weg',
          text: 'Am Morgen baut Opa Jakob einen Stand. Er legt ein breites Brett über zwei Kisten. Till stellt die Körbe darauf, einen neben den anderen. {name} wartet am Weg und schaut, wer kommt. Zuerst kommt Schmied Konrad und kauft zwei Körbe. Dann hält eine Frau mit einem Fahrrad an. Ein Wanderer nimmt eine Tüte voll mit. Mittags ist der halbe Stand leer. Till zählt die Münzen in die Blechdose. Doch im Keller stehen noch zwölf Körbe. Und auf dem Feld werden schon wieder Beeren rot. Da kommt Müllerin Gesa den Weg entlang. Sie hat eine Idee.',
          frage: { q: 'Wer kauft zuerst Erdbeeren?', opts: ['Schmied Konrad', 'Imker Jost', 'Töpferin Rosa'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'hanne', anlass: 'Bäuerin Hanne braucht zwei Schilder für ihren Erdbeerstand.', texte: ['Frische Erdbeeren', 'Ein Korb voll Sonne'] }
      },
      {
        marke: '💡',
        brief: {
          von: 'grete',
          text: 'Als ich ein kleines Mädchen war, ging ich mit meiner Mutter in den Wald. Dort wuchsen winzige Walderdbeeren. Wir haben sie auf einen langen Grashalm gefädelt, eine nach der anderen. Das sah aus wie eine rote Perlenkette. Zu Hause haben wir die Kette geteilt.',
          frage: 'Was hast du schon einmal selbst gepflückt?',
          wahl: ['Ich habe schon Äpfel gepflückt.', 'Ich habe Blumen für Mama gepflückt.', 'Ich habe Erdbeeren auf dem Feld gepflückt.'],
          start: 'Ich habe schon einmal',
          woerter: ['Äpfel', 'Blumen', 'Erdbeeren', 'Kirschen', 'gepflückt', 'Korb']
        },
        kapitel: {
          titel: 'Gesas Idee',
          text: '„Wir kochen Marmelade“, sagt Müllerin Gesa. „Im Backhaus steht mein großer Kupferkessel.“ Hanne nickt langsam. „Dann haben wir im Winter noch Erdbeeren.“ Till freut sich schon. Aber Gesa hebt die Hand. „Marmelade braucht Gläser mit Deckel. Viele Gläser.“ Hanne schaut in ihren Schrank. Dort stehen fünf Gläser, mehr nicht. Gesa findet im Backhaus noch drei. Acht Gläser für zwölf Körbe Erdbeeren! Till setzt sich auf die Stufe und denkt nach. {name} bleibt dicht neben ihm. Im Dorf gibt es viele Häuser. Und in jedem Haus gibt es einen Keller.',
          frage: { q: 'Was braucht man für die Marmelade?', opts: ['große Fässer', 'bunte Dosen', 'Gläser mit Deckel'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Erdbeere', 'Korb', 'Deckel', 'süß'], satz: 'Till sucht viele Gläser.' }
      },
      {
        marke: '🛒',
        brief: {
          von: 'till',
          text: 'Ich habe etwas entdeckt. Bei der Erdbeere sitzen die Kerne außen! Ich wollte sie zählen, mit einer Nadel als Zeiger. Bei hundert habe ich mich verzählt. Dann habe ich die Erdbeere einfach gegessen. Morgen zähle ich bei einer kleineren.',
          frage: 'Wie isst du Erdbeeren am liebsten?',
          wahl: ['Ich esse sie am liebsten mit Sahne.', 'Ich mag sie einfach so.', 'Ich esse sie gern mit Joghurt.'],
          start: 'Erdbeeren esse ich am liebsten',
          woerter: ['Sahne', 'Zucker', 'Joghurt', 'Kuchen', 'Quark', 'frisch']
        },
        kapitel: {
          titel: 'Der Wagen klirrt',
          text: 'Till zieht den Handwagen von Haus zu Haus. {name} geht voraus bis zur nächsten Tür. „Habt ihr ein leeres Glas?“, fragt Till überall. Oma Grete bringt vier Gläser aus dem Keller. Imker Jost gibt sechs Honiggläser, blank gespült. Kräuterfrau Agathe findet zwei mit blauen Deckeln. Töpferin Rosa hat keine Gläser. Aber sie schenkt drei kleine Töpfe aus Ton. So geht es weiter, Tür um Tür. Bei jedem Schritt klirrt es leise im Wagen. Vor dem Backhaus zählt Gesa nach. Vierzig Gläser und drei Töpfe! „Das reicht“, sagt sie. „Morgen früh wird gekocht.“',
          frage: { q: 'Was schenkt Töpferin Rosa?', opts: ['drei Töpfe aus Ton', 'einen langen Löffel', 'einen großen Krug'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'gesa', botschaft: 'BRING LEERE GLÄSER' }
      },
      {
        marke: '🥄',
        brief: {
          von: 'hanne',
          text: 'Morgens ist das Gras noch nass vom Tau. Ich gehe barfuß zum Hühnerstall, das kitzelt schön an den Zehen. Die Hühner warten schon an der Tür. Heute bekommen sie die weichen Erdbeeren, die keiner mehr kaufen mag. Du solltest sehen, wie sie rennen!',
          frage: 'Wo gehst du gern barfuß?',
          wahl: ['Ich gehe gern barfuß im Gras.', 'Am liebsten laufe ich barfuß im Sand.', 'Ich gehe zu Hause gern barfuß.'],
          start: 'Barfuß gehe ich gern',
          woerter: ['Gras', 'Sand', 'Wiese', 'Garten', 'warm', 'weich']
        },
        kapitel: {
          titel: 'Ein Kessel voll Sommer',
          text: 'Im Backhaus ist es heiß. Der Kupferkessel steht auf dem Herd, und Gesa rührt mit dem langen Löffel. Till und {name} bleiben am Tisch, weit weg vom heißen Kessel. Dort gibt es genug zu tun. Till zupft das Grün von den Erdbeeren. Hanne wiegt den Zucker ab. Im Kessel wallt und brodelt es. Bald riecht das halbe Dorf nach Erdbeeren. Gesa füllt Glas um Glas, und Hanne schraubt die Deckel zu. Till schreibt kleine Zettel: Erdbeere, im Juni. Am Abend stehen alle Gläser in einer langen Reihe. Sie leuchten wie rote Laternen.',
          frage: { q: 'Was schreibt Till auf die Zettel?', opts: ['Für den Winter', 'Erdbeere, im Juni', 'Von Hanne'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Am großen Kessel', rollen: ['Müllerin Gesa', 'Till'],
          zeilen: [[0, 'Till, wie viele Gläser sind schon voll?'], [1, 'Ich zähle. Zwölf, dreizehn, vierzehn!'],
            [0, 'Gut. Dann reich mir bitte das nächste Glas.'], [1, 'Hier. Darf ich einmal den Löffel ablecken?'],
            [0, 'Warte, bis er kalt ist. Jetzt ist er heiß.'], [1, 'Ich puste. Eins, zwei, drei. Hm, süß!'],
            [0, 'Na, schmeckt es nach Sommer?'], [1, 'Es schmeckt nach dem ganzen Juni!']] }
      },
      {
        marke: '🍞',
        brief: {
          von: 'agathe',
          text: 'Der Holunder blüht, und der ganze Garten duftet danach. Ich habe die weißen Dolden geschnitten und in Wasser mit Zitrone gelegt. Morgen koche ich daraus Sirup. Ein Löffel davon im Glas schmeckt wie ein Sommertag. Den Duft trage ich noch am Abend an den Händen.',
          frage: 'Was riechst du besonders gern?',
          wahl: ['Ich rieche gern frisches Brot.', 'Ich mag den Duft von Blumen.', 'Ich rieche gern frisch gemähtes Gras.'],
          start: 'Besonders gern rieche ich',
          woerter: ['Blumen', 'Brot', 'Gras', 'Regen', 'Kuchen', 'frisch']
        },
        kapitel: {
          titel: 'Ein Glas vor jeder Tür',
          text: 'Früh am Morgen zieht Till wieder den Handwagen. Diesmal klirrt es nicht, denn die Gläser sind voll. Vor jede Tür stellt er ein Glas Marmelade. Oma Grete bekommt eins und Imker Jost auch. Töpferin Rosa bekommt ihren Topf zurück, bis zum Rand gefüllt. {name} geht voraus und wartet an jeder Schwelle. Bald gehen die Türen auf. „Danke!“, ruft es von überall. Hanne stellt zehn Gläser in ihren Keller. „Für den Winter“, sagt sie. Dann schneidet Gesa ein warmes Brot an. Alle sitzen auf der Bank vor dem Backhaus. Und das Brot schmeckt nach Sommer.',
          frage: { q: 'Wie viele Gläser stellt Hanne in ihren Keller?', opts: ['zwei', 'fünf', 'zehn'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐦', t: 'die Amsel' }, { e: '👩‍🌾', t: 'die Bäuerin' }, { e: '🐌', t: 'die Schnecke' }, { e: '👦', t: 'der Junge' }, { e: '🐔', t: 'das Huhn' }, { e: '🐭', t: 'die Maus' }],
          wo: [{ e: '🍓', t: 'im Erdbeerfeld' }, { e: '🏠', t: 'im Keller' }, { e: '🌳', t: 'unter dem Baum' }, { e: '🚪', t: 'vor der Tür' }, { e: '🌿', t: 'in der Hecke' }, { e: '🏡', t: 'im Garten' }],
          ding: [{ e: '🍰', t: 'einen Kuchen' }, { e: '🥄', t: 'einen Löffel' }, { e: '🧺', t: 'einen Korb' }, { e: '👒', t: 'einen Hut' }, { e: '🍯', t: 'ein Glas Honig' }, { e: '🔔', t: 'eine Glocke' }] }
      }
    ]
  };

  /* ================= Woche 2: Heuernte auf der Wiese ================= */
  P.wochen.wk_so02 = {
    serie: 'Wo steckt Berta?',
    tage: [
      {
        marke: '🐔',
        brief: {
          von: 'jakob',
          text: 'Als ich ein Junge war, wurde das Gras mit der Sense gemäht. Am Abend klopfte mein Vater die Schneide wieder scharf. Das nennt man dengeln. Ping, ping, ping klang es durch das ganze Dorf. Wenn ich heute einen Hammer höre, denke ich daran.',
          frage: 'Welches Geräusch hörst du gern?',
          wahl: ['Ich höre gern den Regen am Fenster.', 'Ich mag es, wenn Vögel singen.', 'Ich höre gern Musik.'],
          start: 'Ich höre gern',
          woerter: ['Regen', 'Vögel', 'Musik', 'Glocken', 'Wind', 'leise']
        },
        kapitel: {
          titel: 'Eine Henne fehlt',
          text: 'Die Heuernte hat begonnen. Den ganzen Tag hört man die Sensen auf der Wiese. Am Abend lockt Bäuerin Hanne ihre Hühner in den Stall. Till und {name} zählen mit. Zehn, elf, und dann kommt keine mehr. „Berta fehlt wieder“, sagt Hanne. „Die braune Henne mit dem weißen Fleck.“ Seit bald drei Wochen geht das so. Morgens kommt Berta kurz zum Fressen. Dann ist sie wieder fort. „Wo schläft sie nur?“, fragt Till. Hanne hebt die Schultern. „Das weiß nur Berta.“ {name} schaut lange über den stillen Hof.',
          frage: { q: 'Wie heißt die Henne, die fehlt?', opts: ['Lotte', 'Berta', 'Minna'], ok: 1 }
        },
        spiel: { typ: 'geheim', von: 'hanne', botschaft: 'WO IST BERTA' }
      },
      {
        marke: '🌾',
        brief: {
          von: 'konrad',
          text: 'Vor der Heuernte ist in der Schmiede viel los. Alle bringen mir ihre Heugabeln. Hier ist ein Zinken krumm, dort wackelt ein Stiel. Ich mache das Eisen heiß und klopfe es gerade. Dann kann die Arbeit auf der Wiese beginnen. Ich helfe gern, wo ich kann.',
          frage: 'Wobei hilfst du gern mit?',
          wahl: ['Ich helfe gern beim Kochen.', 'Ich helfe gern im Garten.', 'Ich decke gern den Tisch.'],
          start: 'Ich helfe gern',
          woerter: ['beim', 'Kochen', 'Backen', 'Garten', 'Tisch', 'Tiere']
        },
        kapitel: {
          titel: 'Berta hat es eilig',
          text: 'Am Morgen warten Till und {name} hinter dem Holzstoß. Hanne streut Körner in den Hof. Da kommt Berta um die Ecke gerannt. Sie pickt hastig und trinkt drei Schlucke Wasser. Dann schüttelt sie sich und läuft los. Till und {name} gehen leise hinterher. Berta huscht am Brunnen vorbei und an der Scheune entlang. Dort bleibt sie stehen. Sie schaut nach links und nach rechts. Dann schlüpft sie durch eine Lücke zwischen zwei Brettern. Weg ist sie! An der Lücke hängt eine kleine braune Feder. Da ruft Hanne über den Hof: „Das Heu ist trocken! Alle auf die Wiese!“',
          frage: { q: 'Was hängt an der Lücke?', opts: ['ein Wollfaden', 'ein Strohhalm', 'eine braune Feder'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐔', t: 'die Henne' }, { e: '🐴', t: 'das Pferd' }, { e: '🐈', t: 'die Katze' }, { e: '👨‍🌾', t: 'der Bauer' }, { e: '🐭', t: 'die Maus' }, { e: '🐕', t: 'der Hund' }],
          wo: [{ e: '🏚️', t: 'in der Scheune' }, { e: '🌾', t: 'auf der Wiese' }, { e: '🌳', t: 'unter der Linde' }, { e: '🏠', t: 'im Stall' }, { e: '⛰️', t: 'auf dem Hügel' }, { e: '🚪', t: 'hinter dem Tor' }],
          ding: [{ e: '🥚', t: 'ein Ei' }, { e: '🧺', t: 'einen Korb' }, { e: '👒', t: 'einen Strohhut' }, { e: '🔑', t: 'einen Schlüssel' }, { e: '🍀', t: 'ein Kleeblatt' }, { e: '🥛', t: 'ein Glas Milch' }] }
      },
      {
        marke: '🐴',
        brief: {
          von: 'ida',
          text: 'Heute habe ich Wolle gefärbt, mit Blättern von der Birke. Die Blätter kochen lange im großen Topf. Dann lege ich die weiße Wolle hinein. Sie wird gelb wie das Heu auf der Wiese. Jetzt hängt sie zum Trocknen im Wind.',
          frage: 'Was hast du schon einmal gefärbt oder bemalt?',
          wahl: ['Ich habe Ostereier gefärbt.', 'Ich habe Steine bunt bemalt.', 'Ich habe ein Tuch bemalt.'],
          start: 'Ich habe einmal',
          woerter: ['Ostereier', 'Steine', 'Papier', 'Tuch', 'bemalt', 'bunt']
        },
        kapitel: {
          titel: 'Heu, so viel Heu',
          text: 'Den ganzen Tag wird Heu gemacht. Alle rechen das trockene Gras zu langen Wällen. Opa Jakob und Hanne gabeln es auf den Wagen. Bruno, das braune Pferd, zieht Fuhre um Fuhre zur Scheune. Till darf oben auf dem Heu sitzen, dicht neben Hanne. Es kratzt ein wenig und riecht wie der ganze Sommer. In der Scheune wird abgeladen. Staub tanzt im Licht. Da bleibt {name} plötzlich stehen und lauscht. Aus der hintersten Ecke kommt ein leiser Ton. Gluck, macht es. Und noch einmal: gluck. Till legt den Finger an die Lippen.',
          frage: { q: 'Wer zieht den Heuwagen?', opts: ['Bruno, das Pferd', 'zwei Ochsen', 'ein grauer Esel'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Hinter Hermann Hannes Haus hängen hundert Hemden raus.', 'Heute holen hundert Helfer herrlich duftendes Heu heim.'] }
      },
      {
        marke: '🥚',
        brief: {
          von: 'emil',
          text: 'Mein Weg führt heute über die gemähte Wiese. Es duftet so gut, dass ich eine Pause mache. Ich lege mich ins Heu und schaue in die Wolken. Eine sieht aus wie ein Schaf, eine andere wie ein Schiff. Dann muss ich weiter, die Briefe warten.',
          frage: 'Was hast du schon einmal in den Wolken gesehen?',
          wahl: ['Ich habe einen Drachen gesehen.', 'Eine Wolke sah aus wie ein Hase.', 'Ich habe ein Schiff gesehen.'],
          start: 'In den Wolken sehe ich',
          woerter: ['Drachen', 'Hase', 'Schiff', 'Schaf', 'Berg', 'Riese']
        },
        kapitel: {
          titel: 'In der alten Krippe',
          text: 'Till und {name} gehen leise in die hinterste Ecke. Dort steht eine alte Futterkrippe, halb voll mit Heu vom letzten Jahr. Mittendrin sitzt Berta. Sie hat sich ganz breit gemacht. Ihre Federn sind aufgeplustert, und ihre Augen blinzeln. Sie rührt sich nicht. Till holt Hanne. Die Bäuerin schaut nur kurz und lächelt. „Sie brütet“, flüstert sie. „Unter ihr liegen Eier. Drei Wochen lang hält eine Henne sie warm.“ Till rechnet nach. „Dann ist es ja bald so weit!“ Hanne nickt. Aber dann schaut sie zum Tor und seufzt. Draußen wartet der letzte, hohe Heuwagen.',
          frage: { q: 'Wo sitzt Berta?', opts: ['in einem Korb', 'in der alten Futterkrippe', 'auf einem Balken'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Berta brütet', rollen: ['Till', 'Bäuerin Hanne'],
          zeilen: [[0, 'Hanne, komm schnell! Ich habe Berta gefunden.'], [1, 'Wo denn? Ich suche sie seit Wochen.'],
            [0, 'In der alten Krippe. Sie sitzt ganz still.'], [1, 'Dann brütet sie. Siehst du die Eier?'],
            [0, 'Nein. Sie hat sich ganz breit gemacht.'], [1, 'So hält sie jedes Ei schön warm.'],
            [0, 'Darf ich sie einmal streicheln?'], [1, 'Lieber nicht. Wir lassen ihr die Ruhe.']] }
      },
      {
        marke: '🔨',
        brief: {
          von: 'gesa',
          text: 'Heuen macht hungrig. Darum backe ich heute drei große Bleche Streuselkuchen. Am Mittag trage ich den Korb hinaus auf die Wiese. Dann sitzen alle im Schatten der Linde und essen. Dazu gibt es kalten Tee aus der Kanne. So ein Picknick schmeckt besser als jedes Festessen.',
          frage: 'Was nimmst du gern zu einem Picknick mit?',
          wahl: ['Ich nehme gern Brote und Äpfel mit.', 'Ich packe Kuchen und Saft ein.', 'Ich nehme eine Decke und Kekse mit.'],
          start: 'Zum Picknick nehme ich',
          woerter: ['Brot', 'Äpfel', 'Kuchen', 'Saft', 'Decke', 'Kekse']
        },
        kapitel: {
          titel: 'Eine Ecke bleibt frei',
          text: 'Das letzte Heu soll genau in Bertas Ecke. Sonst ist die Scheune voll bis unter das Dach. „Berta bleibt, wo sie ist“, sagt Hanne. Aber wohin mit dem Heu? Opa Jakob kratzt sich am Kopf. Dann holt er vier Bretter und seinen Hammer. Till hält die Bretter fest, und Opa Jakob nagelt. Bald steht eine kleine Wand vor der Krippe. Dahinter bleibt es still und dämmrig. Das Heu türmen sie davor, hoch bis zum Balken. Nur ein schmaler Gang bleibt frei. Till stellt Berta eine Schale Wasser hin. {name} bleibt daneben und wacht. Jetzt heißt es warten.',
          frage: { q: 'Was baut Opa Jakob vor die Krippe?', opts: ['einen Zaun aus Draht', 'ein Dach aus Stroh', 'eine kleine Wand'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'till', anlass: 'Till braucht zwei Schilder für die Bretterwand in der Scheune.', texte: ['Bitte leise sein', 'Hier brütet Berta'] }
      },
      {
        marke: '🐣',
        brief: {
          von: 'till',
          text: 'Heute habe ich beim Heuen geholfen. Danach lag ich im Gras und hatte überall Halme. Im Haar, im Hemd und sogar in den Socken! Heu kitzelt nämlich. Ich musste so lachen, dass ich Schluckauf bekam. Hanne hat mir ein Glas Buttermilch gebracht.',
          frage: 'Was bringt dich zum Lachen?',
          wahl: ['Ich lache, wenn mich jemand kitzelt.', 'Ich lache über lustige Geschichten.', 'Ich lache gern mit meinen Freunden.'],
          start: 'Ich muss lachen, wenn',
          woerter: ['kitzelt', 'lustig', 'Witz', 'Freunde', 'Quatsch', 'spielen']
        },
        kapitel: {
          titel: 'Ein feines Piep',
          text: 'Jeden Morgen schaut Till nach Berta. Er bringt frisches Wasser und eine Handvoll Körner. Berta sitzt da wie ein brauner Berg. Heute ist etwas anders. Berta gluckt leise vor sich hin, als würde sie erzählen. {name} hebt den Kopf und lauscht. Da antwortet es unter den Federn. Piep, macht es, ganz fein. Till steht still wie ein Pfosten. Unter Bertas Flügel schiebt sich etwas Kleines hervor. Es ist gelb und flaumig und hat einen winzigen Schnabel. Dann piept es noch an einer anderen Stelle. Till läuft los. „Hanne!“, ruft er. „Hanne, sie sind da!“',
          frage: { q: 'Welche Farbe hat das Kleine?', opts: ['gelb', 'schwarz', 'grau'], ok: 0 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Henne', 'Das Küken', 'Der Hahn', 'Opa Jakob'],
          tut: ['schläft', 'sucht ein Korn', 'gähnt laut', 'wartet auf den Abend'],
          wo: ['im Heu', 'in der Scheune', 'auf dem Wagen', 'hinter dem Brunnen'] }
      },
      {
        marke: '🐥',
        brief: {
          von: 'hanne',
          text: 'Das Heu ist eingefahren. Es reicht für meine Kühe den ganzen Winter. Heute Abend tun mir die Arme weh. Aber es ist ein gutes Gefühl. Ich sitze auf der Bank und schaue über die leere Wiese. Dort wächst schon wieder neues Gras.',
          frage: 'Worüber hast du dich zuletzt gefreut?',
          wahl: ['Ich habe mich über Besuch gefreut.', 'Ich habe mich über ein Geschenk gefreut.', 'Ich habe mich über die Sonne gefreut.'],
          start: 'Ich habe mich gefreut über',
          woerter: ['Besuch', 'Geschenk', 'Sonne', 'Ferien', 'Spiel', 'Freunde']
        },
        kapitel: {
          titel: 'Berta führt ihre Küken aus',
          text: 'Zwei Tage später steht das Scheunentor weit offen. Die Sonne scheint auf den Hof. Da tritt Berta heraus, Schritt für Schritt. Hinter ihr kullern sieben Küken über die Schwelle. Sie sind rund und weich wie kleine Wollknäuel. Berta gluckt, und alle sieben folgen ihr. Opa Jakob nimmt die Mütze ab. Hanne stellt den Eimer hin. Niemand sagt ein Wort. Berta zeigt den Küken die Körner und das Wasser. {name} schaut zu und freut sich still. Am Abend zählt Hanne wieder ihre Hühner. „Zehn, elf, zwölf“, sagt sie. „Und sieben dazu!“ Till lacht. Heute fehlt keine.',
          frage: { q: 'Wie viele Küken hat Berta?', opts: ['fünf', 'sieben', 'neun'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Henne', 'Küken', 'Scheune', 'Heu'], satz: 'Berta hat sieben Küken.' }
      }
    ]
  };

  /* ================= Woche 3: Glühwürmchen und Sommernacht ================= */
  P.wochen.wk_so03 = {
    serie: 'Lichter für Oma Grete',
    tage: [
      {
        marke: '🌙',
        brief: {
          von: 'agathe',
          text: 'Am Abend duftet mein Garten am stärksten. Das Geißblatt öffnet seine Blüten erst, wenn es dämmert. Dann kommen die Nachtfalter. Sie haben einen langen Rüssel und trinken im Flug. Ich sitze ganz still und schaue ihnen zu. So leise ist sonst kein Besuch.',
          frage: 'Welches Tier würdest du gern einmal bei Nacht sehen?',
          wahl: ['Ich würde gern eine Eule sehen.', 'Ich möchte einen Igel sehen.', 'Ich würde gern einen Fuchs sehen.'],
          start: 'Bei Nacht möchte ich',
          woerter: ['Eule', 'Igel', 'Fuchs', 'Fledermaus', 'sehen', 'leise']
        },
        kapitel: {
          titel: 'Oma Grete erinnert sich',
          text: 'Es ist ein warmer Abend. Oma Grete sitzt auf der Bank vor ihrem Haus und strickt. Till und {name} kommen dazu. „Als ich klein war“, sagt Oma Grete, „leuchtete im Juni die ganze Hecke. Lauter kleine grüne Lichter, wie Sterne im Gras.“ Till staunt. „Waren das Glühwürmchen?“ Oma Grete nickt. „Ich habe sie lange nicht mehr gesehen. Bis zur Hecke tragen mich meine Beine abends nicht mehr.“ Sie schaut über die Wiese. „Ob es sie noch gibt?“ Till sagt nichts. Aber er weiß schon, was er herausfinden will.',
          frage: { q: 'Was leuchtete früher in der Hecke?', opts: ['Glühwürmchen', 'Laternen', 'Kerzen'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Der Mondschein schien schon schön.', 'Glühwürmchen glimmen grün im glatten Gras.'] }
      },
      {
        marke: '🏮',
        brief: {
          von: 'jost',
          text: 'Am Abend setze ich mich vor das Bienenhaus. Die letzten Bienen kommen heim, schwer beladen. Drinnen summt es tief und gleichmäßig. Die Bienen fächeln mit den Flügeln frische Luft in den Stock. Es klingt, als würde das ganze Haus leise atmen. Dabei werde ich selbst ganz ruhig.',
          frage: 'Was hörst du, wenn du abends im Bett liegst?',
          wahl: ['Ich höre den Wind am Fenster.', 'Ich höre leise Stimmen im Haus.', 'Ich höre die Uhr ticken.'],
          start: 'Abends höre ich',
          woerter: ['Wind', 'Stimmen', 'Uhr', 'Regen', 'Autos', 'leise']
        },
        kapitel: {
          titel: 'Mit der Laterne zur Hecke',
          text: 'Till erzählt Opa Jakob von den Lichtern. „Da müssen wir spät hinaus“, sagt Opa Jakob. „Im Juni wird es lange nicht dunkel.“ Am Abend zündet er die Laterne an. Zu dritt gehen sie den Wiesenweg entlang, Till, Opa Jakob und {name}. Die Laterne malt einen hellen Kreis auf den Weg. An der Hecke bleiben sie stehen und warten. Eine Grille zirpt. Weit weg ruft ein Kauz. Aber in der Hecke ist alles schwarz. Kein einziges Licht ist zu sehen. Till lässt die Schultern hängen. „Vielleicht gibt es keine mehr“, sagt er leise.',
          frage: { q: 'Was zirpt an der Hecke?', opts: ['ein Frosch', 'eine Grille', 'eine Maus'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Hecke', 'Laterne', 'Licht', 'Abend'], satz: 'Wir warten an der Hecke.' }
      },
      {
        marke: '⭐',
        brief: {
          von: 'emil',
          text: 'In diesen Tagen wird es kaum dunkel. Ich trage die letzten Briefe aus und brauche keine Lampe. Um zehn Uhr ist der Himmel noch hell. Über dem Weg huschen die Fledermäuse und fangen Mücken. Ich bleibe stehen und zähle sie. Weiter als sieben komme ich nie.',
          frage: 'Was machst du gern an einem langen Sommerabend?',
          wahl: ['Ich spiele noch lange draußen.', 'Ich fahre gern mit dem Rad.', 'Ich sitze gern auf der Bank.'],
          start: 'An Sommerabenden mag ich',
          woerter: ['draußen', 'spielen', 'Rad', 'Garten', 'Ball', 'lange']
        },
        kapitel: {
          titel: 'Das Licht muss aus',
          text: 'Am nächsten Abend gehen sie noch einmal los. Vor der Hecke bleibt Opa Jakob stehen. „Vielleicht ist unsere Laterne zu hell“, sagt er. Er bläst das Licht aus. Zuerst sieht Till gar nichts. {name} bleibt dicht bei ihm. Dann gewöhnen sich die Augen an die Nacht. Der Weg schimmert hell, und über ihnen stehen die Sterne. „Da!“, flüstert Till. Im Gras glimmt ein grüner Punkt. Daneben geht noch einer an. Ein drittes Licht schwebt langsam über die Hecke. Till zählt bis zwölf, dann gibt er auf. Es sind zu viele. „Es gibt sie noch“, sagt er.',
          frage: { q: 'Was macht Opa Jakob mit dem Licht der Laterne?', opts: ['Er hängt es auf.', 'Er gibt es Till.', 'Er bläst es aus.'], ok: 2 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Eule', 'Der Igel', 'Das Glühwürmchen', 'Oma Grete'],
          tut: ['wacht', 'summt ein Lied', 'zählt die Sterne', 'sucht den Mond'],
          wo: ['in der Hecke', 'auf der Wiese', 'unter der Linde', 'am Gartenzaun'] }
      },
      {
        marke: '🌿',
        brief: {
          von: 'rosa',
          text: 'Ich habe eine Laterne aus Ton geformt. Solange der Ton weich ist, steche ich kleine Sterne hinein. Dann muss sie trocknen und in den Brennofen. Wenn später ein Licht darin steht, tanzen Sterne an der Wand. Ich freue mich schon auf den ersten Abend mit ihr.',
          frage: 'Was würdest du gern aus Ton formen?',
          wahl: ['Ich würde gern eine Schale formen.', 'Ich möchte ein kleines Tier formen.', 'Ich würde eine Tasse machen.'],
          start: 'Aus Ton würde ich',
          woerter: ['Schale', 'Tasse', 'Tier', 'Vogel', 'formen', 'Haus']
        },
        kapitel: {
          titel: 'Zu weit für Oma Grete',
          text: 'Gleich am Morgen läuft Till zu Oma Grete. „Es gibt sie noch!“, ruft er. „Die ganze Hecke leuchtet!“ Oma Gretes Augen werden groß. Dann schaut sie auf ihre Füße. „Ach, Till. Der Weg ist so weit. Und im Dunkeln stolpere ich leicht.“ Sie nimmt das Strickzeug wieder auf. Till geht langsam nach Hause. {name} geht still neben ihm her. Tragen kann er Oma Grete nicht. Und die Hecke kann nicht zu ihr kommen. Vor Opa Jakobs Schuppen bleibt Till stehen. Dort steht der alte Handwagen mit den vier Holzrädern. Till schaut ihn lange an.',
          frage: { q: 'Was steht vor Opa Jakobs Schuppen?', opts: ['eine Schubkarre', 'der alte Handwagen', 'ein Fahrrad'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'rosa', anlass: 'Töpferin Rosa braucht zwei Schilder für ihre Laternen.', texte: ['Laternen aus Ton', 'Sterne für die Nacht'] }
      },
      {
        marke: '🌧️',
        brief: {
          von: 'ida',
          text: 'Ich webe eine Decke, so blau wie die Sommernacht. Die Wolle habe ich mit Pflanzen gefärbt. Hier und da webe ich einen hellen Faden ein. Das sind die Sterne. Wer sich damit zudeckt, schläft unter dem Himmel. So stelle ich es mir vor.',
          frage: 'Wie sieht deine liebste Decke aus?',
          wahl: ['Meine Decke ist blau und weich.', 'Auf meiner Decke sind Sterne.', 'Meine Decke ist bunt gestreift.'],
          start: 'Meine liebste Decke ist',
          woerter: ['blau', 'weich', 'bunt', 'Sterne', 'warm', 'kuschelig']
        },
        kapitel: {
          titel: 'Ein Wagen wie ein Thron',
          text: '„Der Handwagen? Für Oma Grete?“ Opa Jakob lacht und nickt. Zusammen ziehen sie den Wagen ins Licht. Opa Jakob ölt die Räder, bis keines mehr quietscht. Weberin Ida bringt zwei dicke Kissen und eine weiche Decke. Till probiert den Sitz selbst aus. {name} darf auch einmal mitfahren. Der Wagen rollt ruhig über den Wiesenweg. Nun fehlt nur noch ein warmer Abend. Doch am Nachmittag ziehen Wolken auf. Es regnet bis in die Nacht. „Bei Regen bleiben sie versteckt“, sagt Opa Jakob. Till steht am Fenster und schaut den Tropfen zu. Morgen, denkt er. Morgen bestimmt.',
          frage: { q: 'Was bringt Weberin Ida?', opts: ['Kissen und eine Decke', 'einen Korb mit Brot', 'einen warmen Mantel'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Ein Lied, das man sehen kann', rollen: ['Oma Grete', 'Till'],
          zeilen: [[0, 'Till, weißt du, wie wir die Lichter nannten?'], [1, 'Nein. Sag es mir, Oma Grete.'],
            [0, 'Johanniswürmchen. Weil sie um Johanni leuchten.'], [1, 'Und warum leuchten sie überhaupt?'],
            [0, 'Sie rufen einander. Nur eben ohne Ton.'], [1, 'Dann ist ihr Licht wie ein Lied?'],
            [0, 'Ja. Ein Lied, das man sehen kann.'], [1, 'Das will ich mir merken.']] }
      },
      {
        marke: '🦇',
        brief: {
          von: 'konrad',
          text: 'Am Abend lösche ich die Glut in der Esse. Dann ist es in der Schmiede ganz still. Ich setze mich auf die Bank vor der Tür. Die Grillen zirpen, und der erste Stern geht auf. Nach einem Tag am Feuer tut die kühle Luft gut. Das ist meine liebste Stunde.',
          frage: 'Wo ruhst du dich am liebsten aus?',
          wahl: ['Ich ruhe mich gern auf dem Sofa aus.', 'Am liebsten liege ich in meinem Bett.', 'Ich sitze gern unter einem Baum.'],
          start: 'Ich ruhe mich gern aus',
          woerter: ['Sofa', 'Bett', 'Baum', 'Garten', 'Kissen', 'ruhig']
        },
        kapitel: {
          titel: 'Die Fahrt in den Abend',
          text: 'Der nächste Abend ist warm und still. Oma Grete sitzt im Handwagen zwischen den Kissen. Sie hat ihr schönstes Tuch umgelegt. Opa Jakob zieht, und Till schiebt. {name} geht voraus und zeigt den Weg. Der Himmel wird erst rosa, dann blau wie Tinte. Fledermäuse huschen über die Wiese. Es duftet nach Heu und Holunder. An der Hecke hält der Wagen an. Sie warten ohne Laterne. Lange bleibt alles schwarz. Oma Grete faltet die Hände im Schoß. „Vielleicht schlafen sie heute“, flüstert sie. Till drückt die Daumen, so fest er kann.',
          frage: { q: 'Wonach duftet es am Abend?', opts: ['nach Rosen und Regen', 'nach frischem Brot', 'nach Heu und Holunder'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'jakob', botschaft: 'LICHT AUS UND WARTEN' }
      },
      {
        marke: '✨',
        brief: {
          von: 'hanne',
          text: 'In warmen Nächten bleiben meine Kühe draußen auf der Weide. Vom Bett aus höre ich sie rupfen und schnaufen. Manchmal klingt eine Glocke. Am Morgen ist ihr Fell feucht vom Tau. Ich glaube, sie schlafen gern unter den Sternen. Ich würde es auch gern einmal tun.',
          frage: 'Wo würdest du gern einmal übernachten?',
          wahl: ['Ich würde gern im Zelt schlafen.', 'Ich möchte einmal im Heu schlafen.', 'Ich würde gern im Baumhaus schlafen.'],
          start: 'Ich würde gern einmal',
          woerter: ['Zelt', 'Heu', 'Baumhaus', 'Garten', 'schlafen', 'Oma']
        },
        kapitel: {
          titel: 'Die Hecke leuchtet',
          text: 'Da geht im Gras ein Licht an. Es ist klein und grün. Gleich daneben leuchtet ein zweites auf. Dann funkelt es überall, unten im Gras und oben in den Zweigen. Einige Lichter schweben durch die Luft wie langsame Sterne. Oma Grete sagt lange nichts. Sie hält Tills Hand ganz fest. „Genau wie damals“, flüstert sie endlich. Ein Licht schwebt heran und ruht sich auf der Decke aus. Es glimmt eine Weile, dann fliegt es weiter. {name} schaut ihm nach. Auf dem Heimweg summt Oma Grete ein altes Lied. Und über der Wiese tanzen die Lichter noch lange.',
          frage: { q: 'Wo ruht sich ein Licht aus?', opts: ['auf Tills Mütze', 'auf der Decke', 'auf dem Wagenrad'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🦉', t: 'die Eule' }, { e: '🦔', t: 'der Igel' }, { e: '🦇', t: 'die Fledermaus' }, { e: '👵', t: 'die Oma' }, { e: '🐸', t: 'der Frosch' }, { e: '🦊', t: 'der Fuchs' }],
          wo: [{ e: '🌙', t: 'unter dem Mond' }, { e: '🌳', t: 'am alten Baum' }, { e: '🌿', t: 'in der Hecke' }, { e: '⛺', t: 'im Zelt' }, { e: '🏡', t: 'im Garten' }, { e: '🌾', t: 'auf der Wiese' }],
          ding: [{ e: '🏮', t: 'eine Laterne' }, { e: '⭐', t: 'einen Stern' }, { e: '🧶', t: 'ein Wollknäuel' }, { e: '🧦', t: 'eine Socke' }, { e: '🎵', t: 'ein Lied' }, { e: '🔦', t: 'eine Taschenlampe' }] }
      }
    ]
  };

  /* ================= Woche 4: Johanni – Johannifeuer und Blumenkranz (Tag 2 ist Johanni) ================= */
  P.wochen.wk_so04 = {
    serie: 'Der Kranz, der bleibt',
    tage: [
      {
        marke: '🌼',
        brief: {
          von: 'ida',
          text: 'Für das Johannifest webe ich bunte Bänder. Rot, gelb und blau flattern sie schon an meiner Leine. Jedes Kind im Dorf bekommt eines für seinen Kranz. Gestern hat eine Amsel versucht, ein Band zu stibitzen. Vielleicht wollte sie auch ein Fest feiern.',
          frage: 'Welche Blumen würdest du in einen Kranz binden?',
          wahl: ['Ich nehme Gänseblümchen und Klee.', 'Ich würde Rosen nehmen.', 'Ich nehme alle bunten Blumen.'],
          start: 'In meinen Kranz binde ich',
          woerter: ['Gänseblümchen', 'Klee', 'Rosen', 'Margeriten', 'Gräser', 'bunt']
        },
        kapitel: {
          titel: 'Sieben Blumen',
          text: 'Oma Grete sitzt im Garten und bindet einen Kranz. „Bald ist Johanni“, sagt sie. „Da trägt jeder einen Kranz aus sieben Blumen.“ Till will auch einen haben. Mit {name} geht er über die Wiese. Er pflückt eine Margerite und roten Klee. Am Feldrand findet er eine blaue Kornblume. Dann kommen Schafgarbe, Glockenblume und Kamille dazu. Till zählt nach. Das sind erst sechs. Da winkt Kräuterfrau Agathe über den Gartenzaun. Sie reicht ihm einen gelben Zweig. „Johanniskraut“, sagt sie. „Das darf im Kranz nicht fehlen.“ Jetzt sind es sieben. Till setzt sich ins Gras und fängt an.',
          frage: { q: 'Wie viele Blumen gehören in den Kranz?', opts: ['drei', 'sieben', 'zwölf'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '👧', t: 'das Mädchen' }, { e: '🦋', t: 'der Schmetterling' }, { e: '🐝', t: 'die Biene' }, { e: '👵', t: 'die Oma' }, { e: '🐑', t: 'das Schaf' }, { e: '🐞', t: 'der Marienkäfer' }],
          wo: [{ e: '🌼', t: 'auf der Blumenwiese' }, { e: '⛰️', t: 'auf dem Hügel' }, { e: '🌹', t: 'unter dem Rosenbogen' }, { e: '🏡', t: 'im Garten' }, { e: '🌳', t: 'unter der Linde' }, { e: '🚪', t: 'vor der Tür' }],
          ding: [{ e: '💐', t: 'einen Blumenstrauß' }, { e: '🎀', t: 'ein rotes Band' }, { e: '👒', t: 'einen Hut' }, { e: '🧺', t: 'einen Korb' }, { e: '🌻', t: 'eine Sonnenblume' }, { e: '🎵', t: 'ein Lied' }] }
      },
      {
        marke: '🧵',
        brief: {
          von: 'jost',
          text: 'Die Linde blüht. Der ganze Baum summt, so viele Bienen sitzen in den Blüten. Ich stelle mich darunter und schließe die Augen. Es klingt wie eine große, tiefe Orgel. Aus den Lindenblüten wird ein heller, feiner Honig. Den ersten Löffel bekommst du.',
          frage: 'Welchen Baum magst du besonders gern?',
          wahl: ['Ich mag den Apfelbaum im Garten.', 'Ich mag große, alte Eichen.', 'Mein liebster Baum ist die Birke.'],
          start: 'Mein liebster Baum ist',
          woerter: ['Apfelbaum', 'Eiche', 'Birke', 'Linde', 'Tanne', 'groß']
        },
        kapitel: {
          titel: 'Der Kranz will nicht halten',
          text: 'Till legt zwei Stiele übereinander und wickelt Gras darum. Dann nimmt er die dritte Blume. Da rutscht die erste wieder heraus. Er fängt von vorn an. Diesmal hält der Kranz bis zur fünften Blume. Dann fällt alles auseinander. Till lässt die Hände sinken. {name} schaut ihn an und wartet. „Zeig einmal her“, sagt Oma Grete. Sie gibt ihm einen langen Faden. „Leg jeden Stiel an den Stiel davor. Dann wickelst du dreimal fest herum.“ Till probiert es. Eine Blume hält. Die zweite auch. Langsam wächst der Kranz in seinen Händen. Er wird ein wenig schief. Aber er hält.',
          frage: { q: 'Was gibt Oma Grete Till?', opts: ['einen langen Faden', 'eine spitze Nadel', 'ein Stück Draht'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Kranz', 'Blume', 'Faden', 'gelb'], satz: 'Der Kranz hat sieben Blumen.' }
      },
      {
        marke: '🔥',
        brief: {
          von: 'agathe',
          text: 'Heute ist Johanni. Die Sonne steht jetzt so hoch wie sonst nie im Jahr. Ich bin früh aufgestanden, denn heute sammle ich Kräuter. Man sagt, am Johannitag haben sie die meiste Kraft. Mein Korb duftet nach Thymian und Salbei. Am Abend trage ich einen Kranz im Haar.',
          frage: 'Was ist für dich das Schönste am Sommer?',
          wahl: ['Das Schönste ist das Baden.', 'Ich mag die langen, hellen Abende.', 'Am schönsten sind die Ferien.'],
          start: 'Am Sommer mag ich',
          woerter: ['Baden', 'Ferien', 'Sonne', 'Eis', 'draußen', 'warm']
        },
        kapitel: {
          titel: 'Der Abend am Feuer',
          text: 'Heute ist Johanni. Alle tragen ihre Kränze im Haar. Als es dämmert, steigt das ganze Dorf auf den Hügel. Dort hat Schmied Konrad das Holz hoch aufgeschichtet. Die Kinder bleiben bei den Großen, ein gutes Stück entfernt. Konrad zündet das Feuer an. Erst knistert es, dann lodert es hell. Funken steigen auf wie kleine rote Sterne. Oma Grete stimmt ein Lied an, und alle singen mit. {name} bleibt dicht bei Till. „Häng deinen Kranz morgen über die Tür“, sagt Oma Grete. „Dann wohnt der Sommer bei dir im Haus.“ Till nickt. Sein Gesicht glüht vom Feuerschein.',
          frage: { q: 'Wer zündet das Feuer an?', opts: ['Imker Jost', 'Müller Anselm', 'Schmied Konrad'], ok: 2 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Schmetterling', 'Die Biene', 'Das Schaf', 'Oma Grete'],
          tut: ['tanzt', 'bindet einen Kranz', 'riecht an einer Blume', 'singt vom Sommer'],
          wo: ['auf der Wiese', 'am Hang', 'unter dem Rosenbogen', 'im Garten'] }
      },
      {
        marke: '🚪',
        brief: {
          von: 'gesa',
          text: 'Für das Fest habe ich ein Sonnenbrot gebacken. Es ist rund und goldgelb, mit Strahlen aus Teig ringsherum. Jeder durfte sich einen Strahl abbrechen. Ein kleines Stück ist noch übrig. Das liegt jetzt am Fenster vom Backhaus. Vielleicht holt es sich ein Spatz.',
          frage: 'Was isst du bei einem Fest am liebsten?',
          wahl: ['Ich esse am liebsten Kuchen.', 'Bei einem Fest mag ich Würstchen.', 'Ich esse gern Waffeln.'],
          start: 'Bei einem Fest esse ich',
          woerter: ['Kuchen', 'Waffeln', 'Würstchen', 'Brezel', 'Salat', 'lecker']
        },
        kapitel: {
          titel: 'Eine Tür ohne Kranz',
          text: 'Am Morgen hängt Till seinen Kranz über die Haustür. Dann geht er mit {name} durch das Dorf. An jeder Tür hängt ein Kranz. Bei Bäuerin Hanne baumelt sogar einer am Stall. Nur am kleinen Posthaus ist die Tür leer. Da kommt Postbote Emil heraus, die Tasche über der Schulter. „Hast du keinen Kranz, Emil?“, fragt Till. Emil lächelt. „Gestern gab es so viel Post. Zum Blumenpflücken kam ich nicht.“ Er tippt an seine Mütze und geht los. Till schaut ihm nach. Emil bringt jedem im Dorf etwas. Aber wer bringt Emil etwas?',
          frage: { q: 'Wo hängt kein Kranz?', opts: ['am Posthaus', 'am Backhaus', 'an der Schmiede'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'EIN KRANZ FÜR EMIL' }
      },
      {
        marke: '🌾',
        brief: {
          von: 'rosa',
          text: 'Drei Tage lang war mein Brennofen heiß. Heute durfte ich ihn endlich öffnen. Das ist jedes Mal wie Geschenke auspacken. Ein Krug hat einen Sprung bekommen. Aber die blauen Schalen sind wunderschön geworden. Auf so einen Augenblick freue ich mich immer lange.',
          frage: 'Worauf freust du dich gerade?',
          wahl: ['Ich freue mich auf die Ferien.', 'Ich freue mich auf meinen Geburtstag.', 'Ich freue mich auf das Wochenende.'],
          start: 'Ich freue mich auf',
          woerter: ['Ferien', 'Geburtstag', 'Wochenende', 'Besuch', 'Ausflug', 'Oma']
        },
        kapitel: {
          titel: 'Welke Blumen',
          text: 'Till will Emil seinen eigenen Kranz schenken. Doch als er ihn von der Tür nimmt, erschrickt er. Die Margerite lässt den Kopf hängen. Der Klee ist braun, und die Glockenblume ist ganz schlaff. So einen Kranz kann man nicht verschenken. „Blumen ohne Wasser werden schnell müde“, sagt Kräuterfrau Agathe. „Aber manche bleiben schön, auch wenn sie trocknen.“ Sie zeigt nach oben. An ihrer Stubendecke hängen Sträuße vom letzten Sommer: Schafgarbe, Lavendel und goldene Gräser. Sie duften noch immer. Till bekommt große Augen. „Ein Kranz, der bleibt!“, sagt er. {name} ist schon an der Tür.',
          frage: { q: 'Welche Blume lässt den Kopf hängen?', opts: ['die Rose', 'die Margerite', 'die Tulpe'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'agathe', anlass: 'Kräuterfrau Agathe braucht zwei Schilder für ihre Kräutersträuße.', texte: ['Kräuter vom Hang', 'Duft für den Winter'] }
      },
      {
        marke: '🎀',
        brief: {
          von: 'till',
          text: 'Ich habe etwas herausgefunden. Mittags ist mein Schatten jetzt ganz kurz. Er passt fast unter meine Füße. Am Abend ist er lang wie ein Riese. Ich habe ihn mit Kreide auf den Weg gemalt. Morgen messe ich, ob er gewachsen ist.',
          frage: 'Was spielst du gern draußen?',
          wahl: ['Ich spiele gern Fangen.', 'Ich spiele am liebsten Verstecken.', 'Ich springe gern Seil.'],
          start: 'Draußen spiele ich gern',
          woerter: ['Fangen', 'Verstecken', 'Ball', 'Seil', 'Kreide', 'Schaukel']
        },
        kapitel: {
          titel: 'Ein Kranz aus trockenen Blumen',
          text: 'Oma Grete biegt eine Weidenrute zu einem Ring. Till hält die Enden fest, und sie bindet sie zusammen. Kräuterfrau Agathe hat ihnen drei trockene Sträuße geschenkt. Zuerst kommen die goldenen Gräser an den Ring. Till wickelt den Faden dreimal fest herum, wie er es gelernt hat. Dann folgt weiße Schafgarbe, dann blauer Lavendel. Diesmal rutscht nichts heraus. Zum Schluss bindet Oma Grete ein rotes Band daran. Der Kranz ist rund und fest und duftet wie eine Sommerwiese. {name} schnuppert lange daran. „Morgen früh“, flüstert Till. „Bevor Emil aufsteht.“',
          frage: { q: 'Woraus ist der Ring?', opts: ['aus Draht', 'aus Stroh', 'aus einer Weidenrute'], ok: 2 }
        },
        spiel: { typ: 'zunge', verse: ['Kichernd knüpfen Kinder krumme Kränze aus Klee.', 'Flinke Funken fliegen flackernd vom Feuer fort.'] }
      },
      {
        marke: '📯',
        brief: {
          von: 'konrad',
          text: 'Das Johannifeuer ist längst aus. Heute habe ich die kalte Asche zusammengekehrt. Sie kommt in den Garten, die Rosen mögen das. So wird aus dem Fest noch etwas Gutes. Ich denke gern an den Abend auf dem Hügel zurück. Alle haben gesungen, sogar ich mit meiner Brummstimme.',
          frage: 'Welches Fest feierst du am liebsten?',
          wahl: ['Ich feiere am liebsten meinen Geburtstag.', 'Am liebsten feiere ich Weihnachten.', 'Ich mag das Sommerfest am liebsten.'],
          start: 'Am liebsten feiere ich',
          woerter: ['Geburtstag', 'Weihnachten', 'Ostern', 'Sommerfest', 'Laternenfest', 'Fasching']
        },
        kapitel: {
          titel: 'Für Emil',
          text: 'Die Sonne ist gerade erst aufgegangen. Till und {name} gehen leise zum Posthaus. Till stellt sich auf die Zehen und hängt den Kranz an den Nagel. Dann verstecken sie sich hinter dem Holunder. Die Tür geht auf. Emil tritt heraus und rückt seine Tasche zurecht. Da sieht er den Kranz. Er bleibt stehen und schiebt die Mütze in den Nacken. Er riecht am Lavendel und schaut sich um. „Danke!“, ruft er in den stillen Morgen. „Wer immer du bist!“ {name} kann kaum still bleiben. Till hält sich den Mund zu. Pfeifend geht Emil los. Heute trägt er die Post besonders leicht.',
          frage: { q: 'Wo versteckt sich Till?', opts: ['hinter dem Holunder', 'hinter dem Brunnen', 'unter der Treppe'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Wer war das?', rollen: ['Postbote Emil', 'Till'],
          zeilen: [[0, 'Guten Morgen, Till! Heute ist ein besonderer Tag.'], [1, 'Warum denn, Emil?'],
            [0, 'An meiner Tür hängt ein Kranz. Er duftet herrlich.'], [1, 'Oh. Wer hat ihn wohl aufgehängt?'],
            [0, 'Das weiß ich nicht. Du vielleicht?'], [1, 'Ich? Ein Geheimnis bleibt ein Geheimnis.'],
            [0, 'So, so. Und warum duften deine Hände nach Lavendel?'], [1, 'Das ist, äh, vom Garten.'],
            [0, 'Dann sage ich dem Garten: Danke schön!'], [1, 'Der Garten sagt: Gern geschehen, Emil!']] }
      }
    ]
  };

  /* ================= Woche 5: Am Bach – Floß, Steine, Staudamm ================= */
  P.wochen.wk_so05 = {
    serie: 'Die Floßpost',
    tage: [
      {
        marke: '💧',
        brief: {
          von: 'konrad',
          text: 'Bei dieser Hitze ist die Schmiede ein Backofen. Das glühende Eisen tauche ich in den Wassertrog. Dann zischt es laut, und weißer Dampf steigt auf. Manchmal stecke ich danach selbst die Arme hinein, bis zum Ellbogen. Das ist die beste Erfrischung im ganzen Dorf.',
          frage: 'Wie kühlst du dich ab, wenn dir heiß ist?',
          wahl: ['Ich esse ein Eis.', 'Ich setze mich in den Schatten.', 'Ich halte die Hände unter kaltes Wasser.'],
          start: 'Wenn mir heiß ist',
          woerter: ['Eis', 'Schatten', 'Wasser', 'trinken', 'baden', 'kalt']
        },
        kapitel: {
          titel: 'Wohin fließt der Bach?',
          text: 'Es ist heiß. Till, {name} und Opa Jakob sitzen am Bach unter der alten Weide. Das Wasser gluckert über die Steine. Till wirft ein Blatt hinein. Es dreht sich und schwimmt davon. „Wohin fließt der Bach eigentlich?“, fragt Till. Opa Jakob schiebt den Hut zurück. „Frag ihn doch selbst.“ Till lacht. Ein Bach kann doch nicht antworten! Aber Opa Jakob zwinkert nur. Er schneidet sechs gerade Ruten von der Weide. „Daraus bauen wir ein Floß“, sagt er. „Ein Floß für einen Brief.“ {name} hebt den Kopf. Ein Brief, der schwimmt?',
          frage: { q: 'Woraus wird das Floß gebaut?', opts: ['aus sechs Ruten', 'aus alten Brettern', 'aus dickem Stroh'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Der Frosch und die Ente', rollen: ['Frosch', 'Ente'],
          zeilen: [[0, 'Guten Morgen, Ente! Ist das Wasser heute kalt?'], [1, 'Herrlich kühl. Spring doch hinein!'],
            [0, 'Gleich. Erst zähle ich die Fliegen.'], [1, 'Wie viele sind es denn?'],
            [0, 'Eins, zwei. Oh, die zweite ist weg.'], [1, 'Hast du sie etwa gefressen?'],
            [0, 'Nur aus Versehen. Sie flog mir in den Mund.'], [1, 'Du bist mir einer! Komm, wir schwimmen.']] }
      },
      {
        marke: '✉️',
        brief: {
          von: 'ida',
          text: 'Mittags ist es am Webstuhl zu heiß. Dann mache ich Pause und stelle die Füße in kaltes Wasser. Gerade webe ich ein leichtes Tuch aus Leinen. Leinen ist kühl auf der Haut. Daraus wird ein Sommerhemd für Opa Jakob. Blau soll es werden, wie der Himmel im Juli.',
          frage: 'Was ziehst du im Sommer am liebsten an?',
          wahl: ['Ich trage am liebsten kurze Hosen.', 'Ich ziehe gern ein Kleid an.', 'Am liebsten trage ich Sandalen.'],
          start: 'Im Sommer trage ich gern',
          woerter: ['Hose', 'Kleid', 'Hemd', 'Sandalen', 'Hut', 'kurz']
        },
        kapitel: {
          titel: 'Der Brief geht an Bord',
          text: 'Till bindet die sechs Ruten mit Bast zusammen. Das Floß ist so lang wie sein Unterarm. Dann schreibt er einen Zettel: Wer dieses Floß findet, schreibt mir bitte. Dein Till. Kräuterfrau Agathe schenkt ihm ein kleines Fläschchen mit Korken. Till rollt den Zettel ein und schiebt ihn hinein. Opa Jakob bindet das Fläschchen auf dem Floß fest. Ein großes Blatt wird das Segel. Gemeinsam gehen sie zum Bach. Opa Jakob setzt das Floß vorsichtig aufs Wasser. Es schaukelt, dann nimmt die Strömung es mit. „Gute Reise!“, ruft Till. {name} geht am Rand der Wiese mit.',
          frage: { q: 'Wo steckt der Zettel?', opts: ['in einer Nussschale', 'in einem Fläschchen', 'in einem Umschlag'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Frosch', 'Die Ente', 'Das Floß', 'Opa Jakob'],
          tut: ['schaukelt', 'wartet', 'dreht sich im Kreis', 'macht eine Pause'],
          wo: ['am Bach', 'unter der Brücke', 'zwischen den Steinen', 'im Schilf'] }
      },
      {
        marke: '🌉',
        brief: {
          von: 'hanne',
          text: 'Mittags treibe ich die Kühe an die Tränke. Sie trinken lange und schlagen mit den Schwänzen nach den Fliegen. Gestern schwamm eine Entenmutter vorbei. Hinter ihr paddelten sieben Küken wie an einer Schnur. Das letzte war immer ein Stück zu spät. Ich musste lachen.',
          frage: 'Welches Tier hast du schon einmal am Wasser gesehen?',
          wahl: ['Ich habe eine Ente gesehen.', 'Ich habe einen Frosch gesehen.', 'Ich habe eine Libelle gesehen.'],
          start: 'Am Wasser habe ich',
          woerter: ['Ente', 'Frosch', 'Libelle', 'Fisch', 'Schwan', 'gesehen']
        },
        kapitel: {
          titel: 'Zwischen zwei Steinen',
          text: 'Das Floß schwimmt schnell. Till und {name} gehen auf der Wiese neben dem Bach her. Opa Jakob kommt mit seinem Stock hinterher. Hinter der Biegung wird der Bach schmal. Dort liegen zwei dicke Steine im Wasser. Das Floß dreht sich und bleibt dazwischen stecken. Das Blattsegel zittert. „Es kommt nicht weiter!“, ruft Till. „Bleib oben auf der Wiese“, sagt Opa Jakob ruhig. Er kniet sich hin und streckt den langen Stock aus. Ein kleiner Stups, und das Floß ist frei. Es gleitet unter der Holzbrücke hindurch. Dann ist es nicht mehr zu sehen. {name} schaut ihm lange nach.',
          frage: { q: 'Womit macht Opa Jakob das Floß frei?', opts: ['mit einem Netz', 'mit einem Rechen', 'mit dem langen Stock'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Floß', 'Stein', 'Stock', 'Brücke'], satz: 'Das Floß ist wieder frei.' }
      },
      {
        marke: '📫',
        brief: {
          von: 'emil',
          text: 'Weißt du, was ich an meiner Arbeit am liebsten mag? Es sind die Gesichter, wenn ein Brief ankommt. Manche Leute reißen ihn gleich an der Tür auf. Andere tragen ihn erst vorsichtig ins Haus. Die schönsten Briefe sind die, mit denen keiner rechnet.',
          frage: 'Wem würdest du gern einen Brief schreiben?',
          wahl: ['Ich würde gern meiner Oma schreiben.', 'Ich schreibe einen Brief an Emil.', 'Ich würde gern an Till schreiben.'],
          start: 'Ich schreibe gern an',
          woerter: ['Oma', 'Opa', 'Emil', 'Till', 'Brief', 'Freunde']
        },
        kapitel: {
          titel: 'Warten auf Post',
          text: 'Am nächsten Morgen steht Till schon früh am Gartentor. „Ist Post für mich da?“, fragt er. Postbote Emil schaut in seine Tasche. „Heute nicht, Till.“ Am Tag darauf fragt Till wieder. Emil schüttelt den Kopf. Till setzt sich auf die Treppe. Vielleicht hängt das Floß irgendwo im Schilf. Vielleicht ist das Fläschchen heruntergefallen. Oder niemand hat es gesehen. {name} bleibt still neben ihm. „Ein Bach hat viel Zeit“, sagt Opa Jakob. „Und Post braucht manchmal Geduld.“ Till seufzt. Geduld ist schwer. Er schaut den Weg hinunter, bis Emil hinter der Linde verschwindet.',
          frage: { q: 'Was braucht Post manchmal?', opts: ['Geduld', 'Glück', 'Wind'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Fischers Fritz fischt frische Fische.', 'Bachstelzen stelzen stolz über spitze Steine.'] }
      },
      {
        marke: '📦',
        brief: {
          von: 'agathe',
          text: 'Am Bachrand wächst die Minze am besten. Heute habe ich einen ganzen Arm voll geschnitten. Ein paar Blätter lege ich in den Wasserkrug. Nach einer Stunde schmeckt das Wasser frisch und grün. Den Rest binde ich zu Sträußen und hänge ihn unter das Dach.',
          frage: 'Was trinkst du gern, wenn du Durst hast?',
          wahl: ['Ich trinke am liebsten Wasser.', 'Ich trinke gern Apfelsaft.', 'Am liebsten mag ich kalten Tee.'],
          start: 'Bei Durst trinke ich',
          woerter: ['Wasser', 'Saft', 'Tee', 'Milch', 'Zitrone', 'kalt']
        },
        kapitel: {
          titel: 'Ein Päckchen für Till',
          text: 'Am dritten Morgen winkt Emil schon von Weitem. „Post für Till!“, ruft er. Es ist ein kleines Päckchen, mit Schnur verschnürt. Tills Finger zittern beim Aufknoten. {name} kommt ganz nah heran. Im Päckchen liegt ein Säckchen aus Leinen. Es ist weiß bestäubt. Daneben steckt ein Zettel. Till liest laut vor: „Dein Floß ist gut angekommen. Hol es ab, wo sich das große Rad dreht.“ Kein Name steht darunter. Till dreht den Zettel um. Die Rückseite ist leer. Nur seine Finger sind jetzt weiß. „Ein Rätsel!“, sagt Till. Seine Augen leuchten.',
          frage: { q: 'Was liegt im Päckchen?', opts: ['ein Glas Honig', 'ein Säckchen aus Leinen', 'ein Stück Kuchen'], ok: 1 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'DAS RAD DREHT SICH' }
      },
      {
        marke: '🔍',
        brief: {
          von: 'rosa',
          text: 'Meinen Ton hole ich aus der Erde, unten bei den Erlen. Er ist grau und schwer und kalt. Zu Hause knete ich ihn, bis er weich ist wie Teig. Das ist der schönste Teil der Arbeit. Meine Hände wissen dann schon, was daraus werden will.',
          frage: 'Was fühlt sich für dich schön an?',
          wahl: ['Ich mag weiches Fell.', 'Ich mag warmen Sand.', 'Ich mag glatte Steine.'],
          start: 'Schön fühlt sich an',
          woerter: ['Fell', 'Sand', 'Steine', 'Wolle', 'weich', 'glatt']
        },
        kapitel: {
          titel: 'Wo dreht sich das große Rad?',
          text: 'Ein großes Rad, das sich dreht? Till denkt nach. Der Heuwagen hat große Räder. Aber der steht still in der Scheune. Oma Grete hat ein Spinnrad. „Mein Rad ist doch klein“, sagt sie und lacht. Till schaut auf seine weißen Finger. {name} schnuppert an dem Säckchen. Es riecht nach Korn. „Mehl!“, ruft Till. „Das Weiße ist Mehl!“ Und wo wird Korn zu Mehl gemahlen? Opa Jakob schmunzelt und greift nach seinem Hut. „Dann folgen wir einfach dem Bach“, sagt er. Zu dritt gehen sie los, immer am Wasser entlang. Nach einer Weile hören sie ein Rauschen und Klappern.',
          frage: { q: 'Was ist das Weiße an Tills Fingern?', opts: ['Kreide', 'Zucker', 'Mehl'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐸', t: 'der Frosch' }, { e: '🦆', t: 'die Ente' }, { e: '🐟', t: 'der Fisch' }, { e: '👴', t: 'der Opa' }, { e: '👦', t: 'der Junge' }, { e: '🐭', t: 'die Maus' }],
          wo: [{ e: '🌉', t: 'unter der Brücke' }, { e: '🌊', t: 'am Bach' }, { e: '⛵', t: 'auf dem Floß' }, { e: '🌳', t: 'unter der Weide' }, { e: '🏞️', t: 'im Tal' }, { e: '🏠', t: 'in der Mühle' }],
          ding: [{ e: '✉️', t: 'einen Brief' }, { e: '📦', t: 'ein Päckchen' }, { e: '🔑', t: 'einen Schlüssel' }, { e: '🐚', t: 'eine Muschel' }, { e: '🎣', t: 'eine Angel' }, { e: '🚩', t: 'eine Fahne' }] }
      },
      {
        marke: '⛵',
        brief: {
          von: 'jost',
          text: 'Auch Bienen haben Durst. Darum habe ich ihnen eine flache Schale hingestellt. Darin liegen Moos und kleine Steine. So können die Bienen landen und trinken, ohne nass zu werden. Den ganzen Tag kommen sie angeflogen. Ich fülle die Schale jeden Morgen frisch auf.',
          frage: 'Um welches Tier würdest du dich gern kümmern?',
          wahl: ['Ich würde mich gern um Hühner kümmern.', 'Ich möchte mich um einen Hund kümmern.', 'Ich würde gern ein Pferd pflegen.'],
          start: 'Kümmern würde ich mich um',
          woerter: ['Hühner', 'Hund', 'Katze', 'Pferd', 'Hase', 'füttern']
        },
        kapitel: {
          titel: 'Bei Müller Anselm',
          text: 'Hinter den Erlen steht die Wassermühle. Das große Rad dreht sich und schaufelt glitzerndes Wasser. In der Tür steht Müller Anselm, mit Mehl an der Nase. „Da kommt ja mein Briefschreiber!“, ruft er. Auf dem Fensterbrett liegt das Floß. Sogar das Fläschchen ist noch daran. „Es hing im Gitter vor meinem Mühlrad“, erzählt Anselm. „Ich habe gleich geantwortet.“ Till strahlt. Jetzt weiß er, wohin der Bach fließt. „Nimm dein Floß wieder mit“, sagt Anselm. „Dann kannst du mir bald noch einmal schreiben.“ Till schaut {name} an und nickt. Die Floßpost geht weiter.',
          frage: { q: 'Wo liegt das Floß?', opts: ['auf dem Fensterbrett', 'im Mehlsack', 'unter der Bank'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'anselm', anlass: 'Müller Anselm braucht zwei Schilder für seine Mühle.', texte: ['Mühle am Bach', 'Hier gibt es Mehl'] }
      }
    ]
  };

  /* ================= Woche 6: Kornfeld und Mohnblumen ================= */
  P.wochen.wk_so06 = {
    serie: 'Der Hut im Korn',
    tage: [
      {
        marke: '👒',
        brief: {
          von: 'anselm',
          text: 'Ich stehe am Feldrand und nehme eine Ähre in die Hand. Ich reibe sie, bis die Körner herausfallen. Dann puste ich die Spreu fort und beiße auf ein Korn. Ist es hart, dann ist es reif. So hat es schon mein Großvater gemacht. Bald klappert meine Mühle wieder.',
          frage: 'Was kannst du gut mit deinen Händen machen?',
          wahl: ['Ich kann gut kneten.', 'Ich kann gut malen.', 'Ich kann gut Knoten binden.'],
          start: 'Mit den Händen kann ich',
          woerter: ['kneten', 'malen', 'basteln', 'bauen', 'Knoten', 'gut']
        },
        kapitel: {
          titel: 'Der Wind nimmt den Hut',
          text: 'Das Gerstenfeld ist golden. Die Ähren neigen sich und flüstern im Wind. Dazwischen blühen Mohn und Kornblumen, rot und blau. Bäuerin Hanne steht am Feldrand und prüft die Körner. Till und {name} schauen zu. Da fährt ein Windstoß über den Hügel. Er hebt Hannes Strohhut hoch in die Luft. Der Hut segelt über das Feld wie ein gelber Vogel. Weit drinnen sinkt er zwischen die Halme. „Mein guter Hut!“, ruft Hanne. Till will sofort losrennen. Aber Hanne hält ihn am Ärmel fest. „Nicht ins Korn, Till. Jeder Halm trägt Körner für den Winter.“',
          frage: { q: 'Was nimmt der Wind mit?', opts: ['Hannes Strohhut', 'Tills Mütze', 'ein rotes Tuch'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Korn', 'Ähre', 'Mohn', 'Wind'], satz: 'Der Wind nimmt den Hut.' }
      },
      {
        marke: '⛰️',
        brief: {
          von: 'jakob',
          text: 'Als ich jung war, banden wir das Korn zu Garben. Immer neun Garben stellten wir zusammen. Das sah aus wie ein kleines Zelt aus Stroh. Wir Kinder krochen hinein, wenn die Sonne stach. Drinnen war es schattig und roch nach Brot. Es war unsere schönste Höhle.',
          frage: 'Wo hast du schon einmal eine Höhle gebaut?',
          wahl: ['Ich habe eine Höhle unter dem Tisch gebaut.', 'Ich baue Höhlen aus Decken.', 'Meine Höhle war im Garten.'],
          start: 'Meine Höhle war',
          woerter: ['Tisch', 'Decken', 'Kissen', 'Garten', 'Bett', 'gemütlich']
        },
        kapitel: {
          titel: 'Ein heller Fleck',
          text: 'Ohne Hut brennt die Sonne auf Hannes Kopf. Till möchte ihr helfen. Aber wo genau liegt der Hut? Vom Weg aus sieht man nur Ähren. Da hat Till eine Idee. Mit {name} steigt er auf den Hügel hinter dem Feld. Von oben sieht das Korn aus wie ein goldenes Tuch. Till legt die Hand über die Augen. Mitten im Feld ist ein heller, runder Fleck. „Da liegt er!“, ruft Till. Doch hinlaufen dürfen sie nicht. Bis zur Ernte dauert es noch ein paar Tage. So lange muss der Hut warten. Und Hanne auch.',
          frage: { q: 'Von wo aus sieht Till den Hut?', opts: ['vom Kirchturm', 'vom Hügel', 'vom Apfelbaum'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Fuchs', 'Die Lerche', 'Das Reh', 'Bäuerin Hanne'],
          tut: ['schläft', 'sucht einen Hut', 'hört den Wind', 'träumt vom Regen'],
          wo: ['im Kornfeld', 'am Feldrand', 'auf dem Hügel', 'zwischen den Mohnblumen'] }
      },
      {
        marke: '🍃',
        brief: {
          von: 'ida',
          text: 'Gestern saß ich lange am Kornfeld. Der Wind lief in Wellen über die Ähren. Mal war das Feld hell, mal dunkel, wie Wasser. Dieses Muster will ich weben. Ich nehme gelbe und goldene Wolle und ein wenig Braun. Dann hängt der Wind bald an meiner Wand.',
          frage: 'Was bewegt sich bei dir im Wind?',
          wahl: ['Die Wäsche flattert im Wind.', 'Die Blätter am Baum bewegen sich.', 'Mein Drachen tanzt im Wind.'],
          start: 'Im Wind bewegt sich',
          woerter: ['Wäsche', 'Blätter', 'Drachen', 'Haare', 'Fahne', 'flattert']
        },
        kapitel: {
          titel: 'Ein Hut aus einem Blatt',
          text: 'Am nächsten Morgen wartet Till am Gartentor auf Hanne. Hinter seinem Rücken versteckt er etwas. „Für dich“, sagt er. Es ist ein riesiges Rhabarberblatt. Till hat eine blaue Kornblume daran gesteckt. Hanne setzt das Blatt auf den Kopf. Es ist kühl und grün und reicht ihr bis zu den Schultern. „Der schönste Hut im Dorf“, sagt sie und lacht. {name} freut sich mit. Mittags ist das Blatt welk und hängt herunter wie ein nasser Lappen. Da pflückt Till ein neues. Jeden Tag bekommt Hanne nun einen frischen Hut. Aber ihr guter Strohhut fehlt ihr doch.',
          frage: { q: 'Woraus ist Hannes neuer Hut?', opts: ['aus Papier', 'aus Weidenruten', 'aus einem Rhabarberblatt'], ok: 2 }
        },
        spiel: { typ: 'theater', titel: 'Am Feldrand', rollen: ['Mohnblume', 'Kornblume'],
          zeilen: [[0, 'Guten Morgen, Kornblume! Hast du gut geschlafen?'], [1, 'Ja. Der Wind hat mich sanft gewiegt.'],
            [0, 'Schau nur, mein rotes Kleid ist ganz zerknittert.'], [1, 'Warte ein wenig. Die Sonne bügelt es glatt.'],
            [0, 'Hörst du das Rauschen hinter uns?'], [1, 'Das ist das Korn. Es wird bald geerntet.'],
            [0, 'Und wir? Was wird dann aus uns?'], [1, 'Wir streuen Samen. Nächstes Jahr blühen wir wieder.']] }
      },
      {
        marke: '🌾',
        brief: {
          von: 'jost',
          text: 'Heute kamen meine Bienen mit schwarzen Höschen heim. Das ist Blütenstaub vom Mohn, den sie an den Beinen tragen. Jede Blume gibt eine andere Farbe. So sehe ich am Flugloch, wo sie gewesen sind. Es ist wie ein kleiner Brief von der Wiese.',
          frage: 'Welches kleine Tier beobachtest du gern?',
          wahl: ['Ich beobachte gern Ameisen.', 'Ich schaue gern Schnecken zu.', 'Ich beobachte gern Schmetterlinge.'],
          start: 'Ich beobachte gern',
          woerter: ['Ameisen', 'Schnecken', 'Käfer', 'Bienen', 'Schmetterlinge', 'Spinnen']
        },
        kapitel: {
          titel: 'Lange Ohren',
          text: 'Jeden Abend steigen Till und {name} auf den Hügel. Der helle Fleck ist noch da. Heute schaut Till besonders lange hin. Neben dem Hut bewegt sich etwas. Zwei lange Ohren tauchen zwischen den Ähren auf. Sie drehen sich nach links und nach rechts. Dann sind sie wieder weg. Till reibt sich die Augen. {name} hat es auch gesehen. Am nächsten Abend sind die Ohren wieder da, genau neben dem Hut. „Wer wohnt denn da?“, flüstert Till. Unten am Feld schärft Hanne schon ihre Sense. „Morgen ist die Gerste reif!“, ruft sie herauf.',
          frage: { q: 'Was sieht Till neben dem Hut?', opts: ['zwei lange Ohren', 'einen roten Schwanz', 'ein kleines Nest'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'WER WOHNT IM KORN' }
      },
      {
        marke: '☀️',
        brief: {
          von: 'gesa',
          text: 'Heute gibt es Mohnbrötchen. Die kleinen blauen Körner streue ich dick auf den Teig. Beim Backen knistern sie leise. Weißt du, woher sie kommen? Sie reifen in der Kapsel vom Mohn, die aussieht wie eine kleine Rassel. Ein Brötchen lege ich für dich zur Seite.',
          frage: 'Welches Brot schmeckt dir am besten?',
          wahl: ['Ich mag Brötchen mit Körnern.', 'Am besten schmeckt mir dunkles Brot.', 'Ich esse gern weiches Weißbrot.'],
          start: 'Am besten schmeckt mir',
          woerter: ['Brötchen', 'Brot', 'Körner', 'Butter', 'Kruste', 'frisch']
        },
        kapitel: {
          titel: 'Die Ernte beginnt',
          text: 'Früh am Morgen beginnt die Ernte. Hanne schwingt die Sense, und die Halme fallen mit leisem Rauschen. Opa Jakob bindet sie zu dicken Garben. Till und {name} bleiben weit hinter der Sense. Till trägt die Garben zusammen und stellt sie auf. {name} zeigt ihm, wo noch eine liegt. Streifen um Streifen wird das Feld kleiner. Der helle Fleck kommt näher. Till kann den Hut schon deutlich sehen. Die Krempe ist ein wenig schief. Noch zehn Schritte, noch fünf. Da hebt Hanne plötzlich die Hand. „Halt“, sagt sie leise. „Keiner rührt sich.“',
          frage: { q: 'Was bindet Opa Jakob?', opts: ['bunte Sträuße', 'dicke Garben', 'lange Zöpfe'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Sieben Sensen sausen sacht durch sonniges Sommerkorn.', 'Zwischen zwei Zwetschgenzweigen zwitschern zwei Schwalben.'] }
      },
      {
        marke: '🐇',
        brief: {
          von: 'till',
          text: 'Ich lag am Feldrand auf dem Rücken. Hoch über mir sang ein Vogel, ohne Pause. Ich habe lange gesucht, bis ich ihn fand. Er war nur ein winziger Punkt im Blau. Opa Jakob sagt, das ist die Lerche. Sie singt im Fliegen und steigt dabei immer höher.',
          frage: 'Welchen Vogel magst du gern?',
          wahl: ['Ich mag die Amsel gern.', 'Am liebsten mag ich den Spatz.', 'Ich mag Schwalben am liebsten.'],
          start: 'Mein liebster Vogel ist',
          woerter: ['Amsel', 'Spatz', 'Schwalbe', 'Eule', 'Meise', 'singt']
        },
        kapitel: {
          titel: 'Unter der Krempe',
          text: 'Hanne legt die Sense ab. Ganz leise gehen alle näher. Da liegt der Strohhut, schief auf ein paar geknickten Halmen. In seinem Schatten duckt sich ein junger Hase. Sein Fell ist braun wie die Erde. Er rührt sich nicht. Nur seine Nase zittert ein wenig. {name} bleibt ganz still stehen. „Nicht anfassen“, flüstert Hanne. „Seine Mutter kommt am Abend zu ihm.“ Till nickt. Hanne mäht einen großen Bogen um den Hut. Mitten im leeren Feld bleibt eine kleine Insel aus Gerste stehen. Der Hut bleibt auch dort. „Der gehört heute dem Hasen“, sagt Hanne.',
          frage: { q: 'Wer duckt sich im Schatten vom Hut?', opts: ['eine Feldmaus', 'ein Rebhuhn', 'ein junger Hase'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐇', t: 'der Hase' }, { e: '🐭', t: 'die Maus' }, { e: '👩‍🌾', t: 'die Bäuerin' }, { e: '🐦', t: 'die Lerche' }, { e: '🦊', t: 'der Fuchs' }, { e: '🦗', t: 'der Grashüpfer' }],
          wo: [{ e: '🌾', t: 'im Kornfeld' }, { e: '⛰️', t: 'auf dem Hügel' }, { e: '🌺', t: 'zwischen den Mohnblumen' }, { e: '🌳', t: 'unter dem Baum' }, { e: '🏡', t: 'am Gartentor' }, { e: '🏚️', t: 'in der Scheune' }],
          ding: [{ e: '👒', t: 'einen Strohhut' }, { e: '🍞', t: 'ein Brot' }, { e: '🥕', t: 'eine Möhre' }, { e: '🌻', t: 'eine Sonnenblume' }, { e: '🧺', t: 'einen Korb' }, { e: '🪁', t: 'einen Drachen' }] }
      },
      {
        marke: '🌺',
        brief: {
          von: 'agathe',
          text: 'Am Feldrand blüht die Kamille. Ich erkenne sie mit geschlossenen Augen an ihrem Duft. Die kleinen Blüten trockne ich auf einem Tuch im Schatten. Im Winter wird daraus Tee für müde Leute. Kamille macht den Bauch warm und den Kopf ruhig.',
          frage: 'Was tut dir gut, wenn du müde bist?',
          wahl: ['Mir tut eine Pause gut.', 'Mir tut ein warmer Tee gut.', 'Ich kuschle mich in meine Decke.'],
          start: 'Wenn ich müde bin',
          woerter: ['Pause', 'Tee', 'Decke', 'Bett', 'schlafen', 'kuscheln']
        },
        kapitel: {
          titel: 'Hannes Hut kommt heim',
          text: 'Am nächsten Morgen ist die kleine Insel leer. Der junge Hase ist fort. Im Staub sieht man zwei Spuren, eine große und eine kleine. Sie führen hinüber zum Haferfeld. „Seine Mutter hat ihn geholt“, sagt Hanne. Jetzt hebt sie ihren Strohhut auf. An der Krempe fehlt ein Stückchen, fein abgeknabbert. Hanne lacht und setzt ihn trotzdem auf. Till steckt drei blaue Kornblumen ans Hutband. {name} schaut zu und ist zufrieden. Dann binden sie die letzte Garbe. Sie ist die kleinste von allen. „Die lassen wir stehen“, sagt Till. „Falls der Hase einmal wiederkommt.“',
          frage: { q: 'Was steckt Till ans Hutband?', opts: ['drei blaue Kornblumen', 'eine weiße Feder', 'einen grünen Zweig'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'hanne', anlass: 'Bäuerin Hanne braucht zwei Schilder für das Feld.', texte: ['Hier wohnt ein Hase', 'Danke für die Ernte'] }
      }
    ]
  };

  /* ================= Woche 7: Gewitter und Regenbogen ================= */
  P.wochen.wk_so07 = {
    serie: 'Ein Dach für die Hühner',
    tage: [
      {
        marke: '🐔',
        brief: {
          von: 'hanne',
          text: 'Meine Hühner baden heute. Aber nicht im Wasser! Sie scharren sich eine Mulde in den trockenen Sand. Dann legen sie sich hinein und schütteln den Staub durch die Federn. Danach sind sie sauber und zufrieden. Nur ich muss niesen, wenn ich vorbeigehe.',
          frage: 'Womit spielst du gern in der Badewanne?',
          wahl: ['Ich spiele gern mit einem Boot.', 'Ich mache gern viel Schaum.', 'Ich spiele mit meiner Ente.'],
          start: 'In der Wanne spiele ich',
          woerter: ['Boot', 'Schaum', 'Ente', 'Becher', 'Schwamm', 'nass']
        },
        kapitel: {
          titel: 'Ein Loch im Dach',
          text: 'Seit Tagen ist es heiß. Die Luft steht still, und sogar die Spatzen sind müde. Till bringt den Hühnern frisches Wasser, und {name} kommt mit. Im Hühnerstall ist es dämmrig. Nur auf der Sitzstange tanzt ein Sonnenkringel. Till schaut nach oben. Durch ein Loch im Dach scheint die Sonne herein. „Zwei Schindeln fehlen“, sagt Bäuerin Hanne. „Und drei sind morsch.“ Opa Jakob kommt dazu und reibt sich das Knie. „Mein Knie zwickt“, brummt er. „Das Wetter schlägt bald um.“ Hanne schaut zum blauen Himmel. Dann schaut sie auf das Loch. „Jakob, wie schnell kannst du Schindeln machen?“',
          frage: { q: 'Was fehlt am Dach?', opts: ['zwei Schindeln', 'ein Fenster', 'die Regenrinne'], ok: 0 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐔', t: 'das Huhn' }, { e: '🐌', t: 'die Schnecke' }, { e: '🐸', t: 'der Frosch' }, { e: '👴', t: 'der Opa' }, { e: '🦆', t: 'die Ente' }, { e: '🐕', t: 'der Hund' }],
          wo: [{ e: '🌈', t: 'unter dem Regenbogen' }, { e: '🏠', t: 'im Hühnerstall' }, { e: '💧', t: 'in der Pfütze' }, { e: '🏡', t: 'am Gartenzaun' }, { e: '☁️', t: 'auf einer Wolke' }, { e: '🚪', t: 'hinter der Stalltür' }],
          ding: [{ e: '☂️', t: 'einen Regenschirm' }, { e: '🥾', t: 'einen Stiefel' }, { e: '🔨', t: 'einen Hammer' }, { e: '🥚', t: 'ein Ei' }, { e: '🧢', t: 'eine Mütze' }, { e: '🥛', t: 'ein Glas Milch' }] }
      },
      {
        marke: '🪓',
        brief: {
          von: 'emil',
          text: 'Heute ist es so schwül, dass mir die Briefmarken an den Fingern kleben. Meine Mütze habe ich in den Brunnen getaucht. Jetzt tropft es mir kühl in den Nacken. Die Hunde liegen im Schatten und heben nicht einmal den Kopf. Sogar die Post geht heute langsam.',
          frage: 'Welches Wetter magst du am liebsten?',
          wahl: ['Ich mag es, wenn die Sonne scheint.', 'Ich mag Regen am liebsten.', 'Am liebsten mag ich Schnee.'],
          start: 'Mein liebstes Wetter ist',
          woerter: ['Sonne', 'Regen', 'Schnee', 'Wind', 'Nebel', 'warm']
        },
        kapitel: {
          titel: 'Schindeln aus Lärchenholz',
          text: 'In Opa Jakobs Werkstatt riecht es nach Harz. Auf dem Hackklotz steht ein kurzes Stück Lärchenholz. Opa Jakob setzt das Spalteisen an und schlägt mit dem Holzhammer darauf. Knack! Ein dünnes Brettchen springt ab. „Das ist eine Schindel“, sagt er. „Gespalten, nicht gesägt. So läuft der Regen gut ab.“ Till stapelt die Schindeln und zählt mit. {name} schnuppert an den hellen Spänen. Bis zum Abend liegen dreißig Stück auf dem Stapel. Draußen ist die Luft schwer wie eine nasse Decke. Kein Blatt bewegt sich. Opa Jakob schaut prüfend zum Himmel.',
          frage: { q: 'Aus welchem Holz sind die Schindeln?', opts: ['aus Buchenholz', 'aus Lärchenholz', 'aus Birkenholz'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'jakob', anlass: 'Opa Jakob braucht zwei Schilder für seine Werkstatt.', texte: ['Schindeln aus Lärche', 'Bitte anklopfen'] }
      },
      {
        marke: '🔨',
        brief: {
          von: 'agathe',
          text: 'Mein Garten hat Durst. Ich gieße früh am Morgen, wenn die Erde noch kühl ist. Die Regentonne ist fast leer. Die Bohnen lassen die Blätter hängen, und der Salat ist schlapp. Ich rede ihnen gut zu. Haltet durch, sage ich, der Regen kommt bestimmt.',
          frage: 'Welche Pflanze würdest du gern selbst großziehen?',
          wahl: ['Ich würde gern Sonnenblumen ziehen.', 'Ich möchte Erdbeeren pflanzen.', 'Ich würde gern Bohnen säen.'],
          start: 'Pflanzen würde ich gern',
          woerter: ['Sonnenblumen', 'Erdbeeren', 'Bohnen', 'Tomaten', 'Kresse', 'gießen']
        },
        kapitel: {
          titel: 'Wie Schuppen bei einem Fisch',
          text: 'Am Morgen lehnt die Leiter am Hühnerstall. Opa Jakob steigt hinauf, und Hanne hält die Leiter fest. Till reicht die Schindeln an, eine nach der anderen. {name} passt auf, dass keine fehlt. Opa Jakob fängt unten an. Die nächste Reihe legt er ein Stück darüber. „Wie die Schuppen bei einem Fisch“, erklärt er. „So findet kein Tropfen den Weg hinein.“ Tock, tock, tock, klingt der Hammer. Die Hühner legen die Köpfe schief und horchen. Am Mittag ist das halbe Dach fertig. Dann wird es zu heiß. Opa Jakob wischt sich die Stirn. „Morgen den Rest.“',
          frage: { q: 'Wer hält die Leiter fest?', opts: ['Schmied Konrad', 'Oma Grete', 'Bäuerin Hanne'], ok: 2 }
        },
        spiel: { typ: 'zunge', verse: ['Der dicke Dachdecker deckt das dicke Dach.', 'Dicke Tropfen tropfen tapfer auf trockene Dächer.'] }
      },
      {
        marke: '☁️',
        brief: {
          von: 'jost',
          text: 'Meine Bienen spüren das Wetter früher als ich. Heute kommen sie alle eilig nach Hause. Keine einzige fliegt mehr hinaus. Sie drängen sich am Flugloch wie Leute vor einer Tür. Dann weiß ich, dass etwas in der Luft liegt. Ich räume lieber meine Sachen ins Haus.',
          frage: 'Woran merkst du, dass es bald regnet?',
          wahl: ['Der Himmel wird ganz grau.', 'Der Wind wird stärker.', 'Es riecht nach Regen.'],
          start: 'Vor dem Regen',
          woerter: ['Himmel', 'Wolken', 'Wind', 'grau', 'riecht', 'kühl']
        },
        kapitel: {
          titel: 'Die Schwalben fliegen tief',
          text: 'Heute ist es schwül. Das Hemd klebt am Rücken. Die Schwalben sausen dicht über den Hof, fast am Boden entlang. „Sie jagen Mücken“, sagt Hanne. „Und die fliegen tief, wenn Regen kommt.“ Über dem Wald wächst eine Wolke wie ein weißer Turm. Opa Jakob nagelt schneller. Till reicht ihm Schindel um Schindel. Die Hühner gehen heute von selbst in den Stall, mitten am Tag. Ganz vorn läuft Berta mit ihren sieben Küken. {name} schaut zum Himmel. Die Wolke ist nun unten grau. Eine Reihe fehlt noch am Dach. Da grollt es fern hinter dem Wald.',
          frage: { q: 'Wer geht von selbst in den Stall?', opts: ['die Hühner', 'die Kühe', 'die Schafe'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'jakob', botschaft: 'BALD KOMMT REGEN' }
      },
      {
        marke: '⚡',
        brief: {
          von: 'grete',
          text: 'Wenn es donnerte, hatte ich als Kind ein wenig Herzklopfen. Dann sagte meine Mutter: Da oben rollen sie die Fässer in den Keller. Das fand ich so lustig, dass ich lachen musste. Bei jedem Donner haben wir ein Fass gezählt. Nach zwölf Fässern war das Gewitter vorbei.',
          frage: 'Was machst du, wenn es draußen donnert?',
          wahl: ['Ich kuschle mich in meine Decke.', 'Ich schaue vom Fenster aus zu.', 'Ich zähle bis zum Donner.'],
          start: 'Wenn es donnert',
          woerter: ['Decke', 'Fenster', 'zählen', 'Mama', 'Papa', 'kuscheln']
        },
        kapitel: {
          titel: 'Es blitzt und kracht',
          text: 'Opa Jakob schlägt den letzten Nagel ein. Da fallen die ersten dicken Tropfen. „Alle ins Haus!“, ruft Hanne. Sie laufen über den Hof in die Küche. {name} ist als Erste an der Tür. Draußen wird es dämmrig wie am Abend. Ein Blitz zuckt über den Himmel. Till zählt langsam: eins, zwei, drei. Dann kracht der Donner. Der Regen rauscht herab wie ein Vorhang. Hanne stellt warme Milch auf den Tisch. Am Fenster drückt Till die Nase an die Scheibe. Er kann den Hühnerstall kaum noch sehen. Ob das neue Dach wohl hält?',
          frage: { q: 'Bis wie viel zählt Till?', opts: ['bis zehn', 'bis drei', 'bis sieben'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Blitz und Donner', rollen: ['Blitz', 'Donner'],
          zeilen: [[0, 'Ich bin zuerst da! Schau, wie ich leuchte.'], [1, 'Warte auf mich! Ich komme ja schon.'],
            [0, 'Du kommst immer ein wenig später, Donner.'], [1, 'Dafür hört man mich im ganzen Tal.'],
            [0, 'Die Kinder zählen, bis du kommst.'], [1, 'Wirklich? Dann brumme ich extra schön für sie.'],
            [0, 'Komm, wir ziehen weiter über den Berg.'], [1, 'Gut. Und die Sonne malt den Regenbogen.']] }
      },
      {
        marke: '🐌',
        brief: {
          von: 'till',
          text: 'Nach dem Regen sind alle Schnecken unterwegs. Ich habe elf am Gartenzaun gezählt. Eine hatte ein gelbes Haus mit braunen Streifen. Ich habe zugeschaut, wie sie ihre Fühler ausstreckt. Wenn man sie ganz sacht antippt, zieht sie die Fühler ein. Dann wartet sie und streckt sie wieder aus.',
          frage: 'Was machst du gern, wenn es geregnet hat?',
          wahl: ['Ich springe gern in Pfützen.', 'Ich suche gern Schnecken.', 'Ich ziehe gern Gummistiefel an.'],
          start: 'Nach dem Regen',
          woerter: ['Pfützen', 'Schnecken', 'Gummistiefel', 'Würmer', 'springen', 'nass']
        },
        kapitel: {
          titel: 'Trocken geblieben',
          text: 'Nach einer Stunde wird der Donner leiser. Der Regen tröpfelt nur noch. Das Gewitter zieht fort über die Hügel. Erst als es lange still ist, dürfen sie hinaus. Till schlüpft in die Stiefel und geht mit {name} über den Hof. Überall glänzen Pfützen. Die Luft ist kühl und frisch. Vorsichtig öffnet Till die Tür vom Hühnerstall. Drinnen sitzen die Hühner eng beieinander auf der Stange. Till fühlt das Stroh. Es ist trocken. Er schaut nach oben. Kein Tropfen hängt am Holz. Unter Bertas Federn gucken sieben kleine Köpfe hervor. „Es hat gehalten!“, ruft Till.',
          frage: { q: 'Wie viele kleine Köpfe gucken hervor?', opts: ['fünf', 'neun', 'sieben'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Dach', 'Regen', 'Blitz', 'trocken'], satz: 'Das Dach bleibt trocken.' }
      },
      {
        marke: '🌈',
        brief: {
          von: 'ida',
          text: 'An meiner Leine hängen heute alle Farben des Regenbogens. Rot kommt von der Krappwurzel, gelb von der Birke. Das Blau macht eine Pflanze, die Waid heißt. Die Wolle tropft noch und glänzt in der Sonne. Ich kann mich gar nicht sattsehen.',
          frage: 'Welche Farbe im Regenbogen gefällt dir am besten?',
          wahl: ['Mir gefällt das Blau am besten.', 'Ich mag das leuchtende Rot.', 'Am schönsten finde ich Grün.'],
          start: 'Am besten gefällt mir',
          woerter: ['Rot', 'Gelb', 'Grün', 'Blau', 'Lila', 'leuchtet']
        },
        kapitel: {
          titel: 'Der Regenbogen',
          text: 'Am Himmel wird es wieder hell. Hanne öffnet die Stalltür weit. Die Hühner stolzieren hinaus und scharren in der weichen Erde. Nach dem Regen finden sie die dicksten Würmer. Bertas Küken hüpfen durch eine flache Pfütze. Da bleibt {name} stehen und schaut nach oben. Till schaut auch hinauf und staunt. Von Hügel zu Hügel spannt sich ein Regenbogen, rot und gelb, grün und blau. Ein Ende zeigt genau auf den Hühnerstall. Die nassen Schindeln glänzen wie Gold. Opa Jakob legt Till die Hand auf die Schulter. „Gut gemacht, Zimmermann“, sagt er. Till wird ganz warm vor Freude.',
          frage: { q: 'Was finden die Hühner nach dem Regen?', opts: ['dicke Würmer', 'reife Beeren', 'bunte Steine'], ok: 0 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Regenbogen', 'Die Schnecke', 'Das Huhn', 'Opa Jakob'],
          tut: ['leuchtet', 'tanzt', 'wartet auf die Sonne', 'singt ein Regenlied'],
          wo: ['über dem Wald', 'auf dem Dach', 'in der Pfütze', 'hinter dem Stall'] }
      }
    ]
  };
})(window.L = window.L || {});
