/* Musteraufgaben für die Handwerksspiele: je Spiel eine. Nur für Tests und als Vorlage, nicht in der App. */
(function (L) {
  var C = L.content;
  function add(t, l) { C[t] = (C[t] || []).concat(l); }
  add('nest', [{ id: 'm1', lvl: 1, words: ['Huhn', 'Hen|ne', 'Ei', 'Fe|der', 'Ku|chen'] }]);
  add('ernte', [{ id: 'm1', lvl: 1, text: 'Leg drei Karotten und einen Apfel in den Korb.', things: [{ e: '🥕', t: 'Karotte' }, { e: '🍎', t: 'Apfel' }, { e: '🍅', t: 'Tomate' }], need: [3, 1, 0] }]);
  add('muehlrad', [{ id: 'm1', lvl: 1, ende: 'aus', echt: ['Haus', 'Maus', 'Laus'], quatsch: ['Paus', 'Waus'] }]);
  add('bauplan', [{ id: 'm1', lvl: 1, teile: [{ e: '☀️', t: 'Sonne' }, { e: '🌳', t: 'Baum' }, { e: '🏠', t: 'Haus' }], plan: [{ s: 'Die Sonne kommt nach oben rechts.', t: 0, pos: 2 }, { s: 'Das Haus kommt nach unten in die Mitte.', t: 2, pos: 7 }, { s: 'Der Baum kommt links neben das Haus.', t: 1, pos: 6 }] }]);
  add('faehrte', [{ id: 'm1', lvl: 1, wer: [{ e: '🐓', t: 'der Hahn' }, { e: '🦊', t: 'der Fuchs' }, { e: '🐟', t: 'der Fisch' }, { e: '🐄', t: 'die Kuh' }], hin: [{ s: 'Es kann laufen.', raus: [2] }, { s: 'Es hat vier Beine.', raus: [0] }, { s: 'Es frisst kein Gras.', raus: [3] }], ok: 1 }]);
  add('mehrzahl', [{ id: 'm1', lvl: 1, e: '🐑', ein: 'ein Schaf', viele: 'Schafe', no: ['Schafen', 'Schafs'] }]);
  add('weben', [{ id: 'm1', lvl: 1, text: 'Zuerst kommt ein roter Faden. Dann kommen zwei blaue Fäden. Am Ende kommt noch ein roter.', muster: ['rot', 'blau', 'blau', 'rot'] }]);
  add('flechten', [{ id: 'm1', lvl: 1, paare: [['Die Henne', 'legt ein Ei.'], ['Der Müller', 'mahlt das Korn.'], ['Die Biene', 'sammelt Nektar.']] }]);
  add('scherben', [{ id: 'm1', lvl: 1, words: [{ w: 'Va|se', e: '🏺' }, { w: 'Ker|ze', e: '🕯️' }] }]);
  add('wabe', [{ id: 'm1', lvl: 1, buch: ['R', 'O', 'S', 'E', 'T'], woerter: [{ w: 'ROT', h: 'Die Farbe der Erdbeere' }, { w: 'ROSE', h: 'Eine Blume mit Dornen' }], auch: ['ORT', 'TOR'] }]);
})(window.L = window.L || {});
