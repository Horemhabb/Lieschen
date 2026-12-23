/* Sommer, Woche 10 (3. – 9. August): Beim Imker: Honig schleudern.
 * Orte: Bienenstöcke (wer, fehler), Honigschleuder (folge, schlange), Honigstand (luecke, minibuch),
 * Bienenweide (malen, wortsuche). Aufgaben-ids: <ort>_<form><stufe><nummer>; neue Aufgaben nur hinten anhängen.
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

  C.sheets.push({ id: 'wk_so10', name: 'Beim Imker: Honig schleudern', book: 'Sommer', season: 'sommer', week: 10, color: '#c99a3a' });
  C.wochen.wk_so10 = {
    thema: 'Beim Imker: Honig schleudern',
    gruss: 'Diese Woche schleudert der Imker den Honig. Golden fließt er aus der Trommel in die Gläser. Komm mit, aber leise: Die Bienen sind fleißig.',
    vorschau: 'Bald holt der Imker die Waben aus den Kästen. Dann fließt der Honig golden in die Gläser.',
    spruch: ['Von Blüte zu Blüte, so weit und so fein,', 'sammeln die Bienen den Sonnenschein.', 'Sie tragen ihn heim in ihr wächsernes Haus,', 'der Imker schleudert ihn golden heraus.'],
    fund: { e: '🍯', t: 'Wabenstück' },
    szene: 'Heißer Augusttag beim Imker: vorn drei bunte Bienenkästen und der Imker im Schleierhut, in der Mitte die glänzende Honigschleuder mit einem Tisch voller Gläser, rechts ein Honigstand mit gestreiftem Dach und Sonnenblumen, hinten die Bienenweide mit Mohn, Kornblumen und einem alten Bienenkorb aus Stroh.'
  };

  C.places.push(
    { id: 'wk_so10a', sheet: 'wk_so10', name: 'Die Bienenstöcke', acc: 'die Bienenstöcke', to: 'zu den Bienenstöcken', dat: 'den Bienenstöcken',
      unlock: 0, color: '#b88a3c', mix: { wer: 3, fehler: 3 },
      intro: 'Drei bunte Kästen stehen am Rand der Wiese. Darin wohnen viele tausend Bienen. Imker Jost trägt einen Hut mit Schleier und bewegt sich ganz ruhig. Lies genau: Wer ist gemeint, und welches Wort hat sich verirrt?',
      outdoor: ['Schau einer Biene zu, wie sie in eine Blüte krabbelt. Halte Abstand und bleib ganz ruhig.', 'Such eine Blüte, auf der gerade eine Biene sitzt. Welche Farbe hat sie?', 'Hör an einem Blumenbeet ganz still zu: Summt es?', 'Geh ganz langsam und ruhig wie der Imker, zehn Schritte lang.'],
      hands: ['Mal drei Bienenkästen in verschiedenen Farben.', 'Knete aus gelbem Wachs eine kleine Biene mit Streifen.', 'Bau aus Bauklötzen ein Haus mit einem kleinen Flugloch.'],
      bild: 'Drei bunte Bienenkästen auf der Wiese, davor fliegende Bienen, daneben der Imker mit Schleierhut.' },
    { id: 'wk_so10b', sheet: 'wk_so10', name: 'Die Honigschleuder', acc: 'die Honigschleuder', to: 'zur Honigschleuder', dat: 'der Honigschleuder',
      unlock: 1, color: '#9a8a6a', mix: { folge: 3, schlange: 3 },
      intro: 'In der Mitte steht eine große, glänzende Trommel. Jost stellt die Waben hinein und dreht die Kurbel. Erst brummt es leise, dann fließt der Honig. Hier geschieht eins nach dem anderen, und die Wörter kleben zusammen wie Honig.',
      outdoor: ['Dreh dich auf einer Wiese einmal langsam und einmal schnell im Kreis.', 'Such etwas, das sich dreht: ein Rad, eine Kurbel oder ein Windrad.', 'Probier einen Löffel Honig und sag, wonach er schmeckt.', 'Lass einen Tropfen Wasser und einen Tropfen Honig über einen Teller laufen. Welcher ist schneller?'],
      hands: ['Dreh einen Kreisel und schau, wie lange er sich dreht.', 'Mal mit goldgelber Farbe einen dicken Tropfen Honig.', 'Kleb sechs Sechsecke aus Papier zu einer kleinen Wabe zusammen.'],
      bild: 'Eine große Honigschleuder aus Metall, darunter ein kleines Glas, daneben ein Tisch mit Honiggläsern und ein Kind.' },
    { id: 'wk_so10c', sheet: 'wk_so10', name: 'Der Honigstand', acc: 'den Honigstand', to: 'zum Honigstand', dat: 'dem Honigstand',
      unlock: 3, color: '#d0a040', mix: { luecke: 3, minibuch: 3 },
      intro: 'Unter dem gestreiften Dach stehen die Gläser in einer Reihe: hell, golden und dunkel. Jeder Honig schmeckt nach anderen Blüten. Hier füllen wir Lücken mit dem passenden Wort und blättern in kleinen Honigbüchern.',
      outdoor: ['Schau beim Einkaufen, wie viele verschiedene Sorten Honig es gibt.', 'Frag jemanden, welcher Honig ihm am besten schmeckt.', 'Such einen Baum oder Strauch, an dem gerade Bienen summen.', 'Stell draußen ein Schälchen Wasser mit einem Stein darin auf. So können Bienen trinken.'],
      hands: ['Mal ein Schild für ein Honigglas mit einer Biene darauf.', 'Bau aus einer Kiste und einem Tuch einen kleinen Verkaufsstand.', 'Stell drei Gläser mit Saft, Tee und Wasser von hell nach dunkel in eine Reihe.'],
      bild: 'Ein Honigstand mit gelb-weiß gestreiftem Dach, darauf Gläser von hell bis dunkel, davor zwei Leute und hohe Sonnenblumen.' },
    { id: 'wk_so10d', sheet: 'wk_so10', name: 'Die Bienenweide', acc: 'die Bienenweide', to: 'zur Bienenweide', dat: 'der Bienenweide',
      unlock: 5, color: '#8a9a5a', mix: { malen: 3, wortsuche: 3 },
      intro: 'Hinter dem Hof blüht eine bunte Wiese nur für die Bienen: Mohn, Kornblumen und Margeriten. Mittendrin steht ein alter Korb aus Stroh. Hier malen wir die Weide bunt und suchen versteckte Wörter.',
      outdoor: ['Such fünf Blüten in fünf verschiedenen Farben.', 'Schau, welche Blumen die Bienen am liebsten besuchen.', 'Leg dich an den Rand einer Blumenwiese und hör dem Summen zu.', 'Säe mit einem Erwachsenen ein paar Blumensamen an einem freien Fleck.'],
      hands: ['Mal eine Bienenweide mit vielen bunten Tupfen.', 'Flicht aus Wollfäden einen kleinen Zopf und leg ihn zu einem Körbchen.', 'Leg aus Blütenblättern eine Sonne auf ein Blatt Papier.'],
      bild: 'Eine bunte Blumenwiese mit Mohn, Kornblumen und Margeriten, dazwischen ein alter Bienenkorb aus Stroh, Bienen und ein Schmetterling.' }
  );

  /* ---- a: Die Bienenstöcke ---- */
  add('wer', 'wk_so10a', [
    { s: 'Die Biene fliegt zur Blüte. *Sie* sammelt Nektar.', opts: [{ t: 'Biene', e: '🐝' }, { t: 'Blüte', e: '🌸' }], ok: 0 },
    { s: 'Der Imker öffnet den Kasten. *Er* trägt einen Hut.', opts: [{ t: 'Kasten', e: '📦' }, { t: 'Imker', e: '👨‍🌾' }], ok: 1 },
    { s: 'Das Kind sieht die Biene. *Es* bleibt ganz ruhig.', opts: [{ t: 'Kind', e: '🧒' }, { t: 'Biene', e: '🐝' }], ok: 0 },
    { s: 'Jost hebt die Wabe hoch. *Sie* glänzt golden.', opts: [{ t: 'Jost', e: '👨‍🌾' }, { t: 'Wabe', e: '🍯' }], ok: 1 },
    { s: 'Die Hummel ist dick und rund. *Sie* brummt laut.', opts: [{ t: 'Hummel', e: '🐝' }, { t: 'Blume', e: '🌼' }], ok: 0 }
  ], [
    { s: 'Die Biene setzt sich auf die Sonnenblume. *Sie* ist so groß wie ein Teller.', opts: [{ t: 'Biene', e: '🐝' }, { t: 'Sonnenblume', e: '🌻' }], ok: 1 },
    { s: 'Imker Jost gibt Till eine Wabe. *Er* hält sie vorsichtig fest.', opts: [{ t: 'Jost', e: '👨‍🌾' }, { t: 'Till', e: '👦' }], ok: 1 },
    { s: 'Marei sieht eine Biene im Wasser. *Sie* hilft ihr mit einem Blatt heraus.', opts: [{ t: 'Marei', e: '👧' }, { t: 'Biene', e: '🐝' }], ok: 0 },
    { s: 'Der Kasten steht im Schatten des Baumes. *Er* hat ein kleines Flugloch.', opts: [{ t: 'Kasten', e: '📦' }, { t: 'Baum', e: '🌳' }], ok: 0 },
    { s: 'Die Königin legt jeden Tag viele Eier. *Sie* ist die Mutter des ganzen Volkes.', opts: [{ t: 'Wabe', e: '🍯' }, { t: 'Königin', e: '👑' }], ok: 1 }
  ], [
    { s: 'Am Flugloch halten die Bienen Wache. Eine Maus will hinein, aber *sie* lassen sie nicht vorbei.', opts: [{ t: 'Bienen', e: '🐝' }, { t: 'Maus', e: '🐭' }], ok: 0 },
    { s: 'Eine Biene tanzt auf der Wabe, und ihre Schwestern schauen zu. So erfahren *sie*, wo die besten Blüten stehen.', opts: [{ t: 'die tanzende Biene', e: '🐝' }, { t: 'die Schwestern', e: '👀' }], ok: 1 },
    { s: 'Marei schaut in den alten Bienenkorb aus Stroh. *Er* ist schon sehr alt, und früher wohnten Bienen darin.', opts: [{ t: 'Marei', e: '👧' }, { t: 'Bienenkorb', e: '🧺' }], ok: 1 },
    { s: 'Jost reicht Marei einen Löffel. *Sie* darf als Erste vom neuen Honig kosten.', opts: [{ t: 'Jost', e: '👨‍🌾' }, { t: 'Marei', e: '👧' }], ok: 1 },
    { s: 'Im Winter sitzen die Bienen dicht beieinander um die Königin. *Sie* zittern mit den Flügeln und halten sie so warm.', opts: [{ t: 'Bienen', e: '🐝' }, { t: 'Königin', e: '👑' }], ok: 0 }
  ]);
  add('fehler', 'wk_so10a', [
    { s: 'Die Biene summt.', swap: ['Biene', 'Birne'], no: ['Bürste', 'Butter'] },
    { s: 'Der Honig ist süß.', swap: ['Honig', 'Hering'], no: ['Hose', 'Helm'] },
    { s: 'Jost setzt den Hut auf.', swap: ['Hut', 'Hof'], no: ['Hai', 'Heu'] },
    { s: 'Ich esse Honig mit dem Löffel.', swap: ['Löffel', 'Löwen'], no: ['Laden', 'Leiter'] },
    { s: 'Die Wabe ist aus Wachs.', swap: ['Wachs', 'Lachs'], no: ['Wasser', 'Watte'] }
  ], [
    { s: 'Die Bienen fliegen von Blüte zu Blüte.', swap: ['Bienen', 'Bohnen'], no: ['Beine', 'Birnen'] },
    { s: 'Der Imker holt die Waben aus dem Kasten.', swap: ['Waben', 'Raben'], no: ['Wagen', 'Wolken'] },
    { s: 'Die Königin legt viele Eier.', swap: ['Eier', 'Eimer'], no: ['Eulen', 'Eicheln'] },
    { s: 'Der Honig fließt langsam ins Glas.', swap: ['fließt', 'fliegt'], no: ['friert', 'flieht'] },
    { s: 'Im Sommer summt es in den Linden.', swap: ['Linden', 'Kindern'], no: ['Linsen', 'Socken'] }
  ], [
    { s: 'Damit die Bienen ruhig bleiben, bläst der Imker ein wenig Rauch in den Kasten.', swap: ['Rauch', 'Bauch'], no: ['Baum', 'Brei'] },
    { s: 'Für ein einziges Glas Honig fliegen die Bienen zu unzähligen Blüten.', swap: ['Blüten', 'Tüten'], no: ['Bürsten', 'Boten'] },
    { s: 'In der Schleuder dreht sich die Wabe so schnell, dass der Honig herausspritzt.', swap: ['Schleuder', 'Schaukel'], no: ['Schublade', 'Schule'] },
    { s: 'Wenn eine Wabe voll ist, verschließen die Bienen sie mit einem Deckel aus Wachs.', swap: ['Deckel', 'Dackel'], no: ['Dorn', 'Daumen'] },
    { s: 'Im Herbst lässt der Imker den Bienen genug Futter für den langen Winter.', swap: ['Futter', 'Butter'], no: ['Mutter', 'Gitter'] }
  ]);

  /* ---- b: Die Honigschleuder ---- */
  add('folge', 'wk_so10b', [
    { steps: ['Jost holt die Wabe.', 'Er stellt sie in die Trommel.', 'Er dreht die Kurbel.'] },
    { steps: ['Das Glas ist leer.', 'Honig fließt hinein.', 'Das Glas ist voll.'] },
    { steps: ['Die Biene fliegt los.', 'Sie trinkt an der Blüte.', 'Sie fliegt heim.'] },
    { steps: ['Till nimmt einen Löffel.', 'Er taucht ihn in den Honig.', 'Er leckt ihn ab.'] },
    { steps: ['Die Blume blüht.', 'Die Biene holt Nektar.', 'Im Stock wird Honig daraus.'] }
  ], [
    { steps: ['Zuerst holt Jost die vollen Waben aus dem Kasten.', 'Dann kratzt er die Wachsdeckel ab.', 'Danach stellt er die Waben in die Schleuder.'] },
    { steps: ['Jost dreht die Kurbel immer schneller.', 'Der Honig spritzt an die Wand der Trommel.', 'Langsam läuft er nach unten zum Hahn.'] },
    { steps: ['Marei hält ein Sieb unter den Hahn.', 'Jost öffnet den Hahn.', 'Der Honig fließt durch das Sieb in den Eimer.'] },
    { steps: ['Die leeren Waben kommen zurück in den Kasten.', 'Die Bienen putzen sie blitzsauber.', 'Dann bekommen sie ihr Futter für den Winter.'] },
    { steps: ['Am Anfang ist der Honig flüssig.', 'Nach einigen Wochen wird er fest und hell.', 'Im Winter streichen wir ihn aufs Brot.'] }
  ], [
    { steps: ['Den ganzen Sommer sammeln die Bienen Nektar.', 'Im Stock trocknen sie ihn, bis er dick und süß ist.', 'Dann verschließen sie die Zellen mit einem Deckel aus Wachs.', 'Erst jetzt holt der Imker die Waben heraus.'] },
    { steps: ['Jost setzt seinen Schleierhut auf.', 'Er bläst ein wenig Rauch in den Kasten.', 'Ganz langsam hebt er eine Wabe heraus.', 'Mit einer weichen Bürste fegt er die Bienen sanft herunter.'] },
    { steps: ['Der Honig fließt in den großen Eimer.', 'Dort ruht er ein paar Tage.', 'Oben sammelt sich ein feiner weißer Schaum.', 'Jost schöpft ihn ab und füllt den Honig in Gläser.'] },
    { steps: ['Marei klebt auf jedes Glas ein Schild.', 'Till schreibt in schöner Schrift das Wort Sommerhonig darauf.', 'Dann tragen beide die Gläser zum Stand.', 'Dort warten schon die ersten Leute.'] },
    { steps: ['Aus den abgekratzten Wachsdeckeln formt Jost einen Klumpen.', 'Er schmilzt ihn in einem Topf mit Wasser.', 'Das Wachs schwimmt oben und wird beim Abkühlen hart.', 'Im Winter ziehen die Kinder daraus Kerzen.'] }
  ]);
  add('schlange', 'wk_so10b', [
    { s: 'Die Biene summt.' }, { s: 'Der Honig ist gelb.' }, { s: 'Jost dreht die Kurbel.' }, { s: 'Das Glas ist voll.' }, { s: 'Ich mag Honig.' }
  ], [
    { s: 'Der Honig fließt in das Glas.' }, { s: 'Die Bienen fliegen zur Linde.' }, { s: 'Till leckt den Löffel ab.' },
    { s: 'Die Trommel dreht sich schnell.' }, { s: 'Marei hält das Sieb fest.' }
  ], [
    { s: 'Der Imker trägt einen Hut mit Schleier.' }, { s: 'Aus vielen Blüten wird ein Glas Honig.' }, { s: 'Die Waben sind aus weichem Wachs.' },
    { s: 'Im Sommer summt es überall auf der Wiese.' }, { s: 'Wir danken den Bienen für den süßen Honig.' }
  ]);

  /* ---- c: Der Honigstand ---- */
  add('luecke', 'wk_so10c', [
    { s: 'Die Biene macht _.', ok: 'Honig', no: ['Hose', 'Holz'] },
    { s: 'Das Glas ist _.', ok: 'voll', no: ['viel', 'Vogel'] },
    { s: 'Der Honig ist _.', ok: 'süß', no: ['Sand', 'Saal'] },
    { s: 'Ich esse Honig auf _.', ok: 'Brot', no: ['Boot', 'Bett'] },
    { s: 'Im Kasten wohnen die _.', ok: 'Bienen', no: ['Birnen', 'Bänke'] }
  ], [
    { s: 'Der Honig ist in einem _ mit Deckel.', ok: 'Glas', no: ['Gras', 'Gas'] },
    { s: 'Der Honig von der Linde ist ganz _.', ok: 'hell', no: ['hohl', 'heiser'] },
    { s: 'Hanne kauft zwei Gläser _.', ok: 'Honig', no: ['Hunger', 'Hagel'] },
    { s: 'Die Bienen fliegen von _ zu Blüte.', ok: 'Blüte', no: ['Bluse', 'Brille'] },
    { s: 'Mit dem Löffel _ wir den Honig.', ok: 'probieren', no: ['putzen', 'pfeifen'] }
  ], [
    { s: 'Der dunkle Honig kommt aus dem Wald. Dort sammeln die Bienen an den _.', ok: 'Tannen', no: ['Tassen', 'Tanten'] },
    { s: 'Wenn der Honig fest geworden ist, stellt man das Glas in warmes _. Dann wird er wieder flüssig.', ok: 'Wasser', no: ['Wetter', 'Messer'] },
    { s: 'Jeder Honig schmeckt anders, weil die Bienen ihn aus verschiedenen _ holen.', ok: 'Blüten', no: ['Tüten', 'Brüdern'] },
    { s: 'Hanne möchte den Honig verschenken. Sie bindet eine rote _ um das Glas.', ok: 'Schleife', no: ['Schleuder', 'Schlange'] },
    { s: 'Für ein Glas Honig fliegen die Bienen zusammen so weit wie dreimal um die ganze _.', ok: 'Erde', no: ['Ente', 'Ecke'] }
  ]);
  add('minibuch', 'wk_so10c', [
    { title: 'Der Stand', e: '🍯', pages: ['Hier ist ein Stand.', 'Auf dem Stand ist Honig.', 'Hanne kauft ein Glas.'],
      q: { q: 'Was kauft Hanne?', opts: ['ein Glas Honig', 'ein Brot'], ok: 0 } },
    { title: 'Die Biene Summ', e: '🐝', pages: ['Die Biene heißt Summ.', 'Sie fliegt zum Mohn.', 'Dann fliegt sie heim.'],
      q: { q: 'Wohin fliegt Summ?', opts: ['zum Mohn', 'zum Mond'], ok: 0 } },
    { title: 'Der Löffel', pages: ['Till hat einen Löffel.', 'Er nimmt Honig.', 'Mmh, ist der süß!'],
      q: { q: 'Was hat Till?', opts: ['einen Hut', 'einen Löffel'], ok: 1 } },
    { title: 'Die Sonne', e: '☀️', pages: ['Die Sonne ist heiß.', 'Die Gläser stehen im Schatten.', 'So bleibt der Honig gut.'],
      q: { q: 'Wo stehen die Gläser?', opts: ['in der Sonne', 'im Schatten'], ok: 1 } }
  ], [
    { title: 'Drei Sorten', e: '🍯', pages: ['Am Stand gibt es drei Sorten Honig.', 'Der Rapshonig ist hell und fest.', 'Der Lindenhonig ist golden.', 'Der Waldhonig ist dunkel wie Tee.'],
      q: { q: 'Welcher Honig ist dunkel?', opts: ['der Rapshonig', 'der Lindenhonig', 'der Waldhonig'], ok: 2 } },
    { title: 'Der durstige Falter', e: '🦋', pages: ['Ein Schmetterling landet auf dem Stand.', 'Er setzt sich auf einen Honigtropfen.', 'Mit seinem langen Rüssel trinkt er.', 'Dann fliegt er satt davon.'],
      q: { q: 'Womit trinkt der Schmetterling?', opts: ['mit dem Rüssel', 'mit den Flügeln', 'mit den Beinen'], ok: 0 } },
    { title: 'Ein Geschenk', pages: ['Marei kauft ein kleines Glas Honig.', 'Sie bindet ein Band darum.', 'Das Glas ist für Bäuerin Hanne.', 'Hanne freut sich sehr.'],
      q: { q: 'Für wen ist das Glas?', opts: ['für Till', 'für Hanne', 'für Jost'], ok: 1 } },
    { title: 'Der Regen', pages: ['Plötzlich fällt Regen auf das Dach.', 'Alle stellen sich unter den Stand.', 'Es tropft und trommelt.', 'Bald scheint wieder die Sonne.'],
      q: { q: 'Wo stellen sich alle unter?', opts: ['unter den Baum', 'unter den Stand', 'unter den Schirm'], ok: 1 } }
  ], [
    { title: 'Warum der Honig fest wird', e: '🍯',
      pages: ['Im Honig steckt viel Zucker aus den Blüten. Nach ein paar Wochen bilden sich darin winzige Kristalle.', 'Dann wird der Honig hell und fest. Das ist ein gutes Zeichen, denn so zeigt sich echter Honig.', 'Wer ihn wieder flüssig haben möchte, stellt das Glas in warmes Wasser.'],
      q: { q: 'Wie wird fester Honig wieder flüssig?', opts: ['im Kühlschrank', 'in warmem Wasser', 'im Keller'], ok: 1 } },
    { title: 'Der Tausch',
      pages: ['Bäuerin Hanne kommt mit einem Korb voller Pflaumen zum Stand.', '„Ich habe kein Geld dabei“, sagt sie. „Wollen wir tauschen?“', 'Jost lacht und gibt ihr ein Glas Lindenhonig.', 'Am Abend gibt es bei Jost Pflaumenkuchen und bei Hanne Honigbrot.'],
      q: { q: 'Was bringt Hanne zum Tauschen?', opts: ['Pflaumen', 'Erdbeeren', 'Eier'], ok: 0 } },
    { title: 'Bienen brauchen Wasser', e: '🐝',
      pages: ['An heißen Tagen brauchen die Bienen viel Wasser. Sie kühlen damit ihren Stock.', 'In tiefem Wasser können sie aber ertrinken. Darum stellt Jost eine Schale mit Steinen auf.', 'Auf den Steinen sitzen die Bienen sicher und trinken, so viel sie wollen.'],
      q: { q: 'Warum liegen Steine in der Schale?', opts: ['Damit die Bienen sicher sitzen.', 'Damit das Wasser kalt bleibt.', 'Weil die Steine schön sind.'], ok: 0 } },
    { title: 'Der alte Strohkorb',
      pages: ['Jost hat das Imkern von seinem Großvater gelernt. Der hatte noch Bienenkörbe aus Stroh.', 'Heute wohnen Josts Bienen in Kästen aus Holz. Aber einen alten Strohkorb hat er behalten.', 'Er steht auf der Bienenweide, und manchmal zieht ein Bienenschwarm hinein.'],
      q: { q: 'Von wem hat Jost das Imkern gelernt?', opts: ['von seiner Mutter', 'von seinem Großvater', 'von Bäuerin Hanne'], ok: 1 } }
  ]);

  /* ---- d: Die Bienenweide ---- */
  add('malen', 'wk_so10d', [
    { steps: [{ s: 'Mal die Blume rot.', obj: 'blume', color: 'rot' }] },
    { steps: [{ s: 'Mal die Sonne gelb.', obj: 'sonne', color: 'gelb' }] },
    { steps: [{ s: 'Mal den Schmetterling blau.', obj: 'schmetterling', color: 'blau' }] },
    { steps: [{ s: 'Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }] },
    { steps: [{ s: 'Mal das Haus braun.', obj: 'haus', color: 'braun' }] }
  ], [
    { steps: [{ s: 'Mal die Blume blau wie eine Kornblume.', obj: 'blume', color: 'blau' }, { s: 'Mal die Sonne gelb.', obj: 'sonne', color: 'gelb' }] },
    { steps: [{ s: 'Die Kerze ist aus Wachs. Mal sie gelb.', obj: 'kerze', color: 'gelb' }, { s: 'Mal das Herz rot.', obj: 'herz', color: 'rot' }] },
    { steps: [{ s: 'Mal den Schmetterling orange.', obj: 'schmetterling', color: 'orange' }, { s: 'Mal die Blume lila.', obj: 'blume', color: 'lila' }] },
    { steps: [{ s: 'Mal den Baum grün.', obj: 'baum', color: 'gruen' }, { s: 'Mal den Vogel braun.', obj: 'vogel', color: 'braun' }] },
    { steps: [{ s: 'Mal das Tuch rosa.', obj: 'tuch', color: 'rosa' }, { s: 'Mal den Apfel rot.', obj: 'apfel', color: 'rot' }] }
  ], [
    { steps: [{ s: 'Der Mohn blüht leuchtend rot. Mal die Blume in seiner Farbe.', obj: 'blume', color: 'rot' }, { s: 'Die Bienen ruhen im Baum mit den vielen Blättern. Mal ihn grün.', obj: 'baum', color: 'gruen' }] },
    { steps: [{ s: 'Mal die Kerze so gelb wie frisches Bienenwachs.', obj: 'kerze', color: 'gelb' }, { s: 'Über der Weide geht schon ein Stern auf. Mal ihn orange.', obj: 'stern', color: 'orange' }] },
    { steps: [{ s: 'Viele Bienenblumen blühen lila. Mal die Blume lila.', obj: 'blume', color: 'lila' }, { s: 'Der Schmetterling heißt Zitronenfalter. Mal ihn in der Farbe einer Zitrone.', obj: 'schmetterling', color: 'gelb' }] },
    { steps: [{ s: 'Im Spätsommer wird der Apfel langsam rot. Mal ihn so.', obj: 'apfel', color: 'rot' }, { s: 'Die Birne daneben ist noch nicht reif. Mal sie grün.', obj: 'birne', color: 'gruen' }, { s: 'Mal die Sonne, die beide reif macht, gelb.', obj: 'sonne', color: 'gelb' }] },
    { steps: [{ s: 'Das Haus des Imkers ist aus dunklem Holz. Mal es braun.', obj: 'haus', color: 'braun' }, { s: 'Am Fenster hängt ein Tuch mit rosa Rosen. Mal das Tuch rosa.', obj: 'tuch', color: 'rosa' }] }
  ]);
  add('wortsuche', 'wk_so10d', [
    { words: ['BIENE', 'MOHN'], e: ['🐝', '🌺'] },
    { words: ['HONIG', 'KORB'], e: ['🍯', '🧺'] },
    { words: ['BLUME', 'WACHS'], e: ['🌼', '🕯️'] },
    { words: ['SONNE', 'KLEE', 'TAU'], e: ['☀️', '☘️', '💧'] }
  ], [
    { words: ['WABE', 'SUMMEN', 'STOCK'] },
    { words: ['NEKTAR', 'BLÜTE', 'IMKER'] },
    { words: ['DROHNE', 'FLUG', 'WIESE'] },
    { words: ['POLLEN', 'MOHN', 'KLEE'], e: ['🌼', '🌺', '☘️'] }
  ], [
    { words: ['LINDE', 'RAPS', 'HONIG', 'WACHS'], size: 6 },
    { words: ['KORB', 'STROH', 'BIENE', 'FLUG'], size: 6 },
    { words: ['WEIDE', 'FALTER', 'MOHN', 'SAMEN'], size: 6 },
    { words: ['ZUCKER', 'WABEN', 'KERZE'], size: 6 }
  ]);

  C.story.push({ id: 'wk_so10k1', sheet: 'wk_so10', title: 'Der Schleierhut', need: 0,
    text: 'Es sind Hundstage, die heißesten Tage des Jahres. Am frühen Morgen, wenn es noch kühl ist, gehen {name}, Marei und Till zu Imker Jost. Er trägt einen Hut mit Schleier und bewegt sich so langsam, als hätte er alle Zeit der Welt. „Bienen mögen keine Eile“, sagt er leise. Ganz vorsichtig hebt er eine Wabe aus dem Kasten. Sie glänzt golden in der Sonne, und tausend kleine Zellen sind mit Wachs verschlossen. Till hält vor Staunen die Luft an.' });
  C.story.push({ id: 'wk_so10k2', sheet: 'wk_so10', title: 'Ein Stück Wabe', need: 4,
    text: 'In der Schleuder dreht sich die Trommel, erst leise, dann immer schneller. Bald fließt der Honig wie ein goldener Faden ins Glas. Jost reicht jedem Kind einen Löffel, und {name} darf als Erstes kosten. Der Honig schmeckt nach Linde, nach Klee und nach dem ganzen Sommer. Zum Abschied schenkt Jost den Kindern ein kleines Stück leere Wabe. Marei hält es gegen das Licht: lauter winzige Sechsecke, eins neben dem anderen. „Das kommt ins Sommerglas“, sagt Till, „dann duftet es darin nach Wachs.“' });
})(window.L = window.L || {});
