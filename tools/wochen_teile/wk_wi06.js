/* Woche 6 (5.–11.1.) – Drei Könige: Sternsinger und Karawane.
 * Orte (Bild): Die Karawane, Die Sternsinger, Das Königszelt, Der Stern über dem Stall.
 * Roter Faden: Der helle Stern aus der längsten Nacht hat auf die Könige gewartet. {name} zeigt ihnen
 * mit der kleinen Laterne den Weg zum Stall und findet am Ende eine kleine goldene Krone im Schnee.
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
  function M(id, e, label) { return { id: id, e: e, label: label }; }

  C.sheets.push({ id: 'wk_wi06', name: 'Die Drei Könige', book: 'Winter', season: 'winter', week: 6, color: '#8a5a7a' });
  C.wochen.wk_wi06 = {
    thema: 'Drei Könige: Sternsinger und Karawane',
    gruss: 'Diese Woche kommen die Drei Könige mit ihren Kamelen. Die Sternsinger ziehen mit dem Stern von Haus zu Haus.',
    vorschau: 'Bald kommen drei Könige von weit her. Ein Stern zeigt ihnen den Weg.',
    spruch: ['Drei Könige aus fernem Land,', 'ein heller Stern hat sie gesandt.', 'Sie bringen Gold und Weihrauch mit', 'und gehen still mit leisem Schritt.'],
    fund: { e: '👑', t: 'Königskrone' },
    szene: 'Abendlicht im Schnee: vorn auf einem hellen Sandweg die Karawane mit zwei Kamelen und drei Königen in Lila, Gelb und Rot; rechts daneben ein verschneites Haus, vor dem drei Sternsinger mit Kronen und Sternstäben stehen; in der Mitte das rote Königszelt mit gestreiftem Teppich, einem Korb voll Früchte, Kerzen und einer Laterne; oben der offene Holzstall mit Krippe, einer Figur und einem Schaf, über dem Dach ein goldener Schweifstern. Der Himmel glüht rosa und blau.'
  };

  C.places.push(
    { id: 'wk_wi06a', sheet: 'wk_wi06', name: 'Die Karawane', acc: 'die Karawane', to: 'zur Karawane', dat: 'der Karawane',
      unlock: 0, color: '#b08a5a', mix: { weg: 3, paare: 3 },
      intro: 'Über den Sandweg kommen zwei Kamele. Neben ihnen gehen drei Könige mit goldenen Kronen. Sie sind von weit her gereist und folgen dem Stern.',
      outdoor: [
        'Geh mit einem Erwachsenen eine lange Runde und stell dir vor, du bist ein König auf großer Reise.',
        'Schau am Abend, ob du den hellsten Stern am Himmel findest. In welche Richtung leuchtet er?',
        'Geht hintereinander wie eine Karawane, ganz langsam und gleichmäßig, Schritt für Schritt.',
        'Such draußen Spuren im Schnee oder im Matsch. Wer ist hier gegangen?'
      ],
      hands: [
        'Bastle aus goldenem Papier eine Krone mit Zacken.',
        'Forme aus Knete oder Bienenwachs ein Kamel mit einem Höcker.',
        'Leg mit einer Schnur einen langen Weg durch das Zimmer und lass deine Spielfiguren darauf reisen.'
      ],
      bild: 'Zwei Kamele aus Holz auf einem hellen Sandweg im Schnee, davor drei Könige mit goldenen Kronen in Lila, Gelb und Rot.' },
    { id: 'wk_wi06b', sheet: 'wk_wi06', name: 'Die Sternsinger', acc: 'die Sternsinger', to: 'zu den Sternsingern', dat: 'den Sternsingern',
      unlock: 1, color: '#c9a040', mix: { dialog: 3, genau: 4 },
      intro: 'Vor dem verschneiten Haus stehen drei Kinder mit Kronen und goldenen Sternen an langen Stäben. Es sind die Sternsinger. Sie singen ein Lied und wünschen dem Haus Segen für das neue Jahr.',
      outdoor: [
        'Schau beim Spazierengehen, ob über einer Haustür ein Segen mit Kreide geschrieben steht.',
        'Sing draußen vor der Haustür ein Lied, das du gut kennst.',
        'Nimm einen Stock als Sternstab und geh feierlich langsam einmal um das Haus.',
        'Klopf mit einem Erwachsenen bei Nachbarn an und wünscht ihnen ein gutes neues Jahr.'
      ],
      hands: [
        'Schneide aus Goldpapier einen großen Stern und kleb ihn an einen Stock.',
        'Mal mit Kreide einen Stern auf eine Tafel oder auf die Steine vor dem Haus.',
        'Leg dir ein großes Tuch als Königsmantel um die Schultern.'
      ],
      bild: 'Ein verschneites Haus mit warm leuchtendem Fenster, davor drei Sternsinger mit Kronen und Sternstäben, eine Figur an der Tür und eine Kerze im Schnee.' },
    { id: 'wk_wi06c', sheet: 'wk_wi06', name: 'Das Königszelt', acc: 'das Königszelt', to: 'zum Königszelt', dat: 'dem Königszelt',
      unlock: 3, color: '#c4553a', mix: { sortier: 3, wortbild: 3 },
      intro: 'Am Waldrand haben die Könige ein rotes Zelt aufgeschlagen. Davor liegt ein gestreifter Teppich, und im Korb sind Früchte für die Reise. Eine Laterne und zwei Kerzen leuchten im Schnee.',
      outdoor: [
        'Bau mit einem Erwachsenen draußen aus Ästen und einer alten Decke ein kleines Zelt.',
        'Such einen Tannenzapfen und schau, ob seine Schuppen offen oder geschlossen sind.',
        'Setz dich draußen auf eine Decke und lausche, wie still es am Abend wird.',
        'Pack einen kleinen Korb mit Proviant und mach mit einem Erwachsenen eine Winterwanderung.'
      ],
      hands: [
        'Spann ein Tuch über zwei Stühle. Das ist dein Königszelt.',
        'Flicht aus bunten Papierstreifen einen kleinen Teppich.',
        'Leg in einen Korb drei kleine Schätze, die du für die Könige findest.'
      ],
      bild: 'Ein rotes Zelt im Schnee, davor ein gestreifter Teppich in Lila und Gold, ein Korb mit Früchten, ein Tannenzapfen, zwei Kerzen und eine Laterne.' },
    { id: 'wk_wi06d', sheet: 'wk_wi06', name: 'Der Stern über dem Stall', acc: 'den Stern über dem Stall', to: 'zum Stern über dem Stall', dat: 'dem Stern über dem Stall',
      unlock: 5, color: '#d6a94a', mix: { treppe: 3, fehler: 4 },
      intro: 'Über dem kleinen Stall leuchtet ein goldener Stern mit einem langen Schweif. Drinnen liegt das Kind in der Krippe. Ein Schaf steht vor der Tür, als ob es Wache hält.',
      outdoor: [
        'Schau am Abend nach dem hellsten Stern. Bleib stehen und stell dir vor, er zeigt dir einen Weg.',
        'Such draußen etwas Goldenes oder Gelbes: ein Blatt, einen Stein oder ein Licht im Fenster.',
        'Geh ganz leise wie die Könige zu einem Ort, an dem du gern bist.',
        'Schau, ob bei euch ein Stall, eine Scheune oder ein Schuppen steht. Wer wohnt darin?'
      ],
      hands: [
        'Schneide aus Goldpapier einen Stern mit einem langen Schweif.',
        'Forme aus Knete oder Bienenwachs drei kleine Geschenke, wie sie die Könige bringen.',
        'Bau aus Bauklötzen einen Stall und stell einen Stern aus Papier auf das Dach.'
      ],
      bild: 'Ein offener Holzstall mit Schnee auf dem Dach und einem goldenen Schweifstern darüber, darin die Krippe mit dem Kind, davor eine graue Figur und ein Schaf.' }
  );

  /* ---- Die Karawane: Wege lesen und Paare finden ---- */
  var KAMEL = M('kamel', '🐫', 'Kamel'), ZELT = M('zelt', '⛺', 'Zelt'), STERN = M('stern', '⭐', 'Stern'), TANNE = M('tanne', '🌲', 'Tanne'),
    PALME = M('palme', '🌴', 'Palme'), BRUNNEN = M('brunnen', '⛲', 'Brunnen'), BURG = M('burg', '🏰', 'Burg'), HAUS = M('haus', '🏠', 'Haus'),
    STALL = M('stall', '🐑', 'Stall'), BERG = M('berg', '⛰️', 'Berg'), BRUECKE = M('bruecke', '🌉', 'Brücke'), FLUSS = M('fluss', '🌊', 'Fluss');
  put('weg', 'wk_wi06a', [
    { text: 'Geh zum Kamel. Dann geh zum Zelt.', marks: [KAMEL, ZELT, STERN, TANNE], order: ['kamel', 'zelt'] },
    { text: 'Geh zur Palme. Dann geh zum Brunnen.', marks: [PALME, BRUNNEN, BURG, ZELT], order: ['palme', 'brunnen'] },
    { text: 'Geh zum Haus. Dann geh zum Stall.', marks: [HAUS, STALL, BERG, TANNE], order: ['haus', 'stall'] },
    { text: 'Geh zum Berg. Dann geh zum Stern.', marks: [BERG, STERN, KAMEL, HAUS], order: ['berg', 'stern'] },
    { text: 'Geh zur Burg. Dann geh zur Tanne.', marks: [BURG, TANNE, PALME, STALL], order: ['burg', 'tanne'] }
  ], [
    { text: 'Die Könige reiten erst zur Burg, dann über die Brücke und dann zur Palme.', marks: [BURG, BRUECKE, PALME, BERG, ZELT], order: ['burg', 'bruecke', 'palme'] },
    { text: 'Geh zuerst zum Brunnen und gib den Kamelen Wasser. Danach geht es zum Zelt und dann zum Berg.', marks: [BRUNNEN, ZELT, BERG, HAUS, STERN], order: ['brunnen', 'zelt', 'berg'] },
    { text: 'Die Karawane zieht vom Zelt zur Tanne. Von der Tanne geht sie weiter zum Stall.', marks: [ZELT, TANNE, STALL, BRUNNEN, BURG], order: ['zelt', 'tanne', 'stall'] },
    { text: 'Erst geht es über den Fluss, dann zum Berg und zuletzt zum Haus.', marks: [FLUSS, BERG, HAUS, PALME, STERN], order: ['fluss', 'berg', 'haus'] },
    { text: 'Kaspar reitet zur Palme und rastet dort. Dann reitet er zum Brunnen und weiter zur Burg.', marks: [PALME, BRUNNEN, BURG, ZELT, BRUECKE], order: ['palme', 'brunnen', 'burg'] }
  ], [
    { text: 'Bevor die Könige zum Stall gehen, fragen sie in der Burg nach dem Weg. Dazwischen machen sie Rast am Brunnen.', marks: [BURG, BRUNNEN, STALL, ZELT, PALME, BERG], order: ['burg', 'brunnen', 'stall'] },
    { text: 'Die Karawane rastet zuerst bei der Palme. Danach zieht sie über die Brücke, aber nicht zur Burg. Zuletzt steigt sie auf den Berg.', marks: [PALME, BRUECKE, BURG, BERG, HAUS], order: ['palme', 'bruecke', 'berg'] },
    { text: 'Der Stern führt dich zuerst zum Brunnen, dann zum Fluss. Vom Fluss gehst du zur Tanne und von dort zum Stall.', marks: [BRUNNEN, FLUSS, TANNE, STALL, BURG, BERG], order: ['brunnen', 'fluss', 'tanne', 'stall'] },
    { text: 'Melchior hat seinen Beutel am Zelt vergessen. Er reitet vom Brunnen zurück zum Zelt. Dann holt er die anderen ein, die an der Brücke warten.', marks: [BRUNNEN, ZELT, BRUECKE, PALME, HAUS], order: ['brunnen', 'zelt', 'bruecke'] },
    { text: 'Am Abend geht die Karawane zuerst zum Haus und bittet um Wasser. Danach steigt sie auf den Berg. Von oben sehen die Könige den Stall und gehen hinunter zu ihm.', marks: [HAUS, BERG, STALL, BURG, FLUSS, PALME], order: ['haus', 'berg', 'stall'] }
  ]);
  put('paare', 'wk_wi06a', [
    { kind: 'bild', pairs: [['Kamel', '🐫'], ['Krone', '👑'], ['Stern', '⭐'], ['Zelt', '⛺']] },
    { kind: 'bild', pairs: [['Palme', '🌴'], ['Mond', '🌙'], ['Kerze', '🕯️'], ['Schaf', '🐑']] },
    { kind: 'gegenteil', pairs: [['groß', 'klein'], ['alt', 'jung'], ['hell', 'dunkel'], ['nah', 'fern']] },
    { kind: 'reim', pairs: [['Stern', 'gern'], ['Sand', 'Hand'], ['Haus', 'Maus'], ['Zelt', 'Feld']] },
    { kind: 'bild', pairs: [['Berg', '⛰️'], ['Haus', '🏠'], ['Burg', '🏰'], ['Brunnen', '⛲']] }
  ], [
    { kind: 'bild', pairs: [['Karawane', '🐫🐫'], ['König', '🤴'], ['Geschenk', '🎁'], ['Laterne', '🏮'], ['Wüste', '🏜️']] },
    { kind: 'gegenteil', pairs: [['kommen', 'gehen'], ['reich', 'arm'], ['schnell', 'langsam'], ['vorn', 'hinten'], ['laut', 'leise']] },
    { kind: 'reim', pairs: [['König', 'wenig'], ['Krone', 'Bohne'], ['Reise', 'leise'], ['Kamel', 'Mehl'], ['Sterne', 'Ferne']] },
    { kind: 'gegenteil', pairs: [['Morgen', 'Abend'], ['oben', 'unten'], ['müde', 'wach'], ['warm', 'kalt'], ['nass', 'trocken']] },
    { kind: 'bild', pairs: [['Kamel', '🐫'], ['Palme', '🌴'], ['Wüste', '🏜️'], ['Sonne', '☀️'], ['Wasser', '💧']] }
  ], [
    { kind: 'gegenteil', pairs: [['ankommen', 'abreisen'], ['Anfang', 'Ende'], ['hungrig', 'satt'], ['Tag', 'Nacht'], ['geben', 'nehmen']] },
    { kind: 'reim', pairs: [['Karawane', 'Fahne'], ['Sternsinger', 'Finger'], ['Weihrauch', 'Bauch'], ['Morgenland', 'Sand'], ['Geschenke', 'Bänke']] },
    { kind: 'bild', pairs: [['Schweifstern', '🌠'], ['Königskrone', '👑'], ['Geschenkband', '🎀'], ['Wüstensand', '🏜️'], ['Kerzenlicht', '🕯️']] },
    { kind: 'gegenteil', pairs: [['Osten', 'Westen'], ['zuerst', 'zuletzt'], ['wenig', 'viel'], ['leicht', 'schwer'], ['fremd', 'bekannt']] },
    { kind: 'reim', pairs: [['Reiseweg', 'Holzsteg'], ['Wüstenwind', 'Königskind'], ['Abendrot', 'Hirtenbrot'], ['Morgenstern', 'Haselkern'], ['Sternenzelt', 'Winterfeld']] }
  ]);

  /* ---- Die Sternsinger: Gespräche und genau lesen ---- */
  put('dialog', 'wk_wi06b', [
    { figs: [T('Sternsinger', '👑'), T('Frau', '👩')], lines: [{ s: 'Wir bringen den Segen.', f: 0 }, { s: 'Kommt herein!', f: 1 }] },
    { figs: [T('Kind', '🧒'), T('König', '🤴')], lines: [{ s: 'Wohin reist du, König?', f: 0 }, { s: 'Ich folge dem Stern.', f: 1 }] },
    { figs: [T('Kamel', '🐫'), T('König', '🤴')], lines: [{ s: 'Steig auf, ich trage dich.', f: 0 }, { s: 'Danke, gutes Kamel.', f: 1 }] },
    { figs: [T('Mann', '👨'), T('Sternsinger', '👑')], lines: [{ s: 'Wer klopft da an meine Tür?', f: 0 }, { s: 'Die Sternsinger!', f: 1 }] },
    { figs: [T('Hund', '🐕'), T('Kind', '🧒')], lines: [{ s: 'Wau, wau!', f: 0 }, { s: 'Psst, Hund, wir singen.', f: 1 }] }
  ], [
    { figs: [T('Sternsinger', '👑'), T('Großmutter', '👵')],
      lines: [{ s: 'Wir sind die Sternsinger und singen für Sie.', f: 0 }, { s: 'Wie schön! Kommt in die warme Stube.', f: 1 }, { s: 'Danke, aber wir müssen noch zu vielen Häusern.', f: 0 }] },
    { figs: [T('Kind', '🧒'), T('Mutter', '👩')],
      lines: [{ s: 'Darf ich dieses Jahr mit den Sternsingern gehen?', f: 0 }, { s: 'Ja, aber zieh dir warme Stiefel an.', f: 1 }, { s: 'Und ich setze meine goldene Krone auf.', f: 0 }] },
    { figs: [T('König', '🤴'), T('Kamel', '🐫')],
      lines: [{ s: 'Kamel, bist du müde?', f: 0 }, { s: 'Ein wenig. Meine Hufe sind kalt vom Schnee.', f: 1 }, { s: 'Dann rasten wir bald am Brunnen.', f: 0 }] },
    { figs: [T('Mann', '👨'), T('Sternsinger', '👑')],
      lines: [{ s: 'Was schreibt ihr da mit Kreide an meine Tür?', f: 0 }, { s: 'Das ist ein Segen für Ihr Haus.', f: 1 }, { s: 'Dann soll er das ganze Jahr dort stehen bleiben.', f: 0 }] },
    { figs: [T('Kind', '🧒'), T('Stern', '⭐')],
      lines: [{ s: 'Stern, warum leuchtest du so hell?', f: 0 }, { s: 'Damit die Könige den Weg finden.', f: 1 }, { s: 'Dann leuchte bitte die ganze Nacht.', f: 0 }] }
  ], [
    { figs: [T('Großvater', '👴'), T('Sternsinger', '👑')],
      lines: [{ s: 'Ihr seht ja aus wie richtige Könige!', f: 0 }, { s: 'Wir haben die Kronen selbst aus Goldpapier gebastelt.', f: 1 }, { s: 'Und wer von euch darf den Stern tragen?', f: 0 }, { s: 'Das darf ich, weil ich die Stange am besten halten kann.', f: 1 }] },
    { figs: [T('König', '🤴'), T('Wirtin', '👩'), T('Kamel', '🐫')],
      lines: [{ s: 'Gute Frau, habt Ihr Wasser für unsere Tiere?', f: 0 }, { s: 'Der Brunnen ist gleich hinter meinem Haus.', f: 1 }, { s: 'Endlich! Ich bin so durstig nach dem langen Weg.', f: 2 }, { s: 'Danke. Morgen ziehen wir weiter, dem Stern nach.', f: 0 }] },
    { figs: [T('Mutter', '👩'), T('Sternsinger', '👑')],
      lines: [{ s: 'Ihr habt so schön gesungen. Wofür sammelt ihr?', f: 0 }, { s: 'Wir sammeln für Kinder, die es nicht so warm haben wie wir.', f: 1 }, { s: 'Dann gebe ich euch gern etwas in eure Dose.', f: 0 }, { s: 'Vielen Dank, und ein gesegnetes neues Jahr!', f: 1 }] },
    { figs: [T('König', '🤴'), T('Hirte', '👨‍🌾')],
      lines: [{ s: 'Hirte, hast du einen hellen Stern gesehen?', f: 0 }, { s: 'Ja, er steht seit Tagen über dem kleinen Stall.', f: 1 }, { s: 'Kannst du uns hinführen? Wir kommen von weit her.', f: 0 }, { s: 'Gern. Folgt mir und meinem Hund durch den Schnee.', f: 1 }] },
    { figs: [T('Kind', '🧒'), T('König', '🤴')],
      lines: [{ s: 'Warum habt ihr so kostbare Geschenke dabei?', f: 0 }, { s: 'Wir bringen sie einem Kind, das in einem Stall geboren ist.', f: 1 }, { s: 'In einem Stall? Da wohnen doch nur Ochs und Esel!', f: 0 }, { s: 'Gerade darum ist es ein besonderes Kind.', f: 1 }] }
  ]);
  put('genau', 'wk_wi06b', [
    { ok: 'Der König hat eine Krone.', no: ['Der König hat eine Krähe.', 'Der Honig hat eine Krone.'] },
    { ok: 'Das Kind trägt einen Stern.', no: ['Das Kind trägt einen Stein.', 'Das Rind trägt einen Stern.'] },
    { ok: 'Wir singen ein Lied.', no: ['Wir sinken ein Lied.', 'Wir singen ein Lid.'] },
    { ok: 'Die Tür ist zu.', no: ['Die Tür ist Zoo.', 'Die Uhr ist zu.'] },
    { ok: 'Das Haus hat ein Dach.', no: ['Das Haus hat ein Bach.', 'Das Haus hat ein Dachs.'] }
  ], [
    { ok: 'Die Sternsinger klopfen an die Tür.', no: ['Die Sternsinger klopfen an die Tier.', 'Die Sternsinger klopfen an die Uhr.'] },
    { ok: 'Mit Kreide schreiben sie den Segen.', no: ['Mit Kreise schreiben sie den Segen.', 'Mit Kreide schreiben sie den Regen.'] },
    { ok: 'Der goldene Stern glänzt im Licht.', no: ['Der goldene Stern gänzt im Licht.', 'Der goldene Stern glänzt im Lich.'] },
    { ok: 'Die Kinder tragen lange Mäntel.', no: ['Die Kinder tragen lange Mandeln.', 'Die Rinder tragen lange Mäntel.'] },
    { ok: 'Die Frau öffnet die Haustür.', no: ['Die Frau öffnet die Hautür.', 'Die Frau ölfnet die Haustür.'] }
  ], [
    { ok: 'Über der Haustür steht der Segen mit Kreide geschrieben.', no: ['Über der Haustür steht der Segel mit Kreide geschrieben.', 'Über der Haustür steht der Segen mit Kreide geschrieen.'] },
    { ok: 'Die Sternsinger sammeln für Kinder in fernen Ländern.', no: ['Die Sternsinger sammeln für Rinder in fernen Ländern.', 'Die Sternsinger sammeln für Kinder in fernen Länden.'] },
    { ok: 'Der Stern an der Stange dreht sich im Wind.', no: ['Der Stern an der Stange dreht sich im Kind.', 'Der Stern an der Strange dreht sich im Wind.'] },
    { ok: 'Nach dem Singen bekommen die Kinder warmen Tee.', no: ['Nach dem Sinken bekommen die Kinder warmen Tee.', 'Nach dem Singen bekommen die Kinder warmen Klee.'] },
    { ok: 'Die drei Könige reisen auf Kamelen durch die Wüste.', no: ['Die drei Könige reisen auf Kamelen durch die Würste.', 'Die drei Könige reisen auf Kamillen durch die Wüste.'] }
  ]);

  /* ---- Das Königszelt: Sortieren und Wortbilder ---- */
  put('sortier', 'wk_wi06c', [
    { cats: [T('im Zelt', '⛺'), T('am Himmel', '🌌')], words: [{ w: 'Decke', c: 0 }, { w: 'Korb', c: 0 }, { w: 'Kissen', c: 0 }, { w: 'Stern', c: 1 }, { w: 'Mond', c: 1 }, { w: 'Wolke', c: 1 }] },
    { cats: [T('Tiere', '🐾'), T('Dinge', '📦')], words: [{ w: 'Kamel', c: 0 }, { w: 'Schaf', c: 0 }, { w: 'Esel', c: 0 }, { w: 'Krone', c: 1 }, { w: 'Zelt', c: 1 }, { w: 'Korb', c: 1 }] },
    { cats: [T('Obst', '🍎'), T('Nüsse', '🌰')], words: [{ w: 'Apfel', c: 0 }, { w: 'Birne', c: 0 }, { w: 'Dattel', c: 0 }, { w: 'Walnuss', c: 1 }, { w: 'Haselnuss', c: 1 }, { w: 'Mandel', c: 1 }] },
    { cats: [T('hell', '☀️'), T('dunkel', '🌑')], words: [{ w: 'Kerze', c: 0 }, { w: 'Sonne', c: 0 }, { w: 'Laterne', c: 0 }, { w: 'Nacht', c: 1 }, { w: 'Höhle', c: 1 }, { w: 'Keller', c: 1 }] },
    { cats: [T('anziehen', '🧥'), T('essen', '🍞')], words: [{ w: 'Mantel', c: 0 }, { w: 'Mütze', c: 0 }, { w: 'Schal', c: 0 }, { w: 'Brot', c: 1 }, { w: 'Feige', c: 1 }, { w: 'Käse', c: 1 }] }
  ], [
    { cats: [T('Geschenke der Könige', '🎁'), T('Sachen für die Reise', '🎒')], words: [{ w: 'Gold', c: 0 }, { w: 'Weihrauch', c: 0 }, { w: 'Myrrhe', c: 0 }, { w: 'Zelt', c: 1 }, { w: 'Decke', c: 1 }, { w: 'Wasserschlauch', c: 1 }] },
    { cats: [T('Wüste', '🏜️'), T('Winter', '❄️')], words: [{ w: 'Sand', c: 0 }, { w: 'Palme', c: 0 }, { w: 'Hitze', c: 0 }, { w: 'Schnee', c: 1 }, { w: 'Schlitten', c: 1 }, { w: 'Eiszapfen', c: 1 }] },
    { cats: [T('am Tag', '☀️'), T('in der Nacht', '🌙')], words: [{ w: 'Mittag', c: 0 }, { w: 'Sonnenschein', c: 0 }, { w: 'Frühstück', c: 0 }, { w: 'Sterne', c: 1 }, { w: 'Mondschein', c: 1 }, { w: 'Traum', c: 1 }] },
    { cats: [T('aus Holz', '🌲'), T('aus Stoff', '🧵')], words: [{ w: 'Zeltstange', c: 0 }, { w: 'Holzlöffel', c: 0 }, { w: 'Wanderstab', c: 0 }, { w: 'Teppich', c: 1 }, { w: 'Mantel', c: 1 }, { w: 'Kissen', c: 1 }] },
    { cats: [T('trinken', '🥛'), T('essen', '🍞')], words: [{ w: 'Wasser', c: 0 }, { w: 'Milch', c: 0 }, { w: 'Tee', c: 0 }, { w: 'Datteln', c: 1 }, { w: 'Brot', c: 1 }, { w: 'Feigen', c: 1 }] }
  ], [
    { cats: [T('Kamel', '🐫'), T('König', '🤴'), T('Zelt', '⛺')], words: [{ w: 'Höcker', c: 0 }, { w: 'Hufe', c: 0 }, { w: 'Zepter', c: 1 }, { w: 'Krone', c: 1 }, { w: 'Zeltstange', c: 2 }, { w: 'Zeltplane', c: 2 }] },
    { cats: [T('Gold', '🥇'), T('Stoff', '🧵'), T('Holz', '🌲')], words: [{ w: 'Krone', c: 0 }, { w: 'Ring', c: 0 }, { w: 'Mantel', c: 1 }, { w: 'Teppich', c: 1 }, { w: 'Wanderstab', c: 2 }, { w: 'Zeltstange', c: 2 }] },
    { cats: [T('Morgen', '🌅'), T('Mittag', '☀️'), T('Abend', '🌇')], words: [{ w: 'Sonnenaufgang', c: 0 }, { w: 'Frühstück', c: 0 }, { w: 'Mittagessen', c: 1 }, { w: 'Mittagshitze', c: 1 }, { w: 'Sonnenuntergang', c: 2 }, { w: 'Abendstern', c: 2 }] },
    { cats: [T('hören', '👂'), T('sehen', '👀'), T('riechen', '👃')], words: [{ w: 'Glockenklang', c: 0 }, { w: 'Gesang', c: 0 }, { w: 'Sternenlicht', c: 1 }, { w: 'Kerzenschein', c: 1 }, { w: 'Weihrauch', c: 2 }, { w: 'Tannenduft', c: 2 }] },
    { cats: [T('Wüste', '🏜️'), T('Wald', '🌲'), T('Wasser', '🌊')], words: [{ w: 'Sanddüne', c: 0 }, { w: 'Kaktus', c: 0 }, { w: 'Tannenzapfen', c: 1 }, { w: 'Eichhörnchen', c: 1 }, { w: 'Fisch', c: 2 }, { w: 'Welle', c: 2 }] }
  ]);
  put('wortbild', 'wk_wi06c', [
    { w: 'Krone', opts: ['Krone', 'Krohne', 'Grone'], e: '👑' },
    { w: 'Zelt', opts: ['Zeld', 'Zelt', 'Selt'], e: '⛺' },
    { w: 'Korb', opts: ['Korp', 'Kob', 'Korb'], e: '🧺' },
    { w: 'Kamel', opts: ['Kamel', 'Kammel', 'Kamehl'], e: '🐫' },
    { w: 'Gold', opts: ['Golt', 'Gold', 'Gols'], e: '🥇' }
  ], [
    { w: 'Teppich', opts: ['Tepich', 'Teppisch', 'Teppich'] },
    { w: 'Laterne', opts: ['Laterne', 'Lalerne', 'Latärne'], e: '🏮' },
    { w: 'König', opts: ['Könich', 'König', 'Köning'], e: '🤴' },
    { w: 'Kerze', opts: ['Kerse', 'Kärze', 'Kerze'], e: '🕯️' },
    { w: 'Wüste', opts: ['Wüste', 'Wüßte', 'Wüstte'], e: '🏜️' }
  ], [
    { w: 'Weihrauch', opts: ['Weirauch', 'Weihrauch', 'Weihrauh'] },
    { w: 'Karawane', opts: ['Karavane', 'Karawahne', 'Karawane'], e: '🐫' },
    { w: 'Sternsinger', opts: ['Sternsinger', 'Sternsiger', 'Stärnsinger'], e: '🌟' },
    { w: 'Geschenk', opts: ['Geschänk', 'Geschenk', 'Gescheng'], e: '🎁' },
    { w: 'Dattelpalme', opts: ['Datelpalme', 'Dattelpalmme', 'Dattelpalme'], e: '🌴' }
  ]);

  /* ---- Der Stern über dem Stall: Satztreppen und Quatschwörter ---- */
  put('treppe', 'wk_wi06d', [
    { steps: ['Der Stern.', 'Der Stern ist hell.', 'Der Stern ist hell und gelb.'], check: { s: 'Der Stern ist dunkel.', r: false } },
    { steps: ['Das Schaf.', 'Das Schaf ist weiß.', 'Das Schaf ist weiß und weich.'], check: { s: 'Das Schaf ist weiß.', r: true } },
    { steps: ['Der Stall.', 'Der Stall ist klein.', 'Der Stall ist klein und warm.'], check: { s: 'Der Stall ist groß.', r: false } },
    { steps: ['Die Krone.', 'Die Krone ist aus Gold.', 'Die Krone ist aus Gold und glänzt.'], check: { s: 'Die Krone glänzt.', r: true } },
    { steps: ['Das Kamel.', 'Das Kamel ist müde.', 'Das Kamel ist müde und legt sich hin.'], check: { s: 'Das Kamel rennt.', r: false } }
  ], [
    { steps: ['Die Könige.', 'Die Könige kommen.', 'Die Könige kommen zum Stall.', 'Die Könige kommen mit Geschenken zum Stall.'], check: { s: 'Die Könige bringen Geschenke.', r: true } },
    { steps: ['Der Stern.', 'Der Stern bleibt stehen.', 'Der Stern bleibt über dem Stall stehen.', 'Der goldene Stern bleibt über dem Stall stehen.'], check: { s: 'Der Stern fliegt weiter.', r: false } },
    { steps: ['Das Kind.', 'Das Kind schläft.', 'Das Kind schläft in der Krippe.', 'Das kleine Kind schläft ruhig in der Krippe.'], check: { s: 'Das Kind schläft im Schnee.', r: false } },
    { steps: ['Das Schaf.', 'Das Schaf steht.', 'Das Schaf steht vor der Tür.', 'Das weiße Schaf steht ganz still vor der Tür.'], check: { s: 'Das Schaf ist still.', r: true } },
    { steps: ['Kaspar.', 'Kaspar kniet.', 'Kaspar kniet vor der Krippe.', 'Kaspar kniet und legt Gold vor die Krippe.'], check: { s: 'Kaspar bringt Gold.', r: true } }
  ], [
    { steps: ['Die Könige reisen.', 'Die Könige reisen lange.', 'Die Könige reisen viele Wochen lang.', 'Die Könige reisen viele Wochen lang durch Wüste und Schnee.', 'Die drei Könige reisen viele Wochen lang durch Wüste und Schnee zum Stall.'], check: { s: 'Die Könige waren nur einen Tag unterwegs.', r: false } },
    { steps: ['Der Schweif leuchtet.', 'Der lange Schweif leuchtet.', 'Der lange Schweif des Sterns leuchtet.', 'Der lange Schweif des Sterns leuchtet golden über dem Dach.'], check: { s: 'Der Stern hat einen Schweif.', r: true } },
    { steps: ['Melchior schenkt.', 'Melchior schenkt Weihrauch.', 'Melchior schenkt dem Kind Weihrauch.', 'Melchior schenkt dem Kind duftenden Weihrauch in einer Schale.'], check: { s: 'Der Weihrauch liegt in einem Korb.', r: false } },
    { steps: ['Balthasar öffnet.', 'Balthasar öffnet ein Kästchen.', 'Balthasar öffnet ein kleines Kästchen mit Myrrhe.', 'Balthasar öffnet langsam ein kleines Kästchen mit Myrrhe.'], check: { s: 'Im Kästchen ist Myrrhe.', r: true } },
    { steps: ['Die Könige ziehen heim.', 'Die Könige ziehen auf einem anderen Weg heim.', 'Am Morgen ziehen die Könige auf einem anderen Weg heim.', 'Am Morgen ziehen die Könige still auf einem anderen Weg in ihr Land.'], check: { s: 'Die Könige nehmen denselben Weg zurück.', r: false } }
  ]);
  put('fehler', 'wk_wi06d', [
    { s: 'Im Stall ist es warm.', swap: ['Stall', 'Ball'], no: ['Stein', 'Stich'] },
    { s: 'Das Kind liegt im Heu.', swap: ['Heu', 'Hai'], no: ['Hut', 'Hahn'] },
    { s: 'Der König hat eine Krone.', swap: ['Krone', 'Kanne'], no: ['Kerne', 'Kröte'] },
    { s: 'Das Kamel hat einen Höcker.', swap: ['Höcker', 'Hocker'], no: ['Henkel', 'Hecht'] },
    { s: 'Das Schaf frisst Gras.', swap: ['Gras', 'Glas'], no: ['Gans', 'Grab'] }
  ], [
    { s: 'Über dem Stall leuchtet ein Stern.', swap: ['Stern', 'Stuhl'], no: ['Sturm', 'Stich'] },
    { s: 'Die Könige bringen dem Kind Geschenke.', swap: ['Geschenke', 'Gespenster'], no: ['Gesichter', 'Gewitter'] },
    { s: 'Josef hält eine Laterne in der Hand.', swap: ['Laterne', 'Leiter'], no: ['Laune', 'Lehne'] },
    { s: 'Das Kamel trinkt Wasser aus dem Brunnen.', swap: ['Brunnen', 'Brummen'], no: ['Brillen', 'Bürsten'] },
    { s: 'Der Schweif des Sterns ist golden.', swap: ['Schweif', 'Schweiß'], no: ['Schrank', 'Scheich'] }
  ], [
    { s: 'Die drei Könige folgen dem Stern viele Nächte lang.', swap: ['Stern', 'Strand'], no: ['Stock', 'Strumpf'] },
    { s: 'Vor der Krippe knien die Könige nieder und legen ihre Gaben ab.', swap: ['Gaben', 'Gabeln'], no: ['Gassen', 'Gardinen'] },
    { s: 'In der Nacht träumen die Könige, dass sie einen anderen Weg nehmen sollen.', swap: ['Weg', 'Wecker'], no: ['Wal', 'Wind'] },
    { s: 'Das Schaf hat sich vor die Stalltür gelegt und hält Wache.', swap: ['Wache', 'Wanne'], no: ['Wange', 'Wolke'] },
    { s: 'Der Wüstenwind hat den Mantel des Königs mit Sand bestäubt.', swap: ['Sand', 'Senf'], no: ['Saft', 'Salat'] }
  ]);

  C.story.push(
    { id: 'wk_wi06k1', sheet: 'wk_wi06', title: 'Die Karawane', need: 0,
      text: 'Ein paar Tage nach Neujahr hört {name} ein fremdes Glöckchen bimmeln. Über den Hügel kommt eine Karawane: zwei Kamele und drei Könige in Mänteln aus Lila, Gelb und Rot. „Wir kommen von weit her“, sagt der König im roten Mantel. „Wir folgen einem hellen Stern, aber im Schnee haben wir den Weg verloren.“ Am Waldrand schlagen die Könige ihr rotes Zelt auf. {name} bringt ihnen einen Korb mit Äpfeln und Nüssen. Am Abend hält {name} die kleine Laterne hoch und zeigt zum Himmel. Dort steht der Stern, der so lange auf jemanden gewartet hat.' },
    { id: 'wk_wi06k2', sheet: 'wk_wi06', title: 'Gold, Weihrauch und Myrrhe', need: 4,
      text: 'Am Dreikönigstag ziehen die Sternsinger mit ihrem goldenen Stern von Haus zu Haus. Sie singen, und über jede Tür schreiben sie mit Kreide einen Segen. Die Könige gehen mit ihnen, und {name} trägt die Laterne voran. Oben am Hügel steht der kleine Stall, und genau darüber bleibt der Stern stehen. Leise treten die Könige ein und knien vor der Krippe nieder. Sie legen Gold, Weihrauch und Myrrhe in das Stroh, und das Schaf an der Tür blökt zufrieden. Am nächsten Morgen ist das rote Zelt verschwunden. Nur im Schnee liegt eine kleine goldene Krone, gerade so groß, dass sie {name} passt.' }
  );
})(window.L = window.L || {});
