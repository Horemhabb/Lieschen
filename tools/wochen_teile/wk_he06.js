/* Lieschen – Herbstwoche 6: Most und Traubensaft pressen (wk_he06). Kurzschrift wie in herbst_00_basis.js. */
(function (L) {
  'use strict';
  var C = L.content;
  C.wochen = C.wochen || {};
  // Die acht neuen Formen laden erst nach den Inhalten: Listen hier anlegen.
  C.wortleiter = C.wortleiter || []; C.weg = C.weg || []; C.dialog = C.dialog || []; C.fehler = C.fehler || [];
  C.wortsuche = C.wortsuche || []; C.minibuch = C.minibuch || []; C.raus = C.raus || []; C.wortfamilie = C.wortfamilie || [];

  /* ---------- Kurzschrift ---------- */
  function sp(s) { return String(s).split(' '); }
  // 'Feld Geld *Korb Held' -> Wörter und Stelle des Wortes mit Stern
  function star(s) {
    var odd = -1, words = sp(s).map(function (x, i) { if (x.charAt(0) === '*') { odd = i; return x.slice(1); } return x; });
    return { words: words, odd: odd };
  }
  // ['apfel 🍎 Äpfel', …] -> [{ id, e, label }]
  function trio(list) {
    return list.map(function (s) { var i = s.indexOf(' '), j = s.indexOf(' ', i + 1); return { id: s.slice(0, i), e: s.slice(i + 1, j), label: s.slice(j + 1) }; });
  }
  // [… 'Pilz', '🍄', 'Baum', '🌳'] ab Stelle from -> [{ t, e }]
  function te(a, from) { var out = [], i; for (i = from; i + 1 < a.length; i += 2) out.push({ t: a[i], e: a[i + 1] }); return out; }
  var F = {
    reim: function (a) { var s = star(a[1]); return { words: s.words, odd: s.odd, rime: a[0] }; },                 // [Reim, 'Wörter mit *']
    ieei: function (a) { return { w: a }; },                                                                        // 'Wort'
    anlaut: function (a) { return a[0].indexOf('_') >= 0 ? { s: a[0], w: a[1] } : { w: a[0], e: a[1] }; },          // [Wort, Bild] oder [Satz mit _, Wort]
    genau: function (a) { return { ok: a[0], no: [a[1], a[2]] }; },                                                 // [richtig, falsch, falsch]
    rf: function (a) { var o = { s: a[0], r: !!a[1] }; if (a[2]) o.why = a[2]; return o; },                         // [Satz, 1|0, warum?]
    silben: function (a) { var o = { w: a[0], e: a[1] }; if (a[2]) o.decoy = a[2]; return o; },                     // [Wort mit |, Bild, Blindsilbe?]
    blitz: function (a) { return { w: a[0], no: [a[1], a[2]] }; },                                                  // [Wort, ähnlich, ähnlich]
    puzzle: function (a) { return { s: a.replace(/\//g, ' '), chunks: a.split('/') }; },                            // 'Der Igel/schläft/im Laub.'
    treppe: function (a) { return { steps: a[0], check: { s: a[1], r: !!a[2] } }; },                                // [[Stufen], Prüfsatz, 1|0]
    kompo: function (a) { var o = { parts: a[0].split('+'), w: a[1] }; if (a[2]) o.e = a[2]; if (a[3]) o.decoy = a[3]; return o; }, // ['Teil+teil', Wort mit |, Bild?, [Blindteil]?]
    luecke: function (a) { return { s: a[0], ok: a[1], no: [a[2], a[3]] }; },                                       // [Satz mit _, richtig, falsch, falsch]
    spur: function (a) { return { form: a[0], say: a[1] }; },
    tu: function (a) {                                                                                              // [Satz, [Dinge], tippen] oder [Satz, [Dinge], ziehen, [Ziele], wohin]
      var o = { s: a[0], things: trio(a[1]) };
      if (a.length > 3) { o.targets = trio(a[3]); o.ans = { drag: a[2], to: a[4] }; } else o.ans = { tap: a[2] };
      return o;
    },
    wer: function (a) { return { s: a[0], opts: te(a, 2), ok: a[1] }; },                                            // [Text mit *Fürwort*, Lösung, t, e, t, e …]
    wfrage: function (a) { return { text: a[0], q: a[1], a: [].concat(a[2]) }; },                                   // [Text, Frage, Antwortwort]
    folge: function (a) { return { steps: a }; },                                                                   // [Satz, Satz, Satz …]
    echo: function (a) { return { title: a[0], text: a[1] }; },
    bild: function (a) { return { s: a[0], opts: [a[1], a[2], a[3]], ok: 0 }; },                                    // [Satz, richtig, falsch, falsch]
    raetsel: function (a) { return { lines: a[0], opts: te(a, 1), ok: 0 }; },                                       // [[Zeilen], Lösung, Bild, t, e, t, e]
    vers: function (a) { return { lines: a[0], ok: a[1], no: [a[2], a[3]] }; },                                     // [[Zeilen mit _], Reimwort, falsch, falsch]
    sortier: function (a) {                                                                                         // [[t, e, t, e …], 'Wörter Korb 1', 'Wörter Korb 2' …]
      var words = [];
      a.slice(1).forEach(function (s, c) { sp(s).forEach(function (w) { words.push({ w: w, c: c }); }); });
      return { cats: te(a[0], 0), words: words };
    },
    paare: function (a) { var p = [], i; for (i = 1; i + 1 < a.length; i += 2) p.push([a[i], a[i + 1]]); return { kind: a[0], pairs: p }; }, // [Art, a, b, a, b …]
    brief: function (a) {                                                                                           // [von, Text, Frage, richtig, falsch, falsch, (Frage …)]
      var qs = [], i;
      for (i = 2; i + 3 < a.length; i += 4) qs.push({ q: a[i], opts: [a[i + 1], a[i + 2], a[i + 3]], ok: 0 });
      return { from: a[0], text: a[1], qs: qs };
    },
    schlange: function (a) { return { s: a }; },                                                                    // 'Satz.'
    malen: function (a) { var st = [], i; for (i = 0; i + 2 < a.length; i += 3) st.push({ s: a[i], obj: a[i + 1], color: a[i + 2] }); return { steps: st }; }, // [Satz, Ding, Farbe, …]
    legen: function (a) { var o = { w: a[0] }; if (a[1]) o.e = a[1]; if (a[2]) o.decoy = a[2]; return o; },         // [Wort, Bild, Blindbuchstabe?]
    rezept: function (a) { return { title: a[0], text: a[1], things: trio(a[2]), need: sp(a[3]) }; },               // [Titel, Text, [Dinge], 'ids']
    praep: function (a) { return { s: a[0], obj: { e: a[1], t: a[2] }, ref: { e: a[3], t: a[4] }, ok: a[5], opts: sp(a[6]) }; },
    wortbild: function (a) { var o = { w: a[0], opts: [a[0], a[1], a[2]] }; if (a[3]) o.e = a[3]; return o; },      // [richtig, falsch, falsch, Bild?]
    wortleiter: function (a) { var w = te(a, 0).map(function (x) { return { w: x.t, e: x.e }; }); return { start: w[0], steps: w.slice(1) }; }, // [Wort, Bild, Wort, Bild …]
    weg: function (a) { return { text: a[0], marks: trio(a[1]), order: sp(a[2]) }; },                               // [Text, [Orte], 'ids in Reihenfolge']
    dialog: function (a) { var l = [], i; for (i = 1; i + 1 < a.length; i += 2) l.push({ s: a[i + 1], f: a[i] }); return { figs: te(a[0], 0), lines: l }; }, // [[t, e, t, e], wer, Satz, wer, Satz …]
    fehler: function (a) { var o = { s: a[0], swap: [a[1], a[2]] }; if (a.length > 3) o.no = a.slice(3); return o; }, // [Satz, richtig, Quatschwort, falsch, falsch]
    wortsuche: function (a) { var o = { words: sp(a[0]) }; if (a[1]) o.e = sp(a[1]); if (a[2]) o.size = a[2]; return o; }, // ['WORT WORT', 'Bild Bild', Größe?]
    minibuch: function (a) { return { title: a[0], e: a[1], pages: a[2], q: { q: a[3], opts: a.slice(4), ok: 0 } }; }, // [Titel, Bild, [Seiten], Frage, richtig, falsch, falsch]
    raus: function (a) { var s = star(a[0]); return { words: s.words, odd: s.odd, why: a[1] }; },                   // ['Wörter mit *', Begründung]
    wortfamilie: function (a) {                                                                                     // [Stamm, Bild, 'Familie', 'fremde Wörter']
      var ja = sp(a[2]);
      return { stamm: a[0], e: a[1], words: ja.concat(sp(a[3])), ok: ja.map(function (_, i) { return i; }) };
    }
  };
  var zahl = {};
  function add(ort, form, stufe, liste) {
    C[form] = C[form] || [];
    liste.forEach(function (a) {
      var k = ort + '_' + form + stufe, o = F[form](a);
      zahl[k] = (zahl[k] || 0) + 1;
      o.id = k + (zahl[k] < 10 ? '0' : '') + zahl[k]; o.lvl = stufe; o.place = ort;
      C[form].push(o);
    });
  }
  function woche(n, name, color, w) {
    var id = 'wk_he' + (n < 10 ? '0' : '') + n;
    C.sheets.push({ id: id, name: name, book: 'Herbst', season: 'herbst', week: n, color: color });
    w.thema = name; C.wochen[id] = w;
  }
  // ort(id, [Name, wen, wohin, wem], unlock, Farbe, mix, intro, draußen[4], Hände[3], Bild)
  function ort(id, n, unlock, color, mix, intro, outdoor, hands, bild) {
    C.places.push({ id: id, sheet: id.slice(0, 7), name: n[0], acc: n[1], to: n[2], dat: n[3], unlock: unlock, color: color, mix: mix,
      intro: intro, outdoor: outdoor, hands: hands, bild: bild });
  }
  function kapitel(id, need, title, text) { C.story.push({ id: id, sheet: id.slice(0, 7), title: title, need: need, text: text }); }

  /* ====================================================================
     Woche 6 (6.–12. Oktober): Most und Traubensaft pressen
     ==================================================================== */
  woche(6, 'Most und Traubensaft pressen', '#7c4a6a', {
    gruss: 'Im Weinberg hängen die Trauben blau und schwer. Heute pressen wir Saft, und die alte Presse knarrt und tropft.',
    vorschau: 'Bald sind die Trauben reif. Dann dreht sich die alte Presse, und süßer Saft rinnt in den Eimer.',
    spruch: ['Die Traube hing am warmen Hang,', 'die Sonne küsste sie so lang.', 'Nun fließt der Saft so süß und klar', 'und schmeckt nach Sommer, Jahr für Jahr.'],
    fund: { e: '🍇', t: 'Weintraube' },
    szene: 'Ein sonniger Herbsthang mit bunten Bäumen. Vorn rechts der Weinberg mit Rebenreihen voller Trauben, einer Helferin und einem Korb, links die hölzerne Presse mit dem Bauern im Hut, einem Kind und Körben voller Obst, in der Mitte ein Wagen mit Fässern und eine graue Katze, hinten der Saftstand mit lila-weiß gestreiftem Dach und bunten Gläsern.'
  });
  ort('wk_he06a', ['Der Weinberg', 'den Weinberg', 'in den Weinberg', 'dem Weinberg'], 0, '#6a4a7a', { ieei: 4, wortleiter: 3 },
    'Am sonnigen Hang stehen die Reben in langen Reihen. Die Trauben hängen blau und grün zwischen den gelben Blättern. Hier sortieren wir Wörter mit ie und ei und klettern die Wortleiter hinauf.',
    ['Such eine Pflanze, die an etwas hochklettert.', 'Leg die Hand auf einen Stein in der Sonne. Ist er warm?', 'Schau eine Traube oder eine Beere ganz genau an. Siehst du den feinen Hauch darauf?', 'Geh einen Hang hinauf und wieder hinunter. Was ist leichter?'],
    ['Zupf Trauben vom Stiel und zähl sie dabei.', 'Leg aus Trauben, Knöpfen oder Perlen eine lange Reihe.', 'Wickle einen Faden um einen Stock, so wie eine Ranke.'],
    'Ein Hang mit Rebenreihen voller blauer und grüner Trauben, gelbes Laub, davor eine Helferin mit einem Korb voller Trauben.');
  add('wk_he06a', 'ieei', 1, ['Biene', 'Stiel', 'Sieb', 'Wiese', 'Wein', 'reif', 'Stein', 'Seil']);
  add('wk_he06a', 'ieei', 2, ['Kie|pe', 'Flie|ge', 'Zie|ge', 'Lied', 'Ei|mer', 'Lei|ter', 'Wein|re|be', 'Ei|dech|se']);
  add('wk_he06a', 'ieei', 3, ['flie|ßen', 'gie|ßen', 'rie|chen', 'schlie|ßen', 'Wein|le|se', 'Wein|trau|be', 'rei|fen', 'Wein|berg|schne|cke']);
  add('wk_he06a', 'wortleiter', 1, [
    ['Glas', '🥛', 'Gras', '🌿'],
    ['Rad', '☸️', 'Bad', '🛁'],
    ['Hose', '👖', 'Rose', '🌹', 'Dose', '🥫'],
    ['Bein', '🦵', 'Wein', '🍷']
  ]);
  add('wk_he06a', 'wortleiter', 2, [
    ['Hase', '🐇', 'Vase', '🏺', 'Nase', '👃'],
    ['Schaf', '🐑', 'Schal', '🧣'],
    ['Rabe', '🐦', 'Rebe', '🍇'],
    ['Brot', '🍞', 'Boot', '⛵']
  ]);
  add('wk_he06a', 'wortleiter', 3, [
    ['Reben', '🍇', 'Raben', '🐦'],
    ['Zelt', '⛺', 'Welt', '🌍'],
    ['Löwe', '🦁', 'Möwe', '🐦'],
    ['Katze', '🐈', 'Tatze', '🐾'],
    ['Rosen', '🌹', 'Hosen', '👖']
  ]);

  ort('wk_he06b', ['Die Presse', 'die Presse', 'zur Presse', 'der Presse'], 1, '#8a5a7a', { tu: 3, luecke: 3 },
    'Unter dem hölzernen Gestell steht die alte Presse. Der Bauer mit dem Hut dreht die Spindel, und aus Trauben und Äpfeln rinnt süßer Saft. Hier lesen wir Aufträge und tun, was sie sagen, und wir füllen Lücken mit dem passenden Wort.',
    ['Drück eine Beere zwischen zwei Fingern. Was kommt heraus?', 'Such draußen etwas, das schwer ist, und etwas, das leicht ist.', 'Riech an einer Frucht. Ist sie schon reif?', 'Schau, ob Wespen an süßen Früchten naschen. Bleib dabei ganz ruhig.'],
    ['Press mit einem Erwachsenen eine halbe Orange oder einen Apfel aus.', 'Dreh einen Deckel fest zu und wieder auf, so wie die Spindel der Presse.', 'Zerdrück ein paar Trauben in einer Schüssel mit dem Löffel.'],
    'Eine hölzerne Saftpresse mit Spindel und Fass, daneben Körbe mit Trauben und Äpfeln, ein Mann mit Hut und ein Kind.');
  add('wk_he06b', 'tu', 1, [
    ['Tipp auf die Traube.', ['traube 🍇 Traube', 'apfel 🍎 Apfel', 'birne 🍐 Birne'], 'traube'],
    ['Tipp auf das Glas.', ['glas 🥛 Glas', 'korb 🧺 Korb', 'hut 🎩 Hut'], 'glas'],
    ['Leg den Apfel in den Korb.', ['apfel 🍎 Apfel', 'blatt 🍂 Blatt'], 'apfel', ['korb 🧺 Korb', 'krug svg:krug Krug'], 'korb'],
    ['Tipp auf die Wespe.', ['wespe 🐝 Wespe', 'kaefer 🐞 Käfer', 'schnecke 🐌 Schnecke'], 'wespe'],
    ['Gib der Katze die Milch.', ['milch 🥛 Milch', 'apfel 🍎 Apfel'], 'milch', ['katze 🐈 Katze', 'hund 🐕 Hund'], 'katze']
  ]);
  add('wk_he06b', 'tu', 2, [
    ['Schütte die Trauben in das Fass.', ['traube 🍇 Trauben', 'nuss 🌰 Nuss'], 'traube', ['fass 🛢️ Fass', 'korb 🧺 Korb'], 'fass'],
    ['Gieß den Saft in den Krug.', ['saft 🧃 Saft', 'wasser 💧 Wasser'], 'saft', ['krug svg:krug Krug', 'schale svg:schale Schale'], 'krug'],
    ['Tipp auf die Frucht, die am Weinstock wächst.', ['traube 🍇 Traube', 'apfel 🍎 Apfel', 'kuerbis 🎃 Kürbis'], 'traube'],
    ['Bring dem Bauern den leeren Korb.', ['korb 🧺 Korb', 'hut 🎩 Hut'], 'korb', ['bauer 👨‍🌾 Bauer', 'katze 🐈 Katze'], 'bauer'],
    ['Tipp auf das Tier, das gern an süßen Trauben nascht.', ['wespe 🐝 Wespe', 'fisch 🐟 Fisch', 'kuh 🐄 Kuh'], 'wespe']
  ]);
  add('wk_he06b', 'tu', 3, [
    ['Die Äpfel müssen zuerst gewaschen werden. Leg den Apfel in die Schale mit Wasser.', ['apfel 🍎 Apfel', 'traube 🍇 Traube'], 'apfel', ['schale svg:schale Wasserschale', 'korb 🧺 Korb'], 'schale'],
    ['Der frische Saft ist trüb und süß. Gib das volle Glas dem Kind, das Durst hat.', ['glas 🥛 Glas', 'apfel 🍎 Apfel'], 'glas', ['kind 🧒 Kind', 'katze 🐈 Katze'], 'kind'],
    ['Eine Wespe summt um die Presse. Scheuch sie nicht fort, sondern leg ihr eine Traube auf den Stein.', ['traube 🍇 Traube', 'saft 🧃 Saft'], 'traube', ['stein svg:stein Stein', 'krug svg:krug Krug'], 'stein'],
    ['Der Bauer hat seinen Hut verloren. Bring ihm den Hut zurück.', ['hut 🎩 Hut', 'korb 🧺 Korb'], 'hut', ['bauer 👨‍🌾 Bauer', 'kind 🧒 Kind'], 'bauer'],
    ['Heute pressen wir nur Trauben. Die Birnen sind noch nicht reif. Leg die Birne zurück in den Korb.', ['birne 🍐 Birne', 'traube 🍇 Traube'], 'birne', ['korb 🧺 Korb', 'fass 🛢️ Fass'], 'korb']
  ]);
  add('wk_he06b', 'luecke', 1, [
    ['Der Saft ist _.', 'süß', 'Fuß', 'Sieb'],
    ['Die Traube ist _.', 'blau', 'Bau', 'Frau'],
    ['Wir drehen die _.', 'Presse', 'Pause', 'Nase'],
    ['Im Eimer ist _.', 'Saft', 'Kraft', 'Satz'],
    ['Der Bauer trägt einen _.', 'Hut', 'gut', 'Mut'],
    ['Die Wespe ist _.', 'gelb', 'Geld', 'Feld']
  ]);
  add('wk_he06b', 'luecke', 2, [
    ['Aus den Trauben fließt roter _.', 'Saft', 'Schaft', 'Stift'],
    ['Die Presse ist aus altem _.', 'Holz', 'Hals', 'Salz'],
    ['Wir sammeln die Trauben in einer _.', 'Kiepe', 'Kappe', 'Kuppe'],
    ['Der Saft läuft in den großen _.', 'Eimer', 'Eifer', 'Imker'],
    ['Am Fass nascht eine kleine _.', 'Wespe', 'Weste', 'Wiese'],
    ['Die Äpfel werden zuerst _.', 'gewaschen', 'gewachsen', 'gewaltig']
  ]);
  add('wk_he06b', 'luecke', 3, [
    ['Der Bauer dreht die schwere Spindel, bis kein Tropfen mehr _.', 'kommt', 'kämmt', 'kocht'],
    ['Der frische Most ist trüb und schmeckt nach _ Äpfeln.', 'reifen', 'rufen', 'raufen'],
    ['Was nach dem Pressen übrig bleibt, nennt man _.', 'Trester', 'Tresor', 'Trichter'],
    ['Damit der Saft lange hält, wird er erhitzt und in Flaschen _.', 'gefüllt', 'gefühlt', 'gefallen'],
    ['Im Weinberg hängen die Trauben an langen _.', 'Reben', 'Raben', 'Rädern'],
    ['Aus Äpfeln und Birnen pressen wir einen goldenen _.', 'Most', 'Mist', 'Mast']
  ]);

  ort('wk_he06c', ['Die Fässer', 'die Fässer', 'zu den Fässern', 'den Fässern'], 3, '#8b6a48', { genau: 3, kompo: 3 },
    'Auf dem Wagen liegen dicke Holzfässer. Darin ruht der neue Saft, bis er in Flaschen kommt, und die Katze sitzt daneben und schaut zu. Hier lesen wir ganz genau und setzen lange Wörter aus kurzen zusammen.',
    ['Klopf an eine Tonne, ein Fass oder einen Baumstamm. Klingt es hohl oder voll?', 'Roll etwas Rundes einen kleinen Hang hinunter.', 'Such draußen etwas aus Holz und etwas aus Metall.', 'Schau, ob irgendwo eine Katze in der Sonne sitzt.'],
    ['Füll ein Glas halb mit Wasser und klopf mit einem Löffel daran. Dann füll es ganz und klopf noch einmal.', 'Bau aus Bauklötzen einen Wagen und lade kleine Dinge auf.', 'Roll aus Knete kleine Fässer und stapel sie aufeinander.'],
    'Ein hölzerner Wagen mit dicken Fässern, daneben eine graue Katze, im Hintergrund ein Obstbaum.');
  add('wk_he06c', 'genau', 1, [
    ['Die Katze sitzt am Fass.', 'Die Katze sitzt am Pass.', 'Die Tatze sitzt am Fass.'],
    ['Der Wagen hat Räder.', 'Der Magen hat Räder.', 'Der Wagen hat Ruder.'],
    ['Im Fass ist Most.', 'Im Fass ist Mist.', 'Im Bass ist Most.'],
    ['Der Saft ist süß.', 'Der Saft ist Fuß.', 'Der Schaft ist süß.'],
    ['Wir rollen das Fass.', 'Wir rollen das Gras.', 'Wir sollen das Fass.']
  ]);
  add('wk_he06c', 'genau', 2, [
    ['Die Fässer liegen auf dem Wagen.', 'Die Fässer fliegen auf dem Wagen.', 'Die Fässer liegen auf dem Magen.'],
    ['Die Katze schnurrt in der Sonne.', 'Die Kasse schnurrt in der Sonne.', 'Die Katze schnurrt in der Sohle.'],
    ['Der Most ruht im kühlen Fass.', 'Der Mast ruht im kühlen Fass.', 'Der Most ruht im kühnen Fass.'],
    ['Das Pferd zieht den schweren Wagen.', 'Das Pferd zieht den schweren Magen.', 'Das Pferd zielt den schweren Wagen.'],
    ['Der Deckel sitzt fest auf dem Fass.', 'Der Deckel sitzt fest auf dem Hass.', 'Der Deckel sitzt fett auf dem Fass.']
  ]);
  add('wk_he06c', 'genau', 3, [
    ['Der Küfer bindet eiserne Reifen um das Fass.', 'Der Käfer bindet eiserne Reifen um das Fass.', 'Der Küfer bindet eiserne Raufen um das Fass.'],
    ['Aus dem kleinen Zapfhahn tropft goldener Saft.', 'Aus dem kleinen Zapfhahn tropft goldener Schaft.', 'Aus dem kleinen Zopfhahn tropft goldener Saft.'],
    ['Die Fässer werden im kühlen Keller gelagert.', 'Die Fässer werden im kühlen Teller gelagert.', 'Die Fässer werden im kühlen Keller gelacht.'],
    ['Die Katze jagt eine Maus zwischen den Fässern.', 'Die Katze jagt eine Mauer zwischen den Fässern.', 'Die Katze sagt eine Maus zwischen den Fässern.'],
    ['Wenn das Fass leer ist, klingt es hohl.', 'Wenn das Fass leer ist, klingt es wohl.', 'Wenn das Fass leer ist, klebt es hohl.']
  ]);
  add('wk_he06c', 'kompo', 1, [
    ['Apfel+saft', 'Ap|fel|saft', '🧃'], ['Most+fass', 'Most|fass', '🛢️'], ['Holz+fass', 'Holz|fass', '🛢️'],
    ['Saft+glas', 'Saft|glas', '🥛'], ['Wein+berg', 'Wein|berg', '🍇']
  ]);
  add('wk_he06c', 'kompo', 2, [
    ['Trauben+saft', 'Trau|ben|saft', '🍇'], ['Fass+deckel', 'Fass|de|ckel', '🛢️'], ['Obst+presse', 'Obst|pres|se', '🍎'],
    ['Saft+flasche', 'Saft|fla|sche', '🍾'], ['Holz+wagen', 'Holz|wa|gen', '🛒'], ['Keller+tür', 'Kel|ler|tür', '🚪']
  ]);
  add('wk_he06c', 'kompo', 3, [
    ['Apfel+most', 'Ap|fel|most', '🍎', ['Mist']], ['Zapf+hahn', 'Zapf|hahn', '🚰', ['Huhn']], ['Trauben+lese', 'Trau|ben|le|se', '🍇', ['Leser']],
    ['Fass+reifen', 'Fass|rei|fen', '🛢️', ['Riesen']], ['Katzen+pfote', 'Kat|zen|pfo|te', '🐾', ['Pfoten']], ['Saft+presse', 'Saft|pres|se', '🍇', ['Pause']]
  ]);

  ort('wk_he06d', ['Der Saftstand', 'den Saftstand', 'zum Saftstand', 'dem Saftstand'], 5, '#7c4a6a', { dialog: 3, raus: 3 },
    'Unter dem gestreiften Dach steht der Saftstand. In Gläsern und Flaschen leuchtet der Saft rot, gelb und golden. Hier hören wir den Leuten beim Einkaufen zu und finden das Wort, das nicht dazugehört.',
    ['Schau, wo es bei euch einen Markt oder einen Hofladen gibt.', 'Probier zwei Säfte und sag, wie sie schmecken.', 'Such draußen etwas Rotes, etwas Gelbes und etwas Goldenes.', 'Zähl, wie viele Flaschen oder Gläser du in der Küche findest.'],
    ['Spiel mit jemandem Saftstand: Einer verkauft, einer kauft.', 'Mal ein Schild für einen Saftstand mit Äpfeln und Trauben.', 'Gieß vorsichtig Saft aus einer Kanne in ein Glas, ohne zu kleckern.'],
    'Ein Holzstand mit lila-weiß gestreiftem Dach, darauf bunte Gläser und Flaschen mit Saft, davor eine Verkäuferin und Gläser im Gras.');
  add('wk_he06d', 'dialog', 1, [
    [['Kind', '🧒', 'Verkäuferin', '👩'], 0, 'Einen Saft, bitte.', 1, 'Hier, ganz frisch.'],
    [['Wespe', '🐝', 'Kind', '🧒'], 0, 'Summ, ich mag Saft.', 1, 'Das ist aber mein Glas!'],
    [['Opa', '👴', 'Kind', '🧒'], 1, 'Opa, darf ich probieren?', 0, 'Ja, einen Schluck.'],
    [['Hund', '🐕', 'Kind', '🧒'], 1, 'Du bekommst Wasser.', 0, 'Wau! Danke!'],
    [['Verkäuferin', '👩', 'Mann', '👨'], 1, 'Ist der Saft süß?', 0, 'Ja, so süß wie Honig.']
  ]);
  add('wk_he06d', 'dialog', 2, [
    [['Verkäuferin', '👩', 'Kind', '🧒'], 1, 'Welcher Saft ist heute ganz frisch?', 0, 'Der Traubensaft, er ist von heute Morgen.', 1, 'Dann nehme ich ein Glas davon.'],
    [['Oma', '👵', 'Verkäuferin', '👩'], 0, 'Ich hätte gern zwei Flaschen Apfelsaft.', 1, 'Gern. Soll ich sie in Ihren Korb stellen?', 0, 'Ja, danke, das ist sehr lieb.'],
    [['Kind', '🧒', 'Wespe', '🐝'], 1, 'Darf ich auch mal an deinem Glas naschen?', 0, 'Na gut, ich stelle dir einen Tropfen auf den Tisch.', 1, 'Summ, summ, wie süß!'],
    [['Katze', '🐈', 'Hund', '🐕'], 1, 'Wau, riechst du den Saft?', 0, 'Miau, ich mag lieber Milch.', 1, 'Dann bleibt mehr Saft für die Kinder.'],
    [['Bauer', '👨‍🌾', 'Verkäuferin', '👩'], 0, 'Ich bringe dir noch eine Kiste mit Flaschen.', 1, 'Wie gut, die letzten sind gerade weg.', 0, 'Morgen pressen wir wieder neuen Saft.']
  ]);
  add('wk_he06d', 'dialog', 3, [
    [['Kind', '🧒', 'Verkäuferin', '👩'], 0, 'Warum ist der Apfelsaft so trüb?', 1, 'Weil er frisch gepresst ist und nicht gefiltert.', 0, 'Und warum ist der andere so klar?', 1, 'Der hat lange im Fass geruht.'],
    [['Mann', '👨', 'Kind', '🧒'], 1, 'Möchten Sie den Saft probieren? Ich habe beim Pressen geholfen.', 0, 'Gern! Hast du die Trauben auch selbst gepflückt?', 1, 'Ja, gestern im Weinberg, mit meiner ganzen Familie.'],
    [['Verkäuferin', '👩', 'Oma', '👵'], 1, 'Gibt es auch Saft ohne Zucker für meinen Enkel?', 0, 'In unseren Säften ist gar kein Zucker, nur Obst.', 1, 'Wunderbar, dann nehme ich eine große Flasche.'],
    [['Wespe', '🐝', 'Kind', '🧒'], 0, 'Bitte scheuch mich nicht fort, ich tue dir nichts.', 1, 'Ich bleibe ganz ruhig, aber setz dich nicht auf mein Glas.', 0, 'Dann nasche ich lieber am Apfel im Gras.'],
    [['Kind', '🧒', 'Opa', '👴'], 1, 'Früher haben wir den Saft mit einer kleinen Handpresse gemacht.', 0, 'Hat das nicht furchtbar lange gedauert?', 1, 'Ja, aber dabei haben wir gesungen, und die Zeit verging schnell.']
  ]);
  add('wk_he06d', 'raus', 1, [
    ['Saft Milch Tee *Brot', 'Die anderen kann man trinken.'],
    ['Glas Becher Tasse *Gabel', 'Aus den anderen kann man trinken.'],
    ['Traube Apfel Birne *Stein', 'Die anderen sind Obst.'],
    ['rot gelb blau *süß', 'Die anderen sind Farben.'],
    ['Wespe Biene Fliege *Katze', 'Die anderen können fliegen.']
  ]);
  add('wk_he06d', 'raus', 2, [
    ['Apfelsaft Traubensaft Birnensaft *Apfelbaum', 'Die anderen sind Säfte.'],
    ['Flasche Krug Kanne *Korken', 'In die anderen kann man Saft füllen.'],
    ['süß sauer bitter *laut', 'Die anderen sagen, wie etwas schmeckt.'],
    ['Presse Fass Eimer *Pferd', 'Die anderen braucht man beim Saftpressen.'],
    ['Markt Laden Stand *Wald', 'An den anderen kann man etwas kaufen.']
  ]);
  add('wk_he06d', 'raus', 3, [
    ['Weinberg Obstwiese Kürbisfeld *Kirchturm', 'Auf den anderen wächst etwas, das man ernten kann.'],
    ['pflücken pressen abfüllen *schlafen', 'Die anderen sind Arbeiten auf dem Weg zum Saft.'],
    ['Rebe Traube Kern *Nadel', 'Die anderen gehören zum Weinstock. Die Nadel gehört zur Tanne.'],
    ['Oktober September November *Mittwoch', 'Die anderen sind Monate im Herbst.'],
    ['Flasche Glas Krug *Korb', 'Die anderen halten den Saft. Aus dem Korb würde er herauslaufen.']
  ]);
  kapitel('wk_he06k1', 0, 'Im Weinberg', '{name} und die Bäuerin steigen mit einer Kiepe den Weinberg hinauf. Zwischen den Reben ist es warm, und die Trauben hängen schwer und blau. „Schneide sie vorsichtig ab“, sagt die Bäuerin, „sie platzen leicht.“ Eine Eidechse huscht über einen sonnigen Stein. Wespen summen um die süßen Beeren, aber sie lassen {name} in Ruhe. Bald ist die Kiepe so voll, dass die Bäuerin sie tragen muss. Oben am Hang bleiben die beiden stehen und schauen über das bunte Tal.');
  kapitel('wk_he06k2', 4, 'Süßer Saft', 'Unten am Hof wartet die alte Presse. Der Bauer mit dem Hut schüttet die Trauben hinein, und {name} darf die Spindel drehen. Erst geht es leicht, dann immer schwerer. Da rinnt der erste Saft in den Eimer, dunkel und süß. Die Hofkatze schnuppert daran und dreht sich enttäuscht weg. Am Nachmittag stehen die Flaschen am Saftstand in einer langen Reihe. Die erste Flasche bekommt der Müller, der das Mehl für das Erntebrot gegeben hat. {name} trinkt ein kleines Glas und hat danach einen lila Bart.');
})(window.L = window.L || {});
