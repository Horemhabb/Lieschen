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
    // Handwerksspiele
    'schraubenschlüssel': 'schrau-ben-schlüs-sel', 'eisenschraube': 'ei-sen-schrau-be', 'holzschlitten': 'holz-schlit-ten', 'wildente': 'wild-en-te', 'abendstern': 'a-bend-stern', 'stangenbrot': 'stan-gen-brot', 'hühnereier': 'hüh-ner-ei-er',
    // Tagespost (Lieschen 4)
    'blaukraut': 'blau-kraut', 'honigbrote': 'ho-nig-bro-te', 'honiggläser': 'ho-nig-glä-ser', 'kartoffelbrot': 'kar-tof-fel-brot', 'kartoffelkraut': 'kar-tof-fel-kraut', 'kräuterfrauen': 'kräu-ter-frau-en', 'milchfrau': 'milch-frau', 'sauerkraut': 'sau-er-kraut', 'schlittenglocke': 'schlit-ten-glo-cke', 'schlittenglocken': 'schlit-ten-glo-cken', 'sonnenbrot': 'son-nen-brot', 'sonnenkringel': 'son-nen-krin-gel', 'wanderbrote': 'wan-der-bro-te', 'wanderbrot': 'wan-der-brot', 'weißbrot': 'weiß-brot', 'hiergeblieben': 'hier-ge-blie-ben', 'weggeblasen': 'weg-ge-bla-sen', 'jonglieren': 'jon-glie-ren', 'dengle': 'den-gle',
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
    'familie': 'fa-mi-lie', 'lilie': 'li-lie', 'linie': 'li-nie', 'kastanie': 'kas-ta-nie', 'kastanien': 'kas-ta-ni-en',
    'kastanienbaum': 'kas-ta-ni-en-baum', 'kastanienknospe': 'kas-ta-ni-en-knos-pe', 'petersilie': 'pe-ter-si-lie',
    'petersilienquark': 'pe-ter-si-li-en-quark',
    // Prüfung im Dezember 2026: Wortfugen, an denen die Regel danebenlag
    'abendspaziergang': 'a-bend-spa-zier-gang', 'abgeerntete': 'ab-ge-ern-te-te', 'abgeernteten': 'ab-ge-ern-te-ten', 'abzupflücken': 'ab-zu-pflü-cken', 'adventsabend': 'ad-vents-a-bend',
    'adventsstunde': 'ad-vents-stun-de', 'agathe': 'a-ga-the', 'agathes': 'a-ga-thes', 'aneinander': 'an-ei-nan-der', 'aneinandergedrängt': 'an-ei-nan-der-ge-drängt',
    'aneinanderklingen': 'an-ei-nan-der-klin-gen', 'aneinanderlehnt': 'an-ei-nan-der-lehnt', 'angeblich': 'an-geb-lich', 'aprilnacht': 'a-pril-nacht', 'aprilregen': 'a-pril-re-gen',
    'aprilschauer': 'a-pril-schau-er', 'arbeitsschritte': 'ar-beits-schrit-te', 'bachsteg': 'bach-steg', 'bachstelze': 'bach-stel-ze', 'backofen': 'back-o-fen',
    'balthasar': 'bal-tha-sar', 'bauernbrot': 'bau-ern-brot', 'beieinanderstehen': 'bei-ei-nan-der-ste-hen', 'bereitgestellt': 'be-reit-ge-stellt', 'bergab': 'berg-ab',
    'bestaunt': 'be-staunt', 'besteht': 'be-steht', 'bestimmt': 'be-stimmt', 'bestäubt': 'be-stäubt', 'birnbrot': 'birn-brot',
    'bisschen': 'biss-chen', 'blumenerde': 'blu-men-er-de', 'blumenkranz': 'blu-men-kranz', 'blumenkränzen': 'blu-men-krän-zen', 'blütenbrot': 'blü-ten-brot',
    'blütenkranz': 'blü-ten-kranz', 'blütentraum': 'blü-ten-traum', 'bratapfel': 'brat-ap-fel', 'brennofen': 'brenn-o-fen', 'brückensteg': 'brü-cken-steg',
    'buchecker': 'buch-e-cker', 'bucheckern': 'buch-e-ckern', 'buntstift': 'bunt-stift', 'buschwindröschen': 'busch-wind-rös-chen', 'butterbrote': 'but-ter-bro-te',
    'christrose': 'christ-ro-se', 'christrosen': 'christ-ro-sen', 'dachstahl': 'dach-stahl', 'donnerschlag': 'don-ner-schlag', 'dornröschen': 'dorn-rös-chen',
    'drachenbrot': 'dra-chen-brot', 'drachenkreuz': 'dra-chen-kreuz', 'drachenschleife': 'dra-chen-schlei-fe', 'drachenwerkstatt': 'dra-chen-werk-statt', 'dreschflegel': 'dresch-fle-gel',
    'dreschflegeln': 'dresch-fle-geln', 'dreschflegeltakt': 'dresch-fle-gel-takt', 'dunkelbraun': 'dun-kel-braun', 'durcheinandergeraten': 'durch-ei-nan-der-ge-ra-ten', 'durcheinanderkommen': 'durch-ei-nan-der-kom-men',
    'efeublatt': 'e-feu-blatt', 'entlangfloss': 'ent-lang-floss', 'erdbeerbrot': 'erd-beer-brot', 'erdbeereis': 'erd-beer-eis', 'erinnerung': 'er-in-ne-rung',
    'erntebrot': 'ern-te-brot', 'erstarren': 'er-star-ren', 'erstaunlich': 'er-staun-lich', 'eulenaugen': 'eu-len-au-gen', 'familien': 'fa-mi-li-en',
    'fensterschreibe': 'fens-ter-schrei-be', 'fernglas': 'fern-glas', 'festbrot': 'fest-brot', 'feuerstelle': 'feu-er-stel-le', 'filzstift': 'filz-stift',
    'flügelschlag': 'flü-gel-schlag', 'flügelspitzen': 'flü-gel-spit-zen', 'forsythie': 'for-sy-thie', 'forsythienzweige': 'for-sy-thi-en-zwei-ge', 'forsythienzweigen': 'for-sy-thi-en-zwei-gen',
    'fortgespült': 'fort-ge-spült', 'fröschen': 'frös-chen', 'frühbrot': 'früh-brot', 'frühlingsabend': 'früh-lings-a-bend', 'frühlingsanfang': 'früh-lings-an-fang',
    'gartenarbeit': 'gar-ten-ar-beit', 'gartenerde': 'gar-ten-er-de', 'gartenhäuschen': 'gar-ten-häus-chen', 'gartenschlauch': 'gar-ten-schlauch', 'gegeneinander': 'ge-gen-ei-nan-der',
    'getreideernte': 'ge-trei-de-ern-te', 'glockenschlag': 'glo-cken-schlag', 'glücksbringer': 'glücks-brin-ger', 'goldbraun': 'gold-braun', 'gummistiefel': 'gum-mi-stie-fel',
    'gummistiefeln': 'gum-mi-stie-feln', 'gurkenbrot': 'gur-ken-brot', 'gänseei': 'gän-se-ei', 'hahnenschritt': 'hah-nen-schritt', 'hakenschlagen': 'ha-ken-schla-gen',
    'haselbraun': 'ha-sel-braun', 'heckengrün': 'he-cken-grün', 'heidekraut': 'hei-de-kraut', 'heilkraut': 'heil-kraut', 'hirsebrei': 'hir-se-brei',
    'hirtenbrot': 'hir-ten-brot', 'hirtenstadt': 'hir-ten-stadt', 'hobelspan': 'ho-bel-span', 'holzbrücke': 'holz-brü-cke', 'holzengel': 'holz-en-gel',
    'holzgestell': 'holz-ge-stell', 'holzklein': 'holz-klein', 'holzpfahl': 'holz-pfahl', 'holzwand': 'holz-wand', 'honigernte': 'ho-nig-ern-te',
    'honigglas': 'ho-nig-glas', 'honiggläsern': 'ho-nig-glä-sern', 'huflattichblatt': 'huf-lat-tich-blatt', 'hufschmied': 'huf-schmied', 'häuschen': 'häus-chen',
    'hörnerschlitten': 'hör-ner-schlit-ten', 'höschen': 'hös-chen', 'hühnerei': 'hüh-ner-ei', 'ineinander': 'in-ei-nan-der', 'johanniskrautblüten': 'jo-han-nis-kraut-blü-ten',
    'kachelofen': 'ka-chel-o-fen', 'kastanienkette': 'kas-ta-ni-en-ket-te', 'kastanienmann': 'kas-ta-ni-en-mann', 'kastanienmännchen': 'kas-ta-ni-en-männ-chen', 'kastanienpferd': 'kas-ta-ni-en-pferd',
    'kirchenglocke': 'kir-chen-glo-cke', 'klapperstorch': 'klap-per-storch', 'klitzeklein': 'klit-ze-klein', 'kohleknöpfen': 'koh-le-knöp-fen', 'kornspeicher': 'korn-spei-cher',
    'kräuterbrot': 'kräu-ter-brot', 'kräutereier': 'kräu-ter-ei-er', 'kräuterfrau': 'kräu-ter-frau', 'kräuterspirale': 'kräu-ter-spi-ra-le', 'kuckucksuhr': 'ku-ckucks-uhr',
    'kühlschrank': 'kühl-schrank', 'lehmbackofen': 'lehm-back-o-fen', 'lehmofen': 'lehm-o-fen', 'lichtmessabend': 'licht-mess-a-bend', 'lieblingsessen': 'lieb-lings-es-sen',
    'luciabrötchen': 'lu-ci-a-bröt-chen', 'luftschlangen': 'luft-schlan-gen', 'maistrauß': 'mai-strauß', 'marktfrau': 'markt-frau', 'marmeladenglas': 'mar-me-la-den-glas',
    'marmoreier': 'mar-mor-ei-er', 'maskenwerkstatt': 'mas-ken-werk-statt', 'matthias': 'mat-thi-as', 'matthiastag': 'mat-thi-as-tag', 'mehlstaub': 'mehl-staub',
    'miteinander': 'mit-ei-nan-der', 'mohnschnecken': 'mohn-schne-cken', 'moosstumpf': 'moos-stumpf', 'morgengrauen': 'mor-gen-grau-en', 'morgenstern': 'mor-gen-stern',
    'mutbrücke': 'mut-brü-cke', 'myrrhe': 'myr-rhe', 'mühlenflegel': 'müh-len-fle-gel', 'nacktschnecke': 'nackt-schne-cke', 'nebenan': 'ne-ben-an',
    'nebeneinander': 'ne-ben-ei-nan-der', 'neuschnee': 'neu-schnee', 'nikolausabend': 'ni-ko-laus-a-bend', 'obenauf': 'o-ben-auf', 'osterbrot': 'os-ter-brot',
    'osterei': 'os-ter-ei', 'papierquadrat': 'pa-pier-qua-drat', 'papierschnipsel': 'pa-pier-schnip-sel', 'papierschnipseln': 'pa-pier-schnip-seln', 'pausenbrot': 'pau-sen-brot',
    'pferdeschlitten': 'pfer-de-schlit-ten', 'pfingstochse': 'pfingst-och-se', 'pfingstochsen': 'pfingst-och-sen', 'pfingstreise': 'pfingst-rei-se', 'pfingstrose': 'pfingst-ro-se',
    'pflanzenkraft': 'pflan-zen-kraft', 'polarstern': 'po-lar-stern', 'pusteblumen': 'pus-te-blu-men', 'quatschwort': 'quatsch-wort', 'quatschwörter': 'quatsch-wör-ter',
    'radieschen': 'ra-dies-chen', 'radieschensamen': 'ra-dies-chen-sa-men', 'ringsum': 'rings-um', 'roggenbrot': 'rog-gen-brot', 'roggenschrot': 'rog-gen-schrot',
    'rohrspatz': 'rohr-spatz', 'rosinenaugen': 'ro-si-nen-au-gen', 'rotbraunes': 'rot-brau-nes', 'rumpelstilzchen': 'rum-pel-stilz-chen', 'rührei': 'rühr-ei',
    'samtpfoten': 'samt-pfo-ten', 'sauerampfer': 'sau-er-amp-fer', 'schafpferch': 'schaf-pferch', 'schellenklang': 'schel-len-klang', 'schleiereule': 'schlei-er-eu-le',
    'schmelzwasser': 'schmelz-was-ser', 'schneespur': 'schnee-spur', 'schweifstern': 'schweif-stern', 'sechsecke': 'sechs-e-cke', 'siebenschläfer': 'sie-ben-schlä-fer',
    'silbergrau': 'sil-ber-grau', 'sommerabend': 'som-mer-a-bend', 'sommerende': 'som-mer-en-de', 'sommerobst': 'som-mer-obst', 'sonnenbrand': 'son-nen-brand',
    'sonnenglanz': 'son-nen-glanz', 'sonntagabend': 'sonn-tag-a-bend', 'spielzeugauto': 'spiel-zeug-au-to', 'steinkreis': 'stein-kreis', 'steinobst': 'stein-obst',
    'sternklar': 'stern-klar', 'sternschnuppen': 'stern-schnup-pen', 'sternschnuppennacht': 'stern-schnup-pen-nacht', 'sternschnuppennächte': 'stern-schnup-pen-näch-te', 'stockbrot': 'stock-brot',
    'tagtraum': 'tag-traum', 'taubenschlag': 'tau-ben-schlag', 'teichufer': 'teich-u-fer', 'tierstimmen': 'tier-stim-men', 'tonkrug': 'ton-krug',
    'tonstern': 'ton-stern', 'topfklein': 'topf-klein', 'trockengestell': 'tro-cken-ge-stell', 'trommelschlag': 'trom-mel-schlag', 'turmuhr': 'turm-uhr',
    'türschmuck': 'tür-schmuck', 'umarmen': 'um-ar-men', 'umzugraben': 'um-zu-gra-ben', 'unkraut': 'un-kraut', 'vergeblich': 'ver-geb-lich',
    'viereck': 'vier-eck', 'vogeleischale': 'vo-gel-ei-scha-le', 'vogelschränke': 'vo-gel-schrän-ke', 'vollkornbrot': 'voll-korn-brot', 'vorderpfoten': 'vor-der-pfo-ten',
    'wachsengel': 'wachs-en-gel', 'wachsmalstift': 'wachs-mal-stift', 'wachsmalstiften': 'wachs-mal-stif-ten', 'wachsstiften': 'wachs-stif-ten', 'walderdbeeren': 'wald-erd-bee-ren',
    'wasseramsel': 'was-ser-am-sel', 'wasserschlauch': 'was-ser-schlauch', 'wegbeschreibungen': 'weg-be-schrei-bun-gen', 'weihnachtsabend': 'weih-nachts-a-bend', 'weinbergschnecke': 'wein-berg-schne-cke',
    'weizenähren': 'wei-zen-äh-ren', 'weltall': 'welt-all', 'wiesengras': 'wie-sen-gras', 'wiesengrund': 'wie-sen-grund', 'winterabend': 'win-ter-a-bend',
    'winterabenden': 'win-ter-a-ben-den', 'wintersturm': 'win-ter-sturm', 'wintertraum': 'win-ter-traum', 'wochenende': 'wo-chen-en-de', 'zahnstocher': 'zahn-sto-cher',
    'zahnstochern': 'zahn-sto-chern', 'zapfenigel': 'zap-fen-i-gel', 'zartrosa': 'zart-ro-sa', 'zehenspitzen': 'ze-hen-spit-zen', 'zimtstern': 'zimt-stern',
    'zimtsterne': 'zimt-ster-ne', 'zufriert': 'zu-friert', 'zugbrücke': 'zug-brü-cke', 'zugefrorene': 'zu-ge-fro-re-ne', 'zugefrorener': 'zu-ge-fro-re-ner',
    'zugefrornen': 'zu-ge-fror-nen', 'zuschließen': 'zu-schlie-ßen', 'ährenkranz': 'äh-ren-kranz'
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
    if (word.indexOf('|') >= 0) {
      // Teile, die selbst noch mehrere Silben haben (Ziegen|stall), werden weiter getrennt
      return word.split('|').reduce(function (a, p) { return a.concat(p ? split(p) : []); }, []);
    }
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
