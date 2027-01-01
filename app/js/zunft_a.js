/* Lieschen – Handwerksspiele, Teil A: Eiernester (nest), Die Herde (mehrzahl), Mühlrad (muehlrad).
 * Aufbau und Regeln: docs/HANDWERKSSPIELE.md. Prüfen: node tools/pruefe_zunft.mjs app/js/zunft_a.js --soll 15 */
window.L = window.L || {};
(function (L) {
  'use strict';
  var C = L.content = L.content || {};
  function add(t, l) { C[t] = (C[t] || []).concat(l); }

  /* ---------- Eiernester: jedes Nest hat sein eigenes Thema ---------- */
  add('nest', [
    // Stufe 1: ein und zwei Silben
    { id: 'a1', lvl: 1, words: ['Hahn', 'Nest', 'Kü|ken', 'Stroh', 'Stan|ge'] },
    { id: 'a2', lvl: 1, words: ['Beet', 'Sa|men', 'Gras', 'Tul|pe'] },
    { id: 'a3', lvl: 1, words: ['Korn', 'Mül|ler', 'Sack', 'Mehl', 'Was|ser'] },
    { id: 'a4', lvl: 1, words: ['Brot', 'O|fen', 'Teig', 'He|fe', 'Bre|zel'] },
    { id: 'a5', lvl: 1, words: ['Holz', 'Ham|mer', 'Brett', 'Na|gel', 'Sä|ge', 'Stift'] },
    { id: 'a6', lvl: 1, words: ['Pilz', 'Moos', 'Ei|che', 'Fuchs'] },
    { id: 'a7', lvl: 1, words: ['Lamm', 'Wol|le', 'Hir|te', 'Hund', 'Her|de'] },
    { id: 'a8', lvl: 1, words: ['Garn', 'Fa|den', 'Tuch', 'Spu|le', 'Schal', 'Kno|ten'] },
    { id: 'a9', lvl: 1, words: ['Korb', 'Ru|te', 'Griff', 'Bo|den'] },
    { id: 'a10', lvl: 1, words: ['Ton', 'Va|se', 'Krug', 'Scha|le', 'Tas|se'] },
    { id: 'a11', lvl: 1, words: ['Wachs', 'Bie|ne', 'Wa|be', 'Klee', 'Ho|nig'] },
    { id: 'a12', lvl: 1, words: ['Schnee', 'Eis', 'Müt|ze', 'Frost', 'Schlit|ten'] },
    { id: 'a13', lvl: 1, words: ['Wind', 'Dra|chen', 'Laub', 'Ne|bel'] },
    { id: 'a14', lvl: 1, words: ['Bach', 'Son|ne', 'Heu', 'Kir|sche', 'Zelt', 'Mü|cke'] },
    { id: 'a15', lvl: 1, words: ['summt', 'bel|len', 'singt', 'hüp|fen', 'kriecht'] },
    // Stufe 2: ein bis drei Silben
    { id: 'b1', lvl: 2, words: ['Stall', 'Kat|ze', 'Hüh|ner|hof', 'Zaun', 'Gat|ter'] },
    { id: 'b2', lvl: 2, words: ['Möh|re', 'Sa|lat', 'To|ma|te', 'Lauch', 'Schne|cke'] },
    { id: 'b3', lvl: 2, words: ['Mühl|stein', 'Ge|trei|de', 'Rad', 'Rog|gen', 'Wei|zen|feld'] },
    { id: 'b4', lvl: 2, words: ['But|ter', 'Bröt|chen', 'Salz', 'Ap|fel|mus', 'Ro|si|ne', 'Topf'] },
    { id: 'b5', lvl: 2, words: ['Werk|zeug', 'Leim', 'Schrau|be', 'Ho|bel|bank'] },
    { id: 'b6', lvl: 2, words: ['Reh', 'Ei|chel', 'A|mei|se', 'Specht', 'Brom|bee|re', 'Zap|fen'] },
    { id: 'b7', lvl: 2, words: ['Glo|cke', 'Schä|fer|hund', 'Fell', 'Wei|de|zaun', 'Bock'] },
    { id: 'b8', lvl: 2, words: ['Tep|pich', 'Web|stuhl', 'We|be|rin', 'Kamm', 'Fran|sen'] },
    { id: 'b9', lvl: 2, words: ['Hen|kel', 'Wei|den|korb', 'flech|ten', 'Bast', 'Pick|nick'] },
    { id: 'b10', lvl: 2, words: ['Tel|ler', 'Töp|fe|rin', 'Lehm', 'Scher|be', 'Brenn|o|fen'] },
    { id: 'b11', lvl: 2, words: ['Im|ker', 'Bie|nen|stock', 'Schwarm', 'Kö|ni|gin', 'Ker|ze', 'Duft'] },
    { id: 'b12', lvl: 2, words: ['Schnee|mann', 'Eis|zap|fen', 'Schnee|ball', 'kalt', 'Hand|schuh'] },
    { id: 'b13', lvl: 2, words: ['La|ter|ne', 'Kür|bis', 'Sturm', 'I|gel', 'Pfüt|ze'] },
    { id: 'b14', lvl: 2, words: ['Os|ter|ei', 'Kro|kus', 'Storch', 'Schmet|ter|ling', 'März'] },
    { id: 'b15', lvl: 2, words: ['rund', 'ge|müt|lich', 'lei|se', 'warm', 'mun|ter', 'wun|der|bar'] },
    // Stufe 3: zwei bis vier Silben
    { id: 'c1', lvl: 3, words: ['Hüh|ner|lei|ter', 'Hof|hund', 'Heu|wa|gen', 'Vo|gel|scheu|che', 'Stall|tür'] },
    { id: 'c2', lvl: 3, words: ['Gar|ten|schau|fel', 'Gieß|kan|ne', 'Kom|post', 'Re|gen|wurm', 'Blu|men|zwie|bel'] },
    { id: 'c3', lvl: 3, words: ['Müh|len|flü|gel', 'Was|ser|rad', 'Mehl|sack', 'Ha|fer|flo|cken', 'Korn|feld'] },
    { id: 'c4', lvl: 3, words: ['Pfef|fer|ku|chen', 'Back|stu|be', 'Mohn|zopf', 'Sau|er|teig', 'Ap|fel|stru|del'] },
    { id: 'c5', lvl: 3, words: ['Werk|bank', 'Zim|mer|mann', 'Leis|te', 'Werk|zeug|kis|te', 'Sä|ge|spä|ne', 'Holz|ham|mer'] },
    { id: 'c6', lvl: 3, words: ['Eich|hörn|chen', 'Fle|der|maus', 'Wald|weg', 'Him|bee|re', 'Tan|nen|na|del', 'Farn|kraut'] },
    { id: 'c7', lvl: 3, words: ['Schaf|sche|re', 'Hir|ten|flö|te', 'Feld|rand', 'Schä|fer|wa|gen', 'Woll|so|cken'] },
    { id: 'c8', lvl: 3, words: ['Web|rah|men', 'Hals|tuch', 'Pu|del|müt|ze', 'Näh|na|del', 'Bo|den|tep|pich'] },
    { id: 'c9', lvl: 3, words: ['Wä|sche|korb', 'Wei|den|ru|te', 'Flecht|werk', 'Stuhl|leh|ne', 'Ein|kaufs|ta|sche'] },
    { id: 'c10', lvl: 3, words: ['Töp|fer|schei|be', 'Tee|kan|ne', 'Milch|krug', 'Blu|men|topf', 'Sup|pen|tel|ler', 'Ton|er|de'] },
    { id: 'c11', lvl: 3, words: ['Ho|nig|schleu|der', 'Bie|nen|wachs', 'Obst|baum', 'Son|nen|blu|me', 'Hum|mel'] },
    { id: 'c12', lvl: 3, words: ['Ad|vents|kranz', 'Schnee|flo|cke', 'Schlitt|schuh', 'Fut|ter|häus|chen', 'Win|ter|man|tel'] },
    { id: 'c13', lvl: 3, words: ['Ern|te|dank|fest', 'Dra|chen|schnur', 'Herbst|laub', 'Ha|sel|nuss', 'La|ter|nen|lied'] },
    { id: 'c14', lvl: 3, words: ['Erd|bee|re', 'Heu|schre|cke', 'Stroh|hut', 'Ba|de|hand|tuch', 'Glüh|würm|chen', 'See|ro|se'] },
    { id: 'c15', lvl: 3, words: ['Schnee|glöck|chen', 'Os|ter|ha|se', 'Frosch|teich', 'Lö|wen|zahn', 'Früh|lings|wie|se'] }
  ]);

  /* ---------- Die Herde: nur Wörter mit genau einer Mehrzahl ---------- */
  add('mehrzahl', [
    // Stufe 1: auswählen
    { id: 'a1', lvl: 1, e: '🐑', ein: 'ein Schaf', viele: 'Schafe', no: ['Schafen', 'Schäfe'] },
    { id: 'a2', lvl: 1, e: '🦆', ein: 'eine Ente', viele: 'Enten', no: ['Entens', 'Ente'] },
    { id: 'a3', lvl: 1, e: '🥚', ein: 'ein Ei', viele: 'Eier', no: ['Eie', 'Eien'] },
    { id: 'a4', lvl: 1, e: '🐟', ein: 'ein Fisch', viele: 'Fische', no: ['Fischen', 'Fischs'] },
    { id: 'a5', lvl: 1, e: '🐝', ein: 'eine Biene', viele: 'Bienen', no: ['Bienes', 'Biener'] },
    { id: 'a6', lvl: 1, e: '🍄', ein: 'ein Pilz', viele: 'Pilze', no: ['Pilzer', 'Pilzen'] },
    { id: 'a7', lvl: 1, e: '🌹', ein: 'eine Rose', viele: 'Rosen', no: ['Rosens', 'Röse'] },
    { id: 'a8', lvl: 1, e: '⭐', ein: 'ein Stern', viele: 'Sterne', no: ['Sterns', 'Sternen'] },
    { id: 'a9', lvl: 1, e: '🐄', ein: 'eine Kuh', viele: 'Kühe', no: ['Kuhe', 'Kuhs'] },
    { id: 'a10', lvl: 1, e: '🕯️', ein: 'eine Kerze', viele: 'Kerzen', no: ['Kerze', 'Kerzer'] },
    { id: 'a11', lvl: 1, e: '🍞', ein: 'ein Brot', viele: 'Brote', no: ['Bröter', 'Broten'] },
    { id: 'a12', lvl: 1, e: '🐕', ein: 'ein Hund', viele: 'Hunde', no: ['Hunds', 'Hünde'] },
    { id: 'a13', lvl: 1, e: '🚪', ein: 'eine Tür', viele: 'Türen', no: ['Türs', 'Türer'] },
    { id: 'a14', lvl: 1, e: '🛏️', ein: 'ein Bett', viele: 'Betten', no: ['Bettes', 'Bett'] },
    { id: 'a15', lvl: 1, e: '🐛', ein: 'eine Raupe', viele: 'Raupen', no: ['Räupe', 'Raupes'] },
    // Stufe 2: selbst schreiben, oft mit Umlaut
    { id: 'b1', lvl: 2, e: '🐔', ein: 'ein Huhn', viele: 'Hühner', no: ['Huhner', 'Hühnern'] },
    { id: 'b2', lvl: 2, e: '🍎', ein: 'ein Apfel', viele: 'Äpfel', no: ['Apfels', 'Äpfeln'] },
    { id: 'b3', lvl: 2, e: '🐁', ein: 'eine Maus', viele: 'Mäuse', no: ['Mause', 'Mausen'] },
    { id: 'b4', lvl: 2, e: '🔨', ein: 'ein Hammer', viele: 'Hämmer', no: ['Hammers', 'Hämmers'] },
    { id: 'b5', lvl: 2, e: '🧺', ein: 'ein Korb', viele: 'Körbe', no: ['Korbe', 'Körber'] },
    { id: 'b6', lvl: 2, e: '🏺', ein: 'eine Vase', viele: 'Vasen', no: ['Väse', 'Vasens'] },
    { id: 'b7', lvl: 2, e: '🐸', ein: 'ein Frosch', viele: 'Frösche', no: ['Frosche', 'Fröscher'] },
    { id: 'b8', lvl: 2, e: '🍁', ein: 'ein Blatt', viele: 'Blätter', no: ['Blatte', 'Blättern'] },
    { id: 'b9', lvl: 2, e: '🥄', ein: 'ein Löffel', viele: 'Löffel', no: ['Löffels', 'Löffeln'] },
    { id: 'b10', lvl: 2, e: '🐦', ein: 'ein Vogel', viele: 'Vögel', no: ['Vogels', 'Vögels'] },
    { id: 'b11', lvl: 2, e: '🏠', ein: 'ein Haus', viele: 'Häuser', no: ['Hause', 'Hauser'] },
    { id: 'b12', lvl: 2, e: '🦊', ein: 'ein Fuchs', viele: 'Füchse', no: ['Fuchse', 'Füchsen'] },
    { id: 'b13', lvl: 2, e: '🪑', ein: 'ein Stuhl', viele: 'Stühle', no: ['Stuhle', 'Stühler'] },
    { id: 'b14', lvl: 2, e: '🥔', ein: 'eine Kartoffel', viele: 'Kartoffeln', no: ['Kartoffels', 'Kartöffel'] },
    { id: 'b15', lvl: 2, e: '🐐', ein: 'eine Ziege', viele: 'Ziegen', no: ['Zieger', 'Zieges'] },
    // Stufe 3: lange und zusammengesetzte Wörter
    { id: 'c1', lvl: 3, e: '🐿️', ein: 'ein Eichhörnchen', viele: 'Eichhörnchen', no: ['Eichhörnchens', 'Eichhornchen'] },
    { id: 'c2', lvl: 3, e: '🌻', ein: 'eine Sonnenblume', viele: 'Sonnenblumen', no: ['Sonnenblume', 'Sonnenblumens'] },
    { id: 'c3', lvl: 3, e: '⛄', ein: 'ein Schneemann', viele: 'Schneemänner', no: ['Schneemanns', 'Schneemannen'] },
    { id: 'c4', lvl: 3, e: '🦋', ein: 'ein Schmetterling', viele: 'Schmetterlinge', no: ['Schmetterlings', 'Schmetterlinger'] },
    { id: 'c5', lvl: 3, e: '🍯', ein: 'ein Honigtopf', viele: 'Honigtöpfe', no: ['Honigtopfe', 'Honigtopfs'] },
    { id: 'c6', lvl: 3, e: '🎃', ein: 'ein Kürbis', viele: 'Kürbisse', no: ['Kürbisen', 'Kürbisser'] },
    { id: 'c7', lvl: 3, e: '🍓', ein: 'eine Erdbeere', viele: 'Erdbeeren', no: ['Erdbeere', 'Erdbeers'] },
    { id: 'c8', lvl: 3, e: '🧵', ein: 'eine Garnrolle', viele: 'Garnrollen', no: ['Garnrolles', 'Garnröllen'] },
    { id: 'c9', lvl: 3, e: '🦇', ein: 'eine Fledermaus', viele: 'Fledermäuse', no: ['Fledermause', 'Fledermausen'] },
    { id: 'c10', lvl: 3, e: '👩‍🌾', ein: 'eine Gärtnerin', viele: 'Gärtnerinnen', no: ['Gärtnerinen', 'Gärtnerins'] },
    { id: 'c11', lvl: 3, e: '🎒', ein: 'ein Rucksack', viele: 'Rucksäcke', no: ['Rucksacks', 'Rucksacke'] },
    { id: 'c12', lvl: 3, e: '🌰', ein: 'eine Kastanie', viele: 'Kastanien', no: ['Kastanies', 'Kastänien'] },
    { id: 'c13', lvl: 3, e: '🕸️', ein: 'ein Spinnennetz', viele: 'Spinnennetze', no: ['Spinnennetzer', 'Spinnennetzen'] },
    { id: 'c14', lvl: 3, e: '🧥', ein: 'ein Wintermantel', viele: 'Wintermäntel', no: ['Wintermantels', 'Wintermänteln'] },
    { id: 'c15', lvl: 3, e: '🏮', ein: 'eine Laterne', viele: 'Laternen', no: ['Laternes', 'Laterner'] }
  ]);

  /* ---------- Mühlrad: gleiches Ende, echtes Korn und Spreu ---------- */
  add('muehlrad', [
    // Stufe 1: einfacher Anlaut
    { id: 'a1', lvl: 1, ende: 'aus', echt: ['Haus', 'Maus', 'Laus'], quatsch: ['Waus', 'Faus'] },
    { id: 'a2', lvl: 1, ende: 'ase', echt: ['Hase', 'Nase', 'Vase'], quatsch: ['Dase', 'Jase'] },
    { id: 'a3', lvl: 1, ende: 'onne', echt: ['Sonne', 'Tonne', 'Nonne'], quatsch: ['Lonne', 'Fonne'] },
    { id: 'a4', lvl: 1, ende: 'und', echt: ['Hund', 'Mund', 'Fund', 'Bund'], quatsch: ['Nund', 'Dund'] },
    { id: 'a5', lvl: 1, ende: 'anne', echt: ['Kanne', 'Wanne', 'Tanne'], quatsch: ['Ganne', 'Ranne'] },
    { id: 'a6', lvl: 1, ende: 'orn', echt: ['Korn', 'Horn', 'Dorn'], quatsch: ['Lorn', 'Sorn'] },
    { id: 'a7', lvl: 1, ende: 'opf', echt: ['Kopf', 'Topf', 'Zopf'], quatsch: ['Wopf', 'Lopf'] },
    { id: 'a8', lvl: 1, ende: 'inde', echt: ['Linde', 'Rinde', 'Winde'], quatsch: ['Jinde', 'Ninde'] },
    { id: 'a9', lvl: 1, ende: 'atte', echt: ['Matte', 'Watte', 'Ratte'], quatsch: ['Zatte', 'Jatte'] },
    { id: 'a10', lvl: 1, ende: 'utter', echt: ['Butter', 'Mutter', 'Futter', 'Kutter'], quatsch: ['Wutter', 'Jutter'] },
    { id: 'a11', lvl: 1, ende: 'aum', echt: ['Baum', 'Raum', 'Schaum'], quatsch: ['Haum', 'Laum', 'Maum'] },
    { id: 'a12', lvl: 1, ende: 'eide', echt: ['Weide', 'Seide', 'Heide'], quatsch: ['Feide', 'Geide'] },
    { id: 'a13', lvl: 1, ende: 'egel', echt: ['Segel', 'Regel', 'Kegel'], quatsch: ['Megel', 'Zegel'] },
    { id: 'a14', lvl: 1, ende: 'eige', echt: ['Feige', 'Geige', 'Teige'], quatsch: ['Meige', 'Peige'] },
    { id: 'a15', lvl: 1, ende: 'abel', echt: ['Gabel', 'Nabel', 'Fabel', 'Kabel'], quatsch: ['Wabel', 'Tabel'] },
    // Stufe 2: zwei Buchstaben am Anfang
    { id: 'b1', lvl: 2, ende: 'aube', echt: ['Traube', 'Glaube', 'Laube', 'Taube'], quatsch: ['Kraube', 'Flaube'] },
    { id: 'b2', lvl: 2, ende: 'anz', echt: ['Kranz', 'Glanz', 'Tanz'], quatsch: ['Blanz', 'Knanz'] },
    { id: 'b3', lvl: 2, ende: 'ücke', echt: ['Brücke', 'Stücke', 'Krücke', 'Mücke'], quatsch: ['Knücke', 'Klücke'] },
    { id: 'b4', lvl: 2, ende: 'ippe', echt: ['Krippe', 'Klippe', 'Rippe'], quatsch: ['Brippe', 'Frippe'] },
    { id: 'b5', lvl: 2, ende: 'aben', echt: ['Graben', 'Knaben', 'Waben', 'Raben'], quatsch: ['Flaben', 'Blaben'] },
    { id: 'b6', lvl: 2, ende: 'öte', echt: ['Flöte', 'Kröte', 'Röte'], quatsch: ['Fröte', 'Plöte'] },
    { id: 'b7', lvl: 2, ende: 'ein', echt: ['Stein', 'Schein', 'Bein'], quatsch: ['Blein', 'Knein'] },
    { id: 'b8', lvl: 2, ende: 'echt', echt: ['Specht', 'Knecht', 'Hecht'], quatsch: ['Klecht', 'Plecht'] },
    { id: 'b9', lvl: 2, ende: 'iege', echt: ['Fliege', 'Liege', 'Ziege', 'Wiege'], quatsch: ['Kliege', 'Bliege'] },
    { id: 'b10', lvl: 2, ende: 'üte', echt: ['Blüte', 'Tüte', 'Güte'], quatsch: ['Drüte', 'Früte'] },
    { id: 'b11', lvl: 2, ende: 'ube', echt: ['Stube', 'Grube', 'Tube'], quatsch: ['Flube', 'Blube'] },
    { id: 'b12', lvl: 2, ende: 'eise', echt: ['Speise', 'Kreise', 'Meise', 'Reise'], quatsch: ['Bleise', 'Zweise'] },
    { id: 'b13', lvl: 2, ende: 'uppe', echt: ['Gruppe', 'Schuppe', 'Suppe', 'Puppe'], quatsch: ['Bruppe', 'Fruppe'] },
    { id: 'b14', lvl: 2, ende: 'uss', echt: ['Fluss', 'Nuss', 'Kuss'], quatsch: ['Kluss', 'Knuss'] },
    { id: 'b15', lvl: 2, ende: 'ang', echt: ['Klang', 'Gang', 'Fang'], quatsch: ['Knang', 'Flang'] },
    // Stufe 3: Sch, Str, Spr, Pf und zweisilbige Wörter
    { id: 'c1', lvl: 3, ende: 'auch', echt: ['Strauch', 'Schlauch', 'Lauch', 'Rauch'], quatsch: ['Schrauch', 'Sprauch'] },
    { id: 'c2', lvl: 3, ende: 'umpf', echt: ['Strumpf', 'Stumpf', 'Trumpf', 'Sumpf'], quatsch: ['Sprumpf', 'Knumpf'] },
    { id: 'c3', lvl: 3, ende: 'anze', echt: ['Pflanze', 'Wanze', 'Lanze'], quatsch: ['Schlanze', 'Spranze'] },
    { id: 'c4', lvl: 3, ende: 'itten', echt: ['Schlitten', 'Schnitten', 'Quitten'], quatsch: ['Spritten', 'Pflitten'] },
    { id: 'c5', lvl: 3, ende: 'üssel', echt: ['Schlüssel', 'Schüssel', 'Rüssel'], quatsch: ['Sprüssel', 'Pfüssel', 'Schmüssel'] },
    { id: 'c6', lvl: 3, ende: 'upfen', echt: ['Schnupfen', 'Tupfen', 'Rupfen'], quatsch: ['Sprupfen', 'Schmupfen'] },
    { id: 'c7', lvl: 3, ende: 'appen', echt: ['Schlappen', 'Lappen', 'Happen', 'Wappen'], quatsch: ['Sprappen', 'Schmappen'] },
    { id: 'c8', lvl: 3, ende: 'eibe', echt: ['Scheibe', 'Reibe', 'Bleibe'], quatsch: ['Spreibe', 'Schleibe'] },
    { id: 'c9', lvl: 3, ende: 'ingel', echt: ['Kringel', 'Klingel', 'Schlingel'], quatsch: ['Stringel', 'Schmingel'] },
    { id: 'c10', lvl: 3, ende: 'iegel', echt: ['Spiegel', 'Ziegel', 'Riegel', 'Siegel'], quatsch: ['Schriegel', 'Pfiegel'] },
    { id: 'c11', lvl: 3, ende: 'ütze', echt: ['Pfütze', 'Stütze', 'Mütze', 'Grütze'], quatsch: ['Strütze', 'Schmütze'] },
    { id: 'c12', lvl: 3, ende: 'eife', echt: ['Pfeife', 'Schleife', 'Seife'], quatsch: ['Spreife', 'Schreife'] },
    { id: 'c13', lvl: 3, ende: 'amm', echt: ['Schwamm', 'Stamm', 'Kamm', 'Lamm'], quatsch: ['Spramm', 'Schnamm'] },
    { id: 'c14', lvl: 3, ende: 'alle', echt: ['Schnalle', 'Kralle', 'Halle', 'Falle'], quatsch: ['Schralle', 'Spralle'] },
    { id: 'c15', lvl: 3, ende: 'inne', echt: ['Spinne', 'Rinne', 'Sinne'], quatsch: ['Schlinne', 'Strinne'] }
  ]);
})(window.L);
