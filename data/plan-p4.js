/* Données — Plan du cours, suite 4 — v1.1 — appelée par data/manifeste.js juste après data/plan-p3.js (B0 v1.5, contrat v1.20).
   Complète le plan par App.data.completerPlan. Extrait du texte lu (étape 2), jamais écrit de mémoire.
   data/plan-p3.js (v1.21, ≈ 191 Ko) est figé.
   v1.0 : le livre du jeûne. Bāb saw-01 (« بَابٌ يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ … »), 159 segments : 118 lemmes du « ص » de Mawāhib
          (t. 2, p. 379–453, Shamela 569/929–1003), dont quatre partagés (6 segments de plus), et 35 segments sans « ص », d'après
          al-Dardīr (t. 1, p. 509–541, Shamela 21604/508–540), contrôlés sur al-Kharashī (91/588–619), al-Mawwāq (21611/973–1050),
          ʿUlaysh (21614/630–684) et le Mukhtaṣar seul (11355/90–92) (unité 314, n° 1819 à 1850).
          Khalīl ne coupe pas ce bāb en fuṣūl : les sept parties sont un découpage par thème, comme pour zak-01-01 à -06.
          Bāb saw-02 (la retraite à la mosquée) : annoncé, à détailler.
   v1.1 : bāb saw-02 (« بَابٌ الِاعْتِكَافُ نَافِلَةٌ … ») détaillé, 62 segments : 34 lemmes du « ص » de Mawāhib (t. 2, p. 454–464,
          Shamela 569/1004–1014) et 28 segments sans « ص », d'après al-Dardīr (t. 1, p. 541–552, Shamela 21604/540–551), contrôlés
          sur al-Kharashī (91/620–633), al-Mawwāq (21611/1051–1067), ʿUlaysh (21614/685–707) et le Mukhtaṣar seul (11355/93–94)
          (unité 340, n° 1909 à 1928). Quatre parties, découpées par thème : Khalīl ne coupe pas ce bāb en fuṣūl. */
