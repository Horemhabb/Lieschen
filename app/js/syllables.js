/* Lieschen – Silben.
 * Regel für Sprechsilben (vereinfacht):
 *  - Silbenkerne: Vokale, Doppelvokale und Zwielaute (ie, ei, ai, au, äu, eu, aa, ee, oo)
 *  - ein Mitlaut zwischen zwei Kernen geht zur nächsten Silbe (Bie-ne)
 *  - mehrere Mitlaute: der letzte geht zur nächsten Silbe (Bil-der, Kis-te)
 *  - ch, sch, ck, ph, qu bleiben zusammen (la-chen, Zu-cker)
 *  - Wortfugen: häufige Vorsilben (ge-, ver-, aus- …), zweite Wortteile (-stein, -stall …) und Anlaute wie
 *    bl, fl, schw nach einer Mitlautgruppe (Herbst-blatt, Wild-schwein) – siehe ONSETS, PARTS, PRE_*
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
    'hindurchläuft': 'hin-durch-läuft', 'hindurch': 'hin-durch', 'webkamm': 'web-kamm', 'butterbrot': 'but-ter-brot',
    // aus js/jahr_sommer.js hierher verschoben: Frühling und Sommer

    'abendbrot': 'a-bend-brot', 'augenblick': 'au-gen-blick', 'badestelle': 'ba-de-stel-le', 'baumstumpf': 'baum-stumpf',
    'bergkristall': 'berg-kris-tall', 'bergpfad': 'berg-pfad', 'blumenkränze': 'blu-men-krän-ze', 'blütenblättern': 'blü-ten-blät-tern',
    'blütenstaub': 'blü-ten-staub', 'burggraben': 'burg-gra-ben', 'butterblume': 'but-ter-blu-me', 'dazwischen': 'da-zwi-schen',
    'edelstein': 'e-del-stein', 'frühstück': 'früh-stück', 'frühstückt': 'früh-stückt', 'geschlafen': 'ge-schla-fen',
    'glockenblume': 'glo-cken-blu-me', 'glockenblumen': 'glo-cken-blu-men', 'glockenklang': 'glo-cken-klang',
    'gänseblümchen': 'gän-se-blüm-chen', 'hahnenschrei': 'hah-nen-schrei', 'heuschrecke': 'heu-schre-cke', 'heuschrecken': 'heu-schre-cken',
    'holunderblüten': 'ho-lun-der-blü-ten', 'holzstapel': 'holz-sta-pel', 'holzsteg': 'holz-steg', 'johanniskraut': 'jo-han-nis-kraut',
    'kieselstein': 'kie-sel-stein', 'kieselsteinen': 'kie-sel-stei-nen', 'kirschblüte': 'kirsch-blü-te', 'kirschblüten': 'kirsch-blü-ten',
    'kleeblatt': 'klee-blatt', 'kleeblüte': 'klee-blü-te', 'kornblume': 'korn-blu-me', 'kornblumen': 'korn-blu-men',
    'kräutersträußchen': 'kräu-ter-sträuß-chen', 'kuhglocke': 'kuh-glo-cke', 'käsebrot': 'kä-se-brot', 'käsespätzle': 'kä-se-spätz-le',
    'melkeimer': 'melk-ei-mer', 'milchstraße': 'milch-stra-ße', 'mittagessen': 'mit-tag-es-sen', 'pilzpfanne': 'pilz-pfan-ne',
    'ringelblume': 'rin-gel-blu-me', 'seerosenblatt': 'see-ro-sen-blatt', 'sommerkranz': 'som-mer-kranz', 'sonnenaufgang': 'son-nen-auf-gang',
    'sonnenblume': 'son-nen-blu-me', 'sonnenstrahl': 'son-nen-strahl', 'sonnenuntergang': 'son-nen-un-ter-gang', 'sternschnuppe': 'stern-schnup-pe',
    'tautropfen': 'tau-trop-fen', 'wassertropfen': 'was-ser-trop-fen', 'wachsmalblöckchen': 'wachs-mal-blöck-chen', 'wetzstein': 'wetz-stein',
    'wiesenblumen': 'wie-sen-blu-men', 'zitrone': 'zi-tro-ne', 'ausatmen': 'aus-at-men', 'einatmen': 'ein-at-men', 'beschreib': 'be-schreib',
    'bergauf': 'berg-auf', 'blitzschnell': 'blitz-schnell', 'einschlafen': 'ein-schla-fen', 'gebratene': 'ge-bra-te-ne',
    'gedroschen': 'ge-dro-schen', 'geerntet': 'ge-ern-tet', 'gepflückte': 'ge-pflück-te', 'gestapelt': 'ge-sta-pelt', 'gestopft': 'ge-stopft',
    'getrocknet': 'ge-trock-net', 'heraufgetragen': 'her-auf-ge-tra-gen', 'heruntergebrannt': 'her-un-ter-ge-brannt', 'himmelblau': 'him-mel-blau',
    'mitbringen': 'mit-brin-gen', 'verblüht': 'ver-blüht', 'verirrt': 'ver-irrt', 'verschlossenen': 'ver-schlos-se-nen',
    'verschlafe': 'ver-schla-fe', 'verschwinde': 'ver-schwin-de', 'verschwinden': 'ver-schwin-den', 'verschwindet': 'ver-schwin-det',
    'verstecken': 'ver-ste-cken', 'versteck': 'ver-steck', 'wegträgt': 'weg-trägt', 'zerdrücken': 'zer-drü-cken', 'zerschlagen': 'zer-schla-gen',
    'zufrieden': 'zu-frie-den', 'überall': 'ü-ber-all', 'übereinander': 'ü-ber-ei-nan-der', 'fischersteg': 'fi-scher-steg', 'sechseckig': 'sechs-e-ckig',
    // Nachtrag (Lektorat): weitere Zusammensetzungen und Vorsilben aus Frühling und Sommer
    'abgeschnitten': 'ab-ge-schnit-ten', 'abstand': 'ab-stand', 'apfelblüte': 'ap-fel-blü-te', 'apfelernte': 'ap-fel-ern-te',
    'aufgeblüht': 'auf-ge-blüht', 'ausbrüten': 'aus-brü-ten', 'ausgebrütet': 'aus-ge-brü-tet', 'bienenschwarm': 'bie-nen-schwarm',
    'birkenblatt': 'bir-ken-blatt', 'birkengrün': 'bir-ken-grün', 'birkenstamm': 'bir-ken-stamm', 'birkenzweige': 'bir-ken-zwei-ge',
    'birkenzweigen': 'bir-ken-zwei-gen', 'birnenstamm': 'bir-nen-stamm', 'blaugrüne': 'blau-grü-ne', 'blütenblätter': 'blü-ten-blät-ter',
    'buchenstamm': 'bu-chen-stamm', 'erfrieren': 'er-frie-ren', 'farnblatt': 'farn-blatt', 'frühstücken': 'früh-stü-cken',
    'frühstücksei': 'früh-stücks-ei', 'gänseblümchenbrot': 'gän-se-blüm-chen-brot', 'geflochten': 'ge-floch-ten', 'geflogen': 'ge-flo-gen',
    'gepflügt': 'ge-pflügt', 'geschlossen': 'ge-schlos-sen', 'geschlüpft': 'ge-schlüpft', 'geschneit': 'ge-schneit',
    'geschwind': 'ge-schwind', 'gesponnen': 'ge-spon-nen', 'goldbraunes': 'gold-brau-nes', 'handbreit': 'hand-breit',
    'haselstrauch': 'ha-sel-strauch', 'hellgrün': 'hell-grün', 'honigbrot': 'ho-nig-brot', 'honigschleuder': 'ho-nig-schleu-der',
    'hummelflug': 'hum-mel-flug', 'kartoffelernte': 'kar-tof-fel-ern-te', 'kieselsteine': 'kie-sel-stei-ne', 'kirschzweige': 'kirsch-zwei-ge',
    'kopfüber': 'kopf-über', 'kressebrot': 'kres-se-brot', 'krokusblüte': 'kro-kus-blü-te', 'laichschnüre': 'laich-schnü-re',
    'löwenzahnblatt': 'lö-wen-zahn-blatt', 'löwenzahnblätter': 'lö-wen-zahn-blät-ter', 'maienabend': 'mai-en-a-bend', 'maienkranz': 'mai-en-kranz',
    'maienplatz': 'mai-en-platz', 'maiglöckchen': 'mai-glöck-chen', 'mittagsschlaf': 'mit-tags-schlaf', 'netzstein': 'netz-stein',
    'obendrauf': 'o-ben-drauf', 'obstblüten': 'obst-blü-ten', 'ostereier': 'os-ter-ei-er', 'osterfrühstück': 'os-ter-früh-stück',
    'osterstrauß': 'os-ter-strauß', 'pflugacker': 'pflug-a-cker', 'pusteblume': 'pus-te-blu-me', 'rotbraun': 'rot-braun',
    'samenstand': 'sa-men-stand', 'schellenglocke': 'schel-len-glo-cke', 'schirmständer': 'schirm-stän-der', 'schlehenblüten': 'schle-hen-blü-ten',
    'schlüsselblume': 'schlüs-sel-blu-me', 'schlüsselblumen': 'schlüs-sel-blu-men', 'schneeflöckchen': 'schnee-flöck-chen',
    'schneeglöckchen': 'schnee-glöck-chen', 'schneeschmelze': 'schnee-schmel-ze', 'schnittlauchbrot': 'schnitt-lauch-brot',
    'sonnenblumen': 'son-nen-blu-men', 'sumpfdotterblumen': 'sumpf-dot-ter-blu-men', 'tagpfauenauge': 'tag-pfau-en-au-ge',
    'tannenzweigen': 'tan-nen-zwei-gen', 'tomatenbrot': 'to-ma-ten-brot', 'verschreckt': 'ver-schreckt', 'vogeleltern': 'vo-gel-el-tern',
    'vogelspur': 'vo-gel-spur', 'vogelstimme': 'vo-gel-stim-me', 'vogelstimmen': 'vo-gel-stim-men', 'waldstimme': 'wald-stim-me',
    'weidenzweige': 'wei-den-zwei-ge', 'weintraube': 'wein-trau-be', 'wiesenschaumkraut': 'wie-sen-schaum-kraut', 'winterstarre': 'win-ter-star-re',
    'zerknitterten': 'zer-knit-ter-ten', 'zitronen': 'zi-tro-nen', 'zitronenfalter': 'zi-tro-nen-fal-ter', 'zitronenmelisse': 'zi-tro-nen-me-lis-se',
    'zufrieren': 'zu-frie-ren', 'zugleich': 'zu-gleich', 'straßenrand': 'stra-ßen-rand', 'sommerwiese': 'som-mer-wie-se',
    'aufstehen': 'auf-ste-hen', 'sumpfdotterblume': 'sumpf-dot-ter-blu-me',
    // Zusammensetzungen und Fremdwörter aus dem Durchlauf über alle Inhalte (Dezember 2026)
    'abendessen': 'a-bend-es-sen', 'afrika': 'a-fri-ka', 'april': 'a-pril', 'aprilwetter': 'a-pril-wet-ter', 'beispiel': 'bei-spiel',
    'drachenschnur': 'dra-chen-schnur', 'durcheinander': 'durch-ei-nan-der', 'einundzwanzigsten': 'ein-und-zwan-zigs-ten',
    'erinnert': 'er-in-nert', 'erinnern': 'er-in-nern', 'februar': 'fe-bru-ar', 'fallobst': 'fall-obst', 'hintereinander': 'hin-ter-ei-nan-der',
    'kartoffelacker': 'kar-tof-fel-a-cker', 'kornähre': 'korn-äh-re', 'laternenumzug': 'la-ter-nen-um-zug', 'martinsabend': 'mar-tins-a-bend',
    'meeresschnecke': 'mee-res-schne-cke', 'pinselohren': 'pin-sel-oh-ren', 'rückepferd': 'rü-cke-pferd', 'schneegestöber': 'schnee-ge-stö-ber',
    'sommeralm': 'som-mer-alm', 'sternanis': 'stern-a-nis', 'strohstern': 'stroh-stern', 'südamerika': 'süd-a-me-ri-ka', 'tagsüber': 'tags-ü-ber',
    'umeinander': 'um-ei-nan-der', 'vielerorts': 'vie-ler-orts', 'walderdbeere': 'wald-erd-bee-re', 'winterapfel': 'win-ter-ap-fel',
    'wortschlange': 'wort-schlan-ge', 'wortschlangen': 'wort-schlan-gen', 'zugefroren': 'zu-ge-fro-ren',
    'familie': 'fa-mi-li-e', 'lilie': 'li-li-e', 'linie': 'li-ni-e', 'kastanie': 'kas-ta-ni-e', 'kastanien': 'kas-ta-ni-en',
    'kastanienbaum': 'kas-ta-ni-en-baum', 'kastanienknospe': 'kas-ta-ni-en-knos-pe', 'petersilie': 'pe-ter-si-li-e',
    'petersilienquark': 'pe-ter-si-li-en-quark'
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

  // Anlaute, die nach einer Wortfuge zusammen in die nächste Silbe gehen (Wild-schwein, Herbst-blatt).
  // „st“ und „sp“ fehlen mit Absicht: Fens-ter, Kas-per; dafür gibt es PARTS.
  var ONSETS = ['schw', 'str', 'spr', 'pfl', 'bl', 'br', 'dr', 'fl', 'fr', 'gl', 'gr', 'kl', 'kn', 'kr', 'pl', 'pr', 'tr', 'zw'];
  // … aber nicht, wenn danach ein Wortteil beginnt, der mit dem zweiten Laut anfängt (Wald-rand, A-bend-rot, wirk-lich)
  var NOT_AFTER = ['rand', 'ränd', 'rant', 'rot', 'reim', 'ries', 'rohr', 'rad', 'räd', 'ring', 'reich', 'rück', 'rau', 'wald', 'wäld', 'weg',
    'lich', 'ling', 'lein', 'los', 'lad', 'lass', 'lauf', 'läuf', 'leg', 'lös', 'licht'];
  // dieselben zwischen zwei Silbenkernen mit nur zwei Mitlauten (Schnee-flo-cke, Zi-tro-ne, Ern-te-kro-ne)
  var ONSETS2 = ['fl', 'kl', 'kr', 'tr', 'zw'];
  // häufige zweite Wortteile mit st/sp/sch: ab hier beginnt eine neue Silbe (Schorn-stein, Baum-stamm, Vo-gel-spur)
  var PARTS = ['stein', 'stall', 'ställ', 'stamm', 'stämm', 'stück', 'straß', 'strauß', 'sträuß', 'strauch', 'sträuch', 'stock', 'stöck',
    'stuhl', 'stühl', 'stab', 'stäb', 'stand', 'ständ', 'stiefel', 'stiel', 'strahl', 'stube', 'stub', 'spur', 'spiel', 'schwein', 'schwanz',
    'specht', 'spindel', 'stang', 'stäng', 'pfann', 'pfeif', 'pferd', 'pflanz', 'pflaum', 'pfütz', 'pfad'];
  // Vorsilben: ge-/be-/er- vor einem Anlaut aus mehreren Mitlauten (ge-schla-fen, ge-brannt, er-schrickt),
  // ver-/zer-/ent-/ab-/an-/auf-/aus-/ein-/mit-/um-/vor- vor einem erlaubten Anlaut (ver-ste-cken, aus-ste-chen, ab-bre-chen),
  // ver-/zer-/auf-/aus-/un-/vor-/über-/unter-/her-/hin-/dar- vor Selbstlaut (ver-irrt, aus-at-men, ü-ber-all, hin-ab)
  var PRE_CLUSTER = ['ge', 'be', 'er'];
  var PRE_CONS = ['ver', 'zer', 'ent', 'ab', 'an', 'auf', 'aus', 'ein', 'mit', 'um', 'vor'];
  var PRE_VOWEL = ['ver', 'zer', 'auf', 'aus', 'un', 'vor', 'über', 'unter', 'her', 'hin', 'dar'];
  var SCH_ONSETS = ['schl', 'schm', 'schn', 'schr'];

  function startsWithAny(s, list) {
    for (var i = 0; i < list.length; i++) if (s.indexOf(list[i]) === 0) return list[i];
    return null;
  }

  // Anlaut am Wortanfang: längste Mitlautfolge, mit der eine Silbe beginnen darf (oder '' bei Selbstlaut, null wenn keine)
  function onsetOf(rest) {
    if (isVowel(rest[0])) return '';
    var on = startsWithAny(rest, ONSETS.concat(SCH_ONSETS, ['kn', 'pf', 'spl', 'sp', 'st', 'sch', 'ch', 'ck', 'qu', 'ph']));
    if (!on) on = rest[0];
    return isVowel(rest.charAt(on.length)) ? on : null;
  }

  // Länge der Vorsilbe, wenn das Wort sicher damit beginnt, sonst 0
  function prefixLen(lw) {
    var i, p, rest, on;
    for (i = 0; i < PRE_VOWEL.length; i++) {
      p = PRE_VOWEL[i]; rest = lw.slice(p.length);
      if (lw.indexOf(p) === 0 && rest.length >= (p === 'un' ? 3 : 2) && isVowel(rest[0])) return p.length;
    }
    for (i = 0; i < PRE_CONS.length; i++) {
      p = PRE_CONS[i]; rest = lw.slice(p.length);
      if (lw.indexOf(p) !== 0 || !/[aeiouäöüy]/.test(rest)) continue;
      on = onsetOf(rest);
      if (on) return p.length;
    }
    for (i = 0; i < PRE_CLUSTER.length; i++) {
      p = PRE_CLUSTER[i]; rest = lw.slice(p.length);
      if (lw.indexOf(p) !== 0 || !/[aeiouäöüy]/.test(rest)) continue;
      on = onsetOf(rest);
      if (!on || on.length < 2 || on === 'sch' || on === 'ch' || on === 'ck' || on === 'ph' || on === 'qu') continue;
      if (on === 'st' && (p !== 'ge' || /^(gestern|geste|gesten)$/.test(lw))) continue; // ges-tern, bes-te, ers-te
      if (p === 'er' && /^sp/.test(on)) continue;
      return p.length;
    }
    return 0;
  }

  // Silbenlängen eines kleingeschriebenen Worts nach der Regel
  function ruleLens(lw) {
    var u = units(lw);
    var vIdx = [];
    u.forEach(function (x, k) { if (x.t === 'v') vIdx.push(k); });
    if (vIdx.length <= 1) return [lw.length];
    var pos = [], acc = 0; // Zeichenposition jeder Einheit
    u.forEach(function (x) { pos.push(acc); acc += x.s.length; });
    var cuts = []; // Einheiten-Index, vor dem geschnitten wird
    for (var n = 0; n < vIdx.length - 1; n++) {
      var a = vIdx[n], b = vIdx[n + 1];
      var between = b - a - 1;
      var cut;
      if (between <= 0) cut = b;              // Ei-er, Bau-er
      else if (between === 1) cut = a + 1;    // Bie-ne
      else {
        cut = b - 1;                          // Bil-der
        var k, found = -1;
        // bekannter zweiter Wortteil (mindestens ein Mitlaut bleibt vorn)
        for (k = a + 2; k < b && found < 0; k++) {
          if (startsWithAny(lw.slice(pos[k]), PARTS)) found = k;
        }
        if (found < 0) {
          // längster erlaubter Anlaut am Ende der Mitlautgruppe
          var list = between >= 3 ? ONSETS : ONSETS2;
          for (k = (between >= 3 ? a + 2 : a + 1); k < b - 1 && found < 0; k++) {
            var tail = lw.slice(pos[k], pos[b]);
            if (list.indexOf(tail) < 0) continue;
            var prev = u[k - 1].s;
            if (prev === 'n' && /^[gk][lr]/.test(tail)) continue; // Eng-län-der, dunk-le
            if (prev === tail[0]) continue;                    // krab-ble, schnüf-fle
            if (startsWithAny(lw.slice(pos[k] + 1), NOT_AFTER)) continue;
            found = k;
          }
        }
        if (found >= 0) cut = found;
      }
      cuts.push(cut);
    }
    var lens = [], start = 0;
    cuts.concat([u.length]).forEach(function (c) {
      var len = 0;
      for (var k = start; k < c; k++) len += u[k].s.length;
      lens.push(len); start = c;
    });
    return lens;
  }

  function lensOf(lw) {
    var ex = EXCEPTIONS[lw];
    if (ex) return ex.split('-').map(function (p) { return p.length; });
    var pl = prefixLen(lw);
    if (pl) return lensOf(lw.slice(0, pl)).concat(lensOf(lw.slice(pl)));
    return ruleLens(lw);
  }

  // Gibt die Silben eines Worts in Originalschreibung zurück.
  function split(word) {
    if (!word) return [];
    if (word.indexOf('|') >= 0) return word.split('|');
    var lens = lensOf(word.toLowerCase());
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
