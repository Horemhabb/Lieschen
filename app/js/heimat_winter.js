/* Lieschen – Jahreszeiten-Aufgaben für Dorf und Tal: Winter (Dezember bis Februar).
 * Jeder der zehn Heimat-Orte bekommt im Winter neue Aufgaben in seinen festen Formen und
 * eine Gast-Übungsform (seasonMix). Dazu die Tagesrätsel des Winters (C.tagesfund.winter).
 * Spezifikation: docs/ABWECHSLUNG.md. ids: hwi_<ort>_<nr> (fortlaufend je Ort, in der
 * Reihenfolge dieser Datei – neue Aufgaben nur hinten anhängen), Tagesrätsel hwi_tag<nr>.
 * Silbengrenzen mit „|“. Advent, Weihnachten, Lichtmess; Natur und Handwerk Mitteleuropas.
 */
(function (L) {
  'use strict';
  var C = L.content, SE = 'winter';
  var nr = {};
  function add(typ, place, list) {
    list.forEach(function (x) {
      x.place = place; x.season = SE;
      if (typ !== 'ieei' && typ !== 'anlaut') { nr[place] = (nr[place] || 0) + 1; x.id = 'hwi_' + place + '_' + nr[place]; }
    });
    C[typ] = (C[typ] || []).concat(list);
  }
  function gast(place, mix) {
    var p = C.place(place); p.seasonMix = p.seasonMix || {}; p.seasonMix[SE] = mix;
  }

  /* ================= Dorf ================= */

  /* ---------- Hühnerhof: Reime im Schnee, Gast: Briefe ---------- */
  add('reim', 'hof', [
    { lvl: 1, words: ['Schnee', 'Klee', 'Tee', 'Huhn'], odd: 3, rime: 'ee' },
    { lvl: 1, words: ['Hahn', 'Eis', 'Reis', 'Kreis'], odd: 0, rime: 'eis' },
    { lvl: 1, words: ['Stall', 'Ball', 'Korn', 'Fall'], odd: 2, rime: 'all' },
    { lvl: 1, words: ['Nest', 'fest', 'Rest', 'Stroh'], odd: 3, rime: 'est' },
    { lvl: 1, words: ['Huhn', 'Kamm', 'Lamm', 'Damm'], odd: 0, rime: 'amm' },
    { lvl: 2, words: ['Futter', 'Butter', 'Hafer', 'Mutter'], odd: 2, rime: 'utter' },
    { lvl: 2, words: ['Flocken', 'Socken', 'trocken', 'Federn'], odd: 3, rime: 'ocken' },
    { lvl: 2, words: ['Stroh', 'froh', 'Schnee', 'Floh'], odd: 2, rime: 'oh' },
    { lvl: 2, words: ['Taube', 'Hahn', 'Haube', 'Traube'], odd: 1, rime: 'aube' },
    { lvl: 2, words: ['Feier', 'Eier', 'Schleier', 'Futter'], odd: 3, rime: 'eier' },
    { lvl: 3, words: ['Hühnerstall', 'Wasserfall', 'überall', 'Futtertrog'], odd: 3, rime: 'all' },
    { lvl: 3, words: ['Abendbrot', 'Morgenrot', 'Hühnerei', 'Butterbrot'], odd: 2, rime: 'ot' },
    { lvl: 3, words: ['Weihnachtsbaum', 'Hühnerstall', 'Wintertraum', 'Seifenschaum'], odd: 1, rime: 'aum' },
    { lvl: 3, words: ['Kerzenschein', 'Hühnerbein', 'Futtertrog', 'Fensterlein'], odd: 2, rime: 'ein' },
    { lvl: 3, words: ['Kirchenglocke', 'Hahnenschrei', 'Wollsocke', 'Schneeflocke'], odd: 1, rime: 'ocke' }
  ]);
  gast('hof', { brief: 2 });
  add('brief', 'hof', [
    { lvl: 1, from: 'Die Bäuerin', text: 'Hallo {name}! Es hat geschneit. Die Hühner sitzen im Stall. Bring bitte Stroh mit.',
      qs: [{ q: 'Was soll {name} mitbringen?', opts: ['Stroh', 'Schnee', 'Eier'], ok: 0 }] },
    { lvl: 1, from: 'Die Henne', text: 'Hallo {name}! Es ist Winter. Ich lege kaum Eier. Ich ruhe mich aus. Im Frühling lege ich wieder.',
      qs: [{ q: 'Wann legt die Henne wieder Eier?', opts: ['im Winter', 'im Frühling', 'in der Nacht'], ok: 1 }] },
    { lvl: 1, from: 'Der Hahn', text: 'Guten Morgen, {name}! Es ist noch dunkel. Ich krähe trotzdem. Dann wacht der Hof auf.',
      qs: [{ q: 'Wie ist es am Morgen?', opts: ['hell', 'dunkel', 'heiß'], ok: 1 }] },
    { lvl: 2, from: 'Die Bäuerin', text: 'Hallo {name}! Das Wasser im Trog ist gefroren. Die Hühner haben Durst. Kannst du warmes Wasser aus der Küche holen?',
      qs: [{ q: 'Was ist mit dem Wasser im Trog?', opts: ['Es ist gefroren.', 'Es ist heiß.', 'Es ist grün.'], ok: 0 },
        { q: 'Woher soll {name} warmes Wasser holen?', opts: ['aus dem Bach', 'aus der Küche', 'aus dem Stall'], ok: 1 }] },
    { lvl: 2, from: 'Die Kinder vom Hof', text: 'Hallo {name}! Heute bauen wir einen Schneemann vor dem Hühnerstall. Er bekommt einen alten Eimer als Hut. Komm doch mit deiner Mütze!',
      qs: [{ q: 'Wo bauen die Kinder den Schneemann?', opts: ['vor dem Hühnerstall', 'am Teich', 'im Garten'], ok: 0 },
        { q: 'Was bekommt der Schneemann als Hut?', opts: ['einen Topf', 'einen Korb', 'einen Eimer'], ok: 2 }] },
    { lvl: 2, from: 'Die Bäuerin', text: 'Hallo {name}! Heute brennt die erste Kerze am Adventskranz. Die Hühner schlafen dann schon auf ihrer Stange. Komm leise in die warme Stube.',
      qs: [{ q: 'Was brennt heute?', opts: ['ein Feuer im Hof', 'die erste Kerze am Adventskranz', 'eine Laterne im Stall'], ok: 1 },
        { q: 'Wo schlafen die Hühner?', opts: ['auf ihrer Stange', 'im Schnee', 'in der Stube'], ok: 0 }] },
    { lvl: 3, from: 'Die Henne', text: 'Hallo {name}! Weißt du, warum ich im Winter nicht friere? Ich plustere meine Federn auf. Zwischen den Federn bleibt warme Luft. So sitze ich da wie eine dicke, runde Kugel. Am Abend rücken wir Hühner auf der Stange eng zusammen.',
      qs: [{ q: 'Was macht die Henne mit ihren Federn?', opts: ['Sie zupft sie aus.', 'Sie plustert sie auf.', 'Sie wäscht sie.'], ok: 1 },
        { q: 'Was bleibt zwischen den Federn?', opts: ['warme Luft', 'kaltes Wasser', 'Schnee'], ok: 0 },
        { q: 'Wie sitzen die Hühner am Abend?', opts: ['weit auseinander', 'eng zusammen', 'auf dem Dach'], ok: 1 }] },
    { lvl: 3, from: 'Der Bauer', text: 'Hallo {name}! In der Nacht schleicht manchmal der Fuchs um den Hof. Im Schnee sieht man morgens seine Spuren. Darum schließe ich jeden Abend die Klappe am Hühnerstall. Hilfst du mir morgen, die Spuren zu suchen?',
      qs: [{ q: 'Wer schleicht nachts um den Hof?', opts: ['der Fuchs', 'der Igel', 'das Pferd'], ok: 0 },
        { q: 'Was schließt der Bauer jeden Abend?', opts: ['das Gartentor', 'die Klappe am Hühnerstall', 'das Küchenfenster'], ok: 1 }] },
    { lvl: 3, from: 'Die Bäuerin', text: 'Hallo {name}! Bald ist Weihnachten. Für die Hühner binde ich einen Kranz aus Hafer und Weizenähren. Den hänge ich in den Stall, dann können sie daran picken. So feiern auch die Tiere ein kleines Fest.',
      qs: [{ q: 'Woraus bindet die Bäuerin den Kranz?', opts: ['aus Tannenzweigen', 'aus Hafer und Weizenähren', 'aus Stroh und Wolle'], ok: 1 },
        { q: 'Was können die Hühner am Kranz tun?', opts: ['daran picken', 'darauf schlafen', 'darunter brüten'], ok: 0 },
        { q: 'Wer feiert ein kleines Fest?', opts: ['nur die Kinder', 'auch die Tiere', 'nur der Bauer'], ok: 1 }] }
  ]);

  /* ---------- Gemüsegarten: ie oder ei im Wintergarten, Gast: Wortbild ---------- */
  add('ieei', 'garten', [
    { lvl: 1, w: 'eisig' }, { lvl: 1, w: 'steif' }, { lvl: 1, w: 'Rei|sig' }, { lvl: 1, w: 'Flie|der' }, { lvl: 1, w: 'rie|seln' },
    { lvl: 2, w: 'Rau|reif' }, { lvl: 2, w: 'Glatt|eis' }, { lvl: 2, w: 'Eis|de|cke' }, { lvl: 2, w: 'Keim|ling' }, { lvl: 2, w: 'Sel|le|rie' },
    { lvl: 3, w: 'Mei|sen|knö|del' }, { lvl: 3, w: 'Mis|tel|zweig' }, { lvl: 3, w: 'Rü|ben|mie|te' }, { lvl: 3, w: 'Ein|mach|glas' }, { lvl: 3, w: 'Stief|müt|ter|chen' }
  ]);
  gast('garten', { wortbild: 2 });
  add('wortbild', 'garten', [
    { lvl: 1, w: 'Kohl', opts: ['Kohl', 'Kol', 'Kohll'], e: '🥬' },
    { lvl: 1, w: 'Frost', opts: ['Frosd', 'Frost', 'Vrost'], e: '❄️' },
    { lvl: 1, w: 'Beet', opts: ['Bet', 'Beed', 'Beet'] },
    { lvl: 2, w: 'Grünkohl', opts: ['Grünkohl', 'Grünkol', 'Krünkohl'], e: '🥬' },
    { lvl: 2, w: 'Schneedecke', opts: ['Schnedecke', 'Schneedecke', 'Schneedeke'], e: '❄️' },
    { lvl: 2, w: 'Rotkehlchen', opts: ['Rotkelchen', 'Rodkehlchen', 'Rotkehlchen'], e: '🐦' },
    { lvl: 3, w: 'Wintergemüse', opts: ['Wintergemüse', 'Wintergemüße', 'Windergemüse'], e: '🥕' },
    { lvl: 3, w: 'Christrose', opts: ['Kristrose', 'Christrose', 'Christrohse'] },
    { lvl: 3, w: 'Feldsalat', opts: ['Feltsalat', 'Feldsallat', 'Feldsalat'], e: '🥗' }
  ]);

  /* ---------- Mühle und Backhaus: B oder P im Advent, Gast: Verse ---------- */
  add('anlaut', 'muehle', [
    { lvl: 1, w: 'Brei', e: '🥣' }, { lvl: 1, w: 'Pfanne', e: '🍳' }, { lvl: 1, w: 'Bank', e: '🪑' }, { lvl: 1, w: 'Bob', e: '🛷' }, { lvl: 1, w: 'Post', e: '📮' },
    { lvl: 2, w: 'Back|ofen', e: '🔥' }, { lvl: 2, w: 'Brot|laib', e: '🍞' }, { lvl: 2, w: 'Pfef|fer|nüs|se', e: '🍪' }, { lvl: 2, w: 'Bröt|chen', e: '🥖' }, { lvl: 2, w: 'Bunt|specht', e: '🐦' },
    { lvl: 3, s: 'Im Advent duftet das Backhaus nach _uderzucker.', w: 'Puderzucker' },
    { lvl: 3, s: 'Die Bäckerin schiebt die Laibe mit dem _rotschieber in den heißen Ofen.', w: 'Brotschieber' },
    { lvl: 3, s: 'Aus getrockneten Birnen backt die Bäuerin ein süßes _irnbrot.', w: 'Birnbrot' },
    { lvl: 3, s: 'Der Müller _ringt das Mehl mit dem Schlitten ins Dorf.', w: 'bringt' },
    { lvl: 3, s: 'Im warmen Backhaus _acken die Kinder Sterne aus Mürbeteig.', w: 'backen' }
  ]);
  gast('muehle', { vers: 2 });
  add('vers', 'muehle', [
    { lvl: 1, lines: ['Der Ofen heiß,', 'das Mehl ist _.'], ok: 'weiß', no: ['fein', 'gelb'] },
    { lvl: 1, lines: ['Es schneit, es schneit,', 'der Weg ist _.'], ok: 'weit', no: ['nass', 'glatt'] },
    { lvl: 1, lines: ['Im Ofen rot,', 'da backt das _.'], ok: 'Brot', no: ['Mehl', 'Holz'] },
    { lvl: 2, lines: ['Das Mühlrad schläft im Winter,', 'das Eis hängt dran wie Glas.', 'Im Frühling dreht es wieder,', 'dann macht das Mahlen _.'], ok: 'Spaß', no: ['Mühe', 'Lärm'] },
    { lvl: 2, lines: ['Im Backhaus ist es warm und hell,', 'die Plätzchen backen ganz _.'], ok: 'schnell', no: ['lange', 'langsam'] },
    { lvl: 2, lines: ['Der Müller mahlt das Korn', 'von hinten und von _.'], ok: 'vorn', no: ['oben', 'unten'] },
    { lvl: 3, lines: ['Früh am Morgen, noch ist es Nacht,', 'hat der Bäcker Feuer gemacht.', 'Er knetet Teig und formt das Brot,', 'die Glut im Ofen leuchtet _.'], ok: 'rot', no: ['hell', 'warm'] },
    { lvl: 3, lines: ['Der Bach ist zu, das Rad steht still,', 'weil Frost es so im Winter will.', 'Doch wenn im März das Eis zerbricht,', 'dann klappert es und ruht sich _.'], ok: 'nicht', no: ['aus', 'gern'] },
    { lvl: 3, lines: ['Der Müller schaut zum Fenster raus,', 'der Schnee liegt dick auf Feld und Haus.', 'Im Ofen knistert warm das Holz,', 'auf seinen Stollen ist er _.'], ok: 'stolz', no: ['froh', 'gespannt'] }
  ]);

  /* ---------- Werkstätten: genau lesen im Winter, Gast: Rätsel ---------- */
  add('genau', 'werkstatt', [
    { lvl: 1, ok: 'Der Schmied macht Feuer.', no: ['Der Schmied macht Feder.', 'Der Schmied lacht Feuer.'] },
    { lvl: 1, ok: 'Wir bauen einen Schlitten.', no: ['Wir bauen einen Schlitter.', 'Wir hauen einen Schlitten.'] },
    { lvl: 1, ok: 'Der Hammer ist schwer.', no: ['Der Jammer ist schwer.', 'Der Hammer ist schwor.'] },
    { lvl: 1, ok: 'Der Hobel ist neu.', no: ['Der Hebel ist neu.', 'Der Hobel ist Heu.'] },
    { lvl: 1, ok: 'Im Ofen glüht Holz.', no: ['Im Ofen blüht Holz.', 'Im Oben glüht Holz.'] },
    { lvl: 2, ok: 'Der Schreiner hobelt ein Brett für die Krippe.', no: ['Der Schreiner hobelt ein Bett für die Krippe.', 'Der Schreiner hobelt ein Brett für die Klippe.'] },
    { lvl: 2, ok: 'Die Schusterin flickt warme Winterstiefel.', no: ['Die Schusterin blickt warme Winterstiefel.', 'Die Schusterin flickt arme Winterstiefel.'] },
    { lvl: 2, ok: 'Der Schmied beschlägt das Pferd für den Winter.', no: ['Der Schmied beschlägt das Pferd für den Winder.', 'Der Schmied beschlägt das Pferd für dem Winter.'] },
    { lvl: 2, ok: 'Aus Lindenholz schnitzt er einen Hirten.', no: ['Aus Lindenholz schnitzt er einen Harten.', 'Aus Rindenholz schnitzt er einen Hirten.'] },
    { lvl: 2, ok: 'Die Kufen des Schlittens sind aus Eisen.', no: ['Die Hufen des Schlittens sind aus Eisen.', 'Die Kufen des Schlittens sind aus Eiben.'] },
    { lvl: 3, ok: 'Im Winter baut der Wagner einen Hörnerschlitten.', no: ['Im Winter haut der Wagner einen Hörnerschlitten.', 'Im Winter baut der Wagner einen Hörnerschlittel.'] },
    { lvl: 3, ok: 'Die Schmiedin hämmert einen Haken für den Adventskranz.', no: ['Die Schmiedin hämmert einen Hasen für den Adventskranz.', 'Die Schmiedin hämmert einen Haken für den Adventskanz.'] },
    { lvl: 3, ok: 'Der Drechsler dreht kleine Kerzenhalter aus Ahornholz.', no: ['Der Drechsler dreht kleine Herzenhalter aus Ahornholz.', 'Der Drechsler droht kleine Kerzenhalter aus Ahornholz.'] },
    { lvl: 3, ok: 'Die Glocken für den Pferdeschlitten klingen hell.', no: ['Die Flocken für den Pferdeschlitten klingen hell.', 'Die Glocken für den Pferdeschlitten klinken hell.'] },
    { lvl: 3, ok: 'Der Zimmermann hobelt ein Brett. Die Späne duften nach Harz.', no: ['Der Zimmermann hobelt ein Brett. Die Späne duften nach Herz.', 'Der Zimmermann hobelt ein Brett. Die Spähne duften nach Harz.'] }
  ]);
  gast('werkstatt', { raetsel: 2 });
  add('raetsel', 'werkstatt', [
    { lvl: 1, lines: ['Ich habe zwei Kufen.', 'Ich gleite über Schnee.', 'Kinder sitzen auf mir.'],
      opts: [{ t: 'Stuhl', e: '🪑' }, { t: 'Schlitten', e: '🛷' }, { t: 'Fahrrad', e: '🚲' }], ok: 1 },
    { lvl: 1, lines: ['Ich bin aus Eisen.', 'Ich bin schwer.', 'Der Schmied schlägt mit mir.'],
      opts: [{ t: 'Hammer', e: '🔨' }, { t: 'Löffel', e: '🥄' }, { t: 'Kerze', e: '🕯️' }], ok: 0 },
    { lvl: 1, lines: ['Ich bin heiß und rot.', 'Ich wohne in der Schmiede.', 'Ich mache das Eisen weich.'],
      opts: [{ t: 'Schnee', e: '❄️' }, { t: 'Brot', e: '🍞' }, { t: 'Glut', e: '🔥' }], ok: 2 },
    { lvl: 2, lines: ['Ich bin klein und spitz.', 'Der Schreiner schlägt mich ins Holz.', 'Dann hält das Brett fest.'],
      opts: [{ t: 'Pinsel', e: '🖌️' }, { t: 'Nagel', e: '🔩' }, { t: 'Apfel', e: '🍎' }], ok: 1 },
    { lvl: 2, lines: ['Ich spalte das Holz für den Ofen.', 'Ich habe einen Stiel und eine scharfe Schneide.'],
      opts: [{ t: 'Beil', e: '🪓' }, { t: 'Besen', e: '🧹' }, { t: 'Gabel', e: '🍴' }], ok: 0 },
    { lvl: 2, lines: ['Ich stehe in der Krippe.', 'Der Schnitzer hat mich aus Holz gemacht.', 'Ich habe lange Ohren und trage gern Lasten.'],
      opts: [{ t: 'Schaf', e: '🐑' }, { t: 'Katze', e: '🐈' }, { t: 'Esel', e: '🐴' }], ok: 2 },
    { lvl: 3, lines: ['Ich bin aus Leder und habe eine feste Sohle.', 'Die Schusterin näht mich, wenn ich ein Loch habe.', 'Im Schnee halte ich die Füße trocken und warm.'],
      opts: [{ t: 'Stiefel', e: '👢' }, { t: 'Mütze', e: '🧢' }, { t: 'Handschuh', e: '🧤' }], ok: 0 },
    { lvl: 3, lines: ['Ich bin ein schwerer Block aus Eisen.', 'Auf mir liegt das glühende Eisen.', 'Der Schmied schlägt darauf, dass es weit klingt.'],
      opts: [{ t: 'Ofenbank', e: '🪑' }, { t: 'Amboss', e: '⚒️' }, { t: 'Esstisch', e: '🍽️' }], ok: 1 },
    { lvl: 3, lines: ['Ich bin aus Holz und drehe mich, wenn die Kerzen brennen.', 'Die warme Luft steigt nach oben und schiebt meine Flügel an.', 'Dann wandern Hirten und Engel im Kreis.'],
      opts: [{ t: 'Spinnrad', e: '🧶' }, { t: 'Kuckucksuhr', e: '🕰️' }, { t: 'Weihnachtspyramide', e: '🕯️' }], ok: 2 }
  ]);

  /* ---------- Wald und Wiese: stimmt das im Winter? Gast: Bild ---------- */
  add('rf', 'wald', [
    { lvl: 1, s: 'Schnee ist kalt.', r: true },
    { lvl: 1, s: 'Der Igel schläft im Winter.', r: true },
    { lvl: 1, s: 'Eis ist heiß.', r: false, why: 'Eis ist kalt und hart.' },
    { lvl: 1, s: 'Im Winter blüht der Klee.', r: false, why: 'Im Winter ruht der Klee unter dem Schnee.' },
    { lvl: 1, s: 'Die Tanne bleibt grün.', r: true },
    { lvl: 2, s: 'Das Eichhörnchen hält einen tiefen Winterschlaf.', r: false, why: 'Es hält nur Winterruhe und wacht oft auf.' },
    { lvl: 2, s: 'Im Schnee kann man Spuren von Tieren sehen.', r: true },
    { lvl: 2, s: 'Die Eule hat im Winter keine Federn.', r: false, why: 'Die Eule hat ein dichtes, warmes Federkleid.' },
    { lvl: 2, s: 'Der Fuchs hat im Winter ein dickes Fell.', r: true },
    { lvl: 2, s: 'Wenn es friert, wird Wasser zu Eis.', r: true },
    { lvl: 3, s: 'Der Dachs hält Winterruhe in seinem Bau. An milden Tagen kommt er manchmal heraus.', r: true },
    { lvl: 3, s: 'Die Lärche ist ein Nadelbaum. Trotzdem verliert sie im Herbst ihre Nadeln.', r: true },
    { lvl: 3, s: 'Schneeflocken haben meistens sechs Spitzen. Keine Flocke gleicht genau der anderen.', r: true },
    { lvl: 3, s: 'Der Specht kann im Winter nicht klopfen, weil das Holz gefroren ist.', r: false, why: 'Der Specht klopft auch im Winter und sucht Larven unter der Rinde.' },
    { lvl: 3, s: 'Der Schnee wärmt nicht. Darum erfrieren alle Pflanzen darunter.', r: false, why: 'Schnee hält warm wie eine Decke. Darunter sind die Pflanzen geschützt.' }
  ]);
  gast('wald', { bild: 2 });
  add('bild', 'wald', [
    { lvl: 1, s: 'Es schneit im Wald.', opts: ['🌲❄️', '🌲☀️', '🌴❄️'], ok: 0 },
    { lvl: 1, s: 'Der Fuchs ist im Schnee.', opts: ['🦊🌧️', '🦊❄️', '🐻❄️'], ok: 1 },
    { lvl: 1, s: 'Die Eule sitzt im Baum.', opts: ['🐦🌳', '🦉🏠', '🦉🌳'], ok: 2 },
    { lvl: 2, s: 'Am Abend scheint der Mond auf den Schnee.', opts: ['☀️❄️', '🌙❄️', '🌙🍂'], ok: 1 },
    { lvl: 2, s: 'Ein Reh frisst Knospen am Strauch.', opts: ['🦌🌿', '🐗🌿', '🦌🍎'], ok: 0 },
    { lvl: 2, s: 'Der Igel schläft unter einem Haufen Laub.', opts: ['🦔🍎', '🐿️💤🍂', '🦔💤🍂'], ok: 2 },
    { lvl: 3, s: 'Die Kinder stapfen durch den tiefen Schnee. Sie suchen einen schönen Tannenzweig.', opts: ['👧👦❄️🌲', '👧👦🌻', '🦌❄️🌲'], ok: 0 },
    { lvl: 3, s: 'Über dem Wald funkeln die Sterne. Alle Tiere schlafen.', opts: ['☀️🌲', '⭐🌲💤', '⭐🌊'], ok: 1 },
    { lvl: 3, s: 'Der Bach ist zugefroren. Auf dem Eis liegt eine dünne Schicht Schnee.', opts: ['🌊☀️', '🌊🐟', '🧊❄️'], ok: 2 }
  ]);

  /* ================= Handwerkertal ================= */

  /* ---------- Schäferei: Silben und Blitzlesen im Winter, Gast: Buchstaben legen ---------- */
  add('silben', 'schaeferei', [
    { lvl: 1, w: 'Win|ter', e: '❄️' },
    { lvl: 1, w: 'Fut|ter', e: '🌾' },
    { lvl: 1, w: 'Hir|te', e: '🐑' },
    { lvl: 2, w: 'Schaf|stall', e: '🐑' },
    { lvl: 2, w: 'Schnee|flo|cke', e: '❄️' },
    { lvl: 2, w: 'Woll|so|cken', e: '🧦' },
    { lvl: 3, w: 'Hir|ten|feu|er', e: '🔥', decoy: 'fau' },
    { lvl: 3, w: 'Win|ter|man|tel', e: '🧥', decoy: 'mal' }
  ]);
  add('blitz', 'schaeferei', [
    { lvl: 1, w: 'Heu', no: ['Hau', 'neu'] },
    { lvl: 1, w: 'Stall', no: ['Stahl', 'still'] },
    { lvl: 1, w: 'Fell', no: ['Feld', 'fett'] },
    { lvl: 2, w: 'Schäfer', no: ['Schläfer', 'Schälen'] },
    { lvl: 2, w: 'Lämmchen', no: ['Lämpchen', 'Kämmchen'] },
    { lvl: 2, w: 'Krippe', no: ['Klippe', 'Rippe'] },
    { lvl: 3, w: 'Winterweide', no: ['Sommerweide', 'Winterwelle'] },
    { lvl: 3, w: 'Hirtenstab', no: ['Hirtenhut', 'Hirtenstadt'] }
  ]);
  gast('schaeferei', { legen: 2 });
  add('legen', 'schaeferei', [
    { lvl: 1, w: 'Fell', e: '🐑' },
    { lvl: 1, w: 'Heu', e: '🌾' },
    { lvl: 1, w: 'Lamm', e: '🐑' },
    { lvl: 2, w: 'Schal', e: '🧣' },
    { lvl: 2, w: 'Wol|le', e: '🧶' },
    { lvl: 2, w: 'Krip|pe', e: '⭐' },
    { lvl: 3, w: 'Schaf|stall', e: '🐑', decoy: 'w' },
    { lvl: 3, w: 'Hir|ten|hund', e: '🐕', decoy: 't' },
    { lvl: 3, w: 'Woll|de|cke', e: '🧶', decoy: 'k' }
  ]);

  /* ---------- Weberei: Satzpuzzle und Satztreppe am Winterabend, Gast: Wortschlange ---------- */
  add('puzzle', 'weberei', [
    { lvl: 1, s: 'Die Weberin webt einen Schal.', chunks: ['Die Weberin', 'webt', 'einen', 'Schal.'] },
    { lvl: 1, s: 'Das Garn ist rot.', chunks: ['Das Garn', 'ist', 'rot.'] },
    { lvl: 1, s: 'Wir weben bei Kerzenlicht.', chunks: ['Wir', 'weben', 'bei Kerzenlicht.'] },
    { lvl: 2, s: 'Die warme Decke ist aus Schafwolle.', chunks: ['Die warme Decke', 'ist', 'aus Schafwolle.'] },
    { lvl: 2, s: 'Draußen schneit es, drinnen klappert der Webstuhl.', chunks: ['Draußen', 'schneit es,', 'drinnen', 'klappert', 'der Webstuhl.'] },
    { lvl: 2, s: 'Für Weihnachten webt sie ein Band mit Sternen.', chunks: ['Für Weihnachten', 'webt sie', 'ein Band', 'mit Sternen.'] },
    { lvl: 3, s: 'An langen Winterabenden saßen die Frauen früher gemeinsam in der Spinnstube.', chunks: ['An langen Winterabenden', 'saßen', 'die Frauen früher', 'gemeinsam', 'in der Spinnstube.'] },
    { lvl: 3, s: 'Der Faden muss fest gespannt sein, sonst wird das Tuch nicht gleichmäßig.', chunks: ['Der Faden', 'muss fest gespannt sein,', 'sonst wird', 'das Tuch', 'nicht gleichmäßig.'] }
  ]);
  add('treppe', 'weberei', [
    { lvl: 1, steps: ['Der Schal.', 'Der Schal ist warm.', 'Der rote Schal ist warm.'], check: { s: 'Der Schal ist kalt.', r: false } },
    { lvl: 1, steps: ['Die Decke.', 'Die Decke ist weich.', 'Die dicke Decke ist weich.'], check: { s: 'Die Decke ist weich.', r: true } },
    { lvl: 1, steps: ['Das Garn.', 'Das Garn ist blau.', 'Blaues Garn liegt im Korb.'], check: { s: 'Das Garn liegt im Korb.', r: true } },
    { lvl: 2, steps: ['Die Weberin.', 'Die Weberin webt.', 'Die Weberin webt ein Tuch.', 'Die Weberin webt ein Tuch für den Winter.'], check: { s: 'Die Weberin webt ein Tuch für den Sommer.', r: false } },
    { lvl: 2, steps: ['Der Webstuhl.', 'Der Webstuhl klappert.', 'Der Webstuhl klappert in der Stube.', 'Der alte Webstuhl klappert in der warmen Stube.'], check: { s: 'Der Webstuhl steht draußen im Schnee.', r: false } },
    { lvl: 2, steps: ['Die Mütze.', 'Die Mütze ist gestrickt.', 'Die Mütze ist aus Wolle gestrickt.', 'Die bunte Mütze ist aus weicher Wolle gestrickt.'], check: { s: 'Die Mütze ist aus Wolle.', r: true } },
    { lvl: 3, steps: ['Die Spinnstube.', 'Die Spinnstube ist warm.', 'In der Spinnstube ist es warm und hell.', 'Am Winterabend ist es in der Spinnstube warm und hell.', 'Am Winterabend ist es in der Spinnstube warm und hell, und alle erzählen Geschichten.'], check: { s: 'In der Spinnstube erzählen alle Geschichten.', r: true } },
    { lvl: 3, steps: ['Der Teppich.', 'Der Teppich wächst.', 'Der Teppich wächst Reihe für Reihe.', 'Der dicke Teppich wächst Reihe für Reihe am Webstuhl.', 'Bis zum Frühling wächst der dicke Teppich Reihe für Reihe am Webstuhl.'], check: { s: 'Der Teppich ist schon im Herbst fertig.', r: false } }
  ]);
  gast('weberei', { schlange: 2 });
  add('schlange', 'weberei', [
    { lvl: 1, s: 'Der Schal ist rot.' },
    { lvl: 1, s: 'Wir weben ein Tuch.' },
    { lvl: 1, s: 'Es schneit leise.' },
    { lvl: 2, s: 'Am Abend klappert der Webstuhl.' },
    { lvl: 2, s: 'Die Wolle wärmt uns im Winter.' },
    { lvl: 2, s: 'Die Weberin webt ein Band mit Sternen.' },
    { lvl: 3, s: 'Im Winter sitzen die Weberinnen am warmen Kachelofen.' },
    { lvl: 3, s: 'Das Weberschiffchen flitzt zwischen den Fäden hin und her.' },
    { lvl: 3, s: 'Nach Lichtmess stellen die Spinnerinnen ihre Spinnräder fort.' }
  ]);

  /* ---------- Korbmacherei: Wörter flechten und Lücken füllen, Gast: Lagewörter ---------- */
  add('kompo', 'korb', [
    { lvl: 1, parts: ['Holz', 'korb'], w: 'Holz|korb', e: '🧺' },
    { lvl: 1, parts: ['Nuss', 'korb'], w: 'Nuss|korb', e: '🌰' },
    { lvl: 1, parts: ['Schnee', 'ball'], w: 'Schnee|ball', e: '❄️' },
    { lvl: 2, parts: ['Weiden', 'stern'], w: 'Wei|den|stern', e: '⭐' },
    { lvl: 2, parts: ['Ofen', 'bank'], w: 'O|fen|bank', e: '🪑' },
    { lvl: 2, parts: ['Tannen', 'zweig'], w: 'Tan|nen|zweig', e: '🌲' },
    { lvl: 3, parts: ['Weihnachts', 'korb'], w: 'Weih|nachts|korb', e: '🧺', decoy: ['Winter'] },
    { lvl: 3, parts: ['Flecht', 'arbeit'], w: 'Flecht|ar|beit', decoy: ['Fleck'] }
  ]);
  add('luecke', 'korb', [
    { lvl: 1, s: 'Der Schnee ist _.', ok: 'weiß', no: ['weit', 'Eis'] },
    { lvl: 1, s: 'Wir flechten einen _.', ok: 'Stern', no: ['Stein', 'Sturm'] },
    { lvl: 1, s: 'Im Korb liegt _.', ok: 'Holz', no: ['Hals', 'Hose'] },
    { lvl: 2, s: 'Im Winter schneidet man die Ruten der _.', ok: 'Weiden', no: ['Wiesen', 'Waben'] },
    { lvl: 2, s: 'Den Nusskorb stellen wir auf den _.', ok: 'Tisch', no: ['Fisch', 'Tusch'] },
    { lvl: 2, s: 'Am Abend sitzt die Korbmacherin am warmen _.', ok: 'Ofen', no: ['Ohren', 'Hafen'] },
    { lvl: 3, s: 'Die geschnittenen Ruten werden gebündelt. Bis zum Flechten müssen sie lange _.', ok: 'trocknen', no: ['tropfen', 'trommeln'] },
    { lvl: 3, s: 'Für den Adventsmarkt flicht die Korbmacherin kleine Körbchen. Darin verschenkt man Äpfel und _.', ok: 'Nüsse', no: ['Nester', 'Nadeln'] }
  ]);
  gast('korb', { praep: 2 });
  add('praep', 'korb', [
    { lvl: 1, s: 'Der Apfel liegt im Korb.', obj: { e: '🍎', t: 'Apfel' }, ref: { e: '🧺', t: 'Korb' }, ok: 'in', opts: ['in', 'neben', 'unter'] },
    { lvl: 1, s: 'Die Katze sitzt neben dem Korb.', obj: { e: '🐈', t: 'Katze' }, ref: { e: '🧺', t: 'Korb' }, ok: 'neben', opts: ['auf', 'neben', 'in'] },
    { lvl: 1, s: 'Der Stern liegt auf dem Korb.', obj: { e: '⭐', t: 'Stern' }, ref: { e: '🧺', t: 'Korb' }, ok: 'auf', opts: ['unter', 'neben', 'auf'] },
    { lvl: 2, s: 'Unter dem Korb versteckt sich eine Maus.', obj: { e: '🐭', t: 'Maus' }, ref: { e: '🧺', t: 'Korb' }, ok: 'unter', opts: ['unter', 'auf', 'hinter'] },
    { lvl: 2, s: 'Die Kerze steht zwischen zwei Körben.', obj: { e: '🕯️', t: 'Kerze' }, ref: { e: '🧺', t: 'Körbe' }, ok: 'zwischen', opts: ['vor', 'zwischen', 'in'] },
    { lvl: 2, s: 'Über der Tür hängt ein Kranz aus Weiden.', obj: { e: '🌿', t: 'Kranz' }, ref: { e: '🚪', t: 'Tür' }, ok: 'über', opts: ['neben', 'unter', 'über'] },
    { lvl: 3, s: 'Die Korbmacherin stellt den Schlitten hinter das Haus. Dort steht er bis zum nächsten Schnee.', obj: { e: '🛷', t: 'Schlitten' }, ref: { e: '🏠', t: 'Haus' }, ok: 'hinter', opts: ['hinter', 'vor', 'auf'] },
    { lvl: 3, s: 'Ein Rotkehlchen sitzt auf dem Weidenkorb. Es pickt Krümel vom Rand.', obj: { e: '🐦', t: 'Rotkehlchen' }, ref: { e: '🧺', t: 'Weidenkorb' }, ok: 'auf', opts: ['in', 'auf', 'neben'] },
    { lvl: 3, s: 'Die Tannenzweige liegen im großen Korb. Daraus binden wir den Adventskranz.', obj: { e: '🌲', t: 'Tannenzweige' }, ref: { e: '🧺', t: 'Korb' }, ok: 'in', opts: ['unter', 'hinter', 'in'] }
  ]);

  /* ---------- Töpferei: Lies und tu es, Wer ist gemeint? Gast: Rezepte ---------- */
  var krug = { id: 'krug', e: 'svg:krug', label: 'Krug' }, ofen = { id: 'ofen', e: 'svg:ofen', label: 'Ofen' };
  add('tu', 'toepferei', [
    { lvl: 1, s: 'Tipp auf den Ofen.', things: [krug, ofen, { id: 'stein', e: 'svg:stein', label: 'Stein' }], ans: { tap: 'ofen' } },
    { lvl: 1, s: 'Tipp auf den Stern.', things: [{ id: 'topf', e: 'svg:topf', label: 'Topf' }, { id: 'stern', e: '⭐', label: 'Stern' }, { id: 'apfel', e: '🍎', label: 'Apfel' }], ans: { tap: 'stern' } },
    { lvl: 1, s: 'Leg den Stern in die Schale.', things: [{ id: 'stern', e: '⭐', label: 'Stern' }, { id: 'schnee', e: '❄️', label: 'Schnee' }],
      targets: [{ id: 'schale', e: 'svg:schale', label: 'Schale' }, { id: 'kanne', e: 'svg:kanne', label: 'Kanne' }], ans: { drag: 'stern', to: 'schale' } },
    { lvl: 2, s: 'Stell die Kerze in die Schale, nicht in den Krug.', things: [{ id: 'kerze', e: '🕯️', label: 'Kerze' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      targets: [krug, { id: 'schale', e: 'svg:schale', label: 'Schale' }], ans: { drag: 'kerze', to: 'schale' } },
    { lvl: 2, s: 'Der Tee ist heiß. Gieß ihn in die Kanne.', things: [{ id: 'tee', e: '🍵', label: 'Tee' }, { id: 'schnee', e: '❄️', label: 'Schnee' }],
      targets: [ofen, { id: 'kanne', e: 'svg:kanne', label: 'Kanne' }], ans: { drag: 'tee', to: 'kanne' } },
    { lvl: 2, s: 'Leg ein Stück Holz in den Ofen.', things: [{ id: 'ton', e: 'svg:ton', label: 'Ton' }, { id: 'holz', e: 'svg:holz', label: 'Holz' }],
      targets: [ofen, { id: 'topf', e: 'svg:topf', label: 'Topf' }], ans: { drag: 'holz', to: 'ofen' } },
    { lvl: 3, s: 'Feuchter Ton darf nicht frieren, sonst bröckelt er. Bring den Ton zum warmen Ofen.', things: [{ id: 'ton', e: 'svg:ton', label: 'Ton' }, { id: 'stein', e: 'svg:stein', label: 'Stein' }],
      targets: [{ id: 'schnee', e: '❄️', label: 'Schnee' }, ofen], ans: { drag: 'ton', to: 'ofen' } },
    { lvl: 3, s: 'Die kleine Schale ist ein Geschenk. Leg sie zu den Sternen, nicht zu den Krügen.',
      things: [{ id: 'gross', e: 'svg:schale', label: 'Schale', size: 1.3 }, { id: 'klein', e: 'svg:schale', label: 'Schale', size: 0.7 }],
      targets: [{ id: 'kruege', e: 'svg:krug', label: 'Krüge' }, { id: 'sterne', e: '⭐', label: 'Sterne' }], ans: { drag: 'klein', to: 'sterne' } }
  ]);
  add('wer', 'toepferei', [
    { lvl: 1, s: 'Der Junge formt eine Schale. *Sie* ist rund.', opts: [{ t: 'Junge', e: '👦' }, { t: 'Schale', e: 'svg:schale' }], ok: 1 },
    { lvl: 1, s: 'Die Töpferin hat einen Ofen. *Er* ist heiß.', opts: [{ t: 'Töpferin', e: '👩' }, { t: 'Ofen', e: 'svg:ofen' }], ok: 1 },
    { lvl: 1, s: 'Das Mädchen sieht den Schnee. *Es* friert.', opts: [{ t: 'Mädchen', e: '👧' }, { t: 'Schnee', e: '❄️' }], ok: 0 },
    { lvl: 2, s: 'Die Töpferin formt einen kleinen Stern. Sie hängt *ihn* an den Christbaum.', opts: [{ t: 'Töpferin', e: '👩' }, { t: 'Stern', e: '⭐' }], ok: 1 },
    { lvl: 2, s: 'Der Ofen brennt die ganze Nacht. Am Morgen ist *er* noch warm.', opts: [{ t: 'Ofen', e: 'svg:ofen' }, { t: 'Nacht', e: '🌙' }], ok: 0 },
    { lvl: 2, s: 'Das Mädchen bringt dem Töpfer Tee. *Er* trinkt ihn am Ofen.', opts: [{ t: 'Mädchen', e: '👧' }, { t: 'Töpfer', e: '👨' }, { t: 'Tee', e: '🍵' }], ok: 1 },
    { lvl: 3, s: 'Die Töpferin stellt die Schalen in den Ofen. Der Ofen wird sehr heiß. Am nächsten Tag holt sie *sie* vorsichtig heraus.', opts: [{ t: 'Töpferin', e: '👩' }, { t: 'Schalen', e: 'svg:schale' }, { t: 'Ofen', e: 'svg:ofen' }], ok: 1 },
    { lvl: 3, s: 'Der Junge schenkt seiner Großmutter einen Krug. *Sie* stellt Tannenzweige hinein.', opts: [{ t: 'Junge', e: '👦' }, { t: 'Großmutter', e: '👵' }, { t: 'Krug', e: 'svg:krug' }], ok: 1 }
  ]);
  gast('toepferei', { rezept: 2 });
  add('rezept', 'toepferei', [
    { lvl: 1, title: 'Bratäpfel in der Tonform', text: 'Wir brauchen Äpfel, Nüsse und Honig.',
      things: [{ id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'nuss', e: '🌰', label: 'Nüsse' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'fisch', e: '🐟', label: 'Fisch' }, { id: 'salz', e: '🧂', label: 'Salz' }],
      need: ['apfel', 'nuss', 'honig'] },
    { lvl: 1, title: 'Tee im Tonkrug', text: 'Wir brauchen Tee, Wasser und Honig.',
      things: [{ id: 'tee', e: '🍵', label: 'Tee' }, { id: 'wasser', e: '💧', label: 'Wasser' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'brot', e: '🍞', label: 'Brot' }, { id: 'ei', e: '🥚', label: 'Ei' }],
      need: ['tee', 'wasser', 'honig'] },
    { lvl: 1, title: 'Suppe im Tontopf', text: 'Wir brauchen Kartoffeln, Möhren und Salz.',
      things: [{ id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }, { id: 'moehre', e: '🥕', label: 'Möhren' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'apfel', e: '🍎', label: 'Apfel' }, { id: 'kirsche', e: '🍒', label: 'Kirschen' }],
      need: ['kartoffel', 'moehre', 'salz'] },
    { lvl: 2, title: 'Heißer Apfelsaft', text: 'Wir wärmen Apfelsaft im Tonkrug. Dazu kommen Orangenscheiben und ein Löffel Honig.',
      things: [{ id: 'saft', e: '🧃', label: 'Apfelsaft' }, { id: 'orange', e: '🍊', label: 'Orange' }, { id: 'honig', e: '🍯', label: 'Honig' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'ei', e: '🥚', label: 'Ei' }],
      need: ['saft', 'orange', 'honig'] },
    { lvl: 2, title: 'Hirsebrei', text: 'Im Tontopf kochen wir Hirse mit Milch. Darauf kommen Äpfel und Rosinen.',
      things: [{ id: 'hirse', e: '🌾', label: 'Hirse' }, { id: 'milch', e: '🥛', label: 'Milch' }, { id: 'apfel', e: '🍎', label: 'Äpfel' }, { id: 'rosinen', e: '🍇', label: 'Rosinen' }, { id: 'fisch', e: '🐟', label: 'Fisch' }, { id: 'tomate', e: '🍅', label: 'Tomate' }],
      need: ['hirse', 'milch', 'apfel', 'rosinen'] },
    { lvl: 2, title: 'Sternplätzchen', text: 'Wir brauchen Mehl, Butter, Zucker und ein Ei. Wir backen die Sterne auf einer Tonplatte.',
      things: [{ id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'butter', e: '🧈', label: 'Butter' }, { id: 'zucker', e: '🍬', label: 'Zucker' }, { id: 'ei', e: '🥚', label: 'Ei' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'gurke', e: '🥒', label: 'Gurke' }],
      need: ['mehl', 'butter', 'zucker', 'ei'] },
    { lvl: 3, title: 'Ofenkartoffeln im Tontopf', text: 'Die Töpferin legt Kartoffeln und Zwiebeln in den Tontopf. Sie streut Salz und Kräuter darüber. Den Käse lassen wir heute weg.',
      things: [{ id: 'kartoffel', e: '🥔', label: 'Kartoffeln' }, { id: 'zwiebel', e: '🧅', label: 'Zwiebeln' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'kraeuter', e: '🌿', label: 'Kräuter' }, { id: 'kaese', e: '🧀', label: 'Käse' }, { id: 'apfel', e: '🍎', label: 'Apfel' }],
      need: ['kartoffel', 'zwiebel', 'salz', 'kraeuter'] },
    { lvl: 3, title: 'Futterschale für die Vögel', text: 'Für die Vögel füllen wir eine alte Tonschale mit Sonnenblumenkernen, Haferflocken und Fett. Salz und Brot sind nicht gut für Vögel.',
      things: [{ id: 'kerne', e: '🌻', label: 'Sonnenblumenkerne' }, { id: 'hafer', e: '🌾', label: 'Haferflocken' }, { id: 'fett', e: '🧈', label: 'Fett' }, { id: 'salz', e: '🧂', label: 'Salz' }, { id: 'brot', e: '🍞', label: 'Brot' }],
      need: ['kerne', 'hafer', 'fett'] },
    { lvl: 3, title: 'Lebkuchen aus der Tonform', text: 'Für den Lebkuchen rühren wir Honig, Mehl und gemahlene Nüsse zusammen. Dann drücken wir den Teig in eine Form aus Ton. Rosinen kommen diesmal nicht hinein.',
      things: [{ id: 'honig', e: '🍯', label: 'Honig' }, { id: 'mehl', e: '🌾', label: 'Mehl' }, { id: 'nuss', e: '🌰', label: 'Nüsse' }, { id: 'rosinen', e: '🍇', label: 'Rosinen' }, { id: 'milch', e: '🥛', label: 'Milch' }],
      need: ['honig', 'mehl', 'nuss'] }
  ]);

  /* ---------- Imkerei und Kerzen: W-Fragen und Reihenfolgen, Gast: Paare ---------- */
  add('wfrage', 'imkerei', [
    { lvl: 1, text: 'Im Winter ist es kalt. Die Bienen sind im Stock. Sie sitzen eng zusammen.', q: 'Wo sind die Bienen?', a: ['Stock'] },
    { lvl: 1, text: 'Der Imker zieht Kerzen. Das Wachs ist gelb. Es riecht nach Honig.', q: 'Wonach riecht das Wachs?', a: ['Honig'] },
    { lvl: 1, text: 'Die Imkerin hat Honig. Er kommt in den Tee.', q: 'Wohin kommt der Honig?', a: ['Tee'] },
    { lvl: 2, text: 'Die Bienen bilden im Winter eine Traube. In der Mitte sitzt die Königin. Dort ist es schön warm.', q: 'Wer sitzt in der Mitte?', a: ['Königin'] },
    { lvl: 2, text: 'Vor dem Flugloch liegt Schnee. Der Imker fegt ihn vorsichtig weg. So bekommen die Bienen Luft.', q: 'Was fegt der Imker weg?', a: ['Schnee'] },
    { lvl: 2, text: 'Im Advent ziehen die Kinder Kerzen. Sie tauchen den Docht immer wieder ins Wachs.', q: 'Wann ziehen die Kinder Kerzen?', a: ['Advent'] },
    { lvl: 3, text: 'Im Winter fliegen die Bienen kaum aus. Sie fressen den Honig, den sie im Sommer gesammelt haben. Mit ihren Flügelmuskeln zittern sie, damit es im Stock warm bleibt.', q: 'Was fressen die Bienen im Winter?', a: ['Honig'] },
    { lvl: 3, text: 'An einem sonnigen Tag im Februar fliegen die ersten Bienen hinaus. Sie machen ihren Reinigungsflug. Danach sieht man kleine gelbe Punkte im Schnee.', q: 'In welchem Monat fliegen die ersten Bienen hinaus?', a: ['Februar'] }
  ]);
  add('folge', 'imkerei', [
    { lvl: 1, steps: ['Ich nehme eine Kerze.', 'Ich zünde sie an.', 'Dann wird es hell.'] },
    { lvl: 1, steps: ['Es wird kalt.', 'Die Bienen rücken zusammen.', 'Im Stock bleibt es warm.'] },
    { lvl: 1, steps: ['Der Imker öffnet das Glas.', 'Er holt Honig heraus.', 'Er süßt damit den Tee.'] },
    { lvl: 2, steps: ['Zuerst wärmen wir die Wachsplatte an.', 'Dann legen wir den Docht an den Rand.', 'Wir rollen die Platte fest um den Docht.', 'Zum Schluss ist die Kerze fertig.'] },
    { lvl: 2, steps: ['Im Herbst füttert der Imker die Bienen.', 'Im Winter sitzen sie in der Traube.', 'Im Frühling fliegen sie wieder aus.'] },
    { lvl: 2, steps: ['Am Abend wird es früh dunkel.', 'Die Familie stellt eine Kerze ins Fenster.', 'Draußen sehen die Leute das warme Licht.'] },
    { lvl: 3, steps: ['Im Sommer bauen die Bienen Waben aus Wachs.', 'Später nimmt der Imker die alten Waben heraus.', 'Im Winter schmilzt er das Wachs und gießt es in Blöcke.', 'Daraus ziehen die Kinder im Advent ihre Kerzen.'] },
    { lvl: 3, steps: ['Zu Lichtmess werden in der Kirche die Kerzen geweiht.', 'Danach werden die Tage merklich länger.', 'Bald blühen die ersten Schneeglöckchen.', 'An sonnigen Tagen besuchen die Bienen die Blüten.'] }
  ]);
  gast('imkerei', { paare: 2 });
  add('paare', 'imkerei', [
    { lvl: 1, kind: 'bild', pairs: [['Biene', '🐝'], ['Kerze', '🕯️'], ['Honig', '🍯'], ['Stern', '⭐']] },
    { lvl: 1, kind: 'gegenteil', pairs: [['kalt', 'warm'], ['dick', 'dünn'], ['alt', 'neu'], ['voll', 'leer']] },
    { lvl: 1, kind: 'reim', pairs: [['Wachs', 'Dachs'], ['Schnee', 'Tee'], ['Stock', 'Rock'], ['Licht', 'dicht']] },
    { lvl: 2, kind: 'bild', pairs: [['Schneemann', '⛄'], ['Tannenbaum', '🎄'], ['Schlitten', '🛷'], ['Glocke', '🔔'], ['Handschuh', '🧤']] },
    { lvl: 2, kind: 'reim', pairs: [['Wabe', 'Gabe'], ['Docht', 'kocht'], ['Biene', 'Schiene'], ['Flocke', 'Socke']] },
    { lvl: 2, kind: 'gegenteil', pairs: [['drinnen', 'draußen'], ['schmelzen', 'gefrieren'], ['früh', 'spät'], ['süß', 'sauer']] },
    { lvl: 3, kind: 'gegenteil', pairs: [['anzünden', 'auslöschen'], ['flüssig', 'fest'], ['schwer', 'leicht'], ['sammeln', 'verteilen'], ['geschlossen', 'geöffnet']] },
    { lvl: 3, kind: 'reim', pairs: [['Bienenhaus', 'Nikolaus'], ['Kerzenlicht', 'Gedicht'], ['Honigtopf', 'Lockenkopf'], ['Flügelschlag', 'Wintertag']] },
    { lvl: 3, kind: 'bild', pairs: [['Honigglas', '🍯'], ['Kerzenlicht', '🕯️'], ['Schneeflocke', '❄️'], ['Weihnachtsbaum', '🎄'], ['Nikolausstiefel', '👢']] }
  ]);

  /* ================= Tagesrätsel des Winters ================= */
  C.tagesfund = C.tagesfund || {};
  C.tagesfund[SE] = [
    { id: 'hwi_tag1', lvl: 1, lines: ['Ich bin klein und braun.', 'Ich habe eine harte Schale.', 'Das Eichhörnchen sucht mich.'],
      opts: [{ t: 'Nuss', e: '🌰' }, { t: 'Ei', e: '🥚' }, { t: 'Knopf', e: '🔘' }], ok: 0 },
    { id: 'hwi_tag2', lvl: 1, lines: ['Ich bin weiß und leicht.', 'Ich falle vom Himmel.', 'In der Hand schmelze ich.'],
      opts: [{ t: 'Wolke', e: '☁️' }, { t: 'Schneeflocke', e: '❄️' }, { t: 'Stern', e: '⭐' }], ok: 1 },
    { id: 'hwi_tag3', lvl: 1, lines: ['Ich bin aus Wachs.', 'Ich habe einen Docht.', 'Ich mache es hell.'],
      opts: [{ t: 'Honig', e: '🍯' }, { t: 'Lampe', e: '💡' }, { t: 'Kerze', e: '🕯️' }], ok: 2 },
    { id: 'hwi_tag4', lvl: 1, lines: ['Ich bin glatt und rund.', 'Ich lag lange im Bach.', 'Ich bin kalt und grau.'],
      opts: [{ t: 'Kiesel', e: '⚪' }, { t: 'Apfel', e: '🍎' }, { t: 'Wolle', e: '🧶' }], ok: 0 },
    { id: 'hwi_tag5', lvl: 1, lines: ['Ich bin rot und rund.', 'Ich liege im Nikolausstiefel.'],
      opts: [{ t: 'Tomate', e: '🍅' }, { t: 'Apfel', e: '🍎' }, { t: 'Ball', e: '⚽' }], ok: 1 },
    { id: 'hwi_tag6', lvl: 1, lines: ['Ich bin hart und kalt.', 'Ich hänge am Dach.', 'Ich bin spitz und klar.'],
      opts: [{ t: 'Nagel', e: '🔩' }, { t: 'Stern', e: '⭐' }, { t: 'Eiszapfen', e: '🧊' }], ok: 2 },
    { id: 'hwi_tag7', lvl: 1, lines: ['Ich bin rund und weich.', 'Ich bin aus Wolle.', 'Die Katze spielt mit mir.'],
      opts: [{ t: 'Wollknäuel', e: '🧶' }, { t: 'Kastanie', e: '🌰' }, { t: 'Ei', e: '🥚' }], ok: 0 },
    { id: 'hwi_tag8', lvl: 2, lines: ['Ich bin ein Stern aus Halmen.', 'Man hängt mich an den Christbaum.', 'Ich glänze golden im Kerzenlicht.'],
      opts: [{ t: 'Glocke', e: '🔔' }, { t: 'Strohstern', e: '⭐' }, { t: 'Lebkuchen', e: '🍪' }], ok: 1 },
    { id: 'hwi_tag9', lvl: 2, lines: ['Ich bin leicht und weich.', 'Das Huhn hat sehr viele von mir.', 'Wenn der Wind weht, fliege ich davon.'],
      opts: [{ t: 'Ei', e: '🥚' }, { t: 'Korn', e: '🌾' }, { t: 'Feder', e: '🕊️' }], ok: 2 },
    { id: 'hwi_tag10', lvl: 2, lines: ['Ich bin klein, rund und rot.', 'Ich wachse im Winter an der Stechpalme.', 'Die Vögel fressen mich gern.'],
      opts: [{ t: 'Beere', e: '🍒' }, { t: 'Knopf', e: '🔘' }, { t: 'Nuss', e: '🌰' }], ok: 0 },
    { id: 'hwi_tag11', lvl: 2, lines: ['Ich bin aus Ton gebrannt.', 'Ich habe fünf Zacken.', 'Man hängt mich ans Fenster.'],
      opts: [{ t: 'Krug', e: '🏺' }, { t: 'Tonstern', e: '⭐' }, { t: 'Teller', e: '🍽️' }], ok: 1 },
    { id: 'hwi_tag12', lvl: 2, lines: ['Ich bin weich und weiß.', 'Ich hing am Zaun der Schafweide.', 'Daraus kann man einen Faden spinnen.'],
      opts: [{ t: 'Schneeflocke', e: '❄️' }, { t: 'Blatt', e: '🍂' }, { t: 'Wollflocke', e: '🐑' }], ok: 2 },
    { id: 'hwi_tag13', lvl: 2, lines: ['Ich bin dünn und lang.', 'Ich komme vom Weidenbaum am Bach.', 'Die Korbmacherin flicht mit mir.'],
      opts: [{ t: 'Weidenrute', e: '🌿' }, { t: 'Nagel', e: '🔩' }, { t: 'Faden', e: '🧵' }], ok: 0 },
    { id: 'hwi_tag14', lvl: 2, lines: ['Ich bin ein Haus, aber niemand wohnt darin.', 'Im Sommer trug mich eine Schnecke.'],
      opts: [{ t: 'Nussschale', e: '🌰' }, { t: 'Schneckenhaus', e: '🐚' }, { t: 'Eierschale', e: '🥚' }], ok: 1 },
    { id: 'hwi_tag15', lvl: 3, lines: ['Ich bin eine kleine Platte aus Wachs.', 'Ich habe viele Zellen mit sechs Ecken.', 'Die Bienen haben mich gebaut und mit Honig gefüllt.'],
      opts: [{ t: 'Kerze', e: '🕯️' }, { t: 'Ziegel', e: '🧱' }, { t: 'Wabe', e: '🍯' }], ok: 2 },
    { id: 'hwi_tag16', lvl: 3, lines: ['Ich stehe aufrecht auf dem Ast der Tanne.', 'Im Winter falle ich auseinander, Schuppe für Schuppe.', 'Nur meine Spindel bleibt am Zweig zurück.'],
      opts: [{ t: 'Tannenzapfen', e: '🌲' }, { t: 'Eichel', e: '🌰' }, { t: 'Vogelnest', e: '🐦' }], ok: 0 },
    { id: 'hwi_tag17', lvl: 3, lines: ['Ich bin ein Zweig, der im Winter grün bleibt.', 'Ich wachse hoch oben auf Apfelbäumen und Pappeln.', 'Meine weißen Beeren sind klebrig.'],
      opts: [{ t: 'Tannenzweig', e: '🌲' }, { t: 'Mistelzweig', e: '🌿' }, { t: 'Efeublatt', e: '🍃' }], ok: 1 },
    { id: 'hwi_tag18', lvl: 3, lines: ['Ich bin aus Eisen und habe die Form eines U.', 'Der Schmied hat mich für ein Pferd gemacht.', 'Viele hängen mich als Glücksbringer über die Tür.'],
      opts: [{ t: 'Schlüssel', e: '🔑' }, { t: 'Nagel', e: '🔩' }, { t: 'Hufeisen', e: '🐴' }], ok: 2 },
    { id: 'hwi_tag19', lvl: 3, lines: ['Ich bin ein roter Apfel mit einer kleinen Kerze darin.', 'Beim Adventsgärtlein trägt jedes Kind mich in die Spirale aus Tannengrün.', 'Dort leuchte ich weiter, wenn das Kind zurückgeht.'],
      opts: [{ t: 'Apfellicht', e: '🍎' }, { t: 'Laterne', e: '🏮' }, { t: 'Glaskugel', e: '🔮' }], ok: 0 },
    { id: 'hwi_tag20', lvl: 3, lines: ['Ich bin fein und weiß wie Schnee.', 'Doch ich schmelze nicht in der Hand.', 'Der Müller hat mich aus Körnern gemahlen.'],
      opts: [{ t: 'Zucker', e: '🍬' }, { t: 'Mehl', e: '🌾' }, { t: 'Schnee', e: '❄️' }], ok: 1 },
    { id: 'hwi_tag21', lvl: 3, lines: ['Ich bin klein, hart und habe drei Kanten.', 'Im Herbst falle ich von der Buche.', 'Im Winter suchen Mäuse und Eichhörnchen unter dem Schnee nach mir.'],
      opts: [{ t: 'Fichtenzapfen', e: '🌲' }, { t: 'Hagebutte', e: '🍒' }, { t: 'Buchecker', e: '🌰' }], ok: 2 }
  ];
})(window.L = window.L || {});
