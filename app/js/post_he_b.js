/* Lieschen – Tagespost: Herbst, Wochen 8–13 und die zwei Zwischentage. Format: docs/TAGESPOST.md */
(function (L) {
  'use strict';
  var P = L.post = L.post || {};
  P.wochen = P.wochen || {};
  P.zwischen = P.zwischen || {};

  /* ---- Woche 8: Kastanien und Eicheln ---- */
  P.wochen.wk_he08 = {
    serie: 'Die blaue Feder',
    tage: [
      {
        marke: '🌰',
        brief: {
          von: 'jakob',
          text: 'Heute habe ich meinen kleinen Handbohrer geölt. Vor meiner Tür liegt ein Berg Kastanien. Ich bohre Löcher hinein und stecke Hölzchen als Beine dran. So wird aus einer Kastanie ein Pferd oder ein Igel. Mein Igel hat schon zwanzig Stacheln. Er steht auf der Werkbank und schaut mir zu.',
          frage: 'Was würdest du aus Kastanien basteln?',
          wahl: ['Ich würde ein Pferd basteln.', 'Ich bastle am liebsten einen Igel.', 'Ich würde eine lange Kette machen.'],
          start: 'Aus Kastanien bastle ich',
          woerter: ['Pferd', 'Igel', 'Kette', 'Männchen', 'Schnecke', 'Beine']
        },
        kapitel: {
          titel: 'Ein Fund unter der Eiche',
          text: 'Der Wind hat in der Nacht an der alten Eiche gerüttelt. Nun liegt das Gras voller Eicheln. Till sammelt sie in seinen Korb, denn er will daraus etwas basteln. {name} sucht neben ihm im bunten Laub. Auf einmal bleibt {name} ganz still stehen. Zwischen zwei Wurzeln liegt eine kleine Feder. Sie ist blau wie der Himmel und hat feine schwarze Streifen. Till dreht sie im Licht, und sie schimmert. „So eine Feder habe ich noch nie gesehen“, sagt er leise. „Welcher Vogel hat sie wohl verloren?“',
          frage: { q: 'Was liegt zwischen den Wurzeln?', opts: ['ein goldener Ring', 'eine blaue Feder', 'ein Vogelnest'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Eichel', 'Feder', 'Korb', 'blau'], satz: 'Die Feder schimmert blau.' }
      },
      {
        marke: '🐔',
        brief: {
          von: 'rosa',
          text: 'Ich habe heute bunte Blätter vom Ahorn gesammelt. In der Werkstatt drücke ich sie in den weichen Ton. Dann ziehe ich sie vorsichtig wieder ab. Im Ton bleibt jede feine Ader zurück. So trägt meine Schale für immer ein Herbstblatt. Nach dem Brennen bekommt sie eine braune Glasur.',
          frage: 'Welche Blätter findest du im Herbst am schönsten?',
          wahl: ['Ich mag die roten Blätter am liebsten.', 'Am schönsten sind die gelben Blätter.', 'Ich mag große Blätter vom Ahorn.'],
          start: 'Am schönsten finde ich',
          woerter: ['Blätter', 'rot', 'gelb', 'Ahorn', 'Kastanie', 'bunt']
        },
        kapitel: {
          titel: 'Wer kennt die Feder?',
          text: 'Till steckt die Feder an seine Mütze. Dann geht er mit {name} durchs Dorf und fragt herum. Bäuerin Hanne streut gerade Körner für ihre Hühner. „Von meinen Hennen ist die nicht“, sagt sie. „Die sind braun und weiß.“ Am Brunnen kommt Postbote Emil mit seiner Tasche vorbei. Er kennt jeden Weg und jedes Haus. Die Feder schaut er lange an. „So ein Blau kenne ich nur vom Himmel“, sagt er und lacht. „Fragt Opa Jakob. Der kennt den Wald besser als ich.“',
          frage: { q: 'Welche Farben haben Hannes Hennen?', opts: ['schwarz und grau', 'rot und gelb', 'braun und weiß'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'rosa', anlass: 'Töpferin Rosa braucht zwei Schilder für ihre Werkstatt.', texte: ['Schalen mit Blättern', 'Frisch gebrannt'] }
      },
      {
        marke: '🌳',
        brief: {
          von: 'hanne',
          text: 'Meine Hühner lieben den Herbst. Sie scharren den ganzen Tag im bunten Laub. Darunter finden sie Käfer und kleine Würmer. Die braune Henne Berta scharrt am eifrigsten von allen. Am Abend hat sie Blätter auf dem Rücken. Dann sieht sie aus wie ein wandernder Laubhaufen.',
          frage: 'Was machst du gern im Herbstlaub?',
          wahl: ['Ich raschle gern mit den Füßen.', 'Ich springe gern in einen Laubhaufen.', 'Ich sammle die schönsten Blätter.'],
          start: 'Im Herbstlaub kann ich',
          woerter: ['rascheln', 'springen', 'sammeln', 'werfen', 'Blätter', 'Haufen']
        },
        kapitel: {
          titel: 'Kleine Bäume auf der Wiese',
          text: 'Der Weg zu Opa Jakob führt über die große Wiese. Mitten im Gras bleibt {name} stehen und schnuppert. Dort wächst ein winziger Baum, nicht höher als ein Finger. Er hat nur vier Blätter, und sie sind am Rand gewellt. „Das ist eine kleine Eiche“, staunt Till. Ein paar Schritte weiter steht noch eine, und dahinter eine dritte. Till schaut sich um. Die alte Eiche steht weit weg am Hang. „Eicheln können doch nicht laufen“, sagt er. „Wer hat sie nur hierher getragen?“',
          frage: { q: 'Wo steht die alte Eiche?', opts: ['am Hang', 'am Brunnen', 'im Garten'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Acht eifrige Eichhörnchen ernten eilig Eicheln.', 'Kleine Kinder können keine Kastanien knacken.'] }
      },
      {
        marke: '🍵',
        brief: {
          von: 'agathe',
          text: 'Ich habe heute rote Hagebutten gepflückt. Sie leuchten an der Hecke wie kleine Laternen. Zu Hause schneide ich sie auf und trockne sie am Ofen. Jetzt duftet meine ganze Stube nach Herbst. Im Winter koche ich daraus roten Tee. Eine Tasse hebe ich für dich auf.',
          frage: 'Welche Früchte pflückst du gern?',
          wahl: ['Ich pflücke gern Himbeeren.', 'Am liebsten pflücke ich Äpfel.', 'Ich pflücke gern Kirschen vom Baum.'],
          start: 'Ich pflücke gern',
          woerter: ['Himbeeren', 'Äpfel', 'Kirschen', 'Erdbeeren', 'Pflaumen', 'Birnen']
        },
        kapitel: {
          titel: 'Opa Jakob schmunzelt',
          text: 'Opa Jakob sitzt vor seiner Werkstatt und schnitzt. Till legt die blaue Feder auf die Bank. Dann erzählt er von den kleinen Eichen mitten auf der Wiese. Opa Jakob hört zu und schmunzelt. „Zwei Rätsel habt ihr da“, sagt er. „Aber es gibt nur eine Antwort.“ Till und {name} schauen ihn neugierig an. „Ich verrate sie nicht“, sagt Opa Jakob. „Ihr sollt sie selbst sehen. Kommt morgen ganz früh zu mir. Dann gehen wir zusammen zur Bank am Waldrand und warten.“',
          frage: { q: 'Wohin wollen sie morgen zusammen gehen?', opts: ['zur Mühle', 'zum Backhaus', 'zur Bank am Waldrand'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'jakob', botschaft: 'KOMM MORGEN FRÜH' }
      },
      {
        marke: '🐦',
        brief: {
          von: 'till',
          text: 'Ich habe mir einen Kreisel gebastelt. Dazu braucht man eine dicke Eichel und ein spitzes Hölzchen. Opa Jakob hat mir das Loch gebohrt. Mein Kreisel tanzt über den ganzen Küchentisch. Manchmal fällt er herunter und rollt unter den Schrank. Dann hole ich ihn mit dem Besen wieder hervor.',
          frage: 'Womit spielst du gern?',
          wahl: ['Ich spiele gern mit meinen Bauklötzen.', 'Am liebsten spiele ich mit meiner Puppe.', 'Ich spiele gern mit Murmeln.'],
          start: 'Ich spiele gern mit',
          woerter: ['Puppe', 'Murmeln', 'Ball', 'Kreisel', 'Seil', 'Tieren']
        },
        kapitel: {
          titel: 'Der Vogel mit den blauen Federn',
          text: 'Früh am Morgen sitzen Till, {name} und Opa Jakob auf der Bank. Das Gras ist nass vom Tau, und keiner spricht. Sie warten lange. Da ruft es laut und rau aus der alten Eiche. Ein Vogel fliegt herab, so groß wie eine Taube. Er ist rötlich braun, und an den Flügeln leuchtet es blau. Er pickt eine Eichel auf und fliegt damit zur Wiese. Dort stößt er sie mit dem Schnabel tief in die Erde. Zuletzt legt er ein Blatt darüber. „Der Eichelhäher“, flüstert Opa Jakob.',
          frage: { q: 'Was legt der Vogel über die Eichel?', opts: ['einen Stein', 'ein Blatt', 'einen Zweig'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Eichelhäher', 'Das Eichhörnchen', 'Opa Jakob', 'Die Maus'],
          tut: ['versteckt eine Eichel', 'schläft', 'sucht einen Schatz', 'tanzt'],
          wo: ['unter der Eiche', 'auf der Wiese', 'im Laub', 'hinter dem Zaun'] }
      },
      {
        marke: '🧶',
        brief: {
          von: 'ida',
          text: 'Heute habe ich Wolle gefärbt. In meinem großen Topf kochen die grünen Schalen von Walnüssen. Das Wasser wird dunkel wie Tee. Die weiße Wolle kommt hinein und wird langsam braun. Nun hängt sie im Garten an der Leine. Daraus webe ich einen Schal in den Farben vom Herbst.',
          frage: 'Welche Farbe magst du am liebsten?',
          wahl: ['Ich mag Rot am liebsten.', 'Meine liebste Farbe ist Blau.', 'Ich mag alle bunten Farben.'],
          start: 'Meine liebste Farbe ist',
          woerter: ['Rot', 'Blau', 'Gelb', 'Grün', 'Braun', 'Lila']
        },
        kapitel: {
          titel: 'Ein Versteck für den Winter',
          text: '„Der Eichelhäher sammelt für den Winter“, erzählt Opa Jakob. „Viele hundert Eicheln versteckt er im Herbst.“ Till staunt. „Und findet er sie alle wieder?“ Opa Jakob nickt. „Die meisten schon, sogar unter dem Schnee. Aber ein paar vergisst er. Die keimen im Frühling und werden kleine Bäume.“ Er zeigt auf die winzigen Eichen im Gras. „So pflanzt der Vogel einen ganzen Wald.“ Till schaut auf die blaue Feder in seiner Hand. Dann greift er in die Tasche. Dort liegt noch eine dicke Eichel. „Ich will auch eine pflanzen“, sagt er.',
          frage: { q: 'Was will Till pflanzen?', opts: ['eine Eichel', 'eine Kastanie', 'eine Nuss'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Wo ist meine Eichel?', rollen: ['Eichhörnchen', 'Eichelhäher'],
          zeilen: [[0, 'Guten Morgen! Hast du meine Eichel gesehen?'], [1, 'Welche denn? Ich habe hundert versteckt.'],
            [0, 'Meine lag hier unter dem Moos.'], [1, 'Dann war es wohl deine. Verzeih mir!'],
            [0, 'Schon gut. Es liegen ja genug herum.'], [1, 'Komm, ich zeige dir die dicksten.'],
            [0, 'Und ich zeige dir meine Haselnüsse.'], [1, 'Abgemacht. Im Winter teilen wir.']] }
      },
      {
        marke: '🌱',
        brief: {
          von: 'emil',
          text: 'In meiner Jackentasche wohnt seit heute eine Kastanie. Sie ist glatt und rund und liegt gut in der Hand. Wenn meine Finger kalt werden, reibe ich sie. Die alten Leute im Dorf sagen, das bringt Glück. Ich weiß nicht, ob das stimmt. Aber mein Weg kommt mir heute kürzer vor.',
          frage: 'Was trägst du gern in deiner Tasche?',
          wahl: ['In meiner Tasche ist ein Stein.', 'Ich habe immer ein Taschentuch dabei.', 'Ich trage gern eine Kastanie bei mir.'],
          start: 'In meiner Tasche ist',
          woerter: ['Stein', 'Kastanie', 'Murmel', 'Schlüssel', 'Taschentuch', 'Muschel']
        },
        kapitel: {
          titel: 'Ein Baum für später',
          text: 'Neben Opa Jakobs Bank ist die Erde weich. Till gräbt mit den Händen ein kleines Loch. Er legt die Eichel hinein und deckt sie gut zu. {name} schaut dabei ganz genau zu. „Nun braucht sie nur Regen und Geduld“, sagt Opa Jakob. Damit niemand darauf tritt, steckt Till einen Stock daneben. Oben an den Stock bindet er die blaue Feder. Sie weht im Wind wie eine kleine Fahne. Hoch in der Eiche ruft der Eichelhäher. Es klingt fast, als würde er lachen. „Im Frühling schauen wir nach“, sagt Till.',
          frage: { q: 'Was bindet Till oben an den Stock?', opts: ['ein rotes Band', 'ein Blatt', 'die blaue Feder'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐦', t: 'der Eichelhäher' }, { e: '🐿️', t: 'das Eichhörnchen' }, { e: '👴', t: 'der Opa' }, { e: '🦔', t: 'der Igel' }, { e: '👦', t: 'der Junge' }, { e: '🐭', t: 'die Maus' }],
          wo: [{ e: '🌳', t: 'unter der Eiche' }, { e: '🍂', t: 'im Laub' }, { e: '🌲', t: 'am Waldrand' }, { e: '🏡', t: 'im Garten' }, { e: '🪑', t: 'auf der Bank' }, { e: '🧺', t: 'im Korb' }],
          ding: [{ e: '🌰', t: 'eine Kastanie' }, { e: '🍄', t: 'einen Pilz' }, { e: '🧣', t: 'einen Schal' }, { e: '🍎', t: 'einen Apfel' }, { e: '🎩', t: 'einen Hut' }, { e: '📦', t: 'eine Kiste' }] }
      }
    ]
  };

  /* ---- Woche 9: Die Zugvögel ziehen fort ---- */
  P.wochen.wk_he09 = {
    serie: 'Die müde Wildgans',
    tage: [
      {
        marke: '🌅',
        brief: {
          von: 'emil',
          text: 'Heute Mittag blieb ich mitten auf dem Feldweg stehen. Hoch über mir zogen Kraniche nach Süden. Sie riefen laut, fast wie Trompeten. Ich habe ihnen mit meiner Mütze gewinkt. Sie fliegen viele Tage, bis sie im Warmen sind. Ich trage meine Post lieber zu Fuß.',
          frage: 'Wohin würdest du gern einmal reisen?',
          wahl: ['Ich möchte gern ans Meer reisen.', 'Ich würde gern in die Berge fahren.', 'Ich möchte zu Oma und Opa reisen.'],
          start: 'Ich möchte gern',
          woerter: ['Meer', 'Berge', 'Wald', 'reisen', 'fliegen', 'weit']
        },
        kapitel: {
          titel: 'Eine bleibt zurück',
          text: 'Am Abend steht Till mit {name} auf Hannes Hof. Da hören sie ein Rufen hoch am Himmel. Wildgänse ziehen vorbei, und ihr Zug sieht aus wie ein großes V. Ganz hinten fliegt eine einzelne Gans. Sie fliegt tiefer als die anderen und immer langsamer. Dann sinkt sie herab und landet auf dem Acker hinter der Scheune. Die anderen Gänse werden kleiner und kleiner. Bald sind sie nur noch ein dünner Strich. Die eine Gans aber bleibt sitzen und steckt den Kopf ins Gefieder. Was ist mit ihr?',
          frage: { q: 'Wo landet die einzelne Gans?', opts: ['auf dem Acker', 'auf dem Dach', 'im Garten'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Graue Gänse grasen gern im grünen Gras.', 'Wenn Fliegen hinter Fliegen fliegen, fliegen Fliegen Fliegen nach.'] }
      },
      {
        marke: '🌾',
        brief: {
          von: 'jost',
          text: 'Meine Bienen fliegen im Herbst nicht fort. Sie rücken im Stock ganz eng zusammen. So halten sie sich gegenseitig warm. In der Mitte sitzt die Königin. Ich habe heute das Flugloch kleiner gemacht. Nun kommt keine Maus hinein, und drinnen bleibt es ruhig.',
          frage: 'Mit wem kuschelst du gern?',
          wahl: ['Ich kuschle gern mit Mama.', 'Ich kuschle gern mit meiner Katze.', 'Ich kuschle mit meinem Teddy.'],
          start: 'Ich kuschle gern mit',
          woerter: ['Mama', 'Papa', 'Oma', 'Katze', 'Teddy', 'Decke']
        },
        kapitel: {
          titel: 'Nur von Weitem',
          text: 'Am Morgen ist die Gans noch da. Sie ist grau, und ihr Schnabel leuchtet orange. Sie sitzt ganz still und hat die Augen halb geschlossen. Till will zu ihr laufen, aber Bäuerin Hanne hält ihn zurück. „Sie ist müde vom langen Flug“, sagt sie. „Wilde Tiere brauchen Ruhe. Wir schauen nur von Weitem.“ So setzen sich Till und {name} hinter den Zaun. Die Gans zupft ein paar Halme. Dann legt sie den Kopf wieder unter den Flügel. „Ich nenne sie Wolke“, flüstert Till, „weil sie vom Himmel kam.“',
          frage: { q: 'Wie nennt Till die Gans?', opts: ['Flocke', 'Wolke', 'Stern'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🦆', t: 'die Ente' }, { e: '🦢', t: 'der Schwan' }, { e: '🐓', t: 'der Hahn' }, { e: '👩‍🌾', t: 'die Bäuerin' }, { e: '🦊', t: 'der Fuchs' }, { e: '🐦', t: 'der Spatz' }],
          wo: [{ e: '🌾', t: 'auf dem Acker' }, { e: '☁️', t: 'über den Wolken' }, { e: '🏚️', t: 'in der Scheune' }, { e: '⛰️', t: 'auf dem Berg' }, { e: '🌳', t: 'im Apfelbaum' }, { e: '🌉', t: 'auf der Brücke' }],
          ding: [{ e: '🧣', t: 'einen Schal' }, { e: '📜', t: 'eine Karte' }, { e: '🥖', t: 'ein Brot' }, { e: '🎒', t: 'einen Rucksack' }, { e: '🔭', t: 'ein Fernrohr' }, { e: '🔔', t: 'eine Glocke' }] }
      },
      {
        marke: '🐓',
        brief: {
          von: 'agathe',
          text: 'Nicht alle Vögel ziehen fort. Das Rotkehlchen bleibt den ganzen Winter bei mir im Garten. Heute saß es auf dem Stiel von meinem Spaten. Es hat gewartet, bis ich die Erde umgrabe. Dann hat es sich einen Wurm geholt. Es ist klein, aber gar nicht scheu.',
          frage: 'Welche Vögel siehst du bei dir zu Hause?',
          wahl: ['Ich sehe oft Amseln im Garten.', 'Bei uns gibt es viele Spatzen.', 'Ich habe schon eine Meise gesehen.'],
          start: 'Bei uns sehe ich',
          woerter: ['Amseln', 'Spatzen', 'Meisen', 'Tauben', 'Krähen', 'oft']
        },
        kapitel: {
          titel: 'Besuch am Feldrand',
          text: 'Bäuerin Hanne streut eine Handvoll Körner an den Rand vom Acker. Dann geht sie leise zurück. Wolke hebt den Kopf, aber sie kommt nicht näher. Dafür kommen die Hühner angelaufen. Sie picken und scharren und gackern. Der Hahn plustert sich auf und stolziert auf die fremde Gans zu. Wolke macht den Hals lang und zischt. Da bleibt der Hahn stehen und tut, als suche er nur einen Wurm. Till muss lachen, und {name} freut sich mit. Als die Hühner fort sind, watschelt Wolke zu den Körnern. Sie frisst alles auf.',
          frage: { q: 'Wer stolziert auf die Gans zu?', opts: ['die Katze', 'der Hund', 'der Hahn'], ok: 2 }
        },
        spiel: { typ: 'theater', titel: 'Der Hahn und die Gans', rollen: ['Hahn', 'Gans'],
          zeilen: [[0, 'Wer bist du? Das ist mein Acker!'], [1, 'Ich bin nur müde. Ich bleibe nicht lange.'],
            [0, 'Woher kommst du denn?'], [1, 'Von weit her, aus dem hohen Norden.'],
            [0, 'Und wohin willst du?'], [1, 'In den Süden, wo es warm ist.'],
            [0, 'So weit! Da wird mir ja schwindlig.'], [1, 'Darf ich mich hier ein wenig ausruhen?'],
            [0, 'Na gut. Ruh dich aus, so lange du willst.'], [1, 'Danke, lieber Hahn. Das vergesse ich dir nie.']] }
      },
      {
        marke: '☁️',
        brief: {
          von: 'grete',
          text: 'Heute habe ich am Fenster gesessen und den Gänsen nachgeschaut. Weißt du, warum sie so geordnet fliegen? Die vorderste Gans hat es am schwersten. Darum wechseln sie sich vorne ab. Jede darf sich hinten ausruhen. Das hat mir meine Oma erzählt, als ich ein kleines Mädchen war.',
          frage: 'Wobei hilfst du anderen gern?',
          wahl: ['Ich helfe gern beim Kochen.', 'Ich helfe gern beim Tischdecken.', 'Ich trage gern die Einkäufe.'],
          start: 'Ich helfe gern',
          woerter: ['Kochen', 'Tisch', 'Garten', 'tragen', 'aufräumen', 'backen']
        },
        kapitel: {
          titel: 'Wolke übt',
          text: 'Jeden Tag wird Wolke ein wenig kräftiger. Sie rupft Gras am Feldrand und trinkt aus der Pfütze. Eines Morgens breitet sie die Flügel weit aus. Sie schlägt damit, dass die Halme zittern. Dann läuft sie los und hebt ab. Sie fliegt eine Runde über die Scheune und landet wieder. Till klatscht leise in die Hände. Doch dann schaut er zum Himmel. Der ist grau und leer. Wolkes Schar ist längst fort, weit im Süden. „Wie soll sie den Weg allein finden?“, fragt Till. {name} rückt ganz nah an ihn heran.',
          frage: { q: 'Worüber fliegt Wolke eine Runde?', opts: ['über die Mühle', 'über die Scheune', 'über den Wald'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Gans', 'Himmel', 'Flügel', 'müde'], satz: 'Die Gans ist müde.' }
      },
      {
        marke: '🌙',
        brief: {
          von: 'jakob',
          text: 'Heute habe ich die Nistkästen im Garten sauber gemacht. Die Meisen brauchen sie erst im Frühling wieder. Das alte Nest habe ich herausgeholt. Es war aus Moos und Haaren, weich wie ein Kissen. Nun ist der Kasten leer und trocken. Vielleicht schläft im Winter ein kleiner Vogel darin.',
          frage: 'Was brauchst du, um gut zu schlafen?',
          wahl: ['Ich brauche mein weiches Kissen.', 'Ich brauche mein Kuscheltier.', 'Ich brauche eine Geschichte zum Einschlafen.'],
          start: 'Zum Schlafen brauche ich',
          woerter: ['Kissen', 'Decke', 'Kuscheltier', 'Geschichte', 'Licht', 'Ruhe']
        },
        kapitel: {
          titel: 'Emil weiß Rat',
          text: 'Till erzählt Postbote Emil von seiner Sorge. Emil stellt die schwere Tasche ab. „Ich bin bei jedem Wetter draußen“, sagt er. „Darum weiß ich: Die Gänse ziehen nicht nur an einem Tag. Viele Wochen lang kommen immer neue Scharen aus dem Norden.“ Till horcht auf. „Dann kann Wolke mit anderen Gänsen fliegen?“ Emil nickt. „Gänse bleiben nicht gern allein. Hört am Abend gut auf den Himmel.“ Von nun an stehen Till und {name} jeden Abend mit Hanne am Zaun. Sie lauschen. Doch der Himmel bleibt still.',
          frage: { q: 'Worauf sollen sie am Abend hören?', opts: ['auf den Himmel', 'auf die Glocke', 'auf den Wind'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'hanne', anlass: 'Bäuerin Hanne braucht zwei Schilder für den Zaun am Acker.', texte: ['Bitte leise sein', 'Hier ruht eine Gans'] }
      },
      {
        marke: '🐦',
        brief: {
          von: 'anselm',
          text: 'Am Mühlbach ist es still geworden. Im Sommer standen dort die Störche im flachen Wasser. Jetzt sind sie längst im warmen Süden. Dafür kommen jeden Morgen die Spatzen zu mir. Sie picken die Körner auf, die neben die Säcke fallen. Dabei hüpfen sie mir fast über die Schuhe.',
          frage: 'Welches Tier besucht dich manchmal?',
          wahl: ['Mich besucht manchmal eine Katze.', 'Bei uns kommt oft ein Vogel vorbei.', 'Manchmal sehe ich ein Eichhörnchen.'],
          start: 'Manchmal besucht mich',
          woerter: ['Katze', 'Vogel', 'Hund', 'Igel', 'Eichhörnchen', 'Schnecke']
        },
        kapitel: {
          titel: 'Rufe am Abend',
          text: 'Wieder wird es Abend. Der Himmel ist rot, und über dem Acker steigt feiner Dunst auf. Da hebt {name} den Kopf und lauscht. Von ganz fern kommt ein Rufen. Es wird lauter und lauter. „Sie kommen!“, flüstert Till. Über dem Wald taucht ein neuer Zug Wildgänse auf. Wolke reckt den Hals und ruft zurück, so laut sie kann. Sie läuft über den Acker und schlägt mit den Flügeln. Hanne legt Till die Hand auf die Schulter. Keiner wagt zu atmen. Wolke hebt ab.',
          frage: { q: 'Wo taucht der neue Zug Wildgänse auf?', opts: ['über dem Dorf', 'über der Mühle', 'über dem Wald'], ok: 2 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Gans', 'Der Hahn', 'Bäuerin Hanne', 'Das Rotkehlchen'],
          tut: ['ruht', 'sucht Körner', 'singt ein Lied', 'wartet auf den Abend'],
          wo: ['auf dem Acker', 'hinter der Scheune', 'am Zaun', 'unter dem Apfelbaum'] }
      },
      {
        marke: '🦢',
        brief: {
          von: 'gesa',
          text: 'Heute habe ich kleine Gänse aus Hefeteig gebacken. Jede hat ein Auge aus einer Rosine. Sie lagen in einer langen Reihe auf dem Blech. Fast wie die Wildgänse am Himmel. Eine ist mir ein bisschen dunkel geworden. Die esse ich selbst, und die schönste lege ich für dich zurück.',
          frage: 'Was hast du schon einmal gebacken?',
          wahl: ['Ich habe schon Plätzchen gebacken.', 'Ich habe einen Kuchen gebacken.', 'Ich habe Brötchen geformt.'],
          start: 'Ich habe schon',
          woerter: ['Plätzchen', 'Kuchen', 'Brot', 'Brötchen', 'Waffeln', 'gebacken']
        },
        kapitel: {
          titel: 'Gute Reise, Wolke',
          text: 'Wolke steigt höher und höher. Die Gänse am Himmel rufen, und Wolke ruft zurück. Dann öffnet sich die lange Reihe. Ganz hinten ist ein Platz frei, und Wolke fliegt hinein. Nun ist das große V wieder ganz. „Gute Reise!“, ruft Till und winkt mit beiden Armen. Er schaut mit {name} den Gänsen nach, bis sie im Abendrot verschwinden. Auf dem Acker bleiben nur die Abdrücke von breiten Füßen. „Vielleicht rastet sie im Frühling wieder bei uns“, sagt Hanne. Till nickt. Er wird jeden Abend zum Himmel schauen.',
          frage: { q: 'Was bleibt auf dem Acker zurück?', opts: ['eine graue Feder', 'Abdrücke von Füßen', 'ein leeres Nest'], ok: 1 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'GUTE REISE WOLKE' }
      }
    ]
  };

  /* ---- Woche 10: Nebel, Tau und Spinnweben ---- */
  P.wochen.wk_he10 = {
    serie: 'Der Brief im Nebel',
    tage: [
      {
        marke: '🌫️',
        brief: {
          von: 'emil',
          text: 'Heute früh war der Nebel dick wie Watte. Ich konnte meine eigenen Schuhe kaum sehen. Die Gartentore habe ich mit der Hand gesucht. Zum Glück kenne ich jeden Weg im Dorf. Die Hunde haben mich gehört, bevor sie mich sahen. So wusste ich immer, wo ich gerade war.',
          frage: 'Welchen Weg kennst du ganz genau?',
          wahl: ['Ich kenne den Weg zur Schule.', 'Ich kenne den Weg zu Oma.', 'Ich kenne den Weg zum Spielplatz.'],
          start: 'Ich kenne den Weg',
          woerter: ['Schule', 'Spielplatz', 'Oma', 'Bäcker', 'Wald', 'Garten']
        },
        kapitel: {
          titel: 'Etwas Weißes in der Hecke',
          text: 'Der Nebel liegt dicht über dem Dorf. Till und {name} gehen an der Hecke entlang zum Hof. Sie wollen bei Bäuerin Hanne Milch holen. Überall hängen Spinnennetze, schwer von Tau. Jeder Faden trägt eine Kette aus winzigen Perlen. Da bleibt {name} stehen. Zwischen den Zweigen steckt etwas Weißes. Till greift vorsichtig hinein. Es ist ein Brief, feucht und ein wenig zerknittert. Wie kommt ein Brief in die Hecke? Till schaut auf den Umschlag. Die Tinte ist vom Tau zerlaufen. Nur ein paar Buchstaben kann man noch lesen.',
          frage: { q: 'Was steckt zwischen den Zweigen?', opts: ['ein Brief', 'ein Handschuh', 'ein Nest'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Im Nebel', rollen: ['Bäuerin Hanne', 'Till'],
          zeilen: [[0, 'Wer kommt denn da durch den Nebel?'], [1, 'Ich bin es, Till! Ich hole die Milch.'],
            [0, 'Ich sehe nur deine Mütze.'], [1, 'Und ich sehe nur deine Laterne.'],
            [0, 'Komm näher, dann sehen wir uns ganz.'], [1, 'Da bist du ja! Guten Morgen, Hanne.'],
            [0, 'Guten Morgen! Die Kanne ist schon voll.'], [1, 'Danke. Ich trage sie ganz vorsichtig heim.']] }
      },
      {
        marke: '🕸️',
        brief: {
          von: 'ida',
          text: 'Heute früh hing ein Spinnennetz an meinem Gartenzaun. Jeder Faden war voller Tautropfen. Ich bin lange davor stehen geblieben. So fein und so gleichmäßig kann ich nicht weben. Dabei hat die Spinne keinen Webstuhl und kein Schiffchen. Ich habe leise Guten Morgen gesagt, von Weberin zu Weberin.',
          frage: 'Was hast du draußen schon einmal lange angeschaut?',
          wahl: ['Ich habe eine Schnecke lange angeschaut.', 'Ich habe den Ameisen zugeschaut.', 'Ich habe die Wolken angeschaut.'],
          start: 'Lange angeschaut habe ich',
          woerter: ['Schnecke', 'Ameisen', 'Wolken', 'Spinne', 'Vogel', 'Käfer']
        },
        kapitel: {
          titel: 'Drei Buchstaben',
          text: 'Zu Hause legt Till den Brief auf die Ofenbank. Langsam wird das Papier trocken. Vom Namen sind nur drei Buchstaben geblieben: m, i und l. Der Rest ist ein blauer Fleck. „Mil“, liest Till. „Das klingt wie Milch!“ Er geht mit {name} noch einmal zu Bäuerin Hanne. „Ist der Brief für dich? Du hast doch die Milch.“ Hanne lacht. „Milchfrau hat mich noch keiner genannt.“ Sie dreht den Brief um. Auf der Rückseite ist ein kleines Posthorn gemalt. „Fragt den, der alle Briefe kennt“, sagt sie.',
          frage: { q: 'Was ist auf der Rückseite gemalt?', opts: ['eine Blume', 'ein Herz', 'ein Posthorn'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Nebel', 'Brief', 'Hecke', 'Tau'], satz: 'Im Nebel liegt ein Brief.' }
      },
      {
        marke: '📯',
        brief: {
          von: 'agathe',
          text: 'An sonnigen Herbsttagen fliegen feine Fäden durch die Luft. An jedem hängt eine winzige junge Spinne. Sie lässt sich vom Wind tragen und sucht ein neues Zuhause. Heute blieb ein Faden an meinem Hut hängen. Ich habe ihn vorsichtig an den Rosenstrauch gesetzt. Dort kann die kleine Spinne nun wohnen.',
          frage: 'Was machst du gern an einem windigen Tag?',
          wahl: ['Ich lasse gern einen Drachen steigen.', 'Ich laufe gern gegen den Wind.', 'Ich bleibe lieber drinnen und lese.'],
          start: 'An windigen Tagen',
          woerter: ['Drachen', 'laufen', 'Mütze', 'Blätter', 'fangen', 'drinnen']
        },
        kapitel: {
          titel: 'Kein Brief fehlt',
          text: 'Am Mittag hebt sich der Nebel ein wenig. Till und {name} warten an der Linde auf Postbote Emil. Endlich kommt er den Weg herauf. Till hält ihm den Brief hin. Emil zählt in seinem kleinen Heft nach. „Zwölf Briefe hatte ich heute, und zwölf habe ich verteilt“, sagt er. „Mir fehlt keiner.“ Er schaut auf das gemalte Posthorn und kratzt sich am Kopf. „Seltsam. So ein Horn trage ich an der Mütze.“ Dann steckt er den Brief in die Tasche. „Ich frage im Dorf herum.“',
          frage: { q: 'Wie viele Briefe hatte Emil heute?', opts: ['sieben', 'zwölf', 'zwanzig'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🕷️', t: 'die Spinne' }, { e: '🐌', t: 'die Schnecke' }, { e: '🦊', t: 'der Fuchs' }, { e: '👵', t: 'die Oma' }, { e: '🐭', t: 'die Maus' }, { e: '🐕', t: 'der Hund' }],
          wo: [{ e: '🌫️', t: 'im Nebel' }, { e: '🕸️', t: 'im Spinnennetz' }, { e: '🌳', t: 'unter der Linde' }, { e: '🚪', t: 'vor der Tür' }, { e: '🌉', t: 'auf der Brücke' }, { e: '📮', t: 'am Briefkasten' }],
          ding: [{ e: '✉️', t: 'einen Brief' }, { e: '📯', t: 'ein Horn' }, { e: '🧢', t: 'eine Mütze' }, { e: '💧', t: 'einen Tropfen' }, { e: '🔑', t: 'einen Schlüssel' }, { e: '🍰', t: 'einen Kuchen' }] }
      },
      {
        marke: '📜',
        brief: {
          von: 'konrad',
          text: 'Bei Nebel finden die Leute meine Schmiede mit den Ohren. Mein Hammer klingt weit durch das Dorf. Kling, klang, kling, so geht es den ganzen Morgen. Heute habe ich einen Haken für eine Stalltür geschmiedet. Das Eisen hat im Feuer rot geleuchtet. Jetzt ist der Haken fertig und kühlt langsam ab.',
          frage: 'Was erkennst du mit geschlossenen Augen?',
          wahl: ['Ich erkenne die Stimme von Mama.', 'Ich erkenne den Duft von Kuchen.', 'Ich erkenne mein Kuscheltier.'],
          start: 'Ich erkenne',
          woerter: ['Stimme', 'Duft', 'Schritte', 'Mama', 'Papa', 'Musik']
        },
        kapitel: {
          titel: 'Till schreibt alle Namen auf',
          text: 'Am Abend lässt das Rätsel Till keine Ruhe. Er nimmt ein Blatt und schreibt alle Namen aus dem Dorf auf. Hanne, Anselm, Gesa, Jost, Agathe, Jakob, Grete. Bei jedem Namen sucht er nach m, i und l. {name} schaut ihm dabei zu. In Anselm stecken ein l und ein m, aber kein i. Till schreibt weiter: Konrad, Ida, Rosa. Dann bleibt nur noch ein Name übrig. Till schreibt ihn langsam hin, Buchstabe für Buchstabe. E, m, i, l. „Emil!“, ruft er. „Der Brief ist für den Postboten selbst!“',
          frage: { q: 'Für wen ist der Brief?', opts: ['für den Lehrer', 'für den Förster', 'für den Postboten'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'POST FÜR EMIL' }
      },
      {
        marke: '✉️',
        brief: {
          von: 'till',
          text: 'Heute habe ich im Garten Verstecken gespielt. Im Nebel war das ganz einfach. Ich musste nur drei Schritte gehen, und schon war ich weg. Aber das Suchen war schwer. Am Ende habe ich gerufen: Hier bin ich! Da haben wir alle gelacht und sind zusammen Kakao trinken gegangen.',
          frage: 'Was spielst du gern draußen?',
          wahl: ['Ich spiele gern Verstecken.', 'Am liebsten spiele ich Fangen.', 'Ich schaukle gern ganz hoch.'],
          start: 'Draußen spiele ich gern',
          woerter: ['Verstecken', 'Fangen', 'Ball', 'schaukeln', 'klettern', 'hüpfen']
        },
        kapitel: {
          titel: 'E wie Emil',
          text: 'Gleich am Morgen machen sich Till und {name} auf den Weg. Wieder hängt Nebel zwischen den Häusern. Emil sitzt auf der Bank unter der Linde und seufzt. „Keiner im Dorf vermisst einen Brief“, sagt er. Till zieht ihn am Ärmel. „Emil, lies die drei Buchstaben. Und setz ein E davor!“ Emil holt den Brief hervor. „E, m, i, l“, liest er langsam. Seine Ohren werden rot. „Für mich? Mir schreibt doch nie jemand.“ Seine Finger zittern ein wenig. Ganz vorsichtig macht er den Umschlag auf.',
          frage: { q: 'Wo sitzt Emil?', opts: ['am Brunnen', 'unter der Linde', 'vor der Mühle'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Der Cottbuser Postkutscher putzt den Cottbuser Postkutschkasten.', 'Nasser Nebel netzt neun neue Netze.'] }
      },
      {
        marke: '💧',
        brief: {
          von: 'hanne',
          text: 'Meine Kühe sind jetzt im Stall. Die Wiese ist zu nass und zu kalt geworden. Am Morgen dampft ihr Atem wie kleiner Nebel. Ich bringe ihnen duftendes Heu vom Sommer. Die braune Kuh Alma bekommt immer zuerst eine Handvoll. Dafür leckt sie mir mit ihrer rauen Zunge die Hand.',
          frage: 'Um welches Tier würdest du dich gern kümmern?',
          wahl: ['Ich würde gern ein Pferd pflegen.', 'Ich möchte mich um Hühner kümmern.', 'Ich hätte gern ein Kaninchen.'],
          start: 'Ich würde gern',
          woerter: ['Pferd', 'Hühner', 'Kaninchen', 'Katze', 'füttern', 'streicheln']
        },
        kapitel: {
          titel: 'Was im Brief steht',
          text: 'Im Umschlag steckt eine Karte mit feiner Schrift. Emil liest sie laut vor. „Lieber Emil! Bei Regen und Nebel bringst du uns die Post. Nun sollst du selbst einmal Post bekommen. Komm morgen Nachmittag in meine Stube. Es gibt warmen Apfelkuchen. Deine Oma Grete.“ Emil wischt sich über die Augen. „Das kommt vom Nebel“, brummt er. Später erzählt Oma Grete, wie alles kam. Sie hatte den Brief an ihr Gartentor gesteckt. Dort sollte Emil ihn finden. Aber der Wind war schneller und trug ihn in die Hecke.',
          frage: { q: 'Was gibt es bei Oma Grete?', opts: ['heiße Suppe', 'frische Brezeln', 'warmen Apfelkuchen'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'emil', anlass: 'Postbote Emil braucht zwei Schilder für den Briefkasten an der Linde.', texte: ['Briefe hier hinein', 'Bin gleich zurück'] }
      },
      {
        marke: '🍰',
        brief: {
          von: 'rosa',
          text: 'Heute laufen Tropfen an meinem Fenster herunter. Der Nebel setzt sich auf das Glas. Bei solchem Wetter trocknen meine Krüge nur langsam. Also habe ich Zeit und schaue den Tropfen zu. Ein kleiner bleibt hängen, ein dicker rutscht schnell nach unten. Dazu trinke ich Tee aus meiner liebsten Tasse.',
          frage: 'Was machst du gern, wenn du drinnen bleibst?',
          wahl: ['Ich male gern ein Bild.', 'Ich baue eine Höhle aus Decken.', 'Ich höre gern eine Geschichte.'],
          start: 'Drinnen kann ich gut',
          woerter: ['malen', 'bauen', 'lesen', 'spielen', 'basteln', 'kuscheln']
        },
        kapitel: {
          titel: 'Post für den Postboten',
          text: 'Am Nachmittag klopft Emil an Oma Gretes Tür. Till und {name} sind schon da. Es duftet nach Apfelkuchen, und die Stube ist voller Leute. Hanne ist gekommen, der Müller, der Schmied und viele mehr. Auf Emils Teller liegt ein ganzer Stapel Briefe. Jeder im Dorf hat ihm einen geschrieben. Auch Till, mit seiner schönsten Schrift. Emil liest einen nach dem anderen und wird ganz still. Draußen zieht der Nebel um das Haus. Drinnen ist es hell und warm. Heute trägt Emil keine Post aus. Heute bekommt er welche.',
          frage: { q: 'Was liegt auf Emils Teller?', opts: ['ein Stapel Briefe', 'ein Stück Brot', 'eine rote Mütze'], ok: 0 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Postbote', 'Die Spinne', 'Oma Grete', 'Das Huhn'],
          tut: ['liest einen Brief', 'wartet', 'trinkt Tee', 'zählt die Tropfen'],
          wo: ['im Nebel', 'unter der Linde', 'am Gartentor', 'in der Stube'] }
      }
    ]
  };

  /* ---- Woche 11: Sankt Martin (Tag 0 ist der Vorabend, Tag 1 ist Martini) ---- */
  P.wochen.wk_he11 = {
    serie: 'Der halbe Mantel',
    tage: [
      {
        marke: '🏮',
        brief: {
          von: 'till',
          text: 'Meine Laterne ist fertig. Ich habe mit einer Nadel viele kleine Sterne ins Papier gestochen. Das hat lange gedauert, und mein Finger tut noch weh. Aber wenn Licht dahinter ist, funkeln alle Sterne. Morgen Abend trage ich sie durch das Dorf. Oma Grete geht neben mir.',
          frage: 'Wie soll deine Laterne aussehen?',
          wahl: ['Meine Laterne ist rot und rund.', 'Meine Laterne hat viele Sterne.', 'Meine Laterne sieht aus wie ein Mond.'],
          start: 'Meine Laterne ist',
          woerter: ['rot', 'gelb', 'rund', 'Sterne', 'Mond', 'Sonne']
        },
        kapitel: {
          titel: 'Der Mantel in der Truhe',
          text: 'Morgen ist Martinstag. Oma Grete öffnet die alte Truhe und hebt einen roten Mantel heraus. Er ist schwer und weich. „Den trägt morgen der Reiter“, sagt sie. Till fährt mit dem Finger über den Stoff. In der Mitte entdeckt er eine lange Naht. „Jedes Jahr wird der Mantel geteilt“, erklärt Oma Grete. „Und jedes Jahr nähe ich ihn wieder zusammen.“ Till darf den Mantel zu Schmied Konrad tragen. Der spielt morgen den Martin. {name} geht neben ihm her und schnuppert. Der Mantel riecht nach Lavendel.',
          frage: { q: 'Wonach riecht der Mantel?', opts: ['nach Lavendel', 'nach Rauch', 'nach Äpfeln'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'grete', botschaft: 'HOL DEINE LATERNE' }
      },
      {
        marke: '🐴',
        brief: {
          von: 'gesa',
          text: 'Heute ist Martinstag. Seit dem frühen Morgen backe ich süße Brezeln. Sie sind so groß wie meine Hand und mit Zucker bestreut. Heute Abend bekommt jedes Kind eine. Man kann sie gut in zwei Hälften brechen. Dann hat noch jemand etwas davon.',
          frage: 'Was hast du schon einmal mit jemandem geteilt?',
          wahl: ['Ich habe mein Brot geteilt.', 'Ich habe meine Stifte geteilt.', 'Ich teile gern meine Kekse.'],
          start: 'Geteilt habe ich',
          woerter: ['Brot', 'Apfel', 'Kekse', 'Stifte', 'Spielzeug', 'Decke']
        },
        kapitel: {
          titel: 'Laternen am Abend',
          text: 'Es wird Abend, und das ganze Dorf zieht los. Till geht neben Oma Grete und trägt seine Laterne. Oma Grete hat ihm das Licht angezündet. {name} bleibt dicht bei ihm. Vorn reitet Schmied Konrad auf Bruno, dem braunen Pferd. Der rote Mantel weht im Wind. An der Linde sitzt Opa Jakob in einer dünnen Jacke. Er spielt den armen Mann. Konrad steigt ab und teilt den Mantel an der Naht. Eine Hälfte legt er Opa Jakob um die Schultern. Alle Laternen leuchten, und die Leute singen. Till wird es ganz warm ums Herz.',
          frage: { q: 'Wer spielt den armen Mann?', opts: ['Müller Anselm', 'Opa Jakob', 'Postbote Emil'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Martin und der arme Mann', rollen: ['Martin', 'Armer Mann'],
          zeilen: [[0, 'Halt, mein Pferd! Wer sitzt dort im Schnee?'], [1, 'Ein armer Mann. Mir ist so kalt.'],
            [0, 'Hast du denn keinen Mantel?'], [1, 'Nein, Herr. Ich habe nur dieses dünne Hemd.'],
            [0, 'Dann teile ich meinen Mantel mit dir.'], [1, 'Die eine Hälfte für mich? Wirklich?'],
            [0, 'Ja. Nimm sie, sie hält dich warm.'], [1, 'Danke, guter Reiter. Nun friere ich nicht mehr.']] }
      },
      {
        marke: '🌾',
        brief: {
          von: 'jost',
          text: 'Für die Laternen im Dorf habe ich Kerzen gemacht. Sie sind aus dem Wachs von meinen Bienen. Wenn so eine Kerze brennt, duftet es nach Honig und Sommer. Eine Biene braucht lange für ein wenig Wachs. Darum hebe ich jeden Rest auf. Nichts davon geht verloren.',
          frage: 'Was sammelst du und hebst es gut auf?',
          wahl: ['Ich sammle schöne Steine.', 'Ich sammle alle meine Bilder.', 'Ich sammle Karten und Briefe.'],
          start: 'Ich sammle',
          woerter: ['Steine', 'Bilder', 'Karten', 'Muscheln', 'Federn', 'Knöpfe']
        },
        kapitel: {
          titel: 'Am Morgen danach',
          text: 'Am nächsten Morgen liegt Reif auf den Dächern. Opa Jakob klopft bei Till ans Fenster. Über seinem Arm hängt seine Hälfte vom roten Mantel. „Bringst du sie zu Oma Grete?“, fragt er. Till nickt und macht sich mit {name} auf den Weg. Der führt am Hof von Bäuerin Hanne vorbei. Dort steht die Stalltür weit offen. Hanne eilt mit einem Arm voll Stroh über den Hof. „Ich habe keine Zeit!“, ruft sie. „Alma bekommt heute ihr Kalb!“ Till bleibt stehen. Ein Kalb? Das möchte er sehen.',
          frage: { q: 'Wer bekommt heute ein Kalb?', opts: ['Berta', 'Liese', 'Alma'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Mantel', 'Laterne', 'Reif', 'Stall'], satz: 'Der Mantel ist rot.' }
      },
      {
        marke: '🐄',
        brief: {
          von: 'ida',
          text: 'Es wird jetzt früh dunkel. Dann stelle ich eine Lampe neben meinen Webstuhl. Das Schiffchen saust hin und her, klack, klack. Reihe um Reihe wächst eine dicke Decke aus Schafwolle. Sie ist für den alten Hund vom Müller. In seiner Hütte soll er es im Winter warm haben.',
          frage: 'Wem hast du schon einmal eine Freude gemacht?',
          wahl: ['Ich habe Mama ein Bild gemalt.', 'Ich habe Oma Blumen gebracht.', 'Ich habe einem Freund geholfen.'],
          start: 'Ich habe einmal',
          woerter: ['Bild', 'Blumen', 'Brief', 'Oma', 'Mama', 'geholfen']
        },
        kapitel: {
          titel: 'Ein Kalb kommt zur Welt',
          text: 'Im Stall ist es still. Till und {name} dürfen an der Tür stehen bleiben. Die Kuh Alma liegt im Stroh und schnauft. Hanne spricht leise mit ihr. Dann geht alles ganz schnell. Ein nasses, braunes Kalb rutscht ins Stroh. Alma dreht sich um und leckt es trocken. Hanne reibt es mit Stroh ab. Das Kalb hebt den Kopf und macht die Augen auf. Aber es zittert am ganzen Leib. Durch die Ritzen in der Wand pfeift der kalte Wind. „Es friert“, sagt Hanne besorgt.',
          frage: { q: 'Womit reibt Hanne das Kalb ab?', opts: ['mit Stroh', 'mit einem Tuch', 'mit Wolle'], ok: 0 }
        },
        spiel: { typ: 'satzbau', wer: ['Das Kalb', 'Der Reiter', 'Schmied Konrad', 'Die Katze'],
          tut: ['friert', 'sucht eine Laterne', 'summt ein Lied', 'teilt ein Brot'],
          wo: ['im Stall', 'unter der Linde', 'auf der Bank', 'im Stroh'] }
      },
      {
        marke: '🧥',
        brief: {
          von: 'jakob',
          text: 'Auf meiner Bank sitzt jeden Mittag die graue Katze vom Nachbarn. Sie sucht sich immer den sonnigsten Platz aus. Das ist leider auch mein Platz. Also rücke ich ein Stück zur Seite. Dann sitzen wir beide in der Sonne und schweigen. So teilen wir uns die letzte Wärme vom Herbst.',
          frage: 'Wo ist dein liebster Platz?',
          wahl: ['Mein liebster Platz ist mein Bett.', 'Ich sitze gern am Fenster.', 'Am liebsten bin ich im Garten.'],
          start: 'Mein liebster Platz ist',
          woerter: ['Bett', 'Fenster', 'Garten', 'Baum', 'Sofa', 'Küche']
        },
        kapitel: {
          titel: 'Der Mantel wärmt',
          text: 'Till schaut auf den roten Stoff unter seinem Arm. Es ist Oma Gretes guter Mantel. Darf man ihn in einen Stall legen? Das Kalb zittert noch immer. Da fasst Till sich ein Herz. „Hanne, nimm den hier!“ Hanne zögert kurz. Dann breitet sie die Mantelhälfte über das Kalb. Der Stoff ist dick und weich. Nach einer Weile hört das Zittern auf. Das Kalb legt den Kopf ins Stroh und schläft ein. Alma schnaubt zufrieden. Till aber denkt an Oma Grete. Was wird sie wohl sagen?',
          frage: { q: 'Was tut das Kalb unter dem Mantel?', opts: ['Es trinkt.', 'Es schläft ein.', 'Es springt auf.'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐄', t: 'die Kuh' }, { e: '🐴', t: 'das Pferd' }, { e: '👵', t: 'die Oma' }, { e: '🧒', t: 'das Kind' }, { e: '🐈', t: 'die Katze' }, { e: '🐓', t: 'der Hahn' }],
          wo: [{ e: '🏚️', t: 'im Stall' }, { e: '🌳', t: 'unter der Linde' }, { e: '🌙', t: 'im Mondschein' }, { e: '🪑', t: 'auf der Bank' }, { e: '🚪', t: 'vor der Tür' }, { e: '🌾', t: 'im Stroh' }],
          ding: [{ e: '🏮', t: 'eine Laterne' }, { e: '🧥', t: 'einen Mantel' }, { e: '🥨', t: 'eine Brezel' }, { e: '🧣', t: 'einen Schal' }, { e: '⭐', t: 'einen Stern' }, { e: '🧺', t: 'einen Korb' }] }
      },
      {
        marke: '❤️',
        brief: {
          von: 'agathe',
          text: 'Heute habe ich kleine Säckchen mit Lavendel gefüllt. Die Blüten habe ich im Sommer getrocknet. Nun lege ich die Säckchen zwischen die Wolldecken im Schrank. Motten mögen diesen Duft gar nicht. So bleiben die Decken den ganzen Winter heil. Und mein Schrank riecht wie ein Garten im Juli.',
          frage: 'Was ziehst du an, wenn es draußen kalt wird?',
          wahl: ['Ich trage dann meine dicke Jacke.', 'Ich trage dann Mütze und Schal.', 'Ich trage dann warme Stiefel.'],
          start: 'Ich trage dann',
          woerter: ['Jacke', 'Mütze', 'Schal', 'Stiefel', 'Handschuhe', 'Pullover']
        },
        kapitel: {
          titel: 'Was Oma Grete sagt',
          text: 'Mit klopfendem Herzen steht Till vor Oma Gretes Tür. {name} wartet neben ihm. Till erzählt alles: vom Kalb, vom kalten Wind und vom Mantel im Stroh. Oma Grete hört zu und sagt lange nichts. Dann lächelt sie. „Dafür ist so ein Mantel da“, sagt sie. „Er soll wärmen, nicht in der Truhe liegen.“ Till atmet auf. Oma Grete holt die andere Hälfte vom Haken. „Und diese hier soll auch nicht allein bleiben“, sagt sie. „Komm, wir bringen sie gleich weg.“ Wohin nur? Till ist gespannt.',
          frage: { q: 'Woher holt Oma Grete die andere Hälfte?', opts: ['aus dem Schrank', 'vom Dachboden', 'vom Haken'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'hanne', anlass: 'Bäuerin Hanne braucht zwei Schilder für die Stalltür.', texte: ['Bitte Tür zumachen', 'Hier schläft ein Kalb'] }
      },
      {
        marke: '🌟',
        brief: {
          von: 'emil',
          text: 'Am Morgen ist es jetzt noch dunkel, wenn ich losgehe. Darum hängt eine kleine Laterne an meiner Posttasche. Sie schaukelt bei jedem Schritt. Die Leute sehen mein Licht schon von Weitem. Dann geht hinter manchem Fenster auch ein Licht an. So wandert der Morgen mit mir von Haus zu Haus.',
          frage: 'Wer oder was weckt dich am Morgen?',
          wahl: ['Mich weckt meine Mama.', 'Mich weckt die Sonne.', 'Ich wache von allein auf.'],
          start: 'Am Morgen weckt mich',
          woerter: ['Mama', 'Papa', 'Sonne', 'Wecker', 'Vögel', 'Hahn']
        },
        kapitel: {
          titel: 'Zwei Hälften, zweimal warm',
          text: 'Oma Grete geht mit Till und {name} zu Opa Jakob. Er sitzt auf seiner Bank und schnitzt, trotz der Kälte. Oma Grete legt ihm die Mantelhälfte über die Knie. „Am Martinsabend war es ein Spiel“, sagt sie. „Heute ist sie wirklich für dich.“ Opa Jakob schmunzelt und streicht über den Stoff. Dann gehen alle zusammen in Hannes Stall. Das Kalb steht schon auf seinen wackligen Beinen. „Es braucht noch einen Namen“, sagt Hanne. Till überlegt nicht lange. „Martin“, sagt er. Das Kalb hebt den Kopf, als hätte es verstanden.',
          frage: { q: 'Welchen Namen bekommt das Kalb?', opts: ['Martin', 'Bruno', 'Felix'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Hundert helle Laternen hängen hinter Hannes Haus.', 'Meister Martin misst mit Mühe meinen Mantel.'] }
      }
    ]
  };

  /* ---- Woche 12: Igel und Wintervorrat ---- */
  P.wochen.wk_he12 = {
    serie: 'Der kleine Igel sucht ein Bett',
    tage: [
      {
        marke: '🍂',
        brief: {
          von: 'hanne',
          text: 'Mein Keller ist jetzt voll. Die Kartoffeln liegen in großen Kisten im Dunkeln. Die Äpfel ruhen auf Brettern, jeder für sich. Keiner darf den anderen berühren, sonst fault er schneller. An der Decke hängen Zwiebeln in langen Zöpfen. Wenn ich die Kellertür öffne, riecht es nach Erde und Herbst.',
          frage: 'Was gibt es bei dir zu Hause immer im Vorrat?',
          wahl: ['Bei uns gibt es immer Nudeln.', 'Wir haben immer Äpfel im Haus.', 'Bei uns steht immer Marmelade im Schrank.'],
          start: 'Bei uns gibt es immer',
          woerter: ['Nudeln', 'Äpfel', 'Marmelade', 'Brot', 'Reis', 'Honig']
        },
        kapitel: {
          titel: 'Es wird kalt',
          text: 'Am Gartenzaun harkt Till das Laub zusammen, und {name} schaut zu. In der Ecke unter dem Haselstrauch wächst ein großer Haufen. Opa Jakob legt noch ein paar Zweige und ein Brett darüber. „Für wen ist das?“, fragt Till. Opa Jakob zwinkert nur. In der Nacht tappt ein kleiner Igel durch das Gras. Den ganzen Herbst hat er Käfer, Würmer und Schnecken gefressen. Nun ist er rund und müde. Auf den Halmen glitzert Reif. Der kleine Igel fröstelt. Es wird Zeit für ein Winterbett. Aber wo?',
          frage: { q: 'Was hat der Igel im Herbst gefressen?', opts: ['Äpfel und Birnen', 'Käfer, Würmer und Schnecken', 'Nüsse und Körner'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Igel', 'Die Maus', 'Das Eichhörnchen', 'Die Kröte'],
          tut: ['schläft', 'sucht ein Bett', 'versteckt eine Nuss', 'träumt vom Frühling'],
          wo: ['im Laub', 'unter dem Holzstapel', 'hinter dem Zaun', 'in der Gartenecke'] }
      },
      {
        marke: '🐭',
        brief: {
          von: 'anselm',
          text: 'In der Mühle stapeln sich die Säcke bis unter das Dach. Das Mehl muss für den ganzen Winter reichen. Natürlich wissen das auch die Mäuse. Aber meine Katze Minka passt gut auf. Sie schläft am liebsten oben auf dem höchsten Sack. Am Abend hat sie dann eine weiße Nase, genau wie ich.',
          frage: 'Welchen Namen würdest du einer Katze geben?',
          wahl: ['Ich würde sie Minka nennen.', 'Meine Katze würde Flocke heißen.', 'Ich würde sie Tiger nennen.'],
          start: 'Meine Katze würde',
          woerter: ['Minka', 'Flocke', 'Tiger', 'Luna', 'Mimi', 'heißen']
        },
        kapitel: {
          titel: 'Unter dem Holzstapel',
          text: 'Der kleine Igel tappt zum Holzstapel hinter der Scheune. Darunter ist es trocken und still. Er schiebt die Nase in eine Lücke. Da piepst es: „Halt! Hier wohne ich schon.“ Eine Maus schaut heraus. Hinter ihr liegen Körner, Nüsse und Samen, ein ganzer Berg. „Das ist mein Vorrat für den Winter“, sagt sie stolz. „Für dich ist hier kein Platz mehr.“ Der Igel schnauft. „Ich brauche keinen Vorrat. Ich brauche nur ein Bett.“ „Dann frag das Eichhörnchen“, sagt die Maus. „Es wohnt in der alten Eiche.“',
          frage: { q: 'Wer wohnt unter dem Holzstapel?', opts: ['eine Maus', 'ein Frosch', 'ein Käfer'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'hanne', anlass: 'Bäuerin Hanne braucht zwei Schilder für die Kisten im Keller.', texte: ['Äpfel vom Herbst', 'Kartoffeln vom Acker'] }
      },
      {
        marke: '🐿️',
        brief: {
          von: 'agathe',
          text: 'In meinem Garten räume ich im Herbst nicht alles auf. Die trockenen Stängel lasse ich stehen. In ihnen schlafen kleine Käfer den ganzen Winter. Die Samen oben sind Futter für die Meisen. Heute hing ein Distelfink kopfüber an einer Distel. Er hat gefrühstückt, und ich habe ihm zugeschaut.',
          frage: 'Was möchtest du einmal pflanzen?',
          wahl: ['Ich möchte Sonnenblumen pflanzen.', 'Ich möchte Erdbeeren pflanzen.', 'Ich möchte einen Apfelbaum pflanzen.'],
          start: 'Pflanzen möchte ich',
          woerter: ['Sonnenblumen', 'Erdbeeren', 'Apfelbaum', 'Karotten', 'Kräuter', 'Kürbis']
        },
        kapitel: {
          titel: 'Hoch oben in der Eiche',
          text: 'Die alte Eiche steht am Rand der Wiese. Hoch oben in den Ästen hängt eine Kugel aus Zweigen und Moos. Das Eichhörnchen schaut heraus. „Ein Bett suchst du?“, ruft es herunter. „Mein Kobel ist weich und warm. Aber kannst du klettern?“ Der kleine Igel schaut den dicken Stamm hinauf. Er schüttelt den Kopf. „Schade“, sagt das Eichhörnchen. „Ich schlafe auch nicht den ganzen Winter. Ich muss immer wieder nach meinen Nüssen sehen.“ Es zeigt zum Garten hinüber. „Frag doch die Kröte am Komposthaufen.“',
          frage: { q: 'Wie heißt das Nest vom Eichhörnchen?', opts: ['Horst', 'Bau', 'Kobel'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🦔', t: 'der Igel' }, { e: '🐿️', t: 'das Eichhörnchen' }, { e: '🐭', t: 'die Maus' }, { e: '🐸', t: 'der Frosch' }, { e: '🦉', t: 'die Eule' }, { e: '🐌', t: 'die Schnecke' }],
          wo: [{ e: '🍂', t: 'im Laub' }, { e: '🌳', t: 'in der Eiche' }, { e: '🏡', t: 'im Garten' }, { e: '🧺', t: 'im Korb' }, { e: '🌧️', t: 'im Regen' }, { e: '🏚️', t: 'in der Scheune' }],
          ding: [{ e: '🌰', t: 'eine Nuss' }, { e: '🛏️', t: 'ein Bett' }, { e: '🍎', t: 'einen Apfel' }, { e: '🧦', t: 'eine Socke' }, { e: '🔦', t: 'eine Lampe' }, { e: '🍯', t: 'einen Honigtopf' }] }
      },
      {
        marke: '🐸',
        brief: {
          von: 'gesa',
          text: 'Über meinem Ofen hängen lange Schnüre mit Apfelringen. Ich habe die Äpfel in dünne Scheiben geschnitten und aufgefädelt. In der warmen Luft trocknen sie langsam. Nach ein paar Tagen sind sie weich wie Leder und ganz süß. Im Winter stecke ich sie den Kindern in die Taschen. Ein paar nasche ich aber schon jetzt.',
          frage: 'Was naschst du gern?',
          wahl: ['Ich nasche gern Apfelringe.', 'Am liebsten nasche ich Nüsse.', 'Ich nasche gern ein Stück Schokolade.'],
          start: 'Ich nasche gern',
          woerter: ['Apfelringe', 'Nüsse', 'Rosinen', 'Kekse', 'Beeren', 'Schokolade']
        },
        kapitel: {
          titel: 'Die Kröte gräbt',
          text: 'Am Komposthaufen dampft die Erde ein wenig. Dort sitzt eine dicke Kröte und gräbt mit den Hinterbeinen. Langsam sinkt sie rückwärts in den Boden. „Ein Bett?“, quakt sie leise. „Ich grabe mir meins selbst. Tief unten friert es nicht.“ Der kleine Igel kratzt an der Erde. Sie ist schwer und nass. So tief kann er nicht graben. „Jeder schläft auf seine Art“, sagt die Kröte freundlich. Schon ist nur noch ihr Kopf zu sehen. „Such dir etwas Trockenes mit viel Laub.“ Dann ist sie verschwunden.',
          frage: { q: 'Womit gräbt die Kröte?', opts: ['mit der Nase', 'mit den Hinterbeinen', 'mit einem Stock'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Hamster hamstern heimlich Haselnüsse hinterm Haus.', 'Im raschelnden Laub rascheln rasch runde Igel.'] }
      },
      {
        marke: '🌧️',
        brief: {
          von: 'jost',
          text: 'Heute habe ich meine Honiggläser ins Regal geräumt. Der helle Honig ist vom Frühling, der dunkle vom Wald. Wenn die Sonne darauf scheint, leuchten sie wie kleine Lampen. Auch die Bienen haben ihren Vorrat im Stock. Ich lege mein Ohr an den Kasten und höre ein leises Summen. Dann weiß ich, dass alles gut ist.',
          frage: 'Was hörst du, wenn du ganz leise bist?',
          wahl: ['Ich höre die Uhr ticken.', 'Ich höre den Wind am Fenster.', 'Ich höre mein Herz klopfen.'],
          start: 'Ganz leise höre ich',
          woerter: ['Uhr', 'Wind', 'Herz', 'Regen', 'Vögel', 'Atem']
        },
        kapitel: {
          titel: 'Regen in der Nacht',
          text: 'Es beginnt zu regnen. Die Tropfen sind kalt und schwer. Der kleine Igel tappt am Zaun entlang, und seine Füße werden müde. Der Holzstapel gehört der Maus. Der Kobel hängt zu hoch, und die Erde ist zu nass. Ob es für ihn gar kein Bett gibt? Er duckt sich unter ein großes Blatt und wartet. Der Wind rüttelt an den kahlen Ästen. Da weht ihm ein Duft in die Nase. Es riecht nach trockenem Laub, ganz in der Nähe. Der kleine Igel hebt die Schnauze und schnuppert.',
          frage: { q: 'Wonach riecht es in der Nähe?', opts: ['nach trockenem Laub', 'nach frischem Brot', 'nach Rauch'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Igel', 'Laub', 'Regen', 'Bett'], satz: 'Der Igel sucht ein Bett.' }
      },
      {
        marke: '🏡',
        brief: {
          von: 'grete',
          text: 'In meiner Kammer stehen drei Körbe voll Wolle. Das ist mein Vorrat für die langen Abende. Wenn es draußen stürmt, setze ich mich ans Spinnrad. Dann wird aus der Wolle ein langer Faden. Und während das Rad sich dreht, fällt mir immer ein Märchen ein. Welches, verrate ich dir ein andermal.',
          frage: 'Wovon soll ein Märchen handeln, das dir gefällt?',
          wahl: ['Es soll von einem Drachen handeln.', 'Es soll von einer Prinzessin handeln.', 'Es soll von klugen Tieren handeln.'],
          start: 'Mein Märchen handelt von',
          woerter: ['Drachen', 'Prinzessin', 'Tieren', 'Zwergen', 'Wald', 'König']
        },
        kapitel: {
          titel: 'Ein Haufen in der Gartenecke',
          text: 'Der Duft führt den kleinen Igel durch ein Loch im Zaun. In der Gartenecke steht ein großer Haufen unter dem Haselstrauch. Er ist aus Laub und Zweigen, und obenauf liegt ein Brett. Der Igel schnuppert ringsum. Hier wohnt keine Maus und keine Kröte. Hier wohnt noch niemand. Er schiebt sich zwischen die Blätter. Drinnen ist es trocken, und kein Wind kommt herein. Der kleine Igel dreht sich im Kreis, immer wieder. So drückt er eine runde Höhle ins Laub. Sie passt genau.',
          frage: { q: 'Was liegt oben auf dem Haufen?', opts: ['ein Stein', 'ein Sack', 'ein Brett'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'jakob', botschaft: 'LASS DAS LAUB LIEGEN' }
      },
      {
        marke: '🦔',
        brief: {
          von: 'rosa',
          text: 'Heute habe ich drei große Töpfe aus dem Ofen geholt. Sie sind für das Sauerkraut im Dorf. In jeden Topf passt ein ganzer Berg Kohl. Der Kohl wird fein geschnitten und mit Salz gestampft. Dann ruht er viele Wochen unter einem schweren Deckel. Im Winter schmeckt er sauer und frisch.',
          frage: 'Welches Gemüse isst du gern?',
          wahl: ['Ich esse gern Karotten.', 'Am liebsten mag ich Gurken.', 'Ich mag Kartoffeln sehr gern.'],
          start: 'Gern esse ich',
          woerter: ['Karotten', 'Gurken', 'Kartoffeln', 'Erbsen', 'Tomaten', 'Kohl']
        },
        kapitel: {
          titel: 'Schlaf gut bis zum Frühling',
          text: 'Am Morgen ist der Garten weiß vom Reif. Till und {name} gehen mit Opa Jakob zur Gartenecke. Im Reif führt eine Spur aus winzigen Tritten zum Laubhaufen. {name} schnuppert und bleibt ganz still stehen. „Pst“, flüstert Opa Jakob. „Nun wohnt hier jemand.“ Till strahlt. „Dafür war der Haufen also!“ Tief im Laub liegt der kleine Igel, rund wie eine Kugel. Sein Herz schlägt langsam, und er atmet kaum. Er hört die drei nicht mehr. Er schläft schon und träumt vom Frühling. „Schlaf gut“, flüstert Till.',
          frage: { q: 'Was führt zum Laubhaufen?', opts: ['eine Spur im Reif', 'ein langer Faden', 'ein Weg aus Steinen'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Am Laubhaufen', rollen: ['Till', 'Opa Jakob'],
          zeilen: [[0, 'Opa Jakob, darf ich einmal hineinschauen?'], [1, 'Lieber nicht. Der Igel braucht jetzt Ruhe.'],
            [0, 'Schläft er wirklich den ganzen Winter?'], [1, 'Ja, bis die Sonne wieder wärmt.'],
            [0, 'Hat er denn gar keinen Hunger?'], [1, 'Nein. Er hat sich im Herbst rund gefressen.'],
            [0, 'Dann passe ich auf seinen Haufen auf.'], [1, 'Gut so. Und im Frühling begrüßen wir ihn.']] }
      }
    ]
  };

  /* ---- Woche 13: Adventskranz binden ---- */
  P.wochen.wk_he13 = {
    serie: 'Die vierte Kerze',
    tage: [
      {
        marke: '🌲',
        brief: {
          von: 'agathe',
          text: 'Heute riechen meine Hände nach Harz. Opa Jakob hat mir einen Arm voll Tannenzweige gebracht. Ich habe sie auf dem Küchentisch sortiert. Die langen sind für den Kranz, die kurzen für kleine Sträuße. Einen Zweig habe ich über die Tür gehängt. Jetzt duftet es schon beim Hereinkommen nach Wald.',
          frage: 'Wonach duftet es bei dir zu Hause im Advent?',
          wahl: ['Bei uns duftet es nach Plätzchen.', 'Bei uns duftet es nach Tannenzweigen.', 'Bei uns duftet es nach Orangen.'],
          start: 'Bei uns duftet es nach',
          woerter: ['Plätzchen', 'Tannen', 'Orangen', 'Zimt', 'Bratapfel', 'Honig']
        },
        kapitel: {
          titel: 'Nur drei Kerzen',
          text: 'In Oma Gretes Stube duftet es nach Tannengrün. Bäuerin Hanne bindet einen großen Kranz für das ganze Dorf. Zweig um Zweig legt sie um den Ring aus Stroh. Till reicht ihr die Zweige, und {name} schaut zu. Da klopft es. Imker Jost kommt herein und stellt Kerzen auf den Tisch. Sie sind gelb wie Honig. Till zählt: eins, zwei, drei. „Es fehlt eine“, sagt er. Jost nickt traurig. „Mein Wachs hat nur für drei gereicht.“ Alle schauen auf den Kranz. Ein Adventskranz braucht doch vier Kerzen.',
          frage: { q: 'Woraus ist der Ring für den Kranz?', opts: ['aus Stroh', 'aus Draht', 'aus Holz'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Der Kranz wird rund', rollen: ['Bäuerin Hanne', 'Till'],
          zeilen: [[0, 'Till, reichst du mir den nächsten Zweig?'], [1, 'Hier, ein langer. Der duftet besonders gut.'],
            [0, 'Danke. Nun halte bitte den Draht fest.'], [1, 'So? Meine Finger kleben schon vom Harz.'],
            [0, 'Das gehört dazu. Gleich ist er rund.'], [1, 'Er sieht aus wie ein grünes Rad.'],
            [0, 'Und bald trägt er vier Lichter.'], [1, 'Dann zähle ich jeden Tag die Kerzen.']] }
      },
      {
        marke: '🧺',
        brief: {
          von: 'konrad',
          text: 'Heute habe ich etwas ganz Feines geschmiedet. Es sind kleine Teller aus Eisen mit einem Dorn in der Mitte. Darauf steckt man die Kerzen für den Kranz. So stehen sie fest, und kein Wachs tropft auf die Zweige. Meine großen Hände mussten dabei sehr vorsichtig sein. Der Hammer war heute ganz leise.',
          frage: 'Womit gehst du ganz vorsichtig um?',
          wahl: ['Vorsichtig bin ich mit Gläsern.', 'Vorsichtig bin ich mit rohen Eiern.', 'Vorsichtig bin ich mit kleinen Tieren.'],
          start: 'Vorsichtig bin ich',
          woerter: ['mit', 'Gläsern', 'Eiern', 'Tieren', 'Blumen', 'Büchern']
        },
        kapitel: {
          titel: 'Tills Einfall',
          text: 'Till kann den ganzen Abend an nichts anderes denken. Auf dem Küchenbrett zu Hause steht ein alter Kerzenstummel. Am Morgen bringt er ihn zu Imker Jost. Jost wiegt den Stummel in der Hand. „Das ist lieb von dir“, sagt er. „Aber für eine ganze Kerze ist es viel zu wenig.“ Till lässt den Kopf hängen. Dann schaut er auf. „Und wenn jedes Haus im Dorf einen Stummel gibt?“ Jost überlegt. Langsam beginnt er zu lächeln. „Dann könnte es reichen.“ Till holt einen Korb. {name} wartet schon an der Tür.',
          frage: { q: 'Was holt Till für die Stummel?', opts: ['einen Sack', 'eine Kiste', 'einen Korb'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'WER HAT NOCH WACHS' }
      },
      {
        marke: '🚪',
        brief: {
          von: 'ida',
          text: 'Für die Kränze im Dorf webe ich rotes Band. Mein Bandwebstuhl ist so klein, dass er auf den Tisch passt. Das Band wächst langsam, jeden Tag eine Armlänge. Gestern kam die Katze und wollte damit spielen. Nun liegt die Rolle sicher oben im Regal. Bald hängt an jeder Tür eine rote Schleife.',
          frage: 'Womit schmückt ihr zu Hause die Fenster?',
          wahl: ['Wir schmücken mit Sternen aus Papier.', 'Wir schmücken mit grünen Zweigen.', 'Wir schmücken mit bunten Bildern.'],
          start: 'Wir schmücken mit',
          woerter: ['Sternen', 'Zweigen', 'Bändern', 'Lichtern', 'Bildern', 'Papier']
        },
        kapitel: {
          titel: 'Von Tür zu Tür',
          text: 'Zuerst klopft Till am Backhaus. Müllerin Gesa gibt ihm einen weißen Stummel vom Fensterbrett. „Der hat mir an vielen frühen Morgen geleuchtet“, sagt sie. In der Schmiede kramt Konrad einen dicken gelben Stummel hervor. Weberin Ida schenkt ihm einen roten. Er lag neben ihrem Webstuhl. Bei jedem Haus wird der Korb ein wenig schwerer. {name} ist immer schon an der nächsten Tür. Till staunt. Jeder Stummel sieht anders aus. Und jeder hat schon einmal einen Abend hell gemacht. Aber reicht das für eine ganze Kerze?',
          frage: { q: 'Welche Farbe hat der Stummel von Weberin Ida?', opts: ['blau', 'rot', 'grün'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Imker', 'Die Katze', 'Das Kind', 'Oma Grete'],
          tut: ['bindet einen Kranz', 'sucht eine Kerze', 'backt Plätzchen', 'wartet auf den Advent'],
          wo: ['in der Stube', 'am Fenster', 'vor der Haustür', 'unter dem Tannenbaum'] }
      },
      {
        marke: '🏮',
        brief: {
          von: 'rosa',
          text: 'Ich habe heute kleine Sterne aus Ton ausgestochen. In jeden Stern bohre ich oben ein Loch für den Faden. Nach dem Brennen sind sie hell und hart. Wenn zwei aneinanderstoßen, klingt es ganz fein. Ich hänge sie an einen Zweig am Fenster. Der Wind macht dann die Musik dazu.',
          frage: 'Welche Form magst du besonders gern?',
          wahl: ['Ich mag Sterne am liebsten.', 'Am schönsten finde ich Herzen.', 'Ich mag den runden Mond.'],
          start: 'Am liebsten mag ich',
          woerter: ['Sterne', 'Herzen', 'Mond', 'Kreise', 'Blumen', 'Tannen']
        },
        kapitel: {
          titel: 'Der Korb wird schwer',
          text: 'Am Nachmittag geht Till weiter durch das Dorf. Töpferin Rosa legt einen Stummel dazu, der noch in einer kleinen Tonschale klebt. Müller Anselm bringt einen aus der Mühle. Er ist ganz mit Mehl bestäubt. Kräuterfrau Agathe hat gleich zwei. Sie duften ein wenig nach Kräutern. Zuletzt kommt Postbote Emil den Weg herauf. Er öffnet seine kleine Laterne und nimmt den Rest der Kerze heraus. „Die hat mir jeden dunklen Morgen den Weg gezeigt“, sagt er. Nun ist der Korb halb voll. Till trägt ihn stolz zu Imker Jost.',
          frage: { q: 'Womit ist der Stummel aus der Mühle bestäubt?', opts: ['mit Mehl', 'mit Sand', 'mit Asche'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'jost', anlass: 'Imker Jost braucht zwei Schilder für seine Werkstatt.', texte: ['Kerzen aus Bienenwachs', 'Wachsreste bitte hier'] }
      },
      {
        marke: '🐝',
        brief: {
          von: 'emil',
          text: 'Meine Posttasche wird jeden Tag schwerer. Die Leute schicken schon die ersten Päckchen auf die Reise. Manche sind so gut verschnürt, dass ich staune. Eines hat heute nach Zimt geduftet. Ich habe unterwegs nur einmal daran gerochen, ehrlich. Ich bringe alles heil an, auch wenn es mich neugierig macht.',
          frage: 'Wem würdest du gern ein Päckchen schicken?',
          wahl: ['Ich schicke ein Päckchen an Oma.', 'Ich schicke eines an meine Tante.', 'Ich schicke eines an Opa.'],
          start: 'Mein Päckchen bekommt',
          woerter: ['Oma', 'Opa', 'Tante', 'Onkel', 'Mama', 'Papa']
        },
        kapitel: {
          titel: 'Es fehlt ein kleines Stück',
          text: 'Imker Jost legt alle Stummel auf seine Waage. Er schiebt das Gewicht hin und her. Dann schüttelt er den Kopf. „Fast“, sagt er. „Es fehlt nur noch ein kleines Stück.“ Till schaut in den leeren Korb. Er war doch bei jedem Haus! {name} schaut ihn fragend an. Da fällt es Till ein. In seiner Laterne vom Martinsabend steckt noch eine halbe Kerze. Es ist seine liebste. Einen Augenblick zögert er. Dann holt er sie und legt sie auf die Waage. Jost schaut auf den Zeiger und strahlt. „Jetzt reicht es!“',
          frage: { q: 'Wo steckt Tills halbe Kerze?', opts: ['in seiner Tasche', 'in seiner Laterne', 'in der Truhe'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Im dichten Fichtendickicht nicken dicke Fichten tüchtig.', 'Zwanzig Zapfen zieren zehn zarte Zweige.'] }
      },
      {
        marke: '🍯',
        brief: {
          von: 'gesa',
          text: 'Heute habe ich den Teig für die Lebkuchen angerührt. Honig, Mehl und viele Gewürze sind darin. Backen kann ich ihn aber noch nicht. Der Teig muss erst lange im kühlen Keller ruhen. Dabei wird er immer besser. Warten gehört eben zum Advent, sogar beim Backen.',
          frage: 'Worauf freust du dich gerade am meisten?',
          wahl: ['Ich freue mich auf den Schnee.', 'Ich freue mich auf das Backen.', 'Ich freue mich auf Weihnachten.'],
          start: 'Ich freue mich auf',
          woerter: ['Schnee', 'Advent', 'Weihnachten', 'Plätzchen', 'Ferien', 'Besuch']
        },
        kapitel: {
          titel: 'Wachs im Topf',
          text: 'In Josts Werkstatt steht ein Topf im heißen Wasserbad. Till und {name} schauen von der Bank aus zu. Ein Stummel nach dem anderen sinkt hinein und wird weich. Das Wachs schmilzt, und die Farben fließen ineinander. Jost fischt die alten Dochte heraus. Dann gießt er das Wachs langsam in eine hohe Form. In der Mitte hängt ein neuer Docht. „Jetzt muss sie über Nacht fest werden“, sagt er. Till möchte am liebsten hierbleiben und warten. Welche Farbe die neue Kerze wohl hat? Das sieht er erst morgen.',
          frage: { q: 'Was fischt Jost aus dem Wachs?', opts: ['einen Löffel', 'ein Blatt', 'die alten Dochte'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '👵', t: 'die Oma' }, { e: '🐝', t: 'die Biene' }, { e: '🐈', t: 'die Katze' }, { e: '🧒', t: 'das Kind' }, { e: '🦌', t: 'das Reh' }, { e: '🐭', t: 'die Maus' }],
          wo: [{ e: '🌲', t: 'im Tannenwald' }, { e: '🏠', t: 'in der Stube' }, { e: '🚪', t: 'vor der Tür' }, { e: '⭐', t: 'unter den Sternen' }, { e: '🧺', t: 'im Korb' }, { e: '🌙', t: 'im Mondlicht' }],
          ding: [{ e: '🕯️', t: 'eine Kerze' }, { e: '🎀', t: 'eine Schleife' }, { e: '🌟', t: 'einen Stern' }, { e: '🍪', t: 'einen Keks' }, { e: '🎁', t: 'ein Päckchen' }, { e: '🔔', t: 'eine Glocke' }] }
      },
      {
        marke: '🕯️',
        brief: {
          von: 'grete',
          text: 'Ich habe die Schachtel mit den Strohsternen vom Schrank geholt. Manche hat schon meine Mutter gebastelt. Ein Stern war zerdrückt, den habe ich mit einem Faden geflickt. Jetzt liegen alle auf meinem Tisch und warten. Noch hänge ich sie nicht auf. Aber ich schaue sie jeden Abend an und freue mich.',
          frage: 'Welche alte Sache hast du besonders lieb?',
          wahl: ['Ich habe meinen alten Teddy lieb.', 'Ich mag mein altes Bilderbuch.', 'Ich liebe meine alte Decke.'],
          start: 'Lieb habe ich',
          woerter: ['Teddy', 'Puppe', 'Buch', 'Decke', 'Kissen', 'Spieluhr']
        },
        kapitel: {
          titel: 'Die Kerze aus dem ganzen Dorf',
          text: 'Am Morgen löst Imker Jost die Kerze aus der Form. Sie ist dick und ein wenig schief. Ihre Farbe ist warm und braun wie Lebkuchen. Till trägt sie vorsichtig in Oma Gretes Stube. Dort steckt Hanne sie zu den drei gelben Kerzen auf den Kranz. „Nur zur Probe“, sagt Jost und zündet sie an. Die Flamme brennt ruhig und hell. „In ihr steckt Licht aus jedem Haus“, sagt Oma Grete leise. Dann pustet Jost sie wieder aus. „Am ersten Advent soll sie als Erste brennen.“ Till und {name} können es kaum erwarten.',
          frage: { q: 'Welche Farbe hat die neue Kerze?', opts: ['braun wie Lebkuchen', 'weiß wie Schnee', 'grün wie Tannen'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Kranz', 'Kerze', 'Wachs', 'Docht'], satz: 'Die Kerze brennt hell.' }
      }
    ]
  };

  /* ---- Zwischentage im Herbst (Ende November): Vorfreude auf den Advent ---- */
  P.zwischen.herbst = [
    {
      marke: '🍎',
      brief: {
        von: 'jakob',
        text: 'In meiner Werkstatt liegt Holz für einen Stern. Ich säge fünf Zacken aus und schleife sie glatt. Das Holz kommt von dem alten Birnbaum aus meinem Garten. Es ist hell und riecht ein wenig süß. Bis der Advent beginnt, will ich fertig sein. Dann hängt der Stern über meiner Tür.',
        frage: 'Was hängt oder steht an eurer Haustür?',
        wahl: ['An unserer Tür hängt ein Kranz.', 'Vor unserer Tür steht eine Bank.', 'An unserer Tür hängt eine Glocke.'],
        start: 'An unserer Tür',
        woerter: ['hängt', 'steht', 'Kranz', 'Stern', 'Glocke', 'Schild']
      },
      kapitel: {
        titel: 'Der Duft aus dem Backhaus',
        text: 'An einem grauen Nachmittag zieht ein Duft durch das Dorf. Er riecht nach Äpfeln, Zimt und Honig. Till schnuppert am Gartentor, und {name} schnuppert auch. Der Duft führt die beiden die Gasse hinunter. Vor dem Backhaus stehen schon Opa Jakob und Postbote Emil. Alle sind ihrer Nase gefolgt. Da geht die Tür auf. Müllerin Gesa trägt ein Blech mit Bratäpfeln heraus. „Die sind noch nicht für das Fest“, sagt sie. „Die sind für die Vorfreude.“ Jeder bekommt einen auf einem kleinen Teller. Till pustet, kostet und schließt die Augen. So schmeckt also das Warten.',
        frage: { q: 'Was trägt Gesa aus dem Backhaus?', opts: ['ein Blech mit Bratäpfeln', 'einen Korb mit Brot', 'einen Topf Suppe'], ok: 0 }
      },
      spiel: { typ: 'geheim', von: 'gesa', botschaft: 'FOLGE DEINER NASE' }
    },
    {
      marke: '⭐',
      brief: {
        von: 'emil',
        text: 'Noch ist kein Advent, aber ich merke ihn schon. In vielen Fenstern liegt Tannengrün. Vor dem Backhaus bleibe ich länger stehen als sonst. Und in meiner Tasche steckt die erste Karte mit einem Stern darauf. Ich trage sie besonders vorsichtig. Vorfreude ist ein leichtes Gepäck.',
        frage: 'Woran merkst du, dass der Advent kommt?',
        wahl: ['Ich merke es an den Lichtern.', 'Es riecht überall nach Plätzchen.', 'Wir singen schon die ersten Lieder.'],
        start: 'Ich merke es an',
        woerter: ['Lichtern', 'Plätzchen', 'Liedern', 'Sternen', 'Zweigen', 'den']
      },
      kapitel: {
        titel: 'Ein Stern für das Fenster',
        text: 'Oma Grete legt acht gelbe Blätter aus dünnem Papier auf den Tisch. „Daraus falten wir einen Stern“, sagt sie. Till faltet jede Ecke ganz genau. Es dauert lange, und {name} schaut geduldig zu. Dann klebt Oma Grete die acht Zacken zusammen. Till ist ein wenig enttäuscht. Der Stern sieht blass aus, fast wie gar nichts. „Warte bis morgen“, sagt Oma Grete und klebt ihn ans Fenster. Am Morgen scheint die Sonne durch das Papier. Nun leuchtet der Stern wie Gold, mit einem feinen Muster darin. Der Advent kann kommen.',
        frage: { q: 'Wie viele Zacken hat der Stern?', opts: ['fünf', 'acht', 'zwölf'], ok: 1 }
      },
      spiel: { typ: 'satzbau', wer: ['Der Stern', 'Die Maus', 'Oma Grete', 'Das Kind'],
        tut: ['leuchtet', 'wartet', 'singt leise', 'träumt vom Advent'],
        wo: ['am Fenster', 'im Backhaus', 'unter dem Dach', 'in der Stube'] }
    }
  ];
})(window.L = window.L || {});
