/* Wocheninhalte sommer – zusammengesetzt aus tools/wochen_teile/ (node tools/wochen_zusammen.mjs) */
/* ---- sommer_00_basis.js ---- */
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
      outdoor: ['Hilf heute in der Küche bei einer Sache mit: waschen, rühren oder abtrocknen.', 'Schau mit einem Erwachsenen zu, wie Wasser im Topf zu kochen beginnt. Bleib ein Stück weg vom Herd. Was siehst du zuerst?', 'Riech an drei Dingen in der Küche mit geschlossenen Augen.', 'Frag jemanden nach seiner liebsten Marmelade.'],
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
      outdoor: ['Such draußen etwas, das auf, unter und neben etwas anderem liegt.', 'Steig mit einem Erwachsenen auf einen Hügel oder eine Treppe und schau hinunter. Was sieht von oben anders aus?', 'Such einen Platz, an dem du dich gut verstecken kannst, so wie die Katze im Heu.', 'Horch an einer Holzwand oder einem Baumstamm. Knackt es?'],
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

/* ---- wk_so03.js ---- */
/* Lieschen – Sommer, Woche 3 (15.–21. Juni): Glühwürmchen und Sommernacht.
 * Sommersonnenwende (21. Juni): die kürzeste Nacht des Jahres. Roter Faden: Marei, Till, {name} und das Sommerglas.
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

  C.sheets.push({ id: 'wk_so03', name: 'Glühwürmchen und Sommernacht', book: 'Sommer', season: 'sommer', week: 3, color: '#3f4f6e' });
  C.wochen.wk_so03 = {
    thema: 'Glühwürmchen und Sommernacht',
    gruss: 'Die Nächte sind jetzt kurz und warm. In der Hecke tanzen kleine Lichter. Heute darfst du ein bisschen länger wach bleiben!',
    vorschau: 'Bald kommen die Glühwürmchen. Dann leuchtet die Hecke in der warmen Nacht.',
    spruch: ['Kleines Licht im Heckengrün,', 'seh dich durch die Dämmrung ziehn.', 'Mond und Sterne halten Wacht:', 'Gute, warme Sommernacht.'],
    fund: { e: '🦉', t: 'Eulenfeder' },
    szene: 'Warme Sommernacht unter Mond und Sternen: vorn zwei runde Büsche voller Glühwürmchen mit zwei Kindern, ein Weiher mit Rohrkolben, Frosch und Ente, ein großer Baum mit Eule, Fuchs und Igel, hinten ein weißes Zelt mit Laterne und gestreifter Decke, am Rand ein Reh.'
  };

  C.places.push(
    { id: 'wk_so03a', sheet: 'wk_so03', name: 'Die Glühwürmchenhecke', acc: 'die Glühwürmchenhecke', to: 'zur Glühwürmchenhecke', dat: 'der Glühwürmchenhecke',
      unlock: 0, color: '#5d7a5a', mix: { blitz: 3, wortsuche: 3 },
      intro: 'Wenn es dunkel wird, gehen in der Hecke kleine Lichter an. Sie blinken auf und sind gleich wieder fort. Schau schnell und genau: Welches Wort hat geleuchtet? Und wo verstecken sich die Wörter im Gitter?',
      outdoor: ['Geh in der Dämmerung mit einem Erwachsenen an eine Hecke oder an den Waldrand. Siehst du kleine Lichter?', 'Stell dich am Abend still hin und zähl die ersten Sterne, die du entdeckst.', 'Hör in der Dämmerung genau hin: Welche Tiere sind jetzt noch wach?', 'Schau, wann heute die Sonne untergeht. Wie lange bleibt es danach noch hell?'],
      hands: ['Mal mit Wachsmalkreide gelbe Punkte auf dunkles Papier: eine Hecke voller Glühwürmchen.', 'Stich mit einem Erwachsenen kleine Löcher in dunkles Papier und halte es vor eine Lampe.', 'Knete aus Bienenwachs ein kleines Glühwürmchen mit einem hellen Bauch.'],
      bild: 'Zwei runde Büsche, in denen Glühwürmchen leuchten, davor zwei Kinder, daneben eine Laterne.' },
    { id: 'wk_so03b', sheet: 'wk_so03', name: 'Der Mondweiher', acc: 'den Mondweiher', to: 'zum Mondweiher', dat: 'dem Mondweiher',
      unlock: 1, color: '#4f6f8f', mix: { vers: 3, wer: 3 },
      intro: 'Im Weiher schwimmt der Mond wie ein heller Teller. Der Frosch singt sein Abendlied, und die Ente steckt den Kopf unter den Flügel. Hier klingen Verse, und du findest heraus, wer gemeint ist.',
      outdoor: ['Schau am Abend in eine Pfütze oder eine Wasserschale. Siehst du den Himmel darin?', 'Hör, ob irgendwo ein Frosch quakt. Kannst du ihn nachmachen?', 'Such den Mond am Himmel. Ist er rund, halb oder schmal wie eine Sichel?', 'Leg ein Blatt auf ein stilles Wasser und schau, wohin es treibt.'],
      hands: ['Mal mit Wasserfarben nass in nass einen dunkelblauen Weiher und tupf einen hellen Mond hinein.', 'Schneide aus gelbem Papier einen Mond aus und leg ihn in eine Schale mit Wasser.', 'Falte aus grünem Papier ein Seerosenblatt und setz einen Frosch aus Knete darauf.'],
      bild: 'Ein blauer Weiher mit Rohrkolben, ein Frosch und eine Ente am Wasser, bunte Blumen am Ufer, Glühwürmchen in der Luft.' },
    { id: 'wk_so03c', sheet: 'wk_so03', name: 'Der Eulenbaum', acc: 'den Eulenbaum', to: 'zum Eulenbaum', dat: 'dem Eulenbaum',
      unlock: 3, color: '#6b5a45', mix: { raetsel: 3, minibuch: 3 },
      intro: 'In der Höhle des alten Baums wohnt die Eule. Sie schläft am Tag und wacht in der Nacht. Unten schnüffelt der Igel, und der Fuchs schleicht vorbei. Die Eule kennt viele Rätsel und kleine Bücher vom Wald bei Nacht.',
      outdoor: ['Such einen alten Baum. Hat er ein Loch, in dem ein Tier wohnen könnte?', 'Leg das Ohr an einen Baumstamm und horch eine Weile.', 'Schau am Abend, ob du eine Fledermaus fliegen siehst.', 'Geh leise wie ein Fuchs ein paar Schritte, ohne dass man dich hört.'],
      hands: ['Knete eine Eule mit großen, runden Augen.', 'Mal einen Baum mit einer Höhle und setz eine Eule hinein.', 'Bastle aus einem Tannenzapfen und etwas Filz einen kleinen Igel.'],
      bild: 'Ein großer Laubbaum mit einer Eule in der Höhle, darunter ein Fuchs und ein Igel, daneben eine leuchtende Laterne.' },
    { id: 'wk_so03d', sheet: 'wk_so03', name: 'Das Nachtlager', acc: 'das Nachtlager', to: 'zum Nachtlager', dat: 'dem Nachtlager',
      unlock: 5, color: '#7a6a8e', mix: { treppe: 3, wortfamilie: 3 },
      intro: 'Unter dem Sternenhimmel steht ein kleines Zelt. Die Decke ist ausgebreitet, die Laterne brennt, und am Waldrand schaut ein Reh herüber. Hier wachsen Sätze Stufe um Stufe, und Wörter finden ihre Familie.',
      outdoor: ['Leg dich am Abend auf eine Decke im Garten und schau in den Himmel.', 'Such dir einen Stern aus und gib ihm einen Namen.', 'Hör mit geschlossenen Augen: Wie klingt die Nacht?', 'Riech an der Abendluft. Duftet sie anders als am Mittag?'],
      hands: ['Bau aus einer Decke und zwei Stühlen ein Zelt für die Nacht.', 'Mal einen Sternenhimmel: dunkelblaues Papier, gelbe und weiße Punkte.', 'Falte ein Tuch zu einem kleinen Kissen und leg es in dein Zelt.'],
      bild: 'Ein weißes Zelt unter Mond und Sternen, davor eine gestreifte Decke, zwei Kinder und eine Laterne, am Rand ein Reh.' }
  );

  /* ----- Die Glühwürmchenhecke: Blitzwort und Wortsuche ----- */
  add('blitz', 'wk_so03a', [
    { w: 'Licht', no: ['Lied', 'Loch'] },
    { w: 'Nacht', no: ['Naht', 'Macht'] },
    { w: 'Mond', no: ['Mund', 'Mode'] },
    { w: 'Stern', no: ['Stein', 'Stirn'] },
    { w: 'Hecke', no: ['Decke', 'Hexe'] }
  ], [
    { w: 'leuchten', no: ['lauschen', 'leichter', 'Leuchter'] },
    { w: 'Glühwurm', no: ['Glühbirne', 'Regenwurm', 'Mehlwurm'] },
    { w: 'dunkel', no: ['Dackel', 'Onkel', 'Dunst'] },
    { w: 'funkeln', no: ['fangen', 'Funken', 'Fenchel'] },
    { w: 'Abend', no: ['Atem', 'aber', 'Abendrot'] }
  ], [
    { w: 'Sommernacht', no: ['Sternennacht', 'Sommerzeit', 'Sommerfahrt'] },
    { w: 'Glühwürmchen', no: ['Würmchen', 'Glöckchen', 'Gänseblümchen'] },
    { w: 'Fledermaus', no: ['Feldmaus', 'Fledermäuse', 'Spitzmaus'] },
    { w: 'Mondschein', no: ['Mondstein', 'Sonnenschein', 'Mondsichel'] },
    { w: 'Sonnenwende', no: ['Sonnenblende', 'Sonnenwind', 'Sommerende'] }
  ]);
  add('wortsuche', 'wk_so03a', [
    { words: ['MOND', 'LICHT'], e: ['🌙', '🕯️'] },
    { words: ['NACHT', 'EULE'], e: ['🌃', '🦉'] },
    { words: ['STERN', 'IGEL'], e: ['⭐', '🦔'] },
    { words: ['FUCHS', 'REH'], e: ['🦊', '🦌'] },
    { words: ['HECKE', 'GRAS'], e: ['🌳', '🌱'] }
  ], [
    { words: ['EULE', 'MAUS', 'BAUM'], e: ['🦉', '🐭', '🌳'] },
    { words: ['KÄFER', 'LICHT', 'BUSCH'] },
    { words: ['FROSCH', 'TEICH', 'ENTE'], size: 6, e: ['🐸', '💧', '🦆'] },
    { words: ['GRILLE', 'NACHT', 'RUHE'], size: 6 }
  ], [
    { words: ['FUNKEN', 'MOND', 'SCHLAF'], size: 6 },
    { words: ['STERNE', 'WALD', 'EULE', 'REH'], size: 6 },
    { words: ['FALTER', 'MOTTE', 'IGEL'], size: 6 },
    { words: ['DUNKEL', 'LEISE', 'WARM'], size: 6 }
  ]);

  /* ----- Der Mondweiher: Verse und „Wer ist gemeint?“ ----- */
  add('vers', 'wk_so03b', [
    { lines: ['Der Mond ist rund,', 'der Mond ist hell.', 'Ein Fisch springt hoch', 'und taucht ganz _.'], ok: 'schnell', no: ['tief', 'still'] },
    { lines: ['Der Frosch sitzt still', 'am Weiherrand.', 'Er hat ein Blatt', 'als Hut zur _.'], ok: 'Hand', no: ['Seite', 'Nacht'] },
    { lines: ['Die Nacht ist da,', 'der Tag ist aus.', 'Die Ente schwimmt', 'zu sich nach _.'], ok: 'Haus', no: ['Nest', 'See'] },
    { lines: ['Im Wasser glänzt', 'ein kleiner Stern.', 'Der Frosch, der hat', 'ihn gar so _.'], ok: 'gern', no: ['lieb', 'oft'] },
    { lines: ['Die Ente schläft,', 'der Kopf ist weg.', 'Er steckt im Flügel', 'wie im _.'], ok: 'Versteck', no: ['Nest', 'Bett'] }
  ], [
    { lines: ['Die Grille zirpt,', 'der Kauz ruft laut,', 'der Weiher hat sich', 'ein Mondbett _.'], ok: 'gebaut', no: ['gemacht', 'gelegt'] },
    { lines: ['Im Schilf, da raschelt', 'leis der Wind.', 'Er singt ein Lied', 'für jedes _.'], ok: 'Kind', no: ['Tier', 'Haus'] },
    { lines: ['Der Mond schaut tief', 'ins Wasser hinein.', 'Da sieht er unten', 'den eigenen _.'], ok: 'Schein', no: ['Kopf', 'Glanz'] },
    { lines: ['Die Frösche singen', 'im Chor am Teich,', 'der eine laut,', 'der andre _.'], ok: 'weich', no: ['leise', 'still'] },
    { lines: ['Glühwürmchen fliegen', 'übers Wasser hin.', 'Sie tragen Lichter', 'mit frohem _.'], ok: 'Sinn', no: ['Herz', 'Mut'] }
  ], [
    { lines: ['Wenn die Sonne untergeht', 'und der Wind ganz leise weht,', 'ruht der Weiher still und glatt', 'wie ein großes, blankes _.'], ok: 'Blatt', no: ['Glas', 'Tuch'] },
    { lines: ['Die Ente hat ihr Nest gebaut', 'im Schilf, wo sie nach Sternen schaut.', 'Sie zählt sie leis von eins bis zehn', 'und hat dann keinen mehr _.'], ok: 'gesehn', no: ['gezählt', 'bemerkt'] },
    { lines: ['Der Frosch springt nach dem Mond hinein,', 'er möchte gern beim Monde sein.', 'Doch nur die Wellen gehen rund,', 'der Frosch sitzt wieder auf dem _.'], ok: 'Grund', no: ['Stein', 'Blatt'] },
    { lines: ['Am Abend, wenn es dunkel wird,', 'die Fledermaus durchs Dunkel schwirrt.', 'Sie fliegt im Zickzack, schnell und leicht,', 'bis sie den Weiher bald _.'], ok: 'erreicht', no: ['gefunden', 'berührt'] }
  ]);
  add('wer', 'wk_so03b', [
    { s: 'Der Frosch sitzt am Teich. *Er* quakt laut.', opts: [{ t: 'Frosch', e: '🐸' }, { t: 'Teich', e: '💧' }], ok: 0 },
    { s: 'Die Ente sieht den Mond. *Sie* schwimmt hin.', opts: [{ t: 'Ente', e: '🦆' }, { t: 'Mond', e: '🌙' }], ok: 0 },
    { s: 'Der Mond ist im Wasser. *Es* ist ganz still.', opts: [{ t: 'Mond', e: '🌙' }, { t: 'Wasser', e: '💧' }], ok: 1 },
    { s: 'Das Kind sieht eine Mücke. *Sie* summt.', opts: [{ t: 'Kind', e: '🧒' }, { t: 'Mücke', e: '🦟' }], ok: 1 },
    { s: 'Der Igel trifft die Maus. *Sie* rennt weg.', opts: [{ t: 'Igel', e: '🦔' }, { t: 'Maus', e: '🐭' }], ok: 1 }
  ], [
    { s: 'Marei zeigt auf einen Frosch. *Er* sitzt auf einem Stein.', opts: [{ t: 'Marei', e: '👧' }, { t: 'Frosch', e: '🐸' }], ok: 1 },
    { s: 'Die Mücke tanzt über dem Schilf. *Es* biegt sich im Wind.', opts: [{ t: 'Mücke', e: '🦟' }, { t: 'Schilf', e: '🌾' }], ok: 1 },
    { s: 'Die Ente ruft ihre Küken. *Sie* paddeln schnell zum Ufer.', opts: [{ t: 'Ente', e: '🦆' }, { t: 'Küken', e: '🐥' }], ok: 1 },
    { s: 'Der Mond scheint auf die Seerose. *Sie* hat ihre Blüte geschlossen.', opts: [{ t: 'Mond', e: '🌙' }, { t: 'Seerose', e: '🌸' }], ok: 1 },
    { s: 'Till hört eine Kröte. *Sie* singt tief und leise.', opts: [{ t: 'Till', e: '👦' }, { t: 'Kröte', e: '🐸' }], ok: 1 }
  ], [
    { s: 'Die Kinder sitzen am Ufer. Ein Frosch springt mit einem Satz ins Wasser. Nun sind *sie* ganz nass.', opts: [{ t: 'Kinder', e: '🧒' }, { t: 'Frosch', e: '🐸' }, { t: 'Weiher', e: '💧' }], ok: 0 },
    { s: 'Die Ente schläft im Schilf. Da schleicht der Fuchs leise heran. Doch *sie* hört ihn und fliegt davon.', opts: [{ t: 'Ente', e: '🦆' }, { t: 'Fuchs', e: '🦊' }, { t: 'Schilf', e: '🌾' }], ok: 0 },
    { s: 'Eine Fledermaus jagt über dem Weiher. Die Mücken tanzen im Mondlicht. Die Fledermaus fängt *sie* im Flug.', opts: [{ t: 'Fledermaus', e: '🦇' }, { t: 'Mücken', e: '🦟' }, { t: 'Mond', e: '🌙' }], ok: 1 },
    { s: 'Till hat eine Laterne mitgebracht. Marei hält sie hoch über das Wasser. Da sieht *sie* einen Fisch.', opts: [{ t: 'Till', e: '👦' }, { t: 'Marei', e: '👧' }, { t: 'Laterne', e: '🏮' }], ok: 1 },
    { s: 'Der Kauz ruft aus dem Baum. Die Maus erschrickt und huscht ins Gras. Dort ist *sie* sicher.', opts: [{ t: 'Kauz', e: '🦉' }, { t: 'Maus', e: '🐭' }, { t: 'Baum', e: '🌳' }], ok: 1 }
  ]);

  /* ----- Der Eulenbaum: Rätsel und kleine Bücher ----- */
  add('raetsel', 'wk_so03c', [
    { lines: ['Ich schlafe am Tag.', 'Ich rufe in der Nacht.', 'Ich habe große Augen.'], opts: [{ t: 'Eule', e: '🦉' }, { t: 'Hahn', e: '🐓' }, { t: 'Fisch', e: '🐟' }], ok: 0 },
    { lines: ['Ich habe Stacheln.', 'Ich suche Käfer.', 'Ich bin klein und rund.'], opts: [{ t: 'Hase', e: '🐇' }, { t: 'Kröte', e: '🐸' }, { t: 'Igel', e: '🦔' }], ok: 2 },
    { lines: ['Ich bin rot.', 'Mein Schwanz ist buschig.', 'Ich schleiche durch die Nacht.'], opts: [{ t: 'Fuchs', e: '🦊' }, { t: 'Maus', e: '🐭' }, { t: 'Ente', e: '🦆' }], ok: 0 },
    { lines: ['Ich bin hell und rund.', 'Ich stehe am Himmel.', 'Ich scheine in der Nacht.'], opts: [{ t: 'Sonne', e: '☀️' }, { t: 'Mond', e: '🌙' }, { t: 'Ball', e: '⚽' }], ok: 1 },
    { lines: ['Ich bin ganz klein.', 'Mein Bauch leuchtet.', 'Ich fliege an der Hecke.'], opts: [{ t: 'Glühwürmchen', e: '✨' }, { t: 'Stern', e: '⭐' }, { t: 'Laterne', e: '🏮' }], ok: 0 }
  ], [
    { lines: ['Ich fliege ohne Federn.', 'Am Tag hänge ich kopfüber.', 'In der Nacht fange ich Mücken.'], opts: [{ t: 'Eule', e: '🦉' }, { t: 'Fledermaus', e: '🦇' }, { t: 'Schmetterling', e: '🦋' }], ok: 1 },
    { lines: ['Ich bin aus Glas und Metall.', 'In mir brennt eine Kerze.', 'Ich leuchte dir den Weg.'], opts: [{ t: 'Mond', e: '🌙' }, { t: 'Laterne', e: '🏮' }, { t: 'Krug', e: '🏺' }], ok: 1 },
    { lines: ['Ich wohne unter der Erde.', 'In der Nacht komme ich heraus.', 'Mein Kopf ist schwarz und weiß gestreift.'], opts: [{ t: 'Dachs', e: '🦡' }, { t: 'Kuh', e: '🐄' }, { t: 'Maus', e: '🐭' }], ok: 0 },
    { lines: ['Ich sitze im Gras und singe.', 'Mein Lied klingt wie zirp, zirp.', 'Meine Hinterbeine sind lang.'], opts: [{ t: 'Frosch', e: '🐸' }, { t: 'Vogel', e: '🐦' }, { t: 'Grille', e: '🦗' }], ok: 2 },
    { lines: ['Ich bin ein Haus aus Stoff.', 'Man kann in mir schlafen.', 'Am Morgen packt man mich ein.'], opts: [{ t: 'Zelt', e: '⛺' }, { t: 'Bett', e: '🛏️' }, { t: 'Hütte', e: '🏠' }], ok: 0 }
  ], [
    { lines: ['Ich bin ein Vogel, doch man hört mich kaum fliegen.', 'Meine Federn sind weich wie Samt.', 'Ich kann den Kopf fast ganz herumdrehen.', 'Am liebsten fange ich Mäuse.'], opts: [{ t: 'Amsel', e: '🐦' }, { t: 'Eule', e: '🦉' }, { t: 'Ente', e: '🦆' }], ok: 1 },
    { lines: ['Ich habe einen spitzen Rüssel.', 'Ich trinke gern ein bisschen Blut.', 'Wenn ich an deinem Ohr summe, kannst du nicht schlafen.'], opts: [{ t: 'Biene', e: '🐝' }, { t: 'Mücke', e: '🦟' }, { t: 'Marienkäfer', e: '🐞' }], ok: 1 },
    { lines: ['Am Tag sehe ich aus wie ein kleiner, brauner Käfer.', 'Doch in der Nacht leuchtet mein Bauch.', 'Im Juni suche ich mit meinem Licht einen Freund.'], opts: [{ t: 'Marienkäfer', e: '🐞' }, { t: 'Glühwürmchen', e: '✨' }, { t: 'Biene', e: '🐝' }], ok: 1 },
    { lines: ['Ich laufe auf schmalen Hufen leise durch den Wald.', 'Mein Fell ist braun, und als Kind hatte ich weiße Flecken.', 'Im Morgengrauen fresse ich Gras am Waldrand.'], opts: [{ t: 'Reh', e: '🦌' }, { t: 'Fuchs', e: '🦊' }, { t: 'Hase', e: '🐇' }], ok: 0 },
    { lines: ['Ich schwebe am Himmel und habe keine Flügel.', 'Manchmal bin ich rund, manchmal schmal wie eine Sichel.', 'Die Sonne leiht mir ihr Licht.'], opts: [{ t: 'Mond', e: '🌙' }, { t: 'Stern', e: '⭐' }, { t: 'Wolke', e: '☁️' }], ok: 0 }
  ]);
  add('minibuch', 'wk_so03c', [
    { title: 'Die Eule', e: '🦉', pages: ['Es ist Nacht.', 'Die Eule ist wach.', 'Sie sitzt auf dem Ast.', 'Sie ruft laut: Huhu!'],
      q: { q: 'Wo sitzt die Eule?', opts: ['auf dem Ast', 'im Gras'], ok: 0 } },
    { title: 'Der Igel', e: '🦔', pages: ['Der Igel ist klein.', 'Er hat Hunger.', 'Er findet einen Wurm.', 'Nun ist er satt.'],
      q: { q: 'Was findet der Igel?', opts: ['einen Apfel', 'einen Wurm'], ok: 1 } },
    { title: 'Der Fuchs', e: '🦊', pages: ['Der Fuchs ist rot.', 'Er geht ganz leise.', 'Er hört eine Maus.', 'Die Maus rennt weg.'],
      q: { q: 'Was hört der Fuchs?', opts: ['eine Maus', 'eine Ente'], ok: 0 } },
    { title: 'Die Laterne', e: '🏮', pages: ['Till hat eine Laterne.', 'Sie ist hell.', 'Er geht zum Baum.', 'Da sitzt die Eule.'],
      q: { q: 'Wer hat eine Laterne?', opts: ['Marei', 'Till'], ok: 1 } }
  ], [
    { title: 'Die Eulenkinder', e: '🦉', pages: ['In der Baumhöhle wohnen drei kleine Eulen.', 'Ihre Federn sind noch grau und flauschig.', 'Die Mutter bringt ihnen eine Maus.', 'Alle drei rufen laut nach Futter.'],
      q: { q: 'Wie viele kleine Eulen wohnen im Baum?', opts: ['zwei', 'drei', 'vier'], ok: 1 } },
    { title: 'Der Igel und die Schnecke', e: '🦔', pages: ['Der Igel geht in der Nacht spazieren.', 'Unter einem Blatt sitzt eine Schnecke.', 'Der Igel schnuppert an ihrem Haus.', 'Dann sucht er lieber Käfer.'],
      q: { q: 'Wo sitzt die Schnecke?', opts: ['unter einem Blatt', 'auf dem Baum', 'im Weiher'], ok: 0 } },
    { title: 'Die Fledermaus', e: '🦇', pages: ['Am Tag schläft die Fledermaus kopfüber.', 'Sie hängt in einer Höhle im Baum.', 'Wenn es dunkel wird, fliegt sie los.', 'Sie fängt viele Mücken im Flug.'],
      q: { q: 'Wann fliegt die Fledermaus los?', opts: ['am Morgen', 'am Mittag', 'wenn es dunkel wird'], ok: 2 } },
    { title: 'Der Fuchs und der Mond', e: '🦊', pages: ['Der Fuchs sitzt am Waldrand.', 'Er schaut lange zum Mond hinauf.', 'Der Mond ist rund und gelb wie ein Käse.', 'Da bekommt der Fuchs Hunger.'],
      q: { q: 'Wie sieht der Mond für den Fuchs aus?', opts: ['wie ein Käse', 'wie ein Apfel', 'wie eine Blume'], ok: 0 } }
  ], [
    { title: 'Die Eule sieht alles', e: '🦉',
      pages: ['Die Eule hat sehr große Augen. Damit sieht sie auch im Dunkeln gut.', 'Ihre Ohren sind noch feiner. Sie hört sogar eine Maus, die unter dem Laub raschelt.', 'Wenn sie fliegt, hört man keinen Laut. Ihre Federn sind am Rand ganz weich.'],
      q: { q: 'Warum hört man die Eule beim Fliegen nicht?', opts: ['Sie fliegt sehr langsam.', 'Ihre Federn sind am Rand ganz weich.', 'Sie fliegt nur am Tag.'], ok: 1 } },
    { title: 'Der Dachs', e: '🦡',
      pages: ['Unter dem Eulenbaum hat der Dachs seinen Bau. Er hat viele Gänge und Kammern.', 'Der Dachs ist sehr ordentlich. Er trägt altes Gras hinaus und frisches Moos hinein.', 'Dann geht er auf die Wiese und gräbt nach Würmern und Wurzeln.'],
      q: { q: 'Was trägt der Dachs in seinen Bau hinein?', opts: ['frisches Moos', 'altes Gras', 'kleine Steine'], ok: 0 } },
    { title: 'Die kürzeste Nacht', e: '🌙',
      pages: ['Im Juni ist der längste Tag des Jahres. Die Nacht danach ist die kürzeste.', 'Die Sonne geht spät unter und früh wieder auf. Es wird kaum richtig dunkel.', 'Die Eule hat in dieser Nacht nur wenig Zeit zum Jagen. Bald singt schon die Amsel.', 'Von nun an werden die Tage langsam wieder kürzer.'],
      q: { q: 'Welche Nacht ist im Juni?', opts: ['die längste Nacht', 'die kürzeste Nacht', 'die kälteste Nacht'], ok: 1 } },
    { title: 'Das Reh am Waldrand', e: '🦌',
      pages: ['Ganz früh am Morgen tritt ein Reh aus dem Wald. Es hebt den Kopf und lauscht.', 'Neben ihm springt ein kleines Kitz mit weißen Flecken.', 'Die beiden fressen Gras und Blätter, bis die Sonne aufgeht.', 'Dann verschwinden sie still zwischen den Bäumen.'],
      q: { q: 'Wer springt neben dem Reh?', opts: ['ein Hase', 'ein Kitz', 'ein Fuchs'], ok: 1 } }
  ]);

  /* ----- Das Nachtlager: Satztreppe und Wortfamilie ----- */
  add('treppe', 'wk_so03d', [
    { steps: ['Das Zelt.', 'Das Zelt ist weiß.', 'Das weiße Zelt ist klein.'], check: { s: 'Das Zelt ist rot.', r: false } },
    { steps: ['Die Nacht.', 'Die Nacht ist warm.', 'Die warme Nacht ist still.'], check: { s: 'Die Nacht ist warm.', r: true } },
    { steps: ['Der Mond.', 'Der Mond ist hell.', 'Der helle Mond ist rund.'], check: { s: 'Der Mond ist eckig.', r: false } },
    { steps: ['Die Decke.', 'Die Decke ist weich.', 'Die weiche Decke ist blau.'], check: { s: 'Die Decke ist blau.', r: true } },
    { steps: ['Das Reh.', 'Das Reh ist scheu.', 'Das scheue Reh schaut her.'], check: { s: 'Das Reh ist frech.', r: false } }
  ], [
    { steps: ['Die Laterne.', 'Die Laterne brennt.', 'Die Laterne brennt vor dem Zelt.', 'Die kleine Laterne brennt vor dem Zelt.'], check: { s: 'Die Laterne steht im Zelt.', r: false } },
    { steps: ['Die Kinder.', 'Die Kinder liegen im Zelt.', 'Die Kinder liegen müde im Zelt.', 'Die Kinder liegen müde im Zelt und flüstern.'], check: { s: 'Die Kinder flüstern.', r: true } },
    { steps: ['Die Sterne.', 'Die Sterne funkeln.', 'Die Sterne funkeln am Himmel.', 'Viele Sterne funkeln am dunklen Himmel.'], check: { s: 'Die Sterne funkeln am Mittag.', r: false } },
    { steps: ['Der Schlafsack.', 'Der Schlafsack ist warm.', 'Der Schlafsack ist warm und weich.', 'Mein alter Schlafsack ist warm und weich.'], check: { s: 'Mein Schlafsack ist ganz neu.', r: false } }
  ], [
    { steps: ['Das Reh.', 'Das Reh steht am Waldrand.', 'Das Reh steht still am Waldrand.', 'Das Reh steht still am Waldrand und lauscht.', 'Das junge Reh steht still am Waldrand und lauscht in die Nacht.'], check: { s: 'Das Reh rennt laut über die Wiese.', r: false } },
    { steps: ['Die Grillen.', 'Die Grillen zirpen.', 'Die Grillen zirpen im hohen Gras.', 'Die Grillen zirpen im hohen Gras ihr Nachtlied.', 'Hunderte Grillen zirpen im hohen Gras ihr Nachtlied.'], check: { s: 'Im Gras zirpen viele Grillen.', r: true } },
    { steps: ['Der Wind.', 'Der Wind bewegt das Zelt.', 'Der warme Wind bewegt das Zelt.', 'Der warme Wind bewegt sacht das Zelt.', 'Der warme Nachtwind bewegt sacht das Zelt am Waldrand.'], check: { s: 'Ein kalter Sturm reißt das Zelt um.', r: false } },
    { steps: ['Der Himmel.', 'Der Himmel wird hell.', 'Am Morgen wird der Himmel hell.', 'Am Morgen wird der Himmel hell und rosa.', 'Schon früh am Morgen wird der Himmel über dem Zelt hell und rosa.'], check: { s: 'Der Himmel wird am Morgen rosa.', r: true } }
  ]);
  add('wortfamilie', 'wk_so03d', [
    { stamm: 'nacht', words: ['Nacht', 'Nächte', 'Nachtlager', 'Nadel'], ok: [0, 1, 2], e: '🌙' },
    { stamm: 'stern', words: ['Stern', 'Sterne', 'Sternbild', 'Stirn'], ok: [0, 1, 2], e: '⭐' },
    { stamm: 'licht', words: ['Licht', 'Lichter', 'Kerzenlicht', 'Lied'], ok: [0, 1, 2], e: '🕯️' },
    { stamm: 'zelt', words: ['Zelt', 'Zelte', 'zelten', 'Zettel'], ok: [0, 1, 2], e: '⛺' },
    { stamm: 'mond', words: ['Mond', 'Monde', 'Mondlicht', 'Mund'], ok: [0, 1, 2] }
  ], [
    { stamm: 'schlaf', words: ['schlafen', 'Schlafsack', 'müde', 'Schläfer', 'Schlaf'], ok: [0, 1, 3, 4] },
    { stamm: 'leucht', words: ['leuchten', 'Leuchtturm', 'Leuchtkäfer', 'Leiter'], ok: [0, 1, 2], e: '✨' },
    { stamm: 'dunkel', words: ['dunkel', 'Dunkelheit', 'verdunkeln', 'Dunst'], ok: [0, 1, 2] },
    { stamm: 'träum', words: ['träumen', 'Traum', 'Träume', 'Trauben'], ok: [0, 1, 2] }
  ], [
    { stamm: 'wach', words: ['wach', 'aufwachen', 'Wächter', 'Nachtwache', 'Wachs'], ok: [0, 1, 2, 3],
      tip: 'Wer wach ist, schläft nicht. Welches Wort hat nichts mit dem Wachsein zu tun?' },
    { stamm: 'nacht', words: ['Nacht', 'nächtlich', 'Mitternacht', 'übernachten', 'nachher'], ok: [0, 1, 2, 3] },
    { stamm: 'stern', words: ['Sternschnuppe', 'Sternenhimmel', 'sternklar', 'gestern', 'Abendstern'], ok: [0, 1, 2, 4],
      tip: 'Frag bei jedem Wort: Hat es mit den Sternen am Himmel zu tun?' },
    { stamm: 'brenn', words: ['brennen', 'Brennholz', 'verbrennen', 'Brunnen', 'Brennnessel'], ok: [0, 1, 2, 4] }
  ]);

  C.story.push(
    { id: 'wk_so03k1', sheet: 'wk_so03', title: 'Die kürzeste Nacht', need: 0,
      text: 'Heute ist die kürzeste Nacht des Jahres, und die Kinder dürfen lange aufbleiben. Als die Sonne endlich hinter dem Wald versinkt, gehen {name}, Marei und Till mit der Laterne zur Hecke. Erst ist alles dunkel und still. Dann blinkt ein kleines Licht auf, dann noch eins und noch eins. „Glühwürmchen!“, flüstert Till. Die Lichter schweben über das Gras wie Funken, die nicht brennen. Marei hält den Atem an, damit keines davonfliegt.' },
    { id: 'wk_so03k2', sheet: 'wk_so03', title: 'Licht für einen Augenblick', need: 4,
      text: 'Ein Glühwürmchen setzt sich auf Mareis Hand. Sein Licht ist grün und warm. „Darf es mit ins Sommerglas?“, fragt Till. Marei schüttelt den Kopf. „Es gehört in die Nacht.“ Behutsam lässt sie es fliegen. Am Eulenbaum ruft der Kauz, und unter dem Ast liegt eine weiche, gestreifte Feder. {name} hebt sie auf und kitzelt damit Tills Nase. Am Nachtlager schlafen die Kinder unter den Sternen ein, und am Morgen wandert die Feder ins Sommerglas.' }
  );
})(window.L = window.L || {});

