/* Lieschen – Tagespost: Winter, Woche 5 (Raunächte und Neujahr). Musterwoche. Format: docs/TAGESPOST.md */
(function (L) {
  'use strict';
  var P = L.post = L.post || {};
  P.wochen = P.wochen || {};

  P.wochen.wk_wi05 = {
    serie: 'Die Glocke im Schnee',
    tage: [
      {
        marke: '❄️',
        brief: {
          von: 'grete',
          text: 'Draußen ist es still geworden. Man nennt diese Tage die Raunächte. Ich sitze am Ofen und stricke rote Socken. Die Katze schläft auf meinem Wollknäuel und schnurrt. Wenn es Abend wird, erzähle ich ein Märchen. Dann hört sogar der Wind vor dem Fenster zu.',
          frage: 'Welches Märchen magst du am liebsten?',
          wahl: ['Ich mag das Märchen vom Sterntaler.', 'Am liebsten höre ich Frau Holle.', 'Ich mag alle Märchen gern.'],
          start: 'Mein liebstes Märchen ist',
          woerter: ['Märchen', 'Frau Holle', 'Sterntaler', 'König', 'Wald', 'schön']
        },
        kapitel: {
          titel: 'Ein Klang im Wind',
          text: 'Seit dem Morgen fällt Schnee. Till stapft mit {name} über die weiße Wiese. Alles ist still, nur der Schnee knirscht unter den Stiefeln. Da bleibt {name} stehen und hebt den Kopf. Von weit her kommt ein feiner Klang. Kling, macht es, ganz leise. Dann ist es wieder still. „Hast du das gehört?“, flüstert Till. Sie lauschen lange. Der Wind trägt den Klang noch einmal herüber. Er kommt vom alten Schuppen am Waldrand. „Morgen sehen wir nach“, sagt Till.',
          frage: { q: 'Woher kommt der Klang?', opts: ['vom alten Schuppen', 'aus dem Backhaus', 'vom Kirchturm'], ok: 0 }
        },
        spiel: { typ: 'diktat', woerter: ['Schnee', 'Wiese', 'Klang', 'leise'], satz: 'Der Schnee knirscht leise.' }
      },
      {
        marke: '🛷',
        brief: {
          von: 'jakob',
          text: 'Ich sitze in meiner Werkstatt und schnitze. Aus einem Stück Lindenholz wird ein kleiner Vogel. Die Späne fallen wie Locken auf den Boden. Schnitzen braucht Geduld und ruhige Hände. Wenn der Vogel fertig ist, stelle ich ihn ans Fenster. Dort kann er in den Schnee hinausschauen.',
          frage: 'Was baust oder bastelst du gern?',
          wahl: ['Ich bastle gern Sterne aus Papier.', 'Ich baue gern Häuser aus Holz.', 'Ich male am liebsten Bilder.'],
          start: 'Ich bastle gern',
          woerter: ['Papier', 'Holz', 'Schere', 'Kleber', 'Stern', 'bunt']
        },
        kapitel: {
          titel: 'Der alte Schuppen',
          text: 'Am nächsten Tag gehen Till und {name} zum Waldrand. Der Schuppen ist alt und schief. Vor der Tür liegt hoher Schnee. Till schaufelt mit beiden Händen, bis die Tür aufgeht. Drinnen ist es dämmrig, und es riecht nach Heu. An der Wand lehnt ein großer Schlitten aus Holz. Er ist voller Staub und Spinnweben. {name} schnuppert an den Kufen. Da klingt es wieder, ganz nah: kling! Till schaut nach oben. Am Dachbalken hängt etwas Rundes an einem Lederband. Es schaukelt im Wind, der durch die Ritzen pfeift.',
          frage: { q: 'Was lehnt an der Wand?', opts: ['ein Wagenrad', 'ein großer Schlitten', 'eine Leiter'], ok: 1 }
        },
        spiel: { typ: 'geheim', von: 'till', botschaft: 'KOMM ZUM SCHUPPEN' }
      },
      {
        marke: '🔔',
        brief: {
          von: 'emil',
          text: 'Heute ist der letzte Tag im Jahr. Meine Posttasche war so schwer wie nie. Alle schicken sich gute Wünsche. Ich bin durch den tiefen Schnee von Haus zu Haus gestapft. Überall duftet es nach Gebäck. Heute Abend läuten die Glocken das alte Jahr hinaus.',
          frage: 'Was war für dich das Schönste in diesem Jahr?',
          wahl: ['Am schönsten war der Sommer am See.', 'Am schönsten war mein Geburtstag.', 'Am schönsten war der erste Schnee.'],
          start: 'Am schönsten war',
          woerter: ['Sommer', 'Geburtstag', 'Ferien', 'Schnee', 'Freunde', 'Garten']
        },
        kapitel: {
          titel: 'Die Schlittenglocke',
          text: 'Till steigt auf eine Kiste und holt das runde Ding herunter. Es ist eine Glocke aus Messing, so groß wie ein Apfel. Sie ist dunkel angelaufen, aber ihr Klang ist hell. Am Lederband sitzen noch zwei kleine Schellen. „Die gehört an einen Schlitten“, sagt Till. Er wischt den Staub vom Holz. Auf dem Schlitten steht ein Name, mit dem Messer eingeritzt: Jakob. „Das ist Opa Jakobs Schlitten!“, ruft Till. {name} hüpft vor Freude. Aber warum steht er hier, ganz allein und vergessen?',
          frage: { q: 'Welcher Name steht auf dem Schlitten?', opts: ['Anselm', 'Emil', 'Jakob'], ok: 2 }
        },
        spiel: { typ: 'zunge', verse: ['Schlittenschellen schellen schnell im Schnee.', 'Es klapperten die Klapperschlangen, bis ihre Klappern schlapper klangen.'] }
      },
      {
        marke: '⭐',
        brief: {
          von: 'gesa',
          text: 'Ein gutes neues Jahr! Ich habe heute früh Neujahrsbrezeln gebacken. Der Teig war weich und warm. Ich habe ihn zu langen Zöpfen geflochten. Eine Brezel liegt für dich am Fenster vom Backhaus. Sie duftet nach Butter. Wer eine Neujahrsbrezel isst, hat Glück, sagt man.',
          frage: 'Was wünschst du dir für das neue Jahr?',
          wahl: ['Ich wünsche mir viele schöne Tage.', 'Ich wünsche mir ein Haustier.', 'Ich wünsche mir, dass alle gesund bleiben.'],
          start: 'Ich wünsche mir',
          woerter: ['Glück', 'Freunde', 'gesund', 'Sonne', 'Tier', 'Ferien']
        },
        kapitel: {
          titel: 'Opa Jakob erzählt',
          text: 'Till zieht den Schlitten durch den Schnee bis zu Opa Jakobs Haus. Die Glocke steckt in seiner Jackentasche. Opa Jakob steht am Fenster und macht große Augen. „Mein Schlitten!“, sagt er leise. „Den habe ich gebaut, als ich jung war.“ Er streicht über das Holz. „Immer in den ersten Tagen des Jahres bin ich damit durchs Dorf gefahren. Die Glocke hat allen Glück gewünscht. Dann wurde mein Pferd alt, und der Schlitten blieb im Schuppen.“ Till legt ihm die Glocke in die Hand. Opa Jakob schweigt lange.',
          frage: { q: 'Wer hat den Schlitten gebaut?', opts: ['Schmied Konrad', 'Opa Jakob', 'Till'], ok: 1 }
        },
        spiel: { typ: 'satzbau', wer: ['Der Schneemann', 'Die Katze', 'Das Pferd', 'Opa Jakob'],
          tut: ['schläft', 'singt ein Lied', 'sucht eine Glocke', 'wartet auf den Frühling'],
          wo: ['im Schuppen', 'auf dem Schlitten', 'hinter dem Ofen', 'unter den Sternen'] }
      },
      {
        marke: '🐴',
        brief: {
          von: 'konrad',
          text: 'In der Schmiede ist es auch im Winter warm. Heute habe ich vier Hufeisen für das Pferd von Bäuerin Hanne geschmiedet. Das Eisen glüht erst rot und dann gelb. Mit dem Hammer gebe ich ihm seine Form. Das Pferd steht ganz ruhig dabei. Es schnaubt nur ein wenig.',
          frage: 'Welches Tier magst du besonders gern?',
          wahl: ['Ich mag Pferde besonders gern.', 'Mein liebstes Tier ist die Katze.', 'Ich mag Hühner am liebsten.'],
          start: 'Besonders gern mag ich',
          woerter: ['Pferd', 'Katze', 'Hund', 'Huhn', 'Hase', 'weich']
        },
        kapitel: {
          titel: 'Ein Pferd für den Schlitten',
          text: '„Der Schlitten soll wieder fahren“, sagt Till. Opa Jakob schüttelt den Kopf. „Ich habe kein Pferd mehr.“ Till denkt nach. Dann rennt er los, zum Hof von Bäuerin Hanne. Im Stall steht Bruno, das braune Pferd. Es ist groß und sanft. „Darf Bruno einen Schlitten ziehen?“, fragt Till außer Atem. Hanne lacht. „Das hat er lange nicht getan. Aber er hat neue Hufeisen, die halten gut im Schnee.“ Sie klopft Bruno den Hals. „Frag den Schmied, ob er die Kufen richten kann. Sie sind sicher rostig.“',
          frage: { q: 'Wie heißt das Pferd von Bäuerin Hanne?', opts: ['Max', 'Bruno', 'Felix'], ok: 1 }
        },
        spiel: { typ: 'schild', wer: 'konrad', anlass: 'Schmied Konrad braucht zwei Schilder für seine Schmiede.', texte: ['Schmiede offen', 'Vorsicht heiß'] }
      },
      {
        marke: '🕯️',
        brief: {
          von: 'agathe',
          text: 'In diesen stillen Tagen trinke ich am liebsten Tee. Ich mische Lindenblüten, Kamille und ein wenig Minze. Die Kräuter habe ich im Sommer gesammelt und getrocknet. Jetzt duftet die ganze Stube nach Wiese. So habe ich den Sommer auch im Winter bei mir.',
          frage: 'Was trinkst du gern, wenn es kalt ist?',
          wahl: ['Ich trinke gern warmen Tee.', 'Am liebsten trinke ich Kakao.', 'Ich mag warme Milch mit Honig.'],
          start: 'Wenn es kalt ist, trinke ich',
          woerter: ['Tee', 'Kakao', 'Milch', 'Honig', 'warm', 'süß']
        },
        kapitel: {
          titel: 'Alle helfen mit',
          text: 'Nun wird im Dorf gewerkelt. Schmied Konrad schleift die rostigen Kufen, bis sie blank sind. Weberin Ida bringt eine warme Decke für die Bank. Till und {name} putzen die Glocke mit einem weichen Tuch. Sie reiben und reiben, und langsam kommt das Gold hervor. Am Abend glänzt die Glocke wie ein kleiner Mond. Opa Jakob bindet sie vorn an den Schlitten. Er sagt nicht viel, aber seine Augen leuchten. „Morgen früh“, sagt er, „wenn die Sonne aufgeht.“ In dieser Nacht kann Till kaum schlafen.',
          frage: { q: 'Wer schleift die Kufen?', opts: ['Weberin Ida', 'Opa Jakob', 'Schmied Konrad'], ok: 2 }
        },
        spiel: { typ: 'theater', titel: 'Die Glocke wird blank', rollen: ['Till', 'Opa Jakob'],
          zeilen: [[0, 'Opa Jakob, schau! Die Glocke glänzt wieder.'], [1, 'Wie ein kleiner Mond. Das hast du gut gemacht.'],
            [0, 'Darf ich sie einmal läuten?'], [1, 'Nur zu. Aber ganz sacht.'],
            [0, 'Kling! Hörst du, wie hell sie klingt?'], [1, 'So klang sie schon, als ich jung war.'],
            [0, 'Fahren wir morgen wirklich durchs Dorf?'], [1, 'Ja, wenn die Sonne aufgeht. Versprochen.']] }
      },
      {
        marke: '🌅',
        brief: {
          von: 'till',
          text: 'Ich habe ein Geheimnis entdeckt. Wenn man ganz früh aufsteht, ist der Schnee rosa. Das kommt von der Sonne, die gerade aufgeht. Ich stand am Gartenzaun und habe zugeschaut. Nach einer Weile wurde der Schnee wieder weiß. Morgen stehe ich noch einmal so früh auf.',
          frage: 'Was siehst du, wenn du morgens aus dem Fenster schaust?',
          wahl: ['Ich sehe einen großen Baum.', 'Ich sehe die Häuser gegenüber.', 'Ich sehe den Himmel und die Vögel.'],
          start: 'Aus meinem Fenster sehe ich',
          woerter: ['Baum', 'Haus', 'Himmel', 'Vogel', 'Straße', 'Garten']
        },
        kapitel: {
          titel: 'Die Glocke läutet wieder',
          text: 'Die Sonne steigt über den Wald, und der Schnee wird rosa. Bruno steht vor dem Schlitten und dampft in der kalten Luft. Opa Jakob nimmt die Zügel. Till und {name} sitzen neben ihm unter der warmen Decke. „Hü!“, ruft Opa Jakob. Der Schlitten gleitet los, und die Glocke beginnt zu läuten: kling, kling, kling. An allen Fenstern gehen die Vorhänge auf. Die Leute winken und rufen: „Ein gutes neues Jahr!“ Opa Jakob lacht, wie er lange nicht gelacht hat. Und die Glocke singt ihr helles Lied durch das ganze Dorf.',
          frage: { q: 'Was rufen die Leute an den Fenstern?', opts: ['Guten Abend!', 'Ein gutes neues Jahr!', 'Bis bald!'], ok: 1 }
        },
        spiel: { typ: 'wuerfel',
          wer: [{ e: '🐴', t: 'das Pferd' }, { e: '👴', t: 'der Opa' }, { e: '🦊', t: 'der Fuchs' }, { e: '👧', t: 'das Mädchen' }, { e: '⛄', t: 'der Schneemann' }, { e: '🦉', t: 'die Eule' }],
          wo: [{ e: '🏚️', t: 'im Schuppen' }, { e: '🌲', t: 'im Wald' }, { e: '🛷', t: 'auf dem Schlitten' }, { e: '🏠', t: 'im Haus' }, { e: '⛰️', t: 'auf dem Berg' }, { e: '🌉', t: 'auf der Brücke' }],
          ding: [{ e: '🔔', t: 'eine Glocke' }, { e: '🧣', t: 'einen Schal' }, { e: '🕯️', t: 'eine Kerze' }, { e: '🥨', t: 'eine Brezel' }, { e: '🔑', t: 'einen Schlüssel' }, { e: '⭐', t: 'einen Stern' }] }
      }
    ]
  };
})(window.L = window.L || {});
