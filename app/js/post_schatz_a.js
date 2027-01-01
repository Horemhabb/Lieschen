/* Lieschen – Tagespost: Schatzkiste, Winter und Frühling (je 40 Fächer). Format: docs/TAGESPOST.md */
(function (L) {
  'use strict';
  var P = L.post = L.post || {};
  P.schatz = P.schatz || [];

  /* ======================================================================
     Winter: sk_wi01 – sk_wi40
     ====================================================================== */

  P.schatz.push({ id: 'sk_wi01', zeit: 'winter', typ: 'minibuch', e: '🔑',
    title: 'Der goldene Schlüssel',
    pages: ['Es war tiefer Winter. Ein armer Junge holte mit dem Vater Holz auf dem Schlitten.',
      'Da blinkte etwas im Schnee. Der Junge bückte sich. Es war ein kleiner goldener Schlüssel.',
      '„Wo ein Schlüssel ist, ist auch ein Schloss“, dachte er. Er grub weiter und fand ein eisernes Kästchen.',
      'Der Schlüssel passte genau. Langsam drehte der Junge ihn um. Nun warten wir, bis er den Deckel hebt.'],
    q: { q: 'Was blinkte im Schnee?', opts: ['eine Münze', 'ein goldener Schlüssel', 'ein Stück Eis'], ok: 1 } });

  P.schatz.push({ id: 'sk_wi02', zeit: 'winter', typ: 'raetsel',
    lines: ['Ich schwebe leise vom Himmel.', 'Ich habe sechs feine Zacken.', 'In deiner warmen Hand werde ich ein Tropfen.'],
    opts: [{ e: '❄️', t: 'Schneeflocke' }, { e: '🌰', t: 'Nuss' }, { e: '🧦', t: 'Socke' }], ok: 0 });

  P.schatz.push({ id: 'sk_wi03', zeit: 'winter', typ: 'zunge',
    verse: ['Sieben Schneeschipper schippen sieben Schippen Schnee.', 'Schneeflocken schweben schweigend auf schwarze Schornsteine.'] });

  P.schatz.push({ id: 'sk_wi04', zeit: 'winter', typ: 'minibuch', e: '⛵',
    title: 'Nikolaus und das Kornschiff',
    pages: ['In der Stadt Myra hatten die Menschen großen Hunger. Kein Korn war mehr in den Scheunen.',
      'Da legten Schiffe voller Korn im Hafen an. Bischof Nikolaus bat die Seeleute um ein paar Säcke.',
      '„Das Korn ist gezählt“, sagten sie. Nikolaus versprach: „Es wird euch nichts fehlen.“ Da gaben sie ihm Korn.',
      'Nun hatten alle in Myra Brot. Und als die Schiffe ihr Ziel erreichten, fehlte kein einziges Korn.'],
    q: { q: 'Worum bat Nikolaus die Seeleute?', opts: ['um warme Decken', 'um frische Fische', 'um ein paar Säcke'], ok: 2 } });

  P.schatz.push({ id: 'sk_wi05', zeit: 'winter', typ: 'geheim', von: 'hanne', botschaft: 'VIEL SCHNEE VIEL HEU' });

  P.schatz.push({ id: 'sk_wi06', zeit: 'winter', typ: 'raetsel',
    lines: ['Wir sind immer zu zweit.', 'Jeder von uns hat fünf kleine Stuben.', 'Darin wohnen deine Finger, wenn es schneit.'],
    opts: [{ e: '🧣', t: 'Schal' }, { e: '🧦', t: 'Socken' }, { e: '🧤', t: 'Handschuhe' }], ok: 2 });

  P.schatz.push({ id: 'sk_wi07', zeit: 'winter', typ: 'theater', titel: 'Am Futterhaus', rollen: ['Meise', 'Spatz'],
    zeilen: [[0, 'Guten Morgen, Spatz! Ist noch Platz am Futterhaus?'], [1, 'Für dich immer. Rück nur heran.'],
      [0, 'Oh, Sonnenblumenkerne! Die mag ich am liebsten.'], [1, 'Ich nehme lieber die Haferflocken.'],
      [0, 'Dann streiten wir uns gar nicht.'], [1, 'Nein. Es ist genug für alle da.'],
      [0, 'Schau, dort kommt das Rotkehlchen.'], [1, 'Komm her, Rotkehlchen! Wir rücken zusammen.']] });

  P.schatz.push({ id: 'sk_wi08', zeit: 'winter', typ: 'minibuch', e: '🧤',
    title: 'Der Handschuh im Schnee',
    pages: ['Ein alter Mann verlor im Schnee seinen Handschuh. Da kam ein Mäuschen und zog hinein.',
      'Bald klopfte der Hase an, dann der Fuchs. „Rückt zusammen“, sagten sie. Es wurde eng und warm.',
      'Zuletzt zwängte sich noch der Wolf hinein. Der Handschuh knackte in allen Nähten.',
      'Da kam der Mann mit seinem Hund zurück. Wau! Husch, sprangen alle Tiere hinaus in den Schnee.'],
    q: { q: 'Wer zog zuerst in den Handschuh?', opts: ['ein Mäuschen', 'ein Igel', 'ein Rabe'], ok: 0 } });

  P.schatz.push({ id: 'sk_wi09', zeit: 'winter', typ: 'raetsel',
    lines: ['Ich hänge an der Dachrinne.', 'Ich bin spitz und klar wie Glas.', 'Wenn die Sonne scheint, fange ich an zu tropfen.'],
    opts: [{ e: '🔔', t: 'Glocke' }, { e: '🧊', t: 'Eiszapfen' }, { e: '🕸️', t: 'Spinnennetz' }], ok: 1 });

  P.schatz.push({ id: 'sk_wi10', zeit: 'winter', typ: 'zunge',
    verse: ['Bäcker Braun bäckt braune Brezeln, braune Brezeln bäckt Bäcker Braun.', 'Der dicke Dachdecker deckt dir dein Dach.'] });

  P.schatz.push({ id: 'sk_wi11', zeit: 'winter', typ: 'minibuch', e: '🥣',
    title: 'Der süße Brei',
    pages: ['Ein Mädchen und seine Mutter hatten nichts mehr zu essen. Da schenkte eine alte Frau dem Mädchen ein Töpfchen.',
      'Sagte es „Töpfchen, koche“, so kochte es süßen Brei. Sagte es „Töpfchen, steh“, so hörte es auf.',
      'Einmal war das Mädchen fort. Die Mutter ließ das Töpfchen kochen. Aber sie wusste das zweite Wort nicht mehr.',
      'Der Brei floss durch die Küche und die ganze Straße hinab. Da kam das Mädchen heim und rief: „Töpfchen, steh!“ Wer nun ins Dorf wollte, musste sich durchessen.'],
    q: { q: 'Was kochte das Töpfchen?', opts: ['heiße Suppe', 'süßen Brei', 'bunten Pudding'], ok: 1 } });

  P.schatz.push({ id: 'sk_wi12', zeit: 'winter', typ: 'geheim', von: 'grete', botschaft: 'DAHEIM IST DAHEIM' });

  P.schatz.push({ id: 'sk_wi13', zeit: 'winter', typ: 'theater', titel: 'In der Backstube', rollen: ['Müllerin Gesa', 'Till'],
    zeilen: [[0, 'Till, magst du mir beim Ausstechen helfen?'], [1, 'Gern! Welche Form darf ich nehmen?'],
      [0, 'Nimm den Stern. Drück ihn fest in den Teig.'], [1, 'So? Oh, der Teig klebt an meinen Fingern.'],
      [0, 'Dann nimm ein wenig Mehl dazu.'], [1, 'Jetzt geht es. Schau, zwölf Sterne!'],
      [0, 'Die schiebe ich für dich in den Ofen.'], [1, 'Und ich rieche schon, wie gut sie duften.']] });

  P.schatz.push({ id: 'sk_wi14', zeit: 'winter', typ: 'raetsel',
    lines: ['Ich habe zwei Kufen und kein Rad.', 'Bergauf ziehst du mich an der Schnur.', 'Bergab sausen wir zusammen durch den Schnee.'],
    opts: [{ e: '🚲', t: 'Fahrrad' }, { e: '🛷', t: 'Schlitten' }, { e: '⛵', t: 'Boot' }], ok: 1 });

  P.schatz.push({ id: 'sk_wi15', zeit: 'winter', typ: 'minibuch', e: '🐦',
    title: 'Das Rotkehlchen und die Glut',
    pages: ['In einem Stall lag ein kleines Kind im Stroh. Die Nacht war kalt, und das Feuer wurde schwach.',
      'Ein kleiner brauner Vogel sah es. Er flog ganz nah an die Glut.',
      'Die ganze Nacht fachte er sie mit den Flügeln an. So blieb es warm im Stall.',
      'Am Morgen war seine Brust rot vom Schein der Glut. Seitdem heißt der Vogel Rotkehlchen.'],
    q: { q: 'Womit fachte der Vogel die Glut an?', opts: ['mit dem Schnabel', 'mit einem Blatt', 'mit den Flügeln'], ok: 2 } });

  P.schatz.push({ id: 'sk_wi16', zeit: 'winter', typ: 'zunge',
    verse: ['Kleine Nussknacker knacken knackige Nüsse.', 'Weiße Wollsocken wärmen Wanderer im Winterwald.'] });

  P.schatz.push({ id: 'sk_wi17', zeit: 'winter', typ: 'raetsel',
    lines: ['Ich stehe in der Stube und rühre mich nicht.', 'Man füttert mich mit Holz.', 'Dann wird mein Bauch warm, und alle rücken näher.'],
    opts: [{ e: '🔥', t: 'Ofen' }, { e: '🪑', t: 'Stuhl' }, { e: '🛏️', t: 'Bett' }], ok: 0 });

  P.schatz.push({ id: 'sk_wi18', zeit: 'winter', typ: 'minibuch', e: '👞',
    title: 'Die Wichtelmänner',
    pages: ['Ein Schuster war arm geworden. Er hatte nur noch Leder für ein einziges Paar Schuhe.',
      'Am Abend schnitt er das Leder zu. Am Morgen standen die Schuhe fertig auf dem Tisch.',
      'So ging es Nacht für Nacht. Da blieben der Schuster und seine Frau wach. Sie sahen zwei Wichtel flink nähen und klopfen.',
      'Zum Dank nähte die Frau ihnen Hemden und Hosen. Die Wichtel zogen sie an und tanzten zur Tür hinaus.'],
    q: { q: 'Was nähte die Frau für die Wichtel?', opts: ['Mützen und Schals', 'Hemden und Hosen', 'Decken und Kissen'], ok: 1 } });

  P.schatz.push({ id: 'sk_wi19', zeit: 'winter', typ: 'geheim', von: 'konrad', botschaft: 'VERSUCH MACHT KLUG' });

  P.schatz.push({ id: 'sk_wi20', zeit: 'winter', typ: 'theater', titel: 'Spuren im Schnee', rollen: ['Till', 'Opa Jakob'],
    zeilen: [[0, 'Opa Jakob, schau! Hier ist jemand gelaufen.'], [1, 'Das sind Spuren. Was siehst du genau?'],
      [0, 'Zwei lange Abdrücke vorn und zwei kleine dahinter.'], [1, 'Dann ist hier ein Hase gehoppelt.'],
      [0, 'Und wohin wollte er?'], [1, 'Zur Hecke. Dort findet er Rinde und Knospen.'],
      [0, 'Dann stören wir ihn lieber nicht.'], [1, 'Recht so. Wir gehen leise weiter.']] });

  P.schatz.push({ id: 'sk_wi21', zeit: 'winter', typ: 'minibuch', e: '🦗',
    title: 'Die Grille und die Ameise',
    pages: ['Den ganzen Sommer sang die Grille im Gras. Die Ameise trug Korn um Korn in ihren Bau.',
      'Dann kam der Winter. Die Grille fror und fand kein Futter mehr.',
      'Sie klopfte bei der Ameise an. „Hast du ein Körnchen für mich?“, fragte sie leise.',
      'Die Ameise dachte an die Lieder im Sommer. „Komm herein“, sagte sie. „Wir essen, und du singst uns etwas vor.“'],
    q: { q: 'Was tat die Grille im Sommer?', opts: ['Sie sang.', 'Sie schlief.', 'Sie baute ein Nest.'], ok: 0 } });

  P.schatz.push({ id: 'sk_wi22', zeit: 'winter', typ: 'raetsel',
    lines: ['Ich bin lang und weich.', 'Oma hat mich aus Wolle gestrickt.', 'Ich wickle mich zweimal um deinen Hals.'],
    opts: [{ e: '🧢', t: 'Mütze' }, { e: '🥾', t: 'Stiefel' }, { e: '🧣', t: 'Schal' }], ok: 2 });

  P.schatz.push({ id: 'sk_wi23', zeit: 'winter', typ: 'zunge',
    verse: ['Hinterm hohen Haus hackt Hans hartes Holz.', 'Kalte Katzen kuscheln am knisternden Kachelofen.'] });

  P.schatz.push({ id: 'sk_wi24', zeit: 'winter', typ: 'minibuch', e: '🌨️',
    title: 'Wie die Amsel schwarz wurde',
    pages: ['Vor langer Zeit hatte die Amsel schneeweiße Federn. Dann kamen die kältesten Tage des Winters.',
      'Der Wind pfiff eisig über die Dächer. Die Amsel suchte Schutz in einem warmen Schornstein.',
      'Drei Tage blieb sie dort sitzen. Dann schien endlich wieder die Sonne.',
      'Die Amsel flog hinaus. Ihre Federn waren schwarz vom Ruß. Und schwarz sind sie bis heute geblieben.'],
    q: { q: 'Wo suchte die Amsel Schutz?', opts: ['in einer Scheune', 'unter einer Brücke', 'in einem Schornstein'], ok: 2 } });

  P.schatz.push({ id: 'sk_wi25', zeit: 'winter', typ: 'geheim', von: 'ida', botschaft: 'DOPPELT HÄLT BESSER' });

  P.schatz.push({ id: 'sk_wi26', zeit: 'winter', typ: 'raetsel',
    lines: ['Wir blühen nur, wenn es bitterkalt ist.', 'Über Nacht wachsen wir an der Fensterscheibe.', 'Hauchst du uns an, schmelzen wir dahin.'],
    opts: [{ e: '🌹', t: 'Rosen' }, { e: '💮', t: 'Eisblumen' }, { e: '🍄', t: 'Pilze' }], ok: 1 });

  P.schatz.push({ id: 'sk_wi27', zeit: 'winter', typ: 'theater', titel: 'Der Schneemann will einen Hut', rollen: ['Schneemann', 'Till'],
    zeilen: [[0, 'Till, mir fehlt noch etwas.'], [1, 'Was denn? Du hast doch eine Möhrennase.'],
      [0, 'Mein Kopf ist so kahl und kalt.'], [1, 'Kalt? Du bist doch aus Schnee!'],
      [0, 'Trotzdem. Ein Hut wäre fein.'], [1, 'Warte, ich hole einen alten Topf.'],
      [0, 'Oh, der sitzt gut. Bin ich jetzt schön?'], [1, 'Der schönste Schneemann im ganzen Dorf!']] });

  P.schatz.push({ id: 'sk_wi28', zeit: 'winter', typ: 'minibuch', e: '🧀',
    title: 'Der Rabe und der Fuchs',
    pages: ['Ein Rabe saß auf einem kahlen Ast. Im Schnabel hielt er ein Stück Käse.',
      'Unten kam der hungrige Fuchs vorbei. „Du schöner Rabe“, rief er, „sicher singst du auch herrlich.“',
      'Das hörte der Rabe gern. Er machte den Schnabel weit auf und krächzte.',
      'Da fiel der Käse in den Schnee. Der Fuchs schnappte ihn und lief davon.'],
    q: { q: 'Was hielt der Rabe im Schnabel?', opts: ['eine Nuss', 'ein Stück Käse', 'einen Wurm'], ok: 1 } });

  P.schatz.push({ id: 'sk_wi29', zeit: 'winter', typ: 'raetsel',
    lines: ['Der Fuchs lässt mich im Schnee zurück.', 'Ich zeige dir, wohin er gelaufen ist.', 'Wenn es taut, bin ich verschwunden.'],
    opts: [{ e: '🐾', t: 'Spur' }, { e: '🕯️', t: 'Kerze' }, { e: '🌙', t: 'Mond' }], ok: 0 });

  P.schatz.push({ id: 'sk_wi30', zeit: 'winter', typ: 'zunge',
    verse: ['Schneiders Schere schneidet scharf, scharf schneidet Schneiders Schere.', 'Flinke Finger flechten feine Fäden.'] });

  P.schatz.push({ id: 'sk_wi31', zeit: 'winter', typ: 'minibuch', e: '🐭',
    title: 'Die Stadtmaus und die Feldmaus',
    pages: ['Die Feldmaus lud ihre Freundin aus der Stadt ein. Es gab Körner und ein paar Nüsse.',
      '„Komm mit zu mir“, sagte die Stadtmaus. „Bei mir gibt es Kuchen und Käse.“',
      'In der Speisekammer duftete es herrlich. Doch da sprang die Katze herein! Die Mäuse flohen in ein enges Loch.',
      'Zitternd sagte die Feldmaus: „Ich gehe heim. Dort esse ich meine Körner in Ruhe.“'],
    q: { q: 'Wer sprang in die Speisekammer?', opts: ['die Katze', 'der Hund', 'die Köchin'], ok: 0 } });

  P.schatz.push({ id: 'sk_wi32', zeit: 'winter', typ: 'geheim', von: 'till', botschaft: 'KLEIDER MACHEN LEUTE' });

  P.schatz.push({ id: 'sk_wi33', zeit: 'winter', typ: 'theater', titel: 'Ein Bär klopft an', rollen: ['Bär', 'Oma Grete'],
    zeilen: [[0, 'Brumm, brumm! Ich bin ein großer Bär.'], [1, 'Oh je, ein Bär in meiner Stube!'],
      [0, 'Hast du Honig für mich? Ich habe Hunger.'], [1, 'Honig nicht. Aber frische Krapfen.'],
      [0, 'Krapfen mag ich noch viel lieber.'], [1, 'Das dachte ich mir, Till.'],
      [0, 'Du hast mich erkannt? Woran denn?'], [1, 'An deinen roten Stiefeln, du lieber Faschingsbär.']] });

  P.schatz.push({ id: 'sk_wi34', zeit: 'winter', typ: 'raetsel',
    lines: ['Ich habe ein Rad und fahre doch nie fort.', 'Ein Fuß tritt mich, und ich surre.', 'Aus weicher Wolle drehe ich einen langen Faden.'],
    opts: [{ e: '🚲', t: 'Fahrrad' }, { e: '🧹', t: 'Besen' }, { e: '🧶', t: 'Spinnrad' }], ok: 2 });

  P.schatz.push({ id: 'sk_wi35', zeit: 'winter', typ: 'minibuch', e: '✨',
    title: 'Die drei Wünsche',
    pages: ['Ein Mann und seine Frau saßen am Ofen. Da schenkte ihnen eine Fee drei Wünsche.',
      '„Ach, hätte ich jetzt eine Bratwurst“, seufzte die Frau. Schon lag eine Wurst auf dem Tisch.',
      'Der Mann schimpfte: „Wenn die Wurst doch an deiner Nase hinge!“ Schwupp, da hing sie dort.',
      'Sie zogen und zerrten, doch die Wurst saß fest. Erst der dritte Wunsch machte die Nase wieder frei. Da lachten beide.'],
    q: { q: 'Wo hing die Wurst?', opts: ['am Ohr', 'am Hut', 'an der Nase'], ok: 2 } });

  P.schatz.push({ id: 'sk_wi36', zeit: 'winter', typ: 'zunge',
    verse: ['Neun nette Narren nähen neue Narrenkappen.', 'Krumme Krapfen kullern kreuz und quer durch die Küche.'] });

  P.schatz.push({ id: 'sk_wi37', zeit: 'winter', typ: 'raetsel',
    lines: ['Ich habe zwei Löcher für deine Augen.', 'Hinter mir erkennt dich keiner.', 'An Fasching trägst du mich vor dem Gesicht.'],
    opts: [{ e: '🎭', t: 'Maske' }, { e: '🥁', t: 'Trommel' }, { e: '🧢', t: 'Mütze' }], ok: 0 });

  P.schatz.push({ id: 'sk_wi38', zeit: 'winter', typ: 'minibuch', e: '🌱',
    title: 'Das Schneeglöckchen und der Schnee',
    pages: ['Am Anfang hatte der Schnee keine Farbe. Er bat die Blumen: „Gebt mir etwas von eurer Farbe!“',
      'Die Rose sagte Nein. Das Veilchen sagte Nein. Auch die Sonnenblume wollte nichts abgeben.',
      'Nur das kleine Schneeglöckchen sagte: „Nimm von meinem Weiß, wenn es dir gefällt.“',
      'Seitdem ist der Schnee weiß. Und das Schneeglöckchen darf als erste Blume mitten im Schnee blühen.'],
    q: { q: 'Was schenkte das Schneeglöckchen dem Schnee?', opts: ['sein Weiß', 'seinen Duft', 'seine Blätter'], ok: 0 } });

  P.schatz.push({ id: 'sk_wi39', zeit: 'winter', typ: 'geheim', von: 'agathe', botschaft: 'LANGSAM ABER SICHER' });

  P.schatz.push({ id: 'sk_wi40', zeit: 'winter', typ: 'theater', titel: 'Am Saatkästchen', rollen: ['Till', 'Kräuterfrau Agathe'],
    zeilen: [[0, 'Agathe, was steht da am Fenster?'], [1, 'Mein Saatkästchen. Darin schlafen kleine Samen.'],
      [0, 'Ich sehe nur braune Erde.'], [1, 'Warte ab. Sie brauchen Wärme, Wasser und Zeit.'],
      [0, 'Darf ich sie gießen?'], [1, 'Ja, aber nur ein paar Tropfen.'],
      [0, 'Schau, da! Eine winzige grüne Spitze!'], [1, 'Siehst du? Der Frühling klopft schon an.']] });

  /* ======================================================================
     Frühling: sk_fr01 – sk_fr40
     ====================================================================== */

  P.schatz.push({ id: 'sk_fr01', zeit: 'fruehling', typ: 'raetsel',
    lines: ['Mein Schwanz sieht aus wie eine Gabel.', 'Im April komme ich aus dem Süden zurück.', 'Mein Nest baue ich aus Lehm hoch an der Wand.'],
    opts: [{ e: '🦉', t: 'Eule' }, { e: '🐈', t: 'Katze' }, { e: '🐦', t: 'Schwalbe' }], ok: 2 });

  P.schatz.push({ id: 'sk_fr02', zeit: 'fruehling', typ: 'minibuch', e: '🐈',
    title: 'Die Weidenkätzchen',
    pages: ['Am Fluss spielten kleine Kätzchen. Sie jagten einem gelben Schmetterling nach.',
      'Plumps, da fielen sie ins Wasser! Ihre Mutter lief am Ufer hin und her und weinte.',
      'Das hörten die Weiden. Sie tauchten ihre langen Zweige tief ins Wasser.',
      'Die Kätzchen hielten sich fest und kamen an Land. Seitdem tragen die Weiden jeden Frühling weiche, graue Kätzchen.'],
    q: { q: 'Wer rettete die Kätzchen?', opts: ['die Enten', 'die Weiden', 'ein Fischer'], ok: 1 } });

  P.schatz.push({ id: 'sk_fr03', zeit: 'fruehling', typ: 'geheim', von: 'agathe', botschaft: 'GRÜN IST DIE HOFFNUNG' });

  P.schatz.push({ id: 'sk_fr04', zeit: 'fruehling', typ: 'minibuch', e: '🌬️',
    title: 'Der Wind und die Sonne',
    pages: ['Der Wind und die Sonne sahen einen Wanderer. Er trug einen dicken Mantel.',
      '„Ich nehme ihm den Mantel ab“, sagte der Wind. Er blies und heulte mit aller Kraft.',
      'Doch der Wanderer zog den Mantel nur fester um sich. Da gab der Wind auf.',
      'Nun schien die Sonne warm und freundlich. Dem Wanderer wurde heiß, und er zog den Mantel aus.'],
    q: { q: 'Was trug der Wanderer?', opts: ['einen dicken Mantel', 'einen großen Hut', 'einen schweren Korb'], ok: 0 } });

  P.schatz.push({ id: 'sk_fr05', zeit: 'fruehling', typ: 'zunge',
    verse: ['Quirlige Kaulquappen quetschen sich quer durch das Quellwasser.', 'Zwölf Zitronenfalter flattern zwischen zarten Zweigen.'] });

  P.schatz.push({ id: 'sk_fr06', zeit: 'fruehling', typ: 'raetsel',
    lines: ['Ich klopfe von innen an die Schale.', 'Dann schlüpfe ich hinaus ins Licht.', 'Mein Flaum ist gelb und weich, und ich piepse.'],
    opts: [{ e: '🐥', t: 'Küken' }, { e: '🐸', t: 'Frosch' }, { e: '🌰', t: 'Nuss' }], ok: 0 });

  P.schatz.push({ id: 'sk_fr07', zeit: 'fruehling', typ: 'minibuch', e: '🦊',
    title: 'Der Fuchs und der Storch',
    pages: ['Der Fuchs lud den Storch zum Essen ein. Er brachte die Suppe auf einem flachen Teller.',
      'Der Fuchs schleckte alles auf. Der Storch mit seinem langen Schnabel bekam keinen Tropfen.',
      'Am nächsten Tag lud der Storch den Fuchs ein. Sein Essen steckte in einem hohen, schmalen Krug.',
      'Der Storch pickte fröhlich hinein. Der Fuchs aber leckte nur außen am Krug. Da musste er über sich selbst lachen.'],
    q: { q: 'Worin steckte das Essen beim Storch?', opts: ['in einem Korb', 'in einem Nest', 'in einem Krug'], ok: 2 } });

  P.schatz.push({ id: 'sk_fr08', zeit: 'fruehling', typ: 'theater', titel: 'Der Storch ist zurück', rollen: ['Till', 'Storch'],
    zeilen: [[0, 'Storch, du bist wieder da! Wo warst du?'], [1, 'Weit im Süden, wo es warm ist.'],
      [0, 'War der Weg sehr lang?'], [1, 'Viele Tage bin ich geflogen, über Berge und Täler.'],
      [0, 'Und jetzt? Ruhst du dich aus?'], [1, 'Erst baue ich mein Nest auf dem Dach neu.'],
      [0, 'Brauchst du Zweige? Ich lege dir welche hin.'], [1, 'Danke, Till. Klapper, klapper, das heißt: bis bald!']] });

  P.schatz.push({ id: 'sk_fr09', zeit: 'fruehling', typ: 'raetsel',
    lines: ['Ich habe eine Schale, aber ich bin keine Nuss.', 'Innen bin ich gelb und weiß.', 'Zu Ostern malt man mich bunt an.'],
    opts: [{ e: '🍎', t: 'Apfel' }, { e: '🥚', t: 'Ei' }, { e: '⚽', t: 'Ball' }], ok: 1 });

  P.schatz.push({ id: 'sk_fr10', zeit: 'fruehling', typ: 'minibuch', e: '🐔',
    title: 'Das Huhn und der Himmel',
    pages: ['Ein Huhn scharrte unter der alten Fichte. Plopp, da fiel ihm ein Zapfen auf den Kopf.',
      '„Hilfe, der Himmel fällt herunter!“, gackerte das Huhn. Es rannte los, so schnell es konnte.',
      'Der Hahn lief mit, dann die Ente und die Gans. Alle schrien laut durcheinander.',
      'Die alte Ziege hörte das Geschrei. Sie zeigte ihnen den Zapfen im Gras. Da lachten alle und gingen heim.'],
    q: { q: 'Was fiel dem Huhn auf den Kopf?', opts: ['ein Zapfen', 'ein Apfel', 'ein Ei'], ok: 0 } });

  P.schatz.push({ id: 'sk_fr11', zeit: 'fruehling', typ: 'zunge',
    verse: ['Lerchen lernen leise Lieder lieber als laute.', 'Der Spatz spaziert stolz über spitze Steine.'] });

  P.schatz.push({ id: 'sk_fr12', zeit: 'fruehling', typ: 'geheim', von: 'hanne', botschaft: 'OHNE SAAT KEINE ERNTE' });

  P.schatz.push({ id: 'sk_fr13', zeit: 'fruehling', typ: 'minibuch', e: '🧂',
    title: 'Der Esel und das Salz',
    pages: ['Ein Esel trug schwere Säcke voll Salz. Am Bach rutschte er aus und fiel ins Wasser.',
      'Das Salz löste sich auf. Als der Esel aufstand, war seine Last ganz leicht.',
      'Am nächsten Tag legte er sich mit Absicht in den Bach. Doch diesmal trug er Schwämme.',
      'Die Schwämme sogen sich voll Wasser. Schnaufend schleppte der Esel die schwere Last nach Hause.'],
    q: { q: 'Was trug der Esel am ersten Tag?', opts: ['Mehl', 'Salz', 'Äpfel'], ok: 1 } });

  P.schatz.push({ id: 'sk_fr14', zeit: 'fruehling', typ: 'raetsel',
    lines: ['Als Kind hatte ich einen Schwanz und keine Beine.', 'Heute springe ich weit und schwimme gut.', 'Am Abend quake ich am Teich.'],
    opts: [{ e: '🐑', t: 'Schaf' }, { e: '🐝', t: 'Biene' }, { e: '🐸', t: 'Frosch' }], ok: 2 });

  P.schatz.push({ id: 'sk_fr15', zeit: 'fruehling', typ: 'theater', titel: 'Eier färben', rollen: ['Weberin Ida', 'Till'],
    zeilen: [[0, 'Till, heute färben wir Eier mit Pflanzen.'], [1, 'Mit Pflanzen? Geht das denn?'],
      [0, 'Ja. Zwiebelschalen machen die Eier goldbraun.'], [1, 'Und was macht sie blau?'],
      [0, 'Der Rotkohl. Das klingt seltsam, aber es stimmt.'], [1, 'Darf ich ein Ei in den Topf legen?'],
      [0, 'Nimm den Löffel. Der Sud ist heiß.'], [1, 'Ganz vorsichtig. Jetzt bin ich gespannt!']] });

  P.schatz.push({ id: 'sk_fr16', zeit: 'fruehling', typ: 'minibuch', e: '🐇',
    title: 'Der Hase und die Schildkröte',
    pages: ['Der Hase und die Schildkröte wollten sehen, wer zuerst am alten Apfelbaum ist. Der Hase sauste los.',
      'Bald war er weit voraus. „Ich habe Zeit“, dachte er und legte sich in den Klee.',
      'Die Schildkröte aber ging Schritt für Schritt weiter. Sie blieb nicht ein einziges Mal stehen.',
      'Als der Hase aufwachte, rannte er, so schnell er konnte. Doch die Schildkröte saß schon unter dem Apfelbaum.'],
    q: { q: 'Wohin legte sich der Hase?', opts: ['ins Heu', 'unter eine Hecke', 'in den Klee'], ok: 2 } });

  P.schatz.push({ id: 'sk_fr17', zeit: 'fruehling', typ: 'raetsel',
    lines: ['Im Herbst steckt man mich als Zwiebel in die Erde.', 'Im Frühling schiebe ich grüne Blätter ans Licht.', 'Dann öffne ich meinen roten Kelch.'],
    opts: [{ e: '🥕', t: 'Möhre' }, { e: '🌷', t: 'Tulpe' }, { e: '🍄', t: 'Pilz' }], ok: 1 });

  P.schatz.push({ id: 'sk_fr18', zeit: 'fruehling', typ: 'zunge',
    verse: ['Kleine Küken kuscheln unter der klugen Glucke.', 'Hennen hüpfen hinter dem Hühnerhaus hin und her.'] });

  P.schatz.push({ id: 'sk_fr19', zeit: 'fruehling', typ: 'minibuch', e: '🐓',
    title: 'Das Mäuschen, die Katze und der Hahn',
    pages: ['Ein junges Mäuschen lief zum ersten Mal über den Hof. Aufgeregt kam es zur Mutter zurück.',
      '„Mutter, ich sah ein wildes Tier mit rotem Kamm. Es schrie so laut, dass ich davonlief.“',
      '„Und ich sah ein sanftes Tier mit weichem Fell. Es schnurrte und sah mich freundlich an.“',
      'Die Mutter sagte: „Das laute Tier war nur der Hahn. Das sanfte aber war die Katze. Vor ihr lauf schnell davon!“'],
    q: { q: 'Welches Tier hatte einen roten Kamm?', opts: ['der Hahn', 'die Gans', 'der Hund'], ok: 0 } });

  P.schatz.push({ id: 'sk_fr20', zeit: 'fruehling', typ: 'geheim', von: 'jost', botschaft: 'ERST WÄGEN DANN WAGEN' });

  P.schatz.push({ id: 'sk_fr21', zeit: 'fruehling', typ: 'raetsel',
    lines: ['Erst leuchte ich gelb wie eine kleine Sonne.', 'Dann trage ich eine weiße, runde Mütze.', 'Pustest du mich an, fliegen hundert Schirmchen davon.'],
    opts: [{ e: '🌼', t: 'Löwenzahn' }, { e: '🌷', t: 'Tulpe' }, { e: '🍄', t: 'Pilz' }], ok: 0 });

  P.schatz.push({ id: 'sk_fr22', zeit: 'fruehling', typ: 'minibuch', e: '🐸',
    title: 'Der Froschkönig',
    pages: ['Die goldene Kugel der Königstochter fiel in den Brunnen. Ein Frosch holte sie herauf.',
      '„Dafür darf ich dein Freund sein“, sagte er. Die Königstochter versprach es und lief schnell davon.',
      'Am Abend klopfte der Frosch ans Schloss. „Was man verspricht, muss man halten“, sagte der König.',
      'So aß der Frosch von ihrem Teller. In der Kammer wurde er zu einem Königssohn. Nun waren beide froh.'],
    q: { q: 'Was fiel in den Brunnen?', opts: ['ein silberner Ring', 'eine Krone', 'eine goldene Kugel'], ok: 2 } });

  P.schatz.push({ id: 'sk_fr23', zeit: 'fruehling', typ: 'theater', titel: 'Aprilwetter', rollen: ['Sonne', 'Regenwolke'],
    zeilen: [[0, 'Geh zur Seite, Wolke. Heute scheine ich.'], [1, 'Nein, heute regne ich. Die Erde hat Durst.'],
      [0, 'Aber die Blumen brauchen mein Licht.'], [1, 'Und ohne Wasser wachsen sie nicht.'],
      [0, 'Dann machen wir es eben zusammen.'], [1, 'Gut. Ich regne, und du scheinst hindurch.'],
      [0, 'Schau nur, was da am Himmel steht!'], [1, 'Ein Regenbogen! Den können wir nur zu zweit.']] });

  P.schatz.push({ id: 'sk_fr24', zeit: 'fruehling', typ: 'geheim', von: 'konrad', botschaft: 'GESAGT GETAN' });

  P.schatz.push({ id: 'sk_fr25', zeit: 'fruehling', typ: 'zunge',
    verse: ['Rote Regenwürmer ringeln sich im Regen rund.', 'Sieben Schnecken schleichen schweigend zum Salat.'] });

  P.schatz.push({ id: 'sk_fr26', zeit: 'fruehling', typ: 'raetsel',
    lines: ['Ich fliege von Blüte zu Blüte.', 'An meinen Beinen trage ich gelbe Höschen.', 'Zu Hause wohne ich mit tausend Schwestern.'],
    opts: [{ e: '🦋', t: 'Schmetterling' }, { e: '🐞', t: 'Marienkäfer' }, { e: '🐝', t: 'Biene' }], ok: 2 });

  P.schatz.push({ id: 'sk_fr27', zeit: 'fruehling', typ: 'minibuch', e: '🦋',
    title: 'Die Ameise und der Schmetterling',
    pages: ['An einem Halm hing eine kleine braune Hülle. Darin schlief eine Raupe.',
      '„Du Arme“, sagte die Ameise. „Ich kann laufen und klettern. Du hängst nur still da.“',
      'Nach ein paar Tagen kam die Ameise wieder. Die Hülle war leer.',
      'Über ihr tanzte ein bunter Schmetterling. „Ich war es, der dort am Halm hing“, rief er fröhlich.'],
    q: { q: 'Was schlief in der Hülle?', opts: ['eine Raupe', 'eine Spinne', 'ein Käfer'], ok: 0 } });

  P.schatz.push({ id: 'sk_fr28', zeit: 'fruehling', typ: 'theater', titel: 'Unter dem Gemüsebeet', rollen: ['Radieschen', 'Regenwurm'],
    zeilen: [[0, 'Wer kitzelt mich da an der Wurzel?'], [1, 'Ich bin es, der Regenwurm. Ich grabe gerade.'],
      [0, 'Warum gräbst du denn unter meinem Beet?'], [1, 'Ich mache die Erde locker und weich.'],
      [0, 'Ach, darum kann ich so gut wachsen!'], [1, 'Ja. Und ich fresse die alten Blätter auf.'],
      [0, 'Dann bist du der Gärtner unter der Erde.'], [1, 'Der bin ich. Und du wirst rund und rot.']] });

  P.schatz.push({ id: 'sk_fr29', zeit: 'fruehling', typ: 'raetsel',
    lines: ['Ich rufe im Mai meinen eigenen Namen.', 'Ein Nest baue ich nie.', 'Meine Eier lege ich zu fremden Vögeln.'],
    opts: [{ e: '🐦', t: 'Kuckuck' }, { e: '🐓', t: 'Hahn' }, { e: '🦆', t: 'Ente' }], ok: 0 });

  P.schatz.push({ id: 'sk_fr30', zeit: 'fruehling', typ: 'minibuch', e: '🌸',
    title: 'Das Vergissmeinnicht',
    pages: ['Vor langer Zeit gab der Frühling allen Blumen einen Namen. Jede Blume freute sich.',
      'Ganz am Rand stand ein kleines blaues Blümchen. Der Frühling hatte es übersehen.',
      'Da rief es mit feiner Stimme: „Vergiss mein nicht!“',
      'Der Frühling lächelte. „So sollst du heißen“, sagte er. Seitdem heißt das Blümchen Vergissmeinnicht.'],
    q: { q: 'Welche Farbe hatte das Blümchen?', opts: ['gelb', 'blau', 'rot'], ok: 1 } });

  P.schatz.push({ id: 'sk_fr31', zeit: 'fruehling', typ: 'geheim', von: 'jakob', botschaft: 'AUS FEHLERN LERNT MAN' });

  P.schatz.push({ id: 'sk_fr32', zeit: 'fruehling', typ: 'zunge',
    verse: ['Sieben summende Bienen sammeln süßen Saft.', 'Wilde Winde wehen weiße Wolken weit weg.'] });

  P.schatz.push({ id: 'sk_fr33', zeit: 'fruehling', typ: 'raetsel',
    lines: ['Ich ziehe ohne Füße über das Land.', 'Mal bin ich weiß, mal grau.', 'Werde ich zu schwer, lasse ich Regen fallen.'],
    opts: [{ e: '⛰️', t: 'Berg' }, { e: '☁️', t: 'Wolke' }, { e: '🐑', t: 'Schaf' }], ok: 1 });

  P.schatz.push({ id: 'sk_fr34', zeit: 'fruehling', typ: 'minibuch', e: '🍀',
    title: 'Hans im Glück',
    pages: ['Hans hatte sieben Jahre gearbeitet. Zum Lohn bekam er einen Klumpen Gold.',
      'Das Gold war schwer. Hans tauschte es gegen ein Pferd und das Pferd gegen eine Kuh.',
      'Die Kuh gab er für ein Schwein, das Schwein für eine Gans. Zuletzt hatte er nur noch einen Stein.',
      'Der Stein plumpste in den Brunnen. „Nun muss ich nichts mehr tragen“, rief Hans froh. Leicht und frei lief er heim.'],
    q: { q: 'Was bekam Hans zum Lohn?', opts: ['einen Sack Mehl', 'ein Paar Stiefel', 'einen Klumpen Gold'], ok: 2 } });

  P.schatz.push({ id: 'sk_fr35', zeit: 'fruehling', typ: 'theater', titel: 'Das Küken schlüpft', rollen: ['Henne', 'Küken'],
    zeilen: [[0, 'Ich höre etwas. Klopf, klopf, macht es im Ei.'], [1, 'Piep! Hier drin ist es so eng.'],
      [0, 'Dann picke nur weiter, mein Kleines.'], [1, 'Knack! Oh, wie hell es hier ist!'],
      [0, 'Willkommen auf der Welt. Ich bin deine Mama.'], [1, 'Mir ist noch ein bisschen kalt.'],
      [0, 'Komm unter meine Federn. Da ist es warm.'], [1, 'Hier bleibe ich. Piep, piep!']] });

  P.schatz.push({ id: 'sk_fr36', zeit: 'fruehling', typ: 'zunge',
    verse: ['Zehn zahme Ziegen zogen zehn Zentner Zucker zum Zoo.', 'Am Maibaum baumeln bunte Bänder.'] });

  P.schatz.push({ id: 'sk_fr37', zeit: 'fruehling', typ: 'raetsel',
    lines: ['Den Winter über wächst mein dickes Fell.', 'Im Frühling schert man es mir ab.', 'Daraus werden Socken, Mützen und Pullover.'],
    opts: [{ e: '🐑', t: 'Schaf' }, { e: '🐄', t: 'Kuh' }, { e: '🐈', t: 'Katze' }], ok: 0 });

  P.schatz.push({ id: 'sk_fr38', zeit: 'fruehling', typ: 'minibuch', e: '🦁',
    title: 'Der Löwe und die Maus',
    pages: ['Eine kleine Maus lief dem schlafenden Löwen über die Nase. Der Löwe wachte auf und fing sie.',
      '„Lass mich laufen“, bat die Maus. „Vielleicht kann ich dir einmal helfen.“ Der Löwe lachte und ließ sie frei.',
      'Bald darauf fing sich der Löwe in einem Netz. Er brüllte, doch er kam nicht los.',
      'Die Maus hörte ihn. Sie nagte und nagte, bis das Netz zerriss. Nun war der Löwe frei.'],
    q: { q: 'Worin fing sich der Löwe?', opts: ['in einer Grube', 'in einem Netz', 'in einem Käfig'], ok: 1 } });

  P.schatz.push({ id: 'sk_fr39', zeit: 'fruehling', typ: 'geheim', von: 'till', botschaft: 'FRAGEN KOSTET NICHTS' });

  P.schatz.push({ id: 'sk_fr40', zeit: 'fruehling', typ: 'theater', titel: 'Die Schafschur', rollen: ['Bäuerin Hanne', 'Till'],
    zeilen: [[0, 'Heute bekommen die Schafe ihren Sommerschnitt.'], [1, 'Tut das den Schafen weh?'],
      [0, 'Nein. Es ist wie Haare schneiden.'], [1, 'Schau, die Wolle fällt ab wie ein Mantel.'],
      [0, 'Fass einmal hinein. Wie fühlt sie sich an?'], [1, 'Weich und ein bisschen fettig.'],
      [0, 'Das Fett schützt die Schafe vor dem Regen.'], [1, 'Und jetzt hüpft das Schaf ganz leicht davon!']] });

})(window.L = window.L || {});
