/* Lieschen – Tagespost: Frühling, Wochen 1–7 (wk_fr01 … wk_fr07). Format: docs/TAGESPOST.md */
(function (L) {
  'use strict';
  var P = L.post = L.post || {};
  P.wochen = P.wochen || {};

  /* ---- wk_fr01: Erwachen – Weidenkätzchen und Märzenbecher ---- */
  P.wochen.wk_fr01 = {
    serie: 'Die Königin im Schnee',
    tage: [
      {
        marke: '🌱',
        brief: {
          von: 'agathe',
          text: 'Heute habe ich die ersten Märzenbecher gesehen. Sie stehen am Zaun, wo der Schnee schon fort ist. Ihre weißen Glöckchen haben kleine grüne Tupfen. Ich habe mich ins Gras gekniet und sie lange angeschaut. Pflücken mag ich sie nicht. Sie sollen für alle läuten.',
          frage: 'Welche Blume magst du besonders gern?',
          wahl: ['Ich mag Schneeglöckchen besonders gern.', 'Am liebsten mag ich Sonnenblumen.', 'Ich mag Gänseblümchen am liebsten.'],
          start: 'Meine liebste Blume ist',
          woerter: ['Tulpe', 'Rose', 'Veilchen', 'Sonnenblume', 'gelb', 'duftet']
        },
        kapitel: {
          titel: 'Etwas Pelziges im Schnee',
          text: 'Unter der alten Weide liegt noch ein Rest Schnee. Daneben blühen schon die ersten Märzenbecher. Till und {name} gehen über die nasse Wiese. Da bleibt {name} stehen und schaut auf den Schnee. Dort sitzt etwas Dunkles und Pelziges, so groß wie eine Haselnuss. Till beugt sich hinunter. Es ist eine dicke Hummel mit gelben Streifen. Sie rührt sich nicht, nur ein Bein zuckt ein wenig. „Sie friert“, flüstert Till. „Was machen wir nur?“ Da fällt ihm Imker Jost ein. Der weiß alles über Bienen und Hummeln.',
          frage: { q: 'Was sitzt auf dem Schnee?', opts: ['ein Käfer', 'eine dicke Hummel', 'eine Maus'], ok: 1 }
        },
        spiel: { typ: 'geheim', von: 'agathe', botschaft: 'DER FRÜHLING IST WACH' }
      },
      {
        marke: '🐝',
        brief: {
          von: 'hanne',
          text: 'Meine Hühner dürfen wieder auf die Wiese. Der Schnee ist fast fort, und die Erde ist weich. Nun scharren und picken sie den ganzen Tag. Die braune Henne hat heute einen dicken Wurm gefunden. Da sind alle anderen hinter ihr hergerannt. Ich musste so lachen.',
          frage: 'Worüber hast du zuletzt gelacht?',
          wahl: ['Ich habe über einen Witz gelacht.', 'Ich habe über unsere Katze gelacht.', 'Ich habe beim Spielen viel gelacht.'],
          start: 'Ich habe gelacht über',
          woerter: ['Witz', 'Katze', 'Hund', 'Spiel', 'Freunde', 'lustig']
        },
        kapitel: {
          titel: 'Bei Imker Jost',
          text: 'Till schiebt ein trockenes Blatt unter die Hummel. Ganz langsam trägt er sie zu Imker Jost. Jost setzt seine Brille auf und schaut lange. „Das ist eine Königin“, sagt er ruhig. „Sie hat den ganzen Winter allein in der Erde geschlafen. Jetzt ist sie wach, aber ihr ist kalt. Und sie hat großen Hunger.“ Er rührt ein wenig Zucker in warmes Wasser. Einen Tropfen davon gibt er auf einen Löffel. Den Löffel legt er dicht vor die Hummel. „Nun warten wir“, sagt Jost. „Mit Hummeln braucht man Geduld.“',
          frage: { q: 'Wo hat die Hummel im Winter geschlafen?', opts: ['in der Erde', 'im Bienenkorb', 'unter dem Dach'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Hummel', 'Löffel', 'Zucker', 'Winter'], satz: 'Die Hummel hat Hunger.' }
      },
      {
        marke: '🥄',
        brief: {
          von: 'anselm',
          text: 'Der Bach ist wach geworden. Das Eis ist fort, und das Wasser rauscht wieder. Heute früh hat sich mein Mühlrad zum ersten Mal gedreht. Es knarrte wie ein alter Mann beim Aufstehen. Jetzt klappert es den ganzen Tag. Das ist für mich die schönste Musik.',
          frage: 'Welches Geräusch hörst du gern?',
          wahl: ['Ich höre gern den Regen am Fenster.', 'Ich höre gern die Vögel am Morgen.', 'Am liebsten höre ich Musik.'],
          start: 'Ich höre gern',
          woerter: ['Regen', 'Vögel', 'Musik', 'Wind', 'Glocken', 'leise']
        },
        kapitel: {
          titel: 'Ein süßer Tropfen',
          text: 'Lange geschieht nichts. Dann streckt die Hummel einen dünnen Rüssel aus. Sie trinkt den süßen Tropfen bis zum letzten Rest. Nun beginnt sie am ganzen Leib zu zittern. „Hat sie Angst?“, fragt Till. Jost schüttelt den Kopf. „Sie zittert sich warm. Erst dann kann sie fliegen.“ Auf einmal brummt es tief. Die Hummel hebt ab und fliegt eine wackelige Runde. Dann brummt sie geradewegs zur alten Weide. Dort leuchten die Kätzchen gelb in der Sonne. Die Hummel landet mitten im Blütenstaub. {name} schaut ihr staunend nach.',
          frage: { q: 'Wohin fliegt die Hummel?', opts: ['zum Backhaus', 'in den Wald', 'zur alten Weide'], ok: 2 }
        },
        spiel: { typ: 'zunge', verse: ['Hundert hungrige Hummeln brummen hinter Hannes Haus.', 'Weiche Weidenkätzchen wiegen sich im warmen Wind.'] }
      },
      {
        marke: '❄️',
        brief: {
          von: 'grete',
          text: 'Heute früh lag noch einmal Schnee auf dem Fensterbrett. Der Winter winkt uns wohl zum Abschied. Ich habe den Ofen geheizt und dicke Socken angezogen. Am Fenster steht ein Topf mit Kresse. Die kleinen grünen Blätter wachsen jeden Tag ein Stück. So habe ich den Frühling schon in der Stube.',
          frage: 'Was ziehst du an, wenn es draußen kalt ist?',
          wahl: ['Ich ziehe meine dicke Jacke an.', 'Ich trage Mütze und Schal.', 'Ich ziehe warme Socken an.'],
          start: 'Bei Kälte trage ich',
          woerter: ['Jacke', 'Mütze', 'Schal', 'Socken', 'Stiefel', 'warm']
        },
        kapitel: {
          titel: 'Noch einmal Schnee',
          text: 'In der Nacht dreht der Wind. Am Morgen ist die Wiese wieder weiß. Auf jedem Weidenkätzchen sitzt eine kleine Mütze aus Schnee. Till steht unter dem Baum und lauscht. Kein Brummen ist zu hören. Auch {name} sucht überall, im Gras und zwischen den Märzenbechern. Die Blumen lassen ihre weißen Glöckchen hängen. „Wo ist unsere Königin?“, fragt Till leise. „Ob sie wieder friert?“ Er hat Zucker und einen Löffel in der Tasche. Aber die Hummel ist nirgends zu sehen. Mit schwerem Herzen geht Till nach Hause.',
          frage: { q: 'Was sitzt auf jedem Weidenkätzchen?', opts: ['ein Tropfen Tau', 'eine Mütze aus Schnee', 'eine Biene'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Hummel', 'Der Imker', 'Das Weidenkätzchen', 'Die Amsel'],
          tut: ['schläft', 'brummt ein Lied', 'sucht die Sonne', 'wartet auf den Frühling'],
          wo: ['im Schnee', 'unter der Weide', 'auf dem Dach', 'hinter der Hecke'] }
      },
      {
        marke: '🌿',
        brief: {
          von: 'till',
          text: 'Ich habe ein Rätsel für dich. Es hängt am Zweig und ist weich wie Fell. Es miaut nicht und fängt keine Maus. Weißt du es schon? Es ist ein Weidenkätzchen! Ich habe eines ganz sacht mit dem Finger gestreichelt.',
          frage: 'Was fühlt sich für dich schön weich an?',
          wahl: ['Mein Kissen ist schön weich.', 'Das Fell von einer Katze ist weich.', 'Meine Decke ist ganz weich.'],
          start: 'Schön weich ist',
          woerter: ['Kissen', 'Decke', 'Fell', 'Wolle', 'Moos', 'kuschelig']
        },
        kapitel: {
          titel: 'Die Schere bleibt in der Schürze',
          text: 'Am Gartentor trifft Till die Kräuterfrau Agathe. Er erzählt ihr von der Hummel. Agathe nickt. „Wenn es kalt wird, kriecht sie unter Moos und Laub. Dort wartet sie auf die Sonne.“ Da kommt Müllerin Gesa mit einer Schere über die Wiese. Sie will Weidenzweige für das Fenster im Backhaus schneiden. „Bitte warte!“, ruft Till. „Die Kätzchen sind das Frühstück für unsere Königin.“ Gesa schaut hinauf in den Baum. Dann steckt sie die Schere in die Schürze. „Das wusste ich nicht“, sagt sie. Sie hebt nur einen Zweig auf, den der Schnee abgebrochen hat.',
          frage: { q: 'Was will Gesa schneiden?', opts: ['Weidenzweige', 'Rosen', 'Brennnesseln'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'agathe', anlass: 'Agathe braucht zwei Schilder für die alte Weide.', texte: ['Bitte nicht schneiden', 'Futter für Hummeln'] }
      },
      {
        marke: '☀️',
        brief: {
          von: 'jost',
          text: 'Gestern schien die Sonne warm auf meine Bienenkörbe. Da kamen die ersten Bienen heraus. Sie flogen eine kleine Runde und putzten sich. Den ganzen Winter saßen sie eng beisammen und hielten sich warm. Nun suchen sie die ersten Blüten. Ich saß lange auf der Bank und schaute zu.',
          frage: 'Wo sitzt du gern in der Sonne?',
          wahl: ['Ich sitze gern auf der Bank.', 'Am liebsten sitze ich im Garten.', 'Ich sitze gern auf der Treppe.'],
          start: 'In der Sonne sitze ich',
          woerter: ['Bank', 'Garten', 'Treppe', 'Wiese', 'Fenster', 'gern']
        },
        kapitel: {
          titel: 'Die Sonne kommt zurück',
          text: 'Zwei Tage später tropft es von allen Dächern. Der Schnee schmilzt, und die Sonne wärmt die Wiese. An der Weide summen schon die Bienen von Imker Jost. Till und {name} warten im Gras. Da hören sie ein tiefes Brummen. „Sie ist wieder da!“, ruft Till. Die Hummel trinkt an drei Kätzchen. Dann fliegt sie ganz tief über den Boden. Im Zickzack brummt sie an der Hecke entlang. Vor jedem Loch im Boden hält sie an. {name} folgt ihr Schritt für Schritt. „Was sucht sie nur?“, fragt Till.',
          frage: { q: 'Wo brummt die Hummel entlang?', opts: ['am Zaun', 'am Dach', 'an der Hecke'], ok: 2 }
        },
        spiel: { typ: 'theater', titel: 'Guten Morgen, Frühling', rollen: ['Hummel', 'Märzenbecher'],
          zeilen: [[0, 'Guten Morgen! Ist hier schon jemand wach?'], [1, 'Ich bin wach. Ich läute schon den Frühling ein.'],
            [0, 'Ich habe so lange geschlafen. Jetzt habe ich Hunger.'], [1, 'Dann flieg zur Weide. Dort ist der Tisch gedeckt.'],
            [0, 'Danke! Und was machst du den ganzen Tag?'], [1, 'Ich nicke im Wind und schaue der Sonne zu.'],
            [0, 'Das klingt gemütlich. Ich komme morgen wieder vorbei.'], [1, 'Tu das. Ich läute, wenn du kommst.']] }
      },
      {
        marke: '🌼',
        brief: {
          von: 'emil',
          text: 'Heute bin ich zum ersten Mal ohne Handschuhe gegangen. Die Luft roch nach Erde und ein wenig nach Regen. Auf dem Dach der Schmiede sang eine Amsel. Ich bin stehen geblieben und habe zugehört. So kam die Post ein wenig später. Ich glaube, das hat mir niemand übel genommen.',
          frage: 'Woran merkst du, dass der Frühling kommt?',
          wahl: ['Die Vögel singen am Morgen.', 'Es wird draußen wieder warm.', 'Im Garten blühen die ersten Blumen.'],
          start: 'Ich merke den Frühling, wenn',
          woerter: ['Vögel', 'Blumen', 'Sonne', 'warm', 'grün', 'singen']
        },
        kapitel: {
          titel: 'Ein Haus für die Königin',
          text: 'Unter der Hecke ist ein altes Mauseloch. Die Hummel krabbelt hinein und kommt nicht wieder heraus. Till und {name} warten lange. Da kommt Imker Jost über die Wiese. „Sie hat ein Haus gefunden“, sagt er und lächelt. „In dem Mauseloch baut sie nun ihr Nest. Im Sommer wohnt dort ein ganzes Hummelvolk.“ Till steckt einen Stock neben das Loch. So tritt niemand aus Versehen darauf. Von der Weide weht gelber Blütenstaub herüber. „Schlaf gut, kleine Königin“, flüstert Till. Jost schmunzelt. „Schlafen? Jetzt wacht sie erst richtig auf.“',
          frage: { q: 'Wo baut die Hummel ihr Nest?', opts: ['im Bienenkorb', 'in einem Mauseloch', 'in einem Vogelhaus'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐝', t: 'die Hummel' }, { e: '👴', t: 'der Imker' }, { e: '🐭', t: 'die Maus' }, { e: '🐦', t: 'die Amsel' }, { e: '👵', t: 'die Kräuterfrau' }, { e: '🐇', t: 'der Hase' }],
          wo: [{ e: '🌳', t: 'unter der Weide' }, { e: '🕳️', t: 'im Mauseloch' }, { e: '🏡', t: 'im Garten' }, { e: '❄️', t: 'im Schnee' }, { e: '🏠', t: 'hinter dem Haus' }, { e: '🌉', t: 'auf der Brücke' }],
          ding: [{ e: '🥄', t: 'einen Löffel' }, { e: '🍯', t: 'einen Topf Honig' }, { e: '🌼', t: 'eine Blume' }, { e: '🔑', t: 'einen Schlüssel' }, { e: '🧣', t: 'einen Schal' }, { e: '🔔', t: 'eine Glocke' }] }
      }
    ]
  };

  /* ---- wk_fr02: Die Zugvögel kehren heim – Storch und Nestbau ---- */
  P.wochen.wk_fr02 = {
    serie: 'Ein Rad für den Storch',
    tage: [
      {
        marke: '🌬️',
        brief: {
          von: 'emil',
          text: 'Heute früh saßen viele Stare im alten Birnbaum. Sie pfiffen und schwatzten alle durcheinander. Sie sind weit gereist und haben viel zu erzählen. Ich habe meine Tasche abgestellt und zugehört. Ein Star pfiff sogar so ähnlich wie ich. Da habe ich zurückgepfiffen.',
          frage: 'Welchen Vogel hast du schon einmal gesehen?',
          wahl: ['Ich habe eine Amsel gesehen.', 'Ich habe einen Spatz gesehen.', 'Ich habe einen Storch gesehen.'],
          start: 'Ich habe schon einmal',
          woerter: ['Amsel', 'Spatz', 'Meise', 'Storch', 'Taube', 'gesehen']
        },
        kapitel: {
          titel: 'Das leere Dach',
          text: 'Jedes Jahr im März kommt der Storch zurück ins Dorf. Sein Nest lag immer auf der Scheune von Bäuerin Hanne. Doch im Winter hat ein Sturm das Nest vom Dach geweht. Nur ein paar Zweige hängen noch oben am Dach. Till und {name} schauen hinauf. „Wo soll der Storch jetzt wohnen?“, fragt Till. Hanne seufzt. „Ich weiß es nicht. Die Stare sind schon da. Bald kommt auch er.“ {name} läuft unruhig um die Scheune herum. Da hat Till eine Idee. „Opa Jakob weiß bestimmt Rat!“, ruft er. Schon rennen die beiden los.',
          frage: { q: 'Was hat das Nest vom Dach geweht?', opts: ['ein Sturm', 'der Regen', 'eine Katze'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Sieben schwarze Stare sitzen schwatzend auf dem Scheunendach.', 'Störche stochern stundenlang im stillen Storchennest.'] }
      },
      {
        marke: '🛠️',
        brief: {
          von: 'rosa',
          text: 'Ich habe heute eine flache Schale aus Ton gedreht. Sie ist nicht für Suppe und nicht für Obst. Sie wird eine Tränke für die Vögel. Wenn sie gebrannt ist, stelle ich sie in den Garten. Dann können die Vögel nach der langen Reise trinken. Spatzen baden sogar darin.',
          frage: 'Was würdest du gern aus Ton formen?',
          wahl: ['Ich würde eine Schale formen.', 'Ich möchte einen kleinen Vogel formen.', 'Ich würde eine Tasse formen.'],
          start: 'Aus Ton würde ich',
          woerter: ['Schale', 'Tasse', 'Vogel', 'Kugel', 'Schnecke', 'formen']
        },
        kapitel: {
          titel: 'Das alte Wagenrad',
          text: 'Opa Jakob hört sich alles an und reibt sich das Kinn. „Früher legte man ein Wagenrad auf das Dach“, sagt er. „Darauf baut ein Storch gern sein Nest.“ Er führt Till und {name} in seine Werkstatt. Dort hängt ein großes Rad aus Holz an der Wand. Es ist grau vor Staub. Eine Speiche ist gebrochen, und der Reifen aus Eisen wackelt. „Das Holz mache ich heil“, sagt Opa Jakob. Er sucht ein Stück Eschenholz und greift zum Schnitzmesser. „Aber für den Reifen brauchen wir den Schmied.“',
          frage: { q: 'Was ist am Rad gebrochen?', opts: ['der Griff', 'die Kette', 'eine Speiche'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'jakob', botschaft: 'KOMM IN DIE WERKSTATT' }
      },
      {
        marke: '🔨',
        brief: {
          von: 'grete',
          text: 'Am Abend singt jetzt die Amsel auf meinem Dach. Sie singt so schön, dass ich das Stricken vergesse. Ich lege die Nadeln weg und mache das Fenster auf. Draußen wird es langsam Nacht, und sie singt immer noch. Mir ist, als erzählte sie ein Märchen ohne Worte.',
          frage: 'Welches Lied singst du gern?',
          wahl: ['Ich singe gern ein Frühlingslied.', 'Ich singe gern beim Spielen.', 'Am liebsten singe ich mit anderen.'],
          start: 'Ich singe gern',
          woerter: ['Lied', 'Frühling', 'Schule', 'Vogel', 'laut', 'leise']
        },
        kapitel: {
          titel: 'In der Schmiede',
          text: 'In der Schmiede ist es heiß und hell. Till und {name} bleiben an der Tür stehen. Schmied Konrad legt den Reifen aus Eisen ins Feuer. Er zieht am Blasebalg, bis der Reifen rot glüht. Mit zwei langen Zangen hebt er ihn auf das Rad. Dann gießt er einen Eimer Wasser darüber. Zisch! Weißer Dampf steigt bis unter das Dach. „Eisen wird kleiner, wenn es abkühlt“, ruft Konrad. „Jetzt hält es das Holz ganz fest.“ Er klopft mit dem Hammer auf den Reifen. Nichts wackelt mehr. „Ein gutes Rad“, sagt Konrad. „Aber ein Nest ist es noch nicht.“',
          frage: { q: 'Was gießt Konrad über den Reifen?', opts: ['einen Eimer Sand', 'einen Eimer Wasser', 'einen Krug Milch'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Schmied', 'Eisen', 'Hammer', 'Reifen'], satz: 'Das Eisen glüht rot.' }
      },
      {
        marke: '🧺',
        brief: {
          von: 'jakob',
          text: 'In meiner Werkstatt riecht es nach frischem Holz. Ich baue einen Nistkasten für die Meisen. Das Loch darf nicht zu groß sein. Sonst zieht ein frecher Spatz ein. Morgen hänge ich den Kasten an den Apfelbaum. Dann warte ich, wer einzieht.',
          frage: 'Welches Tier würdest du gern einmal beobachten?',
          wahl: ['Ich möchte einen Fuchs beobachten.', 'Ich würde gern Meisen beobachten.', 'Ich möchte ein Eichhörnchen sehen.'],
          start: 'Ich möchte gern',
          woerter: ['Fuchs', 'Meise', 'Reh', 'Igel', 'Eichhörnchen', 'beobachten']
        },
        kapitel: {
          titel: 'Ein Anfang aus Zweigen',
          text: 'Das Rad liegt im Hof, fest und rund. Weberin Ida bringt ein Bündel biegsamer Ruten. „Ein leeres Rad ist dem Storch zu kahl“, sagt sie. „Wir flechten ihm einen Anfang.“ Sie zeigt Till, wie es geht. Eine Rute über die Speiche, die nächste darunter. Es ist wie Weben, nur mit Zweigen. Till flicht, bis ihm die Finger wehtun. {name} findet trockenes Gras für die Mitte. Am Abend sieht das Rad aus wie ein flacher Korb. „Jetzt muss es nur noch aufs Dach“, sagt Ida. Till schaut hinauf. Die Scheune ist sehr hoch.',
          frage: { q: 'Wer bringt ein Bündel Ruten?', opts: ['Weberin Ida', 'Müllerin Gesa', 'Oma Grete'], ok: 0 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐦', t: 'der Storch' }, { e: '👨', t: 'der Schmied' }, { e: '👵', t: 'die Oma' }, { e: '🐭', t: 'die Maus' }, { e: '👦', t: 'der Junge' }, { e: '🐈', t: 'die Katze' }],
          wo: [{ e: '🏠', t: 'auf dem Dach' }, { e: '🌳', t: 'im Baum' }, { e: '🏚️', t: 'in der Scheune' }, { e: '🌾', t: 'auf dem Feld' }, { e: '🌉', t: 'auf der Brücke' }, { e: '⛰️', t: 'auf dem Berg' }],
          ding: [{ e: '🧺', t: 'einen Korb' }, { e: '🔨', t: 'einen Hammer' }, { e: '🧶', t: 'ein Knäuel Wolle' }, { e: '🥚', t: 'ein Ei' }, { e: '🎩', t: 'einen Hut' }, { e: '✉️', t: 'einen Brief' }] }
      },
      {
        marke: '🏠',
        brief: {
          von: 'hanne',
          text: 'Auf meinem Acker laufen jetzt die Kiebitze. Sie tragen eine lustige Feder auf dem Kopf. Wenn sie fliegen, rufen sie ihren eigenen Namen: kiwitt, kiwitt! Sie sind aus dem Süden zurückgekommen. Nun suchen sie am Boden einen Platz für ihr Nest. Um diese Stelle mache ich einen großen Bogen.',
          frage: 'Welches Tier erkennst du an seiner Stimme?',
          wahl: ['Ich erkenne den Hahn am Krähen.', 'Ich erkenne die Katze am Miauen.', 'Ich erkenne den Kuckuck am Ruf.'],
          start: 'Ich erkenne',
          woerter: ['Hahn', 'Kuckuck', 'Hund', 'Katze', 'Eule', 'Stimme']
        },
        kapitel: {
          titel: 'Hinauf aufs Dach',
          text: 'Am Morgen lehnt die lange Leiter an der Scheune. Schmied Konrad und Müller Anselm tragen das Rad hinauf. Opa Jakob steht unten und ruft, wohin es soll. „Ein Stück nach links! Jetzt gerade!“ Oben binden die Männer das Rad mit starken Seilen fest. Till schaut von unten zu. Da blickt {name} aufgeregt zum Himmel. Hoch über dem Dorf kreist ein großer weißer Vogel. „Der Storch!“, ruft Till. Der Storch zieht zwei weite Kreise. Er sieht die Männer auf dem Dach. Dann dreht er ab und fliegt über den Wald davon.',
          frage: { q: 'Wohin fliegt der Storch davon?', opts: ['zur Mühle', 'über den Wald', 'zum Brunnen'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Storch', 'Die Bäuerin', 'Das Wagenrad', 'Der Schmied'],
          tut: ['klappert', 'wartet', 'baut ein Nest', 'tanzt auf einem Bein'],
          wo: ['auf dem Dach', 'in der Schmiede', 'hinter der Scheune', 'auf der Wiese'] }
      },
      {
        marke: '⏳',
        brief: {
          von: 'till',
          text: 'Ich habe heute eine Feder gefunden. Sie ist schwarz und glänzt ein wenig grün. Ich glaube, sie ist von einem Star. Ich sammle Federn in einer Schachtel. Sieben Stück habe ich schon. Die schönste ist blau gestreift und von einem Eichelhäher.',
          frage: 'Was sammelst du gern?',
          wahl: ['Ich sammle schöne Steine.', 'Ich sammle Federn und Muscheln.', 'Ich sammle bunte Blätter.'],
          start: 'Ich sammle',
          woerter: ['Steine', 'Federn', 'Muscheln', 'Blätter', 'Bilder', 'Schachtel']
        },
        kapitel: {
          titel: 'Warten am Zaun',
          text: 'Das Rad liegt nun oben auf der Scheune. Aber der Himmel bleibt leer. Till sitzt auf dem Zaun, und {name} wartet bei ihm. Über den Wiesen rufen die Kiebitze. Im Birnbaum pfeifen die Stare. Nur der Storch kommt nicht. „Haben wir ihn verjagt?“, fragt Till leise. Hanne legt ihm die Hand auf die Schulter. „Störche sind treu“, sagt sie. „Er kennt dieses Dach schon viele Jahre.“ Es wird Abend, und Till muss nach Hause. Noch im Bett lauscht er nach draußen. Am nächsten Morgen weckt ihn ein lautes Klappern.',
          frage: { q: 'Was weckt Till am nächsten Morgen?', opts: ['ein Hahn', 'die Glocke', 'ein lautes Klappern'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'hanne', anlass: 'Bäuerin Hanne braucht zwei Schilder für ihre Scheune.', texte: ['Platz für den Storch', 'Bitte leise sein'] }
      },
      {
        marke: '🐦',
        brief: {
          von: 'konrad',
          text: 'Unter dem Dach meiner Schmiede wohnt ein Spatzenpaar. Die beiden tragen Halme, Federn und sogar Wollfäden hinein. Manchmal fällt ein Halm auf meinen Amboss. Dann lege ich ihn vor die Tür. Kurz darauf ist er wieder fort. Wir arbeiten beide fleißig, die Spatzen und ich.',
          frage: 'Wobei hilfst du gern mit?',
          wahl: ['Ich helfe gern beim Kochen.', 'Ich helfe gern im Garten.', 'Ich decke gern den Tisch.'],
          start: 'Ich helfe gern',
          woerter: ['Kochen', 'Backen', 'Garten', 'Tisch', 'Tiere', 'helfen']
        },
        kapitel: {
          titel: 'Klappern über dem Dorf',
          text: 'Till rennt im Schlafanzug vor die Tür. Auf dem Wagenrad steht der Storch, groß und weiß. Er legt den Kopf zurück und klappert mit dem Schnabel. Dann fliegt er fort und kommt mit einem Ast wieder. Er legt ihn zu den Ruten und schiebt ihn zurecht. Den ganzen Tag trägt er Zweige und Moos herbei. Gegen Abend landet ein zweiter Storch neben ihm. Nun klappern sie zu zweit, und das ganze Dorf hört zu. Unten stehen die Leute und schauen hinauf. Opa Jakob nimmt seinen Hut ab. „Jetzt ist der Frühling wirklich da“, sagt er.',
          frage: { q: 'Womit kommt der Storch wieder?', opts: ['mit einem Ast', 'mit einem Fisch', 'mit einem Frosch'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Der Storch ist wieder da', rollen: ['Storch', 'Spatz'],
          zeilen: [[0, 'Guten Tag, Spatz. Ich bin wieder da.'], [1, 'Storch! Wo warst du den ganzen Winter?'],
            [0, 'Weit im Süden, wo es warm ist.'], [1, 'Und wie hast du den Weg gefunden?'],
            [0, 'Ich kenne ihn. Ich fliege ihn jedes Jahr.'], [1, 'Ich bin hiergeblieben. Es war sehr kalt.'],
            [0, 'Dann bist du ein tapferer kleiner Kerl.'], [1, 'Und du ein großer. Schön, dass du zurück bist.']] }
      }
    ]
  };

  /* ---- wk_fr03: Pflügen und Säen ---- */
  P.wochen.wk_fr03 = {
    serie: 'Die Haferspur',
    tage: [
      {
        marke: '🐴',
        brief: {
          von: 'konrad',
          text: 'In diesen Tagen stehen die Bauern vor meiner Schmiede an. Jeder bringt seinen Pflug. Das Eisen am Pflug muss scharf sein, sonst schneidet es die Erde nicht. Ich schleife und hämmere von früh bis spät. Am Abend brummen mir die Ohren. Aber ich weiß: Ohne scharfen Pflug gibt es kein Brot.',
          frage: 'Was kannst du schon richtig gut?',
          wahl: ['Ich kann gut malen.', 'Ich kann schnell rennen.', 'Ich kann gut auf Bäume klettern.'],
          start: 'Ich kann gut',
          woerter: ['malen', 'rennen', 'klettern', 'singen', 'rechnen', 'basteln']
        },
        kapitel: {
          titel: 'Bruno zieht den Pflug',
          text: 'Heute ist ein großer Tag auf dem Hof von Bäuerin Hanne. Ihr Pferd Bruno zieht zum ersten Mal in diesem Jahr den Pflug. Till und {name} laufen am Acker nebenher. Bruno stemmt sich ins Geschirr, und der Pflug gräbt eine tiefe Furche. Die frische Erde glänzt wie dunkles Brot. Hinter dem Pflug hüpfen die Stare und suchen Würmer. Am Abend ist das ganze Feld braun. Hanne klopft Bruno den Hals. „Morgen säen wir den Hafer“, sagt sie. „Der Sack steht schon in der Scheune.“ Till strahlt. „Darf ich mitkommen?“',
          frage: { q: 'Was will Hanne morgen säen?', opts: ['Hafer', 'Rüben', 'Erbsen'], ok: 0 }
        },
        spiel: { typ: 'satzbau', wer: ['Das Pferd', 'Die Bäuerin', 'Der Regenwurm', 'Die Vogelscheuche'],
          tut: ['gräbt ein Loch', 'zählt die Körner', 'träumt vom Sommer', 'pfeift ein Lied'],
          wo: ['auf dem Acker', 'am Feldrand', 'hinter der Scheune', 'im Hafer'] }
      },
      {
        marke: '🌾',
        brief: {
          von: 'emil',
          text: 'Über den Feldern singt jetzt die Lerche. Sie steigt hoch in den Himmel, bis sie nur noch ein Punkt ist. Dabei singt sie ohne Pause. Ich bleibe jedes Mal stehen und suche sie mit den Augen. Heute habe ich sie lange nicht gefunden. Aber ihr Lied war überall.',
          frage: 'Was siehst du am Himmel gern?',
          wahl: ['Ich sehe gern die Wolken ziehen.', 'Am liebsten sehe ich die Sterne.', 'Ich sehe gern Vögel fliegen.'],
          start: 'Am Himmel sehe ich gern',
          woerter: ['Wolken', 'Sterne', 'Vögel', 'Mond', 'Sonne', 'Regenbogen']
        },
        kapitel: {
          titel: 'Der Sack auf dem Wagen',
          text: 'Am nächsten Morgen hebt Hanne den schweren Sack auf den Wagen. Till und {name} dürfen vorn neben ihr sitzen. „Hü, Bruno!“, ruft Hanne, und der Wagen rollt los. Er rumpelt am Backhaus vorbei und an der Schmiede. Dann geht es über die Brücke und den Feldweg hinauf. Die Sonne scheint, und Till pfeift ein Lied. Niemand schaut nach hinten. Dort hat der Sack an einer Ecke ein kleines Loch. Bei jedem Rumpeln rieselt es leise heraus. Korn um Korn fällt auf den Weg. Hinter dem Wagen liegt eine dünne goldene Spur.',
          frage: { q: 'Was hat der Sack an einer Ecke?', opts: ['einen Knoten', 'ein kleines Loch', 'einen Fleck'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐴', t: 'das Pferd' }, { e: '🐔', t: 'das Huhn' }, { e: '👩‍🌾', t: 'die Bäuerin' }, { e: '🐭', t: 'die Maus' }, { e: '🐦', t: 'der Spatz' }, { e: '👨', t: 'der Müller' }],
          wo: [{ e: '🌾', t: 'auf dem Acker' }, { e: '🏚️', t: 'in der Scheune' }, { e: '🌉', t: 'auf der Brücke' }, { e: '🏠', t: 'vor dem Backhaus' }, { e: '🌳', t: 'unter dem Baum' }, { e: '🛒', t: 'auf dem Wagen' }],
          ding: [{ e: '🧺', t: 'einen Korb' }, { e: '🎩', t: 'einen Hut' }, { e: '🥕', t: 'eine Möhre' }, { e: '🧵', t: 'einen Faden' }, { e: '🍞', t: 'ein Brot' }, { e: '🔍', t: 'eine Lupe' }] }
      },
      {
        marke: '🐭',
        brief: {
          von: 'agathe',
          text: 'Heute habe ich Ringelblumen in kleine Töpfe gesät. Ihre Samen sehen aus wie winzige krumme Raupen. Ich lege sie in die Erde und decke sie gut zu. Dann gieße ich sie mit der kleinen Kanne. Jetzt heißt es warten. Jeden Morgen schaue ich nach, ob schon etwas Grünes kommt.',
          frage: 'Was würdest du gern säen oder pflanzen?',
          wahl: ['Ich würde gern Sonnenblumen säen.', 'Ich möchte Erdbeeren pflanzen.', 'Ich würde gern Möhren säen.'],
          start: 'Ich würde gern',
          woerter: ['Sonnenblumen', 'Erdbeeren', 'Möhren', 'Kresse', 'Bohnen', 'säen']
        },
        kapitel: {
          titel: 'Der Sack ist viel zu leicht',
          text: 'Am Acker hält der Wagen an. Hanne greift nach dem Sack und stutzt. „Nanu, der ist ja ganz leicht!“ Sie dreht ihn um und findet das Loch. „Da hat im Winter eine Maus genagt“, sagt sie. Till schaut den Weg zurück. Dort glänzt die goldene Spur in der Sonne. Sie reicht den ganzen Hügel hinunter bis ins Dorf. „Der halbe Hafer liegt auf dem Weg!“, ruft Till. „Schnell, wir sammeln ihn auf.“ Hanne gibt ihm einen Eimer. Till und {name} laufen los, immer der Spur nach. Doch unten im Dorf ist schon jemand schneller gewesen.',
          frage: { q: 'Wer hat am Sack genagt?', opts: ['ein Hase', 'ein Eichhörnchen', 'eine Maus'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'FOLGE DER SPUR' }
      },
      {
        marke: '🐔',
        brief: {
          von: 'gesa',
          text: 'Heute habe ich den Teig für das Brot geknetet. Dabei habe ich an den Acker gedacht. Jedes Brot fängt dort draußen an, mit einem kleinen Korn. Es braucht Regen, Sonne und viele Hände. Erst ganz am Ende komme ich mit meinem Ofen. Daran denke ich gern beim Kneten.',
          frage: 'Welches Brot isst du am liebsten?',
          wahl: ['Ich esse gern Brot mit Butter.', 'Am liebsten esse ich Brötchen.', 'Ich mag dunkles Brot mit Käse.'],
          start: 'Am liebsten esse ich',
          woerter: ['Brot', 'Brötchen', 'Butter', 'Käse', 'Honig', 'knusprig']
        },
        kapitel: {
          titel: 'Ein langer Zug von Hühnern',
          text: 'Vor dem Backhaus bleibt Till stehen und staunt. Mitten auf der Straße marschieren Hannes Hühner. Eines läuft hinter dem anderen, wie an einer Schnur. Vorneweg stolziert der Hahn. Pick, pick, pick, machen die Schnäbel. Kein Körnchen bleibt liegen. Auf dem Zaun warten schon die Spatzen auf den Rest. Postbote Emil hält sich den Bauch vor Lachen. „So einen Festzug hatten wir noch nie!“, ruft er. Till schaut in seinen Eimer. Nur eine Handvoll Hafer liegt darin. Oben am Acker wartet Hanne. Was soll er ihr nur sagen?',
          frage: { q: 'Wer stolziert vorneweg?', opts: ['der Hahn', 'die Gans', 'der Hund'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Körner auf dem Weg', rollen: ['Henne', 'Hahn'],
          zeilen: [[0, 'Schau nur, Hahn! Hier liegt ein Korn.'], [1, 'Und dort noch eins. Und dort noch eins!'],
            [0, 'Das ist ja eine ganze Straße aus Körnern.'], [1, 'Mir nach! Ich gehe voran.'],
            [0, 'Wohin führt die Spur denn?'], [1, 'Das sehen wir, wenn wir satt sind.'],
            [0, 'Ich bin schon fast satt.'], [1, 'Dann picken wir langsam. Es ist so ein schöner Tag.']] }
      },
      {
        marke: '🧵',
        brief: {
          von: 'till',
          text: 'Ich habe eine Bohne in ein Glas mit nasser Watte gelegt. Das Glas steht am Fenster. Jeden Morgen schaue ich nach. Drei Tage lang ist gar nichts geschehen. Heute hat die Bohne einen kleinen weißen Zipfel. Das ist die Wurzel, sagt Opa Jakob.',
          frage: 'Worauf wartest du gerade?',
          wahl: ['Ich warte auf meinen Geburtstag.', 'Ich warte auf die Ferien.', 'Ich warte auf den Sommer.'],
          start: 'Ich warte auf',
          woerter: ['Geburtstag', 'Ferien', 'Sommer', 'Besuch', 'Wochenende', 'lange']
        },
        kapitel: {
          titel: 'Ein Sack vom Müller',
          text: 'Hanne schimpft nicht. Sie lacht sogar ein wenig über ihre Hühner. Dann wird sie still. „Nun reicht der Hafer nur für das halbe Feld“, sagt sie. Till denkt nach. „Müller Anselm hat doch Korn!“ Sie fahren zur Mühle. Anselm hat Mehl an der Nase und hört zu. „Einen Sack Hafer habe ich noch“, sagt er. „Er sollte zu Flocken werden. Aber auf dem Acker ist er besser.“ Hanne gibt ihm die Hand. „Im Herbst bekommst du zwei Säcke zurück.“ Oma Grete näht einen bunten Flicken auf das Loch. Nun kann nichts mehr rieseln.',
          frage: { q: 'Wer gibt Hanne einen Sack Hafer?', opts: ['Schmied Konrad', 'Müller Anselm', 'Imker Jost'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'anselm', anlass: 'Müller Anselm braucht zwei Schilder für seine Säcke.', texte: ['Hafer für Hanne', 'Mehl für Gesa'] }
      },
      {
        marke: '🌧️',
        brief: {
          von: 'grete',
          text: 'Als ich klein war, durfte ich hinter dem Sämann hergehen. Er trug ein weißes Tuch voller Körner um den Bauch. Bei jedem Schritt warf er eine Handvoll aus. Es sah aus wie ein langsamer Tanz. Ich habe seine Schritte mitgezählt. Bis hundert bin ich aber nie gekommen.',
          frage: 'Wie weit kannst du schon zählen?',
          wahl: ['Ich kann bis hundert zählen.', 'Ich kann bis tausend zählen.', 'Ich zähle am liebsten meine Schritte.'],
          start: 'Ich kann zählen bis',
          woerter: ['hundert', 'tausend', 'zwanzig', 'Schritte', 'Zahlen', 'weit']
        },
        kapitel: {
          titel: 'Schritt und Wurf',
          text: 'Nun wird gesät. Hanne bindet sich ein Tuch voller Hafer um. Sie geht mit großen Schritten über den Acker. Bei jedem Schritt fliegt eine Handvoll Körner durch die Luft. Till bekommt einen kleinen Beutel für den letzten Streifen. Schritt und Wurf, Schritt und Wurf. Bald geht es wie von selbst. {name} läuft neben ihm her. Danach zieht Bruno die Egge über das Feld. Sie deckt die Körner mit Erde zu. Am Himmel türmen sich graue Wolken. Die ersten Tropfen fallen. „Genau richtig“, sagt Hanne. „Jetzt hat der Hafer Durst.“',
          frage: { q: 'Was bekommt Till zum Säen?', opts: ['einen großen Korb', 'einen Eimer', 'einen kleinen Beutel'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Hafer', 'Acker', 'Korn', 'Egge'], satz: 'Der Hafer hat Durst.' }
      },
      {
        marke: '🌱',
        brief: {
          von: 'hanne',
          text: 'Bruno hat heute frei. Er steht auf der Wiese und lässt sich die Sonne auf den Rücken scheinen. Manchmal wälzt er sich im Gras wie ein Fohlen. Ich habe ihm eine Möhre gebracht. Er hat sie ganz vorsichtig aus meiner Hand genommen. So ein starkes Tier, und so sanft.',
          frage: 'Was machst du, wenn du frei hast?',
          wahl: ['Ich spiele draußen mit Freunden.', 'Ich male oder bastle etwas.', 'Ich lese gern in einem Buch.'],
          start: 'An freien Tagen',
          woerter: ['spiele', 'male', 'lese', 'draußen', 'Freunde', 'Buch']
        },
        kapitel: {
          titel: 'Ein grüner Faden',
          text: 'Zwei Wochen sind vergangen. Es hat geregnet, und die Sonne hat geschienen. Über Hannes Acker liegt ein feiner grüner Schimmer. Tausend kleine Spitzen schauen aus der Erde. Doch im Dorf gibt es noch etwas zu sehen. Till und {name} entdecken es zuerst. Zwischen den Steinen der Straße wächst eine dünne grüne Linie. Sie beginnt an Hannes Hoftor. Sie läuft am Backhaus vorbei und an der Schmiede. Überall dort war ein Korn in eine Ritze gefallen. Kein Huhn hat es gefunden. „Ein grüner Faden durch das ganze Dorf“, sagt Till. Und alle gehen vorsichtig darum herum.',
          frage: { q: 'Wo beginnt die grüne Linie?', opts: ['an Hannes Hoftor', 'an der Mühle', 'am Brunnen'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Hinter Hermann Hannes Haus hängen hundert Hemden raus.', 'Hannes Hühner hüpfen hungrig hinter dem Hafer her.'] }
      }
    ]
  };

  /* ---- wk_fr04: Tagundnachtgleiche – Krokusse und Licht ---- */
  P.wochen.wk_fr04 = {
    serie: 'Die Sonne auf dem Hügel',
    tage: [
      {
        marke: '🌷',
        brief: {
          von: 'emil',
          text: 'Heute früh brauchte ich zum ersten Mal keine Laterne. Als ich losging, war der Himmel schon hell. Im Winter bin ich oft im Dunkeln durch das Dorf gestapft. Jetzt sehe ich jeden Zaun und jede Katze. Die Tage werden länger, und mein Weg wird leichter. Das Licht trägt die halbe Tasche mit.',
          frage: 'Was machst du gern, wenn es abends lange hell ist?',
          wahl: ['Ich spiele lange draußen.', 'Ich fahre gern mit dem Rad.', 'Ich bin gern im Garten.'],
          start: 'An hellen Abenden',
          woerter: ['spiele', 'fahre', 'draußen', 'Garten', 'Rad', 'Ball']
        },
        kapitel: {
          titel: 'Lila Punkte im Gras',
          text: 'Hinter dem Dorf liegt ein runder Hügel. Till und {name} steigen hinauf, weil die Sonne so schön scheint. Das Gras ist noch kurz und gelb vom Winter. Da bleibt {name} stehen. Im Gras leuchten lila Punkte. Es sind Krokusse, viele kleine Kelche. Till geht an ihnen entlang und wundert sich. Die Krokusse stehen in einer langen Reihe. Die Reihe macht einen weiten Bogen, wie mit dem Stift gezogen. „Blumen wachsen doch kreuz und quer“, sagt Till. „Wer hat diese hier gemalt?“ {name} schnuppert an der Erde. Aber die Erde verrät nichts.',
          frage: { q: 'Welche Farbe haben die Punkte im Gras?', opts: ['rot', 'lila', 'blau'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Hügel', 'Krokus', 'Bogen', 'lila'], satz: 'Im Gras leuchten Krokusse.' }
      },
      {
        marke: '🐝',
        brief: {
          von: 'jost',
          text: 'Meine Bienen tragen jetzt gelbe Höschen. So nennt man den Blütenstaub an ihren Hinterbeinen. Sie holen ihn aus den Krokussen und den Weiden. Schwer beladen landen sie vor dem Flugloch. Manche purzeln dabei fast um. Drinnen warten schon die hungrigen Bienenkinder.',
          frage: 'Was ist deine liebste Farbe?',
          wahl: ['Meine liebste Farbe ist Gelb.', 'Ich mag Blau am liebsten.', 'Am schönsten finde ich Rot.'],
          start: 'Meine liebste Farbe ist',
          woerter: ['Gelb', 'Blau', 'Rot', 'Grün', 'Lila', 'Rosa']
        },
        kapitel: {
          titel: 'Jeden Tag mehr',
          text: 'Am nächsten Tag sind es schon viel mehr Krokusse. Neben den lila Kelchen stehen jetzt gelbe und weiße. Die gelben drängen sich in der Mitte zusammen. Von dort laufen lange lila Reihen nach allen Seiten. {name} rennt an einer Reihe entlang bis zum Ende. Till zählt seine Schritte: Es sind zwanzig. „Das ist ein Bild“, sagt er. „Aber es ist zu groß für meine Augen.“ Er stellt sich auf die Zehen. Er steigt auf einen Stein. Es hilft nichts. Von hier unten sieht er nur Blumen und Gras.',
          frage: { q: 'Wie viele Schritte zählt Till?', opts: ['zwanzig', 'zehn', 'hundert'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'KOMM AUF DEN HÜGEL' }
      },
      {
        marke: '🔍',
        brief: {
          von: 'ida',
          text: 'Ich habe den Webstuhl ans Fenster gerückt. Dort fällt jetzt am Nachmittag die Sonne herein. Im Licht sehen meine Fäden ganz anders aus. Das Blau wird heller, und das Gelb beginnt zu leuchten. Heute webe ich ein Tuch in den Farben der Wiese. Es soll aussehen wie ein Frühlingstag.',
          frage: 'Wo ist bei dir zu Hause der hellste Platz?',
          wahl: ['Am hellsten ist es am Fenster.', 'Am hellsten ist es in der Küche.', 'Mein Zimmer ist der hellste Platz.'],
          start: 'Am hellsten ist es',
          woerter: ['Fenster', 'Küche', 'Zimmer', 'Balkon', 'Garten', 'Sonne']
        },
        kapitel: {
          titel: 'Wer war es?',
          text: 'Till will wissen, wer die Krokusse gepflanzt hat. Zuerst fragt er die Kräuterfrau Agathe. „Ich war es nicht“, sagt sie. „Aber eines weiß ich. Krokusse schlafen als kleine Knollen in der Erde. Jemand hat sie im Herbst dort hineingesteckt.“ Dann fragt Till den Imker Jost. „Ich war es auch nicht“, sagt Jost. „Aber meine Bienen bedanken sich jeden Tag.“ Bäuerin Hanne schüttelt nur den Kopf. Im Herbst hatte sie mit den Kartoffeln genug zu tun. Niemand im Dorf weiß etwas. Oder will es nur niemand sagen?',
          frage: { q: 'Wann wurden die Knollen in die Erde gesteckt?', opts: ['im Sommer', 'im Winter', 'im Herbst'], ok: 2 }
        },
        spiel: { typ: 'theater', titel: 'Der Krokus und die Biene', rollen: ['Biene', 'Krokus'],
          zeilen: [[0, 'Guten Morgen, Krokus! Machst du bitte auf?'], [1, 'Noch nicht. Mir ist es zu kalt.'],
            [0, 'Aber die Sonne kommt gleich über den Hügel.'], [1, 'Dann warte ich, bis sie mich berührt.'],
            [0, 'Schau, da ist sie schon!'], [1, 'Ah, wie warm! Jetzt öffne ich meinen Kelch.'],
            [0, 'Danke. Dein gelber Staub ist der beste.'], [1, 'Nimm, so viel du tragen kannst.']] }
      },
      {
        marke: '☁️',
        brief: {
          von: 'konrad',
          text: 'Heute hängen graue Wolken über dem Dorf. In meiner Schmiede merke ich davon wenig. Mein Feuer leuchtet an trüben Tagen am schönsten. Die Funken fliegen wie kleine Sterne durch den Raum. Wer vorbeikommt, bleibt in der Tür stehen und wärmt sich. Heute waren es drei Leute und ein Hund.',
          frage: 'Wo wärmst du dich gern auf?',
          wahl: ['Ich wärme mich an der Heizung.', 'Ich kuschle mich in meine Decke.', 'Ich trinke etwas Warmes.'],
          start: 'Ich wärme mich',
          woerter: ['Heizung', 'Decke', 'Bett', 'Tee', 'Sonne', 'warm']
        },
        kapitel: {
          titel: 'Ein grauer Tag',
          text: 'Am Morgen ist der Himmel grau, und ein kalter Wind weht. Till läuft trotzdem mit {name} auf den Hügel. Doch was ist das? Alle Krokusse sind zu. Sie stehen da wie kleine Schirme, die jemand zugeklappt hat. Von dem Bild ist nichts mehr zu sehen. Till lässt die Schultern hängen. Da kommt Opa Jakob mit seinem Stock den Weg herauf. „Krokusse öffnen sich nur in der Sonne“, sagt er. „Sie sparen ihre Farben für helle Tage.“ Er zwinkert. „Und ein großes Bild muss man von oben ansehen.“ Er zeigt hinüber zur Mühle.',
          frage: { q: 'Wann öffnen sich die Krokusse?', opts: ['nur im Regen', 'nur in der Sonne', 'nur in der Nacht'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Kluge Krokusse klappen bei Kälte ihre Kelche zu.', 'Sieben Sonnenstrahlen streicheln sieben schlafende Krokusse.'] }
      },
      {
        marke: '🔭',
        brief: {
          von: 'till',
          text: 'Ich habe etwas herausgefunden. Mein Schatten ist mittags kurz und dick. Am Abend ist er lang und dünn wie ein Riese. Heute habe ich versucht, auf seinen Kopf zu springen. Es ist mir nicht gelungen. Der Schatten war immer einen Schritt schneller.',
          frage: 'Was spielst du gern draußen?',
          wahl: ['Ich spiele gern Fangen.', 'Ich springe gern Seil.', 'Am liebsten spiele ich Verstecken.'],
          start: 'Draußen spiele ich gern',
          woerter: ['Fangen', 'Verstecken', 'Ball', 'Seil', 'Kreide', 'Schatten']
        },
        kapitel: {
          titel: 'Der Blick aus der Luke',
          text: 'Endlich scheint wieder die Sonne. Müller Anselm führt Till und {name} die steile Treppe hinauf. Es geht vorbei an den Mahlsteinen. Mehlstaub tanzt im Licht. Ganz oben unter dem Dach öffnet Anselm eine kleine Luke. „Nun schaut“, sagt er. Drüben liegt der Hügel im hellen Licht. Till hält den Atem an. Auf dem Hügel blüht eine riesige Sonne. In der Mitte ist sie rund und gelb. Ringsum gehen lange lila Strahlen ab. Jeder Strahl hat eine weiße Spitze. „Eine Sonne aus Krokussen!“, flüstert Till. „Aber von wem?“',
          frage: { q: 'Was blüht auf dem Hügel?', opts: ['ein großes Herz', 'ein heller Stern', 'eine riesige Sonne'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐝', t: 'die Biene' }, { e: '👵', t: 'die Oma' }, { e: '👨', t: 'der Müller' }, { e: '🐇', t: 'der Hase' }, { e: '👧', t: 'das Mädchen' }, { e: '🐌', t: 'die Schnecke' }],
          wo: [{ e: '⛰️', t: 'auf dem Hügel' }, { e: '🏡', t: 'im Garten' }, { e: '🌳', t: 'unter dem Baum' }, { e: '🏠', t: 'auf dem Dachboden' }, { e: '🌉', t: 'auf der Brücke' }, { e: '🌷', t: 'zwischen den Blumen' }],
          ding: [{ e: '🧶', t: 'ein Knäuel Wolle' }, { e: '🔭', t: 'ein Fernrohr' }, { e: '🧺', t: 'einen Korb' }, { e: '☂️', t: 'einen Schirm' }, { e: '🎨', t: 'einen Farbkasten' }, { e: '🔑', t: 'einen Schlüssel' }] }
      },
      {
        marke: '🧶',
        brief: {
          von: 'rosa',
          text: 'Vor meiner Werkstatt steht jetzt ein langes Brett in der Sonne. Darauf trocknen zwölf Tassen und ein dicker Krug. Im Winter musste alles drinnen am Ofen stehen. Nun hilft mir die Sonne bei der Arbeit. Eine Amsel hat sich auf den Krug gesetzt. Ich glaube, sie wollte ihn haben.',
          frage: 'Woraus trinkst du am liebsten?',
          wahl: ['Ich trinke gern aus meiner Tasse.', 'Am liebsten trinke ich aus einem Glas.', 'Ich habe einen Becher mit Punkten.'],
          start: 'Am liebsten trinke ich aus',
          woerter: ['Tasse', 'Becher', 'Glas', 'Flasche', 'Henkel', 'bunt']
        },
        kapitel: {
          titel: 'Ein roter Faden',
          text: 'Till und {name} suchen den ganzen Hügel ab. Unter dem Weißdorn bleibt {name} stehen und stöbert im Laub. Dort liegt ein kurzer runder Stab aus Holz. Vorn ist er spitz, und an der Spitze klebt Erde. „Ein Pflanzholz!“, sagt Till. „Damit macht man Löcher für Knollen.“ Um den Griff ist ein roter Wollfaden gewickelt. Till dreht das Holz in der Hand. Diese rote Wolle kennt er doch. Genau solche Socken strickt Oma Grete jeden Winter. „Komm!“, ruft Till. Sie laufen den Hügel hinunter, geradewegs zu Oma Gretes Haus.',
          frage: { q: 'Welche Farbe hat der Wollfaden?', opts: ['grün', 'rot', 'gelb'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Krokus', 'Die Biene', 'Das Schaf', 'Oma Grete'],
          tut: ['blinzelt in die Sonne', 'summt ein Lied', 'zählt die Blumen', 'träumt'],
          wo: ['auf dem Hügel', 'im Gras', 'vor der Mühle', 'unter dem Weißdorn'] }
      },
      {
        marke: '☀️',
        brief: {
          von: 'hanne',
          text: 'In diesen Tagen sind Tag und Nacht gleich lang. Von nun an gewinnt der Tag, und mein Hahn merkt es zuerst. Er kräht jeden Morgen ein wenig früher. Die Hühner kommen blinzelnd aus dem Stall. Dann recken sie die Hälse in die Sonne. Ich mache es ihnen nach.',
          frage: 'Wann stehst du morgens gern auf?',
          wahl: ['Ich stehe gern früh auf.', 'Ich schlafe am liebsten lange.', 'Ich stehe auf, wenn die Sonne scheint.'],
          start: 'Morgens stehe ich',
          woerter: ['früh', 'spät', 'müde', 'wach', 'Sonne', 'Wecker']
        },
        kapitel: {
          titel: 'Oma Gretes Sonne',
          text: 'Oma Grete sitzt am Spinnrad. Sie sieht das Pflanzholz und lacht leise. „Nun hast du mich ertappt“, sagt sie. „Im Herbst habe ich dreihundert Knollen gesteckt. Jeden Tag ein paar, bis mir die Knie wehtaten. Ich wollte dem Dorf eine Sonne schenken. Sie sollte blühen, wenn das Licht wiederkommt.“ Am Nachmittag sitzt das ganze Dorf oben auf dem Hügel. Die Bienen summen in den Krokussen. Gesa teilt warmen Kuchen aus. Grete legt den Arm um Till. „Im Herbst hilfst du mir“, sagt sie. „Dann pflanzen wir einen Mond dazu.“',
          frage: { q: 'Wie viele Knollen hat Oma Grete gesteckt?', opts: ['dreihundert', 'dreißig', 'tausend'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'grete', anlass: 'Oma Grete braucht zwei Schilder für den Hügel.', texte: ['Sonne aus Krokussen', 'Nur mit Augen pflücken'] }
      }
    ]
  };

  /* ---- wk_fr05: Osterzeit – Eier färben mit Pflanzenfarben (wandert mit dem Osterdatum) ---- */
  P.wochen.wk_fr05 = {
    serie: 'Wo ist Flocke?',
    tage: [
      {
        marke: '🥚',
        brief: {
          von: 'gesa',
          text: 'In der Osterzeit backe ich jeden Tag Osterzöpfe. Ich flechte den Teig aus drei langen Strängen. Das geht wie bei einem Zopf aus Haaren. Obenauf streue ich Mandeln und ein wenig Zucker. Wenn die Zöpfe im Ofen sind, duftet das ganze Backhaus. Dann stehen die Kinder schon vor der Tür.',
          frage: 'Welches Gebäck magst du am liebsten?',
          wahl: ['Ich mag Hefezopf am liebsten.', 'Am liebsten esse ich Waffeln.', 'Ich mag Kekse besonders gern.'],
          start: 'Am liebsten mag ich',
          woerter: ['Zopf', 'Kuchen', 'Waffeln', 'Kekse', 'Brezel', 'süß']
        },
        kapitel: {
          titel: 'Eine Henne fehlt',
          text: 'Es ist Osterzeit. Bald schmückt das Dorf den Brunnen mit grünen Zweigen und bunten Eiern. Dafür sammeln Till und {name} jeden Morgen bei Bäuerin Hanne die Eier ein. Im Stall ist es warm, und die Hühner gackern. Till zählt: acht braune Eier und drei weiße. Hanne schaut in das letzte Nest und seufzt. „Flocke fehlt noch immer“, sagt sie. „Meine weiße Henne ist seit vielen Tagen fort. Ihr Nest bleibt leer.“ Till legt die Eier in den Korb. „Wir suchen sie“, verspricht er. {name} läuft schon zur Stalltür.',
          frage: { q: 'Wie lange ist Flocke schon fort?', opts: ['seit vielen Tagen', 'seit gestern', 'seit einem Jahr'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'hanne', anlass: 'Bäuerin Hanne braucht zwei Schilder für ihre Eierkörbe.', texte: ['Frische Eier', 'Eier zum Färben'] }
      },
      {
        marke: '🏚️',
        brief: {
          von: 'rosa',
          text: 'Für die Osterzeit habe ich kleine Eierbecher gedreht. Jeder hat einen dicken Fuß, damit er nicht umfällt. Auf einen habe ich einen Hasen gemalt. Auf einen anderen ein Huhn mit roten Tupfen. Morgen kommen sie in den Brennofen. Ich bin gespannt, ob die Farben schön werden.',
          frage: 'Was würdest du auf einen Eierbecher malen?',
          wahl: ['Ich würde einen Hasen malen.', 'Ich würde bunte Blumen malen.', 'Ich würde ein Küken malen.'],
          start: 'Auf meinen Eierbecher male ich',
          woerter: ['Hasen', 'Küken', 'Blumen', 'Punkte', 'Sonne', 'bunt']
        },
        kapitel: {
          titel: 'Eine weiße Feder',
          text: 'Till und {name} suchen auf dem ganzen Hof. Sie schauen unter den Wagen und hinter den Holzstoß. Sie suchen zwischen den jungen Brennnesseln am Zaun. Nirgends ist eine weiße Henne zu sehen. Die anderen Hühner scharren, als wäre nichts geschehen. Da entdeckt {name} etwas Helles vor dem Scheunentor. Es ist eine weiße Feder, weich und ganz sauber. Ein paar Schritte weiter liegt noch eine. Till hebt sie auf und dreht sie im Licht. „Die ist von Flocke“, flüstert er. Doch hinter dem Tor ist es still. Und es wird schon Abend.',
          frage: { q: 'Was liegt vor dem Scheunentor?', opts: ['ein braunes Ei', 'eine weiße Feder', 'ein Korb'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐔', t: 'die Henne' }, { e: '🐇', t: 'der Hase' }, { e: '🐥', t: 'das Küken' }, { e: '👩‍🌾', t: 'die Bäuerin' }, { e: '🐓', t: 'der Hahn' }, { e: '🐑', t: 'das Lamm' }],
          wo: [{ e: '⛲', t: 'am Brunnen' }, { e: '🏚️', t: 'in der Scheune' }, { e: '🌳', t: 'unter dem Busch' }, { e: '🏡', t: 'im Garten' }, { e: '🧺', t: 'im Korb' }, { e: '🌷', t: 'auf der Wiese' }],
          ding: [{ e: '🥚', t: 'ein buntes Ei' }, { e: '🎀', t: 'eine Schleife' }, { e: '🥕', t: 'eine Möhre' }, { e: '🖌️', t: 'einen Pinsel' }, { e: '🔔', t: 'eine Glocke' }, { e: '🍰', t: 'einen Kuchen' }] }
      },
      {
        marke: '🐔',
        brief: {
          von: 'emil',
          text: 'Auf dem Weg zur Mühle habe ich heute einen Hasen gesehen. Er saß ganz still in einer Mulde im Acker. Die Ohren hatte er flach auf den Rücken gelegt. Ich bin ganz leise vorbeigegangen. Erst als ich weit weg war, ist er davongehoppelt. Ob er wohl etwas zu verstecken hatte?',
          frage: 'Wo würdest du etwas verstecken?',
          wahl: ['Ich würde es im Garten verstecken.', 'Mein Versteck ist unter dem Bett.', 'Ich verstecke es hinter einem Baum.'],
          start: 'Mein bestes Versteck ist',
          woerter: ['Garten', 'Bett', 'Schrank', 'Baum', 'Busch', 'geheim']
        },
        kapitel: {
          titel: 'Ein Huhn hat es eilig',
          text: 'Am nächsten Morgen streut Hanne Körner in den Hof. Alle Hühner rennen herbei. Da schiebt sich ein weißes Huhn zwischen die braunen. „Flocke!“, flüstert Till. Flocke pickt hastig, viel schneller als die anderen. Dann trinkt sie lange am Trog. Sie schüttelt sich und plustert die Federn auf. Und schon läuft sie wieder fort. Sie geht nicht zum Stall, sondern um die Scheune herum. Till und {name} schleichen hinterher. An der Rückwand fehlt unten ein Brett. Flocke duckt sich und schlüpft durch die Lücke. Weg ist sie.',
          frage: { q: 'Wo schlüpft Flocke hindurch?', opts: ['durch das Fenster', 'durch den Zaun', 'durch eine Lücke'], ok: 2 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Henne', 'Der Osterhase', 'Das Küken', 'Der Hahn'],
          tut: ['versteckt ein Ei', 'malt Punkte', 'gackert', 'tanzt im Kreis'],
          wo: ['hinter der Scheune', 'am Brunnen', 'im Heu', 'unter dem Busch'] }
      },
      {
        marke: '🧺',
        brief: {
          von: 'jakob',
          text: 'Als ich ein Junge war, haben wir Eier den Hügel hinuntergerollt. Jedes Kind hatte ein buntes Ei. Wir ließen alle zur gleichen Zeit los. Mein Ei war einmal rot wie ein Apfel. Es kullerte bis in den Graben. Ich habe es trotzdem gegessen, mit einer Delle in der Schale.',
          frage: 'Was hast du früher gern gespielt?',
          wahl: ['Ich habe gern im Sand gespielt.', 'Ich habe gern mit Bausteinen gebaut.', 'Ich habe gern Verstecken gespielt.'],
          start: 'Früher habe ich gern',
          woerter: ['Sand', 'Puppe', 'Bausteine', 'Ball', 'gespielt', 'gebaut']
        },
        kapitel: {
          titel: 'Das Versteck im Heu',
          text: 'Till holt Hanne. Leise öffnen sie das große Scheunentor. Drinnen riecht es nach Heu und altem Holz. In der hintersten Ecke steht ein vergessener Korb. Darin sitzt Flocke, breit und flach wie ein Kissen. Sie schaut die drei mit blanken Augen an. „Gluck, gluck“, macht sie ganz tief. Hanne hält Till am Ärmel fest. „Nicht näher“, flüstert sie. „Flocke brütet. Unter ihr liegen Eier, und die hält sie warm. Drei Wochen lang sitzt eine Glucke so. Nur einmal am Tag steht sie kurz auf.“ {name} wagt kaum zu atmen.',
          frage: { q: 'Wo sitzt Flocke?', opts: ['in einem Korb', 'auf dem Dach', 'unter dem Wagen'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'hanne', botschaft: 'PSST FLOCKE BRÜTET' }
      },
      {
        marke: '🧅',
        brief: {
          von: 'jost',
          text: 'Aus Bienenwachs kann man nicht nur Kerzen machen. Ich male damit Muster auf weiße Eier. Dazu tauche ich einen Federkiel in das warme Wachs. Dann tupfe ich Punkte und kleine Sonnen auf die Schale. Im Farbtopf bleibt alles unter dem Wachs weiß. Das ist jedes Mal wie ein kleiner Zauber.',
          frage: 'Welches Muster gefällt dir gut?',
          wahl: ['Mir gefallen Punkte am besten.', 'Ich mag Streifen gern.', 'Am schönsten finde ich Sterne.'],
          start: 'Mir gefallen',
          woerter: ['Punkte', 'Streifen', 'Sterne', 'Blumen', 'Herzen', 'Kreise']
        },
        kapitel: {
          titel: 'Farben aus dem Kochtopf',
          text: 'Bei Weberin Ida dampfen drei große Töpfe. Heute werden die Eier für den Brunnen gefärbt. Zwiebelschalen machen sie goldbraun. Rotkohl macht sie blau, und Rote Bete macht sie rosa. Till legt ein kleines Kleeblatt auf ein weißes Ei. Ida bindet ein Stück Stoff fest darum. Dann kommt das Ei in den Zwiebeltopf. Als Ida es auspackt, staunt Till. Auf der braunen Schale leuchtet ein helles Kleeblatt. „Das ist für Flocke“, sagt Till. {name} schaut zur Scheune hinüber. Wie viele Eier liegen wohl unter ihr?',
          frage: { q: 'Was legt Till auf das weiße Ei?', opts: ['eine Feder', 'ein Kleeblatt', 'ein Gänseblümchen'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Blaukraut bleibt Blaukraut und Brautkleid bleibt Brautkleid.', 'Hinter hohen Hecken hoppeln hundert Hasen hin und her.'] }
      },
      {
        marke: '🐣',
        brief: {
          von: 'agathe',
          text: 'In der Osterzeit koche ich immer eine grüne Suppe. Dafür sammle ich neun junge Kräuter in meinem Garten. Brennnessel und Löwenzahn sind dabei, auch Gänseblümchen. Ich kenne jedes Blatt seit vielen Jahren. Die Suppe schmeckt nach Frühling und ein wenig bitter. Danach fühle ich mich wach wie die Wiese.',
          frage: 'Welche Suppe isst du gern?',
          wahl: ['Ich esse gern Nudelsuppe.', 'Am liebsten mag ich Kartoffelsuppe.', 'Ich esse gern Tomatensuppe.'],
          start: 'Meine liebste Suppe ist',
          woerter: ['Nudelsuppe', 'Kartoffelsuppe', 'Tomatensuppe', 'Löffel', 'warm', 'lecker']
        },
        kapitel: {
          titel: 'Es piept im Ei',
          text: 'Am Abend darf Till mit Hanne noch einmal in die Scheune. Sie setzen sich auf einen Strohballen und sind ganz still. Flocke ist unruhig. Sie rückt hin und her und gluckst leise. Da hört Till ein feines Piepen. Es ist so zart, dass er die Luft anhält. „Woher kommt das?“, flüstert er. Hanne lächelt. „Aus dem Ei. Die Küken rufen schon, bevor sie schlüpfen. Und Flocke gibt ihnen Antwort.“ Wieder piept es, und Flocke gluckst. „Wann kommen sie heraus?“, fragt Till. „Vielleicht schon morgen“, sagt Hanne.',
          frage: { q: 'Woher kommt das feine Piepen?', opts: ['vom Dach', 'aus dem Garten', 'aus dem Ei'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Küken', 'Henne', 'Scheune', 'leise'], satz: 'Das Küken piept leise.' }
      },
      {
        marke: '⛲',
        brief: {
          von: 'ida',
          text: 'Meine Hände sind heute bunt wie die Eier. Der Daumen ist gelb und der Zeigefinger blau. Ich habe gerieben und gewaschen, aber die Farbe bleibt. Mit dem Rest aus den Töpfen färbe ich nun Wolle. Daraus webe ich mir einen Schal. Dann denke ich im Winter an die Osterzeit.',
          frage: 'Wann hattest du zuletzt bunte Hände?',
          wahl: ['Ich hatte bunte Hände beim Malen.', 'Meine Hände waren rot von Beeren.', 'Ich habe mit Kreide gemalt.'],
          start: 'Bunte Hände hatte ich',
          woerter: ['Malen', 'Farbe', 'Kreide', 'Beeren', 'Pinsel', 'Knete']
        },
        kapitel: {
          titel: 'Das schönste Nest',
          text: 'Am Morgen ist der Brunnen fertig geschmückt. Ein Kranz aus grünen Zweigen wölbt sich über dem Wasser. Daran schaukeln bunte Eier im Wind. Das ganze Dorf steht dabei und staunt. Nur Hanne fehlt. Da winkt sie vom Hoftor herüber. „Kommt, aber leise!“ In der Scheune sitzt Flocke in ihrem Korb. Unter ihrem Flügel schaut ein gelber Kopf hervor. Dann noch einer, und noch einer. „Sieben Küken“, flüstert Hanne. Till legt das Ei mit dem Kleeblatt neben den Korb. Am Brunnen hängen hundert Eier. Doch das schönste Osternest liegt hier im Heu.',
          frage: { q: 'Wie viele Küken hat Flocke?', opts: ['sieben', 'drei', 'zwölf'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Das erste Körnchen', rollen: ['Flocke', 'Küken'],
          zeilen: [[0, 'Gluck, gluck. Bist du wach, mein Kleines?'], [1, 'Piep! Es ist so hell hier draußen.'],
            [0, 'Das ist die Sonne. Sie wärmt dich.'], [1, 'Und was ist das Grüne dort?'],
            [0, 'Das ist Gras. Darin findest du Körner.'], [1, 'Piep! Ich habe Hunger. Zeigst du mir, wie das geht?'],
            [0, 'Schau zu: scharren, picken, schlucken.'], [1, 'Scharren, picken, schlucken. Ich kann es!']] }
      }
    ]
  };

  /* ---- wk_fr06: Aprilwetter – Regenbogen und Pfützen ---- */
  P.wochen.wk_fr06 = {
    serie: 'Till trägt die Post',
    tage: [
      {
        marke: '📮',
        brief: {
          von: 'gesa',
          text: 'Heute regnet es schon zum dritten Mal. Da backe ich Pfannkuchen, denn Regenwetter ist Pfannkuchenwetter. Der erste wird immer krumm. Den esse ich gleich selbst, dann sieht ihn keiner. Der zweite wird rund und goldgelb wie die Sonne. So scheint sie wenigstens in meiner Pfanne.',
          frage: 'Was isst du gern auf einem Pfannkuchen?',
          wahl: ['Ich esse gern Apfelmus dazu.', 'Am liebsten mag ich Zucker und Zimt.', 'Ich esse ihn gern mit Marmelade.'],
          start: 'Auf meinen Pfannkuchen kommt',
          woerter: ['Apfelmus', 'Zucker', 'Zimt', 'Marmelade', 'Honig', 'lecker']
        },
        kapitel: {
          titel: 'Emil hat Schnupfen',
          text: 'Postbote Emil sitzt auf der Bank vor dem Backhaus. Er hat einen dicken Schal um, und seine Nase ist rot. „Hatschi!“, macht er. Gestern hat ihn ein Regenschauer ganz durchnässt. Kräuterfrau Agathe schickt ihn mit einer Kanne Tee ins Bett. „Aber die Post!“, sagt Emil. „Drei Briefe und ein Päckchen müssen heute noch ankommen.“ Till schaut {name} an. „Wir tragen sie aus“, sagt er. Emil hängt ihm die große Tasche um. Dann setzt er Till seine Mütze auf. Sie rutscht ihm bis über die Ohren. „Gebt gut acht“, sagt Emil. „Der April macht, was er will.“',
          frage: { q: 'Wer schickt Emil ins Bett?', opts: ['Kräuterfrau Agathe', 'Müllerin Gesa', 'Oma Grete'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Sonne und Wolke', rollen: ['Sonne', 'Wolke'],
          zeilen: [[0, 'Guten Morgen! Heute scheine ich den ganzen Tag.'], [1, 'Das glaubst du. Ich habe Regen dabei.'],
            [0, 'Schon wieder? Du warst doch gestern erst da.'], [1, 'Jetzt ist Aprilwetter. Da darf ich, so oft ich will.'],
            [0, 'Dann mach schnell. Die Kinder wollen hinaus.'], [1, 'Die Kinder mögen meine Pfützen!'],
            [0, 'Weißt du was? Wir machen es zusammen.'], [1, 'Gute Idee. Dann gibt es einen Regenbogen.']] }
      },
      {
        marke: '🌧️',
        brief: {
          von: 'konrad',
          text: 'Auf meinem Dach dreht sich ein Wetterhahn aus Eisen. Den habe ich vor vielen Jahren selbst geschmiedet. In dieser Woche weiß er gar nicht, wohin er schauen soll. Mal kommt der Wind von links, mal von rechts. Heute hat er sich dreimal im Kreis gedreht. Mir wird schon vom Zusehen schwindlig.',
          frage: 'Welches Wetter magst du am liebsten?',
          wahl: ['Ich mag Sonne am liebsten.', 'Am liebsten mag ich Schnee.', 'Ich mag Regen und Pfützen.'],
          start: 'Mein liebstes Wetter ist',
          woerter: ['Sonne', 'Regen', 'Schnee', 'Wind', 'Nebel', 'Gewitter']
        },
        kapitel: {
          titel: 'Der erste Brief',
          text: 'Die Sonne scheint, als Till und {name} losgehen. Der erste Brief ist für Töpferin Rosa. Auf halbem Weg schiebt sich eine dunkle Wolke vor die Sonne. Ein Tropfen fällt, dann noch einer. Plötzlich rauscht der Regen herunter. Till steckt die Posttasche unter seine Jacke und rennt. Die Pfützen spritzen bis zu den Knien. Unter Rosas Vordach holt er den Brief hervor. Er ist trocken! Rosa liest und lacht. „Das Gasthaus bestellt zwanzig Tassen“, sagt sie. Sie gibt Till ein Tuch für die nassen Haare. Draußen scheint schon wieder die Sonne.',
          frage: { q: 'Für wen ist der erste Brief?', opts: ['für Schmied Konrad', 'für Töpferin Rosa', 'für Imker Jost'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Pfiffige Pfützenspringer platschen in pitschnasse Pfützen.', 'Der Regen rinnt in runden Rinnen rasch zum Rand.'] }
      },
      {
        marke: '⚒️',
        brief: {
          von: 'jost',
          text: 'Bei Regen bleiben meine Bienen zu Hause. Sie sitzen dicht am Flugloch und schauen hinaus. Kommt die Sonne, fliegen sie sofort los. Zieht eine Wolke auf, sind alle schnell wieder da. Ich glaube, sie spüren den Regen früher als ich. Wenn sie heimkommen, hole ich meine Wäsche herein.',
          frage: 'Woran merkst du, dass es bald regnet?',
          wahl: ['Der Himmel wird ganz grau.', 'Der Wind wird stärker.', 'Es riecht schon nach Regen.'],
          start: 'Bald regnet es, wenn',
          woerter: ['Wolken', 'Wind', 'Himmel', 'grau', 'Tropfen', 'Luft']
        },
        kapitel: {
          titel: 'Weiße Körner',
          text: 'Der zweite Gang führt zur Schmiede. Auf einmal wird es kalt. Vom Himmel fallen kleine weiße Körner. Sie hüpfen auf dem Weg wie Erbsen. „Graupel!“, ruft Till und zieht die Mütze tief. {name} läuft dicht neben ihm. Es prasselt auf die Dächer und auf die Posttasche. Schmied Konrad steht in der Tür und winkt sie herein. Till gibt ihm eine Karte mit einem Schiff darauf. „Von meinem Bruder am Meer“, sagt Konrad froh. Er stellt die Karte auf den Sims. „Wartet hier, bis der Himmel fertig ist.“ Bald tropft es nur noch vom Dach.',
          frage: { q: 'Was ist auf der Karte zu sehen?', opts: ['ein Berg', 'ein Pferd', 'ein Schiff'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Regen', 'Wolke', 'Pfütze', 'nass'], satz: 'Die Wolke bringt Regen.' }
      },
      {
        marke: '💦',
        brief: {
          von: 'agathe',
          text: 'Nach dem Regen gehe ich gern durch meinen Garten. Dann duftet die Erde am stärksten. An jedem Blatt hängt ein runder Tropfen. Die Schnecken kommen hervor und ziehen glänzende Spuren. Meine Regentonne ist bis zum Rand voll. Damit gieße ich, wenn der April wieder einmal die Sonne schickt.',
          frage: 'Was riechst du besonders gern?',
          wahl: ['Ich rieche gern frisches Brot.', 'Ich mag den Duft von Blumen.', 'Ich rieche gern Regen auf der Straße.'],
          start: 'Gern rieche ich',
          woerter: ['Brot', 'Blumen', 'Regen', 'Kuchen', 'Gras', 'Duft']
        },
        kapitel: {
          titel: 'Die große Pfütze',
          text: 'Das Päckchen ist für Weberin Ida. Ihr Haus liegt am Ende der Gasse. Doch mitten in der Gasse steht eine riesige Pfütze. Sie reicht von Zaun zu Zaun. Die Wolken spiegeln sich darin wie in einem See. Till prüft mit einem Stock: zu tief für seine Stiefel. {name} läuft am Zaun entlang und findet ein altes Brett. Till legt es über das Wasser wie eine Brücke. Er hält das Päckchen hoch und geht los. Das Brett wackelt. Ein Schritt, noch ein Schritt. Geschafft! Ida packt aus: blaue Wolle. „Genau wie der Himmel zwischen den Wolken“, sagt sie.',
          frage: { q: 'Was ist in dem Päckchen?', opts: ['blaue Wolle', 'ein roter Schal', 'weißes Garn'], ok: 0 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Postbote', 'Die Wolke', 'Das Huhn', 'Der Wetterhahn'],
          tut: ['tanzt', 'wartet auf die Sonne', 'singt im Regen', 'sucht einen Schirm'],
          wo: ['in der Pfütze', 'unter dem Regenbogen', 'auf dem Dach', 'vor der Tür'] }
      },
      {
        marke: '✉️',
        brief: {
          von: 'ida',
          text: 'Ich webe gerade ein Band in sieben Farben. Rot, Orange, Gelb, Grün, Blau und zweimal Lila. So viele Farben hat auch der Regenbogen. Gestern stand einer über meinem Haus. Ich bin mit dem Band vor die Tür gelaufen und habe verglichen. Der am Himmel war schöner, aber meiner bleibt.',
          frage: 'Wo hast du schon einmal einen Regenbogen gesehen?',
          wahl: ['Ich habe einen über dem Feld gesehen.', 'Er stand über unserem Haus.', 'Ich habe ihn vom Fenster aus gesehen.'],
          start: 'Mein Regenbogen stand',
          woerter: ['Himmel', 'Haus', 'Feld', 'Fenster', 'Regen', 'bunt']
        },
        kapitel: {
          titel: 'Der nasse Brief',
          text: 'Nun ist nur noch ein Brief übrig. Er ist für Oma Grete. Till greift in die Tasche und erschrickt. Der Brief ist feucht und weich. An der Pfütze ist wohl Wasser in die Tasche gespritzt. Die blaue Tinte ist verlaufen. Wo der Name stand, ist nur noch eine blaue Wolke. Till wird es ganz eng im Hals. Emil hat ihm doch die Post anvertraut. Langsam geht er zu Oma Gretes Haus. {name} bleibt dicht bei ihm. Vor der Tür steht Till lange still. Dann klopft er, ganz leise.',
          frage: { q: 'Was ist mit der Tinte geschehen?', opts: ['Sie ist getrocknet.', 'Sie ist verlaufen.', 'Sie ist rot geworden.'], ok: 1 }
        },
        spiel: { typ: 'geheim', von: 'grete', botschaft: 'KOMM HEREIN INS WARME' }
      },
      {
        marke: '🍵',
        brief: {
          von: 'hanne',
          text: 'Meine Hühner mögen keinen Regen. Beim ersten Tropfen rennen alle unter den Wagen. Dort stehen sie dicht beisammen und schimpfen leise. Nur die Enten freuen sich. Sie watscheln durch jede Pfütze und schnattern vor Glück. So hat jedes Wetter jemanden, der es mag.',
          frage: 'Bist du bei Regen lieber ein Huhn oder eine Ente?',
          wahl: ['Ich bin eine Ente und mag Pfützen.', 'Ich bin ein Huhn und bleibe trocken.', 'Mal so und mal so.'],
          start: 'Bei Regen bin ich',
          woerter: ['Ente', 'Huhn', 'Pfützen', 'trocken', 'nass', 'lieber']
        },
        kapitel: {
          titel: 'Am warmen Ofen',
          text: 'Oma Grete öffnet die Tür und sieht Tills Gesicht. „Komm erst einmal herein“, sagt sie. Till zeigt ihr den nassen Brief. Grete nimmt ihn behutsam in beide Hände. Sie legt ihn auf die warme Ofenbank. Nach einer Weile öffnet sie ihn vorsichtig. Innen ist die Schrift ganz klar geblieben. Grete liest, und ihre Augen beginnen zu leuchten. „Meine Schwester kommt zu Besuch, wenn die Kirschen blühen!“ Sie drückt den Brief ans Herz. „Das ist die schönste Post seit Langem“, sagt sie. „Ein wenig Regen schadet guten Worten nicht.“ Da kann Till wieder lachen.',
          frage: { q: 'Wer kommt bald zu Besuch?', opts: ['Gretes Bruder', 'Gretes Tante', 'Gretes Schwester'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'emil', anlass: 'Postbote Emil braucht zwei Schilder für den Briefkasten.', texte: ['Post für das Dorf', 'Briefe hier hinein'] }
      },
      {
        marke: '🌈',
        brief: {
          von: 'anselm',
          text: 'Ich mag den Regen. Jeder Tropfen läuft irgendwann in meinen Bach. Der Bach dreht das Mühlrad, und das Rad dreht den Stein. Der Stein mahlt das Korn zu Mehl. Aus dem Mehl backt Gesa unser Brot. So gesehen essen wir jeden Morgen ein Stück Regen.',
          frage: 'Was macht dich an einem Regentag froh?',
          wahl: ['Mich macht ein warmes Bad froh.', 'Ich freue mich über einen Regenbogen.', 'Ein gutes Buch macht mich froh.'],
          start: 'Froh macht mich',
          woerter: ['Regenbogen', 'Buch', 'Kakao', 'Spiel', 'Decke', 'Musik']
        },
        kapitel: {
          titel: 'Ein Bogen über dem Dorf',
          text: 'Till bringt die leere Tasche zurück. Emil sitzt im Bett und trinkt Tee. Till erzählt alles, auch das mit dem nassen Brief. Emil hört zu und schmunzelt. „Das ist mir schon oft passiert“, sagt er. „Hauptsache, die Post kommt an.“ Er holt sein Album mit den Briefmarken. Eine Marke löst er heraus und legt sie in Tills Hand. Darauf ist ein kleiner Regenbogen. „Für meinen besten Helfer.“ In diesem Augenblick wird es hell im Zimmer. {name} schaut zum Fenster. Draußen spannt sich ein Regenbogen über das ganze Dorf. Er reicht von der Mühle bis zum Hügel.',
          frage: { q: 'Was ist auf der Briefmarke zu sehen?', opts: ['ein kleiner Regenbogen', 'eine Sonne', 'ein Vogel'], ok: 0 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '👨', t: 'der Postbote' }, { e: '🐌', t: 'die Schnecke' }, { e: '🦆', t: 'die Ente' }, { e: '👵', t: 'die Oma' }, { e: '🐸', t: 'der Frosch' }, { e: '🧒', t: 'das Kind' }],
          wo: [{ e: '🌈', t: 'unter dem Regenbogen' }, { e: '💧', t: 'in der Pfütze' }, { e: '🚪', t: 'vor der Tür' }, { e: '🌉', t: 'auf der Brücke' }, { e: '☁️', t: 'auf einer Wolke' }, { e: '🌳', t: 'unter dem Baum' }],
          ding: [{ e: '☂️', t: 'einen Schirm' }, { e: '✉️', t: 'einen Brief' }, { e: '📦', t: 'ein Päckchen' }, { e: '👢', t: 'einen Stiefel' }, { e: '🍵', t: 'eine Tasse Tee' }, { e: '🧢', t: 'eine Mütze' }] }
      }
    ]
  };

  /* ---- wk_fr07: Am Teich – Froschlaich und Kaulquappen ---- */
  P.wochen.wk_fr07 = {
    serie: 'Der Wassergucker',
    tage: [
      {
        marke: '🐸',
        brief: {
          von: 'agathe',
          text: 'Am Rand der nassen Wiese blühen jetzt die Sumpfdotterblumen. Sie sind gelb wie Butter und glänzen in der Sonne. Ihre Füße stehen am liebsten im Nassen. Ich schaue sie nur an und lasse sie stehen. Ein Frosch saß heute mitten zwischen ihnen. Er fand sie wohl genauso schön wie ich.',
          frage: 'Was findest du in der Natur besonders schön?',
          wahl: ['Ich finde bunte Blumen schön.', 'Am schönsten finde ich alte Bäume.', 'Ich mag Schmetterlinge besonders gern.'],
          start: 'Besonders schön finde ich',
          woerter: ['Blumen', 'Bäume', 'Schmetterlinge', 'Steine', 'Wolken', 'Vögel']
        },
        kapitel: {
          titel: 'Pünktchen im Wasser',
          text: 'Opa Jakob geht mit Till und {name} zum Teich. Im flachen Wasser am Schilf liegt etwas Sonderbares. Es sieht aus wie ein Klumpen Wackelpudding. Darin stecken hundert schwarze Pünktchen. „Das ist Froschlaich“, sagt Opa Jakob. „Aus jedem Punkt wird einmal ein Frosch.“ Till möchte ein wenig davon mit nach Hause nehmen. Opa Jakob schüttelt freundlich den Kopf. „Der Laich gehört in den Teich“, sagt er. „Aber ich baue dir etwas. Damit kannst du unter das Wasser schauen.“ Till macht große Augen. „Unter das Wasser?“ Opa Jakob lacht. „Warte bis morgen.“',
          frage: { q: 'Was liegt im flachen Wasser?', opts: ['Froschlaich', 'ein alter Schuh', 'ein Fisch'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Fischers Fritz fischt frische Fische, frische Fische fischt Fischers Fritz.', 'Kleine kecke Kaulquappen kitzeln kalte Karpfen.'] }
      },
      {
        marke: '🔨',
        brief: {
          von: 'anselm',
          text: 'Auf meinem Mühlteich schwimmt eine Ente mit acht Küken. Sie sind braun und gelb gefleckt und kaum größer als ein Ei. Wenn die Mutter ruft, paddeln alle hinter ihr her. Nur das kleinste trödelt immer. Dann dreht die Ente um und holt es. Ich könnte ihnen den ganzen Tag zusehen.',
          frage: 'Wem könntest du lange zusehen?',
          wahl: ['Ich sehe gern den Vögeln zu.', 'Ich sehe gern Ameisen bei der Arbeit zu.', 'Ich schaue gern den Fischen zu.'],
          start: 'Lange zusehen kann ich',
          woerter: ['Vögeln', 'Ameisen', 'Fischen', 'Katzen', 'Wolken', 'gern']
        },
        kapitel: {
          titel: 'Ein Kasten mit Glasboden',
          text: 'In der Werkstatt liegen vier glatte Bretter bereit. Opa Jakob sägt, und Till hält fest. Dann fügen sie die Bretter zu einem Kasten zusammen. Der Kasten hat keinen Deckel und keinen Boden. „Da fällt ja alles durch“, sagt Till. Opa Jakob holt eine kleine Scheibe aus Glas. Sie stammt aus einem alten Stallfenster. Er setzt sie unten in den Kasten ein. Nun hat der Kasten einen Boden, durch den man schauen kann. Till hält ihn vor das Gesicht. {name} schaut von der anderen Seite herein. „Ein Wassergucker“, sagt Opa Jakob. „Morgen probieren wir ihn aus.“',
          frage: { q: 'Woraus ist der Boden des Kastens?', opts: ['aus Stoff', 'aus Glas', 'aus Blech'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Kasten', 'Brett', 'Glas', 'Boden'], satz: 'Opa Jakob sägt ein Brett.' }
      },
      {
        marke: '💧',
        brief: {
          von: 'grete',
          text: 'Heute erzähle ich am Spinnrad das Märchen vom Froschkönig. Eine goldene Kugel fällt in den Brunnen, und ein Frosch holt sie herauf. Dafür möchte er mit am Tisch sitzen. Als Kind fand ich den Frosch ein wenig frech. Heute mag ich ihn gern. Er hält, was er verspricht.',
          frage: 'Welches Tier aus einem Märchen magst du?',
          wahl: ['Ich mag den gestiefelten Kater.', 'Ich mag den Frosch mit der Krone.', 'Am liebsten mag ich die sieben Geißlein.'],
          start: 'Aus den Märchen mag ich',
          woerter: ['Frosch', 'Kater', 'Wolf', 'Geißlein', 'Esel', 'Märchen']
        },
        kapitel: {
          titel: 'Es tropft hinein',
          text: 'Am Teich legen sich Till und Opa Jakob flach auf den Steg. {name} bleibt dicht daneben. Till drückt den Wassergucker langsam auf das Wasser. Für einen Augenblick sieht er grüne Stängel und eine Schnecke. Dann wird das Bild trüb. Zwischen Holz und Glas sickert Wasser herein. Tropfen um Tropfen füllt sich der Kasten. Till hebt ihn heraus, und es rinnt aus allen Fugen. „So ein Pech“, sagt er leise. Opa Jakob kratzt sich am Kopf. „Holz und Glas allein halten nicht dicht. Wir brauchen etwas, das die Fugen schließt.“ Da fällt Till der Imker ein.',
          frage: { q: 'Was sickert in den Kasten?', opts: ['Sand', 'Öl', 'Wasser'], ok: 2 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Frosch', 'Die Ente', 'Das Entenküken', 'Der Schwan'],
          tut: ['quakt', 'taucht nach Schnecken', 'wartet auf den Regen', 'zählt die Mücken'],
          wo: ['im Schilf', 'unter dem Steg', 'am Teich', 'hinter der alten Weide'] }
      },
      {
        marke: '🐝',
        brief: {
          von: 'emil',
          text: 'Mein Weg führt in diesen Tagen am Schilf vorbei. Dort baut ein Schwanenpaar sein Nest. Es ist so breit wie ein Wagenrad. Ein Schwan sitzt darauf, der andere hält Wache. Ich mache einen großen Bogen und ziehe meine Mütze. Der Schwan nickt nicht zurück, aber er lässt mich vorbei.',
          frage: 'Wen grüßt du auf deinem Weg?',
          wahl: ['Ich grüße unsere Nachbarn.', 'Ich grüße die Katze am Zaun.', 'Ich winke den Leuten im Bus.'],
          start: 'Auf meinem Weg grüße ich',
          woerter: ['Nachbarn', 'Katze', 'Hund', 'Freunde', 'winken', 'freundlich']
        },
        kapitel: {
          titel: 'Wachs von Imker Jost',
          text: 'Imker Jost dreht den Wassergucker in den Händen. „Da hilft Bienenwachs“, sagt er. Er wärmt einen gelben Klumpen in einem kleinen Topf. Bald duftet die ganze Hütte süß und warm. Mit einem Pinsel streicht Jost das flüssige Wachs in jede Fuge. Till und {name} schauen von der Bank aus zu. Das Wachs wird blass und fest. „Nun die Probe“, sagt Jost. Er drückt den Kasten in die volle Regentonne. Till zählt langsam bis zwanzig. Kein Tropfen kommt herein. Das Glas bleibt klar und trocken. „Dicht wie ein Fass!“, ruft Till.',
          frage: { q: 'Womit macht Jost die Fugen dicht?', opts: ['mit Bienenwachs', 'mit Lehm', 'mit Harz'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'jost', anlass: 'Imker Jost braucht zwei Schilder für sein Regal.', texte: ['Honig vom Sommer', 'Wachs für Kerzen'] }
      },
      {
        marke: '🦎',
        brief: {
          von: 'rosa',
          text: 'Ich habe heute einen Frosch aus Ton geformt. Er ist so groß wie meine Faust und hat dicke Backen. Zuerst sah er aus wie eine Kartoffel mit Augen. Dann habe ich ihm Beine zum Springen gemacht. Jetzt sitzt er auf dem Fensterbrett und trocknet. Er schaut hinaus, als wartete er auf Regen.',
          frage: 'Was steht bei dir auf dem Fensterbrett?',
          wahl: ['Dort steht eine Blume im Topf.', 'Auf meinem Fensterbrett liegen Steine.', 'Dort sitzt oft unsere Katze.'],
          start: 'Auf meinem Fensterbrett',
          woerter: ['Blume', 'Topf', 'Steine', 'Muschel', 'Katze', 'steht']
        },
        kapitel: {
          titel: 'Die Welt unter dem Wasser',
          text: 'Die Sonne scheint auf den Teich. Till liegt neben Opa Jakob auf dem Steg und schaut durch das Glas. Alles ist klar wie durch ein Fenster. Grüne Stängel stehen da wie ein kleiner Wald. Eine Schnecke kriecht langsam ein Blatt hinauf. Ein Käfer rudert vorbei und trägt eine silberne Luftblase. Und dort, zwischen den Pflanzen, schwebt ein kleiner Drache. Er hat einen Kamm auf dem Rücken. Sein Bauch leuchtet orange. „Ein Molch“, flüstert Opa Jakob. Dann darf {name} schauen. Till sucht den Froschlaich. Die Punkte sind keine Punkte mehr. Sie sind kleine Kommas, und sie zappeln!',
          frage: { q: 'Was trägt der Käfer?', opts: ['einen Halm', 'eine silberne Luftblase', 'einen Stein'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐸', t: 'der Frosch' }, { e: '🦆', t: 'die Ente' }, { e: '🦢', t: 'der Schwan' }, { e: '🐟', t: 'der Fisch' }, { e: '👴', t: 'der Opa' }, { e: '🐌', t: 'die Schnecke' }],
          wo: [{ e: '🌿', t: 'im Schilf' }, { e: '🌉', t: 'auf dem Steg' }, { e: '🌳', t: 'unter der Weide' }, { e: '💧', t: 'im Teich' }, { e: '🛶', t: 'im Boot' }, { e: '🏡', t: 'im Garten' }],
          ding: [{ e: '🔍', t: 'eine Lupe' }, { e: '👑', t: 'eine Krone' }, { e: '🎣', t: 'eine Angel' }, { e: '🥾', t: 'einen Stiefel' }, { e: '💍', t: 'einen Ring' }, { e: '🐚', t: 'eine Muschel' }] }
      },
      {
        marke: '👀',
        brief: {
          von: 'hanne',
          text: 'Meine Gänse gehen jeden Morgen im Gänsemarsch zum Teich. Vorn läuft die alte graue Gans, dahinter alle anderen. Keine überholt, keine bleibt stehen. Am Wasser gibt es dann ein großes Geschnatter. Abends kommen sie in derselben Reihe zurück. Ich muss nur das Tor aufmachen.',
          frage: 'Mit wem gehst du gern spazieren?',
          wahl: ['Ich gehe gern mit meiner Familie.', 'Ich gehe gern mit einem Hund.', 'Am liebsten gehe ich mit Freunden.'],
          start: 'Spazieren gehe ich gern mit',
          woerter: ['Familie', 'Freunden', 'Hund', 'Oma', 'Opa', 'zusammen']
        },
        kapitel: {
          titel: 'Wo ist der Laich?',
          text: 'Drei Tage lang regnet es. Till muss zu Hause bleiben und wartet ungeduldig. Endlich reißt der Himmel auf. Mit Opa Jakob und {name} läuft er zum Teich. Doch im flachen Wasser stimmt etwas nicht. Der runde Klumpen ist zusammengefallen. Nur ein paar graue Fetzen treiben noch am Schilf. Kein einziges schwarzes Komma ist zu sehen. „Sie sind fort“, sagt Till erschrocken. „Alle fort!“ Opa Jakob reicht ihm ruhig den Wassergucker. „Schau erst einmal genau hin“, sagt er. Till legt sich auf den Steg. Seine Hände zittern ein wenig.',
          frage: { q: 'Wie lange regnet es?', opts: ['eine Woche lang', 'einen Tag lang', 'drei Tage lang'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'jakob', botschaft: 'SCHAU GENAU HIN' }
      },
      {
        marke: '🦢',
        brief: {
          von: 'jost',
          text: 'Meine Bienen haben Durst. An warmen Tagen fliegen sie zum Rand des Teiches. Dort setzen sie sich auf das nasse Moos und trinken. Dann tragen sie das Wasser heim in den Stock. Ich habe ihnen eine flache Schale mit Steinen hingestellt. So haben sie es nicht mehr so weit.',
          frage: 'Was trinkst du, wenn du großen Durst hast?',
          wahl: ['Ich trinke am liebsten Wasser.', 'Ich trinke gern Apfelsaft.', 'Ich mag kalten Tee mit Zitrone.'],
          start: 'Bei großem Durst trinke ich',
          woerter: ['Wasser', 'Saft', 'Tee', 'Milch', 'kalt', 'Glas']
        },
        kapitel: {
          titel: 'Hundert kleine Schwimmer',
          text: 'Till drückt den Wassergucker auf das Wasser. Zuerst sieht er nur grüne Stängel. Dann hält er den Atem an. An jedem Stängel hängen winzige schwarze Wesen. Sie wedeln mit ihren Schwänzchen. Eines löst sich und schwimmt im Zickzack davon. „Kaulquappen!“, ruft Till. „Sie sind geschlüpft!“ Opa Jakob nickt. „Bald wachsen ihnen Beine, erst hinten und dann vorn. Zuletzt verschwindet der Schwanz.“ Auch {name} schaut lange durch das Glas. Am Schilf gleitet still ein Schwan vorbei. „Ich komme jede Woche wieder“, sagt Till. Opa Jakob lächelt. „Und ich komme mit.“',
          frage: { q: 'Was hängt an den Stängeln?', opts: ['kleine Schnecken', 'Kaulquappen', 'Wassertropfen'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Hab nur Geduld', rollen: ['Kaulquappe', 'Frosch'],
          zeilen: [[0, 'Guten Tag! Wer bist denn du?'], [1, 'Ich bin ein Frosch. Und du wirst auch einer.'],
            [0, 'Ich? Ich habe doch gar keine Beine.'], [1, 'Die wachsen noch. Erst hinten, dann vorn.'],
            [0, 'Und mein schöner Schwanz?'], [1, 'Der wird immer kleiner, bis er fort ist.'],
            [0, 'Kann ich dann auch so weit springen wie du?'], [1, 'Noch weiter! Hab nur Geduld, kleiner Schwimmer.']] }
      }
    ]
  };
})(window.L = window.L || {});
