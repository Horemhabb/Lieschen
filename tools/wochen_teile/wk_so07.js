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
