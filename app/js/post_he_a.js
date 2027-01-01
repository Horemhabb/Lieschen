/* Lieschen – Tagespost: Herbst, Wochen 1–7 (Apfelernte, Kartoffelfeuer, Drachenwind, Michaeli, Erntedank, Most, Pilze). Format: docs/TAGESPOST.md */
(function (L) {
  'use strict';
  var P = L.post = L.post || {};
  P.wochen = P.wochen || {};

  /* ---- wk_he01: Apfelernte ---- */
  P.wochen.wk_he01 = {
    serie: 'Das Rätsel vom Apfelkorb',
    tage: [
      {
        marke: '🍎',
        brief: {
          von: 'emil',
          text: 'Der Herbst ist da. An jedem Gartenzaun hängen jetzt Äpfel über den Weg. Manchmal schenkt mir jemand einen. Den stecke ich in die Posttasche, mitten zwischen die Briefe. Heute duftet meine ganze Post nach Apfel. Riech einmal an diesem Brief!',
          frage: 'Welches Obst isst du am liebsten?',
          wahl: ['Ich esse am liebsten Äpfel.', 'Am liebsten mag ich Birnen.', 'Ich esse gern süße Pflaumen.'],
          start: 'Am liebsten esse ich',
          woerter: ['Äpfel', 'Birnen', 'Pflaumen', 'Trauben', 'süß', 'saftig']
        },
        kapitel: {
          titel: 'Der umgekippte Korb',
          text: 'Auf der Wiese von Bäuerin Hanne sind die ersten Äpfel reif. Till und {name} helfen den ganzen Nachmittag beim Pflücken. Am Abend steht ein voller Korb unter dem alten Apfelbaum. „Den holen wir morgen“, sagt Hanne. Doch am nächsten Morgen liegt der Korb auf der Seite. Die Äpfel sind ins Gras gerollt. Ein paar fehlen, und einer ist angebissen. {name} schnuppert lange am Korb. „Wer war das wohl?“, fragt Till. Hanne schaut sich um. „Der Wind war es nicht“, sagt sie. „Die Nacht war ganz still.“',
          frage: { q: 'Wo steht der volle Korb am Abend?', opts: ['im Keller', 'unter dem alten Apfelbaum', 'vor dem Stall'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Wurm', 'Die Bäuerin', 'Das Pferd', 'Postbote Emil'],
          tut: ['schläft', 'pflückt einen Apfel', 'zählt die Äpfel', 'summt ein Lied'],
          wo: ['unter dem Apfelbaum', 'auf der Leiter', 'im Keller', 'neben dem Korb'] }
      },
      {
        marke: '🐾',
        brief: {
          von: 'gesa',
          text: 'Heute backe ich Apfelkuchen mit Streuseln. Ich schäle die Äpfel und schneide sie in dünne Spalten. Die Schalen ringeln sich wie kleine Schlangen. Im Backhaus duftet es nach Zimt und warmem Teig. Das erste Stück ist immer zu heiß. Ich warte, auch wenn es mir schwerfällt.',
          frage: 'Welchen Kuchen magst du am liebsten?',
          wahl: ['Ich mag Apfelkuchen am liebsten.', 'Am liebsten esse ich Streuselkuchen.', 'Ich mag Kuchen mit Kirschen.'],
          start: 'Mein liebster Kuchen ist',
          woerter: ['Apfelkuchen', 'Streusel', 'Kirschen', 'Nüsse', 'Sahne', 'lecker']
        },
        kapitel: {
          titel: 'Spuren im Tau',
          text: 'Das Gras ist noch nass vom Tau. Till kniet sich neben den Korb. „Schau, {name}, hier sind Spuren!“ In der weichen Erde sieht man kleine Abdrücke. Jeder sieht aus wie ein winziges Herz. Daneben sind noch kleinere Abdrücke. {name} läuft voraus und folgt der Spur. Sie führt quer über die Wiese bis zur Hecke. Dort hört sie auf. An einem Zweig hängen ein paar braune Haare. Till zupft sie vorsichtig ab. „Ein Hund war das nicht“, murmelt er. „Wir fragen Opa Jakob. Der kennt alle Spuren.“',
          frage: { q: 'Wie sieht jeder Abdruck aus?', opts: ['wie ein Stern', 'wie ein Kreis', 'wie ein winziges Herz'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'FOLGE DER SPUR' }
      },
      {
        marke: '🐝',
        brief: {
          von: 'jost',
          text: 'Meine Bienen fliegen jetzt nur noch an warmen Tagen. Sie suchen die letzten Blüten im Garten. Unter dem Apfelbaum summen die Wespen. Sie naschen an den süßen Äpfeln im Gras. Ich gehe ganz langsam an ihnen vorbei. Dann lassen sie mich in Ruhe.',
          frage: 'Welches kleine Tier hast du schon einmal lange beobachtet?',
          wahl: ['Ich habe eine Schnecke beobachtet.', 'Ich habe einem Käfer lange zugeschaut.', 'Ich habe Ameisen bei der Arbeit gesehen.'],
          start: 'Ich habe einmal',
          woerter: ['Schnecke', 'Käfer', 'Ameise', 'Spinne', 'Biene', 'beobachtet']
        },
        kapitel: {
          titel: 'Opa Jakob weiß Rat',
          text: 'Opa Jakob sitzt auf der Bank vor seiner Werkstatt. Till zeigt ihm die braunen Haare. Dann malt er die Spur mit einem Stock in den Sand. Opa Jakob schaut lange hin und schmunzelt. „Das Tier hat kleine Hufe“, sagt er. „Es ist scheu und hat feine Ohren. Am Tag versteckt es sich im Wald.“ „Und wann kommt es?“, fragt Till. „Ganz früh am Morgen, wenn es gerade hell wird.“ Den Namen verrät Opa Jakob nicht. „Seht selbst nach“, sagt er. „Aber nehmt Hanne mit. Und seid leise wie Mäuse.“',
          frage: { q: 'Wann kommt das Tier?', opts: ['am Mittag', 'ganz früh am Morgen', 'nur bei Regen'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Flinke Pflücker pflücken pralle Äpfel.', 'Zwischen zwei Zwetschgenzweigen zwitschern zwei Schwalben.'] }
      },
      {
        marke: '🌅',
        brief: {
          von: 'agathe',
          text: 'Ich schneide Äpfel in dünne Ringe. Dann fädle ich sie auf eine lange Schnur. Die Schnur hängt quer durch meine Küche. In ein paar Tagen sind die Ringe trocken und süß. Die Schalen werfe ich nicht weg. Daraus koche ich Tee für kühle Abende.',
          frage: 'Was nimmst du gern mit, wenn du unterwegs bist?',
          wahl: ['Ich nehme gern einen Apfel mit.', 'Ich packe mir ein Brot ein.', 'Ich nehme Nüsse und Trauben mit.'],
          start: 'Unterwegs esse ich gern',
          woerter: ['Apfel', 'Brot', 'Nüsse', 'Trauben', 'Möhre', 'Keks']
        },
        kapitel: {
          titel: 'Früh am Morgen',
          text: 'Es ist noch fast Nacht, als Hanne ans Fenster klopft. Till zieht seine dicke Jacke an. Auf der Wiese liegt weißer Nebel. Hanne, Till und {name} setzen sich hinter den Leiterwagen. Hanne legt eine Decke um alle drei. Dann warten sie. Der Himmel wird langsam grau und dann rosa. Im Dorf kräht der erste Hahn. Tills Füße werden kalt, aber er rührt sich nicht. {name} lauscht in den Nebel. Da knackt es leise in der Hecke. Ein Zweig bewegt sich. Zwei große Ohren schieben sich durch die Blätter.',
          frage: { q: 'Wo verstecken sich die drei?', opts: ['hinter dem Leiterwagen', 'im Apfelbaum', 'hinter dem Brunnen'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Apfel', 'Korb', 'Wiese', 'Nebel'], satz: 'Der Korb steht im Gras.' }
      },
      {
        marke: '🦌',
        brief: {
          von: 'anselm',
          text: 'Vor meiner Mühle steht ein alter Birnbaum. Heute sind die ersten Birnen heruntergefallen. Plumps, macht es im Gras. Ich hebe sie auf und lege sie auf die Fensterbank. Dort werden sie weich und gelb. Mit Mehl an den Fingern schmecken sie mir am besten.',
          frage: 'Welchen Baum magst du besonders gern?',
          wahl: ['Ich mag den Apfelbaum im Garten.', 'Mein liebster Baum ist die Linde.', 'Ich mag Bäume zum Klettern.'],
          start: 'Am besten gefällt mir',
          woerter: ['Apfelbaum', 'Birnbaum', 'Linde', 'Kastanie', 'Tanne', 'klettern']
        },
        kapitel: {
          titel: 'Der Gast am Apfelbaum',
          text: 'Ein Reh tritt aus der Hecke. Es ist schlank und braun und hat dunkle Augen. Hinter ihm kommt ein Kitz, ganz dicht bei der Mutter. Die beiden gehen langsam zum Apfelbaum. Das Reh stupst mit der Nase an den Korb. Er kippt um, und die Äpfel rollen heraus. Nun fressen beide, und es knackt leise. Till wagt kaum zu atmen. So nah hat er noch nie ein Reh gesehen. Da schlägt im Dorf eine Tür zu. Die Rehe heben die Köpfe. Mit drei großen Sprüngen sind sie im Nebel verschwunden.',
          frage: { q: 'Wer kommt hinter dem Reh aus der Hecke?', opts: ['ein Fuchs', 'ein Kitz', 'ein Hase'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Hinter dem Leiterwagen', rollen: ['Till', 'Bäuerin Hanne'],
          zeilen: [[0, 'Hanne, schau! Da kommt noch ein kleines Reh.'], [1, 'Pst, ganz leise. Das ist ihr Kitz.'],
            [0, 'Es hat so große Ohren.'], [1, 'Damit hört es jedes Rascheln.'],
            [0, 'Jetzt frisst es einen Apfel. Hörst du es knacken?'], [1, 'Ja. Meine Äpfel schmecken den beiden wohl.'],
            [0, 'Bist du böse auf die Rehe?'], [1, 'Nein. Aber meine Äpfel brauche ich auch.']] }
      },
      {
        marke: '🧺',
        brief: {
          von: 'rosa',
          text: 'Heute habe ich eine große Schale getöpfert. Sie ist für die Äpfel auf meinem Küchentisch. Der Ton dreht sich auf der Scheibe unter meinen Händen. Langsam wächst der Rand nach oben. Jetzt muss die Schale trocknen. Danach kommt sie in den Brennofen.',
          frage: 'Wie sieht deine liebste Tasse aus?',
          wahl: ['Meine Tasse ist blau mit Punkten.', 'Auf meiner Tasse ist ein Tier.', 'Meine liebste Tasse ist ganz bunt.'],
          start: 'Meine liebste Tasse ist',
          woerter: ['blau', 'rot', 'bunt', 'Punkte', 'Tier', 'Henkel']
        },
        kapitel: {
          titel: 'Tills Einfall',
          text: '„Jetzt wissen wir es“, sagt Hanne auf dem Heimweg. „Aber meine Äpfel brauche ich für den Winter.“ Till wird still. Die Rehe sollen doch nicht hungrig bleiben. Den ganzen Vormittag denkt er nach. Dann hat er einen Einfall. „Hanne, was machst du mit den Äpfeln im Gras?“ „Mit dem Fallobst? Das hat Flecken und hält nicht lange.“ „Dann schenken wir es den Rehen!“, ruft Till. Hanne lacht und nickt. Zusammen sammeln sie das Fallobst in einen Eimer. {name} entdeckt jeden Apfel im hohen Gras. Am Abend liegt das Fallobst an der Hecke. Der volle Korb aber fährt in den Keller.',
          frage: { q: 'Wo liegt am Abend das Fallobst?', opts: ['an der Hecke', 'im Stall', 'auf dem Dach'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'hanne', anlass: 'Bäuerin Hanne verkauft Obst am Hoftor und braucht zwei Schilder.', texte: ['Frische Äpfel', 'Süße Birnen'] }
      },
      {
        marke: '🌳',
        brief: {
          von: 'grete',
          text: 'Heute habe ich Apfelmus gekocht. Der große Topf blubbert leise auf dem Herd. Ich rühre mit dem langen Holzlöffel. Dabei fällt mir ein Märchen von goldenen Äpfeln ein. Die Gläser stehen schon in einer Reihe bereit. Im Winter freuen wir uns über jedes Glas.',
          frage: 'Wobei hilfst du in der Küche gern?',
          wahl: ['Ich rühre gern den Teig.', 'Ich helfe gern beim Schneiden.', 'Ich decke gern den Tisch.'],
          start: 'In der Küche',
          woerter: ['rühren', 'schneiden', 'Teig', 'Tisch', 'kochen', 'helfe']
        },
        kapitel: {
          titel: 'Äpfel für alle',
          text: 'Am nächsten Morgen läuft Till gleich zur Wiese. Hanne steht schon am Gartentor. „Komm leise“, flüstert sie. Der Haufen Fallobst an der Hecke ist kleiner geworden. Im nassen Gras sind frische Spuren, große und kleine. Und dort, am Rand der Wiese, stehen das Reh und sein Kitz. Sie kauen und schauen kurz herüber. Dann fressen sie ruhig weiter. {name} setzt sich still neben Till. „Nun hat jeder seine Äpfel“, sagt Hanne leise. „Die Rehe, der Keller und wir.“ Sie holt zwei rote Äpfel aus der Schürze. Der von Till schmeckt süß und ein wenig nach Morgen.',
          frage: { q: 'Was holt Hanne aus der Schürze?', opts: ['zwei Birnen', 'ein Stück Brot', 'zwei rote Äpfel'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🦌', t: 'das Reh' }, { e: '👩‍🌾', t: 'die Bäuerin' }, { e: '🐛', t: 'der Wurm' }, { e: '🦔', t: 'der Igel' }, { e: '👦', t: 'der Junge' }, { e: '🐝', t: 'die Biene' }],
          wo: [{ e: '🌳', t: 'unter dem Baum' }, { e: '🧺', t: 'neben dem Korb' }, { e: '🏡', t: 'im Garten' }, { e: '🌼', t: 'auf der Wiese' }, { e: '🏚️', t: 'im Schuppen' }, { e: '🌲', t: 'am Waldrand' }],
          ding: [{ e: '🍎', t: 'einen Apfel' }, { e: '🍐', t: 'eine Birne' }, { e: '🥧', t: 'einen Kuchen' }, { e: '🔑', t: 'einen Schlüssel' }, { e: '🍯', t: 'einen Topf Honig' }, { e: '🎩', t: 'einen Hut' }] }
      }
    ]
  };

  /* ---- wk_he02: Kartoffelfeuer auf dem Acker ---- */
  P.wochen.wk_he02 = {
    serie: 'Das Rad am Kartoffelwagen',
    tage: [
      {
        marke: '☁️',
        brief: {
          von: 'grete',
          text: 'Als ich klein war, gab es im Herbst Kartoffelferien. Dann blieb die Schule zu, und alle Kinder halfen auf dem Acker. Am Abend taten uns die Knie weh. Aber wir waren stolz auf jeden vollen Sack. Danach gab es Pellkartoffeln mit Quark. Nie hat mir etwas besser geschmeckt.',
          frage: 'Welches Essen mit Kartoffeln magst du am liebsten?',
          wahl: ['Ich mag Kartoffelbrei am liebsten.', 'Am liebsten esse ich Bratkartoffeln.', 'Ich mag Pellkartoffeln mit Quark.'],
          start: 'Mir schmecken',
          woerter: ['Kartoffelbrei', 'Bratkartoffeln', 'Suppe', 'Quark', 'Butter', 'lecker']
        },
        kapitel: {
          titel: 'Wolken über dem Acker',
          text: 'Auf dem Acker von Bäuerin Hanne ist das Kartoffelkraut braun geworden. „Jetzt sind die Kartoffeln reif“, sagt Hanne. Sie schaut lange zum Himmel. Weit hinten über dem Wald stehen graue Wolken. „In drei Tagen kommt Regen“, sagt sie. „Bis dahin muss alles im Keller sein. Nasse Kartoffeln faulen schnell.“ Till schaut über den Acker. Die Reihen sind lang, sehr lang. „Wir helfen dir“, sagt er. {name} schnuppert schon an der Erde. Hanne nickt. „Morgen früh fangen wir an. Bruno zieht den Wagen.“',
          frage: { q: 'Wann kommt der Regen?', opts: ['in drei Tagen', 'noch heute', 'in zwei Wochen'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Acker', 'Regen', 'Wolken', 'Keller'], satz: 'Die Kartoffeln sind reif.' }
      },
      {
        marke: '🥔',
        brief: {
          von: 'gesa',
          text: 'Heute backe ich Kartoffelbrot. Dafür koche ich Kartoffeln und drücke sie ganz fein. Dann knete ich sie unter den Teig. So bleibt das Brot lange weich und saftig. Die Kruste wird dunkel und knusprig. Mit Butter und ein wenig Salz schmeckt es am besten.',
          frage: 'Was isst du gern auf deinem Brot?',
          wahl: ['Ich esse gern Butter auf dem Brot.', 'Am liebsten mag ich Käse.', 'Ich mag Honig auf meinem Brot.'],
          start: 'Auf mein Brot kommt',
          woerter: ['Butter', 'Käse', 'Honig', 'Quark', 'Marmelade', 'Salz']
        },
        kapitel: {
          titel: 'Knolle um Knolle',
          text: 'Früh am Morgen geht es los. Hanne lockert die Erde mit der Grabegabel. Till wühlt mit beiden Händen und holt die Kartoffeln heraus. Sie sind gelb, rund und kühl. {name} entdeckt jede Knolle, die sich noch versteckt. Korb um Korb wandert in die Säcke. Die Säcke kommen auf den alten Wagen. Bruno, das braune Pferd, zieht ihn geduldig zum Hof. Am Abend ist der halbe Acker leer. Tills Hände sind braun wie die Erde. Auf dem letzten Weg knarrt der Wagen seltsam. Ein Rad quietscht bei jeder Drehung.',
          frage: { q: 'Wer zieht den Wagen zum Hof?', opts: ['ein Ochse', 'das Pferd Bruno', 'ein Esel'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐴', t: 'das Pferd' }, { e: '👩‍🌾', t: 'die Bäuerin' }, { e: '🐦', t: 'die Krähe' }, { e: '🐛', t: 'der Wurm' }, { e: '🐭', t: 'die Maus' }, { e: '👴', t: 'der Opa' }],
          wo: [{ e: '🌱', t: 'auf dem Acker' }, { e: '🛒', t: 'neben dem Karren' }, { e: '🏚️', t: 'in der Scheune' }, { e: '🌳', t: 'unter dem Baum' }, { e: '🌧️', t: 'im Regen' }, { e: '🏠', t: 'im Keller' }],
          ding: [{ e: '🥔', t: 'eine Kartoffel' }, { e: '🧺', t: 'einen Korb' }, { e: '🎩', t: 'einen Hut' }, { e: '🔨', t: 'einen Hammer' }, { e: '🥕', t: 'eine Möhre' }, { e: '👢', t: 'einen Stiefel' }] }
      },
      {
        marke: '🐴',
        brief: {
          von: 'emil',
          text: 'Auf den Äckern ist jetzt viel los. Überall holen die Leute Kartoffeln aus der Erde. Hinter ihnen hüpfen die Krähen her. Sie suchen Würmer in der frischen Erde. Eine Krähe kennt mich schon. Sie sitzt jeden Morgen auf dem Wegweiser und schaut mir nach.',
          frage: 'Welchen Vogel siehst du oft?',
          wahl: ['Ich sehe oft eine Amsel.', 'Bei uns sitzen Spatzen im Busch.', 'Ich sehe oft Tauben auf dem Dach.'],
          start: 'Ich sehe oft',
          woerter: ['Amsel', 'Spatzen', 'Tauben', 'Krähe', 'Meise', 'Dach']
        },
        kapitel: {
          titel: 'Krach!',
          text: 'Am zweiten Tag ist der Wagen hoch beladen. Bruno zieht ihn langsam über den Feldweg. Till und {name} gehen nebenher. Da rumpelt ein Rad über einen dicken Stein. Krach! Der Wagen sackt zur Seite. Zwei Säcke rutschen herunter, und Kartoffeln rollen in den Graben. Bruno bleibt sofort stehen. Hanne bückt sich und schaut nach. „Eine Speiche ist gebrochen“, sagt sie. „So fährt der Wagen keinen Schritt mehr.“ Sie blickt zum Himmel. Die Wolken sind näher gekommen. „Ich hole Hilfe!“, ruft Till und rennt los.',
          frage: { q: 'Was ist am Rad gebrochen?', opts: ['ein Nagel', 'ein Brett', 'eine Speiche'], ok: 2 }
        },
        spiel: { typ: 'zunge', verse: ['Kluge Krähen klauben kleine Kartoffeln vom kahlen Acker.', 'Hinter Hannes Haus hängen hundert Hemden raus.'] }
      },
      {
        marke: '🔨',
        brief: {
          von: 'ida',
          text: 'Aus einer halben Kartoffel habe ich einen Stempel geschnitzt. Er sieht aus wie ein kleines Blatt. Ich tauche ihn in rote Farbe und drücke ihn auf Stoff. Blatt an Blatt entsteht ein schönes Muster. Daraus nähe ich einen Beutel für meine Wolle. Kartoffeln können mehr als nur satt machen.',
          frage: 'Welches Muster würdest du stempeln?',
          wahl: ['Ich würde Sterne stempeln.', 'Ich würde bunte Blätter stempeln.', 'Ich würde kleine Herzen stempeln.'],
          start: 'Ich würde gern',
          woerter: ['Sterne', 'Blätter', 'Herzen', 'Punkte', 'Blumen', 'stempeln']
        },
        kapitel: {
          titel: 'In der Werkstatt',
          text: 'Schmied Konrad und Opa Jakob kommen sofort. Mit einem langen Balken heben sie den Wagen an. Dann rollen sie das Rad in Jakobs Werkstatt. „Die neue Speiche schnitze ich aus Eschenholz“, sagt Opa Jakob. „Das ist zäh und bricht nicht leicht.“ Seine Späne fliegen bis vor die Tür. Konrad prüft den Eisenreifen. „Der sitzt zu locker“, brummt er. „Morgen mache ich ihn im Feuer heiß. Wenn er abkühlt, hält er das Rad fest zusammen.“ Till schaut von einem zum anderen. „Und die Kartoffeln?“, fragt er leise. „Morgen Abend kommt doch der Regen.“',
          frage: { q: 'Aus welchem Holz schnitzt Opa Jakob die Speiche?', opts: ['aus Eschenholz', 'aus Tannenholz', 'aus Birkenholz'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'jakob', anlass: 'Opa Jakob braucht zwei Schilder für seine Werkstatt.', texte: ['Rad in Arbeit', 'Bitte anklopfen'] }
      },
      {
        marke: '🐜',
        brief: {
          von: 'agathe',
          text: 'Am Feldrand leuchten jetzt die Hagebutten. Ich pflücke sie mit dicken Handschuhen, denn die Zweige stechen. Zu Hause trockne ich die roten Früchte auf einem Tuch. Daraus wird im Winter ein guter Tee. Er ist ein wenig sauer und sehr rot. Ein Löffel Honig macht ihn mild.',
          frage: 'Welche Farbe magst du im Herbst am liebsten?',
          wahl: ['Ich mag das Rot der Blätter.', 'Am liebsten mag ich Gelb.', 'Ich mag Braun wie die Kastanien.'],
          start: 'Im Herbst mag ich',
          woerter: ['Rot', 'Gelb', 'Braun', 'Orange', 'Blätter', 'bunt']
        },
        kapitel: {
          titel: 'Viele Hände',
          text: 'Till läuft mit {name} von Haus zu Haus. Überall erzählt er von dem gebrochenen Rad. Am nächsten Morgen traut Hanne ihren Augen kaum. Das halbe Dorf steht auf dem Acker. Müller Anselm hat seinen Mehlkarren mitgebracht. Gesa und Ida tragen Körbe, Rosa schiebt eine Schubkarre. Sogar Postbote Emil packt nach seiner Runde mit an. Alle graben, sammeln und schleppen. Zwischen Acker und Hof wandert eine lange Reihe hin und her. „Wie eine Ameisenstraße“, lacht Hanne. Doch am Mittag frischt der Wind auf. Es riecht nach Regen, und ein Stück Acker ist noch voll.',
          frage: { q: 'Was hat Müller Anselm mitgebracht?', opts: ['eine Leiter', 'seinen Mehlkarren', 'einen Schlitten'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Regenwurm', 'Die Krähe', 'Das Pferd', 'Müller Anselm'],
          tut: ['gräbt', 'sucht Kartoffeln', 'macht eine Pause', 'zählt die Säcke'],
          wo: ['auf dem Acker', 'neben dem Wagen', 'im Keller', 'unter dem Birnbaum'] }
      },
      {
        marke: '🌧️',
        brief: {
          von: 'rosa',
          text: 'Heute habe ich einen Topf mit Deckel getöpfert. Darin kann man Kartoffeln im Ofen garen. Der Ton hält die Wärme lange fest. Auf den Deckel habe ich einen kleinen Griff gesetzt. Er sieht aus wie eine Kartoffel. Darüber muss ich selbst lachen.',
          frage: 'Worüber hast du zuletzt gelacht?',
          wahl: ['Ich habe über einen Witz gelacht.', 'Ich habe über unsere Katze gelacht.', 'Ich habe mit meinen Freunden gelacht.'],
          start: 'Lachen musste ich über',
          woerter: ['Witz', 'Katze', 'Hund', 'Freunde', 'Spiel', 'lustig']
        },
        kapitel: {
          titel: 'Das Rad rollt wieder',
          text: 'In der Schmiede glüht der Eisenreifen rot. Konrad und Opa Jakob legen ihn um das Rad. Es zischt und dampft, als Konrad Wasser darüber gießt. Nun sitzt alles fest. Die beiden rollen das Rad zum Feldweg und stecken es auf. Der Wagen steht wieder gerade. Bruno schnaubt und zieht an. Schnell werden die letzten Säcke aufgeladen. Als der Wagen in die Scheune rollt, fallen die ersten Tropfen. Alle drängen sich unter das Dach und lachen. Der Regen trommelt. „Geschafft!“, ruft Hanne. „Wenn es wieder trocken ist, lade ich euch alle ein.“',
          frage: { q: 'Was gießt Konrad über den heißen Reifen?', opts: ['Sand', 'Öl', 'Wasser'], ok: 2 }
        },
        spiel: { typ: 'theater', titel: 'Unter dem Scheunendach', rollen: ['Till', 'Bäuerin Hanne'],
          zeilen: [[0, 'Hör nur, wie der Regen trommelt!'], [1, 'Ja. Und wir sitzen hier im Trockenen.'],
            [0, 'Sind wirklich alle Kartoffeln im Keller?'], [1, 'Alle bis auf die letzte. Dank euch.'],
            [0, 'Mir tun die Arme weh.'], [1, 'Mir auch. Das ist ein gutes Wehtun.'],
            [0, 'Was machen wir, wenn der Regen aufhört?'], [1, 'Dann feiern wir ein Kartoffelfeuer. Versprochen.']] }
      },
      {
        marke: '🔥',
        brief: {
          von: 'anselm',
          text: 'Der Regen hat meinen Mühlbach gefüllt. Nun dreht sich mein Mühlrad schnell. Klipp, klapp, macht es den ganzen Tag. Ich mahle Korn für das ganze Dorf. Abends bin ich weiß von oben bis unten. Sogar meine Katze hat Mehl auf den Ohren.',
          frage: 'Was machst du gern, wenn es regnet?',
          wahl: ['Ich male gern, wenn es regnet.', 'Ich springe gern in Pfützen.', 'Ich lese in meinem Bett.'],
          start: 'Bei Regen',
          woerter: ['male', 'lese', 'spiele', 'Pfützen', 'Fenster', 'Stiefel']
        },
        kapitel: {
          titel: 'Das Kartoffelfeuer',
          text: 'Der Regen ist vorbei, und ein warmer Wind hat alles getrocknet. Am Rand vom Acker liegt das Kartoffelkraut auf einem Haufen. Hanne und Konrad zünden es an und bleiben dicht dabei. Das halbe Dorf sitzt im Kreis auf alten Säcken. Als das Feuer klein geworden ist, legt Hanne Kartoffeln in die Glut. Der Rauch zieht über die leeren Furchen. Opa Jakob erzählt von früher. Dann rollt Hanne die erste Kartoffel heraus. Sie ist für Till. Er pustet lange und streut ein wenig Salz darauf. Neben ihm steht der Wagen mit der hellen neuen Speiche. {name} rückt nah an Till heran. So schmeckt Danke, denkt Till.',
          frage: { q: 'Was streut Till auf die Kartoffel?', opts: ['Zucker', 'ein wenig Salz', 'Zimt'], ok: 1 }
        },
        spiel: { typ: 'geheim', von: 'hanne', botschaft: 'DANKE FÜR DIE HILFE' }
      }
    ]
  };

  /* ---- wk_he03: Drachenwind auf dem Stoppelfeld ---- */
  P.wochen.wk_he03 = {
    serie: 'Der Drache, der davonflog',
    tage: [
      {
        marke: '🪁',
        brief: {
          von: 'grete',
          text: 'Der Wind pfeift heute um mein Haus. Er rüttelt an den Fensterläden und singt im Schornstein. Ich sitze am Spinnrad und spinne im gleichen Takt. Früher sagten wir: Der Wind erzählt Geschichten. Man muss nur gut zuhören. Heute erzählt er vom Meer, glaube ich.',
          frage: 'Was hörst du, wenn der Wind weht?',
          wahl: ['Ich höre die Blätter rascheln.', 'Der Wind pfeift an meinem Fenster.', 'Ich höre die Bäume rauschen.'],
          start: 'Im Wind höre ich',
          woerter: ['Blätter', 'Bäume', 'Fenster', 'rascheln', 'pfeifen', 'rauschen']
        },
        kapitel: {
          titel: 'Leisten, Papier und Leim',
          text: 'Über das Stoppelfeld fegt der Herbstwind. Till schaut den fliegenden Blättern nach. „Jetzt müsste man einen Drachen haben“, sagt er. Opa Jakob nickt. „Den bauen wir selbst.“ In der Werkstatt sucht er zwei dünne Leisten aus. Er legt sie über Kreuz und bindet sie fest. Till spannt eine Schnur um alle vier Ecken. Dann kleben sie rotes Papier darüber. {name} schaut genau zu. Auf die Rückseite schreibt Till mit dickem Stift: „Till aus dem Mühlendorf“. Opa Jakob schmunzelt. „So findet er immer heim“, sagt er. „Nun fehlt nur noch der Schweif.“',
          frage: { q: 'Welche Farbe hat das Papier?', opts: ['blau', 'grün', 'rot'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'jakob', anlass: 'Opa Jakob baut Drachen und braucht zwei Schilder für die Werkstatt.', texte: ['Drachen bauen', 'Leim trocknet noch'] }
      },
      {
        marke: '🎀',
        brief: {
          von: 'ida',
          text: 'Heute habe ich Wolle gelb gefärbt, mit Birkenblättern. Nun hängt sie auf der Leine im Garten. Der Wind schaukelt die Stränge hin und her. So trocknet die Wolle schnell. Von weitem sieht es aus wie lauter kleine Fahnen. Daraus webe ich einen Schal für kalte Tage.',
          frage: 'Was ziehst du an, wenn der Wind kalt weht?',
          wahl: ['Ich ziehe meine dicke Jacke an.', 'Ich trage einen Schal und eine Mütze.', 'Ich ziehe meine warmen Stiefel an.'],
          start: 'Bei Wind trage ich',
          woerter: ['Jacke', 'Schal', 'Mütze', 'Stiefel', 'Handschuhe', 'warm']
        },
        kapitel: {
          titel: 'Sieben rote Schleifen',
          text: '„Ein Drache braucht einen langen Schweif“, sagt Opa Jakob. „Der hält ihn ruhig im Wind.“ Till und {name} laufen zu Weberin Ida. Sie hat einen Korb voller Stoffreste. „Nehmt die roten“, sagt sie. „Die leuchten am Himmel am schönsten.“ Zurück in der Werkstatt knotet Till die Streifen an eine lange Schnur. Eine Schleife, zwei, drei, am Ende sind es sieben. Opa Jakob bindet den Schweif unten an den Drachen. Am Abend lehnt der Drache fertig neben der Tür. Draußen rauscht der Wind in der Linde. „Morgen“, flüstert Till. {name} kann es auch kaum erwarten.',
          frage: { q: 'Wie viele Schleifen hat der Schweif?', opts: ['fünf', 'sieben', 'zwölf'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Drei dünne Drachen drehen sich dreimal im Wind.', 'Wenn wilde Winde wehen, wirbeln weiße Wolken weit.'] }
      },
      {
        marke: '🌬️',
        brief: {
          von: 'jost',
          text: 'Bei starkem Wind bleiben meine Bienen lieber zu Hause. Sie sitzen dicht beisammen im Stock. Ich habe heute Steine auf die Deckel gelegt. So kann der Wind die Kästen nicht umwerfen. Dann habe ich mich daneben ins Gras gesetzt. Den Bienen ist der Sturm ganz gleich.',
          frage: 'Wo bist du am liebsten, wenn es draußen stürmt?',
          wahl: ['Ich sitze gern am Fenster.', 'Ich kuschle mich in mein Bett.', 'Ich bin gern in der warmen Küche.'],
          start: 'Bei Sturm bin ich',
          woerter: ['Fenster', 'Bett', 'Sofa', 'Küche', 'Decke', 'gemütlich']
        },
        kapitel: {
          titel: 'Hoch hinauf',
          text: 'Der Wind ist genau richtig. Auf dem Stoppelfeld wickelt Till ein langes Stück Schnur ab. Opa Jakob hebt den Drachen mit beiden Armen hoch. „Lauf!“, ruft er. Till rennt los, und ein Ruck geht durch die Schnur. Der Drache hebt sich in die Luft. Er wird kleiner und kleiner, und der rote Schweif flattert hinterher. Die Schnur zieht in Tills Händen wie ein junges Pferd. {name} läuft unten am Feld mit. Till lacht laut vor Glück. Da schaut Opa Jakob zu den Wolken. Sie jagen über den Himmel. „Der Wind wird stärker“, sagt er. „Halt gut fest!“',
          frage: { q: 'Wohin schaut Opa Jakob am Ende?', opts: ['zu den Wolken', 'zur Mühle', 'auf seine Uhr'], ok: 0 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '👧', t: 'das Mädchen' }, { e: '👴', t: 'der Opa' }, { e: '🐦', t: 'die Krähe' }, { e: '🐿️', t: 'das Eichhörnchen' }, { e: '🐭', t: 'die Maus' }, { e: '🦊', t: 'der Fuchs' }],
          wo: [{ e: '🌾', t: 'auf dem Stoppelfeld' }, { e: '⛰️', t: 'auf dem Hügel' }, { e: '🌳', t: 'im Birnbaum' }, { e: '☁️', t: 'über den Wolken' }, { e: '🏡', t: 'im Garten' }, { e: '🌉', t: 'auf der Brücke' }],
          ding: [{ e: '🪁', t: 'einen Drachen' }, { e: '🎀', t: 'eine Schleife' }, { e: '🧵', t: 'eine Schnur' }, { e: '✉️', t: 'einen Brief' }, { e: '🎩', t: 'einen Hut' }, { e: '🍐', t: 'eine Birne' }] }
      },
      {
        marke: '💨',
        brief: {
          von: 'emil',
          text: 'Heute hat mir der Wind die Mütze vom Kopf geweht. Sie rollte über das halbe Stoppelfeld. Ich bin mit der schweren Posttasche hinterhergelaufen. Ein kleiner Hund hat sie mir schließlich gebracht. Jetzt binde ich die Mütze mit einer Schnur fest. Der Herbstwind ist ein rechter Spaßvogel.',
          frage: 'Was hat dir der Wind schon einmal weggeweht?',
          wahl: ['Der Wind hat meine Mütze weggeweht.', 'Mir ist ein Blatt Papier davongeflogen.', 'Der Wind hat meinen Schirm umgedreht.'],
          start: 'Der Wind hat',
          woerter: ['Mütze', 'Hut', 'Papier', 'Schirm', 'Blätter', 'weggeweht']
        },
        kapitel: {
          titel: 'Ritsch!',
          text: 'Ein heftiger Windstoß fährt über das Feld. Die Schnur spannt sich und summt. Till hält sie mit beiden Händen. Ritsch! Auf einmal ist die Schnur ganz leicht. Sie ist gerissen. Der Drache taumelt, fängt sich und segelt davon. Über die Hecke fliegt er, über den Hügel, immer weiter. Bald ist er nur noch ein roter Punkt. Dann ist der Himmel leer. Till steht da mit dem losen Ende in der Hand. Seine Augen brennen. Opa Jakob legt ihm den Arm um die Schultern. „Ein Drache, der fliegt, landet auch irgendwo“, sagt er. „Wir suchen ihn.“',
          frage: { q: 'Wohin fliegt der Drache?', opts: ['auf das Scheunendach', 'über den Hügel', 'in den Brunnen'], ok: 1 }
        },
        spiel: { typ: 'geheim', von: 'jakob', botschaft: 'HALT DIE SCHNUR FEST' }
      },
      {
        marke: '⛰️',
        brief: {
          von: 'konrad',
          text: 'Ich habe einen Wetterhahn für das Dach vom Backhaus geschmiedet. Er ist aus dünnem Eisen und dreht sich leicht. Sein Schnabel zeigt immer dorthin, woher der Wind kommt. Heute dreht er sich ständig im Kreis. Der Wind kann sich wohl nicht entscheiden. Mir wird schon vom Zuschauen schwindlig.',
          frage: 'Welches Wetter magst du am liebsten?',
          wahl: ['Ich mag es, wenn die Sonne scheint.', 'Am liebsten mag ich Schnee.', 'Ich mag Wind und bunte Blätter.'],
          start: 'Am liebsten mag ich',
          woerter: ['Sonne', 'Regen', 'Schnee', 'Wind', 'Nebel', 'Wetter']
        },
        kapitel: {
          titel: 'Die Suche',
          text: 'Till, {name} und Opa Jakob gehen über das Stoppelfeld. Sie schauen in jede Hecke und hinter jeden Busch. {name} läuft weit voraus. An einem Hagebuttenstrauch bleibt {name} plötzlich stehen. Dort hängt etwas Rotes zwischen den Dornen. Es ist eine Schleife vom Schweif! Till löst sie vorsichtig ab. Vom Drachen selbst ist nichts zu sehen. Oben auf dem Hügel bleiben sie stehen. Weit unten liegt das Nachbardorf im Abendlicht. „Weiter gehen wir heute nicht“, sagt Opa Jakob. Till steckt die Schleife in die Tasche. In der Nacht hört er den Wind. Wo mag sein Drache jetzt schlafen?',
          frage: { q: 'Was hängt am Hagebuttenstrauch?', opts: ['ein Handschuh', 'eine Feder', 'eine Schleife'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Drache', 'Wind', 'Schnur', 'Hügel'], satz: 'Der Wind weht stark.' }
      },
      {
        marke: '✉️',
        brief: {
          von: 'gesa',
          text: 'Für die Kinder backe ich heute kleine Drachen aus Teig. Jeder hat vier Ecken und einen langen Schweif. Mit Mandeln lege ich ihnen ein Gesicht. Manche schauen lustig, manche ein wenig frech. Fliegen können sie leider nicht. Aber sie verschwinden trotzdem schnell.',
          frage: 'Welches Gesicht würdest du deinem Drachen malen?',
          wahl: ['Mein Drache bekommt ein lustiges Gesicht.', 'Ich male ihm große Augen.', 'Mein Drache soll freundlich lachen.'],
          start: 'Mein Drache bekommt',
          woerter: ['Augen', 'Mund', 'Nase', 'Zähne', 'lustig', 'freundlich']
        },
        kapitel: {
          titel: 'Post für Till',
          text: 'Zwei Tage später klopft Postbote Emil an die Tür. Unter dem Arm trägt er ein großes, flaches Paket. „Für Till aus dem Mühlendorf“, liest er vor. Till reißt das braune Papier auf. Da liegt sein Drache! Über einem Riss klebt ein blauer Flicken. Ein Brief ist auch dabei. „Lieber Till, dein Drache hing in unserem Pflaumenbaum. Ich habe ihn geflickt. Ich würde ihn gern einmal fliegen sehen. Deine Mara aus dem Nachbardorf.“ Till liest den Brief zweimal. {name} schnuppert neugierig am Flicken. Dann holt Till Papier und Stift. Er muss sofort antworten.',
          frage: { q: 'Wo hing der Drache?', opts: ['am Kirchturm', 'im Pflaumenbaum', 'am Gartenzaun'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Drache', 'Die Wolke', 'Das Blatt', 'Postbote Emil'],
          tut: ['tanzt', 'fliegt', 'dreht sich im Kreis', 'macht einen Purzelbaum'],
          wo: ['über dem Dorf', 'am Himmel', 'auf dem Hügel', 'hinter der Mühle'] }
      },
      {
        marke: '🌤️',
        brief: {
          von: 'agathe',
          text: 'Der Wind hat die Samen vom Ahorn losgeschüttelt. Sie drehen sich wie kleine Kreisel durch die Luft. So reisen sie weit fort von ihrem Baum. Ich habe einen aufgehoben und hochgeworfen. Er drehte sich bis vor meine Füße. Vielleicht wächst dort einmal ein neuer Ahorn.',
          frage: 'Was sammelst du im Herbst gern?',
          wahl: ['Ich sammle gern Kastanien.', 'Ich sammle bunte Blätter.', 'Ich suche Eicheln und Nüsse.'],
          start: 'Im Herbst sammle ich',
          woerter: ['Kastanien', 'Blätter', 'Eicheln', 'Nüsse', 'Steine', 'bunte']
        },
        kapitel: {
          titel: 'Zwei an einer Schnur',
          text: 'Till hat Mara auf den Hügel eingeladen. Dort weht der Wind am besten. Mara wartet schon, ein Mädchen mit zwei langen Zöpfen. Ihre Großmutter ist mitgekommen. „Bist du Till?“, fragt Mara. Till nickt und hält den Drachen hoch. Opa Jakob hat eine neue, dicke Schnur angeknotet. Mara läuft los, und der Drache steigt. Hoch über beiden Dörfern steht er am Himmel. Der rote Schweif winkt, und der blaue Flicken leuchtet. Mal hält Till die Schnur, mal Mara. {name} sitzt zufrieden zwischen ihnen im Gras. „Der Wind hat mir den Drachen genommen“, sagt Till. „Und er hat mir eine Freundin gebracht.“',
          frage: { q: 'Wo lassen die Kinder den Drachen steigen?', opts: ['auf dem Hügel', 'im Garten', 'auf dem Dorfplatz'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Auf dem Hügel', rollen: ['Till', 'Mara'],
          zeilen: [[0, 'Bist du Mara? Ich bin Till.'], [1, 'Ja. Und das ist also dein Drache.'],
            [0, 'Danke, dass du ihn geflickt hast.'], [1, 'Gern. Der blaue Flicken steht ihm gut.'],
            [0, 'Magst du die Schnur halten?'], [1, 'Oh ja! Wie fest er zieht!'],
            [0, 'Lass ihn noch ein Stück höher steigen.'], [1, 'Schau, er winkt uns mit dem Schweif!']] }
      }
    ]
  };

  /* ---- wk_he04: Michaeli – Mut, Drache und Ritter (das Fest selbst ist am ersten Tag von wk_he05) ---- */
  P.wochen.wk_he04 = {
    serie: 'Das Drachenspiel',
    tage: [
      {
        marke: '🐉',
        brief: {
          von: 'anselm',
          text: 'Der Herbst zeigt jetzt seine Farben. Am Mühlbach sind die Blätter schon gelb und rot. Manche fallen ins Wasser und fahren wie kleine Boote davon. Ich schaue ihnen vom Mühlenfenster nach. Wohin sie wohl reisen? Vielleicht bis ans Meer.',
          frage: 'Wohin würdest du gern einmal reisen?',
          wahl: ['Ich möchte einmal ans Meer reisen.', 'Ich würde gern in die Berge fahren.', 'Ich möchte meine Oma besuchen.'],
          start: 'Ich möchte gern',
          woerter: ['Meer', 'Berge', 'Wald', 'Oma', 'Zug', 'reisen']
        },
        kapitel: {
          titel: 'Ein Drache aus Tuch',
          text: 'Bald ist Michaeli. Dann zeigen die Kinder auf dem Dorfplatz das Drachenspiel. Oma Grete erzählt die alte Geschichte dazu. Ein Drache lag vor der Stadt, und alle fürchteten sich. Nur ein Ritter trat ihm mutig entgegen. In Idas Webstube liegt ein langes grünes Tuch. Das wird der Drache, und sechs Kinder schlüpfen darunter. Aber wer spielt den Ritter? Grete hält Strohhalme in der Faust. Jedes Kind zieht einen. Till zieht den längsten Halm. „Ich?“, fragt er leise. In seinem Bauch kribbelt es. {name} schaut ihn aufmunternd an.',
          frage: { q: 'Wie viele Kinder schlüpfen unter das Tuch?', opts: ['zwei', 'sechs', 'zehn'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐉', t: 'der Drache' }, { e: '🤴', t: 'der Prinz' }, { e: '👧', t: 'das Mädchen' }, { e: '🐴', t: 'das Pferd' }, { e: '🧚', t: 'die Fee' }, { e: '🐓', t: 'der Hahn' }],
          wo: [{ e: '🏰', t: 'in der Burg' }, { e: '⛰️', t: 'auf dem Berg' }, { e: '🌉', t: 'auf der Brücke' }, { e: '🕳️', t: 'in der Höhle' }, { e: '🌲', t: 'im Wald' }, { e: '⛲', t: 'am Brunnen' }],
          ding: [{ e: '🗡️', t: 'ein Schwert' }, { e: '🔑', t: 'einen Schlüssel' }, { e: '👑', t: 'eine Krone' }, { e: '💎', t: 'einen Edelstein' }, { e: '🏮', t: 'eine Laterne' }, { e: '🍞', t: 'ein Brot' }] }
      },
      {
        marke: '🗡️',
        brief: {
          von: 'agathe',
          text: 'Ich habe heute Ringelblumen gepflückt, die letzten in diesem Jahr. Ihre Blüten leuchten wie kleine Sonnen. Daraus rühre ich eine Salbe für raue Hände. Sie duftet nach Sommer und nach Wachs. Ein Töpfchen stelle ich für Schmied Konrad beiseite. Seine Hände arbeiten schwer.',
          frage: 'Wem möchtest du gern eine Freude machen?',
          wahl: ['Ich möchte meiner Oma eine Freude machen.', 'Ich male meiner Freundin ein Bild.', 'Ich mache meinem Bruder eine Freude.'],
          start: 'Eine Freude mache ich',
          woerter: ['Oma', 'Opa', 'Mama', 'Papa', 'Freund', 'Freundin']
        },
        kapitel: {
          titel: 'Schwert und Schild',
          text: 'In diesen Tagen wird überall gewerkelt. Opa Jakob schnitzt für Till ein Schwert aus Buchenholz. Schmied Konrad hämmert einen runden Schild aus Blech. Er glänzt wie die Sonne. Hanne bringt einen alten Weidenkorb. Daraus wird der Kopf vom Drachen, mit großen gemalten Augen. Till lernt seinen Spruch: „Drache, Drache, hör mir zu! Ich habe Mut, nun gib du Ruh!“ In der Werkstatt ruft er ihn laut und klar. {name} hört zu und freut sich. „Das klingt gut“, sagt Opa Jakob. „Morgen ist die erste Probe.“ Till nickt. Aber das Kribbeln im Bauch ist wieder da.',
          frage: { q: 'Woraus wird der Kopf vom Drachen gemacht?', opts: ['aus einem Kürbis', 'aus einem Fass', 'aus einem Weidenkorb'], ok: 2 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Drache', 'Die Prinzessin', 'Das Pferd', 'Schmied Konrad'],
          tut: ['gähnt', 'übt ein Gedicht', 'putzt ein Schwert', 'hat großen Mut'],
          wo: ['vor der Burg', 'in der Höhle', 'auf der Brücke', 'hinter dem Vorhang'] }
      },
      {
        marke: '🎭',
        brief: {
          von: 'rosa',
          text: 'In diesen Tagen brenne ich meine Krüge und Schalen. Der Brennofen wird heißer als jeder Backofen. Zwei Tage lang darf ich die Tür nicht öffnen. Das Warten fällt mir schwer. Ob alles heil geblieben ist? Dafür braucht man ein wenig Mut und viel Geduld.',
          frage: 'Worauf hast du schon einmal lange gewartet?',
          wahl: ['Ich habe auf meinen Geburtstag gewartet.', 'Ich habe auf den ersten Schnee gewartet.', 'Ich habe lange auf die Ferien gewartet.'],
          start: 'Lange gewartet habe ich auf',
          woerter: ['Geburtstag', 'Ferien', 'Schnee', 'Besuch', 'Weihnachten', 'Sommer']
        },
        kapitel: {
          titel: 'Die Stimme ist weg',
          text: 'Auf dem Dorfplatz ist die erste Probe. Sechs Kinder stecken unter dem grünen Tuch. Der Drache stampft und schnaubt und wackelt mit dem Korbkopf. Er ist viel größer, als Till gedacht hat. Ringsum stehen die Leute und schauen zu. Till tritt vor. Sein Herz klopft bis zum Hals. Er hebt das Schwert und öffnet den Mund. Aber es kommt nur ein Flüstern heraus. Noch einmal versucht er es. Seine Stimme ist wie weggeblasen. Till lässt das Schwert sinken. „Ich kann das nicht“, sagt er leise. Dann geht er nach Hause. {name} läuft still neben ihm her.',
          frage: { q: 'Was kommt aus Tills Mund heraus?', opts: ['nur ein Flüstern', 'ein lautes Lachen', 'ein Lied'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Drache', 'Schwert', 'Mut', 'Tuch'], satz: 'Der Drache ist aus Tuch.' }
      },
      {
        marke: '⚒️',
        brief: {
          von: 'jost',
          text: 'Manche Leute haben Angst vor meinen Bienen. Ich war früher auch vorsichtig. Dann habe ich gelernt, mich langsam zu bewegen. Ich atme ruhig und spreche leise mit ihnen. So bleiben auch die Bienen ruhig. Heute sitze ich gern neben dem Stock und schaue zu.',
          frage: 'Wobei warst du schon einmal mutig?',
          wahl: ['Ich war mutig beim Klettern.', 'Ich habe vor allen ein Lied gesungen.', 'Ich war mutig, als ich allein einkaufte.'],
          start: 'Mutig war ich',
          woerter: ['beim Klettern', 'beim Singen', 'beim Arzt', 'allein', 'hoch', 'einmal']
        },
        kapitel: {
          titel: 'Konrads Geheimnis',
          text: 'Till sitzt auf der Bank hinter dem Haus. {name} sitzt dicht neben ihm. Da kommt Schmied Konrad vorbei und setzt sich dazu. Eine Weile sagt er nichts. „Weißt du“, brummt er dann, „ich hatte früher Angst vor dem großen Hammer.“ Till staunt. Der große, starke Schmied? „Als Lehrjunge zitterten mir die Hände. Jeder Schlag war mir zu laut. Da sagte mein Meister: Fang klein an. Erst habe ich nur zugeschaut. Dann hielt ich die Zange. Und eines Tages schlug ich selbst zu.“ Konrad steht auf. „Fang klein an, Till. Der Mut wächst mit.“',
          frage: { q: 'Was sagte Konrads Meister?', opts: ['Lauf schnell weg.', 'Fang klein an.', 'Schlaf erst einmal.'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Der müde Drache', rollen: ['Ritter', 'Drache'],
          zeilen: [[0, 'Halt, Drache! Ich bin der Ritter.'], [1, 'Guten Tag, Ritter. Ich bin noch müde.'],
            [0, 'Hast du denn gar keine Angst vor mir?'], [1, 'Ein wenig schon. Und du vor mir?'],
            [0, 'Ein wenig auch. Meine Knie zittern.'], [1, 'Dann setzen wir uns lieber hin.'],
            [0, 'Gute Idee. Magst du ein Stück Brot?'], [1, 'Gern. So macht das Fürchten keinen Spaß mehr.']] }
      },
      {
        marke: '🐴',
        brief: {
          von: 'emil',
          text: 'Nun werden die Nächte länger als die Tage. Morgens trage ich die Post oft im Nebel aus. Manchmal sehe ich den Weg kaum. Dann gehe ich einfach Schritt für Schritt weiter. Ich kenne ja jeden Stein. Und irgendwann kommt immer die Sonne durch.',
          frage: 'Was siehst du auf deinem Weg zur Schule?',
          wahl: ['Ich gehe an vielen Häusern vorbei.', 'Ich sehe Bäume und einen Spielplatz.', 'Mein Weg führt über eine Brücke.'],
          start: 'Auf meinem Weg sehe ich',
          woerter: ['Häuser', 'Bäume', 'Straße', 'Brücke', 'Spielplatz', 'Garten']
        },
        kapitel: {
          titel: 'Jeden Tag ein wenig lauter',
          text: 'Am Morgen sagt Till seinen Spruch nur für {name} auf. {name} hört ernst zu. Das geht gut. Dann geht Till zu Hannes Hühnern. „Drache, Drache, hör mir zu!“ Die Hühner gackern und scharren weiter. Im Stall steht Bruno, das braune Pferd. Diesmal spricht Till schon lauter, und Bruno nickt mit dem Kopf. Am Nachmittag klopft Till bei Oma Grete ans Fenster. Sie hört den ganzen Spruch und klatscht in die Hände. Am Abend ruft Till ihn in der leeren Scheune. Seine Stimme füllt den Raum bis unters Dach. Morgen ist die zweite Probe. Ob der Mut bis dahin reicht?',
          frage: { q: 'Wer nickt mit dem Kopf?', opts: ['die Katze', 'der Hofhund', 'das Pferd Bruno'], ok: 2 }
        },
        spiel: { typ: 'zunge', verse: ['Mutige Mäuse machen müden Drachen Mut.', 'Der Ritter reitet rasch rund um den roten Drachen.'] }
      },
      {
        marke: '🐓',
        brief: {
          von: 'hanne',
          text: 'Mein Hahn ist der mutigste auf dem ganzen Hof. Heute schlich die Nachbarskatze um den Hühnerstall. Da hat er sich groß gemacht und laut gekräht. Die Katze sprang gleich über den Zaun. Die Hennen haben ruhig weitergepickt. Nun stolziert er über den Hof wie ein kleiner Ritter.',
          frage: 'Welches Tier findest du mutig?',
          wahl: ['Ich finde den Hahn mutig.', 'Der Löwe ist ein mutiges Tier.', 'Ich finde kleine Mäuse mutig.'],
          start: 'Mutig finde ich',
          woerter: ['Hahn', 'Löwe', 'Maus', 'Hund', 'Adler', 'Katze']
        },
        kapitel: {
          titel: 'Die kleine Nele',
          text: 'Bei der zweiten Probe ruckelt der Drache und bleibt stehen. Unter dem Tuch weint jemand. Es ist Nele, die Kleinste, ganz hinten am Drachenschwanz. „Hier drin ist es so dunkel“, schluchzt sie. Till kniet sich zu ihr. „Ich hatte gestern auch Angst“, sagt er. „Weißt du was? Ich klopfe dreimal auf meinen Schild. Dann weißt du, dass ich da bin.“ Nele wischt sich die Nase und nickt. Der Drache stampft wieder los. Till klopft dreimal: tock, tock, tock. Dann tritt er vor und ruft seinen Spruch. Laut und klar schallt es über den Platz. Der Drache sinkt langsam zu Boden.',
          frage: { q: 'Wie oft klopft Till auf den Schild?', opts: ['einmal', 'dreimal', 'zehnmal'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'ida', anlass: 'Weberin Ida braucht zwei Schilder für das Drachenspiel.', texte: ['Hier wohnt der Drache', 'Eingang für Ritter'] }
      },
      {
        marke: '🌠',
        brief: {
          von: 'konrad',
          text: 'Weißt du, dass manchmal Eisen vom Himmel fällt? Es steckt in den Sternschnuppen. Das hat mir mein Großvater erzählt. Er war auch Schmied. Seitdem schaue ich abends gern zu den Sternen hinauf. Ich stelle mir vor, dort oben wird auch geschmiedet.',
          frage: 'Was hast du am Himmel schon entdeckt?',
          wahl: ['Ich habe den Mond gesehen.', 'Ich habe eine Sternschnuppe entdeckt.', 'Ich habe Wolken wie Tiere gesehen.'],
          start: 'Am Himmel sah ich',
          woerter: ['Mond', 'Sterne', 'Wolken', 'Sternschnuppe', 'Regenbogen', 'hell']
        },
        kapitel: {
          titel: 'Das Fest kann kommen',
          text: 'Dann kommt die letzte Probe. Ida hat rote und goldene Wimpel über den Dorfplatz gespannt. Gesa formt im Backhaus einen großen Drachen aus Brotteig. Konrad hat den Schild noch einmal blank gerieben. Der grüne Drache schnaubt und stampft heran. Till klopft dreimal auf den Schild. Ganz hinten wackelt der Drachenschwanz fröhlich zurück. Dann spricht Till seinen Spruch, laut und ruhig. Der Drache legt sich nieder. Unter dem Tuch kichert es. Alle klatschen, und {name} freut sich mit. Tills Herz klopft wieder, doch diesmal vor Freude. „Michaeli kann kommen“, sagt Opa Jakob.',
          frage: { q: 'Was formt Gesa aus Brotteig?', opts: ['einen großen Drachen', 'eine Krone', 'einen Stern'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'konrad', botschaft: 'MUT TUT GUT' }
      }
    ]
  };

  /* ---- wk_he05: Erntedank – Erntekrone und Brot (Tag 0 ist Michaeli) ---- */
  P.wochen.wk_he05 = {
    serie: 'Ein Brot für das ganze Dorf',
    tage: [
      {
        marke: '🌾',
        brief: {
          von: 'emil',
          text: 'Heute ist Michaeli. Auf dem Dorfplatz zeigen die Kinder ihr Drachenspiel. Darum habe ich meine Runde extra früh gemacht. So komme ich noch rechtzeitig zum Zuschauen. Der Drache aus grünem Tuch soll sehr lang sein. Ich bin gespannt, ob der Ritter sich traut.',
          frage: 'Bei welchem Fest warst du schon einmal dabei?',
          wahl: ['Ich war bei einem Laternenfest.', 'Ich war auf einem Sommerfest.', 'Ich habe ein Erntefest gefeiert.'],
          start: 'Ich war bei einem',
          woerter: ['Laternenfest', 'Sommerfest', 'Erntefest', 'Geburtstag', 'Musik', 'schön']
        },
        kapitel: {
          titel: 'Das letzte Korn',
          text: 'In Hannes Scheune steht der letzte Sack vom neuen Korn. „Der ist für das Erntebrot“, sagt Hanne. Jedes Jahr backt Gesa zum Erntedank ein einziges großes Brot. Es ist so groß wie ein Wagenrad und reicht für das ganze Dorf. Till und {name} bringen den Sack mit dem Handwagen zur Mühle. Der Weg ist holprig, und der Sack ist schwer. Müller Anselm steht schon in der Tür. Er hat Mehl an der Nase, wie immer. „Gutes Korn“, sagt er und lässt es durch die Finger rieseln. „Morgen früh mahle ich es.“',
          frage: { q: 'Wie groß ist das Erntebrot?', opts: ['wie ein Wagenrad', 'wie ein Apfel', 'wie ein Hut'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'An der Mühlentür', rollen: ['Till', 'Müller Anselm'],
          zeilen: [[0, 'Guten Tag, Anselm! Wir bringen Korn.'], [1, 'Das ist aber ein schwerer Sack.'],
            [0, 'Es ist das letzte Korn von Hanne.'], [1, 'Dann mahle ich es besonders fein.'],
            [0, 'Gesa will ein riesiges Brot daraus backen.'], [1, 'Ein Brot für das ganze Dorf? Wie schön!'],
            [0, 'Wann ist das Mehl fertig?'], [1, 'Morgen früh. Dann klappert die Mühle für euch.']] }
      },
      {
        marke: '🍂',
        brief: {
          von: 'grete',
          text: 'Nun werden die Abende lang. Früher hieß es bei uns: Nach Michaeli kommt das Licht ins Haus. Dann brannte abends die Lampe über dem Tisch. Die Großen haben gesponnen und geflickt. Wir Kinder durften zuhören, wenn erzählt wurde. Das war die schönste Zeit am Tag.',
          frage: 'Was machst du abends am liebsten?',
          wahl: ['Abends höre ich gern eine Geschichte.', 'Ich spiele abends noch ein wenig.', 'Ich kuschle mich abends ins Bett.'],
          start: 'Abends mag ich',
          woerter: ['Geschichte', 'spielen', 'lesen', 'kuscheln', 'Bett', 'Lied']
        },
        kapitel: {
          titel: 'Die Mühle steht still',
          text: 'Am nächsten Morgen ist es an der Mühle seltsam leise. Kein Klipp, kein Klapp. Das große Mühlrad steht still. Anselm kratzt sich am Kopf. „Ohne Wasser dreht sich kein Rad“, sagt er. „Und ohne Rad gibt es kein Mehl.“ Till schaut in den Mühlgraben. Dort fließt nur ganz wenig Wasser. „Wo ist das Wasser hin?“, fragt er. Anselm geht am Graben entlang, und Till und {name} folgen ihm. Weiter oben finden sie den Grund. Vor dem Gitter liegt ein dicker Berg aus Laub und Zweigen. Der Herbst hat den Graben verstopft.',
          frage: { q: 'Was hat den Graben verstopft?', opts: ['Schnee und Eis', 'Laub und Zweige', 'ein großer Stein'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Mühle', 'Korn', 'Laub', 'Wasser'], satz: 'Die Mühle steht still.' }
      },
      {
        marke: '💧',
        brief: {
          von: 'jost',
          text: 'Für den Erntetisch habe ich mein schönstes Glas Honig ausgesucht. Er leuchtet golden wie die Abendsonne. Meine Bienen haben den ganzen Sommer dafür gesammelt. Ich habe ihnen genug für den Winter gelassen. Das ist mein Dank an sie. Ohne Bienen gäbe es auch viel weniger Äpfel.',
          frage: 'Wofür bist du dankbar?',
          wahl: ['Ich bin dankbar für meine Familie.', 'Ich danke für das gute Essen.', 'Ich bin froh über meine Freunde.'],
          start: 'Dankbar bin ich für',
          woerter: ['Familie', 'Freunde', 'Essen', 'Sonne', 'Tiere', 'Zuhause']
        },
        kapitel: {
          titel: 'Laub im Graben',
          text: 'Anselm holt eine lange Harke. „Ihr bleibt oben auf dem Weg“, sagt er zu Till und {name}. Er stellt sich fest an den Rand und zieht das Laub heraus. Es ist nass und schwer. Till schaufelt es in die Schubkarre und fährt es fort. Fuhre um Fuhre wird der Berg kleiner. {name} entdeckt noch einen dicken Ast. Den zieht Anselm zuletzt heraus. Da gurgelt es im Graben. Das Wasser schießt durch das Gitter. Unten an der Mühle ächzt das große Rad. Langsam beginnt es sich zu drehen. Klipp, klapp, macht die Mühle. Till jubelt.',
          frage: { q: 'Womit zieht Anselm das Laub heraus?', opts: ['mit einem Eimer', 'mit einem Netz', 'mit einer langen Harke'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'anselm', anlass: 'Müller Anselm braucht zwei Schilder für die Mühle.', texte: ['Frisches Mehl', 'Mühle mahlt wieder'] }
      },
      {
        marke: '⚙️',
        brief: {
          von: 'ida',
          text: 'Ich webe Bänder für die Erntekrone. Rot steht für die Äpfel und Gelb für das Korn. Blau ist der Himmel und Grün die Wiese. Bald flattern die Bänder hoch über dem Dorfplatz. Beim Weben denke ich an den ganzen Sommer. Jede Farbe erinnert mich an einen schönen Tag.',
          frage: 'An welchen Sommertag denkst du gern zurück?',
          wahl: ['Ich denke an einen Tag im Garten.', 'Ich denke gern an unser Picknick.', 'Ich denke an einen Tag mit Oma.'],
          start: 'Gern denke ich an',
          woerter: ['Garten', 'Ferien', 'Picknick', 'Sonne', 'Ausflug', 'Eis']
        },
        kapitel: {
          titel: 'Vom Korn zum Mehl',
          text: 'In der Mühle rumpelt und zittert alles. Anselm schüttet das Korn oben in den Trichter. Von dort rieselt es zwischen zwei schwere Steine. Der eine Stein dreht sich, der andere liegt still. Dazwischen wird das Korn zu Mehl gerieben. Till hält die Hand unter die Rinne. Das frische Mehl ist weich und noch ganz warm. Bald ist auch seine Nase weiß. {name} schnuppert, und eine kleine Mehlwolke steigt auf. Am Mittag ist der Sack voll. „Bringt ihn gleich zu Gesa“, sagt Anselm. „Der Teig muss über Nacht ruhen. Sonst wird das Brot nicht rechtzeitig fertig.“',
          frage: { q: 'Wie fühlt sich das frische Mehl an?', opts: ['kalt und nass', 'weich und warm', 'hart und spitz'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐭', t: 'die Maus' }, { e: '👨‍🌾', t: 'der Bauer' }, { e: '👩‍🍳', t: 'die Bäckerin' }, { e: '🐈', t: 'die Katze' }, { e: '🐓', t: 'der Hahn' }, { e: '🧒', t: 'das Kind' }],
          wo: [{ e: '🌾', t: 'im Kornfeld' }, { e: '🏠', t: 'in der Mühle' }, { e: '🏡', t: 'im Backhaus' }, { e: '🌉', t: 'auf der Brücke' }, { e: '🌳', t: 'unter der Linde' }, { e: '🎃', t: 'im Kürbisbeet' }],
          ding: [{ e: '🍞', t: 'ein Brot' }, { e: '🥨', t: 'eine Brezel' }, { e: '👑', t: 'eine Krone' }, { e: '🎀', t: 'ein Band' }, { e: '🥄', t: 'einen Löffel' }, { e: '🍎', t: 'einen Apfel' }] }
      },
      {
        marke: '🥣',
        brief: {
          von: 'agathe',
          text: 'Für das Erntefest binde ich kleine Sträuße aus Kräutern. Salbei, Thymian und ein Zweig Rosmarin kommen hinein. Jedes Haus im Dorf bekommt einen Strauß. Man hängt ihn in die Küche, und es duftet wochenlang. So habe ich es von meiner Mutter gelernt. Und sie von ihrer Mutter.',
          frage: 'Was hast du von jemandem gelernt?',
          wahl: ['Mein Opa hat mir das Pfeifen gezeigt.', 'Von Mama habe ich Schleifen binden gelernt.', 'Meine Oma hat mir das Stricken gezeigt.'],
          start: 'Gelernt habe ich',
          woerter: ['pfeifen', 'stricken', 'Rad fahren', 'Schleifen binden', 'von Oma', 'von Opa']
        },
        kapitel: {
          titel: 'Der Teig schläft',
          text: 'Im Backhaus steht ein großer Trog aus Holz. Gesa schüttet das Mehl hinein. Dazu kommen Wasser, Salz und ein Stück Sauerteig. „Der Sauerteig macht das Brot locker“, erklärt sie. Till krempelt die Ärmel hoch und knetet mit. Der Teig ist zäh und klebt an den Fingern. Bald tun ihm die Arme weh. Endlich ist der Teig glatt. Gesa deckt ein Tuch darüber. „Jetzt muss er schlafen und wachsen“, sagt sie. Am nächsten Morgen hebt Till das Tuch an. Der Teig hat sich gewölbt wie ein kleiner Hügel. „Fehlt nur noch ein Zeichen“, sagt Gesa. „Ein Erntebrot braucht ein Zeichen.“',
          frage: { q: 'Was macht das Brot locker?', opts: ['der Sauerteig', 'der Zucker', 'die Butter'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'gesa', botschaft: 'DER TEIG GEHT AUF' }
      },
      {
        marke: '🥖',
        brief: {
          von: 'rosa',
          text: 'Mein größter Krug steht jetzt auf dem Erntetisch. Darin leuchten Sonnenblumen und Zweige mit roten Hagebutten. Daneben liegen Kürbisse, so dick wie Kissen. Einer ist so schwer, dass zwei Leute ihn tragen mussten. Ich gehe immer wieder hin und schaue. So viel Buntes gibt es nur im Herbst.',
          frage: 'Welches Gemüse magst du gern?',
          wahl: ['Ich mag Möhren am liebsten.', 'Ich esse gern Gurken.', 'Am liebsten mag ich Kürbissuppe.'],
          start: 'Gern esse ich',
          woerter: ['Möhren', 'Gurken', 'Kürbis', 'Erbsen', 'Tomaten', 'knackig']
        },
        kapitel: {
          titel: 'Die Ähre auf dem Brot',
          text: 'Gesa formt den Teig zu einem runden Laib. Was für ein Zeichen soll er bekommen? {name} bleibt vor der Fensterbank stehen. Dort steht ein Strauß aus goldenen Ähren. „Eine Ähre!“, ruft Till. „Das ist unser Zeichen!“ Aus einem Teigstrang legt er eine Ähre auf das Brot. Gesa schneidet mit der Schere kleine Zacken hinein. Nun sieht sie aus wie echt. Der Ofen ist seit dem Morgen heiß. Gesa fegt die Glut heraus. Mit dem langen Schieber schiebt sie das Brot hinein. Die Ofentür klappt zu. Bald duftet es bis auf die Gasse hinaus. Ob das große Brot gelingt?',
          frage: { q: 'Welches Zeichen bekommt das Brot?', opts: ['einen Stern', 'ein Herz', 'eine Ähre'], ok: 2 }
        },
        spiel: { typ: 'zunge', verse: ['Meister Müller mahlt mir morgen mein Mehl.', 'Bäcker Braun backt braune Brezeln, braune Brezeln backt Bäcker Braun.'] }
      },
      {
        marke: '🍞',
        brief: {
          von: 'konrad',
          text: 'Heute ruht mein Hammer. Zum Erntefest bleibt die Schmiede kalt. Ich habe mein gutes Hemd angezogen und die Hände lange geschrubbt. Ganz sauber werden sie nie. Das macht nichts, sagt Gesa. An den Händen sieht man, was einer geschafft hat.',
          frage: 'Was hast du mit deinen Händen schon geschafft?',
          wahl: ['Ich habe einen hohen Turm gebaut.', 'Ich habe ein schönes Bild gemalt.', 'Ich habe einen Kuchen mitgebacken.'],
          start: 'Mit meinen Händen habe ich',
          woerter: ['gebaut', 'gemalt', 'gebastelt', 'gebacken', 'Turm', 'Bild']
        },
        kapitel: {
          titel: 'Erntedank',
          text: 'Auf dem Dorfplatz hängt die Erntekrone. Ihre bunten Bänder wehen im Wind. Darunter steht ein langer Tisch mit Äpfeln, Kürbissen und Trauben. In der Mitte liegt das große Brot. Es ist goldbraun, und die Ähre ist schön aufgegangen. Gesa bricht es in viele Stücke. Jeder im Dorf bekommt eines. Till beißt in die knusprige Kruste. Er denkt an das Korn von Hanne und an das Mehl von Anselm. Er denkt an den Teig, der über Nacht geschlafen hat. „Da steckt das ganze Dorf drin“, sagt er. {name} blinzelt in die Herbstsonne. Anselm lacht. „Und ein wenig Laub aus dem Graben.“',
          frage: { q: 'Wer bricht das Brot in Stücke?', opts: ['Oma Grete', 'Gesa', 'Schmied Konrad'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Müller', 'Die Bäckerin', 'Das Huhn', 'Oma Grete'],
          tut: ['tanzt', 'bindet eine Krone', 'isst ein Stück Brot', 'sagt Danke'],
          wo: ['auf dem Dorfplatz', 'unter der Linde', 'neben dem Erntetisch', 'vor dem Backhaus'] }
      }
    ]
  };

  /* ---- wk_he06: Most und Traubensaft pressen ---- */
  P.wochen.wk_he06 = {
    serie: 'Das Nest in der Presse',
    tage: [
      {
        marke: '🍇',
        brief: {
          von: 'anselm',
          text: 'An der Mauer meiner Mühle wächst wilder Wein. Seine Blätter sind jetzt feuerrot. Die kleinen blauen Beeren lasse ich den Amseln. Sie kommen jeden Morgen zum Frühstück. Eine Amsel setzt sich sogar auf meinen Mehlsack. Ich glaube, sie wartet auf Krümel.',
          frage: 'Welches Tier kommt bei euch manchmal zu Besuch?',
          wahl: ['Bei uns kommt oft eine Katze vorbei.', 'Ein Igel besucht unseren Garten.', 'Am Fenster sitzt manchmal ein Vogel.'],
          start: 'Zu uns kommt manchmal',
          woerter: ['eine Katze', 'ein Igel', 'ein Vogel', 'eine Amsel', 'Garten', 'Fenster']
        },
        kapitel: {
          titel: 'Es raschelt in der Presse',
          text: 'Am Hang hinter Hannes Hof sind die Trauben reif. „Übermorgen pressen wir“, sagt Hanne. „Till, schau bitte nach der alten Presse im Schuppen.“ Till und {name} ziehen das staubige Tuch herunter. Da steht sie: ein runder Korb aus Latten und darüber eine dicke Spindel. Opa Jakob hat sie vor langer Zeit gebaut. Till wischt die Spinnweben fort. Plötzlich bleibt {name} ganz still stehen und lauscht. Till hält den Atem an. Im Korb der Presse raschelt es leise. Dann piepst etwas, hoch und fein. Wer wohnt denn da?',
          frage: { q: 'Wer hat die Presse gebaut?', opts: ['Müller Anselm', 'Imker Jost', 'Opa Jakob'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'hanne', botschaft: 'DIE TRAUBEN SIND REIF' }
      },
      {
        marke: '🐭',
        brief: {
          von: 'rosa',
          text: 'Ich habe zwölf Becher für den frischen Saft getöpfert. Jeder bekommt eine blaue Traube an den Rand gemalt. Dafür nehme ich meinen feinsten Pinsel. Zwölf Becher, zwölf Trauben, das dauert lange. Beim letzten Becher hat meine Hand gezittert. Diese Traube sieht nun aus wie eine Wolke.',
          frage: 'Was malst du am liebsten?',
          wahl: ['Ich male am liebsten Tiere.', 'Ich male gern bunte Blumen.', 'Am liebsten male ich Häuser.'],
          start: 'Ich male gern',
          woerter: ['Tiere', 'Blumen', 'Häuser', 'Bäume', 'Sonne', 'bunte']
        },
        kapitel: {
          titel: 'Das Nest',
          text: 'Till beugt sich über den Korb der Presse. Unten liegt eine Kugel aus trockenem Gras und Wolle. Darin bewegt sich etwas. Es sind winzige Mäuse, rosa und noch ohne Fell. Till zählt fünf. Am Rand sitzt die Mäusemutter. Ihre dunklen Augen glänzen, und ihre Barthaare zittern. Till fasst nichts an. Ganz langsam geht er zurück. „Die Kleinen sind erst ein paar Tage alt“, flüstert er {name} zu. Draußen ruft Hanne: „Na, ist die Presse bereit?“ Till schluckt. Übermorgen soll hier Saft fließen. Aber wohin dann mit dem Nest?',
          frage: { q: 'Wie viele kleine Mäuse zählt Till?', opts: ['drei', 'fünf', 'acht'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Die Wespe und die Biene', rollen: ['Wespe', 'Biene'],
          zeilen: [[0, 'Mmh, diese Traube ist süß! Komm her, Biene.'], [1, 'Nein danke. Ich mag lieber Blüten.'],
            [0, 'Blüten? Jetzt im Herbst? Die sind doch fort.'], [1, 'Darum habe ich im Sommer Honig gesammelt.'],
            [0, 'Und was machst du den ganzen Winter?'], [1, 'Ich sitze warm im Stock bei meinen Schwestern.'],
            [0, 'Das klingt gemütlich. Ich nasche lieber noch.'], [1, 'Lass es dir schmecken, kleine Nascherin!']] }
      },
      {
        marke: '🐦',
        brief: {
          von: 'agathe',
          text: 'In meinem Garten sind die Quitten gelb geworden. Sie duften so stark, dass ich eine ans Fenster lege. Roh sind sie hart und sauer. Aber gekocht wird daraus ein goldenes Gelee. Ich rühre lange im Topf und koste immer wieder. Ein Löffel davon ist wie Sonnenschein im Mund.',
          frage: 'Was schmeckt für dich nach Herbst?',
          wahl: ['Für mich schmeckt Apfelmus nach Herbst.', 'Kürbissuppe schmeckt nach Herbst.', 'Nüsse schmecken für mich nach Herbst.'],
          start: 'Nach Herbst schmeckt',
          woerter: ['Apfelmus', 'Kürbissuppe', 'Nüsse', 'Birnen', 'Trauben', 'Tee']
        },
        kapitel: {
          titel: 'Die Trauben warten nicht',
          text: 'Hanne schaut lange in die Presse. „So ein Nest“, sagt sie leise. Dann seufzt sie. „Aber die Trauben warten nicht. Die Stare sitzen schon auf dem Dach. Und die Wespen werden jeden Tag mehr.“ Till läuft zu Opa Jakob. Der kratzt sich am Kinn. „Eine Mäusemutter trägt ihre Kinder fort, wenn es sein muss. Eins nach dem anderen trägt sie im Maul. Aber sie braucht einen neuen Platz. Er muss warm sein, trocken und ganz nah.“ Till denkt nach. „Dann bauen wir ihr ein Haus!“, ruft er. Opa Jakob greift schon nach der Säge.',
          frage: { q: 'Welche Vögel sitzen auf dem Dach?', opts: ['die Stare', 'die Störche', 'die Gänse'], ok: 0 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Maus', 'Der Star', 'Das Fass', 'Opa Jakob'],
          tut: ['schläft', 'träumt von Trauben', 'wartet auf den Saft', 'wird langsam müde'],
          wo: ['im Schuppen', 'neben der Presse', 'unter den Reben', 'auf dem Hof'] }
      },
      {
        marke: '📦',
        brief: {
          von: 'emil',
          text: 'Überall im Dorf riecht es jetzt süß. In den Höfen stehen Körbe voller Trauben und Äpfel. Die Wespen fliegen mir bis in die Posttasche nach. An jedem Tor bekomme ich einen Becher Saft. Ich sage nie Nein. Heute war ich schon vor dem Mittag satt.',
          frage: 'Welcher Saft schmeckt dir am besten?',
          wahl: ['Mir schmeckt Apfelsaft am besten.', 'Ich mag Traubensaft sehr gern.', 'Am besten schmeckt mir Birnensaft.'],
          start: 'Am besten schmeckt mir',
          woerter: ['Apfelsaft', 'Traubensaft', 'Birnensaft', 'Kirschsaft', 'süß', 'sauer']
        },
        kapitel: {
          titel: 'Ein Haus für die Mäuse',
          text: 'In der Werkstatt sägt Opa Jakob fünf dünne Brettchen zu. Till darf die kleinen Nägel einschlagen. Tock, tock, schon steht ein Kistchen da. In die Vorderwand bohrt Opa Jakob ein rundes Loch. Es ist gerade so groß wie eine Walnuss. Weberin Ida schenkt eine Handvoll weiche Wolle. Hanne gibt duftendes Heu dazu. Till polstert das Kistchen aus. Dann stellen sie es in den Schuppen, dicht neben die Presse. Vor das Loch legt Till drei Sonnenblumenkerne. Leise schließen sie die Tür. „Nun müssen wir Geduld haben“, sagt Opa Jakob. Ob die Maus das neue Haus findet?',
          frage: { q: 'Wie groß ist das runde Loch?', opts: ['wie ein Apfel', 'wie eine Walnuss', 'wie ein Teller'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'hanne', anlass: 'Bäuerin Hanne braucht zwei Schilder für die Schuppentür.', texte: ['Bitte leise sein', 'Hier wohnen Mäuse'] }
      },
      {
        marke: '🧺',
        brief: {
          von: 'jost',
          text: 'Die Wespen sind jetzt ganz wild auf alles Süße. Meine Bienen sind da ruhiger. Sie naschen nicht an den Trauben. Sie sitzen schon eng beisammen und halten sich warm. Ich habe das Flugloch kleiner gemacht. So bleibt die Kälte draußen und die Wärme drinnen.',
          frage: 'Was naschst du gern?',
          wahl: ['Ich nasche gern Trauben.', 'Am liebsten nasche ich Nüsse.', 'Ich nasche gern ein Honigbrot.'],
          start: 'Gern nasche ich',
          woerter: ['Trauben', 'Nüsse', 'Honig', 'Beeren', 'Kekse', 'süße']
        },
        kapitel: {
          titel: 'Warten',
          text: 'Am Morgen schaut Till leise in den Schuppen. Die Sonnenblumenkerne liegen noch da. Das Nest ist noch in der Presse. Till lässt die Schultern hängen. Draußen beginnt die Ernte. Hanne, Gesa und Till schneiden die Trauben von den Reben. Korb um Korb wird voll. Auf dem Dach warten die Stare und schimpfen. Am Abend stehen alle Körbe in der kühlen Scheune. „Morgen müssen wir pressen“, sagt Hanne ernst. „Länger halten die Trauben nicht.“ Till kann lange nicht einschlafen. {name} liegt wach neben ihm. Ob die Maus heute Nacht umzieht?',
          frage: { q: 'Wo stehen am Abend die Körbe?', opts: ['auf dem Dorfplatz', 'im Backhaus', 'in der kühlen Scheune'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐭', t: 'die Maus' }, { e: '🐦', t: 'der Star' }, { e: '🐝', t: 'die Biene' }, { e: '👩‍🌾', t: 'die Bäuerin' }, { e: '🦊', t: 'der Fuchs' }, { e: '🐌', t: 'die Schnecke' }],
          wo: [{ e: '🍃', t: 'zwischen den Reben' }, { e: '🏚️', t: 'im Schuppen' }, { e: '🛢️', t: 'neben dem Fass' }, { e: '🌳', t: 'unter dem Nussbaum' }, { e: '🏡', t: 'auf dem Hof' }, { e: '🧺', t: 'im Korb' }],
          ding: [{ e: '🍇', t: 'eine Traube' }, { e: '🥤', t: 'einen Becher' }, { e: '🧦', t: 'eine Socke' }, { e: '🔑', t: 'einen Schlüssel' }, { e: '🌰', t: 'eine Nuss' }, { e: '📦', t: 'eine Kiste' }] }
      },
      {
        marke: '🐁',
        brief: {
          von: 'konrad',
          text: 'Die Fässer im Dorf brauchen neue Reifen. Ein Fass besteht aus vielen schmalen Brettern. Meine Eisenreifen halten sie fest zusammen. Sitzt ein Reifen locker, dann tropft der Saft heraus. Darum klopfe ich jeden Reifen sorgfältig fest. Klong, klong, klong, so klingt es bei mir den ganzen Tag.',
          frage: 'Welches Werkzeug hast du schon benutzt?',
          wahl: ['Ich habe mit einem Hammer genagelt.', 'Ich habe schon mit einer Säge gesägt.', 'Ich habe mit der Schere geschnitten.'],
          start: 'Ich habe schon mit',
          woerter: ['Hammer', 'Säge', 'Schere', 'Zange', 'Nagel', 'gearbeitet']
        },
        kapitel: {
          titel: 'Der Umzug',
          text: 'Ganz früh schleicht Till mit Opa Jakob in den Schuppen. Sie setzen sich auf zwei Eimer und warten. Die Kerne vor dem Kistchen sind fort! Da regt sich etwas am Rand der Presse. Die Mäusemutter klettert heraus. Im Maul trägt sie ein rosa Mäuschen. Flink huscht sie zum Kistchen und schlüpft durch das Loch. Gleich darauf kommt sie zurück. Sie holt das zweite Kind, dann das dritte und das vierte. Till zählt leise mit. Beim fünften bleibt sie im neuen Haus. Das alte Nest ist leer. Opa Jakob zwinkert Till zu. „Jetzt können wir pressen“, flüstert er.',
          frage: { q: 'Worauf setzen sich Till und Opa Jakob?', opts: ['auf zwei Eimer', 'auf eine Bank', 'auf einen Sack'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Maus', 'Nest', 'Presse', 'Traube'], satz: 'Die Maus zieht um.' }
      },
      {
        marke: '🧃',
        brief: {
          von: 'grete',
          text: 'Als Kind durfte ich die Trauben mit den Füßen stampfen. Wir wuschen uns die Füße und stiegen in den großen Bottich. Es quietschte und spritzte, und wir lachten laut. Danach waren unsere Beine blau bis zu den Knien. Das ging tagelang nicht ab. Es war der schönste Tag im Herbst.',
          frage: 'Was hast du schon einmal mit bloßen Füßen gespürt?',
          wahl: ['Ich habe warmen Sand gespürt.', 'Ich bin durch nasses Gras gelaufen.', 'Ich habe weiches Moos gespürt.'],
          start: 'Unter meinen Füßen war',
          woerter: ['Sand', 'Gras', 'Moos', 'Matsch', 'warm', 'weich']
        },
        kapitel: {
          titel: 'Der erste Becher',
          text: 'Hanne schrubbt den Korb der Presse mit heißem Wasser. Dann rollen sie die Presse gemeinsam auf den Hof. Die Trauben prasseln in den Korb. Till und Hanne stemmen sich gegen den langen Hebel. Die Spindel knarrt und senkt sich Stück um Stück. Unten tropft es erst, dann fließt ein roter Strahl in die Wanne. Jeder bekommt einen Becher voll. Der Saft schmeckt nach Sonne und nach Herbst. Eine Traube hat Till aufgehoben. Er legt sie vor das runde Loch im Kistchen. Am Abend ist sie fort. Im Kistchen raschelt es leise. Es klingt sehr zufrieden, findet {name}.',
          frage: { q: 'Was legt Till vor das Loch im Kistchen?', opts: ['ein Stück Käse', 'eine Traube', 'eine Nuss'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Pralle Trauben plumpsen prasselnd in die Presse.', 'Fünf flinke Mäuse flitzen flugs ins frische Nest.'] }
      }
    ]
  };

  /* ---- wk_he07: Pilze im Herbstwald ---- */
  P.wochen.wk_he07 = {
    serie: 'Opa Jakobs Pilzkarte',
    tage: [
      {
        marke: '📜',
        brief: {
          von: 'emil',
          text: 'Nach dem Regen riecht der Weg am Wald nach Moos. Am Wegrand stehen plötzlich kleine braune Pilze. Gestern war dort noch nichts. Pilze wachsen wohl über Nacht. Ich habe sie nur angeschaut und bin weitergegangen. Anfassen mag ich sie nicht, denn ich kenne sie nicht.',
          frage: 'Was hast du auf einem Spaziergang entdeckt?',
          wahl: ['Ich habe eine Schnecke entdeckt.', 'Ich habe einen schönen Stein gefunden.', 'Ich habe ein buntes Blatt entdeckt.'],
          start: 'Entdeckt habe ich',
          woerter: ['eine Schnecke', 'einen Stein', 'ein Blatt', 'eine Feder', 'einen Käfer', 'bunt']
        },
        kapitel: {
          titel: 'Die alte Karte',
          text: 'In der Nacht hat es geregnet. Opa Jakob reibt sein Knie. „Bei diesem Wetter wachsen die Pilze“, sagt er. Er kramt in seiner Werkzeugkiste und zieht ein gefaltetes Papier heraus. Es ist eine Karte, mit Bleistift gezeichnet. Till erkennt einen Weg, drei große Steine und eine krumme Kiefer. Daneben ist ein Kreuz gemalt. „Mein Steinpilzplatz“, sagt Opa Jakob. „Mit dem Knie komme ich dort nicht mehr hin.“ „Dann suche ich ihn für dich!“, ruft Till. „Aber nicht allein“, sagt Opa Jakob. „Frag Agathe. Sie kennt den Wald und jeden Pilz.“',
          frage: { q: 'Womit ist die Karte gezeichnet?', opts: ['mit Tinte', 'mit Bleistift', 'mit Kreide'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Im dichten Fichtendickicht nicken dicke Fichten tüchtig.', 'Spitze Pilze sprießen prächtig nach dem Platzregen.'] }
      },
      {
        marke: '🌲',
        brief: {
          von: 'ida',
          text: 'Heute färbe ich Wolle mit Walnussschalen. Die grünen Schalen machen ein warmes, tiefes Braun. Meine Finger sind auch schon braun geworden. Das macht mir nichts aus. Die Wolle sieht aus wie der Hut von einem Steinpilz. Daraus stricke ich mir eine Mütze für den Wald.',
          frage: 'Wovon hattest du schon einmal bunte Finger?',
          wahl: ['Ich hatte blaue Finger vom Malen.', 'Meine Finger waren rot von Beeren.', 'Ich hatte grüne Finger vom Gras.'],
          start: 'Meine Finger waren',
          woerter: ['blau', 'rot', 'grün', 'vom Malen', 'von Beeren', 'von Erde']
        },
        kapitel: {
          titel: 'Mit Agathe in den Wald',
          text: 'Kräuterfrau Agathe nimmt ihren Korb und ein kleines Messer. „Im Wald gilt eine Regel“, sagt sie. „Wir schauen nur mit den Augen. Anfassen darf einen Pilz nur, wer ihn gut kennt. Und gegessen wird erst, wenn ich jeden geprüft habe.“ Till nickt. Unter den Bäumen ist es still und grün. Das Moos federt unter den Schuhen. {name} läuft ein kleines Stück voraus. Till hält die Karte in der Hand. „Zuerst kommen die drei Steine“, sagt er. Da liegen sie schon am Weg. Sie sind rund und voller Moos, wie drei schlafende Schafe.',
          frage: { q: 'Was kommt auf der Karte zuerst?', opts: ['eine Brücke', 'ein Brunnen', 'die drei Steine'], ok: 2 }
        },
        spiel: { typ: 'schild', wer: 'agathe', anlass: 'Kräuterfrau Agathe braucht zwei Schilder für den Waldweg.', texte: ['Pilze nur anschauen', 'Bitte leise gehen'] }
      },
      {
        marke: '🍄',
        brief: {
          von: 'hanne',
          text: 'Meine Hühner lieben diese feuchten Tage. Im nassen Laub finden sie Würmer und Käfer. Die braune Henne Gundel scharrt am eifrigsten. Manchmal fliegt das Laub bis über den Zaun. Am Abend gehen alle von selbst in den Stall. Dort rücken sie auf der Stange eng zusammen.',
          frage: 'Wie würdest du ein Huhn nennen?',
          wahl: ['Mein Huhn würde Berta heißen.', 'Ich würde es Pünktchen nennen.', 'Mein Huhn bekommt den Namen Hilde.'],
          start: 'Mein Huhn heißt',
          woerter: ['Berta', 'Hilde', 'Pünktchen', 'Gundel', 'Henne', 'braun']
        },
        kapitel: {
          titel: 'Rote Hüte',
          text: 'Hinter den Steinen wird der Wald heller. Unter den Birken leuchtet es rot. Dort stehen Fliegenpilze im Kreis, rot mit weißen Tupfen. „Wie im Märchen!“, staunt Till und streckt die Hand aus. Dann zieht er sie schnell zurück. Agathe lächelt. „Gut so. Der Fliegenpilz ist giftig. Wir lassen ihn stehen und freuen uns an ihm.“ Eine Schnecke kriecht langsam über einen roten Hut. {name} schaut ihr lange zu. Till sucht auf der Karte. „Jetzt fehlt die krumme Kiefer“, sagt er. Sie gehen weiter. Aber eine krumme Kiefer ist nirgends zu sehen.',
          frage: { q: 'Unter welchen Bäumen stehen die Fliegenpilze?', opts: ['unter den Birken', 'unter den Eichen', 'unter den Linden'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'agathe', botschaft: 'NUR MIT DEN AUGEN' }
      },
      {
        marke: '🐌',
        brief: {
          von: 'jost',
          text: 'Der Efeu an meiner Gartenmauer blüht erst jetzt. Seine Blüten sind klein und grün. An warmen Mittagen summt die ganze Mauer. Dort holen meine Bienen ihr letztes Futter vor dem Winter. Ich stelle meinen Stuhl daneben und höre zu. Es klingt wie ein leises Lied.',
          frage: 'Welches Lied singst du gern?',
          wahl: ['Ich singe gern ein Herbstlied.', 'Am liebsten singe ich Laternenlieder.', 'Ich singe gern beim Spielen.'],
          start: 'Gern singe ich',
          woerter: ['Lieder', 'Herbstlied', 'Laterne', 'summen', 'laut', 'fröhlich']
        },
        kapitel: {
          titel: 'Die krumme Kiefer fehlt',
          text: 'Till dreht die Karte hin und her. Hier müsste die Kiefer stehen. Aber da ist nur ein breiter Baumstumpf. Moos wächst darauf, und kleine gelbe Pilze. Agathe streicht über das alte Holz. „Das war deine Kiefer“, sagt sie. „Ein Sturm hat sie wohl vor Jahren umgeworfen.“ Till lässt die Karte sinken. Von der Kiefer aus sollten es dreißig Schritte sein. Aber in welche Richtung? Das steht nicht auf der Karte. „Nun finden wir den Platz nie“, sagt er leise. {name} hört gar nicht zu. {name} schaut nach oben in eine Fichte und rührt sich nicht.',
          frage: { q: 'Was steht dort, wo die Kiefer sein müsste?', opts: ['eine Hütte', 'ein Baumstumpf', 'ein Zaun'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Pilz', 'Die Schnecke', 'Das Eichhörnchen', 'Kräuterfrau Agathe'],
          tut: ['träumt', 'wartet auf Regen', 'macht ein Nickerchen', 'findet einen Hut'],
          wo: ['im Moos', 'unter der Fichte', 'auf dem Baumstumpf', 'hinter den drei Steinen'] }
      },
      {
        marke: '🐿️',
        brief: {
          von: 'rosa',
          text: 'Ich habe aus Ton kleine Pilze geformt. Sie bekommen rote Hüte mit weißen Punkten. Dann stelle ich sie in das Moos in meinem Blumentopf. Nun sieht es dort aus wie ein winziger Wald. Eine Schnecke aus Ton soll auch noch dazu. Wer könnte dort wohl noch wohnen?',
          frage: 'Was würdest du gern aus Ton formen?',
          wahl: ['Ich würde einen Igel formen.', 'Ich möchte eine kleine Schale machen.', 'Ich würde eine Schnecke formen.'],
          start: 'Aus Ton forme ich',
          woerter: ['einen Igel', 'eine Schale', 'eine Schnecke', 'einen Pilz', 'einen Vogel', 'eine Tasse']
        },
        kapitel: {
          titel: 'Ein Pilz im Baum',
          text: 'Till folgt dem Blick von {name}. Oben in der Fichte steckt ein Pilz in einer Astgabel. Ein Stück weiter hängt noch einer. „Wer hängt denn Pilze in den Baum?“, fragt Till. Agathe lacht leise. „Das Eichhörnchen. Es trocknet sie für den Winter.“ Da huscht es schon den Stamm herunter, rotbraun und flink. Es verschwindet zwischen den jungen Fichten. Kurz darauf kommt es zurück. Im Maul trägt es einen neuen Pilz. „Es weiß, wo sie wachsen“, flüstert Till. Agathe nickt. „Kommt. Wir gehen ganz leise in seine Richtung.“',
          frage: { q: 'Wer hängt die Pilze in den Baum?', opts: ['der Specht', 'der Dachs', 'das Eichhörnchen'], ok: 2 }
        },
        spiel: { typ: 'theater', titel: 'Der Pilz am Morgen', rollen: ['Eichhörnchen', 'Schnecke'],
          zeilen: [[0, 'Guten Morgen, Schnecke! Sitzt du auf meinem Pilz?'], [1, 'Dein Pilz? Ich war zuerst hier.'],
            [0, 'Ich brauche ihn für meinen Wintervorrat.'], [1, 'Und ich brauche ihn zum Frühstück.'],
            [0, 'Dann teilen wir. Du bekommst den Rand.'], [1, 'Einverstanden. Der Rand schmeckt am besten.'],
            [0, 'Den Rest hänge ich hoch in den Baum.'], [1, 'Gut. So hoch klettere ich bestimmt nicht.']] }
      },
      {
        marke: '🔍',
        brief: {
          von: 'anselm',
          text: 'Heute früh lag dichter Nebel über dem Mühlbach. Mein Mühlrad habe ich nur gehört, nicht gesehen. Dann kam die Sonne und machte alles golden. An jedem Spinnennetz hingen tausend Tropfen. Ich bin eine Weile stehen geblieben. Das Mehl konnte heute ein wenig warten.',
          frage: 'Was hast du heute Schönes gesehen?',
          wahl: ['Ich habe einen bunten Baum gesehen.', 'Ich habe die Sonne aufgehen sehen.', 'Ich habe einen Vogel am Fenster gesehen.'],
          start: 'Heute sah ich',
          woerter: ['einen Baum', 'die Sonne', 'einen Vogel', 'Wolken', 'Blätter', 'schön']
        },
        kapitel: {
          titel: 'Der Steinpilzplatz',
          text: 'Hinter den jungen Fichten liegt eine kleine Mulde voller Moos. Und dort stehen sie. Dicke Steinpilze mit braunen Hüten, rund wie frische Brötchen. Till zählt neun Stück. Agathe kniet sich hin und prüft jeden Pilz genau. Sie schaut unter den Hut und auf den dicken Stiel. „Ja, das sind Steinpilze“, sagt sie. Sechs schneidet sie ab und legt sie in den Korb. „Drei bleiben stehen“, sagt sie. „Für das Eichhörnchen und für den Wald.“ Till holt einen Stift aus der Tasche. Er malt auf die Karte eine kleine Fichte und ein Eichhörnchen. Nun stimmt der Weg wieder.',
          frage: { q: 'Wie viele Steinpilze zählt Till?', opts: ['neun', 'vier', 'zwanzig'], ok: 0 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐿️', t: 'das Eichhörnchen' }, { e: '🐌', t: 'die Schnecke' }, { e: '🦊', t: 'der Fuchs' }, { e: '🦉', t: 'die Eule' }, { e: '👵', t: 'die Oma' }, { e: '🦔', t: 'der Igel' }],
          wo: [{ e: '🌲', t: 'im Wald' }, { e: '🌿', t: 'unter dem Farn' }, { e: '🏚️', t: 'in der Hütte' }, { e: '🌫️', t: 'im Nebel' }, { e: '🕳️', t: 'in der Höhle' }, { e: '🌉', t: 'auf der Brücke' }],
          ding: [{ e: '🍄', t: 'einen Pilz' }, { e: '🧺', t: 'einen Korb' }, { e: '📜', t: 'eine Karte' }, { e: '🥄', t: 'einen Löffel' }, { e: '🌰', t: 'eine Nuss' }, { e: '🏮', t: 'eine Laterne' }] }
      },
      {
        marke: '🍲',
        brief: {
          von: 'gesa',
          text: 'Heute backe ich Pilze, aber nicht aus dem Wald. Meine Pilze sind aus süßem Teig. Der Stiel ist hell, und der Hut wird mit Zimt braun. Ich setze sie auf das Blech, immer zwei nebeneinander. Im Ofen gehen sie auf wie echte Pilze nach dem Regen. Diese darf man alle essen.',
          frage: 'Was würdest du gern einmal backen?',
          wahl: ['Ich möchte einen Apfelkuchen backen.', 'Ich würde gern Brötchen backen.', 'Ich möchte bunte Kekse backen.'],
          start: 'Backen möchte ich',
          woerter: ['Kuchen', 'Brötchen', 'Kekse', 'Brot', 'Brezeln', 'süße']
        },
        kapitel: {
          titel: 'Suppe bei Oma Grete',
          text: 'In Oma Gretes Küche legt Agathe die Pilze auf den Tisch. Noch einmal schaut sie jeden einzeln an. „Alle gut“, sagt sie. Oma Grete schneidet Zwiebeln, Kartoffeln und die Pilze in den Topf. Bald zieht ein herrlicher Duft durch das Haus. Opa Jakob sitzt am Ofen und hat das Bein hochgelegt. Till gibt ihm die Karte mit der neuen Zeichnung. Opa Jakob schaut lange darauf. „Eine Fichte und ein Eichhörnchen“, sagt er und lacht. „Jetzt ist es unsere Karte.“ Dann wird die Suppe ausgeteilt. {name} ruht sich am warmen Ofen aus. Der erste Löffel schmeckt nach Wald.',
          frage: { q: 'Was kommt außer den Pilzen in den Topf?', opts: ['Äpfel und Nüsse', 'Zwiebeln und Kartoffeln', 'Nudeln und Käse'], ok: 1 }
        },
        spiel: { typ: 'diktat', woerter: ['Pilz', 'Wald', 'Karte', 'Suppe'], satz: 'Die Suppe schmeckt gut.' }
      }
    ]
  };
})(window.L = window.L || {});
