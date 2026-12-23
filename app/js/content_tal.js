/* Lieschen – Inhalte für das zweite Kartenblatt „Das Handwerkertal“.
 * Läuft nach content.js und content_mehr.js und hängt an L.content an:
 * Blatt, fünf Orte, Aufgabenstellungen und Lob der zwölf neuen Übungsformen,
 * die Übungsdaten (L.content[typ]) und den zweiten Teil der Geschichte.
 * Handwerks-Fakten nach docs/recherche/waldorf-winter-handwerk.md, Abschnitt 3.
 * Silbengrenzen mit „|“. Emoji sind Bild-Platzhalter.
 */
(function (L) {
  'use strict';
  var C = L.content;

  // trägt den Ort in jeden Eintrag einer Liste ein
  function at(place, list) {
    list.forEach(function (x) { x.place = place; });
    return list;
  }
  function add(typ, list) {
    C[typ] = (C[typ] || []).concat(list);
  }

  /* ---------- Kartenblatt ---------- */
  C.sheets.push({ id: 'tal', name: 'Das Handwerkertal', book: 'Vom Faden zum Licht', after: 'dorf' });

  /* ---------- Orte im Handwerkertal ---------- */
  C.places.push(
    {
      id: 'schaeferei', sheet: 'tal', name: 'Schäferei', acc: 'die Schäferei', to: 'zur Schäferei', dat: 'der Schäferei',
      unlock: 0, color: '#8d8f6b', mix: { silben: 4, blitz: 3 },
      intro: 'Auf der Weide grasen die Schafe. Ihre Wolle ist weich wie eine Wolke. Hier legen wir Wörter aus Silben, Stück für Stück.',
      outdoor: [
        'Geh hinaus und klatsch die Silben: Wie-se, Wol-ke, Schaf-stall.',
        'Wenn du Schafe siehst: Zähl sie. Sind auch Lämmer dabei?',
        'Lauf über eine Wiese wie ein Hirtenhund, in großen Bögen.',
        'Such an Zäunen und Hecken: Ist dort ein Büschel Wolle hängen geblieben?'
      ],
      hands: [
        'Zupf ein Stück Wolle ganz locker auseinander, bis es aussieht wie eine Wolke.',
        'Wickle einen langen Wollfaden zu einem kleinen Knäuel.',
        'Leg aus weißer Wolle ein Schaf auf ein dunkles Papier.',
        'Roll ein Stück Wolle zwischen deinen Händen hin und her. Wird es ein dünner Faden?'
      ]
    },
    {
      id: 'weberei', sheet: 'tal', name: 'Weberei', acc: 'die Weberei', to: 'zur Weberei', dat: 'der Weberei',
      unlock: 2, color: '#a4506a', mix: { puzzle: 4, treppe: 2 },
      intro: 'In der Weberei klappert der Webstuhl. Faden um Faden wird ein Tuch. So wachsen auch Sätze, Wort für Wort.',
      outdoor: [
        'Such draußen ein Spinnennetz. Wie hat die Spinne ihre Fäden gelegt?',
        'Leg zwei Grashalme oder zwei Stöckchen über Kreuz.',
        'Schau in die Bäume: Wo kreuzen sich die Zweige wie Fäden?',
        'Such draußen drei Farben, die du für einen Schal nehmen würdest.'
      ],
      hands: [
        'Wickle einen Wollfaden viele Male um eine Pappe. Dann führ einen zweiten Faden drüber und drunter.',
        'Flicht aus drei Wollfäden einen Zopf.',
        'Webe mit Papierstreifen: einer drüber, einer drunter, immer abwechselnd.'
      ]
    },
    {
      id: 'korb', sheet: 'tal', name: 'Korbmacherei', acc: 'die Korbmacherei', to: 'zur Korbmacherei', dat: 'der Korbmacherei',
      unlock: 4, color: '#a0783a', mix: { kompo: 3, luecke: 3, spur: 1 },
      intro: 'Am Bach stehen die Weiden. Aus ihren langen Ruten flicht die Korbmacherin Körbe. Aus kleinen Wörtern flechten wir lange.',
      outdoor: [
        'Such mit einem Erwachsenen eine Weide. Ihre Zweige sind lang und biegsam.',
        'Sammle drei lange, dünne Zweige. Welcher lässt sich am besten biegen?',
        'Lauf die Form von heute draußen nach. Oder zeichne sie in den Schnee oder in den Sand.',
        'Such in einer Hecke ein Vogelnest. Nur anschauen, nicht anfassen!'
      ],
      hands: [
        'Steck drei Stöcke in die Erde. Flicht einen langen Zweig vor und hinter den Stöcken hindurch.',
        'Flicht drei Zweige oder Grashalme: einer drüber, einer drunter.',
        'Leg einen trockenen Zweig über Nacht in Wasser. Lässt er sich am Morgen besser biegen?'
      ]
    },
    {
      id: 'toepferei', sheet: 'tal', name: 'Töpferei', acc: 'die Töpferei', to: 'zur Töpferei', dat: 'der Töpferei',
      unlock: 6, color: '#b0643c', mix: { tu: 3, wer: 3 },
      intro: 'In der Töpferei dreht sich die Scheibe. Aus weichem Ton wird ein Krug. Lies genau, dann weißt du, was zu tun ist.',
      outdoor: [
        'Such draußen feuchte Erde und drück deinen Daumen hinein.',
        'Such einen Stein, der so rund ist wie ein Krug.',
        'Wo findest du draußen etwas aus Ton? Vielleicht einen Blumentopf.',
        'Forme mit beiden Händen eine Schale aus Schnee oder Sand.'
      ],
      hands: [
        'Roll aus Knete oder Ton eine lange Wurst. Wickle sie zu einer Schnecke.',
        'Leg Tonwürste im Kreis aufeinander. So wächst ein kleiner Topf.',
        'Drück mit dem Daumen eine Mulde in eine Kugel aus Knete. Fertig ist eine kleine Schale.'
      ]
    },
    {
      id: 'imkerei', sheet: 'tal', name: 'Imkerei und Kerzen', acc: 'die Imkerei', to: 'zur Imkerei', dat: 'der Imkerei',
      unlock: 8, color: '#c8962a', mix: { wfrage: 3, folge: 2 },
      intro: 'Bei der Imkerei summt es leise. Die Bienen schenken uns Honig und Wachs. Aus Wachs werden Kerzen für die dunkle Zeit.',
      outdoor: [
        'Such draußen etwas mit sechs Ecken oder sechs Spitzen. Eine Schneeflocke vielleicht?',
        'Im Winter fliegen kaum Bienen. Such Knospen, die schon auf den Frühling warten.',
        'Schau in der Dämmerung hinaus. Wo leuchten schon Lichter in den Fenstern?',
        'Wenn du Bienen siehst: Bleib ruhig stehen und schau ihnen zu.'
      ],
      hands: [
        'Leg einen Docht an den Rand einer Platte aus Bienenwachs. Roll sie fest auf. Fertig ist eine Kerze.',
        'Knete ein Stück Bienenwachs in deinen warmen Händen, bis es weich ist. Forme eine kleine Biene.',
        'Kerzenziehen geht nur mit einem Erwachsenen. Das Wachs wird im Wasserbad warm gemacht.'
      ]
    }
  );

  /* ---------- Aufgabenstellungen der neuen Übungsformen ---------- */
  var tasks = {
    silben: { text: 'Leg die Silben so, dass ein Wort entsteht.',
              tip: 'Sprich das Wort langsam und klatsch dabei. Welche Silbe hörst du zuerst?' },
    blitz:  { text: 'Schau genau hin! Welches Wort hast du gesehen?',
              tip: 'Merk dir den ersten Buchstaben. Dann schau auf die Mitte und auf das Ende.' },
    kompo:  { text: 'Bau aus den Teilen ein langes Wort.',
              tip: 'Lies jeden Teil für sich. Oft sagt der letzte Teil, was es ist: Ein Brotkorb ist ein Korb.' },
    luecke: { text: 'Welches Wort passt in die Lücke?',
              tip: 'Lies den Satz mit jedem Wort einmal. Bei welchem Wort ergibt der Satz einen Sinn?' },
    puzzle: { text: 'Leg die Wörter so, dass ein Satz entsteht.',
              tip: 'Lies alle Karten. Welche Karte passt an den Anfang? Die Karte mit dem Punkt kommt ans Ende.' },
    treppe: { text: 'Lies Stufe für Stufe. Der Satz wächst.',
              tip: 'Lies zuerst, was du schon kennst. Dann such das Wort, das neu dazugekommen ist.' },
    tu:     { text: 'Lies den Auftrag und tu, was er sagt.',
              tip: 'Such zuerst das Tunwort: Was sollst du tun? Dann such, womit und wohin.' },
    wer:    { text: 'Wer ist gemeint? Tipp es an.',
              say: 'Ein Wort ist markiert. Wer oder was ist damit gemeint? Tipp es an.',
              tip: 'Er und ihn passen zu der, sie passt zu die, es passt zu das. Lies den Satz davor noch einmal.' },
    wfrage: { text: 'Lies den Text. Tipp dann die Antwort im Text an.',
              tip: 'Lies die Frage genau. Bei Wo suchst du einen Ort, bei Wer einen Menschen oder ein Tier. Such dann den passenden Satz.' },
    folge:  { text: 'Was kommt zuerst? Bring die Sätze in die richtige Reihenfolge.',
              tip: 'Stell dir alles wie einen kleinen Film vor. Achte auf Wörter wie zuerst, dann und zum Schluss.' },
    echo:   { text: 'Lies selbst. Wenn du magst, hör vorher zu.',
              tip: 'Lies langsam und mach am Punkt eine kleine Pause. Tipp ein Wort an, wenn du es hören willst.' },
    spur:   { text: 'Fahr die Form mit dem Finger nach.',
              tip: 'Fang am Punkt an und fahr ganz langsam. Du kannst die Form auch zuerst in die Luft malen.' }
  };
  Object.keys(tasks).forEach(function (k) { C.tasks[k] = tasks[k]; });

  /* ---------- Schäferei: Silben-Baukasten ---------- */
  add('silben', at('schaeferei', [
    // Stufe 1: zwei Silben, kurze Wörter
    { id: 'si1', lvl: 1, w: 'Wol|le', e: '🧶' },
    { id: 'si2', lvl: 1, w: 'Läm|mer', e: '🐑' },
    { id: 'si3', lvl: 1, w: 'Hun|de', e: '🐕' },
    { id: 'si4', lvl: 1, w: 'Sche|re', e: '✂️' },
    { id: 'si5', lvl: 1, w: 'Zie|ge', e: '🐐' },
    { id: 'si6', lvl: 1, w: 'Ha|se', e: '🐇' },
    { id: 'si7', lvl: 1, w: 'Wol|ke', e: '☁️' },
    { id: 'si8', lvl: 1, w: 'So|cken', e: '🧦' },
    { id: 'si9', lvl: 1, w: 'Fla|sche', e: '🍼' },
    // Stufe 2: zwei bis drei Silben
    { id: 'si10', lvl: 2, w: 'Hir|ten|hund', e: '🐕' },
    { id: 'si11', lvl: 2, w: 'Schaf|wol|le', e: '🧶' },
    { id: 'si12', lvl: 2, w: 'Mut|ter|schaf', e: '🐑' },
    { id: 'si13', lvl: 2, w: 'Schafs|kä|se', e: '🧀' },
    { id: 'si14', lvl: 2, w: 'Hand|schu|he', e: '🧤' },
    { id: 'si15', lvl: 2, w: 'Schnee|flo|cke', e: '❄️' },
    { id: 'si16', lvl: 2, w: 'Glo|cke', e: '🔔' },
    { id: 'si17', lvl: 2, w: 'Schaf|her|de', e: '🐑' },
    { id: 'si18', lvl: 2, w: 'Gras|halm', e: '🌱' },
    // Stufe 3: längere Wörter, eine Silbe zu viel
    { id: 'si19', lvl: 3, w: 'Woll|knäu|el', e: '🧶', decoy: 'kno' },
    { id: 'si20', lvl: 3, w: 'Schä|fe|rei', e: '🐑', decoy: 'fa' },
    { id: 'si21', lvl: 3, w: 'Hir|ten|feu|er', e: '🔥', decoy: 'fei' },
    { id: 'si22', lvl: 3, w: 'Schur|wol|le', e: '🧶', decoy: 'wal' },
    { id: 'si23', lvl: 3, w: 'Schaf|sche|rer', e: '✂️', decoy: 'schi' },
    { id: 'si24', lvl: 3, w: 'Win|ter|man|tel', e: '🧥', decoy: 'mon' },
    { id: 'si25', lvl: 3, w: 'Mor|gen|son|ne', e: '🌅', decoy: 'san' }
  ]));

  /* ---------- Schäferei: Blitzwort ---------- */
  add('blitz', at('schaeferei', [
    { id: 'bl1', lvl: 1, w: 'Schaf', no: ['Schal', 'Schlaf'] },
    { id: 'bl2', lvl: 1, w: 'Lamm', no: ['Kamm', 'Lampe'] },
    { id: 'bl3', lvl: 1, w: 'Wolle', no: ['Wolke', 'Welle'] },
    { id: 'bl4', lvl: 1, w: 'Hund', no: ['Mund', 'Hand'] },
    { id: 'bl5', lvl: 1, w: 'Gras', no: ['Glas', 'Gans'] },
    { id: 'bl6', lvl: 1, w: 'Stall', no: ['Stuhl', 'Ball'] },
    { id: 'bl7', lvl: 1, w: 'Hirte', no: ['Hitze', 'Hilfe'] },
    { id: 'bl8', lvl: 1, w: 'Weide', no: ['Seite', 'Weile'] },
    { id: 'bl9', lvl: 1, w: 'Fell', no: ['Feld', 'Fall'] },
    { id: 'bl10', lvl: 2, w: 'Lämmer', no: ['Hämmer', 'Kammer', 'Jammer'] },
    { id: 'bl11', lvl: 2, w: 'Schafe', no: ['Schale', 'Strafe', 'Schläfe'] },
    { id: 'bl12', lvl: 2, w: 'Wiese', no: ['Riese', 'Wiesel', 'Weise'] },
    { id: 'bl13', lvl: 2, w: 'Schere', no: ['Scherbe', 'Schwere', 'Scheune'] },
    { id: 'bl14', lvl: 2, w: 'Herde', no: ['Erde', 'Pferde', 'Hürde'] },
    { id: 'bl15', lvl: 2, w: 'Glocke', no: ['Locke', 'Glucke', 'Socke'] },
    { id: 'bl16', lvl: 2, w: 'Winter', no: ['Kinder', 'Wunder', 'Wimper'] },
    { id: 'bl17', lvl: 2, w: 'Schäfer', no: ['Schläfer', 'Käfer', 'Schiefer'] },
    { id: 'bl18', lvl: 2, w: 'Futter', no: ['Mutter', 'Butter', 'Kutter'] },
    { id: 'bl19', lvl: 3, w: 'Weidezaun', no: ['Weideland', 'Holzzaun', 'Gartenzaun'] },
    { id: 'bl20', lvl: 3, w: 'Schafstall', no: ['Schafsfell', 'Pferdestall', 'Schafskäse'] },
    { id: 'bl21', lvl: 3, w: 'Mutterschaf', no: ['Mutterschiff', 'Muttertag', 'Butterbrot'] },
    { id: 'bl22', lvl: 3, w: 'Hirtenhund', no: ['Hirtenstab', 'Hirschhund', 'Hintergrund'] },
    { id: 'bl23', lvl: 3, w: 'Winterstall', no: ['Winterstiefel', 'Pferdestall', 'Winterschlaf'] },
    { id: 'bl24', lvl: 3, w: 'Schneeflocke', no: ['Schneeglocke', 'Haferflocke', 'Schneedecke'] },
    { id: 'bl25', lvl: 3, w: 'Hirtenfeuer', no: ['Herdfeuer', 'Lagerfeuer', 'Holzfeuer'] }
  ]));

  /* ---------- Weberei: Satzpuzzle ---------- */
  // chunks: Wortkarten; der erste Teil beginnt groß, der letzte trägt den Punkt.
  add('puzzle', at('weberei', [
    { id: 'pu1', lvl: 1, s: 'Die Weberin webt ein Tuch.', chunks: ['Die Weberin', 'webt', 'ein', 'Tuch.'] },
    { id: 'pu2', lvl: 1, s: 'Oma spinnt die Wolle.', chunks: ['Oma', 'spinnt', 'die', 'Wolle.'] },
    { id: 'pu3', lvl: 1, s: 'Der Faden ist rot.', chunks: ['Der', 'Faden', 'ist', 'rot.'] },
    { id: 'pu4', lvl: 1, s: 'Ich trage einen Schal.', chunks: ['Ich', 'trage', 'einen', 'Schal.'] },
    { id: 'pu5', lvl: 1, s: 'Das Spinnrad dreht sich.', chunks: ['Das', 'Spinnrad', 'dreht', 'sich.'] },
    { id: 'pu6', lvl: 1, s: 'Der Schal ist warm.', chunks: ['Der', 'Schal', 'ist', 'warm.'] },
    { id: 'pu7', lvl: 1, s: 'Das Rad dreht sich schnell.', chunks: ['Das Rad', 'dreht', 'sich', 'schnell.'] },
    { id: 'pu8', lvl: 1, s: 'Wir weben ein Band.', chunks: ['Wir', 'weben', 'ein', 'Band.'] },
    { id: 'pu9', lvl: 1, s: 'Das Tuch wird lang.', chunks: ['Das', 'Tuch', 'wird', 'lang.'] },
    { id: 'pu10', lvl: 2, s: 'Das Schiffchen saust hin und her.', chunks: ['Das', 'Schiffchen', 'saust', 'hin und her.'] },
    { id: 'pu11', lvl: 2, s: 'Im Winter spinnt Oma die Wolle.', chunks: ['Im Winter', 'spinnt', 'Oma', 'die Wolle.'] },
    { id: 'pu12', lvl: 2, s: 'Die langen Fäden heißen Kette.', chunks: ['Die', 'langen', 'Fäden', 'heißen', 'Kette.'] },
    { id: 'pu13', lvl: 2, s: 'Die Weberin sitzt am Webstuhl.', chunks: ['Die', 'Weberin', 'sitzt', 'am', 'Webstuhl.'] },
    { id: 'pu14', lvl: 2, s: 'Aus Wolle wird ein Faden.', chunks: ['Aus', 'Wolle', 'wird', 'ein', 'Faden.'] },
    { id: 'pu15', lvl: 2, s: 'Mein neuer Schal ist rot und warm.', chunks: ['Mein', 'neuer Schal', 'ist', 'rot und warm.'] },
    { id: 'pu16', lvl: 2, s: 'Das Tuch wächst Faden für Faden.', chunks: ['Das Tuch', 'wächst', 'Faden', 'für Faden.'] },
    { id: 'pu17', lvl: 2, s: 'Die Weberin tritt auf die Tritte.', chunks: ['Die Weberin', 'tritt', 'auf', 'die', 'Tritte.'] },
    { id: 'pu18', lvl: 3, s: 'Der Faden, der quer läuft, heißt Schussfaden.', chunks: ['Der Faden,', 'der quer läuft,', 'heißt', 'Schussfaden.'] },
    { id: 'pu19', lvl: 3, s: 'Das Schiffchen trägt den Faden von einer Seite zur anderen.', chunks: ['Das Schiffchen', 'trägt den Faden', 'von einer Seite', 'zur anderen.'] },
    { id: 'pu20', lvl: 3, s: 'Mit dem Kamm drückt die Weberin den Faden fest.', chunks: ['Mit dem Kamm', 'drückt die Weberin', 'den Faden', 'fest.'] },
    { id: 'pu21', lvl: 3, s: 'Beim Spinnen dreht man Fasern zu einem Faden.', chunks: ['Beim Spinnen', 'dreht man', 'Fasern', 'zu einem Faden.'] },
    { id: 'pu22', lvl: 3, s: 'Der fertige Stoff wird auf eine Rolle gewickelt.', chunks: ['Der fertige Stoff', 'wird', 'auf eine Rolle', 'gewickelt.'] },
    { id: 'pu23', lvl: 3, s: 'Am Spinnrad dreht man mit dem Fuß ein Rad.', chunks: ['Am Spinnrad', 'dreht man', 'mit dem Fuß', 'ein Rad.'] },
    { id: 'pu24', lvl: 3, s: 'Vor dem Weben muss man die Wolle spinnen.', chunks: ['Vor dem Weben', 'muss man', 'die Wolle', 'spinnen.'] }
  ]));

  /* ---------- Weberei: Satztreppe ---------- */
  // check.r: true = stimmt, false = Quatsch (passend zur Treppe)
  add('treppe', at('weberei', [
    { id: 'tr1', lvl: 1, steps: ['Die Wolle.', 'Die Wolle ist weich.', 'Die weiche Wolle ist weiß.'], check: { s: 'Die Wolle ist hart.', r: false } },
    { id: 'tr2', lvl: 1, steps: ['Der Schal.', 'Der Schal ist rot.', 'Der rote Schal ist lang.'], check: { s: 'Der Schal ist rot.', r: true } },
    { id: 'tr3', lvl: 1, steps: ['Das Tuch.', 'Das Tuch ist bunt.', 'Das bunte Tuch ist neu.'], check: { s: 'Das Tuch ist grau.', r: false } },
    { id: 'tr4', lvl: 1, steps: ['Der Faden.', 'Der Faden ist dünn.', 'Der dünne Faden ist blau.'], check: { s: 'Der Faden ist blau.', r: true } },
    { id: 'tr5', lvl: 1, steps: ['Oma spinnt.', 'Oma spinnt Wolle.', 'Oma spinnt weiße Wolle.'], check: { s: 'Oma spinnt Stroh.', r: false } },
    { id: 'tr6', lvl: 1, steps: ['Ich webe.', 'Ich webe ein Band.', 'Ich webe ein grünes Band.'], check: { s: 'Das Band ist grün.', r: true } },
    { id: 'tr7', lvl: 1, steps: ['Das Rad.', 'Das Rad dreht sich.', 'Das Rad dreht sich schnell.'], check: { s: 'Das Rad steht still.', r: false } },
    { id: 'tr8', lvl: 1, steps: ['Die Decke.', 'Die Decke ist warm.', 'Die Decke aus Wolle ist warm.'], check: { s: 'Die Decke ist aus Wolle.', r: true } },
    { id: 'tr9', lvl: 2, steps: ['Der Webstuhl.', 'Der Webstuhl ist aus Holz.', 'Der alte Webstuhl ist aus Holz.', 'Der alte Webstuhl von Oma ist aus Holz.'], check: { s: 'Der Webstuhl ist aus Holz.', r: true } },
    { id: 'tr10', lvl: 2, steps: ['Das Schiffchen.', 'Das Schiffchen fliegt.', 'Das Schiffchen fliegt hin und her.', 'Das kleine Schiffchen fliegt hin und her.'], check: { s: 'Das Schiffchen steht ganz still.', r: false } },
    { id: 'tr11', lvl: 2, steps: ['Die Weberin.', 'Die Weberin webt.', 'Die Weberin webt ein Tuch.', 'Die Weberin webt ein weiches Tuch.'], check: { s: 'Die Weberin webt ein Tuch.', r: true } },
    { id: 'tr12', lvl: 2, steps: ['Der Schal.', 'Der Schal ist lang.', 'Der Schal ist lang und warm.', 'Mein roter Schal ist lang und warm.'], check: { s: 'Der Schal ist kurz.', r: false } },
    { id: 'tr13', lvl: 2, steps: ['Die Fäden.', 'Die Fäden sind gespannt.', 'Die langen Fäden sind gespannt.', 'Die langen Fäden am Webstuhl sind gespannt.'], check: { s: 'Die Fäden am Webstuhl sind gespannt.', r: true } },
    { id: 'tr14', lvl: 2, steps: ['Das Spinnrad.', 'Das Spinnrad dreht sich.', 'Das Spinnrad dreht sich rund.', 'Das Spinnrad dreht sich rund und rund.'], check: { s: 'Das Spinnrad hat ein Rad.', r: true } },
    { id: 'tr15', lvl: 2, steps: ['Die Decke.', 'Die Decke ist warm.', 'Die bunte Decke ist warm.', 'Die bunte Decke aus Wolle ist warm.'], check: { s: 'Die Decke ist aus Glas.', r: false } },
    { id: 'tr16', lvl: 2, steps: ['Der Faden.', 'Der Faden ist lang.', 'Der rote Faden ist lang.', 'Der rote Faden ist lang und fein.'], check: { s: 'Der Faden ist kurz.', r: false } },
    { id: 'tr17', lvl: 3, steps: ['Die Kette.', 'Die Kette ist gespannt.', 'Die Kette am Webstuhl ist gespannt.', 'Die Kette am Webstuhl ist fest gespannt.', 'Die lange Kette am Webstuhl ist fest gespannt.'], check: { s: 'Die Kette am Webstuhl ist ganz locker.', r: false } },
    { id: 'tr18', lvl: 3, steps: ['Der Schussfaden.', 'Der Schussfaden läuft quer.', 'Der Schussfaden läuft quer durch die Kette.'], check: { s: 'Der Schussfaden läuft quer.', r: true } },
    { id: 'tr19', lvl: 3, steps: ['Das Schiffchen.', 'Das Schiffchen fährt.', 'Das Schiffchen fährt durch die Fäden.', 'Das kleine Schiffchen fährt durch die Fäden.', 'Das kleine Schiffchen fährt schnell durch die Fäden.'], check: { s: 'Das Schiffchen fährt durch die Fäden.', r: true } },
    { id: 'tr20', lvl: 3, steps: ['Die Spindel.', 'Die Spindel dreht sich.', 'Die Spindel dreht die Fasern.', 'Die Spindel dreht die Fasern zu einem Faden.'], check: { s: 'Die Spindel macht aus Fasern einen Faden.', r: true } },
    { id: 'tr21', lvl: 3, steps: ['Die Weberin tritt.', 'Die Weberin tritt auf die Tritte.', 'Die Weberin tritt mit den Füßen auf die Tritte.', 'Die Weberin tritt mit beiden Füßen auf die Tritte.'], check: { s: 'Die Weberin tritt mit der Nase auf die Tritte.', r: false } },
    { id: 'tr22', lvl: 3, steps: ['Der Stoff.', 'Der Stoff wird gewickelt.', 'Der fertige Stoff wird gewickelt.', 'Der fertige Stoff wird auf eine Rolle gewickelt.'], check: { s: 'Der Stoff wird auf eine Rolle gewickelt.', r: true } },
    { id: 'tr23', lvl: 3, steps: ['Es schneit.', 'Draußen schneit es.', 'Draußen schneit es, und Oma webt.', 'Draußen schneit es, und Oma webt einen warmen Schal.'], check: { s: 'Oma webt einen Schal.', r: true } }
  ]));

  /* ---------- Korbmacherei: Wörter-Werkstatt (Komposita) ---------- */
  // parts.join('') ergibt genau das Wort ohne „|“; Fugen-n und Fugen-s gehören zum ersten Teil.
  add('kompo', at('korb', [
    { id: 'ko1', lvl: 1, parts: ['Brot', 'korb'], w: 'Brot|korb', e: '🧺' },
    { id: 'ko2', lvl: 1, parts: ['Holz', 'korb'], w: 'Holz|korb', e: 'svg:holz' },
    { id: 'ko3', lvl: 1, parts: ['Pilz', 'korb'], w: 'Pilz|korb', e: '🍄' },
    { id: 'ko4', lvl: 1, parts: ['Korb', 'stuhl'], w: 'Korb|stuhl', e: '🪑' },
    { id: 'ko5', lvl: 1, parts: ['Holz', 'zaun'], w: 'Holz|zaun' },
    { id: 'ko6', lvl: 1, parts: ['Hunde', 'korb'], w: 'Hun|de|korb', e: '🐕' },
    { id: 'ko7', lvl: 1, parts: ['Apfel', 'korb'], w: 'Ap|fel|korb', e: '🍎' },
    { id: 'ko8', lvl: 1, parts: ['Garten', 'zaun'], w: 'Gar|ten|zaun' },
    { id: 'ko9', lvl: 2, parts: ['Weiden', 'korb'], w: 'Wei|den|korb', e: '🧺' },
    { id: 'ko10', lvl: 2, parts: ['Weiden', 'zaun'], w: 'Wei|den|zaun' },
    { id: 'ko11', lvl: 2, parts: ['Korb', 'weide'], w: 'Korb|wei|de', e: '🌿' },
    { id: 'ko12', lvl: 2, parts: ['Korb', 'macher'], w: 'Korb|ma|cher' },
    { id: 'ko13', lvl: 2, parts: ['Wäsche', 'korb'], w: 'Wä|sche|korb', e: '🧺' },
    { id: 'ko14', lvl: 2, parts: ['Puppen', 'wiege'], w: 'Pup|pen|wie|ge' },
    { id: 'ko15', lvl: 2, parts: ['Zaun', 'könig'], w: 'Zaun|kö|nig', e: '🐦', tip: 'Lies jeden Teil für sich: Zaun und König. Der Zaunkönig ist kein König, sondern ein kleiner Vogel.' },
    { id: 'ko16', lvl: 2, parts: ['Henkel', 'korb'], w: 'Hen|kel|korb', e: '🧺' },
    { id: 'ko17', lvl: 2, parts: ['Weiden', 'rute'], w: 'Wei|den|ru|te' },
    { id: 'ko18', lvl: 3, parts: ['Weiden', 'kätzchen'], w: 'Wei|den|kätz|chen', decoy: ['Wiesen'], tip: 'Lies jeden Teil für sich: Weiden und Kätzchen. Weidenkätzchen sind keine Katzen, sondern die weichen Blüten der Weide.' },
    { id: 'ko19', lvl: 3, parts: ['Korb', 'macherin'], w: 'Korb|ma|che|rin', decoy: ['Kopf'] },
    { id: 'ko20', lvl: 3, parts: ['Einkaufs', 'korb'], w: 'Ein|kaufs|korb', e: '🧺', decoy: ['korn'] },
    { id: 'ko21', lvl: 3, parts: ['Korb', 'flechterin'], w: 'Korb|flech|te|rin', decoy: ['Korn'] },
    { id: 'ko22', lvl: 3, parts: ['Wiegen', 'lied'], w: 'Wie|gen|lied', e: '🎵', decoy: ['Wagen'] },
    { id: 'ko23', lvl: 3, parts: ['Fahr', 'rad', 'korb'], w: 'Fahr|rad|korb', e: '🚲', decoy: ['bad'] },
    { id: 'ko24', lvl: 3, parts: ['Weiden', 'flöte'], w: 'Wei|den|flö|te', decoy: ['Weisen'] }
  ]));

  /* ---------- Korbmacherei: Lückensatz ---------- */
  add('luecke', at('korb', [
    { id: 'lu1', lvl: 1, s: 'Der Korbmacher flicht einen _.', ok: 'Korb', no: ['Kopf', 'Korn'] },
    { id: 'lu2', lvl: 1, s: 'Die Weide steht am _.', ok: 'Bach', no: ['Dach', 'Buch'] },
    { id: 'lu3', lvl: 1, s: 'Wir bauen einen _.', ok: 'Zaun', no: ['Zahn', 'Schaum'] },
    { id: 'lu4', lvl: 1, s: 'Die Ente schwimmt im _.', ok: 'Teich', no: ['Tisch', 'Tuch'] },
    { id: 'lu5', lvl: 1, s: 'Mama trägt die Äpfel im _.', ok: 'Korb', no: ['Kopf', 'Korn'] },
    { id: 'lu6', lvl: 1, s: 'Der Zaun ist aus _.', ok: 'Holz', no: ['Hals', 'Salz'] },
    { id: 'lu7', lvl: 1, s: 'Der Vogel sitzt im _.', ok: 'Nest', no: ['Rest', 'Fest'] },
    { id: 'lu8', lvl: 1, s: 'Der Baum hat viele _.', ok: 'Zweige', no: ['Zwerge', 'Ziegen'] },
    { id: 'lu9', lvl: 2, s: 'Trockene Ruten legt man ins _.', ok: 'Wasser', no: ['Messer', 'Wetter'] },
    { id: 'lu10', lvl: 2, s: 'Die Puppe schläft in der _.', ok: 'Wiege', no: ['Waage', 'Ziege'] },
    { id: 'lu11', lvl: 2, s: 'Ein Korb beginnt mit dem _.', ok: 'Boden', no: ['Laden', 'Boten'] },
    { id: 'lu12', lvl: 2, s: 'Die Ruten schneidet man im _.', ok: 'Winter', no: ['Wunder', 'Wimpel'] },
    { id: 'lu13', lvl: 2, s: 'Der Korbmacher flicht Runde um _.', ok: 'Runde', no: ['Rinde', 'Hunde'] },
    { id: 'lu14', lvl: 2, s: 'Am Ende flicht der Korbmacher einen festen _.', ok: 'Rand', no: ['Sand', 'Rind'] },
    { id: 'lu15', lvl: 2, s: 'Am Bach wachsen viele _.', ok: 'Weiden', no: ['Waden', 'Seiten'] },
    { id: 'lu16', lvl: 2, s: 'Der Zaunkönig singt am _.', ok: 'Zaun', no: ['Zahn', 'Saum'] },
    { id: 'lu17', lvl: 3, s: 'Die festen Ruten, die nach oben stehen, heißen _.', ok: 'Staken', no: ['Haken', 'Stapel'] },
    { id: 'lu18', lvl: 3, s: 'Der Flechtfaden geht vor eine Stake und _ die nächste.', ok: 'hinter', no: ['hinten', 'heiter'] },
    { id: 'lu19', lvl: 3, s: 'Trockene Weidenruten werden im Wasser wieder _.', ok: 'biegsam', no: ['bissig', 'sparsam'] },
    { id: 'lu20', lvl: 3, s: 'Die Korbmacherin flicht eine Wiege für das _.', ok: 'Kind', no: ['Rind', 'Wind'] },
    { id: 'lu21', lvl: 3, s: 'Korbflechten ist ein sehr altes _.', ok: 'Handwerk', no: ['Handtuch', 'Handschuh'] },
    { id: 'lu22', lvl: 3, s: 'Die Weidenkätzchen sind weich wie _.', ok: 'Watte', no: ['Wette', 'Latte'] },
    { id: 'lu23', lvl: 3, s: 'Im Winter ruht die Weide. Dann schneidet die Korbmacherin ihre _.', ok: 'Ruten', no: ['Raten', 'Rauten'] }
  ]));

  /* ---------- Korbmacherei: Formen-Spur (für jeden Ort mit spur) ---------- */
  add('spur', [
    { id: 'sp1', lvl: 1, form: 'gerade', say: 'Fahr die gerade Linie nach, langsam und ruhig, wie eine Weidenrute. Danach lauf draußen eine gerade Linie.' },
    { id: 'sp2', lvl: 1, form: 'bogen', say: 'Fahr den Bogen nach, rund wie der Henkel am Korb. Danach lauf draußen einen großen Bogen.' },
    { id: 'sp3', lvl: 2, form: 'welle', say: 'Fahr die Welle nach, auf und ab, wie Wasser im Bach. Danach lauf draußen eine Welle.' },
    { id: 'sp4', lvl: 2, form: 'zacke', say: 'Fahr die Zacken nach, hoch und runter, wie Spitzen im Zaun. Danach lauf draußen im Zickzack.' },
    { id: 'sp5', lvl: 3, form: 'spirale', say: 'Fahr die Spirale nach, von außen nach innen, wie ein Schneckenhaus. Danach lauf draußen eine Spirale.' },
    { id: 'sp6', lvl: 3, form: 'flechtband', say: 'Fahr das Flechtband nach: drüber und drunter, wie die Rute im Korb. Danach zeichne es in den Schnee oder in den Sand.' }
  ]);

  /* ---------- Töpferei: Lies und tu ---------- */
  // size 0.7 = klein, 1.3 = groß. e: Emoji (nur bis Unicode 12, iOS 13) oder 'svg:name' (eigene Bilder in js/exercises_tal.js, ICONS).
  add('tu', at('toepferei', [
    { id: 'tu1', lvl: 1, s: 'Tipp auf den Krug.',
      things: [{ id: 'krug', e: 'svg:krug', label: 'Krug' }, { id: 'schale', e: 'svg:schale', label: 'Schale' }, { id: 'loeffel', e: '🥄', label: 'Löffel' }],
      ans: { tap: 'krug' } },
    { id: 'tu2', lvl: 1, s: 'Tipp auf die Kanne.',
      things: [{ id: 'kanne', e: 'svg:kanne', label: 'Kanne' }, { id: 'tasse', e: '☕', label: 'Tasse' }, { id: 'krug', e: 'svg:krug', label: 'Krug' }],
      ans: { tap: 'kanne' } },
    { id: 'tu3', lvl: 1, s: 'Tipp auf den kleinen Krug.',
      things: [{ id: 'gross', e: 'svg:krug', label: 'Krug', size: 1.3 }, { id: 'klein', e: 'svg:krug', label: 'Krug', size: 0.7 }],
      ans: { tap: 'klein' } },
    { id: 'tu4', lvl: 1, s: 'Leg den Apfel in die Schale.',
      things: [{ id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'birne', e: '🍐', label: 'Birne' }],
      targets: [{ id: 'schale', e: 'svg:schale', label: 'Schale' }, { id: 'krug', e: 'svg:krug', label: 'Krug' }],
      ans: { drag: 'apfel', to: 'schale' } },
    { id: 'tu5', lvl: 1, s: 'Stell die Blume in den Krug.',
      things: [{ id: 'blume', e: '🌼', label: 'Blume' }, { id: 'loeffel', e: '🥄', label: 'Löffel' }],
      targets: [{ id: 'krug', e: 'svg:krug', label: 'Krug' }, { id: 'schale', e: 'svg:schale', label: 'Schale' }],
      ans: { drag: 'blume', to: 'krug' } },
    { id: 'tu6', lvl: 1, s: 'Tipp auf das Feuer.',
      things: [{ id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'holz', e: 'svg:holz', label: 'Holz' }],
      ans: { tap: 'feuer' } },
    { id: 'tu7', lvl: 1, s: 'Tipp auf den großen Topf.',
      things: [{ id: 'klein', e: 'svg:topf', label: 'Topf', size: 0.7 }, { id: 'gross', e: 'svg:topf', label: 'Topf', size: 1.3 }],
      ans: { tap: 'gross' } },
    { id: 'tu8', lvl: 1, s: 'Leg den Löffel in die Tasse.',
      things: [{ id: 'loeffel', e: '🥄', label: 'Löffel' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      targets: [{ id: 'tasse', e: '☕', label: 'Tasse' }, { id: 'kanne', e: 'svg:kanne', label: 'Kanne' }],
      ans: { drag: 'loeffel', to: 'tasse' } },
    { id: 'tu9', lvl: 2, s: 'Gieß das Wasser in die Kanne, nicht in die Tasse.',
      things: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'milch', e: '🥛', label: 'Milch' }],
      targets: [{ id: 'tasse', e: '☕', label: 'Tasse' }, { id: 'kanne', e: 'svg:kanne', label: 'Kanne' }],
      ans: { drag: 'wasser', to: 'kanne' } },
    { id: 'tu10', lvl: 2, s: 'Bring dem Hund die Schale.',
      things: [{ id: 'schale', e: 'svg:schale', label: 'Schale' }, { id: 'krug', e: 'svg:krug', label: 'Krug' }],
      targets: [{ id: 'hund', e: '🐕', label: 'Hund' }, { id: 'katze', e: '🐈', label: 'Katze' }],
      ans: { drag: 'schale', to: 'hund' } },
    { id: 'tu11', lvl: 2, s: 'Die Schnecke will zum Krug. Zieh sie hin.',
      things: [{ id: 'schnecke', e: '🐌', label: 'Schnecke' }, { id: 'kaefer', e: '🐞', label: 'Marienkäfer' }],
      targets: [{ id: 'krug', e: 'svg:krug', label: 'Krug' }, { id: 'topf', e: 'svg:topf', label: 'Topf' }],
      ans: { drag: 'schnecke', to: 'krug' } },
    { id: 'tu12', lvl: 2, s: 'Leg den kleinen Apfel in den Korb.',
      things: [{ id: 'gross', e: '🍎', label: 'Apfel', size: 1.3 }, { id: 'klein', e: '🍎', label: 'Apfel', size: 0.7 }, { id: 'birne', e: '🍐', label: 'Birne' }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'schale', e: 'svg:schale', label: 'Schale' }],
      ans: { drag: 'klein', to: 'korb' } },
    { id: 'tu13', lvl: 2, s: 'Tipp auf den kleinen Topf, nicht auf den kleinen Krug.',
      things: [{ id: 'topfgross', e: 'svg:topf', label: 'Topf', size: 1.3 }, { id: 'krugklein', e: 'svg:krug', label: 'Krug', size: 0.7 }, { id: 'topfklein', e: 'svg:topf', label: 'Topf', size: 0.7 }],
      ans: { tap: 'topfklein' } },
    { id: 'tu14', lvl: 2, s: 'Stell den Krug in den Ofen. Dort wird er hart.',
      things: [{ id: 'krug', e: 'svg:krug', label: 'Krug' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      targets: [{ id: 'ofen', e: 'svg:ofen', label: 'Ofen' }, { id: 'wasser', e: '💧', label: 'Wasser' }],
      ans: { drag: 'krug', to: 'ofen' } },
    { id: 'tu15', lvl: 2, s: 'Gib dem Vogel die Körner.',
      things: [{ id: 'koerner', e: '🌾', label: 'Körner' }, { id: 'stein', e: 'svg:stein', label: 'Stein' }],
      targets: [{ id: 'vogel', e: '🐦', label: 'Vogel' }, { id: 'fisch', e: '🐟', label: 'Fisch' }],
      ans: { drag: 'koerner', to: 'vogel' } },
    { id: 'tu16', lvl: 2, s: 'Tipp auf die große Schale.',
      things: [{ id: 'klein', e: 'svg:schale', label: 'Schale', size: 0.7 }, { id: 'krug', e: 'svg:krug', label: 'Krug', size: 1.3 }, { id: 'gross', e: 'svg:schale', label: 'Schale', size: 1.3 }],
      ans: { tap: 'gross' } },
    { id: 'tu17', lvl: 3, s: 'Der Krug muss in den Ofen, damit er hart wird. Zieh den großen Krug zum Ofen.',
      things: [{ id: 'klein', e: 'svg:krug', label: 'Krug', size: 0.7 }, { id: 'gross', e: 'svg:krug', label: 'Krug', size: 1.3 }],
      targets: [{ id: 'ofen', e: 'svg:ofen', label: 'Ofen' }, { id: 'wasser', e: '💧', label: 'Wasser' }],
      ans: { drag: 'gross', to: 'ofen' } },
    { id: 'tu18', lvl: 3, s: 'Leg nicht den Apfel, sondern die Birne in die Schale.',
      things: [{ id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'birne', e: '🍐', label: 'Birne' }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'schale', e: 'svg:schale', label: 'Schale' }],
      ans: { drag: 'birne', to: 'schale' } },
    { id: 'tu19', lvl: 3, s: 'Im Winter haben die Vögel Hunger. Bring dem Vogel die Körner, nicht den Stein.',
      things: [{ id: 'stein', e: 'svg:stein', label: 'Stein' }, { id: 'koerner', e: '🌾', label: 'Körner' }],
      targets: [{ id: 'schneemann', e: '⛄', label: 'Schneemann' }, { id: 'vogel', e: '🐦', label: 'Vogel' }],
      ans: { drag: 'koerner', to: 'vogel' } },
    { id: 'tu20', lvl: 3, s: 'Mit Wasser wird der Ton weich. Zieh das Wasser zum Ton.',
      things: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'holz', e: 'svg:holz', label: 'Holz' }],
      targets: [{ id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'ton', e: 'svg:ton', label: 'Ton' }],
      ans: { drag: 'wasser', to: 'ton' } },
    { id: 'tu21', lvl: 3, s: 'Leg den Löffel nicht in die Tasse, sondern in die Schale.',
      things: [{ id: 'loeffel', e: '🥄', label: 'Löffel' }, { id: 'blume', e: '🌼', label: 'Blume' }],
      targets: [{ id: 'tasse', e: '☕', label: 'Tasse' }, { id: 'schale', e: 'svg:schale', label: 'Schale' }, { id: 'kanne', e: 'svg:kanne', label: 'Kanne' }],
      ans: { drag: 'loeffel', to: 'schale' } },
    { id: 'tu22', lvl: 3, s: 'Draußen ist es kalt. Bring Oma die warme Kanne Tee.',
      things: [{ id: 'eis', e: '🧊', label: 'Eis' }, { id: 'kanne', e: 'svg:kanne', label: 'Kanne' }],
      targets: [{ id: 'schneemann', e: '⛄', label: 'Schneemann' }, { id: 'oma', e: '👵', label: 'Oma' }],
      ans: { drag: 'kanne', to: 'oma' } }
  ]));

  /* ---------- Töpferei: Wer ist gemeint? ---------- */
  // *…* markiert das Fürwort; ok = Index der richtigen Option. Das Fürwort passt nur zu einer Option.
  add('wer', at('toepferei', [
    { id: 'we1', lvl: 1, s: 'Mia hat einen Krug. *Er* ist rund.', opts: [{ t: 'Mia', e: '👧' }, { t: 'Krug', e: 'svg:krug' }], ok: 1 },
    { id: 'we2', lvl: 1, s: 'Der Töpfer hat eine Schale. *Sie* ist blau.', opts: [{ t: 'Töpfer', e: '👨' }, { t: 'Schale', e: 'svg:schale' }], ok: 1 },
    { id: 'we3', lvl: 1, s: 'Die Katze sitzt am Feuer. *Es* knistert.', opts: [{ t: 'Katze', e: '🐈' }, { t: 'Feuer', e: '🔥' }], ok: 1 },
    { id: 'we4', lvl: 1, s: 'Opa hat eine Kanne. *Sie* ist alt.', opts: [{ t: 'Opa', e: '👴' }, { t: 'Kanne', e: 'svg:kanne' }], ok: 1 },
    { id: 'we5', lvl: 1, s: 'Die Töpferin sieht den Hund. *Sie* lacht.', opts: [{ t: 'Töpferin', e: '👩' }, { t: 'Hund', e: '🐕' }], ok: 0 },
    { id: 'we6', lvl: 1, s: 'Der Krug ist voll. Ben trägt *ihn*.', opts: [{ t: 'Krug', e: 'svg:krug' }, { t: 'Ben', e: '👦' }], ok: 0 },
    { id: 'we7', lvl: 1, s: 'Das Kind sieht den Topf. *Es* lacht.', opts: [{ t: 'Kind', e: '🧒' }, { t: 'Topf', e: 'svg:topf' }], ok: 0 },
    { id: 'we8', lvl: 1, s: 'Die Schale ist rund. Ben malt *sie* an.', opts: [{ t: 'Schale', e: 'svg:schale' }, { t: 'Ben', e: '👦' }], ok: 0 },
    { id: 'we9', lvl: 2, s: 'Die Töpferin formt einen Topf. *Er* wird groß und rund.', opts: [{ t: 'Töpferin', e: '👩' }, { t: 'Topf', e: 'svg:topf' }], ok: 1 },
    { id: 'we10', lvl: 2, s: 'Paul bringt der Töpferin Wasser. *Sie* braucht es für den Ton.', opts: [{ t: 'Paul', e: '👦' }, { t: 'Töpferin', e: '👩' }, { t: 'Wasser', e: '💧' }], ok: 1 },
    { id: 'we11', lvl: 2, s: 'Der Krug kommt ins Feuer. Dort wird *er* hart.', opts: [{ t: 'Krug', e: 'svg:krug' }, { t: 'Feuer', e: '🔥' }], ok: 0 },
    { id: 'we12', lvl: 2, s: 'Die Katze schläft am warmen Feuer. *Sie* schnurrt.', opts: [{ t: 'Katze', e: '🐈' }, { t: 'Feuer', e: '🔥' }], ok: 0 },
    { id: 'we13', lvl: 2, s: 'Oma schenkt Ben eine Tasse. *Er* freut sich.', opts: [{ t: 'Oma', e: '👵' }, { t: 'Ben', e: '👦' }, { t: 'Tasse', e: '☕' }], ok: 1 },
    { id: 'we14', lvl: 2, s: 'Das Mädchen trägt den Krug. *Es* geht ganz langsam.', opts: [{ t: 'Mädchen', e: '👧' }, { t: 'Krug', e: 'svg:krug' }], ok: 0 },
    { id: 'we15', lvl: 2, s: 'Der Hund hat eine Schale. *Sie* ist leer.', opts: [{ t: 'Hund', e: '🐕' }, { t: 'Schale', e: 'svg:schale' }], ok: 1 },
    { id: 'we16', lvl: 2, s: 'Die Schnecke kriecht auf den Topf. *Er* ist ganz glatt.', opts: [{ t: 'Schnecke', e: '🐌' }, { t: 'Topf', e: 'svg:topf' }], ok: 1 },
    { id: 'we17', lvl: 3, s: 'Die Töpferin legt den Ton auf die Scheibe. Dann bringt sie *ihn* in die Mitte.', opts: [{ t: 'Töpferin', e: '👩' }, { t: 'Ton', e: 'svg:ton' }], ok: 1 },
    { id: 'we18', lvl: 3, s: 'Ben und Oma gehen zur Töpferin. Oma kauft *ihm* einen Becher.', opts: [{ t: 'Ben', e: '👦' }, { t: 'Oma', e: '👵' }, { t: 'Töpferin', e: '👩' }], ok: 0 },
    { id: 'we19', lvl: 3, s: 'Der Krug ist fertig. Die Töpferin stellt *ihn* in den Ofen, damit er hart wird.', opts: [{ t: 'Töpferin', e: '👩' }, { t: 'Krug', e: 'svg:krug' }], ok: 1 },
    { id: 'we20', lvl: 3, s: 'Lena formt einen Igel aus Ton. Ihre Katze schaut zu. Lena zeigt *ihn* der Oma.', opts: [{ t: 'Lena', e: '👧' }, { t: 'Igel', e: '🦔' }, { t: 'Katze', e: '🐈' }], ok: 1 },
    { id: 'we21', lvl: 3, s: 'Die Töpferin heizt den Ofen an. Draußen schneit es. Bald ist *er* ganz warm.', opts: [{ t: 'Töpferin', e: '👩' }, { t: 'Ofen', e: 'svg:ofen' }, { t: 'Schnee', e: '❄️' }], ok: 1 },
    { id: 'we22', lvl: 3, s: 'Das Kind gibt der Töpferin eine Schale. *Es* hat sie selbst gemacht.', opts: [{ t: 'Kind', e: '🧒' }, { t: 'Töpferin', e: '👩' }, { t: 'Schale', e: 'svg:schale' }], ok: 0 }
  ]));

  /* ---------- Imkerei und Kerzen: W-Fragen-Detektiv ---------- */
  // a: erlaubte Antwortwörter; jedes steht genau so im Text.
  add('wfrage', at('imkerei', [
    { id: 'wf1', lvl: 1, text: 'Opa Jo ist Imker. Er wohnt am Waldrand. Im Winter macht er Kerzen.', q: 'Wo wohnt Opa Jo?', a: ['Waldrand'] },
    { id: 'wf2', lvl: 1, text: 'Die Biene fliegt zur Blume. Sie summt leise.', q: 'Wohin fliegt die Biene?', a: ['Blume'] },
    { id: 'wf3', lvl: 1, text: 'Lisa hat Honig. Der Honig ist gelb. Sie isst ihn mit Brot.', q: 'Womit isst Lisa den Honig?', a: ['Brot'] },
    { id: 'wf4', lvl: 1, text: 'Im Garten steht ein Bienenstock. Er ist aus Holz.', q: 'Woraus ist der Bienenstock?', a: ['Holz'] },
    { id: 'wf5', lvl: 1, text: 'Die Kerze brennt hell. Sie steht auf dem Tisch.', q: 'Wo steht die Kerze?', a: ['Tisch'] },
    { id: 'wf6', lvl: 1, text: 'Tom sieht eine Biene. Sie summt laut.', q: 'Wer sieht eine Biene?', a: ['Tom'] },
    { id: 'wf7', lvl: 1, text: 'Der Imker trägt einen Hut. Am Hut hängt ein Netz.', q: 'Was hängt am Hut?', a: ['Netz'] },
    { id: 'wf8', lvl: 1, text: 'Es schneit. Die Bienen sind im Stock.', q: 'Wo sind die Bienen?', a: ['Stock'] },
    { id: 'wf9', lvl: 1, text: 'Mia hat eine Kerze. Die Kerze ist gelb.', q: 'Wer hat eine Kerze?', a: ['Mia'] },
    { id: 'wf10', lvl: 2, text: 'Im Sommer fliegen die Bienen aus. Sie holen Nektar aus den Blüten. Daraus machen sie Honig.', q: 'Was machen die Bienen aus dem Nektar?', a: ['Honig'] },
    { id: 'wf11', lvl: 2, text: 'Die Waben sind aus Wachs. Jede Zelle hat sechs Ecken. Darin lagern die Bienen Honig.', q: 'Wie viele Ecken hat eine Zelle?', a: ['sechs'] },
    { id: 'wf12', lvl: 2, text: 'Die Imkerin heißt Frau Lind. Sie hat zehn Bienenvölker. Die Kästen stehen am Rand der Wiese.', q: 'Wie heißt die Imkerin?', a: ['Frau Lind'] },
    { id: 'wf13', lvl: 2, text: 'Junge Bienen machen das Wachs selbst. Es kommt aus kleinen Drüsen am Bauch.', q: 'Wer macht das Wachs?', a: ['Junge Bienen'] },
    { id: 'wf14', lvl: 2, text: 'Ben geht mit Papa zum Bienenstock. Papa trägt einen Schleier. Ben bleibt am Zaun stehen.', q: 'Wo bleibt Ben stehen?', a: ['Zaun'] },
    { id: 'wf15', lvl: 2, text: 'Im Advent ziehen wir Kerzen. Oma hilft uns. Das Wachs wird im Wasserbad warm.', q: 'Wer hilft uns?', a: ['Oma'] },
    { id: 'wf16', lvl: 2, text: 'Am Morgen ist es kalt. Auf der Wiese liegt Reif. Die Bienen bleiben im Stock.', q: 'Was liegt auf der Wiese?', a: ['Reif'] },
    { id: 'wf17', lvl: 2, text: 'Im Winter sitzen die Bienen eng zusammen. Das heißt Wintertraube. Die Königin sitzt in der Mitte.', q: 'Wo sitzt die Königin?', a: ['Mitte'] },
    { id: 'wf18', lvl: 3, text: 'Beim Kerzenziehen braucht man einen Docht. Man taucht ihn in das flüssige Wachs. Dann lässt man ihn abkühlen. So wird die Kerze dicker und dicker.', q: 'Was taucht man in das Wachs?', a: ['Docht'] },
    { id: 'wf19', lvl: 3, text: 'Am Waldrand stehen drei Bienenkästen. Der Imker heißt Herr Moos. Im Winter schaut er nur leise nach. Er stört die Bienen nicht.', q: 'Wie viele Bienenkästen stehen am Waldrand?', a: ['drei'] },
    { id: 'wf20', lvl: 3, text: 'Lotte und Jan ziehen Kerzen. Mama macht das Wachs im Wasserbad warm. Lottes Kerze wird dick und gelb. Jans Kerze wird lang und dünn.', q: 'Wer hat die lange, dünne Kerze?', a: ['Jans', 'Jan'] },
    { id: 'wf21', lvl: 3, text: 'Bienenwachs ist gelb. Wenn es warm wird, wird es weich. Wenn es heiß wird, schmilzt es. Darum liegt die Wachsplatte im kühlen Regal.', q: 'Wie wird Bienenwachs, wenn es warm wird?', a: ['weich'] },
    { id: 'wf22', lvl: 3, text: 'Im Frühling blühen die Weiden am Bach. Die Bienen fliegen zu den Kätzchen. Dort finden sie das erste Futter.', q: 'Wohin fliegen die Bienen?', a: ['Kätzchen'] },
    { id: 'wf23', lvl: 3, text: 'In der Wabe sind viele kleine Zellen. In manchen wachsen junge Bienen auf. In anderen lagern Vorräte für den Winter.', q: 'Für welche Zeit sind die Vorräte?', a: ['Winter'] },
    { id: 'wf24', lvl: 3, text: 'Es ist Dezember. Draußen liegt Schnee. Im Bienenstock sitzen die Bienen eng zusammen. So halten sie sich warm.', q: 'Was liegt draußen?', a: ['Schnee'] }
  ]));

  /* ---------- Imkerei und Kerzen: Was kommt zuerst? ---------- */
  // steps stehen in der richtigen Reihenfolge.
  add('folge', at('imkerei', [
    { id: 'fo1', lvl: 1, steps: ['Die Biene fliegt zur Blume.', 'Sie holt Nektar.', 'Dann fliegt sie zurück zum Stock.'] },
    { id: 'fo2', lvl: 1, steps: ['Papa holt eine Kerze.', 'Er zündet sie an.', 'Nun brennt die Kerze.'] },
    { id: 'fo3', lvl: 1, steps: ['Ich nehme ein Brot.', 'Ich streiche Honig darauf.', 'Dann beiße ich hinein.'] },
    { id: 'fo4', lvl: 2, steps: ['Zuerst tauchen wir den Docht ein.', 'Dann ziehen wir ihn heraus.', 'Zum Schluss wird das Wachs hart.'] },
    { id: 'fo5', lvl: 1, steps: ['Die Sonne geht auf.', 'Die Bienen fliegen aus.', 'Am Abend kommen sie heim.'] },
    { id: 'fo6', lvl: 1, steps: ['Mia sieht eine Biene.', 'Die Biene setzt sich auf eine Blüte.', 'Dann fliegt sie weiter.'] },
    { id: 'fo7', lvl: 1, steps: ['Die Kerze brennt.', 'Wir pusten.', 'Nun ist die Kerze aus.'] },
    { id: 'fo8', lvl: 1, steps: ['Es wird Winter.', 'Dann fällt Schnee auf den Stock.', 'Darum bleiben die Bienen drinnen.'] },
    { id: 'fo24', lvl: 1, steps: ['Tom sieht ein Glas Honig.', 'Er macht das Glas auf.', 'Dann isst er den Honig.'] },
    { id: 'fo9', lvl: 2, steps: ['Die Bienen sammeln Nektar.', 'Im Stock machen sie Honig daraus.', 'Später füllt der Imker den Honig in Gläser.'] },
    { id: 'fo10', lvl: 2, steps: ['Junge Bienen machen Wachs.', 'Aus dem Wachs bauen sie Waben.', 'In den Waben lagern sie dann Honig.'] },
    { id: 'fo11', lvl: 2, steps: ['Zuerst macht Mama das Wachs im Wasserbad flüssig.', 'Dann tauchen wir den Docht ein.', 'Danach lassen wir ihn abkühlen.', 'Zum Schluss tauchen wir ihn wieder ein.'] },
    { id: 'fo12', lvl: 2, steps: ['Im Herbst wird es kühl.', 'Im Winter sitzen die Bienen eng zusammen.', 'Im Frühling fliegen sie wieder aus.'] },
    { id: 'fo13', lvl: 2, steps: ['Ich lege einen Docht auf die Wachsplatte.', 'Dann rolle ich die Platte fest auf.', 'Fertig ist meine Kerze.'] },
    { id: 'fo14', lvl: 2, steps: ['Am Morgen ist es noch dunkel.', 'Mama zündet eine Kerze an.', 'Später geht die Sonne auf.'] },
    { id: 'fo15', lvl: 2, steps: ['In der Nacht fällt Schnee.', 'Am Morgen ist alles weiß.', 'Wir sehen die ersten Spuren im Schnee.'] },
    { id: 'fo16', lvl: 2, steps: ['Im Frühling blühen die Weiden.', 'Die Bienen fliegen zu den Kätzchen.', 'Mit gelbem Pollen fliegen sie heim.'] },
    { id: 'fo17', lvl: 3, steps: ['Die Biene holt Nektar aus einer Blüte.', 'Sie fliegt mit dem Nektar zurück zum Bienenstock.', 'Dort machen die Bienen Honig daraus.', 'Später nimmt der Imker einen Teil vom Honig.'] },
    { id: 'fo18', lvl: 3, steps: ['Zuerst wird das Wachs im Wasserbad flüssig.', 'Dann taucht man den Docht in das Wachs.', 'Danach lässt man ihn an der Luft abkühlen.', 'So taucht man immer wieder, bis die Kerze dick ist.'] },
    { id: 'fo19', lvl: 3, steps: ['Am Bauch der jungen Bienen wachsen winzige weiße Wachsplättchen.', 'Aus dem Wachs bauen die Bienen Waben mit sechseckigen Zellen.', 'In den Zellen wachsen junge Bienen auf.'] },
    { id: 'fo20', lvl: 3, steps: ['Im Herbst wird es draußen kalt.', 'Die Bienen bleiben im Stock und rücken eng zusammen.', 'So entsteht die Wintertraube, mit der Königin in der Mitte.', 'Im Frühling, wenn es warm wird, fliegen sie wieder aus.'] },
    { id: 'fo21', lvl: 3, steps: ['Im Advent wird es früh dunkel.', 'Die Kinder gehen leise in die Spirale aus Tannengrün.', 'Jedes Kind stellt ein kleines Licht auf die Spirale.', 'Am Ende leuchtet die ganze Spirale.'] },
    { id: 'fo22', lvl: 3, steps: ['Lotte schneidet ein Stück Docht ab.', 'Sie legt den Docht an den Rand der Wachsplatte.', 'Dann rollt sie die Platte ganz fest auf.', 'Nun hat Lotte eine Kerze für den Wintertisch.'] },
    { id: 'fo23', lvl: 3, steps: ['Im Frühling blühen die ersten Blumen.', 'Im Sommer summen die Bienen über die Wiese.', 'Im Herbst fallen die Blätter.', 'Im Winter ruhen die Bienen im Stock.'] }
  ]));

  /* ---------- Lese-Echo: kurze Texte zum wiederholten Lesen ---------- */
  add('echo', [
    { id: 'ec1', lvl: 1, title: 'Erster Schnee', text: 'Leise fällt der Schnee. Er deckt die Wiese zu. Die Schafe stehen im warmen Stall.' },
    { id: 'ec2', lvl: 1, title: 'Das Kerzenlicht', text: 'Draußen ist es dunkel und kalt. Drinnen brennt eine kleine Kerze. Ihr Licht ist warm und gelb.' },
    { id: 'ec3', lvl: 1, title: 'Der Krug', text: 'Der Ton ist kühl und weich. Die Scheibe dreht sich rund. In den Händen wächst ein Krug.' },
    { id: 'ec4', lvl: 2, title: 'Am Webstuhl', text: 'Hin und her fliegt das Schiffchen. Faden um Faden wächst das Tuch. Bald ist der Schal fertig, rot und warm.' },
    { id: 'ec5', lvl: 2, title: 'Die Bienen im Winter', text: 'Im Bienenstock ist es still. Die Bienen sitzen eng beisammen. Sie halten sich warm, bis der Frühling kommt.' },
    { id: 'ec6', lvl: 2, title: 'Der Weidenkorb', text: 'Am Bach stehen die Weiden. Aus ihren Ruten flicht man Körbe. Vor und hinter, vor und hinter, Runde um Runde.' },
    { id: 'ec7', lvl: 3, title: 'Spuren im Schnee', text: 'Im Schnee sind kleine Spuren. Hier war ein Vogel, und dort lief ein Hase. Ich gehe ganz leise hinterher. Der Schnee knirscht unter meinen Stiefeln.' },
    { id: 'ec8', lvl: 3, title: 'Das Licht in der Spirale', text: 'Die Spirale ist aus Tannengrün. In der Mitte brennt ein Licht. Jedes kleine Licht macht den Raum ein bisschen heller. Am Ende leuchtet die ganze Spirale.' }
  ]);

  /* ---------- Lob: für Strategie und Sache, nicht für die Person ---------- */
  var praise = {
    silben: ['Du hast die Silben genau gelegt.', 'Silbe für Silbe, und schon steht das Wort da.', 'Gut geklatscht und richtig gelegt.'],
    blitz:  ['Du hast genau hingeschaut.', 'Jeder Buchstabe hat gestimmt.', 'Ein Blick, und du hast das Wort wiedergefunden.'],
    kompo:  ['Die Teile passen zusammen.', 'Du hast das lange Wort aus kleinen Wörtern gebaut.', 'Gut zusammengesetzt, Stück für Stück.'],
    luecke: ['Jetzt ergibt der Satz einen Sinn.', 'Du hast den ganzen Satz gelesen. Das hat geholfen.', 'Das Wort passt genau in die Lücke.'],
    puzzle: ['Der Satz steht. Wort für Wort gelegt.', 'Großer Anfang, Punkt am Ende. Genau so.', 'Jetzt kann man den Satz gut lesen.'],
    treppe: ['Stufe für Stufe hinaufgelesen.', 'Du hast auf das neue Wort geachtet.', 'Der Satz ist gewachsen, und du hast ihn gelesen.'],
    tu:     ['Genau das stand im Auftrag.', 'Du hast genau gelesen und richtig gehandelt.', 'Erst gelesen, dann getan. So geht es.'],
    wer:    ['Du hast herausgefunden, wer gemeint ist.', 'Er, sie oder es: Du hast genau hingeschaut.', 'Der Satz davor hat dir geholfen.'],
    wfrage: ['Die Antwort stand im Text, und du hast sie gefunden.', 'Gut gesucht. Genau dieses Wort war gemeint.', 'Du bist im Text zurückgegangen. Das hilft.'],
    folge:  ['Jetzt stimmt die Reihenfolge.', 'Zuerst, dann, zum Schluss: genau so.', 'Wie ein kleiner Film, Bild für Bild.'],
    echo:   ['Du hast den Text noch einmal gelesen. So wird er leichter.', 'Schön mit Pausen am Punkt gelesen.', 'Mit jedem Lesen klingt es runder.'],
    spur:   ['Ruhig und langsam nachgefahren.', 'Die Form ist schön geworden.', 'Dein Finger ist der Linie gut gefolgt.']
  };
  Object.keys(praise).forEach(function (k) { C.praise[k] = praise[k]; });

  /* ---------- Die Geschichte, zweiter Teil: durch das Handwerkertal in den Winter ---------- */
  // need: so viele Stempel im Handwerkertal braucht es für dieses Kapitel
  C.story.push(
    { id: 't0', sheet: 'tal', title: 'Das Tal hinter dem Hügel', need: 0, text: 'Hinter dem Dorf führt ein schmaler Weg über den Hügel. {name} steigt hinauf und bleibt stehen. Unten liegt ein stilles Tal. Ein Bach glitzert, und aus kleinen Häusern steigt Rauch. „Hier wohnen die Handwerker“, flüstert der Wind. „Geh nur hinunter.“' },
    { id: 't1', sheet: 'tal', title: 'Bei den Schafen', need: 1, text: 'Auf der Weide grasen die Schafe. Ihre Wolle ist dick und weich wie eine Wolke. Der Hund läuft in großen Bögen um die Herde. Die Schäferin ruft, und alle Schafe kommen. Ein kleines Lamm stupst {name} an die Hand. Es riecht nach Gras und nach Wolle.' },
    { id: 't2', sheet: 'tal', title: 'Faden um Faden', need: 2, text: 'In der Weberei surrt das Spinnrad. Aus Wolle wird ein langer Faden. Am Webstuhl sind viele lange Fäden gespannt, ganz gerade und still. Sie heißen Kette. Das Schiffchen fliegt hindurch, hin und her, hin und her. Es zieht einen Faden quer durch die Kette. Das ist der Schussfaden. Mit den Füßen tritt die Weberin auf die Tritte. Dann heben sich die Fäden. So wächst ein Tuch, Reihe um Reihe. {name} streicht darüber. Es ist warm wie ein Nest.' },
    { id: 't3', sheet: 'tal', title: 'Die Weiden am Bach', need: 3, text: 'Am Bach stehen die Weiden. Ihre Ruten sind lang und biegsam. Die Korbmacherin flicht: vor und hinter, vor und hinter. Runde um Runde wächst ein Korb. „Der ist für dich“, sagt sie. {name} legt einen Zapfen hinein. Und einen glatten Stein vom Bach.' },
    { id: 't4', sheet: 'tal', title: 'Der Krug aus Erde', need: 4, text: 'In der Töpferei ist es warm. Die Töpferin legt einen Klumpen Ton auf die Scheibe. Die Scheibe dreht sich, und der Ton dreht sich mit. Unter ihren nassen Händen wächst ein Krug. „Ton kommt aus der Erde“, sagt sie. „Im Feuer wird er hart.“ {name} formt eine kleine Schnecke. Sie darf mit in den Ofen.' },
    { id: 't5', sheet: 'tal', title: 'Das Summen', need: 5, text: 'Am Waldrand stehen die Bienenkästen. Es summt und brummt. Die Bienen fliegen zu den letzten Blumen des Jahres. Der Imker trägt einen Hut mit Schleier. Er gibt {name} ein Stück Wabe. Der Honig glänzt wie flüssiges Gold. Jede kleine Zelle hat sechs Ecken.' },
    { id: 't6', sheet: 'tal', title: 'Der erste Schnee', need: 6, text: 'In der Nacht ist es still geworden. Am Morgen ist das ganze Tal weiß. Schnee liegt auf den Dächern und auf den Weiden. Die Schafe stehen im warmen Stall. {name} macht die ersten Spuren in den Schnee. Knirsch, knirsch. Eine Flocke landet auf der Nase. Sie hat sechs feine Spitzen.' },
    { id: 't7', sheet: 'tal', title: 'Kerzen ziehen', need: 7, text: 'Jetzt kommt die dunkle Zeit. Beim Imker duftet es nach Wachs. Im Wasserbad ist das Wachs warm und flüssig, und der Imker passt gut auf. {name} taucht den Docht hinein, ganz langsam. Heraus, warten, wieder hinein. Die Kerze wird dicker und dicker. Ein kleines Licht für den Winter.' },
    { id: 't8', sheet: 'tal', title: 'Die lange Nacht', need: 8, text: 'Die Tage sind kurz, und die Nächte sind lang. Im Stall atmen die Schafe warm und ruhig. Im Bienenstock sitzen die Bienen eng beisammen. Die Königin sitzt in der Mitte, da ist es am wärmsten. In allen Fenstern im Tal brennt ein Licht. {name} schaut hinauf. Über dem Tal funkeln die Sterne.' },
    { id: 't9', sheet: 'tal', title: 'Die Lichtspirale', need: 9, text: 'Im Advent treffen sich alle im Tal. Auf dem Boden liegt eine Spirale aus Tannengrün. In der Mitte brennt eine Kerze. Leise geht einer nach dem anderen hinein und stellt ein Licht auf die Spirale. Auch {name} trägt ein kleines Licht. Am Ende leuchtet die ganze Spirale. Draußen ist es dunkel. Drinnen ist es hell, von vielen kleinen Lichtern.' }
  );
})(window.L = window.L || {});
