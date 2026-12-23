/* Nur für Tests (tools/test_wochen.mjs, tools/test_fortschritt.mjs): füllt fehlende Wochenblätter mit kleinen
   Platzhalter-Inhalten, damit die Technik des Wochenkreises für alle 52 Wochen geprüft werden kann.
   Wird im Test nach dem Laden der App in die Seite gesetzt – steht NICHT in app/ und ändert keine echten Inhalte.
   Wochen, für die es schon echte Inhalte gibt (js/wochen_*.js), bleiben unberührt. */
(function (L) {
  'use strict';
  var C = L.content;
  C.wochen = C.wochen || {};
  var Z = { wi: ['winter', 'Winter', '#6f8496'], fr: ['fruehling', 'Frühling', '#8fae6a'], so: ['sommer', 'Sommer', '#c9a04a'], he: ['herbst', 'Herbst', '#ad5f3d'] };
  var ORTE = [['a', 'Der Brunnen', 'den Brunnen', 'zum Brunnen', 'dem Brunnen', 0], ['b', 'Die Linde', 'die Linde', 'zur Linde', 'der Linde', 1],
    ['c', 'Das Tor', 'das Tor', 'zum Tor', 'dem Tor', 3], ['d', 'Die Bank', 'die Bank', 'zur Bank', 'der Bank', 5]];
  var added = [];
  Object.keys(Z).forEach(function (sz) {
    for (var n = 1; n <= 13; n++) {
      var id = 'wk_' + sz + (n < 10 ? '0' : '') + n;
      if (C.sheets.some(function (x) { return x.id === id; })) continue;
      added.push(id);
      C.sheets.push({ id: id, name: 'Testwoche ' + n, book: Z[sz][1], season: Z[sz][0], week: n, color: Z[sz][2] });
      C.wochen[id] = { thema: 'Testwoche ' + n, gruss: 'Diese Woche ist Testwoche ' + n + '. {name} freut sich.', vorschau: 'Bald kommt Testwoche ' + n + '.',
        spruch: ['Die Woche fängt an,', 'wir gehen voran,', 'wir lesen ein Stück', 'und kommen zurück.'], fund: { e: '⭐', t: 'Teststern ' + n }, szene: 'Test.' };
      ORTE.forEach(function (o) {
        var pid = id + o[0];
        C.places.push({ id: pid, sheet: id, name: o[1], acc: o[2], to: o[3], dat: o[4], unlock: o[5], color: Z[sz][2], mix: { bild: 3, raetsel: 3 },
          intro: 'Hier ist ' + o[4].replace(/^de[mr] /, '') + '.', outdoor: ['Geh hinaus und hör den Vögeln zu.', 'Such einen runden Stein.', 'Schau in den Himmel.', 'Lauf einmal ums Haus.'],
          hands: ['Falte ein Blatt Papier.', 'Knete eine Kugel.', 'Mal einen Kreis.'] });
        for (var l = 1; l <= 3; l++) for (var k = 1; k <= 4; k++) {
          C.bild.push({ id: pid + '_bild' + l + k, lvl: l, place: pid, s: 'Die Sonne scheint auf das Haus.', opts: ['☀️🏠', '🌧️🏠', '☀️🌳'], ok: 0 });
          C.raetsel.push({ id: pid + '_raetsel' + l + k, lvl: l, place: pid, lines: ['Ich bin rund und rot.', 'Ich hänge am Baum.'],
            opts: [{ t: 'Apfel', e: '🍎' }, { t: 'Ball', e: '⚽' }, { t: 'Birne', e: '🍐' }], ok: 0 });
        }
      });
      C.story.push({ id: id + 'k1', sheet: id, title: 'Testgeschichte ' + n + ', Teil eins', need: 0, text: '{name} geht los. Der Weg ist weich. Am Brunnen wartet ein Vogel.' });
      C.story.push({ id: id + 'k2', sheet: id, title: 'Testgeschichte ' + n + ', Teil zwei', need: 4, text: '{name} kommt heim. Im Fenster brennt ein Licht. Es war ein guter Tag.' });
    }
  });
  window.__wochenTest = added;
})(window.L = window.L || {});
