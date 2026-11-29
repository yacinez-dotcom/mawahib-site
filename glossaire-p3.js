/* Données — Glossaire, partie 3 — v1.3
   Suite de data/glossaire.js (v1.26) et de data/glossaire-p2.js (v1.84), inchangés, chargée après eux par data/manifeste.js.
   Le socle (B0) réunit les termes de toutes les parties ; un terme déjà défini dans une partie précédente est signalé et ignoré.
   v1.0 : partie créée à l’unité 82 (2026-11-28), glossaire-p2.js (v1.84) n’étant pas disponible en entier dans le dépôt ;
          10 termes de l’unité 82 (sal-01-01-07 à -11b).
   v1.1 : 4 termes de l’unité 83 (sal-01-01-12 à -15b) ; « شَكّ » et « الظُّهْرَانِ », déjà dans glossaire.js, restent dans les fiches seulement.
   v1.2 : 13 termes de l’unité 84 (sal-01-01-16 à -18b) ; « الْوَقْتُ الضَّرُورِيُّ », « عُذْر », « رِدَّة », « اِحْتِلَام », « إِنْبَات »,
          « إِغْمَاء », « حَيْض » et « نِفَاس », déjà dans glossaire.js ou glossaire-p2.js, restent dans les fiches seulement.
   v1.3 : 7 termes de l’unité 85 (sal-01-01-18c à -20) ; « مُوَسْوِس », « الْمُشْتَرِكَتَانِ », « المَاءُ المُضَاف » et « فَائِتَة », déjà définis,
          restent dans les fiches seulement.
*/
App.data.ajouterTermes([
  /* Unité 82 — sal-01-01-07 à -11b */
  { ar: "مُضَيَّق", translit: "moudayyaq", def: "Étroit : temps qui ne laisse plus de choix, l'acte devant être fait aussitôt ; opposé au temps large (مُوَسَّع)." },
  { ar: "تَصْمِيم", translit: "tasmîm", def: "Résolution ferme, décision arrêtée de faire ou de ne pas faire une chose." },
  { ar: "فَذّ", translit: "fadhdh", def: "Celui qui prie seul, sans groupe." },
  { ar: "خَوَارِج", translit: "khawârij", def: "Groupe qui tenait pour interdit de retarder la prière après le tout début de son temps ; prier à cet instant même est « de leur fait »." },
  { ar: "تَقْدِيمٌ نِسْبِيٌّ", translit: "taqdîmoun nisbiyy", def: "Priorité relative : prier tôt, mais après les surérogatoires recommandées avant la prière." },
  { ar: "تَقْدِيمٌ حَقِيقِيٌّ", translit: "taqdîmoun haqîqiyy", def: "Priorité absolue : prier dès le début du temps, sans rien avant." },
  { ar: "رُبْعُ الْقَامَةِ", translit: "roubʿou l-qâma", def: "Un quart de la hauteur de l'objet : ombre qui s'ajoute à l'ombre du déclin ; pour un homme, une coudée." },
  { ar: "إِبْرَاد", translit: "ibrâd", def: "Retarder le ẓuhr par forte chaleur pour prier quand la chaleur tombe (« entrer dans le temps de la fraîcheur »)." },
  { ar: "أَرْبَاض", translit: "arbâd", def: "Faubourgs : quartiers autour d'une ville, au-delà de ses remparts." },
  { ar: "حُرُس", translit: "hourous", def: "Les murābiṭūn : gens des postes de garde, dispersés par leur fonction ; on dit aussi haras, forme la plus connue selon al-Dasūqī." },
  /* Unité 83 — sal-01-01-12 à -15b */
  { ar: "أَرْبَابُ الضَّرُورَاتِ", translit: "arbâbou d-darourât", def: "Ceux qui ont une excuse (règles, sommeil, enfance…) : eux seuls peuvent retarder la prière jusqu'au temps de nécessité sans péché." },
  { ar: "طُمَأْنِينَة", translit: "touma'nîna", def: "Le calme : rester un instant immobile dans l'inclinaison, la prosternation et les redressements ; on en compte la durée dans la rakʿa qui fait atteindre le temps." },
  { ar: "اِقْتِدَاء", translit: "iqtidâ'", def: "Suivre un imām dans la prière." },
  { ar: "الْمُشْتَرِكَتَانِ", translit: "al-mouchtarikatân", def: "Les deux prières qui partagent un temps : le ẓuhr et le ʿaṣr, le maghrib et le ʿishāʾ." },
  /* Unité 84 — sal-01-01-16 à -18b */
  { ar: "إِثْم", translit: "ithm", def: "Péché : ce qui expose à la sanction de Dieu ; ici, retarder la prière sans excuse jusqu'au temps de nécessité." },
  { ar: "مُضَيِّع", translit: "moudayyiʿ", def: "Celui qui laisse perdre sa prière en la retardant sans excuse (Ibn Rushd)." },
  { ar: "غَيّ", translit: "ghayy", def: "Mot du verset de Maryam (59) : selon Ibn Rushd, un puits au fond de l'Enfer ; on l'explique aussi par la perte ou le mal." },
  { ar: "كُفْرٌ أَصْلِيٌّ", translit: "koufroun asliyy", def: "Mécréance d'origine : celle de qui n'a jamais été musulman, par opposition à l'apostasie." },
  { ar: "الْإِسْلَامُ يَجُبُّ مَا قَبْلَهُ", translit: "al-islâmou yajoubbou mâ qablahou", def: "« L'islam efface ce qui le précède » : le converti n'est pas tenu pour pécheur de ce qu'il a fait ou laissé avant." },
  { ar: "خِطَابُ الْكُفَّارِ بِفُرُوعِ الشَّرِيعَةِ", translit: "khitâbou l-kouffâr bi-fouroûʿi ch-charîʿa", def: "Question de savoir si les non-musulmans sont tenus, dès avant leur conversion, aux règles pratiques de la Loi (prière, jeûne…)." },
  { ar: "صِبًا", translit: "siban", def: "Enfance, état de qui n'a pas atteint la puberté ; on dit aussi ṣabâ', avec fatḥa et voyelle longue (d'après al-Ṣiḥāḥ, cité par al-Ḥaṭṭāb)." },
  { ar: "جُنُون", translit: "jounoûn", def: "Démence : perte de la raison ; celui qui en est atteint n'est pas tenu aux obligations tant qu'elle dure." },
  { ar: "نُعَاس", translit: "nouʿâs", def: "Somnolence : sommeil léger qui gagne celui qui prie ; « نَاعِس » : celui qui somnole." },
  { ar: "قِيَامُ اللَّيْلِ", translit: "qiyâmou l-layl", def: "La veille de nuit en prière surérogatoire." },
  { ar: "اِسْتِغْرَاقُ الْوَقْتِ", translit: "istighrâqou l-waqt", def: "Fait que le sommeil (ou l'excuse) dure tout le temps de la prière, jusqu'à sa sortie." },
  { ar: "غَفْلَة", translit: "ghafla", def: "Inattention, oubli : ici, ne pas se rappeler qu'on doit une prière (al-Dasūqī : « أَيْ نِسْيَانٌ »)." },
  { ar: "سُكْر", translit: "soukr", def: "Ivresse ; illicite, elle n'excuse pas le retard de la prière ; non illicite, elle est assimilée à la démence." },
  /* Unité 85 — sal-01-01-18c à -20 */
  { ar: "تَقْدِيرُ الطُّهْرِ", translit: "taqdîrou t-touhr", def: "Compter le temps de la purification (ablutions, ghousl ou tayammoum) avant celui de la rakʿa, pour savoir si la prière est due." },
  { ar: "الْعُذْرُ الْمُسْقِطُ", translit: "al-ʿoudhrou l-mousqit", def: "L'excuse qui fait tomber la prière : règles, lochies, évanouissement, démence ; non le sommeil ni l'oubli." },
  { ar: "غَيْرُ مَدْخُولٍ عَلَيْهِ", translit: "ghayrou madkhoûlin ʿalayh", def: "Non voulu d'avance : un acte qui n'était pas prévu au départ (ici, la surérogatoire née de la prière commencée) ; il échappe à la réprobation." },
  { ar: "يَسِيرُ الْفَوَائِتِ", translit: "yasîrou l-fawâ'it", def: "Le petit nombre de prières manquées, qu'on doit faire avant la prière du moment." },
  { ar: "الْحَاضِرَة", translit: "al-hâdira", def: "La prière du moment, dont le temps est en cours (par opposition à la prière manquée)." },
  { ar: "الْمُدْرَك", translit: "al-moudrak", def: "La prière « atteinte » : celle qu'on aurait encore dû si l'excuse avait cessé à ce moment ; c'est elle que l'excuse survenue fait tomber." },
  { ar: "يُعَامَلُ بِنَقِيضِ مَقْصُودِهِ", translit: "youʿâmalou bi-naqîdi maqsoûdihi", def: "« Il est traité à l'inverse de ce qu'il visait » : règle invoquée contre qui use d'un moyen licite pour échapper à une obligation." }
/* FIN-GLOSSAIRE */
]);
