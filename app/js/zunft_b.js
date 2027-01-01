/* Lieschen – Handwerksspiele, Teil b: Erntekorb (ernte) und Bauplan (bauplan).
 * Im Bauplan zeigt | eine Wortfuge, an der die Silbenfarben sonst falsch trennen; die App blendet das Zeichen aus.
 * Aufbau und Regeln: docs/HANDWERKSSPIELE.md, Muster: tools/zunft_muster.js, Prüfung: tools/pruefe_zunft.mjs */
(function (L) {
  var C = L.content;
  function add(t, l) { C[t] = (C[t] || []).concat(l); }

  /* ---------- Erntekorb: genau lesen, was hineinkommt und wie viel ---------- */
  add('ernte', [
    // Stufe 1: drei Dinge, kurze Sätze
    { id: 'a1', lvl: 1, text: 'Pflück zwei Tomaten und eine Gurke.', things: [{ e: '🥒', t: 'Gurke' }, { e: '🍅', t: 'Tomate' }, { e: '🥕', t: 'Karotte' }], need: [1, 2, 0] },
    { id: 'a2', lvl: 1, text: 'Der Müller packt ein: drei Brote und ein Hörnchen.', things: [{ e: '🍞', t: 'Brot' }, { e: '🥧', t: 'Kuchen' }, { e: '🥐', t: 'Hörnchen' }], need: [3, 0, 1] },
    { id: 'a3', lvl: 1, text: 'Im Korb liegen vier Kerzen aus Wachs. Mehr nicht.', things: [{ e: '🍯', t: 'Honig' }, { e: '🕯️', t: 'Kerze' }, { e: '🥄', t: 'Löffel' }], need: [0, 4, 0] },
    { id: 'a4', lvl: 1, text: 'Heb fünf Kastanien auf. Nimm auch ein Blatt mit.', things: [{ e: '🌰', t: 'Kastanie' }, { e: '🍄', t: 'Pilz' }, { e: '🍁', t: 'Blatt' }], need: [5, 0, 1] },
    { id: 'a5', lvl: 1, text: 'Die Hennen haben gelegt. Sammle sechs Eier ein.', things: [{ e: '🌽', t: 'Mais' }, { e: '🧀', t: 'Käse' }, { e: '🥚', t: 'Ei' }], need: [0, 0, 6] },
    { id: 'a6', lvl: 1, text: 'Opa will stricken. Bring ihm drei Knäuel Wolle.', things: [{ e: '🧶', t: 'Wolle' }, { e: '✂️', t: 'Schere' }, { e: '🎀', t: 'Schleife' }], need: [3, 0, 0] },
    { id: 'a7', lvl: 1, text: 'Hol einen Hammer und vier Schrauben.', things: [{ e: '🧹', t: 'Besen' }, { e: '🔨', t: 'Hammer' }, { e: '🔩', t: 'Schraube' }], need: [0, 1, 4] },
    { id: 'a8', lvl: 1, text: 'Wir backen Plätzchen. Nimm drei Eier und ein Stück Butter.', things: [{ e: '🧈', t: 'Butter' }, { e: '🥚', t: 'Ei' }, { e: '🧂', t: 'Salz' }], need: [1, 3, 0] },
    { id: 'a9', lvl: 1, text: 'Leg zwei Krüge und eine Schüssel in das Stroh.', things: [{ e: '🏺', t: 'Krug' }, { e: '🥣', t: 'Schüssel' }, { e: '🍽️', t: 'Teller' }], need: [2, 1, 0] },
    { id: 'a10', lvl: 1, text: 'Pflück für Oma fünf Tulpen. Sie freut sich.', things: [{ e: '🌹', t: 'Rose' }, { e: '🌷', t: 'Tulpe' }, { e: '🌻', t: 'Sonnenblume' }], need: [0, 5, 0] },
    { id: 'a11', lvl: 1, text: 'Der Schäfer hat Hunger. Gib ihm ein Brot und einen Käse.', things: [{ e: '🧀', t: 'Käse' }, { e: '🍪', t: 'Keks' }, { e: '🍞', t: 'Brot' }], need: [1, 0, 1] },
    { id: 'a12', lvl: 1, text: 'Lea geht baden. Pack ihr drei Birnen ein.', things: [{ e: '🍌', t: 'Banane' }, { e: '🍇', t: 'Traube' }, { e: '🍐', t: 'Birne' }], need: [0, 0, 3] },
    { id: 'a13', lvl: 1, text: 'Es schneit. Nimm einen Schal und eine Jacke mit.', things: [{ e: '🧣', t: 'Schal' }, { e: '👒', t: 'Sonnenhut' }, { e: '🧥', t: 'Jacke' }], need: [1, 0, 1] },
    { id: 'a14', lvl: 1, text: 'Wir pflanzen. Hol zwei Zwiebeln und vier Kartoffeln.', things: [{ e: '🥔', t: 'Kartoffel' }, { e: '🧅', t: 'Zwiebel' }, { e: '🥬', t: 'Salat' }], need: [4, 2, 0] },
    { id: 'a15', lvl: 1, text: 'Zum Fest brauchen wir eine Laterne und sechs Brezeln.', things: [{ e: '🎈', t: 'Luftballon' }, { e: '🏮', t: 'Laterne' }, { e: '🥨', t: 'Brezel' }], need: [0, 1, 6] },

    // Stufe 2: vier Dinge, etwas bleibt ausdrücklich draußen
    { id: 'b1', lvl: 2, text: 'Hol drei Gurken und zwei Zwiebeln vom Beet. Die Tomaten bleiben hängen.', things: [{ e: '🧅', t: 'Zwiebel' }, { e: '🍅', t: 'Tomate' }, { e: '🥒', t: 'Gurke' }, { e: '🎃', t: 'Kürbis' }], need: [2, 0, 3, 0] },
    { id: 'b2', lvl: 2, text: 'Der Bäcker packt vier Brezeln und ein Weißbrot ein. Die Hörnchen bleiben liegen.', things: [{ e: '🥖', t: 'Weißbrot' }, { e: '🥐', t: 'Hörnchen' }, { e: '🥧', t: 'Kuchen' }, { e: '🥨', t: 'Brezel' }], need: [1, 0, 0, 4] },
    { id: 'b3', lvl: 2, text: 'Im Wald finden wir sechs Kastanien und drei Ahornblätter. Die Pilze bleiben stehen.', things: [{ e: '🍄', t: 'Pilz' }, { e: '🌰', t: 'Kastanie' }, { e: '🌼', t: 'Blume' }, { e: '🍁', t: 'Ahornblatt' }], need: [0, 6, 0, 3] },
    { id: 'b4', lvl: 2, text: 'Mama backt Pfannkuchen. Sie braucht fünf Eier und ein Glas Milch, aber keinen Käse.', things: [{ e: '🥛', t: 'Milch' }, { e: '🥚', t: 'Ei' }, { e: '🧀', t: 'Käse' }, { e: '🥒', t: 'Gurke' }], need: [1, 5, 0, 0] },
    { id: 'b5', lvl: 2, text: 'Der Stuhl wackelt. Nimm sechs Schrauben und einen Schraubenschlüssel mit. Der Hammer bleibt liegen.', things: [{ e: '🔨', t: 'Hammer' }, { e: '🔧', t: 'Schraubenschlüssel' }, { e: '🔩', t: 'Schraube' }, { e: '🪓', t: 'Axt' }], need: [0, 1, 6, 0] },
    { id: 'b6', lvl: 2, text: 'Die Weberin sucht zwei Rollen Garn und eine Schere. Wolle braucht sie heute nicht.', things: [{ e: '🧵', t: 'Garn' }, { e: '🧶', t: 'Wolle' }, { e: '✂️', t: 'Schere' }, { e: '🎀', t: 'Schleife' }], need: [2, 0, 1, 0] },
    { id: 'b7', lvl: 2, text: 'Heute ist Markt. Trag vier Gläser Honig und drei Kerzen hin. Das Brot bleibt zu Hause.', things: [{ e: '🕯️', t: 'Kerze' }, { e: '🍞', t: 'Brot' }, { e: '🍐', t: 'Birne' }, { e: '🍯', t: 'Honig' }], need: [3, 0, 0, 4] },
    { id: 'b8', lvl: 2, text: 'Der Schäfer geht zur Weide. Er nimmt eine Jacke und zwei Äpfel mit, aber keinen Kuchen.', things: [{ e: '🥧', t: 'Kuchen' }, { e: '🍎', t: 'Apfel' }, { e: '🧥', t: 'Jacke' }, { e: '👒', t: 'Sonnenhut' }], need: [0, 2, 1, 0] },
    { id: 'b9', lvl: 2, text: 'Die Töpferin packt fünf Tassen und zwei Teller ein. Der große Krug bleibt stehen.', things: [{ e: '☕', t: 'Tasse' }, { e: '🏺', t: 'Krug' }, { e: '🍽️', t: 'Teller' }, { e: '🍲', t: 'Topf' }], need: [5, 0, 2, 0] },
    { id: 'b10', lvl: 2, text: 'In den Strauß kommen zwei Sonnenblumen und vier Rosen. Tulpen blühen im Sommer nicht mehr.', things: [{ e: '🌷', t: 'Tulpe' }, { e: '🌻', t: 'Sonnenblume' }, { e: '🌾', t: 'Ähre' }, { e: '🌹', t: 'Rose' }], need: [0, 2, 0, 4] },
    { id: 'b11', lvl: 2, text: 'Opa macht Obstsalat. Er nimmt drei Bananen und eine Orange. Die Zitrone bleibt liegen.', things: [{ e: '🍊', t: 'Orange' }, { e: '🍑', t: 'Pfirsich' }, { e: '🍌', t: 'Banane' }, { e: '🍋', t: 'Zitrone' }], need: [1, 0, 3, 0] },
    { id: 'b12', lvl: 2, text: 'Für die Suppe brauchen wir einen Kürbis und drei Kartoffeln. Mais kommt nicht hinein.', things: [{ e: '🥔', t: 'Kartoffel' }, { e: '🎃', t: 'Kürbis' }, { e: '🌽', t: 'Mais' }, { e: '🥕', t: 'Karotte' }], need: [3, 1, 0, 0] },
    { id: 'b13', lvl: 2, text: 'Nach dem Rodeln gibt es zwei Becher Tee und fünf Kekse. Kuchen gibt es keinen.', things: [{ e: '🍪', t: 'Keks' }, { e: '🥧', t: 'Kuchen' }, { e: '🍦', t: 'Eis' }, { e: '🍵', t: 'Tee' }], need: [5, 0, 0, 2] },
    { id: 'b14', lvl: 2, text: 'Die Kinder bemalen Ostereier. Sie brauchen sechs Eier und drei Pinsel, aber keine Schere.', things: [{ e: '✂️', t: 'Schere' }, { e: '🖌️', t: 'Pinsel' }, { e: '🥚', t: 'Ei' }, { e: '📏', t: 'Lineal' }], need: [0, 3, 6, 0] },
    { id: 'b15', lvl: 2, text: 'Die Müllerin spült ab. Hol eine Seife und zwei Schwämme. Der Besen bleibt in der Ecke.', things: [{ e: '🧽', t: 'Schwamm' }, { e: '🧹', t: 'Besen' }, { e: '🧼', t: 'Seife' }, { e: '🔔', t: 'Glocke' }], need: [2, 0, 1, 0] },

    // Stufe 3: fünf oder sechs Dinge und ein Denkschritt
    { id: 'c1', lvl: 3, text: 'Oma kocht Apfelmus. Sie braucht zwei Zitronen und doppelt so viele Äpfel. Die Birnen bleiben im Keller.', things: [{ e: '🍐', t: 'Birne' }, { e: '🍎', t: 'Apfel' }, { e: '🍇', t: 'Traube' }, { e: '🍋', t: 'Zitrone' }, { e: '🍓', t: 'Erdbeere' }], need: [0, 4, 0, 2, 0] },
    { id: 'c2', lvl: 3, text: 'Drei Kinder machen ein Picknick. Jedes Kind bekommt eine Brezel und eine Tomate. Ein Käse reicht für alle zusammen.', things: [{ e: '🥨', t: 'Brezel' }, { e: '🧀', t: 'Käse' }, { e: '🍌', t: 'Banane' }, { e: '🍅', t: 'Tomate' }, { e: '🍪', t: 'Keks' }], need: [3, 1, 0, 3, 0] },
    { id: 'c3', lvl: 3, text: 'Der Tischler repariert heute eine Haustür. Er nimmt von jeder Sache eine mit. Nur die Axt lässt er in der Werkstatt.', things: [{ e: '🔨', t: 'Hammer' }, { e: '📏', t: 'Lineal' }, { e: '🪓', t: 'Axt' }, { e: '🖌️', t: 'Pinsel' }, { e: '🔧', t: 'Schraubenschlüssel' }], need: [1, 1, 0, 1, 1] },
    { id: 'c4', lvl: 3, text: 'Die Imkerin packt drei Gläser Honig ein. Dazu kommen Bienenwachskerzen, und zwar eine mehr als Gläser. Das Brot kauft sie unterwegs.', things: [{ e: '🍞', t: 'Brot' }, { e: '🕯️', t: 'Bienenwachskerze' }, { e: '🌻', t: 'Sonnenblume' }, { e: '🍯', t: 'Honig' }, { e: '🧼', t: 'Seife' }], need: [0, 4, 0, 3, 0] },
    { id: 'c5', lvl: 3, text: 'Zwei Kinder besuchen am Abend die Schafe. Jedes Kind nimmt eine Laterne und eine Jacke mit. Den Sonnenhut braucht jetzt keiner.', things: [{ e: '🏮', t: 'Laterne' }, { e: '👒', t: 'Sonnenhut' }, { e: '🧥', t: 'Jacke' }, { e: '🔔', t: 'Glocke' }, { e: '🥾', t: 'Stiefel' }], need: [2, 0, 2, 0, 0] },
    { id: 'c6', lvl: 3, text: 'Leg vier Garnrollen in den Nähkorb und halb so viele Scheren. Wollknäuel kommen keine hinein.', things: [{ e: '🧶', t: 'Wollknäuel' }, { e: '🧵', t: 'Garnrolle' }, { e: '📏', t: 'Lineal' }, { e: '✂️', t: 'Schere' }, { e: '🎀', t: 'Schleife' }], need: [0, 4, 0, 2, 0] },
    { id: 'c7', lvl: 3, text: 'Der Müller isst jeden Tag ein kleines Brot. Pack ihm Brot für fünf Tage ein. Dazu möchte er ein Stück Butter.', things: [{ e: '🥧', t: 'Kuchen' }, { e: '🍞', t: 'Brot' }, { e: '🥐', t: 'Hörnchen' }, { e: '🧂', t: 'Salz' }, { e: '🧈', t: 'Butter' }, { e: '🥨', t: 'Brezel' }], need: [0, 5, 0, 0, 1, 0] },
    { id: 'c8', lvl: 3, text: 'Ida findet im Herbstwald zwei Kastanien, Tom findet drei. Alle kommen in den Korb. Obendrauf legen sie ein Ahornblatt.', things: [{ e: '🍁', t: 'Ahornblatt' }, { e: '🍄', t: 'Pilz' }, { e: '🌰', t: 'Kastanie' }, { e: '🍀', t: 'Kleeblatt' }, { e: '🌼', t: 'Blume' }], need: [1, 0, 5, 0, 0] },
    { id: 'c9', lvl: 3, text: 'Vier Leute essen bei der Töpferin. Jeder bekommt einen Teller, aber nur zwei möchten auch eine Tasse. Der Krug bleibt im Regal.', things: [{ e: '🏺', t: 'Krug' }, { e: '☕', t: 'Tasse' }, { e: '🥣', t: 'Schüssel' }, { e: '🍽️', t: 'Teller' }, { e: '🍲', t: 'Topf' }], need: [0, 2, 0, 4, 0] },
    { id: 'c10', lvl: 3, text: 'Ernte von den Karotten und von den Gurken je drei Stück. Ein einziger Salatkopf genügt. Den Kürbis lassen wir noch wachsen.', things: [{ e: '🥬', t: 'Salatkopf' }, { e: '🎃', t: 'Kürbis' }, { e: '🥕', t: 'Karotte' }, { e: '🥔', t: 'Kartoffel' }, { e: '🥒', t: 'Gurke' }, { e: '🌽', t: 'Maiskolben' }], need: [1, 0, 3, 0, 3, 0] },
    { id: 'c11', lvl: 3, text: 'Drei Leute wünschen sich Rührei. Für jeden braucht die Bäuerin zwei Eier. Dazu schneidet sie eine Zwiebel klein.', things: [{ e: '🧅', t: 'Zwiebel' }, { e: '🥛', t: 'Milch' }, { e: '🍞', t: 'Brot' }, { e: '🥚', t: 'Ei' }, { e: '🍅', t: 'Tomate' }], need: [1, 0, 0, 6, 0] },
    { id: 'c12', lvl: 3, text: 'Zwei Kinder stellen ihre Schuhe zum Nikolaus hinaus. Jedes Kind findet am Morgen eine Orange und drei Kekse.', things: [{ e: '🍪', t: 'Keks' }, { e: '🍎', t: 'Apfel' }, { e: '🍊', t: 'Orange' }, { e: '🕯️', t: 'Kerze' }, { e: '🍬', t: 'Bonbon' }], need: [6, 0, 2, 0, 0] },
    { id: 'c13', lvl: 3, text: 'Am Weihnachtsbaum fehlen noch drei Sterne und genauso viele Schleifen. Glöckchen hängen schon genug daran.', things: [{ e: '🔔', t: 'Glöckchen' }, { e: '⭐', t: 'Stern' }, { e: '🎀', t: 'Schleife' }, { e: '🍎', t: 'Apfel' }, { e: '🕯️', t: 'Kerze' }], need: [0, 3, 3, 0, 0] },
    { id: 'c14', lvl: 3, text: 'Im Frühling pflanzen Mia und ihr Bruder im Garten. Jeder von beiden setzt zwei Kartoffeln. Die Zwiebeln kommen erst morgen dran.', things: [{ e: '🧅', t: 'Zwiebel' }, { e: '🥕', t: 'Karotte' }, { e: '🌽', t: 'Maiskolben' }, { e: '🥔', t: 'Kartoffel' }, { e: '🥬', t: 'Salatkopf' }], need: [0, 0, 0, 4, 0] },
    { id: 'c15', lvl: 3, text: 'Auf dem Tisch liegen sechs Pfirsiche. Einen isst Ben gleich auf, die anderen packt er ein. Eine Weintraube legt er noch dazu.', things: [{ e: '🍓', t: 'Erdbeere' }, { e: '🍑', t: 'Pfirsich' }, { e: '🍋', t: 'Zitrone' }, { e: '🍐', t: 'Birne' }, { e: '🍇', t: 'Weintraube' }], need: [0, 5, 0, 0, 1] }
  ]);

  /* ---------- Bauplan: Lagewörter auf dem Brett mit neun Feldern ---------- */
  add('bauplan', [
    // Stufe 1: drei Sätze, feste Plätze
    { id: 'a1', lvl: 1, teile: [{ e: '🏠', t: 'Haus' }, { e: '☀️', t: 'Sonne' }, { e: '🐄', t: 'Kuh' }, { e: '🐓', t: 'Hahn' }], plan: [
      { s: 'Das Haus kommt ganz in die Mitte.', t: 0, pos: 4 },
      { s: 'Die Sonne scheint oben links.', t: 1, pos: 0 },
      { s: 'Der Hahn kräht unten rechts.', t: 3, pos: 8 }] },
    { id: 'a2', lvl: 1, teile: [{ e: '⛄', t: 'Schneemann' }, { e: '🌙', t: 'Mond' }, { e: '⭐', t: 'Stern' }], plan: [
      { s: 'Der Mond hängt oben rechts.', t: 1, pos: 2 },
      { s: 'Der Schneemann steht unten in der Mitte.', t: 0, pos: 7 },
      { s: 'Ein Stern leuchtet oben links.', t: 2, pos: 0 }] },
    { id: 'a3', lvl: 1, teile: [{ e: '🐟', t: 'Fisch' }, { e: '🦆', t: 'Ente' }, { e: '🐸', t: 'Frosch' }, { e: '🦢', t: 'Schwan' }], plan: [
      { s: 'Die Ente schwimmt ganz in der Mitte.', t: 1, pos: 4 },
      { s: 'Der Fisch taucht unten links.', t: 0, pos: 6 },
      { s: 'Der Frosch hüpft nach unten rechts.', t: 2, pos: 8 }] },
    { id: 'a4', lvl: 1, teile: [{ e: '🔨', t: 'Hammer' }, { e: '🖌️', t: 'Pinsel' }, { e: '✂️', t: 'Schere' }, { e: '🧹', t: 'Besen' }], plan: [
      { s: 'Häng den Hammer nach oben in die Mitte.', t: 0, pos: 1 },
      { s: 'Die Schere kommt nach unten links.', t: 2, pos: 6 },
      { s: 'Der Pinsel hängt oben rechts.', t: 1, pos: 2 }] },
    { id: 'a5', lvl: 1, teile: [{ e: '🍄', t: 'Pilz' }, { e: '🌳', t: 'Baum' }, { e: '🦉', t: 'Eule' }], plan: [
      { s: 'In der Mitte links steht ein Baum.', t: 1, pos: 3 },
      { s: 'Unten rechts wächst ein Pilz.', t: 0, pos: 8 },
      { s: 'Oben in der Mitte fliegt eine Eule.', t: 2, pos: 1 }] },
    { id: 'a6', lvl: 1, teile: [{ e: '🐝', t: 'Biene' }, { e: '🌷', t: 'Tulpe' }, { e: '🍯', t: 'Honig' }, { e: '🌹', t: 'Rose' }], plan: [
      { s: 'Die Tulpe blüht unten links.', t: 1, pos: 6 },
      { s: 'Die Rose blüht unten rechts.', t: 3, pos: 8 },
      { s: 'Die Biene summt ganz in der Mitte.', t: 0, pos: 4 }] },
    { id: 'a7', lvl: 1, teile: [{ e: '🥄', t: 'Löffel' }, { e: '🍽️', t: 'Teller' }, { e: '🕯️', t: 'Kerze' }, { e: '🧂', t: 'Salz' }], plan: [
      { s: 'Stell den Teller ganz in die Mitte.', t: 1, pos: 4 },
      { s: 'Der Löffel liegt in der Mitte rechts.', t: 0, pos: 5 },
      { s: 'Die Kerze brennt oben in der Mitte.', t: 2, pos: 1 }] },
    { id: 'a8', lvl: 1, teile: [{ e: '🍀', t: 'Klee' }, { e: '❤️', t: 'Herz' }, { e: '🌸', t: 'Blüte' }], plan: [
      { s: 'Näh das Herz nach oben links.', t: 1, pos: 0 },
      { s: 'Der Klee kommt nach unten in die Mitte.', t: 0, pos: 7 },
      { s: 'Die Blüte kommt in der Mitte nach rechts.', t: 2, pos: 5 }] },
    { id: 'a9', lvl: 1, teile: [{ e: '☁️', t: 'Wolke' }, { e: '🐑', t: 'Schaf' }, { e: '🐕', t: 'Hund' }, { e: '🌲', t: 'Tanne' }], plan: [
      { s: 'Das Schaf grast unten in der Mitte.', t: 1, pos: 7 },
      { s: 'Der Hund wacht in der Mitte links.', t: 2, pos: 3 },
      { s: 'Die Wolke zieht nach oben rechts.', t: 0, pos: 2 }] },
    { id: 'a10', lvl: 1, teile: [{ e: '🎃', t: 'Kürbis' }, { e: '🪁', t: 'Drachen' }, { e: '🍂', t: 'Laub' }], plan: [
      { s: 'Der Drachen steigt nach oben links.', t: 1, pos: 0 },
      { s: 'Der Kürbis liegt unten links.', t: 0, pos: 6 },
      { s: 'Das Laub weht in der Mitte nach rechts.', t: 2, pos: 5 }] },
    { id: 'a11', lvl: 1, teile: [{ e: '☕', t: 'Tasse' }, { e: '🥣', t: 'Schale' }, { e: '🏺', t: 'Krug' }, { e: '🍲', t: 'Topf' }], plan: [
      { s: 'Der Krug kommt nach oben rechts.', t: 2, pos: 2 },
      { s: 'Die Tasse kommt ganz in die Mitte.', t: 0, pos: 4 },
      { s: 'Die Schale kommt nach unten rechts.', t: 1, pos: 8 }] },
    { id: 'a12', lvl: 1, teile: [{ e: '🍪', t: 'Keks' }, { e: '🥐', t: 'Hörnchen' }, { e: '🥨', t: 'Brezel' }], plan: [
      { s: 'Leg die Brezel auf das Blech nach oben links.', t: 2, pos: 0 },
      { s: 'Ein Keks liegt unten in der Mitte.', t: 0, pos: 7 },
      { s: 'Das Hörnchen liegt in der Mitte links.', t: 1, pos: 3 }] },
    { id: 'a13', lvl: 1, teile: [{ e: '🐌', t: 'Schnecke' }, { e: '🌂', t: 'Schirm' }, { e: '🌧️', t: 'Regen' }, { e: '👢', t: 'Stiefel' }], plan: [
      { s: 'Der Regen fällt oben in der Mitte.', t: 2, pos: 1 },
      { s: 'Der Schirm kommt ganz in die Mitte.', t: 1, pos: 4 },
      { s: 'Die Schnecke kriecht nach unten links.', t: 0, pos: 6 }] },
    { id: 'a14', lvl: 1, teile: [{ e: '🐦', t: 'Vogel' }, { e: '🥕', t: 'Karotte' }, { e: '🍅', t: 'Tomate' }, { e: '🥬', t: 'Salat' }], plan: [
      { s: 'Die Karotte steckt unten rechts im Beet.', t: 1, pos: 8 },
      { s: 'Die Tomate reift in der Mitte rechts.', t: 2, pos: 5 },
      { s: 'Der Vogel singt oben links.', t: 0, pos: 0 }] },
    { id: 'a15', lvl: 1, teile: [{ e: '🧺', t: 'Korb' }, { e: '👒', t: 'Hut' }, { e: '🎀', t: 'Schleife' }], plan: [
      { s: 'Der Korb steht unten rechts.', t: 0, pos: 8 },
      { s: 'Der Hut hängt oben in der Mitte.', t: 1, pos: 1 },
      { s: 'Bind die Schleife in der Mitte links an.', t: 2, pos: 3 }] },
    // Stufe 2: vier Sätze, auch Plätze neben, über und unter einem Teil, das schon liegt
    { id: 'b1', lvl: 2, teile: [{ e: '🐔', t: 'Henne' }, { e: '🌳', t: 'Baum' }, { e: '🐣', t: 'Küken' }, { e: '☁️', t: 'Wolke' }, { e: '🐄', t: 'Kuh' }], plan: [
      { s: 'Der Baum steht ganz in der Mitte.', t: 1, pos: 4 },
      { s: 'Direkt unter dem Baum scharrt die Henne.', t: 0, pos: 7 },
      { s: 'Das Küken läuft rechts neben der Henne.', t: 2, pos: 8 },
      { s: 'Eine Wolke zieht nach oben rechts.', t: 3, pos: 2 }] },
    { id: 'b2', lvl: 2, teile: [{ e: '🪓', t: 'Axt' }, { e: '🔨', t: 'Hammer' }, { e: '📏', t: 'Lineal' }, { e: '🔧', t: 'Schraubenschlüssel' }, { e: '🧹', t: 'Besen' }], plan: [
      { s: 'Der Hammer hängt an der Wand oben links.', t: 1, pos: 0 },
      { s: 'Häng die Axt direkt unter den Hammer.', t: 0, pos: 3 },
      { s: 'Rechts neben die Axt kommt der Schrauben|schlüssel.', t: 3, pos: 4 },
      { s: 'Der Besen lehnt unten rechts in der Ecke.', t: 4, pos: 8 }] },
    { id: 'b3', lvl: 2, teile: [{ e: '🌲', t: 'Tanne' }, { e: '🦌', t: 'Hirsch' }, { e: '🦊', t: 'Fuchs' }, { e: '🐿️', t: 'Eichhörnchen' }, { e: '🍄', t: 'Pilz' }], plan: [
      { s: 'Der Hirsch steht in der Mitte rechts.', t: 1, pos: 5 },
      { s: 'Links neben dem Hirsch wächst eine Tanne.', t: 0, pos: 4 },
      { s: 'Das Eichhörnchen sitzt direkt über der Tanne.', t: 3, pos: 1 },
      { s: 'Direkt unter dem Hirsch findest du einen Pilz.', t: 4, pos: 8 }] },
    { id: 'b4', lvl: 2, teile: [{ e: '🌹', t: 'Rose' }, { e: '☕', t: 'Tasse' }, { e: '🏺', t: 'Vase' }, { e: '🍽️', t: 'Teller' }, { e: '🕯️', t: 'Kerze' }], plan: [
      { s: 'Im Regal steht die Vase unten in der Mitte.', t: 2, pos: 7 },
      { s: 'Die Rose schaut direkt über der Vase heraus.', t: 0, pos: 4 },
      { s: 'Links neben der Vase ist Platz für die Tasse.', t: 1, pos: 6 },
      { s: 'Die Kerze kommt ganz nach oben rechts.', t: 4, pos: 2 }] },
    { id: 'b5', lvl: 2, teile: [{ e: '🛷', t: 'Schlitten' }, { e: '❄️', t: 'Schneeflocke' }, { e: '⛄', t: 'Schneemann' }, { e: '⛸️', t: 'Schlittschuh' }, { e: '🧣', t: 'Schal' }], plan: [
      { s: 'Der Schneemann wartet in der Mitte links.', t: 2, pos: 3 },
      { s: 'Rechts neben dem Schneemann steht ein Schlitten.', t: 0, pos: 4 },
      { s: 'Direkt über dem Schlitten tanzt eine Schneeflocke.', t: 1, pos: 1 },
      { s: 'Unten rechts liegt noch ein Schlittschuh.', t: 3, pos: 8 }] },
    { id: 'b6', lvl: 2, teile: [{ e: '🍯', t: 'Honig' }, { e: '🐞', t: 'Marienkäfer' }, { e: '🌼', t: 'Blume' }, { e: '🐝', t: 'Biene' }, { e: '🦋', t: 'Schmetterling' }], plan: [
      { s: 'Der Honig steht oben in der Mitte.', t: 0, pos: 1 },
      { s: 'Die Biene fliegt links neben den Honig.', t: 3, pos: 0 },
      { s: 'Direkt unter der Biene blüht eine Blume.', t: 2, pos: 3 },
      { s: 'Der Marienkäfer krabbelt nach unten rechts.', t: 1, pos: 8 }] },
    { id: 'b7', lvl: 2, teile: [{ e: '🐈', t: 'Katze' }, { e: '🧵', t: 'Garn' }, { e: '✂️', t: 'Schere' }, { e: '🧶', t: 'Wolle' }, { e: '🧤', t: 'Handschuh' }], plan: [
      { s: 'Leg die Wolle ganz in die Mitte.', t: 3, pos: 4 },
      { s: 'Das Garn liegt direkt unter der Wolle.', t: 1, pos: 7 },
      { s: 'Leg die Schere rechts neben das Garn.', t: 2, pos: 8 },
      { s: 'Die Katze schläft oben links.', t: 0, pos: 0 }] },
    { id: 'b8', lvl: 2, teile: [{ e: '🌻', t: 'Sonnenblume' }, { e: '🥬', t: 'Salat' }, { e: '🦔', t: 'Igel' }, { e: '🌽', t: 'Mais' }, { e: '🐦', t: 'Singvogel' }], plan: [
      { s: 'In der Mitte rechts blüht die Sonnenblume.', t: 0, pos: 5 },
      { s: 'Der Igel schnuppert direkt unter der Sonnenblume.', t: 2, pos: 8 },
      { s: 'Links neben dem Igel wächst Salat.', t: 1, pos: 7 },
      { s: 'Der Singvogel zwitschert oben links.', t: 4, pos: 0 }] },
    { id: 'b9', lvl: 2, teile: [{ e: '🥐', t: 'Hörnchen' }, { e: '🍞', t: 'Brot' }, { e: '🧀', t: 'Käse' }, { e: '🥧', t: 'Kuchen' }, { e: '🧈', t: 'Butter' }], plan: [
      { s: 'Das Brot liegt in der Mitte links.', t: 1, pos: 3 },
      { s: 'Leg das Hörnchen direkt über das Brot.', t: 0, pos: 0 },
      { s: 'Der Kuchen duftet rechts neben dem Hörnchen.', t: 3, pos: 1 },
      { s: 'Die Butter kommt nach unten in die Mitte.', t: 4, pos: 7 }] },
    { id: 'b10', lvl: 2, teile: [{ e: '🐐', t: 'Ziege' }, { e: '🏠', t: 'Hütte' }, { e: '🐎', t: 'Pferd' }, { e: '🐑', t: 'Schaf' }, { e: '🐕', t: 'Hund' }], plan: [
      { s: 'Oben rechts auf der Weide steht die Hütte.', t: 1, pos: 2 },
      { s: 'Die Ziege ruht direkt unter der Hütte.', t: 0, pos: 5 },
      { s: 'Links neben der Ziege frisst ein Schaf.', t: 3, pos: 4 },
      { s: 'Der Hund passt unten links auf.', t: 4, pos: 6 }] },
    { id: 'b11', lvl: 2, teile: [{ e: '🐜', t: 'Ameise' }, { e: '🍓', t: 'Erdbeere' }, { e: '🧺', t: 'Korb' }, { e: '☀️', t: 'Sonne' }, { e: '☂️', t: 'Regenschirm' }], plan: [
      { s: 'Der Korb für das Picknick steht unten links.', t: 2, pos: 6 },
      { s: 'Eine Erdbeere rollt rechts neben den Korb.', t: 1, pos: 7 },
      { s: 'Die Ameise krabbelt direkt über der Erdbeere.', t: 0, pos: 4 },
      { s: 'Die Sonne lacht oben rechts.', t: 3, pos: 2 }] },
    { id: 'b12', lvl: 2, teile: [{ e: '🌙', t: 'Mond' }, { e: '🦇', t: 'Fledermaus' }, { e: '🦉', t: 'Eule' }, { e: '🐿️', t: 'Eichhörnchen' }, { e: '🦊', t: 'Fuchs' }], plan: [
      { s: 'Die Eule wacht in der Nacht oben links.', t: 2, pos: 0 },
      { s: 'Der Mond scheint rechts neben der Eule.', t: 0, pos: 1 },
      { s: 'Direkt unter dem Mond flattert die Fledermaus.', t: 1, pos: 4 },
      { s: 'Der Fuchs schleicht unten rechts vorbei.', t: 4, pos: 8 }] },
    { id: 'b13', lvl: 2, teile: [{ e: '🐟', t: 'Forelle' }, { e: '🛶', t: 'Boot' }, { e: '🦢', t: 'Schwan' }, { e: '🐸', t: 'Frosch' }, { e: '🦆', t: 'Ente' }], plan: [
      { s: 'Das Boot treibt ganz in der Mitte.', t: 1, pos: 4 },
      { s: 'Direkt unter dem Boot schwimmt die Forelle.', t: 0, pos: 7 },
      { s: 'Der Schwan gleitet rechts neben das Boot.', t: 2, pos: 5 },
      { s: 'Der Frosch quakt unten links.', t: 3, pos: 6 }] },
    { id: 'b14', lvl: 2, teile: [{ e: '🧢', t: 'Mütze' }, { e: '🧥', t: 'Jacke' }, { e: '🥾', t: 'Stiefel' }, { e: '🧣', t: 'Schal' }, { e: '👒', t: 'Strohhut' }], plan: [
      { s: 'Häng die Jacke oben in die Mitte.', t: 1, pos: 1 },
      { s: 'Der Schal kommt rechts neben die Jacke.', t: 3, pos: 2 },
      { s: 'Die Mütze baumelt direkt unter dem Schal.', t: 0, pos: 5 },
      { s: 'Der nasse Stiefel trocknet unten links.', t: 2, pos: 6 }] },
    { id: 'b15', lvl: 2, teile: [{ e: '🎺', t: 'Trompete' }, { e: '🥁', t: 'Trommel' }, { e: '🎻', t: 'Geige' }, { e: '🔔', t: 'Glocke' }, { e: '🎈', t: 'Luftballon' }], plan: [
      { s: 'Für das Hoffest steht die Trommel unten in der Mitte.', t: 1, pos: 7 },
      { s: 'Die Geige liegt links neben der Trommel.', t: 2, pos: 6 },
      { s: 'Die Trompete glänzt direkt über der Geige.', t: 0, pos: 3 },
      { s: 'Die Glocke läutet oben rechts.', t: 3, pos: 2 }] },
    // Stufe 3: vier oder fünf Sätze, zusammengesetzte Wörter, ein Denkschritt mehr
    { id: 'c1', lvl: 3, teile: [{ e: '🐎', t: 'Ackerpferd' }, { e: '🏡', t: 'Bauernhaus' }, { e: '🌲', t: 'Tannenbaum' }, { e: '🌾', t: 'Kornähre' }, { e: '🕊️', t: 'Taube' }, { e: '🐂', t: 'Ochse' }], plan: [
      { s: 'Das Bauernhaus steht in der Mitte links.', t: 1, pos: 3 },
      { s: 'Der Tannenbaum steht in der Mitte rechts.', t: 2, pos: 5 },
      { s: 'Genau zwischen Bauernhaus und Tannenbaum trabt das Ackerpferd.', t: 0, pos: 4 },
      { s: 'Direkt unter dem Ackerpferd wächst eine Kornähre.', t: 3, pos: 7 },
      { s: 'Die Taube landet direkt über dem Bauernhaus.', t: 4, pos: 0 }] },
    { id: 'c2', lvl: 3, teile: [{ e: '🔩', t: 'Eisenschraube' }, { e: '📏', t: 'Lineal' }, { e: '🪑', t: 'Holzstuhl' }, { e: '🖌️', t: 'Pinsel' }, { e: '✂️', t: 'Schere' }, { e: '🔨', t: 'Hammer' }], plan: [
      { s: 'Das Lineal hängt in der Ecke oben links.', t: 1, pos: 0 },
      { s: 'Die Schere hängt in der Ecke oben rechts.', t: 4, pos: 2 },
      { s: 'Der Pinsel gehört genau zwischen das Lineal und die Schere.', t: 3, pos: 1 },
      { s: 'Unser Holzstuhl steht direkt unter dem Pinsel.', t: 2, pos: 4 },
      { s: 'Direkt unter dem Holzstuhl liegt noch eine Eisen|schraube.', t: 0, pos: 7 }] },
    { id: 'c3', lvl: 3, teile: [{ e: '🍁', t: 'Ahornblatt' }, { e: '🐗', t: 'Wildschwein' }, { e: '🦡', t: 'Dachs' }, { e: '🐦', t: 'Waldvogel' }, { e: '🌰', t: 'Kastanie' }, { e: '🍄', t: 'Fliegenpilz' }], plan: [
      { s: 'Das Wildschwein wühlt unten links im Laub.', t: 1, pos: 6 },
      { s: 'Rechts neben dem Wildschwein liegt eine Kastanie.', t: 4, pos: 7 },
      { s: 'Ein Ahornblatt segelt herab und ist nun direkt über der Kastanie.', t: 0, pos: 4 },
      { s: 'Der Waldvogel fliegt direkt über dem Ahornblatt.', t: 3, pos: 1 }] },
    { id: 'c4', lvl: 3, teile: [{ e: '🥄', t: 'Suppenlöffel' }, { e: '☕', t: 'Teetasse' }, { e: '🏺', t: 'Blumenvase' }, { e: '🧂', t: 'Salzstreuer' }, { e: '🍲', t: 'Suppentopf' }], plan: [
      { s: 'Stell die Blumenvase ins Regal nach oben rechts.', t: 2, pos: 2 },
      { s: 'Direkt unter die Blumenvase kommt die Teetasse.', t: 1, pos: 5 },
      { s: 'In derselben Reihe wie die Teetasse steht ganz links der Suppentopf.', t: 4, pos: 3 },
      { s: 'Zwischen Suppentopf und Teetasse passt genau der Suppenlöffel.', t: 0, pos: 4 }] },
    { id: 'c5', lvl: 3, teile: [{ e: '🛷', t: 'Holzschlitten' }, { e: '🏔️', t: 'Schneeberg' }, { e: '⛪', t: 'Dorfkirche' }, { e: '⛄', t: 'Schneemann' }, { e: '🌲', t: 'Nadelbaum' }, { e: '⛸️', t: 'Schlittschuh' }], plan: [
      { s: 'Der Schneeberg ragt oben in der Mitte auf.', t: 1, pos: 1 },
      { s: 'Direkt unter dem Schneeberg bauen die Kinder einen Schneemann.', t: 3, pos: 4 },
      { s: 'Der Holz|schlitten steht links neben dem Schneemann.', t: 0, pos: 3 },
      { s: 'Ein Nadelbaum wächst direkt unter dem Holz|schlitten.', t: 4, pos: 6 },
      { s: 'Die Dorfkirche ist unten rechts zu sehen.', t: 2, pos: 8 }] },
    { id: 'c6', lvl: 3, teile: [{ e: '🦋', t: 'Schmetterling' }, { e: '🍯', t: 'Honigtopf' }, { e: '🌻', t: 'Sonnenblume' }, { e: '🐌', t: 'Weinbergschnecke' }, { e: '🐝', t: 'Honigbiene' }], plan: [
      { s: 'Die Sonnenblume öffnet sich ganz in der Mitte.', t: 2, pos: 4 },
      { s: 'Die Honigbiene kommt geflogen und summt direkt über der Sonnenblume.', t: 4, pos: 1 },
      { s: 'Rechts neben der Honigbiene flattert ein Schmetterling.', t: 0, pos: 2 },
      { s: 'Der Imker stellt den Honigtopf unten links ab.', t: 1, pos: 6 }] },
    { id: 'c7', lvl: 3, teile: [{ e: '🍁', t: 'Ahornblatt' }, { e: '🌹', t: 'Rosenblüte' }, { e: '❤️', t: 'Herz' }, { e: '🍀', t: 'Kleeblatt' }, { e: '🌸', t: 'Kirschblüte' }, { e: '⭐', t: 'Stern' }], plan: [
      { s: 'Die Weberin stickt die Rosenblüte in die Ecke oben links.', t: 1, pos: 0 },
      { s: 'Das Kleeblatt kommt in die Ecke oben rechts.', t: 3, pos: 2 },
      { s: 'Das Ahornblatt schmückt die Ecke unten rechts.', t: 0, pos: 8 },
      { s: 'Für die Kirschblüte bleibt nur die letzte freie Ecke.', t: 4, pos: 6 },
      { s: 'Das rote Herz kommt ganz in die Mitte.', t: 2, pos: 4 }] },
    { id: 'c8', lvl: 3, teile: [{ e: '🍅', t: 'Strauchtomate' }, { e: '🥕', t: 'Karotte' }, { e: '🧅', t: 'Gemüsezwiebel' }, { e: '🥒', t: 'Salatgurke' }, { e: '🌽', t: 'Maiskolben' }], plan: [
      { s: 'Der Maiskolben wächst in der Mitte rechts.', t: 4, pos: 5 },
      { s: 'Die Strauchtomate hängt zwei Felder links vom Maiskolben.', t: 0, pos: 3 },
      { s: 'Genau zwischen Strauchtomate und Maiskolben reift die Salatgurke.', t: 3, pos: 4 },
      { s: 'Die Karotte steckt direkt unter der Strauchtomate in der Erde.', t: 1, pos: 6 }] },
    { id: 'c9', lvl: 3, teile: [{ e: '🧈', t: 'Butter' }, { e: '🥣', t: 'Rührschüssel' }, { e: '🥛', t: 'Milchbecher' }, { e: '🥚', t: 'Hühnerei' }, { e: '🧂', t: 'Salzstreuer' }, { e: '🧀', t: 'Käse' }], plan: [
      { s: 'Die Rührschüssel steht auf dem Backtisch ganz in der Mitte.', t: 1, pos: 4 },
      { s: 'Links neben der Rührschüssel liegt ein Hühnerei.', t: 3, pos: 3 },
      { s: 'Der Milchbecher steht auf der anderen Seite, also rechts neben der Rührschüssel.', t: 2, pos: 5 },
      { s: 'Die Butter wartet direkt unter dem Milchbecher.', t: 0, pos: 8 },
      { s: 'Der Salzstreuer steht direkt über dem Hühnerei.', t: 4, pos: 0 }] },
    { id: 'c10', lvl: 3, teile: [{ e: '🐕', t: 'Schäferhund' }, { e: '🌟', t: 'Abendstern' }, { e: '🐑', t: 'Mutterschaf' }, { e: '🐈', t: 'Stallkatze' }, { e: '🏮', t: 'Laterne' }], plan: [
      { s: 'Das Mutterschaf ruht am Abend unten in der Mitte.', t: 2, pos: 7 },
      { s: 'Der Schäferhund legt sich rechts neben das Mutterschaf.', t: 0, pos: 8 },
      { s: 'Die Laterne hängt zwei Felder über dem Schäferhund.', t: 4, pos: 2 },
      { s: 'Links neben der Laterne funkelt der Abend|stern.', t: 1, pos: 1 }] },
    { id: 'c11', lvl: 3, teile: [{ e: '🧹', t: 'Reisigbesen' }, { e: '🧺', t: 'Weidenkorb' }, { e: '🔔', t: 'Türglocke' }, { e: '🍇', t: 'Weintraube' }, { e: '👒', t: 'Strohhut' }, { e: '🎒', t: 'Rucksack' }], plan: [
      { s: 'Der Weidenkorb steht am Marktstand unten rechts.', t: 1, pos: 8 },
      { s: 'Direkt über dem Weidenkorb hängt eine Weintraube.', t: 3, pos: 5 },
      { s: 'Der Reisigbesen lehnt in derselben Reihe wie die Weintraube, aber ganz links.', t: 0, pos: 3 },
      { s: 'Der Strohhut hängt in der Ecke direkt über dem Reisigbesen.', t: 4, pos: 0 },
      { s: 'Rechts neben dem Strohhut bimmelt die Türglocke.', t: 2, pos: 1 }] },
    { id: 'c12', lvl: 3, teile: [{ e: '🐸', t: 'Laubfrosch' }, { e: '🌈', t: 'Regenbogen' }, { e: '🛶', t: 'Paddelboot' }, { e: '🦆', t: 'Wildente' }, { e: '🐟', t: 'Bachforelle' }], plan: [
      { s: 'Nach dem Aprilregen leuchtet der Regenbogen oben in der Mitte.', t: 1, pos: 1 },
      { s: 'Die Wild|ente schwimmt zwei Felder unter dem Regenbogen.', t: 3, pos: 7 },
      { s: 'Das Paddelboot schaukelt genau zwischen Regenbogen und Wild|ente.', t: 2, pos: 4 },
      { s: 'Der Laubfrosch sitzt rechts neben der Wild|ente.', t: 0, pos: 8 }] },
    { id: 'c13', lvl: 3, teile: [{ e: '🎁', t: 'Geschenk' }, { e: '🧦', t: 'Wollsocke' }, { e: '🎄', t: 'Weihnachtsbaum' }, { e: '🎀', t: 'Samtschleife' }, { e: '🕯️', t: 'Wachskerze' }], plan: [
      { s: 'In der Stube steht der Weihnachtsbaum in der Mitte rechts.', t: 2, pos: 5 },
      { s: 'Direkt unter dem Weihnachtsbaum liegt schon ein Geschenk.', t: 0, pos: 8 },
      { s: 'In derselben Reihe wie das Geschenk steht ganz links eine Wachskerze.', t: 4, pos: 6 },
      { s: 'Die Wollsocke hängt direkt über der Wachskerze.', t: 1, pos: 3 }] },
    { id: 'c14', lvl: 3, teile: [{ e: '🐣', t: 'Küken' }, { e: '🚪', t: 'Stalltür' }, { e: '🌧️', t: 'Regenwolke' }, { e: '🦃', t: 'Truthahn' }, { e: '🐓', t: 'Gockelhahn' }, { e: '🐇', t: 'Kaninchen' }], plan: [
      { s: 'Die Stalltür ist in der Mitte links.', t: 1, pos: 3 },
      { s: 'Der Gockelhahn stolziert rechts neben der Stalltür.', t: 4, pos: 4 },
      { s: 'Das Küken pickt zwei Felder rechts von der Stalltür.', t: 0, pos: 5 },
      { s: 'Der Truthahn steht direkt unter dem Küken.', t: 3, pos: 8 },
      { s: 'Die Regenwolke zieht direkt über dem Gockelhahn vorbei.', t: 2, pos: 1 }] },
    { id: 'c15', lvl: 3, teile: [{ e: '🥾', t: 'Wanderschuh' }, { e: '⛺', t: 'Zelt' }, { e: '🔦', t: 'Taschenlampe' }, { e: '🎒', t: 'Rucksack' }, { e: '🦉', t: 'Waldkauz' }, { e: '🌙', t: 'Mond' }], plan: [
      { s: 'Das Zelt steht im Sommerwald unten in der Mitte.', t: 1, pos: 7 },
      { s: 'Der Rucksack lehnt links neben dem Zelt.', t: 3, pos: 6 },
      { s: 'Der Wanderschuh steht auf der anderen Seite neben dem Zelt.', t: 0, pos: 8 },
      { s: 'Der Waldkauz ruft direkt über dem Rucksack.', t: 4, pos: 3 },
      { s: 'Der Mond leuchtet ganz oben rechts.', t: 5, pos: 2 }] }
  ]);
})(window.L = window.L || {});
