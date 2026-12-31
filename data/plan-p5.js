/* Données — Plan du cours, suite 5 — v1.3 — appelée par data/manifeste.js juste après data/plan-p4.js (B0 v1.5, contrat v1.20).
   Complète le plan par App.data.completerPlan. Extrait du texte lu (étape 2), jamais écrit de mémoire.
   data/plan-p4.js (v1.1, le livre du jeûne) est figé.
   v1.0 : le livre du pèlerinage (préfixe haj). Bāb haj-01 (« بَابٌ فُرِضَ الْحَجُّ … »), trois premières parties, 81 segments :
          72 lemmes du « ص » de Mawāhib (t. 2, p. 465 à t. 3, p. 7, Shamela 569/1015–1116) et 5 segments sans « ص », d'après
          al-Dardīr (t. 2, p. 2–21, Shamela 21604/552–571), contrôlés sur al-Kharashī (91/634–653), al-Mawwāq (21611/1068–1122),
          ʿUlaysh (21614/708–815) et le Mukhtaṣar seul (11355/95–96) (unité 349, n° 1962 à 1996).
          Les parties sont un découpage par thème, comme pour zak-01-01 à -06 et saw-01. La suite du bāb est à détailler, à partir
          de « وَرُكْنُهُمَا الْإِحْرَامُ » (t. 3, p. 7).
   v1.1 : unité 356 — titre de haj-01-03-04 corrigé (il parlait d'un lieu « de départ » ; il s'agit du lieu où l'on entre en état de pèlerinage).
   v1.2 : titre de haj-01-03-24 précisé (unité 359) : l'année fixée est une condition dans les deux cas (al-Dardīr).
   v1.3 : titre de haj-01-03-27b précisé (unité 360) : l'avis retenu (al-Dasūqī) va contre la lettre de Khalīl. */
