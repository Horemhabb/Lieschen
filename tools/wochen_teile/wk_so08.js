/* Lieschen – Sommer, Woche 8 (20.–26. Juli): Zelten am See.
 * Ferienzeit. Roter Faden: Marei, Till, {name} zelten mit Mareis Vater; eine Schwanenfeder fürs Sommerglas.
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

  C.sheets.push({ id: 'wk_so08', name: 'Zelten am See', book: 'Sommer', season: 'sommer', week: 8, color: '#4f7f7a' });
  C.wochen.wk_so08 = {
    thema: 'Zelten am See',
    gruss: 'Es ist Ferienzeit, und am See steht unser Zelt. Am Abend knistert das Lagerfeuer, und der Schwan zieht seine Kreise. Pack deine Decke ein!',
    vorschau: 'Bald zelten wir am See. Dann schlafen wir draußen und hören die Wellen.',
    spruch: ['Am See, da steht ein kleines Zelt,', 'das Feuer knistert, Dämmrung fällt.', 'Der Schwan zieht still und weiß davon,', 'die ersten Sterne glänzen schon.'],
    fund: { e: '🦢', t: 'Schwanenfeder' },
    szene: 'Sommerabend am See: vorn ein helles Zelt mit roter Decke und Laterne, ein Lagerfeuer mit Kessel, Holzbank und Menschen, ein blauer See mit Schwan und Ente, ein Boot mit Segel am Holzsteg, hinten am Ufer der Angelplatz mit Angler, Katze und Eimer.'
  };

  C.places.push(
    { id: 'wk_so08a', sheet: 'wk_so08', name: 'Das Zelt', acc: 'das Zelt', to: 'zum Zelt', dat: 'dem Zelt',
      unlock: 0, color: '#a8a06a', mix: { rezept: 3, wortleiter: 3 },
      intro: 'Am Ufer steht das Zelt, davor liegt eine rote Decke, und die Laterne wartet auf den Abend. Was müssen wir einpacken? Lies die Listen genau. Und tausch bei den Wörtern einen Buchstaben, dann klettern sie die Leiter hinauf.',
      outdoor: ['Bau draußen aus Stöcken und einer Decke ein kleines Zelt.', 'Schau, wo die Sonne am Morgen steht und wo am Abend.', 'Such einen ebenen Platz, auf dem man gut liegen könnte.', 'Hör an einem See oder an einem Bach den Wellen zu.'],
      hands: ['Pack einen kleinen Rucksack für einen Ausflug: Was brauchst du wirklich?', 'Falte aus einem Blatt Papier ein Zelt und stell es auf den Tisch.', 'Mal eine Laterne, die in der Dämmerung leuchtet.'],
      bild: 'Ein helles Zelt am Seeufer, davor eine rote Decke und eine Laterne, daneben ein Kind und eine Frau mit Strohhut.' },
    { id: 'wk_so08b', sheet: 'wk_so08', name: 'Das Lagerfeuer', acc: 'das Lagerfeuer', to: 'zum Lagerfeuer', dat: 'dem Lagerfeuer',
      unlock: 1, color: '#b8603a', mix: { echo: 2, vers: 4 },
      intro: 'Am Lagerfeuer hängt ein Kessel über den Flammen, und auf der Bank rücken alle zusammen. Jetzt ist Zeit für Lieder, Verse und Geschichten. Lies sie laut vor, so schön du kannst, und finde das Reimwort am Ende.',
      outdoor: ['Sammle trockene Stöckchen und leg sie zu einem kleinen Haufen, ohne ihn anzuzünden.', 'Sitz am Abend draußen und schau, wie das Licht langsam weniger wird.', 'Sing draußen ein Lied, das du gut kennst.', 'Erzähl jemandem eine kurze Geschichte, die dir gerade einfällt.'],
      hands: ['Mal ein Lagerfeuer mit Wachsmalkreiden: unten Rot, in der Mitte Orange, oben Gelb.', 'Roll aus Brotteig eine Schlange und wickel sie um einen Stock.', 'Bau aus Zweigen ein kleines Feuer für ein Spielzeuglager.'],
      bild: 'Ein Lagerfeuer mit Kessel über dem Dreibein, davor eine Holzbank, Kinder und eine Frau mit Strohhut.' },
    { id: 'wk_so08c', sheet: 'wk_so08', name: 'Das Boot am Steg', acc: 'das Boot am Steg', to: 'zum Boot am Steg', dat: 'dem Boot am Steg',
      unlock: 3, color: '#5a7fa0', mix: { praep: 3, weg: 3 },
      intro: 'Am Holzsteg schaukelt ein kleines Boot mit Segel. Der Schwan schwimmt neugierig heran, und die Ente paddelt hinterher. Wer ist wo? Und welchen Weg nimmt das Boot über den See?',
      outdoor: ['Geh über einen Steg oder eine Brücke und hör auf deine Schritte.', 'Wirf ein Blatt ins Wasser und schau, ob der Wind es treibt.', 'Such am Ufer einen Platz, von dem aus du weit über das Wasser schauen kannst.', 'Setz dich mit einem Erwachsenen auf einen Steg und lass die Füße baumeln.'],
      hands: ['Falte ein Papierboot und setz eine kleine Figur hinein.', 'Bau aus Holzstückchen einen Steg in der Sandkiste.', 'Mal einen See mit einem Boot und fahr seinen Weg mit dem Finger nach.'],
      bild: 'Ein Holzsteg am See, daran ein Boot mit Segel, ein Kind auf dem Steg, ein Schwan und eine Ente im Wasser.' },
    { id: 'wk_so08d', sheet: 'wk_so08', name: 'Der Angelplatz', acc: 'den Angelplatz', to: 'zum Angelplatz', dat: 'dem Angelplatz',
      unlock: 5, color: '#6a8a5a', mix: { silben: 3, fehler: 3 },
      intro: 'Am stillen Ufer sitzt ein Angler und wartet geduldig. Neben ihm steht ein Eimer, und die Katze hofft auf einen Fisch. Hier braucht man Geduld: Setz die Silben zusammen und finde das Quatschwort, das sich wie ein schlauer Fisch versteckt.',
      outdoor: ['Sitz eine Weile ganz still am Wasser und warte, was geschieht.', 'Such am Ufer Spuren von Tieren im Sand oder im Schlamm.', 'Schau ins flache Wasser. Siehst du kleine Fische?', 'Klatsch die Wörter Angel, Eimer und Katze in Silben.'],
      hands: ['Bastle aus einem Stock, einer Schnur und einem Magneten eine Angel und fisch Büroklammern.', 'Falte aus Papier kleine Fische und mal ihnen Schuppen auf.', 'Fädle glänzende Perlen wie Fischschuppen auf einen Faden.'],
      bild: 'Ein Angler mit Strohhut am Ufer, neben ihm ein Eimer und eine Katze, bunte Blumen und ein Fisch im Wasser.' }
  );

  /* ----- Das Zelt: Packlisten und Wortleiter ----- */
  add('rezept', 'wk_so08a', [
    { title: 'Für die Sonne', text: 'Wir brauchen einen Hut und Wasser.',
      things: [{ id: 'hut', e: '👒', label: 'Hut' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'schal', e: '🧣', label: 'Schal' }, { id: 'ball', e: '⚽', label: 'Ball' }, { id: 'buch', e: '📕', label: 'Buch' }], need: ['hut', 'wasser'] },
    { title: 'Fürs Baden', text: 'Wir brauchen die Badehose und den Ball.',
      things: [{ id: 'badehose', e: '🩳', label: 'Badehose' }, { id: 'ball', e: '⚽', label: 'Ball' }, { id: 'schal', e: '🧣', label: 'Schal' }, { id: 'muetze', e: '🧢', label: 'Mütze' }, { id: 'buch', e: '📕', label: 'Buch' }], need: ['badehose', 'ball'] },
    { title: 'Für die Nacht', text: 'Wir brauchen die Lampe und Socken.',
      things: [{ id: 'lampe', e: '🔦', label: 'Lampe' }, { id: 'socken', e: '🧦', label: 'Socken' }, { id: 'eis', e: '🍦', label: 'Eis' }, { id: 'ball', e: '⚽', label: 'Ball' }, { id: 'hut', e: '👒', label: 'Hut' }], need: ['lampe', 'socken'] },
    { title: 'Für den Hunger', text: 'Wir brauchen Brot und Äpfel.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'schuh', e: '👟', label: 'Schuh' }, { id: 'buch', e: '📕', label: 'Buch' }, { id: 'kerze', e: '🕯️', label: 'Kerze' }], need: ['brot', 'apfel'] }
  ], [
    { title: 'Der Rucksack', text: 'In den Rucksack packen wir Wasser, Brot und eine Lampe.',
      things: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'brot', e: '🍞', label: 'Brot' }, { id: 'lampe', e: '🔦', label: 'Lampe' }, { id: 'ball', e: '⚽', label: 'Ball' }, { id: 'schal', e: '🧣', label: 'Schal' }, { id: 'kaese', e: '🧀', label: 'Käse' }], need: ['wasser', 'brot', 'lampe'] },
    { title: 'Teig für Stockbrot', text: 'Wir kneten Mehl, Milch, Salz und etwas Butter zu einem Teig.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'apfel', e: '🍎', label: 'Apfel' }], need: ['mehl', 'milch', 'salz', 'butter'] },
    { title: 'Waschzeug', text: 'Zum Waschen am See nehmen wir Seife und einen Schwamm mit.',
      things: [{ id: 'seife', e: '🧼', label: 'Seife' }, { id: 'schwamm', e: '🧽', label: 'Schwamm' }, { id: 'eis', e: '🍦', label: 'Eis' }, { id: 'ball', e: '⚽', label: 'Ball' }, { id: 'kerze', e: '🕯️', label: 'Kerze' }], need: ['seife', 'schwamm'] },
    { title: 'Kühle Nacht', text: 'Wenn es nachts kühl wird, ziehen wir eine Jacke, eine Mütze und Socken an.',
      things: [{ id: 'jacke', e: '🧥', label: 'Jacke' }, { id: 'muetze', e: '🧢', label: 'Mütze' }, { id: 'socken', e: '🧦', label: 'Socken' }, { id: 'badehose', e: '🩳', label: 'Badehose' }, { id: 'hut', e: '👒', label: 'Sonnenhut' }], need: ['jacke', 'muetze', 'socken'] }
  ], [
    { title: 'Was kommt ins Zelt?', text: 'Ins Zelt legen wir die Schlafsäcke, die Lampe und ein Buch. Die Schuhe bleiben draußen, und das Essen auch, wegen der Ameisen.',
      things: [{ id: 'schlafsack', e: '🛌', label: 'Schlafsack' }, { id: 'lampe', e: '🔦', label: 'Lampe' }, { id: 'buch', e: '📕', label: 'Buch' }, { id: 'schuhe', e: '👟', label: 'Schuhe' }, { id: 'brot', e: '🍞', label: 'Essen' }], need: ['schlafsack', 'lampe', 'buch'] },
    { title: 'Proviant für die Bootsfahrt', text: 'Für die Fahrt über den See packen wir Brote, Kirschen und eine Flasche Wasser ein. Schokolade lassen wir zu Hause, denn die schmilzt in der Sonne.',
      things: [{ id: 'brot', e: '🍞', label: 'Brote' }, { id: 'kirsche', e: '🍒', label: 'Kirschen' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'schoko', e: '🍫', label: 'Schokolade' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'eis', e: '🍦', label: 'Eis' }], need: ['brot', 'kirsche', 'wasser'] },
    { title: 'Eine Nacht am Feuer', text: 'Für die Nacht am Feuer brauchen wir warme Pullover und eine Decke. Die Laterne nehmen wir mit, die Taschenlampe nicht, denn ihr Licht ist zu grell für die Sterne.',
      things: [{ id: 'pulli', e: '👕', label: 'Pullover' }, { id: 'decke', e: '🛏️', label: 'Decke' }, { id: 'laterne', e: '🏮', label: 'Laterne' }, { id: 'lampe', e: '🔦', label: 'Taschenlampe' }, { id: 'badehose', e: '🩳', label: 'Badehose' }, { id: 'ball', e: '⚽', label: 'Ball' }], need: ['pulli', 'decke', 'laterne'] },
    { title: 'Die kleine Hilfsdose', text: 'Unterwegs kann man sich einmal das Knie aufschlagen. Darum kommen in die kleine Blechdose Pflaster, ein sauberes Tuch und eine Schere. Ein Löffel gehört nicht hinein.',
      things: [{ id: 'pflaster', e: '🩹', label: 'Pflaster' }, { id: 'tuch', e: '🧣', label: 'Tuch' }, { id: 'schere', e: '✂️', label: 'Schere' }, { id: 'loeffel', e: '🥄', label: 'Löffel' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'kerze', e: '🕯️', label: 'Kerze' }], need: ['pflaster', 'tuch', 'schere'] }
  ]);
  add('wortleiter', 'wk_so08a', [
    { start: { w: 'See', e: '🌊' }, steps: [{ w: 'Tee', e: '☕' }, { w: 'Fee', e: '🧚' }] },
    { start: { w: 'Zelt', e: '⛺' }, steps: [{ w: 'Welt', e: '🌍' }] },
    { start: { w: 'Boot', e: '⛵' }, steps: [{ w: 'Brot', e: '🍞' }] },
    { start: { w: 'Dach', e: '🏠' }, steps: [{ w: 'Bach', e: '🏞️' }, { w: 'Buch', e: '📖' }] },
    { start: { w: 'Uhr', e: '⏰' }, steps: [{ w: 'Ohr', e: '👂' }] }
  ], [
    { start: { w: 'Hose', e: '👖' }, steps: [{ w: 'Hase', e: '🐇' }, { w: 'Nase', e: '👃' }] },
    { start: { w: 'Ring', e: '💍' }, steps: [{ w: 'Rind', e: '🐄' }, { w: 'Kind', e: '🧒' }] },
    { start: { w: 'Wolf', e: '🐺' }, steps: [{ w: 'Golf', e: '⛳' }] },
    { start: { w: 'Reh', e: '🦌' }, steps: [{ w: 'Zeh', e: '🦶' }] },
    { start: { w: 'Feld', e: '🌾' }, steps: [{ w: 'Geld', e: '💰' }] }
  ], [
    { start: { w: 'Brille', e: '👓' }, steps: [{ w: 'Grille', e: '🦗' }] },
    { start: { w: 'Bauer', e: '👨‍🌾' }, steps: [{ w: 'Mauer', e: '🧱' }] },
    { start: { w: 'Angel', e: '🎣' }, steps: [{ w: 'Engel', e: '👼' }] },
    { start: { w: 'Hafen', e: '⚓' }, steps: [{ w: 'Hafer', e: '🌾' }] }
  ]);

  /* ----- Das Lagerfeuer: Lese-Echo und Verse ----- */
  add('echo', 'wk_so08b', [
    { title: 'Am Feuer', text: 'Das Feuer ist warm. Wir sitzen im Kreis. Die Funken fliegen hoch.' },
    { title: 'Der Kessel', text: 'Im Kessel ist Tee. Er dampft und summt. Gleich ist er fertig.' },
    { title: 'Am See', text: 'Der See ist still. Der Schwan schwimmt. Bald ist es Nacht.' },
    { title: 'Stockbrot', text: 'Mein Brot ist am Stock. Ich halte es ans Feuer. Es wird braun und gut.' }
  ], [
    { title: 'Abendlied', text: 'Leise singen wir am Feuer. Die Flammen tanzen dazu. Über dem See geht der Mond auf.' },
    { title: 'Der Schwan', text: 'Weiß wie Schnee gleitet der Schwan über das Wasser. Er legt den Kopf unter den Flügel und schläft.' },
    { title: 'Die Grillen', text: 'Im Gras zirpen die Grillen. Sie spielen ihr Nachtlied, bis wir alle eingeschlafen sind.' },
    { title: 'Funken', text: 'Ein Funke steigt hinauf zum Himmel. Er glüht noch kurz und wird dann zu einem Stern. So erzählt es Marei.' }
  ], [
    { title: 'Die alte Weide', text: 'Am Ufer steht eine alte Weide. Ihre Zweige hängen bis ins Wasser. Wenn der Wind weht, flüstert sie Geschichten von früher. Wer still sitzt, kann sie hören.' },
    { title: 'Der Fischer und der Mond', text: 'Ein alter Fischer wollte einmal den Mond aus dem See fischen. Er warf sein Netz aus, doch der Mond zerfloss in tausend Stücke. Da lachte der Fischer und ließ ihn im Wasser schwimmen. Seitdem gehört der Mond im See allen.' },
    { title: 'Gute Nacht am See', text: 'Das Feuer ist zu Glut geworden. Die Enten schlafen im Schilf, und die Frösche sind still. Nur die Wellen klopfen leise an das Boot. Gute Nacht, du stiller See.' },
    { title: 'Ferientage', text: 'Die Tage sind lang, und niemand hat es eilig. Wir baden, wir bauen, wir liegen im Gras. Am Abend riecht unser Haar nach Rauch und nach See. So darf der Sommer bleiben.' }
  ]);
  add('vers', 'wk_so08b', [
    { lines: ['Das Feuer brennt,', 'das Holz, das kracht.', 'Wir sitzen hier', 'bis in die _.'], ok: 'Nacht', no: ['Suppe', 'Hose'] },
    { lines: ['Der Schwan, der Schwan,', 'so weiß und schön,', 'er schwimmt dahin', 'und lässt sich _.'], ok: 'sehn', no: ['hören', 'fangen'] },
    { lines: ['Im Kessel blubbert', 'heißer Tee.', 'Dahinter glitzert', 'still der _.'], ok: 'See', no: ['Teich', 'Bach'] },
    { lines: ['Am Stock das Brot,', 'am Feuer warm,', 'ich halt es fest', 'mit meinem _.'], ok: 'Arm', no: ['Hand', 'Fuß'] },
    { lines: ['Ein Funke springt', 'zum Himmel hoch.', 'Er glüht ganz kurz', 'und leuchtet _.'], ok: 'noch', no: ['hell', 'rot'] }
  ], [
    { lines: ['Die Frösche quaken', 'laut im Chor,', 'wir halten uns', 'die Hand ans _.'], ok: 'Ohr', no: ['Gesicht', 'Herz'] },
    { lines: ['Das Zelt steht still', 'am dunklen See,', 'und drinnen träumt', 'die kleine _.'], ok: 'Fee', no: ['Marei', 'Katze'] },
    { lines: ['Die Glut wird rot,', 'die Glut wird klein,', 'jetzt schläft das Feuer', 'langsam _.'], ok: 'ein', no: ['aus', 'weg'] },
    { lines: ['Die Wellen schaukeln', 'sacht das Boot,', 'der Himmel wird', 'am Abend _.'], ok: 'rot', no: ['blau', 'dunkel'] },
    { lines: ['Der Mond schaut tief', 'in unser Zelt.', 'Er ist das größte', 'Licht der _.'], ok: 'Welt', no: ['Nacht', 'Sterne'] }
  ], [
    { lines: ['Wenn die Sterne leise blinken', 'und die letzten Funken sinken,', 'kriechen wir ins Zelt hinein,', 'und der Mond wacht ganz _.'], ok: 'allein', no: ['oben', 'still'] },
    { lines: ['Am Ufer liegt ein alter Kahn,', 'der hat schon manche Fahrt getan.', 'Heut ruht er sich im Schilfe aus', 'und träumt vom weiten Meer _.'], ok: 'hinaus', no: ['davon', 'zurück'] },
    { lines: ['Wir drehen unser Stockbrot sacht,', 'bis es ganz braun und knusprig lacht.', 'Dann zieh ich es vom Stock herab', 'und beiße gleich ein Stückchen _.'], ok: 'ab', no: ['weg', 'auf'] },
    { lines: ['Die Katze sitzt am Angelplatz', 'und träumt von einem großen Schatz.', 'Der Schatz, das ist ein Fisch, ganz frisch,', 'den hätte sie so gern zu _.'], ok: 'Tisch', no: ['Bett', 'Haus'] },
    { lines: ['Am Morgen steigt der Nebel sacht', 'vom See, der in der Sonne lacht.', 'Wir kriechen aus dem Zelt heraus', 'und sehen ganz verschlafen _.'], ok: 'aus', no: ['fröhlich', 'müde'] }
  ]);

  /* ----- Das Boot am Steg: Lagewörter und Wege ----- */
  add('praep', 'wk_so08c', [
    { s: 'Das Kind sitzt im Boot.', obj: { e: '🧒', t: 'Kind' }, ref: { e: '🛶', t: 'Boot' }, ok: 'in', opts: ['in', 'auf', 'neben'] },
    { s: 'Der Schwan schwimmt neben dem Boot.', obj: { e: '🦢', t: 'Schwan' }, ref: { e: '🛶', t: 'Boot' }, ok: 'neben', opts: ['unter', 'neben', 'in'] },
    { s: 'Die Ente ist vor dem Schwan.', obj: { e: '🦆', t: 'Ente' }, ref: { e: '🦢', t: 'Schwan' }, ok: 'vor', opts: ['vor', 'hinter', 'auf'] },
    { s: 'Der Fisch ist unter dem Boot.', obj: { e: '🐟', t: 'Fisch' }, ref: { e: '🛶', t: 'Boot' }, ok: 'unter', opts: ['auf', 'unter', 'neben'] },
    { s: 'Die Möwe fliegt über dem See.', obj: { e: '🐦', t: 'Möwe' }, ref: { e: '🌊', t: 'See' }, ok: 'über', opts: ['über', 'unter', 'in'] }
  ], [
    { s: 'Die Katze schläft hinter dem Zelt.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '⛺', t: 'Zelt' }, ok: 'hinter', opts: ['vor', 'hinter', 'in'] },
    { s: 'Der Rucksack liegt auf der Bank.', obj: { e: '🎒', t: 'Rucksack' }, ref: { e: '🪑', t: 'Bank' }, ok: 'auf', opts: ['auf', 'unter', 'hinter'] },
    { s: 'Die Mücke tanzt über dem Schilf.', obj: { e: '🦟', t: 'Mücke' }, ref: { e: '🌾', t: 'Schilf' }, ok: 'über', opts: ['über', 'in', 'vor'] },
    { s: 'Ein Frosch versteckt sich zwischen den Seerosen.', obj: { e: '🐸', t: 'Frosch' }, ref: { e: '🌸', t: 'Seerosen' }, ok: 'zwischen', opts: ['zwischen', 'auf', 'unter'] },
    { s: 'Der Hund wartet vor dem Zelt.', obj: { e: '🐕', t: 'Hund' }, ref: { e: '⛺', t: 'Zelt' }, ok: 'vor', opts: ['vor', 'in', 'auf'] }
  ], [
    { s: 'Marei will nicht nass werden. Sie bleibt im Boot sitzen, während Till ins Wasser springt.', obj: { e: '👧', t: 'Marei' }, ref: { e: '🛶', t: 'Boot' }, ok: 'in', opts: ['in', 'neben', 'unter'] },
    { s: 'Der Schwan ist nicht vor das Boot geschwommen. Er gleitet ruhig dahinter her.', obj: { e: '🦢', t: 'Schwan' }, ref: { e: '🛶', t: 'Boot' }, ok: 'hinter', opts: ['vor', 'hinter', 'neben'] },
    { s: 'Ein kleiner Fisch hat sich unter dem Steg versteckt, wo es schattig ist.', obj: { e: '🐟', t: 'Fisch' }, ref: { e: '⚓', t: 'Steg' }, ok: 'unter', opts: ['auf', 'unter', 'neben'] },
    { s: 'Die Laterne hängt am Abend nicht im Zelt, sondern über dem Eingang.', obj: { e: '🏮', t: 'Laterne' }, ref: { e: '⛺', t: 'Zelt' }, ok: 'über', opts: ['in', 'über', 'neben'] },
    { s: 'Die Katze hat sich neben den Angler gesetzt und schaut auf seinen Eimer.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🎣', t: 'Angler' }, ok: 'neben', opts: ['neben', 'hinter', 'auf'] }
  ]);
  add('weg', 'wk_so08c', [
    { text: 'Fahr zur Insel. Dann fahr zum Steg.',
      marks: [{ id: 'insel', e: '🏝️', label: 'Insel' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'schwan', e: '🦢', label: 'Schwan' }], order: ['insel', 'steg'] },
    { text: 'Schwimm zum Schwan. Dann schwimm zur Ente.',
      marks: [{ id: 'ente', e: '🦆', label: 'Ente' }, { id: 'schwan', e: '🦢', label: 'Schwan' }, { id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'baum', e: '🌳', label: 'Baum' }], order: ['schwan', 'ente'] },
    { text: 'Lauf zum Zelt. Dann lauf zum Feuer.',
      marks: [{ id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'baum', e: '🌳', label: 'Baum' }], order: ['zelt', 'feuer'] },
    { text: 'Geh zum Baum. Dann geh zum Boot.',
      marks: [{ id: 'baum', e: '🌳', label: 'Baum' }, { id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'boot', e: '🛶', label: 'Boot' }, { id: 'schilf', e: '🌾', label: 'Schilf' }], order: ['baum', 'boot'] }
  ], [
    { text: 'Das Boot fährt vom Steg zur Insel und dann zum Schilf.',
      marks: [{ id: 'steg', e: '⚓', label: 'Steg' }, { id: 'insel', e: '🏝️', label: 'Insel' }, { id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'schwan', e: '🦢', label: 'Schwan' }], order: ['steg', 'insel', 'schilf'] },
    { text: 'Till holt Holz vom Baum, bringt es zum Feuer und geht dann ins Zelt.',
      marks: [{ id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'boot', e: '🛶', label: 'Boot' }], order: ['baum', 'feuer', 'zelt'] },
    { text: 'Die Ente paddelt erst zum Schilf, dann zum Boot und dann zur Insel.',
      marks: [{ id: 'boot', e: '🛶', label: 'Boot' }, { id: 'insel', e: '🏝️', label: 'Insel' }, { id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'baum', e: '🌳', label: 'Baum' }], order: ['schilf', 'boot', 'insel'] },
    { text: 'Marei geht vom Zelt zum Steg. Von dort rudert sie zum Schwan.',
      marks: [{ id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'schwan', e: '🦢', label: 'Schwan' }, { id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'insel', e: '🏝️', label: 'Insel' }], order: ['zelt', 'steg', 'schwan'] }
  ], [
    { text: 'Fahr nicht durch das Schilf, dort brüten die Enten. Fahr zuerst zur Insel, dann zum Schwan und zurück zum Steg.',
      marks: [{ id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'insel', e: '🏝️', label: 'Insel' }, { id: 'schwan', e: '🦢', label: 'Schwan' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'zelt', e: '⛺', label: 'Zelt' }], order: ['insel', 'schwan', 'steg'] },
    { text: 'Bevor die Kinder schwimmen gehen, bringen sie ihre Schuhe ins Zelt. Danach laufen sie zum Steg und springen ins Wasser. Zum Trocknen setzen sie sich ans Feuer.',
      marks: [{ id: 'steg', e: '⚓', label: 'Steg' }, { id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'boot', e: '🛶', label: 'Boot' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'insel', e: '🏝️', label: 'Insel' }], order: ['zelt', 'steg', 'feuer'] },
    { text: 'Der Angler rudert zur Insel, weil dort die Fische beißen. Auf dem Rückweg hält er beim Schwan. Zuletzt bindet er das Boot am Steg fest.',
      marks: [{ id: 'schwan', e: '🦢', label: 'Schwan' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'insel', e: '🏝️', label: 'Insel' }, { id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'zelt', e: '⛺', label: 'Zelt' }], order: ['insel', 'schwan', 'steg'] },
    { text: 'Die Katze schleicht vom Zelt zum Feuer und schnuppert am Kessel. Dann läuft sie zum Steg und von dort zurück zum Zelt.',
      marks: [{ id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'boot', e: '🛶', label: 'Boot' }], order: ['zelt', 'feuer', 'steg', 'zelt'] }
  ]);

  /* ----- Der Angelplatz: Silben und Quatschwörter ----- */
  add('silben', 'wk_so08d', [
    { w: 'An|gel', e: '🎣' }, { w: 'Kat|ze', e: '🐈' }, { w: 'Fi|sche', e: '🐟' }, { w: 'Was|ser', e: '💧' }, { w: 'En|te', e: '🦆' }
  ], [
    { w: 'Ang|ler' }, { w: 'Kaul|quap|pe', e: '🐸' }, { w: 'Li|bel|le' }, { w: 'Re|gen|wurm', e: '🐛' }, { w: 'Fo|rel|le', e: '🐟' }
  ], [
    { w: 'An|gel|ru|te', e: '🎣', decoy: 'ra' }, { w: 'Schwa|nen|fe|der', e: '🦢', decoy: 'fa' }, { w: 'U|fer|wei|de', decoy: 'wa' },
    { w: 'Wel|len|rau|schen', e: '🌊', decoy: 'rei' }, { w: 'Son|nen|un|ter|gang', e: '🌅', decoy: 'gen' }
  ]);
  add('fehler', 'wk_so08d', [
    { s: 'Die Katze will Fisch.', swap: ['Katze', 'Tatze'], no: ['Kanne', 'Kiste'] },
    { s: 'Ich sitze am See.', swap: ['See', 'Fee'], no: ['Mond', 'Himmel'] },
    { s: 'Der Fisch beißt an.', swap: ['Fisch', 'Fleisch'], no: ['Stein', 'Schuh'] },
    { s: 'Die Angel ist lang.', swap: ['Angel', 'Engel'], no: ['Ampel', 'Kugel'] },
    { s: 'Im Eimer ist Wasser.', swap: ['Eimer', 'Eifer'], no: ['Feuer', 'Stein'] }
  ], [
    { s: 'Der Angler wartet ganz geduldig am Ufer.', swap: ['Angler', 'Ampel'], no: ['Apfel', 'Anker'] },
    { s: 'Die Katze schaut gespannt in den Eimer.', swap: ['Katze', 'Kanne'], no: ['Kiste', 'Kerze'] },
    { s: 'Ein kleiner Fisch zappelt an der Angel.', swap: ['zappelt', 'zaubert'], no: ['singt', 'backt'] },
    { s: 'Der Angler wirft den Fisch zurück in den See.', swap: ['See', 'Klee'], no: ['Schrank', 'Ofen'] },
    { s: 'Am Abend springen die Fische nach Mücken.', swap: ['Mücken', 'Mützen'], no: ['Löffeln', 'Kissen'] }
  ], [
    { s: 'Der Angler hat schon viele Stunden gewartet, aber kein Fisch hat angebissen.', swap: ['Stunden', 'Stufen'], no: ['Schuhe', 'Teller'] },
    { s: 'Die Katze schleicht sich an den Eimer heran und angelt mit der Pfote.', swap: ['Pfote', 'Flöte'], no: ['Gabel', 'Schaufel'] },
    { s: 'Wenn sich der Schwimmer auf dem Wasser bewegt, beißt ein Fisch an.', swap: ['Schwimmer', 'Schimmel'], no: ['Hammer', 'Teller'] },
    { s: 'Der Hecht ist ein Raubfisch mit spitzen Zähnen.', swap: ['Zähnen', 'Zehen'], no: ['Flügeln', 'Federn'] },
    { s: 'Am Ende des Tages schenkt der Angler der Katze einen kleinen Fisch.', swap: ['Katze', 'Glatze'], no: ['Wolke', 'Brücke'] }
  ]);

  C.story.push(
    { id: 'wk_so08k1', sheet: 'wk_so08', title: 'Ein Zelt am Wasser', need: 0,
      text: 'In den Ferien dürfen {name}, Marei und Till mit Mareis Vater am See zelten. Zusammen spannen sie das Zelt, bis es fest und gerade steht. Till legt die rote Decke davor, und Marei hängt die Laterne an die Stange. Dann laufen alle über den Steg und springen ins kühle Wasser. Ein weißer Schwan schaut ihnen dabei zu, als wollte er sagen: Das ist mein See. Am Abend knistert das Lagerfeuer, und das Stockbrot wird goldbraun. Über dem Wasser geht ein großer, gelber Mond auf.' },
    { id: 'wk_so08k2', sheet: 'wk_so08', title: 'Die Feder am Steg', need: 4,
      text: 'In der Nacht liegen die Kinder im Zelt und hören die Wellen ans Ufer klopfen. Irgendwo ruft ein Kauz, und Marei denkt an die Eulenfeder im Sommerglas. Am Morgen ist der See glatt wie ein Spiegel, und Nebel steigt vom Wasser auf. Am Steg sitzt schon der Angler mit seiner Katze. „Der Schwan war vor euch hier“, sagt er und zeigt auf eine lange, weiße Feder zwischen den Brettern. {name} hebt sie behutsam auf. Mehr als der halbe Sommer ist schon vorbei, und im Sommerglas wird es langsam bunt und voll. „Da passt noch viel hinein“, sagt Till und lacht.' }
  );
})(window.L = window.L || {});
