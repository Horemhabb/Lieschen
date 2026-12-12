/* Lieschen – Silben.
 * Regel für Sprechsilben (vereinfacht):
 *  - Silbenkerne: Vokale, Doppelvokale und Zwielaute (ie, ei, ai, au, äu, eu, aa, ee, oo)
 *  - ein Mitlaut zwischen zwei Kernen geht zur nächsten Silbe (Bie-ne)
 *  - mehrere Mitlaute: der letzte geht zur nächsten Silbe (Bil-der, Kis-te)
 *  - ch, sch, ck, ph, qu bleiben zusammen (la-chen, Zu-cker)
 * Zusammengesetzte Wörter und Verkleinerungen irren dabei (Lies-chen, Huf-ei-sen).
 * Dafür gibt es die Ausnahmeliste und die Schreibweise mit „|“ im Inhalt.
 */
(function (L) {
  'use strict';

  var NUCLEI = ['ie', 'ei', 'ai', 'au', 'äu', 'eu', 'aa', 'ee', 'oo'];
  var UNITS = ['sch', 'ch', 'ck', 'ph', 'qu'];
  var VOWELS = 'aeiouäöüy';

  // Ausnahmen: kleingeschrieben, Trennung mit „-“
  var EXCEPTIONS = {
    'lieschen': 'lies-chen', 'häschen': 'häs-chen', 'mäuschen': 'mäus-chen',
    'hufeisen': 'huf-ei-sen', 'webstuhl': 'web-stuhl', 'heraus': 'her-aus', 'hinaus': 'hin-aus',
    'herein': 'her-ein', 'darauf': 'dar-auf', 'warum': 'war-um', 'daraus': 'dar-aus',
    'bohnenstangen': 'boh-nen-stan-gen', 'abendsonne': 'a-bend-son-ne',
    'eichhörnchen': 'eich-hörn-chen', 'dachdecker': 'dach-de-cker', 'apfelbäume': 'ap-fel-bäu-me',
    'blumenwiese': 'blu-men-wie-se', 'wasserrad': 'was-ser-rad', 'hühnerhof': 'hüh-ner-hof',
    'backhaus': 'back-haus', 'werkstätten': 'werk-stät-ten', 'werkstatt': 'werk-statt',
    'gemüsegarten': 'ge-mü-se-gar-ten', 'mühlrad': 'mühl-rad', 'regenwürmer': 're-gen-wür-mer',
    'zimmermann': 'zim-mer-mann', 'schiffchen': 'schiff-chen', 'plätzchen': 'plätz-chen',
    'pinguin': 'pin-gu-in', 'pinguine': 'pin-gu-i-ne', 'spätsommer': 'spät-som-mer',
    'beim': 'beim', 'buchstabe': 'buch-sta-be', 'windstoß': 'wind-stoß', 'zugezwinkert': 'zu-ge-zwin-kert',
    'verändern': 'ver-än-dern', 'knusprig': 'knusp-rig', 'nektar': 'nek-tar', 'säet': 'sä-et',
    // Zusammensetzungen und Vorsilben, bei denen die Regel irrt (geprüft mit einem Durchlauf über alle Texte)
    'auftrag': 'auf-trag', 'bienenstock': 'bie-nen-stock', 'bienenstöcke': 'bie-nen-stö-cke', 'buchstaben': 'buch-sta-ben',
    'haferflocke': 'ha-fer-flo-cke', 'hintergrund': 'hin-ter-grund', 'hirtenstab': 'hir-ten-stab',
    'korbflechten': 'korb-flech-ten', 'lichtspirale': 'licht-spi-ra-le', 'nikolausstiefel': 'ni-ko-laus-stie-fel',
    'papierstreifen': 'pa-pier-strei-fen', 'pferdestall': 'pfer-de-stall', 'schafstall': 'schaf-stall',
    'schneeflocke': 'schnee-flo-cke', 'schneeflocken': 'schnee-flo-cken', 'schneeglocke': 'schnee-glo-cke',
    'tannengrün': 'tan-nen-grün', 'wachsplatte': 'wachs-plat-te', 'wachsplättchen': 'wachs-plätt-chen',
    'webblatt': 'web-blatt', 'winterschlaf': 'win-ter-schlaf', 'winterstall': 'win-ter-stall',
    'winterstiefel': 'win-ter-stie-fel', 'wintertraube': 'win-ter-trau-be', 'marienkäfer': 'ma-ri-en-kä-fer',
    'aufeinander': 'auf-ei-nan-der', 'auseinander': 'aus-ei-nan-der', 'entsteht': 'ent-steht',
    'geblieben': 'ge-blie-ben', 'gebrannt': 'ge-brannt', 'geklatscht': 'ge-klatscht', 'gestimmt': 'ge-stimmt',
    'gespannt': 'ge-spannt', 'herausgefunden': 'her-aus-ge-fun-den', 'hinaufgelesen': 'hin-auf-ge-le-sen',
    'sechseckigen': 'sechs-e-cki-gen', 'geschrieben': 'ge-schrie-ben', 'getreide': 'ge-trei-de',
    'versteckt': 'ver-steckt', 'halstuch': 'hals-tuch', 'webstühle': 'web-stüh-le', 'schussfaden': 'schuss-fa-den',
    'hindurchläuft': 'hin-durch-läuft', 'hindurch': 'hin-durch', 'webkamm': 'web-kamm', 'butterbrot': 'but-ter-brot'
  };

  function isVowel(ch) { return VOWELS.indexOf(ch) >= 0; }

  // Zerlegt ein kleingeschriebenes Wort in Einheiten: {t:'v'|'c', s:'...'}
  function units(lw) {
    var out = [], i = 0;
    while (i < lw.length) {
      var two = lw.substr(i, 2), three = lw.substr(i, 3), ch = lw[i];
      if (isVowel(ch)) {
        // „ie“ vor Vokal (z. B. Familie) wird hier nicht unterschieden – solche Wörter meiden
        if (NUCLEI.indexOf(two) >= 0) { out.push({ t: 'v', s: two }); i += 2; continue; }
        out.push({ t: 'v', s: ch }); i += 1; continue;
      }
      if (UNITS.indexOf(three) >= 0) { out.push({ t: 'c', s: three }); i += 3; continue; }
      if (UNITS.indexOf(two) >= 0) { out.push({ t: 'c', s: two }); i += 2; continue; }
      out.push({ t: 'c', s: ch }); i += 1;
    }
    return out;
  }

  // Gibt die Silben eines Worts in Originalschreibung zurück.
  function split(word) {
    if (!word) return [];
    if (word.indexOf('|') >= 0) return word.split('|');
    var lw = word.toLowerCase();
    var ex = EXCEPTIONS[lw];
    var lens;
    if (ex) {
      lens = ex.split('-').map(function (p) { return p.length; });
    } else {
      var u = units(lw);
      var vIdx = [];
      u.forEach(function (x, k) { if (x.t === 'v') vIdx.push(k); });
      if (vIdx.length <= 1) return [word];
      var cuts = []; // Einheiten-Index, vor dem geschnitten wird
      for (var n = 0; n < vIdx.length - 1; n++) {
        var a = vIdx[n], b = vIdx[n + 1];
        var between = b - a - 1;
        if (between <= 0) cuts.push(b);           // Ei-er, Bau-er
        else if (between === 1) cuts.push(a + 1); // Bie-ne
        else cuts.push(b - 1);                    // Bil-der
      }
      lens = [];
      var start = 0;
      cuts.concat([u.length]).forEach(function (c) {
        var len = 0;
        for (var k = start; k < c; k++) len += u[k].s.length;
        lens.push(len); start = c;
      });
    }
    var parts = [], pos = 0;
    lens.forEach(function (len) { parts.push(word.substr(pos, len)); pos += len; });
    if (pos < word.length) parts[parts.length - 1] += word.substr(pos);
    return parts.filter(function (p) { return p.length; });
  }

  function clean(word) { return word.replace(/\|/g, ''); }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }

  // Ein Wort als HTML: <span class="w" data-w="Biene"><span class="s">Bie</span><span class="s">ne</span></span>
  function wordHtml(word, extraClass) {
    var parts = split(word);
    var inner = parts.map(function (p) { return '<span class="s">' + esc(p) + '</span>'; }).join('');
    return '<span class="w' + (extraClass ? ' ' + extraClass : '') + '" data-w="' + esc(clean(word)) +
      '" data-syl="' + esc(parts.join('|')) + '">' + inner + '</span>';
  }

  // Ganzer Text: Wörter werden zu antippbaren Spans, alles andere bleibt Text.
  var WORD_RE = /[A-Za-zÄÖÜäöüß|]+/g;
  function textHtml(text, opts) {
    opts = opts || {};
    var out = '', last = 0, m;
    WORD_RE.lastIndex = 0;
    while ((m = WORD_RE.exec(text))) {
      out += esc(text.slice(last, m.index));
      out += wordHtml(m[0], opts.wordClass);
      last = m.index + m[0].length;
    }
    out += esc(text.slice(last));
    return out;
  }

  L.syl = { split: split, clean: clean, wordHtml: wordHtml, textHtml: textHtml, esc: esc, EXCEPTIONS: EXCEPTIONS };
})(window.L = window.L || {});
