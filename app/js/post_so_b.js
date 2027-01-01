/* Lieschen – Tagespost: Sommer, Wochen 8–13 und die Zwischentage des Sommers. Format: docs/TAGESPOST.md */
(function (L) {
  'use strict';
  var P = L.post = L.post || {};
  P.wochen = P.wochen || {};
  P.zwischen = P.zwischen || {};

  /* ---- wk_so08: Zelten am See ---- */
  P.wochen.wk_so08 = {
    serie: 'Die Flaschenpost',
    tage: [
      {
        marke: '⛺',
        brief: {
          von: 'hanne',
          text: 'Heute früh war der Hof ganz still. Viele Leute sind in den Ferien am See. Meine Hühner stört das nicht. Sie scharren im Sand und nehmen ein Staubbad. Die Kühe stehen im Schatten unter der Linde. Ich mache heute Abend auch Ferien: auf der Bank vor dem Haus.',
          frage: 'Wo machst du am liebsten Ferien?',
          wahl: ['Ich mache gern Ferien am Meer.', 'Am liebsten bin ich bei Oma.', 'Ich bleibe gern zu Hause im Garten.'],
          start: 'Am liebsten bin ich',
          woerter: ['Meer', 'Berge', 'Garten', 'Oma', 'Zelt', 'zu Hause']
        },
        kapitel: {
          titel: 'Das Zelt am See',
          text: 'Es ist Ferienzeit. Opa Jakob, Till und {name} wandern zum See. Opa Jakob trägt das Zelt auf dem Rücken. Am Ufer steht eine alte Weide, dort bauen sie es auf. Till klopft die Pflöcke in den Boden. {name} prüft jede Ecke und schnuppert am Stoff. Dann sitzen alle drei vor dem Zelt und schauen aufs Wasser. Ein Schwan zieht still vorbei. Die Sonne sinkt, und der See wird golden. Da blitzt etwas im Schilf, grün und rund. „Was ist das?“, fragt Till. „Das holen wir morgen zusammen“, sagt Opa Jakob.',
          frage: { q: 'Wo bauen sie das Zelt auf?', opts: ['bei der alten Weide', 'auf dem Steg', 'hinter der Mühle'], ok: 0 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Schwan', 'Die Ente', 'Das Boot', 'Opa Jakob'],
          tut: ['schläft', 'schaukelt', 'wartet auf den Mond', 'träumt vom Sommer'],
          wo: ['am See', 'im Schilf', 'neben dem Zelt', 'unter der Weide'] }
      },
      {
        marke: '🌊',
        brief: {
          von: 'rosa',
          text: 'Im Sommer stelle ich meine Töpferscheibe vor die Tür. Heute habe ich sechs Becher gedreht. Der Ton war kühl und glatt in meinen Händen. Eine Amsel saß auf dem Zaun und sah mir zu. Jetzt trocknen die Becher im Schatten. In der prallen Sonne bekämen sie Risse.',
          frage: 'Was machst du gern mit deinen Händen?',
          wahl: ['Ich knete gern Teig.', 'Ich baue gern im Sand.', 'Ich male und bastle gern.'],
          start: 'Mit meinen Händen',
          woerter: ['kneten', 'bauen', 'malen', 'Sand', 'Ton', 'Teig']
        },
        kapitel: {
          titel: 'Etwas Grünes im Schilf',
          text: 'Am Morgen liegt Nebel über dem See. Till kann es kaum erwarten. Opa Jakob sucht einen langen Ast mit einer Gabel am Ende. Er kniet sich ans Ufer, und Till hält ihn am Gürtel fest. {name} schaut gespannt zu. Der Ast reicht gerade bis ins Schilf. Sacht zieht Opa Jakob das grüne Ding heran. Es ist eine Flasche, dick und alt. Ein Korken steckt darin, mit rotem Wachs verschlossen. Till hält sie gegen das Licht. Im Glas liegt ein gerolltes Blatt Papier. „Eine Flaschenpost!“, flüstert Till.',
          frage: { q: 'Womit ist der Korken verschlossen?', opts: ['mit einer Schnur', 'mit rotem Wachs', 'mit Lehm'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Fischers Fritze fischt frische Fische.', 'Zwei Zelte zittern zwischen zehn Zweigen.'] }
      },
      {
        marke: '📜',
        brief: {
          von: 'emil',
          text: 'In den Ferien bekomme ich viele bunte Karten in die Tasche. Sie kommen vom Meer und aus den Bergen. Auf einer Marke war heute ein Leuchtturm. Ich trage die Karten gern aus. Jede bringt ein Stück Ferne ins Dorf. Am Abend tun mir die Füße weh, aber ich bin froh.',
          frage: 'Wem würdest du gern eine Karte schreiben?',
          wahl: ['Ich schreibe gern an meine Oma.', 'Ich schreibe an meinen besten Freund.', 'Ich schreibe eine Karte an Emil.'],
          start: 'Ich schreibe gern an',
          woerter: ['Oma', 'Opa', 'Freund', 'Freundin', 'Tante', 'Karte']
        },
        kapitel: {
          titel: 'Der Brief in der Flasche',
          text: 'Opa Jakob löst das Wachs mit seinem Taschenmesser. Plopp, macht der Korken. Till zieht das Blatt vorsichtig heraus. Es ist gelb geworden und riecht nach Keller. Die Schrift ist blass, aber man kann sie lesen. Till liest langsam vor: „Ich bin ein Junge aus dem Dorf. Wer diese Flasche findet, soll mir schreiben. Ich warte auf Antwort.“ Darunter steht kein Name. Da ist nur ein kleines Bild, mit Tinte gemalt. Es zeigt ein rundes Horn mit einer Schleife. {name} betrachtet es lange. „Wer malt denn ein Horn?“, fragt Till.',
          frage: { q: 'Was ist unter den Brief gemalt?', opts: ['ein Fisch', 'ein Schiff', 'ein Horn'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'SCHREIB MIR BALD' }
      },
      {
        marke: '🦢',
        brief: {
          von: 'gesa',
          text: 'Für die Leute am See backe ich kleine Brote. Man nennt sie Wanderbrote. Sie haben eine feste Kruste und bleiben lange frisch. Heute kamen zwölf Stück aus dem Ofen. Eins ist mir zu dunkel geraten. Das esse ich selbst, mit Butter und Schnittlauch.',
          frage: 'Was packst du für einen Ausflug in deinen Rucksack?',
          wahl: ['Ich packe Brot und einen Apfel ein.', 'Ich nehme eine Flasche Wasser mit.', 'Ich packe meine Decke ein.'],
          start: 'In meinen Rucksack packe ich',
          woerter: ['Brot', 'Apfel', 'Wasser', 'Decke', 'Mütze', 'Buch']
        },
        kapitel: {
          titel: 'Wer malt ein Horn?',
          text: 'Den ganzen Vormittag denkt Till nach. Er malt mit einem Stock Zeichen in den Sand. „Schmied Konrad würde ein Hufeisen malen“, sagt er. „Müller Anselm ein Mühlrad und Imker Jost eine Biene.“ Opa Jakob nickt. „Aber ein Horn? Im Dorf bläst niemand ein Horn.“ {name} läuft um die Zeichen herum. Der Schwan gleitet nah am Ufer vorbei, als wollte er mitraten. „Der Junge von damals ist heute ein Mann“, sagt Opa Jakob. „Das Blatt ist älter als du.“ Till seufzt. Da klingelt es hell oben auf dem Weg.',
          frage: { q: 'Was würde Schmied Konrad malen?', opts: ['einen Hammer', 'ein Hufeisen', 'einen Amboss'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🦢', t: 'der Schwan' }, { e: '👴', t: 'der Opa' }, { e: '🐸', t: 'der Frosch' }, { e: '🦆', t: 'die Ente' }, { e: '🐟', t: 'der Fisch' }, { e: '👦', t: 'der Junge' }],
          wo: [{ e: '⛺', t: 'im Zelt' }, { e: '🛶', t: 'im Boot' }, { e: '🌊', t: 'am See' }, { e: '🌳', t: 'unter der Weide' }, { e: '🏝️', t: 'auf der Insel' }, { e: '🌉', t: 'auf der Brücke' }],
          ding: [{ e: '📜', t: 'einen Brief' }, { e: '🎣', t: 'eine Angel' }, { e: '🔦', t: 'eine Lampe' }, { e: '🐚', t: 'eine Muschel' }, { e: '🧺', t: 'einen Korb' }, { e: '🥖', t: 'ein Brot' }] }
      },
      {
        marke: '🚲',
        brief: {
          von: 'till',
          text: 'Ich schreibe dir aus dem Zelt. Heute früh hat mich ein Frosch geweckt. Er saß auf meinem Schuh und sah mich an. Opa Jakob sagt, das bringt Glück. Zum Frühstück gab es Brot mit Honig. Draußen schmeckt alles doppelt so gut.',
          frage: 'Was isst du gern, wenn du draußen bist?',
          wahl: ['Ich esse draußen gern Brot mit Käse.', 'Am liebsten esse ich Kirschen.', 'Ich mag Gurke und Tomate.'],
          start: 'Draußen esse ich gern',
          woerter: ['Brot', 'Käse', 'Kirschen', 'Gurke', 'Ei', 'Kuchen']
        },
        kapitel: {
          titel: 'Emil kommt mit dem Rad',
          text: 'Es ist Postbote Emil mit seinem Rad. „Post für das Zelt am See!“, ruft er und lacht. Er bringt eine Karte von Oma Grete. Till nimmt sie entgegen. Da bleibt {name} wie angewurzelt stehen und schaut auf Emils Tasche. Vorn auf dem Leder glänzt ein kleines Zeichen aus Messing. Es ist ein rundes Horn mit einer Schleife. Till wird ganz heiß vor Aufregung. Er sieht Opa Jakob an, und Opa Jakob zwinkert. Emil merkt nichts. Er trinkt einen Becher Wasser und radelt pfeifend davon. „Ein Posthorn“, flüstert Till. „Es ist Emil!“',
          frage: { q: 'Was glänzt auf Emils Tasche?', opts: ['ein Stern', 'ein Schlüssel', 'ein Horn aus Messing'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'emil', anlass: 'Emil braucht zwei Schilder für den Briefkasten am Zeltplatz.', texte: ['Post vom Zeltplatz', 'Bitte hier einwerfen'] }
      },
      {
        marke: '✉️',
        brief: {
          von: 'jakob',
          text: 'Als ich ein Junge war, habe ich auch am See gezeltet. Unser Zelt war eine alte Plane über einem Seil. Es regnete hinein, aber das war uns gleich. Heute habe ich ein Schiffchen aus Rinde geschnitzt. Es hat einen Mast aus einem Zweig. Ein Blatt ist das Segel.',
          frage: 'Was würdest du gern aus Holz bauen?',
          wahl: ['Ich würde gern ein Boot bauen.', 'Ich baue gern ein Vogelhaus.', 'Ich möchte ein Baumhaus bauen.'],
          start: 'Aus Holz baue ich',
          woerter: ['Boot', 'Vogelhaus', 'Baumhaus', 'Stuhl', 'Kiste', 'Schiff']
        },
        kapitel: {
          titel: 'Die Antwort',
          text: '„Wir sagen es ihm nicht einfach“, meint Till. „Er hat um einen Brief gebeten.“ Also setzt sich Till auf den Baumstumpf und schreibt. Er schreibt langsam und in seiner schönsten Schrift. „Lieber Junge mit dem Horn! Deine Flasche ist angekommen. Sie lag im Schilf bei der alten Weide. Viele Grüße vom See.“ {name} sitzt daneben und passt auf, dass der Wind das Blatt nicht holt. Opa Jakob faltet einen Umschlag aus Packpapier. Vorn malt Till ein kleines Horn darauf. Morgen kommt Emil wieder vorbei. Ob er sich freut?',
          frage: { q: 'Woraus faltet Opa Jakob den Umschlag?', opts: ['aus Zeitung', 'aus Packpapier', 'aus Stoff'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Flasche', 'Schilf', 'Brief', 'Horn'], satz: 'Die Flasche lag im Schilf.' }
      },
      {
        marke: '📯',
        brief: {
          von: 'anselm',
          text: 'Am Mühlbach ist es im Sommer schön kühl. Heute saß eine Libelle auf meinem Mehlsack. Sie war blau und glänzte wie Glas. Ich habe ganz still gehalten. Dann flog sie weiter zum Mühlrad. Jetzt habe ich Mehl an der Nase und ein Lächeln im Gesicht.',
          frage: 'Welches kleine Tier hast du schon einmal genau beobachtet?',
          wahl: ['Ich habe eine Schnecke beobachtet.', 'Ich habe einen Käfer gesehen.', 'Ich schaue gern den Ameisen zu.'],
          start: 'Ich beobachte gern',
          woerter: ['Schnecke', 'Käfer', 'Ameise', 'Libelle', 'Biene', 'klein']
        },
        kapitel: {
          titel: 'Emils erste Post',
          text: 'Am nächsten Tag reicht Till dem Postboten den Umschlag. Emil sieht das kleine Horn und stutzt. Er liest den Brief einmal und dann noch einmal. Seine Augen werden feucht. „Dreißig Sommer habe ich auf Antwort gewartet“, sagt er leise. „Ich war acht Jahre alt. Ich habe die Flasche mit meinem Vater vom Steg geworfen.“ Er setzt sich zu ihnen vor das Zelt. „Jeden Tag trage ich Briefe aus. Aber dieser hier ist für mich.“ {name} rückt ganz nah an ihn heran. Emil steckt den Brief in die Tasche, gleich über dem Herzen.',
          frage: { q: 'Wie lange hat Emil auf Antwort gewartet?', opts: ['dreißig Sommer', 'drei Wochen', 'zehn Tage'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Post für den Postboten', rollen: ['Till', 'Emil'],
          zeilen: [[0, 'Emil, heute habe ich Post für dich.'], [1, 'Für mich? Ich bringe doch sonst die Briefe.'],
            [0, 'Schau auf den Umschlag. Kennst du das Zeichen?'], [1, 'Ein Horn! Das habe ich früher immer gemalt.'],
            [0, 'Deine Flasche lag im Schilf am See.'], [1, 'Nach so vielen Jahren! Und du hast geantwortet.'],
            [0, 'Das stand doch darin: Wer sie findet, soll schreiben.'], [1, 'Danke, Till. Das ist mein schönster Brief.']] }
      }
    ]
  };

  /* ---- wk_so09: Kräuterwiese und Kräutersträuße ---- */
  P.wochen.wk_so09 = {
    serie: 'Das siebte Kraut',
    tage: [
      {
        marke: '🌿',
        brief: {
          von: 'agathe',
          text: 'Heute früh war die Wiese noch nass vom Tau. Ich warte immer, bis die Sonne die Blätter getrocknet hat. Erst dann pflücke ich. Die Minze duftet am stärksten, wenn man sie leicht reibt. Meine Finger riechen jetzt den ganzen Tag danach. Das ist mein liebstes Parfüm.',
          frage: 'Welchen Duft magst du besonders gern?',
          wahl: ['Ich mag den Duft von Minze.', 'Ich rieche gern frisches Brot.', 'Ich mag den Duft von Regen.'],
          start: 'Ich rieche gern',
          woerter: ['Minze', 'Brot', 'Regen', 'Rosen', 'Heu', 'frisch']
        },
        kapitel: {
          titel: 'Sieben Kräuter',
          text: 'Kräuterfrau Agathe steht vor ihrer Hütte und bindet Sträuße. Till und {name} schauen ihr zu. „Jetzt im Hochsommer binde ich den großen Strauß“, sagt Agathe. „Er braucht sieben Kräuter, so ist es seit alter Zeit.“ Sie zählt an den Fingern ab. „Kamille, Minze, Salbei, Thymian, Schafgarbe und Lavendel. Das sind sechs.“ Till wartet. „Und das siebte?“ Agathe seufzt. „Die Königskerze. Sie gehört in die Mitte, groß und gelb. Aber in diesem Jahr finde ich keine.“ {name} hebt den Kopf. Till sagt: „Wir suchen sie für dich!“',
          frage: { q: 'Wie viele Kräuter braucht der große Strauß?', opts: ['fünf', 'sieben', 'neun'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Kraut', 'Strauß', 'Minze', 'sieben'], satz: 'Der Strauß braucht sieben Kräuter.' }
      },
      {
        marke: '🦋',
        brief: {
          von: 'ida',
          text: 'Ich habe heute Wolle gelb gefärbt. Dazu habe ich Blüten vom Rainfarn gekocht. Der Topf dampfte, und die Wolle schwamm darin wie eine Wolke. Nach einer Stunde war sie gelb wie Butter. Jetzt hängt sie an der Leine und tropft. Die Spatzen wundern sich darüber.',
          frage: 'Welche Farbe magst du am liebsten?',
          wahl: ['Meine liebste Farbe ist Gelb.', 'Ich mag Blau am liebsten.', 'Ich mag alle bunten Farben.'],
          start: 'Meine liebste Farbe ist',
          woerter: ['Gelb', 'Blau', 'Rot', 'Grün', 'bunt', 'hell']
        },
        kapitel: {
          titel: 'Auf der Wiese',
          text: 'Agathe malt die Königskerze auf einen Zettel. Sie ist hoch wie ein Kind und trägt viele gelbe Blüten. Ihre Blätter sind weich wie Wolle. Till und {name} laufen auf die Kräuterwiese. Dort summt und duftet es. Sie finden blauen Salbei und weiße Schafgarbe. Sie finden Klee, Glockenblumen und einen Grashüpfer. {name} schnuppert an jedem Halm. Aber etwas Hohes, Gelbes steht nirgends. Till lässt sich ins Gras fallen. „Die Wiese ist so groß“, sagt er. „Wo sollen wir nur suchen?“ Ein Zitronenfalter fliegt vorbei, als wüsste er den Weg.',
          frage: { q: 'Wie sind die Blätter der Königskerze?', opts: ['weich wie Wolle', 'glatt wie Glas', 'spitz wie Nadeln'], ok: 0 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🦋', t: 'der Schmetterling' }, { e: '👵', t: 'die Oma' }, { e: '🐇', t: 'der Hase' }, { e: '🐝', t: 'die Biene' }, { e: '🐌', t: 'die Schnecke' }, { e: '👩‍🌾', t: 'die Bäuerin' }],
          wo: [{ e: '🌼', t: 'auf der Wiese' }, { e: '🏡', t: 'im Garten' }, { e: '🌳', t: 'unter dem Baum' }, { e: '🏚️', t: 'in der Hütte' }, { e: '🧺', t: 'im Korb' }, { e: '⛰️', t: 'auf dem Berg' }],
          ding: [{ e: '💐', t: 'einen Strauß' }, { e: '🍵', t: 'einen Tee' }, { e: '✂️', t: 'eine Schere' }, { e: '🌿', t: 'ein Kraut' }, { e: '👒', t: 'einen Hut' }, { e: '🍯', t: 'ein Glas Honig' }] }
      },
      {
        marke: '🧺',
        brief: {
          von: 'grete',
          text: 'Unter meinem Kopfkissen liegt ein kleines Säckchen. Darin ist Lavendel aus dem Garten. Ich habe es selbst genäht, mit winzigen Stichen. Wenn ich mich abends hinlege, duftet es ganz fein. Dann schlafe ich schnell ein. Und ich träume von blauen Feldern.',
          frage: 'Was hilft dir beim Einschlafen?',
          wahl: ['Mir hilft eine Geschichte.', 'Ich kuschle mit meinem Stofftier.', 'Mir hilft ein leises Lied.'],
          start: 'Beim Einschlafen hilft mir',
          woerter: ['Geschichte', 'Lied', 'Stofftier', 'Decke', 'Licht', 'leise']
        },
        kapitel: {
          titel: 'Fragen im Dorf',
          text: 'Am nächsten Morgen fragen sie im Dorf. Bäuerin Hanne schüttelt den Kopf. „Auf meinen Weiden wächst sie nicht. Die Kühe treten alles platt.“ Imker Jost überlegt lange. „Meine Bienen mögen sie. Aber wo sie in diesem Jahr steht, weiß ich nicht.“ Müllerin Gesa kennt nur die Kräuter für ihr Brot. Till wird immer stiller. {name} bleibt dicht an seiner Seite. Am Mittag sitzen sie auf der Bank am Brunnen. Da kommt Oma Grete mit ihrem Korb vorbei. „Ihr schaut aber betrübt“, sagt sie. „Was sucht ihr denn?“',
          frage: { q: 'Wer kommt mit einem Korb vorbei?', opts: ['Weberin Ida', 'Oma Grete', 'Töpferin Rosa'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Auf der Bank am Brunnen', rollen: ['Oma Grete', 'Till'],
          zeilen: [[0, 'Till, du schaust so betrübt. Was ist los?'], [1, 'Wir suchen eine Blume und finden sie nicht.'],
            [0, 'Wie sieht sie denn aus?'], [1, 'Groß und gelb, mit Blättern wie Wolle.'],
            [0, 'Ah, die Königskerze! Die liebt Steine und Sonne.'], [1, 'Dann suchen wir auf der falschen Wiese.'],
            [0, 'Schaut dort, wo sonst nichts wachsen will.'], [1, 'Danke, Oma Grete! Jetzt habe ich eine Idee.']] }
      },
      {
        marke: '🌼',
        brief: {
          von: 'jost',
          text: 'Meine Bienen lieben die Kräuterwiese. Am Thymian summt es von früh bis spät. Ich setze mich oft mit Abstand ins Gras und schaue zu. Jede Biene besucht viele hundert Blüten am Tag. Keine drängelt, keine eilt. Davon kann ich noch etwas lernen.',
          frage: 'Wobei kannst du gut ruhig und geduldig sein?',
          wahl: ['Ich bin geduldig beim Malen.', 'Beim Bauen bin ich ganz ruhig.', 'Ich kann gut Tiere beobachten.'],
          start: 'Ruhig bin ich beim',
          woerter: ['Malen', 'Bauen', 'Lesen', 'Basteln', 'Zuhören', 'Puzzle']
        },
        kapitel: {
          titel: 'Oma Gretes Rat',
          text: 'Till erzählt von der Königskerze. Oma Grete setzt sich zu ihnen. „Als Mädchen nannten wir sie Wetterkerze“, sagt sie. „Sie mag keine fette Wiese. Sie mag Steine, Sand und viel Sonne.“ Till denkt nach. Steine und Sonne? Oma Grete nickt. „Sucht dort, wo sonst nichts wachsen will.“ Dann geht sie weiter. {name} schaut die Dorfstraße hinauf. Wo ist es steinig und heiß? Am Backhaus blühen Rosen. An der Mühle ist es feucht und kühl. Da hört Till ein helles Klingen: ping, ping, ping. „Die Schmiede!“, ruft er.',
          frage: { q: 'Was mag die Königskerze?', opts: ['Schatten und Moos', 'nasse Wiesen', 'Steine und Sonne'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'agathe', botschaft: 'SUCHT BEI DEN STEINEN' }
      },
      {
        marke: '⚒️',
        brief: {
          von: 'konrad',
          text: 'In der Schmiede ist es im Sommer sehr heiß. Darum fange ich früh am Morgen an. Heute habe ich eine alte Gartenschere geschliffen. Nun schneidet sie wieder jeden Halm. Mittags stelle ich die Füße in einen Eimer Wasser. Das zischt beinahe.',
          frage: 'Was machst du, wenn dir sehr heiß ist?',
          wahl: ['Ich trinke kaltes Wasser.', 'Ich setze mich in den Schatten.', 'Ich esse ein Eis.'],
          start: 'Wenn mir heiß ist',
          woerter: ['Wasser', 'Schatten', 'Eis', 'trinken', 'baden', 'kühl']
        },
        kapitel: {
          titel: 'Hinter der Schmiede',
          text: 'Schmied Konrad steht am Amboss und wischt sich die Stirn. „Eine hohe gelbe Blume?“, fragt er. „Kommt mit.“ Er führt sie hinter die Schmiede. Dort liegt ein Haufen alter Steine in der prallen Sonne. Und mittendrin stehen drei Königskerzen, höher als Till. Ihre Blüten leuchten wie kleine Sonnen. Hummeln summen daran auf und ab. „Die wollte ich schon ausreißen“, brummt Konrad. „Ich dachte, es sei Unkraut.“ Till schluckt. „Bitte nicht! Agathe braucht sie.“ {name} steht ganz still vor den hohen Stängeln. Aber dürfen sie einfach eine abschneiden?',
          frage: { q: 'Wie viele Königskerzen stehen hinter der Schmiede?', opts: ['drei', 'eine', 'zehn'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Blaukraut bleibt Blaukraut und Brautkleid bleibt Brautkleid.', 'Sieben Kräuterfrauen kochen sieben Kannen Kräutertee.'] }
      },
      {
        marke: '🍵',
        brief: {
          von: 'hanne',
          text: 'Meine Hühner haben heute die Kräuter entdeckt. Ich hatte ein Büschel Petersilie in den Auslauf gelegt. Erst haben sie es nur angeschaut. Dann hat die braune Berta gepickt. Nun wollen alle davon haben. Morgen bekommen sie ein wenig Oregano dazu.',
          frage: 'Welches Gemüse oder Kraut schmeckt dir gut?',
          wahl: ['Mir schmecken Gurken sehr gut.', 'Ich mag Möhren am liebsten.', 'Ich esse gern Schnittlauch auf Brot.'],
          start: 'Mir schmeckt',
          woerter: ['Gurke', 'Möhre', 'Tomate', 'Schnittlauch', 'Erbsen', 'lecker']
        },
        kapitel: {
          titel: 'Eine für den Strauß',
          text: 'Till holt Agathe. Sie kommt mit ihrem Korb und ihrer kleinen Schere. Lange steht sie vor den drei Königskerzen und lächelt. „Wir nehmen nur eine“, sagt sie. „Die zweite bleibt für die Hummeln. Die dritte darf ihre Samen streuen. Dann wachsen hier später neue.“ Konrad kratzt sich am Kopf. „Dann bleibt der Steinhaufen eben liegen“, sagt er. Agathe schneidet den schönsten Stängel ab. Till darf ihn tragen, mit beiden Händen. Er ist leicht und riecht ein wenig nach Honig. {name} läuft voraus zur Kräuterhütte. Jetzt fehlt nur noch das Binden.',
          frage: { q: 'Für wen bleibt die zweite Königskerze?', opts: ['für die Kühe', 'für die Hummeln', 'für den Schmied'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'agathe', anlass: 'Agathe braucht zwei Schilder für ihre Kräuterhütte.', texte: ['Tee aus Kräutern', 'Bitte nicht pflücken'] }
      },
      {
        marke: '💐',
        brief: {
          von: 'till',
          text: 'Ich habe ein Rätsel für dich. Es ist grün und riecht nach Zahnpasta. Es wächst im Garten und kommt in den Tee. Weißt du es schon? Es ist die Minze! Opa Jakob hat es gleich erraten, aber er hat auch geschnuppert.',
          frage: 'Was für Rätsel magst du gern?',
          wahl: ['Ich mag Rätsel über Tiere.', 'Ich mag Bilderrätsel am liebsten.', 'Ich denke mir selbst Rätsel aus.'],
          start: 'Ich mag Rätsel über',
          woerter: ['Tiere', 'Pflanzen', 'Zahlen', 'Wörter', 'schwer', 'leicht']
        },
        kapitel: {
          titel: 'Der große Strauß',
          text: 'Vor der Hütte liegen die Kräuter auf dem Tisch. Agathe stellt die Königskerze in die Mitte. Till reicht ihr die anderen, eins nach dem anderen. Kamille, Minze, Salbei, Thymian, Schafgarbe und Lavendel. Agathe wickelt einen Faden darum und macht einen festen Knoten. Der Strauß ist so dick wie Tills Arm. Er duftet nach dem ganzen Sommer. Agathe hängt ihn unter das Dach, kopfüber im Schatten. „Im Winter koche ich daraus Tee“, sagt sie. „Dann denke ich an euch beide.“ {name} schnuppert noch einmal. Till zählt leise nach: Es sind sieben.',
          frage: { q: 'Wohin hängt Agathe den Strauß?', opts: ['an den Zaun', 'über den Ofen', 'unter das Dach'], ok: 2 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Hummel', 'Der Schmied', 'Das Kräutlein', 'Oma Grete'],
          tut: ['summt', 'döst', 'bindet einen Strauß', 'riecht an der Minze'],
          wo: ['auf der Wiese', 'hinter der Schmiede', 'im Garten', 'unter dem Dach'] }
      }
    ]
  };

  /* ---- wk_so10: Beim Imker: Honig schleudern ---- */
  P.wochen.wk_so10 = {
    serie: 'Tills erster Honig',
    tage: [
      {
        marke: '🐝',
        brief: {
          von: 'jost',
          text: 'Heute habe ich an meinen Kästen gelauscht. Man legt das Ohr nicht daran, man bleibt ein Stück davor stehen. Drinnen brummt es tief und zufrieden. So klingt ein gesundes Volk. Die Linden sind verblüht, aber die Waben sind voll. Bald ist es Zeit für die Ernte.',
          frage: 'Welches Geräusch hörst du besonders gern?',
          wahl: ['Ich höre gern den Regen.', 'Ich mag das Zwitschern der Vögel.', 'Ich höre gern Musik.'],
          start: 'Ich höre gern',
          woerter: ['Regen', 'Vögel', 'Musik', 'Wind', 'Lachen', 'leise']
        },
        kapitel: {
          titel: 'Eine Einladung',
          text: 'Imker Jost klopft bei Till an die Tür. „Diese Woche schleudere ich Honig“, sagt er. „Magst du mir helfen?“ Till freut sich, aber dann wird ihm mulmig. Im Frühling hat ihn eine Biene in den Fuß gestochen. Das hat gebrannt. „Ich weiß nicht“, murmelt er. {name} sieht ihn an. Jost nickt bedächtig. „Du musst nicht nah heran. Komm einfach und schau von weitem zu. Ich habe einen Hut mit Schleier für dich.“ Till überlegt die ganze Nacht. Am Morgen zieht er lange Hosen an.',
          frage: { q: 'Wohin hat die Biene Till gestochen?', opts: ['in den Fuß', 'in die Hand', 'in die Nase'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'jost', botschaft: 'KOMM ZUR HONIGERNTE' }
      },
      {
        marke: '👒',
        brief: {
          von: 'gesa',
          text: 'Heute gab es bei mir Honigbrot. Ich rühre einen Löffel Honig in den Teig. Dann wird die Kruste dunkel und glänzt. Das ganze Backhaus riecht danach. Müller Anselm kam gleich dreimal herein. Jedes Mal hatte er eine andere Ausrede.',
          frage: 'Was isst du gern auf deinem Brot?',
          wahl: ['Ich esse gern Honig auf Brot.', 'Am liebsten mag ich Butter.', 'Ich mag Käse auf meinem Brot.'],
          start: 'Auf meinem Brot mag ich',
          woerter: ['Honig', 'Butter', 'Käse', 'Marmelade', 'Quark', 'süß']
        },
        kapitel: {
          titel: 'Zehn Schritte Abstand',
          text: 'Josts Bienenkästen stehen am Rand der Blumenwiese. Sie sind blau, gelb und rot. Jost setzt Till den Hut auf und zieht den Schleier zurecht. „Du bleibst am Birnbaum stehen“, sagt er. „Das sind zehn Schritte Abstand.“ Till stellt sich an den Stamm, und {name} bleibt bei ihm. Von hier sieht er die Fluglöcher. Bienen kommen und gehen, ohne Eile. Manche tragen gelbe Höschen aus Blütenstaub. Es summt wie ein leises Lied. Till vergisst beinahe sein Herzklopfen. Dann zündet Jost etwas an, und Rauch steigt auf.',
          frage: { q: 'Wo bleibt Till stehen?', opts: ['am Zaun', 'am Birnbaum', 'am Brunnen'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Biene', 'Der Imker', 'Das Honigglas', 'Die Hummel'],
          tut: ['summt', 'glänzt in der Sonne', 'macht eine Pause', 'wartet auf den Abend'],
          wo: ['am Birnbaum', 'auf der Wiese', 'im Schleuderhaus', 'neben dem Kasten'] }
      },
      {
        marke: '🏺',
        brief: {
          von: 'rosa',
          text: 'Ich habe kleine Honigtöpfe gedreht. Jeder bekommt einen Deckel mit einem Knauf. Auf den Knauf setze ich eine winzige Biene aus Ton. Das ist eine knifflige Arbeit. Drei Bienen sind mir schon zerbrochen. Die vierte sitzt jetzt und sieht sehr zufrieden aus.',
          frage: 'Was hast du schon einmal mit viel Geduld geschafft?',
          wahl: ['Ich habe ein großes Puzzle gelegt.', 'Ich habe Schleifen binden gelernt.', 'Ich habe ein langes Bild gemalt.'],
          start: 'Mit Geduld habe ich',
          woerter: ['Puzzle', 'Schleife', 'Fahrrad', 'schwimmen', 'gelernt', 'gebaut']
        },
        kapitel: {
          titel: 'Rauch und Waben',
          text: 'Der Rauch kommt aus einer kleinen Kanne mit Blasebalg. „Keine Sorge“, ruft Jost leise. „Der Rauch macht die Bienen ruhig.“ Er hebt den Deckel vom blauen Kasten. Langsam zieht er einen Holzrahmen heraus. Darin hängt eine Wabe, schwer und golden. Bienen krabbeln darauf herum. Jost fegt sie mit einem weichen Besen sacht zurück. Kein einziges Mal bewegt er sich hastig. Till staunt. Die Bienen fliegen nicht zu ihm herüber. Sie haben nur ihren Kasten im Sinn. Sechs Waben trägt Jost ins Schleuderhaus. „Jetzt kannst du kommen“, sagt er. „Hier drin sind keine Bienen.“',
          frage: { q: 'Womit fegt Jost die Bienen zurück?', opts: ['mit der Hand', 'mit einem Tuch', 'mit einem weichen Besen'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'jost', anlass: 'Jost braucht zwei Schilder für seinen Honigstand.', texte: ['Frischer Sommerhonig', 'Leise bei den Bienen'] }
      },
      {
        marke: '🍯',
        brief: {
          von: 'emil',
          text: 'Heute hatte ich ein süßes Paket in der Tasche. Es war ein Glas Honig für eine Tante in der Stadt. Ich habe es ganz vorsichtig getragen. Eine Wespe ist mir den halben Weg gefolgt. Ich habe ihr freundlich gesagt: Das ist nicht für dich.',
          frage: 'Wem würdest du gern etwas Süßes schenken?',
          wahl: ['Ich schenke meiner Oma etwas.', 'Ich schenke es meiner Freundin.', 'Ich teile mit meiner Familie.'],
          start: 'Ich schenke gern',
          woerter: ['Oma', 'Opa', 'Mama', 'Papa', 'Freund', 'Kuchen']
        },
        kapitel: {
          titel: 'Die Schleuder dreht sich',
          text: 'Im Schleuderhaus ist es warm, und es riecht süß. Jost hebt mit einer Gabel die dünnen Wachsdeckel von den Waben. Darunter glänzt der Honig. Dann stellt er die Waben in eine große Trommel. „Nun bist du dran“, sagt er. Till fasst die Kurbel und dreht, erst langsam, dann schneller. Die Trommel surrt. Der Honig fliegt aus den Waben an die Wand der Trommel. Unten fließt er als goldener Faden aus dem Hahn. {name} schaut zu, wie das Sieb sich füllt. Till lacht. Da setzt sich etwas Kleines auf seinen Ärmel.',
          frage: { q: 'Was dreht Till?', opts: ['die Kurbel', 'das Mühlrad', 'den Schlüssel'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Bienen brummen bei blauen Blumen.', 'Hinter Hannes Haus hängen hundert Honigwaben.'] }
      },
      {
        marke: '🌻',
        brief: {
          von: 'agathe',
          text: 'Gegen Halsweh rühre ich Honig in den Salbeitee. Der Tee darf dabei nicht mehr kochen. Sonst verliert der Honig seine Kraft. Heute kam Opa Jakob mit rauer Stimme zu mir. Nach zwei Tassen hat er schon wieder gesungen. Na ja, gebrummt.',
          frage: 'Was tut dir gut, wenn du krank bist?',
          wahl: ['Mir tut warmer Tee gut.', 'Ich mag dann eine Geschichte hören.', 'Mir hilft viel Schlaf.'],
          start: 'Wenn ich krank bin',
          woerter: ['Tee', 'Schlaf', 'Decke', 'Suppe', 'Geschichte', 'Ruhe']
        },
        kapitel: {
          titel: 'Die Biene auf dem Ärmel',
          text: 'Es ist eine Biene. Sie muss mit einer Wabe hereingekommen sein. Till wird starr, und sein Herz klopft laut. „Jost!“, flüstert er. Jost kommt ohne Eile näher. „Ruhig atmen“, sagt er. „Sie will dir nichts tun. Sie ruht sich nur aus.“ Till atmet ein und aus. Die Biene putzt ihre Fühler. Ihre Flügel schimmern wie Glas. So nah hat Till noch nie eine Biene gesehen. Dann hebt sie ab und fliegt durch das offene Fenster hinaus. Till atmet tief durch. „Ich habe stillgehalten“, sagt er erstaunt. {name} drückt sich stolz an ihn.',
          frage: { q: 'Was putzt die Biene?', opts: ['ihre Beine', 'ihre Fühler', 'ihren Kopf'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Ruhig atmen', rollen: ['Till', 'Imker Jost'],
          zeilen: [[0, 'Jost, auf meinem Ärmel sitzt eine Biene!'], [1, 'Bleib ruhig stehen. Sie ruht sich nur aus.'],
            [0, 'Mein Herz klopft aber ganz laut.'], [1, 'Dann atme langsam ein und wieder aus.'],
            [0, 'Sie putzt ihre Fühler. Das sieht lustig aus.'], [1, 'Siehst du? Sie hat gar keine Eile.'],
            [0, 'Jetzt fliegt sie zum Fenster hinaus.'], [1, 'Das hast du gut gemacht, Till.']] }
      },
      {
        marke: '🥄',
        brief: {
          von: 'jakob',
          text: 'Aus Lindenholz schnitze ich einen Honiglöffel. Er hat vorn tiefe Rillen. Darin bleibt der Honig hängen und tropft nicht vom Brot. Solche Löffel hat schon mein Großvater gemacht. Seiner liegt noch in meiner Küche. Er ist dunkel geworden wie alter Honig.',
          frage: 'Welches alte Ding bei euch zu Hause magst du?',
          wahl: ['Ich mag unsere alte Uhr.', 'Ich mag das Buch von Oma.', 'Ich mag meinen alten Teddy.'],
          start: 'Bei uns gibt es',
          woerter: ['Uhr', 'Buch', 'Teddy', 'Stuhl', 'Bild', 'alt']
        },
        kapitel: {
          titel: 'Gläser und Schilder',
          text: 'Am nächsten Tag ist der Honig klar geworden. Jost füllt ihn in Gläser, eins nach dem anderen. Till schraubt die Deckel zu. Dann bekommt jedes Glas ein Schild. Till schreibt mit dem Pinsel: Sommerhonig. Beim ersten Schild wackeln die Buchstaben noch. Beim zehnten stehen sie gerade wie Zaunlatten. {name} bewacht die fertigen Gläser auf dem Tisch. Dreißig Stück sind es am Ende. Die Sonne scheint hindurch, und der ganze Tisch leuchtet. „Eins fehlt noch“, sagt Jost. „Heute Abend bringen wir den Bienen die leeren Waben zurück. Kommst du mit?“',
          frage: { q: 'Was schreibt Till auf die Schilder?', opts: ['Waldhonig', 'Blütensaft', 'Sommerhonig'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Honig', 'Wabe', 'Biene', 'Glas'], satz: 'Der Honig fließt ins Glas.' }
      },
      {
        marke: '🍞',
        brief: {
          von: 'grete',
          text: 'Mit Bienenwachs reibe ich meinen Faden ein. Dann gleitet er leichter durch den Stoff. Heute habe ich Knöpfe an Tills Jacke genäht. Es waren fünf Stück, alle abgerissen. Wie macht der Junge das nur? Ich glaube, er klettert zu gern auf Bäume.',
          frage: 'Wo kletterst du gern?',
          wahl: ['Ich klettere gern auf Bäume.', 'Ich klettere auf dem Spielplatz.', 'Ich klettere lieber gar nicht.'],
          start: 'Ich klettere gern',
          woerter: ['Baum', 'Spielplatz', 'Leiter', 'Felsen', 'hoch', 'oben']
        },
        kapitel: {
          titel: 'Danke, ihr Bienen',
          text: 'Am Abend ist die Luft mild, und die Bienen fliegen nur noch wenig. Till trägt wieder den Hut mit dem Schleier. Jost hängt die leeren Waben zurück in die Kästen. „Die Bienen lecken sie sauber“, erklärt er. Till steht am Birnbaum. Dann geht er von selbst fünf Schritte näher. Dort bleibt er stehen, und {name} steht neben ihm. Es summt leise aus den Kästen. „Danke, ihr Bienen“, sagt Till. Jost lächelt und reicht ihm ein Glas. Auf dem Schild steht in Josts Schrift: Tills erster Honig.',
          frage: { q: 'Wie viele Schritte geht Till näher?', opts: ['fünf', 'zwei', 'zwanzig'], ok: 0 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐝', t: 'die Biene' }, { e: '🐻', t: 'der Bär' }, { e: '👴', t: 'der Opa' }, { e: '🐭', t: 'die Maus' }, { e: '🦋', t: 'der Schmetterling' }, { e: '👧', t: 'das Mädchen' }],
          wo: [{ e: '🌻', t: 'bei den Sonnenblumen' }, { e: '🌳', t: 'unter dem Birnbaum' }, { e: '🏡', t: 'im Garten' }, { e: '🌼', t: 'auf der Wiese' }, { e: '🏠', t: 'im Haus' }, { e: '🛒', t: 'auf dem Markt' }],
          ding: [{ e: '🍯', t: 'ein Glas Honig' }, { e: '🥄', t: 'einen Löffel' }, { e: '👒', t: 'einen Hut' }, { e: '🍞', t: 'ein Brot' }, { e: '🕯️', t: 'eine Kerze' }, { e: '🌸', t: 'eine Blüte' }] }
      }
    ]
  };

  /* ---- wk_so11: Getreideernte und Strohpuppen ---- */
  P.wochen.wk_so11 = {
    serie: 'Der Hase im Korn',
    tage: [
      {
        marke: '🌾',
        brief: {
          von: 'hanne',
          text: 'In der Erntezeit stehe ich vor der Sonne auf. Dann ist die Luft noch kühl, und das Mähen geht leicht. Meine Hühner dürfen später auf das Stoppelfeld. Dort suchen sie nach Körnern, die liegen geblieben sind. Das ist für sie wie ein großes Fest. Sie kommen erst heim, wenn es dämmert.',
          frage: 'Wann stehst du am liebsten auf?',
          wahl: ['Ich stehe gern früh auf.', 'Ich schlafe am liebsten lange.', 'Ich stehe auf, wenn die Sonne scheint.'],
          start: 'Am Morgen stehe ich',
          woerter: ['früh', 'spät', 'müde', 'wach', 'Sonne', 'Frühstück']
        },
        kapitel: {
          titel: 'Die Sensen singen',
          text: 'Das Korn ist reif und golden. Am frühen Morgen beginnt die Ernte. Bäuerin Hanne und Opa Jakob mähen mit der Sense. Sst, sst, macht es bei jedem Schwung. Till bindet die Halme zu Garben. {name} läuft am Feldrand entlang und lauscht. Die Ähren rascheln im warmen Wind. Bis zum Mittag stehen schon zwanzig Garben. Da bleibt {name} plötzlich stehen. Mitten im Korn bewegt sich etwas. Zwei lange, braune Spitzen ragen aus den Halmen. Dann sind sie wieder fort. „Was war das?“, flüstert Till.',
          frage: { q: 'Womit mähen Hanne und Opa Jakob?', opts: ['mit der Sense', 'mit der Schere', 'mit dem Messer'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Hundert hurtige Hasen hoppeln hinter hohen Halmen.', 'Sieben Sensen sausen sacht durchs Sommerkorn.'] }
      },
      {
        marke: '🐇',
        brief: {
          von: 'anselm',
          text: 'Die ersten Säcke mit neuem Korn sind bei mir angekommen. Ich lasse die Körner durch meine Finger rieseln. Sie sind hart und trocken, so ist es gut. Das Mühlrad dreht sich wieder den ganzen Tag. Es klappert und rauscht. Für mich ist das die schönste Musik.',
          frage: 'Was machst du gern den ganzen Tag lang?',
          wahl: ['Ich spiele gern draußen.', 'Ich baue den ganzen Tag.', 'Ich lese und male gern.'],
          start: 'Den ganzen Tag könnte ich',
          woerter: ['spielen', 'bauen', 'malen', 'lesen', 'schwimmen', 'draußen']
        },
        kapitel: {
          titel: 'Zwei lange Ohren',
          text: 'Till schleicht näher und hält den Atem an. Zwischen den Halmen sitzt ein junger Hase. Er drückt sich flach in eine kleine Mulde. Sein Fell ist braun wie die Erde. Nur die Nase zittert ein wenig. „Er hat hier sein Bett“, flüstert Till. {name} rührt sich nicht. Der Hase schaut sie mit großen, dunklen Augen an. Dann legt er die Ohren an und macht sich noch kleiner. Hinter ihnen singen die Sensen. Sie kommen näher, Reihe um Reihe. Till sieht auf das Feld. Es wird mit jeder Stunde kleiner.',
          frage: { q: 'Wo sitzt der Hase?', opts: ['in einem Korb', 'in einer Mulde', 'unter einem Busch'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Pst, ein Hase!', rollen: ['Till', 'Bäuerin Hanne'],
          zeilen: [[0, 'Hanne, bitte halt an! Im Korn sitzt ein Hase.'], [1, 'Ein Hase? Dann stelle ich die Sense weg.'],
            [0, 'Er ist noch jung und ganz still.'], [1, 'Sicher macht ihm der Lärm Angst.'],
            [0, 'Was machen wir denn jetzt?'], [1, 'Wir lassen das letzte Stück Korn stehen.'],
            [0, 'Und dann läuft er von selbst fort?'], [1, 'Ja, am Abend, wenn alles ruhig ist.']] }
      },
      {
        marke: '☀️',
        brief: {
          von: 'konrad',
          text: 'Vor der Ernte kommen alle mit ihren Sensen zu mir. Ich dengle die Schneide mit dem Hammer, bis sie dünn ist. Ting, ting, ting, so geht das stundenlang. Eine scharfe Sense schneidet fast von selbst. Heute waren es neun Stück. Jetzt klingeln mir die Ohren.',
          frage: 'Wobei hilfst du zu Hause mit?',
          wahl: ['Ich helfe beim Tischdecken.', 'Ich gieße gern die Blumen.', 'Ich helfe beim Kochen.'],
          start: 'Zu Hause helfe ich',
          woerter: ['Tisch', 'Blumen', 'kochen', 'aufräumen', 'tragen', 'gern']
        },
        kapitel: {
          titel: 'Hanne weiß Rat',
          text: 'Till rennt zu Bäuerin Hanne. „Im Korn sitzt ein Hase!“, ruft er. Hanne stellt die Sense ab und wischt sich die Stirn. „Dann mähen wir heute nicht weiter“, sagt sie ruhig. „Das letzte Stück bleibt stehen. Hasen laufen erst los, wenn es still wird.“ Opa Jakob nickt. „So haben wir es früher auch gemacht.“ Mitten auf dem Stoppelfeld bleibt eine Insel aus Korn. Am Abend sitzen Hanne, Till und {name} am Feldrand und warten. Die Sonne geht unter. Doch der Hase kommt nicht heraus.',
          frage: { q: 'Was bleibt auf dem Stoppelfeld stehen?', opts: ['ein Wagen', 'eine Leiter', 'eine Insel aus Korn'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Korn', 'Hase', 'Sense', 'Garbe'], satz: 'Der Hase sitzt im Korn.' }
      },
      {
        marke: '☁️',
        brief: {
          von: 'ida',
          text: 'Aus Stroh kann man feine Bänder flechten. Ich weiche die Halme zuerst in Wasser ein. Dann brechen sie nicht. Heute habe ich ein Band für einen Sommerhut geflochten. Es glänzt wie Gold, und es kostet nichts. Man braucht nur Geduld und flinke Finger.',
          frage: 'Was kannst du flechten, knoten oder binden?',
          wahl: ['Ich kann einen Zopf flechten.', 'Ich kann eine Schleife binden.', 'Ich kann einen festen Knoten machen.'],
          start: 'Ich kann schon',
          woerter: ['Zopf', 'Schleife', 'Knoten', 'Band', 'flechten', 'binden']
        },
        kapitel: {
          titel: 'Wolken am Himmel',
          text: 'Am Morgen sitzt der Hase immer noch in seiner Mulde. Hanne schaut zum Himmel. Im Westen türmen sich graue Wolken. „Morgen kommt Regen“, sagt sie. „Das Korn muss vorher trocken in die Scheune.“ Till erschrickt. „Und der Hase?“ Hanne legt ihm die Hand auf die Schulter. „Er traut sich nicht über das kahle Feld. Dort gibt es kein Versteck.“ Till schaut hinüber zur Hecke. Sie ist weit weg, fünfzig Schritte oder mehr. Dazwischen liegen nur kurze Stoppeln. {name} läuft den Weg einmal ab. Till denkt und denkt.',
          frage: { q: 'Was kommt morgen?', opts: ['Regen', 'Schnee', 'Nebel'], ok: 0 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐇', t: 'der Hase' }, { e: '🐭', t: 'die Maus' }, { e: '👩‍🌾', t: 'die Bäuerin' }, { e: '🐴', t: 'das Pferd' }, { e: '🐦', t: 'der Vogel' }, { e: '👦', t: 'der Junge' }],
          wo: [{ e: '🌾', t: 'im Kornfeld' }, { e: '🏚️', t: 'in der Scheune' }, { e: '🌳', t: 'an der Hecke' }, { e: '🏡', t: 'auf dem Hof' }, { e: '⛰️', t: 'auf dem Hügel' }, { e: '🌉', t: 'auf der Brücke' }],
          ding: [{ e: '🎎', t: 'eine Strohpuppe' }, { e: '👒', t: 'einen Strohhut' }, { e: '🥖', t: 'ein Brot' }, { e: '🧺', t: 'einen Korb' }, { e: '🌧️', t: 'eine Regenwolke' }, { e: '🔔', t: 'eine Glocke' }] }
      },
      {
        marke: '👩‍🌾',
        brief: {
          von: 'gesa',
          text: 'Zur Ernte backe ich große Bleche mit Streuselkuchen. Die trage ich mittags aufs Feld. Alle setzen sich in den Schatten der Garben. Dann wird es ganz still, weil jeder kaut. Nur die Grillen zirpen weiter. Am Ende bleibt nie ein Krümel übrig.',
          frage: 'Welchen Kuchen magst du am liebsten?',
          wahl: ['Ich mag Streuselkuchen am liebsten.', 'Mein liebster Kuchen ist Apfelkuchen.', 'Ich esse gern Kuchen mit Kirschen.'],
          start: 'Mein liebster Kuchen ist',
          woerter: ['Streusel', 'Apfel', 'Kirschen', 'Schokolade', 'Sahne', 'lecker']
        },
        kapitel: {
          titel: 'Ein Weg aus Garben',
          text: 'Da fällt Tills Blick auf die Garben. Sie stehen überall auf dem Feld. „Wir bauen ihm einen Weg!“, ruft er. „Eine Reihe aus Garben, von der Insel bis zur Hecke.“ Hanne lacht leise. „Das ist ein guter Gedanke.“ Alle packen an. Opa Jakob trägt zwei Garben auf einmal. Till und Hanne stellen sie dicht nebeneinander. {name} prüft, ob darunter genug Platz ist. Bald zieht sich ein goldener Gang über das Stoppelfeld. Er ist schattig und duftet nach Stroh. „Jetzt gehen wir weg“, sagt Hanne. „Er braucht Ruhe.“',
          frage: { q: 'Woraus bauen sie den Weg?', opts: ['aus Steinen', 'aus Garben', 'aus Brettern'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Hase', 'Die Feldmaus', 'Das Pferd', 'Die Strohpuppe'],
          tut: ['döst', 'knabbert an einem Halm', 'wartet auf den Regen', 'hört die Grillen'],
          wo: ['im Korn', 'hinter der Garbe', 'an der Hecke', 'auf dem Stoppelfeld'] }
      },
      {
        marke: '🌙',
        brief: {
          von: 'till',
          text: 'Ich habe heute eine Feldmaus gesehen. Sie trug ein Korn im Maul und rannte damit los. Nach kurzer Zeit kam sie zurück und holte das nächste. Ich habe bis zwölf gezählt. Irgendwo hat sie eine Speisekammer. Die möchte ich zu gern einmal sehen.',
          frage: 'Was sammelst du gern?',
          wahl: ['Ich sammle schöne Steine.', 'Ich sammle Muscheln und Federn.', 'Ich sammle bunte Bilder.'],
          start: 'Ich sammle gern',
          woerter: ['Steine', 'Muscheln', 'Federn', 'Blätter', 'Bilder', 'Kastanien']
        },
        kapitel: {
          titel: 'In der Dämmerung',
          text: 'Am Abend wird das Feld still. Hanne, Till und {name} sitzen weit entfernt hinter dem Erntewagen. Die ersten Grillen zirpen. Lange geschieht nichts. Dann wackelt ein Halm am Rand der Insel. Eine Nase erscheint, dann zwei lange Ohren. Der Hase schnuppert in den goldenen Gang. Er macht einen Hüpfer und noch einen. Nun ist er unter den Garben verschwunden. Till drückt Hannes Hand. Hier raschelt es, dort raschelt es. Am Ende der Reihe springt etwas Braunes in die Hecke. „Er ist drüben“, flüstert Till. {name} atmet auf.',
          frage: { q: 'Wohin springt der Hase am Ende?', opts: ['in den Stall', 'in den Wagen', 'in die Hecke'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'LEISE DER HASE KOMMT' }
      },
      {
        marke: '🎎',
        brief: {
          von: 'jakob',
          text: 'Früher haben wir das Korn mit dem Flegel gedroschen. Vier Leute standen im Kreis und schlugen im Takt. Eins, zwei, drei, vier, immer reihum. Wer aus dem Takt kam, musste ein Lied singen. Ich habe in manchem Sommer viel gesungen. Heute lache ich darüber.',
          frage: 'Welches Lied singst du gern?',
          wahl: ['Ich singe gern ein Sommerlied.', 'Ich singe gern beim Wandern.', 'Am liebsten singe ich am Abend.'],
          start: 'Ich singe gern',
          woerter: ['Lied', 'Sommer', 'laut', 'leise', 'Abend', 'zusammen']
        },
        kapitel: {
          titel: 'Der Hase aus Stroh',
          text: 'Früh am Morgen mähen Hanne und Opa Jakob das letzte Stück. Die Mulde ist leer. Alle tragen die Garben zum Wagen, und das Pferd Bruno zieht an. Als die ersten Tropfen fallen, ist das Korn in der Scheune. Hanne gibt Till die allerletzten Halme. „Daraus bindet man eine Strohpuppe“, sagt sie. Till überlegt nicht lange. Er bindet einen runden Leib und zwei lange Ohren. {name} schaut genau zu. Der Hase aus Stroh bekommt einen Platz über dem Scheunentor. Von dort sieht er bis zur Hecke.',
          frage: { q: 'Was bindet Till aus den letzten Halmen?', opts: ['einen Hasen aus Stroh', 'einen Kranz', 'einen Besen'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'hanne', anlass: 'Hanne braucht zwei Schilder für das Scheunentor.', texte: ['Neues Korn', 'Hier wohnt ein Hase'] }
      }
    ]
  };

  /* ---- wk_so12: Sternschnuppennacht ---- */
  P.wochen.wk_so12 = {
    serie: 'Eine Sternschnuppe für Oma Grete',
    tage: [
      {
        marke: '🌠',
        brief: {
          von: 'emil',
          text: 'Gestern bin ich spät vom letzten Hof heimgegangen. Hanne hat mir eine Laterne geliehen. Über mir standen so viele Sterne wie Sandkörner. Ich habe den Großen Wagen gesucht und gleich gefunden. Er sieht aus wie ein Wagen ohne Pferd. Den könnte ich für die Post gut brauchen.',
          frage: 'Was siehst du am Himmel gern an?',
          wahl: ['Ich schaue gern die Wolken an.', 'Ich mag den Mond am liebsten.', 'Ich sehe gern die Sterne.'],
          start: 'Am Himmel sehe ich gern',
          woerter: ['Wolken', 'Mond', 'Sterne', 'Sonne', 'Vögel', 'Regenbogen']
        },
        kapitel: {
          titel: 'Sterne, die fallen',
          text: 'Postbote Emil bringt heute eine Nachricht für das ganze Dorf. „In diesen Nächten fallen Sternschnuppen“, ruft er von Tür zu Tür. „Morgen Abend steigen wir alle auf den Hügel!“ Till hüpft vor Freude. Auf dem Hügel ist der Himmel am weitesten. Bäuerin Hanne will Decken mitbringen. Müllerin Gesa verspricht etwas zum Knabbern. {name} läuft aufgeregt hin und her. „Wer eine Sternschnuppe sieht, darf sich etwas wünschen“, sagt Emil. „Aber man verrät es keinem.“ Till nickt. Dann rennt er los. Das muss er gleich Oma Grete erzählen.',
          frage: { q: 'Wohin wollen alle morgen Abend steigen?', opts: ['auf den Hügel', 'auf den Kirchturm', 'auf das Dach'], ok: 0 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🦉', t: 'die Eule' }, { e: '👵', t: 'die Oma' }, { e: '🦇', t: 'die Fledermaus' }, { e: '🦊', t: 'der Fuchs' }, { e: '👧', t: 'das Mädchen' }, { e: '🧚', t: 'die Fee' }],
          wo: [{ e: '🌙', t: 'unter dem Mond' }, { e: '⛰️', t: 'auf dem Hügel' }, { e: '🌼', t: 'auf der Wiese' }, { e: '⛺', t: 'im Zelt' }, { e: '🏠', t: 'am Fenster' }, { e: '🌲', t: 'am Waldrand' }],
          ding: [{ e: '🌠', t: 'eine Sternschnuppe' }, { e: '🔭', t: 'ein Fernrohr' }, { e: '🏮', t: 'eine Laterne' }, { e: '🍪', t: 'einen Keks' }, { e: '💎', t: 'einen Stein' }, { e: '🔑', t: 'einen Schlüssel' }] }
      },
      {
        marke: '🧶',
        brief: {
          von: 'grete',
          text: 'Abends sitze ich jetzt gern am offenen Fenster. Die Luft ist mild, und es duftet nach Heu. Ich stricke dabei an einer blauen Decke. In jede Ecke kommt ein kleiner gelber Stern. Zwei Sterne sind schon fertig. Für die anderen brauche ich noch ein paar Abende.',
          frage: 'Was machst du am Abend gern?',
          wahl: ['Ich höre gern eine Geschichte.', 'Ich kuschle mich in meine Decke.', 'Ich schaue aus dem Fenster.'],
          start: 'Am Abend mag ich',
          woerter: ['Geschichte', 'Decke', 'Fenster', 'spielen', 'lesen', 'kuscheln']
        },
        kapitel: {
          titel: 'Der Weg ist zu steil',
          text: 'Oma Grete sitzt am Spinnrad und hört Till zu. „Sternschnuppen“, sagt sie leise. „Als Mädchen habe ich einmal sieben in einer Nacht gezählt.“ Ihre Augen glänzen. Dann schaut sie auf ihre Knie. „Der Hügel ist zu steil für mich, Till. Meine Beine schaffen den Weg nicht mehr.“ Till wird still. „Geh nur mit den anderen“, sagt Oma Grete. „Und erzähl mir morgen davon.“ Sie lächelt, aber ein wenig traurig. Auf dem Heimweg tritt Till gegen einen Kiesel. {name} geht dicht neben ihm. Ohne Oma Grete ist es kein richtiges Fest.',
          frage: { q: 'Wie viele Sternschnuppen hat Oma Grete als Mädchen gezählt?', opts: ['drei', 'sieben', 'hundert'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'emil', anlass: 'Emil braucht zwei Schilder für den Weg zum Hügel.', texte: ['Zum Sternenhügel', 'Decken nicht vergessen'] }
      },
      {
        marke: '🔭',
        brief: {
          von: 'jakob',
          text: 'Ich habe ein altes Fernrohr auf dem Dachboden gefunden. Es gehörte meinem Onkel, der zur See fuhr. Das Messing war ganz stumpf. Ich habe es einen Nachmittag lang poliert. Jetzt sehe ich damit die Flecken auf dem Mond. Sie sehen aus wie ein Hase.',
          frage: 'Was würdest du gern einmal ganz nah sehen?',
          wahl: ['Ich würde gern den Mond sehen.', 'Ich möchte einen Adler nah sehen.', 'Ich würde gern einen Wal sehen.'],
          start: 'Ganz nah sehen möchte ich',
          woerter: ['Mond', 'Stern', 'Adler', 'Wal', 'Berg', 'Vogel']
        },
        kapitel: {
          titel: 'Tills Einfall',
          text: 'Till sitzt auf der Treppe und grübelt. Ein Wagen kommt den schmalen Pfad nicht hinauf. Tragen kann man Oma Grete auch nicht. {name} schaut über den Gartenzaun. Hinter Oma Gretes Haus liegt die große Wiese. Dort steht kein Baum und kein Dach im Weg. Till springt auf. „Der Himmel ist doch überall!“, ruft er. „Wenn Oma Grete nicht zum Hügel kann, kommt das Fest zu ihr.“ Er rennt zu Emil. Der Postbote hört zu und schmunzelt. „Das sage ich allen weiter“, verspricht er. „Aber Oma Grete verraten wir nichts.“',
          frage: { q: 'Was liegt hinter Oma Gretes Haus?', opts: ['der Mühlbach', 'ein Wald', 'die große Wiese'], ok: 2 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Mond', 'Die Grille', 'Das Glühwürmchen', 'Oma Grete'],
          tut: ['leuchtet', 'wartet auf einen Stern', 'summt ein Lied', 'schaut in die Nacht'],
          wo: ['über der Wiese', 'am Gartenzaun', 'hinter dem Haus', 'auf dem Hügel'] }
      },
      {
        marke: '🌙',
        brief: {
          von: 'ida',
          text: 'Ich webe gerade ein Tuch in der Farbe der Nacht. Das Blau kommt von einer Pflanze, die Waid heißt. Dazwischen webe ich helle Fäden aus Leinen. Sie blitzen wie kleine Sterne. Wenn das Tuch fertig ist, hänge ich es ans Fenster. Dann habe ich auch am Tag einen Sternenhimmel.',
          frage: 'Wovon träumst du gern?',
          wahl: ['Ich träume gern vom Fliegen.', 'Ich träume von Tieren.', 'Ich träume von einer Reise.'],
          start: 'Ich träume gern von',
          woerter: ['Fliegen', 'Tieren', 'Reise', 'Meer', 'Sternen', 'Pferden']
        },
        kapitel: {
          titel: 'Heimliche Vorbereitungen',
          text: 'Den ganzen Tag wird im Dorf heimlich gewerkelt. Opa Jakob baut einen Liegestuhl aus Holz und Leinen. Weberin Ida sucht ihre wärmsten Decken heraus. Müllerin Gesa sticht kleine Sterne aus Teig. Till malt ein Schild: Sternenwiese. {name} begleitet Emil von Hof zu Hof. Oma Grete merkt nichts. Sie wundert sich nur, dass Till dreimal am Zaun vorbeiläuft. Am Nachmittag schaut Till zum Himmel. Von Westen ziehen Wolken heran, dick und grau. Sein Herz wird schwer. Durch Wolken kann niemand Sterne sehen.',
          frage: { q: 'Was baut Opa Jakob?', opts: ['einen Liegestuhl', 'eine Leiter', 'einen Tisch'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Stern', 'Himmel', 'Wolke', 'Wunsch'], satz: 'Ein Stern fällt vom Himmel.' }
      },
      {
        marke: '🍪',
        brief: {
          von: 'gesa',
          text: 'Heute habe ich mich beim Backen verzählt. Es sollten vierzig Kekse werden. Am Ende lagen dreiundvierzig auf dem Blech. Die drei übrigen habe ich mit Anselm geteilt. Er bekam einen, ich bekam zwei. Schließlich habe ich sie ja gebacken.',
          frage: 'Was teilst du gern mit anderen?',
          wahl: ['Ich teile gern meine Kekse.', 'Ich teile mein Spielzeug.', 'Ich teile gern einen Apfel.'],
          start: 'Ich teile gern',
          woerter: ['Kekse', 'Spielzeug', 'Apfel', 'Kuchen', 'Stifte', 'Freunde']
        },
        kapitel: {
          titel: 'Wolken über der Wiese',
          text: 'Am Abend klopft es an Oma Gretes Tür. Draußen steht das halbe Dorf mit Decken und Körben. „Der Hügel kommt heute zu dir“, sagt Till. Oma Grete schlägt die Hände zusammen. Opa Jakob führt sie zum Liegestuhl auf der Wiese. Alle legen sich auf die Decken. Doch über ihnen hängt eine graue Wolkendecke. Kein einziger Stern ist zu sehen. Niemand murrt. Gesa reicht die Sternkekse herum. „Dann erzähle ich euch etwas“, sagt Oma Grete. Sie beginnt das Märchen vom Sterntaler. Da streicht ein kühler Wind über die Wiese.',
          frage: { q: 'Was reicht Gesa herum?', opts: ['Apfelsaft', 'Sternkekse', 'Honigbrote'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Schnelle Sternschnuppen schießen still übers schlafende Städtchen.', 'Zwischen zwei Wolken zwinkern zwanzig Sterne.'] }
      },
      {
        marke: '☁️',
        brief: {
          von: 'agathe',
          text: 'An warmen Abenden blüht in meinem Garten die Nachtkerze. Ihre gelben Blüten gehen erst in der Dämmerung auf. Man kann dabei zusehen, so schnell geht es. Dann kommen die Nachtfalter und trinken daraus. Ich sitze mit meinem Tee daneben. Das ist mein Abendtheater.',
          frage: 'Welche Blume gefällt dir besonders gut?',
          wahl: ['Mir gefällt die Sonnenblume.', 'Ich mag Rosen besonders gern.', 'Mir gefallen Gänseblümchen.'],
          start: 'Mir gefällt',
          woerter: ['Sonnenblume', 'Rose', 'Tulpe', 'Gänseblümchen', 'gelb', 'schön']
        },
        kapitel: {
          titel: 'Der Wind hilft',
          text: 'Der Wind wird stärker und schiebt die Wolken vor sich her. Erst reißt ein kleines Loch auf. Ein Stern blinkt hindurch, dann noch einer. Oma Grete erzählt weiter, und alle lauschen. Das Loch wird größer und größer. Als das Märchen zu Ende ist, ist der Himmel frei. Tausend Sterne stehen über der Wiese. „So viele“, flüstert Till. {name} liegt still neben ihm und schaut nach oben. Die Grillen zirpen. Keiner sagt ein Wort. Alle warten. Ob heute wirklich ein Stern fällt?',
          frage: { q: 'Wer schiebt die Wolken fort?', opts: ['der Regen', 'der Mond', 'der Wind'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'emil', botschaft: 'KOMMT ALLE ZUR WIESE' }
      },
      {
        marke: '🌟',
        brief: {
          von: 'rosa',
          text: 'Ich habe eine Laterne aus Ton gemacht. In die Wand habe ich kleine Sterne gestochen. Gestern Abend habe ich ein Licht hineingestellt. Da tanzten lauter helle Sterne an meiner Stubenwand. Meine Katze hat versucht, einen zu fangen. Sie hat es bald aufgegeben.',
          frage: 'Was leuchtet bei dir zu Hause schön?',
          wahl: ['Bei uns leuchtet eine kleine Lampe.', 'Meine Laterne leuchtet schön.', 'Der Mond scheint in mein Zimmer.'],
          start: 'Bei mir leuchtet',
          woerter: ['Lampe', 'Laterne', 'Mond', 'Stern', 'hell', 'warm']
        },
        kapitel: {
          titel: 'Der helle Strich',
          text: 'Da zieht ein heller Strich quer über den Himmel. Er ist still und schnell wie ein Gedanke. „Oh!“, ruft Oma Grete. Sie hat ihn als Erste gesehen. Sie schließt die Augen und wünscht sich etwas. Gleich darauf fällt ein zweiter Stern und ein dritter. Jeder auf der Wiese bekommt seinen Wunsch. Nur Till wünscht sich nichts. {name} sieht ihn fragend an. „Mein Wunsch ist schon wahr geworden“, flüstert Till. Oma Grete drückt seine Hand. Über ihnen leuchtet der Sommerhimmel, weit und klar.',
          frage: { q: 'Wer sieht die erste Sternschnuppe?', opts: ['Oma Grete', 'Emil', 'Gesa'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Unter den Sternen', rollen: ['Oma Grete', 'Till'],
          zeilen: [[0, 'Till, hast du den hellen Strich gesehen?'], [1, 'Ja! Du hast ihn zuerst entdeckt.'],
            [0, 'Ich habe mir gleich etwas gewünscht.'], [1, 'Was denn? Nein, halt, das bleibt geheim.'],
            [0, 'Richtig. Und was wünschst du dir?'], [1, 'Nichts. Mein Wunsch ist schon da.'],
            [0, 'Du hast das Fest zu mir gebracht.'], [1, 'Ohne dich wäre es kein Fest gewesen.']] }
      }
    ]
  };

  /* ---- wk_so13: Sonnenblumen und Schwalben sammeln sich ---- */
  P.wochen.wk_so13 = {
    serie: 'Pieps lernt fliegen',
    tage: [
      {
        marke: '🌻',
        brief: {
          von: 'hanne',
          text: 'Meine Sonnenblumen lassen schon die Köpfe hängen. Die Kerne werden dick und schwer. Heute früh hing eine Meise kopfüber an einer Blüte. Sie hat gepickt und gepickt. Ich lasse ihr gern etwas. Den Rest trockne ich für meine Hühner und für den Winter.',
          frage: 'Welchen Vogel siehst du oft?',
          wahl: ['Ich sehe oft eine Amsel.', 'Bei uns wohnen viele Spatzen.', 'Ich sehe oft Meisen im Garten.'],
          start: 'Ich sehe oft',
          woerter: ['Amsel', 'Spatz', 'Meise', 'Taube', 'Schwalbe', 'Ente']
        },
        kapitel: {
          titel: 'Das Nest im Kuhstall',
          text: 'Die Sonnenblumen am Hof sind höher als Till. Auf dem Draht darüber sitzen Schwalben in einer langen Reihe. „Sie sammeln sich für die große Reise“, sagt Bäuerin Hanne. „Aber eine Familie ist noch nicht so weit.“ Sie führt Till und {name} in den Kuhstall. Hoch oben am Balken klebt ein Nest aus Lehm. Vier kleine Köpfe schauen über den Rand. Die Eltern fliegen ein und aus und bringen Mücken. „Das ist die späte Brut“, flüstert Hanne. „Hoffentlich lernen sie das Fliegen noch rechtzeitig.“',
          frage: { q: 'Woraus ist das Nest gebaut?', opts: ['aus Lehm', 'aus Stroh', 'aus Moos'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'hanne', anlass: 'Hanne braucht zwei Schilder für den Kuhstall.', texte: ['Bitte Tür offen lassen', 'Schwalben im Stall'] }
      },
      {
        marke: '🐦',
        brief: {
          von: 'till',
          text: 'Ich habe mich heute neben eine Sonnenblume gestellt. Sie ist zwei Köpfe größer als ich. Im Frühling war ihr Kern kleiner als mein Fingernagel. Wie macht sie das nur? Ich esse auch jeden Tag und wachse viel langsamer. Opa Jakob sagt, ich soll Geduld haben.',
          frage: 'Was kannst du jetzt, was du früher nicht konntest?',
          wahl: ['Ich kann jetzt Fahrrad fahren.', 'Ich kann schon gut schwimmen.', 'Ich kann jetzt ganze Sätze lesen.'],
          start: 'Jetzt kann ich',
          woerter: ['Fahrrad', 'schwimmen', 'lesen', 'schreiben', 'klettern', 'allein']
        },
        kapitel: {
          titel: 'Drei fliegen aus',
          text: 'Am nächsten Morgen ist im Stall viel los. Ein Junges hockt auf dem Nestrand und flattert. Dann lässt es sich fallen und fliegt. Es schafft eine Runde über den Kühen. Das zweite folgt, dann das dritte. Sie landen auf dem Balken und zwitschern laut. Till klatscht leise in die Hände. {name} zählt mit den Augen nach. Eins, zwei, drei. Im Nest sitzt noch ein Schwälbchen. Es ist das kleinste. Es duckt sich tief hinein und rührt sich nicht. „Dich nenne ich Pieps“, flüstert Till.',
          frage: { q: 'Wie nennt Till das kleinste Schwälbchen?', opts: ['Flocke', 'Pieps', 'Federchen'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Nest', 'Stall', 'fliegen', 'klein'], satz: 'Die Schwalbe fliegt ins Nest.' }
      },
      {
        marke: '🐄',
        brief: {
          von: 'grete',
          text: 'Die Abende werden schon ein wenig kühler. Ich habe meine Wolljacke aus der Truhe geholt. Sie riecht noch nach Lavendel. Auf der Gartenbank ist es trotzdem am schönsten. Von dort höre ich die Schwalben schwatzen. Sie haben sich viel zu erzählen vor der Reise.',
          frage: 'Was erzählst du gern, wenn du heimkommst?',
          wahl: ['Ich erzähle, was ich gespielt habe.', 'Ich erzähle von meinen Freunden.', 'Ich erzähle, was lustig war.'],
          start: 'Ich erzähle gern von',
          woerter: ['Schule', 'Freunden', 'Spielen', 'Tieren', 'lustig', 'heute']
        },
        kapitel: {
          titel: 'Pieps traut sich nicht',
          text: 'Zwei Tage vergehen. Die drei Geschwister jagen schon draußen über dem Hof. Pieps sitzt immer noch im Nest. Die Eltern bringen ihm Futter, aber immer seltener. Sie setzen sich auf den Balken gegenüber und rufen. Es klingt wie: Komm, komm! Pieps schiebt sich bis an den Rand. Er schaut hinunter. Der Stallboden ist weit weg. Schnell rutscht er wieder zurück. Till seufzt. „Ich kann es dir nicht vormachen“, sagt er. Hanne legt den Arm um ihn. „Jeder hat seine Zeit“, sagt sie. „Wir warten.“',
          frage: { q: 'Wo sitzen die Eltern und rufen?', opts: ['auf dem Dach', 'auf dem Zaun', 'auf dem Balken'], ok: 2 }
        },
        spiel: { typ: 'zunge', verse: ['Zwischen zwei Zwetschgenzweigen zwitschern zwei Schwalben.', 'Schwarze Schwalben schweben schnell über schwere Sonnenblumen.'] }
      },
      {
        marke: '🐈',
        brief: {
          von: 'anselm',
          text: 'Unter dem Dach meiner Mühle wohnen Mehlschwalben. Das passt gut zu einem Müller, finde ich. Ihre Nester kleben außen an der Wand. Heute saßen alle Jungen auf dem Mühlrad, das gerade stillstand. Ich habe mit dem Mahlen gewartet. Das Mehl läuft mir ja nicht davon.',
          frage: 'Worauf wartest du gern ein bisschen?',
          wahl: ['Ich warte gern auf den Nachtisch.', 'Ich warte auf meinen Geburtstag.', 'Ich warte gern auf Besuch.'],
          start: 'Ich warte gern auf',
          woerter: ['Besuch', 'Geburtstag', 'Ferien', 'Nachtisch', 'Schnee', 'Post']
        },
        kapitel: {
          titel: 'Der erste Flug',
          text: 'Am dritten Morgen bringen die Eltern kein Futter ins Nest. Sie fliegen mit einer Mücke im Schnabel dicht vorbei. Pieps reckt sich, so weit er kann. Da kippt er über den Rand. Till hält die Luft an. Pieps fällt und breitet die Flügel aus. Und die Luft trägt ihn! Er flattert schief durch den Stall. Er landet im Heu neben der Futterkrippe. Dort sitzt er und zittert. {name} bleibt ganz ruhig stehen. Aber durch die Stalltür schleicht gerade Minka, die Hofkatze.',
          frage: { q: 'Wo landet Pieps?', opts: ['im Heu', 'im Wassertrog', 'auf dem Dach'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Komm, kleiner Pieps!', rollen: ['Schwalbenmutter', 'Pieps'],
          zeilen: [[0, 'Komm, Pieps! Deine Geschwister fliegen schon.'], [1, 'Der Boden ist so weit unten.'],
            [0, 'Schau nicht hinunter. Schau zu mir.'], [1, 'Und wenn meine Flügel zu klein sind?'],
            [0, 'Sie sind genau richtig für dich.'], [1, 'Hält mich die Luft denn wirklich?'],
            [0, 'Sie trägt jede Schwalbe. Auch dich.'], [1, 'Gut. Ich zähle bis drei und komme.']] }
      },
      {
        marke: '🌤️',
        brief: {
          von: 'jost',
          text: 'Meine Bienen fliegen jetzt zu den Sonnenblumen. Sie kommen mit gelbem Staub auf dem Rücken heim. Der Sommer neigt sich, das merken sie genau. Im Kasten rücken sie schon enger zusammen. Ich schaue nur noch selten hinein. Sie sollen ihre Ruhe haben.',
          frage: 'Woran merkst du, dass der Sommer zu Ende geht?',
          wahl: ['Morgens ist es schon kühl.', 'Die Blätter werden langsam bunt.', 'Die Äpfel werden reif.'],
          start: 'Ich merke es an',
          woerter: ['kühl', 'Blätter', 'Äpfel', 'Nebel', 'Schule', 'Abend']
        },
        kapitel: {
          titel: 'Minka muss warten',
          text: 'Till ist schneller als die Katze. Er hebt Minka hoch und trägt sie hinaus. „Heute nicht, Minka“, sagt er freundlich. Hanne schließt die untere Hälfte der Stalltür. Die obere bleibt offen für die Schwalben. Minka setzt sich beleidigt in die Sonne. Im Stall wird es wieder ruhig. Pieps schüttelt sein Gefieder. Seine Mutter landet neben ihm und füttert ihn. Dann fliegt sie auf und ruft. Pieps schaut ihr nach. Er duckt sich, stößt sich ab und fliegt. Diesmal fliegt er hinauf, durch die Tür, ins helle Licht.',
          frage: { q: 'Wohin setzt sich Minka?', opts: ['auf den Balken', 'in die Sonne', 'unter den Wagen'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐦', t: 'die Schwalbe' }, { e: '🐈', t: 'die Katze' }, { e: '🐄', t: 'die Kuh' }, { e: '👩‍🌾', t: 'die Bäuerin' }, { e: '🐓', t: 'der Hahn' }, { e: '🐭', t: 'die Maus' }],
          wo: [{ e: '🌻', t: 'im Sonnenblumenfeld' }, { e: '🏚️', t: 'im Stall' }, { e: '🏡', t: 'auf dem Hof' }, { e: '🌳', t: 'im Apfelbaum' }, { e: '🪑', t: 'auf der Gartenbank' }, { e: '🌍', t: 'in einem fernen Land' }],
          ding: [{ e: '🧺', t: 'einen Korb' }, { e: '🥚', t: 'ein Ei' }, { e: '🌻', t: 'eine Sonnenblume' }, { e: '🔑', t: 'einen Schlüssel' }, { e: '🎒', t: 'einen Rucksack' }, { e: '🧣', t: 'einen Schal' }] }
      },
      {
        marke: '🧺',
        brief: {
          von: 'emil',
          text: 'Heute habe ich eine Karte aus dem Süden gebracht. Darauf war ein Haus mit einem Schwalbennest. Ich dachte mir: Unsere Schwalben fliegen bald dorthin. Sie brauchen keine Briefmarke und keinen Fahrplan. Sie finden den Weg ganz allein. Das macht mir kein Postbote nach.',
          frage: 'Wohin würdest du gern einmal reisen?',
          wahl: ['Ich möchte ans Meer reisen.', 'Ich würde gern in die Berge fahren.', 'Ich möchte meine Oma besuchen.'],
          start: 'Ich reise gern',
          woerter: ['Meer', 'Berge', 'Süden', 'Insel', 'Zug', 'weit']
        },
        kapitel: {
          titel: 'Üben über den Sonnenblumen',
          text: 'Draußen ist der Himmel groß und blau. Pieps fliegt eine wackelige Runde über den Sonnenblumen. Seine Geschwister sausen an ihm vorbei. Sie zeigen ihm, wie man Mücken in der Luft fängt. Am ersten Tag erwischt Pieps keine. Am zweiten Tag schnappt er drei. Till und {name} sitzen auf der Gartenbank und schauen zu. Neben ihnen trocknet Oma Grete Sonnenblumenkerne für die Wintervögel. Am Abend sitzt die lange Reihe wieder auf dem Draht. Ganz am Ende ist noch ein Platz frei. Ob Pieps ihn findet?',
          frage: { q: 'Wie viele Mücken schnappt Pieps am zweiten Tag?', opts: ['eine', 'zehn', 'drei'], ok: 2 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Schwalbe', 'Der Spatz', 'Das Kätzchen', 'Die Sonnenblume'],
          tut: ['blinzelt', 'träumt vom Süden', 'schaut in den Himmel', 'wartet auf den Herbst'],
          wo: ['auf dem Hof', 'über dem Stall', 'am Gartenzaun', 'neben der Bank'] }
      },
      {
        marke: '🕊️',
        brief: {
          von: 'konrad',
          text: 'Über meiner Werkbank hat den ganzen Sommer eine Schwalbe gewohnt. Das Hämmern hat sie nie gestört. Jetzt ist das Nest leer, und es fehlt mir etwas. Ich habe ein kleines Brett darunter geschraubt. So hält das Nest bis zum Frühling. Dann soll sie alles wiederfinden.',
          frage: 'Worauf freust du dich im Herbst?',
          wahl: ['Ich freue mich auf bunte Blätter.', 'Ich freue mich auf Kastanien.', 'Ich freue mich auf meine Laterne.'],
          start: 'Ich freue mich auf',
          woerter: ['Blätter', 'Kastanien', 'Laterne', 'Drachen', 'Äpfel', 'Nebel']
        },
        kapitel: {
          titel: 'Ein Platz auf dem Draht',
          text: 'Pieps kreist einmal um den Hof. Dann landet er auf dem Draht, ganz am Ende der Reihe. Er wackelt ein wenig und hält sich fest. Die Schwalbe neben ihm rückt ein Stück heran. Till zählt: Jetzt sind es alle. Plötzlich steigt der ganze Schwarm auf. Er zieht einen weiten Bogen über die Sonnenblumen. Pieps fliegt mittendrin. {name} schaut ihm lange nach. Dann kehren alle auf den Draht zurück. „Noch ein paar Tage“, sagt Hanne. „Dann reisen sie in den Süden.“ Till winkt hinauf. „Gute Reise, Pieps! Im Frühling ist dein Stall wieder offen.“',
          frage: { q: 'Wohin reisen die Schwalben bald?', opts: ['in den Süden', 'in die Berge', 'in die Stadt'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'GUTE REISE PIEPS' }
      }
    ]
  };

  /* ---- Zwischentage des Sommers (Ende August) ---- */
  P.zwischen.sommer = [
    {
      marke: '🍎',
      brief: {
        von: 'gesa',
        text: 'Der erste Apfelkuchen des Jahres steht auf meinem Tisch. Die Äpfel sind noch klein und ein wenig sauer. Darum streue ich Zimt und Zucker darüber. Der Duft zieht durch das ganze Dorf. Ich zähle schon die Nasen an meinem Fenster. Bisher sind es fünf.',
        frage: 'Welches Obst isst du am liebsten?',
        wahl: ['Ich esse am liebsten Äpfel.', 'Ich mag Birnen sehr gern.', 'Am liebsten esse ich Pflaumen.'],
        start: 'Am liebsten esse ich',
        woerter: ['Äpfel', 'Birnen', 'Pflaumen', 'Trauben', 'Beeren', 'saftig']
      },
      kapitel: {
        titel: 'Der erste Apfel',
        text: 'Till und {name} gehen mit Bäuerin Hanne durch den Obstgarten. Die Bäume hängen voller Äpfel, aber alle sind noch grün. „Die brauchen noch ein paar Wochen“, sagt Hanne. Da macht es plumps im Gras. {name} ist zuerst zur Stelle. Dort liegt ein Apfel, gelb mit einer roten Backe. „Der Baum am Zaun ist immer der erste“, sagt Hanne. Sie wäscht den Apfel am Brunnen und reicht ihn Till. Er schmeckt süß und ein wenig sauer. Till kaut langsam. „So schmeckt der Herbst“, sagt er. „Er klopft schon an.“',
        frage: { q: 'Welcher Baum ist immer der erste?', opts: ['der Baum am Stall', 'der Baum am Zaun', 'der Baum am Tor'], ok: 1 }
      },
      spiel: { typ: 'diktat', woerter: ['Apfel', 'Herbst', 'Garten', 'süß'], satz: 'Der Apfel schmeckt süß.' }
    },
    {
      marke: '🪁',
      brief: {
        von: 'jakob',
        text: 'Morgens liegt jetzt Tau auf der Wiese vor meiner Werkstatt. Die Spinnen haben über Nacht feine Netze gebaut. Darin hängen Tropfen wie kleine Perlen. Ich mag diese Zeit zwischen Sommer und Herbst. Die Luft riecht nach Äpfeln. Und mein Holz lässt sich besonders gut hobeln.',
        frage: 'Welche Jahreszeit magst du am liebsten?',
        wahl: ['Ich mag den Sommer am liebsten.', 'Meine liebste Zeit ist der Herbst.', 'Ich mag den Winter mit Schnee.'],
        start: 'Am liebsten mag ich',
        woerter: ['Frühling', 'Sommer', 'Herbst', 'Winter', 'warm', 'bunt']
      },
      kapitel: {
        titel: 'Der Drachen wartet',
        text: 'Opa Jakob fegt die Späne von der Werkbank. „Heute bauen wir etwas für den Herbst“, sagt er. Er legt zwei dünne Leisten über Kreuz. Till bindet sie mit Schnur fest zusammen. Dann spannen sie rotes Papier darüber. {name} entdeckt ein langes Band für den Schwanz. Till knotet sieben bunte Schleifen daran. Der Drachen ist fertig. Sie tragen ihn auf die Wiese und halten ihn hoch. Doch kein Lüftchen regt sich. Opa Jakob lacht. „Der Wind kommt mit dem Herbst.“ Till hängt den Drachen über sein Bett. Dort wartet er nun.',
        frage: { q: 'Welche Farbe hat das Papier?', opts: ['blau', 'grün', 'rot'], ok: 2 }
      },
      spiel: { typ: 'zunge', verse: ['Dreißig Drachen drehen droben drei Runden.', 'Herbstwind weht wild um weiße Wolken.'] }
    }
  ];
})(window.L = window.L || {});
