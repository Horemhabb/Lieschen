/* Woche 7 (12.–18.1.) – Der Eisweiher: Schlittschuh und Eiskristalle.
 * Orte (Bild): Der Eisweiher, Der Schlittenhang, Die Eiskristalle, Die Wärmhütte.
 * Roter Faden: Der Großvater prüft das Eis, die Holzente zeigt, wo es sicher ist. Am Waldrand lässt
 * {name} die kleine Laterne in den Eiskristallen funkeln. Eis nur mit Erwachsenen.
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
  function M(id, e, label) { return { id: id, e: e, label: label }; }
  function W(w, e) { return { w: w, e: e }; }

  C.sheets.push({ id: 'wk_wi07', name: 'Der Eisweiher', book: 'Winter', season: 'winter', week: 7, color: '#7d9bb5' });
  C.wochen.wk_wi07 = {
    thema: 'Der Eisweiher: Schlittschuh und Eiskristalle',
    gruss: 'Diese Woche ist der Weiher fest zugefroren. Die Kinder gleiten über das Eis, und am Waldrand funkeln Eiskristalle.',
    vorschau: 'Bald friert der Weiher zu. Dann holen wir Schlitten und Schlittschuhe hervor.',
    spruch: ['Glitzer, Glitzer, Eis und Schnee,', 'still schläft unten tief der See.', 'Oben gleiten wir im Kreis,', 'leicht wie Federn auf dem Eis.'],
    fund: { e: '❄️', t: 'Eiskristall' },
    szene: 'Heller Wintertag mit Sonne und Wolke: vorn der zugefrorene Eisweiher mit vier Kindern, einem kleinen Schlitten und einer Holzente; links dahinter der Schlittenhang mit Schneemann, zwei Kindern und zwei Schlitten; rechts in der Mitte große Eiskristalle mit Schneehase und einem kleinen Zwerg; oben vor den Tannen die Wärmhütte mit Holzstapel, Bank, einem Kessel über dem Feuer und einer Figur mit roter Mütze.'
  };

  C.places.push(
    { id: 'wk_wi07a', sheet: 'wk_wi07', name: 'Der Eisweiher', acc: 'den Eisweiher', to: 'zum Eisweiher', dat: 'dem Eisweiher',
      unlock: 0, color: '#8fb3cc', mix: { luecke: 4, wortleiter: 3 },
      intro: 'Der Weiher ist dick zugefroren. Vier Kinder gleiten vorsichtig über das blanke Eis, und eine Holzente schaut ihnen zu. Der Großvater hat vorher genau geprüft, ob das Eis trägt.',
      outdoor: [
        'Geh nur mit einem Erwachsenen aufs Eis, und nur dort, wo es sicher trägt.',
        'Schlitter auf einer festgetretenen Schneespur ein Stück wie auf Schlittschuhen.',
        'Stell abends einen Becher Wasser hinaus. Wie dick ist das Eis am Morgen?',
        'Schau dir gefrorenes Wasser genau an. Sind kleine Luftblasen im Eis eingeschlossen?'
      ],
      hands: [
        'Zieh dicke Socken an und gleite auf einem glatten Boden wie auf dem Eis.',
        'Friere mit einem Erwachsenen Wasser mit Beeren und Blättern in einer flachen Schale ein und häng die Eisscheibe in einen Baum.',
        'Mal mit dem Finger Kreise und Achten auf ein beschlagenes Fenster, so wie Kufen auf dem Eis.'
      ],
      bild: 'Ein zugefrorener Weiher, darauf vier Kinder aus Holz mit bunten Mützen, ein kleiner Schlitten und eine Holzente.' },
    { id: 'wk_wi07b', sheet: 'wk_wi07', name: 'Der Schlittenhang', acc: 'den Schlittenhang', to: 'zum Schlittenhang', dat: 'dem Schlittenhang',
      unlock: 1, color: '#b9734f', mix: { kompo: 3, blitz: 3 },
      intro: 'Am Hang neben den Tannen steht ein Schneemann mit schwarzem Hut. Zwei Kinder ziehen ihre Schlitten hinauf. Gleich sausen sie wieder hinunter.',
      outdoor: [
        'Such dir einen kleinen Hang und rodle mit einem Erwachsenen hinunter.',
        'Bau einen Schneemann und gib ihm einen Hut oder eine Mütze.',
        'Lass dich rücklings in den Schnee fallen und mach mit Armen und Beinen einen Schneeengel.',
        'Zieh einen Schlitten mit einem Stofftier den Hang hinauf. Ist er schwer?'
      ],
      hands: [
        'Roll aus Knete drei Kugeln, eine große, eine mittlere und eine kleine, und bau daraus einen Schneemann.',
        'Bau aus Stöckchen und Bindfaden einen kleinen Schlitten.',
        'Reiß weißes Papier in Stücke und kleb damit einen Schneemann auf dunkles Papier.'
      ],
      bild: 'Ein verschneiter Hang mit einem Schneemann mit schwarzem Hut, davor zwei Kinder aus Holz und zwei Schlitten.' },
    { id: 'wk_wi07c', sheet: 'wk_wi07', name: 'Die Eiskristalle', acc: 'die Eiskristalle', to: 'zu den Eiskristallen', dat: 'den Eiskristallen',
      unlock: 3, color: '#9fbfd6', mix: { ieei: 4, wortsuche: 3 },
      intro: 'Am Waldrand ragen große Eiskristalle aus dem Schnee. Sie glänzen wie Glas in der Sonne. Ein Schneehase sitzt davor, und ein kleiner Zwerg mit weißer Mütze bestaunt das Funkeln.',
      outdoor: [
        'Fang eine Schneeflocke auf einem dunklen Ärmel und schau sie dir ganz genau an. Wie viele Zacken hat sie?',
        'Such an Zweigen, Gräsern oder Zäunen nach Raureif. Er sieht aus wie feine Federn aus Eis.',
        'Such einen Eiszapfen und schau, wie das Licht durch ihn hindurchscheint.',
        'Geh am Morgen ans Fenster und schau, ob Eisblumen daran gewachsen sind.'
      ],
      hands: [
        'Falte ein Blatt Papier mehrmals und schneide Zacken hinein. Falte es auf: ein Schneekristall!',
        'Leg mit Zahnstochern einen Stern mit sechs Strahlen.',
        'Mal mit weißer Kreide Eiskristalle auf dunkles Papier.'
      ],
      bild: 'Große, durchscheinende Eiskristalle im Schnee, davor ein Schneehase und ein kleiner Zwerg mit weißer Mütze.' },
    { id: 'wk_wi07d', sheet: 'wk_wi07', name: 'Die Wärmhütte', acc: 'die Wärmhütte', to: 'zur Wärmhütte', dat: 'der Wärmhütte',
      unlock: 5, color: '#a8744a', mix: { tu: 3, minibuch: 3 },
      intro: 'Oben vor den Tannen steht die Wärmhütte. Neben der Tür liegt ein Stapel Holz, und über dem Feuer dampft ein Kessel mit heißem Apfelsaft. Wer vom Eis kommt, darf sich hier auf der Bank aufwärmen.',
      outdoor: [
        'Hol mit einem Erwachsenen ein paar Holzscheite herein und schichte sie ordentlich auf.',
        'Komm nach dem Spielen im Schnee herein und spür, wie deine Finger langsam warm werden.',
        'Schau, aus welchen Schornsteinen Rauch aufsteigt. Wohin weht der Wind ihn?',
        'Klopf dir vor der Tür den Schnee von den Stiefeln, bevor du hineingehst.'
      ],
      hands: [
        'Mach mit einem Erwachsenen warmen Apfelsaft mit einer Zimtstange.',
        'Leg deine nassen Handschuhe zum Trocknen an einen warmen Ort.',
        'Bau aus Holzklötzen einen Holzstapel, so ordentlich wie vor der Hütte.'
      ],
      bild: 'Eine kleine Holzhütte mit Schnee auf dem Dach, daneben ein Holzstapel und eine Bank, davor eine Figur mit roter Mütze und ein Kessel über dem Feuer.' }
  );

  /* ---- Der Eisweiher: Lückensätze und Wortleitern ---- */
  put('luecke', 'wk_wi07a', [
    { s: 'Die Ente ruft: _!', ok: 'Quak', no: ['Muh', 'Mäh'] },
    { s: 'Im Winter ist es _.', ok: 'kalt', no: ['heiß', 'grün'] },
    { s: 'Der Hase hat lange _.', ok: 'Ohren', no: ['Hosen', 'Socken'] },
    { s: 'Auf dem Weiher ist _.', ok: 'Eis', no: ['Sand', 'Brot'] },
    { s: 'Wir rodeln mit dem _.', ok: 'Schlitten', no: ['Schlüssel', 'Schinken'] }
  ], [
    { s: 'Das Eis auf dem Weiher ist dick und _.', ok: 'fest', no: ['weich', 'warm'] },
    { s: 'Unter dem Eis schwimmen die _.', ok: 'Fische', no: ['Vögel', 'Hasen'] },
    { s: 'Mit den Schlittschuhen gleiten wir über das _.', ok: 'Eis', no: ['Dach', 'Feuer'] },
    { s: 'Wenn das Eis knackt, gehen wir sofort ans _.', ok: 'Ufer', no: ['Ohr', 'Dach'] },
    { s: 'Die Ente watschelt über das glatte Eis und _.', ok: 'rutscht', no: ['schwimmt', 'taucht'] }
  ], [
    { s: 'Bevor wir aufs Eis gehen, prüft der Großvater, ob es uns _.', ok: 'trägt', no: ['schmeckt', 'singt'] },
    { s: 'Im blanken Eis sind kleine Luftblasen wie Perlen _.', ok: 'eingefroren', no: ['eingepackt', 'eingeladen'] },
    { s: 'Die Kinder fassen sich an den Händen und laufen eine lange _.', ok: 'Schlange', no: ['Schlinge', 'Schlucht'] },
    { s: 'Wenn es tagelang friert, wird das Eis jeden Tag ein wenig _.', ok: 'dicker', no: ['dünner', 'wärmer'] },
    { s: 'Nach dem Eislaufen sind unsere Wangen rot und die Zehen _.', ok: 'kalt', no: ['grün', 'heiß'] }
  ]);
  put('wortleiter', 'wk_wi07a', [
    { start: W('Tee', '🍵'), steps: [W('See', '🌊'), W('Fee', '🧚')] },
    { start: W('Maus', '🐭'), steps: [W('Haus', '🏠')] },
    { start: W('Hase', '🐇'), steps: [W('Nase', '👃'), W('Vase', '🏺')] },
    { start: W('Wind', '🌬️'), steps: [W('Kind', '🧒'), W('Rind', '🐄')] },
    { start: W('Zahn', '🦷'), steps: [W('Hahn', '🐓'), W('Kahn', '🛶')] }
  ], [
    { start: W('Bach', '🏞️'), steps: [W('Dach', '🏠')] },
    { start: W('Tanne', '🌲'), steps: [W('Wanne', '🛁')] },
    { start: W('Wurst', '🌭'), steps: [W('Durst', '🥤')] },
    { start: W('Kiste', '📦'), steps: [W('Küste', '🏖️')] },
    { start: W('Rose', '🌹'), steps: [W('Hose', '👖'), W('Hase', '🐇')] }
  ], [
    { start: W('Flocke', '❄️'), steps: [W('Glocke', '🔔')] },
    { start: W('Becher', '🥤'), steps: [W('Bücher', '📚')] },
    { start: W('Mauer', '🧱'), steps: [W('Bauer', '👨‍🌾')] },
    { start: W('Gabel', '🍴'), steps: [W('Kabel', '🔌')] },
    { start: W('Hammer', '🔨'), steps: [W('Hummer', '🦞')] }
  ]);

  /* ---- Der Schlittenhang: Wörter zusammensetzen und Blitzlesen ---- */
  put('kompo', 'wk_wi07b', [
    { parts: ['Schnee', 'ball'], w: 'Schnee|ball', e: '❄️' },
    { parts: ['Eis', 'bahn'], w: 'Eis|bahn', e: '⛸️' },
    { parts: ['Hand', 'schuh'], w: 'Hand|schuh', e: '🧤' },
    { parts: ['Wind', 'jacke'], w: 'Wind|ja|cke', e: '🧥' },
    { parts: ['Rodel', 'bahn'], w: 'Ro|del|bahn', e: '🛷' }
  ], [
    { parts: ['Schlitten', 'hang'], w: 'Schlit|ten|hang', e: '🛷' },
    { parts: ['Winter', 'stiefel'], w: 'Win|ter|stie|fel', e: '🥾' },
    { parts: ['Schnee', 'engel'], w: 'Schnee|en|gel', e: '👼' },
    { parts: ['Möhren', 'nase'], w: 'Möh|ren|na|se', e: '🥕' },
    { parts: ['Zipfel', 'mütze'], w: 'Zip|fel|müt|ze', e: '🧢' }
  ], [
    { parts: ['Schnee', 'mann', 'hut'], w: 'Schnee|mann|hut', e: '🎩', decoy: ['Hund'] },
    { parts: ['Winter', 'sonnen', 'schein'], w: 'Win|ter|son|nen|schein', e: '☀️', decoy: ['Topf'] },
    { parts: ['Schnee', 'flocken', 'tanz'], w: 'Schnee|flo|cken|tanz', e: '❄️', decoy: ['Hut'] },
    { parts: ['Holz', 'schlitten', 'kufe'], w: 'Holz|schlit|ten|ku|fe', e: '🛷', decoy: ['Stein'] },
    { parts: ['Berg', 'hütten', 'tee'], w: 'Berg|hüt|ten|tee', e: '🍵', decoy: ['Kuh'] }
  ]);
  put('blitz', 'wk_wi07b', [
    { w: 'Hang', no: ['Hand', 'Gang'] },
    { w: 'Hut', no: ['Mut', 'Hund'] },
    { w: 'Rodel', no: ['Rudel', 'Nudel'] },
    { w: 'Schnee', no: ['Schere', 'Schnecke'] },
    { w: 'Nase', no: ['Hase', 'Nest'] }
  ], [
    { w: 'Schlitten', no: ['Schlitzen', 'Schnitten'] },
    { w: 'Möhre', no: ['Mühle', 'Röhre'] },
    { w: 'Kohle', no: ['Kehle', 'Kohl'] },
    { w: 'Mütze', no: ['Pfütze', 'Mücke'] },
    { w: 'Kufen', no: ['Kugeln', 'Kuchen'] }
  ], [
    { w: 'Schneemann', no: ['Schneeman', 'Schnemann'] },
    { w: 'rodeln', no: ['radeln', 'rudern'] },
    { w: 'Schlittenhang', no: ['Schlittenhund', 'Schlittenfang'] },
    { w: 'Zipfelmütze', no: ['Zipfelmuster', 'Zapfenmütze'] },
    { w: 'hinuntersausen', no: ['hinunterlaufen', 'hinaufsausen'] }
  ]);

  /* ---- Die Eiskristalle: ie oder ei, Wörter suchen ---- */
  put('ieei', 'wk_wi07c', [
    { w: 'Eis' }, { w: 'Reif' }, { w: 'weiß' }, { w: 'Tier' }, { w: 'Lied' }, { w: 'tief' }
  ], [
    { w: 'Kreis' }, { w: 'Zweig' }, { w: 'Eiszapfen' }, { w: 'Spiegel' }, { w: 'frieren' }, { w: 'Riese' }
  ], [
    { w: 'Raureif' }, { w: 'gleiten' }, { w: 'Eiskristall' }, { w: 'gefrieren' }, { w: 'zierlich' }, { w: 'niedlich' }
  ]);
  put('wortsuche', 'wk_wi07c', [
    { words: ['EIS', 'HASE'], e: ['🧊', '🐇'] },
    { words: ['REIF', 'SONNE'], e: ['❄️', '☀️'] },
    { words: ['ZWERG', 'MÜTZE'] },
    { words: ['KALT', 'HELL'] },
    { words: ['SCHNEE', 'OHR'], e: ['⛄', '👂'] }
  ], [
    { words: ['ZACKE', 'GLANZ', 'EIS'] },
    { words: ['FROST', 'REIF', 'HASE'], e: ['🥶', '❄️', '🐇'] },
    { words: ['LICHT', 'SONNE', 'EIS'], e: ['💡', '☀️', '🧊'] },
    { words: ['ZWERG', 'STERN', 'GLAS'] },
    { words: ['FLOCKE', 'WIND', 'EIS'], size: 6, e: ['❄️', '🌬️', '🧊'] }
  ], [
    { words: ['ZAPFEN', 'KÄLTE', 'REIF'], size: 6 },
    { words: ['FUNKEN', 'SPITZE', 'EIS'], size: 6 },
    { words: ['ZWERG', 'MÜTZE', 'HASE', 'EIS'], size: 6 },
    { words: ['FROST', 'WINTER', 'KALT'], size: 6 },
    { words: ['SCHNEE', 'STERN', 'LICHT', 'REIF'], size: 6 }
  ]);

  /* ---- Die Wärmhütte: Aufträge ausführen und kleine Bücher ---- */
  put('tu', 'wk_wi07d', [
    { s: 'Tipp auf den Kessel.', things: [M('kessel', 'svg:topf', 'Kessel'), M('bank', '🪑', 'Bank'), M('holz', 'svg:holz', 'Holz')], ans: { tap: 'kessel' } },
    { s: 'Tipp auf die Mütze.', things: [M('schal', '🧣', 'Schal'), M('muetze', '🧢', 'Mütze'), M('handschuh', '🧤', 'Handschuh')], ans: { tap: 'muetze' } },
    { s: 'Gib dem Hasen die Möhre.', things: [M('moehre', '🥕', 'Möhre'), M('eis', '🧊', 'Eis')], targets: [M('hase', '🐇', 'Hase'), M('ente', '🦆', 'Ente')], ans: { drag: 'moehre', to: 'hase' } },
    { s: 'Leg den Schal auf die Bank.', things: [M('apfel', '🍎', 'Apfel'), M('schal', '🧣', 'Schal')], targets: [M('feuer', '🔥', 'Feuer'), M('bank', '🪑', 'Bank')], ans: { drag: 'schal', to: 'bank' } },
    { s: 'Tipp auf den Becher.', things: [M('kanne', 'svg:kanne', 'Kanne'), M('teller', '🍽️', 'Teller'), M('becher', '☕', 'Becher')], ans: { tap: 'becher' } }
  ], [
    { s: 'Stell die nassen Stiefel neben den Ofen.', things: [M('stiefel', '👢', 'Stiefel'), M('buch', '📖', 'Buch')], targets: [M('tuer', '🚪', 'Tür'), M('ofen', 'svg:ofen', 'Ofen')], ans: { drag: 'stiefel', to: 'ofen' } },
    { s: 'Gieß mit der Kanne Apfelsaft in den Becher.', things: [M('schnee', '❄️', 'Schnee'), M('kanne', 'svg:kanne', 'Kanne')], targets: [M('becher', '☕', 'Becher'), M('stiefel', '👢', 'Stiefel')], ans: { drag: 'kanne', to: 'becher' } },
    { s: 'Leg einen Apfel in den Kessel.', things: [M('apfel', '🍎', 'Apfel'), M('stein', 'svg:stein', 'Stein')], targets: [M('schlitten', '🛷', 'Schlitten'), M('kessel', 'svg:topf', 'Kessel')], ans: { drag: 'apfel', to: 'kessel' } },
    { s: 'Tipp auf das, was uns wärmt.', things: [M('eis', '🧊', 'Eis'), M('feuer', '🔥', 'Feuer'), M('schnee', '❄️', 'Schnee')], ans: { tap: 'feuer' } },
    { s: 'Leg den nassen Handschuh auf die Bank am Feuer.', things: [M('handschuh', '🧤', 'Handschuh'), M('hut', '🎩', 'Hut')], targets: [M('bank', '🪑', 'Bank'), M('weiher', '🧊', 'Weiher')], ans: { drag: 'handschuh', to: 'bank' } }
  ], [
    { s: 'In der Hütte fehlt noch Holz. Trag ein Scheit vom Stapel zum Feuer unter dem Kessel.', things: [M('schnee', '❄️', 'Schnee'), M('holz', 'svg:holz', 'Scheit'), M('apfel', '🍎', 'Apfel')], targets: [M('feuer', '🔥', 'Feuer'), M('bank', '🪑', 'Bank')], ans: { drag: 'holz', to: 'feuer' } },
    { s: 'Der Apfelsaft ist fertig. Tipp nicht auf die Kanne, sondern auf den Becher, aus dem du trinkst.', things: [M('kanne', 'svg:kanne', 'Kanne'), M('becher', '☕', 'Becher'), M('kessel', 'svg:topf', 'Kessel')], ans: { tap: 'becher' } },
    { s: 'Draußen ist es kalt geworden. Leg dem Schneemann den Schal um, damit er nicht friert.', things: [M('kerze', '🕯️', 'Kerze'), M('schal', '🧣', 'Schal'), M('holz', 'svg:holz', 'Holz')], targets: [M('hase', '🐇', 'Hase'), M('schneemann', '⛄', 'Schneemann')], ans: { drag: 'schal', to: 'schneemann' } },
    { s: 'Die Schlittschuhe sind nass. Leg sie zum Trocknen nicht in den Schnee, sondern auf die Bank.', things: [M('schlittschuh', '⛸️', 'Schlittschuhe'), M('apfel', '🍎', 'Apfel')], targets: [M('schnee', '❄️', 'Schnee'), M('bank', '🪑', 'Bank')], ans: { drag: 'schlittschuh', to: 'bank' } },
    { s: 'Der Zwerg möchte sich aufwärmen. Bring ihn zur Hütte und nicht zum Eis.', things: [M('zwerg', '🧙', 'Zwerg'), M('hase', '🐇', 'Hase')], targets: [M('eis', '🧊', 'Eis'), M('huette', '🏠', 'Hütte')], ans: { drag: 'zwerg', to: 'huette' } }
  ]);
  put('minibuch', 'wk_wi07d', [
    { title: 'Die Hütte', e: '🏠', pages: ['Die Hütte ist klein.', 'Drinnen ist es warm.', 'Wir sitzen auf der Bank.'],
      q: { q: 'Wie ist es in der Hütte?', opts: ['nass', 'warm', 'laut'], ok: 1 } },
    { title: 'Der Kessel', e: '🔥', pages: ['Das Feuer brennt.', 'Der Kessel ist heiß.', 'Es dampft und duftet.'],
      q: { q: 'Was ist heiß?', opts: ['die Bank', 'der Schnee', 'der Kessel'], ok: 2 } },
    { title: 'Kalte Hände', e: '🧤', pages: ['Mir ist kalt.', 'Ich puste in die Hände.', 'Nun sind sie warm.'],
      q: { q: 'Wohin pustet das Kind?', opts: ['in die Hände', 'in den Schnee', 'in den Tee'], ok: 0 } },
    { title: 'Das Holz', e: '🌲', pages: ['Opa hackt Holz.', 'Ich trage es zur Hütte.', 'Wir legen es auf den Stapel.'],
      q: { q: 'Wer hackt Holz?', opts: ['Oma', 'Opa', 'der Hase'], ok: 1 } },
    { title: 'Der Hase', e: '🐇', pages: ['Ein Hase hoppelt vorbei.', 'Er sieht das Feuer.', 'Dann hoppelt er weiter.'],
      q: { q: 'Was sieht der Hase?', opts: ['das Eis', 'das Feuer', 'den Mond'], ok: 1 } }
  ], [
    { title: 'Nach dem Eislaufen', e: '⛸️', pages: ['Die Kinder kommen vom Weiher.', 'Ihre Wangen sind rot vor Kälte.', 'In der Hütte ziehen sie die Stiefel aus.', 'Dann setzen sie sich ans Feuer.'],
      q: { q: 'Wo setzen sich die Kinder hin?', opts: ['an den Weiher', 'ans Feuer', 'auf den Schlitten'], ok: 1 } },
    { title: 'Heißer Apfelsaft', e: '🍎', pages: ['Im Kessel wird Apfelsaft warm.', 'Die Großmutter gibt eine Zimtstange hinein.', 'Bald duftet die ganze Hütte.', 'Jeder bekommt einen vollen Becher.'],
      q: { q: 'Was gibt die Großmutter hinein?', opts: ['eine Zimtstange', 'einen Löffel Honig', 'eine Möhre'], ok: 0 } },
    { title: 'Der Holzstapel', e: '🌲', pages: ['Neben der Hütte liegt viel Holz.', 'Im Sommer hat der Großvater es gehackt.', 'Jetzt ist es schön trocken.', 'Es brennt gut und hält die Hütte warm.'],
      q: { q: 'Wann hat der Großvater das Holz gehackt?', opts: ['im Winter', 'gestern', 'im Sommer'], ok: 2 } },
    { title: 'Nasse Handschuhe', e: '🧤', pages: ['Die Handschuhe sind ganz nass vom Schnee.', '{name} hängt sie neben das Feuer.', 'Bald dampfen sie ein bisschen.', 'Nach einer Weile sind sie trocken und warm.'],
      q: { q: 'Wohin hängt {name} die Handschuhe?', opts: ['neben das Feuer', 'an den Baum', 'in den Schnee'], ok: 0 } },
    { title: 'Der Hüttenwirt', e: '🏠', pages: ['Vor der Hütte steht ein Mann mit roter Mütze.', 'Er passt gut auf das Feuer auf.', 'Wer friert, bekommt bei ihm einen Platz auf der Bank.', 'Für die Kinder hat er warme Decken.'],
      q: { q: 'Was hat der Mann für die Kinder?', opts: ['Schlittschuhe', 'warme Decken', 'Schneebälle'], ok: 1 } }
  ], [
    { title: 'Warum das Eis trägt', e: '🧊',
      pages: ['Wenn es viele Nächte lang friert, wird das Wasser im Weiher zu Eis. Zuerst ist die Eisschicht ganz dünn.', 'Mit jeder kalten Nacht wird sie dicker. Erst wenn sie dick genug ist, darf man darauf gehen.', 'Darum prüfen die Erwachsenen das Eis immer zuerst. Sie wissen, wo es sicher ist.', 'Unter dem Eis ist das Wasser nicht gefroren. Dort schwimmen die Fische ganz langsam.'],
      q: { q: 'Wo schwimmen die Fische im Winter?', opts: ['auf dem Eis', 'unter dem Eis', 'im Kessel'], ok: 1 } },
    { title: 'Die Holzente', e: '🦆',
      pages: ['Auf dem Weiher steht eine Ente aus Holz. Der Großvater hat sie geschnitzt.', 'Sie zeigt den Kindern, bis wohin das Eis sicher ist.', 'Hinter der Ente ist das Eis zu dünn. Dort darf niemand hinlaufen.', 'So passt die kleine Holzente auf alle auf.'],
      q: { q: 'Was zeigt die Holzente?', opts: ['wo die Hütte steht', 'wo das Eis sicher ist', 'wo die Fische schlafen'], ok: 1 } },
    { title: 'Das Feuer unter dem Kessel', e: '🔥',
      pages: ['Unter dem Kessel brennt ein kleines Feuer. Es knistert und knackt.', 'Der Mann mit der roten Mütze legt nur trockenes Holz nach. Nasses Holz würde qualmen.', 'Die Kinder halten ihre Hände in die Wärme. Ihre Finger kribbeln.', 'Das Kribbeln zeigt: Jetzt kommt die Wärme zurück in die Finger.'],
      q: { q: 'Warum legt der Mann nur trockenes Holz nach?', opts: ['Nasses Holz würde qualmen.', 'Trockenes Holz ist schwerer.', 'Nasses Holz ist zu laut.'], ok: 0 } },
    { title: 'Eine Pause auf der Bank', e: '🪑',
      pages: ['{name} sitzt auf der Bank vor der Hütte und hält den warmen Becher fest.', 'Von hier kann man den ganzen Weiher sehen. Die Kinder ziehen dort ihre Kreise.', 'Die Sonne steht schon tief über den Tannen. Bald wird es dunkel.', 'Dann zündet {name} die kleine Laterne an, und alle gehen gemeinsam heim.'],
      q: { q: 'Was zündet {name} an?', opts: ['das Feuer', 'die kleine Laterne', 'eine Kerze im Fenster'], ok: 1 } },
    { title: 'Ein Kessel für alle', e: '🍵',
      pages: ['Jeder, der zur Wärmhütte kommt, bringt etwas mit. Der Bäcker bringt Brot, die Nachbarin bringt Äpfel.', 'Die Kinder sammeln trockene Zweige für das Feuer.', 'Alles kommt zusammen in die Hütte. So reicht es für alle.', 'Am Ende des Tages ist der Kessel leer, aber alle sind satt und warm.'],
      q: { q: 'Was bringt die Nachbarin mit?', opts: ['Brot', 'Äpfel', 'Zweige'], ok: 1 } }
  ]);

  C.story.push(
    { id: 'wk_wi07k1', sheet: 'wk_wi07', title: 'Auf dem Eis', need: 0,
      text: 'Nach vielen kalten Nächten ist der Weiher fest zugefroren. Der Großvater klopft mit seinem Stock aufs Eis und horcht. „Es trägt“, sagt er und stellt die kleine Holzente dorthin, wo das sichere Eis aufhört. Dann gleiten die Kinder los, und {name} gleitet mit. Erst geht es wackelig, dann immer leichter, wie eine Feder im Wind. Am Hang daneben sausen die Schlitten an einem Schneemann mit schwarzem Hut vorbei. Unter dem blanken Eis sieht {name} einen Fisch, der ganz langsam seine Kreise zieht. „Er schläft fast“, flüstert der Großvater.' },
    { id: 'wk_wi07k2', sheet: 'wk_wi07', title: 'Licht im Eis', need: 4,
      text: 'Am Nachmittag entdeckt {name} am Waldrand etwas Wunderbares. Dort ragen große Eiskristalle aus dem Schnee, klar wie Glas. Ein Schneehase sitzt davor, und ein kleiner Zwerg mit weißer Mütze nickt {name} freundlich zu. „Die hat der Frost in den kalten Nächten gebaut“, sagt der Zwerg. „Halt einmal dein Licht daran.“ {name} hält die kleine Laterne ganz nah an das Eis. Da funkeln die Kristalle in allen Farben, rot, gelb und blau. Danach wärmen sich alle in der Hütte am Kessel mit heißem Apfelsaft.' }
  );
})(window.L = window.L || {});
