/* Lieschen – Wochenkreis Winter, Woche 12 (16.–22.2.): Schneeglöckchen und Schneeschmelze.
 * Orte (Namen gehören zu den gerenderten Bildern): a Die Schneeglöckchen, b Der Schmelzbach, c Der Schneemann, d Der Haselstrauch.
 * Roter Faden: Es taut; die Laterne vom Nikolaustag wird abends kaum noch gebraucht – in Woche 13 darf sie ruhen.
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
  // ie oder ei: nur das Wort (Silbengrenzen mit |, wo die Regel irren könnte)
  function ws(list) { return list.map(function (w) { return { w: w }; }); }

  C.sheets.push({ id: 'wk_wi12', name: 'Schneeglöckchen', book: 'Winter', season: 'winter', week: 12, color: '#8fa58a' });
  C.wochen.wk_wi12 = {
    thema: 'Schneeglöckchen und Schneeschmelze',
    gruss: 'Diese Woche taut der Schnee. Der Bach rauscht, die Schneeglöckchen läuten, und am Haselstrauch hängen gelbe Kätzchen.',
    vorschau: 'Bald taut der Schnee, und die ersten Schneeglöckchen schauen heraus.',
    spruch: ['Es tropft vom Dach, es rinnt der Bach,', 'im Garten wird ein Glöckchen wach.', 'Es läutet leise, weiß und klein:', 'Bald wird es wieder Frühling sein.'],
    fund: { e: '🌿', t: 'Haselzweig mit Kätzchen' },
    szene: 'Tauwetter unter blauem Himmel mit Sonne und Wolke: vorn die grüne Wiese voller Schneeglöckchen mit einem Zwerg mit roter Mütze und einer Biene, in der Mitte der Schmelzbach mit Holzbrücke, einer Ente, einem kleinen Floß mit roter Fahne und einem Kind, links der Schneemann mit schwarzem Hut und Möhrennase zwischen zwei Kindern, oben die Haselsträucher mit gelben Kätzchen, einer Amsel, einem zweiten Vogel und einem Eichhörnchen. Zwischen dem tauenden Schnee kommen grüne Flecken hervor.'
  };

  C.places.push(
    { id: 'wk_wi12a', sheet: 'wk_wi12', name: 'Die Schneeglöckchen', acc: 'die Schneeglöckchen', to: 'zu den Schneeglöckchen', dat: 'den Schneeglöckchen',
      unlock: 0, color: '#8fb07a', mix: { wortbild: 3, minibuch: 3 },
      intro: 'Wo der Schnee getaut ist, schauen die Schneeglöckchen heraus. Ihre weißen Blüten hängen wie kleine Glocken. Ein Zwerg mit roter Mütze hütet sie, und die erste Biene summt vorbei.',
      outdoor: [
        'Such im Garten oder im Park die ersten Schneeglöckchen. Schau sie an, aber lass sie stehen.',
        'Geh in die Hocke und schau eine Blüte von unten an. Wie viele weiße Blätter hat sie?',
        'Such eine Stelle, an der der Schnee schon getaut ist. Was kommt darunter zum Vorschein?',
        'Bleib an einem sonnigen Platz stehen und horch. Summt schon eine Biene?'
      ],
      hands: [
        'Falte aus weißem Papier kleine Glöckchen und kleb sie an einen grünen Stiel.',
        'Stell eine Blumenzwiebel auf ein Glas mit etwas Wasser und schau jeden Tag nach den Wurzeln.',
        'Mal ein Schneeglöckchen mit schmalen grünen Blättern und einer weißen Glocke.'
      ],
      bild: 'Eine grüne Wiese voller Schneeglöckchen mit weißen, hängenden Blüten, darin ein Zwerg mit roter Mütze und eine kleine Biene.' },
    { id: 'wk_wi12b', sheet: 'wk_wi12', name: 'Der Schmelzbach', acc: 'den Schmelzbach', to: 'zum Schmelzbach', dat: 'dem Schmelzbach',
      unlock: 1, color: '#6f94b0', mix: { treppe: 3, wortfamilie: 3 },
      intro: 'Der Schnee schmilzt, und der Bach ist voll und laut. Über ihn führt eine kleine Holzbrücke. Ein Kind lässt ein Floß mit roter Fahne schwimmen, und am Ufer watschelt eine Ente.',
      outdoor: [
        'Geh mit einem Erwachsenen zu einem Bach oder Graben. Wie klingt das Wasser heute?',
        'Bau aus Rinde oder einem Stück Holz ein Schiffchen und lass es in einer Pfütze fahren.',
        'Folge einem Rinnsal aus Schmelzwasser. Wohin fließt es?',
        'Leg ein Blatt auf fließendes Wasser und geh am Rand neben ihm her.'
      ],
      hands: [
        'Leg einen Eiswürfel auf einen Teller und schau zu, wie er schmilzt.',
        'Bind aus kleinen Zweigen und einer Schnur ein Floß.',
        'Füll eine Schüssel mit Wasser und puste ein Papierschiffchen von einer Seite zur anderen.'
      ],
      bild: 'Ein blauer Bach mit einer kleinen Holzbrücke, am Ufer eine Ente, ein Kind mit roter Mütze und ein kleines Floß mit roter Fahne.' },
    { id: 'wk_wi12c', sheet: 'wk_wi12', name: 'Der Schneemann', acc: 'den Schneemann', to: 'zum Schneemann', dat: 'dem Schneemann',
      unlock: 3, color: '#9fb4c8', mix: { ieei: 4, legen: 3 },
      intro: 'Der Schneemann mit dem schwarzen Hut wird jeden Tag ein bisschen kleiner. Die Sonne wärmt ihm den Bauch. Zwei Kinder stehen bei ihm und sagen leise auf Wiedersehen.',
      outdoor: [
        'Bau aus dem letzten Schnee einen kleinen Schneemann. Liegt keiner mehr, stapel einen Steinmann aus flachen Steinen.',
        'Schau jeden Tag nach deinem Schneemann. Wie viel kleiner ist er geworden?',
        'Such Stellen, an denen der Schnee in der Sonne schon weg ist und im Schatten noch liegt.',
        'Fang mit der Hand einen Tropfen, der von einem Ast oder vom Dach fällt.'
      ],
      hands: [
        'Roll aus Knete oder Watte drei Kugeln und bau daraus einen Schneemann.',
        'Mal einen Schneemann mit Hut, Schal und Möhrennase.',
        'Füll eine Schüssel mit Schnee und stell sie ins Haus. Wie lange dauert es, bis nur noch Wasser da ist?'
      ],
      bild: 'Ein großer Schneemann mit schwarzem Hut, Möhrennase und Kohleknöpfen, davor zwei Kinder mit blauer und rosa Mütze und ein paar Schneeglöckchen.' },
    { id: 'wk_wi12d', sheet: 'wk_wi12', name: 'Der Haselstrauch', acc: 'den Haselstrauch', to: 'zum Haselstrauch', dat: 'dem Haselstrauch',
      unlock: 5, color: '#b9a24e', mix: { bild: 3, schlange: 3 },
      intro: 'Am Haselstrauch hängen gelbe Kätzchen. Wenn der Wind weht, stäuben sie goldenen Staub. Auf dem Ast singt die Amsel, und unten sucht das Eichhörnchen nach seinen Nüssen.',
      outdoor: [
        'Such einen Haselstrauch und schau dir die gelben Kätzchen an. Tipp sie sacht an: Staubt es?',
        'Hör am Morgen genau hin. Singt schon die Amsel?',
        'Schau, ob du ein Eichhörnchen siehst. Was macht es gerade?',
        'Such an einem Zweig die dicken Knospen. Was steckt wohl darin?'
      ],
      hands: [
        'Schneide mit einem Erwachsenen einen kleinen Haselzweig ab und stell ihn zu Hause in eine Vase mit Wasser.',
        'Knack mit einem Erwachsenen ein paar Haselnüsse und leg aus den Schalen ein Muster.',
        'Pfeif oder summ ein kleines Lied wie die Amsel.'
      ],
      bild: 'Kahle Haselsträucher mit vielen gelben Kätzchen, auf einem Ast eine Amsel, darunter ein Eichhörnchen, ein brauner Vogel und Schneeglöckchen.' }
  );

  /* ---- Die Schneeglöckchen: Wortbilder und kleine Bücher ---- */
  put('wortbild', 'wk_wi12a', [
    { w: 'Glocke', opts: ['Glocke', 'Gloke', 'Klocke'], e: '🔔' },
    { w: 'Biene', opts: ['Bine', 'Biene', 'Bihne'], e: '🐝' },
    { w: 'Blume', opts: ['Bluhme', 'Plume', 'Blume'], e: '🌼' },
    { w: 'Zwerg', opts: ['Zwerg', 'Zwerk', 'Zwärg'] },
    { w: 'Sonne', opts: ['Sone', 'Sonne', 'Sonnne'], e: '☀️' }
  ], [
    { w: 'Blüte', opts: ['Blühte', 'Blüde', 'Blüte'], e: '🌸' },
    { w: 'Wiese', opts: ['Wiese', 'Wise', 'Wieße'], e: '🌿' },
    { w: 'Knospe', opts: ['Knosbe', 'Knospe', 'Gnospe'], e: '🌱' },
    { w: 'Zwiebel', opts: ['Zwibel', 'Zwiebl', 'Zwiebel'], e: '🧅' },
    { w: 'Mütze', opts: ['Mütze', 'Müze', 'Mütse'], e: '🧢' }
  ], [
    { w: 'Schneeglöckchen', opts: ['Schneeglökchen', 'Schneeglöckchen', 'Schneegleckchen'] },
    { w: 'Frühlingsbote', opts: ['Frühlingsbote', 'Frühlingsbothe', 'Früglingsbote'] },
    { w: 'Blütenblätter', opts: ['Blütenbläter', 'Blühtenblätter', 'Blütenblätter'] },
    { w: 'Märzenbecher', opts: ['Merzenbecher', 'Märzenbecher', 'Märzenbächer'] },
    { w: 'Sonnenstrahl', opts: ['Sonnenstrahl', 'Sonnenstral', 'Sonenstrahl'], e: '☀️' }
  ]);
  put('minibuch', 'wk_wi12a', [
    { title: 'Die Glocke', e: '🔔', pages: ['Im Gras ist eine Blume.', 'Sie ist weiß.', 'Sie sieht aus wie eine Glocke.'],
      q: { q: 'Wie ist die Blume?', opts: ['weiß', 'rot', 'blau'], ok: 0 } },
    { title: 'Der Zwerg', e: '🍄', pages: ['Der Zwerg hat eine rote Mütze.', 'Er sitzt bei den Blumen.', 'Er passt auf sie auf.'],
      q: { q: 'Was hat der Zwerg?', opts: ['einen Hund', 'eine rote Mütze', 'ein Rad'], ok: 1 } },
    { title: 'Die Biene', e: '🐝', pages: ['Die Sonne ist warm.', 'Da kommt eine Biene.', 'Sie summt um die Blumen.'],
      q: { q: 'Wer kommt?', opts: ['eine Maus', 'ein Hase', 'eine Biene'], ok: 2 } },
    { title: 'Der Schnee ist weg', e: '🌱', pages: ['Der Schnee taut.', 'Das Gras ist grün.', 'Die Blumen sind da.'],
      q: { q: 'Wie ist das Gras?', opts: ['grün', 'weiß', 'gelb'], ok: 0 } },
    { title: 'Ganz leise', e: '👂', pages: ['{name} ist ganz leise.', '{name} hört eine Glocke.', 'Es ist ein Schneeglöckchen.'],
      q: { q: 'Was hört {name}?', opts: ['einen Hund', 'eine Glocke', 'einen Bach'], ok: 1 } }
  ], [
    { title: 'Der Schneemann wird klein', e: '⛄', pages: ['Die Sonne scheint warm auf den Schneemann.', 'Von seinem Hut tropft es.', 'Jeden Tag wird er ein bisschen kleiner.', 'Am Ende liegen nur noch Hut und Möhre im Gras.'],
      q: { q: 'Was liegt am Ende im Gras?', opts: ['Hut und Möhre', 'Schal und Besen', 'zwei Steine'], ok: 0 } },
    { title: 'Die erste Biene', e: '🐝', pages: ['Heute ist es mittags schon warm.', 'Eine Biene krabbelt aus dem Korb.', 'Sie fliegt zu den Schneeglöckchen.', 'Dort findet sie ein wenig Blütenstaub.'],
      q: { q: 'Wohin fliegt die Biene?', opts: ['zum Bach', 'zu den Schneeglöckchen', 'zum Schneemann'], ok: 1 } },
    { title: 'Der Zwerg und die Glocken', e: '🔔', pages: ['Ein Zwerg wohnt unter der Wiese.', 'Im Winter hat er die Blumen gut zugedeckt.', 'Jetzt zieht er die Decke aus Schnee fort.', 'Da läuten die Schneeglöckchen ganz leise.'],
      q: { q: 'Was zieht der Zwerg fort?', opts: ['seine Mütze', 'das Gras', 'die Decke aus Schnee'], ok: 2 } },
    { title: 'Eine Blume im Schnee', e: '❄️', pages: ['{name} findet eine Blume mitten im Schnee.', 'Ihre Blüte ist weiß und hängt nach unten.', 'Die Großmutter sagt: Das ist ein Schneeglöckchen.', 'Es ist eine der ersten Blumen im Jahr.'],
      q: { q: 'Wer weiß, wie die Blume heißt?', opts: ['die Großmutter', 'der Zwerg', 'die Biene'], ok: 0 } },
    { title: 'Grüne Spitzen', e: '🌱', pages: ['Im Beet schauen grüne Spitzen aus der Erde.', 'Gestern lag hier noch Schnee.', 'Die Spitzen werden jeden Tag ein Stück länger.', 'Bald kommen Blüten daraus.'],
      q: { q: 'Was schaut aus der Erde?', opts: ['kleine Steine', 'grüne Spitzen', 'ein Wurm'], ok: 1 } }
  ], [
    { title: 'Warum der Schnee weiß ist', e: '❄️',
      pages: ['Eine alte Geschichte erzählt: Als die Welt noch neu war, hatte der Schnee keine Farbe. Er bat die Blumen, ihm eine zu schenken.', 'Die Rose wollte ihr Rot nicht hergeben, und das Veilchen behielt sein Lila. Alle Blumen schüttelten die Köpfe.', 'Nur das kleine Schneeglöckchen sagte: Nimm mein Weiß, wenn es dir gefällt.', 'Seitdem ist der Schnee weiß. Und das Schneeglöckchen darf als erste Blume durch ihn hindurchwachsen.'],
      q: { q: 'Wer schenkte dem Schnee seine Farbe?', opts: ['die Rose', 'das Veilchen', 'das Schneeglöckchen'], ok: 2 } },
    { title: 'Die Schneeschmelze', e: '💧',
      pages: ['Im Februar scheint die Sonne schon länger und kräftiger. Am Mittag tropft es von allen Dächern.', 'Das Schmelzwasser sammelt sich in kleinen Rinnen. Sie fließen alle zum Bach.', 'Der Bach wird breit und laut. Er trägt Äste und Blätter mit sich fort.', 'Nachts friert es manchmal noch einmal. Dann glitzern am Morgen dünne Eisränder am Ufer.'],
      q: { q: 'Wohin fließen die kleinen Rinnen?', opts: ['zum Bach', 'in den Keller', 'zum Schneemann'], ok: 0 } },
    { title: 'Abschied vom Schneemann', e: '⛄',
      pages: ['Die Kinder haben den Schneemann im Januar gebaut. Er hat einen schwarzen Hut und eine Möhrennase.', 'Jetzt ist schon Mitte Februar. Jeden Tag wird der Schneemann ein wenig schiefer und kleiner.', 'Die Kinder holen seinen Hut und bringen ihn in den Schuppen. Die Möhre bekommt ein Hase.', 'Nächsten Winter darf der Hut wieder auf einen neuen Schneemann.'],
      q: { q: 'Wer bekommt die Möhre?', opts: ['ein Vogel', 'ein Hase', 'das Eichhörnchen'], ok: 1 } },
    { title: 'Das Floß', e: '🛶',
      pages: ['{name} baut aus Zweigen ein kleines Floß. Oben darauf steckt eine rote Fahne aus Stoff.', 'Am Schmelzbach setzt {name} das Floß vorsichtig aufs Wasser. Gleich trägt die Strömung es davon.', 'Es schaukelt unter der Brücke hindurch, vorbei an der Ente.', 'Hinter der Biegung bleibt es an einem Stein hängen. Dort fischt der Großvater es mit einem langen Stock heraus.'],
      q: { q: 'Wo bleibt das Floß hängen?', opts: ['an der Brücke', 'bei der Ente', 'an einem Stein'], ok: 2 } },
    { title: 'Die Amsel singt', e: '🐦',
      pages: ['Es ist früh am Morgen und noch ganz dunkel. Doch auf dem Dachfirst sitzt schon die Amsel.', 'Sie singt ein langes, flötendes Lied. Im Winter hat man sie kaum gehört.', 'Die Großmutter öffnet das Fenster und lauscht.', 'Sie sagt: Wenn die Amsel singt, ist der Frühling nicht mehr weit.'],
      q: { q: 'Wo sitzt die Amsel?', opts: ['auf dem Dachfirst', 'im Schnee', 'am Bach'], ok: 0 } }
  ]);

  /* ---- Der Schmelzbach: Satztreppen und Wortfamilien ---- */
  put('treppe', 'wk_wi12b', [
    { steps: ['Der Bach.', 'Der Bach rauscht.', 'Der Bach rauscht laut.'], check: { s: 'Der Bach ist still.', r: false } },
    { steps: ['Das Eis.', 'Das Eis schmilzt.', 'Das Eis schmilzt in der Sonne.'], check: { s: 'Das Eis schmilzt.', r: true } },
    { steps: ['Die Ente.', 'Die Ente schwimmt.', 'Die Ente schwimmt im Bach.'], check: { s: 'Die Ente sitzt im Baum.', r: false } },
    { steps: ['Das Floß.', 'Das Floß ist klein.', 'Das kleine Floß hat eine Fahne.'], check: { s: 'Das Floß hat eine Fahne.', r: true } },
    { steps: ['Es tropft.', 'Es tropft vom Dach.', 'Es tropft laut vom Dach.'], check: { s: 'Es schneit vom Dach.', r: false } }
  ], [
    { steps: ['Die Brücke.', 'Die Brücke ist aus Holz.', 'Die kleine Brücke ist aus Holz.', 'Die kleine Brücke aus Holz führt über den Bach.'], check: { s: 'Die Brücke ist aus Stein.', r: false } },
    { steps: ['Das Wasser.', 'Das Wasser fließt.', 'Das kalte Wasser fließt schnell.', 'Das kalte Wasser fließt schnell ins Tal.'], check: { s: 'Das Wasser fließt ins Tal.', r: true } },
    { steps: ['Der Schnee.', 'Der Schnee taut.', 'Der Schnee taut am Ufer.', 'Der letzte Schnee taut am Ufer.'], check: { s: 'Am Ufer liegt noch viel Schnee.', r: false } },
    { steps: ['Das Kind.', 'Das Kind lacht.', 'Das Kind lacht und winkt.', 'Das Kind auf der Brücke lacht und winkt.'], check: { s: 'Das Kind steht auf der Brücke.', r: true } },
    { steps: ['Die Steine.', 'Die Steine sind nass.', 'Die Steine im Bach sind nass.', 'Die runden Steine im Bach sind nass und glatt.'], check: { s: 'Die Steine im Bach sind trocken.', r: false } }
  ], [
    { steps: ['Das Schmelzwasser rinnt.', 'Das Schmelzwasser rinnt den Hang hinab.', 'Das Schmelzwasser rinnt in vielen kleinen Rinnen den Hang hinab.', 'Das Schmelzwasser rinnt in vielen kleinen Rinnen den Hang hinab bis in den Bach.'], check: { s: 'Das Wasser fließt den Hang hinauf.', r: false } },
    { steps: ['Die Ente gründelt.', 'Die Ente gründelt im Bach.', 'Die Ente gründelt im flachen Wasser am Ufer.', 'Die Ente gründelt im flachen Wasser am Ufer und sucht nach Futter.'], check: { s: 'Die Ente sucht im Wasser nach Futter.', r: true } },
    { steps: ['Das Floß treibt.', 'Das Floß treibt unter der Brücke hindurch.', 'Das kleine Floß mit der roten Fahne treibt unter der Brücke hindurch.', 'Das kleine Floß mit der roten Fahne treibt schaukelnd unter der Brücke hindurch.'], check: { s: 'Die Fahne auf dem Floß ist blau.', r: false } },
    { steps: ['Der Bach ist voll.', 'Nach der Schneeschmelze ist der Bach voll.', 'Nach der Schneeschmelze ist der Bach voll und reißend.', 'Nach der Schneeschmelze ist der Bach voll und reißend, darum spielen wir nur am Ufer.'], check: { s: 'Wenn der Bach reißend ist, bleiben wir am Ufer.', r: true } },
    { steps: ['Die Eiszapfen tropfen.', 'Die Eiszapfen an der Brücke tropfen.', 'Die langen Eiszapfen an der Brücke tropfen in der Sonne.', 'Die langen Eiszapfen an der Brücke tropfen in der Mittagssonne in den Bach.'], check: { s: 'Die Eiszapfen wachsen in der Mittagssonne.', r: false } }
  ]);
  put('wortfamilie', 'wk_wi12b', [
    { stamm: 'bach', words: ['Bach', 'Bäche', 'Dach', 'Bächlein'], ok: [0, 1, 3], e: '🏞️' },
    { stamm: 'eis', words: ['Eis', 'eisig', 'Eiszapfen', 'Hose'], ok: [0, 1, 2], e: '🧊' },
    { stamm: 'schnee', words: ['Schuh', 'Schnee', 'Schneemann', 'Schneeball'], ok: [1, 2, 3], e: '❄️' },
    { stamm: 'brück', words: ['Brücke', 'Brücken', 'Holzbrücke', 'Rücken'], ok: [0, 1, 2], e: '🌉' },
    { stamm: 'wasser', words: ['Wasser', 'Waffel', 'Wasserrad', 'Regenwasser'], ok: [0, 2, 3], e: '💧' }
  ], [
    { stamm: 'schmelz', words: ['schmelzen', 'Schmelzwasser', 'Schmetterling', 'Schneeschmelze'], ok: [0, 1, 3], e: '💧' },
    { stamm: 'fließ', words: ['fließen', 'Fliege', 'fließend', 'Fließband'], ok: [0, 2, 3] },
    { stamm: 'tropf', words: ['Tropfen', 'tropfnass', 'Regentropfen', 'Topf'], ok: [0, 1, 2], e: '💧' },
    { stamm: 'schwimm', words: ['schwimmen', 'schwingen', 'Schwimmerin', 'Schwimmflügel'], ok: [0, 2, 3], e: '🦆' },
    { stamm: 'tau', words: ['tauen', 'Tauwetter', 'Taube', 'Morgentau'], ok: [0, 1, 3] }
  ], [
    { stamm: 'wasser', words: ['Wasserfall', 'Schmelzwasser', 'Waschlappen', 'wässern', 'Wasserrad', 'Bewässerung'], ok: [0, 1, 3, 4, 5], e: '💧' },
    { stamm: 'fahr', words: ['fahren', 'Fahrt', 'Farbe', 'Fähre', 'Floßfahrt'], ok: [0, 1, 3, 4], e: '🛶' },
    { stamm: 'grün', words: ['grün', 'Grund', 'Grünspecht', 'begrünt', 'grünlich'], ok: [0, 2, 3, 4], e: '🌱' },
    { stamm: 'blüh', words: ['blühen', 'Bluse', 'Blüte', 'verblüht', 'Blütenblatt'], ok: [0, 2, 3, 4], e: '🌸' },
    { stamm: 'spring', words: ['springen', 'Springbrunnen', 'Spinne', 'Springseil', 'herumspringen'], ok: [0, 1, 3, 4] }
  ]);

  /* ---- Der Schneemann: ie oder ei und Wörter legen ---- */
  put('ieei', 'wk_wi12c',
    ws(['Stiel', 'Kies', 'Sieb', 'sieben', 'weiß', 'Reif', 'Kleid', 'heiß']),
    ws(['Spiel', 'niesen', 'Zie|gel', 'Rie|gel', 'Krei|sel', 'Mei|se', 'Sei|fe', 'Rei|fen']),
    ws(['Ab|schied', 'vier|zig', 'Pa|pier|hut', 'Wie|sen|rand', 'Eis|zap|fen', 'Wei|den|kätz|chen', 'Rei|sig|be|sen', 'Zwei|ge']));
  put('legen', 'wk_wi12c', [
    { w: 'Hut', e: '🎩' },
    { w: 'Nase', e: '👃' },
    { w: 'Besen', e: '🧹' },
    { w: 'Schal', e: '🧣' },
    { w: 'Arm', e: '💪' }
  ], [
    { w: 'Möhre', e: '🥕' },
    { w: 'Tropfen', e: '💧' },
    { w: 'Sonne', e: '☀️' },
    { w: 'Kugel', e: '⚪' },
    { w: 'Mütze', e: '🧢' }
  ], [
    { w: 'Schnee|mann', e: '⛄', decoy: 'w' },
    { w: 'Möh|ren|na|se', e: '🥕', decoy: 'ü' },
    { w: 'Tau|wet|ter', e: '💧', decoy: 'd' },
    { w: 'Rei|sig|be|sen', e: '🧹', decoy: 'z' },
    { w: 'Zy|lin|der', e: '🎩', decoy: 'ü' }
  ]);

  /* ---- Der Haselstrauch: Satz und Bild, Wortschlangen ---- */
  put('bild', 'wk_wi12d', [
    { s: 'Die Amsel singt.', opts: ['🐦🎵', '🐈🎵', '🐦💤'], ok: 0 },
    { s: 'Das Eichhörnchen hat eine Nuss.', opts: ['🐿️🍎', '🐿️🌰', '🐇🌰'], ok: 1 },
    { s: 'Die Sonne ist am Himmel.', opts: ['🌙', '☁️', '☀️'], ok: 2 },
    { s: 'Zwei Vögel sitzen am Ast.', opts: ['🐦', '🐦🐦', '🐦🐦🐦'], ok: 1 },
    { s: 'Der Hase sitzt im Gras.', opts: ['🐇🌿', '🐇❄️', '🦔🌿'], ok: 0 }
  ], [
    { s: 'Die Amsel sitzt auf dem Ast und singt.', opts: ['🦉🎵', '🐦🎵', '🐦💧'], ok: 1 },
    { s: 'Das Eichhörnchen sucht im Schnee nach Nüssen.', opts: ['🐿️🌰❄️', '🐿️🍎❄️', '🦔🌰❄️'], ok: 0 },
    { s: 'Die Sonne scheint, und der Schnee schmilzt.', opts: ['🌙❄️', '☀️🔥', '☀️💧'], ok: 2 },
    { s: 'Eine Biene fliegt zur ersten Blume.', opts: ['🐞🌼', '🐝🌼', '🐝🍂'], ok: 1 },
    { s: 'Der Wind weht die Wolken fort.', opts: ['🌬️☁️', '🌧️☁️', '🌬️🍂'], ok: 0 }
  ], [
    { s: 'Die Amsel singt schon im Morgengrauen. Der Mond steht noch am Himmel.', opts: ['🐦☀️', '🐦🌙', '🦉🌙'], ok: 1 },
    { s: 'Der Schnee ist fast weg. Nur unter der Tanne liegt noch ein weißer Rest.', opts: ['🌲❄️', '🌴❄️', '🌲🍂'], ok: 0 },
    { s: 'Das Eichhörnchen hat sein Versteck gefunden. Darin liegen drei Haselnüsse.', opts: ['🐿️🌰', '🐿️🍎🍎🍎', '🐿️🌰🌰🌰'], ok: 2 },
    { s: 'Ein Zitronenfalter ist aufgewacht. Er flattert hinaus in die Sonne.', opts: ['🐝☀️', '🦋☀️', '🦋🌧️'], ok: 1 },
    { s: 'Am Morgen ist alles gefroren. Am Mittag tropft es von den Ästen.', opts: ['❄️➡️💧', '💧➡️❄️', '☀️➡️🌙'], ok: 0 }
  ]);
  put('schlange', 'wk_wi12d', [
    { s: 'Die Amsel singt.' },
    { s: 'Der Schnee taut.' },
    { s: 'Es tropft vom Ast.' },
    { s: 'Ich sehe gelbe Kätzchen.' },
    { s: 'Wo ist die Nuss?' }
  ], [
    { s: 'Am Haselstrauch hängen gelbe Kätzchen.' },
    { s: 'Das Eichhörnchen sucht seine Nüsse.' },
    { s: 'Die Amsel singt schon am Morgen.' },
    { s: 'Der Wind bläst den gelben Staub fort.' },
    { s: 'Unter dem Strauch blühen Schneeglöckchen.' }
  ], [
    { s: 'Im Wind stäuben die Haselkätzchen wie Wolken.' },
    { s: 'Die Amsel singt auf dem höchsten Ast.' },
    { s: 'Das Eichhörnchen hat im Herbst Nüsse versteckt.' },
    { s: 'Die Bienen holen Blütenstaub vom Haselstrauch.' },
    { s: 'Am Waldrand blühen gelbe Winterlinge.' }
  ]);

  C.story.push(
    { id: 'wk_wi12k1', sheet: 'wk_wi12', title: 'Es taut', need: 0,
      text: 'In der Nacht hat es geregnet, und am Morgen tropft es von allen Dächern. Der Schnee wird grau und weich. Der Schneemann mit dem schwarzen Hut steht schon ein wenig schief. Am Bach rauscht das Schmelzwasser unter der kleinen Brücke hindurch. {name} lässt ein Floß aus Zweigen schwimmen und läuft am Ufer nebenher. Auf der Wiese sitzt ein kleiner Zwerg mit roter Mütze. „Psst“, sagt er und zeigt auf den Boden. „Hier wacht gerade etwas auf.“' },
    { id: 'wk_wi12k2', sheet: 'wk_wi12', title: 'Das erste Läuten', need: 4,
      text: 'Wo der Schnee getaut ist, stehen auf einmal die Schneeglöckchen. Sie lassen ihre weißen Köpfchen hängen wie kleine Glocken. Eine Biene summt vorbei und besucht eine Blüte nach der anderen. Am Haselstrauch hängen gelbe Kätzchen, und auf dem Ast singt die Amsel. Am Abend stellt {name} die Laterne ins Fenster und schaut hinaus. Draußen ist es noch lange hell. „Bald darfst du dich ausruhen“, flüstert {name} der kleinen Flamme zu. Im Garten läuten die Schneeglöckchen ganz leise den Frühling herbei.' }
  );
})(window.L = window.L || {});
