/* Lieschen – jahr_herbst.js: der Herbst im Jahreskreis (September bis November).
 * Zwei Kartenblätter: „Der Obstgarten“ (obst) und „Die Erntefelder“ (ernte),
 * zehn Orte, Aufgaben für alle 29 Übungsformen, zwanzig Kapitel, Lese-Echo-Texte.
 * Feste: Michaeli (29.9.), Erntedank, Martini (11.11.). Epochen: Ackerbau, Ernte, Vorrat.
 * Alle Texte sind eigene Inhalte. Silbengrenzen mit „|“. Emoji nur bis Unicode 12.
 * Jede Aufgabe trägt `place` (Ort dieser Datei); ids beginnen mit „he“.
 */
(function (L) {
  'use strict';
  var C = L.content;

  // trägt den Ort in jeden Eintrag einer Liste ein und hängt sie an (nie überschreiben)
  function add(typ, place, list) {
    C[typ] = C[typ] || [];
    list.forEach(function (x) { if (place) x.place = place; C[typ].push(x); });
  }

  /* ---------- Kartenblätter ---------- */
  C.sheets.push(
    { id: 'obst', name: 'Der Obstgarten', book: 'Wenn die Äpfel reifen', season: 'herbst', first: true, color: '#a9673f' },
    { id: 'ernte', name: 'Die Erntefelder', book: 'Vom Erntefeuer zum Laternenlicht', season: 'herbst', after: 'obst', color: '#8c7a4b' }
  );

  /* ---------- Orte im Obstgarten ---------- */
  C.places.push(
    {
      id: 'he_apfel', sheet: 'obst', name: 'Apfelwiese', acc: 'die Apfelwiese', to: 'auf die Apfelwiese', dat: 'der Apfelwiese',
      unlock: 0, color: '#b0603f', mix: { bild: 3, legen: 2, anlaut: 2 },
      intro: 'Unter den alten Apfelbäumen ist das Gras voller Äpfel. Leitern lehnen an den Stämmen, und die Körbe werden schwer. Hier lesen wir Sätze zu Bildern und legen Wörter aus Buchstaben.',
      outdoor: [
        'Such einen Apfelbaum oder einen anderen Obstbaum. Hängen noch Früchte daran?',
        'Heb einen Apfel auf, der im Gras liegt. Riech an ihm. Wie duftet er?',
        'Schau in die Krone eines Baumes. Welche Blätter sind schon gelb, welche noch grün?',
        'Such unter einem Baum ein Blatt, das so groß ist wie deine Hand.'
      ],
      hands: [
        'Schneide mit einem Erwachsenen einen Apfel quer durch. Siehst du den Stern in der Mitte?',
        'Leg aus Apfelkernen einen kleinen Kreis auf den Tisch.',
        'Poliere einen Apfel mit einem weichen Tuch, bis er glänzt.'
      ]
    },
    {
      id: 'he_presse', sheet: 'obst', name: 'Mostpresse', acc: 'die Mostpresse', to: 'zur Mostpresse', dat: 'der Mostpresse',
      unlock: 2, color: '#9c7a3c', mix: { rezept: 2, folge: 2, wortbild: 3 },
      intro: 'Im Hof steht die alte Mostpresse aus Holz. Es duftet süß, und die Bienen summen um die Eimer. Hier lesen wir Rezepte, bringen die Arbeit in die richtige Reihenfolge und lesen ganz genau.',
      outdoor: [
        'Such draußen eine Frucht, die man essen kann. Frag einen Erwachsenen, ob sie reif ist.',
        'Lauf zu einem Baum und zähl, wie viele Schritte du bis zu ihm brauchst.',
        'Schau, ob du eine Wespe oder Biene an einer Frucht siehst. Bleib ruhig und schau nur zu.',
        'Such einen Stein, der so schwer ist wie ein Apfel.'
      ],
      hands: [
        'Reibe mit einem Erwachsenen einen Apfel auf einer Reibe. Wie fühlt sich der Brei an?',
        'Drück eine Weintraube zwischen zwei Fingern. Was kommt heraus?',
        'Schreib mit einem Erwachsenen ein kleines Schild für ein Glas: Apfelmus, Herbst.'
      ]
    },
    {
      id: 'he_hasel', sheet: 'obst', name: 'Haselhecke', acc: 'die Haselhecke', to: 'zur Haselhecke', dat: 'der Haselhecke',
      unlock: 4, color: '#8b6b45', mix: { praep: 3, ieei: 2, wfrage: 2 },
      intro: 'An der langen Hecke reifen die Haselnüsse. Ein Eichhörnchen huscht hin und her und versteckt seinen Vorrat. Hier lesen wir, wo etwas liegt, und suchen Antworten im Text.',
      outdoor: [
        'Such unter einer Hecke oder einem Baum nach Nüssen, Eicheln oder Bucheckern.',
        'Halte Ausschau nach einem Eichhörnchen. Wohin läuft es?',
        'Versteck draußen einen kleinen Stein wie ein Eichhörnchen. Findest du ihn morgen wieder?',
        'Sammle drei Dinge, die ein Tier im Winter essen könnte.'
      ],
      hands: [
        'Knack mit einem Erwachsenen eine Nuss. Wie sieht sie innen aus?',
        'Leg aus Nüssen, Eicheln und Kastanien eine Schlange auf den Tisch.',
        'Steck eine Eichel in einen Topf mit Erde. Vielleicht wächst im Frühling ein kleiner Baum.'
      ]
    },
    {
      id: 'he_tau', sheet: 'obst', name: 'Silberzaun', acc: 'den Silberzaun', to: 'zum Silberzaun', dat: 'dem Silberzaun',
      unlock: 6, color: '#7f8a8c', mix: { vers: 2, blitz: 3, echo: 1 },
      intro: 'Am Morgen hängt der Nebel über dem Garten. Am alten Zaun glitzern die Spinnennetze voller Tau, wie aus Silber gemacht. Hier lesen wir Verse und schauen ganz schnell und genau hin.',
      outdoor: [
        'Geh am Morgen hinaus und such ein Spinnennetz. Glitzert Tau daran?',
        'Fahr mit dem Finger über nasses Gras. Wie fühlt sich der Tau an?',
        'Schau in den Nebel. Was kannst du noch sehen, und was ist verschwunden?',
        'Hauch an einem kalten Morgen in die Luft. Siehst du deinen Atem?'
      ],
      hands: [
        'Leg mit einem Wollfaden ein Spinnennetz auf ein dunkles Papier.',
        'Tropf mit den Fingern Wasser auf ein Blatt. Wie rollen die Tropfen?',
        'Mal mit dem Finger ein Netz auf eine beschlagene Fensterscheibe.'
      ]
    },
    {
      id: 'he_drachen', sheet: 'obst', name: 'Drachenhügel', acc: 'den Drachenhügel', to: 'auf den Drachenhügel', dat: 'dem Drachenhügel',
      unlock: 8, color: '#8a5a4a', mix: { schlange: 3, wer: 2, spur: 1 }, fest: 'Michaeli',
      intro: 'Auf dem Hügel weht ein frischer Herbstwind. Zu Michaeli steigen hier die Drachen in den Himmel, mit langen bunten Schwänzen. Hier trennen wir Wortschlangen und fahren Formen nach, so wie der Wind.',
      outdoor: [
        'Stell dich auf eine kleine Anhöhe. Aus welcher Richtung kommt der Wind?',
        'Wirf ein trockenes Blatt in die Luft. Wohin trägt es der Wind?',
        'Lauf mit offenen Armen über eine Wiese, als ob du fliegst.',
        'Schau in die Wolken. Siehst du ein Tier oder einen Drachen darin?'
      ],
      hands: [
        'Bind an einen Stock ein langes Band. Lass es im Wind flattern.',
        'Falte aus einem Blatt Papier einen Flieger.',
        'Mal einen Drachen mit einem Gesicht, das mutig und freundlich ist.'
      ]
    }
  );

  /* ---------- Orte auf den Erntefeldern ---------- */
  C.places.push(
    {
      id: 'he_acker', sheet: 'ernte', name: 'Kartoffelacker', acc: 'den Kartoffelacker', to: 'zum Kartoffelacker', dat: 'dem Kartoffelacker',
      unlock: 0, color: '#8f7046', mix: { sortier: 2, reim: 2, rf: 3 },
      intro: 'Auf dem Acker graben alle nach Kartoffeln. Am Feldrand knistert ein kleines Feuer, und es riecht nach Rauch. Hier sortieren wir Wörter, hören auf Reime und überlegen, was stimmt.',
      outdoor: [
        'Grab mit den Händen in lockerer Erde. Wie riecht sie?',
        'Such einen Stein, der aussieht wie eine Kartoffel.',
        'Schau über ein Feld. Was ist schon geerntet, was wächst noch?',
        'Riech die Herbstluft. Riechst du Laub, Erde oder Rauch?'
      ],
      hands: [
        'Wasch mit einem Erwachsenen eine Kartoffel und schau sie genau an. Siehst du die kleinen Augen?',
        'Drück eine halbe Kartoffel in Farbe und stempel ein Muster.',
        'Leg Kartoffeln der Größe nach in eine Reihe, von klein bis groß.'
      ]
    },
    {
      id: 'he_scheune', sheet: 'ernte', name: 'Erntescheune', acc: 'die Erntescheune', to: 'zur Erntescheune', dat: 'der Erntescheune',
      unlock: 2, color: '#b08a3e', mix: { kompo: 3, malen: 2, genau: 2 }, fest: 'Erntedank',
      intro: 'In der Scheune duftet es nach Stroh und Korn. Zu Erntedank hängt unter dem Dach die Erntekrone aus Ähren und Bändern. Hier bauen wir lange Wörter, malen und lesen genau.',
      outdoor: [
        'Such am Feldrand Halme oder Gräser. Sind noch Körner daran?',
        'Sammle drei Dinge, die in diesem Jahr gewachsen sind.',
        'Geh durch den Garten und sag leise danke zu einem Baum oder einer Blume.',
        'Schau, ob du eine Scheune oder einen Heuhaufen findest.'
      ],
      hands: [
        'Bind aus Gräsern oder Stroh ein kleines Bündel mit einem Faden.',
        'Leg aus Herbstfrüchten einen Erntekranz auf den Tisch.',
        'Flicht drei lange Halme zu einem Zopf.'
      ]
    },
    {
      id: 'he_kranich', sheet: 'ernte', name: 'Kranichwiese', acc: 'die Kranichwiese', to: 'zur Kranichwiese', dat: 'der Kranichwiese',
      unlock: 4, color: '#77806e', mix: { paare: 2, puzzle: 3, treppe: 2 },
      intro: 'Auf der feuchten Wiese rasten die Kraniche. Bald fliegen sie weiter nach Süden, in einem großen Keil. Hier finden wir Paare, legen Sätze und steigen Satztreppen hinauf.',
      outdoor: [
        'Schau in den Himmel. Ziehen Vögel vorbei? Fliegen sie in einer Reihe oder in einem Keil?',
        'Hör genau hin: Welche Vögel singen noch, und welche rufen?',
        'Lauf ein großes V auf der Wiese, wie ein Vogelzug.',
        'Such eine Feder und schau sie dir genau an.'
      ],
      hands: [
        'Streich mit dem Finger über eine Feder, einmal hin und einmal zurück.',
        'Falte aus Papier einen Vogel mit großen Flügeln.',
        'Leg aus kleinen Steinen einen Vogelzug in Keilform.'
      ]
    },
    {
      id: 'he_pilz', sheet: 'ernte', name: 'Pilzwald', acc: 'den Pilzwald', to: 'in den Pilzwald', dat: 'dem Pilzwald',
      unlock: 6, color: '#6f6a4c', mix: { raetsel: 2, tu: 2, luecke: 3 },
      intro: 'Im feuchten Wald wachsen Pilze in vielen Formen. Wir schauen sie nur an, denn sammeln darf man sie nur mit Erwachsenen, die sich gut auskennen. Hier lösen wir Rätsel, tun, was der Satz sagt, und füllen Lücken.',
      outdoor: [
        'Such im Wald oder im Park einen Pilz. Schau ihn nur an, fass ihn nicht an.',
        'Heb ein Stück Rinde hoch. Wohnt jemand darunter? Leg sie danach vorsichtig zurück.',
        'Riech am feuchten Waldboden. Wie duftet der Herbst?',
        'Such drei verschiedene Moose oder Flechten.'
      ],
      hands: [
        'Forme aus Knete einen Pilz mit Hut und Stiel.',
        'Leg aus Zapfen, Moos und Rinde ein kleines Waldbild.',
        'Mal einen Pilz von unten. Siehst du die feinen Lamellen?'
      ]
    },
    {
      id: 'he_laterne', sheet: 'ernte', name: 'Laternenweg', acc: 'den Laternenweg', to: 'zum Laternenweg', dat: 'dem Laternenweg',
      unlock: 8, color: '#a2683a', mix: { brief: 1, silben: 3, bild: 3 }, fest: 'Martini',
      intro: 'Es wird früh dunkel. Zu Martini gehen alle mit Laternen den Weg entlang und denken an Martin, der seinen Mantel geteilt hat. Hier lesen wir Briefe, legen Silben und finden Bilder zu Sätzen.',
      outdoor: [
        'Geh in der Dämmerung hinaus. Wo siehst du schon das erste Licht?',
        'Such einen Stern am Abendhimmel.',
        'Lauf langsam einen Weg entlang, so als ob du eine Laterne trägst.',
        'Schau, wo du heute etwas teilen kannst, zum Beispiel einen Apfel.'
      ],
      hands: [
        'Klebe buntes Seidenpapier auf ein Glas. Mit einem Teelicht und einem Erwachsenen wird es eine Laterne.',
        'Schneide aus Papier einen Mond und einen Stern für deine Laterne.',
        'Teile einen Apfel in zwei Hälften. Eine ist für dich, eine verschenkst du.'
      ]
    }
  );

  /* ---------- Die Geschichte: der Herbst im Obstgarten ---------- */
  C.story.push(
    { id: 'he0', sheet: 'obst', title: 'Der Herbst klopft an', need: 0, text: 'Eines Morgens ist die Luft anders. Sie ist kühl und klar, und sie riecht nach Äpfeln. {name} steht am Fenster. Draußen leuchten die ersten gelben Blätter. Eine Schwalbe sitzt auf der Leitung und schaut nach Süden. „Der Herbst ist da“, sagt der Wind leise. „Komm, ich zeige dir den Obstgarten. Dort wartet schon die Obstbäuerin.“ {name} zieht eine Jacke an und läuft hinaus, den schmalen Weg hinunter, durch das nasse Gras.' },
    { id: 'he1', sheet: 'obst', title: 'Unter den Apfelbäumen', need: 1, text: 'Auf der Wiese stehen alte Apfelbäume mit krummen Stämmen. Die Äpfel sind rot und gelb und rund. Manche liegen schon im Gras. Die Obstbäuerin steigt auf eine Leiter und pflückt vorsichtig, einen Apfel nach dem anderen. {name} hält den Korb. Bald ist er so schwer, dass beide ihn zusammen tragen. „Jeder Apfel war im Frühling eine Blüte“, sagt die Obstbäuerin. {name} beißt in einen Apfel. Er schmeckt nach Sonne und ist ganz saftig.' },
    { id: 'he2', sheet: 'obst', title: 'Die alte Presse', need: 2, text: 'Im Hof steht die Mostpresse. Sie ist aus dunklem Holz und schon sehr alt. Zuerst werden die Äpfel gewaschen. Dann werden sie klein gemahlen. Der Brei kommt in Tücher, und die Tücher kommen in die Presse. Die Obstbäuerin dreht an der großen Spindel, langsam und kräftig. Da läuft der Saft heraus, golden und trüb. {name} hält einen Becher darunter. Der Saft ist süß und kühl. Die Bienen summen um den Eimer, als wollten sie auch probieren.' },
    { id: 'he3', sheet: 'obst', title: 'Das Eichhörnchen', need: 3, text: 'An der Haselhecke raschelt es. Ein Eichhörnchen sitzt auf einem Ast. Es hat eine Nuss im Maul und einen buschigen Schwanz. Schnell springt es hinunter und gräbt ein Loch in die Erde. Hinein mit der Nuss, Erde darüber, fertig. „Das ist sein Vorrat für den Winter“, flüstert die Obstbäuerin. „Manche Nüsse findet es nicht wieder. Aus denen wachsen neue Haselsträucher.“ {name} lächelt. Ein Eichhörnchen pflanzt also auch Bäume, ganz ohne es zu wissen.' },
    { id: 'he4', sheet: 'obst', title: 'Der Silberzaun', need: 4, text: 'Am nächsten Morgen liegt Nebel über dem Garten. Alles ist weich und grau und still. Am alten Zaun hängen Spinnennetze. Auf jedem Faden sitzen kleine Tropfen aus Tau. Sie glitzern wie Perlen an einer Kette. In der Mitte eines Netzes wartet die Spinne. Sie rührt sich nicht. {name} geht ganz nah heran, aber nicht zu nah. „Wie hat sie das nur gemacht?“, fragt {name}. „Faden um Faden“, sagt der Wind, „Nacht für Nacht.“' },
    { id: 'he5', sheet: 'obst', title: 'Die Birnen', need: 5, text: 'Hinter der Scheune steht ein alter Birnbaum. Er ist größer als das Haus. Seine Birnen sind gelb und haben braune Pünktchen. Wenn der Wind weht, fällt eine herunter, plumps, ins Gras. Die Obstbäuerin legt die Birnen in eine flache Kiste. „Birnen sind empfindlich“, sagt sie. „Sie bekommen schnell braune Flecken.“ Im Keller stehen schon viele Kisten mit Äpfeln. Es riecht süß und ein bisschen nach Erde. Das ist der Vorrat für den Winter.' },
    { id: 'he6', sheet: 'obst', title: 'Michaeli', need: 6, text: 'Es ist Ende September. Heute ist Michaeli. Die Obstbäuerin erzählt von Michael, der mutig gegen einen Drachen kämpft. „Jeder Mensch kann ein bisschen mutig sein“, sagt sie. „Auch wenn er Angst hat.“ {name} denkt nach. Manchmal ist Lesen auch ein bisschen wie Mut haben. Man fängt an, auch wenn ein Wort schwer aussieht. Am Abend gibt es ein Brot, das wie ein Drache aussieht. Es hat Rosinen als Augen und einen Schwanz aus Zöpfen.' },
    { id: 'he7', sheet: 'obst', title: 'Auf dem Drachenhügel', need: 7, text: 'Auf dem Hügel weht ein kräftiger Wind. {name} hat einen Drachen gebaut, aus Papier, Stäben und Schnur. Sein Schwanz ist lang und hat bunte Schleifen. Zuerst fällt der Drache zweimal ins Gras. Dann packt ihn der Wind. Er steigt und steigt, höher als die Bäume. Die Schnur zieht und summt in der Hand. Oben tanzt der Drache am Himmel. {name} hält ihn fest und ist ganz still vor Freude. Der Wind singt dazu.' },
    { id: 'he8', sheet: 'obst', title: 'Die letzten Äpfel', need: 8, text: 'Die Bäume werden leer. Nur ganz oben hängen noch ein paar Äpfel. „Die lassen wir hängen“, sagt die Obstbäuerin. „Die sind für die Vögel und für den Igel.“ Unten im Gras liegt ein Apfel mit einem Loch. Eine Wespe sitzt darin und nascht. Die Blätter fallen jetzt jeden Tag. Sie sind gelb, rot und braun. {name} sammelt die schönsten und presst sie in einem dicken Buch. So bleibt ein Stück Herbst für immer.' },
    { id: 'he9', sheet: 'obst', title: 'Abend im Obstgarten', need: 9, text: 'Die Ernte im Obstgarten ist vorbei. Im Keller stehen die Kisten mit Äpfeln und Birnen. Auf dem Regal leuchten Gläser mit Apfelmus und Saft. Die Obstbäuerin setzt sich auf die Bank vor dem Haus. {name} setzt sich dazu. Die Sonne geht früher unter als im Sommer. Der Himmel wird orange und dann rosa. „Danke für deine Hilfe“, sagt die Obstbäuerin. Hinter dem Hügel liegen die Felder. Dort wird jetzt auch geerntet.' }
  );

  /* ---------- Die Geschichte: auf den Erntefeldern bis Martini ---------- */
  C.story.push(
    { id: 'he10', sheet: 'ernte', title: 'Über den Hügel', need: 0, text: '{name} geht über den Hügel. Unten liegen die Felder wie eine große Decke aus Flicken. Manche sind braun, manche gelb, manche noch grün. Ein Traktor brummt in der Ferne, und hinter ihm fliegen die Krähen. Am Feldrand steht der Bauer mit einer Mütze auf dem Kopf. Er winkt. „Du kommst genau richtig“, ruft er. „Heute holen wir die Kartoffeln aus der Erde. Hilfst du mit?“ {name} nickt und läuft den Hang hinunter, bis zum Acker.' },
    { id: 'he11', sheet: 'ernte', title: 'Die Kartoffeln', need: 1, text: 'Der Bauer lockert die Erde mit einer Grabegabel. {name} kniet sich hin und gräbt mit den Händen. Da ist eine Kartoffel! Und noch eine, und noch eine. Unter einer einzigen Pflanze liegen viele Kartoffeln versteckt, große und kleine. Die Erde ist kühl und krümelig. Bald ist der Korb voll. {name} hat schwarze Finger und rote Wangen. Ein Regenwurm windet sich zurück in die Erde. „Danke, dass du den Boden locker machst“, sagt {name} leise.' },
    { id: 'he12', sheet: 'ernte', title: 'Das Kartoffelfeuer', need: 2, text: 'Am Abend wird am Feldrand ein kleines Feuer gemacht. Ein Erwachsener passt gut darauf auf. Das trockene Kraut knistert, und der Rauch steigt in den Himmel. Ein paar Kartoffeln liegen in der Glut. Nach einer Weile holt der Bauer sie mit einem langen Stock heraus. Die Schale ist schwarz, aber innen ist die Kartoffel weich und heiß. {name} pustet und pustet. Dann schmeckt sie wunderbar, mit ein bisschen Salz. Über dem Feld geht der Mond auf.' },
    { id: 'he13', sheet: 'ernte', title: 'Die Erntekrone', need: 3, text: 'In der Scheune binden alle eine Erntekrone. Sie ist aus Weizen, Roggen, Gerste und Hafer. Bunte Bänder hängen daran und flattern, wenn jemand die Tür öffnet. {name} bindet kleine Bündel aus Ähren mit einem Faden zusammen. Die Ähren kitzeln an den Händen. Am Ende wird die Krone unter das Dach gehängt. Sie ist schön und golden. „Sie erinnert uns daran, wie viel gewachsen ist“, sagt die Bäuerin. „Und wie viele geholfen haben.“' },
    { id: 'he14', sheet: 'ernte', title: 'Erntedank', need: 4, text: 'Heute ist Erntedank. Auf einem langen Tisch liegt alles, was gewachsen ist. Da sind Kürbisse, Äpfel, Kartoffeln, Möhren, Kohl und ein großes, rundes Brot. Alle stehen um den Tisch und sind einen Moment ganz still. Dann sagt jeder, wofür er dankbar ist. {name} denkt an die Sonne, den Regen und die Erde. Und an die vielen Hände, die geholfen haben. „Ich bin dankbar für den Apfel“, sagt {name}. „Und für euch.“' },
    { id: 'he15', sheet: 'ernte', title: 'Die Kraniche', need: 5, text: 'Auf der feuchten Wiese stehen große graue Vögel. Sie haben lange Beine und einen roten Fleck auf dem Kopf. Es sind Kraniche. Sie ruhen sich aus und fressen. Plötzlich rufen sie alle zugleich, laut und hell. Dann laufen sie los, breiten die Flügel aus und steigen auf. Am Himmel bilden sie einen großen Keil. {name} schaut ihnen lange nach. „Kommt gut an“, ruft {name}. „Und kommt im Frühling wieder.“ Dann ist es still auf der Wiese.' },
    { id: 'he16', sheet: 'ernte', title: 'Im Nebelwald', need: 6, text: 'Im Wald ist es feucht. Zwischen den Bäumen hängt der Nebel. Unter dem Laub wachsen Pilze, braune, weiße und einer mit rotem Hut und weißen Punkten. „Der ist giftig“, sagt die Försterin. „Schau ihn nur an.“ Sie kennt alle Pilze. Nur mit ihr darf {name} welche für die Suppe sammeln. Die anderen lassen sie stehen. Ein Pilz ist auch Futter für die Schnecken und ein Dach für die Käfer. Der Wald braucht ihn.' },
    { id: 'he17', sheet: 'ernte', title: 'Laternen basteln', need: 7, text: 'Draußen wird es jetzt früh dunkel. Am Küchentisch bastelt {name} eine Laterne. Es gibt Papier, Kleister und buntes Seidenpapier in Gelb, Orange und Rot. {name} klebt Blätter und einen Mond darauf. Die Finger kleben ein bisschen. Am Abend stellt ein Erwachsener ein kleines Licht hinein. Da leuchtet die Laterne von innen, warm wie ein Herbstblatt in der Sonne. {name} trägt sie durch das dunkle Haus und summt ein Lied. Das Licht wandert mit.' },
    { id: 'he18', sheet: 'ernte', title: 'Martini', need: 8, text: 'Heute ist Martini. Am Abend gehen alle mit ihren Laternen den Weg entlang. Die Lichter schaukeln, und alle singen. Am Feuer erzählt die Bäuerin von Martin. An einem kalten Tag sah er einen Mann, der fror. Da teilte Martin seinen Mantel mit dem Schwert in zwei Hälften. Eine Hälfte gab er dem Mann. {name} hat ein Hörnchen aus süßem Teig. {name} bricht es in zwei Teile und gibt einen ab. Geteilt schmeckt es doppelt gut.' },
    { id: 'he19', sheet: 'ernte', title: 'Der erste Frost', need: 9, text: 'Am Morgen ist die Wiese weiß. Auf jedem Grashalm sitzt Raureif. Die Pfützen haben eine dünne Haut aus Eis. Die Felder sind leer, und die Bäume sind fast kahl. Im Keller liegen die Kartoffeln, die Äpfel und die Nüsse. Im Holzschuppen ist das Brennholz gestapelt. Der Igel schläft im Laubhaufen. {name} atmet die kalte Luft ein und sieht eine kleine weiße Wolke. Der Herbst hat alles gut verwahrt. Bald kommt der Winter.' }
  );

  /* ---------- Aufgaben ---------- */

  /* ===== Apfelwiese: Bild zum Satz ===== */
  add('bild', 'he_apfel', [
    { id: 'hebild1', lvl: 1, s: 'Der Apfel ist rot.', opts: ['🍎', '🍏', '🍐'], ok: 0 },
    { id: 'hebild2', lvl: 1, s: 'Die Birne ist gelb.', opts: ['🍐', '🍎', '🍇'], ok: 0 },
    { id: 'hebild3', lvl: 1, s: 'Im Korb sind Äpfel.', opts: ['🧺🍎', '🧺🍐', '🧺🥔'], ok: 0 },
    { id: 'hebild4', lvl: 1, s: 'Ein Igel schläft.', opts: ['🦔💤', '🐿️💤', '🦔🍎'], ok: 0 },
    { id: 'hebild5', lvl: 1, s: 'Der Wurm ist im Apfel.', opts: ['🍎🐛', '🍐🐛', '🍎🐝'], ok: 0 },
    { id: 'hebild6', lvl: 1, s: 'Die Sonne scheint auf den Baum.', opts: ['☀️🌳', '🌧️🌳', '🌙🌳'], ok: 0 },
    { id: 'hebild7', lvl: 1, s: 'Es regnet auf den Baum.', opts: ['🌧️🌳', '☀️🌳', '❄️🌳'], ok: 0 },
    { id: 'hebild8', lvl: 1, s: 'Die Biene sitzt am Apfel.', opts: ['🐝🍎', '🐞🍎', '🐝🍐'], ok: 0 },
    { id: 'hebild9', lvl: 2, s: 'Der Vogel pickt an einem Apfel.', opts: ['🐦🍎', '🐦🌰', '🐝🍎'], ok: 0 },
    { id: 'hebild10', lvl: 2, s: 'Zwei Äpfel liegen im Gras.', opts: ['🍎🍎', '🍎', '🍎🍎🍎'], ok: 0 },
    { id: 'hebild11', lvl: 2, s: 'Die Blätter werden gelb und rot.', opts: ['🍂🍁', '🌿🍃', '❄️⛄'], ok: 0 },
    { id: 'hebild12', lvl: 2, s: 'Der Wind weht die Blätter fort.', opts: ['🌬️🍂', '☀️🌻', '🌧️☂️'], ok: 0 },
    { id: 'hebild13', lvl: 2, s: 'Ein Eichhörnchen sitzt im Apfelbaum.', opts: ['🐿️🌳', '🦔🌳', '🐦🌳'], ok: 0 },
    { id: 'hebild14', lvl: 2, s: 'Wir tragen den Korb nach Hause.', opts: ['🧺🏡', '🧺🌳', '📦🏡'], ok: 0 },
    { id: 'hebild15', lvl: 2, s: 'Am Abend scheint der Mond über der Wiese.', opts: ['🌙🌳', '☀️🌳', '🌈🌳'], ok: 0 },
    { id: 'hebild16', lvl: 2, s: 'Die Katze schläft unter dem Baum.', opts: ['🐈🌳', '🐕🌳', '🐈🏡'], ok: 0 },
    { id: 'hebild17', lvl: 3, s: 'Die Obstbäuerin pflückt Birnen. Sie legt sie vorsichtig in eine Kiste.', opts: ['🍐📦', '🍎📦', '🍐🧺'], ok: 0 },
    { id: 'hebild18', lvl: 3, s: 'Unter dem Baum liegt ein Apfel. Ein Igel schnuppert daran.', opts: ['🦔🍎', '🐿️🍎', '🦔🍄'], ok: 0 },
    { id: 'hebild19', lvl: 3, s: 'Der Himmel ist grau. Es regnet, und die Äpfel glänzen nass.', opts: ['🌧️🍎', '☀️🍎', '🌧️🍐'], ok: 0 },
    { id: 'hebild20', lvl: 3, s: 'Im Apfel wohnt ein kleiner Wurm. Er hat ein Loch hineingebohrt.', opts: ['🐛🍎', '🐛🍐', '🐌🍎'], ok: 0 },
    { id: 'hebild21', lvl: 3, s: 'Heute ernten wir keine Äpfel. Wir pflücken nur Birnen.', opts: ['🍐🍐', '🍎🍎', '🍎🍐'], ok: 0 },
    { id: 'hebild22', lvl: 3, s: 'Die Sonne ist untergegangen. Am Himmel leuchten der Mond und ein Stern.', opts: ['🌙⭐', '☀️⭐', '🌙🌧️'], ok: 0 },
    { id: 'hebild23', lvl: 3, s: 'Die Bienen summen um das Fallobst. Sie mögen den süßen Saft.', opts: ['🐝🍎', '🐞🍎', '🐝🌸'], ok: 0 },
    { id: 'hebild24', lvl: 3, s: 'Ein Vogel und ein Eichhörnchen teilen sich einen Apfel. Beide knabbern daran.', opts: ['🐦🍎🐿️', '🐦🍎', '🐿️🍎'], ok: 0 }
  ]);

  /* ===== Apfelwiese: Wort legen ===== */
  add('legen', 'he_apfel', [
    { id: 'helegen1', lvl: 1, w: 'Korb', e: '🧺' },
    { id: 'helegen2', lvl: 1, w: 'Wurm', e: '🐛' },
    { id: 'helegen3', lvl: 1, w: 'Saft', e: '🧃' },
    { id: 'helegen4', lvl: 1, w: 'Obst', e: '🍎' },
    { id: 'helegen5', lvl: 1, w: 'Laub', e: '🍂' },
    { id: 'helegen6', lvl: 1, w: 'Rinde' },
    { id: 'helegen7', lvl: 1, w: 'Kern' },
    { id: 'helegen8', lvl: 1, w: 'Zweig' },
    { id: 'helegen9', lvl: 2, w: 'Apfel', e: '🍎' },
    { id: 'helegen10', lvl: 2, w: 'Birne', e: '🍐' },
    { id: 'helegen11', lvl: 2, w: 'Leiter' },
    { id: 'helegen12', lvl: 2, w: 'Wiese', e: '🌼' },
    { id: 'helegen13', lvl: 2, w: 'Kiste', e: '📦' },
    { id: 'helegen14', lvl: 2, w: 'Ernte', e: '🧺' },
    { id: 'helegen15', lvl: 2, w: 'Stamm', e: '🌳' },
    { id: 'helegen16', lvl: 3, w: 'Ap|fel|baum', e: '🌳', decoy: 'p' },
    { id: 'helegen17', lvl: 3, w: 'Fall|obst', e: '🍏', decoy: 'w' },
    { id: 'helegen18', lvl: 3, w: 'Obst|wie|se', e: '🍎', decoy: 'p' },
    { id: 'helegen19', lvl: 3, w: 'Ap|fel|kern', decoy: 'b' },
    { id: 'helegen20', lvl: 3, w: 'Ern|te|korb', e: '🧺', decoy: 'd' },
    { id: 'helegen21', lvl: 3, w: 'Herbst|wind', e: '🌬️', decoy: 'p' },
    { id: 'helegen22', lvl: 3, w: 'Bir|nen|baum', e: '🍐', decoy: 'p' }
  ]);

  /* ===== Apfelwiese: B oder P am Anfang ===== */
  add('anlaut', 'he_apfel', [
    { id: 'heanlaut1', lvl: 1, w: 'Papier', e: '📄' },
    { id: 'heanlaut2', lvl: 1, w: 'Bock', e: '🐐' },
    { id: 'heanlaut3', lvl: 1, w: 'Blätter', e: '🍂' },
    { id: 'heanlaut4', lvl: 1, w: 'Pflug' },
    { id: 'heanlaut5', lvl: 1, w: 'Busch' },
    { id: 'heanlaut6', lvl: 1, w: 'Pelz' },
    { id: 'heanlaut7', lvl: 1, w: 'Pappel' },
    { id: 'heanlaut8', lvl: 2, w: 'Buch|e|cker' },
    { id: 'heanlaut9', lvl: 2, w: 'Bus|sard' },
    { id: 'heanlaut10', lvl: 2, w: 'Birn|baum' },
    { id: 'heanlaut11', lvl: 2, w: 'Brenn|holz' },
    { id: 'heanlaut12', lvl: 2, w: 'Pfif|fer|ling' },
    { id: 'heanlaut13', lvl: 2, w: 'Pfef|fer' },
    { id: 'heanlaut14', lvl: 3, s: 'Die Äpfel _urzeln vom Baum.', w: 'purzeln' },
    { id: 'heanlaut15', lvl: 3, s: 'Die Kinder _asteln Laternen.', w: 'basteln' },
    { id: 'heanlaut16', lvl: 3, s: 'Am Weg wachsen _rombeeren.', w: 'Brombeeren' },
    { id: 'heanlaut17', lvl: 3, s: 'Der Wind _läst kräftig.', w: 'bläst' },
    { id: 'heanlaut18', lvl: 3, s: 'Die Kastanien _latzen auf.', w: 'platzen' },
    { id: 'heanlaut19', lvl: 3, s: 'Die Kinder _flücken Äpfel.', w: 'pflücken' },
    { id: 'heanlaut20', lvl: 3, s: 'Das Laub ist _unt.', w: 'bunt' }
  ]);

  /* ===== Mostpresse: Rezept ===== */
  add('rezept', 'he_presse', [
    { id: 'herezept1', lvl: 1, title: 'Apfelschorle', text: 'Wir brauchen Apfelsaft und Wasser.',
      things: [{ id: 'saft', e: '🧃', label: 'Apfelsaft' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'salz', e: '🧂', label: 'Salz' }],
      need: ['saft', 'wasser'] },
    { id: 'herezept2', lvl: 1, title: 'Apfelmus', text: 'Wir brauchen Äpfel und Honig.',
      things: [{ id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'birne', e: '🍐', label: 'Birnen' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'ei', e: '🥚', label: 'Ei' }],
      need: ['apfel', 'honig'] },
    { id: 'herezept3', lvl: 1, title: 'Obstteller', text: 'Wir brauchen Äpfel und Trauben.',
      things: [{ id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'trauben', e: '🍇', label: 'Trauben' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffel' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'milch', e: '🥛', label: 'Milch' }],
      need: ['apfel', 'trauben'] },
    { id: 'herezept4', lvl: 1, title: 'Honigmilch', text: 'Wir brauchen warme Milch und Honig.',
      things: [{ id: 'milch', e: '🥛', label: 'Milch' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }],
      need: ['milch', 'honig'] },
    { id: 'herezept5', lvl: 2, title: 'Bratapfel', text: 'Wir brauchen einen Apfel, Honig und Nüsse.',
      things: [{ id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'nuesse', e: '🌰', label: 'Nüsse' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffel' }, { id: 'ei', e: '🥚', label: 'Ei' }, { id: 'salz', e: '🧂', label: 'Salz' }],
      need: ['apfel', 'honig', 'nuesse'] },
    { id: 'herezept6', lvl: 2, title: 'Obstsalat', text: 'Wir schneiden Äpfel, Birnen und Trauben.',
      things: [{ id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'birne', e: '🍐', label: 'Birnen' }, { id: 'trauben', e: '🍇', label: 'Trauben' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }],
      need: ['apfel', 'birne', 'trauben'] },
    { id: 'herezept7', lvl: 2, title: 'Pfannkuchen', text: 'Wir brauchen Milch, Eier und Mehl.',
      things: [{ id: 'milch', e: '🥛', label: 'Milch' }, { id: 'ei', e: '🥚', label: 'Eier' }, { id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'trauben', e: '🍇', label: 'Trauben' }],
      need: ['milch', 'ei', 'mehl'] },
    { id: 'herezept8', lvl: 2, title: 'Apfelquark', text: 'Wir rühren Quark mit Äpfeln und Honig.',
      things: [{ id: 'quark', e: '🥣', label: 'Quark' }, { id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffel' }],
      need: ['quark', 'apfel', 'honig'] },
    { id: 'herezept9', lvl: 2, title: 'Birnenkompott', text: 'Wir kochen Birnen mit Wasser und Honig.',
      things: [{ id: 'birne', e: '🍐', label: 'Birnen' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }],
      need: ['birne', 'wasser', 'honig'] },
    { id: 'herezept10', lvl: 3, title: 'Apfelpfannkuchen', text: 'Zuerst rühren wir Mehl, Milch und Eier zu einem Teig. Dann legen wir Apfelscheiben hinein.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'ei', e: '🥚', label: 'Eier' }, { id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }],
      need: ['mehl', 'milch', 'ei', 'apfel'] },
    { id: 'herezept11', lvl: 3, title: 'Herbstpunsch', text: 'Wir machen Apfelsaft warm. Dazu kommen ein Löffel Honig und eine Scheibe Zitrone.',
      things: [{ id: 'saft', e: '🧃', label: 'Apfelsaft' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffel' }],
      need: ['saft', 'honig', 'zitrone'] },
    { id: 'herezept12', lvl: 3, title: 'Apfelringe', text: 'Wir schneiden Äpfel in Ringe. Wir legen sie kurz in Wasser mit Zitrone. Dann trocknen sie im Ofen.',
      things: [{ id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'birne', e: '🍐', label: 'Birnen' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'ei', e: '🥚', label: 'Ei' }],
      need: ['apfel', 'zitrone', 'wasser'] },
    { id: 'herezept13', lvl: 3, title: 'Apfelkuchen', text: 'Für den Teig brauchen wir Mehl, Butter und Eier. Obendrauf kommen Äpfel. Milch brauchen wir heute nicht.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'ei', e: '🥚', label: 'Eier' }, { id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }],
      need: ['mehl', 'butter', 'ei', 'apfel'] },
    { id: 'herezept14', lvl: 3, title: 'Herbstmüsli', text: 'Wir nehmen Haferflocken und Milch. Dazu schneiden wir einen Apfel und streuen Nüsse darüber.',
      things: [{ id: 'hafer', e: '🥣', label: 'Haferflocken' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'nuesse', e: '🌰', label: 'Nüsse' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffel' }, { id: 'salz', e: '🧂', label: 'Salz' }],
      need: ['hafer', 'milch', 'apfel', 'nuesse'] }
  ]);

  /* ===== Mostpresse: Was kommt zuerst? ===== */
  add('folge', 'he_presse', [
    { id: 'hefolge1', lvl: 1, steps: ['Wir pflücken die Äpfel.', 'Wir waschen die Äpfel.', 'Wir pressen den Saft.'] },
    { id: 'hefolge2', lvl: 1, steps: ['Der Apfel hängt am Baum.', 'Er fällt ins Gras.', 'Ich hebe ihn auf.'] },
    { id: 'hefolge3', lvl: 1, steps: ['Ich nehme einen Becher.', 'Ich gieße Saft hinein.', 'Dann trinke ich.'] },
    { id: 'hefolge4', lvl: 1, steps: ['Eine Biene kommt geflogen.', 'Sie setzt sich auf den Eimer.', 'Dann fliegt sie fort.'] },
    { id: 'hefolge5', lvl: 1, steps: ['Im Frühling blüht der Baum.', 'Im Sommer wachsen die Äpfel.', 'Im Herbst sind sie reif.'] },
    { id: 'hefolge6', lvl: 1, steps: ['Mama schält den Apfel.', 'Sie schneidet ihn klein.', 'Wir essen die Stücke.'] },
    { id: 'hefolge7', lvl: 2, steps: ['Zuerst werden die Äpfel gewaschen.', 'Dann werden sie klein gemahlen.', 'Danach kommt der Brei in die Presse.', 'Zum Schluss läuft der Saft heraus.'] },
    { id: 'hefolge8', lvl: 2, steps: ['Wir legen Äpfel in einen Topf.', 'Wir kochen sie, bis sie weich sind.', 'Dann rühren wir alles zu Mus.'] },
    { id: 'hefolge9', lvl: 2, steps: ['Die Flaschen werden gespült.', 'Der Saft wird heiß gemacht.', 'Wir füllen ihn in die Flaschen.', 'Die Flaschen kommen in den Keller.'] },
    { id: 'hefolge10', lvl: 2, steps: ['Die Wespe findet einen Apfel.', 'Sie nascht vom süßen Saft.', 'Dann fliegt sie satt davon.'] },
    { id: 'hefolge11', lvl: 2, steps: ['Die Bäuerin dreht an der Spindel.', 'Die Presse drückt fest auf den Brei.', 'Golden tropft der Saft in den Eimer.'] },
    { id: 'hefolge12', lvl: 3, steps: ['Im Frühling summen Bienen in den Apfelblüten.', 'Aus jeder Blüte wird ein kleiner, grüner Apfel.', 'Den ganzen Sommer lang wächst er in der Sonne.', 'Im Herbst ist er rot und süß und wird gepflückt.'] },
    { id: 'hefolge13', lvl: 3, steps: ['Am Morgen holen wir die Kisten aus der Scheune.', 'Wir sammeln das Fallobst von der Wiese.', 'Mittags rattert die Mühle und mahlt die Äpfel.', 'Am Abend stehen viele volle Flaschen im Hof.'] },
    { id: 'hefolge14', lvl: 3, steps: ['Wir schälen die Äpfel und stechen das Kerngehäuse aus.', 'Dann schneiden wir sie in dünne Ringe.', 'Wir fädeln die Ringe auf eine Schnur.', 'Nach ein paar Tagen sind sie trocken und süß.'] },
    { id: 'hefolge15', lvl: 3, steps: ['Ein Erwachsener schneidet oben einen Deckel vom Apfel.', 'Wir füllen ihn mit Nüssen und Honig.', 'Der Apfel brät eine halbe Stunde im Ofen.', 'Dann duftet die ganze Küche.'] },
    { id: 'hefolge16', lvl: 3, steps: ['Der Saft ist fertig gepresst.', 'In den Tüchern bleiben nur feste Reste übrig.', 'Diese Reste heißen Trester.', 'Die Bäuerin bringt den Trester ihren Schafen.'] }
  ]);

  /* ===== Mostpresse: Wortbild ===== */
  add('wortbild', 'he_presse', [
    { id: 'hewortbild1', lvl: 1, w: 'Saft', opts: ['Saft', 'Safd', 'Sapht'], e: '🧃' },
    { id: 'hewortbild2', lvl: 1, w: 'Most', opts: ['Most', 'Mosd', 'Mohst'] },
    { id: 'hewortbild3', lvl: 1, w: 'Obst', opts: ['Obst', 'Opst', 'Obsd'], e: '🍎' },
    { id: 'hewortbild4', lvl: 1, w: 'Korb', opts: ['Korb', 'Korp', 'Kob'], e: '🧺' },
    { id: 'hewortbild5', lvl: 1, w: 'Kern', opts: ['Kern', 'Kärn', 'Kehrn'] },
    { id: 'hewortbild6', lvl: 1, w: 'süß', opts: ['süß', 'süs', 'sühs'], e: '🍯' },
    { id: 'hewortbild7', lvl: 1, w: 'Glas', opts: ['Glas', 'Glaß', 'Klas'] },
    { id: 'hewortbild8', lvl: 1, w: 'Eimer', opts: ['Eimer', 'Aimer', 'Eima'] },
    { id: 'hewortbild9', lvl: 1, w: 'Brei', opts: ['Brei', 'Brai', 'Breih'] },
    { id: 'hewortbild10', lvl: 1, w: 'Tuch', opts: ['Tuch', 'Tug', 'Tuh'] },
    { id: 'hewortbild11', lvl: 2, w: 'Presse', opts: ['Presse', 'Prese', 'Bresse'] },
    { id: 'hewortbild12', lvl: 2, w: 'Flasche', opts: ['Flasche', 'Flache', 'Vlasche'] },
    { id: 'hewortbild13', lvl: 2, w: 'Spindel', opts: ['Spindel', 'Schpindel', 'Spintel'] },
    { id: 'hewortbild14', lvl: 2, w: 'Wespe', opts: ['Wespe', 'Weschpe', 'Vespe'] },
    { id: 'hewortbild15', lvl: 2, w: 'Keller', opts: ['Keller', 'Keler', 'Käller'] },
    { id: 'hewortbild16', lvl: 2, w: 'Becher', opts: ['Becher', 'Bescher', 'Becha'] },
    { id: 'hewortbild17', lvl: 2, w: 'Apfelmus', opts: ['Apfelmus', 'Apfelmuß', 'Abfelmus'] },
    { id: 'hewortbild18', lvl: 2, w: 'Birne', opts: ['Birne', 'Bierne', 'Pirne'], e: '🍐' },
    { id: 'hewortbild19', lvl: 2, w: 'Schale', opts: ['Schale', 'Schahle', 'Schalle'] },
    { id: 'hewortbild20', lvl: 2, w: 'Holz', opts: ['Holz', 'Hols', 'Hollz'] },
    { id: 'hewortbild21', lvl: 3, w: 'Mostpresse', opts: ['Mostpresse', 'Mostprese', 'Mosdpresse'] },
    { id: 'hewortbild22', lvl: 3, w: 'Apfelsaft', opts: ['Apfelsaft', 'Apfelsafd', 'Apfelsaaft'], e: '🧃' },
    { id: 'hewortbild23', lvl: 3, w: 'Kerngehäuse', opts: ['Kerngehäuse', 'Kerngeheuse', 'Kerngehäuße'] },
    { id: 'hewortbild24', lvl: 3, w: 'Fallobst', opts: ['Fallobst', 'Falobst', 'Fallopst'] },
    { id: 'hewortbild25', lvl: 3, w: 'Holzfass', opts: ['Holzfass', 'Holzfaß', 'Holzfas'] },
    { id: 'hewortbild26', lvl: 3, w: 'Saftflasche', opts: ['Saftflasche', 'Saftflache', 'Saftvlasche'] },
    { id: 'hewortbild27', lvl: 3, w: 'Apfelernte', opts: ['Apfelernte', 'Apfelärnte', 'Apfelerente'], e: '🍎' },
    { id: 'hewortbild28', lvl: 3, w: 'Bratapfel', opts: ['Bratapfel', 'Bratabfel', 'Brattapfel'] },
    { id: 'hewortbild29', lvl: 3, w: 'Vorratskeller', opts: ['Vorratskeller', 'Forratskeller', 'Vorratskeler'] },
    { id: 'hewortbild30', lvl: 3, w: 'Erntezeit', opts: ['Erntezeit', 'Erntezeid', 'Ärntezeit'] }
  ]);

  /* ===== Haselhecke: Lagewörter ===== */
  add('praep', 'he_hasel', [
    { id: 'hepraep1', lvl: 1, s: 'Die Nuss liegt auf dem Blatt.', obj: { e: '🌰', t: 'Nuss' }, ref: { e: '🍂', t: 'Blatt' }, ok: 'auf', opts: ['auf', 'unter', 'neben'] },
    { id: 'hepraep2', lvl: 1, s: 'Der Igel liegt unter dem Strauch.', obj: { e: '🦔', t: 'Igel' }, ref: { e: '🌳', t: 'Strauch' }, ok: 'unter', opts: ['unter', 'auf', 'neben'] },
    { id: 'hepraep3', lvl: 1, s: 'Das Eichhörnchen sitzt auf dem Baum.', obj: { e: '🐿️', t: 'Eichhörnchen' }, ref: { e: '🌳', t: 'Baum' }, ok: 'auf', opts: ['auf', 'unter', 'neben'] },
    { id: 'hepraep4', lvl: 1, s: 'Der Apfel liegt neben dem Korb.', obj: { e: '🍎', t: 'Apfel' }, ref: { e: '🧺', t: 'Korb' }, ok: 'neben', opts: ['neben', 'auf', 'unter'] },
    { id: 'hepraep5', lvl: 1, s: 'Die Maus sitzt neben der Nuss.', obj: { e: '🐁', t: 'Maus' }, ref: { e: '🌰', t: 'Nuss' }, ok: 'neben', opts: ['neben', 'auf', 'unter'] },
    { id: 'hepraep6', lvl: 1, s: 'Der Vogel sitzt auf dem Haus.', obj: { e: '🐦', t: 'Vogel' }, ref: { e: '🏡', t: 'Haus' }, ok: 'auf', opts: ['auf', 'neben', 'unter'] },
    { id: 'hepraep7', lvl: 1, s: 'Der Pilz steht unter dem Baum.', obj: { e: '🍄', t: 'Pilz' }, ref: { e: '🌳', t: 'Baum' }, ok: 'unter', opts: ['unter', 'auf', 'neben'] },
    { id: 'hepraep8', lvl: 1, s: 'Ein Blatt liegt auf dem Igel.', obj: { e: '🍂', t: 'Blatt' }, ref: { e: '🦔', t: 'Igel' }, ok: 'auf', opts: ['auf', 'neben', 'unter'] },
    { id: 'hepraep9', lvl: 1, s: 'Die Schnecke ist neben dem Pilz.', obj: { e: '🐌', t: 'Schnecke' }, ref: { e: '🍄', t: 'Pilz' }, ok: 'neben', opts: ['neben', 'auf', 'unter'] },
    { id: 'hepraep10', lvl: 2, s: 'Die Nüsse sind im Korb.', obj: { e: '🌰', t: 'Nüsse' }, ref: { e: '🧺', t: 'Korb' }, ok: 'in', opts: ['in', 'neben', 'auf'] },
    { id: 'hepraep11', lvl: 2, s: 'Das Eichhörnchen versteckt sich hinter dem Baum.', obj: { e: '🐿️', t: 'Eichhörnchen' }, ref: { e: '🌳', t: 'Baum' }, ok: 'hinter', opts: ['hinter', 'vor', 'neben'] },
    { id: 'hepraep12', lvl: 2, s: 'Der Igel steht vor dem Laubhaufen.', obj: { e: '🦔', t: 'Igel' }, ref: { e: '🍂', t: 'Laubhaufen' }, ok: 'vor', opts: ['vor', 'hinter', 'auf'] },
    { id: 'hepraep13', lvl: 2, s: 'Der Apfel liegt in der Schale.', obj: { e: '🍎', t: 'Apfel' }, ref: { e: '🥣', t: 'Schale' }, ok: 'in', opts: ['in', 'neben', 'unter'] },
    { id: 'hepraep14', lvl: 2, s: 'Die Maus sitzt vor dem Haus.', obj: { e: '🐁', t: 'Maus' }, ref: { e: '🏡', t: 'Haus' }, ok: 'vor', opts: ['vor', 'hinter', 'auf'] },
    { id: 'hepraep15', lvl: 2, s: 'Der Fuchs schaut hinter dem Haselstrauch hervor.', obj: { e: '🦊', t: 'Fuchs' }, ref: { e: '🌳', t: 'Haselstrauch' }, ok: 'hinter', opts: ['hinter', 'vor', 'auf'] },
    { id: 'hepraep16', lvl: 2, s: 'Der Käfer krabbelt vor dem Blatt.', obj: { e: '🐞', t: 'Käfer' }, ref: { e: '🍃', t: 'Blatt' }, ok: 'vor', opts: ['vor', 'hinter', 'unter'] },
    { id: 'hepraep17', lvl: 2, s: 'Die Raupe sitzt im Apfel.', obj: { e: '🐛', t: 'Raupe' }, ref: { e: '🍎', t: 'Apfel' }, ok: 'in', opts: ['in', 'auf', 'neben'] },
    { id: 'hepraep18', lvl: 2, s: 'Die Kastanie liegt hinter dem Pilz.', obj: { e: '🌰', t: 'Kastanie' }, ref: { e: '🍄', t: 'Pilz' }, ok: 'hinter', opts: ['hinter', 'vor', 'neben'] },
    { id: 'hepraep19', lvl: 3, s: 'Über der Hecke fliegt ein Vogel. Er sucht rote Beeren.', obj: { e: '🐦', t: 'Vogel' }, ref: { e: '🌳', t: 'Hecke' }, ok: 'über', opts: ['über', 'unter', 'neben'] },
    { id: 'hepraep20', lvl: 3, s: 'Zwischen den Bäumen steht ein Reh. Es lauscht.', obj: { e: '🦌', t: 'Reh' }, ref: { e: '🌳', t: 'Baum' }, ok: 'zwischen', opts: ['zwischen', 'neben', 'vor'] },
    { id: 'hepraep21', lvl: 3, s: 'Das Eichhörnchen sitzt zwischen zwei Sträuchern. Es knabbert an einer Nuss.', obj: { e: '🐿️', t: 'Eichhörnchen' }, ref: { e: '🌳', t: 'Strauch' }, ok: 'zwischen', opts: ['zwischen', 'hinter', 'neben'] },
    { id: 'hepraep22', lvl: 3, s: 'Über dem Wald zieht eine Wolke. Bald regnet es.', obj: { e: '☁️', t: 'Wolke' }, ref: { e: '🌲', t: 'Wald' }, ok: 'über', opts: ['über', 'vor', 'hinter'] },
    { id: 'hepraep23', lvl: 3, s: 'Der Igel rollt sich zusammen. Er liegt hinter dem Kürbis.', obj: { e: '🦔', t: 'Igel' }, ref: { e: '🎃', t: 'Kürbis' }, ok: 'hinter', opts: ['hinter', 'vor', 'neben', 'auf'] },
    { id: 'hepraep24', lvl: 3, s: 'Ein Marienkäfer krabbelt auf den Apfel. Dort ruht er sich aus.', obj: { e: '🐞', t: 'Marienkäfer' }, ref: { e: '🍎', t: 'Apfel' }, ok: 'auf', opts: ['auf', 'unter', 'in', 'neben'] },
    { id: 'hepraep25', lvl: 3, s: 'Zwischen zwei Nüssen liegt ein Blatt. Es ist rot.', obj: { e: '🍁', t: 'Blatt' }, ref: { e: '🌰', t: 'Nuss' }, ok: 'zwischen', opts: ['zwischen', 'auf', 'neben'] },
    { id: 'hepraep26', lvl: 3, s: 'Die Eule sitzt im Baum. Nur ihre Augen leuchten.', obj: { e: '🦉', t: 'Eule' }, ref: { e: '🌳', t: 'Baum' }, ok: 'in', opts: ['in', 'unter', 'neben'] }
  ]);

  /* ===== Haselhecke: ie oder ei ===== */
  add('ieei', 'he_hasel', [
    { id: 'heieei1', lvl: 1, w: 'Spieß' }, { id: 'heieei2', lvl: 1, w: 'Tiefe' }, { id: 'heieei3', lvl: 1, w: 'Heide' },
    { id: 'heieei4', lvl: 1, w: 'Kiesel' }, { id: 'heieei5', lvl: 1, w: 'Weiher' }, { id: 'heieei6', lvl: 1, w: 'leicht' },
    { id: 'heieei7', lvl: 1, w: 'Pfeil' }, { id: 'heieei8', lvl: 1, w: 'Schleife' }, { id: 'heieei9', lvl: 1, w: 'Seite' },
    { id: 'heieei10', lvl: 2, w: 'Rie|sen|kür|bis' }, { id: 'heieei11', lvl: 2, w: 'niedrig' }, { id: 'heieei12', lvl: 2, w: 'biegsam' },
    { id: 'heieei13', lvl: 2, w: 'Flie|gen|pilz' }, { id: 'heieei14', lvl: 2, w: 'Wein|re|be' }, { id: 'heieei15', lvl: 2, w: 'Wein|laub' },
    { id: 'heieei16', lvl: 2, w: 'Ei|chen|laub' }, { id: 'heieei17', lvl: 2, w: 'Weiß|kohl' }, { id: 'heieei18', lvl: 2, w: 'Kreisel' },
    { id: 'heieei19', lvl: 3, w: 'Nie|sel|re|gen' }, { id: 'heieei20', lvl: 3, w: 'Wie|gen|lied' }, { id: 'heieei21', lvl: 3, w: 'Zie|gel|dach' },
    { id: 'heieei22', lvl: 3, w: 'Gum|mi|stie|fel' }, { id: 'heieei23', lvl: 3, w: 'Kie|fern|zap|fen' }, { id: 'heieei24', lvl: 3, w: 'Wein|le|se' },
    { id: 'heieei25', lvl: 3, w: 'Holz|schei|te' }, { id: 'heieei26', lvl: 3, w: 'Ei|chel|hä|her' }
  ]);

  /* ===== Haselhecke: W-Fragen ===== */
  add('wfrage', 'he_hasel', [
    { id: 'hewfrage1', lvl: 1, text: 'Das Eichhörnchen hat eine Nuss. Es versteckt sie im Moos.', q: 'Wo versteckt es die Nuss?', a: ['Moos'] },
    { id: 'hewfrage2', lvl: 1, text: 'Die Haselnüsse sind braun. Sie hängen an der Hecke.', q: 'Wo hängen die Haselnüsse?', a: ['Hecke'] },
    { id: 'hewfrage3', lvl: 1, text: 'Ein Igel kommt aus dem Laub. Er sucht Käfer.', q: 'Was sucht der Igel?', a: ['Käfer'] },
    { id: 'hewfrage4', lvl: 1, text: 'Die Meise sitzt im Strauch. Sie pickt eine Beere.', q: 'Wer sitzt im Strauch?', a: ['Meise'] },
    { id: 'hewfrage5', lvl: 1, text: 'Am Morgen ist es kalt. Lena zieht eine Mütze an.', q: 'Was zieht Lena an?', a: ['Mütze'] },
    { id: 'hewfrage6', lvl: 2, text: 'Hinter dem Haus wächst eine lange Hecke. Dort findet Paul viele Haselnüsse. Er sammelt sie in einem Beutel.', q: 'Worin sammelt Paul die Nüsse?', a: ['Beutel'] },
    { id: 'hewfrage7', lvl: 2, text: 'Das Eichhörnchen hat einen buschigen Schwanz. Er ist rotbraun. Im Winter wird sein Fell dichter.', q: 'Welche Farbe hat der Schwanz?', a: ['rotbraun'] },
    { id: 'hewfrage8', lvl: 2, text: 'Im Herbst frisst der Igel viel. Er braucht ein dickes Fettpolster. Dann schläft er bis zum Frühling.', q: 'Bis wann schläft der Igel?', a: ['Frühling'] },
    { id: 'hewfrage9', lvl: 2, text: 'Die Haselnuss hat eine harte Schale. Oma knackt sie mit einem Nussknacker.', q: 'Womit knackt Oma die Nuss?', a: ['Nussknacker'] },
    { id: 'hewfrage10', lvl: 2, text: 'Am Abend kommt eine Maus zur Hecke. Sie trägt eine Nuss in ihr Nest. Es liegt unter einer Wurzel.', q: 'Wo ist das Nest der Maus?', a: ['Wurzel'] },
    { id: 'hewfrage11', lvl: 3, text: 'Eichhörnchen halten keinen Winterschlaf. Sie ruhen viel in ihrem Kobel. So heißt ihr Nest aus Zweigen und Moos. An warmen Tagen suchen sie ihre Vorräte.', q: 'Wie heißt das Nest des Eichhörnchens?', a: ['Kobel'] },
    { id: 'hewfrage12', lvl: 3, text: 'Der Eichelhäher ist ein bunter Vogel. Er sammelt Eicheln und versteckt sie im Boden. Viele findet er nicht wieder. Daraus wachsen neue Eichen.', q: 'Was sammelt der Eichelhäher?', a: ['Eicheln'] },
    { id: 'hewfrage13', lvl: 3, text: 'Im Oktober wird die Hecke bunt. Die Blätter der Hasel werden gelb. Die Beeren des Weißdorns leuchten rot. Die Vögel fressen sie gern.', q: 'Welche Farbe haben die Beeren des Weißdorns?', a: ['rot'] },
    { id: 'hewfrage14', lvl: 3, text: 'Hinter der Hecke wohnt ein Igel. Jeden Abend läuft er zum Gartenteich und trinkt. Danach kriecht er wieder unter den Laubhaufen.', q: 'Wohin läuft der Igel jeden Abend?', a: ['Gartenteich'] }
  ]);

  /* ===== Silberzaun: Reimvers ===== */
  // Paarreime (aabb); die Lücke steht am Ende der zweiten oder vierten Zeile.
  add('vers', 'he_tau', [
    { id: 'hevers1', lvl: 1, lines: ['Die Katze ist braun,', 'sie sitzt auf dem _.'], ok: 'Zaun', no: ['Ast', 'Dach'] },
    { id: 'hevers2', lvl: 1, lines: ['Der Nebel ist grau,', 'die Wiese voll _.'], ok: 'Tau', no: ['Gras', 'Schnee'] },
    { id: 'hevers3', lvl: 1, lines: ['Der Wind, der weht,', 'das Blatt sich _.'], ok: 'dreht', no: ['fällt', 'fliegt'] },
    { id: 'hevers4', lvl: 1, lines: ['Ein Blatt fällt sacht,', 'ganz leis bei _.'], ok: 'Nacht', no: ['Tag', 'Licht'] },
    { id: 'hevers5', lvl: 1, lines: ['Am Zaun hängt Tau,', 'der Himmel ist _.'], ok: 'blau', no: ['weiß', 'rot'] },
    { id: 'hevers6', lvl: 1, lines: ['Der Igel schläft fein', 'im Laub ganz _.'], ok: 'allein', no: ['warm', 'still'] },
    { id: 'hevers7', lvl: 1, lines: ['Die Spinne spinnt', 'ganz leis im _.'], ok: 'Wind', no: ['Gras', 'Laub'] },
    { id: 'hevers8', lvl: 2, lines: ['Am Morgen früh im Garten', 'die Spinnennetze warten.', 'Sie glitzern hell im Licht', 'und halten Tau ganz _.'], ok: 'dicht', no: ['fest', 'gut'] },
    { id: 'hevers9', lvl: 2, lines: ['Der Nebel kommt ganz sacht,', 'er bleibt die ganze _.', 'Am Morgen zieht er fort', 'an einen andern Ort.'], ok: 'Nacht', no: ['Zeit', 'Woche'] },
    { id: 'hevers10', lvl: 2, lines: ['Der Tau liegt silberfein', 'auf jedem Blatt und _.', 'Die Spinne sitzt und wacht', 'schon eine lange Nacht.'], ok: 'Stein', no: ['Ast', 'Baum'] },
    { id: 'hevers11', lvl: 2, lines: ['Die Krähe ruft im Feld,', 'der Nebel deckt die _.'], ok: 'Welt', no: ['Wiese', 'Stadt'] },
    { id: 'hevers12', lvl: 2, lines: ['Das Rotkehlchen singt', 'ein Lied, das fröhlich _.'], ok: 'klingt', no: ['tönt', 'schallt'] },
    { id: 'hevers13', lvl: 2, lines: ['Die Schwalben sind schon fort,', 'sie fliegen an den warmen _.'], ok: 'Ort', no: ['Platz', 'See'] },
    { id: 'hevers14', lvl: 2, lines: ['Die Sonne kommt hervor,', 'der Nebel steigt _.'], ok: 'empor', no: ['hinauf', 'hoch'] },
    { id: 'hevers15', lvl: 3, lines: ['Am Zaun im grauen Morgenlicht', 'hängt Tau an Fäden, fein und dicht.', 'Die Spinne hat die ganze Nacht', 'mit vielen Fäden still _.'], ok: 'gemacht', no: ['gewebt', 'gebaut'] },
    { id: 'hevers16', lvl: 3, lines: ['Der Nebel liegt auf Feld und Flur,', 'vom Hof sieht man die Dächer _.', 'Dann kräht der Hahn, die Sonne steigt,', 'bis sich der ganze Hof uns zeigt.'], ok: 'nur', no: ['kaum', 'noch'] },
    { id: 'hevers17', lvl: 3, lines: ['Im Garten blüht die Aster noch,', 'die Sonne wärmt sie mittags _.', 'Die Hummel kommt und trinkt sich satt,', 'solang sie noch die Blüte hat.'], ok: 'doch', no: ['auch', 'sehr'] },
    { id: 'hevers18', lvl: 3, lines: ['Die Kraniche ziehn übers Land,', 'wir winken ihnen mit der _.', 'Wir rufen: Kommt im Frühling her,', 'dann ist der Himmel nicht so leer.'], ok: 'Hand', no: ['Mütze', 'Fahne'] },
    { id: 'hevers19', lvl: 3, lines: ['Die Blätter tanzen bunt im Wind,', 'sie wirbeln froh wie ein _.', 'Dann legen sie sich still zur Ruh', 'und decken alle Beete zu.'], ok: 'Kind', no: ['Hund', 'Ball'] },
    { id: 'hevers20', lvl: 3, lines: ['Die Spinne sitzt in ihrem Haus,', 'sie ruht sich nach der Arbeit _.', 'Der Wind, der schaukelt sacht ihr Netz,', 'doch keiner stört die Spinne jetzt.'], ok: 'aus', no: ['hin', 'ab'] }
  ]);

  /* ===== Silberzaun: Blitzwort ===== */
  add('blitz', 'he_tau', [
    { id: 'heblitz1', lvl: 1, w: 'Glanz', no: ['Gans', 'Kranz'] },
    { id: 'heblitz2', lvl: 1, w: 'Netz', no: ['Nest', 'Nuss'] },
    { id: 'heblitz3', lvl: 1, w: 'Zaun', no: ['Zahn', 'Raum'] },
    { id: 'heblitz4', lvl: 1, w: 'Nebel', no: ['Nabel', 'Hebel'] },
    { id: 'heblitz5', lvl: 1, w: 'Licht', no: ['Sicht', 'Pflicht'] },
    { id: 'heblitz6', lvl: 1, w: 'Laub', no: ['Laus', 'Lamm'] },
    { id: 'heblitz7', lvl: 1, w: 'Wind', no: ['Rind', 'Kind'] },
    { id: 'heblitz8', lvl: 1, w: 'Hauch', no: ['Bauch', 'Rauch'] },
    { id: 'heblitz9', lvl: 1, w: 'kalt', no: ['Kalb', 'Wald'] },
    { id: 'heblitz10', lvl: 1, w: 'nass', no: ['Nase', 'Fass'] },
    { id: 'heblitz11', lvl: 1, w: 'Spinne', no: ['Spinat', 'Rinne'] },
    { id: 'heblitz12', lvl: 2, w: 'Perle', no: ['Pedal', 'Pelle'] },
    { id: 'heblitz13', lvl: 2, w: 'Faden', no: ['Fahne', 'Laden'] },
    { id: 'heblitz14', lvl: 2, w: 'Tropfen', no: ['Tropen', 'Tupfen'] },
    { id: 'heblitz15', lvl: 2, w: 'Morgen', no: ['Sorgen', 'Möhren'] },
    { id: 'heblitz16', lvl: 2, w: 'Garten', no: ['Karten', 'Gabel'] },
    { id: 'heblitz17', lvl: 2, w: 'Silber', no: ['Silbe', 'Siebe'] },
    { id: 'heblitz18', lvl: 2, w: 'Kürbis', no: ['Kirsche', 'Körbe'] },
    { id: 'heblitz19', lvl: 2, w: 'Strauch', no: ['Strauß', 'Schlauch'] },
    { id: 'heblitz20', lvl: 2, w: 'Astern', no: ['Ostern', 'Asche'] },
    { id: 'heblitz21', lvl: 2, w: 'Eichel', no: ['Eiche', 'Esel'] },
    { id: 'heblitz22', lvl: 3, w: 'Mor|gen|tau', no: ['Mor|gen|rot', 'Mor|gen|stern'] },
    { id: 'heblitz23', lvl: 3, w: 'Gartenzaun', no: ['Gartentor', 'Bauzaun'] },
    { id: 'heblitz24', lvl: 3, w: 'Spinnennetz', no: ['Spinnenbein', 'Fischernetz'] },
    { id: 'heblitz25', lvl: 3, w: 'Tau|trop|fen', no: ['Re|gen|trop|fen', 'Tau|cher'] },
    { id: 'heblitz26', lvl: 3, w: 'Herbstnebel', no: ['Herbstwind', 'Nebelhorn'] },
    { id: 'heblitz27', lvl: 3, w: 'Silberfaden', no: ['Silberpapier', 'Wollfaden'] },
    { id: 'heblitz28', lvl: 3, w: 'Rotkehlchen', no: ['Rotkäppchen', 'Rotkohl'] },
    { id: 'heblitz29', lvl: 3, w: 'Brombeerhecke', no: ['Brombeersaft', 'Dornenhecke'] },
    { id: 'heblitz30', lvl: 3, w: 'Mor|gen|son|ne', no: ['Mor|gen|stun|de', 'A|bend|son|ne'] }
  ]);

  /* ===== Silberzaun: Lese-Echo, Herbstgedichte und Stimmungsbilder ===== */
  add('echo', 'he_tau', [
    { id: 'heecho1', lvl: 1, title: 'Tau am Morgen', text: 'Am Zaun hängt Tau. Das Netz ist nass. Die Spinne schläft.' },
    { id: 'heecho2', lvl: 1, title: 'Nebel', text: 'Der Nebel ist grau und weich. Der Baum ist fast weg. Nur die Krähe ruft.' },
    { id: 'heecho3', lvl: 1, title: 'Ein Blatt', text: 'Ein Blatt fällt vom Baum. Es dreht sich im Wind. Leise legt es sich ins Gras.' },
    { id: 'heecho4', lvl: 2, title: 'Herbstwind', text: 'Der Wind geht durch den Garten, er schüttelt jeden Baum. Die Blätter fallen leise, man hört sie fallen kaum.' },
    { id: 'heecho5', lvl: 2, title: 'Die Spinne', text: 'Die Spinne webt die ganze Nacht, sie zieht die Fäden fein. Am Morgen glänzt ihr Silbernetz im ersten Sonnenschein.' },
    { id: 'heecho6', lvl: 2, title: 'Das Rotkehlchen', text: 'Im Strauch sitzt ein Rotkehlchen. Seine Brust ist orange wie ein Herbstblatt. Es singt, auch wenn es kalt wird.' },
    { id: 'heecho7', lvl: 2, title: 'Herbstlied', text: 'Rot und gelb und braun, so bunt ist unser Baum. Der Wind kommt angeflogen und nimmt die Blätter mit. Sie tanzen über Wiesen und halten mit uns Schritt.' },
    { id: 'heecho8', lvl: 3, title: 'Der Silberzaun', text: 'Am alten Zaun im Garten hängen viele kleine Netze. Über Nacht hat sich der Tau darauf gesetzt. Jetzt sieht jedes Netz aus wie eine Kette aus Perlen. Wenn die Sonne kommt, glitzern sie, und bald sind sie wieder fast unsichtbar.' },
    { id: 'heecho9', lvl: 3, title: 'Die Schwalben ziehen', text: 'Die Schwalben sitzen auf der Leitung, eine neben der anderen. Sie zwitschern aufgeregt. Bald fliegen sie weit fort, über Berge und Meer bis nach Afrika. Im Frühling kommen sie zurück und bauen wieder ihr Nest unter unserem Dach.' },
    { id: 'heecho10', lvl: 3, title: 'Fliegende Fäden', text: 'Im September gibt es noch warme Tage. Dann schweben feine Fäden durch die Luft. Junge Spinnen reisen an ihnen mit dem Wind. In der Sonne glänzen die Fäden wie Silberhaar.' }
  ]);

  /* ===== Drachenhügel: Wortschlange ===== */
  add('schlange', 'he_drachen', [
    { id: 'heschlange1', lvl: 1, s: 'Der Drache fliegt.' },
    { id: 'heschlange2', lvl: 1, s: 'Der Wind pfeift.' },
    { id: 'heschlange3', lvl: 1, s: 'Das Band ist rot.' },
    { id: 'heschlange4', lvl: 1, s: 'Wir laufen schnell.' },
    { id: 'heschlange5', lvl: 1, s: 'Die Schnur ist lang.' },
    { id: 'heschlange6', lvl: 1, s: 'Der Himmel ist blau.' },
    { id: 'heschlange7', lvl: 1, s: 'Ein Blatt fliegt hoch.' },
    { id: 'heschlange8', lvl: 1, s: 'Michael ist mutig.' },
    { id: 'heschlange9', lvl: 1, s: 'Die Wolke zieht.' },
    { id: 'heschlange10', lvl: 1, s: 'Ich halte fest.' },
    { id: 'heschlange11', lvl: 2, s: 'Der Drache tanzt am Himmel.' },
    { id: 'heschlange12', lvl: 2, s: 'Der Wind zieht an der Schnur.' },
    { id: 'heschlange13', lvl: 2, s: 'Wir steigen auf den Hügel.' },
    { id: 'heschlange14', lvl: 2, s: 'Der Schwanz hat bunte Schleifen.' },
    { id: 'heschlange15', lvl: 2, s: 'Oben ist der Wind stark.' },
    { id: 'heschlange16', lvl: 2, s: 'Das Gras biegt sich im Wind.' },
    { id: 'heschlange17', lvl: 2, s: 'Die Krähen segeln über das Feld.' },
    { id: 'heschlange18', lvl: 2, s: 'Wir bauen einen Drachen aus Papier.' },
    { id: 'heschlange19', lvl: 2, s: 'Heute feiern wir Michaeli.' },
    { id: 'heschlange20', lvl: 2, s: 'Mein Drache steigt immer höher.' },
    { id: 'heschlange21', lvl: 3, s: 'Der Drache steigt über die hohen Bäume.' },
    { id: 'heschlange22', lvl: 3, s: 'Michael hat keine Angst vor dem Drachen.' },
    { id: 'heschlange23', lvl: 3, s: 'Am Abend holen wir den Drachen wieder ein.' },
    { id: 'heschlange24', lvl: 3, s: 'Der Herbstwind bläst kräftig über den Hügel.' },
    { id: 'heschlange25', lvl: 3, s: 'Die Drachenschnur summt leise in meiner Hand.' },
    { id: 'heschlange26', lvl: 3, s: 'Mutig klettern wir den steilen Hang hinauf.' },
    { id: 'heschlange27', lvl: 3, s: 'Am Himmel tanzen viele bunte Drachen.' },
    { id: 'heschlange28', lvl: 3, s: 'Nach dem Drachenfest trinken wir warmen Tee.' }
  ]);

  /* ===== Drachenhügel: Wer ist gemeint? ===== */
  // *…* markiert das Fürwort; es passt nur zu einer Antwort.
  add('wer', 'he_drachen', [
    { id: 'hewer1', lvl: 1, s: 'Lena hat einen Drachen. *Er* ist rot.', opts: [{ t: 'Lena', e: '👧' }, { t: 'Drachen', e: '🪁' }], ok: 1 },
    { id: 'hewer2', lvl: 1, s: 'Der Junge hält die Schnur. *Sie* ist lang.', opts: [{ t: 'Junge', e: '👦' }, { t: 'Schnur', e: '🧵' }], ok: 1 },
    { id: 'hewer3', lvl: 1, s: 'Die Krähe sitzt auf dem Feld. *Es* ist leer.', opts: [{ t: 'Krähe', e: '🐦' }, { t: 'Feld', e: '🌾' }], ok: 1 },
    { id: 'hewer4', lvl: 1, s: 'Der Wind weht über die Wiese. *Sie* ist nass.', opts: [{ t: 'Wind', e: '🌬️' }, { t: 'Wiese', e: '🌿' }], ok: 1 },
    { id: 'hewer5', lvl: 1, s: 'Mama hat ein Band. *Es* ist gelb.', opts: [{ t: 'Mama', e: '👩' }, { t: 'Band', e: '🎀' }], ok: 1 },
    { id: 'hewer6', lvl: 1, s: 'Oma schaut zum Drachen. *Sie* lacht.', opts: [{ t: 'Oma', e: '👵' }, { t: 'Drachen', e: '🪁' }], ok: 0 },
    { id: 'hewer7', lvl: 2, s: 'Der Drache fliegt über die Bäume. Dann fällt *er* ins Gras.', opts: [{ t: 'Drache', e: '🪁' }, { t: 'Bäume', e: '🌳' }], ok: 0 },
    { id: 'hewer8', lvl: 2, s: 'Lena und Paul bauen einen Drachen. *Sie* kleben Papier auf das Gestell.', opts: [{ t: 'Lena und Paul', e: '👧👦' }, { t: 'Drachen', e: '🪁' }], ok: 0 },
    { id: 'hewer9', lvl: 2, s: 'Die Schnur zieht stark. Paul hält *sie* ganz fest.', opts: [{ t: 'Schnur', e: '🧵' }, { t: 'Paul', e: '👦' }], ok: 0 },
    { id: 'hewer10', lvl: 2, s: 'Der Junge sieht eine Wolke. *Sie* sieht aus wie ein Drache.', opts: [{ t: 'Junge', e: '👦' }, { t: 'Wolke', e: '☁️' }], ok: 1 },
    { id: 'hewer11', lvl: 2, s: 'Das Mädchen hat Angst vor dem Hund. Aber *er* ist ganz lieb.', opts: [{ t: 'Mädchen', e: '👧' }, { t: 'Hund', e: '🐕' }], ok: 1 },
    { id: 'hewer12', lvl: 2, s: 'Oma backt ein Brot. *Es* sieht aus wie ein Drache.', opts: [{ t: 'Oma', e: '👵' }, { t: 'Brot', e: '🍞' }], ok: 1 },
    { id: 'hewer13', lvl: 3, s: 'Michael kämpft mit dem Drachen. Er hat ein Schwert. Am Ende besiegt Michael *ihn*.', opts: [{ t: 'Drache', e: '🐉' }, { t: 'Schwert', e: '🗡️' }], ok: 0 },
    { id: 'hewer14', lvl: 3, s: 'Die Kinder stehen auf dem Hügel. Der Wind ist kalt, aber *sie* frieren nicht.', opts: [{ t: 'Kinder', e: '👧👦' }, { t: 'Wind', e: '🌬️' }], ok: 0 },
    { id: 'hewer15', lvl: 3, s: 'Der Bauer gibt der Bäuerin einen Apfel. *Sie* bedankt sich und beißt hinein.', opts: [{ t: 'Bauer', e: '👨‍🌾' }, { t: 'Bäuerin', e: '👩‍🌾' }, { t: 'Apfel', e: '🍎' }], ok: 1 },
    { id: 'hewer16', lvl: 3, s: 'Paul lässt seinen Drachen steigen. Die Schnur rollt ab, bis *sie* zu Ende ist.', opts: [{ t: 'Paul', e: '👦' }, { t: 'Drachen', e: '🪁' }, { t: 'Schnur', e: '🧵' }], ok: 2 },
    { id: 'hewer17', lvl: 3, s: 'Die Sonne geht unter. Das Feld wird dunkel. Bald ist *sie* ganz verschwunden.', opts: [{ t: 'Sonne', e: '☀️' }, { t: 'Feld', e: '🌾' }], ok: 0 },
    { id: 'hewer18', lvl: 3, s: 'Lena trägt den Drachen in ihr Zimmer. Dort hängt sie *ihn* an die Wand.', opts: [{ t: 'Lena', e: '👧' }, { t: 'Drachen', e: '🪁' }, { t: 'Zimmer', e: '🏠' }], ok: 1 }
  ]);

  /* ===== Drachenhügel: Formen-Spur ===== */
  add('spur', 'he_drachen', [
    { id: 'hespur1', lvl: 1, form: 'gerade', say: 'Fahr die gerade Linie nach, straff wie die Drachenschnur. Danach lauf draußen eine gerade Linie.' },
    { id: 'hespur2', lvl: 1, form: 'bogen', say: 'Fahr den Bogen nach, rund wie der Hügel. Danach lauf draußen einen großen Bogen.' },
    { id: 'hespur3', lvl: 1, form: 'welle', say: 'Fahr die Welle nach, wie der Drachenschwanz im Wind. Danach lauf draußen eine Welle.' },
    { id: 'hespur4', lvl: 1, form: 'gerade', say: 'Fahr die Linie nach, so gerade wie ein Grashalm. Danach stell dich ganz gerade hin, wie ein Baum.' },
    { id: 'hespur5', lvl: 2, form: 'zacke', say: 'Fahr die Zacken nach, wie die Spitzen auf dem Rücken eines Drachen. Danach lauf draußen im Zickzack.' },
    { id: 'hespur6', lvl: 2, form: 'welle', say: 'Fahr die Welle nach, auf und ab, wie ein Blatt im Herbstwind. Danach lass draußen ein Blatt fliegen.' },
    { id: 'hespur7', lvl: 2, form: 'bogen', say: 'Fahr den Bogen nach, wie ein Regenbogen über dem Hügel. Danach mal mit dem Arm einen großen Bogen in die Luft.' },
    { id: 'hespur8', lvl: 2, form: 'zacke', say: 'Fahr die Zacken nach, spitz wie die Berge in der Ferne. Danach spring draußen im Zickzack.' },
    { id: 'hespur9', lvl: 3, form: 'spirale', say: 'Fahr die Spirale nach, von außen nach innen, wie ein Schneckenhaus. Danach lauf draußen eine große Spirale hinein und wieder hinaus.' },
    { id: 'hespur10', lvl: 3, form: 'spirale', say: 'Fahr die Spirale nach, wie der Wind, der die Blätter im Kreis wirbelt. Danach dreh dich draußen langsam im Kreis.' },
    { id: 'hespur11', lvl: 3, form: 'flechtband', say: 'Fahr das Flechtband nach, wie zwei Bänder am Drachenschwanz, die sich umeinander schlingen. Danach lauf mit jemandem zwei Wege, die sich immer wieder kreuzen.' },
    { id: 'hespur12', lvl: 3, form: 'flechtband', say: 'Fahr das Flechtband nach, wie die Halme in einer Erntekrone. Danach flicht drei Grashalme zu einem Zopf.' }
  ]);

  /* ===== Kartoffelacker: Wörter sortieren ===== */
  add('sortier', 'he_acker', [
    { id: 'hesortier1', lvl: 1, cats: [{ t: 'unter der Erde', e: '🥔' }, { t: 'am Baum', e: '🌳' }],
      words: [{ w: 'Kartoffel', c: 0 }, { w: 'Möhre', c: 0 }, { w: 'Apfel', c: 1 }, { w: 'Birne', c: 1 }, { w: 'Rübe', c: 0 }, { w: 'Walnuss', c: 1 }] },
    { id: 'hesortier2', lvl: 1, cats: [{ t: 'Obst', e: '🍎' }, { t: 'Gemüse', e: '🥕' }],
      words: [{ w: 'Birne', c: 0 }, { w: 'Kohl', c: 1 }, { w: 'Pflaume', c: 0 }, { w: 'Lauch', c: 1 }, { w: 'Traube', c: 0 }, { w: 'Bohne', c: 1 }] },
    { id: 'hesortier3', lvl: 1, cats: [{ t: 'Tiere', e: '🐾' }, { t: 'Pflanzen', e: '🌱' }],
      words: [{ w: 'Maus', c: 0 }, { w: 'Wurm', c: 0 }, { w: 'Krähe', c: 0 }, { w: 'Gras', c: 1 }, { w: 'Kohl', c: 1 }, { w: 'Klee', c: 1 }] },
    { id: 'hesortier4', lvl: 1, cats: [{ t: 'warm', e: '🔥' }, { t: 'kalt', e: '❄️' }],
      words: [{ w: 'Feuer', c: 0 }, { w: 'Glut', c: 0 }, { w: 'Ofen', c: 0 }, { w: 'Eis', c: 1 }, { w: 'Frost', c: 1 }, { w: 'Schnee', c: 1 }] },
    { id: 'hesortier5', lvl: 1, cats: [{ t: 'auf dem Acker', e: '🌾' }, { t: 'im Haus', e: '🏡' }],
      words: [{ w: 'Furche', c: 0 }, { w: 'Erde', c: 0 }, { w: 'Krähe', c: 0 }, { w: 'Tisch', c: 1 }, { w: 'Bett', c: 1 }, { w: 'Herd', c: 1 }] },
    { id: 'hesortier6', lvl: 1, cats: [{ t: 'Werkzeug', e: '🛠️' }, { t: 'Essen', e: '🍽️' }],
      words: [{ w: 'Spaten', c: 0 }, { w: 'Hacke', c: 0 }, { w: 'Rechen', c: 0 }, { w: 'Brot', c: 1 }, { w: 'Suppe', c: 1 }, { w: 'Kartoffel', c: 1 }] },
    { id: 'hesortier7', lvl: 2, cats: [{ t: 'wächst unter der Erde', e: '🥔' }, { t: 'wächst über der Erde', e: '🌽' }],
      words: [{ w: 'Kartoffel', c: 0 }, { w: 'Möhre', c: 0 }, { w: 'Radieschen', c: 0 }, { w: 'Rote Bete', c: 0 }, { w: 'Kürbis', c: 1 }, { w: 'Mais', c: 1 }, { w: 'Kohl', c: 1 }, { w: 'Bohnen', c: 1 }] },
    { id: 'hesortier8', lvl: 2, cats: [{ t: 'Herbst', e: '🍂' }, { t: 'Frühling', e: '🌷' }],
      words: [{ w: 'Kar|tof|fel|ern|te', c: 0 }, { w: 'Kastanien', c: 0 }, { w: 'Laternen', c: 0 }, { w: 'Drachen', c: 0 }, { w: 'Os|ter|ei|er', c: 1 }, { w: 'Krokus', c: 1 }, { w: 'Kirsch|blü|te', c: 1 }, { w: 'Kuckucksruf', c: 1 }] },
    { id: 'hesortier9', lvl: 2, cats: [{ t: 'Vogel', e: '🐦' }, { t: 'kein Vogel', e: '🐾' }],
      words: [{ w: 'Krähe', c: 0 }, { w: 'Star', c: 0 }, { w: 'Kranich', c: 0 }, { w: 'Fasan', c: 0 }, { w: 'Maus', c: 1 }, { w: 'Hase', c: 1 }, { w: 'Maulwurf', c: 1 }, { w: 'Igel', c: 1 }] },
    { id: 'hesortier10', lvl: 2, cats: [{ t: 'für das Feuer', e: '🔥' }, { t: 'für die Suppe', e: '🍲' }],
      words: [{ w: 'Holz', c: 0 }, { w: 'Reisig', c: 0 }, { w: 'Zweige', c: 0 }, { w: 'trockenes Kraut', c: 0 }, { w: 'Salz', c: 1 }, { w: 'Lauch', c: 1 }, { w: 'Sellerie', c: 1 }, { w: 'Petersilie', c: 1 }] },
    { id: 'hesortier11', lvl: 2, cats: [{ t: 'kann man hören', e: '👂' }, { t: 'kann man riechen', e: '👃' }],
      words: [{ w: 'Knistern', c: 0 }, { w: 'Rascheln', c: 0 }, { w: 'Krähenruf', c: 0 }, { w: 'Glockenläuten', c: 0 }, { w: 'Rauch', c: 1 }, { w: 'Blütenduft', c: 1 }, { w: 'Zwiebel', c: 1 }, { w: 'Bratapfel', c: 1 }] },
    { id: 'hesortier12', lvl: 3, cats: [{ t: 'Acker', e: '🌾' }, { t: 'Wald', e: '🌲' }, { t: 'Wasser', e: '💧' }],
      words: [{ w: 'Kartoffel', c: 0 }, { w: 'Furche', c: 0 }, { w: 'Pflug', c: 0 }, { w: 'Pilz', c: 1 }, { w: 'Moos', c: 1 }, { w: 'Tanne', c: 1 }, { w: 'Fisch', c: 2 }, { w: 'Frosch', c: 2 }, { w: 'Seerose', c: 2 }] },
    { id: 'hesortier13', lvl: 3, cats: [{ t: 'Werkzeug', e: '🛠️' }, { t: 'Ernte', e: '🧺' }, { t: 'Tier', e: '🐾' }],
      words: [{ w: 'Grabegabel', c: 0 }, { w: 'Spaten', c: 0 }, { w: 'Schubkarre', c: 0 }, { w: 'Kürbis', c: 1 }, { w: 'Kartoffel', c: 1 }, { w: 'Rübe', c: 1 }, { w: 'Maulwurf', c: 2 }, { w: 'Regenwurm', c: 2 }, { w: 'Feldmaus', c: 2 }] },
    { id: 'hesortier14', lvl: 3, cats: [{ t: 'Getreide', e: '🌾' }, { t: 'Gemüse', e: '🥕' }, { t: 'Obst', e: '🍎' }],
      words: [{ w: 'Weizen', c: 0 }, { w: 'Roggen', c: 0 }, { w: 'Hafer', c: 0 }, { w: 'Lauch', c: 1 }, { w: 'Sellerie', c: 1 }, { w: 'Kürbis', c: 1 }, { w: 'Quitte', c: 2 }, { w: 'Pflaume', c: 2 }, { w: 'Birne', c: 2 }] },
    { id: 'hesortier15', lvl: 3, cats: [{ t: 'fliegt in den Süden', e: '🐦' }, { t: 'hält Winterschlaf', e: '💤' }, { t: 'bleibt wach', e: '🦊' }],
      words: [{ w: 'Schwalbe', c: 0 }, { w: 'Kranich', c: 0 }, { w: 'Storch', c: 0 }, { w: 'Igel', c: 1 }, { w: 'Sie|ben|schlä|fer', c: 1 }, { w: 'Fledermaus', c: 1 }, { w: 'Fuchs', c: 2 }, { w: 'Reh', c: 2 }, { w: 'Meise', c: 2 }] },
    { id: 'hesortier16', lvl: 3, cats: [{ t: 'rot', e: '🍎' }, { t: 'gelb', e: '🌽' }, { t: 'orange', e: '🎃' }],
      words: [{ w: 'Hagebutte', c: 0 }, { w: 'Preiselbeere', c: 0 }, { w: 'Tomate', c: 0 }, { w: 'Quitte', c: 1 }, { w: 'Mais', c: 1 }, { w: 'Zi|tro|ne', c: 1 }, { w: 'Kürbis', c: 2 }, { w: 'Möhre', c: 2 }, { w: 'Sanddorn', c: 2 }] }
  ]);

  /* ===== Kartoffelacker: Was reimt sich nicht? ===== */
  add('reim', 'he_acker', [
    { id: 'hereim1', lvl: 1, words: ['Feld', 'Geld', 'Held', 'Korb'], odd: 3, rime: 'eld' },
    { id: 'hereim2', lvl: 1, words: ['Rauch', 'Feuer', 'Bauch', 'Strauch'], odd: 1, rime: 'auch' },
    { id: 'hereim3', lvl: 1, words: ['Knolle', 'Wolle', 'Erde', 'Rolle'], odd: 2, rime: 'olle' },
    { id: 'hereim4', lvl: 1, words: ['Glut', 'Hut', 'Mut', 'Rauch'], odd: 3, rime: 'ut' },
    { id: 'hereim5', lvl: 1, words: ['Hof', 'Wind', 'Kind', 'Rind'], odd: 0, rime: 'ind' },
    { id: 'hereim6', lvl: 1, words: ['Topf', 'Kopf', 'Mais', 'Zopf'], odd: 2, rime: 'opf' },
    { id: 'hereim7', lvl: 1, words: ['Mais', 'Reis', 'Kreis', 'Kohl'], odd: 3, rime: 'eis' },
    { id: 'hereim8', lvl: 1, words: ['Hacke', 'Mütze', 'Jacke', 'Zacke'], odd: 1, rime: 'acke' },
    { id: 'hereim9', lvl: 2, words: ['Erde', 'Herde', 'Pferde', 'Ernte'], odd: 3, rime: 'erde' },
    { id: 'hereim10', lvl: 2, words: ['Rüben', 'Raben', 'drüben', 'üben'], odd: 1, rime: 'üben' },
    { id: 'hereim11', lvl: 2, words: ['Sohle', 'Kohle', 'Kohl', 'Dohle'], odd: 2, rime: 'ohle' },
    { id: 'hereim12', lvl: 2, words: ['Spaten', 'Braten', 'Taten', 'Karten'], odd: 3, rime: 'aten' },
    { id: 'hereim13', lvl: 2, words: ['Strauch', 'Stroh', 'froh', 'Floh'], odd: 0, rime: 'oh' },
    { id: 'hereim14', lvl: 2, words: ['Krähen', 'nähen', 'Krallen', 'mähen'], odd: 2, rime: 'ähen' },
    { id: 'hereim15', lvl: 2, words: ['Gabel', 'Schnabel', 'Nabel', 'Gurke'], odd: 3, rime: 'abel' },
    { id: 'hereim16', lvl: 3, words: ['Acker', 'Akte', 'wacker', 'Gegacker'], odd: 1, rime: 'acker' },
    { id: 'hereim17', lvl: 3, words: ['Feuer', 'Abenteuer', 'Steuer', 'Freude'], odd: 3, rime: 'euer' },
    { id: 'hereim18', lvl: 3, words: ['Ernte', 'lernte', 'Ente', 'entfernte'], odd: 2, rime: 'ernte' },
    { id: 'hereim19', lvl: 3, words: ['Rauch', 'Raupe', 'Hauch', 'Schlauch'], odd: 1, rime: 'auch' },
    { id: 'hereim20', lvl: 3, words: ['Scholle', 'Knolle', 'Kohle', 'tolle'], odd: 2, rime: 'olle' },
    { id: 'hereim21', lvl: 3, words: ['Glut', 'gut', 'Flut', 'Glück'], odd: 3, rime: 'ut' },
    { id: 'hereim22', lvl: 3, words: ['Bauer', 'Mauer', 'Baum', 'sauer'], odd: 2, rime: 'auer' }
  ]);

  /* ===== Kartoffelacker: Stimmt das? ===== */
  add('rf', 'he_acker', [
    { id: 'herf1', lvl: 1, s: 'Eine Kartoffel hat eine Schale.', r: true },
    { id: 'herf2', lvl: 1, s: 'Feuer ist kalt.', r: false, why: 'Feuer ist heiß.' },
    { id: 'herf3', lvl: 1, s: 'Der Regenwurm lebt in der Erde.', r: true },
    { id: 'herf4', lvl: 1, s: 'Die Krähe ist ein Vogel.', r: true },
    { id: 'herf5', lvl: 1, s: 'Eine Kartoffel kann singen.', r: false, why: 'Kartoffeln können nicht singen.' },
    { id: 'herf6', lvl: 1, s: 'Im Herbst wird es früher dunkel.', r: true },
    { id: 'herf7', lvl: 1, s: 'Rauch steigt nach oben.', r: true },
    { id: 'herf8', lvl: 1, s: 'Mit dem Spaten kann man graben.', r: true },
    { id: 'herf9', lvl: 1, s: 'Ein Maulwurf kann fliegen.', r: false, why: 'Ein Maulwurf gräbt Gänge in der Erde.' },
    { id: 'herf10', lvl: 1, s: 'Möhren sind blau.', r: false, why: 'Möhren sind meistens orange.' },
    { id: 'herf11', lvl: 1, s: 'Im Herbst ernten wir Kartoffeln.', r: true },
    { id: 'herf12', lvl: 2, s: 'Aus einer Kartoffel kann eine neue Pflanze wachsen.', r: true },
    { id: 'herf13', lvl: 2, s: 'Kartoffeln wachsen oben an einem Baum.', r: false, why: 'Kartoffeln wachsen als Knollen in der Erde.' },
    { id: 'herf14', lvl: 2, s: 'Kartoffeln isst man am besten roh.', r: false, why: 'Rohe Kartoffeln sind nicht gut für den Bauch. Wir kochen sie.' },
    { id: 'herf15', lvl: 2, s: 'Grüne Stellen an der Kartoffel schneidet man weg.', r: true },
    { id: 'herf16', lvl: 2, s: 'Ein Feuer braucht Luft zum Brennen.', r: true },
    { id: 'herf17', lvl: 2, s: 'Mit Feuer dürfen Kinder allein spielen.', r: false, why: 'Bei einem Feuer passt immer ein Erwachsener auf.' },
    { id: 'herf18', lvl: 2, s: 'Im Herbst fliegen viele Vögel in den Süden.', r: true },
    { id: 'herf19', lvl: 2, s: 'Der Maulwurf frisst gern Kartoffeln.', r: false, why: 'Der Maulwurf frisst Würmer und Insekten.' },
    { id: 'herf20', lvl: 2, s: 'Kürbisse wachsen auf dem Feld.', r: true },
    { id: 'herf21', lvl: 2, s: 'Im Oktober blühen die Kirschbäume.', r: false, why: 'Kirschbäume blühen im Frühling.' },
    { id: 'herf22', lvl: 2, s: 'Der Pflug wendet die Erde um.', r: true },
    { id: 'herf23', lvl: 3, s: 'Die Kartoffelpflanze hat auch Blüten. Sie sind weiß oder lila.', r: true },
    { id: 'herf24', lvl: 3, s: 'Die grünen Beeren der Kartoffelpflanze kann man essen.', r: false, why: 'Die Beeren sind giftig. Man isst nur die Knollen.' },
    { id: 'herf25', lvl: 3, s: 'Die Kartoffel kam vor langer Zeit aus Südamerika zu uns.', r: true },
    { id: 'herf26', lvl: 3, s: 'Regenwürmer machen den Boden locker und fruchtbar.', r: true },
    { id: 'herf27', lvl: 3, s: 'Im Herbst verlieren alle Nadelbäume ihre Nadeln.', r: false, why: 'Tannen und Fichten behalten ihre Nadeln. Nur die Lärche wirft sie ab.' },
    { id: 'herf28', lvl: 3, s: 'Kartoffeln lagert man am besten im Hellen und Warmen.', r: false, why: 'Kartoffeln mögen es dunkel und kühl, sonst keimen sie.' },
    { id: 'herf29', lvl: 3, s: 'Nach der Ernte pflügt der Bauer das Feld um.', r: true },
    { id: 'herf30', lvl: 3, s: 'Krähen sind sehr klug. Sie merken sich, wo sie Futter versteckt haben.', r: true },
    { id: 'herf31', lvl: 3, s: 'Wenn es friert, wachsen die Kartoffeln besonders gut.', r: false, why: 'Kartoffelpflanzen vertragen keinen Frost.' },
    { id: 'herf32', lvl: 3, s: 'Ein Kartoffelfeuer macht man am Ende mit Wasser oder Erde ganz aus.', r: true, why: 'Sonst kann die Glut wieder aufflammen.' }
  ]);

  /* ===== Erntescheune: Wörter-Werkstatt ===== */
  // parts.join('') ergibt genau das Wort ohne „|“; Fugen-n gehört zum ersten Teil.
  add('kompo', 'he_scheune', [
    { id: 'hekompo1', lvl: 1, parts: ['Stroh', 'stern'], w: 'Stroh|stern', e: '⭐' },
    { id: 'hekompo2', lvl: 1, parts: ['Korn', 'feld'], w: 'Korn|feld', e: '🌾' },
    { id: 'hekompo3', lvl: 1, parts: ['Stroh', 'dach'], w: 'Stroh|dach' },
    { id: 'hekompo4', lvl: 1, parts: ['Brot', 'laib'], w: 'Brot|laib', e: '🍞' },
    { id: 'hekompo5', lvl: 1, parts: ['Mehl', 'sack'], w: 'Mehl|sack' },
    { id: 'hekompo6', lvl: 1, parts: ['Hof', 'tor'], w: 'Hof|tor' },
    { id: 'hekompo7', lvl: 1, parts: ['Stall', 'tür'], w: 'Stall|tür' },
    { id: 'hekompo8', lvl: 1, parts: ['Korn', 'sack'], w: 'Korn|sack' },
    { id: 'hekompo9', lvl: 1, parts: ['Hof', 'hund'], w: 'Hof|hund', e: '🐕' },
    { id: 'hekompo10', lvl: 2, parts: ['Ernte', 'krone'], w: 'Ern|te|kro|ne', e: '👑' },
    { id: 'hekompo11', lvl: 2, parts: ['Ernte', 'dank'], w: 'Ern|te|dank' },
    { id: 'hekompo12', lvl: 2, parts: ['Weizen', 'feld'], w: 'Wei|zen|feld', e: '🌾' },
    { id: 'hekompo13', lvl: 2, parts: ['Stroh', 'ballen'], w: 'Stroh|bal|len' },
    { id: 'hekompo14', lvl: 2, parts: ['Kürbis', 'suppe'], w: 'Kür|bis|sup|pe', e: '🎃' },
    { id: 'hekompo15', lvl: 2, parts: ['Apfel', 'kuchen'], w: 'Ap|fel|ku|chen', e: '🥧' },
    { id: 'hekompo16', lvl: 2, parts: ['Dresch', 'flegel'], w: 'Dresch|fle|gel' },
    { id: 'hekompo17', lvl: 2, parts: ['Scheunen', 'tor'], w: 'Scheu|nen|tor' },
    { id: 'hekompo18', lvl: 2, parts: ['Sonnen', 'blume'], w: 'Son|nen|blu|me', e: '🌻' },
    { id: 'hekompo19', lvl: 3, parts: ['Ernte', 'dank', 'fest'], w: 'Ern|te|dank|fest', decoy: ['Feld'] },
    { id: 'hekompo20', lvl: 3, parts: ['Korn', 'speicher'], w: 'Korn|spei|cher', decoy: ['Mehl'] },
    { id: 'hekompo21', lvl: 3, parts: ['Getreide', 'garbe'], w: 'Ge|trei|de|gar|be', decoy: ['Stroh'] },
    { id: 'hekompo22', lvl: 3, parts: ['Hafer', 'flocken'], w: 'Ha|fer|flo|cken', decoy: ['Brot'] },
    { id: 'hekompo23', lvl: 3, parts: ['Bauern', 'hof'], w: 'Bau|ern|hof', decoy: ['Haus'] },
    { id: 'hekompo24', lvl: 3, parts: ['Wind', 'mühle'], w: 'Wind|müh|le', decoy: ['Rad'] },
    { id: 'hekompo25', lvl: 3, parts: ['Brot', 'back', 'ofen'], w: 'Brot|back|o|fen', decoy: ['Herd'] },
    { id: 'hekompo26', lvl: 3, parts: ['Ähren', 'kranz'], w: 'Äh|ren|kranz', decoy: ['Kraut'] }
  ]);

  /* ===== Erntescheune: Lies und mal ===== */
  add('malen', 'he_scheune', [
    { id: 'hemalen1', lvl: 1, steps: [{ s: 'Mal die Birne gelb.', obj: 'birne', color: 'gelb' }] },
    { id: 'hemalen2', lvl: 1, steps: [{ s: 'Mal das Blatt orange.', obj: 'blatt', color: 'orange' }] },
    { id: 'hemalen3', lvl: 1, steps: [{ s: 'Mal den Pilz braun.', obj: 'pilz', color: 'braun' }] },
    { id: 'hemalen4', lvl: 1, steps: [{ s: 'Mal die Herbstsonne gelb.', obj: 'sonne', color: 'gelb' }, { s: 'Mal den reifen Apfel rot.', obj: 'apfel', color: 'rot' }] },
    { id: 'hemalen5', lvl: 1, steps: [{ s: 'Mal das Erntetuch rot.', obj: 'tuch', color: 'rot' }] },
    { id: 'hemalen6', lvl: 2, steps: [{ s: 'Das Blatt ist schon rot.', obj: 'blatt', color: 'rot' }, { s: 'Die Birne ist noch grün.', obj: 'birne', color: 'gruen' }] },
    { id: 'hemalen7', lvl: 2, steps: [{ s: 'Mal den Baum gelb, wie im Herbst.', obj: 'baum', color: 'gelb' }, { s: 'Der Vogel ist braun.', obj: 'vogel', color: 'braun' }] },
    { id: 'hemalen8', lvl: 2, steps: [{ s: 'Auf dem Tisch liegt ein lila Tuch.', obj: 'tuch', color: 'lila' }, { s: 'Darauf liegt ein gelber Apfel.', obj: 'apfel', color: 'gelb' }] },
    { id: 'hemalen9', lvl: 2, steps: [{ s: 'Die Blume am Feldrand ist blau.', obj: 'blume', color: 'blau' }, { s: 'Die Sonne scheint orange.', obj: 'sonne', color: 'orange' }] },
    { id: 'hemalen10', lvl: 2, steps: [{ s: 'Mal das Haus braun wie eine Scheune.', obj: 'haus', color: 'braun' }, { s: 'Mal das Herz orange.', obj: 'herz', color: 'orange' }] },
    { id: 'hemalen11', lvl: 3, steps: [{ s: 'Zu Erntedank liegt ein Tuch auf dem Tisch. Es ist gelb wie Weizen.', obj: 'tuch', color: 'gelb' }, { s: 'Die Birne darauf ist grün.', obj: 'birne', color: 'gruen' }, { s: 'Der Apfel ist rot wie die Abendsonne.', obj: 'apfel', color: 'rot' }] },
    { id: 'hemalen12', lvl: 3, steps: [{ s: 'Am Abend geht der Mond auf. Er leuchtet gelb.', obj: 'mond', color: 'gelb' }, { s: 'Im Haus brennt eine Kerze. Mal sie orange.', obj: 'kerze', color: 'orange' }] },
    { id: 'hemalen13', lvl: 3, steps: [{ s: 'Unter dem Baum wächst ein Pilz mit braunem Hut.', obj: 'pilz', color: 'braun' }, { s: 'Der Baum hat schon orange Blätter.', obj: 'baum', color: 'orange' }, { s: 'Darin sitzt eine kleine Blaumeise. Mal sie blau.', obj: 'vogel', color: 'blau' }] },
    { id: 'hemalen14', lvl: 3, steps: [{ s: 'Das Herbstblatt ist nicht mehr grün. Es ist rot.', obj: 'blatt', color: 'rot' }, { s: 'Der Stern am Himmel leuchtet gelb.', obj: 'stern', color: 'gelb' }] }
  ]);

  /* ===== Erntescheune: Lies genau! ===== */
  add('genau', 'he_scheune', [
    { id: 'hegenau1', lvl: 1, ok: 'Im Stall steht eine Kuh.', no: ['Im Stall steht eine Ruh.', 'Im Stahl steht eine Kuh.'] },
    { id: 'hegenau2', lvl: 1, ok: 'Das Korn ist reif.', no: ['Das Horn ist reif.', 'Das Korn ist rief.'] },
    { id: 'hegenau3', lvl: 1, ok: 'Wir binden einen Kranz.', no: ['Wir binden einen Tanz.', 'Wir binden einen Kran.'] },
    { id: 'hegenau4', lvl: 1, ok: 'Die Maus frisst Korn.', no: ['Die Maus frisst Zorn.', 'Die Maus misst Korn.'] },
    { id: 'hegenau5', lvl: 1, ok: 'Das Brot ist frisch.', no: ['Das Boot ist frisch.', 'Das Brot ist Fisch.'] },
    { id: 'hegenau6', lvl: 1, ok: 'Der Hahn sitzt auf dem Dach.', no: ['Der Hahn sitzt auf dem Bach.', 'Der Zahn sitzt auf dem Dach.'] },
    { id: 'hegenau7', lvl: 1, ok: 'Wir danken für die Ernte.', no: ['Wir danken für die Ernde.', 'Wir dunken für die Ernte.'] },
    { id: 'hegenau8', lvl: 1, ok: 'Das Heu liegt im Stall.', no: ['Das Heu liegt im Ball.', 'Das Beu liegt im Stall.'] },
    { id: 'hegenau9', lvl: 2, ok: 'Der Bauer bindet die Garben.', no: ['Der Bauer bindet die Farben.', 'Der Bauer bindet die Narben.'] },
    { id: 'hegenau10', lvl: 2, ok: 'In der Scheune riecht es nach Stroh.', no: ['In der Scheune reicht es nach Stroh.', 'In der Scheune riecht es nach Stoh.'] },
    { id: 'hegenau11', lvl: 2, ok: 'Die Erntekrone hängt unter dem Dach.', no: ['Die Erntekrone hängt unter dem Bach.', 'Die Erntekrone fängt unter dem Dach.'] },
    { id: 'hegenau12', lvl: 2, ok: 'Wir legen Kürbisse auf den Tisch.', no: ['Wir legen Kürbisse auf den Fisch.', 'Wir fegen Kürbisse auf den Tisch.'] },
    { id: 'hegenau13', lvl: 2, ok: 'Die Bäuerin backt ein großes Brot.', no: ['Die Bäuerin backt ein großes Boot.', 'Die Bäuerin backt ein großes Rot.'] },
    { id: 'hegenau14', lvl: 2, ok: 'Zu Erntedank singen wir ein Lied.', no: ['Zu Erntedank singen wir ein Lid.', 'Zu Erntedank sinken wir ein Lied.'] },
    { id: 'hegenau15', lvl: 2, ok: 'Die Bänder an der Krone flattern.', no: ['Die Bänder an der Krone klettern.', 'Die Bänder an der Krähe flattern.'] },
    { id: 'hegenau16', lvl: 3, ok: 'Auf dem Erntedanktisch liegen Äpfel, Nüsse und Kartoffeln.', no: ['Auf dem Erntedanktisch fliegen Äpfel, Nüsse und Kartoffeln.', 'Auf dem Erntedanktisch liegen Äpfel, Nüsse und Kartoffen.'] },
    { id: 'hegenau17', lvl: 3, ok: 'Die Ähren sind schwer von den vielen Körnern.', no: ['Die Ähren sind schwer von den vielen Hörnern.', 'Die Ehren sind schwer von den vielen Körnern.'] },
    { id: 'hegenau18', lvl: 3, ok: 'Im Speicher lagert das Getreide für den Winter.', no: ['Im Speicher lagert das Getreide für den Winker.', 'Im Speicher lagert das Gebreide für den Winter.'] },
    { id: 'hegenau19', lvl: 3, ok: 'Die Kinder flechten eine Krone aus Weizenhalmen.', no: ['Die Kinder fechten eine Krone aus Weizenhalmen.', 'Die Kinder flechten eine Krone aus Weizenhelmen.'] },
    { id: 'hegenau20', lvl: 3, ok: 'Nach der Ernte ist die Scheune bis unter das Dach gefüllt.', no: ['Nach der Ernte ist die Scheune bis unter das Dach gefühlt.', 'Nach der Ernte ist die Schaufel bis unter das Dach gefüllt.'] },
    { id: 'hegenau21', lvl: 3, ok: 'Wir sagen danke für Sonne, Regen und Erde.', no: ['Wir sagen danke für Tonne, Regen und Erde.', 'Wir sagen danke für Sonne, Regen und Ente.'] },
    { id: 'hegenau22', lvl: 3, ok: 'Der Hofhund bewacht die Scheune in der Nacht.', no: ['Der Hofhund bewacht die Scheune in der Macht.', 'Der Hofmund bewacht die Scheune in der Nacht.'] }
  ]);

  /* ===== Kranichwiese: Paare finden ===== */
  add('paare', 'he_kranich', [
    { id: 'hepaare1', lvl: 1, kind: 'bild', pairs: [['Ente', '🦆'], ['Eule', '🦉'], ['Schwan', '🦢'], ['Huhn', '🐔']] },
    { id: 'hepaare2', lvl: 1, kind: 'bild', pairs: [['Wolke', '☁️'], ['Regen', '🌧️'], ['Sonne', '☀️'], ['Wind', '🌬️']] },
    { id: 'hepaare3', lvl: 1, kind: 'gegenteil', pairs: [['groß', 'klein'], ['laut', 'leise'], ['hoch', 'tief']] },
    { id: 'hepaare4', lvl: 1, kind: 'reim', pairs: [['Ruf', 'Huf'], ['Zug', 'Krug'], ['Nest', 'Fest']] },
    { id: 'hepaare5', lvl: 1, kind: 'bild', pairs: [['Frosch', '🐸'], ['Schnecke', '🐌'], ['Fisch', '🐟'], ['Maus', '🐁']] },
    { id: 'hepaare6', lvl: 1, kind: 'gegenteil', pairs: [['nass', 'trocken'], ['hell', 'dunkel'], ['warm', 'kalt']] },
    { id: 'hepaare7', lvl: 2, kind: 'gegenteil', pairs: [['kommen', 'gehen'], ['oben', 'unten'], ['früh', 'spät'], ['viel', 'wenig']] },
    { id: 'hepaare8', lvl: 2, kind: 'reim', pairs: [['Flügel', 'Hügel'], ['Wiese', 'Riese'], ['Schnabel', 'Gabel'], ['Feder', 'Leder']] },
    { id: 'hepaare9', lvl: 2, kind: 'bild', pairs: [['Pilz', '🍄'], ['Kastanie', '🌰'], ['Kürbis', '🎃'], ['Maiskolben', '🌽'], ['A|horn|blatt', '🍁']] },
    { id: 'hepaare10', lvl: 2, kind: 'gegenteil', pairs: [['fliegen', 'landen'], ['laut', 'still'], ['nah', 'fern'], ['zuerst', 'zuletzt']] },
    { id: 'hepaare11', lvl: 2, kind: 'reim', pairs: [['Zug', 'Flug'], ['Keil', 'Seil'], ['See', 'Klee'], ['Feld', 'Zelt']] },
    { id: 'hepaare12', lvl: 3, kind: 'gegenteil', pairs: [['Abschied', 'Wiedersehen'], ['Süden', 'Norden'], ['Herbst', 'Frühling'], ['ruhig', 'unruhig'], ['müde', 'munter']] },
    { id: 'hepaare13', lvl: 3, kind: 'reim', pairs: [['rasten', 'Kasten'], ['Schwingen', 'singen'], ['Himmel', 'Schimmel'], ['Nebel', 'Hebel'], ['Wiese', 'Brise']] },
    { id: 'hepaare14', lvl: 3, kind: 'bild', pairs: [['Laterne', '🏮'], ['Drachen', '🪁'], ['Igel', '🦔'], ['Eichhörnchen', '🐿️'], ['Kartoffel', '🥔']] },
    { id: 'hepaare15', lvl: 3, kind: 'gegenteil', pairs: [['zusammen', 'allein'], ['schnell', 'langsam'], ['mutig', 'ängstlich'], ['voll', 'leer'], ['vorne', 'hinten']] },
    { id: 'hepaare16', lvl: 3, kind: 'gegenteil', pairs: [['säen', 'ernten'], ['blühen', 'welken'], ['aufwachen', 'ein|schla|fen'], ['Anfang', 'Ende'], ['kahl', 'belaubt']] }
  ]);

  /* ===== Kranichwiese: Satzpuzzle ===== */
  add('puzzle', 'he_kranich', [
    { id: 'hepuzzle1', lvl: 1, s: 'Der Kranich ist grau.', chunks: ['Der Kranich', 'ist', 'grau.'] },
    { id: 'hepuzzle2', lvl: 1, s: 'Die Vögel fliegen fort.', chunks: ['Die Vögel', 'fliegen', 'fort.'] },
    { id: 'hepuzzle3', lvl: 1, s: 'Die Wiese ist nass.', chunks: ['Die', 'Wiese', 'ist', 'nass.'] },
    { id: 'hepuzzle4', lvl: 1, s: 'Der Storch zieht nach Süden.', chunks: ['Der Storch', 'zieht', 'nach Süden.'] },
    { id: 'hepuzzle5', lvl: 1, s: 'Wir hören laute Rufe.', chunks: ['Wir', 'hören', 'laute', 'Rufe.'] },
    { id: 'hepuzzle6', lvl: 1, s: 'Ein Frosch sitzt im Gras.', chunks: ['Ein Frosch', 'sitzt', 'im Gras.'] },
    { id: 'hepuzzle7', lvl: 1, s: 'Der Himmel ist weit.', chunks: ['Der', 'Himmel', 'ist', 'weit.'] },
    { id: 'hepuzzle8', lvl: 1, s: 'Die Kraniche tanzen.', chunks: ['Die', 'Kraniche', 'tanzen.'] },
    { id: 'hepuzzle9', lvl: 1, s: 'Wir winken den Vögeln.', chunks: ['Wir', 'winken', 'den Vögeln.'] },
    { id: 'hepuzzle10', lvl: 1, s: 'Die Gänse schnattern laut.', chunks: ['Die Gänse', 'schnattern', 'laut.'] },
    { id: 'hepuzzle11', lvl: 2, s: 'Die Kraniche rasten auf der feuchten Wiese.', chunks: ['Die Kraniche', 'rasten', 'auf der', 'feuchten', 'Wiese.'] },
    { id: 'hepuzzle12', lvl: 2, s: 'Im Herbst fliegen die Störche nach Afrika.', chunks: ['Im Herbst', 'fliegen', 'die Störche', 'nach Afrika.'] },
    { id: 'hepuzzle13', lvl: 2, s: 'Die Vögel fliegen in einem großen Keil.', chunks: ['Die Vögel', 'fliegen', 'in einem', 'großen', 'Keil.'] },
    { id: 'hepuzzle14', lvl: 2, s: 'Am Morgen liegt Nebel über der Wiese.', chunks: ['Am Morgen', 'liegt', 'Nebel', 'über der Wiese.'] },
    { id: 'hepuzzle15', lvl: 2, s: 'Der Kranich hat einen roten Fleck.', chunks: ['Der Kranich', 'hat', 'einen', 'roten', 'Fleck.'] },
    { id: 'hepuzzle16', lvl: 2, s: 'Ein Reiher steht still am Bach.', chunks: ['Ein Reiher', 'steht', 'still', 'am Bach.'] },
    { id: 'hepuzzle17', lvl: 2, s: 'Wir schauen den Kranichen lange nach.', chunks: ['Wir', 'schauen', 'den Kranichen', 'lange', 'nach.'] },
    { id: 'hepuzzle18', lvl: 2, s: 'Die Wildgänse rufen am Himmel.', chunks: ['Die Wildgänse', 'rufen', 'am Himmel.'] },
    { id: 'hepuzzle19', lvl: 2, s: 'Die Kraniche fressen Körner vom Feld.', chunks: ['Die Kraniche', 'fressen', 'Körner', 'vom Feld.'] },
    { id: 'hepuzzle20', lvl: 2, s: 'Bald ist die Wiese ganz leer.', chunks: ['Bald', 'ist', 'die Wiese', 'ganz', 'leer.'] },
    { id: 'hepuzzle21', lvl: 3, s: 'Jeden Herbst fliegen die Kraniche über unser Dorf.', chunks: ['Jeden Herbst', 'fliegen', 'die Kraniche', 'über', 'unser', 'Dorf.'] },
    { id: 'hepuzzle22', lvl: 3, s: 'Mit lauten Rufen steigen die Vögel in den Himmel.', chunks: ['Mit lauten Rufen', 'steigen', 'die Vögel', 'in den', 'Himmel.'] },
    { id: 'hepuzzle23', lvl: 3, s: 'Im Frühling kommen die Zugvögel wieder zu uns zurück.', chunks: ['Im Frühling', 'kommen', 'die Zugvögel', 'wieder', 'zu uns', 'zurück.'] },
    { id: 'hepuzzle24', lvl: 3, s: 'Auf der Wiese tanzen zwei Kraniche mit ausgebreiteten Flügeln.', chunks: ['Auf der Wiese', 'tanzen', 'zwei Kraniche', 'mit', 'ausgebreiteten', 'Flügeln.'] },
    { id: 'hepuzzle25', lvl: 3, s: 'Der Vogel an der Spitze hat die schwerste Arbeit.', chunks: ['Der Vogel', 'an der Spitze', 'hat', 'die schwerste', 'Arbeit.'] },
    { id: 'hepuzzle26', lvl: 3, s: 'Darum wechseln sich die Vögel an der Spitze ab.', chunks: ['Darum', 'wechseln', 'sich', 'die Vögel', 'an der Spitze', 'ab.'],
      alt: [['Darum', 'wechseln', 'die Vögel', 'sich', 'an der Spitze', 'ab.']] },
    { id: 'hepuzzle27', lvl: 3, s: 'Die Schwalben sammeln sich auf den Leitungen am Hof.', chunks: ['Die Schwalben', 'sammeln', 'sich', 'auf den Leitungen', 'am Hof.'] },
    { id: 'hepuzzle28', lvl: 3, s: 'Über den Feldern ziehen Wildgänse in langen Reihen.', chunks: ['Über den Feldern', 'ziehen', 'Wildgänse', 'in langen', 'Reihen.'] }
  ]);

  /* ===== Kranichwiese: Satztreppe ===== */
  add('treppe', 'he_kranich', [
    { id: 'hetreppe1', lvl: 1, steps: ['Der Kranich.', 'Der Kranich ist grau.', 'Der graue Kranich ist groß.'], check: { s: 'Der Kranich ist grau.', r: true } },
    { id: 'hetreppe2', lvl: 1, steps: ['Die Wiese.', 'Die Wiese ist nass.', 'Die nasse Wiese ist weit.'], check: { s: 'Die Wiese ist trocken.', r: false } },
    { id: 'hetreppe3', lvl: 1, steps: ['Der Vogel.', 'Der Vogel fliegt.', 'Der Vogel fliegt weit fort.'], check: { s: 'Der Vogel bleibt da.', r: false } },
    { id: 'hetreppe4', lvl: 1, steps: ['Das Nest.', 'Das Nest ist leer.', 'Das leere Nest ist im Baum.'], check: { s: 'Das Nest ist leer.', r: true } },
    { id: 'hetreppe5', lvl: 1, steps: ['Der Himmel.', 'Der Himmel ist grau.', 'Am grauen Himmel ziehen Vögel.'], check: { s: 'Der Himmel ist grau.', r: true } },
    { id: 'hetreppe6', lvl: 1, steps: ['Die Gans.', 'Die Gans ist weiß.', 'Die weiße Gans schnattert.'], check: { s: 'Die Gans ist schwarz.', r: false } },
    { id: 'hetreppe7', lvl: 2, steps: ['Die Kraniche.', 'Die Kraniche rufen.', 'Die Kraniche rufen laut.', 'Die Kraniche rufen laut am Morgen.'], check: { s: 'Die Kraniche sind ganz still.', r: false } },
    { id: 'hetreppe8', lvl: 2, steps: ['Der Storch.', 'Der Storch fliegt.', 'Der Storch fliegt nach Süden.', 'Der Storch fliegt im Herbst nach Süden.'], check: { s: 'Der Storch fliegt im Herbst fort.', r: true } },
    { id: 'hetreppe9', lvl: 2, steps: ['Ein Keil.', 'Ein Keil am Himmel.', 'Ein Keil aus Vögeln am Himmel.', 'Ein großer Keil aus Vögeln zieht am Himmel.'], check: { s: 'Die Vögel fliegen durcheinander.', r: false } },
    { id: 'hetreppe10', lvl: 2, steps: ['Die Schwalben.', 'Die Schwalben sitzen.', 'Die Schwalben sitzen auf der Leitung.', 'Viele Schwalben sitzen still auf der Leitung.'], check: { s: 'Die Schwalben sitzen auf der Leitung.', r: true } },
    { id: 'hetreppe11', lvl: 2, steps: ['Der Frosch.', 'Der Frosch sucht.', 'Der Frosch sucht ein Versteck.', 'Der Frosch sucht ein Versteck für den Winter.'], check: { s: 'Der Frosch sucht ein Versteck.', r: true } },
    { id: 'hetreppe12', lvl: 3, steps: ['Die Kraniche.', 'Die grauen Kraniche.', 'Die grauen Kraniche rasten.', 'Die grauen Kraniche rasten auf dem Stoppelfeld.', 'Die grauen Kraniche rasten auf dem Stoppelfeld und fressen Körner.'], check: { s: 'Die Kraniche fressen Körner.', r: true } },
    { id: 'hetreppe13', lvl: 3, steps: ['Der Nebel.', 'Der dichte Nebel.', 'Der dichte Nebel liegt über der Wiese.', 'Am Morgen liegt der dichte Nebel über der feuchten Wiese.'], check: { s: 'Am Abend liegt Nebel über der Wiese.', r: false } },
    { id: 'hetreppe14', lvl: 3, steps: ['Die Wildgänse.', 'Die Wildgänse ziehen.', 'Die Wildgänse ziehen über das Dorf.', 'Laut rufend ziehen die Wildgänse über das Dorf.'], check: { s: 'Die Wildgänse sind leise.', r: false } },
    { id: 'hetreppe15', lvl: 3, steps: ['Der Reiher.', 'Der graue Reiher.', 'Der graue Reiher steht im Bach.', 'Der graue Reiher steht ganz still im Bach und wartet auf Fische.'], check: { s: 'Der Reiher wartet auf Fische.', r: true } },
    { id: 'hetreppe16', lvl: 3, steps: ['Die Vögel.', 'Die Vögel fliegen fort.', 'Die Vögel fliegen in den warmen Süden.', 'Im Frühling kommen die Vögel aus dem warmen Süden zurück.'], check: { s: 'Die Vögel bleiben für immer im Süden.', r: false } }
  ]);

  /* ===== Pilzwald: Rätsel ===== */
  add('raetsel', 'he_pilz', [
    { id: 'heraetsel1', lvl: 1, lines: ['Ich habe einen Hut.', 'Ich habe einen Stiel.', 'Ich wachse im Wald.'], opts: [{ t: 'Pilz', e: '🍄' }, { t: 'Baum', e: '🌳' }, { t: 'Igel', e: '🦔' }], ok: 0 },
    { id: 'heraetsel2', lvl: 1, lines: ['Ich habe Stacheln.', 'Ich schlafe im Winter.'], opts: [{ t: 'Igel', e: '🦔' }, { t: 'Kastanie', e: '🌰' }, { t: 'Maus', e: '🐁' }], ok: 0 },
    { id: 'heraetsel3', lvl: 1, lines: ['Ich trage mein Haus.', 'Ich krieche durch das Moos.'], opts: [{ t: 'Schnecke', e: '🐌' }, { t: 'Käfer', e: '🐞' }, { t: 'Frosch', e: '🐸' }], ok: 0 },
    { id: 'heraetsel4', lvl: 1, lines: ['Ich bin braun und glatt.', 'Ich falle vom Baum.', 'Kinder sammeln mich gern.'], opts: [{ t: 'Kastanie', e: '🌰' }, { t: 'Apfel', e: '🍎' }, { t: 'Pilz', e: '🍄' }], ok: 0 },
    { id: 'heraetsel5', lvl: 1, lines: ['Ich rufe in der Nacht.', 'Ich habe große Augen.'], opts: [{ t: 'Eule', e: '🦉' }, { t: 'Hahn', e: '🐓' }, { t: 'Fuchs', e: '🦊' }], ok: 0 },
    { id: 'heraetsel6', lvl: 2, lines: ['Ich bin rot mit weißen Punkten.', 'Ich sehe schön aus.', 'Aber essen darf man mich nicht.'], opts: [{ t: 'Fliegenpilz', e: '🍄' }, { t: 'Marienkäfer', e: '🐞' }, { t: 'Erdbeere', e: '🍓' }], ok: 0 },
    { id: 'heraetsel7', lvl: 2, lines: ['Ich trommle mit dem Schnabel.', 'Ich wohne in einer Baumhöhle.', 'Auf meinem Kopf leuchtet etwas Rot.'], opts: [{ t: 'Specht', e: '🐦' }, { t: 'Eichhörnchen', e: '🐿️' }, { t: 'Igel', e: '🦔' }], ok: 0 },
    { id: 'heraetsel8', lvl: 2, lines: ['Ich bin weich und grün.', 'Ich wachse auf Steinen und Baumstämmen.', 'Man kann gut auf mir sitzen.'], opts: [{ t: 'Moos', e: '🌿' }, { t: 'Pilz', e: '🍄' }, { t: 'Zapfen', e: '🌲' }], ok: 0 },
    { id: 'heraetsel9', lvl: 2, lines: ['Ich habe ein rotes Fell und einen buschigen Schwanz.', 'Ich wohne in einem Bau unter der Erde.', 'Ich bin sehr schlau.'], opts: [{ t: 'Fuchs', e: '🦊' }, { t: 'Eichhörnchen', e: '🐿️' }, { t: 'Hund', e: '🐕' }], ok: 0 },
    { id: 'heraetsel10', lvl: 2, lines: ['Ich hänge an der Fichte.', 'Ich bin braun und habe viele Schuppen.', 'In mir stecken Samen.'], opts: [{ t: 'Zapfen', e: '🌲' }, { t: 'Kastanie', e: '🌰' }, { t: 'Pilz', e: '🍄' }], ok: 0 },
    { id: 'heraetsel11', lvl: 3, lines: ['Ich spanne mein Netz zwischen zwei Zweigen.', 'Am Morgen hängen Tropfen daran.', 'Ich habe acht Beine.'], opts: [{ t: 'Spinne', e: '🕷️' }, { t: 'Käfer', e: '🐞' }, { t: 'Ameise', e: '🐜' }], ok: 0 },
    { id: 'heraetsel12', lvl: 3, lines: ['Im Herbst sammle ich Nüsse und vergrabe sie.', 'Im Winter suche ich meine Verstecke.', 'Ich wohne in einem Kobel.'], opts: [{ t: 'Eichhörnchen', e: '🐿️' }, { t: 'Maus', e: '🐁' }, { t: 'Igel', e: '🦔' }], ok: 0 },
    { id: 'heraetsel13', lvl: 3, lines: ['Ich bin ganz still und grau.', 'Am Morgen verstecke ich die Bäume.', 'Wenn die Sonne scheint, verschwinde ich.'], opts: [{ t: 'Nebel', e: '🌫️' }, { t: 'Regen', e: '🌧️' }, { t: 'Wind', e: '🌬️' }], ok: 0 },
    { id: 'heraetsel14', lvl: 3, lines: ['Ich bin ein großes Tier mit einem Geweih.', 'Im Herbst röhre ich laut im Wald.', 'Mein Kind heißt Kalb.'], opts: [{ t: 'Hirsch', e: '🦌' }, { t: 'Kuh', e: '🐄' }, { t: 'Wildschwein', e: '🐗' }], ok: 0 }
  ]);

  /* ===== Pilzwald: Lies und tu ===== */
  add('tu', 'he_pilz', [
    { id: 'hetu1', lvl: 1, s: 'Tipp auf den Pilz.',
      things: [{ id: 'pilz', e: '🍄', label: 'Pilz' }, { id: 'kastanie', e: '🌰', label: 'Kastanie' }, { id: 'blatt', e: '🍂', label: 'Blatt' }], ans: { tap: 'pilz' } },
    { id: 'hetu2', lvl: 1, s: 'Tipp auf die Schnecke.',
      things: [{ id: 'schnecke', e: '🐌', label: 'Schnecke' }, { id: 'kaefer', e: '🐞', label: 'Käfer' }, { id: 'igel', e: '🦔', label: 'Igel' }], ans: { tap: 'schnecke' } },
    { id: 'hetu3', lvl: 1, s: 'Tipp auf den großen Pilz.',
      things: [{ id: 'gross', e: '🍄', label: 'Pilz', size: 1.3 }, { id: 'klein', e: '🍄', label: 'Pilz', size: 0.7 }], ans: { tap: 'gross' } },
    { id: 'hetu4', lvl: 1, s: 'Leg die Kastanie in den Korb.',
      things: [{ id: 'kastanie', e: '🌰', label: 'Kastanie' }, { id: 'blatt', e: '🍂', label: 'Blatt' }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'schale', e: 'svg:schale', label: 'Schale' }], ans: { drag: 'kastanie', to: 'korb' } },
    { id: 'hetu5', lvl: 1, s: 'Tipp auf den kleinen Igel.',
      things: [{ id: 'klein', e: '🦔', label: 'Igel', size: 0.7 }, { id: 'gross', e: '🦔', label: 'Igel', size: 1.3 }], ans: { tap: 'klein' } },
    { id: 'hetu6', lvl: 2, s: 'Leg das Blatt auf den Stein.',
      things: [{ id: 'blatt', e: '🍂', label: 'Blatt' }, { id: 'kastanie', e: '🌰', label: 'Kastanie' }],
      targets: [{ id: 'stein', e: 'svg:stein', label: 'Stein' }, { id: 'korb', e: '🧺', label: 'Korb' }], ans: { drag: 'blatt', to: 'stein' } },
    { id: 'hetu7', lvl: 2, s: 'Bring dem Igel einen Käfer.',
      things: [{ id: 'kaefer', e: '🐞', label: 'Käfer' }, { id: 'blatt', e: '🍂', label: 'Blatt' }],
      targets: [{ id: 'igel', e: '🦔', label: 'Igel' }, { id: 'eule', e: '🦉', label: 'Eule' }], ans: { drag: 'kaefer', to: 'igel' } },
    { id: 'hetu8', lvl: 2, s: 'Gib dem Eichhörnchen die Nuss.',
      things: [{ id: 'nuss', e: '🌰', label: 'Nuss' }, { id: 'blatt', e: '🍁', label: 'Blatt' }],
      targets: [{ id: 'eichhoernchen', e: '🐿️', label: 'Eichhörnchen' }, { id: 'schnecke', e: '🐌', label: 'Schnecke' }], ans: { drag: 'nuss', to: 'eichhoernchen' } },
    { id: 'hetu9', lvl: 2, s: 'Leg das Moos in die Schale.',
      things: [{ id: 'moos', e: '🌿', label: 'Moos' }, { id: 'stein', e: 'svg:stein', label: 'Stein' }],
      targets: [{ id: 'schale', e: 'svg:schale', label: 'Schale' }, { id: 'krug', e: 'svg:krug', label: 'Krug' }], ans: { drag: 'moos', to: 'schale' } },
    { id: 'hetu10', lvl: 2, s: 'Tipp auf das Tier, das sein Haus trägt.',
      things: [{ id: 'igel', e: '🦔', label: 'Igel' }, { id: 'schnecke', e: '🐌', label: 'Schnecke' }, { id: 'kaefer', e: '🐞', label: 'Käfer' }], ans: { tap: 'schnecke' } },
    { id: 'hetu11', lvl: 3, s: 'Pilze sammeln wir nur mit Erwachsenen. Gib den Pilz der Försterin. Sie kennt alle Pilze.',
      things: [{ id: 'pilz', e: '🍄', label: 'Pilz' }, { id: 'blatt', e: '🍂', label: 'Blatt' }],
      targets: [{ id: 'foersterin', e: '👩', label: 'Försterin' }, { id: 'eichhoernchen', e: '🐿️', label: 'Eichhörnchen' }], ans: { drag: 'pilz', to: 'foersterin' } },
    { id: 'hetu12', lvl: 3, s: 'Die Schnecke sucht ein feuchtes Plätzchen. Bring sie zum Moos.',
      things: [{ id: 'schnecke', e: '🐌', label: 'Schnecke' }, { id: 'kaefer', e: '🐞', label: 'Käfer' }],
      targets: [{ id: 'moos', e: '🌿', label: 'Moos' }, { id: 'stein', e: 'svg:stein', label: 'Stein' }], ans: { drag: 'schnecke', to: 'moos' } },
    { id: 'hetu13', lvl: 3, s: 'Im Korb liegen schon Nüsse. Leg noch die kleine Kastanie dazu.',
      things: [{ id: 'klein', e: '🌰', label: 'Kastanie', size: 0.7 }, { id: 'gross', e: '🌰', label: 'Kastanie', size: 1.3 }, { id: 'blatt', e: '🍂', label: 'Blatt' }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'schale', e: 'svg:schale', label: 'Schale' }], ans: { drag: 'klein', to: 'korb' } },
    { id: 'hetu14', lvl: 3, s: 'Es wird dunkel im Wald. Tipp auf das Tier, das jetzt aufwacht.',
      things: [{ id: 'eule', e: '🦉', label: 'Eule' }, { id: 'huhn', e: '🐔', label: 'Huhn' }, { id: 'schmetterling', e: '🦋', label: 'Schmetterling' }], ans: { tap: 'eule' } }
  ]);

  /* ===== Pilzwald: Lückensatz ===== */
  add('luecke', 'he_pilz', [
    { id: 'heluecke1', lvl: 1, s: 'Im Wald wächst ein _.', ok: 'Pilz', no: ['Pelz', 'Filz'] },
    { id: 'heluecke2', lvl: 1, s: 'Der Pilz hat einen _.', ok: 'Hut', no: ['Hund', 'Hof'] },
    { id: 'heluecke3', lvl: 1, s: 'Die Schnecke ist _.', ok: 'langsam', no: ['schnell', 'laut'] },
    { id: 'heluecke4', lvl: 1, s: 'Das Moos ist _.', ok: 'weich', no: ['Weg', 'Weile'] },
    { id: 'heluecke5', lvl: 1, s: 'Ein Igel hat _.', ok: 'Stacheln', no: ['Federn', 'Flossen'] },
    { id: 'heluecke6', lvl: 1, s: 'Die Eule ruft in der _.', ok: 'Nacht', no: ['Nase', 'Nadel'] },
    { id: 'heluecke7', lvl: 1, s: 'Der Fuchs ist _.', ok: 'rot', no: ['rund', 'Brot'] },
    { id: 'heluecke8', lvl: 1, s: 'Im Herbst fallen die _.', ok: 'Blätter', no: ['Bretter', 'Butter'] },
    { id: 'heluecke9', lvl: 1, s: 'Der Specht klopft am _.', ok: 'Baum', no: ['Bauch', 'Raum'] },
    { id: 'heluecke10', lvl: 1, s: 'Ich finde eine _.', ok: 'Feder', no: ['Feuer', 'Fell'] },
    { id: 'heluecke11', lvl: 1, s: 'Der Wald ist _.', ok: 'still', no: ['Stiel', 'Stuhl'] },
    { id: 'heluecke12', lvl: 2, s: 'Unter dem Laub schläft ein _.', ok: 'Igel', no: ['Insel', 'Engel'] },
    { id: 'heluecke13', lvl: 2, s: 'Der Fliegenpilz ist rot mit weißen _.', ok: 'Punkten', no: ['Pinseln', 'Pfunden'] },
    { id: 'heluecke14', lvl: 2, s: 'Pilze sammeln wir nur mit _.', ok: 'Erwachsenen', no: ['Eichhörnchen', 'Erdbeeren'] },
    { id: 'heluecke15', lvl: 2, s: 'Das Eichhörnchen springt von Ast zu _.', ok: 'Ast', no: ['Rast', 'Gast'] },
    { id: 'heluecke16', lvl: 2, s: 'Auf dem Waldboden liegen viele _.', ok: 'Zapfen', no: ['Zahlen', 'Zipfel'] },
    { id: 'heluecke17', lvl: 2, s: 'Der Hirsch hat ein großes _.', ok: 'Geweih', no: ['Gewicht', 'Gewitter'] },
    { id: 'heluecke18', lvl: 2, s: 'Nach dem Regen riecht der Wald _.', ok: 'frisch', no: ['Fisch', 'Frosch'] },
    { id: 'heluecke19', lvl: 2, s: 'Die Spinne baut ein _.', ok: 'Netz', no: ['Nest', 'Nuss'] },
    { id: 'heluecke20', lvl: 2, s: 'Die Kastanie steckt in einer stacheligen _.', ok: 'Hülle', no: ['Halle', 'Hilfe'] },
    { id: 'heluecke21', lvl: 2, s: 'Die Försterin kennt jeden Weg im _.', ok: 'Wald', no: ['Wal', 'Wand'] },
    { id: 'heluecke22', lvl: 2, s: 'Die Maus versteckt sich unter einer _.', ok: 'Wurzel', no: ['Würze', 'Wurst'] },
    { id: 'heluecke23', lvl: 3, s: 'Manche Pilze sind giftig. Darum essen wir nur Pilze, die ein Erwachsener genau _.', ok: 'kennt', no: ['kämmt', 'rennt'] },
    { id: 'heluecke24', lvl: 3, s: 'Pilze mögen es feucht. Nach einem warmen _ wachsen besonders viele.', ok: 'Regen', no: ['Rasen', 'Riegel'] },
    { id: 'heluecke25', lvl: 3, s: 'Unter dem Hut vieler Pilze sind feine _. Dort sitzen die Sporen.', ok: 'Lamellen', no: ['Laternen', 'Kamele'] },
    { id: 'heluecke26', lvl: 3, s: 'Der Igel frisst sich im Herbst dick und rund. Dann kann er den ganzen Winter _.', ok: 'schlafen', no: ['schlagen', 'schaffen'] },
    { id: 'heluecke27', lvl: 3, s: 'Das Eichhörnchen hat sein Nest hoch oben im Baum gebaut. Das Nest heißt _.', ok: 'Kobel', no: ['Kabel', 'Hobel'] },
    { id: 'heluecke28', lvl: 3, s: 'Die Blätter am Boden werden langsam zu _. Darin wachsen im Frühling neue Pflanzen.', ok: 'Erde', no: ['Erbse', 'Herde'] },
    { id: 'heluecke29', lvl: 3, s: 'Im Herbst röhrt der Hirsch. Man hört ihn weit durch den _.', ok: 'Wald', no: ['Walzer', 'Wal'] },
    { id: 'heluecke30', lvl: 3, s: 'Die Ameisen tragen Nadeln und Zweige zusammen. So bauen sie ihren _.', ok: 'Hügel', no: ['Flügel', 'Bügel'] },
    { id: 'heluecke31', lvl: 3, s: 'Moos hält das Wasser fest wie ein _. Darum ist es im Wald so feucht.', ok: 'Schwamm', no: ['Schwan', 'Schwanz'] },
    { id: 'heluecke32', lvl: 3, s: 'Die Sonne bricht durch den Nebel. Da glitzert der ganze Wald wie _.', ok: 'Silber', no: ['Silbe', 'Sieb'] }
  ]);

  /* ===== Laternenweg: Ein Brief ===== */
  add('brief', 'he_laterne', [
    { id: 'hebrief1', lvl: 1, from: 'Die Bäuerin', text: 'Hallo {name}, heute Abend ist der Laternenumzug. Bring deine Laterne mit. Wir treffen uns am Hoftor.',
      qs: [{ q: 'Was soll {name} mitbringen?', opts: ['die Laterne', 'den Drachen', 'den Korb'], ok: 0 }] },
    { id: 'hebrief2', lvl: 1, from: 'Oma', text: 'Hallo {name}, ich habe dir Hörnchen gebacken. Sie liegen in der blauen Dose. Teil sie mit deinen Freunden.',
      qs: [{ q: 'Wo liegen die Hörnchen?', opts: ['in der roten Dose', 'in der blauen Dose', 'im Korb'], ok: 1 }] },
    { id: 'hebrief3', lvl: 1, from: 'Die Försterin', text: 'Hallo {name}, im Wald wird es jetzt früh dunkel. Nimm eine Laterne mit, wenn du kommst.',
      qs: [{ q: 'Was soll {name} mitnehmen?', opts: ['einen Schirm', 'eine Laterne', 'eine Mütze'], ok: 1 }] },
    { id: 'hebrief4', lvl: 1, from: 'Das Eichhörnchen', text: 'Hallo {name}, danke für die Nüsse. Ich habe sie gut versteckt. Im Winter esse ich sie.',
      qs: [{ q: 'Wofür sagt das Eichhörnchen danke?', opts: ['für die Nüsse', 'für die Äpfel', 'für das Licht'], ok: 0 }] },
    { id: 'hebrief5', lvl: 2, from: 'Die Lehrerin', text: 'Hallo {name}, morgen basteln wir Laternen. Bring bitte ein leeres Glas und buntes Papier mit. Kleister haben wir in der Schule.',
      qs: [{ q: 'Was soll {name} mitbringen?', opts: ['ein Glas und Papier', 'Kleister und eine Schere', 'eine Kerze'], ok: 0 },
        { q: 'Was gibt es schon in der Schule?', opts: ['Gläser', 'Kleister', 'Laternen'], ok: 1 }] },
    { id: 'hebrief6', lvl: 2, from: 'Der Bauer', text: 'Hallo {name}, am Martinsabend brennt auf der Wiese ein großes Feuer. Danach gibt es heißen Apfelsaft für alle. Zieh dich warm an, es wird kalt.',
      qs: [{ q: 'Wo brennt das Feuer?', opts: ['im Hof', 'auf der Wiese', 'im Wald'], ok: 1 },
        { q: 'Was gibt es danach?', opts: ['Tee', 'Milch', 'heißen Apfelsaft'], ok: 2 }] },
    { id: 'hebrief7', lvl: 2, from: 'Jonas', text: 'Hallo {name}, meine Laterne ist kaputt. Der Wind hat sie umgeweht. Darf ich morgen mit dir zusammen gehen? Deine Laterne ist so schön hell.',
      qs: [{ q: 'Was ist mit der Laterne von Jonas?', opts: ['Sie ist nass.', 'Sie ist kaputt.', 'Sie ist weg.'], ok: 1 },
        { q: 'Was möchte Jonas?', opts: ['mit {name} zusammen gehen', 'eine neue Kerze', 'zu Hause bleiben'], ok: 0 }] },
    { id: 'hebrief8', lvl: 3, from: 'Die Bäuerin', text: 'Hallo {name}, kennst du die Geschichte von Martin? An einem kalten Abend ritt er zu einer Stadt. Am Tor saß ein Mann, der fror. Martin hatte nur seinen Mantel. Da teilte er ihn mit seinem Schwert und gab dem Mann eine Hälfte. An ihn denken wir, wenn wir mit unseren Laternen gehen.',
      qs: [{ q: 'Wem half Martin?', opts: ['einem Mann, der fror', 'einem Kind, das weinte', 'einem Pferd'], ok: 0 },
        { q: 'Was teilte Martin?', opts: ['sein Brot', 'seinen Mantel', 'sein Pferd'], ok: 1 },
        { q: 'Womit teilte er ihn?', opts: ['mit einer Schere', 'mit den Händen', 'mit seinem Schwert'], ok: 2 }] },
    { id: 'hebrief9', lvl: 3, from: 'Oma', text: 'Hallo {name}, die Gänse auf dem Hof sind jetzt ganz weiß und rund. Am Abend sitzen sie im Stall und schnattern leise. Ich habe dir aus Mürbeteig eine kleine Gans gebacken. Sie liegt neben deiner Laterne auf dem Fensterbrett.',
      qs: [{ q: 'Wo sitzen die Gänse am Abend?', opts: ['im Stall', 'auf dem Teich', 'im Garten'], ok: 0 },
        { q: 'Was hat Oma gebacken?', opts: ['einen Kuchen', 'eine kleine Gans', 'ein Brot'], ok: 1 },
        { q: 'Wo liegt das Gebäck?', opts: ['auf dem Tisch', 'im Korb', 'auf dem Fensterbrett'], ok: 2 }] },
    { id: 'hebrief10', lvl: 3, from: 'Die Försterin', text: 'Hallo {name}, gestern Abend habe ich am Waldrand viele kleine Lichter gesehen. Zuerst dachte ich an Glühwürmchen. Aber im November gibt es keine. Es waren die Kinder mit ihren Laternen. Sie haben gesungen, und die Eule hat zugehört.',
      qs: [{ q: 'Woran dachte die Försterin zuerst?', opts: ['an Sterne', 'an Glühwürmchen', 'an Kerzen'], ok: 1 },
        { q: 'Wer war es wirklich?', opts: ['die Kinder mit Laternen', 'die Bauern mit Fackeln', 'der Mond'], ok: 0 },
        { q: 'Wer hat zugehört?', opts: ['der Fuchs', 'das Reh', 'die Eule'], ok: 2 }] }
  ]);

  /* ===== Laternenweg: Silben legen ===== */
  add('silben', 'he_laterne', [
    { id: 'hesilben1', lvl: 1, w: 'Fun|ken', e: '✨' },
    { id: 'hesilben2', lvl: 1, w: 'Ster|ne', e: '⭐' },
    { id: 'hesilben3', lvl: 1, w: 'Man|tel', e: '🧥' },
    { id: 'hesilben4', lvl: 1, w: 'Rei|ter', e: '🏇' },
    { id: 'hesilben5', lvl: 1, w: 'Lie|der', e: '🎶' },
    { id: 'hesilben6', lvl: 1, w: 'Feu|er', e: '🔥' },
    { id: 'hesilben7', lvl: 1, w: 'A|bend', e: '🌆' },
    { id: 'hesilben8', lvl: 1, w: 'Hörn|chen', e: '🥐' },
    { id: 'hesilben9', lvl: 1, w: 'Müt|ze' },
    { id: 'hesilben10', lvl: 1, w: 'Hand|schuh', e: '🧤' },
    { id: 'hesilben11', lvl: 2, w: 'La|ter|ne', e: '🏮' },
    { id: 'hesilben12', lvl: 2, w: 'Lam|pi|on', e: '🏮' },
    { id: 'hesilben13', lvl: 2, w: 'Ge|schich|te', e: '📖' },
    { id: 'hesilben14', lvl: 2, w: 'Pa|pier', e: '📜' },
    { id: 'hesilben15', lvl: 2, w: 'Mond|licht', e: '🌙' },
    { id: 'hesilben16', lvl: 2, w: 'Ge|sang', e: '🎶' },
    { id: 'hesilben17', lvl: 2, w: 'Dun|kel|heit', e: '🌑' },
    { id: 'hesilben18', lvl: 2, w: 'Kleis|ter' },
    { id: 'hesilben19', lvl: 2, w: 'Tee|licht', e: '🕯️' },
    { id: 'hesilben20', lvl: 2, w: 'Mar|ti|ni' },
    { id: 'hesilben21', lvl: 3, w: 'La|ter|nen|lied', e: '🎶', decoy: 'ten' },
    { id: 'hesilben22', lvl: 3, w: 'Ster|nen|him|mel', e: '✨', decoy: 'mal' },
    { id: 'hesilben23', lvl: 3, w: 'Mar|tins|feu|er', e: '🔥', decoy: 'tan' },
    { id: 'hesilben24', lvl: 3, w: 'Sei|den|pa|pier', decoy: 'per' },
    { id: 'hesilben25', lvl: 3, w: 'Mar|tins|hörn|chen', e: '🥐', decoy: 'horn' },
    { id: 'hesilben26', lvl: 3, w: 'A|bend|däm|me|rung', e: '🌆', decoy: 'dam' },
    { id: 'hesilben27', lvl: 3, w: 'La|ter|nen|um|zug', e: '🏮', decoy: 'zog' },
    { id: 'hesilben28', lvl: 3, w: 'Man|tel|knopf', e: '🧥', decoy: 'kopf' },
    { id: 'hesilben29', lvl: 3, w: 'Gän|se|fe|der', decoy: 'fa' },
    { id: 'hesilben30', lvl: 3, w: 'Lich|ter|ket|te', decoy: 'kat' }
  ]);

  /* ===== Laternenweg: Bild zum Satz ===== */
  add('bild', 'he_laterne', [
    { id: 'hebild25', lvl: 1, s: 'Die Laterne leuchtet.', opts: ['🏮', '🧺', '🍂'], ok: 0 },
    { id: 'hebild26', lvl: 1, s: 'Der Mond scheint.', opts: ['🌙', '☀️', '🌧️'], ok: 0 },
    { id: 'hebild27', lvl: 1, s: 'Ein Stern ist am Himmel.', opts: ['⭐', '☁️', '🌈'], ok: 0 },
    { id: 'hebild28', lvl: 1, s: 'Eine Kerze brennt im Glas.', opts: ['🕯️', '🧤', '🍎'], ok: 0 },
    { id: 'hebild29', lvl: 1, s: 'Ich trage einen Mantel.', opts: ['🧥', '🧤', '👒'], ok: 0 },
    { id: 'hebild30', lvl: 1, s: 'Das Pferd läuft.', opts: ['🐎', '🐄', '🐑'], ok: 0 },
    { id: 'hebild31', lvl: 1, s: 'Es ist Nacht.', opts: ['🌙⭐', '☀️🌳', '🌈🌳'], ok: 0 },
    { id: 'hebild32', lvl: 1, s: 'Wir singen zusammen.', opts: ['🎶', '📖', '🍞'], ok: 0 },
    { id: 'hebild33', lvl: 2, s: 'Der Reiter reitet durch die Nacht.', opts: ['🏇🌙', '🏇☀️', '🚶🌙'], ok: 0 },
    { id: 'hebild34', lvl: 2, s: 'Zwei Kinder teilen einen Apfel.', opts: ['🧒🍎🧒', '🧒🍐🧒', '🧒🍎'], ok: 0 },
    { id: 'hebild35', lvl: 2, s: 'Am Himmel stehen Mond und Sterne.', opts: ['🌙⭐⭐', '☀️☁️', '🌧️☁️'], ok: 0 },
    { id: 'hebild36', lvl: 2, s: 'Im Haus brennt eine Kerze.', opts: ['🏠🕯️', '🏠🌙', '⛺🕯️'], ok: 0 },
    { id: 'hebild37', lvl: 2, s: 'Die Enten laufen über den Hof.', opts: ['🦆🦆', '🐓🐓', '🐑🐑'], ok: 0 },
    { id: 'hebild38', lvl: 2, s: 'Im Dunkeln leuchtet ein kleines Licht.', opts: ['🌑🕯️', '☀️🕯️', '🌑🌧️'], ok: 0 },
    { id: 'hebild39', lvl: 2, s: 'Wir tragen warme Schals und Handschuhe.', opts: ['🧣🧤', '👒🕶️', '🧣👡'], ok: 0 },
    { id: 'hebild40', lvl: 2, s: 'Ein Mann friert im kalten Wind.', opts: ['🥶🌬️', '🥵☀️', '😴🌙'], ok: 0 },
    { id: 'hebild41', lvl: 3, s: 'Martin reitet auf seinem Pferd durch das Stadttor. Es ist kalt, und es schneit.', opts: ['🏇❄️', '🏇☀️', '🚶❄️'], ok: 0 },
    { id: 'hebild42', lvl: 3, s: 'Die Kinder gehen mit ihren Laternen. Über ihnen leuchtet der Mond.', opts: ['🧒🏮🌙', '🧒🏮☀️', '🧒🪁🌙'], ok: 0 },
    { id: 'hebild43', lvl: 3, s: 'Am Martinsfeuer ist es warm. Die Funken fliegen hoch in den dunklen Himmel.', opts: ['🔥🌙', '🔥☀️', '💧🌙'], ok: 0 },
    { id: 'hebild44', lvl: 3, s: 'Oma hat Hörnchen gebacken. Wir teilen sie mit allen Kindern.', opts: ['🥐🧒🧒', '🍞🧒🧒', '🥐'], ok: 0 },
    { id: 'hebild45', lvl: 3, s: 'Der Wind ist stark. Die Laterne schaukelt hin und her, aber das Licht bleibt an.', opts: ['🌬️🏮', '☀️🏮', '🌧️☂️'], ok: 0 },
    { id: 'hebild46', lvl: 3, s: 'Nach dem Umzug gehen alle nach Hause. Dort ist es warm und hell.', opts: ['🏠💡', '🏠🌑', '⛺🌑'], ok: 0 },
    { id: 'hebild47', lvl: 3, s: 'Heute leuchten keine Sterne. Nur der Mond ist zu sehen.', opts: ['🌙', '🌙⭐⭐', '⭐⭐'], ok: 0 },
    { id: 'hebild48', lvl: 3, s: 'Eine Eule sitzt auf dem Ast. Sie schaut den Laternen zu.', opts: ['🦉🏮', '🦉☀️', '🐦🏮'], ok: 0 }
  ]);

})(window.L = window.L || {});
