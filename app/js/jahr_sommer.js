/* Lieschen – jahr_sommer.js: der Sommer im Jahreskreis (Juni bis August).
 * Zwei Kartenblätter: „Der Seerosensee“ (see) und „Die Sommeralm“ (alm).
 * Zehn Orte, zwanzig Kapitel, Aufgaben aller Übungsformen mit place = Ort dieser Datei.
 * Feste und Epochen: Johanni (24. Juni), Sommersonnenwende, Heuernte, Ackerbau und Viehzucht,
 * Hausbau (Almhütte). Alle Texte sind eigene Texte. Silbengrenzen mit „|“, wo die Regel irrt.
 * Emoji nur bis Unicode 12. Die Datei hängt nur an (push), sie überschreibt nichts.
 */

/* ---------- Etappe 1: Blätter, Orte, Geschichte ---------- */
(function (L) {
  'use strict';
  var C = L.content;

  C.sheets.push(
    { id: 'see', name: 'Der Seerosensee', book: 'Wo die Seerosen blühen', season: 'sommer', first: true, color: '#6f8f8c' },
    { id: 'alm', name: 'Die Sommeralm', book: 'Heu, Käse und Bergkristall', season: 'sommer', after: 'see', color: '#8f9461' }
  );

  C.places.push(
    /* ----- Der Seerosensee ----- */
    {
      id: 'so_seerosen', sheet: 'see', name: 'Seerosenbucht', acc: 'die Seerosenbucht', to: 'zur Seerosenbucht', dat: 'der Seerosenbucht',
      unlock: 0, color: '#7c9a8e', mix: { bild: 3, reim: 2, legen: 2 },
      intro: 'In der stillen Bucht liegen die Seerosen auf dem Wasser wie weiße Sterne. Ein Frosch sitzt auf einem Blatt und schaut dich an. Lies genau, dann siehst du die Bilder im Kopf.',
      outdoor: [
        'Such draußen eine Pfütze, einen Teich oder einen Brunnen. Schau hinein: Was spiegelt sich im Wasser?',
        'Leg dich ins Gras und schau in den Himmel. Welche Bilder malen die Wolken?',
        'Such eine Blüte, die sich am Abend schließt. Schau morgens noch einmal nach.',
        'Wirf ein Steinchen in ein Wasser und zähl die Ringe, bis sie verschwinden.'
      ],
      hands: [
        'Falte aus einem Blatt Papier ein kleines Schiff und lass es auf einer Wasserschale schwimmen.',
        'Leg aus Blütenblättern eine Seerose auf einen Teller.',
        'Mal mit Wasserfarben einen See: zuerst nass in nass das Blau, dann die grünen Blätter.'
      ]
    },
    {
      id: 'so_steg', sheet: 'see', name: 'Fischersteg', acc: 'den Fischersteg', to: 'zum Fischersteg', dat: 'dem Fischersteg',
      unlock: 2, color: '#8a7a5c', mix: { praep: 3, anlaut: 2, puzzle: 2 },
      intro: 'Am alten Holzsteg schaukelt der Kahn des Fischers. Die Netze hängen zum Trocknen in der Sonne. Hier ist alles an seinem Platz: auf dem Steg, unter dem Steg, neben dem Kahn.',
      outdoor: [
        'Such draußen etwas, das auf etwas anderem liegt, und etwas, das darunter liegt.',
        'Geh über eine Brücke oder einen Steg. Wie klingen deine Schritte auf dem Holz?',
        'Steh mit einem Erwachsenen ganz still an einem Wasser. Siehst du einen Fisch, einen Käfer oder eine Mücke?',
        'Versteck einen Stein und beschreib, wo er liegt: hinter, unter oder neben etwas.'
      ],
      hands: [
        'Knote aus einer Schnur drei feste Knoten, so wie der Fischer sein Netz knüpft.',
        'Bau aus Rinde oder einem Korken ein kleines Boot mit einem Segel aus einem Blatt.',
        'Leg mit Stöckchen einen Steg auf den Boden und stell einen Stein darauf, darunter und daneben.'
      ]
    },
    {
      id: 'so_schilf', sheet: 'see', name: 'Libellenschilf', acc: 'das Libellenschilf', to: 'ins Libellenschilf', dat: 'dem Libellenschilf',
      unlock: 4, color: '#9aa36a', mix: { wortbild: 3, silben: 2, wer: 2 },
      intro: 'Im hohen Schilf raschelt der Wind. Blaue Libellen schwirren hin und her, schnell wie ein Blick. Wer genau hinschaut, sieht jedes Flügelchen und jeden Buchstaben.',
      outdoor: [
        'Such einen hohen Grashalm und streich mit dem Finger von unten nach oben daran entlang.',
        'Wenn du eine Libelle siehst: Wie viele Flügel hat sie? Schau ganz still.',
        'Hör dem Wind im Gras oder in den Blättern zu. Klingt er wie ein Flüstern?',
        'Such ein Spinnennetz am Morgen. Glitzern Tautropfen darin?'
      ],
      hands: [
        'Klemm einen breiten Grashalm zwischen deine Daumen und blas darauf. Pfeift er?',
        'Flicht drei lange Gräser zu einem kleinen Zopf.',
        'Mal eine Libelle: ein langer, dünner Körper und vier zarte Flügel.'
      ]
    },
    {
      id: 'so_bad', sheet: 'see', name: 'Badestelle', acc: 'die Badestelle', to: 'zur Badestelle', dat: 'der Badestelle',
      unlock: 6, color: '#c2a46e', mix: { schlange: 3, luecke: 2, tu: 2 },
      intro: 'An der Badestelle ist der Sand warm unter den Füßen. Die Kinder spritzen und lachen, und kleine Wellen rollen ans Ufer. Hier sind sogar die Wörter ins Wasser gerutscht.',
      outdoor: [
        'Lauf barfuß über Gras, über Sand und über Steine. Wie fühlt sich jedes an?',
        'Such am Ufer oder auf dem Weg einen ganz glatten, runden Stein.',
        'Spritz mit der Hand Wasser in die Sonne. Siehst du kleine Regenbogenfarben?',
        'Leg dich in den Schatten eines Baumes. Wie fühlt sich der Schatten an, wie die Sonne?'
      ],
      hands: [
        'Bau aus nassem Sand eine kleine Burg mit einem Graben.',
        'Leg aus Kieselsteinen eine Schnecke oder eine Sonne.',
        'Füll eine Schale mit Wasser und lass Blätter, Rinde und Steinchen darin schwimmen. Was geht unter?'
      ]
    },
    {
      id: 'so_johanni', sheet: 'see', name: 'Feuer am Ufer', acc: 'das Feuer am Ufer', to: 'zum Feuer am Ufer', dat: 'dem Feuer am Ufer',
      unlock: 8, color: '#b06a4a', mix: { vers: 3, echo: 2, brief: 2 }, fest: 'Johanni',
      intro: 'Zu Johanni, wenn die Tage am längsten sind, brennt am Ufer das Johannifeuer. Die Menschen tragen Blumenkränze und singen. Später funkeln die Sterne über dem See, und kleine Lichter tanzen im Gras.',
      outdoor: [
        'Bleib am Abend einmal lange auf und schau, wann es dunkel wird. Im Sommer dauert es lange.',
        'Such am Abend am Waldrand oder im Garten nach Glühwürmchen. Nur anschauen!',
        'Schau in den Sternenhimmel. Findest du einen besonders hellen Stern?',
        'Pflück auf einer Wiese sieben verschiedene Blumen für einen Kranz.'
      ],
      hands: [
        'Binde aus Gras und Wiesenblumen einen kleinen Kranz.',
        'Stell Blumen und Zweige in ein Glas Wasser, wie einen Johannistisch.',
        'Mal ein Feuer mit Wachsmalblöckchen: unten rot, dann orange, oben gelb.'
      ]
    },

    /* ----- Die Sommeralm ----- */
    {
      id: 'so_heuwiese', sheet: 'alm', name: 'Heuwiese', acc: 'die Heuwiese', to: 'zur Heuwiese', dat: 'der Heuwiese',
      unlock: 0, color: '#b9a45a', mix: { sortier: 3, kompo: 2, folge: 2 },
      intro: 'Auf der Bergwiese wird Heu gemacht. Erst wird gemäht, dann gewendet, dann gerecht. Es duftet süß nach Sonne und Gras. Alles hat seinen Platz und seine Reihenfolge.',
      outdoor: [
        'Riech an frisch gemähtem Gras und später an trockenem Heu. Riecht es gleich?',
        'Such auf einer Wiese drei Pflanzen, die blühen, und drei, die nur grün sind.',
        'Lauf mit großen Schritten eine Wiese entlang, als ob du mit einer Sense mähst.',
        'Leg dich auf eine Wiese und hör zu. Zirpen dort Grillen oder Heuschrecken?'
      ],
      hands: [
        'Sammle trockenes Gras und binde es mit einem Halm zu einem kleinen Heubündel.',
        'Leg aus Heu oder Stroh ein Nest auf den Boden.',
        'Flicht aus Grashalmen oder Bast einen Ring für deinen Finger.'
      ]
    },
    {
      id: 'so_huette', sheet: 'alm', name: 'Almhütte', acc: 'die Almhütte', to: 'zur Almhütte', dat: 'der Almhütte',
      unlock: 2, color: '#8b6a4e', mix: { rezept: 3, wfrage: 2, genau: 2 },
      intro: 'Die Almhütte ist aus dicken Holzbalken gebaut, und auf dem Dach liegen Schindeln und schwere Steine. Drinnen rührt die Sennerin im großen Kessel. Aus Milch wird Käse, langsam und mit Geduld.',
      outdoor: [
        'Such draußen ein Haus, eine Hütte oder einen Schuppen aus Holz. Wie sind die Bretter gelegt?',
        'Such einen Stein, der so schwer ist, dass du ihn gerade noch heben kannst.',
        'Riech an einem Holzstapel. Wonach duftet das Holz?',
        'Wenn du Kühe siehst: Hörst du ihre Glocken? Klingt jede gleich?'
      ],
      hands: [
        'Bau aus Stöckchen eine kleine Hütte und deck das Dach mit Rinde oder Blättern.',
        'Schüttle Sahne in einem gut verschlossenen Glas, bis Butter daraus wird. Das dauert!',
        'Leg flache Steinchen wie Dachschindeln übereinander, jedes ein Stück über das nächste.'
      ]
    },
    {
      id: 'so_kraeuter', sheet: 'alm', name: 'Kräuterhang', acc: 'den Kräuterhang', to: 'zum Kräuterhang', dat: 'dem Kräuterhang',
      unlock: 4, color: '#7d8f5a', mix: { paare: 3, ieei: 3, blitz: 2 },
      intro: 'Am sonnigen Hang wachsen Thymian, Arnika und Frauenmantel. Die Bienen summen von Blüte zu Blüte. Hier findet zusammen, was zusammengehört.',
      outdoor: [
        'Reib ein Blatt Minze, Thymian oder Salbei zwischen den Fingern und riech daran.',
        'Such am Morgen ein Blatt mit einem Tautropfen in der Mitte.',
        'Such zwei Pflanzen, die ganz gleich aussehen, und zwei, die ganz verschieden sind.',
        'Folge einer Hummel mit den Augen. Zu welcher Blüte fliegt sie?'
      ],
      hands: [
        'Binde ein kleines Kräutersträußchen und häng es kopfüber zum Trocknen auf.',
        'Leg gepflückte Blüten zwischen zwei Blätter Papier in ein dickes Buch.',
        'Gieß mit einem Erwachsenen einen Kräutertee auf und riech am Dampf.'
      ]
    },
    {
      id: 'so_kirsche', sheet: 'alm', name: 'Beim Kirschbaum', acc: 'den Kirschbaum', to: 'zum Kirschbaum', dat: 'dem Kirschbaum',
      unlock: 6, color: '#a8505a', mix: { malen: 3, rf: 2, treppe: 2 },
      intro: 'Neben der Hütte steht ein alter Kirschbaum. Seine Kirschen leuchten rot zwischen den Blättern. Die Stare kommen auch zum Naschen. Lies genau, dann malst du richtig.',
      outdoor: [
        'Such einen Baum mit Früchten. Sind sie schon reif oder noch grün?',
        'Kletter mit einem Erwachsenen auf einen niedrigen Ast und schau dich um.',
        'Such draußen drei Dinge, die rot sind.',
        'Setz dich unter einen Baum und schau durch die Blätter in die Sonne.'
      ],
      hands: [
        'Häng dir zwei Kirschen mit Stiel als Ohrringe über die Ohren.',
        'Leg die Kirschkerne in die Sonne zum Trocknen. Später kann man ein Kissen damit füllen.',
        'Mal mit Rote-Bete-Saft oder Kirschsaft auf Papier. Wie leuchtet die Farbe?'
      ]
    },
    {
      id: 'so_gipfel', sheet: 'alm', name: 'Gipfelweg', acc: 'den Gipfelweg', to: 'auf den Gipfelweg', dat: 'dem Gipfelweg',
      unlock: 8, color: '#7a7f8e', mix: { raetsel: 3, bild: 3, spur: 1 },
      intro: 'Über der Alm führt ein schmaler Weg hinauf zum Gipfel. Zwischen den Felsen glitzert ein Bergkristall. Von oben sieht man weit, bis hinunter zum See. Manchmal grollt hier oben ein Gewitter.',
      outdoor: [
        'Steig auf einen Hügel, eine Treppe oder einen Baumstumpf. Was siehst du von oben?',
        'Such einen Stein, der in der Sonne glitzert.',
        'Zähl bei einem Gewitter, sicher im Haus, vom Blitz bis zum Donner. Je länger es dauert, desto weiter ist es weg.',
        'Lauf die Form von heute draußen nach, groß und langsam, wie ein Bergpfad.'
      ],
      hands: [
        'Bau aus Steinen ein kleines Steinmännchen, einen Stein auf den anderen.',
        'Halte einen Kristall oder ein Glas ins Sonnenlicht. Malt es Farben an die Wand?',
        'Forme aus Knete einen Berg mit einem Weg, der in Kurven hinaufführt.'
      ]
    }
  );

  /* ---------- Die Geschichte: ein Sommer am See und auf der Alm ---------- */
  // need: so viele Stempel auf diesem Blatt braucht es für das Kapitel
  C.story.push(
    { id: 'so0', sheet: 'see', title: 'Der Weg zum See', need: 0, text: 'Es ist Juni, und die Tage sind lang. Hinter dem Dorf führt ein Weg durch das hohe Gras. Mohn und Kornblumen nicken am Rand. {name} geht barfuß, und die Erde ist warm. Grillen zirpen, und ein Schmetterling tanzt vorneweg. Der Wind riecht nach Heu und nach Wasser. Da glitzert etwas zwischen den Bäumen. Ein See! Er liegt ganz still da, wie ein Spiegel. Der Himmel und die Wolken schauen hinein. „Willkommen im Sommer“, sagt eine Libelle und schwirrt davon.' },
    { id: 'so1', sheet: 'see', title: 'Die Seerosen', need: 1, text: 'In einer Bucht schwimmen große, runde Blätter auf dem Wasser. Dazwischen blühen die Seerosen, weiß und zart. Am Morgen öffnen sie sich langsam, Blatt für Blatt. Am Abend schließen sie sich wieder und schlafen. Ein grüner Frosch sitzt auf einem Blatt. Er bläst die Backen auf und quakt. Unter den Blättern schwimmen kleine Fische. Ihre Schuppen blitzen silbern auf. {name} setzt sich ans Ufer und schaut lange zu. Das Wasser glänzt, und die Zeit wird ganz langsam.' },
    { id: 'so2', sheet: 'see', title: 'Der Fischer im Kahn', need: 2, text: 'Am Steg liegt ein alter Kahn aus Holz. Der Fischer hat graue Haare und braune Hände. Jeden Morgen fährt er hinaus, wenn noch Nebel über dem See liegt. „Steig ein“, sagt er. {name} setzt sich vorn in den Kahn. Das Ruder taucht ein, leise und gleichmäßig. Auf dem Wasser ist es ganz still. Nur ein Haubentaucher taucht unter und kommt weit weg wieder hoch. Draußen holt der Fischer das Netz ein. Drei silberne Fische zappeln darin. Einen kleinen lässt er wieder schwimmen.' },
    { id: 'so3', sheet: 'see', title: 'Im Schilf', need: 3, text: 'Am Ufer wächst das Schilf, höher als ein Mensch. Wenn der Wind kommt, rauscht und flüstert es. Zwischen den Halmen schwirren Libellen. Eine ist blau wie der Himmel, eine grün wie ein Blatt. Ihre Flügel glitzern in der Sonne. Sie stehen in der Luft, ganz still, und sausen dann blitzschnell davon. Ganz tief im Schilf hat ein Teichhuhn sein Nest. {name} bleibt still stehen und hält den Atem an. Eine Libelle landet auf der Hand. Nur für einen Augenblick.' },
    { id: 'so4', sheet: 'see', title: 'An der Badestelle', need: 4, text: 'Mittags ist es heiß. An der Badestelle ist der Sand warm und weich. Kinder spritzen und lachen. {name} geht vorsichtig ins Wasser. Erst die Zehen, dann die Knie, dann der Bauch. Huh, ist das kühl! Dann schwimmt {name} ein Stück, ganz nah am Ufer. Die Frau vom Uferhaus sitzt im Sand und passt auf. Kleine Wellen glucksen am Ufer. Ein Entenküken paddelt vorbei und schaut neugierig herüber. Danach liegt {name} im Schatten unter einer Weide. Die Haut riecht nach See und nach Sonne.' },
    { id: 'so5', sheet: 'see', title: 'Kränze binden', need: 5, text: 'Bald ist Johanni. Die Tage sind jetzt am längsten. Auf der Wiese pflücken alle Blumen: Margeriten, Klee, Glockenblumen und Johanniskraut. Die Mädchen und Jungen sitzen im Kreis und binden Kränze. Halm um Halm, Blüte um Blüte. Manche Kränze sind groß und bunt, manche sind klein und fein. Die Bienen summen um die Blüten herum. {name} bekommt einen Kranz aus Gänseblümchen. Er ist ein bisschen schief, aber er duftet. „Jetzt bist du ein Sommerkind“, sagt eine alte Frau und lächelt.' },
    { id: 'so6', sheet: 'see', title: 'Das Johannifeuer', need: 6, text: 'Am Abend ist es noch lange hell. Am Ufer haben alle Holz gesammelt. Nun brennt das Johannifeuer. Die Flammen tanzen, und die Funken steigen in den Himmel. Alle fassen sich an den Händen und singen ein Lied vom Sommer. Später springen die Großen über das kleine Feuer. Das Holz knackt und knistert. Die Gesichter leuchten rot im Feuerschein. Hinter dem See geht die Sonne erst ganz spät unter. {name} wirft einen trockenen Kranz in die Glut. Für einen guten Sommer, denkt {name}.' },
    { id: 'so7', sheet: 'see', title: 'Die Sternennacht', need: 7, text: 'Das Feuer ist nur noch Glut. Es ist ganz still geworden. Über dem See funkeln tausend Sterne, und im Wasser funkeln sie noch einmal. Da leuchtet etwas im Gras. Ein kleines grünes Licht, dann noch eins und noch eins. Glühwürmchen! Sie schweben wie winzige Laternen durch die Nacht. Eins setzt sich auf den Kranz und leuchtet dort weiter. Die Frösche singen leise am Ufer. {name} liegt im Gras und schaut. So eine Nacht vergisst man nicht.' },
    { id: 'so8', sheet: 'see', title: 'Nebel am Morgen', need: 8, text: 'Früh am Morgen liegt weißer Nebel über dem See. Man sieht das andere Ufer nicht. Ein Reiher steht im flachen Wasser, ganz grau und ganz still. Dann kommt die Sonne über den Berg. Der Nebel wird golden und zieht langsam fort. Tautropfen glitzern im Schilf wie kleine Perlen. Eine Ente gleitet über das Wasser und zieht eine lange Spur. Der Fischer winkt vom Steg. „Schau nach oben“, sagt er und zeigt auf die Berge. „Dort oben ist die Alm. Da wirst du erwartet.“' },
    { id: 'so9', sheet: 'see', title: 'Ein Brief von oben', need: 9, text: 'Am Steg wartet ein Brief. Er ist mit einem Grashalm zugebunden. {name} macht ihn auf und liest: „Liebes Sommerkind, auf der Alm wird bald Heu gemacht. Wir brauchen viele Hände. Komm herauf, wir haben Milch, Käse und einen Platz im Heu für dich. Die Sennerin.“ Der Brief duftet nach Heu und nach Kräutern. Unten hat jemand eine kleine Kuh gemalt. {name} sagt dem See auf Wiedersehen. Die Seerosen schließen sich. Morgen geht es hinauf in die Berge.' },
    { id: 'so10', sheet: 'alm', title: 'Der Weg hinauf', need: 0, text: 'Der Weg zur Alm ist steil und steinig. Er führt durch einen Wald aus Fichten und Lärchen. Ein Bach springt über die Steine. Immer höher steigt {name}, Schritt für Schritt. Manchmal bleibt {name} stehen und trinkt aus der hohlen Hand. Das Wasser ist kalt und klar. Dann hört der Wald auf. Oben liegt eine weite grüne Wiese. Glocken läuten, und in der Mitte steht eine kleine Hütte aus Holz. Ganz tief unten glänzt der See, so klein wie ein Taschentuch.' },
    { id: 'so11', sheet: 'alm', title: 'Die Kühe und der Senner', need: 1, text: 'Auf der Alm grasen die Kühe. Jede trägt eine Glocke am Hals. Wenn sie gehen, klingt es: bim, bam, bim. Der Senner kennt jede Kuh beim Namen. Er streichelt ihnen über die Stirn. Abends treibt er sie in den Stall und melkt sie. Die Milch schäumt warm im Eimer. Die Kälbchen springen übermütig über die Wiese. Ihre Beine sind noch lang und wackelig. {name} darf eine Kuh am Hals kraulen. Sie schnaubt leise und schaut mit großen, sanften Augen.' },
    { id: 'so12', sheet: 'alm', title: 'Heu machen', need: 2, text: 'Am Morgen ist das Gras noch nass vom Tau. Der Senner mäht mit der Sense, gleichmäßig wie ein Tanz. Das Gras fällt in langen Reihen. Dann scheint die Sonne darauf, den ganzen Tag. Am Nachmittag wenden alle das Gras mit Rechen und Gabeln. Grillen springen aus dem Gras, und ein Bussard kreist über der Wiese. {name} hilft mit. Am nächsten Tag ist es trocken und raschelt. Jetzt ist es Heu. Es duftet so süß, dass man es fast essen möchte.' },
    { id: 'so13', sheet: 'alm', title: 'Die Heuernte', need: 3, text: 'Hinter dem Berg wachsen dunkle Wolken. „Schnell, das Heu muss rein!“, ruft die Sennerin. Alle rechen und laden. Das Heu kommt auf einen hohen Wagen. {name} sitzt ganz oben drauf und hält sich fest. Der Wind wird stärker und zerrt an den Haaren. Von oben kann {name} bis zum See sehen. Langsam rollt der Wagen zur Scheune. Gerade als die letzte Gabel voll Heu drinnen ist, fallen die ersten dicken Tropfen. Alle lachen, müde und froh.' },
    { id: 'so14', sheet: 'alm', title: 'Das Dach der Hütte', need: 4, text: 'Der Sturm hat ein paar Schindeln vom Dach geweht. Der Senner holt die Leiter. Schindeln sind dünne Brettchen aus Holz. Sie liegen übereinander wie die Schuppen eines Fisches. So läuft der Regen ab. Auf das Dach legt der Senner schwere Steine, damit der Wind nichts mehr wegträgt. Die Hütte ist schon sehr alt. Ihre Balken sind dunkel vom Rauch und von der Sonne. {name} reicht ihm die Schindeln hinauf. Am Abend ist das Dach wieder dicht.' },
    { id: 'so15', sheet: 'alm', title: 'In der Käserei', need: 5, text: 'In der Hütte hängt ein großer Kupferkessel über dem Feuer. Darin ist die Milch vom Morgen. Die Sennerin macht sie warm und rührt. Dann wird die Milch dick, und es entsteht der Bruch. Es riecht warm und ein bisschen säuerlich. {name} darf mit dem großen Holzlöffel rühren, ganz langsam im Kreis. Dann hebt die Sennerin den Käse mit einem Tuch aus dem Kessel. Er kommt in eine runde Form aus Holz. „Jetzt braucht er Zeit“, sagt sie. „Viele Wochen im kühlen Keller.“' },
    { id: 'so16', sheet: 'alm', title: 'Am Kräuterhang', need: 6, text: 'Hinter der Hütte ist ein sonniger Hang. Dort wachsen viele Kräuter. Die Sennerin zeigt {name} den Thymian, der so würzig duftet. Sie zeigt die gelbe Arnika und den Frauenmantel mit seinen runden Blättern. In der Mitte jedes Blattes glitzert ein Tropfen. „Das ist ein Geschenk der Nacht“, sagt sie. Es summt und brummt, und überall fliegen Schmetterlinge. Sie pflücken nur ein wenig Thymian und Frauenmantel. Die Arnika bleibt stehen, und das meiste lassen sie für die Bienen. Am Abend hängen die Kräuter in kleinen Bündeln unter dem Dach.' },
    { id: 'so17', sheet: 'alm', title: 'Der Kirschbaum', need: 7, text: 'Neben der Hütte steht ein alter Kirschbaum. Er ist krumm und knorrig, aber jetzt hängt er voller Kirschen. Sie sind dunkelrot und glänzen. Die Stare haben es auch gemerkt und schimpfen von oben. Die Zweige wiegen sich im Wind, und die Blätter rascheln. Die Sennerin will aus den Kirschen Marmelade kochen. {name} steigt auf die unterste Sprosse der Leiter. Eine Kirsche in den Mund, eine in den Korb. Aus den Kernen spuckt {name} eine lange Reihe ins Gras.' },
    { id: 'so18', sheet: 'alm', title: 'Das Gewitter', need: 8, text: 'In der Nacht wird es plötzlich hell. Ein Blitz zuckt über den Himmel. Dann rollt der Donner, laut und lang, von Berg zu Berg. Regen trommelt auf das Dach. {name} liegt im Heu und zählt: eins, zwei, drei, vier. Dann donnert es wieder. Der Senner schaut aus dem Fenster. Die Kühe hat er schon am Abend in den Stall geholt. Das Gewitter zieht weiter. In der Hütte ist es trocken und warm. Am Morgen riecht die ganze Alm frisch gewaschen.' },
    { id: 'so19', sheet: 'alm', title: 'Der Bergkristall', need: 9, text: 'Am letzten Tag steigt {name} mit dem Senner zum Gipfel. Der Weg ist schmal, die Luft ist klar. Zwischen zwei Felsen glitzert etwas. Ein Bergkristall, klar wie Wasser und hart wie Stein. „Den hat der Berg viele tausend Jahre gemacht“, sagt der Senner. Der Kristall ist sechseckig und hat eine feine Spitze. {name} hält ihn ins Licht, und er funkelt in allen Farben. Von oben sieht {name} alles: die Alm, den Wald und ganz unten den See. Der Sommer liegt im Tal wie ein Schatz.' }
  );
})(window.L = window.L || {});

