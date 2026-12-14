/* Lieschen – Jahreszeiten-Aufgaben für Dorf und Tal: Herbst.
 * Neue Aufgaben der festen Formen, eine Gast-Übungsform je Ort (seasonMix) und
 * die Tagesrätsel des Herbstes (C.tagesfund.herbst). ids beginnen mit „hhe_“.
 * Emoji nur bis Unicode 12. Silbengrenzen mit „|“.
 */
(function (L) {
  'use strict';
  var C = L.content, SE = 'herbst';
  function add(typ, place, list) {
    list.forEach(function (x) { x.place = place; x.season = SE; });
    C[typ] = (C[typ] || []).concat(list);
  }
  function gast(place, mix) {
    var p = C.place(place); p.seasonMix = p.seasonMix || {}; p.seasonMix[SE] = mix;
  }

  /* ---------- Hühnerhof: Reime und Rätsel ---------- */
  add('reim', 'hof', [
    { id: 'hhe_hof_1', lvl: 1, words: ['Hof', 'Laub', 'Staub', 'taub'], odd: 0, rime: 'aub' },
    { id: 'hhe_hof_2', lvl: 1, words: ['Most', 'Mist', 'Rost', 'Frost'], odd: 1, rime: 'ost' },
    { id: 'hhe_hof_3', lvl: 1, words: ['Korn', 'Horn', 'Kern', 'Dorn'], odd: 2, rime: 'orn' },
    { id: 'hhe_hof_4', lvl: 1, words: ['Glut', 'Hut', 'gut', 'Hahn'], odd: 3, rime: 'ut' },
    { id: 'hhe_hof_5', lvl: 1, words: ['Nest', 'Ast', 'Fest', 'Rest'], odd: 1, rime: 'est' },
    { id: 'hhe_hof_6', lvl: 2, words: ['Heu', 'neu', 'Stroh', 'scheu'], odd: 2, rime: 'eu' },
    { id: 'hhe_hof_7', lvl: 2, words: ['Eimer', 'Leiter', 'weiter', 'heiter'], odd: 0, rime: 'eiter' },
    { id: 'hhe_hof_8', lvl: 2, words: ['Feder', 'Leder', 'jeder', 'Faden'], odd: 3, rime: 'eder' },
    { id: 'hhe_hof_9', lvl: 2, words: ['Sturm', 'Storch', 'Turm', 'Wurm'], odd: 1, rime: 'urm' },
    { id: 'hhe_hof_10', lvl: 2, words: ['Kuchen', 'suchen', 'Kirche', 'Buchen'], odd: 2, rime: 'uchen' },
    { id: 'hhe_hof_11', lvl: 3, words: ['Tanz', 'Erntekranz', 'Erntekorb', 'Schwanz'], odd: 2, rime: 'anz' },
    { id: 'hhe_hof_12', lvl: 3, words: ['Laterne', 'Lampe', 'Sterne', 'gerne'], odd: 1, rime: 'erne' },
    { id: 'hhe_hof_13', lvl: 3, words: ['Hühnerstall', 'Widerhall', 'überall', 'Hühnerhof'], odd: 3, rime: 'all' },
    { id: 'hhe_hof_14', lvl: 3, words: ['Gartenzaun', 'Apfelbaum', 'Pflaumenbaum', 'Purzelbaum'], odd: 0, rime: 'aum' },
    { id: 'hhe_hof_15', lvl: 3, words: ['Regentropfen', 'Hafer', 'klopfen', 'Hopfen'], odd: 1, rime: 'opfen' }
  ]);
  gast('hof', { raetsel: 2 });
  add('raetsel', 'hof', [
    { id: 'hhe_hof_16', lvl: 1, lines: ['Ich bin rund.', 'Ich liege im Nest.', 'Die Henne hat mich gelegt.'],
      opts: [{ t: 'Ei', e: '🥚' }, { t: 'Ball', e: '⚽' }, { t: 'Apfel', e: '🍎' }], ok: 0 },
    { id: 'hhe_hof_17', lvl: 1, lines: ['Ich bin gelb.', 'Ich bin ein Korn.', 'Die Hühner picken mich.'],
      opts: [{ t: 'Sonne', e: '☀️' }, { t: 'Mais', e: '🌽' }, { t: 'Blatt', e: '🍂' }], ok: 1 },
    { id: 'hhe_hof_18', lvl: 1, lines: ['Ich bin ein Tier.', 'Ich jage Mäuse.', 'Ich sage: Miau.'],
      opts: [{ t: 'Huhn', e: '🐔' }, { t: 'Hund', e: '🐕' }, { t: 'Katze', e: '🐈' }], ok: 2 },
    { id: 'hhe_hof_19', lvl: 2, lines: ['Im Herbst verliere ich viele Federn.', 'Dann wachsen mir neue, warme Federn.', 'In dieser Zeit lege ich kaum Eier.'],
      opts: [{ t: 'Igel', e: '🦔' }, { t: 'Henne', e: '🐔' }, { t: 'Baum', e: '🌳' }], ok: 1 },
    { id: 'hhe_hof_20', lvl: 2, lines: ['Ich bin aus Holz und Stroh.', 'Die Hühner schlafen in mir.', 'Am Abend schließt die Bäuerin meine Tür.'],
      opts: [{ t: 'Hühnerstall', e: '🏠' }, { t: 'Bienenkorb', e: '🐝' }, { t: 'Brunnen', e: '⛲' }], ok: 0 },
    { id: 'hhe_hof_21', lvl: 2, lines: ['Ich schleiche über das Stoppelfeld.', 'Mein Pelz ist rot.', 'Die Hühner fürchten sich vor mir.'],
      opts: [{ t: 'Hase', e: '🐇' }, { t: 'Fuchs', e: '🦊' }, { t: 'Schaf', e: '🐑' }], ok: 1 },
    { id: 'hhe_hof_22', lvl: 3, lines: ['Wenn ich krähe, wird es bald hell.', 'Ich trage bunte Schwanzfedern und einen roten Kamm.', 'Manchmal sitze ich aus Blech oben auf dem Kirchturm.'],
      opts: [{ t: 'Henne', e: '🐔' }, { t: 'Taube', e: '🕊️' }, { t: 'Hahn', e: '🐓' }], ok: 2 },
    { id: 'hhe_hof_23', lvl: 3, lines: ['Ich bin aus Weidenruten geflochten.', 'Die Bäuerin trägt mich am Arm über den Hof.', 'Am Morgen sammelt sie die frischen Eier in mich hinein.'],
      opts: [{ t: 'Korb', e: '🧺' }, { t: 'Teller', e: '🍽️' }, { t: 'Hut', e: '🎩' }], ok: 0 },
    { id: 'hhe_hof_24', lvl: 3, lines: ['Im Herbst falle ich vom Baum und rolle ins Gras.', 'Die Hühner picken gern an mir, denn ich bin süß.', 'Meistens bin ich rot, gelb oder grün.'],
      opts: [{ t: 'Kastanie', e: '🌰' }, { t: 'Apfel', e: '🍎' }, { t: 'Kürbis', e: '🎃' }], ok: 1 }
  ]);

  /* ---------- Gemüsegarten: ie und ei, Sortieren ---------- */
  add('ieei', 'garten', [
    { lvl: 1, w: 'liegt' },
    { lvl: 1, w: 'riecht' },
    { lvl: 1, w: 'Ei|cheln' },
    { lvl: 1, w: 'Scheit' },
    { lvl: 1, w: 'Ei|sen' },
    { lvl: 2, w: 'Wie|sen|weg' },
    { lvl: 2, w: 'Ap|fel|stiel' },
    { lvl: 2, w: 'Spa|lier' },
    { lvl: 2, w: 'Gar|ten|teich' },
    { lvl: 2, w: 'Wein|trau|be' },
    { lvl: 3, w: 'Kro|kus|zwie|bel' },
    { lvl: 3, w: 'Lieb|lings|baum' },
    { lvl: 3, w: 'Win|ter|quar|tier' },
    { lvl: 3, w: 'Ern|te|zeit' },
    { lvl: 3, w: 'Hei|de|kraut' }
  ]);
  gast('garten', { sortier: 2 });
  add('sortier', 'garten', [
    { id: 'hhe_garten_1', lvl: 1, cats: [{ t: 'Gemüse', e: '🥕' }, { t: 'Obst', e: '🍎' }],
      words: [{ w: 'Möhre', c: 0 }, { w: 'Kürbis', c: 0 }, { w: 'Lauch', c: 0 }, { w: 'Birne', c: 1 }, { w: 'Apfel', c: 1 }, { w: 'Pflaume', c: 1 }] },
    { id: 'hhe_garten_2', lvl: 1, cats: [{ t: 'Tier', e: '🦔' }, { t: 'Pflanze', e: '🌱' }],
      words: [{ w: 'Igel', c: 0 }, { w: 'Maus', c: 0 }, { w: 'Wurm', c: 0 }, { w: 'Kohl', c: 1 }, { w: 'Rübe', c: 1 }, { w: 'Lauch', c: 1 }] },
    { id: 'hhe_garten_3', lvl: 1, cats: [{ t: 'Werkzeug', e: '⛏️' }, { t: 'Gemüse', e: '🥕' }],
      words: [{ w: 'Spaten', c: 0 }, { w: 'Harke', c: 0 }, { w: 'Eimer', c: 0 }, { w: 'Rübe', c: 1 }, { w: 'Kohl', c: 1 }, { w: 'Bohne', c: 1 }] },
    { id: 'hhe_garten_4', lvl: 2, cats: [{ t: 'ernten', e: '🧺' }, { t: 'in die Erde stecken', e: '🌷' }],
      words: [{ w: 'Kürbisse', c: 0 }, { w: 'Kartoffeln', c: 0 }, { w: 'Äpfel', c: 0 }, { w: 'Rotkohl', c: 0 },
        { w: 'Tulpenzwiebeln', c: 1 }, { w: 'Knoblauchzehen', c: 1 }, { w: 'Krokusknollen', c: 1 }, { w: 'Narzissenzwiebeln', c: 1 }] },
    { id: 'hhe_garten_5', lvl: 2, cats: [{ t: 'auf den Kompost', e: '🍂' }, { t: 'in den Korb', e: '🧺' }],
      words: [{ w: 'welkes Laub', c: 0 }, { w: 'Kartoffelschalen', c: 0 }, { w: 'Unkraut', c: 0 }, { w: 'faule Äpfel', c: 0 },
        { w: 'reife Birnen', c: 1 }, { w: 'frische Möhren', c: 1 }, { w: 'rote Äpfel', c: 1 }, { w: 'Walnüsse', c: 1 }] },
    { id: 'hhe_garten_6', lvl: 2, cats: [{ t: 'Kräuter', e: '🌿' }, { t: 'Blumen', e: '🌼' }],
      words: [{ w: 'Petersilie', c: 0 }, { w: 'Schnittlauch', c: 0 }, { w: 'Salbei', c: 0 }, { w: 'Minze', c: 0 },
        { w: 'Astern', c: 1 }, { w: 'Dahlien', c: 1 }, { w: 'Sonnenblumen', c: 1 }, { w: 'Rosen', c: 1 }] },
    { id: 'hhe_garten_7', lvl: 3, cats: [{ t: 'Wurzel', e: '🥕' }, { t: 'Blatt', e: '🥬' }, { t: 'Frucht', e: '🎃' }],
      words: [{ w: 'Möhre', c: 0 }, { w: 'Pastinake', c: 0 }, { w: 'Rote Bete', c: 0 }, { w: 'Spinat', c: 1 }, { w: 'Grünkohl', c: 1 },
        { w: 'Feldsalat', c: 1 }, { w: 'Kürbis', c: 2 }, { w: 'Tomate', c: 2 }] },
    { id: 'hhe_garten_8', lvl: 3, cats: [{ t: 'Frühling', e: '🌷' }, { t: 'Sommer', e: '☀️' }, { t: 'Herbst', e: '🍂' }],
      words: [{ w: 'Erbsen säen', c: 0 }, { w: 'Kartoffeln legen', c: 0 }, { w: 'Erdbeeren pflücken', c: 1 }, { w: 'Kirschen ernten', c: 1 },
        { w: 'Kürbisse ernten', c: 2 }, { w: 'Laub harken', c: 2 }, { w: 'Apfelmus kochen', c: 2 }] },
    { id: 'hhe_garten_9', lvl: 3, cats: [{ t: 'am Baum', e: '🌳' }, { t: 'am Strauch', e: '🌿' }, { t: 'im Beet', e: '🥕' }],
      words: [{ w: 'Apfel', c: 0 }, { w: 'Walnuss', c: 0 }, { w: 'Birne', c: 0 }, { w: 'Haselnuss', c: 1 }, { w: 'Brombeere', c: 1 },
        { w: 'Holunderbeere', c: 1 }, { w: 'Kürbis', c: 2 }, { w: 'Lauch', c: 2 }, { w: 'Sellerie', c: 2 }] }
  ]);

  /* ---------- Mühle und Backhaus: B oder P, Rezepte ---------- */
  add('anlaut', 'muehle', [
    { lvl: 1, w: 'Be|steck', e: '🍴' },
    { lvl: 1, w: 'Boh|ne' },
    { lvl: 1, w: 'Pfund' },
    { lvl: 1, w: 'Bürs|te' },
    { lvl: 1, w: 'Bro|te', e: '🍞' },
    { lvl: 2, w: 'Pell|kar|tof|feln', e: '🥔' },
    { lvl: 2, w: 'Pilz|sup|pe', e: '🍲' },
    { lvl: 2, w: 'But|ter|milch', e: '🥛' },
    { lvl: 2, w: 'Brat|pfan|ne', e: '🍳' },
    { lvl: 2, w: 'Pflau|men|mus' },
    { lvl: 3, s: 'Der Müller mahlt heute _uchweizen. Daraus backen wir dunkle Pfannkuchen.', w: 'Buchweizen' },
    { lvl: 3, s: 'Zum Nachtisch gibt es warmes _irnenkompott mit Zimt.', w: 'Birnenkompott' },
    { lvl: 3, s: 'Am Abend _rasselt das Feuer im Backofen.', w: 'prasselt' },
    { lvl: 3, s: 'Am Mittag machen die Bauern auf dem Feld _rotzeit.', w: 'Brotzeit' },
    { lvl: 3, s: 'Zum Mittag gibt es knusprige _ratkartoffeln mit Quark.', w: 'Bratkartoffeln' }
  ]);
  gast('muehle', { rezept: 2 });
  add('rezept', 'muehle', [
    { id: 'hhe_muehle_1', lvl: 1, title: 'Bratapfel', text: 'Wir brauchen Äpfel, Nüsse und Honig.',
      things: [{ id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'nuss', e: '🥜', label: 'Nüsse' }, { id: 'honig', e: '🍯', label: 'Honig' },
        { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'salz', e: '🧂', label: 'Salz' }], need: ['apfel', 'nuss', 'honig'] },
    { id: 'hhe_muehle_2', lvl: 1, title: 'Kartoffelbrei', text: 'Wir brauchen Kartoffeln, Milch und Salz.',
      things: [{ id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'milch', e: '🥛', label: 'Milch' },
        { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'salz', e: '🧂', label: 'Salz' }], need: ['kartoffel', 'milch', 'salz'] },
    { id: 'hhe_muehle_3', lvl: 1, title: 'Apfelmus', text: 'Wir brauchen Äpfel, Wasser und Zucker.',
      things: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffel' }, { id: 'apfel', e: '🍎', label: 'Äpfel' },
        { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'kaese', e: '🧀', label: 'Käse' }], need: ['apfel', 'wasser', 'zucker'] },
    { id: 'hhe_muehle_4', lvl: 2, title: 'Kürbissuppe', text: 'Wir schneiden den Kürbis klein. Dazu kommen Zwiebeln und Brühe. Zum Schluss rühren wir Sahne hinein.',
      things: [{ id: 'kuerbis', e: '🎃', label: 'Kürbis' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebeln' }, { id: 'bruehe', e: '🍲', label: 'Brühe' },
        { id: 'sahne', e: '🥛', label: 'Sahne' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      need: ['kuerbis', 'zwiebel', 'bruehe', 'sahne'] },
    { id: 'hhe_muehle_5', lvl: 2, title: 'Haferbrei', text: 'Der Müller bringt frische Haferflocken. Wir kochen sie mit Milch. Obendrauf kommen Apfelstücke und Honig.',
      things: [{ id: 'hafer', e: '🌾', label: 'Haferflocken' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' },
        { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'salz', e: '🧂', label: 'Salz' }],
      need: ['hafer', 'milch', 'apfel', 'honig'] },
    { id: 'hhe_muehle_6', lvl: 2, title: 'Erntebrot', text: 'Für das Erntebrot mischen wir Mehl, Wasser und Salz. Dann kneten wir lange.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'wasser', e: '💧', label: 'Wasser' },
        { id: 'kuerbis', e: '🎃', label: 'Kürbis' }, { id: 'salz', e: '🧂', label: 'Salz' }], need: ['mehl', 'wasser', 'salz'] },
    { id: 'hhe_muehle_7', lvl: 3, title: 'Zwiebelkuchen', text: 'Für den Zwiebelkuchen schneiden wir viele Zwiebeln in Ringe. Dann verrühren wir Eier mit Sahne und gießen alles über die Zwiebeln. Der Teig ist schon fertig, und Äpfel kommen nicht hinein.',
      things: [{ id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebeln' }, { id: 'ei', e: '🥚', label: 'Eier' },
        { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'sahne', e: '🥛', label: 'Sahne' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }],
      need: ['zwiebel', 'ei', 'sahne'] },
    { id: 'hhe_muehle_8', lvl: 3, title: 'Stockbrot', text: 'Für das Stockbrot kneten wir Mehl, Wasser und Salz zu einem Teig. Den Teig wickeln wir um einen Stock und halten ihn über das Feuer. Zucker und Honig brauchen wir nicht.',
      things: [{ id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'wasser', e: '💧', label: 'Wasser' },
        { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'kaese', e: '🧀', label: 'Käse' }],
      need: ['mehl', 'wasser', 'salz'] },
    { id: 'hhe_muehle_9', lvl: 3, title: 'Apfelpfannkuchen', text: 'Wir rühren Mehl, Eier und Milch zu einem glatten Teig. In die Pfanne legen wir dünne Apfelscheiben und gießen den Teig darüber. Die Nüsse heben wir für morgen auf.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'nuss', e: '🥜', label: 'Nüsse' }, { id: 'ei', e: '🥚', label: 'Eier' },
        { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'kaese', e: '🧀', label: 'Käse' }],
      need: ['mehl', 'ei', 'milch', 'apfel'] }
  ]);

  /* ---------- Werkstätten: genau lesen, Wörter legen ---------- */
  add('genau', 'werkstatt', [
    { id: 'hhe_werkstatt_1', lvl: 1, ok: 'Die Kiste ist aus Holz.', no: ['Die Küste ist aus Holz.', 'Die Kiste isst aus Holz.'] },
    { id: 'hhe_werkstatt_2', lvl: 1, ok: 'Der Nagel ist spitz.', no: ['Der Nabel ist spitz.', 'Der Hagel ist spitz.'] },
    { id: 'hhe_werkstatt_3', lvl: 1, ok: 'Der Leim ist im Topf.', no: ['Der Reim ist im Topf.', 'Der Leim ist im Kopf.'] },
    { id: 'hhe_werkstatt_4', lvl: 1, ok: 'Das Rad dreht sich.', no: ['Das Bad dreht sich.', 'Das Rad dreht dich.'] },
    { id: 'hhe_werkstatt_5', lvl: 1, ok: 'Wir bauen einen Drachen.', no: ['Wir bauen einen Rachen.', 'Wir hauen einen Drachen.'] },
    { id: 'hhe_werkstatt_6', lvl: 2, ok: 'Der Schmied schlägt auf das Eisen.', no: ['Der Schmied schläft auf das Eisen.', 'Der Schmied schlägt auf das Reisen.'] },
    { id: 'hhe_werkstatt_7', lvl: 2, ok: 'Im Herbst schnitzen wir Rüben.', no: ['Im Herbst schwitzen wir Rüben.', 'Im Herbst schnitzen wir Reben.'] },
    { id: 'hhe_werkstatt_8', lvl: 2, ok: 'Der Drechsler macht eine Schüssel.', no: ['Der Drechsler lacht eine Schüssel.', 'Der Drechsler macht eine Schlüssel.'] },
    { id: 'hhe_werkstatt_9', lvl: 2, ok: 'Die Feile liegt auf der Bank.', no: ['Die Weile liegt auf der Bank.', 'Die Feile liegt auf der Dank.'] },
    { id: 'hhe_werkstatt_10', lvl: 2, ok: 'Die Laterne hat einen Henkel.', no: ['Die Laterne hat einen Senkel.', 'Die Laterne hat einen Enkel.'] },
    { id: 'hhe_werkstatt_11', lvl: 3, ok: 'Der Böttcher baut ein Fass für den Most.', no: ['Der Böttcher baut ein Fass für den Mast.', 'Der Böttcher kaut ein Fass für den Most.'] },
    { id: 'hhe_werkstatt_12', lvl: 3, ok: 'Die Schreinerin leimt die Stuhlbeine zusammen.', no: ['Die Schreinerin reimt die Stuhlbeine zusammen.', 'Die Schreinerin leimt die Stahlbeine zusammen.'] },
    { id: 'hhe_werkstatt_13', lvl: 3, ok: 'Der Hufschmied hämmert das glühende Eisen.', no: ['Der Hufschmied hämmert das blühende Eisen.', 'Der Hufschmied hämmert das glühende Reisen.'] },
    { id: 'hhe_werkstatt_14', lvl: 3, ok: 'Die Kinder basteln Laternen für den Martinstag.', no: ['Die Rinder basteln Laternen für den Martinstag.', 'Die Kinder basteln Laternen für den Martinsteg.'] },
    { id: 'hhe_werkstatt_15', lvl: 3, ok: 'Der Zimmermann setzt den Balken auf den Stall.', no: ['Der Zimmermann petzt den Balken auf den Stall.', 'Der Zimmermann setzt den Balken auf den Stahl.'] }
  ]);
  gast('werkstatt', { legen: 2 });
  add('legen', 'werkstatt', [
    { id: 'hhe_werkstatt_16', lvl: 1, w: 'Na|gel' },
    { id: 'hhe_werkstatt_17', lvl: 1, w: 'Ho|bel' },
    { id: 'hhe_werkstatt_18', lvl: 1, w: 'Sä|ge' },
    { id: 'hhe_werkstatt_19', lvl: 2, w: 'Ham|mer', e: '🔨' },
    { id: 'hhe_werkstatt_20', lvl: 2, w: 'Dra|chen', e: '🪁' },
    { id: 'hhe_werkstatt_21', lvl: 2, w: 'Schrau|be', e: '🔩' },
    { id: 'hhe_werkstatt_22', lvl: 3, w: 'Werk|bank', decoy: 'd' },
    { id: 'hhe_werkstatt_23', lvl: 3, w: 'Huf|ei|sen', decoy: 'w' },
    { id: 'hhe_werkstatt_24', lvl: 3, w: 'Holz|kis|te', e: '📦', decoy: 'ü' }
  ]);

  /* ---------- Wald und Wiese: Stimmt das?, Lagewörter ---------- */
  add('rf', 'wald', [
    { id: 'hhe_wald_1', lvl: 1, s: 'Igel fressen gern Käfer.', r: true },
    { id: 'hhe_wald_2', lvl: 1, s: 'Im Herbst fällt das Laub.', r: true },
    { id: 'hhe_wald_3', lvl: 1, s: 'Eicheln wachsen an Tannen.', r: false, why: 'Eicheln wachsen an Eichen.' },
    { id: 'hhe_wald_4', lvl: 1, s: 'Ein Fuchs hat Federn.', r: false, why: 'Ein Fuchs hat ein rotes Fell.' },
    { id: 'hhe_wald_5', lvl: 1, s: 'Kastanien sind braun.', r: true },
    { id: 'hhe_wald_6', lvl: 2, s: 'Das Eichhörnchen versteckt Nüsse für den Winter.', r: true },
    { id: 'hhe_wald_7', lvl: 2, s: 'Im Herbst werden die Tage länger.', r: false, why: 'Im Herbst werden die Tage kürzer.' },
    { id: 'hhe_wald_8', lvl: 2, s: 'Viele Zugvögel fliegen im Herbst nach Süden.', r: true },
    { id: 'hhe_wald_9', lvl: 2, s: 'Der Igel schläft im Winter unter Laub.', r: true },
    { id: 'hhe_wald_10', lvl: 2, s: 'Alle Pilze im Wald darf man essen.', r: false, why: 'Viele Pilze sind giftig. Pilze sammeln wir nur mit Erwachsenen.' },
    { id: 'hhe_wald_11', lvl: 3, s: 'Die Lärche ist ein Nadelbaum. Trotzdem wirft sie im Herbst ihre Nadeln ab.', r: true },
    { id: 'hhe_wald_12', lvl: 3, s: 'Bucheckern sind die Früchte der Tanne. Sie hängen in langen Zapfen.', r: false, why: 'Bucheckern wachsen an der Buche. Sie stecken in einer stacheligen Hülle.' },
    { id: 'hhe_wald_13', lvl: 3, s: 'Im Herbst sieht man viele Spinnennetze. Am Morgen glitzert der Tau darin.', r: true },
    { id: 'hhe_wald_14', lvl: 3, s: 'Das Eichhörnchen schläft den ganzen Winter fest. Es wacht erst im Frühling auf.', r: false, why: 'Das Eichhörnchen hält keinen Winterschlaf. An milden Tagen sucht es seine Vorräte.' },
    { id: 'hhe_wald_15', lvl: 3, s: 'Im Herbst holt der Baum das Grün aus seinen Blättern zurück. Dann leuchten sie gelb und rot.', r: true }
  ]);
  gast('wald', { praep: 2 });
  add('praep', 'wald', [
    { id: 'hhe_wald_16', lvl: 1, s: 'Kastanien liegen unter dem Baum.', obj: { e: '🌰', t: 'Kastanien' }, ref: { e: '🌳', t: 'Baum' }, ok: 'unter', opts: ['unter', 'auf', 'neben'] },
    { id: 'hhe_wald_17', lvl: 1, s: 'Eulen sitzen auf dem Baum.', obj: { e: '🦉', t: 'Eule' }, ref: { e: '🌳', t: 'Baum' }, ok: 'auf', opts: ['neben', 'auf', 'unter'] },
    { id: 'hhe_wald_18', lvl: 1, s: 'Pilze wachsen neben dem Baum.', obj: { e: '🍄', t: 'Pilze' }, ref: { e: '🌲', t: 'Baum' }, ok: 'neben', opts: ['auf', 'in', 'neben'] },
    { id: 'hhe_wald_19', lvl: 2, s: 'Die Kastanie liegt in einem Korb.', obj: { e: '🌰', t: 'Kastanie' }, ref: { e: '🧺', t: 'Korb' }, ok: 'in', opts: ['in', 'neben', 'unter'] },
    { id: 'hhe_wald_20', lvl: 2, s: 'Der Nebel hängt über dem Wald.', obj: { e: '🌫️', t: 'Nebel' }, ref: { e: '🌲', t: 'Wald' }, ok: 'über', opts: ['unter', 'über', 'neben'] },
    { id: 'hhe_wald_21', lvl: 2, s: 'Die Spinne sitzt zwischen zwei Zweigen.', obj: { e: '🕷️', t: 'Spinne' }, ref: { e: '🌿', t: 'Zweige' }, ok: 'zwischen', opts: ['auf', 'vor', 'zwischen'] },
    { id: 'hhe_wald_22', lvl: 3, s: 'Ein Reh steht still am Waldrand. Direkt vor ihm wächst ein großer Pilz.', obj: { e: '🍄', t: 'Pilz' }, ref: { e: '🦌', t: 'Reh' }, ok: 'vor', opts: ['vor', 'hinter', 'auf'] },
    { id: 'hhe_wald_23', lvl: 3, s: 'Der Igel sucht einen Platz für den Winter. Er kriecht unter den Laubhaufen.', obj: { e: '🦔', t: 'Igel' }, ref: { e: '🍂', t: 'Laubhaufen' }, ok: 'unter', opts: ['über', 'unter', 'neben'] },
    { id: 'hhe_wald_24', lvl: 3, s: 'Ein Fuchs schleicht durch den Wald. Er versteckt sich hinter einer dicken Eiche.', obj: { e: '🦊', t: 'Fuchs' }, ref: { e: '🌳', t: 'Eiche' }, ok: 'hinter', opts: ['vor', 'neben', 'hinter'] }
  ]);

  /* ---------- Schäferei: Silben, Blitzlesen, Briefe ---------- */
  add('silben', 'schaeferei', [
    { id: 'hhe_schaeferei_1', lvl: 1, w: 'Hir|te' },
    { id: 'hhe_schaeferei_2', lvl: 1, w: 'Ha|fer', e: '🌾' },
    { id: 'hhe_schaeferei_3', lvl: 1, w: 'Ne|bel', e: '🌫️' },
    { id: 'hhe_schaeferei_4', lvl: 2, w: 'Stop|pel|feld', e: '🌾' },
    { id: 'hhe_schaeferei_5', lvl: 2, w: 'Woll|so|cken', e: '🧦' },
    { id: 'hhe_schaeferei_6', lvl: 2, w: 'Herbst|wei|de', e: '🍂' },
    { id: 'hhe_schaeferei_7', lvl: 3, w: 'Schaf|woll|de|cke', decoy: 'do' },
    { id: 'hhe_schaeferei_8', lvl: 3, w: 'Win|ter|fell', e: '🐑', decoy: 'fall' }
  ]);
  add('blitz', 'schaeferei', [
    { id: 'hhe_schaeferei_9', lvl: 1, w: 'Fell', no: ['Feld', 'Fall'] },
    { id: 'hhe_schaeferei_10', lvl: 1, w: 'Bock', no: ['Bach', 'Rock'] },
    { id: 'hhe_schaeferei_11', lvl: 1, w: 'Wolle', no: ['Wolke', 'Rolle'] },
    { id: 'hhe_schaeferei_12', lvl: 2, w: 'Schäfer', no: ['Schläfer', 'Schaufel'] },
    { id: 'hhe_schaeferei_13', lvl: 2, w: 'Spindel', no: ['Spinne', 'Spiegel'] },
    { id: 'hhe_schaeferei_14', lvl: 2, w: 'Weide', no: ['Wiese', 'Seide'] },
    { id: 'hhe_schaeferei_15', lvl: 3, w: 'Stoppelfeld', no: ['Stoppelbart', 'Kartoffelfeld'] },
    { id: 'hhe_schaeferei_16', lvl: 3, w: 'Schafherde', no: ['Schafwolle', 'Rinderherde'] }
  ]);
  gast('schaeferei', { brief: 2 });
  add('brief', 'schaeferei', [
    { id: 'hhe_schaeferei_17', lvl: 1, from: 'Der Schäfer', text: 'Hallo {name}! Die Herde ist am Bach. Komm doch vorbei!',
      qs: [{ q: 'Wo ist die Herde?', opts: ['am Bach', 'im Stall', 'im Wald'], ok: 0 }] },
    { id: 'hhe_schaeferei_18', lvl: 1, from: 'Die Schäferin', text: 'Hallo {name}! Heute waschen wir Wolle. Bring bitte eine Schüssel mit.',
      qs: [{ q: 'Was soll {name} mitbringen?', opts: ['einen Korb', 'eine Schüssel', 'einen Ball'], ok: 1 }] },
    { id: 'hhe_schaeferei_19', lvl: 1, from: 'Das Lamm', text: 'Hallo {name}! Ich bin schon groß. Mein Fell ist dick und warm. Bald kommt der Winter.',
      qs: [{ q: 'Wie ist das Fell vom Lamm?', opts: ['dünn und kalt', 'nass und glatt', 'dick und warm'], ok: 2 }] },
    { id: 'hhe_schaeferei_20', lvl: 2, from: 'Die Schäferin', text: 'Hallo {name}! Am Samstag holen wir die Herde ins Tal. Der Hund hilft uns dabei. Bring warme Schuhe mit!',
      qs: [{ q: 'Wohin holen sie die Herde?', opts: ['auf den Berg', 'ins Tal', 'an den See'], ok: 1 },
        { q: 'Wer hilft dabei?', opts: ['der Hund', 'die Katze', 'der Hahn'], ok: 0 }] },
    { id: 'hhe_schaeferei_21', lvl: 2, from: 'Der Schäfer', text: 'Hallo {name}! Ich sitze heute am Spinnrad. Aus der Wolle wird ein langer Faden. Daraus stricke ich Socken für den Winter.',
      qs: [{ q: 'Wo sitzt der Schäfer?', opts: ['am Webstuhl', 'am Ofen', 'am Spinnrad'], ok: 2 },
        { q: 'Was strickt er aus dem Faden?', opts: ['Socken', 'einen Hut', 'einen Korb'], ok: 0 }] },
    { id: 'hhe_schaeferei_22', lvl: 2, from: 'Die Kinder vom Hof', text: 'Hallo {name}! Wir sammeln Wolle am Zaun. Die Schafe lassen sie dort hängen. Wir filzen daraus kleine Kugeln. Hast du Lust?',
      qs: [{ q: 'Wo hängt die Wolle?', opts: ['am Baum', 'am Zaun', 'am Tor'], ok: 1 },
        { q: 'Was filzen die Kinder?', opts: ['kleine Kugeln', 'einen Pulli', 'eine Mütze'], ok: 0 }] },
    { id: 'hhe_schaeferei_23', lvl: 3, from: 'Die Schäferin', text: 'Hallo {name}! Im Herbst sind die Felder abgeerntet. Dann dürfen meine Schafe auf die Stoppelfelder. Sie fressen die übrigen Halme und das Unkraut. Dabei düngen sie den Boden mit ihrem Mist. So freuen sich der Bauer und die Schafe. Komm uns besuchen! Deine Schäferin',
      qs: [{ q: 'Wohin dürfen die Schafe im Herbst?', opts: ['auf die Stoppelfelder', 'in den Wald', 'in die Stadt'], ok: 0 },
        { q: 'Was fressen die Schafe dort?', opts: ['Äpfel und Nüsse', 'übrige Halme und Unkraut', 'Heu aus der Scheune'], ok: 1 },
        { q: 'Warum freut sich der Bauer?', opts: ['Die Schafe pflügen das Feld.', 'Die Schafe singen ihm etwas vor.', 'Die Schafe düngen den Boden.'], ok: 2 }] },
    { id: 'hhe_schaeferei_24', lvl: 3, from: 'Der Schäfer', text: 'Hallo {name}! Jetzt im Herbst kommt der Schafbock zur Herde. Im Frühling werden dann die Lämmer geboren. Bis dahin brauchen die Mutterschafe gutes Futter. Darum hole ich heute frisches Heu vom Heuboden. Hilfst du mir tragen?',
      qs: [{ q: 'Wann werden die Lämmer geboren?', opts: ['im Herbst', 'im Frühling', 'im Winter'], ok: 1 },
        { q: 'Was holt der Schäfer vom Heuboden?', opts: ['Heu', 'Stroh', 'Wolle'], ok: 0 }] },
    { id: 'hhe_schaeferei_25', lvl: 3, from: 'Der Hirtenhund', text: 'Wuff, {name}! Ich bin der Hirtenhund. Wenn der Nebel über der Weide liegt, passe ich besonders gut auf. Ich laufe um die Herde herum und halte sie zusammen. Kein Schaf soll sich verlaufen. Am Abend bekomme ich eine große Schüssel Futter und schlafe im warmen Stroh.',
      qs: [{ q: 'Was liegt über der Weide?', opts: ['Schnee', 'Nebel', 'Laub'], ok: 1 },
        { q: 'Was macht der Hund mit der Herde?', opts: ['Er hält sie zusammen.', 'Er jagt sie fort.', 'Er schert sie.'], ok: 0 },
        { q: 'Wo schläft der Hund?', opts: ['im Bett', 'auf der Wiese', 'im Stroh'], ok: 2 }] }
  ]);

  /* ---------- Weberei: Satzpuzzle, Satztreppe, Wortbilder ---------- */
  add('puzzle', 'weberei', [
    { id: 'hhe_weberei_1', lvl: 1, s: 'Die Wolle ist braun.' },
    { id: 'hhe_weberei_2', lvl: 1, s: 'Wir färben die Wolle gelb.' },
    { id: 'hhe_weberei_3', lvl: 1, s: 'Der Faden ist rot.' },
    { id: 'hhe_weberei_4', lvl: 2, s: 'Im Herbst sammeln wir Blätter zum Färben.', chunks: ['Im Herbst', 'sammeln', 'wir', 'Blätter', 'zum Färben.'] },
    { id: 'hhe_weberei_5', lvl: 2, s: 'Die Weberin webt einen warmen Schal.', chunks: ['Die Weberin', 'webt', 'einen', 'warmen', 'Schal.'] },
    { id: 'hhe_weberei_6', lvl: 2, s: 'Am Abend brennt die Lampe am Webstuhl.', chunks: ['Am Abend', 'brennt', 'die Lampe', 'am Webstuhl.'] },
    { id: 'hhe_weberei_7', lvl: 3, s: 'Mit grünen Walnussschalen färbt die Weberin die Wolle dunkelbraun.',
      chunks: ['Mit grünen Walnussschalen', 'färbt', 'die Weberin', 'die Wolle', 'dunkelbraun.'] },
    { id: 'hhe_weberei_8', lvl: 3, s: 'Für den langen Winter webt sie dicke Decken aus Schafwolle.',
      chunks: ['Für den langen Winter', 'webt sie', 'dicke Decken', 'aus Schafwolle.'] }
  ]);
  add('treppe', 'weberei', [
    { id: 'hhe_weberei_9', lvl: 1, steps: ['Der Schal.', 'Der Schal ist warm.', 'Der warme Schal ist rot.'], check: { s: 'Der Schal ist kalt.', r: false } },
    { id: 'hhe_weberei_10', lvl: 1, steps: ['Die Decke.', 'Die Decke ist dick.', 'Die dicke Decke ist bunt.'], check: { s: 'Die Decke ist bunt.', r: true } },
    { id: 'hhe_weberei_11', lvl: 1, steps: ['Das Garn.', 'Das Garn ist gelb.', 'Das gelbe Garn liegt im Korb.'], check: { s: 'Das Garn liegt im Korb.', r: true } },
    { id: 'hhe_weberei_12', lvl: 2, steps: ['Die Weberin.', 'Die Weberin färbt.', 'Die Weberin färbt die Wolle.', 'Die Weberin färbt die Wolle mit Zwiebelschalen.'],
      check: { s: 'Die Weberin färbt die Wolle mit Kirschen.', r: false } },
    { id: 'hhe_weberei_13', lvl: 2, steps: ['Der Webstuhl.', 'Der Webstuhl klappert.', 'Der Webstuhl klappert leise.', 'Am Abend klappert der Webstuhl leise.'],
      check: { s: 'Der Webstuhl klappert am Morgen.', r: false } },
    { id: 'hhe_weberei_14', lvl: 2, steps: ['Die Mütze.', 'Die Mütze ist warm.', 'Die warme Mütze ist aus Wolle.', 'Die warme Mütze ist aus brauner Wolle.'],
      check: { s: 'Die Mütze ist aus Wolle.', r: true } },
    { id: 'hhe_weberei_15', lvl: 3, steps: ['Das Tuch.', 'Das Tuch ist gewebt.', 'Das Tuch ist aus Leinen gewebt.', 'Das feine Tuch ist aus Leinen gewebt.', 'Das feine Tuch für den Erntedanktisch ist aus Leinen gewebt.'],
      check: { s: 'Das Tuch für den Erntedanktisch ist aus Seide.', r: false } },
    { id: 'hhe_weberei_16', lvl: 3, steps: ['Die Fäden.', 'Die bunten Fäden.', 'Die bunten Fäden hängen zum Trocknen.', 'Die bunten Fäden hängen zum Trocknen im Herbstwind.'],
      check: { s: 'Die Fäden trocknen im Wind.', r: true } }
  ]);
  gast('weberei', { wortbild: 2 });
  add('wortbild', 'weberei', [
    { id: 'hhe_weberei_17', lvl: 1, w: 'Garn', opts: ['Garn', 'Gahrn', 'Karn'] },
    { id: 'hhe_weberei_18', lvl: 1, w: 'Faden', opts: ['Fahden', 'Faden', 'Vaden'] },
    { id: 'hhe_weberei_19', lvl: 1, w: 'Wolle', opts: ['Wole', 'Wohle', 'Wolle'] },
    { id: 'hhe_weberei_20', lvl: 2, w: 'Schal', opts: ['Schal', 'Schahl', 'Shal'], e: '🧣' },
    { id: 'hhe_weberei_21', lvl: 2, w: 'Spinnrad', opts: ['Spinrad', 'Spinnrad', 'Spinnrat'] },
    { id: 'hhe_weberei_22', lvl: 2, w: 'Socken', opts: ['Sokken', 'Soken', 'Socken'], e: '🧦' },
    { id: 'hhe_weberei_23', lvl: 3, w: 'Walnussschale', opts: ['Walnussschale', 'Walnusschale', 'Wallnussschale'] },
    { id: 'hhe_weberei_24', lvl: 3, w: 'Zwiebelschale', opts: ['Zwibelschale', 'Zwiebelschale', 'Zwiebelschahle'] },
    { id: 'hhe_weberei_25', lvl: 3, w: 'Webstuhl', opts: ['Webstul', 'Wehbstuhl', 'Webstuhl'] }
  ]);

  /* ---------- Korbmacherei: Wortteile, Lücken, Verse ---------- */
  add('kompo', 'korb', [
    { id: 'hhe_korb_1', lvl: 1, parts: ['Pilz', 'korb'], w: 'Pilz|korb', e: '🍄' },
    { id: 'hhe_korb_2', lvl: 1, parts: ['Apfel', 'korb'], w: 'Ap|fel|korb', e: '🍎' },
    { id: 'hhe_korb_3', lvl: 1, parts: ['Bast', 'korb'], w: 'Bast|korb', e: '🧺' },
    { id: 'hhe_korb_4', lvl: 2, parts: ['Ernte', 'korb'], w: 'Ern|te|korb', e: '🧺' },
    { id: 'hhe_korb_5', lvl: 2, parts: ['Kartoffel', 'korb'], w: 'Kar|tof|fel|korb', e: '🥔' },
    { id: 'hhe_korb_6', lvl: 2, parts: ['Weiden', 'rute'], w: 'Wei|den|ru|te', e: '🌿' },
    { id: 'hhe_korb_7', lvl: 3, parts: ['Weiden', 'zaun'], w: 'Wei|den|zaun', decoy: ['Weizen'] },
    { id: 'hhe_korb_8', lvl: 3, parts: ['Feuerholz', 'korb'], w: 'Feu|er|holz|korb', decoy: ['Feder'] }
  ]);
  add('luecke', 'korb', [
    { id: 'hhe_korb_9', lvl: 1, s: 'Im Korb liegen rote _.', ok: 'Äpfel', no: ['Ärmel', 'Ampeln'] },
    { id: 'hhe_korb_10', lvl: 1, s: 'Der Korb ist aus _.', ok: 'Weide', no: ['Weite', 'Seide'] },
    { id: 'hhe_korb_11', lvl: 1, s: 'Wir sammeln _ im Wald.', ok: 'Pilze', no: ['Pelze', 'Blitze'] },
    { id: 'hhe_korb_12', lvl: 2, s: 'Wenn das Laub fällt, schneidet die Korbmacherin _.', ok: 'Weiden', no: ['Wellen', 'Weichen'] },
    { id: 'hhe_korb_13', lvl: 2, s: 'Die Ruten trocknen in der _.', ok: 'Scheune', no: ['Schaufel', 'Schnecke'] },
    { id: 'hhe_korb_14', lvl: 2, s: 'Die Kastanien kommen in eine flache _.', ok: 'Schale', no: ['Schote', 'Schule'] },
    { id: 'hhe_korb_15', lvl: 3, s: 'Zum Erntedankfest stehen Körbe voller Früchte vor dem _.', ok: 'Altar', no: ['Alter', 'Abend'] },
    { id: 'hhe_korb_16', lvl: 3, s: 'Bevor die Korbmacherin flicht, legt sie die trockenen Ruten ins Wasser. So werden sie wieder _.', ok: 'biegsam', no: ['bissig', 'langsam'] }
  ]);
  gast('korb', { vers: 2 });
  add('vers', 'korb', [
    { id: 'hhe_korb_17', lvl: 1, lines: ['Der Wind weht,', 'das Blatt _.'], ok: 'dreht', no: ['fällt', 'fliegt'] },
    { id: 'hhe_korb_18', lvl: 1, lines: ['Im Korb, im Korb,', 'da liegt ein Apfel rot,', 'dazu ein Stück _.'], ok: 'Brot', no: ['Käse', 'Kuchen'] },
    { id: 'hhe_korb_19', lvl: 1, lines: ['Die Nuss ist braun,', 'sie liegt am _.'], ok: 'Zaun', no: ['Tor', 'Weg'] },
    { id: 'hhe_korb_20', lvl: 2, lines: ['Ein Körbchen, so rund,', 'ein Körbchen, so fein,', 'da lege ich Äpfel', 'und Birnen _.'], ok: 'hinein', no: ['dazu', 'darauf'] },
    { id: 'hhe_korb_21', lvl: 2, lines: ['Die Ruten, lang und fein,', 'die weichen wir im Wasser _.'], ok: 'ein', no: ['aus', 'ab'] },
    { id: 'hhe_korb_22', lvl: 2, lines: ['Kastanien, braun und blank,', 'die liegen auf der _.'], ok: 'Bank', no: ['Wiese', 'Straße'] },
    { id: 'hhe_korb_23', lvl: 3, lines: ['Wenn draußen kalt die Herbstluft weht,', 'flicht die Korbmacherin früh und spät.', 'Sie flicht und flicht mit flinker Hand', 'den schönsten Korb im ganzen _.'], ok: 'Land', no: ['Dorf', 'Tal'] },
    { id: 'hhe_korb_24', lvl: 3, lines: ['Ein Korb voll Birnen, gelb und schwer,', 'ein Korb voll Äpfel, noch viel mehr.', 'Und für den Winter, gut versteckt,', 'ein Korb mit Nüssen, _.'], ok: 'zugedeckt', no: ['aufgemacht', 'umgekippt'] },
    { id: 'hhe_korb_25', lvl: 3, lines: ['Die Weide schläft am stillen Bach,', 'der Wind fährt durch ihr Blätterdach.', 'Sie wiegt die Zweige, Saum um Saum,', 'und wiegt sich leise wie im _.'], ok: 'Traum', no: ['Schlaf', 'Wind'] }
  ]);

  /* ---------- Töpferei: Lesen und tun, Wer ist gemeint?, Malen ---------- */
  add('tu', 'toepferei', [
    { id: 'hhe_toepferei_1', lvl: 1, s: 'Tipp auf die Kanne.',
      things: [{ id: 'krug', e: 'svg:krug', label: 'Krug' }, { id: 'kanne', e: 'svg:kanne', label: 'Kanne' }, { id: 'apfel', e: '🍎', label: 'Apfel' }], ans: { tap: 'kanne' } },
    { id: 'hhe_toepferei_2', lvl: 1, s: 'Tipp auf den Kürbis.',
      things: [{ id: 'topf', e: 'svg:topf', label: 'Topf' }, { id: 'kastanie', e: '🌰', label: 'Kastanie' }, { id: 'kuerbis', e: '🎃', label: 'Kürbis' }], ans: { tap: 'kuerbis' } },
    { id: 'hhe_toepferei_3', lvl: 1, s: 'Tipp auf die Schale.',
      things: [{ id: 'schale', e: 'svg:schale', label: 'Schale' }, { id: 'ofen', e: 'svg:ofen', label: 'Ofen' }, { id: 'blatt', e: '🍂', label: 'Blatt' }], ans: { tap: 'schale' } },
    { id: 'hhe_toepferei_4', lvl: 2, s: 'Die Töpferin braucht Ton. Gib ihr den Ton.',
      things: [{ id: 'stein', e: 'svg:stein', label: 'Stein' }, { id: 'ton', e: 'svg:ton', label: 'Ton' }],
      targets: [{ id: 'toepferin', e: '👩', label: 'Töpferin' }, { id: 'korb', e: '🧺', label: 'Korb' }], ans: { drag: 'ton', to: 'toepferin' } },
    { id: 'hhe_toepferei_5', lvl: 2, s: 'Sammle die Kastanien im Topf, nicht in der Kanne.',
      things: [{ id: 'kastanie', e: '🌰', label: 'Kastanien' }, { id: 'blatt', e: '🍂', label: 'Blatt' }],
      targets: [{ id: 'kanne', e: 'svg:kanne', label: 'Kanne' }, { id: 'topf', e: 'svg:topf', label: 'Topf' }], ans: { drag: 'kastanie', to: 'topf' } },
    { id: 'hhe_toepferei_6', lvl: 2, s: 'Es wird kalt. Leg Holz in den Ofen.',
      things: [{ id: 'holz', e: 'svg:holz', label: 'Holz' }, { id: 'ton', e: 'svg:ton', label: 'Ton' }],
      targets: [{ id: 'ofen', e: 'svg:ofen', label: 'Ofen' }, { id: 'schale', e: 'svg:schale', label: 'Schale' }], ans: { drag: 'holz', to: 'ofen' } },
    { id: 'hhe_toepferei_7', lvl: 3, s: 'Zum Erntedank stellt die Töpferin Früchte auf den Tisch. Leg die Birne in die Schale, nicht in den Krug.',
      things: [{ id: 'kerze', e: '🕯️', label: 'Kerze' }, { id: 'birne', e: '🍐', label: 'Birne' }],
      targets: [{ id: 'krug', e: 'svg:krug', label: 'Krug' }, { id: 'schale', e: 'svg:schale', label: 'Schale' }], ans: { drag: 'birne', to: 'schale' } },
    { id: 'hhe_toepferei_8', lvl: 3, s: 'Im Herbst wird es früh dunkel. Die Töpferin braucht Licht an der Scheibe. Bring ihr die Kerze.',
      things: [{ id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'kerze', e: '🕯️', label: 'Kerze' }],
      targets: [{ id: 'ofen', e: 'svg:ofen', label: 'Ofen' }, { id: 'toepferin', e: '👩', label: 'Töpferin' }], ans: { drag: 'kerze', to: 'toepferin' } }
  ]);
  add('wer', 'toepferei', [
    { id: 'hhe_toepferei_9', lvl: 1, s: 'Der Junge hat eine Kastanie. *Sie* ist glatt.', opts: [{ t: 'Junge', e: '👦' }, { t: 'Kastanie', e: '🌰' }], ok: 1 },
    { id: 'hhe_toepferei_10', lvl: 1, s: 'Die Kanne steht am Ofen. *Sie* ist voll.', opts: [{ t: 'Kanne', e: 'svg:kanne' }, { t: 'Ofen', e: 'svg:ofen' }], ok: 0 },
    { id: 'hhe_toepferei_11', lvl: 1, s: 'Das Mädchen holt Ton. *Er* ist nass.', opts: [{ t: 'Mädchen', e: '👧' }, { t: 'Ton', e: 'svg:ton' }], ok: 1 },
    { id: 'hhe_toepferei_12', lvl: 2, s: 'Der Junge bemalt eine Schale. *Sie* bekommt ein Muster aus Blättern.', opts: [{ t: 'Junge', e: '👦' }, { t: 'Schale', e: 'svg:schale' }], ok: 1 },
    { id: 'hhe_toepferei_13', lvl: 2, s: 'Die Töpferin schenkt dem Jungen einen Becher. *Er* freut sich sehr.', opts: [{ t: 'Töpferin', e: '👩' }, { t: 'Junge', e: '👦' }, { t: 'Becher', e: '☕' }], ok: 1 },
    { id: 'hhe_toepferei_14', lvl: 2, s: 'Die Kinder stellen den Krug ans Fenster. *Er* glänzt in der Herbstsonne.', opts: [{ t: 'Kinder', e: '🧒' }, { t: 'Krug', e: 'svg:krug' }], ok: 1 },
    { id: 'hhe_toepferei_15', lvl: 3, s: 'Die Töpferin und das Mädchen formen kleine Laternen aus Ton. Am Martinstag stellen *sie* Kerzen hinein.',
      opts: [{ t: 'Töpferin und Mädchen', e: '👩👧' }, { t: 'Laternen', e: '🏮' }], ok: 0 },
    { id: 'hhe_toepferei_16', lvl: 3, s: 'Der Ofen brennt die ganze Nacht. Am Morgen öffnet die Töpferin die Tür. *Er* ist noch warm.',
      opts: [{ t: 'Töpferin', e: '👩' }, { t: 'Ofen', e: 'svg:ofen' }, { t: 'Tür', e: '🚪' }], ok: 1 }
  ]);
  gast('toepferei', { malen: 2 });
  add('malen', 'toepferei', [
    { id: 'hhe_toepferei_17', lvl: 1, steps: [{ s: 'Mal das Blatt orange.', obj: 'blatt', color: 'orange' }] },
    { id: 'hhe_toepferei_18', lvl: 1, steps: [{ s: 'Mal den Pilz braun.', obj: 'pilz', color: 'braun' }] },
    { id: 'hhe_toepferei_19', lvl: 1, steps: [{ s: 'Mal die Birne gelb.', obj: 'birne', color: 'gelb' }] },
    { id: 'hhe_toepferei_20', lvl: 2, steps: [{ s: 'Die Töpferin malt einen Apfel. Mal ihn rot.', obj: 'apfel', color: 'rot' },
      { s: 'Mal das Blatt daneben grün.', obj: 'blatt', color: 'gruen' }] },
    { id: 'hhe_toepferei_21', lvl: 2, steps: [{ s: 'Am Abend geht der Mond auf. Mal ihn gelb.', obj: 'mond', color: 'gelb' },
      { s: 'Die Kerze brennt im Fenster. Mal sie orange.', obj: 'kerze', color: 'orange' }] },
    { id: 'hhe_toepferei_22', lvl: 2, steps: [{ s: 'Im Herbst wird das Laub braun. Mal das Blatt braun.', obj: 'blatt', color: 'braun' },
      { s: 'Die Blume ist eine Aster. Mal sie lila.', obj: 'blume', color: 'lila' }] },
    { id: 'hhe_toepferei_23', lvl: 3, steps: [
      { s: 'Die Töpferin formt ein Herz aus Ton für den Erntedanktisch. Es soll so rot sein wie eine Hagebutte. Mal das Herz.', obj: 'herz', color: 'rot' },
      { s: 'Daneben liegt ein Apfel, so gelb wie Honig. Mal den Apfel.', obj: 'apfel', color: 'gelb' },
      { s: 'Über allem steht eine Sonne aus Ton. Mal sie orange.', obj: 'sonne', color: 'orange' }] },
    { id: 'hhe_toepferei_24', lvl: 3, steps: [
      { s: 'Auf die Schale malt der Junge einen Fisch. Er nimmt die blaue Glasur. Mal den Fisch blau.', obj: 'fisch', color: 'blau' },
      { s: 'Über dem Fisch fährt ein kleines Boot aus Holz. Mal das Boot braun.', obj: 'boot', color: 'braun' }] },
    { id: 'hhe_toepferei_25', lvl: 3, steps: [
      { s: 'Am Martinsabend leuchten die Sterne. Mal den Stern gelb.', obj: 'stern', color: 'gelb' },
      { s: 'Die Töpferin hat einen Vogel aus Ton geformt. Er sieht aus wie ein Rotkehlchen. Mal den Vogel orange.', obj: 'vogel', color: 'orange' },
      { s: 'Unter dem Vogel liegt ein Tuch, so lila wie eine Aster. Mal das Tuch.', obj: 'tuch', color: 'lila' }] }
  ]);

  /* ---------- Imkerei: W-Fragen, Reihenfolge, Bilder ---------- */
  add('wfrage', 'imkerei', [
    { id: 'hhe_imkerei_1', lvl: 1, text: 'Im Herbst ist es kühl. Die Bienen bleiben im Stock.', q: 'Wo bleiben die Bienen?', a: ['Stock'] },
    { id: 'hhe_imkerei_2', lvl: 1, text: 'Der Imker macht Kerzen. Das Wachs riecht nach Honig.', q: 'Wonach riecht das Wachs?', a: ['Honig'] },
    { id: 'hhe_imkerei_3', lvl: 1, text: 'Die Imkerin hat einen Hut. Am Hut ist ein Schleier.', q: 'Was ist am Hut?', a: ['Schleier'] },
    { id: 'hhe_imkerei_4', lvl: 2, text: 'Im Herbst gibt die Imkerin den Bienen Zuckerwasser. Davon leben sie im Winter.', q: 'Was gibt die Imkerin den Bienen?', a: ['Zuckerwasser'] },
    { id: 'hhe_imkerei_5', lvl: 2, text: 'Die Bienen kleben kleine Ritzen mit Kittharz zu. So bleibt der Stock warm. Kein kalter Wind kommt hinein.', q: 'Womit kleben die Bienen die Ritzen zu?', a: ['Kittharz'] },
    { id: 'hhe_imkerei_6', lvl: 2, text: 'Im Herbst suchen Mäuse ein warmes Haus. Darum setzt der Imker ein Gitter vor das Flugloch.', q: 'Was setzt der Imker vor das Flugloch?', a: ['Gitter'] },
    { id: 'hhe_imkerei_7', lvl: 3, text: 'Im Winter sitzen die Bienen eng zusammen. Sie bilden eine Kugel, die Wintertraube. In der Mitte sitzt die Königin. Die Bienen zittern mit ihren Flügelmuskeln und machen so Wärme.', q: 'Wer sitzt in der Mitte?', a: ['Königin'] },
    { id: 'hhe_imkerei_8', lvl: 3, text: 'Am Martinstag ziehen die Kinder mit Laternen durch das Dorf. Der Imker hat ihnen Kerzen aus Bienenwachs geschenkt. Die Kerzen leuchten warm und golden.', q: 'Woraus sind die Kerzen?', a: ['Bienenwachs'] }
  ]);
  add('folge', 'imkerei', [
    { id: 'hhe_imkerei_9', lvl: 1, steps: ['Die Biene fliegt nach Hause.', 'Sie kriecht in den Stock.', 'Drinnen wärmt sie sich.'] },
    { id: 'hhe_imkerei_10', lvl: 1, steps: ['Ich nehme eine Kerze.', 'Ein Erwachsener zündet sie an.', 'Nun ist es hell.'] },
    { id: 'hhe_imkerei_11', lvl: 1, steps: ['Wir holen ein Brot.', 'Wir streichen Honig darauf.', 'Dann essen wir es.'] },
    { id: 'hhe_imkerei_12', lvl: 2, steps: ['Zuerst schmilzt das Wachs im Topf.', 'Dann gießen wir es in eine Form.', 'Danach wird das Wachs langsam hart.', 'Zum Schluss nehmen wir die Kerze heraus.'] },
    { id: 'hhe_imkerei_13', lvl: 2, steps: ['Zuerst legen wir den Docht auf die Wachsplatte.', 'Dann rollen wir die Platte fest auf.', 'Zum Schluss stellen wir die Kerze in den Halter.'] },
    { id: 'hhe_imkerei_14', lvl: 2, steps: ['Im Herbst wird es kühl.', 'Die Bienen fliegen nur noch selten aus.', 'Bald sitzen sie dicht im Stock.', 'So warten sie auf den Frühling.'] },
    { id: 'hhe_imkerei_15', lvl: 3, steps: ['Im Spätsommer nimmt der Imker den letzten Honig aus dem Stock.', 'Danach füttert er die Bienen mit Zuckerwasser.', 'Die Bienen tragen das Futter in ihre Waben.', 'Im Winter leben sie von diesem Vorrat.'] },
    { id: 'hhe_imkerei_16', lvl: 3, steps: ['Für das Martinsfest ziehen die Kinder Kerzen aus Bienenwachs.', 'Sie tauchen den Docht immer wieder in das warme Wachs.', 'So werden die Kerzen langsam dicker.', 'Am Abend stecken sie die fertigen Kerzen in ihre Laternen.'] }
  ]);
  gast('imkerei', { bild: 2 });
  add('bild', 'imkerei', [
    { id: 'hhe_imkerei_17', lvl: 1, s: 'Eine Biene fliegt zur Blume.', opts: ['🐝🌼', '🐝🍂', '🦋🌼'], ok: 0 },
    { id: 'hhe_imkerei_18', lvl: 1, s: 'Die Kerze brennt.', opts: ['🍯', '🕯️', '🐝'], ok: 1 },
    { id: 'hhe_imkerei_19', lvl: 1, s: 'Im Glas ist Honig.', opts: ['🥛', '🧃', '🍯'], ok: 2 },
    { id: 'hhe_imkerei_20', lvl: 2, s: 'Die Bienen summen, draußen fällt das Laub.', opts: ['🐝🌷', '🐝🍂', '🐝❄️'], ok: 1 },
    { id: 'hhe_imkerei_21', lvl: 2, s: 'Am Abend leuchtet die Laterne im Nebel.', opts: ['🏮🌫️', '🏮☀️', '🕯️🌊'], ok: 0 },
    { id: 'hhe_imkerei_22', lvl: 2, s: 'Der Imker isst ein Brot mit Honig.', opts: ['🍞🧀', '🥛🍯', '🍞🍯'], ok: 2 },
    { id: 'hhe_imkerei_23', lvl: 3, s: 'Draußen ist es kalt und neblig. Drinnen brennt eine Kerze auf dem Tisch.', opts: ['☀️🕯️', '🌫️🕯️', '🌫️🌻'], ok: 1 },
    { id: 'hhe_imkerei_24', lvl: 3, s: 'Im Herbst blüht noch der Efeu. Die letzten Bienen holen dort Nektar.', opts: ['🌿🐝', '🌷🐝', '🌿🐞'], ok: 0 },
    { id: 'hhe_imkerei_25', lvl: 3, s: 'Die Imkerin stellt ein Glas Honig und eine Kerze auf den Erntedanktisch.', opts: ['🍯🍎', '🥛🕯️', '🍯🕯️'], ok: 2 }
  ]);

  /* ---------- Tagesrätsel des Herbstes ---------- */
  C.tagesfund = C.tagesfund || {};
  C.tagesfund[SE] = [
    { id: 'hhe_tag1', lvl: 1, lines: ['Ich bin braun und glatt.', 'Ich falle vom Baum.', 'Meine Schale ist stachelig.'],
      opts: [{ t: 'Kastanie', e: '🌰' }, { t: 'Apfel', e: '🍎' }, { t: 'Pilz', e: '🍄' }], ok: 0 },
    { id: 'hhe_tag2', lvl: 1, lines: ['Ich bin bunt.', 'Ich falle im Herbst.', 'Der Wind trägt mich fort.'],
      opts: [{ t: 'Schnee', e: '❄️' }, { t: 'Blatt', e: '🍂' }, { t: 'Stern', e: '⭐' }], ok: 1 },
    { id: 'hhe_tag3', lvl: 1, lines: ['Ich bin aus Wachs.', 'Ich habe einen Docht.', 'Ich mache Licht.'],
      opts: [{ t: 'Sonne', e: '☀️' }, { t: 'Lampe', e: '💡' }, { t: 'Kerze', e: '🕯️' }], ok: 2 },
    { id: 'hhe_tag4', lvl: 1, lines: ['Ich habe einen Hut.', 'Ich stehe im Moos.', 'Ich bin kein Mensch.'],
      opts: [{ t: 'Pilz', e: '🍄' }, { t: 'Mann', e: '👨' }, { t: 'Baum', e: '🌳' }], ok: 0 },
    { id: 'hhe_tag5', lvl: 1, lines: ['Ich bin rund und orange.', 'Ich liege im Beet.', 'Man kocht Suppe aus mir.'],
      opts: [{ t: 'Ball', e: '⚽' }, { t: 'Kürbis', e: '🎃' }, { t: 'Orange', e: '🍊' }], ok: 1 },
    { id: 'hhe_tag6', lvl: 1, lines: ['Ich bin weich.', 'Das Schaf schenkt mich dir.', 'Ich halte dich warm.'],
      opts: [{ t: 'Milch', e: '🥛' }, { t: 'Stroh', e: '🌾' }, { t: 'Wolle', e: '🧶' }], ok: 2 },
    { id: 'hhe_tag7', lvl: 1, lines: ['Ich bin aus Papier.', 'Ich fliege am Himmel.', 'Ein Kind hält meine Schnur.'],
      opts: [{ t: 'Drachen', e: '🪁' }, { t: 'Vogel', e: '🐦' }, { t: 'Wolke', e: '☁️' }], ok: 0 },
    { id: 'hhe_tag8', lvl: 2, lines: ['Ich bin ein Korn aus der Ähre.', 'Der Müller mahlt mich fein.', 'Aus mir wird Brot.'],
      opts: [{ t: 'Apfel', e: '🍎' }, { t: 'Weizen', e: '🌾' }, { t: 'Kartoffel', e: '🥔' }], ok: 1 },
    { id: 'hhe_tag9', lvl: 2, lines: ['Ich trage mein Haus auf dem Rücken.', 'Im Herbst krieche ich unter das Laub.', 'Dann mache ich mein Haus mit einem Deckel zu.'],
      opts: [{ t: 'Igel', e: '🦔' }, { t: 'Käfer', e: '🐞' }, { t: 'Schnecke', e: '🐌' }], ok: 2 },
    { id: 'hhe_tag10', lvl: 2, lines: ['Ich wachse unter der Erde.', 'Im Herbst gräbt man mich aus.', 'Man kocht mich mit der Schale.'],
      opts: [{ t: 'Kartoffel', e: '🥔' }, { t: 'Apfel', e: '🍎' }, { t: 'Pilz', e: '🍄' }], ok: 0 },
    { id: 'hhe_tag11', lvl: 2, lines: ['Ich bin aus Ton.', 'Die Töpferin hat mich gedreht.', 'In mir ist frisches Wasser.'],
      opts: [{ t: 'Korb', e: '🧺' }, { t: 'Krug', e: '🏺' }, { t: 'Kerze', e: '🕯️' }], ok: 1 },
    { id: 'hhe_tag12', lvl: 2, lines: ['Ich reite auf einem Pferd.', 'Ich teile meinen Mantel mit einem armen Mann.', 'Mein Fest ist im November.'],
      opts: [{ t: 'Nikolaus', e: '🎅' }, { t: 'Schäfer', e: '🐑' }, { t: 'Sankt Martin', e: '🐎' }], ok: 2 },
    { id: 'hhe_tag13', lvl: 2, lines: ['Ich bin ein großer grauer Vogel.', 'Im Herbst fliege ich mit vielen anderen nach Süden.', 'Wir fliegen in einer langen Reihe und rufen laut.'],
      opts: [{ t: 'Kranich', e: '🐦' }, { t: 'Huhn', e: '🐔' }, { t: 'Eule', e: '🦉' }], ok: 0 },
    { id: 'hhe_tag14', lvl: 2, lines: ['Ich bin die Mutter von vielen Bienen.', 'Ich lege alle Eier im Stock.', 'Ich fliege fast nie hinaus.'],
      opts: [{ t: 'Imkerin', e: '👩' }, { t: 'Königin', e: '👑' }, { t: 'Drohne', e: '🐝' }], ok: 1 },
    { id: 'hhe_tag15', lvl: 3, lines: ['Ich bin ein kleines Tier mit vielen Stacheln.', 'Im Herbst fresse ich mich dick und rund.', 'Dann suche ich mir einen Laubhaufen und schlafe bis zum Frühling.'],
      opts: [{ t: 'Eichhörnchen', e: '🐿️' }, { t: 'Maus', e: '🐭' }, { t: 'Igel', e: '🦔' }], ok: 2 },
    { id: 'hhe_tag16', lvl: 3, lines: ['Man feiert mich, wenn die Ernte eingebracht ist.', 'Dann schmückt man den Tisch mit Früchten, Brot und Ähren.', 'Man sagt Danke für alles, was gewachsen ist.'],
      opts: [{ t: 'Erntedank', e: '🌾' }, { t: 'Ostern', e: '🥚' }, { t: 'Fasching', e: '🎭' }], ok: 0 },
    { id: 'hhe_tag17', lvl: 3, lines: ['Ich stehe am Bach, und mein großes Rad dreht sich.', 'Das Wasser schiebt es an.', 'In meinem Haus mahlen schwere Steine das Korn zu Mehl.'],
      opts: [{ t: 'Brunnen', e: '⛲' }, { t: 'Mühle', e: '🌾' }, { t: 'Brücke', e: '🌉' }], ok: 1 },
    { id: 'hhe_tag18', lvl: 3, lines: ['Ich bin aus Weidenruten geflochten.', 'Im Herbst trage ich Äpfel, Nüsse und Pilze.', 'Ich habe einen Henkel, damit man mich gut tragen kann.'],
      opts: [{ t: 'Tasche', e: '👜' }, { t: 'Topf', e: '🍲' }, { t: 'Korb', e: '🧺' }], ok: 2 },
    { id: 'hhe_tag19', lvl: 3, lines: ['Ich bin ein Licht aus Papier und hänge an einem Stab.', 'Am Martinstag tragen mich die Kinder durch die dunklen Straßen.', 'In mir brennt eine kleine Kerze.'],
      opts: [{ t: 'Laterne', e: '🏮' }, { t: 'Stern', e: '⭐' }, { t: 'Mond', e: '🌙' }], ok: 0 },
    { id: 'hhe_tag20', lvl: 3, lines: ['Ich bin ein Nadelbaum.', 'Bevor der Winter kommt, werden meine Nadeln goldgelb.', 'Dann werfe ich sie ab, ganz anders als die Tanne.'],
      opts: [{ t: 'Tanne', e: '🎄' }, { t: 'Lärche', e: '🌲' }, { t: 'Eiche', e: '🌳' }], ok: 1 },
    { id: 'hhe_tag21', lvl: 3, lines: ['Ich bin ein langer Faden aus Wolle.', 'Die Schäferin hat mich am Spinnrad gesponnen.', 'Jetzt warte ich im Korb, bis jemand Socken aus mir strickt.'],
      opts: [{ t: 'Stroh', e: '🌾' }, { t: 'Papier', e: '📜' }, { t: 'Garn', e: '🧶' }], ok: 2 }
  ];
})(window.L = window.L || {});
