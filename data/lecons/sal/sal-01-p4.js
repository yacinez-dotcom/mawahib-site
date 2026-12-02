/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 4 — v4.3r
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 1 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : faṣl sal-01-01 (les temps de la prière), à partir de sal-01-01-23 (unité 87) — t. 1, p. 416 et suivantes.
   v4.0 : unité 87 — sal-01-01-23a, -23b, -24 (Mawāhib, t. 1, p. 416–418 ; al-Dardīr / al-Dasūqī, t. 1, p. 187–188)
          (2026-11-29) ; nouvelle partie : sal-01-p3.js atteint ≈ 150 Ko ; 23 découpé en deux sous-fiches ; anomalies n° 809 à 816.
   v4.1 : unité 88 — sal-01-01-25, -26, -26b, -27a, -27b, -28, -28b (Mawāhib, t. 1, p. 418–420 ; al-Dardīr / al-Dasūqī,
          t. 1, p. 188–189) (2026-11-29) ; 26b et 28b d'après al-Dardīr (passages absents du « ص ») ; 27 découpé en deux
          sous-fiches (27b : la « فَائِدَةٌ » des quatorze lieux) ; anomalies n° 817 à 826.
   v4.2 : unité 89 — audit des n° 809 à 826 (témoins ajoutés : Ibn Ghāzī 14605, p. 52–53, al-Zurqānī 14297, p. 270–272 ;
          alertes de 23a, 23b, 24, 26b, 28b complétées) ; puis sal-01-01-29a, -29b, -29c (Mawāhib, t. 1, p. 420–421 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 189–191) (2026-11-29) ; 29 découpé en trois sous-fiches ; matn corrigé (n° 827) ;
          anomalies n° 827 à 833.
   v4.3r : unité 90 refaite le 2026-12-01 (la v4.3 du 2026-11-29 est perdue) — synthèse du faṣl sal-01-01 (sal-01-01-syn,
          8 questions dont 3 mises en situation), d'après le rapport d'origine (docs/verifications/sal-01-unite90.md :
          mêmes questions, mêmes positions) ; réponses contrôlées sur les règles pratiques des 51 fiches du faṣl.
   Bāb découpé en parties de moins de 200 Ko ; historique des versions : l'en-tête de chaque partie. */
