/* Lieschen – Sommer, Woche 3 (15.–21. Juni): Glühwürmchen und Sommernacht.
 * Sommersonnenwende (21. Juni): die kürzeste Nacht des Jahres. Roter Faden: Marei, Till, {name} und das Sommerglas.
 * Aufgaben-ids: <ort>_<form><stufe><nummer>. Neue Aufgaben einer Stufe nur hinten anhängen.
 */
(function (L) {
  'use strict';
  var C = L.content;
  C.wochen = C.wochen || {};

  function add(typ, ort, l1, l2, l3) {
    C[typ] = C[typ] || [];
    [l1, l2, l3].forEach(function (list, i) {
      list.forEach(function (x, k) {
        x.id = ort + '_' + typ + (i + 1) + (k + 1); x.lvl = i + 1; x.place = ort;
        C[typ].push(x);
      });
    });
  }

  C.sheets.push({ id: 'wk_so03', name: 'Glühwürmchen und Sommernacht', book: 'Sommer', season: 'sommer', week: 3, color: '#3f4f6e' });
  C.wochen.wk_so03 = {
    thema: 'Glühwürmchen und Sommernacht',
    gruss: 'Die Nächte sind jetzt kurz und warm. In der Hecke tanzen kleine Lichter. Heute darfst du ein bisschen länger wach bleiben!',
    vorschau: 'Bald kommen die Glühwürmchen. Dann leuchtet die Hecke in der warmen Nacht.',
    spruch: ['Kleines Licht im Heckengrün,', 'seh dich durch die Dämmrung ziehn.', 'Mond und Sterne halten Wacht:', 'Gute, warme Sommernacht.'],
    fund: { e: '🦉', t: 'Eulenfeder' },
    szene: 'Warme Sommernacht unter Mond und Sternen: vorn zwei runde Büsche voller Glühwürmchen mit zwei Kindern, ein Weiher mit Rohrkolben, Frosch und Ente, ein großer Baum mit Eule, Fuchs und Igel, hinten ein weißes Zelt mit Laterne und gestreifter Decke, am Rand ein Reh.'
  };

  C.places.push(
    { id: 'wk_so03a', sheet: 'wk_so03', name: 'Die Glühwürmchenhecke', acc: 'die Glühwürmchenhecke', to: 'zur Glühwürmchenhecke', dat: 'der Glühwürmchenhecke',
      unlock: 0, color: '#5d7a5a', mix: { blitz: 3, wortsuche: 3 },
      intro: 'Wenn es dunkel wird, gehen in der Hecke kleine Lichter an. Sie blinken auf und sind gleich wieder fort. Schau schnell und genau: Welches Wort hat geleuchtet? Und wo verstecken sich die Wörter im Gitter?',
      outdoor: ['Geh in der Dämmerung mit einem Erwachsenen an eine Hecke oder an den Waldrand. Siehst du kleine Lichter?', 'Stell dich am Abend still hin und zähl die ersten Sterne, die du entdeckst.', 'Hör in der Dämmerung genau hin: Welche Tiere sind jetzt noch wach?', 'Schau, wann heute die Sonne untergeht. Wie lange bleibt es danach noch hell?'],
      hands: ['Mal mit Wachsmalkreide gelbe Punkte auf dunkles Papier: eine Hecke voller Glühwürmchen.', 'Stich mit einem Erwachsenen kleine Löcher in dunkles Papier und halte es vor eine Lampe.', 'Knete aus Bienenwachs ein kleines Glühwürmchen mit einem hellen Bauch.'],
      bild: 'Zwei runde Büsche, in denen Glühwürmchen leuchten, davor zwei Kinder, daneben eine Laterne.' },
    { id: 'wk_so03b', sheet: 'wk_so03', name: 'Der Mondweiher', acc: 'den Mondweiher', to: 'zum Mondweiher', dat: 'dem Mondweiher',
      unlock: 1, color: '#4f6f8f', mix: { vers: 3, wer: 3 },
      intro: 'Im Weiher schwimmt der Mond wie ein heller Teller. Der Frosch singt sein Abendlied, und die Ente steckt den Kopf unter den Flügel. Hier klingen Verse, und du findest heraus, wer gemeint ist.',
      outdoor: ['Schau am Abend in eine Pfütze, einen Teich oder eine Wasserschale. Siehst du den Himmel darin?', 'Hör, ob irgendwo ein Frosch quakt. Kannst du ihn nachmachen?', 'Such den Mond am Himmel. Ist er rund, halb oder schmal wie eine Sichel?', 'Leg ein Blatt auf ein stilles Wasser und schau, wohin es treibt.'],
      hands: ['Mal mit Wasserfarben nass in nass einen dunkelblauen Weiher und tupf einen hellen Mond hinein.', 'Schneide aus gelbem Papier einen Mond aus und leg ihn in eine Schale mit Wasser.', 'Falte aus grünem Papier ein Seerosenblatt und setz einen Frosch aus Knete darauf.'],
      bild: 'Ein blauer Weiher mit Rohrkolben, ein Frosch und eine Ente am Wasser, bunte Blumen am Ufer, Glühwürmchen in der Luft.' },
    { id: 'wk_so03c', sheet: 'wk_so03', name: 'Der Eulenbaum', acc: 'den Eulenbaum', to: 'zum Eulenbaum', dat: 'dem Eulenbaum',
      unlock: 3, color: '#6b5a45', mix: { raetsel: 3, minibuch: 3 },
      intro: 'In der Höhle des alten Baums wohnt die Eule. Sie schläft am Tag und wacht in der Nacht. Unten schnüffelt der Igel, und der Fuchs schleicht vorbei. Die Eule kennt viele Rätsel und kleine Bücher vom Wald bei Nacht.',
      outdoor: ['Such einen alten Baum. Hat er ein Loch, in dem ein Tier wohnen könnte?', 'Leg das Ohr an einen Baumstamm und horch eine Weile.', 'Schau am Abend, ob du eine Fledermaus fliegen siehst.', 'Geh leise wie ein Fuchs ein paar Schritte, ohne dass man dich hört.'],
      hands: ['Knete eine Eule mit großen, runden Augen.', 'Mal einen Baum mit einer Höhle und setz eine Eule hinein.', 'Bastle aus einem Tannenzapfen und etwas Filz einen kleinen Igel.'],
      bild: 'Ein großer Laubbaum mit einer Eule in der Höhle, darunter ein Fuchs und ein Igel, daneben eine leuchtende Laterne.' },
    { id: 'wk_so03d', sheet: 'wk_so03', name: 'Das Nachtlager', acc: 'das Nachtlager', to: 'zum Nachtlager', dat: 'dem Nachtlager',
      unlock: 5, color: '#7a6a8e', mix: { treppe: 3, wortfamilie: 3 },
      intro: 'Unter dem Sternenhimmel steht ein kleines Zelt. Die Decke ist ausgebreitet, die Laterne brennt, und am Waldrand schaut ein Reh herüber. Hier wachsen Sätze Stufe um Stufe, und Wörter finden ihre Familie.',
      outdoor: ['Leg dich am Abend auf eine Decke im Garten und schau in den Himmel.', 'Such dir einen Stern aus und gib ihm einen Namen.', 'Hör mit geschlossenen Augen: Wie klingt die Nacht?', 'Riech an der Abendluft. Duftet sie anders als am Mittag?'],
      hands: ['Bau aus einer Decke und zwei Stühlen ein Zelt für die Nacht.', 'Mal einen Sternenhimmel: dunkelblaues Papier, gelbe und weiße Punkte.', 'Falte ein Tuch zu einem kleinen Kissen und leg es in dein Zelt.'],
      bild: 'Ein weißes Zelt unter Mond und Sternen, davor eine gestreifte Decke, zwei Kinder und eine Laterne, am Rand ein Reh.' }
  );

  /* ----- Die Glühwürmchenhecke: Blitzwort und Wortsuche ----- */
  add('blitz', 'wk_so03a', [
    { w: 'Licht', no: ['Lied', 'Loch'] },
    { w: 'Nacht', no: ['Naht', 'Macht'] },
    { w: 'Mond', no: ['Mund', 'Mode'] },
    { w: 'Stern', no: ['Stein', 'Stirn'] },
    { w: 'Hecke', no: ['Decke', 'Hexe'] }
  ], [
    { w: 'leuchten', no: ['lauschen', 'leichter', 'Leuchter'] },
    { w: 'Glühwurm', no: ['Glühbirne', 'Regenwurm', 'Mehlwurm'] },
    { w: 'dunkel', no: ['Dackel', 'Onkel', 'Dunst'] },
    { w: 'funkeln', no: ['fangen', 'Funken', 'Fenchel'] },
    { w: 'Abend', no: ['Atem', 'aber', 'Abendrot'] }
  ], [
    { w: 'Sommernacht', no: ['Sternennacht', 'Sommerzeit', 'Sommerfahrt'] },
    { w: 'Glühwürmchen', no: ['Würmchen', 'Glöckchen', 'Gänseblümchen'] },
    { w: 'Fledermaus', no: ['Feldmaus', 'Fledermäuse', 'Spitzmaus'] },
    { w: 'Mondschein', no: ['Mondstein', 'Sonnenschein', 'Mondsichel'] },
    { w: 'Sonnenwende', no: ['Sonnenblende', 'Sonnenwind', 'Sommerende'] }
  ]);
  add('wortsuche', 'wk_so03a', [
    { words: ['MOND', 'LICHT'], e: ['🌙', '🕯️'] },
    { words: ['NACHT', 'EULE'], e: ['🌃', '🦉'] },
    { words: ['STERN', 'IGEL'], e: ['⭐', '🦔'] },
    { words: ['FUCHS', 'REH'], e: ['🦊', '🦌'] },
    { words: ['HECKE', 'GRAS'], e: ['🌳', '🌱'] }
  ], [
    { words: ['EULE', 'MAUS', 'BAUM'], e: ['🦉', '🐭', '🌳'] },
    { words: ['KÄFER', 'LICHT', 'BUSCH'] },
    { words: ['FROSCH', 'TEICH', 'ENTE'], size: 6, e: ['🐸', '💧', '🦆'] },
    { words: ['GRILLE', 'NACHT', 'RUHE'], size: 6 }
  ], [
    { words: ['FUNKEN', 'MOND', 'SCHLAF'], size: 6 },
    { words: ['STERNE', 'WALD', 'EULE', 'REH'], size: 6 },
    { words: ['FALTER', 'MOTTE', 'IGEL'], size: 6 },
    { words: ['DUNKEL', 'LEISE', 'WARM'], size: 6 }
  ]);

  /* ----- Der Mondweiher: Verse und „Wer ist gemeint?“ ----- */
  add('vers', 'wk_so03b', [
    { lines: ['Der Mond ist rund,', 'der Mond ist hell.', 'Ein Fisch springt hoch', 'und taucht ganz _.'], ok: 'schnell', no: ['tief', 'still'] },
    { lines: ['Der Frosch sitzt still', 'am Weiherrand.', 'Er hat ein Blatt', 'als Hut zur _.'], ok: 'Hand', no: ['Seite', 'Nacht'] },
    { lines: ['Die Nacht ist da,', 'der Tag ist aus.', 'Die Ente schwimmt', 'zu sich nach _.'], ok: 'Haus', no: ['Nest', 'See'] },
    { lines: ['Im Wasser glänzt', 'ein kleiner Stern.', 'Der Frosch, der hat', 'ihn gar so _.'], ok: 'gern', no: ['lieb', 'oft'] },
    { lines: ['Die Ente schläft,', 'der Kopf ist weg.', 'Er steckt im Flügel', 'wie im _.'], ok: 'Versteck', no: ['Nest', 'Bett'] }
  ], [
    { lines: ['Die Grille zirpt,', 'der Kauz ruft laut,', 'der Weiher hat sich', 'ein Mondbett _.'], ok: 'gebaut', no: ['gemacht', 'gelegt'] },
    { lines: ['Im Schilf, da raschelt', 'leis der Wind.', 'Er singt ein Lied', 'für jedes _.'], ok: 'Kind', no: ['Tier', 'Haus'] },
    { lines: ['Der Mond schaut tief', 'ins Wasser hinein.', 'Da sieht er unten', 'den eigenen _.'], ok: 'Schein', no: ['Kopf', 'Glanz'] },
    { lines: ['Die Frösche singen', 'im Chor am Teich,', 'der eine laut,', 'der andre _.'], ok: 'weich', no: ['leise', 'still'] },
    { lines: ['Glühwürmchen fliegen', 'übers Wasser hin.', 'Sie tragen Lichter', 'mit frohem _.'], ok: 'Sinn', no: ['Herz', 'Mut'] }
  ], [
    { lines: ['Wenn die Sonne untergeht', 'und der Wind ganz leise weht,', 'ruht der Weiher still und glatt', 'wie ein großes, blankes _.'], ok: 'Blatt', no: ['Glas', 'Tuch'] },
    { lines: ['Die Ente hat ihr Nest gebaut', 'im Schilf, wo sie nach Sternen schaut.', 'Sie zählt sie leis von eins bis zehn', 'und hat dann keinen mehr _.'], ok: 'gesehn', no: ['gezählt', 'bemerkt'] },
    { lines: ['Der Frosch springt nach dem Mond hinein,', 'er möchte gern beim Monde sein.', 'Doch nur die Wellen gehen rund,', 'der Frosch sitzt wieder auf dem _.'], ok: 'Grund', no: ['Stein', 'Blatt'] },
    { lines: ['Am Abend, wenn es dunkel wird,', 'die Fledermaus durchs Dunkel schwirrt.', 'Sie fliegt im Zickzack, schnell und leicht,', 'bis sie den Weiher bald _.'], ok: 'erreicht', no: ['gefunden', 'berührt'] }
  ]);
  add('wer', 'wk_so03b', [
    { s: 'Der Frosch sitzt am Teich. *Er* quakt laut.', opts: [{ t: 'Frosch', e: '🐸' }, { t: 'Teich', e: '💧' }], ok: 0 },
    { s: 'Die Ente sieht den Mond. *Sie* schwimmt hin.', opts: [{ t: 'Ente', e: '🦆' }, { t: 'Mond', e: '🌙' }], ok: 0 },
    { s: 'Der Mond ist im Wasser. *Es* ist ganz still.', opts: [{ t: 'Mond', e: '🌙' }, { t: 'Wasser', e: '💧' }], ok: 1 },
    { s: 'Das Kind sieht eine Mücke. *Sie* summt.', opts: [{ t: 'Kind', e: '🧒' }, { t: 'Mücke', e: '🦟' }], ok: 1 },
    { s: 'Der Igel trifft die Maus. *Sie* rennt weg.', opts: [{ t: 'Igel', e: '🦔' }, { t: 'Maus', e: '🐭' }], ok: 1 }
  ], [
    { s: 'Marei zeigt auf einen Frosch. *Er* sitzt auf einem Stein.', opts: [{ t: 'Marei', e: '👧' }, { t: 'Frosch', e: '🐸' }], ok: 1 },
    { s: 'Die Mücke tanzt über dem Schilf. *Es* biegt sich im Wind.', opts: [{ t: 'Mücke', e: '🦟' }, { t: 'Schilf', e: '🌾' }], ok: 1 },
    { s: 'Die Ente ruft ihre Küken. *Sie* paddeln schnell zum Ufer.', opts: [{ t: 'Ente', e: '🦆' }, { t: 'Küken', e: '🐥' }], ok: 1 },
    { s: 'Der Mond scheint auf die Seerose. *Sie* hat ihre Blüte geschlossen.', opts: [{ t: 'Mond', e: '🌙' }, { t: 'Seerose', e: '🌸' }], ok: 1 },
    { s: 'Till hört eine Kröte. *Sie* singt tief und leise.', opts: [{ t: 'Till', e: '👦' }, { t: 'Kröte', e: '🐸' }], ok: 1 }
  ], [
    { s: 'Die Kinder sitzen am Ufer. Ein Frosch springt mit einem Satz ins Wasser. Nun sind *sie* ganz nass.', opts: [{ t: 'Kinder', e: '🧒' }, { t: 'Frosch', e: '🐸' }, { t: 'Weiher', e: '💧' }], ok: 0 },
    { s: 'Die Ente schläft im Schilf. Da schleicht der Fuchs leise heran. Doch *sie* hört ihn und fliegt davon.', opts: [{ t: 'Ente', e: '🦆' }, { t: 'Fuchs', e: '🦊' }, { t: 'Schilf', e: '🌾' }], ok: 0 },
    { s: 'Eine Fledermaus jagt über dem Weiher. Die Mücken tanzen im Mondlicht. Die Fledermaus fängt *sie* im Flug.', opts: [{ t: 'Fledermaus', e: '🦇' }, { t: 'Mücken', e: '🦟' }, { t: 'Mond', e: '🌙' }], ok: 1 },
    { s: 'Till hat eine Laterne mitgebracht. Marei hält sie hoch über das Wasser. Da sieht *sie* einen Fisch.', opts: [{ t: 'Till', e: '👦' }, { t: 'Marei', e: '👧' }, { t: 'Laterne', e: '🏮' }], ok: 1 },
    { s: 'Der Kauz ruft aus dem Baum. Die Maus erschrickt und huscht ins Gras. Dort ist *sie* sicher.', opts: [{ t: 'Kauz', e: '🦉' }, { t: 'Maus', e: '🐭' }, { t: 'Baum', e: '🌳' }], ok: 1 }
  ]);

  /* ----- Der Eulenbaum: Rätsel und kleine Bücher ----- */
  add('raetsel', 'wk_so03c', [
    { lines: ['Ich schlafe am Tag.', 'Ich rufe in der Nacht.', 'Ich habe große Augen.'], opts: [{ t: 'Eule', e: '🦉' }, { t: 'Hahn', e: '🐓' }, { t: 'Fisch', e: '🐟' }], ok: 0 },
    { lines: ['Ich habe Stacheln.', 'Ich suche Käfer.', 'Ich bin klein und rund.'], opts: [{ t: 'Hase', e: '🐇' }, { t: 'Kröte', e: '🐸' }, { t: 'Igel', e: '🦔' }], ok: 2 },
    { lines: ['Ich bin rot.', 'Mein Schwanz ist buschig.', 'Ich schleiche durch die Nacht.'], opts: [{ t: 'Fuchs', e: '🦊' }, { t: 'Maus', e: '🐭' }, { t: 'Ente', e: '🦆' }], ok: 0 },
    { lines: ['Ich bin hell und rund.', 'Ich stehe am Himmel.', 'Ich scheine in der Nacht.'], opts: [{ t: 'Sonne', e: '☀️' }, { t: 'Mond', e: '🌙' }, { t: 'Ball', e: '⚽' }], ok: 1 },
    { lines: ['Ich bin ganz klein.', 'Mein Bauch leuchtet.', 'Ich fliege an der Hecke.'], opts: [{ t: 'Glühwürmchen', e: '✨' }, { t: 'Stern', e: '⭐' }, { t: 'Laterne', e: '🏮' }], ok: 0 }
  ], [
    { lines: ['Ich fliege ohne Federn.', 'Am Tag hänge ich kopfüber.', 'In der Nacht fange ich Mücken.'], opts: [{ t: 'Eule', e: '🦉' }, { t: 'Fledermaus', e: '🦇' }, { t: 'Schmetterling', e: '🦋' }], ok: 1 },
    { lines: ['Ich bin aus Glas und Metall.', 'In mir brennt eine Kerze.', 'Ich leuchte dir den Weg.'], opts: [{ t: 'Mond', e: '🌙' }, { t: 'Laterne', e: '🏮' }, { t: 'Krug', e: '🏺' }], ok: 1 },
    { lines: ['Ich wohne unter der Erde.', 'In der Nacht komme ich heraus.', 'Mein Kopf ist schwarz und weiß gestreift.'], opts: [{ t: 'Dachs', e: '🦡' }, { t: 'Kuh', e: '🐄' }, { t: 'Maus', e: '🐭' }], ok: 0 },
    { lines: ['Ich sitze im Gras und singe.', 'Mein Lied klingt wie zirp, zirp.', 'Meine Hinterbeine sind lang.'], opts: [{ t: 'Frosch', e: '🐸' }, { t: 'Vogel', e: '🐦' }, { t: 'Grille', e: '🦗' }], ok: 2 },
    { lines: ['Ich bin ein Haus aus Stoff.', 'Man kann in mir schlafen.', 'Am Morgen packt man mich ein.'], opts: [{ t: 'Zelt', e: '⛺' }, { t: 'Bett', e: '🛏️' }, { t: 'Hütte', e: '🏠' }], ok: 0 }
  ], [
    { lines: ['Ich bin ein Vogel, doch man hört mich kaum fliegen.', 'Meine Federn sind weich wie Samt.', 'Ich kann den Kopf fast ganz herumdrehen.', 'Am liebsten fange ich Mäuse.'], opts: [{ t: 'Amsel', e: '🐦' }, { t: 'Eule', e: '🦉' }, { t: 'Ente', e: '🦆' }], ok: 1 },
    { lines: ['Ich habe einen spitzen Rüssel.', 'Ich trinke gern ein bisschen Blut.', 'Wenn ich an deinem Ohr summe, kannst du nicht schlafen.'], opts: [{ t: 'Biene', e: '🐝' }, { t: 'Mücke', e: '🦟' }, { t: 'Marienkäfer', e: '🐞' }], ok: 1 },
    { lines: ['Am Tag sehe ich aus wie ein kleiner, brauner Käfer.', 'Doch in der Nacht leuchtet mein Bauch.', 'Im Juni suche ich mit meinem Licht einen Freund.'], opts: [{ t: 'Marienkäfer', e: '🐞' }, { t: 'Glühwürmchen', e: '✨' }, { t: 'Biene', e: '🐝' }], ok: 1 },
    { lines: ['Ich laufe auf schmalen Hufen leise durch den Wald.', 'Mein Fell ist braun, und als Kind hatte ich weiße Flecken.', 'Im Morgengrauen fresse ich Gras am Waldrand.'], opts: [{ t: 'Reh', e: '🦌' }, { t: 'Fuchs', e: '🦊' }, { t: 'Hase', e: '🐇' }], ok: 0 },
    { lines: ['Ich schwebe am Himmel und habe keine Flügel.', 'Manchmal bin ich rund, manchmal schmal wie eine Sichel.', 'Die Sonne leiht mir ihr Licht.'], opts: [{ t: 'Mond', e: '🌙' }, { t: 'Stern', e: '⭐' }, { t: 'Wolke', e: '☁️' }], ok: 0 }
  ]);
  add('minibuch', 'wk_so03c', [
    { title: 'Die Eule', e: '🦉', pages: ['Es ist Nacht.', 'Die Eule ist wach.', 'Sie sitzt auf dem Ast.', 'Sie ruft laut: Huhu!'],
      q: { q: 'Wo sitzt die Eule?', opts: ['auf dem Ast', 'im Gras'], ok: 0 } },
    { title: 'Der Igel', e: '🦔', pages: ['Der Igel ist klein.', 'Er hat Hunger.', 'Er findet einen Wurm.', 'Nun ist er satt.'],
      q: { q: 'Was findet der Igel?', opts: ['einen Apfel', 'einen Wurm'], ok: 1 } },
    { title: 'Der Fuchs', e: '🦊', pages: ['Der Fuchs ist rot.', 'Er geht ganz leise.', 'Er hört eine Maus.', 'Die Maus rennt weg.'],
      q: { q: 'Was hört der Fuchs?', opts: ['eine Maus', 'eine Ente'], ok: 0 } },
    { title: 'Die Laterne', e: '🏮', pages: ['Till hat eine Laterne.', 'Sie ist hell.', 'Er geht zum Baum.', 'Da sitzt die Eule.'],
      q: { q: 'Wer hat eine Laterne?', opts: ['Marei', 'Till'], ok: 1 } }
  ], [
    { title: 'Die Eulenkinder', e: '🦉', pages: ['In der Baumhöhle wohnen drei kleine Eulen.', 'Ihre Federn sind noch grau und flauschig.', 'Die Mutter bringt ihnen eine Maus.', 'Alle drei rufen laut nach Futter.'],
      q: { q: 'Wie viele kleine Eulen wohnen im Baum?', opts: ['zwei', 'drei', 'vier'], ok: 1 } },
    { title: 'Der Igel und die Schnecke', e: '🦔', pages: ['Der Igel geht in der Nacht spazieren.', 'Unter einem Blatt sitzt eine Schnecke.', 'Der Igel schnuppert an ihrem Haus.', 'Dann sucht er lieber Käfer.'],
      q: { q: 'Wo sitzt die Schnecke?', opts: ['unter einem Blatt', 'auf dem Baum', 'im Weiher'], ok: 0 } },
    { title: 'Die Fledermaus', e: '🦇', pages: ['Am Tag schläft die Fledermaus kopfüber.', 'Sie hängt in einer Höhle im Baum.', 'Wenn es dunkel wird, fliegt sie los.', 'Sie fängt viele Mücken im Flug.'],
      q: { q: 'Wann fliegt die Fledermaus los?', opts: ['am Morgen', 'am Mittag', 'wenn es dunkel wird'], ok: 2 } },
    { title: 'Der Fuchs und der Mond', e: '🦊', pages: ['Der Fuchs sitzt am Waldrand.', 'Er schaut lange zum Mond hinauf.', 'Der Mond ist rund und gelb wie ein Käse.', 'Da bekommt der Fuchs Hunger.'],
      q: { q: 'Wie sieht der Mond für den Fuchs aus?', opts: ['wie ein Käse', 'wie ein Apfel', 'wie eine Blume'], ok: 0 } }
  ], [
    { title: 'Die Eule sieht alles', e: '🦉',
      pages: ['Die Eule hat sehr große Augen. Damit sieht sie auch im Dunkeln gut.', 'Ihre Ohren sind noch feiner. Sie hört sogar eine Maus, die unter dem Laub raschelt.', 'Wenn sie fliegt, hört man keinen Laut. Ihre Federn sind am Rand ganz weich.'],
      q: { q: 'Warum hört man die Eule beim Fliegen nicht?', opts: ['Sie fliegt sehr langsam.', 'Ihre Federn sind am Rand ganz weich.', 'Sie fliegt nur am Tag.'], ok: 1 } },
    { title: 'Der Dachs', e: '🦡',
      pages: ['Unter dem Eulenbaum hat der Dachs seinen Bau. Er hat viele Gänge und Kammern.', 'Der Dachs ist sehr ordentlich. Er trägt altes Gras hinaus und frisches Moos hinein.', 'Dann geht er auf die Wiese und gräbt nach Würmern und Wurzeln.'],
      q: { q: 'Was trägt der Dachs in seinen Bau hinein?', opts: ['frisches Moos', 'altes Gras', 'kleine Steine'], ok: 0 } },
    { title: 'Die kürzeste Nacht', e: '🌙',
      pages: ['Im Juni ist der längste Tag des Jahres. Die Nacht danach ist die kürzeste.', 'Die Sonne geht spät unter und früh wieder auf. Es wird kaum richtig dunkel.', 'Die Eule hat in dieser Nacht nur wenig Zeit zum Jagen. Bald singt schon die Amsel.', 'Von nun an werden die Tage langsam wieder kürzer.'],
      q: { q: 'Welche Nacht ist im Juni?', opts: ['die längste Nacht', 'die kürzeste Nacht', 'die kälteste Nacht'], ok: 1 } },
    { title: 'Das Reh am Waldrand', e: '🦌',
      pages: ['Ganz früh am Morgen tritt ein Reh aus dem Wald. Es hebt den Kopf und lauscht.', 'Neben ihm springt ein kleines Kitz mit weißen Flecken.', 'Die beiden fressen Gras und Blätter, bis die Sonne aufgeht.', 'Dann verschwinden sie still zwischen den Bäumen.'],
      q: { q: 'Wer springt neben dem Reh?', opts: ['ein Hase', 'ein Kitz', 'ein Fuchs'], ok: 1 } }
  ]);

  /* ----- Das Nachtlager: Satztreppe und Wortfamilie ----- */
  add('treppe', 'wk_so03d', [
    { steps: ['Das Zelt.', 'Das Zelt ist weiß.', 'Das weiße Zelt ist klein.'], check: { s: 'Das Zelt ist rot.', r: false } },
    { steps: ['Die Nacht.', 'Die Nacht ist warm.', 'Die warme Nacht ist still.'], check: { s: 'Die Nacht ist warm.', r: true } },
    { steps: ['Der Mond.', 'Der Mond ist hell.', 'Der helle Mond ist rund.'], check: { s: 'Der Mond ist eckig.', r: false } },
    { steps: ['Die Decke.', 'Die Decke ist weich.', 'Die weiche Decke ist blau.'], check: { s: 'Die Decke ist blau.', r: true } },
    { steps: ['Das Reh.', 'Das Reh ist scheu.', 'Das scheue Reh schaut her.'], check: { s: 'Das Reh ist frech.', r: false } }
  ], [
    { steps: ['Die Laterne.', 'Die Laterne brennt.', 'Die Laterne brennt vor dem Zelt.', 'Die kleine Laterne brennt vor dem Zelt.'], check: { s: 'Die Laterne steht im Zelt.', r: false } },
    { steps: ['Die Kinder.', 'Die Kinder liegen im Zelt.', 'Die Kinder liegen müde im Zelt.', 'Die Kinder liegen müde im Zelt und flüstern.'], check: { s: 'Die Kinder flüstern.', r: true } },
    { steps: ['Die Sterne.', 'Die Sterne funkeln.', 'Die Sterne funkeln am Himmel.', 'Viele Sterne funkeln am dunklen Himmel.'], check: { s: 'Die Sterne funkeln am Mittag.', r: false } },
    { steps: ['Der Schlafsack.', 'Der Schlafsack ist warm.', 'Der Schlafsack ist warm und weich.', 'Mein alter Schlafsack ist warm und weich.'], check: { s: 'Mein Schlafsack ist ganz neu.', r: false } }
  ], [
    { steps: ['Das Reh.', 'Das Reh steht am Waldrand.', 'Das Reh steht still am Waldrand.', 'Das Reh steht still am Waldrand und lauscht.', 'Das junge Reh steht still am Waldrand und lauscht in die Nacht.'], check: { s: 'Das Reh rennt laut über die Wiese.', r: false } },
    { steps: ['Die Grillen.', 'Die Grillen zirpen.', 'Die Grillen zirpen im hohen Gras.', 'Die Grillen zirpen im hohen Gras ihr Nachtlied.', 'Hunderte Grillen zirpen im hohen Gras ihr Nachtlied.'], check: { s: 'Im Gras zirpen viele Grillen.', r: true } },
    { steps: ['Der Wind.', 'Der Wind bewegt das Zelt.', 'Der warme Wind bewegt das Zelt.', 'Der warme Wind bewegt sacht das Zelt.', 'Der warme Nachtwind bewegt sacht das Zelt am Waldrand.'], check: { s: 'Ein kalter Sturm reißt das Zelt um.', r: false } },
    { steps: ['Der Himmel.', 'Der Himmel wird hell.', 'Am Morgen wird der Himmel hell.', 'Am Morgen wird der Himmel hell und rosa.', 'Schon früh am Morgen wird der Himmel über dem Zelt hell und rosa.'], check: { s: 'Der Himmel wird am Morgen rosa.', r: true } }
  ]);
  add('wortfamilie', 'wk_so03d', [
    { stamm: 'nacht', words: ['Nacht', 'Nächte', 'Nachtlager', 'Nadel'], ok: [0, 1, 2], e: '🌙' },
    { stamm: 'stern', words: ['Stern', 'Sterne', 'Sternbild', 'Stirn'], ok: [0, 1, 2], e: '⭐' },
    { stamm: 'licht', words: ['Licht', 'Lichter', 'Kerzenlicht', 'Lied'], ok: [0, 1, 2], e: '🕯️' },
    { stamm: 'zelt', words: ['Zelt', 'Zelte', 'zelten', 'Zettel'], ok: [0, 1, 2], e: '⛺' },
    { stamm: 'mond', words: ['Mond', 'Monde', 'Mondlicht', 'Mund'], ok: [0, 1, 2] }
  ], [
    { stamm: 'schlaf', words: ['schlafen', 'Schlafsack', 'müde', 'Schläfer', 'Schlaf'], ok: [0, 1, 3, 4] },
    { stamm: 'leucht', words: ['leuchten', 'Leuchtturm', 'Leuchtkäfer', 'Leiter'], ok: [0, 1, 2], e: '✨' },
    { stamm: 'dunkel', words: ['dunkel', 'Dunkelheit', 'verdunkeln', 'Dunst'], ok: [0, 1, 2] },
    { stamm: 'träum', words: ['träumen', 'Traum', 'Träume', 'Trauben'], ok: [0, 1, 2] }
  ], [
    { stamm: 'wach', words: ['wach', 'aufwachen', 'Wächter', 'Nachtwache', 'Wachs'], ok: [0, 1, 2, 3],
      tip: 'Wer wach ist, schläft nicht. Welches Wort hat nichts mit dem Wachsein zu tun?' },
    { stamm: 'nacht', words: ['Nacht', 'nächtlich', 'Mitternacht', 'übernachten', 'nachher'], ok: [0, 1, 2, 3] },
    { stamm: 'stern', words: ['Sternschnuppe', 'Sternenhimmel', 'sternklar', 'gestern', 'Abendstern'], ok: [0, 1, 2, 4],
      tip: 'Frag bei jedem Wort: Hat es mit den Sternen am Himmel zu tun?' },
    { stamm: 'brenn', words: ['brennen', 'Brennholz', 'verbrennen', 'Brunnen', 'Brennnessel'], ok: [0, 1, 2, 4] }
  ]);

  C.story.push(
    { id: 'wk_so03k1', sheet: 'wk_so03', title: 'Die kürzeste Nacht', need: 0,
      text: 'Heute ist die kürzeste Nacht des Jahres, und die Kinder dürfen lange aufbleiben. Als die Sonne endlich hinter dem Wald versinkt, gehen {name}, Marei und Till mit der Laterne zur Hecke. Erst ist alles dunkel und still. Dann blinkt ein kleines Licht auf, dann noch eins und noch eins. „Glühwürmchen!“, flüstert Till. Die Lichter schweben über das Gras wie Funken, die nicht brennen. Marei hält den Atem an, damit keines davonfliegt.' },
    { id: 'wk_so03k2', sheet: 'wk_so03', title: 'Licht für einen Augenblick', need: 4,
      text: 'Ein Glühwürmchen setzt sich auf Mareis Hand. Sein Licht ist grün und warm. „Darf es mit ins Sommerglas?“, fragt Till. Marei schüttelt den Kopf. „Es gehört in die Nacht.“ Behutsam lässt sie es fliegen. Am Eulenbaum ruft der Kauz, und unter dem Ast liegt eine weiche, gestreifte Feder. {name} hebt sie auf und kitzelt damit Tills Nase. Am Nachtlager schlafen die Kinder unter den Sternen ein, und am Morgen wandert die Feder ins Sommerglas.' }
  );
})(window.L = window.L || {});
