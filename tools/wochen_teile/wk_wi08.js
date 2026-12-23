/* Woche 8 (19.–25.1.) – Spuren im Schnee und das Futterhaus.
 * Orte (Bild): Das Futterhaus, Die Hasenspur, Der Fuchsbau, Die Futterkrippe.
 * Roter Faden: Der Großvater lehrt {name}, die Spuren im Schnee zu lesen; mit dem Förster geht es zur
 * Futterkrippe, und in der Dämmerung leuchtet wieder die kleine Laterne.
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

  C.sheets.push({ id: 'wk_wi08', name: 'Spuren im Schnee', book: 'Winter', season: 'winter', week: 8, color: '#7a8a6a' });
  C.wochen.wk_wi08 = {
    thema: 'Spuren im Schnee und das Futterhaus',
    gruss: 'Diese Woche erzählt der Schnee Geschichten. Wer ist hier gelaufen? Am Futterhaus warten schon die Vögel.',
    vorschau: 'Bald lesen wir Spuren im Schnee. Das Futterhaus wird für die Vögel gefüllt.',
    spruch: ['Ein Hase hüpft, ein Fuchs schleicht sacht,', 'ein Reh kam leise in der Nacht.', 'Der Schnee hat alles aufgeschrieben,', 'die Spuren sind für uns geblieben.'],
    fund: { e: '🌰', t: 'Haselnuss' },
    szene: 'Sonniger Wintertag im Wald: vorn das Futterhaus auf einem Pfahl mit Amsel, Meise, Nüssen und einem Kind; rechts in der Mitte die Hasenspur am Busch mit roten Beeren und einem Schneehasen; links der Fuchsbau unter einem verschneiten Felsen mit dem Fuchs und einer Pfotenspur davor; oben die Futterkrippe mit Heu, an der ein Reh, ein Hirsch und ein Schneehase fressen. Am Weg sitzt ein Eichhörnchen, am Himmel fliegt ein Vogel.'
  };

  C.places.push(
    { id: 'wk_wi08a', sheet: 'wk_wi08', name: 'Das Futterhaus', acc: 'das Futterhaus', to: 'zum Futterhaus', dat: 'dem Futterhaus',
      unlock: 0, color: '#9a7b4f', mix: { rezept: 3, wortfamilie: 3 },
      intro: 'Am Weg steht ein kleines Futterhaus auf einem Pfahl. Das Kind hat Körner und Nüsse hineingestreut. Schon kommen die Amsel und die Meise und picken.',
      outdoor: [
        'Häng mit einem Erwachsenen Futter für die Vögel auf und schau, wer zuerst kommt.',
        'Stell eine flache Schale mit Wasser hinaus. Auch Vögel haben im Winter Durst.',
        'Bleib ganz still in der Nähe eines Futterhauses stehen. Wie viele verschiedene Vögel siehst du?',
        'Schau, welcher Vogel am Boden pickt und welcher lieber oben im Futterhaus sitzt.'
      ],
      hands: [
        'Mach mit einem Erwachsenen einen Meisenknödel aus Fett, Haferflocken und Körnern.',
        'Fädle Erdnüsse in der Schale auf einen Faden und häng die Kette in einen Strauch.',
        'Mal eine Meise mit gelbem Bauch und blauer Mütze.'
      ],
      bild: 'Ein Futterhaus mit verschneitem Dach auf einem Holzpfahl, darunter eine Amsel, eine gelbe Meise und Nüsse im Schnee, daneben ein Kind mit blauer Mütze.' },
    { id: 'wk_wi08b', sheet: 'wk_wi08', name: 'Die Hasenspur', acc: 'die Hasenspur', to: 'zur Hasenspur', dat: 'der Hasenspur',
      unlock: 1, color: '#b8ad96', mix: { weg: 3, raetsel: 3 },
      intro: 'Am Busch mit den roten Beeren sitzt ein Schneehase. Im Schnee sieht man seine Spur: zwei lange Abdrücke vorn und zwei kleine dahinter. Wohin ist er überall gehoppelt?',
      outdoor: [
        'Such draußen Spuren im Schnee oder im Matsch. Sind es Spuren von Menschen, Hunden oder Vögeln?',
        'Lauf im frischen Schnee eine Spur und lass ein anderes Kind ihr folgen.',
        'Hüpf wie ein Hase: erst die Hände nach vorn auf den Boden, dann die Füße weit hinterher.',
        'Such einen Busch mit roten Beeren. Die Beeren sind für die Vögel, nicht für uns.'
      ],
      hands: [
        'Drück deine Hand, einen Finger und deine Faust in Knete. Welche Spuren entstehen?',
        'Tupf mit Fingerfarbe eine Hasenspur über ein großes Blatt Papier.',
        'Schneide mit einem Erwachsenen aus einer Kartoffel einen Stempel und druck damit Spuren.'
      ],
      bild: 'Ein Busch mit roten Beeren im Schnee, davor ein weißer Schneehase und viele kleine Spuren, die über den Weg führen.' },
    { id: 'wk_wi08c', sheet: 'wk_wi08', name: 'Der Fuchsbau', acc: 'den Fuchsbau', to: 'zum Fuchsbau', dat: 'dem Fuchsbau',
      unlock: 3, color: '#c2663a', mix: { reim: 3, wfrage: 3 },
      intro: 'Unter einem großen Felsen hat der Fuchs seinen Bau. Gerade schaut er heraus und schnuppert. Vor dem Eingang sieht man seine Spur, Pfote vor Pfote wie an einer Schnur.',
      outdoor: [
        'Geh ganz leise wie ein Fuchs und setz einen Fuß genau vor den anderen.',
        'Such draußen ein Loch in der Erde oder unter Wurzeln. Wer könnte darin wohnen? Steck nicht die Hand hinein.',
        'Schnupper wie ein Fuchs in die Luft. Was kannst du riechen?',
        'Lauf eine schnurgerade Spur durch den Schnee und schau dann zurück.'
      ],
      hands: [
        'Bau aus einer Decke und Kissen einen gemütlichen Fuchsbau zum Hineinkriechen.',
        'Forme aus orangefarbener Knete einen Fuchs mit buschigem Schwanz.',
        'Mal einen Fuchs, der aus seinem Bau schaut.'
      ],
      bild: 'Ein verschneiter Felsen mit einem dunklen Loch, davor ein roter Fuchs und eine Pfotenspur, daneben ein kahler Baum.' },
    { id: 'wk_wi08d', sheet: 'wk_wi08', name: 'Die Futterkrippe', acc: 'die Futterkrippe', to: 'zur Futterkrippe', dat: 'der Futterkrippe',
      unlock: 5, color: '#8a6a44', mix: { puzzle: 3, rf: 4 },
      intro: 'Mitten im Schnee steht die Futterkrippe des Försters. Ihr Dach ist dick verschneit, und darunter liegt duftendes Heu. Ein Reh und ein Hirsch fressen in aller Ruhe, und ein Schneehase hockt dabei.',
      outdoor: [
        'Halte mit einem Erwachsenen im Wald Ausschau nach einer Futterkrippe. Bleib weit weg, damit die Tiere keine Angst bekommen.',
        'Such Spuren von Rehen. Sie sehen aus wie zwei schmale Hälften eines Herzens.',
        'Riech an Heu oder trockenem Gras und erzähl, wonach es duftet.',
        'Bleib am Waldrand ganz still stehen. Vielleicht siehst du ein Reh?'
      ],
      hands: [
        'Bau aus Stöckchen eine kleine Futterkrippe mit einem Dach.',
        'Leg aus Zweigen ein Geweih und halte es dir an den Kopf.',
        'Füll eine Schachtel mit Heu oder Papierschnipseln und lass deine Spieltiere daraus fressen.'
      ],
      bild: 'Eine hölzerne Futterkrippe mit verschneitem Dach und Heu, davor ein Reh, ein Hirsch mit Geweih und ein kleiner Schneehase.' }
  );

  /* ---- Das Futterhaus: Rezepte und Wortfamilien ---- */
  put('rezept', 'wk_wi08a', [
    { title: 'Futter für die Meise', text: 'Wir brauchen Körner, Nüsse und Fett.',
      things: [M('korn', '🌾', 'Körner'), M('salz', '🧂', 'Salz'), M('nuss', '🥜', 'Nüsse'), M('kuchen', '🍰', 'Kuchen'), M('fett', '🧈', 'Fett')], need: ['korn', 'nuss', 'fett'] },
    { title: 'Futter für das Reh', text: 'Wir bringen Heu und Äpfel.',
      things: [M('kuchen', '🍰', 'Kuchen'), M('heu', '🌾', 'Heu'), M('fisch', '🐟', 'Fisch'), M('apfel', '🍎', 'Äpfel'), M('wurst', '🌭', 'Wurst')], need: ['heu', 'apfel'] },
    { title: 'Futter für das Eichhörnchen', text: 'Es mag Nüsse und Zapfen.',
      things: [M('nuss', '🌰', 'Nüsse'), M('kaese', '🧀', 'Käse'), M('zapfen', '🌲', 'Zapfen'), M('fisch', '🐟', 'Fisch'), M('keks', '🍪', 'Keks')], need: ['nuss', 'zapfen'] },
    { title: 'Futter für die Amsel', text: 'Die Amsel mag Äpfel und Rosinen.',
      things: [M('wurst', '🌭', 'Wurst'), M('apfel', '🍎', 'Äpfel'), M('keks', '🍪', 'Keks'), M('rosine', '🍇', 'Rosinen'), M('salz', '🧂', 'Salz')], need: ['apfel', 'rosine'] },
    { title: 'Futter für den Hasen', text: 'Wir bringen Möhren und Heu.',
      things: [M('kaese', '🧀', 'Käse'), M('moehre', '🥕', 'Möhren'), M('keks', '🍪', 'Keks'), M('wurst', '🌭', 'Wurst'), M('heu', '🌾', 'Heu')], need: ['moehre', 'heu'] }
  ], [
    { title: 'Ein Teller für die Vögel', text: 'Auf den Teller kommen Sonnenblumenkerne, Haferflocken und ein halber Apfel.',
      things: [M('kerne', '🌻', 'Kerne'), M('brot', '🍞', 'Brot'), M('hafer', '🥣', 'Haferflocken'), M('milch', '🥛', 'Milch'), M('apfel', '🍎', 'Apfel')], need: ['kerne', 'hafer', 'apfel'] },
    { title: 'Die Futterkette', text: 'Für die Kette brauchen wir einen Faden, Erdnüsse und eine Schere.',
      things: [M('loeffel', '🥄', 'Löffel'), M('faden', '🧵', 'Faden'), M('nuss', '🥜', 'Erdnüsse'), M('stift', '🖍️', 'Stifte'), M('schere', '✂️', 'Schere')], need: ['faden', 'nuss', 'schere'] },
    { title: 'Futter für die Rehe', text: 'In die Krippe legen wir Heu, ein paar Möhren und Kastanien.',
      things: [M('heu', '🌾', 'Heu'), M('schoko', '🍫', 'Schokolade'), M('moehre', '🥕', 'Möhren'), M('saft', '🧃', 'Saft'), M('kastanie', '🌰', 'Kastanien')], need: ['heu', 'moehre', 'kastanie'] },
    { title: 'Das Vogelbad', text: 'Wir brauchen eine flache Schale und frisches Wasser. Ein Stein kommt in die Mitte.',
      things: [M('seife', '🧼', 'Seife'), M('schale', 'svg:schale', 'Schale'), M('wasser', '💧', 'Wasser'), M('brot', '🍞', 'Brot'), M('stein', 'svg:stein', 'Stein')], need: ['schale', 'wasser', 'stein'] },
    { title: 'Der Spurenkorb', text: 'Wir packen eine Lupe, ein Heft und einen Stift ein. So können wir die Spuren aufmalen.',
      things: [M('lupe', '🔍', 'Lupe'), M('ball', '⚽', 'Ball'), M('heft', '📒', 'Heft'), M('teller', '🍽️', 'Teller'), M('stift', '✏️', 'Stift')], need: ['lupe', 'heft', 'stift'] }
  ], [
    { title: 'Meisenknödel', text: 'Zuerst lassen wir Fett in einem Topf schmelzen. Dann rühren wir Haferflocken und Sonnenblumenkerne hinein. Salz und Zucker kommen nicht hinein, sie schaden den Vögeln.',
      things: [M('salz', '🧂', 'Salz'), M('fett', '🧈', 'Fett'), M('zucker', '🍬', 'Zucker'), M('hafer', '🥣', 'Haferflocken'), M('kerne', '🌻', 'Kerne')], need: ['fett', 'hafer', 'kerne'] },
    { title: 'Weiches Futter', text: 'Amsel und Rotkehlchen fressen nicht gern harte Körner. Sie mögen lieber Rosinen, Apfelstücke und Haferflocken. Das Futter streuen wir unter einen Busch.',
      things: [M('korn', '🌾', 'Körner'), M('rosine', '🍇', 'Rosinen'), M('brot', '🍞', 'Brot'), M('apfel', '🍎', 'Apfel'), M('hafer', '🥣', 'Haferflocken')], need: ['rosine', 'apfel', 'hafer'] },
    { title: 'Die Raufe im Wald', text: 'Im tiefen Schnee finden Reh und Hirsch kaum Futter. Darum füllt der Förster die Raufe mit duftendem Heu. Dazu legt er Rüben und ein paar Eicheln. Brot bekommen die Tiere nicht, davon tut ihnen der Bauch weh.',
      things: [M('brot', '🍞', 'Brot'), M('heu', '🌾', 'Heu'), M('ruebe', '🥕', 'Rüben'), M('kuchen', '🍰', 'Kuchen'), M('eichel', '🌰', 'Eicheln')], need: ['heu', 'ruebe', 'eichel'] },
    { title: 'Der Spurensucher-Rucksack', text: 'Wer Spuren sucht, nimmt eine Lupe und ein Heft zum Zeichnen mit. Ein Lineal hilft beim Messen der Abdrücke. Die Brotdose bleibt heute zu Hause, wir sind bald zurück.',
      things: [M('lupe', '🔍', 'Lupe'), M('brotdose', '🍱', 'Brotdose'), M('heft', '📒', 'Heft'), M('ball', '⚽', 'Ball'), M('lineal', '📏', 'Lineal')], need: ['lupe', 'heft', 'lineal'] },
    { title: 'Ein Futterhaus bauen', text: 'Für das Futterhaus brauchen wir Bretter, Nägel und einen Hammer. Zum Schluss streichen wir das Dach mit Pflanzenfarbe. Kleber brauchen wir nicht.',
      things: [M('brett', 'svg:holz', 'Bretter'), M('kleber', '🧴', 'Kleber'), M('nagel', '🔩', 'Nägel'), M('hammer', '🔨', 'Hammer'), M('farbe', '🎨', 'Farbe')], need: ['brett', 'nagel', 'hammer', 'farbe'] }
  ]);
  put('wortfamilie', 'wk_wi08a', [
    { stamm: 'vogel', words: ['Vogel', 'Nagel', 'Vögel', 'Vogelhaus'], ok: [0, 2, 3], e: '🐦' },
    { stamm: 'futter', words: ['Futter', 'Butter', 'Futterhaus', 'füttern'], ok: [0, 2, 3], e: '🌾' },
    { stamm: 'korn', words: ['Korn', 'Körner', 'Kornfeld', 'Horn'], ok: [0, 1, 2] },
    { stamm: 'nuss', words: ['Nase', 'Nuss', 'Nüsse', 'Haselnuss'], ok: [1, 2, 3], e: '🌰' },
    { stamm: 'schnee', words: ['Schnee', 'Schnecke', 'Schneemann', 'Schneeball'], ok: [0, 2, 3], e: '❄️' }
  ], [
    { stamm: 'spur', words: ['Spur', 'Spuren', 'Sport', 'Hasenspur'], ok: [0, 1, 3], e: '🐾' },
    { stamm: 'fress', words: ['fressen', 'Messer', 'Fressnapf', 'gefressen'], ok: [0, 2, 3] },
    { stamm: 'fuchs', words: ['Fuchs', 'Füchse', 'Fuchsbau', 'Luchs'], ok: [0, 1, 2], e: '🦊' },
    { stamm: 'hüpf', words: ['Hüfte', 'hüpfen', 'Hüpfer', 'gehüpft'], ok: [1, 2, 3] },
    { stamm: 'wald', words: ['Wald', 'Walnuss', 'Wälder', 'Waldweg'], ok: [0, 2, 3], e: '🌲' }
  ], [
    { stamm: 'schleich', words: ['schleichen', 'Schleife', 'Schleichweg', 'herumschleichen', 'schlecht'], ok: [0, 2, 3] },
    { stamm: 'winter', words: ['Winter', 'Winde', 'winterlich', 'Winterfutter', 'Wimper', 'überwintern'], ok: [0, 2, 3, 5], e: '❄️' },
    { stamm: 'nest', words: ['Nest', 'Netz', 'Nester', 'Vogelnest', 'Westen', 'Nesthocker'], ok: [0, 2, 3, 5] },
    { stamm: 'fell', words: ['Fell', 'Fels', 'Winterfell', 'Felle', 'fallen', 'Hasenfell'], ok: [0, 2, 3, 5] },
    { stamm: 'kalt', words: ['kalt', 'Kälte', 'Kalb', 'eiskalt', 'Kante', 'erkälten'], ok: [0, 1, 3, 5] }
  ]);

  /* ---- Die Hasenspur: Wege lesen und Rätsel ---- */
  var BUSCH = M('busch', '🌿', 'Busch'), TANNE = M('tanne', '🌲', 'Tanne'), BACH = M('bach', '🌊', 'Bach'), GARTEN = M('garten', '🏡', 'Garten'),
    KOHL = M('kohl', '🥬', 'Kohl'), FUTTERHAUS = M('futterhaus', '🏠', 'Futterhaus'), KRIPPE = M('krippe', '🌾', 'Krippe'),
    BRUECKE = M('bruecke', '🌉', 'Brücke'), FUCHSBAU = M('fuchsbau', '🦊', 'Fuchsbau');
  put('weg', 'wk_wi08b', [
    { text: 'Der Hase hoppelt zum Busch. Dann hoppelt er zur Tanne.', marks: [BUSCH, TANNE, BACH, GARTEN], order: ['busch', 'tanne'] },
    { text: 'Der Hase geht zum Kohl. Dann geht er zum Bach.', marks: [KOHL, BACH, TANNE, FUTTERHAUS], order: ['kohl', 'bach'] },
    { text: 'Geh zur Krippe. Dann geh zum Busch.', marks: [KRIPPE, BUSCH, GARTEN, BRUECKE], order: ['krippe', 'busch'] },
    { text: 'Die Spur führt zum Garten. Dann führt sie zur Brücke.', marks: [GARTEN, BRUECKE, KRIPPE, KOHL], order: ['garten', 'bruecke'] },
    { text: 'Der Hase sitzt erst am Bach. Dann hüpft er zum Kohl.', marks: [BACH, KOHL, BUSCH, TANNE], order: ['bach', 'kohl'] }
  ], [
    { text: 'Die Hasenspur führt erst zur Brücke, dann zum Kohl und zuletzt zur Tanne.', marks: [BRUECKE, KOHL, TANNE, BACH, KRIPPE], order: ['bruecke', 'kohl', 'tanne'] },
    { text: 'Folge der Spur vom Busch über die Brücke bis zur Krippe.', marks: [BUSCH, BRUECKE, KRIPPE, FUTTERHAUS, BACH], order: ['busch', 'bruecke', 'krippe'] },
    { text: 'Am Morgen hoppelt der Hase zur Krippe. Danach knabbert er am Kohl. Dann versteckt er sich im Busch.', marks: [KRIPPE, KOHL, BUSCH, TANNE, BACH], order: ['krippe', 'kohl', 'busch'] },
    { text: 'Zuerst trinkt der Hase am Bach. Dann läuft er zum Futterhaus und weiter zur Tanne.', marks: [BACH, FUTTERHAUS, TANNE, BRUECKE, KOHL], order: ['bach', 'futterhaus', 'tanne'] },
    { text: 'Die Spur geht von der Tanne zum Fuchsbau. Dort dreht sie schnell um und führt zum Busch.', marks: [TANNE, FUCHSBAU, BUSCH, BACH, KRIPPE], order: ['tanne', 'fuchsbau', 'busch'] }
  ], [
    { text: 'Bevor der Hase zum Kohl läuft, schaut er an der Krippe nach Heu. Zum Schluss ruht er unter der Tanne.', marks: [KRIPPE, KOHL, TANNE, BACH, BRUECKE, BUSCH], order: ['krippe', 'kohl', 'tanne'] },
    { text: 'Der Hase macht einen großen Bogen um den Fuchsbau. Er hoppelt vom Busch zum Bach und dann über die Brücke zur Krippe.', marks: [FUCHSBAU, BUSCH, BACH, BRUECKE, KRIPPE, TANNE], order: ['busch', 'bach', 'bruecke', 'krippe'] },
    { text: 'Am Abend kommt der Hase aus dem Busch. Er läuft nicht zum Garten, sondern gleich zur Krippe. Danach kehrt er zurück in seinen Busch.', marks: [BUSCH, GARTEN, KRIPPE, TANNE, BACH], order: ['busch', 'krippe', 'busch'] },
    { text: 'Zuerst schaut der Hase vorsichtig hinter der Tanne hervor. Dann springt er mit großen Sätzen zum Kohl. Als er etwas rascheln hört, flieht er bis zur Brücke.', marks: [TANNE, KOHL, BRUECKE, FUCHSBAU, BUSCH, BACH], order: ['tanne', 'kohl', 'bruecke'] },
    { text: 'Lies die Spur von hinten: Jetzt sitzt der Hase am Bach. Davor war er am Futterhaus, und ganz am Anfang war er an der Tanne.', marks: [TANNE, FUTTERHAUS, BACH, KOHL, KRIPPE], order: ['tanne', 'futterhaus', 'bach'] }
  ]);
  put('raetsel', 'wk_wi08b', [
    { lines: ['Ich habe lange Ohren.', 'Mein Fell ist im Winter weiß.', 'Ich hoppele.'], opts: [T('Hase', '🐇'), T('Fuchs', '🦊'), T('Reh', '🦌')], ok: 0 },
    { lines: ['Ich bin klein und rot.', 'Ich hänge am Busch.', 'Die Vögel fressen mich.'], opts: [T('Möhre', '🥕'), T('Beere', '🍒'), T('Schnee', '❄️')], ok: 1 },
    { lines: ['Ich bin weiß und kalt.', 'Ich liege auf dem Weg.', 'Tiere laufen über mich.'], opts: [T('Sonne', '☀️'), T('Wolke', '☁️'), T('Schnee', '❄️')], ok: 2 },
    { lines: ['Mein Schwanz ist dick und buschig.', 'Ich klettere auf Bäume.', 'Ich mag Nüsse.'], opts: [T('Ente', '🦆'), T('Eichhörnchen', '🐿️'), T('Hase', '🐇')], ok: 1 },
    { lines: ['Ich habe vier Pfoten.', 'Ich belle.', 'Ich tobe gern im Schnee.'], opts: [T('Katze', '🐈'), T('Hase', '🐇'), T('Hund', '🐕')], ok: 2 }
  ], [
    { lines: ['Ich bin schlau und rot.', 'Mein Schwanz ist buschig.', 'Ich wohne in einem Bau unter der Erde.'], opts: [T('Eichhörnchen', '🐿️'), T('Fuchs', '🦊'), T('Dachs', '🦡')], ok: 1 },
    { lines: ['Meine Spur sieht aus wie kleine Gabeln.', 'Ich habe zwei Beine und Federn.', 'Ich picke Körner.'], opts: [T('Vogel', '🐦'), T('Hase', '🐇'), T('Reh', '🦌')], ok: 0 },
    { lines: ['Ich trage ein Geweih auf dem Kopf.', 'Im Winter werfe ich es ab.', 'Im Frühling wächst mir ein neues.'], opts: [T('Hase', '🐇'), T('Fuchs', '🦊'), T('Hirsch', '🦌')], ok: 2 },
    { lines: ['Ich habe viele Stacheln.', 'Im Winter schlafe ich unter dem Laub.', 'Darum siehst du keine Spur von mir im Schnee.'], opts: [T('Fuchs', '🦊'), T('Igel', '🦔'), T('Maus', '🐭')], ok: 1 },
    { lines: ['Ich bin ein kleiner Vogel mit roter Brust.', 'Ich bleibe auch im Winter hier.', 'Ich hüpfe gern am Boden herum.'], opts: [T('Rotkehlchen', '🐦'), T('Ente', '🦆'), T('Eule', '🦉')], ok: 0 }
  ], [
    { lines: ['Wenn ich laufe, setze ich meine Hinterbeine vor die Vorderbeine.', 'Darum sieht meine Spur so aus: zwei lange Abdrücke vorn, zwei kleine dahinter.', 'Im Winter ist mein Fell weiß wie der Schnee.'], opts: [T('Schneehase', '🐇'), T('Fuchs', '🦊'), T('Reh', '🦌')], ok: 0 },
    { lines: ['Meine Spur ist eine schnurgerade Linie, Pfote vor Pfote.', 'Ich schleiche lautlos durch den Wald.', 'Am Tag schlafe ich oft in meinem Bau.'], opts: [T('Hase', '🐇'), T('Eichhörnchen', '🐿️'), T('Fuchs', '🦊')], ok: 2 },
    { lines: ['Im Herbst vergrabe ich viele Nüsse im Boden.', 'Im Winter suche ich sie wieder, aber ich finde nicht alle.', 'Aus den vergessenen Nüssen wachsen neue Bäume.'], opts: [T('Maus', '🐭'), T('Eichhörnchen', '🐿️'), T('Amsel', '🐦')], ok: 1 },
    { lines: ['Ich bin aus Holz und stehe im Wald.', 'Der Förster füllt mich mit Heu.', 'Rehe und Hirsche fressen bei mir, wenn der Schnee hoch liegt.'], opts: [T('Futterhaus', '🏠'), T('Schlitten', '🛷'), T('Futterkrippe', '🌾')], ok: 2 },
    { lines: ['Mein Gefieder ist schwarz, nur mein Schnabel ist gelb.', 'Am Abend singe ich vom Dach.', 'Im Winter picke ich gern Äpfel und Rosinen.'], opts: [T('Meise', '🐦'), T('Amsel', '🐦'), T('Rotkehlchen', '🐦')], ok: 1 }
  ]);

  /* ---- Der Fuchsbau: Reime und Antworten im Text ---- */
  put('reim', 'wk_wi08c', [
    { words: ['Bau', 'Frau', 'Fuchs', 'blau'], odd: 2, rime: 'au' },
    { words: ['Koch', 'Loch', 'Hund', 'noch'], odd: 2, rime: 'och' },
    { words: ['Pfote', 'Spur', 'Uhr', 'nur'], odd: 0, rime: 'ur' },
    { words: ['Nase', 'Hase', 'Vase', 'Wald'], odd: 3, rime: 'ase' },
    { words: ['Schwanz', 'Maus', 'Tanz', 'Kranz'], odd: 1, rime: 'anz' }
  ], [
    { words: ['schlau', 'grau', 'klug', 'Bau'], odd: 2, rime: 'au' },
    { words: ['springen', 'schleichen', 'weichen', 'reichen'], odd: 0, rime: 'eichen' },
    { words: ['Pfote', 'Bote', 'Spur', 'Note'], odd: 2, rime: 'ote' },
    { words: ['Röhre', 'Möhre', 'Höhle', 'Föhre'], odd: 2, rime: 'öhre' },
    { words: ['Fell', 'hell', 'schnell', 'Feld'], odd: 3, rime: 'ell' }
  ], [
    { words: ['Fuchsbau', 'Abendstern', 'Himmelblau', 'Morgentau'], odd: 1, rime: 'au' },
    { words: ['Pfotenspur', 'Kuckucksuhr', 'Waldesrand', 'Wiesenflur'], odd: 2, rime: 'ur' },
    { words: ['Felsenloch', 'Fuchsgesicht', 'Mauseloch', 'Suppenkoch'], odd: 1, rime: 'och' },
    { words: ['verstecken', 'entdecken', 'verschwinden', 'erschrecken'], odd: 2, rime: 'ecken' },
    { words: ['Schneegestöber', 'Felsenwand', 'Waldesrand', 'Ackerland'], odd: 0, rime: 'and' }
  ]);
  put('wfrage', 'wk_wi08c', [
    { text: 'Der Fuchs ist rot. Er wohnt im Bau.', q: 'Wo wohnt der Fuchs?', a: ['Bau'] },
    { text: 'Der Fuchs hat einen langen Schwanz. Der Schwanz ist buschig.', q: 'Was ist buschig?', a: ['Schwanz'] },
    { text: 'Im Schnee ist eine Spur. Sie ist vom Fuchs.', q: 'Was ist im Schnee?', a: ['Spur'] },
    { text: 'Der Fuchs hat Hunger. Er sucht eine Maus.', q: 'Was sucht der Fuchs?', a: ['Maus'] },
    { text: 'Am Tag schläft der Fuchs. In der Nacht ist er wach.', q: 'Wann ist der Fuchs wach?', a: ['Nacht'] }
  ], [
    { text: 'Unter dem Felsen ist ein dunkles Loch. Dort hat der Fuchs seinen Bau gegraben.', q: 'Wo ist das dunkle Loch?', a: ['Felsen'] },
    { text: 'Der Fuchs hört eine Maus unter dem Schnee. Er springt hoch und taucht mit der Nase in den Schnee.', q: 'Was hört der Fuchs?', a: ['Maus'] },
    { text: 'Im Winter hat der Fuchs ein dickes Fell. Beim Schlafen legt er seinen Schwanz um die Nase.', q: 'Was legt der Fuchs um die Nase?', a: ['Schwanz'] },
    { text: 'Die Spur des Fuchses ist schnurgerade. Er setzt eine Pfote genau vor die andere.', q: 'Wie ist die Spur des Fuchses?', a: ['schnurgerade'] },
    { text: 'Im Januar rufen die Füchse nachts im Wald. Es klingt wie ein heiseres Bellen.', q: 'Wann rufen die Füchse?', a: ['nachts', 'Januar'] }
  ], [
    { text: 'Der Fuchsbau hat mehrere Eingänge. Wenn Gefahr droht, kann der Fuchs durch einen anderen Gang entwischen. Manchmal wohnt im selben Bau auch ein Dachs.', q: 'Wer wohnt manchmal im selben Bau?', a: ['Dachs'] },
    { text: 'Das Kind findet am Felsen ein Büschel roter Haare. Der Großvater sieht es sich genau an. Er sagt: Das sind Haare vom Fuchs. Er hat sich hier am Stein gerieben.', q: 'Woran hat sich der Fuchs gerieben?', a: ['Stein'] },
    { text: 'Füchse fressen nicht nur Mäuse. Im Winter suchen sie auch nach Beeren, Käfern und alten Äpfeln. Manchmal schleichen sie sogar bis an die Gärten im Dorf.', q: 'Bis wohin schleichen die Füchse manchmal?', a: ['Gärten'] },
    { text: 'Am frühen Morgen ist der Schnee ganz glatt. Nur eine einzige Spur führt vom Felsen zum Bach. Dort hat der Fuchs getrunken und ist dann zurückgekehrt.', q: 'Wo hat der Fuchs getrunken?', a: ['Bach'] },
    { text: 'Der junge Fuchs wurde im Frühling geboren. Jetzt im Winter ist er schon groß und sucht sein Futter allein. Seine Mutter wohnt in einem Bau gleich nebenan.', q: 'Wann wurde der junge Fuchs geboren?', a: ['Frühling'] }
  ]);

  /* ---- Die Futterkrippe: Satzpuzzle und Stimmt das? ---- */
  put('puzzle', 'wk_wi08d', [
    { s: 'Das Reh frisst Heu.', chunks: ['Das', 'Reh', 'frisst', 'Heu.'] },
    { s: 'Der Hase ist weiß.', chunks: ['Der', 'Hase', 'ist', 'weiß.'] },
    { s: 'Der Hirsch hat ein Geweih.', chunks: ['Der', 'Hirsch', 'hat', 'ein', 'Geweih.'] },
    { s: 'Die Krippe hat ein Dach.', chunks: ['Die', 'Krippe', 'hat', 'ein', 'Dach.'] },
    { s: 'Im Wald ist es still.', chunks: ['Im', 'Wald', 'ist', 'es', 'still.'] }
  ], [
    { s: 'Der Förster bringt frisches Heu.', chunks: ['Der Förster', 'bringt', 'frisches Heu.'] },
    { s: 'Am Morgen kommen die Rehe zur Krippe.', chunks: ['Am Morgen', 'kommen', 'die Rehe', 'zur Krippe.'] },
    { s: 'Der Hase knabbert an einer Möhre.', chunks: ['Der Hase', 'knabbert', 'an einer Möhre.'] },
    { s: 'Auf dem Dach liegt viel Schnee.', chunks: ['Auf dem Dach', 'liegt', 'viel Schnee.'] },
    { s: 'Der Hirsch hebt langsam den Kopf.', chunks: ['Der Hirsch', 'hebt', 'langsam', 'den Kopf.'] }
  ], [
    { s: 'Wenn der Schnee hoch liegt, füllt der Förster die Krippe.', chunks: ['Wenn der Schnee', 'hoch liegt,', 'füllt der Förster', 'die Krippe.'] },
    { s: 'Das Reh und der Hirsch fressen friedlich nebeneinander.', chunks: ['Das Reh', 'und der Hirsch', 'fressen', 'friedlich nebeneinander.'] },
    { s: 'Im Winter wirft der Hirsch sein Geweih ab.', chunks: ['Im Winter', 'wirft', 'der Hirsch', 'sein Geweih ab.'] },
    { s: 'Der kleine Schneehase hockt zwischen den Hufen.', chunks: ['Der kleine Schneehase', 'hockt', 'zwischen', 'den Hufen.'] },
    { s: 'Leise gehen wir zurück, damit die Tiere ruhig fressen können.', chunks: ['Leise', 'gehen wir zurück,', 'damit die Tiere', 'ruhig fressen können.'] }
  ]);
  put('rf', 'wk_wi08d', [
    { s: 'Ein Reh hat vier Beine.', r: true },
    { s: 'Der Hase frisst Heu.', r: true },
    { s: 'Der Hirsch kann fliegen.', r: false, why: 'Ein Hirsch hat keine Flügel. Er läuft.' },
    { s: 'Schnee ist warm.', r: false, why: 'Schnee ist kalt.' },
    { s: 'Die Krippe ist aus Holz.', r: true }
  ], [
    { s: 'Rehe fressen im Winter Heu aus der Krippe.', r: true },
    { s: 'Der Hirsch trägt ein Geweih auf dem Kopf.', r: true },
    { s: 'Der Schneehase hat im Winter ein braunes Fell.', r: false, why: 'Im Winter ist das Fell des Schneehasen weiß.' },
    { s: 'Im Schnee kann man die Spuren der Tiere sehen.', r: true },
    { s: 'Der Förster bringt den Rehen Schokolade.', r: false, why: 'Schokolade ist nichts für Rehe. Sie bekommen Heu.' }
  ], [
    { s: 'Rehe und Hirsche sind oft in der Dämmerung unterwegs.', r: true },
    { s: 'Ein Hirsch behält sein Geweih sein ganzes Leben lang.', r: false, why: 'Der Hirsch wirft sein Geweih jedes Jahr ab. Dann wächst ihm ein neues.' },
    { s: 'Wenn wir an der Krippe laut sind, laufen die Tiere davon.', r: true },
    { s: 'Ein Hase kann viel schneller laufen als ein Mensch.', r: true },
    { s: 'Im Winter wachsen im Wald frische Blätter und saftiges Gras.', r: false, why: 'Im Winter liegt Schnee. Darum bringt der Förster Heu.' }
  ]);

  C.story.push(
    { id: 'wk_wi08k1', sheet: 'wk_wi08', title: 'Spuren im Schnee', need: 0,
      text: 'Über Nacht ist frischer Schnee gefallen. Am Morgen ist der Weg voller Spuren, als hätte jemand eine Geschichte hineingeschrieben. „Lies mit mir“, sagt der Großvater zu {name}. „Hier ist der Hase gehoppelt, und dort ist der Fuchs geschlichen, Pfote vor Pfote.“ Die Fuchsspur führt zu einem Felsen mit einem dunklen Loch. Ganz kurz blitzt im Eingang ein rotes Fell auf. Am Busch mit den roten Beeren sitzt der Schneehase und rührt sich nicht. {name} hält den Atem an und geht leise weiter.' },
    { id: 'wk_wi08k2', sheet: 'wk_wi08', title: 'Zusammen durch den Winter', need: 4,
      text: 'Am Nachmittag füllt {name} das Futterhaus mit Körnern und Nüssen. Sofort kommt eine Meise mit gelbem Bauch, dann eine Amsel. Später stapfen alle mit dem Förster zur Futterkrippe im Wald, und er schüttet duftendes Heu in die Raufe. Kaum sind sie ein Stück zurückgegangen, treten ein Reh und ein Hirsch zwischen den Tannen hervor. Ein Schneehase hoppelt dazu und frisst zwischen ihren Hufen. Als es dämmert, zündet {name} die kleine Laterne an. „Der Winter ist lang“, sagt der Förster leise. „Aber zusammen kommen alle gut hindurch.“' }
  );
})(window.L = window.L || {});
