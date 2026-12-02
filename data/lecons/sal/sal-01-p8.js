/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 8 — v8.2
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 1 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : faṣl sal-01-03 (la pureté du ḥadath et de l'impureté ; le saignement de nez), à partir de sal-01-03-01a
   (unité 101) — t. 1, p. 469 et suivantes.
   v8.0 : unité 101 — sal-01-03-01a, -01b, -02, -03a, -03b, -03c, -04 (Mawāhib, t. 1, p. 469–475 ; al-Dardīr / al-Dasūqī,
          t. 1, p. 200–202) (2026-12-02) ; nouvelle partie : sal-01-p7.js (≈ 148 Ko) ne pouvait pas recevoir l'unité sans
          dépasser 200 Ko ; segment 01 découpé en 01a et 01b, segment 03 en 03a, 03b et 03c ; matn de 01 corrigé (n° 876) ;
          anomalies n° 876 à 879.
   v8.1 : unité 102 — sal-01-03-05a, -05b, -05c, -06a, -06b, -06c (Mawāhib, t. 1, p. 475–481 ; al-Dardīr / al-Dasūqī,
          t. 1, p. 202–205) (2026-12-02) ; segment 05 découpé en 05a, 05b et 05c, segment 06 en 06a, 06b, 06c (suite du
          segment 06 à l'unité 103) ; matn de 06 corrigé (n° 884) ; anomalies n° 880 à 884.
   v8.2 : unité 103 — audit des n° 874 à 884 (alertes de 04, 05a, 05b et 06a complétées) ; sal-01-03-06d, -06e, -06f
          (Mawāhib, t. 1, p. 481–484 ; al-Dardīr / al-Dasūqī, t. 1, p. 205–206) (2026-12-02) ; segment 06 achevé ;
          anomalie n° 885.
   Bāb découpé en parties de moins de 200 Ko ; historique des versions : l'en-tête de chaque partie. */
App.data.ajouterFiches([
  {
    id: "sal-01-03-01a",
    kitab: "sal", bab: "01", fasl: "03", ordre: 1,
    titre: "Les trois sortes de conditions de la prière",
    titre_ar: "فَصْلٌ شُرِطَ لِصَلَاةٍ طَهَارَةُ حَدَثٍ وَخَبَثٍ",
    objectif: "Savoir distinguer les conditions qui rendent la prière obligatoire, celles qui la rendent valide, et celles qui font les deux, avec la liste qu'en donne al-Ḥaṭṭāb.",
    matn: "فَصْلٌ شُرِطَ لِصَلَاةٍ طَهَارَةُ حَدَثٍ وَخَبَثٍ",
    regle_pratique: "La prière n'est obligatoire et valide qu'à des conditions : certaines la rendent obligatoire (puberté, absence de contrainte), d'autres la rendent valide (islam, pureté du ḥadath et de l'impureté, couvrir sa ʿawra, faire face à la qibla), d'autres font les deux (avoir reçu l'appel du Prophète, raison, entrée du temps, fin des règles et des lochies, avoir de l'eau ou de la terre, ne pas être endormi ou distrait).",
    qualification: {
      hukm: "fard",
      nature: "shart",
      effet_si_omis: "Sans une condition de validité, la prière n'est pas valide ; sans une condition d'obligation, la prière n'est pas due (le passage précise pour chacune ce qu'il en est du rattrapage)."
    },
    explication: "Le faṣl s'ouvre sur les conditions de la prière. Le شَرْط (charṭ) est une condition. Al-Ḥaṭṭāb : « هَذَا الْفَصْلُ يُذْكَرُ فِي شُرُوطِ الصَّلَاةِ وَهِيَ عَلَى ثَلَاثَةِ أَقْسَامٍ » : « شَرْطٌ فِي الْوُجُوبِ وَالصِّحَّةِ وَشَرْطٌ فِي الْوُجُوبِ فَقَطْ وَشَرْطٌ فِي الصِّحَّةِ فَقَطْ ».\n\nConditions de l'obligation et de la validité (six) : 1) « بُلُوغُ دَعْوَةِ الرَّسُولِ » ; 2) l'entrée du temps (al-Qarāfī en fait une cause : « وَجَعَلَ الْقَرَافِيُّ فِي دُخُولِ الْوَقْتِ سَبَبًا لِلْوُجُوبِ ») ; 3) la raison : « فَلَا تَجِبُ عَلَى مَجْنُونٍ وَلَا مُغْمًى عَلَيْهِ », sauf s'il revient à lui avant la fin du temps, « بِخِلَافِ السَّكْرَانِ فَعَلَيْهِ الْقَضَاءُ لِأَنَّهُ عَاصٍ بِإِدْخَالِهِ ذَلِكَ عَلَى عَقْلِهِ » ; 4) « ارْتِفَاعُ دَمِ الْحَيْضِ وَالنِّفَاسِ » ; 5) « وُجُودُ الْمَاءِ الْمُطْلَقِ أَوْ الصَّعِيدِ عِنْدَ عَدَمِهِ أَوْ عَدَمِ الْقُدْرَةِ عَلَى اسْتِعْمَالِهِ » ; 6) « عَدَمُ السَّهْوِ وَالنَّوْمِ », avec cette réserve : « لَكِنْ يَجِبُ الْقَضَاءُ عَلَيْهِمَا عِنْدَ زَوَالِ ذَلِكَ ».\n\nConditions de l'obligation seulement (deux) : 1) la puberté : « الْبُلُوغُ فَلَا تَجِبُ عَلَى مَنْ لَمْ يَبْلُغْ لَكِنْ تَصِحُّ مِنْهُ الصَّلَاةُ » ; 2) « عَدَمُ الْإِكْرَاهِ فَلَا تَجِبُ عَلَى مَنْ أُكْرِهَ عَلَى تَرْكِهَا لَكِنْ تَصِحُّ مِنْهُ إنْ فَعَلَهَا ». Le إِكْرَاه (ikrâh) est la contrainte.\n\nConditions de la validité seulement (cinq) : 1) l'islam, « الْإِسْلَامُ بِنَاءً عَلَى أَنَّ الْكُفَّارَ مُخَاطَبُونَ بِفُرُوعِ الشَّرِيعَةِ وَهُوَ الْمَشْهُورُ » ; 2) et 3) la pureté du ḥadath et de l'impureté (fiche 01b) ; 4) « سِتْرُ الْعَوْرَةِ » ; 5) « اسْتِقْبَالُ الْقِبْلَةِ ».\n\nIbn al-Ḥājib ajoute : « وَعَدَّ ابْنُ الْحَاجِبِ فِي ذَلِكَ تَرْكَ الْكَلَامِ وَتَرْكَ الْأَفْعَالِ الْكَثِيرَةِ ». At-Tawḍīḥ objecte : « وَلَا يَنْبَغِي عَدُّهُمَا فِي الشُّرُوطِ لِأَنَّ مَا طُلِبَ تَرْكُهُ إنَّمَا يُعَدُّ فِي الْمَوَانِعِ » (le مَانِع, mâniʿ, est un empêchement). La différence : « أَنَّ الشَّكَّ فِي الشَّرْطِ أَوْ السَّبَبِ يَمْنَعُ مِنْ وُجُودِ الْحُكْمِ، بِخِلَافِ الشَّكِّ فِي الْمَانِعِ ». Enfin, la condition se distingue du pilier (رُكْن, roukn) : « وَالْفَرْقُ بَيْنَ الشَّرْطِ وَالْفَرْضِ أَنَّ الشَّرْطَ خَارِجٌ عَنْ الْمَاهِيَّةِ » (la مَاهِيَّة, mâhiyya, est l'essence de l'acte), alors que le pilier est à l'intérieur.",
    aqwal: [
      { auteur: "Avis répandu (rapporté par al-Ḥaṭṭāb)", avis: "Les mécréants sont concernés par les branches de la Loi : l'islam est condition de validité seulement.", statut: "mashhur" },
      { auteur: "Avis rapporté sans attribution (« وَقِيلَ »)", avis: "L'islam est condition de l'obligation et de la validité.", statut: "qawl" },
      { auteur: "Al-Qarāfī (rapporté par al-Ḥaṭṭāb)", avis: "L'entrée du temps est la cause de l'obligation, non une condition.", statut: "non_precise" },
      { auteur: "Ibn al-Ḥājib (rapporté par al-Ḥaṭṭāb)", avis: "Il compte aussi parmi les conditions le fait de ne pas parler et de ne pas faire beaucoup de gestes ; at-Tawḍīḥ objecte que ce sont des empêchements.", statut: "non_precise" }
    ],
    muatamad: "Confirmé pour les trois listes : al-Dardīr, « فَشُرُوطُ الْوُجُوبِ اثْنَانِ الْبُلُوغُ وَعَدَمُ الْإِكْرَاهِ » … « وَأَمَّا شُرُوطُ الصِّحَّةِ فَقَطْ فَخَمْسَةٌ طَهَارَةُ الْحَدَثِ وَطَهَارَةُ الْخَبَثِ » … « وَأَمَّا شُرُوطُهُمَا مَعًا فَسِتَّةٌ بُلُوغُ الدَّعْوَةِ وَالْعَقْلُ وَدُخُولُ الْوَقْتِ وَوُجُودُ الطَّهُورِ وَعَدَمُ النَّوْمِ وَالْغَفْلَةِ » ; al-Dasūqī sur l'islam : « بِنَاءً عَلَى الْمُعْتَمَدِ مِنْ أَنَّ الْكُفَّارَ مُخَاطَبُونَ بِفُرُوعِ الشَّرِيعَةِ ». Sur la contrainte comme condition de l'obligation, al-Dardīr conteste (voir les divergences).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui n'a ni eau ni terre : « فَمِنْ عَدَمَهُمَا سَقَطَتْ عَنْهُ الصَّلَاةُ وَقَضَاؤُهَا عَلَى الْمَشْهُورِ مِنْ الْأَقْوَالِ الْأَرْبَعَةِ » (voir le chapitre du tayammoum).",
      "L'enfant qui a prié puis atteint la puberté dans le temps : « وَإِنْ صَلَّى الصَّبِيُّ ثُمَّ بَلَغَ وَالْوَقْتُ بَاقٍ لَزِمَهُ إعَادَةُ الصَّلَاةِ لِأَنَّ الْأُولَى نَافِلَةٌ ».",
      "Celui qu'on a contraint à laisser la prière : « وَجَبَ عَلَيْهِ قَضَاؤُهَا عِنْدَ زَوَالِ الْإِكْرَاهِ ».",
      "Le mécréant et l'apostat qui entrent en islam : « لَمْ يَجِبْ عَلَيْهِمَا قَضَاءُ مَا خَرَجَ وَقْتُهُ مِنْ الصَّلَوَاتِ فِي حَالِ الْكُفْرِ » ; ils doivent la prière dont le temps court encore."
    ],
    divergences: [
      "Concordance — les trois listes. Al-Ḥaṭṭāb et al-Dardīr donnent les mêmes conditions dans les mêmes catégories ; al-Dardīr : « وَأَمَّا شُرُوطُهُمَا مَعًا فَسِتَّةٌ بُلُوغُ الدَّعْوَةِ وَالْعَقْلُ وَدُخُولُ الْوَقْتِ وَوُجُودُ الطَّهُورِ وَعَدَمُ النَّوْمِ وَالْغَفْلَةِ ».",
      "Divergence — la contrainte. Al-Ḥaṭṭāb : « عَدَمُ الْإِكْرَاهِ فَلَا تَجِبُ عَلَى مَنْ أُكْرِهَ عَلَى تَرْكِهَا ». Al-Dardīr : « كَذَا قِيلَ وَفِيهِ نَظَرٌ إذْ الْإِكْرَاهُ لَا يَمْنَعُ مِنْ أَدَائِهَا » « لِأَنَّهُ يَجِبُ أَنْ يُؤَدِّيَهَا وَلَوْ بِالنِّيَّةِ ». Al-Dasūqī : « قَائِلُهُ عبق وَمِثْلُهُ فِي ح » (عبق : ʿAbd al-Bāqī az-Zurqānī ; ح : Muḥammad al-Ḥaṭṭāb), et d'après بن (Muḥammad al-Bunānī) : « وَفِي عَدِّهِمَا عَدَمَ الْإِكْرَاهِ شَرْطًا فِي الْوُجُوبِ نَظَرٌ » ; « فَالْإِكْرَاهُ بِمَنْزِلَةِ الْمَرَضِ الْمُسْقِطِ لِبَعْضِ أَرْكَانِهَا وَلَا يَسْقُطُ بِهِ وُجُوبُهَا ».",
      "Complément — la contrainte visée. Al-Dasūqī : « وَالظَّاهِرُ أَنَّ الْإِكْرَاهَ هُنَا يَكُونُ بِمَا يَأْتِي فِي الطَّلَاقِ » (menace de mort, de coups, de prison…).",
      "Point à comparer — l'entrée du temps. Al-Ḥaṭṭāb la compte parmi les conditions et rapporte al-Qarāfī : « سَبَبًا لِلْوُجُوبِ ». Al-Dasūqī : « الْحَقُّ أَنَّ دُخُولَ الْوَقْتِ سَبَبٌ فِي الْوُجُوبِ وَشَرْطٌ فِي الصِّحَّةِ »."
    ],
    exemple: "Un jeune garçon de douze ans, non pubère, prie le ʿaṣr ; sa prière est valide mais ne lui était pas obligatoire. S'il atteint la puberté avant le coucher du soleil, il refait le ʿaṣr, car sa première prière était surérogatoire.",
    erreurs_frequentes: [
      "Confondre condition (extérieure à la prière) et pilier (partie de la prière).",
      "Croire que celui qui n'a ni eau ni terre doit rattraper la prière : selon l'avis répandu rapporté ici, la prière et son rattrapage tombent.",
      "Croire que l'ivre est dispensé comme le fou : l'ivre doit rattraper."
    ],
    termes: [
      { ar: "شَرْطُ وُجُوبٍ", translit: "charṭou woujoûb", def: "Condition qui rend un acte obligatoire." },
      { ar: "شَرْطُ صِحَّةٍ", translit: "charṭou ṣiḥḥa", def: "Condition qui rend un acte valide." },
      { ar: "بُلُوغُ الدَّعْوَةِ", translit: "bouloûghou d-daʿwa", def: "Avoir été atteint par l'appel du Prophète." },
      { ar: "إِكْرَاه", translit: "ikrâh", def: "Contrainte exercée sur quelqu'un (menace de mort, de coups, de prison) ; pour al-Ḥaṭṭāb, celui qu'on contraint à laisser la prière n'y est pas tenu, ce que conteste al-Dardīr." },
      { ar: "مَانِع", translit: "mâniʿ", def: "Empêchement : ce dont la présence empêche le jugement (par exemple, parler pendant la prière) ; le doute sur lui n'empêche pas le jugement, au contraire du doute sur une condition." },
      { ar: "رُكْن", translit: "roukn", def: "Pilier : partie constitutive d'un acte, à l'intérieur de celui-ci, au contraire de la condition." },
      { ar: "مَاهِيَّة", translit: "mâhiyya", def: "Essence d'une chose, ce qui la constitue ; la condition est hors de l'essence de la prière, le pilier en fait partie." }
    ],
    quiz: [
      { q: "Selon al-Ḥaṭṭāb, en combien de sortes se divisent les conditions de la prière ?", choix: ["Deux : obligation et validité", "Quatre", "Trois : obligation et validité ensemble, obligation seule, validité seule", "Une seule sorte"], bonne: 2, explication: "« وَهِيَ عَلَى ثَلَاثَةِ أَقْسَامٍ »." },
      { q: "La puberté est une condition…", choix: ["de l'obligation seulement : la prière de l'enfant est valide", "de la validité seulement", "de l'obligation et de la validité", "de perfection seulement"], bonne: 0, explication: "« الْبُلُوغُ فَلَا تَجِبُ عَلَى مَنْ لَمْ يَبْلُغْ لَكِنْ تَصِحُّ مِنْهُ الصَّلَاةُ »." },
      { q: "Mise en situation : un homme s'est enivré et a manqué le ẓuhr. Que doit-il faire en revenant à lui ?", choix: ["Rien : il est comme le fou", "Prier seulement s'il reste du temps", "Faire une prosternation d'oubli", "Rattraper le ẓuhr, car il a lui-même causé la perte de sa raison"], bonne: 3, explication: "« بِخِلَافِ السَّكْرَانِ فَعَلَيْهِ الْقَضَاءُ لِأَنَّهُ عَاصٍ بِإِدْخَالِهِ ذَلِكَ عَلَى عَقْلِهِ »." },
      { q: "Pourquoi at-Tawḍīḥ refuse-t-il de compter « ne pas parler » parmi les conditions ?", choix: ["Parce que c'est un pilier", "Parce que ce qu'on demande de laisser se compte parmi les empêchements", "Parce que c'est une sunna", "Parce qu'aucun savant ne l'a dit"], bonne: 1, explication: "« لِأَنَّ مَا طُلِبَ تَرْكُهُ إنَّمَا يُعَدُّ فِي الْمَوَانِعِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "469–470" },
    alertes: [
      "Corrigé (campagne de correction) : matn (n° 876). Le lemme « ص » de Mawāhib (569/468) porte « شَرْطُ الصَّلَاةِ » et al-Ḥaṭṭāb le cite ainsi dans son commentaire (« وَهَذَا هُوَ الَّذِي أَشَارَ إلَيْهِ الْمُصَنِّفُ بِقَوْلِهِ شَرْطُ الصَّلَاةِ طَهَارَةُ حَدَثٍ »), mais il ajoute aussitôt « وَنَكَّرَ الْمُصَنِّفُ صَلَاةً », qui suppose un mot indéterminé. Le Mukhtaṣar seul (11355, p. 30), Ibn Ghāzī (14605/57 : « شُرِطَ لِصَلاةٍ طَهَارَةُ حَدَثٍ »), al-Kharashī (91/236 : « شُرِطَ لِصَلَاةٍ طَهَارَةُ حَدَثٍ وَخَبَثٍ »), Minaḥ (21614/196) et al-Dardīr (21604/200) ont tous « شرط لصلاة ». Matn et titre arabe : « شُرِطَ لِصَلَاةٍ ».",
      "La liste des conditions est d'al-Ḥaṭṭāb ; le matn ne nomme que les deux puretés. Le passage sur la puberté se poursuit à la page suivante (« سَوَاءٌ صَلَّاهُ أَوْ لَمْ يُصَلِّهِ »).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 200–201 (Shamela 21604, pages 199–200) ; témoins du matn : 11355/30, 14605/57, 91/236, 21614/196."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-01b",
    kitab: "sal", bab: "01", fasl: "03", ordre: 1,
    titre: "La pureté du ḥadath et de l'impureté, condition de validité",
    titre_ar: "فَصْلٌ شُرِطَ لِصَلَاةٍ طَهَارَةُ حَدَثٍ وَخَبَثٍ",
    objectif: "Savoir que toute prière exige la pureté du ḥadath sans exception, et la pureté de l'impureté à condition de s'en souvenir et de pouvoir l'ôter.",
    matn: "فَصْلٌ شُرِطَ لِصَلَاةٍ طَهَارَةُ حَدَثٍ وَخَبَثٍ",
    regle_pratique: "Toute prière (obligatoire ou surérogatoire, funéraire, prosternation de lecture) n'est valide qu'en état de pureté du ḥadath, du début à la fin, même par oubli ; et qu'avec un corps, un vêtement et un lieu purs d'impureté, pour qui s'en souvient et peut l'ôter.",
    qualification: {
      hukm: "fard",
      nature: "shart",
      effet_si_omis: "Ḥadath : la prière est nulle, même par oubli ; on la refait toujours, même des années après. Impureté : la prière est nulle si l'on s'en souvenait et pouvait l'ôter (selon l'avis qui rend obligatoire d'ôter l'impureté)."
    },
    explication: "Le matn pose deux conditions : la pureté du الحَدَث (al-hadath), l'état qui empêche la prière, et la pureté du الخَبَث (al-khabath), l'impureté matérielle.\n\nLa pureté du ḥadath : « طَهَارَةُ الْحَدَثِ الْأَكْبَرِ وَالْأَصْغَرِ ابْتِدَاءً أَيْ قَبْلَ الدُّخُولِ فِي الصَّلَاةِ وَدَوَامًا أَيْ بَعْدَ الدُّخُولِ فِيهَا ». Donc « فَلَا تَصِحُّ صَلَاةُ الْمُحْدِثِ قَبْلَ الدُّخُولِ فِي الصَّلَاةِ وَلَوْ دَخَلَ نَاسِيًا », ni celle de celui à qui le ḥadath survient pendant la prière, par oubli, exprès ou malgré lui ; « وَيَجِبُ عَلَيْهِ قَضَاءُ الصَّلَاةِ أَبَدًا », de même s'il a oublié un membre ou une parcelle (لَمْعَة, lamʿa) des ablutions, « وَلَوْ عَلِمَ بَعْدَ سِنِينَ كَثِيرَةٍ ».\n\nLes mots du matn sont indéterminés, et al-Ḥaṭṭāb en tire trois choses : « وَنَكَّرَ الْمُصَنِّفُ صَلَاةً لِيُفِيدَ أَنَّهُ شَرْطٌ فِي جَمِيعِ الصَّلَوَاتِ » (obligatoire ou surérogatoire, manquée ou à son heure, funéraire, prosternation de lecture) ; « وَنَكَّرَ الطَّهَارَةَ لِيَشْمَلَ الطَّهَارَةَ بِالْمَاءِ أَوْ بِمَا هُوَ بَدَلٌ مِنْهُ » (tayammoum, essuyage des khouff, attelle) ; « وَنَكَّرَ الْحَدَثَ لِيَعُمَّ الْأَصْغَرَ وَالْأَكْبَرَ ». Des quatre sens du mot ḥadath vus au début de la ṭahāra, « وَالْمُرَادُ هُنَا أَحَدُ الْمَعْنَيَيْنِ الْأَخِيرَيْنِ » : l'état attaché aux membres et l'interdit qui en découle.\n\nLa pureté de l'impureté : « طَهَارَةُ الْخَبَثِ وَهُوَ النَّجِسُ مِنْ الْبَدَنِ وَالثَّوْبِ وَالْمَكَانِ ابْتِدَاءً وَدَوَامًا لَكِنْ مَعَ الذِّكْرِ لِلنَّجَاسَةِ وَالْقُدْرَةِ عَلَى إزَالَتِهَا », comme au faṣl de l'élimination de l'impureté. Le matn ne répète pas cette réserve parce qu'il s'appuie sur ce qu'il a dit dans la ṭahāra.\n\nLa construction « pureté du ḥadath » rattache, selon al-Ḥaṭṭāb, l'effet à sa cause ou ce qui ôte à ce qui est ôté : « مِنْ بَابِ إضَافَةِ الْمُسَبِّبِ إلَى السَّبَبِ أَوْ مِنْ إضَافَةِ الْمُزِيلِ إلَى الْمُزَالِ ».",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "La pureté du ḥadath est exigée au début et pendant toute la prière, même par oubli ; celle de l'impureté, avec le souvenir et la capacité.", statut: "non_precise" },
      { auteur: "Al-Bisāṭī (rapporté par al-Ḥaṭṭāb)", avis: "Objecte que le matn exige ici la pureté de l'impureté sans réserve, contrairement à ce qu'il dit dans la ṭahāra ; al-Ḥaṭṭāb juge l'objection non fondée.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr, « (شُرِطَ لِ) صِحَّةِ (صَلَاةٍ) وَلَوْ نَفْلًا أَوْ جِنَازَةً أَوْ سُجُودَ تِلَاوَةٍ » … « فَلَوْ صَلَّى مُحْدِثًا أَوْ طَرَأَ عَلَيْهِ الْحَدَثُ فِيهَا وَلَوْ سَهْوًا بَطَلَتْ » ; pour l'impureté : « ابْتِدَاءً وَدَوَامًا لِجَسَدِهِ وَثَوْبِهِ وَمَكَانِهِ إنْ ذَكَرَ وَقَدَرَ ».",
    tarjih_hattab: "Contre al-Bisāṭī : « فَمَا حَكَاهُ الْبِسَاطِيُّ مِنْ الِاعْتِرَاضِ بِأَنَّهُ مُنَافٍ لِمَا قَالَهُ هُنَا غَيْرُ ظَاهِرٍ ».",
    tanbihat: [
      "La pureté peut être faite avec l'eau ou avec ce qui la remplace (tayammoum, essuyage des khouff, attelle) : la condition est remplie dans les deux cas.",
      "Le saignement de nez est une impureté qui a ses propres règles : c'est l'objet des fiches suivantes (02 à 04)."
    ],
    divergences: [
      "Concordance — toutes les prières, même par oubli. Al-Ḥaṭṭāb : « لِيُفِيدَ أَنَّهُ شَرْطٌ فِي جَمِيعِ الصَّلَوَاتِ ». Al-Dardīr : « وَلَوْ نَفْلًا أَوْ جِنَازَةً أَوْ سُجُودَ تِلَاوَةٍ » ; « وَلَوْ سَهْوًا بَطَلَتْ ».",
      "Complément — l'impureté selon les deux avis. Al-Dardīr : « بِنَاءً عَلَى الْقَوْلِ بِوُجُوبِ إزَالَةِ النَّجَاسَةِ » ; « وَأَمَّا عَلَى الْقَوْلِ بِالسُّنِّيَّةِ فَلَيْسَتْ بِشَرْطِ صِحَّةٍ بَلْ شَرْطُ كَمَالٍ أَكِيدٍ ».",
      "Point à comparer — la construction du mot. Al-Ḥaṭṭāb : « مِنْ بَابِ إضَافَةِ الْمُسَبِّبِ إلَى السَّبَبِ أَوْ مِنْ إضَافَةِ الْمُزِيلِ إلَى الْمُزَالِ ». Al-Dasūqī : « الْإِضَافَةُ عَلَى مَعْنَى اللَّامِ أَيْ طَهَارَةٌ مَنْسُوبَةٌ لِحَدَثٍ وَخَبَثٍ »."
    ],
    exemple: "Un homme découvre, trois ans après, qu'il oubliait toujours de passer l'eau sur le talon droit en faisant ses ablutions. Toutes les prières faites avec ces ablutions sont à refaire, même après ces années.",
    erreurs_frequentes: [
      "Croire que la pureté n'est exigée que pour les prières obligatoires : elle l'est aussi pour la surérogatoire, la prière funéraire et la prosternation de lecture.",
      "Croire que l'oubli excuse la prière faite sans ablutions.",
      "Traiter l'impureté comme le ḥadath : pour l'impureté, l'oubli et l'incapacité sont pris en compte."
    ],
    termes: [
      { ar: "الحَدَث", translit: "al-hadath", def: "État qui empêche la prière et que lèvent les ablutions ou le ghousl." },
      { ar: "الخَبَث", translit: "al-khabath", def: "Impureté matérielle sur le corps, le vêtement ou le lieu." }
    ],
    quiz: [
      { q: "Mise en situation : un homme prie un ẓuhr surérogatoire en ayant oublié qu'il avait perdu ses ablutions. Que vaut sa prière ?", choix: ["Elle est valide, car c'est une surérogatoire", "Elle est valide, car il avait oublié", "Elle doit être refaite dans le temps seulement", "Elle est nulle : la pureté du ḥadath est exigée pour toute prière, même par oubli"], bonne: 3, explication: "« وَلَوْ دَخَلَ نَاسِيًا » ; al-Dardīr : « وَلَوْ نَفْلًا »." },
      { q: "Pourquoi le matn dit-il « une pureté » (indéterminé) ?", choix: ["Pour viser seulement le ghousl", "Pour viser seulement l'eau", "Pour inclure la pureté par l'eau et par ce qui la remplace", "Sans raison"], bonne: 2, explication: "« وَنَكَّرَ الطَّهَارَةَ لِيَشْمَلَ الطَّهَارَةَ بِالْمَاءِ أَوْ بِمَا هُوَ بَدَلٌ مِنْهُ »." },
      { q: "À quelle condition la pureté de l'impureté est-elle exigée ?", choix: ["S'en souvenir et pouvoir l'ôter", "Être à la mosquée", "Prier en groupe", "Sans aucune condition"], bonne: 0, explication: "« لَكِنْ مَعَ الذِّكْرِ لِلنَّجَاسَةِ وَالْقُدْرَةِ عَلَى إزَالَتِهَا »." },
      { q: "Celui qui découvre longtemps après qu'il oubliait une parcelle de ses ablutions…", choix: ["ne refait rien", "refait ses prières, même après des années", "refait seulement la dernière prière", "fait une prosternation d'oubli"], bonne: 1, explication: "« وَيَجِبُ عَلَيْهِ قَضَاءُ الصَّلَاةِ أَبَدًا » … « وَلَوْ عَلِمَ بَعْدَ سِنِينَ كَثِيرَةٍ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "470" },
    alertes: [
      "Matn corrigé comme dans la fiche 01a (n° 876).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 201 (Shamela 21604, page 200)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-02",
    kitab: "sal", bab: "01", fasl: "03", ordre: 2,
    titre: "Saignement de nez avant la prière, qui dure : retarder jusqu'à la fin du temps choisi",
    titre_ar: "وَإِنْ رَعَفَ قَبْلَهَا وَدَامَ أَخَّرَ لِآخِرِ الِاخْتِيَارِيِّ وَصَلَّى",
    objectif: "Savoir que faire quand le nez saigne avant d'entrer en prière et que le sang continue : retarder la prière, puis prier dans son état.",
    matn: "وَإِنْ رَعَفَ قَبْلَهَا وَدَامَ أَخَّرَ لِآخِرِ الِاخْتِيَارِيِّ وَصَلَّى",
    regle_pratique: "Si le nez saigne avant la prière et que le sang continue, on retarde la prière, dans l'espoir qu'il s'arrête, jusqu'à la fin du temps choisi, puis on prie dans son état (par gestes s'il le faut) ; si l'on sait ou pense qu'il durera tout le temps, on prie dès le début du temps.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Al-Dardīr : prier plus tôt est interdit tant qu'on espère l'arrêt, car la prière avec l'impureté ne vaut pas s'il reste possible que le sang s'arrête avant la fin du temps."
    },
    explication: "Le رُعَاف (rouʿâf) est le saignement de nez. Al-Ḥaṭṭāb explique sa place ici : « لَمَّا ذَكَرَ أَنَّ مِنْ شُرُوطِ الصَّلَاةِ طَهَارَةُ الْخَبَثِ وَكَانَ الرُّعَافُ مَنْفِيًّا لِذَلِكَ », il a des règles propres. Le mot vient de l'idée de précéder : « وَلَمَّا كَانَ الدَّمُ يَسْبِقُ إلَى الْأَنْفِ سُمِّيَ رُعَافًا » (adh-Dhakhīra).\n\nKhalīl distingue deux cas : le saignement avant d'entrer en prière (cette fiche) et pendant la prière (fiches 03a et suivantes). Avant : « فَإِنْ رَعَفَ قَبْلَ الدُّخُولِ فِي الصَّلَاةِ فَإِنَّهُ يُؤَخِّرُ الصَّلَاةَ رَجَاءَ أَنْ يُقْطَعَ » ; si le sang dure et qu'il craint la fin du temps choisi (الْوَقْتُ الِاخْتِيَارِيُّ, al-waqtou l-ikhtiyâriyy), il prie à la fin de ce temps, « وَيُصَلِّيهَا كَيْفَمَا أَمْكَنَهُ وَلَوْ إيمَاءً ».\n\nLe saignement n'annule pas les ablutions : « وَاعْلَمْ أَنَّ الرُّعَافَ لَيْسَ بِحَدَثٍ عِنْدَ مَالِكٍ وَجَمِيعِ أَصْحَابِهِ » (al-Muqaddimāt), contre Abū Ḥanīfa et ses compagnons.\n\nJusqu'où retarder ? Ibn Rushd (al-Muqaddimāt) donne d'abord la fin du temps choisi (une longueur d'ombre pour le ẓuhr, deux pour le ʿaṣr), puis : « وَقِيلَ بَلْ يُؤَخِّرُهُمَا مَا لَمْ يَخَفْ فَوَاتَ الْوَقْتِ جُمْلَةً », c'est-à-dire jusqu'au jaunissement du soleil. Le commentateur (ash-Shāriḥ) disait de ces deux avis : « لَيْسَ فِيهِمَا أَرْجَحِيَّةٌ عَنْ أَحَدٍ مِنْ الْأَصْحَابِ فِيمَا عَلِمْت ». Al-Ḥaṭṭāb répond : « قُلْتُ كَلَامُ ابْنِ رُشْدٍ صَرِيحٌ فِي تَرْجِيحِ الْقَوْلِ الَّذِي مَشَى عَلَيْهِ الْمُصَنِّفُ », « لِأَنَّهُ صَدَّرَ بِهِ وَجَعَلَهُ الْمَذْهَبَ وَعَطَفَ الثَّانِي بِقِيلَ » ; c'est une règle connue : « إذَا صَدَّرُوا بِقَوْلٍ وَعَطَفُوا عَلَيْهِ بِقِيلَ فَالْأَوَّلُ هُوَ الرَّاجِحُ ». Ibn Nājī : « وَالْمُعْتَبَرُ فِي الْوَقْتِ الِاخْتِيَارِيِّ ».",
    aqwal: [
      { auteur: "Ibn Rushd (al-Muqaddimāt), suivi par Khalīl", avis: "On retarde jusqu'à la fin du temps choisi.", statut: "rajih" },
      { auteur: "Avis rapporté par Ibn Rushd (« وَقِيلَ »)", avis: "On retarde tant qu'on ne craint pas de perdre tout le temps (jusqu'au jaunissement du soleil, temps de nécessité).", statut: "qawl" },
      { auteur: "Ibn Rushd (al-Muqaddimāt), Ibn ʿArafa, l'auteur d'ash-Shāmil", avis: "Celui qui a prié par gestes puis dont le sang s'arrête avant la fin du temps ne refait pas la prière.", statut: "non_precise" },
      { auteur: "Ashhab (aṭ-Ṭirāz : « وَقَالَ أَشْهَبُ عَنْ ابْنِ سَحْنُونٍ »)", avis: "Il refait la prière ; aṭ-Ṭirāz tire de l'école un autre avis : il ne la refait pas.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr, « (أَخَّرَ) الصَّلَاةَ وُجُوبًا (لِآخِرِ الِاخْتِيَارِيِّ وَصَلَّى) » ; al-Dasūqī : « وَمَا ذَكَرَهُ الْمُصَنِّفُ مِنْ التَّأْخِيرِ لِآخِرِ الِاخْتِيَارِيِّ هُوَ الرَّاجِحُ وَقِيلَ يُؤَخِّرُ لِآخِرِ الضَّرُورِيِّ كَمَا فِي ح » (ح : Muḥammad al-Ḥaṭṭāb).",
    tarjih_hattab: "Le retard jusqu'à la fin du temps choisi est le plus fort, d'après Ibn Rushd : « قُلْتُ كَلَامُ ابْنِ رُشْدٍ صَرِيحٌ فِي تَرْجِيحِ الْقَوْلِ الَّذِي مَشَى عَلَيْهِ الْمُصَنِّفُ ».",
    tanbihat: [
      "Première remarque : retarder suppose qu'on espère l'arrêt ; « وَأَمَّا إذَا عَلِمَ أَنَّهُ لَا يَنْقَطِعُ فَإِنَّهُ يُصَلِّي بِهِ عَلَى تِلْكَ الْحَالِ فِي أَوَّلِ الْوَقْتِ », « إذْ لَا فَائِدَةَ فِي التَّأْخِيرِ مَعَ عِلْمِ الدَّوَامِ » (le commentateur, d'après al-Muqaddimāt et Ibn Yūnus). Al-Ḥaṭṭāb : « هُوَ الْمَفْهُومُ مِنْ كَلَامِهِمَا وَإِنْ لَمْ يَكُنْ صَرِيحًا », et ash-Shāmil le dit expressément.",
      "Troisième remarque : al-Bisāṭī comprend qu'on retarde « بِحَيْثُ يَقَعُ آخِرُ جُزْءٍ مِنْهَا فِي آخِرِ جُزْءٍ مِنْهُ ». Al-Ḥaṭṭāb : rien dans le matn n'impose cette précision, « وَإِنَّمَا الْمُرَادُ أَنَّهُ يُؤَخِّرُ الصَّلَاةَ حَتَّى يَخَافَ خُرُوجَ الْوَقْتِ الِاخْتِيَارِيِّ فَيُصَلِّي حِينَئِذٍ ».",
      "Quatrième remarque : celui qui a prié par gestes, « ثُمَّ انْقَطَعَ عَنْهُ الدَّمُ فِي بَقِيَّةٍ مِنْ الْوَقْتِ وَقَدَرَ عَلَى الرُّكُوعِ وَالسُّجُودِ لَمْ يَجِبْ عَلَيْهِ إعَادَةٌ » (al-Muqaddimāt). Aṭ-Ṭirāz y voit une divergence ; al-Ḥaṭṭāb note qu'Ibn Rushd « وَيَجْعَلُهُ ابْنُ رُشْدٍ الْمَذْهَبَ وَلَمْ يَحْكِ خِلَافَهُ »."
    ],
    divergences: [
      "Concordance — prier dès le début si le sang doit durer. Al-Ḥaṭṭāb (première remarque) : « فِي أَوَّلِ الْوَقْتِ ». Al-Dardīr : « فَإِنْ ظَنَّ اسْتِغْرَاقَهُ الِاخْتِيَارِيَّ قَدَّمَ إذْ لَا فَائِدَةَ لِلتَّأْخِيرِ ».",
      "Concordance — pas de reprise si le sang s'arrête. Al-Ḥaṭṭāb : « لَمْ يَجِبْ عَلَيْهِ إعَادَةٌ ». Al-Dardīr : « ثُمَّ إنْ انْقَطَعَ فِي بَقِيَّةٍ مِنْ الْوَقْتِ لَمْ يَجِبْ الْإِعَادَةُ » ; al-Dasūqī : « أَيْ بَلْ وَلَا تُسْتَحَبُّ عَلَى الظَّاهِرِ كَمَا قَالَهُ شَيْخُنَا » (son maître al-ʿAdawī).",
      "Point à comparer — jusqu'où retarder. Al-Ḥaṭṭāb rejette la lecture d'al-Bisāṭī et dit qu'on prie quand on craint la fin du temps. Al-Dardīr : « بِحَيْثُ يُوقِعُهَا كُلَّهَا أَوْ رَكْعَةً مِنْهَا فِيهِ » ; al-Dasūqī : « أَيْ لِمُقَارِبِ آخِرِهِ بِحَيْثُ يُدْرِكُ فِيهِ رَكْعَةً ».",
      "Point à comparer — l'argument du tayammoum. Ibn Nājī (cité par al-Ḥaṭṭāb) refuse de dire l'avis du temps de nécessité lointain, car il n'y a pas d'accord sur le tayammoum. Al-Dasūqī, contre cet avis : « وَفِيهِ نَظَرٌ إذْ قَدْ تَقَدَّمَ فِي التَّيَمُّمِ مَا يُفِيدُ أَنَّ الضَّرُورِيَّ لَا تَأْخِيرَ فِيهِ ».",
      "Complément — l'interdiction de prier plus tôt. Al-Dardīr : « وَحَرُمَ تَقْدِيمُهَا لِعَدَمِ صِحَّتِهَا بِالنَّجَاسَةِ مَعَ احْتِمَالِ قَطْعِهَا آخِرَهُ »."
    ],
    exemple: "Juste après l'appel du ẓuhr, le nez de Karim se met à saigner, et il pense que cela va s'arrêter. Il attend ; à la fin du temps choisi du ẓuhr, le sang coule encore : il prie alors dans son état, par gestes si se pencher aggrave le saignement.",
    erreurs_frequentes: [
      "Croire que le saignement de nez annule les ablutions : chez Mālik et tous ses compagnons, il ne les annule pas.",
      "Retarder la prière alors qu'on sait que le sang durera tout le temps.",
      "Refaire la prière quand le sang s'arrête après qu'on a prié dans son état : ce n'est pas exigé."
    ],
    termes: [
      { ar: "رُعَاف", translit: "rouʿâf", def: "Saignement de nez." },
      { ar: "الْوَقْتُ الِاخْتِيَارِيُّ", translit: "al-waqtou l-ikhtiyâriyy", def: "Le temps choisi d'une prière (synonyme du temps « mukhtār »), avant le temps de nécessité." },
      { ar: "إِيمَاء", translit: "îmâ'", def: "Prier par gestes, en inclinant la tête au lieu de s'incliner et de se prosterner pleinement." }
    ],
    quiz: [
      { q: "Mise en situation : le nez d'un homme saigne avant le ʿaṣr ; il espère que cela s'arrêtera. Que fait-il ?", choix: ["Il retarde la prière jusqu'à la fin du temps choisi, puis prie dans son état", "Il prie tout de suite", "Il laisse la prière et la rattrape le lendemain", "Il refait ses ablutions et prie tout de suite"], bonne: 0, explication: "« فَإِنَّهُ يُؤَخِّرُ الصَّلَاةَ رَجَاءَ أَنْ يُقْطَعَ » ; al-Dardīr : « وُجُوبًا »." },
      { q: "Et s'il sait que le sang durera tout le temps de la prière ?", choix: ["Il attend quand même la fin du temps choisi", "Il attend le temps de nécessité", "Il ne prie pas", "Il prie dès le début du temps, dans son état"], bonne: 3, explication: "« فَإِنَّهُ يُصَلِّي بِهِ عَلَى تِلْكَ الْحَالِ فِي أَوَّلِ الْوَقْتِ »." },
      { q: "Le saignement de nez annule-t-il les ablutions selon Mālik ?", choix: ["Oui, s'il est abondant", "Oui, toujours", "Non, peu ou beaucoup", "Seulement pendant la prière"], bonne: 2, explication: "« وَاعْلَمْ أَنَّ الرُّعَافَ لَيْسَ بِحَدَثٍ عِنْدَ مَالِكٍ وَجَمِيعِ أَصْحَابِهِ »." },
      { q: "Pourquoi al-Ḥaṭṭāb juge-t-il plus fort l'avis de la fin du temps choisi ?", choix: ["Parce qu'il est attribué à Abū Ḥanīfa", "Parce qu'Ibn Rushd l'a mis en premier comme l'avis de l'école et a introduit l'autre par « on a dit »", "Parce qu'il est plus facile", "Parce que le matn ne dit rien"], bonne: 1, explication: "« لِأَنَّهُ صَدَّرَ بِهِ وَجَعَلَهُ الْمَذْهَبَ وَعَطَفَ الثَّانِي بِقِيلَ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "470–472" },
    alertes: [
      "La deuxième remarque d'al-Ḥaṭṭāb n'est pas numérotée à part dans l'édition : elle commence dans la phrase « الثَّانِي لَمَّا ذَكَرَ الشَّارِحُ الْقَوْلَيْنِ » (569/470), sans parenthèses.",
      "Aṭ-Ṭirāz est cité deux fois avec la formule « أَشْهَبُ عَنْ ابْنِ سَحْنُونٍ » (569/471) ; rapportée telle qu'elle est imprimée.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 201 (Shamela 21604, page 200)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-03a",
    kitab: "sal", bab: "01", fasl: "03", ordre: 3,
    titre: "Saignement pendant la prière, quand on le croit durable : la terminer",
    titre_ar: "أَوْ فِيهَا وَإِنْ عِيدًا أَوْ جِنَازَةً وَظَنَّ دَوَامَهُ لَهُ أَتَمَّهَا إنْ لَمْ يُلَطِّخْ فُرُشَ مَسْجِدٍ",
    objectif: "Savoir que celui dont le nez saigne pendant la prière et qui pense que cela durera jusqu'à la fin du temps choisi termine sa prière dans son état.",
    matn: "أَوْ فِيهَا وَإِنْ عِيدًا أَوْ جِنَازَةً وَظَنَّ دَوَامَهُ لَهُ أَتَمَّهَا إنْ لَمْ يُلَطِّخْ فُرُشَ مَسْجِدٍ",
    regle_pratique: "Si le nez saigne pendant la prière et qu'on pense que le sang durera jusqu'à la fin du temps choisi, on termine la prière dans son état, sans l'interrompre.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le passage ne précise pas de conséquence ; al-Dardīr donne la raison : préserver le temps avec l'impureté vaut mieux que la pureté après le temps."
    },
    explication: "C'est le second cas, le saignement pendant la prière : « فَإِنْ ظَنَّ دَوَامَهُ لِآخِرِ الْوَقْتِ الِاخْتِيَارِيِّ أَتَمَّ الصَّلَاةَ عَلَى حَالَتِهِ الَّتِي هُوَ عَلَيْهَا ». Dans le matn, le pronom de « دَوَامَهُ » renvoie au saignement, celui de « لَهُ » au temps choisi, celui de « أَتَمَّهَا » à la prière.\n\nIbn al-Ḥājib parle de « savoir » que le sang durera ; at-Tawḍīḥ : « قَالَ فِي التَّوْضِيحِ مُرَادُهُ بِالْعِلْمِ الظَّنُّ », et « وَمُوجِبُ الْعِلْمِ هُنَا الْعَادَةُ » : c'est l'habitude de la personne qui fonde ce jugement.\n\nQuel temps ? Ibn ʿAbd as-Salām : « وَالدَّوَامُ إلَى آخِرِ الْوَقْتِ الضَّرُورِيِّ وَفِي الِاخْتِيَارِيِّ نَظَرٌ ». At-Tawḍīḥ rattache ce doute à la question de savoir si les excusés qui prient dans le temps de nécessité accomplissent ou rattrapent, et Ibn Hārūn y applique les deux avis vus à la fiche 02. Al-Ḥaṭṭāb : « قُلْتُ وَجَزَمَ الْمُصَنِّفُ هُنَا بِأَنَّ الدَّوَامَ يُعْتَبَرُ إلَى آخِرِ الْمُخْتَارِ » ; si l'on retient le temps choisi avant d'entrer en prière, « فَاعْتِبَارُهُ هُنَا أَوْلَى ».\n\nLa condition « إنْ لَمْ يُلَطِّخْ فُرُشَ مَسْجِدٍ » est traitée à la fiche 03c ; le cas de la fête et de la prière funéraire, à la fiche 03b.",
    aqwal: [
      { auteur: "Khalīl, d'après al-Ḥaṭṭāb", avis: "On juge la durée du sang par rapport à la fin du temps choisi.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (rapporté par at-Tawḍīḥ et al-Ḥaṭṭāb)", avis: "On la juge par rapport à la fin du temps de nécessité ; le temps choisi est douteux.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr, « (وَ) الْحَالُ أَنَّهُ (ظَنَّ دَوَامَهُ لَهُ) أَيْ لِآخِرِ الِاخْتِيَارِيِّ » … « (أَتَمَّهَا) عَلَى حَالَتِهِ الَّتِي هُوَ بِهَا لِأَنَّ الْمُحَافَظَةَ عَلَى الْوَقْتِ مَعَ النَّجَاسَةِ أَوْلَى مِنْ الْمُحَافَظَةِ عَلَى الطَّهَارَةِ بَعْدَهُ ».",
    tarjih_hattab: "Le temps choisi, retenu par Khalīl, s'impose ici a fortiori : « فَاعْتِبَارُهُ هُنَا أَوْلَى ».",
    tanbihat: [
      "Al-Ḥaṭṭāb envisage deux raisons au choix de Khalīl : il l'a trouvé dans un texte, ou il l'a jugé meilleur, puisqu'on retient le temps choisi avant même d'entrer en prière."
    ],
    divergences: [
      "Concordance — terminer la prière. Al-Ḥaṭṭāb : « أَتَمَّ الصَّلَاةَ عَلَى حَالَتِهِ الَّتِي هُوَ عَلَيْهَا ». Al-Dardīr : « لِأَنَّ الْمُحَافَظَةَ عَلَى الْوَقْتِ مَعَ النَّجَاسَةِ أَوْلَى مِنْ الْمُحَافَظَةِ عَلَى الطَّهَارَةِ بَعْدَهُ ».",
      "Complément — certitude ou forte présomption, et forme du sang. Al-Dasūqī : « فَإِنْ ظَنَّ دَوَامَهُ لِآخِرِ الِاخْتِيَارِيِّ أَوْ اعْتَقَدَ ذَلِكَ أَتَمَّهَا عَلَى حَالَتِهِ الَّتِي هُوَ عَلَيْهَا سَوَاءً كَانَ الدَّمُ سَائِلًا أَوْ قَاطِرًا أَوْ رَاشِحًا »."
    ],
    exemple: "Pendant le maghrib, le nez de Youssef se met à saigner. Il sait par habitude que ces saignements durent longtemps, au-delà du temps choisi : il termine sa prière dans son état, puis lave le sang.",
    erreurs_frequentes: [
      "Interrompre la prière pour laver le sang alors qu'on sait qu'il durera tout le temps.",
      "Exiger une certitude absolue : une forte présomption, fondée sur l'habitude, suffit."
    ],
    termes: [],
    quiz: [
      { q: "Mise en situation : pendant le ʿishā', le nez d'une femme saigne ; elle sait par habitude que cela durera au-delà du temps choisi. Que fait-elle ?", choix: ["Elle interrompt la prière pour laver le sang", "Elle s'arrête et attend la fin du saignement", "Elle refait ses ablutions", "Elle termine la prière dans son état"], bonne: 3, explication: "« أَتَمَّ الصَّلَاةَ عَلَى حَالَتِهِ الَّتِي هُوَ عَلَيْهَا »." },
      { q: "Selon at-Tawḍīḥ, que veut dire Ibn al-Ḥājib par « savoir » que le sang durera ?", choix: ["Une certitude absolue", "Une forte présomption, fondée sur l'habitude", "L'avis d'un médecin", "Un simple doute"], bonne: 1, explication: "« مُرَادُهُ بِالْعِلْمِ الظَّنُّ » ; « وَمُوجِبُ الْعِلْمِ هُنَا الْعَادَةُ »." },
      { q: "Par rapport à quel temps Khalīl juge-t-il la durée du sang ?", choix: ["La fin du temps choisi", "La fin du temps de nécessité", "Le lendemain", "La fin de la prière de l'imam seulement"], bonne: 0, explication: "« وَجَزَمَ الْمُصَنِّفُ هُنَا بِأَنَّ الدَّوَامَ يُعْتَبَرُ إلَى آخِرِ الْمُخْتَارِ »." },
      { q: "Quelle raison al-Dardīr donne-t-il pour terminer la prière ?", choix: ["Le sang n'est pas une impureté", "Le saignement est une sunna", "Préserver le temps avec l'impureté vaut mieux que la pureté après le temps", "L'imam l'ordonne"], bonne: 2, explication: "« لِأَنَّ الْمُحَافَظَةَ عَلَى الْوَقْتِ مَعَ النَّجَاسَةِ أَوْلَى »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "472" },
    alertes: [
      "Variantes du matn (n° 877) : Mawāhib (569/471) et Ibn Ghāzī (14605/57) « فُرُشَ مَسْجِدٍ » (al-Ḥaṭṭāb commente « فُرُشَ الْمَسْجِدِ ») ; al-Dardīr (21604/201) et Minaḥ (21614/198) « فَرْشَ مَسْجِدٍ » ; al-Kharashī (91/237) « وَإِنْ عِيدٌ أَوْ جِنَازَةٌ ». Le sens ne change pas ; le matn suit Mawāhib.",
      "Segment 03 découpé en trois sous-fiches d'après le commentaire : 03a (le cas général), 03b (la fête et la prière funéraire), 03c (la condition des nattes de la mosquée).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 201–202 (Shamela 21604, pages 200–201)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-03b",
    kitab: "sal", bab: "01", fasl: "03", ordre: 3,
    titre: "… à la prière de la fête ou funéraire : continuer avec l'imam ou aller laver le sang",
    titre_ar: "أَوْ فِيهَا وَإِنْ عِيدًا أَوْ جِنَازَةً وَظَنَّ دَوَامَهُ لَهُ أَتَمَّهَا إنْ لَمْ يُلَطِّخْ فُرُشَ مَسْجِدٍ",
    objectif: "Savoir ce que fait celui dont le nez saigne pendant la prière de la fête ou la prière funéraire, selon qu'il craint ou non de la manquer.",
    matn: "أَوْ فِيهَا وَإِنْ عِيدًا أَوْ جِنَازَةً وَظَنَّ دَوَامَهُ لَهُ أَتَمَّهَا إنْ لَمْ يُلَطِّخْ فُرُشَ مَسْجِدٍ",
    regle_pratique: "À la prière de la fête ou à la prière funéraire, celui dont le nez saigne et qui pense que le sang durera jusqu'à ce que l'imam finisse continue avec l'imam dans son état ; s'il espère laver le sang et revenir à temps, il sort laver le sang, puis revient ou termine là où il est.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le passage ne précise pas de conséquence ; il expose deux avis (Ashhab et Ibn al-Mawwāz)."
    },
    explication: "Pour la prière de la fête (صَلَاةُ الْعِيدِ, ṣalâtou l-ʿîd) et la prière funéraire (جِنَازَة, janâza), la fin de l'imam tient lieu de fin du temps : « فَإِنْ ظَنَّ دَوَامَ الرُّعَافِ إلَى فَرَاغِ الْإِمَامِ مِنْهُمَا فَإِنَّهُ يَتَمَادَى مَعَ الْإِمَامِ », « لِأَنَّ بِفَرَاغِ الْإِمَامِ يَتَنَزَّلُ مَنْزِلَةَ خُرُوجِ الْوَقْتِ الْمُخْتَارِ فِي الْفَرِيضَةِ وَهَذَا قَوْلُ أَشْهَبَ ».\n\nAn-Nawādir, d'après le livre d'Ibn al-Mawwāz : « وَمَنْ رَعَفَ فِي صَلَاةِ الْجِنَازَةِ فَلْيَمْضِ فَيَغْسِلْ الدَّمَ ثُمَّ يَرْجِعْ إلَى مَوْضِعٍ صَلَّى عَلَيْهَا فِيهِ », pour finir les takbīr ; de même pour la fête, et « وَلَوْ أَتَمَّ بَاقِي صَلَاةِ الْعِيدَيْنِ فِي بَيْتِهِ أَجْزَأَهُ ». Ashhab : s'il craint de manquer la prière en sortant laver le sang, « وَكَانَ لَمْ يُكَبِّرْ عَلَى الْجِنَازَةِ شَيْئًا وَلَا عَقَدَ رَكْعَةً مِنْ صَلَاةِ الْعِيدِ », il continue sans partir.\n\nS'il espère laver le sang et rattraper : il sort, lave le sang, revient s'il pense rejoindre l'imam ou la dépouille ; al-Muqaddimāt : « فَإِنْ عَلِمَ أَنَّهُ لَا يُدْرِكُ شَيْئًا مَعَ الْإِمَامِ أَتَمَّ حَيْثُ غَسَلَ الدَّمَ », « إلَّا أَنْ يَعْلَمَ أَنَّهُ يُدْرِكُ الْجِنَازَةَ قَبْلَ أَنْ تُرْفَعَ ». C'est la règle de celui qui suit ; l'imam, lui : « وَأَمَّا الْإِمَامِ فَإِنَّهُ يَسْتَخْلِفُ مَنْ يُتِمُّ بِهِمْ », puis il est comme celui qui suit.\n\nAshhab contredit-il Ibn al-Mawwāz ? « ظَاهِرُ كَلَامِهِ فِي النَّوَادِرِ أَنَّ قَوْلَ أَشْهَبَ مُخَالِفٌ لِقَوْلِ ابْنِ الْمَوَّازِ », de même chez Ibn Yūnus et dans aṭ-Ṭirāz ; mais « وَحَكَى فِي الْمُقَدِّمَاتِ قَوْلَ أَشْهَبَ عَلَى أَنَّهُ تَقْيِيدٌ » (al-Aqfahsī), Ibn Rushd faisant de tout cela le sens du livre d'Ibn al-Mawwāz. Le commentateur : « إنَّمَا أَمَرَهُ أَشْهَبُ بِالتَّمَادِي لِأَنَّهُ لَمْ يَفْعَلْ شَيْئًا يَبْنِي عَلَيْهِ ». Al-Ḥaṭṭāb lit aṭ-Ṭirāz autrement : « فَكَلَامُهُ يَقْتَضِي أَنَّهُ يُتِمُّهُمَا إذَا فَعَلَ شَيْئًا مِنْ بَابِ أَوْلَى ».",
    aqwal: [
      { auteur: "Ashhab (an-Nawādir ; al-Muqaddimāt)", avis: "S'il craint de manquer la prière en sortant laver le sang, et n'a encore fait ni takbīr funéraire ni rakʿa de la fête, il continue avec l'imam sans partir.", statut: "non_precise" },
      { auteur: "Ibn al-Mawwāz (an-Nawādir ; Ibn Yūnus ; aṭ-Ṭirāz)", avis: "Il sort laver le sang, revient à l'endroit où il priait et termine ; pour la fête, la terminer chez soi vaut.", statut: "non_precise" },
      { auteur: "L'auteur d'al-Jamʿ (rapporté par al-Ḥaṭṭāb)", avis: "Avant d'entrer dans une prière obligatoire pour la communauté ou sunna : Ashhab, il la fait ; Ibn al-Mawwāz, il part, qu'il craigne de la manquer ou non.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr, « (وَإِنْ) كَانَتْ (عِيدًا أَوْ جِنَازَةً) » … « وَهُوَ فِي الْعِيدِ وَالْجِنَازَةِ فَرَاغُ الْإِمَامِ مِنْهُمَا بِأَنْ لَا يُدْرِكَ رَكْعَةً مِنْ الْعِيدِ وَلَا تَكْبِيرَةً مِنْ الْجِنَازَةِ » ; al-Dasūqī : « فَإِنَّهُ لَا يَخْرُجُ لِغَسْلِ الدَّمِ وَيَتَمَادَى مَعَ الْإِمَامِ عَلَى حَالَتِهِ » (avis d'Ashhab, suivi par le matn).",
    tarjih_hattab: "Sur la portée de l'avis d'Ashhab : d'après aṭ-Ṭirāz, il continue a fortiori s'il a déjà fait une partie de la prière (« فَكَلَامُهُ يَقْتَضِي أَنَّهُ يُتِمُّهُمَا إذَا فَعَلَ شَيْئًا مِنْ بَابِ أَوْلَى »).",
    tanbihat: [
      "Remarque (d'après l'auteur d'al-Jamʿ) : « فَلَوْ تَلَطَّخَ مِنْ ثِيَابِهِ أَوْ جَسَدِهِ مَا لَا يُغْتَفَرُ فَالظَّاهِرُ الْقَطْعُ لِوُجُودِ الْمُنَافِي ». Al-Ḥaṭṭāb : « قُلْتُ الَّذِي يَظْهَرُ أَنَّهُ إذَا خَافَ الْفَوَاتَ يُصَلِّي », comme Ashhab pour l'impureté vue sur le vêtement.",
      "Farʿ : la prière surérogatoire. L'auteur d'al-Jamʿ : « وَلَوْ كَانَ الرُّعَافُ فِي نَافِلَةٍ فَالظَّاهِرُ الْقَطْعُ ». Al-Ḥaṭṭāb : « قُلْتُ الظَّاهِرُ أَنَّهُ إذَا رَعَفَ فِي النَّافِلَةِ وَخَافَ التَّمَادِي إلَى وَقْتٍ يَشُقُّ عَلَيْهِ أَنَّهُ يُكْمِلُهَا عَلَى هَيْئَتِهِ » ; « فَلَوْ رَجَا انْقِطَاعَهُ خَرَجَ لِغَسْلِ الدَّمِ وَأَتَمَّهُ فِي مَوْضِعِهِ ».",
      "Selon l'auteur d'al-Jamʿ, la divergence vient de deux choses qui s'opposent : « تَقَابُلُ أَمْرَيْنِ الصَّلَاةِ بِالدَّمِ » ou perdre la prière.",
      "Deuxième remarque : si l'avis d'Ashhab est une divergence, « فَانْظُرْ لِمَ اقْتَصَرَ الْمُصَنِّفُ عَلَى قَوْلِ أَشْهَبَ مَعَ تَصْدِيرِهِمْ بِقَوْلِ ابْنِ الْمَوَّازِ »."
    ],
    divergences: [
      "Concordance — la fin de l'imam tient lieu de fin du temps. Al-Ḥaṭṭāb : « يَتَنَزَّلُ مَنْزِلَةَ خُرُوجِ الْوَقْتِ الْمُخْتَارِ فِي الْفَرِيضَةِ ». Al-Dardīr : « وَهُوَ فِي الْعِيدِ وَالْجِنَازَةِ فَرَاغُ الْإِمَامِ مِنْهُمَا ».",
      "Concordance — le saignement avant d'entrer dans ces prières. Al-Ḥaṭṭāb rapporte l'auteur d'al-Jamʿ : « قَالَ أَشْهَبُ يُصَلِّيهَا وَقَالَ ابْنُ الْمَوَّازِ يَنْصَرِفُ خَافَ الْفَوَاتَ أَمْ لَا ». Al-Dasūqī : « خِلَافٌ فِي ح وَغَيْرِهِ الْأَوَّلُ لِأَشْهَبَ وَالثَّانِي لِابْنِ الْمَوَّازِ » (ح : Muḥammad al-Ḥaṭṭāb).",
      "Point à comparer — jusqu'où va l'avis d'Ashhab. Al-Ḥaṭṭāb (an-Nawādir) : « وَكَانَ لَمْ يُكَبِّرْ عَلَى الْجِنَازَةِ شَيْئًا وَلَا عَقَدَ رَكْعَةً مِنْ صَلَاةِ الْعِيدِ ». Al-Dasūqī : « قَبْلَ أَنْ يَرْكَعَ رَكْعَةً مِنْ الْعِيدِ وَقَبْلَ أَنْ يُكَبِّرَ تَكْبِيرَةً ثَانِيَةً مِنْ الْجِنَازَةِ », et pour Ibn al-Mawwāz : « وَقَالَ ابْنُ الْمَوَّازِ يَخْرُجُ مُطْلَقًا لِغَسْلِهِ ».",
      "Complément — celui qui prie seul. Al-Dardīr : « وَقِيلَ فِي الْعِيدِ الزَّوَالُ ». Al-Dasūqī : ce n'est pas un avis contraire, mais « أَنَّ الْوَقْتَ الْمُعْتَبَرَ فِي صَلَاةِ الْعِيدِ فَذًّا هُوَ الزَّوَالُ وَفِي صَلَاةِ الْجِنَازَةِ فَذًّا هُوَ رَفْعُهَا », « وَالْوَقْتُ الْمُعْتَبَرُ فِيمَنْ صَلَّاهُمَا جَمَاعَةً هُوَ فَرَاغُ الْإِمَامِ مِنْهُمَا وَأَصْلُهُ لعج » (sigle non défini dans la liste d'al-Dasūqī) ; بن (Muḥammad al-Bunānī) conteste le cas de la prière funéraire seul."
    ],
    exemple: "À la prière funéraire, après le premier takbīr, le nez de Bilal saigne fort. Il pense que cela ne s'arrêtera pas avant que l'imam finisse, et qu'en sortant il manquerait toute la prière : selon l'avis d'Ashhab, suivi par le matn, il continue avec l'imam dans son état.",
    erreurs_frequentes: [
      "Croire que la prière de la fête ou funéraire ne connaît pas de « temps » : la fin de l'imam en tient lieu.",
      "Oublier que l'imam qui saigne désigne quelqu'un pour finir la prière à sa place.",
      "Croire qu'il n'y a qu'un avis : Ibn al-Mawwāz fait sortir laver le sang et revenir."
    ],
    termes: [
      { ar: "صَلَاةُ الْعِيدِ", translit: "ṣalâtou l-ʿîd", def: "Prière de la fête (fin du Ramadan, Sacrifice)." },
      { ar: "جِنَازَة", translit: "janâza", def: "Dépouille du défunt ; par extension, la prière funéraire." }
    ],
    quiz: [
      { q: "Mise en situation : à la prière de la fête, avant d'avoir achevé une rakʿa, le nez d'un fidèle saigne ; il pense que le sang durera jusqu'à la fin de la prière de l'imam. Selon l'avis suivi par le matn, que fait-il ?", choix: ["Il sort laver le sang et rentre chez lui", "Il continue avec l'imam dans son état", "Il refait ses ablutions", "Il attend le ẓuhr"], bonne: 1, explication: "« فَإِنَّهُ يَتَمَادَى مَعَ الْإِمَامِ » (Ashhab) ; al-Dasūqī : « وَيَتَمَادَى مَعَ الْإِمَامِ عَلَى حَالَتِهِ »." },
      { q: "Selon le livre d'Ibn al-Mawwāz, celui qui saigne à la prière funéraire…", choix: ["sort laver le sang, puis revient finir les takbīr à l'endroit où il priait", "continue sans rien faire", "quitte la prière définitivement", "fait une prosternation d'oubli"], bonne: 0, explication: "« فَلْيَمْضِ فَيَغْسِلْ الدَّمَ ثُمَّ يَرْجِعْ إلَى مَوْضِعٍ صَلَّى عَلَيْهَا فِيهِ »." },
      { q: "Que fait l'imam dont le nez saigne pendant la prière de la fête ?", choix: ["Il continue seul", "Il annule la prière pour tous", "Il désigne quelqu'un pour finir la prière, puis il est comme celui qui suit", "Il attend que le sang s'arrête"], bonne: 2, explication: "« وَأَمَّا الْإِمَامِ فَإِنَّهُ يَسْتَخْلِفُ مَنْ يُتِمُّ بِهِمْ »." },
      { q: "Pour al-Ḥaṭṭāb, celui dont le nez saigne dans une prière surérogatoire et qui craint que cela dure longtemps…", choix: ["l'interrompt toujours", "la refait le lendemain", "la quitte et ne la rattrape pas", "la termine dans son état"], bonne: 3, explication: "« أَنَّهُ يُكْمِلُهَا عَلَى هَيْئَتِهِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "472–474" },
    alertes: [
      "Al-Ḥaṭṭāb ne tranche pas entre la lecture d'an-Nawādir (deux avis opposés) et celle d'al-Muqaddimāt (l'avis d'Ashhab restreint celui d'Ibn al-Mawwāz) ; il demande pourquoi Khalīl n'a gardé qu'Ashhab.",
      "Sur 569/473, « فَوَاتِ الصَّلَاةِ » est collé au mot suivant (« الصَّلَاةِوَإِنْ ») : la citation s'arrête avant.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 201–202 (Shamela 21604, pages 200–201)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-03c",
    kitab: "sal", bab: "01", fasl: "03", ordre: 3,
    titre: "… sauf s'il risque de salir les nattes de la mosquée : interrompre et sortir",
    titre_ar: "أَوْ فِيهَا وَإِنْ عِيدًا أَوْ جِنَازَةً وَظَنَّ دَوَامَهُ لَهُ أَتَمَّهَا إنْ لَمْ يُلَطِّخْ فُرُشَ مَسْجِدٍ",
    objectif: "Savoir que la poursuite de la prière avec le sang suppose qu'on ne salisse pas les nattes ou tapis d'une mosquée, et ce qu'on fait sinon.",
    matn: "أَوْ فِيهَا وَإِنْ عِيدًا أَوْ جِنَازَةً وَظَنَّ دَوَامَهُ لَهُ أَتَمَّهَا إنْ لَمْ يُلَطِّخْ فُرُشَ مَسْجِدٍ",
    regle_pratique: "Celui qui termine sa prière avec le sang ne le fait que chez lui ou dans une mosquée au sol de gravier ou de terre (ou s'il a de quoi couvrir la natte) ; s'il prie sur les nattes ou tapis d'une mosquée et craint de les salir, il interrompt la prière, sort de la mosquée et prie dehors.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Le passage ne précise pas de conséquence pour celui qui continue en salissant les nattes ; il ordonne d'interrompre et de sortir."
    },
    explication: "La poursuite de la prière vue aux fiches 03a et 03b a une condition : « إنْ لَمْ يُلَطِّخْ فُرُشَ مَسْجِدٍ ». Les فُرُش (fourouch) sont les nattes et tapis qui couvrent le sol ; le تَلَطُّخ (talattoukh) est le fait d'être sali.\n\nAl-Ḥaṭṭāb : la poursuite a lieu « مَحِلُّهُ إذَا صَلَّى فِي بَيْتِهِ أَوْ فِي الْمَسْجِدِ وَكَانَ الْمَسْجِدُ مُحَصَّبًا أَوْ تُرَابًا لَا حُصْرَ عَلَيْهِ », « أَوْ مَعَهُ مَا يَفْرِشُهُ عَلَى حَصِيرِ الْمَسْجِدِ ». Mais si la mosquée est couverte de nattes ou de tapis, « وَخَشِيَ تَلَطُّخَهُ لِذَلِكَ الْفُرُشِ بِالدَّمِ فَإِنَّهُ يَقْطَعُ الصَّلَاةَ وَيَخْرُجُ مِنْ الْمَسْجِدِ ثُمَّ يُصَلِّي ».\n\nIbn Ghāzī : « وَهَذَا الشَّرْطُ لَا بُدَّ مِنْهُ », et il ne le connaît, pour ce cas précis, que chez ash-Shārmasāḥī, qui le justifie par le Bédouin qu'on laissa finir d'uriner dans la mosquée : « فَيَغْسِلُ الدَّمَ بَعْدَ فَرَاغِهِ كَمَا تَرَكَ الْأَعْرَابِيَّ يُتِمُّ بَوْلَهُ فِي الْمَسْجِدِ ».\n\nLe commentateur, dans son commentaire moyen, lisait autrement : celui qui craint pour les nattes prie par gestes, « فَإِنَّهُ يُومِئُ لِلرُّكُوعِ وَالسُّجُودِ قَالَهُ فِي الْمُقَدِّمَاتِ ». Al-Ḥaṭṭāb : « وَكَلَامُ الشَّارِحِ فِي الْوَسَطِ غَيْرُ ظَاهِرٍ » ; le juste est dans son petit commentaire : « أَيْ وَأَمَّا إنْ لَطَّخَهُ فَإِنَّهُ يَخْرُجُ وَلَا يُتِمُّهَا فِيهِ ».",
    aqwal: [
      { auteur: "Ash-Shārmasāḥī (rapporté par Ibn Ghāzī)", avis: "On termine la prière chez soi ou dans une mosquée de gravier ou de terre sans natte ; dans une mosquée couverte de nattes, si l'on craint de la salir, on interrompt.", statut: "non_precise" },
      { auteur: "Le commentateur (commentaire moyen), d'après al-Muqaddimāt", avis: "Celui qui craint de salir les nattes prie par gestes.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr, « فَإِنْ خَشِيَهُ وَلَوْ بِقَطْرَةٍ قَطَعَ وَخَرَجَ مِنْهُ صِيَانَةً لَهُ وَابْتَدَأَهَا خَارِجَهُ وَفُهِمَ مِنْهُ أَنَّهُ يُتِمُّهَا فِي الْمُتَرَّبِ وَالْمُحَصَّبِ ».",
    tarjih_hattab: "Contre la lecture du commentaire moyen (prier par gestes) : « وَكَلَامُ الشَّارِحِ فِي الْوَسَطِ غَيْرُ ظَاهِرٍ » ; il approuve le petit et le grand commentaire (on sort).",
    tanbihat: [
      "Avoir avec soi de quoi couvrir la natte de la mosquée permet de continuer : on ne salit pas les nattes."
    ],
    divergences: [
      "Concordance — interrompre et sortir. Al-Ḥaṭṭāb : « فَإِنَّهُ يَقْطَعُ الصَّلَاةَ وَيَخْرُجُ مِنْ الْمَسْجِدِ ثُمَّ يُصَلِّي ». Al-Dardīr : « فَإِنْ خَشِيَهُ وَلَوْ بِقَطْرَةٍ قَطَعَ وَخَرَجَ مِنْهُ صِيَانَةً لَهُ وَابْتَدَأَهَا خَارِجَهُ ».",
      "Complément — même si le temps est court. Al-Dasūqī : « أَيْ وَلَوْ ضَاقَ الْوَقْتُ بِقَطْعِهِ وَخُرُوجِهِ مِنْ الْمَسْجِدِ ».",
      "Complément — le sol de terre ou de gravier. Al-Dasūqī : « أَيْ وَلَوْ نَزَلَ فِي التُّرَابِ وَالْحَصْبَاءِ أَكْثَرُ مِنْ دِرْهَمٍ لِأَنَّ التُّرَابَ وَالْحَصْبَاءَ يَشْرَبَانِ الدَّمَ ».",
      "Divergence — le dallage. Al-Dardīr l'assimile aux nattes : « أَوْ بَلَاطَهُ إنْ لَمْ يَخْشَ ذَلِكَ ». Al-Dasūqī (d'après al-Misnāwī et بن, Muḥammad al-Bunānī) : « إنَّ الْبَلَاطَ لَيْسَ كَالْفُرُشِ لِسُهُولَةِ غَسْلِهِ بَلْ هُوَ كَالْحَصْبَاءِ ». Al-Ḥaṭṭāb ne parle pas du dallage."
    ],
    exemple: "Dans une mosquée couverte de tapis, le nez d'Amine saigne pendant le ẓuhr ; il sait que le sang durera, et il craint d'en faire tomber sur le tapis. Il interrompt sa prière, sort de la mosquée et prie dehors dans son état.",
    erreurs_frequentes: [
      "Continuer à prier sur les tapis de la mosquée en les salissant de sang.",
      "Croire qu'on doit interrompre aussi dans une mosquée au sol de terre ou de gravier.",
      "Croire, comme le commentaire moyen, qu'il suffit de prier par gestes pour protéger les nattes."
    ],
    termes: [
      { ar: "فُرُش", translit: "fourouch", def: "Nattes et tapis qui couvrent le sol d'une mosquée (pluriel de فِرَاش)." },
      { ar: "تَلَطُّخ", translit: "talattoukh", def: "Le fait d'être sali, maculé (par le sang, une impureté)." },
      { ar: "مُحَصَّب", translit: "mouḥaṣṣab", def: "Sol couvert de gravier." },
      { ar: "حَصِير", translit: "ḥaṣîr", def: "Natte tressée qui couvre le sol." }
    ],
    quiz: [
      { q: "Mise en situation : dans une mosquée au sol de gravier, le nez d'un homme saigne pendant la prière ; il sait que le sang durera. Que fait-il ?", choix: ["Il termine sa prière sur place", "Il interrompt et sort", "Il prie par gestes", "Il attend la fin du saignement"], bonne: 0, explication: "« وَكَانَ الْمَسْجِدُ مُحَصَّبًا أَوْ تُرَابًا لَا حُصْرَ عَلَيْهِ » ; al-Dardīr : « أَنَّهُ يُتِمُّهَا فِي الْمُتَرَّبِ وَالْمُحَصَّبِ »." },
      { q: "Et s'il prie sur les tapis de la mosquée et craint de les salir ?", choix: ["Il continue", "Il prie par gestes sans sortir", "Il interrompt la prière, sort de la mosquée et prie dehors", "Il demande à l'imam"], bonne: 2, explication: "« فَإِنَّهُ يَقْطَعُ الصَّلَاةَ وَيَخْرُجُ مِنْ الْمَسْجِدِ ثُمَّ يُصَلِّي »." },
      { q: "Que pense al-Ḥaṭṭāb de la lecture du commentaire moyen (prier par gestes pour protéger les nattes) ?", choix: ["Il l'approuve", "Il la juge non fondée", "Il l'attribue à Mālik", "Il ne la mentionne pas"], bonne: 1, explication: "« وَكَلَامُ الشَّارِحِ فِي الْوَسَطِ غَيْرُ ظَاهِرٍ »." },
      { q: "Selon al-Dasūqī, faut-il sortir même si le temps de la prière est presque fini ?", choix: ["Non, on continue", "Non, on prie par gestes", "Seulement pour la prière de la fête", "Oui, même si le temps est court"], bonne: 3, explication: "« أَيْ وَلَوْ ضَاقَ الْوَقْتُ بِقَطْعِهِ وَخُرُوجِهِ مِنْ الْمَسْجِدِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "474" },
    alertes: [
      "Variantes du matn : voir la fiche 03a (n° 877).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 202 (Shamela 21604, page 201)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-04",
    kitab: "sal", bab: "01", fasl: "03", ordre: 4,
    titre: "Prier par gestes pour éviter le mal ou de salir ses vêtements",
    titre_ar: "وَأَوْمَأَ لِخَوْفِ تَأَذِّيهِ أَوْ تَلَطُّخِ ثَوْبِهِ لَا جَسَدِهِ",
    objectif: "Savoir quand celui qui saigne du nez et termine sa prière peut remplacer l'inclinaison et la prosternation par des gestes, et comment.",
    matn: "وَأَوْمَأَ لِخَوْفِ تَأَذِّيهِ أَوْ تَلَطُّخِ ثَوْبِهِ لَا جَسَدِهِ",
    regle_pratique: "Celui qui termine sa prière avec le sang s'incline et se prosterne s'il le peut ; il prie par gestes (l'inclinaison debout, la prosternation assis) s'il craint un mal pour son corps, ou de salir un vêtement que le lavage abîmerait ; mais pas pour éviter de salir son corps.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Al-Dardīr : les gestes sont obligatoires s'il pense subir un mal sérieux, recommandés s'il en doute ; ils ne sont pas permis pour protéger le corps."
    },
    explication: "Le matn suppose qu'on termine la prière avec le sang (fiches 03a et 03b) : « فَإِنَّهُ إنْ قَدَرَ عَلَى الرُّكُوعِ وَالسُّجُودِ رَكَعَ وَسَجَدَ ». Sinon, trois cas.\n\n1) La crainte d'un mal pour le corps (تَأَذٍّ, ta'adhdhin) — inflammation de l'œil, sang qui descend vers l'œil, saignement qui augmente quand on se penche : « فَإِنَّهُ يُومِئُ اتِّفَاقًا ».\n\n2) La crainte de salir son vêtement : deux voies. La première : « لِابْنِ رُشْدٍ جَوَازُ الْإِيمَاءِ إجْمَاعًا ». La seconde rapporte deux avis : « الْجَوَازُ لِابْنِ حَبِيبٍ وَعَدَمُهُ لِابْنِ مَسْلَمَةَ ». Khalīl a gardé la permission, renforcée par le consensus que rapporte Ibn Rushd.\n\n3) La crainte de salir son corps : « فَلَا يَجُوزُ لَهُ الْإِيمَاءُ اتِّفَاقًا إذْ الْجَسَدُ لَا يُفْسِدُهُ الْغُسْلُ ».\n\nCette répartition est celle de Khalīl dans at-Tawḍīḥ (Ibn Ghāzī) ; al-Ḥaṭṭāb : « وَأَصَّلَهُ لِابْنِ هَارُونَ ». Ibn Hārūn justifie l'avis d'Ibn Ḥabīb par la protection des biens (comme le tayammoum quand l'eau est trop chère) et ajoute : « وَيَنْبَغِي أَنْ يَفْصِلَ فِيهَا بَيْنَ مَا يُفْسِدُهُ الْغُسْلُ وَمَا لَا يُفْسِدُهُ فَيُومِئُ فِي الْأَوَّلِ دُونَ الثَّانِي ». Al-Ḥaṭṭāb retient cette distinction : « هُوَ الظَّاهِرُ فَيَنْبَغِي أَنْ يُحْمَلَ عَلَيْهِ كَلَامُ ابْنِ رُشْدٍ وَقَوْلُ ابْنِ حَبِيبٍ وَكَلَامُ الْمُصَنِّفِ ».\n\nʿAbd al-Ḥaqq et aṭ-Ṭirāz expliquaient l'avis d'Ibn Ḥabīb par la crainte de l'impureté et jugeaient : « قَوْلُ ابْنِ مَسْلَمَةَ أَصَحُّ ». Al-Ḥaṭṭāb : « وَهَذَا التَّعْلِيلُ غَيْرُ صَحِيحٍ », puisqu'on ne prie pas par gestes pour protéger le corps ; la raison est l'abîme du vêtement par le lavage.",
    aqwal: [
      { auteur: "Ibn Rushd", avis: "Les gestes sont permis pour ne pas salir le vêtement, par consensus.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb", avis: "Les gestes sont permis pour ne pas salir le vêtement.", statut: "qawl" },
      { auteur: "Ibn Maslama", avis: "Les gestes ne sont pas permis pour ne pas salir le vêtement ; ʿAbd al-Ḥaqq et aṭ-Ṭirāz le jugent le plus juste (« أَصَحُّ »).", statut: "qawl" },
      { auteur: "Ibn Hārūn", avis: "On distingue : gestes pour un vêtement que le lavage abîme, non pour un autre.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : al-Dardīr, « (وَأَوْمَأَ) الرَّاعِفُ لِرُكُوعٍ مِنْ قِيَامٍ أَوْ لِسُجُودٍ مِنْ جُلُوسٍ (لِخَوْفِ تَأَذِّيهِ) » … « وُجُوبًا إنْ ظَنَّ شِدَّةَ أَذًى وَنَدْبًا إنْ شَكَّ » ; pour le vêtement : « وَلَوْ بِدُونِ دِرْهَمٍ حَيْثُ يُفْسِدُهُ الْغُسْلُ » ; pour le corps : « بَلْ يُصَلِّي بِالرُّكُوعِ وَالسُّجُودِ لِعَدَمِ ضَرَرِهِ بِغُسْلِهِ وَلَوْ تَلَطَّخَ بِأَكْثَرَ مِنْ دِرْهَمٍ ».",
    tarjih_hattab: "La distinction d'Ibn Hārūn (vêtement abîmé ou non par le lavage) : « هُوَ الظَّاهِرُ ».",
    tanbihat: [
      "Première remarque : d'après Tahdhīb aṭ-Ṭālib, al-Qābisī disait : « أَنَّهُ إنَّمَا يُومِئُ إذَا كَانَ إذَا صَلَّى قَائِمًا لَمْ يَقْطُرْ مِنْهُ الدَّمُ وَلَمْ يَسِلْ » ; si le sang coule dans toutes les positions, « فَلْيُصَلِّ رَاكِعًا أَوْ سَاجِدًا مِنْ غَيْرِ إيمَاءٍ وَإِنْ سَالَ عَنْهُ الدَّمُ ». Al-Ḥaṭṭāb précise : dans ce cas, il prie par gestes s'il craint un mal ; on ne doit pas l'obliger à s'incliner jusqu'à se nuire.",
      "Deuxième remarque (aṭ-Ṭirāz) : gestes pour la prosternation seule, ou aussi pour l'inclinaison ? Ibn Ḥabīb : « يُصَلِّي إيمَاءً وَلَيْسَ عَلَيْهِ أَنْ يَرْكَعَ وَيَسْجُدَ » ; al-Qāḍī (al-Maʿūna) : « يُومِئُ لِلسُّجُودِ وَيَأْتِي بِالْقِيَامِ وَالرُّكُوعِ وَهُوَ أَظْهَرُ إنْ لَمْ يَخَفْ زِيَادَةَ الْعِلَّةِ » (jugement d'aṭ-Ṭirāz). Al-Ḥaṭṭāb : « قُلْتُ وَهَذَا لَا يَنْبَغِي أَنْ يُعَدَّ خِلَافًا وَإِنَّمَا يُنْظَرُ إلَى حُصُولِ الضَّرَرِ ».",
      "Troisième remarque : la manière, d'après al-Qābisī, rapportée sans divergence par at-Tawḍīḥ : « أَنَّهُ يُومِئُ لِلرُّكُوعِ مِنْ قِيَامٍ وَلِلسُّجُودِ مِنْ جُلُوسٍ ».",
      "Quatrième remarque : celui qui pensait que le sang durerait, a prié, puis le sang s'arrête avant la fin du temps ne refait pas la prière (Ibn Rushd, Ibn ʿArafa, ash-Shāmil) ; aṭ-Ṭirāz dit le contraire (fiche 02)."
    ],
    divergences: [
      "Concordance — la manière des gestes. Al-Ḥaṭṭāb : « أَنَّهُ يُومِئُ لِلرُّكُوعِ مِنْ قِيَامٍ وَلِلسُّجُودِ مِنْ جُلُوسٍ ». Al-Dardīr : « لِرُكُوعٍ مِنْ قِيَامٍ أَوْ لِسُجُودٍ مِنْ جُلُوسٍ ».",
      "Concordance — le vêtement que le lavage abîme. Al-Ḥaṭṭāb (d'après Ibn Hārūn) : « فَيُومِئُ فِي الْأَوَّلِ دُونَ الثَّانِي ». Al-Dardīr : « حَيْثُ يُفْسِدُهُ الْغُسْلُ » ; al-Dasūqī : « إنَّمَا وَجَبَ الْإِيمَاءُ فِي هَذِهِ الْحَالَةِ صِيَانَةً لِلْمَالِ لَا لِكَوْنِ الطَّهَارَةِ شَرْطًا فِي حَقِّهِ ».",
      "Concordance — pas de reprise. Al-Ḥaṭṭāb (quatrième remarque, d'après Ibn Rushd) ; al-Dasūqī : « وَلَا إعَادَةَ عَلَى مَنْ أَوْمَأَ ثُمَّ ارْتَفَعَ الدَّمُ عَنْهُ بَعْدَ الصَّلَاةِ » … « كَمَا نَقَلَهُ أَبُو الْحَسَنِ عَنْ ابْنِ رُشْدٍ ».",
      "Complément — le degré de la crainte. Al-Dardīr : « وُجُوبًا إنْ ظَنَّ شِدَّةَ أَذًى وَنَدْبًا إنْ شَكَّ » ; al-Dasūqī : « وَالْمُرَادُ بِالْخَوْفِ الظَّنُّ وَالشَّكُّ لَا الْوَهْمُ ».",
      "Complément — le vêtement que le lavage n'abîme pas. Al-Dasūqī : « فَإِنْ كَانَ لَا يُفْسِدُهُ الْغَسْلُ وَجَبَ أَنْ يَتَمَادَى بِالرُّكُوعِ وَالسُّجُودِ », « خِلَافًا لعبق » (ʿAbd al-Bāqī az-Zurqānī) ; al-Bunānī (témoin, sans voyelles) : « هذا القيد غير صحيح فإنه حيث كان الثوب لا يفسده الغسل يجب أن يتمادى بالركوع والسجود »."
    ],
    exemple: "Saïd termine son ẓuhr alors que son nez saigne. Quand il se penche, le sang coule davantage et risque de tacher sa veste de laine, que le lavage abîmerait : il fait l'inclinaison par un geste debout et la prosternation par un geste assis. Le sang qui pourrait tomber sur ses mains ne l'autorise pas, à lui seul, à prier par gestes.",
    erreurs_frequentes: [
      "Prier par gestes pour ne pas se salir les mains ou le visage : le corps se lave sans dommage.",
      "Prier par gestes pour protéger un vêtement que l'eau n'abîme pas.",
      "Faire le geste de la prosternation debout : on le fait assis."
    ],
    termes: [
      { ar: "تَأَذٍّ", translit: "ta'adhdhin", def: "Le fait de subir un mal, une douleur ou un dommage au corps." },
      { ar: "إِيمَاء", translit: "îmâ'", def: "Prier par gestes, en inclinant la tête au lieu de s'incliner et de se prosterner pleinement." }
    ],
    quiz: [
      { q: "Mise en situation : un homme dont le nez saigne termine sa prière ; s'il se prosterne, le sang tachera sa main. Peut-il prier par gestes pour cette raison ?", choix: ["Oui, toujours", "Oui, si c'est la prière de la fête", "Non : on ne prie pas par gestes pour protéger son corps", "Oui, s'il est à la mosquée"], bonne: 2, explication: "« فَلَا يَجُوزُ لَهُ الْإِيمَاءُ اتِّفَاقًا إذْ الْجَسَدُ لَا يُفْسِدُهُ الْغُسْلُ »." },
      { q: "Comment fait-il les gestes ?", choix: ["Les deux assis", "L'inclinaison debout, la prosternation assis", "Les deux debout", "Couché sur le côté"], bonne: 1, explication: "« أَنَّهُ يُومِئُ لِلرُّكُوعِ مِنْ قِيَامٍ وَلِلسُّجُودِ مِنْ جُلُوسٍ »." },
      { q: "Quelle distinction al-Ḥaṭṭāb retient-il pour le vêtement ?", choix: ["Vêtement neuf ou ancien", "Vêtement de prière ou ordinaire", "Aucune : jamais de gestes pour un vêtement", "Vêtement que le lavage abîme ou non"], bonne: 3, explication: "« بَيْنَ مَا يُفْسِدُهُ الْغُسْلُ وَمَا لَا يُفْسِدُهُ » ; « هُوَ الظَّاهِرُ »." },
      { q: "Selon al-Dardīr, les gestes sont obligatoires quand…", choix: ["il pense subir un mal sérieux", "il en doute seulement", "il l'imagine à peine", "le sang est léger"], bonne: 0, explication: "« وُجُوبًا إنْ ظَنَّ شِدَّةَ أَذًى وَنَدْبًا إنْ شَكَّ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "474–475" },
    alertes: [
      "Précisé (campagne de correction) : n° 878. La quatrième remarque est imprimée « لَوْ ظَنَّ الدَّوَامَ وَصَلَّى آثِمًا ثُمَّ زَالَ قَبْلَ خُرُوجِ الْوَقْتِ لَمْ يُعِدْ » (569/474) ; « آثِمًا » (« en pécheur ») ne s'accorde pas avec le contexte ; Minaḥ (21614/198) rapporte la même règle d'Ibn Rushd avec « بَعْدَ صَلَاتِهِ بِهِ مُومِئًا ». Al-Muqaddimāt (21735, p. 97), source citée, donne la règle pour celui qui a prié par gestes : « فإن انقطع عنه الرعاف في بقية من الوقت وقدر على الصلاة راكعا أو ساجدا لم تجب عليه إعادة لأن إيماءه ». Aucun témoin ne porte la phrase d'al-Ḥaṭṭāb elle-même : mot non corrigé ; la fiche rend le sens de la règle sans le mot.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 202 (Shamela 21604, page 201) ; témoin : al-Zurqānī et al-Bunānī (14297, p. 295)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-05a",
    kitab: "sal", bab: "01", fasl: "03", ordre: 5,
    titre: "Saignement léger qui suinte : le rouler entre les doigts et continuer",
    titre_ar: "وَإِنْ لَمْ يَظُنَّ وَرَشَحَ فَتَلَهُ بِأَنَامِلِ يُسْرَاهُ",
    objectif: "Savoir que faire quand le nez saigne pendant la prière sans qu'on pense que cela durera, et que le sang ne fait que suinter : le rouler du bout des doigts sans interrompre la prière.",
    matn: "وَإِنْ لَمْ يَظُنَّ وَرَشَحَ فَتَلَهُ بِأَنَامِلِ يُسْرَاهُ فَإِنْ زَادَ عَنْ دِرْهَمٍ قَطَعَ كَأَنْ لَطَّخَهُ أَوْ خَشِيَ تَلَوُّثَ مَسْجِدٍ وَإِلَّا فَلَهُ الْقَطْعُ وَنُدِبَ الْبِنَاءُ",
    regle_pratique: "Si le nez saigne pendant la prière, qu'on ne pense pas que cela durera, et que le sang ne fait que suinter sans couler ni goutter, on ne quitte pas la prière : on roule le sang du bout des doigts de la main gauche et on continue.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Al-Ḥaṭṭāb : celui qui interrompt alors sa prière la rend nulle ; s'il est imam, il la rend nulle pour lui et pour ceux qui le suivent."
    },
    explication: "Ce segment est l'autre branche du cas vu aux fiches 03a à 04 : « هَذَا قَسِيمُ قَوْلِهِ وَظَنَّ دَوَامَهُ ». Le saignement survient pendant la prière, et l'on ne pense pas qu'il durera jusqu'à la fin du temps choisi ; al-Ḥaṭṭāb distingue alors « فَلَهُ ثَلَاثُ حَالَاتٍ ». Cette fiche traite la première ; les fiches 05b et 05c, les autres.\n\nPremière situation : « الْأُولَى أَنْ يَكُونَ يَسِيرًا يُذْهِبُهُ الْفَتْلُ بَلْ يَكُونُ الدَّمُ يَرْشَحُ وَلَا يَسِيلُ وَلَا يَقْطُرُ ». Le رَشْح (rachh) est le suintement ; le فَتْل (fatl) est le fait de rouler le sang entre les doigts. Alors « فَهَذَا لَا يَجُوزُ لَهُ قَطْعُ الصَّلَاةِ وَلَا أَنْ يَخْرُجَ مِنْهَا » ; « فَإِنْ قَطَعَ » … « أَفْسَدَ صَلَاتَهُ وَإِنْ كَانَ إمَامًا أَفْسَدَ عَلَيْهِ وَعَلَى الْمَأْمُومِينَ ».\n\nLa manière : « وَكَيْفِيَّةُ فَتْلِهِ أَنْ يَجْعَلَ أُنْمُلَةَ الْإِصْبَعِ فِي أَنْفِهِ وَيُحَرِّكُهَا مُدِيرًا لَهَا ». Les أَنَامِل (anâmil) sont les phalanges du bout des doigts. Une main ou les deux ? « هَلْ هُوَ بِالْيَدَيْنِ جَمِيعًا وَهُوَ ظَاهِرُ الْمُدَوَّنَةِ وَصَرَّحَ بِهِ أَبُو الْحَسَنِ الصَّغِيرُ », « أَوْ بِيَدٍ وَاحِدَةٍ وَهُوَ الَّذِي حَكَاهُ الْبَاجِيُّ عَنْ مَالِكٍ وَابْنِ نَافِعٍ » ; Ibn Yūnus le rapporte de Mālik dans al-Majmūʿa, « وَجَعَلَهُ ابْنُ عَبْدِ السَّلَامِ الْمَذْهَبَ ». Quelle main ? « فَهَلْ بِالْيَدِ الْيُسْرَى وَهُوَ الَّذِي حَكَاهُ الْبَاجِيُّ وَغَيْرُهُ أَوْ بِالْيَدِ الْيُمْنَى حَكَاهُ فِي التَّوْضِيحِ عَنْ الشَّارْمَسَاحِيِّ » ; dans les deux cas, « وَعَلَيْهِمَا فَالْفَتْلُ بِالْأَنَامِلِ الْعُلْيَا الْخَمْسِ ». Khalīl a suivi ce qui est rapporté de l'école : « وَقَدْ عَلِمْت أَنَّهُ مَشَى عَلَى أَنَّ الْفَتْلَ بِيَدٍ وَاحِدَةٍ كَمَا هُوَ الْمَذْهَبُ وَأَنَّهُ بِالْيُسْرَى ».",
    aqwal: [
      { auteur: "Al-Bājī, d'après Mālik et Ibn Nāfiʿ ; Ibn Yūnus, d'après Mālik (al-Majmūʿa)", avis: "On roule le sang d'une seule main ; Ibn ʿAbd as-Salām en fait l'avis de l'école.", statut: "non_precise" },
      { auteur: "Abū l-Ḥasan aṣ-Ṣaghīr (sens apparent de la Mudawwana)", avis: "On le roule des deux mains.", statut: "qawl" },
      { auteur: "Al-Bājī et d'autres", avis: "D'une seule main, la gauche.", statut: "non_precise" },
      { auteur: "Ash-Shārmasāḥī (rapporté par at-Tawḍīḥ)", avis: "D'une seule main, la droite.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr, « (وَرَشْحٌ) أَيْ لَمْ يَسِلْ وَلَمْ يَقْطُرْ وَأَمْكَنَ فَتْلَهُ بِأَنْ لَمْ يَكْثُرْ وَجَبَ التَّمَادِي فِيهِمَا » ; al-Dasūqī : « أَيْ وُجُوبًا وَقَوْلُهُ بِأَنَامِلِ يُسْرَاهُ أَيْ نَدْبًا », « وَالْفَتْلُ بِيَدٍ وَاحِدَةٍ لَا بِأَنَامِلِ الْيَدَيْنِ مَعًا عَلَى أَرْجَحِ الطَّرِيقَيْنِ ».",
    tarjih_hattab: "Tout sang que le roulement fait disparaître, même s'il coule, n'oblige pas à interrompre : « وَهَذَا هُوَ الظَّاهِرُ فَكُلُّ مَا يُذْهِبُهُ الْفَتْلُ فَلَا يَقْطَعُ لِأَجْلِهِ الصَّلَاةَ ».",
    tanbihat: [
      "Première remarque : « قَوْلُهُ وَإِنْ لَمْ يَظُنَّ شَامِلٌ لِمَا إذَا شَكَّ فِي الدَّوَامِ أَوْ رَجَا الِانْقِطَاعَ » (Ibn Hārūn, rapporté par l'auteur d'al-Jamʿ).",
      "Deuxième remarque : « ظَاهِرُ كَلَامِ الْمُصَنِّفِ أَنَّ الْفَتْلَ إنَّمَا يُؤْمَرُ بِهِ فِيمَا إذَا كَانَ يَرْشَحُ فَقَطْ », comme chez al-Lakhmī : « الرُّعَافُ أَرْبَعَةُ أَقْسَامٍ ». Pour le sang abondant mais épais, que le roulement enlève, il rapporte deux positions : « وَكَثِيرٌ يُذْهِبُهُ الْفَتْلُ لِثَخَانَتِهِ وَاخْتُلِفَ فِيهِ هَلْ يَفْتِلُهُ وَيَمْضِي أَوْ يَخْرُجُ بِغَسْلِهِ ».",
      "Ibn Ḥabīb a vu Ibn al-Mājishūn, saignant en prière, essuyer le sang « فَيَمْسَحُهُ بِأَصَابِعِهِ حَتَّى تَخْتَضِبَ فَيَغْمِسَ أَصَابِعَهُ فِي حَصْبَاءِ الْمَسْجِدِ », puis continuer. Mālik (al-Mabsūṭ) : « فَإِنْ كَانَ يَسِيرًا فَلَا بَأْسَ بِهِ وَإِنْ كَانَ كَثِيرًا فَلَا أُحِبُّ ذَلِكَ حَتَّى يَغْسِلَ أَثَرَ الدَّمِ ».",
      "La Mudawwana : « وَيَنْصَرِفُ مِنْ الرُّعَافِ فِي الصَّلَاةِ إذَا سَالَ أَوْ قَطَرَ قَلَّ ذَلِكَ أَوْ كَثُرَ » ; « وَإِنْ كَانَ غَيْرَ سَائِلٍ وَلَا قَاطِرٍ فَلْيَفْتِلْهُ بِأُصْبُعِهِ ». « وَحَمَلَ صَاحِبُ الطِّرَازِ كَلَامَ الْمُدَوَّنَةِ وَكَلَامَ ابْنِ حَبِيبٍ عَلَى الْوِفَاقِ » : le sang qui coule permet de partir sans y être obligé, et « فَإِنْ لَمْ يَنْصَرِفْ وَتَرَبَّصَ وَانْقَطَعَ بِالْفَتْلِ فَلَا تَفْسُدُ صَلَاتُهُ »."
    ],
    divergences: [
      "Concordance — continuer la prière. Al-Ḥaṭṭāb : « لَا يَجُوزُ لَهُ قَطْعُ الصَّلَاةِ ». Al-Dardīr : « وَجَبَ التَّمَادِي فِيهِمَا » ; al-Dasūqī : « أَيْ وَحَرُمَ قَطْعُهَا بِسَلَامٍ أَوْ كَلَامٍ فَإِنْ خَرَجَ لِغَسْلِ الدَّمِ مِنْ غَيْرِ سَلَامٍ وَلَا كَلَامٍ فَسَدَتْ عَلَيْهِ وَعَلَى مَأْمُومِيهِ ».",
      "Concordance — le sang épais qui coule. Al-Ḥaṭṭāb : « فَكُلُّ مَا يُذْهِبُهُ الْفَتْلُ فَلَا يَقْطَعُ لِأَجْلِهِ الصَّلَاةَ ». Al-Dasūqī, contre le sens apparent du matn : « بَلْ كُلُّ مَا يُذْهِبُهُ الْفَتْلُ فَلَا يُقْطَعُ لِأَجْلِهِ الصَّلَاةُ وَيَفْتِلُهُ كَمَا فِي ح عَنْ الطِّرَازِ » (ح : Muḥammad al-Ḥaṭṭāb).",
      "Point à comparer — la manière de rouler. Al-Ḥaṭṭāb : « أَنْ يَجْعَلَ أُنْمُلَةَ الْإِصْبَعِ فِي أَنْفِهِ وَيُحَرِّكُهَا مُدِيرًا لَهَا ». Al-Dardīr : « بِأَنْ يُدْخِلَ الْأُنْمُلَةَ فِي أَنْفِهِ ثُمَّ يَفْتِلُهَا بَعْدَ انْفِصَالِهَا بِأُنْمُلَةِ الْإِبْهَامِ », jusqu'à ce que les cinq soient teintées ; « وَقِيلَ يَضَعُهَا عَلَى الْأَنْفِ مِنْ غَيْرِ إدْخَالٍ ».",
      "Complément — les degrés. Al-Dasūqī : le roulement est obligatoire, la main gauche recommandée (« أَيْ وُجُوبًا وَقَوْلُهُ بِأَنَامِلِ يُسْرَاهُ أَيْ نَدْبًا »)."
    ],
    exemple: "Pendant le ʿaṣr, Nadia sent que son nez suinte un peu de sang, sans qu'il coule. Elle pose le bout d'un doigt de la main gauche contre la narine, roule le sang entre ses doigts et poursuit sa prière jusqu'au salut.",
    erreurs_frequentes: [
      "Quitter la prière pour un simple suintement : c'est interdit, et la prière est alors nulle.",
      "Croire que le saignement de nez annule la prière dès qu'il apparaît.",
      "Croire que tout sang qui coule oblige à sortir : s'il disparaît quand on le roule, on peut continuer (al-Ḥaṭṭāb, al-Dasūqī)."
    ],
    termes: [
      { ar: "رَشْح", translit: "rachh", def: "Suintement : le sang perle sans couler ni goutter." },
      { ar: "فَتْل", translit: "fatl", def: "Fait de rouler entre les doigts le sang qui suinte du nez, pour l'ôter sans quitter la prière." },
      { ar: "أَنَامِل", translit: "anâmil", def: "Phalanges du bout des doigts (singulier أُنْمُلَة) ; « les supérieures » sont celles de l'extrémité, « les moyennes » celles qui suivent." },
      { ar: "إِبْهَام", translit: "ibhâm", def: "Pouce." }
    ],
    quiz: [
      { q: "Mise en situation : pendant le maghrib, le nez d'un homme suinte légèrement, sans couler ; il pense que cela s'arrêtera vite. Que fait-il ?", choix: ["Il sort laver le sang", "Il roule le sang du bout des doigts et continue sa prière", "Il recommence la prière", "Il prie le reste par gestes"], bonne: 1, explication: "« فَهَذَا لَا يَجُوزُ لَهُ قَطْعُ الصَّلَاةِ وَلَا أَنْ يَخْرُجَ مِنْهَا » ; « فَتَلَهُ بِأَنَامِلِ يُسْرَاهُ »." },
      { q: "Que se passe-t-il s'il interrompt quand même la prière pour un simple suintement ?", choix: ["Rien, c'est permis", "Il fait une prosternation d'oubli", "Elle est recommandée", "Sa prière est nulle, et celle de ceux qui le suivent s'il est imam"], bonne: 3, explication: "« أَفْسَدَ صَلَاتَهُ وَإِنْ كَانَ إمَامًا أَفْسَدَ عَلَيْهِ وَعَلَى الْمَأْمُومِينَ »." },
      { q: "D'après al-Ḥaṭṭāb, quel avis Khalīl a-t-il suivi pour la main ?", choix: ["Une seule main, la gauche", "Les deux mains", "La main droite", "Aucune : on ne roule pas"], bonne: 0, explication: "« أَنَّهُ مَشَى عَلَى أَنَّ الْفَتْلَ بِيَدٍ وَاحِدَةٍ كَمَا هُوَ الْمَذْهَبُ وَأَنَّهُ بِالْيُسْرَى »." },
      { q: "Selon al-Ḥaṭṭāb (et al-Dasūqī), que fait-on d'un sang abondant mais épais, que le roulement enlève ?", choix: ["On doit sortir le laver", "On recommence la prière", "On le roule et on n'interrompt pas la prière", "On prie par gestes"], bonne: 2, explication: "« فَكُلُّ مَا يُذْهِبُهُ الْفَتْلُ فَلَا يَقْطَعُ لِأَجْلِهِ الصَّلَاةَ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "475–476" },
    alertes: [
      "Variante du matn (n° 883) : Mawāhib (569/474), al-Kharashī (91/238) et Minaḥ (21614/198, audit de l'unité 103) « وَرَشَحَ » (verbe) ; al-Dardīr (21604/201) « (وَرَشْحٌ) » (nom). Le sens ne change pas ; le matn suit Mawāhib.",
      "Segment 05 découpé en trois sous-fiches d'après les trois situations d'al-Ḥaṭṭāb : 05a (le suintement), 05b (au-delà d'un dirham ; le sang qui salit ; la mosquée), 05c (le sang qui coule : interrompre ou reprendre).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 202–203 (Shamela 21604, pages 201–202) ; témoin : at-Tawḍīḥ (14442, p. 81)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-05b",
    kitab: "sal", bab: "01", fasl: "03", ordre: 5,
    titre: "Au-delà d'un dirham, ou le sang qui salit, ou la crainte pour la mosquée : la prière s'arrête",
    titre_ar: "فَإِنْ زَادَ عَنْ دِرْهَمٍ قَطَعَ كَأَنْ لَطَّخَهُ أَوْ خَشِيَ تَلَوُّثَ مَسْجِدٍ",
    objectif: "Savoir quand le saignement de nez met fin à la prière : sang roulé au-delà d'un dirham, sang qui salit le vêtement ou le corps au-delà de ce qui est toléré, crainte de salir la mosquée.",
    matn: "وَإِنْ لَمْ يَظُنَّ وَرَشَحَ فَتَلَهُ بِأَنَامِلِ يُسْرَاهُ فَإِنْ زَادَ عَنْ دِرْهَمٍ قَطَعَ كَأَنْ لَطَّخَهُ أَوْ خَشِيَ تَلَوُّثَ مَسْجِدٍ وَإِلَّا فَلَهُ الْقَطْعُ وَنُدِبَ الْبِنَاءُ",
    regle_pratique: "Si le sang roulé dépasse, sur les phalanges moyennes, la surface d'un dirham, ou si le sang qui coule tache le vêtement ou le corps au-delà de ce qui est toléré, la prière prend fin et on la recommence ; de même, on interrompt si l'on craint de salir le sol de la mosquée en roulant le sang.",
    qualification: {
      hukm: "wajib",
      nature: "mubtil",
      effet_si_omis: "Selon al-Ḥaṭṭāb et al-Muqaddimāt, le sang qui tache au-delà de ce qui est toléré rend la prière nulle, par accord : on ne peut ni la poursuivre ni la reprendre ; al-Dasūqī rapporte, d'après Ṭfā, qu'elle resterait valide si on la terminait (voir les divergences)."
    },
    explication: "Le matn : « فَإِنْ زَادَ عَنْ دِرْهَمٍ قَطَعَ ». Le roulement se fait d'abord avec les phalanges supérieures ; at-Tawḍīḥ : « وَالْمُرَادُ بِالْأَنَامِلِ الْأَنَامِلُ الْعُلْيَا فَإِنْ زَادَ إلَى الْوُسْطَى قَطَعَ هَكَذَا حَكَى الْبَاجِيُّ ». Khalīl précise la mesure : « أَيْ فَإِنْ زَادَ عَلَى الْأَنَامِلِ الْوُسْطَى وَزَادَ عَنْ دِرْهَمٍ قَطَعَ ». Ibn Rushd rapportait que le sang « abondant » atteint les phalanges moyennes de la surface d'un دِرْهَم (dirham) chez Ibn Ḥabīb, et davantage dans la riwāya d'Ibn Ziyād : al-Ḥaṭṭāb l'explique ainsi : « إذَا بَلَغَ الَّذِي فِي الْوُسْطَى قَدْرَ الدِّرْهَمِ فِي قَوْلِ ابْنِ حَبِيبٍ أَوْ زَادَ عَلَيْهِ فِي رِوَايَةِ ابْنِ زِيَادٍ ».\n\n« كَأَنْ لَطَّخَهُ » : al-Ḥaṭṭāb insiste sur la lecture « كَأَنْ » : « يَتَعَيَّنُ أَنْ يَكُونَ هَكَذَا بِكَافِ التَّشْبِيهِ الدَّاخِلَةِ عَلَى أَنْ الشَّرْطِيَّةِ ». C'est la deuxième situation : « وَهِيَ أَنْ يَسِيلَ الدَّمُ أَوْ يَقْطُرَ وَيَتَلَطَّخَ بِهِ فِي ثِيَابِهِ أَوْ بَدَنِهِ بِأَكْثَرِ الْقَدْرِ الْمَعْفُوِّ عَنْهُ ». Al-Muqaddimāt : « مِنْ شُرُوطِ الْبِنَاءِ أَنْ لَا يَسْقُطَ عَلَى ثَوْبِهِ أَوْ بَدَنِهِ مِنْ الدَّمِ مَا لَا يُغْتَفَرُ لِكَثْرَتِهِ », sinon « بَطَلَتْ صَلَاتُهُ بِاتِّفَاقٍ ». Donc, pour al-Ḥaṭṭāb : « فَمَعْنَى قَوْلِ الْمُصَنِّفِ قَطَعَ أَنَّهُ بَطَلَتْ صَلَاتُهُ فَلَا يَجُوزُ لَهُ التَّمَادِي فِيهَا وَلَوْ بَنَى عَلَيْهَا لَمْ تَصِحَّ ». Sans le « ka », la phrase deviendrait une condition et perdrait son sens (al-Bisāṭī s'y était heurté) : « فَيَتَعَيَّنُ إثْبَاتُ الْكَافِ لِيَزُولَ بِذَلِكَ الْإِشْكَالُ ».\n\n« أَوْ خَشِيَ تَلَوُّثَ مَسْجِدٍ » : « فَهُوَ مِنْ تَمَامِ الْمَسْأَلَةِ الْأُولَى » (celui qui roule le sang). Al-Qarāfī, d'après Sanad : « وَالْفَتْلُ إنَّمَا شُرِعَ فِي مَسْجِدٍ مُحَصَّبٍ غَيْرِ مَفْرُوشٍ حَتَّى يَنْزِلَ الْمَفْتُولُ فِي خِلَالِ الْحَصْبَاءِ » ; « أَمَّا الْمَفْرُوشُ فَيَخْرُجُ مِنْ أَوَّلِ مَا يَسِيلُ أَوْ يَقْطُرُ أَحْسَنُ لِأَنَّهُ يُنَجِّسُ الْمَوْضِعَ ». Sanad ajoute : « فَإِنْ فَتَلَهُ فَذَلِكَ خَفِيفٌ لِأَنَّ ذَلِكَ يُسْتَهْلَكُ ».",
    aqwal: [
      { auteur: "Al-Bājī (rapporté par at-Tawḍīḥ)", avis: "Si le sang atteint les phalanges moyennes, on interrompt.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (rapporté par Ibn Rushd)", avis: "Le sang « abondant » est celui qui atteint les phalanges moyennes à hauteur d'un dirham.", statut: "qawl" },
      { auteur: "Riwāya d'Ibn Ziyād (rapportée par Ibn Rushd)", avis: "Il faut plus qu'un dirham sur les phalanges moyennes.", statut: "qawl" },
      { auteur: "Ibn Rushd (al-Muqaddimāt)", avis: "Le sang tombé sur le vêtement ou le corps au-delà de ce qui est toléré rend la prière nulle, par accord.", statut: "non_precise" },
      { auteur: "Sanad (rapporté par al-Qarāfī)", avis: "On ne roule le sang que hors de la mosquée ou dans une mosquée de gravier sans tapis ; dans une mosquée couverte, il vaut mieux sortir dès le début.", statut: "non_precise" }
    ],
    muatamad: "Confirmé pour la règle : al-Dardīr, « وَإِنْ (زَادَ) مَا فِي أَنَامِلِ الْوُسْطَى (عَنْ دِرْهَمٍ قَطَعَ) صَلَاتَهُ وُجُوبًا » ; « أَيْ كَمَا يَقْطَعُ إنْ لَطَّخَهُ بِالْفِعْلِ بِمَا زَادَ عَنْ دِرْهَمٍ وَاتَّسَعَ الْوَقْتُ » ; « (أَوْ خَشِيَ) وَلَوْ تَوَهُّمًا (تَلَوُّثَ) فُرُشِ (مَسْجِدٍ) وَلَوْ ضَاقَ الْوَقْتُ ». Sur l'effet (nullité ou ordre d'interrompre), divergence non tranchée (voir les divergences).",
    tarjih_hattab: "Le « قَطَعَ » du sang qui salit veut dire que la prière est nulle (d'après al-Muqaddimāt) ; et il faut lire « كَأَنْ ».",
    tanbihat: [
      "Troisième remarque (Ibn Ghāzī) : Khalīl compte ici le dirham dans le « peu » et, au chapitre des impuretés tolérées, dans le « beaucoup » : « مِنْ حَيِّزِ الْيَسِيرِ وَجَعَلَهُ فِي الْمَعْفُوَّاتِ مِنْ حَيِّزِ الْكَثِيرِ ». Al-Ḥaṭṭāb : « لِأَنَّ بَابَ الرُّعَافِ بَابُ ضَرُورَةٍ فَسُومِحَ فِيهِ ».",
      "Le sang roulé qui reste sous un dirham, ou égal à un dirham, ne fait pas cesser la prière : al-Dardīr, « فَإِنْ قَطَعَهُ وَهُوَ دُونَ دِرْهَمٍ أَوْ دِرْهَمٌ فَصَحِيحَةٌ أَيْضًا »."
    ],
    divergences: [
      "Divergence — que veut dire « قَطَعَ » pour le sang qui salit ? Al-Ḥaṭṭāb : « أَنَّهُ بَطَلَتْ صَلَاتُهُ فَلَا يَجُوزُ لَهُ التَّمَادِي فِيهَا ». Al-Dasūqī rapporte Ṭfā : « وَحَاصِلُهُ أَنَّ الصَّلَاةَ صَحِيحَةٌ وَيُؤْمَرُ بِقَطْعِهَا فَإِنْ خَالَفَ وَأَتَمَّهَا أَجْزَأَتْهُ » ; puis : « وَقَالَ ح وَالشَّيْخُ سَالِمٌ وَمَنْ تَبِعَهُمَا قَوْلُهُ قَطَعَ أَيْ بَطَلَتْ صَلَاتُهُ » (ح : Muḥammad al-Ḥaṭṭāb), et بن (Muḥammad al-Bunānī) soutient al-Ḥaṭṭāb : « وَكَلَامُ ابْنُ رُشْدٍ فِي الْمُقَدِّمَاتِ صَرِيحٌ فِيمَا قَالَهُ ح ». La condition d'al-Dardīr « وَاتَّسَعَ الْوَقْتُ » suit Ṭfā (al-Dasūqī).",
      "Concordance — la crainte pour la mosquée vise celui qui roule le sang. Al-Ḥaṭṭāb : « فَهُوَ مِنْ تَمَامِ الْمَسْأَلَةِ الْأُولَى ». Al-Dasūqī : « رَدَّهُ ابْنُ غَازِيٍّ وَح إلَى مَا يُفْتَلُ » ; « وَهَذَا هُوَ الْمُتَعَيِّنُ ».",
      "Complément — la mosquée couverte. Al-Dasūqī : « فَإِنْ كَانَ بِمَسْجِدٍ مَفْرُوشٍ فَلَا يَجُوزُ لَهُ الْفَتْلُ بَلْ يَقْطَعُ وَيَخْرُجُ مِنْهُ مِنْ أَوَّلِ مَا يَرْشَحُ ». Sanad (chez al-Ḥaṭṭāb) disait seulement que sortir était « أَحْسَنُ », et que rouler y était « خَفِيفٌ »."
    ],
    exemple: "Pendant le ẓuhr, chez lui, Omar roule du sang qui suinte de son nez ; le sang déborde sur les phalanges moyennes de sa main gauche et dépasse la surface d'un dirham. Sa prière prend fin : il lave le sang et recommence le ẓuhr.",
    erreurs_frequentes: [
      "Croire qu'on peut rouler indéfiniment le sang, quelle que soit sa quantité.",
      "Lire « كَانَ لَطَّخَهُ » (« il l'avait sali ») au lieu de « كَأَنْ لَطَّخَهُ » (« comme s'il le salit »).",
      "Rouler le sang au-dessus des tapis d'une mosquée et les salir."
    ],
    termes: [
      { ar: "دِرْهَم", translit: "dirham", def: "Pièce d'argent ; ici, mesure de surface d'une tache de sang." },
      { ar: "تَلَوُّث", translit: "talawwouth", def: "Le fait d'être souillé (ici, le sol ou les tapis de la mosquée par le sang)." }
    ],
    quiz: [
      { q: "Mise en situation : un homme roule le sang de son nez pendant la prière ; le sang dépasse un dirham sur les phalanges moyennes. Que se passe-t-il ?", choix: ["Il continue", "Il roule avec l'autre main", "Il prie par gestes", "Sa prière prend fin : il lave le sang et recommence"], bonne: 3, explication: "« أَيْ فَإِنْ زَادَ عَلَى الْأَنَامِلِ الْوُسْطَى وَزَادَ عَنْ دِرْهَمٍ قَطَعَ »." },
      { q: "Selon al-Ḥaṭṭāb, que signifie « قَطَعَ » quand le sang a taché le vêtement au-delà de ce qui est toléré ?", choix: ["La prière est nulle : on ne peut ni la poursuivre ni la reprendre", "On peut la poursuivre", "On la termine puis on la refait dans le temps", "C'est une simple recommandation"], bonne: 0, explication: "« فَمَعْنَى قَوْلِ الْمُصَنِّفِ قَطَعَ أَنَّهُ بَطَلَتْ صَلَاتُهُ »." },
      { q: "Pourquoi al-Ḥaṭṭāb tient-il à lire « كَأَنْ لَطَّخَهُ » ?", choix: ["Pour la rime", "Parce que Mālik l'a dit", "Parce que, sans le « ka » de comparaison, la phrase deviendrait une condition et perdrait son sens", "Parce que c'est plus court"], bonne: 2, explication: "« فَيَتَعَيَّنُ إثْبَاتُ الْكَافِ لِيَزُولَ بِذَلِكَ الْإِشْكَالُ »." },
      { q: "Pourquoi le dirham compte-t-il ici dans le « peu », alors qu'il compte ailleurs dans le « beaucoup » ?", choix: ["Par erreur de copiste", "Parce que le saignement de nez est un cas de nécessité, traité avec indulgence", "Parce que le sang du nez n'est pas impur", "Parce que la prière est surérogatoire"], bonne: 1, explication: "« لِأَنَّ بَابَ الرُّعَافِ بَابُ ضَرُورَةٍ فَسُومِحَ فِيهِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "476–477" },
    alertes: [
      "Corrigé (campagne de correction) : n° 880. Dans le premier passage sur la mesure (569/475), Mawāhib porte « فِي قَوْلِ ابْنِ حَبِيبٍ وَأَكْثَرِ الْعُلْيَا » ; at-Tawḍīḥ (14442, p. 81), source citée, porte « بقدر الدرهم في قول ابن حبيب وأكثر منه في رواية ابن زياد », et al-Ḥaṭṭāb le reprend lui-même ainsi (« أَوْ زَادَ عَلَيْهِ فِي رِوَايَةِ ابْنِ زِيَادٍ », 569/476). La fiche suit at-Tawḍīḥ ; Ibn Ghāzī (14605/59) cite at-Tawḍīḥ avec la même phrase (audit de l'unité 103).",
      "Corrigé (campagne de correction) : n° 881. Dans la citation d'Ibn Ghāzī (569/475), Mawāhib porte « وَحَكَى ابْنُ رَاشِدٍ » ; at-Tawḍīḥ (14442, p. 81) porte « وحكى ابن رشد », et la phrase suivante (« وَفَهِمَ ابْنُ عَرَفَةَ قَوْلَ ابْنِ رُشْدٍ ») le confirme : Ibn Rushd. Ibn Ghāzī lui-même (14605/59) porte « وحكى ابن رشد » (audit de l'unité 103).",
      "Signalé (n° 882) : al-Ḥaṭṭāb écrit « وَقَوْلُهُ كَانَ لَطَّخَهُ » (569/476) en expliquant qu'il faut lire « كَأَنْ » ; le lemme « ص » porte bien « كَأَنْ لَطَّخَهُ ». Erreur d'impression dans la citation, sans effet.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 203 (Shamela 21604, page 202)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-05c",
    kitab: "sal", bab: "01", fasl: "03", ordre: 5,
    titre: "Le sang qui coule sans salir : interrompre ou reprendre la prière (binā'), la reprise recommandée",
    titre_ar: "وَإِلَّا فَلَهُ الْقَطْعُ وَنُدِبَ الْبِنَاءُ",
    objectif: "Savoir que celui dont le sang coule sans tacher peut interrompre sa prière ou la reprendre après avoir lavé le sang, que la reprise est recommandée, et comment on quitte la prière si l'on choisit de la recommencer.",
    matn: "وَإِنْ لَمْ يَظُنَّ وَرَشَحَ فَتَلَهُ بِأَنَامِلِ يُسْرَاهُ فَإِنْ زَادَ عَنْ دِرْهَمٍ قَطَعَ كَأَنْ لَطَّخَهُ أَوْ خَشِيَ تَلَوُّثَ مَسْجِدٍ وَإِلَّا فَلَهُ الْقَطْعُ وَنُدِبَ الْبِنَاءُ",
    regle_pratique: "Si le sang coule ou goutte, que le roulement ne l'enlève pas et qu'il ne tache pas au-delà de ce qui est toléré, on peut interrompre la prière et la recommencer, ou sortir laver le sang et la reprendre là où on l'a laissée (binā') ; la reprise est recommandée.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Celui qui préfère recommencer doit quitter la prière par un salut, une parole ou un acte qui l'annule ; sinon, d'après Ibn al-Qāsim (al-Majmūʿa), il refait la prière."
    },
    explication: "« وَإِلَّا » : c'est la troisième situation, quand le sang « وَهِيَ أَنْ يَسِيلَ الدَّمُ أَوْ يَقْطُرَ بِحَيْثُ لَا يُذْهِبُهُ الْفَتْلُ », sans tacher le vêtement ou le corps, ou en les tachant d'un dirham au plus. Il a alors le choix.\n\nInterrompre (قَطْع, qatʿ) : « فَيَجُوزُ الْقَطْعُ وَهُوَ الَّذِي يَقْتَضِيهِ الْقِيَاسُ », car une prière se fait d'un seul tenant. Mais « إلَّا أَنَّهُ قَدْ جَاءَ عَنْ جُمْهُورِ الصَّحَابَةِ وَالتَّابِعِينَ إجَازَةُ الْبِنَاءِ فِي » … « الصَّلَاةِ بَعْدَ غَسْلِ الدَّمِ ». Le بِنَاء (binâ') est la reprise de la prière là où on l'a laissée.\n\nLequel est préférable ? Al-Muqaddimāt : « فَاخْتَارَ ابْنُ الْقَاسِمِ الْقَطْعَ بِسَلَامٍ أَوْ كَلَامٍ عَلَى الْقِيَاسِ » ; « وَاخْتَارَ مَالِكٌ - رَحِمَهُ اللَّهُ - الْبِنَاءَ عَلَى اتِّبَاعِ السَّلَفِ », selon son principe : « لِأَنَّ عَمَلَ السَّلَفِ الْمُتَّصِلِ لَا يَكُونُ أَصْلُهُ إلَّا عَنْ تَوْقِيفٍ ». « وَذَكَرَ ابْنُ حَبِيبٍ مَا يَدُلُّ عَلَى وُجُوبِ البِنَاءِ » : pour lui, l'imam qui désigne un remplaçant en parlant annule la prière des fidèles ; Ibn Rushd : « وَالصَّوَابُ مَا فِي الْمُدَوَّنَةِ أَنَّ صَلَاتَهُمْ لَا تَبْطُلُ ». Ibn ʿArafa et Ibn Nājī ajoutent un quatrième avis, « قَوْلًا رَابِعًا بِأَنَّهُمَا سَوَاءٌ لَا مَزِيَّةَ لِأَحَدِهِمَا عَلَى الْآخَرِ », et Ibn ʿArafa un cinquième : « وَزَادَ ابْنُ عَرَفَةَ خَامِسًا بِأَنَّهُ يَقْطَعُ ».\n\n« وَمَشَى الْمُصَنِّفُ عَلَى اسْتِحْبَابِ الْبِنَاءِ لِأَنَّهُ قَوْلُ مَالِكٍ ». Pourtant al-Bājī rapporte de Mālik, « عَنْ مَالِكٍ مِنْ رِوَايَةِ ابْنِ نَافِعٍ وَعَلِيِّ بْنِ زِيَادٍ تَرْجِيحُ الْقَطْعِ وَعَلَيْهِ اقْتَصَرَ ابْنُ بَشِيرٍ », avec cette raison : « بِأَنَّهُ يَخْرُجُ مِنْ الْخِلَافِ وَيُؤَدِّي الصَّلَاةَ بِاتِّفَاقٍ ». Zarrūq : « وَقَدْ رَجَّحَ قَوْمٌ الْقَطْعَ وَهُوَ أَوْلَى بِالْعَامِّيِّ ».",
    aqwal: [
      { auteur: "Mālik (al-Muqaddimāt), suivi par Khalīl", avis: "La reprise (binā') est préférable, par fidélité à la pratique des Anciens.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (al-Muqaddimāt)", avis: "Interrompre (par un salut ou une parole) est préférable, selon le raisonnement par analogie.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (d'après Ibn Rushd)", avis: "Ses paroles impliquent que la reprise est obligatoire ; Ibn Rushd juge juste la Mudawwana, qui ne l'impose pas.", statut: "qawl" },
      { auteur: "Ibn ʿArafa et Ibn Nājī, d'après l'auteur d'at-Talqīn et d'autres", avis: "Les deux se valent.", statut: "qawl" },
      { auteur: "Ibn ʿArafa", avis: "Un cinquième avis : il interrompt.", statut: "qawl" },
      { auteur: "Al-Bājī, d'après Mālik (riwāya d'Ibn Nāfiʿ et de ʿAlī b. Ziyād) ; Ibn Bashīr", avis: "Interrompre est préférable : on sort de la divergence et la prière est valide par accord.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr, « (فَلَهُ الْقَطْعُ) وَلَهُ التَّمَادِي » … « (وَنُدِبَ الْبِنَاءُ) أَيْ إنْ لَمْ يَخْشَ خُرُوجَ الْوَقْتِ وَإِلَّا وَجَبَ الْبِنَاءُ » ; al-Dasūqī : « وَمَا ذَكَرَهُ الْمُصَنِّفُ مِنْ نَدْبِ الْبِنَاءِ هُوَ مَا عَلَيْهِ جُمْهُورُ أَصْحَابِ الْإِمَامِ ».",
    tarjih_hattab: "Pour quitter la prière : le rejet par l'intention suffit, selon l'avis répandu : « قُلْتُ: وَالْمَشْهُورُ أَنَّ الرَّفْضَ مُبْطِلٌ فَيَكْفِي فِي الْخُرُوجِ مِنْ الصَّلَاةِ رَفْضُهَا وَإِبْطَالُهَا ».",
    tanbihat: [
      "Remarque : comment quitter la prière pour la recommencer. Al-Muqaddimāt : « وَلَا يَخْرُجُ الرَّاعِفُ عَنْ حُكْمِ الصَّلَاةِ وَحُرْمَتِهَا » pour qui admet la reprise, « إلَّا بِأَنْ يَقْطَعَ بِسَلَامٍ أَوْ كَلَامٍ أَوْ فِعْلِ مَا لَا يَصِحُّ فِعْلُهُ فِي الصَّلَاةِ ». C'est pourquoi, chez Ibn Ḥabīb, se relever de la position assise, de la prosternation ou de l'inclinaison à cause du saignement compte dans la prière.",
      "Aṭ-Ṭirāz : celui qui veut recommencer doit d'abord rompre la prière par un acte qui l'annule ; Ibn al-Qāsim (al-Majmūʿa) : « إنْ ابْتَدَأَ وَلَمْ يَتَكَلَّمْ أَعَادَ الصَّلَاةَ », car s'il avait prié une rakʿa puis recommencé quatre, il « صَارَ كَمَنْ صَلَّى خَمْسًا جَاهِلًا ». Al-Ḥaṭṭāb ajoute que le rejet de la prière par l'intention suffit (tarjīḥ)."
    ],
    divergences: [
      "Concordance — le choix et la préférence. Al-Ḥaṭṭāb : « وَمَشَى الْمُصَنِّفُ عَلَى اسْتِحْبَابِ الْبِنَاءِ لِأَنَّهُ قَوْلُ مَالِكٍ ». Al-Dasūqī : « هُوَ مَا عَلَيْهِ جُمْهُورُ أَصْحَابِ الْإِمَامِ » ; il rapporte aussi Ibn al-Qāsim, Zarrūq (« قَالَ زَرُّوقٌ »), « وَقِيلَ هُمَا سِيَّانِ » et Ibn Ḥabīb.",
      "Concordance — quitter la prière. Al-Ḥaṭṭāb : « فَيَكْفِي فِي الْخُرُوجِ مِنْ الصَّلَاةِ رَفْضُهَا ». Al-Dasūqī : « أَيْ بِسَلَامٍ أَوْ كَلَامٍ أَوْ مُنَافٍ وَيَخْرُجُ لِغَسْلِ الدَّمِ ثُمَّ يَبْتَدِئُهَا مِنْ أَوَّلِهَا », et il cite « قَالَ ح وَالْمَشْهُورُ أَنَّ الرَّفْضَ مُبْطِلٌ » (ح : Muḥammad al-Ḥaṭṭāb).",
      "Point à comparer — la reprise obligatoire. Al-Dardīr ajoute : « وَإِلَّا وَجَبَ الْبِنَاءُ » si l'on craint la fin du temps ; al-Dasūqī : « وَكَانَ الْأَوْلَى حَذْفُ هَذَا الشَّرْطِ » (on ne pense pas que le sang durera jusqu'à la fin du temps). Al-Ḥaṭṭāb ne parle pas de ce cas."
    ],
    exemple: "Pendant le ʿishā' en groupe, le nez de Hamza se met à couler. Le sang ne s'en va pas quand il le roule, mais n'a pas taché ses vêtements. Il choisit, comme il est recommandé, de sortir laver le sang puis de reprendre sa prière là où il l'avait laissée.",
    erreurs_frequentes: [
      "Croire qu'on doit toujours recommencer la prière quand le nez saigne.",
      "Recommencer la prière après avoir lavé le sang sans l'avoir d'abord rompue (par un salut, une parole ou l'intention de la rejeter).",
      "Croire que la reprise est obligatoire : Khalīl la dit recommandée."
    ],
    termes: [
      { ar: "بِنَاء", translit: "binâ'", def: "Fait de reprendre la prière là où on l'a laissée, sans la recommencer." },
      { ar: "قَطْع", translit: "qatʿ", def: "Interruption de la prière commencée." },
      { ar: "رَفْضُ الصَّلَاةِ", translit: "rafdou s-salâ", def: "Rejet de la prière par l'intention, qui l'annule selon l'avis répandu." }
    ],
    quiz: [
      { q: "Mise en situation : le nez d'un fidèle coule pendant la prière ; le sang ne part pas en le roulant, mais n'a rien taché. Que lui est-il recommandé ?", choix: ["Sortir laver le sang et reprendre sa prière là où il l'a laissée", "Continuer sans rien faire", "Prier le reste par gestes", "Attendre la fin du temps"], bonne: 0, explication: "« وَنُدِبَ الْبِنَاءُ » ; « وَمَشَى الْمُصَنِّفُ عَلَى اسْتِحْبَابِ الْبِنَاءِ لِأَنَّهُ قَوْلُ مَالِكٍ »." },
      { q: "Pourquoi Ibn al-Qāsim préfère-t-il interrompre ?", choix: ["À cause d'un ḥadīth", "Parce que Mālik l'a dit", "Par le raisonnement par analogie : une prière se fait d'un seul tenant", "Parce que le sang annule les ablutions"], bonne: 2, explication: "« فَاخْتَارَ ابْنُ الْقَاسِمِ الْقَطْعَ بِسَلَامٍ أَوْ كَلَامٍ عَلَى الْقِيَاسِ »." },
      { q: "Pourquoi Mālik préfère-t-il la reprise ?", choix: ["Par analogie avec le jeûne", "Pour suivre la pratique continue des Anciens", "Parce que c'est plus rapide", "Parce qu'Ibn al-Qāsim l'a dit"], bonne: 1, explication: "« وَاخْتَارَ مَالِكٌ - رَحِمَهُ اللَّهُ - الْبِنَاءَ عَلَى اتِّبَاعِ السَّلَفِ »." },
      { q: "Celui qui préfère recommencer la prière, que doit-il faire d'abord ?", choix: ["Rien : il recommence directement", "Refaire ses ablutions", "Faire une prosternation d'oubli", "Rompre la prière (salut, parole, acte qui l'annule, ou intention de la rejeter)"], bonne: 3, explication: "« إلَّا بِأَنْ يَقْطَعَ بِسَلَامٍ أَوْ كَلَامٍ » ; « فَيَكْفِي فِي الْخُرُوجِ مِنْ الصَّلَاةِ رَفْضُهَا »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "477–478" },
    alertes: [
      "Al-Ḥaṭṭāb cite le matn « وَنَدْبُ الْبِنَاءِ » dans son commentaire (569/476) ; le lemme « ص » et les témoins ont « وَنُدِبَ » : matn inchangé.",
      "Le cinquième avis d'Ibn ʿArafa est rapporté en deux mots (« بِأَنَّهُ يَقْطَعُ ») ; sa différence avec l'avis d'Ibn al-Qāsim n'est pas expliquée dans le passage.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 203–204 (Shamela 21604, pages 202–203)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-06a",
    kitab: "sal", bab: "01", fasl: "03", ordre: 6,
    titre: "Sortir en tenant son nez pour aller laver le sang",
    titre_ar: "فَيَخْرُجُ مُمْسِكَ أَنْفِهِ لِيَغْسِلَ",
    objectif: "Savoir comment sort celui qui reprendra sa prière après un saignement de nez, et pourquoi il tient son nez.",
    matn: "فَيَخْرُجُ مُمْسِكَ أَنْفِهِ لِيَغْسِلَ إنْ لَمْ يُجَاوِزْ أَقْرَبَ مَكَانٍ مُمْكِنٍ قَرُبَ وَيَسْتَدْبِرْ قِبْلَةً بِلَا عُذْرٍ وَيَطَأْ نَجَسًا وَيَتَكَلَّمْ وَلَوْ سَهْوًا",
    regle_pratique: "Celui qui choisit de reprendre sa prière sort, en tenant son nez, pour laver le sang et rien d'autre ; tenir son nez est un conseil pour ne pas se tacher, non une condition : ce qui compte est de se garder de l'impureté.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Ne pas tenir son nez n'annule rien s'il s'est gardé de l'impureté (Ibn ʿAbd as-Salām, al-Ḥaṭṭāb) ; si le sang le tache au-delà de ce qui est toléré, la reprise n'est plus possible (fiche 05b)."
    },
    explication: "Après la reprise recommandée, Khalīl dit comment elle se fait : « فَيَخْرُجُ مُمْسِكَ أَنْفِهِ ». Le « fa » marque la conséquence. Il tient son nez « فَيُمْسِكُ أَنْفَهُ لِئَلَّا يَتَطَايَرَ عَلَيْهِ الدَّمُ فَيُلَطِّخَ ثَوْبَهُ أَوْ جَسَدَهُ فَتَبْطُلُ صَلَاتُهُ ».\n\nEst-ce une condition ? Ibn ʿAbd as-Salām : non, « لِأَنَّ ذَلِكَ مَحْضُ إرْشَادٍ إلَى مَا يُعِينُهُ عَلَى تَقْلِيلِ النَّجَاسَةِ », « لَا أَنَّ ذَلِكَ شَرْطٌ فِي صِحَّةِ الْبِنَاءِ ». Adh-Dhakhīra, au contraire : « وَإِذَا خَرَجَ فَلَهُ شُرُوطٌ سِتَّةٌ أَنْ يُمْسِكَ أَنْفَهُ ». La plupart des auteurs de l'école en parlent comme d'une manière de sortir, sans dire si c'est une condition. Al-Ḥaṭṭāb : « وَالظَّاهِرُ مَا قَالَهُ ابْنُ عَبْدِ السَّلَامِ وَيُحْمَلُ كَلَامُ الذَّخِيرَةِ عَلَى أَنَّ الشَّرْطَ التَّحَفُّظُ مِنْ النَّجَاسَةِ ».\n\nPar où tenir le nez ? Ibn ʿAbd as-Salām rapporte : « اشْتَرَطَ بَعْضُ أَهْلِ الْعَصْرِ أَنْ يُمْسِكَ أَنْفَهُ مِنْ أَعْلَاهُ », pour retenir le sang dans les veines, car le sang resté dans le nez serait comme sur la surface du corps ; il juge : « وَفِيهِ تَكَلُّفٌ، وَالْمَوْضِعُ مَحِلُّ ضَرُورَةٍ مُنَاسِبٌ لِلتَّخْفِيفِ ». Khalīl (at-Tawḍīḥ) et Ibn Nājī attribuent cette condition à Ibn Hārūn (« وَنَسَبَ الْمُصَنِّفُ الِاشْتِرَاطَ لِابْنِ هَارُونَ ») ; al-Ḥaṭṭāb note qu'Ibn Farḥūn et l'auteur d'al-Jamʿ rapportent d'Ibn Hārūn « أَنَّهُ ذَكَرَ ذَلِكَ عَنْ بَعْضِهِمْ وَلَمْ يَذْكُرَا عَنْهُ أَنَّهُ قَالَهُ مِنْ عِنْدِهِ ». Il conclut : « وَاَلَّذِي قَالَهُ ابْنُ عَبْدِ السَّلَامِ مِنْ التَّخْفِيفِ ظَاهِرٌ لَا شَكَّ فِيهِ ».\n\nEnfin « لِيَغْسِلَ » : « وَقَوْلُ الْمُصَنِّفِ لِيَغْسِلَ بَيَانٌ لِمَا يَفْعَلُهُ إذَا خَرَجَ ».",
    aqwal: [
      { auteur: "Ibn ʿAbd as-Salām", avis: "Tenir son nez est un simple conseil pour réduire l'impureté, non une condition de la reprise.", statut: "non_precise" },
      { auteur: "Adh-Dhakhīra (al-Qarāfī)", avis: "Tenir son nez est la première des six conditions de celui qui sort.", statut: "qawl" },
      { auteur: "« Certains contemporains » (Ibn ʿAbd as-Salām) ; Ibn Hārūn selon at-Tawḍīḥ et Ibn Nājī", avis: "Il faut tenir le nez par le haut, sinon le sang reste dans le nez.", statut: "qawl" }
    ],
    muatamad: "Confirmé pour la sortie : al-Dardīr, « (فَيَخْرُجُ مُمْسِكَ أَنْفِهِ) مِنْ أَعْلَاهُ وَهُوَ مَارِنُهُ لِئَلَّا يَبْقَى فِيهِ الدَّمُ إنْ أَمْسَكَهُ مِنْ أَسْفَلِهِ » ; al-Dasūqī : « هَذَا إرْشَادٌ لِأَحْسَنِ الْكَيْفِيَّاتِ الَّتِي تُعِينُ عَلَى تَقْلِيلِ النَّجَاسَةِ », « كَمَا اخْتَارَهُ ح وِفَاقًا لِابْنِ عَبْدِ السَّلَامِ ».",
    tarjih_hattab: "Tenir son nez n'est pas une condition ; la condition est de se garder de l'impureté : « وَالظَّاهِرُ مَا قَالَهُ ابْنُ عَبْدِ السَّلَامِ ».",
    tanbihat: [
      "Première remarque : Ibn ʿAbd as-Salām dit qu'Ibn al-Ḥājib n'en parle pas, alors qu'Ibn al-Ḥājib écrit : « وَكَيْفِيَّتُهُ أَنْ يَخْرُجَ مُمْسِكًا لِأَنْفِهِ » ; à moins qu'il ait voulu dire qu'il n'en fait pas une condition.",
      "Al-Ḥaṭṭāb : on a toléré, dans la première situation, que les phalanges se teintent de sang ; à plus forte raison l'intérieur du nez, d'où sort le sang.",
      "Ce qui reste de cette discussion pour la pureté : « وَهُوَ كَوْنُ دَاخِلِ الْأَنْفِ حُكْمُهُ حُكْمُ ظَاهِرِ الْجَسَدِ فِي إزَالَةِ النَّجَاسَةِ », admis par Ibn Hārūn, Ibn ʿAbd as-Salām et Khalīl."
    ],
    divergences: [
      "Concordance — un conseil, non une condition. Al-Ḥaṭṭāb : « وَالظَّاهِرُ مَا قَالَهُ ابْنُ عَبْدِ السَّلَامِ ». Al-Dasūqī : « وَلَيْسَ بِشَرْطٍ فِي الْبِنَاءِ بَلْ الشَّرْطُ التَّحَفُّظُ مِنْ النَّجَاسَةِ », « فَيَكُونُ الْمَسْكُ مِنْ أَعْلَى الْأَنْفِ عَلَى جِهَةِ الْأَوْلَوِيَّةِ فَقَطْ كَمَا فِي خش » (al-Kharashī), « خِلَافًا لِمَا ذَكَرَهُ ابْنُ هَارُونَ ».",
      "Point à comparer — tenir le nez par le haut. Al-Dardīr l'écrit dans le sharḥ (« مِنْ أَعْلَاهُ وَهُوَ مَارِنُهُ »), comme une manière de faire ; al-Ḥaṭṭāb rapporte qu'Ibn ʿAbd as-Salām y voyait « وَفِيهِ تَكَلُّفٌ ».",
      "Complément — sortir pour laver seulement. Al-Dasūqī : « أَيْ لَا يَخْرُجُ إلَّا لِغَسْلِ الدَّمِ فَإِنْ اشْتَغَلَ بِغَيْرِهِ بَعْدَ خُرُوجِهِ بَطَلَتْ صَلَاتُهُ » ; au retour, « وَلِهَذَا لَا يُكَبِّرُ إحْرَامًا إذَا رَجَعَ لِتَكْمِيلِ صَلَاتِهِ بَعْدَ الْغَسْلِ »."
    ],
    exemple: "Le nez d'Ali coule pendant le ẓuhr en groupe. Il sort du rang en pinçant le haut de son nez pour que le sang ne tombe pas sur sa chemise, va droit au point d'eau, lave le sang et revient reprendre sa prière, sans refaire la takbīr d'entrée.",
    erreurs_frequentes: [
      "Croire que la reprise est nulle si l'on n'a pas tenu son nez : ce qui compte est de ne pas se tacher.",
      "Profiter de la sortie pour faire autre chose que laver le sang.",
      "Refaire la takbīr d'entrée en revenant reprendre la prière."
    ],
    termes: [
      { ar: "مَارِن", translit: "mârin", def: "Partie souple du nez ; al-Dardīr l'identifie ici au haut du nez." }
    ],
    quiz: [
      { q: "Mise en situation : un homme sort reprendre sa prière après un saignement ; il ne tient pas son nez, mais se penche pour qu'aucune goutte ne le touche. Sa reprise est-elle valide ?", choix: ["Non, tenir son nez est une condition", "Seulement s'il refait la takbīr", "Oui : tenir son nez est un conseil, la condition est de se garder de l'impureté", "Seulement en groupe"], bonne: 2, explication: "« وَيُحْمَلُ كَلَامُ الذَّخِيرَةِ عَلَى أَنَّ الشَّرْطَ التَّحَفُّظُ مِنْ النَّجَاسَةِ »." },
      { q: "Pour Ibn ʿAbd as-Salām, tenir son nez en sortant est…", choix: ["un simple conseil pour réduire l'impureté", "une condition de validité", "un pilier de la prière", "déconseillé"], bonne: 0, explication: "« لِأَنَّ ذَلِكَ مَحْضُ إرْشَادٍ إلَى مَا يُعِينُهُ عَلَى تَقْلِيلِ النَّجَاسَةِ »." },
      { q: "Pourquoi sort-il ?", choix: ["Pour refaire ses ablutions", "Pour laver le sang, et rien d'autre", "Pour parler à quelqu'un", "Pour changer de vêtement"], bonne: 1, explication: "« وَقَوْلُ الْمُصَنِّفِ لِيَغْسِلَ بَيَانٌ لِمَا يَفْعَلُهُ إذَا خَرَجَ »." },
      { q: "Que pense Ibn ʿAbd as-Salām de l'exigence de tenir le nez par le haut ?", choix: ["Il l'approuve", "Il l'attribue à Mālik", "Il en fait un pilier", "Il la juge excessive : c'est un cas de nécessité qui appelle l'allègement"], bonne: 3, explication: "« وَفِيهِ تَكَلُّفٌ، وَالْمَوْضِعُ مَحِلُّ ضَرُورَةٍ مُنَاسِبٌ لِلتَّخْفِيفِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "478–479" },
    alertes: [
      "Corrigé (campagne de correction) : matn (n° 884). Mawāhib (569/477) et al-Kharashī (91/239) vocalisent « وَيَسْتَدْبِرُ … وَيَطَأُ … وَيَتَكَلَّمُ » ; ces verbes dépendent de « إنْ لَمْ » et al-Dardīr (21604/203–204) porte « يَسْتَدْبِرْ », « يَطَأْ », « يَتَكَلَّمْ » ; al-Ḥaṭṭāb glose « أَنْ لَا يَسْتَدْبِرَ » ; Minaḥ (21614/200) vocalise aussi « وَيَسْتَدْبِرْ » (audit de l'unité 103). Matn : « وَيَسْتَدْبِرْ … وَيَطَأْ … وَيَتَكَلَّمْ ». « نَجَسًا » (Mawāhib) est gardé ; al-Dardīr et al-Kharashī ont « نَجِسًا ».",
      "Segment 06 découpé d'après les conditions énumérées par al-Ḥaṭṭāb : 06a (la sortie), 06b (le lieu le plus proche, qui doit être proche), 06c (ne pas tourner le dos à la qibla) ; la suite du segment est dans les fiches 06d (impureté), 06e (parole) et 06f (celui qui suit l'imam).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 204 (Shamela 21604, page 203)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-06b",
    kitab: "sal", bab: "01", fasl: "03", ordre: 6,
    titre: "Aller au lieu le plus proche où l'on peut laver le sang, et qu'il ne soit pas trop loin",
    titre_ar: "إنْ لَمْ يُجَاوِزْ أَقْرَبَ مَكَانٍ مُمْكِنٍ قَرُبَ",
    objectif: "Connaître les deux premières conditions de la reprise : ne pas dépasser le lieu le plus proche où l'on peut laver le sang, et que ce lieu ne soit pas trop éloigné.",
    matn: "فَيَخْرُجُ مُمْسِكَ أَنْفِهِ لِيَغْسِلَ إنْ لَمْ يُجَاوِزْ أَقْرَبَ مَكَانٍ مُمْكِنٍ قَرُبَ وَيَسْتَدْبِرْ قِبْلَةً بِلَا عُذْرٍ وَيَطَأْ نَجَسًا وَيَتَكَلَّمْ وَلَوْ سَهْوًا",
    regle_pratique: "Pour pouvoir reprendre sa prière, celui qui saigne lave le sang au lieu le plus proche où il le peut, sans aller au-delà (quelques pas de trop ne nuisent pas), et ce lieu ne doit pas être excessivement loin ; sinon, la prière est nulle.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Dépasser le lieu le plus proche où l'on pouvait laver le sang annule la prière (par accord, d'après al-Muqaddimāt) ; un lieu excessivement éloigné l'annule aussi."
    },
    explication: "Première condition : « وَهُوَ أَنْ لَا يُجَاوِزَ أَقْرَبَ مَكَان يُمْكِنُهُ غَسْلُ الدَّمِ فِيهِ فَإِنْ تَعَدَّى الْأَقْرَبَ إلَى غَيْرِهِ بَطَلَتْ صَلَاتُهُ ». Al-Muqaddimāt : « قَالَ فِي الْمُقَدِّمَاتِ بِاتِّفَاقٍ وَذَلِكَ لِأَنَّهُ أَتَى فِي الصَّلَاةِ بِزِيَادَةٍ مُسْتَغْنًى عَنْهَا ». Ibn ʿAbd as-Salām et at-Tawḍīḥ notent : « هَكَذَا قَالُوا وَلَمْ يَفْصِلُوا بَيْنَ الزِّيَادَةِ الْكَثِيرَةِ وَالْقَلِيلَةِ ». Ibn Nājī répond que la sortie est une رُخْصَة (roukhsa), une dispense : « لِأَنَّ خُرُوجَهُ وَغَسْلَ الدَّمِ وَبِنَاءَهُ رُخْصَةٌ فَإِذَا انْضَافَ إلَى ذَلِكَ أَمْرٌ مُسْتَغْنًى عَنْهُ كَثُرَ الْمُنَافِي ». Ibn Farḥūn rapporte d'un commentaire d'al-Jallāb « أَنَّ فِي الزِّيَادَةِ الْيَسِيرَةِ قَوْلَيْنِ ». Al-Ḥaṭṭāb : « وَيَنْبَغِي أَنَّهُ لَا يَخْتَلِفُ فِي أَنَّ مُجَاوَزَتَهُ بِنَحْوِ الْخُطْوَتَيْنِ وَالثَّلَاثِ لَا تَضُرُّ ».\n\n« مُمْكِنٍ » : dépasser un lieu plus proche ne nuit que si l'on pouvait y laver le sang ; « وَأَمَّا إذَا لَمْ يُمْكِنْهُ الْغَسْلُ فِيهِ فَلَا تَضُرُّ مُجَاوَزَتُهُ فِي الْبِنَاءِ », et « وَالْمُرَادُ بِالْمُمْكِنِ مَا يُمْكِنُهُ الْوُصُولُ إلَيْهِ قَالَهُ ابْنُ رَاشِدٍ ».\n\nSeconde condition, « قَرُبَ » : « وَقَوْلُهُ قَرُبَ هَذَا هُوَ الشَّرْطُ الثَّانِي » ; « فَإِنْ كَانَ بَعِيدًا بَطَلَتْ الصَّلَاةُ ». Le « plus proche » peut être loin en lui-même, d'où ce second mot. Mais al-Ḥaṭṭāb remarque : « شَرْطُ الْمُصَنِّفِ أَنْ يَكُونَ الْمَكَانُ قَرِيبًا وَاَلَّذِي فِي كَلَامِ غَيْرِهِ إلَّا أَنْ يَكُونَ الْمَكَانُ بَعِيدًا جِدًّا ». Al-Lakhmī et Ibn Ḥabīb : « وَيَطْلُبُ الْمَاءَ مَا لَمْ يَبْعُدْ جِدًّا » ; al-Muqaddimāt : « مَا لَمْ يَتَفَاحَشْ بُعْدُ الْمَوْضِعِ الَّذِي يَغْسِلُ فِيهِ ». D'où sa conclusion : « وَالظَّاهِرُ مَا تَقَدَّمَ وَأَنَّ الصَّلَاةَ لَا تَبْطُلُ إلَّا إذَا تَفَاحَشَ بُعْدُ الْمَكَانِ ».",
    aqwal: [
      { auteur: "Ibn Rushd (al-Muqaddimāt)", avis: "Dépasser le lieu le plus proche annule la prière, par accord.", statut: "non_precise" },
      { auteur: "Un commentaire d'al-Jallāb (rapporté par Ibn Farḥūn ; l'auteur d'al-Jamʿ selon al-Ḥaṭṭāb)", avis: "Pour un petit dépassement, deux avis.", statut: "qawl" },
      { auteur: "Al-Lakhmī ; Ibn Ḥabīb (aṭ-Ṭirāz) ; al-Muqaddimāt ; adh-Dhakhīra ; at-Tawḍīḥ", avis: "Seul un lieu excessivement éloigné empêche la reprise.", statut: "non_precise" },
      { auteur: "Ibn Hārūn (d'après Ibn Nājī)", avis: "Il rapporte « on a dit » qu'un éloignement excessif oblige à interrompre, comme s'il s'en démarquait ; Ibn Nājī en déduit qu'il admettrait la reprise même alors.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr, « (إنْ لَمْ يُجَاوِزْ أَقْرَبَ مَكَان مُمْكِنٍ) فِيهِ الْغُسْلُ إلَى أَبْعَدَ مِنْهُ فَإِنْ لَمْ يُمْكِنْ لَمْ تَضُرَّ مُجَاوَرَتُهُ » ; « وَيُشْتَرَطُ فِي الْأَقْرَبِ مِنْ غَيْرِهِ أَنْ يَكُونَ قَرِيبًا فِي نَفْسِهِ » ; al-Dasūqī : « أَيْ تَفَاحَشَ بُعْدُهُ كَمَا فِي عِبَارَاتِهِمْ فَمُطْلَقُ الْبُعْدِ لَا يَمْنَعُ مِنْ الْبِنَاءِ ».",
    tarjih_hattab: "Deux ou trois pas de trop ne nuisent pas ; et seul un éloignement excessif annule : « وَالظَّاهِرُ مَا تَقَدَّمَ وَأَنَّ الصَّلَاةَ لَا تَبْطُلُ إلَّا إذَا تَفَاحَشَ بُعْدُ الْمَكَانِ ».",
    tanbihat: [
      "Farʿ : l'eau vendue au prix habituel, qu'il peut payer sans en avoir besoin, et qu'il dépasse pour aller ailleurs : « فَالظَّاهِرُ أَنَّ ذَلِكَ يُبْطِلُ صَلَاتَهُ وَلَمْ أَرَهُ مَنْصُوصًا » ; s'il n'a pas le prix, en a besoin ou qu'on lui demande plus, il peut aller plus loin.",
      "Farʿ : « وَيَجُوزُ لَهُ أَنْ يَشْتَرِيَ الْمَاءَ فِي الصَّلَاةِ بِالْإِشَارَةِ وَالْمُعَاطَاةِ », comme Ibn Farḥūn permet de conclure une vente par un geste léger en prière ; à plus forte raison pour la nécessité de la prière. La مُعَاطَاة (mouʿâtât) est l'échange sans paroles, de la main à la main.",
      "Ibn Hārūn : al-Ḥaṭṭāb refuse de lui prêter la reprise malgré un éloignement excessif : « لَا يَنْبَغِي أَنْ يُحْمَلَ كَلَامُ ابْنِ هَارُونَ عَلَى الْبِنَاءِ وَلَوْ تَفَاحَشَ الْبُعْدُ », contraire aux textes de l'école.",
      "Farʿ (l'auteur d'al-Jamʿ) : « إذَا رَعَفَ الْمُتَيَمِّمُ فِي الصَّلَاةِ وَوَجَدَ مَا يَغْسِلُ بِهِ الدَّمَ فَإِنَّهُ يَغْسِلُهُ وَيَبْنِي وَلَا يَبْطُلُ تَيَمُّمُهُ » ; aṭ-Ṭirāz se demande s'il en va de même pour qui a choisi d'interrompre."
    ],
    divergences: [
      "Concordance — quelques pas de trop. Al-Ḥaṭṭāb : « بِنَحْوِ الْخُطْوَتَيْنِ وَالثَّلَاثِ لَا تَضُرُّ ». Al-Dasūqī : « فَظَاهِرُ كَلَامِهِمْ بُطْلَانُهَا وَلَوْ كَانَتْ الْمُجَاوَزَةُ بِمِثْلِ مَا يُغْتَفَرُ لِسُتْرَةٍ أَوْ فُرْجَةٍ » ; « وَلَكِنْ قَالَ ح يَنْبَغِي الْجَزْمُ بِاغْتِفَارِ الْمُجَاوَزَةِ بِمِثْلِ الْخُطْوَتَيْنِ وَالثَّلَاثِ » (ح : Muḥammad al-Ḥaṭṭāb).",
      "Concordance — seul l'éloignement excessif. Al-Ḥaṭṭāb : « إلَّا إذَا تَفَاحَشَ بُعْدُ الْمَكَانِ ». Al-Dasūqī : « فَمُطْلَقُ الْبُعْدِ لَا يَمْنَعُ مِنْ الْبِنَاءِ » (d'après son maître al-ʿAdawī, « قَالَهُ شَيْخُنَا »).",
      "Concordance — acheter l'eau. Al-Ḥaṭṭāb : « بِالْإِشَارَةِ وَالْمُعَاطَاةِ ». Al-Dasūqī : « وَيَجِبُ عَلَيْهِ شِرَاءُ الْمَاءِ إذَا وَجَدَهُ يُبَاعُ فِي أَقْرَبِ مَكَان بِالْمُعَاطَاةِ ».",
      "Complément — acheter en parlant. Al-Dasūqī, d'après عبق (ʿAbd al-Bāqī az-Zurqānī) : « فَإِنْ لَمْ يُمْكِنْ شِرَاؤُهُ بِالْإِشَارَةِ فَبِالْكَلَامِ وَلَا يَضُرُّ ذَلِكَ لِأَنَّهُ كَلَامٌ لِإِصْلَاحِهَا ». Al-Ḥaṭṭāb ne le dit pas dans ce passage.",
      "Concordance — celui qui a fait le tayammoum. Al-Ḥaṭṭāb (al-Jamʿ) : « وَلَا يَبْطُلُ تَيَمُّمُهُ ». Al-Dasūqī : « وَلَوْ كَانَ مُتَيَمِّمًا لِأَنَّ مَا يَحْصُلُ مِنْهُ مُلْحَقٌ بِأَحْكَامِ الصَّلَاةِ »."
    ],
    exemple: "Pendant la prière à la mosquée, le nez de Mehdi coule. Il y a un robinet dans la cour, à vingt pas, et la salle d'ablutions est plus loin. Il va au robinet de la cour : s'il passait devant pour aller à la salle d'ablutions, il ne pourrait plus reprendre sa prière.",
    erreurs_frequentes: [
      "Aller au point d'eau qu'on préfère plutôt qu'au plus proche.",
      "Croire que deux ou trois pas de trop annulent la prière.",
      "Croire qu'un point d'eau un peu éloigné empêche la reprise : seul un éloignement excessif l'empêche."
    ],
    termes: [
      { ar: "رُخْصَة", translit: "roukhsa", def: "Dispense, allègement accordé contre la règle ordinaire (ici, sortir laver le sang puis reprendre la prière)." },
      { ar: "مُعَاطَاة", translit: "mouʿâtât", def: "Échange sans paroles, de la main à la main (on donne le prix et on reçoit la marchandise)." }
    ],
    quiz: [
      { q: "Mise en situation : en allant laver le sang, un fidèle passe devant un robinet en état de marche pour aller à un autre, plus loin. Peut-il reprendre sa prière ?", choix: ["Non : il a dépassé le lieu le plus proche où il pouvait laver le sang", "Oui, toujours", "Oui, s'il revient vite", "Oui, s'il prie par gestes"], bonne: 0, explication: "« فَإِنْ تَعَدَّى الْأَقْرَبَ إلَى غَيْرِهِ بَطَلَتْ صَلَاتُهُ »." },
      { q: "Et si le robinet le plus proche était hors d'usage ?", choix: ["Sa prière est nulle", "Il peut aller au suivant sans dommage", "Il doit prier par gestes", "Il doit faire le tayammoum"], bonne: 1, explication: "« وَأَمَّا إذَا لَمْ يُمْكِنْهُ الْغَسْلُ فِيهِ فَلَا تَضُرُّ مُجَاوَزَتُهُ فِي الْبِنَاءِ »." },
      { q: "Selon al-Ḥaṭṭāb, quel éloignement empêche la reprise ?", choix: ["Tout éloignement", "Plus de dix pas", "Seul un éloignement excessif", "Aucun"], bonne: 2, explication: "« وَأَنَّ الصَّلَاةَ لَا تَبْطُلُ إلَّا إذَا تَفَاحَشَ بُعْدُ الْمَكَانِ »." },
      { q: "Comment peut-il acheter l'eau sans quitter la prière ?", choix: ["Il ne peut pas", "En négociant à voix haute", "Après le salut seulement", "Par un geste, en donnant le prix de la main à la main"], bonne: 3, explication: "« وَيَجُوزُ لَهُ أَنْ يَشْتَرِيَ الْمَاءَ فِي الصَّلَاةِ بِالْإِشَارَةِ وَالْمُعَاطَاةِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "479–480" },
    alertes: [
      "Al-Ḥaṭṭāb devine que le « commentaire d'al-Jallāb » cité par Ibn Farḥūn est l'auteur d'al-Jamʿ (« وَكَأَنَّهُ يُشِيرُ إلَى صَاحِبِ الْجَمْعِ ») ; identification non certaine.",
      "Matn corrigé comme dans la fiche 06a (n° 884).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 204 (Shamela 21604, page 203)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-06c",
    kitab: "sal", bab: "01", fasl: "03", ordre: 6,
    titre: "Ne pas tourner le dos à la qibla sans excuse",
    titre_ar: "وَيَسْتَدْبِرْ قِبْلَةً بِلَا عُذْرٍ",
    objectif: "Connaître la troisième condition de la reprise : ne pas tourner le dos à la qibla en allant laver le sang, sauf si l'eau est dans cette direction.",
    matn: "فَيَخْرُجُ مُمْسِكَ أَنْفِهِ لِيَغْسِلَ إنْ لَمْ يُجَاوِزْ أَقْرَبَ مَكَانٍ مُمْكِنٍ قَرُبَ وَيَسْتَدْبِرْ قِبْلَةً بِلَا عُذْرٍ وَيَطَأْ نَجَسًا وَيَتَكَلَّمْ وَلَوْ سَهْوًا",
    regle_pratique: "En allant laver le sang, on ne tourne pas le dos à la qibla sans raison ; si l'eau est derrière soi, on peut lui tourner le dos ; sans excuse, la reprise n'est plus possible.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Tourner le dos à la qibla sans excuse annule la prière, d'après al-Ḥaṭṭāb ; le dos tourné par oubli est discuté (voir les divergences)."
    },
    explication: "Troisième condition : « وَهُوَ أَنْ لَا يَسْتَدْبِرَ الْقِبْلَةَ مِنْ غَيْرِ عُذْرٍ فَإِنْ اسْتَدْبَرَهَا مِنْ غَيْرِ عُذْرٍ بَطَلَتْ صَلَاتُهُ ». L'اِسْتِدْبَارُ الْقِبْلَةِ (istidbârou l-qibla) est le fait de lui tourner le dos.\n\nAl-Lakhmī : « وَإِذَا اسْتَدْبَرَ الرَّاعِفُ الْقِبْلَةَ لِطَلَبِهِ الْمَاءَ لَمْ تَبْطُلْ صَلَاتُهُ ». Aṭ-Ṭirāz : « إنْ أَمْكَنَهُ طَلَبُ الْمَاءِ وَهُوَ مُسْتَقْبِلٌ الْقِبْلَةَ فَلَا يَسْتَدْبِرُهَا وَإِنْ اسْتَدْبَرَهَا لِلضَّرُورَةِ فَلَا شَيْءَ عَلَيْهِ ». Adh-Dhakhīra : « وَلَا يُشْتَرَطُ اسْتِقْبَالُ الْقِبْلَةِ قَالَهُ اللَّخْمِيّ وَصَاحِبُ الطِّرَازِ », c'est-à-dire en cas de nécessité ; Ibn Nājī dit de même d'après le sens apparent de la Mudawwana. Al-Ḥaṭṭāb en tire le sens de « sans excuse » : « وَقَدْ عُلِمَ مِنْ كَلَامِهِمْ أَنَّ الضَّرُورَةَ هُوَ كَوْنُ الْمَاءِ فِي غَيْرِ جِهَةِ الْقِبْلَةِ ». Ibn Ghāzī : « كَذَا صَرَّحَ بِهِ ابْنُ الْعَرَبِيِّ وَهُوَ الْمَفْهُومُ مِنْ كَلَامِ اللَّخْمِيِّ وَسَنَد ».",
    aqwal: [
      { auteur: "Al-Lakhmī ; aṭ-Ṭirāz ; adh-Dhakhīra ; Ibn Nājī (sens apparent de la Mudawwana), suivis par Khalīl", avis: "On ne tourne pas le dos à la qibla sans nécessité ; pour aller à l'eau, on le peut.", statut: "non_precise" },
      { auteur: "Al-Qāḍī ʿAbd al-Wahhāb (rapporté par Ibn Farḥūn)", avis: "Il sort comme il peut, qu'il tourne le dos à la qibla ou non ; il est recommandé de lui faire face autant que possible.", statut: "non_precise" },
      { auteur: "Al-Qāḍī Abū Bakr (rapporté par Ibn Farḥūn)", avis: "Il ne sort qu'à condition de ne pas tourner le dos à la qibla ; Ibn Farḥūn : « وَهُوَ قَوْلٌ بَعِيدٌ ».", statut: "qawl" },
      { auteur: "Avis rapporté par ash-Shabībī (« غَيْرُهُ »)", avis: "Tourner le dos à la qibla, même pour l'eau, annule la prière.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr, « (وَ) إنْ لَمْ (يَسْتَدْبِرْ قِبْلَةً بِلَا عُذْرٍ) فَإِنْ اسْتَدْبَرَهَا لِغَيْرِهِ بَطَلَتْ » ; al-Dasūqī : « وَمَا ذَكَرَهُ الْمُصَنِّفُ مِنْ اشْتِرَاطِ الِاسْتِقْبَالِ فِي الْبِنَاءِ إلَّا لِعُذْرٍ هُوَ الْمَشْهُورُ مِنْ الْمَذْهَبِ ».",
    tarjih_hattab: "Si l'eau proche est derrière lui et une eau plus lointaine devant, il va à la plus proche : « وَاَلَّذِي أَرَاهُ أَنْ يَذْهَبَ إلَى الْمَكَانِ الْقَرِيبِ وَإِنْ اسْتَدْبَرَ الْقِبْلَةَ » … « لِأَنَّ تَرْكَ الِاسْتِقْبَالِ أَخَفُّ مِنْ كَثْرَةِ الْأَفْعَالِ الْمُنَافِيَةِ لِلصَّلَاةِ ».",
    tanbihat: [
      "Première remarque : Ibn Ghāzī donne Ibn al-ʿArabī comme favorable à Khalīl, mais Ibn Farḥūn et l'auteur d'al-Jamʿ rapportent le contraire : « الْمَعْرُوفُ مِنْ الْمَذْهَبِ أَنَّهُ يَخْرُجُ كَيْفَمَا أَمْكَنَهُ سَوَاءٌ اسْتَدْبَرَ الْقِبْلَةَ فِي خُرُوجِهِ أَوْ لَا », « إلَّا أَنَّهُ يُسْتَحَبُّ لَهُ الْمُحَافَظَةُ عَلَى اسْتِقْبَالِ الْقِبْلَةِ مَا أَمْكَنَهُ قَالَهُ الْقَاضِي عَبْدُ الْوَهَّابِ » ; « وَقَالَ الْقَاضِي أَبُو بَكْرٍ لَا يَخْرُجُ إلَّا بِشَرْطِ أَنْ لَا يَسْتَدْبِرَ الْقِبْلَةَ وَهُوَ قَوْلٌ بَعِيدٌ ».",
      "Deuxième remarque : le début de ce que disent Ibn Farḥūn et l'auteur d'al-Jamʿ s'accorde avec Khalīl, mais la recommandation de faire face à la qibla s'en écarte : « أَوَّلُهُ مُوَافِقٌ لِكَلَامِ الْمُصَنِّفِ وَمَا تَقَدَّمَ وَقَوْلُهُ إلَّا أَنَّهُ يُسْتَحَبُّ لَهُ مُخَالِفٌ لَهُ ».",
      "Ash-Shabībī, après avoir cité al-Lakhmī : « وَخَالَفَهُ غَيْرُهُ فِي ذَلِكَ وَقَالَ بِالْبُطْلَانِ ».",
      "Troisième remarque : eau proche derrière soi, eau plus lointaine vers la qibla. Al-Ḥaṭṭāb n'a pas trouvé de texte ; il choisit l'eau proche (tarjīḥ)."
    ],
    divergences: [
      "Concordance — la condition, sauf excuse. Al-Ḥaṭṭāb : « فَإِنْ اسْتَدْبَرَهَا مِنْ غَيْرِ عُذْرٍ بَطَلَتْ صَلَاتُهُ ». Al-Dardīr : « فَإِنْ اسْتَدْبَرَهَا لِغَيْرِهِ بَطَلَتْ » ; al-Dasūqī : « أَيْ بِأَنْ لَمْ يَسْتَدْبِرْ أَصْلًا أَوْ اسْتَدْبَرَ عَمْدًا لِعُذْرٍ كَكَوْنِ الْمَاءِ جِهَةَ الِاسْتِدْبَارِ ».",
      "Point à comparer — à qui attribuer « il sort comme il peut ». Al-Ḥaṭṭāb (d'après Ibn Farḥūn) l'attribue à ʿAbd al-Wahhāb et prête au Qāḍī Abū Bakr la condition stricte. Al-Dasūqī : « وَقَالَ عَبْدُ الْوَهَّابِ وَابْنُ الْعَرَبِيِّ وَجَمَاعَةٌ يَخْرُجُ كَيْفَمَا أَمْكَنَهُ ». Ibn Ghāzī (chez al-Ḥaṭṭāb) donnait Ibn al-ʿArabī comme tenant de la condition de Khalīl.",
      "Complément — le dos tourné par oubli. Al-Dasūqī : « وَإِنْ اسْتَدْبَرَ الْقِبْلَةَ نَاسِيًا بِلَا عُذْرٍ فَهَلْ هُوَ كَالِاسْتِدْبَارِ عَمْدًا أَوْ يَكُونُ كَالْكَلَامِ نِسْيَانًا قَالَ شَيْخُنَا وَالظَّاهِرُ الثَّانِي » (son maître al-ʿAdawī). Al-Ḥaṭṭāb n'en parle pas.",
      "Complément — choisir entre deux chemins. Al-Ḥaṭṭāb : l'eau proche, même en tournant le dos. Al-Dasūqī, d'après عبق (ʿAbd al-Bāqī az-Zurqānī) : « يُقَدِّمُ اسْتِدْبَارًا لَا يُلَابِسُ فِيهِ نَجِسًا عَلَى اسْتِقْبَالٍ مَعَ وَطْءِ نَجِسٍ لَا يُغْتَفَرُ » ; d'après المج (al-Majmūʿ d'al-Amīr) : « وَالظَّاهِرُ تَقْدِيمُ الْقَرِيبِ مَعَ مُلَابَسَةِ نَجَاسَةٍ عَلَى بَعِيدٍ خَلَا مِنْهَا »."
    ],
    exemple: "Dans une mosquée, le seul point d'eau est derrière les rangs. Le nez de Rayan coule pendant la prière : il se retourne, tourne donc le dos à la qibla, va laver le sang et revient reprendre sa prière. Son retournement est excusé, car l'eau est derrière lui.",
    erreurs_frequentes: [
      "Croire qu'il est interdit de tourner le dos à la qibla même quand l'eau est derrière soi.",
      "Se retourner sans raison (pour regarder quelqu'un, par exemple) en allant laver le sang.",
      "Faire un grand détour pour garder la qibla en face, au lieu d'aller à l'eau la plus proche."
    ],
    termes: [
      { ar: "اِسْتِدْبَارُ الْقِبْلَةِ", translit: "istidbârou l-qibla", def: "Le fait de tourner le dos à la qibla." },
      { ar: "عُذْر", translit: "ʿoudhr", def: "Excuse : circonstance qui justifie une dispense (ici, l'eau qui se trouve derrière soi)." }
    ],
    quiz: [
      { q: "Mise en situation : le seul point d'eau est derrière les rangs ; celui qui saigne se retourne pour y aller. Peut-il reprendre sa prière ?", choix: ["Oui : l'eau derrière lui est une excuse", "Non, jamais", "Seulement s'il marche à reculons", "Seulement s'il prie par gestes"], bonne: 0, explication: "« وَقَدْ عُلِمَ مِنْ كَلَامِهِمْ أَنَّ الضَّرُورَةَ هُوَ كَوْنُ الْمَاءِ فِي غَيْرِ جِهَةِ الْقِبْلَةِ »." },
      { q: "Que se passe-t-il s'il tourne le dos à la qibla sans aucune raison ?", choix: ["Rien", "Il fait une prosternation d'oubli", "Il refait la takbīr", "Sa prière est nulle"], bonne: 3, explication: "« فَإِنْ اسْتَدْبَرَهَا مِنْ غَيْرِ عُذْرٍ بَطَلَتْ صَلَاتُهُ »." },
      { q: "Eau proche derrière lui, eau plus lointaine devant : que choisit al-Ḥaṭṭāb ?", choix: ["L'eau lointaine, pour garder la qibla", "Il interrompt la prière", "L'eau proche, car laisser la qibla est plus léger que multiplier les gestes", "Il attend sur place"], bonne: 2, explication: "« لِأَنَّ تَرْكَ الِاسْتِقْبَالِ أَخَفُّ مِنْ كَثْرَةِ الْأَفْعَالِ الْمُنَافِيَةِ لِلصَّلَاةِ »." },
      { q: "Comment Ibn Farḥūn juge-t-il l'avis du Qāḍī Abū Bakr (ne jamais tourner le dos à la qibla) ?", choix: ["C'est l'avis de l'école", "C'est un avis éloigné, sur lequel personne ne s'appuie", "C'est l'avis de Mālik", "C'est le plus prudent"], bonne: 1, explication: "« وَهُوَ قَوْلٌ بَعِيدٌ لَمْ يُعَوِّلْ عَلَيْهِ أَحَدٌ مِنْ الشُّيُوخِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "480–481" },
    alertes: [
      "Le passage ne dit pas qui est « al-Qāḍī Abū Bakr » ; al-Ḥaṭṭāb, en opposant ce rapport à celui d'Ibn Ghāzī sur Ibn al-ʿArabī, semble l'identifier à lui. Identification non affirmée dans la fiche.",
      "Matn corrigé comme dans la fiche 06a (n° 884).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 204–205 (Shamela 21604, pages 203–204)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-06d",
    kitab: "sal", bab: "01", fasl: "03", ordre: 6,
    titre: "Ne pas marcher sur une impureté en allant laver le sang",
    titre_ar: "وَيَطَأْ نَجَسًا",
    objectif: "Savoir quelles impuretés foulées en chemin empêchent la reprise de la prière, et lesquelles sont tolérées.",
    matn: "فَيَخْرُجُ مُمْسِكَ أَنْفِهِ لِيَغْسِلَ إنْ لَمْ يُجَاوِزْ أَقْرَبَ مَكَانٍ مُمْكِنٍ قَرُبَ وَيَسْتَدْبِرْ قِبْلَةً بِلَا عُذْرٍ وَيَطَأْ نَجَسًا وَيَتَكَلَّمْ وَلَوْ سَهْوًا",
    regle_pratique: "En allant laver le sang, celui qui veut reprendre sa prière ne doit pas marcher sur une impureté : des excréments humains frais annulent la prière dans tous les cas ; la fiente et l'urine des bêtes, inévitables dans les rues, sont tolérées si on les foule par oubli ou par nécessité, non exprès.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Fouler des excréments frais annule la prière, par accord ; les fouler secs par oubli : deux avis (nullité ou non) ; fouler exprès, sans nécessité, même la fiente des bêtes : nullité selon al-Ḥaṭṭāb et al-Dasūqī."
    },
    explication: "Quatrième condition de la reprise : « وَهُوَ أَنْ لَا يَطَأَ فِي مَشْيِهِ عَلَى نَجَاسَةٍ ». Le matn parle sans distinction : « وَظَاهِرُهُ مُطْلَقًا سَوَاءٌ كَانَتْ رَطْبَةً أَوْ يَابِسَةً », fiente des bêtes ou autre chose, exprès ou par oubli. Ibn al-Ḥājib : « غَيْرُ مُتَكَلِّمٍ وَلَا مَاشٍ عَلَى نَجَاسَةٍ », et il rapporte quatre avis, dont « فَثَالِثُهَا يَبْطُلُ فِي الْمُضِيِّ لَا فِي الْعَوْدِ إلَيْهَا وَرَابِعُهَا عَكْسُهُ ».\n\nLes textes de l'école distinguent. Al-Muqaddimāt : « إنْ وَطِئَ عَلَى نَجَاسَةٍ رَطْبَةٍ اُنْتُقِضَتْ صَلَاتُهُ بِاتِّفَاقٍ » ; pour le قَشْب (qachb), l'excrément sec, « وَاخْتُلِفَ إنْ مَشَى عَلَى قَشَبٍ يَابِسٍ فَقَالَ ابْنُ سَحْنُونٍ تُنْتَقَضُ صَلَاتُهُ وَقَالَ ابْنُ عَبْدُوسٍ لَا تُنْتَقَضُ ». La fiente et l'urine des bêtes dans la rue ne l'annulent pas, « لِأَنَّهُ مُضْطَرٌّ إلَى الْمَشْيِ فِي الطَّرِيقِ لِغَسْلِ الدَّمِ » (« قَالَهُ ابْنُ حَارِثٍ »). L'auteur d'al-Jamʿ réserve la divergence à celui qui ne savait pas : « وَأَمَّا إذَا تَعَمَّدَ الْمَشْيَ عَلَيْهَا بَطَلَتْ صَلَاتُهُ بِلَا خِلَافٍ ». Ibn Farḥūn explique la tolérance des bêtes « فَمُعَلَّلٌ بِضَرُورَةِ الْمَشْيِ عَلَيْهَا لِكَثْرَتِهَا فِي الطُّرُقَاتِ وَلِلِاخْتِلَافِ أَيْضًا فِي نَجَاسَتِهَا » ; le sang au-delà du toléré, « وَزِبْلُ الْكِلَابِ وَمَا فِي مَعْنَى ذَلِكَ مِنْ النَّجَاسَاتِ فَغَيْرُ مُغْتَفَرٍ ». At-Tawḍīḥ : « وَلَمْ أَرَ فِي مَسْأَلَةِ النَّجَاسَةِ إلَّا الْقَوْلَيْنِ ».\n\nBilan d'al-Ḥaṭṭāb : « تَحَصَّلَ مِنْ هَذَا أَنَّ مَشْيَهُ عَلَى أَرْوَاثِ الدَّوَابِّ وَأَبْوَالِهَا غَيْرُ مُبْطِلٍ », et « وَظَاهِرُ كَلَامِهِمْ أَنَّ ذَلِكَ لَا يُبْطِلُ وَلَوْ كَانَتْ رَطْبَةً » ; al-Jazūlī : « وَالنَّجَاسَةُ الْمُرَادَةُ هِيَ الْعُذْرَةُ ». Les autres impuretés (excréments humains, urine, sang, fiente des chiens et des poules qui mangent des impuretés) : « فَإِنْ كَانَتْ رَطْبَةً بَطَلَتْ صَلَاتُهُ بِاتِّفَاقٍ وَكَذَا إنْ كَانَتْ يَابِسَةً وَوَطِئَهَا عَامِدًا » ; sèches et foulées par oubli, deux avis, et « فَظَاهِرُ كَلَامِ الْمُصَنِّفِ أَنَّهُ مَشَى عَلَى الْبُطْلَانِ وَهُوَ الْقِيَاسُ ».",
    aqwal: [
      { auteur: "Ibn Rushd (al-Muqaddimāt) ; l'auteur d'al-Jamʿ ; Ibn Farḥūn", avis: "Marcher sur une impureté fraîche (excréments) annule la prière, par accord.", statut: "non_precise" },
      { auteur: "Ibn Saḥnūn (al-Muqaddimāt)", avis: "Marcher sur des excréments secs annule la prière.", statut: "qawl" },
      { auteur: "Ibn ʿAbdūs (al-Muqaddimāt)", avis: "Marcher sur des excréments secs ne l'annule pas.", statut: "qawl" },
      { auteur: "Ibn Ḥārith (al-Muqaddimāt) ; Ibn Rāshid (al-Jamʿ) ; al-Jazūlī", avis: "La fiente et l'urine des bêtes, foulées dans la rue en allant laver le sang, ne l'annulent pas.", statut: "non_precise" },
      { auteur: "Ibn al-Ḥājib", avis: "Quatre avis, dont : nullité à l'aller seulement, ou au retour seulement.", statut: "qawl" }
    ],
    muatamad: "Confirmé avec la distinction des impuretés : al-Dardīr, « (وَ) إنْ لَمْ (يَطَأْ نَجِسًا) عَامِدًا مُخْتَارًا » ; al-Dasūqī : « وَاَلَّذِي يُفِيدُهُ النَّقْلُ كَمَا فِي ح وَالْمَوَّاقِ أَنَّ مَا كَانَ مِنْ أَرْوَاثِ الدَّوَابِّ وَأَبْوَالِهَا فَهُوَ غَيْرُ مُبْطِلٍ إذَا وَطِئَهَا نِسْيَانًا أَوْ اضْطِرَارًا » ; pour les excréments humains, « فَإِنْ كَانَ رَطْبًا فَمُبْطِلٌ اتِّفَاقًا » ; secs et foulés par oubli ou nécessité, « فَقَوْلَانِ الْبُطْلَانُ لِابْنِ سَحْنُونٍ وَهُوَ الْأَظْهَرُ وَالثَّانِي عَدَمُ الْبُطْلَانِ لِابْنِ عَبْدُوسٍ ».",
    tarjih_hattab: "La fiente des bêtes n'est tolérée que foulée par oubli ou par nécessité : « قُلْتُ وَيَنْبَغِي أَنْ يُقَيَّدَ بِمَا إذَا وَطِئَهَا نَاسِيًا أَوْ مُضْطَرًّا لِذَلِكَ » ; exprès, sans excuse, « فَيَنْبَغِي أَنْ تَبْطُلَ صَلَاتُهُ لِانْتِفَاءِ الْعِلَّةِ الَّتِي هِيَ الضَّرُورَةُ ».",
    tanbihat: [
      "Deuxième remarque : toucher le sang de son nez en le lavant est toléré : « مُبَاشَرَتُهُ لِغَسْلِ الدَّمِ مِنْ أَنْفِهِ مُغْتَفَرٌ أَيْضًا ».",
      "Troisième remarque : la nullité suppose qu'il s'en aperçoit avant la fin de la prière : « وَأَمَّا إنْ لَمْ يَعْلَمْ بِذَلِكَ إلَّا بَعْدَ الصَّلَاةِ فَإِنَّهُ يُعِيدُ فِي الْوَقْتِ ».",
      "Quatrième remarque (at-Tanbīhāt) : « الْقَشْبُ بِفَتْحِ الْقَافِ وَسُكُونِ الشِّينِ الْمُعْجَمَةِ الْعُذْرَةُ الْيَابِسَةُ » ; « وَفَسَّرَهُ بَعْضُهُمْ بِأَرْوَاثِ الدَّوَابِّ وَأَبْوَالِهَا وَلَيْسَ بِصَحِيحٍ ».",
      "Cinquième remarque : le matn est général, « لَكِنْ يُسْتَثْنَى مِنْهُ أَرْوَاثُ الدَّوَابِّ وَأَبْوَالُهَا وَقَدْ اسْتَثْنَاهَا فِي الشَّامِلِ »."
    ],
    divergences: [
      "Concordance — la fiente des bêtes. Al-Ḥaṭṭāb : tolérée par oubli ou nécessité, non exprès. Al-Dasūqī : « وَإِنْ وَطِئَهَا عَمْدًا مُخْتَارًا بَطَلَتْ » ; et pour le matn : « فَمُرَادُ الْمُصَنِّفِ بِالنَّجِسِ الْعَذِرَةُ وَنَحْوُهَا دُونَ أَرْوَاثِ الدَّوَابِّ وَأَبْوَالِهَا ».",
      "Concordance — les excréments secs foulés par oubli. Al-Ḥaṭṭāb : « وَهُوَ الْقِيَاسُ » (nullité). Al-Dasūqī : « الْبُطْلَانُ لِابْنِ سَحْنُونٍ وَهُوَ الْأَظْهَرُ ».",
      "Point à comparer — la formule d'al-Dardīr. Al-Dardīr : « عَامِدًا مُخْتَارًا » (seul le pas volontaire compterait). Al-Dasūqī : « وَهَذَا مُخَالِفٌ لِلنَّقْلِ », car les excréments frais annulent même par oubli.",
      "Point à comparer — celui qui ne s'en aperçoit qu'après la prière. Al-Ḥaṭṭāb : « فَإِنَّهُ يُعِيدُ فِي الْوَقْتِ ». Al-Dasūqī, sur les deux avis pour l'oubli : « ظَاهِرُهُ سَوَاءً عَلِمَ النَّاسُ بِذَلِكَ وَهُوَ فِي الصَّلَاةِ أَوْ بَعْدَهَا وَهُوَ كَذَلِكَ خِلَافًا لِمَا فِي عبق » (ʿAbd al-Bāqī az-Zurqānī)."
    ],
    exemple: "En sortant de la mosquée pour laver le sang de son nez, Karim traverse une ruelle où passent des ânes ; il ne peut éviter un peu de fiente. Sa reprise reste possible. S'il avait marché exprès dans des excréments frais au lieu de les contourner, il ne pourrait plus reprendre sa prière.",
    erreurs_frequentes: [
      "Croire que toute impureté foulée en chemin annule la prière : la fiente et l'urine des bêtes, inévitables dans les rues, sont tolérées.",
      "Croire qu'on peut marcher exprès dans la fiente des bêtes quand on peut l'éviter.",
      "Confondre le qachb (excrément humain sec) avec la fiente des bêtes."
    ],
    termes: [
      { ar: "قَشْب", translit: "qachb", def: "Excrément humain sec (selon at-Tanbīhāt), non la fiente des bêtes." },
      { ar: "أَرْوَاثُ الدَّوَابِّ", translit: "arwâthou d-dawâbb", def: "Fiente des bêtes de somme (chevaux, ânes, mulets), fréquente dans les rues." }
    ],
    quiz: [
      { q: "Mise en situation : en allant laver le sang, un fidèle marche par inadvertance sur de la fiente d'âne dans la rue. Peut-il reprendre sa prière ?", choix: ["Non, jamais", "Seulement s'il refait ses ablutions", "Oui : la fiente des bêtes, foulée par oubli ou nécessité, est tolérée", "Seulement si elle est sèche"], bonne: 2, explication: "« تَحَصَّلَ مِنْ هَذَا أَنَّ مَشْيَهُ عَلَى أَرْوَاثِ الدَّوَابِّ وَأَبْوَالِهَا غَيْرُ مُبْطِلٍ »." },
      { q: "Et s'il marche sur des excréments humains frais ?", choix: ["Sa prière est nulle, par accord", "Il peut reprendre", "Il fait une prosternation d'oubli", "Il essuie sa chaussure et reprend"], bonne: 0, explication: "« إنْ وَطِئَ عَلَى نَجَاسَةٍ رَطْبَةٍ اُنْتُقِضَتْ صَلَاتُهُ بِاتِّفَاقٍ »." },
      { q: "Que pense al-Ḥaṭṭāb de celui qui foule exprès la fiente des bêtes alors qu'il pouvait l'éviter ?", choix: ["C'est toléré", "C'est recommandé", "Il doit refaire ses ablutions", "Sa prière devrait être nulle, car la raison de la tolérance (la nécessité) manque"], bonne: 3, explication: "« فَيَنْبَغِي أَنْ تَبْطُلَ صَلَاتُهُ لِانْتِفَاءِ الْعِلَّةِ الَّتِي هِيَ الضَّرُورَةُ »." },
      { q: "Que désigne le mot « qachb » selon at-Tanbīhāt ?", choix: ["La fiente des bêtes", "L'excrément humain sec", "L'urine des bêtes", "La boue"], bonne: 1, explication: "« الْقَشْبُ … الْعُذْرَةُ الْيَابِسَةُ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "481–482" },
    alertes: [
      "Le matn est cité ainsi par al-Ḥaṭṭāb : « وَقَوْلُهُ وَيَطَأُ نَجَاسَةً » (569/480) ; le lemme « ص » porte « وَيَطَأُ نَجَسًا » ; matn corrigé (« وَيَطَأْ ») comme dans la fiche 06a (n° 884).",
      "Sur 569/480, « قَالَ وَصَاحِبُ الْجَمْعِ » : un « قَالَ » de trop, sans effet.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 205 (Shamela 21604, page 204)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-06e",
    kitab: "sal", bab: "01", fasl: "03", ordre: 6,
    titre: "Ne pas parler, même par oubli, en allant laver le sang",
    titre_ar: "وَيَتَكَلَّمْ وَلَوْ سَهْوًا",
    objectif: "Savoir que parler pendant la sortie pour laver le sang empêche la reprise, et connaître les avis sur la parole par oubli.",
    matn: "فَيَخْرُجُ مُمْسِكَ أَنْفِهِ لِيَغْسِلَ إنْ لَمْ يُجَاوِزْ أَقْرَبَ مَكَانٍ مُمْكِنٍ قَرُبَ وَيَسْتَدْبِرْ قِبْلَةً بِلَا عُذْرٍ وَيَطَأْ نَجَسًا وَيَتَكَلَّمْ وَلَوْ سَهْوًا",
    regle_pratique: "Celui qui sort laver le sang pour reprendre sa prière ne doit pas parler : parler exprès ou par ignorance l'en empêche, par accord ; selon Khalīl, même une parole par oubli l'en empêche, mais d'autres savants de l'école la tolèrent (voir les divergences).",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Parler exprès ou par ignorance annule la prière, par accord (al-Muqaddimāt) ; par oubli, nullité selon Khalīl, validité selon d'autres."
    },
    explication: "Cinquième condition : « وَهُوَ أَنْ لَا يَتَكَلَّمَ فَإِنْ تَكَلَّمَ عَامِدًا أَوْ جَاهِلًا بَطَلَتْ صَلَاتُهُ بِاتِّفَاقٍ » (al-Muqaddimāt). Par oubli, al-Muqaddimāt rapporte deux avis. Ibn Ḥabīb : « لَا يَبْنِي لِأَنَّ السُّنَّةَ إنَّمَا جَاءَتْ فِي بِنَاءِ الرَّاعِفِ مَا لَمْ يَتَكَلَّمْ », sans distinguer l'oubli. Saḥnūn, par son fils : « وَحَكَى ابْنُ سَحْنُونٍ عَنْ أَبِيهِ أَنَّهُ يَبْنِي وَيَسْجُدُ لِسَهْوِهِ », « إلَّا أَنْ يَكُونَ كَلَامُهُ وَالْإِمَامُ لَمْ يَفْرُغْ مِنْ صَلَاتِهِ فَإِنَّهُ يَحْمِلُهُ عَنْهُ ». Al-Ḥaṭṭāb : « قُلْتُ وَهَذَا الْحُكْمُ جَارٍ عَلَى حُكْمِ الْكَلَامِ فِي الصَّلَاةِ فِي غَيْرِ الرَّاعِفِ », tandis que « وَالْأَوَّلُ قَصَرَ الرُّخْصَةَ عَلَى مَحِلِّ وُرُودِهَا ».\n\nTroisième avis, d'Ibn al-Mājishūn (Ibn Yūnus) : « أَنَّهُ إنْ تَكَلَّمَ فِي ذَهَابِهِ أُبْطِلَ وَإِنْ تَكَلَّمَ فِي رُجُوعِهِ لِلصَّلَاةِ لَمْ تُبْطَلْ ». Ibn Yūnus : « وَهَذَا لَيْسَ بِقَوِيٍّ لِأَنَّ حُكْمَ الصَّلَاةِ عَلَيْهِ قَائِمٌ سَوَاءٌ تَكَلَّمَ فِي سَيْرِهِ أَوْ فِي رُجُوعِهِ ». At-Tawḍīḥ rapporte d'Ibn Bashīr et d'Ibn Shās un quatrième, « رَابِعًا عَكْسَ الثَّالِثِ » ; al-Ḥaṭṭāb : « قُلْتُ عَزَوْهُ لِابْنِ بَشِيرٍ سَهْوًا وَإِنَّمَا ذَكَرَهُ ابْنُ شَاسٍ », et Ibn ʿArafa l'a contesté : « وَنَقَلَ ابْنُ شَاسٍ الثَّالِثَ مَعْكُوسًا خِلَافَ مَا تَقَدَّمَ ».\n\nPourquoi Khalīl a gardé la nullité : « وَاقْتَصَرَ الْمُصَنِّفُ عَلَى الْقَوْلِ بِالْبُطْلَانِ وَلَوْ كَانَ الْكَلَامُ سَهْوًا لِأَنَّهُ مُوَافِقٌ لِظَاهِرِ الْمُدَوَّنَةِ ». La Mudawwana, sur l'imam qui désigne un remplaçant : « وَإِنْ قَالَ: يَا فُلَانُ تَقَدَّمْ فَإِنْ كَانَ رَاعِفًا فَقَدْ أَفْسَدَ عَلَى نَفْسِهِ وَلَا يَبْنِي » ; et Ibn al-Mājishūn (Ibn Yūnus) : « تَكَلَّمَ سَهْوًا أَوْ عَمْدًا ».",
    aqwal: [
      { auteur: "Ibn Rushd (al-Muqaddimāt)", avis: "Parler exprès ou par ignorance annule la prière, par accord.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb, suivi par Khalīl (sens apparent de la Mudawwana)", avis: "Même par oubli, la parole empêche la reprise.", statut: "qawl" },
      { auteur: "Saḥnūn (par son fils)", avis: "Par oubli, il reprend et fait une prosternation d'oubli, sauf si l'imam, encore en prière, la porte pour lui.", statut: "qawl" },
      { auteur: "Ibn al-Mājishūn (Ibn Yūnus)", avis: "La parole à l'aller annule, non au retour ; Ibn Yūnus : « لَيْسَ بِقَوِيٍّ ».", statut: "qawl" },
      { auteur: "Ibn Shās (attribué aussi à Ibn Bashīr par at-Tawḍīḥ)", avis: "L'inverse : la parole au retour annule, non à l'aller ; al-Ḥaṭṭāb, Ibn ʿArafa, Ibn Nājī et l'auteur d'al-Jamʿ y voient une erreur de report.", statut: "qawl" }
    ],
    muatamad: "Non tranché pour la parole par oubli : al-Dardīr suit le matn, « (وَ) إنْ لَمْ (يَتَكَلَّمْ) فَإِنْ تَكَلَّمَ (وَلَوْ سَهْوًا) وَإِنْ قَلَّ بَطَلَتْ », et al-Dasūqī le dit « وَالْمَشْهُورُ الْبُطْلَانُ هُنَا وَلَوْ قَلَّ لِكَثْرَةِ الْمُنَافَيَاتِ » ; mais il rapporte aussi : « قَالَ شَيْخُنَا وَالْمُعْتَمَدُ مَا قَالَهُ الْمَوَّاقُ كَمَا قَرَّرَهُ شَيْخُنَا الصَّغِيرُ لَا ظَاهِرُ الْمُصَنِّفِ » (validité). Confirmé pour la parole exprès ou par ignorance : « إذَا تَكَلَّمَ عَامِدًا أَوْ جَاهِلًا بَطَلَتْ اتِّفَاقًا ».",
    tarjih_hattab: "Le « même par oubli » du matn a un sens, contre al-Bisāṭī : « بَلْ الَّذِي يَظْهَرُ أَنَّ لِذَلِكَ فَائِدَةٍ » ; et parler exprès pour corriger la prière ne l'annule pas : « وَالظَّاهِرُ أَنَّهُ لَا تَبْطُلُ الصَّلَاةُ ».",
    tanbihat: [
      "Première remarque : aṭ-Ṭirāz attribue la nullité absolue à Ibn al-Mājishūn et la distinction aller / retour à Ibn Ḥabīb, à l'inverse d'Ibn Yūnus : « فَلَعَلَّ لِكُلِّ وَاحِدٍ قَوْلَيْنِ أَوْ وَقَعَ ذَلِكَ مِنْهُ سَهْوًا ».",
      "Al-Bisāṭī : « لَا يَظْهَرُ لِقَوْلِهِ وَلَوْ سَهْوًا مَعْنًى », ces conditions étant toutes négatives. Al-Ḥaṭṭāb : le mot insiste sur l'exigence de ne pas parler, même par oubli.",
      "Deuxième remarque : « لَوْ تَكَلَّمَ عَمْدًا لِإِصْلَاحِ الصَّلَاةِ » : « لَمْ أَرَ فِيهِ نَصًّا وَالظَّاهِرُ أَنَّهُ لَا تَبْطُلُ الصَّلَاةُ »."
    ],
    divergences: [
      "Divergence — la parole par oubli. Al-Ḥaṭṭāb (avec le matn et la Mudawwana) : nullité. Al-Dasūqī : « وَاَلَّذِي فِي الْمَوَّاقِ أَنَّهُ إنْ تَكَلَّمَ سَهْوًا حَالَ رُجُوعِهِ بَعْدَ غَسْلِ الدَّمِ فَالصَّلَاةُ صَحِيحَةٌ اتِّفَاقًا » ; à l'aller, « فَقَالَ سَحْنُونٌ الْحُكْمُ وَاحِدٌ مِنْ الصِّحَّةِ وَرَجَّحَهُ ابْنُ يُونُسَ وَقَالَ ابْنُ حَبِيبٍ تَبْطُلُ صَلَاتُهُ » ; son maître al-ʿAdawī (« شَيْخُنَا ») tient pour muʿtamad l'avis d'al-Mawwāq, « لَا ظَاهِرُ الْمُصَنِّفِ ».",
      "Point à comparer — la position d'Ibn Yūnus. Al-Ḥaṭṭāb le cite contre la distinction d'Ibn al-Mājishūn (« لَيْسَ بِقَوِيٍّ ») et comme commentant le ḥadīth « مَا لَمْ يَتَكَلَّمْ » dans son sens général ; al-Dasūqī (d'après al-Mawwāq) : « وَرَجَّحَهُ ابْنُ يُونُسَ » (la validité).",
      "Concordance — parler pour corriger la prière. Al-Ḥaṭṭāb : « وَالظَّاهِرُ أَنَّهُ لَا تَبْطُلُ الصَّلَاةُ ». Al-Dasūqī : « وَأَمَّا الْكَلَامُ لِإِصْلَاحِهَا فَلَا يُبْطِلُهَا كَمَا ذَكَرَهُ ح وَغَيْرُهُ » (ح : Muḥammad al-Ḥaṭṭāb)."
    ],
    exemple: "En allant laver le sang de son nez, Sami croise un ami qui lui demande ce qui se passe ; il répond « ce n'est rien ». Ayant parlé exprès, il ne peut plus reprendre sa prière : il la recommence.",
    erreurs_frequentes: [
      "Saluer ou répondre à quelqu'un pendant la sortie, en croyant qu'on n'est plus en prière.",
      "Croire que l'imam qui saigne peut désigner son remplaçant en parlant (« Untel, avance ! ») et garder la possibilité de reprendre : selon la Mudawwana, il a gâté sa propre prière.",
      "Croire que la parole par oubli est tolérée sans discussion : Khalīl la compte comme empêchement."
    ],
    termes: [
      { ar: "سَهْو", translit: "sahw", def: "Oubli, inadvertance." }
    ],
    quiz: [
      { q: "Mise en situation : en allant laver le sang, un fidèle répond exprès à quelqu'un qui l'interroge. Peut-il reprendre sa prière ?", choix: ["Non : parler exprès l'en empêche, par accord", "Oui, si c'était court", "Oui, s'il fait une prosternation d'oubli", "Oui, s'il revient vite"], bonne: 0, explication: "« فَإِنْ تَكَلَّمَ عَامِدًا أَوْ جَاهِلًا بَطَلَتْ صَلَاتُهُ بِاتِّفَاقٍ »." },
      { q: "Selon Saḥnūn, que fait celui qui a parlé par oubli ?", choix: ["Il recommence la prière", "Il prie par gestes", "Il reprend et fait une prosternation d'oubli, sauf si l'imam la porte pour lui", "Il refait ses ablutions"], bonne: 2, explication: "« أَنَّهُ يَبْنِي وَيَسْجُدُ لِسَهْوِهِ إلَّا أَنْ يَكُونَ كَلَامُهُ وَالْإِمَامُ لَمْ يَفْرُغْ »." },
      { q: "Pourquoi Khalīl a-t-il gardé la nullité même pour la parole par oubli ?", choix: ["Par analogie avec le jeûne", "Parce qu'elle s'accorde avec le sens apparent de la Mudawwana", "Parce que Saḥnūn l'a dit", "Sans raison"], bonne: 1, explication: "« لِأَنَّهُ مُوَافِقٌ لِظَاهِرِ الْمُدَوَّنَةِ »." },
      { q: "Et celui qui parle exprès pour corriger la prière (par exemple pour acheter l'eau quand le geste ne suffit pas) ?", choix: ["Sa prière est nulle", "Il fait deux prosternations", "Il recommence", "Selon al-Ḥaṭṭāb, sa prière n'est pas annulée"], bonne: 3, explication: "« وَالظَّاهِرُ أَنَّهُ لَا تَبْطُلُ الصَّلَاةُ » ; al-Dasūqī : « كَمَا ذَكَرَهُ ح »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "482–483" },
    alertes: [
      "Muʿtamad non tranché pour la parole par oubli : al-Dardīr et le « mashhūr » d'al-Dasūqī suivent le matn ; son maître al-ʿAdawī tient pour muʿtamad la validité (al-Mawwāq). La fiche rapporte les deux sans trancher.",
      "Matn corrigé comme dans la fiche 06a (n° 884).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 205 (Shamela 21604, page 204)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-03-06f",
    kitab: "sal", bab: "01", fasl: "03", ordre: 6,
    titre: "Celui qui suit l'imam sort-il de sa direction en allant laver le sang ?",
    titre_ar: "هَلْ يَخْرُجُ مِنْ حُكْمِ الْإِمَامِ",
    objectif: "Connaître les quatre avis sur la situation de celui qui suit l'imam pendant qu'il va laver le sang, et leurs conséquences (nullité de la prière de l'imam, oubli, prosternation de lecture).",
    matn: "فَيَخْرُجُ مُمْسِكَ أَنْفِهِ لِيَغْسِلَ إنْ لَمْ يُجَاوِزْ أَقْرَبَ مَكَانٍ مُمْكِنٍ قَرُبَ وَيَسْتَدْبِرْ قِبْلَةً بِلَا عُذْرٍ وَيَطَأْ نَجَسًا وَيَتَكَلَّمْ وَلَوْ سَهْوًا",
    regle_pratique: "Selon l'avis retenu, celui qui suit l'imam et sort laver le sang n'est plus sous sa direction jusqu'à ce qu'il revienne : si l'imam annule entre-temps sa prière, celle du fidèle reste valide ; l'oubli de l'imam ne le concerne pas, et le sien n'est pas porté par l'imam.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Sans objet : la fiche expose une situation et ses conséquences, non un acte à faire."
    },
    explication: "Troisième remarque d'al-Ḥaṭṭāb sur ce segment : « اُخْتُلِفَ فِي الْمَأْمُومِ إذَا انْصَرَفَ لِغَسْلِ الدَّمِ هَلْ يَخْرُجُ مِنْ حُكْمِ الْإِمَامِ أَمْ لَا », sur quatre avis rapportés par al-Muqaddimāt.\n\n1) « أَنَّهُ يَخْرُجُ مِنْ حُكْمِهِ حَتَّى يَرْجِعَ إلَيْهِ جُمْلَةً مِنْ غَيْرِ تَفْصِيلٍ ». 2) « أَنَّهُ لَا يَخْرُجُ مِنْ حُكْمِهِ جُمْلَةً مِنْ غَيْرِ تَفْصِيلٍ ». 3) S'il saigne avant d'avoir accompli une rakʿa avec l'imam, il sort de sa direction jusqu'à son retour ; s'il saigne après, il n'en sort pas (al-Muqaddimāt). 4) « النَّظَرُ إلَى مَا آلَ إلَيْهِ أَمْرُهُ » : s'il rattrape une rakʿa avec l'imam après son retour, il était sous sa direction pendant sa sortie ; sinon, non.\n\nConséquences, selon al-Muqaddimāt. Avec le premier avis : « إنْ أَفْسَدَ الْإِمَامُ صَلَاتَهُ مُتَعَمِّدًا قَبْلَ أَنْ يَرْجِعْ لَمْ تَفْسُدْ عَلَيْهِ » ; « وَإِنْ تَكَلَّمَ سَهْوًا سَجَدَ بَعْدَ السَّلَامِ وَلَمْ يَحْمِلْ عَنْهُ ذَلِكَ الْإِمَامُ » ; s'il termine sur place en croyant l'imam fini, puis apprend qu'il l'aurait rejoint, sa prière vaut ; « وَإِنْ سَهَا الْإِمَامُ لَمْ يَلْزَمْهُ سَهْوُهُ ». Avec le deuxième : « إنْ أَفْسَدَ الْإِمَامُ صَلَاتَهُ مُتَعَمِّدًا فَسَدَتْ عَلَيْهِ هُوَ صَلَاتُهُ » ; terminer sur place par erreur ne vaut pas ; « وَإِنْ سَهَا الْإِمَامُ لَزِمَهُ سَهْوُهُ وَإِنْ تَكَلَّمَ سَاهِيًا حَمَلَهُ عَنْهُ الْإِمَامُ » ; et si l'imam a lu un verset de prosternation et s'est prosterné pendant son absence, « كَانَ عَلَيْهِ أَنْ يَقْرَأهَا وَيَسْجُدَهَا قَالَهُ ابْنُ الْمَوَّازِ ».\n\nAl-Ḥaṭṭāb : « قُلْتُ وَالْجَارِي عَلَى الْمَشْهُورِ هُوَ الْقَوْلُ الْأَوَّلُ », « لِأَنَّهُ سَيَأْتِي أَنَّهُ إذَا فَرَغَ الْإِمَامُ أَتَمَّ مَكَانَهُ وَصَحَّتْ صَلَاتُهُ وَإِنْ تُبُيِّنَ خَطَؤُهُ ». Il ajoute : « وَصَوَّبَ ابْنُ يُونُسَ بُطْلَانَ صَلَاتِهِ إذَا بَطَلَتْ صَلَاةُ الْإِمَامِ ».",
    aqwal: [
      { auteur: "Premier avis (al-Muqaddimāt ; tiré aussi d'Ibn Yūnus par Ibn Nājī)", avis: "Il sort de la direction de l'imam jusqu'à son retour, sans distinction.", statut: "rajih" },
      { auteur: "Deuxième avis (al-Muqaddimāt)", avis: "Il ne sort pas de sa direction, sans distinction.", statut: "qawl" },
      { auteur: "Troisième avis (al-Muqaddimāt)", avis: "Il en sort s'il a saigné avant d'accomplir une rakʿa avec l'imam ; après, il n'en sort pas.", statut: "qawl" },
      { auteur: "Quatrième avis (al-Muqaddimāt)", avis: "On juge d'après la suite : s'il rattrape une rakʿa avec l'imam, il était sous sa direction ; sinon, non.", statut: "qawl" },
      { auteur: "Ibn Yūnus (rapporté par al-Ḥaṭṭāb)", avis: "Il juge juste que sa prière soit nulle si celle de l'imam l'est.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dasūqī, « بِنَاءً عَلَى الرَّاجِحِ مِنْ أَنَّ الرَّاعِفَ يَخْرُجُ عَنْ حُكْمِ الْإِمَامِ بِمُجَرَّدِ خُرُوجِهِ لِغَسْلِ الدَّمِ حَتَّى يَرْجِعَ إلَيْهِ فَلَا يَسْرِي إلَيْهِ سَهْوُهُ » ; puis « وَقِيلَ إنَّهُ فِي حُكْمِهِ مُطْلَقًا وَقِيلَ إنَّهُ فِي حُكْمِهِ إنْ أَدْرَكَ رَكْعَةً قَبْلَ خُرُوجِهِ لِغَسْلِ الدَّمِ اُنْظُرْ ح » (ح : Muḥammad al-Ḥaṭṭāb).",
    tarjih_hattab: "Le premier avis est celui qui s'accorde avec l'avis répandu : « قُلْتُ وَالْجَارِي عَلَى الْمَشْهُورِ هُوَ الْقَوْلُ الْأَوَّلُ ».",
    tanbihat: [
      "Ibn Nājī (commentaire de la Mudawwana) tire d'Ibn Yūnus les trois premiers avis.",
      "Le premier avis s'accorde avec ce que Khalīl dira plus loin : celui qui croit l'imam fini termine sur place, et sa prière vaut même s'il s'est trompé (segment 09 du plan)."
    ],
    divergences: [
      "Concordance — le premier avis. Al-Ḥaṭṭāb : « وَالْجَارِي عَلَى الْمَشْهُورِ هُوَ الْقَوْلُ الْأَوَّلُ ». Al-Dasūqī : « بِنَاءً عَلَى الرَّاجِحِ مِنْ أَنَّ الرَّاعِفَ يَخْرُجُ عَنْ حُكْمِ الْإِمَامِ ».",
      "Point à comparer — le troisième avis. Al-Ḥaṭṭāb (d'après al-Muqaddimāt) : il reste sous la direction de l'imam s'il a saigné après avoir accompli une rakʿa avec lui. Al-Dasūqī : « وَقِيلَ إنَّهُ فِي حُكْمِهِ إنْ أَدْرَكَ رَكْعَةً قَبْلَ خُرُوجِهِ لِغَسْلِ الدَّمِ » : même sens, autre formulation."
    ],
    exemple: "Pendant le ẓuhr en groupe, Adam sort laver le sang de son nez. Pendant son absence, l'imam rompt volontairement sa prière. Selon l'avis retenu, la prière d'Adam n'est pas atteinte : il revient et la poursuit.",
    erreurs_frequentes: [
      "Croire que celui qui est sorti laver le sang reste lié à toutes les erreurs de l'imam pendant son absence.",
      "Croire que l'imam porte l'oubli de celui qui est sorti : selon l'avis retenu, ce dernier fait lui-même la prosternation d'oubli.",
      "Confondre le troisième avis (une rakʿa accomplie avant le saignement) et le quatrième (une rakʿa rattrapée après le retour)."
    ],
    termes: [
      { ar: "مَأْمُوم", translit: "ma'moûm", def: "Celui qui prie derrière l'imam et le suit." }
    ],
    quiz: [
      { q: "Mise en situation : pendant qu'un fidèle est sorti laver le sang, l'imam annule volontairement sa prière. Selon l'avis retenu, qu'en est-il de la prière du fidèle ?", choix: ["Elle est nulle aussi", "Il doit la recommencer en groupe", "Elle n'est pas atteinte : il n'était plus sous la direction de l'imam", "Il fait une prosternation d'oubli"], bonne: 2, explication: "« إنْ أَفْسَدَ الْإِمَامُ صَلَاتَهُ مُتَعَمِّدًا قَبْلَ أَنْ يَرْجِعْ لَمْ تَفْسُدْ عَلَيْهِ »." },
      { q: "Selon ce même avis, qui fait la prosternation pour une parole dite par oubli pendant la sortie ?", choix: ["Personne", "L'imam", "Le premier rang", "Le fidèle lui-même, après le salut"], bonne: 3, explication: "« وَإِنْ تَكَلَّمَ سَهْوًا سَجَدَ بَعْدَ السَّلَامِ وَلَمْ يَحْمِلْ عَنْهُ ذَلِكَ الْإِمَامُ »." },
      { q: "Quel avis al-Ḥaṭṭāb juge-t-il conforme à l'avis répandu ?", choix: ["Le premier : il sort de la direction de l'imam jusqu'à son retour", "Le deuxième", "Le troisième", "Le quatrième"], bonne: 0, explication: "« قُلْتُ وَالْجَارِي عَلَى الْمَشْهُورِ هُوَ الْقَوْلُ الْأَوَّلُ »." },
      { q: "Selon le deuxième avis, que doit faire le fidèle si l'imam a fait une prosternation de lecture pendant son absence ?", choix: ["Rien", "Lire lui-même le verset et se prosterner", "Recommencer la prière", "Faire deux prosternations d'oubli"], bonne: 1, explication: "« كَانَ عَلَيْهِ أَنْ يَقْرَأهَا وَيَسْجُدَهَا قَالَهُ ابْنُ الْمَوَّازِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "483–484" },
    alertes: [
      "Corrigé (campagne de correction) : n° 885. Le troisième avis est imprimé (569/482) « إنْ رَعَفَ قَبْلَ أَنْ يَعْقِدَ مَعَهُ رَكْعَةً خَرَجَ مِنْ حُكْمِهِ … وَإِنْ لَمْ يَعْقِدْ مَعَهُ رَكْعَةً لَمْ يَخْرُجْ مِنْ حُكْمِهِ » : les deux branches se contredisent. Al-Muqaddimāt (21735, p. 101), source citée, porte « وإن رعف بعد أن قيد معه ركعة لم يخرج عن حكمه » (« قيد » pour « عقد »). La fiche suit al-Muqaddimāt : après une rakʿa accomplie, il n'en sort pas.",
      "Titre arabe tiré de la question d'al-Ḥaṭṭāb (« هَلْ يَخْرُجُ مِنْ حُكْمِ الْإِمَامِ ») ; ce n'est pas un segment du matn.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 206 (Shamela 21604, page 205)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-103 */
]);
