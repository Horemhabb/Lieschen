/* Lieschen – Sommer, Woche 4 (22.–28. Juni): Johanni – Johannifeuer und Blumenkranz.
 * Johanni (24. Juni), genau ein halbes Jahr vor Weihnachten. Roter Faden: Marei, Till, {name}, Bäuerin Hanne und das Sommerglas.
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

  C.sheets.push({ id: 'wk_so04', name: 'Johanni: Johannifeuer und Blumenkranz', book: 'Sommer', season: 'sommer', week: 4, color: '#c4823a' });
  C.wochen.wk_so04 = {
    thema: 'Johanni: Johannifeuer und Blumenkranz',
    gruss: 'Diese Woche ist Johanni. Wir binden Kränze aus Sommerblumen, und am Abend brennt ein Feuer auf dem Hügel. Pflück dir eine Blume fürs Haar!',
    vorschau: 'Bald ist Johanni. Dann binden wir Blumenkränze und zünden am Abend ein Feuer an.',
    spruch: ['Die Sonne steht am höchsten Ort,', 'nun wandert sie ganz langsam fort.', 'Wir binden Blumen in den Kranz', 'und tragen sie im Feuerglanz.'],
    fund: { e: '🌼', t: 'Johanniskraut' },
    szene: 'Goldener Sommerabend: vorn ein Feuer im Steinkreis mit Kindern und einer Frau mit Strohhut, daneben Blumen; Kinder mit Blumenkränzen neben einem Korb, ein Hang mit gelbem Johanniskraut, einem Korb und einer Laterne, hinten ein Rosenbogen über einer Holzbank.'
  };

  C.places.push(
    { id: 'wk_so04a', sheet: 'wk_so04', name: 'Das Johannifeuer', acc: 'das Johannifeuer', to: 'zum Johannifeuer', dat: 'dem Johannifeuer',
      unlock: 0, color: '#c0603a', mix: { luecke: 4, dialog: 3 },
      intro: 'Am Abend wird das Feuer angezündet. Funken fliegen zum Himmel, und alle stehen im Kreis und singen. Am Feuer wird viel erzählt: Wer sagt was? Und welches Wort fehlt im Satz?',
      outdoor: ['Sammle mit einem Erwachsenen trockene Zweige und leg sie für den Winter in einen Korb.', 'Schau am Abend zum Himmel, wenn die Sonne untergeht. Welche Farben siehst du?', 'Gebt euch die Hände und geht zusammen im Kreis, wie um ein Feuer.', 'Leg am Abend die Hand auf einen Stein, auf den den ganzen Tag die Sonne geschienen hat.'],
      hands: ['Leg aus Steinen einen Kreis für ein Feuer, ohne es anzuzünden.', 'Mal ein Feuer mit Wasserfarben: erst Gelb, dann Orange, dann Rot.', 'Schreib einen Sommerwunsch auf einen Zettel und heb ihn gut auf.'],
      bild: 'Ein Feuer im Steinkreis, Kinder sitzen darum, eine Frau mit Strohhut legt Holz nach.' },
    { id: 'wk_so04b', sheet: 'wk_so04', name: 'Der Blumenkranz', acc: 'den Blumenkranz', to: 'zum Blumenkranz', dat: 'dem Blumenkranz',
      unlock: 1, color: '#b86a8a', mix: { sortier: 2, legen: 4 },
      intro: 'Auf der Wiese liegen Blumen in großen Haufen. Die Kinder binden sie zu Kränzen: Margeriten, Kornblumen, Klee und ein bisschen Grün. Hier wird sortiert, was zusammengehört, und Blume für Blume ein Wort gelegt.',
      outdoor: ['Pflück fünf verschiedene Blumen auf einer Wiese, wo es erlaubt ist.', 'Such eine Blume, die so gelb ist wie die Sonne.', 'Leg dich in eine Wiese und riech an den Blüten um dich herum.', 'Zähl die weißen Blütenblätter einer Margerite, so weit du kommst.'],
      hands: ['Binde aus Gras und Blumen einen kleinen Kranz für dein Handgelenk.', 'Flicht aus drei Wollfäden einen Zopf und steck Blumen hinein.', 'Presse eine Blume zwischen zwei Seiten eines dicken Buchs.'],
      bild: 'Zwei Kinder mit Blumenkränzen, daneben ein dritter Kranz im Gras und ein Korb mit Blüten.' },
    { id: 'wk_so04c', sheet: 'wk_so04', name: 'Das Johanniskraut', acc: 'das Johanniskraut', to: 'zum Johanniskraut', dat: 'dem Johanniskraut',
      unlock: 3, color: '#c9a83a', mix: { brief: 2, raus: 4 },
      intro: 'Am Wegrand blüht das Johanniskraut, gelb wie viele kleine Sonnen. Die Kräuterfrau sammelt es in ihren Korb und schreibt den Kindern Briefe. Lies sie genau und finde heraus, welches Wort nicht zu den anderen passt.',
      outdoor: ['Such am Wegrand eine gelbe Blume und schau sie dir mit einer Lupe an.', 'Halte ein Blatt vom Johanniskraut gegen das Licht. Siehst du die winzigen hellen Punkte?', 'Riech an drei verschiedenen Kräutern im Garten oder auf dem Markt.', 'Folge einem Schmetterling mit den Augen, so lange du kannst.'],
      hands: ['Binde ein kleines Sträußchen aus Kräutern und häng es zum Trocknen auf.', 'Schreib einen kurzen Brief an jemanden, den du gern hast.', 'Mal eine gelbe Blüte mit fünf Blättern und vielen feinen Fäden in der Mitte.'],
      bild: 'Ein Hang voller gelber Johanniskrautblüten, ein Korb, die Kräuterfrau, eine Laterne und ein Schmetterling.' },
    { id: 'wk_so04d', sheet: 'wk_so04', name: 'Der Rosenbogen', acc: 'den Rosenbogen', to: 'zum Rosenbogen', dat: 'dem Rosenbogen',
      unlock: 5, color: '#b0506a', mix: { malen: 3, wortleiter: 3 },
      intro: 'Über dem Weg wölbt sich ein Bogen voller Rosen. Darunter steht eine Bank, und am Abend leuchtet eine Laterne. Hier wird mit Pflanzenfarben gemalt, und Wörter klettern wie Rosenranken eine Leiter hinauf.',
      outdoor: ['Riech an einer Rose. Duftet jede Rose gleich?', 'Such eine Ranke, die an etwas hinaufklettert, und folge ihr mit dem Finger.', 'Setz dich auf eine Bank und schau eine Weile, wer vorbeikommt.', 'Geh unter einem Bogen hindurch: unter einem Tor, einer Brücke oder zwei erhobenen Armen.'],
      hands: ['Mal mit Wasserfarben eine Rose: zuerst ein zartes Rosa, dann ein dunkles Rot in die Mitte.', 'Biege aus einem Weidenzweig einen kleinen Bogen und schmücke ihn mit Blüten.', 'Füll getrocknete Rosenblätter in ein kleines Säckchen aus Stoff.'],
      bild: 'Ein Bogen voller roter und rosa Rosen, darunter eine Holzbank, daneben eine Laterne.' }
  );

  /* ----- Das Johannifeuer: Lückensätze und Gespräche ----- */
  add('luecke', 'wk_so04a', [
    { s: 'Das _ ist heiß.', ok: 'Feuer', no: ['Feder', 'Futter'] },
    { s: 'Wir singen ein _.', ok: 'Lied', no: ['Lid', 'Liege'] },
    { s: 'Die _ fliegen hoch.', ok: 'Funken', no: ['Fenster', 'Pfannen'] },
    { s: 'Wir sitzen im _.', ok: 'Kreis', no: ['Kreide', 'Reis'] },
    { s: 'Hanne legt _ nach.', ok: 'Holz', no: ['Hals', 'Hose'] }
  ], [
    { s: 'Um Johanni sind die Tage am _.', ok: 'längsten', no: ['lautesten', 'kältesten'] },
    { s: 'Wir halten uns an den _ und singen.', ok: 'Händen', no: ['Hunden', 'Wänden'] },
    { s: 'Die Funken steigen bis zu den _.', ok: 'Sternen', no: ['Steinen', 'Stiefeln'] },
    { s: 'Jeder darf einen Wunsch ins Feuer _.', ok: 'flüstern', no: ['flicken', 'füttern'] },
    { s: 'Die Glut leuchtet rot wie eine _.', ok: 'Rose', no: ['Hose', 'Dose'] }
  ], [
    { s: 'Wenn das Feuer kleiner wird, bleibt nur noch die rote _ übrig.', ok: 'Glut', no: ['Gut', 'Flut'] },
    { s: 'Vor dem Anzünden schichten die Großen das Holz wie ein spitzes _ auf.', ok: 'Zelt', no: ['Zettel', 'Salz'] },
    { s: 'Am Ende des Abends gießt der Bauer einen Eimer _ über die Glut.', ok: 'Wasser', no: ['Messer', 'Wetter'] },
    { s: 'Die Kinder tragen Kränze aus Sommerblumen auf dem _.', ok: 'Kopf', no: ['Knopf', 'Topf'] },
    { s: 'Johanni ist ein Fest mitten im Sommer, genau ein halbes Jahr vor _.', ok: 'Weihnachten', no: ['Weidenkätzchen', 'Wanderschuhen'] }
  ]);
  add('dialog', 'wk_so04a', [
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Bauer', e: '👨‍🌾' }], lines: [{ s: 'Darf ich Holz bringen?', f: 0 }, { s: 'Ja, aber nur trockenes.', f: 1 }] },
    { figs: [{ t: 'Mutter', e: '👩' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Komm, es ist schon spät.', f: 0 }, { s: 'Noch ein Lied, bitte!', f: 1 }] },
    { figs: [{ t: 'Hund', e: '🐕' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Bleib hier bei mir, Hund.', f: 1 }, { s: 'Wuff!', f: 0 }] },
    { figs: [{ t: 'Oma', e: '👵' }, { t: 'Till', e: '👦' }], lines: [{ s: 'Hier ist dein Kranz, Till.', f: 0 }, { s: 'Danke, Oma! Der ist schön.', f: 1 }] },
    { figs: [{ t: 'Bäuerin', e: '👩‍🌾' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Ist das Feuer heiß?', f: 1 }, { s: 'Ja, sehr. Bleib im Kreis.', f: 0 }] }
  ], [
    { figs: [{ t: 'Bäuerin', e: '👩‍🌾' }, { t: 'Till', e: '👦' }], lines: [{ s: 'Wer hat das viele Holz gesammelt?', f: 0 }, { s: 'Das war ich! Den ganzen Nachmittag.', f: 1 }, { s: 'Dann darfst du mir beim Anzünden helfen.', f: 0 }] },
    { figs: [{ t: 'Marei', e: '👧' }, { t: 'Opa', e: '👴' }], lines: [{ s: 'Warum feiern wir Johanni, Opa?', f: 0 }, { s: 'Weil die Sonne jetzt am höchsten steht.', f: 1 }, { s: 'Und danach wird es wieder früher dunkel?', f: 0 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Geiger', e: '🎻' }], lines: [{ s: 'Spielst du uns ein Tanzlied?', f: 0 }, { s: 'Gern. Fasst euch an den Händen!', f: 1 }, { s: 'Wir stehen schon im Kreis.', f: 0 }] },
    { figs: [{ t: 'Mutter', e: '👩' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Mir ist ein Funke auf den Ärmel geflogen!', f: 1 }, { s: 'Zeig her. Er ist schon aus.', f: 0 }, { s: 'Zum Glück! Ich setze mich weiter weg.', f: 1 }] }
  ], [
    { figs: [{ t: 'Bäuerin Hanne', e: '👩‍🌾' }, { t: 'Till', e: '👦' }], lines: [{ s: 'Jeder darf heute einen Wunsch ins Feuer flüstern.', f: 0 }, { s: 'Muss ich ihn laut sagen?', f: 1 }, { s: 'Nein, ein Wunsch bleibt dein Geheimnis.', f: 0 }, { s: 'Dann flüstere ich ganz leise.', f: 1 }] },
    { figs: [{ t: 'Opa', e: '👴' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Als ich so alt war wie du, haben wir auch Kränze gebunden.', f: 0 }, { s: 'Aus welchen Blumen denn, Opa?', f: 1 }, { s: 'Aus Kornblumen, Margeriten und Johanniskraut.', f: 0 }, { s: 'Das sind ja die gleichen wie heute!', f: 1 }] },
    { figs: [{ t: 'Bauer', e: '👨‍🌾' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Das Feuer ist heruntergebrannt. Holst du mir den Eimer?', f: 0 }, { s: 'Hier ist er, bis oben voll mit Wasser.', f: 1 }, { s: 'Danke. Hörst du, wie die Glut zischt?', f: 0 }, { s: 'Jetzt ist sie ganz schwarz und kalt.', f: 1 }] },
    { figs: [{ t: 'Fuchs', e: '🦊' }, { t: 'Eule', e: '🦉' }], lines: [{ s: 'Was leuchtet dort unten so hell auf dem Hügel?', f: 0 }, { s: 'Die Menschen feiern Johanni mit einem Feuer.', f: 1 }, { s: 'Dann bleibe ich heute Nacht lieber in meinem Bau.', f: 0 }, { s: 'Ich schaue von meinem Ast aus zu.', f: 1 }] }
  ]);

  /* ----- Der Blumenkranz: Sortieren und Wörter legen ----- */
  add('sortier', 'wk_so04b', [
    { cats: [{ t: 'Blumen', e: '🌼' }, { t: 'Tiere', e: '🐾' }],
      words: [{ w: 'Rose', c: 0 }, { w: 'Mohn', c: 0 }, { w: 'Nelke', c: 0 }, { w: 'Biene', c: 1 }, { w: 'Käfer', c: 1 }, { w: 'Hase', c: 1 }] },
    { cats: [{ t: 'Rot', e: '🍒' }, { t: 'Gelb', e: '🍋' }],
      words: [{ w: 'Mohn', c: 0 }, { w: 'Erdbeere', c: 0 }, { w: 'Kirsche', c: 0 }, { w: 'Zitrone', c: 1 }, { w: 'Butter', c: 1 }, { w: 'Küken', c: 1 }] },
    { cats: [{ t: 'Im Kranz', e: '💐' }, { t: 'Am Feuer', e: '🔥' }],
      words: [{ w: 'Blume', c: 0 }, { w: 'Band', c: 0 }, { w: 'Gras', c: 0 }, { w: 'Holz', c: 1 }, { w: 'Funken', c: 1 }, { w: 'Glut', c: 1 }] },
    { cats: [{ t: 'Tag', e: '☀️' }, { t: 'Nacht', e: '🌙' }],
      words: [{ w: 'Sonne', c: 0 }, { w: 'Mittag', c: 0 }, { w: 'Biene', c: 0 }, { w: 'Mond', c: 1 }, { w: 'Eule', c: 1 }, { w: 'Sterne', c: 1 }] }
  ], [
    { cats: [{ t: 'Zum Binden', e: '💐' }, { t: 'Zum Essen', e: '🍞' }],
      words: [{ w: 'Margerite', c: 0 }, { w: 'Kornblume', c: 0 }, { w: 'Efeu', c: 0 }, { w: 'Bast', c: 0 }, { w: 'Brot', c: 1 }, { w: 'Kirschen', c: 1 }, { w: 'Butter', c: 1 }, { w: 'Käse', c: 1 }] },
    { cats: [{ t: 'Wächst auf der Wiese', e: '🌱' }, { t: 'Fliegt über die Wiese', e: '🦋' }],
      words: [{ w: 'Klee', c: 0 }, { w: 'Gras', c: 0 }, { w: 'Margerite', c: 0 }, { w: 'Sauerampfer', c: 0 }, { w: 'Biene', c: 1 }, { w: 'Hummel', c: 1 }, { w: 'Schmetterling', c: 1 }, { w: 'Schwalbe', c: 1 }] },
    { cats: [{ t: 'Feuer', e: '🔥' }, { t: 'Wasser', e: '💧' }],
      words: [{ w: 'Funken', c: 0 }, { w: 'Flamme', c: 0 }, { w: 'Glut', c: 0 }, { w: 'Rauch', c: 0 }, { w: 'Welle', c: 1 }, { w: 'Tropfen', c: 1 }, { w: 'Pfütze', c: 1 }, { w: 'Quelle', c: 1 }] },
    { cats: [{ t: 'Sommer', e: '☀️' }, { t: 'Winter', e: '❄️' }],
      words: [{ w: 'Johanni', c: 0 }, { w: 'Kirschen', c: 0 }, { w: 'Badesee', c: 0 }, { w: 'Heuernte', c: 0 }, { w: 'Schlitten', c: 1 }, { w: 'Schneemann', c: 1 }, { w: 'Advent', c: 1 }, { w: 'Eiszapfen', c: 1 }] }
  ], [
    { cats: [{ t: 'Blumen', e: '🌼' }, { t: 'Kräuter', e: '🌿' }, { t: 'Bäume', e: '🌳' }],
      words: [{ w: 'Kornblume', c: 0 }, { w: 'Mohnblume', c: 0 }, { w: 'Thymian', c: 1 }, { w: 'Petersilie', c: 1 }, { w: 'Schnittlauch', c: 1 }, { w: 'Linde', c: 2 }, { w: 'Eiche', c: 2 }, { w: 'Birke', c: 2 }] },
    { cats: [{ t: 'Morgen', e: '🌅' }, { t: 'Mittag', e: '☀️' }, { t: 'Abend', e: '🌇' }],
      words: [{ w: 'Morgentau', c: 0 }, { w: 'Hahnenschrei', c: 0 }, { w: 'Frühstück', c: 0 }, { w: 'Mittagessen', c: 1 }, { w: 'Mittagshitze', c: 1 }, { w: 'Abendrot', c: 2 }, { w: 'Abendlied', c: 2 }, { w: 'Sonnenuntergang', c: 2 }] },
    { cats: [{ t: 'Feuer', e: '🔥' }, { t: 'Kranz', e: '💐' }, { t: 'Lied', e: '🎵' }],
      words: [{ w: 'Holz', c: 0 }, { w: 'Glut', c: 0 }, { w: 'Funken', c: 0 }, { w: 'Blüten', c: 1 }, { w: 'Bänder', c: 1 }, { w: 'Efeu', c: 1 }, { w: 'Strophe', c: 2 }, { w: 'Melodie', c: 2 }] },
    { cats: [{ t: 'Vögel', e: '🐦' }, { t: 'Käfer', e: '🐞' }, { t: 'Schmetterlinge', e: '🦋' }],
      words: [{ w: 'Amsel', c: 0 }, { w: 'Lerche', c: 0 }, { w: 'Maikäfer', c: 1 }, { w: 'Marienkäfer', c: 1 }, { w: 'Mistkäfer', c: 1 }, { w: 'Zitronenfalter', c: 2 }, { w: 'Tagpfauenauge', c: 2 }, { w: 'Kohlweißling', c: 2 }] }
  ]);
  add('legen', 'wk_so04b', [
    { w: 'Rose', e: '🌹' }, { w: 'Klee', e: '☘️' }, { w: 'Band', e: '🎀' }, { w: 'Hut', e: '👒' }, { w: 'Gras', e: '🌱' }
  ], [
    { w: 'Blume', e: '🌼' }, { w: 'Blüte', e: '🌸' }, { w: 'Krone', e: '👑' }, { w: 'Biene', e: '🐝' }, { w: 'Kranz', e: '💐' }
  ], [
    { w: 'Mar|ge|ri|te', e: '🌼', decoy: 'n' }, { w: 'Korn|blu|me', decoy: 'p' }, { w: 'Schlei|fe', e: '🎀', decoy: 'v' },
    { w: 'Blu|men|kranz', e: '💐', decoy: 's' }, { w: 'Som|mer|blu|me', e: '🌻', decoy: 'n' }
  ]);

  /* ----- Das Johanniskraut: Briefe und „Was passt nicht?“ ----- */
  add('brief', 'wk_so04c', [
    { from: 'Die Kräuterfrau', text: 'Hallo {name}! Komm morgen zum Weg. Bring einen Korb mit. Deine Kräuterfrau',
      qs: [{ q: 'Was soll {name} mitbringen?', opts: ['einen Korb', 'einen Hut', 'ein Buch'], ok: 0 }] },
    { from: 'Marei', text: 'Hallo {name}! Ich binde heute einen Kranz. Hilfst du mir? Deine Marei',
      qs: [{ q: 'Was bindet Marei?', opts: ['einen Strauß', 'einen Kranz', 'einen Zopf'], ok: 1 }] },
    { from: 'Till', text: 'Hallo {name}! Am Abend brennt das Feuer. Ich hole dich ab. Dein Till',
      qs: [{ q: 'Wann brennt das Feuer?', opts: ['am Morgen', 'am Mittag', 'am Abend'], ok: 2 }] },
    { from: 'Der Schmetterling', text: 'Hallo {name}! Ich sitze auf dem gelben Kraut. Hier ist es warm. Dein Falter',
      qs: [{ q: 'Wo sitzt der Schmetterling?', opts: ['auf dem gelben Kraut', 'auf dem Dach', 'im Korb'], ok: 0 }] }
  ], [
    { from: 'Bäuerin Hanne', text: 'Liebe Kinder! Am Johannitag ist das Kraut am schönsten. Pflückt bitte nur die Blüten oben. Die Wurzeln bleiben in der Erde. Eure Hanne',
      qs: [{ q: 'Was sollen die Kinder pflücken?', opts: ['die Wurzeln', 'die Blüten oben', 'die Blätter unten'], ok: 1 }] },
    { from: 'Die Kräuterfrau', text: 'Hallo {name}! Ich koche heute Tee aus Johanniskraut und Minze. Komm um drei Uhr in meine Hütte. Bring deine Tasse mit! Deine Kräuterfrau',
      qs: [{ q: 'Wann soll {name} kommen?', opts: ['um zwei Uhr', 'um drei Uhr', 'um vier Uhr'], ok: 1 }, { q: 'Was soll {name} mitbringen?', opts: ['einen Teller', 'eine Tasse', 'einen Löffel'], ok: 1 }] },
    { from: 'Till', text: 'Hallo {name}! Ich habe einen Schmetterling gesehen. Er war gelb wie eine Zitrone. Marei sagt, er heißt Zitronenfalter. Dein Till',
      qs: [{ q: 'Welche Farbe hatte der Schmetterling?', opts: ['blau', 'rot', 'gelb'], ok: 2 }] },
    { from: 'Oma', text: 'Hallo {name}! In meinem Garten blühen jetzt die Rosen. Komm am Sonntag und pflück dir welche für deinen Kranz. Deine Oma',
      qs: [{ q: 'Was blüht in Omas Garten?', opts: ['die Rosen', 'die Tulpen', 'die Astern'], ok: 0 }, { q: 'Wann soll {name} kommen?', opts: ['am Montag', 'am Sonntag', 'am Freitag'], ok: 1 }] }
  ], [
    { from: 'Die Kräuterfrau', text: 'Hallo {name}! Weißt du, warum das Johanniskraut so heißt? Es blüht um den Johannitag, mitten im Sommer. Wenn man eine Blüte zwischen den Fingern zerreibt, werden die Finger rot. Früher hat man daraus ein rotes Öl gemacht. Probier es aus, wenn du eine Blüte findest! Deine Kräuterfrau',
      qs: [{ q: 'Wann blüht das Johanniskraut?', opts: ['um Ostern', 'um den Johannitag', 'im Herbst'], ok: 1 }, { q: 'Welche Farbe bekommen die Finger?', opts: ['gelb', 'grün', 'rot'], ok: 2 }] },
    { from: 'Marei', text: 'Hallo {name}! Mein Kranz ist fertig. Ich habe Margeriten, Kornblumen und drei Rosen hineingebunden. Die Rosen sind von Oma. Leider ist eine Kornblume schon welk. Heute Abend trage ich den Kranz am Feuer. Deine Marei',
      qs: [{ q: 'Von wem sind die Rosen?', opts: ['von Till', 'von Oma', 'von Hanne'], ok: 1 }, { q: 'Welche Blume ist schon welk?', opts: ['eine Rose', 'eine Margerite', 'eine Kornblume'], ok: 2 }] },
    { from: 'Der Zitronenfalter', text: 'Hallo {name}! Ich bin schon alt für einen Schmetterling. Den ganzen Winter habe ich unter einem Blatt geschlafen, ganz ohne Decke. Jetzt im Sommer trinke ich Nektar aus den Blüten. Am liebsten aus den gelben. Dein Falter',
      qs: [{ q: 'Wo hat der Falter im Winter geschlafen?', opts: ['in einer Höhle', 'unter einem Blatt', 'in einem Haus'], ok: 1 }, { q: 'Was trinkt er im Sommer?', opts: ['Nektar', 'Wasser', 'Milch'], ok: 0 }] },
    { from: 'Bäuerin Hanne', text: 'Liebe Kinder! Morgen trocknen wir die Kräuter. Bindet sie zu kleinen Sträußen und hängt sie kopfüber auf den Dachboden. Dort ist es warm und dunkel. In drei Wochen sind sie trocken, und im Winter kochen wir daraus Tee. Eure Hanne',
      qs: [{ q: 'Wo werden die Kräuter aufgehängt?', opts: ['im Keller', 'auf dem Dachboden', 'in der Küche'], ok: 1 }, { q: 'Wie lange müssen sie trocknen?', opts: ['drei Tage', 'drei Wochen', 'drei Monate'], ok: 1 }, { q: 'Was wird im Winter daraus gekocht?', opts: ['Tee', 'Suppe', 'Marmelade'], ok: 0 }] }
  ]);
  add('raus', 'wk_so04c', [
    { words: ['Rose', 'Mohn', 'Nelke', 'Hose'], odd: 3, why: 'Die anderen sind Blumen.' },
    { words: ['gelb', 'rot', 'blau', 'groß'], odd: 3, why: 'Die anderen sind Farben.' },
    { words: ['Korb', 'Biene', 'Käfer', 'Falter'], odd: 0, why: 'Die anderen sind Tiere.' },
    { words: ['Sonne', 'Feuer', 'Kerze', 'Schnee'], odd: 3, why: 'Die anderen sind warm und hell.' },
    { words: ['Kranz', 'Ring', 'Reifen', 'Stock'], odd: 3, why: 'Die anderen sind rund.' }
  ], [
    { words: ['Margerite', 'Kornblume', 'Löwenzahn', 'Brennholz'], odd: 3, why: 'Die anderen sind Pflanzen mit Blüten.' },
    { words: ['singen', 'tanzen', 'schlafen', 'klatschen'], odd: 2, why: 'Die anderen tut man, wenn man fröhlich feiert.' },
    { words: ['Kamille', 'Minze', 'Salbei', 'Kiesel'], odd: 3, why: 'Die anderen sind Kräuter.' },
    { words: ['Hummel', 'Biene', 'Wespe', 'Schnecke'], odd: 3, why: 'Die anderen können fliegen.' },
    { words: ['Tee', 'Saft', 'Milch', 'Brot'], odd: 3, why: 'Die anderen kann man trinken.' }
  ], [
    { words: ['Johanniskraut', 'Kamille', 'Ringelblume', 'Kieselstein'], odd: 3, why: 'Die anderen sind Pflanzen, aus denen man Tee oder Salbe macht.' },
    { words: ['Zitronenfalter', 'Tagpfauenauge', 'Kohlweißling', 'Marienkäfer'], odd: 3, why: 'Die anderen sind Schmetterlinge. Der Marienkäfer ist ein Käfer.' },
    { words: ['pflücken', 'sammeln', 'trocknen', 'schwimmen'], odd: 3, why: 'Die anderen tut die Kräuterfrau mit ihren Kräutern.' },
    { words: ['Blütenblatt', 'Stängel', 'Wurzel', 'Schneeflocke'], odd: 3, why: 'Die anderen sind Teile einer Pflanze.' },
    { words: ['Sonnenblume', 'Löwenzahn', 'Johanniskraut', 'Kornblume'], odd: 3, why: 'Die anderen blühen gelb. Die Kornblume ist blau.' }
  ]);

  /* ----- Der Rosenbogen: Malen und Wortleiter ----- */
  add('malen', 'wk_so04d', [
    { steps: [{ s: 'Mal die Blume rosa.', obj: 'blume', color: 'rosa' }] },
    { steps: [{ s: 'Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }] },
    { steps: [{ s: 'Mal die Sonne gelb.', obj: 'sonne', color: 'gelb' }] },
    { steps: [{ s: 'Mal das Herz rot.', obj: 'herz', color: 'rot' }] },
    { steps: [{ s: 'Mal den Vogel braun.', obj: 'vogel', color: 'braun' }] }
  ], [
    { steps: [{ s: 'Die Rose ist rot. Mal die Blume rot.', obj: 'blume', color: 'rot' }, { s: 'Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }] },
    { steps: [{ s: 'Am Abend ist die Sonne orange. Mal sie an.', obj: 'sonne', color: 'orange' }, { s: 'Mal die Kerze gelb.', obj: 'kerze', color: 'gelb' }] },
    { steps: [{ s: 'Ein Falter fliegt zur Rose. Mal ihn gelb.', obj: 'schmetterling', color: 'gelb' }, { s: 'Mal die Blume rosa.', obj: 'blume', color: 'rosa' }] },
    { steps: [{ s: 'Mal das Tuch auf der Bank blau.', obj: 'tuch', color: 'blau' }, { s: 'Mal das Herz rosa.', obj: 'herz', color: 'rosa' }] }
  ], [
    { steps: [{ s: 'Die Heckenrose blüht zartrosa. Mal die Blume rosa.', obj: 'blume', color: 'rosa' }, { s: 'Ihre Blätter sind dunkelgrün. Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }, { s: 'Über dem Bogen geht der Mond auf. Mal ihn gelb.', obj: 'mond', color: 'gelb' }] },
    { steps: [{ s: 'Mal den Schmetterling nicht gelb, sondern blau.', obj: 'schmetterling', color: 'blau' }, { s: 'Die Sonne geht unter und leuchtet orange. Mal sie an.', obj: 'sonne', color: 'orange' }, { s: 'Mal das Tuch lila wie Lavendel.', obj: 'tuch', color: 'lila' }] },
    { steps: [{ s: 'Ein Rotkehlchen sitzt auf dem Bogen. Seine Brust ist orange. Mal den Vogel orange.', obj: 'vogel', color: 'orange' }, { s: 'Mal das Herz rot wie eine Rose.', obj: 'herz', color: 'rot' }, { s: 'Mal den Baum hinter der Bank grün.', obj: 'baum', color: 'gruen' }] },
    { steps: [{ s: 'Am Nachbarbaum hängt ein Apfel. Er ist noch nicht reif. Mal ihn grün.', obj: 'apfel', color: 'gruen' }, { s: 'Mal die Kerze in der Laterne gelb.', obj: 'kerze', color: 'gelb' }, { s: 'Der Abendhimmel ist lila. Mal das Tuch in derselben Farbe.', obj: 'tuch', color: 'lila' }] }
  ]);
  add('wortleiter', 'wk_so04d', [
    { start: { w: 'Hand', e: '✋' }, steps: [{ w: 'Band', e: '🎀' }, { w: 'Sand', e: '🏖️' }] },
    { start: { w: 'Maus', e: '🐭' }, steps: [{ w: 'Haus', e: '🏠' }] },
    { start: { w: 'Kahn', e: '🛶' }, steps: [{ w: 'Hahn', e: '🐓' }, { w: 'Zahn', e: '🦷' }] },
    { start: { w: 'Nase', e: '👃' }, steps: [{ w: 'Hase', e: '🐇' }, { w: 'Vase', e: '🏺' }] },
    { start: { w: 'Bad', e: '🛁' }, steps: [{ w: 'Rad', e: '🚲' }] }
  ], [
    { start: { w: 'Rose', e: '🌹' }, steps: [{ w: 'Hose', e: '👖' }, { w: 'Dose', e: '🥫' }] },
    { start: { w: 'Mond', e: '🌙' }, steps: [{ w: 'Mund', e: '👄' }, { w: 'Hund', e: '🐕' }] },
    { start: { w: 'Löwe', e: '🦁' }, steps: [{ w: 'Möwe', e: '🐦' }] },
    { start: { w: 'Katze', e: '🐈' }, steps: [{ w: 'Tatze', e: '🐾' }] },
    { start: { w: 'Kuss', e: '💋' }, steps: [{ w: 'Nuss', e: '🌰' }] }
  ], [
    { start: { w: 'Welle', e: '🌊' }, steps: [{ w: 'Wolle', e: '🧶' }, { w: 'Wolke', e: '☁️' }] },
    { start: { w: 'Hund', e: '🐕' }, steps: [{ w: 'Hand', e: '✋' }, { w: 'Wand', e: '🧱' }, { w: 'Wind', e: '🌬️' }] },
    { start: { w: 'Wurm', e: '🐛' }, steps: [{ w: 'Turm', e: '🏰' }] },
    { start: { w: 'Tanne', e: '🌲' }, steps: [{ w: 'Wanne', e: '🛁' }] },
    { start: { w: 'Mais', e: '🌽' }, steps: [{ w: 'Maus', e: '🐭' }, { w: 'Haus', e: '🏠' }] }
  ]);

  C.story.push(
    { id: 'wk_so04k1', sheet: 'wk_so04', title: 'Kränze für alle', need: 0,
      text: 'Am Johannimorgen ist die Wiese voller Blumen, und der Tau glitzert noch auf den Blüten. Marei hat einen großen Korb mitgebracht. {name} pflückt Margeriten, und Till sammelt Kornblumen, so blau wie der Himmel. Am Rosenbogen sitzt Oma und zeigt, wie man die Stiele fest umwickelt. Eine Blume, ein Faden, noch eine Blume. Bis zum Mittag hat jedes Kind einen Kranz. Nur das Johanniskraut fehlt noch. Das wächst oben am Hang, gelb wie kleine Sonnen.' },
    { id: 'wk_so04k2', sheet: 'wk_so04', title: 'Das Feuer auf dem Hügel', need: 4,
      text: 'Als es dämmert, zündet Bäuerin Hanne das Johannifeuer an. Die Funken fliegen hoch, und alle fassen sich an den Händen. Sie singen und gehen langsam im Kreis um die Flammen. „Jetzt darf jeder einen Wunsch ins Feuer flüstern“, sagt Hanne. Till flüstert so leise, dass nicht einmal {name} es hört. Später, als nur noch die Glut leuchtet, zieht Marei einen gelben Zweig aus ihrem Kranz. Sie legt das Johanniskraut zwischen zwei Seiten in ihr Buch. Wenn es trocken ist, kommt es ins Sommerglas, zur Eulenfeder und zum Kleeblatt.' }
  );
})(window.L = window.L || {});
