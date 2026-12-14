/* Lieschen – Jahreszeiten-Aufgaben für Dorf und Tal: Sommer (Juni bis August).
 * Neue Aufgaben in den festen Formen jedes Orts und je eine Gast-Form, die nur im Sommer mitspielt.
 * Themen: Heuernte, Johanni, Kirschen und Beeren, Lindenblüte, Schwärmen und Honigschleudern,
 * Flachs und Leinen, Pflanzenfarben, Gewitter, Glühwürmchen. Alle Texte sind eigene Texte.
 * Emoji nur bis Unicode 12. Siehe docs/ABWECHSLUNG.md.
 */
(function (L) {
  'use strict';
  var C = L.content, SE = 'sommer';
  function add(typ, place, list) {
    list.forEach(function (x) { x.place = place; x.season = SE; });
    C[typ] = (C[typ] || []).concat(list);
  }
  function gast(place, mix) {
    var p = C.place(place); p.seasonMix = p.seasonMix || {}; p.seasonMix[SE] = mix;
  }

  /* ================= Hühnerhof ================= */
  add('reim', 'hof', [
    { id: 'hso_hof_1', lvl: 1, words: ['Sand', 'Hand', 'Hahn', 'Land'], odd: 2, rime: 'and' },
    { id: 'hso_hof_2', lvl: 1, words: ['Hut', 'Ei', 'gut', 'Mut'], odd: 1, rime: 'ut' },
    { id: 'hso_hof_3', lvl: 1, words: ['Floh', 'froh', 'Stroh', 'Gans'], odd: 3, rime: 'oh' },
    { id: 'hso_hof_4', lvl: 1, words: ['Kamm', 'Lamm', 'Huhn', 'Damm'], odd: 2, rime: 'amm' },
    { id: 'hso_hof_5', lvl: 1, words: ['Bach', 'Dach', 'wach', 'Hof'], odd: 3, rime: 'ach' },
    { id: 'hso_hof_6', lvl: 2, words: ['Heu', 'neu', 'Stroh', 'treu'], odd: 2, rime: 'eu' },
    { id: 'hso_hof_7', lvl: 2, words: ['Feder', 'Leder', 'jeder', 'Futter'], odd: 3, rime: 'eder' },
    { id: 'hso_hof_8', lvl: 2, words: ['Küken', 'Rücken', 'Brücken', 'Mücken'], odd: 0, rime: 'ücken' },
    { id: 'hso_hof_9', lvl: 2, words: ['Hitze', 'Blitze', 'Witze', 'Sonne'], odd: 3, rime: 'itze' },
    { id: 'hso_hof_10', lvl: 2, words: ['Spatzen', 'kratzen', 'Hühner', 'Tatzen'], odd: 2, rime: 'atzen' },
    { id: 'hso_hof_11', lvl: 3, words: ['Hühnerstall', 'Futtertrog', 'Wasserfall', 'überall'], odd: 1, rime: 'all' },
    { id: 'hso_hof_12', lvl: 3, words: ['Hühnerleiter', 'Heuwagen', 'Kragen', 'Magen'], odd: 0, rime: 'agen' },
    { id: 'hso_hof_13', lvl: 3, words: ['Regenbogen', 'geflogen', 'Hühnerstange', 'gezogen'], odd: 2, rime: 'ogen' },
    { id: 'hso_hof_14', lvl: 3, words: ['Löwenzahn', 'Wetterhahn', 'Kahn', 'Gänseblümchen'], odd: 3, rime: 'ahn' },
    { id: 'hso_hof_15', lvl: 3, words: ['Sommernacht', 'Sternenpracht', 'Abendrot', 'gelacht'], odd: 2, rime: 'acht' }
  ]);
  gast('hof', { bild: 2 });
  add('bild', 'hof', [
    { id: 'hso_hof_16', lvl: 1, s: 'Das Huhn badet im Sand.', opts: ['🐔🏖️', '🦆💧', '🐔🌧️'], ok: 0 },
    { id: 'hso_hof_17', lvl: 1, s: 'Der Hahn sonnt sich.', opts: ['🐓🌙', '🐓☀️', '🐈☀️'], ok: 1 },
    { id: 'hso_hof_18', lvl: 1, s: 'Die Küken trinken Wasser.', opts: ['🐤🍞', '🐟💧', '🐤💧'], ok: 2 },
    { id: 'hso_hof_19', lvl: 2, s: 'Die Henne ruht im Schatten unter dem Baum.', opts: ['🐔🌳', '🐔☀️', '🐄🌳'], ok: 0 },
    { id: 'hso_hof_20', lvl: 2, s: 'Ein Gewitter zieht über den Hof.', opts: ['☀️🏠', '⛈️🏠', '❄️🏠'], ok: 1 },
    { id: 'hso_hof_21', lvl: 2, s: 'Die Bäuerin sammelt die Eier ein.', opts: ['👩‍🌾🌽', '👩‍🌾🍎', '👩‍🌾🥚'], ok: 2 },
    { id: 'hso_hof_22', lvl: 3, s: 'Die Hühner scharren nicht im Stroh. Sie picken Kirschen auf, die vom Baum gefallen sind.', opts: ['🐔🍒', '🐔🌾', '🐦🍒'], ok: 0 },
    { id: 'hso_hof_23', lvl: 3, s: 'Am Abend ist es endlich kühler. Die Hühner gehen in den Stall, und der Mond steht am Himmel.', opts: ['🐔☀️', '🐔🌙', '🦉🌙'], ok: 1 },
    { id: 'hso_hof_24', lvl: 3, s: 'Nach dem Sommerregen glänzt der Hof. Der Hahn schüttelt sein Gefieder, und über der Scheune steht ein Regenbogen.', opts: ['🐓❄️', '🐔🌧️', '🐓🌈'], ok: 2 }
  ]);

  /* ================= Gemüsegarten ================= */
  add('ieei', 'garten', [
    { w: 'Trieb', lvl: 1 }, { w: 'Wein', lvl: 1 }, { w: 'Giebel', lvl: 1 }, { w: 'Lein', lvl: 1 }, { w: 'kriecht', lvl: 1 },
    { w: 'heiter', lvl: 2 }, { w: 'Geiß|blatt', lvl: 2 }, { w: 'Steinobst', lvl: 2 }, { w: 'reifen', lvl: 2 }, { w: 'scheint', lvl: 2 },
    { w: 'Lie|ge|stuhl', lvl: 3 }, { w: 'Sie|ben|schlä|fer', lvl: 3 }, { w: 'Kohl|weiß|ling', lvl: 3 }, { w: 'Wein|berg|schne|cke', lvl: 3 }, { w: 'Gur|ken|schei|be', lvl: 3 }
  ]);
  gast('garten', { rezept: 2 });
  add('rezept', 'garten', [
    { id: 'hso_garten_1', lvl: 1, title: 'Gurkenbrot', text: 'Wir brauchen Brot und Gurke.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'gurke', e: '🥒', label: 'Gurke' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'ei', e: '🥚', label: 'Ei' }],
      need: ['brot', 'gurke'] },
    { id: 'hso_garten_2', lvl: 1, title: 'Erdbeeren mit Sahne', text: 'Wir brauchen Erdbeeren und Sahne.',
      things: [{ id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'erdbeere', e: '🍓', label: 'Erdbeeren' }, { id: 'sahne', e: '🥛', label: 'Sahne' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffel' }, { id: 'kaese', e: '🧀', label: 'Käse' }],
      need: ['erdbeere', 'sahne'] },
    { id: 'hso_garten_3', lvl: 1, title: 'Tomaten mit Salz', text: 'Wir brauchen Tomaten und Salz.',
      things: [{ id: 'honig', e: '🍯', label: 'Honig' }, { id: 'kirsche', e: '🍒', label: 'Kirschen' }, { id: 'tomate', e: '🍅', label: 'Tomaten' }, { id: 'brot', e: '🍞', label: 'Brot' }, { id: 'salz', e: '🧂', label: 'Salz' }],
      need: ['tomate', 'salz'] },
    { id: 'hso_garten_4', lvl: 2, title: 'Rohkostteller', text: 'Wir schneiden Möhren, Gurken und Tomaten klein.',
      things: [{ id: 'moehre', e: '🥕', label: 'Möhren' }, { id: 'erdbeere', e: '🍓', label: 'Erdbeeren' }, { id: 'gurke', e: '🥒', label: 'Gurken' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'tomate', e: '🍅', label: 'Tomaten' }],
      need: ['moehre', 'gurke', 'tomate'] },
    { id: 'hso_garten_5', lvl: 2, title: 'Neue Kartoffeln', text: 'Wir kochen neue Kartoffeln. Dazu gibt es Butter und Petersilie.',
      things: [{ id: 'kirsche', e: '🍒', label: 'Kirschen' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'kraut', e: '🌿', label: 'Petersilie' }, { id: 'honig', e: '🍯', label: 'Honig' }],
      need: ['kartoffel', 'butter', 'kraut'] },
    { id: 'hso_garten_6', lvl: 2, title: 'Sommerobst', text: 'Wir pflücken Kirschen, Erdbeeren und einen Pfirsich.',
      things: [{ id: 'kirsche', e: '🍒', label: 'Kirschen' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffel' }, { id: 'erdbeere', e: '🍓', label: 'Erdbeeren' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'pfirsich', e: '🍑', label: 'Pfirsich' }],
      need: ['kirsche', 'erdbeere', 'pfirsich'] },
    { id: 'hso_garten_7', lvl: 3, title: 'Gurkensalat', text: 'Die Gurke wird in dünne Scheiben geschnitten. Dazu kommen Dill, eine Prise Salz und etwas Sahne. Die Zwiebel lassen wir heute weg.',
      things: [{ id: 'gurke', e: '🥒', label: 'Gurke' }, { id: 'dill', e: '🌿', label: 'Dill' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'sahne', e: '🥛', label: 'Sahne' }],
      need: ['gurke', 'dill', 'salz', 'sahne'] },
    { id: 'hso_garten_8', lvl: 3, title: 'Holunderblütensirup', text: 'Für den Sirup brauchen wir Holunderblüten, Zucker und eine Zitrone. Alles zieht zwei Tage lang in kaltem Wasser.',
      things: [{ id: 'blueten', e: '🌼', label: 'Holunderblüten' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'wasser', e: '💧', label: 'Wasser' }],
      need: ['blueten', 'zucker', 'zitrone', 'wasser'] },
    { id: 'hso_garten_9', lvl: 3, title: 'Gemüsesuppe vom Beet', text: 'Wir waschen Möhren und Kartoffeln aus dem Garten und schneiden sie klein. Dann kocht alles mit einer Zwiebel im Wasser. Den Mais heben wir für ein anderes Mal auf.',
      things: [{ id: 'mais', e: '🌽', label: 'Mais' }, { id: 'moehre', e: '🥕', label: 'Möhren' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }],
      need: ['moehre', 'kartoffel', 'zwiebel'] }
  ]);

  /* ================= Mühle und Backhaus ================= */
  add('anlaut', 'muehle', [
    { w: 'Brause', e: '🥤', lvl: 1 }, { w: 'Bie|nen|stich', e: '🍰', lvl: 1 }, { w: 'Pad|del|boot', e: '🛶', lvl: 1 },
    { w: 'Pfef|fer|minz|tee', e: '🍵', lvl: 1 }, { w: 'Pfau|en|au|ge', e: '🦋', lvl: 1 },
    { s: 'Der Kuchen liegt auf dem _lech.', w: 'Blech', lvl: 2 },
    { s: 'Im _ackhaus duftet es nach Brot.', w: 'Backhaus', lvl: 2 },
    { s: 'Im _ottich steht kühles Wasser.', w: 'Bottich', lvl: 2 },
    { s: 'Wir legen die _icknickdecke ins Gras.', w: 'Picknickdecke', lvl: 2 },
    { s: 'Der _ferdewagen bringt das Korn zur Mühle.', w: 'Pferdewagen', lvl: 2 },
    { s: 'Am heißen Mittag trinkt der Müller kühles _runnenwasser.', w: 'Brunnenwasser', lvl: 3 },
    { s: 'Die Spatzen sind fleißig. Sie picken jede _rotkrume vom Boden auf.', w: 'Brotkrume', lvl: 3 },
    { s: 'Im Juli sind die Johannisbeeren reif. Die Bäckerin backt daraus einen _eerenkuchen.', w: 'Beerenkuchen', lvl: 3 },
    { s: 'Der dunkle _umpernickel wird aus Roggenschrot gebacken. Er braucht viele Stunden im Ofen.', w: 'Pumpernickel', lvl: 3 },
    { s: 'Am Morgen bindet die Bäckerin ihre weiße _äckerschürze um. Dann heizt sie den Ofen an.', w: 'Bäckerschürze', lvl: 3 }
  ]);
  gast('muehle', { praep: 2 });
  add('praep', 'muehle', [
    { id: 'hso_muehle_1', lvl: 1, s: 'Die Maus sitzt im Korb.', obj: { e: '🐭', t: 'Maus' }, ref: { e: '🧺', t: 'Korb' }, ok: 'in', opts: ['in', 'auf', 'neben'] },
    { id: 'hso_muehle_2', lvl: 1, s: 'Der Spatz sitzt auf dem Brot.', obj: { e: '🐦', t: 'Spatz' }, ref: { e: '🍞', t: 'Brot' }, ok: 'auf', opts: ['unter', 'auf', 'neben'] },
    { id: 'hso_muehle_3', lvl: 1, s: 'Die Katze liegt unter dem Baum.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🌳', t: 'Baum' }, ok: 'unter', opts: ['auf', 'hinter', 'unter'] },
    { id: 'hso_muehle_4', lvl: 2, s: 'Eine Biene summt über der Sonnenblume.', obj: { e: '🐝', t: 'Biene' }, ref: { e: '🌻', t: 'Sonnenblume' }, ok: 'über', opts: ['über', 'unter', 'in'] },
    { id: 'hso_muehle_5', lvl: 2, s: 'Die Brezel liegt neben dem Brotlaib.', obj: { e: '🥨', t: 'Brezel' }, ref: { e: '🍞', t: 'Brotlaib' }, ok: 'neben', opts: ['auf', 'neben', 'unter'] },
    { id: 'hso_muehle_6', lvl: 2, s: 'Die Maus versteckt sich hinter der Garbe.', obj: { e: '🐭', t: 'Maus' }, ref: { e: '🌾', t: 'Garbe' }, ok: 'hinter', opts: ['vor', 'auf', 'hinter'] },
    { id: 'hso_muehle_7', lvl: 3, s: 'Das Korn ist gemäht. Zwischen zwei Garben sitzt ein kleiner Hase und ruht sich aus.', obj: { e: '🐇', t: 'Hase' }, ref: { e: '🌾', t: 'Garbe' }, ok: 'zwischen', opts: ['zwischen', 'auf', 'hinter'] },
    { id: 'hso_muehle_8', lvl: 3, s: 'Die Bäckerin stellt den Krug mit kühlem Wasser in den Schatten. Er steht unter der großen Linde.', obj: { e: '🏺', t: 'Krug' }, ref: { e: '🌳', t: 'Linde' }, ok: 'unter', opts: ['über', 'unter', 'neben'] },
    { id: 'hso_muehle_9', lvl: 3, s: 'Die Bäckerin stellt den Brotkorb vor die Tür. Die warmen Laibe sollen in der Sommerluft abkühlen.', obj: { e: '🧺', t: 'Brotkorb' }, ref: { e: '🚪', t: 'Tür' }, ok: 'vor', opts: ['hinter', 'in', 'vor'] }
  ]);

  /* ================= Werkstätten ================= */
  add('genau', 'werkstatt', [
    { id: 'hso_werkstatt_1', lvl: 1, ok: 'Der Wagen hat ein Rad.', no: ['Der Magen hat ein Rad.', 'Der Wagen hat ein Bad.'] },
    { id: 'hso_werkstatt_2', lvl: 1, ok: 'Wir decken das Dach.', no: ['Wir decken das Bach.', 'Wir lecken das Dach.'] },
    { id: 'hso_werkstatt_3', lvl: 1, ok: 'Der Schmied macht Feuer.', no: ['Der Schmied macht Feder.', 'Der Schmied lacht Feuer.'] },
    { id: 'hso_werkstatt_4', lvl: 1, ok: 'Der Seiler dreht ein Seil.', no: ['Der Seiler dreht ein Beil.', 'Der Keiler dreht ein Seil.'] },
    { id: 'hso_werkstatt_5', lvl: 1, ok: 'Die Säge ist scharf.', no: ['Die Sage ist scharf.', 'Die Säge isst scharf.'] },
    { id: 'hso_werkstatt_6', lvl: 2, ok: 'Der Zimmermann baut eine neue Scheune.', no: ['Der Zimmermann haut eine neue Scheune.', 'Der Zimmermann baut eine neue Schaune.'] },
    { id: 'hso_werkstatt_7', lvl: 2, ok: 'Der Wagner flickt das Rad am Heuwagen.', no: ['Der Wagner flickt das Bad am Heuwagen.', 'Der Wagner flickt das Rad am Heumagen.'] },
    { id: 'hso_werkstatt_8', lvl: 2, ok: 'Der Dachdecker legt die Ziegel aufs Dach.', no: ['Der Dachdecker legt die Ziegen aufs Dach.', 'Der Dachdecker legt die Ziegel aufs Bach.'] },
    { id: 'hso_werkstatt_9', lvl: 2, ok: 'Im Sommer ist es in der Schmiede heiß.', no: ['Im Sommer ist es in der Schmiede weiß.', 'Im Sommer ist es in der Schmiede heil.'] },
    { id: 'hso_werkstatt_10', lvl: 2, ok: 'Die Sattlerin näht einen Gurt aus Leder.', no: ['Die Sattlerin näht einen Gurt aus Feder.', 'Die Sattlerin mäht einen Gurt aus Leder.'] },
    { id: 'hso_werkstatt_11', lvl: 3, ok: 'Der Hufschmied beschlägt die Hufe des Pferdes.', no: ['Der Hufschmied beschlägt die Hefe des Pferdes.', 'Der Hufschmied beschlägt die Hupe des Pferdes.'] },
    { id: 'hso_werkstatt_12', lvl: 3, ok: 'Der Zimmermann misst die Balken für den Dachstuhl.', no: ['Der Zimmermann misst die Ballen für den Dachstuhl.', 'Der Zimmermann misst die Balken für den Dachstahl.'] },
    { id: 'hso_werkstatt_13', lvl: 3, ok: 'Die Seilerin dreht aus Hanf ein starkes Seil für den Heuwagen.', no: ['Die Seilerin dreht aus Hand ein starkes Seil für den Heuwagen.', 'Die Seilerin dreht aus Hanf ein starkes Seil für den Heuwaben.'] },
    { id: 'hso_werkstatt_14', lvl: 3, ok: 'Nach dem Gewitter flickt der Dachdecker das nasse Dach.', no: ['Nach dem Gewitter klickt der Dachdecker das nasse Dach.', 'Nach dem Gewitter flickt der Dachdecker das nasse Fach.'] },
    { id: 'hso_werkstatt_15', lvl: 3, ok: 'Der Schreiner hobelt einen Rechen für die Heuwiese.', no: ['Der Schreiner hobelt einen Rachen für die Heuwiese.', 'Der Schreiner hobelt einen Rechen für die Heuriese.'] }
  ]);
  gast('werkstatt', { wortbild: 2 });
  add('wortbild', 'werkstatt', [
    { id: 'hso_werkstatt_16', lvl: 1, w: 'Hammer', opts: ['Hamer', 'Hammer', 'Hanmer'], e: '🔨' },
    { id: 'hso_werkstatt_17', lvl: 1, w: 'Axt', opts: ['Axt', 'Agst', 'Ast'], e: '🪓' },
    { id: 'hso_werkstatt_18', lvl: 1, w: 'Sense', opts: ['Sänse', 'Sence', 'Sense'], e: '🌾' },
    { id: 'hso_werkstatt_19', lvl: 2, w: 'Hufeisen', opts: ['Hufeisen', 'Hufaisen', 'Hufeißen'], e: '🐴' },
    { id: 'hso_werkstatt_20', lvl: 2, w: 'Werkzeug', opts: ['Werkzeuk', 'Werkzeug', 'Werkzoig'], e: '🔧' },
    { id: 'hso_werkstatt_21', lvl: 2, w: 'Heugabel', opts: ['Heugapel', 'Hoigabel', 'Heugabel'] },
    { id: 'hso_werkstatt_22', lvl: 3, w: 'Zimmermann', opts: ['Zimmermann', 'Zimmerman', 'Zimermann'] },
    { id: 'hso_werkstatt_23', lvl: 3, w: 'Heurechen', opts: ['Heurächen', 'Heurechen', 'Hoirechen'] },
    { id: 'hso_werkstatt_24', lvl: 3, w: 'Schmiedefeuer', opts: ['Schmidefeuer', 'Schmiedefeier', 'Schmiedefeuer'], e: '🔥' }
  ]);

  /* ================= Wald und Wiese ================= */
  add('rf', 'wald', [
    { id: 'hso_wald_1', lvl: 1, s: 'Ein Reh lebt im Wald.', r: true },
    { id: 'hso_wald_2', lvl: 1, s: 'Erdbeeren sind blau.', r: false, why: 'Reife Erdbeeren sind rot.' },
    { id: 'hso_wald_3', lvl: 1, s: 'Die Grille zirpt im Gras.', r: true },
    { id: 'hso_wald_4', lvl: 1, s: 'Im Sommer schneit es.', r: false, why: 'Im Sommer ist es warm. Schnee fällt im Winter.' },
    { id: 'hso_wald_5', lvl: 1, s: 'Ein Pilz hat Flügel.', r: false, why: 'Ein Pilz hat einen Hut und einen Stiel.' },
    { id: 'hso_wald_6', lvl: 2, s: 'Im Sommer reifen im Wald die Himbeeren.', r: true },
    { id: 'hso_wald_7', lvl: 2, s: 'Glühwürmchen leuchten in warmen Sommernächten.', r: true },
    { id: 'hso_wald_8', lvl: 2, s: 'Das Eichhörnchen schläft den ganzen Sommer.', r: false, why: 'Im Sommer ist das Eichhörnchen wach und flink.' },
    { id: 'hso_wald_9', lvl: 2, s: 'Der Mohn auf der Wiese blüht rot.', r: true },
    { id: 'hso_wald_10', lvl: 2, s: 'Bienen holen Nektar aus dem Holz.', r: false, why: 'Bienen holen Nektar aus den Blüten.' },
    { id: 'hso_wald_11', lvl: 3, s: 'Um Johanni sind die Nächte lang und die Tage kurz.', r: false, why: 'Um Johanni sind die Tage lang und die Nächte kurz.' },
    { id: 'hso_wald_12', lvl: 3, s: 'Ameisen tragen Dinge, die viel schwerer sind als sie selbst.', r: true },
    { id: 'hso_wald_13', lvl: 3, s: 'Die Brennnessel brennt, wenn man ihre Blätter berührt.', r: true },
    { id: 'hso_wald_14', lvl: 3, s: 'Der Specht klopft mit seinem Schnabel Löcher in die Wolken.', r: false, why: 'Der Specht klopft Löcher in Baumstämme.' },
    { id: 'hso_wald_15', lvl: 3, s: 'Wenn es lange nicht geregnet hat, werden die Wiesen grün und saftig.', r: false, why: 'Ohne Regen werden die Wiesen trocken und gelb.' }
  ]);
  gast('wald', { vers: 2 });
  add('vers', 'wald', [
    { id: 'hso_wald_16', lvl: 1, lines: ['Die Grille singt', 'im hohen Gras.', 'Sie singt so laut,', 'das macht ihr _.'], ok: 'Spaß', no: ['Mut', 'Ruh'] },
    { id: 'hso_wald_17', lvl: 1, lines: ['Ein Pilz, ein Pilz,', 'im Moos so weich,', 'er steht ganz still', 'am kleinen _.'], ok: 'Teich', no: ['See', 'Bach'] },
    { id: 'hso_wald_18', lvl: 1, lines: ['Die Sonne scheint', 'auf Busch und Baum,', 'ich lieg im Gras', 'wie in einem _.'], ok: 'Traum', no: ['Bett', 'Nest'] },
    { id: 'hso_wald_19', lvl: 2, lines: ['Die Heidelbeeren,', 'blau und klein,', 'die sammeln wir', 'ins Körbchen _.'], ok: 'ein', no: ['mit', 'auf'] },
    { id: 'hso_wald_20', lvl: 2, lines: ['Am Abend, wenn', 'die Sonne sinkt,', 'ein Glühwürmchen', 'im Dunkeln _.'], ok: 'blinkt', no: ['leuchtet', 'fliegt'] },
    { id: 'hso_wald_21', lvl: 2, lines: ['Der Kuckuck ruft', 'im grünen Wald.', 'Wir rufen mit,', 'dass es laut _.'], ok: 'schallt', no: ['klingt', 'tönt'] },
    { id: 'hso_wald_22', lvl: 3, lines: ['Im hohen Gras', 'die Heuschreck springt,', 'die Lerche steigt', 'zum Licht und _.'], ok: 'singt', no: ['ruft', 'pfeift'] },
    { id: 'hso_wald_23', lvl: 3, lines: ['Die Sonne brennt', 'auf Feld und Weg,', 'doch kühl im Wald', 'am schmalen _.'], ok: 'Steg', no: ['Bach', 'Pfad'] },
    { id: 'hso_wald_24', lvl: 3, lines: ['Ein Wetter kommt', 'mit Blitz und Knall,', 'der Regen rauscht', 'jetzt _.'], ok: 'überall', no: ['draußen', 'plötzlich'] }
  ]);

  /* ================= Schäferei ================= */
  add('silben', 'schaeferei', [
    { id: 'hso_schaeferei_1', lvl: 1, w: 'Wie|se', e: '🌼' },
    { id: 'hso_schaeferei_2', lvl: 1, w: 'Hit|ze', e: '☀️' },
    { id: 'hso_schaeferei_3', lvl: 1, w: 'Schat|ten', e: '🌳' },
    { id: 'hso_schaeferei_4', lvl: 2, w: 'Schaf|schur', e: '✂️' },
    { id: 'hso_schaeferei_5', lvl: 2, w: 'Was|ser|trog', e: '💧' },
    { id: 'hso_schaeferei_6', lvl: 2, w: 'Hir|ten|lied', e: '🎵' },
    { id: 'hso_schaeferei_7', lvl: 3, w: 'Som|mer|wei|de', e: '🐑', decoy: 'wie' },
    { id: 'hso_schaeferei_8', lvl: 3, w: 'Wan|der|schä|fer', e: '🐑', decoy: 'scha' }
  ]);
  add('blitz', 'schaeferei', [
    { id: 'hso_schaeferei_9', lvl: 1, w: 'Schur', no: ['Schuh', 'Schnur'] },
    { id: 'hso_schaeferei_10', lvl: 1, w: 'Hitze', no: ['Mütze', 'Hilfe'] },
    { id: 'hso_schaeferei_11', lvl: 1, w: 'Bach', no: ['Dach', 'Buch'] },
    { id: 'hso_schaeferei_12', lvl: 2, w: 'Schatten', no: ['Schalten', 'Schaben', 'Matten'] },
    { id: 'hso_schaeferei_13', lvl: 2, w: 'Wasser', no: ['Waffel', 'Messer', 'Masse'] },
    { id: 'hso_schaeferei_14', lvl: 2, w: 'Sommer', no: ['Nummer', 'Sonne', 'Kummer'] },
    { id: 'hso_schaeferei_15', lvl: 3, w: 'Schafschur', no: ['Schafschule', 'Schafschuh', 'Scharfschur'] },
    { id: 'hso_schaeferei_16', lvl: 3, w: 'Sommerweide', no: ['Sommerwiese', 'Sonnenweide', 'Sommerseite'] }
  ]);
  gast('schaeferei', { sortier: 2 });
  add('sortier', 'schaeferei', [
    { id: 'hso_schaeferei_17', lvl: 1, cats: [{ t: 'Schaf', e: '🐑' }, { t: 'Hund', e: '🐕' }],
      words: [{ w: 'Wolle', c: 0 }, { w: 'Lamm', c: 0 }, { w: 'Widder', c: 0 }, { w: 'Welpe', c: 1 }, { w: 'bellen', c: 1 }, { w: 'Leine', c: 1 }] },
    { id: 'hso_schaeferei_18', lvl: 1, cats: [{ t: 'Sommer', e: '☀️' }, { t: 'Winter', e: '❄️' }],
      words: [{ w: 'Hitze', c: 0 }, { w: 'Schur', c: 0 }, { w: 'baden', c: 0 }, { w: 'Schnee', c: 1 }, { w: 'Frost', c: 1 }, { w: 'Eis', c: 1 }] },
    { id: 'hso_schaeferei_19', lvl: 1, cats: [{ t: 'Am Himmel', e: '☁️' }, { t: 'Auf der Weide', e: '🌿' }],
      words: [{ w: 'Sonne', c: 0 }, { w: 'Wolke', c: 0 }, { w: 'Blitz', c: 0 }, { w: 'Schaf', c: 1 }, { w: 'Klee', c: 1 }, { w: 'Zaun', c: 1 }] },
    { id: 'hso_schaeferei_20', lvl: 2, cats: [{ t: 'Schafschur', e: '✂️' }, { t: 'Heuernte', e: '🌾' }],
      words: [{ w: 'Schere', c: 0 }, { w: 'Wolle', c: 0 }, { w: 'Vlies', c: 0 }, { w: 'scheren', c: 0 }, { w: 'Sense', c: 1 }, { w: 'Rechen', c: 1 }, { w: 'Heugabel', c: 1 }, { w: 'mähen', c: 1 }] },
    { id: 'hso_schaeferei_21', lvl: 2, cats: [{ t: 'Das hilft bei Hitze', e: '☀️' }, { t: 'Das hilft bei Regen', e: '🌧️' }],
      words: [{ w: 'Schatten', c: 0 }, { w: 'Wassertrog', c: 0 }, { w: 'Sonnenhut', c: 0 }, { w: 'Fächer', c: 0 }, { w: 'Regenschirm', c: 1 }, { w: 'Regenjacke', c: 1 }, { w: 'Gummistiefel', c: 1 }, { w: 'Kapuze', c: 1 }] },
    { id: 'hso_schaeferei_22', lvl: 2, cats: [{ t: 'Tierkind', e: '🐣' }, { t: 'Tiermutter', e: '🐄' }],
      words: [{ w: 'Lamm', c: 0 }, { w: 'Fohlen', c: 0 }, { w: 'Kalb', c: 0 }, { w: 'Zicklein', c: 0 }, { w: 'Mutterschaf', c: 1 }, { w: 'Stute', c: 1 }, { w: 'Kuh', c: 1 }, { w: 'Ziege', c: 1 }] },
    { id: 'hso_schaeferei_23', lvl: 3, cats: [{ t: 'Schaf', e: '🐑' }, { t: 'Hund', e: '🐕' }, { t: 'Schäfer', e: '👨‍🌾' }],
      words: [{ w: 'blöken', c: 0 }, { w: 'wiederkäuen', c: 0 }, { w: 'Wolle', c: 0 }, { w: 'bellen', c: 1 }, { w: 'Pfoten', c: 1 }, { w: 'Hirtenstab', c: 2 }, { w: 'pfeifen', c: 2 }, { w: 'Hirtentasche', c: 2 }] },
    { id: 'hso_schaeferei_24', lvl: 3, cats: [{ t: 'Früh am Morgen', e: '🌅' }, { t: 'Heiß am Mittag', e: '☀️' }, { t: 'Kühl am Abend', e: '🌙' }],
      words: [{ w: 'Tau', c: 0 }, { w: 'Hahnenschrei', c: 0 }, { w: 'Morgennebel', c: 0 }, { w: 'Mittagshitze', c: 1 }, { w: 'Mittagsschlaf', c: 1 }, { w: 'Sterne', c: 2 }, { w: 'Glühwürmchen', c: 2 }, { w: 'Abendrot', c: 2 }] },
    { id: 'hso_schaeferei_25', lvl: 3, cats: [{ t: 'Aus Wolle', e: '🧶' }, { t: 'Aus Milch', e: '🥛' }, { t: 'Aus Holz', e: '🌳' }],
      words: [{ w: 'Socken', c: 0 }, { w: 'Filz', c: 0 }, { w: 'Pullover', c: 0 }, { w: 'Käse', c: 1 }, { w: 'Butter', c: 1 }, { w: 'Quark', c: 1 }, { w: 'Hirtenstab', c: 2 }, { w: 'Melkschemel', c: 2 }] }
  ]);

  /* ================= Weberei ================= */
  add('puzzle', 'weberei', [
    { id: 'hso_weberei_1', lvl: 1, s: 'Das Leinen ist kühl.', chunks: ['Das', 'Leinen', 'ist', 'kühl.'] },
    { id: 'hso_weberei_2', lvl: 1, s: 'Der Flachs blüht blau.', chunks: ['Der', 'Flachs', 'blüht', 'blau.'] },
    { id: 'hso_weberei_3', lvl: 1, s: 'Die Weberin sitzt im Schatten.', chunks: ['Die', 'Weberin', 'sitzt', 'im Schatten.'] },
    { id: 'hso_weberei_4', lvl: 2, s: 'Aus Flachs spinnt man feines Garn.', chunks: ['Aus Flachs', 'spinnt', 'man', 'feines Garn.'] },
    { id: 'hso_weberei_5', lvl: 2, s: 'Im Sommer bleichen die Tücher in der Sonne.', chunks: ['Im Sommer', 'bleichen', 'die Tücher', 'in der Sonne.'] },
    { id: 'hso_weberei_6', lvl: 2, s: 'Die Weberin färbt die Wolle gelb.', chunks: ['Die Weberin', 'färbt', 'die Wolle', 'gelb.'] },
    { id: 'hso_weberei_7', lvl: 3, s: 'Mit den gelben Blüten der Kamille färbt die Weberin ihr Garn.', chunks: ['Mit den gelben Blüten', 'der Kamille', 'färbt die Weberin', 'ihr Garn.'] },
    { id: 'hso_weberei_8', lvl: 3, s: 'Wenn das Leinentuch fertig ist, legt man es zum Bleichen auf die Wiese.', chunks: ['Wenn das Leinentuch', 'fertig ist,', 'legt man es', 'zum Bleichen', 'auf die Wiese.'] }
  ]);
  add('treppe', 'weberei', [
    { id: 'hso_weberei_9', lvl: 1, steps: ['Das Hemd.', 'Das Hemd ist weiß.', 'Das weiße Hemd ist kühl.'], check: { s: 'Das Hemd ist schwarz.', r: false } },
    { id: 'hso_weberei_10', lvl: 1, steps: ['Der Flachs.', 'Der Flachs blüht.', 'Der Flachs blüht blau.'], check: { s: 'Der Flachs blüht blau.', r: true } },
    { id: 'hso_weberei_11', lvl: 1, steps: ['Die Weberin.', 'Die Weberin webt.', 'Die Weberin webt im Garten.'], check: { s: 'Die Weberin webt im Keller.', r: false } },
    { id: 'hso_weberei_12', lvl: 2, steps: ['Das Tuch.', 'Das Tuch liegt auf der Wiese.', 'Das lange Tuch liegt auf der Wiese.', 'Das lange Tuch liegt auf der warmen Wiese.'], check: { s: 'Das Tuch liegt auf der Wiese.', r: true } },
    { id: 'hso_weberei_13', lvl: 2, steps: ['Die Wolle.', 'Die Wolle hängt zum Trocknen.', 'Die gelbe Wolle hängt zum Trocknen.', 'Die gelbe Wolle hängt draußen zum Trocknen.'], check: { s: 'Die Wolle ist blau.', r: false } },
    { id: 'hso_weberei_14', lvl: 2, steps: ['Das Kleid.', 'Das Kleid ist luftig.', 'Das neue Kleid ist luftig.', 'Das neue Kleid aus Leinen ist luftig.'], check: { s: 'Das Kleid ist aus Leinen.', r: true } },
    { id: 'hso_weberei_15', lvl: 3, steps: ['Die Weberin färbt.', 'Die Weberin färbt die Wolle.', 'Die Weberin färbt die Wolle mit Blüten.', 'Die Weberin färbt die Wolle mit gelben Blüten.', 'Im Sommer färbt die Weberin die Wolle mit gelben Blüten.'], check: { s: 'Die Weberin färbt die Wolle mit Steinen.', r: false } },
    { id: 'hso_weberei_16', lvl: 3, steps: ['Der Flachs wird geerntet.', 'Der reife Flachs wird geerntet.', 'Der reife Flachs wird im Juli geerntet.', 'Der reife Flachs wird im Juli mit den Wurzeln geerntet.'], check: { s: 'Der Flachs wird mit den Wurzeln aus der Erde gezogen.', r: true } }
  ]);
  gast('weberei', { malen: 2 });
  add('malen', 'weberei', [
    { id: 'hso_weberei_17', lvl: 1, steps: [{ s: 'Mal das Tuch blau.', obj: 'tuch', color: 'blau' }] },
    { id: 'hso_weberei_18', lvl: 1, steps: [{ s: 'Mal die Blume gelb.', obj: 'blume', color: 'gelb' }] },
    { id: 'hso_weberei_19', lvl: 1, steps: [{ s: 'Mal die Sonne orange.', obj: 'sonne', color: 'orange' }] },
    { id: 'hso_weberei_20', lvl: 2, steps: [{ s: 'Der Flachs blüht blau. Mal die Blume blau.', obj: 'blume', color: 'blau' }, { s: 'Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }] },
    { id: 'hso_weberei_21', lvl: 2, steps: [{ s: 'Mal das Tuch so rot wie Kirschen.', obj: 'tuch', color: 'rot' }, { s: 'Mal den Vogel braun.', obj: 'vogel', color: 'braun' }] },
    { id: 'hso_weberei_22', lvl: 2, steps: [{ s: 'Mal den Schmetterling gelb wie Butter.', obj: 'schmetterling', color: 'gelb' }, { s: 'Mal die Blume lila wie Lavendel.', obj: 'blume', color: 'lila' }] },
    { id: 'hso_weberei_23', lvl: 3, steps: [{ s: 'Mit Waid färbt die Weberin ihre Wolle blau. Mal das Tuch in dieser Farbe.', obj: 'tuch', color: 'blau' }, { s: 'Mal die Sonne darüber gelb.', obj: 'sonne', color: 'gelb' }] },
    { id: 'hso_weberei_24', lvl: 3, steps: [{ s: 'Aus der Wurzel des Krapps wird ein schönes Rot. Mal das Herz in diesem Rot.', obj: 'herz', color: 'rot' }, { s: 'Mal das Blatt so grün wie frisches Gras.', obj: 'blatt', color: 'gruen' }] },
    { id: 'hso_weberei_25', lvl: 3, steps: [{ s: 'Die Blüten der Färberkamille geben ein leuchtendes Gelb. Mal die Blume gelb.', obj: 'blume', color: 'gelb' }, { s: 'Die Schale der Walnuss färbt braun. Mal den Vogel braun.', obj: 'vogel', color: 'braun' }] }
  ]);

  /* ================= Korbmacherei ================= */
  add('kompo', 'korb', [
    { id: 'hso_korb_1', lvl: 1, parts: ['Beeren', 'korb'], w: 'Bee|ren|korb', e: '🍓' },
    { id: 'hso_korb_2', lvl: 1, parts: ['Stroh', 'hut'], w: 'Stroh|hut', e: '👒' },
    { id: 'hso_korb_3', lvl: 1, parts: ['Kirsch', 'korb'], w: 'Kirsch|korb', e: '🍒' },
    { id: 'hso_korb_4', lvl: 2, parts: ['Picknick', 'korb'], w: 'Pick|nick|korb', e: '🧺' },
    { id: 'hso_korb_5', lvl: 2, parts: ['Weiden', 'hütte'], w: 'Wei|den|hüt|te', e: '🌿' },
    { id: 'hso_korb_6', lvl: 2, parts: ['Bienen', 'korb'], w: 'Bie|nen|korb', e: '🐝' },
    { id: 'hso_korb_7', lvl: 3, parts: ['Strand', 'korb'], w: 'Strand|korb', e: '🏖️', decoy: ['Stand'] },
    { id: 'hso_korb_8', lvl: 3, parts: ['Johannis', 'beer', 'strauch'], w: 'Jo|han|nis|beer|strauch', decoy: ['Bär'] }
  ]);
  add('luecke', 'korb', [
    { id: 'hso_korb_9', lvl: 1, s: 'Im Korb liegen rote _.', ok: 'Kirschen', no: ['Kirchen', 'Kissen'] },
    { id: 'hso_korb_10', lvl: 1, s: 'Der Hut ist aus _.', ok: 'Stroh', no: ['Stern', 'Strom'] },
    { id: 'hso_korb_11', lvl: 1, s: 'Wir sitzen im _.', ok: 'Schatten', no: ['Schachtel', 'Schalter'] },
    { id: 'hso_korb_12', lvl: 2, s: 'Die Korbmacherin sitzt unter der _.', ok: 'Weide', no: ['Wiege', 'Seide'] },
    { id: 'hso_korb_13', lvl: 2, s: 'Wir sammeln Erdbeeren in einem flachen _.', ok: 'Körbchen', no: ['Köpfchen', 'Kärtchen'] },
    { id: 'hso_korb_14', lvl: 2, s: 'Die Kinder bauen aus Weidenruten eine _.', ok: 'Hütte', no: ['Hüte', 'Mütze'] },
    { id: 'hso_korb_15', lvl: 3, s: 'Im Sommer sind die Weiden voller Blätter. Die Korbmacherin schneidet ihre Ruten erst im _.', ok: 'Winter', no: ['Wunder', 'Sommer'] },
    { id: 'hso_korb_16', lvl: 3, s: 'Im August sind die Äpfel bald reif. Auf dem Markt kauft der Bauer neue Körbe für die _.', ok: 'Ernte', no: ['Ente', 'Ecke'] }
  ]);
  gast('korb', { raetsel: 2 });
  add('raetsel', 'korb', [
    { id: 'hso_korb_17', lvl: 1, lines: ['Ich bin aus Stroh.', 'Ich sitze auf dem Kopf.'], opts: [{ t: 'Strohhut', e: '👒' }, { t: 'Korb', e: '🧺' }, { t: 'Schuh', e: '👞' }], ok: 0 },
    { id: 'hso_korb_18', lvl: 1, lines: ['Ich bin rot und klein.', 'Ich hänge am Baum.', 'In mir ist ein Kern.'], opts: [{ t: 'Erdbeere', e: '🍓' }, { t: 'Kirsche', e: '🍒' }, { t: 'Tomate', e: '🍅' }], ok: 1 },
    { id: 'hso_korb_19', lvl: 1, lines: ['Ich habe einen Henkel.', 'In mir trägt man Beeren.'], opts: [{ t: 'Hut', e: '👒' }, { t: 'Ball', e: '⚽' }, { t: 'Korb', e: '🧺' }], ok: 2 },
    { id: 'hso_korb_20', lvl: 2, lines: ['Ich stehe am Bach und habe lange Ruten.', 'Aus mir flicht man Körbe.'], opts: [{ t: 'Weide', e: '🌿' }, { t: 'Tanne', e: '🌲' }, { t: 'Rose', e: '🌹' }], ok: 0 },
    { id: 'hso_korb_21', lvl: 2, lines: ['Ich bin ein Korb zum Sitzen.', 'Ich stehe am Strand.', 'Ich schütze vor dem Wind.'], opts: [{ t: 'Zelt', e: '⛺' }, { t: 'Strandkorb', e: '🏖️' }, { t: 'Boot', e: '⛵' }], ok: 1 },
    { id: 'hso_korb_22', lvl: 2, lines: ['Ich wohne in einem Korb aus Stroh.', 'Ich summe und mache Honig.'], opts: [{ t: 'Schmetterling', e: '🦋' }, { t: 'Marienkäfer', e: '🐞' }, { t: 'Biene', e: '🐝' }], ok: 2 },
    { id: 'hso_korb_23', lvl: 3, lines: ['Ich bin ein kleines Haus aus lebenden Weidenruten.', 'Im Sommer wachsen grüne Blätter aus meinen Wänden.', 'Kinder spielen gern in meinem Schatten.'], opts: [{ t: 'Weidenhütte', e: '🌿' }, { t: 'Holzhaus', e: '🏠' }, { t: 'Zelt', e: '⛺' }], ok: 0 },
    { id: 'hso_korb_24', lvl: 3, lines: ['Man flicht mich aus Weidenruten.', 'Ich habe einen festen Boden und einen Henkel.', 'Beim Picknick trage ich Brot, Käse und Erdbeeren.'], opts: [{ t: 'Rucksack', e: '🎒' }, { t: 'Picknickkorb', e: '🧺' }, { t: 'Kiste', e: '📦' }], ok: 1 },
    { id: 'hso_korb_25', lvl: 3, lines: ['Ich werde aus Halmen geflochten und habe eine breite Krempe.', 'Ich schütze vor der heißen Mittagssonne.', 'Bei der Heuernte trägt mich die Bäuerin.'], opts: [{ t: 'Regenschirm', e: '☂️' }, { t: 'Schal', e: '🧣' }, { t: 'Strohhut', e: '👒' }], ok: 2 }
  ]);

  /* ================= Töpferei ================= */
  add('tu', 'toepferei', [
    { id: 'hso_toepferei_1', lvl: 1, s: 'Tipp auf die kleine Schale.',
      things: [{ id: 'gross', e: 'svg:schale', label: 'Schale', size: 1.3 }, { id: 'klein', e: 'svg:schale', label: 'Schale', size: 0.7 }],
      ans: { tap: 'klein' } },
    { id: 'hso_toepferei_2', lvl: 1, s: 'Leg die Erdbeere in die Schale.',
      things: [{ id: 'erdbeere', e: '🍓', label: 'Erdbeere' }, { id: 'stein', e: 'svg:stein', label: 'Stein' }],
      targets: [{ id: 'schale', e: 'svg:schale', label: 'Schale' }, { id: 'kanne', e: 'svg:kanne', label: 'Kanne' }],
      ans: { drag: 'erdbeere', to: 'schale' } },
    { id: 'hso_toepferei_3', lvl: 1, s: 'Tipp auf die Sonnenblume.',
      things: [{ id: 'rose', e: '🌹', label: 'Rose' }, { id: 'sblume', e: '🌻', label: 'Sonnenblume' }, { id: 'krug', e: 'svg:krug', label: 'Krug' }],
      ans: { tap: 'sblume' } },
    { id: 'hso_toepferei_4', lvl: 2, s: 'Stell die Sonnenblume in den großen Krug.',
      things: [{ id: 'sblume', e: '🌻', label: 'Sonnenblume' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      targets: [{ id: 'gross', e: 'svg:krug', label: 'Krug', size: 1.3 }, { id: 'klein', e: 'svg:krug', label: 'Krug', size: 0.7 }],
      ans: { drag: 'sblume', to: 'gross' } },
    { id: 'hso_toepferei_5', lvl: 2, s: 'Die Wiesenblumen kommen in den Krug. Gieß zuerst Wasser hinein.',
      things: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'sand', e: '🏖️', label: 'Sand' }],
      targets: [{ id: 'krug', e: 'svg:krug', label: 'Krug' }, { id: 'schale', e: 'svg:schale', label: 'Schale' }],
      ans: { drag: 'wasser', to: 'krug' } },
    { id: 'hso_toepferei_6', lvl: 2, s: 'Es ist heiß. Gib dem Hund Wasser.',
      things: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'ton', e: 'svg:ton', label: 'Ton' }],
      targets: [{ id: 'hund', e: '🐕', label: 'Hund' }, { id: 'vogel', e: '🐦', label: 'Vogel' }],
      ans: { drag: 'wasser', to: 'hund' } },
    { id: 'hso_toepferei_7', lvl: 3, s: 'Im Sommer hält ein Krug aus Ton das Wasser kühl. Stell den Krug in den Schatten unter den Baum.',
      things: [{ id: 'krug', e: 'svg:krug', label: 'Krug' }, { id: 'topf', e: 'svg:topf', label: 'Topf' }],
      targets: [{ id: 'baum', e: '🌳', label: 'Baum' }, { id: 'sonne', e: '☀️', label: 'Sonne' }],
      ans: { drag: 'krug', to: 'baum' } },
    { id: 'hso_toepferei_8', lvl: 3, s: 'Die Töpferin hat zwei Krüge gemacht. Der kleine Krug ist für die Milch. Tipp auf den Krug für die Milch.',
      things: [{ id: 'gross', e: 'svg:krug', label: 'Krug', size: 1.3 }, { id: 'kanne', e: 'svg:kanne', label: 'Kanne' }, { id: 'klein', e: 'svg:krug', label: 'Krug', size: 0.7 }],
      ans: { tap: 'klein' } }
  ]);
  add('wer', 'toepferei', [
    { id: 'hso_toepferei_9', lvl: 1, s: 'Das Mädchen hat einen Krug. *Er* ist voll.', opts: [{ t: 'Mädchen', e: '👧' }, { t: 'Krug', e: 'svg:krug' }], ok: 1 },
    { id: 'hso_toepferei_10', lvl: 1, s: 'Die Sonne trocknet den Ton. *Er* wird hart.', opts: [{ t: 'Sonne', e: '☀️' }, { t: 'Ton', e: 'svg:ton' }], ok: 1 },
    { id: 'hso_toepferei_11', lvl: 1, s: 'Der Junge sieht die Schale. *Sie* ist neu.', opts: [{ t: 'Junge', e: '👦' }, { t: 'Schale', e: 'svg:schale' }], ok: 1 },
    { id: 'hso_toepferei_12', lvl: 2, s: 'Die Töpferin trägt den Krug zum Brunnen. Dort füllt *sie* ihn mit Wasser.', opts: [{ t: 'Töpferin', e: '👩' }, { t: 'Krug', e: 'svg:krug' }], ok: 0 },
    { id: 'hso_toepferei_13', lvl: 2, s: 'Das Kind formt eine Schale. *Es* lacht dabei.', opts: [{ t: 'Kind', e: '🧒' }, { t: 'Schale', e: 'svg:schale' }], ok: 0 },
    { id: 'hso_toepferei_14', lvl: 2, s: 'Der Topf steht neben der Tür. *Er* trocknet langsam.', opts: [{ t: 'Topf', e: 'svg:topf' }, { t: 'Tür', e: '🚪' }], ok: 0 },
    { id: 'hso_toepferei_15', lvl: 3, s: 'Das Mädchen hat im Sommer eine Vase getöpfert. Morgen brennt die Töpferin *sie* im großen Ofen.', opts: [{ t: 'Mädchen', e: '👧' }, { t: 'Vase', e: '🏺' }, { t: 'Ofen', e: 'svg:ofen' }], ok: 1 },
    { id: 'hso_toepferei_16', lvl: 3, s: 'Draußen ist es heiß. Der Junge trägt die Kanne zum Beet. *Sie* ist schwer, denn sie ist voll Wasser.', opts: [{ t: 'Junge', e: '👦' }, { t: 'Kanne', e: 'svg:kanne' }, { t: 'Beet', e: '🌱' }], ok: 1 }
  ]);
  gast('toepferei', { legen: 2 });
  add('legen', 'toepferei', [
    { id: 'hso_toepferei_17', lvl: 1, w: 'Vase', e: '🏺' },
    { id: 'hso_toepferei_18', lvl: 1, w: 'Ofen', e: '🔥' },
    { id: 'hso_toepferei_19', lvl: 1, w: 'Ton' },
    { id: 'hso_toepferei_20', lvl: 2, w: 'Schale', e: '🥣' },
    { id: 'hso_toepferei_21', lvl: 2, w: 'Tasse', e: '☕' },
    { id: 'hso_toepferei_22', lvl: 2, w: 'Henkel' },
    { id: 'hso_toepferei_23', lvl: 3, w: 'Blumentopf', e: '🌷', decoy: 'k' },
    { id: 'hso_toepferei_24', lvl: 3, w: 'Wasserkrug', e: '💧', decoy: 'z' },
    { id: 'hso_toepferei_25', lvl: 3, w: 'Töpferscheibe', decoy: 'd' }
  ]);

  /* ================= Imkerei und Kerzen ================= */
  add('wfrage', 'imkerei', [
    { id: 'hso_imkerei_1', lvl: 1, text: 'Die Linde blüht. Die Bienen summen im Baum.', q: 'Was blüht?', a: ['Linde'] },
    { id: 'hso_imkerei_2', lvl: 1, text: 'Es ist heiß. Die Bienen trinken am Bach.', q: 'Wo trinken die Bienen?', a: ['Bach'] },
    { id: 'hso_imkerei_3', lvl: 1, text: 'Die Imkerin holt eine Wabe. Sie ist voll Honig.', q: 'Was holt die Imkerin?', a: ['Wabe'] },
    { id: 'hso_imkerei_4', lvl: 2, text: 'Im Juni schwärmen die Bienen. Ein großer Schwarm hängt an einem Ast. Die Imkerin holt ihn in einen Korb.', q: 'Wo hängt der Schwarm?', a: ['Ast'] },
    { id: 'hso_imkerei_5', lvl: 2, text: 'Am Abend sitzen die Bienen vor dem Flugloch. Sie fächeln mit den Flügeln. So kühlen sie den Stock.', q: 'Womit fächeln die Bienen?', a: ['Flügeln'] },
    { id: 'hso_imkerei_6', lvl: 2, text: 'Die Imkerin schleudert den Honig im Juli. Er läuft golden in einen Eimer.', q: 'Wann schleudert die Imkerin den Honig?', a: ['Juli'] },
    { id: 'hso_imkerei_7', lvl: 3, text: 'Im Sommer blüht der Lindenbaum am Dorfplatz. Seine Blüten duften süß. Die Bienen fliegen den ganzen Tag hin und her. Aus dem Nektar der Linde wird ein heller Honig.', q: 'Wo steht der Lindenbaum?', a: ['Dorfplatz'] },
    { id: 'hso_imkerei_8', lvl: 3, text: 'Der Junge darf der Imkerin helfen. Er trägt einen Schleier vor dem Gesicht und Handschuhe an den Händen. Die Imkerin nimmt eine schwere Wabe heraus. Der Junge hält den Eimer.', q: 'Was hält der Junge?', a: ['Eimer'] }
  ]);
  add('folge', 'imkerei', [
    { id: 'hso_imkerei_9', lvl: 1, steps: ['Die Blüte geht auf.', 'Die Biene holt Nektar.', 'Sie fliegt zum Stock.'] },
    { id: 'hso_imkerei_10', lvl: 1, steps: ['Die Imkerin kommt.', 'Sie öffnet den Kasten.', 'Sie holt eine Wabe.'] },
    { id: 'hso_imkerei_11', lvl: 1, steps: ['Die Wabe ist voll.', 'Die Imkerin schneidet sie auf.', 'Der Honig tropft heraus.'] },
    { id: 'hso_imkerei_12', lvl: 2, steps: ['Im Juni wird es im Stock eng.', 'Die alte Königin fliegt mit vielen Bienen aus.', 'Der Schwarm hängt wie eine Traube am Ast.'] },
    { id: 'hso_imkerei_13', lvl: 2, steps: ['Die Imkerin nimmt die vollen Waben heraus.', 'Sie schleudert den Honig aus den Waben.', 'Dann füllt sie den Honig in Gläser.'] },
    { id: 'hso_imkerei_14', lvl: 2, steps: ['Am Morgen ist die Wiese noch nass.', 'Die Sonne trocknet den Tau.', 'Dann fliegen die Bienen zu den Blüten.'] },
    { id: 'hso_imkerei_15', lvl: 3, steps: ['Zuerst schneidet die Imkerin die Wachsdeckel von den Waben ab.', 'Dann stellt sie die Waben in die Honigschleuder.', 'Die Schleuder dreht sich schnell, und der Honig spritzt an die Wand.', 'Zum Schluss fließt der Honig durch ein Sieb in einen Eimer.'] },
    { id: 'hso_imkerei_16', lvl: 3, steps: ['Im Sommer sammeln die Bienen Nektar und bauen Waben aus Wachs.', 'Nach der Honigernte schmilzt die Imkerin die alten Waben.', 'Das gelbe Wachs gießt sie in eine Form.', 'Im Winter zieht sie daraus Kerzen.'] }
  ]);
  gast('imkerei', { brief: 2 });
  add('brief', 'imkerei', [
    { id: 'hso_imkerei_17', lvl: 1, from: 'Die Imkerin', text: 'Hallo {name}! Die Linde blüht. Komm mit zum Bienenstock. Deine Imkerin',
      qs: [{ q: 'Was blüht?', opts: ['die Linde', 'die Rose', 'der Mohn'], ok: 0 }] },
    { id: 'hso_imkerei_18', lvl: 1, from: 'Die Biene', text: 'Hallo {name}! Ich fliege zum Klee. Dort ist süßer Nektar. Summ, deine Biene',
      qs: [{ q: 'Wohin fliegt die Biene?', opts: ['zum Teich', 'zum Klee', 'zum Stall'], ok: 1 }] },
    { id: 'hso_imkerei_19', lvl: 1, from: 'Der Junge vom Nachbarhof', text: 'Hallo {name}! Heute gibt es Honig. Bring ein Glas mit!',
      qs: [{ q: 'Was soll {name} mitbringen?', opts: ['einen Korb', 'einen Hut', 'ein Glas'], ok: 2 }] },
    { id: 'hso_imkerei_20', lvl: 2, from: 'Die Imkerin', text: 'Hallo {name}! Morgen schleudern wir den Honig. Zieh ein altes Hemd an, denn Honig klebt. Du darfst den ersten Löffel probieren.',
      qs: [{ q: 'Was machen sie morgen?', opts: ['Kerzen ziehen', 'Honig schleudern', 'Heu machen'], ok: 1 },
           { q: 'Warum soll {name} ein altes Hemd anziehen?', opts: ['Honig klebt.', 'Es ist kalt.', 'Das Hemd ist schön.'], ok: 0 }] },
    { id: 'hso_imkerei_21', lvl: 2, from: 'Die Bienenkönigin', text: 'Hallo {name}! Bei uns im Stock ist es sehr voll. Bald fliege ich mit vielen Bienen aus. Dann suchen wir ein neues Zuhause.',
      qs: [{ q: 'Wie ist es im Stock?', opts: ['leer', 'kalt', 'sehr voll'], ok: 2 },
           { q: 'Was sucht die Königin?', opts: ['ein neues Zuhause', 'eine Blume', 'einen Freund'], ok: 0 }] },
    { id: 'hso_imkerei_22', lvl: 2, from: 'Die Hummel', text: 'Hallo {name}! Ich bin dick und pelzig. Ich wohne nicht im Bienenstock. Mein Nest ist in der Erde. Ich fliege auch, wenn es kühl ist.',
      qs: [{ q: 'Wo ist das Nest der Hummel?', opts: ['im Baum', 'in der Erde', 'im Bienenstock'], ok: 1 },
           { q: 'Wie ist die Hummel?', opts: ['dick und pelzig', 'dünn und glatt', 'groß und grün'], ok: 0 }] },
    { id: 'hso_imkerei_23', lvl: 3, from: 'Die Imkerin', text: 'Hallo {name}! Heute war ein heißer Tag. Am Abend saßen viele Bienen vor dem Flugloch und fächelten mit den Flügeln, damit es im Stock kühler wird. Wenn du morgen kommst, bring bitte eine Schale mit Wasser mit. Wir legen ein paar Steine hinein und stellen sie neben die Bienenkästen. So können die Bienen trinken, ohne hineinzufallen. Deine Imkerin',
      qs: [{ q: 'Warum fächeln die Bienen?', opts: ['Damit es im Stock kühler wird.', 'Damit sie schneller fliegen.', 'Weil sie spielen.'], ok: 0 },
           { q: 'Was soll {name} mitbringen?', opts: ['einen Korb', 'eine Schale mit Wasser', 'eine Kerze'], ok: 1 },
           { q: 'Wozu sind die Steine in der Schale?', opts: ['zum Spielen', 'zum Schmücken', 'damit die Bienen nicht hineinfallen'], ok: 2 }] },
    { id: 'hso_imkerei_24', lvl: 3, from: 'Die Biene', text: 'Hallo {name}! Ich bin eine Sammlerin. Jeden Tag fliege ich zu vielen hundert Blüten. Wenn ich eine gute Wiese gefunden habe, tanze ich im Stock. So zeige ich meinen Schwestern, wo das Futter ist.',
      qs: [{ q: 'Was macht die Biene, wenn sie eine gute Wiese gefunden hat?', opts: ['Sie schläft.', 'Sie tanzt im Stock.', 'Sie singt.'], ok: 1 },
           { q: 'Wem zeigt sie den Weg?', opts: ['ihren Schwestern', 'dem Bären', 'der Imkerin'], ok: 0 },
           { q: 'Was ist die Biene?', opts: ['eine Wächterin', 'eine Königin', 'eine Sammlerin'], ok: 2 }] },
    { id: 'hso_imkerei_25', lvl: 3, from: 'Der alte Imker', text: 'Hallo {name}! Im August fahre ich mit meinen Bienenkästen in die Heide. Dort blüht das Heidekraut lila, so weit man schauen kann. Daraus machen die Bienen einen dunklen, kräftigen Honig. Im Herbst bringe ich dir ein Glas mit. Dein alter Imker',
      qs: [{ q: 'Wohin fährt der Imker?', opts: ['an den See', 'in die Heide', 'in die Stadt'], ok: 1 },
           { q: 'Welche Farbe hat das Heidekraut?', opts: ['lila', 'gelb', 'weiß'], ok: 0 },
           { q: 'Wann bekommt {name} ein Glas Honig?', opts: ['im Frühling', 'sofort', 'im Herbst'], ok: 2 }] }
  ]);

  /* ================= Tagesgeheimnis: Rätsel des Tages im Sommer ================= */
  C.tagesfund = C.tagesfund || {};
  C.tagesfund[SE] = [
    { id: 'hso_tag1', lvl: 1, lines: ['Ich bin gelb und rund.', 'Ich drehe mich zur Sonne.'], opts: [{ t: 'Sonnenblume', e: '🌻' }, { t: 'Mond', e: '🌙' }, { t: 'Käse', e: '🧀' }], ok: 0 },
    { id: 'hso_tag2', lvl: 1, lines: ['Ich bin rot und süß.', 'Ich wachse im Beet.'], opts: [{ t: 'Kirsche', e: '🍒' }, { t: 'Erdbeere', e: '🍓' }, { t: 'Apfel', e: '🍎' }], ok: 1 },
    { id: 'hso_tag3', lvl: 1, lines: ['Ich bin trockenes Gras.', 'Kühe fressen mich im Winter.'], opts: [{ t: 'Klee', e: '🍀' }, { t: 'Laub', e: '🍂' }, { t: 'Heu', e: '🌾' }], ok: 2 },
    { id: 'hso_tag4', lvl: 1, lines: ['Ich habe einen roten Kamm.', 'Ich krähe am Morgen.'], opts: [{ t: 'Ente', e: '🦆' }, { t: 'Hahn', e: '🐓' }, { t: 'Katze', e: '🐈' }], ok: 1 },
    { id: 'hso_tag5', lvl: 1, lines: ['Ich bin aus Ton.', 'In mir bleibt Wasser kühl.'], opts: [{ t: 'Krug', e: '🏺' }, { t: 'Korb', e: '🧺' }, { t: 'Hut', e: '👒' }], ok: 0 },
    { id: 'hso_tag6', lvl: 1, lines: ['Ich zirpe im Gras.', 'Ich habe lange Beine.', 'Ich springe weit.'], opts: [{ t: 'Schnecke', e: '🐌' }, { t: 'Igel', e: '🦔' }, { t: 'Grashüpfer', e: '🦗' }], ok: 2 },
    { id: 'hso_tag7', lvl: 1, lines: ['Ich bin ein kleiner Käfer.', 'Ich leuchte in der Nacht.'], opts: [{ t: 'Glühwürmchen', e: '✨' }, { t: 'Mond', e: '🌙' }, { t: 'Kerze', e: '🕯️' }], ok: 0 },
    { id: 'hso_tag8', lvl: 2, lines: ['Ich bin lang und scharf.', 'Mit mir mäht der Bauer das Gras.', 'Danach riecht es nach Heu.'], opts: [{ t: 'Schere', e: '✂️' }, { t: 'Sense', e: '🌾' }, { t: 'Messer', e: '🔪' }], ok: 1 },
    { id: 'hso_tag9', lvl: 2, lines: ['Ich bin ein Baum am Dorfplatz.', 'Meine Blüten duften im Juli süß.', 'Die Bienen lieben mich.'], opts: [{ t: 'Tanne', e: '🌲' }, { t: 'Palme', e: '🌴' }, { t: 'Linde', e: '🌳' }], ok: 2 },
    { id: 'hso_tag10', lvl: 2, lines: ['Ich werde aus Flachs gewebt.', 'Ich bin kühl auf der Haut.', 'Im Sommer trägt man mich gern.'], opts: [{ t: 'Leinen', e: '👕' }, { t: 'Wolle', e: '🧶' }, { t: 'Leder', e: '👞' }], ok: 0 },
    { id: 'hso_tag11', lvl: 2, lines: ['Ich bin ein Fest im Juni.', 'Man feiert mich mit einem großen Feuer.'], opts: [{ t: 'Ostern', e: '🐣' }, { t: 'Johanni', e: '🔥' }, { t: 'Advent', e: '🕯️' }], ok: 1 },
    { id: 'hso_tag12', lvl: 2, lines: ['Ich komme mit Donner und Blitz.', 'Danach riecht die Luft ganz frisch.'], opts: [{ t: 'Nebel', e: '🌫️' }, { t: 'Schnee', e: '❄️' }, { t: 'Gewitter', e: '⛈️' }], ok: 2 },
    { id: 'hso_tag13', lvl: 2, lines: ['Ich baue mein Nest aus Lehm.', 'Es klebt im Stall unter dem Dach.', 'Ich fliege schnell und tief über die Wiese.'], opts: [{ t: 'Schwalbe', e: '🐦' }, { t: 'Eule', e: '🦉' }, { t: 'Ente', e: '🦆' }], ok: 0 },
    { id: 'hso_tag14', lvl: 2, lines: ['Ich bin golden und süß.', 'Die Bienen machen mich aus Nektar.'], opts: [{ t: 'Butter', e: '🧈' }, { t: 'Honig', e: '🍯' }, { t: 'Käse', e: '🧀' }], ok: 1 },
    { id: 'hso_tag15', lvl: 3, lines: ['Ich drehe mich am Bach, weil das Wasser mich antreibt.', 'Durch mich mahlen die Mühlsteine das Korn zu Mehl.', 'Wenn im Sommer wenig Regen fällt, drehe ich mich langsamer.'], opts: [{ t: 'Fahrrad', e: '🚲' }, { t: 'Spinnrad', e: '🧶' }, { t: 'Wasserrad', e: '🌊' }], ok: 2 },
    { id: 'hso_tag16', lvl: 3, lines: ['Ich bin eine runde Scheibe, die sich schnell dreht.', 'Die Töpferin setzt einen Klumpen Ton auf mich.', 'Mit nassen Händen formt sie darauf eine Schale.'], opts: [{ t: 'Töpferscheibe', e: '🏺' }, { t: 'Teller', e: '🍽️' }, { t: 'Uhr', e: '🕰️' }], ok: 0 },
    { id: 'hso_tag17', lvl: 3, lines: ['Im Frühsommer werde ich geschoren.', 'Aus meiner dicken Wolle spinnt man Garn.', 'Ohne mein dickes Vlies ist mir in der Hitze angenehm kühl.'], opts: [{ t: 'Ziege', e: '🐐' }, { t: 'Schaf', e: '🐑' }, { t: 'Pferd', e: '🐎' }], ok: 1 },
    { id: 'hso_tag18', lvl: 3, lines: ['Ich blühe blau zwischen den goldenen Ähren.', 'Wenn der Roggen geerntet wird, mähen die Bauern mich mit.', 'Mein Name verrät, wo ich wachse.'], opts: [{ t: 'Mohnblume', e: '🌺' }, { t: 'Sonnenblume', e: '🌻' }, { t: 'Kornblume', e: '💙' }], ok: 2 },
    { id: 'hso_tag19', lvl: 3, lines: ['Am heißen Abend sitze ich vor dem Flugloch und fächle mit den Flügeln.', 'So kühle ich mein Zuhause.', 'Am Tag sammle ich Nektar auf der Wiese.'], opts: [{ t: 'Biene', e: '🐝' }, { t: 'Schmetterling', e: '🦋' }, { t: 'Marienkäfer', e: '🐞' }], ok: 0 },
    { id: 'hso_tag20', lvl: 3, lines: ['Ich bin lang, dick und aus vielen Fasern gedreht.', 'Der Bauer bindet damit das Heu auf dem Wagen fest.', 'Die Seilerin hat mich aus Hanf gemacht.'], opts: [{ t: 'Faden', e: '🧵' }, { t: 'Kette', e: '⛓️' }, { t: 'Seil', e: '➰' }], ok: 2 },
    { id: 'hso_tag21', lvl: 3, lines: ['Ich werde aus den letzten Ähren gebunden.', 'Nach der Getreideernte schmückt man mich mit bunten Bändern.', 'Beim Erntefest trägt man mich durch das Dorf.'], opts: [{ t: 'Blumenstrauß', e: '💐' }, { t: 'Erntekrone', e: '👑' }, { t: 'Adventskranz', e: '🎄' }], ok: 1 }
  ];
})(window.L = window.L || {});
