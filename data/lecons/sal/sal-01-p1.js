/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 1 — v1.0r
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 1 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : faṣl sal-01-01 (les temps de la prière), à partir de sal-01-01-01a (unité 80) — t. 1, p. 381 et suivantes.
   v1.0r : unité 80 refaite le 2026-11-30 (la v1.0 du 2026-11-28 et la v1.1 sont perdues) — sal-01-01-01a, -01b, -01c, -02, -03
          (Mawāhib, t. 1, p. 381–391 ; al-Dardīr / al-Dasūqī, t. 1, p. 175–177), d'après les sources relues sur Shamela et le
          rapport d'origine (docs/verifications/sal-01-unite80.md : mêmes fiches) ; segment 01 découpé en trois sous-fiches ;
          reports de l'audit de l'unité 83 faits dans les alertes (n° 745, 749).
   Bāb découpé en parties de moins de 200 Ko ; historique des versions : l'en-tête de chaque partie. */
App.data.ajouterFiches([
  {
    id: "sal-01-01-01a",
    kitab: "sal", bab: "01", fasl: "01", ordre: 1,
    titre: "Les temps de la prière : temps choisi, temps de nécessité, rattrapage",
    titre_ar: "بَابُ الْوَقْتِ الْمُخْتَارِ",
    objectif: "Savoir distinguer le temps choisi, le temps de nécessité et le rattrapage, et ce qu'ils impliquent.",
    matn: "بَابُ الْوَقْتِ الْمُخْتَارِ",
    regle_pratique: "Chaque prière a un temps choisi, où l'on prie au moment que l'on veut sans péché, et un temps de nécessité, où il est interdit de la retarder sans excuse ; la faire dans l'un ou l'autre reste un accomplissement (adāʾ), la faire après est un rattrapage (qaḍāʾ).",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Retarder sans excuse jusqu'au temps de nécessité est un péché, mais la prière reste un accomplissement (« فَلَا تَنَافِيَ بَيْنَ الْعِصْيَانِ وَالْأَدَاءِ »)."
    },
    explication: "Le Kitāb al-Ṣalāt s'ouvre sur les temps, « لِأَنَّ دُخُولَ الْوَقْتِ سَبَبٌ لِوُجُوبِ الصَّلَاةِ كَمَا قَالَ الْقَرَافِيُّ ». Al-Qarāfī ajoute que savoir le temps entré est une condition de validité.\n\nAl-Ḥaṭṭāb : « وَالْوَقْتُ يَنْقَسِمُ إلَى قِسْمَيْنِ أَدَاءٌ وَقَضَاءٌ ». Le أَدَاء (adâ') est l'accomplissement dans le temps ; le قَضَاء (qadâ') est le rattrapage, « مَا بَعْدَ الْأَدَاءِ » selon Ibn al-Ḥājib.\n\nLe temps d'accomplissement se divise à son tour : « وَيَنْقَسِمُ وَقْتُ الْأَدَاءِ إلَى اخْتِيَارِيٍّ وَضَرُورِيٍّ ». Le premier est « الْوَقْتُ الَّذِي لَمْ يُنْهَ عَنْ تَأْخِيرِ الصَّلَاةِ إلَيْهِ » ; le second, « الَّذِي نُهِيَ عَنْ تَأْخِيرِ الصَّلَاةِ إلَيْهِ ».\n\nLe temps choisi se divise encore. Le وَقْتُ الْفَضِيلَةِ (waqtou l-fadîla) est la partie où prier vaut mieux. Le وَقْتُ التَّوْسِعَةِ (waqtou t-tawsiʿa) est celle où prier ailleurs dans le temps choisi vaut mieux.",
    aqwal: [
      { auteur: "Ibn al-Ḥājib", avis: "Le temps d'accomplissement est celui auquel l'acte est d'abord lié ; le rattrapage est ce qui vient après.", statut: "non_precise" },
      { auteur: "Ibn al-Qaṣṣār (approuvé par Ibn ʿArafa)", avis: "Le temps de nécessité est un temps d'accomplissement.", statut: "non_precise" },
      { auteur: "Al-Māzirī", avis: "Le temps choisi est celui où l'on obéit à l'ordre ; accomplissement et péché s'excluent, et le temps de nécessité peut être un rattrapage pour qui n'a pas d'excuse.", statut: "qawl" },
      { auteur: "Aṭ-Ṭirāz", avis: "Deux temps de plus : celui de la dispense et de l'excuse (voyageur, malade), et celui d'une sunna qui ressemble à la dispense (ʿArafa, Muzdalifa).", statut: "non_precise" },
      { auteur: "La majorité (selon al-Māzirī) ; la plupart des malikites (selon al-Bājī)", avis: "L'obligation porte sur tout le temps d'accomplissement.", statut: "non_precise" },
      { auteur: "ʿAbd al-Wahhāb (avec al-Māzirī selon Ibn ʿArafa)", avis: "Pour retarder au-delà du début du temps, il faut avoir la résolution de prier.", statut: "qawl" },
      { auteur: "D'autres (aṭ-Ṭirāz) ; al-Bājī", avis: "Cette résolution n'est pas une condition à part.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr, « (الْمُخْتَارُ) وَيُقَابِلُهُ الضَّرُورِيُّ فَالصَّلَاةُ لَهَا وَقْتَانِ ». Al-Dasūqī : le temps choisi est « الَّذِي وُكِّلَ إيقَاعُ الصَّلَاةِ فِيهِ لِاخْتِيَارِ الْمُكَلَّفِ مِنْ حَيْثُ عَدَمِ الْإِثْمِ » ; le temps de nécessité, « الَّذِي لَا يَجُوزُ تَأْخِيرُ الصَّلَاةِ إلَيْهِ إلَّا لِأَرْبَابِ الضَّرُورَةِ ».",
    tarjih_hattab: "L'entrée du temps est une cause (sabab) de l'obligation, non une condition : « وَالتَّحْقِيقُ مَا قَالَهُ الْقَرَافِيُّ لِصِدْقِ حَدِّ السَّبَبِ عَلَيْهِ ».",
    tanbihat: [
      "Al-Ḥaṭṭāb relève que la définition du temps attribuée à al-Māzirī diffère entre at-Tawḍīḥ et adh-Dhakhīra ; celle d'at-Tawḍīḥ suit le Sharḥ at-Talqīn.",
      "Farʿ : sur quoi porte l'obligation (tout le temps, ou la seule durée de l'acte).",
      "Farʿ : faut-il la résolution de prier pour retarder la prière au-delà du début de son temps ?"
    ],
    divergences: [
      "Concordance : al-Dardīr et al-Ḥaṭṭāb distinguent deux temps d'accomplissement, le choisi et celui de nécessité.",
      "Complément d'al-Dardīr : le temps est « الزَّمَانُ الْمُقَدَّرُ لِلْعِبَادَةِ شَرْعًا »."
    ],
    exemple: "Un musulman prie le ẓuhr au milieu de son temps choisi : il n'a pas péché. S'il la retarde sans excuse jusqu'au temps de nécessité, sa prière reste un accomplissement, mais il a péché. Après la fin de ce temps, c'est un rattrapage.",
    erreurs_frequentes: [
      "Croire qu'une prière faite au temps de nécessité est un rattrapage.",
      "Croire qu'on peut retarder la prière au temps de nécessité sans excuse, puisqu'elle reste un accomplissement.",
      "Croire que tout le temps choisi a le même mérite."
    ],
    termes: [
      { ar: "أَدَاء", translit: "adâ'", def: "Accomplissement : faire la prière dans son temps (choisi ou de nécessité)." },
      { ar: "قَضَاء", translit: "qadâ'", def: "Rattrapage : faire la prière après la sortie de son temps." },
      { ar: "وَقْتُ الْفَضِيلَةِ", translit: "waqtou l-fadîla", def: "Temps de mérite : partie du temps choisi où il vaut mieux prier qu'ailleurs dans ce temps." },
      { ar: "وَقْتُ التَّوْسِعَةِ", translit: "waqtou t-tawsiʿa", def: "Temps d'élargissement : partie du temps choisi où la prière reste permise, avec moins de mérite." }
    ],
    quiz: [
      { q: "Qu'est-ce que le temps choisi, selon al-Ḥaṭṭāb ?", choix: ["Le temps où il n'est pas interdit de retarder la prière", "Le seul début du temps", "Le temps où la prière est un rattrapage", "Le temps réservé aux personnes excusées"], bonne: 0, explication: "« فَالِاخْتِيَارِيُّ هُوَ الْوَقْتُ الَّذِي لَمْ يُنْهَ عَنْ تَأْخِيرِ الصَّلَاةِ إلَيْهِ »." },
      { q: "Selon al-Qarāfī, suivi par al-Ḥaṭṭāb, qu'est-ce que l'entrée du temps ?", choix: ["Une simple convenance", "Un pilier de la prière", "Une condition de l'obligation seulement", "La cause qui rend la prière obligatoire"], bonne: 3, explication: "« لِأَنَّ دُخُولَ الْوَقْتِ سَبَبٌ لِوُجُوبِ الصَّلَاةِ كَمَا قَالَ الْقَرَافِيُّ »." },
      { q: "Mise en situation : sans excuse, quelqu'un retarde sa prière jusqu'au temps de nécessité et la fait alors. Que dit al-Ḥaṭṭāb ?", choix: ["Sa prière est un rattrapage", "C'est un accomplissement, mais il a péché", "Sa prière est nulle", "Il n'a pas péché"], bonne: 1, explication: "« فَلَا تَنَافِيَ بَيْنَ الْعِصْيَانِ وَالْأَدَاءِ »." },
      { q: "Qu'est-ce que le temps de mérite ?", choix: ["Le temps de nécessité", "Le temps qui suit la sortie du temps", "La partie du temps choisi où il vaut mieux prier", "La nuit entière"], bonne: 2, explication: "« فَوَقْتُ الْفَضِيلَةِ مَا تَرَجَّحَ فِعْلُ الصَّلَاةِ فِيهِ عَلَى فِعْلِهَا فِي غَيْرِهِ مِنْ وَقْتِ الِاخْتِيَارِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "381-382" },
    alertes: [
      "Annexion (n° 744, précisé) : le « ص » porte « بَابُ الْوَقْتِ الْمُخْتَارِ » (569/380) ; le Mukhtaṣar seul (11355, p. 27) commence par « الْوَقْتُ الْمُخْتَارُ » ; al-Dasūqī lit « بَابٌ » à part, « (قَوْلُهُ: بَابٌ) خَبَرُ مُبْتَدَإٍ مَحْذُوفٍ ». Même sens ; matn gardé selon Mawāhib.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 175–176 (Shamela 21604, pages 174–175)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-01b",
    kitab: "sal", bab: "01", fasl: "01", ordre: 1,
    titre: "Le temps choisi du ẓuhr : du déclin du soleil à l'ombre égale à l'objet",
    titre_ar: "لِلظُّهْرِ مِنْ زَوَالِ الشَّمْسِ لِآخِرِ الْقَامَةِ بِغَيْرِ ظِلِّ الزَّوَالِ",
    objectif: "Savoir reconnaître le début et la fin du temps choisi du ẓuhr, et mesurer l'ombre.",
    matn: "لِلظُّهْرِ مِنْ زَوَالِ الشَّمْسِ لِآخِرِ الْقَامَةِ بِغَيْرِ ظِلِّ الزَّوَالِ",
    regle_pratique: "Le temps choisi du ẓuhr commence au déclin du soleil, qu'on reconnaît quand l'ombre se met nettement à grandir, et dure jusqu'à ce que l'ombre de chaque objet égale sa hauteur, sans compter l'ombre qu'il avait au moment du déclin.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le ẓuhr fait avant le déclin n'est pas valide : « لَا خِلَافَ أَنَّ أَوَّلَ وَقْتِ الظُّهْرِ زَوَالُ الشَّمْسِ »."
    },
    explication: "Le زَوَال (zawâl), le déclin, est le moment où le soleil quitte le milieu du ciel. Al-Ḥaṭṭāb : « وَيُعْرَفُ ذَلِكَ بِزِيَادَةِ الظِّلِّ » ; et « وَلَا بُدَّ أَنْ يَزِيدَ الظِّلُّ زِيَادَةً بَيِّنَةً ». Le déclin de la Loi est celui du disque entier, un peu après celui des astronomes.\n\nLa fin du temps : « أَنْ يَصِيرَ ظِلُّ كُلِّ شَيْءٍ مِثْلَهُ بَعْدَ ظِلِّ الزَّوَالِ ». La قَامَة (qâma) est la hauteur de l'objet. Le ظِلُّ الزَّوَالِ (zillou z-zawâl) est l'ombre qui reste au moment du déclin ; elle varie selon les saisons et les pays, et peut manquer.\n\nLa méthode : planter un شَاخِص (châkhis), un bâton, sur un sol plat et marquer le bout de son ombre jusqu'à ce qu'elle cesse de diminuer et commence à grandir. Avec ses propres pieds, on mesure sa propre ombre au déclin, puis « فَلْتَزِدْ عَلَى مَا كِلْتَهُ سَبْعَةَ أَقْدَامٍ ».\n\nL'ombre qui revient après le déclin s'appelle aussi فَيْء (fay').",
    aqwal: [
      { auteur: "Ibn al-Bannāʾ, Ibn ash-Shāṭṭ et d'autres savants du temps", avis: "La qāma vaut sept pieds de la personne.", statut: "non_precise" },
      { auteur: "Avis rapporté sans attribution (« وَقَالَ بَعْضُهُمْ »)", avis: "Six pieds et deux tiers.", statut: "qawl" },
      { auteur: "Avis rapporté sans attribution (« وَقِيلَ »)", avis: "Six pieds et demi.", statut: "qawl" },
      { auteur: "Ibn ʿAbbās ou un autre (par ʿIyāḍ, al-Ishrāf)", avis: "Le ẓuhr serait valide avant le déclin ; aṭ-Ṭirāz : « وَذَلِكَ بَاطِلٌ ».", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr, « (لِآخِرِ الْقَامَةِ) أَيُّ قَامَةٍ كَانَتْ وَقَامَةُ كُلِّ إنْسَانٍ سَبْعَةُ أَقْدَامٍ بِقَدَمِ نَفْسِهِ », « فَالْمَعْنَى حَتَّى يَصِيرَ ظِلُّ كُلِّ شَيْءٍ مِثْلَهُ », l'ombre du déclin n'étant pas comptée.",
    tarjih_hattab: "Il retient la qāma de sept pieds : « وَهُوَ الْأَحْوَطُ ». Sur la différence entre ombre (ẓill) et fayʾ, il suit Abū ʿUbayda et an-Nawawī : « وَهُوَ الظَّاهِرُ ».",
    tanbihat: [
      "Al-Ḥaṭṭāb détaille la mesure parce que « وَقَعَ فِي عِبَارَةِ جَمَاعَةٍ مِنْ الْمَالِكِيَّةِ وَالشَّافِعِيَّةِ هُنَا عِبَارَاتٌ غَيْرُ مُحَرَّرَةٍ ».",
      "L'ombre du déclin disparaît à La Mecque deux fois par an, à Médine une fois ; on reconnaît alors le déclin à l'ombre qui réapparaît.",
      "Les mesures en pieds d'Abū Muqraʿ ne valent que pour Marrakech et les régions de même latitude.",
      "Abū Zayd, rapporté par adh-Dhakhīra et Ibn Rāshid : pour qui ne connaît pas l'ombre du déclin, une manière de reconnaître l'entrée du ʿaṣr en regardant le soleil, les mains sous le menton."
    ],
    divergences: [
      "Concordance : al-Dardīr compte aussi la qāma à sept pieds et exclut l'ombre du déclin ; il décrit comme al-Ḥaṭṭāb l'absence d'ombre à La Mecque et à Médine.",
      "Complément d'al-Dasūqī : l'ombre du déclin ne compte « إنْ وُجِدَ » ; sinon on mesure la qāma seule."
    ],
    exemple: "Au déclin, l'ombre de votre corps mesure deux de vos pieds. Le temps choisi du ẓuhr finit quand elle en mesure neuf (deux plus sept).",
    erreurs_frequentes: [
      "Prier le ẓuhr dès que le soleil semble au plus haut, sans attendre que l'ombre grandisse.",
      "Compter l'ombre du déclin dans la qāma.",
      "Appliquer partout les mesures d'ombre valables pour une seule région."
    ],
    termes: [
      { ar: "زَوَال", translit: "zawâl", def: "Déclin du soleil : le moment où il quitte le milieu du ciel vers l'ouest ; il marque l'entrée du ẓuhr." },
      { ar: "قَامَة", translit: "qâma", def: "Hauteur d'un homme debout (ou d'un objet dressé) ; chez les juristes, ombre égale à la hauteur de l'objet." },
      { ar: "ظِلُّ الزَّوَالِ", translit: "zillou z-zawâl", def: "Ombre du déclin : l'ombre qui reste aux objets au moment du déclin ; on ne la compte pas dans la qāma." },
      { ar: "شَاخِص", translit: "châkhis", def: "Objet dressé (bâton, piquet) dont on observe l'ombre." },
      { ar: "فَيْء", translit: "fay'", def: "Ombre qui revient après le déclin, du côté de l'est." }
    ],
    quiz: [
      { q: "Quand commence le temps du ẓuhr ?", choix: ["Au lever du soleil", "Quand le soleil semble au plus haut", "Une heure après midi", "Au déclin du soleil, quand l'ombre grandit nettement"], bonne: 3, explication: "« وَلَا بُدَّ أَنْ يَزِيدَ الظِّلُّ زِيَادَةً بَيِّنَةً »." },
      { q: "Jusqu'à quand dure son temps choisi ?", choix: ["Jusqu'à ce que l'ombre égale l'objet, ombre du déclin non comptée", "Jusqu'au coucher du soleil", "Jusqu'au jaunissement", "Jusqu'à ce que l'ombre fasse deux fois l'objet"], bonne: 0, explication: "« أَنْ يَصِيرَ ظِلُّ كُلِّ شَيْءٍ مِثْلَهُ بَعْدَ ظِلِّ الزَّوَالِ »." },
      { q: "Mise en situation : au déclin, votre ombre mesure deux de vos pieds. À combien de pieds finit le temps choisi du ẓuhr, selon le calcul jugé le plus prudent ?", choix: ["Deux", "Sept", "Neuf", "Quatorze"], bonne: 2, explication: "« فَلْتَزِدْ عَلَى مَا كِلْتَهُ سَبْعَةَ أَقْدَامٍ »." },
      { q: "Que vaut un ẓuhr fait avant le déclin ?", choix: ["Il est valide en voyage", "Il n'est pas valide : c'est un point sans divergence", "Il est valide si l'on est pressé", "Il est valide le vendredi"], bonne: 1, explication: "« لَا خِلَافَ أَنَّ أَوَّلَ وَقْتِ الظُّهْرِ زَوَالُ الشَّمْسِ وَأَنَّهَا لَا تَجِبُ قَبْلَ ذَلِكَ، وَلَا تُجْزِئُ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "382-385, 388-389" },
    alertes: [
      "Attribution incertaine dans le texte même : ʿIyāḍ rapporte « أَنَّ ابْنَ عَبَّاسٍ، أَوْ غَيْرَهُ » (569/387) ; aṭ-Ṭirāz rapporte d'Ibn ʿAbbās le contraire, « وَلَا يَصِحُّ عَنْهُ غَيْرُ ذَلِكَ ». Avis sans effet sur la règle.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 176–177 (Shamela 21604, pages 175–176)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-01c",
    kitab: "sal", bab: "01", fasl: "01", ordre: 1,
    titre: "Savoir que le temps est entré : instruments, muezzin digne de foi, ciel couvert",
    titre_ar: "بَابُ الْوَقْتِ الْمُخْتَارِ — مَعْرِفَةُ دُخُولِ الْوَقْتِ",
    objectif: "Savoir par quels moyens on peut connaître l'entrée du temps et que faire par ciel couvert.",
    matn: "بَابُ الْوَقْتِ الْمُخْتَارِ لِلظُّهْرِ مِنْ زَوَالِ الشَّمْسِ",
    regle_pratique: "On ne prie qu'après avoir su que le temps est entré : par l'ombre, par un instrument sûr (astrolabe, quart de cercle), ou en suivant un muezzin intègre et compétent ; par ciel couvert, on attend d'en être certain.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "La prière faite avant le temps est à refaire (al-Jawāhir : « وَإِنْ وَقَعَتْ قَبْلَهُ قَضَاهُ »)."
    },
    explication: "On connaît habituellement le déclin par l'ombre. Mais al-Ḥaṭṭāb ajoute : « وَلَوْ عُرِفَ الْوَقْتُ بِغَيْرِ ذَلِكَ مِنْ الْآلَاتِ كَالرُّبْعِ وَالْأَسْطُرْلَابِ وَغَيْرِهِمَا لَجَازَ كَمَا ذَكَرَهُ الْمَازِرِيُّ وَغَيْرُهُ ». L'أَسْطُرْلَاب (asturlâb) est l'astrolabe. Il conclut : « إذَا عُلِمَ دُخُولُ الْوَقْتِ بِشَيْءٍ مِنْ الْآلَاتِ الْقَطْعِيَّةِ » …, « فَإِنَّ ذَلِكَ كَافٍ فِي مَعْرِفَةِ الْوَقْتِ ». Les « demeures » de la lune ne donnent qu'une approximation : on attend alors d'être sûr.\n\nLe تَقْلِيد (taqlîd), suivre l'information d'autrui, est permis : « يَجُوزُ تَقْلِيدُ الْمُؤَذِّنِ الْعَدْلِ الْعَارِفِ وَقَبُولُ قَوْلِهِ مُطْلَقًا أَيْ فِي الصَّحْوِ وَالْغَيْمِ ». Le مُؤَذِّن (mou'adhdhin) est le muezzin.\n\nPar ciel couvert, le غَيْم (ghaym), aṭ-Ṭirāz : « فَيَنْبَغِي أَنْ يُؤَخِّرَ الصَّلَاةَ حَتَّى يَتَيَقَّنَ الْوَقْتَ ». Mālik, rapporté par Muṭarrif : « أَنَّ مِنْ سُنَّةِ الصَّلَاةِ فِي الْغَيْمِ تَأْخِيرَ الظُّهْرِ وَتَعْجِيلَ الْعَصْرِ ».",
    aqwal: [
      { auteur: "Al-Māzirī et d'autres", avis: "On peut connaître le temps par des instruments (astrolabe, quart de cercle) ; les juristes s'en tiennent à l'ombre, plus simple.", statut: "non_precise" },
      { auteur: "Al-Ghazālī (par Zarrūq)", avis: "Pas de mal à se servir du cadran (« بِالْمِيزَانِ »).", statut: "qawl" },
      { auteur: "Ibn al-ʿArabī (par Zarrūq)", avis: "Il le réprouve, faute d'usage chez les anciens.", statut: "qawl" },
      { auteur: "Aṭ-Ṭirāz, adh-Dhakhīra, al-Burzulī, Ibn Yūnus", avis: "On peut suivre un muezzin intègre et compétent, par ciel clair ou couvert.", statut: "non_precise" },
      { auteur: "Ibn al-Qaṣṣār (par Ibn ʿArafa, d'après al-Qarāfī)", avis: "Pas de taqlīd pour l'entrée du temps du ẓuhr, qui est évidente.", statut: "qawl" },
      { auteur: "Ibn Muḥriz", avis: "On ne suit pas un muezzin incompétent ou indigne ; la prière faite en le suivant ne vaut pas.", statut: "non_precise" },
      { auteur: "Aṭ-Ṭirāz", avis: "Par ciel couvert, on retarde jusqu'à la certitude ; l'opinion dominante ne suffit pas.", statut: "non_precise" },
      { auteur: "Al-Jawāhir (Ibn Shās)", avis: "Qui a un doute fait l'effort de juger et suit son opinion dominante, avec prudence.", statut: "qawl" },
      { auteur: "Mālik (par Muṭarrif et Ibn Ḥabīb)", avis: "Par ciel couvert, retarder le ẓuhr, avancer le ʿaṣr, retarder le maghrib, avancer le ʿishāʾ, retarder le ṣubḥ.", statut: "non_precise" }
    ],
    muatamad: "Confirmé en partie : al-Dasūqī concilie comme al-Ḥaṭṭāb la position d'al-Qarāfī (devoir collectif, taqlīd permis) et celle d'al-Madkhal (devoir de chacun) : « وَوَفَّقَ بَيْنَهُمَا بِحَمْلِ كَلَامِ صَاحِبِ الْمَدْخَلِ عَلَى أَنَّ الْمُرَادَ أَنَّهُ لَا يَجُوزُ لِلشَّخْصِ الدُّخُولُ فِي الصَّلَاةِ حَتَّى يَتَحَقَّقَ دُخُولَ الْوَقْتِ ». Les instruments et le ciel couvert ne sont pas traités dans le passage d'al-Dardīr / al-Dasūqī : non confirmés.",
    tarjih_hattab: "« فَتَحَرَّرَ مِنْ هَذَا أَنَّهُ يَجُوزُ التَّقْلِيدُ فِي الْأَوْقَاتِ لِمَنْ كَانَ عَدْلًا عَارِفًا ». Sur les instruments, il juge qu'al-Māzirī ne dit pas qu'ils sont réprouvés : « وَلَيْسَ فِيهِ تَصْرِيحٌ بِالْكَرَاهَةِ ».",
    tanbihat: [
      "Al-Madkhal : « وَمَذْهَبُ مَالِكٍ أَنَّ مَعْرِفَةَ الْأَوْقَاتِ فَرْضٌ فِي حَقِّ كُلِّ مُكَلَّفٍ » ; al-Ḥaṭṭāb l'entend ainsi : nul ne prie sans savoir le temps entré, par les moyens connus ou en suivant un homme intègre et compétent.",
      "Al-Qarāfī réprouve les muezzins qui annoncent l'aube d'après un calcul alors que, par ciel clair, on n'en voit aucune trace ; Ibn al-ʿArabī (al-ʿĀriḍa) dit innovateur celui qui prie le ṣubḥ d'après les demeures de la lune avant que l'aube paraisse.",
      "Le jour du Dajjāl qui dure un an, le hadith ordonne d'estimer les temps (« اُقْدُرُوا لَهُ قَدْرَهُ ») ; ʿIyāḍ et an-Nawawī l'expliquent.",
      "Al-Qarāfī (al-Yawāqīt) : un saint qui prie le ẓuhr sur une perception de miracle, avant le déclin visible, doit la refaire."
    ],
    divergences: [
      "Concordance : al-Dasūqī concilie al-Qarāfī et al-Madkhal de la même façon qu'al-Ḥaṭṭāb.",
      "Point à comparer, dans les sources d'al-Ḥaṭṭāb : par ciel couvert, aṭ-Ṭirāz exige la certitude, al-Jawāhir admet l'opinion dominante appuyée d'indices. Al-Ḥaṭṭāb renvoie la suite au segment « وَإِنْ شَكَّ فِي دُخُولِ الْوَقْتِ »."
    ],
    exemple: "Un employé de bureau n'a ni bâton ni ombre à mesurer : il prie le ẓuhr après l'appel d'un muezzin connu pour sa compétence et son sérieux. Un jour très couvert, sans muezzin fiable, il attend d'être certain que le temps est entré.",
    erreurs_frequentes: [
      "Croire qu'il faut toujours mesurer soi-même l'ombre.",
      "Suivre n'importe quel appel à la prière, même d'une personne incompétente.",
      "Prier par ciel couvert à l'heure habituelle sans s'assurer du temps."
    ],
    termes: [
      { ar: "تَقْلِيد", translit: "taqlîd", def: "Fait de suivre l'information ou l'avis d'autrui sans le vérifier soi-même (ici, le muezzin pour l'entrée du temps)." },
      { ar: "مُؤَذِّن", translit: "mou'adhdhin", def: "Muezzin : celui qui fait l'appel à la prière." },
      { ar: "غَيْم", translit: "ghaym", def: "Nuages qui couvrent le ciel et cachent le soleil." },
      { ar: "أَسْطُرْلَاب", translit: "asturlâb", def: "Astrolabe : instrument qui mesure la hauteur des astres, dont on tire l'heure." }
    ],
    quiz: [
      { q: "Peut-on connaître l'entrée du temps par un astrolabe ou un quart de cercle ?", choix: ["Oui, si l'instrument donne une certitude", "Non, jamais", "Seulement pour le ṣubḥ", "Seulement en voyage"], bonne: 0, explication: "« فَإِنَّ ذَلِكَ كَافٍ فِي مَعْرِفَةِ الْوَقْتِ »." },
      { q: "Quel muezzin peut-on suivre pour l'entrée du temps ?", choix: ["N'importe lequel", "Un muezzin intègre et compétent", "Seulement l'imam de la mosquée", "Aucun : chacun mesure l'ombre"], bonne: 1, explication: "« يَجُوزُ تَقْلِيدُ الْمُؤَذِّنِ الْعَدْلِ الْعَارِفِ »." },
      { q: "Que dit aṭ-Ṭirāz quand le ciel est couvert ?", choix: ["On prie dès qu'on pense le temps entré", "On prie à l'heure habituelle", "On ne prie pas ce jour-là", "On retarde jusqu'à être certain"], bonne: 3, explication: "« فَيَنْبَغِي أَنْ يُؤَخِّرَ الصَّلَاةَ حَتَّى يَتَيَقَّنَ الْوَقْتَ »." },
      { q: "Mise en situation : par ciel couvert, quelqu'un estime l'heure et prie ; il apprend ensuite qu'il a prié avant le temps. Que dit al-Jawāhir ?", choix: ["Sa prière est valide", "Il ne refait que s'il était imam", "Il refait sa prière", "Il refait seulement le ṣubḥ"], bonne: 2, explication: "« وَإِنْ وَقَعَتْ قَبْلَهُ قَضَاهُ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "384-388" },
    alertes: [
      "Mot douteux (n° 745, non résolu) : la citation d'al-Māzirī porte « تَكُونُ الشَّمْسُ مَحْجُوبَةً بِالْغَيْبِ » (569/386) ; lu « par les nuages ». Audit (unité 83) : absent d'at-Tawḍīḥ (14442, p. 250–285), d'Ibn ʿArafa (16968, p. 125–150) et de Minaḥ al-Jalīl (21614, p. 160–200) ; Sharḥ at-Talqīn non trouvé ; toujours non résolu. Non cité.",
      "« L'auteur d'al-Madkhal » n'est pas nommé autrement dans le texte.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 175 (Shamela 21604, page 174) ; seul le passage sur la connaissance du temps y répond."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-02",
    kitab: "sal", bab: "01", fasl: "01", ordre: 2,
    titre: "Le ʿaṣr : de la fin du temps du ẓuhr au jaunissement",
    titre_ar: "وَهُوَ أَوَّلُ وَقْتِ الْعَصْرِ لِلِاصْفِرَارِ",
    objectif: "Savoir quand commence et finit le temps choisi du ʿaṣr.",
    matn: "وَهُوَ أَوَّلُ وَقْتِ الْعَصْرِ لِلِاصْفِرَارِ",
    regle_pratique: "Le temps choisi du ʿaṣr commence quand l'ombre de l'objet égale sa hauteur (la fin du ẓuhr) et dure jusqu'à ce que la lumière du soleil jaunisse sur le sol et les murs (non sur le disque lui-même) : c'est l'avis de la Mudawwana.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le texte n'en donne pas ici."
    },
    explication: "Al-Ḥaṭṭāb : « وَذَكَرَ الْمُصَنِّفُ أَنَّ آخِرَ وَقْتِ الظُّهْرِ هُوَ أَوَّلُ وَقْتِ الْعَصْرِ الْمُخْتَارِ ». La fin est le jaunissement, d'après le hadith « وَقْتُ الْعَصْرِ مَا لَمْ تَصْفَرَّ الشَّمْسُ », rapporté par Muslim ; « وَهَذَا مَذْهَبُ الْمُدَوَّنَةِ ».\n\nOù voir ce jaunissement ? Al-Muntaqā : « وَصُفْرَتُهَا إنَّمَا تُعْتَبَرُ فِي الْأَرْضِ وَالْجُدُرِ لَا فِي عَيْنِ الشَّمْسِ ».\n\nUne autre riwāya fixe la fin quand l'ombre égale deux fois l'objet. Al-Qāḍī Abū Bakr juge les deux équivalentes : le soleil reste blanc jusqu'à l'ombre double, puis il entre dans le تَطْفِيل (tatfîl), son penchant vers le coucher, et le jaune s'installe.\n\nLe ʿaṣr et le ṣubḥ sont الْبَرْدَانِ (al-bardân), « les deux fraîches », dans le hadith « مَنْ صَلَّى الْبَرْدَيْنِ دَخَلَ الْجَنَّةَ ».",
    aqwal: [
      { auteur: "La Mudawwana", avis: "Le temps choisi du ʿaṣr finit au jaunissement.", statut: "non_precise" },
      { auteur: "Mālik (riwāya d'Ibn ʿAbd al-Ḥakam) ; Ibn al-Mawwāz et Ibn Ḥabīb (selon Ibn Nājī)", avis: "Il finit quand l'ombre égale deux fois l'objet.", statut: "qawl" },
      { auteur: "Al-Qāḍī Abū Bakr (par al-Jawāhir) ; de même Ibn Bashīr", avis: "Les deux avis sont rapportés du Prophète et reviennent au même.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : al-Dardīr, « (وَهُوَ) أَيْ آخِرُ وَقْتِ الظُّهْرِ (أَوَّلُ وَقْتِ الْعَصْرِ) الِاخْتِيَارِيِّ وَيَنْتَهِي (لِلِاصْفِرَارِ) » ; al-Dasūqī : « أَيْ لِاصْفِرَارِ الشَّمْسِ فِي الْأَرْضِ وَالْجُدُرِ لَا بِحَسَبِ عَيْنِهَا ».",
    tarjih_hattab: null,
    tanbihat: [
      "Noms de la prière, d'après al-Jazūlī : ʿaṣr, parce qu'elle se fait à la fin du jour, et ʿashī.",
      "Ibn Muḥriz, rapporté par Ibn Nājī : le disque du soleil « لَا تَزَالُ نَقِيَّةً حَتَّى تَغْرُبَ »."
    ],
    divergences: [
      "Concordance : al-Dardīr et al-Dasūqī placent le début du ʿaṣr à la fin du ẓuhr et la fin au jaunissement sur le sol et les murs, comme al-Ḥaṭṭāb."
    ],
    exemple: "En fin d'après-midi, la lumière commence à jaunir sur les façades, alors que le soleil paraît encore blanc. Le temps choisi du ʿaṣr est fini : qui ne l'a pas encore priée sans excuse est en retard.",
    erreurs_frequentes: [
      "Regarder le disque du soleil pour juger du jaunissement.",
      "Croire que le temps choisi du ʿaṣr dure jusqu'au coucher.",
      "Commencer le ʿaṣr avant que l'ombre égale l'objet."
    ],
    termes: [
      { ar: "تَطْفِيل", translit: "tatfîl", def: "Fait, pour le soleil, de pencher vers le coucher ; c'est alors que le jaunissement s'installe." },
      { ar: "الْبَرْدَانِ", translit: "al-bardân", def: "« Les deux fraîches » : le ṣubḥ et le ʿaṣr." },
      { ar: "قَامَة", translit: "qâma", def: "Hauteur d'un homme debout (ou d'un objet dressé) ; chez les juristes, ombre égale à la hauteur de l'objet." }
    ],
    quiz: [
      { q: "Quand commence le temps choisi du ʿaṣr ?", choix: ["Au déclin du soleil", "Au jaunissement", "Une heure avant le coucher", "Quand l'ombre égale l'objet, à la fin du temps du ẓuhr"], bonne: 3, explication: "« أَنَّ آخِرَ وَقْتِ الظُّهْرِ هُوَ أَوَّلُ وَقْتِ الْعَصْرِ الْمُخْتَارِ »." },
      { q: "Jusqu'à quand dure-t-il, selon la Mudawwana ?", choix: ["Jusqu'au coucher", "Jusqu'à ce que l'ombre fasse trois fois l'objet", "Jusqu'au jaunissement", "Jusqu'à l'appel du maghrib"], bonne: 2, explication: "« وَقْتُ الْعَصْرِ مَا لَمْ تَصْفَرَّ الشَّمْسُ » ; « وَهَذَا مَذْهَبُ الْمُدَوَّنَةِ »." },
      { q: "Où regarde-t-on le jaunissement, selon al-Muntaqā ?", choix: ["Sur le sol et les murs", "Sur le disque du soleil", "Dans le ciel à l'est", "Sur l'eau"], bonne: 0, explication: "« إنَّمَا تُعْتَبَرُ فِي الْأَرْضِ وَالْجُدُرِ لَا فِي عَيْنِ الشَّمْسِ »." },
      { q: "Mise en situation : la lumière du soleil commence à jaunir sur les murs, alors que le disque est encore clair. Le temps choisi du ʿaṣr est-il fini ?", choix: ["Non, tant que le disque est clair", "Oui : c'est le jaunissement sur les murs qui compte", "Non, il dure jusqu'au coucher", "Seulement en hiver"], bonne: 1, explication: "Al-Dasūqī : « لِاصْفِرَارِ الشَّمْسِ فِي الْأَرْضِ وَالْجُدُرِ لَا بِحَسَبِ عَيْنِهَا »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "389" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 177 (Shamela 21604, page 176)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-03",
    kitab: "sal", bab: "01", fasl: "01", ordre: 3,
    titre: "Le temps commun au ẓuhr et au ʿaṣr : divergence sur sa place",
    titre_ar: "وَاشْتَرَكَتَا بِقَدْرِ إحْدَاهُمَا",
    objectif: "Savoir que le ẓuhr et le ʿaṣr ont un temps commun, et les deux avis sur sa place.",
    matn: "وَاشْتَرَكَتَا بِقَدْرِ إحْدَاهُمَا وَهَلْ فِي آخِرِ الْقَامَةِ الْأُولَى، أَوْ أَوَّلِ الثَّانِيَةِ؟ خِلَافٌ",
    regle_pratique: "Selon l'avis mashhūr, le ẓuhr et le ʿaṣr ont un temps commun de la durée de l'une d'elles (quatre rakʿas, deux en voyage) ; deux avis, chacun déclaré mashhūr, le placent à la fin de la première qāma (on peut alors y faire le ʿaṣr) ou au début de la seconde (on peut alors y faire le ẓuhr sans péché).",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Al-Dardīr : sur le premier avis, retarder le ẓuhr au début de la seconde qāma est un péché ; sur le second, le ʿaṣr fait à la fin de la première qāma est nul."
    },
    explication: "Le temps de l'un commençant à la fin de l'autre, il y a un اِشْتِرَاك (ichtirâk), un temps commun. Ibn Rushd, dans al-Muqaddimāt : Ibn Ḥabīb n'en admet pas, mais « وَالْمَشْهُورُ فِي الْمَذْهَبِ أَنَّ الْعَصْرَ مُشَارِكَةٌ لِلظُّهْرِ فِي وَقْتِ الِاخْتِيَارِ ». La preuve est le hadith de Jibrīl : le second jour, il fait le ẓuhr à l'heure où il avait fait le ʿaṣr la veille.\n\nSa durée : « فَذَلِكَ بِمِقْدَارِ مَا يَسَعُ أَحَدَهُمَا ». Deux personnes qui feraient l'une le ẓuhr, l'autre le ʿaṣr, prieraient toutes deux dans le temps choisi.\n\nSa place est discutée. Ibn Rushd : « وَالْأَظْهَرُ أَنَّ الْعَصْرَ هِيَ الْمُشَارِكَةُ لِلظُّهْرِ فِي آخِرِ الْقَامَةِ الْأُولَى ». Ibn ʿAṭāʾ Allāh et Ibn Rāshid ont déclaré mashhūr cet avis ; Sanad et Ibn al-Ḥājib, l'autre. D'où le mot « خِلَافٌ » de Khalīl. At-Tawḍīḥ en donne l'origine : dans le hadith, « il pria » veut-il dire « il commença » ou « il finit » ?",
    aqwal: [
      { auteur: "Mashhūr de l'école (Ibn Rushd, al-Muqaddimāt)", avis: "Le ʿaṣr partage avec le ẓuhr une partie de son temps choisi.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb ; Ibn al-Mawwāz et Ibn al-Mājishūn (selon al-Lakhmī et aṭ-Ṭirāz) ; choisi par Ibn al-ʿArabī", avis: "Pas de temps commun.", statut: "qawl" },
      { auteur: "Ibn Rushd (« وَالْأَظْهَرُ ») ; déclaré mashhūr par Ibn ʿAṭāʾ Allāh et Ibn Rāshid", avis: "Le temps commun est à la fin de la première qāma.", statut: "mashhur" },
      { auteur: "Déclaré mashhūr par Sanad et Ibn al-Ḥājib", avis: "Le temps commun est au début de la seconde qāma.", statut: "mashhur" },
      { auteur: "Ibn al-Qaṣṣār (par Ibn Yūnus et at-Tawḍīḥ)", avis: "Après quatre rakʿas depuis le déclin, le ʿaṣr partage tout le temps du ẓuhr.", statut: "qawl" },
      { auteur: "Ashhab (al-Majmūʿa)", avis: "Il espère valide le ʿaṣr fait avant la fin de la qāma.", statut: "qawl" }
    ],
    muatamad: "Non tranché : al-Dardīr garde « خِلَافٌ فِي التَّشْهِيرِ ». Al-Dasūqī, d'après al-Bunānī, voit dans l'ordre de Khalīl un indice : « وَفِي جَزْمِ الْمُصَنِّفُ بِهِ قَبْلَ إشْعَارٍ بِأَنَّهُ الرَّاجِحُ عِنْدَهُ ». L'existence du temps commun et sa durée sont confirmées (« وَاشْتَرَكَا … بِقَدْرِ إحْدَاهُمَا »).",
    tarjih_hattab: "Il corrige le commentateur qui avait inversé les tashhīr : « وَالصَّوَابُ مَا ذَكَرْتُهُ ». Contre l'idée qu'Ibn Ḥabīb serait seul à nier le temps commun : « وَلَيْسَ كَذَلِكَ ».",
    tanbihat: [
      "Le commentateur (« الشَّارِحُ ») a, dans ses trois commentaires, attribué à Sanad le tashhīr de la fin de la première qāma, et l'inverse à Ibn Rāshid et Ibn ʿAṭāʾ ; at-Tawḍīḥ porte l'attribution juste.",
      "Ce temps commun de choix est distinct du temps commun de nécessité, qui sert à joindre deux prières en voyage ; al-Ḥaṭṭāb précise qu'en voyage il commence après deux rakʿas, non quatre.",
      "Ibn Farḥūn : Ibn Ḥabīb n'a pas nié expressément le temps commun ; ses textes peuvent se lire autrement."
    ],
    divergences: [
      "Concordance : al-Dardīr admet le temps commun et en fixe la durée à quatre rakʿas en résidence, deux en voyage.",
      "Point à comparer : al-Dardīr attribue à Sanad le tashhīr du premier avis ; al-Dasūqī le corrige, comme al-Ḥaṭṭāb : « إنَّمَا شَهَرَ الثَّانِيَ لَا الْأَوَّلَ ».",
      "Complément d'al-Dasūqī : sur le premier avis, la fin de la première qāma est un temps choisi pour les deux prières, non un temps de nécessité."
    ],
    exemple: "L'ombre va bientôt égaler l'objet. Selon le premier avis, quelqu'un qui commence alors le ʿaṣr et finit au moment où l'ombre égale l'objet a prié dans le temps ; selon le second, il aurait dû attendre. Selon le second, qui fait le ẓuhr juste après n'a pas péché ; selon le premier, il est en retard.",
    erreurs_frequentes: [
      "Croire que le ẓuhr et le ʿaṣr n'ont aucun temps commun.",
      "Croire que ce temps commun dure toute l'après-midi.",
      "Attribuer à Sanad le tashhīr de la fin de la première qāma."
    ],
    termes: [
      { ar: "اِشْتِرَاك", translit: "ichtirâk", def: "Temps commun : durée où deux prières (ẓuhr et ʿaṣr, maghrib et ʿishāʾ) peuvent l'une et l'autre être faites." },
      { ar: "قَامَة", translit: "qâma", def: "Hauteur d'un homme debout (ou d'un objet dressé) ; chez les juristes, ombre égale à la hauteur de l'objet." }
    ],
    quiz: [
      { q: "Selon l'avis mashhūr, le ẓuhr et le ʿaṣr ont-ils un temps commun ?", choix: ["Non, aucun", "Oui, toute l'après-midi", "Seulement en voyage", "Oui, de la durée de l'une d'elles"], bonne: 3, explication: "« فَذَلِكَ بِمِقْدَارِ مَا يَسَعُ أَحَدَهُمَا »." },
      { q: "Qui a déclaré mashhūr l'avis du temps commun au début de la seconde qāma ?", choix: ["Sanad et Ibn al-Ḥājib", "Ibn Rāshid et Ibn ʿAṭāʾ Allāh", "Ibn Ḥabīb", "Ibn al-ʿArabī"], bonne: 0, explication: "« وَشَهَّرَ سَنَدٌ وَابْنُ الْحَاجِبِ الْقَوْلَ بِأَنَّ الِاشْتِرَاكَ فِي أَوَّلِ الْقَامَةِ الثَّانِيَةِ »." },
      { q: "Mise en situation : selon l'avis qui place le temps commun à la fin de la première qāma, quelqu'un fait le ʿaṣr juste avant que l'ombre égale l'objet et finit quand elle l'égale. Sa prière ?", choix: ["Est nulle", "Est valide", "N'est valide qu'en voyage", "Doit être refaite au jaunissement"], bonne: 1, explication: "Al-Dardīr : « فَمَنْ صَلَّى الْعَصْرَ فِي آخِرِ الْقَامَةِ بِحَيْثُ إذَا سَلَّمَ مِنْهَا فَرَغَتْ الْقَامَةُ صَحَّتْ صَلَاتُهُ »." },
      { q: "Quelle erreur al-Ḥaṭṭāb corrige-t-il chez le commentateur qu'il cite ?", choix: ["Il a nié le temps commun", "Il a placé le ʿaṣr avant le ẓuhr", "Il a inversé l'attribution des deux tashhīr", "Il a cité un hadith inexistant"], bonne: 2, explication: "« عَكَسَ الشَّارِحُ … النَّقْلَ عَنْ سَنَدٍ وَابْنِ رَاشِدٍ وَابْنِ عَطَاءِ اللَّهِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "390-391" },
    alertes: [
      "Variante (n° 746, précisé) : le « ص » porte « وَاشْتَرَكَتَا » (569/389) ; le Mukhtaṣar seul (11355, p. 27) et al-Dardīr (21604/176) : « وَاشْتَرَكَا » ; al-Dasūqī : « ذُكِرَ بِاعْتِبَارِ الْفَرْضَيْنِ ». Même sens ; matn gardé selon Mawāhib.",
      "Attribution inversée chez al-Dardīr (n° 747, précisé) : « وَهُوَ الْمَشْهُورُ عِنْدَ سَنَدٍ وَغَيْرِهِ » (21604/176) ; al-Dasūqī : « إنَّمَا شَهَرَ الثَّانِيَ » ; Mawāhib (569/389) attribue à Sanad le second avis.",
      "Mots altérés (n° 748, corrigé) : la citation d'al-Muqaddimāt porte « فَإِنْ قُلْتَ: لَا يَصْلُحُ لِلظُّهْرِ وَلَا لِلْعَصْرِ » (569/389) ; al-Muqaddimāt (21735, p. 141) : « وإن قلت لا تصلح للظهر ولا للعصر في الاختيار ». Lu « si court soit-il » ; non cité comme règle.",
      "Nom douteux (n° 749, non résolu, précisé) : « يُفْهَمُ مِنْ كَلَامِ ابْنِ بَشِيرٍ الْمُتَقَدِّمِ » (569/390). Audit (unité 83) : la phrase renvoie à ce que dit plus haut al-Muqaddimāt d'Ibn Rushd (569/389 : « فَذَهَبَ ابْنُ حَبِيبٍ إلَى أَنَّهُ لَا اشْتِرَاكَ بَيْنَهُمَا ») ; lecture probable « Ibn Rushd », mais aucun témoin ne la porte. Sans effet sur la règle.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 177 (Shamela 21604, page 176)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-80 */
]);
