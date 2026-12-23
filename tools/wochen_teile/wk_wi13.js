/* Lieschen – Wochenkreis Winter, Woche 13 (23.2.–Ende Februar): Saatkästchen am Fenster – Warten auf den Frühling.
 * Orte (Bilder: tools/blender/orte_vorschlag.md): a Das Fensterbrett, b Der Gartenschuppen, c Das Frühbeet,
 * d Das Regenfass. Roter Faden (Ende): Im Saatkästchen kommt das erste Grün; {name} dankt der kleinen Laterne
 * und stellt sie bis zum nächsten Winter ins Regal.
 * Aufgaben-ids: <ortid>_<form><nr>, fortlaufend je Ort und Form – neue Aufgaben nur hinten anhängen.
 */
(function (L) {
  'use strict';
  var C = L.content;
  C.wochen = C.wochen || {};

  var nr = {};
  function put(typ, ort, s1, s2, s3) {
    C[typ] = C[typ] || [];
    [s1, s2, s3].forEach(function (list, i) {
      (list || []).forEach(function (x) {
        var k = ort + '_' + typ;
        nr[k] = (nr[k] || 0) + 1;
        x.id = k + nr[k];
        x.lvl = i + 1;
        x.place = ort;
        C[typ].push(x);
      });
    });
  }
  function T(t, e) { return { t: t, e: e }; }
  function W(w, e) { return { w: w, e: e }; }
  // Lagewort-Aufgabe: P('Satz.', '🐦', 'Meise', '🛢️', 'Fass', 'auf', ['auf', 'unter', 'neben'])
  function P(s, oe, ot, re, rt, ok, opts) { return { s: s, obj: T(ot, oe), ref: T(rt, re), ok: ok, opts: opts }; }

  C.sheets.push({ id: 'wk_wi13', name: 'Das Saatkästchen', book: 'Winter', season: 'winter', week: 13, color: '#7f9a62' });
  C.wochen.wk_wi13 = {
    thema: 'Saatkästchen am Fenster: Warten auf den Frühling',
    gruss: 'Dies ist die letzte Woche im Winter. Am Fenster keimt die Saat, und draußen rufen die ersten Vögel schon nach dem Frühling.',
    vorschau: 'Bald säen wir Samen in ein Kästchen am Fenster. Der Frühling ist nicht mehr weit.',
    spruch: ['Ein Korn ist klein, die Erde warm,', 'die Sonne hält es lind im Arm.', 'Bald bricht ein grüner Keim hervor –', 'der Frühling steht schon vor dem Tor.'],
    fund: { e: '🌱', t: 'Keimling' },
    szene: 'Später Winter in der Sonne: vorn das Fensterbrett mit zwei Saatkästchen voller Keimlinge, Katze, Kind und blauer Gießkanne, rechts der Gartenschuppen mit Schubkarre, Sack, Rechen und Amsel, in der Mitte das Frühbeet mit aufgeklapptem Glasdeckel, die Gärtnerin mit Strohhut und bunte Krokusse, oben das Haus mit dem roten Dach und dem Regenfass, auf dem eine Meise sitzt, dazu Schneeglöckchen. Am Himmel ziehen Wildgänse heim, auf den Wiesen schmelzen die letzten Schneereste, an den Zweigen schwellen Knospen.'
  };

  C.places.push(
    { id: 'wk_wi13a', sheet: 'wk_wi13', name: 'Das Fensterbrett', acc: 'das Fensterbrett', to: 'zum Fensterbrett', dat: 'dem Fensterbrett',
      unlock: 0, color: '#c9a26b', mix: { legen: 3, wortleiter: 3 },
      intro: 'Am Fenster stehen zwei kleine Kästchen mit Erde. Daraus schauen schon die ersten grünen Keimlinge. Die Katze sitzt daneben und blinzelt in die Sonne.',
      outdoor: [
        'Füll draußen einen kleinen Topf mit Erde für deine Saat.',
        'Such im Garten oder am Wegrand die ersten grünen Spitzen, die aus der Erde kommen.',
        'Halt dein Gesicht in die Sonne. Wärmt sie schon ein bisschen?',
        'Sammle leere Eierschalen oder Becher, in die man Samen säen kann.'
      ],
      hands: [
        'Leg ein paar Kressesamen auf feuchte Watte und schau jeden Tag nach ihnen.',
        'Steck Erbsen oder Bohnen in ein Kästchen mit Erde und gieß sie vorsichtig.',
        'Mal ein Schild für dein Saatkästchen, damit man weiß, was darin wächst.'
      ],
      bild: 'Ein Fenster mit zwei Saatkästchen voller Keimlinge auf dem Brett, davor eine Katze, ein Kind und eine blaue Gießkanne.' },
    { id: 'wk_wi13b', sheet: 'wk_wi13', name: 'Der Gartenschuppen', acc: 'den Gartenschuppen', to: 'zum Gartenschuppen', dat: 'dem Gartenschuppen',
      unlock: 1, color: '#9c7a52', mix: { blitz: 3, raus: 4 },
      intro: 'Hinter dem Haus steht der Gartenschuppen aus Holz. Davor warten die Schubkarre, der Rechen, die Gießkanne und ein Sack mit Erde. Eine Amsel hüpft heran und schaut, ob schon gegraben wird.',
      outdoor: [
        'Hilf beim Aufräumen im Schuppen oder Keller. Welche Gartengeräte findest du?',
        'Hör am frühen Morgen genau hin: Singt schon eine Amsel?',
        'Fahr eine Schubkarre oder einen Bollerwagen eine Runde durch den Garten.',
        'Harke mit einem Rechen altes Laub von einem Beet.'
      ],
      hands: [
        'Putz mit einem Erwachsenen die Gartengeräte mit Wasser und einer Bürste.',
        'Mal Schilder für die Beete: Möhren, Bohnen, Ringelblumen.',
        'Füll Erde in einen Eimer und fühl mit der Hand, ob sie noch kalt ist.'
      ],
      bild: 'Ein Gartenschuppen aus Holz, davor eine Schubkarre, ein Sack, eine Gießkanne, ein Rechen und eine Amsel.' },
    { id: 'wk_wi13c', sheet: 'wk_wi13', name: 'Das Frühbeet', acc: 'das Frühbeet', to: 'zum Frühbeet', dat: 'dem Frühbeet',
      unlock: 3, color: '#7a8f4a', mix: { genau: 3, wortsuche: 3 },
      intro: 'Mitten im Garten steht ein Kasten aus Holz mit einem Deckel aus Glas. Das ist das Frühbeet. Darunter ist es warm, und die ersten Pflänzchen stehen schon in Reihen. Die Gärtnerin mit dem Strohhut schaut nach ihnen.',
      outdoor: [
        'Leg die Hand auf die Erde in der Sonne und dann auf die Erde im Schatten. Wo ist es wärmer?',
        'Such Krokusse oder Schneeglöckchen und zähl ihre Blütenblätter.',
        'Stell ein Glas umgedreht über ein kleines Pflänzchen. Was siehst du am nächsten Morgen innen am Glas?',
        'Geh durch den Garten und such Stellen, an denen der Schnee schon geschmolzen ist.'
      ],
      hands: [
        'Bau aus einer Kiste und einer durchsichtigen Folie ein kleines Frühbeet für die Fensterbank.',
        'Zieh mit dem Finger Rillen in eine Schale mit Erde und streu Samen hinein.',
        'Mal ein Beet mit vielen kleinen grünen Reihen.'
      ],
      bild: 'Ein Frühbeet aus Holz mit aufgeklapptem Glasdeckel und Reihen kleiner Keimlinge, daneben die Gärtnerin mit Strohhut und bunte Krokusse im schmelzenden Schnee.' },
    { id: 'wk_wi13d', sheet: 'wk_wi13', name: 'Das Regenfass', acc: 'das Regenfass', to: 'zum Regenfass', dat: 'dem Regenfass',
      unlock: 5, color: '#6a8aa0', mix: { praep: 3, ieei: 4 },
      intro: 'Am Haus mit dem roten Dach steht ein großes Regenfass aus Holz. Auf seinem Rand sitzt eine Meise. Ringsum blühen Schneeglöckchen und Krokusse, und die Gießkanne wartet schon auf das erste Gießen.',
      outdoor: [
        'Stell einen Becher nach draußen und schau nach einem Regentag, wie viel Wasser darin ist.',
        'Such eine Regenrinne und folge mit den Augen dem Weg des Wassers.',
        'Schau zum Himmel: Fliegen schon Wildgänse in einer langen Reihe nach Norden?',
        'Gieß mit Regenwasser eine Pflanze im Haus oder im Garten.'
      ],
      hands: [
        'Lass ein kleines Schiff aus Rinde oder Papier in einer Schüssel mit Wasser schwimmen.',
        'Füll Wasser von einem Becher in den anderen, ohne etwas zu verschütten.',
        'Mal eine Meise auf dem Rand eines Fasses.'
      ],
      bild: 'Ein Haus mit rotem Dach, daneben ein Regenfass aus Holz mit einer Meise auf dem Rand, eine Gießkanne, ein kleiner Blumentopf, Schneeglöckchen und Krokusse.' }
  );

  /* ---- Das Fensterbrett: Wörter legen und Wortleitern ---- */
  put('legen', 'wk_wi13a', [
    { w: 'Keim', e: '🌱' },
    { w: 'Sonne', e: '☀️' },
    { w: 'Katze', e: '🐈' },
    { w: 'Blume', e: '🌼' },
    { w: 'Dose', e: '🥫' }
  ], [
    { w: 'Kresse', e: '🌱' },
    { w: 'Wasser', e: '💧' },
    { w: 'Garten', e: '🏡' },
    { w: 'Wolke', e: '☁️' },
    { w: 'Schnecke', e: '🐌' }
  ], [
    { w: 'Keim|ling', e: '🌱', decoy: 'h' },
    { w: 'Son|nen|blu|me', e: '🌻', decoy: 'p' },
    { w: 'Früh|ling', e: '🌷', decoy: 'b' },
    { w: 'Sa|men|korn', e: '🌰', decoy: 'g', tip: 'Lies langsam: Sa – men – korn. Aus einem Samenkorn wächst eine Pflanze.' },
    { w: 'Fens|ter|brett', decoy: 'p' }
  ]);
  put('wortleiter', 'wk_wi13a', [
    { start: W('Hase', '🐇'), steps: [W('Nase', '👃'), W('Vase', '🏺')] },
    { start: W('Rad', '🚲'), steps: [W('Bad', '🛁')] },
    { start: W('Sonne', '☀️'), steps: [W('Tonne', '🛢️')] },
    { start: W('Tanne', '🌲'), steps: [W('Wanne', '🛁')] }
  ], [
    { start: W('Korn', '🌾'), steps: [W('Horn', '📯')] },
    { start: W('Maus', '🐭'), steps: [W('Mais', '🌽')] },
    { start: W('Katze', '🐈'), steps: [W('Tatze', '🐾')] },
    { start: W('Birke', '🌳'), steps: [W('Birne', '🍐'), W('Biene', '🐝')] }
  ], [
    { start: W('Zahn', '🦷'), steps: [W('Hahn', '🐓'), W('Huhn', '🐔')] },
    { start: W('Butter', '🧈'), steps: [W('Mutter', '👩'), W('Futter', '🌾')] },
    { start: W('Löwe', '🦁'), steps: [W('Möwe', '🐦')] },
    { start: W('Rabe', '🐦'), steps: [W('Rübe', '🥕')] }
  ]);

  /* ---- Der Gartenschuppen: Blitzlesen und Was passt nicht? ---- */
  put('blitz', 'wk_wi13b', [
    { w: 'Sack', no: ['Sand', 'Lack'] },
    { w: 'Beet', no: ['Bett', 'Boot'] },
    { w: 'Erde', no: ['Ente', 'Herde'] },
    { w: 'Korb', no: ['Kopf', 'Dorf'] },
    { w: 'Saat', no: ['Salz', 'Staat'] }
  ], [
    { w: 'Rechen', no: ['Rachen', 'Reben', 'Becken'] },
    { w: 'Schuppen', no: ['Schuppe', 'Suppen', 'Schippen'] },
    { w: 'Amsel', no: ['Ampel', 'Assel', 'Achsel'] },
    { w: 'Spaten', no: ['Spatzen', 'Braten', 'Spalten'] },
    { w: 'Samen', no: ['Namen', 'Rasen', 'Sahne'] }
  ], [
    { w: 'Schub|kar|re', no: ['Schub|la|de', 'Schutz|kap|pe', 'Sack|kar|re'] },
    { w: 'Gieß|kan|ne', no: ['Kaf|fee|kan|ne', 'Gieß|bach', 'Grieß|brei'] },
    { w: 'Gar|ten|schup|pen', no: ['Gar|ten|zaun', 'Holz|schup|pen', 'Gar|ten|schu|he'] },
    { w: 'Saat|kar|tof|feln', no: ['Salz|kar|tof|feln', 'Saat|kör|ner', 'Brat|kar|tof|feln'] },
    { w: 'Blu|men|zwie|bel', no: ['Blu|men|bee|te', 'Kü|chen|zwie|bel', 'Blu|men|wie|se'] }
  ]);
  put('raus', 'wk_wi13b', [
    { words: ['Rechen', 'Spaten', 'Schaufel', 'Kuchen'], odd: 3, why: 'Mit den anderen arbeitet man im Garten.' },
    { words: ['Amsel', 'Maus', 'Meise', 'Spatz'], odd: 1, why: 'Die anderen sind Vögel.' },
    { words: ['Erde', 'Sand', 'Milch', 'Kies'], odd: 2, why: 'Die anderen findet man im Garten auf dem Boden.' },
    { words: ['Tulpe', 'Krokus', 'Hammer', 'Rose'], odd: 2, why: 'Die anderen sind Blumen.' },
    { words: ['Bett', 'Sonne', 'Regen', 'Wind'], odd: 0, why: 'Die anderen gehören zum Wetter.' }
  ], [
    { words: ['Schubkarre', 'Gießkanne', 'Rechen', 'Kochtopf'], odd: 3, why: 'Die anderen sind Gartengeräte.' },
    { words: ['säen', 'gießen', 'schwimmen', 'pflanzen'], odd: 2, why: 'Die anderen tut man, damit im Garten etwas wächst.' },
    { words: ['Möhre', 'Tulpe', 'Radieschen', 'Salat'], odd: 1, why: 'Die anderen sind Gemüse.' },
    { words: ['März', 'Sommer', 'April', 'Mai'], odd: 1, why: 'Die anderen sind Monate.' },
    { words: ['Amsel', 'Star', 'Fledermaus', 'Meise'], odd: 2, why: 'Die anderen sind Vögel. Die Fledermaus kann fliegen, ist aber kein Vogel.' }
  ], [
    { words: ['Samenkorn', 'Keimling', 'Wurzel', 'Gartenzaun'], odd: 3, why: 'Die anderen gehören zu einer Pflanze, die wächst.' },
    { words: ['Sonnenblume', 'Schneeglöckchen', 'Krokus', 'Winterling'], odd: 0, why: 'Die anderen blühen schon am Ende des Winters. Die Sonnenblume blüht erst im Sommer.' },
    { words: ['Storch', 'Amsel', 'Wildgans', 'Kranich'], odd: 1, why: 'Die anderen sind Zugvögel. Die Amsel bleibt meist auch im Winter hier.' },
    { words: ['umgraben', 'gießen', 'schaukeln', 'harken'], odd: 2, why: 'Die anderen sind Arbeiten im Garten.' },
    { words: ['Wärme', 'Wasser', 'Eiszapfen', 'Erde'], odd: 2, why: 'Die anderen braucht ein Samenkorn, damit es keimen kann.' }
  ]);

  /* ---- Das Frühbeet: Genau lesen und Wörter suchen ---- */
  put('genau', 'wk_wi13c', [
    { ok: 'Der Keim ist grün.', no: ['Der Reim ist grün.', 'Der Keim ist gern.'] },
    { ok: 'Die Sonne scheint.', no: ['Die Tonne scheint.', 'Die Sonne schreit.'] },
    { ok: 'Die Erde ist nass.', no: ['Die Erde ist Nase.', 'Die Erde isst nass.'] },
    { ok: 'Ich gieße das Beet.', no: ['Ich gieße das Bett.', 'Ich niese das Beet.'] },
    { ok: 'Die Katze sitzt am Fenster.', no: ['Die Tatze sitzt am Fenster.', 'Die Katze sitzt am Fester.'] }
  ], [
    { ok: 'Unter dem Glas ist es warm.', no: ['Unter dem Glas isst es warm.', 'Unter dem Glas ist es Wurm.'] },
    { ok: 'Die Gärtnerin trägt einen Strohhut.', no: ['Die Gärtnerin trägt einen Strohhund.', 'Die Gärtnerin trägt einen Strauhut.'] },
    { ok: 'Die Krokusse blühen im Schnee.', no: ['Die Krokusse blühen im Schee.', 'Die Krokusse brühen im Schnee.'] },
    { ok: 'Die Pflänzchen stehen in Reihen.', no: ['Die Pflänzchen stehen in Riesen.', 'Die Pfännchen stehen in Reihen.'] },
    { ok: 'Am Morgen ist das Glas beschlagen.', no: ['Am Morgen ist das Glas beschlafen.', 'Am Sorgen ist das Glas beschlagen.'] }
  ], [
    { ok: 'Die Gärtnerin klappt den Glasdeckel auf, damit frische Luft hereinkommt.', no: ['Die Gärtnerin klappt den Glasdackel auf, damit frische Luft hereinkommt.', 'Die Gärtnerin klappt den Glasdeckel auf, damit frische Lust hereinkommt.'] },
    { ok: 'In der Mittagssonne wird es unter dem Glas schnell warm.', no: ['In der Mittagssahne wird es unter dem Glas schnell warm.', 'In der Mittagssonne wird es unter dem Glas schnell warn.'] },
    { ok: 'Die kleinen Salatpflanzen wachsen hier schneller als draußen.', no: ['Die kleinen Salatpflanzen waschen hier schneller als draußen.', 'Die kleinen Salatpfannen wachsen hier schneller als draußen.'] },
    { ok: 'Nachts legt die Gärtnerin eine Decke auf das Frühbeet, damit kein Frost hineinkommt.', no: ['Nachts legt die Gärtnerin eine Decke auf das Frühbeet, damit kein Forst hineinkommt.', 'Nachts legt die Gärtnerin eine Decke auf das Frühbrot, damit kein Frost hineinkommt.'] },
    { ok: 'Zwischen den Reihen zieht die Gärtnerin mit dem Finger eine feine Rille.', no: ['Zwischen den Reihen zieht die Gärtnerin mit dem Finger eine feine Rolle.', 'Zwischen den Reihen zieht die Gärtnerin mit dem Fänger eine feine Rille.'] }
  ]);
  put('wortsuche', 'wk_wi13c', [
    { words: ['BEET', 'SAAT'], e: ['🌱', '🌾'] },
    { words: ['GLAS', 'HUT'], e: ['🥛', '👒'] },
    { words: ['ERDE', 'KEIM'], e: ['🟫', '🌱'] },
    { words: ['SONNE', 'TAU'], e: ['☀️', '💧'] }
  ], [
    { words: ['KROKUS', 'BEET', 'HUT'], size: 6, e: ['🌷', '🌱', '👒'] },
    { words: ['SAMEN', 'ERDE', 'GLAS'], e: ['🌰', '🟫', '🥛'] },
    { words: ['WURZEL', 'KEIM', 'TAU'], size: 6 },
    { words: ['RILLE', 'SALAT', 'HAND'], e: ['〰️', '🥬', '✋'] }
  ], [
    { words: ['KROKUS', 'SCHNEE', 'GLAS', 'ERDE'], size: 6, e: ['🌷', '❄️', '🥛', '🟫'] },
    { words: ['DECKEL', 'REIHEN', 'SAAT'], size: 6 },
    { words: ['FROST', 'WÄRME', 'LICHT', 'KEIM'], size: 6, e: ['🥶', '🔥', '💡', '🌱'] },
    { words: ['STROH', 'SALAT', 'WURZEL'], size: 6, e: ['🌾', '🥬', '🌱'] }
  ]);

  /* ---- Das Regenfass: Wo ist es? und ie oder ei ---- */
  put('praep', 'wk_wi13d', [
    P('Die Meise sitzt auf dem Fass.', '🐦', 'Meise', '🛢️', 'Fass', 'auf', ['auf', 'unter', 'neben']),
    P('Die Katze sitzt neben dem Fass.', '🐈', 'Katze', '🛢️', 'Fass', 'neben', ['auf', 'neben', 'über']),
    P('Die Sonne steht über dem Haus.', '☀️', 'Sonne', '🏠', 'Haus', 'über', ['unter', 'neben', 'über']),
    P('Die Schnecke ist unter dem Blatt.', '🐌', 'Schnecke', '🍃', 'Blatt', 'unter', ['unter', 'auf', 'neben']),
    P('Der Vogel sitzt vor dem Haus.', '🐦', 'Vogel', '🏠', 'Haus', 'vor', ['auf', 'vor', 'über'])
  ], [
    P('Eine Wolke schwebt über dem Regenfass.', '☁️', 'Wolke', '🛢️', 'Regenfass', 'über', ['über', 'neben', 'unter']),
    P('Der Krokus blüht neben dem Regenfass.', '🌷', 'Krokus', '🛢️', 'Regenfass', 'neben', ['in', 'neben', 'auf']),
    P('Die Katze schläft hinter dem Regenfass.', '🐈', 'Katze', '🛢️', 'Regenfass', 'hinter', ['auf', 'vor', 'hinter']),
    P('Die Meise sitzt zwischen den Krokussen.', '🐦', 'Meise', '🌷', 'Krokus', 'zwischen', ['zwischen', 'über', 'in']),
    P('Ein Blatt schwimmt auf dem Wasser.', '🍃', 'Blatt', '💧', 'Wasser', 'auf', ['unter', 'auf', 'hinter'])
  ], [
    P('Ein kleiner Frosch hat sich unter dem großen Blatt versteckt. Dort ist es feucht und kühl.', '🐸', 'Frosch', '🍃', 'Blatt', 'unter', ['auf', 'neben', 'unter']),
    P('Die Amsel badet nicht im Fass. Sie sitzt daneben und putzt ihr Gefieder.', '🐦', 'Amsel', '🛢️', 'Fass', 'neben', ['neben', 'in', 'auf']),
    P('Die Sonne scheint, doch nun schiebt sich eine Wolke vor die Sonne.', '☁️', 'Wolke', '☀️', 'Sonne', 'vor', ['hinter', 'vor', 'unter']),
    P('Die Katze liegt nicht auf dem Dach. Sie hat sich vor das Haus in die Sonne gelegt.', '🐈', 'Katze', '🏠', 'Haus', 'vor', ['auf', 'hinter', 'vor']),
    P('Hoch über dem Haus ziehen die Wildgänse nach Norden.', '🦢', 'Wildgänse', '🏠', 'Haus', 'über', ['über', 'vor', 'neben'])
  ]);
  // ie oder ei (jedes Wort hat genau eins von beiden, je Stufe drei mit ie und drei mit ei)
  put('ieei', 'wk_wi13d', [
    { w: 'Mei|se' },
    { w: 'Wie|se' },
    { w: 'Ei|mer' },
    { w: 'tief' },
    { w: 'Reif' },
    { w: 'Stiel' }
  ], [
    { w: 'Kei|me' },
    { w: 'Zwie|bel' },
    { w: 'Rei|he' },
    { w: 'gie|ßen' },
    { w: 'Wei|de' },
    { w: 'flie|gen' }
  ], [
    { w: 'Was|ser|spie|gel' },
    { w: 'Keim|ling' },
    { w: 'Ra|dies|chen' },
    { w: 'Fens|ter|schei|be' },
    { w: 'Blu|men|zwie|bel' },
    { w: 'Wei|den|kätz|chen' }
  ]);

  C.story.push(
    { id: 'wk_wi13k1', sheet: 'wk_wi13', title: 'Das Saatkästchen', need: 0,
      text: 'Die Tage sind schon viel länger geworden. Am Abend braucht {name} die kleine Laterne kaum noch. Heute füllt die Großmutter zwei Kästchen mit Erde. {name} drückt mit dem Finger kleine Mulden hinein und legt in jede ein Samenkorn. Dann kommen die Kästchen auf das Fensterbrett, gleich neben die Laterne. „Jetzt heißt es warten“, sagt die Großmutter. „Heute ist Matthiastag, und Matthias bricht das Eis.“ Die Katze legt sich in die Sonne und wartet mit.' },
    { id: 'wk_wi13k2', sheet: 'wk_wi13', title: 'Das erste Grün', need: 4,
      text: 'Jeden Morgen schaut {name} nach den Kästchen. Erst ist nur braune Erde zu sehen. Doch eines Morgens schieben sich winzige grüne Bögen hervor. Am nächsten Tag stehen sie aufrecht und tragen zwei kleine Blätter. Draußen ziehen Wildgänse in einer langen Reihe über das Haus, und am Regenfass singt die Meise. Da putzt {name} die kleine Laterne blank. „Danke für dein Licht“, flüstert {name}. „Jetzt scheint die Sonne für uns beide.“ Die Laterne bekommt einen Platz im Regal, bis der nächste Winter kommt.' }
  );
})(window.L = window.L || {});
