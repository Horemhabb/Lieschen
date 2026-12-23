/* Sommer, Woche 13 (24. – 31. August): Sonnenblumen und Schwalben sammeln sich.
 * Orte: Sonnenblumenfeld (kompo, fehler), Schwalbendraht (weg, rf), Vogelbad (blitz, reim),
 * Gartenbank (brief, puzzle). Aufgaben-ids: <ort>_<form><stufe><nummer>; neue Aufgaben nur hinten anhängen.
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

  C.sheets.push({ id: 'wk_so13', name: 'Sonnenblumen und Schwalben', book: 'Sommer', season: 'sommer', week: 13, color: '#d1a23c' });
  C.wochen.wk_so13 = {
    thema: 'Sonnenblumen und Schwalben sammeln sich',
    gruss: 'Die Sonnenblumen sind größer als alle Kinder, und auf dem Draht sitzen die Schwalben in langen Reihen. Bald fliegen sie fort.',
    vorschau: 'Bald sammeln sich die Schwalben auf dem Draht. Dann nicken die Sonnenblumen schwer.',
    spruch: ['Die Sonnenblume, groß und schwer,', 'schaut der Sonne hinterher.', 'Die Schwalben sitzen Reih an Reih,', 'der Sommer zieht an uns vorbei.'],
    fund: { e: '🌻', t: 'Sonnenblumenkerne' },
    szene: 'Später Augusttag: vorn ein Sonnenblumenfeld auf brauner Erde mit der Bäuerin im Strohhut und einer Meise, daneben das Haus mit rotem Dach, in der Mitte ein langer Draht zwischen zwei Pfosten voller Schwalben, darunter ein Kind und eine Katze, links ein steinernes Vogelbad mit Amsel und Meise, hinten die Gartenbank mit der Großmutter und einem Korb voller Kerne, am Himmel ziehen Vögel.'
  };

  C.places.push(
    { id: 'wk_so13a', sheet: 'wk_so13', name: 'Das Sonnenblumenfeld', acc: 'das Sonnenblumenfeld', to: 'zum Sonnenblumenfeld', dat: 'dem Sonnenblumenfeld',
      unlock: 0, color: '#d4a83a', mix: { kompo: 3, fehler: 3 },
      intro: 'Hier stehen die Sonnenblumen in langen Reihen, höher als jedes Kind. Ihre schweren Köpfe nicken, und eine Meise pickt schon die ersten Kerne. Hier setzen wir lange Wörter zusammen und finden Quatschwörter.',
      outdoor: ['Stell dich neben eine große Blume und schau, wer größer ist.', 'Schau am Morgen und am Abend, wohin eine Sonnenblume blickt.', 'Such eine Blüte und zähl, wie viele Blütenblätter sie hat.', 'Schau, ob ein Vogel an einer Sonnenblume Kerne pickt.'],
      hands: ['Mal eine Sonnenblume mit vielen gelben Blütenblättern und einer braunen Mitte.', 'Leg aus Sonnenblumenkernen eine Spirale auf einen Teller.', 'Steck einen Kern in einen Topf mit Erde und gieß ihn.'],
      bild: 'Ein Sonnenblumenfeld auf brauner Erde, davor die Bäuerin mit Strohhut und eine Meise auf dem Boden.' },
    { id: 'wk_so13b', sheet: 'wk_so13', name: 'Der Schwalbendraht', acc: 'den Schwalbendraht', to: 'zum Schwalbendraht', dat: 'dem Schwalbendraht',
      unlock: 1, color: '#7a8a9a', mix: { weg: 3, rf: 4 },
      intro: 'Zwischen zwei Pfosten ist ein langer Draht gespannt. Darauf sitzen die Schwalben dicht an dicht und zwitschern aufgeregt. Die Katze schaut hinauf, doch die Schwalben sind viel zu flink für sie. Hier lesen wir, welchen Weg die Schwalben nehmen, und prüfen: Stimmt das, oder ist es Quatsch?',
      outdoor: ['Schau, ob du Schwalben auf einer Leitung oder einem Dach sitzen siehst.', 'Zähl die Vögel, die gerade zusammen in einer Reihe sitzen.', 'Lauf mit ausgebreiteten Armen schnelle Kurven wie eine Schwalbe.', 'Schau, wo die Sonne am Mittag steht. Dort ist Süden.'],
      hands: ['Falte aus Papier eine Schwalbe mit spitzen Flügeln.', 'Spann eine Schnur zwischen zwei Stühlen und setz Wäscheklammern als Vögel darauf.', 'Mal eine Karte mit einem Pfeil nach Süden, dorthin, wo die Schwalben fliegen.'],
      bild: 'Ein langer Draht zwischen zwei Pfosten mit vielen Schwalben darauf, darunter ein Kind und eine Katze.' },
    { id: 'wk_so13c', sheet: 'wk_so13', name: 'Das Vogelbad', acc: 'das Vogelbad', to: 'zum Vogelbad', dat: 'dem Vogelbad',
      unlock: 3, color: '#8a9aa0', mix: { blitz: 3, reim: 3 },
      intro: 'Im Garten steht eine Schale aus Stein, gefüllt mit klarem Wasser. Amsel und Meise kommen zum Trinken und Baden, und die Tropfen spritzen. Hier schauen wir blitzschnell auf Wörter und hören, was sich reimt.',
      outdoor: ['Stell an einem heißen Tag eine flache Schale mit Wasser für die Vögel auf.', 'Schau einem Vogel beim Baden zu, ohne ihn zu stören.', 'Such einen Vogel und hör genau, wie er ruft.', 'Spritz mit den Fingern Wasser in die Sonne und schau, wie die Tropfen glitzern.'],
      hands: ['Knete aus Ton oder Salzteig eine kleine Vogeltränke.', 'Mal eine Amsel, die im Wasser badet.', 'Leg aus blauen Dingen einen kleinen Teich auf den Tisch.'],
      bild: 'Ein steinernes Vogelbad mit Wasser, auf dem Rand eine Meise, davor eine Amsel, ringsum bunte Blumen.' },
    { id: 'wk_so13d', sheet: 'wk_so13', name: 'Die Gartenbank', acc: 'die Gartenbank', to: 'zur Gartenbank', dat: 'der Gartenbank',
      unlock: 5, color: '#9a7a52', mix: { brief: 3, puzzle: 3 },
      intro: 'Am Ende des Gartens steht eine Holzbank. Hier sitzt Oma und löst die Kerne aus den Sonnenblumen. Über ihr ziehen die ersten Schwalben fort. Hier lesen wir Briefe zum Abschied vom Sommer und bauen Sätze aus Wortkarten.',
      outdoor: ['Setz dich auf eine Bank und schau eine Weile in den Himmel.', 'Wink den Vögeln zu, die am Himmel vorbeiziehen.', 'Sammle drei Dinge, die dich an diesen Sommer erinnern.', 'Frag die Großen, was sie in diesem Sommer am schönsten fanden.'],
      hands: ['Schreib oder mal einen Brief an die Schwalben.', 'Löse aus einer Sonnenblume die Kerne und füll sie in ein Säckchen.', 'Bastle eine Schachtel für deine Sommerschätze.'],
      bild: 'Eine Holzbank im Garten, darauf die Großmutter, daneben ein Korb mit Kernen, ringsum Sonnenblumen, am Himmel ziehen Schwalben.' }
  );

  /* ---- a: Das Sonnenblumenfeld ---- */
  add('kompo', 'wk_so13a', [
    { parts: ['Sonnen', 'blume'], w: 'Son|nen|blu|me', e: '🌻' },
    { parts: ['Blumen', 'feld'], w: 'Blu|men|feld' },
    { parts: ['Garten', 'tor'], w: 'Gar|ten|tor' },
    { parts: ['Vogel', 'bad'], w: 'Vo|gel|bad', e: '🐦' },
    { parts: ['Haus', 'dach'], w: 'Haus|dach', e: '🏠' }
  ], [
    { parts: ['Sonnenblumen', 'kern'], w: 'Son|nen|blu|men|kern', e: '🌻' },
    { parts: ['Schwalben', 'nest'], w: 'Schwal|ben|nest' },
    { parts: ['Garten', 'bank'], w: 'Gar|ten|bank' },
    { parts: ['Blüten', 'blatt'], w: 'Blü|ten|blatt', e: '🌼' },
    { parts: ['Spät', 'sommer'], w: 'Spät|som|mer' }
  ], [
    { parts: ['Sonnenblumen', 'feld'], w: 'Son|nen|blu|men|feld', e: '🌻', decoy: ['Wald'] },
    { parts: ['Vogel', 'futter', 'haus'], w: 'Vo|gel|fut|ter|haus', decoy: ['Butter'] },
    { parts: ['Schwalben', 'flug'], w: 'Schwal|ben|flug', decoy: ['Pflug'] },
    { parts: ['Abschieds', 'lied'], w: 'Ab|schieds|lied', decoy: ['Lid'] },
    { parts: ['Sommer', 'ende'], w: 'Som|mer|en|de', decoy: ['Ente'] }
  ]);
  add('fehler', 'wk_so13a', [
    { s: 'Die Sonnenblume ist gelb.', swap: ['gelb', 'Geld'], no: ['Gans', 'gern'] },
    { s: 'Die Meise pickt Kerne.', swap: ['Kerne', 'Sterne'], no: ['Kräne', 'Kanne'] },
    { s: 'Die Katze sitzt im Gras.', swap: ['Katze', 'Tatze'], no: ['Kanne', 'Kasse'] },
    { s: 'Die Schwalbe fliegt.', swap: ['Schwalbe', 'Schachtel'], no: ['Schaukel', 'Schüssel'] },
    { s: 'Oma sitzt auf der Bank.', swap: ['Bank', 'Bart'], no: ['Band', 'Bach'] }
  ], [
    { s: 'Die Schwalben sitzen in einer langen Reihe.', swap: ['Reihe', 'Reise'], no: ['Reibe', 'Raupe'] },
    { s: 'Die Sonnenblume dreht ihren Kopf zur Sonne.', swap: ['Kopf', 'Topf'], no: ['Knopf', 'Zopf'] },
    { s: 'Im Vogelbad planschen zwei Amseln.', swap: ['Amseln', 'Ampeln'], no: ['Angeln', 'Achseln'] },
    { s: 'Die Katze schaut zu den Vögeln hinauf.', swap: ['Vögeln', 'Nudeln'], no: ['Nadeln', 'Vasen'] },
    { s: 'Oma füllt die Kerne in einen Korb.', swap: ['Korb', 'Kork'], no: ['Kopf', 'Kamm'] }
  ], [
    { s: 'Bevor die Schwalben in den Süden fliegen, üben die Jungen das lange Fliegen.', swap: ['Süden', 'Sägen'], no: ['Socken', 'Suppen'] },
    { s: 'Die reifen Sonnenblumen sind so schwer, dass sie ihre Köpfe hängen lassen.', swap: ['Köpfe', 'Zöpfe'], no: ['Töpfe', 'Knöpfe'] },
    { s: 'Am Abend fliegen die Schwalben tief über die Wiese und fangen Mücken.', swap: ['Mücken', 'Brücken'], no: ['Mützen', 'Mäntel'] },
    { s: 'Oma hebt die Kerne für den Winter auf, dann haben die Meisen etwas zu fressen.', swap: ['Winter', 'Winkel'], no: ['Wimpel', 'Wecker'] },
    { s: 'Wenn der September beginnt, sind viele Schwalben schon auf ihrer weiten Reise.', swap: ['Reise', 'Hose'], no: ['Reibe', 'Rose'] }
  ]);

  /* ---- b: Der Schwalbendraht ---- */
  add('weg', 'wk_so13b', [
    { text: 'Flieg zum Draht. Dann flieg zum Dach.',
      marks: [{ id: 'draht', e: '〰️', label: 'Draht' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'dach', e: '🏠', label: 'Dach' }, { id: 'teich', e: '🦆', label: 'Teich' }], order: ['draht', 'dach'] },
    { text: 'Geh zur Katze. Dann geh zum Haus.',
      marks: [{ id: 'blume', e: '🌻', label: 'Blume' }, { id: 'katze', e: '🐈', label: 'Katze' }, { id: 'bank', e: '🪑', label: 'Bank' }, { id: 'haus', e: '🏠', label: 'Haus' }], order: ['katze', 'haus'] },
    { text: 'Lauf zur Bank. Dann lauf zum Korb.',
      marks: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'katze', e: '🐈', label: 'Katze' }, { id: 'bank', e: '🪑', label: 'Bank' }, { id: 'blume', e: '🌻', label: 'Blume' }], order: ['bank', 'korb'] },
    { text: 'Flieg zum Teich. Dann flieg zum Nest.',
      marks: [{ id: 'feld', e: '🌾', label: 'Feld' }, { id: 'teich', e: '🦆', label: 'Teich' }, { id: 'stall', e: '🐴', label: 'Stall' }, { id: 'nest', e: '🐣', label: 'Nest' }], order: ['teich', 'nest'] }
  ], [
    { text: 'Die Schwalbe fliegt erst zum Stall, dann zum Teich und dann zum Draht.',
      marks: [{ id: 'stall', e: '🐴', label: 'Stall' }, { id: 'wald', e: '🌲', label: 'Wald' }, { id: 'teich', e: '🦆', label: 'Teich' }, { id: 'draht', e: '〰️', label: 'Draht' }, { id: 'haus', e: '🏠', label: 'Haus' }], order: ['stall', 'teich', 'draht'] },
    { text: 'Die Katze schleicht zum Vogelbad. Danach geht sie zur Bank und legt sich in die Sonne.',
      marks: [{ id: 'bank', e: '🪑', label: 'Bank' }, { id: 'vogelbad', e: '⛲', label: 'Vogelbad' }, { id: 'draht', e: '〰️', label: 'Draht' }, { id: 'tor', e: '🚪', label: 'Tor' }, { id: 'feld', e: '🌻', label: 'Feld' }], order: ['vogelbad', 'bank'] },
    { text: 'Hol den Korb von der Bank. Bring ihn zum Feld und dann zurück zum Haus.',
      marks: [{ id: 'haus', e: '🏠', label: 'Haus' }, { id: 'bank', e: '🪑', label: 'Bank' }, { id: 'feld', e: '🌻', label: 'Feld' }, { id: 'draht', e: '〰️', label: 'Draht' }, { id: 'teich', e: '🦆', label: 'Teich' }], order: ['bank', 'feld', 'haus'] },
    { text: 'Wir gehen am Teich vorbei zum Stall. Dort zeigt uns Hanne die Nester der Schwalben.',
      marks: [{ id: 'wiese', e: '🌼', label: 'Wiese' }, { id: 'teich', e: '🦆', label: 'Teich' }, { id: 'stall', e: '🐴', label: 'Stall' }, { id: 'haus', e: '🏠', label: 'Haus' }, { id: 'kirche', e: '⛪', label: 'Kirche' }], order: ['teich', 'stall'] }
  ], [
    { text: 'Die jungen Schwalben üben. Sie fliegen vom Stall zum Kirchturm und von dort hinunter zum Bach. Zuletzt ruhen sie sich auf dem Draht aus.',
      marks: [{ id: 'kirche', e: '⛪', label: 'Kirchturm' }, { id: 'stall', e: '🐴', label: 'Stall' }, { id: 'wald', e: '🌲', label: 'Wald' }, { id: 'bach', e: '🏞️', label: 'Bach' }, { id: 'draht', e: '〰️', label: 'Draht' }, { id: 'haus', e: '🏠', label: 'Haus' }], order: ['stall', 'kirche', 'bach', 'draht'] },
    { text: 'Vom Dorf aus fliegen die Schwalben nicht nach Norden. Sie ziehen über die Berge und über das Meer, bis nach Afrika.',
      marks: [{ id: 'meer', e: '🌊', label: 'Meer' }, { id: 'dorf', e: '🏠', label: 'Dorf' }, { id: 'norden', e: '❄️', label: 'Norden' }, { id: 'afrika', e: '🌍', label: 'Afrika' }, { id: 'berge', e: '⛰️', label: 'Berge' }], order: ['dorf', 'berge', 'meer', 'afrika'] },
    { text: 'Erst trinkt die Schwalbe im Flug am Teich. Dann fängt sie Mücken über der Wiese. Am Abend kehrt sie in den Stall zurück, nicht auf den Draht.',
      marks: [{ id: 'draht', e: '〰️', label: 'Draht' }, { id: 'teich', e: '🦆', label: 'Teich' }, { id: 'feld', e: '🌾', label: 'Feld' }, { id: 'stall', e: '🐴', label: 'Stall' }, { id: 'wiese', e: '🌼', label: 'Wiese' }], order: ['teich', 'wiese', 'stall'] },
    { text: 'Till sucht die Katze. Er schaut unter der Bank nach, dann im Feld bei den Sonnenblumen. Schließlich findet er sie unter dem Draht, wo sie zu den Schwalben hinaufschaut.',
      marks: [{ id: 'haus', e: '🏠', label: 'Haus' }, { id: 'bank', e: '🪑', label: 'Bank' }, { id: 'draht', e: '〰️', label: 'Draht' }, { id: 'feld', e: '🌻', label: 'Feld' }, { id: 'teich', e: '🦆', label: 'Teich' }], order: ['bank', 'feld', 'draht'] }
  ]);
  add('rf', 'wk_so13b', [
    { s: 'Schwalben können fliegen.', r: true },
    { s: 'Die Sonnenblume ist blau.', r: false, why: 'Die Sonnenblume blüht gelb.' },
    { s: 'Eine Katze hat Federn.', r: false, why: 'Eine Katze hat ein Fell.' },
    { s: 'Auf dem Draht sitzen Vögel.', r: true },
    { s: 'Die Sonne scheint in der Nacht.', r: false, why: 'In der Nacht ist die Sonne nicht zu sehen.' }
  ], [
    { s: 'Schwalben fangen Mücken im Flug.', r: true },
    { s: 'Im Herbst fliegen die Schwalben in den Süden.', r: true },
    { s: 'Die Schwalben bauen ihr Nest aus Schnee.', r: false, why: 'Schwalben bauen ihre Nester aus Lehm.' },
    { s: 'Sonnenblumen wachsen unter der Erde.', r: false, why: 'Sonnenblumen wachsen hoch zum Himmel.' },
    { s: 'Meisen fressen gern Sonnenblumenkerne.', r: true }
  ], [
    { s: 'Die Schwalben bleiben im Winter hier und schlafen im warmen Stall.', r: false, why: 'Im Winter finden Schwalben hier keine Mücken. Darum fliegen sie nach Afrika.' },
    { s: 'Junge Sonnenblumen drehen ihre Köpfe mit der Sonne von Osten nach Westen.', r: true, why: 'Am Morgen schauen sie nach Osten, am Abend nach Westen.' },
    { s: 'Bevor sie fortfliegen, sammeln sich die Schwalben auf Drähten und Dächern.', r: true },
    { s: 'Aus Sonnenblumenkernen kann man Öl pressen.', r: true },
    { s: 'Eine Schwalbe findet im Frühling nie mehr zu ihrem alten Nest zurück.', r: false, why: 'Viele Schwalben kommen jedes Jahr zu ihrem alten Nest zurück.' }
  ]);

  /* ---- c: Das Vogelbad ---- */
  add('blitz', 'wk_so13c', [
    { w: 'Bad', no: ['Rad', 'Bart'] },
    { w: 'Meise', no: ['Reise', 'Meile'] },
    { w: 'Amsel', no: ['Ampel', 'Insel'] },
    { w: 'Stein', no: ['Stern', 'Stiel'] },
    { w: 'nass', no: ['Nase', 'Nuss'] }
  ], [
    { w: 'Tropfen', no: ['Tropen', 'Topfen'] },
    { w: 'Schale', no: ['Schal', 'Schule'] },
    { w: 'baden', no: ['bauen', 'laden'] },
    { w: 'Flügel', no: ['Hügel', 'Flegel'] },
    { w: 'trinken', no: ['tanken', 'trocken'] }
  ], [
    { w: 'Vogeltränke', no: ['Vogelschränke', 'Vogeltränen'] },
    { w: 'Sonnenblume', no: ['Sonnenbrille', 'Sommerblume'] },
    { w: 'zwitschern', no: ['zwinkern', 'zittern'] },
    { w: 'Gefieder', no: ['Gefiedel', 'Geflüster'] },
    { w: 'planschen', no: ['plaudern', 'planten'] }
  ]);
  add('reim', 'wk_so13c', [
    { words: ['Bad', 'Rad', 'Bank', 'Pfad'], odd: 2, rime: 'ad' },
    { words: ['Stein', 'Bad', 'Bein', 'klein'], odd: 1, rime: 'ein' },
    { words: ['Kern', 'Stern', 'fern', 'Korb'], odd: 3, rime: 'ern' },
    { words: ['Meise', 'Maus', 'Haus', 'Laus'], odd: 0, rime: 'aus' },
    { words: ['Hut', 'gut', 'Hand', 'Mut'], odd: 2, rime: 'ut' }
  ], [
    { words: ['Amsel', 'Meise', 'Reise', 'Weise'], odd: 0, rime: 'eise' },
    { words: ['Feder', 'Leder', 'jeder', 'Vogel'], odd: 3, rime: 'eder' },
    { words: ['Tropfen', 'klopfen', 'Tropen', 'Hopfen'], odd: 2, rime: 'opfen' },
    { words: ['Flügel', 'Flöte', 'Hügel', 'Bügel'], odd: 1, rime: 'ügel' },
    { words: ['baden', 'Faden', 'laden', 'Boden'], odd: 3, rime: 'aden' }
  ], [
    { words: ['Vogelbad', 'Gartenpfad', 'Vogelnest', 'Wagenrad'], odd: 2, rime: 'ad' },
    { words: ['Sommerwind', 'Sonnenkind', 'Sommerlicht', 'Abendwind'], odd: 2, rime: 'ind' },
    { words: ['Schwalbennest', 'Schwalbenflug', 'Wasserkrug', 'Bauernpflug'], odd: 0, rime: 'ug' },
    { words: ['Federkleid', 'Sommerzeit', 'Erntezeit', 'Federball'], odd: 3, rime: 'eit' },
    { words: ['Sonnenschein', 'Kieselstein', 'Gartenzaun', 'Mondenschein'], odd: 2, rime: 'ein' }
  ]);

  /* ---- d: Die Gartenbank ---- */
  add('brief', 'wk_so13d', [
    { from: 'Die Schwalbe', text: 'Hallo {name}! Bald fliege ich fort. Im Frühling komme ich wieder. Deine Schwalbe',
      qs: [{ q: 'Wann kommt die Schwalbe wieder?', opts: ['im Frühling', 'im Winter', 'morgen'], ok: 0 }] },
    { from: 'Oma', text: 'Hallo {name}! Ich sitze auf der Bank. Komm und hilf mir mit den Kernen. Deine Oma',
      qs: [{ q: 'Wo sitzt Oma?', opts: ['im Stall', 'auf der Bank', 'am Bach'], ok: 1 }] },
    { from: 'Die Meise', text: 'Hallo {name}! Die Kerne sind reif. Lass mir ein paar übrig! Deine Meise',
      qs: [{ q: 'Was soll {name} übrig lassen?', opts: ['Äpfel', 'Nüsse', 'Kerne'], ok: 2 }] },
    { from: 'Till', text: 'Hallo {name}! Heute Abend sitzen wir alle im Garten. Bring eine Laterne mit. Dein Till',
      qs: [{ q: 'Was soll {name} mitbringen?', opts: ['einen Ball', 'eine Laterne', 'einen Kuchen'], ok: 1 }] }
  ], [
    { from: 'Bäuerin Hanne', text: 'Liebes Sommerkind, die Sonnenblumen sind reif. Am Samstag schneiden wir die Köpfe ab. Bring bitte einen Korb und eine Schere mit. Deine Hanne',
      qs: [{ q: 'Wann schneiden sie die Köpfe ab?', opts: ['am Montag', 'am Samstag', 'am Sonntag'], ok: 1 },
           { q: 'Was soll das Kind mitbringen?', opts: ['Korb und Schere', 'Eimer und Schaufel', 'Hut und Schal'], ok: 0 }] },
    { from: 'Die Schwalben', text: 'Liebe Kinder, wir sitzen schon auf dem Draht. Wenn der Wind günstig ist, fliegen wir los. Passt gut auf unsere Nester im Stall auf! Eure Schwalben',
      qs: [{ q: 'Wo sitzen die Schwalben?', opts: ['auf dem Dach', 'auf dem Draht', 'im Baum'], ok: 1 },
           { q: 'Worauf sollen die Kinder aufpassen?', opts: ['auf die Nester', 'auf die Katze', 'auf den Wind'], ok: 0 }] },
    { from: 'Marei', text: 'Hallo {name}, unser Sommerglas ist fast voll. Am Sonntag schauen wir alle Schätze an. Komm zur Gartenbank, ich bringe Kekse mit. Deine Marei',
      qs: [{ q: 'Was ist fast voll?', opts: ['der Korb', 'das Sommerglas', 'die Kanne'], ok: 1 },
           { q: 'Wo treffen sie sich?', opts: ['an der Gartenbank', 'am Vogelbad', 'im Feld'], ok: 0 }] },
    { from: 'Imker Jost', text: 'Hallo {name}, die Bienen bereiten sich schon auf den Herbst vor. Ich habe dir ein Glas Honig auf die Bank gestellt. Iss ihn im Winter, dann denkst du an den Sommer. Dein Jost',
      qs: [{ q: 'Wo steht der Honig?', opts: ['auf der Bank', 'im Keller', 'am Stand'], ok: 0 },
           { q: 'Wann soll {name} den Honig essen?', opts: ['sofort', 'im Winter', 'im Frühling'], ok: 1 }] }
  ], [
    { from: 'Oma', text: 'Liebes Kind, die Sonnenblumen lassen ihre Köpfe hängen, denn sie sind schwer von Kernen. Einen Teil der Kerne trocknen wir für die Vögel. Wenn im Winter Schnee liegt, streuen wir sie ins Futterhaus. Die übrigen Kerne heben wir auf und säen sie im Frühling wieder aus. Deine Oma',
      qs: [{ q: 'Warum hängen die Sonnenblumen ihre Köpfe?', opts: ['Sie sind müde.', 'Sie sind schwer von Kernen.', 'Es regnet.'], ok: 1 },
           { q: 'Wohin kommen die Kerne im Winter?', opts: ['ins Futterhaus', 'in den Kuchen', 'in den Garten'], ok: 0 },
           { q: 'Was geschieht im Frühling mit den übrigen Kernen?', opts: ['Man isst sie.', 'Man sät sie aus.', 'Man verschenkt sie.'], ok: 1 }] },
    { from: 'Die alte Schwalbe', text: 'Liebe Kinder vom Hof, morgen früh brechen wir auf. Der Weg nach Afrika ist weit, über Berge, Meer und Wüste. Unterwegs fangen wir Mücken im Flug, so behalten wir unsere Kraft. Im April, wenn die Kirschbäume blühen, sind wir wieder in eurem Stall. Eure alte Schwalbe',
      qs: [{ q: 'Wohin fliegen die Schwalben?', opts: ['nach Afrika', 'in den Wald', 'auf die Alm'], ok: 0 },
           { q: 'Was fressen sie unterwegs?', opts: ['Körner', 'Mücken', 'Beeren'], ok: 1 },
           { q: 'Wann kommen sie wieder?', opts: ['im Dezember', 'im April', 'im August'], ok: 1 }] },
    { from: 'Bäuerin Hanne', text: 'Liebes Sommerkind, jetzt hat der Sommer nur noch wenige Tage. Ich danke dir für deine Hilfe am Erdbeerstand, beim Heu und bei der Ernte. Bald beginnt der Herbst, und die Äpfel werden rot. Dann brauche ich wieder fleißige Hände und einen großen Korb. Deine Hanne',
      qs: [{ q: 'Wobei hat das Kind geholfen?', opts: ['beim Schneeschippen', 'bei der Ernte', 'beim Eierfärben'], ok: 1 },
           { q: 'Was wird im Herbst rot?', opts: ['die Äpfel', 'die Erdbeeren', 'die Sonnenblumen'], ok: 0 },
           { q: 'Was braucht Hanne im Herbst?', opts: ['einen Schlitten', 'einen großen Korb', 'eine Gießkanne'], ok: 1 }] },
    { from: 'Die Meise', text: 'Hallo {name}! Ich bleibe den ganzen Winter hier, anders als die Schwalben. Im Sommer fresse ich Raupen und Käfer. Doch wenn es kalt wird, freue ich mich über Sonnenblumenkerne. Häng mir bitte eine Sonnenblume an den Zaun. Deine Meise',
      qs: [{ q: 'Wer bleibt im Winter hier?', opts: ['die Meise', 'die Schwalbe', 'der Storch'], ok: 0 },
           { q: 'Was frisst die Meise im Sommer?', opts: ['Kerne', 'Raupen und Käfer', 'Brot'], ok: 1 },
           { q: 'Wohin soll {name} die Sonnenblume hängen?', opts: ['an den Baum', 'an das Fenster', 'an den Zaun'], ok: 2 }] }
  ]);
  add('puzzle', 'wk_so13d', [
    { s: 'Oma sitzt auf der Bank.', chunks: ['Oma', 'sitzt', 'auf der Bank.'] },
    { s: 'Die Blume ist groß.', chunks: ['Die Blume', 'ist', 'groß.'] },
    { s: 'Der Korb ist voll.', chunks: ['Der Korb', 'ist', 'voll.'] },
    { s: 'Die Meise pickt Kerne.', chunks: ['Die Meise', 'pickt', 'Kerne.'] },
    { s: 'Die Schwalben fliegen fort.', chunks: ['Die Schwalben', 'fliegen', 'fort.'] }
  ], [
    { s: 'Oma löst die Kerne aus der Blume.', chunks: ['Oma', 'löst', 'die Kerne', 'aus der Blume.'] },
    { s: 'Die Sonne scheint warm auf die Bank.', chunks: ['Die Sonne', 'scheint', 'warm', 'auf die Bank.'] },
    { s: 'Am Himmel ziehen die Schwalben vorbei.', chunks: ['Am Himmel', 'ziehen', 'die Schwalben', 'vorbei.'] },
    { s: 'Marei bringt Kekse für alle mit.', chunks: ['Marei', 'bringt', 'Kekse', 'für alle mit.'] },
    { s: 'Die Katze schläft unter der Bank.', chunks: ['Die Katze', 'schläft', 'unter', 'der Bank.'] }
  ], [
    { s: 'Auf der Bank erzählt Oma von früheren Sommern.', chunks: ['Auf der Bank', 'erzählt', 'Oma', 'von früheren', 'Sommern.'] },
    { s: 'Wenn die Schwalben fortfliegen, wird es bald Herbst.', chunks: ['Wenn', 'die Schwalben', 'fortfliegen,', 'wird es', 'bald Herbst.'] },
    { s: 'Die Kinder legen ihre Sommerschätze in eine Schachtel.', chunks: ['Die Kinder', 'legen', 'ihre Sommerschätze', 'in eine', 'Schachtel.'] },
    { s: 'Im Frühling säen wir die Kerne wieder aus.', chunks: ['Im Frühling', 'säen', 'wir', 'die Kerne', 'wieder aus.'] },
    { s: 'Zum Abschied winken alle den Schwalben lange nach.', chunks: ['Zum Abschied', 'winken', 'alle', 'den Schwalben', 'lange nach.'] }
  ]);

  C.story.push({ id: 'wk_so13k1', sheet: 'wk_so13', title: 'Die Schwalben auf dem Draht', need: 0,
    text: 'In der letzten Augustwoche sitzen die Schwalben dicht an dicht auf dem Draht über dem Hof. Sie zwitschern, als hätten sie sich viel zu erzählen. „Sie besprechen die weite Reise“, sagt Bäuerin Hanne. {name}, Marei und Till legen die Köpfe in den Nacken und zählen, bis sie durcheinanderkommen. Die Katze sitzt darunter und blinzelt, doch die Schwalben sind viel zu flink für sie. Hinter dem Haus lassen die Sonnenblumen ihre schweren Köpfe hängen. Eine Meise hängt kopfüber an einer Blüte und pickt den ersten Kern.' });
  C.story.push({ id: 'wk_so13k2', sheet: 'wk_so13', title: 'Das volle Glas', need: 4,
    text: 'Am letzten Abend des Sommers sitzen alle bei Oma auf der Gartenbank. Marei stellt das Sommerglas auf den Tisch und schraubt es auf. Behutsam nehmen die Kinder die Schätze heraus: das Erdbeerblatt, das Kleeblatt, die Eulenfeder, die Muschel vom Bach und noch viele mehr, bis hin zur Kamillenblüte, dem Stück Wabe, dem Strohpüppchen und dem kleinen Kristall. Zu jedem Ding fällt ihnen eine Geschichte ein. Zuletzt legt Till eine Handvoll Sonnenblumenkerne obenauf. Da ziehen über ihnen die Schwalben in einem langen Bogen nach Süden. {name} winkt ihnen nach, bis sie ganz klein geworden sind. „Im Frühling kommen sie wieder“, sagt Oma, „und bald bringt der Herbst seine Äpfel.“' });
})(window.L = window.L || {});
