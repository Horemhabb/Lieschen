/* Lieschen – Sommer, Woche 6 (6.–12. Juli): Kornfeld und Mohnblumen.
 * Neu im roten Faden: die Müllerin Gesa an der Windmühle und ihr Esel Grauchen. Marei, Till, {name} und das Sommerglas.
 * Aufgaben-ids: <ort>_<form><stufe><nummer>. Neue Aufgaben einer Stufe nur hinten anhängen.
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

  C.sheets.push({ id: 'wk_so06', name: 'Kornfeld und Mohnblumen', book: 'Sommer', season: 'sommer', week: 6, color: '#c9a44a' });
  C.wochen.wk_so06 = {
    thema: 'Kornfeld und Mohnblumen',
    gruss: 'Das Korn steht hoch und wogt im Wind wie ein goldenes Meer. Am Rand leuchten roter Mohn und blaue Kornblumen. Geh mit uns den Feldweg entlang!',
    vorschau: 'Bald steht das Korn hoch und golden. Dann blüht am Feldrand der rote Mohn.',
    spruch: ['Das Korn wogt golden hin und her,', 'die Ähren werden reif und schwer.', 'Am Feldrand glüht der Mohn so rot,', 'und aus dem Korn wird unser Brot.'],
    fund: { e: '🌾', t: 'Kornähre' },
    szene: 'Sonniger Julitag im Hügelland: vorn ein goldenes Kornfeld mit einem Hasen, dann eine Wiese voller roter Mohnblumen und blauer Kornblumen mit einem Kind, ein Feldweg mit Holzzaun, einem Vogel und einer Frau mit Strohhut, hinten eine Windmühle mit Esel und Kornsack.'
  };

  C.places.push(
    { id: 'wk_so06a', sheet: 'wk_so06', name: 'Das Kornfeld', acc: 'das Kornfeld', to: 'zum Kornfeld', dat: 'dem Kornfeld',
      unlock: 0, color: '#c9a44a', mix: { bild: 3, wortbild: 3 },
      intro: 'Das Korn reicht den Kindern schon bis zur Schulter. Wenn der Wind darüberstreicht, wogt das Feld wie Wasser. Ein Hase sitzt still am Rand. Lies genau und schau genau: Welches Bild passt, und welches Wort ist richtig geschrieben?',
      outdoor: ['Such ein Feld und schau, wie der Wind darüber Wellen macht.', 'Nimm eine Ähre in die Hand, wo es erlaubt ist, und zähl die Körner.', 'Geh nur am Rand eines Feldes entlang und tritt kein Korn nieder.', 'Hör dem Korn im Wind zu. Rauscht es, raschelt es oder flüstert es?'],
      hands: ['Mal ein Kornfeld mit Wachsblöckchen: viele gelbe Striche und oben blauen Himmel.', 'Flicht aus drei Strohhalmen einen kleinen Zopf.', 'Leg aus Körnern, Reis oder Linsen ein Bild auf einen Teller.'],
      bild: 'Ein goldenes Kornfeld mit gewellten Ähren, ein Hase am Rand, rote Mohnblumen dazwischen.' },
    { id: 'wk_so06b', sheet: 'wk_so06', name: 'Die Mohnblumen', acc: 'die Mohnblumen', to: 'zu den Mohnblumen', dat: 'den Mohnblumen',
      unlock: 1, color: '#c0453a', mix: { paare: 2, wortfamilie: 4 },
      intro: 'Mitten im Feld leuchten die Mohnblumen, rot wie kleine Flammen. Dazwischen blühen Kornblumen, so blau wie der Himmel, und ein Schmetterling tanzt von einer zur anderen. Hier gehören Wörter zusammen: als Paare und als Familien.',
      outdoor: ['Such eine Mohnblume und schau in ihre Mitte. Was siehst du dort?', 'Zähl, wie viele Farben auf einer Wiese oder am Feldrand blühen.', 'Lauf einem Schmetterling ein Stück hinterher, ohne ihn zu fangen.', 'Such eine Blume, die schon verblüht ist. Was ist von ihr übrig?'],
      hands: ['Falte aus rotem Seidenpapier eine Mohnblume mit schwarzer Mitte.', 'Mal mit Wasserfarben nass in nass rote und blaue Tupfen ineinander.', 'Such zwei Dinge, die zusammengehören, wie Topf und Deckel, und leg sie nebeneinander.'],
      bild: 'Ein Meer aus roten Mohnblumen und blauen Kornblumen, Kinder mittendrin, ein Schmetterling darüber.' },
    { id: 'wk_so06c', sheet: 'wk_so06', name: 'Der Feldweg', acc: 'den Feldweg', to: 'zum Feldweg', dat: 'dem Feldweg',
      unlock: 3, color: '#a8905a', mix: { weg: 3, rf: 3 },
      intro: 'Zwischen den Feldern schlängelt sich ein schmaler Weg. Auf dem Holzzaun sitzt ein Vogel, ein Hase hockt im Gras, und eine Frau mit Strohhut grüßt freundlich. Hier liest du Wegbeschreibungen und prüfst: Stimmt das, oder ist es Quatsch?',
      outdoor: ['Geh einen Feldweg oder einen Gartenweg entlang und zähl die Kurven.', 'Setz dich an einen Zaun und schau, wer vorbeikommt: Mensch, Tier oder Käfer.', 'Such am Wegrand drei verschiedene Gräser.', 'Erzähl jemandem einen Weg, den du gut kennst, Schritt für Schritt.'],
      hands: ['Zeichne eine kleine Karte mit einem Weg, einem Feld und einem Baum.', 'Bau aus Zahnstochern und Knete einen kleinen Zaun.', 'Leg mit einem Wollfaden einen kurvigen Weg auf den Tisch.'],
      bild: 'Ein Feldweg mit Holzzaun, ein Vogel auf dem Zaun, ein Hase und eine Frau mit Strohhut, blaue Kornblumen am Rand.' },
    { id: 'wk_so06d', sheet: 'wk_so06', name: 'Die Windmühle', acc: 'die Windmühle', to: 'zur Windmühle', dat: 'der Windmühle',
      unlock: 5, color: '#9a7a5a', mix: { rezept: 3, kompo: 3 },
      intro: 'Auf dem Hügel dreht die Windmühle ihre großen Flügel. Der Esel Grauchen trägt die Kornsäcke hinauf, und die Müllerin Gesa mahlt das Korn zu Mehl. Was backen wir daraus? Lies die Rezepte und setz lange Mühlenwörter zusammen.',
      outdoor: ['Halte ein Blatt oder ein Tuch in den Wind. Woher weht er heute?', 'Such einen Hügel und schau von oben über das Land.', 'Spür Mehl zwischen den Fingern, wenn ihr zu Hause backt.', 'Zähl, wie oft sich ein Windrad dreht, während du bis zehn zählst.'],
      hands: ['Falte aus Papier ein Windrad und befestige es mit einem Erwachsenen an einem Stock.', 'Back mit jemandem kleine Brötchen und form jedes ein bisschen anders.', 'Mal eine Mühle mit vier großen Flügeln.'],
      bild: 'Eine helle Windmühle mit vier Flügeln auf dem Hügel, davor ein grauer Esel, ein Kornsack und reifes Korn.' }
  );

  /* ----- Das Kornfeld: Bild zum Satz und Wortbild ----- */
  add('bild', 'wk_so06a', [
    { s: 'Der Hase sitzt im Feld.', opts: ['🐇🌾', '🐈🌾', '🐇🌊'], ok: 0 },
    { s: 'Der Mohn ist rot.', opts: ['🌼', '🌺', '🍃'], ok: 1 },
    { s: 'Die Sonne scheint aufs Korn.', opts: ['🌧️🌾', '☀️🌊', '☀️🌾'], ok: 2 },
    { s: 'Ein Vogel sitzt am Zaun.', opts: ['🐦', '🐟', '🐌'], ok: 0 },
    { s: 'Das Brot ist frisch.', opts: ['🍎', '🍞', '🧀'], ok: 1 }
  ], [
    { s: 'Die Lerche singt hoch über dem Feld.', opts: ['🐦🌾', '🐟🌾', '🐦🌊'], ok: 0 },
    { s: 'Eine Maus knabbert an einer Ähre.', opts: ['🐭🧀', '🐭🌾', '🐈🌾'], ok: 1 },
    { s: 'Am Himmel ziehen weiße Wolken vorbei.', opts: ['🌙⭐', '☁️☁️', '🌧️⚡'], ok: 1 },
    { s: 'Zwei Kinder laufen auf dem Feldweg.', opts: ['🧒🐕', '🐇🐇', '🧒🧒'], ok: 2 },
    { s: 'Die Biene fliegt von Blüte zu Blüte.', opts: ['🐝🌸', '🦋🌸', '🐝🍯'], ok: 0 }
  ], [
    { s: 'Im Feld ist es still. Nur der Wind rauscht durch die Ähren.', opts: ['🌧️🌾', '🌬️🌾', '🔥🌾'], ok: 1 },
    { s: 'Der Hase hat Angst vor dem Fuchs. Er duckt sich tief ins Korn.', opts: ['🐈🦊', '🐇🐕', '🐇🦊'], ok: 2 },
    { s: 'Nicht die Kuh, sondern das Pferd zieht den Wagen über den Feldweg.', opts: ['🐄🛒', '🐎🛒', '🐎🏠'], ok: 1 },
    { s: 'Am Abend geht die Sonne hinter dem Kornfeld unter. Der Himmel wird rot.', opts: ['🌅🌾', '🌙🌾', '🌧️🌾'], ok: 0 },
    { s: 'Aus dem Korn wird Mehl gemahlen. Aus dem Mehl backt die Müllerin Brot.', opts: ['🍎🍞', '🌾🍞', '🌾🍰'], ok: 1 }
  ]);
  add('wortbild', 'wk_so06a', [
    { w: 'Korn', opts: ['Korn', 'Kron', 'Konr'], e: '🌾' },
    { w: 'Hase', opts: ['Hasse', 'Hase', 'Haes'], e: '🐇' },
    { w: 'Mohn', opts: ['Mon', 'Mohm', 'Mohn'], e: '🌺' },
    { w: 'Brot', opts: ['Brot', 'Prot', 'Bort'], e: '🍞' },
    { w: 'Maus', opts: ['Muas', 'Maus', 'Mauß'], e: '🐭' }
  ], [
    { w: 'Ähre', opts: ['Äre', 'Ähhre', 'Ähre'], e: '🌾' },
    { w: 'Lerche', opts: ['Lerche', 'Lerhce', 'Lärsche'], e: '🐦' },
    { w: 'Weizen', opts: ['Waizen', 'Weizen', 'Weitzen'], e: '🌾' },
    { w: 'Hummel', opts: ['Humel', 'Hummell', 'Hummel'], e: '🐝' },
    { w: 'Sonne', opts: ['Sonne', 'Sone', 'Sonnne'], e: '☀️' }
  ], [
    { w: 'Mohnblume', opts: ['Monblume', 'Mohnblume', 'Mohnbluhme'], e: '🌺' },
    { w: 'Kornblume', opts: ['Kornbluhme', 'Konrblume', 'Kornblume'] },
    { w: 'Feldmaus', opts: ['Feldmaus', 'Feltmaus', 'Feldmauß'], e: '🐭' },
    { w: 'Getreide', opts: ['Getreite', 'Getreide', 'Gedreide'], e: '🌾' },
    { w: 'Schmetterling', opts: ['Schmeterling', 'Schmetterlinck', 'Schmetterling'], e: '🦋' }
  ]);

  /* ----- Die Mohnblumen: Paare und Wortfamilien ----- */
  add('paare', 'wk_so06b', [
    { kind: 'bild', pairs: [['Mohn', '🌺'], ['Hase', '🐇'], ['Brot', '🍞'], ['Sonne', '☀️']] },
    { kind: 'reim', pairs: [['Korn', 'Horn'], ['Feld', 'Geld'], ['Mohn', 'Lohn'], ['Hut', 'gut']] },
    { kind: 'gegenteil', pairs: [['groß', 'klein'], ['hell', 'dunkel'], ['nass', 'trocken'], ['laut', 'leise']] },
    { kind: 'bild', pairs: [['Maus', '🐭'], ['Biene', '🐝'], ['Vogel', '🐦'], ['Käfer', '🐞']] },
    { kind: 'reim', pairs: [['Hase', 'Nase'], ['Maus', 'Haus'], ['Wind', 'Kind'], ['rot', 'Boot']] }
  ], [
    { kind: 'gegenteil', pairs: [['reif', 'unreif'], ['voll', 'leer'], ['früh', 'spät'], ['schwer', 'leicht'], ['oben', 'unten']] },
    { kind: 'reim', pairs: [['Ähre', 'Schere'], ['Halme', 'Palme'], ['Weizen', 'heizen'], ['Garbe', 'Farbe'], ['Felder', 'Wälder']] },
    { kind: 'bild', pairs: [['Schmetterling', '🦋'], ['Sonnenblume', '🌻'], ['Schnecke', '🐌'], ['Pferd', '🐎'], ['Wolke', '☁️']] },
    { kind: 'gegenteil', pairs: [['wach', 'müde'], ['schnell', 'langsam'], ['nah', 'fern'], ['vorn', 'hinten'], ['viel', 'wenig']] }
  ], [
    { kind: 'reim', pairs: [['Sonnenschein', 'Mühlenstein'], ['Ährenkranz', 'Mückentanz'], ['Feldweg', 'Bachsteg'], ['Mohnblume', 'Brotkrume']] },
    { kind: 'gegenteil', pairs: [['säen', 'ernten'], ['Anfang', 'Ende'], ['gemeinsam', 'allein'], ['bergauf', 'bergab'], ['mutig', 'ängstlich']] },
    { kind: 'bild', pairs: [['Kornähre', '🌾'], ['Mohnblume', '🌺'], ['Feldhase', '🐇'], ['Sonnenhut', '👒'], ['Brotlaib', '🍞']] },
    { kind: 'gegenteil', pairs: [['flüstern', 'rufen'], ['anfangen', 'aufhören'], ['vorsichtig', 'leichtsinnig'], ['zusammen', 'getrennt'], ['sonnig', 'bewölkt']] }
  ]);
  add('wortfamilie', 'wk_so06b', [
    { stamm: 'korn', words: ['Korn', 'Körner', 'Kornfeld', 'Kran'], ok: [0, 1, 2], e: '🌾' },
    { stamm: 'feld', words: ['Feld', 'Felder', 'Feldweg', 'Fell'], ok: [0, 1, 2] },
    { stamm: 'blum', words: ['Blume', 'Blumen', 'Mohnblume', 'Blut'], ok: [0, 1, 2], e: '🌺' },
    { stamm: 'brot', words: ['Brot', 'Brote', 'Brotkorb', 'Boot'], ok: [0, 1, 2], e: '🍞' },
    { stamm: 'mohn', words: ['Mohn', 'Mohnblume', 'Mohnkuchen', 'Mond'], ok: [0, 1, 2] }
  ], [
    { stamm: 'mahl', words: ['mahlen', 'gemahlen', 'Mahlstein', 'malen'], ok: [0, 1, 2],
      tip: 'Mahlen tut die Mühle mit dem Korn. Welches Wort hat damit nichts zu tun?' },
    { stamm: 'ernt', words: ['ernten', 'Ernte', 'Erntezeit', 'Ente'], ok: [0, 1, 2], e: '🌾' },
    { stamm: 'wind', words: ['Wind', 'windig', 'Windmühle', 'Windel', 'Wiese'], ok: [0, 1, 2], e: '🌬️' },
    { stamm: 'bunt', words: ['bunt', 'Buntstift', 'kunterbunt', 'Bund'], ok: [0, 1, 2] },
    { stamm: 'sonn', words: ['Sonne', 'sonnig', 'Sonnenblume', 'Sohn'], ok: [0, 1, 2], e: '☀️' }
  ], [
    { stamm: 'korn', words: ['Kornblume', 'Samenkorn', 'körnig', 'Kornspeicher', 'Krone', 'Horn'], ok: [0, 1, 2, 3] },
    { stamm: 'feld', words: ['Feldmaus', 'Kornfeld', 'Feldlerche', 'Spielfeld', 'Felsen', 'Geld'], ok: [0, 1, 2, 3] },
    { stamm: 'brot', words: ['Brotteig', 'Butterbrot', 'Brötchen', 'Abendbrot', 'Brosche', 'Boot'], ok: [0, 1, 2, 3] },
    { stamm: 'dresch', words: ['dreschen', 'Dreschflegel', 'Drescher', 'Drossel', 'Dreieck'], ok: [0, 1, 2],
      tip: 'Beim Dreschen schlägt man die Körner aus den Ähren. Welche Wörter gehören dazu?' }
  ]);

  /* ----- Der Feldweg: Wege und „Stimmt das?“ ----- */
  add('weg', 'wk_so06c', [
    { text: 'Geh zum Baum. Dann geh zum Hasen.',
      marks: [{ id: 'baum', e: '🌳', label: 'Baum' }, { id: 'hase', e: '🐇', label: 'Hase' }, { id: 'feld', e: '🌾', label: 'Feld' }, { id: 'haus', e: '🏠', label: 'Haus' }], order: ['baum', 'hase'] },
    { text: 'Lauf zum Mohn. Dann lauf zum Feld.',
      marks: [{ id: 'feld', e: '🌾', label: 'Feld' }, { id: 'mohn', e: '🌺', label: 'Mohn' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'kuh', e: '🐄', label: 'Kuh' }], order: ['mohn', 'feld'] },
    { text: 'Geh zur Bank. Dann geh zum Haus.',
      marks: [{ id: 'haus', e: '🏠', label: 'Haus' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'bank', e: '🪑', label: 'Bank' }, { id: 'hase', e: '🐇', label: 'Hase' }], order: ['bank', 'haus'] },
    { text: 'Geh zur Kuh. Dann geh zur Mühle.',
      marks: [{ id: 'kuh', e: '🐄', label: 'Kuh' }, { id: 'mohn', e: '🌺', label: 'Mohn' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'feld', e: '🌾', label: 'Feld' }], order: ['kuh', 'muehle'] }
  ], [
    { text: 'Geh erst zum Brunnen, dann am Mohn vorbei und dann zur Mühle.',
      marks: [{ id: 'brunnen', e: '⛲', label: 'Brunnen' }, { id: 'mohn', e: '🌺', label: 'Mohn' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'haus', e: '🏠', label: 'Haus' }], order: ['brunnen', 'mohn', 'muehle'] },
    { text: 'Der Hase hoppelt zuerst zum Kohl, dann zum Feld und dann in den Wald.',
      marks: [{ id: 'wald', e: '🌲', label: 'Wald' }, { id: 'kohl', e: '🥬', label: 'Kohl' }, { id: 'feld', e: '🌾', label: 'Feld' }, { id: 'haus', e: '🏠', label: 'Haus' }, { id: 'bank', e: '🪑', label: 'Bank' }], order: ['kohl', 'feld', 'wald'] },
    { text: 'Die Bäuerin geht von ihrem Haus zur Bank. Dort ruht sie sich aus und geht dann zur Kirche.',
      marks: [{ id: 'kirche', e: '⛪', label: 'Kirche' }, { id: 'haus', e: '🏠', label: 'Haus' }, { id: 'bank', e: '🪑', label: 'Bank' }, { id: 'brunnen', e: '⛲', label: 'Brunnen' }, { id: 'feld', e: '🌾', label: 'Feld' }], order: ['haus', 'bank', 'kirche'] },
    { text: 'Lauf zum Baum am Feldrand. Geh dann zum Brunnen und trink etwas. Danach lauf zum Feld.',
      marks: [{ id: 'baum', e: '🌳', label: 'Baum' }, { id: 'feld', e: '🌾', label: 'Feld' }, { id: 'brunnen', e: '⛲', label: 'Brunnen' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'mohn', e: '🌺', label: 'Mohn' }], order: ['baum', 'brunnen', 'feld'] }
  ], [
    { text: 'Bevor du zur Mühle gehst, pflück am Feldrand ein paar Kornblumen. Bring sie aber zuerst der Bäuerin ins Haus.',
      marks: [{ id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'blumen', e: '🌼', label: 'Kornblumen' }, { id: 'haus', e: '🏠', label: 'Haus' }, { id: 'brunnen', e: '⛲', label: 'Brunnen' }, { id: 'wald', e: '🌲', label: 'Wald' }], order: ['blumen', 'haus', 'muehle'] },
    { text: 'Geh nicht über das Feld, denn dort wächst das Korn. Nimm den Weg am Brunnen vorbei bis zur Linde. Von dort aus gehst du zur Mühle.',
      marks: [{ id: 'feld', e: '🌾', label: 'Feld' }, { id: 'brunnen', e: '⛲', label: 'Brunnen' }, { id: 'linde', e: '🌳', label: 'Linde' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'kirche', e: '⛪', label: 'Kirche' }], order: ['brunnen', 'linde', 'muehle'] },
    { text: 'Der Esel ist ausgebüxt! Er war zuerst beim Kohl, dann trank er am Brunnen. Jetzt steht er bei den Mohnblumen und frisst.',
      marks: [{ id: 'kohl', e: '🥬', label: 'Kohl' }, { id: 'brunnen', e: '⛲', label: 'Brunnen' }, { id: 'mohn', e: '🌺', label: 'Mohnblumen' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'haus', e: '🏠', label: 'Haus' }, { id: 'wald', e: '🌲', label: 'Wald' }], order: ['kohl', 'brunnen', 'mohn'] },
    { text: 'Die Lerche steigt vom Feld auf, kreist über der Kirche und landet auf dem Dach der Mühle. Dann fliegt sie zurück ins Feld.',
      marks: [{ id: 'feld', e: '🌾', label: 'Feld' }, { id: 'kirche', e: '⛪', label: 'Kirche' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'wald', e: '🌲', label: 'Wald' }, { id: 'brunnen', e: '⛲', label: 'Brunnen' }], order: ['feld', 'kirche', 'muehle', 'feld'] }
  ]);
  add('rf', 'wk_so06c', [
    { s: 'Mohn ist rot.', r: true },
    { s: 'Korn wächst auf dem Feld.', r: true },
    { s: 'Ein Hase kann fliegen.', r: false, why: 'Ein Hase hoppelt. Fliegen kann er nicht.' },
    { s: 'Brot ist aus Korn.', r: true },
    { s: 'Die Lerche ist ein Fisch.', r: false, why: 'Die Lerche ist ein Vogel.' }
  ], [
    { s: 'Die Kornblume ist blau wie der Himmel.', r: true },
    { s: 'Wenn das Korn reif ist, wird es golden.', r: true },
    { s: 'Im Juli liegt Schnee auf dem Kornfeld.', r: false, why: 'Im Juli ist Sommer. Dann ist es warm.' },
    { s: 'Aus Mehl backt man Steine.', r: false, why: 'Aus Mehl backt man Brot und Kuchen.' },
    { s: 'Man soll nicht mitten durchs Korn laufen.', r: true }
  ], [
    { s: 'Die Windmühle dreht sich nur, wenn der Wind weht.', r: true },
    { s: 'Mohnblumen halten sich in der Vase viele Wochen lang frisch.', r: false, why: 'Mohnblumen welken in der Vase sehr schnell. Man lässt sie besser auf dem Feld.' },
    { s: 'Die Feldlerche baut ihr Nest auf dem Boden zwischen den Halmen.', r: true },
    { s: 'Ein Hase gräbt tiefe Gänge unter der Erde, genau wie ein Kaninchen.', r: false, why: 'Der Hase ruht in einer flachen Mulde auf dem Feld. Gänge gräbt das Kaninchen.' },
    { s: 'Aus einer einzigen Ähre kann man ein ganzes Brot backen.', r: false, why: 'Für ein Brot braucht man die Körner von sehr vielen Ähren.' }
  ]);

  /* ----- Die Windmühle: Rezepte und zusammengesetzte Wörter ----- */
  add('rezept', 'wk_so06d', [
    { title: 'Butterbrot', text: 'Wir brauchen Brot und Butter.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'fisch', e: '🐟', label: 'Fisch' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'salz', e: '🧂', label: 'Salz' }], need: ['brot', 'butter'] },
    { title: 'Brotteig', text: 'Wir brauchen Mehl, Wasser und Salz.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'kaese', e: '🧀', label: 'Käse' }], need: ['mehl', 'wasser', 'salz'] },
    { title: 'Haferbrei', text: 'Wir brauchen Milch und Hafer.',
      things: [{ id: 'milch', e: '🥛', label: 'Milch' }, { id: 'hafer', e: '🌾', label: 'Hafer' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'ei', e: '🥚', label: 'Ei' }], need: ['milch', 'hafer'] },
    { title: 'Honigbrot', text: 'Wir brauchen Brot und Honig.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'gurke', e: '🥒', label: 'Gurke' }, { id: 'ei', e: '🥚', label: 'Ei' }, { id: 'salz', e: '🧂', label: 'Salz' }], need: ['brot', 'honig'] }
  ], [
    { title: 'Brötchen', text: 'Für die Brötchen nehmen wir Mehl, Milch, ein Ei und etwas Salz.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'ei', e: '🥚', label: 'Ei' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'kirsche', e: '🍒', label: 'Kirschen' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }], need: ['mehl', 'milch', 'ei', 'salz'] },
    { title: 'Pfannkuchen', text: 'Wir rühren Mehl, Eier und Milch zu einem Teig. Gebacken wird in Butter.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'ei', e: '🥚', label: 'Eier' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'gurke', e: '🥒', label: 'Gurke' }], need: ['mehl', 'ei', 'milch', 'butter'] },
    { title: 'Grießbrei mit Kirschen', text: 'In den Topf kommen Milch, Grieß und Zucker. Obendrauf legen wir Kirschen.',
      things: [{ id: 'milch', e: '🥛', label: 'Milch' }, { id: 'griess', e: '🥣', label: 'Grieß' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'kirsche', e: '🍒', label: 'Kirschen' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'kaese', e: '🧀', label: 'Käse' }], need: ['milch', 'griess', 'zucker', 'kirsche'] },
    { title: 'Schnittlauchbrot', text: 'Wir streichen Quark auf das Brot. Dann streuen wir Schnittlauch darüber.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'quark', e: '🥣', label: 'Quark' }, { id: 'schnittlauch', e: '🌿', label: 'Schnittlauch' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'kirsche', e: '🍒', label: 'Kirschen' }], need: ['brot', 'quark', 'schnittlauch'] }
  ], [
    { title: 'Gesas Bauernbrot', text: 'Gesa mischt Roggenmehl mit warmem Wasser und Salz. Dazu kommt ein Löffel Sauerteig vom letzten Backen. Zucker braucht ein Bauernbrot nicht.',
      things: [{ id: 'mehl', e: '🌾', label: 'Roggenmehl' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'sauerteig', e: '🥣', label: 'Sauerteig' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'milch', e: '🥛', label: 'Milch' }], need: ['mehl', 'wasser', 'salz', 'sauerteig'] },
    { title: 'Kirschkuchen', text: 'Für den Rührteig nehmen wir Butter, Zucker, Eier und Mehl. Auf den Teig legen wir Kirschen, keine Äpfel.',
      things: [{ id: 'butter', e: '🧈', label: 'Butter' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'ei', e: '🥚', label: 'Eier' }, { id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'kirsche', e: '🍒', label: 'Kirschen' }, { id: 'apfel', e: '🍎', label: 'Äpfel' }], need: ['butter', 'zucker', 'ei', 'mehl', 'kirsche'] },
    { title: 'Mohnschnecken', text: 'Den Teig kneten wir aus Mehl, Milch und Butter. Dann rollen wir eine Füllung aus Mohn und Honig hinein.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'mohn', e: '⚫', label: 'Mohn' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }], need: ['mehl', 'milch', 'butter', 'mohn', 'honig'] },
    { title: 'Abendessen für Grauchen', text: 'Nach der Arbeit bekommt der Esel Grauchen eine Möhre, einen Apfel und frisches Heu. Brot bekommt er heute nicht.',
      things: [{ id: 'moehre', e: '🥕', label: 'Möhre' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'heu', e: '🌾', label: 'Heu' }, { id: 'brot', e: '🍞', label: 'Brot' }, { id: 'kaese', e: '🧀', label: 'Käse' }], need: ['moehre', 'apfel', 'heu'] }
  ]);
  add('kompo', 'wk_so06d', [
    { parts: ['Korn', 'feld'], w: 'Korn|feld', e: '🌾' },
    { parts: ['Wind', 'rad'], w: 'Wind|rad' },
    { parts: ['Mehl', 'sack'], w: 'Mehl|sack' },
    { parts: ['Brot', 'korb'], w: 'Brot|korb', e: '🧺' },
    { parts: ['Feld', 'maus'], w: 'Feld|maus', e: '🐭' }
  ], [
    { parts: ['Wind', 'mühle'], w: 'Wind|müh|le' },
    { parts: ['Mühl', 'stein'], w: 'Mühl|stein' },
    { parts: ['Mohn', 'blume'], w: 'Mohn|blu|me', e: '🌺' },
    { parts: ['Korn', 'blume'], w: 'Korn|blu|me' },
    { parts: ['Sonnen', 'hut'], w: 'Son|nen|hut', e: '👒' }
  ], [
    { parts: ['Mühlen', 'flügel'], w: 'Müh|len|flü|gel', decoy: ['Hügel'] },
    { parts: ['Roggen', 'brot'], w: 'Rog|gen|brot', e: '🍞', decoy: ['Boot'] },
    { parts: ['Mohn', 'kuchen'], w: 'Mohn|ku|chen', decoy: ['Küchen'] },
    { parts: ['Feld', 'lerchen', 'nest'], w: 'Feld|ler|chen|nest', decoy: ['Lärchen'] },
    { parts: ['Korn', 'speicher'], w: 'Korn|spei|cher', decoy: ['Speiche'] }
  ]);

  C.story.push(
    { id: 'wk_so06k1', sheet: 'wk_so06', title: 'Der Weg durchs Korn', need: 0,
      text: 'Auf dem Feldweg ist es heiß, und die Luft flimmert über dem Korn. Marei, Till und {name} gehen hintereinander, damit sie keinen Halm knicken. Am Feldrand leuchten Mohnblumen, rot wie kleine Laternen. Till pflückt eine für Bäuerin Hanne. Doch schon nach ein paar Schritten lässt die Blüte den Kopf hängen. „Mohn bleibt lieber auf dem Feld“, sagt Marei leise. Also lassen sie die anderen stehen und schauen sie nur an. Da winkt jemand vom Hügel herunter, wo sich die Flügel der Windmühle drehen.' },
    { id: 'wk_so06k2', sheet: 'wk_so06', title: 'Grauchen und die Ähren', need: 4,
      text: 'Die Müllerin heißt Gesa, und ihr Esel heißt Grauchen. Er trägt die schweren Kornsäcke den Hügel hinauf, Schritt für Schritt. Oben knarren die Flügel der Mühle im Wind. Drinnen ist alles weiß von Mehl, sogar die Spinnweben. Gesa lässt die Kinder eine Handvoll Körner in den Trichter schütten. Unten rieselt feines Mehl heraus, weich wie Puder. Zum Abschied schenkt sie jedem Kind eine goldene Ähre. Die schönste kommt ins Sommerglas, gleich neben die Muschel vom Bach.' }
  );
})(window.L = window.L || {});
