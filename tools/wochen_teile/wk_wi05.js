/* Woche 5 (29.12.–4.1.) – Raunächte und Neujahr: Sternennacht, Glocken, Wünsche.
 * Orte (Bild): Der Glockenturm, Der Sternenweiher, Der Wunschbaum, Das Neujahrstor.
 * Roter Faden: {name} trägt die kleine Laterne durch die zwölf stillen Nächte; der helle Stern
 * aus der längsten Nacht steht noch immer am Himmel und „wartet auf jemanden“ (Woche 6: die Könige).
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

  C.sheets.push({ id: 'wk_wi05', name: 'Die Raunächte', book: 'Winter', season: 'winter', week: 5, color: '#4a5a86' });
  C.wochen.wk_wi05 = {
    thema: 'Raunächte und Neujahr: Sternennacht, Glocken, Wünsche',
    gruss: 'Diese Woche sind die stillen Raunächte. Um Mitternacht läutet die Glocke das neue Jahr ein.',
    vorschau: 'Bald läuten die Glocken das neue Jahr ein. Am Wunschbaum flattern die Wünsche.',
    spruch: ['Zwölf stille Nächte, Stern um Stern,', 'die Glocke ruft von nah und fern.', 'Das alte Jahr geht sacht zur Ruh,', 'das neue Jahr kommt leis dazu.'],
    fund: { e: '🔔', t: 'Glöckchen' },
    szene: 'Sternennacht im Schnee: vorn der helle Glockenturm mit rotem Dach und goldener Glocke, davor eine Kerze, eine zweite Glocke und zwei Figuren; rechts der zugefrorene Sternenweiher mit Schwan, Laterne und zwei goldenen Sternen; in der Mitte der kahle Wunschbaum mit gelben Wunschkugeln, bunten Wimpeln und einer Kerze; oben das Neujahrstor aus Tannengrün mit zwei Laternen, Kerzen, einem kleinen Glücksschwein und weißen Christrosen. Mondsichel und Sterne am tiefblauen Himmel.'
  };

  C.places.push(
    { id: 'wk_wi05a', sheet: 'wk_wi05', name: 'Der Glockenturm', acc: 'den Glockenturm', to: 'zum Glockenturm', dat: 'dem Glockenturm',
      unlock: 0, color: '#a5574a', mix: { schlange: 3, wortfamilie: 3 },
      intro: 'Mitten im Dorf steht der Glockenturm mit dem roten Dach. Oben im Fenster glänzt die goldene Glocke. Heute um Mitternacht läutet sie das neue Jahr ein.',
      outdoor: [
        'Horch in der Silvesternacht oder am Neujahrsmorgen hinaus. Hörst du irgendwo Glocken läuten?',
        'Such draußen den höchsten Turm oder das höchste Dach, das du sehen kannst.',
        'Klopf mit einem Stöckchen an einen Zaun, an einen Stein und an einen Eimer. Was klingt am hellsten?',
        'Geh am Neujahrstag einen kleinen Weg, den du noch nie gegangen bist.'
      ],
      hands: [
        'Häng drei Löffel an eine Schnur und lass sie sacht aneinanderklingen wie kleine Glocken.',
        'Füll Gläser verschieden hoch mit Wasser und klopf vorsichtig mit einem Löffel daran.',
        'Mal mit Wachsfarben eine große goldene Glocke in einem hohen Turm.'
      ],
      bild: 'Ein heller Glockenturm mit rotem Dach und goldener Glocke im Fenster, davor eine zweite Glocke im Schnee, eine Kerze, ein Erwachsener im blauen Mantel und ein Kind.' },
    { id: 'wk_wi05b', sheet: 'wk_wi05', name: 'Der Sternenweiher', acc: 'den Sternenweiher', to: 'zum Sternenweiher', dat: 'dem Sternenweiher',
      unlock: 1, color: '#5d7fa6', mix: { praep: 4, raus: 3 },
      intro: 'Der Weiher ist zugefroren und glatt wie ein Spiegel. Zwei goldene Sterne liegen am Ufer, als wären sie vom Himmel gefallen. Ein weißer Schwan schaut ihnen zu.',
      outdoor: [
        'Such draußen eine gefrorene Pfütze. Spiegelt sich der Himmel darin?',
        'Schau an einem klaren Abend zum Himmel. Findest du einen Stern, der funkelt und flackert?',
        'Geh mit einem Erwachsenen zu einem Teich oder Bach. Aufs Eis gehst du nur, wenn ein Erwachsener es erlaubt.',
        'Stell eine Schale mit Wasser hinaus und schau am nächsten Morgen nach, ob sie gefroren ist.'
      ],
      hands: [
        'Schneide aus gelbem Papier einen Stern mit fünf Zacken.',
        'Stell mit einem Erwachsenen ein Teelicht im Glas vor einen Spiegel. Wie viele Lichter siehst du jetzt?',
        'Falte aus weißem Papier ein kleines Schiff und lass es auf einer Schüssel Wasser schwimmen.'
      ],
      bild: 'Ein zugefrorener Weiher, am Ufer zwei Holzfiguren mit roter und blauer Mütze, zwei goldene Sterne, ein weißer Schwan und eine Laterne.' },
    { id: 'wk_wi05c', sheet: 'wk_wi05', name: 'Der Wunschbaum', acc: 'den Wunschbaum', to: 'zum Wunschbaum', dat: 'dem Wunschbaum',
      unlock: 3, color: '#c59a3a', mix: { brief: 2, legen: 4 },
      intro: 'An dem kahlen Baum hängen kleine goldene Kugeln, und davor flattern bunte Wimpel. Jede Kugel ist ein guter Wunsch für das neue Jahr. Unter dem Baum brennt eine Kerze.',
      outdoor: [
        'Such draußen einen kahlen Baum und schau dir seine Äste genau an. Wie viele kannst du zählen?',
        'Bind mit einem Erwachsenen ein Band oder einen Wollfaden an einen Zweig. Denk dabei an einen guten Wunsch.',
        'Leg deine Hand auf die Rinde eines Baumes und flüstere ihm einen Wunsch für das neue Jahr zu.',
        'Schau nach, ob an den kahlen Zweigen schon kleine Knospen sitzen.'
      ],
      hands: [
        'Schneide aus buntem Papier kleine Wimpel und fädle sie auf eine Schnur.',
        'Mal auf einen Zettel ein Bild von deinem Wunsch für das neue Jahr und roll ihn zusammen.',
        'Knete aus Bienenwachs kleine goldene Kugeln.'
      ],
      bild: 'Ein kahler Baum mit gelben Kugeln an den Zweigen, davor eine Leine mit bunten Wimpeln, eine Kerze und zwei Figuren mit Mützen.' },
    { id: 'wk_wi05d', sheet: 'wk_wi05', name: 'Das Neujahrstor', acc: 'das Neujahrstor', to: 'zum Neujahrstor', dat: 'dem Neujahrstor',
      unlock: 5, color: '#6f8f5a', mix: { folge: 3, vers: 3 },
      intro: 'Oben am Waldrand steht ein Tor aus Tannengrün. Daran hängen zwei Laternen. Davor blühen weiße Christrosen im Schnee, und ein kleines Glücksschwein wartet auf das neue Jahr.',
      outdoor: [
        'Such draußen zwei Bäume oder Pfosten, die wie ein Tor beieinanderstehen. Geh langsam hindurch.',
        'Schau, ob irgendwo eine Blume im Schnee blüht. Manche Blumen blühen mitten im Winter.',
        'Sammle draußen ein paar abgefallene Tannenzweige für einen kleinen Kranz.',
        'Stell dich am Neujahrsmorgen ans Fenster und schau, wie das neue Jahr draußen aussieht.'
      ],
      hands: [
        'Bieg einen biegsamen Zweig zu einem kleinen Bogen und stell ihn als Tor auf den Tisch.',
        'Forme aus rosa Knete oder Bienenwachs ein kleines Glücksschwein.',
        'Leg aus Tannenzweigen und Zapfen ein Tor und lass ein Spieltier hindurchgehen.'
      ],
      bild: 'Ein Bogen aus Tannengrün mit weißen und gelben Kugeln und zwei Laternen, davor zwei brennende Kerzen, ein kleines rosa Schwein und weiße Christrosen.' }
  );

  /* ---- Der Glockenturm: Wortschlangen und Wortfamilien ---- */
  put('schlange', 'wk_wi05a', [
    { s: 'Die Glocke ist aus Gold.' },
    { s: 'Der Turm ist hoch.' },
    { s: 'Oma hört die Glocke.' },
    { s: 'Das Jahr ist neu.' },
    { s: 'Im Turm brennt Licht.' }
  ], [
    { s: 'Um Mitternacht läutet die Glocke.' },
    { s: 'Der Glöckner zieht am Seil.' },
    { s: 'Wir wünschen uns ein gutes Jahr.' },
    { s: 'Die Glocke schwingt hin und her.' },
    { s: 'Das Turmdach ist rot wie Rost.' }
  ], [
    { s: 'Zum neuen Jahr läuten alle Glocken im Tal.' },
    { s: 'Der alte Glöckner steigt die steile Treppe hinauf.' },
    { s: 'Das Läuten klingt weit über die verschneiten Felder.' },
    { s: 'Zwölfmal schlägt die Turmuhr in der Silvesternacht.' },
    { s: 'Nach dem letzten Glockenschlag ist das neue Jahr da.' }
  ]);
  put('wortfamilie', 'wk_wi05a', [
    { stamm: 'glock', words: ['Glocke', 'Glöckchen', 'Glockenturm', 'Socke'], ok: [0, 1, 2], e: '🔔' },
    { stamm: 'turm', words: ['Turm', 'Türme', 'Turmuhr', 'Wurm'], ok: [0, 1, 2] },
    { stamm: 'stern', words: ['Stern', 'Sterne', 'Sternchen', 'Stein'], ok: [0, 1, 2], e: '⭐' },
    { stamm: 'jahr', words: ['Jacke', 'Jahr', 'Neujahr', 'Jahre'], ok: [1, 2, 3] },
    { stamm: 'licht', words: ['Licht', 'Lied', 'Lichter', 'Kerzenlicht'], ok: [0, 2, 3], e: '🕯️' }
  ], [
    { stamm: 'läut', words: ['läuten', 'Geläut', 'Leute', 'Glockenläuten'], ok: [0, 1, 3], e: '🔔' },
    { stamm: 'wunsch', words: ['Wunsch', 'wünschen', 'Wunschbaum', 'Wurst'], ok: [0, 1, 2], e: '🌟' },
    { stamm: 'feier', words: ['Feuer', 'feiern', 'Feier', 'Feiertag'], ok: [1, 2, 3], e: '🎉' },
    { stamm: 'schlag', words: ['schlagen', 'Glockenschlag', 'Schlange', 'Schläge'], ok: [0, 1, 3] },
    { stamm: 'nacht', words: ['Nacht', 'Nächte', 'Nachbar', 'Mitternacht'], ok: [0, 1, 3], e: '🌃' }
  ], [
    { stamm: 'neu', words: ['Neujahr', 'erneuern', 'Neuschnee', 'Nebel', 'Neuigkeit', 'Nest'], ok: [0, 1, 2, 4] },
    { stamm: 'glück', words: ['Glück', 'glücklich', 'Glocke', 'Glücksschwein', 'Lücke', 'beglückt'], ok: [0, 1, 3, 5], e: '🍀' },
    { stamm: 'kling', words: ['klingen', 'Klinke', 'Klingel', 'klingeln', 'Klee'], ok: [0, 2, 3], e: '🔔' },
    { stamm: 'feuer', words: ['Lagerfeuer', 'Feder', 'Feuerstelle', 'teuer', 'Feuerholz', 'feuerrot'], ok: [0, 2, 4, 5], e: '🔥' },
    { stamm: 'wach', words: ['wachen', 'Wachs', 'aufwachen', 'wach', 'Wachtel', 'Nachtwache'], ok: [0, 2, 3, 5] }
  ]);

  /* ---- Der Sternenweiher: Lagewörter und Was passt nicht? ---- */
  put('praep', 'wk_wi05b', [
    { s: 'Der Schwan ist auf dem Eis.', obj: T('Schwan', '🦢'), ref: T('Eis', '🧊'), ok: 'auf', opts: ['auf', 'unter', 'neben'] },
    { s: 'Der Fisch ist unter dem Eis.', obj: T('Fisch', '🐟'), ref: T('Eis', '🧊'), ok: 'unter', opts: ['unter', 'auf', 'hinter'] },
    { s: 'Der Stern ist über dem Schwan.', obj: T('Stern', '⭐'), ref: T('Schwan', '🦢'), ok: 'über', opts: ['über', 'unter', 'neben'] },
    { s: 'Die Ente ist neben dem Schwan.', obj: T('Ente', '🦆'), ref: T('Schwan', '🦢'), ok: 'neben', opts: ['neben', 'auf', 'unter'] },
    { s: 'Das Kind steht vor dem Baum.', obj: T('Kind', '🧒'), ref: T('Baum', '🌲'), ok: 'vor', opts: ['vor', 'auf', 'über'] }
  ], [
    { s: 'Der goldene Stern liegt neben der Laterne.', obj: T('Stern', '⭐'), ref: T('Laterne', '🏮'), ok: 'neben', opts: ['neben', 'in', 'über'] },
    { s: 'Der Hase hockt hinter der Tanne.', obj: T('Hase', '🐇'), ref: T('Tanne', '🌲'), ok: 'hinter', opts: ['hinter', 'auf', 'über'] },
    { s: 'Die Kinder stehen zwischen den Sternen.', obj: T('Kinder', '🧒'), ref: T('Sterne', '⭐'), ok: 'zwischen', opts: ['zwischen', 'unter', 'auf'] },
    { s: 'Die Kerze steht in der Laterne.', obj: T('Kerze', '🕯️'), ref: T('Laterne', '🏮'), ok: 'in', opts: ['in', 'neben', 'unter'] },
    { s: 'Eine Eule fliegt über den Weiher.', obj: T('Eule', '🦉'), ref: T('Weiher', '🧊'), ok: 'über', opts: ['über', 'unter', 'vor'] }
  ], [
    { s: 'Der kleine Fisch schwimmt langsam unter der dicken Eisdecke.', obj: T('Fisch', '🐟'), ref: T('Eisdecke', '🧊'), ok: 'unter', opts: ['unter', 'auf', 'neben'] },
    { s: 'Am Ufer steht die Laterne zwischen zwei verschneiten Tannen.', obj: T('Laterne', '🏮'), ref: T('Tannen', '🌲'), ok: 'zwischen', opts: ['zwischen', 'hinter', 'vor'] },
    { s: 'Die Ente watschelt vorsichtig hinter dem großen Schwan her.', obj: T('Ente', '🦆'), ref: T('Schwan', '🦢'), ok: 'hinter', opts: ['hinter', 'vor', 'auf'] },
    { s: 'Hoch am Himmel steht der Mond über dem gefrorenen Weiher.', obj: T('Mond', '🌙'), ref: T('Weiher', '🧊'), ok: 'über', opts: ['über', 'unter', 'neben'] },
    { s: 'Der Schal ist vom Hals gerutscht und liegt jetzt auf dem Eis.', obj: T('Schal', '🧣'), ref: T('Eis', '🧊'), ok: 'auf', opts: ['auf', 'unter', 'in'] }
  ]);
  put('raus', 'wk_wi05b', [
    { words: ['Eis', 'Schnee', 'Sonne', 'Frost'], odd: 2, why: 'Die anderen sind kalt.' },
    { words: ['Schwan', 'Hund', 'Ente', 'Gans'], odd: 1, why: 'Die anderen sind Vögel am Wasser.' },
    { words: ['Stern', 'Fisch', 'Mond', 'Wolke'], odd: 1, why: 'Die anderen sind oben am Himmel.' },
    { words: ['Löffel', 'Mütze', 'Schal', 'Hut'], odd: 0, why: 'Die anderen ziehst du an.' },
    { words: ['eins', 'zwei', 'drei', 'rot'], odd: 3, why: 'Die anderen sind Zahlen.' }
  ], [
    { words: ['Weiher', 'Wiese', 'Teich', 'See'], odd: 1, why: 'In den anderen ist Wasser.' },
    { words: ['Schlitten', 'Schlittschuh', 'Fahrrad', 'Ski'], odd: 2, why: 'Mit den anderen fährt man auf Schnee und Eis.' },
    { words: ['funkeln', 'glänzen', 'frieren', 'leuchten'], odd: 2, why: 'Die anderen Wörter sagen, wie ein Licht scheint.' },
    { words: ['Silvester', 'Ostern', 'Neujahr', 'Raunacht'], odd: 1, why: 'Die anderen liegen alle um den Jahreswechsel.' },
    { words: ['Feder', 'Flügel', 'Schnabel', 'Flosse'], odd: 3, why: 'Die anderen hat ein Vogel.' }
  ], [
    { words: ['Eiszapfen', 'Regenbogen', 'Raureif', 'Schneeflocke'], odd: 1, why: 'Die anderen sind aus gefrorenem Wasser.' },
    { words: ['Abendstern', 'Mondsichel', 'Sonnenblume', 'Sternschnuppe'], odd: 2, why: 'Die anderen sieht man am Nachthimmel.' },
    { words: ['draußen', 'gestern', 'heute', 'morgen'], odd: 0, why: 'Die anderen sagen, wann etwas ist.' },
    { words: ['Graureiher', 'Eisvogel', 'Schwan', 'Eichhörnchen'], odd: 3, why: 'Die anderen sind Vögel am Wasser.' },
    { words: ['spiegeln', 'glitzern', 'schnarchen', 'schimmern'], odd: 2, why: 'Die anderen Wörter beschreiben, wie Licht auf Eis und Wasser aussieht.' }
  ]);

  /* ---- Der Wunschbaum: Briefe und Wörter legen ---- */
  put('brief', 'wk_wi05c', [
    { from: 'Die Großmutter', text: 'Hallo {name}! Heute ist Silvester. Komm zum Wunschbaum. Bring ein Band mit.',
      qs: [{ q: 'Was soll {name} mitbringen?', opts: ['ein Band', 'einen Ball', 'ein Brot'], ok: 0 }] },
    { from: 'Der Glöckner', text: 'Liebe Kinder! Um zwölf läutet die Glocke. Dann ist das neue Jahr da.',
      qs: [{ q: 'Wann läutet die Glocke?', opts: ['um zwölf', 'um eins', 'um drei'], ok: 0 }] },
    { from: 'Die Kinder', text: 'Hallo {name}! Wir hängen Kugeln an den Baum. Sie sind gelb wie die Sonne.',
      qs: [{ q: 'Wie sind die Kugeln?', opts: ['rot', 'gelb', 'blau'], ok: 1 }] },
    { from: 'Der Großvater', text: 'Hallo {name}! Heute Nacht ist es kalt. Nimm deine Mütze mit. Wir gehen zum Baum.',
      qs: [{ q: 'Was soll {name} mitnehmen?', opts: ['den Schal', 'die Mütze', 'die Laterne'], ok: 1 }] }
  ], [
    { from: 'Die Großmutter', text: 'Hallo {name}! In den Raunächten erzähle ich am Ofen Geschichten. Jeden Abend gibt es eine neue. Komm nach dem Abendbrot und bring deine Laterne mit.',
      qs: [{ q: 'Wo erzählt die Großmutter Geschichten?', opts: ['am Ofen', 'am Weiher', 'im Stall'], ok: 0 },
        { q: 'Wann soll {name} kommen?', opts: ['am Morgen', 'nach dem Abendbrot', 'zu Mittag'], ok: 1 }] },
    { from: 'Der Glöckner', text: 'Hallo {name}! Das Seil der Glocke ist sehr lang. Heute Nacht darfst du mir beim Läuten helfen. Zieh ganz ruhig, dann schwingt die Glocke von allein.',
      qs: [{ q: 'Wobei darf {name} helfen?', opts: ['beim Backen', 'beim Läuten', 'beim Schneeschippen'], ok: 1 },
        { q: 'Wie soll {name} ziehen?', opts: ['ganz ruhig', 'ganz schnell', 'mit einem Ruck'], ok: 0 }] },
    { from: 'Die Nachbarin', text: 'Hallo {name}! Am Wunschbaum hängt eine rote Kugel nur für dich. Ein Kind hat dir etwas Gutes gewünscht. Schau sie dir morgen an.',
      qs: [{ q: 'Welche Farbe hat die Kugel?', opts: ['gelb', 'rot', 'grün'], ok: 1 }] },
    { from: 'Der alte Hirte', text: 'Hallo {name}! Den Schafen geht es gut, und das Lamm wird jeden Tag größer. Ich wünsche dir ein frohes neues Jahr. Deine Laterne soll immer hell brennen.',
      qs: [{ q: 'Wer wird jeden Tag größer?', opts: ['der Hund', 'das Lamm', 'der Hirte'], ok: 1 }] }
  ], [
    { from: 'Die Großmutter', text: 'Hallo {name}! Weißt du, was die Raunächte sind? Es sind die zwölf Nächte zwischen Weihnachten und dem Dreikönigstag. Früher sagte man: Jede Nacht gehört zu einem Monat im neuen Jahr. Darum merken wir uns, was wir in jeder Nacht träumen.',
      qs: [{ q: 'Wie viele Raunächte gibt es?', opts: ['sieben', 'zwölf', 'zwanzig'], ok: 1 },
        { q: 'Was merken wir uns?', opts: ['unsere Träume', 'das Wetter', 'die Namen der Sterne'], ok: 0 }] },
    { from: 'Der Großvater', text: 'Hallo {name}! Morgen schneiden wir Bänder für den Wunschbaum. Jeder schreibt einen guten Wunsch darauf, aber nicht für sich selbst. Der Wunsch ist immer für einen anderen Menschen. So wird der Baum ein Baum für alle.',
      qs: [{ q: 'Für wen ist der Wunsch?', opts: ['für sich selbst', 'für einen anderen Menschen', 'für den Baum'], ok: 1 },
        { q: 'Was schneiden sie morgen?', opts: ['Bänder', 'Zweige', 'Brot'], ok: 0 }] },
    { from: 'Der Glöckner', text: 'Hallo {name}! Unsere Glocke ist schon über hundert Jahre alt. Wenn sie um Mitternacht läutet, hört man sie bis hinunter zum Weiher. Danach antworten die Glocken aus den Nachbardörfern. Dann klingt das ganze Tal.',
      qs: [{ q: 'Wie alt ist die Glocke?', opts: ['zehn Jahre', 'über hundert Jahre', 'ein Jahr'], ok: 1 },
        { q: 'Bis wohin hört man die Glocke?', opts: ['bis zum Weiher', 'bis zum Meer', 'bis zum Mond'], ok: 0 },
        { q: 'Wer antwortet der Glocke?', opts: ['die Eulen', 'die Glocken aus den Nachbardörfern', 'die Kinder'], ok: 1 }] },
    { from: 'Die Kinder vom Dorf', text: 'Hallo {name}! Am Neujahrsmorgen gehen wir durch das Tor aus Tannengrün. Wer hindurchgeht, lässt das alte Jahr hinter sich. Danach trinken wir zusammen warmen Apfelsaft. Kommst du mit?',
      qs: [{ q: 'Woraus ist das Tor?', opts: ['aus Eis', 'aus Tannengrün', 'aus Stein'], ok: 1 },
        { q: 'Was trinken die Kinder danach?', opts: ['kalte Milch', 'warmen Apfelsaft', 'Tee mit Honig'], ok: 1 }] }
  ]);
  put('legen', 'wk_wi05c', [
    { w: 'Ast', e: '🌿' },
    { w: 'Band', e: '🎀' },
    { w: 'Baum', e: '🌳' },
    { w: 'Mond', e: '🌙' },
    { w: 'Kerze', e: '🕯️' }
  ], [
    { w: 'Wunsch', e: '🌟' },
    { w: 'Zweig', e: '🌿' },
    { w: 'Wimpel', e: '🚩' },
    { w: 'Glocke', e: '🔔' },
    { w: 'Schleife', e: '🎀' }
  ], [
    { w: 'Wunsch|baum', e: '🌳', decoy: 'p' },
    { w: 'Sil|ves|ter', e: '🎆', decoy: 'w' },
    { w: 'Christ|ro|se', e: '🌼', decoy: 'k' },
    { w: 'Mit|ter|nacht', e: '🌃', decoy: 'd' },
    { w: 'Ker|zen|licht', e: '🕯️', decoy: 'g' }
  ]);

  /* ---- Das Neujahrstor: Reihenfolge und Verse ---- */
  put('folge', 'wk_wi05d', [
    { steps: ['Es wird Nacht.', 'Die Glocke läutet.', 'Das Jahr ist neu.'] },
    { steps: ['Ich nehme ein Band.', 'Ich gehe zum Baum.', 'Ich binde das Band an.'] },
    { steps: ['Opa zündet die Kerze an.', 'Die Kerze brennt.', 'Opa bläst sie aus.'] },
    { steps: ['Wir gehen zum Tor.', 'Wir gehen durch das Tor.', 'Wir winken dem neuen Jahr.'] },
    { steps: ['Der Schnee fällt.', 'Alles wird weiß.', 'Wir bauen einen Schneemann.'] }
  ], [
    { steps: ['Am Abend sitzen alle am Ofen.', 'Die Großmutter erzählt eine Geschichte.', 'Dann gehen die Kinder schlafen.', 'In der Nacht träumen sie etwas Schönes.'] },
    { steps: ['Der Glöckner steigt in den Turm.', 'Er wartet, bis die Uhr zwölf schlägt.', 'Dann zieht er am Seil.', 'Die Glocke läutet das neue Jahr ein.'] },
    { steps: ['Wir schneiden ein buntes Band ab.', 'Wir denken an einen guten Wunsch.', 'Wir binden das Band an den Wunschbaum.', 'Der Wind lässt das Band flattern.'] },
    { steps: ['Am Morgen ist es noch dunkel.', 'Wir ziehen die Stiefel an.', 'Wir gehen mit der Laterne hinaus.', 'Am Neujahrstor geht die Sonne auf.'] },
    { steps: ['Die Christrose ist noch eine Knospe.', 'Die Knospe wird dicker.', 'Die Blüte öffnet sich ein wenig.', 'Nun blüht sie weiß im Schnee.'] }
  ], [
    { steps: ['In der Silvesternacht bleiben die Kinder lange wach.', 'Kurz vor Mitternacht gehen alle hinaus in den Schnee.', 'Die Turmuhr schlägt zwölfmal.', 'Dann läuten die Glocken, und alle wünschen sich ein gutes neues Jahr.'] },
    { steps: ['Die Großmutter schmilzt ein Stück Bienenwachs in einem alten Löffel.', 'Vorsichtig gießt sie das flüssige Wachs in kaltes Wasser.', 'Zischend wird das Wachs sofort fest.', 'Alle raten, welche Form daraus geworden ist.'] },
    { steps: ['Am Neujahrsmorgen liegt frischer Schnee, in dem noch keine einzige Spur ist.', 'Das Kind stapft als Erstes zum Tor aus Tannengrün.', 'Hinter dem Tor bleibt es stehen und schaut zurück.', 'Im Schnee sieht es die ersten Spuren des neuen Jahres.'] },
    { steps: ['Im Herbst haben wir Apfelringe getrocknet.', 'Jetzt holen wir sie aus der Dose.', 'Wir fädeln sie mit Nüssen auf eine lange Schnur.', 'Die Kette hängen wir für die Vögel an das Neujahrstor.'] },
    { steps: ['Die Raunächte beginnen nach dem Weihnachtsfest.', 'Zwölf Nächte lang ist es still und früh dunkel.', 'Mitten in den Raunächten feiern wir Silvester und Neujahr.', 'Am Ende der zwölf Nächte kommt der Dreikönigstag.'] }
  ]);
  put('vers', 'wk_wi05d', [
    { lines: ['Die Glocke klingt,', 'das Kind _.'], ok: 'singt', no: ['lacht', 'tanzt'] },
    { lines: ['Es schneit, es schneit,', 'der Weg ist _.'], ok: 'weit', no: ['lang', 'kalt'] },
    { lines: ['Die Nacht ist kalt,', 'wir gehn in den _.'], ok: 'Wald', no: ['Turm', 'Stall'] },
    { lines: ['Laternen hell,', 'wir kommen _.'], ok: 'schnell', no: ['bald', 'gern'] },
    { lines: ['Ein kleines Schwein,', 'so rosa und _.'], ok: 'fein', no: ['rund', 'dick'] }
  ], [
    { lines: ['Das alte Jahr geht still zur Ruh,', 'das neue schaut schon leise _.'], ok: 'zu', no: ['her', 'hin'] },
    { lines: ['Wir binden Bänder an den Baum,', 'für jeden Wunsch und jeden _.'], ok: 'Traum', no: ['Tag', 'Stern'] },
    { lines: ['Die Sterne glänzen auf dem See,', 'der Schwan ruht weiß im kalten _.'], ok: 'Schnee', no: ['Eis', 'Wind'] },
    { lines: ['Zwölf Nächte sind so still und lang,', 'wir hören nur der Glocken _.'], ok: 'Klang', no: ['Ton', 'Lied'] },
    { lines: ['Durchs grüne Tor geht unser Schritt,', 'das Glücksschwein läuft ein Stückchen _.'], ok: 'mit', no: ['vor', 'fort'] }
  ], [
    { lines: ['In zwölf Nächten, still und klar,', 'träumen wir vom neuen Jahr.', 'Jeder Traum, ob groß, ob klein,', 'soll ein Licht im Monat _.'], ok: 'sein', no: ['werden', 'bleiben'] },
    { lines: ['Um Mitternacht vom hohen Turm', 'ruft die Glocke durch den Sturm.', 'Sie ruft es über Feld und Haus:', 'Das alte Jahr ist nun _.'], ok: 'aus', no: ['vorbei', 'zu Ende'] },
    { lines: ['Am Wunschbaum hängt ein goldnes Band,', 'das knüpfte eine Kinderhand.', 'Es flattert froh im Winterwind', 'und grüßt ein jedes kleine _.'], ok: 'Kind', no: ['Tier', 'Haus'] },
    { lines: ['Die Christrose blüht im Schnee,', 'ganz weiß und zart am kalten See.', 'Sie sagt: Auch wenn es friert und schneit,', 'bald kommt die warme _.'], ok: 'Zeit', no: ['Luft', 'Stunde'] },
    { lines: ['Wir gehen durch das grüne Tor', 'und nehmen uns was Gutes vor.', 'Die Laternen leuchten sacht,', 'vorbei ist nun die lange _.'], ok: 'Nacht', no: ['Zeit', 'Woche'] }
  ]);

  C.story.push(
    { id: 'wk_wi05k1', sheet: 'wk_wi05', title: 'Die stillen Nächte', need: 0,
      text: 'Nach Weihnachten wird es im Dorf ganz still. „Jetzt beginnen die Raunächte“, sagt die Großmutter. „Zwölf Nächte, in denen das alte Jahr leise geht.“ Jeden Abend sitzt {name} mit der kleinen Laterne am Ofen und hört eine Geschichte. Draußen glänzt der Weiher wie ein Spiegel voller Sterne. Am letzten Abend des Jahres bindet {name} ein gelbes Band an den Wunschbaum. Es ist ein Wunsch für den alten Hirten und seine Schafe. Der Wind spielt mit dem Band, als hätte er den Wunsch gehört.' },
    { id: 'wk_wi05k2', sheet: 'wk_wi05', title: 'Das neue Jahr', need: 4,
      text: 'Kurz vor Mitternacht stehen alle Leute vor dem Glockenturm. Der Glöckner nickt {name} zu, und zusammen ziehen sie ganz ruhig am langen Seil. Bim, bam! Die goldene Glocke ruft das neue Jahr über Feld und Weiher. Dann gehen alle mit ihren Lichtern hinauf zum Tor aus Tannengrün. Unter dem Bogen hält {name} die Laterne hoch, und die Kinder rufen: „Ein gutes neues Jahr!“ Am Himmel funkelt noch immer der helle Stern aus der längsten Nacht. „Er wartet auf jemanden“, flüstert die Großmutter.' }
  );
})(window.L = window.L || {});