App.data.completerPlan({
  kutub: [
    {
      id: "haj",
      titre: "Le livre du pèlerinage",
      titre_ar: "كِتَابُ الْحَجِّ",
      abwab: [
        {
          id: "haj-01",
          titre: "Le pèlerinage et la ʿoumra",
          titre_ar: "بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً",
          fusul: [
            /* haj-01-01 — t. 2, p. 465–487 (569/1015–1037) — 13 lemmes du « ص », 1 segments de plus par partage, 0 sans « ص » */
            {
              id: "haj-01-01",
              titre: "L'obligation du pèlerinage, et le pèlerinage des enfants",
              titre_ar: "وُجُوبُ الْحَجِّ وَشُرُوطُ صِحَّتِهِ",
              masail: [
                { id: "haj-01-01-01", titre: "Le pèlerinage est obligatoire une fois dans la vie ; la ʿoumra, une fois, est une sounna", titre_ar: "فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً" }, /* t. 2, p. 465 (n° 1962) */
                { id: "haj-01-01-02", titre: "Faut-il partir dès que l'on peut, ou a-t-on le droit d'attendre ? Deux avis", titre_ar: "وَفِي فَوْرِيَّتِهِ وَتَرَاخِيهِ لِخَوْفِ الْفَوَاتِ خِلَافٌ" }, /* t. 2, p. 471 */
                { id: "haj-01-01-03", titre: "Il faut être musulman pour que le pèlerinage ou la ʿoumra soient valables", titre_ar: "وَصِحَّتُهُمَا بِالْإِسْلَامِ" }, /* t. 2, p. 474 ; « ص » : « بِإِسْلَامٍ » */
                { id: "haj-01-01-04", titre: "Le responsable d'un bébé peut le faire entrer en état de pèlerinage", titre_ar: "فَيُحْرِمُ وَلِيٌّ عَنْ رَضِيعٍ وَجُرِّدَ قُرْبَ الْحَرَمِ" }, /* t. 2, p. 475 */
                { id: "haj-01-01-05", titre: "Et celui d'une personne qui a perdu la raison de façon durable", titre_ar: "وَمُطْبَقٍ" }, /* t. 2, p. 480 (n° 1963) */
                { id: "haj-01-01-06", titre: "Mais on ne peut pas le faire pour une personne évanouie", titre_ar: "لَا مُغْمًى" }, /* t. 2, p. 481 */
                { id: "haj-01-01-07", titre: "L'enfant qui comprend demande l'accord de son responsable ; sinon, celui-ci peut tout arrêter", titre_ar: "وَالْمُمَيِّزُ بِإِذْنِهِ وَإِلَّا فَلَهُ تَحْلِيلُهُ" }, /* t. 2, p. 481 */
                { id: "haj-01-01-08", titre: "L'enfant arrêté ainsi n'a rien à rattraper ; l'esclave, si (droit ancien)", titre_ar: "وَلَا قَضَاءَ بِخِلَافِ الْعَبْدِ" }, /* t. 2, p. 482 */
                { id: "haj-01-01-09", titre: "L'enfant fait lui-même tout ce qu'il peut ; pour le reste, l'adulte agit à sa place, quand c'est possible", titre_ar: "وَأَمَرَهُ مَقْدُورَهُ وَإِلَّا نَابَ عَنْهُ إنْ قَبِلَهَا كَطَوَافٍ لَا كَتَلْبِيَةٍ وَرُكُوعٍ" }, /* t. 2, p. 483 (n° 1964) */
                { id: "haj-01-01-10", titre: "L'adulte l'emmène à tous les endroits où il faut être présent", titre_ar: "وَأَحْضَرَهُمْ الْمَوَاقِفَ" }, /* t. 2, p. 484 */
                { id: "haj-01-01-11", titre: "Qui paie le surcoût du voyage de l'enfant ?", titre_ar: "وَزِيَادَةُ النَّفَقَةِ عَلَيْهِ إنْ خِيفَ ضَيْعَةٌ وَإِلَّا فَوَلِيُّهُ" }, /* t. 2, p. 484 (n° 1965) */
                { id: "haj-01-01-12", titre: "Et qui répare ses erreurs pendant le pèlerinage ?", titre_ar: "كَجَزَاءِ صَيْدٍ وَفِدْيَةٍ بِلَا ضَرُورَةٍ" }, /* t. 2, p. 486 (n° 1966) */
                { id: "haj-01-01-13", titre: "Le pèlerinage devient obligatoire quand on est adulte et sain d'esprit ; avant, il ne remplace pas l'obligation", titre_ar: "وَشَرْطُ وُجُوبِهِ كَوُقُوعِهِ فَرْضًا حُرِّيَّةٌ وَتَكْلِيفٌ" }, /* t. 2, p. 487 */
                { id: "haj-01-01-13b", titre: "Il faut l'être déjà au moment où l'on entre en état de pèlerinage, et ne pas avoir voulu un pèlerinage en plus", titre_ar: "وَقْتَ إحْرَامِهِ بِلَا نِيَّةِ نَفْلٍ" } /* même « ص » que 13 (n° 1967) */
              ]
            },
            /* haj-01-02 — t. 2, p. 491–545 (569/1041–1095) — 19 lemmes du « ص », 1 segments de plus par partage, 0 sans « ص » */
            {
              id: "haj-01-02",
              titre: "Être capable de partir",
              titre_ar: "الِاسْتِطَاعَةُ",
              masail: [
                { id: "haj-01-02-01", titre: "Le pèlerinage n'est obligatoire que si l'on en est capable", titre_ar: "وَوَجَبَ بِاسْتِطَاعَةٍ" }, /* t. 2, p. 491 */
                { id: "haj-01-02-02", titre: "C'est-à-dire si l'on peut arriver là-bas sans peine extrême, en sécurité pour soi et pour ses biens", titre_ar: "بِإِمْكَانِ الْوُصُولِ بِلَا مَشَقَّةٍ عَظُمَتْ وَأَمْنٍ عَلَى نَفْسٍ وَمَالٍ" }, /* t. 2, p. 491 */
                { id: "haj-01-02-03", titre: "Une petite somme prise injustement sur la route ne dispense pas de partir", titre_ar: "إلَّا لِأَخْذِ ظَالِمٍ مَا قَلَّ لَا يَنْكُثُ عَلَى الْأَظْهَرِ" }, /* t. 2, p. 495 */
                { id: "haj-01-02-04", titre: "On peut être capable sans provisions ni monture, si l'on vit de son métier et que l'on peut marcher", titre_ar: "وَلَوْ بِلَا زَادٍ وَرَاحِلَةٍ لِذِي صَنْعَةٍ تَقُومُ بِهِ وَقَدَرَ عَلَى الْمَشْيِ" }, /* t. 2, p. 498 (n° 1968) */
                { id: "haj-01-02-04b", titre: "Comme l'aveugle qui a un guide ; sinon, ce qui manque dispense de partir", titre_ar: "كَأَعْمَى بِقَائِدٍ وَإِلَّا اُعْتُبِرَ الْمَعْجُوزُ عَنْهُ مِنْهُمَا" }, /* même « ص » que 04 */
                { id: "haj-01-02-05", titre: "L'argent tiré de la vente d'un esclave (droit ancien)", titre_ar: "وَإِنْ بِثَمَنِ وَلَدِ زِنًا" }, /* t. 2, p. 500 */
                { id: "haj-01-02-06", titre: "On vend, s'il le faut, ce qu'un homme en faillite devrait vendre", titre_ar: "أَوْ مَا يُبَاعُ عَلَى الْمُفَلَّسِ" }, /* t. 2, p. 502 ; trois témoins : « الْمُفْلِسِ » */
                { id: "haj-01-02-07", titre: "Même si l'on doit revenir pauvre, ou que les enfants vivent d'aumônes, sans danger pour eux", titre_ar: "أَوْ بِافْتِقَارِهِ أَوْ تَرْكِ وَلَدِهِ لِلصَّدَقَةِ إنْ لَمْ يَخْشَ هَلَاكًا" }, /* t. 2, p. 502 (n° 1969) */
                { id: "haj-01-02-08", titre: "On n'a pas à emprunter, ni à accepter un cadeau pour partir", titre_ar: "لَا بِدَيْنٍ أَوْ عَطِيَّةٍ" }, /* t. 2, p. 505 */
                { id: "haj-01-02-09", titre: "Ni à demander l'aumône", titre_ar: "أَوْ سُؤَالٍ مُطْلَقًا" }, /* t. 2, p. 508 */
                { id: "haj-01-02-10", titre: "Il faut aussi de quoi revenir, si l'on risque d'être sans ressources là-bas", titre_ar: "وَاعْتُبِرَ مَا يُرَدُّ بِهِ إنْ خَشِيَ ضَيَاعًا" }, /* t. 2, p. 510 */
                { id: "haj-01-02-11", titre: "La mer est comme la terre, sauf si le danger l'emporte ou si l'on ne peut plus prier correctement", titre_ar: "وَالْبَحْرُ كَالْبَرِّ إلَّا أَنْ يَغْلِبَ عَطَبُهُ أَوْ يُضَيِّعَ رُكْنَ صَلَاةٍ لِكَمَيْدٍ" }, /* t. 2, p. 511 (n° 1970) */
                { id: "haj-01-02-12", titre: "La femme est comme l'homme, sauf pour une longue marche et pour la mer, si elle n'a pas un endroit à elle", titre_ar: "وَالْمَرْأَةُ كَالرَّجُلِ إلَّا فِي بَعِيدِ مَشْيٍ وَرُكُوبِ بَحْرٍ إلَّا أَنْ تَخْتَصَّ بِمَكَانٍ" }, /* t. 2, p. 518 (n° 1971) */
                { id: "haj-01-02-13", titre: "Elle voyage avec son mari, un proche parent, ou un groupe sûr si le pèlerinage est obligatoire pour elle", titre_ar: "وَزِيَادَةِ مَحْرَمٍ أَوْ زَوْجٍ لَهَا كَرُفْقَةٍ أُمِنَتْ بِفَرْضٍ" }, /* t. 2, p. 521 (n° 1972) */
                { id: "haj-01-02-14", titre: "Ce groupe sûr : des femmes, des hommes, ou les deux ? Les savants hésitent", titre_ar: "وَفِي الِاكْتِفَاءِ بِنِسَاءٍ أَوْ رِجَالٍ أَوْ بِالْمَجْمُوعِ تَرَدُّدٌ" }, /* t. 2, p. 527 */
                { id: "haj-01-02-15", titre: "Le pèlerinage payé avec de l'argent interdit est valable, mais c'est un péché", titre_ar: "وَصَحَّ بِالْحَرَامِ وَعَصَى" }, /* t. 2, p. 528 */
                { id: "haj-01-02-16", titre: "Le pèlerinage passe avant l'expédition militaire, sauf en cas de danger (droit ancien)", titre_ar: "وَفُضِّلَ حَجٌّ عَلَى غَزْوٍ إلَّا لِخَوْفٍ" }, /* t. 2, p. 534 (n° 1973) */
                { id: "haj-01-02-17", titre: "Il vaut mieux y aller sur une monture qu'à pied", titre_ar: "وَرُكُوبٌ" }, /* t. 2, p. 540 */
                { id: "haj-01-02-18", titre: "Et sur une selle simple plutôt que dans une litière confortable", titre_ar: "وَمُقَتَّبٌ" }, /* t. 2, p. 542 */
                { id: "haj-01-02-19", titre: "Pour un proche décédé, mieux vaut offrir une aumône ou une prière qu'un pèlerinage", titre_ar: "وَتَطَوُّعُ وَلِيِّهِ عَنْهُ بِغَيْرِهِ كَصَدَقَةٍ وَدُعَاءٍ" } /* t. 2, p. 543 */
              ]
            },
            /* haj-01-03 — t. 2, p. 546 à t. 3, p. 7 (569/1096–1116) — 40 lemmes du « ص », 3 segments de plus par partage, 5 sans « ص » */
            {
              id: "haj-01-03",
              titre: "Faire accomplir le pèlerinage par quelqu'un d'autre",
              titre_ar: "النِّيَابَةُ وَالْإِجَارَةُ فِي الْحَجِّ",
              masail: [
                { id: "haj-01-03-01", titre: "Mieux vaut un contrat à prix fixé qu'un simple remboursement des frais", titre_ar: "وَإِجَارَةُ ضَمَانٍ عَلَى بَلَاغٍ" }, /* t. 2, p. 546 */
                { id: "haj-01-03-02", titre: "Ce contrat à prix fixé suit les mêmes règles que les autres contrats", titre_ar: "فَالْمَضْمُونَةُ كَغَيْرِهِ" }, /* t. 2, p. 548 (n° 1974) */
                { id: "haj-01-03-03", titre: "C'est lui que l'on choisit quand le défunt n'a rien précisé", titre_ar: "وَتَعَيَّنَتْ فِي الْإِطْلَاقِ" }, /* t. 2, p. 548 */
                { id: "haj-01-03-04", titre: "De même, l'envoyé entre alors en état de pèlerinage au lieu fixé pour le pays du défunt", titre_ar: "كَمِيقَاتِ الْمَيِّتِ" }, /* t. 2, p. 549 */
                { id: "haj-01-03-05", titre: "Si l'envoyé meurt en route, on paie la part du trajet déjà faite", titre_ar: "وَلَهُ بِالْحِسَابِ إنْ مَاتَ وَلَوْ بِمَكَّةَ" }, /* t. 2, p. 549 */
                { id: "haj-01-03-06", titre: "De même s'il est bloqué ; il peut aussi attendre l'année suivante", titre_ar: "أَوْ صُدَّ وَالْبَقَاءُ لِقَابِلٍ" }, /* t. 2, p. 550 */
                { id: "haj-01-03-07", titre: "On engage alors quelqu'un d'autre, à partir du lieu où il s'est arrêté", titre_ar: "وَاسْتُؤْجِرَ مِنْ الِانْتِهَاءِ" }, /* t. 2, p. 551 */
                { id: "haj-01-03-08", titre: "On ne peut pas lui imposer de payer lui-même la bête à sacrifier", titre_ar: "وَلَا يَجُوزُ اشْتِرَاطٌ كَهَدْيِ تَمَتُّعٍ عَلَيْهِ" }, /* t. 2, p. 552 (n° 1975) */
                { id: "haj-01-03-09", titre: "Le contrat est valable sans préciser l'année : c'est alors la première", titre_ar: "وَصَحَّ إنْ لَمْ يُعَيِّنْ الْعَامَ وَتَعَيَّنَ الْأَوَّلُ" }, /* t. 2, p. 553 (n° 1976) */
                { id: "haj-01-03-10", titre: "Mais il vaut mieux préciser l'année", titre_ar: "وَعَلَى عَامٍ مُطْلَقٍ" }, /* t. 2, p. 553 */
                { id: "haj-01-03-11", titre: "Et mieux vaut ce contrat qu'une récompense payée seulement à la fin", titre_ar: "وَعَلَى الْجِعَالَةِ" }, /* t. 2, p. 553 */
                { id: "haj-01-03-12", titre: "L'envoyé suit ce que l'on a compris de la volonté du défunt", titre_ar: "وَحَجَّ عَلَى مَا فُهِمَ" }, /* t. 2, p. 553 (n° 1977) */
                { id: "haj-01-03-12b", titre: "S'il utilise l'argent pour payer ses dettes, puis part à pied, il est en faute", titre_ar: "وَجَنَى إنْ وَفَّى دَيْنَهُ وَمَشَى" }, /* même « ص » que 12 */
                { id: "haj-01-03-13", titre: "L'autre contrat : on lui donne ses frais, aller et retour, selon l'usage", titre_ar: "وَالْبَلَاغُ إعْطَاءُ مَا يُنْفِقُهُ بَدْءًا وَعَوْدًا بِالْعُرْفِ" }, /* t. 2, p. 554 */
                { id: "haj-01-03-14", titre: "On lui rembourse aussi une bête ou une compensation, s'il n'a pas fait exprès", titre_ar: "وَفِي هَدْيٍ وَفِدْيَةٍ لَمْ يَتَعَمَّدْ مُوجِبَهُمَا" }, /* t. 2, p. 554 (n° 1978) */
                { id: "haj-01-03-14b", titre: "Mais il rend ce qu'il a dépensé en trop", titre_ar: "وَرُجِعَ عَلَيْهِ بِالسَّرَفِ" }, /* sans « ص » ; al-Dardīr, t. 2, p. 14 */
                { id: "haj-01-03-15", titre: "Si l'argent est épuisé, il continue", titre_ar: "وَاسْتَمَرَّ إنْ فَرَغَ" }, /* t. 2, p. 554 */
                { id: "haj-01-03-16", titre: "S'il tombe malade après être entré en état de pèlerinage, il continue aussi", titre_ar: "أَوْ أَحْرَمَ وَمَرِضَ" }, /* t. 2, p. 555 */
                { id: "haj-01-03-17", titre: "Si l'argent est perdu avant ce moment, il rentre", titre_ar: "وَإِنْ ضَاعَتْ قَبْلَهُ رَجَعَ" }, /* t. 2, p. 555 */
                { id: "haj-01-03-17b", titre: "Sinon, celui qui l'a engagé paie ses frais", titre_ar: "وَإِلَّا فَنَفَقَتُهُ عَلَى آجِرِهِ" }, /* sans « ص » ; al-Dardīr, t. 2, p. 15 */
                { id: "haj-01-03-18", titre: "Sauf si le défunt avait demandé ce type de contrat : on paie alors sur son héritage, dans la limite du tiers", titre_ar: "إلَّا أَنْ يُوصِيَ بِالْبَلَاغِ فَفِي بَقِيَّةِ ثُلُثِهِ وَلَوْ قُسِمَ" }, /* t. 2, p. 555 (n° 1979) */
                { id: "haj-01-03-19", titre: "Partir avant l'année convenue est accepté", titre_ar: "وَأَجْزَأَ إنْ قَدَّمَ عَلَى عَامِ الشَّرْطِ" }, /* t. 2, p. 556 (n° 1980) */
                { id: "haj-01-03-20", titre: "S'il n'a pas visité Médine, le pèlerinage compte, mais il rend une part du prix", titre_ar: "أَوْ تَرَكَ الزِّيَارَةَ وَرَجَعَ بِقِسْطِهَا" }, /* t. 2, p. 556 (n° 1981) */
                { id: "haj-01-03-21", titre: "On lui avait demandé le pèlerinage seul, et il y a joint une ʿoumra : cela compte, sauf si le défunt l'avait exigé", titre_ar: "أَوْ خَالَفَ إفْرَادًا لِغَيْرِهِ إنْ لَمْ يَشْتَرِطْهُ الْمَيِّتُ" }, /* t. 2, p. 556 (n° 1982) */
                { id: "haj-01-03-22", titre: "Les autres changements de ce genre ne sont pas acceptés", titre_ar: "وَإِلَّا فَلَا كَتَمَتُّعٍ بِقِرَانٍ أَوْ عَكْسِهِ أَوْ هُمَا بِإِفْرَادٍ" }, /* t. 2, p. 556 ; deux « ص » */
                { id: "haj-01-03-23", titre: "Ni de changer le lieu d'entrée que l'on avait fixé", titre_ar: "أَوْ مِيقَاتًا شُرِطَ" }, /* t. 2, p. 557 (n° 1983) */
                { id: "haj-01-03-24", titre: "Si l'année était fixée, ce changement annule le contrat ; un pèlerinage manqué aussi", titre_ar: "وَفُسِخَتْ إنْ عُيِّنَ الْعَامُ أَوْ عُدِمَ" }, /* t. 2, p. 557 (n° 1984) */
                { id: "haj-01-03-25", titre: "Annulé aussi, sans année fixée, s'il a réuni les deux en une fois, ou s'il a gardé le pèlerinage pour lui", titre_ar: "كَغَيْرِهِ وَقَرَنَ أَوْ صَرَفَهُ لِنَفْسِهِ" }, /* t. 2, p. 558 (n° 1984) */
                { id: "haj-01-03-25b", titre: "Mais s'il a fait la ʿoumra d'abord, puis le pèlerinage, il recommence l'année suivante", titre_ar: "وَأَعَادَ إنْ تَمَتَّعَ" }, /* même « ص » que 25 */
                { id: "haj-01-03-26", titre: "L'envoyé a fait d'abord une ʿoumra pour lui-même : le contrat tient-il ? Deux lectures", titre_ar: "وَهَلْ تَنْفَسِخُ إنْ اعْتَمَرَ عَنْ نَفْسِهِ فِي الْمُعَيَّنِ أَوْ إلَّا أَنْ يَرْجِعَ لِلْمِيقَاتِ فَيُحْرِمَ عَنْ الْمَيِّتِ فَيُجْزِيَهُ تَأْوِيلَانِ" }, /* t. 2, p. 559 (n° 1985) */
                { id: "haj-01-03-27", titre: "Celui qui est capable de partir n'a pas le droit d'envoyer quelqu'un pour son pèlerinage obligatoire", titre_ar: "وَمُنِعَ اسْتِنَابَةُ صَحِيحٍ فِي فَرْضٍ" }, /* t. 3, p. 2 (n° 1986) */
                { id: "haj-01-03-27b", titre: "Pour un pèlerinage en plus, ou une ʿoumra, Khalīl dit que c'est déconseillé ; l'avis retenu est plus strict", titre_ar: "وَإِلَّا كُرِهَ" }, /* même « ص » que 27 */
                { id: "haj-01-03-27c", titre: "Partir pour un autre avant d'avoir fait son propre pèlerinage", titre_ar: "كَبَدْءِ مُسْتَطِيعٍ بِهِ عَنْ غَيْرِهِ" }, /* sans « ص » ; al-Dardīr, t. 2, p. 18 */
                { id: "haj-01-03-28", titre: "Se faire payer pour un acte d'adoration est déconseillé", titre_ar: "وَإِجَارَةِ نَفْسِهِ" }, /* t. 3, p. 3 (n° 1987) */
                { id: "haj-01-03-29", titre: "Si le défunt a demandé un pèlerinage dans son testament, on le paie, dans la limite du tiers", titre_ar: "وَنَفَذَتْ الْوَصِيَّةُ بِهِ مِنْ الثُّلُثِ" }, /* t. 3, p. 3 (n° 1988) */
                { id: "haj-01-03-30", titre: "Un seul pèlerinage, ou plusieurs ? Cela dépend des mots du testament", titre_ar: "وَحُجَّ عَنْهُ حِجَجٌ إنْ وَسِعَ وَقَالَ يُحَجُّ بِهِ لَا مِنْهُ وَإِلَّا فَمِيرَاثٌ" }, /* t. 3, p. 3 (n° 1989) */
                { id: "haj-01-03-31", titre: "L'argent qui reste revient aux héritiers", titre_ar: "كَوُجُودِهِ بِأَقَلَّ أَوْ تَطَوَّعَ غَيْرٌ" }, /* t. 3, p. 4 ; « ص » : « أَوْ تَطَوُّعِ غَيْرٍ » */
                { id: "haj-01-03-32", titre: "Sauf s'il a dit « que l'on fasse le pèlerinage pour moi avec cette somme » ? Deux lectures", titre_ar: "وَهَلْ إلَّا أَنْ يَقُولَ يُحَجُّ عَنِّي بِكَذَا فَحِجَجٌ تَأْوِيلَانِ" }, /* t. 3, p. 4 (n° 1990) */
                { id: "haj-01-03-32b", titre: "Il a voulu donner toute la somme à une personne précise : on la lui donne, si elle n'hérite pas", titre_ar: "وَدُفِعَ الْمُسَمَّى وَإِنْ زَادَ عَلَى أُجْرَتِهِ لِمُعَيَّنٍ لَا يَرِثُ فُهِمَ إعْطَاؤُهُ لَهُ" }, /* sans « ص » ; al-Dardīr, t. 2, p. 19 (n° 1991) */
                { id: "haj-01-03-33", titre: "Il a choisi quelqu'un sans fixer de somme : on peut augmenter le prix d'un tiers, puis on attend un peu", titre_ar: "وَإِنْ عَيَّنَ غَيْرَ وَارِثٍ وَلَمْ يُسَمِّ زِيدَ إنْ لَمْ يَرْضَ بِأُجْرَةِ مِثْلِهِ ثُلُثُهَا ثُمَّ تُرُبِّصَ" }, /* t. 3, p. 4 (n° 1992) */
                { id: "haj-01-03-34", titre: "Puis on engage un autre, mais seulement si le défunt n'avait jamais fait le pèlerinage", titre_ar: "ثُمَّ أُوجِرَ لِلصَّرُورَةِ فَقَطْ غَيْرُ عَبْدٍ وَصَبِيٍّ وَإِنْ امْرَأَةً" }, /* t. 3, p. 5 (n° 1993) */
                { id: "haj-01-03-35", titre: "Si l'on s'est trompé de bonne foi sur l'envoyé, on ne rembourse rien", titre_ar: "وَلَمْ يَضْمَنْ وَصِيٌّ دَفَعَ لَهُمَا مُجْتَهِدًا" }, /* t. 3, p. 6 (n° 1994) */
                { id: "haj-01-03-35b", titre: "La somme ne suffit pas depuis son pays : on fait partir quelqu'un de plus près", titre_ar: "وَإِنْ لَمْ يُوجَدْ بِمَا سَمَّى مِنْ مَكَانِهِ حُجَّ مِنْ الْمُمْكِنِ وَلَوْ سَمَّى إلَّا أَنْ يَمْنَعَ فَمِيرَاثٌ" }, /* sans « ص » ; al-Dardīr, t. 2, p. 20 */
                { id: "haj-01-03-36", titre: "L'envoyé que l'on a choisi doit partir lui-même", titre_ar: "وَلَزِمَهُ الْحَجُّ بِنَفْسِهِ" }, /* t. 3, p. 6 */
                { id: "haj-01-03-37", titre: "Il n'a pas besoin de témoins, sauf si c'est l'usage", titre_ar: "لَا الْإِشْهَادُ إلَّا أَنْ يُعْرَفَ" }, /* t. 3, p. 6 (n° 1995) */
                { id: "haj-01-03-38", titre: "S'il n'a pas été choisi en personne et qu'il meurt, son héritier peut le remplacer", titre_ar: "وَقَامَ وَارِثُهُ مَقَامَهُ فِيمَنْ يَأْخُذُهُ فِي حَجَّةٍ" }, /* t. 3, p. 6 */
                { id: "haj-01-03-39", titre: "L'obligation n'est pas effacée ; mais on reçoit la récompense de la dépense et des prières", titre_ar: "وَلَا يَسْقُطُ فَرْضُ مَنْ حُجَّ عَنْهُ وَلَهُ أَجْرُ النَّفَقَةِ وَالدُّعَاءِ" } /* t. 3, p. 7 (n° 1996) */
              ]
            }
          ]
        }
      ]
    }
  ]
});
