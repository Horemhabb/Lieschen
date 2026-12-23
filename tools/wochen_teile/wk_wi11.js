/* Lieschen – Wochenkreis Winter, Woche 11 (9.–15.2.): Fasching – Masken und Narren.
 * Orte (Namen gehören zu den gerenderten Bildern): a Die Narrenbühne, b Die Maskenwerkstatt, c Der Krapfenstand, d Die Musikanten.
 * Roter Faden: {name} bastelt eine Eulenmaske (eine Eule sieht auch im Dunkeln) und hilft, mit Musik den Winter auszutreiben.
 * Aufgaben-ids: <ortid>_<form><nr>, fortlaufend je Ort und Form (neue Aufgaben nur hinten anhängen).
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
  function M(id, e, label, size) { var o = { id: id, e: e, label: label }; if (size) o.size = size; return o; }

  C.sheets.push({ id: 'wk_wi11', name: 'Fasching', book: 'Winter', season: 'winter', week: 11, color: '#b5553f' });
  C.wochen.wk_wi11 = {
    thema: 'Fasching: Masken und Narren',
    gruss: 'Diese Woche ist Fasching. Wir basteln Masken, spielen Theater und treiben mit Trommeln den Winter aus.',
    vorschau: 'Bald ist Fasching. Dann gibt es Masken, Krapfen und fröhliche Musik.',
    spruch: ['Trommel, Pfeife, Schellenklang,', 'der Winter ist schon viel zu lang.', 'Wir ziehn mit Masken durch den Schnee', 'und rufen: Winter, Winter, geh!'],
    fund: { e: '🎭', t: 'Maske' },
    szene: 'Faschingstag im Schnee unter blauem Himmel mit Sonne und Wolken: vorn die Narrenbühne mit rotem Vorhang, zwei Narren mit spitzen Mützen und drei Kinder davor, in der Mitte die Maskenwerkstatt mit Eulen- und Katzenmaske auf dem Tisch, bunten Tüchern am Gestell, der Maskenmacherin mit rotem Hut, einem Kind und einem Schneemann, links der Krapfenstand mit rot-gelb gestreiftem Dach, oben die Musikanten mit Trommel unter bunten Wimpelketten. Verschneite Tannen und kleine Häuser.'
  };

  C.places.push(
    { id: 'wk_wi11a', sheet: 'wk_wi11', name: 'Die Narrenbühne', acc: 'die Narrenbühne', to: 'zur Narrenbühne', dat: 'der Narrenbühne',
      unlock: 0, color: '#b5503c', mix: { dialog: 3, puzzle: 3 },
      intro: 'Auf der kleinen Bühne mit dem roten Vorhang stehen zwei Narren mit spitzen Mützen. Sie spielen ein lustiges Stück. Drei Kinder sitzen davor und schauen gespannt zu.',
      outdoor: [
        'Such draußen einen Baumstumpf, eine Mauer oder eine Stufe und mach daraus deine Bühne.',
        'Lauf draußen wie ein Narr: mit großen, wackeligen Schritten und schlenkernden Armen.',
        'Spielt Spiegel: Einer macht eine Bewegung vor, der andere macht sie genau nach.',
        'Ruf draußen: Hört her, hört her! Wie weit trägt deine Stimme in der kalten Luft?'
      ],
      hands: [
        'Bau aus einem Tuch und zwei Stühlen eine Bühne mit Vorhang.',
        'Zieh eine Socke über die Hand und lass sie als Handpuppe sprechen.',
        'Mach drei Gesichter hintereinander: ein frohes, ein müdes und ein staunendes.'
      ],
      bild: 'Eine kleine Holzbühne mit rotem Vorhang, darauf zwei Narren mit spitzen Mützen in Rot und Gelb, davor drei Kinder als Holzfiguren.' },
    { id: 'wk_wi11b', sheet: 'wk_wi11', name: 'Die Maskenwerkstatt', acc: 'die Maskenwerkstatt', to: 'zur Maskenwerkstatt', dat: 'der Maskenwerkstatt',
      unlock: 1, color: '#9a6f9c', mix: { tu: 3, raus: 3 },
      intro: 'Auf dem Werktisch liegen zwei fertige Masken: eine Eule und eine Katze. Am Gestell hängen bunte Tücher. Die Maskenmacherin mit dem roten Hut zeigt einem Kind, wie man eine Maske bemalt.',
      outdoor: [
        'Such draußen ein Tier und schau es dir genau an. Was für eine Maske könnte man daraus machen?',
        'Sammle Federn, Blätter oder kleine Zapfen, mit denen man eine Maske schmücken kann.',
        'Bau einen kleinen Schneemann und leg ihm ein lustiges Gesicht aus Steinen und Zweigen.',
        'Schleich draußen wie eine Katze und flieg dann mit ausgebreiteten Armen wie eine Eule.'
      ],
      hands: [
        'Schneide mit einem Erwachsenen aus Pappe eine Maske mit zwei Augenlöchern.',
        'Bemal deine Maske mit Wasserfarben in deinen liebsten Farben.',
        'Leg dir ein Tuch um die Schultern und spiel das Tier, das deine Maske zeigt.'
      ],
      bild: 'Ein Werktisch mit einer Eulenmaske und einer Katzenmaske, dahinter ein Gestell mit bunten Tüchern, davor die Maskenmacherin mit rotem Hut, ein Kind und ein kleiner Schneemann.' },
    { id: 'wk_wi11c', sheet: 'wk_wi11', name: 'Der Krapfenstand', acc: 'den Krapfenstand', to: 'zum Krapfenstand', dat: 'dem Krapfenstand',
      unlock: 3, color: '#c79a3e', mix: { brief: 2, anlaut: 4 },
      intro: 'Unter dem rot-gelb gestreiften Dach duftet es nach frischen Krapfen. Sie sind rund und weich und mit Puderzucker bestreut. Ein Kind mit gelber Mütze schaut schon sehnsüchtig hinauf.',
      outdoor: [
        'Riech beim Spazierengehen: Duftet es irgendwo nach Gebäck, nach Rauch oder nach Schnee?',
        'Such draußen Dinge, die so rund sind wie ein Krapfen.',
        'Schau, ob du einen Marktstand oder ein Geschäft mit gestreiftem Dach findest.',
        'Schau beim Bäcker ins Schaufenster. Was gibt es dort zum Fasching?'
      ],
      hands: [
        'Roll aus Knete oder Teig kleine runde Krapfen.',
        'Bau aus einem Tuch und zwei Stühlen einen Stand und verkauf deine Knetkrapfen.',
        'Back mit einem Erwachsenen Pfannkuchen und streu Puderzucker darüber.'
      ],
      bild: 'Ein Marktstand mit rot-gelb gestreiftem Dach, auf dem Tisch braune Krapfen, davor ein Kind mit gelber Mütze.' },
    { id: 'wk_wi11d', sheet: 'wk_wi11', name: 'Die Musikanten', acc: 'die Musikanten', to: 'zu den Musikanten', dat: 'den Musikanten',
      unlock: 5, color: '#c9733a', mix: { silben: 4, reim: 3 },
      intro: 'Unter den bunten Wimpeln spielen die Musikanten. Einer trägt eine gelbe Zipfelmütze, der andere einen orangen Hut. Die Trommel ruft: Bum, bum, bum, der Winter soll gehen!',
      outdoor: [
        'Trommle mit zwei Stöcken auf einen Baumstamm, einen Eimer und einen Stein. Wie klingt es jedes Mal?',
        'Zieht draußen mit Topfdeckeln, Löffeln und Rasseln in einem kleinen Umzug ums Haus.',
        'Klatsch beim Gehen bei jedem Schritt in die Hände: links, rechts, links, rechts.',
        'Ruft draußen alle zusammen ganz laut: Winter, Winter, geh nach Haus!'
      ],
      hands: [
        'Füll eine kleine Dose mit Reis oder Erbsen und verschließ sie gut. Fertig ist die Rassel.',
        'Klatsch deinen Namen in Silben: für jede Silbe einmal.',
        'Fädle Papierdreiecke auf eine Schnur. So entsteht eine bunte Wimpelkette.'
      ],
      bild: 'Zwei Musikanten unter einer bunten Wimpelkette, einer mit gelber Zipfelmütze und einer mit orangem Hut, davor eine rote Trommel.' }
  );

  /* ---- Die Narrenbühne: Wer sagt was? und Sätze legen ---- */
  put('dialog', 'wk_wi11a', [
    { figs: [T('Narr', '🤹'), T('Kind', '🧒')], lines: [{ s: 'Ich habe eine Mütze mit Glöckchen.', f: 0 }, { s: 'Und ich sitze vor der Bühne.', f: 1 }] },
    { figs: [T('Eule', '🦉'), T('Maus', '🐭')], lines: [{ s: 'Schuhu! Ich fliege in der Nacht.', f: 0 }, { s: 'Piep! Ich laufe schnell in mein Loch.', f: 1 }] },
    { figs: [T('König', '🤴'), T('Narr', '🤹')], lines: [{ s: 'Ich trage eine goldene Krone.', f: 0 }, { s: 'Und ich mache einen Purzelbaum.', f: 1 }] },
    { figs: [T('Kind', '👧'), T('Mama', '👩')], lines: [{ s: 'Mama, schau, ich bin eine Katze!', f: 0 }, { s: 'Oh, eine Katze! Möchtest du Milch?', f: 1 }] },
    { figs: [T('Hase', '🐇'), T('Igel', '🦔')], lines: [{ s: 'Ich habe lange Beine und renne los.', f: 0 }, { s: 'Ich bin schon da!', f: 1 }] }
  ], [
    { figs: [T('Narr', '🤹'), T('König', '🤴')],
      lines: [{ s: 'König, warum schaust du so traurig?', f: 0 }, { s: 'Mein Schloss ist so still und grau.', f: 1 }, { s: 'Dann schlage ich einen Purzelbaum für dich!', f: 0 }] },
    { figs: [T('Prinzessin', '👸'), T('Drache', '🐉')],
      lines: [{ s: 'Drache, bist du gefährlich?', f: 0 }, { s: 'Nein, ich bin nur ein Faschingsdrache aus Pappe.', f: 1 }, { s: 'Dann darfst du mit mir tanzen!', f: 0 }] },
    { figs: [T('Kind', '🧒'), T('Narr', '🤹')],
      lines: [{ s: 'Wie heißt euer Theaterstück?', f: 0 }, { s: 'Es heißt: Der Narr und der Winter.', f: 1 }, { s: 'Darf ich auch mitspielen?', f: 0 }] },
    { figs: [T('Winter', '❄️'), T('Sonne', '☀️')],
      lines: [{ s: 'Ich bleibe noch lange hier!', f: 0 }, { s: 'Nein, Winter, deine Zeit ist bald vorbei.', f: 1 }, { s: 'Ach, dann schicke ich noch einmal Schnee.', f: 0 }] },
    { figs: [T('Hund', '🐕'), T('Katze', '🐱')],
      lines: [{ s: 'Wau! Wer bist du denn?', f: 0 }, { s: 'Miau, ich bin eine Katze aus Pappe.', f: 1 }, { s: 'Dann jage ich dich heute nicht.', f: 0 }] }
  ], [
    { figs: [T('Narr', '🤹'), T('König', '🤴')],
      lines: [{ s: 'Majestät, im ganzen Land liegt noch Schnee.', f: 0 }, { s: 'Ich weiß, Narr. Der Winter will einfach nicht gehen.', f: 1 }, { s: 'Wir müssen ihn mit Musik und Lärm vertreiben!', f: 0 }, { s: 'Gut, dann ruf alle Musikanten zusammen.', f: 1 }] },
    { figs: [T('Prinzessin', '👸'), T('Narr', '🤹')],
      lines: [{ s: 'Narr, warum trägst du Glöckchen an der Mütze?', f: 0 }, { s: 'Damit jeder hört, wenn ich komme, Prinzessin.', f: 1 }, { s: 'Kannst du auch einmal leise sein?', f: 0 }, { s: 'Nur wenn ich schlafe, und das tue ich selten.', f: 1 }] },
    { figs: [T('Winter', '❄️'), T('Frühling', '🌷')],
      lines: [{ s: 'Wer klopft da so leise an meine Tür?', f: 0 }, { s: 'Ich bin es, der Frühling. Ich bringe die ersten Blumen.', f: 1 }, { s: 'Aber meine Schneedecke ist doch noch dick.', f: 0 }, { s: 'Warte nur, die Sonne wird sie bald schmelzen.', f: 1 }] },
    { figs: [T('Großmutter', '👵'), T('Kind', '🧒')],
      lines: [{ s: 'Großmutter, sind die Narren auf der Bühne echt?', f: 1 }, { s: 'Nein, das sind Kinder aus dem Dorf in Kostümen.', f: 0 }, { s: 'Dann will ich nächstes Jahr auch mitspielen!', f: 1 }, { s: 'Gut, dann nähe ich dir eine Mütze mit Glöckchen.', f: 0 }] },
    { figs: [T('Narr', '🤹'), T('Eule', '🦉'), T('Katze', '🐱')],
      lines: [{ s: 'Ihr beiden, warum seid ihr so still?', f: 0 }, { s: 'Schuhu, ich warte auf die Nacht.', f: 1 }, { s: 'Und ich warte auf eine Maus.', f: 2 }, { s: 'Dann spiele ich die Maus, und das Stück beginnt!', f: 0 }] }
  ]);
  put('puzzle', 'wk_wi11a', [
    { s: 'Der Narr lacht.', chunks: ['Der', 'Narr', 'lacht.'] },
    { s: 'Die Bühne ist rot.', chunks: ['Die', 'Bühne', 'ist', 'rot.'] },
    { s: 'Wir spielen Theater.', chunks: ['Wir', 'spielen', 'Theater.'] },
    { s: 'Der Vorhang geht auf.', chunks: ['Der', 'Vorhang', 'geht', 'auf.'] },
    { s: 'Alle Kinder klatschen.', chunks: ['Alle', 'Kinder', 'klatschen.'] }
  ], [
    { s: 'Der Narr trägt eine Mütze mit Glöckchen.', chunks: ['Der Narr', 'trägt', 'eine Mütze', 'mit Glöckchen.'] },
    { s: 'Hinter dem Vorhang warten die Spieler.', chunks: ['Hinter dem Vorhang', 'warten', 'die Spieler.'] },
    { s: 'Die Kinder sitzen vor der Bühne.', chunks: ['Die Kinder', 'sitzen', 'vor der', 'Bühne.'] },
    { s: 'Am Ende verbeugen sich alle Narren.', chunks: ['Am Ende', 'verbeugen sich', 'alle', 'Narren.'] },
    { s: 'Der König sucht seine goldene Krone.', chunks: ['Der König', 'sucht', 'seine goldene', 'Krone.'] }
  ], [
    { s: 'Zum Fasching wollen die Leute den Winter mit Lärm vertreiben.', chunks: ['Zum Fasching', 'wollen die Leute', 'den Winter', 'mit Lärm vertreiben.'] },
    { s: 'Der Narr stolpert über seine eigenen Füße, und alle lachen.', chunks: ['Der Narr', 'stolpert über', 'seine eigenen Füße,', 'und alle lachen.'] },
    { s: 'Wenn der Vorhang aufgeht, wird es vor der Bühne ganz still.', chunks: ['Wenn der Vorhang aufgeht,', 'wird es', 'vor der Bühne', 'ganz still.'] },
    { s: 'Die Kostüme haben die Kinder selbst genäht und bemalt.', chunks: ['Die Kostüme', 'haben die Kinder', 'selbst genäht', 'und bemalt.'] },
    { s: 'Nach dem Stück bekommt jedes Kind einen warmen Krapfen.', chunks: ['Nach dem Stück', 'bekommt', 'jedes Kind', 'einen warmen Krapfen.'] }
  ]);

  /* ---- Die Maskenwerkstatt: Aufträge ausführen und Was passt nicht? ---- */
  put('tu', 'wk_wi11b', [
    { s: 'Tipp auf die Eule.',
      things: [M('eule', '🦉', 'Eule'), M('katze', '🐈', 'Katze'), M('hut', '🎩', 'Hut')], ans: { tap: 'eule' } },
    { s: 'Tipp auf die Katze.',
      things: [M('maus', '🐭', 'Maus'), M('katze', '🐈', 'Katze'), M('hund', '🐕', 'Hund')], ans: { tap: 'katze' } },
    { s: 'Leg den Stern auf die Maske.',
      things: [M('stern', '⭐', 'Stern'), M('apfel', '🍎', 'Apfel')],
      targets: [M('maske', '🎭', 'Maske'), M('korb', '🧺', 'Korb')], ans: { drag: 'stern', to: 'maske' } },
    { s: 'Gib dem Kind den Hut.',
      things: [M('hut', '🎩', 'Hut'), M('schal', '🧣', 'Schal')],
      targets: [M('kind', '🧒', 'Kind'), M('schneemann', '⛄', 'Schneemann')], ans: { drag: 'hut', to: 'kind' } },
    { s: 'Tipp auf die große Maske.',
      things: [M('klein', '🎭', 'Maske', 0.7), M('gross', '🎭', 'Maske', 1.3)], ans: { tap: 'gross' } }
  ], [
    { s: 'Setz dem Schneemann den Hut auf.',
      things: [M('krone', '👑', 'Krone'), M('hut', '🎩', 'Hut')],
      targets: [M('kind', '🧒', 'Kind'), M('schneemann', '⛄', 'Schneemann')], ans: { drag: 'hut', to: 'schneemann' } },
    { s: 'Die Katzenmaske kommt in den Korb.',
      things: [M('eule', '🦉', 'Eulenmaske'), M('katze', '🐱', 'Katzenmaske')],
      targets: [M('korb', '🧺', 'Korb'), M('stuhl', '🪑', 'Stuhl')], ans: { drag: 'katze', to: 'korb' } },
    { s: 'Tipp auf das Tier, das in der Nacht ruft.',
      things: [M('hahn', '🐓', 'Hahn'), M('kuh', '🐄', 'Kuh'), M('eule', '🦉', 'Eule')], ans: { tap: 'eule' } },
    { s: 'Leg den Pinsel zu den Farben.',
      things: [M('pinsel', '🖌️', 'Pinsel'), M('schere', '✂️', 'Schere')],
      targets: [M('farben', '🎨', 'Farben'), M('schuh', '👞', 'Schuh')], ans: { drag: 'pinsel', to: 'farben' } },
    { s: 'Tipp auf das Ding, mit dem man Papier schneidet.',
      things: [M('pinsel', '🖌️', 'Pinsel'), M('loeffel', '🥄', 'Löffel'), M('schere', '✂️', 'Schere')], ans: { tap: 'schere' } }
  ], [
    { s: 'Die Maske braucht noch Augenlöcher. Bring der Maskenmacherin die Schere.',
      things: [M('schere', '✂️', 'Schere'), M('pinsel', '🖌️', 'Pinsel'), M('faden', '🧵', 'Faden')],
      targets: [M('kind', '🧒', 'Kind'), M('frau', '👩‍🎨', 'Maskenmacherin')], ans: { drag: 'schere', to: 'frau' } },
    { s: 'Nicht die Eule, sondern die Katzenmaske soll auf die Bank.',
      things: [M('eule', '🦉', 'Eulenmaske'), M('katze', '🐱', 'Katzenmaske'), M('hut', '🎩', 'Hut')],
      targets: [M('bank', '🪑', 'Bank'), M('korb', '🧺', 'Korb')], ans: { drag: 'katze', to: 'bank' } },
    { s: 'Der Narr hat seine Glöckchen verloren. Gib sie ihm zurück.',
      things: [M('stern', '⭐', 'Stern'), M('gloeckchen', '🔔', 'Glöckchen')],
      targets: [M('koenig', '🤴', 'König'), M('narr', '🤹', 'Narr')], ans: { drag: 'gloeckchen', to: 'narr' } },
    { s: 'Tipp auf die Maske, die kein Tier zeigt.',
      things: [M('eule', '🦉', 'Eulenmaske'), M('katze', '🐱', 'Katzenmaske'), M('sonne', '🌞', 'Sonnenmaske'), M('fuchs', '🦊', 'Fuchsmaske')], ans: { tap: 'sonne' } },
    { s: 'Leg die kleinere der beiden Masken in die Schachtel.',
      things: [M('gross', '🎭', 'Maske', 1.3), M('klein', '🎭', 'Maske', 0.7)],
      targets: [M('korb', '🧺', 'Korb'), M('schachtel', '📦', 'Schachtel')], ans: { drag: 'klein', to: 'schachtel' } }
  ]);
  put('raus', 'wk_wi11b', [
    { words: ['Hut', 'Eule', 'Katze', 'Fuchs'], odd: 0, why: 'Die anderen sind Tiere.' },
    { words: ['grün', 'leise', 'lila', 'rosa'], odd: 1, why: 'Die anderen sind Farben.' },
    { words: ['Hut', 'Mütze', 'Apfel', 'Krone'], odd: 2, why: 'Die anderen trägt man auf dem Kopf.' },
    { words: ['Pinsel', 'Schere', 'Kleber', 'Kuchen'], odd: 3, why: 'Mit den anderen bastelt man.' },
    { words: ['Trommel', 'Gabel', 'Flöte', 'Geige'], odd: 1, why: 'Mit den anderen macht man Musik.' }
  ], [
    { words: ['Maske', 'Kostüm', 'Schminke', 'Schlitten'], odd: 3, why: 'Die anderen braucht man zum Verkleiden.' },
    { words: ['Königin', 'Schneemann', 'Prinz', 'Prinzessin'], odd: 1, why: 'Die anderen wohnen im Märchen in einem Schloss.' },
    { words: ['lachen', 'kichern', 'weinen', 'schmunzeln'], odd: 2, why: 'Bei den anderen ist man fröhlich.' },
    { words: ['Kerze', 'Krapfen', 'Brezel', 'Kuchen'], odd: 0, why: 'Die anderen kann man essen.' },
    { words: ['Papier', 'Pappe', 'Glas', 'Karton'], odd: 2, why: 'Die anderen kann man leicht schneiden und falten.' }
  ], [
    { words: ['Fasching', 'Lichtmess', 'Fastnacht', 'Karneval'], odd: 1, why: 'Die anderen sind Namen für dasselbe Fest. Lichtmess ist ein anderes Fest.' },
    { words: ['Eulenmaske', 'Fuchsmaske', 'Sonnenmaske', 'Katzenmaske'], odd: 2, why: 'Die anderen Masken zeigen ein Tier.' },
    { words: ['Flöte', 'Trommel', 'Pauke', 'Becken'], odd: 0, why: 'Auf die anderen schlägt man. In die Flöte bläst man.' },
    { words: ['Narr', 'Clown', 'Ritter', 'Spaßmacher'], odd: 2, why: 'Die anderen bringen die Leute zum Lachen.' },
    { words: ['Schneeglöckchen', 'Krokus', 'Winterling', 'Tulpe'], odd: 3, why: 'Die anderen blühen oft schon im Februar. Die Tulpe kommt erst später.' }
  ]);

  /* ---- Der Krapfenstand: Briefe und B oder P ---- */
  put('brief', 'wk_wi11c', [
    { from: 'Der Krapfenbäcker', text: 'Hallo {name}! Ich backe Krapfen. Sie sind rund und süß. Komm vorbei!',
      qs: [{ q: 'Was backt der Bäcker?', opts: ['Krapfen', 'Brot', 'Brezeln'], ok: 0 }] },
    { from: 'Die Narren', text: 'Hallo {name}! Heute spielen wir Theater. Komm zur Bühne! Deine Narren',
      qs: [{ q: 'Wohin soll {name} kommen?', opts: ['zum Stall', 'zur Bühne', 'zum See'], ok: 1 }] },
    { from: 'Die Maskenmacherin', text: 'Hallo {name}! Deine Maske ist fertig. Es ist eine Eule. Hol sie ab!',
      qs: [{ q: 'Was für eine Maske ist es?', opts: ['eine Katze', 'ein Fuchs', 'eine Eule'], ok: 2 }] },
    { from: 'Die Großmutter', text: 'Hallo {name}! Ich habe dir eine Mütze genäht. Sie hat ein Glöckchen.',
      qs: [{ q: 'Was hat die Mütze?', opts: ['ein Glöckchen', 'eine Feder', 'einen Stern'], ok: 0 }] },
    { from: 'Die Musikanten', text: 'Hallo {name}! Wir trommeln heute. Bring einen Topf mit!',
      qs: [{ q: 'Was soll {name} mitbringen?', opts: ['einen Ball', 'einen Topf', 'ein Buch'], ok: 1 }] }
  ], [
    { from: 'Der Krapfenbäcker', text: 'Hallo {name}! Am Dienstag ist Fasching. Dann backe ich hundert Krapfen. Einige fülle ich mit Marmelade, andere mit Apfelmus. Hilfst du mir beim Bestreuen mit Zucker?',
      qs: [{ q: 'Wann ist Fasching?', opts: ['am Montag', 'am Dienstag', 'am Sonntag'], ok: 1 },
        { q: 'Wobei soll {name} helfen?', opts: ['beim Bestreuen mit Zucker', 'beim Kneten', 'beim Verkaufen'], ok: 0 }] },
    { from: 'Die Maskenmacherin', text: 'Hallo {name}! Für deine Maske brauchen wir Pappe, Farbe und ein Gummiband. Die Pappe habe ich schon. Bring bitte deine Wasserfarben mit.',
      qs: [{ q: 'Was hat die Maskenmacherin schon?', opts: ['die Pappe', 'die Farben', 'das Gummiband'], ok: 0 },
        { q: 'Was soll {name} mitbringen?', opts: ['Pappe', 'Wasserfarben', 'eine Schere'], ok: 1 }] },
    { from: 'Der Narr', text: 'Hallo {name}! Ich habe meine Mütze mit den Glöckchen verloren. Sie ist rot und gelb. Vielleicht liegt sie hinter der Bühne. Hilfst du mir suchen?',
      qs: [{ q: 'Welche Farben hat die Mütze?', opts: ['rot und gelb', 'blau und grün', 'schwarz und weiß'], ok: 0 },
        { q: 'Wo liegt sie vielleicht?', opts: ['im Schnee', 'hinter der Bühne', 'am Krapfenstand'], ok: 1 }] },
    { from: 'Die Musikanten', text: 'Hallo {name}! Morgen ziehen wir mit Trommeln durch das Dorf. Wir wollen den Winter vertreiben. Wir treffen uns am Brunnen, wenn die Glocke zehnmal schlägt.',
      qs: [{ q: 'Was wollen die Musikanten vertreiben?', opts: ['den Fuchs', 'den Winter', 'die Krähen'], ok: 1 },
        { q: 'Wo treffen sie sich?', opts: ['am Brunnen', 'an der Kirche', 'am Bach'], ok: 0 }] },
    { from: 'Die Nachbarskinder', text: 'Hallo {name}! Wir verkleiden uns als Tiere. Ich bin ein Fuchs, und mein Bruder ist ein Bär. Was möchtest du sein? Komm am Nachmittag zu uns.',
      qs: [{ q: 'Als was verkleidet sich der Bruder?', opts: ['als Fuchs', 'als Bär', 'als Hase'], ok: 1 },
        { q: 'Wann soll {name} kommen?', opts: ['am Morgen', 'am Nachmittag', 'am Abend'], ok: 1 }] }
  ], [
    { from: 'Der Krapfenbäcker', text: 'Hallo {name}! Weißt du, warum man zu Fasching Krapfen backt? Nach dem Fasching beginnt die Fastenzeit. Früher hat man dann wochenlang kaum Fett und nichts Süßes gegessen. Darum wurden vorher die Vorräte an Fett und Mehl verbacken. So entstanden die Krapfen.',
      qs: [{ q: 'Was beginnt nach dem Fasching?', opts: ['der Sommer', 'die Fastenzeit', 'die Schule'], ok: 1 },
        { q: 'Was wurde vorher verbacken?', opts: ['Fett und Mehl', 'Äpfel und Nüsse', 'Honig und Wachs'], ok: 0 }] },
    { from: 'Die Maskenmacherin', text: 'Hallo {name}! Deine Eulenmaske braucht noch Federn. Sammle beim Spazierengehen ein paar Federn, aber nur die, die schon auf dem Boden liegen. Am Samstag kleben wir sie fest. Danach malen wir den Schnabel gelb an.',
      qs: [{ q: 'Welche Federn soll {name} sammeln?', opts: ['nur die auf dem Boden', 'die schönsten vom Vogel', 'die aus dem Kissen'], ok: 0 },
        { q: 'Wann kleben sie die Federn fest?', opts: ['am Freitag', 'am Samstag', 'am Sonntag'], ok: 1 },
        { q: 'Welche Farbe bekommt der Schnabel?', opts: ['rot', 'gelb', 'blau'], ok: 1 }] },
    { from: 'Der alte Narr', text: 'Hallo {name}! Seit vielen Jahren spiele ich am Fasching den Narren. Ich trage eine Kappe mit drei Zipfeln, und an jedem Zipfel hängt ein Glöckchen. In diesem Jahr gebe ich meine Kappe weiter. Ich glaube, du könntest ein guter Narr werden.',
      qs: [{ q: 'Wie viele Zipfel hat die Kappe?', opts: ['zwei', 'drei', 'vier'], ok: 1 },
        { q: 'Was macht der alte Narr in diesem Jahr?', opts: ['Er gibt seine Kappe weiter.', 'Er näht eine neue Kappe.', 'Er verliert seine Kappe.'], ok: 0 }] },
    { from: 'Die Großmutter', text: 'Hallo {name}! Als ich klein war, sind wir zu Fasching mit Rasseln und Kuhglocken durch das Dorf gezogen. Wir haben gerufen: Winter, geh nach Haus! Danach gab es beim Bäcker heiße Milch und Krapfen. So machen wir es dieses Jahr wieder.',
      qs: [{ q: 'Womit sind die Kinder früher durch das Dorf gezogen?', opts: ['mit Laternen', 'mit Rasseln und Kuhglocken', 'mit Schlitten'], ok: 1 },
        { q: 'Was gab es danach?', opts: ['Tee und Brot', 'heiße Milch und Krapfen', 'Suppe und Äpfel'], ok: 1 }] },
    { from: 'Die Musikantin', text: 'Hallo {name}! Unsere Trommel hat ein Loch. Der Schuster flickt es mit einem Stück Leder. Bis Fasching ist sie wieder ganz. Bis dahin üben wir mit Kochtöpfen und Holzlöffeln. Das klingt fast genauso schön.',
      qs: [{ q: 'Wer flickt die Trommel?', opts: ['der Schuster', 'der Bäcker', 'der Schmied'], ok: 0 },
        { q: 'Womit üben sie bis dahin?', opts: ['mit Flöten', 'mit Kochtöpfen und Holzlöffeln', 'mit Glocken'], ok: 1 }] }
  ]);
  // B oder P am Anfang
  put('anlaut', 'wk_wi11c', [
    { w: 'Pauke', e: '🥁' },
    { w: 'Bühne', e: '🎭' },
    { w: 'Pfanne', e: '🍳' },
    { w: 'Becher', e: '🥤' },
    { w: 'Pute', e: '🦃' },
    { w: 'Bein', e: '🦵' }
  ], [
    { w: 'Pfann|ku|chen', e: '🥞' },
    { w: 'Ber|li|ner', e: '🍩' },
    { w: 'Bal|lon', e: '🎈' },
    { w: 'Bon|bon', e: '🍬' },
    { w: 'Papp|na|se', e: '👃' },
    { w: 'Pu|der|zu|cker' }
  ], [
    { s: 'Der Krapfen ist mit _uderzucker bestreut.', w: 'Puderzucker' },
    { s: 'In der Mitte steckt rote _eerenmarmelade.', w: 'Beerenmarmelade' },
    { s: 'Der Bäcker _ackt die Krapfen in heißem Fett.', w: 'backt' },
    { s: 'Wir _usten, weil der Krapfen noch heiß ist.', w: 'pusten' },
    { s: 'Am Stand gibt es auch _unte Bonbons.', w: 'bunte' },
    { s: 'Ein Narr _robiert den ersten Krapfen.', w: 'probiert' }
  ]);

  /* ---- Die Musikanten: Silben klatschen und Reime ---- */
  put('silben', 'wk_wi11d', [
    { w: 'Trom|mel', e: '🥁' },
    { w: 'Gei|ge', e: '🎻' },
    { w: 'Mas|ke', e: '🎭' },
    { w: 'Nar|ren', e: '🤹' },
    { w: 'Wim|pel', e: '🚩' }
  ], [
    { w: 'Trom|pe|te', e: '🎺' },
    { w: 'Kon|fet|ti', e: '🎊' },
    { w: 'Luft|schlan|ge', e: '🎉' },
    { w: 'Fa|schings|zug', e: '🎭' },
    { w: 'Glo|cken|spiel', e: '🔔' }
  ], [
    { w: 'Mu|si|kan|ten', e: '🎺', decoy: 'kon' },
    { w: 'Zip|fel|müt|ze', decoy: 'zap' },
    { w: 'Wim|pel|ket|te', e: '🚩', decoy: 'kat' },
    { w: 'Nar|ren|kap|pe', e: '🤹', decoy: 'kip' },
    { w: 'Fa|schings|krap|fen', e: '🍩', decoy: 'krep' }
  ]);
  put('reim', 'wk_wi11d', [
    { words: ['Hut', 'Hund', 'Mut', 'gut'], odd: 1, rime: 'ut' },
    { words: ['Nase', 'Hase', 'Hose', 'Vase'], odd: 2, rime: 'ase' },
    { words: ['Mantel', 'Mütze', 'Pfütze', 'Stütze'], odd: 0, rime: 'ütze' },
    { words: ['klein', 'Stein', 'Schwein', 'Kuh'], odd: 3, rime: 'ein' },
    { words: ['Tanz', 'Kranz', 'Topf', 'Schwanz'], odd: 2, rime: 'anz' }
  ], [
    { words: ['Geige', 'Glocke', 'Feige', 'Zweige'], odd: 1, rime: 'eige' },
    { words: ['Krapfen', 'Zapfen', 'Kragen', 'stapfen'], odd: 2, rime: 'apfen' },
    { words: ['Kuppe', 'Kappe', 'Pappe', 'Mappe'], odd: 0, rime: 'appe' },
    { words: ['Flöte', 'Kröte', 'Röte', 'Flocke'], odd: 3, rime: 'öte' },
    { words: ['lachen', 'machen', 'lochen', 'krachen'], odd: 2, rime: 'achen' }
  ], [
    { words: ['Musikanten', 'Sandalen', 'Elefanten', 'Tanten'], odd: 1, rime: 'anten' },
    { words: ['Narrenhut', 'Narrenzeit', 'Heiterkeit', 'Fröhlichkeit'], odd: 0, rime: 'eit' },
    { words: ['Zipfelmütze', 'Regenpfütze', 'Zitrone', 'Stütze'], odd: 2, rime: 'ütze' },
    { words: ['Luftschlangen', 'angefangen', 'gegangen', 'Laternen'], odd: 3, rime: 'angen' },
    { words: ['Faschingszug', 'klug', 'Faschingsball', 'genug'], odd: 2, rime: 'ug' }
  ]);

  C.story.push(
    { id: 'wk_wi11k1', sheet: 'wk_wi11', title: 'Die Eulenmaske', need: 0,
      text: 'Heute ist im Dorf alles bunt. Über dem Platz flattern Wimpel, und am Krapfenstand duftet es süß. In der Maskenwerkstatt bekommt {name} eine Maske aus Pappe. „Was möchtest du sein?“, fragt die Maskenmacherin. {name} muss nicht lange überlegen: „Eine Eule, die auch im Dunkeln sieht!“ Mit braunen und goldenen Wachsmalstiften malt {name} Federn auf die Pappe. Die Laterne steht daneben auf dem Werktisch und leuchtet ein wenig mit.' },
    { id: 'wk_wi11k2', sheet: 'wk_wi11', title: 'Winter, geh nach Haus!', need: 4,
      text: 'Auf der Narrenbühne spielen die Kinder ein Stück vom Winter und vom Frühling. Der Winter trägt einen weißen Mantel und brummt: „Ich bleibe!“ Da kommen die Musikanten mit Trommel und Flöte. Alle rasseln, klatschen und rufen: „Winter, Winter, geh nach Haus!“ {name} ruft mit der Eulenmaske kräftig mit. Da verbeugt sich der Winter und geht langsam von der Bühne. „Er kommt noch ein paar Mal zurück“, sagt die Großmutter und lacht. „Aber jetzt weiß er, dass seine Zeit bald um ist.“' }
  );
})(window.L = window.L || {});
