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
        spiel: { typ: 'zunge', verse: ['Fischers Fritze fischt frische Fische.', 'Zwischen zwei Zelten zwitschern zwei Schwalben.'] }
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

  /*WEITER*/
})(window.L = window.L || {});
