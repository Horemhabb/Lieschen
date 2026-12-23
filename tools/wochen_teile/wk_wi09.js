/* Lieschen – Wochenkreis Winter, Woche 9 (26.1.–1.2.): Spinnstube – Wolle am Ofen, Wintermärchen.
 * Orte (Namen gehören zu den gerenderten Bildern): a Das Spinnrad, b Die Ofenbank, c Der Wollkorb, d Der Märchenstuhl.
 * Roter Faden: {name} trägt die Laterne vom Nikolaustag in die Spinnstube; die Kerze darin ist klein geworden –
 * an Lichtmess (Woche 10) werden neue Kerzen gezogen.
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
  function W(w, e) { return { w: w, e: e }; }

  C.sheets.push({ id: 'wk_wi09', name: 'Die Spinnstube', book: 'Winter', season: 'winter', week: 9, color: '#8c6f7e' });
  C.wochen.wk_wi09 = {
    thema: 'Spinnstube: Wolle am Ofen, Wintermärchen',
    gruss: 'Diese Woche schnurrt das Spinnrad am warmen Ofen. Draußen ist es kalt, und drinnen erzählt die Großmutter Märchen.',
    vorschau: 'Bald schnurrt in der Spinnstube das Spinnrad, und die Großmutter erzählt Märchen.',
    spruch: ['Das Rädchen schnurrt, der Faden spinnt,', 'und draußen weht der kalte Wind.', 'Am Ofen, wo die Kerze brennt,', 'sitzt Großmutter, die Märchen kennt.'],
    fund: { e: '🧶', t: 'Wollknäuel' },
    szene: 'Winterabend rund um die Spinnstube: vorn das Spinnrad mit der Großmutter auf dem Hocker, einer Katze und einem Wollkörbchen, links die Holzbank am grünen Kachelofen mit Kind, Katze, Kerze, Stiefeln und Holzstapel, in der Mitte das Gestell mit gefärbter Wolle, zwei Wollkörbe, Schaf und Lamm, oben der Märchenstuhl mit Kerze, Buch und drei lauschenden Kindern. Verschneite Tannen, Häuser mit warmen Fenstern, Mondsichel und Stern.'
  };

  C.places.push(
    { id: 'wk_wi09a', sheet: 'wk_wi09', name: 'Das Spinnrad', acc: 'das Spinnrad', to: 'zum Spinnrad', dat: 'dem Spinnrad',
      unlock: 0, color: '#a4785a', mix: { kompo: 3, wortfamilie: 3 },
      intro: 'Am Spinnrad sitzt die Großmutter auf ihrem Hocker. Ihr Fuß tritt, das große Rad schnurrt, und aus der weißen Wolle wird ein Faden. Die Katze schaut zu.',
      outdoor: [
        'Such draußen etwas, das sich dreht: ein Windrad, eine Wetterfahne oder ein Rad am Wagen.',
        'Dreh dich draußen ganz langsam im Kreis wie das Spinnrad, erst links herum und dann rechts herum.',
        'Schau, ob du Schafe, Ziegen oder Pferde siehst. Wie dick ist ihr Winterfell?',
        'Nimm ein paar trockene Grashalme und dreh sie zwischen den Fingern zu einer dünnen Schnur.'
      ],
      hands: [
        'Zupf ein Stück Wolle oder Watte locker auseinander und dreh es zwischen den Fingern zu einem Faden.',
        'Wickle einen Wollfaden erst um zwei Finger und dann zu einem kleinen Knäuel.',
        'Tritt mit dem Fuß im Takt auf den Boden, so wie die Großmutter am Spinnrad.'
      ],
      bild: 'Ein Spinnrad aus Holz mit großem Rad, davor die Großmutter auf einem Hocker, ein Körbchen mit Wolle und eine graue Katze.' },
    { id: 'wk_wi09b', sheet: 'wk_wi09', name: 'Die Ofenbank', acc: 'die Ofenbank', to: 'zur Ofenbank', dat: 'der Ofenbank',
      unlock: 1, color: '#7f9a78', mix: { praep: 4, fehler: 3 },
      intro: 'Am grünen Kachelofen steht eine Holzbank. Nirgends sitzt man so warm wie hier. Die Katze döst, ein Kind wärmt sich die Hände, und daneben liegt das Brennholz.',
      outdoor: [
        'Schau beim Spazierengehen auf die Dächer. Aus welchem Schornstein steigt Rauch?',
        'Trag ein paar Zweige oder Holzstücke zusammen und schichte sie zu einem ordentlichen Stapel.',
        'Stapf mit deinen Stiefeln durch Schnee oder Matsch. Wie sehen sie danach aus?',
        'Leg die Hand an eine Mauer in der Sonne und dann an eine im Schatten. Welche ist wärmer?'
      ],
      hands: [
        'Stell deine Stiefel nach dem Spaziergang ordentlich zum Trocknen hin.',
        'Halt deine Hände um eine Tasse mit warmem Tee und spür, wie die Wärme in die Finger kriecht.',
        'Bau aus Bauklötzen einen Kachelofen mit einer Bank darum herum.'
      ],
      bild: 'Ein grüner Kachelofen mit einer Holzbank, darauf ein Kind und eine Katze, davor eine brennende Kerze, ein Paar Stiefel und ein Stapel Brennholz.' },
    { id: 'wk_wi09c', sheet: 'wk_wi09', name: 'Der Wollkorb', acc: 'den Wollkorb', to: 'zum Wollkorb', dat: 'dem Wollkorb',
      unlock: 3, color: '#b08a8e', mix: { sortier: 3, wortleiter: 3 },
      intro: 'An einem Holzgestell hängt gefärbte Wolle zum Trocknen: gelb, rosa, blau und grün. Darunter stehen zwei Körbe voller Knäuel. Das Schaf und sein Lamm schauen neugierig herüber.',
      outdoor: [
        'Such draußen nach Farben. Was ist gelb, was ist grün, was ist braun?',
        'Sammle trockene Birkenblätter oder Zwiebelschalen. Damit kann man Wolle färben.',
        'Schau, ob irgendwo Wäsche im Wind flattert, so wie die Wolle am Gestell.',
        'Wenn Schafe in der Nähe sind, besuch sie und hör, wie sie rufen.'
      ],
      hands: [
        'Sortier deine Wollreste oder Stifte nach Farben in kleine Häufchen.',
        'Wickle aus einem langen Faden ein festes, rundes Knäuel.',
        'Leg aus bunten Fäden oder Bändern einen Regenbogen auf den Tisch.'
      ],
      bild: 'Ein Holzgestell mit gefärbten Wollsträngen in Gelb, Rosa, Blau und Grün, darunter zwei Körbe mit Wollknäueln, ein Schaf und ein Lamm im Schnee.' },
    { id: 'wk_wi09d', sheet: 'wk_wi09', name: 'Der Märchenstuhl', acc: 'den Märchenstuhl', to: 'zum Märchenstuhl', dat: 'dem Märchenstuhl',
      unlock: 5, color: '#b0705a', mix: { raetsel: 3, folge: 3 },
      intro: 'Auf dem Märchenstuhl sitzt die Großmutter. Drei Kinder sitzen vor ihr auf dem Teppich und hören zu. Eine Kerze brennt, und daneben liegt das alte Märchenbuch.',
      outdoor: [
        'Such draußen einen alten Baum. Was könnte er erzählen, wenn er sprechen könnte?',
        'Schau in eine Pfütze, einen Teich oder einen Brunnen. In welchem Märchen fällt ein Mädchen in den Brunnen?',
        'Wenn es schneit, schau den Flocken zu. Man sagt: Jetzt schüttelt Frau Holle ihre Betten.',
        'Geh einen Weg vom Anfang bis zum Ende, ohne abzubiegen, wie im Märchen.'
      ],
      hands: [
        'Bau aus Kissen und Decken einen Märchenstuhl und erzähl jemandem ein Märchen.',
        'Mal ein Bild zu deinem liebsten Märchen.',
        'Spiel mit Figuren oder Tüchern ein kleines Märchen nach.'
      ],
      bild: 'Die Großmutter auf einem Holzstuhl, vor ihr drei Kinder als kleine Holzfiguren auf einem roten Teppich, daneben eine Kerze und ein aufgeschlagenes Buch.' }
  );

  /* ---- Das Spinnrad: lange Wörter bauen und Wortfamilien ---- */
  put('kompo', 'wk_wi09a', [
    { parts: ['Spinn', 'rad'], w: 'Spinn|rad', e: '🧶' },
    { parts: ['Woll', 'korb'], w: 'Woll|korb', e: '🧺' },
    { parts: ['Ofen', 'bank'], w: 'O|fen|bank' },
    { parts: ['Haus', 'schuh'], w: 'Haus|schuh', e: '🥿' },
    { parts: ['Schaf', 'fell'], w: 'Schaf|fell', e: '🐑' }
  ], [
    { parts: ['Spinn', 'stube'], w: 'Spinn|stu|be', e: '🧶' },
    { parts: ['Woll', 'knäuel'], w: 'Woll|knäu|el', e: '🧶' },
    { parts: ['Strick', 'nadel'], w: 'Strick|na|del' },
    { parts: ['Finger', 'hut'], w: 'Fin|ger|hut' },
    { parts: ['Katzen', 'korb'], w: 'Kat|zen|korb', e: '🐈' }
  ], [
    { parts: ['Hand', 'spindel'], w: 'Hand|spin|del', decoy: ['Hund'] },
    { parts: ['Woll', 'faden'], w: 'Woll|fa|den', e: '🧵', decoy: ['Fladen'] },
    { parts: ['Märchen', 'stunde'], w: 'Mär|chen|stun|de', e: '📖', decoy: ['Mädchen'] },
    { parts: ['Kachel', 'ofen', 'bank'], w: 'Ka|chel|o|fen|bank', decoy: ['Kugel'] },
    { parts: ['Woll', 'socken'], w: 'Woll|so|cken', e: '🧦', decoy: ['Wolf'] }
  ]);
  put('wortfamilie', 'wk_wi09a', [
    { stamm: 'spinn', words: ['spinnen', 'Spinnrad', 'Spinat', 'Spinnstube'], ok: [0, 1, 3], e: '🧶' },
    { stamm: 'woll', words: ['Wolle', 'Wollsocke', 'wollig', 'Wolke'], ok: [0, 1, 2], e: '🧶' },
    { stamm: 'schaf', words: ['Schaf', 'Schafe', 'Schäfer', 'Schal'], ok: [0, 1, 2], e: '🐑' },
    { stamm: 'rad', words: ['Rad', 'Spinnrad', 'Räder', 'Rabe'], ok: [0, 1, 2] },
    { stamm: 'katz', words: ['Katze', 'Kätzchen', 'Katzenkorb', 'Kasse'], ok: [0, 1, 2], e: '🐈' }
  ], [
    { stamm: 'strick', words: ['stricken', 'Strickzeug', 'Stricknadel', 'Strich'], ok: [0, 1, 2], e: '🧦' },
    { stamm: 'warm', words: ['warm', 'Wärme', 'wärmen', 'Wurm'], ok: [0, 1, 2], e: '🔥' },
    { stamm: 'näh', words: ['nähen', 'Nähkorb', 'Näherin', 'Nase'], ok: [0, 1, 2] },
    { stamm: 'faden', words: ['Faden', 'Fäden', 'Fadenrolle', 'Fladen'], ok: [0, 1, 2], e: '🧵' },
    { stamm: 'wasch', words: ['waschen', 'Wäsche', 'Waschzuber', 'Wasser'], ok: [0, 1, 2] }
  ], [
    { stamm: 'spinn', words: ['Spinnerin', 'Spinat', 'spinnen', 'Spitze', 'Spinnstube', 'Handspindel'], ok: [0, 2, 4, 5], e: '🧶' },
    { stamm: 'farb', words: ['Farbe', 'färben', 'Fahrrad', 'farbig', 'Färberin', 'Pflanzenfarbe'], ok: [0, 1, 3, 4, 5], e: '🎨' },
    { stamm: 'sitz', words: ['sitzen', 'Sitzbank', 'spitz', 'Sitzkissen', 'Sitz'], ok: [0, 1, 3, 4] },
    { stamm: 'web', words: ['weben', 'Wespe', 'Weberin', 'Webstuhl', 'Gewebe', 'Weg'], ok: [0, 2, 3, 4] },
    { stamm: 'dreh', words: ['drehen', 'Drehung', 'Drache', 'umdrehen', 'Drehscheibe'], ok: [0, 1, 3, 4] }
  ]);

  /* ---- Die Ofenbank: Wo ist es? und Quatschwörter ---- */
  put('praep', 'wk_wi09b', [
    { s: 'Die Katze ist auf der Bank.', obj: T('Katze', '🐈'), ref: T('Bank', '🪑'), ok: 'auf', opts: ['auf', 'unter', 'neben'] },
    { s: 'Der Stiefel ist unter der Bank.', obj: T('Stiefel', '👢'), ref: T('Bank', '🪑'), ok: 'unter', opts: ['unter', 'auf', 'über'] },
    { s: 'Die Maus ist hinter dem Korb.', obj: T('Maus', '🐭'), ref: T('Korb', '🧺'), ok: 'hinter', opts: ['hinter', 'auf', 'über'] },
    { s: 'Die Wolle liegt im Korb.', obj: T('Wolle', '🧶'), ref: T('Korb', '🧺'), ok: 'in', opts: ['in', 'neben', 'unter'] },
    { s: 'Der Schal hängt über der Bank.', obj: T('Schal', '🧣'), ref: T('Bank', '🪑'), ok: 'über', opts: ['über', 'unter', 'neben'] }
  ], [
    { s: 'Die Katze schläft neben dem Wollkorb.', obj: T('Katze', '🐈'), ref: T('Wollkorb', '🧺'), ok: 'neben', opts: ['neben', 'in', 'über'] },
    { s: 'Die nassen Stiefel stehen vor dem Feuer.', obj: T('Stiefel', '👢'), ref: T('Feuer', '🔥'), ok: 'vor', opts: ['vor', 'über', 'in'] },
    { s: 'Ein Apfel liegt zwischen den Socken.', obj: T('Apfel', '🍎'), ref: T('Socken', '🧦'), ok: 'zwischen', opts: ['zwischen', 'auf', 'unter'] },
    { s: 'Die Maus sitzt unter der Ofenbank.', obj: T('Maus', '🐭'), ref: T('Ofenbank', '🪑'), ok: 'unter', opts: ['unter', 'auf', 'hinter'] },
    { s: 'Die Kerze steht hinter dem Buch.', obj: T('Kerze', '🕯️'), ref: T('Buch', '📖'), ok: 'hinter', opts: ['hinter', 'vor', 'in'] }
  ], [
    { s: 'Es ist schon spät. Die Katze liegt zusammengerollt auf der Ofenbank.', obj: T('Katze', '🐈'), ref: T('Ofenbank', '🪑'), ok: 'auf', opts: ['auf', 'unter', 'neben'] },
    { s: 'Die Großmutter sucht ihr Wollknäuel. Es ist unter den Stuhl gerollt.', obj: T('Wollknäuel', '🧶'), ref: T('Stuhl', '🪑'), ok: 'unter', opts: ['unter', 'auf', 'hinter'] },
    { s: 'Die Handschuhe sind nass. Sie liegen zum Trocknen neben dem Feuer.', obj: T('Handschuhe', '🧤'), ref: T('Feuer', '🔥'), ok: 'neben', opts: ['neben', 'in', 'über'] },
    { s: 'Der alte Hund döst vor der Tür. Er wartet auf den Großvater.', obj: T('Hund', '🐕'), ref: T('Tür', '🚪'), ok: 'vor', opts: ['vor', 'hinter', 'auf'] },
    { s: 'Auf dem Tisch stehen zwei Kerzen. Zwischen ihnen liegt das Märchenbuch.', obj: T('Buch', '📖'), ref: T('Kerzen', '🕯️'), ok: 'zwischen', opts: ['zwischen', 'neben', 'unter'] }
  ]);
  put('fehler', 'wk_wi09b', [
    { s: 'Die Katze schläft.', swap: ['Katze', 'Kette'], no: ['Kiste', 'Kasse'] },
    { s: 'Im Ofen ist Glut.', swap: ['Glut', 'Hut'], no: ['Gut', 'Mut'] },
    { s: 'Oma sitzt auf der Bank.', swap: ['Bank', 'Bart'], no: ['Bach', 'Ball'] },
    { s: 'Die Stiefel sind nass.', swap: ['nass', 'Nase'], no: ['Nest', 'Nuss'] },
    { s: 'Ich trinke Tee.', swap: ['Tee', 'Zeh'], no: ['Reh', 'See'] }
  ], [
    { s: 'Die Katze schnurrt auf der warmen Ofenbank.', swap: ['Katze', 'Kanne'], no: ['Kiste', 'Kirsche'] },
    { s: 'Neben dem Ofen trocknen die Stiefel.', swap: ['Stiefel', 'Stimme'], no: ['Sterne', 'Stunden'] },
    { s: 'Opa legt ein Holzscheit in den Ofen.', swap: ['Holzscheit', 'Holzschuh'], no: ['Hosenbein', 'Halstuch'] },
    { s: 'Der Kachelofen wärmt die ganze Stube.', swap: ['Stube', 'Stufe'], no: ['Stute', 'Stunde'] },
    { s: 'Die Äpfel braten im Ofenrohr.', swap: ['Äpfel', 'Ärmel'], no: ['Esel', 'Eimer'] }
  ], [
    { s: 'Wenn es draußen stürmt, wärmt sich die Familie am Kachelofen.', swap: ['stürmt', 'stimmt'], no: ['staunt', 'stammt'] },
    { s: 'Die Katze rollt sich auf der Ofenbank zu einer Kugel zusammen.', swap: ['Kugel', 'Kegel'], no: ['Gabel', 'Nudel'] },
    { s: 'Unter der Bank stehen die nassen Stiefel zum Trocknen.', swap: ['Trocknen', 'Trommeln'], no: ['Träumen', 'Turnen'] },
    { s: 'Der Großvater stapelt das Brennholz ordentlich neben dem Ofen.', swap: ['Brennholz', 'Brennnesseln'], no: ['Brillen', 'Brunnen'] },
    { s: 'Aus dem Ofenrohr duften die Bratäpfel bis in den Flur.', swap: ['duften', 'dürfen'], no: ['dösen', 'dichten'] }
  ]);

  /* ---- Der Wollkorb: Körbe füllen und Wortleitern ---- */
  put('sortier', 'wk_wi09c', [
    { cats: [T('weich', '🧶'), T('hart', '🧱')], words: [{ w: 'Wolle', c: 0 }, { w: 'Fell', c: 0 }, { w: 'Kissen', c: 0 }, { w: 'Stein', c: 1 }, { w: 'Holz', c: 1 }, { w: 'Nuss', c: 1 }] },
    { cats: [T('aus Wolle', '🧶'), T('aus Holz', '🌳')], words: [{ w: 'Schal', c: 0 }, { w: 'Socke', c: 0 }, { w: 'Mütze', c: 0 }, { w: 'Bank', c: 1 }, { w: 'Löffel', c: 1 }, { w: 'Spinnrad', c: 1 }] },
    { cats: [T('Farben', '🎨'), T('Tiere', '🐾')], words: [{ w: 'rot', c: 0 }, { w: 'blau', c: 0 }, { w: 'gelb', c: 0 }, { w: 'Schaf', c: 1 }, { w: 'Lamm', c: 1 }, { w: 'Katze', c: 1 }] },
    { cats: [T('drinnen', '🏠'), T('draußen', '🌲')], words: [{ w: 'Ofen', c: 0 }, { w: 'Bett', c: 0 }, { w: 'Tisch', c: 0 }, { w: 'Schnee', c: 1 }, { w: 'Wald', c: 1 }, { w: 'Weide', c: 1 }] },
    { cats: [T('Menschen', '🧑'), T('Tiere', '🐾')], words: [{ w: 'Oma', c: 0 }, { w: 'Kind', c: 0 }, { w: 'Opa', c: 0 }, { w: 'Schaf', c: 1 }, { w: 'Kater', c: 1 }, { w: 'Maus', c: 1 }] }
  ], [
    { cats: [T('zum Spinnen', '🧶'), T('zum Backen', '🍞')], words: [{ w: 'Spindel', c: 0 }, { w: 'Spinnrad', c: 0 }, { w: 'Schafwolle', c: 0 }, { w: 'Faden', c: 0 }, { w: 'Mehl', c: 1 }, { w: 'Teig', c: 1 }, { w: 'Hefe', c: 1 }, { w: 'Backblech', c: 1 }] },
    { cats: [T('Kleidung', '👕'), T('Werkzeug', '🔨')], words: [{ w: 'Mütze', c: 0 }, { w: 'Schal', c: 0 }, { w: 'Socken', c: 0 }, { w: 'Jacke', c: 0 }, { w: 'Schere', c: 1 }, { w: 'Nadel', c: 1 }, { w: 'Hammer', c: 1 }, { w: 'Säge', c: 1 }] },
    { cats: [T('Farbe', '🎨'), T('Form', '🔷')], words: [{ w: 'rot', c: 0 }, { w: 'gelb', c: 0 }, { w: 'grün', c: 0 }, { w: 'blau', c: 0 }, { w: 'Kreis', c: 1 }, { w: 'Dreieck', c: 1 }, { w: 'Viereck', c: 1 }, { w: 'Stern', c: 1 }] },
    { cats: [T('hat Wolle', '🐑'), T('hat Federn', '🐦')], words: [{ w: 'Schaf', c: 0 }, { w: 'Lamm', c: 0 }, { w: 'Alpaka', c: 0 }, { w: 'Lama', c: 0 }, { w: 'Huhn', c: 1 }, { w: 'Gans', c: 1 }, { w: 'Ente', c: 1 }, { w: 'Meise', c: 1 }] },
    { cats: [T('in der Stube', '🏠'), T('draußen im Schnee', '❄️')], words: [{ w: 'Ka|chel|o|fen', c: 0 }, { w: 'Spinnrad', c: 0 }, { w: 'Wollkorb', c: 0 }, { w: 'Ofenbank', c: 0 }, { w: 'Schneemann', c: 1 }, { w: 'Waldweg', c: 1 }, { w: 'Eiszapfen', c: 1 }, { w: 'Futterhaus', c: 1 }] }
  ], [
    { cats: [T('Tier', '🐾'), T('Pflanze', '🌿'), T('Werkzeug', '🔨')], words: [{ w: 'Schaf', c: 0 }, { w: 'Seidenraupe', c: 0 }, { w: 'Flachs', c: 1 }, { w: 'Baumwolle', c: 1 }, { w: 'Spindel', c: 2 }, { w: 'Schere', c: 2 }] },
    { cats: [T('weich', '🧶'), T('hart', '🧱'), T('spitz', '📌')], words: [{ w: 'Schafwolle', c: 0 }, { w: 'Federkissen', c: 0 }, { w: 'Kieselstein', c: 1 }, { w: 'Holzklotz', c: 1 }, { w: 'Stricknadel', c: 2 }, { w: 'Tannennadel', c: 2 }] },
    { cats: [T('Frühling', '🌷'), T('Sommer', '☀️'), T('Winter', '❄️')], words: [{ w: 'Krokus', c: 0 }, { w: 'Osterei', c: 0 }, { w: 'Erdbeere', c: 1 }, { w: 'Badesee', c: 1 }, { w: 'Schlitten', c: 2 }, { w: 'Eiszapfen', c: 2 }] },
    { cats: [T('färbt rot', '🔴'), T('färbt gelb', '🟡'), T('färbt blau', '🔵')], words: [{ w: 'Krapp|wur|zel', c: 0 }, { w: 'Rote Bete', c: 0 }, { w: 'Birkenblätter', c: 1 }, { w: 'Kamille', c: 1 }, { w: 'Waid', c: 2 }, { w: 'Heidelbeeren', c: 2 }] },
    { cats: [T('im Stall', '🐄'), T('in der Stube', '🏠'), T('im Wald', '🌲')], words: [{ w: 'Futterkrippe', c: 0 }, { w: 'Heuraufe', c: 0 }, { w: 'Spinnrad', c: 1 }, { w: 'Ka|chel|o|fen', c: 1 }, { w: 'Fuchsbau', c: 2 }, { w: 'Hochsitz', c: 2 }] }
  ]);
  put('wortleiter', 'wk_wi09c', [
    { start: W('Maus', '🐭'), steps: [W('Mais', '🌽')] },
    { start: W('Glas', '🥛'), steps: [W('Gras', '🌿')] },
    { start: W('Koch', '👨‍🍳'), steps: [W('Loch', '🕳️')] },
    { start: W('Zelt', '⛺'), steps: [W('Welt', '🌍')] },
    { start: W('Bett', '🛏️'), steps: [W('Beet', '🌱')] }
  ], [
    { start: W('Wolle', '🧶'), steps: [W('Wolke', '☁️')] },
    { start: W('Katze', '🐈'), steps: [W('Tatze', '🐾')] },
    { start: W('Korb', '🧺'), steps: [W('Korn', '🌾'), W('Horn', '📯')] },
    { start: W('Faden', '🧵'), steps: [W('Laden', '🏪')] },
    { start: W('Birne', '🍐'), steps: [W('Birke', '🌳')] }
  ], [
    { start: W('Huhn', '🐔'), steps: [W('Hahn', '🐓'), W('Zahn', '🦷'), W('Kahn', '🛶')] },
    { start: W('Hose', '👖'), steps: [W('Hase', '🐇'), W('Nase', '👃'), W('Vase', '🏺')] },
    { start: W('Kater', '🐈'), steps: [W('Vater', '👨')] },
    { start: W('Kugel', '🔮'), steps: [W('Kegel', '🎳')] },
    { start: W('Hand', '✋'), steps: [W('Hund', '🐕'), W('Mund', '👄'), W('Mond', '🌙')] }
  ]);

  /* ---- Der Märchenstuhl: Rätsel und Reihenfolgen ---- */
  put('raetsel', 'wk_wi09d', [
    { lines: ['Ich bin weich.', 'Ich komme vom Schaf.', 'Man kann mich spinnen.'], opts: [T('Wolle', '🧶'), T('Holz', '🌳'), T('Stein', '🧱')], ok: 0 },
    { lines: ['Ich habe vier Pfoten.', 'Ich schnurre gern.', 'Ich mag die warme Bank.'], opts: [T('Hund', '🐕'), T('Katze', '🐈'), T('Maus', '🐭')], ok: 1 },
    { lines: ['Ich bin aus Papier.', 'In mir stehen Märchen.', 'Man kann mich lesen.'], opts: [T('Brot', '🍞'), T('Ball', '⚽'), T('Buch', '📖')], ok: 2 },
    { lines: ['Ich bin aus Wachs.', 'Ich habe einen Docht.', 'Ich mache Licht.'], opts: [T('Kerze', '🕯️'), T('Mond', '🌙'), T('Tasse', '☕')], ok: 0 },
    { lines: ['Ich bin klein und weiß.', 'Ich rufe: Mäh!', 'Meine Mutter ist ein Schaf.'], opts: [T('Hase', '🐇'), T('Lamm', '🐑'), T('Huhn', '🐔')], ok: 1 }
  ], [
    { lines: ['Man kommt durch einen Brunnen zu mir.', 'Ich schüttle meine Betten aus.', 'Dann schneit es unten auf der Erde.'], opts: [T('Frau Holle', '👵'), T('Rotkäppchen', '👧'), T('der Wolf', '🐺')], ok: 0 },
    { lines: ['Ich trage eine rote Kappe.', 'Ich bringe der Großmutter einen Korb.', 'Im Wald treffe ich den Wolf.'], opts: [T('Frau Holle', '👵'), T('Rotkäppchen', '👧'), T('Gretel', '🧒')], ok: 1 },
    { lines: ['Ich bin ein kleines Männchen.', 'Ich spinne Stroh zu Gold.', 'Niemand soll meinen Namen wissen.'], opts: [T('der König', '🤴'), T('der Wolf', '🐺'), T('Rumpelstilzchen', '🧙')], ok: 2 },
    { lines: ['Ich habe sieben Geißlein.', 'Ich gehe in den Wald.', 'Der Wolf soll nicht ins Haus.'], opts: [T('die alte Geiß', '🐐'), T('die Henne', '🐔'), T('die Kuh', '🐄')], ok: 0 },
    { lines: ['Wir sind zwei Geschwister.', 'Im Wald finden wir ein Haus aus Lebkuchen.', 'Darin wohnt eine Hexe.'], opts: [T('Rotkäppchen', '👧'), T('Hänsel und Gretel', '🧒'), T('Frau Holle', '👵')], ok: 1 }
  ], [
    { lines: ['Ich bin ein armes Mädchen und verschenke mein letztes Stück Brot.', 'Zuletzt gebe ich sogar mein Hemd her.', 'Da fallen die Sterne als blanke Taler vom Himmel.'], opts: [T('Sterntaler', '🌟'), T('Rotkäppchen', '👧'), T('Dornröschen', '👸')], ok: 0 },
    { lines: ['Ich steche mich an einer Spindel.', 'Danach schlafe ich hundert Jahre lang.', 'Um mein Schloss wächst eine Hecke aus Dornen.'], opts: [T('Frau Holle', '👵'), T('Dornröschen', '👸'), T('Sterntaler', '🌟')], ok: 1 },
    { lines: ['Ich arbeite fleißig bei Frau Holle.', 'Ich schüttle die Betten, bis die Federn fliegen.', 'Am Tor regnet es Gold auf mich herab.'], opts: [T('Pechmarie', '🖤'), T('Rotkäppchen', '👧'), T('Goldmarie', '✨')], ok: 2 },
    { lines: ['Ich bin ein Gerät aus Holz.', 'Mein großes Rad dreht sich, wenn man mit dem Fuß tritt.', 'Aus Wolle mache ich einen langen Faden.'], opts: [T('Spinnrad', '🧶'), T('Webstuhl', '🧵'), T('Schlitten', '🛷')], ok: 0 },
    { lines: ['Im Dezember bin ich besonders lang.', 'Jetzt im Januar werde ich schon ein wenig kürzer.', 'Über mir leuchten der Mond und die Sterne.'], opts: [T('der Tag', '☀️'), T('die Nacht', '🌙'), T('der Schnee', '❄️')], ok: 1 }
  ]);
  put('folge', 'wk_wi09d', [
    { steps: ['Der Bauer schert das Schaf.', 'Oma wäscht die Wolle.', 'Oma spinnt einen Faden.'] },
    { steps: ['Es wird dunkel.', 'Oma zündet die Kerze an.', 'Sie erzählt ein Märchen.'] },
    { steps: ['Die Katze ist müde.', 'Sie springt auf die Bank.', 'Dann schläft sie ein.'] },
    { steps: ['Opa holt Holz.', 'Er legt es in den Ofen.', 'Bald ist es warm.'] },
    { steps: ['Ich ziehe die Stiefel aus.', 'Ich stelle sie an den Ofen.', 'Am Morgen sind sie trocken.'] }
  ], [
    { steps: ['Die Großmutter zupft die Wolle locker.', 'Sie hält die Wolle an das Spinnrad.', 'Das Rad dreht sich, und ein Faden entsteht.', 'Den fertigen Faden wickelt sie zu einem Knäuel.'] },
    { steps: ['Die Nachbarn klopfen an die Tür.', 'Sie stellen ihre Laternen ab.', 'Alle setzen sich um den warmen Ofen.', 'Dann wird gesponnen und erzählt.'] },
    { steps: ['Im Märchen fällt das Mädchen in den Brunnen.', 'Es wacht auf einer schönen Wiese auf.', 'Es kommt zum Haus von Frau Holle.', 'Dort schüttelt es jeden Tag die Betten.'] },
    { steps: ['Das Knäuel fällt vom Tisch.', 'Die Katze springt hinterher.', 'Sie rollt es durch die ganze Stube.', 'Nun ist der Faden ganz verwickelt.'] },
    { steps: ['Am Abend wird es in der Stube still.', 'Die Großmutter legt die Spindel weg.', 'Sie setzt sich auf den Märchenstuhl.', 'Alle Kinder rücken nah zu ihr heran.'] }
  ], [
    { steps: ['Der Müller prahlt, seine Tochter könne Stroh zu Gold spinnen.', 'Der König sperrt sie in eine Kammer voller Stroh.', 'Ein kleines Männchen kommt und spinnt das Stroh zu Gold.', 'Am Ende errät die Königin den Namen des Männchens.'] },
    { steps: ['Im Herbst sammelt die Großmutter Birkenblätter.', 'Sie kocht die Blätter lange in einem großen Topf.', 'Dann legt sie die weiße Wolle in den Sud.', 'Nach einem Tag ist die Wolle zart gelb.', 'Zum Trocknen hängt sie die Wolle an das Gestell.'] },
    { steps: ['Ein armes Mädchen geht mit einem Stück Brot hinaus in die Welt.', 'Es schenkt das Brot einem hungrigen Mann.', 'Dann verschenkt es seine Mütze und sein Kleid.', 'Zuletzt fallen die Sterne als blanke Taler vom Himmel.'] },
    { steps: ['Am Nachmittag geht die Sonne schon früh unter.', 'Das Kind läuft mit der Laterne zur Spinnstube.', 'Drinnen schnurrt das Spinnrad, und der Ofen knackt.', 'Spät am Abend ist das Märchen zu Ende, und alle gehen heim.'] },
    { steps: ['Eine Fee ist gekränkt und sagt: Die Königstochter soll sich an einer Spindel stechen.', 'Viele Jahre später findet die Königstochter im Turm eine alte Spinnerin.', 'Sie greift nach der Spindel und sticht sich in den Finger.', 'Da fällt das ganze Schloss in einen tiefen Schlaf.'] }
  ]);

  C.story.push(
    { id: 'wk_wi09k1', sheet: 'wk_wi09', title: 'In der Spinnstube', need: 0,
      text: 'Draußen ist es bitterkalt, und der Wind pfeift ums Haus. {name} trägt die kleine Laterne durch den Schnee zur Spinnstube. Drinnen ist es warm vom grünen Kachelofen. Die Großmutter sitzt am Spinnrad, und ihr Fuß tritt im Takt. Das Rad schnurrt wie die Katze auf der Ofenbank. Aus der weichen Wolle wird ein langer, feiner Faden. „Setz dich zu mir“, sagt die Großmutter. „Heute Abend kommen die Nachbarn, und dann wird erzählt.“' },
    { id: 'wk_wi09k2', sheet: 'wk_wi09', title: 'Der Sonnenfaden', need: 4,
      text: 'Als alle um den Ofen sitzen, legt die Großmutter die Wolle zur Seite. Sie setzt sich auf den Märchenstuhl und beginnt: „Es war einmal ein Mädchen, das spann einen Faden aus Sonnenlicht.“ Jeden Tag wurde der Faden ein kleines Stück länger, so wie die Tage jetzt im Winter. Die Kinder hören ganz still zu. {name} schaut in die Laterne. Die Kerze darin ist klein geworden. „Bald ist Lichtmess“, sagt die Großmutter leise. „Dann ziehen wir neue Kerzen, und dein Licht bekommt frische Kraft.“' }
  );
})(window.L = window.L || {});
