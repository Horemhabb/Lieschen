/* Lieschen – Jahreszeiten-Aufgaben für Dorf und Tal: Frühling (März bis Mai).
 * Jeder der zehn Orte bekommt neue Aufgaben in seinen festen Formen und eine
 * Gast-Übungsform, die nur im Frühling mitspielt (siehe docs/ABWECHSLUNG.md).
 * Dazu die Rätsel für das Tagesgeheimnis im Frühling (C.tagesfund.fruehling).
 * Themen: Küken und Nester, Saat im Garten, Mühlbach nach der Schneeschmelze,
 * Nistkästen und Maibaum, Wald im Aufbruch, Lämmer und Schur, Rasenbleiche,
 * Weidenruten, Kresse und Vogeltränke, Bienen und Schwarm. Ostern und Maibaum.
 * Emoji nur bis Unicode 12 (iOS 13). Silbengrenzen mit „|“.
 */
(function (L) {
  'use strict';
  var C = L.content, SE = 'fruehling';
  function add(typ, place, list) {
    list.forEach(function (x) { x.place = place; x.season = SE; });
    C[typ] = (C[typ] || []).concat(list);
  }
  function gast(place, mix) {
    var p = C.place(place); p.seasonMix = p.seasonMix || {}; p.seasonMix[SE] = mix;
  }

  /* ====================================================================
     Hühnerhof: Reime im Frühling · Gast: Wort legen
     ==================================================================== */
  add('reim', 'hof', [
    { id: 'hfr_hof_1', lvl: 1, words: ['Nest', 'Rest', 'fest', 'Huhn'], odd: 3, rime: 'est' },
    { id: 'hfr_hof_2', lvl: 1, words: ['Ei', 'zwei', 'Hahn', 'drei'], odd: 2, rime: 'ei' },
    { id: 'hfr_hof_3', lvl: 1, words: ['Wurm', 'Turm', 'Sturm', 'Korn'], odd: 3, rime: 'urm' },
    { id: 'hfr_hof_4', lvl: 1, words: ['Heu', 'Stroh', 'froh', 'Floh'], odd: 0, rime: 'oh' },
    { id: 'hfr_hof_5', lvl: 1, words: ['Kamm', 'Lamm', 'Gans', 'Damm'], odd: 2, rime: 'amm' },
    { id: 'hfr_hof_6', lvl: 2, words: ['Feder', 'Leder', 'Hafer', 'jeder'], odd: 2, rime: 'eder' },
    { id: 'hfr_hof_7', lvl: 2, words: ['picken', 'nicken', 'stricken', 'scharren'], odd: 3, rime: 'icken' },
    { id: 'hfr_hof_8', lvl: 2, words: ['Blüten', 'hüten', 'Henne', 'Tüten'], odd: 2, rime: 'üten' },
    { id: 'hfr_hof_9', lvl: 2, words: ['Leiter', 'heiter', 'Reiter', 'Leiste'], odd: 3, rime: 'eiter' },
    { id: 'hfr_hof_10', lvl: 2, words: ['Küken', 'Henne', 'renne', 'kenne'], odd: 0, rime: 'enne' },
    { id: 'hfr_hof_11', lvl: 3, words: ['gackern', 'ackern', 'flackern', 'scharren'], odd: 3, rime: 'ackern' },
    { id: 'hfr_hof_12', lvl: 3, words: ['Hühnerhaus', 'Fledermaus', 'Hühnerei', 'Feldmaus'], odd: 2, rime: 'aus' },
    { id: 'hfr_hof_13', lvl: 3, words: ['Morgenrot', 'Hühnerstall', 'Abendbrot', 'Butterbrot'], odd: 1, rime: 'ot' },
    { id: 'hfr_hof_14', lvl: 3, words: ['Hühnerstall', 'überall', 'Wasserfall', 'Hühnerhof'], odd: 3, rime: 'all' },
    { id: 'hfr_hof_15', lvl: 3, words: ['Sonnenblume', 'Sonnenschein', 'Hühnerbein', 'Pflasterstein'], odd: 0, rime: 'ein' }
  ]);
  gast('hof', { legen: 2 });
  add('legen', 'hof', [
    { id: 'hfr_hof_16', lvl: 1, w: 'Kü|ken', e: '🐥' },
    { id: 'hfr_hof_17', lvl: 1, w: 'Hen|ne', e: '🐔' },
    { id: 'hfr_hof_18', lvl: 1, w: 'Nest' },
    { id: 'hfr_hof_19', lvl: 2, w: 'Hahn', e: '🐓' },
    { id: 'hfr_hof_20', lvl: 2, w: 'Stroh' },
    { id: 'hfr_hof_21', lvl: 2, w: 'Schna|bel' },
    { id: 'hfr_hof_22', lvl: 3, w: 'Hüh|ner|lei|ter', decoy: 'p' },
    { id: 'hfr_hof_23', lvl: 3, w: 'Ei|er|scha|le', e: '🥚', decoy: 'f' },
    { id: 'hfr_hof_24', lvl: 3, w: 'Os|ter|nest', decoy: 'd' }
  ]);

  /* ====================================================================
     Gemüsegarten: ie oder ei · Gast: Malen
     ==================================================================== */
  add('ieei', 'garten', [
    { w: 'Mieze', lvl: 1 }, { w: 'Keil', lvl: 1 }, { w: 'Feige', lvl: 1 }, { w: 'Weile', lvl: 1 }, { w: 'Schein', lvl: 1 },
    { w: 'treiben', lvl: 2 }, { w: 'Saatreihe', lvl: 2 }, { w: 'Wildbiene', lvl: 2 }, { w: 'Kiesweg', lvl: 2 }, { w: 'Scheibe', lvl: 2 },
    { w: 'Gießwasser', lvl: 3 }, { w: 'Petersilie', lvl: 3 }, { w: 'Marienkäfer', lvl: 3 }, { w: 'Weidenzaun', lvl: 3 }, { w: 'Keimblatt', lvl: 3 }
  ]);
  gast('garten', { malen: 2 });
  add('malen', 'garten', [
    { id: 'hfr_garten_1', lvl: 1, steps: [{ s: 'Mal die Blume lila.', obj: 'blume', color: 'lila' }] },
    { id: 'hfr_garten_2', lvl: 1, steps: [{ s: 'Mal den Vogel braun.', obj: 'vogel', color: 'braun' }] },
    { id: 'hfr_garten_3', lvl: 1, steps: [{ s: 'Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }] },
    { id: 'hfr_garten_4', lvl: 2, steps: [{ s: 'Im Beet blüht eine Tulpe. Mal die Blume rot.', obj: 'blume', color: 'rot' }, { s: 'Mal die Sonne gelb.', obj: 'sonne', color: 'gelb' }] },
    { id: 'hfr_garten_5', lvl: 2, steps: [{ s: 'Der Birnbaum blüht. Mal den Baum rosa.', obj: 'baum', color: 'rosa' }, { s: 'Mal das Haus braun.', obj: 'haus', color: 'braun' }] },
    { id: 'hfr_garten_6', lvl: 2, steps: [{ s: 'Ein Zitronenfalter fliegt vorbei. Mal den Schmetterling gelb.', obj: 'schmetterling', color: 'gelb' }, { s: 'Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }] },
    { id: 'hfr_garten_7', lvl: 3, steps: [{ s: 'Im Gartenhaus liegen die Samentüten. Mal das Haus rot.', obj: 'haus', color: 'rot' }, { s: 'Auf dem Dach sitzt eine Amsel. Mal den Vogel braun.', obj: 'vogel', color: 'braun' }, { s: 'Über dem Garten scheint die Sonne. Mal sie orange.', obj: 'sonne', color: 'orange' }] },
    { id: 'hfr_garten_8', lvl: 3, steps: [{ s: 'Mal die Blume nicht rot, sondern blau wie ein Vergissmeinnicht.', obj: 'blume', color: 'blau' }, { s: 'Neben der Blume wächst ein Salatblatt. Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }, { s: 'Mal den Schmetterling orange.', obj: 'schmetterling', color: 'orange' }] },
    { id: 'hfr_garten_9', lvl: 3, steps: [{ s: 'Im Gras liegt ein Osterei. Mal das Ei gelb.', obj: 'ei', color: 'gelb' }, { s: 'Am Apfelbaum sind die Blüten aufgegangen. Mal den Baum rosa.', obj: 'baum', color: 'rosa' }, { s: 'Unter dem Baum wächst ein Pilz. Mal ihn braun.', obj: 'pilz', color: 'braun' }] }
  ]);

  /* ====================================================================
     Mühle und Backhaus: B oder P · Gast: Wortschlange
     ==================================================================== */
  add('anlaut', 'muehle', [
    { w: 'Blumenstrauß', e: '💐', lvl: 1 },
    { w: 'Pute', e: '🦃', lvl: 1 },
    { w: 'Palmkätzchen', e: '🌿', lvl: 1 },
    { w: 'Pfütze', e: '💧', lvl: 1 },
    { w: 'Bauernbrot', e: '🍞', lvl: 1 },
    { s: 'Im Wald wächst grüner _ärlauch.', w: 'Bärlauch', lvl: 2 },
    { s: 'Die _usteblume fliegt im Wind.', w: 'Pusteblume', lvl: 2 },
    { s: 'Die Bäuerin stellt den _rotkorb auf den Tisch.', w: 'Brotkorb', lvl: 2 },
    { s: 'Die Brötchen liegen auf dem _ackblech.', w: 'Backblech', lvl: 2 },
    { s: 'Im Korb liegt mein _ausenbrot.', w: 'Pausenbrot', lvl: 2 },
    { s: 'Ein kurzer _latzregen prasselt auf das Mühlrad.', w: 'Platzregen', lvl: 3 },
    { s: 'Zum Osterfest backt die Bäuerin einen _utterkuchen.', w: 'Butterkuchen', lvl: 3 },
    { s: 'Im Garten der Mühle blüht der _flaumenbaum weiß.', w: 'Pflaumenbaum', lvl: 3 },
    { s: 'Schon früh am Morgen duftet die _ackstube nach Brot.', w: 'Backstube', lvl: 3 },
    { s: 'Im _acktrog knetet die Bäuerin den Teig für das Osterbrot.', w: 'Backtrog', lvl: 3 }
  ]);
  gast('muehle', { schlange: 2 });
  add('schlange', 'muehle', [
    { id: 'hfr_muehle_1', lvl: 1, s: 'Das Rad dreht sich.' },
    { id: 'hfr_muehle_2', lvl: 1, s: 'Der Bach ist voll.' },
    { id: 'hfr_muehle_3', lvl: 1, s: 'Wir backen Brot.' },
    { id: 'hfr_muehle_4', lvl: 2, s: 'Im Frühling rauscht der Mühlbach laut.' },
    { id: 'hfr_muehle_5', lvl: 2, s: 'Die Bäuerin backt einen Osterzopf.' },
    { id: 'hfr_muehle_6', lvl: 2, s: 'Der Müller trägt einen schweren Sack.' },
    { id: 'hfr_muehle_7', lvl: 3, s: 'Nach der Schneeschmelze treibt das viele Wasser das Mühlrad kräftig an.' },
    { id: 'hfr_muehle_8', lvl: 3, s: 'Am Ostermorgen duftet das ganze Backhaus nach frischem Hefezopf.' },
    { id: 'hfr_muehle_9', lvl: 3, s: 'Der Müller schüttet die Körner in den Trichter über den Mühlsteinen.' }
  ]);

  /* ====================================================================
     Werkstätten: Lies genau · Gast: Brief
     ==================================================================== */
  add('genau', 'werkstatt', [
    { id: 'hfr_werkstatt_1', lvl: 1, ok: 'Der Hammer klopft.', no: ['Der Jammer klopft.', 'Der Hammer klopfe.'] },
    { id: 'hfr_werkstatt_2', lvl: 1, ok: 'Das Brett ist glatt.', no: ['Das Brett ist satt.', 'Das Brett ist Blatt.'] },
    { id: 'hfr_werkstatt_3', lvl: 1, ok: 'Der Nagel sitzt fest.', no: ['Der Nabel sitzt fest.', 'Der Nagel sitzt fast.'] },
    { id: 'hfr_werkstatt_4', lvl: 1, ok: 'Der Zaun hat ein Loch.', no: ['Der Zaun hat ein Koch.', 'Der Zaun hat ein Lach.'] },
    { id: 'hfr_werkstatt_5', lvl: 1, ok: 'Wir bauen einen Kasten.', no: ['Wir hauen einen Kasten.', 'Wir bauen einen Karten.'] },
    { id: 'hfr_werkstatt_6', lvl: 2, ok: 'Der Schmied macht eine neue Hacke.', no: ['Der Schmied macht eine neue Hecke.', 'Der Schmied lacht eine neue Hacke.'] },
    { id: 'hfr_werkstatt_7', lvl: 2, ok: 'Der Zimmermann baut einen Nistkasten.', no: ['Der Zimmermann haut einen Nistkasten.', 'Der Zimmermann baut einen Mistkasten.'] },
    { id: 'hfr_werkstatt_8', lvl: 2, ok: 'Am Leiterwagen fehlt ein Rad.', no: ['Am Leiterwagen fehlt ein Rat.', 'Am Leiterwagen fühlt ein Rad.'] },
    { id: 'hfr_werkstatt_9', lvl: 2, ok: 'Der Schmied repariert den Pflug.', no: ['Der Schmied repariert den Flug.', 'Der Schmied repariert dem Pflug.'] },
    { id: 'hfr_werkstatt_10', lvl: 2, ok: 'Der Junge schnitzt eine Weidenflöte.', no: ['Der Junge schwitzt eine Weidenflöte.', 'Der Junge schnitzt eine Weidenflöhe.'] },
    { id: 'hfr_werkstatt_11', lvl: 3, ok: 'Im Frühling streicht der Maler die Fensterläden neu.', no: ['Im Frühling streicht der Maler die Fensterladen neu.', 'Im Frühling streicht der Mahler die Fensterläden neu.'] },
    { id: 'hfr_werkstatt_12', lvl: 3, ok: 'Der Zimmermann misst das Holz mit dem Zollstock.', no: ['Der Zimmermann mist das Holz mit dem Zollstock.', 'Der Zimmermann misst das Holz mit dem Zollstück.'] },
    { id: 'hfr_werkstatt_13', lvl: 3, ok: 'Im Frühling bekommt das Pferd neue Hufeisen.', no: ['Im Frühling bekommt das Pferd neue Hufreisen.', 'Im Frühling bekommt das Pfert neue Hufeisen.'] },
    { id: 'hfr_werkstatt_14', lvl: 3, ok: 'Für den Maibaum schält der Zimmermann einen hohen Stamm.', no: ['Für den Maibaum schält der Zimmermann einen hohen Strumpf.', 'Für den Maibaum schalt der Zimmermann einen hohen Stamm.'] },
    { id: 'hfr_werkstatt_15', lvl: 3, ok: 'Die Schreinerin hobelt die Bretter für das Hühnerhaus glatt.', no: ['Die Schreinerin hobelt die Bretter für das Hühnerhaus platt.', 'Die Schreinerin hebelt die Bretter für das Hühnerhaus glatt.'] }
  ]);
  gast('werkstatt', { brief: 1 });
  add('brief', 'werkstatt', [
    { id: 'hfr_werkstatt_16', lvl: 1, from: 'Der Zimmermann', text: 'Hallo {name}! Ich baue ein Vogelhaus. Bald wohnt eine Meise darin.',
      qs: [{ q: 'Wer wohnt bald im Vogelhaus?', opts: ['eine Meise', 'eine Maus', 'ein Igel'], ok: 0 }] },
    { id: 'hfr_werkstatt_17', lvl: 1, from: 'Der Schmied', text: 'Hallo {name}! Das Pferd braucht neue Eisen. Komm morgen und schau zu.',
      qs: [{ q: 'Was braucht das Pferd?', opts: ['einen Ball', 'neue Eisen', 'einen Hut'], ok: 1 }] },
    { id: 'hfr_werkstatt_18', lvl: 1, from: 'Die Malerin', text: 'Hallo {name}! Ich male die Tür grün. Bitte fass sie nicht an.',
      qs: [{ q: 'Welche Farbe bekommt die Tür?', opts: ['rot', 'blau', 'grün'], ok: 2 }] },
    { id: 'hfr_werkstatt_19', lvl: 2, from: 'Der Zimmermann', text: 'Hallo {name}! Am ersten Mai stellen wir den Maibaum auf. Heute schälen wir den langen Stamm. Hilfst du uns, die Bänder zu binden?',
      qs: [{ q: 'Wann stellen sie den Maibaum auf?', opts: ['am ersten Mai', 'an Ostern', 'im Winter'], ok: 0 },
           { q: 'Wobei soll {name} helfen?', opts: ['beim Sägen', 'beim Bänderbinden', 'beim Kochen'], ok: 1 }] },
    { id: 'hfr_werkstatt_20', lvl: 2, from: 'Der Schmied', text: 'Hallo {name}! Der Bauer hat seinen Pflug gebracht. Die Spitze ist stumpf. Ich mache sie im Feuer wieder scharf.',
      qs: [{ q: 'Was hat der Bauer gebracht?', opts: ['seinen Pflug', 'seine Kuh', 'sein Brot'], ok: 0 },
           { q: 'Wo macht der Schmied die Spitze wieder scharf?', opts: ['im Wasser', 'im Feuer', 'im Schnee'], ok: 1 }] },
    { id: 'hfr_werkstatt_21', lvl: 2, from: 'Die Schreinerin', text: 'Hallo {name}! Ich baue für die Hühner eine neue Leiter. Die alte ist morsch. Bring mir bitte das Schleifpapier.',
      qs: [{ q: 'Für wen ist die neue Leiter?', opts: ['für die Hühner', 'für die Katze', 'für den Bäcker'], ok: 0 },
           { q: 'Was soll {name} bringen?', opts: ['den Hammer', 'die Nägel', 'das Schleifpapier'], ok: 2 }] },
    { id: 'hfr_werkstatt_22', lvl: 3, from: 'Die Schreinerin', text: 'Hallo {name}! Im Frühling kommen die Vögel zurück. Darum bauen wir heute Nistkästen. Zuerst sägen wir sechs Bretter zu. Dann bohren wir ein rundes Flugloch. Für Meisen ist es nur so groß wie eine Walnuss. Zum Schluss hängen wir den Kasten hoch an einen Baum, damit keine Katze hinkommt.',
      qs: [{ q: 'Warum bauen sie Nistkästen?', opts: ['Die Vögel kommen zurück.', 'Es wird Winter.', 'Die Hühner wollen einen.'], ok: 0 },
           { q: 'Wie groß ist das Flugloch für Meisen?', opts: ['wie ein Apfel', 'wie eine Walnuss', 'wie ein Teller'], ok: 1 },
           { q: 'Warum hängt der Kasten hoch oben?', opts: ['damit es dort warm ist', 'damit keine Katze hinkommt', 'damit er schön aussieht'], ok: 1 }] },
    { id: 'hfr_werkstatt_23', lvl: 3, from: 'Der Schmied', text: 'Hallo {name}! Heute war viel los in der Schmiede. Die Gärtnerin brachte ihre Hacke und ihren Spaten. Beide waren nach dem Winter rostig. Ich habe sie im Feuer erhitzt und mit dem Hammer geschärft. Nun kann sie ihre Beete umgraben.',
      qs: [{ q: 'Was brachte die Gärtnerin?', opts: ['Hacke und Spaten', 'Topf und Deckel', 'Schere und Faden'], ok: 0 },
           { q: 'Wie waren die Geräte nach dem Winter?', opts: ['ganz neu', 'rostig', 'bunt'], ok: 1 }] },
    { id: 'hfr_werkstatt_24', lvl: 3, from: 'Die Malerin', text: 'Hallo {name}! Vor Ostern streiche ich die Fensterläden am Backhaus. Zuerst schleife ich die alte Farbe ab. Dann male ich die Läden blau. Die Farbe muss zwei Tage trocknen. Danach darfst du mit mir kleine weiße Blumen daraufmalen.',
      qs: [{ q: 'Was streicht die Malerin?', opts: ['die Fensterläden', 'den Zaun', 'die Tür'], ok: 0 },
           { q: 'Wie lange muss die Farbe trocknen?', opts: ['eine Stunde', 'zwei Tage', 'eine Woche'], ok: 1 },
           { q: 'Was dürft ihr danach malen?', opts: ['rote Herzen', 'weiße Blumen', 'gelbe Sterne'], ok: 1 }] }
  ]);

  /* ====================================================================
     Wald und Wiese: Stimmt das? · Gast: Rätsel
     ==================================================================== */
  add('rf', 'wald', [
    { id: 'hfr_wald_1', lvl: 1, s: 'Im Frühling blühen Blumen.', r: true },
    { id: 'hfr_wald_2', lvl: 1, s: 'Vögel bauen Nester.', r: true },
    { id: 'hfr_wald_3', lvl: 1, s: 'Eine Schnecke ist schnell.', r: false, why: 'Eine Schnecke kriecht ganz langsam.' },
    { id: 'hfr_wald_4', lvl: 1, s: 'Die Biene hat Flügel.', r: true },
    { id: 'hfr_wald_5', lvl: 1, s: 'Ein Frosch hat Federn.', r: false, why: 'Ein Frosch hat eine glatte, feuchte Haut.' },
    { id: 'hfr_wald_6', lvl: 2, s: 'Im Frühling bekommen die Bäume neue Blätter.', r: true },
    { id: 'hfr_wald_7', lvl: 2, s: 'Ein junges Reh heißt Kitz.', r: true },
    { id: 'hfr_wald_8', lvl: 2, s: 'Im Frühling beginnt der Igel seinen Winterschlaf.', r: false, why: 'Im Frühling wacht der Igel aus dem Winterschlaf auf.' },
    { id: 'hfr_wald_9', lvl: 2, s: 'Aus einer Raupe wird ein Schmetterling.', r: true },
    { id: 'hfr_wald_10', lvl: 2, s: 'Der Kuckuck baut ein großes Nest.', r: false, why: 'Der Kuckuck legt sein Ei in fremde Nester.' },
    { id: 'hfr_wald_11', lvl: 3, s: 'Das Buschwindröschen blüht im Wald, bevor die Bäume Blätter haben.', r: true, why: 'Dann fällt noch viel Licht auf den Waldboden.' },
    { id: 'hfr_wald_12', lvl: 3, s: 'Kaulquappen leben an Land und haben vier Beine.', r: false, why: 'Kaulquappen leben im Wasser. Ihre Beine wachsen erst später.' },
    { id: 'hfr_wald_13', lvl: 3, s: 'Ameisen tragen Nadeln und Zweige zu ihrem Hügel.', r: true },
    { id: 'hfr_wald_14', lvl: 3, s: 'Der Specht hämmert mit seinem Schnabel Höhlen in das Holz.', r: true },
    { id: 'hfr_wald_15', lvl: 3, s: 'Im Frühling ziehen die Zugvögel in den Süden.', r: false, why: 'Im Frühling kommen sie aus dem Süden zurück. Im Herbst ziehen sie fort.' }
  ]);
  gast('wald', { raetsel: 2 });
  add('raetsel', 'wald', [
    { id: 'hfr_wald_16', lvl: 1, lines: ['Ich bin klein und braun.', 'Ich habe einen buschigen Schwanz.', 'Ich springe von Ast zu Ast.'], opts: [{ t: 'Eichhörnchen', e: '🐿️' }, { t: 'Maus', e: '🐭' }, { t: 'Igel', e: '🦔' }], ok: 0 },
    { id: 'hfr_wald_17', lvl: 1, lines: ['Ich bin ein Baum.', 'Meine Rinde ist weiß.', 'Ich habe schwarze Flecken.'], opts: [{ t: 'Tanne', e: '🌲' }, { t: 'Birke', e: '🌳' }, { t: 'Palme', e: '🌴' }], ok: 1 },
    { id: 'hfr_wald_18', lvl: 1, lines: ['Ich bin klein und weiß.', 'Ich blühe im Wald.', 'Die Bäume sind noch kahl.'], opts: [{ t: 'Sonnenblume', e: '🌻' }, { t: 'Schneemann', e: '⛄' }, { t: 'Buschwindröschen', e: '🌼' }], ok: 2 },
    { id: 'hfr_wald_19', lvl: 2, lines: ['Ich bin ein junges Tier im Wald.', 'Mein Fell hat weiße Punkte.', 'Meine Mutter ist ein Reh.'], opts: [{ t: 'Kitz', e: '🦌' }, { t: 'Fohlen', e: '🐴' }, { t: 'Lamm', e: '🐑' }], ok: 0 },
    { id: 'hfr_wald_20', lvl: 2, lines: ['Ich wohne mit vielen anderen in einem Hügel.', 'Unser Hügel ist aus Nadeln gebaut.', 'Ich kann schwere Lasten tragen.'], opts: [{ t: 'Käfer', e: '🐞' }, { t: 'Ameise', e: '🐜' }, { t: 'Biene', e: '🐝' }], ok: 1 },
    { id: 'hfr_wald_21', lvl: 2, lines: ['Ich rufe meinen eigenen Namen.', 'Man hört mich im Frühling im Wald.', 'Mein Ei lege ich in fremde Nester.'], opts: [{ t: 'Eule', e: '🦉' }, { t: 'Taube', e: '🕊️' }, { t: 'Kuckuck', e: '🐦' }], ok: 2 },
    { id: 'hfr_wald_22', lvl: 3, lines: ['Im Frühling wachse ich aus dem Waldboden.', 'Mein Hut sieht aus wie ein Schwamm mit vielen Waben.', 'Ich bin ein Pilz, aber ich komme nicht erst im Herbst.'], opts: [{ t: 'Morchel', e: '🍄' }, { t: 'Moos', e: '🌿' }, { t: 'Tannenzapfen', e: '🌲' }], ok: 0 },
    { id: 'hfr_wald_23', lvl: 3, lines: ['Meine Blätter riechen nach Knoblauch.', 'Ich wachse im Frühling in feuchten Wäldern.', 'Man kann aus mir eine grüne Suppe kochen.', 'Pflück mich nur zusammen mit einem Erwachsenen.'], opts: [{ t: 'Löwenzahn', e: '🌼' }, { t: 'Bärlauch', e: '🌿' }, { t: 'Farn', e: '🌱' }], ok: 1 },
    { id: 'hfr_wald_24', lvl: 3, lines: ['Ich bin schwarz und gelb gefleckt.', 'Ich wohne in feuchten Wäldern.', 'Nach einem Regen komme ich aus meinem Versteck.', 'Ich sehe aus wie eine Eidechse, doch meine Haut ist glatt und feucht.'], opts: [{ t: 'Wespe', e: '🐝' }, { t: 'Schnecke', e: '🐌' }, { t: 'Feuersalamander', e: '🦎' }], ok: 2 }
  ]);

  /* ====================================================================
     Schäferei: Silben · Blitzwort · Gast: Paare
     ==================================================================== */
  add('silben', 'schaeferei', [
    { id: 'hfr_schaeferei_1', lvl: 1, w: 'Lämm|chen', e: '🐑' },
    { id: 'hfr_schaeferei_2', lvl: 1, w: 'Wie|se', e: '🌼' },
    { id: 'hfr_schaeferei_3', lvl: 1, w: 'Hir|te' },
    { id: 'hfr_schaeferei_4', lvl: 2, w: 'Os|ter|lamm', e: '🐑' },
    { id: 'hfr_schaeferei_5', lvl: 2, w: 'Schaf|schur', e: '✂️' },
    { id: 'hfr_schaeferei_6', lvl: 2, w: 'Wei|de|zaun' },
    { id: 'hfr_schaeferei_7', lvl: 3, w: 'Wan|der|schä|fer', e: '🐑', decoy: 'scha' },
    { id: 'hfr_schaeferei_8', lvl: 3, w: 'Früh|lings|wei|de', e: '🌿', decoy: 'wie' }
  ]);
  add('blitz', 'schaeferei', [
    { id: 'hfr_schaeferei_9', lvl: 1, w: 'Zaun', no: ['Zahn', 'Raum'] },
    { id: 'hfr_schaeferei_10', lvl: 1, w: 'Klee', no: ['Kleid', 'Schnee'] },
    { id: 'hfr_schaeferei_11', lvl: 1, w: 'Bock', no: ['Rock', 'Bach'] },
    { id: 'hfr_schaeferei_12', lvl: 2, w: 'Lämmchen', no: ['Lämpchen', 'Kämmchen', 'Lämmer'] },
    { id: 'hfr_schaeferei_13', lvl: 2, w: 'Schafbock', no: ['Schafskopf', 'Ziegenbock', 'Schafstock'] },
    { id: 'hfr_schaeferei_14', lvl: 2, w: 'Osterlamm', no: ['Osterhase', 'Osterlicht', 'Osterland'] },
    { id: 'hfr_schaeferei_15', lvl: 3, w: 'Frühlingsweide', no: ['Frühlingswiese', 'Frühlingszeit', 'Sommerweide'] },
    { id: 'hfr_schaeferei_16', lvl: 3, w: 'Lämmerwiese', no: ['Lämmerwolke', 'Kälberwiese', 'Lämmerweide'] }
  ]);
  gast('schaeferei', { paare: 1 });
  add('paare', 'schaeferei', [
    { id: 'hfr_schaeferei_17', lvl: 1, kind: 'bild', pairs: [['Lamm', '🐑'], ['Hund', '🐕'], ['Ziege', '🐐'], ['Klee', '☘️'], ['Gras', '🌱']] },
    { id: 'hfr_schaeferei_18', lvl: 1, kind: 'gegenteil', pairs: [['vorn', 'hinten'], ['auf', 'zu'], ['viel', 'wenig'], ['kurz', 'lang']] },
    { id: 'hfr_schaeferei_19', lvl: 1, kind: 'reim', pairs: [['Lamm', 'Kamm'], ['Hund', 'rund'], ['Gras', 'Glas'], ['Zaun', 'braun'], ['Stall', 'Ball']] },
    { id: 'hfr_schaeferei_20', lvl: 2, kind: 'bild', pairs: [['Schere', '✂️'], ['Glocke', '🔔'], ['Wolle', '🧶'], ['Käse', '🧀'], ['Milch', '🥛']] },
    { id: 'hfr_schaeferei_21', lvl: 2, kind: 'gegenteil', pairs: [['schwarz', 'weiß'], ['drinnen', 'draußen'], ['schmutzig', 'sauber'], ['schwer', 'leicht'], ['müde', 'munter']] },
    { id: 'hfr_schaeferei_22', lvl: 2, kind: 'reim', pairs: [['Wolle', 'Rolle'], ['Schere', 'Beere'], ['Weide', 'Seide'], ['Glocke', 'Socke'], ['Herde', 'Erde']] },
    { id: 'hfr_schaeferei_23', lvl: 3, kind: 'bild', pairs: [['Mutterschaf', '🐑'], ['Hirtenhund', '🐕'], ['Schafskäse', '🧀'], ['Wollknäuel', '🧶'], ['Schafglocke', '🔔']] },
    { id: 'hfr_schaeferei_24', lvl: 3, kind: 'gegenteil', pairs: [['ängstlich', 'mutig'], ['zusammen', 'allein'], ['hungrig', 'satt'], ['bergauf', 'bergab'], ['zuerst', 'zuletzt']] },
    { id: 'hfr_schaeferei_25', lvl: 3, kind: 'reim', pairs: [['Schafstall', 'Wasserfall'], ['Hirtenhund', 'kugelrund'], ['Osterlamm', 'Hahnenkamm'], ['Weidezaun', 'haselbraun']] }
  ]);

  /* ====================================================================
     Weberei: Satzpuzzle · Satztreppe · Gast: Bild
     ==================================================================== */
  add('puzzle', 'weberei', [
    { id: 'hfr_weberei_1', lvl: 1, s: 'Die Wolle ist nass.', chunks: ['Die', 'Wolle', 'ist', 'nass.'] },
    { id: 'hfr_weberei_2', lvl: 1, s: 'Wir färben die Wolle.', chunks: ['Wir', 'färben', 'die', 'Wolle.'] },
    { id: 'hfr_weberei_3', lvl: 1, s: 'Das Band ist bunt.', chunks: ['Das', 'Band', 'ist', 'bunt.'] },
    { id: 'hfr_weberei_4', lvl: 2, s: 'Im Frühling waschen wir die frische Wolle.', chunks: ['Im Frühling', 'waschen', 'wir', 'die frische Wolle.'] },
    { id: 'hfr_weberei_5', lvl: 2, s: 'Die Wolle trocknet in der Sonne.', chunks: ['Die Wolle', 'trocknet', 'in der Sonne.'] },
    { id: 'hfr_weberei_6', lvl: 2, s: 'Mit Birkenblättern wird die Wolle gelb.', chunks: ['Mit Birkenblättern', 'wird', 'die Wolle', 'gelb.'] },
    { id: 'hfr_weberei_7', lvl: 3, s: 'Das Leinen liegt zum Bleichen auf der grünen Wiese.', chunks: ['Das Leinen', 'liegt zum Bleichen', 'auf der', 'grünen Wiese.'] },
    { id: 'hfr_weberei_8', lvl: 3, s: 'Für den Maibaum webt die Weberin lange, bunte Bänder.', chunks: ['Für den Maibaum', 'webt die Weberin', 'lange,', 'bunte Bänder.'] }
  ]);
  add('treppe', 'weberei', [
    { id: 'hfr_weberei_9', lvl: 1, steps: ['Die Wolle.', 'Die Wolle ist nass.', 'Die nasse Wolle trocknet.'], check: { s: 'Die Wolle ist nass.', r: true } },
    { id: 'hfr_weberei_10', lvl: 1, steps: ['Das Band.', 'Das Band ist lang.', 'Das lange Band ist grün.'], check: { s: 'Das Band ist kurz.', r: false } },
    { id: 'hfr_weberei_11', lvl: 1, steps: ['Das Lamm.', 'Das Lamm hat Wolle.', 'Das Lamm hat weiche Wolle.'], check: { s: 'Das Lamm hat Federn.', r: false } },
    { id: 'hfr_weberei_12', lvl: 2, steps: ['Die Weberin.', 'Die Weberin färbt.', 'Die Weberin färbt die Wolle.', 'Die Weberin färbt die Wolle gelb.'], check: { s: 'Die Wolle wird gelb.', r: true } },
    { id: 'hfr_weberei_13', lvl: 2, steps: ['Das Leinen.', 'Das Leinen liegt.', 'Das Leinen liegt auf der Wiese.', 'Das weiße Leinen liegt auf der Wiese.'], check: { s: 'Das Leinen liegt im Schrank.', r: false } },
    { id: 'hfr_weberei_14', lvl: 2, steps: ['Die Bänder.', 'Die Bänder sind bunt.', 'Die bunten Bänder wehen.', 'Die bunten Bänder wehen am Maibaum.'], check: { s: 'Die Bänder wehen am Maibaum.', r: true } },
    { id: 'hfr_weberei_15', lvl: 3, steps: ['Die Wolle.', 'Die Wolle wird gewaschen.', 'Die frisch geschorene Wolle wird gewaschen.', 'Die frisch geschorene Wolle wird in warmem Wasser gewaschen.'], check: { s: 'Die Wolle wird im kalten Schnee gewaschen.', r: false } },
    { id: 'hfr_weberei_16', lvl: 3, steps: ['Die Sonne bleicht.', 'Die Sonne bleicht das Leinen.', 'Die Frühlingssonne bleicht das Leinen auf der Wiese.', 'Die Frühlingssonne bleicht das Leinen auf der Wiese ganz hell.'], check: { s: 'Das Leinen wird hell.', r: true } }
  ]);
  gast('weberei', { bild: 2 });
  add('bild', 'weberei', [
    { id: 'hfr_weberei_17', lvl: 1, s: 'Die Schere schneidet.', opts: ['✂️', '🧵', '🔨'], ok: 0 },
    { id: 'hfr_weberei_18', lvl: 1, s: 'Ich stricke Socken.', opts: ['🧤', '🧦', '🧣'], ok: 1 },
    { id: 'hfr_weberei_19', lvl: 1, s: 'Das Lamm trinkt Milch.', opts: ['🐄🥛', '🐑🌿', '🐑🥛'], ok: 2 },
    { id: 'hfr_weberei_20', lvl: 2, s: 'Die nasse Wolle hängt in der Sonne.', opts: ['🧶🌙', '🧶☀️', '🧦☀️'], ok: 1 },
    { id: 'hfr_weberei_21', lvl: 2, s: 'Die Weberin trägt ein Kleid mit Blumen.', opts: ['👗🌸', '👗❄️', '👖🌸'], ok: 0 },
    { id: 'hfr_weberei_22', lvl: 2, s: 'Auf dem Tuch sind ein Hase und ein Küken.', opts: ['🐇🐔', '🐑🐥', '🐇🐥'], ok: 2 },
    { id: 'hfr_weberei_23', lvl: 3, s: 'Die Schafe sind geschoren. Jetzt liegt ein großer Berg Wolle im Korb.', opts: ['🧶🧺', '🍎🧺', '🧶📦'], ok: 0 },
    { id: 'hfr_weberei_24', lvl: 3, s: 'Auf der Wiese liegt ein langes Tuch. Die Sonne scheint darauf, und es wird noch heller.', opts: ['🌙🌿', '☀️🌿', '🌧️🌿'], ok: 1 },
    { id: 'hfr_weberei_25', lvl: 3, s: 'Nicht die Socken, sondern der Schal ist fertig. Er ist lang und warm.', opts: ['🧦', '🧤', '🧣'], ok: 2 }
  ]);

  /* ====================================================================
     Korbmacherei: Wörter-Werkstatt · Lückensatz · Gast: Sortieren
     ==================================================================== */
  add('kompo', 'korb', [
    { id: 'hfr_korb_1', lvl: 1, parts: ['Oster', 'korb'], w: 'Os|ter|korb', e: '🧺' },
    { id: 'hfr_korb_2', lvl: 1, parts: ['Eier', 'korb'], w: 'Ei|er|korb', e: '🥚' },
    { id: 'hfr_korb_3', lvl: 1, parts: ['Blumen', 'korb'], w: 'Blu|men|korb', e: '🌼' },
    { id: 'hfr_korb_4', lvl: 2, parts: ['Weiden', 'zweig'], w: 'Wei|den|zweig', e: '🌿' },
    { id: 'hfr_korb_5', lvl: 2, parts: ['Kräuter', 'korb'], w: 'Kräu|ter|korb', e: '🌿' },
    { id: 'hfr_korb_6', lvl: 2, parts: ['Hühner', 'nest'], w: 'Hüh|ner|nest', e: '🐔' },
    { id: 'hfr_korb_7', lvl: 3, parts: ['Frühlings', 'strauß'], w: 'Früh|lings|strauß', e: '💐', decoy: ['Frühstücks'] },
    { id: 'hfr_korb_8', lvl: 3, parts: ['Weiden', 'ruten', 'bündel'], w: 'Wei|den|ru|ten|bün|del', decoy: ['Wiesen'] }
  ]);
  add('luecke', 'korb', [
    { id: 'hfr_korb_9', lvl: 1, s: 'Im Osterkorb liegen bunte _.', ok: 'Eier', no: ['Eimer', 'Eiche'] },
    { id: 'hfr_korb_10', lvl: 1, s: 'Die Weide hat weiche _.', ok: 'Kätzchen', no: ['Kettchen', 'Plätzchen'] },
    { id: 'hfr_korb_11', lvl: 1, s: 'Die Biene fliegt zur _.', ok: 'Weide', no: ['Seide', 'Weile'] },
    { id: 'hfr_korb_12', lvl: 2, s: 'Im März schneidet der Korbmacher die _.', ok: 'Ruten', no: ['Rüben', 'Raten'] },
    { id: 'hfr_korb_13', lvl: 2, s: 'Aus grünen Ruten flechten wir ein kleines _.', ok: 'Nest', no: ['Fest', 'Rest'] },
    { id: 'hfr_korb_14', lvl: 2, s: 'Wir stecken grüne Weidenruten in die _.', ok: 'Erde', no: ['Ecke', 'Herde'] },
    { id: 'hfr_korb_15', lvl: 3, s: 'Frische Weidenruten wachsen schnell an. Schon nach ein paar Wochen treiben sie _.', ok: 'Wurzeln', no: ['Würfel', 'Wolken'] },
    { id: 'hfr_korb_16', lvl: 3, s: 'Aus lebenden Weidenruten baut die Korbmacherin ein grünes _ für die Kinder.', ok: 'Weidenhaus', no: ['Weidenhuhn', 'Weidenhaut'] }
  ]);
  gast('korb', { sortier: 1 });
  add('sortier', 'korb', [
    { id: 'hfr_korb_17', lvl: 1, cats: [{ t: 'am Baum', e: '🌳' }, { t: 'im Bach', e: '🌊' }],
      words: [{ w: 'Nest', c: 0 }, { w: 'Fisch', c: 1 }, { w: 'Ast', c: 0 }, { w: 'Ente', c: 1 }] },
    { id: 'hfr_korb_18', lvl: 1, cats: [{ t: 'hat Fell', e: '🐇' }, { t: 'hat Federn', e: '🐦' }],
      words: [{ w: 'Hase', c: 0 }, { w: 'Huhn', c: 1 }, { w: 'Lamm', c: 0 }, { w: 'Ente', c: 1 }, { w: 'Maus', c: 0 }, { w: 'Gans', c: 1 }] },
    { id: 'hfr_korb_19', lvl: 1, cats: [{ t: 'gelb', e: '🌼' }, { t: 'weiß', e: '☁️' }],
      words: [{ w: 'Küken', c: 0 }, { w: 'Wolke', c: 1 }, { w: 'Sonne', c: 0 }, { w: 'Milch', c: 1 }] },
    { id: 'hfr_korb_20', lvl: 2, cats: [{ t: 'aus Weide geflochten', e: '🧺' }, { t: 'aus Ton gebrannt', e: '🏺' }],
      words: [{ w: 'Korb', c: 0 }, { w: 'Krug', c: 1 }, { w: 'Wiege', c: 0 }, { w: 'Topf', c: 1 }, { w: 'Brotkorb', c: 0 }, { w: 'Becher', c: 1 }] },
    { id: 'hfr_korb_21', lvl: 2, cats: [{ t: 'Frühling', e: '🌷' }, { t: 'Herbst', e: '🍂' }],
      words: [{ w: 'Osterei', c: 0 }, { w: 'Kastanie', c: 1 }, { w: 'Weidenkätzchen', c: 0 }, { w: 'Kürbis', c: 1 }, { w: 'Krokus', c: 0 }, { w: 'Apfelernte', c: 1 }] },
    { id: 'hfr_korb_22', lvl: 2, cats: [{ t: 'wächst am Wasser', e: '💧' }, { t: 'wächst im Wald', e: '🌲' }],
      words: [{ w: 'Weide', c: 0 }, { w: 'Tanne', c: 1 }, { w: 'Schilf', c: 0 }, { w: 'Buche', c: 1 }, { w: 'Binsen', c: 0 }, { w: 'Fichte', c: 1 }] },
    { id: 'hfr_korb_23', lvl: 3, cats: [{ t: 'Vogel', e: '🐦' }, { t: 'Fisch', e: '🐟' }, { t: 'Pflanze', e: '🌱' }],
      words: [{ w: 'Zaunkönig', c: 0 }, { w: 'Forelle', c: 1 }, { w: 'Sumpfdotterblume', c: 2 }, { w: 'Bachstelze', c: 0 }, { w: 'Stichling', c: 1 }, { w: 'Schachtelhalm', c: 2 }] },
    { id: 'hfr_korb_24', lvl: 3, cats: [{ t: 'Korbmacherin', e: '🧺' }, { t: 'Töpferin', e: '🏺' }, { t: 'Imkerin', e: '🐝' }],
      words: [{ w: 'Weidenrute', c: 0 }, { w: 'Drehscheibe', c: 1 }, { w: 'Bienenwabe', c: 2 }, { w: 'Henkelkorb', c: 0 }, { w: 'Brennofen', c: 1 }, { w: 'Honigschleuder', c: 2 }] },
    { id: 'hfr_korb_25', lvl: 3, cats: [{ t: 'im Wasser', e: '💧' }, { t: 'in der Luft', e: '☁️' }, { t: 'in der Erde', e: '🌱' }],
      words: [{ w: 'Kaulquappe', c: 0 }, { w: 'Schwalbe', c: 1 }, { w: 'Regenwurm', c: 2 }, { w: 'Forelle', c: 0 }, { w: 'Lerche', c: 1 }, { w: 'Maulwurf', c: 2 }] }
  ]);

  /* ====================================================================
     Töpferei: Lies und tu · Wer ist gemeint? · Gast: Lagewörter
     ==================================================================== */
  add('tu', 'toepferei', [
    { id: 'hfr_toepferei_1', lvl: 1, s: 'Tipp auf die Tulpe.',
      things: [{ id: 'krug', e: 'svg:krug', label: 'Krug' }, { id: 'tulpe', e: '🌷', label: 'Tulpe' }, { id: 'ei', e: '🥚', label: 'Ei' }],
      ans: { tap: 'tulpe' } },
    { id: 'hfr_toepferei_2', lvl: 1, s: 'Leg das Ei in die Schale.',
      things: [{ id: 'ei', e: '🥚', label: 'Ei' }, { id: 'stein', e: 'svg:stein', label: 'Stein' }],
      targets: [{ id: 'krug', e: 'svg:krug', label: 'Krug' }, { id: 'schale', e: 'svg:schale', label: 'Schale' }],
      ans: { drag: 'ei', to: 'schale' } },
    { id: 'hfr_toepferei_3', lvl: 1, s: 'Stell die Tulpe in den Krug.',
      things: [{ id: 'loeffel', e: '🥄', label: 'Löffel' }, { id: 'tulpe', e: '🌷', label: 'Tulpe' }],
      targets: [{ id: 'krug', e: 'svg:krug', label: 'Krug' }, { id: 'topf', e: 'svg:topf', label: 'Topf' }],
      ans: { drag: 'tulpe', to: 'krug' } },
    { id: 'hfr_toepferei_4', lvl: 2, s: 'Setz die kleine Pflanze in den Topf.',
      things: [{ id: 'gross', e: '🌱', label: 'Pflanze', size: 1.3 }, { id: 'klein', e: '🌱', label: 'Pflanze', size: 0.7 }],
      targets: [{ id: 'kanne', e: 'svg:kanne', label: 'Kanne' }, { id: 'topf', e: 'svg:topf', label: 'Topf' }],
      ans: { drag: 'klein', to: 'topf' } },
    { id: 'hfr_toepferei_5', lvl: 2, s: 'Die Vögel haben Durst. Füll die Vogeltränke mit Wasser.',
      things: [{ id: 'holz', e: 'svg:holz', label: 'Holz' }, { id: 'wasser', e: '💧', label: 'Wasser' }],
      targets: [{ id: 'traenke', e: 'svg:schale', label: 'Vogeltränke' }, { id: 'ofen', e: 'svg:ofen', label: 'Ofen' }],
      ans: { drag: 'wasser', to: 'traenke' } },
    { id: 'hfr_toepferei_6', lvl: 2, s: 'Tipp auf die große Kanne, nicht auf den großen Krug.',
      things: [{ id: 'kanneklein', e: 'svg:kanne', label: 'Kanne', size: 0.7 }, { id: 'kruggross', e: 'svg:krug', label: 'Krug', size: 1.3 }, { id: 'kannegross', e: 'svg:kanne', label: 'Kanne', size: 1.3 }],
      ans: { tap: 'kannegross' } },
    { id: 'hfr_toepferei_7', lvl: 3, s: 'Zu Ostern steht eine Schale mit Kresse auf dem Tisch. Leg das Ei zur Kresse in die Schale.',
      things: [{ id: 'kueken', e: '🐥', label: 'Küken' }, { id: 'ei', e: '🥚', label: 'Ei' }],
      targets: [{ id: 'schale', e: 'svg:schale', label: 'Schale' }, { id: 'kanne', e: 'svg:kanne', label: 'Kanne' }],
      ans: { drag: 'ei', to: 'schale' } },
    { id: 'hfr_toepferei_8', lvl: 3, s: 'Die Töpferin will einen Blumentopf machen. Bring ihr nicht das Holz, sondern den Ton.',
      things: [{ id: 'holz', e: 'svg:holz', label: 'Holz' }, { id: 'ton', e: 'svg:ton', label: 'Ton' }],
      targets: [{ id: 'ofen', e: 'svg:ofen', label: 'Ofen' }, { id: 'toepferin', e: '👩', label: 'Töpferin' }],
      ans: { drag: 'ton', to: 'toepferin' } }
  ]);
  add('wer', 'toepferei', [
    { id: 'hfr_toepferei_9', lvl: 1, s: 'Der Töpfer hat eine Tulpe. *Sie* ist rot.', opts: [{ t: 'Töpfer', e: '👨' }, { t: 'Tulpe', e: '🌷' }], ok: 1 },
    { id: 'hfr_toepferei_10', lvl: 1, s: 'Das Küken sitzt im Topf. *Es* piepst.', opts: [{ t: 'Küken', e: '🐥' }, { t: 'Topf', e: 'svg:topf' }], ok: 0 },
    { id: 'hfr_toepferei_11', lvl: 1, s: 'Der Krug ist voll. Das Mädchen trägt *ihn*.', opts: [{ t: 'Krug', e: 'svg:krug' }, { t: 'Mädchen', e: '👧' }], ok: 0 },
    { id: 'hfr_toepferei_12', lvl: 2, s: 'Die Töpferin formt einen Blumentopf. *Er* bekommt ein Loch im Boden.', opts: [{ t: 'Töpferin', e: '👩' }, { t: 'Blumentopf', e: 'svg:topf' }], ok: 1 },
    { id: 'hfr_toepferei_13', lvl: 2, s: 'Der Junge schenkt der Mutter einen Krug. *Sie* freut sich sehr.', opts: [{ t: 'Junge', e: '👦' }, { t: 'Mutter', e: '👩' }, { t: 'Krug', e: 'svg:krug' }], ok: 1 },
    { id: 'hfr_toepferei_14', lvl: 2, s: 'Ein Vogel badet in der Tränke. Danach schüttelt *er* sein Gefieder.', opts: [{ t: 'Vogel', e: '🐦' }, { t: 'Tränke', e: 'svg:schale' }], ok: 0 },
    { id: 'hfr_toepferei_15', lvl: 3, s: 'Die Töpferin stellt die Vogeltränke in den Garten. Bald kommt ein Spatz. *Er* trinkt und badet darin.', opts: [{ t: 'Töpferin', e: '👩' }, { t: 'Vogeltränke', e: 'svg:schale' }, { t: 'Spatz', e: '🐦' }], ok: 2 },
    { id: 'hfr_toepferei_16', lvl: 3, s: 'Das Mädchen sät Kresse in einen kleinen Topf. Nach ein paar Tagen ist alles grün. Es zeigt *ihn* dem Vater.', opts: [{ t: 'Mädchen', e: '👧' }, { t: 'Topf', e: 'svg:topf' }, { t: 'Vater', e: '👨' }], ok: 1 }
  ]);
  gast('toepferei', { praep: 2 });
  add('praep', 'toepferei', [
    { id: 'hfr_toepferei_17', lvl: 1, s: 'Die Tulpe steht in der Vase.', obj: { e: '🌷', t: 'Tulpe' }, ref: { e: '🏺', t: 'Vase' }, ok: 'in', opts: ['in', 'neben', 'unter'] },
    { id: 'hfr_toepferei_18', lvl: 1, s: 'Die Katze sitzt neben dem Krug.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🏺', t: 'Krug' }, ok: 'neben', opts: ['auf', 'neben', 'in'] },
    { id: 'hfr_toepferei_19', lvl: 1, s: 'Der Vogel sitzt auf dem Krug.', obj: { e: '🐦', t: 'Vogel' }, ref: { e: '🏺', t: 'Krug' }, ok: 'auf', opts: ['unter', 'hinter', 'auf'] },
    { id: 'hfr_toepferei_20', lvl: 2, s: 'Die Schnecke kriecht hinter die Pflanze.', obj: { e: '🐌', t: 'Schnecke' }, ref: { e: '🌱', t: 'Pflanze' }, ok: 'hinter', opts: ['vor', 'hinter', 'auf'] },
    { id: 'hfr_toepferei_21', lvl: 2, s: 'Das Ei liegt zwischen den Tulpen.', obj: { e: '🥚', t: 'Ei' }, ref: { e: '🌷', t: 'Tulpe' }, ok: 'zwischen', opts: ['zwischen', 'auf', 'über'] },
    { id: 'hfr_toepferei_22', lvl: 2, s: 'Eine Biene summt über dem Honigtopf.', obj: { e: '🐝', t: 'Biene' }, ref: { e: '🍯', t: 'Honigtopf' }, ok: 'über', opts: ['in', 'neben', 'über'] },
    { id: 'hfr_toepferei_23', lvl: 3, s: 'Die Töpferin stellt die Vase auf den Tisch. Ein Marienkäfer krabbelt vor die Vase.', obj: { e: '🐞', t: 'Marienkäfer' }, ref: { e: '🏺', t: 'Vase' }, ok: 'vor', opts: ['vor', 'hinter', 'in'] },
    { id: 'hfr_toepferei_24', lvl: 3, s: 'Der Krug ist fertig gebrannt. Die Katze schläft hinter dem Krug in der Sonne.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🏺', t: 'Krug' }, ok: 'hinter', opts: ['neben', 'hinter', 'auf'] },
    { id: 'hfr_toepferei_25', lvl: 3, s: 'Draußen regnet es. Das Küken versteckt sich unter dem Stuhl der Töpferin.', obj: { e: '🐥', t: 'Küken' }, ref: { e: '🪑', t: 'Stuhl' }, ok: 'unter', opts: ['auf', 'zwischen', 'unter'] }
  ]);

  /* ====================================================================
     Imkerei: W-Fragen · Was kommt zuerst? · Gast: Vers
     ==================================================================== */
  add('wfrage', 'imkerei', [
    { id: 'hfr_imkerei_1', lvl: 1, text: 'Die Sonne scheint. Die Bienen fliegen aus. Sie fliegen zur Weide.', q: 'Wohin fliegen die Bienen?', a: ['Weide'] },
    { id: 'hfr_imkerei_2', lvl: 1, text: 'Der Imker öffnet den Kasten. Er hat einen Schleier auf.', q: 'Was hat der Imker auf?', a: ['Schleier'] },
    { id: 'hfr_imkerei_3', lvl: 1, text: 'Am Flugloch sitzt eine Biene. Sie hat gelbe Höschen.', q: 'Wo sitzt die Biene?', a: ['Flugloch'] },
    { id: 'hfr_imkerei_4', lvl: 2, text: 'Im März wird es wärmer. Die Bienen putzen ihren Stock. Dann fliegen sie zu den ersten Blüten.', q: 'Was putzen die Bienen?', a: ['Stock'] },
    { id: 'hfr_imkerei_5', lvl: 2, text: 'Im April blühen die Kirschbäume. Die Bienen sammeln dort Nektar und Pollen. Die Imkerin hört sie summen.', q: 'Wer hört die Bienen summen?', a: ['Imkerin', 'Die Imkerin'] },
    { id: 'hfr_imkerei_6', lvl: 2, text: 'Das Mädchen sieht eine Hummel. Sie ist dick und pelzig. Sie brummt um die Weidenkätzchen.', q: 'Worum brummt die Hummel?', a: ['Weidenkätzchen'] },
    { id: 'hfr_imkerei_7', lvl: 3, text: 'Im Mai wird es im Bienenstock eng. Dann zieht die alte Königin mit vielen Bienen aus. Der Schwarm hängt wie eine Traube an einem Ast. Der Imker holt ihn vorsichtig in einen Korb.', q: 'Wohin holt der Imker den Schwarm?', a: ['Korb'] },
    { id: 'hfr_imkerei_8', lvl: 3, text: 'Im Frühling legt die Königin jeden Tag viele Eier. Aus den Eiern schlüpfen kleine Maden. Die Ammenbienen füttern sie mit Futtersaft. Nach drei Wochen schlüpft eine junge Biene.', q: 'Wer füttert die Maden?', a: ['Ammenbienen'] }
  ]);
  add('folge', 'imkerei', [
    { id: 'hfr_imkerei_9', lvl: 1, steps: ['Die Sonne scheint warm.', 'Die Biene fliegt aus.', 'Sie setzt sich auf eine Blüte.'] },
    { id: 'hfr_imkerei_10', lvl: 1, steps: ['Der Krokus geht auf.', 'Eine Biene kommt.', 'Sie holt gelben Pollen.'] },
    { id: 'hfr_imkerei_11', lvl: 1, steps: ['Der Imker zieht den Schleier an.', 'Er öffnet den Kasten.', 'Er schaut nach den Bienen.'] },
    { id: 'hfr_imkerei_12', lvl: 2, steps: ['Im Winter sitzen die Bienen eng zusammen.', 'Im März wird es draußen wärmer.', 'Die Bienen fliegen zum ersten Mal aus.'] },
    { id: 'hfr_imkerei_13', lvl: 2, steps: ['Zuerst blühen die Weiden am Bach.', 'Dann blühen die Kirschbäume im Garten.', 'Im Mai blüht der Raps auf dem Feld.'] },
    { id: 'hfr_imkerei_14', lvl: 2, steps: ['Die Biene findet viele Blüten.', 'Sie fliegt zurück in den Stock.', 'Dort tanzt sie für die anderen Bienen.', 'Nun fliegen auch die anderen los.'] },
    { id: 'hfr_imkerei_15', lvl: 3, steps: ['Die Königin legt ein Ei in eine Wabenzelle.', 'Nach drei Tagen schlüpft eine kleine Made.', 'Die Ammenbienen füttern die Made viele Tage lang.', 'Am Ende schlüpft eine junge Biene aus der Zelle.'] },
    { id: 'hfr_imkerei_16', lvl: 3, steps: ['Im Mai wird es im Bienenstock zu eng.', 'Die alte Königin zieht mit einem Schwarm aus.', 'Der Schwarm hängt wie eine Traube an einem Ast.', 'Der Imker fängt ihn behutsam mit einem Korb ein.'] }
  ]);
  gast('imkerei', { vers: 2 });
  add('vers', 'imkerei', [
    { id: 'hfr_imkerei_17', lvl: 1, lines: ['Die Biene fliegt hinaus,', 'sie fliegt aus ihrem _.'], ok: 'Haus', no: ['Stock', 'Korb'] },
    { id: 'hfr_imkerei_18', lvl: 1, lines: ['Die Sonne lacht,', 'die Biene ist _.'], ok: 'erwacht', no: ['munter', 'froh'] },
    { id: 'hfr_imkerei_19', lvl: 1, lines: ['Summ, summ, summ,', 'die Biene fliegt _.'], ok: 'herum', no: ['weg', 'los'] },
    { id: 'hfr_imkerei_20', lvl: 2, lines: ['Der Kirschbaum blüht so weiß wie Schnee,', 'die Biene summt im grünen _.'], ok: 'Klee', no: ['Gras', 'Feld'] },
    { id: 'hfr_imkerei_21', lvl: 2, lines: ['Die Biene holt den Nektar fein,', 'sie trägt ihn in den Stock _.'], ok: 'hinein', no: ['zurück', 'nach Hause'] },
    { id: 'hfr_imkerei_22', lvl: 2, lines: ['Weidenkätzchen, gelb und weich,', 'die Bienen kommen alle _.'], ok: 'gleich', no: ['bald', 'schnell'] },
    { id: 'hfr_imkerei_23', lvl: 3, lines: ['Im Bienenhaus ist viel zu tun,', 'die Bienen können noch nicht _.', 'Sie putzen, bauen, füttern fein', 'und tragen süßen Nektar ein.'], ok: 'ruhn', no: ['schlafen', 'rasten'] },
    { id: 'hfr_imkerei_24', lvl: 3, lines: ['Der Imker kommt mit leisem Schritt,', 'den Schleier nimmt er immer _.', 'Er schaut ganz still in jede Wabe', 'und freut sich an der süßen Gabe.'], ok: 'mit', no: ['dabei', 'gern'] },
    { id: 'hfr_imkerei_25', lvl: 3, lines: ['Es summt und brummt im Apfelbaum,', 'die Blüten sind so weiß wie _.', 'Die Bienen fliegen ein und aus', 'und tragen Nektar in ihr Haus.'], ok: 'Schaum', no: ['Schnee', 'Milch'] }
  ]);

  /* ====================================================================
     Tagesgeheimnis im Frühling: Rätsel aus Dorf und Tal
     ==================================================================== */
  C.tagesfund = C.tagesfund || {};
  C.tagesfund[SE] = [
    // Stufe 1
    { id: 'hfr_tag1', lvl: 1, lines: ['Ich bin leer.', 'Eine Schnecke hat hier gewohnt.', 'Ich bin rund und hart.'],
      opts: [{ t: 'Schneckenhaus', e: '🐌' }, { t: 'Nuss', e: '🌰' }, { t: 'Ei', e: '🥚' }], ok: 0 },
    { id: 'hfr_tag2', lvl: 1, lines: ['Ich bin grün und weich.', 'Ich wachse auf dem Stein.', 'Ich bin wie ein Kissen.'],
      opts: [{ t: 'Wolle', e: '🧶' }, { t: 'Moos', e: '🌿' }, { t: 'Gras', e: '🌱' }], ok: 1 },
    { id: 'hfr_tag3', lvl: 1, lines: ['Ich bin klein und weiß.', 'Ich habe ein gelbes Herz.', 'Ich wachse im Gras.'],
      opts: [{ t: 'Ei', e: '🥚' }, { t: 'Schnee', e: '❄️' }, { t: 'Gänseblümchen', e: '🌼' }], ok: 2 },
    { id: 'hfr_tag4', lvl: 1, lines: ['Ich bin weich.', 'Ich war am Schaf.', 'Man spinnt mich.'],
      opts: [{ t: 'Feder', e: '🐦' }, { t: 'Wolle', e: '🧶' }, { t: 'Moos', e: '🌿' }], ok: 1 },
    { id: 'hfr_tag5', lvl: 1, lines: ['Ich bin grün und spitz.', 'Ich komme aus der Zwiebel.', 'Bald blühe ich rot.'],
      opts: [{ t: 'Tulpe', e: '🌷' }, { t: 'Rose', e: '🌹' }, { t: 'Gras', e: '🌱' }], ok: 0 },
    { id: 'hfr_tag6', lvl: 1, lines: ['Ich bin ein Korn.', 'Der Müller mahlt mich.', 'Dann werde ich Mehl.'],
      opts: [{ t: 'Kirschkern', e: '🍒' }, { t: 'Apfelkern', e: '🍎' }, { t: 'Weizenkorn', e: '🌾' }], ok: 2 },
    { id: 'hfr_tag7', lvl: 1, lines: ['Ich hänge am Schaf.', 'Ich mache bim, bam.', 'So hört man das Schaf.'],
      opts: [{ t: 'Glocke', e: '🔔' }, { t: 'Stern', e: '⭐' }, { t: 'Ei', e: '🥚' }], ok: 0 },
    // Stufe 2
    { id: 'hfr_tag8', lvl: 2, lines: ['Ich bin klein und braun.', 'Im Herbst fiel ich vom Haselstrauch.', 'Jetzt im Frühling keime ich in der Erde.'],
      opts: [{ t: 'Kirsche', e: '🍒' }, { t: 'Haselnuss', e: '🌰' }, { t: 'Erdbeere', e: '🍓' }], ok: 1 },
    { id: 'hfr_tag9', lvl: 2, lines: ['Ich bin grün und habe vier Blätter.', 'Man findet mich nur ganz selten.', 'Viele sagen, ich bringe Glück.'],
      opts: [{ t: 'Gras', e: '🌱' }, { t: 'Brennnessel', e: '🌿' }, { t: 'Kleeblatt', e: '🍀' }], ok: 2 },
    { id: 'hfr_tag10', lvl: 2, lines: ['Ich war ein Teil von einem Krug.', 'Nun bin ich nur ein kleines Stück.', 'Ich bin hart und aus Ton.'],
      opts: [{ t: 'Tonscherbe', e: '🏺' }, { t: 'Eierschale', e: '🥚' }, { t: 'Holzstück', e: '🌲' }], ok: 0 },
    { id: 'hfr_tag11', lvl: 2, lines: ['Ich hänge am Ast und bin noch zu.', 'In mir schläft ein grünes Blatt.', 'Bald springe ich in der Sonne auf.'],
      opts: [{ t: 'Kirsche', e: '🍒' }, { t: 'Knospe', e: '🌱' }, { t: 'Eichel', e: '🌰' }], ok: 1 },
    { id: 'hfr_tag12', lvl: 2, lines: ['Ich bin eine weiße Blüte mit fünf Blättern.', 'Ich wachse an einem Baum im Garten.', 'Im Sommer werde ich eine rote Frucht.'],
      opts: [{ t: 'Rose', e: '🌹' }, { t: 'Schneeflocke', e: '❄️' }, { t: 'Kirschblüte', e: '🌸' }], ok: 2 },
    { id: 'hfr_tag13', lvl: 2, lines: ['Ich bin eine gelbe Blume im Frühling.', 'Meine Blüten hängen wie ein Bund.', 'In meinem Namen steckt ein Schlüssel.'],
      opts: [{ t: 'Schlüsselblume', e: '🌼' }, { t: 'Tulpe', e: '🌷' }, { t: 'Rose', e: '🌹' }], ok: 0 },
    { id: 'hfr_tag14', lvl: 2, lines: ['Ich bin aus Wachs.', 'Ich habe viele kleine Zellen mit sechs Ecken.', 'Die Bienen haben mich gebaut.'],
      opts: [{ t: 'Brotkrume', e: '🍞' }, { t: 'Wabenstück', e: '🍯' }, { t: 'Tonscherbe', e: '🏺' }], ok: 1 },
    // Stufe 3
    { id: 'hfr_tag15', lvl: 3, lines: ['Ich lag im Hühnerstall auf dem Stroh.', 'Ich bin lang, glänzend und schimmere grün.', 'Der Wind hat mich vom Hahn auf den Hof geweht.'],
      opts: [{ t: 'Eierschale', e: '🥚' }, { t: 'Strohhalm', e: '🌾' }, { t: 'Hahnenfeder', e: '🐓' }], ok: 2 },
    { id: 'hfr_tag16', lvl: 3, lines: ['Ich bin ein kleiner Zweig mit silbernen Kätzchen.', 'Am Sonntag vor Ostern binden die Leute mich zu einem Strauß.', 'Viele nennen mich darum Palmkätzchen.'],
      opts: [{ t: 'Weidenzweig', e: '🌿' }, { t: 'Tannenzweig', e: '🌲' }, { t: 'Kirschzweig', e: '🌸' }], ok: 0 },
    { id: 'hfr_tag17', lvl: 3, lines: ['Ich bin ein dünner Span aus hellem Holz.', 'In der Werkstatt hat mich der Hobel vom Brett geschält.', 'Ich rolle mich zusammen wie eine kleine Locke.'],
      opts: [{ t: 'Wollfaden', e: '🧶' }, { t: 'Hobelspan', e: '🌲' }, { t: 'Strohhalm', e: '🌾' }], ok: 1 },
    { id: 'hfr_tag18', lvl: 3, lines: ['Ich bin ein kleiner, glatter Stein aus dem Mühlbach.', 'Das Wasser hat mich viele Jahre lang rund geschliffen.', 'Wenn die Sonne scheint, werde ich ganz warm.'],
      opts: [{ t: 'Haselnuss', e: '🌰' }, { t: 'Schneckenhaus', e: '🐌' }, { t: 'Bachkiesel', e: '🌊' }], ok: 2 },
    { id: 'hfr_tag19', lvl: 3, lines: ['Ich bin ein Stück von einer zarten Schale.', 'Meine Farbe ist hellblau mit dunklen Pünktchen.', 'Unter der Hecke hat mich eine Drossel verloren, als ihr Junges schlüpfte.'],
      opts: [{ t: 'Vogeleischale', e: '🥚' }, { t: 'Nussschale', e: '🌰' }, { t: 'Blütenblatt', e: '🌸' }], ok: 0 },
    { id: 'hfr_tag20', lvl: 3, lines: ['Ich bin ein Büschel aus feinen, weißen Schirmchen.', 'Wenn du pustest, fliege ich davon.', 'Vorher war ich eine gelbe Blume auf der Wiese.'],
      opts: [{ t: 'Wolke', e: '☁️' }, { t: 'Pusteblume', e: '🌼' }, { t: 'Schneeflocke', e: '❄️' }], ok: 1 },
    { id: 'hfr_tag21', lvl: 3, lines: ['Ich bin ein kleines Stück Wachs mit einem Docht.', 'Die Imkerin hat mich aus einer goldgelben Wabe gemacht.', 'Wenn ich brenne, rieche ich nach Honig.'],
      opts: [{ t: 'Honigglas', e: '🍯' }, { t: 'Laterne', e: '🏮' }, { t: 'Bienenwachskerze', e: '🕯️' }], ok: 2 }
  ];
})(window.L = window.L || {});
