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
