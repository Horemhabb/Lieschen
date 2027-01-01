/* Lieschen – Tagespost: Schatzkiste für Sommer und Herbst (sk_so01–sk_so40, sk_he01–sk_he40).
 * Je Jahreszeit 12 Minibücher (Fabeln und Legenden, frei nacherzählt), 10 Rätsel, 6 Lesetheater,
 * 6 Zungenbrecher, 6 Geheimbotschaften. Format: docs/TAGESPOST.md */
(function (L) {
  'use strict';
  var P = L.post = L.post || {};
  P.schatz = P.schatz || [];

  /* ---------- Sommer ---------- */

  P.schatz.push({ id: 'sk_so01', zeit: 'sommer', typ: 'minibuch', e: '🐚',
    title: 'Der Regentropfen und die Muschel',
    pages: ['Ein Regentropfen fällt aus der Wolke ins weite Meer. „Wie klein bin ich hier“, seufzt er.',
      'Da öffnet eine Muschel ihre Schalen. Sie nimmt den Tropfen auf und schließt sich wieder.',
      'Lange ruht der Tropfen in der Muschel. Tag um Tag wird er fester und heller.',
      'Eines Morgens öffnet ein Fischer die Muschel. Darin liegt eine schimmernde Perle.'],
    q: { q: 'Was wird aus dem Regentropfen?', opts: ['eine Perle', 'ein Fisch', 'ein Kieselstein'], ok: 0 } });

  P.schatz.push({ id: 'sk_so02', zeit: 'sommer', typ: 'raetsel',
    lines: ['Ich bin größer als du.', 'Mein Kopf ist rund und gelb.', 'Ich drehe mein Gesicht zum Licht.', 'Im Herbst picken die Vögel meine Kerne.'],
    opts: [{ e: '🌷', t: 'Tulpe' }, { e: '🌻', t: 'Sonnenblume' }, { e: '🍄', t: 'Pilz' }], ok: 1 });

  P.schatz.push({ id: 'sk_so03', zeit: 'sommer', typ: 'theater', titel: 'Das Heu muss heim', rollen: ['Bäuerin Hanne', 'Till'],
    zeilen: [[0, 'Till, siehst du die Wolke dort hinten?'], [1, 'Ja, sie ist dick und grau.'],
      [0, 'Dann muss das Heu schnell in die Scheune.'], [1, 'Ich hole den Rechen und helfe dir!'],
      [0, 'Gut. Ich lade auf, und du holst die Reste.'], [1, 'Der Wagen ist schon ganz hoch!'],
      [0, 'Hü, Bruno! Jetzt aber heim.'], [1, 'Geschafft! Da fällt der erste Tropfen.']] });

  P.schatz.push({ id: 'sk_so04', zeit: 'sommer', typ: 'minibuch', e: '🌾',
    title: 'Die Lerche im Kornfeld',
    pages: ['Mitten im Kornfeld hat die Lerche ihr Nest. Das Korn ist reif und golden.',
      'Der Bauer kommt und sagt: „Morgen bitte ich die Nachbarn, mir zu helfen.“ Die Jungen zittern. Doch die Mutter bleibt ruhig.',
      'Am nächsten Tag kommt kein Nachbar. Da sagt der Bauer: „Morgen schneide ich das Korn selbst.“',
      '„Jetzt wird es Zeit“, sagt die Lerche. Noch am Abend fliegt sie mit ihren Jungen zum Wiesenrand.'],
    q: { q: 'Wo hat die Lerche ihr Nest?', opts: ['im Apfelbaum', 'unter dem Dach', 'im Kornfeld'], ok: 2 } });

  P.schatz.push({ id: 'sk_so05', zeit: 'sommer', typ: 'zunge',
    verse: ['Die Katze tritt die Treppe krumm.', 'Grüne Grillen grüßen grinsend graue Grashüpfer.'] });

  P.schatz.push({ id: 'sk_so06', zeit: 'sommer', typ: 'raetsel',
    lines: ['Erst leuchte ich hell am Himmel.', 'Dann grolle ich laut.', 'Wenn ich fort bin, ist die Luft frisch.'],
    opts: [{ e: '⛈️', t: 'Gewitter' }, { e: '🌈', t: 'Regenbogen' }, { e: '🌫️', t: 'Nebel' }], ok: 0 });

  P.schatz.push({ id: 'sk_so07', zeit: 'sommer', typ: 'geheim', von: 'rosa', botschaft: 'GUT DING WILL WEILE' });

  P.schatz.push({ id: 'sk_so08', zeit: 'sommer', typ: 'minibuch', e: '🦆',
    title: 'Die Schildkröte und die Enten',
    pages: ['Der Teich trocknet aus. „Nehmt mich mit zum großen See!“, bittet die Schildkröte zwei Enten.',
      'Die Enten fassen einen Stock mit den Schnäbeln. Die Schildkröte beißt sich in der Mitte fest.',
      '„Halte nur den Mund fest zu“, sagen die Enten. Dann fliegen sie hoch über das Dorf.',
      'Unten staunen die Kinder. Die Schildkröte will rufen: „Seht nur, wie ich fliege!“ Plumps, da sitzt sie im Dorfteich.'],
    q: { q: 'Womit tragen die Enten die Schildkröte?', opts: ['mit einem Korb', 'mit einem Stock', 'mit einem Tuch'], ok: 1 } });

  P.schatz.push({ id: 'sk_so09', zeit: 'sommer', typ: 'raetsel',
    lines: ['Ich bin winzig und doch sehr stark.', 'Mit meinem ganzen Volk baue ich einen Hügel aus Nadeln.', 'Wir laufen alle auf derselben Straße.'],
    opts: [{ e: '🐝', t: 'Biene' }, { e: '🕷️', t: 'Spinne' }, { e: '🐜', t: 'Ameise' }], ok: 2 });

  P.schatz.push({ id: 'sk_so10', zeit: 'sommer', typ: 'theater', titel: 'Beim Imker Jost', rollen: ['Imker Jost', 'Till'],
    zeilen: [[0, 'Komm näher, Till. Die Bienen sind heute friedlich.'], [1, 'Warum trägst du den Hut mit dem Schleier?'],
      [0, 'Damit mich keine Biene in die Nase sticht.'], [1, 'Und was hältst du da in der Hand?'],
      [0, 'Eine Wabe. Sie ist schwer von Honig.'], [1, 'Sie glänzt wie Gold! Darf ich kosten?'],
      [0, 'Nimm den kleinen Löffel. Aber langsam.'], [1, 'Mmh! Das schmeckt nach der ganzen Sommerwiese.']] });

  P.schatz.push({ id: 'sk_so11', zeit: 'sommer', typ: 'minibuch', e: '🐸',
    title: 'Zwei Frösche im Rahm',
    pages: ['Zwei Frösche hüpfen in eine kühle Milchkammer. Plumps, da fallen sie in einen Topf voll Rahm.',
      'Die Wand ist glatt und hoch. „Das schaffen wir nie“, klagt der eine. Der andere ruft: „Wir strampeln weiter!“',
      'Sie strampeln und strampeln die ganze Nacht. Langsam wird der Rahm unter ihren Füßen fest.',
      'Am Morgen sitzen sie auf einem Klumpen Butter. Mit einem Sprung sind sie draußen.'],
    q: { q: 'Was wird aus dem Rahm?', opts: ['Butter', 'Käse', 'Eis'], ok: 0 } });

  P.schatz.push({ id: 'sk_so12', zeit: 'sommer', typ: 'zunge',
    verse: ['Auf dem Rasen rasen Hasen, atmen rasselnd durch die Nasen.', 'Sieben Schwäne schwimmen still im schimmernden Schilf.'] });

  P.schatz.push({ id: 'sk_so13', zeit: 'sommer', typ: 'geheim', von: 'jakob', botschaft: 'FRÜH ÜBT SICH' });

  P.schatz.push({ id: 'sk_so14', zeit: 'sommer', typ: 'raetsel',
    lines: ['Ich bin aus Stroh geflochten.', 'Im Sommer sitze ich auf deinem Kopf.', 'Ich schenke deiner Nase Schatten.'],
    opts: [{ e: '🧺', t: 'Korb' }, { e: '🧣', t: 'Schal' }, { e: '👒', t: 'Sonnenhut' }], ok: 2 });

  P.schatz.push({ id: 'sk_so15', zeit: 'sommer', typ: 'minibuch', e: '🐂',
    title: 'Die Mücke und der Stier',
    pages: ['Ein Stier steht auf der Sommerwiese und kaut. Eine Mücke setzt sich auf sein Horn.',
      'Dort ruht sie eine ganze Weile aus. Dann summt sie: „Ich fliege jetzt weiter.“',
      '„Bin ich dir zu schwer gewesen?“, fragt sie höflich. Der Stier hebt langsam den Kopf.',
      '„Ich habe gar nicht gemerkt, dass du da warst“, brummt er. Dann kaut er ruhig weiter.'],
    q: { q: 'Wohin setzt sich die Mücke?', opts: ['auf den Zaun', 'auf einen Stein', 'auf das Horn'], ok: 2 } });

  P.schatz.push({ id: 'sk_so16', zeit: 'sommer', typ: 'theater', titel: 'Im Kirschbaum', rollen: ['Opa Jakob', 'Till'],
    zeilen: [[0, 'Ich halte die Leiter fest, Till.'], [1, 'Danke, Opa Jakob. Ich steige hinauf.'],
      [0, 'Pflück nur die dunkelroten Kirschen.'], [1, 'Hier hängen ganz viele. Der Korb wird voll!'],
      [0, 'Hast du auch schon genascht?'], [1, 'Nur eine. Na gut, vielleicht drei.'],
      [0, 'Das sehe ich an deinem roten Mund.'], [1, 'Hier, die zwei schönsten sind für dich.']] });

  P.schatz.push({ id: 'sk_so17', zeit: 'sommer', typ: 'raetsel',
    lines: ['Ich husche über den Nachthimmel.', 'Ich leuchte nur einen Augenblick.', 'Wer mich sieht, darf sich still etwas wünschen.'],
    opts: [{ e: '🌠', t: 'Sternschnuppe' }, { e: '🌙', t: 'Mond' }, { e: '☁️', t: 'Wolke' }], ok: 0 });

  P.schatz.push({ id: 'sk_so18', zeit: 'sommer', typ: 'minibuch', e: '🐴',
    title: 'Vater, Sohn und Esel',
    pages: ['Ein Vater reitet auf dem Esel zum Markt, sein Sohn läuft nebenher. „Der arme Junge!“, ruft eine Frau.',
      'Da steigt der Vater ab, und der Sohn reitet. „Der arme alte Vater!“, ruft ein Mann.',
      'Nun setzen sich beide auf den Esel. „Das arme Tier!“, ruft ein Bauer vom Feld.',
      'Am Ende gehen beide zu Fuß, und der Esel trabt leer nebenher. Da müssen Vater und Sohn lachen.'],
    q: { q: 'Wohin wollen Vater und Sohn?', opts: ['zur Mühle', 'zum Markt', 'in den Wald'], ok: 1 } });

  P.schatz.push({ id: 'sk_so19', zeit: 'sommer', typ: 'zunge',
    verse: ['In Ulm, um Ulm und um Ulm herum.', 'Brave Bienen bringen bald besten Blütenhonig.'] });

  P.schatz.push({ id: 'sk_so20', zeit: 'sommer', typ: 'geheim', von: 'agathe', botschaft: 'OHNE TAU KEIN REGEN' });

  P.schatz.push({ id: 'sk_so21', zeit: 'sommer', typ: 'minibuch', e: '🦋',
    title: 'Die drei Schmetterlinge',
    pages: ['Drei Schmetterlinge tanzen über die Wiese, ein weißer, ein roter und ein gelber. Da beginnt es zu regnen.',
      '„Liebe Lilie, lass uns in deinen Kelch!“, bitten sie. „Nur der weiße darf herein“, sagt die Lilie.',
      '„Dann bleiben wir lieber zusammen im Regen“, sagen die drei. Sie rücken ganz eng aneinander.',
      'Das sieht die Sonne hinter den Wolken. Sie schiebt den Regen fort und trocknet die nassen Flügel.'],
    q: { q: 'Wen bitten die Schmetterlinge um Schutz?', opts: ['die Distel', 'die Rose', 'die Lilie'], ok: 2 } });

  P.schatz.push({ id: 'sk_so22', zeit: 'sommer', typ: 'raetsel',
    lines: ['Ich bin klein, rund und rot.', 'Oft hänge ich zu zweit am Zweig.', 'In mir steckt ein harter Kern.'],
    opts: [{ e: '🍓', t: 'Erdbeere' }, { e: '🍒', t: 'Kirsche' }, { e: '🍐', t: 'Birne' }], ok: 1 });

  P.schatz.push({ id: 'sk_so23', zeit: 'sommer', typ: 'theater', titel: 'Das Gewitter zieht vorbei', rollen: ['Oma Grete', 'Till'],
    zeilen: [[0, 'Komm herein, Till. Es donnert schon.'], [1, 'Oh, ein Blitz! Der war aber hell.'],
      [0, 'Jetzt zählen wir, bis der Donner kommt.'], [1, 'Eins, zwei, drei, vier, fünf. Bumm!'],
      [0, 'Siehst du, das Gewitter ist noch weit weg.'], [1, 'Bei dir in der Stube ist es gemütlich.'],
      [0, 'Horch, der Regen wird schon leiser.'], [1, 'Und über dem Wald steht ein Regenbogen!']] });

  P.schatz.push({ id: 'sk_so24', zeit: 'sommer', typ: 'minibuch', e: '🐐',
    title: 'Zwei Ziegen auf dem Steg',
    pages: ['Über den Bach führt ein schmaler Steg. Von jeder Seite kommt eine Ziege.',
      'In der Mitte treffen sie sich. Keine will umkehren, und keine kommt vorbei.',
      'Da hat die ältere Ziege einen Einfall. Sie legt sich flach auf die Bretter.',
      'Die andere steigt vorsichtig über sie hinweg. So kommen beide trocken ans andere Ufer.'],
    q: { q: 'Was tut die ältere Ziege?', opts: ['Sie springt ins Wasser.', 'Sie legt sich hin.', 'Sie ruft den Hirten.'], ok: 1 } });

  P.schatz.push({ id: 'sk_so25', zeit: 'sommer', typ: 'zunge',
    verse: ['Hoch auf dem Heuwagen hocken Hahn, Henne und Hund.', 'Sieben Sensen sausen summend durch saftige Sommerwiesen.'] });

  P.schatz.push({ id: 'sk_so26', zeit: 'sommer', typ: 'raetsel',
    lines: ['Am Morgen liege ich auf jedem Grashalm.', 'Ich glitzere wie kleine Perlen.', 'Wenn die Sonne höher steigt, bin ich fort.'],
    opts: [{ e: '💧', t: 'Tau' }, { e: '🏖️', t: 'Sand' }, { e: '🐚', t: 'Muschel' }], ok: 0 });

  P.schatz.push({ id: 'sk_so27', zeit: 'sommer', typ: 'geheim', von: 'till', botschaft: 'WER SUCHT DER FINDET' });

  P.schatz.push({ id: 'sk_so28', zeit: 'sommer', typ: 'minibuch', e: '🌳',
    title: 'Die Wanderer und die Linde',
    pages: ['Zwei Wanderer gehen in der Mittagshitze über das Land. Müde legen sie sich unter eine alte Linde.',
      'Der eine schaut hinauf in die Zweige. „Schade, dieser Baum trägt kein Obst“, sagt er.',
      'Da rauscht es leise in den Blättern. „Ihr liegt doch gerade in meinem kühlen Schatten“, flüstert die Linde.',
      'Die Wanderer schauen sich an und werden still. Dann schlafen sie unter dem grünen Dach ein.'],
    q: { q: 'Was schenkt die Linde den Wanderern?', opts: ['kühlen Schatten', 'süße Beeren', 'frisches Wasser'], ok: 0 } });

  P.schatz.push({ id: 'sk_so29', zeit: 'sommer', typ: 'raetsel',
    lines: ['Ich war einmal grünes Gras.', 'Die Sonne hat mich getrocknet.', 'Im Winter fressen mich Kühe und Schafe.'],
    opts: [{ e: '🍂', t: 'Laub' }, { e: '🌾', t: 'Heu' }, { e: '❄️', t: 'Schnee' }], ok: 1 });

  P.schatz.push({ id: 'sk_so30', zeit: 'sommer', typ: 'theater', titel: 'Der Hahn und die Sonne', rollen: ['Hahn', 'Sonne'],
    zeilen: [[0, 'Kikeriki! Aufstehen, liebe Sonne!'], [1, 'Ich komme ja schon über den Berg.'],
      [0, 'Ohne mein Krähen würdest du verschlafen.'], [1, 'Meinst du? Ich gehe jeden Morgen auf.'],
      [0, 'Aber wer weckt dann die Hühner?'], [1, 'Das machst du. Darin bist du der Beste.'],
      [0, 'Dann wecken wir den Hof zusammen.'], [1, 'Abgemacht. Du mit Krähen, ich mit Licht.']] });

  P.schatz.push({ id: 'sk_so31', zeit: 'sommer', typ: 'minibuch', e: '🥛',
    title: 'Das Mädchen mit dem Milchkrug',
    pages: ['Ein Mädchen trägt einen Krug Milch zum Markt. Es trägt ihn oben auf dem Kopf.',
      'Unterwegs träumt es: „Für die Milch kaufe ich Eier. Aus den Eiern schlüpfen Küken.“',
      '„Dann habe ich viele Hühner“, denkt es. Vor Freude macht es einen Hüpfer.',
      'Platsch, da liegt der Krug im Gras! Die Träume sind fort. Nur die Katze freut sich und schleckt die Milch.'],
    q: { q: 'Wo trägt das Mädchen den Krug?', opts: ['auf dem Kopf', 'im Korb', 'auf dem Rücken'], ok: 0 } });

  P.schatz.push({ id: 'sk_so32', zeit: 'sommer', typ: 'zunge',
    verse: ['Schnecken erschrecken, wenn Schnecken an Schnecken schlecken.', 'Leichte Libellen lieben laue Luft über lila Lilien.'] });

  P.schatz.push({ id: 'sk_so33', zeit: 'sommer', typ: 'geheim', von: 'grete', botschaft: 'DER KLÜGERE GIBT NACH' });

  P.schatz.push({ id: 'sk_so34', zeit: 'sommer', typ: 'raetsel',
    lines: ['Ich bin rot und süß.', 'Meine kleinen Kerne trage ich außen.', 'Ich wachse dicht über dem Boden unter grünen Blättern.'],
    opts: [{ e: '🍒', t: 'Kirsche' }, { e: '🍅', t: 'Tomate' }, { e: '🍓', t: 'Erdbeere' }], ok: 2 });

  P.schatz.push({ id: 'sk_so35', zeit: 'sommer', typ: 'minibuch', e: '🦅',
    title: 'Der König der Vögel',
    pages: ['Die Vögel wollen einen König wählen. Wer am höchsten fliegt, soll es sein.',
      'Der Adler steigt höher als alle anderen. Doch in seinen Federn sitzt heimlich ein winziger Vogel.',
      'Als der Adler müde wird, schlüpft der Kleine hervor. Er flattert noch ein Stück höher.',
      '„König bin ich!“, ruft er. Seit diesem Tag nennt man ihn Zaunkönig.'],
    q: { q: 'Wo versteckt sich der kleine Vogel?', opts: ['im Nest', 'in den Federn des Adlers', 'hinter einer Wolke'], ok: 1 } });

  P.schatz.push({ id: 'sk_so36', zeit: 'sommer', typ: 'theater', titel: 'Die Schnecke geht auf Reisen', rollen: ['Grashüpfer', 'Schnecke'],
    zeilen: [[0, 'Wohin so früh am Morgen, Schnecke?'], [1, 'Zum Salatbeet. Ich bin seit gestern unterwegs.'],
      [0, 'Seit gestern? Ich bin mit drei Sprüngen dort.'], [1, 'Dafür habe ich mein Haus immer dabei.'],
      [0, 'Das ist fein. Und wenn es regnet?'], [1, 'Dann freue ich mich. Regen mag ich gern.'],
      [0, 'Ich nicht. Dann singe ich unter einem Blatt.'], [1, 'Sing nur! Mit Musik kriecht es sich leichter.']] });

  P.schatz.push({ id: 'sk_so37', zeit: 'sommer', typ: 'raetsel',
    lines: ['Ich bin golden und klebrig.', 'Viele kleine Sammlerinnen haben mich aus Blüten geholt.', 'Auf dem Brot schmecke ich süß.'],
    opts: [{ e: '🧈', t: 'Butter' }, { e: '🍯', t: 'Honig' }, { e: '🧀', t: 'Käse' }], ok: 1 });

  P.schatz.push({ id: 'sk_so38', zeit: 'sommer', typ: 'minibuch', e: '🐇',
    title: 'Die Hasen und die Frösche',
    pages: ['Die Hasen sind traurig. „Wir fürchten uns vor allem“, klagen sie. „Sogar vor dem Wind.“',
      'Eines Abends hoppeln sie zum Teich hinunter. Am Ufer sitzen viele Frösche im Gras.',
      'Die Frösche hören die Hasen kommen. Plitsch, platsch, springen sie alle erschrocken ins Wasser.',
      'Die Hasen staunen. Der älteste sagt: „Seht nur, jemand fürchtet sich sogar vor uns!“ Da wird ihnen leichter ums Herz.'],
    q: { q: 'Wohin springen die Frösche?', opts: ['auf einen Stein', 'ins Gebüsch', 'ins Wasser'], ok: 2 } });

  P.schatz.push({ id: 'sk_so39', zeit: 'sommer', typ: 'zunge',
    verse: ['Zwei Zwillinge zelten zwischen zwanzig Zwetschgenbäumen.', 'Acht alte Ameisen aßen am Abend Ananas.'] });

  P.schatz.push({ id: 'sk_so40', zeit: 'sommer', typ: 'geheim', von: 'emil', botschaft: 'LACHEN IST GESUND' });

  /* ---------- Herbst ---------- */

  P.schatz.push({ id: 'sk_he01', zeit: 'herbst', typ: 'raetsel',
    lines: ['Im Frühling war ich eine Blüte.', 'Jetzt habe ich rote Backen.', 'In meiner Mitte liegt ein Stern aus Kernen.'],
    opts: [{ e: '🍎', t: 'Apfel' }, { e: '🌰', t: 'Nuss' }, { e: '🎃', t: 'Kürbis' }], ok: 0 });

  P.schatz.push({ id: 'sk_he02', zeit: 'herbst', typ: 'minibuch', e: '🌰',
    title: 'Der Junge und die Nüsse',
    pages: ['Auf dem Tisch steht ein Krug voller Haselnüsse. Ein Junge greift hinein und nimmt eine große Handvoll.',
      'Doch der Hals vom Krug ist eng. Die volle Faust geht nicht wieder heraus.',
      'Der Junge zieht und zerrt und weint beinahe. Keine einzige Nuss will er loslassen.',
      '„Nimm nur die Hälfte“, rät die Großmutter. Da gleitet die Hand ganz leicht heraus.'],
    q: { q: 'Was ist in dem Krug?', opts: ['Kirschen', 'Haselnüsse', 'Murmeln'], ok: 1 } });

  P.schatz.push({ id: 'sk_he03', zeit: 'herbst', typ: 'zunge',
    verse: ['Sieben Riesen niesen, weil Nieselwinde bliesen.', 'Pflaumenpflücker pflücken pralle Pflaumen vom Pflaumenbaum.'] });

  P.schatz.push({ id: 'sk_he04', zeit: 'herbst', typ: 'minibuch', e: '🐭',
    title: 'Die riesige Rübe',
    pages: ['Der Großvater hat eine Rübe gesät. Im Herbst ist sie riesig geworden.',
      'Er zieht und zieht, doch die Rübe steckt fest. Da ruft er die Großmutter, und sie ruft das Enkelkind.',
      'Auch der Hund und die Katze fassen mit an. Alle ziehen, aber die Rübe rührt sich nicht.',
      'Zuletzt kommt die kleine Maus dazu. Hau ruck! Da purzeln alle ins Gras, und die Rübe ist heraus.'],
    q: { q: 'Wer hilft ganz zuletzt?', opts: ['das Huhn', 'die Maus', 'der Igel'], ok: 1 } });

  P.schatz.push({ id: 'sk_he05', zeit: 'herbst', typ: 'theater', titel: 'Unter dem Apfelbaum', rollen: ['Bäuerin Hanne', 'Till'],
    zeilen: [[0, 'Till, hältst du mir bitte den Korb?'], [1, 'Gern! Oh, der ist ja schon schwer.'],
      [0, 'Das sind die roten Äpfel von ganz oben.'], [1, 'Was machst du mit so vielen Äpfeln?'],
      [0, 'Aus den schönen wird Mus, aus den kleinen Saft.'], [1, 'Und die mit den braunen Flecken?'],
      [0, 'Die bekommt Bruno. Pferde lieben Äpfel.'], [1, 'Darf ich ihm gleich einen bringen?'],
      [0, 'Nur zu. Halte die Hand dabei schön flach.'], [1, 'Komm, Bruno! Hier ist dein Apfel.']] });

  P.schatz.push({ id: 'sk_he06', zeit: 'herbst', typ: 'raetsel',
    lines: ['Ich wachse unter der Erde.', 'Ich habe Augen und kann doch nicht sehen.', 'Im Herbst holt man mich vom Acker.'],
    opts: [{ e: '🐭', t: 'Maus' }, { e: '🥔', t: 'Kartoffel' }, { e: '🌽', t: 'Mais' }], ok: 1 });

  P.schatz.push({ id: 'sk_he07', zeit: 'herbst', typ: 'minibuch', e: '🎃',
    title: 'Die Eichel und der Kürbis',
    pages: ['Ein Bauer ruht unter einer großen Eiche aus. Neben ihm im Feld liegen dicke Kürbisse.',
      '„Seltsam“, denkt er. „Der dicke Kürbis wächst an dünnen Ranken und die kleine Eichel am großen Baum.“',
      'Da fällt eine Eichel herab, genau auf seine Nase. Plopp!',
      'Der Bauer reibt sich die Nase und lacht. „Wie gut, dass dort oben keine Kürbisse wachsen!“'],
    q: { q: 'Was fällt dem Bauern auf die Nase?', opts: ['eine Nuss', 'ein Apfel', 'eine Eichel'], ok: 2 } });

  P.schatz.push({ id: 'sk_he08', zeit: 'herbst', typ: 'geheim', von: 'hanne', botschaft: 'JEDER FÄNGT KLEIN AN' });

  P.schatz.push({ id: 'sk_he09', zeit: 'herbst', typ: 'raetsel',
    lines: ['Ich bin aus Papier und dünnen Leisten.', 'Mein langer Schwanz trägt bunte Schleifen.', 'Der Wind hebt mich hoch, und du hältst die Schnur.'],
    opts: [{ e: '🐦', t: 'Vogel' }, { e: '☁️', t: 'Wolke' }, { e: '🪁', t: 'Drachen' }], ok: 2 });

  P.schatz.push({ id: 'sk_he10', zeit: 'herbst', typ: 'minibuch', e: '🐓',
    title: 'Der Hahn und die Perle',
    pages: ['Der Hahn scharrt auf dem Hof nach Futter. Da blitzt etwas zwischen den Steinen.',
      'Es ist eine runde, weiße Perle. Der Hahn dreht sie mit dem Schnabel hin und her.',
      '„Schön bist du“, sagt er. „Ein Mensch würde sich über dich freuen.“',
      '„Aber satt machst du mich nicht.“ Er lässt die Perle liegen und pickt ein Gerstenkorn.'],
    q: { q: 'Was findet der Hahn zwischen den Steinen?', opts: ['eine Perle', 'einen Ring', 'einen Knopf'], ok: 0 } });

  P.schatz.push({ id: 'sk_he11', zeit: 'herbst', typ: 'theater', titel: 'Die Schwalbe sagt Ade', rollen: ['Schwalbe', 'Spatz'],
    zeilen: [[0, 'Spatz, ich komme, um Ade zu sagen.'], [1, 'Fliegst du wirklich schon fort?'],
      [0, 'Ja. Die Nächte werden kühl, und die Mücken fehlen.'], [1, 'Wohin geht denn deine Reise?'],
      [0, 'Weit nach Süden, über Berge und das Meer.'], [1, 'Ich bleibe hier. Ich finde immer ein paar Körner.'],
      [0, 'Pass gut auf unser Dorf auf, lieber Spatz.'], [1, 'Versprochen. Im Frühling warte ich hier auf dich.']] });

  P.schatz.push({ id: 'sk_he12', zeit: 'herbst', typ: 'zunge',
    verse: ['Stachelige Schalen schützen schlafende Kastanien.', 'Hörnchen horten hundert harte Haselnüsse im hohlen Holz.'] });

  P.schatz.push({ id: 'sk_he13', zeit: 'herbst', typ: 'minibuch', e: '🐉',
    title: 'Der Ritter Georg und der Drache',
    pages: ['Vor der Stadt liegt ein Drache am Brunnen. Niemand wagt mehr, dort Wasser zu holen.',
      'Da reitet der Ritter Georg heran. Sein Herz klopft, doch er reitet weiter.',
      'Ruhig blickt er dem Drachen in die Augen. Der Drache faucht noch einmal und duckt sich dann.',
      'Georg legt ihm ein Band um den Hals. Zahm wie ein Hündchen trottet der Drache hinter ihm her.'],
    q: { q: 'Wo liegt der Drache?', opts: ['am Brunnen', 'auf dem Berg', 'im Keller'], ok: 0 } });

  P.schatz.push({ id: 'sk_he14', zeit: 'herbst', typ: 'raetsel',
    lines: ['Ich trage einen Hut und habe doch keinen Kopf.', 'Ich stehe auf einem Bein im Moos.', 'Nach dem Regen wachse ich über Nacht.'],
    opts: [{ e: '🍄', t: 'Pilz' }, { e: '🌼', t: 'Blume' }, { e: '🌲', t: 'Tanne' }], ok: 0 });

  P.schatz.push({ id: 'sk_he15', zeit: 'herbst', typ: 'geheim', von: 'grete', botschaft: 'ALLES HAT SEINE ZEIT' });

  P.schatz.push({ id: 'sk_he16', zeit: 'herbst', typ: 'minibuch', e: '🐜',
    title: 'Die Ameise und das Weizenkorn',
    pages: ['Eine Ameise findet im Herbst ein Weizenkorn. Mühsam schleppt sie es zu ihrem Bau.',
      '„Bitte lass mich hier in der Erde“, flüstert das Korn. „Im nächsten Sommer gebe ich dir hundert Körner zurück.“',
      'Die Ameise überlegt lange. Dann gräbt sie eine kleine Mulde und deckt das Korn zu.',
      'Im Sommer kommt sie wieder. Dort steht ein goldener Halm mit einer vollen Ähre.'],
    q: { q: 'Was verspricht das Korn der Ameise?', opts: ['ein neues Haus', 'einen warmen Winter', 'hundert Körner'], ok: 2 } });

  P.schatz.push({ id: 'sk_he17', zeit: 'herbst', typ: 'theater', titel: 'Der Drachen steigt', rollen: ['Till', 'Opa Jakob'],
    zeilen: [[0, 'Opa Jakob, der Drachen ist fertig!'], [1, 'Schön bunt. Hat er auch einen langen Schwanz?'],
      [0, 'Ja, mit sieben Schleifen aus Papier.'], [1, 'Dann komm aufs Stoppelfeld. Dort weht der Wind.'],
      [0, 'Ich laufe los. Lass ihn jetzt los!'], [1, 'Er steigt! Gib ihm mehr Schnur.'],
      [0, 'Schau, er tanzt höher als der Kirchturm!'], [1, 'Halt gut fest. Heute will er zu den Wolken.']] });

  P.schatz.push({ id: 'sk_he18', zeit: 'herbst', typ: 'raetsel',
    lines: ['Ich wohne in einer grünen Hülle mit Stacheln.', 'Wenn ich falle, springt sie auf.', 'Ich bin braun und glänze wie poliert.'],
    opts: [{ e: '🦔', t: 'Igel' }, { e: '🍎', t: 'Apfel' }, { e: '🌰', t: 'Kastanie' }], ok: 2 });

  P.schatz.push({ id: 'sk_he19', zeit: 'herbst', typ: 'minibuch', e: '👨‍🌾',
    title: 'Die sieben Stäbe',
    pages: ['Ein Bauer hat sieben Kinder, die sich oft streiten. Eines Abends bringt er sieben Stäbe mit.',
      'Er bindet sie zu einem Bündel. „Wer kann das zerbrechen?“, fragt er.',
      'Jedes Kind versucht es, doch das Bündel hält. Dann löst der Vater die Schnur.',
      'Nun bricht jeder Stab ganz leicht, knack. Die Kinder sehen einander an und rücken zusammen.'],
    q: { q: 'Wie viele Stäbe bringt der Vater mit?', opts: ['drei', 'sieben', 'zwölf'], ok: 1 } });

  P.schatz.push({ id: 'sk_he20', zeit: 'herbst', typ: 'zunge',
    verse: ['Spinnen spinnen spät noch spinnwebfeine Spitzen.', 'Dicker Dunst deckt dreizehn Dächer drunten im Dorf.'] });

  P.schatz.push({ id: 'sk_he21', zeit: 'herbst', typ: 'geheim', von: 'emil', botschaft: 'BEI WIND UND WETTER' });

  P.schatz.push({ id: 'sk_he22', zeit: 'herbst', typ: 'minibuch', e: '🦊',
    title: 'Der Fuchs und die Gänse',
    pages: ['Der Fuchs schleicht auf die Wiese zu den Gänsen. „Ihr kommt mir gerade recht“, sagt er.',
      '„Lass uns vorher noch ein Lied singen“, bittet die älteste Gans. Der Fuchs nickt.',
      'Da fängt die erste an: „Ga, ga, ga!“ Die zweite stimmt ein, dann die dritte und alle anderen.',
      'Der Fuchs wartet und wartet. Und wenn die Gänse nicht aufgehört haben, singen sie noch heute.'],
    q: { q: 'Was wollen die Gänse noch tun?', opts: ['ein Nest bauen', 'Wasser trinken', 'ein Lied singen'], ok: 2 } });

  P.schatz.push({ id: 'sk_he23', zeit: 'herbst', typ: 'raetsel',
    lines: ['Ich bin aus buntem Papier.', 'In mir wohnt ein kleines Licht.', 'An einem Stab trägst du mich durch den Abend.'],
    opts: [{ e: '🌙', t: 'Mond' }, { e: '🕯️', t: 'Kerze' }, { e: '🏮', t: 'Laterne' }], ok: 2 });

  P.schatz.push({ id: 'sk_he24', zeit: 'herbst', typ: 'theater', titel: 'Der Wind und das Blatt', rollen: ['Wind', 'Blatt'],
    zeilen: [[0, 'Komm, kleines Blatt, flieg mit mir!'], [1, 'Ich traue mich nicht. Hier oben ist mein Platz.'],
      [0, 'Du bist schon ganz golden. Es ist Zeit.'], [1, 'Und wenn ich falle?'],
      [0, 'Du fällst nicht. Ich trage dich.'], [1, 'Versprichst du es mir?'],
      [0, 'Versprochen. Eins, zwei, drei, lass los!'], [1, 'Hui, ich tanze! Fliegen ist wunderschön.']] });

  P.schatz.push({ id: 'sk_he25', zeit: 'herbst', typ: 'minibuch', e: '🦌',
    title: 'Der Hirsch am Waldsee',
    pages: ['Ein Hirsch trinkt am Waldsee und sieht sein Spiegelbild. „Wie prächtig ist mein Geweih!“, denkt er.',
      '„Nur meine Beine sind viel zu dünn.“ Da bellen plötzlich Hunde im Wald.',
      'Der Hirsch springt davon. Seine dünnen Beine tragen ihn schnell wie der Wind.',
      'Im Dickicht aber bleibt das Geweih an den Ästen hängen. Mit einem Ruck reißt er sich los und ist frei.'],
    q: { q: 'Was findet der Hirsch zu dünn?', opts: ['seine Beine', 'seinen Hals', 'seine Ohren'], ok: 0 } });

  P.schatz.push({ id: 'sk_he26', zeit: 'herbst', typ: 'zunge',
    verse: ['Brausende Böen blasen bunte Blätter über breite Brücken.', 'Dreißig Drachen drehen sich droben im Dreieck.'] });

  P.schatz.push({ id: 'sk_he27', zeit: 'herbst', typ: 'raetsel',
    lines: ['Ich hänge zwischen zwei Zweigen.', 'Am Morgen trage ich Perlen aus Tau.', 'Eine kleine Weberin mit acht Beinen hat mich gemacht.'],
    opts: [{ e: '🧣', t: 'Schal' }, { e: '🕸️', t: 'Spinnennetz' }, { e: '🧶', t: 'Wollknäuel' }], ok: 1 });

  P.schatz.push({ id: 'sk_he28', zeit: 'herbst', typ: 'geheim', von: 'jakob', botschaft: 'KOMMT ZEIT KOMMT RAT' });

  P.schatz.push({ id: 'sk_he29', zeit: 'herbst', typ: 'minibuch', e: '🌙',
    title: 'Ein Kleid für den Mond',
    pages: ['Der Mond friert in den langen Herbstnächten. „Mutter, näh mir ein warmes Kleid“, bittet er.',
      'Die Mutter holt Nadel und Faden. Dann schaut sie ihn lange an und seufzt.',
      '„Einmal bist du rund wie ein Kürbis“, sagt sie. „Dann wieder schmal wie eine Sichel.“',
      '„Kein Kleid kann dir immer passen.“ Da lacht der Mond und hüllt sich in eine Wolke.'],
    q: { q: 'Worum bittet der Mond seine Mutter?', opts: ['um eine Laterne', 'um ein Lied', 'um ein Kleid'], ok: 2 } });

  P.schatz.push({ id: 'sk_he30', zeit: 'herbst', typ: 'raetsel',
    lines: ['Am Abend raschle ich durch das Laub.', 'Ich suche Käfer, Würmer und Schnecken.', 'Wenn ich erschrecke, rolle ich mich zur Kugel.'],
    opts: [{ e: '🐭', t: 'Maus' }, { e: '🦔', t: 'Igel' }, { e: '🐿️', t: 'Eichhörnchen' }], ok: 1 });

  P.schatz.push({ id: 'sk_he31', zeit: 'herbst', typ: 'theater', titel: 'Die Laterne leuchtet', rollen: ['Till', 'Oma Grete'],
    zeilen: [[0, 'Oma Grete, meine Laterne ist fertig!'], [1, 'Zeig einmal her. Oh, mit Sonne und Mond!'],
      [0, 'Die Sterne habe ich selbst ausgeschnitten.'], [1, 'Sehr fein. Jetzt fehlt nur noch das Licht.'],
      [0, 'Zündest du es mir bitte an?'], [1, 'Ja. So, nun halte den Stab schön ruhig.'],
      [0, 'Wie sie leuchtet! Ganz golden.'], [1, 'Dann komm. Wir gehen zusammen zum Laternenzug.']] });

  P.schatz.push({ id: 'sk_he32', zeit: 'herbst', typ: 'geheim', von: 'gesa', botschaft: 'NEUE BESEN KEHREN GUT' });

  P.schatz.push({ id: 'sk_he33', zeit: 'herbst', typ: 'minibuch', e: '🧥',
    title: 'Martin und der Mantel',
    pages: ['An einem kalten Abend reitet der Soldat Martin zum Stadttor. Der Wind pfeift, und es schneit.',
      'Am Tor sitzt ein armer Mann im Schnee. Er hat nur dünne Lumpen an und friert.',
      'Martin hält sein Pferd an. Er nimmt seinen roten Mantel und teilt ihn mit dem Schwert.',
      'Die eine Hälfte legt er dem Mann um die Schultern. Der Mann lächelt, und Martin reitet still weiter.'],
    q: { q: 'Was teilt Martin mit dem armen Mann?', opts: ['sein Brot', 'seinen Mantel', 'seine Decke'], ok: 1 } });

  P.schatz.push({ id: 'sk_he34', zeit: 'herbst', typ: 'zunge',
    verse: ['Runde Räder rollen rumpelnd über raue Rübenäcker.', 'Kluge Köche kochen klare Kürbissuppe im Kupferkessel.'] });

  P.schatz.push({ id: 'sk_he35', zeit: 'herbst', typ: 'raetsel',
    lines: ['Ich bin grau und ganz leise.', 'Am Morgen liege ich über den Wiesen.', 'Wer in mir steht, sieht nicht weit.'],
    opts: [{ e: '🌫️', t: 'Nebel' }, { e: '🌧️', t: 'Regen' }, { e: '🌬️', t: 'Wind' }], ok: 0 });

  P.schatz.push({ id: 'sk_he36', zeit: 'herbst', typ: 'minibuch', e: '🔔',
    title: 'Der Rat der Mäuse',
    pages: ['In der Scheune halten die Mäuse Rat. Die Katze schleicht so leise, dass keine sie kommen hört.',
      '„Wir hängen ihr eine Glocke um“, piepst eine junge Maus. Alle Mäuse jubeln.',
      'Da fragt die älteste Maus: „Und wer hängt der Katze die Glocke um?“',
      'Nun wird es ganz still in der Scheune. Eine Maus nach der anderen schaut auf ihre Pfoten.'],
    q: { q: 'Was wollen die Mäuse der Katze umhängen?', opts: ['eine Glocke', 'ein Band', 'eine Kette'], ok: 0 } });

  P.schatz.push({ id: 'sk_he37', zeit: 'herbst', typ: 'theater', titel: 'Eichhörnchen und Igel', rollen: ['Eichhörnchen', 'Igel'],
    zeilen: [[0, 'Igel, was raschelst du da im Laub?'], [1, 'Ich baue mein Nest für den Winter.'],
      [0, 'Ich verstecke lieber Nüsse. Hier eine, dort eine.'], [1, 'Findest du sie denn alle wieder?'],
      [0, 'Fast alle. Aus den anderen wachsen neue Bäume.'], [1, 'Ich fresse mich jetzt rund und schlafe dann lange.'],
      [0, 'Dann schlaf gut, mein stacheliger Freund.'], [1, 'Bis zum Frühling! Pass gut auf deine Nüsse auf.']] });

  P.schatz.push({ id: 'sk_he38', zeit: 'herbst', typ: 'raetsel',
    lines: ['Im Sommer war ich grün.', 'Jetzt bin ich gelb und rot.', 'Der Wind pflückt mich, und ich tanze zur Erde.'],
    opts: [{ e: '🦋', t: 'Schmetterling' }, { e: '🍁', t: 'Blatt' }, { e: '❄️', t: 'Schneeflocke' }], ok: 1 });

  P.schatz.push({ id: 'sk_he39', zeit: 'herbst', typ: 'geheim', von: 'konrad', botschaft: 'WER WAGT GEWINNT' });

  P.schatz.push({ id: 'sk_he40', zeit: 'herbst', typ: 'zunge',
    verse: ['Lauter liebe Leute lassen lustige Laternen leuchten.', 'Knollige Kartoffeln kullern klappernd aus dem krummen Korb.'] });

})(window.L = window.L || {});