/* ---------- Etappe 2: Seerosenbucht und Fischersteg ---------- */
(function (L) {
  'use strict';
  var C = L.content;
  function add(typ, place, list) {
    C[typ] = C[typ] || [];
    list.forEach(function (x) { x.place = place; C[typ].push(x); });
  }

  /* ----- Seerosenbucht: Welches Bild passt? ----- */
  add('bild', 'so_seerosen', [
    { id: 'sobild1', lvl: 1, s: 'Ein Frosch hockt auf dem Blatt.', opts: ['🐸🍃', '🐟🍃', '🐸🌳'], ok: 0 },
    { id: 'sobild2', lvl: 1, s: 'Die Ente ist im Wasser.', opts: ['🐔💧', '🦆💧', '🦆🌳'], ok: 1 },
    { id: 'sobild3', lvl: 1, s: 'Die Sonne scheint auf den See.', opts: ['🌙🌊', '☀️🌲', '☀️🌊'], ok: 2 },
    { id: 'sobild4', lvl: 1, s: 'Der Fisch springt.', opts: ['🐟💦', '🐸💦', '🐟🌸'], ok: 0 },
    { id: 'sobild5', lvl: 1, s: 'Eine Wolke ist am Himmel.', opts: ['☀️', '☁️', '🌈'], ok: 1 },
    { id: 'sobild6', lvl: 1, s: 'Der Mond ist über dem See.', opts: ['🌙🌲', '☀️🌊', '🌙🌊'], ok: 2 },
    { id: 'sobild7', lvl: 1, s: 'Ein Schwan ist im Wasser.', opts: ['🦢💧', '🦆💧', '🦢🌾'], ok: 0 },
    { id: 'sobild8', lvl: 1, s: 'Die Biene sitzt auf der Blüte.', opts: ['🐞🌸', '🐝🌸', '🐝🍄'], ok: 1 },
    { id: 'sobild9', lvl: 2, s: 'Die Seerose öffnet sich am Morgen.', opts: ['🌙🌸', '🌅🍂', '🌅🌸'], ok: 2 },
    { id: 'sobild10', lvl: 2, s: 'Der Frosch fängt eine Mücke.', opts: ['🐸🦟', '🐸🍎', '🐌🦟'], ok: 0 },
    { id: 'sobild11', lvl: 2, s: 'Zwei Enten schwimmen über den See.', opts: ['🦆', '🦆🦆', '🐟🐟'], ok: 1 },
    { id: 'sobild12', lvl: 2, s: 'Der Regen tropft auf das Wasser.', opts: ['☀️💧', '🌧️🌳', '🌧️💧'], ok: 2 },
    { id: 'sobild13', lvl: 2, s: 'Ein Fisch schwimmt unter dem Blatt.', opts: ['🍃🐟', '🍃🐸', '🌳🐟'], ok: 0 },
    { id: 'sobild14', lvl: 2, s: 'Der Schmetterling sitzt auf dem Schilf.', opts: ['🐝🌾', '🦋🌾', '🦋🍎'], ok: 1 },
    { id: 'sobild15', lvl: 2, s: 'Über dem See steht ein Regenbogen.', opts: ['☀️🌊', '🌈🏠', '🌈🌊'], ok: 2 },
    { id: 'sobild16', lvl: 2, s: 'Das Kind sitzt am Ufer und angelt.', opts: ['🧒🎣', '🧒⚽', '🐻🎣'], ok: 0 },
    { id: 'sobild17', lvl: 3, s: 'Die Sonne geht unter, und der See leuchtet rot.', opts: ['🌙⭐', '🌅🌊', '🌞🏔️'], ok: 1 },
    { id: 'sobild18', lvl: 3, s: 'Der Frosch sitzt nicht auf dem Blatt, sondern im Gras.', opts: ['🐸🍃', '🐟🌱', '🐸🌱'], ok: 2 },
    { id: 'sobild19', lvl: 3, s: 'Nach dem Regen kommt die Sonne heraus, und ein Regenbogen steht am Himmel.', opts: ['☀️🌈', '🌧️☁️', '🌙⭐'], ok: 0 },
    { id: 'sobild20', lvl: 3, s: 'Die Seerose blüht, aber die Biene ist noch nicht da.', opts: ['🌸🐝', '🌸', '🐝'], ok: 1 },
    { id: 'sobild21', lvl: 3, s: 'Erst kommt der Regen, dann der Regenbogen.', opts: ['🌈➡️🌧️', '☀️➡️🌧️', '🌧️➡️🌈'], ok: 2 },
    { id: 'sobild22', lvl: 3, s: 'In der Nacht schlafen die Seerosen, und der Mond schaut zu.', opts: ['🌙🌸', '☀️🌸', '🌙🍎'], ok: 0 }
  ]);

  /* ----- Seerosenbucht: Was reimt sich nicht? ----- */
  add('reim', 'so_seerosen', [
    { id: 'soreim1', lvl: 1, words: ['See', 'Klee', 'Tee', 'Ast'], odd: 3, rime: 'ee' },
    { id: 'soreim2', lvl: 1, words: ['Teich', 'Ente', 'weich', 'Deich'], odd: 1, rime: 'eich' },
    { id: 'soreim3', lvl: 1, words: ['Schwan', 'Plan', 'Huhn', 'Kran'], odd: 2, rime: 'an' },
    { id: 'soreim4', lvl: 1, words: ['Stein', 'Licht', 'Sicht', 'dicht'], odd: 0, rime: 'icht' },
    { id: 'soreim5', lvl: 1, words: ['Bad', 'Rad', 'Hut', 'Pfad'], odd: 2, rime: 'ad' },
    { id: 'soreim6', lvl: 1, words: ['Fluss', 'Nuss', 'muss', 'See'], odd: 3, rime: 'uss' },
    { id: 'soreim7', lvl: 1, words: ['Mond', 'Stern', 'gern', 'fern'], odd: 0, rime: 'ern' },
    { id: 'soreim8', lvl: 2, words: ['baden', 'Fisch', 'laden', 'Faden'], odd: 1, rime: 'aden' },
    { id: 'soreim9', lvl: 2, words: ['Feuer', 'teuer', 'Funken', 'neuer'], odd: 2, rime: 'euer' },
    { id: 'soreim10', lvl: 2, words: ['Wiesen', 'niesen', 'Riesen', 'Rosen'], odd: 3, rime: 'iesen' },
    { id: 'soreim11', lvl: 2, words: ['Frösche', 'Fische', 'Tische', 'frische'], odd: 0, rime: 'ische' },
    { id: 'soreim12', lvl: 2, words: ['lachen', 'machen', 'singen', 'Sachen'], odd: 2, rime: 'achen' },
    { id: 'soreim13', lvl: 2, words: ['Schatten', 'Sonne', 'Matten', 'Latten'], odd: 1, rime: 'atten' },
    { id: 'soreim14', lvl: 2, words: ['Libelle', 'Quelle', 'Welle', 'Frosch'], odd: 3, rime: 'elle' },
    { id: 'soreim15', lvl: 3, words: ['Fischerboot', 'Abendrot', 'Morgenrot', 'Angelhaken'], odd: 3, rime: 'ot' },
    { id: 'soreim16', lvl: 3, words: ['Sonnenschein', 'Seerose', 'Kieselstein', 'Mondenschein'], odd: 1, rime: 'ein' },
    { id: 'soreim17', lvl: 3, words: ['Gewitter', 'Sommerregen', 'Segen', 'entgegen'], odd: 0, rime: 'egen' },
    { id: 'soreim18', lvl: 3, words: ['flimmern', 'schimmern', 'funkeln', 'Zimmern'], odd: 2, rime: 'immern' },
    { id: 'soreim19', lvl: 3, words: ['tauchen', 'hauchen', 'brauchen', 'schwimmen'], odd: 3, rime: 'auchen' },
    { id: 'soreim20', lvl: 3, words: ['Sternschnuppe', 'Wolke', 'Suppe', 'Puppe'], odd: 1, rime: 'uppe' },
    { id: 'soreim21', lvl: 3, words: ['Morgentau', 'himmelblau', 'Abendrot', 'genau'], odd: 2, rime: 'au' }
  ]);

  /* ----- Seerosenbucht: Wörter legen ----- */
  add('legen', 'so_seerosen', [
    { id: 'solegen1', lvl: 1, w: 'See', e: '🌊' },
    { id: 'solegen2', lvl: 1, w: 'Kahn', e: '🛶' },
    { id: 'solegen3', lvl: 1, w: 'Sand', e: '🏖️' },
    { id: 'solegen4', lvl: 1, w: 'Boot', e: '⛵' },
    { id: 'solegen5', lvl: 1, w: 'Nest', e: '🐣' },
    { id: 'solegen6', lvl: 1, w: 'Blatt', e: '🍃' },
    { id: 'solegen7', lvl: 1, w: 'Ente', e: '🦆' },
    { id: 'solegen8', lvl: 2, w: 'Krebs', e: '🦞' },
    { id: 'solegen9', lvl: 2, w: 'Schwan', e: '🦢' },
    { id: 'solegen10', lvl: 2, w: 'Wolke', e: '☁️' },
    { id: 'solegen11', lvl: 2, w: 'Muschel', e: '🐚' },
    { id: 'solegen12', lvl: 2, w: 'Regen', e: '🌧️' },
    { id: 'solegen13', lvl: 2, w: 'Welle', e: '🌊' },
    { id: 'solegen14', lvl: 2, w: 'Stern', e: '⭐' },
    { id: 'solegen15', lvl: 3, w: 'Seerose', e: '🌸', decoy: 'h' },
    { id: 'solegen16', lvl: 3, w: 'Regenbogen', e: '🌈', decoy: 'k' },
    { id: 'solegen17', lvl: 3, w: 'Libelle', decoy: 'n' },
    { id: 'solegen18', lvl: 3, w: 'Kaulquappe', decoy: 'b' },
    { id: 'solegen19', lvl: 3, w: 'Sonnenschein', e: '☀️', decoy: 'm' },
    { id: 'solegen20', lvl: 3, w: 'Teichrose', e: '🌼', decoy: 'p' }
  ]);

  /* ----- Fischersteg: Wo ist es? ----- */
  add('praep', 'so_steg', [
    { id: 'sopraep1', lvl: 1, s: 'Die Katze sitzt im Kahn.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🛶', t: 'Kahn' }, ok: 'in', opts: ['in', 'neben', 'unter'] },
    { id: 'sopraep2', lvl: 1, s: 'Der Fisch ist unter dem Kahn.', obj: { e: '🐟', t: 'Fisch' }, ref: { e: '🛶', t: 'Kahn' }, ok: 'unter', opts: ['unter', 'auf', 'neben'] },
    { id: 'sopraep3', lvl: 1, s: 'Der Vogel sitzt auf dem Anker.', obj: { e: '🐦', t: 'Vogel' }, ref: { e: '⚓', t: 'Anker' }, ok: 'auf', opts: ['auf', 'unter', 'hinter'] },
    { id: 'sopraep4', lvl: 1, s: 'Der Frosch sitzt neben dem Korb.', obj: { e: '🐸', t: 'Frosch' }, ref: { e: '🧺', t: 'Korb' }, ok: 'neben', opts: ['neben', 'in', 'auf'] },
    { id: 'sopraep5', lvl: 1, s: 'Die Sonne ist über dem Boot.', obj: { e: '☀️', t: 'Sonne' }, ref: { e: '⛵', t: 'Boot' }, ok: 'über', opts: ['über', 'unter', 'neben'] },
    { id: 'sopraep6', lvl: 1, s: 'Die Ente schwimmt hinter dem Kahn.', obj: { e: '🦆', t: 'Ente' }, ref: { e: '🛶', t: 'Kahn' }, ok: 'hinter', opts: ['hinter', 'in', 'auf'] },
    { id: 'sopraep7', lvl: 1, s: 'Der Hut liegt auf dem Korb.', obj: { e: '👒', t: 'Hut' }, ref: { e: '🧺', t: 'Korb' }, ok: 'auf', opts: ['auf', 'neben', 'unter'] },
    { id: 'sopraep8', lvl: 1, s: 'Die Schnecke ist vor der Hütte.', obj: { e: '🐌', t: 'Schnecke' }, ref: { e: '🏠', t: 'Hütte' }, ok: 'vor', opts: ['vor', 'auf', 'über'] },
    { id: 'sopraep9', lvl: 2, s: 'Der Fischer legt die Angel in den Kahn.', obj: { e: '🎣', t: 'Angel' }, ref: { e: '🛶', t: 'Kahn' }, ok: 'in', opts: ['in', 'unter', 'neben'] },
    { id: 'sopraep10', lvl: 2, s: 'Die Katze schläft zwischen zwei Körben.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🧺', t: 'Korb' }, ok: 'zwischen', opts: ['zwischen', 'in', 'auf'] },
    { id: 'sopraep11', lvl: 2, s: 'Eine Wolke schwebt über dem Segelboot.', obj: { e: '☁️', t: 'Wolke' }, ref: { e: '⛵', t: 'Segelboot' }, ok: 'über', opts: ['über', 'hinter', 'unter'] },
    { id: 'sopraep12', lvl: 2, s: 'Der Hund wartet vor der Fischerhütte.', obj: { e: '🐕', t: 'Hund' }, ref: { e: '🏠', t: 'Fischerhütte' }, ok: 'vor', opts: ['vor', 'auf', 'hinter'] },
    { id: 'sopraep13', lvl: 2, s: 'Der Fisch versteckt sich hinter der Seerose.', obj: { e: '🐟', t: 'Fisch' }, ref: { e: '🌸', t: 'Seerose' }, ok: 'hinter', opts: ['hinter', 'über', 'neben'] },
    { id: 'sopraep14', lvl: 2, s: 'Der Marienkäfer krabbelt auf dem Hut.', obj: { e: '🐞', t: 'Marienkäfer' }, ref: { e: '👒', t: 'Hut' }, ok: 'auf', opts: ['auf', 'unter', 'in'] },
    { id: 'sopraep15', lvl: 2, s: 'Die Ente schläft unter dem Baum.', obj: { e: '🦆', t: 'Ente' }, ref: { e: '🌳', t: 'Baum' }, ok: 'unter', opts: ['unter', 'auf', 'hinter'] },
    { id: 'sopraep16', lvl: 2, s: 'Die Muschel liegt neben dem Anker.', obj: { e: '🐚', t: 'Muschel' }, ref: { e: '⚓', t: 'Anker' }, ok: 'neben', opts: ['neben', 'auf', 'über'] },
    { id: 'sopraep17', lvl: 3, s: 'Der Kahn schaukelt sacht. Der Fischer sitzt nicht neben dem Kahn, sondern im Kahn.', obj: { e: '🧔', t: 'Fischer' }, ref: { e: '🛶', t: 'Kahn' }, ok: 'in', opts: ['neben', 'in', 'hinter'] },
    { id: 'sopraep18', lvl: 3, s: 'Am späten Abend steht der Mond hoch über dem See.', obj: { e: '🌙', t: 'Mond' }, ref: { e: '🌊', t: 'See' }, ok: 'über', opts: ['über', 'unter', 'neben'] },
    { id: 'sopraep19', lvl: 3, s: 'Hinter dem hohen Schilf schwimmt ein Schwan.', obj: { e: '🦢', t: 'Schwan' }, ref: { e: '🌾', t: 'Schilf' }, ok: 'hinter', opts: ['hinter', 'vor', 'in'] },
    { id: 'sopraep20', lvl: 3, s: 'Die kleine Ente paddelt zwischen den zwei großen Booten hindurch.', obj: { e: '🦆', t: 'Ente' }, ref: { e: '⛵', t: 'Boot' }, ok: 'zwischen', opts: ['zwischen', 'hinter', 'neben'] },
    { id: 'sopraep21', lvl: 3, s: 'Vor der Fischerhütte sonnt sich die Katze im warmen Gras.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🏠', t: 'Fischerhütte' }, ok: 'vor', opts: ['vor', 'hinter', 'auf'] },
    { id: 'sopraep22', lvl: 3, s: 'Über dem Wasser kreist eine Möwe und sucht nach Fischen.', obj: { e: '🐦', t: 'Möwe' }, ref: { e: '🌊', t: 'Wasser' }, ok: 'über', opts: ['über', 'in', 'unter'] },
    { id: 'sopraep23', lvl: 3, s: 'Ganz tief im Wasser schwimmt ein Fisch unter dem Boot hindurch.', obj: { e: '🐟', t: 'Fisch' }, ref: { e: '⛵', t: 'Boot' }, ok: 'unter', opts: ['unter', 'über', 'neben'] },
    { id: 'sopraep24', lvl: 3, s: 'Der Fischer stellt den Korb hinter die Hütte, in den kühlen Schatten.', obj: { e: '🧺', t: 'Korb' }, ref: { e: '🏠', t: 'Hütte' }, ok: 'hinter', opts: ['hinter', 'vor', 'auf'] }
  ]);

  /* ----- Fischersteg: B oder P? ----- */
  add('anlaut', 'so_steg', [
    { id: 'soanlaut1', lvl: 1, w: 'Barsch', e: '🐟' },
    { id: 'soanlaut2', lvl: 1, w: 'Ba|de|ho|se', e: '🩳' },
    { id: 'soanlaut3', lvl: 1, w: 'Becher', e: '🥤' },
    { id: 'soanlaut4', lvl: 1, w: 'Bulle', e: '🐂' },
    { id: 'soanlaut5', lvl: 1, w: 'Picknick', e: '🧺' },
    { id: 'soanlaut6', lvl: 1, w: 'Pirol', e: '🐦' },
    { id: 'soanlaut7', lvl: 1, w: 'Paddel', e: '🛶' },
    { id: 'soanlaut8', lvl: 1, w: 'Plane' },
    { id: 'soanlaut9', lvl: 2, w: 'Berg|see', e: '🏞️' },
    { id: 'soanlaut10', lvl: 2, w: 'But|ter|blu|me', e: '🌼' },
    { id: 'soanlaut11', lvl: 2, w: 'Bau|ern|hof', e: '🏡' },
    { id: 'soanlaut12', lvl: 2, w: 'Pfingst|ro|se', e: '🌺' },
    { id: 'soanlaut13', lvl: 2, w: 'Pfef|fer|min|ze', e: '🌿' },
    { id: 'soanlaut14', lvl: 2, w: 'Perle', e: '🦪' },
    { id: 'soanlaut15', lvl: 3, s: 'Am Ufer wachsen _insen.', w: 'Binsen' },
    { id: 'soanlaut16', lvl: 3, s: 'Eine kühle _rise weht über den See.', w: 'Brise' },
    { id: 'soanlaut17', lvl: 3, s: 'Das Wasser _lätschert am Steg.', w: 'plätschert' },
    { id: 'soanlaut18', lvl: 3, s: 'Die _ohlen vom Steg sind alt und grau.', w: 'Bohlen' },
    { id: 'soanlaut19', lvl: 3, s: 'Die Ente _addelt zum Ufer.', w: 'paddelt' },
    { id: 'soanlaut20', lvl: 3, s: 'Der Fischer _ackt die Fische in den Korb.', w: 'packt' }
  ]);

  /* ----- Fischersteg: Satzpuzzle ----- */
  add('puzzle', 'so_steg', [
    { id: 'sopuzzle1', lvl: 1, s: 'Der Kahn liegt am Steg.', chunks: ['Der Kahn', 'liegt', 'am', 'Steg.'] },
    { id: 'sopuzzle2', lvl: 1, s: 'Der Fischer rudert los.', chunks: ['Der Fischer', 'rudert', 'los.'] },
    { id: 'sopuzzle3', lvl: 1, s: 'Das Netz ist nass.', chunks: ['Das', 'Netz', 'ist', 'nass.'] },
    { id: 'sopuzzle4', lvl: 1, s: 'Drei Fische zappeln im Netz.', chunks: ['Drei Fische', 'zappeln', 'im', 'Netz.'] },
    { id: 'sopuzzle5', lvl: 1, s: 'Die Möwe schreit laut.', chunks: ['Die Möwe', 'schreit', 'laut.'] },
    { id: 'sopuzzle6', lvl: 1, s: 'Der Steg ist aus Holz.', chunks: ['Der Steg', 'ist', 'aus', 'Holz.'] },
    { id: 'sopuzzle7', lvl: 1, s: 'Wir sitzen im Boot.', chunks: ['Wir', 'sitzen', 'im', 'Boot.'] },
    { id: 'sopuzzle8', lvl: 2, s: 'Am Morgen fährt der Fischer hinaus.', chunks: ['Am Morgen', 'fährt', 'der Fischer', 'hinaus.'] },
    { id: 'sopuzzle9', lvl: 2, s: 'Das Ruder taucht leise ins Wasser.', chunks: ['Das Ruder', 'taucht', 'leise', 'ins Wasser.'] },
    { id: 'sopuzzle10', lvl: 2, s: 'Die Netze trocknen in der Sonne.', chunks: ['Die Netze', 'trocknen', 'in der Sonne.'] },
    { id: 'sopuzzle11', lvl: 2, s: 'Ein Reiher steht still im Schilf.', chunks: ['Ein Reiher', 'steht', 'still', 'im Schilf.'] },
    { id: 'sopuzzle12', lvl: 2, s: 'Der Fischer flickt sein altes Netz.', chunks: ['Der Fischer', 'flickt', 'sein', 'altes Netz.'] },
    { id: 'sopuzzle13', lvl: 2, s: 'Der Kahn schaukelt auf den Wellen.', chunks: ['Der Kahn', 'schaukelt', 'auf den Wellen.'] },
    { id: 'sopuzzle14', lvl: 2, s: 'Einen kleinen Fisch lässt er frei.', chunks: ['Einen kleinen Fisch', 'lässt', 'er', 'frei.'] },
    { id: 'sopuzzle15', lvl: 3, s: 'Wenn noch Nebel auf dem See liegt, fährt der Fischer hinaus.', chunks: ['Wenn noch Nebel', 'auf dem See liegt,', 'fährt der Fischer', 'hinaus.'] },
    { id: 'sopuzzle16', lvl: 3, s: 'Mit dem langen Ruder schiebt der Fischer den Kahn vom Steg.', chunks: ['Mit dem langen Ruder', 'schiebt der Fischer', 'den Kahn', 'vom Steg.'] },
    { id: 'sopuzzle17', lvl: 3, s: 'Die Fische, die zu klein sind, wirft er zurück ins Wasser.', chunks: ['Die Fische,', 'die zu klein sind,', 'wirft er', 'zurück ins Wasser.'] },
    { id: 'sopuzzle18', lvl: 3, s: 'Am Abend hängt der Fischer die nassen Netze zum Trocknen auf.', chunks: ['Am Abend', 'hängt der Fischer', 'die nassen Netze', 'zum Trocknen auf.'] },
    { id: 'sopuzzle19', lvl: 3, s: 'Unter den Planken des Stegs verstecken sich kleine Fische.', chunks: ['Unter den Planken', 'des Stegs', 'verstecken sich', 'kleine Fische.'] },
    { id: 'sopuzzle20', lvl: 3, s: 'Leise gleitet der Kahn über das glatte, stille Wasser.', chunks: ['Leise', 'gleitet der Kahn', 'über das glatte,', 'stille Wasser.'] }
  ]);
})(window.L = window.L || {});

