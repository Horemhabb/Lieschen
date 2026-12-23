/* Lieschen – jahr_winter.js: der Winter im Jahreskreis (Dezember bis Februar).
 * Zwei Kartenblätter: „Der Winterwald“ (winterwald, erstes Blatt der Jahreszeit) und
 * „Die stille Zeit“ (lichtmess, danach). Zehn Orte, zwanzig Kapitel, Übungen aller 29 Formen.
 * Formate: docs/JAHRESKREIS.md und docs/ERWEITERUNG-TAL.md. Jede Aufgabe trägt `place`.
 * id-Präfix wi (Orte wi_…, Kapitel wi0–wi19, Aufgaben wi<form><nr>). Silbengrenzen mit „|“.
 * Waldorf-Epochen: Hausbau (die warme Stube) und Handwerk (Schnitzen, Spinnen, Kerzenziehen).
 * Natur: Mitteleuropa im Winter. Eis nur mit Erwachsenen.
 */
(function (L) {
  'use strict';
  var C = L.content;

  // hängt Aufgaben an eine Liste an (nie überschreiben) und vergibt id und Ort:
  // put('bild', 'wi_lichtung', [...]) → ids wibild1, wibild2 … (fortlaufend je Form)
  var nextNr = {};
  function put(typ, place, list) {
    C[typ] = C[typ] || [];
    nextNr[typ] = nextNr[typ] || 0;
    list.forEach(function (x) {
      nextNr[typ] += 1;
      x.id = 'wi' + typ + nextNr[typ];
      x.place = place;
      C[typ].push(x);
    });
  }

  /* ---------- Kartenblätter ---------- */
  C.sheets.push(
    { id: 'winterwald', name: 'Der Winterwald', book: 'Wo der Schnee leise fällt', season: 'winter', first: true, color: '#6f8496' },
    { id: 'lichtmess', name: 'Die stille Zeit', book: 'Vom Sternenlicht zum Schneeglöckchen', season: 'winter', after: 'winterwald', color: '#a88c5c' }
  );

  /* ---------- Orte im Winterwald ---------- */
  C.places.push(
    {
      id: 'wi_lichtung', sheet: 'winterwald', name: 'Spurenlichtung', acc: 'die Spurenlichtung', to: 'zur Spurenlichtung', dat: 'der Spurenlichtung',
      unlock: 0, color: '#8fa3b0', mix: { bild: 3, spur: 1, rf: 3 },
      intro: 'Über Nacht ist Schnee gefallen. Auf der Lichtung ist alles weiß und still. Nur kleine Spuren erzählen, wer schon wach war.',
      outdoor: [
        'Geh hinaus und such Spuren im Schnee oder im feuchten Boden. Waren es Vögel, Hunde oder Menschen?',
        'Stapf eine lange Spur in den Schnee. Dreh dich um und schau sie dir an.',
        'Lauf eine große Schnecke in den Schnee oder ins Gras, von außen nach innen.',
        'Bleib eine Minute ganz still stehen. Hörst du, wie leise der Winter ist?'
      ],
      hands: [
        'Drück deine Hand in Schnee, Sand oder Knete. Wie sieht deine Spur aus?',
        'Mal mit dem Finger Vogelspuren auf ein beschlagenes Fenster.',
        'Leg aus kleinen Steinen oder Zapfen eine Spur über den Tisch.'
      ]
    },
    {
      id: 'wi_futterhaus', sheet: 'winterwald', name: 'Futterhaus', acc: 'das Futterhaus', to: 'zum Futterhaus', dat: 'dem Futterhaus',
      unlock: 2, color: '#9a7b5a', mix: { raetsel: 2, wfrage: 2, legen: 3 },
      intro: 'Am Waldrand steht ein kleines Futterhaus aus Holz. Meisen, Finken und das Rotkehlchen kommen zu Besuch. Wer leise ist, kann ihnen zuschauen.',
      outdoor: [
        'Schau aus dem Fenster oder geh hinaus: Welche Vögel siehst du heute?',
        'Hör genau hin. Singt irgendwo ein Vogel, obwohl es Winter ist?',
        'Such einen Busch mit roten Beeren. Vögel fressen sie im Winter gern.',
        'Stell eine flache Schale mit frischem Wasser für die Vögel hinaus, wenn es nicht friert.'
      ],
      hands: [
        'Füll mit einem Erwachsenen Körner in ein Futterhaus.',
        'Mal einen Vogel und gib ihm ein warmes Federkleid aus vielen kleinen Strichen.',
        'Fädle ungesalzene Erdnüsse in der Schale auf einen Faden. Häng die Kette mit einem Erwachsenen in einen Baum.'
      ]
    },
    {
      id: 'wi_huette', sheet: 'winterwald', name: 'Holzfällerhütte', acc: 'die Holzfällerhütte', to: 'zur Holzfällerhütte', dat: 'der Holzfällerhütte',
      unlock: 4, color: '#7d6a52', mix: { kompo: 3, tu: 2, sortier: 2 },
      intro: 'Tief im Wald steht die Hütte des Holzfällers. Vor der Tür liegt Holz, hoch gestapelt. Daneben wartet ein Schlitten, und aus dem Schornstein steigt Rauch.',
      outdoor: [
        'Such einen Holzstapel. Siehst du die Ringe in den Stämmen?',
        'Riech an einem Stück Holz oder an der Rinde. Wonach duftet es?',
        'Zieh einen Schlitten oder eine Kiste ein Stück durch den Schnee. Ist das schwer?',
        'Such einen Baumstumpf und zähl ein paar Ringe. Jeder Ring ist ein Jahr.'
      ],
      hands: [
        'Bau aus kleinen Stöcken einen Holzstapel, kreuz und quer.',
        'Schleif ein Stück Holz mit Sandpapier glatt. Fühl, wie es weicher wird.',
        'Bau aus Stöckchen und einer Schnur einen kleinen Schlitten.'
      ]
    },
    {
      id: 'wi_weiher', sheet: 'winterwald', name: 'Stiller Weiher', acc: 'den stillen Weiher', to: 'zum stillen Weiher', dat: 'dem stillen Weiher',
      unlock: 6, color: '#6d8a99', mix: { praep: 4, luecke: 3 },
      intro: 'Der Weiher ist zugefroren. Das Schilf trägt Raureif wie feines Glas. Unter dem Eis schlafen die Frösche, und die Fische schwimmen ganz langsam.',
      outdoor: [
        'Such eine gefrorene Pfütze. Klopf vorsichtig mit dem Finger darauf. Wie klingt das Eis?',
        'Aufs Eis gehst du nur mit einem Erwachsenen, der sagt: Hier ist es sicher.',
        'Such Raureif an Gräsern, Zweigen oder Zäunen. Schau ihn dir ganz nah an.',
        'Hauch in die kalte Luft. Siehst du deinen Atem wie eine kleine Wolke?'
      ],
      hands: [
        'Füll Wasser in eine Schale und leg Beeren oder Zweige hinein. Stell sie über Nacht hinaus, wenn es friert.',
        'Halte einen Eiswürfel in der Hand. Wie lange dauert es, bis er schmilzt?',
        'Falte aus Papier ein kleines Boot für den Frühling.'
      ]
    },
    {
      id: 'wi_fuchsbau', sheet: 'winterwald', name: 'Fuchsbau', acc: 'den Fuchsbau', to: 'zum Fuchsbau', dat: 'dem Fuchsbau',
      unlock: 8, color: '#a0603e', mix: { wer: 2, paare: 2, blitz: 3 },
      intro: 'Am Hang unter den Fichten hat der Fuchs seinen Bau. Ringsum liegen Zapfen im Schnee. Wenn es dämmert, schnürt der Fuchs durch den Wald.',
      outdoor: [
        'Sammle drei Zapfen. Sind sie alle gleich groß?',
        'Such einen angeknabberten Zapfen. Vielleicht war ein Eichhörnchen da.',
        'Geh in der Dämmerung mit einem Erwachsenen ans Fenster oder vor die Tür. Wird es langsam dunkel?',
        'Setz deine Füße hintereinander wie der Fuchs. Kannst du so eine gerade Spur laufen?'
      ],
      hands: [
        'Leg einen Zapfen an einen warmen Ort. Öffnen sich seine Schuppen?',
        'Bau aus Moos, Rinde und Zweigen eine kleine Höhle für ein Tier.',
        'Forme aus Knete oder Bienenwachs einen kleinen Fuchs mit buschigem Schwanz.'
      ]
    }
  );

  /* ---------- Orte in der stillen Zeit ---------- */
  C.places.push(
    {
      id: 'wi_stube', sheet: 'lichtmess', name: 'Warme Stube', acc: 'die warme Stube', to: 'in die warme Stube', dat: 'der warmen Stube',
      unlock: 0, color: '#a6563f', mix: { rezept: 1, puzzle: 3, anlaut: 3 },
      intro: 'Draußen pfeift der Wind. In der Stube knistert der Kachelofen. Im Ofenrohr brutzeln Bratäpfel, und es duftet nach Zimt.',
      outdoor: [
        'Geh einmal ums Haus. Wo kommt der Rauch heraus, wo ist das Dach?',
        'Fühl draußen an einer Hauswand. Ist sie kalt? Und drinnen?',
        'Schau, wo der Schnee auf dem Dach zuerst schmilzt.',
        'Such draußen Holz, Stein und Lehm. Woraus sind die Häuser gebaut?'
      ],
      hands: [
        'Bau aus Bauklötzen oder Kartons ein kleines Haus mit einem Dach.',
        'Leg dich auf eine warme Decke und hör eine Weile nur dem Haus zu.',
        'Back mit einem Erwachsenen einen Bratapfel im Ofen.'
      ]
    },
    {
      id: 'wi_spinnstube', sheet: 'lichtmess', name: 'Spinnstube', acc: 'die Spinnstube', to: 'in die Spinnstube', dat: 'der Spinnstube',
      unlock: 2, color: '#8c7a9b', mix: { treppe: 2, genau: 3, brief: 1 },
      intro: 'In der Spinnstube schnurrt das Spinnrad. Auf der Bank schnitzt der Großvater, und die Späne duften nach Holz. Hier erzählt man sich Geschichten.',
      outdoor: [
        'Such draußen einen geraden Stock, der sich gut zum Schnitzen eignet.',
        'Such an einem Zaun oder in einer Hecke einen Faden, eine Feder oder ein Büschel Haare.',
        'Schau dir die Rinde von drei Bäumen an. Ist sie glatt, rissig oder schuppig?',
        'Geh hinaus, wenn es dämmert. Wann gehen die ersten Lichter im Dorf an?'
      ],
      hands: [
        'Schäl mit einem Erwachsenen die Rinde von einem frischen Stock. Wie fühlt sich das Holz darunter an?',
        'Dreh ein Stück Wolle zwischen Daumen und Finger zu einem Faden.',
        'Erzähl jemandem eine kurze Geschichte, die du dir selbst ausgedacht hast.'
      ]
    },
    {
      id: 'wi_sternweg', sheet: 'lichtmess', name: 'Sternenweg', acc: 'den Sternenweg', to: 'auf den Sternenweg', dat: 'dem Sternenweg',
      unlock: 4, color: '#4f5f86', mix: { vers: 3, reim: 2, echo: 1 },
      fest: 'Dreikönig',
      intro: 'Es ist eine klare, kalte Nacht. Über dem Dorf funkeln die Sterne. Kinder tragen einen goldenen Stern von Haus zu Haus und singen.',
      outdoor: [
        'Schau mit einem Erwachsenen in den Abendhimmel. Wie viele Sterne siehst du?',
        'Such den Mond. Ist er rund, oder sieht er aus wie eine Sichel?',
        'Geh mit einem Erwachsenen und einer Laterne ein Stück durch die Dunkelheit.',
        'Sing draußen leise ein Lied, das du gern magst.'
      ],
      hands: [
        'Falte oder schneide aus goldenem Papier einen Stern.',
        'Stich mit einer Nadel kleine Löcher in ein dunkles Papier und halte es vor eine Lampe. Jetzt hast du einen Sternenhimmel.',
        'Leg aus Steinen oder Bohnen ein Sternbild auf den Tisch.'
      ]
    },
    {
      id: 'wi_eisblumen', sheet: 'lichtmess', name: 'Eisblumenfenster', acc: 'das Eisblumenfenster', to: 'zum Eisblumenfenster', dat: 'dem Eisblumenfenster',
      unlock: 6, color: '#8fb0b8', mix: { wortbild: 3, ieei: 3, schlange: 2 },
      intro: 'Heute Morgen sind Eisblumen am Fenster gewachsen. Sie sehen aus wie Farne und Federn aus Glas. Lies ganz genau, so fein wie die Eisblumen.',
      outdoor: [
        'Such draußen Eis mit feinen Mustern, an einer Pfütze, an einem Auto oder an einem Fenster.',
        'Fang eine Schneeflocke auf einem dunklen Ärmel. Wie viele Spitzen hat sie?',
        'Such einen Eiszapfen. Schau ihn an, aber stell dich nicht darunter.',
        'Schreib mit dem Finger ein Wort in den Schnee oder auf ein beschlagenes Fenster.'
      ],
      hands: [
        'Hauch an eine kalte Scheibe und mal mit dem Finger eine Blume hinein.',
        'Schneide aus gefaltetem Papier eine Schneeflocke mit sechs Spitzen.',
        'Mal mit weißer Kreide Eisblumen auf dunkles Papier.'
      ]
    },
    {
      id: 'wi_lichtgarten', sheet: 'lichtmess', name: 'Lichtgarten', acc: 'den Lichtgarten', to: 'in den Lichtgarten', dat: 'dem Lichtgarten',
      unlock: 8, color: '#c2a25a', mix: { malen: 1, folge: 2, silben: 3 },
      fest: 'Lichtmess',
      intro: 'Es ist Lichtmess. Die Tage sind schon länger geworden. Im Fenster stehen die neuen Kerzen, und im Garten blüht das erste Schneeglöckchen.',
      outdoor: [
        'Such im Garten oder im Park die ersten Schneeglöckchen. Nur anschauen, nicht pflücken!',
        'Schau am Nachmittag, wann es dunkel wird. Ist es später als im Dezember?',
        'Such an Bäumen und Büschen Knospen. Sie warten auf den Frühling.',
        'Hör am Morgen genau hin. Singt schon eine Meise oder eine Amsel?'
      ],
      hands: [
        'Roll aus einer Platte Bienenwachs eine Kerze. Kerzenziehen geht nur mit einem Erwachsenen.',
        'Stell einen Zweig von einem Strauch ins Wasser. Schau jeden Tag, ob die Knospen aufgehen.',
        'Mal ein Schneeglöckchen mit drei weißen Blütenblättern und einem grünen Stiel.'
      ]
    }
  );

  /* ---------- Die Geschichte: {name} geht durch den Winter ---------- */
  C.story.push(
    { id: 'wi0', sheet: 'winterwald', title: 'Der erste Schnee', need: 0, text: 'In der Nacht ist es ganz still geworden. Als {name} am Morgen hinausschaut, ist die Welt weiß. Schnee liegt auf den Zäunen, auf den Dächern und auf jedem kleinen Ast. Die Luft ist kalt und klar. {name} zieht die warme Mütze an und geht hinaus. Der Schnee knirscht bei jedem Schritt. Hinter dem Dorf beginnt der Wald. Die Tannen tragen dicke weiße Mäntel. „Komm“, flüstert der Wald. „Im Winter habe ich viele Geheimnisse.“' },
    { id: 'wi1', sheet: 'winterwald', title: 'Spuren auf der Lichtung', need: 1, text: 'Mitten im Wald liegt eine Lichtung. Der Schnee darauf ist glatt wie ein frisches Blatt Papier. Doch jemand hat schon darauf geschrieben. Hier sind kleine Sterne, das war ein Vogel. Dort sind lange Abdrücke hintereinander, da ist ein Hase gehoppelt. Und eine feine, gerade Reihe führt in den Wald hinein. {name} geht ihr leise nach. Wer hat diese Spur gemacht? {name} weiß es noch nicht. Aber der Schnee wird es verraten.' },
    { id: 'wi2', sheet: 'winterwald', title: 'Am Futterhaus', need: 2, text: 'Am Waldrand steht ein kleines Futterhaus auf einem Pfahl. Die Försterin füllt gerade Körner hinein. „Im Winter finden die Vögel wenig“, sagt sie. „Da helfen wir ein bisschen.“ Schon kommt eine Kohlmeise mit gelbem Bauch. Dann eine Blaumeise mit blauer Kappe. Ein Rotkehlchen hüpft auf den Schnee und schaut {name} mit runden Augen an. Die Försterin lächelt. „Wenn du ganz still bist, kommen sie ganz nah.“ Und {name} ist so still wie der Schnee.' },
    { id: 'wi3', sheet: 'winterwald', title: 'Der Holzfäller', need: 3, text: 'Tief im Wald klingt eine Axt: tock, tock, tock. Vor einer kleinen Hütte steht der Holzfäller. Er hat einen dicken Bart und Hände so rau wie Rinde. Neben ihm liegt ein hoher Stapel aus Holz. Das Holz riecht nach Harz und nach Sommer. „Daraus wird Wärme für das ganze Dorf“, sagt er. Ein Pferd mit einer Decke auf dem Rücken zieht einen Schlitten voller Stämme. Sein Atem steigt wie kleine Wolken in die Luft.' },
    { id: 'wi4', sheet: 'winterwald', title: 'Die Schlittenfahrt', need: 4, text: 'Hinter der Hütte geht es einen Hang hinunter. „Willst du fahren?“, fragt der Holzfäller und zeigt auf einen kleinen Schlitten. {name} setzt sich darauf und hält sich gut fest. Dann geht es los. Der Schnee stäubt, der Wind singt, und die Bäume fliegen vorbei. Unten bleibt der Schlitten in einer weichen Schneewehe stecken. {name} lacht und hat rote Wangen. Langsam stapft {name} den Hang wieder hinauf. Einmal noch, und dann noch einmal.' },
    { id: 'wi5', sheet: 'winterwald', title: 'Am stillen Weiher', need: 5, text: 'Zwischen den Bäumen glänzt etwas. Es ist der Weiher. Er ist ganz zugefroren. Am Ufer steht das Schilf, weiß vom Raureif. {name} möchte gleich auf das Eis laufen. Doch der Holzfäller hält {name} am Ärmel. „Warte. Aufs Eis gehen wir nur zusammen, und nur wenn es dick genug ist.“ Er hat das Eis am Morgen geprüft. Es ist dick und trägt. Vorsichtig gehen sie ein paar Schritte. Unter dem Eis schwimmt langsam ein Fisch. Er hat es im Winter nicht eilig.' },
    { id: 'wi6', sheet: 'winterwald', title: 'Der Fuchs', need: 6, text: 'Der Nachmittag wird blau, und es dämmert schon. Da sieht {name} etwas Rotes im Schnee. Es ist ein Fuchs. Er geht ganz leicht, eine Pfote vor die andere. Jetzt weiß {name}, wem die feine, gerade Spur gehört! Der Fuchs bleibt stehen und lauscht. Unter dem Schnee raschelt eine Maus. Mit einem großen Sprung taucht der Fuchs mit der Nase in den Schnee. Dann trabt er weiter zu seinem Bau unter den alten Tannen.' },
    { id: 'wi7', sheet: 'winterwald', title: 'Die Zapfen', need: 7, text: 'Unter den Fichten liegen viele Zapfen. Manche sind ganz, manche sind abgenagt bis auf den Stiel. Hoch oben im Baum huscht ein Eichhörnchen. Es hat ein dichtes Winterfell und Pinselohren. Es klettert kopfüber den Stamm herunter. Dann gräbt es im Schnee nach den Nüssen, die es im Herbst versteckt hat. Nicht alle findet es wieder. „Aus den vergessenen Nüssen wachsen neue Bäume“, denkt {name}. Der Wald vergisst nichts. Er schenkt es nur weiter.' },
    { id: 'wi8', sheet: 'winterwald', title: 'Die längste Nacht', need: 8, text: 'Heute ist die längste Nacht im ganzen Jahr. Früh wird es dunkel. Die Försterin hat eine Laterne angezündet. Gemeinsam gehen sie zur Lichtung. Die Kälte zwickt in die Nase. Über ihnen leuchten unzählige Sterne. Der Schnee glitzert im Laternenlicht. „Ab morgen werden die Tage wieder länger“, sagt die Försterin. „Jeden Tag ein kleines Stück.“ {name} schaut in das kleine Licht. Ein so kleines Licht, und doch ist es in der großen Nacht nicht allein.' },
    { id: 'wi9', sheet: 'winterwald', title: 'Der Heimweg', need: 9, text: 'Der Weg nach Hause führt durch den stillen Wald. Der Schnee leuchtet bläulich im Mondlicht. Hinter den Bäumen tauchen die ersten Fenster des Dorfes auf. Sie leuchten gelb und warm. {name} denkt an die Spuren auf der Lichtung, an die Meisen am Futterhaus, an den Fuchs und an den Schlitten. Die Füße sind kalt, aber das Herz ist warm. Vor der Tür klopft {name} den Schnee von den Stiefeln. Drinnen wartet die warme Stube.' },
    { id: 'wi10', sheet: 'lichtmess', title: 'Die warme Stube', need: 0, text: 'In der Stube ist es warm und gemütlich. Der grüne Kachelofen bullert. Auf der Ofenbank liegt die Katze und schnurrt. Im Ofenrohr brutzeln Bratäpfel. Es duftet nach Zimt und nach Honig. {name} setzt sich nahe an den Ofen und wärmt die Hände an den Kacheln. Auch die kalten Wangen werden langsam wieder warm. Draußen fällt wieder Schnee. Er rieselt leise am Fenster vorbei. Jetzt beginnt die stille Zeit, denkt {name}. Die Zeit der Geschichten.' },
    { id: 'wi11', sheet: 'lichtmess', title: 'Wie ein Haus warm bleibt', need: 1, text: 'Der Großvater klopft an die dicke Wand. „Dieses Haus hat mein Großvater gebaut“, erzählt er. „Zuerst kam ein Fundament aus Stein. Dann kamen Balken aus Holz. Die Wände sind dick, damit die Wärme drinnen bleibt.“ Er zeigt auf das Dach. „Oben liegen Ziegel. Darunter schützt eine Schicht aus Stroh und Lehm vor der Kälte.“ {name} legt die Hand an die Wand. Ein Haus ist wie ein warmer Mantel, denkt {name}. Ein Mantel für eine ganze Familie.' },
    { id: 'wi12', sheet: 'lichtmess', title: 'In der Spinnstube', need: 2, text: 'Am Abend kommen die Nachbarn in die Spinnstube. Jeder bringt etwas mit: Wolle, eine Laterne, einen Korb mit Nüssen. Das Spinnrad schnurrt. Aus der weichen Wolle wird ein langer, feiner Faden. Die Spinnerin tritt mit dem Fuß, und das Rad dreht sich rund und rund. Dabei erzählt sie ein Märchen von einem Mädchen, dem die Sterne als Taler in den Schoß fielen. {name} hört zu und schaut in das Licht der Lampe.' },
    { id: 'wi13', sheet: 'lichtmess', title: 'Die Schnitzbank', need: 3, text: 'In der Ecke der Spinnstube steht eine Schnitzbank. Der Großvater hat ein Stück Lindenholz eingespannt. Mit dem Schnitzmesser nimmt er Span um Span ab. Langsam kommt ein kleiner Vogel zum Vorschein. „Das Holz zeigt dir, wie es geschnitzt werden will“, sagt er. „Man muss nur Geduld haben.“ {name} darf mit Sandpapier den Rücken des Vogels glatt schleifen. Das Holz wird weich wie Seide. Am Ende sitzt der Holzvogel auf dem Fensterbrett und schaut in den Schnee.' },
    { id: 'wi14', sheet: 'lichtmess', title: 'Der Sternenhimmel', need: 4, text: 'In einer klaren Frostnacht gehen {name} und der Großvater hinaus. Es ist bitterkalt. Der Himmel ist schwarz und voller Sterne. „Dort ist der Wagen“, sagt der Großvater und zeigt nach oben. „Sieben helle Sterne.“ Tief im Süden steht ein Sternbild mit drei Sternen in einer Reihe. „Das ist der Gürtel des Himmelsjägers.“ Ein Stern blinkt rot, ein anderer blau. {name} legt den Kopf in den Nacken, bis die Mütze fast herunterfällt.' },
    { id: 'wi15', sheet: 'lichtmess', title: 'Die Sternsinger', need: 5, text: 'Am sechsten Januar klopft es an der Tür. Draußen stehen drei Kinder mit Kronen aus Goldpapier. Eines trägt einen großen Stern an einem Stab. Sie sind die Sternsinger und spielen die Heiligen Drei Könige. Sie singen ein Lied vom Stern, der den Weg zeigt. Ihre Stimmen klingen hell in der kalten Luft. Dann schreiben sie mit Kreide einen Segen an die Tür. {name} schaut ihnen nach, wie sie mit ihrem Stern zum nächsten Haus ziehen.' },
    { id: 'wi16', sheet: 'lichtmess', title: 'Eisblumen', need: 6, text: 'Im Januar wird es sehr kalt. Eines Morgens ist das Fenster ganz weiß. Über Nacht sind Eisblumen gewachsen. Sie sehen aus wie Farne, wie Federn, wie kleine Wälder aus Glas. Keine Eisblume gleicht der anderen. Im ersten Morgenlicht glitzern sie. {name} haucht warm gegen die Scheibe. Ein kleines rundes Guckloch taut auf. Draußen sitzt ein Rotkehlchen auf dem Zaun. Es plustert sich auf wie eine kleine Kugel. „Guten Morgen“, flüstert {name} durch das Guckloch.' },
    { id: 'wi17', sheet: 'lichtmess', title: 'Lichtmess', need: 7, text: 'Am zweiten Februar ist Lichtmess. Das Licht ist zurück, man kann es schon merken. Am Abend bleibt es länger hell als im Dezember. In der Stube liegen die Kerzen für das ganze Jahr bereit. Viele davon sind beim Kerzenziehen entstanden. Immer wieder wurde der Docht in das warme Bienenwachs getaucht, bis die Kerze dick und rund war. Jetzt duften sie nach Honig. {name} stellt eine Kerze ins Fenster. Sie leuchtet hinaus in den Garten.' },
    { id: 'wi18', sheet: 'lichtmess', title: 'Tauwetter', need: 8, text: 'Eines Tages weht ein milder Wind. Vom Dach tropft es: plitsch, platsch. Die Eiszapfen werden dünner und dünner. Auf dem Weg glitzern Pfützen. Der Schnee wird grau und schwer. Unter dem Eis am Bach gluckert schon das Wasser. Da singt im Garten eine Kohlmeise: „Zizibä, zizibä!“ Hoch oben auf dem Dach antwortet eine Amsel mit einem langen, weichen Lied. {name} bleibt stehen und hört zu. Noch ist Winter. Aber die Vögel wissen schon, was kommt.' },
    { id: 'wi19', sheet: 'lichtmess', title: 'Das erste Schneeglöckchen', need: 9, text: 'Unter dem alten Apfelbaum ist der Schnee geschmolzen. Dort, wo die Erde dunkel und feucht ist, steht etwas Kleines, Weißes. Es ist ein Schneeglöckchen. Es neigt sein Köpfchen, als würde es grüßen. {name} kniet sich hin und schaut es lange an. So zart, und doch hat es sich durch die kalte Erde geschoben. „Danke, Winter“, sagt {name} leise. „Für den Schnee, die Sterne und die stille Zeit.“ Und irgendwo hinter den Hügeln wartet schon der Frühling.' }
  );

  /* ==================== Spurenlichtung: bild, spur, rf ==================== */
  put('bild', 'wi_lichtung', [
    { lvl: 1, s: 'Der Hase hoppelt im Schnee.', opts: ['🐇❄️', '🐇🌷', '🦊❄️'], ok: 0 },
    { lvl: 1, s: 'Der Fuchs ist rot.', opts: ['🐇', '🦊', '🦉'], ok: 1 },
    { lvl: 1, s: 'Es schneit im Wald.', opts: ['🌧️🌲', '☀️🌲', '🌨️🌲'], ok: 2 },
    { lvl: 1, s: 'Ein Reh steht am Baum.', opts: ['🦌🌲', '🐇🌲', '🦌🏠'], ok: 0 },
    { lvl: 1, s: 'Die Eule sitzt im Baum.', opts: ['🐦🌳', '🦉🌳', '🦉🏠'], ok: 1 },
    { lvl: 1, s: 'Hier sind Spuren.', opts: ['🌸', '🍎', '🐾'], ok: 2 },
    { lvl: 1, s: 'Nachts glitzert der Schnee.', opts: ['🌙❄️', '☀️❄️', '🌙🌷'], ok: 0 },
    { lvl: 1, s: 'Mein Schal ist warm.', opts: ['🧤', '🧣', '🧦'], ok: 1 },
    { lvl: 1, s: 'Das Eichhörnchen hat eine Nuss.', opts: ['🐿️🍎', '🦔🌰', '🐿️🌰'], ok: 2 },
    { lvl: 2, s: 'Zwei Hasen laufen über die Lichtung.', opts: ['🐇🐇', '🐇', '🦊🦊'], ok: 0 },
    { lvl: 2, s: 'Die Sonne scheint, und der Schnee glitzert.', opts: ['🌙❄️', '☀️❄️', '☀️🌷'], ok: 1 },
    { lvl: 2, s: 'Der Fuchs trabt durch den Schnee.', opts: ['🐕❄️', '🦊🍂', '🦊❄️'], ok: 2 },
    { lvl: 2, s: 'Ein Wildschwein wühlt im Schnee.', opts: ['🐗❄️', '🐖❄️', '🐗🌷'], ok: 0 },
    { lvl: 2, s: 'Ich ziehe meine Handschuhe an.', opts: ['🧦', '🧤', '🧣'], ok: 1 },
    { lvl: 2, s: 'Der Dachs schläft in seinem Bau.', opts: ['🦊💤', '🦡🍎', '🦡💤'], ok: 2 },
    { lvl: 2, s: 'Der Hirsch trägt ein großes Geweih.', opts: ['🦌', '🐐', '🐄'], ok: 0 },
    { lvl: 2, s: 'Am Abend leuchten die Sterne über dem Wald.', opts: ['☀️🌲', '⭐🌲', '⭐🏠'], ok: 1 },
    { lvl: 2, s: 'Der Schneemann hat eine Möhre als Nase.', opts: ['⛄🍎', '🧑🥕', '⛄🥕'], ok: 2 },
    { lvl: 3, s: 'Es ist Nacht. Die Eule fliegt über die Lichtung.', opts: ['🌙🦉', '☀️🦉', '🌙🐦'], ok: 0 },
    { lvl: 3, s: 'Es schneit nicht mehr. Die Sonne scheint auf die Tannen.', opts: ['🌨️🌲', '☀️🌲', '☀️🌴'], ok: 1 },
    { lvl: 3, s: 'Das Reh hat Hunger. Es knabbert an einem Zweig.', opts: ['🐇🌿', '🦌🍎', '🦌🌿'], ok: 2 },
    { lvl: 3, s: 'Im Schnee sind Spuren von Menschen, aber keine Tierspuren.', opts: ['👣', '🐾', '👣🐾'], ok: 0 },
    { lvl: 3, s: 'Der Fuchs hat Hunger. Er hört eine Maus unter dem Schnee.', opts: ['🦊🐟', '🦊🐭', '🐈🐭'], ok: 1 },
    { lvl: 3, s: 'Zwei Rehe und ein Hase stehen am Waldrand.', opts: ['🦌🐇🐇', '🦌🐇', '🦌🦌🐇'], ok: 2 },
    { lvl: 3, s: 'Der Wind weht, und von den Ästen rieselt der Schnee.', opts: ['🌬️❄️', '🌬️🍂', '☀️❄️'], ok: 0 },
    { lvl: 3, s: 'Die Kinder fahren Schlitten. Danach trinken sie warmen Tee.', opts: ['🛷🍦', '🛷☕', '⛸️☕'], ok: 1 },
    { lvl: 3, s: 'Ein Specht klopft an den Stamm. Er sucht Käfer unter der Rinde.', opts: ['🦉🌳', '🐦🌷', '🐦🌳'], ok: 2 }
  ]);

  put('spur', 'wi_lichtung', [
    { lvl: 1, form: 'gerade', say: 'Fahr die gerade Linie nach, Pfote vor Pfote, wie der Fuchs im Schnee. Danach lauf draußen eine gerade Spur.' },
    { lvl: 1, form: 'bogen', say: 'Fahr den Bogen nach, rund wie ein Hügel voller Schnee. Danach lauf draußen einen großen Bogen.' },
    { lvl: 1, form: 'gerade', say: 'Fahr die Linie nach, ruhig und gerade wie ein Schlittenweg. Danach zieh draußen eine gerade Spur mit dem Fuß.' },
    { lvl: 1, form: 'bogen', say: 'Fahr den Bogen nach, so wie ein Vogel von Ast zu Ast fliegt. Danach lauf draußen einen Bogen.' },
    { lvl: 2, form: 'welle', say: 'Fahr die Welle nach, auf und ab, wie der Wind über die Schneewehen. Danach lauf draußen eine Welle.' },
    { lvl: 2, form: 'zacke', say: 'Fahr die Zacken nach, spitz wie die Tannen am Waldrand. Danach lauf draußen im Zickzack.' },
    { lvl: 2, form: 'welle', say: 'Fahr die Welle nach, hoch und runter, wie ein Hase, der hoppelt. Danach hüpf draußen eine Welle.' },
    { lvl: 2, form: 'zacke', say: 'Fahr die Zacken nach, wie die kleinen Spuren einer Krähe im Schnee. Danach lauf draußen im Zickzack.' },
    { lvl: 3, form: 'spirale', say: 'Fahr die Spirale nach, von außen nach innen, wie das Eichhörnchen um den Stamm klettert. Danach lauf draußen eine Schnecke.' },
    { lvl: 3, form: 'flechtband', say: 'Fahr das Flechtband nach: Zwei Spuren kreuzen sich, so wie Hase und Fuchs auf der Lichtung. Danach zeichne es in den Schnee.' },
    { lvl: 3, form: 'spirale', say: 'Fahr die Spirale nach, ganz langsam, so wie der Wind die Flocken wirbelt. Danach lauf draußen eine Spirale hinein und wieder hinaus.' },
    { lvl: 3, form: 'flechtband', say: 'Fahr das Flechtband nach, drüber und drunter, wie die Zweige im Gebüsch. Danach lauf es draußen mit großen Schritten.' }
  ]);

  put('rf', 'wi_lichtung', [
    { lvl: 1, s: 'Schnee ist weiß.', r: true },
    { lvl: 1, s: 'Im Winter tragen wir Mützen.', r: true },
    { lvl: 1, s: 'Der Fuchs hat ein rotes Fell.', r: true },
    { lvl: 1, s: 'Ein Hase hat Flügel.', r: false, why: 'Ein Hase hat keine Flügel. Er hoppelt.' },
    { lvl: 1, s: 'Eis ist hart.', r: true },
    { lvl: 1, s: 'Schnee schmilzt in der Sonne.', r: true },
    { lvl: 1, s: 'Ein Reh hat vier Beine.', r: true },
    { lvl: 1, s: 'Im Winter blühen die Rosen.', r: false, why: 'Rosen blühen im Sommer.' },
    { lvl: 1, s: 'Vögel haben Federn.', r: true },
    { lvl: 2, s: 'Der Igel schläft den ganzen Winter.', r: true, why: 'Der Igel hält Winterschlaf, gut versteckt unter Laub.' },
    { lvl: 2, s: 'Ein Eichhörnchen hält Winterschlaf.', r: false, why: 'Eichhörnchen halten nur Winterruhe. Sie wachen oft auf und suchen ihre Vorräte.' },
    { lvl: 2, s: 'Spuren im Schnee zeigen, welches Tier hier war.', r: true },
    { lvl: 2, s: 'Tannen verlieren im Winter alle Nadeln.', r: false, why: 'Tannen bleiben auch im Winter grün.' },
    { lvl: 2, s: 'Bei großer Kälte wird Wasser zu Eis.', r: true },
    { lvl: 2, s: 'Alle Vögel fliegen im Winter in den Süden.', r: false, why: 'Meisen, Amseln und Spatzen bleiben auch im Winter hier.' },
    { lvl: 2, s: 'Rehe fressen im Winter Knospen und Zweige.', r: true },
    { lvl: 2, s: 'Der Fuchs schläft den ganzen Winter.', r: false, why: 'Der Fuchs ist auch im Winter wach und jagt Mäuse.' },
    { lvl: 2, s: 'Im Winter sind die Nächte lang.', r: true },
    { lvl: 3, s: 'Beim Hoppeln setzt der Hase seine langen Hinterbeine vor die Vorderbeine.', r: true, why: 'Darum sind in der Hasenspur die großen Abdrücke vorne.' },
    { lvl: 3, s: 'Schneeflocken haben meistens sechs Spitzen.', r: true, why: 'Schneekristalle sind sechseckig.' },
    { lvl: 3, s: 'Um den einundzwanzigsten Dezember ist der längste Tag des Jahres.', r: false, why: 'Dann ist der kürzeste Tag und die längste Nacht des Jahres.' },
    { lvl: 3, s: 'Der Fuchs setzt seine Pfoten fast genau hintereinander. Seine Spur sieht aus wie eine Perlenkette.', r: true },
    { lvl: 3, s: 'Manche Frösche verbringen den Winter im Schlamm am Grund des Weihers.', r: true },
    { lvl: 3, s: 'Schnee fällt meistens dann, wenn es draußen warm wie im Sommer ist.', r: false, why: 'Schnee fällt nur, wenn es ungefähr null Grad oder kälter ist.' },
    { lvl: 3, s: 'Rotkehlchen bleiben oft auch im Winter bei uns.', r: true },
    { lvl: 3, s: 'Die meisten Eulen jagen am liebsten mittags in der Sonne.', r: false, why: 'Die meisten Eulen jagen in der Dämmerung und in der Nacht.' },
    { lvl: 3, s: 'Unter einer dicken Schneedecke ist es für Mäuse wärmer als oben in der kalten Luft.', r: true, why: 'Schnee hält warm wie eine Decke.' }
  ]);

  /* ==================== Futterhaus: raetsel, wfrage, legen ==================== */
  put('raetsel', 'wi_futterhaus', [
    { lvl: 1, lines: ['Ich bin ein kleiner Vogel.', 'Mein Bauch ist gelb.', 'Ich mag Körner.'], opts: [{ t: 'Meise', e: '🐦' }, { t: 'Maus', e: '🐭' }, { t: 'Fisch', e: '🐟' }], ok: 0 },
    { lvl: 1, lines: ['Ich bin aus Holz.', 'Ich habe ein Dach.', 'Vögel holen bei mir Futter.'], opts: [{ t: 'Baum', e: '🌳' }, { t: 'Futterhaus', e: '🏠' }, { t: 'Schlitten', e: '🛷' }], ok: 1 },
    { lvl: 1, lines: ['Ich bin weiß und kalt.', 'Ich falle vom Himmel.', 'In der Sonne schmelze ich.'], opts: [{ t: 'Regen', e: '🌧️' }, { t: 'Wolke', e: '☁️' }, { t: 'Schnee', e: '❄️' }], ok: 2 },
    { lvl: 1, lines: ['Ich habe Federn.', 'Meine Kehle ist rot.', 'Ich hüpfe gern auf dem Boden.'], opts: [{ t: 'Rotkehlchen', e: '🐦' }, { t: 'Eichhörnchen', e: '🐿️' }, { t: 'Fuchs', e: '🦊' }], ok: 0 },
    { lvl: 1, lines: ['Wir sind klein und hart.', 'Vögel picken uns auf.', 'Aus uns kann neues Korn wachsen.'], opts: [{ t: 'Äpfel', e: '🍎' }, { t: 'Körner', e: '🌾' }, { t: 'Eier', e: '🥚' }], ok: 1 },
    { lvl: 1, lines: ['Ich bin groß.', 'Ich habe viele Äste.', 'Vögel sitzen auf mir.'], opts: [{ t: 'Haus', e: '🏠' }, { t: 'Berg', e: '⛰️' }, { t: 'Baum', e: '🌳' }], ok: 2 },
    { lvl: 1, lines: ['Ich habe ein weiches Fell.', 'Ich schnurre gern.', 'Die Vögel haben Angst vor mir.'], opts: [{ t: 'Katze', e: '🐈' }, { t: 'Hund', e: '🐕' }, { t: 'Schaf', e: '🐑' }], ok: 0 },
    { lvl: 2, lines: ['Mein Gefieder ist ganz schwarz.', 'Mein Schnabel leuchtet orangegelb.', 'Ich scharre im Laub nach Würmern.'], opts: [{ t: 'Fledermaus', e: '🦇' }, { t: 'Amsel', e: '🐦' }, { t: 'Katze', e: '🐈' }], ok: 1 },
    { lvl: 2, lines: ['Ich habe einen buschigen Schwanz.', 'Im Herbst verstecke ich Nüsse.', 'Im Winter suche ich sie wieder.'], opts: [{ t: 'Fuchs', e: '🦊' }, { t: 'Igel', e: '🦔' }, { t: 'Eichhörnchen', e: '🐿️' }], ok: 2 },
    { lvl: 2, lines: ['Ich klopfe an die Bäume.', 'Mit meinem Schnabel suche ich Käfer.', 'Man hört mich weit im Wald.'], opts: [{ t: 'Specht', e: '🐦' }, { t: 'Holzfäller', e: '🪓' }, { t: 'Hase', e: '🐇' }], ok: 0 },
    { lvl: 2, lines: ['Ich bin ein dicker kleiner Vogel.', 'Mein Bauch ist rot, meine Kappe ist schwarz.', 'Im Winter fresse ich gern Knospen und Samen.'], opts: [{ t: 'Amsel', e: '🐦' }, { t: 'Gimpel', e: '🐦' }, { t: 'Spatz', e: '🐦' }], ok: 1 },
    { lvl: 2, lines: ['Ich bin ein kleines Haus aus Holz.', 'Ich habe ein rundes Loch.', 'Im Frühling brütet hier eine Meise.'], opts: [{ t: 'Futterhaus', e: '🏡' }, { t: 'Hundehütte', e: '🐕' }, { t: 'Nistkasten', e: '🏠' }], ok: 2 },
    { lvl: 2, lines: ['Ich hänge am Dach.', 'Ich bin spitz und aus Eis.', 'Wenn die Sonne scheint, tropfe ich.'], opts: [{ t: 'Eiszapfen', e: '🧊' }, { t: 'Kerze', e: '🕯️' }, { t: 'Schneemann', e: '⛄' }], ok: 0 },
    { lvl: 2, lines: ['Wir sind klein und gestreift.', 'Wir wachsen in einer großen gelben Blume.', 'Die Vögel knacken uns gern.'], opts: [{ t: 'Haselnüsse', e: '🌰' }, { t: 'Sonnenblumenkerne', e: '🌻' }, { t: 'Kirschen', e: '🍒' }], ok: 1 },
    { lvl: 3, lines: ['Ich plustere mich zu einer kleinen Kugel auf.', 'Meine Brust leuchtet rot wie der Abendhimmel.', 'Ich bleibe oft im Winter hier und singe sogar im Schnee.'], opts: [{ t: 'Amsel', e: '🐦' }, { t: 'Blaumeise', e: '🐦' }, { t: 'Rotkehlchen', e: '🐦' }], ok: 2 },
    { lvl: 3, lines: ['Ich bin noch kleiner als die Kohlmeise.', 'Meine Kappe ist blau, mein Bauch ist gelb.', 'Ich turne kopfüber an dünnen Zweigen.'], opts: [{ t: 'Blaumeise', e: '🐦' }, { t: 'Kohlmeise', e: '🐦' }, { t: 'Spatz', e: '🐦' }], ok: 0 },
    { lvl: 3, lines: ['Mein Gefieder ist braun und grau gestreift.', 'Im Winter sitzen wir aufgeplustert in der Hecke.', 'Wir sind oft viele und zanken um jedes Körnchen.'], opts: [{ t: 'Eule', e: '🦉' }, { t: 'Spatz', e: '🐦' }, { t: 'Taube', e: '🕊️' }], ok: 1 },
    { lvl: 3, lines: ['Ich bin klar und kalt.', 'Die Vögel trinken mich und baden in mir.', 'Bei Frost werde ich hart.'], opts: [{ t: 'Schnee', e: '❄️' }, { t: 'Milch', e: '🥛' }, { t: 'Wasser', e: '💧' }], ok: 2 },
    { lvl: 3, lines: ['Ich trage Schwarz, Weiß und ein bisschen Rot.', 'Ich klettere am Stamm hinauf.', 'Im Winter klemme ich Zapfen in einen Spalt und hole die Samen heraus.'], opts: [{ t: 'Buntspecht', e: '🐦' }, { t: 'Eichhörnchen', e: '🐿️' }, { t: 'Kleiber', e: '🐦' }], ok: 0 },
    { lvl: 3, lines: ['Ich bin leichter als eine Feder.', 'Ich habe sechs Spitzen.', 'Wenn ich auf deiner warmen Hand lande, bin ich gleich verschwunden.'], opts: [{ t: 'Stern', e: '⭐' }, { t: 'Schneeflocke', e: '❄️' }, { t: 'Eiszapfen', e: '🧊' }], ok: 1 }
  ]);

  put('wfrage', 'wi_futterhaus', [
    { lvl: 1, text: 'Die Meise sitzt am Futterhaus. Sie pickt Körner.', q: 'Was pickt die Meise?', a: ['Körner'] },
    { lvl: 1, text: 'Das Futterhaus ist aus Holz. Es hat ein rotes Dach.', q: 'Woraus ist das Futterhaus?', a: ['Holz'] },
    { lvl: 1, text: 'Ein Rotkehlchen hüpft im Schnee. Es sucht Futter.', q: 'Wo hüpft das Rotkehlchen?', a: ['Schnee'] },
    { lvl: 1, text: 'Die Försterin bringt Körner. Sie füllt das Futterhaus.', q: 'Wer bringt Körner?', a: ['Försterin'] },
    { lvl: 1, text: 'Am Morgen kommen drei Meisen. Am Mittag kommt ein Specht.', q: 'Wann kommt der Specht?', a: ['Mittag'] },
    { lvl: 1, text: 'Der Spatz ist braun. Die Amsel ist schwarz.', q: 'Welche Farbe hat die Amsel?', a: ['schwarz'] },
    { lvl: 1, text: '{name} hat einen Meisenknödel. Er hängt jetzt im Baum.', q: 'Wo hängt der Meisenknödel?', a: ['Baum'] },
    { lvl: 2, text: 'Im Winter finden die Vögel wenig Futter. Der Boden ist gefroren. Auf den Wiesen liegt Schnee.', q: 'Was liegt auf den Wiesen?', a: ['Schnee'] },
    { lvl: 2, text: 'Die Blaumeise hat eine blaue Kappe. Sie turnt an einem dünnen Zweig. Dann fliegt sie zur Hecke.', q: 'Wohin fliegt die Blaumeise?', a: ['Hecke'] },
    { lvl: 2, text: 'Das Rotkehlchen frisst gern Haferflocken und Rosinen. Harte Körner mag es nicht so sehr.', q: 'Was frisst das Rotkehlchen gern?', a: ['Haferflocken', 'Rosinen'] },
    { lvl: 2, text: 'Die Försterin stellt eine Schale mit Wasser hin. Auch im Winter haben die Vögel Durst.', q: 'Was haben die Vögel auch im Winter?', a: ['Durst'] },
    { lvl: 2, text: 'Am Nachmittag kommt eine Katze. Sofort fliegen alle Vögel in den Holunderbusch.', q: 'Wer kommt am Nachmittag?', a: ['Katze'] },
    { lvl: 2, text: 'Ein Kleiber klettert kopfüber den Stamm hinunter. Das kann sonst kaum ein Vogel.', q: 'Wer klettert kopfüber?', a: ['Kleiber'] },
    { lvl: 2, text: 'Der Buchfink hüpft unter dem Futterhaus herum. Dort sammelt er die Körner vom Boden auf.', q: 'Wo sammelt der Buchfink die Körner auf?', a: ['Boden'] },
    { lvl: 3, text: 'Jeden Morgen putzt die Försterin das Futterhaus. Alte Körner und Schmutz fegt sie heraus. So bleiben die Vögel gesund. Danach füllt sie frisches Futter nach.', q: 'Was fegt die Försterin heraus?', a: ['Körner', 'Schmutz'] },
    { lvl: 3, text: 'Im Januar ist es bitterkalt. Die Meisen plustern ihr Gefieder auf. Zwischen den Federn sitzt dann warme Luft. So sehen sie aus wie kleine Kugeln.', q: 'Wie sehen die Meisen dann aus?', a: ['Kugeln'] },
    { lvl: 3, text: 'Die Amsel scharrt im Laub unter der Hecke. Sie sucht Würmer und Beeren. Ein Stück Apfel nimmt sie auch gern.', q: 'Was nimmt die Amsel auch gern?', a: ['Apfel'] },
    { lvl: 3, text: 'Hinter dem Futterhaus steht eine alte Eiche. In ihrem Stamm ist ein kleines Loch. Dort schläft nachts eine Blaumeise, geschützt vor Wind und Schnee.', q: 'Wer schläft nachts in dem Loch?', a: ['Blaumeise'] },
    { lvl: 3, text: 'Die Försterin zählt die Vögel am Futterhaus. Heute sind es sieben Meisen, zwei Spatzen und ein Gimpel. Den Gimpel erkennt sie an seiner roten Brust.', q: 'Woran erkennt sie den Gimpel?', a: ['Brust'] },
    { lvl: 3, text: 'Wer Vögel füttert, braucht Geduld. {name} sitzt ganz still am Fenster. Nach einer Weile kommt der Buntspecht. Er hackt an einem Meisenknödel.', q: 'Wer kommt nach einer Weile?', a: ['Buntspecht'] },
    { lvl: 3, text: 'Der Schnee ist geschmolzen, und die Wiese ist wieder grün. Jetzt finden die Vögel selbst genug Futter. Die Försterin putzt das Futterhaus und stellt es in den Schuppen.', q: 'Wohin stellt die Försterin das Futterhaus?', a: ['Schuppen'] }
  ]);

  put('legen', 'wi_futterhaus', [
    { lvl: 1, w: 'Fink', e: '🐦' },
    { lvl: 1, w: 'Reh', e: '🦌' },
    { lvl: 1, w: 'Mond', e: '🌙' },
    { lvl: 1, w: 'Hase', e: '🐇' },
    { lvl: 1, w: 'Eule', e: '🦉' },
    { lvl: 1, w: 'Nuss', e: '🌰' },
    { lvl: 1, w: 'Ast', e: '🌳' },
    { lvl: 1, w: 'Dach', e: '🏠' },
    { lvl: 2, w: 'Vogel', e: '🐦' },
    { lvl: 2, w: 'Meise', e: '🐦' },
    { lvl: 2, w: 'Fuchs', e: '🦊' },
    { lvl: 2, w: 'Futter', e: '🌾' },
    { lvl: 2, w: 'Specht', e: '🐦' },
    { lvl: 2, w: 'Feder' },
    { lvl: 2, w: 'Schnee', e: '❄️' },
    { lvl: 2, w: 'Körner', e: '🌾' },
    { lvl: 3, w: 'Amsel', e: '🐦', decoy: 'n' },
    { lvl: 3, w: 'Rot|kehl|chen', e: '🐦', decoy: 'ä' },
    { lvl: 3, w: 'Fut|ter|haus', e: '🏠', decoy: 'd' },
    { lvl: 3, w: 'Gimpel', e: '🐦', decoy: 'b' },
    { lvl: 3, w: 'Kleiber', e: '🐦', decoy: 'p' },
    { lvl: 3, w: 'Ha|fer|flo|cken', e: '🥣', decoy: 'w' },
    { lvl: 3, w: 'Buch|fink', e: '🐦', decoy: 'p' },
    { lvl: 3, w: 'Blau|mei|se', e: '🐦', decoy: 'p' },
    { lvl: 3, w: 'Schnee|flo|cke', e: '❄️', decoy: 'g' }
  ]);

  /* ==================== Holzfällerhütte: kompo, tu, sortier ==================== */
  put('kompo', 'wi_huette', [
    { lvl: 1, parts: ['Holz', 'hütte'], w: 'Holz|hüt|te', e: '🏠' },
    { lvl: 1, parts: ['Schnee', 'mann'], w: 'Schnee|mann', e: '⛄' },
    { lvl: 1, parts: ['Tannen', 'baum'], w: 'Tan|nen|baum', e: '🌲' },
    { lvl: 1, parts: ['Holz', 'stapel'], w: 'Holz|sta|pel' },
    { lvl: 1, parts: ['Baum', 'stamm'], w: 'Baum|stamm', e: '🌳' },
    { lvl: 1, parts: ['Schnee', 'ball'], w: 'Schnee|ball', e: '❄️' },
    { lvl: 1, parts: ['Brenn', 'holz'], w: 'Brenn|holz', e: '🔥' },
    { lvl: 1, parts: ['Wald', 'weg'], w: 'Wald|weg', e: '🌲' },
    { lvl: 2, parts: ['Holz', 'fäller'], w: 'Holz|fäl|ler', e: '🪓' },
    { lvl: 2, parts: ['Pferde', 'schlitten'], w: 'Pfer|de|schlit|ten', e: '🛷' },
    { lvl: 2, parts: ['Tannen', 'zapfen'], w: 'Tan|nen|zap|fen', e: '🌲' },
    { lvl: 2, parts: ['Baum', 'rinde'], w: 'Baum|rin|de', e: '🌳' },
    { lvl: 2, parts: ['Säge', 'mehl'], w: 'Sä|ge|mehl' },
    { lvl: 2, parts: ['Holz', 'späne'], w: 'Holz|spä|ne' },
    { lvl: 2, parts: ['Winter', 'wald'], w: 'Win|ter|wald', e: '🌲' },
    { lvl: 2, parts: ['Schnee', 'schuhe'], w: 'Schnee|schu|he' },
    { lvl: 3, parts: ['Jahres', 'ringe'], w: 'Jah|res|rin|ge', decoy: ['Hand'], tip: 'Lies jeden Teil für sich: Jahres und Ringe. Jeder Ring im Baumstamm ist ein Jahr.' },
    { lvl: 3, parts: ['Holz', 'fäller', 'hütte'], w: 'Holz|fäl|ler|hüt|te', e: '🏠', decoy: ['Hals'] },
    { lvl: 3, parts: ['Rücke', 'pferd'], w: 'Rü|cke|pferd', e: '🐴', decoy: ['Pfund'], tip: 'Lies jeden Teil für sich: Rücke und Pferd. Ein Rückepferd zieht die Baumstämme aus dem Wald.' },
    { lvl: 3, parts: ['Feuer', 'holz', 'korb'], w: 'Feu|er|holz|korb', e: '🔥', decoy: ['Feder'] },
    { lvl: 3, parts: ['Schlitten', 'fahrt'], w: 'Schlit|ten|fahrt', e: '🛷', decoy: ['Schlitz'] },
    { lvl: 3, parts: ['Fichten', 'nadeln'], w: 'Fich|ten|na|deln', e: '🌲', decoy: ['Flechten'] },
    { lvl: 3, parts: ['Hack', 'klotz'], w: 'Hack|klotz', e: '🪓', decoy: ['Back'], tip: 'Lies jeden Teil für sich: Hack und Klotz. Auf dem Hackklotz spaltet der Holzfäller das Holz.' }
  ]);

  put('tu', 'wi_huette', [
    { lvl: 1, s: 'Tipp auf die Axt.',
      things: [{ id: 'axt', e: '🪓', label: 'Axt' }, { id: 'schlitten', e: '🛷', label: 'Schlitten' }, { id: 'tanne', e: '🌲', label: 'Tanne' }],
      ans: { tap: 'axt' } },
    { lvl: 1, s: 'Tipp auf den Schlitten.',
      things: [{ id: 'pferd', e: '🐴', label: 'Pferd' }, { id: 'schlitten', e: '🛷', label: 'Schlitten' }, { id: 'holz', e: 'svg:holz', label: 'Holz' }],
      ans: { tap: 'schlitten' } },
    { lvl: 1, s: 'Leg das Holz auf den Schlitten.',
      things: [{ id: 'holz', e: 'svg:holz', label: 'Holz' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      targets: [{ id: 'schlitten', e: '🛷', label: 'Schlitten' }, { id: 'tanne', e: '🌲', label: 'Tanne' }],
      ans: { drag: 'holz', to: 'schlitten' } },
    { lvl: 1, s: 'Tipp auf die kleine Tanne.',
      things: [{ id: 'gross', e: '🌲', label: 'Tanne', size: 1.3 }, { id: 'klein', e: '🌲', label: 'Tanne', size: 0.7 }],
      ans: { tap: 'klein' } },
    { lvl: 1, s: 'Gib dem Pferd die Möhre.',
      things: [{ id: 'moehre', e: '🥕', label: 'Möhre' }, { id: 'stein', e: 'svg:stein', label: 'Stein' }],
      targets: [{ id: 'pferd', e: '🐴', label: 'Pferd' }, { id: 'fuchs', e: '🦊', label: 'Fuchs' }],
      ans: { drag: 'moehre', to: 'pferd' } },
    { lvl: 1, s: 'Leg das Holz ins Feuer.',
      things: [{ id: 'schnee', e: '❄️', label: 'Schnee' }, { id: 'holz', e: 'svg:holz', label: 'Holz' }],
      targets: [{ id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'wasser', e: '💧', label: 'Wasser' }],
      ans: { drag: 'holz', to: 'feuer' } },
    { lvl: 1, s: 'Tipp auf den Handschuh.',
      things: [{ id: 'schal', e: '🧣', label: 'Schal' }, { id: 'socke', e: '🧦', label: 'Socke' }, { id: 'handschuh', e: '🧤', label: 'Handschuh' }],
      ans: { tap: 'handschuh' } },
    { lvl: 2, s: 'Bring dem Holzfäller die Axt.',
      things: [{ id: 'axt', e: '🪓', label: 'Axt' }, { id: 'schal', e: '🧣', label: 'Schal' }],
      targets: [{ id: 'pferd', e: '🐴', label: 'Pferd' }, { id: 'holzfaeller', e: '🧔', label: 'Holzfäller' }],
      ans: { drag: 'axt', to: 'holzfaeller' } },
    { lvl: 2, s: 'Tipp auf den großen Stein.',
      things: [{ id: 'klein', e: 'svg:stein', label: 'Stein', size: 0.7 }, { id: 'holz', e: 'svg:holz', label: 'Holz', size: 1.3 }, { id: 'gross', e: 'svg:stein', label: 'Stein', size: 1.3 }],
      ans: { tap: 'gross' } },
    { lvl: 2, s: 'Leg den Schal auf den Schlitten.',
      things: [{ id: 'handschuh', e: '🧤', label: 'Handschuh' }, { id: 'schal', e: '🧣', label: 'Schal' }],
      targets: [{ id: 'schlitten', e: '🛷', label: 'Schlitten' }, { id: 'ofen', e: 'svg:ofen', label: 'Ofen' }],
      ans: { drag: 'schal', to: 'schlitten' } },
    { lvl: 2, s: 'Das Eichhörnchen sucht seine Nuss. Bring sie ihm.',
      things: [{ id: 'nuss', e: '🌰', label: 'Nuss' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      targets: [{ id: 'vogel', e: '🐦', label: 'Vogel' }, { id: 'eichhoernchen', e: '🐿️', label: 'Eichhörnchen' }],
      ans: { drag: 'nuss', to: 'eichhoernchen' } },
    { lvl: 2, s: 'Stell die Kanne mit Tee auf den Ofen.',
      things: [{ id: 'kanne', e: 'svg:kanne', label: 'Kanne' }, { id: 'axt', e: '🪓', label: 'Axt' }],
      targets: [{ id: 'schlitten', e: '🛷', label: 'Schlitten' }, { id: 'ofen', e: 'svg:ofen', label: 'Ofen' }],
      ans: { drag: 'kanne', to: 'ofen' } },
    { lvl: 2, s: 'Tipp auf das kleine Holz.',
      things: [{ id: 'holzgross', e: 'svg:holz', label: 'Holz', size: 1.3 }, { id: 'steinklein', e: 'svg:stein', label: 'Stein', size: 0.7 }, { id: 'holzklein', e: 'svg:holz', label: 'Holz', size: 0.7 }],
      ans: { tap: 'holzklein' } },
    { lvl: 2, s: 'Das Kind friert. Bring ihm den warmen Tee.',
      things: [{ id: 'eis', e: '🧊', label: 'Eis' }, { id: 'tee', e: '☕', label: 'Tee' }],
      targets: [{ id: 'schneemann', e: '⛄', label: 'Schneemann' }, { id: 'kind', e: '🧒', label: 'Kind' }],
      ans: { drag: 'tee', to: 'kind' } },
    { lvl: 3, s: 'Der Holzfäller braucht Feuer im Ofen. Leg das trockene Holz in den Ofen, nicht den Schnee.',
      things: [{ id: 'schnee', e: '❄️', label: 'Schnee' }, { id: 'holz', e: 'svg:holz', label: 'Holz' }],
      targets: [{ id: 'ofen', e: 'svg:ofen', label: 'Ofen' }, { id: 'schlitten', e: '🛷', label: 'Schlitten' }],
      ans: { drag: 'holz', to: 'ofen' } },
    { lvl: 3, s: 'Zuerst kommt das dicke Holz auf den Schlitten. Zieh das große Holz zum Schlitten.',
      things: [{ id: 'klein', e: 'svg:holz', label: 'Holz', size: 0.7 }, { id: 'gross', e: 'svg:holz', label: 'Holz', size: 1.3 }],
      targets: [{ id: 'tanne', e: '🌲', label: 'Tanne' }, { id: 'schlitten', e: '🛷', label: 'Schlitten' }],
      ans: { drag: 'gross', to: 'schlitten' } },
    { lvl: 3, s: 'Das Pferd hat Hunger, und der Vogel auch. Gib dem Vogel die Körner.',
      things: [{ id: 'moehre', e: '🥕', label: 'Möhre' }, { id: 'koerner', e: '🌾', label: 'Körner' }],
      targets: [{ id: 'pferd', e: '🐴', label: 'Pferd' }, { id: 'vogel', e: '🐦', label: 'Vogel' }],
      ans: { drag: 'koerner', to: 'vogel' } },
    { lvl: 3, s: 'Leg nicht den Handschuh, sondern den Schal auf die Bank.',
      things: [{ id: 'handschuh', e: '🧤', label: 'Handschuh' }, { id: 'schal', e: '🧣', label: 'Schal' }],
      targets: [{ id: 'ofen', e: 'svg:ofen', label: 'Ofen' }, { id: 'bank', e: '🪑', label: 'Bank' }],
      ans: { drag: 'schal', to: 'bank' } },
    { lvl: 3, s: 'Draußen ist es bitterkalt. Tipp auf das, was deine Hände wärmt.',
      things: [{ id: 'schal', e: '🧣', label: 'Schal' }, { id: 'handschuh', e: '🧤', label: 'Handschuh' }, { id: 'socke', e: '🧦', label: 'Socke' }],
      ans: { tap: 'handschuh' } },
    { lvl: 3, s: 'Am Feuer schmilzt der Schnee. Zieh den Schneeball zum Feuer.',
      things: [{ id: 'stein', e: 'svg:stein', label: 'Stein' }, { id: 'schneeball', e: '❄️', label: 'Schneeball' }],
      targets: [{ id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'schlitten', e: '🛷', label: 'Schlitten' }],
      ans: { drag: 'schneeball', to: 'feuer' } },
    { lvl: 3, s: 'Tipp nicht auf das Feuer und nicht auf die Axt, sondern auf den Ofen.',
      things: [{ id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'ofen', e: 'svg:ofen', label: 'Ofen' }, { id: 'axt', e: '🪓', label: 'Axt' }],
      ans: { tap: 'ofen' } }
  ]);

  put('sortier', 'wi_huette', [
    { lvl: 1, cats: [{ t: 'warm', e: '🔥' }, { t: 'kalt', e: '❄️' }], words: [{ w: 'Ofen', c: 0 }, { w: 'Feuer', c: 0 }, { w: 'Tee', c: 0 }, { w: 'Eis', c: 1 }, { w: 'Schnee', c: 1 }, { w: 'Frost', c: 1 }] },
    { lvl: 1, cats: [{ t: 'Tiere', e: '🐾' }, { t: 'Bäume', e: '🌳' }], words: [{ w: 'Fuchs', c: 0 }, { w: 'Reh', c: 0 }, { w: 'Hase', c: 0 }, { w: 'Tanne', c: 1 }, { w: 'Fichte', c: 1 }, { w: 'Buche', c: 1 }] },
    { lvl: 1, cats: [{ t: 'Werkzeug', e: '🪓' }, { t: 'Essen', e: '🍞' }], words: [{ w: 'Axt', c: 0 }, { w: 'Säge', c: 0 }, { w: 'Hammer', c: 0 }, { w: 'Brot', c: 1 }, { w: 'Suppe', c: 1 }, { w: 'Apfel', c: 1 }] },
    { lvl: 1, cats: [{ t: 'im Wald', e: '🌲' }, { t: 'im Haus', e: '🏠' }], words: [{ w: 'Moos', c: 0 }, { w: 'Tanne', c: 0 }, { w: 'Fuchsbau', c: 0 }, { w: 'Ofen', c: 1 }, { w: 'Bett', c: 1 }, { w: 'Tisch', c: 1 }] },
    { lvl: 1, cats: [{ t: 'anziehen', e: '🧣' }, { t: 'essen', e: '🍎' }], words: [{ w: 'Schal', c: 0 }, { w: 'Mütze', c: 0 }, { w: 'Jacke', c: 0 }, { w: 'Brot', c: 1 }, { w: 'Nuss', c: 1 }, { w: 'Käse', c: 1 }] },
    { lvl: 1, cats: [{ t: 'hart', e: '🧱' }, { t: 'weich', e: '🧶' }], words: [{ w: 'Stein', c: 0 }, { w: 'Holz', c: 0 }, { w: 'Eis', c: 0 }, { w: 'Moos', c: 1 }, { w: 'Wolle', c: 1 }, { w: 'Fell', c: 1 }] },
    { lvl: 1, cats: [{ t: 'Tag', e: '☀️' }, { t: 'Nacht', e: '🌙' }], words: [{ w: 'Sonne', c: 0 }, { w: 'Mittag', c: 0 }, { w: 'hell', c: 0 }, { w: 'Mond', c: 1 }, { w: 'Sterne', c: 1 }, { w: 'dunkel', c: 1 }] },
    { lvl: 2, cats: [{ t: 'Laubbaum', e: '🌳' }, { t: 'Nadelbaum', e: '🌲' }], words: [{ w: 'Buche', c: 0 }, { w: 'Eiche', c: 0 }, { w: 'Birke', c: 0 }, { w: 'Ahorn', c: 0 }, { w: 'Tanne', c: 1 }, { w: 'Fichte', c: 1 }, { w: 'Kiefer', c: 1 }, { w: 'Lärche', c: 1 }] },
    { lvl: 2, cats: [{ t: 'schläft im Winter', e: '💤' }, { t: 'ist im Winter wach', e: '👀' }], words: [{ w: 'Igel', c: 0 }, { w: 'Sie|ben|schlä|fer', c: 0 }, { w: 'Fledermaus', c: 0 }, { w: 'Murmeltier', c: 0 }, { w: 'Fuchs', c: 1 }, { w: 'Reh', c: 1 }, { w: 'Meise', c: 1 }, { w: 'Hase', c: 1 }] },
    { lvl: 2, cats: [{ t: 'aus Holz', e: '🌳' }, { t: 'aus Eisen', e: '⚙️' }], words: [{ w: 'Balken', c: 0 }, { w: 'Brett', c: 0 }, { w: 'Zaun|pfahl', c: 0 }, { w: 'Nagel', c: 1 }, { w: 'Hufeisen', c: 1 }, { w: 'Kette', c: 1 }] },
    { lvl: 2, cats: [{ t: 'Winter', e: '❄️' }, { t: 'Sommer', e: '☀️' }], words: [{ w: 'Schlitten', c: 0 }, { w: 'Eiszapfen', c: 0 }, { w: 'Schneemann', c: 0 }, { w: 'Frost', c: 0 }, { w: 'Badesee', c: 1 }, { w: 'Erdbeeren', c: 1 }, { w: 'Hitze', c: 1 }, { w: 'Kornfeld', c: 1 }] },
    { lvl: 2, cats: [{ t: 'fliegt', e: '🐦' }, { t: 'läuft', e: '🐾' }], words: [{ w: 'Meise', c: 0 }, { w: 'Specht', c: 0 }, { w: 'Eule', c: 0 }, { w: 'Krähe', c: 0 }, { w: 'Fuchs', c: 1 }, { w: 'Reh', c: 1 }, { w: 'Dachs', c: 1 }, { w: 'Wild|schwein', c: 1 }] },
    { lvl: 2, cats: [{ t: 'drinnen', e: '🏠' }, { t: 'draußen', e: '🌲' }], words: [{ w: 'Ka|chel|o|fen', c: 0 }, { w: 'Bett', c: 0 }, { w: 'Stube', c: 0 }, { w: 'Teppich', c: 0 }, { w: 'Weiher', c: 1 }, { w: 'Lichtung', c: 1 }, { w: 'Schneewehe', c: 1 }, { w: 'Waldweg', c: 1 }] },
    { lvl: 2, cats: [{ t: 'Holz', e: '🌳' }, { t: 'Werkzeug', e: '🪓' }], words: [{ w: 'Stamm', c: 0 }, { w: 'Ast', c: 0 }, { w: 'Brett', c: 0 }, { w: 'Scheit', c: 0 }, { w: 'Axt', c: 1 }, { w: 'Säge', c: 1 }, { w: 'Keil', c: 1 }, { w: 'Hammer', c: 1 }] },
    { lvl: 3, cats: [{ t: 'Nadelbaum', e: '🌲' }, { t: 'Laubbaum', e: '🌳' }, { t: 'Strauch', e: '🌿' }], words: [{ w: 'Tanne', c: 0 }, { w: 'Fichte', c: 0 }, { w: 'Buche', c: 1 }, { w: 'Eiche', c: 1 }, { w: 'Holunder', c: 2 }, { w: 'Ha|sel|strauch', c: 2 }] },
    { lvl: 3, cats: [{ t: 'frisst Körner', e: '🌾' }, { t: 'frisst Mäuse', e: '🐭' }, { t: 'frisst Zweige', e: '🌿' }], words: [{ w: 'Spatz', c: 0 }, { w: 'Buchfink', c: 0 }, { w: 'Fuchs', c: 1 }, { w: 'Eule', c: 1 }, { w: 'Reh', c: 2 }, { w: 'Hase', c: 2 }] },
    { lvl: 3, cats: [{ t: 'für den Kopf', e: '🙂' }, { t: 'für die Hände', e: '✋' }, { t: 'für die Füße', e: '🦶' }], words: [{ w: 'Mütze', c: 0 }, { w: 'Kapuze', c: 0 }, { w: 'Handschuhe', c: 1 }, { w: 'Fäustlinge', c: 1 }, { w: 'Stiefel', c: 2 }, { w: 'Wollsocken', c: 2 }] },
    { lvl: 3, cats: [{ t: 'aus Eis', e: '🧊' }, { t: 'aus Holz', e: '🌳' }, { t: 'aus Wolle', e: '🧶' }], words: [{ w: 'Eiszapfen', c: 0 }, { w: 'Eis|blu|me', c: 0 }, { w: 'Brett', c: 1 }, { w: 'Balken', c: 1 }, { w: 'Schal', c: 2 }, { w: 'Fäustling', c: 2 }] },
    { lvl: 3, cats: [{ t: 'Winterschlaf', e: '💤' }, { t: 'Winterruhe', e: '🌙' }, { t: 'Winterstarre', e: '🧊' }], words: [{ w: 'Igel', c: 0 }, { w: 'Fledermaus', c: 0 }, { w: 'Eichhörnchen', c: 1 }, { w: 'Dachs', c: 1 }, { w: 'Frosch', c: 2 }, { w: 'Eidechse', c: 2 }] },
    { lvl: 3, cats: [{ t: 'am Himmel', e: '☁️' }, { t: 'im Wald', e: '🌲' }, { t: 'am Weiher', e: '🧊' }], words: [{ w: 'Wolke', c: 0 }, { w: 'Stern', c: 0 }, { w: 'Tanne', c: 1 }, { w: 'Moos', c: 1 }, { w: 'Schilf', c: 2 }, { w: 'Eisdecke', c: 2 }] },
    { lvl: 3, cats: [{ t: 'Tier', e: '🐾' }, { t: 'Pflanze', e: '🌿' }, { t: 'Werkzeug', e: '🪓' }], words: [{ w: 'Dachs', c: 0 }, { w: 'Reh', c: 0 }, { w: 'Mistel', c: 1 }, { w: 'Efeu', c: 1 }, { w: 'Axt', c: 2 }, { w: 'Keil', c: 2 }] }
  ]);

  /* ==================== Stiller Weiher: praep, luecke ==================== */
  put('praep', 'wi_weiher', [
    { lvl: 1, s: 'Der Fisch ist unter dem Eis.', obj: { e: '🐟', t: 'Fisch' }, ref: { e: '🧊', t: 'Eis' }, ok: 'unter', opts: ['auf', 'unter', 'neben'] },
    { lvl: 1, s: 'Die Ente sitzt auf dem Eis.', obj: { e: '🦆', t: 'Ente' }, ref: { e: '🧊', t: 'Eis' }, ok: 'auf', opts: ['auf', 'unter', 'vor'] },
    { lvl: 1, s: 'Der Schneemann steht neben der Tanne.', obj: { e: '⛄', t: 'Schneemann' }, ref: { e: '🌲', t: 'Tanne' }, ok: 'neben', opts: ['neben', 'auf', 'über'] },
    { lvl: 1, s: 'Der Vogel sitzt auf der Bank.', obj: { e: '🐦', t: 'Vogel' }, ref: { e: '🪑', t: 'Bank' }, ok: 'auf', opts: ['auf', 'unter', 'hinter'] },
    { lvl: 1, s: 'Der Frosch schläft unter dem Laub.', obj: { e: '🐸', t: 'Frosch' }, ref: { e: '🍂', t: 'Laub' }, ok: 'unter', opts: ['unter', 'auf', 'neben'] },
    { lvl: 1, s: 'Der Mond steht über der Tanne.', obj: { e: '🌙', t: 'Mond' }, ref: { e: '🌲', t: 'Tanne' }, ok: 'über', opts: ['über', 'unter', 'neben'] },
    { lvl: 1, s: 'Der Schal liegt auf dem Schlitten.', obj: { e: '🧣', t: 'Schal' }, ref: { e: '🛷', t: 'Schlitten' }, ok: 'auf', opts: ['auf', 'unter', 'neben'] },
    { lvl: 1, s: 'Die Kerze steht in der Laterne.', obj: { e: '🕯️', t: 'Kerze' }, ref: { e: '🏮', t: 'Laterne' }, ok: 'in', opts: ['in', 'auf', 'neben'] },
    { lvl: 1, s: 'Die Katze sitzt vor dem Haus.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🏠', t: 'Haus' }, ok: 'vor', opts: ['vor', 'auf', 'über'] },
    { lvl: 1, s: 'Der Hase sitzt hinter dem Baum.', obj: { e: '🐇', t: 'Hase' }, ref: { e: '🌳', t: 'Baum' }, ok: 'hinter', opts: ['hinter', 'auf', 'über'] },
    { lvl: 1, s: 'Der Stern ist über dem Haus.', obj: { e: '⭐', t: 'Stern' }, ref: { e: '🏠', t: 'Haus' }, ok: 'über', opts: ['über', 'neben', 'in'] },
    { lvl: 2, s: 'Die Ente schwimmt neben dem Schwan.', obj: { e: '🦆', t: 'Ente' }, ref: { e: '🦢', t: 'Schwan' }, ok: 'neben', opts: ['neben', 'hinter', 'über'] },
    { lvl: 2, s: 'Die Meise sitzt zwischen den Tannen.', obj: { e: '🐦', t: 'Meise' }, ref: { e: '🌲', t: 'Tanne' }, ok: 'zwischen', opts: ['zwischen', 'neben', 'über'] },
    { lvl: 2, s: 'Die Maus versteckt sich unter dem Schlitten.', obj: { e: '🐭', t: 'Maus' }, ref: { e: '🛷', t: 'Schlitten' }, ok: 'unter', opts: ['unter', 'auf', 'neben'] },
    { lvl: 2, s: 'Der Fuchs schleicht hinter dem Schilf.', obj: { e: '🦊', t: 'Fuchs' }, ref: { e: '🌿', t: 'Schilf' }, ok: 'hinter', opts: ['hinter', 'vor', 'auf'] },
    { lvl: 2, s: 'Der Schlitten steht vor der Hütte.', obj: { e: '🛷', t: 'Schlitten' }, ref: { e: '🏠', t: 'Hütte' }, ok: 'vor', opts: ['vor', 'hinter', 'auf'] },
    { lvl: 2, s: 'Ein Rotkehlchen sitzt auf dem Schneemann.', obj: { e: '🐦', t: 'Rotkehlchen' }, ref: { e: '⛄', t: 'Schneemann' }, ok: 'auf', opts: ['auf', 'neben', 'hinter'] },
    { lvl: 2, s: 'Eine Wolke hängt über dem Berg.', obj: { e: '☁️', t: 'Wolke' }, ref: { e: '🏔️', t: 'Berg' }, ok: 'über', opts: ['über', 'unter', 'neben'] },
    { lvl: 2, s: 'Der Hund wartet neben dem Schlitten.', obj: { e: '🐕', t: 'Hund' }, ref: { e: '🛷', t: 'Schlitten' }, ok: 'neben', opts: ['neben', 'auf', 'in'] },
    { lvl: 2, s: 'Der Igel schläft unter dem Laubhaufen.', obj: { e: '🦔', t: 'Igel' }, ref: { e: '🍂', t: 'Laubhaufen' }, ok: 'unter', opts: ['unter', 'auf', 'vor'] },
    { lvl: 2, s: 'Das Reh steht zwischen den Bäumen.', obj: { e: '🦌', t: 'Reh' }, ref: { e: '🌳', t: 'Baum' }, ok: 'zwischen', opts: ['zwischen', 'vor', 'hinter'] },
    { lvl: 2, s: 'Die Nüsse liegen in der Schale.', obj: { e: '🌰', t: 'Nüsse' }, ref: { e: '🥣', t: 'Schale' }, ok: 'in', opts: ['in', 'neben', 'unter'] },
    { lvl: 3, s: 'Die Kinder sind müde. Der kleine Schlitten steht jetzt hinter der Hütte.', obj: { e: '🛷', t: 'Schlitten' }, ref: { e: '🏠', t: 'Hütte' }, ok: 'hinter', opts: ['hinter', 'vor', 'neben'] },
    { lvl: 3, s: 'Es dämmert schon. Über dem Wald leuchtet der erste Stern.', obj: { e: '⭐', t: 'Stern' }, ref: { e: '🌲', t: 'Wald' }, ok: 'über', opts: ['über', 'unter', 'hinter'] },
    { lvl: 3, s: 'Ein Schwan landet. Jetzt schwimmt er vor der Ente.', obj: { e: '🦢', t: 'Schwan' }, ref: { e: '🦆', t: 'Ente' }, ok: 'vor', opts: ['vor', 'hinter', 'über'] },
    { lvl: 3, s: 'Eine Meise hat Hunger. Sie sitzt oben auf dem Futterhaus.', obj: { e: '🐦', t: 'Meise' }, ref: { e: '🏠', t: 'Futterhaus' }, ok: 'auf', opts: ['auf', 'über', 'neben'] },
    { lvl: 3, s: 'Der Wind ist stark. Ein Blatt fliegt hoch über den Schneemann.', obj: { e: '🍂', t: 'Blatt' }, ref: { e: '⛄', t: 'Schneemann' }, ok: 'über', opts: ['über', 'auf', 'hinter'] },
    { lvl: 3, s: 'Der Hase hat Angst. Er versteckt sich hinter der Tanne.', obj: { e: '🐇', t: 'Hase' }, ref: { e: '🌲', t: 'Tanne' }, ok: 'hinter', opts: ['hinter', 'neben', 'vor'] },
    { lvl: 3, s: 'Der kleine Schneemann steht zwischen zwei großen Tannen.', obj: { e: '⛄', t: 'Schneemann' }, ref: { e: '🌲', t: 'Tanne' }, ok: 'zwischen', opts: ['zwischen', 'vor', 'neben'] },
    { lvl: 3, s: 'Die Nüsse sind gut versteckt. Sie liegen unter dem Moos.', obj: { e: '🌰', t: 'Nüsse' }, ref: { e: '🌿', t: 'Moos' }, ok: 'unter', opts: ['unter', 'auf', 'neben'] },
    { lvl: 3, s: 'Der Hund mag nicht mehr laufen. Er sitzt lieber auf dem Schlitten.', obj: { e: '🐕', t: 'Hund' }, ref: { e: '🛷', t: 'Schlitten' }, ok: 'auf', opts: ['auf', 'neben', 'hinter'] },
    { lvl: 3, s: 'Der Fuchs ist neugierig. Er sitzt vor der Tanne und schaut.', obj: { e: '🦊', t: 'Fuchs' }, ref: { e: '🌲', t: 'Tanne' }, ok: 'vor', opts: ['vor', 'hinter', 'zwischen'] }
  ]);

  put('luecke', 'wi_weiher', [
    { lvl: 1, s: 'Das Eis ist _.', ok: 'glatt', no: ['satt', 'platt'] },
    { lvl: 1, s: 'Im Weiher schwimmt ein _.', ok: 'Fisch', no: ['Tisch', 'Fleisch'] },
    { lvl: 1, s: 'Die Ente hat kalte _.', ok: 'Füße', no: ['Flüsse', 'Nüsse'] },
    { lvl: 1, s: 'Am Ufer wächst das _.', ok: 'Schilf', no: ['Schiff', 'Schild'] },
    { lvl: 1, s: 'Auf dem Eis liegt _.', ok: 'Schnee', no: ['Schere', 'Schnecke'] },
    { lvl: 1, s: 'Der Frosch schläft im _.', ok: 'Schlamm', no: ['Schwamm', 'Schlaf'] },
    { lvl: 1, s: 'Ich trage einen _.', ok: 'Schal', no: ['Stahl', 'Saal'] },
    { lvl: 1, s: 'Der Schnee wird _.', ok: 'nass', no: ['Nase', 'Nest'] },
    { lvl: 1, s: 'Der Schwan ist _.', ok: 'weiß', no: ['heiß', 'Fleiß'] },
    { lvl: 1, s: 'Ein Fisch hat _.', ok: 'Flossen', no: ['Flaschen', 'Rosen'] },
    { lvl: 1, s: 'Am Weiher steht eine _.', ok: 'Bank', no: ['Band', 'Dank'] },
    { lvl: 2, s: 'Über Nacht ist der Weiher _.', ok: 'zugefroren', no: ['zugefallen', 'zugeflogen'] },
    { lvl: 2, s: 'Am Morgen glitzert der _ am Schilf.', ok: 'Raureif', no: ['Rauch', 'Reifen'] },
    { lvl: 2, s: 'Unter dem Eis schwimmen die Fische ganz _.', ok: 'langsam', no: ['Lampe', 'Lager'] },
    { lvl: 2, s: 'Das Eis knackt und _.', ok: 'knistert', no: ['flüstert', 'klettert'] },
    { lvl: 2, s: 'Die Enten suchen ein Loch im _.', ok: 'Eis', no: ['Ei', 'Reis'] },
    { lvl: 2, s: 'Vom Steg hängt ein langer _.', ok: 'Eiszapfen', no: ['Eisbär', 'Zaun'] },
    { lvl: 2, s: 'Ein Erwachsener prüft, ob das _ trägt.', ok: 'Eis', no: ['Eule', 'Eimer'] },
    { lvl: 2, s: 'Der Frosch wartet auf den _.', ok: 'Frühling', no: ['Frühstück', 'Fruchtsaft'] },
    { lvl: 2, s: 'Am Ufer sieht man die Spuren vom _.', ok: 'Fuchs', no: ['Fluss', 'Fisch'] },
    { lvl: 2, s: 'Wenn es taut, wird das Eis ganz _.', ok: 'dünn', no: ['dumm', 'Düne'] },
    { lvl: 2, s: 'Mit Opa laufen wir auf _ übers Eis.', ok: 'Schlittschuhen', no: ['Schlitzen', 'Schüsseln'] },
    { lvl: 3, s: 'Auf das Eis gehen wir nur mit einem Erwachsenen. Er prüft zuerst, ob das Eis dick _ ist.', ok: 'genug', no: ['gerne', 'gelb'] },
    { lvl: 3, s: 'Wenn das Eis knackt, gehen wir sofort zurück ans _.', ok: 'Ufer', no: ['Ofen', 'Feuer'] },
    { lvl: 3, s: 'Der Schwan steckt im Schlaf seinen Kopf unter den _.', ok: 'Flügel', no: ['Hügel', 'Flöte'] },
    { lvl: 3, s: 'Unter der Eisdecke ist das Wasser wärmer als die Luft. Darum _ die Fische nicht.', ok: 'erfrieren', no: ['erfahren', 'erzählen'] },
    { lvl: 3, s: 'Im Winter ist das Schilf braun und _.', ok: 'trocken', no: ['trotzig', 'Brocken'] },
    { lvl: 3, s: 'Der Atem steigt wie eine kleine _ in die kalte Luft.', ok: 'Wolke', no: ['Wolle', 'Welle'] },
    { lvl: 3, s: 'Unter dem Eis hört man ein leises _.', ok: 'Gluckern', no: ['Glätten', 'Gurken'] },
    { lvl: 3, s: 'Eine Ente watschelt über das Eis und rutscht _ aus.', ok: 'beinahe', no: ['Beine', 'beide'] },
    { lvl: 3, s: 'Im Schlamm am Grund des Weihers verbringen manche Frösche den ganzen _.', ok: 'Winter', no: ['Wunder', 'Winkel'] },
    { lvl: 3, s: 'Ein Eisvogel sitzt am offenen Wasser. Er wartet auf einen kleinen _.', ok: 'Fisch', no: ['Tisch', 'Fleck'] }
  ]);

  /* ==================== Fuchsbau: wer, paare, blitz ==================== */
  put('wer', 'wi_fuchsbau', [
    { lvl: 1, s: 'Der Fuchs sieht eine Maus. *Sie* rennt weg.', opts: [{ t: 'Fuchs', e: '🦊' }, { t: 'Maus', e: '🐭' }], ok: 1 },
    { lvl: 1, s: 'Das Reh frisst einen Zweig. *Er* ist dünn.', opts: [{ t: 'Reh', e: '🦌' }, { t: 'Zweig', e: '🌿' }], ok: 1 },
    { lvl: 1, s: 'Die Eule sieht den Hasen. *Er* hoppelt schnell.', opts: [{ t: 'Eule', e: '🦉' }, { t: 'Hase', e: '🐇' }], ok: 1 },
    { lvl: 1, s: 'Die Tanne ist groß. Der Fuchs schläft unter *ihr*.', opts: [{ t: 'Tanne', e: '🌲' }, { t: 'Fuchs', e: '🦊' }], ok: 0 },
    { lvl: 1, s: 'Das Eichhörnchen hat eine Nuss. *Es* klettert auf den Baum.', opts: [{ t: 'Eichhörnchen', e: '🐿️' }, { t: 'Nuss', e: '🌰' }], ok: 0 },
    { lvl: 1, s: 'Die Maus hat Hunger. *Sie* sucht Samen.', opts: [{ t: 'Maus', e: '🐭' }, { t: 'Fuchs', e: '🦊' }], ok: 0 },
    { lvl: 1, s: 'Der Hase sitzt im Schnee. Die Eule sieht *ihn*.', opts: [{ t: 'Hase', e: '🐇' }, { t: 'Eule', e: '🦉' }], ok: 0 },
    { lvl: 2, s: 'Der Fuchs läuft zu seinem Bau. Dort wartet *er* auf die Nacht.', opts: [{ t: 'Fuchs', e: '🦊' }, { t: 'Nacht', e: '🌙' }], ok: 0 },
    { lvl: 2, s: 'Das Eichhörnchen gräbt im Schnee. *Es* sucht seine Nüsse.', opts: [{ t: 'Eichhörnchen', e: '🐿️' }, { t: 'Schnee', e: '❄️' }], ok: 0 },
    { lvl: 2, s: 'Ein Specht klopft an die Tanne. *Sie* ist alt und hoch.', opts: [{ t: 'Specht', e: '🐦' }, { t: 'Tanne', e: '🌲' }], ok: 1 },
    { lvl: 2, s: 'Der Wind weht über die Lichtung. *Er* ist eisig kalt.', opts: [{ t: 'Wind', e: '🌬️' }, { t: 'Lichtung', e: '🌲' }], ok: 0 },
    { lvl: 2, s: 'Die Krähe sitzt auf dem Ast. Der Fuchs schaut zu *ihr* hinauf.', opts: [{ t: 'Krähe', e: '🐦' }, { t: 'Fuchs', e: '🦊' }], ok: 0 },
    { lvl: 2, s: 'Das Reh und der Hase suchen Futter. *Er* knabbert an der Rinde.', opts: [{ t: 'Reh', e: '🦌' }, { t: 'Hase', e: '🐇' }], ok: 1 },
    { lvl: 2, s: 'Die Tanne trägt viel Schnee. Plötzlich rutscht *er* von den Ästen.', opts: [{ t: 'Tanne', e: '🌲' }, { t: 'Schnee', e: '❄️' }], ok: 1 },
    { lvl: 3, s: 'Der Fuchs, die Maus und das Reh sind im Wald. *Sie* versteckt sich unter dem Schnee.', opts: [{ t: 'Fuchs', e: '🦊' }, { t: 'Maus', e: '🐭' }, { t: 'Reh', e: '🦌' }], ok: 1 },
    { lvl: 3, s: 'Die Försterin zeigt dem Kind den Fuchsbau. *Es* staunt, wie groß der Eingang ist.', opts: [{ t: 'Försterin', e: '👩' }, { t: 'Kind', e: '🧒' }, { t: 'Fuchsbau', e: '🕳️' }], ok: 1 },
    { lvl: 3, s: 'Die Eule sitzt im alten Baum. Am Tag schläft *sie*, und in der Nacht jagt sie.', opts: [{ t: 'Eule', e: '🦉' }, { t: 'Baum', e: '🌳' }, { t: 'Mond', e: '🌙' }], ok: 0 },
    { lvl: 3, s: 'Das Eichhörnchen hat im Herbst eine Nuss vergraben. Jetzt findet es *sie* unter dem Schnee.', opts: [{ t: 'Eichhörnchen', e: '🐿️' }, { t: 'Nuss', e: '🌰' }, { t: 'Schnee', e: '❄️' }], ok: 1 },
    { lvl: 3, s: 'Die Häsin hört den Fuchs. Schnell läuft *sie* davon und duckt sich in eine Mulde.', opts: [{ t: 'Häsin', e: '🐇' }, { t: 'Fuchs', e: '🦊' }, { t: 'Wald', e: '🌲' }], ok: 0 },
    { lvl: 3, s: 'Ein Zapfen fällt vom Baum. Die Maus erschrickt. Dann schnuppert *sie* vorsichtig an dem Zapfen.', opts: [{ t: 'Baum', e: '🌳' }, { t: 'Maus', e: '🐭' }, { t: 'Schnee', e: '❄️' }], ok: 1 },
    { lvl: 3, s: 'Die Försterin sieht den Fuchs am Waldrand. Leise geht *sie* weiter, damit er nicht erschrickt.', opts: [{ t: 'Försterin', e: '👩' }, { t: 'Fuchs', e: '🦊' }, { t: 'Waldrand', e: '🌲' }], ok: 0 }
  ]);

  put('paare', 'wi_fuchsbau', [
    { lvl: 1, kind: 'bild', pairs: [['Fuchs', '🦊'], ['Hase', '🐇'], ['Eule', '🦉'], ['Reh', '🦌'], ['Maus', '🐭']] },
    { lvl: 1, kind: 'bild', pairs: [['Schnee', '❄️'], ['Mond', '🌙'], ['Stern', '⭐'], ['Tanne', '🌲'], ['Feuer', '🔥']] },
    { lvl: 1, kind: 'gegenteil', pairs: [['kalt', 'warm'], ['hell', 'dunkel'], ['groß', 'klein'], ['oben', 'unten'], ['laut', 'leise']] },
    { lvl: 1, kind: 'reim', pairs: [['Maus', 'Haus'], ['Reh', 'Schnee'], ['Eis', 'weiß'], ['Ast', 'Rast'], ['Bau', 'grau']] },
    { lvl: 1, kind: 'bild', pairs: [['Schal', '🧣'], ['Socke', '🧦'], ['Handschuh', '🧤'], ['Schlitten', '🛷'], ['Tee', '☕']] },
    { lvl: 1, kind: 'gegenteil', pairs: [['nass', 'trocken'], ['alt', 'jung'], ['schnell', 'langsam'], ['dick', 'dünn'], ['voll', 'leer']] },
    { lvl: 1, kind: 'reim', pairs: [['Fuchs', 'Luchs'], ['Wald', 'kalt'], ['Nacht', 'sacht'], ['Tanne', 'Kanne'], ['Mond', 'wohnt']] },
    { lvl: 2, kind: 'bild', pairs: [['Eichhörnchen', '🐿️'], ['Wild|schwein', '🐗'], ['Dachs', '🦡'], ['Igel', '🦔'], ['Fledermaus', '🦇']] },
    { lvl: 2, kind: 'gegenteil', pairs: [['Tag', 'Nacht'], ['Sommer', 'Winter'], ['früh', 'spät'], ['frieren', 'schwitzen'], ['Anfang', 'Ende']] },
    { lvl: 2, kind: 'reim', pairs: [['Spur', 'Uhr'], ['Zapfen', 'stapfen'], ['Pfote', 'Bote'], ['Frost', 'Rost'], ['Rinde', 'Linde']] },
    { lvl: 2, kind: 'bild', pairs: [['Axt', '🪓'], ['Kerze', '🕯️'], ['Laterne', '🏮'], ['Schneemann', '⛄'], ['Eiszapfen', '🧊']] },
    { lvl: 2, kind: 'gegenteil', pairs: [['hart', 'weich'], ['glatt', 'rau'], ['schwer', 'leicht'], ['weit', 'nah'], ['zuerst', 'zuletzt']] },
    { lvl: 2, kind: 'reim', pairs: [['Bau', 'schlau'], ['Hasen', 'Nasen'], ['Sterne', 'Ferne'], ['Flocke', 'Socke'], ['Zweige', 'Geige']] },
    { lvl: 2, kind: 'bild', pairs: [['Wolke', '☁️'], ['Berg', '🏔️'], ['Wind', '🌬️'], ['Sonne', '☀️'], ['Regen', '🌧️']] },
    { lvl: 3, kind: 'gegenteil', pairs: [['ein|at|men', 'aus|at|men'], ['vorwärts', 'rückwärts'], ['ge|frie|ren', 'tauen'], ['ver|ste|cken', 'finden'], ['Morgendämmerung', 'Abenddämmerung']] },
    { lvl: 3, kind: 'reim', pairs: [['Winterschlaf', 'brav'], ['Spuren', 'Uhren'], ['Futter', 'Butter'], ['Tannen', 'Kannen'], ['Schlitten', 'bitten']] },
    { lvl: 3, kind: 'bild', pairs: [['Fuß|spu|ren', '👣'], ['Pfo|ten|spu|ren', '🐾'], ['Schnee|kris|tall', '❄️'], ['Mondsichel', '🌙'], ['Lagerfeuer', '🔥']] },
    { lvl: 3, kind: 'gegenteil', pairs: [['sichtbar', 'unsichtbar'], ['gefährlich', 'sicher'], ['bekannt', 'fremd'], ['geöffnet', 'ge|schlos|sen'], ['ängstlich', 'mutig']] },
    { lvl: 3, kind: 'reim', pairs: [['Eichhörnchen', 'Körnchen'], ['Fuchsbau', 'Morgentau'], ['Tan|nen|zweig', 'Kuchenteig'], ['Wolkendecke', 'Gartenhecke'], ['Winternacht', 'Mitternacht']] },
    { lvl: 3, kind: 'bild', pairs: [['Wild|schwein', '🐗'], ['Schwein', '🐖'], ['Wolf', '🐺'], ['Hund', '🐕'], ['Fuchs', '🦊']] },
    { lvl: 3, kind: 'gegenteil', pairs: [['ein|schla|fen', 'aufwachen'], ['ankommen', 'abfahren'], ['hin|auf|klet|tern', 'hin|un|ter|klet|tern'], ['anziehen', 'ausziehen'], ['zunehmen', 'abnehmen']] }
  ]);

  put('blitz', 'wi_fuchsbau', [
    { lvl: 1, w: 'Fuchs', no: ['Fuß', 'Luchs'] },
    { lvl: 1, w: 'Bau', no: ['Bauch', 'Baum'] },
    { lvl: 1, w: 'Spur', no: ['Spuk', 'Uhr'] },
    { lvl: 1, w: 'Reh', no: ['Zeh', 'Rad'] },
    { lvl: 1, w: 'Maus', no: ['Mais', 'Haus'] },
    { lvl: 1, w: 'Pfote', no: ['Pforte', 'Note'] },
    { lvl: 1, w: 'Moos', no: ['Moor', 'Los'] },
    { lvl: 1, w: 'Ast', no: ['Rast', 'Art'] },
    { lvl: 2, w: 'Zapfen', no: ['Zipfel', 'Karpfen', 'Zacken'] },
    { lvl: 2, w: 'Tannen', no: ['Wannen', 'Kannen', 'Tanten'] },
    { lvl: 2, w: 'Höhle', no: ['Mühle', 'Hülle', 'Köhler'] },
    { lvl: 2, w: 'Dachs', no: ['Lachs', 'Dach', 'Wachs'] },
    { lvl: 2, w: 'Hasen', no: ['Nasen', 'Rasen', 'Hosen'] },
    { lvl: 2, w: 'Krähe', no: ['Kräne', 'Nähe', 'Kreide'] },
    { lvl: 2, w: 'Eule', no: ['Keule', 'Beule', 'Elle'] },
    { lvl: 2, w: 'Schnauze', no: ['Schnalle', 'Schaufel', 'Schnupfen'] },
    { lvl: 3, w: 'Fuchs|bau', no: ['Fuchs|bart', 'Bau|hof', 'Fuchs|schwanz'] },
    { lvl: 3, w: 'Dämmerung', no: ['Dämmerlicht', 'Dämmung', 'Wanderung'] },
    { lvl: 3, w: 'Tan|nen|zap|fen', no: ['Tan|nen|na|del', 'Eis|zap|fen', 'Tan|nen|zweig'] },
    { lvl: 3, w: 'Eichhörnchen', no: ['Eichenholz', 'Hörnchen', 'Eichelhäher'] },
    { lvl: 3, w: 'Winterfell', no: ['Winterfeld', 'Winterwelt', 'Ziegenfell'] },
    { lvl: 3, w: 'Pfo|ten|spur', no: ['Pfo|ten|ab|druck', 'Fuß|spur', 'Ha|sen|spur'] },
    { lvl: 3, w: 'Schnee|ge|stö|ber', no: ['Schnee|ge|bir|ge', 'Schnee|glöck|chen', 'Schnee|gans'] }
  ]);

  /* ==================== Warme Stube: rezept, puzzle, anlaut ==================== */
  put('rezept', 'wi_stube', [
    { lvl: 1, title: 'Abendbrot', text: 'Wir brauchen Brot, Käse und Nüsse.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'nuss', e: '🌰', label: 'Nüsse' }, { id: 'fisch', e: '🐟', label: 'Fisch' }, { id: 'honig', e: '🍯', label: 'Honig' }],
      need: ['brot', 'kaese', 'nuss'] },
    { lvl: 1, title: 'Rührei', text: 'Wir brauchen Eier und Salz.',
      things: [{ id: 'milch', e: '🥛', label: 'Milch' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'ei', e: '🥚', label: 'Eier' }, { id: 'brot', e: '🍞', label: 'Brot' }],
      need: ['ei', 'salz'] },
    { lvl: 1, title: 'Butterbrot', text: 'Wir brauchen Brot und Butter.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'moehre', e: '🥕', label: 'Möhren' }],
      need: ['brot', 'butter'] },
    { lvl: 1, title: 'Heißer Tee', text: 'Wir brauchen Wasser, Tee und Honig.',
      things: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'tee', e: '🍵', label: 'Tee' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'kaese', e: '🧀', label: 'Käse' }],
      need: ['wasser', 'tee', 'honig'] },
    { lvl: 1, title: 'Haferbrei', text: 'Wir brauchen Haferflocken, Milch und Salz.',
      things: [{ id: 'hafer', e: '🥣', label: 'Haferflocken' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'fisch', e: '🐟', label: 'Fisch' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }],
      need: ['hafer', 'milch', 'salz'] },
    { lvl: 2, title: 'Bratäpfel aus dem Ofen', text: 'Für Bratäpfel brauchen wir Äpfel, Rosinen, Nüsse und einen Löffel Honig.',
      things: [{ id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'rosinen', e: '🍇', label: 'Rosinen' }, { id: 'nuss', e: '🌰', label: 'Nüsse' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }, { id: 'milch', e: '🥛', label: 'Milch' }],
      need: ['apfel', 'rosinen', 'nuss', 'honig'] },
    { lvl: 2, title: 'Heißer Apfelsaft', text: 'Wir wärmen Apfelsaft mit einer Orange und einem Löffel Honig.',
      things: [{ id: 'saft', e: '🧃', label: 'Apfelsaft' }, { id: 'orange', e: '🍊', label: 'Orange' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }],
      need: ['saft', 'orange', 'honig'] },
    { lvl: 2, title: 'Gemüsesuppe', text: 'Für die Suppe brauchen wir Kartoffeln, Möhren, eine Zwiebel und Wasser.',
      things: [{ id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }, { id: 'moehre', e: '🥕', label: 'Möhren' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'honig', e: '🍯', label: 'Honig' }],
      need: ['kartoffel', 'moehre', 'zwiebel', 'wasser'] },
    { lvl: 2, title: 'Waffeln', text: 'Für Waffeln brauchen wir Mehl, Milch und Eier. Dazu kommt ein Stück Butter.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'ei', e: '🥚', label: 'Eier' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }],
      need: ['mehl', 'milch', 'ei', 'butter'] },
    { lvl: 2, title: 'Futter für die Vögel', text: 'Für das Vogelfutter mischen wir Körner, Haferflocken und Rosinen. Brot und Salz sind für Vögel nicht gut.',
      things: [{ id: 'koerner', e: '🌾', label: 'Körner' }, { id: 'hafer', e: '🥣', label: 'Haferflocken' }, { id: 'rosinen', e: '🍇', label: 'Rosinen' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'brot', e: '🍞', label: 'Brot' }, { id: 'schoko', e: '🍫', label: 'Schokolade' }],
      need: ['koerner', 'hafer', 'rosinen'] },
    { lvl: 3, title: 'Gefüllte Bratäpfel', text: 'Wir höhlen die Äpfel aus. In die Mitte kommen Nüsse und Rosinen. Honig nehmen wir heute nicht.',
      things: [{ id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'nuss', e: '🌰', label: 'Nüsse' }, { id: 'rosinen', e: '🍇', label: 'Rosinen' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'milch', e: '🥛', label: 'Milch' }],
      need: ['apfel', 'nuss', 'rosinen'] },
    { lvl: 3, title: 'Kartoffelsuppe', text: 'Zuerst schälen wir die Kartoffeln und die Zwiebel. Dann kommen sie mit Wasser in den Topf. Am Ende kommt eine Prise Salz dazu.',
      things: [{ id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'ei', e: '🥚', label: 'Eier' }],
      need: ['kartoffel', 'zwiebel', 'wasser', 'salz'] },
    { lvl: 3, title: 'Nusskuchen', text: 'Für den Kuchen brauchen wir Mehl, Butter, Eier und gemahlene Nüsse. Milch brauchen wir nicht.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'ei', e: '🥚', label: 'Eier' }, { id: 'nuss', e: '🌰', label: 'Nüsse' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'kaese', e: '🧀', label: 'Käse' }],
      need: ['mehl', 'butter', 'ei', 'nuss'] },
    { lvl: 3, title: 'Wintersalat', text: 'Wir schneiden Äpfel und Möhren in kleine Stücke. Dazu kommen ein paar Nüsse. Ein Spritzer Zitrone macht alles frisch.',
      things: [{ id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'moehre', e: '🥕', label: 'Möhren' }, { id: 'nuss', e: '🌰', label: 'Nüsse' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }, { id: 'honig', e: '🍯', label: 'Honig' }],
      need: ['apfel', 'moehre', 'nuss', 'zitrone'] },
    { lvl: 3, title: 'Müsli für kalte Morgen', text: 'In die Schüssel kommen Haferflocken und warme Milch. Obendrauf legen wir Apfelstücke und Rosinen. Honig lassen wir heute weg.',
      things: [{ id: 'hafer', e: '🥣', label: 'Haferflocken' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'rosinen', e: '🍇', label: 'Rosinen' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'kaese', e: '🧀', label: 'Käse' }],
      need: ['hafer', 'milch', 'apfel', 'rosinen'] }
  ]);

  put('puzzle', 'wi_stube', [
    { lvl: 1, s: 'Der Ofen ist warm.', chunks: ['Der', 'Ofen', 'ist', 'warm.'] },
    { lvl: 1, s: 'Die Katze schläft.', chunks: ['Die', 'Katze', 'schläft.'] },
    { lvl: 1, s: 'Wir essen Bratäpfel.', chunks: ['Wir', 'essen', 'Bratäpfel.'] },
    { lvl: 1, s: 'Das Feuer knistert leise.', chunks: ['Das', 'Feuer', 'knistert', 'leise.'] },
    { lvl: 1, s: 'Draußen fällt Schnee.', chunks: ['Draußen', 'fällt', 'Schnee.'] },
    { lvl: 1, s: 'Opa legt Holz nach.', chunks: ['Opa', 'legt', 'Holz', 'nach.'] },
    { lvl: 1, s: 'Die Stube ist gemütlich.', chunks: ['Die', 'Stube', 'ist', 'gemütlich.'] },
    { lvl: 1, s: 'Ich wärme meine Hände.', chunks: ['Ich', 'wärme', 'meine', 'Hände.'] },
    { lvl: 1, s: 'Das Haus hat ein Dach.', chunks: ['Das Haus', 'hat', 'ein', 'Dach.'] },
    { lvl: 2, s: 'Der Kachelofen steht in der Ecke.', chunks: ['Der Kachelofen', 'steht', 'in der', 'Ecke.'] },
    { lvl: 2, s: 'Im Ofenrohr brutzeln die Bratäpfel.', chunks: ['Im Ofenrohr', 'brutzeln', 'die', 'Bratäpfel.'] },
    { lvl: 2, s: 'Die Katze liegt auf der Ofenbank.', chunks: ['Die Katze', 'liegt', 'auf der', 'Ofenbank.'] },
    { lvl: 2, s: 'Die Wände sind dick und warm.', chunks: ['Die Wände', 'sind', 'dick', 'und warm.'] },
    { lvl: 2, s: 'Am Fenster rieselt leise der Schnee.', chunks: ['Am Fenster', 'rieselt', 'leise', 'der Schnee.'] },
    { lvl: 2, s: 'Wir trinken heißen Tee mit Honig.', chunks: ['Wir', 'trinken', 'heißen Tee', 'mit Honig.'] },
    { lvl: 2, s: 'Das Holz für den Ofen liegt im Schuppen.', chunks: ['Das Holz', 'für den Ofen', 'liegt', 'im Schuppen.'] },
    { lvl: 2, s: 'Der Großvater erzählt eine Geschichte.', chunks: ['Der Großvater', 'erzählt', 'eine', 'Geschichte.'] },
    { lvl: 3, s: 'Die Balken des Hauses sind aus dickem Eichenholz.', chunks: ['Die Balken', 'des Hauses', 'sind', 'aus dickem Eichenholz.'] },
    { lvl: 3, s: 'Zwischen den Balken stopfte man früher Moos und Lehm.', chunks: ['Zwischen den Balken', 'stopfte man', 'früher', 'Moos und Lehm.'] },
    { lvl: 3, s: 'Die Kacheln speichern die Wärme bis zum Morgen.', chunks: ['Die Kacheln', 'speichern', 'die Wärme', 'bis zum Morgen.'] },
    { lvl: 3, s: 'Wenn der Wind pfeift, ist es in der Stube besonders gemütlich.', chunks: ['Wenn der Wind pfeift,', 'ist es', 'in der Stube', 'besonders gemütlich.'] },
    { lvl: 3, s: 'Zuerst baut man das Fundament, dann die Wände und zuletzt das Dach.', chunks: ['Zuerst baut man', 'das Fundament,', 'dann die Wände', 'und zuletzt das Dach.'] },
    { lvl: 3, s: 'Auf dem Dach liegen rote Ziegel, damit kein Regen hineinkommt.', chunks: ['Auf dem Dach', 'liegen rote Ziegel,', 'damit kein Regen', 'hineinkommt.'] },
    { lvl: 3, s: 'Der Rauch vom Ofen zieht durch den Schornstein hinaus.', chunks: ['Der Rauch', 'vom Ofen', 'zieht durch den Schornstein', 'hinaus.'] },
    { lvl: 3, s: 'Abends sitzt die ganze Familie um den warmen Ofen.', chunks: ['Abends', 'sitzt die ganze Familie', 'um den', 'warmen Ofen.'] }
  ]);

  // B oder P am Anfang
  put('anlaut', 'wi_stube', [
    { lvl: 1, w: 'Bad', e: '🛁' },
    { lvl: 1, w: 'Bart', e: '🧔' },
    { lvl: 1, w: 'Brett' },
    { lvl: 1, w: 'Beil', e: '🪓' },
    { lvl: 1, w: 'Pfote', e: '🐾' },
    { lvl: 1, w: 'Pfahl' },
    { lvl: 1, w: 'Puppe' },
    { lvl: 1, w: 'Bü|cher', e: '📚' },
    { lvl: 1, w: 'Bogen', e: '🏹' },
    { lvl: 2, w: 'Brat|ap|fel', e: '🍎' },
    { lvl: 2, w: 'Bett|de|cke', e: '🛏️' },
    { lvl: 2, w: 'But|ter|brot', e: '🥪' },
    { lvl: 2, w: 'Baum|stamm', e: '🌳' },
    { lvl: 2, w: 'Pfer|de|schlit|ten', e: '🛷' },
    { lvl: 2, w: 'Berg|spit|ze', e: '🏔️' },
    { lvl: 2, w: 'Pfef|fer|ku|chen', e: '🍪' },
    { lvl: 2, w: 'Brief|kas|ten', e: '📫' },
    { lvl: 3, s: 'Der _ullover ist aus warmer Wolle.', w: 'Pullover' },
    { lvl: 3, s: 'Im Ofen _rutzeln die Äpfel.', w: 'brutzeln' },
    { lvl: 3, s: 'Die Katze schläft auf dem _olster.', w: 'Polster' },
    { lvl: 3, s: 'Wir spielen ein _rettspiel.', w: 'Brettspiel' },
    { lvl: 3, s: 'Ich trage warme _antoffeln.', w: 'Pantoffeln' },
    { lvl: 3, s: 'Das _uchenholz brennt lange im Ofen.', w: 'Buchenholz' },
    { lvl: 3, s: 'Die Katze _utzt am Ofen ihr Fell.', w: 'putzt' },
    { lvl: 3, s: 'Wir _usten in die heiße Suppe.', w: 'pusten' }
  ]);

  /* ==================== Spinnstube: treppe, genau, brief ==================== */
  put('treppe', 'wi_spinnstube', [
    { lvl: 1, steps: ['Die Spindel.', 'Die Spindel surrt.', 'Die kleine Spindel surrt.'], check: { s: 'Die Spindel steht still.', r: false } },
    { lvl: 1, steps: ['Das Messer.', 'Das Messer ist scharf.', 'Das kleine Messer ist scharf.'], check: { s: 'Das Messer ist scharf.', r: true } },
    { lvl: 1, steps: ['Der Vogel.', 'Der Vogel ist aus Holz.', 'Der kleine Vogel ist aus Holz.'], check: { s: 'Der Vogel ist aus Glas.', r: false } },
    { lvl: 1, steps: ['Die Lampe.', 'Die Lampe brennt.', 'Die Lampe brennt hell.'], check: { s: 'Die Lampe ist aus.', r: false } },
    { lvl: 1, steps: ['Opa schnitzt.', 'Opa schnitzt einen Stern.', 'Opa schnitzt einen kleinen Stern.'], check: { s: 'Opa schnitzt einen Stern.', r: true } },
    { lvl: 1, steps: ['Die Späne.', 'Die Späne fallen.', 'Die Späne fallen auf den Boden.'], check: { s: 'Die Späne fallen auf den Boden.', r: true } },
    { lvl: 1, steps: ['Die Nüsse.', 'Die Nüsse sind braun.', 'Die Nüsse im Korb sind braun.'], check: { s: 'Im Korb liegen Nüsse.', r: true } },
    { lvl: 2, steps: ['Das Spinnrad.', 'Das Spinnrad schnurrt.', 'Das Spinnrad schnurrt wie eine Katze.', 'Das alte Spinnrad schnurrt wie eine Katze.'], check: { s: 'Das Spinnrad bellt wie ein Hund.', r: false } },
    { lvl: 2, steps: ['Die Spinnerin.', 'Die Spinnerin tritt.', 'Die Spinnerin tritt das Pedal.', 'Die Spinnerin tritt das Pedal mit dem Fuß.'], check: { s: 'Die Spinnerin tritt mit dem Fuß.', r: true } },
    { lvl: 2, steps: ['Der Großvater.', 'Der Großvater schnitzt.', 'Der Großvater schnitzt einen Löffel.', 'Der Großvater schnitzt einen Löffel aus Holz.'], check: { s: 'Der Löffel ist aus Holz.', r: true } },
    { lvl: 2, steps: ['Das Lindenholz.', 'Das Lindenholz ist weich.', 'Das helle Lindenholz ist weich.', 'Das helle Lindenholz ist weich und glatt.'], check: { s: 'Das Lindenholz ist hart wie Stein.', r: false } },
    { lvl: 2, steps: ['Die Geschichte.', 'Die Geschichte ist lang.', 'Die lange Geschichte ist schön.', 'Die lange Geschichte von den Sternen ist schön.'], check: { s: 'Die Geschichte ist kurz.', r: false } },
    { lvl: 2, steps: ['Das Garn.', 'Das Garn ist weiß.', 'Das Garn auf der Spule ist weiß.', 'Das neue Garn auf der Spule ist weiß.'], check: { s: 'Das Garn ist auf der Spule.', r: true } },
    { lvl: 2, steps: ['Die Katze.', 'Die Katze spielt.', 'Die Katze spielt mit dem Knäuel.', 'Die junge Katze spielt mit dem Wollknäuel.'], check: { s: 'Die Katze schläft tief und fest.', r: false } },
    { lvl: 3, steps: ['Die Wolle.', 'Die Wolle wird gesponnen.', 'Die weiche Wolle wird gesponnen.', 'Die weiche Wolle wird zu einem Faden gesponnen.', 'Am Abend wird die weiche Wolle zu einem Faden gesponnen.'], check: { s: 'Aus der Wolle wird ein Faden.', r: true } },
    { lvl: 3, steps: ['Der Großvater schnitzt.', 'Der Großvater schnitzt langsam.', 'Der Großvater schnitzt langsam und vorsichtig.', 'Der Großvater schnitzt langsam und vorsichtig einen Vogel.'], check: { s: 'Der Großvater schnitzt schnell und wild.', r: false } },
    { lvl: 3, steps: ['Die Nachbarn kommen.', 'Die Nachbarn kommen in die Spinnstube.', 'Am Abend kommen die Nachbarn in die Spinnstube.', 'Am Abend kommen die Nachbarn mit ihren Laternen in die Spinnstube.'], check: { s: 'Die Nachbarn kommen am Morgen.', r: false } },
    { lvl: 3, steps: ['Das Messer.', 'Das Messer schneidet.', 'Das Messer schneidet immer vom Körper weg.', 'Das scharfe Messer schneidet immer vom Körper weg.'], check: { s: 'Man schnitzt immer vom Körper weg.', r: true } },
    { lvl: 3, steps: ['Die Spindel tanzt.', 'Die Spindel tanzt am Faden.', 'Die Spindel tanzt am Faden und dreht sich.', 'Die kleine Spindel tanzt am Faden und dreht sich schnell.'], check: { s: 'Die Spindel hängt am Faden.', r: true } },
    { lvl: 3, steps: ['Der Wind heult.', 'Draußen heult der Wind.', 'Draußen heult der Wind, und drinnen ist es warm.', 'Draußen heult der Wind, und drinnen in der Spinnstube ist es warm.'], check: { s: 'In der Spinnstube ist es kalt.', r: false } },
    { lvl: 3, steps: ['Der Holzvogel.', 'Der Holzvogel sitzt am Fenster.', 'Der fertige Holzvogel sitzt am Fenster.', 'Der fertige Holzvogel sitzt am Fenster und schaut in den Schnee.'], check: { s: 'Der Holzvogel fliegt in den Wald.', r: false } }
  ]);

  // ok: richtiger Satz, no: zwei falsche Sätze
  put('genau', 'wi_spinnstube', [
    { lvl: 1, ok: 'Das Rad schnurrt leise.', no: ['Das Bad schnurrt leise.', 'Das Rad schnurrt Wiese.'] },
    { lvl: 1, ok: 'Die Wolle ist warm.', no: ['Die Wolle ist Wurm.', 'Die Wolke ist warm.'] },
    { lvl: 1, ok: 'Opa schnitzt Holz.', no: ['Opa schnitzt Hals.', 'Opa schwitzt Holz.'] },
    { lvl: 1, ok: 'Die Lampe ist hell.', no: ['Die Lampe ist Fell.', 'Die Pampe ist hell.'] },
    { lvl: 1, ok: 'Das Messer schneidet gut.', no: ['Das Wasser schneidet gut.', 'Das Messer scheidet gut.'] },
    { lvl: 1, ok: 'Die Katze schnurrt.', no: ['Die Tatze schnurrt.', 'Die Katze schnurgt.'] },
    { lvl: 1, ok: 'Wir knacken Nüsse.', no: ['Wir knacken Küsse.', 'Wir knicken Nüsse.'] },
    { lvl: 1, ok: 'Der Faden ist fein.', no: ['Der Fasen ist fein.', 'Der Faden ist Bein.'] },
    { lvl: 1, ok: 'Draußen liegt Schnee.', no: ['Draußen liegt Schere.', 'Drinnen liegt Schnee.'] },
    { lvl: 2, ok: 'Die Spinnerin tritt das Spinnrad.', no: ['Die Spinnerin tritt das Spinnrat.', 'Die Spinne tritt das Spinnrad.'] },
    { lvl: 2, ok: 'Der Großvater schnitzt eine Schale.', no: ['Der Großvater schnitzt eine Schule.', 'Der Großvater schmatzt eine Schale.'] },
    { lvl: 2, ok: 'Die Späne riechen nach Holz.', no: ['Die Spähne riechen nach Holz.', 'Die Späne rauchen nach Holz.'] },
    { lvl: 2, ok: 'In der Stube brennt eine Lampe.', no: ['In der Stube brennt eine Lumpe.', 'In der Stube bremst eine Lampe.'] },
    { lvl: 2, ok: 'Das Garn liegt im Korb.', no: ['Das Garn liegt im Kopf.', 'Das Garn fliegt im Korb.'] },
    { lvl: 2, ok: 'Die Nachbarn bringen Nüsse mit.', no: ['Die Nachbarn bringen Nässe mit.', 'Die Nachbarn bringen Nüsse mir.'] },
    { lvl: 2, ok: 'Das Messer schneidet vom Körper weg.', no: ['Das Messer scheidet vom Körper weg.', 'Das Messer schneidet vom Köper weg.'] },
    { lvl: 2, ok: 'Die Spindel wirbelt am Faden.', no: ['Die Spindel wirft am Faden.', 'Die Spindel wirbelt am Fladen.'] },
    { lvl: 2, ok: 'Das Lindenholz ist weich und hell.', no: ['Das Lindenholz ist reich und hell.', 'Das Lindenholz ist weich und Fell.'] },
    { lvl: 3, ok: 'Die Großmutter erzählt ein Märchen von den Sternen.', no: ['Die Großmutter erzählt ein Mädchen von den Sternen.', 'Die Großmutter erzählt ein Märchen von den Starnen.'] },
    { lvl: 3, ok: 'Aus dem Schafsvlies spinnt sie einen langen Faden.', no: ['Aus dem Schafsvlies spinnt sie einen langen Fladen.', 'Aus dem Schafsfließ spinnt sie einen langen Faden.'] },
    { lvl: 3, ok: 'Der Großvater spannt das Holz in die Schnitzbank.', no: ['Der Großvater spannt das Holz in die Schnitzbahn.', 'Der Großvater spart das Holz in die Schnitzbank.'] },
    { lvl: 3, ok: 'Mit Sandpapier wird der Holzvogel ganz glatt.', no: ['Mit Sandpapier wird der Holzvogel ganz platt.', 'Mit Sandpapier wird der Holzvogel ganz glitt.'] },
    { lvl: 3, ok: 'Die Spinnerin dreht die Fasern zu einem festen Faden.', no: ['Die Spinnerin dreht die Fasern zu einem festen Fasen.', 'Die Spinnerin droht die Fasern zu einem festen Faden.'] },
    { lvl: 3, ok: 'Im Winter haben die Bauern Zeit für das Handwerk.', no: ['Im Winter haben die Bauern Zeit für das Handwerg.', 'Im Winter haben die Bauern Zeit für das Hundwerk.'] },
    { lvl: 3, ok: 'Das Spinnrad hat ein großes Rad und eine kleine Spule.', no: ['Das Spinnrad hat ein großes Rad und eine kleine Schule.', 'Das Spinnrad hat ein großes Bad und eine kleine Spule.'] },
    { lvl: 3, ok: 'In der Schublade liegen Nadeln, Garn und eine Schere.', no: ['In der Schublade liegen Nadeln, Gurn und eine Schere.', 'In der Schublade liegen Nadeln, Garn und eine Scheere.'] },
    { lvl: 3, ok: 'Die Schnitzerin hält das Messer sicher in der Hand.', no: ['Die Schnitzerin hält das Messer sicher in der Hund.', 'Die Schnitzerin hält das Wesser sicher in der Hand.'] }
  ]);

  put('brief', 'wi_spinnstube', [
    { lvl: 1, from: 'Die Spinnerin',
      text: 'Hallo {name}! Heute Abend spinnen wir. Bring bitte Wolle mit. Bis bald!',
      qs: [{ q: 'Was soll {name} mitbringen?', opts: ['Wolle', 'Holz', 'Brot'], ok: 0 }] },
    { lvl: 1, from: 'Der Großvater',
      text: 'Hallo {name}! Ich schnitze einen Vogel. Komm in die Spinnstube. Dein Großvater',
      qs: [{ q: 'Was schnitzt der Großvater?', opts: ['einen Stern', 'einen Vogel', 'einen Löffel'], ok: 1 }] },
    { lvl: 1, from: 'Die Försterin',
      text: 'Hallo {name}! Es hat geschneit. Die Vögel haben Hunger. Kommst du zum Futterhaus?',
      qs: [{ q: 'Wer hat Hunger?', opts: ['die Vögel', 'die Katzen', 'die Kinder'], ok: 0 }] },
    { lvl: 1, from: 'Die Nachbarin',
      text: 'Hallo {name}! Ich backe Bratäpfel. Komm doch heute Abend. Bring Nüsse mit!',
      qs: [{ q: 'Was backt die Nachbarin?', opts: ['Brot', 'Bratäpfel', 'Kuchen'], ok: 1 }] },
    { lvl: 1, from: 'Der Holzfäller',
      text: 'Hallo {name}! Mein Pferd ist heute müde. Wir fahren erst morgen Schlitten. Bis morgen!',
      qs: [{ q: 'Wann fahren sie Schlitten?', opts: ['heute', 'morgen', 'im Sommer'], ok: 1 }] },
    { lvl: 2, from: 'Die Spinnerin',
      text: 'Hallo {name}! Am Freitag ist wieder Spinnstube. Wir fangen an, wenn es dunkel wird. Bring deine Spindel mit. Ich habe weiße und braune Wolle für dich.',
      qs: [{ q: 'Wann ist Spinnstube?', opts: ['am Montag', 'am Freitag', 'am Sonntag'], ok: 1 },
        { q: 'Was soll {name} mitbringen?', opts: ['eine Spindel', 'eine Laterne', 'eine Schere'], ok: 0 }] },
    { lvl: 2, from: 'Der Großvater',
      text: 'Hallo {name}! Ich habe ein Stück Lindenholz für dich. Es ist weich und gut zum Schnitzen. Zuerst schnitzen wir zusammen einen Löffel. Das Messer bleibt bei mir, bis ich dir alles gezeigt habe.',
      qs: [{ q: 'Welches Holz hat der Großvater?', opts: ['Eichenholz', 'Lindenholz', 'Tannenholz'], ok: 1 },
        { q: 'Was schnitzen sie zuerst?', opts: ['einen Löffel', 'einen Vogel', 'einen Stern'], ok: 0 }] },
    { lvl: 2, from: 'Die Försterin',
      text: 'Hallo {name}! Gestern habe ich einen Fuchs gesehen. Er lief über die Lichtung zum Weiher. Seine Spur ist noch im Schnee. Willst du sie dir ansehen?',
      qs: [{ q: 'Was hat die Försterin gesehen?', opts: ['einen Hasen', 'einen Fuchs', 'ein Reh'], ok: 1 },
        { q: 'Wohin lief er?', opts: ['zum Weiher', 'zur Hütte', 'ins Dorf'], ok: 0 }] },
    { lvl: 2, from: 'Die Nachbarskinder',
      text: 'Hallo {name}! Morgen bauen wir am Hang einen Schneemann. Wir haben schon eine Möhre für die Nase. Bring einen Schal mit, damit er nicht friert!',
      qs: [{ q: 'Was wollen die Kinder bauen?', opts: ['eine Hütte', 'einen Schneemann', 'einen Schlitten'], ok: 1 },
        { q: 'Was soll {name} mitbringen?', opts: ['eine Möhre', 'einen Schal', 'einen Hut'], ok: 1 }] },
    { lvl: 2, from: 'Die Bäckerin',
      text: 'Hallo {name}! In der Backstube ist es schön warm. Heute backen wir Pfefferkuchen. Hilfst du mir beim Ausstechen? Wir machen Sterne und Herzen.',
      qs: [{ q: 'Was backt die Bäckerin?', opts: ['Brezeln', 'Brot', 'Pfefferkuchen'], ok: 2 },
        { q: 'Welche Formen stechen sie aus?', opts: ['Sterne und Herzen', 'Monde und Sonnen', 'Bäume und Häuser'], ok: 0 }] },
    { lvl: 3, from: 'Die Spinnerin',
      text: 'Hallo {name}! Weißt du, wie lange die Menschen schon spinnen? Schon seit vielen tausend Jahren! Früher hatte man nur eine Handspindel. Das Spinnrad kam erst viel später. Heute Abend zeige ich dir beides. Komm, wenn die Uhr sieben schlägt.',
      qs: [{ q: 'Was hatte man früher zum Spinnen?', opts: ['ein Spinnrad', 'eine Handspindel', 'eine Nähmaschine'], ok: 1 },
        { q: 'Wann soll {name} kommen?', opts: ['um fünf Uhr', 'um sechs Uhr', 'um sieben Uhr'], ok: 2 },
        { q: 'Seit wann spinnen die Menschen?', opts: ['seit vielen tausend Jahren', 'seit zehn Jahren', 'seit gestern'], ok: 0 }] },
    { lvl: 3, from: 'Der Großvater',
      text: 'Hallo {name}! Der Holzvogel ist fast fertig. Nur der Schwanz ist noch zu dick. Morgen schleifen wir ihn mit Sandpapier glatt. Danach reiben wir ihn mit Bienenwachs ein. Dann glänzt er schön und bleibt lange heil.',
      qs: [{ q: 'Was ist am Holzvogel noch zu dick?', opts: ['der Kopf', 'der Schwanz', 'der Schnabel'], ok: 1 },
        { q: 'Womit reiben sie den Vogel ein?', opts: ['mit Bienenwachs', 'mit Butter', 'mit Wasser'], ok: 0 }] },
    { lvl: 3, from: 'Die Försterin',
      text: 'Hallo {name}! Bald ist der Winter vorbei. Die Tage werden schon länger, und am Morgen singen die Meisen. Ich putze jetzt das Futterhaus. Hilfst du mir am Samstag? Danach trinken wir Tee in meiner Hütte.',
      qs: [{ q: 'Woran merkt man, dass der Winter bald vorbei ist?', opts: ['Die Tage werden länger.', 'Es schneit mehr.', 'Die Nächte werden länger.'], ok: 0 },
        { q: 'Wann soll {name} helfen?', opts: ['am Freitag', 'am Samstag', 'am Sonntag'], ok: 1 },
        { q: 'Was machen sie danach?', opts: ['Sie fahren Schlitten.', 'Sie trinken Tee.', 'Sie backen Brot.'], ok: 1 }] },
    { lvl: 3, from: 'Die Weberin aus dem Tal',
      text: 'Hallo {name}! Danke für das Garn aus der Spinnstube. Ich webe daraus einen Schal. Er wird blau mit weißen Streifen, wie der Himmel im Winter. Wenn er fertig ist, bringe ich ihn dir.',
      qs: [{ q: 'Was webt die Weberin aus dem Garn?', opts: ['eine Decke', 'einen Schal', 'eine Mütze'], ok: 1 },
        { q: 'Welche Farben hat der Schal?', opts: ['rot und gelb', 'grün und braun', 'blau und weiß'], ok: 2 }] }
  ]);

  /* ==================== Sternenweg: vers, reim, echo ==================== */
  put('vers', 'wi_sternweg', [
    { lvl: 1, lines: ['Ein Stern so klar', 'im neuen _.'], ok: 'Jahr', no: ['Licht', 'Tag'] },
    { lvl: 1, lines: ['Es schneit, es schneit,', 'der Weg ist _.'], ok: 'weit', no: ['lang', 'kurz'] },
    { lvl: 1, lines: ['Die Nacht ist kalt,', 'still ist der _.'], ok: 'Wald', no: ['Baum', 'Berg'] },
    { lvl: 1, lines: ['Ich trag den Stern', 'von nah und _.'], ok: 'fern', no: ['weit', 'dort'] },
    { lvl: 1, lines: ['Das Licht ist klein,', 'es leuchtet _.'], ok: 'fein', no: ['hell', 'warm'] },
    { lvl: 1, lines: ['Der Schnee ist weiß,', 'ich geh ganz _.'], ok: 'leis', no: ['still', 'sacht'] },
    { lvl: 1, lines: ['Wir singen hell', 'und laufen _.'], ok: 'schnell', no: ['weit', 'fort'] },
    { lvl: 1, lines: ['Am Himmel blinkt', 'ein Stern und _.'], ok: 'winkt', no: ['lacht', 'glänzt'] },
    { lvl: 1, lines: ['Die Eule wacht', 'in dunkler _.'], ok: 'Nacht', no: ['Ruh', 'Welt'] },
    { lvl: 2, lines: ['Drei Kinder ziehen durch den Schnee,', 'sie tragen einen Stern.', 'Sie singen, und ich steh und seh', 'und hör sie singen _.'], ok: 'gern', no: ['laut', 'schön'] },
    { lvl: 2, lines: ['Die Sterne funkeln in der Nacht,', 'der Mond steht still und klar.', 'Wer hat die Lichter angemacht', 'so hell und _?'], ok: 'wunderbar', no: ['wunderschön', 'ganz hell'] },
    { lvl: 2, lines: ['Mein Atem ist ein Wölkchen,', 'es steigt zum Himmel auf.', 'Es fliegt zu einem Sternchen', 'und setzt sich oben _.'], ok: 'drauf', no: ['hin', 'an'] },
    { lvl: 2, lines: ['Der Schnee knirscht unter meinen Schuhn,', 'die Luft ist kalt und rein.', 'Bald darf ich in der Stube ruhn', 'beim warmen _.'], ok: 'Kerzenschein', no: ['Ofenrohr', 'Kachelofen'] },
    { lvl: 2, lines: ['Ein Stern zieht über Feld und Haus,', 'er zeigt uns still den Weg.', 'Wir gehen mit und gehen hinaus', 'auf einen schmalen _.'], ok: 'Steg', no: ['Pfad', 'Platz'] },
    { lvl: 2, lines: ['Die Glocke klingt durch Eis und Schnee,', 'bim bam, so hell und rein.', 'Sie klingt bis an den stillen See', 'und in das Haus _.'], ok: 'hinein', no: ['herum', 'vorbei'] },
    { lvl: 2, lines: ['Wir klopfen leise an die Tür', 'und bringen einen Stern.', 'Wir singen unser Lied dafür,', 'wir kommen von so _.'], ok: 'fern', no: ['weit', 'nah'] },
    { lvl: 2, lines: ['Im Winter ist die Nacht so lang,', 'der Tag ist kurz und klein.', 'Doch hör nur, wie mit hellem Klang', 'die Kinder singen _.'], ok: 'fein', no: ['laut', 'froh'] },
    { lvl: 2, lines: ['Die Krone ist aus Goldpapier,', 'sie glänzt im Kerzenlicht.', 'So stehen wir vor deiner Tür', 'und sagen ein _.'], ok: 'Gedicht', no: ['Lied', 'Wort'] },
    { lvl: 3, lines: ['Hoch über dem Dorf in der Winternacht', 'halten die Sterne still ihre _.', 'Sie funkeln und blinken bis morgens um vier,', 'dann schlafen sie ein, genau so wie wir.'], ok: 'Wacht', no: ['Ruh', 'Bahn'] },
    { lvl: 3, lines: ['Die Sternsinger gehen von Haus zu Haus,', 'es ist der sechste Januar.', 'Sie singen hell zum Fenster hinaus', 'und wünschen ein gutes _.'], ok: 'Jahr', no: ['Fest', 'Glück'] },
    { lvl: 3, lines: ['Wenn alle Fenster dunkel sind', 'und still das Dorf schon ruht,', 'dann flüstert draußen leis der Wind:', '„Schlaf ein, und schlafe _.“'], ok: 'gut', no: ['fest', 'tief'] },
    { lvl: 3, lines: ['Ich zähle die Sterne, eins, zwei und drei,', 'da fliegt eine Sternschnuppe leise _.', 'Ich wünsche mir still etwas Schönes dazu', 'und mache ganz langsam die Augen dann zu.'], ok: 'vorbei', no: ['davon', 'hinab'] },
    { lvl: 3, lines: ['Kalt ist die Nacht und klar die Luft,', 'die Tannen stehen stumm.', 'Im Dorf, da liegt ein Plätzchenduft', 'und weht um alles _.'], ok: 'herum', no: ['vorbei', 'hinaus'] },
    { lvl: 3, lines: ['Mit Laternen ziehn wir durch den Schnee,', 'das Licht wiegt hin und her.', 'Und wenn ich in den Himmel seh,', 'dann leuchtet er noch _.'], ok: 'mehr', no: ['heller', 'viel'] },
    { lvl: 3, lines: ['Ein Stern ist mehr als nur ein Licht,', 'er ist ein Gruß von weit.', 'Er sagt: Ich seh dich, vergiss es nicht,', 'auch in der dunklen _.'], ok: 'Zeit', no: ['Nacht', 'Welt'] },
    { lvl: 3, lines: ['Die Kinder tragen still den Stern', 'durch Gassen, schmal und alt.', 'Sie kommen nah, sie gehen fern,', 'ihr Lied im Dunkeln _.'], ok: 'hallt', no: ['klingt', 'tönt'] },
    { lvl: 3, lines: ['Wenn draußen Frost die Fenster malt', 'und alles schläft im Schnee,', 'dann sitz ich da, und still erstrahlt', 'ein Stern hoch überm _.'], ok: 'See', no: ['Wald', 'Dorf'] }
  ]);

  put('reim', 'wi_sternweg', [
    { lvl: 1, words: ['Stern', 'gern', 'fern', 'Mond'], odd: 3, rime: 'ern' },
    { lvl: 1, words: ['Nacht', 'lacht', 'Macht', 'Tag'], odd: 3, rime: 'acht' },
    { lvl: 1, words: ['Licht', 'nicht', 'dicht', 'Lampe'], odd: 3, rime: 'icht' },
    { lvl: 1, words: ['Schnee', 'See', 'Fee', 'Eis'], odd: 3, rime: 'ee' },
    { lvl: 1, words: ['Eis', 'Reis', 'Kreis', 'Schnee'], odd: 3, rime: 'eis' },
    { lvl: 1, words: ['Wind', 'Kind', 'blind', 'Sturm'], odd: 3, rime: 'ind' },
    { lvl: 1, words: ['Tür', 'für', 'Kür', 'Tor'], odd: 3, rime: 'ür' },
    { lvl: 1, words: ['kalt', 'alt', 'halt', 'warm'], odd: 3, rime: 'alt' },
    { lvl: 1, words: ['Rauch', 'Bauch', 'auch', 'Feuer'], odd: 3, rime: 'auch' },
    { lvl: 2, words: ['Sterne', 'Ferne', 'Kerne', 'Monde'], odd: 3, rime: 'erne' },
    { lvl: 2, words: ['Krone', 'Zi|tro|ne', 'Melone', 'König'], odd: 3, rime: 'one' },
    { lvl: 2, words: ['Schlitten', 'bitten', 'geritten', 'Kufen'], odd: 3, rime: 'itten' },
    { lvl: 2, words: ['Flocke', 'Socke', 'Glocke', 'Mütze'], odd: 3, rime: 'ocke' },
    { lvl: 2, words: ['singen', 'klingen', 'springen', 'tanzen'], odd: 3, rime: 'ingen' },
    { lvl: 2, words: ['Mütze', 'Pfütze', 'Stütze', 'Mantel'], odd: 3, rime: 'ütze' },
    { lvl: 2, words: ['Feuer', 'teuer', 'neuer', 'Kohle'], odd: 3, rime: 'euer' },
    { lvl: 2, words: ['Eule', 'Keule', 'Beule', 'Uhu'], odd: 3, rime: 'eule' },
    { lvl: 2, words: ['Pfoten', 'Boten', 'Noten', 'Krallen'], odd: 3, rime: 'oten' },
    { lvl: 3, words: ['Kinder', 'Rinder', 'Winter', 'ge|schwin|der'], odd: 2, rime: 'inder' },
    { lvl: 3, words: ['Eiszapfen', 'stapfen', 'zapfen', 'Zipfel'], odd: 3, rime: 'apfen' },
    { lvl: 3, words: ['frieren', 'spazieren', 'verlieren', 'fliegen'], odd: 3, rime: 'ieren' },
    { lvl: 3, words: ['Schneeflocke', 'Wollsocke', 'Glocke', 'Schnecke'], odd: 3, rime: 'ocke' },
    { lvl: 3, words: ['heller', 'Keller', 'Teller', 'Halle'], odd: 3, rime: 'eller' },
    { lvl: 3, words: ['Stube', 'Grube', 'Bube', 'Stufe'], odd: 3, rime: 'ube' },
    { lvl: 3, words: ['funkeln', 'dunkeln', 'munkeln', 'Fackeln'], odd: 3, rime: 'unkeln' },
    { lvl: 3, words: ['Spindel', 'Windel', 'Schwindel', 'Spiegel'], odd: 3, rime: 'indel' }
  ]);

  // Lese-Echo: eigene Stimmungsbilder des Winters
  put('echo', 'wi_sternweg', [
    { lvl: 1, title: 'Der Sternenweg', text: 'Es ist Nacht. Der Weg ist weiß. Oben stehen die Sterne. Ich gehe ganz leise.' },
    { lvl: 1, title: 'Mein Atem', text: 'Es ist kalt. Ich hauche in die Luft. Mein Atem ist eine kleine Wolke. Sie fliegt fort.' },
    { lvl: 1, title: 'Der Mond', text: 'Der Mond ist rund und hell. Er schaut auf das Dorf. Alle Häuser schlafen.' },
    { lvl: 1, title: 'Die Laterne', text: 'Ich trage eine Laterne. Ihr Licht ist gelb und warm. Es tanzt auf dem Schnee.' },
    { lvl: 2, title: 'Die Sternsinger', text: 'Drei Kinder kommen durch den Schnee. Sie tragen einen goldenen Stern. Vor jeder Tür singen sie ein Lied.' },
    { lvl: 2, title: 'Winternacht', text: 'Die Tannen stehen still im Schnee. Kein Vogel singt, kein Wind weht. Nur die Sterne funkeln, so klar wie Eis.' },
    { lvl: 2, title: 'Die Fenster', text: 'In jedem Fenster brennt ein Licht. Das Dorf sieht aus wie ein kleiner Sternenhimmel. Ich bleibe stehen und schaue.' },
    { lvl: 3, title: 'Sterne zählen', text: 'Ich liege auf dem Rücken im Schnee und schaue hinauf. Ein Stern, zwei Sterne, hundert Sterne. Je länger ich schaue, desto mehr werden es. Der Himmel ist tief und weit, und ich bin ganz klein und ganz still.' },
    { lvl: 3, title: 'Der Himmelsjäger', text: 'Im Winter steht ein großes Sternbild am Himmel. Drei helle Sterne bilden eine Reihe, wie ein Gürtel. Man nennt das Sternbild Orion, den Himmelsjäger. Jede Nacht wandert er langsam über den Himmel.' },
    { lvl: 3, title: 'Die stille Zeit', text: 'Draußen wird es früh dunkel, und es ist bitterkalt. Drinnen knistert das Feuer, und jemand erzählt eine Geschichte. Der Winter ist eine stille Zeit. Er lädt uns ein, zusammenzurücken und gut zuzuhören.' }
  ]);

  /* ==================== Eisblumenfenster: wortbild, ieei, schlange ==================== */
  put('wortbild', 'wi_eisblumen', [
    { lvl: 1, w: 'Eis', opts: ['Eis', 'Eiß', 'Ais'], e: '🧊' },
    { lvl: 1, w: 'Schnee', opts: ['Schnee', 'Schne', 'Schnie'], e: '❄️' },
    { lvl: 1, w: 'Mond', opts: ['Mond', 'Mont', 'Mund'], e: '🌙' },
    { lvl: 1, w: 'Stern', opts: ['Stern', 'Sten', 'Strern'], e: '⭐' },
    { lvl: 1, w: 'kalt', opts: ['kalt', 'kald', 'kahlt'], e: '🥶' },
    { lvl: 1, w: 'Frost', opts: ['Frost', 'Fross', 'Forst'], e: '🥶' },
    { lvl: 1, w: 'Schal', opts: ['Schal', 'Schaal', 'Shal'], e: '🧣' },
    { lvl: 1, w: 'Tee', opts: ['Tee', 'Te', 'Teh'], e: '🍵' },
    { lvl: 1, w: 'Hut', opts: ['Hut', 'Hutt', 'Hud'], e: '🎩' },
    { lvl: 2, w: 'Eisblume', opts: ['Eisblume', 'Eisbluhme', 'Eißblume'], e: '❄️' },
    { lvl: 2, w: 'Fenster', opts: ['Fenster', 'Fänster', 'Fensta'] },
    { lvl: 2, w: 'Schneeflocke', opts: ['Schneeflocke', 'Schneeflokke', 'Schnefflocke'], e: '❄️' },
    { lvl: 2, w: 'Handschuh', opts: ['Handschuh', 'Hantschuh', 'Handschu'], e: '🧤' },
    { lvl: 2, w: 'Mütze', opts: ['Mütze', 'Mütse', 'Müze'], e: '🧢' },
    { lvl: 2, w: 'Eiszapfen', opts: ['Eiszapfen', 'Eiszabfen', 'Eisszapfen'], e: '🧊' },
    { lvl: 2, w: 'Winter', opts: ['Winter', 'Winda', 'Wintor'], e: '⛄' },
    { lvl: 2, w: 'Atem', opts: ['Atem', 'Ahtem', 'Athem'], e: '🌬️' },
    { lvl: 3, w: 'Schneegestöber', opts: ['Schneegestöber', 'Schneegestober', 'Schneegestöhber'], e: '🌨️' },
    { lvl: 3, w: 'Raureif', opts: ['Raureif', 'Rauhreif', 'Raureiff'], e: '❄️' },
    { lvl: 3, w: 'Fensterscheibe', opts: ['Fensterscheibe', 'Fensterschiebe', 'Fensterscheiwe'] },
    { lvl: 3, w: 'Frühstück', opts: ['Frühstück', 'Frühstük', 'Früstück'], e: '☕' },
    { lvl: 3, w: 'Kristall', opts: ['Kristall', 'Kristal', 'Christall'], e: '💎' },
    { lvl: 3, w: 'glitzern', opts: ['glitzern', 'glizern', 'glitsern'], e: '✨' },
    { lvl: 3, w: 'Wollsocken', opts: ['Wollsocken', 'Wolsocken', 'Wollsoken'], e: '🧦' },
    { lvl: 3, w: 'Thermometer', opts: ['Thermometer', 'Termometer', 'Thermomether'], e: '🌡️' }
  ]);

  // ie oder ei (jedes Wort hat genau eins von beiden)
  put('ieei', 'wi_eisblumen', [
    { lvl: 1, w: 'fein' },
    { lvl: 1, w: 'Lieder' },
    { lvl: 1, w: 'Seide' },
    { lvl: 1, w: 'Zeile' },
    { lvl: 1, w: 'Geige' },
    { lvl: 1, w: 'Kies' },
    { lvl: 1, w: 'Tiere' },
    { lvl: 1, w: 'piep' },
    { lvl: 1, w: 'Dieb' },
    { lvl: 2, w: 'Eis|bär' },
    { lvl: 2, w: 'Eis|zap|fen' },
    { lvl: 2, w: 'Klei|ber' },
    { lvl: 2, w: 'Strei|fen' },
    { lvl: 2, w: 'Fie|ber' },
    { lvl: 2, w: 'Ge|fie|der' },
    { lvl: 2, w: 'Pa|pier' },
    { lvl: 2, w: 'Zwie|back' },
    { lvl: 3, w: 'glei|ten' },
    { lvl: 3, w: 'schwei|gen' },
    { lvl: 3, w: 'Drei|kö|nig' },
    { lvl: 3, w: 'Ker|zen|schein' },
    { lvl: 3, w: 'Tief|schnee' },
    { lvl: 3, w: 'ge|frie|ren' },
    { lvl: 3, w: 'spa|zie|ren' },
    { lvl: 3, w: 'Bie|nen|wachs' }
  ]);

  put('schlange', 'wi_eisblumen', [
    { lvl: 1, s: 'Das Eis ist kalt.' },
    { lvl: 1, s: 'Am Fenster ist Frost.' },
    { lvl: 1, s: 'Ich sehe Eisblumen.' },
    { lvl: 1, s: 'Der Tee ist heiß.' },
    { lvl: 1, s: 'Es schneit leise.' },
    { lvl: 1, s: 'Ich male mit dem Finger.' },
    { lvl: 2, s: 'Die Scheibe ist ganz weiß.' },
    { lvl: 2, s: 'Ich hauche an das Fenster.' },
    { lvl: 2, s: 'Draußen sitzt ein Rotkehlchen.' },
    { lvl: 2, s: 'Jede Eisblume ist anders.' },
    { lvl: 2, s: 'Wir trinken warmen Kakao.' },
    { lvl: 3, s: 'Über Nacht hat der Frost Blumen gemalt.' },
    { lvl: 3, s: 'Mein Finger malt ein Guckloch in das Eis.' },
    { lvl: 3, s: 'Die Sonne lässt die Eisblumen langsam schmelzen.' },
    { lvl: 3, s: 'Am Morgen glitzert das Fenster wie Silber.' },
    { lvl: 3, s: 'Keine Eisblume sieht genauso aus wie die andere.' }
  ]);

  /* ==================== Lichtgarten: malen, folge, silben ==================== */
  put('malen', 'wi_lichtgarten', [
    { lvl: 1, steps: [{ s: 'Mal die Kerze gelb.', obj: 'kerze', color: 'gelb' }] },
    { lvl: 1, steps: [{ s: 'Mal die Wintersonne orange.', obj: 'sonne', color: 'orange' }] },
    { lvl: 1, steps: [{ s: 'Mal das Herz rot.', obj: 'herz', color: 'rot' }] },
    { lvl: 1, steps: [{ s: 'Mal die Blume rosa.', obj: 'blume', color: 'rosa' }] },
    { lvl: 1, steps: [{ s: 'Mal den kleinen Vogel braun.', obj: 'vogel', color: 'braun' }] },
    { lvl: 1, steps: [{ s: 'Mal den Stern gelb.', obj: 'stern', color: 'gelb' }] },
    { lvl: 2, steps: [{ s: 'Die Kerze ist aus Bienenwachs. Mal sie gelb.', obj: 'kerze', color: 'gelb' }, { s: 'Mal das Tuch blau.', obj: 'tuch', color: 'blau' }] },
    { lvl: 2, steps: [{ s: 'Der Krokus blüht. Mal die Blume lila.', obj: 'blume', color: 'lila' }, { s: 'Mal die warme Sonne gelb.', obj: 'sonne', color: 'gelb' }] },
    { lvl: 2, steps: [{ s: 'Das Rotkehlchen hat eine orange Brust. Mal den Vogel orange.', obj: 'vogel', color: 'orange' }, { s: 'Mal den Baum braun.', obj: 'baum', color: 'braun' }] },
    { lvl: 2, steps: [{ s: 'Mal den Bratapfel rot.', obj: 'apfel', color: 'rot' }, { s: 'Mal die Winterbirne grün.', obj: 'birne', color: 'gruen' }] },
    { lvl: 2, steps: [{ s: 'Mal das kleine Haus rot.', obj: 'haus', color: 'rot' }, { s: 'Mal den vollen Mond gelb.', obj: 'mond', color: 'gelb' }] },
    { lvl: 3, steps: [{ s: 'Der Zitronenfalter fliegt schon. Er ist gelb wie eine Zitrone. Mal den Schmetterling.', obj: 'schmetterling', color: 'gelb' }, { s: 'Mal die Blume unter ihm lila.', obj: 'blume', color: 'lila' }] },
    { lvl: 3, steps: [{ s: 'Im Fenster steht eine Kerze aus Bienenwachs. Mal sie gelb.', obj: 'kerze', color: 'gelb' }, { s: 'Daneben liegt ein rotes Herz aus Papier. Mal es an.', obj: 'herz', color: 'rot' }, { s: 'Mal zuletzt den Stern orange.', obj: 'stern', color: 'orange' }] },
    { lvl: 3, steps: [{ s: 'Am Abend ist es schon länger hell. Mal die Sonne orange.', obj: 'sonne', color: 'orange' }, { s: 'Das Haus hat ein braunes Dach. Mal das Haus braun.', obj: 'haus', color: 'braun' }] },
    { lvl: 3, steps: [{ s: 'Die Knospen am Baum werden dick. Mal den Baum braun.', obj: 'baum', color: 'braun' }, { s: 'Ein erstes Blatt schaut schon heraus. Mal es grün.', obj: 'blatt', color: 'gruen' }, { s: 'Im Baum sitzt eine Blaumeise. Mal den Vogel blau.', obj: 'vogel', color: 'blau' }] },
    { lvl: 3, steps: [{ s: 'Auf dem Tisch liegt ein Tuch. Mal es nicht rot, sondern blau.', obj: 'tuch', color: 'blau' }, { s: 'Mal den Apfel auf dem Tuch rot.', obj: 'apfel', color: 'rot' }] }
  ]);

  // steps in der richtigen Reihenfolge
  put('folge', 'wi_lichtgarten', [
    { lvl: 1, steps: ['Ich nehme den Docht.', 'Ich tauche ihn ins Wachs.', 'Die Kerze wird dicker.'] },
    { lvl: 1, steps: ['Der Schnee taut weg.', 'Die Erde wird feucht.', 'Ein Schneeglöckchen wächst.'] },
    { lvl: 1, steps: ['Es wird Abend.', 'Wir zünden die Kerze an.', 'Die Stube wird hell.'] },
    { lvl: 1, steps: ['Mittags scheint die Sonne.', 'Der Eiszapfen tropft.', 'Bald ist er weg.'] },
    { lvl: 1, steps: ['Ich ziehe die Stiefel an.', 'Ich gehe in den Garten.', 'Ich suche Schneeglöckchen.'] },
    { lvl: 1, steps: ['Die Amsel wacht auf.', 'Sie fliegt auf das Dach.', 'Dort singt sie ein Lied.'] },
    { lvl: 1, steps: ['Das Wachs wird warm.', 'Es wird weich.', 'Dann ist es flüssig.'] },
    { lvl: 1, steps: ['Die Knospe ist zu.', 'Die Knospe wird dick.', 'Die Knospe geht auf.'] },
    { lvl: 2, steps: ['Zuerst wird das Bienenwachs im Wasserbad warm.', 'Dann tauchen wir den Docht hinein.', 'Wir lassen das Wachs abkühlen.', 'Danach tauchen wir den Docht wieder ein.'] },
    { lvl: 2, steps: ['Im Dezember sind die Tage sehr kurz.', 'Um den einundzwanzigsten Dezember ist die längste Nacht.', 'Danach werden die Tage wieder länger.', 'An Lichtmess merkt man schon das neue Licht.'] },
    { lvl: 2, steps: ['Im Herbst kommt die Zwiebel in die Erde.', 'Im Winter ruht sie unter dem Schnee.', 'Im Februar schiebt sich ein grüner Spross heraus.', 'Dann öffnet sich die weiße Blüte.'] },
    { lvl: 2, steps: ['Früh am Morgen ist es noch dunkel.', 'Dann färbt sich der Himmel rosa.', 'Langsam geht die Sonne auf.', 'Der Raureif glitzert im Licht.'] },
    { lvl: 2, steps: ['Wir nehmen eine Platte aus Bienenwachs.', 'Wir legen den Docht an den Rand.', 'Wir rollen die Platte fest auf.', 'Fertig ist die Kerze.'] },
    { lvl: 2, steps: ['Es taut.', 'Das Wasser tropft vom Dach.', 'Auf dem Weg entstehen Pfützen.', 'Am Abend friert alles wieder zu.'] },
    { lvl: 2, steps: ['Die Kerze brennt hell.', 'Das Wachs wird flüssig.', 'Die Kerze wird kürzer.', 'Am Ende bleibt ein kleiner Rest übrig.'] },
    { lvl: 3, steps: ['Die Bienen bauen ihre Waben aus Wachs.', 'Im Sommer erntet die Imkerin den Honig.', 'Das übrige Wachs schmilzt sie und macht es sauber.', 'Im Winter ziehen wir daraus Kerzen.', 'An Lichtmess stehen die neuen Kerzen im Fenster.'] },
    { lvl: 3, steps: ['Der Tag beginnt, und die Kohlmeise ruft zizibä.', 'Am Mittag scheint die Sonne warm auf den Schnee.', 'Am Nachmittag tropft es von allen Ästen.', 'Am Abend wird es kalt, und die Tropfen werden zu Eis.'] },
    { lvl: 3, steps: ['Die Försterin schneidet einen Zweig vom Kirschbaum.', 'Sie stellt ihn in eine Vase mit Wasser.', 'In der warmen Stube werden die Knospen dick.', 'Nach ein paar Wochen blüht der Zweig.'] },
    { lvl: 3, steps: ['{name} findet im Garten einen grünen Spross.', 'Jeden Tag schaut {name} nach ihm.', 'Bald hängt eine kleine weiße Knospe daran.', 'Eines Morgens hat sich das Schneeglöckchen geöffnet.'] },
    { lvl: 3, steps: ['Erst ist der Weiher ganz zugefroren.', 'Dann wird das Eis am Rand dunkel und weich.', 'In der Mitte bilden sich Risse.', 'Zuletzt schwimmen nur noch kleine Eisschollen auf dem Wasser.'] },
    { lvl: 3, steps: ['Der Großvater wärmt das Wachs im Wasserbad.', '{name} taucht den Docht hinein und zieht ihn wieder heraus.', 'Das Wachs am Docht wird kalt und fest.', 'Nach vielen Runden ist die Kerze dick und rund.'] },
    { lvl: 3, steps: ['Im Dezember fiel der erste Schnee.', 'Im Januar wuchsen Eisblumen am Fenster.', 'An Lichtmess stellten wir neue Kerzen auf.', 'Jetzt blüht das erste Schneeglöckchen.'] }
  ]);

  put('silben', 'wi_lichtgarten', [
    { lvl: 1, w: 'Ker|ze', e: '🕯️' },
    { lvl: 1, w: 'Knos|pe', e: '🌱' },
    { lvl: 1, w: 'Son|ne', e: '☀️' },
    { lvl: 1, w: 'Am|sel', e: '🐦' },
    { lvl: 1, w: 'Gar|ten', e: '🏡' },
    { lvl: 1, w: 'Ho|nig', e: '🍯' },
    { lvl: 1, w: 'Lich|ter', e: '🕯️' },
    { lvl: 1, w: 'Mei|se', e: '🐦' },
    { lvl: 1, w: 'Wa|ben', e: '🐝' },
    { lvl: 2, w: 'Schnee|glöck|chen' },
    { lvl: 2, w: 'Kro|kus' },
    { lvl: 2, w: 'Bie|nen|wachs', e: '🐝' },
    { lvl: 2, w: 'Licht|mess', e: '🕯️' },
    { lvl: 2, w: 'Win|ter|ling', e: '🌼' },
    { lvl: 2, w: 'Ker|zen|licht', e: '🕯️' },
    { lvl: 2, w: 'Vo|gel|nest', e: '🐦' },
    { lvl: 2, w: 'Ta|ge|licht', e: '☀️' },
    { lvl: 2, w: 'Kohl|mei|se', e: '🐦' },
    { lvl: 3, w: 'Ker|zen|zie|hen', e: '🕯️', decoy: 'zei' },
    { lvl: 3, w: 'Früh|lings|bo|te', e: '🌼', decoy: 'ba' },
    { lvl: 3, w: 'Zi|tro|nen|fal|ter', e: '🦋', decoy: 'tra' },
    { lvl: 3, w: 'Ha|sel|kätz|chen', decoy: 'ket' },
    { lvl: 3, w: 'Bie|nen|stock', e: '🐝', decoy: 'bei' },
    { lvl: 3, w: 'Fens|ter|bank', decoy: 'fins' },
    { lvl: 3, w: 'Fe|bru|ar', e: '📅', decoy: 'bro' },
    { lvl: 3, w: 'Son|nen|strah|len', e: '☀️', decoy: 'stroh' },
    { lvl: 3, w: 'Vo|gel|stim|men', e: '🐦', decoy: 'stum' }
  ]);
})(window.L = window.L || {});
