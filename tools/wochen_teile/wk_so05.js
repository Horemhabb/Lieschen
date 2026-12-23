/* Lieschen – Sommer, Woche 5 (29. Juni – 5. Juli): Am Bach – Floß, Steine, Staudamm.
 * Neu im roten Faden: Müller Anselm an der alten Wassermühle. Marei, Till, {name} und das Sommerglas.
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

  C.sheets.push({ id: 'wk_so05', name: 'Am Bach: Floß, Steine, Staudamm', book: 'Sommer', season: 'sommer', week: 5, color: '#4f8aa0' });
  C.wochen.wk_so05 = {
    thema: 'Am Bach: Floß, Steine, Staudamm',
    gruss: 'Der Bach plätschert über die Steine, und das Wasser ist herrlich kühl. Diese Woche bauen wir ein Floß und einen kleinen Damm. Zieh die Schuhe aus!',
    vorschau: 'Bald spielen wir am Bach. Dann bauen wir ein Floß und springen über die Steine.',
    spruch: ['Bächlein, Bächlein, kühl und klar,', 'du fließt schon viele hundert Jahr.', 'Du trägst mein Floß und drehst das Rad', 'und singst dein Lied von früh bis spat.'],
    fund: { e: '🐚', t: 'Bachmuschel' },
    szene: 'Heller Sommertag am Bach: vorn ein Floß mit roter Fahne zwischen Rohrkolben, dann Trittsteine und eine kleine Holzbrücke mit Fisch und Frosch, ein Staudamm aus Holz und Steinen mit einer Ente, hinten eine Hütte mit Wasserrad und ein Mann mit Strohhut.'
  };

  C.places.push(
    { id: 'wk_so05a', sheet: 'wk_so05', name: 'Das Floß', acc: 'das Floß', to: 'zum Floß', dat: 'dem Floß',
      unlock: 0, color: '#8a6a45', mix: { tu: 3, weg: 3 },
      intro: 'Aus Ästen und Schnur haben die Kinder ein Floß gebaut. Eine rote Fahne flattert am Mast. Jetzt soll es auf die Reise gehen! Lies genau, was zu tun ist, und folge dem Weg auf dem Bach.',
      outdoor: ['Such Stöckchen und binde sie mit langen Grashalmen zu einem kleinen Floß.', 'Lass ein Blatt oder ein Stöckchen auf einem Bach oder in einer Rinne schwimmen. Wohin treibt es?', 'Prüf in einer Wasserschale, was schwimmt: ein Stein, ein Blatt, ein Zapfen, eine Feder.', 'Geh ein Stück am Ufer entlang und hör dem Wasser zu.'],
      hands: ['Bau aus Korken und Zahnstochern ein Floß und lass es in der Badewanne schwimmen.', 'Schneide aus rotem Papier ein Fähnchen und kleb es an einen Stock.', 'Binde zwei Stöcke mit einer Schnur fest zusammen.'],
      bild: 'Ein kleines Floß mit roter Fahne auf dem Bach, ein Kind darauf, daneben Rohrkolben und bunte Blumen.' },
    { id: 'wk_so05b', sheet: 'wk_so05', name: 'Die Trittsteine', acc: 'die Trittsteine', to: 'zu den Trittsteinen', dat: 'den Trittsteinen',
      unlock: 1, color: '#7c8a8c', mix: { schlange: 3, fehler: 3 },
      intro: 'Quer durch den Bach liegen flache Steine. Von einem zum anderen kann man trockenen Fußes hinüberspringen: hopp, hopp, hopp. So hüpfst du auch durch die Wörter. Wo hört ein Wort auf? Und welches Quatschwort hat sich in den Satz geschlichen?',
      outdoor: ['Leg draußen Steine oder Stöcke in eine Reihe und spring von einem zum anderen.', 'Such einen glatten, flachen Stein und fühl ihn mit geschlossenen Augen.', 'Schau in klares Wasser: Liegen dort Steine in verschiedenen Farben?', 'Balancier über einen Baumstamm oder eine niedrige Mauer.'],
      hands: ['Mal einen Stein mit Wasserfarbe an und leg ihn zum Trocknen in die Sonne.', 'Leg mit Kieselsteinen eine lange Schlange auf den Tisch.', 'Schreib einen Satz ohne Lücken auf und lass jemanden die Wörter trennen.'],
      bild: 'Flache Steine quer im Bach, eine kleine Holzbrücke, ein Fisch und ein Frosch im Wasser, zwei Kinder am Ufer.' },
    { id: 'wk_so05c', sheet: 'wk_so05', name: 'Der Staudamm', acc: 'den Staudamm', to: 'zum Staudamm', dat: 'dem Staudamm',
      unlock: 3, color: '#6a7f5a', mix: { wfrage: 3, folge: 3 },
      intro: 'Mit Steinen, Ästen und Moos bauen die Kinder einen Damm. Das Wasser staut sich zu einem kleinen See, und die Ente schwimmt neugierig heran. Beim Bauen kommt eins nach dem anderen. Und in jedem Text steckt eine Antwort: Such sie!',
      outdoor: ['Bau aus Sand oder Erde einen kleinen Damm und gieß Wasser dahinter.', 'Schau nach einem Regen, wohin das Wasser auf dem Weg fließt.', 'Trag Wasser in einem Becher von einem Ort zum anderen, ohne etwas zu verschütten.', 'Such Moos und drück es mit der Hand. Was passiert mit dem Wasser darin?'],
      hands: ['Leg in einer Schüssel aus Kieseln eine Mauer und gieß langsam Wasser dazu.', 'Mal einen Bach, der sich hinter einem Damm zu einem kleinen See staut.', 'Bau aus Stöcken einen Zaun im Sandkasten.'],
      bild: 'Ein Damm aus Holz und Steinen im Bach, davor ein kleiner See mit einer Ente, ein Kind mit einem Eimer.' },
    { id: 'wk_so05d', sheet: 'wk_so05', name: 'Das Wasserrad', acc: 'das Wasserrad', to: 'zum Wasserrad', dat: 'dem Wasserrad',
      unlock: 5, color: '#5e7f9a', mix: { genau: 3, minibuch: 3 },
      intro: 'An der kleinen Hütte dreht sich das Wasserrad, Schaufel um Schaufel, und es klappert leise. Davor sitzt der alte Müller Anselm mit seinem Strohhut. Er sagt: Wer genau liest, merkt jeden Buchstaben. Und er hat kleine Bücher vom Wasser für dich.',
      outdoor: ['Halte die Hand in fließendes Wasser. Spürst du, wie es drückt?', 'Such etwas, das sich im Wind oder im Wasser dreht.', 'Hör einem Bach oder einem Brunnen zu. Wie klingt das Wasser?', 'Dreh dich wie ein Wasserrad langsam im Kreis, die Arme weit ausgebreitet.'],
      hands: ['Bau aus einem Korken und Pappstreifen ein kleines Wasserrad und halte es unter den Wasserhahn.', 'Mal ein Rad mit vielen Speichen.', 'Gieß Wasser von einem Becher in den anderen und hör genau hin.'],
      bild: 'Eine Holzhütte mit großem Wasserrad am Bach, davor der Müller mit Strohhut, bunte Blumen am Ufer.' }
  );

  /* ----- Das Floß: Tu-Aufträge und Wege ----- */
  add('tu', 'wk_so05a', [
    { s: 'Tipp auf den Fisch.', things: [{ id: 'fisch', e: '🐟', label: 'Fisch' }, { id: 'frosch', e: '🐸', label: 'Frosch' }, { id: 'ente', e: '🦆', label: 'Ente' }], ans: { tap: 'fisch' } },
    { s: 'Tipp auf die Ente.', things: [{ id: 'schwan', e: '🦢', label: 'Schwan' }, { id: 'ente', e: '🦆', label: 'Ente' }, { id: 'fisch', e: '🐟', label: 'Fisch' }], ans: { tap: 'ente' } },
    { s: 'Leg das Blatt ins Wasser.', things: [{ id: 'blatt', e: '🍃', label: 'Blatt' }, { id: 'schuh', e: '👟', label: 'Schuh' }],
      targets: [{ id: 'wasser', e: '🌊', label: 'Wasser' }, { id: 'korb', e: '🧺', label: 'Korb' }], ans: { drag: 'blatt', to: 'wasser' } },
    { s: 'Bring dem Frosch die Mücke.', things: [{ id: 'muecke', e: '🦟', label: 'Mücke' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      targets: [{ id: 'frosch', e: '🐸', label: 'Frosch' }, { id: 'ente', e: '🦆', label: 'Ente' }], ans: { drag: 'muecke', to: 'frosch' } },
    { s: 'Tipp auf den großen Fisch.', things: [{ id: 'klein', e: '🐟', label: 'Fisch', size: 0.7 }, { id: 'gross', e: '🐟', label: 'Fisch', size: 1.3 }], ans: { tap: 'gross' } }
  ], [
    { s: 'Leg die Fahne ins Boot, nicht in den Korb.', things: [{ id: 'fahne', e: '🚩', label: 'Fahne' }, { id: 'schuh', e: '👟', label: 'Schuh' }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'boot', e: '🛶', label: 'Boot' }], ans: { drag: 'fahne', to: 'boot' } },
    { s: 'Tipp auf das Tier, das quaken kann.', things: [{ id: 'fisch', e: '🐟', label: 'Fisch' }, { id: 'schnecke', e: '🐌', label: 'Schnecke' }, { id: 'frosch', e: '🐸', label: 'Frosch' }], ans: { tap: 'frosch' } },
    { s: 'Setz den Frosch auf das Blatt.', things: [{ id: 'frosch', e: '🐸', label: 'Frosch' }, { id: 'ente', e: '🦆', label: 'Ente' }],
      targets: [{ id: 'baum', e: '🌳', label: 'Baum' }, { id: 'blatt', e: '🍃', label: 'Blatt' }], ans: { drag: 'frosch', to: 'blatt' } },
    { s: 'Tipp auf das kleine Boot.', things: [{ id: 'gross', e: '⛵', label: 'Boot', size: 1.3 }, { id: 'klein', e: '⛵', label: 'Boot', size: 0.7 }, { id: 'fisch', e: '🐟', label: 'Fisch' }], ans: { tap: 'klein' } },
    { s: 'Die Ente hat Hunger. Bring ihr die Körner.', things: [{ id: 'koerner', e: '🌾', label: 'Körner' }, { id: 'schuh', e: '👟', label: 'Schuh' }],
      targets: [{ id: 'hund', e: '🐕', label: 'Hund' }, { id: 'ente', e: '🦆', label: 'Ente' }], ans: { drag: 'koerner', to: 'ente' } }
  ], [
    { s: 'Der Fisch will zurück ins Wasser. Bring ihn zum Bach, nicht in den Korb.', things: [{ id: 'fisch', e: '🐟', label: 'Fisch' }, { id: 'frosch', e: '🐸', label: 'Frosch' }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'bach', e: '🌊', label: 'Bach' }], ans: { drag: 'fisch', to: 'bach' } },
    { s: 'Nicht der Frosch und nicht die Ente: Tipp auf das Tier, das sein Haus trägt.', things: [{ id: 'frosch', e: '🐸', label: 'Frosch' }, { id: 'ente', e: '🦆', label: 'Ente' }, { id: 'schnecke', e: '🐌', label: 'Schnecke' }], ans: { tap: 'schnecke' } },
    { s: 'Till braucht etwas zum Festbinden. Leg es in sein Boot.', things: [{ id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'schnur', e: '🧵', label: 'Schnur' }, { id: 'ball', e: '⚽', label: 'Ball' }],
      targets: [{ id: 'boot', e: '🛶', label: 'Boot' }, { id: 'korb', e: '🧺', label: 'Korb' }], ans: { drag: 'schnur', to: 'boot' } },
    { s: 'Am Bach sitzen drei Vögel. Tipp auf den, der am besten schwimmen kann.', things: [{ id: 'amsel', e: '🐦', label: 'Amsel' }, { id: 'eule', e: '🦉', label: 'Eule' }, { id: 'ente', e: '🦆', label: 'Ente' }], ans: { tap: 'ente' } },
    { s: 'Die Sonne brennt heiß. Gib dem Kind den Sonnenhut, nicht den Schal.', things: [{ id: 'schal', e: '🧣', label: 'Schal' }, { id: 'hut', e: '👒', label: 'Sonnenhut' }],
      targets: [{ id: 'kind', e: '🧒', label: 'Kind' }, { id: 'hund', e: '🐕', label: 'Hund' }], ans: { drag: 'hut', to: 'kind' } }
  ]);
  add('weg', 'wk_so05a', [
    { text: 'Fahr zum Schilf. Dann fahr zur Brücke.',
      marks: [{ id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'bruecke', e: '🌉', label: 'Brücke' }, { id: 'ente', e: '🦆', label: 'Ente' }, { id: 'baum', e: '🌳', label: 'Baum' }], order: ['schilf', 'bruecke'] },
    { text: 'Schwimm zur Ente. Dann schwimm zum Frosch.',
      marks: [{ id: 'frosch', e: '🐸', label: 'Frosch' }, { id: 'ente', e: '🦆', label: 'Ente' }, { id: 'fisch', e: '🐟', label: 'Fisch' }, { id: 'haus', e: '🏠', label: 'Haus' }], order: ['ente', 'frosch'] },
    { text: 'Halt am Baum. Dann fahr zur Hütte.',
      marks: [{ id: 'bruecke', e: '🌉', label: 'Brücke' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'huette', e: '🏠', label: 'Hütte' }, { id: 'schilf', e: '🌾', label: 'Schilf' }], order: ['baum', 'huette'] },
    { text: 'Fahr zum Fisch. Dann fahr zum Rad.',
      marks: [{ id: 'fisch', e: '🐟', label: 'Fisch' }, { id: 'frosch', e: '🐸', label: 'Frosch' }, { id: 'rad', e: '⚙️', label: 'Rad' }, { id: 'ente', e: '🦆', label: 'Ente' }], order: ['fisch', 'rad'] }
  ], [
    { text: 'Das Floß fährt erst unter der Brücke durch, dann am Schilf vorbei und dann zur Wiese.',
      marks: [{ id: 'bruecke', e: '🌉', label: 'Brücke' }, { id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'wiese', e: '🌼', label: 'Wiese' }, { id: 'huette', e: '🏠', label: 'Hütte' }, { id: 'ente', e: '🦆', label: 'Ente' }], order: ['bruecke', 'schilf', 'wiese'] },
    { text: 'Lauf zuerst zur Weide. Danach springst du über die Steine zum Frosch und dann zur Ente.',
      marks: [{ id: 'frosch', e: '🐸', label: 'Frosch' }, { id: 'weide', e: '🌳', label: 'Weide' }, { id: 'ente', e: '🦆', label: 'Ente' }, { id: 'fisch', e: '🐟', label: 'Fisch' }, { id: 'haus', e: '🏠', label: 'Haus' }], order: ['weide', 'frosch', 'ente'] },
    { text: 'Till holt Schnur aus der Hütte. Er bringt sie zum Floß und geht dann zur Brücke.',
      marks: [{ id: 'huette', e: '🏠', label: 'Hütte' }, { id: 'floss', e: '🛶', label: 'Floß' }, { id: 'bruecke', e: '🌉', label: 'Brücke' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'rad', e: '⚙️', label: 'Rad' }], order: ['huette', 'floss', 'bruecke'] },
    { text: 'Die Ente schwimmt zum Schilf, dann zum Rad und zuletzt zu ihrem Nest.',
      marks: [{ id: 'rad', e: '⚙️', label: 'Rad' }, { id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'nest', e: '🐣', label: 'Nest' }, { id: 'fisch', e: '🐟', label: 'Fisch' }, { id: 'bruecke', e: '🌉', label: 'Brücke' }], order: ['schilf', 'rad', 'nest'] }
  ], [
    { text: 'Bevor das Floß zum Wasserrad treibt, bleibt es am Schilf hängen. Ganz zum Schluss landet es an der Brücke.',
      marks: [{ id: 'rad', e: '⚙️', label: 'Wasserrad' }, { id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'bruecke', e: '🌉', label: 'Brücke' }, { id: 'weide', e: '🌳', label: 'Weide' }, { id: 'ente', e: '🦆', label: 'Ente' }, { id: 'huette', e: '🏠', label: 'Hütte' }], order: ['schilf', 'rad', 'bruecke'] },
    { text: 'Fahr nicht zum Wasserrad, dort ist die Strömung zu stark. Halte erst an der Weide, dann beim Frosch und am Ende am Steg.',
      marks: [{ id: 'rad', e: '⚙️', label: 'Wasserrad' }, { id: 'weide', e: '🌳', label: 'Weide' }, { id: 'frosch', e: '🐸', label: 'Frosch' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'ente', e: '🦆', label: 'Ente' }], order: ['weide', 'frosch', 'steg'] },
    { text: 'Marei sucht ihr Fähnchen. Sie schaut zuerst unter der Brücke nach, dann im Schilf. Gefunden hat sie es schließlich bei der Ente.',
      marks: [{ id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'ente', e: '🦆', label: 'Ente' }, { id: 'bruecke', e: '🌉', label: 'Brücke' }, { id: 'huette', e: '🏠', label: 'Hütte' }, { id: 'fisch', e: '🐟', label: 'Fisch' }], order: ['bruecke', 'schilf', 'ente'] },
    { text: 'Der Müller schickt die Kinder los: zuerst zur Wiese, um Blumen zu holen, danach zur Hütte. Von dort gehen sie zum Wasserrad und dann zurück zur Wiese.',
      marks: [{ id: 'wiese', e: '🌼', label: 'Wiese' }, { id: 'huette', e: '🏠', label: 'Hütte' }, { id: 'rad', e: '⚙️', label: 'Wasserrad' }, { id: 'bruecke', e: '🌉', label: 'Brücke' }, { id: 'weide', e: '🌳', label: 'Weide' }], order: ['wiese', 'huette', 'rad', 'wiese'] }
  ]);

  /* ----- Die Trittsteine: Wortschlange und Quatschwort ----- */
  add('schlange', 'wk_so05b', [
    { s: 'Der Bach ist kühl.' }, { s: 'Ich springe weit.' }, { s: 'Der Stein ist nass.' }, { s: 'Ein Fisch schwimmt.' }, { s: 'Der Frosch hüpft.' }
  ], [
    { s: 'Von Stein zu Stein hüpfe ich.' }, { s: 'Das Wasser glitzert in der Sonne.' }, { s: 'Unter der Brücke schwimmt ein Fisch.' }, { s: 'Meine Füße werden ganz nass.' }, { s: 'Till reicht mir seine Hand.' }
  ], [
    { s: 'Über die glatten Steine im Bach springen wir ans andere Ufer.' },
    { s: 'Zwischen den Kieseln versteckt sich eine kleine Forelle.' },
    { s: 'Wer nicht aufpasst, rutscht aus und bekommt nasse Füße.' },
    { s: 'Der Frosch sitzt auf dem größten Stein und sonnt sich.' }
  ]);
  add('fehler', 'wk_so05b', [
    { s: 'Der Bach ist kalt.', swap: ['Bach', 'Dach'], no: ['Buch', 'Bart'] },
    { s: 'Ich hüpfe auf den Stein.', swap: ['Stein', 'Schwein'], no: ['Stern', 'Stiel'] },
    { s: 'Ein Fisch schwimmt im Bach.', swap: ['Fisch', 'Tisch'], no: ['Pilz', 'Zaun'] },
    { s: 'Der Frosch ist grün.', swap: ['Frosch', 'Frost'], no: ['Schnee', 'Zucker'] },
    { s: 'Die Ente taucht.', swap: ['Ente', 'Ernte'], no: ['Erde', 'Ecke'] }
  ], [
    { s: 'Die Kiesel im Bach sind glatt und rund.', swap: ['Kiesel', 'Kissen'], no: ['Kerzen', 'Kinder'] },
    { s: 'Marei springt sicher ans andere Ufer.', swap: ['Ufer', 'Ofen'], no: ['Dach', 'Bett'] },
    { s: 'Unter der Brücke schwimmt eine Forelle.', swap: ['Brücke', 'Mücke'], no: ['Bürste', 'Decke'] },
    { s: 'Meine Füße sind nass und kalt.', swap: ['Füße', 'Nüsse'], no: ['Lieder', 'Wolken'] },
    { s: 'Till reicht mir am Bach die Hand.', swap: ['Hand', 'Wand'], no: ['Wolke', 'Brücke'] }
  ], [
    { s: 'Über die glatten Steine springen wir trockenen Fußes ans andere Ufer.', swap: ['Ufer', 'Euter'], no: ['Dach', 'Glas'] },
    { s: 'Zwischen den Kieseln versteckt sich eine kleine Forelle.', swap: ['Kieseln', 'Kesseln'], no: ['Wolken', 'Sternen'] },
    { s: 'Wer nicht aufpasst, rutscht auf dem glitschigen Moos aus.', swap: ['Moos', 'Mus'], no: ['Mond', 'Himmel'] },
    { s: 'Der Müller hat die Trittsteine vor vielen Jahren in den Bach gelegt.', swap: ['Jahren', 'Haaren'], no: ['Fenstern', 'Löffeln'] },
    { s: 'Am Abend glitzert das Wasser rot in der untergehenden Sonne.', swap: ['Wasser', 'Messer'], no: ['Brot', 'Kissen'] }
  ]);

  /* ----- Der Staudamm: W-Fragen und Reihenfolge ----- */
  add('wfrage', 'wk_so05c', [
    { text: 'Till baut einen Damm. Er nimmt dafür Steine.', q: 'Was nimmt Till?', a: ['Steine'] },
    { text: 'Marei hat einen Eimer. Er ist rot.', q: 'Welche Farbe hat der Eimer?', a: ['rot'] },
    { text: 'Hinter dem Damm ist ein See. Dort schwimmt eine Ente.', q: 'Wer schwimmt im See?', a: ['Ente'] },
    { text: 'Das Wasser ist kalt. Till hat nasse Füße.', q: 'Was ist kalt?', a: ['Wasser'] },
    { text: 'Die Kinder bauen am Bach. Es ist Mittag.', q: 'Wo bauen die Kinder?', a: ['Bach'] }
  ], [
    { text: 'Die Kinder holen Äste vom Ufer. Marei legt Moos in die Lücken. So läuft kein Wasser mehr durch.', q: 'Was legt Marei in die Lücken?', a: ['Moos'] },
    { text: 'Am Damm wohnt jetzt eine Spinne. Sie hat ihr Netz zwischen zwei Halme gespannt. Till sieht sie zuerst.', q: 'Wer sieht die Spinne zuerst?', a: ['Till'] },
    { text: 'Der kleine See ist schon knietief. Die Ente paddelt im Kreis. Sie hat drei Küken dabei.', q: 'Wie viele Küken hat die Ente dabei?', a: ['drei'] },
    { text: 'Am Nachmittag bringt Bäuerin Hanne Brote und Saft. Die Kinder essen auf einem warmen Stein. Danach bauen sie weiter.', q: 'Was bringt Hanne zu den Broten?', a: ['Saft'] },
    { text: 'Ein großer Stein ist zu schwer für Marei. {name} hilft ihr beim Tragen. Zusammen rollen sie ihn in den Bach.', q: 'Für wen ist der Stein zu schwer?', a: ['Marei'] }
  ], [
    { text: 'Am Abend ist der Damm fertig. Hinter ihm glänzt ein kleiner See, so groß wie ein Zimmer. Ein Wasserläufer flitzt über das Wasser, ohne unterzugehen.', q: 'Wer flitzt über das Wasser?', a: ['Wasserläufer'] },
    { text: 'In der Nacht regnet es stark. Am Morgen ist der Bach braun und laut. Vom Damm sind nur noch drei Steine übrig.', q: 'Wie viele Steine sind vom Damm übrig?', a: ['drei'] },
    { text: 'Der Müller kommt vorbei und lacht. „Euer Damm hält besser als meiner früher“, sagt er. Dann zeigt er den Kindern, wie man Steine schräg aneinanderlehnt.', q: 'Wer kommt vorbei?', a: ['Müller'] },
    { text: 'Am Ende der Woche öffnen die Kinder den Damm wieder. Das Wasser soll frei fließen, damit die Fische weiterschwimmen können. Nur ein Stein bleibt liegen, als Erinnerung.', q: 'Wer soll weiterschwimmen können?', a: ['Fische'] }
  ]);
  add('folge', 'wk_so05c', [
    { steps: ['Till holt einen Stein.', 'Er trägt ihn zum Bach.', 'Er legt ihn ins Wasser.'] },
    { steps: ['Wir legen Steine hin.', 'Das Wasser staut sich.', 'Ein kleiner See entsteht.'] },
    { steps: ['Die Ente sieht den See.', 'Sie schwimmt hin.', 'Sie taucht unter.'] },
    { steps: ['Ich ziehe die Schuhe aus.', 'Ich gehe in den Bach.', 'Huh, ist das kalt!'] }
  ], [
    { steps: ['Zuerst legen wir große Steine in eine Reihe.', 'Dann stopfen wir Moos in die Lücken.', 'Zuletzt legen wir Äste obendrauf.'] },
    { steps: ['Am Morgen ist der Bach ganz flach.', 'Wir bauen den ganzen Tag am Damm.', 'Am Abend steht das Wasser bis zum Knie.'] },
    { steps: ['Marei füllt den Eimer mit Wasser.', 'Sie trägt ihn vorsichtig zum Ufer.', 'Dort gießt sie die Blumen.'] },
    { steps: ['Ein Ast treibt den Bach herunter.', 'Er bleibt am Damm hängen.', 'Till fischt ihn heraus.'] }
  ], [
    { steps: ['In der Nacht regnet es lange und stark.', 'Der Bach schwillt an und wird laut.', 'Das Wasser drückt gegen den Damm.', 'Am Morgen ist der Damm fortgespült.'] },
    { steps: ['Die Kinder suchen sich einen guten Platz am Bach.', 'Sie sammeln Steine, Äste und Moos.', 'Gemeinsam bauen sie den Damm Stück für Stück.', 'Dann sitzen sie am Ufer und schauen, wie der See wächst.'] },
    { steps: ['Der Müller zeigt den Kindern einen alten Graben.', 'Er erzählt, dass das Wasser früher dort entlangfloss.', 'Damals trieb es das große Rad der Mühle an.', 'Heute wachsen im Graben Brennnesseln und Minze.'] },
    { steps: ['Am Ende der Woche öffnen die Kinder den Damm.', 'Das gestaute Wasser rauscht mit einem Schwall davon.', 'Bald fließt der Bach wieder wie vorher.', 'Nur ein Stein bleibt als Erinnerung am Ufer liegen.'] }
  ]);

  /* ----- Das Wasserrad: Lies genau! und kleine Bücher ----- */
  add('genau', 'wk_so05d', [
    { ok: 'Das Rad dreht sich.', no: ['Das Rad dreht dich.', 'Das Bad dreht sich.'] },
    { ok: 'Der Müller trägt einen Hut.', no: ['Der Müller trägt einen Mut.', 'Der Müller trägt einen Huf.'] },
    { ok: 'Das Wasser ist kalt.', no: ['Das Wasser ist kalb.', 'Das Wasser ist halt.'] },
    { ok: 'Die Ente schwimmt.', no: ['Die Ente schwitzt.', 'Die Ernte schwimmt.'] },
    { ok: 'Am Bach wächst Minze.', no: ['Am Bach wächst Münze.', 'Am Dach wächst Minze.'] }
  ], [
    { ok: 'Das Wasser fällt auf die Schaufeln.', no: ['Das Wasser fällt auf die Schaukeln.', 'Das Wasser bellt auf die Schaufeln.'] },
    { ok: 'Das Rad klappert leise vor sich hin.', no: ['Das Rad klettert leise vor sich hin.', 'Das Rad klappert leise vor sich hun.'] },
    { ok: 'Der Müller mahlt das Korn zu Mehl.', no: ['Der Müller malt das Korn zu Mehl.', 'Der Müller mahlt das Horn zu Mehl.'] },
    { ok: 'Im Mühlbach schwimmt eine Forelle.', no: ['Im Mühlbach schwimmt eine Kapelle.', 'Im Mühlbach schwimmt eine Forke.'] },
    { ok: 'Die Kinder sitzen am Ufer im Gras.', no: ['Die Kinder sitzen am Ufer im Glas.', 'Die Kinder sitzen am Ofen im Gras.'] }
  ], [
    { ok: 'Früher hat das Wasserrad die schweren Mühlsteine gedreht.', no: ['Früher hat das Wasserglas die schweren Mühlsteine gedreht.', 'Früher hat das Wasserrad die schweren Mühlsteine getrunken.'] },
    { ok: 'Wenn der Bach im Sommer wenig Wasser hat, steht das Rad still.', no: ['Wenn der Bach im Sommer viel Wasser hat, steht das Rad still.', 'Wenn der Bauch im Sommer wenig Wasser hat, steht das Rad still.'] },
    { ok: 'Der Müller ölt jeden Morgen die knarrende Achse.', no: ['Der Müller ölt jeden Morgen die knurrende Achse.', 'Der Müller rölt jeden Morgen die knarrende Achse.'] },
    { ok: 'Am Wasserrad hängen kleine Tropfen, die in der Sonne glitzern.', no: ['Am Wasserrad hängen kleine Tropen, die in der Sonne glitzern.', 'Am Wasserrad hängen kleine Tropfen, die in der Sonne gittern.'] },
    { ok: 'Der Müller erzählt, dass sein Großvater die Mühle gebaut hat.', no: ['Der Müller erzählt, dass sein Großvater die Mühle gekaut hat.', 'Der Müller erzählt, dass sein Großvater die Mühle gebaut hut.'] }
  ]);
  add('minibuch', 'wk_so05d', [
    { title: 'Das Rad', pages: ['Das Rad ist groß.', 'Es ist aus Holz.', 'Das Wasser dreht es.', 'Klapp, klapp, macht das Rad.'],
      q: { q: 'Woraus ist das Rad?', opts: ['aus Holz', 'aus Glas'], ok: 0 } },
    { title: 'Der Müller', e: '👴', pages: ['Der Müller ist alt.', 'Er hat einen Hut.', 'Er sitzt vor der Hütte.', 'Er winkt den Kindern.'],
      q: { q: 'Was hat der Müller?', opts: ['einen Hund', 'einen Hut'], ok: 1 } },
    { title: 'Die Forelle', e: '🐟', pages: ['Eine Forelle ist im Bach.', 'Sie ist flink.', 'Sie hat rote Punkte.', 'Husch, weg ist sie!'],
      q: { q: 'Was hat die Forelle?', opts: ['rote Punkte', 'blaue Streifen'], ok: 0 } },
    { title: 'Nasse Füße', pages: ['Till geht in den Bach.', 'Das Wasser ist kalt.', 'Er ruft: Huh!', 'Dann lacht er.'],
      q: { q: 'Wie ist das Wasser?', opts: ['warm', 'kalt'], ok: 1 } }
  ], [
    { title: 'Die Mühle von früher', pages: ['Früher war die Hütte eine kleine Mühle.', 'Das Wasserrad drehte einen schweren Stein.', 'Der Stein mahlte das Korn zu Mehl.', 'Heute klappert das Rad nur noch zur Freude.'],
      q: { q: 'Was mahlte der Stein?', opts: ['Korn', 'Salz', 'Sand'], ok: 0 } },
    { title: 'Die Wasseramsel', e: '🐦', pages: ['Am Bach wohnt ein kleiner, brauner Vogel.', 'Er hat einen weißen Latz am Hals.', 'Er taucht und läuft unter Wasser über den Grund.', 'Dort sucht er kleine Tiere.'],
      q: { q: 'Was hat der Vogel am Hals?', opts: ['einen weißen Latz', 'einen roten Ring', 'eine Glocke'], ok: 0 } },
    { title: 'Das Schiff aus Rinde', e: '⛵', pages: ['Der Müller schnitzt ein kleines Schiff aus Rinde.', 'Marei steckt ein Blatt als Segel darauf.', 'Sie setzen es oben am Bach ins Wasser.', 'Es schaukelt bis zum Wasserrad.'],
      q: { q: 'Was nimmt Marei als Segel?', opts: ['ein Blatt', 'ein Tuch', 'eine Feder'], ok: 0 } },
    { title: 'Der Krebs', e: '🦞', pages: ['Unter einem Stein im Bach wohnt ein Krebs.', 'Er hat zwei große Scheren.', 'Am Tag versteckt er sich.', 'In der Nacht sucht er Futter.'],
      q: { q: 'Wann sucht der Krebs Futter?', opts: ['am Morgen', 'am Mittag', 'in der Nacht'], ok: 2 } }
  ], [
    { title: 'Wie das Wasserrad sich dreht', e: '⚙️',
      pages: ['Das Wasser fließt durch eine Holzrinne bis über das Rad. Dort fällt es in die Schaufeln.', 'Die Schaufeln werden schwer und sinken nach unten. So dreht sich das Rad immer weiter.', 'Die Achse des Rads führt in die Hütte. Dort kann sie einen Mühlstein oder eine Säge antreiben.'],
      q: { q: 'Warum sinken die Schaufeln nach unten?', opts: ['Weil der Wind bläst.', 'Weil sie voll Wasser und schwer sind.', 'Weil der Müller schiebt.'], ok: 1 } },
    { title: 'Der Eisvogel', e: '🐦',
      pages: ['Blau wie ein Edelstein blitzt ein kleiner Vogel über den Bach. Das ist der Eisvogel.', 'Er sitzt ganz still auf einem Ast über dem Wasser. Mit seinen Augen sucht er kleine Fische.', 'Plötzlich stürzt er sich kopfüber ins Wasser. Mit einem Fisch im Schnabel fliegt er zurück auf seinen Ast.'],
      q: { q: 'Welche Farbe hat der Eisvogel im Buch?', opts: ['blau', 'gelb', 'schwarz'], ok: 0 } },
    { title: 'Müller Anselm erzählt', e: '👴',
      pages: ['Als Müller Anselm ein Junge war, brachten die Bauern ihr Korn auf Eselskarren zur Mühle.', 'Er durfte die Säcke zählen und den Esel tränken.', 'Am Abend war er weiß vom Mehl bis zu den Ohren. Seine Mutter wusch ihn draußen am Bach.'],
      q: { q: 'Womit brachten die Bauern ihr Korn?', opts: ['mit Eselskarren', 'mit dem Boot', 'mit dem Zug'], ok: 0 } },
    { title: 'Die Bachmuschel', e: '🐚',
      pages: ['Im Sand am Grund des Baches liegt eine Muschel. Sie ist dunkel und so groß wie eine Kinderhand.', 'Die Muschel reinigt das Wasser. Sie lebt nur dort, wo der Bach sauber ist.', 'Marei findet eine leere Schale am Ufer. Innen schimmert sie wie Perlmutt.'],
      q: { q: 'Wo lebt die Bachmuschel?', opts: ['nur in sauberen Bächen', 'in jeder Pfütze', 'im Meer'], ok: 0 } }
  ]);

  C.story.push(
    { id: 'wk_so05k1', sheet: 'wk_so05', title: 'Das Floß geht auf Reise', need: 0,
      text: 'Till hat aus fünf Ästen und viel Schnur ein Floß gebaut. Marei näht ein rotes Fähnchen aus einem alten Tuch. Am Bach setzen die Kinder das Floß vorsichtig ins Wasser. Es schwankt, dann treibt es los, vorbei am Schilf und unter der Brücke hindurch. {name}, Marei und Till springen über die Trittsteine hinterher. Am Wasserrad bleibt das Floß in einem Strudel hängen. Ein alter Mann mit Strohhut fischt es mit einem Stock heraus. „Ich bin Anselm“, sagt er. „Früher war meine Hütte eine Mühle.“' },
    { id: 'wk_so05k2', sheet: 'wk_so05', title: 'Der Damm und die Muschel', need: 4,
      text: 'Am nächsten Tag bauen die Kinder einen Damm aus Steinen und Moos. Bald steht das Wasser dahinter wie ein kleiner See. Eine Ente kommt mit ihren Küken und paddelt im Kreis. Müller Anselm schaut zu und nickt zufrieden. „Aber am Ende macht ihr ihn wieder auf“, sagt er, „damit die Fische weiterziehen können.“ Als die Kinder den Damm öffnen, rauscht das Wasser davon. Im Sand am Ufer schimmert etwas: eine leere Muschelschale, innen wie Perlmutt. Sie kommt ins Sommerglas, und das Glas ist nun schon fast halb voll.' }
  );
})(window.L = window.L || {});
