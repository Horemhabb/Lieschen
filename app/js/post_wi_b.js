/* Lieschen – Tagespost: Winter, Wochen 6–9 (Drei Könige, Eisweiher, Spuren im Schnee, Spinnstube). Format: docs/TAGESPOST.md */
(function (L) {
  'use strict';
  var P = L.post = L.post || {};
  P.wochen = P.wochen || {};

  /* ---- Woche 6: Drei Könige. Tag 1 ist Dreikönig. ---- */
  P.wochen.wk_wi06 = {
    serie: 'Die kleine Karawane',
    tage: [
      {
        marke: '👑',
        brief: {
          von: 'rosa',
          text: 'In meiner Werkstatt steht noch die Krippe aus Ton. In diesen Tagen kommen drei neue Figuren dazu. Es sind die drei Könige. Einer trägt einen roten Mantel, einer einen blauen, einer einen grünen. Ihre Kronen sind so klein wie mein Fingernagel. Das Formen war eine feine Arbeit.',
          frage: 'Was hast du schon einmal aus Ton oder Knete geformt?',
          wahl: ['Ich habe eine Schale geformt.', 'Ich habe ein kleines Tier geformt.', 'Ich forme gern Kugeln und Schlangen.'],
          start: 'Ich habe einmal',
          woerter: ['eine Schale', 'ein Tier', 'eine Kugel', 'einen Stern', 'aus Ton', 'geformt']
        },
        kapitel: {
          titel: 'Drei Kronen',
          text: 'Bei Oma Grete liegt Goldpapier auf dem Tisch. Till, Lene und der kleine Ole schneiden Zacken hinein. Daraus werden drei Kronen. Oles Krone ist zu weit und rutscht ihm über die Nase. Oma Grete klebt sie ein Stück enger. Opa Jakob bringt einen Stern aus Holz. Der Stern sitzt oben auf einem langen Stab. „Morgen seid ihr die Sternsinger“, sagt Opa Jakob. „Ihr tragt den Stern von Haus zu Haus.“ {name} schnuppert an dem Goldpapier. Da bekommt auch {name} eine winzige Krone. Nun sind es vier Könige. Ob der Stern wohl zu jedem Haus findet?',
          frage: { q: 'Woraus sind die Kronen?', opts: ['aus Stroh', 'aus Goldpapier', 'aus Blech'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'rosa', anlass: 'Töpferin Rosa stellt ihre Könige ins Fenster. Sie braucht zwei Schilder.', texte: ['Drei Könige aus Ton', 'Die Könige kommen'] }
      },
      {
        marke: '🌟',
        brief: {
          von: 'gesa',
          text: 'Heute ist Dreikönig. Ich habe einen großen Königskuchen gebacken. In einem Stück steckt eine einzige Bohne. Wer sie findet, darf einen Tag lang die Krone tragen. So ist es ein alter Brauch. Ich bin gespannt, wer die Bohne in diesem Jahr bekommt.',
          frage: 'Was würdest du an deinem Königstag tun?',
          wahl: ['Ich würde den ganzen Tag spielen.', 'Ich würde für alle Kuchen backen.', 'Ich würde ganz lange aufbleiben.'],
          start: 'An meinem Königstag würde ich',
          woerter: ['lange', 'spielen', 'Kuchen', 'backen', 'aufbleiben', 'tanzen']
        },
        kapitel: {
          titel: 'Von Haus zu Haus',
          text: 'Es ist Dreikönigstag. Die drei Sternsinger ziehen durch das Dorf, und {name} geht voran. An jeder Tür singen sie ihr Sternenlied. Dann steigt Till auf einen Hocker. Er schreibt mit Kreide einen Segen über die Tür. Müllerin Gesa schenkt ihnen warme Brezeln. Schmied Konrad legt eine Handvoll Nüsse in den Korb. Am Abend kommt Postbote Emil vorbei. „Ein Haus fehlt noch“, sagt er. „Imker Jost wohnt weit draußen am Waldrand. Zu ihm kam schon viele Winter kein Stern mehr.“ Till schaut hinauf zu dem Stern am Stab. „Dann gehen wir morgen zu ihm“, sagt er.',
          frage: { q: 'Wo wohnt Imker Jost?', opts: ['am Waldrand', 'neben der Mühle', 'am Marktplatz'], ok: 0 }
        },
        spiel: { typ: 'theater', titel: 'Die Sternsinger an der Tür', rollen: ['Till', 'Müllerin Gesa'],
          zeilen: [[0, 'Guten Tag! Wir sind die Sternsinger.'], [1, 'Wie schön! Kommt näher, ihr drei Könige.'],
            [0, 'Dürfen wir für dich singen?'], [1, 'Ja, gern. Ich höre gut zu.'],
            [0, 'Dürfen wir auch einen Segen an die Tür schreiben?'], [1, 'Sehr gern. Hier ist ein Hocker für dich.'],
            [0, 'Danke! Nun steht er über der Tür.'], [1, 'Und für jeden gibt es eine warme Brezel.']] }
      },
      {
        marke: '🎁',
        brief: {
          von: 'emil',
          text: 'In meiner Tasche lag ein Brief aus einem fernen Land. Auf der Marke war ein Kamel zu sehen. Es trug zwei Körbe durch gelben Sand. Der Brief war viele Wochen unterwegs. Solche Marken sind selten bei uns im Dorf. Ich habe lange hingeschaut, bevor ich ihn einwarf.',
          frage: 'Wohin möchtest du gern einmal reisen?',
          wahl: ['Ich möchte gern ans Meer reisen.', 'Ich möchte einmal in die Berge.', 'Ich möchte in ein Land mit Kamelen.'],
          start: 'Ich möchte gern',
          woerter: ['ans Meer', 'zum Nordpol', 'nach Afrika', 'zu Oma', 'reisen', 'fahren']
        },
        kapitel: {
          titel: 'Geschenke für Jost',
          text: 'Am Morgen weiß es schon das ganze Dorf. Müllerin Gesa bringt ein rundes Brot. Oma Grete bringt ein Paar warme Socken. Töpferin Rosa bringt einen Krug mit Deckel. „Das alles ist für Jost“, sagen sie. Till schaut auf die Geschenke. So viel können drei Kinder nicht tragen. Da kommt Bäuerin Hanne mit ihrem Esel. Er ist grau und hat lange, weiche Ohren. „Das ist Anton“, sagt sie. „Er trägt euch die Körbe.“ Auch Postbote Emil geht mit. Er kennt jeden Weg, und er hat einen Brief für Jost. „Jetzt sind wir eine Karawane!“, ruft Lene.',
          frage: { q: 'Wie heißt der Esel?', opts: ['Moritz', 'Peter', 'Anton'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🤴', t: 'der König' }, { e: '🐫', t: 'das Kamel' }, { e: '👵', t: 'die Oma' }, { e: '🐑', t: 'das Schaf' }, { e: '🧒', t: 'das Kind' }, { e: '🐓', t: 'der Hahn' }],
          wo: [{ e: '⛺', t: 'im Zelt' }, { e: '🏜️', t: 'in der Wüste' }, { e: '🏰', t: 'im Schloss' }, { e: '🌌', t: 'unter den Sternen' }, { e: '⛰️', t: 'auf dem Berg' }, { e: '🚪', t: 'vor der Tür' }],
          ding: [{ e: '👑', t: 'eine Krone' }, { e: '⭐', t: 'einen Stern' }, { e: '🎁', t: 'ein Geschenk' }, { e: '🧺', t: 'einen Korb' }, { e: '🥕', t: 'eine Möhre' }, { e: '✉️', t: 'einen Brief' }] }
      },
      {
        marke: '🐫',
        brief: {
          von: 'hanne',
          text: 'Meine Hühner mögen den Schnee gar nicht. Sie bleiben im Stall und scharren im Stroh. Heute habe ich ihnen warme Kartoffeln gebracht. Da kamen alle angerannt, die braune Henne Tilda zuerst. Im Nest lagen nur drei Eier. Im Winter legen die Hühner wenig, denn die Tage sind kurz.',
          frage: 'Was isst du gern, wenn es draußen kalt ist?',
          wahl: ['Ich esse gern warme Suppe.', 'Am liebsten mag ich Kartoffeln mit Butter.', 'Ich mag Pfannkuchen mit Apfelmus.'],
          start: 'Im Winter esse ich gern',
          woerter: ['warme', 'Suppe', 'Kartoffeln', 'Nudeln', 'Brei', 'Pfannkuchen']
        },
        kapitel: {
          titel: 'Anton bleibt stehen',
          text: 'Die Karawane zieht los. Vorn geht {name}, dann kommt Till mit dem Stern. Hinter ihm trottet Anton mit zwei Körben. Lene und Ole gehen neben ihm, und Emil geht zuletzt. Der Schnee glitzert auf den Feldern. Bei der alten Eiche biegt der Weg zum Hügel ab. Hier ist der Schnee tief und ganz glatt. Kein Mensch und kein Tier ist hier gegangen. Da bleibt Anton stehen. Er stellt die Hufe fest in den Schnee. Till zieht sacht am Strick. Lene redet ihm gut zu. Doch Anton steht da wie ein grauer Stein.',
          frage: { q: 'Wo bleibt Anton stehen?', opts: ['bei der alten Eiche', 'vor der Schmiede', 'auf der Brücke'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Esel essen Nesseln nicht, Nesseln essen Esel nicht.', 'Kleine Könige kaufen keine krummen Kronen.'] }
      },
      {
        marke: '🥕',
        brief: {
          von: 'konrad',
          text: 'Till hat mich etwas gefragt: Tragen Kamele auch Hufeisen? Das ist eine gute Frage. Kamele haben gar keine Hufe. Sie laufen auf breiten, weichen Sohlen. Damit sinken sie im Sand nicht ein. Ich bleibe lieber bei meinen Pferden und ihren vier Eisen.',
          frage: 'Welches Tier aus einem fernen Land möchtest du einmal sehen?',
          wahl: ['Ich möchte ein Kamel sehen.', 'Ich möchte einen Elefanten sehen.', 'Ich möchte gern einen Löwen sehen.'],
          start: 'Mein Wunschtier ist',
          woerter: ['das Kamel', 'der Elefant', 'der Löwe', 'der Affe', 'das Zebra', 'die Giraffe']
        },
        kapitel: {
          titel: 'Ein Lied für Anton',
          text: 'Ole hält Anton eine Möhre hin. Anton frisst sie und bleibt stehen. „Er ist nicht stur“, sagt Emil. „Ein Esel ist vorsichtig. Diesen Weg kennt er nicht.“ Die Sonne steht schon tief über den Feldern. Ole schaut traurig zum Hügel. „Bekommt Jost nun keinen Stern?“, fragt er leise. Lene legt den Arm um ihn. Um ihn zu trösten, singt sie ganz leise das Sternenlied. Da drehen sich Antons lange Ohren zu ihr. Er hebt den Kopf. Dann macht er einen Schritt. Und noch einen.',
          frage: { q: 'Was hält Ole dem Esel hin?', opts: ['einen Apfel', 'eine Möhre', 'ein Büschel Heu'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Esel', 'Die Königin', 'Das Kamel', 'Der Sternsinger'],
          tut: ['schläft', 'singt ein Lied', 'knabbert an einer Möhre', 'wartet auf den Stern'],
          wo: ['im Stall', 'auf dem Hügel', 'unter der Eiche', 'vor dem Haus'] }
      },
      {
        marke: '🎶',
        brief: {
          von: 'agathe',
          text: 'Die drei Könige brachten Weihrauch und Myrrhe. Beides ist Harz von Bäumen aus heißen Ländern. Auch unsere Fichten haben Harz. Es ist goldgelb und klebt an den Fingern. Ich habe ein wenig davon in einer Dose. Wenn ich sie öffne, duftet die Stube nach Wald.',
          frage: 'Welchen Duft magst du besonders gern?',
          wahl: ['Ich mag den Duft von frischem Brot.', 'Ich rieche gern an Blumen.', 'Ich mag den Duft von Tannen.'],
          start: 'Ich rieche gern',
          woerter: ['frisches Brot', 'an Blumen', 'Kuchen', 'den Wald', 'den Regen', 'Zimt']
        },
        kapitel: {
          titel: 'Singen bis zum Waldrand',
          text: 'Solange jemand singt, geht Anton weiter. Hört das Lied auf, bleibt er wieder stehen. Also singen sie den ganzen Hügel hinauf. Erst singt Lene, dann Till, dann der kleine Ole. Zuletzt brummt sogar Emil mit seiner tiefen Stimme. Da fällt es ihm ein. „Hanne singt jeden Morgen im Stall“, sagt er. „Wenn jemand singt, weiß Anton: Alles ist gut.“ Der Himmel wird rosa und dann blau. Zwischen den Bäumen am Waldrand leuchtet ein kleines Fenster. {name} läuft ein Stück voraus. Es ist das Haus von Imker Jost.',
          frage: { q: 'Wer singt jeden Morgen im Stall?', opts: ['Hanne', 'Gesa', 'Oma Grete'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'WIR SINGEN FÜR DICH' }
      },
      {
        marke: '🍯',
        brief: {
          von: 'jakob',
          text: 'Als ich klein war, bin ich auch Sternsinger gewesen. Mein Mantel war eine alte Decke. Wir gingen zu dritt durch den hohen Schnee. An jeder Tür bekamen wir Äpfel und Nüsse. Am Abend waren meine Taschen schwer und meine Füße kalt. Aber ich war stolz wie ein echter König.',
          frage: 'Als was verkleidest du dich gern?',
          wahl: ['Ich verkleide mich gern als Katze.', 'Ich trage gern eine Krone.', 'Am liebsten bin ich ein Bär.'],
          start: 'Ich verkleide mich gern als',
          woerter: ['Katze', 'Bär', 'Hase', 'Zwerg', 'Clown', 'Gespenst']
        },
        kapitel: {
          titel: 'Ein Stern für Jost',
          text: 'Imker Jost steht in der Tür. „Ich habe Singen gehört“, sagt er. „Ich dachte, ich träume.“ Die Sternsinger singen ihr Lied noch einmal. Till schreibt mit Kreide den Segen über die Tür. Dann packen sie die Körbe aus: das Brot, die Socken, den Krug. Emil legt den Brief dazu. Jost kocht Tee mit Honig für alle. Anton bekommt duftendes Heu im Schuppen. „So lange kam kein Stern zu mir“, sagt Jost leise. „Ein Stern kommt nie zu spät“, sagt Emil. Dann gehen sie heim unter tausend Sternen. Anton läuft ganz von allein. Den Heimweg kennt er gut.',
          frage: { q: 'Was bekommt Anton im Schuppen?', opts: ['frischen Hafer', 'gelbe Rüben', 'duftendes Heu'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Stern', 'Krone', 'Esel', 'singen'], satz: 'Der Esel mag Lieder.' }
      }
    ]
  };

  /* ---- Woche 7: Der Eisweiher ---- */
  P.wochen.wk_wi07 = {
    serie: 'Der Stuhl auf dem Eis',
    tage: [
      {
        marke: '⛸️',
        brief: {
          von: 'anselm',
          text: 'Mein Mühlrad steht still. Der Frost hat es festgehalten. An den Schaufeln hängen lange Eiszapfen. Sie glitzern in der Sonne wie Glas. In der Mühle ist es ganz ruhig geworden. Ich fege den Mehlstaub aus den Ecken und warte auf Tauwetter.',
          frage: 'Wo hast du schon einmal Eiszapfen gesehen?',
          wahl: ['Ich habe Eiszapfen am Dach gesehen.', 'Am Zaun hingen einmal Eiszapfen.', 'Ich habe noch keine gesehen.'],
          start: 'Eiszapfen hingen',
          woerter: ['am Dach', 'am Zaun', 'am Fenster', 'am Brunnen', 'am Haus', 'überall']
        },
        kapitel: {
          titel: 'Der Weiher trägt',
          text: 'Seit vielen Tagen knackt der Frost in den Bäumen. Der Weiher hat eine feste Decke aus Eis. Opa Jakob bohrt ein Loch hinein und misst. „Dick wie ein Balken“, sagt er. „Das trägt.“ Erst jetzt dürfen die Kinder auf das Eis. Lene gleitet los und dreht einen großen Kreis. Till hat zum ersten Mal Schlittschuhe an den Füßen. Er stellt sich hin und atmet tief ein. Seine Beine rutschen nach links und nach rechts. Plumps, da sitzt er schon. {name} kommt gleich zu ihm. Till reibt sich den Rücken. Das hat er sich leichter vorgestellt.',
          frage: { q: 'Wie dick ist das Eis?', opts: ['wie ein Balken', 'wie ein Blatt', 'wie ein Finger'], ok: 0 }
        },
        spiel: { typ: 'zunge', verse: ['Glückliche Gleiter gleiten gern über glattes, glitzerndes Eis.', 'Der Schmied schleift schnell scharfe Schlittschuhe.'] }
      },
      {
        marke: '🧊',
        brief: {
          von: 'ida',
          text: 'Heute Morgen waren Eisblumen an meinem Fenster. Sie sahen aus wie Farne und Federn. Kein Mensch hat sie gemalt, nur der Frost. Ich habe das Muster schnell abgezeichnet. Nun webe ich es in ein weißes Tuch. So bleiben die Eisblumen, auch wenn es taut.',
          frage: 'Welches Muster gefällt dir gut?',
          wahl: ['Mir gefallen Streifen gut.', 'Ich mag Punkte am liebsten.', 'Mir gefallen Sterne und Blumen.'],
          start: 'Mir gefallen',
          woerter: ['Streifen', 'Punkte', 'Sterne', 'Blumen', 'Karos', 'bunte']
        },
        kapitel: {
          titel: 'Immer wieder Plumps',
          text: 'Till steht auf und versucht es noch einmal. Drei Schritte gehen gut. Dann rutscht der linke Fuß davon. Plumps! Er versucht es wieder und wieder. Bald ist seine Hose nass und kalt. Draußen auf dem Weiher ziehen die anderen ihre Kreise. Bei ihnen sieht es ganz leicht aus. Till setzt sich auf den alten Baumstamm am Rand. Er bindet die Schlittschuhe auf. „Ich kann das nicht“, sagt er leise. „Ich lerne das nie.“ {name} rückt ganz dicht an ihn heran. Da knirscht der Schnee. Opa Jakob kommt herüber.',
          frage: { q: 'Wohin setzt sich Till?', opts: ['auf den Schlitten', 'auf den Baumstamm', 'auf die Bank'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Eiszapfen', 'Die Ente', 'Das Schaf', 'Der Müller'],
          tut: ['gleitet', 'tanzt', 'dreht sich im Kreis', 'verliert eine Mütze'],
          wo: ['auf dem Eis', 'am Weiher', 'im Schnee', 'hinter der Hütte'] }
      },
      {
        marke: '🪑',
        brief: {
          von: 'emil',
          text: 'Die Wege im Dorf sind glatt wie ein Spiegel. Heute bin ich ganz langsam gegangen. Trotzdem saß ich plötzlich im Schnee. Die Briefe flogen wie weiße Vögel um mich herum. Zum Glück blieb alles trocken. Nun hat mir Konrad kleine Eisen unter die Stiefel gemacht.',
          frage: 'Wo bist du schon einmal ausgerutscht?',
          wahl: ['Ich bin auf dem Eis ausgerutscht.', 'Ich bin im Schnee hingefallen.', 'Ich bin einmal im Matsch gelandet.'],
          start: 'Ich bin einmal',
          woerter: ['auf Eis', 'im Schnee', 'im Matsch', 'ausgerutscht', 'hingefallen', 'gelandet']
        },
        kapitel: {
          titel: 'Opa Jakob weiß etwas',
          text: 'Opa Jakob setzt sich zu Till auf den Baumstamm. „Weißt du, wie oft ich hingefallen bin?“, fragt er. „Ich habe mehr gesessen als gestanden.“ Till muss ein wenig lächeln. „Und dann?“, fragt er. „Dann hat mir mein Vater etwas gebracht“, sagt Opa Jakob. Er geht zu seinem Schlitten und schlägt die Decke zurück. Till und {name} schauen neugierig hin. Darunter liegt etwas aus Holz. Es hat vier Beine und eine Lehne. Es ist ein alter Küchenstuhl. Till wundert sich. Was soll ein Stuhl auf dem Eis?',
          frage: { q: 'Was liegt unter der Decke?', opts: ['ein Paar Stiefel', 'ein Korb mit Äpfeln', 'ein alter Küchenstuhl'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'jakob', botschaft: 'ICH HABE EINE IDEE' }
      },
      {
        marke: '🔍',
        brief: {
          von: 'agathe',
          text: 'Ich habe einen Eiskristall mit der Lupe angeschaut. Er lag auf meinem dunklen Ärmel. Jeder Kristall hat sechs Zacken. Und doch sieht keiner aus wie der andere. Dann habe ich ihn angehaucht. Da war er nur noch ein winziger Tropfen.',
          frage: 'Was möchtest du gern einmal mit einer Lupe anschauen?',
          wahl: ['Ich möchte eine Schneeflocke anschauen.', 'Ich möchte einen Käfer anschauen.', 'Ich möchte ein Blatt genau ansehen.'],
          start: 'Mit der Lupe möchte ich',
          woerter: ['eine Schneeflocke', 'einen Käfer', 'ein Blatt', 'eine Feder', 'Sand', 'anschauen']
        },
        kapitel: {
          titel: 'Der Stuhl gleitet',
          text: 'Opa Jakob stellt den Stuhl auf das Eis. „Halte dich an der Lehne fest“, sagt er. „Und dann schieb.“ Till fasst die Lehne mit beiden Händen. Er schiebt, und der Stuhl rutscht vor ihm her. Seine Füße gleiten einfach hinterher. Er wackelt, aber er fällt nicht. {name} setzt sich auf den Sitz und fährt mit. So schieben sie einmal rund um den Weiher. Lene winkt ihnen zu. Tills Wangen sind rot vor Freude. „Noch eine Runde!“, ruft er. Opa Jakob schmunzelt in seinen Schal.',
          frage: { q: 'Woran hält Till sich fest?', opts: ['an der Lehne', 'an einem Seil', 'an einem Zaun'], ok: 0 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐧', t: 'der Pinguin' }, { e: '🦆', t: 'die Ente' }, { e: '🦢', t: 'der Schwan' }, { e: '🐟', t: 'der Fisch' }, { e: '👩‍🍳', t: 'die Bäckerin' }, { e: '👦', t: 'der Junge' }],
          wo: [{ e: '⛸️', t: 'auf dem Eis' }, { e: '🏚️', t: 'in der Hütte' }, { e: '🌲', t: 'unter der Tanne' }, { e: '🪑', t: 'auf dem Stuhl' }, { e: '⛄', t: 'neben dem Schneemann' }, { e: '🌳', t: 'am Waldrand' }],
          ding: [{ e: '🧤', t: 'einen Handschuh' }, { e: '🧊', t: 'einen Eiszapfen' }, { e: '🔍', t: 'eine Lupe' }, { e: '🧢', t: 'eine Mütze' }, { e: '🍵', t: 'eine Tasse Tee' }, { e: '🧹', t: 'einen Besen' }] }
      },
      {
        marke: '🐄',
        brief: {
          von: 'hanne',
          text: 'Im Kuhstall ist es warm, auch wenn draußen alles friert. Die Kühe wärmen den Stall mit ihrem Atem. Nur das Wasser im Trog vor der Tür war heute gefroren. Ich habe das Eis mit dem Hammer aufgeschlagen. Die Kühe haben geduldig gewartet. Dann haben sie lange getrunken.',
          frage: 'Wo ist es bei dir am wärmsten?',
          wahl: ['Am wärmsten ist es in meinem Bett.', 'Am wärmsten ist es in der Küche.', 'Am wärmsten ist es unter meiner Decke.'],
          start: 'Am wärmsten ist es',
          woerter: ['im Bett', 'im Bad', 'am Ofen', 'bei Mama', 'bei Oma', 'gemütlich']
        },
        kapitel: {
          titel: 'Jeden Tag ein Stück',
          text: 'Nun kommt Till jeden Nachmittag zum Weiher. Opa Jakob prüft zuerst das Eis, dann nickt er. Am ersten Tag schiebt Till den Stuhl zwei Runden weit. Am zweiten Tag schafft er schon fünf. Einmal lässt er sogar die linke Hand los. Da bleibt der Stuhl an einem Ast hängen. Der Ast steckt fest im Eis. Der Stuhl steht still. Aber Till gleitet weiter, an dem Stuhl vorbei. Eins, zwei, drei, vier Schritte weit. Dann schaut er auf seine Hände. Sie sind leer. Er fährt ja ganz allein!',
          frage: { q: 'Woran bleibt der Stuhl hängen?', opts: ['an einem Stein', 'an einem Ast', 'an einem Schuh'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'jakob', anlass: 'Opa Jakob stellt am Weiher ein Schild auf. Er braucht zwei zum Wechseln.', texte: ['Das Eis trägt', 'Heute kein Eislauf'] }
      },
      {
        marke: '✨',
        brief: {
          von: 'konrad',
          text: 'In diesen Tagen bringen mir alle ihre Schlittschuhe. Die Kufen sind stumpf vom letzten Winter. Ich schleife sie am großen Stein, bis sie blank sind. Als Lehrling habe ich viele Kufen schief geschliffen. Heute geht es mir leicht von der Hand. Das hat ein paar Winter gedauert.',
          frage: 'Was kannst du schon richtig gut?',
          wahl: ['Ich kann gut Rad fahren.', 'Ich kann gut malen.', 'Ich kann gut klettern.'],
          start: 'Ich kann gut',
          woerter: ['malen', 'klettern', 'singen', 'backen', 'rennen', 'Rad fahren']
        },
        kapitel: {
          titel: 'Ohne Stuhl',
          text: 'Till steht mitten auf dem Eis, ganz ohne Stuhl. Seine Knie zittern ein wenig. „Komm her zu mir!“, ruft Opa Jakob. Till breitet die Arme aus. Er schiebt einen Fuß vor, dann den anderen. Er wackelt und gleitet und wackelt. Dann ist er bei Opa Jakob angekommen. „Du bist gefahren!“, sagt Opa Jakob und drückt ihn fest. {name} tanzt um die beiden herum. Da sieht Till den kleinen Ole am Rand stehen. Ole hat Schlittschuhe an, aber er traut sich nicht. Till holt den Stuhl und schiebt ihn hinüber. „Der ist jetzt für dich“, sagt er.',
          frage: { q: 'Wer traut sich nicht auf das Eis?', opts: ['die flinke Lene', 'Postbote Emil', 'der kleine Ole'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Eis', 'Stuhl', 'Kreis', 'gleiten'], satz: 'Till gleitet über das Eis.' }
      },
      {
        marke: '🐝',
        brief: {
          von: 'jost',
          text: 'Meine Bienen sitzen jetzt dicht beisammen im Stock. In der Mitte sitzt die Königin. Die Bienen zittern und wärmen sich so gegenseitig. Manchmal lege ich mein Ohr an den Kasten. Dann höre ich ein leises Summen. Es klingt, als würde der Sommer schlafen.',
          frage: 'Was hörst du, wenn es ganz still ist?',
          wahl: ['Ich höre die Uhr ticken.', 'Ich höre den Wind am Fenster.', 'Ich höre mein Herz klopfen.'],
          start: 'In der Stille höre ich',
          woerter: ['die Uhr', 'den Wind', 'mein Herz', 'die Vögel', 'den Regen', 'leise']
        },
        kapitel: {
          titel: 'Ein Stuhl für alle',
          text: 'Ole fasst die Lehne und schiebt. Der Stuhl rutscht los, und Ole rutscht hinterher. {name} fährt wieder auf dem Sitz mit. Till gleitet nebenher und passt auf. Am Abend leuchtet das Eis golden. Opa Jakob klopft auf die alte Lehne. „Mit diesem Stuhl habe ich es selbst gelernt“, sagt er. „Mein Vater hat ihn mir gebracht.“ Till staunt. „Nun bleibt er hier am Weiher“, sagt Opa Jakob. „Wer ihn braucht, darf ihn nehmen. Und ich schaue jeden Tag nach dem Eis.“ Ole dreht seinen ersten Kreis. Und der alte Stuhl knarrt, als würde er sich freuen.',
          frage: { q: 'Wo bleibt der Stuhl nun stehen?', opts: ['im Schuppen', 'am Weiher', 'in der Werkstatt'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Der erste Kreis', rollen: ['Ole', 'Till'],
          zeilen: [[0, 'Till, ich traue mich nicht auf das Eis.'], [1, 'Das kenne ich. Mir ging es genauso.'],
            [0, 'Aber du gleitest doch so gut!'], [1, 'Erst seit gestern. Vorher saß ich nur im Schnee.'],
            [0, 'Und was hat dir geholfen?'], [1, 'Dieser Stuhl. Halte dich an der Lehne fest.'],
            [0, 'Oh, er rutscht! Und ich rutsche mit!'], [1, 'Siehst du? Das war dein erster Kreis.']] }
      }
    ]
  };

  /* ---- Woche 8: Spuren im Schnee und das Futterhaus ---- */
  P.wochen.wk_wi08 = {
    serie: 'Wer war am Futterhaus?',
    tage: [
      {
        marke: '🐔',
        brief: {
          von: 'hanne',
          text: 'Heute durften die Hühner kurz in den Schnee. Erst standen sie an der Tür und staunten. Dann stakste die mutige Tilda hinaus. Ihre Füße malten kleine Sterne in das Weiß. Bald war der ganze Hof voller Sternchen. Danach wollten alle schnell zurück ins warme Stroh.',
          frage: 'Welche Spuren hast du schon im Schnee gesehen?',
          wahl: ['Ich habe Spuren von Vögeln gesehen.', 'Ich habe Spuren von einer Katze gesehen.', 'Ich sehe gern meine eigenen Spuren.'],
          start: 'Im Schnee waren Spuren von',
          woerter: ['Vögeln', 'einer Katze', 'einem Hund', 'einem Hasen', 'Stiefeln', 'mir']
        },
        kapitel: {
          titel: 'Das leere Futterhaus',
          text: 'Opa Jakob hat mit Till ein Futterhaus gebaut. Es steht im Garten auf einem Pfahl. Gleich daneben wächst der alte Nussbaum. Jeden Abend füllt Till das Häuschen mit Körnern und Nüssen. Am Tag kommen Meisen, eine Amsel und ein Rotkehlchen. Till schaut ihnen vom Fenster aus zu. Doch heute Morgen stimmt etwas nicht. Die Körner liegen noch da. Aber die Nüsse sind fort, alle miteinander. Dabei ist es noch früh, und kein Vogel ist zu sehen. {name} schaut Till fragend an. Wer holt sich heimlich die Nüsse?',
          frage: { q: 'Wo steht das Futterhaus?', opts: ['am Backhaus', 'auf dem Dach', 'im Garten'], ok: 2 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'WER WAR IM GARTEN' }
      },
      {
        marke: '🐾',
        brief: {
          von: 'emil',
          text: 'Am Morgen bin ich immer der Erste im Schnee. Hinter mir bleibt eine lange Spur von Haus zu Haus. Heute lief eine zweite Spur neben meiner her. Sie kam von vier kleinen Pfoten. Am Brunnen wartete Hannes Hofhund auf mich. Er hat mich bis zur Mühle begleitet.',
          frage: 'Wer begleitet dich oft auf deinen Wegen?',
          wahl: ['Meine Mama geht oft mit mir.', 'Ich gehe gern mit meinem Hund.', 'Am liebsten gehe ich mit Freunden.'],
          start: 'Mit mir geht oft',
          woerter: ['meine Mama', 'mein Papa', 'meine Oma', 'mein Opa', 'mein Hund', 'spazieren']
        },
        kapitel: {
          titel: 'Die Spur im Schnee',
          text: 'In der Nacht hat es geschneit. Am Morgen sind die Nüsse wieder fort. Till zieht seine Stiefel an und läuft hinaus. Unter dem Futterhaus ist der Schnee nicht mehr glatt. Da sind kleine Abdrücke, immer vier dicht beisammen. Dann kommt eine Lücke, dann wieder vier. „Hier ist jemand gehüpft“, sagt Till. {name} schnuppert an der Spur und folgt ihr. Sie führt quer durch den Garten bis zum Nussbaum. Am Stamm hört sie einfach auf. Till schaut hinauf in die kahlen Äste. Dort oben ist niemand. Kann denn eine Spur in den Himmel gehen?',
          frage: { q: 'Wo hört die Spur auf?', opts: ['am Nussbaum', 'am Brunnen', 'an der Haustür'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Spur', 'Schnee', 'Nuss', 'Stamm'], satz: 'Die Spur endet am Baum.' }
      },
      {
        marke: '🐦',
        brief: {
          von: 'grete',
          text: 'Vor meinem Fenster hängt ein halber Apfel an einer Schnur. Jeden Morgen kommt eine Amsel und pickt daran. Sie hat schwarze Federn und einen gelben Schnabel. Wenn ich stricke, schaut sie mir zu. Ich glaube, sie zählt meine Maschen. Gestern habe ich mich dabei verzählt.',
          frage: 'Welchen Vogel erkennst du sofort?',
          wahl: ['Ich erkenne die Amsel sofort.', 'Ich erkenne den Spatz.', 'Ich erkenne die Meise am gelben Bauch.'],
          start: 'Ich erkenne',
          woerter: ['die Amsel', 'den Spatz', 'die Meise', 'die Taube', 'den Specht', 'sofort']
        },
        kapitel: {
          titel: 'Opa Jakob liest im Schnee',
          text: 'Till holt Opa Jakob in den Garten. Opa Jakob geht langsam am Zaun entlang. „Der Schnee ist wie ein Buch“, sagt er. „Jedes Tier schreibt etwas hinein.“ Er zeigt auf drei dünne Striche. „Hier ist ein Vogel gelaufen.“ Dann zeigt er auf eine Reihe von Tapsen, gerade wie eine Schnur. „Und hier kam in der Nacht der Fuchs vorbei.“ Zuletzt kniet er sich neben die Spur am Futterhaus. „Dieser Gast hüpft“, sagt er. „Und am Baum klettert er hinauf.“ Till denkt nach. Wer hüpft und kann auch klettern?',
          frage: { q: 'Wie ist der Schnee für Opa Jakob?', opts: ['wie ein Tuch', 'wie ein Buch', 'wie ein Spiegel'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Spuren lesen', rollen: ['Till', 'Opa Jakob'],
          zeilen: [[0, 'Opa Jakob, wer ist hier gelaufen?'], [1, 'Schau genau hin. Was siehst du?'],
            [0, 'Zwei lange Abdrücke vorn und zwei kleine dahinter.'], [1, 'Da ist ein Hase gehoppelt.'],
            [0, 'Und diese runden Tupfen mit vier Zehen?'], [1, 'Das war die Katze vom Nachbarn.'],
            [0, 'Der Schnee verrät ja alles!'], [1, 'Ja. Man muss ihn nur lesen können.']] }
      },
      {
        marke: '🐿️',
        brief: {
          von: 'jost',
          text: 'Heute habe ich Futterglocken für die Meisen gemacht. Ich rühre Körner in weiches Fett. Das fülle ich in kleine Tontöpfe von Rosa. Wenn alles fest ist, hänge ich die Töpfe in den Apfelbaum. Die Meisen hängen sich kopfüber daran. Sie turnen wie kleine Künstler.',
          frage: 'Welches Tier hast du schon einmal gefüttert?',
          wahl: ['Ich habe Vögel gefüttert.', 'Ich füttere gern unsere Katze.', 'Ich habe einmal ein Pferd gefüttert.'],
          start: 'Gefüttert habe ich',
          woerter: ['Vögel', 'eine Katze', 'einen Hund', 'ein Pferd', 'Hühner', 'Hasen']
        },
        kapitel: {
          titel: 'Früh am Fenster',
          text: 'Till will den heimlichen Gast sehen. Er steht auf, als es gerade hell wird. In eine Decke gewickelt sitzt er mit {name} am Fenster. Der Garten ist grau und still. Lange rührt sich nichts. Dann wackelt oben im Nussbaum ein Ast. Etwas Rotbraunes läuft den Stamm hinab, mit dem Kopf voran. Es hat Pinsel an den Ohren und einen buschigen Schwanz. Mit drei Sprüngen ist es am Futterhaus. „Ein Eichhörnchen!“, flüstert Till. Es nimmt eine Nuss in beide Pfoten. Aber es frisst sie nicht. Es hüpft mit der Nuss davon.',
          frage: { q: 'Welches Tier kommt zum Futterhaus?', opts: ['ein Eichhörnchen', 'ein Marder', 'ein Dachs'], ok: 0 }
        },
        spiel: { typ: 'schild', wer: 'jost', anlass: 'Imker Jost hängt Futter in den Apfelbaum. Er braucht zwei Schilder.', texte: ['Futter für Meisen', 'Bitte leise sein'] }
      },
      {
        marke: '🐭',
        brief: {
          von: 'gesa',
          text: 'Heute früh lag Mehl auf dem Boden vom Backhaus. Mitten im Mehl waren winzige Spuren. Sie führten vom Sack bis hinter den Ofen. Da wohnt wohl eine kleine Maus. Ich habe ihr ein paar Krümel hingelegt. Aber den Mehlsack binde ich jetzt fest zu.',
          frage: 'Welches kleine Tier findest du niedlich?',
          wahl: ['Ich finde Mäuse niedlich.', 'Ich mag kleine Küken am liebsten.', 'Ich finde junge Katzen niedlich.'],
          start: 'Niedlich finde ich',
          woerter: ['Mäuse', 'Küken', 'junge Katzen', 'Hasen', 'Lämmer', 'Igel']
        },
        kapitel: {
          titel: 'Kein Dieb',
          text: 'Das Eichhörnchen hüpft zum Zaun. Dort scharrt es ein Loch in den Schnee. Es legt die Nuss hinein und deckt sie zu. Dann holt es die nächste. „Es nimmt den Vögeln alles weg!“, sagt Till. Später erzählt er es Opa Jakob. „Es ist kein Dieb“, sagt Opa Jakob. „Es sammelt. Ein Eichhörnchen schläft nicht den ganzen Winter. Es hat jeden Tag Hunger. Im Herbst hat es viele Nüsse versteckt. Aber nun liegt tiefer Schnee darauf.“ Till schaut zum Nussbaum. „Dann braucht es einen eigenen Tisch“, sagt er.',
          frage: { q: 'Wohin hüpft das Eichhörnchen mit der Nuss?', opts: ['zur Bank', 'zum Zaun', 'zum Brunnen'], ok: 1 }
        },
        spiel: { typ: 'zunge', verse: ['Hasen hoppeln hurtig hinter hohen Hecken her.', 'Meisen speisen meist leise, leise speisen meist Meisen.'] }
      },
      {
        marke: '🔨',
        brief: {
          von: 'rosa',
          text: 'Neulich lief die Katze über meine frischen Tonplatten. Nun sind vier Pfoten darin, tief und deutlich. Erst wollte ich schimpfen. Dann fand ich die Platte besonders schön. Ich habe sie gebrannt und an die Wand gehängt. Im Ton bleibt eine Spur für immer.',
          frage: 'Wo hast du schon einmal deine Hand abgedrückt?',
          wahl: ['Ich habe sie in Sand gedrückt.', 'Ich habe sie in Schnee gedrückt.', 'Ich habe mit Farbe gedruckt.'],
          start: 'Ich habe meine Hand',
          woerter: ['in Sand', 'in Schnee', 'in Ton', 'in Farbe', 'gedrückt', 'getaucht']
        },
        kapitel: {
          titel: 'Ein Tisch am Nussbaum',
          text: 'In Opa Jakobs Werkstatt riecht es nach Holz. Till sägt ein Brett zurecht, und Opa Jakob hält es fest. Rundherum nageln sie eine schmale Leiste. So rollt später keine Nuss hinunter. Dann tragen sie das Brett in den Garten. Opa Jakob bindet es fest an einen dicken Ast. Till legt Haselnüsse und Walnüsse darauf. Nun heißt es warten. Der Mittag vergeht, und der Nachmittag auch. Die Meisen picken am Futterhaus. Doch das Brett am Baum bleibt voll. Kein Eichhörnchen kommt. Ob es den neuen Tisch überhaupt findet?',
          frage: { q: 'Was legt Till auf das Brett?', opts: ['Brotkrumen', 'Apfelstücke', 'Nüsse'], ok: 2 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐿️', t: 'das Eichhörnchen' }, { e: '🐇', t: 'der Hase' }, { e: '🐦', t: 'die Meise' }, { e: '🦌', t: 'das Reh' }, { e: '🐭', t: 'die Maus' }, { e: '🦡', t: 'der Dachs' }],
          wo: [{ e: '🌳', t: 'auf dem Baum' }, { e: '🕳️', t: 'in der Höhle' }, { e: '🏡', t: 'im Garten' }, { e: '❄️', t: 'im Schnee' }, { e: '🧺', t: 'im Korb' }, { e: '🌿', t: 'hinter dem Busch' }],
          ding: [{ e: '🌰', t: 'eine Nuss' }, { e: '🍎', t: 'einen Apfel' }, { e: '🎩', t: 'einen Hut' }, { e: '🥄', t: 'einen Löffel' }, { e: '👢', t: 'einen Stiefel' }, { e: '🏮', t: 'eine Laterne' }] }
      },
      {
        marke: '🌰',
        brief: {
          von: 'anselm',
          text: 'Unter dem Mühlentor liegen immer ein paar Körner. Das wissen die Spatzen genau. Jeden Morgen sitzen sie in einer Reihe auf dem Balken. Wenn ich den Besen hole, schimpfen sie laut. Dann fege ich ihnen einen kleinen Haufen in die Ecke. Das ist ihr Frühstück.',
          frage: 'Was isst du gern zum Frühstück?',
          wahl: ['Ich esse gern Brot mit Honig.', 'Am liebsten mag ich Müsli.', 'Ich esse gern ein weiches Ei.'],
          start: 'Zum Frühstück esse ich',
          woerter: ['Brot', 'Honig', 'Müsli', 'ein Ei', 'einen Apfel', 'gern']
        },
        kapitel: {
          titel: 'Für alle gedeckt',
          text: 'Am nächsten Morgen schaut Till gleich aus dem Fenster. Am Futterhaus picken die Meisen und das Rotkehlchen. Und auf dem Brett am Nussbaum sitzt das Eichhörnchen. Es dreht eine Nuss in den Pfoten und knackt sie. Die Schalen fallen in den Schnee. {name} freut sich mit Till. Auch Opa Jakob kommt und schaut zu. „Manche Nuss vergisst es in der Erde“, sagt er. „Daraus wachsen später neue Bäume.“ „Dann pflanzt es ja einen Wald!“, ruft Till. Im Schnee sind nun zwei Spuren zu lesen. Kleine Sterne führen zum Futterhaus. Kleine Sprünge führen zum Nussbaum. Der Tisch ist für alle gedeckt.',
          frage: { q: 'Was wächst aus vergessenen Nüssen?', opts: ['neue Bäume', 'bunte Blumen', 'kleine Pilze'], ok: 0 }
        },
        spiel: { typ: 'satzbau', wer: ['Das Eichhörnchen', 'Der Fuchs', 'Die Meise', 'Der Hase'],
          tut: ['hüpft', 'sucht eine Nuss', 'macht kleine Spuren', 'wartet auf den Morgen'],
          wo: ['im Schnee', 'unter dem Nussbaum', 'hinter dem Zaun', 'am Futterhaus'] }
      }
    ]
  };

  /* ---- Woche 9: Spinnstube ---- */
  P.wochen.wk_wi09 = {
    serie: 'Das Lamm in der Spinnstube',
    tage: [
      {
        marke: '🧶',
        brief: {
          von: 'grete',
          text: 'In diesen Wochen ist bei mir Spinnstube. Abends kommen die Nachbarn mit ihrer Wolle. Mein Spinnrad dreht sich und summt leise. Aus einer Wolke Wolle wird ein langer Faden. Beim Spinnen erzählen wir uns Geschichten. So vergeht der Winterabend wie im Flug.',
          frage: 'Was machst du gern an einem Winterabend?',
          wahl: ['Ich höre gern eine Geschichte.', 'Ich spiele gern am Tisch.', 'Ich kuschle mich in meine Decke.'],
          start: 'Am Winterabend mag ich',
          woerter: ['Geschichten', 'Spiele', 'Bücher', 'Lieder', 'meine Decke', 'warmen Tee']
        },
        kapitel: {
          titel: 'Es klopft',
          text: 'Draußen pfeift der Wind. In Oma Gretes Stube ist es warm. Das Spinnrad summt, und Weberin Ida zupft weiße Wolle. Till wickelt einen Faden zum Knäuel. {name} ruht nah am Ofen und lauscht. „Nun kommt ein Märchen“, sagt Oma Grete. „Es war einmal“, beginnt sie. Da klopft es an die Tür. Alle schauen auf. Draußen steht Bäuerin Hanne, ganz weiß vom Schnee. Sie trägt etwas im Arm, in ihr Tuch gewickelt. Es ist klein, und es zittert. „Darf es an euren Ofen?“, fragt sie leise. Aus dem Tuch schaut eine rosa Nase.',
          frage: { q: 'Wer klopft an die Tür?', opts: ['Postbote Emil', 'Bäuerin Hanne', 'Schmied Konrad'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🧚', t: 'die Fee' }, { e: '🐺', t: 'der Wolf' }, { e: '🐸', t: 'der Frosch' }, { e: '🐻', t: 'der Bär' }, { e: '🐉', t: 'der Drache' }, { e: '👵', t: 'die Großmutter' }],
          wo: [{ e: '🏰', t: 'im Turm' }, { e: '🌲', t: 'im tiefen Wald' }, { e: '⛲', t: 'am Brunnen' }, { e: '⛰️', t: 'hinter den Bergen' }, { e: '🌉', t: 'unter der Brücke' }, { e: '🌹', t: 'im Rosengarten' }],
          ding: [{ e: '🧶', t: 'ein Wollknäuel' }, { e: '💍', t: 'einen Ring' }, { e: '🔮', t: 'eine Zauberkugel' }, { e: '🥿', t: 'einen Schuh' }, { e: '🧵', t: 'einen Faden' }, { e: '🏺', t: 'einen Krug' }] }
      },
      {
        marke: '🐑',
        brief: {
          von: 'ida',
          text: 'Meine Wolle hängt in vielen Farben über der Stange. Das Gelb kommt von Zwiebelschalen. Das Braun kommt von den Schalen der Walnuss. Für das Rot koche ich eine Wurzel, die Krapp heißt. Blau ist am schwersten zu färben. Jede Farbe riecht ein wenig anders.',
          frage: 'Welche Farbe hat dein liebster Pullover?',
          wahl: ['Mein liebster Pullover ist rot.', 'Mein liebster Pullover ist blau.', 'Er ist bunt gestreift.'],
          start: 'Mein liebster Pullover ist',
          woerter: ['rot', 'blau', 'grün', 'gelb', 'bunt', 'gestreift']
        },
        kapitel: {
          titel: 'Das erste Lamm',
          text: 'Hanne schlägt das Tuch zurück. Darin liegt ein Lamm, weiß und winzig klein. „Es ist das erste Lamm in diesem Jahr“, sagt sie. „Seine Mutter hat zwei bekommen. Dieses hier ist das kleinste. Im Stall wird es nicht warm.“ Oma Grete holt den Wollkorb und stellt ihn an den Ofen. Behutsam legen sie das Lamm hinein. Hanne gibt Till eine Flasche mit warmer Milch. Das Lamm dreht den Kopf weg. Till wartet und hält die Flasche ganz ruhig. Da schnappt das Lamm zu und trinkt. Sein Schwänzchen wackelt.',
          frage: { q: 'Wohin legen sie das Lamm?', opts: ['in den Wollkorb', 'auf die Bank', 'in das Bett'], ok: 0 }
        },
        spiel: { typ: 'geheim', von: 'hanne', botschaft: 'BRING WARME MILCH' }
      },
      {
        marke: '🧤',
        brief: {
          von: 'emil',
          text: 'Seit gestern fehlt mir ein Handschuh. Er ist grau und hat ein Loch am Daumen. Ich habe ihn wohl unterwegs verloren. Nun wärme ich eine Hand in der Tasche. Mit der anderen trage ich die Briefe. Wer ihn findet, darf ihn an meinen Zaun hängen.',
          frage: 'Was hast du schon einmal verloren und wiedergefunden?',
          wahl: ['Ich habe meine Mütze wiedergefunden.', 'Ich habe einen Handschuh wiedergefunden.', 'Mein Kuscheltier war einmal weg.'],
          start: 'Verloren habe ich einmal',
          woerter: ['meine Mütze', 'einen Handschuh', 'meinen Schal', 'mein Kuscheltier', 'einen Ball', 'einen Schuh']
        },
        kapitel: {
          titel: 'Flocke',
          text: 'Am Morgen läuft Till gleich wieder zu Oma Grete. Das Lamm hat in der Nacht dreimal getrunken. „Es braucht einen Namen“, sagt Till. Er schaut auf das weiße Fell. „Ich nenne es Flocke.“ Flocke steht schon auf wackligen Beinen. Doch sobald sie vom Ofen weggeht, zittert sie. Ihr Fell ist noch dünn. „So kann sie nicht zurück in den Stall“, sagt Hanne. Oma Grete schaut auf ihr Spinnrad. Dann schaut sie auf die Wolle im Korb. „Flocke braucht ein Jäckchen“, sagt sie. „Und wir haben alles dafür hier.“',
          frage: { q: 'Welchen Namen gibt Till dem Lamm?', opts: ['Wolke', 'Sternchen', 'Flocke'], ok: 2 }
        },
        spiel: { typ: 'diktat', woerter: ['Wolle', 'Lamm', 'Ofen', 'Faden'], satz: 'Das Lamm liegt am Ofen.' }
      },
      {
        marke: '🧵',
        brief: {
          von: 'jakob',
          text: 'Gretes Spinnrad hat geklappert. Ich habe es mir genau angesehen. Eine Speiche war locker. Ich habe sie neu eingeleimt und das Rad geölt. Jetzt läuft es wieder ganz rund. Ein gutes Rad hält hundert Winter, sagte mein Vater immer.',
          frage: 'Wer repariert bei dir, was kaputt ist?',
          wahl: ['Mein Papa repariert fast alles.', 'Meine Mama klebt es wieder.', 'Mein Opa kann das gut.'],
          start: 'Bei uns repariert',
          woerter: ['Papa', 'Mama', 'Opa', 'Oma', 'alles', 'Fahrräder']
        },
        kapitel: {
          titel: 'Ein roter Faden',
          text: 'Nun haben alle in der Spinnstube zu tun. Weberin Ida bringt rote Wolle mit. Sie hat sie mit einer Wurzel gefärbt. Oma Grete tritt das Spinnrad und spinnt daraus einen festen Faden. Till wickelt den roten Faden zu einem dicken Knäuel. Am Abend geht das Strickzeug von Hand zu Hand. Jeder strickt ein paar Reihen. Sogar Opa Jakob versucht es. Seine Maschen sind krumm, aber fest. Dabei summt Oma Grete ein altes Lied. Flocke schläft im Korb und zuckt mit den Ohren. Reihe um Reihe wächst das Jäckchen.',
          frage: { q: 'Was bringt Weberin Ida mit?', opts: ['blaue Wolle', 'rote Wolle', 'gelbe Wolle'], ok: 1 }
        },
        spiel: { typ: 'theater', titel: 'Am Spinnrad', rollen: ['Oma Grete', 'Till'],
          zeilen: [[0, 'Till, hältst du mir die Wolle?'], [1, 'Gern. Wie wird daraus ein Faden?'],
            [0, 'Ich trete das Rad, und meine Finger ziehen.'], [1, 'Der Faden wird ja immer länger!'],
            [0, 'Ja, so lang wie ein Winterabend.'], [1, 'Darf ich ihn zu einem Knäuel wickeln?'],
            [0, 'Nur zu. Aber nicht zu fest.'], [1, 'Schau, mein Knäuel ist rund wie ein Apfel.']] }
      },
      {
        marke: '🧺',
        brief: {
          von: 'gesa',
          text: 'Für die Spinnstube backe ich heute Apfelkuchen. Wer den ganzen Abend spinnt, bekommt Hunger. Die Äpfel liegen seit dem Herbst im Keller. Sie sind schrumpelig, aber süß wie Honig. Der Duft zieht durch das ganze Dorf. Emil hat schon zweimal am Backhaus angehalten.',
          frage: 'Welchen Kuchen magst du am liebsten?',
          wahl: ['Ich mag Apfelkuchen am liebsten.', 'Am liebsten esse ich Schokoladenkuchen.', 'Ich mag Kuchen mit Streuseln.'],
          start: 'Am liebsten mag ich',
          woerter: ['Apfelkuchen', 'Nusskuchen', 'Streusel', 'Schokolade', 'Kirschen', 'Sahne']
        },
        kapitel: {
          titel: 'Wo ist Flocke?',
          text: 'Am nächsten Morgen ist das Jäckchen fast fertig. Es fehlen nur noch die Knöpfe. Till kommt in die Stube und bleibt stehen. Der Korb am Ofen ist leer. „Flocke?“, ruft er. Er schaut unter die Bank und hinter den Holzstapel. Oma Grete sucht in der Küche. Nirgends ist ein Lamm. Tills Herz klopft schnell. Da bleibt {name} vor dem großen Korb in der Ecke stehen. Der Korb ist bis oben voll mit weißer Wolle. {name} geht nicht mehr weg davon. Till kommt näher. Mitten in der Wolle bewegt sich ein Ohr.',
          frage: { q: 'Was fehlt noch am Jäckchen?', opts: ['die Knöpfe', 'die Ärmel', 'die Kapuze'], ok: 0 }
        },
        spiel: { typ: 'satzbau', wer: ['Die Großmutter', 'Das Lamm', 'Der Kater', 'Die Weberin'],
          tut: ['strickt eine Socke', 'schläft', 'spinnt einen Faden', 'erzählt ein Märchen'],
          wo: ['am Ofen', 'auf der Bank', 'im Wollkorb', 'unter dem Tisch'] }
      },
      {
        marke: '🔘',
        brief: {
          von: 'grete',
          text: 'Emil fehlt ein Handschuh, das habe ich gleich gesehen. Nun stricke ich ihm heimlich ein neues Paar. Es wird grau mit einem roten Rand. Am Daumen nehme ich die Wolle doppelt. Emil weiß noch nichts davon. Verrate es ihm bitte nicht!',
          frage: 'Wem möchtest du gern eine Freude machen?',
          wahl: ['Ich möchte meiner Mama eine Freude machen.', 'Ich mache gern meinem Opa eine Freude.', 'Ich möchte meinen Freunden etwas schenken.'],
          start: 'Eine Freude mache ich',
          woerter: ['meiner Mama', 'meinem Papa', 'meiner Oma', 'meinem Opa', 'meinen Freunden', 'gern']
        },
        kapitel: {
          titel: 'Weiß in Weiß',
          text: 'Flocke liegt mitten in der weißen Wolle und schläft. Weiß in Weiß, man sieht sie kaum. „Sie hat sich selbst ein Bett gesucht“, flüstert Oma Grete. „Die Wolle riecht nach ihrer Herde.“ Till atmet auf. Dann näht Oma Grete zwei Knöpfe an das Jäckchen. Opa Jakob hat sie aus Holz geschnitzt. Till zieht Flocke das rote Jäckchen an. Es passt genau. Flocke schüttelt sich und steht auf. Sie macht einen Schritt vom Ofen weg, dann noch einen. Sie zittert nicht mehr. Dann hüpft sie quer durch die ganze Stube.',
          frage: { q: 'Woraus sind die Knöpfe?', opts: ['aus Horn', 'aus Holz', 'aus Glas'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'grete', anlass: 'Oma Grete lädt zur Spinnstube ein. Sie braucht zwei Schilder für die Tür.', texte: ['Heute Spinnstube', 'Wolle mitbringen'] }
      },
      {
        marke: '📖',
        brief: {
          von: 'anselm',
          text: 'Meine Katze liebt Wolle mehr als Mäuse. Gestern hat sie Gesas Knäuel durch die ganze Stube gerollt. Der Faden lief um den Tisch, um den Stuhl und um mein Bein. Wir haben lange gewickelt, bis alles wieder ordentlich war. Die Katze saß daneben und schaute ganz unschuldig.',
          frage: 'Worüber hast du zuletzt gelacht?',
          wahl: ['Ich habe über einen Witz gelacht.', 'Ich habe über unsere Katze gelacht.', 'Ich habe mit meinen Freunden gelacht.'],
          start: 'Gelacht habe ich über',
          woerter: ['einen Witz', 'die Katze', 'den Hund', 'ein Spiel', 'ein Buch', 'mich']
        },
        kapitel: {
          titel: 'Es war einmal',
          text: 'Nach ein paar Tagen ist Flocke kräftig genug. Till trägt sie in ihrem roten Jäckchen durch den Schnee zum Stall. Hanne öffnet die Tür. Drinnen liegen die Schafe dicht beisammen im Stroh. Das andere Lamm kommt und schnuppert an dem Jäckchen. Dann kuschelt sich Flocke zwischen die warmen Schafe. „Du darfst ihr jeden Tag die Flasche geben“, sagt Hanne. Till strahlt. Am Abend summt in der Spinnstube wieder das Rad. Der Korb am Ofen ist leer, aber keiner ist traurig. Oma Grete lächelt. „Es war einmal ein kleines Lamm“, beginnt sie.',
          frage: { q: 'Wohin trägt Till das Lamm?', opts: ['zur Mühle', 'zur Schmiede', 'zum Stall'], ok: 2 }
        },
        spiel: { typ: 'zunge', verse: ['Weiße Wolle wärmt im Winter wunderbar.', 'Schnell spinnt die Spinnerin am schnurrenden Spinnrad.'] }
      }
    ]
  };
})(window.L = window.L || {});