App.data.ajouterFiches([
  {
    id: "sal-01-01-23a",
    kitab: "sal", bab: "01", fasl: "01", ordre: 23,
    titre: "La surérogatoire est déconseillée après l'aube et après le ʿaṣr",
    titre_ar: "وَكُرِهَ بَعْدَ فَجْرٍ وَفَرْضِ عَصْرٍ إلَى أَنْ تَرْتَفِعَ قِيدَ رُمْحٍ وَتُصَلَّى الْمَغْرِبُ",
    objectif: "Savoir pendant quels deux temps la prière surérogatoire est déconseillée, où ils commencent et où ils finissent.",
    matn: "وَكُرِهَ بَعْدَ فَجْرٍ وَفَرْضِ عَصْرٍ إلَى أَنْ تَرْتَفِعَ قِيدَ رُمْحٍ وَتُصَلَّى الْمَغْرِبُ إلَّا رَكْعَتَيْ الْفَجْرِ وَالْوِرْدَ قَبْلَ الْفَرْضِ لِنَائِمٍ عَنْهُ وَجِنَازَةً وَسُجُودَ تِلَاوَةٍ قَبْلَ إسْفَارٍ وَاصْفِرَارٍ",
    regle_pratique: "La surérogatoire est déconseillée de l'aube vraie jusqu'à ce que le soleil soit monté de la hauteur d'une lance, et après avoir prié le ʿaṣr jusqu'à ce que le maghrib soit prié ; pendant le lever et le coucher eux-mêmes, elle est interdite (sal-01-01-22).",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "La surérogatoire faite dans ces temps n'est pas déclarée nulle par le texte ; celui qui l'a commencée l'interrompt par recommandation (al-Dardīr : « وَنَدْبًا إنْ كَانَ وَقْتَ كَرَاهَةٍ » ; voir sal-01-01-24)."
    },
    explication: "Après les temps d'interdiction, Khalīl donne les temps où la surérogatoire est déconseillée. Al-Ḥaṭṭāb : « فَذَكَرَ أَنَّ النَّفَلَ يُكْرَهُ فِي وَقْتَيْنِ ». Le premier va de l'aube vraie jusqu'à ce que le soleil se lève et monte de la hauteur d'une lance ; « قِيدَ » veut dire « قَدْرَ ». Le second va de la prière du ʿaṣr jusqu'au coucher et à la prière du maghrib. La phrase est construite en parallèle : « فَفِي كَلَامِهِ لَفٌّ وَنَشْرٌ مُرَتَّبٌ ». Le lever lui-même reste interdit : « فَتَحْرُمُ حِينَئِذٍ فَإِذَا طَلَعَتْ الشَّمْسُ زَالَ التَّحْرِيمُ وَعَادَتْ الْكَرَاهَةُ إلَى أَنْ تَرْتَفِعَ قِيدَ رُمْحٍ ». La lance est « مِنْ رِمَاحِ الْعَرَبِ » (al-Aqfahsī) ; al-Dardīr en donne la mesure : « وَهِيَ اثْنَا عَشَرَ شِبْرًا بِشِبْرٍ مُتَوَسِّطٍ ». Le temps déconseillé du soir commence après la prière du ʿaṣr, non à l'entrée de son temps ; al-Dasūqī : avant de prier le ʿaṣr, la surérogatoire « فَلَا بَأْسَ بِهِ بَلْ هُوَ مَنْدُوبٌ ». Al-Ḥaṭṭāb ajoute : « وَمَا ذَكَرَهُ الْمُصَنِّفُ مِنْ كَرَاهَةِ النَّافِلَةِ بَعْدَ الْفَجْرِ إلَّا مَا اسْتَثْنَاهُ هُوَ الْمَشْهُورُ ».",
    aqwal: [
      { auteur: "Avis de Khalīl, jugé répandu par al-Ḥaṭṭāb", avis: "La surérogatoire est déconseillée après l'aube, sauf les exceptions du matn (sal-01-01-23b).", statut: "mashhur" },
      { auteur: "Abū l-Ḥasan (rapporté par Ibn Yūnus, cité par le commentateur et al-Ḥaṭṭāb)", avis: "Entrant à la mosquée après l'aube, il priait quatre rakʿas : les deux de l'aube et deux de salutation de la mosquée ; Abū ʿImrān jugeait cet avis faible.", statut: "qawl" },
      { auteur: "Avis rapporté sans attribution (« وَقِيلَ », cité par le commentateur)", avis: "La surérogatoire est permise après l'aube tant qu'elle n'est pas longue.", statut: "qawl" },
      { auteur: "Mālik et d'autres de ses compagnons (al-Ikmāl, cité par al-Ḥaṭṭāb)", avis: "Il n'y a pas de mal à prier après l'aube jusqu'à six rakʿas ; on ne déconseille que beaucoup de prières, de peur de retarder le ṣubḥ.", statut: "qawl" },
      { auteur: "Al-Lakhmī (cité par al-Ḥaṭṭāb)", avis: "Il n'y a pas de mal à prier une surérogatoire après le coucher du soleil jusqu'à l'iqāma, et après l'aube jusqu'à l'iqāma.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (cité par Ibn Yūnus)", avis: "Il est de la sunna de déconseiller la prière après l'aube, sauf les deux rakʿas de l'aube.", statut: "non_precise" },
      { auteur: "Avis répandu rapporté par Ibn Nājī", avis: "Le moment entre le coucher du soleil et la prière du maghrib est un temps de défense.", statut: "mashhur" },
      { auteur: "Avis rapporté sans attribution par Ibn Nājī (« وَقِيلَ: لَا »)", avis: "Ce moment n'est pas un temps de défense.", statut: "qawl" },
      { auteur: "Ibn Rushd (choix rapporté par Ibn Nājī)", avis: "Ce n'est pas un temps de défense pour celui qui entre à la mosquée ; ça l'est pour celui qui s'y trouve déjà.", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr : « (وَكِرْهُ) النَّفَلُ (بَعْدَ) طُلُوعِ (فَجْرٍ) وَلَوْ لِدَاخِلِ مَسْجِدٍ », et après la prière du ʿaṣr, jusqu'à ce que le soleil monte d'une lance et que le maghrib soit prié ; al-Dasūqī : le lever et le coucher eux-mêmes restent interdits.",
    tarjih_hattab: null,
    tanbihat: [
      "Mālik, dans le livre d'Ibn al-Mawwāz : « إنَّ النَّاسَ لَيُنْكِرُونَ التَّنَفُّلَ بَعْدَ الْفَجْرِ وَمَا هُوَ بِالضَّيِّقِ جِدًّا ».",
      "Al-Ubbī, dans son commentaire de Muslim, rapporte d'an-Nawawī un consensus sur la réprobation dans ces deux temps ; il remarque que d'autres maîtres tardifs disent « interdit » et cite Ibn Ḥārith sur l'accord, sauf pour le prisonnier mené à la mort après le ʿaṣr : al-Walīd ibn Muslim rapporte de Mālik qu'il peut prier deux rakʿas, Ibn Nāfiʿ qu'il ne le peut pas (n° 815).",
      "Ibn al-Qāsim a entendu de Mālik que celui qui se rappelle, après une rakʿa du ʿaṣr, qu'il l'avait déjà prié en fait deux : « شَفَّعَهَا؛ لِأَنَّهُ لَمْ يَتَعَمَّدْ نَفْلًا ». Ibn Rushd : la défense est une précaution, « لِأَنَّ الْمَنْعَ مِنْ النَّفْلِ فِي الْوَقْتَيْنِ لِلذَّرِيعَةِ » ; c'est pourquoi celui qui n'a pas encore prié le ʿaṣr peut prier une surérogatoire après une autre prière.",
      "Ibn ʿArafa priait parfois après le ʿaṣr, les jours où il avait manqué ses prières habituelles de la journée.",
      "Ibn Nājī lit la réprobation au sens propre (« ظَاهِرُهُ أَنَّ الْكَرَاهَةَ عَلَى بَابِهَا ») ; entre le coucher et le maghrib, sur l'avis répandu, son maître permettait à celui qui entre de s'asseoir, et al-Shabībī préférait qu'il reste debout jusqu'à l'iqāma, pour sortir de la divergence.",
      "Ibn Rushd (al-Bayān) : « لَا خِلَافَ بَيْنَ أَهْلِ الْعِلْمِ فِي أَنَّ الصَّلَاةَ قَدْ حَلَّتْ بِغُرُوبِ الشَّمْسِ », mais le maghrib est alors dû, et l'on ne prie pas de surérogatoire avant lui ; pour celui qui attend à la mosquée entre l'adhān et l'iqāma, « وَمَا ذَهَبَ إلَيْهِ مَالِكٌ مِنْ كَرَاهَةِ ذَلِكَ أَظْهَرُ »."
    ],
    divergences: [
      "Concordance — les deux temps et leurs limites : al-Dasūqī explique la phrase comme al-Ḥaṭṭāb (réprobation, puis interdiction au lever, puis réprobation jusqu'à la hauteur d'une lance), « وَبِهَذَا التَّقْرِيرِ انْدَفَعَ الِاعْتِرَاضُ ».",
      "Concordance — la salutation de la mosquée. Al-Dardīr déconseille la surérogatoire après l'aube « وَلَوْ لِدَاخِلِ مَسْجِدٍ » ; al-Dasūqī : « خِلَافًا لِلَّخْمِيِّ », dont al-Ḥaṭṭāb cite l'avis contraire.",
      "Complément — entre le coucher et le maghrib. Al-Dardīr : « فَإِنْ دَخَلَ الْمَسْجِدَ قَبْلَ إقَامَتِهَا جَلَسَ », ce qui rejoint l'avis répandu rapporté par Ibn Nājī."
    ],
    exemple: "Un fidèle a prié le ʿaṣr à la mosquée ; il voudrait ajouter deux rakʿas surérogatoires en attendant un ami. C'est déconseillé jusqu'à ce que le maghrib soit prié. Un autre a fait ses deux rakʿas de l'aube chez lui ; arrivé à la mosquée avant le ṣubḥ, il s'assoit sans prier de salutation.",
    erreurs_frequentes: [
      "Croire que le temps déconseillé du soir commence à l'entrée du temps du ʿaṣr, alors qu'il commence après l'avoir prié.",
      "Croire que la réprobation prend fin dès que le soleil est levé ; elle dure jusqu'à ce qu'il soit monté d'une lance.",
      "Confondre ces temps déconseillés avec les temps interdits du lever et du coucher."
    ],
    termes: [
      { ar: "قِيدُ رُمْحٍ", translit: "qîdou roumh", def: "La hauteur d'une lance au-dessus de l'horizon ; selon al-Dardīr, une lance arabe de douze empans moyens." },
      { ar: "لَفٌّ وَنَشْرٌ مُرَتَّبٌ", translit: "laffoun wa nachroun mourattab", def: "Construction en parallèle : deux termes cités ensemble, puis deux compléments qui s'y rapportent dans le même ordre." },
      { ar: "الْفَجْرُ الصَّادِقُ", translit: "al-fajrou s-sâdiq", def: "L'aube vraie : la clarté qui s'étale sur l'horizon ; la réprobation de la surérogatoire commence avec elle." }
    ],
    quiz: [
      { q: "Selon al-Ḥaṭṭāb, quand commence le temps déconseillé du soir ?",
        choix: ["À l'entrée du temps du ʿaṣr", "Au jaunissement du soleil", "Au coucher du soleil", "Après avoir prié le ʿaṣr"],
        bonne: 3,
        explication: "« وَالْوَقْتُ الثَّانِي بَعْدَ إيقَاعِ صَلَاةِ الْعَصْرِ إلَى أَنْ تَغْرُبَ الشَّمْسُ وَتُصَلَّى الْمَغْرِبُ »." },
      { q: "Jusqu'à quand la surérogatoire est-elle déconseillée le matin ?",
        choix: ["Jusqu'à ce que le soleil soit monté de la hauteur d'une lance", "Jusqu'à la prière du ṣubḥ seulement", "Jusqu'à midi", "Jusqu'à ce que le bord du soleil paraisse"],
        bonne: 0,
        explication: "« وَعَادَتْ الْكَرَاهَةُ إلَى أَنْ تَرْتَفِعَ قِيدَ رُمْحٍ »." },
      { q: "Pendant le lever du soleil lui-même, la surérogatoire est :",
        choix: ["Déconseillée seulement", "Recommandée", "Interdite", "Permise si elle est courte"],
        bonne: 2,
        explication: "« فَتَحْرُمُ حِينَئِذٍ فَإِذَا طَلَعَتْ الشَّمْسُ زَالَ التَّحْرِيمُ وَعَادَتْ الْكَرَاهَةُ »." },
      { q: "Mise en situation : le temps du ʿaṣr est entré, mais un fidèle n'a pas encore prié le ʿaṣr ; il veut d'abord prier deux rakʿas surérogatoires. Selon al-Dasūqī :",
        choix: ["C'est déconseillé, le temps du ʿaṣr est entré", "Il n'y a pas de mal, c'est même recommandé", "C'est interdit", "Il doit d'abord attendre le jaunissement"],
        bonne: 1,
        explication: "« وَأَمَّا النَّفَلُ بَعْدَ دُخُولِ وَقْتِ الْعَصْرِ وَقَبْلَ أَدَائِهِ فَلَا بَأْسَ بِهِ بَلْ هُوَ مَنْدُوبٌ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "416–418" },
    alertes: [
      "Matn : Mawāhib (569/415), Minaḥ (21614, p. 180) et Bahrām (147313, p. 228) ont « وَتُصَلَّى الْمَغْرِبُ » (passif) ; al-Dardīr (21604/186) imprime « (وَكِرْهُ) » et « تُصَلِّيَ الْمَغْرِبَ » ; matn d'après Mawāhib (n° 809). Audit (unité 89) : Ibn Ghāzī (14605, p. 52) a aussi « وتُصَلَّى الْمَغْرِبُ » : confirmé.",
      "Al-Kharashī (91, p. 222) vocalise « قَيْدَ رُمْحٍ » ; al-Ḥaṭṭāb précise « وَالْقِيدُ بِكَسْرِ الْقَافِ » ; matn d'après lui (n° 811).",
      "Al-Ubbī cité (569/416) : « ابْنُ حَارِثٍ وَالِاتِّفَاقُ عَلَى الْمَنْعِ » : la ponctuation ne dit pas si l'accord est rapporté par Ibn Ḥārith ; la fiche le lit ainsi, sans le citer (n° 815).",
      "Le matn de la fiche est le segment complet ; ses exceptions sont traitées dans sal-01-01-23b. Le titre arabe n'en reprend que la première partie.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 187 (Shamela 21604, page 186) ; témoins : Minaḥ (21614, p. 180), al-Kharashī (91, p. 222), al-Mawwāq (21611, p. 342), Bahrām (147313, p. 228)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-23b",
    kitab: "sal", bab: "01", fasl: "01", ordre: 23,
    titre: "Ce qu'on peut prier dans ces deux temps : les deux rakʿas de l'aube, la prière de nuit manquée, le défunt, la prosternation de lecture",
    titre_ar: "إلَّا رَكْعَتَيْ الْفَجْرِ وَالْوِرْدَ قَبْلَ الْفَرْضِ لِنَائِمٍ عَنْهُ وَجِنَازَةً وَسُجُودَ تِلَاوَةٍ قَبْلَ إسْفَارٍ وَاصْفِرَارٍ",
    objectif: "Savoir quelles prières restent permises dans les temps déconseillés, et à quelles conditions.",
    matn: "وَكُرِهَ بَعْدَ فَجْرٍ وَفَرْضِ عَصْرٍ إلَى أَنْ تَرْتَفِعَ قِيدَ رُمْحٍ وَتُصَلَّى الْمَغْرِبُ إلَّا رَكْعَتَيْ الْفَجْرِ وَالْوِرْدَ قَبْلَ الْفَرْضِ لِنَائِمٍ عَنْهُ وَجِنَازَةً وَسُجُودَ تِلَاوَةٍ قَبْلَ إسْفَارٍ وَاصْفِرَارٍ",
    regle_pratique: "Après l'aube, on peut prier les deux rakʿas de l'aube, et sa prière de nuit habituelle si le sommeil l'a empêchée, avant le ṣubḥ et sans manquer le groupe ; après le ṣubḥ et après le ʿaṣr, on peut prier sur un défunt et faire la prosternation de lecture, tant que le jour n'a pas commencé à poindre (isfâr) ou que le soleil n'a pas jauni.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Le texte ne prévoit pas de conséquence ; passé l'isfâr ou le jaunissement, la prière sur le défunt est empêchée, sauf crainte qu'il ne s'altère (al-Shāmil, cité par al-Ḥaṭṭāb)."
    },
    explication: "Khalīl excepte de la réprobation quatre prières. Les deux rakʿas de l'aube. La prière de nuit (al-wird) de celui qui dort et la manque : al-Irshād, cité par al-Ḥaṭṭāb, dit « وَالنَّائِمُ عَنْ وِرْدِهِ إنْ أَصْبَحَ لِانْتِظَارِ الْجَمَاعَةِ صَلَّاهُ وَإِلَّا بَادَرَ إلَى فَرْضِهِ », car, dit Zarrūq, « صَلَاةَ الْجَمَاعَةِ أَهَمُّ مِنْ أَلْفِ أَلْفِ نَافِلَةٍ ». La permission ne vaut que pour celui que le sommeil a vaincu : « إنَّمَا سُومِحَ فِي ذَلِكَ لِمَنْ غَلَبَتْهُ عَيْنَاهُ عَنْهُ ». Al-Jazūlī en pose les conditions : « أَنْ يَكُونَ مِنْ عَادَتِهِ الِانْتِبَاهُ آخِرَ اللَّيْلِ وَلَهُ وِرْدٌ », et qu'il prie seul, sinon le mérite du groupe passe avant. Enfin, la prière sur le défunt et la prosternation de lecture, d'après la Mudawwana : « وَيَسْجُدُهَا قَارِئُهَا بَعْدَ الْعَصْرِ مَا لَمْ تَصْفَرَّ الشَّمْسُ وَبَعْدَ الصُّبْحِ مَا لَمْ يُسْفِرْ كَصَلَاةِ الْجِنَازَةِ ». Au moment même de l'isfâr et du jaunissement, al-Ḥaṭṭāb écrit « فَمَنَعَ الصَّلَاةَ عَلَيْهَا » et cite al-Shāmil : « إلَّا لِخَوْفِ تَغَيُّرِ مَيِّتٍ ». Al-Dardīr résume les conditions de la prière de nuit : « فَيُصَلِّيهِ بِهَذِهِ الْقُيُودِ الْأَرْبَعَةِ ».",
    aqwal: [
      { auteur: "At-Tawḍīḥ (cité par al-Ḥaṭṭāb)", avis: "Celui qui a retardé exprès sa prière de nuit ne la prie pas après l'aube.", statut: "mashhur" },
      { auteur: "Al-Jazūlī (Sharḥ al-Risāla, cité par al-Ḥaṭṭāb)", avis: "Il la prie tant qu'il ne craint pas de manquer le groupe.", statut: "qawl" },
      { auteur: "Al-Barādhiʿī (d'après ce qui ressort de son texte, cité par al-Ḥaṭṭāb)", avis: "Celui qui l'a retardée exprès est comme celui que le sommeil a vaincu ; on le lui a reproché, Mālik n'ayant parlé que de ce dernier.", statut: "qawl" },
      { auteur: "Al-Qalshānī (cité par al-Ḥaṭṭāb)", avis: "On peut aussi prier après l'aube le witr, la prière de l'éclipse de lune et la prosternation de lecture ; Ibn ʿAbd as-Salām rapporte qu'une petite surérogatoire (quatre ou six rakʿas) a été permise.", statut: "qawl" },
      { auteur: "Al-Shāmil de Bahrām (cité par al-Ḥaṭṭāb)", avis: "Entre l'isfâr et l'aube, et entre le jaunissement et la prière du ʿaṣr, trois avis : la Mudawwana permet dans les deux cas, al-Muwaṭṭaʾ et Ibn Ḥabīb donnent les deux autres, le troisième ne permettant qu'au matin.", statut: "non_precise" },
      { auteur: "Ibn Yūnus (via Ibn Nājī, cité par al-Ḥaṭṭāb)", avis: "Pour la prière sur le défunt faite dans un temps où elle n'est pas permise, comme au coucher : selon un avis, on ne la refait pas ; le second avis, attribué à Ibn al-Qāsim, est de lecture obscure (voir les alertes).", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr : « (إلَّا رَكْعَتَيْ الْفَجْرِ) وَالشَّفْعِ وَالْوِتْرِ بِلَا شَرْطٍ », la prière de nuit avec ses quatre conditions, la prière sur le défunt et la prosternation de lecture avant l'isfâr et le jaunissement ; à ces deux moments, « لَا فِيهِمَا فَيُكْرَهَانِ عَلَى الْمُعْتَمَدِ » (voir divergences).",
    tarjih_hattab: null,
    tanbihat: [
      "Zarrūq relève que la Risāla ne parle pas de la condition du groupe ; il juge plus juste la condition d'al-Irshād, tout en disant « لَكِنَّنِي لَمْ أَقِفْ عَلَيْهِ فِي غَيْرِ هَذَا الْمَوْضِعِ ».",
      "Al-Jazūlī rapporte deux avis sur la prière de l'éclipse de lune après l'aube ; l'auteur d'adh-Dhakhīra dit qu'on ne la prie pas.",
      "Une déduction tirée de la Mudawwana : la prosternation de lecture y est comparée à la prière sur le défunt, donc celle-ci n'est pas obligatoire : « عَلَى أَنَّ الْجِنَازَةَ غَيْرُ وَاجِبَةٍ » (Ibn Nājī, cité par al-Ḥaṭṭāb).",
      "Farʿ d'al-Burzulī : celui qui lit, dans une prière obligatoire faite en temps de défense, une sourate qui contient une prosternation se prosterne, « لِأَنَّهَا تَابِعَةٌ لِقِرَاءَةِ الْفَرِيضَةِ فَأَشْبَهَتْ سُجُودَ السَّهْوِ ».",
      "Al-Dasūqī : la prière de nuit, le shafʿ et le witr se prient avant le ṣubḥ ; « فَإِنْ صَلَّى الْفَرْضَ فَاتَ الْوَرْدُ ». Celui qui se les rappelle pendant les deux rakʿas de l'aube interrompt celles-ci ; s'il s'en souvient après, il les prie, puis refait les deux rakʿas de l'aube."
    ],
    divergences: [
      "Point à comparer — la prière sur le défunt à l'isfâr et au jaunissement. Al-Ḥaṭṭāb (avec al-Shāmil) la dit empêchée, sauf crainte que le défunt ne s'altère. Al-Dardīr la dit seulement déconseillée : « لَا فِيهِمَا فَيُكْرَهَانِ عَلَى الْمُعْتَمَدِ ». Al-Dasūqī : faite en temps déconseillé, elle ne se refait pas ; faite en temps interdit, Ibn al-Qāsim la fait refaire tant que le défunt n'est pas mis en terre, Ashhab non.",
      "Concordance — la prière de nuit. Les quatre conditions d'al-Dardīr (l'habitude, le sommeil qui l'a vaincu, ne pas craindre de manquer le groupe ni l'isfâr) reprennent celles d'al-Jazūlī et d'al-Irshād cités par al-Ḥaṭṭāb.",
      "Complément — le shafʿ et le witr. Al-Dardīr les ajoute aux deux rakʿas de l'aube « بِلَا شَرْطٍ » ; al-Ḥaṭṭāb ne cite le witr que d'après al-Qalshānī (n° 812)."
    ],
    exemple: "Une femme prie d'habitude deux rakʿas la nuit avant l'aube ; une nuit, le sommeil l'emporte et elle se réveille après l'aube. Elle prie seule chez elle : elle peut faire sa prière de nuit avant de prier le ṣubḥ, tant que le jour ne point pas. Après le ʿaṣr, elle lit un verset de prosternation : elle peut se prosterner tant que le soleil n'a pas jauni.",
    erreurs_frequentes: [
      "Croire qu'on peut, après l'aube, rattraper une prière de nuit qu'on a laissée exprès (avis répandu : non).",
      "Faire passer sa prière de nuit avant le ṣubḥ en groupe, au risque de le manquer.",
      "Croire qu'on peut prier sur un défunt au moment où le soleil jaunit sans aucune raison."
    ],
    termes: [
      { ar: "وِرْد", translit: "wird", def: "Part habituelle de prière (ou de lecture) que l'on fait la nuit ; on l'appelle aussi « ḥizb »." },
      { ar: "سُجُودُ التِّلَاوَةِ", translit: "soujoûdou t-tilâwa", def: "Prosternation de lecture : celle que l'on fait en lisant ou en entendant un verset de prosternation du Coran." },
      { ar: "خُسُوفُ الْقَمَرِ", translit: "khousoûfou l-qamar", def: "Éclipse de lune ; on discute si sa prière se fait après l'aube." }
    ],
    quiz: [
      { q: "Après l'aube, quelles prières le matn excepte-t-il de la réprobation ?",
        choix: ["Les deux rakʿas de l'aube et la prière de nuit manquée par sommeil", "Toute prière, si elle est courte", "Seulement la salutation de la mosquée", "Aucune"],
        bonne: 0,
        explication: "« إلَّا رَكْعَتَيْ الْفَجْرِ وَالْوِرْدَ قَبْلَ الْفَرْضِ لِنَائِمٍ عَنْهُ »." },
      { q: "Selon al-Irshād, que fait celui qui s'est endormi sans faire sa prière de nuit et qui attend le groupe du ṣubḥ ?",
        choix: ["Il ne la prie jamais", "Il la prie après le ṣubḥ", "Il la rattrape le lendemain", "Il la prie en attendant le groupe"],
        bonne: 3,
        explication: "« إنْ أَصْبَحَ لِانْتِظَارِ الْجَمَاعَةِ صَلَّاهُ وَإِلَّا بَادَرَ إلَى فَرْضِهِ »." },
      { q: "Jusqu'à quand peut-on prier sur un défunt après le ʿaṣr ?",
        choix: ["Jusqu'au coucher du soleil", "Tant que le soleil n'a pas jauni", "Jusqu'à la nuit", "Jamais après le ʿaṣr"],
        bonne: 1,
        explication: "Mudawwana : « بَعْدَ الْعَصْرِ مَا لَمْ تَصْفَرَّ الشَّمْسُ … كَصَلَاةِ الْجِنَازَةِ »." },
      { q: "Mise en situation : un homme veille tard, retarde exprès sa prière de nuit et ne la fait pas avant l'aube. Peut-il la prier après l'aube, selon l'avis répandu rapporté par at-Tawḍīḥ ?",
        choix: ["Oui, comme celui que le sommeil a vaincu", "Oui, s'il prie seul", "Non : la permission vise celui que le sommeil a vaincu", "Oui, mais après le ṣubḥ"],
        bonne: 2,
        explication: "« وَقَدْ صَرَّحَ فِي التَّوْضِيحِ بِأَنَّ الْمُؤَخِّرَ لِذَلِكَ عَمْدًا لَا يُصَلِّيهِ عَلَى الْمَشْهُورِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "416–418" },
    alertes: [
      "Matn : al-Dardīr (21604/186) lit « (وَ) إلَّا (الْوَرْدُ) » et « (وَ) إلَّا (جِنَازَةٌ وَسُجُودُ تِلَاوَةٍ) », au nominatif ; Mawāhib (569/415), Minaḥ (21614, p. 180) et Bahrām (147313, p. 228) ont « وَالْوِرْدَ … وَجِنَازَةً وَسُجُودَ » ; matn d'après Mawāhib (n° 810). Audit (unité 89) : Ibn Ghāzī (14605, p. 52) a aussi « والْوِرْدَ قَبْلَ الْفَرْضِ » : confirmé.",
      "Al-Qalshānī cité (569/416) : « يُرِيدُ وَالْأَوْتِرَةَ » : forme inhabituelle, probablement pour le witr ; non suivie (n° 812).",
      "Ibn Nājī cité (569/417) : « وَقِيلَ: مِثْلُهُ إنْ وَقَّتَ قَالَهُ ابْنُ الْقَاسِمِ » : phrase obscure ; al-Dasūqī et Minaḥ donnent à Ibn al-Qāsim la reprise tant que le défunt n'est pas mis en terre ; la fiche dit seulement qu'un avis fait refaire la prière (n° 813). Audit (unité 89) : al-Zurqānī (14297, p. 270) : « لو صلى الجنازة وقت منع أعيدت إن لم تدفن عند ابن القاسم وقال أشهب لا تعاد » ; la phrase d'Ibn Nājī reste obscure.",
      "Al-Dasūqī (21604/186) : « فَوَاتَ جَمَاعَةً » (on attend « جَمَاعَةٍ ») ; non cité (n° 816).",
      "Le titre arabe reprend la partie du matn qui énonce les exceptions ; le matn de la fiche est le segment complet.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 187 (Shamela 21604, page 186) ; témoins : Minaḥ (21614, p. 180–181)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-24",
    kitab: "sal", bab: "01", fasl: "01", ordre: 24,
    titre: "Celui qui a commencé une surérogatoire dans un temps de défense l'interrompt",
    titre_ar: "وَقَطَعَ مُحْرِمٌ بِوَقْتِ نَهْيٍ",
    objectif: "Savoir que la surérogatoire commencée dans un temps de défense s'interrompt, obligatoirement ou par recommandation selon le temps, sans être rattrapée.",
    matn: "وَقَطَعَ مُحْرِمٌ بِوَقْتِ نَهْيٍ",
    regle_pratique: "Celui qui commence une surérogatoire dans un temps de défense l'interrompt — obligatoirement dans un temps interdit, par recommandation dans un temps déconseillé — et n'a pas à la rattraper.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Dans un temps interdit, l'interrompre est obligatoire ; dans un temps déconseillé, seulement recommandé (al-Dardīr : « وُجُوبًا إنْ كَانَ وَقْتَ تَحْرِيمٍ وَنَدْبًا إنْ كَانَ وَقْتَ كَرَاهَةٍ »). Dans les deux cas, pas de rattrapage."
    },
    explication: "Al-Ḥaṭṭāb : « سَوَاءٌ كَانَ وَقْتَ كَرَاهَةٍ، أَوْ وَقْتَ تَحْرِيمٍ ». At-Tawḍīḥ ajoute, d'après Ibn Shās : « وَلَا قَضَاءَ عَلَيْهِ », et Ibn ʿArafa rapporte la même chose d'an-Nawādir. Mais l'interruption n'a pas la même force partout : « لَكِنَّ الْقَطْعَ فِي وَقْتِ الْكَرَاهَةِ عَلَى الِاسْتِحْبَابِ », comme il ressort d'Ibn Nājī : « لِأَنَّ مَنْ تَلَبَّسَ بِمَكْرُوهٍ ثُمَّ ذَكَرَ فَإِنَّهُ يُؤْمَرُ بِقَطْعِهِ اسْتِحْبَابًا ». Al-Dardīr dit de même. Il ajoute que l'interruption vaut même après une rakʿa ; après deux rakʿas complètes, « فَيَنْبَغِي عَدَمُ الْقَطْعِ لِخِفَّةِ الْأَمْرِ بِالسَّلَامِ ». L'ordre d'interrompre montre que la prière a bien commencé : « وَالْأَمْرُ بِالْقَطْعِ مُشْعِرٌ بِانْعِقَادِهِ ».",
    aqwal: [
      { auteur: "Ibn Shās (cité par at-Tawḍīḥ et al-Ḥaṭṭāb) ; Ibn ʿArafa d'après an-Nawādir", avis: "Celui qui interrompt n'a pas de rattrapage à faire.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (cité par Ibn Nājī, via al-Ḥaṭṭāb)", avis: "La parole d'Ibn al-Ḥājib « وَمَنْ أَحْرَمَ فِي وَقْتِ نَهْيٍ قَطَعَ » donne à penser que ces temps sont interdits.", statut: "qawl" },
      { auteur: "Ibn Nājī (cité par al-Ḥaṭṭāb)", avis: "Ce n'est pas une preuve : celui qui a commencé un acte déconseillé l'interrompt par recommandation ; la parole d'Ibn al-Ḥājib peut s'entendre ainsi.", statut: "non_precise" },
      { auteur: "Al-Shāwī et le maître d'al-Dasūqī (rapportés par al-Dasūqī)", avis: "La prière commencée au lever ou au coucher du soleil est nulle, la cause de la défense étant liée au temps.", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr : « (وَقَطْعُ مُحْرِمٍ) بِنَافِلَةٍ (بِوَقْتِ نَهْيٍ) وُجُوبًا إنْ كَانَ وَقْتَ تَحْرِيمٍ وَنَدْبًا إنْ كَانَ وَقْتَ كَرَاهَةٍ » … « وَلَا قَضَاءَ عَلَيْهِ » (la phrase continue après la note d'al-Dasūqī, page suivante).",
    tarjih_hattab: "Al-Ḥaṭṭāb tire d'Ibn Nājī que l'interruption n'est que recommandée dans un temps déconseillé : « كَمَا يُفْهَمُ مِنْ كَلَامِ ابْنِ نَاجِي الْمُتَقَدِّمِ » (Shamela colle le mot suivant au « ص »).",
    tanbihat: [
      "Ibn Nājī ajoute la définition qui fonde sa réponse : « لِأَنَّ حَقِيقَةَ الْمَكْرُوهِ مَا فِي تَرْكِهِ الثَّوَابُ », et cite Ibn Rushd, qui donne parmi trois avis sur la surérogatoire après le vendredi qu'elle est « مَكْرُوهٌ يُثَابُ بِتَرْكِهِ وَلَا يَأْثَمُ بِفِعْلِهِ ».",
      "Témoin : al-Mawwāq (21611, p. 343) cite al-Majmūʿa : « لَوْ أَحْرَمَ فِي وَقْتِ نَهْيٍ قَطَعَ وَلَا قَضَاءَ », et Ibn Rushd : celui qui commence le ʿaṣr et se rappelle, avant de s'incliner, qu'il l'avait prié « فَالْأَظْهَرُ أَنَّهُ يَقْطَعُ »."
    ],
    divergences: [
      "Concordance — la force de l'interruption : obligatoire dans un temps interdit, recommandée dans un temps déconseillé, chez al-Ḥaṭṭāb (par Ibn Nājī) comme chez al-Dardīr ; pas de rattrapage chez les deux.",
      "Complément — le sermon du vendredi. Al-Dasūqī : l'interruption vaut que l'on ait commencé exprès, par oubli ou par ignorance, sauf pour celui qui entre pendant le sermon et commence par ignorance ou oubli : il n'interrompt pas, « مُرَاعَاةً لِمَذْهَبِ الشَّافِعِيِّ ». Al-Ḥaṭṭāb n'en parle pas ici.",
      "Complément — après deux rakʿas, et la prière sur le défunt. Al-Dardīr ne fait pas interrompre après deux rakʿas complètes ; il fait refaire la prière sur le défunt faite en temps interdit tant que le défunt n'est pas mis en terre, sauf crainte qu'il ne s'altère.",
      "Complément — la validité. Al-Dasūqī rapporte que d'autres (al-Shāwī, son maître) tiennent pour nulle la prière commencée au lever ou au coucher ; al-Ḥaṭṭāb n'en parle pas."
    ],
    exemple: "Un fidèle commence deux rakʿas surérogatoires sans voir que le soleil commence à se coucher : il les interrompt aussitôt, et n'a rien à rattraper. Un autre commence deux rakʿas après avoir prié le ʿaṣr, alors que le soleil est encore haut : il les interrompt par recommandation, car c'est un temps seulement déconseillé.",
    erreurs_frequentes: [
      "Croire qu'il faut terminer la surérogatoire commencée par erreur dans un temps de défense.",
      "Croire qu'il faut rattraper la surérogatoire interrompue.",
      "Croire que l'interruption est obligatoire de la même façon dans le temps déconseillé et dans le temps interdit."
    ],
    termes: [
      { ar: "مُحْرِم", translit: "mouhrim", def: "Ici : celui qui a commencé une prière par le takbīr d'entrée (iḥrām) ; non le pèlerin." },
      { ar: "اِنْعِقَاد", translit: "inʿiqâd", def: "Le fait qu'un acte d'adoration ait commencé valablement ; l'ordre d'interrompre suppose que la prière a commencé." }
    ],
    quiz: [
      { q: "Celui qui commence une surérogatoire pendant le coucher du soleil :",
        choix: ["La termine, puis la refait", "L'interrompt obligatoirement", "La termine sans rien faire d'autre", "L'interrompt et la rattrape après le maghrib"],
        bonne: 1,
        explication: "Al-Dardīr : « وُجُوبًا إنْ كَانَ وَقْتَ تَحْرِيمٍ » ; « وَلَا قَضَاءَ عَلَيْهِ »." },
      { q: "Dans un temps seulement déconseillé, l'interruption est :",
        choix: ["Interdite", "Obligatoire", "Recommandée", "Permise seulement avant la première rakʿa"],
        bonne: 2,
        explication: "« لَكِنَّ الْقَطْعَ فِي وَقْتِ الْكَرَاهَةِ عَلَى الِاسْتِحْبَابِ »." },
      { q: "Doit-on rattraper la surérogatoire interrompue ?",
        choix: ["Non", "Oui, dans le temps permis suivant", "Oui, le lendemain", "Seulement si elle était vouée"],
        bonne: 0,
        explication: "Ibn Shās, cité par at-Tawḍīḥ : « وَلَا قَضَاءَ عَلَيْهِ »." },
      { q: "Mise en situation : après le ʿaṣr, un fidèle a déjà fini deux rakʿas surérogatoires quand il se rend compte du temps. Selon al-Dardīr :",
        choix: ["Il refait ses deux rakʿas plus tard", "Il doit s'arrêter avant de saluer et recommencer", "Il ajoute deux rakʿas", "Il n'interrompt pas : il ne lui reste que le salut"],
        bonne: 3,
        explication: "« وَأَمَّا بَعْدَ تَمَامِ رَكْعَتَيْنِ فَيَنْبَغِي عَدَمُ الْقَطْعِ لِخِفَّةِ الْأَمْرِ بِالسَّلَامِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "418" },
    alertes: [
      "Matn : Mawāhib (569/417), Minaḥ (21614, p. 181), al-Kharashī (91, p. 223) et al-Mawwāq (21611, p. 343) ont le verbe « وَقَطَعَ مُحْرِمٌ » ; al-Dardīr (21604/186) et le lemme d'al-ʿAdawī (91, p. 223) ont le nom « وَقَطْعُ مُحْرِمٍ » ; matn d'après Mawāhib (n° 814). Audit (unité 89) : Ibn Ghāzī (14605, p. 53) a aussi « وقَطَعَ مُحْرِمٌ بِوَقْتِ نَهْيٍ » : confirmé.",
      "Qualification : l'interruption est obligatoire dans un temps interdit et recommandée dans un temps déconseillé ; le champ hukm ne peut porter qu'une valeur, il indique la plus forte.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 187–188 (Shamela 21604, pages 186–187) ; témoins : Minaḥ (21614, p. 181), al-Mawwāq (21611, p. 343)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-25",
    kitab: "sal", bab: "01", fasl: "01", ordre: 25,
    titre: "On peut prier là où se couchent les vaches et les moutons",
    titre_ar: "وَجَازَتْ بِمَرْبِضِ بَقَرٍ، أَوْ غَنَمٍ",
    objectif: "Savoir que la prière est permise à l'endroit où se couchent les bovins et les ovins, et pourquoi.",
    matn: "وَجَازَتْ بِمَرْبِضِ بَقَرٍ، أَوْ غَنَمٍ",
    regle_pratique: "On peut prier à l'endroit où se couchent les vaches ou les moutons, même sans y étendre de tapis, car leur urine et leurs excréments sont purs.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Le texte ne prévoit pas de conséquence : la prière faite à cet endroit est valable."
    },
    explication: "Avec ce segment, Khalīl passe des temps de la prière aux lieux. Al-Ḥaṭṭāb rappelle d'abord la règle de base : « إذَا تُيُقِّنَتْ النَّجَاسَةُ فِي مَوْضِعٍ لَمْ تَجُزْ الصَّلَاةُ فِيهِ » ; qui y prie en le sachant et en le pouvant « أَعَادَ الصَّلَاةَ أَبَدًا ». Les autres lieux sont soit permis, soit déconseillés, et Khalīl les énumère. Le premier lieu permis est le « marbid », que al-Dardīr explique : « أَيْ بِمَحَلِّ رُبُوضِ أَيْ بُرُوكِ ». Al-Dasūqī précise : « أَيْ مِنْ غَيْرِ فُرُشٍ يُصَلَّى عَلَيْهِ ». La raison : l'endroit est sûr, « لِأَنَّ بَوْلَهَا وَرَجِيعَهَا طَاهِرَانِ ». Al-Mawwāq cite la Mudawwana : « أَجَازَ مَالِكٌ الصَّلَاةَ فِي مَرَابِضِ الْغَنَمِ », et Ibn al-Qāsim y joint les vaches.",
    aqwal: [
      { auteur: "Mālik (Mudawwana, cité par al-Mawwāq)", avis: "La prière est permise dans les enclos où se couchent les moutons ; Ibn al-Qāsim : et les vaches.", statut: "non_precise" },
      { auteur: "Un lexicographe rapporté par Khalīl dans at-Tawḍīḥ (cité par al-Ḥaṭṭāb)", avis: "Le mot « marbid » se dit des vaches ; pour les moutons, on dit « marâh ». Ibn al-Furāt lui oppose le hadith d'al-Bukhārī : « يُصَلِّي فِي مَرَابِضِ الْغَنَمِ ».", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr : « (وَجَازَتْ) الصَّلَاةُ (بِمَرْبِضٍ) أَيْ بِمَحَلِّ رُبُوضِ أَيْ بُرُوكِ (بَقَرٍ أَوْ غَنَمٍ) » ; al-Dasūqī : sans rien y étendre.",
    tarjih_hattab: null,
    tanbihat: [
      "Khalīl a la même formule qu'Ibn al-Ḥājib ; dans at-Tawḍīḥ, il note que le mot « marbid » est employé pour les moutons, ce qu'un autre conteste.",
      "Al-Ḥaṭṭāb pose la règle générale avant les lieux : une impureté certaine interdit le lieu ; hors de ce cas, le lieu est permis ou déconseillé."
    ],
    divergences: [
      "Complément — la condition de sûreté. Al-Dardīr ne rapporte la condition « إنْ أُمِنَتْ » qu'aux quatre lieux nommés après « كَ » (sal-01-01-26 et 26b), l'enclos étant toujours sûr ; al-Dasūqī objecte que leur sperme est impur, et qu'il vaut mieux rapporter la condition aux lieux d'avant et d'après."
    ],
    exemple: "Un berger, à l'heure du ẓuhr, se trouve dans l'enclos où ses moutons se couchent. Il peut y prier directement sur le sol, sans tapis, s'il ne voit pas d'impureté à sa place.",
    erreurs_frequentes: [
      "Croire que l'enclos des moutons ou des vaches est un lieu impur pour la prière.",
      "Confondre l'enclos des moutons avec celui des chameaux, où la prière est déconseillée (sal-01-01-28)."
    ],
    termes: [
      { ar: "مَرْبِض", translit: "marbid", def: "Endroit où les vaches ou les moutons se couchent (al-Dardīr : « بِمَحَلِّ رُبُوضِ أَيْ بُرُوكِ ») ; on y prie sans tapis." },
      { ar: "مَرَاح", translit: "marâh", def: "Autre nom de l'endroit où les moutons se couchent pour la sieste et la nuit (al-Dasūqī)." }
    ],
    quiz: [
      { q: "Peut-on prier dans l'enclos où se couchent les moutons ?",
        choix: ["Oui, c'est permis", "Non, c'est interdit", "Seulement sur un tapis", "Seulement en voyage"],
        bonne: 0,
        explication: "« وَجَازَتْ بِمَرْبِضِ بَقَرٍ، أَوْ غَنَمٍ » ; al-Dasūqī : « مِنْ غَيْرِ فُرُشٍ »." },
      { q: "Pourquoi, selon al-Dasūqī, cet endroit est-il sûr ?",
        choix: ["Parce qu'on le nettoie chaque jour", "Parce que les bêtes n'y restent pas", "Parce que leur urine et leurs excréments sont purs", "Parce que la terre purifie tout"],
        bonne: 2,
        explication: "« لِأَنَّ بَوْلَهَا وَرَجِيعَهَا طَاهِرَانِ »." },
      { q: "Selon al-Ḥaṭṭāb, que doit faire celui qui prie sciemment, pouvant faire autrement, sur un endroit dont l'impureté est certaine ?",
        choix: ["Rien", "Refaire la prière, même après son temps", "Une prosternation d'oubli", "Refaire la prière dans le temps seulement"],
        bonne: 1,
        explication: "« وَأَنَّهُ إنْ صَلَّى فِيهِ ذَاكِرًا قَادِرًا أَعَادَ الصَّلَاةَ أَبَدًا »." },
      { q: "Mise en situation : un éleveur prie dans l'étable de ses vaches, à même le sol, sans voir d'impureté. Sa prière est-elle valable ?",
        choix: ["Non, il doit la refaire", "Seulement s'il a étendu un tapis", "Elle est valable mais déconseillée comme dans une église", "Oui, l'étable des vaches est un lieu permis"],
        bonne: 3,
        explication: "Al-Dardīr : « (وَجَازَتْ) الصَّلَاةُ (بِمَرْبِضٍ) » ; Ibn al-Qāsim y joint les vaches." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "418" },
    alertes: [
      "Matn : al-Mawwāq (21611, p. 343) a « بِمَرْبِضِ بَقَرٍ وَغَنَمٍ » ; Mawāhib (569/417), le Mukhtaṣar seul (11355, p. 28), Minaḥ (21614, p. 181), al-Kharashī (91, p. 224), Bahrām (147313, p. 231) et al-Dardīr ont « أَوْ » ; matn d'après Mawāhib (n° 817).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 188–189 (Shamela 21604, pages 187–188) ; témoins : al-Mawwāq (21611, p. 343), al-Kharashī (91, p. 224)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-26",
    kitab: "sal", bab: "01", fasl: "01", ordre: 26,
    titre: "On peut prier au cimetière, même celui des non-musulmans",
    titre_ar: "كَمَقْبَرَةٍ، وَلَوْ لِمُشْرِكٍ",
    objectif: "Savoir que la prière est permise au cimetière, à quelle condition, et quels avis s'y opposent.",
    matn: "كَمَقْبَرَةٍ، وَلَوْ لِمُشْرِكٍ",
    regle_pratique: "On peut prier dans un cimetière, même de non-musulmans, à condition d'être sûr que la place où l'on prie est pure (qu'aucun reste des morts n'y apparaît).",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Si l'on n'était pas sûr de la place, voir sal-01-01-26b : on refait la prière dans son temps si l'on doutait, à jamais si l'impureté était certaine ou probable."
    },
    explication: "Al-Ḥaṭṭāb cite la Mudawwana : « وَجَائِزٌ أَنْ يُصَلَّى فِي الْمَقْبَرَةِ وَعَلَى الثَّلْجِ وَفِي الْحَمَّامِ إذَا كَانَ مَكَانُهُ طَاهِرًا ». Ibn Nājī : la Mudawwana vise aussi les cimetières des non-musulmans, « وَهُوَ كَذَلِكَ وَيُرِيدُ مَا لَمْ تَظْهَرْ أَجْزَاءُ الْمَوْتَى », car il tient le mort pour impur. Al-Dardīr étend la permission : « وَلَوْ عَلَى الْقَبْرِ أَوْ بِلَا حَائِلٍ عَامِرَةً أَوْ دَارِسَةً مَنْبُوشَةً أَوْ لَا ». Il la soumet à la condition « إنْ أُمِنَتْ … مِنْ النَّجَسِ », qu'il rapporte aux quatre lieux nommés après « كَ » : le cimetière, le dépôt d'ordures, le milieu du chemin et l'abattoir. Al-Dasūqī précise : « بِأَنْ يَعْتَقِدَ أَوْ يَظُنَّ طَهَارَةَ الْمَحَلِّ الَّذِي يُصَلِّي عَلَيْهِ ».",
    aqwal: [
      { auteur: "Avis répandu (Ibn Nājī, cité par al-Ḥaṭṭāb)", avis: "La prière y est permise sans distinction, si l'on est à l'abri des restes des morts.", statut: "mashhur" },
      { auteur: "Abū Muṣʿab (rapport de Mālik, via Ibn Nājī)", avis: "Elle y est déconseillée sans distinction.", statut: "qawl" },
      { auteur: "ʿAbd al-Wahhāb (via Ibn Nājī)", avis: "Déconseillée dans un cimetière récent ; non permise dans un ancien qui a été fouillé, sauf si l'on y étend quelque chose de pur ; déconseillée dans les cimetières des non-musulmans sans distinction.", statut: "qawl" },
      { auteur: "Ibn al-Jallāb (via Ibn Nājī ; les deux derniers rapportés par al-Lakhmī)", avis: "Pas de mal dans un cimetière récent ; déconseillée dans un ancien.", statut: "qawl" },
      { auteur: "Avis rapporté sans attribution (via Ibn Nājī)", avis: "Permise dans les cimetières des musulmans, déconseillée dans ceux des non-musulmans.", statut: "qawl" },
      { auteur: "Ibn al-Qāsim (cité par al-Mawwāq)", avis: "Le hadith qui défend de prier au cimetière vise le cimetière des non-musulmans.", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr : permis « (وَلَوْ لِمُشْرِكٍ) خِلَافًا لِمَنْ قَالَ بِعَدَمِ الْجَوَازِ فِي مَقْبَرَتِهِمْ », si l'endroit est sûr ; voir divergences pour al-Mawwāq.",
    tarjih_hattab: null,
    tanbihat: [
      "Le bain public (ḥammām) : la Mudawwana le permet si la place est pure ; Ibn Nājī : « هُوَ الْمَشْهُورُ، وَقِيلَ: إنَّهَا مَكْرُوهَةٌ ».",
      "Le mot « مَقْبَرَة » se dit avec les trois voyelles sur le bāʾ, la kasra étant rare (aṭ-Ṭībī, cité par al-Ḥaṭṭāb).",
      "Al-Dasūqī répond à l'objection du cimetière fouillé : on peut croire ou penser pure la place où l'on prie, ou appliquer la règle de Mālik qui fait passer le principe (la pureté) avant le plus fréquent (l'impureté)."
    ],
    divergences: [
      "Point à comparer — le cimetière des non-musulmans. Al-Ḥaṭṭāb (par Ibn Nājī) et al-Dardīr le permettent avec la condition de sûreté. Al-Dasūqī rapporte d'al-Bunānī : « الَّذِي فِي الْمَوَّاقِ تَرْجِيحُ هَذَا الْقَوْلِ », l'avis contraire ; al-Mawwāq (21611, p. 344) cite la Risāla, « وَنَهَى عَنْ الصَّلَاةِ فِي مَقْبَرَةِ الْمُشْرِكِينَ وَكَنَائِسِهِمْ ».",
      "Complément — prier sur la tombe et dans un cimetière fouillé. Al-Dardīr le permet, sous la condition de sûreté ; al-Ḥaṭṭāb rapporte l'avis contraire de ʿAbd al-Wahhāb pour le cimetière ancien fouillé, sans trancher."
    ],
    exemple: "En voyage, un musulman est surpris par l'heure du ʿaṣr près d'un vieux cimetière chrétien. Il cherche une place où il ne voit ni os ni terre remuée, et y prie : sa prière est permise.",
    erreurs_frequentes: [
      "Croire que la prière au cimetière est toujours interdite.",
      "Oublier la condition : la place doit être sûre (pas de restes des morts)."
    ],
    termes: [
      { ar: "مَقْبَرَة", translit: "maqbara", def: "Cimetière ; le bāʾ se lit avec les trois voyelles, la kasra est rare." },
      { ar: "دَارِسَة", translit: "dârisa", def: "Effacé, en ruine : se dit d'un cimetière ou d'une église abandonnés dont les traces ont disparu." },
      { ar: "تَرْجِيحُ الْأَصْلِ عَلَى الْغَالِبِ", translit: "tarjîhou l-asli ʿalâ l-ghâlib", def: "Faire passer le principe (ici, la pureté du sol) avant ce qui arrive le plus souvent (l'impureté) ; règle suivie par Mālik dans ces lieux." }
    ],
    quiz: [
      { q: "Selon l'avis répandu rapporté par Ibn Nājī, la prière au cimetière est :",
        choix: ["Interdite", "Déconseillée", "Permise si l'on est à l'abri des restes des morts", "Obligatoire à refaire"],
        bonne: 2,
        explication: "« تَجُوزُ الصَّلَاةُ فِيهَا مُطْلَقًا إذَا أَمِنَ مِنْ أَجْزَاءِ الْمَوْتَى وَهُوَ الْمَشْهُورُ »." },
      { q: "Le matn vise-t-il aussi le cimetière des non-musulmans ?",
        choix: ["Oui : « وَلَوْ لِمُشْرِكٍ »", "Non, seulement celui des musulmans", "Seulement s'il est récent", "Seulement en voyage"],
        bonne: 0,
        explication: "Al-Dardīr : « (وَلَوْ لِمُشْرِكٍ) خِلَافًا لِمَنْ قَالَ بِعَدَمِ الْجَوَازِ فِي مَقْبَرَتِهِمْ »." },
      { q: "Qui rapporte l'avis selon lequel la prière au cimetière est déconseillée sans distinction ?",
        choix: ["Ibn al-Jallāb", "Ibn al-Qāsim", "Al-Dardīr", "Abū Muṣʿab"],
        bonne: 3,
        explication: "« وَقِيلَ: تُكْرَهُ مُطْلَقًا رَوَاهُ أَبُو مُصْعَبٍ »." },
      { q: "Mise en situation : dans un cimetière, une tombe récente a été ouverte et l'on voit des ossements à côté. Une personne veut prier juste à cet endroit. Selon la condition d'al-Dardīr :",
        choix: ["Elle peut, le cimetière est permis", "Elle ne doit pas : l'endroit n'est pas sûr", "Elle peut, si elle prie vite", "Elle peut, si c'est un cimetière de musulmans"],
        bonne: 1,
        explication: "La permission dépend de « إنْ أُمِنَتْ … مِنْ النَّجَسِ » ; Ibn Nājī : « مَا لَمْ تَظْهَرْ أَجْزَاءُ الْمَوْتَى »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "418–419" },
    alertes: [
      "Ibn Nājī cité (569/418) : « عَلَى ثَلَاثَةِ أَقْوَالٍ », puis cinq avis sont donnés ; la fiche les rapporte tous, sans reprendre le nombre (n° 818).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 188 (Shamela 21604, page 187) ; témoin : al-Mawwāq (21611, p. 343–344)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-26b",
    kitab: "sal", bab: "01", fasl: "01", ordre: 26,
    titre: "Le dépôt d'ordures, le milieu du chemin et l'abattoir : permis s'ils sont sûrs",
    titre_ar: "وَمَزْبَلَةٍ وَمَحَجَّةٍ وَمَجْزَرَةٍ إنْ أُمِنَتْ مِنْ النَّجَسِ وَإِلَّا فَلَا إعَادَةَ عَلَى الْأَحْسَنِ إنْ لَمْ تَتَحَقَّقْ",
    objectif: "Savoir à quelle condition on peut prier dans un dépôt d'ordures, au milieu d'un chemin ou dans un abattoir, et ce qu'on fait si l'on doutait de la pureté.",
    matn: "وَمَزْبَلَةٍ وَمَحَجَّةٍ وَمَجْزَرَةٍ إنْ أُمِنَتْ مِنْ النَّجَسِ وَإِلَّا فَلَا إعَادَةَ عَلَى الْأَحْسَنِ إنْ لَمْ تَتَحَقَّقْ",
    regle_pratique: "On peut prier dans un dépôt d'ordures, au milieu d'un chemin ou dans un abattoir si l'on est sûr que la place est pure ; si l'on en doutait, on n'est pas tenu de refaire la prière, on la refait seulement dans son temps ; si l'impureté était certaine ou probable, on la refait à jamais.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Doute sur la pureté : reprise dans le temps (al-Dardīr : « فَلَا إعَادَةَ) وَاجِبَةً بَلْ يُعِيدُ فِي الْوَقْتِ »). Impureté certaine ou probable : « أُعِيدَتْ أَبَدًا وُجُوبًا »."
    },
    explication: "Ce passage manque dans le « ص » de Mawāhib ; la fiche suit al-Dardīr et al-Dasūqī. Les trois lieux s'ajoutent au cimetière. Le dépôt d'ordures est le « مَوْضِعُ طَرْحِ الزِّبْلِ ». Le milieu du chemin : « جَادَّةُ الطَّرِيقِ أَيْ وَسَطُهَا ». L'abattoir : « مَوْضِعُ الْجَزْرِ أَيْ الْمَحَلُّ الْمُعَدُّ لِذَلِكَ ». La condition, pour al-Dardīr, vaut pour les quatre lieux qui suivent « كَ » ; al-Dasūqī en donne le sens : « أَيْ بِأَنْ تُحَقِّقَ أَوْ ظَنَّ طَهَارَةَ الْمَوْضِعِ الَّذِي صَلَّى فِيهِ مِنْهَا ». Quand la place n'est pas sûre, al-Dardīr distingue deux cas. Si l'on doutait : « (فَلَا إعَادَةَ) وَاجِبَةً بَلْ يُعِيدُ فِي الْوَقْتِ (عَلَى الْأَحْسَنِ) ». Si l'impureté était certaine ou probable : « فَإِنْ تَحَقَّقَتْ بِأَنْ عُلِمَتْ أَوْ ظُنَّتْ أُعِيدَتْ أَبَدًا وُجُوبًا ». Al-Dasūqī résume : la reprise dans le temps est « عَلَى الرَّاجِحِ بِنَاءً عَلَى تَرْجِيحِ الْأَصْلِ عَلَى الْغَالِبِ وَهُوَ قَوْلُ مَالِكٍ ».",
    aqwal: [
      { auteur: "Mālik (d'après al-Dasūqī et Minaḥ)", avis: "En cas de doute, on refait la prière dans son temps, en faisant passer le principe de pureté avant le plus fréquent.", statut: "rajih" },
      { auteur: "Ibn Ḥabīb (d'après al-Dasūqī et Minaḥ)", avis: "En cas de doute, celui qui a prié exprès ou par ignorance refait la prière à jamais, en faisant passer le plus fréquent avant le principe.", statut: "qawl" },
      { auteur: "Ibn Bashīr (cité par al-Mawwāq)", avis: "Sans certitude d'impureté dans le dépôt d'ordures, l'abattoir ou la voie publique, l'avis répandu est qu'on ne refait la prière que dans son temps, exprès ou non.", statut: "mashhur" }
    ],
    muatamad: "Confirmé par al-Dardīr et al-Dasūqī : prière permise si la place est sûre ; en cas de doute, reprise dans le temps « عَلَى الرَّاجِحِ » ; impureté certaine ou probable, reprise à jamais.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dasūqī excepte le milieu du chemin quand on y prie parce que la mosquée est trop petite : « فَإِنَّ الصَّلَاةَ فِيهَا حِينَئِذٍ جَائِزَةٌ وَلَا إعَادَةَ مَعَ الشَّكِّ » ; Zarrūq, cité par al-Ḥaṭṭāb dans la remarque suivante (sal-01-01-27b), dit de même : « وَأَمَّا لِضِيقِ الْمَسْجِدِ فَيَجُوزُ ».",
      "Le « الْأَحْسَنِ » du matn : Minaḥ précise que c'est le jugement d'un savant de l'école autre que les quatre (« عِنْدَ بَعْضِ أَهْلِ الْمَذْهَبِ غَيْرِ الْأَرْبَعَةِ »), selon la langue de Khalīl (Module 0)."
    ],
    divergences: [
      "Concordance — al-Ḥaṭṭāb, sous le segment 27b, compte le chemin, l'abattoir et le dépôt d'ordures parmi les lieux où la prière est déconseillée (d'après adh-Dhakhīra), et cite Zarrūq : pas de divergence sur la pureté de ces lieux une fois effacés. La condition de sûreté d'al-Dardīr rejoint cette distinction.",
      "Complément — tout ce passage. Il manque dans le « ص » de Mawāhib ; al-Ḥaṭṭāb ne le commente pas ici. Les règles de la reprise viennent d'al-Dardīr et d'al-Dasūqī."
    ],
    exemple: "Un vendredi, la mosquée est pleine et des fidèles prient dans la rue. L'un d'eux n'est pas sûr que le sol soit propre. Comme la mosquée est trop petite, sa prière est permise et il n'a rien à refaire (al-Dasūqī). Un autre jour, quelqu'un prie par choix au milieu d'un marché où passent des bêtes, en doutant de la propreté du sol : il refait sa prière tant que son temps n'est pas fini.",
    erreurs_frequentes: [
      "Croire que la prière dans ces lieux est toujours nulle.",
      "Croire qu'un simple doute oblige à refaire la prière même après son temps.",
      "Croire qu'une impureté certaine ou probable ne demande qu'une reprise dans le temps."
    ],
    termes: [
      { ar: "مَزْبَلَة", translit: "mazbala", def: "Dépôt d'ordures et de fumier (« مَوْضِعُ طَرْحِ الزِّبْلِ »)." },
      { ar: "مَحَجَّة", translit: "mahajja", def: "Le milieu du chemin, la voie principale (al-Dardīr : « جَادَّةُ الطَّرِيقِ أَيْ وَسَطُهَا »)." },
      { ar: "مَجْزَرَة", translit: "majzara", def: "Abattoir : l'endroit prévu pour égorger les bêtes." }
    ],
    quiz: [
      { q: "Quelle condition al-Dardīr pose-t-il pour prier dans un dépôt d'ordures ?",
        choix: ["Être sûr que la place est pure", "Prier sur un tapis", "Être en voyage", "Aucune"],
        bonne: 0,
        explication: "« (إنْ أُمِنَتْ) هَذِهِ الْأَرْبَعَةُ الَّتِي بَعْدَ الْكَافِ (مِنْ النَّجَسِ) »." },
      { q: "Celui qui a prié dans un abattoir en doutant de la pureté du sol :",
        choix: ["Ne fait rien", "Refait la prière à jamais", "Fait une prosternation d'oubli", "Refait la prière dans son temps"],
        bonne: 3,
        explication: "« (فَلَا إعَادَةَ) وَاجِبَةً بَلْ يُعِيدُ فِي الْوَقْتِ (عَلَى الْأَحْسَنِ) »." },
      { q: "Et s'il savait, ou pensait fortement, que le sol était impur ?",
        choix: ["Rien, la prière est valable", "Il refait dans le temps seulement", "Il refait la prière à jamais", "Il prie deux rakʿas de plus"],
        bonne: 2,
        explication: "« فَإِنْ تَحَقَّقَتْ بِأَنْ عُلِمَتْ أَوْ ظُنَّتْ أُعِيدَتْ أَبَدًا وُجُوبًا »." },
      { q: "Mise en situation : un vendredi, faute de place dans la mosquée, un fidèle prie dans la rue sans savoir si le sol est propre. Selon al-Dasūqī :",
        choix: ["Il refait la prière dans le temps", "Sa prière est permise, sans reprise", "Il refait la prière à jamais", "Sa prière est nulle"],
        bonne: 1,
        explication: "« فَإِنَّ الصَّلَاةَ فِيهَا حِينَئِذٍ جَائِزَةٌ وَلَا إعَادَةَ مَعَ الشَّكِّ »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī", tome: 1, pages: "188–189" },
    alertes: [
      "Limite du texte : passage « وَمَزْبَلَةٍ وَمَحَجَّةٍ وَمَجْزَرَةٍ إنْ أُمِنَتْ مِنْ النَّجَسِ وَإِلَّا فَلَا إعَادَةَ عَلَى الْأَحْسَنِ إنْ لَمْ تَتَحَقَّقْ » absent du « ص » de Mawāhib, qui passe de « (كَمَقْبَرَةٍ، وَلَوْ لِمُشْرِكٍ) » à « (وَكُرِهَتْ بِكَنِيسَةٍ، وَلَمْ تُعَدْ) » (569/417–418) ; présent dans le Mukhtaṣar seul (11355, p. 28), dans Minaḥ (21614, p. 182), chez al-Kharashī (91, p. 224), al-Mawwāq (21611, p. 344), Bahrām (147313, p. 231) et al-Dardīr (21604/187–188) ; fiche d'après al-Dardīr / al-Dasūqī, `ref` sur al-Dardīr (n° 825). Audit (unité 89) : présent aussi chez Ibn Ghāzī (14605, p. 53) et al-Zurqānī (14297, p. 271) : limite du texte confirmée.",
      "Matn : al-Dardīr (21604/187) imprime « وَمُحَجَّةٍ » mais écrit « بِفَتْحِ الْمِيمِ فِيهِ وَفِي تَالِيَيْهِ » ; Minaḥ : « (وَمَحَجَّةٍ) بِفَتَحَاتٍ مُثَقَّلًا » ; Bahrām : « وَمَحَجَّةٍ » ; matn d'après eux (n° 819). Audit (unité 89) : Ibn Ghāzī (14605, p. 53) a aussi « ومَحَجَّةٍ » : confirmé.",
      "Matn : al-Kharashī (91, p. 224) a l'ordre « وَمَجْزَرَةٍ وَمَحَجَّةٍ » et le Mukhtaṣar seul (11355, p. 28) « ومحجح » (coquille) ; ordre d'après Minaḥ, Bahrām, al-Mawwāq et al-Dardīr (n° 820). Audit (unité 89) : Ibn Ghāzī (14605, p. 53) a le même ordre (« ومَزْبَلَةٍ ومَحَجَّةٍ ومَجْزَرَةٍ ») : confirmé.",
      "Matn : Minaḥ et al-Mawwāq ont « مِنْ النَّجِسِ », al-Dardīr et Bahrām « مِنْ النَّجَسِ » ; Minaḥ lit aussi « إنْ لَمْ تُحَقَّقْ » ; matn d'après al-Dardīr (n° 821, 822). Audit (unité 89) : Ibn Ghāzī (14605, p. 53) a « مِنَ النَّجِسِ », comme Minaḥ et al-Mawwāq : les témoins sont partagés, les deux lectures se disent ; matn inchangé.",
      "Al-Dasūqī (21604/188) : « وَالزَّبْلَةِ », là où l'on attend al-mazbala ; non cité (n° 824).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 188–189 (Shamela 21604, pages 187–188) ; témoins : Minaḥ (21614, p. 182), al-Mawwāq (21611, p. 344)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-27a",
    kitab: "sal", bab: "01", fasl: "01", ordre: 27,
    titre: "La prière est déconseillée dans une église ; on ne la refait pas",
    titre_ar: "وَكُرِهَتْ بِكَنِيسَةٍ، وَلَمْ تُعَدْ",
    objectif: "Savoir que la prière dans un lieu de culte non musulman est déconseillée, et dans quels cas on la refait.",
    matn: "وَكُرِهَتْ بِكَنِيسَةٍ، وَلَمْ تُعَدْ",
    regle_pratique: "Prier dans une église ou un autre lieu de culte non musulman est déconseillé, sauf si l'on est contraint d'y entrer (froid, peur) ; la prière faite là ne se refait pas, sauf, selon l'avis jugé le plus fort par al-Dardīr, si l'on y est entré par choix et qu'on a prié sur son sol ou ses tapis : on la refait alors dans son temps.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Pas de reprise à jamais ; reprise dans le temps dans le seul cas de l'église en activité où l'on est entré par choix et prié sans tapis à soi (al-Dardīr, « عَلَى الْأَرْجَحِ »)."
    },
    explication: "Al-Ḥaṭṭāb lit « وَلَمْ تُعَدْ » comme le refus de la reprise à jamais : « الْأَحْسَنُ أَنْ يُحْمَلَ عَلَى نَفْيِ الْإِعَادَةِ الْأَبَدِيَّةِ », comme le disent le commentateur et le glossateur, et comme Khalīl l'écrit dans at-Tawḍīḥ, « وَلِتَكُونَ الْإِعَادَةُ فِي هَذَا الْبَابِ عَلَى نَمَطٍ وَاحِدٍ ». Une autre lecture suit adh-Dhakhīra, d'après l'auteur d'al-Ṭirāz. Si la cause est les images : « لَمْ يُؤْمَرْ بِالْإِعَادَةِ وَهُوَ ظَاهِرُ الْمَذْهَبِ ». Si c'est l'impureté, Saḥnūn fait refaire dans le temps, et Ibn Ḥabīb à jamais, pour qui l'a fait exprès ou par ignorance. Al-Ḥaṭṭāb tranche : « وَالتَّعْلِيلُ بِالنَّجَاسَةِ أَظْهَرُ ». Al-Dardīr étend le mot « église » : « يَعْنِي مُتَعَبَّدَ الْكُفَّارِ », en activité ou en ruine, « مَا لَمْ يُضْطَرَّ لِنُزُولِهِ فِيهَا لِكَبَرْدٍ أَوْ خَوْفٍ ». Il détaille la reprise : aucune pour une église en ruine, ni pour une église en activité où l'on a été contraint d'entrer, ni pour celle où l'on est entré par choix en priant sur un tapis pur ; « وَإِلَّا أَعَادَ بِوَقْتٍ عَلَى الْأَرْجَحِ ».",
    aqwal: [
      { auteur: "Mālik (Mudawwana, cité par al-Mawwāq)", avis: "Il déconseille de prier dans les églises, à cause de leur impureté et de leurs images ; on n'y descend que par nécessité, en y étendant un tissu pur.", statut: "non_precise" },
      { auteur: "L'auteur d'al-Ṭirāz (par adh-Dhakhīra, cité par al-Ḥaṭṭāb)", avis: "Si la cause est les images, pas de reprise : c'est ce qui ressort de l'école.", statut: "non_precise" },
      { auteur: "Saḥnūn (même passage)", avis: "Si la cause est l'impureté, on refait dans le temps.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (même passage)", avis: "Si la cause est l'impureté, on refait à jamais, exprès ou par ignorance.", statut: "qawl" },
      { auteur: "Mālik (samāʿ d'Ashhab, d'après al-Dasūqī)", avis: "Celui qui entre par choix et prie sur le sol ou les tapis de l'église refait dans le temps ; Ibn Rushd lit la Mudawwana dans ce sens.", statut: "rajih" }
    ],
    muatamad: "Confirmé par al-Dardīr : prière déconseillée, sauf contrainte ; pas de reprise, sauf reprise dans le temps « عَلَى الْأَرْجَحِ » pour l'église en activité où l'on est entré par choix et prié sans tapis à soi ; « وَقِيلَ لَا إعَادَةَ أَيْضًا », qu'al-Dasūqī dit « ظَاهِرُ الْمَذْهَبِ كَمَا فِي ح ».",
    tarjih_hattab: "Al-Ḥaṭṭāb préfère lire « وَلَمْ تُعَدْ » comme le refus de la reprise à jamais (« الْأَحْسَنُ أَنْ يُحْمَلَ عَلَى نَفْيِ الْإِعَادَةِ الْأَبَدِيَّةِ »), et tient pour plus juste de fonder la règle sur l'impureté plutôt que sur les images (« وَالتَّعْلِيلُ بِالنَّجَاسَةِ أَظْهَرُ »).",
    tanbihat: [
      "Ibn Rushd (cité par al-Mawwāq) : selon la Mudawwana, celui qui prie dans une église sans écran pur refait dans le temps, sauf contrainte ; si l'église est en ruine, la prière y est déconseillée mais ne se refait pas."
    ],
    divergences: [
      "Concordance — la reprise dans le temps seulement. Al-Ḥaṭṭāb refuse la reprise à jamais ; al-Dardīr n'admet que la reprise dans le temps, dans un seul cas.",
      "Concordance — l'avis sans reprise. Al-Dasūqī renvoie à al-Ḥaṭṭāb (« ح ») pour l'avis « لَا إعَادَةَ » : c'est le « ظَاهِرُ الْمَذْهَبِ » de l'auteur d'al-Ṭirāz.",
      "Complément — la contrainte et les autres lieux de culte. Al-Dardīr ôte la réprobation à qui est contraint d'entrer ; al-Dasūqī compte la synagogue (« بَيْعَةً ») et le temple du feu."
    ],
    exemple: "En hiver, un voyageur surpris par la tempête s'abrite dans une église et y prie le maghrib : ce n'est pas déconseillé pour lui et il n'a rien à refaire. Un touriste qui entre par curiosité dans une église en activité et y prie à même le sol a fait une chose déconseillée ; selon l'avis jugé le plus fort par al-Dardīr, il refait sa prière tant que son temps dure.",
    erreurs_frequentes: [
      "Croire que la prière dans une église est nulle et doit être refaite à jamais.",
      "Croire que la réprobation vaut aussi pour celui que le froid ou la peur ont contraint à y entrer.",
      "Croire que la règle ne vise que les églises chrétiennes."
    ],
    termes: [
      { ar: "كَنِيسَة", translit: "kanîsa", def: "Église ; pour al-Dardīr, tout lieu de culte non musulman (al-Dasūqī : église, synagogue, temple du feu)." },
      { ar: "تِمْثَال", translit: "timthâl", def: "Image ou statue d'un être animé ; l'une des causes données à la réprobation de prier dans une église." }
    ],
    quiz: [
      { q: "Mise en situation : par curiosité, quelqu'un entre dans une église en activité et y prie le ʿaṣr à même le sol. Selon l'avis jugé le plus fort par al-Dardīr :",
        choix: ["Il ne refait rien", "Il refait à jamais", "Il fait une prosternation d'oubli", "Il refait dans le temps"],
        bonne: 3,
        explication: "« وَإِلَّا أَعَادَ بِوَقْتٍ عَلَى الْأَرْجَحِ »." },
      { q: "Comment al-Ḥaṭṭāb lit-il « وَلَمْ تُعَدْ » ?",
        choix: ["On ne refait jamais rien", "On ne refait pas la prière à jamais", "On la refait toujours dans le temps", "On la refait le lendemain"],
        bonne: 1,
        explication: "« الْأَحْسَنُ أَنْ يُحْمَلَ عَلَى نَفْيِ الْإِعَادَةِ الْأَبَدِيَّةِ »." },
      { q: "Quelle cause de la réprobation al-Ḥaṭṭāb juge-t-il la plus juste ?",
        choix: ["L'impureté", "Les images", "Le bruit", "L'orientation"],
        bonne: 0,
        explication: "« وَالتَّعْلِيلُ بِالنَّجَاسَةِ أَظْهَرُ »." },
      { q: "Selon al-Dardīr, quand la prière dans une église n'est-elle pas déconseillée ?",
        choix: ["Quand l'église est en ruine", "Quand on prie seul", "Quand on y est contraint par le froid ou la peur", "Jamais"],
        bonne: 2,
        explication: "« مَا لَمْ يُضْطَرَّ لِنُزُولِهِ فِيهَا لِكَبَرْدٍ أَوْ خَوْفٍ وَإِلَّا فَلَا كَرَاهَةَ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "419" },
    alertes: [
      "Le « commentateur et le glossateur » (« الشَّارِحُ وَالْمُحَشِّي ») d'al-Ḥaṭṭāb ne sont pas nommés dans ce passage ; la fiche ne les nomme pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 189 (Shamela 21604, page 188) ; témoins : Minaḥ (21614, p. 182), al-Mawwāq (21611, p. 344)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-27b",
    kitab: "sal", bab: "01", fasl: "01", ordre: 27,
    titre: "Les quatorze lieux où la prière est déconseillée, et un quinzième",
    titre_ar: "فَائِدَةٌ : تُكْرَهُ الصَّلَاةُ فِي أَرْبَعَةَ عَشَرَ مَوْضِعًا",
    objectif: "Connaître la liste des lieux où la prière est déconseillée, rapportée par al-Ḥaṭṭāb d'adh-Dhakhīra.",
    matn: "وَكُرِهَتْ بِكَنِيسَةٍ، وَلَمْ تُعَدْ",
    regle_pratique: "La prière est déconseillée, selon la liste d'adh-Dhakhīra, face au mur de latrines, sur la neige, au cimetière, au bain public, là où s'abreuvent les chameaux, dans une église, sur la voie publique, à l'abattoir, au dépôt d'ordures, au fond d'une vallée, face à des images, face à une pierre isolée, pour le malade, en s'appuyant sur une femme en règles ou une personne en état de janâba, et dans la maison de qui ne se garde pas des impuretés ; al-Ḥaṭṭāb y ajoute le sol brûlant.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Pas de reprise en général ; reprise à jamais pour qui prie dans la maison d'un chrétien ou d'un musulman qui ne se garde pas des impuretés (adh-Dhakhīra : « أَعَادَ أَبَدًا »)."
    },
    explication: "Après le segment sur l'église, al-Ḥaṭṭāb donne une « فَائِدَةٌ » tirée d'adh-Dhakhīra : « تُكْرَهُ الصَّلَاةُ فِي أَرْبَعَةَ عَشَرَ مَوْضِعًا ». Premier lieu : face au mur de latrines. Si le mur ne suinte pas, la prière vaut, mais elle est déconseillée au départ, « لِأَنَّ الْمُصَلِّيَ يَنْبَغِي أَنْ يَكُونَ عَلَى أَحْسَنِ الْهَيْئَاتِ مُسْتَقْبِلًا أَحْسَنَ الْجِهَاتِ ». S'il suinte, « وَالْمَذْهَبُ أَنَّ صَلَاتَهُ صَحِيحَةٌ بِغَيْرِ إعَادَةٍ ». Deuxième : la neige, « لِفَرْطِ بُرُودَتِهِ الْمَانِعَة مِنْ التَّمَكُّنِ مِنْ السُّجُودِ ». Viennent ensuite le cimetière, le bain public, les lieux où s'abreuvent les chameaux, les églises et la voie publique. Pour la voie publique, Zarrūq précise : « وَهَذَا إذَا صَلَّى فِي الطَّرِيقِ اخْتِيَارًا ». Puis l'abattoir, le dépôt d'ordures et le fond de la vallée, « لِأَنَّ الْأَوْدِيَةَ مَأْوَى الشَّيَاطِينِ ». La onzième est la qibla où se trouvent des images ; la douzième, une pierre isolée « لِشَبَهِهِ بِالْأَصْنَامِ ». Treizième : le malade ne s'appuie pas sur une femme en règles ni sur une personne en état de janâba. Quatorzième : la maison d'un chrétien ou d'un musulman qui ne se garde pas des impuretés. Al-Ḥaṭṭāb ajoute : « وَيَنْبَغِي أَنْ يُزَادَ خَامِسَ عَشَرَ؛ وَهُوَ الْمَكَانُ الشَّدِيدُ الْحَرِّ ».",
    aqwal: [
      { auteur: "Ibn Ḥabīb (cité par l'auteur d'al-Ṭirāz)", avis: "Celui qui prie exprès face à une impureté refait sa prière, sauf si elle est très loin et cachée.", statut: "qawl" },
      { auteur: "Zarrūq (Sharḥ al-Risāla, cité par al-Ḥaṭṭāb)", avis: "Prier face à une impureté qu'on ne touche pas est déconseillé, selon l'avis répandu.", statut: "mashhur" },
      { auteur: "Ibn ʿAbd al-Barr (at-Tamhīd, cité par al-Ḥaṭṭāb)", avis: "Le fond d'une vallée, comme tout autre lieu, est permis pour la prière tant qu'il n'y a pas d'impureté certaine.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (cité par al-Ḥaṭṭāb)", avis: "Il ne connaît pas dans l'école la défense de prier au fond d'une vallée qu'Ibn al-Ḥājib lui attribue.", statut: "qawl" },
      { auteur: "Ashhab (par adh-Dhakhīra)", avis: "Il ne déconseille pas les images placées sur un voile du mur de la Kaʿba ; la base de l'école est la réprobation.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (an-Nawādir, cité par al-Ḥaṭṭāb)", avis: "Celui qui prie dans la maison de qui ne se garde pas du vin et de l'urine refait à jamais ; il déconseille aussi de prier sur une natte ou un tapis où marchent l'enfant et le serviteur.", statut: "qawl" }
    ],
    muatamad: "Non confirmé pour la liste elle-même : al-Dardīr ne reprend pas cette « فَائِدَةٌ » ; il confirme seulement les lieux du matn (église, sal-01-01-27a ; lieux où s'abreuvent les chameaux, sal-01-01-28).",
    tarjih_hattab: "Al-Ḥaṭṭāb ajoute un quinzième lieu, le sol brûlant, « قِيَاسًا عَلَى الثَّلْجِ » ; il répond à at-Tawḍīḥ et à Ibn ʿArafa qu'Ibn Shās et adh-Dhakhīra mentionnent bien le fond de la vallée.",
    tanbihat: [
      "Ibn al-Qāsim (al-ʿUtbiyya) : si un fou, un enfant ou un non-musulman est devant celui qui prie, qu'il s'écarte de lui.",
      "Al-Ṭirāz : la voie peu passante du désert n'est pas déconseillée, ni l'endroit élevé du chemin où les bêtes n'arrivent pas ; Mālik ne voit pas de mal aux mosquées des cours où passent poules et chiens.",
      "Zarrūq : « وَلَا خِلَافَ فِي طَهَارَةِ الدَّارِسَةِ الْعَافِيَةِ مِنْ آثَارِ أَهْلِهَا مَزْبَلَةً كَانَتْ، أَوْ مَجْزَرَةً، أَوْ كَنِيسَةً ».",
      "Ibn Ḥabīb conseille à chacun de garder chez lui une place, ou une natte propre, pour sa prière ; à défaut, il prie où il veut chez lui, et celui qui n'y est pas sûr d'une impureté ne refait pas.",
      "Le bain public : d'après Ibn Rushd, rapporté par Zarrūq, la pièce où l'on dépose les vêtements est tenue pour pure ; Abū ʿImrān tolère ce qui goutte de la condensation du bain."
    ],
    divergences: [
      "Complément — al-Dardīr ne donne pas cette liste ; il traite séparément, au matn, l'église et les lieux où s'abreuvent les chameaux. Pour le dépôt d'ordures, le milieu du chemin et l'abattoir, il donne la condition de sûreté (sal-01-01-26b), alors que la liste d'adh-Dhakhīra les compte parmi les lieux déconseillés."
    ],
    exemple: "Un fidèle cherche où prier dans un parc. Il évite de se placer face au mur des toilettes publiques, ne prie pas sur la neige, et ne pose pas son tapis sur une dalle brûlée par le soleil d'été, que al-Ḥaṭṭāb ajoute à la liste.",
    erreurs_frequentes: [
      "Croire que la prière face au mur de latrines est nulle : selon l'école, elle est valable, mais déconseillée.",
      "Croire que la défense de prier au fond d'une vallée fait l'accord de l'école : Ibn ʿArafa ne la connaît pas, Ibn ʿAbd al-Barr la rejette."
    ],
    termes: [
      { ar: "بَطْنُ الْوَادِي", translit: "batnou l-wâdî", def: "Le fond d'une vallée ; adh-Dhakhīra y déconseille la prière, l'appelant refuge des démons ; Ibn ʿAbd al-Barr ne retient pas cette raison." },
      { ar: "فَائِدَة", translit: "fâ'ida", def: "« Remarque utile » : note où l'auteur ajoute une information au commentaire du matn." }
    ],
    quiz: [
      { q: "D'où al-Ḥaṭṭāb tire-t-il la liste des quatorze lieux ?",
        choix: ["De la Mudawwana", "D'adh-Dhakhīra", "D'al-Dardīr", "De la Risāla"],
        bonne: 1,
        explication: "« انْتَهَى مِنْ الذَّخِيرَةِ، وَبَعْضُهُ فِيهِ اخْتِصَارٌ »." },
      { q: "Quel quinzième lieu al-Ḥaṭṭāb propose-t-il d'ajouter ?",
        choix: ["Le marché", "La maison d'un voisin", "Le toit de la mosquée", "Le sol brûlant"],
        bonne: 3,
        explication: "« وَيَنْبَغِي أَنْ يُزَادَ خَامِسَ عَشَرَ؛ وَهُوَ الْمَكَانُ الشَّدِيدُ الْحَرِّ »." },
      { q: "Pourquoi la prière sur la neige est-elle déconseillée selon al-Ṭirāz ?",
        choix: ["Parce que la neige est impure", "Parce qu'on ne voit pas la qibla", "Parce que le froid empêche de bien se prosterner", "Parce que c'est un lieu de démons"],
        bonne: 2,
        explication: "« لِفَرْطِ بُرُودَتِهِ الْمَانِعَة مِنْ التَّمَكُّنِ مِنْ السُّجُودِ »." },
      { q: "Mise en situation : un fidèle a prié face au mur, sans suintement, des toilettes d'une gare. Que dit l'école rapportée par al-Ṭirāz ?",
        choix: ["Sa prière est valable, mais c'est déconseillé au départ", "Il doit la refaire dans le temps", "Il doit la refaire à jamais", "Sa prière est nulle"],
        bonne: 0,
        explication: "« فَلَا يُخْتَلَفُ فِي صِحَّةِ الصَّلَاةِ، وَإِنْ كَانَتْ مَكْرُوهَةً ابْتِدَاءً »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "419–420" },
    alertes: [
      "Cette fiche ne correspond pas à un segment du matn : elle reprend la « فَائِدَةٌ » qu'al-Ḥaṭṭāb place sous « وَكُرِهَتْ بِكَنِيسَةٍ » ; le titre arabe est celui que l'édition donne à cette remarque.",
      "Muʿtamad : al-Dardīr ne traite pas cette liste ; la fiche rapporte ce que dit al-Ḥaṭṭāb, sans avis retenu confirmé.",
      "Mawāhib (569/418) : « الْمَانِعَة » sans voyelle finale ; cité tel quel."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-28",
    kitab: "sal", bab: "01", fasl: "01", ordre: 28,
    titre: "La prière est déconseillée là où les chameaux se couchent près de l'eau",
    titre_ar: "وَبِمَعْطِنِ إبِلٍ",
    objectif: "Savoir ce qu'est le « maʿṭin » des chameaux, où la prière est déconseillée, et ce qui n'en est pas un.",
    matn: "وَبِمَعْطِنِ إبِلٍ",
    regle_pratique: "La prière est déconseillée à l'endroit où les chameaux se couchent près de l'eau, entre deux abreuvements ; l'endroit où ils passent la nuit n'est pas un maʿṭin selon al-Ḥaṭṭāb, et on peut y prier.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Voir sal-01-01-28b pour la reprise de la prière."
    },
    explication: "Ibn al-Ḥājib définit le maʿṭin : « وَهُوَ مُجْتَمَعُ صَدْرِهَا مِنْ الْمَنْهَلِ ». At-Tawḍīḥ explique : « أَيْ مَوْضِعُ اجْتِمَاعِهَا عِنْدَ صَدْرِهَا مِنْ الْمَاءِ », et cite al-Māzirī : « فَمَعَاطِنُ الْإِبِلِ مَبَارِكُهَا عِنْدَ الْمَاءِ ». Al-Ḥaṭṭāb en tire : « فَيُفْهَمُ مِنْهُ أَنَّ مَوْضِعَ مَبِيتِهَا لَيْسَ بِمَعْطِنٍ، وَلَا تُكْرَهُ الصَّلَاةُ فِيهِ ». Al-Dardīr précise le moment : « مَوْضِعُ بُرُوكِهَا عِنْدَ الْمَاءِ لِلشُّرْبِ عَلَلًا وَهُوَ الثَّانِي بَعْدَ شُرْبِهَا نَهَلًا وَهُوَ الْأَوَّلُ ».",
    aqwal: [
      { auteur: "Ibn al-Kātib (cité par at-Tawḍīḥ et al-Ḥaṭṭāb)", avis: "La défense vise les maʿṭin d'où les chameaux ont l'habitude de partir le matin et où ils reviennent le soir ; s'ils ont passé la nuit à un point d'eau, on peut y prier, le Prophète ayant prié face à son chameau.", statut: "qawl" },
      { auteur: "Al-Jazūlī (cité par al-Ḥaṭṭāb)", avis: "Le maʿṭin est à l'origine la poitrine du chameau ; on a donné ce nom à l'endroit où il se couche.", statut: "non_precise" },
      { auteur: "« شب » (sigle cité par al-Dasūqī)", avis: "Le lieu où les chameaux passent la nuit ou la sieste est comme le maʿṭin : tout lieu où ils se couchent.", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr : « (وَ) كُرِهَتْ (بِمَعْطِنِ إبِلٍ) مَوْضِعُ بُرُوكِهَا عِنْدَ الْمَاءِ » ; al-Dasūqī : le lieu de leur nuit ou de leur sieste n'en est pas un, si l'on y est sûr de la pureté, « وَهَذَا هُوَ الَّذِي فِي ح وَاقْتَصَرَ عَلَيْهِ فَيُفِيدُ اعْتِمَادَهُ ».",
    tarjih_hattab: "Al-Ḥaṭṭāb déduit de la définition que le lieu où les chameaux passent la nuit n'est pas un maʿṭin et que la prière n'y est pas déconseillée.",
    tanbihat: [
      "At-Tawḍīḥ : le mot « maʿṭin » veut dire la poitrine ; on dit « فُلَانٌ وَاسِعُ الْمَعْطِنِ », large de poitrine."
    ],
    divergences: [
      "Concordance — le lieu de la nuit. Al-Dasūqī dit qu'al-Ḥaṭṭāb s'en tient à la définition étroite et que cela en fait l'avis retenu.",
      "Point à comparer — « شب », cité par al-Dasūqī, étend le mot à tout lieu où les chameaux se couchent (« فَقَدْ اعْتَمَدَ كَلَامَ ابْنِ الْكَاتِبِ ») ; al-Ḥaṭṭāb cite Ibn al-Kātib sans le suivre."
    ],
    exemple: "Dans une oasis, des chameliers font boire leurs bêtes, qui se couchent près du bassin avant de boire une seconde fois. Un voyageur évite de prier à cet endroit. Il peut en revanche prier là où ces chameaux ont passé la nuit, s'il est sûr que la place est pure.",
    erreurs_frequentes: [
      "Confondre le maʿṭin des chameaux avec l'enclos des moutons et des vaches, où la prière est permise.",
      "Croire que tout endroit où passe un chameau est un maʿṭin."
    ],
    termes: [
      { ar: "مَعْطِن", translit: "maʿtin", def: "Lieu où les chameaux se couchent près de l'eau, entre deux abreuvements (pluriel : مَعَاطِن) ; à l'origine, la poitrine." },
      { ar: "نَهَل", translit: "nahal", def: "Le premier abreuvement des chameaux ; le second se dit عَلَل (ʿalal)." }
    ],
    quiz: [
      { q: "Pour al-Ḥaṭṭāb, l'endroit où les chameaux passent la nuit est-il un maʿṭin ?",
        choix: ["Oui", "Seulement s'ils y boivent", "Non, et la prière n'y est pas déconseillée", "Oui, et la prière y est interdite"],
        bonne: 2,
        explication: "« فَيُفْهَمُ مِنْهُ أَنَّ مَوْضِعَ مَبِيتِهَا لَيْسَ بِمَعْطِنٍ، وَلَا تُكْرَهُ الصَّلَاةُ فِيهِ »." },
      { q: "Selon al-Dardīr, qu'est-ce que le maʿṭin ?",
        choix: ["L'endroit où les chameaux se couchent près de l'eau, entre deux abreuvements", "L'étable des chameaux", "Le marché aux chameaux", "Le chemin des caravanes"],
        bonne: 0,
        explication: "« مَوْضِعُ بُرُوكِهَا عِنْدَ الْمَاءِ لِلشُّرْبِ عَلَلًا وَهُوَ الثَّانِي بَعْدَ شُرْبِهَا نَهَلًا »." },
      { q: "Quel est le statut de la prière au maʿṭin ?",
        choix: ["Permise", "Interdite", "Recommandée", "Déconseillée"],
        bonne: 3,
        explication: "Al-Dardīr : « (وَ) كُرِهَتْ (بِمَعْطِنِ إبِلٍ) »." },
      { q: "Mise en situation : un voyageur veut prier dans un enclos où des chameaux ont dormi la nuit, loin de tout point d'eau ; la place est propre. Selon al-Ḥaṭṭāb et al-Dasūqī :",
        choix: ["C'est déconseillé : c'est un maʿṭin", "Ce n'est pas déconseillé", "C'est interdit", "Il doit étendre un tapis, sinon sa prière est nulle"],
        bonne: 1,
        explication: "Al-Dasūqī : « وَأَمَّا مَوْضِعُ مَبِيتِهَا وَقَيْلُولَتِهَا فَلَيْسَ بِمَعْطِنٍ فَلَا تُكْرَهُ الصَّلَاةُ فِيهِ إنْ أَمِنَ مِنْ النَّجَسِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "420" },
    alertes: [
      "Le « ص » de Mawāhib (569/419) s'arrête à « (وَبِمَعْطِنِ إبِلٍ) » ; la suite du segment est traitée dans sal-01-01-28b (n° 826).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 189 (Shamela 21604, page 188) ; témoins : al-Mawwāq (21611, p. 345), al-Kharashī (91, p. 225)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-28b",
    kitab: "sal", bab: "01", fasl: "01", ordre: 28,
    titre: "Au maʿṭin, la prière reste déconseillée même si l'endroit est sûr ; deux avis sur la reprise",
    titre_ar: "وَلَوْ أَمِنَ وَفِي الْإِعَادَةِ قَوْلَانِ",
    objectif: "Savoir que la réprobation du maʿṭin ne dépend pas de l'impureté, et connaître les deux avis sur la reprise de la prière.",
    matn: "وَلَوْ أَمِنَ وَفِي الْإِعَادَةِ قَوْلَانِ",
    regle_pratique: "La prière au maʿṭin des chameaux reste déconseillée même si l'on est sûr que la place est pure ou qu'on y étend un tapis pur ; celui qui y a prié la refait, dans son temps selon un avis, ou bien dans son temps s'il avait oublié et à jamais (par recommandation) s'il l'avait fait exprès ou par ignorance, selon l'autre.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Reprise de la prière, selon deux avis : dans le temps dans tous les cas ; ou dans le temps pour l'oubli, à jamais par recommandation pour l'acte exprès ou l'ignorance (al-Dardīr)."
    },
    explication: "Ce passage manque dans le « ص » de Mawāhib ; la fiche suit al-Dardīr et al-Dasūqī. Al-Dardīr : « فَإِنْ صَلَّى بِهَا أَعَادَ (وَلَوْ أَمِنَ) النَّجَاسَةَ أَوْ فَرَشَ فَرْشًا طَاهِرًا لِلتَّعَبُّدِ ». La règle ne tient donc pas à l'impureté : c'est un pur culte (taʿabbud). Il donne ensuite les deux avis : « قِيلَ يُعِيدُ فِي الْوَقْتِ مُطْلَقًا وَقِيلَ النَّاسِي فِي الْوَقْتِ وَالْعَامِدُ أَوْ الْجَاهِلُ بِالْحُكْمِ أَبَدًا نَدْبًا ». Al-Mawwāq cite Ibn Yūnus : « كَرِهَ مَالِكٌ الصَّلَاةَ فِي مَعَاطِنِ الْإِبِلِ وَإِنْ بَسَطَ عَلَيْهَا ثَوْبًا طَاهِرًا ».",
    aqwal: [
      { auteur: "Mālik (rapporté par Ibn Yūnus, cité par al-Mawwāq)", avis: "La prière est déconseillée au maʿṭin même si l'on y étend un tissu pur.", statut: "non_precise" },
      { auteur: "Aṣbagh (cité par al-Mawwāq)", avis: "Celui qui a prié par ignorance et celui qui l'a fait exprès refont tous deux dans le temps.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (cité par al-Mawwāq)", avis: "Celui qui a prié au maʿṭin refait à jamais, qu'il l'ait fait par ignorance ou exprès.", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr pour la réprobation « (وَلَوْ أَمِنَ) » ; pour la reprise, le matn ne tranche pas (« قَوْلَانِ ») et al-Dardīr expose les deux avis sans en retenir un.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Mawwāq rappelle ensuite le fond de la vallée : Ibn ʿArafa ne connaît pas dans l'école la défense qu'Ibn al-Ḥājib lui attribue (voir sal-01-01-27b)."
    ],
    divergences: [
      "Complément — tout ce passage. Il manque dans le « ص » de Mawāhib ; al-Ḥaṭṭāb ne commente que la définition du maʿṭin (sal-01-01-28). Les règles viennent d'al-Dardīr, et les auteurs des deux avis d'al-Mawwāq.",
      "Point à comparer — les deux avis. Al-Dardīr distingue l'oubli de l'acte exprès dans le second avis, avec une reprise à jamais seulement recommandée ; al-Mawwāq rapporte d'Ibn Ḥabīb une reprise à jamais sans cette précision."
    ],
    exemple: "Un voyageur a prié près d'un bassin où les chameaux se couchaient entre deux abreuvements, sur un tapis propre. Sa prière y était déconseillée. Selon un avis, il la refait tant que son temps n'est pas fini ; selon l'autre, il la refait dans le temps s'il avait oublié, et même après s'il l'avait fait exprès, par recommandation.",
    erreurs_frequentes: [
      "Croire qu'un tapis propre ôte la réprobation au maʿṭin des chameaux.",
      "Croire que l'école est d'accord sur la manière de refaire la prière."
    ],
    termes: [
      { ar: "تَعَبُّد", translit: "taʿabboud", def: "Pur culte : règle qu'on suit par obéissance, sans cause sensible ; ici, la réprobation du maʿṭin, qui ne dépend pas de l'impureté." }
    ],
    quiz: [
      { q: "La prière au maʿṭin reste-t-elle déconseillée si l'on y étend un tapis pur ?",
        choix: ["Non", "Seulement le jour", "Oui : « وَلَوْ أَمِنَ »", "Seulement pour l'imam"],
        bonne: 2,
        explication: "« (وَلَوْ أَمِنَ) النَّجَاسَةَ أَوْ فَرَشَ فَرْشًا طَاهِرًا لِلتَّعَبُّدِ »." },
      { q: "Selon le second avis donné par al-Dardīr, que fait celui qui a prié là par oubli ?",
        choix: ["Il refait à jamais", "Il ne refait rien", "Il fait une prosternation d'oubli", "Il refait dans le temps"],
        bonne: 3,
        explication: "« وَقِيلَ النَّاسِي فِي الْوَقْتِ وَالْعَامِدُ أَوْ الْجَاهِلُ بِالْحُكْمِ أَبَدًا نَدْبًا »." },
      { q: "Qui fait refaire à jamais celui qui a prié au maʿṭin, par ignorance ou exprès, selon al-Mawwāq ?",
        choix: ["Ibn Ḥabīb", "Aṣbagh", "Ibn Yūnus", "Mālik"],
        bonne: 0,
        explication: "« ابْنُ حَبِيبٍ: مَنْ صَلَّى بِمَعْطِنِ إبِلٍ أَعَادَ أَبَدًا، جَاهِلًا كَانَ، أَوْ عَامِدًا »." },
      { q: "Mise en situation : quelqu'un a prié exprès au maʿṭin des chameaux, et le temps de la prière est passé. Selon le premier avis d'al-Dardīr, que doit-il ?",
        choix: ["La refaire maintenant", "Rien : selon cet avis, on ne refait que dans le temps", "Une expiation", "La refaire le lendemain au même moment"],
        bonne: 1,
        explication: "« قِيلَ يُعِيدُ فِي الْوَقْتِ مُطْلَقًا »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī", tome: 1, pages: "189" },
    alertes: [
      "Limite du texte : passage « وَلَوْ أَمِنَ وَفِي الْإِعَادَةِ قَوْلَانِ » absent du « ص » de Mawāhib, qui s'arrête à « (وَبِمَعْطِنِ إبِلٍ) » (569/419) ; présent dans le Mukhtaṣar seul (11355, p. 28), chez al-Kharashī (91, p. 225), al-Mawwāq (21611, p. 345), Bahrām (147313, p. 231) et al-Dardīr (21604/188) ; fiche d'après al-Dardīr / al-Dasūqī, `ref` sur al-Dardīr (n° 826). Audit (unité 89) : présent aussi chez al-Zurqānī (14297, p. 272) : limite du texte confirmée.",
      "Matn : Bahrām (147313, p. 231) vocalise « وَبِمَعْطَنِ » et al-Mawwāq (21611, p. 345) « وَلَوْ أُمِنَ » (passif) ; al-Dardīr explique « (وَلَوْ أَمِنَ) النَّجَاسَةَ » (actif) ; matn d'après lui (n° 823). Audit (unité 89) : al-Zurqānī (14297, p. 272) : « (بمعطن إبل ولو أمن) من النجس وهي تعبدية لا معقولة المعنى على المختار » : appuie la lecture active et la réprobation sans cause sensible.",
      "Le terme « تَعَبُّد » est déjà dans glossaire-p2.js ; il reste dans la fiche seulement.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 189 (Shamela 21604, page 188) ; témoin : al-Mawwāq (21611, p. 345)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-29a",
    kitab: "sal", bab: "01", fasl: "01", ordre: 29,
    titre: "Celui qui délaisse une prière obligatoire sans la nier : la peine prévue par l'école",
    titre_ar: "وَمَنْ تَرَكَ فَرْضًا أُخِّرَ لِبَقَاءِ رَكْعَةٍ بِسَجْدَتَيْهَا مِنْ الضَّرُورِيِّ وَقُتِلَ بِالسَّيْفِ حَدًّا، وَلَوْ قَالَ أَنَا أَفْعَلُ",
    objectif: "Savoir comment l'école traite, par l'autorité publique, celui qui délaisse une prière obligatoire tout en reconnaissant qu'elle est due.",
    matn: "وَمَنْ تَرَكَ فَرْضًا أُخِّرَ لِبَقَاءِ رَكْعَةٍ بِسَجْدَتَيْهَا مِنْ الضَّرُورِيِّ وَقُتِلَ بِالسَّيْفِ حَدًّا، وَلَوْ قَالَ أَنَا أَفْعَلُ، وَصَلَّى عَلَيْهِ غَيْرُ فَاضِلٍ، وَلَا يُطْمَسُ قَبْرُهُ، لَا فَائِتَةَ عَلَى الْأَصَحِّ، وَالْجَاحِدُ كَافِرٌ",
    regle_pratique: "Délaisser une prière obligatoire est un grave péché. Selon l'école, celui qui la délaisse par paresse, en reconnaissant qu'elle est due, est sommé à plusieurs reprises par l'autorité (l'imam ou son représentant), menacé et frappé ; s'il persiste, on attend qu'il ne reste du temps de nécessité que le temps d'une rakʿa, puis il est mis à mort par le sabre comme peine légale (ḥadd), non comme mécréant, même s'il dit « je la ferai » sans la faire.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "La peine relève de l'imam ou de son représentant, après des demandes répétées dans le temps de la prière ; s'il prie, il est laissé (al-Dardīr : « وَإِلَّا تُرِكَ »). Celui qui a laissé passer des prières doit les rattraper et demander pardon (al-Jallāb, cité par al-Ḥaṭṭāb)."
    },
    explication: "Al-Ḥaṭṭāb : « تَصَوُّرُهُ وَاضِحٌ », et il cite al-Jallāb. Celui qui a laissé exprès passer des prières « فَعَلَيْهِ الْقَضَاءُ وَالِاسْتِغْفَارُ إذَا كَانَ مُسْتَفْتِيًا » ; celui dont on apprend qu'il délaisse la prière « أُمِرَ بِفِعْلِهَا، وَإِنْ امْتَنَعَ مِنْ » … « ذَلِكَ هُدِّدَ وَضُرِبَ فَإِذَا قَامَ عَلَى امْتِنَاعِهِ قُتِلَ حَدًّا لَا كُفْرًا إذَا كَانَ مُقِرًّا بِهَا وَغَيْرَ جَاحِدٍ لَهَا ». Al-Dardīr précise les conditions. L'homme a délaissé une des cinq prières « كَسَلًا », on le lui a demandé « بِسَعَةٍ مِنْ الْوَقْتِ وَلَوْ الضَّرُورِيِّ », la demande a été répétée et il n'a pas obéi. Alors « أَخَّرَهُ الْإِمَامُ أَوْ نَائِبُهُ مَعَ التَّهْدِيدِ بِالْقَتْلِ وَيُضْرَبُ عَلَى الرَّاجِحِ ». On attend qu'il ne reste que le temps d'une rakʿa, comptée « مُجَرَّدَةً عَنْ فَاتِحَةٍ وَطُمَأْنِينَةٍ وَاعْتِدَالٍ ». S'il doit deux prières qui partagent un temps, on compte cinq rakʿas pour le ẓuhr et le ʿaṣr (Ibn Bashīr, cité par al-Ḥaṭṭāb ; al-Dardīr de même), trois en voyage. La mise à mort se fait « (بِالسَّيْفِ) لَا بِغَيْرِهِ (حَدًّا) لَا كُفْرًا خِلَافًا لِابْنِ حَبِيبٍ ». Elle a lieu aussi s'il dit « je la ferai » sans la faire ; s'il la fait, « وَإِلَّا تُرِكَ ».",
    aqwal: [
      { auteur: "Mālik (d'après al-Jallāb, al-Mawwāq et al-Dardīr)", avis: "Il est mis à mort comme peine légale, non comme mécréant, s'il reconnaît l'obligation.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (d'après al-Mawwāq et al-Dardīr)", avis: "Il est mis à mort comme mécréant, délaisser la prière étant pour lui de la mécréance ; mais il n'est pas mis à mort s'il dit « je la ferai » : on le corrige sévèrement.", statut: "qawl" },
      { auteur: "La plupart, contre Ibn al-Mājishūn (d'après al-Mawwāq)", avis: "Celui qui dit « je ne prierai pas » est traité comme celui qui dit « je prierai » sans le faire : on attend le temps d'une rakʿa ; Ibn al-Mājishūn le fait mettre à mort sans attendre.", statut: "qawl" },
      { auteur: "Aṣbagh, contre Mālik (d'après al-Dasūqī)", avis: "Il est frappé (avis jugé le plus fort par al-Dardīr) ; Mālik dirait qu'on ne le frappe pas. Le sigle « طفى » cité par al-Dasūqī répond que cette divergence vise l'apostat, et que celui qui délaisse par paresse est frappé de l'avis de tous.", statut: "rajih" },
      { auteur: "Al-Lakhmī et al-Māzirī (d'après al-Mawwāq)", avis: "On ne compte dans la rakʿa ni la Fātiḥa (al-Lakhmī) ni le calme (al-Māzirī).", statut: "non_precise" }
    ],
    muatamad: "Confirmé par al-Dardīr : demandes répétées, délai jusqu'à une rakʿa du temps de nécessité, mise à mort « بِالسَّيْفِ » comme « حَدًّا لَا كُفْرًا », même s'il dit « je la ferai » sans la faire.",
    tarjih_hattab: "Al-Ḥaṭṭāb répond à Ibn al-ʿArabī, qui fait faire les ablutions sous la contrainte en s'appuyant sur les savants qui les valident sans intention : « وَكَانَ هَذَا الْخِلَافُ ضَعِيفًا فَلَمْ تُرَاعِهِ الْأَصْحَابُ ».",
    tanbihat: [
      "Ibn al-Tilimsānī, d'après Ibn al-ʿArabī : « وَأَمَّا الصِّيَامُ فَإِنَّهُ كَالصَّلَاةِ يُقْتَلُ تَارِكُهُ ». Adh-Dhakhīra : selon Mālik, on est mis à mort pour la prière et le jeûne ; ash-Shāfiʿī et les Irakiens de l'école ne le font pas pour la zakāt, qu'on peut prendre de force.",
      "At-Tawḍīḥ : celui qui dit « je ne ferai pas mes ablutions », « je ne ferai pas le ghousl » ou « je ne jeûnerai pas » est traité comme celui qui dit « je ne prierai pas ». S'il s'y mêle de la moquerie et qu'il veut dire que la prière n'a pas de valeur dans la religion, « فَلَا يُخْتَلَفُ فِي كُفْرِهِ » ; s'il vise seulement la prière de celui qui le reprend, c'est discuté (Ibn ʿAbd as-Salām).",
      "La prière faite sous la menace : Ibn al-Tilimsānī veut qu'il la refasse, Ibn Shaʿbān tient pour nul le ghousl fait sous la contrainte, et Ibn Abī Zayd rapporte la même chose des ablutions. Ibn al-ʿArabī : « وَعِنْدِي أَنَّهُ يَتَوَضَّأُ مُكْرَهًا، وَيُقَالُ لَهُ: صَلِّ ».",
      "Farʿ d'al-Burzulī : Ibn Abī Zayd fut interrogé sur celui qui prie un jour ou deux puis délaisse de nouveau en disant « إنَّ اللَّهَ غَفُورٌ رَحِيمٌ ». Réponse : on prie sur lui à sa mort, on accepte son présent, on ne le sépare pas de sa femme, mais il ne dirige pas la prière et son témoignage n'est pas reçu (voir sal-01-01-29b)."
    ],
    divergences: [
      "Concordance — la peine : al-Ḥaṭṭāb (par al-Jallāb) et al-Dardīr la donnent comme peine légale, non comme mécréance ; al-Dardīr nomme Ibn Ḥabīb comme avis contraire.",
      "Concordance — deux prières : Ibn Bashīr (cité par al-Ḥaṭṭāb) compte cinq rakʿas pour le ẓuhr et le ʿaṣr, trois en voyage ; al-Dardīr dit de même, et quatre pour le maghrib et le ʿishāʾ chez soi ; al-Dasūqī rapporte que « عج » en compte cinq, et répond que l'avis d'al-Dardīr est « الْأَوْجَهُ », plus conforme à la préservation des vies.",
      "Complément — al-Dardīr précise que la demande doit être faite et répétée dans le temps, et que c'est l'imam ou son représentant qui agit ; al-Dasūqī ajoute que c'est aussi le groupe des musulmans en voyage. Al-Ḥaṭṭāb ne le dit pas ici.",
      "Complément — la prière faite sous la contrainte : al-Dasūqī rapporte de son maître qu'il la refait, et d'un autre qu'il est cru sur sa foi (« أَنَّهُ يَدِينُ ») ; al-Ḥaṭṭāb juge faible la divergence sur les ablutions sans intention, sur laquelle s'appuie Ibn al-ʿArabī."
    ],
    exemple: "Dans un pays où un juge musulman applique ces règles, un homme reconnu musulman refuse de prier le ẓuhr par paresse. Le juge le lui demande à plusieurs reprises pendant le temps de la prière et le menace. S'il prie, on le laisse. S'il persiste jusqu'à ce qu'il ne reste du temps de nécessité que le temps d'une rakʿa, la peine légale s'applique. Ce n'est jamais l'affaire d'un particulier.",
    erreurs_frequentes: [
      "Croire que celui qui délaisse la prière par paresse est tenu pour mécréant dans l'école : l'avis de Mālik en fait une peine légale ; c'est Ibn Ḥabīb qui parle de mécréance.",
      "Croire qu'un particulier peut appliquer cette peine : c'est l'imam ou son représentant, après des demandes répétées.",
      "Croire que dire « je la ferai » suffit à lever la peine, sans prier."
    ],
    termes: [
      { ar: "حَدّ", translit: "hadd", def: "Peine légale fixée par la Loi ; ici, celle de qui délaisse la prière en reconnaissant qu'elle est due, distincte de la peine de l'apostat." },
      { ar: "كَسَل", translit: "kasal", def: "Paresse : délaisser la prière sans la nier, par négligence." },
      { ar: "مُكْرَه", translit: "moukrah", def: "Celui qui agit sous la contrainte ; on discute si sa prière ou sa purification faites sous la menace sont valables." }
    ],
    quiz: [
      { q: "Selon l'avis de Mālik rapporté par al-Jallāb et al-Dardīr, à quel titre celui qui délaisse la prière par paresse, en reconnaissant qu'elle est due, subit-il la peine ?",
        choix: ["Comme mécréant", "Comme rebelle", "Comme peine légale (ḥadd), non comme mécréant", "Il ne subit aucune peine"],
        bonne: 2,
        explication: "« قُتِلَ حَدًّا لَا كُفْرًا إذَا كَانَ مُقِرًّا بِهَا وَغَيْرَ جَاحِدٍ لَهَا »." },
      { q: "Qui applique cette peine, selon al-Dardīr ?",
        choix: ["L'imam ou son représentant", "N'importe quel musulman", "Le père de famille", "Le voisin"],
        bonne: 0,
        explication: "« أَخَّرَهُ الْإِمَامُ أَوْ نَائِبُهُ مَعَ التَّهْدِيدِ بِالْقَتْلِ »." },
      { q: "Combien de temps attend-on, pour une seule prière ?",
        choix: ["Jusqu'au lendemain", "Trois jours", "Jusqu'à la fin du temps choisi", "Jusqu'à ce qu'il ne reste du temps de nécessité que le temps d'une rakʿa"],
        bonne: 3,
        explication: "« أُخِّرَ لِبَقَاءِ رَكْعَةٍ بِسَجْدَتَيْهَا مِنْ الضَّرُورِيِّ »." },
      { q: "Mise en situation : sommé de prier, l'homme dit « je vais prier », puis ne prie pas jusqu'au dernier moment. Selon le matn :",
        choix: ["Sa parole suffit, on le laisse", "La peine s'applique quand même : « وَلَوْ قَالَ أَنَا أَفْعَلُ »", "On attend le lendemain", "On le juge mécréant"],
        bonne: 1,
        explication: "Al-Dardīr : « (وَلَوْ قَالَ أَنَا أَفْعَلُ) وَلَمْ يَفْعَلْ وَإِلَّا تُرِكَ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "420–421" },
    alertes: [
      "Le segment 29 est découpé en trois sous-fiches (29a : la peine ; 29b : sa prière funéraire et sa tombe ; 29c : la prière manquée et celui qui nie) ; le matn de chaque fiche est le segment complet.",
      "Matn : le « ص » de Mawāhib (569/419) porte « وَصَلَّى عَلَيْهِ غَيْرَ فَاضِلٍ، وَلَا يَطْمِسُ قَبْرَهُ » ; le Mukhtaṣar seul (11355, p. 28), al-Kharashī (91, p. 226), al-Mawwāq (21611, p. 346) et al-Dardīr (21604/189–190) ont « غَيْرُ فَاضِلٍ » et « وَلَا يُطْمَسُ قَبْرُهُ » ; matn d'après eux (n° 827).",
      "Mawāhib (569/420) : « ابْنُ التِّلْمِسَانِيُّ », puis « ابْنُ التِّلِمْسَانِيِّ » : voyelles divergentes ; nom transcrit Ibn al-Tilimsānī (n° 830).",
      "Al-Dasūqī (21604/189) : « (قَوْلُهُ: حَدًّا) أَوْ رُدَّ عَلَيْهِ » : lecture probablement altérée ; non cité (n° 833).",
      "Les sigles « طفى » et « عج » d'al-Dasūqī sont gardés tels qu'imprimés.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 189–190 (Shamela 21604, pages 188–189) ; témoins : al-Mawwāq (21611, p. 345–346), al-Kharashī (91, p. 225–226)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-29b",
    kitab: "sal", bab: "01", fasl: "01", ordre: 29,
    titre: "Après la peine : un homme ordinaire prie sur lui, et sa tombe n'est pas effacée",
    titre_ar: "وَصَلَّى عَلَيْهِ غَيْرُ فَاضِلٍ، وَلَا يُطْمَسُ قَبْرُهُ",
    objectif: "Savoir que celui qui a subi la peine pour avoir délaissé la prière reste un musulman : on prie sur lui et on l'enterre comme les autres.",
    matn: "وَمَنْ تَرَكَ فَرْضًا أُخِّرَ لِبَقَاءِ رَكْعَةٍ بِسَجْدَتَيْهَا مِنْ الضَّرُورِيِّ وَقُتِلَ بِالسَّيْفِ حَدًّا، وَلَوْ قَالَ أَنَا أَفْعَلُ، وَصَلَّى عَلَيْهِ غَيْرُ فَاضِلٍ، وَلَا يُطْمَسُ قَبْرُهُ، لَا فَائِتَةَ عَلَى الْأَصَحِّ، وَالْجَاحِدُ كَافِرٌ",
    regle_pratique: "Celui qui a subi la peine pour avoir délaissé la prière reste musulman : on prie sur lui et on l'enterre dans le cimetière des musulmans, sa tombe étant marquée comme les autres ; mais il est déconseillé qu'un homme connu pour son mérite prie sur lui, pour détourner les autres d'agir comme lui.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "La prière d'un homme ordinaire sur lui reste due (obligatoire ou sunna, selon les avis rapportés par al-Dasūqī) ; seule celle de l'homme de mérite est déconseillée."
    },
    explication: "Al-Ḥaṭṭāb n'explique pas ces deux mots, dont le sens est clair. Al-Dardīr : « (وَصَلَّى عَلَيْهِ غَيْرُ فَاضِلٍ) … وَكُرِهَتْ لِلْفَاضِلِ », et « (وَلَا يُطْمَسُ قَبْرُهُ) » est suivi de « بَلْ يُسْنَمُ كَغَيْرِهِ مِنْ قُبُورِ الْمُسْلِمِينَ ». Al-Dasūqī donne la raison : la prière de l'homme de mérite est déconseillée « رَدْعًا لِغَيْرِهِ », alors que celle d'un autre « فَهِيَ إمَّا وَاجِبَةٌ أَوْ سُنَّةٌ عَلَى الْخِلَافِ فِيهَا » ; effacer la tombe, « أَيْ لَا يُخْفَى أَيْ يُكْرَهُ ذَلِكَ فِيمَا يَظْهَرُ ». Al-Mawwāq cite Ibn Shās : « يُصَلَّى عَلَيْهِ وَيُدْفَنُ فِي مَقَابِرِ الْمُسْلِمِينَ كَمَا يُدْفَنُ سَائِرُهُمْ ».",
    aqwal: [
      { auteur: "Ibn Shās (cité par al-Mawwāq)", avis: "On prie sur lui et on l'enterre dans les cimetières des musulmans comme les autres ; sa tombe n'est pas effacée.", statut: "non_precise" },
      { auteur: "Ibn Abī Zayd (fatwa rapportée par al-Burzulī, citée par al-Ḥaṭṭāb)", avis: "Celui qui délaisse la prière par intervalles et meurt ainsi : on prie sur lui, on accepte son présent, on ne le sépare pas de sa femme ; il ne dirige pas la prière et son témoignage n'est pas reçu.", statut: "non_precise" }
    ],
    muatamad: "Confirmé par al-Dardīr : prière d'un homme ordinaire, « وَكُرِهَتْ لِلْفَاضِلِ », et tombe marquée « كَغَيْرِهِ مِنْ قُبُورِ الْمُسْلِمِينَ ».",
    tarjih_hattab: null,
    tanbihat: [
      "Dans la même fatwa d'Ibn Abī Zayd : si c'est la femme qui agit ainsi, « فَيُسْتَحَبُّ لَهُ فِرَاقُهَا ». Celui qui expédie sa prière sans achever l'inclinaison ni la prosternation, et y revient après qu'on le lui a reproché : « لَا تَجُوزُ شَهَادَتُهُ، وَلَا إمَامَتُهُ وَيُسَلَّمُ عَلَيْهِ ».",
      "Al-Mawwāq renvoie, pour la prière de l'homme de mérite, au chapitre des funérailles (« وَصَلَاةُ فَاضِلٍ عَلَى بِدْعِيٍّ وَمُظْهِرِ كَبِيرَةٍ »)."
    ],
    divergences: [
      "Complément — al-Ḥaṭṭāb ne commente pas ces deux mots ; les règles viennent d'al-Dardīr, d'al-Dasūqī et d'Ibn Shās (par al-Mawwāq). La fatwa d'Ibn Abī Zayd citée par al-Ḥaṭṭāb va dans le même sens : on prie sur lui.",
      "Témoin : al-Kharashī (91, p. 226) dit que l'homme de mérite s'abstient « زَجْرًا لِأَمْثَالِهِ »."
    ],
    exemple: "Un homme a subi la peine pour avoir délaissé la prière. Les gens du quartier lavent son corps et prient sur lui, puis l'enterrent dans le cimetière musulman, avec une tombe marquée comme les autres. Le savant respecté de la ville s'abstient de diriger cette prière, pour que d'autres ne prennent pas la prière à la légère.",
    erreurs_frequentes: [
      "Croire qu'on ne prie pas sur lui, comme sur un non-musulman.",
      "Croire qu'on doit l'enterrer à part ou effacer sa tombe.",
      "Croire que tout le monde doit s'abstenir de prier sur lui : seul l'homme de mérite s'en abstient."
    ],
    termes: [
      { ar: "فَاضِل", translit: "fâdil", def: "Homme de mérite, connu pour sa science ou sa piété ; il s'abstient de prier sur certains morts pour détourner les autres de leurs fautes." },
      { ar: "طَمْسُ الْقَبْرِ", translit: "tamsou l-qabr", def: "Effacer une tombe, la rendre invisible ; on ne le fait pas pour celui qui a subi la peine (al-Dasūqī : déconseillé)." },
      { ar: "تَسْنِيم", translit: "tasnîm", def: "Bomber la tombe en dos d'âne pour la marquer, comme celles des musulmans." }
    ],
    quiz: [
      { q: "Mise en situation : un homme a été mis à mort pour avoir délaissé la prière. Sa famille demande si l'on doit prier sur lui. Que dit le matn ?",
        choix: ["Personne ne doit prier sur lui", "Seulement l'imam", "On ne prie que sur sa tombe", "Un homme ordinaire prie sur lui ; l'homme de mérite s'en abstient"],
        bonne: 3,
        explication: "Al-Dardīr : « (وَصَلَّى عَلَيْهِ غَيْرُ فَاضِلٍ) … وَكُرِهَتْ لِلْفَاضِلِ »." },
      { q: "Pourquoi l'homme de mérite s'abstient-il de prier sur lui, selon al-Dasūqī ?",
        choix: ["Parce que le mort est mécréant", "Parce que c'est interdit", "Pour détourner les autres d'agir comme lui", "Parce que la prière est nulle"],
        bonne: 2,
        explication: "« رَدْعًا لِغَيْرِهِ »." },
      { q: "Où l'enterre-t-on, selon Ibn Shās ?",
        choix: ["Dans le cimetière des musulmans, comme les autres", "Hors de tout cimetière", "Dans le cimetière des non-musulmans", "Dans un lieu tenu secret"],
        bonne: 0,
        explication: "« يُصَلَّى عَلَيْهِ وَيُدْفَنُ فِي مَقَابِرِ الْمُسْلِمِينَ كَمَا يُدْفَنُ سَائِرُهُمْ »." },
      { q: "Que fait-on de sa tombe ?",
        choix: ["On l'efface", "On la marque comme les autres tombes des musulmans", "On n'y met aucune pierre", "On la place à part"],
        bonne: 1,
        explication: "« (وَلَا يُطْمَسُ قَبْرُهُ) بَلْ يُسْنَمُ كَغَيْرِهِ مِنْ قُبُورِ الْمُسْلِمِينَ »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī", tome: 1, pages: "190–191" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas cette partie du segment (« تَصَوُّرُهُ وَاضِحٌ ») ; la fiche suit al-Dardīr / al-Dasūqī, `ref` sur al-Dardīr ; la fatwa d'Ibn Abī Zayd vient de Mawāhib (569/420).",
      "Matn : « غَيْرُ فَاضِلٍ » et « وَلَا يُطْمَسُ قَبْرُهُ » d'après le Mukhtaṣar seul, al-Kharashī, al-Mawwāq et al-Dardīr, contre le « ص » de Mawāhib (n° 827).",
      "Al-Dardīr : « (وَصَلَّى عَلَيْهِ غَيْرُ فَاضِلٍ) » finit la page 189 de Shamela et « وَكُرِهَتْ لِلْفَاضِلِ » ouvre la page 190 ; la citation est coupée par « … ».",
      "Al-Dardīr (21604/190) : « بَلْ يُسْنَمُ » ; al-Kharashī (91, p. 226) : « بَلْ يُسَنَّمُ » ; la fiche cite al-Dardīr tel qu'imprimé et suit le sens d'al-Kharashī (n° 832).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 190–191 (Shamela 21604, pages 189–190) ; témoins : al-Mawwāq (21611, p. 346), al-Kharashī (91, p. 226)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-29c",
    kitab: "sal", bab: "01", fasl: "01", ordre: 29,
    titre: "Pas de peine pour une prière déjà manquée ; celui qui nie l'obligation de la prière est mécréant",
    titre_ar: "لَا فَائِتَةَ عَلَى الْأَصَحِّ، وَالْجَاحِدُ كَافِرٌ",
    objectif: "Savoir que la peine ne vise pas le refus de rattraper une prière manquée, et que nier l'obligation de la prière fait sortir de l'islam.",
    matn: "وَمَنْ تَرَكَ فَرْضًا أُخِّرَ لِبَقَاءِ رَكْعَةٍ بِسَجْدَتَيْهَا مِنْ الضَّرُورِيِّ وَقُتِلَ بِالسَّيْفِ حَدًّا، وَلَوْ قَالَ أَنَا أَفْعَلُ، وَصَلَّى عَلَيْهِ غَيْرُ فَاضِلٍ، وَلَا يُطْمَسُ قَبْرُهُ، لَا فَائِتَةَ عَلَى الْأَصَحِّ، وَالْجَاحِدُ كَافِرٌ",
    regle_pratique: "Celui qui refuse de rattraper une prière déjà manquée ne subit pas la peine, selon l'avis jugé le plus juste ; mais celui qui nie que la prière soit obligatoire (ou que l'inclinaison ou la prosternation le soient) est mécréant : il est invité à se repentir, et l'autorité applique la peine de l'apostat s'il refuse.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Pour la prière manquée : pas de peine, mais le rattrapage reste dû. Pour celui qui nie : apostasie, invitation au repentir pendant trois jours (al-Dardīr : « يُسْتَتَابُ ثَلَاثًا »)."
    },
    explication: "Al-Ḥaṭṭāb ne commente pas cette fin de segment. Al-Dardīr : « (لَا فَائِتَةَ) امْتَنَعَ مِنْ فِعْلِهَا فَلَا يُقْتَلُ بِهَا حَيْثُ لَمْ يُطْلَبْ بِهَا فِي سَعَةِ وَقْتِهَا بَلْ بَعْدَ خُرُوجِهِ ». Il ajoute sur le mot du matn : « (عَلَى الْأَصَحِّ) الْأَوْلَى عَلَى الْمَقُولِ ». Al-Dasūqī en donne la raison : sinon, personne ne serait jamais puni, car on pourrait toujours laisser passer le temps et dire que la prière est devenue une prière manquée. Pour celui qui nie : « (وَ) التَّارِكُ (الْجَاحِدُ) لِوُجُوبِهَا أَوْ رُكُوعِهَا أَوْ سُجُودِهَا (كَافِرٌ) مُرْتَدٌّ اتِّفَاقًا ». Il est invité à se repentir trois fois ; s'il ne se repent pas, « قُتِلَ كُفْرًا وَمَالُهُ فَيْءٌ », comme celui qui nie toute chose connue de la religion par nécessité. Al-Dasūqī rapporte d'Ibn ʿArafa une limite : il faut qu'il ne soit pas nouveau dans l'islam.",
    aqwal: [
      { auteur: "Al-Māzirī (d'après al-Mawwāq et al-Dasūqī)", avis: "On ne met pas à mort celui qui refuse de rattraper une prière manquée ; al-Mawwāq rapporte d'al-Māzirī : « وَهُوَ الرَّاجِحُ ».", statut: "rajih" },
      { auteur: "Ibn ʿArafa (d'après al-Mawwāq)", avis: "Sur la mise à mort pour refus de rattraper une prière manquée, deux avis des savants tardifs.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa et le Qāḍī (d'après al-Mawwāq)", avis: "Nier l'obligation des cinq prières est une apostasie ; de même, selon le Qāḍī, l'obligation des ablutions et du ghousl.", statut: "non_precise" },
      { auteur: "Deux rapports de Mālik (d'après al-Mawwāq)", avis: "L'invitation au repentir est immédiate, ou dure trois jours ; Ibn Rushd et al-Lakhmī préfèrent le second.", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr : pas de peine pour la prière manquée, réclamée après son temps ; celui qui nie est « مُرْتَدٌّ اتِّفَاقًا يُسْتَتَابُ ثَلَاثًا ».",
    tarjih_hattab: null,
    tanbihat: [
      "Masʾala citée par al-Ḥaṭṭāb, d'après at-Taqrīb ʿalā at-Tahdhīb : Ibn ʿAbd al-Ḥakam permet de payer quelqu'un pour prier à la place d'un mort les prières qu'il a manquées, au chapitre du pèlerinage. Al-Ḥaṭṭāb ajoute une phrase sur l'avis répandu, de sens douteux (voir les alertes). Abū l-Faraj (al-Ḥāwī) permet de prier pour quelqu'un au sens de lui donner part à la récompense de sa prière.",
      "Al-Dasūqī : celui qui refuse de faire ses ablutions ou son ghousl est traité comme celui qui refuse de prier ; non celui qui refuse d'ôter une impureté ou de couvrir sa nudité, ces points étant discutés. Celui qui délaisse le jeûne est traité comme celui qui délaisse la prière (Ibn ʿArafa) ; la zakāt est prise de force ; on ne poursuit pas celui qui délaisse le pèlerinage.",
      "Al-Dasūqī : celui qui nie une chose de la religion qui n'est pas connue de tous (comme la part de la petite-fille avec la fille) n'est pas mécréant selon l'avis le plus fort."
    ],
    divergences: [
      "Complément — al-Ḥaṭṭāb ne commente pas cette partie ; les règles viennent d'al-Dardīr, d'al-Dasūqī et d'al-Mawwāq.",
      "Point à comparer — le mot « الْأَصَحِّ ». Al-Dardīr trouve plus juste « الْمَقُولِ », l'avis étant d'al-Māzirī ; al-Dasūqī répond que l'avis est retenu par al-Māzirī et par d'autres, et que Khalīl a voulu marquer l'appui de ces autres (Module 0 : la langue de Khalīl)."
    ],
    exemple: "Un homme a manqué la prière du ẓuhr hier ; aujourd'hui, il refuse de la rattraper. Selon l'avis jugé le plus juste, il ne subit pas la peine, mais il reste tenu de la rattraper. Un autre affirme publiquement que la prière n'est pas une obligation : c'est une apostasie, et l'autorité l'invite à se repentir.",
    erreurs_frequentes: [
      "Confondre celui qui délaisse la prière par paresse (peine légale, il reste musulman) et celui qui en nie l'obligation (apostat).",
      "Croire que refuser de rattraper une prière manquée entraîne la même peine que délaisser la prière du moment.",
      "Croire que nier seulement l'obligation de l'inclinaison ou de la prosternation n'est pas grave : al-Dardīr le range avec la négation de la prière."
    ],
    termes: [
      { ar: "جَاحِد", translit: "jâhid", def: "Celui qui nie : ici, celui qui nie que la prière, ou l'un de ses piliers, soit obligatoire." },
      { ar: "اِسْتِتَابَة", translit: "istitâba", def: "Invitation au repentir faite à l'apostat avant la peine ; pour al-Dardīr, pendant trois jours." },
      { ar: "مَعْلُومٌ مِنَ الدِّينِ بِالضَّرُورَةِ", translit: "maʿloûmoun mina d-dîni bi-d-daroûra", def: "Ce que tout musulman sait appartenir à la religion (comme les cinq prières) ; le nier est une apostasie." },
      { ar: "فَيْء", translit: "fay'", def: "Bien qui revient au trésor public des musulmans ; ici, les biens de l'apostat mis à mort." }
    ],
    quiz: [
      { q: "Celui qui refuse de rattraper une prière déjà manquée subit-il la peine, selon le matn ?",
        choix: ["Non, selon l'avis jugé le plus juste", "Oui, comme pour la prière du moment", "Oui, s'il en a manqué plusieurs", "Seulement en voyage"],
        bonne: 0,
        explication: "« (لَا فَائِتَةَ) … فَلَا يُقْتَلُ بِهَا » ; « (عَلَى الْأَصَحِّ) »." },
      { q: "Celui qui nie que la prière soit obligatoire est, selon al-Dardīr :",
        choix: ["Un pécheur qui reste musulman", "Soumis à la seule correction", "Excusé s'il prie quand même", "Apostat, de l'avis de tous"],
        bonne: 3,
        explication: "« (كَافِرٌ) مُرْتَدٌّ اتِّفَاقًا »." },
      { q: "Combien de temps l'invite-t-on au repentir, selon al-Dardīr ?",
        choix: ["Un jour", "Trois jours", "Une heure", "On ne l'invite pas"],
        bonne: 1,
        explication: "« يُسْتَتَابُ ثَلَاثًا »." },
      { q: "Mise en situation : un homme dit que la prière est obligatoire, mais que la prosternation n'y est pas obligatoire. Selon al-Dardīr :",
        choix: ["Ce n'est qu'une erreur sans conséquence", "Il est traité comme celui qui délaisse par paresse", "Il est traité comme celui qui nie la prière", "Il doit seulement refaire ses prières"],
        bonne: 2,
        explication: "« (الْجَاحِدُ) لِوُجُوبِهَا أَوْ رُكُوعِهَا أَوْ سُجُودِهَا (كَافِرٌ) »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī", tome: 1, pages: "191" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas cette partie du segment ; la fiche suit al-Dardīr / al-Dasūqī, `ref` sur al-Dardīr ; la masʾala sur la prière pour un mort vient de Mawāhib (569/420).",
      "Mawāhib (569/420) : « وَالْمَشْهُورُ أَنَّهُ يُقْبَلُ النِّيَابَةُ » : l'accord est fautif et le sens douteux (une négation peut manquer) ; aucun témoin lu ne donne la phrase ; la fiche n'en tire aucune règle (n° 829).",
      "Matn : al-Mawwāq (21611, p. 346) a « لَا فَائِتَةٍ » ; al-Dasūqī : « هُوَ بِالنَّصْبِ » ; matn d'après lui (n° 828).",
      "Al-Dasūqī (21604/190) : « لَمْ يُطْلَبُ بِهَا » (voyelle fautive après « لَمْ ») ; non cité (n° 831).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 191 (Shamela 21604, page 190) ; témoin : al-Mawwāq (21611, p. 346)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-89 */
  {
    id: "sal-01-01-syn",
    type: "synthese",
    kitab: "sal", bab: "01", fasl: "01",
    titre: "Les temps de la prière : temps choisi, temps de nécessité, temps et lieux déconseillés",
    quiz: [
      { q: "Quand commence le temps choisi du ʿishāʾ ?",
        choix: ["Dès le coucher du soleil", "Au premier tiers de la nuit", "Au milieu de la nuit", "Quand la rougeur du crépuscule a disparu"],
        bonne: 3,
        explication: "Voir la fiche 05a : de la disparition de la rougeur du crépuscule à la fin du premier tiers de la nuit." },
      { q: "Mise en situation : seul chez vous au début du temps du ṣubḥ, vous savez qu'un groupe priera vers la fin du temps choisi. Que vaut-il mieux ?",
        choix: ["Prier seul tout de suite, puis refaire la prière avec le groupe si vous le trouvez", "Attendre le groupe", "Prier avec le groupe après le lever du soleil", "Ne prier qu'en groupe, même hors du temps"],
        bonne: 0,
        explication: "Voir les fiches 08 et 09 : prier seul au début du temps vaut mieux qu'en groupe à la fin ; on refait ensuite la prière avec le groupe pour en avoir aussi le mérite." },
      { q: "Mise en situation : par ciel couvert, vous priez le ẓuhr en doutant que le temps soit entré ; vous apprenez ensuite que la prière est tombée dans le temps. Que vaut-elle ?",
        choix: ["Elle est valide, puisqu'elle est tombée dans le temps", "Elle ne vaut pas", "Elle vaut si vous étiez en groupe", "Elle vaut si le doute est venu pendant la prière"],
        bonne: 1,
        explication: "Voir la fiche 12 : la prière faite dans le doute ne vaut pas, même tombée dans le temps ; il faut attendre la certitude ou une opinion forte." },
      { q: "Sans excuse, un homme prie le ʿaṣr après que la lumière du soleil a jauni. Qu'en est-il ?",
        choix: ["Sa prière est nulle", "C'est un rattrapage", "Elle est faite à temps, mais il a péché", "Il n'y a rien à lui reprocher"],
        bonne: 2,
        explication: "Voir les fiches 02, 13 et 16 : après le jaunissement commence le temps de nécessité ; la prière y est un accomplissement, mais la retarder jusque-là sans excuse est un péché." },
      { q: "Quelles excuses, survenues avant la fin du temps, font tomber la prière ?",
        choix: ["Les règles, les lochies, l'évanouissement et la démence ; non le sommeil ni l'oubli", "Le sommeil et l'oubli seulement", "Toutes les excuses, sommeil compris", "Aucune"],
        bonne: 0,
        explication: "Voir la fiche 20." },
      { q: "Mise en situation : après avoir prié le ʿaṣr, quelqu'un commence une prière surérogatoire, puis se rappelle que c'est un temps déconseillé. Que fait-il ?",
        choix: ["Il la termine normalement", "Il la termine, puis la rattrape", "Il prie le maghrib à la place", "Il l'interrompt, par recommandation, sans la rattraper"],
        bonne: 3,
        explication: "Voir les fiches 23a et 24 : après le ʿaṣr, la surérogatoire est déconseillée ; commencée dans un temps déconseillé, on l'interrompt par recommandation, sans la rattraper." },
      { q: "Où la prière est-elle déconseillée ?",
        choix: ["Là où se couchent les vaches", "Là où se couchent les moutons", "Là où les chameaux se couchent près de l'eau, entre deux abreuvements", "Là où les chameaux passent seulement la nuit"],
        bonne: 2,
        explication: "Voir les fiches 25, 28 et 28b : on peut prier là où se couchent vaches et moutons ; selon al-Ḥaṭṭāb, l'endroit où les chameaux passent la nuit n'est pas un maʿṭin." },
      { q: "Quelle différence l'école fait-elle entre celui qui délaisse la prière par paresse et celui qui nie son obligation ?",
        choix: ["Aucune : tous deux sont mécréants", "Le premier, après sommation par l'autorité, subit la peine légale (ḥadd) en restant musulman ; le second est mécréant", "Le premier est mécréant, le second non", "Ni l'un ni l'autre ne subit de peine"],
        bonne: 1,
        explication: "Voir les fiches 29a, 29b et 29c." }
    ],
    alertes: [
      "Synthèse sans fragment arabe : chaque explication renvoie aux fiches qui la fondent et ne dit pas plus que leur règle pratique (contrôle fait sur les 51 fiches du faṣl, parties sal-01-p1 à sal-01-p4)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-90 */
]);
