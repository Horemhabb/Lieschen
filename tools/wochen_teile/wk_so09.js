/* Sommer, Woche 9 (27. Juli – 2. August): Kräuterwiese und Kräutersträuße.
 * Orte: Kräuterspirale (legen, wortfamilie), Kräutersträuße (tu, raus), Kamillenwiese (ieei, raetsel),
 * Kräuterhütte (rezept, dialog). Aufgaben-ids: <ort>_<form><stufe><nummer>; neue Aufgaben nur hinten anhängen.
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

  C.sheets.push({ id: 'wk_so09', name: 'Kräuterwiese und Kräutersträuße', book: 'Sommer', season: 'sommer', week: 9, color: '#7f9a5a' });
  C.wochen.wk_so09 = {
    thema: 'Kräuterwiese und Kräutersträuße',
    gruss: 'Auf der Wiese duften Minze, Salbei und Kamille. Diese Woche pflücken wir Kräuter und binden kleine Sträuße zum Trocknen.',
    vorschau: 'Bald duften auf der Wiese die Kräuter. Dann binden wir Sträuße für den Winter.',
    spruch: ['Minze, Salbei, Thymian,', 'Kamille schaut die Sonne an.', 'Wir binden einen Strauß ganz sacht,', 'der duftet bis zur Winternacht.'],
    fund: { e: '🌼', t: 'Kamillenblüte' },
    szene: 'Warmer Spätjulitag auf der Kräuterwiese: vorn eine Kräuterspirale aus Steinen mit Lavendel, Kamille und Ringelblumen und der Kräuterfrau daneben, in der Mitte ein Holzgestell mit kopfüber hängenden Sträußen, ein Korb und ein Tisch, links die Kamillenwiese mit Hase und Schmetterlingen, hinten die kleine Kräuterhütte mit Teekessel und Kräuterkorb.'
  };

  C.places.push(
    { id: 'wk_so09a', sheet: 'wk_so09', name: 'Die Kräuterspirale', acc: 'die Kräuterspirale', to: 'zur Kräuterspirale', dat: 'der Kräuterspirale',
      unlock: 0, color: '#8a8f6a', mix: { legen: 3, wortfamilie: 3 },
      intro: 'Aus Steinen ist eine Schnecke gebaut, die sich nach oben windet. Oben wächst, was es warm und trocken mag, unten, was gern feucht steht. Hier legen wir Wörter aus Buchstaben und suchen Wörter, die zu einer Familie gehören.',
      outdoor: ['Such draußen drei Steine und leg sie zu einer kleinen Schnecke.', 'Reib ein Blatt Minze oder Melisse zwischen den Fingern und riech daran.', 'Geh einmal langsam in einer Spirale nach innen und wieder hinaus.', 'Schau, ob auf einem warmen Stein ein Käfer oder eine Eidechse sitzt.'],
      hands: ['Mal mit Wachsmalblöcken eine Spirale: von außen nach innen, ganz langsam.', 'Leg aus kleinen Kieseln eine Kräuterspirale auf den Tisch.', 'Säe ein paar Kressesamen auf feuchte Watte und stell sie ans Fenster.'],
      bild: 'Eine Kräuterspirale aus grauen Steinen mit Lavendel, Kamille und Ringelblumen, daneben die Kräuterfrau Agathe.' },
    { id: 'wk_so09b', sheet: 'wk_so09', name: 'Die Kräutersträuße', acc: 'die Kräutersträuße', to: 'zu den Kräutersträußen', dat: 'den Kräutersträußen',
      unlock: 1, color: '#a0885a', mix: { tu: 3, raus: 3 },
      intro: 'Am Holzgestell hängen kleine Sträuße kopfüber im Schatten. So trocknen sie langsam und behalten ihren Duft. Hier wird gebunden und sortiert: Lies genau, was zu tun ist, und finde, was nicht dazugehört.',
      outdoor: ['Pflück fünf verschiedene Blätter und riech an jedem.', 'Such einen schattigen, luftigen Platz. Dort würden Kräuter gut trocknen.', 'Frag einen Erwachsenen nach einem Kraut, das man essen kann, und koste ein Blatt.', 'Bind mit einem Grashalm drei Blumen zu einem winzigen Strauß.'],
      hands: ['Bind einen kleinen Strauß mit einem Faden und häng ihn kopfüber auf.', 'Leg ein Blatt zwischen zwei Seiten in ein dickes Buch und press es.', 'Mal einen Kräuterstrauß mit grünen, gelben und lila Tupfen.'],
      bild: 'Ein Holzgestell mit kopfüber hängenden Kräutersträußen, darunter ein Korb, daneben ein Tisch und ein Kind.' },
    { id: 'wk_so09c', sheet: 'wk_so09', name: 'Die Kamillenwiese', acc: 'die Kamillenwiese', to: 'zur Kamillenwiese', dat: 'der Kamillenwiese',
      unlock: 3, color: '#c2b46a', mix: { ieei: 4, raetsel: 3 },
      intro: 'Auf dieser Wiese blüht die Kamille wie lauter kleine Sonnen mit weißen Strahlen. Der Hase sitzt still dazwischen, und die Falter tanzen. Hier sortieren wir Wörter mit ie und ei und raten Rätsel von der Wiese.',
      introSay: 'Auf dieser Wiese blüht die Kamille wie lauter kleine Sonnen mit weißen Strahlen. Der Hase sitzt still dazwischen, und die Falter tanzen. Hier sortieren wir Wörter mit i e und e i und raten Rätsel von der Wiese.',
      outdoor: ['Such eine Blume mit weißen Blütenblättern und einer gelben Mitte.', 'Riech an einer Kamillenblüte. Riecht sie ein wenig nach Apfel?', 'Setz dich still an den Rand einer Wiese und warte, wer vorbeikommt.', 'Zähl die Schmetterlinge, die du heute siehst.'],
      hands: ['Pflück ein paar Blüten und leg daraus eine Sonne auf den Tisch.', 'Mal einen Hasen, der zwischen weißen Blumen sitzt.', 'Füll ein Säckchen mit getrockneten Blüten und leg es unter dein Kissen.'],
      bild: 'Eine Wiese voller Kamille und bunter Blumen, ein Hase sitzt dazwischen, zwei Schmetterlinge fliegen darüber.' },
    { id: 'wk_so09d', sheet: 'wk_so09', name: 'Die Kräuterhütte', acc: 'die Kräuterhütte', to: 'zur Kräuterhütte', dat: 'der Kräuterhütte',
      unlock: 5, color: '#7a6a52', mix: { rezept: 3, dialog: 3 },
      intro: 'In der kleinen Hütte am Waldrand wohnt die Kräuterfrau Agathe. Vor der Tür dampft der Teekessel, und im Korb liegen frische Blätter. Hier lesen wir Rezepte und hören, was Agathe mit den Kindern bespricht.',
      outdoor: ['Koch mit einem Erwachsenen einen Tee aus frischen Blättern.', 'Schau, welche Kräuter in einem Garten in deiner Nähe wachsen.', 'Such ein Blatt, das nach Zitrone riecht.', 'Setz dich vor die Tür und trink etwas Warmes ganz langsam.'],
      hands: ['Füll getrocknete Blüten in ein kleines Glas und mal ein Schild dafür.', 'Rühr einen Löffel Honig in einen warmen Tee und schau zu, wie er verschwindet.', 'Mal Agathes Hütte mit dem Kessel vor der Tür.'],
      bild: 'Eine kleine Holzhütte, vor der Tür ein Kessel mit grünem Tee und ein Korb voller Kräuter, daneben Lavendel und die Kräuterfrau.' }
  );

  /* ---- a: Die Kräuterspirale ---- */
  add('legen', 'wk_so09a', [
    { w: 'Tee', e: '🍵' }, { w: 'Dill', e: '🌿' }, { w: 'Rose', e: '🌹' }, { w: 'Hase', e: '🐇' }, { w: 'Son|ne', e: '☀️' }
  ], [
    { w: 'Min|ze', e: '🌿' }, { w: 'Stein' }, { w: 'Blu|me', e: '🌼' }, { w: 'Schne|cke', e: '🐌' }, { w: 'Er|de' }
  ], [
    { w: 'Ka|mil|le', e: '🌼', decoy: 'n' }, { w: 'La|ven|del', decoy: 'f' }, { w: 'Rin|gel|blu|me', e: '🏵️', decoy: 'k' },
    { w: 'Spi|ra|le', e: '🌀', decoy: 'b' }, { w: 'Kräu|ter|tee', e: '🍵', decoy: 'd' }
  ]);
  add('wortfamilie', 'wk_so09a', [
    { stamm: 'kraut', words: ['Kraut', 'Kräuter', 'Kräutertee', 'Kraft'], ok: [0, 1, 2], e: '🌿' },
    { stamm: 'stein', words: ['Stein', 'Steine', 'Kieselstein', 'Stern'], ok: [0, 1, 2] },
    { stamm: 'blum', words: ['Blume', 'Blumenwiese', 'Blut', 'Blümchen'], ok: [0, 1, 3], e: '🌼' },
    { stamm: 'sonn', words: ['Sohn', 'Sonne', 'sonnig', 'Sonnenhut'], ok: [1, 2, 3], e: '☀️' },
    { stamm: 'tee', words: ['Tee', 'Teekanne', 'Teig', 'Teetasse'], ok: [0, 1, 3], e: '🍵' }
  ], [
    { stamm: 'duft', words: ['Duft', 'duften', 'Durst', 'Rosenduft'], ok: [0, 1, 3] },
    { stamm: 'wachs', words: ['wachsen', 'gewachsen', 'waschen', 'Gewächs'], ok: [0, 1, 3] },
    { stamm: 'trock', words: ['trocken', 'Trommel', 'trocknen', 'Trockengestell'], ok: [0, 2, 3] },
    { stamm: 'garten', words: ['Karte', 'Garten', 'Gärtnerin', 'Kräutergarten'], ok: [1, 2, 3] },
    { stamm: 'pflück', words: ['pflücken', 'gepflückt', 'Pflückkorb', 'Pflaume'], ok: [0, 1, 2] }
  ], [
    { stamm: 'heil', words: ['heilen', 'Heilkraut', 'heiß', 'heilsam', 'Heilpflanze', 'Heimweg'], ok: [0, 1, 3, 4] },
    { stamm: 'bind', words: ['binden', 'Biene', 'Bindfaden', 'verbinden', 'bitten', 'Kranzbinderin'], ok: [0, 2, 3, 5] },
    { stamm: 'samen', words: ['Samen', 'sammeln', 'Samenkorn', 'Blumensamen', 'Salat', 'Samentüte'], ok: [0, 2, 3, 5] },
    { stamm: 'schatt', words: ['Schatten', 'schattig', 'Schatz', 'Baumschatten', 'Schaf', 'beschatten'], ok: [0, 1, 3, 5] },
    { stamm: 'blüh', words: ['blühen', 'blau', 'Blüte', 'verblüht', 'Brühe', 'Blütenstaub'], ok: [0, 2, 3, 5] }
  ]);

  /* ---- b: Die Kräutersträuße ---- */
  add('tu', 'wk_so09b', [
    { s: 'Tipp auf die Kamille.',
      things: [{ id: 'rose', e: '🌹', label: 'Rose' }, { id: 'kamille', e: '🌼', label: 'Kamille' }, { id: 'pilz', e: '🍄', label: 'Pilz' }], ans: { tap: 'kamille' } },
    { s: 'Leg die Minze in den Korb.',
      things: [{ id: 'minze', e: '🌿', label: 'Minze' }, { id: 'schuh', e: '👟', label: 'Schuh' }],
      targets: [{ id: 'hut', e: '👒', label: 'Hut' }, { id: 'korb', e: '🧺', label: 'Korb' }], ans: { drag: 'minze', to: 'korb' } },
    { s: 'Tipp auf die Biene.',
      things: [{ id: 'kaefer', e: '🐞', label: 'Käfer' }, { id: 'falter', e: '🦋', label: 'Falter' }, { id: 'biene', e: '🐝', label: 'Biene' }], ans: { tap: 'biene' } },
    { s: 'Leg die Rose auf den Teller.',
      things: [{ id: 'schnecke', e: '🐌', label: 'Schnecke' }, { id: 'rose', e: '🌹', label: 'Rose' }],
      targets: [{ id: 'teller', e: '🍽️', label: 'Teller' }, { id: 'korb', e: '🧺', label: 'Korb' }], ans: { drag: 'rose', to: 'teller' } },
    { s: 'Tipp auf den Strauß.',
      things: [{ id: 'strauss', e: '💐', label: 'Strauß' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'blatt', e: '🍃', label: 'Blatt' }], ans: { tap: 'strauss' } }
  ], [
    { s: 'Tipp auf die kleine Blume, nicht auf die große.',
      things: [{ id: 'gross', e: '🌼', label: 'Blume', size: 1.3 }, { id: 'hase', e: '🐇', label: 'Hase' }, { id: 'klein', e: '🌼', label: 'Blume', size: 0.7 }], ans: { tap: 'klein' } },
    { s: 'Bring die Schere zum Strauß.',
      things: [{ id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'schere', e: '✂️', label: 'Schere' }],
      targets: [{ id: 'strauss', e: '💐', label: 'Strauß' }, { id: 'hund', e: '🐕', label: 'Hund' }], ans: { drag: 'schere', to: 'strauss' } },
    { s: 'Der Hase hat Hunger. Gib ihm den Klee.',
      things: [{ id: 'klee', e: '☘️', label: 'Klee' }, { id: 'schere', e: '✂️', label: 'Schere' }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'hase', e: '🐇', label: 'Hase' }], ans: { drag: 'klee', to: 'hase' } },
    { s: 'Tipp auf die gelbe Blume.',
      things: [{ id: 'rose', e: '🌹', label: 'Rose' }, { id: 'kirsch', e: '🌸', label: 'Kirschblüte' }, { id: 'sonne', e: '🌻', label: 'Sonnenblume' }], ans: { tap: 'sonne' } },
    { s: 'Leg die Kamille in den Korb, nicht die Minze.',
      things: [{ id: 'minze', e: '🌿', label: 'Minze' }, { id: 'kamille', e: '🌼', label: 'Kamille' }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'hut', e: '👒', label: 'Hut' }], ans: { drag: 'kamille', to: 'korb' } }
  ], [
    { s: 'Die Sträuße sollen im Schatten trocknen. Bring den Strauß unter den Baum, nicht in die Sonne.',
      things: [{ id: 'strauss', e: '💐', label: 'Strauß' }, { id: 'korb', e: '🧺', label: 'Korb' }],
      targets: [{ id: 'sonne', e: '☀️', label: 'Sonne' }, { id: 'baum', e: '🌳', label: 'Baum' }], ans: { drag: 'strauss', to: 'baum' } },
    { s: 'Die Biene sucht Nektar. Im Pilz findet sie keinen. Zieh die Biene zur Blume.',
      things: [{ id: 'biene', e: '🐝', label: 'Biene' }, { id: 'schnecke', e: '🐌', label: 'Schnecke' }],
      targets: [{ id: 'pilz', e: '🍄', label: 'Pilz' }, { id: 'blume', e: '🌸', label: 'Blume' }], ans: { drag: 'biene', to: 'blume' } },
    { s: 'Für den Tee brauchen wir Minze. Leg sie in die Tasse, aber lass die Rose liegen.',
      things: [{ id: 'rose', e: '🌹', label: 'Rose' }, { id: 'minze', e: '🌿', label: 'Minze' }],
      targets: [{ id: 'tasse', e: '☕', label: 'Tasse' }, { id: 'korb', e: '🧺', label: 'Korb' }], ans: { drag: 'minze', to: 'tasse' } },
    { s: 'Drei Sträuße liegen bereit. Agathe möchte zuerst den größten aufhängen. Tipp ihn an.',
      things: [{ id: 'mittel', e: '💐', label: 'Strauß' }, { id: 'gross', e: '💐', label: 'Strauß', size: 1.3 }, { id: 'klein', e: '💐', label: 'Strauß', size: 0.7 }], ans: { tap: 'gross' } },
    { s: 'Die Schnecke frisst gern Salat. Im Kräuterbeet soll sie nicht bleiben. Bring sie zum Salat.',
      things: [{ id: 'kaefer', e: '🐞', label: 'Käfer' }, { id: 'schnecke', e: '🐌', label: 'Schnecke' }],
      targets: [{ id: 'beet', e: '🌿', label: 'Kräuterbeet' }, { id: 'salat', e: '🥬', label: 'Salat' }], ans: { drag: 'schnecke', to: 'salat' } }
  ]);
  add('raus', 'wk_so09b', [
    { words: ['Minze', 'Dill', 'Salbei', 'Hose'], odd: 3, why: 'Die anderen sind Kräuter.' },
    { words: ['Igel', 'Rose', 'Tulpe', 'Kamille'], odd: 0, why: 'Die anderen sind Blumen.' },
    { words: ['Hut', 'Schal', 'Tee', 'Hose'], odd: 2, why: 'Die anderen kann man anziehen.' },
    { words: ['Biene', 'Hase', 'Fliege', 'Hummel'], odd: 1, why: 'Die anderen können fliegen.' },
    { words: ['Nase', 'Ohr', 'Blatt', 'Mund'], odd: 2, why: 'Die anderen gehören zum Kopf.' }
  ], [
    { words: ['Schere', 'Faden', 'Korb', 'Wolke'], odd: 3, why: 'Die anderen brauchen wir beim Kräutersammeln.' },
    { words: ['riechen', 'schmecken', 'rennen', 'tasten'], odd: 2, why: 'Mit den anderen erkundet man Kräuter: mit Nase, Zunge und Fingern.' },
    { words: ['Brot', 'Tee', 'Saft', 'Milch'], odd: 0, why: 'Die anderen kann man trinken.' },
    { words: ['Sonne', 'Salbei', 'Regen', 'Wind'], odd: 1, why: 'Die anderen gehören zum Wetter.' },
    { words: ['Stiel', 'Blatt', 'Stuhl', 'Blüte'], odd: 2, why: 'Die anderen sind Teile einer Pflanze.' }
  ], [
    { words: ['Kamille', 'Gänseblümchen', 'Margerite', 'Brennnessel'], odd: 3, why: 'Die anderen haben weiße Blütenblätter und eine gelbe Mitte.' },
    { words: ['Pfefferminze', 'Fliegenpilz', 'Zitronenmelisse', 'Thymian'], odd: 1, why: 'Die anderen sind Kräuter für Tee. Der Fliegenpilz ist giftig.' },
    { words: ['schwimmen', 'pflücken', 'bündeln', 'trocknen'], odd: 0, why: 'Die anderen gehören zum Kräuterstrauß: pflücken, bündeln, trocknen.' },
    { words: ['Lavendel', 'Veilchen', 'Löwenzahn', 'Flieder'], odd: 2, why: 'Die anderen blühen lila. Der Löwenzahn blüht gelb.' },
    { words: ['Schmetterling', 'Hummel', 'Marienkäfer', 'Regenwurm'], odd: 3, why: 'Die anderen können fliegen. Der Regenwurm kriecht durch die Erde.' }
  ]);

  /* ---- c: Die Kamillenwiese ---- */
  add('ieei', 'wk_so09c', [
    { w: 'Wie|se' }, { w: 'Bie|ne' }, { w: 'Stiel' }, { w: 'weiß' }, { w: 'klein' }, { w: 'lei|se' }
  ], [
    { w: 'Ka|mil|len|wie|se' }, { w: 'rie|chen' }, { w: 'flie|gen' }, { w: 'Sal|bei' }, { w: 'hei|len' }, { w: 'zei|gen' }
  ], [
    { w: 'Wie|sen|schaum|kraut' }, { w: 'nie|sen' }, { w: 'Wie|sen|rand' }, { w: 'Heil|pflan|ze' }, { w: 'Breit|we|ge|rich' }, { w: 'ein|sam|meln' }
  ]);
  add('raetsel', 'wk_so09c', [
    { lines: ['Ich bin weiß und gelb.', 'Ich rieche nach Apfel.', 'Aus mir macht man Tee.'], opts: [{ t: 'Kamille', e: '🌼' }, { t: 'Rose', e: '🌹' }, { t: 'Pilz', e: '🍄' }], ok: 0 },
    { lines: ['Ich habe lange Ohren.', 'Ich hoppele über die Wiese.'], opts: [{ t: 'Igel', e: '🦔' }, { t: 'Hase', e: '🐇' }, { t: 'Kuh', e: '🐄' }], ok: 1 },
    { lines: ['Ich habe bunte Flügel.', 'Ich trinke aus Blüten.'], opts: [{ t: 'Schnecke', e: '🐌' }, { t: 'Maus', e: '🐭' }, { t: 'Schmetterling', e: '🦋' }], ok: 2 },
    { lines: ['Ich bin gelb und schwarz.', 'Ich summe.', 'Ich mache Honig.'], opts: [{ t: 'Käfer', e: '🐞' }, { t: 'Fisch', e: '🐟' }, { t: 'Biene', e: '🐝' }], ok: 2 },
    { lines: ['Ich bin grün und dünn.', 'Ich zirpe im Gras.'], opts: [{ t: 'Hase', e: '🐇' }, { t: 'Grille', e: '🦗' }, { t: 'Ente', e: '🦆' }], ok: 1 }
  ], [
    { lines: ['Ich wachse im Garten und auf der Wiese.', 'Meine Blätter duften frisch und kühl.', 'Man macht Tee aus mir.'], opts: [{ t: 'Minze', e: '🌿' }, { t: 'Kaktus', e: '🌵' }, { t: 'Kartoffel', e: '🥔' }], ok: 0 },
    { lines: ['Ich stehe am Tag hoch am Himmel.', 'Ich bin rund und gelb und mache alles warm.', 'Die Kamille sieht mir ein bisschen ähnlich.'], opts: [{ t: 'Mond', e: '🌙' }, { t: 'Sonne', e: '☀️' }, { t: 'Stern', e: '⭐' }], ok: 1 },
    { lines: ['Ich habe feine Härchen an den Blättern.', 'Wer mich anfasst, dem brennt die Haut.', 'Trotzdem kann man Tee aus mir kochen.'], opts: [{ t: 'Klee', e: '☘️' }, { t: 'Gänseblümchen', e: '🌼' }, { t: 'Brennnessel', e: '🌿' }], ok: 2 },
    { lines: ['Ich bin klein und weiß.', 'Ich wohne im Rasen und öffne mich am Morgen.', 'Kinder flechten Kränze aus mir.'], opts: [{ t: 'Gänseblümchen', e: '🌼' }, { t: 'Mohn', e: '🌺' }, { t: 'Löwenzahn', e: '🌻' }], ok: 0 },
    { lines: ['Ich bin ein Vogel und singe hoch in der Luft.', 'Mein Nest baue ich auf dem Boden der Wiese.'], opts: [{ t: 'Ente', e: '🦆' }, { t: 'Lerche', e: '🐦' }, { t: 'Eule', e: '🦉' }], ok: 1 }
  ], [
    { lines: ['Meine Blüten sind lila und stehen in langen Ähren.', 'Ich dufte so stark, dass man mich in Säckchen in den Schrank legt.', 'Dort vertreibe ich die Motten.'], opts: [{ t: 'Löwenzahn', e: '🌻' }, { t: 'Lavendel', e: '🌸' }, { t: 'Kamille', e: '🌼' }], ok: 1 },
    { lines: ['Ich bin ein Tier und schlafe am Tag.', 'In der Dämmerung flattere ich über die Wiese.', 'Beim Schlafen hänge ich mit dem Kopf nach unten.'], opts: [{ t: 'Fledermaus', e: '🦇' }, { t: 'Taube', e: '🕊️' }, { t: 'Hase', e: '🐇' }], ok: 0 },
    { lines: ['Meine Blüten sind orange wie kleine Sonnen.', 'Aus mir kocht man eine Salbe für wunde Haut.', 'In meinem Namen steckt ein Ring.'], opts: [{ t: 'Mohn', e: '🌺' }, { t: 'Veilchen', e: '🌸' }, { t: 'Ringelblume', e: '🏵️' }], ok: 2 },
    { lines: ['Ich wachse überall am Wegrand.', 'Meine Blätter sind lang und schmal wie Spitzen.', 'Mein Saft hilft, wenn eine Mücke gestochen hat.'], opts: [{ t: 'Sonnenblume', e: '🌻' }, { t: 'Spitzwegerich', e: '🌿' }, { t: 'Rose', e: '🌹' }], ok: 1 },
    { lines: ['Am Morgen glitzere ich auf jedem Halm.', 'Wenn die Sonne kommt, verschwinde ich.', 'Ich bin nass, aber ich falle nicht vom Himmel.'], opts: [{ t: 'Tau', e: '💧' }, { t: 'Schnee', e: '❄️' }, { t: 'Regen', e: '🌧️' }], ok: 0 }
  ]);

  /* ---- d: Die Kräuterhütte ---- */
  add('rezept', 'wk_so09d', [
    { title: 'Minztee', text: 'Wir brauchen Minze und Wasser.',
      things: [{ id: 'minze', e: '🌿', label: 'Minze' }, { id: 'brot', e: '🍞', label: 'Brot' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'ei', e: '🥚', label: 'Ei' }], need: ['minze', 'wasser'] },
    { title: 'Kräuterbrot', text: 'Wir brauchen Brot, Butter und Kräuter.',
      things: [{ id: 'honig', e: '🍯', label: 'Honig' }, { id: 'brot', e: '🍞', label: 'Brot' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'kraeuter', e: '🌿', label: 'Kräuter' }, { id: 'apfel', e: '🍎', label: 'Apfel' }], need: ['brot', 'butter', 'kraeuter'] },
    { title: 'Kamillentee', text: 'Wir brauchen Kamille und heißes Wasser.',
      things: [{ id: 'kamille', e: '🌼', label: 'Kamille' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'ei', e: '🥚', label: 'Ei' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffel' }], need: ['kamille', 'wasser'] },
    { title: 'Quark mit Schnittlauch', text: 'Wir brauchen Quark und Schnittlauch.',
      things: [{ id: 'beeren', e: '🍓', label: 'Beeren' }, { id: 'quark', e: '🥣', label: 'Quark' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'schnitt', e: '🌿', label: 'Schnittlauch' }, { id: 'apfel', e: '🍎', label: 'Apfel' }], need: ['quark', 'schnitt'] },
    { title: 'Salbeitee mit Honig', text: 'Wir brauchen Salbei, Wasser und Honig.',
      things: [{ id: 'salbei', e: '🌿', label: 'Salbei' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'brot', e: '🍞', label: 'Brot' }], need: ['salbei', 'wasser', 'honig'] }
  ], [
    { title: 'Kräuterquark', text: 'In den Quark rühren wir Schnittlauch, Petersilie und eine Prise Salz.',
      things: [{ id: 'quark', e: '🥣', label: 'Quark' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'schnitt', e: '🌿', label: 'Schnittlauch' }, { id: 'peter', e: '🌱', label: 'Petersilie' }, { id: 'beeren', e: '🍓', label: 'Beeren' }, { id: 'salz', e: '🧂', label: 'Salz' }], need: ['quark', 'schnitt', 'peter', 'salz'] },
    { title: 'Kräuterbutter', text: 'Wir mischen weiche Butter mit Kräutern und etwas Salz.',
      things: [{ id: 'honig', e: '🍯', label: 'Honig' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'kraeuter', e: '🌿', label: 'Kräuter' }, { id: 'salz', e: '🧂', label: 'Salz' }], need: ['butter', 'kraeuter', 'salz'] },
    { title: 'Melissenlimonade', text: 'In den Krug kommen Wasser, Zitrone, Melisse und ein Löffel Honig.',
      things: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'melisse', e: '🌿', label: 'Melisse' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'honig', e: '🍯', label: 'Honig' }], need: ['wasser', 'zitrone', 'melisse', 'honig'] },
    { title: 'Blütenbrot', text: 'Auf das Brot streichen wir Butter. Obenauf legen wir Gänseblümchen.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'wurst', e: '🌭', label: 'Würstchen' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'ei', e: '🥚', label: 'Ei' }, { id: 'blueten', e: '🌼', label: 'Gänseblümchen' }], need: ['brot', 'butter', 'blueten'] }
  ], [
    { title: 'Agathes Abendtee', text: 'Für den Abendtee nimmt Agathe Kamille, Melisse und eine Blüte Lavendel. Die Pfefferminze lässt sie weg, denn die macht munter.',
      things: [{ id: 'minze', e: '🌿', label: 'Pfefferminze' }, { id: 'kamille', e: '🌼', label: 'Kamille' }, { id: 'melisse', e: '🍃', label: 'Melisse' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'lavendel', e: '🌸', label: 'Lavendel' }, { id: 'salz', e: '🧂', label: 'Salz' }], need: ['kamille', 'melisse', 'lavendel'] },
    { title: 'Ringelblumensalbe', text: 'Agathe erwärmt Öl in einem Topf und gibt Ringelblumen hinein. Später rührt sie etwas Bienenwachs dazu, damit die Salbe fest wird.',
      things: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'oel', e: '🧴', label: 'Öl' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'blueten', e: '🏵️', label: 'Ringelblumen' }, { id: 'wachs', e: '🕯️', label: 'Bienenwachs' }, { id: 'mehl', e: '🌾', label: 'Mehl' }], need: ['oel', 'blueten', 'wachs'] },
    { title: 'Kräutersalz', text: 'Wir hacken Rosmarin, Thymian und Salbei ganz fein. Dann mischen wir sie mit grobem Salz und lassen alles trocknen. Zucker kommt nicht hinein.',
      things: [{ id: 'rosmarin', e: '🌿', label: 'Rosmarin' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'thymian', e: '🌱', label: 'Thymian' }, { id: 'salbei', e: '🍃', label: 'Salbei' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'salz', e: '🧂', label: 'Salz' }], need: ['rosmarin', 'thymian', 'salbei', 'salz'] },
    { title: 'Brennnesselsuppe', text: 'Mit Handschuhen pflücken wir junge Brennnesseln. Dazu kommen Kartoffeln, eine Zwiebel und Wasser in den Topf. Zum Schluss rühren wir einen Löffel Sahne hinein.',
      things: [{ id: 'nessel', e: '🌿', label: 'Brennnesseln' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }, { id: 'beeren', e: '🍓', label: 'Beeren' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'sahne', e: '🥛', label: 'Sahne' }], need: ['nessel', 'kartoffel', 'zwiebel', 'wasser', 'sahne'] }
  ]);
  add('dialog', 'wk_so09d', [
    { figs: [{ t: 'Kräuterfrau', e: '👵' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Was riecht hier so gut?', f: 1 }, { s: 'Das ist meine Minze.', f: 0 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Hase', e: '🐇' }], lines: [{ s: 'Hallo, Hase! Magst du Klee?', f: 0 }, { s: 'Ja, Klee ist mein Lieblingsessen!', f: 1 }] },
    { figs: [{ t: 'Kräuterfrau', e: '👵' }, { t: 'Biene', e: '🐝' }], lines: [{ s: 'Summ, summ, ich mag den Lavendel.', f: 1 }, { s: 'Dann flieg nur hin, kleine Biene.', f: 0 }] },
    { figs: [{ t: 'Marei', e: '👧' }, { t: 'Kräuterfrau', e: '👵' }], lines: [{ s: 'Agathe, ist der Tee schon heiß?', f: 0 }, { s: 'Ja, Marei, er dampft schon.', f: 1 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Mama', e: '👩' }], lines: [{ s: 'Mama, ich bringe dir Kamille.', f: 0 }, { s: 'Danke, mein Schatz!', f: 1 }] }
  ], [
    { figs: [{ t: 'Kräuterfrau', e: '👵' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Darf ich die Minze pflücken?', f: 1 }, { s: 'Ja, aber nur die oberen Blätter.', f: 0 }, { s: 'Dann wächst sie wieder nach, oder?', f: 1 }] },
    { figs: [{ t: 'Till', e: '👦' }, { t: 'Marei', e: '👧' }], lines: [{ s: 'Ich habe einen Strauß Kamille gebunden.', f: 0 }, { s: 'Zeig mal! Der ist schön geworden, Till.', f: 1 }, { s: 'Den schenke ich dir, Marei.', f: 0 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Opa', e: '👴' }], lines: [{ s: 'Opa, mein Hals kratzt so.', f: 0 }, { s: 'Dann koche ich dir einen Salbeitee.', f: 1 }, { s: 'Mit Honig, bitte!', f: 0 }] },
    { figs: [{ t: 'Kräuterfrau', e: '👵' }, { t: 'Schnecke', e: '🐌' }], lines: [{ s: 'Wer frisst denn meinen Salat?', f: 0 }, { s: 'Ich war es. Er war so schön grün.', f: 1 }, { s: 'Dann kriech bitte ein Beet weiter.', f: 0 }] },
    { figs: [{ t: 'Marei', e: '👧' }, { t: 'Kräuterfrau', e: '👵' }], lines: [{ s: 'Warum hängst du die Sträuße verkehrt herum auf?', f: 0 }, { s: 'So bleibt der Duft in den Blüten.', f: 1 }, { s: 'Das mache ich zu Hause auch so.', f: 0 }] }
  ], [
    { figs: [{ t: 'Kräuterfrau', e: '👵' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Riechst du den Unterschied zwischen Minze und Melisse?', f: 0 }, { s: 'Die Minze ist scharf und kühl, die Melisse riecht nach Zitrone.', f: 1 }, { s: 'Du hast eine feine Nase, mein Kind.', f: 0 }] },
    { figs: [{ t: 'Till', e: '👦' }, { t: 'Kräuterfrau', e: '👵' }, { t: 'Marei', e: '👧' }], lines: [{ s: 'Ich habe eine Brennnessel angefasst, und jetzt brennt meine Hand!', f: 0 }, { s: 'Reib ein Blatt Spitzwegerich darauf, das kühlt.', f: 1 }, { s: 'Ich habe welchen am Weg gesehen, Till. Ich hole ihn dir.', f: 2 }] },
    { figs: [{ t: 'Kräuterfrau', e: '👵' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Mitte August binde ich immer einen großen Kräuterbuschen.', f: 0 }, { s: 'Was machst du denn damit?', f: 1 }, { s: 'Ich trockne ihn und hänge ihn den ganzen Winter in die Stube.', f: 0 }, { s: 'Dann duftet die Stube nach Sommer, auch wenn es schneit.', f: 1 }] },
    { figs: [{ t: 'Biene', e: '🐝' }, { t: 'Schmetterling', e: '🦋' }], lines: [{ s: 'Ich sammle Nektar und trage ihn heim in den Stock.', f: 0 }, { s: 'Ich trinke nur ein wenig und flattere dann weiter.', f: 1 }, { s: 'Aus meinem Nektar wird im Stock süßer Honig.', f: 0 }, { s: 'Und meine bunten Flügel trocknen in der Sonne.', f: 1 }] },
    { figs: [{ t: 'Marei', e: '👧' }, { t: 'Kräuterfrau', e: '👵' }], lines: [{ s: 'Warum pflückst du nie die ganze Pflanze ab?', f: 0 }, { s: 'Ein Teil bleibt immer stehen, für die Bienen und für das nächste Jahr.', f: 1 }, { s: 'Dann blüht die Wiese im nächsten Sommer wieder so schön.', f: 0 }] }
  ]);

  C.story.push({ id: 'wk_so09k1', sheet: 'wk_so09', title: 'Die Kräuterkörbe', need: 0,
    text: 'Ende Juli ist es heiß, und die Luft über der Wiese flimmert. {name}, Marei und Till wandern zur Hütte der Kräuterfrau Agathe. Vor der Tür dampft ein Kessel, und es duftet nach Minze. Agathe gibt jedem Kind einen kleinen Korb. „Pflückt immer nur ein wenig von jeder Pflanze“, sagt sie, „dann bleibt genug für die Bienen.“ Till findet Salbei mit weichen, grauen Blättern. Marei pflückt Kamille, bis ihr Korb wie ein Apfel duftet.' });
  C.story.push({ id: 'wk_so09k2', sheet: 'wk_so09', title: 'Sträuße für den Winter', need: 4,
    text: 'Am Holzgestell binden die Kinder ihre Kräuter zu kleinen Sträußen. Agathe zeigt, wie man den Faden zweimal herumwickelt und fest verknotet. Dann hängen alle Sträuße kopfüber im Schatten, wie Glocken ohne Klang. „In ein paar Wochen raschelt ihr“, sagt {name} leise zu ihnen. Am Abend schenkt Agathe Marei eine getrocknete Kamillenblüte vom letzten Sommer. Sie ist klein und leicht und riecht noch immer nach Sonne. Zu Hause legt Marei sie behutsam ins Sommerglas, und Till schraubt den Deckel zu.' });
})(window.L = window.L || {});