/* ---- wk_so04.js ---- */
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

/* ---- wk_so05.js ---- */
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
      outdoor: ['Such Stöckchen und binde sie mit langen Grashalmen zu einem kleinen Floß.', 'Lass mit einem Erwachsenen ein Blatt oder ein Stöckchen auf einem Bach schwimmen. Wohin treibt es?', 'Prüf in einer Wasserschale, was schwimmt: ein Stein, ein Blatt, ein Zapfen, eine Feder.', 'Geh mit einem Erwachsenen ein Stück am Ufer entlang und hör dem Wasser zu.'],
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
      outdoor: ['Halte die Hand in fließendes Wasser. Spürst du, wie es drückt?', 'Such etwas, das sich im Wind oder im Wasser dreht.', 'Hör mit einem Erwachsenen einem Bach oder einem Brunnen zu. Wie klingt das Wasser?', 'Dreh dich wie ein Wasserrad langsam im Kreis, die Arme weit ausgebreitet.'],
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

/* ---- wk_so06.js ---- */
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

/* ---- wk_so07.js ---- */
/* Lieschen – Sommer, Woche 7 (13.–19. Juli): Gewitter und Regenbogen.
 * Roter Faden: Marei, Till, {name} beim Bauern im Unterstand; ein Schneckenhaus fürs Sommerglas.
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

  C.sheets.push({ id: 'wk_so07', name: 'Gewitter und Regenbogen', book: 'Sommer', season: 'sommer', week: 7, color: '#6a7a8a' });
  C.wochen.wk_so07 = {
    thema: 'Gewitter und Regenbogen',
    gruss: 'Es ist schwül, und über dem Wald türmen sich dunkle Wolken. Bald grollt der Donner! Danach duftet alles frisch, und vielleicht leuchtet ein Regenbogen.',
    vorschau: 'Bald kommt ein Sommergewitter. Danach leuchtet vielleicht ein Regenbogen.',
    spruch: ['Es blitzt und donnert, Regen rauscht,', 'die Ente in der Pfütze lauscht.', 'Dann bricht die Sonne durch das Grau:', 'Ein Bogen, rot und gelb und blau.'],
    fund: { e: '🐌', t: 'Schneckenhaus' },
    szene: 'Sommertag mit Gewitterwolken: vorn ein hölzerner Unterstand mit Bauer, Kind, Schaf und Hund, eine Pfütze mit Enten, Gans und Frosch, unter einer grauen Regenwolke ein Baum, eine Kuh, eine Schnecke und ein Haus mit rotem Dach, hinten ein Regenbogen über der Wiese mit zwei Kindern.'
  };

  C.places.push(
    { id: 'wk_so07a', sheet: 'wk_so07', name: 'Der Unterstand', acc: 'den Unterstand', to: 'zum Unterstand', dat: 'dem Unterstand',
      unlock: 0, color: '#8a6a4a', mix: { dialog: 3, praep: 3 },
      intro: 'Schnell, es fängt an zu regnen! Unter dem Holzdach ist es trocken. Der Bauer, ein Kind, ein Schaf und der Hund drängen sich zusammen und hören dem Regen zu. Wer sagt was? Und wo ist wer: unter, neben oder hinter?',
      outdoor: ['Stell dich bei Regen unter ein Dach und hör, wie die Tropfen klingen.', 'Zähl bei einem Gewitter drinnen nach einem Blitz langsam, bis der Donner kommt. Je weiter du kommst, desto weiter weg ist es.', 'Such draußen einen Platz, an dem es auch bei Regen trocken bleibt.', 'Riech nach einem Regen an der Erde. Wie duftet sie?'],
      hands: ['Bau aus einem Tuch und zwei Stühlen einen Unterstand für deine Spieltiere.', 'Lass Wassertropfen von einem Löffel auf verschiedene Dinge fallen: Topf, Teller, Papier. Wie klingen sie?', 'Mal mit Wachsmalkreide schräge Regenstriche auf ein Blatt.'],
      bild: 'Ein hölzerner Unterstand, darunter ein Bauer mit Hut und ein Kind, davor ein Schaf und ein Hund.' },
    { id: 'wk_so07b', sheet: 'wk_so07', name: 'Die Entenpfütze', acc: 'die Entenpfütze', to: 'zur Entenpfütze', dat: 'der Entenpfütze',
      unlock: 1, color: '#5a8aa0', mix: { ieei: 4, reim: 3 },
      intro: 'Nach dem Regen ist auf dem Hof eine riesige Pfütze entstanden. Die Enten planschen, die Gans schnattert, und am Rand hockt ein Frosch. Hier hörst du genau hin: ie oder ei? Und welches Wort reimt sich nicht?',
      introSay: 'Nach dem Regen ist auf dem Hof eine riesige Pfütze entstanden. Die Enten planschen, die Gans schnattert, und am Rand hockt ein Frosch. Hier hörst du genau hin: i e oder e i? Und welches Wort reimt sich nicht?',
      outdoor: ['Spring mit Gummistiefeln in eine Pfütze. Wie hoch spritzt es?', 'Schau in eine Pfütze. Siehst du den Himmel und die Wolken darin?', 'Leg ein kleines Stöckchen in eine Pfütze und blas es über das Wasser.', 'Schau nach, ob eine Pfütze am nächsten Tag kleiner geworden ist.'],
      hands: ['Falte ein Papierschiffchen und lass es in einer Pfütze oder einer Schüssel schwimmen.', 'Mal mit Wasserfarbe eine Pfütze und tupf mit einem Strohhalm Tropfen hinein.', 'Knete eine Ente mit einem gelben Schnabel.'],
      bild: 'Eine große Pfütze auf dem Hof, zwei Enten und eine Gans darin, ein Frosch am Rand, ein Kind schaut zu.' },
    { id: 'wk_so07c', sheet: 'wk_so07', name: 'Die Gewitterwolke', acc: 'die Gewitterwolke', to: 'zur Gewitterwolke', dat: 'der Gewitterwolke',
      unlock: 3, color: '#5e6470', mix: { puzzle: 3, wortsuche: 3 },
      intro: 'Eine dicke, graue Wolke zieht über den Baum. Die Kuh legt sich ins Gras, die Schnecke kommt hervor, und schon fallen die ersten Tropfen. Im Wolkengewirr sind Wörter durcheinandergeraten: Bring sie in die richtige Reihe und such sie im Gitter.',
      outdoor: ['Schau in den Himmel: Welche Formen haben die Wolken heute?', 'Beobachte, was die Tiere tun, bevor ein Regen kommt.', 'Fang in einer Schüssel Regenwasser auf und gieß damit eine Pflanze.', 'Lauf nach dem Regen barfuß über nasses Gras.'],
      hands: ['Zupf aus Watte eine Wolke und mal sie mit grauer Wasserfarbe an.', 'Mal einen Himmel voller Wolken, helle und dunkle.', 'Setz mit einem Erwachsenen eine Wolke aus Rasierschaum auf ein Glas Wasser und tropf blaue Farbe darauf. Bald regnet es im Glas.'],
      bild: 'Eine dicke graue Regenwolke über einem großen Baum, darunter eine Kuh, eine Schnecke und ein Haus mit rotem Dach.' },
    { id: 'wk_so07d', sheet: 'wk_so07', name: 'Der Regenbogen', acc: 'den Regenbogen', to: 'zum Regenbogen', dat: 'dem Regenbogen',
      unlock: 5, color: '#8f7aa8', mix: { malen: 3, anlaut: 3 },
      intro: 'Die Sonne bricht durch die Wolken, und über der Wiese leuchtet ein Regenbogen: Rot, Orange, Gelb, Grün, Blau und Lila. Zwei Kinder stehen staunend davor. Nimm die Farben und mal! Und hör genau hin: Fängt das Wort mit B oder mit P an?',
      outdoor: ['Stell dich nach einem Regen mit dem Rücken zur Sonne. Siehst du irgendwo einen Regenbogen?', 'Sprüh an einem sonnigen Tag mit dem Gartenschlauch feinen Nebel in die Luft und schau, ob es bunt wird.', 'Sammle draußen Dinge in den Farben des Regenbogens.', 'Sag laut: Bogen, Blume, Pfütze. Spürst du bei P einen kleinen Windstoß an der Hand?'],
      hands: ['Mal mit Wasserfarben nass in nass einen Regenbogen: Farbe für Farbe, Bogen für Bogen.', 'Leg aus bunten Wollfäden einen Regenbogen auf den Tisch.', 'Stell ein Glas Wasser in die Sonne und such die bunten Flecken an der Wand.'],
      bild: 'Ein Regenbogen über einer Blumenwiese, davor zwei Kinder, die staunend hinaufschauen.' }
  );

  /* ----- Der Unterstand: Gespräche und Lagewörter ----- */
  add('dialog', 'wk_so07a', [
    { figs: [{ t: 'Bauer', e: '👨‍🌾' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Schnell, komm hier unter!', f: 0 }, { s: 'Ich bin schon ganz nass!', f: 1 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Hund', e: '🐕' }], lines: [{ s: 'Hab keine Angst, Hund.', f: 0 }, { s: 'Wuff, wuff!', f: 1 }] },
    { figs: [{ t: 'Schaf', e: '🐑' }, { t: 'Bauer', e: '👨‍🌾' }], lines: [{ s: 'Mäh! Es regnet!', f: 0 }, { s: 'Komm, hier ist es trocken.', f: 1 }] },
    { figs: [{ t: 'Mutter', e: '👩' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Wo ist dein Hut?', f: 0 }, { s: 'Der Wind hat ihn weggeweht!', f: 1 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Bauer', e: '👨‍🌾' }], lines: [{ s: 'War das ein Blitz?', f: 0 }, { s: 'Ja. Gleich donnert es.', f: 1 }] }
  ], [
    { figs: [{ t: 'Till', e: '👦' }, { t: 'Bauer', e: '👨‍🌾' }], lines: [{ s: 'Warum blitzt es eigentlich?', f: 0 }, { s: 'Die Wolken laden sich auf, bis es funkt.', f: 1 }, { s: 'Wie ein Funke vom Feuer, nur riesig?', f: 0 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Oma', e: '👵' }], lines: [{ s: 'Oma, der Donner ist so laut!', f: 0 }, { s: 'Komm auf meinen Schoß. Hier bist du sicher.', f: 1 }, { s: 'Erzählst du mir eine Geschichte?', f: 0 }] },
    { figs: [{ t: 'Bauer', e: '👨‍🌾' }, { t: 'Bäuerin', e: '👩‍🌾' }], lines: [{ s: 'Ist das Heu schon in der Scheune?', f: 1 }, { s: 'Ja, wir waren gerade noch schnell genug.', f: 0 }, { s: 'Dann kann es ruhig regnen.', f: 1 }] },
    { figs: [{ t: 'Ente', e: '🦆' }, { t: 'Huhn', e: '🐔' }], lines: [{ s: 'Juhu, Regen! Wie schön nass!', f: 0 }, { s: 'Schön? Ich will schnell in den Stall!', f: 1 }, { s: 'Dann bleib ich eben allein in der Pfütze.', f: 0 }] }
  ], [
    { figs: [{ t: 'Marei', e: '👧' }, { t: 'Bauer', e: '👨‍🌾' }], lines: [{ s: 'Wie weit ist das Gewitter noch weg?', f: 0 }, { s: 'Zähl nach dem Blitz die Sekunden bis zum Donner.', f: 1 }, { s: 'Eins, zwei, drei, vier, fünf, sechs!', f: 0 }, { s: 'Dann ist es schon ein gutes Stück entfernt.', f: 1 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Schaf', e: '🐑' }, { t: 'Hund', e: '🐕' }], lines: [{ s: 'Mein dickes Fell wird schwer, wenn es nass ist.', f: 1 }, { s: 'Ich schüttle mich einfach, dann spritzt es nach allen Seiten.', f: 2 }, { s: 'Nicht hier bei mir! Ich will trocken bleiben.', f: 0 }] },
    { figs: [{ t: 'Bauer', e: '👨‍🌾' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Bei Gewitter stellt man sich nie unter einen einzelnen Baum.', f: 0 }, { s: 'Warum denn nicht? Da ist es doch trocken.', f: 1 }, { s: 'Der Blitz schlägt gern in hohe Bäume ein.', f: 0 }, { s: 'Dann bleiben wir lieber hier unter dem Dach.', f: 1 }] },
    { figs: [{ t: 'Schnecke', e: '🐌' }, { t: 'Regenwurm', e: '🐛' }], lines: [{ s: 'Endlich Regen! Jetzt kann ich mit meinem Haus über den Weg kriechen.', f: 0 }, { s: 'Mir wird es unten in der nassen Erde zu eng.', f: 1 }, { s: 'Pass nur auf die Amsel auf!', f: 0 }, { s: 'Danke. Ich grabe mich bald wieder ein.', f: 1 }] }
  ]);
  add('praep', 'wk_so07a', [
    { s: 'Das Schaf steht unter dem Dach.', obj: { e: '🐑', t: 'Schaf' }, ref: { e: '🏠', t: 'Dach' }, ok: 'unter', opts: ['auf', 'unter', 'neben'] },
    { s: 'Der Hund liegt neben dem Kind.', obj: { e: '🐕', t: 'Hund' }, ref: { e: '🧒', t: 'Kind' }, ok: 'neben', opts: ['neben', 'auf', 'in'] },
    { s: 'Die Wolke ist über dem Haus.', obj: { e: '☁️', t: 'Wolke' }, ref: { e: '🏠', t: 'Haus' }, ok: 'über', opts: ['unter', 'über', 'in'] },
    { s: 'Der Frosch sitzt in der Pfütze.', obj: { e: '🐸', t: 'Frosch' }, ref: { e: '💧', t: 'Pfütze' }, ok: 'in', opts: ['in', 'auf', 'hinter'] },
    { s: 'Die Katze ist hinter dem Haus.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🏠', t: 'Haus' }, ok: 'hinter', opts: ['vor', 'hinter', 'auf'] }
  ], [
    { s: 'Der Bauer stellt den Korb vor die Tür.', obj: { e: '🧺', t: 'Korb' }, ref: { e: '🚪', t: 'Tür' }, ok: 'vor', opts: ['vor', 'auf', 'unter'] },
    { s: 'Die Schnecke sitzt oben auf dem Pilz.', obj: { e: '🐌', t: 'Schnecke' }, ref: { e: '🍄', t: 'Pilz' }, ok: 'auf', opts: ['unter', 'auf', 'neben'] },
    { s: 'Der Regenbogen steht über dem Baum.', obj: { e: '🌈', t: 'Regenbogen' }, ref: { e: '🌳', t: 'Baum' }, ok: 'über', opts: ['über', 'hinter', 'in'] },
    { s: 'Das Küken sitzt zwischen zwei Hühnern.', obj: { e: '🐥', t: 'Küken' }, ref: { e: '🐔', t: 'Hühner' }, ok: 'zwischen', opts: ['zwischen', 'auf', 'vor'] },
    { s: 'Die Ente schwimmt hinter dem Schwan.', obj: { e: '🦆', t: 'Ente' }, ref: { e: '🦢', t: 'Schwan' }, ok: 'hinter', opts: ['vor', 'über', 'hinter'] }
  ], [
    { s: 'Der Hund will nicht nass werden. Er kriecht unter die Bank im Unterstand.', obj: { e: '🐕', t: 'Hund' }, ref: { e: '🪑', t: 'Bank' }, ok: 'unter', opts: ['unter', 'auf', 'neben'] },
    { s: 'Der Regenschirm hängt nicht am Haken. Er lehnt neben der Tür.', obj: { e: '☂️', t: 'Schirm' }, ref: { e: '🚪', t: 'Tür' }, ok: 'neben', opts: ['über', 'neben', 'in'] },
    { s: 'Nach dem Regen sitzt die Amsel nicht mehr im Baum, sondern auf dem Dach.', obj: { e: '🐦', t: 'Amsel' }, ref: { e: '🏠', t: 'Dach' }, ok: 'auf', opts: ['in', 'auf', 'unter'] },
    { s: 'Eine dicke Wolke schiebt sich vor die Sonne. Gleich wird es dunkel.', obj: { e: '☁️', t: 'Wolke' }, ref: { e: '☀️', t: 'Sonne' }, ok: 'vor', opts: ['vor', 'hinter', 'neben'] },
    { s: 'Der Frosch ist aus der Pfütze gesprungen. Jetzt sitzt er auf einem großen Blatt.', obj: { e: '🐸', t: 'Frosch' }, ref: { e: '🍃', t: 'Blatt' }, ok: 'auf', opts: ['in', 'unter', 'auf'] }
  ]);

  /* ----- Die Entenpfütze: ie oder ei, und Reime ----- */
  add('ieei', 'wk_so07b', [
    { w: 'Knie' }, { w: 'tief' }, { w: 'Lied' }, { w: 'Wiese' },
    { w: 'Teich' }, { w: 'Eimer' }, { w: 'Seil' }, { w: 'klein' }
  ], [
    { w: 'spielen' }, { w: 'Ziegel' }, { w: 'Fliege' }, { w: 'biegen' },
    { w: 'Weide' }, { w: 'gleiten' }, { w: 'Eiche' }, { w: 'Streifen' }
  ], [
    { w: 'Gieß|kan|ne' }, { w: 'Gum|mi|stie|fel' }, { w: 'Flie|gen|pilz' }, { w: 'Wie|sen|weg' },
    { w: 'Rei|her' }, { w: 'Ei|chel|hä|her' }, { w: 'Wei|zen|feld' }, { w: 'Mei|sen|nest' }
  ]);
  add('reim', 'wk_so07b', [
    { words: ['Wolke', 'Blitz', 'Witz', 'Sitz'], odd: 0, rime: 'itz' },
    { words: ['nass', 'Huhn', 'Fass', 'blass'], odd: 1, rime: 'ass' },
    { words: ['Regen', 'Segen', 'Donner', 'legen'], odd: 2, rime: 'egen' },
    { words: ['Pfütze', 'Mütze', 'Stütze', 'Ente'], odd: 3, rime: 'ütze' },
    { words: ['Wind', 'Kind', 'Hund', 'Rind'], odd: 2, rime: 'ind' }
  ], [
    { words: ['Schauer', 'Mauer', 'Bauer', 'Regen'], odd: 3, rime: 'auer' },
    { words: ['Gewitter', 'Tropfen', 'klopfen', 'Hopfen'], odd: 0, rime: 'opfen' },
    { words: ['schnattern', 'flattern', 'quaken', 'rattern'], odd: 2, rime: 'attern' },
    { words: ['Frosch', 'Tanz', 'Glanz', 'Schwanz'], odd: 0, rime: 'anz' },
    { words: ['grau', 'grün', 'blau', 'genau'], odd: 1, rime: 'au' }
  ], [
    { words: ['Donnerschlag', 'Sommertag', 'Regentag', 'Wetterhahn'], odd: 3, rime: 'ag' },
    { words: ['Ententeich', 'Gänseteich', 'Regenbogen', 'Froschlaich'], odd: 2, rime: 'eich' },
    { words: ['Wolkenbruch', 'Taschentuch', 'Regenguss', 'Kopftuch'], odd: 2, rime: 'uch' },
    { words: ['Regentropfen', 'Wasserwelle', 'Libelle', 'Stelle'], odd: 0, rime: 'elle' },
    { words: ['Sonnenstrahl', 'Wasserfall', 'tausendmal', 'Wiesental'], odd: 1, rime: 'al' }
  ]);

  /* ----- Die Gewitterwolke: Satzpuzzle und Wortsuche ----- */
  add('puzzle', 'wk_so07c', [
    { s: 'Die Wolke ist grau.', chunks: ['Die Wolke', 'ist', 'grau.'] },
    { s: 'Es regnet sehr.', chunks: ['Es', 'regnet', 'sehr.'] },
    { s: 'Die Kuh liegt im Gras.', chunks: ['Die Kuh', 'liegt', 'im Gras.'] },
    { s: 'Laut grollt der Donner.', chunks: ['Laut', 'grollt', 'der Donner.'] },
    { s: 'Die Schnecke kommt heraus.', chunks: ['Die Schnecke', 'kommt', 'heraus.'] }
  ], [
    { s: 'Dicke Tropfen fallen auf das Dach.', chunks: ['Dicke Tropfen', 'fallen', 'auf das', 'Dach.'] },
    { s: 'Die Kuh legt sich unter den Baum.', chunks: ['Die Kuh', 'legt sich', 'unter den', 'Baum.'] },
    { s: 'Am Himmel zuckt ein heller Blitz.', chunks: ['Am Himmel', 'zuckt', 'ein heller', 'Blitz.'] },
    { s: 'Wir laufen schnell ins Haus.', chunks: ['Wir', 'laufen', 'schnell', 'ins Haus.'] },
    { s: 'Die Schnecke freut sich über den Regen.', chunks: ['Die Schnecke', 'freut sich', 'über den', 'Regen.'] }
  ], [
    { s: 'Bevor das Gewitter kommt, wird es ganz still und schwül.', chunks: ['Bevor', 'das Gewitter', 'kommt,', 'wird es', 'ganz still und schwül.'] },
    { s: 'Der Wind treibt die dunkle Wolke über den Hügel.', chunks: ['Der Wind', 'treibt', 'die dunkle Wolke', 'über den', 'Hügel.'] },
    { s: 'Nach dem Regen duftet die ganze Wiese nach Erde.', chunks: ['Nach dem Regen', 'duftet', 'die ganze Wiese', 'nach', 'Erde.'] },
    { s: 'Die Kühe stehen dicht beieinander und warten, bis der Schauer vorbei ist.', chunks: ['Die Kühe', 'stehen', 'dicht beieinander', 'und warten,', 'bis der Schauer vorbei ist.'] },
    { s: 'Aus dem Haus mit dem roten Dach schaut eine Katze in den Regen.', chunks: ['Aus dem Haus', 'mit dem roten Dach', 'schaut', 'eine Katze', 'in den Regen.'] }
  ]);
  add('wortsuche', 'wk_so07c', [
    { words: ['REGEN', 'KUH'], e: ['🌧️', '🐄'] },
    { words: ['WOLKE', 'BAUM'], e: ['☁️', '🌳'] },
    { words: ['BLITZ', 'DACH'], e: ['⚡', '🏠'] },
    { words: ['NASS', 'WIND'], e: ['💧', '🌬️'] },
    { words: ['SCHAF', 'HUND'], e: ['🐑', '🐕'] }
  ], [
    { words: ['DONNER', 'GRAU', 'KUH'], size: 6 },
    { words: ['WOLKE', 'HAUS', 'GRAS'], e: ['☁️', '🏠', '🌱'] },
    { words: ['SCHIRM', 'NASS', 'LAUT'], size: 6 },
    { words: ['STURM', 'HAGEL', 'BAUM'] }
  ], [
    { words: ['DONNER', 'REGEN', 'BLITZ', 'KUH'], size: 6 },
    { words: ['WOLKEN', 'PFÜTZE', 'DACH'], size: 6 },
    { words: ['SCHIRM', 'MANTEL', 'NASS'], size: 6 },
    { words: ['SONNE', 'BOGEN', 'FARBE', 'LICHT'], size: 6 }
  ]);

  /* ----- Der Regenbogen: Malen und B oder P ----- */
  add('malen', 'wk_so07d', [
    { steps: [{ s: 'Mal den Pilz rot.', obj: 'pilz', color: 'rot' }] },
    { steps: [{ s: 'Mal das Boot blau.', obj: 'boot', color: 'blau' }] },
    { steps: [{ s: 'Mal den Fisch orange.', obj: 'fisch', color: 'orange' }] },
    { steps: [{ s: 'Mal den Baum grün.', obj: 'baum', color: 'gruen' }] },
    { steps: [{ s: 'Mal den Stern gelb.', obj: 'stern', color: 'gelb' }] }
  ], [
    { steps: [{ s: 'Im Regenbogen ist oben Rot. Mal das Herz rot.', obj: 'herz', color: 'rot' }, { s: 'Mal den Schmetterling gelb.', obj: 'schmetterling', color: 'gelb' }] },
    { steps: [{ s: 'Nach dem Regen glänzt der Apfel. Mal ihn rot.', obj: 'apfel', color: 'rot' }, { s: 'Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }] },
    { steps: [{ s: 'Die Wolke zieht weiter. Mal die Sonne gelb.', obj: 'sonne', color: 'gelb' }, { s: 'Mal das Haus braun.', obj: 'haus', color: 'braun' }] },
    { steps: [{ s: 'Mal die Blume lila wie eine Glockenblume.', obj: 'blume', color: 'lila' }, { s: 'Mal den Vogel blau.', obj: 'vogel', color: 'blau' }] }
  ], [
    { steps: [{ s: 'Ganz außen am Regenbogen ist Rot. Mal den Apfel in dieser Farbe.', obj: 'apfel', color: 'rot' }, { s: 'Ganz innen ist Lila. Mal die Blume lila.', obj: 'blume', color: 'lila' }, { s: 'In der Mitte leuchtet Grün. Mal das Blatt grün.', obj: 'blatt', color: 'gruen' }] },
    { steps: [{ s: 'Der Himmel nach dem Gewitter ist hellblau. Mal das Tuch in dieser Farbe.', obj: 'tuch', color: 'blau' }, { s: 'Mal das Boot nicht rot, sondern gelb.', obj: 'boot', color: 'gelb' }, { s: 'Ein Fisch springt aus dem Teich. Mal ihn orange.', obj: 'fisch', color: 'orange' }] },
    { steps: [{ s: 'Die Birne am Baum ist reif und gelb. Mal sie an.', obj: 'birne', color: 'gelb' }, { s: 'Der Stamm ist braun, die Krone ist grün. Mal den Baum grün.', obj: 'baum', color: 'gruen' }, { s: 'Die Schnecke hat einen Fliegenpilz gefunden. Mal den Pilz rot.', obj: 'pilz', color: 'rot' }] },
    { steps: [{ s: 'Der Kleine Fuchs ist ein Schmetterling. Mal ihn orange.', obj: 'schmetterling', color: 'orange' }, { s: 'Mal das Ei rosa.', obj: 'ei', color: 'rosa' }, { s: 'Am Abend geht der Mond auf. Mal ihn gelb.', obj: 'mond', color: 'gelb' }] }
  ]);
  add('anlaut', 'wk_so07d', [
    { w: 'Blitz', e: '⚡' }, { w: 'Blume', e: '🌼' }, { w: 'Baum', e: '🌳' },
    { w: 'Pilz', e: '🍄' }, { w: 'Pinsel', e: '🖌️' }, { w: 'Papier', e: '📄' }
  ], [
    { w: 'Bach', e: '🏞️' }, { w: 'Birne', e: '🍐' }, { w: 'Boot', e: '⛵' },
    { w: 'Pferd', e: '🐎' }, { w: 'Pfütze', e: '💧' }, { w: 'Pa|let|te', e: '🎨' }
  ], [
    { s: 'Nach dem Regen steht ein bunter _ogen am Himmel.', w: 'Bogen' },
    { s: 'Die Ente planscht in der _fütze.', w: 'Pfütze' },
    { s: 'Mit dem _insel male ich einen Regenbogen.', w: 'Pinsel' },
    { s: 'Ein heller _litz zuckt über den Wald.', w: 'Blitz' },
    { s: 'Unter dem großen _ilz sitzt eine Schnecke.', w: 'Pilz' },
    { s: 'Die _lumen auf der Wiese glänzen vor Nässe.', w: 'Blumen' }
  ]);

  C.story.push(
    { id: 'wk_so07k1', sheet: 'wk_so07', title: 'Das Grollen hinter dem Wald', need: 0,
      text: 'Am Mittag ist es so schwül, dass sogar die Fliegen langsam fliegen. Über dem Wald türmt sich eine Wolke, grau wie ein Berg. Dann grollt es zum ersten Mal. „Schnell, zum Unterstand!“, ruft der Bauer. {name}, Marei und Till rennen los, der Hund hinterher, und das Schaf trottet blökend mit. Kaum sind alle unter dem Holzdach, prasselt der Regen herunter. Till zählt nach jedem Blitz bis zum Donner, und die Zahlen werden immer größer. Das Gewitter zieht weiter.' },
    { id: 'wk_so07k2', sheet: 'wk_so07', title: 'Der Bogen über der Wiese', need: 4,
      text: 'Als der letzte Tropfen gefallen ist, duftet alles nach nasser Erde. Die Enten planschen in der großen Pfütze, als wäre heute ein Fest. Da bricht die Sonne durch die Wolken. „Schaut!“, ruft Marei. Über der Wiese steht ein Regenbogen, so hell, dass sie alle Farben zählen können. Unter dem Baum kriecht eine Schnecke über den Weg. Neben ihr liegt ein leeres Schneckenhaus, gestreift wie ein kleiner Regenbogen. {name} trägt es vorsichtig nach Hause, und es bekommt einen Platz im Sommerglas.' }
  );
})(window.L = window.L || {});

/* ---- wk_so08.js ---- */
/* Lieschen – Sommer, Woche 8 (20.–26. Juli): Zelten am See.
 * Ferienzeit. Roter Faden: Marei, Till, {name} zelten mit Mareis Vater; eine Schwanenfeder fürs Sommerglas.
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

  C.sheets.push({ id: 'wk_so08', name: 'Zelten am See', book: 'Sommer', season: 'sommer', week: 8, color: '#4f7f7a' });
  C.wochen.wk_so08 = {
    thema: 'Zelten am See',
    gruss: 'Es ist Ferienzeit, und am See steht unser Zelt. Am Abend knistert das Lagerfeuer, und der Schwan zieht seine Kreise. Pack deine Decke ein!',
    vorschau: 'Bald zelten wir am See. Dann schlafen wir draußen und hören die Wellen.',
    spruch: ['Am See, da steht ein kleines Zelt,', 'das Feuer knistert, Dämmrung fällt.', 'Der Schwan zieht still und weiß davon,', 'die ersten Sterne glänzen schon.'],
    fund: { e: '🦢', t: 'Schwanenfeder' },
    szene: 'Sommerabend am See: vorn ein helles Zelt mit roter Decke und Laterne, ein Lagerfeuer mit Kessel, Holzbank und Menschen, ein blauer See mit Schwan und Ente, ein Boot mit Segel am Holzsteg, hinten am Ufer der Angelplatz mit Angler, Katze und Eimer.'
  };

  C.places.push(
    { id: 'wk_so08a', sheet: 'wk_so08', name: 'Das Zelt', acc: 'das Zelt', to: 'zum Zelt', dat: 'dem Zelt',
      unlock: 0, color: '#a8a06a', mix: { rezept: 3, wortleiter: 3 },
      intro: 'Am Ufer steht das Zelt, davor liegt eine rote Decke, und die Laterne wartet auf den Abend. Was müssen wir einpacken? Lies die Listen genau. Und tausch bei den Wörtern einen Buchstaben, dann klettern sie die Leiter hinauf.',
      outdoor: ['Bau draußen aus Stöcken und einer Decke ein kleines Zelt.', 'Schau, wo die Sonne am Morgen steht und wo am Abend.', 'Such einen ebenen Platz, auf dem man gut liegen könnte.', 'Hör mit einem Erwachsenen an einem See oder an einem Bach dem Wasser zu.'],
      hands: ['Pack einen kleinen Rucksack für einen Ausflug: Was brauchst du wirklich?', 'Falte aus einem Blatt Papier ein Zelt und stell es auf den Tisch.', 'Mal eine Laterne, die in der Dämmerung leuchtet.'],
      bild: 'Ein helles Zelt am Seeufer, davor eine rote Decke und eine Laterne, daneben ein Kind und eine Frau mit Strohhut.' },
    { id: 'wk_so08b', sheet: 'wk_so08', name: 'Das Lagerfeuer', acc: 'das Lagerfeuer', to: 'zum Lagerfeuer', dat: 'dem Lagerfeuer',
      unlock: 1, color: '#b8603a', mix: { echo: 2, vers: 4 },
      intro: 'Am Lagerfeuer hängt ein Kessel über den Flammen, und auf der Bank rücken alle zusammen. Jetzt ist Zeit für Lieder, Verse und Geschichten. Lies sie laut vor, so schön du kannst, und finde das Reimwort am Ende.',
      outdoor: ['Sammle trockene Stöckchen und leg sie zu einem kleinen Haufen, ohne ihn anzuzünden.', 'Sitz am Abend draußen und schau, wie das Licht langsam weniger wird.', 'Sing draußen ein Lied, das du gut kennst.', 'Erzähl jemandem eine kurze Geschichte, die dir gerade einfällt.'],
      hands: ['Mal ein Lagerfeuer mit Wachsmalkreiden: unten Rot, in der Mitte Orange, oben Gelb.', 'Roll aus Brotteig eine Schlange und wickel sie um einen Stock.', 'Bau aus Zweigen ein kleines Feuer für ein Spielzeuglager.'],
      bild: 'Ein Lagerfeuer mit Kessel über dem Dreibein, davor eine Holzbank, Kinder und eine Frau mit Strohhut.' },
    { id: 'wk_so08c', sheet: 'wk_so08', name: 'Das Boot am Steg', acc: 'das Boot am Steg', to: 'zum Boot am Steg', dat: 'dem Boot am Steg',
      unlock: 3, color: '#5a7fa0', mix: { praep: 3, weg: 3 },
      intro: 'Am Holzsteg schaukelt ein kleines Boot mit Segel. Der Schwan schwimmt neugierig heran, und die Ente paddelt hinterher. Wer ist wo? Und welchen Weg nimmt das Boot über den See?',
      outdoor: ['Geh mit einem Erwachsenen über einen Steg oder eine Brücke und hör auf deine Schritte.', 'Leg ein Blatt in eine Wasserschale und puste. Wohin treibt es?', 'Such mit einem Erwachsenen am Ufer einen Platz, von dem aus du weit über das Wasser schauen kannst.', 'Setz dich mit einem Erwachsenen auf einen Steg und lass die Füße baumeln.'],
      hands: ['Falte ein Papierboot und setz eine kleine Figur hinein.', 'Bau aus Holzstückchen einen Steg in der Sandkiste.', 'Mal einen See mit einem Boot und fahr seinen Weg mit dem Finger nach.'],
      bild: 'Ein Holzsteg am See, daran ein Boot mit Segel, ein Kind auf dem Steg, ein Schwan und eine Ente im Wasser.' },
    { id: 'wk_so08d', sheet: 'wk_so08', name: 'Der Angelplatz', acc: 'den Angelplatz', to: 'zum Angelplatz', dat: 'dem Angelplatz',
      unlock: 5, color: '#6a8a5a', mix: { silben: 3, fehler: 3 },
      intro: 'Am stillen Ufer sitzt ein Angler und wartet geduldig. Neben ihm steht ein Eimer, und die Katze hofft auf einen Fisch. Hier braucht man Geduld: Setz die Silben zusammen und finde das Quatschwort, das sich wie ein schlauer Fisch versteckt.',
      outdoor: ['Sitz mit einem Erwachsenen eine Weile ganz still am Wasser und warte, was geschieht.', 'Such mit einem Erwachsenen am Ufer Spuren von Tieren.', 'Schau mit einem Erwachsenen ins flache Wasser. Siehst du kleine Fische?', 'Klatsch die Wörter Angel, Eimer und Katze in Silben.'],
      hands: ['Bastle aus einem Stock, einer Schnur und einem Magneten eine Angel und fisch Büroklammern.', 'Falte aus Papier kleine Fische und mal ihnen Schuppen auf.', 'Fädle glänzende Perlen wie Fischschuppen auf einen Faden.'],
      bild: 'Ein Angler mit Strohhut am Ufer, neben ihm ein Eimer und eine Katze, bunte Blumen und ein Fisch im Wasser.' }
  );

  /* ----- Das Zelt: Packlisten und Wortleiter ----- */
  add('rezept', 'wk_so08a', [
    { title: 'Für die Sonne', text: 'Wir brauchen einen Hut und Wasser.',
      things: [{ id: 'hut', e: '👒', label: 'Hut' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'schal', e: '🧣', label: 'Schal' }, { id: 'ball', e: '⚽', label: 'Ball' }, { id: 'buch', e: '📕', label: 'Buch' }], need: ['hut', 'wasser'] },
    { title: 'Fürs Baden', text: 'Wir brauchen die Badehose und den Ball.',
      things: [{ id: 'badehose', e: '🩳', label: 'Badehose' }, { id: 'ball', e: '⚽', label: 'Ball' }, { id: 'schal', e: '🧣', label: 'Schal' }, { id: 'muetze', e: '🧢', label: 'Mütze' }, { id: 'buch', e: '📕', label: 'Buch' }], need: ['badehose', 'ball'] },
    { title: 'Für die Nacht', text: 'Wir brauchen die Lampe und Socken.',
      things: [{ id: 'lampe', e: '🔦', label: 'Lampe' }, { id: 'socken', e: '🧦', label: 'Socken' }, { id: 'eis', e: '🍦', label: 'Eis' }, { id: 'ball', e: '⚽', label: 'Ball' }, { id: 'hut', e: '👒', label: 'Hut' }], need: ['lampe', 'socken'] },
    { title: 'Für den Hunger', text: 'Wir brauchen Brot und Äpfel.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'schuh', e: '👟', label: 'Schuh' }, { id: 'buch', e: '📕', label: 'Buch' }, { id: 'kerze', e: '🕯️', label: 'Kerze' }], need: ['brot', 'apfel'] }
  ], [
    { title: 'Der Rucksack', text: 'In den Rucksack packen wir Wasser, Brot und eine Lampe.',
      things: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'brot', e: '🍞', label: 'Brot' }, { id: 'lampe', e: '🔦', label: 'Lampe' }, { id: 'ball', e: '⚽', label: 'Ball' }, { id: 'schal', e: '🧣', label: 'Schal' }, { id: 'kaese', e: '🧀', label: 'Käse' }], need: ['wasser', 'brot', 'lampe'] },
    { title: 'Teig für Stockbrot', text: 'Wir kneten Mehl, Milch, Salz und etwas Butter zu einem Teig.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'apfel', e: '🍎', label: 'Apfel' }], need: ['mehl', 'milch', 'salz', 'butter'] },
    { title: 'Waschzeug', text: 'Zum Waschen am See nehmen wir Seife und einen Schwamm mit.',
      things: [{ id: 'seife', e: '🧼', label: 'Seife' }, { id: 'schwamm', e: '🧽', label: 'Schwamm' }, { id: 'eis', e: '🍦', label: 'Eis' }, { id: 'ball', e: '⚽', label: 'Ball' }, { id: 'kerze', e: '🕯️', label: 'Kerze' }], need: ['seife', 'schwamm'] },
    { title: 'Kühle Nacht', text: 'Wenn es nachts kühl wird, ziehen wir eine Jacke, eine Mütze und Socken an.',
      things: [{ id: 'jacke', e: '🧥', label: 'Jacke' }, { id: 'muetze', e: '🧢', label: 'Mütze' }, { id: 'socken', e: '🧦', label: 'Socken' }, { id: 'badehose', e: '🩳', label: 'Badehose' }, { id: 'hut', e: '👒', label: 'Sonnenhut' }], need: ['jacke', 'muetze', 'socken'] }
  ], [
    { title: 'Was kommt ins Zelt?', text: 'Ins Zelt legen wir die Schlafsäcke, die Lampe und ein Buch. Die Schuhe bleiben draußen, und das Essen auch, wegen der Ameisen.',
      things: [{ id: 'schlafsack', e: '🛌', label: 'Schlafsack' }, { id: 'lampe', e: '🔦', label: 'Lampe' }, { id: 'buch', e: '📕', label: 'Buch' }, { id: 'schuhe', e: '👟', label: 'Schuhe' }, { id: 'brot', e: '🍞', label: 'Essen' }], need: ['schlafsack', 'lampe', 'buch'] },
    { title: 'Proviant für die Bootsfahrt', text: 'Für die Fahrt über den See packen wir Brote, Kirschen und eine Flasche Wasser ein. Schokolade lassen wir zu Hause, denn die schmilzt in der Sonne.',
      things: [{ id: 'brot', e: '🍞', label: 'Brote' }, { id: 'kirsche', e: '🍒', label: 'Kirschen' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'schoko', e: '🍫', label: 'Schokolade' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'eis', e: '🍦', label: 'Eis' }], need: ['brot', 'kirsche', 'wasser'] },
    { title: 'Eine Nacht am Feuer', text: 'Für die Nacht am Feuer brauchen wir warme Pullover und eine Decke. Die Laterne nehmen wir mit, die Taschenlampe nicht, denn ihr Licht ist zu grell für die Sterne.',
      things: [{ id: 'pulli', e: '👕', label: 'Pullover' }, { id: 'decke', e: '🛏️', label: 'Decke' }, { id: 'laterne', e: '🏮', label: 'Laterne' }, { id: 'lampe', e: '🔦', label: 'Taschenlampe' }, { id: 'badehose', e: '🩳', label: 'Badehose' }, { id: 'ball', e: '⚽', label: 'Ball' }], need: ['pulli', 'decke', 'laterne'] },
    { title: 'Die kleine Hilfsdose', text: 'Unterwegs kann man sich einmal das Knie aufschlagen. Darum kommen in die kleine Blechdose Pflaster, ein sauberes Tuch und eine Schere. Ein Löffel gehört nicht hinein.',
      things: [{ id: 'pflaster', e: '🩹', label: 'Pflaster' }, { id: 'tuch', e: '🧣', label: 'Tuch' }, { id: 'schere', e: '✂️', label: 'Schere' }, { id: 'loeffel', e: '🥄', label: 'Löffel' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'kerze', e: '🕯️', label: 'Kerze' }], need: ['pflaster', 'tuch', 'schere'] }
  ]);
  add('wortleiter', 'wk_so08a', [
    { start: { w: 'See', e: '🌊' }, steps: [{ w: 'Tee', e: '☕' }, { w: 'Fee', e: '🧚' }] },
    { start: { w: 'Zelt', e: '⛺' }, steps: [{ w: 'Welt', e: '🌍' }] },
    { start: { w: 'Boot', e: '⛵' }, steps: [{ w: 'Brot', e: '🍞' }] },
    { start: { w: 'Dach', e: '🏠' }, steps: [{ w: 'Bach', e: '🏞️' }, { w: 'Buch', e: '📖' }] },
    { start: { w: 'Uhr', e: '⏰' }, steps: [{ w: 'Ohr', e: '👂' }] }
  ], [
    { start: { w: 'Hose', e: '👖' }, steps: [{ w: 'Hase', e: '🐇' }, { w: 'Nase', e: '👃' }] },
    { start: { w: 'Ring', e: '💍' }, steps: [{ w: 'Rind', e: '🐄' }, { w: 'Kind', e: '🧒' }] },
    { start: { w: 'Wolf', e: '🐺' }, steps: [{ w: 'Golf', e: '⛳' }] },
    { start: { w: 'Reh', e: '🦌' }, steps: [{ w: 'Zeh', e: '🦶' }] },
    { start: { w: 'Feld', e: '🌾' }, steps: [{ w: 'Geld', e: '💰' }] }
  ], [
    { start: { w: 'Brille', e: '👓' }, steps: [{ w: 'Grille', e: '🦗' }] },
    { start: { w: 'Bauer', e: '👨‍🌾' }, steps: [{ w: 'Mauer', e: '🧱' }] },
    { start: { w: 'Angel', e: '🎣' }, steps: [{ w: 'Engel', e: '👼' }] },
    { start: { w: 'Hafen', e: '⚓' }, steps: [{ w: 'Hafer', e: '🌾' }] }
  ]);

  /* ----- Das Lagerfeuer: Lese-Echo und Verse ----- */
  add('echo', 'wk_so08b', [
    { title: 'Am Feuer', text: 'Das Feuer ist warm. Wir sitzen im Kreis. Die Funken fliegen hoch.' },
    { title: 'Der Kessel', text: 'Im Kessel ist Tee. Er dampft und summt. Gleich ist er fertig.' },
    { title: 'Am See', text: 'Der See ist still. Der Schwan schwimmt. Bald ist es Nacht.' },
    { title: 'Stockbrot', text: 'Mein Brot ist am Stock. Ich halte es ans Feuer. Es wird braun und gut.' }
  ], [
    { title: 'Abendlied', text: 'Leise singen wir am Feuer. Die Flammen tanzen dazu. Über dem See geht der Mond auf.' },
    { title: 'Der Schwan', text: 'Weiß wie Schnee gleitet der Schwan über das Wasser. Er legt den Kopf unter den Flügel und schläft.' },
    { title: 'Die Grillen', text: 'Im Gras zirpen die Grillen. Sie spielen ihr Nachtlied, bis wir alle eingeschlafen sind.' },
    { title: 'Funken', text: 'Ein Funke steigt hinauf zum Himmel. Er glüht noch kurz und wird dann zu einem Stern. So erzählt es Marei.' }
  ], [
    { title: 'Die alte Weide', text: 'Am Ufer steht eine alte Weide. Ihre Zweige hängen bis ins Wasser. Wenn der Wind weht, flüstert sie Geschichten von früher. Wer still sitzt, kann sie hören.' },
    { title: 'Der Fischer und der Mond', text: 'Ein alter Fischer wollte einmal den Mond aus dem See fischen. Er warf sein Netz aus, doch der Mond zerfloss in tausend Stücke. Da lachte der Fischer und ließ ihn im Wasser schwimmen. Seitdem gehört der Mond im See allen.' },
    { title: 'Gute Nacht am See', text: 'Das Feuer ist zu Glut geworden. Die Enten schlafen im Schilf, und die Frösche sind still. Nur die Wellen klopfen leise an das Boot. Gute Nacht, du stiller See.' },
    { title: 'Ferientage', text: 'Die Tage sind lang, und niemand hat es eilig. Wir baden, wir bauen, wir liegen im Gras. Am Abend riecht unser Haar nach Rauch und nach See. So darf der Sommer bleiben.' }
  ]);
  add('vers', 'wk_so08b', [
    { lines: ['Das Feuer brennt,', 'das Holz, das kracht.', 'Wir sitzen hier', 'bis in die _.'], ok: 'Nacht', no: ['Suppe', 'Hose'] },
    { lines: ['Der Schwan, der Schwan,', 'so weiß und schön,', 'er schwimmt dahin', 'und lässt sich _.'], ok: 'sehn', no: ['hören', 'fangen'] },
    { lines: ['Im Kessel blubbert', 'heißer Tee.', 'Dahinter glitzert', 'still der _.'], ok: 'See', no: ['Teich', 'Bach'] },
    { lines: ['Am Stock das Brot,', 'am Feuer warm,', 'ich halt es fest', 'mit meinem _.'], ok: 'Arm', no: ['Hand', 'Fuß'] },
    { lines: ['Ein Funke springt', 'zum Himmel hoch.', 'Er glüht ganz kurz', 'und leuchtet _.'], ok: 'noch', no: ['hell', 'rot'] }
  ], [
    { lines: ['Die Frösche quaken', 'laut im Chor,', 'wir halten uns', 'die Hand ans _.'], ok: 'Ohr', no: ['Gesicht', 'Herz'] },
    { lines: ['Das Zelt steht still', 'am dunklen See,', 'und drinnen träumt', 'die kleine _.'], ok: 'Fee', no: ['Marei', 'Katze'] },
    { lines: ['Die Glut wird rot,', 'die Glut wird klein,', 'jetzt schläft das Feuer', 'langsam _.'], ok: 'ein', no: ['aus', 'weg'] },
    { lines: ['Die Wellen schaukeln', 'sacht das Boot,', 'der Himmel wird', 'am Abend _.'], ok: 'rot', no: ['blau', 'dunkel'] },
    { lines: ['Der Mond schaut tief', 'in unser Zelt.', 'Er ist das größte', 'Licht der _.'], ok: 'Welt', no: ['Nacht', 'Sterne'] }
  ], [
    { lines: ['Wenn die Sterne leise blinken', 'und die letzten Funken sinken,', 'kriechen wir ins Zelt hinein,', 'und der Mond wacht ganz _.'], ok: 'allein', no: ['oben', 'still'] },
    { lines: ['Am Ufer liegt ein alter Kahn,', 'der hat schon manche Fahrt getan.', 'Heut ruht er sich im Schilfe aus', 'und träumt vom weiten Meer _.'], ok: 'hinaus', no: ['davon', 'zurück'] },
    { lines: ['Wir drehen unser Stockbrot sacht,', 'bis es ganz braun und knusprig lacht.', 'Dann zieh ich es vom Stock herab', 'und beiße gleich ein Stückchen _.'], ok: 'ab', no: ['weg', 'auf'] },
    { lines: ['Die Katze sitzt am Angelplatz', 'und träumt von einem großen Schatz.', 'Der Schatz, das ist ein Fisch, ganz frisch,', 'den hätte sie so gern zu _.'], ok: 'Tisch', no: ['Bett', 'Haus'] },
    { lines: ['Am Morgen steigt der Nebel sacht', 'vom See, der in der Sonne lacht.', 'Wir kriechen aus dem Zelt heraus', 'und sehen ganz verschlafen _.'], ok: 'aus', no: ['fröhlich', 'müde'] }
  ]);

  /* ----- Das Boot am Steg: Lagewörter und Wege ----- */
  add('praep', 'wk_so08c', [
    { s: 'Das Kind sitzt im Boot.', obj: { e: '🧒', t: 'Kind' }, ref: { e: '🛶', t: 'Boot' }, ok: 'in', opts: ['in', 'auf', 'neben'] },
    { s: 'Der Schwan schwimmt neben dem Boot.', obj: { e: '🦢', t: 'Schwan' }, ref: { e: '🛶', t: 'Boot' }, ok: 'neben', opts: ['unter', 'neben', 'in'] },
    { s: 'Die Ente ist vor dem Schwan.', obj: { e: '🦆', t: 'Ente' }, ref: { e: '🦢', t: 'Schwan' }, ok: 'vor', opts: ['vor', 'hinter', 'auf'] },
    { s: 'Der Fisch ist unter dem Boot.', obj: { e: '🐟', t: 'Fisch' }, ref: { e: '🛶', t: 'Boot' }, ok: 'unter', opts: ['auf', 'unter', 'neben'] },
    { s: 'Die Möwe fliegt über dem See.', obj: { e: '🐦', t: 'Möwe' }, ref: { e: '🌊', t: 'See' }, ok: 'über', opts: ['über', 'unter', 'in'] }
  ], [
    { s: 'Die Katze schläft hinter dem Zelt.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '⛺', t: 'Zelt' }, ok: 'hinter', opts: ['vor', 'hinter', 'in'] },
    { s: 'Der Rucksack liegt auf der Bank.', obj: { e: '🎒', t: 'Rucksack' }, ref: { e: '🪑', t: 'Bank' }, ok: 'auf', opts: ['auf', 'unter', 'hinter'] },
    { s: 'Die Mücke tanzt über dem Schilf.', obj: { e: '🦟', t: 'Mücke' }, ref: { e: '🌾', t: 'Schilf' }, ok: 'über', opts: ['über', 'in', 'vor'] },
    { s: 'Ein Frosch versteckt sich zwischen den Seerosen.', obj: { e: '🐸', t: 'Frosch' }, ref: { e: '🌸', t: 'Seerosen' }, ok: 'zwischen', opts: ['zwischen', 'auf', 'unter'] },
    { s: 'Der Hund wartet vor dem Zelt.', obj: { e: '🐕', t: 'Hund' }, ref: { e: '⛺', t: 'Zelt' }, ok: 'vor', opts: ['vor', 'in', 'auf'] }
  ], [
    { s: 'Marei will nicht nass werden. Sie bleibt im Boot sitzen, während Till ins Wasser springt.', obj: { e: '👧', t: 'Marei' }, ref: { e: '🛶', t: 'Boot' }, ok: 'in', opts: ['in', 'neben', 'unter'] },
    { s: 'Der Schwan ist nicht vor das Boot geschwommen. Er gleitet ruhig dahinter her.', obj: { e: '🦢', t: 'Schwan' }, ref: { e: '🛶', t: 'Boot' }, ok: 'hinter', opts: ['vor', 'hinter', 'neben'] },
    { s: 'Ein kleiner Fisch hat sich unter dem Steg versteckt, wo es schattig ist.', obj: { e: '🐟', t: 'Fisch' }, ref: { e: '⚓', t: 'Steg' }, ok: 'unter', opts: ['auf', 'unter', 'neben'] },
    { s: 'Die Laterne hängt am Abend nicht im Zelt, sondern über dem Eingang.', obj: { e: '🏮', t: 'Laterne' }, ref: { e: '⛺', t: 'Zelt' }, ok: 'über', opts: ['in', 'über', 'neben'] },
    { s: 'Die Katze hat sich neben den Angler gesetzt und schaut auf seinen Eimer.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🎣', t: 'Angler' }, ok: 'neben', opts: ['neben', 'hinter', 'auf'] }
  ]);
  add('weg', 'wk_so08c', [
    { text: 'Fahr zur Insel. Dann fahr zum Steg.',
      marks: [{ id: 'insel', e: '🏝️', label: 'Insel' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'schwan', e: '🦢', label: 'Schwan' }], order: ['insel', 'steg'] },
    { text: 'Schwimm zum Schwan. Dann schwimm zur Ente.',
      marks: [{ id: 'ente', e: '🦆', label: 'Ente' }, { id: 'schwan', e: '🦢', label: 'Schwan' }, { id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'baum', e: '🌳', label: 'Baum' }], order: ['schwan', 'ente'] },
    { text: 'Lauf zum Zelt. Dann lauf zum Feuer.',
      marks: [{ id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'baum', e: '🌳', label: 'Baum' }], order: ['zelt', 'feuer'] },
    { text: 'Geh zum Baum. Dann geh zum Boot.',
      marks: [{ id: 'baum', e: '🌳', label: 'Baum' }, { id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'boot', e: '🛶', label: 'Boot' }, { id: 'schilf', e: '🌾', label: 'Schilf' }], order: ['baum', 'boot'] }
  ], [
    { text: 'Das Boot fährt vom Steg zur Insel und dann zum Schilf.',
      marks: [{ id: 'steg', e: '⚓', label: 'Steg' }, { id: 'insel', e: '🏝️', label: 'Insel' }, { id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'schwan', e: '🦢', label: 'Schwan' }], order: ['steg', 'insel', 'schilf'] },
    { text: 'Till holt Holz vom Baum, bringt es zum Feuer und geht dann ins Zelt.',
      marks: [{ id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'boot', e: '🛶', label: 'Boot' }], order: ['baum', 'feuer', 'zelt'] },
    { text: 'Die Ente paddelt erst zum Schilf, dann zum Boot und dann zur Insel.',
      marks: [{ id: 'boot', e: '🛶', label: 'Boot' }, { id: 'insel', e: '🏝️', label: 'Insel' }, { id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'baum', e: '🌳', label: 'Baum' }], order: ['schilf', 'boot', 'insel'] },
    { text: 'Marei geht vom Zelt zum Steg. Von dort rudert sie zum Schwan.',
      marks: [{ id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'schwan', e: '🦢', label: 'Schwan' }, { id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'insel', e: '🏝️', label: 'Insel' }], order: ['zelt', 'steg', 'schwan'] }
  ], [
    { text: 'Fahr nicht durch das Schilf, dort brüten die Enten. Fahr zuerst zur Insel, dann zum Schwan und zurück zum Steg.',
      marks: [{ id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'insel', e: '🏝️', label: 'Insel' }, { id: 'schwan', e: '🦢', label: 'Schwan' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'zelt', e: '⛺', label: 'Zelt' }], order: ['insel', 'schwan', 'steg'] },
    { text: 'Bevor die Kinder schwimmen gehen, bringen sie ihre Schuhe ins Zelt. Danach laufen sie zum Steg und springen ins Wasser. Zum Trocknen setzen sie sich ans Feuer.',
      marks: [{ id: 'steg', e: '⚓', label: 'Steg' }, { id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'boot', e: '🛶', label: 'Boot' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'insel', e: '🏝️', label: 'Insel' }], order: ['zelt', 'steg', 'feuer'] },
    { text: 'Der Angler rudert zur Insel, weil dort die Fische beißen. Auf dem Rückweg hält er beim Schwan. Zuletzt bindet er das Boot am Steg fest.',
      marks: [{ id: 'schwan', e: '🦢', label: 'Schwan' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'insel', e: '🏝️', label: 'Insel' }, { id: 'schilf', e: '🌾', label: 'Schilf' }, { id: 'zelt', e: '⛺', label: 'Zelt' }], order: ['insel', 'schwan', 'steg'] },
    { text: 'Die Katze schleicht vom Zelt zum Feuer und schnuppert am Kessel. Dann läuft sie zum Steg und von dort zurück zum Zelt.',
      marks: [{ id: 'zelt', e: '⛺', label: 'Zelt' }, { id: 'feuer', e: '🔥', label: 'Feuer' }, { id: 'steg', e: '⚓', label: 'Steg' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'boot', e: '🛶', label: 'Boot' }], order: ['zelt', 'feuer', 'steg', 'zelt'] }
  ]);

  /* ----- Der Angelplatz: Silben und Quatschwörter ----- */
  add('silben', 'wk_so08d', [
    { w: 'An|gel', e: '🎣' }, { w: 'Kat|ze', e: '🐈' }, { w: 'Fi|sche', e: '🐟' }, { w: 'Was|ser', e: '💧' }, { w: 'En|te', e: '🦆' }
  ], [
    { w: 'Ang|ler' }, { w: 'Kaul|quap|pe', e: '🐸' }, { w: 'Li|bel|le' }, { w: 'Re|gen|wurm', e: '🐛' }, { w: 'Fo|rel|le', e: '🐟' }
  ], [
    { w: 'An|gel|ru|te', e: '🎣', decoy: 'ra' }, { w: 'Schwa|nen|fe|der', e: '🦢', decoy: 'fa' }, { w: 'U|fer|wei|de', decoy: 'wa' },
    { w: 'Wel|len|rau|schen', e: '🌊', decoy: 'rei' }, { w: 'Son|nen|un|ter|gang', e: '🌅', decoy: 'gen' }
  ]);
  add('fehler', 'wk_so08d', [
    { s: 'Die Katze will Fisch.', swap: ['Katze', 'Tatze'], no: ['Kanne', 'Kiste'] },
    { s: 'Ich sitze am See.', swap: ['See', 'Fee'], no: ['Mond', 'Himmel'] },
    { s: 'Der Fisch beißt an.', swap: ['Fisch', 'Fleisch'], no: ['Stein', 'Schuh'] },
    { s: 'Die Angel ist lang.', swap: ['Angel', 'Engel'], no: ['Ampel', 'Kugel'] },
    { s: 'Im Eimer ist Wasser.', swap: ['Eimer', 'Eifer'], no: ['Feuer', 'Stein'] }
  ], [
    { s: 'Der Angler wartet ganz geduldig am Ufer.', swap: ['Angler', 'Ampel'], no: ['Apfel', 'Anker'] },
    { s: 'Die Katze schaut gespannt in den Eimer.', swap: ['Katze', 'Kanne'], no: ['Kiste', 'Kerze'] },
    { s: 'Ein kleiner Fisch zappelt an der Angel.', swap: ['zappelt', 'zaubert'], no: ['singt', 'backt'] },
    { s: 'Der Angler wirft den Fisch zurück in den See.', swap: ['See', 'Klee'], no: ['Schrank', 'Ofen'] },
    { s: 'Am Abend springen die Fische nach Mücken.', swap: ['Mücken', 'Mützen'], no: ['Löffeln', 'Kissen'] }
  ], [
    { s: 'Der Angler hat schon viele Stunden gewartet, aber kein Fisch hat angebissen.', swap: ['Stunden', 'Stufen'], no: ['Schuhe', 'Teller'] },
    { s: 'Die Katze schleicht sich an den Eimer heran und angelt mit der Pfote.', swap: ['Pfote', 'Flöte'], no: ['Gabel', 'Schaufel'] },
    { s: 'Wenn sich der Schwimmer auf dem Wasser bewegt, beißt ein Fisch an.', swap: ['Schwimmer', 'Schimmel'], no: ['Hammer', 'Teller'] },
    { s: 'Der Hecht ist ein Raubfisch mit spitzen Zähnen.', swap: ['Zähnen', 'Zehen'], no: ['Flügeln', 'Federn'] },
    { s: 'Am Ende des Tages schenkt der Angler der Katze einen kleinen Fisch.', swap: ['Katze', 'Glatze'], no: ['Wolke', 'Brücke'] }
  ]);

  C.story.push(
    { id: 'wk_so08k1', sheet: 'wk_so08', title: 'Ein Zelt am Wasser', need: 0,
      text: 'In den Ferien dürfen {name}, Marei und Till mit Mareis Vater am See zelten. Zusammen spannen sie das Zelt, bis es fest und gerade steht. Till legt die rote Decke davor, und Marei hängt die Laterne an die Stange. Dann laufen alle über den Steg und springen ins kühle Wasser. Ein weißer Schwan schaut ihnen dabei zu, als wollte er sagen: Das ist mein See. Am Abend knistert das Lagerfeuer, und das Stockbrot wird goldbraun. Über dem Wasser geht ein großer, gelber Mond auf.' },
    { id: 'wk_so08k2', sheet: 'wk_so08', title: 'Die Feder am Steg', need: 4,
      text: 'In der Nacht liegen die Kinder im Zelt und hören die Wellen ans Ufer klopfen. Irgendwo ruft ein Kauz, und Marei denkt an die Eulenfeder im Sommerglas. Am Morgen ist der See glatt wie ein Spiegel, und Nebel steigt vom Wasser auf. Am Steg sitzt schon der Angler mit seiner Katze. „Der Schwan war vor euch hier“, sagt er und zeigt auf eine lange, weiße Feder zwischen den Brettern. {name} hebt sie behutsam auf. Mehr als der halbe Sommer ist schon vorbei, und im Sommerglas wird es langsam bunt und voll. „Da passt noch viel hinein“, sagt Till und lacht.' }
  );
})(window.L = window.L || {});

/* ---- wk_so09.js ---- */
/* Sommer, Woche 9 (27. Juli – 2. August): Kräuterwiese und Kräutersträuße.
 * Orte: Kräuterspirale (legen, wortfamilie), Kräutersträuße (tu, raus), Kamillenwiese (ieei, raetsel),
 * Kräuterhütte (rezept, dialog). Aufgaben-ids: <ort>_<form><stufe><nummer>; neue Aufgaben nur hinten anhängen.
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

  C.sheets.push({ id: 'wk_so09', name: 'Kräuterwiese und Kräutersträuße', book: 'Sommer', season: 'sommer', week: 9, color: '#7f9a5a' });
  C.wochen.wk_so09 = {
    thema: 'Kräuterwiese und Kräutersträuße',
    gruss: 'Auf der Wiese duften Minze, Salbei und Kamille. Diese Woche pflücken wir Kräuter und binden kleine Sträuße zum Trocknen.',
    vorschau: 'Bald duften auf der Wiese die Kräuter. Dann binden wir Sträuße für den Winter.',
    spruch: ['Minze, Salbei, Thymian,', 'Kamille schaut die Sonne an.', 'Wir binden einen Strauß ganz sacht,', 'der duftet bis zur Winternacht.'],
    fund: { e: '🌼', t: 'Kamillenblüte' },
    szene: 'Warmer Spätjulitag auf der Kräuterwiese: vorn eine Kräuterspirale aus Steinen mit Lavendel, Kamille und Ringelblumen und der Kräuterfrau daneben, in der Mitte ein Holzgestell mit kopfüber hängenden Sträußen, ein Korb und ein Tisch, links die Kamillenwiese mit Hase und Schmetterlingen, hinten die kleine Kräuterhütte mit Teekessel und Kräuterkorb.'
  };

  C.places.push(
    { id: 'wk_so09a', sheet: 'wk_so09', name: 'Die Kräuterspirale', acc: 'die Kräuterspirale', to: 'zur Kräuterspirale', dat: 'der Kräuterspirale',
      unlock: 0, color: '#8a8f6a', mix: { legen: 3, wortfamilie: 3 },
      intro: 'Aus Steinen ist eine Schnecke gebaut, die sich nach oben windet. Oben wächst, was es warm und trocken mag, unten, was gern feucht steht. Hier legen wir Wörter aus Buchstaben und suchen Wörter, die zu einer Familie gehören.',
      outdoor: ['Such draußen drei Steine und leg sie zu einer kleinen Schnecke.', 'Reib ein Blatt Minze oder Melisse zwischen den Fingern und riech daran.', 'Geh einmal langsam in einer Spirale nach innen und wieder hinaus.', 'Schau, ob auf einem warmen Stein ein Käfer oder eine Eidechse sitzt.'],
      hands: ['Mal mit Wachsmalblöcken eine Spirale: von außen nach innen, ganz langsam.', 'Leg aus kleinen Kieseln eine Kräuterspirale auf den Tisch.', 'Säe ein paar Kressesamen auf feuchte Watte und stell sie ans Fenster.'],
      bild: 'Eine Kräuterspirale aus grauen Steinen mit Lavendel, Kamille und Ringelblumen, daneben die Kräuterfrau Agathe.' },
    { id: 'wk_so09b', sheet: 'wk_so09', name: 'Die Kräutersträuße', acc: 'die Kräutersträuße', to: 'zu den Kräutersträußen', dat: 'den Kräutersträußen',
      unlock: 1, color: '#a0885a', mix: { tu: 3, raus: 3 },
      intro: 'Am Holzgestell hängen kleine Sträuße kopfüber im Schatten. So trocknen sie langsam und behalten ihren Duft. Hier wird gebunden und sortiert: Lies genau, was zu tun ist, und finde, was nicht dazugehört.',
      outdoor: ['Lass dir von einem Erwachsenen drei Kräuter zeigen und riech an jedem.', 'Such einen schattigen, luftigen Platz. Dort würden Kräuter gut trocknen.', 'Frag einen Erwachsenen nach einem Kraut, das man essen kann, und koste ein Blatt.', 'Bind mit einem Grashalm drei Blumen zu einem winzigen Strauß.'],
      hands: ['Bind einen kleinen Strauß mit einem Faden und häng ihn kopfüber auf.', 'Leg ein Blatt zwischen zwei Seiten in ein dickes Buch und press es.', 'Mal einen Kräuterstrauß mit grünen, gelben und lila Tupfen.'],
      bild: 'Ein Holzgestell mit kopfüber hängenden Kräutersträußen, darunter ein Korb, daneben ein Tisch und ein Kind.' },
    { id: 'wk_so09c', sheet: 'wk_so09', name: 'Die Kamillenwiese', acc: 'die Kamillenwiese', to: 'zur Kamillenwiese', dat: 'der Kamillenwiese',
      unlock: 3, color: '#c2b46a', mix: { ieei: 4, raetsel: 3 },
      intro: 'Auf dieser Wiese blüht die Kamille wie lauter kleine Sonnen mit weißen Strahlen. Der Hase sitzt still dazwischen, und die Falter tanzen. Hier sortieren wir Wörter mit ie und ei und raten Rätsel von der Wiese.',
      introSay: 'Auf dieser Wiese blüht die Kamille wie lauter kleine Sonnen mit weißen Strahlen. Der Hase sitzt still dazwischen, und die Falter tanzen. Hier sortieren wir Wörter mit i e und e i und raten Rätsel von der Wiese.',
      outdoor: ['Such eine Blume mit weißen Blütenblättern und einer gelben Mitte.', 'Riech an einer Kamillenblüte. Riecht sie ein wenig nach Apfel?', 'Setz dich still an den Rand einer Wiese und warte, wer vorbeikommt.', 'Zähl die Schmetterlinge, die du heute siehst.'],
      hands: ['Pflück ein paar Blüten und leg daraus eine Sonne auf den Tisch.', 'Mal einen Hasen, der zwischen weißen Blumen sitzt.', 'Füll ein Säckchen mit getrockneten Blüten und leg es unter dein Kissen.'],
      bild: 'Eine Wiese voller Kamille und bunter Blumen, ein Hase sitzt dazwischen, zwei Schmetterlinge fliegen darüber.' },
    { id: 'wk_so09d', sheet: 'wk_so09', name: 'Die Kräuterhütte', acc: 'die Kräuterhütte', to: 'zur Kräuterhütte', dat: 'der Kräuterhütte',
      unlock: 5, color: '#7a6a52', mix: { rezept: 3, dialog: 3 },
      intro: 'In der kleinen Hütte am Waldrand wohnt die Kräuterfrau Agathe. Vor der Tür dampft der Teekessel, und im Korb liegen frische Blätter. Hier lesen wir Rezepte und hören, was Agathe mit den Kindern bespricht.',
      outdoor: ['Koch mit einem Erwachsenen einen Tee aus frischen Blättern.', 'Schau, welche Kräuter in einem Garten in deiner Nähe wachsen.', 'Such ein Blatt, das nach Zitrone riecht.', 'Setz dich vor die Tür und trink etwas Warmes ganz langsam.'],
      hands: ['Füll getrocknete Blüten in ein kleines Glas und mal ein Schild dafür.', 'Rühr einen Löffel Honig in einen warmen Tee und schau zu, wie er verschwindet.', 'Mal Agathes Hütte mit dem Kessel vor der Tür.'],
      bild: 'Eine kleine Holzhütte, vor der Tür ein Kessel mit grünem Tee und ein Korb voller Kräuter, daneben Lavendel und die Kräuterfrau.' }
  );

  /* ---- a: Die Kräuterspirale ---- */
  add('legen', 'wk_so09a', [
    { w: 'Tee', e: '🍵' }, { w: 'Dill', e: '🌿' }, { w: 'Rose', e: '🌹' }, { w: 'Hase', e: '🐇' }, { w: 'Son|ne', e: '☀️' }
  ], [
    { w: 'Min|ze', e: '🌿' }, { w: 'Stein' }, { w: 'Blu|me', e: '🌼' }, { w: 'Schne|cke', e: '🐌' }, { w: 'Er|de' }
  ], [
    { w: 'Ka|mil|le', e: '🌼', decoy: 'n' }, { w: 'La|ven|del', decoy: 'f' }, { w: 'Rin|gel|blu|me', e: '🏵️', decoy: 'k' },
    { w: 'Spi|ra|le', e: '🌀', decoy: 'b' }, { w: 'Kräu|ter|tee', e: '🍵', decoy: 'd' }
  ]);
  add('wortfamilie', 'wk_so09a', [
    { stamm: 'kraut', words: ['Kraut', 'Kräuter', 'Kräutertee', 'Kraft'], ok: [0, 1, 2], e: '🌿' },
    { stamm: 'stein', words: ['Stein', 'Steine', 'Kieselstein', 'Stern'], ok: [0, 1, 2] },
    { stamm: 'blum', words: ['Blume', 'Blumenwiese', 'Blut', 'Blümchen'], ok: [0, 1, 3], e: '🌼' },
    { stamm: 'sonn', words: ['Sohn', 'Sonne', 'sonnig', 'Sonnenhut'], ok: [1, 2, 3], e: '☀️' },
    { stamm: 'tee', words: ['Tee', 'Teekanne', 'Teig', 'Teetasse'], ok: [0, 1, 3], e: '🍵' }
  ], [
    { stamm: 'duft', words: ['Duft', 'duften', 'Durst', 'Rosenduft'], ok: [0, 1, 3] },
    { stamm: 'wachs', words: ['wachsen', 'gewachsen', 'waschen', 'Gewächs'], ok: [0, 1, 3] },
    { stamm: 'trock', words: ['trocken', 'Trommel', 'trocknen', 'Trockengestell'], ok: [0, 2, 3] },
    { stamm: 'garten', words: ['Karte', 'Garten', 'Gärtnerin', 'Kräutergarten'], ok: [1, 2, 3] },
    { stamm: 'pflück', words: ['pflücken', 'gepflückt', 'Pflückkorb', 'Pflaume'], ok: [0, 1, 2] }
  ], [
    { stamm: 'heil', words: ['heilen', 'Heilkraut', 'heiß', 'heilsam', 'Heilpflanze', 'Heimweg'], ok: [0, 1, 3, 4] },
    { stamm: 'bind', words: ['binden', 'Biene', 'Bindfaden', 'verbinden', 'bitten', 'Kranzbinderin'], ok: [0, 2, 3, 5] },
    { stamm: 'samen', words: ['Samen', 'sammeln', 'Samenkorn', 'Blumensamen', 'Salat', 'Samentüte'], ok: [0, 2, 3, 5] },
    { stamm: 'schatt', words: ['Schatten', 'schattig', 'Schatz', 'Baumschatten', 'Schaf', 'beschatten'], ok: [0, 1, 3, 5] },
    { stamm: 'blüh', words: ['blühen', 'blau', 'Blüte', 'verblüht', 'Brühe', 'Blütenstaub'], ok: [0, 2, 3, 5] }
  ]);

  /* ---- b: Die Kräutersträuße ---- */
  add('tu', 'wk_so09b', [
    { s: 'Tipp auf die Kamille.',
      things: [{ id: 'rose', e: '🌹', label: 'Rose' }, { id: 'kamille', e: '🌼', label: 'Kamille' }, { id: 'pilz', e: '🍄', label: 'Pilz' }], ans: { tap: 'kamille' } },
    { s: 'Leg die Minze in den Korb.',
      things: [{ id: 'minze', e: '🌿', label: 'Minze' }, { id: 'schuh', e: '👟', label: 'Schuh' }],
      targets: [{ id: 'hut', e: '👒', label: 'Hut' }, { id: 'korb', e: '🧺', label: 'Korb' }], ans: { drag: 'minze', to: 'korb' } },
    { s: 'Tipp auf die Biene.',
      things: [{ id: 'kaefer', e: '🐞', label: 'Käfer' }, { id: 'falter', e: '🦋', label: 'Falter' }, { id: 'biene', e: '🐝', label: 'Biene' }], ans: { tap: 'biene' } },
    { s: 'Leg die Rose auf den Teller.',
      things: [{ id: 'schnecke', e: '🐌', label: 'Schnecke' }, { id: 'rose', e: '🌹', label: 'Rose' }],
      targets: [{ id: 'teller', e: '🍽️', label: 'Teller' }, { id: 'korb', e: '🧺', label: 'Korb' }], ans: { drag: 'rose', to: 'teller' } },
    { s: 'Tipp auf den Strauß.',
      things: [{ id: 'strauss', e: '💐', label: 'Strauß' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'blatt', e: '🍃', label: 'Blatt' }], ans: { tap: 'strauss' } }
  ], [
    { s: 'Tipp auf die kleine Blume, nicht auf die große.',
      things: [{ id: 'gross', e: '🌼', label: 'Blume', size: 1.3 }, { id: 'hase', e: '🐇', label: 'Hase' }, { id: 'klein', e: '🌼', label: 'Blume', size: 0.7 }], ans: { tap: 'klein' } },
    { s: 'Bring die Schere zum Strauß.',
      things: [{ id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'schere', e: '✂️', label: 'Schere' }],
      targets: [{ id: 'strauss', e: '💐', label: 'Strauß' }, { id: 'hund', e: '🐕', label: 'Hund' }], ans: { drag: 'schere', to: 'strauss' } },
    { s: 'Der Hase hat Hunger. Gib ihm den Klee.',
      things: [{ id: 'klee', e: '☘️', label: 'Klee' }, { id: 'schere', e: '✂️', label: 'Schere' }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'hase', e: '🐇', label: 'Hase' }], ans: { drag: 'klee', to: 'hase' } },
    { s: 'Tipp auf die gelbe Blume.',
      things: [{ id: 'rose', e: '🌹', label: 'Rose' }, { id: 'kirsch', e: '🌸', label: 'Kirschblüte' }, { id: 'sonne', e: '🌻', label: 'Sonnenblume' }], ans: { tap: 'sonne' } },
    { s: 'Leg die Kamille in den Korb, nicht die Minze.',
      things: [{ id: 'minze', e: '🌿', label: 'Minze' }, { id: 'kamille', e: '🌼', label: 'Kamille' }],
      targets: [{ id: 'korb', e: '🧺', label: 'Korb' }, { id: 'hut', e: '👒', label: 'Hut' }], ans: { drag: 'kamille', to: 'korb' } }
  ], [
    { s: 'Die Sträuße sollen im Schatten trocknen. Bring den Strauß unter den Baum, nicht in die Sonne.',
      things: [{ id: 'strauss', e: '💐', label: 'Strauß' }, { id: 'korb', e: '🧺', label: 'Korb' }],
      targets: [{ id: 'sonne', e: '☀️', label: 'Sonne' }, { id: 'baum', e: '🌳', label: 'Baum' }], ans: { drag: 'strauss', to: 'baum' } },
    { s: 'Die Biene sucht Nektar. Im Pilz findet sie keinen. Zieh die Biene zur Blume.',
      things: [{ id: 'biene', e: '🐝', label: 'Biene' }, { id: 'schnecke', e: '🐌', label: 'Schnecke' }],
      targets: [{ id: 'pilz', e: '🍄', label: 'Pilz' }, { id: 'blume', e: '🌸', label: 'Blume' }], ans: { drag: 'biene', to: 'blume' } },
    { s: 'Für den Tee brauchen wir Minze. Leg sie in die Tasse, aber lass die Rose liegen.',
      things: [{ id: 'rose', e: '🌹', label: 'Rose' }, { id: 'minze', e: '🌿', label: 'Minze' }],
      targets: [{ id: 'tasse', e: '☕', label: 'Tasse' }, { id: 'korb', e: '🧺', label: 'Korb' }], ans: { drag: 'minze', to: 'tasse' } },
    { s: 'Drei Sträuße liegen bereit. Agathe möchte zuerst den größten aufhängen. Tipp ihn an.',
      things: [{ id: 'mittel', e: '💐', label: 'Strauß' }, { id: 'gross', e: '💐', label: 'Strauß', size: 1.3 }, { id: 'klein', e: '💐', label: 'Strauß', size: 0.7 }], ans: { tap: 'gross' } },
    { s: 'Die Schnecke frisst gern Salat. Im Kräuterbeet soll sie nicht bleiben. Bring sie zum Salat.',
      things: [{ id: 'kaefer', e: '🐞', label: 'Käfer' }, { id: 'schnecke', e: '🐌', label: 'Schnecke' }],
      targets: [{ id: 'beet', e: '🌿', label: 'Kräuterbeet' }, { id: 'salat', e: '🥬', label: 'Salat' }], ans: { drag: 'schnecke', to: 'salat' } }
  ]);
  add('raus', 'wk_so09b', [
    { words: ['Minze', 'Dill', 'Salbei', 'Hose'], odd: 3, why: 'Die anderen sind Kräuter.' },
    { words: ['Igel', 'Rose', 'Tulpe', 'Kamille'], odd: 0, why: 'Die anderen sind Blumen.' },
    { words: ['Hut', 'Schal', 'Tee', 'Hose'], odd: 2, why: 'Die anderen kann man anziehen.' },
    { words: ['Biene', 'Hase', 'Fliege', 'Hummel'], odd: 1, why: 'Die anderen können fliegen.' },
    { words: ['Nase', 'Ohr', 'Blatt', 'Mund'], odd: 2, why: 'Die anderen gehören zum Kopf.' }
  ], [
    { words: ['Schere', 'Faden', 'Korb', 'Wolke'], odd: 3, why: 'Die anderen brauchen wir beim Kräutersammeln.' },
    { words: ['riechen', 'schmecken', 'rennen', 'tasten'], odd: 2, why: 'Mit den anderen erkundet man Kräuter: mit Nase, Zunge und Fingern.' },
    { words: ['Brot', 'Tee', 'Saft', 'Milch'], odd: 0, why: 'Die anderen kann man trinken.' },
    { words: ['Sonne', 'Salbei', 'Regen', 'Wind'], odd: 1, why: 'Die anderen gehören zum Wetter.' },
    { words: ['Stiel', 'Blatt', 'Stuhl', 'Blüte'], odd: 2, why: 'Die anderen sind Teile einer Pflanze.' }
  ], [
    { words: ['Kamille', 'Gänseblümchen', 'Margerite', 'Brennnessel'], odd: 3, why: 'Die anderen haben weiße Blütenblätter und eine gelbe Mitte.' },
    { words: ['Pfefferminze', 'Fliegenpilz', 'Zitronenmelisse', 'Thymian'], odd: 1, why: 'Die anderen sind Kräuter für Tee. Der Fliegenpilz ist giftig.' },
    { words: ['schwimmen', 'pflücken', 'bündeln', 'trocknen'], odd: 0, why: 'Die anderen gehören zum Kräuterstrauß: pflücken, bündeln, trocknen.' },
    { words: ['Lavendel', 'Veilchen', 'Löwenzahn', 'Flieder'], odd: 2, why: 'Die anderen blühen lila. Der Löwenzahn blüht gelb.' },
    { words: ['Schmetterling', 'Hummel', 'Marienkäfer', 'Regenwurm'], odd: 3, why: 'Die anderen können fliegen. Der Regenwurm kriecht durch die Erde.' }
  ]);

  /* ---- c: Die Kamillenwiese ---- */
  add('ieei', 'wk_so09c', [
    { w: 'Wie|se' }, { w: 'Bie|ne' }, { w: 'Stiel' }, { w: 'weiß' }, { w: 'klein' }, { w: 'lei|se' }
  ], [
    { w: 'Ka|mil|len|wie|se' }, { w: 'rie|chen' }, { w: 'flie|gen' }, { w: 'Sal|bei' }, { w: 'hei|len' }, { w: 'zei|gen' }
  ], [
    { w: 'Wie|sen|schaum|kraut' }, { w: 'nie|sen' }, { w: 'Wie|sen|rand' }, { w: 'Heil|pflan|ze' }, { w: 'Breit|we|ge|rich' }, { w: 'ein|sam|meln' }
  ]);
  add('raetsel', 'wk_so09c', [
    { lines: ['Ich bin weiß und gelb.', 'Ich rieche nach Apfel.', 'Aus mir macht man Tee.'], opts: [{ t: 'Kamille', e: '🌼' }, { t: 'Rose', e: '🌹' }, { t: 'Pilz', e: '🍄' }], ok: 0 },
    { lines: ['Ich habe lange Ohren.', 'Ich hoppele über die Wiese.'], opts: [{ t: 'Igel', e: '🦔' }, { t: 'Hase', e: '🐇' }, { t: 'Kuh', e: '🐄' }], ok: 1 },
    { lines: ['Ich habe bunte Flügel.', 'Ich trinke aus Blüten.'], opts: [{ t: 'Schnecke', e: '🐌' }, { t: 'Maus', e: '🐭' }, { t: 'Schmetterling', e: '🦋' }], ok: 2 },
    { lines: ['Ich bin gelb und schwarz.', 'Ich summe.', 'Ich mache Honig.'], opts: [{ t: 'Käfer', e: '🐞' }, { t: 'Fisch', e: '🐟' }, { t: 'Biene', e: '🐝' }], ok: 2 },
    { lines: ['Ich bin grün und dünn.', 'Ich zirpe im Gras.'], opts: [{ t: 'Hase', e: '🐇' }, { t: 'Grille', e: '🦗' }, { t: 'Ente', e: '🦆' }], ok: 1 }
  ], [
    { lines: ['Ich wachse im Garten und auf der Wiese.', 'Meine Blätter duften frisch und kühl.', 'Man macht Tee aus mir.'], opts: [{ t: 'Minze', e: '🌿' }, { t: 'Kaktus', e: '🌵' }, { t: 'Kartoffel', e: '🥔' }], ok: 0 },
    { lines: ['Ich stehe am Tag hoch am Himmel.', 'Ich bin rund und gelb und mache alles warm.', 'Die Kamille sieht mir ein bisschen ähnlich.'], opts: [{ t: 'Mond', e: '🌙' }, { t: 'Sonne', e: '☀️' }, { t: 'Stern', e: '⭐' }], ok: 1 },
    { lines: ['Ich habe feine Härchen an den Blättern.', 'Wer mich anfasst, dem brennt die Haut.', 'Trotzdem kann man Tee aus mir kochen.'], opts: [{ t: 'Klee', e: '☘️' }, { t: 'Gänseblümchen', e: '🌼' }, { t: 'Brennnessel', e: '🌿' }], ok: 2 },
    { lines: ['Ich bin klein und weiß.', 'Ich wohne im Rasen und öffne mich am Morgen.', 'Kinder flechten Kränze aus mir.'], opts: [{ t: 'Gänseblümchen', e: '🌼' }, { t: 'Mohn', e: '🌺' }, { t: 'Löwenzahn', e: '🌻' }], ok: 0 },
    { lines: ['Ich bin ein Vogel und singe hoch in der Luft.', 'Mein Nest baue ich auf dem Boden der Wiese.'], opts: [{ t: 'Ente', e: '🦆' }, { t: 'Lerche', e: '🐦' }, { t: 'Eule', e: '🦉' }], ok: 1 }
  ], [
    { lines: ['Meine Blüten sind lila und stehen in langen Ähren.', 'Ich dufte so stark, dass man mich in Säckchen in den Schrank legt.', 'Dort vertreibe ich die Motten.'], opts: [{ t: 'Löwenzahn', e: '🌻' }, { t: 'Lavendel', e: '🌸' }, { t: 'Kamille', e: '🌼' }], ok: 1 },
    { lines: ['Ich bin ein Tier und schlafe am Tag.', 'In der Dämmerung flattere ich über die Wiese.', 'Beim Schlafen hänge ich mit dem Kopf nach unten.'], opts: [{ t: 'Fledermaus', e: '🦇' }, { t: 'Taube', e: '🕊️' }, { t: 'Hase', e: '🐇' }], ok: 0 },
    { lines: ['Meine Blüten sind orange wie kleine Sonnen.', 'Aus mir kocht man eine Salbe für wunde Haut.', 'In meinem Namen steckt ein Ring.'], opts: [{ t: 'Mohn', e: '🌺' }, { t: 'Veilchen', e: '🌸' }, { t: 'Ringelblume', e: '🏵️' }], ok: 2 },
    { lines: ['Ich wachse überall am Wegrand.', 'Meine Blätter sind lang und schmal wie Spitzen.', 'Mein Saft hilft, wenn eine Mücke gestochen hat.'], opts: [{ t: 'Sonnenblume', e: '🌻' }, { t: 'Spitzwegerich', e: '🌿' }, { t: 'Rose', e: '🌹' }], ok: 1 },
    { lines: ['Am Morgen glitzere ich auf jedem Halm.', 'Wenn die Sonne kommt, verschwinde ich.', 'Ich bin nass, aber ich falle nicht vom Himmel.'], opts: [{ t: 'Tau', e: '💧' }, { t: 'Schnee', e: '❄️' }, { t: 'Regen', e: '🌧️' }], ok: 0 }
  ]);

  /* ---- d: Die Kräuterhütte ---- */
  add('rezept', 'wk_so09d', [
    { title: 'Minztee', text: 'Wir brauchen Minze und Wasser.',
      things: [{ id: 'minze', e: '🌿', label: 'Minze' }, { id: 'brot', e: '🍞', label: 'Brot' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'ei', e: '🥚', label: 'Ei' }], need: ['minze', 'wasser'] },
    { title: 'Kräuterbrot', text: 'Wir brauchen Brot, Butter und Kräuter.',
      things: [{ id: 'honig', e: '🍯', label: 'Honig' }, { id: 'brot', e: '🍞', label: 'Brot' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'kraeuter', e: '🌿', label: 'Kräuter' }, { id: 'apfel', e: '🍎', label: 'Apfel' }], need: ['brot', 'butter', 'kraeuter'] },
    { title: 'Kamillentee', text: 'Wir brauchen Kamille und heißes Wasser.',
      things: [{ id: 'kamille', e: '🌼', label: 'Kamille' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'ei', e: '🥚', label: 'Ei' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffel' }], need: ['kamille', 'wasser'] },
    { title: 'Quark mit Schnittlauch', text: 'Wir brauchen Quark und Schnittlauch.',
      things: [{ id: 'beeren', e: '🍓', label: 'Beeren' }, { id: 'quark', e: '🥣', label: 'Quark' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'schnitt', e: '🌿', label: 'Schnittlauch' }, { id: 'apfel', e: '🍎', label: 'Apfel' }], need: ['quark', 'schnitt'] },
    { title: 'Salbeitee mit Honig', text: 'Wir brauchen Salbei, Wasser und Honig.',
      things: [{ id: 'salbei', e: '🌿', label: 'Salbei' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'brot', e: '🍞', label: 'Brot' }], need: ['salbei', 'wasser', 'honig'] }
  ], [
    { title: 'Kräuterquark', text: 'In den Quark rühren wir Schnittlauch, Petersilie und eine Prise Salz.',
      things: [{ id: 'quark', e: '🥣', label: 'Quark' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'schnitt', e: '🌿', label: 'Schnittlauch' }, { id: 'peter', e: '🌱', label: 'Petersilie' }, { id: 'beeren', e: '🍓', label: 'Beeren' }, { id: 'salz', e: '🧂', label: 'Salz' }], need: ['quark', 'schnitt', 'peter', 'salz'] },
    { title: 'Kräuterbutter', text: 'Wir mischen weiche Butter mit Kräutern und etwas Salz.',
      things: [{ id: 'honig', e: '🍯', label: 'Honig' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'kraeuter', e: '🌿', label: 'Kräuter' }, { id: 'salz', e: '🧂', label: 'Salz' }], need: ['butter', 'kraeuter', 'salz'] },
    { title: 'Melissenlimonade', text: 'In den Krug kommen Wasser, Zitrone, Melisse und ein Löffel Honig.',
      things: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'zitrone', e: '🍋', label: 'Zitrone' }, { id: 'melisse', e: '🌿', label: 'Melisse' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'honig', e: '🍯', label: 'Honig' }], need: ['wasser', 'zitrone', 'melisse', 'honig'] },
    { title: 'Blütenbrot', text: 'Auf das Brot streichen wir Butter. Obenauf legen wir Gänseblümchen.',
      things: [{ id: 'brot', e: '🍞', label: 'Brot' }, { id: 'wurst', e: '🌭', label: 'Würstchen' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'ei', e: '🥚', label: 'Ei' }, { id: 'blueten', e: '🌼', label: 'Gänseblümchen' }], need: ['brot', 'butter', 'blueten'] }
  ], [
    { title: 'Agathes Abendtee', text: 'Für den Abendtee nimmt Agathe Kamille, Melisse und eine Blüte Lavendel. Die Pfefferminze lässt sie weg, denn die macht munter.',
      things: [{ id: 'minze', e: '🌿', label: 'Pfefferminze' }, { id: 'kamille', e: '🌼', label: 'Kamille' }, { id: 'melisse', e: '🍃', label: 'Melisse' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'lavendel', e: '🌸', label: 'Lavendel' }, { id: 'salz', e: '🧂', label: 'Salz' }], need: ['kamille', 'melisse', 'lavendel'] },
    { title: 'Ringelblumensalbe', text: 'Agathe erwärmt Öl in einem Topf und gibt Ringelblumen hinein. Später rührt sie etwas Bienenwachs dazu, damit die Salbe fest wird.',
      things: [{ id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'oel', e: '🧴', label: 'Öl' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'blueten', e: '🏵️', label: 'Ringelblumen' }, { id: 'wachs', e: '🕯️', label: 'Bienenwachs' }, { id: 'mehl', e: '🌾', label: 'Mehl' }], need: ['oel', 'blueten', 'wachs'] },
    { title: 'Kräutersalz', text: 'Wir hacken Rosmarin, Thymian und Salbei ganz fein. Dann mischen wir sie mit grobem Salz und lassen alles trocknen. Zucker kommt nicht hinein.',
      things: [{ id: 'rosmarin', e: '🌿', label: 'Rosmarin' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'thymian', e: '🌱', label: 'Thymian' }, { id: 'salbei', e: '🍃', label: 'Salbei' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'salz', e: '🧂', label: 'Salz' }], need: ['rosmarin', 'thymian', 'salbei', 'salz'] },
    { title: 'Brennnesselsuppe', text: 'Mit Handschuhen pflücken wir junge Brennnesseln. Dazu kommen Kartoffeln, eine Zwiebel und Wasser in den Topf. Zum Schluss rühren wir einen Löffel Sahne hinein.',
      things: [{ id: 'nessel', e: '🌿', label: 'Brennnesseln' }, { id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }, { id: 'beeren', e: '🍓', label: 'Beeren' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebel' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'sahne', e: '🥛', label: 'Sahne' }], need: ['nessel', 'kartoffel', 'zwiebel', 'wasser', 'sahne'] }
  ]);
  add('dialog', 'wk_so09d', [
    { figs: [{ t: 'Kräuterfrau', e: '👵' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Was riecht hier so gut?', f: 1 }, { s: 'Das ist meine Minze.', f: 0 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Hase', e: '🐇' }], lines: [{ s: 'Hallo, Hase! Magst du Klee?', f: 0 }, { s: 'Ja, Klee ist mein Lieblingsessen!', f: 1 }] },
    { figs: [{ t: 'Kräuterfrau', e: '👵' }, { t: 'Biene', e: '🐝' }], lines: [{ s: 'Summ, summ, ich mag den Lavendel.', f: 1 }, { s: 'Dann flieg nur hin, kleine Biene.', f: 0 }] },
    { figs: [{ t: 'Marei', e: '👧' }, { t: 'Kräuterfrau', e: '👵' }], lines: [{ s: 'Agathe, ist der Tee schon heiß?', f: 0 }, { s: 'Ja, Marei, er dampft schon.', f: 1 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Mama', e: '👩' }], lines: [{ s: 'Mama, ich bringe dir Kamille.', f: 0 }, { s: 'Danke, mein Schatz!', f: 1 }] }
  ], [
    { figs: [{ t: 'Kräuterfrau', e: '👵' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Darf ich die Minze pflücken?', f: 1 }, { s: 'Ja, aber nur die oberen Blätter.', f: 0 }, { s: 'Dann wächst sie wieder nach, oder?', f: 1 }] },
    { figs: [{ t: 'Till', e: '👦' }, { t: 'Marei', e: '👧' }], lines: [{ s: 'Ich habe einen Strauß Kamille gebunden.', f: 0 }, { s: 'Zeig mal! Der ist schön geworden, Till.', f: 1 }, { s: 'Den schenke ich dir, Marei.', f: 0 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Opa', e: '👴' }], lines: [{ s: 'Opa, mein Hals kratzt so.', f: 0 }, { s: 'Dann koche ich dir einen Salbeitee.', f: 1 }, { s: 'Mit Honig, bitte!', f: 0 }] },
    { figs: [{ t: 'Kräuterfrau', e: '👵' }, { t: 'Schnecke', e: '🐌' }], lines: [{ s: 'Wer frisst denn meinen Salat?', f: 0 }, { s: 'Ich war es. Er war so schön grün.', f: 1 }, { s: 'Dann kriech bitte ein Beet weiter.', f: 0 }] },
    { figs: [{ t: 'Marei', e: '👧' }, { t: 'Kräuterfrau', e: '👵' }], lines: [{ s: 'Warum hängst du die Sträuße verkehrt herum auf?', f: 0 }, { s: 'So bleibt der Duft in den Blüten.', f: 1 }, { s: 'Das mache ich zu Hause auch so.', f: 0 }] }
  ], [
    { figs: [{ t: 'Kräuterfrau', e: '👵' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Riechst du den Unterschied zwischen Minze und Melisse?', f: 0 }, { s: 'Die Minze ist scharf und kühl, die Melisse riecht nach Zitrone.', f: 1 }, { s: 'Du hast eine feine Nase, mein Kind.', f: 0 }] },
    { figs: [{ t: 'Till', e: '👦' }, { t: 'Kräuterfrau', e: '👵' }, { t: 'Marei', e: '👧' }], lines: [{ s: 'Ich habe eine Brennnessel angefasst, und jetzt brennt meine Hand!', f: 0 }, { s: 'Reib ein Blatt Spitzwegerich darauf, das kühlt.', f: 1 }, { s: 'Ich habe welchen am Weg gesehen, Till. Ich hole ihn dir.', f: 2 }] },
    { figs: [{ t: 'Kräuterfrau', e: '👵' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Mitte August binde ich immer einen großen Kräuterbuschen.', f: 0 }, { s: 'Was machst du denn damit?', f: 1 }, { s: 'Ich trockne ihn und hänge ihn den ganzen Winter in die Stube.', f: 0 }, { s: 'Dann duftet die Stube nach Sommer, auch wenn es schneit.', f: 1 }] },
    { figs: [{ t: 'Biene', e: '🐝' }, { t: 'Schmetterling', e: '🦋' }], lines: [{ s: 'Ich sammle Nektar und trage ihn heim in den Stock.', f: 0 }, { s: 'Ich trinke nur ein wenig und flattere dann weiter.', f: 1 }, { s: 'Aus meinem Nektar wird im Stock süßer Honig.', f: 0 }, { s: 'Und meine bunten Flügel trocknen in der Sonne.', f: 1 }] },
    { figs: [{ t: 'Marei', e: '👧' }, { t: 'Kräuterfrau', e: '👵' }], lines: [{ s: 'Warum pflückst du nie die ganze Pflanze ab?', f: 0 }, { s: 'Ein Teil bleibt immer stehen, für die Bienen und für das nächste Jahr.', f: 1 }, { s: 'Dann blüht die Wiese im nächsten Sommer wieder so schön.', f: 0 }] }
  ]);

  C.story.push({ id: 'wk_so09k1', sheet: 'wk_so09', title: 'Die Kräuterkörbe', need: 0,
    text: 'Ende Juli ist es heiß, und die Luft über der Wiese flimmert. {name}, Marei und Till wandern zur Hütte der Kräuterfrau Agathe. Vor der Tür dampft ein Kessel, und es duftet nach Minze. Agathe gibt jedem Kind einen kleinen Korb. „Pflückt immer nur ein wenig von jeder Pflanze“, sagt sie, „dann bleibt genug für die Bienen.“ Till findet Salbei mit weichen, grauen Blättern. Marei pflückt Kamille, bis ihr Korb wie ein Apfel duftet.' });
  C.story.push({ id: 'wk_so09k2', sheet: 'wk_so09', title: 'Sträuße für den Winter', need: 4,
    text: 'Am Holzgestell binden die Kinder ihre Kräuter zu kleinen Sträußen. Agathe zeigt, wie man den Faden zweimal herumwickelt und fest verknotet. Dann hängen alle Sträuße kopfüber im Schatten, wie Glocken ohne Klang. „In ein paar Wochen raschelt ihr“, sagt {name} leise zu ihnen. Am Abend schenkt Agathe Marei eine getrocknete Kamillenblüte vom letzten Sommer. Sie ist klein und leicht und riecht noch immer nach Sonne. Zu Hause legt Marei sie behutsam ins Sommerglas, und Till schraubt den Deckel zu.' });
})(window.L = window.L || {});

/* ---- wk_so10.js ---- */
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

/* ---- wk_so11.js ---- */
/* Sommer, Woche 11 (10. – 16. August): Getreideernte und Strohpuppen.
 * Orte: Garben (silben, wfrage), Strohpuppen (wortleiter, genau), Dreschplatz (sortier, anlaut),
 * Mühle (weg, bild). Aufgaben-ids: <ort>_<form><stufe><nummer>; neue Aufgaben nur hinten anhängen.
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

  C.sheets.push({ id: 'wk_so11', name: 'Getreideernte und Strohpuppen', book: 'Sommer', season: 'sommer', week: 11, color: '#c9a24a' });
  C.wochen.wk_so11 = {
    thema: 'Getreideernte und Strohpuppen',
    gruss: 'Das Korn ist reif und golden. Diese Woche wird geerntet, und aus dem Stroh binden wir Puppen. Hörst du, wie die Ähren rascheln?',
    vorschau: 'Bald ist das Korn reif. Dann binden wir Garben und Puppen aus Stroh.',
    spruch: ['Golden wogt das Korn im Wind,', 'es neigt sich tief vor jedem Kind.', 'Aus Korn wird Mehl, aus Mehl wird Brot,', 'die Mühle mahlt im Abendrot.'],
    fund: { e: '🎎', t: 'Strohpüppchen' },
    szene: 'Goldener Erntetag im August: vorn das Stoppelfeld mit aufgestellten Garben, dem Bauern im Strohhut, einer Feldmaus und runden Strohballen, links zwei große Strohpuppen mit ausgebreiteten Armen und zwei Kinder, rechts der Dreschplatz mit Tuch, Garbe, Dreschflegeln und Kornsack, hinten die Windmühle mit Esel und einem Wagen voller Säcke.'
  };

  C.places.push(
    { id: 'wk_so11a', sheet: 'wk_so11', name: 'Die Garben', acc: 'die Garben', to: 'zu den Garben', dat: 'den Garben',
      unlock: 0, color: '#c0a050', mix: { silben: 4, wfrage: 3 },
      intro: 'Auf dem Stoppelfeld stehen die Garben aufrecht wie kleine Leute mit Gürteln aus Stroh. Der Bauer hat sie gebunden, und eine Feldmaus huscht zwischen den Halmen. Hier setzen wir Silben zusammen und suchen Antworten im Text.',
      outdoor: ['Geh vorsichtig über ein gemähtes Feld oder einen kurzen Rasen. Wie fühlen sich die Stoppeln an?', 'Such eine Ähre und zähl ihre Körner.', 'Leg ein Ohr an den Boden und hör, ob dort etwas krabbelt.', 'Schau, ob du am Feldrand eine Maus oder ein Mauseloch entdeckst.'],
      hands: ['Bind ein Bündel Halme mit einem Halm zu einer kleinen Garbe.', 'Reib eine Ähre zwischen den Händen, bis die Körner herausfallen.', 'Klatsch beim Gehen die Silben: Gar-be, Äh-re, Stop-pel-feld.'],
      bild: 'Ein Stoppelfeld mit aufgestellten Garben, der Bauer im Strohhut, eine Feldmaus und runde Strohballen.' },
    { id: 'wk_so11b', sheet: 'wk_so11', name: 'Die Strohpuppen', acc: 'die Strohpuppen', to: 'zu den Strohpuppen', dat: 'den Strohpuppen',
      unlock: 1, color: '#b8954a', mix: { wortleiter: 3, genau: 3 },
      intro: 'Aus Stroh und Bindfaden entstehen zwei große Puppen mit ausgebreiteten Armen. Sie bewachen das Feld bis zum Erntefest. Hier tauschen wir Buchstaben auf der Wortleiter und lesen ganz genau.',
      outdoor: ['Stell dich hin wie eine Strohpuppe: Arme weit auseinander, ganz still.', 'Sammle trockene Halme und Gräser für eine kleine Puppe.', 'Schau, welche Vögel auf einem Feld oder einer Wiese landen.', 'Lauf mit ausgebreiteten Armen gegen den Wind.'],
      hands: ['Bind aus Stroh oder Gras eine kleine Puppe mit Kopf und Armen.', 'Zieh deiner Puppe ein Kleid aus einem Stoffrest an.', 'Bind deiner Puppe einen roten Faden als Gürtel um.'],
      bild: 'Zwei große Strohpuppen mit ausgebreiteten Armen auf dem Feld, davor zwei Kinder und Garben.' },
    { id: 'wk_so11c', sheet: 'wk_so11', name: 'Der Dreschplatz', acc: 'den Dreschplatz', to: 'zum Dreschplatz', dat: 'dem Dreschplatz',
      unlock: 3, color: '#a88a5a', mix: { sortier: 3, anlaut: 4 },
      intro: 'Auf einem großen Tuch liegt eine Garbe. Mit dem Dreschflegel klopft der Bauer im Takt, und die Körner springen aus den Ähren. Hier sortieren wir in Körbe und hören genau hin: B oder P?',
      outdoor: ['Klopf mit zwei Stöcken einen Takt: eins, zwei, drei, eins, zwei, drei.', 'Such draußen Samen oder Körner: im Gras, an Blumen oder unter Bäumen.', 'Leg ein paar Körner und etwas Spreu auf die Hand und puste leise. Was fliegt fort?', 'Streu den Vögeln ein paar Körner hin und schau, wer kommt.'],
      hands: ['Füll ein kleines Säckchen mit Körnern und bind es fest zu.', 'Zerreib ein paar Körner mit einem Stein auf einem Brett zu Schrot.', 'Leg aus Körnern ein Muster auf ein Stück Pappe.'],
      bild: 'Ein Dreschplatz mit einem weißen Tuch, darauf eine Garbe und Körner, daneben ein Kornsack und zwei Leute mit Dreschflegeln.' },
    { id: 'wk_so11d', sheet: 'wk_so11', name: 'Die Mühle', acc: 'die Mühle', to: 'zur Mühle', dat: 'der Mühle',
      unlock: 5, color: '#9a7a5a', mix: { weg: 3, bild: 3 },
      intro: 'Hinten auf dem Hügel dreht die Windmühle ihre Flügel. Der Esel Grauchen zieht den Wagen mit den Säcken herauf, und die Müllerin Gesa wartet schon. Hier lesen wir, welchen Weg das Korn nimmt, und finden zu jedem Satz das passende Bild.',
      outdoor: ['Stell dich auf einen Hügel und dreh dich langsam wie ein Mühlenflügel.', 'Find heraus, aus welcher Richtung heute der Wind kommt.', 'Geh einen Weg bis zu einem Ziel und zähl, wie oft er sich gabelt.', 'Trag etwas Schweres ein Stück weit, so wie der Esel die Säcke.'],
      hands: ['Bau mit einem Erwachsenen ein Windrad aus Papier.', 'Zeichne eine Karte: Feld, Weg und Mühle.', 'Zerstoß ein paar Haferflocken in einer Schüssel zu feinem Mehl.'],
      bild: 'Eine helle Windmühle mit roter Kappe auf dem Hügel, davor ein Esel und ein Wagen mit Kornsäcken.' }
  );

  /* ---- a: Die Garben ---- */
  add('silben', 'wk_so11a', [
    { w: 'Gar|be', e: '🌾' }, { w: 'Äh|re' }, { w: 'Bau|er', e: '👨‍🌾' }, { w: 'Sen|se' }, { w: 'Hal|me' }
  ], [
    { w: 'Stop|pel|feld' }, { w: 'Feld|mäu|se', e: '🐭' }, { w: 'Wei|zen|korn' }, { w: 'Ern|te|zeit' }, { w: 'Stroh|bal|len' }
  ], [
    { w: 'Ge|trei|de|feld', decoy: 'trau' }, { w: 'Ern|te|wa|gen', decoy: 'ga' }, { w: 'Korn|blu|me', e: '🌼', decoy: 'bla' },
    { w: 'Ha|fer|gar|be', decoy: 'ber' }, { w: 'Feld|mäu|se|nest', decoy: 'mau' }
  ]);
  add('wfrage', 'wk_so11a', [
    { text: 'Das Korn ist reif. Es ist gelb wie Gold.', q: 'Was ist reif?', a: ['Korn'] },
    { text: 'Der Bauer bindet eine Garbe. Er nimmt dazu Stroh.', q: 'Was nimmt der Bauer dazu?', a: ['Stroh'] },
    { text: 'Eine Maus wohnt im Feld. Sie frisst Körner.', q: 'Was frisst die Maus?', a: ['Körner'] },
    { text: 'Marei hat einen Korb. Darin ist Brot.', q: 'Was ist im Korb?', a: ['Brot'] },
    { text: 'Am Feld steht ein Esel. Er heißt Grauchen.', q: 'Wie heißt der Esel?', a: ['Grauchen'] }
  ], [
    { text: 'Früher mähte man das Korn mit der Sense. Heute fährt eine große Maschine über das Feld.', q: 'Womit mähte man früher das Korn?', a: ['Sense'] },
    { text: 'Die Garben trocknen in der Sonne. Danach kommen sie in die Scheune.', q: 'Wohin kommen die Garben danach?', a: ['Scheune'] },
    { text: 'Die Feldmaus hat ihr Nest unter einer Garbe gebaut. Dort ist es warm und trocken.', q: 'Wo hat die Feldmaus ihr Nest gebaut?', a: ['Garbe'] },
    { text: 'Auf dem Feld wachsen Weizen, Roggen und Hafer. Der Hafer ist das Futter für die Pferde.', q: 'Was fressen die Pferde?', a: ['Hafer'] },
    { text: 'Mittags machen alle Pause unter der Eiche. Es gibt Brot, Käse und kalten Tee.', q: 'Wo machen alle Pause?', a: ['Eiche'] }
  ], [
    { text: 'Am Laurentiustag, dem zehnten August, fallen nachts viele Sternschnuppen. Die Leute nennen sie Laurentiustränen. Wer eine sieht, darf sich still etwas wünschen.', q: 'Wie nennen die Leute diese Sternschnuppen?', a: ['Laurentiustränen'] },
    { text: 'Die letzte Garbe auf dem Feld bindet man besonders schön. Manche schmücken sie mit Blumen und tragen sie singend zum Hof. Daraus entsteht die Strohpuppe für das Erntefest.', q: 'Was entsteht aus der letzten Garbe?', a: ['Strohpuppe'] },
    { text: 'Eine Ähre Weizen hat etwa vierzig Körner. Aus einem einzigen Korn, das man in die Erde legt, wachsen im nächsten Jahr neue Halme mit neuen Ähren.', q: 'Wie viele Körner hat eine Ähre etwa?', a: ['vierzig'] },
    { text: 'Nach der Ernte bleiben einige Ähren auf dem Feld liegen. Die Kinder und die Vögel dürfen sie auflesen. Das nennt man die Nachlese.', q: 'Wie nennt man das Auflesen der Ähren?', a: ['Nachlese'] },
    { text: 'Mitten im August, am Kräutertag, binden viele Familien einen Strauß aus Kräutern und Ähren. Sie hängen ihn in der Stube auf. Dort duftet er den ganzen Winter.', q: 'Wo hängen sie den Strauß auf?', a: ['Stube'] }
  ]);

  /* ---- b: Die Strohpuppen ---- */
  add('wortleiter', 'wk_so11b', [
    { start: { w: 'Puppe', e: '🎎' }, steps: [{ w: 'Suppe', e: '🍲' }] },
    { start: { w: 'Hase', e: '🐇' }, steps: [{ w: 'Nase', e: '👃' }, { w: 'Vase', e: '🏺' }] },
    { start: { w: 'Mais', e: '🌽' }, steps: [{ w: 'Maus', e: '🐭' }, { w: 'Haus', e: '🏠' }] },
    { start: { w: 'Hahn', e: '🐓' }, steps: [{ w: 'Kahn', e: '🛶' }, { w: 'Zahn', e: '🦷' }] },
    { start: { w: 'Mond', e: '🌙' }, steps: [{ w: 'Mund', e: '👄' }, { w: 'Hund', e: '🐕' }] }
  ], [
    { start: { w: 'Farbe', e: '🎨' }, steps: [{ w: 'Garbe', e: '🌾' }] },
    { start: { w: 'Brot', e: '🍞' }, steps: [{ w: 'Boot', e: '⛵' }] },
    { start: { w: 'Wurm', e: '🐛' }, steps: [{ w: 'Turm', e: '🏰' }] },
    { start: { w: 'Kater', e: '🐈' }, steps: [{ w: 'Vater', e: '👨' }] },
    { start: { w: 'Dach', e: '🏠' }, steps: [{ w: 'Bach', e: '🏞️' }, { w: 'Buch', e: '📖' }] }
  ], [
    { start: { w: 'Kind', e: '🧒' }, steps: [{ w: 'Rind', e: '🐄' }, { w: 'Ring', e: '💍' }] },
    { start: { w: 'Zelt', e: '⛺' }, steps: [{ w: 'Welt', e: '🌍' }] },
    { start: { w: 'Sand', e: '🏖️' }, steps: [{ w: 'Hand', e: '✋' }, { w: 'Hund', e: '🐕' }, { w: 'Mund', e: '👄' }] },
    { start: { w: 'Tee', e: '🍵' }, steps: [{ w: 'See', e: '🌊' }, { w: 'Fee', e: '🧚' }] },
    { start: { w: 'Rabe', e: '🐦' }, steps: [{ w: 'Wabe', e: '🍯' }, { w: 'Gabe', e: '🎁' }] }
  ]);
  add('genau', 'wk_so11b', [
    { ok: 'Die Puppe ist aus Stroh.', no: ['Die Suppe ist aus Stroh.', 'Die Puppe ist aus Stuhl.'] },
    { ok: 'Das Korn ist reif.', no: ['Das Horn ist reif.', 'Das Korn ist rief.'] },
    { ok: 'Die Maus frisst ein Korn.', no: ['Die Mais frisst ein Korn.', 'Die Maus frisst ein Horn.'] },
    { ok: 'Die Puppe hat zwei Arme.', no: ['Die Suppe hat zwei Arme.', 'Die Puppe hat zwei Arne.'] },
    { ok: 'Wir binden einen Kranz.', no: ['Wir binden einen Kran.', 'Wir bunden einen Kranz.'] }
  ], [
    { ok: 'Die Strohpuppe trägt einen roten Schal.', no: ['Die Strohpuppe trägt einen roten Schall.', 'Die Strohpuppe trägt einen roten Stahl.'] },
    { ok: 'Marei bindet die Arme mit Bindfaden fest.', no: ['Marei bindet die Arme mit Rindfaden fest.', 'Marei bindet die Arme mit Bindfaden fast.'] },
    { ok: 'Die Vögel landen auf dem Stoppelfeld.', no: ['Die Vögel landen auf dem Stoppelgeld.', 'Die Vögel lenden auf dem Stoppelfeld.'] },
    { ok: 'Die Puppe bekommt ein Kleid aus Leinen.', no: ['Die Puppe bekommt ein Kleid aus Linien.', 'Die Puppe bekommt ein Kleis aus Leinen.'] },
    { ok: 'Der Wind rauscht durch das Korn.', no: ['Der Wind rauscht durch das Horn.', 'Der Wind tauscht durch das Korn.'] }
  ], [
    { ok: 'Die Kinder stopfen den Kopf der Puppe mit Stroh aus.', no: ['Die Kinder stopfen den Topf der Puppe mit Stroh aus.', 'Die Kinder stupfen den Kopf der Puppe mit Stroh aus.'] },
    { ok: 'Am Erntefest tanzen alle um die geschmückte Strohpuppe.', no: ['Am Erntefest tanzen alle um die geschmückte Strohsuppe.', 'Am Erntefest tanken alle um die geschmückte Strohpuppe.'] },
    { ok: 'Die Garben trocknen in der heißen Augustsonne.', no: ['Die Garben trocknen in der leisen Augustsonne.', 'Die Garben trockenen in der heißen Augustsonne.'] },
    { ok: 'Aus der letzten Garbe binden wir eine Erntepuppe.', no: ['Aus der letzten Gabel binden wir eine Erntepuppe.', 'Aus der letzten Garbe binden wir eine Erntesuppe.'] },
    { ok: 'Die Strohpuppe hat einen Hut aus geflochtenem Stroh.', no: ['Die Strohpuppe hat einen Hut aus geflochtenem Floh.', 'Die Strohpuppe hat einen Hut aus gefochtenem Stroh.'] }
  ]);

  /* ---- c: Der Dreschplatz ---- */
  add('sortier', 'wk_so11c', [
    { cats: [{ t: 'Tier', e: '🐾' }, { t: 'Korn', e: '🌾' }],
      words: [{ w: 'Maus', c: 0 }, { w: 'Weizen', c: 1 }, { w: 'Hafer', c: 1 }, { w: 'Spatz', c: 0 }, { w: 'Roggen', c: 1 }, { w: 'Esel', c: 0 }] },
    { cats: [{ t: 'auf dem Feld', e: '🌾' }, { t: 'in der Küche', e: '🍳' }],
      words: [{ w: 'Garbe', c: 0 }, { w: 'Topf', c: 1 }, { w: 'Ähre', c: 0 }, { w: 'Löffel', c: 1 }, { w: 'Stoppeln', c: 0 }, { w: 'Teller', c: 1 }] },
    { cats: [{ t: 'fliegt', e: '🐦' }, { t: 'läuft', e: '🐾' }],
      words: [{ w: 'Spatz', c: 0 }, { w: 'Esel', c: 1 }, { w: 'Taube', c: 0 }, { w: 'Hund', c: 1 }, { w: 'Krähe', c: 0 }, { w: 'Maus', c: 1 }] },
    { cats: [{ t: 'gelb', e: '🌻' }, { t: 'blau', e: '💧' }],
      words: [{ w: 'Stroh', c: 0 }, { w: 'Himmel', c: 1 }, { w: 'Sonne', c: 0 }, { w: 'Kornblume', c: 1 }, { w: 'Butter', c: 0 }, { w: 'Pflaume', c: 1 }] },
    { cats: [{ t: 'Werkzeug', e: '🔨' }, { t: 'Essen', e: '🍞' }],
      words: [{ w: 'Sense', c: 0 }, { w: 'Brot', c: 1 }, { w: 'Rechen', c: 0 }, { w: 'Brei', c: 1 }, { w: 'Flegel', c: 0 }, { w: 'Kuchen', c: 1 }] }
  ], [
    { cats: [{ t: 'Getreide', e: '🌾' }, { t: 'Gemüse', e: '🥕' }],
      words: [{ w: 'Weizen', c: 0 }, { w: 'Karotte', c: 1 }, { w: 'Gerste', c: 0 }, { w: 'Bohne', c: 1 }, { w: 'Roggen', c: 0 }, { w: 'Kohl', c: 1 }, { w: 'Hafer', c: 0 }, { w: 'Gurke', c: 1 }] },
    { cats: [{ t: 'aus Korn', e: '🌾' }, { t: 'aus Milch', e: '🥛' }],
      words: [{ w: 'Mehl', c: 0 }, { w: 'Käse', c: 1 }, { w: 'Brot', c: 0 }, { w: 'Butter', c: 1 }, { w: 'Grieß', c: 0 }, { w: 'Quark', c: 1 }, { w: 'Haferflocken', c: 0 }, { w: 'Sahne', c: 1 }] },
    { cats: [{ t: 'vor der Ernte', e: '🌱' }, { t: 'nach der Ernte', e: '🌾' }],
      words: [{ w: 'blühen', c: 0 }, { w: 'dreschen', c: 1 }, { w: 'reifen', c: 0 }, { w: 'mahlen', c: 1 }, { w: 'wachsen', c: 0 }, { w: 'backen', c: 1 }] },
    { cats: [{ t: 'Mensch', e: '🧑' }, { t: 'Tier', e: '🐾' }],
      words: [{ w: 'Bauer', c: 0 }, { w: 'Esel', c: 1 }, { w: 'Müllerin', c: 0 }, { w: 'Pferd', c: 1 }, { w: 'Bäckerin', c: 0 }, { w: 'Feldmaus', c: 1 }, { w: 'Lerche', c: 1 }, { w: 'Schnitter', c: 0 }] },
    { cats: [{ t: 'leicht', e: '🎈' }, { t: 'schwer', e: '🐘' }],
      words: [{ w: 'Halm', c: 0 }, { w: 'Kornsack', c: 1 }, { w: 'Feder', c: 0 }, { w: 'Mühlstein', c: 1 }, { w: 'Spreu', c: 0 }, { w: 'Erntewagen', c: 1 }] }
  ], [
    { cats: [{ t: 'Feld', e: '🌾' }, { t: 'Mühle', e: '⚙️' }, { t: 'Backstube', e: '🍞' }],
      words: [{ w: 'Garbe', c: 0 }, { w: 'Mühlstein', c: 1 }, { w: 'Backofen', c: 2 }, { w: 'Stoppeln', c: 0 }, { w: 'Mehlsack', c: 1 }, { w: 'Teig', c: 2 }, { w: 'Windflügel', c: 1 }, { w: 'Brotschieber', c: 2 }] },
    { cats: [{ t: 'Frühling', e: '🌱' }, { t: 'Sommer', e: '☀️' }, { t: 'Herbst', e: '🍂' }],
      words: [{ w: 'Krokus', c: 0 }, { w: 'Getreideernte', c: 1 }, { w: 'Apfelernte', c: 2 }, { w: 'Kirschblüte', c: 0 }, { w: 'Badesee', c: 1 }, { w: 'Drachenwind', c: 2 }, { w: 'Heuernte', c: 1 }, { w: 'Kastanie', c: 2 }] },
    { cats: [{ t: 'sehen', e: '👀' }, { t: 'hören', e: '👂' }, { t: 'riechen', e: '👃' }],
      words: [{ w: 'Regenbogen', c: 0 }, { w: 'Donner', c: 1 }, { w: 'Brotduft', c: 2 }, { w: 'Sternschnuppe', c: 0 }, { w: 'Grillenzirpen', c: 1 }, { w: 'Lindenblütenduft', c: 2 }, { w: 'Glühwürmchen', c: 0 }, { w: 'Dreschflegeltakt', c: 1 }] },
    { cats: [{ t: 'aus Korn', e: '🌾' }, { t: 'aus Stroh', e: '👒' }, { t: 'aus Holz', e: '🌳' }],
      words: [{ w: 'Mehl', c: 0 }, { w: 'Strohhut', c: 1 }, { w: 'Leiterwagen', c: 2 }, { w: 'Haferbrei', c: 0 }, { w: 'Strohpuppe', c: 1 }, { w: 'Holzrechen', c: 2 }, { w: 'Brot', c: 0 }, { w: 'Bienenkorb', c: 1 }] }
  ]);
  add('anlaut', 'wk_so11c', [
    { w: 'Bau|er', e: '👨‍🌾' }, { w: 'Pup|pe', e: '🎎' }, { w: 'But|ter', e: '🧈' }, { w: 'Pilz', e: '🍄' }, { w: 'Be|sen', e: '🧹' }, { w: 'Po|ny', e: '🐴' }
  ], [
    { w: 'Brot', e: '🍞' }, { w: 'Bre|zel', e: '🥨' }, { w: 'Pferd', e: '🐎' }, { w: 'Pfan|ne', e: '🍳' }, { w: 'Blu|me', e: '🌼' }, { w: 'Pflan|ze', e: '🌱' }
  ], [
    { s: 'Der _auer bindet die Garben.', w: 'Bauer' },
    { s: 'Die _uppe trägt einen Hut.', w: 'Puppe' },
    { s: 'Aus Mehl backen wir _rot.', w: 'Brot' },
    { s: 'Das _ferd zieht den Wagen.', w: 'Pferd' },
    { s: 'Im Schatten machen wir eine _ause.', w: 'Pause' },
    { s: 'Der _äcker holt das Mehl ab.', w: 'Bäcker' }
  ]);

  /* ---- d: Die Mühle ---- */
  add('weg', 'wk_so11d', [
    { text: 'Geh zum Feld. Dann geh zur Mühle.',
      marks: [{ id: 'feld', e: '🌾', label: 'Feld' }, { id: 'haus', e: '🏠', label: 'Haus' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'teich', e: '🦆', label: 'Teich' }], order: ['feld', 'muehle'] },
    { text: 'Lauf zum Esel. Dann lauf zum Wagen.',
      marks: [{ id: 'baum', e: '🌳', label: 'Baum' }, { id: 'esel', e: '🐴', label: 'Esel' }, { id: 'hund', e: '🐕', label: 'Hund' }, { id: 'wagen', e: '🛒', label: 'Wagen' }], order: ['esel', 'wagen'] },
    { text: 'Geh zur Maus. Dann geh zum Korn.',
      marks: [{ id: 'hut', e: '👒', label: 'Hut' }, { id: 'korn', e: '🌾', label: 'Korn' }, { id: 'maus', e: '🐭', label: 'Maus' }, { id: 'haus', e: '🏠', label: 'Haus' }], order: ['maus', 'korn'] },
    { text: 'Hol den Sack. Bring ihn zur Mühle.',
      marks: [{ id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'sack', e: '💰', label: 'Sack' }, { id: 'baum', e: '🌳', label: 'Baum' }, { id: 'bach', e: '🏞️', label: 'Bach' }], order: ['sack', 'muehle'] }
  ], [
    { text: 'Fahr erst zum Feld, dann zur Mühle und dann zum Bäcker.',
      marks: [{ id: 'feld', e: '🌾', label: 'Feld' }, { id: 'kirche', e: '⛪', label: 'Kirche' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'baecker', e: '🥨', label: 'Bäcker' }, { id: 'teich', e: '🦆', label: 'Teich' }], order: ['feld', 'muehle', 'baecker'] },
    { text: 'Der Esel holt die Säcke am Feld. Dann trinkt er am Brunnen und geht zur Mühle.',
      marks: [{ id: 'brunnen', e: '⛲', label: 'Brunnen' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'stall', e: '🐴', label: 'Stall' }, { id: 'feld', e: '🌾', label: 'Feld' }, { id: 'linde', e: '🌳', label: 'Linde' }], order: ['feld', 'brunnen', 'muehle'] },
    { text: 'Geh über die Brücke. Dann geh am Feld vorbei bis zur Eiche.',
      marks: [{ id: 'haus', e: '🏠', label: 'Haus' }, { id: 'bruecke', e: '🌉', label: 'Brücke' }, { id: 'feld', e: '🌾', label: 'Feld' }, { id: 'eiche', e: '🌳', label: 'Eiche' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }], order: ['bruecke', 'feld', 'eiche'] },
    { text: 'Die Maus läuft zur Garbe, dann zum Sack und schnell zurück ins Loch.',
      marks: [{ id: 'garbe', e: '🌾', label: 'Garbe' }, { id: 'katze', e: '🐈', label: 'Katze' }, { id: 'sack', e: '💰', label: 'Sack' }, { id: 'loch', e: '🕳️', label: 'Loch' }, { id: 'wagen', e: '🛒', label: 'Wagen' }], order: ['garbe', 'sack', 'loch'] }
  ], [
    { text: 'Das Korn kommt vom Feld. Bevor es in die Mühle darf, wird es auf dem Dreschplatz gedroschen. Das Stroh bleibt dort, aber die Körner wandern weiter.',
      marks: [{ id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'feld', e: '🌾', label: 'Feld' }, { id: 'baecker', e: '🥨', label: 'Bäcker' }, { id: 'dresch', e: '🔨', label: 'Dreschplatz' }, { id: 'teich', e: '🦆', label: 'Teich' }], order: ['feld', 'dresch', 'muehle'] },
    { text: 'Gesa schickt das Mehl nicht gleich zur Bäckerei. Zuerst bringt der Esel es von der Mühle in die Scheune, damit es trocken bleibt. Am Morgen geht es dann ins Dorf zur Bäckerei.',
      marks: [{ id: 'scheune', e: '🏚️', label: 'Scheune' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'feld', e: '🌾', label: 'Feld' }, { id: 'baecker', e: '🥨', label: 'Bäckerei' }, { id: 'brunnen', e: '⛲', label: 'Brunnen' }], order: ['muehle', 'scheune', 'baecker'] },
    { text: 'Marei sucht den Esel. Sie schaut zuerst an der Mühle nach, dann am Brunnen. Gefunden hat sie ihn schließlich auf der Weide hinter dem Stall.',
      marks: [{ id: 'weide', e: '🌿', label: 'Weide' }, { id: 'brunnen', e: '⛲', label: 'Brunnen' }, { id: 'stall', e: '🐴', label: 'Stall' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'feld', e: '🌾', label: 'Feld' }], order: ['muehle', 'brunnen', 'weide'] },
    { text: 'Geh nicht den steilen Weg über den Hügel. Nimm lieber den Weg am Bach entlang bis zur Brücke. Von dort siehst du schon die Mühle.',
      marks: [{ id: 'huegel', e: '⛰️', label: 'Hügel' }, { id: 'muehle', e: '⚙️', label: 'Mühle' }, { id: 'bach', e: '🏞️', label: 'Bach' }, { id: 'wald', e: '🌲', label: 'Wald' }, { id: 'bruecke', e: '🌉', label: 'Brücke' }], order: ['bach', 'bruecke', 'muehle'] }
  ]);
  add('bild', 'wk_so11d', [
    { s: 'Der Esel trägt einen Sack.', opts: ['🐴💰', '🐕💰', '🐴🍎'], ok: 0 },
    { s: 'Der Wind weht.', opts: ['☀️', '🌧️', '🌬️'], ok: 2 },
    { s: 'Die Maus frisst Korn.', opts: ['🐈🌾', '🐭🌾', '🐭🧀'], ok: 1 },
    { s: 'Die Sonne scheint auf das Feld.', opts: ['☀️🌾', '🌙🌾', '☀️🌊'], ok: 0 },
    { s: 'Zwei Mäuse sind im Korn.', opts: ['🐭🌾', '🐭🐭🍞', '🐭🐭🌾'], ok: 2 }
  ], [
    { s: 'Aus dem Korn wird Mehl, aus dem Mehl wird Brot.', opts: ['🍇🍞', '🌾🍞', '🌾🍎'], ok: 1 },
    { s: 'Der Esel zieht den Wagen den Hügel hinauf.', opts: ['🐴🛒⛰️', '🐕🛒⛰️', '🐴🛒🌊'], ok: 0 },
    { s: 'Am Abend geht die Sonne hinter der Mühle unter.', opts: ['🌧️', '❄️', '🌅'], ok: 2 },
    { s: 'Eine Taube sitzt auf dem Dach der Mühle.', opts: ['🦆🏠', '🕊️🏠', '🕊️🌳'], ok: 1 },
    { s: 'Die Bäckerin holt das Brot aus dem Ofen.', opts: ['👩‍🍳🍞', '👩‍🌾🌽', '👩‍🍳🎂'], ok: 0 }
  ], [
    { s: 'Heute weht kein Wind. Die Flügel der Mühle stehen still, und die Müllerin trinkt in der Sonne Tee.', opts: ['🌬️☕', '☀️☕', '🌧️🍞'], ok: 1 },
    { s: 'Der Esel bekommt nach der Arbeit keine Möhre, sondern einen Apfel.', opts: ['🐴🥕', '🐕🍎', '🐴🍎'], ok: 2 },
    { s: 'Die Säcke sind voll mit Mehl. Der Wagen ist so schwer, dass zwei Esel ziehen müssen.', opts: ['🐴💰', '🐴🐴💰', '🐴🐴🍎'], ok: 1 },
    { s: 'Es beginnt zu regnen. Schnell bringen die Kinder die Garben unter das Dach.', opts: ['🌧️🌾🏠', '☀️🌾🏠', '🌧️🍎🏠'], ok: 0 },
    { s: 'Am Abend sitzt eine Eule auf dem Mühlenflügel. Der Mond steht schon am Himmel.', opts: ['🦉☀️', '🦉🌙', '🐦🌙'], ok: 1 }
  ]);

  C.story.push({ id: 'wk_so11k1', sheet: 'wk_so11', title: 'Die letzte Garbe', need: 0,
    text: 'Mitten im August stehen die Garben auf dem Stoppelfeld wie kleine goldene Leute. {name}, Marei und Till helfen beim Aufstellen, immer zwei Garben gegeneinander. Unter einer Garbe huscht eine Feldmaus hervor und schaut erschrocken. „Keine Angst“, flüstert Marei, „ein paar Ähren bleiben für dich liegen.“ Die allerletzte Garbe bindet Bäuerin Hanne ganz besonders schön. Sie legt sie den Kindern in die Arme und sagt: „Daraus wird eure Erntepuppe.“' });
  C.story.push({ id: 'wk_so11k2', sheet: 'wk_so11', title: 'Die Erntepuppe', need: 4,
    text: 'Am Feldrand binden die Kinder aus der letzten Garbe eine Puppe mit Kopf und ausgebreiteten Armen. Till gibt ihr seinen alten Strohhut, und Marei bindet ihr einen roten Faden als Gürtel um. {name} findet, dass sie aussieht, als wolle sie das ganze Feld umarmen. Am Abend tragen alle die Puppe singend hinauf zur Mühle, und Grauchen trottet hinterher. Dort darf sie bei der Müllerin Gesa wohnen, bis im Herbst das Erntedankfest kommt. Aus den übrigen Halmen bindet Marei noch ein winziges Strohpüppchen, nicht größer als ein Finger. Das kommt ins Sommerglas, und wenn man das Glas dreht, raschelt es leise.' });
})(window.L = window.L || {});

/* ---- wk_so12.js ---- */
/* Sommer, Woche 12 (17. – 23. August): Sternschnuppennacht.
 * Orte: Sternendecke (vers, echo), Fernrohr (wortbild, dialog), Wunschstein (paare, wortfamilie),
 * Nachtzelt (praep, treppe). Aufgaben-ids: <ort>_<form><stufe><nummer>; neue Aufgaben nur hinten anhängen.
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

  C.sheets.push({ id: 'wk_so12', name: 'Sternschnuppennacht', book: 'Sommer', season: 'sommer', week: 12, color: '#3e5a8a' });
  C.wochen.wk_so12 = {
    thema: 'Sternschnuppennacht',
    gruss: 'Die Nächte im August sind warm und klar. Diese Woche bleiben wir lange auf und schauen nach Sternschnuppen. Hast du schon einen Wunsch?',
    vorschau: 'Bald kommen die Sternschnuppennächte. Dann liegen wir auf einer Decke und schauen nach oben.',
    spruch: ['Der Himmel ist so tief und klar,', 'die Sterne leuchten wunderbar.', 'Fällt einer still durch Nacht und Raum,', 'so schenk ich ihm den schönsten Traum.'],
    fund: { e: '💎', t: 'Wunschstein' },
    szene: 'Klare Augustnacht unter goldenen Sternen: vorn eine blaue Decke mit drei Leuten, einem Hund, einer Laterne und einem Igel, rechts der alte Sternengucker mit seinem Fernrohr und einem offenen Buch, links der Wunschstein mit einem Bergkristall, einem leuchtenden Stern und einer Eule, oben das weiße Zelt mit Laterne und kleinem Lagerfeuer, dazwischen schweben Glühwürmchen.'
  };

  C.places.push(
    { id: 'wk_so12a', sheet: 'wk_so12', name: 'Die Sternendecke', acc: 'die Sternendecke', to: 'zur Sternendecke', dat: 'der Sternendecke',
      unlock: 0, color: '#4a6a9a', mix: { vers: 4, echo: 2 },
      intro: 'Auf der Wiese liegt eine große blaue Decke. Darauf liegen alle auf dem Rücken und schauen in den Himmel. Der Hund schnauft leise, und die Laterne glimmt. Hier ergänzen wir Verse und lesen Nachtgedichte laut.',
      outdoor: ['Leg dich am Abend auf eine Decke und schau, welcher Stern als Erstes leuchtet.', 'Hör in der Dämmerung, welche Tiere jetzt wach werden.', 'Zähl die Sterne, die du heute Abend siehst, bis zehn.', 'Geh mit einem Erwachsenen im Dunkeln ein Stück ohne Lampe und lass die Augen sich gewöhnen.'],
      hands: ['Stich mit einer Nadel kleine Löcher in schwarzes Papier und halte es vor eine Lampe.', 'Falte aus goldenem Papier einen Stern.', 'Mal den Nachthimmel mit dunkelblauer Farbe und tupf gelbe Sterne darauf.'],
      bild: 'Eine blaue Decke im Gras, darauf drei Leute und ein Hund, daneben eine Laterne und ein Igel.' },
    { id: 'wk_so12b', sheet: 'wk_so12', name: 'Das Fernrohr', acc: 'das Fernrohr', to: 'zum Fernrohr', dat: 'dem Fernrohr',
      unlock: 1, color: '#5a6a8a', mix: { wortbild: 3, dialog: 3 },
      intro: 'Am Rand der Wiese steht der alte Anselm mit seinem Fernrohr aus Messing. Neben ihm liegt ein Buch mit Sternbildern. Wer hindurchschaut, sieht die Berge auf dem Mond. Hier lesen wir so genau wie durch ein Fernrohr und hören, was Anselm und die Kinder sich erzählen.',
      outdoor: ['Roll ein Blatt Papier zu einem Rohr und schau hindurch. Was siehst du?', 'Such am Abend den Mond. Welche Form hat er heute?', 'Schau durch ein Fernglas, wenn es eines gibt, auf einen fernen Baum.', 'Such am Himmel ein helles Licht, das nicht flackert. Das könnte ein Planet sein.'],
      hands: ['Bau aus einer Papprolle ein Fernrohr und mal es an.', 'Zeichne den Mond so, wie du ihn heute siehst.', 'Leg aus sieben Knöpfen den Großen Wagen auf den Tisch.'],
      bild: 'Ein Fernrohr aus Messing auf drei Beinen, daneben der alte Sternengucker mit blauer Mütze, ein Kind und ein aufgeschlagenes Buch, im Hintergrund eine Eule.' },
    { id: 'wk_so12c', sheet: 'wk_so12', name: 'Der Wunschstein', acc: 'den Wunschstein', to: 'zum Wunschstein', dat: 'dem Wunschstein',
      unlock: 3, color: '#8a8aa8', mix: { paare: 3, wortfamilie: 3 },
      intro: 'Mitten auf der Wiese liegt ein heller Stein, in dem ein Kristall funkelt. Man erzählt sich, wer ihn in einer Sternschnuppennacht berührt, darf sich etwas wünschen. Glühwürmchen schweben darum herum, und die Eule schaut zu. Hier finden wir Paare und ganze Wörterfamilien.',
      outdoor: ['Such einen besonderen Stein und halte ihn in der warmen Hand.', 'Schau, ob du in der Dämmerung ein Glühwürmchen oder einen leuchtenden Punkt siehst.', 'Flüstere einem Baum ein Geheimnis zu.', 'Leg draußen drei Steine zu einem Dreieck und setz dich in die Mitte.'],
      hands: ['Mal einen Stein mit Wasserfarbe an und schenk ihn jemandem.', 'Schreib einen Wunsch auf einen Zettel, falte ihn klein und heb ihn gut auf.', 'Leg aus glitzernden Dingen einen Stern auf den Tisch.'],
      bild: 'Ein heller Stein mit einem Bergkristall auf der Wiese, darüber ein leuchtender Stern, Glühwürmchen, ein Kind und eine Eule.' },
    { id: 'wk_so12d', sheet: 'wk_so12', name: 'Das Nachtzelt', acc: 'das Nachtzelt', to: 'zum Nachtzelt', dat: 'dem Nachtzelt',
      unlock: 5, color: '#6a5a4a', mix: { praep: 3, treppe: 3 },
      intro: 'Oben am Waldrand steht ein weißes Zelt. Vor dem Eingang hängt eine Laterne, und daneben knistert ein kleines Feuer im Steinkreis. Hier schlafen heute die Kinder. Wo liegt was? Und wie wächst ein Satz Stufe für Stufe?',
      outdoor: ['Bau aus einer Decke und zwei Stühlen ein Zelt im Garten oder im Zimmer.', 'Sammle trockene Zweige für ein Feuer, das ein Erwachsener anzündet.', 'Leg einen Kreis aus Steinen, so wie um ein Lagerfeuer.', 'Lausch im Dunkeln vor der Tür: Was hörst du alles?'],
      hands: ['Falte aus Papier ein kleines Zelt und stell eine Figur hinein.', 'Bastle aus einem Glas und Transparentpapier eine Laterne.', 'Mal ein Zelt unter einem Himmel voller Sterne.'],
      bild: 'Ein weißes Zelt mit Laterne am Eingang, daneben ein kleines Lagerfeuer im Steinkreis, ein Kind und Bäume unter dem Sternenhimmel.' }
  );

  /* ---- a: Die Sternendecke ---- */
  add('vers', 'wk_so12a', [
    { lines: ['Der Stern ist hell,', 'er fällt ganz _.'], ok: 'schnell', no: ['still', 'tief'] },
    { lines: ['Die Nacht ist da,', 'der Mond ist _.'], ok: 'nah', no: ['rund', 'hell'] },
    { lines: ['Ich sehe den Mond,', 'der oben _.'], ok: 'wohnt', no: ['steht', 'liegt'] },
    { lines: ['Der Hund liegt hier', 'ganz nah bei _.'], ok: 'mir', no: ['uns', 'dem'] },
    { lines: ['Die Eule ruft', 'hoch in der _.'], ok: 'Luft', no: ['Nacht', 'Eiche'] }
  ], [
    { lines: ['Ein Stern fällt still vom Himmelszelt,', 'er fliegt weit fort in alle _.'], ok: 'Welt', no: ['Ferne', 'Nacht'] },
    { lines: ['Die Laterne glimmt so sacht', 'in der warmen _.'], ok: 'Sommernacht', no: ['Dunkelheit', 'Abendzeit'] },
    { lines: ['Wir zählen Sterne, eins, zwei, drei,', 'und bald ist schon die Nacht _.'], ok: 'vorbei', no: ['vergangen', 'um'] },
    { lines: ['Der Igel tippelt durch das Gras,', 'er sucht sich Käfer, das macht _.'], ok: 'Spaß', no: ['Freude', 'froh'] },
    { lines: ['Die Milchstraße ist hell und weit,', 'sie trägt ein glitzerndes _.'], ok: 'Kleid', no: ['Tuch', 'Licht'] }
  ], [
    { lines: ['Ich lieg im Gras und schau hinauf,', 'da geht ein kleines Leuchten auf.', 'Es zieht ganz still und schnell vorbei,', 'ich wünsche mir, dass Frieden _.'], ok: 'sei', no: ['bleibt', 'kommt'] },
    { lines: ['Die Grillen zirpen in der Nacht,', 'der Mond hat sich schon aufgemacht.', 'Er wandert über Wald und Feld', 'und leuchtet still für alle _.'], ok: 'Welt', no: ['Menschen', 'Tiere'] },
    { lines: ['Der Hund hebt seine Nase hoch,', 'er schnuppert lang und schnuppert noch.', 'Er riecht den Wind, er riecht das Heu', 'und bleibt bei uns, ganz still und _.'], ok: 'treu', no: ['müde', 'brav'] },
    { lines: ['Die Glühwürmchen, sie fliegen sacht', 'wie kleine Lichter durch die Nacht.', 'Sie tanzen um das Zelt herum', 'und sagen nichts, sie bleiben _.'], ok: 'stumm', no: ['still', 'leise'] },
    { lines: ['Die Nacht ist lang, die Nacht ist blau,', 'auf allen Gräsern liegt schon Tau.', 'Die Sterne werden blass und klein,', 'gleich kommt der helle _.'], ok: 'Sonnenschein', no: ['Morgen', 'Tag'] }
  ]);
  add('echo', 'wk_so12a', [
    { title: 'Der Abend', text: 'Die Sonne ist weg. Der Himmel wird blau. Ein Stern geht auf.' },
    { title: 'Auf der Decke', text: 'Wir liegen im Gras. Der Hund liegt bei uns. Alle sind still.' },
    { title: 'Der Mond', text: 'Der Mond ist rund. Er ist hell und gelb. Er schaut zu uns her.' },
    { title: 'Ein Wunsch', text: 'Da fällt ein Stern! Ich mache die Augen zu. Ich wünsche mir was.' }
  ], [
    { title: 'Sternschnuppen', text: 'Im August fallen viele Sternschnuppen. Sie ziehen eine helle Spur über den Himmel. Wer eine sieht, darf sich still etwas wünschen.' },
    { title: 'Die Laterne', text: 'Die Laterne steht neben der Decke. Ihr Licht ist warm und klein. Sie leuchtet uns später den Weg nach Hause.' },
    { title: 'Der Igel', text: 'Im Dunkeln raschelt es im Gras. Ein Igel sucht nach Käfern. Er schnauft und tippelt weiter.' },
    { title: 'Gute Nacht', text: 'Gute Nacht, ihr Sterne. Gute Nacht, du Mond. Gute Nacht, du Wiese, in der der Igel wohnt.' }
  ], [
    { title: 'Die Milchstraße', text: 'Wenn die Nacht ganz dunkel ist, sieht man ein helles Band am Himmel. Das ist die Milchstraße. Sie besteht aus unzählig vielen Sternen, die so weit weg sind, dass ihr Licht zusammenfließt.' },
    { title: 'Was Sternschnuppen sind', text: 'Eine Sternschnuppe ist gar kein Stern. Es ist ein winziges Steinchen aus dem Weltall, oft kleiner als ein Sandkorn. Wenn es durch die Luft saust, glüht es auf und leuchtet für einen Augenblick.' },
    { title: 'Abendlied', text: 'Still wird es auf der Wiese. Die Vögel sitzen in ihren Nestern, die Blumen haben sich geschlossen. Nur die Grillen singen noch, und über uns gehen die Sterne auf, einer nach dem anderen.' },
    { title: 'Der Große Wagen', text: 'Sieben helle Sterne bilden am Himmel einen Wagen mit einer langen Deichsel. Man nennt ihn den Großen Wagen. Die ganze Nacht dreht er sich langsam um den Polarstern.' }
  ]);

  /* ---- b: Das Fernrohr ---- */
  add('wortbild', 'wk_so12b', [
    { w: 'Stern', opts: ['Stern', 'Sterm', 'Strn'], e: '⭐' },
    { w: 'Mond', opts: ['Mont', 'Mond', 'Mohnd'], e: '🌙' },
    { w: 'Nacht', opts: ['Nacnt', 'Nachd', 'Nacht'], e: '🌃' },
    { w: 'Eule', opts: ['Eule', 'Euhle', 'Oile'], e: '🦉' },
    { w: 'Hund', opts: ['Hunt', 'Hund', 'Hundt'], e: '🐕' }
  ], [
    { w: 'Fernrohr', opts: ['Fernror', 'Färnrohr', 'Fernrohr'], e: '🔭' },
    { w: 'Planet', opts: ['Planet', 'Planeht', 'Blanet'], e: '🪐' },
    { w: 'Sternbild', opts: ['Sternbilt', 'Sternbild', 'Sternbilld'], e: '✨' },
    { w: 'Laterne', opts: ['Laterne', 'Laterrne', 'Latärne'], e: '🏮' },
    { w: 'Himmel', opts: ['Himel', 'Himmell', 'Himmel'], e: '🌌' }
  ], [
    { w: 'Sternschnuppe', opts: ['Sternschnupe', 'Sternschnuppe', 'Sternschnubbe'], e: '🌠' },
    { w: 'Milchstraße', opts: ['Milchstraße', 'Milschstraße', 'Milchsdraße'], e: '🌌' },
    { w: 'Mondsichel', opts: ['Mondsichl', 'Montsichel', 'Mondsichel'], e: '🌙' },
    { w: 'Fledermaus', opts: ['Fledermaus', 'Flädermaus', 'Fledermauss'], e: '🦇' },
    { w: 'Glühwürmchen', opts: ['Glüwürmchen', 'Glühwürmchen', 'Glühwürmschen'], e: '✨' }
  ]);
  add('dialog', 'wk_so12b', [
    { figs: [{ t: 'Anselm', e: '👴' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Darf ich mal durchschauen?', f: 1 }, { s: 'Ja, aber ganz vorsichtig.', f: 0 }] },
    { figs: [{ t: 'Till', e: '👦' }, { t: 'Hund', e: '🐕' }], lines: [{ s: 'Psst, sei leise!', f: 0 }, { s: 'Wuff!', f: 1 }] },
    { figs: [{ t: 'Eule', e: '🦉' }, { t: 'Maus', e: '🐭' }], lines: [{ s: 'Uhu, ich sehe dich!', f: 0 }, { s: 'Hilfe, schnell ins Loch!', f: 1 }] },
    { figs: [{ t: 'Marei', e: '👧' }, { t: 'Anselm', e: '👴' }], lines: [{ s: 'Was ist das helle Licht dort?', f: 0 }, { s: 'Das ist ein Planet, mein Kind.', f: 1 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Mond', e: '🌙' }], lines: [{ s: 'Guten Abend, lieber Mond!', f: 0 }, { s: 'Gute Nacht, kleines Kind.', f: 1 }] }
  ], [
    { figs: [{ t: 'Anselm', e: '👴' }, { t: 'Till', e: '👦' }], lines: [{ s: 'Siehst du die dunklen Flecken auf dem Mond?', f: 0 }, { s: 'Ja! Sind das etwa Berge?', f: 1 }, { s: 'Berge und große, flache Ebenen.', f: 0 }] },
    { figs: [{ t: 'Marei', e: '👧' }, { t: 'Till', e: '👦' }], lines: [{ s: 'Till, da war eine Sternschnuppe!', f: 0 }, { s: 'Wo denn? Ich habe nichts gesehen.', f: 1 }, { s: 'Schnell, wünsch dir trotzdem etwas.', f: 0 }] },
    { figs: [{ t: 'Anselm', e: '👴' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Welches Buch liegt da im Gras?', f: 1 }, { s: 'Mein altes Buch mit den Sternbildern.', f: 0 }, { s: 'Liest du mir daraus vor?', f: 1 }] },
    { figs: [{ t: 'Hund', e: '🐕' }, { t: 'Igel', e: '🦔' }], lines: [{ s: 'Wuff, wer raschelt da?', f: 0 }, { s: 'Nur ich. Ich suche Käfer.', f: 1 }, { s: 'Dann geh ich lieber zurück auf die Decke.', f: 0 }] },
    { figs: [{ t: 'Eule', e: '🦉' }, { t: 'Kind', e: '🧒' }], lines: [{ s: 'Warum bist du noch wach, kleine Eule?', f: 1 }, { s: 'In der Nacht fliege ich und jage.', f: 0 }, { s: 'Und ich darf heute ausnahmsweise lange aufbleiben.', f: 1 }] }
  ], [
    { figs: [{ t: 'Anselm', e: '👴' }, { t: 'Marei', e: '👧' }], lines: [{ s: 'Warum brauchst du ein Fernrohr, wenn du doch Augen hast?', f: 1 }, { s: 'Das Fernrohr holt die fernen Dinge ganz nah heran.', f: 0 }, { s: 'Dann sieht man durch das Rohr auch die Sterne größer?', f: 1 }, { s: 'Die Sterne bleiben kleine Punkte, aber der Mond wird groß.', f: 0 }] },
    { figs: [{ t: 'Till', e: '👦' }, { t: 'Anselm', e: '👴' }, { t: 'Marei', e: '👧' }], lines: [{ s: 'Ich habe schon drei Sternschnuppen gezählt!', f: 0 }, { s: 'Ich nur eine, Till, aber die war sehr hell.', f: 2 }, { s: 'In diesen Nächten fallen viele. Ihr braucht nur ein wenig Geduld, Kinder.', f: 1 }] },
    { figs: [{ t: 'Kind', e: '🧒' }, { t: 'Anselm', e: '👴' }], lines: [{ s: 'Wo ist denn der Große Wagen?', f: 0 }, { s: 'Folge mit dem Finger den sieben hellen Sternen dort über der Eiche.', f: 1 }, { s: 'Jetzt sehe ich ihn! Er sieht aus wie eine Suppenkelle.', f: 0 }, { s: 'So nennen ihn manche Kinder auch.', f: 1 }] },
    { figs: [{ t: 'Marei', e: '👧' }, { t: 'Anselm', e: '👴' }], lines: [{ s: 'Was wünscht man sich eigentlich bei einer Sternschnuppe?', f: 0 }, { s: 'Das bleibt dein Geheimnis. Ein Wunsch will still bewahrt sein.', f: 1 }, { s: 'Dann flüstere ich ihn nur dem Hund ins Ohr.', f: 0 }] }
  ]);

  /* ---- c: Der Wunschstein ---- */
  add('paare', 'wk_so12c', [
    { kind: 'bild', pairs: [['Stern', '⭐'], ['Mond', '🌙'], ['Eule', '🦉'], ['Igel', '🦔'], ['Zelt', '⛺']] },
    { kind: 'gegenteil', pairs: [['hell', 'dunkel'], ['groß', 'klein'], ['oben', 'unten'], ['nah', 'fern'], ['laut', 'leise']] },
    { kind: 'reim', pairs: [['Stern', 'fern'], ['Nacht', 'sacht'], ['Mond', 'wohnt'], ['Stein', 'klein'], ['Licht', 'nicht']] },
    { kind: 'bild', pairs: [['Hund', '🐕'], ['Kerze', '🕯️'], ['Laterne', '🏮'], ['Fledermaus', '🦇'], ['Kristall', '💎']] },
    { kind: 'reim', pairs: [['Zelt', 'Welt'], ['Gras', 'Glas'], ['Hut', 'gut'], ['Baum', 'Traum'], ['Maus', 'Haus']] }
  ], [
    { kind: 'gegenteil', pairs: [['Tag', 'Nacht'], ['Himmel', 'Erde'], ['Anfang', 'Ende'], ['schlafen', 'wachen'], ['finden', 'verlieren']] },
    { kind: 'bild', pairs: [['Sternschnuppe', '🌠'], ['Fernrohr', '🔭'], ['Planet', '🪐'], ['Milchstraße', '🌌'], ['Komet', '☄️']] },
    { kind: 'reim', pairs: [['Schnuppe', 'Suppe'], ['Decke', 'Schnecke'], ['Kissen', 'wissen'], ['Laterne', 'Sterne'], ['Eule', 'Beule']] },
    { kind: 'gegenteil', pairs: [['hoch', 'tief'], ['warm', 'kühl'], ['früh', 'spät'], ['still', 'laut'], ['alt', 'neu']] },
    { kind: 'bild', pairs: [['Igel', '🦔'], ['Eule', '🦉'], ['Grille', '🦗'], ['Glühwürmchen', '✨'], ['Hund', '🐕']] }
  ], [
    { kind: 'gegenteil', pairs: [['einschlafen', 'aufwachen'], ['auftauchen', 'verschwinden'], ['flüstern', 'rufen'], ['aufleuchten', 'erlöschen'], ['Sonnenaufgang', 'Sonnenuntergang']] },
    { kind: 'reim', pairs: [['Sternenschein', 'Edelstein'], ['Mondenlicht', 'Gedicht'], ['Himmelszelt', 'Ährenfeld'], ['Wunderland', 'Wiesenrand'], ['Fledermaus', 'Schneckenhaus']] },
    { kind: 'bild', pairs: [['Bergkristall', '💎'], ['Lagerfeuer', '🔥'], ['Schlafsack', '🛏️'], ['Taschenlampe', '🔦'], ['Sternschnuppe', '🌠']] },
    { kind: 'gegenteil', pairs: [['vorsichtig', 'leichtsinnig'], ['verraten', 'verschweigen'], ['ankommen', 'abreisen'], ['zusammen', 'allein'], ['Freude', 'Kummer']] }
  ]);
  add('wortfamilie', 'wk_so12c', [
    { stamm: 'stern', words: ['Stern', 'Sterne', 'Stein', 'Sternbild'], ok: [0, 1, 3], e: '⭐' },
    { stamm: 'mond', words: ['Mund', 'Mond', 'Vollmond', 'Mondlicht'], ok: [1, 2, 3], e: '🌙' },
    { stamm: 'nacht', words: ['Nacht', 'Nachthemd', 'Mitternacht', 'Nadel'], ok: [0, 1, 2], e: '🌃' },
    { stamm: 'licht', words: ['Licht', 'Lied', 'Lichter', 'Kerzenlicht'], ok: [0, 2, 3], e: '🕯️' },
    { stamm: 'wunsch', words: ['Wunsch', 'wünschen', 'Wurst', 'Wunschstein'], ok: [0, 1, 3], e: '💎' }
  ], [
    { stamm: 'leucht', words: ['leuchten', 'Leute', 'Leuchtkäfer', 'Leuchtturm'], ok: [0, 2, 3] },
    { stamm: 'schlaf', words: ['schlafen', 'Schlafsack', 'schläfrig', 'Schlange'], ok: [0, 1, 2] },
    { stamm: 'himmel', words: ['Hummel', 'Himmel', 'himmelblau', 'Sternenhimmel'], ok: [1, 2, 3] },
    { stamm: 'traum', words: ['träumen', 'Traum', 'Trommel', 'Tagtraum'], ok: [0, 1, 3] },
    { stamm: 'dunkel', words: ['dunkel', 'Dunkelheit', 'Dunst', 'verdunkeln'], ok: [0, 1, 3] }
  ], [
    { stamm: 'glüh', words: ['glühen', 'Glühwürmchen', 'verglühen', 'Glück', 'Glühbirne', 'glatt'], ok: [0, 1, 2, 4] },
    { stamm: 'seh', words: ['sehen', 'Fernseher', 'Sessel', 'ansehen', 'übersehen', 'See'], ok: [0, 1, 3, 4] },
    { stamm: 'wach', words: ['wachen', 'aufwachen', 'Nachtwache', 'Wachs', 'wach', 'Wachtel'], ok: [0, 1, 2, 4] },
    { stamm: 'zelt', words: ['Zelt', 'zelten', 'Zeltplatz', 'Zettel', 'Nachtzelt', 'Zelle'], ok: [0, 1, 2, 4] }
  ]);

  /* ---- d: Das Nachtzelt ---- */
  add('praep', 'wk_so12d', [
    { s: 'Die Laterne steht vor dem Zelt.', obj: { e: '🏮', t: 'Laterne' }, ref: { e: '⛺', t: 'Zelt' }, ok: 'vor', opts: ['vor', 'auf', 'unter'] },
    { s: 'Der Hund liegt neben dem Feuer.', obj: { e: '🐕', t: 'Hund' }, ref: { e: '🔥', t: 'Feuer' }, ok: 'neben', opts: ['in', 'neben', 'auf'] },
    { s: 'Das Kind ist im Zelt.', obj: { e: '🧒', t: 'Kind' }, ref: { e: '⛺', t: 'Zelt' }, ok: 'in', opts: ['auf', 'vor', 'in'] },
    { s: 'Der Mond steht über dem Baum.', obj: { e: '🌙', t: 'Mond' }, ref: { e: '🌳', t: 'Baum' }, ok: 'über', opts: ['unter', 'über', 'neben'] },
    { s: 'Die Eule sitzt auf dem Baum.', obj: { e: '🦉', t: 'Eule' }, ref: { e: '🌳', t: 'Baum' }, ok: 'auf', opts: ['auf', 'unter', 'hinter'] }
  ], [
    { s: 'Der Igel versteckt sich hinter dem Zelt.', obj: { e: '🦔', t: 'Igel' }, ref: { e: '⛺', t: 'Zelt' }, ok: 'hinter', opts: ['hinter', 'vor', 'auf'] },
    { s: 'Die Taschenlampe liegt unter dem Schlafsack.', obj: { e: '🔦', t: 'Taschenlampe' }, ref: { e: '🛏️', t: 'Schlafsack' }, ok: 'unter', opts: ['auf', 'unter', 'neben'] },
    { s: 'Das Zelt steht zwischen zwei Bäumen.', obj: { e: '⛺', t: 'Zelt' }, ref: { e: '🌳', t: 'Bäume' }, ok: 'zwischen', opts: ['auf', 'in', 'zwischen'] },
    { s: 'Die Glühwürmchen tanzen über dem Gras.', obj: { e: '✨', t: 'Glühwürmchen' }, ref: { e: '🌱', t: 'Gras' }, ok: 'über', opts: ['unter', 'über', 'hinter'] },
    { s: 'Die Stiefel stehen vor dem Zelt.', obj: { e: '👢', t: 'Stiefel' }, ref: { e: '⛺', t: 'Zelt' }, ok: 'vor', opts: ['in', 'auf', 'vor'] }
  ], [
    { s: 'Die Katze wollte ins Zelt, aber Till hat den Eingang zugemacht. Jetzt schläft sie neben dem Zelt im Gras.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '⛺', t: 'Zelt' }, ok: 'neben', opts: ['in', 'neben', 'auf'] },
    { s: 'Der Schlafsack liegt nicht mehr im Zelt. Marei hat ihn zum Lüften auf den Klappstuhl gelegt.', obj: { e: '🛏️', t: 'Schlafsack' }, ref: { e: '🪑', t: 'Klappstuhl' }, ok: 'auf', opts: ['in', 'unter', 'auf'] },
    { s: 'Erst stand die Laterne neben dem Feuer. Dann hat Anselm sie in den Baum gehängt, damit sie über dem Zelt leuchtet.', obj: { e: '🏮', t: 'Laterne' }, ref: { e: '⛺', t: 'Zelt' }, ok: 'über', opts: ['neben', 'über', 'in'] },
    { s: 'Der Hund wollte nicht draußen bleiben. Er hat sich hereingeschlichen und liegt nun zwischen den beiden Kindern.', obj: { e: '🐕', t: 'Hund' }, ref: { e: '🧒', t: 'Kinder' }, ok: 'zwischen', opts: ['hinter', 'vor', 'zwischen'] }
  ]);
  add('treppe', 'wk_so12d', [
    { steps: ['Das Zelt.', 'Das Zelt ist weiß.', 'Das weiße Zelt steht am Wald.'], check: { s: 'Das Zelt ist rot.', r: false } },
    { steps: ['Das Feuer.', 'Das Feuer knistert.', 'Das kleine Feuer knistert leise.'], check: { s: 'Das Feuer ist klein.', r: true } },
    { steps: ['Der Hund.', 'Der Hund schläft.', 'Der Hund schläft am Feuer.'], check: { s: 'Der Hund rennt weg.', r: false } },
    { steps: ['Die Nacht.', 'Die Nacht ist warm.', 'Die warme Nacht ist still.'], check: { s: 'Die Nacht ist kalt.', r: false } },
    { steps: ['Ich sehe.', 'Ich sehe Sterne.', 'Ich sehe viele helle Sterne.'], check: { s: 'Die Sterne sind hell.', r: true } }
  ], [
    { steps: ['Die Laterne.', 'Die Laterne leuchtet.', 'Die Laterne leuchtet am Zelt.', 'Die alte Laterne leuchtet warm am Zelt.'], check: { s: 'Die Laterne ist neu.', r: false } },
    { steps: ['Till liest.', 'Till liest ein Buch.', 'Till liest im Zelt ein Buch.', 'Till liest im Zelt mit der Lampe ein Buch.'], check: { s: 'Till liest draußen am Feuer.', r: false } },
    { steps: ['Die Eule.', 'Die Eule ruft.', 'Die Eule ruft im Wald.', 'Die Eule ruft dreimal im dunklen Wald.'], check: { s: 'Die Eule ruft im Wald.', r: true } },
    { steps: ['Marei schläft.', 'Marei schläft im Zelt.', 'Marei schläft tief im Zelt.', 'Marei schläft tief und fest im warmen Zelt.'], check: { s: 'Marei ist hellwach.', r: false } },
    { steps: ['Die Glut.', 'Die Glut glimmt.', 'Die Glut glimmt rot.', 'Die Glut glimmt noch lange rot im Steinkreis.'], check: { s: 'Die Glut ist im Steinkreis.', r: true } }
  ], [
    { steps: ['Ein Stern fällt.', 'Ein heller Stern fällt vom Himmel.', 'Ein heller Stern fällt lautlos vom Himmel.', 'Über dem Zelt fällt ein heller Stern lautlos vom Himmel.'], check: { s: 'Der Stern macht beim Fallen ein lautes Geräusch.', r: false } },
    { steps: ['Die Kinder flüstern.', 'Die Kinder flüstern im Schlafsack.', 'Die Kinder flüstern noch lange im Schlafsack.', 'Die Kinder flüstern noch lange im Schlafsack, bis ihnen die Augen zufallen.'], check: { s: 'Am Ende schlafen die Kinder ein.', r: true } },
    { steps: ['Der Wind weht.', 'Der Wind weht durch die Bäume.', 'Der kühle Wind weht leise durch die Bäume.', 'Am frühen Morgen weht der kühle Wind leise durch die Bäume am Zelt.'], check: { s: 'Der Wind weht am Abend.', r: false } },
    { steps: ['Anselm erzählt.', 'Anselm erzählt eine Geschichte.', 'Anselm erzählt am Feuer eine Geschichte.', 'Anselm erzählt am Feuer eine Geschichte von den Sternen.'], check: { s: 'Die Geschichte handelt vom Meer.', r: false } }
  ]);

  C.story.push({ id: 'wk_so12k1', sheet: 'wk_so12', title: 'Die blaue Decke', need: 0,
    text: 'In dieser Woche sind die Nächte warm und klar. Bäuerin Hanne breitet eine große blaue Decke auf der Wiese aus, und alle legen sich auf den Rücken. Der Hund rollt sich zu ihren Füßen zusammen. {name} schaut so lange in den Himmel, bis die Sterne immer mehr werden. Plötzlich zieht ein heller Strich über das Dunkel. „Eine Sternschnuppe!“, ruft Till und hält sich schnell die Hand vor den Mund. Wünsche, sagt Hanne leise, sind am stärksten, wenn man sie still für sich behält.' });
  C.story.push({ id: 'wk_so12k2', sheet: 'wk_so12', title: 'Der Wunschstein', need: 4,
    text: 'Später nimmt der alte Anselm die Kinder mit zu einem hellen Stein mitten auf der Wiese. In seinem Inneren funkelt ein Kristall, als hätte sich ein Stern darin versteckt. Glühwürmchen schweben um den Stein, und die Eule schaut aus dem Gras zu. „Der Stein ist viel älter als meine Mühle“, erzählt Anselm. Daneben im Gras liegt ein kleiner, klarer Splitter. {name} entdeckt ihn zuerst, weil er im Laternenlicht blitzt. Marei legt ihn ins Sommerglas, und nun leuchtet auch dort ein kleines Stück Sternennacht.' });
})(window.L = window.L || {});

/* ---- wk_so13.js ---- */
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
