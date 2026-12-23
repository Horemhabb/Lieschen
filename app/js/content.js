/* Lieschen – Inhalte: Orte, Wortlisten, Sätze, Geschichte.
 * Themen nach Waldorf-Epochen der 3. Klasse: Ackerbau, Handwerk, Hausbau,
 * dazu Tiere, Garten und Wald. Alle Texte sind eigene Inhalte.
 * Silben: Silbengrenzen werden automatisch bestimmt (js/syllables.js);
 * wo die Regel irrt, steht die Trennung explizit mit „|“ im Wort.
 */
(function (L) {
  'use strict';

  /* ---------- Orte auf der Lese-Landkarte ---------- */
  var places = [
    {
      id: 'hof', sheet: 'dorf', acc: 'den Hühnerhof', to: 'zum Hühnerhof', dat: 'dem Hühnerhof', name: 'Hühnerhof', type: 'reim', unlock: 0, color: 'krapp',
      intro: 'Auf dem Hühnerhof gackert und scharrt es. Die Hühner lieben Reime. Hörst du, welches Wort nicht mitreimt?',
      outdoor: [
        'Sag drei Wörter, die sich auf Huhn reimen. Gackern ist erlaubt!',
        'Geh nach draußen und such etwas, das sich auf Haus reimt.',
        'Wenn du Hühner siehst: Zähl sie. Wie viele sind es?'
      ]
    },
    {
      id: 'garten', sheet: 'dorf', acc: 'den Gemüsegarten', to: 'in den Gemüsegarten', dat: 'dem Gemüsegarten', name: 'Gemüsegarten', type: 'ieei', unlock: 1, color: 'wiese',
      intro: 'Im Garten summen die Bienen. Hier wachsen Wörter mit ie und mit ei. Leg sie in den richtigen Korb.',
      introSay: 'Im Garten summen die Bienen. Hier wachsen Wörter mit i e und mit e i. Leg sie in den richtigen Korb.',
      outdoor: [
        'Such im Garten einen Stein, der so klein ist wie ein Ei.',
        'Findest du eine Biene oder eine Fliege? Schau ihr eine Weile zu.',
        'Pflück ein Blatt und leg es heute Abend unter dein Kissen.'
      ]
    },
    {
      id: 'muehle', sheet: 'dorf', acc: 'die Mühle', to: 'zur Mühle', dat: 'der Mühle', name: 'Mühle und Backhaus', type: 'anlaut', unlock: 2, color: 'sonne',
      intro: 'Das Mühlrad dreht sich, klipp, klapp. Im Backhaus duftet das Brot. Fängt das Wort mit B oder mit P an?',
      outdoor: [
        'Such draußen drei Dinge, die mit B anfangen. Und eins mit P!',
        'Halte die Hand vor den Mund und sag laut: Papa, Pony, Pilz. Spürst du den Wind?',
        'Riech an einem Stück Brot. Wonach duftet es?'
      ]
    },
    {
      id: 'werkstatt', sheet: 'dorf', acc: 'die Werkstätten', to: 'zu den Werkstätten', dat: 'den Werkstätten', name: 'Werkstätten', type: 'genau', unlock: 4, color: 'erde',
      intro: 'In den Werkstätten klopft und hobelt es. Die Meister arbeiten ganz genau. Lies so genau wie ein Meister!',
      outdoor: [
        'Schau dir ein Stück Holz genau an. Siehst du die Ringe?',
        'Finde etwas, das ein Mensch mit seinen Händen gebaut hat.',
        'Klopf mit einem Stöckchen auf Holz, auf Stein und auf Metall. Wie klingt es?'
      ]
    },
    {
      id: 'wald', sheet: 'dorf', acc: 'Wald und Wiese', to: 'in den Wald', dat: 'dem Wald', name: 'Wald und Wiese', type: 'rf', unlock: 6, color: 'indigo',
      intro: 'Im Wald ist es still. Die Eule weiß viel. Stimmt der Satz, oder ist er Quatsch?',
      outdoor: [
        'Geh zu einem Baum und leg die Hand auf die Rinde. Ist sie rau oder glatt?',
        'Sammle drei Blätter, die verschieden aussehen.',
        'Sei eine Minute ganz still. Was hörst du?'
      ]
    }
  ];

  /* ---------- Aufgabenstellungen je Übungsform ---------- */
  var tasks = {
    reim:   { text: 'Welches Wort reimt sich nicht? Tipp es an.', n: 5,
              tip: 'Sprich die Wörter leise vor dich hin. Hör auf das Ende.' },
    ieei:   { text: 'ie oder ei? Leg das Wort in den richtigen Korb.', n: 8,
              say: 'Wird das Wort mit i e oder mit e i geschrieben? Leg es in den richtigen Korb.',
              tip: 'Hör genau hin. Klingt es wie ein langes i, wie bei Biene? Dann schreibt man ie. Klingt es wie bei Ei? Dann schreibt man ei.' },
    anlaut: { text: 'B oder P? Was fehlt am Anfang?', n: 6,
              say: 'Fängt das Wort mit B oder mit P an? Zieh den Buchstaben in die Lücke.',
              tip: 'Halte die Hand vor den Mund und sag das Wort. Spürst du einen kleinen Windstoß? Dann ist es P.' },
    genau:  { text: 'Lies genau! Welcher Satz ist richtig?', n: 5,
              tip: 'Lies jedes Wort ganz langsam. Ein einziger Buchstabe kann alles verändern.' },
    rf:     { text: 'Stimmt das, oder ist es Quatsch?', n: 6,
              tip: 'Lies den Satz noch einmal und stell ihn dir wie ein Bild vor.' }
  };

  /* ---------- Hühnerhof: Was reimt sich nicht? ---------- */
  // words: 4 Wörter, odd: Index des Nicht-Reimworts, rime: gemeinsames Ende
  var reim = [
    { id: 'r1', lvl: 1, words: ['Hahn', 'Zahn', 'Bahn', 'Ei'], odd: 3, rime: 'ahn' },
    { id: 'r2', lvl: 1, words: ['Maus', 'Haus', 'Laus', 'Igel'], odd: 3, rime: 'aus' },
    { id: 'r3', lvl: 1, words: ['Hase', 'Nase', 'Vase', 'Fuchs'], odd: 3, rime: 'ase' },
    { id: 'r4', lvl: 1, words: ['Ziege', 'Wiege', 'Fliege', 'Kuh'], odd: 3, rime: 'iege' },
    { id: 'r5', lvl: 1, words: ['Kuh', 'Schuh', 'Schaf', 'du'], odd: 2, rime: 'uh' },
    { id: 'r6', lvl: 1, words: ['Stall', 'Heu', 'Ball', 'Knall'], odd: 1, rime: 'all' },
    { id: 'r7', lvl: 1, words: ['Brot', 'rot', 'Boot', 'Mehl'], odd: 3, rime: 'ot' },
    { id: 'r8', lvl: 2, words: ['Hahn', 'Huhn', 'Zahn', 'Bahn'], odd: 1, rime: 'ahn' },
    { id: 'r9', lvl: 2, words: ['Kranz', 'Tanz', 'Ente', 'Schwanz'], odd: 2, rime: 'anz' },
    { id: 'r10', lvl: 2, words: ['Hammer', 'Zange', 'Kammer', 'Jammer'], odd: 1, rime: 'ammer' },
    { id: 'r11', lvl: 2, words: ['Kessel', 'Sessel', 'Kasten', 'Nessel'], odd: 2, rime: 'essel' },
    { id: 'r12', lvl: 2, words: ['Feld', 'Feder', 'Geld', 'Welt'], odd: 1, rime: 'eld' },
    { id: 'r13', lvl: 2, words: ['Eier', 'Geier', 'Eimer', 'Leier'], odd: 2, rime: 'eier' },
    { id: 'r14', lvl: 3, words: ['Garten', 'warten', 'Spaten', 'Karten'], odd: 2, rime: 'arten' },
    { id: 'r15', lvl: 3, words: ['Kraut', 'laut', 'Kraft', 'Haut'], odd: 2, rime: 'aut' },
    { id: 'r16', lvl: 3, words: ['Mühle', 'Stühle', 'Mühe', 'kühle'], odd: 2, rime: 'ühle' },
    { id: 'r17', lvl: 3, words: ['Korn', 'Kern', 'Horn', 'Dorn'], odd: 1, rime: 'orn' },
    { id: 'r18', lvl: 3, words: ['Wiese', 'Riese', 'Wiesel', 'Liese'], odd: 2, rime: 'iese' },
    { id: 'r19', lvl: 3, words: ['Nest', 'fest', 'Rest', 'Ast'], odd: 3, rime: 'est' },
    { id: 'r20', lvl: 3, words: ['Sonne', 'Sahne', 'Tonne', 'Wonne'], odd: 1, rime: 'onne' }
  ];

  /* ---------- Gemüsegarten: ie oder ei ---------- */
  var ieei = [
    // Stufe 1: kurze, bekannte Wörter
    { w: 'Biene', lvl: 1 }, { w: 'Wiese', lvl: 1 }, { w: 'vier', lvl: 1 }, { w: 'Tier', lvl: 1 },
    { w: 'lieb', lvl: 1 }, { w: 'Brief', lvl: 1 }, { w: 'Ziege', lvl: 1 }, { w: 'Fliege', lvl: 1 },
    { w: 'Ei', lvl: 1 }, { w: 'drei', lvl: 1 }, { w: 'Bein', lvl: 1 }, { w: 'Stein', lvl: 1 },
    { w: 'klein', lvl: 1 }, { w: 'Brei', lvl: 1 }, { w: 'Seil', lvl: 1 }, { w: 'Eis', lvl: 1 },
    // Stufe 2: Hof, Feld und Werkstatt
    { w: 'Stiefel', lvl: 2 }, { w: 'Riese', lvl: 2 }, { w: 'Spiegel', lvl: 2 }, { w: 'Sieb', lvl: 2 },
    { w: 'Lied', lvl: 2 }, { w: 'Wiesel', lvl: 2 }, { w: 'Stier', lvl: 2 }, { w: 'Zwiebel', lvl: 2 },
    { w: 'Eimer', lvl: 2 }, { w: 'Weide', lvl: 2 }, { w: 'Eiche', lvl: 2 }, { w: 'Leiter', lvl: 2 },
    { w: 'Weizen', lvl: 2 }, { w: 'Teig', lvl: 2 }, { w: 'Beil', lvl: 2 }, { w: 'Feile', lvl: 2 },
    // Stufe 3: Tunwörter, Wiewörter, Handwerk
    { w: 'fliegen', lvl: 3 }, { w: 'liegen', lvl: 3 }, { w: 'schief', lvl: 3 }, { w: 'tief', lvl: 3 },
    { w: 'frieren', lvl: 3 }, { w: 'Schmiede', lvl: 3 }, { w: 'Kiefer', lvl: 3 }, { w: 'riechen', lvl: 3 },
    { w: 'Meister', lvl: 3 }, { w: 'Meißel', lvl: 3 }, { w: 'Leim', lvl: 3 }, { w: 'weich', lvl: 3 },
    { w: 'leise', lvl: 3 }, { w: 'Reihe', lvl: 3 }, { w: 'Eich|hörn|chen', lvl: 3 }, { w: 'Schweine', lvl: 3 }
  ];

  /* ---------- Mühle und Backhaus: B oder P am Anfang ---------- */
  // e: Platzhalter-Bild (Emoji) bis eigene Illustrationen da sind
  var anlaut = [
    { w: 'Bär', e: '🐻', lvl: 1 }, { w: 'Ball', e: '⚽', lvl: 1 }, { w: 'Baum', e: '🌳', lvl: 1 },
    { w: 'Biene', e: '🐝', lvl: 1 }, { w: 'Banane', e: '🍌', lvl: 1 }, { w: 'Birne', e: '🍐', lvl: 1 },
    { w: 'Besen', e: '🧹', lvl: 1 }, { w: 'Butter', e: '🧈', lvl: 1 },
    { w: 'Pilz', e: '🍄', lvl: 1 }, { w: 'Pinsel', e: '🖌️', lvl: 1 }, { w: 'Pony', e: '🐴', lvl: 1 },
    { w: 'Pizza', e: '🍕', lvl: 1 }, { w: 'Paket', e: '📦', lvl: 1 }, { w: 'Pinguin', e: '🐧', lvl: 1 },
    { w: 'Pudel', e: '🐩', lvl: 1 }, { w: 'Palme', e: '🌴', lvl: 1 },
    { w: 'Brot', e: '🍞', lvl: 2 }, { w: 'Brezel', e: '🥨', lvl: 2 }, { w: 'Brille', e: '👓', lvl: 2 },
    { w: 'Brief', e: '✉️', lvl: 2 }, { w: 'Blume', e: '🌼', lvl: 2 }, { w: 'Blatt', e: '🍃', lvl: 2 },
    { w: 'Burg', e: '🏰', lvl: 2 }, { w: 'Bus', e: '🚌', lvl: 2 },
    { w: 'Pferd', e: '🐎', lvl: 2 }, { w: 'Pfau', e: '🦚', lvl: 2 }, { w: 'Planet', e: '🪐', lvl: 2 },
    { w: 'Prinz', e: '🤴', lvl: 2 }, { w: 'Pirat', e: '🏴‍☠️', lvl: 2 }, { w: 'Plätz|chen', e: '🍪', lvl: 2 },
    // Stufe 3: Lücke im Satz, ohne Bild
    { s: 'Im Wald wächst ein _ilz.', w: 'Pilz', lvl: 3 },
    { s: 'Die _iene summt im Klee.', w: 'Biene', lvl: 3 },
    { s: 'Das _ony frisst Heu.', w: 'Pony', lvl: 3 },
    { s: 'Der _äcker knetet den Teig.', w: 'Bäcker', lvl: 3 },
    { s: 'Die _rezel ist knusprig.', w: 'Brezel', lvl: 3 },
    { s: 'Ich male mit dem _insel.', w: 'Pinsel', lvl: 3 },
    { s: 'Der _ach plätschert leise.', w: 'Bach', lvl: 3 },
    { s: 'Das _aket ist schwer.', w: 'Paket', lvl: 3 },
    { s: 'Die _lume blüht gelb.', w: 'Blume', lvl: 3 },
    { s: 'Der _fau zeigt seine Federn.', w: 'Pfau', lvl: 3 },
    { s: 'Die _ohnen klettern hoch.', w: 'Bohnen', lvl: 3 },
    { s: 'Wir machen eine _ause.', w: 'Pause', lvl: 3 }
  ];
  // Ankerwörter für die dritte Hilfe-Stufe
  var anchors = { B: 'Ball', P: 'Papa' };

  /* ---------- Werkstätten: Lies genau! ---------- */
  // ok: richtiger Satz, no: zwei falsche Sätze (Stufe 1 zeigt nur den ersten)
  var genau = [
    { id: 'g1', lvl: 1, ok: 'Die Henne legt ein Ei.', no: ['Die Henne legt ein Eis.', 'Die Henne legt ein Bein.'] },
    { id: 'g2', lvl: 1, ok: 'Der Hahn kräht am Morgen.', no: ['Der Zahn kräht am Morgen.', 'Der Hahn kräht am Sorgen.'] },
    { id: 'g3', lvl: 1, ok: 'Die Kuh frisst Gras.', no: ['Die Kuh frisst Glas.', 'Die Kuh frisst Gas.'] },
    { id: 'g4', lvl: 1, ok: 'Wir backen Brot im Ofen.', no: ['Wir backen Boot im Ofen.', 'Wir packen Brot im Ofen.'] },
    { id: 'g5', lvl: 1, ok: 'Die Biene fliegt zur Blume.', no: ['Die Biene liegt zur Blume.', 'Die Bühne fliegt zur Blume.'] },
    { id: 'g6', lvl: 1, ok: 'Das Schaf hat weiche Wolle.', no: ['Das Schaf hat weiche Wolke.', 'Das Schiff hat weiche Wolle.'] },
    { id: 'g7', lvl: 2, ok: 'Der Schmied hämmert das heiße Eisen.', no: ['Der Schmied hämmert das heiße Eis.', 'Der Schmied hämmert das leise Eisen.'] },
    { id: 'g8', lvl: 2, ok: 'Der Zimmermann sägt ein Brett.', no: ['Der Zimmermann sagt ein Brett.', 'Der Zimmermann sägt ein Bett.'] },
    { id: 'g9', lvl: 2, ok: 'Die Weberin webt ein Tuch.', no: ['Die Weberin webt ein Buch.', 'Die Weberin lebt ein Tuch.'] },
    { id: 'g10', lvl: 2, ok: 'Der Igel schläft unter dem Laub.', no: ['Der Igel schlägt unter dem Laub.', 'Der Igel schläft unter dem Lamm.'] },
    { id: 'g11', lvl: 2, ok: 'Die Töpferin formt einen Krug.', no: ['Die Töpferin formt einen Klug.', 'Die Töpferin form einen Krug.'] },
    { id: 'g12', lvl: 2, ok: 'Der Bauer sät das Korn.', no: ['Der Bauer sät das Horn.', 'Der Bauer säet das Korn.'] },
    { id: 'g13', lvl: 3, ok: 'Im Garten wächst der Kohl.', no: ['Im Garten wäscht der Kohl.', 'Im Garten wächst der Kahl.'] },
    { id: 'g14', lvl: 3, ok: 'Der Bäcker knetet den Teig.', no: ['Der Bäcker knetet den Tieg.', 'Der Bäcker kentet den Teig.'] },
    { id: 'g15', lvl: 3, ok: 'Der Müller mahlt das Korn.', no: ['Der Möller mahlt das Korn.', 'Der Müller mahlt das Kron.'] },
    { id: 'g16', lvl: 3, ok: 'Die Schafe grasen auf der Weide.', no: ['Die Schafe grasen auf der Wiede.', 'Die Schafe graben auf der Weide.'] },
    { id: 'g17', lvl: 3, ok: 'Die Eule ruft in der Nacht.', no: ['Die Beule ruft in der Nacht.', 'Die Eule ruft in der Macht.'] },
    { id: 'g18', lvl: 3, ok: 'Der Dachdecker steigt auf die Leiter.', no: ['Der Dachdecker steigt auf die Lieter.', 'Der Dachdecker steigt auf die Leiten.'] }
  ];

  /* ---------- Wald und Wiese: Richtig oder falsch? ---------- */
  // r: true = stimmt; why: kurze Erklärung, wird nach der Antwort vorgelesen
  var rf = [
    { id: 'f1', lvl: 1, s: 'Hühner legen Eier.', r: true },
    { id: 'f2', lvl: 1, s: 'Kühe können fliegen.', r: false, why: 'Kühe haben keine Flügel.' },
    { id: 'f3', lvl: 1, s: 'Im Wald wachsen Bäume.', r: true },
    { id: 'f4', lvl: 1, s: 'Schnee ist heiß.', r: false, why: 'Schnee ist kalt.' },
    { id: 'f5', lvl: 1, s: 'Ein Igel hat Stacheln.', r: true },
    { id: 'f6', lvl: 1, s: 'Fische leben im Wasser.', r: true },
    { id: 'f7', lvl: 1, s: 'Ein Huhn hat vier Beine.', r: false, why: 'Ein Huhn hat zwei Beine.' },
    { id: 'f8', lvl: 1, s: 'Die Sonne scheint am Himmel.', r: true },
    { id: 'f9', lvl: 2, s: 'Der Bäcker backt Brot.', r: true },
    { id: 'f10', lvl: 2, s: 'Der Schmied arbeitet mit Wolle.', r: false, why: 'Der Schmied arbeitet mit Eisen.' },
    { id: 'f11', lvl: 2, s: 'Aus Korn macht der Müller Mehl.', r: true },
    { id: 'f12', lvl: 2, s: 'Die Weberin webt Stoff.', r: true },
    { id: 'f13', lvl: 2, s: 'Der Zimmermann baut mit Holz.', r: true },
    { id: 'f14', lvl: 2, s: 'Regenwürmer haben viele Beine.', r: false, why: 'Regenwürmer haben gar keine Beine.' },
    { id: 'f15', lvl: 2, s: 'Schafe geben uns Wolle.', r: true },
    { id: 'f16', lvl: 2, s: 'Im Winter hängen reife Äpfel am Baum.', r: false, why: 'Äpfel werden im Spätsommer und im Herbst reif.' },
    { id: 'f17', lvl: 3, s: 'Ein Hahn kann nicht krähen.', r: false, why: 'Doch, ein Hahn kräht sogar sehr laut.' },
    { id: 'f18', lvl: 3, s: 'Fische können nicht laufen.', r: true, why: 'Fische schwimmen mit ihren Flossen.' },
    { id: 'f19', lvl: 3, s: 'Kartoffeln wachsen unter der Erde.', r: true },
    { id: 'f20', lvl: 3, s: 'Das Pferd bekommt sein Hufeisen vom Bäcker.', r: false, why: 'Das Hufeisen macht der Schmied.' },
    { id: 'f21', lvl: 3, s: 'Bienen machen aus Nektar Honig.', r: true },
    { id: 'f22', lvl: 3, s: 'Im Herbst fallen die Blätter von den Bäumen.', r: true },
    { id: 'f23', lvl: 3, s: 'Ein Haus braucht kein Dach.', r: false, why: 'Ohne Dach regnet es hinein.' },
    { id: 'f24', lvl: 3, s: 'Nicht alle Vögel können fliegen.', r: true, why: 'Pinguine und Strauße können nicht fliegen.' }
  ];

  /* ---------- Lob: für Strategie und Mühe, nicht für Talent ---------- */
  var praise = {
    reim:   ['Gut gehört!', 'Deine Ohren sind wach.', 'Genau hingehört.'],
    ieei:   ['Genau hingehört.', 'Richtig einsortiert.', 'Schön!'],
    anlaut: ['Du hast genau auf den Anfang gehört.', 'Richtig gehört!', 'Genau!'],
    genau:  ['Genau gelesen. Jeder Buchstabe zählt.', 'Wie ein Meister gelesen.', 'Gut aufgepasst.'],
    rf:     ['Gut nachgedacht.', 'Richtig überlegt.', 'Genau so ist es.']
  };
  var gentle = ['Fast. Schau noch einmal genau hin.', 'Noch nicht ganz. Probier es noch einmal.', 'Hmm, lies noch einmal in Ruhe.'];

  /* ---------- Die Geschichte: eine Wanderung durch das Dorf ---------- */
  // need: so viele Stempel braucht es für dieses Kapitel
  var story = [
    { id: 'd0', sheet: 'dorf', title: 'Der Morgen', need: 0, text: 'Der Tag ist noch ganz jung. Tau liegt auf der Wiese wie kleine Perlen. {name} reibt sich die Augen. Irgendwo kräht ein Hahn. Der Wind flüstert: „Komm mit. Heute gehen wir auf Wanderschaft.“' },
    { id: 'd1', sheet: 'dorf', title: 'Auf dem Hühnerhof', need: 1, text: 'Die Hühner gackern und scharren im Sand. Eine braune Henne sitzt ganz still in ihrem Nest. Unter ihren Federn ist es warm. Da hört {name} ein leises Piep. Ein Küken schaut her|aus. Die Welt ist heute ein kleines bisschen größer geworden.' },
    { id: 'd2', sheet: 'dorf', title: 'Im Garten', need: 2, text: 'Im Garten summen die Bienen. Sie fliegen von Blüte zu Blüte. Die Bohnen klettern an den Stangen hoch, immer höher, bis fast zum Himmel. {name} legt sich ins Gras und hört zu, wie alles wächst. Ganz leise. Ganz langsam.' },
    { id: 'd3', sheet: 'dorf', title: 'Die Mühle', need: 3, text: 'Am Bach steht die alte Mühle. Das Wasserrad dreht sich und singt: klipp, klapp, klipp, klapp. Der Müller hat Mehl an der Nase. Er lacht und sagt: „Aus Korn wird Mehl, und aus Mehl wird Brot.“' },
    { id: 'd4', sheet: 'dorf', title: 'Im Backhaus', need: 4, text: 'Im Backhaus duftet es. Die Bäckerin knetet den Teig mit warmen Händen. Im Ofen glüht das Feuer. {name} bekommt ein kleines rundes Brot. Es ist noch warm. Es schmeckt nach Sonne und nach Feld.' },
    { id: 'd5', sheet: 'dorf', title: 'Die Schmiede', need: 5, text: 'Funken tanzen wie kleine Sterne. Der Schmied schlägt das Eisen: kling, klang, kling. Das Eisen glüht so rot wie die Abendsonne. Daraus wird ein Huf|ei|sen. Draußen wartet schon ein Pferd und schnaubt geduldig.' },
    { id: 'd6', sheet: 'dorf', title: 'Beim Zimmermann', need: 6, text: 'Späne fliegen, und es riecht nach Wald. Der Zimmermann misst, sägt und hobelt. Balken für Balken wächst ein Haus. {name} denkt: Wörter kann man auch bauen. Buchstabe für Buchstabe.' },
    { id: 'd7', sheet: 'dorf', title: 'Bei der Weberin', need: 7, text: 'Die Weberin sitzt am Web|stuhl. Hin und her fliegt das Schiffchen. Faden um Faden wird ein Tuch daraus, bunt wie eine Blumenwiese. „Geschichten werden auch gewebt“, sagt sie und lächelt. „Aus Wörtern.“' },
    { id: 'd8', sheet: 'dorf', title: 'Im Wald', need: 8, text: 'Im Wald ist es still. Nur ein Specht klopft an einen Stamm. Das Moos ist weich wie ein Kissen. {name} findet einen Pilz, einen Zapfen und eine Feder. Der Wald verschenkt gern etwas, wenn man leise ist.' },
    { id: 'd9', sheet: 'dorf', title: 'Der Abend', need: 9, text: 'Die Sonne geht schlafen. Der Himmel wird rosa, dann blau, dann dunkel. Die ersten Sterne leuchten. {name} ist müde und froh. Heute war ein langer, schöner Tag. Und morgen? Morgen wartet ein neues Wort.' }
  ];

  /* ---------- Was der Begleiter sagt, wenn man ihn antippt ---------- */
  var companionLines = [
    'Ich mag Wörter, die nach Brot duften.',
    'Weißt du, was ich heute gesehen habe? Einen Regenwurm. Er hat mir zugezwinkert.',
    'Lesen ist wie Wandern. Schritt für Schritt.',
    'Psst. Hörst du die Bienen?',
    'Ich bin so froh, dass du da bist.',
    'Wohin gehen wir heute?'
  ];
  var nameIdeas = ['Frieda', 'Fiete', 'Flocke', 'Lotte', 'Pieps', 'Henni', 'Mo', 'Tilda'];
  // Zubehör, das der Begleiter auf jeder Stufe dazubekommt
  var growth = [
    { stage: 1, need: 0, gift: '' },
    { stage: 2, need: 2, gift: 'ein Halstuch' },
    { stage: 3, need: 5, gift: 'eine Blume' },
    { stage: 4, need: 9, gift: 'ein Körbchen' },
    { stage: 5, need: 14, gift: 'eine Laterne' }
  ];

  /* ---------- Kartenblätter ---------- */
  // Weitere Blätter (das Handwerkertal) trägt js/content_tal.js ein.
  // open: wann das Blatt aufgeht; Orte darauf zählen ihre Freischalt-Stempel nur auf diesem Blatt.
  var sheets = [
    { id: 'dorf', name: 'Das Dorf', book: 'Eine Wanderung durch das Dorf' }
  ];

  L.content = {
    sheets: sheets,
    places: places, tasks: tasks, reim: reim, ieei: ieei, anlaut: anlaut, anchors: anchors,
    genau: genau, rf: rf, praise: praise, gentle: gentle, story: story,
    companionLines: companionLines, nameIdeas: nameIdeas, growth: growth,
    place: function (id) { for (var i = 0; i < places.length; i++) if (places[i].id === id) return places[i]; return null; }
  };
})(window.L = window.L || {});