/* ---------- Etappe 3: Libellenschilf und Badestelle ---------- */
(function (L) {
  'use strict';
  var C = L.content;
  function add(typ, place, list) {
    C[typ] = C[typ] || [];
    list.forEach(function (x) { x.place = place; C[typ].push(x); });
  }

  /* ----- Libellenschilf: Welches Wort ist richtig geschrieben? ----- */
  add('wortbild', 'so_schilf', [
    { id: 'sowortbild1', lvl: 1, w: 'Schilf', opts: ['Schilf', 'Schlif', 'Schilv'], e: '🌾' },
    { id: 'sowortbild2', lvl: 1, w: 'Frosch', opts: ['Forsch', 'Frosch', 'Frosh'], e: '🐸' },
    { id: 'sowortbild3', lvl: 1, w: 'Ente', opts: ['Enta', 'Ende', 'Ente'], e: '🦆' },
    { id: 'sowortbild4', lvl: 1, w: 'Halm', opts: ['Halm', 'Haln', 'Hlam'], e: '🌱' },
    { id: 'sowortbild5', lvl: 1, w: 'Wind', opts: ['Wint', 'Wind', 'Wnid'], e: '🌬️' },
    { id: 'sowortbild6', lvl: 1, w: 'Mücke', opts: ['Müke', 'Mükke', 'Mücke'], e: '🦟' },
    { id: 'sowortbild7', lvl: 1, w: 'Nest', opts: ['Nest', 'Nets', 'Nesd'], e: '🐣' },
    { id: 'sowortbild8', lvl: 1, w: 'Moos', opts: ['Mos', 'Moos', 'Mohs'] },
    { id: 'sowortbild9', lvl: 2, w: 'Libelle', opts: ['Libelle', 'Lipelle', 'Libele'] },
    { id: 'sowortbild10', lvl: 2, w: 'Flügel', opts: ['Flügl', 'Flügel', 'Flühgel'] },
    { id: 'sowortbild11', lvl: 2, w: 'Teichhuhn', opts: ['Teichuhn', 'Teichhun', 'Teichhuhn'] },
    { id: 'sowortbild12', lvl: 2, w: 'Schmetterling', opts: ['Schmetterling', 'Schmeterling', 'Schmetterlink'], e: '🦋' },
    { id: 'sowortbild13', lvl: 2, w: 'Wasserläufer', opts: ['Wasserleufer', 'Wasserläufer', 'Wassaläufer'] },
    { id: 'sowortbild14', lvl: 2, w: 'Rohrkolben', opts: ['Rorkolben', 'Rohrkolpen', 'Rohrkolben'] },
    { id: 'sowortbild15', lvl: 2, w: 'Spinnennetz', opts: ['Spinnennetz', 'Spinnenetz', 'Spinnennez'], e: '🕸️' },
    { id: 'sowortbild16', lvl: 2, w: 'Tautropfen', opts: ['Tauthropfen', 'Tautropfen', 'Taudropfen'], e: '💧' },
    { id: 'sowortbild17', lvl: 3, w: 'Prachtlibelle', opts: ['Brachtlibelle', 'Prachtlibele', 'Prachtlibelle'] },
    { id: 'sowortbild18', lvl: 3, w: 'Seerosenblatt', opts: ['Seerosenblatt', 'Seerosenplatt', 'Serosenblatt'], e: '🍃' },
    { id: 'sowortbild19', lvl: 3, w: 'Gelbrandkäfer', opts: ['Gelbrantkäfer', 'Gelbrandkäfer', 'Gelbrandkefer'] },
    { id: 'sowortbild20', lvl: 3, w: 'Schwanenfeder', opts: ['Schwahnenfeder', 'Schwanenfeda', 'Schwanenfeder'], e: '🦢' },
    { id: 'sowortbild21', lvl: 3, w: 'Libellenlarve', opts: ['Libellenlarve', 'Libellenlarfe', 'Libelenlarve'] },
    { id: 'sowortbild22', lvl: 3, w: 'Haubentaucher', opts: ['Haupentaucher', 'Haubentaucher', 'Haubentaucha'] }
  ]);

  /* ----- Libellenschilf: Silben legen ----- */
  add('silben', 'so_schilf', [
    { id: 'sosilben1', lvl: 1, w: 'En|te', e: '🦆' },
    { id: 'sosilben2', lvl: 1, w: 'Mü|cke', e: '🦟' },
    { id: 'sosilben3', lvl: 1, w: 'Kä|fer', e: '🐞' },
    { id: 'sosilben4', lvl: 1, w: 'Was|ser', e: '💧' },
    { id: 'sosilben5', lvl: 1, w: 'Wel|le', e: '🌊' },
    { id: 'sosilben6', lvl: 1, w: 'Fi|sche', e: '🐟' },
    { id: 'sosilben7', lvl: 1, w: 'Rei|her', e: '🐦' },
    { id: 'sosilben8', lvl: 2, w: 'Li|bel|le' },
    { id: 'sosilben9', lvl: 2, w: 'Gras|mü|cke', e: '🐦' },
    { id: 'sosilben10', lvl: 2, w: 'Rohr|kol|ben', e: '🌾' },
    { id: 'sosilben11', lvl: 2, w: 'Spin|nen|netz', e: '🕸️' },
    { id: 'sosilben12', lvl: 2, w: 'Tau|trop|fen', e: '💧' },
    { id: 'sosilben13', lvl: 2, w: 'Mor|gen|tau', e: '🌅' },
    { id: 'sosilben14', lvl: 2, w: 'Kaul|quap|pe', e: '🐸' },
    { id: 'sosilben15', lvl: 3, w: 'Was|ser|läu|fer', decoy: 'lei' },
    { id: 'sosilben16', lvl: 3, w: 'Pracht|li|bel|le', decoy: 'bal' },
    { id: 'sosilben17', lvl: 3, w: 'Hau|ben|tau|cher', decoy: 'bau' },
    { id: 'sosilben18', lvl: 3, w: 'Teich|mu|schel', e: '🐚', decoy: 'mi' },
    { id: 'sosilben19', lvl: 3, w: 'Flü|gel|schlag', decoy: 'gal' },
    { id: 'sosilben20', lvl: 3, w: 'Schilf|rohr|sän|ger', e: '🐦', decoy: 'sin' },
    { id: 'sosilben21', lvl: 3, w: 'Li|bel|len|flü|gel', decoy: 'fla' }
  ]);

  /* ----- Libellenschilf: Wer ist gemeint? ----- */
  add('wer', 'so_schilf', [
    { id: 'sower1', lvl: 1, s: 'Der Frosch quakt. *Er* sitzt im Schilf.', opts: [{ t: 'Frosch', e: '🐸' }, { t: 'Schilf', e: '🌾' }], ok: 0 },
    { id: 'sower2', lvl: 1, s: 'Die Ente taucht. *Sie* sucht Futter.', opts: [{ t: 'Ente', e: '🦆' }, { t: 'Fisch', e: '🐟' }], ok: 0 },
    { id: 'sower3', lvl: 1, s: 'Das Schilf ist hoch. *Es* rauscht im Wind.', opts: [{ t: 'Schilf', e: '🌾' }, { t: 'Wind', e: '🌬️' }], ok: 0 },
    { id: 'sower4', lvl: 1, s: 'Der Schwan sieht die Mücke. *Sie* summt.', opts: [{ t: 'Schwan', e: '🦢' }, { t: 'Mücke', e: '🦟' }], ok: 1 },
    { id: 'sower5', lvl: 1, s: 'Die Schnecke kriecht auf das Blatt. *Es* ist nass.', opts: [{ t: 'Schnecke', e: '🐌' }, { t: 'Blatt', e: '🍃' }], ok: 1 },
    { id: 'sower6', lvl: 1, s: 'Das Mädchen sieht einen Käfer. *Es* lacht.', opts: [{ t: 'Mädchen', e: '👧' }, { t: 'Käfer', e: '🐞' }], ok: 0 },
    { id: 'sower7', lvl: 1, s: 'Die Biene fliegt zum Schilf. *Es* wiegt sich im Wind.', opts: [{ t: 'Biene', e: '🐝' }, { t: 'Schilf', e: '🌾' }], ok: 1 },
    { id: 'sower8', lvl: 2, s: 'Der Reiher steht im Wasser. *Er* wartet auf einen Fisch.', opts: [{ t: 'Reiher', e: '🐦' }, { t: 'Fisch', e: '🐟' }], ok: 0 },
    { id: 'sower9', lvl: 2, s: 'Oma zeigt dem Mädchen eine Libelle. *Es* staunt.', opts: [{ t: 'Oma', e: '👵' }, { t: 'Mädchen', e: '👧' }], ok: 1 },
    { id: 'sower10', lvl: 2, s: 'Die Mücke tanzt über dem Wasser. Der Frosch sieht *sie*.', opts: [{ t: 'Mücke', e: '🦟' }, { t: 'Frosch', e: '🐸' }, { t: 'Wasser', e: '💧' }], ok: 0 },
    { id: 'sower11', lvl: 2, s: 'Der Wind weht durch das Schilf. *Er* ist warm.', opts: [{ t: 'Wind', e: '🌬️' }, { t: 'Schilf', e: '🌾' }], ok: 0 },
    { id: 'sower12', lvl: 2, s: 'Die Ente hat sieben Küken. *Sie* schwimmen hinter ihr her.', opts: [{ t: 'Ente', e: '🦆' }, { t: 'Küken', e: '🐥' }], ok: 1 },
    { id: 'sower13', lvl: 2, s: 'Opa und das Mädchen sitzen am Ufer. *Er* zeigt auf einen Reiher.', opts: [{ t: 'Opa', e: '👴' }, { t: 'Mädchen', e: '👧' }, { t: 'Reiher', e: '🐦' }], ok: 0 },
    { id: 'sower14', lvl: 2, s: 'Der Käfer krabbelt auf das Blatt. Dann fällt *er* ins Wasser.', opts: [{ t: 'Käfer', e: '🐞' }, { t: 'Blatt', e: '🍃' }, { t: 'Wasser', e: '💧' }], ok: 0 },
    { id: 'sower15', lvl: 3, s: 'Die Schnecke kriecht langsam über den Stein. Der Frosch springt über *sie* hinweg.', opts: [{ t: 'Schnecke', e: '🐌' }, { t: 'Stein', e: 'svg:stein' }, { t: 'Frosch', e: '🐸' }], ok: 0 },
    { id: 'sower16', lvl: 3, s: 'Ein Junge wirft einen Ball ins Wasser. Der Hund schwimmt hinterher und holt *ihn*.', opts: [{ t: 'Junge', e: '👦' }, { t: 'Ball', e: '⚽' }, { t: 'Hund', e: '🐕' }], ok: 1 },
    { id: 'sower17', lvl: 3, s: 'Die Ente und der Schwan schwimmen im See. Plötzlich taucht *sie* unter.', opts: [{ t: 'Ente', e: '🦆' }, { t: 'Schwan', e: '🦢' }, { t: 'See', e: '🌊' }], ok: 0 },
    { id: 'sower18', lvl: 3, s: 'Oma hat einen Korb. Darin liegt ein Buch über Vögel. Am Ufer zeigt sie *es* dem Jungen.', opts: [{ t: 'Korb', e: '🧺' }, { t: 'Buch', e: '📖' }, { t: 'Junge', e: '👦' }], ok: 1 },
    { id: 'sower19', lvl: 3, s: 'Der Fischer und seine Tochter rudern durch das Schilf. *Sie* hält das Netz.', opts: [{ t: 'Fischer', e: '🧔' }, { t: 'Tochter', e: '👧' }, { t: 'Schilf', e: '🌾' }], ok: 1, tip: 'Schau auf das Tunwort: Es heißt hält, nicht halten. Also ist nur eine gemeint.' },
    { id: 'sower20', lvl: 3, s: 'Ein Frosch sitzt auf dem Seerosenblatt. Eine Mücke kommt näher. Schwupp, hat *er* sie gefangen.', opts: [{ t: 'Frosch', e: '🐸' }, { t: 'Mücke', e: '🦟' }, { t: 'Blatt', e: '🍃' }], ok: 0 }
  ]);

  /* ----- Badestelle: Wortschlange ----- */
  add('schlange', 'so_bad', [
    { id: 'soschlange1', lvl: 1, s: 'Der Sand ist warm.' },
    { id: 'soschlange2', lvl: 1, s: 'Ich gehe baden.' },
    { id: 'soschlange3', lvl: 1, s: 'Das Wasser ist kühl.' },
    { id: 'soschlange4', lvl: 1, s: 'Wir bauen eine Burg.' },
    { id: 'soschlange5', lvl: 1, s: 'Die Welle kommt.' },
    { id: 'soschlange6', lvl: 1, s: 'Ich springe ins Wasser.' },
    { id: 'soschlange7', lvl: 1, s: 'Mama hat ein Handtuch.' },
    { id: 'soschlange8', lvl: 1, s: 'Die Sonne brennt.' },
    { id: 'soschlange9', lvl: 2, s: 'Die Kinder spritzen und lachen.' },
    { id: 'soschlange10', lvl: 2, s: 'Am Ufer liegen glatte Steine.' },
    { id: 'soschlange11', lvl: 2, s: 'Ich lege mich in den Schatten.' },
    { id: 'soschlange12', lvl: 2, s: 'Kleine Fische kitzeln meine Zehen.' },
    { id: 'soschlange13', lvl: 2, s: 'Wir essen ein Eis am See.' },
    { id: 'soschlange14', lvl: 2, s: 'Mein Handtuch ist nass und sandig.' },
    { id: 'soschlange15', lvl: 2, s: 'Ein Hund schwimmt zum Ufer.' },
    { id: 'soschlange16', lvl: 2, s: 'Meine Füße sind voller Sand.' },
    { id: 'soschlange17', lvl: 3, s: 'Nach dem Baden trocknet die Sonne meine Haut.' },
    { id: 'soschlange18', lvl: 3, s: 'Unter der großen Weide ist es angenehm kühl.' },
    { id: 'soschlange19', lvl: 3, s: 'Mit dem Eimer holen wir Wasser für den Burggraben.' },
    { id: 'soschlange20', lvl: 3, s: 'Die Wellen glitzern in der Mittagssonne wie Silber.' },
    { id: 'soschlange21', lvl: 3, s: 'Ein Kind taucht unter und kommt prustend wieder hoch.' },
    { id: 'soschlange22', lvl: 3, s: 'Am Abend gehen wir müde und glücklich nach Hause.' }
  ]);

  /* ----- Badestelle: Lückensatz ----- */
  add('luecke', 'so_bad', [
    { id: 'soluecke1', lvl: 1, s: 'Ich baue eine _ aus Sand.', ok: 'Burg', no: ['Bart', 'Bug'] },
    { id: 'soluecke2', lvl: 1, s: 'Der Sand ist _.', ok: 'warm', no: ['Wurm', 'Arm'] },
    { id: 'soluecke3', lvl: 1, s: 'Wir springen ins _.', ok: 'Wasser', no: ['Messer', 'Wetter'] },
    { id: 'soluecke4', lvl: 1, s: 'Mein Handtuch ist _.', ok: 'nass', no: ['Nase', 'Gras'] },
    { id: 'soluecke5', lvl: 1, s: 'Die Ente schwimmt zum _.', ok: 'Ufer', no: ['Ofen', 'Ober'] },
    { id: 'soluecke6', lvl: 1, s: 'Im See schwimmt ein _.', ok: 'Fisch', no: ['Tisch', 'Fass'] },
    { id: 'soluecke7', lvl: 1, s: 'Ich setze den _ auf.', ok: 'Hut', no: ['Mut', 'Hund'] },
    { id: 'soluecke8', lvl: 2, s: 'Unter dem Baum ist es schön im _.', ok: 'Schatten', no: ['Schatz', 'Schlitten'] },
    { id: 'soluecke9', lvl: 2, s: 'Mit dem _ holen wir Wasser.', ok: 'Eimer', no: ['Eier', 'Elch'] },
    { id: 'soluecke10', lvl: 2, s: 'Die Kinder _ im Wasser.', ok: 'spritzen', no: ['spitzen', 'stricken'] },
    { id: 'soluecke11', lvl: 2, s: 'Kleine _ rollen ans Ufer.', ok: 'Wellen', no: ['Wolken', 'Willen'] },
    { id: 'soluecke12', lvl: 2, s: 'Die Steine am Ufer sind rund und _.', ok: 'glatt', no: ['Blatt', 'Gold'] },
    { id: 'soluecke13', lvl: 2, s: 'Nach dem Baden ist mir ein bisschen _.', ok: 'kalt', no: ['alt', 'Wald'] },
    { id: 'soluecke14', lvl: 2, s: 'Ich lege mein Handtuch in den warmen _.', ok: 'Sand', no: ['Sang', 'Saft'] },
    { id: 'soluecke15', lvl: 3, s: 'Das Wasser ist so klar, dass man bis auf den _ sehen kann.', ok: 'Grund', no: ['Mund', 'Grad'] },
    { id: 'soluecke16', lvl: 3, s: 'Wer noch nicht gut schwimmen kann, bleibt im _ Wasser.', ok: 'flachen', no: ['flicken', 'frechen'] },
    { id: 'soluecke17', lvl: 3, s: 'Nach dem Schwimmen trocknet die _ unsere nasse Haut.', ok: 'Sonne', no: ['Sahne', 'Tonne'] },
    { id: 'soluecke18', lvl: 3, s: 'Am Mittag ist die Sonne sehr stark. Darum suchen wir uns ein Plätzchen im _.', ok: 'Schatten', no: ['Schlitten', 'Schrank'] },
    { id: 'soluecke19', lvl: 3, s: 'Vorsichtig steigt {name} über die spitzen _ ins Wasser.', ok: 'Steine', no: ['Stiele', 'Sterne'] },
    { id: 'soluecke20', lvl: 3, s: 'Eine Libelle setzt sich auf mein _, das am Ufer liegt.', ok: 'Handtuch', no: ['Handschuh', 'Handwerk'] },
    { id: 'soluecke21', lvl: 3, s: 'Ein Entenküken hat sich im Schilf _ und piept laut nach seiner Mutter.', ok: 'verirrt', no: ['verziert', 'verkauft'] }
  ]);

  /* ----- Badestelle: Lies und tu ----- */
  add('tu', 'so_bad', [
    { id: 'sotu1', lvl: 1, s: 'Tipp auf die Muschel.',
      things: [{ id: 'muschel', e: '🐚', label: 'Muschel' }, { id: 'fisch', e: '🐟', label: 'Fisch' }, { id: 'ball', e: '⚽', label: 'Ball' }],
      ans: { tap: 'muschel' } },
    { id: 'sotu2', lvl: 1, s: 'Tipp auf den Sonnenhut.',
      things: [{ id: 'ball', e: '⚽', label: 'Ball' }, { id: 'hut', e: '👒', label: 'Sonnenhut' }, { id: 'schuh', e: '👟', label: 'Schuh' }],
      ans: { tap: 'hut' } },
    { id: 'sotu3', lvl: 1, s: 'Tipp auf die große Welle.',
      things: [{ id: 'klein', e: '🌊', label: 'Welle', size: 0.7 }, { id: 'gross', e: '🌊', label: 'Welle', size: 1.3 }],
      ans: { tap: 'gross' } },
    { id: 'sotu4', lvl: 1, s: 'Leg den Ball in den Korb.',
      things: [{ id: 'ball', e: '⚽', label: 'Ball' }, { id: 'fisch', e: '🐟', label: 'Fisch' }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'boot', e: '⛵', label: 'Boot' }],
      ans: { drag: 'ball', to: 'korb' } },
    { id: 'sotu5', lvl: 1, s: 'Bring der Ente die Körner.',
      things: [{ id: 'koerner', e: '🌾', label: 'Körner' }, { id: 'eis', e: '🍦', label: 'Eis' }],
      targets: [{ id: 'ente', e: '🦆', label: 'Ente' }, { id: 'katze', e: '🐈', label: 'Katze' }],
      ans: { drag: 'koerner', to: 'ente' } },
    { id: 'sotu6', lvl: 1, s: 'Tipp auf den kleinen Fisch.',
      things: [{ id: 'gross', e: '🐟', label: 'Fisch', size: 1.3 }, { id: 'klein', e: '🐟', label: 'Fisch', size: 0.7 }, { id: 'krebs', e: '🦞', label: 'Krebs' }],
      ans: { tap: 'klein' } },
    { id: 'sotu7', lvl: 1, s: 'Leg die Muschel in den Korb.',
      things: [{ id: 'muschel', e: '🐚', label: 'Muschel' }, { id: 'schuh', e: '👟', label: 'Schuh' }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'wasser', e: '🌊', label: 'Wasser' }],
      ans: { drag: 'muschel', to: 'korb' } },
    { id: 'sotu8', lvl: 2, s: 'Der Hund will ins Wasser. Zieh ihn hin.',
      things: [{ id: 'hund', e: '🐕', label: 'Hund' }, { id: 'katze', e: '🐈', label: 'Katze' }],
      targets: [{ id: 'wasser', e: '🌊', label: 'Wasser' }, { id: 'haus', e: '🏠', label: 'Haus' }],
      ans: { drag: 'hund', to: 'wasser' } },
    { id: 'sotu9', lvl: 2, s: 'Setz dem Kind den Hut auf.',
      things: [{ id: 'hut', e: '👒', label: 'Hut' }, { id: 'ball', e: '⚽', label: 'Ball' }],
      targets: [{ id: 'kind', e: '🧒', label: 'Kind' }, { id: 'hund', e: '🐕', label: 'Hund' }],
      ans: { drag: 'hut', to: 'kind' } },
    { id: 'sotu10', lvl: 2, s: 'Tipp auf die Ente, nicht auf den Schwan.',
      things: [{ id: 'schwan', e: '🦢', label: 'Schwan' }, { id: 'ente', e: '🦆', label: 'Ente' }, { id: 'fisch', e: '🐟', label: 'Fisch' }],
      ans: { tap: 'ente' } },
    { id: 'sotu11', lvl: 2, s: 'Das Eis schmilzt in der Sonne. Bring es schnell unter den Baum.',
      things: [{ id: 'eis', e: '🍦', label: 'Eis' }, { id: 'ball', e: '⚽', label: 'Ball' }],
      targets: [{ id: 'baum', e: '🌳', label: 'Baum' }, { id: 'sonne', e: '☀️', label: 'Sonne' }],
      ans: { drag: 'eis', to: 'baum' } },
    { id: 'sotu12', lvl: 2, s: 'Leg den kleinen Stein ins Wasser, nicht den großen.',
      things: [{ id: 'gross', e: 'svg:stein', label: 'Stein', size: 1.3 }, { id: 'klein', e: 'svg:stein', label: 'Stein', size: 0.7 }],
      targets: [{ id: 'wasser', e: '🌊', label: 'Wasser' }, { id: 'korb', e: '🧺', label: 'Korb' }],
      ans: { drag: 'klein', to: 'wasser' } },
    { id: 'sotu13', lvl: 2, s: 'Der Krebs will zurück in den See. Zieh ihn hin.',
      things: [{ id: 'krebs', e: '🦞', label: 'Krebs' }, { id: 'schnecke', e: '🐌', label: 'Schnecke' }],
      targets: [{ id: 'see', e: '🌊', label: 'See' }, { id: 'korb', e: '🧺', label: 'Korb' }],
      ans: { drag: 'krebs', to: 'see' } },
    { id: 'sotu14', lvl: 2, s: 'Tipp auf den großen Sonnenschirm.',
      things: [{ id: 'klein', e: '⛱️', label: 'Sonnenschirm', size: 0.7 }, { id: 'hut', e: '👒', label: 'Hut' }, { id: 'gross', e: '⛱️', label: 'Sonnenschirm', size: 1.3 }],
      ans: { tap: 'gross' } },
    { id: 'sotu15', lvl: 3, s: 'Es wird Abend und kühl. Gib dem Kind die Jacke, nicht die Badehose.',
      things: [{ id: 'hose', e: '🩳', label: 'Badehose' }, { id: 'jacke', e: '🧥', label: 'Jacke' }],
      targets: [{ id: 'kind', e: '🧒', label: 'Kind' }, { id: 'hund', e: '🐕', label: 'Hund' }],
      ans: { drag: 'jacke', to: 'kind' } },
    { id: 'sotu16', lvl: 3, s: 'Der Ball ist ins Wasser gefallen. Der Hund soll ihn holen. Zieh den Hund zum Ball.',
      things: [{ id: 'hund', e: '🐕', label: 'Hund' }, { id: 'katze', e: '🐈', label: 'Katze' }],
      targets: [{ id: 'ball', e: '⚽', label: 'Ball' }, { id: 'haus', e: '🏠', label: 'Haus' }],
      ans: { drag: 'hund', to: 'ball' } },
    { id: 'sotu17', lvl: 3, s: 'Leg nicht den Krebs, sondern die Muschel in den Korb. Der Krebs bleibt im See.',
      things: [{ id: 'krebs', e: '🦞', label: 'Krebs' }, { id: 'muschel', e: '🐚', label: 'Muschel' }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'wasser', e: '🌊', label: 'Wasser' }],
      ans: { drag: 'muschel', to: 'korb' } },
    { id: 'sotu18', lvl: 3, s: 'Es ist heiß. Tipp auf das, was kalt ist und süß schmeckt.',
      things: [{ id: 'suppe', e: '🍲', label: 'Suppe' }, { id: 'brot', e: '🍞', label: 'Brot' }, { id: 'eis', e: '🍦', label: 'Eis' }],
      ans: { tap: 'eis' } },
    { id: 'sotu19', lvl: 3, s: 'Ein kleiner Fisch ist in einer Pfütze am Ufer gefangen. Trag ihn vorsichtig zurück in den See.',
      things: [{ id: 'fisch', e: '🐟', label: 'Fisch', size: 0.7 }, { id: 'stein', e: 'svg:stein', label: 'Stein' }],
      targets: [{ id: 'see', e: '🌊', label: 'See' }, { id: 'korb', e: '🧺', label: 'Korb' }],
      ans: { drag: 'fisch', to: 'see' } },
    { id: 'sotu20', lvl: 3, s: 'Die Sonne brennt, und der Hund hat Durst. Bring ihm die Schale mit Wasser.',
      things: [{ id: 'schale', e: 'svg:schale', label: 'Schale' }, { id: 'ball', e: '⚽', label: 'Ball' }],
      targets: [{ id: 'hund', e: '🐕', label: 'Hund' }, { id: 'ente', e: '🦆', label: 'Ente' }],
      ans: { drag: 'schale', to: 'hund' } }
  ]);
})(window.L = window.L || {});

