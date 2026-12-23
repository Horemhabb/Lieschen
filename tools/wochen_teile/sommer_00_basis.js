/* Lieschen – wochen_sommer.js: der Sommer im Wochenkreis (Juni bis August), 13 Wochenblätter wk_so01 … wk_so13.
 * Je Woche: ein Blatt (C.sheets), der Eintrag in C.wochen (Thema, Gruß, Vorschau, Wochenspruch, Fundstück, Szene),
 * vier Orte (unlock 0, 1, 3, 5; je zwei Übungsformen), je Ort mindestens 24 Aufgaben und zwei Kapitel.
 * Bauplan: docs/WOCHENKREIS.md. Alle Texte sind eigene Texte. Emoji nur bis Unicode 12.
 * Die Datei hängt nur an (push), sie überschreibt nichts.
 *
 * Aufgaben-ids entstehen in add(): <ort>_<form><stufe><nummer>, z. B. wk_so01a_reim12 (Stufe 1, zweite Aufgabe).
 * Damit die ids (und die Wiederholungskiste) stabil bleiben: neue Aufgaben einer Stufe immer hinten anhängen,
 * keine Aufgabe mitten aus einer Liste löschen oder umsortieren.
 */
(function (L) {
  'use strict';
  var C = L.content;
  C.wochen = C.wochen || {};

  // add('reim', 'wk_so01a', [Stufe 1 …], [Stufe 2 …], [Stufe 3 …])
  function add(typ, ort, l1, l2, l3) {
    C[typ] = C[typ] || [];
    [l1, l2, l3].forEach(function (list, i) {
      list.forEach(function (x, k) {
        x.id = ort + '_' + typ + (i + 1) + (k + 1); x.lvl = i + 1; x.place = ort;
        C[typ].push(x);
      });
    });
  }
  function blatt(id, n, name, color, w) {
    C.sheets.push({ id: id, name: name, book: 'Sommer', season: 'sommer', week: n, color: color });
    C.wochen[id] = w;
  }
  function kapitel(id, t1, x1, t2, x2) {
    C.story.push({ id: id + 'k1', sheet: id, title: t1, need: 0, text: x1 });
    C.story.push({ id: id + 'k2', sheet: id, title: t2, need: 4, text: x2 });
  }

  /* ================= Woche 1 (1.–7. Juni): Erdbeerzeit ================= */
  blatt('wk_so01', 1, 'Erdbeerzeit', '#b9574a', {
    thema: 'Erdbeerzeit',
    gruss: 'Der Sommer ist da! Auf dem Feld leuchten die Erdbeeren rot unter den Blättern. Komm, wir nehmen einen Korb mit.',
    vorschau: 'Bald ist Sommer. Dann werden auf dem Feld die Erdbeeren rot.',
    spruch: ['Rot im Grünen, süß und klein,', 'reift die Beere im Sonnenschein.', 'Bück dich tief und such mit mir:', 'Eine für mich und eine dir.'],
    fund: { e: '🍓', t: 'Walderdbeere' },
    szene: 'Heller Junitag im Hügelland: vorn ein Erdbeerfeld mit Strohreihen, ein Holzstand am Weg, eine offene Küche mit Kessel und Gläsern, hinten eine Hecke mit Beeren, Amsel und Igel.'
  });
  C.places.push(
    { id: 'wk_so01a', sheet: 'wk_so01', name: 'Das Erdbeerfeld', acc: 'das Erdbeerfeld', to: 'zum Erdbeerfeld', dat: 'dem Erdbeerfeld',
      unlock: 0, color: '#b9574a', mix: { bild: 3, fehler: 3 },
      intro: 'Zwischen den Strohreihen leuchtet es rot. Wer sich bückt, findet unter jedem Blatt eine Beere. Lies genau: Welches Bild passt, und wo hat sich ein Quatschwort versteckt?',
      outdoor: ['Such draußen etwas Rotes, das die Sonne reif gemacht hat.', 'Geh in die Hocke und schau unter ein großes Blatt. Wer wohnt dort?', 'Riech an einer Erdbeere, bevor du sie isst. Wonach duftet sie?', 'Zähl die kleinen Kerne auf einer Erdbeere, so weit du kommst.'],
      hands: ['Mal eine Erdbeere mit Wasserfarben: erst das Rot, dann das grüne Krönchen.', 'Knete aus Bienenwachs oder Knete drei kleine Beeren.', 'Leg aus roten Dingen aus dem Haus einen Kreis auf den Tisch.'],
      bild: 'Ein Erdbeerfeld mit Strohreihen, ein Kind bückt sich mit einem Korb.' },
    { id: 'wk_so01b', sheet: 'wk_so01', name: 'Der Erdbeerstand', acc: 'den Erdbeerstand', to: 'zum Erdbeerstand', dat: 'dem Erdbeerstand',
      unlock: 1, color: '#a8683f', mix: { dialog: 3, reim: 3 },
      intro: 'Am Weg steht ein kleiner Stand aus Holz. Die Bäuerin wiegt die Beeren ab, und alle reden freundlich miteinander. Wer sagt was? Und welche Wörter reimen sich?',
      outdoor: ['Sag draußen jemandem freundlich Guten Tag und hör, was er antwortet.', 'Such drei Dinge, die sich auf Hand reimen: Schau dich gut um!', 'Trag etwas Schweres ein Stück weit, so wie die Bäuerin die Kisten.', 'Spiel mit jemandem Verkaufen: Blätter sind das Geld, Steine die Ware.'],
      hands: ['Falte aus Papier eine kleine Tüte für Beeren.', 'Bau aus Bauklötzen oder Kisten einen Verkaufsstand.', 'Schreib ein Schild für deinen Stand: Was gibt es bei dir?'],
      bild: 'Ein Holzstand mit Körben voller Erdbeeren, dahinter die Bäuerin, davor ein Kind.' },
    { id: 'wk_so01c', sheet: 'wk_so01', name: 'Die Marmeladenküche', acc: 'die Marmeladenküche', to: 'zur Marmeladenküche', dat: 'der Marmeladenküche',
      unlock: 3, color: '#9c4a5a', mix: { rezept: 3, folge: 3 },
      intro: 'Im großen Kessel blubbert es rot und süß. Auf dem Tisch warten die Gläser. Beim Kochen kommt eins nach dem anderen: Was brauchen wir, und was geschieht zuerst?',
      outdoor: ['Hilf heute in der Küche bei einer Sache mit: waschen, rühren oder abtrocknen.', 'Schau zu, wie Wasser im Topf zu kochen beginnt. Was siehst du zuerst?', 'Riech an drei Dingen in der Küche mit geschlossenen Augen.', 'Frag jemanden nach seiner liebsten Marmelade.'],
      hands: ['Zerdrück ein paar Erdbeeren mit der Gabel und streich sie auf ein Brot.', 'Mal ein Schild für ein Marmeladenglas und kleb es auf.', 'Binde ein Stück Stoff mit einer Schleife über einen Glasdeckel.'],
      bild: 'Eine offene Sommerküche: Kessel über dem Feuer, Tisch mit Gläsern, ein Korb Erdbeeren, die Großmutter rührt.' },
    { id: 'wk_so01d', sheet: 'wk_so01', name: 'Die Naschhecke', acc: 'die Naschhecke', to: 'zur Naschhecke', dat: 'der Naschhecke',
      unlock: 5, color: '#6f8a55', mix: { raus: 4, silben: 3 },
      intro: 'In der Hecke hängen Himbeeren und Johannisbeeren. Die Amsel nascht von oben, der Igel wartet unten. Hier wird sortiert: Was passt nicht dazu? Und wie setzt man die Silben zusammen?',
      outdoor: ['Such eine Hecke und schau hinein, ohne etwas zu berühren. Was entdeckst du?', 'Hör einer Amsel zu. Kannst du ihr Lied nachpfeifen?', 'Frag einen Erwachsenen, welche Beeren man essen darf, und merk dir zwei.', 'Klatsch deinen Namen in Silben und dann das Wort Himbeere.'],
      hands: ['Fädle rote und dunkle Perlen wie Beeren auf einen Faden.', 'Mal eine Hecke mit vielen Tupfen: jede Farbe eine andere Beere.', 'Leg aus kleinen Zweigen ein Nest für einen Vogel aus Knete.'],
      bild: 'Eine dichte Beerenhecke, eine Amsel obenauf, ein Igel darunter, ein Kind nascht.' }
  );
  add('bild', 'wk_so01a', [
    { s: 'Im Korb sind Beeren.', opts: ['🧺🍓', '🧺🍎', '🥛🍓'], ok: 0 },
    { s: 'Die Sonne ist warm.', opts: ['🌙', '☀️', '❄️'], ok: 1 },
    { s: 'Ein Kind holt Beeren.', opts: ['🐕🍓', '🧒🍎', '🧒🍓'], ok: 2 },
    { s: 'Die Schnecke mag das Blatt.', opts: ['🐌🍃', '🐛🍃', '🐌🍄'], ok: 0 },
    { s: 'Die Amsel pickt am Boden.', opts: ['🐈🌱', '🐦🌱', '🐦☁️'], ok: 1 }
  ], [
    { s: 'Unter den Blättern leuchten rote Beeren.', opts: ['🍃🍋', '🌲🍄', '🍃🍓'], ok: 2 },
    { s: 'Das Mädchen trägt einen Hut und einen Korb.', opts: ['👧👒🧺', '👧🧣🧺', '👦👒🎒'], ok: 0 },
    { s: 'Am Morgen liegt Tau auf dem Feld.', opts: ['🌙⭐', '🌅💧', '☀️🔥'], ok: 1 },
    { s: 'Der Bauer legt Stroh unter die Beeren.', opts: ['👨‍🌾💧🍓', '👩‍🍳🥣🍓', '👨‍🌾🌾🍓'], ok: 2 },
    { s: 'Zwei Kinder teilen sich eine große Erdbeere.', opts: ['🧒🧒🍓', '🧒🍓🍓', '🧒🧒🍞'], ok: 0 }
  ], [
    { s: 'Es hat in der Nacht geregnet. Heute scheint die Sonne, und die Beeren glänzen.', opts: ['🌧️🍓', '☀️🍓', '☀️🍒'], ok: 1 },
    { s: 'Im Korb liegen keine Kirschen. Er ist bis zum Rand mit Erdbeeren gefüllt.', opts: ['🧺🍒', '🧺🍏', '🧺🍓'], ok: 2 },
    { s: 'Eine Schnecke kriecht langsam über das Stroh. Sie will zur größten Erdbeere.', opts: ['🐌🍓', '🐌🍄', '🐞🍓'], ok: 0 },
    { s: 'Die Kinder pflücken in der Mittagshitze. Ihre Strohhüte schützen sie vor der Sonne.', opts: ['🧤❄️', '👒☀️', '☂️🌧️'], ok: 1 },
    { s: 'Zuerst wird gepflückt, dann wird genascht. Am Abend gibt es Erdbeeren mit Milch.', opts: ['🍓🍞', '🍒🥛', '🍓🥛'], ok: 2 }
  ]);
  add('fehler', 'wk_so01a', [
    { s: 'Die Beere ist süß.', swap: ['Beere', 'Schere'], no: ['Bürste', 'Brille'] },
    { s: 'Der Korb ist voll Beeren.', swap: ['Korb', 'Kopf'], no: ['Zopf', 'Knopf'] },
    { s: 'Auf dem Feld wachsen Beeren.', swap: ['Feld', 'Geld'], no: ['Zelt', 'Fell'] },
    { s: 'Mein Hut ist aus Stroh.', swap: ['Hut', 'Hund'], no: ['Mut', 'Huf'] },
    { s: 'Die Amsel pickt am Boden.', swap: ['Amsel', 'Ampel'], no: ['Angel', 'Insel'] }
  ], [
    { s: 'Wir pflücken die reifen Beeren in den Korb.', swap: ['Beeren', 'Bären'], no: ['Besen', 'Betten'] },
    { s: 'Die Schnecke kriecht langsam über das Blatt.', swap: ['Schnecke', 'Schaukel'], no: ['Schere', 'Schüssel'] },
    { s: 'Die Sonne macht die Erdbeeren süß.', swap: ['Sonne', 'Tonne'], no: ['Sohle', 'Nonne'] },
    { s: 'Der Bauer gießt am Abend die Pflanzen.', swap: ['Pflanzen', 'Pfannen'], no: ['Pfützen', 'Flaschen'] },
    { s: 'Mit der Hand zupfe ich das Grün ab.', swap: ['Hand', 'Wand'], no: ['Hund', 'Sand'] }
  ], [
    { s: 'Zwischen den Reihen liegt Stroh, damit die Erdbeeren sauber bleiben.', swap: ['Stroh', 'Strom'], no: ['Stock', 'Strand'] },
    { s: 'Die Amsel hat eine Beere stibitzt und fliegt damit in die Hecke.', swap: ['Beere', 'Birke'], no: ['Bürste', 'Brücke'] },
    { s: 'Wer beim Pflücken nascht, bekommt einen roten Mund.', swap: ['Mund', 'Mond'], no: ['Hund', 'Mut'] },
    { s: 'Die kleinsten Erdbeeren schmecken oft am süßesten.', swap: ['schmecken', 'schnarchen'], no: ['schneiden', 'schaukeln'] },
    { s: 'Am Abend sind unsere Finger rot vom Saft der Beeren.', swap: ['Finger', 'Fenster'], no: ['Fische', 'Federn'] }
  ]);
  add('dialog', 'wk_so01b', [
    { figs: [{ t: 'Bäuerin', e: '👩‍🌾' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Ein Korb Beeren, bitte.', f: 1 }, { s: 'Hier, ganz frisch vom Feld.', f: 0 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Hund', e: '🐕' }], lines: [{ s: 'Sitz! Die Beeren sind nicht für dich.', f: 0 }, { s: 'Wau, wau!', f: 1 }] },
    { figs: [{ t: 'Oma', e: '👵' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Magst du eine Beere, mein Kind?', f: 0 }, { s: 'Ja, gern, Oma!', f: 1 }] },
    { figs: [{ t: 'Bäuerin', e: '👩‍🌾' }, { t: 'Amsel', e: '🐦' }], lines: [{ s: 'Husch, weg von meinem Stand!', f: 0 }, { s: 'Piep! Nur eine Beere!', f: 1 }] }
  ], [
    { figs: [{ t: 'Bäuerin', e: '👩‍🌾' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Was kostet ein Korb?', f: 1 }, { s: 'Zwei Taler, mein Kind.', f: 0 }, { s: 'Dann nehme ich einen für meine Oma.', f: 1 }] },
    { figs: [{ t: 'Bäuerin', e: '👩‍🌾' }, { t: 'Wanderer', e: '🧔' }], lines: [{ s: 'Sind die Beeren von heute?', f: 1 }, { s: 'Ja, ich habe sie am Morgen gepflückt.', f: 0 }, { s: 'Dann kaufe ich gleich zwei Körbe.', f: 1 }] },
    { figs: [{ t: 'Mutter', e: '👩' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Trag du bitte den Korb, mein Schatz.', f: 0 }, { s: 'Darf ich unterwegs eine naschen, Mama?', f: 1 }, { s: 'Eine. Aber wir waschen sie zuerst.', f: 0 }] },
    { figs: [{ t: 'Bäuerin', e: '👩‍🌾' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Ich habe leider kein Geld dabei.', f: 1 }, { s: 'Dann hilf mir kurz hier am Stand.', f: 0 }, { s: 'Gern! Ich stelle die Körbe für Sie auf.', f: 1 }] }
  ], [
    { figs: [{ t: 'Bäuerin', e: '👩‍🌾' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Warum liegt eigentlich Stroh unter den Erdbeeren?', f: 1 }, { s: 'Damit die Früchte trocken und sauber bleiben.', f: 0 }, { s: 'Heißen sie deshalb in anderen Ländern Strohbeeren?', f: 1 }, { s: 'Das kann gut sein. Du bist ein kluges Kind.', f: 0 }] },
    { figs: [{ t: 'Bauer', e: '👨‍🌾' }, { t: 'Bäuerin', e: '👩‍🌾' }], lines: [{ s: 'Ich bringe dir noch drei Kisten vom Feld.', f: 0 }, { s: 'Stell sie bitte in den Schatten hinter den Stand.', f: 1 }, { s: 'Wird gemacht. Hast du heute schon viel verkauft?', f: 0 }, { s: 'Fast alles! Die Leute kommen den ganzen Vormittag.', f: 1 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Opa', e: '👴' }], lines: [{ s: 'Früher habe ich die Beeren im Wald gesucht.', f: 1 }, { s: 'Waren die Walderdbeeren auch so groß, Opa?', f: 0 }, { s: 'Nein, winzig klein. Aber sie dufteten herrlich.', f: 1 }] },
    { figs: [{ t: 'Bäuerin', e: '👩‍🌾' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Kann ich die kleinen Erdbeeren haben? Die mag keiner.', f: 1 }, { s: 'Aus denen koche ich heute Abend Marmelade.', f: 0 }, { s: 'Darf ich Ihnen dabei helfen und umrühren?', f: 1 }, { s: 'Abgemacht. Komm um fünf in meine Küche.', f: 0 }] }
  ]);
  add('reim', 'wk_so01b', [
    { words: ['rot', 'Brot', 'Boot', 'Feld'], odd: 3, rime: 'ot' },
    { words: ['Korb', 'Hut', 'gut', 'Mut'], odd: 0, rime: 'ut' },
    { words: ['Saft', 'Kraft', 'Luft', 'Haft'], odd: 2, rime: 'aft' },
    { words: ['Mund', 'Stand', 'rund', 'Hund'], odd: 1, rime: 'und' },
    { words: ['Hand', 'Sand', 'Land', 'Kind'], odd: 3, rime: 'and' }
  ], [
    { words: ['Beere', 'Schere', 'Birne', 'Leere'], odd: 2, rime: 'ere' },
    { words: ['naschen', 'waschen', 'Taschen', 'pflücken'], odd: 3, rime: 'aschen' },
    { words: ['Halm', 'Feld', 'Geld', 'Held'], odd: 0, rime: 'eld' },
    { words: ['Kiste', 'Kasten', 'Liste', 'Piste'], odd: 1, rime: 'iste' },
    { words: ['pflücken', 'bücken', 'Blüten', 'Rücken'], odd: 2, rime: 'ücken' }
  ], [
    { words: ['Marmelade', 'Schokolade', 'Limonade', 'Marmorkuchen'], odd: 3, rime: 'ade' },
    { words: ['Strohhalm', 'Strohhut', 'Wagemut', 'Abendglut'], odd: 0, rime: 'ut' },
    { words: ['gepflückt', 'gepflanzt', 'gebückt', 'entzückt'], odd: 1, rime: 'ückt' },
    { words: ['Erdbeerstand', 'Wiesenrand', 'Erdbeerfeld', 'Sommerland'], odd: 2, rime: 'and' },
    { words: ['Morgentau', 'himmelblau', 'Marktfrau', 'Morgenrot'], odd: 3, rime: 'au' }
  ]);
  add('rezept', 'wk_so01c', [
    { title: 'Erdbeeren mit Milch', text: 'Wir brauchen Beeren und Milch.',
      things: [{ id: 'beeren', e: '🍓', label: 'Beeren' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'ei', e: '🥚', label: 'Ei' }, { id: 'kaese', e: '🧀', label: 'Käse' }], need: ['beeren', 'milch'] },
    { title: 'Erdbeerbrot', text: 'Wir brauchen Brot, Butter und Beeren.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'beeren', e: '🍓', label: 'Beeren' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'gurke', e: '🥒', label: 'Gurke' }], need: ['brot', 'butter', 'beeren'] },
    { title: 'Roter Saft', text: 'Wir brauchen Beeren und Wasser.',
      things: [{ id: 'beeren', e: '🍓', label: 'Beeren' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'ei', e: '🥚', label: 'Ei' }, { id: 'honig', e: '🍯', label: 'Honig' }], need: ['beeren', 'wasser'] },
    { title: 'Süßer Quark', text: 'Wir brauchen Quark, Honig und Beeren.',
      things: [{ id: 'quark', e: '🥣', label: 'Quark' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'beeren', e: '🍓', label: 'Beeren' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }], need: ['quark', 'honig', 'beeren'] }
  ], [
    { title: 'Erdbeermarmelade', text: 'In den Kessel kommen Erdbeeren, Zucker und der Saft einer Zitrone.',
      things: [{ id: 'beeren', e: '🍓', label: 'Erdbeeren' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'milch', e: '🥛', label: 'Milch' }], need: ['beeren', 'zucker', 'zitrone'] },
    { title: 'Erdbeerkuchen', text: 'Für den Teig nehmen wir Mehl, Eier und Butter. Obenauf legen wir Erdbeeren.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'ei', e: '🥚', label: 'Eier' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'beeren', e: '🍓', label: 'Erdbeeren' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'kirsche', e: '🍒', label: 'Kirschen' }], need: ['mehl', 'ei', 'butter', 'beeren'] },
    { title: 'Sommerfrühstück', text: 'Auf den Tisch stellen wir Brot, Butter und ein Glas Marmelade.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'glas', e: '🍯', label: 'Marmelade' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'ei', e: '🥚', label: 'Ei' }], need: ['brot', 'butter', 'glas'] },
    { title: 'Erdbeerquark', text: 'Wir rühren Quark mit Milch glatt. Dann kommen Erdbeeren und Honig dazu.',
      things: [{ id: 'quark', e: '🥣', label: 'Quark' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'beeren', e: '🍓', label: 'Erdbeeren' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'mehl', e: '🌾', label: 'Mehl' }], need: ['quark', 'milch', 'beeren', 'honig'] }
  ], [
    { title: 'Großmutters Marmelade', text: 'Zuerst wiegen wir die Erdbeeren ab. Dazu kommt halb so viel Zucker. Ein Spritzer Zitrone macht die Marmelade frisch. Salz brauchen wir nicht.',
      things: [{ id: 'beeren', e: '🍓', label: 'Erdbeeren' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'ei', e: '🥚', label: 'Ei' }], need: ['beeren', 'zucker', 'zitrone'] },
    { title: 'Erdbeerbowle für Kinder', text: 'In die große Schüssel geben wir Erdbeeren und ein paar Blätter Minze. Dann gießen wir Apfelsaft und Wasser darüber.',
      things: [{ id: 'beeren', e: '🍓', label: 'Erdbeeren' }, { id: 'minze', e: '🌿', label: 'Minze' }, { id: 'apfelsaft', e: '🧃', label: 'Apfelsaft' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'honig', e: '🍯', label: 'Honig' }], need: ['beeren', 'minze', 'apfelsaft', 'wasser'] },
    { title: 'Pfannkuchen mit Erdbeeren', text: 'Aus Mehl, Milch und Eiern rühren wir einen Teig. Die Pfannkuchen backen wir in Butter. Zum Schluss legen wir Erdbeeren darauf.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'ei', e: '🥚', label: 'Eier' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'beeren', e: '🍓', label: 'Erdbeeren' }, { id: 'kaese', e: '🧀', label: 'Käse' }], need: ['mehl', 'milch', 'ei', 'butter', 'beeren'] },
    { title: 'Erdbeereis am Stiel', text: 'Wir zerdrücken reife Erdbeeren und rühren sie mit Sahne und etwas Honig zusammen. Dann füllen wir alles in kleine Becher. Zucker nehmen wir heute nicht.',
      things: [{ id: 'beeren', e: '🍓', label: 'Erdbeeren' }, { id: 'sahne', e: '🥛', label: 'Sahne' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'brot', e: '🍞', label: 'Brot' }], need: ['beeren', 'sahne', 'honig'] }
  ]);
  add('folge', 'wk_so01c', [
    { steps: ['Wir waschen die Beeren.', 'Wir kochen sie im Topf.', 'Nun ist es Marmelade.'] },
    { steps: ['Das Glas ist leer.', 'Oma füllt es.', 'Nun ist das Glas voll.'] },
    { steps: ['Oma macht Feuer.', 'Der Topf wird heiß.', 'Es blubbert im Topf.'] },
    { steps: ['Ich hole ein Brot.', 'Ich streiche Marmelade darauf.', 'Ich beiße hinein.'] }
  ], [
    { steps: ['Zuerst zupfen wir das Grün ab.', 'Dann kommen die Beeren in den Kessel.', 'Zum Schluss füllen wir die Gläser.'] },
    { steps: ['Die Gläser werden heiß gespült.', 'Oma gießt die Marmelade hinein.', 'Der Deckel kommt fest darauf.'] },
    { steps: ['Am Morgen pflücken wir die Beeren.', 'Am Mittag kochen wir sie ein.', 'Am Abend stehen zehn Gläser im Regal.'] },
    { steps: ['Die Marmelade kocht im Kessel.', 'Wir geben einen Tropfen auf den Teller.', 'Der Tropfen wird fest: Sie ist fertig.'] }
  ], [
    { steps: ['Wir wiegen die Erdbeeren und den Zucker ab.', 'Beides kommt in den großen Kessel und wird heiß.', 'Wenn es sprudelt, rührt Oma, damit nichts anbrennt.', 'Zuletzt füllen wir die heiße Marmelade in die Gläser.'] },
    { steps: ['Die Großmutter holt die leeren Gläser aus dem Keller.', 'Sie spült jedes Glas mit kochendem Wasser aus.', 'Dann stellt sie die Gläser auf ein sauberes Tuch.', 'Jetzt können sie gefüllt werden.'] },
    { steps: ['Im Juni kochen wir die Marmelade ein.', 'Den Sommer über stehen die Gläser im kühlen Keller.', 'Im Winter holen wir ein Glas herauf.', 'Beim Frühstück schmeckt es wieder nach Sommer.'] },
    { steps: ['Der Schaum steigt im Kessel nach oben.', 'Oma schöpft ihn mit dem Löffel ab.', 'Sie gibt den süßen Schaum in eine kleine Schale.', 'Wir Kinder dürfen ihn noch warm auslöffeln.'] }
  ]);
  add('raus', 'wk_so01d', [
    { words: ['Beere', 'Apfel', 'Birne', 'Stein'], odd: 3, why: 'Die anderen kann man essen.' },
    { words: ['Korb', 'Amsel', 'Igel', 'Maus'], odd: 0, why: 'Die anderen sind Tiere.' },
    { words: ['rot', 'blau', 'süß', 'gelb'], odd: 2, why: 'Die anderen sind Farben.' },
    { words: ['Blatt', 'Hut', 'Ast', 'Dorn'], odd: 1, why: 'Die anderen wachsen an der Hecke.' },
    { words: ['Hand', 'Mund', 'Nase', 'Hecke'], odd: 3, why: 'Die anderen gehören zum Körper.' }
  ], [
    { words: ['Himbeere', 'Zwiebel', 'Brombeere', 'Erdbeere'], odd: 1, why: 'Die anderen sind Beeren.' },
    { words: ['süß', 'sauer', 'leise', 'bitter'], odd: 2, why: 'Die anderen sagen, wie etwas schmeckt.' },
    { words: ['Schnecke', 'Amsel', 'Meise', 'Spatz'], odd: 0, why: 'Die anderen sind Vögel.' },
    { words: ['Korb', 'Eimer', 'Schüssel', 'Leiter'], odd: 3, why: 'In die anderen kann man Beeren legen.' },
    { words: ['Juni', 'Juli', 'Montag', 'August'], odd: 2, why: 'Die anderen sind Sommermonate.' }
  ], [
    { words: ['Stachelbeere', 'Johannisbeere', 'Heidelbeere', 'Haselnuss'], odd: 3, why: 'Die anderen sind Beeren. Die Haselnuss ist eine Nuss.' },
    { words: ['Schmetterling', 'Igel', 'Maulwurf', 'Spitzmaus'], odd: 0, why: 'Die anderen haben vier Beine. Der Schmetterling hat Flügel.' },
    { words: ['Dornen', 'Blütenblätter', 'Stacheln', 'Nadeln'], odd: 1, why: 'Die anderen sind spitz und können piksen.' },
    { words: ['Marmelade', 'Saft', 'Butter', 'Kompott'], odd: 2, why: 'Die anderen kann man aus Beeren machen.' },
    { words: ['zwitschern', 'summen', 'brummen', 'leuchten'], odd: 3, why: 'Die anderen kann man hören.' }
  ]);
  add('silben', 'wk_so01d', [
    { w: 'Bee|re', e: '🍓' }, { w: 'He|cke', e: '🌳' }, { w: 'Am|sel', e: '🐦' }, { w: 'I|gel', e: '🦔' }, { w: 'Blät|ter', e: '🍃' }
  ], [
    { w: 'Him|bee|re' }, { w: 'Brom|bee|re' }, { w: 'Schne|cke', e: '🐌' }, { w: 'Sta|chel' }, { w: 'Kä|fer|chen', e: '🐞' }
  ], [
    { w: 'Jo|han|nis|bee|re', decoy: 'hen' }, { w: 'Sta|chel|bee|re', decoy: 'schel' }, { w: 'Ha|ge|but|te', decoy: 'bat' }, { w: 'Am|sel|nest', decoy: 'sal' }, { w: 'He|cken|ro|se', e: '🌹', decoy: 'ra' }
  ]);
  kapitel('wk_so01',
    'Das leere Glas',
    'Am ersten Tag im Juni läuft {name} mit Marei und Till zum Erdbeerfeld. Die Sonne steht schon hoch, und das Stroh zwischen den Reihen ist warm. „Eine in den Korb, eine in den Mund“, sagt Till und lacht. Bald sind alle Finger rot. Am Stand wiegt Bäuerin Hanne die Körbe ab. Sie schenkt den Kindern ein leeres Glas mit Deckel. „Für euren Sommer“, sagt sie. „Legt jede Woche etwas hinein, das ihr gefunden habt.“ Marei hält das Glas ans Licht und überlegt, was wohl als Erstes hineinkommt.',
    'Das erste Fundstück',
    'Am Abend dürfen die Kinder in der Marmeladenküche helfen. Im Kessel blubbert es rot, und das ganze Haus duftet süß. {name} darf den Schaum mit dem Löffel abschöpfen. Zehn volle Gläser stehen zuletzt auf dem Tisch. Aber das Glas von Bäuerin Hanne ist noch leer. Da entdeckt Till an der Naschhecke ein Blatt von der Walderdbeere, gezackt und weich. „Das kommt hinein“, sagt Marei. Sie schraubt den Deckel zu und stellt das Sommerglas ans Fenster. Zwölf Wochen hat der Sommer noch, und jede bringt etwas Neues.'
  );

  /* ================= Woche 2 (8.–14. Juni): Heuernte auf der Wiese ================= */
  blatt('wk_so02', 2, 'Heuernte auf der Wiese', '#b59a48', {
    thema: 'Heuernte auf der Wiese',
    gruss: 'Diese Woche wird Heu gemacht. Das Gras ist gemäht und duftet in der Sonne. Nimm einen Rechen und hilf mit!',
    vorschau: 'Bald wird die Wiese gemäht. Dann duftet es überall nach frischem Heu.',
    spruch: ['Das Gras fällt um im Morgentau,', 'der Himmel steht darüber blau.', 'Wir wenden es mit leichter Hand,', 'dann duftet Heu im ganzen Land.'],
    fund: { e: '🍀', t: 'Kleeblatt' },
    szene: 'Sonniger Heutag: eine gemähte Wiese mit Heuhaufen und Rechen, Heureiter in einer Reihe, ein beladener Heuwagen mit Hund, hinten die Scheune mit Leiter und Katze.'
  });
  C.places.push(
    { id: 'wk_so02a', sheet: 'wk_so02', name: 'Die Heuwiese', acc: 'die Heuwiese', to: 'zur Heuwiese', dat: 'der Heuwiese',
      unlock: 0, color: '#9aa35a', mix: { wortleiter: 3, rf: 4 },
      intro: 'Das Gras liegt in langen Reihen und trocknet in der Sonne. Wir wenden es mit dem Rechen, einmal und noch einmal. Auch Wörter kann man wenden: Tausch einen Buchstaben, und schon steht ein neues da.',
      outdoor: ['Reiß eine Handvoll Gras aus und leg sie in die Sonne. Schau am Abend nach: Was ist daraus geworden?', 'Leg dich auf eine Wiese und zähl, wie viele verschiedene Pflanzen du neben dir findest.', 'Riech an frisch gemähtem Gras oder an Heu.', 'Lauf barfuß über eine gemähte Wiese. Wie fühlt sich das an?'],
      hands: ['Binde aus trockenen Grashalmen ein kleines Bündel.', 'Flicht aus drei langen Halmen einen Zopf.', 'Mal eine Wiese mit Wachsstiften: viele kurze Striche in Gelb und Grün.'],
      bild: 'Eine gemähte Wiese mit Heuhaufen, ein Bauer wendet das Heu mit dem Rechen.' },
    { id: 'wk_so02b', sheet: 'wk_so02', name: 'Die Heureiter', acc: 'die Heureiter', to: 'zu den Heureitern', dat: 'den Heureitern',
      unlock: 1, color: '#a88c4a', mix: { kompo: 3, wortsuche: 3 },
      intro: 'Auf Gestellen aus Holz hängt das Heu zum Trocknen. Von weitem sehen sie aus wie kleine Reiter mit Mänteln. Ein Hase hat sich darunter versteckt. Auch Wörter verstecken sich: im Gitter und in langen Wörtern.',
      outdoor: ['Bau aus drei Stöcken ein kleines Gestell und häng Gras darüber.', 'Such dir ein schattiges Versteck wie der Hase und sitz dort eine Weile still.', 'Such zwei Dinge, deren Namen zusammen ein neues Wort ergeben, so wie Heu und Wagen.', 'Schau den Wolken zu: Sieht eine aus wie ein Reiter?'],
      hands: ['Schreib ein langes Wort auf einen Zettel und schneide es in seine Teile.', 'Knete einen kleinen Hasen mit langen Ohren.', 'Leg aus Streichhölzern oder Zweigen ein Gestell wie ein Zelt.'],
      bild: 'Drei Heureiter aus Holz mit Heu behängt, ein Hase im Schatten, ein Kind mit Rechen.' },
    { id: 'wk_so02c', sheet: 'wk_so02', name: 'Der Heuwagen', acc: 'den Heuwagen', to: 'zum Heuwagen', dat: 'dem Heuwagen',
      unlock: 3, color: '#8f7448', mix: { puzzle: 3, weg: 3 },
      intro: 'Hoch türmt sich das Heu auf dem Wagen. Der Hund läuft voraus und kennt den Weg zur Scheune. Kennst du ihn auch? Lies, wohin es geht, und bring die Wörter in die richtige Reihe.',
      outdoor: ['Denk dir einen Weg aus: erst zum Baum, dann zur Tür. Sag ihn jemandem, der ihn gehen soll.', 'Zieh oder schieb etwas mit Rädern und lade etwas Leichtes auf.', 'Geh einen Weg, den du gut kennst, einmal ganz langsam. Was fällt dir neu auf?', 'Leg mit Steinen einen Pfeil auf den Boden, der nach Hause zeigt.'],
      hands: ['Bau aus einer Schachtel und vier Knöpfen einen kleinen Wagen.', 'Zeichne eine Karte von deinem Weg zum Garten oder zum Spielplatz.', 'Lade ein Spielzeugauto mit Gras voll, ohne dass etwas herunterfällt.'],
      bild: 'Ein hoch beladener Heuwagen auf dem Feldweg, daneben ein Knecht mit Heugabel, vorn ein Hund.' },
    { id: 'wk_so02d', sheet: 'wk_so02', name: 'Die Scheune', acc: 'die Scheune', to: 'zur Scheune', dat: 'der Scheune',
      unlock: 5, color: '#8a5f4a', mix: { praep: 3, minibuch: 3 },
      intro: 'In der Scheune ist es dämmrig und still. Das Heu liegt bis unters Dach, und die Katze hat ihren Platz gefunden. Wo ist was? Lies genau und blättre in den kleinen Büchern vom Heuboden.',
      outdoor: ['Such draußen etwas, das auf, unter und neben etwas anderem liegt.', 'Klettre irgendwo ein Stück hinauf und schau hinunter. Was sieht von oben anders aus?', 'Such einen Platz, an dem du dich gut verstecken kannst, so wie die Katze im Heu.', 'Horch an einer Holzwand oder einem Baumstamm. Knackt es?'],
      hands: ['Bau aus Kissen und Decken einen Heuboden zum Hineinkuscheln.', 'Falte ein Blatt zweimal: Jetzt hast du ein kleines Buch. Mal etwas hinein.', 'Stell drei Dinge auf: eins auf, eins unter und eins neben den Stuhl.'],
      bild: 'Eine alte Holzscheune mit offenem Tor, Heu bis unters Dach, eine Leiter, ein Rechen, eine Katze im Heu.' }
  );
  add('wortleiter', 'wk_so02a', [
    { start: { w: 'Hand', e: '✋' }, steps: [{ w: 'Hund', e: '🐕' }, { w: 'Mund', e: '👄' }] },
    { start: { w: 'Haus', e: '🏠' }, steps: [{ w: 'Maus', e: '🐭' }] },
    { start: { w: 'Rose', e: '🌹' }, steps: [{ w: 'Hose', e: '👖' }, { w: 'Dose', e: '🥫' }] },
    { start: { w: 'Wind', e: '🌬️' }, steps: [{ w: 'Kind', e: '🧒' }, { w: 'Rind', e: '🐄' }] },
    { start: { w: 'Hahn', e: '🐓' }, steps: [{ w: 'Zahn', e: '🦷' }] }
  ], [
    { start: { w: 'Halm', e: '🌾' }, steps: [{ w: 'Helm', e: '⛑️' }] },
    { start: { w: 'Gras', e: '🌱' }, steps: [{ w: 'Glas', e: '🥛' }] },
    { start: { w: 'Gabel', e: '🍴' }, steps: [{ w: 'Kabel', e: '🔌' }] },
    { start: { w: 'Sonne', e: '☀️' }, steps: [{ w: 'Tonne', e: '🛢️' }, { w: 'Tanne', e: '🌲' }] },
    { start: { w: 'Korn', e: '🌾' }, steps: [{ w: 'Horn', e: '📯' }] }
  ], [
    { start: { w: 'Regen', e: '🌧️' }, steps: [{ w: 'Regel', e: '📏' }, { w: 'Kegel', e: '🎳' }, { w: 'Segel', e: '⛵' }] },
    { start: { w: 'Schal', e: '🧣' }, steps: [{ w: 'Schaf', e: '🐑' }] },
    { start: { w: 'Biene', e: '🐝' }, steps: [{ w: 'Birne', e: '🍐' }, { w: 'Birke', e: '🌳' }] },
    { start: { w: 'Wolle', e: '🧶' }, steps: [{ w: 'Wolke', e: '☁️' }] },
    { start: { w: 'Hummel', e: '🐝' }, steps: [{ w: 'Himmel', e: '🌤️' }, { w: 'Hammel', e: '🐏' }] }
  ]);
  add('rf', 'wk_so02a', [
    { s: 'Heu ist trockenes Gras.', r: true },
    { s: 'Die Kuh frisst Heu.', r: true },
    { s: 'Heu ist blau.', r: false, why: 'Heu ist gelb und grün.' },
    { s: 'Der Rechen hat Zähne.', r: true },
    { s: 'Im Heu wohnt ein Wal.', r: false, why: 'Ein Wal lebt im Meer.' }
  ], [
    { s: 'Die Sonne trocknet das gemähte Gras.', r: true },
    { s: 'Heu macht man am besten im Regen.', r: false, why: 'Im Regen wird das Heu nass. Es braucht Sonne.' },
    { s: 'Mit dem Rechen wenden wir das Heu.', r: true },
    { s: 'Frisches Heu duftet nach Sommer.', r: true },
    { s: 'Die Kühe mähen die Wiese mit der Sense.', r: false, why: 'Der Bauer mäht mit der Sense. Die Kühe fressen das Gras.' }
  ], [
    { s: 'Wenn das Heu ganz trocken ist, raschelt es in der Hand.', r: true },
    { s: 'Der Bauer bringt das Heu in die Scheune, damit die Tiere im Winter Futter haben.', r: true },
    { s: 'Nasses Heu kann man gleich einlagern, denn in der Scheune trocknet es von selbst.', r: false, why: 'Nasses Heu wird in der Scheune faul. Es muss draußen trocknen.' },
    { s: 'Eine Sense muss scharf sein, deshalb wetzt der Bauer sie mit einem Stein.', r: true },
    { s: 'Auf einer Heuwiese wachsen nur Gräser, niemals Blumen oder Kräuter.', r: false, why: 'Auf der Wiese wachsen auch Klee, Blumen und Kräuter.' }
  ]);
  add('kompo', 'wk_so02b', [
    { parts: ['Heu', 'haufen'], w: 'Heu|hau|fen', e: '🌾' },
    { parts: ['Heu', 'gabel'], w: 'Heu|ga|bel' },
    { parts: ['Gras', 'halm'], w: 'Gras|halm', e: '🌱' },
    { parts: ['Feld', 'weg'], w: 'Feld|weg' },
    { parts: ['Stroh', 'hut'], w: 'Stroh|hut', e: '👒' }
  ], [
    { parts: ['Heu', 'reiter'], w: 'Heu|rei|ter' },
    { parts: ['Wiesen', 'blume'], w: 'Wie|sen|blu|me', e: '🌼' },
    { parts: ['Feld', 'hase'], w: 'Feld|ha|se', e: '🐇' },
    { parts: ['Holz', 'gestell'], w: 'Holz|ge|stell' },
    { parts: ['Sonnen', 'schein'], w: 'Son|nen|schein', e: '☀️' }
  ], [
    { parts: ['Sommer', 'wiese'], w: 'Som|mer|wie|se', e: '🌼', decoy: ['Winter'] },
    { parts: ['Hasen', 'pfote'], w: 'Ha|sen|pfo|te', e: '🐾', decoy: ['Hosen'] },
    { parts: ['Heu', 'boden', 'luke'], w: 'Heu|bo|den|lu|ke', decoy: ['Lupe'] },
    { parts: ['Schmetterlings', 'flügel'], w: 'Schmet|ter|lings|flü|gel', e: '🦋', decoy: ['Hügel'] },
    { parts: ['Wiesen', 'schaum', 'kraut'], w: 'Wie|sen|schaum|kraut', decoy: ['Baum'] }
  ]);
  add('wortsuche', 'wk_so02b', [
    { words: ['HEU', 'HASE'], e: ['🌾', '🐇'] },
    { words: ['GRAS', 'HUT'], e: ['🌱', '👒'] },
    { words: ['KLEE', 'WIND'], e: ['☘️', '🌬️'] },
    { words: ['HOLZ', 'SONNE'] }
  ], [
    { words: ['WIESE', 'HALM', 'KUH'], e: ['🌼', '🌾', '🐄'] },
    { words: ['SENSE', 'DUFT', 'OHR'] },
    { words: ['HASE', 'KLEE', 'MOHN'], e: ['🐇', '☘️', '🌺'] },
    { words: ['WAGEN', 'HUND', 'RAD'] }
  ], [
    { words: ['RECHEN', 'WIESE', 'GABEL'], size: 6 },
    { words: ['REITER', 'HASE', 'HALME', 'DUFT'], size: 6 },
    { words: ['SOMMER', 'GRILLE', 'HEU'], size: 6, e: ['☀️', '🦗', '🌾'] },
    { words: ['BAUER', 'SENSE', 'MÄHEN', 'KLEE'], size: 6 }
  ]);
  add('puzzle', 'wk_so02c', [
    { s: 'Der Wagen ist voll.', chunks: ['Der Wagen', 'ist', 'voll.'] },
    { s: 'Der Hund läuft vor.', chunks: ['Der Hund', 'läuft', 'vor.'] },
    { s: 'Wir laden Heu auf.', chunks: ['Wir', 'laden', 'Heu', 'auf.'] },
    { s: 'Das Rad dreht sich.', chunks: ['Das Rad', 'dreht', 'sich.'] },
    { s: 'Oben sitzt ein Kind.', chunks: ['Oben', 'sitzt', 'ein Kind.'] }
  ], [
    { s: 'Zwei Pferde ziehen den schweren Wagen.', chunks: ['Zwei Pferde', 'ziehen', 'den schweren', 'Wagen.'] },
    { s: 'Der Knecht reicht das Heu hinauf.', chunks: ['Der Knecht', 'reicht', 'das Heu', 'hinauf.'] },
    { s: 'Die Räder knarren auf dem Feldweg.', chunks: ['Die Räder', 'knarren', 'auf dem', 'Feldweg.'] },
    { s: 'Wir fahren langsam zur Scheune.', chunks: ['Wir', 'fahren', 'langsam', 'zur Scheune.'] },
    { s: 'Der Hund bellt vor Freude.', chunks: ['Der Hund', 'bellt', 'vor', 'Freude.'] }
  ], [
    { s: 'Vor dem Gewitter muss das Heu unter dem Dach sein.', chunks: ['Vor dem Gewitter', 'muss', 'das Heu', 'unter dem Dach', 'sein.'] },
    { s: 'Die Kinder dürfen oben auf dem Heuwagen mitfahren.', chunks: ['Die Kinder', 'dürfen', 'oben', 'auf dem Heuwagen', 'mitfahren.'] },
    { s: 'Mit der langen Gabel hebt der Bauer das Heu hoch.', chunks: ['Mit der langen Gabel', 'hebt', 'der Bauer', 'das Heu', 'hoch.'] },
    { s: 'Am Abend rollt der letzte Wagen durch das Scheunentor.', chunks: ['Am Abend', 'rollt', 'der letzte Wagen', 'durch das', 'Scheunentor.'] },
    { s: 'Wenn der Wagen schwankt, halten wir uns aneinander fest.', chunks: ['Wenn', 'der Wagen', 'schwankt,', 'halten wir uns', 'aneinander fest.'] }
  ]);
  add('weg', 'wk_so02c', [
    { text: 'Geh zur Wiese. Dann geh zur Scheune.',
      marks: [{ id: 'wiese', e: '🌼', label: 'Wiese' }, { id: 'scheune', e: '🏚️', label: 'Scheune' }, { id: 'bach', e: '🏞️', label: 'Bach' }, { id: 'wald', e: '🌲', label: 'Wald' }], order: ['wiese', 'scheune'] },
    { text: 'Lauf zum Hund. Dann lauf zum Wagen.',
      marks: [{ id: 'hund', e: '🐕', label: 'Hund' }, { id: 'wagen', e: '🛒', label: 'Wagen' }, { id: 'kuh', e: '🐄', label: 'Kuh' }, { id: 'hase', e: '🐇', label: 'Hase' }], order: ['hund', 'wagen'] },
    { text: 'Geh zum Tor. Dann geh zum Baum.',
      marks: [{ id: 'baum', e: '🌳', label: 'Baum' }, { id: 'haus', e: '🏠', label: 'Haus' }, { id: 'tor', e: '🚪', label: 'Tor' }, { id: 'teich', e: '🦆', label: 'Teich' }], order: ['tor', 'baum'] },
    { text: 'Hol das Heu. Bring es zur Kuh.',
      marks: [{ id: 'kuh', e: '🐄', label: 'Kuh' }, { id: 'heu', e: '🌾', label: 'Heu' }, { id: 'pferd', e: '🐎', label: 'Pferd' }, { id: 'hahn', e: '🐓', label: 'Hahn' }], order: ['heu', 'kuh'] }
  ], [
    { text: 'Fahr erst zur Wiese, dann zum Brunnen und dann zur Scheune.',
      marks: [{ id: 'wiese', e: '🌼', label: 'Wiese' }, { id: 'brunnen', e: '⛲', label: 'Brunnen' }, { id: 'scheune', e: '🏚️', label: 'Scheune' }, { id: 'stall', e: '🐴', label: 'Stall' }, { id: 'linde', e: '🌳', label: 'Linde' }], order: ['wiese', 'brunnen', 'scheune'] },
    { text: 'Der Hund läuft zuerst zur Linde. Danach rennt er zum Bach und zum Stall.',
      marks: [{ id: 'stall', e: '🐴', label: 'Stall' }, { id: 'linde', e: '🌳', label: 'Linde' }, { id: 'bach', e: '🏞️', label: 'Bach' }, { id: 'tor', e: '🚪', label: 'Tor' }, { id: 'feld', e: '🌾', label: 'Feld' }], order: ['linde', 'bach', 'stall'] },
    { text: 'Hol den Rechen am Tor. Geh damit zur Wiese und zuletzt zum Wagen.',
      marks: [{ id: 'wagen', e: '🛒', label: 'Wagen' }, { id: 'tor', e: '🚪', label: 'Tor' }, { id: 'wiese', e: '🌼', label: 'Wiese' }, { id: 'haus', e: '🏠', label: 'Haus' }, { id: 'teich', e: '🦆', label: 'Teich' }], order: ['tor', 'wiese', 'wagen'] },
    { text: 'Wir gehen über die Brücke, dann am Feld vorbei bis zur Mühle.',
      marks: [{ id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'bruecke', e: '🌉', label: 'Brücke' }, { id: 'feld', e: '🌾', label: 'Feld' }, { id: 'wald', e: '🌲', label: 'Wald' }, { id: 'kirche', e: '⛪', label: 'Kirche' }], order: ['bruecke', 'feld', 'muehle'] }
  ], [
    { text: 'Bevor der Wagen zur Scheune fährt, hält er am Brunnen. Die Pferde haben Durst. Zuletzt geht es in den Stall.',
      marks: [{ id: 'scheune', e: '🏚️', label: 'Scheune' }, { id: 'brunnen', e: '⛲', label: 'Brunnen' }, { id: 'stall', e: '🐴', label: 'Stall' }, { id: 'wiese', e: '🌼', label: 'Wiese' }, { id: 'linde', e: '🌳', label: 'Linde' }, { id: 'bach', e: '🏞️', label: 'Bach' }], order: ['brunnen', 'scheune', 'stall'] },
    { text: 'Geh nicht durch den Wald, sondern über die Brücke. Dahinter liegt die Wiese. Von dort siehst du schon das Haus der Bäuerin.',
      marks: [{ id: 'wald', e: '🌲', label: 'Wald' }, { id: 'bruecke', e: '🌉', label: 'Brücke' }, { id: 'wiese', e: '🌼', label: 'Wiese' }, { id: 'haus', e: '🏠', label: 'Haus' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }], order: ['bruecke', 'wiese', 'haus'] },
    { text: 'Der Hund holt erst den Bauern vom Feld. Zusammen gehen sie zur Linde und ruhen im Schatten. Danach laufen sie zum Wagen und fahren zur Scheune.',
      marks: [{ id: 'linde', e: '🌳', label: 'Linde' }, { id: 'feld', e: '🌾', label: 'Feld' }, { id: 'scheune', e: '🏚️', label: 'Scheune' }, { id: 'wagen', e: '🛒', label: 'Wagen' }, { id: 'teich', e: '🦆', label: 'Teich' }, { id: 'tor', e: '🚪', label: 'Tor' }], order: ['feld', 'linde', 'wagen', 'scheune'] },
    { text: 'Nach dem Abladen in der Scheune führt der Knecht die Pferde zum Bach. Erst danach bringt er sie auf die Weide, nicht in den Stall.',
      marks: [{ id: 'stall', e: '🐴', label: 'Stall' }, { id: 'weide', e: '🌿', label: 'Weide' }, { id: 'bach', e: '🏞️', label: 'Bach' }, { id: 'scheune', e: '🏚️', label: 'Scheune' }, { id: 'haus', e: '🏠', label: 'Haus' }], order: ['scheune', 'bach', 'weide'] }
  ]);
  add('praep', 'wk_so02d', [
    { s: 'Die Katze liegt auf dem Heu.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🌾', t: 'Heu' }, ok: 'auf', opts: ['auf', 'unter', 'neben'] },
    { s: 'Die Maus ist unter dem Korb.', obj: { e: '🐭', t: 'Maus' }, ref: { e: '🧺', t: 'Korb' }, ok: 'unter', opts: ['in', 'unter', 'auf'] },
    { s: 'Der Hund sitzt neben dem Wagen.', obj: { e: '🐕', t: 'Hund' }, ref: { e: '🛒', t: 'Wagen' }, ok: 'neben', opts: ['auf', 'in', 'neben'] },
    { s: 'Das Ei liegt im Nest.', obj: { e: '🥚', t: 'Ei' }, ref: { e: '🐣', t: 'Nest' }, ok: 'in', opts: ['in', 'neben', 'unter'] },
    { s: 'Der Hahn steht vor dem Tor.', obj: { e: '🐓', t: 'Hahn' }, ref: { e: '🚪', t: 'Tor' }, ok: 'vor', opts: ['hinter', 'vor', 'auf'] }
  ], [
    { s: 'Die Schwalbe fliegt über die Scheune.', obj: { e: '🐦', t: 'Schwalbe' }, ref: { e: '🏚️', t: 'Scheune' }, ok: 'über', opts: ['über', 'unter', 'in'] },
    { s: 'Die Katze versteckt sich hinter dem Fass.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🛢️', t: 'Fass' }, ok: 'hinter', opts: ['auf', 'vor', 'hinter'] },
    { s: 'Der Rechen lehnt neben der Tür.', obj: { e: '🧹', t: 'Rechen' }, ref: { e: '🚪', t: 'Tür' }, ok: 'neben', opts: ['über', 'neben', 'unter'] },
    { s: 'Die Maus huscht zwischen zwei Säcken hindurch.', obj: { e: '🐭', t: 'Maus' }, ref: { e: '💰', t: 'Sack' }, ok: 'zwischen', opts: ['zwischen', 'auf', 'über'] },
    { s: 'Die Henne brütet im warmen Heu.', obj: { e: '🐔', t: 'Henne' }, ref: { e: '🌾', t: 'Heu' }, ok: 'in', opts: ['unter', 'vor', 'in'] }
  ], [
    { s: 'Die Katze ist nicht im Heu. Sie hat sich unter den alten Wagen gelegt, wo es kühl ist.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🛒', t: 'Wagen' }, ok: 'unter', opts: ['in', 'unter', 'auf'] },
    { s: 'Der Knecht stellt die Laterne nicht auf den Boden, sondern hängt sie über die Tür.', obj: { e: '🏮', t: 'Laterne' }, ref: { e: '🚪', t: 'Tür' }, ok: 'über', opts: ['über', 'vor', 'neben'] },
    { s: 'Der Hund wartet draußen. Er liegt geduldig vor dem Scheunentor.', obj: { e: '🐕', t: 'Hund' }, ref: { e: '🚪', t: 'Scheunentor' }, ok: 'vor', opts: ['hinter', 'in', 'vor'] },
    { s: 'Zwischen den beiden Heuballen hat die Katze ihre Jungen versteckt.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🌾', t: 'Heuballen' }, ok: 'zwischen', opts: ['auf', 'zwischen', 'vor'] },
    { s: 'Die Eule schläft am Tag hoch oben. Sie sitzt auf dem dicksten Balken unter dem Dach.', obj: { e: '🦉', t: 'Eule' }, ref: { e: '🪓', t: 'Balken' }, ok: 'auf', opts: ['auf', 'neben', 'hinter'] }
  ]);
  add('minibuch', 'wk_so02d', [
    { title: 'Die Katze im Heu', e: '🐈', pages: ['Die Katze ist müde.', 'Sie geht in die Scheune.', 'Im Heu ist es weich.', 'Dort schläft sie ein.'],
      q: { q: 'Wo schläft die Katze?', opts: ['im Heu', 'im Bach'], ok: 0 } },
    { title: 'Der Rechen', pages: ['Der Rechen ist aus Holz.', 'Er hat viele Zähne.', 'Damit holen wir das Heu.'],
      q: { q: 'Woraus ist der Rechen?', opts: ['aus Glas', 'aus Holz'], ok: 1 } },
    { title: 'Die Maus', e: '🐭', pages: ['Eine Maus wohnt im Heu.', 'Sie hat ein Nest aus Gras.', 'Am Abend sucht sie Korn.'],
      q: { q: 'Was sucht die Maus?', opts: ['Korn', 'Milch'], ok: 0 } },
    { title: 'Das Tor', pages: ['Das Tor ist groß.', 'Es ist weit offen.', 'Der Wagen rollt hinein.'],
      q: { q: 'Was rollt hinein?', opts: ['der Ball', 'der Wagen'], ok: 1 } }
  ], [
    { title: 'Auf dem Heuboden', e: '🌾', pages: ['Die Kinder steigen die Leiter hinauf.', 'Oben liegt das Heu so hoch wie ein Berg.', 'Sie springen hinein und lachen.', 'Das Heu kitzelt an den Beinen.'],
      q: { q: 'Wie kommen die Kinder nach oben?', opts: ['über die Leiter', 'mit dem Wagen', 'durch das Fenster'], ok: 0 } },
    { title: 'Die Schwalben', e: '🐦', pages: ['Unter dem Dach kleben Nester aus Lehm.', 'Dort wohnen die Schwalben.', 'Sie fliegen durch das offene Tor aus und ein.', 'Die Jungen sperren die Schnäbel auf.'],
      q: { q: 'Woraus sind die Nester?', opts: ['aus Heu', 'aus Lehm', 'aus Wolle'], ok: 1 } },
    { title: 'Der letzte Wagen', pages: ['Am Himmel ziehen dunkle Wolken auf.', 'Schnell fährt der letzte Wagen in die Scheune.', 'Da fallen die ersten Tropfen.', 'Das Heu ist trocken geblieben.'],
      q: { q: 'Was ist trocken geblieben?', opts: ['die Wiese', 'der Hund', 'das Heu'], ok: 2 } },
    { title: 'Die Katzenkinder', e: '🐈', pages: ['Im Heu piepst es leise.', 'Die Katze hat drei Junge bekommen.', 'Ihre Augen sind noch geschlossen.', 'Die Mutter leckt sie warm und sauber.'],
      q: { q: 'Wie viele Junge hat die Katze?', opts: ['zwei', 'drei', 'fünf'], ok: 1 } }
  ], [
    { title: 'Warum das Heu trocken sein muss', e: '🌾',
      pages: ['Heu ist das Winterfutter für Kühe, Schafe und Pferde. Es muss viele Monate halten.', 'Darum trocknet der Bauer das Gras erst auf der Wiese. Zwei oder drei Sonnentage braucht es dafür.', 'Feuchtes Heu wird in der Scheune warm und schimmelt. Dann können die Tiere es nicht mehr fressen.'],
      q: { q: 'Was geschieht mit feuchtem Heu in der Scheune?', opts: ['Es schimmelt.', 'Es wächst weiter.', 'Es wird zu Stroh.'], ok: 0 } },
    { title: 'Die Schleiereule', e: '🦉',
      pages: ['Hoch oben im Giebel der Scheune wohnt eine Schleiereule. Am Tag schläft sie auf einem Balken.', 'Wenn es dämmert, fliegt sie lautlos durch die Luke hinaus.', 'Sie jagt Mäuse auf den gemähten Wiesen. Dort kann sie ihre Beute gut sehen.', 'Der Bauer freut sich über die Eule, denn sie schützt sein Korn vor den Mäusen.'],
      q: { q: 'Warum freut sich der Bauer über die Eule?', opts: ['Sie weckt ihn am Morgen.', 'Sie fängt die Mäuse.', 'Sie bewacht das Tor.'], ok: 1 } },
    { title: 'Ein Bett im Heu', e: '🌙',
      pages: ['Heute dürfen die Kinder auf dem Heuboden übernachten. Jedes bringt eine Decke und ein Kissen mit.', 'Das Heu raschelt bei jeder Bewegung. Durch die Ritzen im Dach blinken die Sterne.', 'Unten im Stall schnaubt ein Pferd. Sonst ist alles still.', 'Am Morgen haben alle Halme im Haar und sind so ausgeruht wie lange nicht.'],
      q: { q: 'Was sehen die Kinder durch die Ritzen im Dach?', opts: ['den Mond', 'die Sterne', 'die Schwalben'], ok: 1 } },
    { title: 'Das alte Scheunentor', e: '🚪',
      pages: ['Das Tor der Scheune ist so hoch, dass ein beladener Heuwagen hindurchpasst.', 'Der Urgroßvater hat es aus Eichenholz gezimmert. Seitdem hängt es an schweren Eisenbändern.', 'In einem Flügel ist eine kleine Tür für die Menschen. Ganz unten gibt es sogar ein Loch für die Katze.'],
      q: { q: 'Für wen ist das Loch ganz unten im Tor?', opts: ['für den Hund', 'für die Hühner', 'für die Katze'], ok: 2 } }
  ]);
  kapitel('wk_so02',
    'Der Duft der Wiese',
    'Früh am Morgen hört {name} ein Rauschen: Der Bauer mäht die große Wiese. Das Gras fällt in langen Reihen und glänzt vom Tau. Marei und Till holen die Rechen aus der Scheune. „Wenden, wenden, wenden“, singt Till, und alle wenden mit. Am Mittag riecht die ganze Wiese nach Sommer. {name} schnuppert und schließt die Augen. So einen Duft kann man in kein Glas füllen, denkt Marei. Oder vielleicht doch?',
    'Vier Blätter',
    'Zwei Tage hat die Sonne geschienen, nun ist das Heu trocken. Hoch beladen schwankt der Wagen zur Scheune, und der Hund läuft bellend voraus. Die Kinder dürfen oben sitzen und halten sich gut fest. Beim Abladen fällt etwas Grünes aus dem Heu. {name} entdeckt es zuerst: ein Kleeblatt mit vier Blättern! „Das bringt Glück“, flüstert Till. Marei legt es zwischen zwei Seiten in ihr Buch, damit es flach und trocken wird. Am Abend kommt es zu dem Erdbeerblatt ins Sommerglas. Und ein Halm Heu darf auch noch mit hinein, wegen des Dufts.'
  );
})(window.L = window.L || {});
