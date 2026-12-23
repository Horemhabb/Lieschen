/* Sommer, Woche 11 (10. – 16. August): Getreideernte und Strohpuppen.
 * Orte: Garben (silben, wfrage), Strohpuppen (wortleiter, genau), Dreschplatz (sortier, anlaut),
 * Mühle (weg, bild). Aufgaben-ids: <ort>_<form><stufe><nummer>; neue Aufgaben nur hinten anhängen.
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

  C.sheets.push({ id: 'wk_so11', name: 'Getreideernte und Strohpuppen', book: 'Sommer', season: 'sommer', week: 11, color: '#c9a24a' });
  C.wochen.wk_so11 = {
    thema: 'Getreideernte und Strohpuppen',
    gruss: 'Das Korn ist reif und golden. Diese Woche wird geerntet, und aus dem Stroh binden wir Puppen. Hörst du, wie die Ähren rascheln?',
    vorschau: 'Bald ist das Korn reif. Dann binden wir Garben und Puppen aus Stroh.',
    spruch: ['Golden wogt das Korn im Wind,', 'es neigt sich tief vor jedem Kind.', 'Aus Korn wird Mehl, aus Mehl wird Brot,', 'die Mühle mahlt im Abendrot.'],
    fund: { e: '🎎', t: 'Strohpüppchen' },
    szene: 'Goldener Erntetag im August: vorn das Stoppelfeld mit aufgestellten Garben, dem Bauern im Strohhut, einer Feldmaus und runden Strohballen, links zwei große Strohpuppen mit ausgebreiteten Armen und zwei Kinder, rechts der Dreschplatz mit Tuch, Garbe, Dreschflegeln und Kornsack, hinten die Windmühle mit Esel und einem Wagen voller Säcke.'
  };

  C.places.push(
    { id: 'wk_so11a', sheet: 'wk_so11', name: 'Die Garben', acc: 'die Garben', to: 'zu den Garben', dat: 'den Garben',
      unlock: 0, color: '#c0a050', mix: { silben: 4, wfrage: 3 },
      intro: 'Auf dem Stoppelfeld stehen die Garben aufrecht wie kleine Leute mit Gürteln aus Stroh. Der Bauer hat sie gebunden, und eine Feldmaus huscht zwischen den Halmen. Hier setzen wir Silben zusammen und suchen Antworten im Text.',
      outdoor: ['Geh vorsichtig über ein gemähtes Feld oder einen kurzen Rasen. Wie fühlen sich die Stoppeln an?', 'Such eine Ähre und zähl ihre Körner.', 'Leg ein Ohr an den Boden und hör, ob dort etwas krabbelt.', 'Schau, ob du am Feldrand eine Maus oder ein Mauseloch entdeckst.'],
      hands: ['Bind ein Bündel Halme mit einem Halm zu einer kleinen Garbe.', 'Reib eine Ähre zwischen den Händen, bis die Körner herausfallen.', 'Klatsch beim Gehen die Silben: Gar-be, Äh-re, Stop-pel-feld.'],
      bild: 'Ein Stoppelfeld mit aufgestellten Garben, der Bauer im Strohhut, eine Feldmaus und runde Strohballen.' },
    { id: 'wk_so11b', sheet: 'wk_so11', name: 'Die Strohpuppen', acc: 'die Strohpuppen', to: 'zu den Strohpuppen', dat: 'den Strohpuppen',
      unlock: 1, color: '#b8954a', mix: { wortleiter: 3, genau: 3 },
      intro: 'Aus Stroh und Bindfaden entstehen zwei große Puppen mit ausgebreiteten Armen. Sie bewachen das Feld bis zum Erntefest. Hier tauschen wir Buchstaben auf der Wortleiter und lesen ganz genau.',
      outdoor: ['Stell dich hin wie eine Strohpuppe: Arme weit auseinander, ganz still.', 'Sammle trockene Halme und Gräser für eine kleine Puppe.', 'Schau, welche Vögel auf einem Feld oder einer Wiese landen.', 'Lauf mit ausgebreiteten Armen gegen den Wind.'],
      hands: ['Bind aus Stroh oder Gras eine kleine Puppe mit Kopf und Armen.', 'Zieh deiner Puppe ein Kleid aus einem Stoffrest an.', 'Bind deiner Puppe einen roten Faden als Gürtel um.'],
      bild: 'Zwei große Strohpuppen mit ausgebreiteten Armen auf dem Feld, davor zwei Kinder und Garben.' },
    { id: 'wk_so11c', sheet: 'wk_so11', name: 'Der Dreschplatz', acc: 'den Dreschplatz', to: 'zum Dreschplatz', dat: 'dem Dreschplatz',
      unlock: 3, color: '#a88a5a', mix: { sortier: 3, anlaut: 4 },
      intro: 'Auf einem großen Tuch liegt eine Garbe. Mit dem Dreschflegel klopft der Bauer im Takt, und die Körner springen aus den Ähren. Hier sortieren wir in Körbe und hören genau hin: B oder P?',
      outdoor: ['Klopf mit zwei Stöcken einen Takt: eins, zwei, drei, eins, zwei, drei.', 'Such draußen Samen oder Körner: im Gras, an Blumen oder unter Bäumen.', 'Leg ein paar Körner und etwas Spreu auf die Hand und puste leise. Was fliegt fort?', 'Streu den Vögeln ein paar Körner hin und schau, wer kommt.'],
      hands: ['Füll ein kleines Säckchen mit Körnern und bind es fest zu.', 'Zerreib ein paar Körner mit einem Stein auf einem Brett zu Schrot.', 'Leg aus Körnern ein Muster auf ein Stück Pappe.'],
      bild: 'Ein Dreschplatz mit einem weißen Tuch, darauf eine Garbe und Körner, daneben ein Kornsack und zwei Leute mit Dreschflegeln.' },
    { id: 'wk_so11d', sheet: 'wk_so11', name: 'Die Mühle', acc: 'die Mühle', to: 'zur Mühle', dat: 'der Mühle',
      unlock: 5, color: '#9a7a5a', mix: { weg: 3, bild: 3 },
      intro: 'Hinten auf dem Hügel dreht die Windmühle ihre Flügel. Der Esel Grauchen zieht den Wagen mit den Säcken herauf, und die Müllerin Gesa wartet schon. Hier lesen wir, welchen Weg das Korn nimmt, und finden zu jedem Satz das passende Bild.',
      outdoor: ['Stell dich auf einen Hügel und dreh dich langsam wie ein Mühlenflügel.', 'Find heraus, aus welcher Richtung heute der Wind kommt.', 'Geh einen Weg bis zu einem Ziel und zähl, wie oft er sich gabelt.', 'Trag etwas Schweres ein Stück weit, so wie der Esel die Säcke.'],
      hands: ['Bau mit einem Erwachsenen ein Windrad aus Papier.', 'Zeichne eine Karte: Feld, Weg und Mühle.', 'Zerstoß ein paar Haferflocken in einer Schüssel zu feinem Mehl.'],
      bild: 'Eine helle Windmühle mit roter Kappe auf dem Hügel, davor ein Esel und ein Wagen mit Kornsäcken.' }
  );

  /* ---- a: Die Garben ---- */
  add('silben', 'wk_so11a', [
    { w: 'Gar|be', e: '🌾' }, { w: 'Äh|re' }, { w: 'Bau|er', e: '👨‍🌾' }, { w: 'Sen|se' }, { w: 'Hal|me' }
  ], [
    { w: 'Stop|pel|feld' }, { w: 'Feld|mäu|se', e: '🐭' }, { w: 'Wei|zen|korn' }, { w: 'Ern|te|zeit' }, { w: 'Stroh|bal|len' }
  ], [
    { w: 'Ge|trei|de|feld', decoy: 'trau' }, { w: 'Ern|te|wa|gen', decoy: 'ga' }, { w: 'Korn|blu|me', e: '🌼', decoy: 'bla' },
    { w: 'Ha|fer|gar|be', decoy: 'ber' }, { w: 'Feld|mäu|se|nest', decoy: 'mau' }
  ]);
  add('wfrage', 'wk_so11a', [
    { text: 'Das Korn ist reif. Es ist gelb wie Gold.', q: 'Was ist reif?', a: ['Korn'] },
    { text: 'Der Bauer bindet eine Garbe. Er nimmt dazu Stroh.', q: 'Was nimmt der Bauer dazu?', a: ['Stroh'] },
    { text: 'Eine Maus wohnt im Feld. Sie frisst Körner.', q: 'Was frisst die Maus?', a: ['Körner'] },
    { text: 'Marei hat einen Korb. Darin ist Brot.', q: 'Was ist im Korb?', a: ['Brot'] },
    { text: 'Am Feld steht ein Esel. Er heißt Grauchen.', q: 'Wie heißt der Esel?', a: ['Grauchen'] }
  ], [
    { text: 'Früher mähte man das Korn mit der Sense. Heute fährt eine große Maschine über das Feld.', q: 'Womit mähte man früher das Korn?', a: ['Sense'] },
    { text: 'Die Garben trocknen in der Sonne. Danach kommen sie in die Scheune.', q: 'Wohin kommen die Garben danach?', a: ['Scheune'] },
    { text: 'Die Feldmaus hat ihr Nest unter einer Garbe gebaut. Dort ist es warm und trocken.', q: 'Wo hat die Feldmaus ihr Nest gebaut?', a: ['Garbe'] },
    { text: 'Auf dem Feld wachsen Weizen, Roggen und Hafer. Der Hafer ist das Futter für die Pferde.', q: 'Was fressen die Pferde?', a: ['Hafer'] },
    { text: 'Mittags machen alle Pause unter der Eiche. Es gibt Brot, Käse und kalten Tee.', q: 'Wo machen alle Pause?', a: ['Eiche'] }
  ], [
    { text: 'Am Laurentiustag, dem zehnten August, fallen nachts viele Sternschnuppen. Die Leute nennen sie Laurentiustränen. Wer eine sieht, darf sich still etwas wünschen.', q: 'Wie nennen die Leute diese Sternschnuppen?', a: ['Laurentiustränen'] },
    { text: 'Die letzte Garbe auf dem Feld bindet man besonders schön. Manche schmücken sie mit Blumen und tragen sie singend zum Hof. Daraus entsteht die Strohpuppe für das Erntefest.', q: 'Was entsteht aus der letzten Garbe?', a: ['Strohpuppe'] },
    { text: 'Eine Ähre Weizen hat etwa vierzig Körner. Aus einem einzigen Korn, das man in die Erde legt, wachsen im nächsten Jahr neue Halme mit neuen Ähren.', q: 'Wie viele Körner hat eine Ähre etwa?', a: ['vierzig'] },
    { text: 'Nach der Ernte bleiben einige Ähren auf dem Feld liegen. Die Kinder und die Vögel dürfen sie auflesen. Das nennt man die Nachlese.', q: 'Wie nennt man das Auflesen der Ähren?', a: ['Nachlese'] },
    { text: 'Mitten im August, am Kräutertag, binden viele Familien einen Strauß aus Kräutern und Ähren. Sie hängen ihn in der Stube auf. Dort duftet er den ganzen Winter.', q: 'Wo hängen sie den Strauß auf?', a: ['Stube'] }
  ]);

  /* ---- b: Die Strohpuppen ---- */
  add('wortleiter', 'wk_so11b', [
    { start: { w: 'Puppe', e: '🎎' }, steps: [{ w: 'Suppe', e: '🍲' }] },
    { start: { w: 'Hase', e: '🐇' }, steps: [{ w: 'Nase', e: '👃' }, { w: 'Vase', e: '🏺' }] },
    { start: { w: 'Mais', e: '🌽' }, steps: [{ w: 'Maus', e: '🐭' }, { w: 'Haus', e: '🏠' }] },
    { start: { w: 'Hahn', e: '🐓' }, steps: [{ w: 'Kahn', e: '🛶' }, { w: 'Zahn', e: '🦷' }] },
    { start: { w: 'Mond', e: '🌙' }, steps: [{ w: 'Mund', e: '👄' }, { w: 'Hund', e: '🐕' }] }
  ], [
    { start: { w: 'Farbe', e: '🎨' }, steps: [{ w: 'Garbe', e: '🌾' }] },
    { start: { w: 'Brot', e: '🍞' }, steps: [{ w: 'Boot', e: '⛵' }] },
    { start: { w: 'Wurm', e: '🐛' }, steps: [{ w: 'Turm', e: '🏰' }] },
    { start: { w: 'Kater', e: '🐈' }, steps: [{ w: 'Vater', e: '👨' }] },
    { start: { w: 'Dach', e: '🏠' }, steps: [{ w: 'Bach', e: '🏞️' }, { w: 'Buch', e: '📖' }] }
  ], [
    { start: { w: 'Kind', e: '🧒' }, steps: [{ w: 'Rind', e: '🐄' }, { w: 'Ring', e: '💍' }] },
    { start: { w: 'Zelt', e: '⛺' }, steps: [{ w: 'Welt', e: '🌍' }] },
    { start: { w: 'Sand', e: '🏖️' }, steps: [{ w: 'Hand', e: '✋' }, { w: 'Hund', e: '🐕' }, { w: 'Mund', e: '👄' }] },
    { start: { w: 'Tee', e: '🍵' }, steps: [{ w: 'See', e: '🌊' }, { w: 'Fee', e: '🧚' }] },
    { start: { w: 'Rabe', e: '🐦' }, steps: [{ w: 'Wabe', e: '🍯' }, { w: 'Gabe', e: '🎁' }] }
  ]);
  add('genau', 'wk_so11b', [
    { ok: 'Die Puppe ist aus Stroh.', no: ['Die Suppe ist aus Stroh.', 'Die Puppe ist aus Stuhl.'] },
    { ok: 'Das Korn ist reif.', no: ['Das Horn ist reif.', 'Das Korn ist rief.'] },
    { ok: 'Die Maus frisst ein Korn.', no: ['Die Mais frisst ein Korn.', 'Die Maus frisst ein Horn.'] },
    { ok: 'Die Puppe hat zwei Arme.', no: ['Die Suppe hat zwei Arme.', 'Die Puppe hat zwei Arne.'] },
    { ok: 'Wir binden einen Kranz.', no: ['Wir binden einen Kran.', 'Wir bunden einen Kranz.'] }
  ], [
    { ok: 'Die Strohpuppe trägt einen roten Schal.', no: ['Die Strohpuppe trägt einen roten Schall.', 'Die Strohpuppe trägt einen roten Stahl.'] },
    { ok: 'Marei bindet die Arme mit Bindfaden fest.', no: ['Marei bindet die Arme mit Rindfaden fest.', 'Marei bindet die Arme mit Bindfaden fast.'] },
    { ok: 'Die Vögel landen auf dem Stoppelfeld.', no: ['Die Vögel landen auf dem Stoppelgeld.', 'Die Vögel lenden auf dem Stoppelfeld.'] },
    { ok: 'Die Puppe bekommt ein Kleid aus Leinen.', no: ['Die Puppe bekommt ein Kleid aus Linien.', 'Die Puppe bekommt ein Kleis aus Leinen.'] },
    { ok: 'Der Wind rauscht durch das Korn.', no: ['Der Wind rauscht durch das Horn.', 'Der Wind tauscht durch das Korn.'] }
  ], [
    { ok: 'Die Kinder stopfen den Kopf der Puppe mit Stroh aus.', no: ['Die Kinder stopfen den Topf der Puppe mit Stroh aus.', 'Die Kinder stupfen den Kopf der Puppe mit Stroh aus.'] },
    { ok: 'Am Erntefest tanzen alle um die geschmückte Strohpuppe.', no: ['Am Erntefest tanzen alle um die geschmückte Strohsuppe.', 'Am Erntefest tanken alle um die geschmückte Strohpuppe.'] },
    { ok: 'Die Garben trocknen in der heißen Augustsonne.', no: ['Die Garben trocknen in der leisen Augustsonne.', 'Die Garben trockenen in der heißen Augustsonne.'] },
    { ok: 'Aus der letzten Garbe binden wir eine Erntepuppe.', no: ['Aus der letzten Gabel binden wir eine Erntepuppe.', 'Aus der letzten Garbe binden wir eine Erntesuppe.'] },
    { ok: 'Die Strohpuppe hat einen Hut aus geflochtenem Stroh.', no: ['Die Strohpuppe hat einen Hut aus geflochtenem Floh.', 'Die Strohpuppe hat einen Hut aus gefochtenem Stroh.'] }
  ]);

  /* ---- c: Der Dreschplatz ---- */
  add('sortier', 'wk_so11c', [
    { cats: [{ t: 'Tier', e: '🐾' }, { t: 'Korn', e: '🌾' }],
      words: [{ w: 'Maus', c: 0 }, { w: 'Weizen', c: 1 }, { w: 'Hafer', c: 1 }, { w: 'Spatz', c: 0 }, { w: 'Roggen', c: 1 }, { w: 'Esel', c: 0 }] },
    { cats: [{ t: 'auf dem Feld', e: '🌾' }, { t: 'in der Küche', e: '🍳' }],
      words: [{ w: 'Garbe', c: 0 }, { w: 'Topf', c: 1 }, { w: 'Ähre', c: 0 }, { w: 'Löffel', c: 1 }, { w: 'Stoppeln', c: 0 }, { w: 'Teller', c: 1 }] },
    { cats: [{ t: 'fliegt', e: '🐦' }, { t: 'läuft', e: '🐾' }],
      words: [{ w: 'Spatz', c: 0 }, { w: 'Esel', c: 1 }, { w: 'Taube', c: 0 }, { w: 'Hund', c: 1 }, { w: 'Krähe', c: 0 }, { w: 'Maus', c: 1 }] },
    { cats: [{ t: 'gelb', e: '🌻' }, { t: 'blau', e: '💧' }],
      words: [{ w: 'Stroh', c: 0 }, { w: 'Himmel', c: 1 }, { w: 'Sonne', c: 0 }, { w: 'Kornblume', c: 1 }, { w: 'Butter', c: 0 }, { w: 'Pflaume', c: 1 }] },
    { cats: [{ t: 'Werkzeug', e: '🔨' }, { t: 'Essen', e: '🍞' }],
      words: [{ w: 'Sense', c: 0 }, { w: 'Brot', c: 1 }, { w: 'Rechen', c: 0 }, { w: 'Brei', c: 1 }, { w: 'Flegel', c: 0 }, { w: 'Kuchen', c: 1 }] }
  ], [
    { cats: [{ t: 'Getreide', e: '🌾' }, { t: 'Gemüse', e: '🥕' }],
      words: [{ w: 'Weizen', c: 0 }, { w: 'Karotte', c: 1 }, { w: 'Gerste', c: 0 }, { w: 'Bohne', c: 1 }, { w: 'Roggen', c: 0 }, { w: 'Kohl', c: 1 }, { w: 'Hafer', c: 0 }, { w: 'Gurke', c: 1 }] },
    { cats: [{ t: 'aus Korn', e: '🌾' }, { t: 'aus Milch', e: '🥛' }],
      words: [{ w: 'Mehl', c: 0 }, { w: 'Käse', c: 1 }, { w: 'Brot', c: 0 }, { w: 'Butter', c: 1 }, { w: 'Grieß', c: 0 }, { w: 'Quark', c: 1 }, { w: 'Haferflocken', c: 0 }, { w: 'Sahne', c: 1 }] },
    { cats: [{ t: 'vor der Ernte', e: '🌱' }, { t: 'nach der Ernte', e: '🌾' }],
      words: [{ w: 'blühen', c: 0 }, { w: 'dreschen', c: 1 }, { w: 'reifen', c: 0 }, { w: 'mahlen', c: 1 }, { w: 'wachsen', c: 0 }, { w: 'backen', c: 1 }] },
    { cats: [{ t: 'Mensch', e: '🧑' }, { t: 'Tier', e: '🐾' }],
      words: [{ w: 'Bauer', c: 0 }, { w: 'Esel', c: 1 }, { w: 'Müllerin', c: 0 }, { w: 'Pferd', c: 1 }, { w: 'Bäckerin', c: 0 }, { w: 'Feldmaus', c: 1 }, { w: 'Lerche', c: 1 }, { w: 'Schnitter', c: 0 }] },
    { cats: [{ t: 'leicht', e: '🎈' }, { t: 'schwer', e: '🐘' }],
      words: [{ w: 'Halm', c: 0 }, { w: 'Kornsack', c: 1 }, { w: 'Feder', c: 0 }, { w: 'Mühlstein', c: 1 }, { w: 'Spreu', c: 0 }, { w: 'Erntewagen', c: 1 }] }
  ], [
    { cats: [{ t: 'Feld', e: '🌾' }, { t: 'Mühle', e: '⚙️' }, { t: 'Backstube', e: '🍞' }],
      words: [{ w: 'Garbe', c: 0 }, { w: 'Mühlstein', c: 1 }, { w: 'Backofen', c: 2 }, { w: 'Stoppeln', c: 0 }, { w: 'Mehlsack', c: 1 }, { w: 'Teig', c: 2 }, { w: 'Windflügel', c: 1 }, { w: 'Brotschieber', c: 2 }] },
    { cats: [{ t: 'Frühling', e: '🌱' }, { t: 'Sommer', e: '☀️' }, { t: 'Herbst', e: '🍂' }],
      words: [{ w: 'Krokus', c: 0 }, { w: 'Getreideernte', c: 1 }, { w: 'Apfelernte', c: 2 }, { w: 'Kirschblüte', c: 0 }, { w: 'Badesee', c: 1 }, { w: 'Drachenwind', c: 2 }, { w: 'Heuernte', c: 1 }, { w: 'Kastanie', c: 2 }] },
    { cats: [{ t: 'sehen', e: '👀' }, { t: 'hören', e: '👂' }, { t: 'riechen', e: '👃' }],
      words: [{ w: 'Regenbogen', c: 0 }, { w: 'Donner', c: 1 }, { w: 'Brotduft', c: 2 }, { w: 'Sternschnuppe', c: 0 }, { w: 'Grillenzirpen', c: 1 }, { w: 'Lindenblütenduft', c: 2 }, { w: 'Glühwürmchen', c: 0 }, { w: 'Dreschflegeltakt', c: 1 }] },
    { cats: [{ t: 'aus Korn', e: '🌾' }, { t: 'aus Stroh', e: '👒' }, { t: 'aus Holz', e: '🌳' }],
      words: [{ w: 'Mehl', c: 0 }, { w: 'Strohhut', c: 1 }, { w: 'Leiterwagen', c: 2 }, { w: 'Haferbrei', c: 0 }, { w: 'Strohpuppe', c: 1 }, { w: 'Holzrechen', c: 2 }, { w: 'Brot', c: 0 }, { w: 'Bienenkorb', c: 1 }] }
  ]);
  add('anlaut', 'wk_so11c', [
    { w: 'Bau|er', e: '👨‍🌾' }, { w: 'Pup|pe', e: '🎎' }, { w: 'But|ter', e: '🧈' }, { w: 'Pilz', e: '🍄' }, { w: 'Be|sen', e: '🧹' }, { w: 'Po|ny', e: '🐴' }
  ], [
    { w: 'Brot', e: '🍞' }, { w: 'Bre|zel', e: '🥨' }, { w: 'Pferd', e: '🐎' }, { w: 'Pfan|ne', e: '🍳' }, { w: 'Blu|me', e: '🌼' }, { w: 'Pflan|ze', e: '🌱' }
  ], [
    { s: 'Der _auer bindet die Garben.', w: 'Bauer' },
    { s: 'Die _uppe trägt einen Hut.', w: 'Puppe' },
    { s: 'Aus Mehl backen wir _rot.', w: 'Brot' },
    { s: 'Das _ferd zieht den Wagen.', w: 'Pferd' },
    { s: 'Im Schatten machen wir eine _ause.', w: 'Pause' },
    { s: 'Der _äcker holt das Mehl ab.', w: 'Bäcker' }
  ]);

  /* ---- d: Die Mühle ---- */
  add('weg', 'wk_so11d', [
    { text: 'Geh zum Feld. Dann geh zur Mühle.',
      marks: [{ id: 'feld', e: '🌾', label: 'Feld' }, { id: 'haus', e: '🏠', label: 'Haus' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'teich', e: '🦆', label: 'Teich' }], order: ['feld', 'muehle'] },
    { text: 'Lauf zum Esel. Dann lauf zum Wagen.',
      marks: [{ id: 'baum', e: '🌳', label: 'Baum' }, { id: 'esel', e: '🐴', label: 'Esel' }, { id: 'hund', e: '🐕', label: 'Hund' }, { id: 'wagen', e: '🛒', label: 'Wagen' }], order: ['esel', 'wagen'] },
    { text: 'Geh zur Maus. Dann geh zum Korn.',
      marks: [{ id: 'hut', e: '👒', label: 'Hut' }, { id: 'korn', e: '🌾', label: 'Korn' }, { id: 'maus', e: '🐭', label: 'Maus' }, { id: 'haus', e: '🏠', label: 'Haus' }], order: ['maus', 'korn'] },
    { text: 'Hol den Sack. Bring ihn zur Mühle.',
      marks: [{ id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'sack', e: '💰', label: 'Sack' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'bach', e: '🏞️', label: 'Bach' }], order: ['sack', 'muehle'] }
  ], [
    { text: 'Fahr erst zum Feld, dann zur Mühle und dann zum Bäcker.',
      marks: [{ id: 'feld', e: '🌾', label: 'Feld' }, { id: 'kirche', e: '⛪', label: 'Kirche' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'baecker', e: '🥨', label: 'Bäcker' }, { id: 'teich', e: '🦆', label: 'Teich' }], order: ['feld', 'muehle', 'baecker'] },
    { text: 'Der Esel holt die Säcke am Feld. Dann trinkt er am Brunnen und geht zur Mühle.',
      marks: [{ id: 'brunnen', e: '⛲', label: 'Brunnen' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'stall', e: '🐴', label: 'Stall' }, { id: 'feld', e: '🌾', label: 'Feld' }, { id: 'linde', e: '🌳', label: 'Linde' }], order: ['feld', 'brunnen', 'muehle'] },
    { text: 'Geh über die Brücke. Dann geh am Feld vorbei bis zur Eiche.',
      marks: [{ id: 'haus', e: '🏠', label: 'Haus' }, { id: 'bruecke', e: '🌉', label: 'Brücke' }, { id: 'feld', e: '🌾', label: 'Feld' }, { id: 'eiche', e: '🌳', label: 'Eiche' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }], order: ['bruecke', 'feld', 'eiche'] },
    { text: 'Die Maus läuft zur Garbe, dann zum Sack und schnell zurück ins Loch.',
      marks: [{ id: 'garbe', e: '🌾', label: 'Garbe' }, { id: 'katze', e: '🐈', label: 'Katze' }, { id: 'sack', e: '💰', label: 'Sack' }, { id: 'loch', e: '🕳️', label: 'Loch' }, { id: 'wagen', e: '🛒', label: 'Wagen' }], order: ['garbe', 'sack', 'loch'] }
  ], [
    { text: 'Das Korn kommt vom Feld. Bevor es in die Mühle darf, wird es auf dem Dreschplatz gedroschen. Das Stroh bleibt dort, aber die Körner wandern weiter.',
      marks: [{ id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'feld', e: '🌾', label: 'Feld' }, { id: 'baecker', e: '🥨', label: 'Bäcker' }, { id: 'dresch', e: '🔨', label: 'Dreschplatz' }, { id: 'teich', e: '🦆', label: 'Teich' }], order: ['feld', 'dresch', 'muehle'] },
    { text: 'Gesa schickt das Mehl nicht gleich zur Bäckerei. Zuerst bringt der Esel es von der Mühle in die Scheune, damit es trocken bleibt. Am Morgen geht es dann ins Dorf zur Bäckerei.',
      marks: [{ id: 'scheune', e: '🏚️', label: 'Scheune' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'feld', e: '🌾', label: 'Feld' }, { id: 'baecker', e: '🥨', label: 'Bäckerei' }, { id: 'brunnen', e: '⛲', label: 'Brunnen' }], order: ['muehle', 'scheune', 'baecker'] },
    { text: 'Marei sucht den Esel. Sie schaut zuerst an der Mühle nach, dann am Brunnen. Gefunden hat sie ihn schließlich auf der Weide hinter dem Stall.',
      marks: [{ id: 'weide', e: '🌿', label: 'Weide' }, { id: 'brunnen', e: '⛲', label: 'Brunnen' }, { id: 'stall', e: '🐴', label: 'Stall' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'feld', e: '🌾', label: 'Feld' }], order: ['muehle', 'brunnen', 'weide'] },
    { text: 'Geh nicht den steilen Weg über den Hügel. Nimm lieber den Weg am Bach entlang bis zur Brücke. Von dort siehst du schon die Mühle.',
      marks: [{ id: 'huegel', e: '⛰️', label: 'Hügel' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'bach', e: '🏞️', label: 'Bach' }, { id: 'wald', e: '🌲', label: 'Wald' }, { id: 'bruecke', e: '🌉', label: 'Brücke' }], order: ['bach', 'bruecke', 'muehle'] }
  ]);
  add('bild', 'wk_so11d', [
    { s: 'Der Esel trägt einen Sack.', opts: ['🐴💰', '🐕💰', '🐴🍎'], ok: 0 },
    { s: 'Der Wind weht.', opts: ['☀️', '🌧️', '🌬️'], ok: 2 },
    { s: 'Die Maus frisst Korn.', opts: ['🐈🌾', '🐭🌾', '🐭🧀'], ok: 1 },
    { s: 'Die Sonne scheint auf das Feld.', opts: ['☀️🌾', '🌙🌾', '☀️🌊'], ok: 0 },
    { s: 'Zwei Mäuse sind im Korn.', opts: ['🐭🌾', '🐭🐭🍞', '🐭🐭🌾'], ok: 2 }
  ], [
    { s: 'Aus dem Korn wird Mehl, aus dem Mehl wird Brot.', opts: ['🍇🍞', '🌾🍞', '🌾🍎'], ok: 1 },
    { s: 'Der Esel zieht den Wagen den Hügel hinauf.', opts: ['🐴🛒⛰️', '🐕🛒⛰️', '🐴🛒🌊'], ok: 0 },
    { s: 'Am Abend geht die Sonne hinter der Mühle unter.', opts: ['🌧️', '❄️', '🌅'], ok: 2 },
    { s: 'Eine Taube sitzt auf dem Dach der Mühle.', opts: ['🦆🏠', '🕊️🏠', '🕊️🌳'], ok: 1 },
    { s: 'Die Bäckerin holt das Brot aus dem Ofen.', opts: ['👩‍🍳🍞', '👩‍🌾🌽', '👩‍🍳🎂'], ok: 0 }
  ], [
    { s: 'Heute weht kein Wind. Die Flügel der Mühle stehen still, und die Müllerin trinkt in der Sonne Tee.', opts: ['🌬️☕', '☀️☕', '🌧️🍞'], ok: 1 },
    { s: 'Der Esel bekommt nach der Arbeit keine Möhre, sondern einen Apfel.', opts: ['🐴🥕', '🐕🍎', '🐴🍎'], ok: 2 },
    { s: 'Die Säcke sind voll mit Mehl. Der Wagen ist so schwer, dass zwei Esel ziehen müssen.', opts: ['🐴💰', '🐴🐴💰', '🐴🐴🍎'], ok: 1 },
    { s: 'Es beginnt zu regnen. Schnell bringen die Kinder die Garben unter das Dach.', opts: ['🌧️🌾🏠', '☀️🌾🏠', '🌧️🍎🏠'], ok: 0 },
    { s: 'Am Abend sitzt eine Eule auf dem Mühlenflügel. Der Mond steht schon am Himmel.', opts: ['🦉☀️', '🦉🌙', '🐦🌙'], ok: 1 }
  ]);

  C.story.push({ id: 'wk_so11k1', sheet: 'wk_so11', title: 'Die letzte Garbe', need: 0,
    text: 'Mitten im August stehen die Garben auf dem Stoppelfeld wie kleine goldene Leute. {name}, Marei und Till helfen beim Aufstellen, immer zwei Garben gegeneinander. Unter einer Garbe huscht eine Feldmaus hervor und schaut erschrocken. „Keine Angst“, flüstert Marei, „ein paar Ähren bleiben für dich liegen.“ Die allerletzte Garbe bindet Bäuerin Hanne ganz besonders schön. Sie legt sie den Kindern in die Arme und sagt: „Daraus wird eure Erntepuppe.“' });
  C.story.push({ id: 'wk_so11k2', sheet: 'wk_so11', title: 'Die Erntepuppe', need: 4,
    text: 'Am Feldrand binden die Kinder aus der letzten Garbe eine Puppe mit Kopf und ausgebreiteten Armen. Till gibt ihr seinen alten Strohhut, und Marei bindet ihr einen roten Faden als Gürtel um. {name} findet, dass sie aussieht, als wolle sie das ganze Feld umarmen. Am Abend tragen alle die Puppe singend hinauf zur Mühle, und Grauchen trottet hinterher. Dort darf sie bei der Müllerin Gesa wohnen, bis im Herbst das Erntedankfest kommt. Aus den übrigen Halmen bindet Marei noch ein winziges Strohpüppchen, nicht größer als ein Finger. Das kommt ins Sommerglas, und wenn man das Glas dreht, raschelt es leise.' });
})(window.L = window.L || {});