/* ---------- Etappe 4: Feuer am Ufer (Johanni) ---------- */
(function (L) {
  'use strict';
  var C = L.content;
  function add(typ, place, list) {
    C[typ] = C[typ] || [];
    list.forEach(function (x) { x.place = place; C[typ].push(x); });
  }

  /* ----- Reimverse ----- */
  add('vers', 'so_johanni', [
    { id: 'sovers1', lvl: 1, lines: ['Am See, am See,', 'da blüht der _.'], ok: 'Klee', no: ['Mohn', 'Baum'] },
    { id: 'sovers2', lvl: 1, lines: ['Der Frosch sitzt still', 'auf seinem Blatt.', 'Er hat genug', 'und ist ganz _.'], ok: 'satt', no: ['froh', 'nass'] },
    { id: 'sovers3', lvl: 1, lines: ['Die Ente schwimmt', 'im Kreis herum.', 'Sie sagt nur quak,', 'sonst bleibt sie _.'], ok: 'stumm', no: ['laut', 'hier'] },
    { id: 'sovers4', lvl: 1, lines: ['Ein Fisch, ein Fisch,', 'so silberhell,', 'er schwimmt davon,', 'ganz flink und _.'], ok: 'schnell', no: ['still', 'grün'] },
    { id: 'sovers5', lvl: 1, lines: ['Die Sonne geht', 'am Abend schlafen,', 'die Boote liegen', 'still im _.'], ok: 'Hafen', no: ['Sand', 'Kahn'] },
    { id: 'sovers6', lvl: 1, lines: ['Ich bind einen Kranz', 'aus Blumen und Klee,', 'dann tanz ich damit', 'hinunter zum _.'], ok: 'See', no: ['Wald', 'Haus'] },
    { id: 'sovers7', lvl: 1, lines: ['Am Himmel steht', 'ein heller Stern.', 'Er ist so klein', 'und doch so _.'], ok: 'fern', no: ['hoch', 'weit'] },
    { id: 'sovers8', lvl: 1, lines: ['Die Libelle fliegt', 'so blau und klein,', 'sie glitzert hell', 'im _.'], ok: 'Sonnenschein', no: ['Regen', 'Wind'] },
    { id: 'sovers9', lvl: 1, lines: ['Wir springen rein,', 'das Wasser spritzt,', 'die Sonne lacht,', 'und alles _.'], ok: 'blitzt', no: ['schläft', 'fällt'] },
    { id: 'sovers10', lvl: 2, lines: ['Im Schilf, da wohnt', 'ein Teichhuhn klein,', 'es baut ein Nest', 'und schlüpft _.'], ok: 'hinein', no: ['heraus', 'davon'] },
    { id: 'sovers11', lvl: 2, lines: ['Der Fischer fährt', 'im Morgenlicht.', 'Er rudert still', 'und spricht dabei _.'], ok: 'nicht', no: ['laut', 'gern'] },
    { id: 'sovers12', lvl: 2, lines: ['Die Seerose schläft', 'die ganze Nacht.', 'Am Morgen ist sie', 'schon _.'], ok: 'erwacht', no: ['geschlossen', 'verblüht'] },
    { id: 'sovers13', lvl: 2, lines: ['Am längsten Tag', 'im ganzen Jahr', 'brennt hell das Feuer,', 'warm und _.'], ok: 'klar', no: ['rot', 'heiß'] },
    { id: 'sovers14', lvl: 2, lines: ['Die Funken steigen', 'hoch hinauf,', 'die Sterne gehen', 'leise _.'], ok: 'auf', no: ['unter', 'aus'] },
    { id: 'sovers15', lvl: 2, lines: ['Ein Glühwürmchen', 'mit grünem Licht', 'schwebt durch die Nacht.', 'Siehst du es _?'], ok: 'nicht', no: ['dort', 'hier'] },
    { id: 'sovers16', lvl: 2, lines: ['Die Wellen rollen', 'an den Strand,', 'sie malen Muster', 'in den _.'], ok: 'Sand', no: ['Wald', 'See'] },
    { id: 'sovers17', lvl: 2, lines: ['Der Reiher steht', 'auf einem Bein.', 'Er wartet still', 'und ganz _.'], ok: 'allein', no: ['froh', 'nass'] },
    { id: 'sovers18', lvl: 2, lines: ['Im warmen Wind', 'das Schilfrohr wiegt,', 'bis über ihm', 'ein Vogel _.'], ok: 'fliegt', no: ['singt', 'schläft'] },
    { id: 'sovers19', lvl: 3, lines: ['Johannifeuer,', 'brenne hell!', 'Die Funken tanzen', 'hoch und _.'], ok: 'schnell', no: ['heiß', 'laut'] },
    { id: 'sovers20', lvl: 3, lines: ['Wir fassen uns', 'an beiden Händen', 'und singen, bis', 'die Lieder _.'], ok: 'enden', no: ['klingen', 'schweigen'] },
    { id: 'sovers21', lvl: 3, lines: ['Ich lieg im Gras', 'und schau hinauf.', 'Die Milchstraße', 'nimmt ihren _.'], ok: 'Lauf', no: ['Weg', 'Platz'] },
    { id: 'sovers22', lvl: 3, lines: ['Der Sommer schenkt', 'uns Licht und Glut.', 'Die Tage sind', 'so warm und _.'], ok: 'gut', no: ['lang', 'hell'] },
    { id: 'sovers23', lvl: 3, lines: ['Am Morgen liegt', 'der Nebel dicht,', 'dann bricht hindurch', 'das erste _.'], ok: 'Licht', no: ['Boot', 'Blatt'] },
    { id: 'sovers24', lvl: 3, lines: ['Die Seerosen schließen', 'die Blüten zur Nacht.', 'Der Mond überm See', 'hält leise die _.'], ok: 'Wacht', no: ['Uhr', 'Hand'] },
    { id: 'sovers25', lvl: 3, lines: ['Kleine Lichter tanzen', 'durch die warme Nacht.', 'Wer hat die Laternen', 'wohl so klein _?'], ok: 'gemacht', no: ['gebaut', 'gesehen'] },
    { id: 'sovers26', lvl: 3, lines: ['Die Glut wird kleiner,', 'das Feuer ist aus.', 'Nun gehen wir', 'zufrieden nach _.'], ok: 'Haus', no: ['Ufer', 'Bett'] }
  ]);

  /* ----- Lese-Echo: Sommertexte zum wiederholten Lesen ----- */
  add('echo', 'so_johanni', [
    { id: 'soecho1', lvl: 1, title: 'Am See', text: 'Der See ist still. Die Sonne scheint. Ein Frosch sitzt auf dem Blatt.' },
    { id: 'soecho2', lvl: 1, title: 'Johanni', text: 'Die Tage sind jetzt am längsten. Wir binden Kränze aus Blumen. Am Abend brennt das Feuer.' },
    { id: 'soecho3', lvl: 1, title: 'Die Glühwürmchen', text: 'Kleine Lichter im Gras. Sie schweben hin und her. Die Nacht ist warm.' },
    { id: 'soecho4', lvl: 1, title: 'Sommerwind', text: 'Der Wind ist warm. Er streicht über das Gras. Das Schilf singt leise.' },
    { id: 'soecho5', lvl: 2, title: 'An die Sonne', text: 'Sonne, du bist warm und gut. Du wärmst den See und die Wiese. Du weckst die Seerosen auf. Und am Abend gehst du rot schlafen.' },
    { id: 'soecho6', lvl: 2, title: 'Das Feuer am Ufer', text: 'Die Flammen tanzen gelb und rot. Funken fliegen zu den Sternen. Wir halten uns an den Händen und singen.' },
    { id: 'soecho7', lvl: 2, title: 'Der Fischer', text: 'Früh am Morgen fährt der Fischer hinaus. Sein Ruder taucht leise ins Wasser. Über dem See liegt noch der Nebel.' },
    { id: 'soecho8', lvl: 2, title: 'Seerosen', text: 'Weiß wie Schnee und weich wie Seide liegen die Seerosen auf dem Wasser. Am Abend schließen sie sich und träumen.' },
    { id: 'soecho9', lvl: 3, title: 'Sommernacht', text: 'Die Sonne sinkt, der Tag wird still. Die Grille zirpt, so viel sie will. Am Himmel glänzt der erste Stern. Er leuchtet hell und ist so fern.' },
    { id: 'soecho10', lvl: 3, title: 'Johannilied', text: 'Wir tragen Kränze im Haar und singen am Feuer. Die Nacht ist kurz, der Tag war lang. Die Funken steigen hoch hinauf, als wollten sie zu den Sternen.' },
    { id: 'soecho11', lvl: 3, title: 'Badetag', text: 'Barfuß laufe ich über den heißen Sand. Dann springe ich ins kühle Wasser, und es spritzt nach allen Seiten. Danach liege ich im Schatten und höre den Wellen zu.' },
    { id: 'soecho12', lvl: 3, title: 'Abschied vom See', text: 'Auf Wiedersehen, du stiller See. Auf Wiedersehen, ihr Seerosen und Libellen. Morgen steige ich hinauf in die Berge. Aber dein Glitzern nehme ich mit.' }
  ]);

  /* ----- Briefe ----- */
  add('brief', 'so_johanni', [
    { id: 'sobrief1', lvl: 1, from: 'Der Fischer', text: 'Guten Morgen, {name}! Komm morgen früh zum Steg. Wir fahren mit dem Kahn hinaus. Dein Fischer',
      qs: [{ q: 'Wohin soll {name} kommen?', opts: ['zum Steg', 'zur Alm', 'zum Wald'], ok: 0 }] },
    { id: 'sobrief2', lvl: 1, from: 'Der Frosch', text: 'Hallo {name}! Ich sitze auf dem großen Blatt in der Bucht. Besuch mich doch! Quak, dein Frosch',
      qs: [{ q: 'Wo sitzt der Frosch?', opts: ['im Baum', 'auf dem Blatt', 'im Haus'], ok: 1 }] },
    { id: 'sobrief3', lvl: 1, from: 'Die Kinder vom See', text: 'Hallo {name}! Heute Abend brennt das Feuer am Ufer. Bring eine Blume mit!',
      qs: [{ q: 'Was soll {name} zum Feuer mitbringen?', opts: ['einen Stein', 'ein Brot', 'eine Blume'], ok: 2 }] },
    { id: 'sobrief4', lvl: 1, from: 'Die Ente', text: 'Hallo {name}! Ich habe sieben Küken. Sie können schon schwimmen. Komm und schau!',
      qs: [{ q: 'Wie viele Küken hat die Ente?', opts: ['sieben', 'drei', 'zehn'], ok: 0 }] },
    { id: 'sobrief5', lvl: 1, from: 'Oma', text: 'Hallo {name}! Nimm deinen Hut mit an den See. Die Sonne ist heute stark. Deine Oma',
      qs: [{ q: 'Was soll {name} an den See mitnehmen?', opts: ['den Schal', 'den Hut', 'den Schirm'], ok: 1 }] },
    { id: 'sobrief6', lvl: 1, from: 'Der Fischer', text: 'Guten Morgen, {name}! Heute fahre ich nicht hinaus. Mein Netz hat ein Loch. Ich muss es flicken.',
      qs: [{ q: 'Was hat das Netz?', opts: ['einen Fisch', 'ein Loch', 'einen Knoten'], ok: 1 }] },
    { id: 'sobrief7', lvl: 2, from: 'Die Libelle', text: 'Hallo {name}! Ich wohne im Schilf. Am Morgen wärme ich meine Flügel in der Sonne. Dann fliege ich über das Wasser und jage Mücken.',
      qs: [{ q: 'Wo wohnt die Libelle?', opts: ['im Schilf', 'im Stall', 'im Garten'], ok: 0 },
           { q: 'Was jagt die Libelle?', opts: ['Fische', 'Mücken', 'Frösche'], ok: 1 }] },
    { id: 'sobrief8', lvl: 2, from: 'Die Frau vom Uferhaus', text: 'Hallo {name}! Am Freitag ist Johanni. Am Nachmittag binden wir Kränze auf der Wiese. Am Abend singen wir am Feuer. Bring gute Laune mit!',
      qs: [{ q: 'Wann ist Johanni?', opts: ['am Montag', 'am Freitag', 'am Sonntag'], ok: 1 },
           { q: 'Wo binden sie die Kränze?', opts: ['am Steg', 'im Haus', 'auf der Wiese'], ok: 2 }] },
    { id: 'sobrief9', lvl: 2, from: 'Der Fischer', text: 'Hallo {name}! Heute habe ich drei Fische gefangen. Einen kleinen habe ich wieder schwimmen lassen. Die anderen zwei braten wir am Abend.',
      qs: [{ q: 'Wie viele Fische hat der Fischer gefangen?', opts: ['zwei', 'drei', 'vier'], ok: 1 },
           { q: 'Was macht er mit dem kleinen Fisch?', opts: ['Er brät ihn.', 'Er lässt ihn schwimmen.', 'Er verschenkt ihn.'], ok: 1 }] },
    { id: 'sobrief10', lvl: 2, from: 'Die Seerose', text: 'Hallo {name}! In der Nacht schlafe ich. Am Morgen, wenn die Sonne kommt, mache ich meine Blüte auf. Am Abend mache ich sie wieder zu.',
      qs: [{ q: 'Wann macht die Seerose ihre Blüte auf?', opts: ['am Morgen', 'am Abend', 'in der Nacht'], ok: 0 },
           { q: 'Was macht sie in der Nacht?', opts: ['Sie schwimmt.', 'Sie schläft.', 'Sie singt.'], ok: 1 }] },
    { id: 'sobrief11', lvl: 2, from: 'Die Kinder vom See', text: 'Hallo {name}! Wir treffen uns am Mittag an der Badestelle. Wir bauen eine große Sandburg. Bring einen Eimer und eine Schaufel mit!',
      qs: [{ q: 'Wo treffen sich die Kinder?', opts: ['an der Badestelle', 'am Steg', 'auf der Alm'], ok: 0 },
           { q: 'Was soll {name} für die Sandburg mitbringen?', opts: ['ein Handtuch und ein Brot', 'einen Eimer und eine Schaufel', 'einen Ball und einen Hut'], ok: 1 }] },
    { id: 'sobrief12', lvl: 2, from: 'Der Reiher', text: 'Hallo {name}! Ich stehe oft lange im flachen Wasser. Dabei bin ich ganz still. Wenn ein Fisch kommt, schnappe ich blitzschnell zu.',
      qs: [{ q: 'Wo steht der Reiher?', opts: ['im tiefen Wasser', 'im flachen Wasser', 'auf dem Dach'], ok: 1 },
           { q: 'Wie fängt er die Fische?', opts: ['blitzschnell', 'ganz langsam', 'mit einem Netz'], ok: 0 }] },
    { id: 'sobrief13', lvl: 3, from: 'Die Sennerin', text: 'Liebes Sommerkind, hier oben auf der Alm ist es schön. Die Kühe grasen auf der Wiese, und bald machen wir Heu. Wenn das Johannifeuer heruntergebrannt ist, komm mit deiner Familie zu uns herauf. Nimm feste Schuhe mit, denn der Weg ist steil. Deine Sennerin',
      qs: [{ q: 'Wo wohnt die Sennerin?', opts: ['am See', 'auf der Alm', 'im Dorf'], ok: 1 },
           { q: 'Wann soll {name} auf die Alm kommen?', opts: ['vor Johanni', 'nach dem Johannifeuer', 'im Winter'], ok: 1 },
           { q: 'Warum braucht man feste Schuhe?', opts: ['Der Weg ist steil.', 'Es schneit.', 'Die Schuhe sind schön.'], ok: 0 }] },
    { id: 'sobrief14', lvl: 3, from: 'Der Fischer', text: 'Hallo {name}! Morgen früh, wenn noch Nebel über dem See liegt, fahren wir hinaus. Zieh dir eine Jacke an, denn am Morgen ist es kühl auf dem Wasser. Wir holen die Netze ein, die ich am Abend ausgelegt habe.',
      qs: [{ q: 'Wann fahren sie hinaus?', opts: ['am Abend', 'früh am Morgen', 'am Mittag'], ok: 1 },
           { q: 'Warum braucht {name} eine Jacke?', opts: ['Es regnet.', 'Am Morgen ist es kühl.', 'Die Jacke ist neu.'], ok: 1 },
           { q: 'Wann hat der Fischer die Netze ausgelegt?', opts: ['am Abend', 'am Morgen', 'am Mittag'], ok: 0 }] },
    { id: 'sobrief15', lvl: 3, from: 'Das Glühwürmchen', text: 'Hallo {name}! Siehst du mein grünes Licht? Ich leuchte in den warmen Nächten um Johanni. Darum nennen mich manche auch Johanniswürmchen. Wenn du ganz still bist, setze ich mich vielleicht auf deine Hand.',
      qs: [{ q: 'Welche Farbe hat das Licht?', opts: ['rot', 'grün', 'blau'], ok: 1 },
           { q: 'Wie nennen manche das Glühwürmchen?', opts: ['Johanniswürmchen', 'Sternenkäfer', 'Nachtfalter'], ok: 0 },
           { q: 'Was muss {name} tun, damit es kommt?', opts: ['laut rufen', 'ganz still sein', 'schnell laufen'], ok: 1 }] },
    { id: 'sobrief16', lvl: 3, from: 'Die Kinder vom See', text: 'Hallo {name}! Letzte Woche war das Wasser noch kalt. Seitdem hat die Sonne jeden Tag geschienen, und nun ist es warm genug zum Baden. Wir gehen nach dem Mittagessen, und unsere Eltern kommen mit. Vergiss dein Handtuch nicht!',
      qs: [{ q: 'Warum ist das Wasser heute warm?', opts: ['Es hat geregnet.', 'Die Sonne hat geschienen.', 'Es ist Winter.'], ok: 1 },
           { q: 'Wann gehen die Kinder baden?', opts: ['vor dem Frühstück', 'nach dem Mittagessen', 'in der Nacht'], ok: 1 }] },
    { id: 'sobrief17', lvl: 3, from: 'Oma', text: 'Hallo {name}! Ich habe dir einen Kranz aus Johanniskraut gebunden. Johanniskraut blüht gelb, genau um Johanni herum. Häng den Kranz an deine Tür, wenn er getrocknet ist. Er soll dir einen guten Sommer bringen. Deine Oma',
      qs: [{ q: 'Welche Farbe haben die Blüten vom Johanniskraut?', opts: ['gelb', 'blau', 'weiß'], ok: 0 },
           { q: 'Wohin soll {name} den Kranz hängen?', opts: ['an den Baum', 'an die Tür', 'ins Wasser'], ok: 1 }] },
    { id: 'sobrief18', lvl: 3, from: 'Der Schwan', text: 'Hallo {name}! Ich bin der große weiße Vogel auf dem See. Im Frühling haben wir ein Nest im Schilf gebaut. Jetzt schwimmen unsere vier Jungen hinter uns her. Sie sind noch grau. Erst später werden sie weiß.',
      qs: [{ q: 'Wo haben die Schwäne ihr Nest gebaut?', opts: ['im Schilf', 'auf einem Baum', 'am Steg'], ok: 0 },
           { q: 'Welche Farbe haben die Jungen jetzt?', opts: ['weiß', 'grau', 'braun'], ok: 1 },
           { q: 'Wie viele Junge hat der Schwan?', opts: ['zwei', 'vier', 'sechs'], ok: 1 }] }
  ]);
})(window.L = window.L || {});