App.data.completerPlan({
  kutub: [
    {
      id: "saw",
      titre: "Le livre du jeûne",
      titre_ar: "كِتَابُ الصِّيَامِ",
      abwab: [
        {
          id: "saw-01",
          titre: "Le jeûne",
          titre_ar: "بَابٌ يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ",
          fusul: [
            /* saw-01-01 — t. 2, p. 379–396 (569/929–946) — 27 lemmes du « ص » (1 de plus par partage), 0 segments sans « ص » */
            {
              id: "saw-01-01",
              titre: "Comment on sait que le ramadan commence",
              titre_ar: "ثُبُوتُ رَمَضَانَ",
              masail: [
                { id: "saw-01-01-01", titre: "Le ramadan commence quand le mois d'avant, chaʿbân, a eu ses trente jours", titre_ar: "يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ" }, /* t. 2, p. 379 */
                { id: "saw-01-01-02", titre: "Ou quand deux témoins dignes de confiance ont vu la lune", titre_ar: "أَوْ بِرُؤْيَةِ عَدْلَيْنِ" }, /* t. 2, p. 381 */
                { id: "saw-01-01-03", titre: "Même si le ciel était clair, dans une grande ville", titre_ar: "وَلَوْ بِصَحْوٍ بِمِصْرٍ" }, /* t. 2, p. 383 */
                { id: "saw-01-01-04", titre: "Mais trente jours après, le ciel est clair et personne ne voit la lune : on ne croit plus les deux témoins", titre_ar: "فَإِنْ لَمْ يُرَ بَعْدَ ثَلَاثِينَ صَحْوًا كُذِّبَا" }, /* t. 2, p. 383 (n° 1819) */
                { id: "saw-01-01-05", titre: "Ou quand un grand nombre de personnes l'ont vue", titre_ar: "أَوْ مُسْتَفِيضَةٍ" }, /* t. 2, p. 383 (n° 1820) */
                { id: "saw-01-01-06", titre: "La nouvelle, bien transmise, vaut pour tous les pays", titre_ar: "وَعَمَّ إنْ نُقِلَ بِهِمَا عَنْهُمَا" }, /* t. 2, p. 384 (n° 1819) */
                { id: "saw-01-01-07", titre: "Une seule personne qui a vu la lune ne suffit pas", titre_ar: "لَا بِمُنْفَرِدٍ" }, /* t. 2, p. 384 */
                { id: "saw-01-01-08", titre: "Sauf pour les siens, et là où personne ne s'occupe de guetter la lune", titre_ar: "إلَّا كَأَهْلِهِ وَمَنْ لَا اعْتِنَاءَ لَهُمْ بِأَمْرِهِ" }, /* t. 2, p. 385 */
                { id: "saw-01-01-09", titre: "Celui qui a vu la lune doit le signaler à l'autorité", titre_ar: "وَعَلَى عَدْلٍ أَوْ مَرْجُوٍّ رَفْعُ رُؤْيَتِهِ" }, /* t. 2, p. 386 */
                { id: "saw-01-01-10", titre: "Même celui dont on n'accepterait pas le témoignage ?", titre_ar: "وَالْمُخْتَارُ وَغَيْرِهِمَا" }, /* t. 2, p. 387 (n° 1821) */
                { id: "saw-01-01-11", titre: "Ils ont vu la lune et n'ont pas jeûné : ils rattrapent et expient ; s'ils se croyaient dispensés, deux lectures", titre_ar: "وَإِنْ أَفْطَرُوا فَالْقَضَاءُ وَالْكَفَّارَةُ إلَّا بِتَأْوِيلٍ فَتَأْوِيلَانِ" }, /* t. 2, p. 387 */
                { id: "saw-01-01-12", titre: "Le calcul des astres ne suffit pas", titre_ar: "لَا بِمُنَجِّمٍ" }, /* t. 2, p. 387 */
                { id: "saw-01-01-13", titre: "Voir seul la lune de la fin du ramadan : on ne mange pas devant les autres, sauf avec une excuse", titre_ar: "وَلَا يُفْطِرُ مُنْفَرِدٌ بِشَوَّالٍ وَلَوْ أَمِنَ الظُّهُورَ إلَّا بِمُبِيحٍ" }, /* t. 2, p. 389 */
                { id: "saw-01-01-14", titre: "Un témoin au début du mois, un autre à la fin : peut-on réunir leurs témoignages ?", titre_ar: "وَفِي تَلْفِيقِ شَاهِدٍ أَوَّلَهُ لِآخَرَ آخِرَهُ" }, /* t. 2, p. 391 (n° 1822) */
                { id: "saw-01-01-14b", titre: "Un juge d'une autre école décide sur la parole d'un seul témoin : doit-on jeûner ?", titre_ar: "وَلُزُومِهِ بِحُكْمِ الْمُخَالِفِ بِشَاهِدٍ تَرَدُّدٌ" }, /* même « ص » que 14 */
                { id: "saw-01-01-15", titre: "La lune vue en plein jour compte pour la nuit qui vient", titre_ar: "وَرُؤْيَتُهُ نَهَارًا لِلْقَابِلَةِ" }, /* t. 2, p. 392 */
                { id: "saw-01-01-16", titre: "On apprend en pleine journée que c'est le ramadan : on cesse de manger", titre_ar: "وَإِنْ ثَبَتَ نَهَارًا أَمْسَكَ وَإِلَّا كَفَّرَ إنْ انْتَهَكَ" }, /* t. 2, p. 392 (n° 1823) */
                { id: "saw-01-01-17", titre: "Le « jour du doute » : le lendemain d'une nuit couverte où l'on n'a pas vu la lune", titre_ar: "وَإِنْ غَيَّمَتْ وَلَمْ يُرَ فَصَبِيحَتُهُ يَوْمُ الشَّكِّ" }, /* t. 2, p. 392 (n° 1824) */
                { id: "saw-01-01-18", titre: "On peut jeûner ce jour-là si l'on en a l'habitude", titre_ar: "وَصِيمَ عَادَةً" }, /* t. 2, p. 393 */
                { id: "saw-01-01-19", titre: "Ou comme jeûne volontaire", titre_ar: "وَتَطَوُّعًا" }, /* t. 2, p. 393 */
                { id: "saw-01-01-20", titre: "Ou pour rattraper un jour, ou pour une expiation", titre_ar: "وَقَضَاءً وَكَفَّارَةً" }, /* t. 2, p. 393 ; « ص » : « وَقَضَاءً » seulement */
                { id: "saw-01-01-21", titre: "Ou si l'on avait promis un jour qui tombe justement là", titre_ar: "وَلِنَذْرٍ صَادَفَ" }, /* t. 2, p. 393 (n° 1825) */
                { id: "saw-01-01-22", titre: "Mais non « par précaution »", titre_ar: "لَا احْتِيَاطًا" }, /* t. 2, p. 393 */
                { id: "saw-01-01-23", titre: "Le jour du doute, il est recommandé d'attendre un peu avant de manger, le temps d'être sûr", titre_ar: "وَنُدِبَ إمْسَاكُهُ لِيَتَحَقَّقَ" }, /* t. 2, p. 394 */
                { id: "saw-01-01-24", titre: "Mais non d'attendre que l'on vérifie qui sont les deux témoins", titre_ar: "لَا لِتَزْكِيَةِ شَاهِدَيْنِ" }, /* t. 2, p. 394 */
                { id: "saw-01-01-25", titre: "Ni de cesser de manger quand l'excuse prend fin dans la journée", titre_ar: "أَوْ زَوَالِ عُذْرٍ مُبَاحٍ لَهُ الْفِطْرُ مَعَ الْعِلْمِ بِرَمَضَانَ" }, /* t. 2, p. 395 (n° 1826) */
                { id: "saw-01-01-26", titre: "Comme celui que la faim ou la soif a forcé à rompre", titre_ar: "كَمُضْطَرٍّ" }, /* t. 2, p. 395 */
                { id: "saw-01-01-27", titre: "Le voyageur qui rentre en journée peut s'unir à son épouse, si elle vient de finir ses règles", titre_ar: "فَلِقَادِمٍ وَطْءُ زَوْجَةٍ طَهُرَتْ" } /* t. 2, p. 396 */
              ]
            },
            /* saw-01-02 — t. 2, p. 396–417 (569/946–967) — 18 lemmes du « ص » (2 de plus par partage), 2 segments sans « ص » */
            {
              id: "saw-01-02",
              titre: "Ce qui est recommandé et ce qui est déconseillé au jeûneur",
              titre_ar: "مَا يُنْدَبُ لِلصَّائِمِ وَمَا يُكْرَهُ",
              masail: [
                { id: "saw-01-02-01", titre: "Retenir sa langue", titre_ar: "وَكَفُّ لِسَانٍ" }, /* t. 2, p. 396 */
                { id: "saw-01-02-02", titre: "Rompre le jeûne sans tarder, et prendre le repas de la nuit le plus tard possible", titre_ar: "وَتَعْجِيلُ فِطْرٍ وَتَأْخِيرُ سُحُورٍ" }, /* t. 2, p. 397 */
                { id: "saw-01-02-03", titre: "Jeûner le ramadan même en voyage", titre_ar: "وَصَوْمٌ بِسَفَرٍ وَإِنْ عَلِمَ دُخُولَهُ بَعْدَ الْفَجْرِ" }, /* t. 2, p. 401 */
                { id: "saw-01-02-04", titre: "Jeûner le jour de ʿArafa, si l'on n'est pas en pèlerinage", titre_ar: "وَصَوْمُ عَرَفَةَ إنْ لَمْ يَحُجَّ" }, /* t. 2, p. 401 */
                { id: "saw-01-02-05", titre: "Et les premiers jours du mois du pèlerinage", titre_ar: "وَعَشْرُ ذِي الْحِجَّةِ" }, /* t. 2, p. 402 (n° 1827) */
                { id: "saw-01-02-06", titre: "Et ʿAchoura, le dixième jour de mouharram", titre_ar: "وَعَاشُورَاءُ" }, /* t. 2, p. 403 (n° 1827) */
                { id: "saw-01-02-07", titre: "Et la veille, le neuvième", titre_ar: "وَتَاسُوعَاءُ" }, /* t. 2, p. 406 (n° 1827) */
                { id: "saw-01-02-08", titre: "Et les mois de mouharram, de rajab et de chaʿbân", titre_ar: "وَالْمُحَرَّمُ وَرَجَبٌ وَشَعْبَانُ" }, /* t. 2, p. 407 (n° 1827) */
                { id: "saw-01-02-09", titre: "Celui qui devient musulman en pleine journée : s'abstenir jusqu'au soir, puis rattraper ce jour", titre_ar: "وَإِمْسَاكُ بَقِيَّةِ الْيَوْمِ لِمَنْ أَسْلَمَ وَقَضَاؤُهُ" }, /* t. 2, p. 413 */
                { id: "saw-01-02-10", titre: "Rattraper sans tarder", titre_ar: "وَتَعْجِيلُ الْقَضَاءِ" }, /* t. 2, p. 413 */
                { id: "saw-01-02-10b", titre: "Et à la suite, comme tout jeûne que l'on a le droit d'espacer", titre_ar: "وَتَتَابُعُهُ كَكُلِّ صَوْمٍ لَمْ يَلْزَمْ تَتَابُعُهُ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 516 */
                { id: "saw-01-02-11", titre: "Le pèlerin fait d'abord les jeûnes dus pour le pèlerinage, s'il a le temps", titre_ar: "وَبَدْءٌ بِكَصَوْمِ تَمَتُّعٍ إنْ لَمْ يَضِقْ الْوَقْتُ" }, /* t. 2, p. 413 (n° 1828) */
                { id: "saw-01-02-12", titre: "Celui que l'âge ou la soif empêche toujours de jeûner : nourrir un pauvre par jour", titre_ar: "وَفِدْيَةٌ لِهَرِمٍ وَعَطِشٍ" }, /* t. 2, p. 414 */
                { id: "saw-01-02-13", titre: "Jeûner trois jours chaque mois", titre_ar: "وَصَوْمُ ثَلَاثَةٍ مِنْ كُلِّ شَهْرٍ" }, /* t. 2, p. 414 ; « ص » : « وَصِيَامُ » */
                { id: "saw-01-02-13b", titre: "Mais il est déconseillé de choisir exprès les trois « jours blancs », au milieu du mois", titre_ar: "وَكُرِهَ كَوْنُهَا الْبِيضَ" }, /* même « ص » que 13 ; « ص » : « وَكَرِهَ » (n° 1829) */
                { id: "saw-01-02-13c", titre: "Et les six jours de chawwâl, dans certains cas", titre_ar: "كَسِتَّةٍ مِنْ شَوَّالٍ" }, /* même « ص » que 13 */
                { id: "saw-01-02-14", titre: "Il est déconseillé de goûter un plat ou de mâcher, même en recrachant", titre_ar: "وَذَوْقُ مِلْحٍ وَعِلْكٍ ثُمَّ يَمُجُّهُ" }, /* t. 2, p. 415 */
                { id: "saw-01-02-15", titre: "Et de se soigner les dents dans la journée, sauf si attendre fait du tort", titre_ar: "وَمُدَاوَاةُ حَفَرٍ زَمَنَهُ إلَّا لِخَوْفِ ضَرَرٍ" }, /* t. 2, p. 415 ; « ص » : sans « إلَّا لِخَوْفِ ضَرَرٍ » (n° 1830) */
                { id: "saw-01-02-15b", titre: "Et de promettre un jeûne qui revient sans cesse, comme tous les jeudis", titre_ar: "وَنَذْرُ يَوْمٍ مُكَرَّرٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 517 (n° 1831) */
                { id: "saw-01-02-16", titre: "Et les gestes de désir, comme le baiser ; interdits si l'on n'est pas sûr de se maîtriser", titre_ar: "وَمُقَدِّمَةُ جِمَاعٍ كَقُبْلَةٍ وَفِكْرٍ إنْ عُلِمَتْ السَّلَامَةُ وَإِلَّا حَرُمَتْ" }, /* t. 2, p. 416 */
                { id: "saw-01-02-17", titre: "Et la saignée pour un malade", titre_ar: "وَحِجَامَةُ مَرِيضٍ فَقَطْ" }, /* t. 2, p. 416 */
                { id: "saw-01-02-18", titre: "Et de jeûner en plus quand on doit encore un vœu ou un rattrapage", titre_ar: "وَتَطَوُّعٌ قَبْلَ نَذْرٍ أَوْ قَضَاءٍ" } /* t. 2, p. 417 */
              ]
            },
            /* saw-01-03 — t. 2, p. 417–426 (569/967–976) — 19 lemmes du « ص » (2 de plus par partage), 5 segments sans « ص » */
            {
              id: "saw-01-03",
              titre: "Ce qui rend le jeûne valable : le mois, l'intention, et ce dont on s'abstient",
              titre_ar: "شُرُوطُ صِحَّةِ الصَّوْمِ",
              masail: [
                { id: "saw-01-03-01", titre: "Celui qui ne peut rien savoir de la lune, comme un prisonnier, compte des mois de trente jours", titre_ar: "وَمَنْ لَا يُمْكِنُهُ رُؤْيَةٌ وَلَا غَيْرُهَا كَأَسِيرٍ كَمَّلَ الشُّهُورَ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 519 */
                { id: "saw-01-03-01b", titre: "S'il ne sait plus quel mois on est, il jeûne celui qu'il croit être le ramadan", titre_ar: "وَإِنْ الْتَبَسَتْ وَظَنَّ شَهْرًا صَامَهُ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 519 */
                { id: "saw-01-03-02", titre: "Et s'il n'en a aucune idée, il en choisit un", titre_ar: "وَإِلَّا تَخَيَّرَ" }, /* t. 2, p. 417 */
                { id: "saw-01-03-02b", titre: "Il découvre ensuite son erreur : un mois d'après compte, un mois d'avant ne compte pas", titre_ar: "وَأَجْزَأَ مَا بَعْدَهُ بِالْعَدَدِ لَا قَبْلَهُ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 519 */
                { id: "saw-01-03-03", titre: "Il ne le saura jamais : son jeûne ne suffit pas, selon Khalīl", titre_ar: "أَوْ بَقِيَ عَلَى شَكِّهِ" }, /* t. 2, p. 418 */
                { id: "saw-01-03-04", titre: "Il se trouve qu'il est tombé juste : les savants hésitent", titre_ar: "وَفِي مُصَادَفَتِهِ تَرَدُّدٌ" }, /* t. 2, p. 418 */
                { id: "saw-01-03-05", titre: "Il faut avoir l'intention de jeûner, la nuit ou au moment même de l'aube", titre_ar: "وَصِحَّتُهُ مُطْلَقًا بِنِيَّةٍ مُبَيَّتَةٍ أَوْ مَعَ الْفَجْرِ" }, /* t. 2, p. 418 */
                { id: "saw-01-03-06", titre: "Une seule intention suffit pour des jours qui doivent se suivre, comme le ramadan", titre_ar: "وَكَفَتْ نِيَّةٌ لِمَا يَجِبُ تَتَابُعُهُ" }, /* t. 2, p. 419 */
                { id: "saw-01-03-07", titre: "Mais non pour des jours que l'on fait se suivre par choix, ni pour un jour fixe", titre_ar: "لَا مَسْرُودٍ وَيَوْمٍ مُعَيَّنٍ وَرُوِيَتْ عَلَى الِاكْتِفَاءِ فِيهِمَا" }, /* t. 2, p. 419 (n° 1832) */
                { id: "saw-01-03-08", titre: "Ni après une interruption, comme une maladie ou un voyage", titre_ar: "لَا إنْ انْقَطَعَ تَتَابُعُهُ بِكَمَرَضٍ أَوْ سَفَرٍ" }, /* t. 2, p. 420 ; « ص » : « بِمَرَضٍ » (n° 1833) */
                { id: "saw-01-03-09", titre: "Les règles empêchent de jeûner", titre_ar: "وَبِنَقَاءٍ" }, /* t. 2, p. 421 */
                { id: "saw-01-03-10", titre: "Elles finissent juste avant l'aube : on doit jeûner ce jour-là", titre_ar: "وَوَجَبَ إنْ طَهُرَتْ قَبْلَ الْفَجْرِ وَإِنْ لَحْظَةً" }, /* t. 2, p. 421 */
                { id: "saw-01-03-10b", titre: "Avant ou après l'aube ? Dans le doute, elle jeûne et rattrape", titre_ar: "وَمَعَ الْقَضَاءِ إنْ شَكَّتْ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 522 */
                { id: "saw-01-03-11", titre: "Il faut avoir sa raison ; celui qui l'a perdue rattrape, même après des années", titre_ar: "وَبِعَقْلٍ وَإِنْ جُنَّ وَلَوْ سِنِينَ كَثِيرَةً" }, /* t. 2, p. 422 ; « ص » : sans « وَبِعَقْلٍ » */
                { id: "saw-01-03-12", titre: "Celui qui perd connaissance presque toute la journée, ou à l'heure de l'aube, la rattrape", titre_ar: "أَوْ أُغْمِيَ يَوْمًا أَوْ جُلَّهُ أَوْ أَقَلَّهُ وَلَمْ يَسْلَمْ أَوَّلَهُ فَالْقَضَاءُ" }, /* t. 2, p. 422 ; « ص » : « أَوْ جُلَّهُ … أَوَّلَهُ » */
                { id: "saw-01-03-13", titre: "Mais non celui qui était conscient à l'aube et l'a perdue la moitié du jour", titre_ar: "لَا إنْ سَلِمَ وَلَوْ نِصْفَهُ" }, /* t. 2, p. 422 */
                { id: "saw-01-03-14", titre: "Il faut s'abstenir de rapports", titre_ar: "وَبِتَرْكِ جِمَاعٍ" }, /* t. 2, p. 422 */
                { id: "saw-01-03-14b", titre: "Et de tout ce qui provoque un écoulement de désir", titre_ar: "وَإِخْرَاجِ مَنِيٍّ وَمَذْيٍ" }, /* même « ص » que 14 */
                { id: "saw-01-03-14c", titre: "Et de se faire vomir", titre_ar: "وَقَيْءٍ" }, /* même « ص » que 14 */
                { id: "saw-01-03-15", titre: "Rien ne doit atteindre l'estomac, nourriture ou autre chose", titre_ar: "وَإِيصَالِ مُتَحَلِّلٍ أَوْ غَيْرِهِ عَلَى الْمُخْتَارِ لِمَعِدَةٍ" }, /* t. 2, p. 424 ; « ص » : « لِمَعِدَتِهِ » (n° 1834) */
                { id: "saw-01-03-16", titre: "Même par un lavement liquide", titre_ar: "بِحُقْنَةٍ بِمَائِعٍ" }, /* t. 2, p. 424 */
                { id: "saw-01-03-17", titre: "Ni atteindre la gorge", titre_ar: "أَوْ حَلْقٍ" }, /* t. 2, p. 425 */
                { id: "saw-01-03-18", titre: "Même en passant par le nez, l'oreille ou l'œil", titre_ar: "وَإِنْ مِنْ أَنْفٍ وَأُذُنٍ وَعَيْنٍ" }, /* t. 2, p. 425 */
                { id: "saw-01-03-19", titre: "La fumée que l'on respire compte aussi", titre_ar: "وَبَخُورٍ" }, /* t. 2, p. 425 */
                { id: "saw-01-03-19b", titre: "Et ce que l'on ravale alors qu'on pouvait le cracher", titre_ar: "وَقَيْءٍ وَبَلْغَمٍ أَمْكَنَ طَرْحُهُ مُطْلَقًا" }, /* sans « ص » ; al-Dardīr, t. 1, p. 525 */
                { id: "saw-01-03-20", titre: "Et l'eau avalée sans le vouloir en se rinçant la bouche, ou en se brossant les dents", titre_ar: "أَوْ غَالِبٍ مِنْ مَضْمَضَةٍ أَوْ سِوَاكٍ" } /* t. 2, p. 426 ; « ص » : « وَغَالِبٍ » (n° 1835) */
              ]
            },
            /* saw-01-04 — t. 2, p. 427–437 (569/977–987) — 18 lemmes du « ص » (1 de plus par partage), 8 segments sans « ص » */
            {
              id: "saw-01-04",
              titre: "Quand on doit rattraper, et quand on doit aussi expier",
              titre_ar: "الْقَضَاءُ وَالْكَفَّارَةُ",
              masail: [
                { id: "saw-01-04-01", titre: "Un jeûne obligatoire rompu se rattrape toujours", titre_ar: "وَقَضَى فِي الْفَرْضِ مُطْلَقًا" }, /* t. 2, p. 427 */
                { id: "saw-01-04-02", titre: "Même si l'on a été forcé, ou si l'on dormait", titre_ar: "وَإِنْ بِصَبٍّ فِي حَلْقِهِ نَائِمًا كَمُجَامَعَةِ نَائِمَةٍ" }, /* t. 2, p. 427 */
                { id: "saw-01-04-03", titre: "Même si l'on a mangé sans être sûr que l'aube n'était pas levée", titre_ar: "وَكَأَكْلِهِ شَاكًّا فِي الْفَجْرِ" }, /* t. 2, p. 427 */
                { id: "saw-01-04-03b", titre: "Ou si le doute est venu après", titre_ar: "أَوْ طَرَأَ الشَّكُّ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 526 */
                { id: "saw-01-04-03c", titre: "Celui qui ne regarde pas l'heure lui-même suit quelqu'un de sûr ; sinon, il prend ses précautions", titre_ar: "وَمَنْ لَمْ يَنْظُرْ دَلِيلَهُ اقْتَدَى بِالْمُسْتَدِلِّ وَإِلَّا احْتَاطَ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 526 */
                { id: "saw-01-04-04", titre: "Sauf un jour promis par vœu et manqué pour maladie ou pour des règles ; l'oubli est discuté", titre_ar: "إلَّا الْمُعَيَّنَ لِمَرَضٍ أَوْ حَيْضٍ أَوْ نِسْيَانٍ" }, /* t. 2, p. 428 */
                { id: "saw-01-04-05", titre: "Un jeûne volontaire se rattrape si on l'a rompu exprès, sans raison valable", titre_ar: "وَفِي النَّفْلِ بِالْعَمْدِ الْحَرَامِ" }, /* t. 2, p. 430 */
                { id: "saw-01-04-06", titre: "Même si quelqu'un a juré de divorcer si l'on ne mangeait pas", titre_ar: "وَلَوْ بِطَلَاقِ بَتٍّ" }, /* t. 2, p. 430 ; « ص » : « بِطَلَاقٍ بَتَّ » (n° 1836) */
                { id: "saw-01-04-06b", titre: "Mais non si un père ou une mère le demande, par affection", titre_ar: "إلَّا لِوَجْهٍ كَوَالِدٍ وَشَيْخٍ وَإِنْ لَمْ يَحْلِفَا" }, /* même « ص » que 06 ; « ص » : sans « إلَّا لِوَجْهٍ » */
                { id: "saw-01-04-07", titre: "On expie si l'on a rompu exprès, sans excuse sérieuse", titre_ar: "وَكَفَّرَ إنْ تَعَمَّدَ بِلَا تَأْوِيلٍ قَرِيبٍ" }, /* t. 2, p. 431 ; « ص » : jusqu'à « تَعَمَّدَ » */
                { id: "saw-01-04-08", titre: "Et si l'on savait que c'était interdit", titre_ar: "وَجَهْلٍ" }, /* t. 2, p. 431 */
                { id: "saw-01-04-09", titre: "Seulement pendant le ramadan", titre_ar: "فِي رَمَضَانَ فَقَطْ" }, /* t. 2, p. 432 */
                { id: "saw-01-04-10", titre: "Par des rapports", titre_ar: "جِمَاعًا" }, /* t. 2, p. 433 */
                { id: "saw-01-04-11", titre: "Ou en décidant, en pleine journée, de ne plus jeûner", titre_ar: "أَوْ رَفْعَ نِيَّةٍ نَهَارًا" }, /* t. 2, p. 433 ; « ص » : « رَفْعُ » (n° 1837) */
                { id: "saw-01-04-12", titre: "Ou en mangeant ou en buvant, par la bouche", titre_ar: "أَوْ أَكْلًا أَوْ شُرْبًا بِفَمٍ فَقَطْ" }, /* t. 2, p. 434 ; « ص » : sans « بِفَمٍ فَقَطْ » */
                { id: "saw-01-04-12b", titre: "Même en avalant l'écorce qui sert à se frotter les dents", titre_ar: "وَإِنْ بِاسْتِيَاكٍ بِجَوْزَاءَ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 528 */
                { id: "saw-01-04-12c", titre: "Ou en provoquant le plaisir, même en y pensant longtemps, selon son habitude", titre_ar: "أَوْ مَنِيًّا وَإِنْ بِإِدَامَةِ فِكْرٍ إلَّا أَنْ يُخَالِفَ عَادَتَهُ عَلَى الْمُخْتَارِ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 529 */
                { id: "saw-01-04-12d", titre: "Et si un seul regard a suffi ? Deux lectures", titre_ar: "وَإِنْ أَمْنَى بِتَعَمُّدِ نَظْرَةٍ فَتَأْوِيلَانِ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 529 */
                { id: "saw-01-04-13", titre: "Expier, c'est nourrir soixante pauvres", titre_ar: "بِإِطْعَامِ سِتِّينَ مِسْكِينًا" }, /* t. 2, p. 434 */
                { id: "saw-01-04-14", titre: "Une mesure (moudd) pour chacun", titre_ar: "لِكُلٍّ مُدٌّ" }, /* t. 2, p. 435 ; « ص » : « لِكُلِّ مُدٍّ » (n° 1838) */
                { id: "saw-01-04-15", titre: "C'est le meilleur des trois choix", titre_ar: "وَهُوَ الْأَفْضَلُ" }, /* t. 2, p. 435 */
                { id: "saw-01-04-15b", titre: "Ou jeûner deux mois de suite, ou libérer un esclave (le dernier choix relève du droit ancien)", titre_ar: "أَوْ صِيَامِ شَهْرَيْنِ أَوْ عِتْقِ رَقَبَةٍ كَالظِّهَارِ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 530 */
                { id: "saw-01-04-16", titre: "L'homme expie pour l'épouse qu'il a forcée, et pour son esclave (droit ancien)", titre_ar: "وَعَنْ أَمَةٍ وَطِئَهَا أَوْ زَوْجَةٍ أَكْرَهَهَا" }, /* t. 2, p. 436 */
                { id: "saw-01-04-16b", titre: "À sa place, il ne peut pas jeûner", titre_ar: "نِيَابَةً فَلَا يَصُومُ وَلَا يَعْتِقُ عَنْ أَمَتِهِ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 530 */
                { id: "saw-01-04-16c", titre: "S'il n'a pas de quoi, elle expie elle-même, puis il la rembourse", titre_ar: "وَإِنْ أَعْسَرَ كَفَّرَتْ وَرَجَعَتْ إنْ لَمْ تَصُمْ بِالْأَقَلِّ مِنْ الرَّقَبَةِ وَكَيْلِ الطَّعَامِ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 530–531 */
                { id: "saw-01-04-17", titre: "S'il l'a forcée à un baiser qui a eu le même effet : deux lectures", titre_ar: "وَفِي تَكْفِيرِهِ عَنْهَا إنْ أَكْرَهَهَا عَلَى الْقُبْلَةِ حَتَّى أَنْزَلَا تَأْوِيلَانِ" }, /* t. 2, p. 437 */
                { id: "saw-01-04-18", titre: "Celui qui force un homme à avoir des rapports : expie-t-il pour lui ? Deux avis", titre_ar: "وَفِي تَكْفِيرِ مُكْرِهِ رَجُلٍ لِيُجَامِعَ قَوْلَانِ" } /* t. 2, p. 437 */
              ]
            },
            /* saw-01-05 — t. 2, p. 437–441 (569/987–991) — 15 lemmes du « ص », 4 segments sans « ص » */
            {
              id: "saw-01-05",
              titre: "Ceux qui se sont crus autorisés à rompre ; ce qui n'oblige pas à rattraper",
              titre_ar: "التَّأْوِيلُ الْقَرِيبُ وَالْبَعِيدُ",
              masail: [
                { id: "saw-01-05-01", titre: "Pas d'expiation pour celui qui a mangé par oubli, puis s'est cru libre de continuer", titre_ar: "لَا إنْ أَفْطَرَ نَاسِيًا" }, /* t. 2, p. 437 */
                { id: "saw-01-05-02", titre: "Ni pour celui qui ne s'est lavé qu'après l'aube, et a cru son jeûne perdu", titre_ar: "أَوْ لَمْ يَغْتَسِلْ إلَّا بَعْدَ الْفَجْرِ" }, /* t. 2, p. 437 */
                { id: "saw-01-05-03", titre: "Ni pour celui qui a mangé tout près de l'aube", titre_ar: "أَوْ تَسَحَّرَ قُرْبَهُ" }, /* t. 2, p. 437 */
                { id: "saw-01-05-04", titre: "Ni pour le voyageur rentré dans la nuit", titre_ar: "أَوْ قَدِمَ لَيْلًا" }, /* t. 2, p. 438 */
                { id: "saw-01-05-05", titre: "Ni pour celui dont le voyage était trop court", titre_ar: "أَوْ سَافَرَ دُونَ الْقَصْرِ" }, /* t. 2, p. 438 */
                { id: "saw-01-05-06", titre: "Ni pour celui qui a vu en plein jour la lune de la fête", titre_ar: "أَوْ رَأَى شَوَّالًا نَهَارًا" }, /* t. 2, p. 438 */
                { id: "saw-01-05-07", titre: "À condition d'avoir vraiment cru que c'était permis", titre_ar: "فَظَنُّوا الْإِبَاحَةَ" }, /* t. 2, p. 438 */
                { id: "saw-01-05-08", titre: "Une excuse qui ne repose sur rien ne dispense pas d'expier", titre_ar: "بِخِلَافِ بَعِيدِ التَّأْوِيلِ" }, /* t. 2, p. 438 ; « ص » : « بِخِلَافٍ » (n° 1839) */
                { id: "saw-01-05-09", titre: "Comme celui qui a vu la lune et que l'on n'a pas cru", titre_ar: "كَرَاءٍ وَلَمْ يُقْبَلْ" }, /* t. 2, p. 438 (n° 1840) */
                { id: "saw-01-05-10", titre: "Ou qui mange parce qu'il attend sa fièvre, ou ses règles, même si elles viennent ensuite", titre_ar: "لِحُمَّى ثُمَّ حُمَّ أَوْ لِحَيْضٍ ثُمَّ حَصَلَ" }, /* t. 2, p. 439 */
                { id: "saw-01-05-11", titre: "Ou parce qu'on lui a fait une saignée : un cas discuté", titre_ar: "أَوْ حِجَامَةٍ" }, /* t. 2, p. 439 */
                { id: "saw-01-05-11b", titre: "Ou parce qu'il a dit du mal d'un absent", titre_ar: "أَوْ غِيبَةٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 532 */
                { id: "saw-01-05-12", titre: "Celui qui expie pour lui-même rattrape aussi le jour", titre_ar: "وَلَزِمَ مَعَهَا الْقَضَاءُ إنْ كَانَتْ لَهُ" }, /* t. 2, p. 440 */
                { id: "saw-01-05-13", titre: "Ce qui obligerait à expier en ramadan oblige à rattraper un jeûne volontaire", titre_ar: "وَالْقَضَاءُ فِي التَّطَوُّعِ بِمُوجِبِهَا" }, /* t. 2, p. 440 */
                { id: "saw-01-05-14", titre: "Rien à rattraper pour un vomissement, une mouche ou une poussière que l'on n'a pas pu éviter", titre_ar: "وَلَا قَضَاءَ فِي غَالِبِ قَيْءٍ أَوْ ذُبَابٍ أَوْ غُبَارِ طَرِيقٍ أَوْ دَقِيقٍ أَوْ كَيْلٍ أَوْ جِبْسٍ لِصَانِعِهِ" }, /* t. 2, p. 441 ; « ص » : « وَذُبَابٍ وَغُبَارِ » (n° 1841) */
                { id: "saw-01-05-15", titre: "Ni pour un produit introduit dans la verge", titre_ar: "وَحُقْنَةٍ مِنْ إحْلِيلٍ" }, /* t. 2, p. 441 ; « ص » : « فِي إحْلِيلٍ » (n° 1842) */
                { id: "saw-01-05-15b", titre: "Ni pour un soin sur une plaie profonde du ventre", titre_ar: "أَوْ دَهْنِ جَائِفَةٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 533 */
                { id: "saw-01-05-15c", titre: "Ni pour des écoulements que l'on ne maîtrise pas", titre_ar: "وَمَنِيٍّ مُسْتَنْكِحٍ أَوْ مَذْيٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 533 */
                { id: "saw-01-05-15d", titre: "Ni pour celui qui s'arrête à l'instant où l'aube se lève", titre_ar: "وَنَزْعِ مَأْكُولٍ أَوْ مَشْرُوبٍ أَوْ فَرْجٍ طُلُوعَ الْفَجْرِ" } /* sans « ص » ; al-Dardīr, t. 1, p. 533 */
              ]
            },
            /* saw-01-06 — t. 2, p. 442–450 (569/992–1000) — 12 lemmes du « ص », 11 segments sans « ص » */
            {
              id: "saw-01-06",
              titre: "Ce qui est permis : le voyage, la maladie ; puis le rattrapage",
              titre_ar: "مَا يَجُوزُ لِلصَّائِمِ",
              masail: [
                { id: "saw-01-06-01", titre: "On peut se frotter les dents toute la journée", titre_ar: "وَجَازَ سِوَاكٌ كُلَّ النَّهَارِ" }, /* t. 2, p. 442 */
                { id: "saw-01-06-02", titre: "Et se rincer la bouche quand on a soif", titre_ar: "وَمَضْمَضَةٌ لِعَطَشٍ" }, /* t. 2, p. 442 */
                { id: "saw-01-06-02b", titre: "Et se réveiller sans s'être lavé après des rapports", titre_ar: "وَإِصْبَاحٌ بِجَنَابَةٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 534 */
                { id: "saw-01-06-03", titre: "Et jeûner toute l'année", titre_ar: "وَصَوْمُ دَهْرٍ" }, /* t. 2, p. 443 */
                { id: "saw-01-06-03b", titre: "Et le seul jour du vendredi", titre_ar: "وَجُمُعَةٍ فَقَطْ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 534 */
                { id: "saw-01-06-04", titre: "Et ne pas jeûner pendant un long voyage", titre_ar: "وَفِطْرٌ بِسَفَرِ قَصْرٍ" }, /* t. 2, p. 443 */
                { id: "saw-01-06-05", titre: "À condition de partir avant l'aube, et de n'avoir pas décidé de jeûner en route", titre_ar: "شَرَعَ فِيهِ قَبْلَ الْفَجْرِ وَلَمْ يَنْوِهِ فِيهِ" }, /* t. 2, p. 444 */
                { id: "saw-01-06-06", titre: "Sinon, on rattrape, même un jeûne volontaire", titre_ar: "وَإِلَّا قَضَى وَلَوْ تَطَوُّعًا" }, /* t. 2, p. 445 ; « ص » : « وَإِلَّا قَضَى » */
                { id: "saw-01-06-06b", titre: "Et l'on n'expie pas, sauf si l'on avait décidé de jeûner pendant le voyage", titre_ar: "وَلَا كَفَّارَةَ إلَّا أَنْ يَنْوِيَهُ بِسَفَرٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 535 */
                { id: "saw-01-06-07", titre: "Ou si l'on a rompu une fois rentré chez soi", titre_ar: "كَفِطْرِهِ بَعْدَ دُخُولِهِ" }, /* t. 2, p. 445 */
                { id: "saw-01-06-08", titre: "Le malade qui craint d'aller plus mal, ou de guérir plus tard, peut ne pas jeûner", titre_ar: "وَبِمَرَضٍ خَافَ زِيَادَتَهُ أَوْ تَمَادِيهِ" }, /* t. 2, p. 447 ; « ص » : « أَوْ بِمَرَضٍ خَافَ زِيَادَتَهُ » (n° 1843) */
                { id: "saw-01-06-08b", titre: "Et il doit rompre s'il craint pour sa vie, ou un grave dommage", titre_ar: "وَوَجَبَ إنْ خَافَ هَلَاكًا أَوْ شَدِيدَ أَذًى" }, /* sans « ص » ; al-Dardīr, t. 1, p. 535 */
                { id: "saw-01-06-08c", titre: "Même règle pour la femme enceinte, ou qui allaite, si elle craint pour l'enfant", titre_ar: "كَحَامِلٍ وَمُرْضِعٍ لَمْ يُمْكِنْهَا اسْتِئْجَارٌ أَوْ غَيْرُهُ خَافَتَا عَلَى وَلَدَيْهِمَا" }, /* sans « ص » ; al-Dardīr, t. 1, p. 535–536 */
                { id: "saw-01-06-08d", titre: "Qui paie la nourrice ?", titre_ar: "وَالْأُجْرَةُ فِي مَالِ الْوَلَدِ ثُمَّ هَلْ فِي مَالِ الْأَبِ أَوْ مَالِهَا تَأْوِيلَانِ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 536 (n° 1844) */
                { id: "saw-01-06-09", titre: "On rattrape autant de jours que l'on en a manqué", titre_ar: "وَالْقَضَاءُ بِالْعَدَدِ" }, /* t. 2, p. 448 */
                { id: "saw-01-06-09b", titre: "Un jour où le jeûne est permis, et hors du ramadan", titre_ar: "بِزَمَنٍ أُبِيحَ صَوْمُهُ غَيْرَ رَمَضَانَ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 536 */
                { id: "saw-01-06-10", titre: "On jeûne pour rattraper, puis on se souvient que c'était déjà fait : on termine la journée", titre_ar: "وَإِتْمَامُهُ إنْ ذَكَرَ قَضَاءَهُ" }, /* t. 2, p. 449 ; « ص » : « وَتَمَامُهُ » (n° 1845) */
                { id: "saw-01-06-11", titre: "Faut-il rattraper un rattrapage rompu exprès ? Les savants divergent", titre_ar: "وَفِي وُجُوبِ قَضَاءِ الْقَضَاءِ خِلَافٌ" }, /* t. 2, p. 450 */
                { id: "saw-01-06-11b", titre: "Rompre exprès était puni, sauf si l'on venait se repentir (règle ancienne)", titre_ar: "وَأَدَبُ الْمُفْطِرِ عَمْدًا إلَّا أَنْ يَأْتِيَ تَائِبًا" }, /* sans « ص » ; al-Dardīr, t. 1, p. 537 */
                { id: "saw-01-06-12", titre: "Celui qui a laissé passer l'année sans rattraper nourrit en plus un pauvre par jour", titre_ar: "وَإِطْعَامُ مُدِّهِ عَلَيْهِ الصَّلَاةُ وَالسَّلَامُ لِمُفَرِّطٍ فِي قَضَاءِ رَمَضَانَ لِمِثْلِهِ عَنْ كُلِّ يَوْمٍ لِمِسْكِينٍ" }, /* t. 2, p. 450 */
                { id: "saw-01-06-12b", titre: "Donner davantage au même pauvre ne compte pas pour un autre jour", titre_ar: "وَلَا يُعْتَدُّ بِالزَّائِدِ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 538 */
                { id: "saw-01-06-12c", titre: "Il ne le doit que s'il pouvait rattraper en chaʿbân", titre_ar: "إنْ أَمْكَنَ قَضَاؤُهُ بِشَعْبَانَ لَا إنْ اتَّصَلَ مَرَضُهُ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 538 */
                { id: "saw-01-06-12d", titre: "Il nourrit le jour où il rattrape, ou après", titre_ar: "مَعَ الْقَضَاءِ أَوْ بَعْدَهُ" } /* sans « ص » ; al-Dardīr, t. 1, p. 538 */
              ]
            },
            /* saw-01-07 — t. 2, p. 451–453 (569/1001–1003) — 9 lemmes du « ص », 5 segments sans « ص » */
            {
              id: "saw-01-07",
              titre: "Le jeûne que l'on a promis par un vœu",
              titre_ar: "نَذْرُ الصَّوْمِ",
              masail: [
                { id: "saw-01-07-01", titre: "On doit tenir sa promesse", titre_ar: "وَمَنْذُورُهُ" }, /* t. 2, p. 451 */
                { id: "saw-01-07-01b", titre: "Et prendre le plus long, si les mots ont deux sens et que l'on n'avait rien précisé", titre_ar: "وَالْأَكْثَرُ إنْ احْتَمَلَهُ بِلَفْظِهِ بِلَا نِيَّةٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 538 */
                { id: "saw-01-07-02", titre: "« Un mois », c'est trente jours, si l'on ne commence pas avec la nouvelle lune", titre_ar: "كَشَهْرٍ فَثَلَاثِينَ إنْ لَمْ يَبْدَأْ بِالْهِلَالِ" }, /* t. 2, p. 451 ; « ص » : « كَشَهْرٍ فَثَلَاثِينَ » */
                { id: "saw-01-07-03", titre: "« Une année », ce sont douze mois entiers", titre_ar: "وَابْتِدَاءُ سَنَةٍ" }, /* t. 2, p. 452 ; « ص » : « وَابْتَدَأَ سَنَةً » (n° 1846) */
                { id: "saw-01-07-04", titre: "On remplace les jours où l'on ne peut pas jeûner", titre_ar: "وَقَضَى مَا لَا يَصِحُّ صَوْمُهُ فِي سَنَةٍ" }, /* t. 2, p. 452 */
                { id: "saw-01-07-04b", titre: "Sauf si l'on a promis une année précise, ou « cette année »", titre_ar: "إلَّا أَنْ يُسَمِّيَهَا أَوْ يَقُولَ هَذِهِ وَيَنْوِيَ بَاقِيهَا فَهُوَ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 539 */
                { id: "saw-01-07-05", titre: "Alors on ne remplace pas ces jours", titre_ar: "وَلَا يَلْزَمُ الْقَضَاءُ" }, /* t. 2, p. 452 ; al-Dardīr : « يَلْزَمُهُ » (n° 1847) */
                { id: "saw-01-07-05b", titre: "Mais on remplace ceux que l'on a manqués en voyage", titre_ar: "بِخِلَافِ فِطْرِهِ لِسَفَرٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 539 */
                { id: "saw-01-07-06", titre: "« Le jour où untel arrivera » : s'il arrive de nuit, on jeûne le lendemain", titre_ar: "وَصَبِيحَةُ الْقُدُومِ فِي يَوْمِ قُدُومِهِ إنْ قَدِمَ لَيْلَةَ غَيْرِ عِيدٍ وَإِلَّا فَلَا" }, /* t. 2, p. 452 ; « ص » : sans « وَإِلَّا فَلَا » (n° 1848) */
                { id: "saw-01-07-07", titre: "On a oublié quel jour on avait promis : on jeûne la semaine entière", titre_ar: "وَصِيَامُ الْجُمُعَةِ إنْ نَسِيَ الْيَوْمَ عَلَى الْمُخْتَارِ" }, /* t. 2, p. 453 */
                { id: "saw-01-07-08", titre: "On doit jeûner le quatrième jour de la fête du sacrifice si on l'a promis, mais non les deux d'avant", titre_ar: "وَرَابِعُ النَّحْرِ لِنَاذِرِهِ وَإِنْ تَعْيِينًا لَا سَابِقَيْهِ إلَّا لِمُتَمَتِّعٍ" }, /* t. 2, p. 453 ; « ص » : « لِنَاذِرٍ » (n° 1849) */
                { id: "saw-01-07-08b", titre: "Une année, un mois ou des jours promis n'ont pas à se suivre", titre_ar: "لَا تَتَابُعُ سَنَةٍ أَوْ شَهْرٍ أَوْ أَيَّامٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 540 */
                { id: "saw-01-07-08c", titre: "En voyage pendant le ramadan, un jeûne fait pour autre chose ne compte pour rien", titre_ar: "وَإِنْ نَوَى بِرَمَضَانَ فِي سَفَرِهِ غَيْرَهُ أَوْ قَضَاءَ الْخَارِجِ أَوْ نَوَاهُ وَنَذْرًا لَمْ يُجْزِ عَنْ وَاحِدٍ مِنْهُمَا" }, /* sans « ص » ; al-Dardīr, t. 1, p. 541 */
                { id: "saw-01-07-09", titre: "Une femme mariée demande l'accord de son mari pour un jeûne volontaire, s'il a besoin d'elle", titre_ar: "وَلَيْسَ لِامْرَأَةٍ يَحْتَاجُ لَهَا زَوْجٌ تَطَوُّعٌ بِلَا إذْنٍ" } /* t. 2, p. 453 (n° 1850) */
              ]
            }
          ]
        },
        {
          id: "saw-02",
          titre: "La retraite à la mosquée (iʿtikâf)",
          titre_ar: "بَابٌ الِاعْتِكَافُ نَافِلَةٌ",
          fusul: [
            /* saw-02-01 — t. 2, p. 454–457 (569/1004–1007) — 11 lemmes du « ص », 5 segments sans « ص » */
            {
              id: "saw-02-01",
              titre: "Ce qu'est la retraite, et ce qui la rend valable",
              titre_ar: "حُكْمُ الِاعْتِكَافِ وَشُرُوطُ صِحَّتِهِ",
              masail: [
                { id: "saw-02-01-01", titre: "Se retirer à la mosquée pour adorer Dieu est recommandé", titre_ar: "الِاعْتِكَافُ نَافِلَةٌ" }, /* t. 2, p. 454 */
                { id: "saw-02-01-01b", titre: "Il faut être musulman, et assez grand pour comprendre", titre_ar: "وَصِحَّتُهُ لِمُسْلِمٍ مُمَيِّزٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 541 */
                { id: "saw-02-01-02", titre: "Il faut jeûner, quel que soit le jeûne", titre_ar: "بِمُطْلَقِ صَوْمٍ" }, /* t. 2, p. 454 ; « ص » : « وَصِحَّتُهُ بِمُطْلَقِ صَوْمٍ » */
                { id: "saw-02-01-03", titre: "Même pour une retraite promise par un vœu", titre_ar: "وَلَوْ نَذْرًا" }, /* t. 2, p. 455 */
                { id: "saw-02-01-04", titre: "Il faut être dans une mosquée", titre_ar: "وَمَسْجِدٍ" }, /* t. 2, p. 455 */
                { id: "saw-02-01-05", titre: "Et dans une grande mosquée du vendredi, si la prière du vendredi tombe pendant la retraite", titre_ar: "إلَّا لِمَنْ فَرْضُهُ الْجُمُعَةُ وَتَجِبُ بِهِ فَالْجَامِعُ مِمَّا تَصِحُّ فِيهِ الْجُمُعَةُ" }, /* t. 2, p. 455 ; « ص » : « وَتَجِبُ بِهِ » (n° 1909) */
                { id: "saw-02-01-06", titre: "Sinon, on sort pour le vendredi, et la retraite est perdue", titre_ar: "وَإِلَّا خَرَجَ وَبَطَلَ" }, /* t. 2, p. 455 */
                { id: "saw-02-01-07", titre: "On sort aussi pour son père ou sa mère malade, et la retraite est perdue", titre_ar: "كَمَرَضِ أَبَوَيْهِ" }, /* t. 2, p. 456 */
                { id: "saw-02-01-08", titre: "Mais non pour leur enterrement, si tous deux sont morts", titre_ar: "لَا جِنَازَتِهِمَا مَعًا" }, /* t. 2, p. 456 ; « ص » : « وَلَا » (n° 1910) */
                { id: "saw-02-01-08b", titre: "Ni pour témoigner : on témoigne depuis la mosquée", titre_ar: "وَكَشَهَادَةٍ وَإِنْ وَجَبَتْ وَلْتُؤَدَّ بِالْمَسْجِدِ أَوْ تُنْقَلْ عَنْهُ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 543 */
                { id: "saw-02-01-08c", titre: "Quitter l'islam annule la retraite", titre_ar: "وَكَرِدَّةٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 543 */
                { id: "saw-02-01-09", titre: "Et rompre exprès son jeûne", titre_ar: "وَكَمُبْطِلٍ صَوْمَهُ" }, /* t. 2, p. 456 */
                { id: "saw-02-01-09b", titre: "Et s'enivrer, même la nuit", titre_ar: "وَكَسُكْرِهِ لَيْلًا" }, /* sans « ص » ; al-Dardīr, t. 1, p. 544 */
                { id: "saw-02-01-10", titre: "Les autres fautes graves annulent-elles la retraite ? Deux lectures", titre_ar: "وَفِي إلْحَاقِ الْكَبَائِرِ بِهِ تَأْوِيلَانِ" }, /* t. 2, p. 457 */
                { id: "saw-02-01-11", titre: "Pas de rapports, ni de baiser ou de caresse de désir, même la nuit", titre_ar: "وَبِعَدَمِ وَطْءٍ وَقُبْلَةِ شَهْوَةٍ وَلَمْسٍ وَمُبَاشَرَةٍ" }, /* t. 2, p. 457 ; « ص » : « وَقُبْلَةٌ بِشَهْوَةٍ » (n° 1911) */
                { id: "saw-02-01-11b", titre: "Même pour une femme sortie à cause de ses règles, et qui a oublié", titre_ar: "وَإِنْ لِحَائِضٍ نَاسِيَةٍ" } /* sans « ص » ; al-Dardīr, t. 1, p. 545 (n° 1912) */
              ]
            },
            /* saw-02-02 — t. 2, p. 458–460 (569/1008–1010) — 8 lemmes du « ص », 8 segments sans « ص » */
            {
              id: "saw-02-02",
              titre: "L'accord des proches, le vœu et la durée",
              titre_ar: "الْإِذْنُ وَالنَّذْرُ وَمُدَّةُ الِاعْتِكَافِ",
              masail: [
                { id: "saw-02-02-01", titre: "Le mari qui a permis à sa femme de promettre une retraite ne peut plus l'en empêcher", titre_ar: "وَإِنْ أَذِنَ لِعَبْدٍ أَوْ امْرَأَةٍ فِي نَذْرٍ فَلَا مَنْعَ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 545 */
                { id: "saw-02-02-01b", titre: "Ni interrompre une retraite volontaire qu'il a permise, une fois commencée", titre_ar: "كَغَيْرِهِ إنْ دَخَلَا" }, /* sans « ص » ; al-Dardīr, t. 1, p. 545 */
                { id: "saw-02-02-02", titre: "Une femme divorcée ou veuve finit d'abord ce qu'elle avait commencé : la retraite, ou son délai d'attente", titre_ar: "وَأَتَمَّتْ مَا سَبَقَ مِنْهُ أَوْ عِدَّةٍ" }, /* t. 2, p. 458 (n° 1913) */
                { id: "saw-02-02-02b", titre: "Sauf si elle est entrée en état de pèlerinage", titre_ar: "إلَّا أَنْ تُحْرِمَ وَإِنْ بِعِدَّةِ مَوْتٍ فَيَنْفُذُ وَتَبْطُلُ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 545 */
                { id: "saw-02-02-03", titre: "L'esclave empêché de tenir son vœu le tient une fois libre (droit ancien)", titre_ar: "وَإِنْ مَنَعَ عَبْدَهُ نَذْرًا فَعَلَيْهِ إنْ عَتَقَ" }, /* t. 2, p. 458 (n° 1914) */
                { id: "saw-02-02-03b", titre: "L'esclave qui rachète sa liberté peut faire une courte retraite (droit ancien)", titre_ar: "وَلَا يُمْنَعُ مُكَاتَبٌ يَسِيرَهُ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 546 */
                { id: "saw-02-02-04", titre: "On a promis une nuit : on doit aussi le jour", titre_ar: "وَلَزِمَ يَوْمٌ إنْ نَذَرَ لَيْلَةً" }, /* t. 2, p. 458 */
                { id: "saw-02-02-05", titre: "On a promis une partie de journée : on ne doit rien", titre_ar: "لَا بَعْضَ يَوْمٍ" }, /* t. 2, p. 459 */
                { id: "saw-02-02-05b", titre: "Les jours promis se suivent, si l'on n'a rien précisé", titre_ar: "وَتَتَابُعُهُ فِي مُطْلَقِهِ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 546 */
                { id: "saw-02-02-05c", titre: "Une fois entré, on doit le nombre de jours que l'on avait décidé", titre_ar: "وَمَنْوِيُّهُ حِينَ دُخُولِهِ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 546 */
                { id: "saw-02-02-06", titre: "Promettre de « rester près de la mosquée », c'est promettre une retraite", titre_ar: "كَمُطْلَقِ الْجِوَارِ" }, /* t. 2, p. 459 */
                { id: "saw-02-02-07", titre: "Mais rester seulement le jour n'oblige que si on l'a promis à voix haute", titre_ar: "لَا النَّهَارِ فَقَطْ فَبِاللَّفْظِ" }, /* t. 2, p. 459 (n° 1915) */
                { id: "saw-02-02-07b", titre: "Et l'on n'est alors pas obligé de jeûner", titre_ar: "وَلَا يَلْزَمُ فِيهِ حِينَئِذٍ صَوْمٌ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 547 */
                { id: "saw-02-02-08", titre: "Doit-on finir le jour où l'on est entré ? Deux lectures", titre_ar: "وَفِي يَوْمِ دُخُولِهِ تَأْوِيلَانِ" }, /* t. 2, p. 459 (n° 1916) */
                { id: "saw-02-02-09", titre: "On a promis de jeûner dans une ville de garde, au bord de la mer : on y va", titre_ar: "وَإِتْيَانُ سَاحِلٍ لِنَاذِرِ صَوْمٍ بِهِ مُطْلَقًا" }, /* t. 2, p. 460 (n° 1917) */
                { id: "saw-02-02-09b", titre: "Pour une retraite promise ailleurs, on ne voyage que vers les trois grandes mosquées", titre_ar: "وَالْمَسَاجِدِ الثَّلَاثَةِ فَقَطْ لِنَاذِرِ عُكُوفٍ بِهَا وَإِلَّا فَبِمَوْضِعِهِ" } /* sans « ص » ; al-Dardīr, t. 1, p. 547 */
              ]
            },
            /* saw-02-03 — t. 2, p. 461–463 (569/1011–1013) — 10 lemmes du « ص », 6 segments sans « ص » */
            {
              id: "saw-02-03",
              titre: "Ce qui est déconseillé, et ce qui est permis pendant la retraite",
              titre_ar: "مَا يُكْرَهُ لِلْمُعْتَكِفِ وَمَا يَجُوزُ",
              masail: [
                { id: "saw-02-03-01", titre: "Il est déconseillé de manger hors de la mosquée", titre_ar: "وَكُرِهَ أَكْلُهُ خَارِجَ الْمَسْجِدِ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 547 */
                { id: "saw-02-03-02", titre: "Et d'entrer en retraite sans avoir prévu de quoi vivre", titre_ar: "وَاعْتِكَافُهُ غَيْرَ مَكْفِيٍّ" }, /* t. 2, p. 461 (n° 1918) */
                { id: "saw-02-03-02b", titre: "Et de passer chez soi, même pour ses besoins", titre_ar: "وَدُخُولُهُ مَنْزِلَهُ وَإِنْ لِغَائِطٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 548 */
                { id: "saw-02-03-02c", titre: "Et de passer son temps à étudier", titre_ar: "وَاشْتِغَالُهُ بِعِلْمٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 548 */
                { id: "saw-02-03-03", titre: "Et de beaucoup écrire, même le Coran", titre_ar: "وَكِتَابَتُهُ وَإِنْ مُصْحَفًا إنْ كَثُرَ" }, /* t. 2, p. 461 ; « ص » : « وَإِنْ كَثُرَ » (n° 1919) */
                { id: "saw-02-03-04", titre: "Et de faire autre chose que prier, réciter le Coran et évoquer Dieu", titre_ar: "وَفِعْلُ غَيْرِ ذِكْرٍ وَصَلَاةٍ وَتِلَاوَةٍ" }, /* t. 2, p. 461 (n° 1920) */
                { id: "saw-02-03-05", titre: "Comme visiter un malade ou suivre un enterrement, même tout près", titre_ar: "كَعِيَادَةٍ وَجِنَازَةٍ وَلَوْ لَاصَقَتْ" }, /* t. 2, p. 461 */
                { id: "saw-02-03-05b", titre: "Ou monter au minaret ou sur le toit pour l'appel à la prière", titre_ar: "وَصُعُودُهُ لِتَأْذِينٍ بِمَنَارٍ أَوْ سَطْحٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 548 */
                { id: "saw-02-03-06", titre: "Peut-on être l'imam de la mosquée pendant sa retraite ?", titre_ar: "وَتَرَتُّبُهُ لِلْإِمَامَةِ" }, /* t. 2, p. 462 (n° 1921) */
                { id: "saw-02-03-07", titre: "Il est déconseillé au juge de l'en faire sortir, sauf s'il se cache pour ne pas payer", titre_ar: "وَإِخْرَاجُهُ لِحُكُومَةٍ إنْ لَمْ يَلُدَّ بِهِ" }, /* t. 2, p. 462 (n° 1922) */
                { id: "saw-02-03-08", titre: "On peut faire réciter le Coran à quelqu'un, ou l'écouter", titre_ar: "وَجَازَ إقْرَاءُ قُرْآنٍ" }, /* t. 2, p. 462 */
                { id: "saw-02-03-08b", titre: "Et prendre des nouvelles de son voisin, sans se déplacer", titre_ar: "وَسَلَامُهُ عَلَى مَنْ بِقُرْبِهِ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 549 */
                { id: "saw-02-03-09", titre: "Et se parfumer", titre_ar: "وَتَطَيُّبُهُ" }, /* t. 2, p. 462 */
                { id: "saw-02-03-09b", titre: "Et se marier, ou marier quelqu'un, sans quitter sa place", titre_ar: "وَأَنْ يَنْكِحَ وَيُنْكِحَ بِمَجْلِسِهِ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 549 */
                { id: "saw-02-03-10", titre: "Et se couper les ongles ou la moustache, quand on est sorti se laver", titre_ar: "وَأَخْذُهُ إذَا خَرَجَ لِكَغُسْلِ جُمُعَةٍ ظُفْرًا أَوْ شَارِبًا" }, /* t. 2, p. 462 */
                { id: "saw-02-03-11", titre: "Et attendre dehors que son vêtement soit lavé et sec", titre_ar: "وَانْتِظَارُ غَسْلِ ثَوْبِهِ أَوْ تَجْفِيفِهِ" } /* t. 2, p. 463 (n° 1923) */
              ]
            },
            /* saw-02-04 — t. 2, p. 463–464 (569/1013–1014) — 5 lemmes du « ص », 9 segments sans « ص » */
            {
              id: "saw-02-04",
              titre: "Ce qui est recommandé, la nuit du destin, et reprendre sa retraite",
              titre_ar: "مَا يُنْدَبُ لِلْمُعْتَكِفِ وَلَيْلَةُ الْقَدْرِ وَالْبِنَاءُ",
              masail: [
                { id: "saw-02-04-01", titre: "Il est recommandé de prévoir un vêtement de rechange", titre_ar: "وَنُدِبَ إعْدَادُ ثَوْبٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 550 */
                { id: "saw-02-04-02", titre: "Et de rester à la mosquée la nuit de la fête", titre_ar: "وَمُكْثُهُ لَيْلَةَ الْعِيدِ" }, /* t. 2, p. 463 (n° 1924) */
                { id: "saw-02-04-02b", titre: "Et d'entrer avant le coucher du soleil", titre_ar: "وَدُخُولُهُ قَبْلَ الْغُرُوبِ وَصَحَّ إنْ دَخَلَ قَبْلَ الْفَجْرِ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 550 */
                { id: "saw-02-04-02c", titre: "Et de rester dix jours", titre_ar: "وَاعْتِكَافُ عَشَرَةٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 550 (n° 1925) */
                { id: "saw-02-04-03", titre: "Et de s'installer au fond de la mosquée", titre_ar: "وَبِآخِرِ الْمَسْجِدِ" }, /* t. 2, p. 463 */
                { id: "saw-02-04-03b", titre: "Et de choisir le ramadan, surtout ses dix derniers jours", titre_ar: "وَبِرَمَضَانَ وَبِالْعَشْرِ الْأَخِيرِ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 550 (n° 1926) */
                { id: "saw-02-04-04", titre: "À cause de la nuit du destin : est-elle toujours en ramadan ?", titre_ar: "لِلَيْلَةِ الْقَدْرِ الْغَالِبَةِ بِهِ وَفِي كَوْنِهَا بِالْعَامِ أَوْ بِرَمَضَانَ خِلَافٌ" }, /* t. 2, p. 463 */
                { id: "saw-02-04-04b", titre: "Elle change de date ; dans le hadith, « la septième » se compte à partir de la fin", titre_ar: "وَانْتَقَلَتْ وَالْمُرَادُ بِكَسَابِعَةٍ مَا بَقِيَ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 551 */
                { id: "saw-02-04-04c", titre: "Après un évanouissement ou une perte de raison, on reprend là où l'on s'était arrêté", titre_ar: "وَبَنَى بِزَوَالِ إغْمَاءٍ أَوْ جُنُونٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 551 */
                { id: "saw-02-04-04d", titre: "De même si la maladie, les règles ou un jour de fête ont empêché de jeûner", titre_ar: "كَأَنْ مُنِعَ مِنْ الصَّوْمِ لِمَرَضٍ أَوْ حَيْضٍ أَوْ عِيدٍ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 551–552 */
                { id: "saw-02-04-04e", titre: "Sorti pour une excuse, on respecte encore les règles de la retraite", titre_ar: "وَخَرَجَ وَعَلَيْهِ حُرْمَتُهُ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 552 */
                { id: "saw-02-04-05", titre: "Si l'on tarde à revenir, tout est à refaire", titre_ar: "وَإِنْ أَخَّرَهُ بَطَلَ" }, /* t. 2, p. 464 */
                { id: "saw-02-04-05b", titre: "Sauf la nuit et le jour de la fête", titre_ar: "إلَّا لَيْلَةَ الْعِيدِ وَيَوْمَهُ" }, /* sans « ص » ; al-Dardīr, t. 1, p. 552 (n° 1927) */
                { id: "saw-02-04-06", titre: "Poser comme condition de ne rien rattraper ne sert à rien", titre_ar: "وَإِنْ اشْتَرَطَ سُقُوطَ الْقَضَاءِ لَمْ يُفِدْهُ" } /* t. 2, p. 464 ; « ص » : « لَمْ يُعِدْهُ » (n° 1928) */
              ]
            }
          ]
        }
      ]
    }
  ]
});
