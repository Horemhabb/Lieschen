/* Lieschen – Wochenkreis Winter, Woche 1 (1.–7.12.): Advent beginnt – Barbarazweige und Nikolaus.
 * Orte (Bilder: tools/blender/orte_vorschlag.md): a Der Adventskranz, b Die Barbarazweige, c Der Nikolaus,
 * d Die Stiefel vor der Tür. Roter Faden: Am Nikolausmorgen findet {name} im Stiefel eine kleine Laterne
 * und soll ihr Licht den ganzen Winter lang hüten.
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
  function M(id, e, label) { return { id: id, e: e, label: label }; }

  C.sheets.push({ id: 'wk_wi01', name: 'Barbarazweig und Nikolaus', book: 'Winter', season: 'winter', week: 1, color: '#8a5a4a' });
  C.wochen.wk_wi01 = {
    thema: 'Advent beginnt: Barbarazweige und Nikolaus',
    gruss: 'Der Advent hat begonnen. Am Kranz brennt die erste Kerze, und bald stellt jeder seine Stiefel vor die Tür.',
    vorschau: 'Bald beginnt der Advent. Dann brennt am Kranz die erste Kerze.',
    spruch: ['Ein Licht im Kranz, so klein und still,', 'ein Zweig, der bald erblühen will,', 'ein Stiefel vor der Tür bereit:', 'nun ist sie da, die Wartezeit.'],
    fund: { e: '🌿', t: 'Barbarazweig' },
    szene: 'Adventsabend im Schnee: vorn der Adventskranz auf grünem Moos mit zwei Kindern und einem Rotkehlchen, dahinter der Tisch mit den Barbarazweigen in der Vase und zwei Kerzen, in der Mitte der Nikolaus im roten Mantel mit Stab, Esel, Laterne, Sack und Apfelkorb, oben das verschneite Haus mit drei Stiefeln, Äpfeln, Nüssen und einer Kerze vor der Tür. Abendhimmel mit Mondsichel und Sternen.'
  };

  C.places.push(
    { id: 'wk_wi01a', sheet: 'wk_wi01', name: 'Der Adventskranz', acc: 'den Adventskranz', to: 'zum Adventskranz', dat: 'dem Adventskranz',
      unlock: 0, color: '#6f8a5c', mix: { raetsel: 3, wortfamilie: 3 },
      intro: 'Auf dem Moos liegt ein Kranz aus Tannenzweigen. Kerzen stecken darin, und eine brennt schon. Zwei Kinder und ein Rotkehlchen schauen in das kleine Licht.',
      outdoor: [
        'Such draußen Zweige, die auch im Winter grün bleiben. Wie viele verschiedene findest du?',
        'Geh am Abend hinaus und schau: In welchen Fenstern brennt schon ein Licht?',
        'Leg draußen aus Zapfen, Steinen oder Zweigen einen großen Kreis.',
        'Riech an einem Tannenzweig. Wonach duftet er?'
      ],
      hands: [
        'Leg aus grünen Zweigen, Wolle oder Papierstreifen einen Kranz auf den Tisch.',
        'Roll aus Bienenwachs vier kleine Kerzen für deinen Kranz.',
        'Zünde mit einem Erwachsenen die erste Kerze an und sprecht zusammen den Wochenspruch.'
      ],
      bild: 'Ein Adventskranz aus Tannengrün mit Kerzen, die mittlere brennt, auf einem grünen Moosfleck; daneben zwei Kinder aus Holz und ein Rotkehlchen.' },
    { id: 'wk_wi01b', sheet: 'wk_wi01', name: 'Die Barbarazweige', acc: 'die Barbarazweige', to: 'zu den Barbarazweigen', dat: 'den Barbarazweigen',
      unlock: 1, color: '#b07a8c', mix: { folge: 3, wortbild: 4 },
      intro: 'Auf einem kleinen Tisch steht eine Vase mit kahlen Zweigen. Sie wurden am Barbaratag vom Kirschbaum geschnitten. Wenn man sie gut pflegt, blühen sie zu Weihnachten.',
      outdoor: [
        'Schneide mit einem Erwachsenen am Barbaratag einen Zweig vom Kirschbaum oder von der Forsythie.',
        'Such an einem kahlen Baum die Knospen. Sind sie dick oder dünn?',
        'Fühl die Rinde von zwei verschiedenen Bäumen. Welche ist glatter?',
        'Schau dir einen Strauch genau an und zähl, wie viele Knospen an einem Zweig sitzen.'
      ],
      hands: [
        'Stell deinen Zweig in eine Vase mit lauwarmem Wasser an einen hellen Platz.',
        'Mal einen kahlen Zweig und dazu die Blüten, die bald kommen sollen.',
        'Gib deinem Barbarazweig alle paar Tage frisches Wasser und schau, was sich verändert.'
      ],
      bild: 'Ein kleiner Tisch mit rotem Tuch, darauf eine Vase mit Kirschzweigen voller weißer Knospen, daneben zwei brennende Kerzen und eine kleine Holzfigur mit weißer Mütze.' },
    { id: 'wk_wi01c', sheet: 'wk_wi01', name: 'Der Nikolaus', acc: 'den Nikolaus', to: 'zum Nikolaus', dat: 'dem Nikolaus',
      unlock: 3, color: '#b0473c', mix: { brief: 2, dialog: 4 },
      intro: 'Durch den Schnee kommt der Nikolaus in seinem roten Mantel. Er stützt sich auf einen langen Stab. Sein Esel trägt den Sack, und eine Laterne leuchtet ihnen den Weg.',
      outdoor: [
        'Stell am Abend vor dem Nikolaustag deine geputzten Stiefel vor die Tür.',
        'Geh in der Dämmerung hinaus und horch: Klingt irgendwo ein Glöckchen?',
        'Such Spuren im Schnee oder im Matsch. Sind es Spuren von Menschen oder von Tieren?',
        'Bring einem Nachbarn einen Apfel oder ein paar Nüsse, so wie der Nikolaus.'
      ],
      hands: [
        'Putz deine Stiefel blank, bis sie glänzen.',
        'Mal einen Nikolaus mit rotem Mantel, langem Stab und seinem Esel.',
        'Pack ein kleines Säckchen mit Nüssen und Äpfeln für jemanden, den du gern hast.'
      ],
      bild: 'Der Nikolaus im roten Mantel mit Stab, neben ihm ein Esel aus Holz, eine Laterne, ein Sack und ein Korb mit Äpfeln und Nüssen.' },
    { id: 'wk_wi01d', sheet: 'wk_wi01', name: 'Die Stiefel vor der Tür', acc: 'die Stiefel vor der Tür', to: 'zu den Stiefeln vor der Tür', dat: 'den Stiefeln vor der Tür',
      unlock: 5, color: '#8c6a4f', mix: { tu: 3, weg: 3 },
      intro: 'Vor dem verschneiten Haus stehen drei kleine Stiefel in einer Reihe: ein roter, ein blauer und ein gelber. Daneben liegen Äpfel und Nüsse. Eine Kerze hat in der Nacht Wache gehalten.',
      outdoor: [
        'Stapf in Stiefeln durch Schnee oder Matsch und schau dir deine Spuren an.',
        'Such draußen drei Dinge, die so klein sind, dass sie in einen Stiefel passen.',
        'Geh einmal ganz leise um das Haus herum, als wärst du der Nikolaus.',
        'Stell mit einem Erwachsenen ein Licht vor die Haustür, damit Besucher den Weg finden.'
      ],
      hands: [
        'Stell alle Stiefel und Schuhe im Haus der Größe nach in eine Reihe.',
        'Knack mit einem Erwachsenen ein paar Nüsse und teilt sie gerecht.',
        'Leg in jeden Schuh der Familie einen kleinen Gruß aus Papier.'
      ],
      bild: 'Ein verschneites Haus mit warm leuchtendem Fenster, davor drei Stiefel in Rot, Blau und Gelb, Äpfel, Nüsse und eine brennende Kerze.' }
  );

  /* ---- Der Adventskranz: Rätsel und Wortfamilien ---- */
  put('raetsel', 'wk_wi01a', [
    { lines: ['Ich bin rund und grün.', 'Ich habe vier Kerzen.', 'Im Advent liege ich auf dem Tisch.'], opts: [T('Kranz', '🌲'), T('Ball', '⚽'), T('Teller', '🍽️')], ok: 0 },
    { lines: ['Ich bin aus Wachs.', 'Oben habe ich einen Docht.', 'Wenn ich brenne, werde ich klein.'], opts: [T('Apfel', '🍎'), T('Kerze', '🕯️'), T('Stern', '⭐')], ok: 1 },
    { lines: ['Ich bin klein und braun.', 'Meine Schale ist hart.', 'Man muss mich knacken.'], opts: [T('Apfel', '🍎'), T('Pilz', '🍄'), T('Nuss', '🌰')], ok: 2 },
    { lines: ['Ich bin ein kleiner Vogel.', 'Meine Brust ist rot.', 'Ich singe auch im Winter.'], opts: [T('Rotkehlchen', '🐦'), T('Ente', '🦆'), T('Eule', '🦉')], ok: 0 },
    { lines: ['Ich bin grün und spitz.', 'Ich wachse an der Tanne.', 'Ich piekse ein bisschen.'], opts: [T('Blatt', '🍃'), T('Tannennadel', '🌲'), T('Moos', '🌿')], ok: 1 }
  ], [
    { lines: ['Jeden Sonntag im Advent wird eine von uns angezündet.', 'Erst brennt eine, dann zwei.', 'Am Ende brennen wir alle vier.'], opts: [T('Laternen', '🏮'), T('Sterne', '⭐'), T('Adventskerzen', '🕯️')], ok: 2 },
    { lines: ['Man hat mich aus grünen Zweigen gebunden.', 'In meiner Mitte ist ein Loch.', 'Im Advent trage ich die Kerzen.'], opts: [T('Korb', '🧺'), T('Kranz', '🌲'), T('Besen', '🧹')], ok: 1 },
    { lines: ['Ich hänge an der Tanne.', 'Ich bin braun und habe viele Schuppen.', 'In mir stecken kleine Samen.'], opts: [T('Tannenzapfen', '🌲'), T('Haselnuss', '🌰'), T('Apfel', '🍎')], ok: 0 },
    { lines: ['Ich bin warm und gelb.', 'Ich tanze oben auf der Kerze.', 'Wenn man pustet, bin ich fort.'], opts: [T('Wachs', '🕯️'), T('Wind', '🌬️'), T('Flamme', '🔥')], ok: 2 },
    { lines: ['Ich zähle die Tage bis Weihnachten.', 'Jeden Morgen öffnet man eine Tür an mir.', 'Hinter jeder Tür wartet ein Bild.'], opts: [T('Adventskalender', '📅'), T('Schrank', '🚪'), T('Briefkasten', '📫')], ok: 0 }
  ], [
    { lines: ['Ich bin aus vielen grünen Zweigen gebunden und habe weder Anfang noch Ende.', 'In der dunklen Zeit liege ich auf dem Tisch.', 'Woche für Woche wird es an mir heller.'], opts: [T('Blumenstrauß', '💐'), T('Adventskranz', '🌲'), T('Weidenkorb', '🧺')], ok: 1 },
    { lines: ['Ich bin ein Vogel, der im Winter nicht fortfliegt.', 'Wenn jemand im Garten gräbt, hüpfe ich ganz nah heran.', 'Meine Kehle leuchtet orangerot.'], opts: [T('Amsel', '🐦'), T('Storch', '🐦'), T('Rotkehlchen', '🐦')], ok: 2 },
    { lines: ['Ich werde aus dem Wachs der Bienen gemacht.', 'Wenn ich brenne, duftet die Stube ein wenig nach Honig.', 'Im Advent stehe ich auf dem Kranz.'], opts: [T('Bienenwachskerze', '🕯️'), T('Honigglas', '🍯'), T('Bienenkorb', '🐝')], ok: 0 },
    { lines: ['Ich bin vier Wochen lang und eine Zeit des Wartens.', 'In mir werden die Tage immer kürzer.', 'An meinem Ende steht das Weihnachtsfest.'], opts: [T('Sommerferien', '☀️'), T('Advent', '🕯️'), T('Fasching', '🎭')], ok: 1 },
    { lines: ['Ich wachse auf dem Waldboden und bin weich wie ein Kissen.', 'Auch im Winter bleibe ich grün.', 'Unter den Adventskranz legt man mich gern.'], opts: [T('Laub', '🍂'), T('Schnee', '❄️'), T('Moos', '🌿')], ok: 2 }
  ]);
  put('wortfamilie', 'wk_wi01a', [
    { stamm: 'licht', words: ['Licht', 'Lichter', 'Kerzenlicht', 'dicht'], ok: [0, 1, 2], e: '🕯️' },
    { stamm: 'kranz', words: ['Kranz', 'Kran', 'Kränze', 'Adventskranz'], ok: [0, 2, 3], e: '🌲' },
    { stamm: 'stern', words: ['Stirn', 'Stern', 'Sterne', 'Strohstern'], ok: [1, 2, 3], e: '⭐' },
    { stamm: 'tanne', words: ['Tanne', 'Tannen', 'Kanne', 'Tannenzweig'], ok: [0, 1, 3], e: '🌲' }
  ], [
    { stamm: 'brenn', words: ['brennen', 'Brunnen', 'brennt', 'Brennholz', 'Brett'], ok: [0, 2, 3], e: '🔥' },
    { stamm: 'wart', words: ['warten', 'Wartezeit', 'wärmen', 'erwarten'], ok: [0, 1, 3], e: '⏳' },
    { stamm: 'kerz', words: ['Kirsche', 'Kerze', 'Kerzen', 'Kerzenschein'], ok: [1, 2, 3], e: '🕯️' },
    { stamm: 'sing', words: ['singen', 'Singvogel', 'sinken', 'vorsingen'], ok: [0, 1, 3], e: '🎵' }
  ], [
    { stamm: 'grün', words: ['grün', 'Grund', 'Tannengrün', 'grünlich', 'grüßen'], ok: [0, 2, 3], e: '🌿' },
    { stamm: 'zünd', words: ['anzünden', 'Zunge', 'Zündholz', 'zündet', 'zehn'], ok: [0, 2, 3], e: '🔥' },
    { stamm: 'leucht', words: ['leuchten', 'Leute', 'Leuchtturm', 'leicht', 'beleuchtet', 'leuchtet'], ok: [0, 2, 4, 5], e: '💡' },
    { stamm: 'feier', words: ['Feuer', 'feiern', 'Feiertag', 'Feder', 'feierlich', 'Adventsfeier'], ok: [1, 2, 4, 5], e: '🎉' },
    { stamm: 'woche', words: ['Woche', 'Wolke', 'Wochenende', 'wöchentlich', 'Adventswoche'], ok: [0, 2, 3, 4], e: '📅' }
  ]);

  /* ---- Die Barbarazweige: Reihenfolge und Wortbilder ---- */
  put('folge', 'wk_wi01b', [
    { steps: ['Wir schneiden einen Zweig.', 'Wir stellen ihn ins Wasser.', 'Der Zweig blüht.'] },
    { steps: ['Der Zweig ist kahl.', 'Die Knospen werden dick.', 'Eine Blüte geht auf.'] },
    { steps: ['Ich hole eine Vase.', 'Ich fülle Wasser hinein.', 'Ich stelle den Zweig hinein.'] },
    { steps: ['Opa nimmt ein Streichholz.', 'Er zündet die Kerze an.', 'Nun brennt ein Licht.'] }
  ], [
    { steps: ['Am vierten Dezember ist Barbaratag.', 'Wir gehen zum Kirschbaum im Garten.', 'Wir schneiden ein paar Zweige ab.', 'Zu Hause kommen sie in eine Vase.'] },
    { steps: ['Die Zweige stehen im warmen Zimmer.', 'Nach einigen Tagen werden die Knospen dick.', 'Dann schaut etwas Weißes heraus.', 'An Weihnachten blühen die Zweige.'] },
    { steps: ['Das Wasser in der Vase ist alt.', 'Wir gießen es weg.', 'Wir füllen frisches Wasser ein.', 'Die Zweige können wieder trinken.'] },
    { steps: ['Im Frühling blüht der Kirschbaum.', 'Im Sommer hängen rote Kirschen an ihm.', 'Im Herbst fallen seine Blätter ab.', 'Im Winter steht er kahl im Schnee.'] },
    { steps: ['Wir legen ein rotes Tuch auf den Tisch.', 'Darauf stellen wir die Vase.', 'Neben die Vase kommen zwei Kerzen.', 'Am Abend zünden wir sie an.'] }
  ], [
    { steps: ['Zuerst schneidet der Großvater die Zweige mit einer scharfen Schere schräg an.', 'Danach legt er sie über Nacht in eine Wanne mit lauwarmem Wasser.', 'Am nächsten Morgen stellt er sie in eine Vase.', 'Die Vase bekommt einen hellen Platz am Fenster.'] },
    { steps: ['Draußen steht der Kirschbaum kahl in der Kälte.', 'Doch seine Knospen hat er schon im Sommer angelegt.', 'Im warmen Zimmer glauben die abgeschnittenen Zweige, der Frühling sei da.', 'Darum öffnen sie ihre Blüten mitten im Winter.'] },
    { steps: ['Vor langer Zeit wurde ein Mädchen namens Barbara in einen Turm gesperrt.', 'Auf dem Weg dorthin blieb ein Zweig an ihrem Kleid hängen.', 'Im Turm stellte sie ihn in einen Becher mit Wasser.', 'An einem dunklen Wintertag blühte der Zweig und schenkte ihr Mut.'] },
    { steps: ['Am Morgen des ersten Advents holen wir den Kranz aus der Kammer.', 'Wir stecken vier Kerzen hinein.', 'Am Abend zünden wir die erste Kerze an.', 'An jedem Sonntag danach kommt eine weitere Kerze dazu.'] },
    { steps: ['Anfang Dezember sind die Zweige noch ganz kahl.', 'Mitte Dezember zeigen sich kleine grüne Spitzen.', 'Kurz vor Weihnachten platzen die Knospen auf.', 'Am Heiligen Abend steht der Zweig in voller Blüte.'] }
  ]);
  put('wortbild', 'wk_wi01b', [
    { w: 'Zweig', opts: ['Zweig', 'Zwieg', 'Zweik'], e: '🌿' },
    { w: 'Vase', opts: ['Wase', 'Vase', 'Vasse'], e: '🏺' },
    { w: 'Knospe', opts: ['Knosbe', 'Kospe', 'Knospe'], e: '🌱' },
    { w: 'Kerze', opts: ['Kerze', 'Kärze', 'Kerse'], e: '🕯️' },
    { w: 'kahl', opts: ['kal', 'kahl', 'kaal'] }
  ], [
    { w: 'Kirschzweig', opts: ['Kirschzwieg', 'Kirschzweig', 'Kischzweig'], e: '🍒' },
    { w: 'Blüte', opts: ['Blüte', 'Blühte', 'Blüthe'], e: '🌸' },
    { w: 'Wasser', opts: ['Waser', 'Wassa', 'Wasser'], e: '💧' },
    { w: 'Advent', opts: ['Atvent', 'Advent', 'Advend'], e: '🕯️' },
    { w: 'Schere', opts: ['Schere', 'Scheere', 'Schäre'], e: '✂️' }
  ], [
    { w: 'Barbarazweig', opts: ['Barbarazweik', 'Babarazweig', 'Barbarazweig'], e: '🌿' },
    { w: 'Kirschblüte', opts: ['Kirschblüte', 'Kirschblühte', 'Kierschblüte'], e: '🌸' },
    { w: 'Fensterbank', opts: ['Fensterbang', 'Fensterbank', 'Fänsterbank'] },
    { w: 'Adventskranz', opts: ['Adventzkranz', 'Advendskranz', 'Adventskranz'], e: '🌲' },
    { w: 'blühen', opts: ['blühen', 'blüen', 'blüehen'], e: '🌸' }
  ]);

  /* ---- Der Nikolaus: Briefe und Gespräche ---- */
  put('brief', 'wk_wi01c', [
    { from: 'Der Nikolaus', text: 'Liebes Kind! Heute Nacht komme ich. Stell deine Stiefel vor die Tür. Dein Nikolaus',
      qs: [{ q: 'Wohin sollen die Stiefel?', opts: ['vor die Tür', 'auf das Dach', 'in den Schrank'], ok: 0 }] },
    { from: 'Der Esel', text: 'Hallo {name}! Ich trage den Sack. Er ist schwer. Hast du eine Möhre für mich?',
      qs: [{ q: 'Was möchte der Esel?', opts: ['eine Nuss', 'eine Möhre', 'einen Hut'], ok: 1 }] },
    { from: 'Die Oma', text: 'Hallo {name}! Ich habe Nüsse. Komm, wir knacken sie. Deine Oma',
      qs: [{ q: 'Was hat die Oma?', opts: ['Kerzen', 'Äpfel', 'Nüsse'], ok: 2 }] },
    { from: 'Der Nikolaus', text: 'Liebes Kind! Der Weg ist weit. Mein Esel ist müde. Bald sind wir bei dir.',
      qs: [{ q: 'Wer ist müde?', opts: ['der Esel', 'das Kind', 'der Hund'], ok: 0 }] }
  ], [
    { from: 'Der Nikolaus', text: 'Liebes Kind! In meinem Sack sind Äpfel, Nüsse und Lebkuchen. Ich komme in der Nacht, wenn alle schlafen. Vergiss die Stiefel nicht!',
      qs: [{ q: 'Wann kommt der Nikolaus?', opts: ['am Mittag', 'in der Nacht', 'am Morgen'], ok: 1 },
        { q: 'Was soll das Kind nicht vergessen?', opts: ['die Stiefel', 'die Mütze', 'den Schal'], ok: 0 }] },
    { from: 'Der alte Hirte', text: 'Hallo {name}! Heute Nacht habe ich den Nikolaus gesehen. Er ging mit seinem Esel über das Feld. Seine Laterne leuchtete hell.',
      qs: [{ q: 'Mit wem ging der Nikolaus über das Feld?', opts: ['mit einem Pferd', 'mit seinem Esel', 'mit dem Hirten'], ok: 1 }] },
    { from: 'Das Rotkehlchen', text: 'Hallo {name}! Ich wohne in der Hecke hinter dem Haus. Heute Nacht hat der Nikolaus Körner für mich gestreut. Danke, lieber Nikolaus!',
      qs: [{ q: 'Was hat der Nikolaus für das Rotkehlchen gestreut?', opts: ['Krümel', 'Rosinen', 'Körner'], ok: 2 }] },
    { from: 'Die Nachbarin', text: 'Hallo {name}! Heute Morgen lagen vor meiner Tür ein Apfel und drei Nüsse. Ich habe niemanden gesehen. War das wohl der Nikolaus?',
      qs: [{ q: 'Wie viele Nüsse lagen vor der Tür?', opts: ['zwei', 'drei', 'vier'], ok: 1 }] }
  ], [
    { from: 'Die Großmutter', text: 'Hallo {name}! Vor langer Zeit lebte in einer Stadt am Meer ein Bischof, der Nikolaus hieß. Er hatte ein gutes Herz und half den Armen. Oft legte er seine Gaben heimlich vor die Türen, damit ihm niemand danken musste. Darum stellen die Kinder bis heute ihre Stiefel vor die Tür.',
      qs: [{ q: 'Wem half Nikolaus?', opts: ['den Königen', 'den Armen', 'den Rittern'], ok: 1 },
        { q: 'Warum legte er die Gaben heimlich hin?', opts: ['Damit ihm niemand danken musste.', 'Weil er keine Zeit hatte.', 'Weil es draußen dunkel war.'], ok: 0 }] },
    { from: 'Der Nikolaus', text: 'Liebes Kind! Ich danke dir für die geputzten Stiefel und für die Möhre. Mein Esel hat sie gleich vor deiner Tür gefressen. In deinem Stiefel findest du etwas, das im Dunkeln leuchtet. Pass gut darauf auf, den ganzen Winter lang.',
      qs: [{ q: 'Wer hat die Möhre gefressen?', opts: ['der Nikolaus', 'das Rotkehlchen', 'der Esel'], ok: 2 },
        { q: 'Was liegt im Stiefel?', opts: ['etwas, das leuchtet', 'ein Paar Handschuhe', 'ein Brief'], ok: 0 }] },
    { from: 'Der Esel', text: 'Hallo {name}! Heute war ein langer Tag. Wir sind durch drei Dörfer gestapft, und der Sack wurde immer leichter. Am Abend hat mir der Nikolaus den Rücken gebürstet. Jetzt stehe ich im warmen Stall und kaue Heu.',
      qs: [{ q: 'Wo steht der Esel jetzt?', opts: ['auf dem Feld', 'vor der Kapelle', 'im warmen Stall'], ok: 2 },
        { q: 'Was hat der Nikolaus am Abend getan?', opts: ['Er hat dem Esel den Rücken gebürstet.', 'Er hat Plätzchen gebacken.', 'Er hat einen Brief geschrieben.'], ok: 0 }] },
    { from: 'Der Großvater', text: 'Hallo {name}! Als ich klein war, habe ich am Nikolausabend kaum geschlafen. Ich lag im Bett und horchte auf Schritte im Schnee. Am Morgen lagen in meinem Stiefel ein Apfel, ein paar Nüsse und eine kleine Holzfigur. Die Figur habe ich heute noch.',
      qs: [{ q: 'Was hat der Großvater heute noch?', opts: ['den Apfel', 'die Holzfigur', 'den Stiefel'], ok: 1 }] }
  ]);
  put('dialog', 'wk_wi01c', [
    { figs: [T('Nikolaus', '🎅'), T('Kind', '🧒')], lines: [{ s: 'Wer klopft da?', f: 1 }, { s: 'Ich bin der Nikolaus.', f: 0 }] },
    { figs: [T('Nikolaus', '🎅'), T('Esel', '🐴')], lines: [{ s: 'Komm, Esel, wir gehen los.', f: 0 }, { s: 'I-a! Der Sack ist schwer.', f: 1 }] },
    { figs: [T('Kind', '🧒'), T('Oma', '👵')], lines: [{ s: 'Oma, mein Stiefel ist voll!', f: 0 }, { s: 'Was ist denn darin?', f: 1 }] },
    { figs: [T('Esel', '🐴'), T('Kind', '🧒')], lines: [{ s: 'I-a! Hast du eine Möhre für mich?', f: 0 }, { s: 'Ja, hier, lieber Esel.', f: 1 }] },
    { figs: [T('Nikolaus', '🎅'), T('Rotkehlchen', '🐦')], lines: [{ s: 'Hier sind Körner für dich.', f: 0 }, { s: 'Piep! Danke!', f: 1 }] }
  ], [
    { figs: [T('Nikolaus', '🎅'), T('Kind', '🧒')],
      lines: [{ s: 'Guten Abend, Nikolaus!', f: 1 }, { s: 'Guten Abend. Hast du deine Stiefel geputzt?', f: 0 }, { s: 'Ja, sie glänzen wie neu.', f: 1 }] },
    { figs: [T('Kind', '🧒'), T('Großvater', '👴')],
      lines: [{ s: 'Opa, warum hat der Nikolaus einen Stab?', f: 0 }, { s: 'Damit er im Schnee nicht ausrutscht.', f: 1 }, { s: 'Dann braucht er ihn wirklich.', f: 0 }] },
    { figs: [T('Esel', '🐴'), T('Nikolaus', '🎅')],
      lines: [{ s: 'Nikolaus, mir ist kalt an den Ohren.', f: 0 }, { s: 'Ich lege dir meinen Schal um.', f: 1 }, { s: 'I-a, jetzt ist mir warm.', f: 0 }] },
    { figs: [T('Nachbarin', '👩'), T('Kind', '🧒')],
      lines: [{ s: 'Hast du den Nikolaus gesehen?', f: 0 }, { s: 'Nein, ich habe tief geschlafen.', f: 1 }, { s: 'Aber er war da. Schau in deinen Stiefel!', f: 0 }] },
    { figs: [T('Nikolaus', '🎅'), T('Hirte', '👨‍🌾')],
      lines: [{ s: 'Guten Abend, Hirte. Geht es hier ins Dorf?', f: 0 }, { s: 'Ja, gleich hinter dem Hügel.', f: 1 }, { s: 'Danke. Hier ist ein Apfel für dich.', f: 0 }] }
  ], [
    { figs: [T('Kind', '🧒'), T('Nikolaus', '🎅')],
      lines: [{ s: 'Nikolaus, wohin gehst du heute noch?', f: 0 }, { s: 'In das Dorf hinter dem Wald. Dort warten viele Stiefel.', f: 1 }, { s: 'Darf ich dir mit der Laterne den Weg leuchten?', f: 0 }, { s: 'Gern, aber nur bis zum Waldrand. Dann gehst du nach Hause.', f: 1 }] },
    { figs: [T('Großmutter', '👵'), T('Kind', '🧒')],
      lines: [{ s: 'Weißt du, woher der Nikolaus seine Äpfel hat?', f: 0 }, { s: 'Vielleicht aus einem großen Garten im Himmel?', f: 1 }, { s: 'Er hat sie im Herbst gesammelt, genau wie wir.', f: 0 }, { s: 'Dann helfe ich nächstes Jahr beim Sammeln.', f: 1 }] },
    { figs: [T('Esel', '🐴'), T('Nikolaus', '🎅')],
      lines: [{ s: 'Nikolaus, der Sack wird immer leichter.', f: 0 }, { s: 'Das ist gut so. Jedes Haus hat etwas bekommen.', f: 1 }, { s: 'Bleibt am Ende auch etwas für mich übrig?', f: 0 }, { s: 'Ja, eine ganze Möhre und ein Bündel Heu.', f: 1 }] },
    { figs: [T('Nikolaus', '🎅'), T('Kind', '🧒'), T('Esel', '🐴')],
      lines: [{ s: 'In meinem Sack ist noch eine kleine Laterne.', f: 0 }, { s: 'Oh, wie schön sie leuchtet!', f: 1 }, { s: 'I-a, nimm sie, dann findest du im Dunkeln heim.', f: 2 }, { s: 'Danke, ich passe gut auf ihr Licht auf.', f: 1 }] }
  ]);

  /* ---- Die Stiefel vor der Tür: Aufträge und Wege ---- */
  put('tu', 'wk_wi01d', [
    { s: 'Tipp auf den Stiefel.',
      things: [M('socke', '🧦', 'Socke'), M('stiefel', '👢', 'Stiefel'), M('schal', '🧣', 'Schal')], ans: { tap: 'stiefel' } },
    { s: 'Leg den Apfel in den Stiefel.',
      things: [M('apfel', '🍎', 'Apfel'), M('stein', 'svg:stein', 'Stein')],
      targets: [M('stiefel', '👢', 'Stiefel'), M('korb', '🧺', 'Korb')], ans: { drag: 'apfel', to: 'stiefel' } },
    { s: 'Leg die Nuss in den Korb.',
      things: [M('kerze', '🕯️', 'Kerze'), M('nuss', '🌰', 'Nuss')],
      targets: [M('stiefel', '👢', 'Stiefel'), M('korb', '🧺', 'Korb')], ans: { drag: 'nuss', to: 'korb' } },
    { s: 'Tipp auf die Kerze.',
      things: [M('apfel', '🍎', 'Apfel'), M('stern', '⭐', 'Stern'), M('kerze', '🕯️', 'Kerze')], ans: { tap: 'kerze' } },
    { s: 'Gib dem Esel die Möhre.',
      things: [M('moehre', '🥕', 'Möhre'), M('nuss', '🌰', 'Nuss')],
      targets: [M('katze', '🐈', 'Katze'), M('esel', '🐴', 'Esel')], ans: { drag: 'moehre', to: 'esel' } }
  ], [
    { s: 'Tipp auf den kleinen Stiefel.',
      things: [{ id: 'gross', e: '👢', label: 'Stiefel', size: 1.3 }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'klein', e: '👢', label: 'Stiefel', size: 0.7 }], ans: { tap: 'klein' } },
    { s: 'Der Nikolaus füllt den Stiefel. Leg die Mandarine hinein.',
      things: [M('schal', '🧣', 'Schal'), M('mandarine', '🍊', 'Mandarine')],
      targets: [M('stiefel', '👢', 'Stiefel'), M('tuer', '🚪', 'Tür')], ans: { drag: 'mandarine', to: 'stiefel' } },
    { s: 'Die Kerze soll vor das Haus. Zieh sie zum Haus.',
      things: [M('kerze', '🕯️', 'Kerze'), M('nuss', '🌰', 'Nuss')],
      targets: [M('tanne', '🌲', 'Tanne'), M('haus', '🏠', 'Haus')], ans: { drag: 'kerze', to: 'haus' } },
    { s: 'Tipp auf den großen Apfel.',
      things: [{ id: 'klein', e: '🍎', label: 'Apfel', size: 0.7 }, { id: 'nuss', e: '🌰', label: 'Nuss', size: 1.3 }, { id: 'gross', e: '🍎', label: 'Apfel', size: 1.3 }], ans: { tap: 'gross' } },
    { s: 'Der Esel hat Durst. Bring ihm das Wasser.',
      things: [M('brot', '🍞', 'Brot'), M('wasser', '💧', 'Wasser')],
      targets: [M('esel', '🐴', 'Esel'), M('stiefel', '👢', 'Stiefel')], ans: { drag: 'wasser', to: 'esel' } }
  ], [
    { s: 'Der Apfel gehört nicht in den Korb, sondern in den Stiefel. Leg ihn richtig hin.',
      things: [M('apfel', '🍎', 'Apfel'), M('nuss', '🌰', 'Nuss')],
      targets: [M('korb', '🧺', 'Korb'), M('stiefel', '👢', 'Stiefel')], ans: { drag: 'apfel', to: 'stiefel' } },
    { s: 'Der Nikolaus hat noch eine Nuss übrig. Leg sie nicht in den Stiefel, sondern in den Korb.',
      things: [M('nuss', '🌰', 'Nuss'), M('apfel', '🍎', 'Apfel')],
      targets: [M('stiefel', '👢', 'Stiefel'), M('korb', '🧺', 'Korb')], ans: { drag: 'nuss', to: 'korb' } },
    { s: 'In der Nacht ist es draußen dunkel. Tipp auf das, was den Weg erhellt.',
      things: [M('stiefel', '👢', 'Stiefel'), M('laterne', '🏮', 'Laterne'), M('nuss', '🌰', 'Nuss')], ans: { tap: 'laterne' } },
    { s: 'Das Rotkehlchen friert im Schnee. Es pickt gern Körner. Bring ihm sein Futter.',
      things: [M('moehre', '🥕', 'Möhre'), M('koerner', '🌾', 'Körner')],
      targets: [M('esel', '🐴', 'Esel'), M('vogel', '🐦', 'Rotkehlchen')], ans: { drag: 'koerner', to: 'vogel' } },
    { s: 'Tipp weder auf den Apfel noch auf die Nuss, sondern auf den Stiefel.',
      things: [M('apfel', '🍎', 'Apfel'), M('stiefel', '👢', 'Stiefel'), M('nuss', '🌰', 'Nuss')], ans: { tap: 'stiefel' } }
  ]);
  put('weg', 'wk_wi01d', [
    { text: 'Geh zum Haus. Dann geh zur Tanne.',
      marks: [M('haus', '🏠', 'Haus'), M('tanne', '🌲', 'Tanne'), M('esel', '🐴', 'Esel'), M('baum', '🌳', 'Baum')], order: ['haus', 'tanne'] },
    { text: 'Geh zum Esel. Dann geh zum Stall.',
      marks: [M('esel', '🐴', 'Esel'), M('stall', '🐮', 'Stall'), M('tor', '🚪', 'Tor'), M('kerze', '🕯️', 'Kerze')], order: ['esel', 'stall'] },
    { text: 'Geh zur Kerze. Dann geh zum Stiefel.',
      marks: [M('kerze', '🕯️', 'Kerze'), M('stiefel', '👢', 'Stiefel'), M('nuss', '🌰', 'Nuss'), M('haus', '🏠', 'Haus')], order: ['kerze', 'stiefel'] },
    { text: 'Geh zur Tanne. Dann geh zum Schlitten.',
      marks: [M('brunnen', '⛲', 'Brunnen'), M('haus', '🏠', 'Haus'), M('tanne', '🌲', 'Tanne'), M('schlitten', '🛷', 'Schlitten')], order: ['tanne', 'schlitten'] }
  ], [
    { text: 'Der Nikolaus geht erst zur Mühle, dann zum Bäcker und dann zur Schule.',
      marks: [M('muehle', '🌾', 'Mühle'), M('baecker', '🥨', 'Bäcker'), M('schule', '🏫', 'Schule'), M('kapelle', '⛪', 'Kapelle'), M('brunnen', '⛲', 'Brunnen')], order: ['muehle', 'baecker', 'schule'] },
    { text: 'Zuerst geht der Esel zum Brunnen. Dann trinkt er am Bach. Zuletzt ruht er im Stall.',
      marks: [M('brunnen', '⛲', 'Brunnen'), M('bach', '🏞️', 'Bach'), M('stall', '🐮', 'Stall'), M('wiese', '🌼', 'Wiese'), M('tor', '🚪', 'Tor')], order: ['brunnen', 'bach', 'stall'] },
    { text: 'Bring den Apfel erst zur Oma, dann zum Opa und dann zum Hirten.',
      marks: [M('oma', '👵', 'Oma'), M('opa', '👴', 'Opa'), M('hirte', '👨‍🌾', 'Hirte'), M('katze', '🐈', 'Katze'), M('hund', '🐕', 'Hund')], order: ['oma', 'opa', 'hirte'] },
    { text: 'Geh mit der Laterne zum Tor. Danach gehst du zur Tanne und dann zum Haus.',
      marks: [M('tor', '🚪', 'Tor'), M('tanne', '🌲', 'Tanne'), M('haus', '🏠', 'Haus'), M('brunnen', '⛲', 'Brunnen'), M('schlitten', '🛷', 'Schlitten')], order: ['tor', 'tanne', 'haus'] }
  ], [
    { text: 'Bevor der Nikolaus zum Haus mit den Stiefeln geht, füttert er den Esel an der Krippe. Zuletzt stellt er die Laterne an den Brunnen.',
      marks: [M('haus', '🏠', 'Haus'), M('krippe', '🌾', 'Krippe'), M('brunnen', '⛲', 'Brunnen'), M('tanne', '🌲', 'Tanne'), M('tor', '🚪', 'Tor')], order: ['krippe', 'haus', 'brunnen'] },
    { text: 'Der Nikolaus klopft zuerst beim Müller an, danach bei der Bäckerin. Den Hirten besucht er ganz zum Schluss.',
      marks: [M('muehle', '🌾', 'Müller'), M('baeckerin', '🥨', 'Bäckerin'), M('hirte', '👨‍🌾', 'Hirte'), M('wald', '🌲', 'Wald'), M('kapelle', '⛪', 'Kapelle')], order: ['muehle', 'baeckerin', 'hirte'] },
    { text: 'Geh nicht zuerst zur Kapelle. Geh erst über die Brücke, dann zur Kapelle und zuletzt zum Schneemann.',
      marks: [M('kapelle', '⛪', 'Kapelle'), M('bruecke', '🌉', 'Brücke'), M('schneemann', '⛄', 'Schneemann'), M('tanne', '🌲', 'Tanne'), M('haus', '🏠', 'Haus')], order: ['bruecke', 'kapelle', 'schneemann'] },
    { text: 'Der Esel hat Hunger. Führ ihn zuerst zur Heuraufe, danach zum Wassertrog. Erst dann darf er in den warmen Stall.',
      marks: [M('heu', '🌾', 'Heuraufe'), M('trog', '💧', 'Wassertrog'), M('stall', '🐮', 'Stall'), M('tanne', '🌲', 'Tanne'), M('tor', '🚪', 'Tor')], order: ['heu', 'trog', 'stall'] }
  ]);

  C.story.push(
    { id: 'wk_wi01k1', sheet: 'wk_wi01', title: 'Die Stiefel vor der Tür', need: 0,
      text: 'Heute ist der Abend vor dem Nikolaustag. {name} putzt die Stiefel, bis sie glänzen, und stellt sie vor die Tür. Am Adventskranz brennt die erste Kerze. Auf dem Tisch stehen die Barbarazweige in ihrer Vase. Noch sind sie kahl, aber die Knospen sind schon dick. Draußen fällt leise der Schnee. „Ob er wohl kommt?“, fragt {name}. Die Großmutter lächelt nur und löscht das Licht.' },
    { id: 'wk_wi01k2', sheet: 'wk_wi01', title: 'Die kleine Laterne', need: 4,
      text: 'Mitten in der Nacht klingt draußen ein Glöckchen. Leise schleicht {name} ans Fenster. Im Schnee steht ein Esel mit einem Sack auf dem Rücken. Daneben bückt sich eine Gestalt im roten Mantel über die Stiefel. Dann sind beide zwischen den Tannen verschwunden. Am Morgen liegen Äpfel und Nüsse in den Stiefeln. Und im roten Stiefel steckt eine kleine Laterne aus Holz und Glas. „Die ist für dich“, sagt die Großmutter. „Hüte ihr Licht gut, den ganzen Winter lang.“' }
  );
})(window.L = window.L || {});