/* ---------- Etappe 5: Heuwiese und Almhütte ---------- */
(function (L) {
  'use strict';
  var C = L.content;
  function add(typ, place, list) {
    C[typ] = C[typ] || [];
    list.forEach(function (x) { x.place = place; C[typ].push(x); });
  }

  /* ----- Heuwiese: Körbe sortieren ----- */
  add('sortier', 'so_heuwiese', [
    { id: 'sosortier1', lvl: 1, cats: [{ t: 'Tiere', e: '🐾' }, { t: 'Pflanzen', e: '🌿' }],
      words: [{ w: 'Kuh', c: 0 }, { w: 'Grille', c: 0 }, { w: 'Hase', c: 0 }, { w: 'Klee', c: 1 }, { w: 'Gras', c: 1 }, { w: 'Mohn', c: 1 }] },
    { id: 'sosortier2', lvl: 1, cats: [{ t: 'Zum Heumachen', e: '🌾' }, { t: 'Zum Essen', e: '🍞' }],
      words: [{ w: 'Rechen', c: 0 }, { w: 'Heugabel', c: 0 }, { w: 'Sense', c: 0 }, { w: 'Brot', c: 1 }, { w: 'Käse', c: 1 }, { w: 'Butter', c: 1 }] },
    { id: 'sosortier3', lvl: 1, cats: [{ t: 'Warm', e: '☀️' }, { t: 'Kalt', e: '❄️' }],
      words: [{ w: 'Sonne', c: 0 }, { w: 'Feuer', c: 0 }, { w: 'Sommer', c: 0 }, { w: 'Schnee', c: 1 }, { w: 'Eis', c: 1 }, { w: 'Winter', c: 1 }] },
    { id: 'sosortier4', lvl: 1, cats: [{ t: 'Fliegt', e: '🦋' }, { t: 'Kriecht', e: '🐌' }],
      words: [{ w: 'Biene', c: 0 }, { w: 'Vogel', c: 0 }, { w: 'Schmetterling', c: 0 }, { w: 'Schnecke', c: 1 }, { w: 'Wurm', c: 1 }, { w: 'Raupe', c: 1 }] },
    { id: 'sosortier5', lvl: 1, cats: [{ t: 'Laut', e: '📣' }, { t: 'Leise', e: '🤫' }],
      words: [{ w: 'Donner', c: 0 }, { w: 'Kuhglocke', c: 0 }, { w: 'Hahn', c: 0 }, { w: 'Feder', c: 1 }, { w: 'Wolke', c: 1 }, { w: 'Schmetterling', c: 1 }] },
    { id: 'sosortier6', lvl: 1, cats: [{ t: 'Rot', e: '🍒' }, { t: 'Gelb', e: '🌻' }],
      words: [{ w: 'Kirsche', c: 0 }, { w: 'Mohn', c: 0 }, { w: 'Erdbeere', c: 0 }, { w: 'Butterblume', c: 1 }, { w: 'Löwenzahn', c: 1 }, { w: 'Sonne', c: 1 }] },
    { id: 'sosortier7', lvl: 1, cats: [{ t: 'Am Himmel', e: '☁️' }, { t: 'Auf der Erde', e: '🌱' }],
      words: [{ w: 'Wolke', c: 0 }, { w: 'Sonne', c: 0 }, { w: 'Mond', c: 0 }, { w: 'Stein', c: 1 }, { w: 'Gras', c: 1 }, { w: 'Wurm', c: 1 }] },
    { id: 'sosortier8', lvl: 2, cats: [{ t: 'Gras und Heu', e: '🌾' }, { t: 'Milch', e: '🥛' }],
      words: [{ w: 'mähen', c: 0 }, { w: 'wenden', c: 0 }, { w: 'rechen', c: 0 }, { w: 'aufladen', c: 0 }, { w: 'melken', c: 1 }, { w: 'buttern', c: 1 }, { w: 'trinken', c: 1 }, { w: 'kochen', c: 1 }] },
    { id: 'sosortier9', lvl: 2, cats: [{ t: 'Wiesenblumen', e: '🌼' }, { t: 'Gemüse', e: '🥕' }],
      words: [{ w: 'Margerite', c: 0 }, { w: 'Glockenblume', c: 0 }, { w: 'Kornblume', c: 0 }, { w: 'Klee', c: 0 }, { w: 'Möhre', c: 1 }, { w: 'Kohl', c: 1 }, { w: 'Bohne', c: 1 }, { w: 'Salat', c: 1 }] },
    { id: 'sosortier10', lvl: 2, cats: [{ t: 'Tiere auf der Alm', e: '🐄' }, { t: 'Tiere im See', e: '🐟' }],
      words: [{ w: 'Kuh', c: 0 }, { w: 'Ziege', c: 0 }, { w: 'Murmeltier', c: 0 }, { w: 'Gämse', c: 0 }, { w: 'Barsch', c: 1 }, { w: 'Hecht', c: 1 }, { w: 'Krebs', c: 1 }, { w: 'Kaulquappe', c: 1 }] },
    { id: 'sosortier11', lvl: 2, cats: [{ t: 'Morgen', e: '🌅' }, { t: 'Abend', e: '🌙' }],
      words: [{ w: 'Sonnenaufgang', c: 0 }, { w: 'Morgentau', c: 0 }, { w: 'Frühstück', c: 0 }, { w: 'Hahnenschrei', c: 0 }, { w: 'Sonnenuntergang', c: 1 }, { w: 'Abendbrot', c: 1 }, { w: 'Sterne', c: 1 }, { w: 'Mondschein', c: 1 }] },
    { id: 'sosortier12', lvl: 2, cats: [{ t: 'Aus Holz', e: '🌳' }, { t: 'Aus Metall', e: '🔔' }],
      words: [{ w: 'Holzrechen', c: 0 }, { w: 'Melkschemel', c: 0 }, { w: 'Butterfass', c: 0 }, { w: 'Schindel', c: 0 }, { w: 'Kuhglocke', c: 1 }, { w: 'Kupferkessel', c: 1 }, { w: 'Nagel', c: 1 }, { w: 'Hufeisen', c: 1 }] },
    { id: 'sosortier13', lvl: 2, cats: [{ t: 'Sommer', e: '☀️' }, { t: 'Winter', e: '❄️' }],
      words: [{ w: 'Heuernte', c: 0 }, { w: 'Kirschen', c: 0 }, { w: 'baden', c: 0 }, { w: 'Johanni', c: 0 }, { w: 'Schlitten', c: 1 }, { w: 'Schneemann', c: 1 }, { w: 'Eiszapfen', c: 1 }, { w: 'Advent', c: 1 }] },
    { id: 'sosortier14', lvl: 2, cats: [{ t: 'Kräuter', e: '🌿' }, { t: 'Bäume', e: '🌳' }],
      words: [{ w: 'Thymian', c: 0 }, { w: 'Minze', c: 0 }, { w: 'Salbei', c: 0 }, { w: 'Kamille', c: 0 }, { w: 'Lärche', c: 1 }, { w: 'Fichte', c: 1 }, { w: 'Kirschbaum', c: 1 }, { w: 'Ahorn', c: 1 }] },
    { id: 'sosortier15', lvl: 3, cats: [{ t: 'Von der Kuh', e: '🐄' }, { t: 'Von der Biene', e: '🐝' }, { t: 'Vom Schaf', e: '🐑' }],
      words: [{ w: 'Milch', c: 0 }, { w: 'Butter', c: 0 }, { w: 'Sahne', c: 0 }, { w: 'Honig', c: 1 }, { w: 'Wachs', c: 1 }, { w: 'Wolle', c: 2 }, { w: 'Schaffell', c: 2 }, { w: 'Lammfell', c: 2 }] },
    { id: 'sosortier16', lvl: 3, cats: [{ t: 'Wiese', e: '🌼' }, { t: 'Wald', e: '🌲' }, { t: 'See', e: '🌊' }],
      words: [{ w: 'Heuschrecke', c: 0 }, { w: 'Margerite', c: 0 }, { w: 'Klee', c: 0 }, { w: 'Specht', c: 1 }, { w: 'Fichte', c: 1 }, { w: 'Eichhörnchen', c: 1 }, { w: 'Seerose', c: 2 }, { w: 'Hecht', c: 2 }] },
    { id: 'sosortier17', lvl: 3, cats: [{ t: 'Sonne', e: '☀️' }, { t: 'Regen', e: '🌧️' }, { t: 'Gewitter', e: '⛈️' }],
      words: [{ w: 'Hitze', c: 0 }, { w: 'Sonnenhut', c: 0 }, { w: 'Pfütze', c: 1 }, { w: 'Regenschirm', c: 1 }, { w: 'Tropfen', c: 1 }, { w: 'Blitz', c: 2 }, { w: 'Donner', c: 2 }, { w: 'Wetterleuchten', c: 2 }] },
    { id: 'sosortier18', lvl: 3, cats: [{ t: 'Fischer', e: '🎣' }, { t: 'Senner', e: '🐄' }, { t: 'Imker', e: '🐝' }],
      words: [{ w: 'Netz', c: 0 }, { w: 'Kahn', c: 0 }, { w: 'Angel', c: 0 }, { w: 'Melkeimer', c: 1 }, { w: 'Käsekessel', c: 1 }, { w: 'Kuhglocke', c: 1 }, { w: 'Bienenstock', c: 2 }, { w: 'Wabe', c: 2 }] },
    { id: 'sosortier19', lvl: 3, cats: [{ t: 'Blau', e: '💙' }, { t: 'Gelb', e: '💛' }, { t: 'Weiß', e: '🤍' }],
      words: [{ w: 'Kornblume', c: 0 }, { w: 'Glockenblume', c: 0 }, { w: 'Vergissmeinnicht', c: 0 }, { w: 'Butterblume', c: 1 }, { w: 'Arnika', c: 1 }, { w: 'Löwenzahn', c: 1 }, { w: 'Margerite', c: 2 }, { w: 'Seerose', c: 2 }] },
    { id: 'sosortier20', lvl: 3, cats: [{ t: 'zwei Beine', e: '🐓' }, { t: 'vier Beine', e: '🐄' }, { t: 'sechs Beine', e: '🐞' }],
      words: [{ w: 'Huhn', c: 0 }, { w: 'Bussard', c: 0 }, { w: 'Kuh', c: 1 }, { w: 'Ziege', c: 1 }, { w: 'Murmeltier', c: 1 }, { w: 'Käfer', c: 2 }, { w: 'Heuschrecke', c: 2 }, { w: 'Biene', c: 2 }] }
  ]);

  /* ----- Heuwiese: Wörter-Werkstatt ----- */
  add('kompo', 'so_heuwiese', [
    { id: 'sokompo1', lvl: 1, parts: ['Heu', 'wagen'], w: 'Heu|wa|gen', e: '🌾' },
    { id: 'sokompo2', lvl: 1, parts: ['Heu', 'boden'], w: 'Heu|bo|den' },
    { id: 'sokompo3', lvl: 1, parts: ['Kuh', 'stall'], w: 'Kuh|stall', e: '🐄' },
    { id: 'sokompo4', lvl: 1, parts: ['Berg', 'wiese'], w: 'Berg|wie|se', e: '⛰️' },
    { id: 'sokompo5', lvl: 1, parts: ['Gras', 'halm'], w: 'Gras|halm', e: '🌱' },
    { id: 'sokompo6', lvl: 1, parts: ['Heu', 'haufen'], w: 'Heu|hau|fen', e: '🌾' },
    { id: 'sokompo7', lvl: 1, parts: ['Milch', 'kanne'], w: 'Milch|kan|ne', e: '🥛' },
    { id: 'sokompo8', lvl: 1, parts: ['Holz', 'rechen'], w: 'Holz|re|chen' },
    { id: 'sokompo9', lvl: 2, parts: ['Heu', 'schrecke'], w: 'Heu|schre|cke', e: '🦗', tip: 'Lies jeden Teil für sich: Heu und Schrecke. Die Heuschrecke springt im Heu und im Gras herum.' },
    { id: 'sokompo10', lvl: 2, parts: ['Kuh', 'glocke'], w: 'Kuh|glo|cke', e: '🔔' },
    { id: 'sokompo11', lvl: 2, parts: ['Klee', 'blatt'], w: 'Klee|blatt', e: '☘️' },
    { id: 'sokompo12', lvl: 2, parts: ['Heu', 'gabel'], w: 'Heu|ga|bel' },
    { id: 'sokompo13', lvl: 2, parts: ['Korn', 'blume'], w: 'Korn|blu|me' },
    { id: 'sokompo14', lvl: 2, parts: ['Mohn', 'blume'], w: 'Mohn|blu|me', e: '🌺' },
    { id: 'sokompo15', lvl: 2, parts: ['Gras', 'hüpfer'], w: 'Gras|hüp|fer', e: '🦗' },
    { id: 'sokompo16', lvl: 2, parts: ['Sommer', 'wiese'], w: 'Som|mer|wie|se', e: '🌼' },
    { id: 'sokompo17', lvl: 3, parts: ['Sommer', 'gewitter'], w: 'Som|mer|ge|wit|ter', e: '⛈️', decoy: ['Winter'] },
    { id: 'sokompo18', lvl: 3, parts: ['Heu', 'ernte'], w: 'Heu|ern|te', e: '🌾', decoy: ['Ente'] },
    { id: 'sokompo19', lvl: 3, parts: ['Glocken', 'blume'], w: 'Glo|cken|blu|me', decoy: ['Socken'] },
    { id: 'sokompo20', lvl: 3, parts: ['Berg', 'bauern', 'hof'], w: 'Berg|bau|ern|hof', e: '🏡', decoy: ['Burg'] },
    { id: 'sokompo21', lvl: 3, parts: ['Wiesen', 'salbei'], w: 'Wie|sen|sal|bei', decoy: ['Riesen'] },
    { id: 'sokompo22', lvl: 3, parts: ['Johannis', 'kraut'], w: 'Jo|han|nis|kraut', decoy: ['Kraft'] }
  ]);

  /* ----- Heuwiese: Was kommt zuerst? ----- */
  add('folge', 'so_heuwiese', [
    { id: 'sofolge1', lvl: 1, steps: ['Der Senner mäht das Gras.', 'Die Sonne trocknet es.', 'Nun ist es Heu.'] },
    { id: 'sofolge2', lvl: 1, steps: ['Die Kuh frisst Kräuter auf der Alm.', 'Am Abend gibt sie Milch.', 'Wir trinken die Milch.'] },
    { id: 'sofolge3', lvl: 1, steps: ['Dunkle Wolken kommen.', 'Es blitzt und donnert.', 'Dann regnet es.'] },
    { id: 'sofolge4', lvl: 1, steps: ['Am Morgen geht die Sonne auf.', 'Der Tau glitzert im Gras.', 'Später ist das Gras trocken.'] },
    { id: 'sofolge5', lvl: 1, steps: ['Ich pflücke eine Blume.', 'Ich stelle sie ins Glas.', 'Sie duftet im Zimmer.'] },
    { id: 'sofolge6', lvl: 1, steps: ['Wir laden das Heu auf.', 'Der Wagen fährt zur Scheune.', 'Das Heu kommt auf den Boden.'] },
    { id: 'sofolge7', lvl: 1, steps: ['Die Kirsche ist grün.', 'Dann wird sie rot.', 'Jetzt pflücke ich sie.'] },
    { id: 'sofolge8', lvl: 2, steps: ['Am Morgen mäht der Senner das nasse Gras.', 'Am Mittag wenden wir es mit dem Rechen.', 'Am nächsten Tag ist das Heu trocken.'] },
    { id: 'sofolge9', lvl: 2, steps: ['Zuerst rechen wir das Heu zusammen.', 'Dann laden wir es auf den Wagen.', 'Zum Schluss fährt der Wagen zur Scheune.'] },
    { id: 'sofolge10', lvl: 2, steps: ['Die Biene fliegt zur Kleeblüte.', 'Sie trinkt den süßen Nektar.', 'Mit vollem Bauch fliegt sie heim.'] },
    { id: 'sofolge11', lvl: 2, steps: ['Am Abend melkt der Senner die Kühe.', 'Er trägt die Milch in die Hütte.', 'Am Morgen macht die Sennerin daraus Käse.'] },
    { id: 'sofolge12', lvl: 2, steps: ['Ein Blitz zuckt über den Himmel.', 'Kurz danach rollt der Donner.', 'Dann prasselt der Regen auf das Dach.'] },
    { id: 'sofolge13', lvl: 2, steps: ['Wir pflücken Blumen auf der Wiese.', 'Wir binden sie zu einem Kranz.', 'Dann setzen wir den Kranz auf.'] },
    { id: 'sofolge14', lvl: 2, steps: ['Im Frühling wächst das Gras.', 'Im Sommer machen wir Heu.', 'Im Winter fressen die Kühe das Heu im Stall.'] },
    { id: 'sofolge15', lvl: 3, steps: ['Der Senner schärft die Sense mit einem Wetzstein.', 'Dann mäht er die Wiese in langen Reihen.', 'Die Sonne trocknet das Gras, und alle wenden es.', 'Nach zwei Tagen ist aus dem Gras duftendes Heu geworden.'] },
    { id: 'sofolge16', lvl: 3, steps: ['Hinter dem Berg ziehen dunkle Wolken auf.', 'Alle rechen schnell das Heu zusammen.', 'Der volle Wagen rollt in die Scheune.', 'Kaum ist das Tor zu, fallen die ersten Tropfen.'] },
    { id: 'sofolge17', lvl: 3, steps: ['Die Raupe frisst viele Blätter.', 'Dann spinnt sie sich in eine Hülle ein.', 'Nach einiger Zeit schlüpft ein Schmetterling.', 'Er trocknet seine Flügel und fliegt davon.'] },
    { id: 'sofolge18', lvl: 3, steps: ['Am Morgen öffnet der Senner das Stalltor.', 'Die Kühe laufen mit läutenden Glocken auf die Weide.', 'Den ganzen Tag fressen sie Gras und Kräuter.', 'Am Abend holt er sie zum Melken in den Stall.'] },
    { id: 'sofolge19', lvl: 3, steps: ['Im Herbst pflügt der Bauer den Acker.', 'Danach sät er die Körner.', 'Im Sommer ist das Korn reif und golden.', 'Nun wird es geerntet und gedroschen.'] },
    { id: 'sofolge20', lvl: 3, steps: ['Am Mittag steht die Sonne hoch, und es ist heiß.', 'Die Kinder legen sich in den Schatten der Linde.', 'Am Abend wird es endlich kühler.', 'Dann gehen sie barfuß über die Wiese nach Hause.'] }
  ]);

  /* ----- Almhütte: Rezepte ----- */
  add('rezept', 'so_huette', [
    { id: 'sorezept1', lvl: 1, title: 'Tomatenbrot', text: 'Wir brauchen Brot, Butter und eine Tomate.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'tomate', e: '🍅', label: 'Tomate' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'ei', e: '🥚', label: 'Ei' }],
      need: ['brot', 'butter', 'tomate'] },
    { id: 'sorezept2', lvl: 1, title: 'Obstschale', text: 'Wir brauchen Kirschen und Erdbeeren.',
      things: [{ id: 'kirsche', e: '🍒', label: 'Kirschen' }, { id: 'erdbeere', e: '🍓', label: 'Erdbeeren' }, { id: 'moehre', e: '🥕', label: 'Möhre' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'brot', e: '🍞', label: 'Brot' }],
      need: ['kirsche', 'erdbeere'] },
    { id: 'sorezept3', lvl: 1, title: 'Apfel mit Honig', text: 'Wir brauchen einen Apfel und Honig.',
      things: [{ id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'milch', e: '🥛', label: 'Milch' }],
      need: ['apfel', 'honig'] },
    { id: 'sorezept4', lvl: 1, title: 'Käsebrot', text: 'Wir brauchen Brot und Käse.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'kirsche', e: '🍒', label: 'Kirschen' }, { id: 'milch', e: '🥛', label: 'Milch' }],
      need: ['brot', 'kaese'] },
    { id: 'sorezept5', lvl: 1, title: 'Kräuterbutter', text: 'Wir brauchen Butter, Kräuter und Salz.',
      things: [{ id: 'butter', e: '🧈', label: 'Butter' }, { id: 'kraeuter', e: '🌿', label: 'Kräuter' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'erdbeere', e: '🍓', label: 'Erdbeeren' }, { id: 'ei', e: '🥚', label: 'Ei' }],
      need: ['butter', 'kraeuter', 'salz'] },
    { id: 'sorezept6', lvl: 1, title: 'Gurkensalat', text: 'Wir brauchen eine Gurke und eine Zwiebel.',
      things: [{ id: 'gurke', e: '🥒', label: 'Gurke' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'kirsche', e: '🍒', label: 'Kirschen' }, { id: 'brot', e: '🍞', label: 'Brot' }],
      need: ['gurke', 'zwiebel'] },
    { id: 'sorezept7', lvl: 2, title: 'Frühstück auf der Alm', text: 'Auf den Tisch kommen Brot, Butter, Käse und Milch.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'tomate', e: '🍅', label: 'Tomate' }],
      need: ['brot', 'butter', 'kaese', 'milch'] },
    { id: 'sorezept8', lvl: 2, title: 'Holunderwasser', text: 'Wir legen Holunderblüten und eine Zitrone in kaltes Wasser.',
      things: [{ id: 'holunder', e: '🌼', label: 'Holunderblüten' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }],
      need: ['holunder', 'zitrone', 'wasser'] },
    { id: 'sorezept9', lvl: 2, title: 'Kirschkompott', text: 'Wir kochen die Kirschen mit etwas Wasser und Honig.',
      things: [{ id: 'kirsche', e: '🍒', label: 'Kirschen' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'salz', e: '🧂', label: 'Salz' }],
      need: ['kirsche', 'wasser', 'honig'] },
    { id: 'sorezept10', lvl: 2, title: 'Bratkartoffeln', text: 'In die Pfanne kommen Kartoffeln, Zwiebeln, Butter und Salz.',
      things: [{ id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebeln' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'kirsche', e: '🍒', label: 'Kirschen' }],
      need: ['kartoffel', 'zwiebel', 'butter', 'salz'] },
    { id: 'sorezept11', lvl: 2, title: 'Pfannkuchen', text: 'Wir rühren Mehl, Milch und zwei Eier zu einem Teig.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'ei', e: '🥚', label: 'Eier' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'gurke', e: '🥒', label: 'Gurke' }],
      need: ['mehl', 'milch', 'ei'] },
    { id: 'sorezept12', lvl: 2, title: 'Pilzpfanne', text: 'Die Pfifferlinge hat der Senner gesammelt, denn er kennt die Pilze genau. Wir braten sie mit Zwiebeln und Kräutern in Butter.',
      things: [{ id: 'pilz', e: '🍄', label: 'Pilze' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebeln' }, { id: 'kraeuter', e: '🌿', label: 'Kräuter' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      need: ['pilz', 'zwiebel', 'kraeuter', 'butter'] },
    { id: 'sorezept13', lvl: 3, title: 'Käsespätzle', text: 'Für Käsespätzle brauchen wir Mehl und Eier. Darüber kommen Käse und gebratene Zwiebeln. Milch brauchen wir heute nicht.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'ei', e: '🥚', label: 'Eier' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebeln' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      need: ['mehl', 'ei', 'kaese', 'zwiebel'] },
    { id: 'sorezept14', lvl: 3, title: 'Kräutertee', text: 'Wir pflücken Minze und Kamille. Dann gießen wir heißes Wasser darüber. Zum Schluss rühren wir einen Löffel Honig hinein.',
      things: [{ id: 'minze', e: '🌿', label: 'Minze' }, { id: 'kamille', e: '🌼', label: 'Kamille' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'milch', e: '🥛', label: 'Milch' }],
      need: ['minze', 'kamille', 'wasser', 'honig'] },
    { id: 'sorezept15', lvl: 3, title: 'Brotzeit für den Gipfel', text: 'Der Senner packt Brot und Käse in den Rucksack. Dazu kommen zwei Äpfel. Die Milch lässt er in der Hütte, denn sonst wird sie warm.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'butter', e: '🧈', label: 'Butter' }],
      need: ['brot', 'kaese', 'apfel'] },
    { id: 'sorezept16', lvl: 3, title: 'Sommersalat', text: 'In die Schüssel kommen Salat, Gurke und Tomaten. Die Zwiebel lassen wir heute weg.',
      things: [{ id: 'salat', e: '🥬', label: 'Salat' }, { id: 'gurke', e: '🥒', label: 'Gurke' }, { id: 'tomate', e: '🍅', label: 'Tomaten' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }],
      need: ['salat', 'gurke', 'tomate'] },
    { id: 'sorezept17', lvl: 3, title: 'Erdbeermilch', text: 'Wir zerdrücken Erdbeeren mit der Gabel und gießen kalte Milch dazu. Ein wenig Honig macht sie süß.',
      things: [{ id: 'erdbeere', e: '🍓', label: 'Erdbeeren' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'kirsche', e: '🍒', label: 'Kirschen' }, { id: 'kaese', e: '🧀', label: 'Käse' }],
      need: ['erdbeere', 'milch', 'honig'] },
    { id: 'sorezept18', lvl: 3, title: 'Frische Butter', text: 'Wir füllen Sahne in ein Glas und schütteln lange, bis Butter entsteht. Dazu gibt es frisches Brot und eine Prise Salz.',
      things: [{ id: 'sahne', e: '🥛', label: 'Sahne' }, { id: 'brot', e: '🍞', label: 'Brot' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      need: ['sahne', 'brot', 'salz'] }
  ]);

  /* ----- Almhütte: W-Fragen ----- */
  add('wfrage', 'so_huette', [
    { id: 'sowfrage1', lvl: 1, text: 'Die Hütte ist aus Holz. Sie steht auf der Alm.', q: 'Woraus ist die Hütte?', a: ['Holz'] },
    { id: 'sowfrage2', lvl: 1, text: 'Die Sennerin macht Käse. Dafür braucht sie Milch.', q: 'Was braucht die Sennerin?', a: ['Milch'] },
    { id: 'sowfrage3', lvl: 1, text: 'Auf dem Dach liegen Steine. Sie sind schwer.', q: 'Was liegt auf dem Dach?', a: ['Steine'] },
    { id: 'sowfrage4', lvl: 1, text: 'Der Senner hat einen Hund. Der Hund heißt Strupp.', q: 'Wie heißt der Hund?', a: ['Strupp'] },
    { id: 'sowfrage5', lvl: 1, text: 'Die Kuh heißt Rosa. Sie hat eine große Glocke.', q: 'Was hat die Kuh?', a: ['Glocke'] },
    { id: 'sowfrage6', lvl: 1, text: 'Am Abend melkt der Senner. Die Milch kommt in den Eimer.', q: 'Wohin kommt die Milch?', a: ['Eimer'] },
    { id: 'sowfrage7', lvl: 1, text: 'In der Hütte brennt ein Feuer. Darüber hängt ein Kessel.', q: 'Was hängt über dem Feuer?', a: ['Kessel'] },
    { id: 'sowfrage8', lvl: 1, text: 'Die Katze schläft auf der Bank vor der Hütte.', q: 'Wo schläft die Katze?', a: ['Bank'] },
    { id: 'sowfrage9', lvl: 2, text: 'Die Almhütte hat nur ein Zimmer. Darin stehen ein Tisch, eine Bank und ein Ofen. Geschlafen wird oben im Heu.', q: 'Wo wird geschlafen?', a: ['Heu'] },
    { id: 'sowfrage10', lvl: 2, text: 'Der Senner steht jeden Tag um fünf Uhr auf. Zuerst melkt er die Kühe. Dann frühstückt er.', q: 'Um wie viel Uhr steht der Senner auf?', a: ['fünf'] },
    { id: 'sowfrage11', lvl: 2, text: 'Die Käselaibe liegen im Keller. Dort ist es kühl und dunkel. Jede Woche dreht die Sennerin sie um.', q: 'Wo liegen die Käselaibe?', a: ['Keller'] },
    { id: 'sowfrage12', lvl: 2, text: 'Das Dach ist mit Schindeln gedeckt. Schindeln sind dünne Brettchen aus Lärchenholz.', q: 'Aus welchem Holz sind die Schindeln?', a: ['Lärchenholz'] },
    { id: 'sowfrage13', lvl: 2, text: 'Neben der Hütte steht ein Brunnen aus Holz. Das Wasser kommt direkt vom Berg. Es ist eiskalt.', q: 'Woher kommt das Wasser?', a: ['Berg'] },
    { id: 'sowfrage14', lvl: 2, text: 'Die Kühe bleiben den ganzen Sommer auf der Alm. Im Herbst ziehen sie hinunter ins Tal.', q: 'Wann ziehen die Kühe ins Tal?', a: ['Herbst'] },
    { id: 'sowfrage15', lvl: 2, text: 'Die Sennerin schneidet die dicke Milch mit einer Harfe. So heißt ein Werkzeug in der Käserei.', q: 'Womit schneidet die Sennerin die dicke Milch?', a: ['Harfe'] },
    { id: 'sowfrage16', lvl: 2, text: 'Zum Abendessen gibt es Brot, Käse und Buttermilch. Alle sitzen draußen auf der Bank.', q: 'Wo sitzen alle?', a: ['Bank', 'draußen'] },
    { id: 'sowfrage17', lvl: 3, text: 'Die Almhütte ist über hundert Jahre alt. Ihre Wände sind aus dicken Balken. Zwischen die Balken hat man Moos gestopft. So bleibt der Wind draußen.', q: 'Was steckt zwischen den Balken?', a: ['Moos'] },
    { id: 'sowfrage18', lvl: 3, text: 'Damit der Sturm die Schindeln nicht wegweht, liegen schwere Steine auf dem Dach. Der Senner hat sie selbst vom Bach heraufgetragen.', q: 'Woher hat der Senner die Steine?', a: ['Bach'] },
    { id: 'sowfrage19', lvl: 3, text: 'Für einen großen Käselaib braucht man sehr viel Milch. Aus hundert Litern Milch werden nur etwa zehn Kilo Käse.', q: 'Wie viele Kilo Käse werden aus hundert Litern Milch?', a: ['zehn'] },
    { id: 'sowfrage20', lvl: 3, text: 'Am Morgen bringt der Senner die Milch zur Sennerin. Sie gießt sie in den Kupferkessel. Über dem Feuer wird die Milch langsam warm. Dann gibt die Sennerin Lab dazu, und die Milch wird dick.', q: 'Was macht die Milch dick?', a: ['Lab'] },
    { id: 'sowfrage21', lvl: 3, text: 'Die Kuh Rosa ist die Leitkuh. Sie geht immer vorne und trägt die größte Glocke. Die anderen Kühe folgen ihr.', q: 'Welche Kuh trägt die größte Glocke?', a: ['Rosa'] },
    { id: 'sowfrage22', lvl: 3, text: 'Wenn es abends kühl wird, heizt der Senner den Ofen mit Holz. Das Holz hat er im Frühling im Wald gesammelt und unter dem Vordach gestapelt.', q: 'Wo hat er das Holz gestapelt?', a: ['Vordach'] },
    { id: 'sowfrage23', lvl: 3, text: 'Die Hütte hat kleine Fenster. Im Winter liegt hier oben so viel Schnee, dass die Tür fast verschwindet. Dann ist niemand auf der Alm.', q: 'Wer ist im Winter auf der Alm?', a: ['niemand'] }
  ]);

  /* ----- Almhütte: Lies genau! ----- */
  add('genau', 'so_huette', [
    { id: 'sogenau1', lvl: 1, ok: 'Die Kuh hat eine Glocke.', no: ['Die Kuh hat eine Glucke.', 'Die Kur hat eine Glocke.'] },
    { id: 'sogenau2', lvl: 1, ok: 'Das Dach ist aus Holz.', no: ['Das Dach ist aus Hals.', 'Das Fach ist aus Holz.'] },
    { id: 'sogenau3', lvl: 1, ok: 'Der Senner melkt die Kuh.', no: ['Der Senner melkt die Kur.', 'Der Sender melkt die Kuh.'] },
    { id: 'sogenau4', lvl: 1, ok: 'Wir essen Käse.', no: ['Wir essen Kasse.', 'Wir messen Käse.'] },
    { id: 'sogenau5', lvl: 1, ok: 'Die Milch ist warm.', no: ['Die Milch ist Wurm.', 'Die Mich ist warm.'] },
    { id: 'sogenau6', lvl: 1, ok: 'Die Hütte steht am Berg.', no: ['Die Hütte steht am Burg.', 'Die Hüte steht am Berg.'] },
    { id: 'sogenau7', lvl: 1, ok: 'Der Hund bellt laut.', no: ['Der Hund hellt laut.', 'Der Mund bellt laut.'] },
    { id: 'sogenau8', lvl: 1, ok: 'Im Ofen brennt Holz.', no: ['Im Ofen brennt Hals.', 'Im Ofen rennt Holz.'] },
    { id: 'sogenau9', lvl: 2, ok: 'Die Sennerin rührt im Kessel.', no: ['Die Sennerin führt im Kessel.', 'Die Sennerin rührt im Sessel.'] },
    { id: 'sogenau10', lvl: 2, ok: 'Auf dem Dach liegen schwere Steine.', no: ['Auf dem Dach liegen schwere Sterne.', 'Auf dem Bach liegen schwere Steine.'] },
    { id: 'sogenau11', lvl: 2, ok: 'Der Käse reift im kühlen Keller.', no: ['Der Käse reift im kühlen Teller.', 'Der Käse reitet im kühlen Keller.'] },
    { id: 'sogenau12', lvl: 2, ok: 'Die Kühe grasen auf der Alm.', no: ['Die Kühe rasen auf der Alm.', 'Die Kühe grasen auf der Arm.'] },
    { id: 'sogenau13', lvl: 2, ok: 'Am Abend klingen die Glocken.', no: ['Am Abend klingen die Flocken.', 'Am Abend klinken die Glocken.'] },
    { id: 'sogenau14', lvl: 2, ok: 'Der Senner hackt Holz für den Ofen.', no: ['Der Senner hackt Holz für den Hafen.', 'Der Senner hackt Hals für den Ofen.'] },
    { id: 'sogenau15', lvl: 2, ok: 'Die Butter ist weich und gelb.', no: ['Die Butter ist weich und Geld.', 'Die Mutter ist weich und gelb.'] },
    { id: 'sogenau16', lvl: 3, ok: 'Die Schindeln liegen übereinander wie Fischschuppen.', no: ['Die Schindeln liegen übereinander wie Tischschuppen.', 'Die Schindeln fliegen übereinander wie Fischschuppen.'] },
    { id: 'sogenau17', lvl: 3, ok: 'Aus dem Kupferkessel steigt warmer Dampf.', no: ['Aus dem Kupferkessel steigt warmer Kampf.', 'Aus dem Kupferkessel steigt warmer Dampfer.'] },
    { id: 'sogenau18', lvl: 3, ok: 'Die Käselaibe werden jede Woche gewendet.', no: ['Die Käselaibe werden jede Woche gewedelt.', 'Die Käselaibe werden jede Wache gewendet.'] },
    { id: 'sogenau19', lvl: 3, ok: 'Der Brunnen vor der Hütte plätschert leise.', no: ['Der Brummen vor der Hütte plätschert leise.', 'Der Brunnen vor der Hütte plätschert Reise.'] },
    { id: 'sogenau20', lvl: 3, ok: 'Zwischen den Balken steckt weiches Moos.', no: ['Zwischen den Balken steckt weiches Moor.', 'Zwischen den Ballen steckt weiches Moos.'] },
    { id: 'sogenau21', lvl: 3, ok: 'Abends sitzen alle auf der Bank vor der Hütte.', no: ['Abends sitzen alle auf der Bank vor der Hüfte.', 'Abends schwitzen alle auf der Bank vor der Hütte.'] },
    { id: 'sogenau22', lvl: 3, ok: 'Der Senner schärft die Sense mit dem Wetzstein.', no: ['Der Senner schärft die Sense mit dem Netzstein.', 'Der Senner schärft die Senke mit dem Wetzstein.'] }
  ]);
})(window.L = window.L || {});

/* ---------- Etappe 6: Kräuterhang und Kirschbaum ---------- */
(function (L) {
  'use strict';
  var C = L.content;
  function add(typ, place, list) {
    C[typ] = C[typ] || [];
    list.forEach(function (x) { x.place = place; C[typ].push(x); });
  }

  /* ----- Kräuterhang: Paare finden ----- */
  add('paare', 'so_kraeuter', [
    { id: 'sopaare1', lvl: 1, kind: 'bild', pairs: [['Kuh', '🐄'], ['Biene', '🐝'], ['Blume', '🌼'], ['Sonne', '☀️'], ['Käse', '🧀']] },
    { id: 'sopaare2', lvl: 1, kind: 'gegenteil', pairs: [['hoch', 'tief'], ['heiß', 'kalt'], ['nah', 'fern'], ['lang', 'kurz'], ['rund', 'eckig']] },
    { id: 'sopaare3', lvl: 1, kind: 'reim', pairs: [['Kraut', 'laut'], ['Berg', 'Zwerg'], ['Tee', 'Klee'], ['Hut', 'gut'], ['Bach', 'Dach']] },
    { id: 'sopaare4', lvl: 1, kind: 'bild', pairs: [['Kirsche', '🍒'], ['Apfel', '🍎'], ['Pilz', '🍄'], ['Kräuter', '🌿'], ['Honig', '🍯']] },
    { id: 'sopaare5', lvl: 1, kind: 'gegenteil', pairs: [['auf', 'zu'], ['neu', 'alt'], ['breit', 'schmal'], ['stark', 'schwach'], ['hinauf', 'hinunter']] },
    { id: 'sopaare6', lvl: 1, kind: 'reim', pairs: [['Wiese', 'Brise'], ['Rose', 'Hose'], ['Kuh', 'Schuh'], ['Stein', 'Bein'], ['Wind', 'Kind']] },
    { id: 'sopaare7', lvl: 1, kind: 'bild', pairs: [['Schnecke', '🐌'], ['Käfer', '🐞'], ['Schmetterling', '🦋'], ['Grille', '🦗'], ['Vogel', '🐦']] },
    { id: 'sopaare8', lvl: 2, kind: 'gegenteil', pairs: [['steil', 'flach'], ['morgens', 'abends'], ['viel', 'wenig'], ['glatt', 'rau'], ['Licht', 'Schatten']] },
    { id: 'sopaare9', lvl: 2, kind: 'reim', pairs: [['Kamille', 'Brille'], ['Mücke', 'Brücke'], ['Feder', 'Leder'], ['Glocke', 'Socke'], ['Halme', 'Palme']] },
    { id: 'sopaare10', lvl: 2, kind: 'bild', pairs: [['Erdbeere', '🍓'], ['Zitrone', '🍋'], ['Tomate', '🍅'], ['Gurke', '🥒'], ['Zwiebel', '🧅']] },
    { id: 'sopaare11', lvl: 2, kind: 'gegenteil', pairs: [['sauber', 'schmutzig'], ['richtig', 'falsch'], ['eng', 'weit'], ['leicht', 'schwer'], ['offen', 'zu']] },
    { id: 'sopaare12', lvl: 2, kind: 'reim', pairs: [['Heu', 'treu'], ['Tau', 'blau'], ['Duft', 'Luft'], ['Hang', 'lang'], ['Moos', 'Floß']] },
    { id: 'sopaare13', lvl: 2, kind: 'bild', pairs: [['Glocke', '🔔'], ['Hütte', '🏠'], ['Berg', '⛰️'], ['Wolke', '☁️'], ['Blitz', '⚡']] },
    { id: 'sopaare14', lvl: 2, kind: 'gegenteil', pairs: [['bergauf', 'bergab'], ['drinnen', 'draußen'], ['vorne', 'hinten'], ['immer', 'nie'], ['links', 'rechts']] },
    { id: 'sopaare15', lvl: 3, kind: 'gegenteil', pairs: [['vorsichtig', 'leichtsinnig'], ['geduldig', 'ungeduldig'], ['fleißig', 'faul'], ['mutig', 'ängstlich'], ['fröhlich', 'traurig']] },
    { id: 'sopaare16', lvl: 3, kind: 'reim', pairs: [['Kräuterhang', 'Glockenklang'], ['Sonnenschein', 'Edelstein'], ['Morgentau', 'himmelblau'], ['Bienenhaus', 'Feldmaus'], ['Wiesenduft', 'Sommerluft']] },
    { id: 'sopaare17', lvl: 3, kind: 'bild', pairs: [['Sonnenblume', '🌻'], ['Kornähre', '🌾'], ['Fichte', '🌲'], ['Lindenbaum', '🌳'], ['Kleeblatt', '☘️']] },
    { id: 'sopaare18', lvl: 3, kind: 'gegenteil', pairs: [['Sonnenaufgang', 'Sonnenuntergang'], ['Gipfel', 'Tal'], ['Hitze', 'Kälte'], ['Frage', 'Antwort'], ['Ebbe', 'Flut']] },
    { id: 'sopaare19', lvl: 3, kind: 'reim', pairs: [['Libelle', 'Quelle'], ['Wolke', 'Molke'], ['Hummeln', 'tummeln'], ['Gewitter', 'Ritter'], ['Heuschrecke', 'Hecke']] },
    { id: 'sopaare20', lvl: 3, kind: 'gegenteil', pairs: [['finden', 'verlieren'], ['einatmen', 'ausatmen'], ['hinsetzen', 'aufstehen'], ['zuhören', 'erzählen'], ['anzünden', 'löschen']] }
  ]);

  /* ----- Kräuterhang: ie oder ei? ----- */
  add('ieei', 'so_kraeuter', [
    { id: 'soieei1', lvl: 1, w: 'Liege' }, { id: 'soieei2', lvl: 1, w: 'Kiel' }, { id: 'soieei3', lvl: 1, w: 'Riemen' },
    { id: 'soieei4', lvl: 1, w: 'Miete' }, { id: 'soieei5', lvl: 1, w: 'Kiepe' },
    { id: 'soieei6', lvl: 1, w: 'Seil' }, { id: 'soieei7', lvl: 1, w: 'Stein' }, { id: 'soieei8', lvl: 1, w: 'Ziege' },
    { id: 'soieei9', lvl: 1, w: 'Spiegel' }, { id: 'soieei10', lvl: 1, w: 'Steig' },
    { id: 'soieei11', lvl: 2, w: 'fliegen' }, { id: 'soieei12', lvl: 2, w: 'Kie|bitz' }, { id: 'soieei13', lvl: 2, w: 'Zie|gen|bock' },
    { id: 'soieei14', lvl: 2, w: 'Zie|gen|kä|se' }, { id: 'soieei15', lvl: 2, w: 'Grieß' },
    { id: 'soieei16', lvl: 2, w: 'Ei|dech|se' }, { id: 'soieei17', lvl: 2, w: 'A|mei|se' }, { id: 'soieei18', lvl: 2, w: 'Heim|weg' },
    { id: 'soieei19', lvl: 2, w: 'Gei|ßen|milch' }, { id: 'soieei20', lvl: 2, w: 'Stein|bock' },
    { id: 'soieei21', lvl: 3, w: 'Stieg|litz' }, { id: 'soieei22', lvl: 3, w: 'Lieb|stö|ckel' }, { id: 'soieei23', lvl: 3, w: 'Wie|sen|klee' },
    { id: 'soieei24', lvl: 3, w: 'Bie|nen|wa|be' }, { id: 'soieei25', lvl: 3, w: 'zierlich' },
    { id: 'soieei26', lvl: 3, w: 'Hei|del|bee|re' }, { id: 'soieei27', lvl: 3, w: 'Prei|sel|bee|re' }, { id: 'soieei28', lvl: 3, w: 'Sei|fen|bla|se' },
    { id: 'soieei29', lvl: 3, w: 'Lei|ter|wa|gen' }, { id: 'soieei30', lvl: 3, w: 'Ei|sen|kraut' }
  ]);

  /* ----- Kräuterhang: Blitzwort ----- */
  add('blitz', 'so_kraeuter', [
    { id: 'soblitz1', lvl: 1, w: 'Kraut', no: ['Kranz', 'Haut'] },
    { id: 'soblitz2', lvl: 1, w: 'Minze', no: ['Münze', 'Mieze'] },
    { id: 'soblitz3', lvl: 1, w: 'Tee', no: ['Teer', 'Fee'] },
    { id: 'soblitz4', lvl: 1, w: 'Hang', no: ['Hand', 'Gang'] },
    { id: 'soblitz5', lvl: 1, w: 'Duft', no: ['Luft', 'Dach'] },
    { id: 'soblitz6', lvl: 1, w: 'Biene', no: ['Bühne', 'Birne'] },
    { id: 'soblitz7', lvl: 1, w: 'Klee', no: ['Knie', 'Kleid'] },
    { id: 'soblitz8', lvl: 2, w: 'Salbei', no: ['Salbe', 'Salat', 'Saline'] },
    { id: 'soblitz9', lvl: 2, w: 'Hummel', no: ['Himmel', 'Hammel', 'Bummel'] },
    { id: 'soblitz10', lvl: 2, w: 'Arnika', no: ['Afrika', 'Arena', 'Harmonika'] },
    { id: 'soblitz11', lvl: 2, w: 'Kamille', no: ['Kapelle', 'Familie', 'Kamine'] },
    { id: 'soblitz12', lvl: 2, w: 'Kräuter', no: ['Kräfte', 'Kräne', 'Räuber'] },
    { id: 'soblitz13', lvl: 2, w: 'Sense', no: ['Senke', 'Sonne', 'Seele'] },
    { id: 'soblitz14', lvl: 2, w: 'Pflanze', no: ['Pfanne', 'Pflaume', 'Planke'] },
    { id: 'soblitz15', lvl: 3, w: 'Frauenmantel', no: ['Frauenschuh', 'Rabenmantel', 'Wintermantel'] },
    { id: 'soblitz16', lvl: 3, w: 'Kräutertee', no: ['Kräuterbeet', 'Früchtetee', 'Kräuterquark'] },
    { id: 'soblitz17', lvl: 3, w: 'Bergwiese', no: ['Bergziege', 'Bergriese', 'Waldwiese'] },
    { id: 'soblitz18', lvl: 3, w: 'Hummelnest', no: ['Hummelflug', 'Vogelnest', 'Himmelbett'] },
    { id: 'soblitz19', lvl: 3, w: 'Ringelblume', no: ['Ringelnatter', 'Glockenblume', 'Ringelreihen'] },
    { id: 'soblitz20', lvl: 3, w: 'Spitzwegerich', no: ['Spitzbogen', 'Breitwegerich', 'Spitzmaus'] }
  ]);

  /* ----- Kirschbaum: Lies und mal ----- */
  add('malen', 'so_kirsche', [
    { id: 'somalen1', lvl: 1, steps: [{ s: 'Mal den Apfel grün.', obj: 'apfel', color: 'gruen' }] },
    { id: 'somalen2', lvl: 1, steps: [{ s: 'Mal das Boot rot.', obj: 'boot', color: 'rot' }] },
    { id: 'somalen3', lvl: 1, steps: [{ s: 'Mal den Baum grün.', obj: 'baum', color: 'gruen' }] },
    { id: 'somalen4', lvl: 1, steps: [{ s: 'Mal den Vogel blau.', obj: 'vogel', color: 'blau' }] },
    { id: 'somalen5', lvl: 1, steps: [{ s: 'Mal die Blume rosa.', obj: 'blume', color: 'rosa' }] },
    { id: 'somalen6', lvl: 1, steps: [{ s: 'Mal den Pilz rot.', obj: 'pilz', color: 'rot' }] },
    { id: 'somalen7', lvl: 1, steps: [{ s: 'Mal das Haus braun.', obj: 'haus', color: 'braun' }] },
    { id: 'somalen8', lvl: 2, steps: [{ s: 'Der Kirschbaum hat grüne Blätter. Mal den Baum grün.', obj: 'baum', color: 'gruen' }, { s: 'Mal die Abendsonne orange.', obj: 'sonne', color: 'orange' }] },
    { id: 'somalen9', lvl: 2, steps: [{ s: 'Mal den Schmetterling blau.', obj: 'schmetterling', color: 'blau' }, { s: 'Mal die Blume gelb.', obj: 'blume', color: 'gelb' }] },
    { id: 'somalen10', lvl: 2, steps: [{ s: 'Der Spatz ist braun. Mal den Vogel braun.', obj: 'vogel', color: 'braun' }, { s: 'Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }] },
    { id: 'somalen11', lvl: 2, steps: [{ s: 'Mal das Tuch rot.', obj: 'tuch', color: 'rot' }, { s: 'Mal den Apfel gelb.', obj: 'apfel', color: 'gelb' }] },
    { id: 'somalen12', lvl: 2, steps: [{ s: 'Die Hütte ist aus Holz. Mal das Haus braun.', obj: 'haus', color: 'braun' }, { s: 'Mal den Mond gelb.', obj: 'mond', color: 'gelb' }] },
    { id: 'somalen13', lvl: 2, steps: [{ s: 'Mal die Birne grün.', obj: 'birne', color: 'gruen' }, { s: 'Mal das Herz rosa.', obj: 'herz', color: 'rosa' }] },
    { id: 'somalen14', lvl: 2, steps: [{ s: 'Mal den Fisch blau.', obj: 'fisch', color: 'blau' }, { s: 'Mal das Boot braun.', obj: 'boot', color: 'braun' }] },
    { id: 'somalen15', lvl: 3, steps: [{ s: 'Reife Kirschen sind rot. Mal das Herz in der Farbe von reifen Kirschen.', obj: 'herz', color: 'rot' }, { s: 'Mal das Blatt in der Farbe von frischem Gras.', obj: 'blatt', color: 'gruen' }] },
    { id: 'somalen16', lvl: 3, steps: [{ s: 'Die Sonne geht unter, und der Himmel glüht. Mal die Sonne orange.', obj: 'sonne', color: 'orange' }, { s: 'Der erste Stern am Abendhimmel leuchtet gelb. Mal ihn so an.', obj: 'stern', color: 'gelb' }] },
    { id: 'somalen17', lvl: 3, steps: [{ s: 'Auf dem Kirschbaum sitzt ein Vogel mit braunen Federn. Mal ihn so an.', obj: 'vogel', color: 'braun' }, { s: 'Der Baum ist nicht braun, sondern grün. Mal ihn richtig an.', obj: 'baum', color: 'gruen' }] },
    { id: 'somalen18', lvl: 3, steps: [{ s: 'Die Sennerin trägt ein Tuch, so blau wie eine Kornblume. Mal das Tuch.', obj: 'tuch', color: 'blau' }, { s: 'Ihr Apfel ist so gelb wie Butter. Mal den Apfel.', obj: 'apfel', color: 'gelb' }] },
    { id: 'somalen19', lvl: 3, steps: [{ s: 'Der Schmetterling ist so lila wie Lavendel. Mal ihn an.', obj: 'schmetterling', color: 'lila' }, { s: 'Er sitzt auf einer rosa Blume. Mal die Blume.', obj: 'blume', color: 'rosa' }, { s: 'Zum Schluss mal die Sonne gelb.', obj: 'sonne', color: 'gelb' }] },
    { id: 'somalen20', lvl: 3, steps: [{ s: 'Mal die Kerze so gelb wie Bienenwachs.', obj: 'kerze', color: 'gelb' }, { s: 'Mal den Pilz so braun wie den Waldboden.', obj: 'pilz', color: 'braun' }] }
  ]);

  /* ----- Kirschbaum: Stimmt das? ----- */
  add('rf', 'so_kirsche', [
    { id: 'sorf1', lvl: 1, s: 'Reife Kirschen sind rot.', r: true },
    { id: 'sorf2', lvl: 1, s: 'Kirschen wachsen in der Erde.', r: false, why: 'Kirschen wachsen am Baum.' },
    { id: 'sorf3', lvl: 1, s: 'Im Sommer ist es warm.', r: true },
    { id: 'sorf4', lvl: 1, s: 'Kühe legen Eier.', r: false, why: 'Kühe geben Milch. Eier legen die Hühner.' },
    { id: 'sorf5', lvl: 1, s: 'Eine Kirsche hat einen Kern.', r: true },
    { id: 'sorf6', lvl: 1, s: 'Im Sommer schneit es im Tal.', r: false, why: 'Schnee fällt im Tal im Winter.' },
    { id: 'sorf7', lvl: 1, s: 'Ein Star hat einen Schnabel.', r: true },
    { id: 'sorf8', lvl: 1, s: 'Ein Baum hat Wurzeln.', r: true },
    { id: 'sorf9', lvl: 2, s: 'Stare naschen gern Kirschen.', r: true },
    { id: 'sorf10', lvl: 2, s: 'Der Kirschbaum blüht im Herbst.', r: false, why: 'Der Kirschbaum blüht im Frühling, weiß und zart.' },
    { id: 'sorf11', lvl: 2, s: 'Aus Kirschen kann man Marmelade kochen.', r: true },
    { id: 'sorf12', lvl: 2, s: 'Bienen fliegen gern zu den Kirschblüten.', r: true },
    { id: 'sorf13', lvl: 2, s: 'Ein Kirschkern ist weich wie Butter.', r: false, why: 'Der Kern einer Kirsche ist ganz hart.' },
    { id: 'sorf14', lvl: 2, s: 'Im Sommer sind die Tage länger als im Winter.', r: true },
    { id: 'sorf15', lvl: 2, s: 'Ein Kirschbaum ist aus Stein.', r: false, why: 'Ein Kirschbaum ist aus Holz.' },
    { id: 'sorf16', lvl: 2, s: 'In warmen Sommernächten leuchten Glühwürmchen.', r: true },
    { id: 'sorf17', lvl: 3, s: 'Am Kirschbaum wachsen zuerst die Blüten und danach die Früchte.', r: true },
    { id: 'sorf18', lvl: 3, s: 'Aus einem Kirschkern kann ein neuer Kirschbaum wachsen.', r: true },
    { id: 'sorf19', lvl: 3, s: 'Kirschen werden im Dezember reif.', r: false, why: 'Kirschen werden im Sommer reif, meist im Juni und Juli.' },
    { id: 'sorf20', lvl: 3, s: 'Ohne Bienen und andere Insekten gäbe es viel weniger Kirschen.', r: true, why: 'Die Insekten tragen den Blütenstaub von Blüte zu Blüte. Nur dann wachsen Früchte.' },
    { id: 'sorf21', lvl: 3, s: 'Eine Kirsche hat viele kleine Kerne.', r: false, why: 'Eine Kirsche hat nur einen einzigen, harten Kern.' },
    { id: 'sorf22', lvl: 3, s: 'Der Specht klopft Löcher in Bäume und findet darin Insekten.', r: true },
    { id: 'sorf23', lvl: 3, s: 'Bei Gewitter ist man unter einem einzelnen Baum sicher.', r: false, why: 'Unter einem einzelnen Baum ist es bei Gewitter gefährlich. Geh lieber in ein Haus.' },
    { id: 'sorf24', lvl: 3, s: 'Der Holunder blüht im Frühsommer weiß.', r: true }
  ]);

  /* ----- Kirschbaum: Satztreppe ----- */
  add('treppe', 'so_kirsche', [
    { id: 'sotreppe1', lvl: 1, steps: ['Die Kirsche.', 'Die Kirsche ist rot.', 'Die rote Kirsche ist süß.'], check: { s: 'Die Kirsche ist blau.', r: false } },
    { id: 'sotreppe2', lvl: 1, steps: ['Der Baum.', 'Der Baum ist dicht.', 'Der dichte Baum wirft Schatten.'], check: { s: 'Der Baum ist dicht.', r: true } },
    { id: 'sotreppe3', lvl: 1, steps: ['Der Star.', 'Der Star singt.', 'Der Star singt im Baum.'], check: { s: 'Der Star singt im Keller.', r: false } },
    { id: 'sotreppe4', lvl: 1, steps: ['Die Leiter.', 'Die Leiter ist lang.', 'Die lange Leiter ist aus Holz.'], check: { s: 'Die Leiter ist aus Holz.', r: true } },
    { id: 'sotreppe5', lvl: 1, steps: ['Der Korb.', 'Der Korb ist voll.', 'Der Korb ist voll mit Kirschen.'], check: { s: 'Der Korb ist leer.', r: false } },
    { id: 'sotreppe6', lvl: 1, steps: ['Ich pflücke.', 'Ich pflücke Kirschen.', 'Ich pflücke rote Kirschen.'], check: { s: 'Die Kirschen sind rot.', r: true } },
    { id: 'sotreppe7', lvl: 1, steps: ['Die Sonne.', 'Die Sonne scheint.', 'Die Sonne scheint warm.'], check: { s: 'Die Sonne ist kalt.', r: false } },
    { id: 'sotreppe8', lvl: 2, steps: ['Der Kirschbaum.', 'Der Kirschbaum blüht.', 'Der Kirschbaum blüht weiß.', 'Im Frühling blüht der Kirschbaum weiß.'], check: { s: 'Der Kirschbaum blüht im Frühling.', r: true } },
    { id: 'sotreppe9', lvl: 2, steps: ['Die Stare.', 'Die Stare kommen.', 'Die Stare kommen in den Baum.', 'Die frechen Stare kommen in den Baum.'], check: { s: 'Die Stare bleiben weg.', r: false } },
    { id: 'sotreppe10', lvl: 2, steps: ['Die Kerne.', 'Die Kerne sind hart.', 'Die kleinen Kerne sind hart.', 'Die kleinen Kerne der Kirschen sind hart.'], check: { s: 'Die Kerne sind weich.', r: false } },
    { id: 'sotreppe11', lvl: 2, steps: ['Die Sennerin.', 'Die Sennerin kocht.', 'Die Sennerin kocht Marmelade.', 'Die Sennerin kocht Marmelade aus Kirschen.'], check: { s: 'Die Marmelade ist aus Kirschen.', r: true } },
    { id: 'sotreppe12', lvl: 2, steps: ['Der Ast.', 'Der Ast biegt sich.', 'Der volle Ast biegt sich.', 'Der volle Ast biegt sich tief nach unten.'], check: { s: 'Der Ast biegt sich nach oben.', r: false } },
    { id: 'sotreppe13', lvl: 2, steps: ['Die Bienen.', 'Die Bienen summen.', 'Die Bienen summen im Klee.', 'Unter dem Kirschbaum summen die Bienen im Klee.'], check: { s: 'Die Bienen sind im Klee.', r: true } },
    { id: 'sotreppe14', lvl: 2, steps: ['Wir sitzen.', 'Wir sitzen im Schatten.', 'Wir sitzen im Schatten vom Baum.', 'Wir sitzen im kühlen Schatten vom Kirschbaum.'], check: { s: 'Der Schatten ist kühl.', r: true } },
    { id: 'sotreppe15', lvl: 3, steps: ['Die Kirschen.', 'Die Kirschen werden reif.', 'Die Kirschen werden langsam reif.', 'Im Juli werden die Kirschen langsam reif.', 'Im Juli werden die Kirschen auf der Alm langsam reif.'], check: { s: 'Die Kirschen werden im Juli reif.', r: true } },
    { id: 'sotreppe16', lvl: 3, steps: ['Der Wind.', 'Der Wind rauscht.', 'Der Sommerwind rauscht.', 'Der Sommerwind rauscht in den Blättern.', 'Der laue Sommerwind rauscht leise in den grünen Blättern.'], check: { s: 'Der Wind ist eisig.', r: false } },
    { id: 'sotreppe17', lvl: 3, steps: ['Die Leiter.', 'Die Leiter steht.', 'Die Leiter steht am Baum.', 'Die Leiter steht fest am Stamm.', 'Die alte Leiter steht fest am Stamm des Kirschbaums.'], check: { s: 'Die Leiter wackelt am Stamm.', r: false } },
    { id: 'sotreppe18', lvl: 3, steps: ['Ein Star.', 'Ein Star pickt.', 'Ein Star pickt eine Kirsche.', 'Ein Star pickt eine reife Kirsche.', 'Ein frecher Star pickt die reifste Kirsche ganz oben.'], check: { s: 'Der Star pickt eine Kirsche ganz oben.', r: true } },
    { id: 'sotreppe19', lvl: 3, steps: ['Die Kerne.', 'Wir spucken die Kerne.', 'Wir spucken die Kerne ins Gras.', 'Wir spucken die Kerne in einer langen Reihe ins Gras.'], check: { s: 'Die Kerne landen im Gras.', r: true } },
    { id: 'sotreppe20', lvl: 3, steps: ['Der Baum.', 'Der Baum ist alt.', 'Der alte Baum ist krumm.', 'Der alte Baum ist krumm und knorrig.', 'Der alte Kirschbaum ist krumm und knorrig, aber voller Früchte.'], check: { s: 'Der Kirschbaum hat keine Früchte.', r: false } }
  ]);
})(window.L = window.L || {});

/* ---------- Etappe 7: Gipfelweg ---------- */
(function (L) {
  'use strict';
  var C = L.content;
  function add(typ, place, list) {
    C[typ] = C[typ] || [];
    list.forEach(function (x) { x.place = place; C[typ].push(x); });
  }

  /* ----- Gipfelweg: Rätsel ----- */
  add('raetsel', 'so_gipfel', [
    { id: 'soraetsel1', lvl: 1, lines: ['Ich bin hart und klar.', 'Ich glitzere im Berg.'], opts: [{ t: 'Bergkristall', e: '💎' }, { t: 'Wolke', e: '☁️' }, { t: 'Kuh', e: '🐄' }], ok: 0 },
    { id: 'soraetsel2', lvl: 1, lines: ['Ich bin hell und schnell.', 'Ich komme aus der Wolke.', 'Nach mir donnert es.'], opts: [{ t: 'Regen', e: '🌧️' }, { t: 'Blitz', e: '⚡' }, { t: 'Sonne', e: '☀️' }], ok: 1 },
    { id: 'soraetsel3', lvl: 1, lines: ['Ich trage eine Glocke.', 'Ich gebe Milch.'], opts: [{ t: 'Hund', e: '🐕' }, { t: 'Katze', e: '🐈' }, { t: 'Kuh', e: '🐄' }], ok: 2 },
    { id: 'soraetsel4', lvl: 1, lines: ['Ich bin weiß und weich.', 'Ich schwebe am Himmel.'], opts: [{ t: 'Wolke', e: '☁️' }, { t: 'Schaf', e: '🐑' }, { t: 'Berg', e: '⛰️' }], ok: 0 },
    { id: 'soraetsel5', lvl: 1, lines: ['Ich habe vier Beine und große Hörner.', 'Ich klettere auf steile Felsen.'], opts: [{ t: 'Fisch', e: '🐟' }, { t: 'Steinbock', e: '🐐' }, { t: 'Ente', e: '🦆' }], ok: 1 },
    { id: 'soraetsel6', lvl: 1, lines: ['Am Tag stehe ich hoch am Himmel.', 'Ich mache es hell und warm.'], opts: [{ t: 'Mond', e: '🌙' }, { t: 'Käse', e: '🧀' }, { t: 'Sonne', e: '☀️' }], ok: 2 },
    { id: 'soraetsel7', lvl: 1, lines: ['Ich hänge am Baum, oft zu zweit.', 'Ich bin rot und habe einen Kern.'], opts: [{ t: 'Kirsche', e: '🍒' }, { t: 'Gurke', e: '🥒' }, { t: 'Brot', e: '🍞' }], ok: 0 },
    { id: 'soraetsel8', lvl: 2, lines: ['Ich wohne in einem Bau unter der Wiese.', 'Wenn Gefahr kommt, pfeife ich laut.', 'Den Winter verschlafe ich.'], opts: [{ t: 'Murmeltier', e: '🐾' }, { t: 'Kuh', e: '🐄' }, { t: 'Adler', e: '🦅' }], ok: 0 },
    { id: 'soraetsel9', lvl: 2, lines: ['Ich bin ein großer Vogel.', 'Ich kreise hoch über den Gipfeln.', 'Mein Nest heißt Horst.'], opts: [{ t: 'Spatz', e: '🐦' }, { t: 'Adler', e: '🦅' }, { t: 'Ente', e: '🦆' }], ok: 1 },
    { id: 'soraetsel10', lvl: 2, lines: ['Ich bin aus Holz und habe ein Dach.', 'Im Sommer wohnt der Senner in mir.'], opts: [{ t: 'Boot', e: '⛵' }, { t: 'Zelt', e: '⛺' }, { t: 'Almhütte', e: '🏠' }], ok: 2 },
    { id: 'soraetsel11', lvl: 2, lines: ['Man sieht mich nicht, aber man hört mich.', 'Ich komme nach dem Blitz.', 'Ich rolle und grolle.'], opts: [{ t: 'Donner', e: '⛈️' }, { t: 'Regenbogen', e: '🌈' }, { t: 'Wind', e: '🌬️' }], ok: 0 },
    { id: 'soraetsel12', lvl: 2, lines: ['Ich habe viele Farben.', 'Ich komme, wenn Sonne und Regen sich treffen.', 'Ich bin ein bunter Bogen am Himmel.'], opts: [{ t: 'Blitz', e: '⚡' }, { t: 'Regenbogen', e: '🌈' }, { t: 'Stern', e: '⭐' }], ok: 1 },
    { id: 'soraetsel13', lvl: 2, lines: ['Ich bin ganz oben am Berg.', 'Von mir aus sieht man weit.', 'Oft steht ein Kreuz auf mir.'], opts: [{ t: 'Tal', e: '🏞️' }, { t: 'See', e: '🌊' }, { t: 'Gipfel', e: '⛰️' }], ok: 2 },
    { id: 'soraetsel14', lvl: 3, lines: ['Ich bin ein Stein, aber man kann durch mich hindurchsehen.', 'Ich wachse viele tausend Jahre im Berg.', 'Wenn die Sonne auf mich scheint, funkle ich.'], opts: [{ t: 'Bergkristall', e: '💎' }, { t: 'Eiszapfen', e: '🧊' }, { t: 'Wassertropfen', e: '💧' }], ok: 0 },
    { id: 'soraetsel15', lvl: 3, lines: ['Ich bin eine Blume der Berge.', 'Meine Blüte ist weiß und wollig wie ein kleiner Stern.', 'Ich wachse hoch oben zwischen den Felsen.'], opts: [{ t: 'Seerose', e: '🌸' }, { t: 'Edelweiß', e: '🌼' }, { t: 'Sonnenblume', e: '🌻' }], ok: 1 },
    { id: 'soraetsel16', lvl: 3, lines: ['Ich falle aus den Wolken, aber ich bin kein Regen.', 'Ich bin hart und rund wie kleine Perlen aus Eis.', 'Im Sommergewitter kann ich Blätter zerschlagen.'], opts: [{ t: 'Schnee', e: '❄️' }, { t: 'Blitz', e: '⚡' }, { t: 'Hagel', e: '🧊' }], ok: 2 },
    { id: 'soraetsel17', lvl: 3, lines: ['Am Morgen liege ich im Tal.', 'Ich bin weiß und feucht, aber man kann mich nicht greifen.', 'Wenn die Sonne kommt, verschwinde ich.'], opts: [{ t: 'Nebel', e: '🌫️' }, { t: 'Schnee', e: '❄️' }, { t: 'Wolle', e: '🧶' }], ok: 0 },
    { id: 'soraetsel18', lvl: 3, lines: ['Ich habe einen langen Stiel und eine scharfe, gebogene Klinge.', 'Der Senner schwingt mich am Morgen über die Wiese.', 'Danach liegt das Gras in langen Reihen.'], opts: [{ t: 'Löffel', e: '🥄' }, { t: 'Sense', e: '🌾' }, { t: 'Schere', e: '✂️' }], ok: 1 }
  ]);

  /* ----- Gipfelweg: Formen-Spur ----- */
  add('spur', 'so_gipfel', [
    { id: 'sospur1', lvl: 1, form: 'gerade', say: 'Fahr die gerade Linie nach, wie den Weg über die Almwiese. Danach lauf draußen eine gerade Linie.' },
    { id: 'sospur2', lvl: 1, form: 'bogen', say: 'Fahr den Bogen nach, rund wie der Regenbogen über dem Tal. Danach lauf draußen einen großen Bogen.' },
    { id: 'sospur3', lvl: 1, form: 'gerade', say: 'Fahr die Linie ganz langsam nach, wie einen Sonnenstrahl. Danach stell dich draußen ganz gerade hin, wie ein Baum.' },
    { id: 'sospur4', lvl: 1, form: 'bogen', say: 'Fahr den Bogen nach, so wie die Sonne über den Himmel wandert. Danach geh draußen einen weiten Bogen.' },
    { id: 'sospur5', lvl: 2, form: 'welle', say: 'Fahr die Welle nach, auf und ab, wie die Hügel der Alm. Danach lauf draußen eine Welle.' },
    { id: 'sospur6', lvl: 2, form: 'zacke', say: 'Fahr die Zacken nach, hinauf und hinunter, wie die Gipfel der Berge. Danach lauf draußen im Zickzack.' },
    { id: 'sospur7', lvl: 2, form: 'welle', say: 'Fahr die Welle nach, so wie der Wind über die Heuwiese streicht. Danach mach mit beiden Armen eine Welle.' },
    { id: 'sospur8', lvl: 2, form: 'zacke', say: 'Fahr die Zacken nach, hell und schnell wie ein Blitz. Danach spring draußen im Zickzack.' },
    { id: 'sospur9', lvl: 3, form: 'spirale', say: 'Fahr die Spirale nach, von außen nach innen, wie ein Weg, der sich um den Berg windet. Danach lauf draußen eine Spirale.' },
    { id: 'sospur10', lvl: 3, form: 'flechtband', say: 'Fahr das Flechtband nach: drüber und drunter, wie die Halme in einem Sommerkranz. Danach flicht draußen aus drei Grashalmen einen Zopf.' },
    { id: 'sospur11', lvl: 3, form: 'spirale', say: 'Fahr die Spirale nach, ganz langsam, wie ein Schneckenhaus am Wegrand. Danach leg draußen eine Spirale aus kleinen Steinen.' },
    { id: 'sospur12', lvl: 3, form: 'flechtband', say: 'Fahr das Flechtband nach, so wie sich der Bach um die Steine schlängelt. Danach zeichne es mit einem Stock in die Erde.' }
  ]);

  /* ----- Gipfelweg: Welches Bild passt? ----- */
  add('bild', 'so_gipfel', [
    { id: 'sobild23', lvl: 1, s: 'Der Berg ist hoch.', opts: ['⛰️', '🌊', '🏠'], ok: 0 },
    { id: 'sobild24', lvl: 1, s: 'Es blitzt.', opts: ['☀️', '⚡', '🌈'], ok: 1 },
    { id: 'sobild25', lvl: 1, s: 'Es regnet.', opts: ['☀️', '❄️', '🌧️'], ok: 2 },
    { id: 'sobild26', lvl: 1, s: 'Der Adler fliegt.', opts: ['🦅', '🦆', '🐔'], ok: 0 },
    { id: 'sobild27', lvl: 1, s: 'Die Kuh steht im Gras.', opts: ['🐄🏠', '🐄🌱', '🐑🌱'], ok: 1 },
    { id: 'sobild28', lvl: 1, s: 'Auf dem Berg liegt Schnee.', opts: ['⛰️☀️', '🌊❄️', '🏔️'], ok: 2 },
    { id: 'sobild29', lvl: 1, s: 'Die Sonne scheint auf die Hütte.', opts: ['☀️🏠', '🌙🏠', '☀️⛵'], ok: 0 },
    { id: 'sobild30', lvl: 1, s: 'Der Kristall glitzert.', opts: ['🧀', '💎', '🍞'], ok: 1 },
    { id: 'sobild31', lvl: 1, s: 'Es donnert und blitzt.', opts: ['🌤️', '🌈', '⛈️'], ok: 2 },
    { id: 'sobild32', lvl: 2, s: 'Auf dem Gipfel steht ein Kreuz.', opts: ['⛰️✝️', '🌊✝️', '⛰️🏠'], ok: 0 },
    { id: 'sobild33', lvl: 2, s: 'Der Wanderer trägt einen Rucksack.', opts: ['🧍☂️', '🧍🎒', '🐄🎒'], ok: 1 },
    { id: 'sobild34', lvl: 2, s: 'Nach dem Gewitter steht ein Regenbogen am Himmel.', opts: ['⛈️', '🌙', '🌈'], ok: 2 },
    { id: 'sobild35', lvl: 2, s: 'Die Ziege klettert auf den Felsen.', opts: ['🐐⛰️', '🐐🌊', '🐄⛰️'], ok: 0 },
    { id: 'sobild36', lvl: 2, s: 'Über dem Gipfel blitzt es aus dunklen Wolken.', opts: ['⛰️☀️', '⛰️⛈️', '🌊🌈'], ok: 1 },
    { id: 'sobild37', lvl: 2, s: 'Hinter dem Berg geht die Sonne auf.', opts: ['🌃', '🌧️', '🌄'], ok: 2 },
    { id: 'sobild38', lvl: 2, s: 'Unten im Tal liegt ein blauer See.', opts: ['🏞️', '🏜️', '🏙️'], ok: 0 },
    { id: 'sobild39', lvl: 2, s: 'In der Nacht leuchten tausend Sterne.', opts: ['🌅', '🌌', '🌧️'], ok: 1 },
    { id: 'sobild40', lvl: 2, s: 'Der Wind bläst die Wolken fort.', opts: ['🌧️☁️', '☀️🌙', '🌬️☁️'], ok: 2 },
    { id: 'sobild41', lvl: 3, s: 'Es hagelt, und die Kühe laufen schnell in den Stall.', opts: ['🧊🐄', '☀️🐄', '🧊🐟'], ok: 0 },
    { id: 'sobild42', lvl: 3, s: 'Oben auf dem Gipfel liegt noch Schnee, aber unten blühen schon die Blumen.', opts: ['⛰️❄️', '🏔️🌼', '🌊🌼'], ok: 1 },
    { id: 'sobild43', lvl: 3, s: 'Nicht der Adler, sondern die Ziege steht auf dem Felsen.', opts: ['🦅⛰️', '🐐🌊', '🐐⛰️'], ok: 2 },
    { id: 'sobild44', lvl: 3, s: 'Zuerst kommt der Blitz, und danach hört man den Donner.', opts: ['⚡➡️🔊', '🔊➡️⚡', '☀️➡️🌧️'], ok: 0 },
    { id: 'sobild45', lvl: 3, s: 'Im dichten Nebel sieht man den Gipfel nicht mehr.', opts: ['🏔️', '🌫️', '🌋'], ok: 1 },
    { id: 'sobild46', lvl: 3, s: 'Der Senner geht über die Wiese, und sein Hund läuft neben ihm her.', opts: ['👩‍🍳🐕', '👨‍🌾🐈', '👨‍🌾🐕'], ok: 2 },
    { id: 'sobild47', lvl: 3, s: 'Der Kristall ist klar wie Wasser und hart wie Stein.', opts: ['💎', '🧀', '🍞'], ok: 0 },
    { id: 'sobild48', lvl: 3, s: 'Am Morgen ist das Tal voll Nebel, aber oben auf dem Berg scheint schon die Sonne.', opts: ['🌧️⛰️', '🌫️⛰️☀️', '🌙⛰️⭐'], ok: 1 }
  ]);
})(window.L = window.L || {});

/* ---------- Silben: Zusammensetzungen und Vorsilben, bei denen die Regel irrt ---------- */
// Ergänzt nur fehlende Einträge in L.syl.EXCEPTIONS (js/syllables.js), überschreibt nichts.
// Diese Datei lädt vor syllables.js: Dann werden die Einträge übernommen, sobald L.syl gesetzt wird.
(function (L) {
  'use strict';
  var X = {
    'abendbrot': 'a-bend-brot', 'augenblick': 'au-gen-blick', 'badestelle': 'ba-de-stel-le', 'baumstumpf': 'baum-stumpf',
    'bergkristall': 'berg-kris-tall', 'bergpfad': 'berg-pfad', 'blumenkränze': 'blu-men-krän-ze', 'blütenblättern': 'blü-ten-blät-tern',
    'blütenstaub': 'blü-ten-staub', 'burggraben': 'burg-gra-ben', 'butterblume': 'but-ter-blu-me', 'dazwischen': 'da-zwi-schen',
    'edelstein': 'e-del-stein', 'frühstück': 'früh-stück', 'frühstückt': 'früh-stückt', 'geschlafen': 'ge-schla-fen',
    'glockenblume': 'glo-cken-blu-me', 'glockenblumen': 'glo-cken-blu-men', 'glockenklang': 'glo-cken-klang',
    'gänseblümchen': 'gän-se-blüm-chen', 'hahnenschrei': 'hah-nen-schrei', 'heuschrecke': 'heu-schre-cke', 'heuschrecken': 'heu-schre-cken',
    'holunderblüten': 'ho-lun-der-blü-ten', 'holzstapel': 'holz-sta-pel', 'holzsteg': 'holz-steg', 'johanniskraut': 'jo-han-nis-kraut',
    'kieselstein': 'kie-sel-stein', 'kieselsteinen': 'kie-sel-stei-nen', 'kirschblüte': 'kirsch-blü-te', 'kirschblüten': 'kirsch-blü-ten',
    'kleeblatt': 'klee-blatt', 'kleeblüte': 'klee-blü-te', 'kornblume': 'korn-blu-me', 'kornblumen': 'korn-blu-men',
    'kräutersträußchen': 'kräu-ter-sträuß-chen', 'kuhglocke': 'kuh-glo-cke', 'käsebrot': 'kä-se-brot', 'käsespätzle': 'kä-se-spätz-le',
    'melkeimer': 'melk-ei-mer', 'milchstraße': 'milch-stra-ße', 'mittagessen': 'mit-tag-es-sen', 'pilzpfanne': 'pilz-pfan-ne',
    'ringelblume': 'rin-gel-blu-me', 'seerosenblatt': 'see-ro-sen-blatt', 'sommerkranz': 'som-mer-kranz', 'sonnenaufgang': 'son-nen-auf-gang',
    'sonnenblume': 'son-nen-blu-me', 'sonnenstrahl': 'son-nen-strahl', 'sonnenuntergang': 'son-nen-un-ter-gang', 'sternschnuppe': 'stern-schnup-pe',
    'tautropfen': 'tau-trop-fen', 'wassertropfen': 'was-ser-trop-fen', 'wachsmalblöckchen': 'wachs-mal-blöck-chen', 'wetzstein': 'wetz-stein',
    'wiesenblumen': 'wie-sen-blu-men', 'zitrone': 'zi-tro-ne', 'ausatmen': 'aus-at-men', 'einatmen': 'ein-at-men', 'beschreib': 'be-schreib',
    'bergauf': 'berg-auf', 'blitzschnell': 'blitz-schnell', 'einschlafen': 'ein-schla-fen', 'gebratene': 'ge-bra-te-ne',
    'gedroschen': 'ge-dro-schen', 'geerntet': 'ge-ern-tet', 'gepflückte': 'ge-pflück-te', 'gestapelt': 'ge-sta-pelt', 'gestopft': 'ge-stopft',
    'getrocknet': 'ge-trock-net', 'heraufgetragen': 'her-auf-ge-tra-gen', 'heruntergebrannt': 'her-un-ter-ge-brannt', 'himmelblau': 'him-mel-blau',
    'mitbringen': 'mit-brin-gen', 'verblüht': 'ver-blüht', 'verirrt': 'ver-irrt', 'verschlossenen': 'ver-schlos-se-nen',
    'verschlafe': 'ver-schla-fe', 'verschwinde': 'ver-schwin-de', 'verschwinden': 'ver-schwin-den', 'verschwindet': 'ver-schwin-det',
    'verstecken': 'ver-ste-cken', 'versteck': 'ver-steck', 'wegträgt': 'weg-trägt', 'zerdrücken': 'zer-drü-cken', 'zerschlagen': 'zer-schla-gen',
    'zufrieden': 'zu-frie-den', 'überall': 'ü-ber-all', 'übereinander': 'ü-ber-ei-nan-der', 'fischersteg': 'fi-scher-steg', 'sechseckig': 'sechs-e-ckig',
    // Nachtrag (Lektorat): weitere Zusammensetzungen und Vorsilben aus Frühling und Sommer
    'abgeschnitten': 'ab-ge-schnit-ten', 'abstand': 'ab-stand', 'apfelblüte': 'ap-fel-blü-te', 'apfelernte': 'ap-fel-ern-te',
    'aufgeblüht': 'auf-ge-blüht', 'ausbrüten': 'aus-brü-ten', 'ausgebrütet': 'aus-ge-brü-tet', 'bienenschwarm': 'bie-nen-schwarm',
    'birkenblatt': 'bir-ken-blatt', 'birkengrün': 'bir-ken-grün', 'birkenstamm': 'bir-ken-stamm', 'birkenzweige': 'bir-ken-zwei-ge',
    'birkenzweigen': 'bir-ken-zwei-gen', 'birnenstamm': 'bir-nen-stamm', 'blaugrüne': 'blau-grü-ne', 'blütenblätter': 'blü-ten-blät-ter',
    'buchenstamm': 'bu-chen-stamm', 'erfrieren': 'er-frie-ren', 'farnblatt': 'farn-blatt', 'frühstücken': 'früh-stü-cken',
    'frühstücksei': 'früh-stücks-ei', 'gänseblümchenbrot': 'gän-se-blüm-chen-brot', 'geflochten': 'ge-floch-ten', 'geflogen': 'ge-flo-gen',
    'gepflügt': 'ge-pflügt', 'geschlossen': 'ge-schlos-sen', 'geschlüpft': 'ge-schlüpft', 'geschneit': 'ge-schneit',
    'geschwind': 'ge-schwind', 'gesponnen': 'ge-spon-nen', 'goldbraunes': 'gold-brau-nes', 'handbreit': 'hand-breit',
    'haselstrauch': 'ha-sel-strauch', 'hellgrün': 'hell-grün', 'honigbrot': 'ho-nig-brot', 'honigschleuder': 'ho-nig-schleu-der',
    'hummelflug': 'hum-mel-flug', 'kartoffelernte': 'kar-tof-fel-ern-te', 'kieselsteine': 'kie-sel-stei-ne', 'kirschzweige': 'kirsch-zwei-ge',
    'kopfüber': 'kopf-über', 'kressebrot': 'kres-se-brot', 'krokusblüte': 'kro-kus-blü-te', 'laichschnüre': 'laich-schnü-re',
    'löwenzahnblatt': 'lö-wen-zahn-blatt', 'löwenzahnblätter': 'lö-wen-zahn-blät-ter', 'maienabend': 'mai-en-a-bend', 'maienkranz': 'mai-en-kranz',
    'maienplatz': 'mai-en-platz', 'maiglöckchen': 'mai-glöck-chen', 'mittagsschlaf': 'mit-tags-schlaf', 'netzstein': 'netz-stein',
    'obendrauf': 'o-ben-drauf', 'obstblüten': 'obst-blü-ten', 'ostereier': 'os-ter-ei-er', 'osterfrühstück': 'os-ter-früh-stück',
    'osterstrauß': 'os-ter-strauß', 'pflugacker': 'pflug-a-cker', 'pusteblume': 'pus-te-blu-me', 'rotbraun': 'rot-braun',
    'samenstand': 'sa-men-stand', 'schellenglocke': 'schel-len-glo-cke', 'schirmständer': 'schirm-stän-der', 'schlehenblüten': 'schle-hen-blü-ten',
    'schlüsselblume': 'schlüs-sel-blu-me', 'schlüsselblumen': 'schlüs-sel-blu-men', 'schneeflöckchen': 'schnee-flöck-chen',
    'schneeglöckchen': 'schnee-glöck-chen', 'schneeschmelze': 'schnee-schmel-ze', 'schnittlauchbrot': 'schnitt-lauch-brot',
    'sonnenblumen': 'son-nen-blu-men', 'sumpfdotterblumen': 'sumpf-dot-ter-blu-men', 'tagpfauenauge': 'tag-pfau-en-au-ge',
    'tannenzweigen': 'tan-nen-zwei-gen', 'tomatenbrot': 'to-ma-ten-brot', 'verschreckt': 'ver-schreckt', 'vogeleltern': 'vo-gel-el-tern',
    'vogelspur': 'vo-gel-spur', 'vogelstimme': 'vo-gel-stim-me', 'vogelstimmen': 'vo-gel-stim-men', 'waldstimme': 'wald-stim-me',
    'weidenzweige': 'wei-den-zwei-ge', 'weintraube': 'wein-trau-be', 'wiesenschaumkraut': 'wie-sen-schaum-kraut', 'winterstarre': 'win-ter-star-re',
    'zerknitterten': 'zer-knit-ter-ten', 'zitronen': 'zi-tro-nen', 'zitronenfalter': 'zi-tro-nen-fal-ter', 'zitronenmelisse': 'zi-tro-nen-me-lis-se',
    'zufrieren': 'zu-frie-ren', 'zugleich': 'zu-gleich', 'straßenrand': 'stra-ßen-rand', 'sommerwiese': 'som-mer-wie-se',
    'aufstehen': 'auf-ste-hen', 'sumpfdotterblume': 'sumpf-dot-ter-blu-me'
  };
  function merge(syl) {
    if (!syl || !syl.EXCEPTIONS) return;
    Object.keys(X).forEach(function (k) {
      if (X[k].replace(/-/g, '') === k && !syl.EXCEPTIONS[k]) syl.EXCEPTIONS[k] = X[k];
    });
  }
  if (L.syl) { merge(L.syl); return; }
  // syllables.js kommt noch: beim Setzen von L.syl einmal ergänzen, danach ein gewöhnliches Feld
  var held;
  try {
    Object.defineProperty(L, 'syl', {
      configurable: true, enumerable: true,
      get: function () { return held; },
      set: function (v) {
        held = v; merge(v);
        Object.defineProperty(L, 'syl', { value: v, writable: true, configurable: true, enumerable: true });
      }
    });
  } catch (e) { /* alte Browser: dann ohne Ergänzung */ }
})(window.L = window.L || {});
