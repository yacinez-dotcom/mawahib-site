/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 1 — v1.1r
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 1 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : faṣl sal-01-01 (les temps de la prière), à partir de sal-01-01-01a (unité 80) — t. 1, p. 381 et suivantes.
   v1.0r : unité 80 refaite le 2026-11-30 (la v1.0 du 2026-11-28 et la v1.1 sont perdues) — sal-01-01-01a, -01b, -01c, -02, -03
          (Mawāhib, t. 1, p. 381–391 ; al-Dardīr / al-Dasūqī, t. 1, p. 175–177), d'après les sources relues sur Shamela et le
          rapport d'origine (docs/verifications/sal-01-unite80.md : mêmes fiches) ; segment 01 découpé en trois sous-fiches ;
          reports de l'audit de l'unité 83 faits dans les alertes (n° 745, 749).
   v1.1r : unité 81 refaite le 2026-11-30 — sal-01-01-04a, -04b, -04c, -05a, -05b, -06a, -06b (Mawāhib, t. 1, p. 391–401 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 177–179), d'après les sources relues sur Shamela et le rapport d'origine
          (docs/verifications/sal-01-unite81.md) ; reports de l'audit de l'unité 83 faits dans les alertes (n° 752, 756).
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
  },
  /* FIN-UNITE-80 */
  {
    id: "sal-01-01-04a",
    kitab: "sal", bab: "01", fasl: "01", ordre: 4,
    titre: "Le maghrib entre quand tout le disque du soleil a disparu",
    titre_ar: "وَلِلْمَغْرِبِ غُرُوبُ الشَّمْسِ",
    objectif: "Savoir reconnaître l'entrée du temps du maghrib et les noms de cette prière.",
    matn: "وَلِلْمَغْرِبِ غُرُوبُ الشَّمْسِ تُقَدَّرُ بِفِعْلِهَا بَعْدَ شُرُوطِهَا",
    regle_pratique: "Le maghrib entre quand tout le disque du soleil a disparu, même pour qui le regarderait d'une hauteur ; la lumière qui reste sur les murs et la rougeur ne comptent pas, et le maghrib n'est jamais valide avant.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le maghrib fait avant le coucher n'est pas valide : « وَأَجْمَعَتْ الْأُمَّةُ عَلَى أَنَّهُ لَا يَجُوزُ فِعْلُهَا قَبْلَ الْغُرُوبِ بِحَالٍ »."
    },
    explication: "Le غُرُوب (ghouroûb), le coucher, est ici celui de tout le disque : « وَالْمُرَادُ بِالْغُرُوبِ غُرُوبُ قُرْصِ الشَّمْسِ جَمِيعِهِ بِحَيْثُ لَا يُرَى مِنْهُ شَيْءٌ لَا مِنْ سَهْلٍ، وَلَا مِنْ جَبَلٍ ». C'est le coucher de la Loi, un peu après celui des astronomes, qui regardent le centre du disque.\n\nIbn Bashīr : là où le soleil se couche derrière des montagnes, on regarde vers l'est ; quand l'obscurité y monte, le soleil a disparu. Al-Jawāhir : on regarde le disque, « دُونَ أَثَرِهَا وَشُعَاعِهَا ». Le شُعَاع (chouʿâʿ) est la lumière qui reste sur les murs ; elle ne compte pas.\n\nLa prière s'appelle aussi صَلَاةُ الشَّاهِدِ (salâtou ch-châhid). Selon Mālik, c'est parce que le voyageur ne la raccourcit pas et la prie comme le résident (« الشَّاهِد »). Un autre avis y voit une étoile nommée ainsi.",
    aqwal: [
      { auteur: "Mālik (al-ʿUtbiyya, par an-Nawādir ; suivi par ar-Risāla)", avis: "« Prière du shāhid » : le voyageur la prie comme le résident.", statut: "non_precise" },
      { auteur: "Avis rapporté sans attribution (al-Jazūlī, avec un hadith) ; jugé plus juste par at-Tūnisī (par Ibn Nājī)", avis: "Le nom vient d'une étoile appelée « shāhid », qui paraît au coucher.", statut: "qawl" },
      { auteur: "Avis rapporté sans attribution (« وَقِيلَ »)", avis: "Le nom vient de ce que celui qui est présent la prie sans attendre l'absent.", statut: "qawl" },
      { auteur: "Al-Māwardī (shāfiʿite)", avis: "Il faut que la lumière ait quitté les murs ; ad-Damīrī : « وَالْإِجْمَاعُ مُنْعَقِدٌ عَلَى خِلَافِ دَعْوَاهُ ».", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr, « أَيْ غِيَابُ جَمِيعِ قُرْصِ (الشَّمْسِ) » ; al-Dasūqī : c'est « الْغُرُوبُ الشَّرْعِيُّ الَّذِي يَتَرَتَّبُ عَلَيْهِ جَوَازُ الدُّخُولِ فِي الصَّلَاةِ وَجَوَازُ الْفِطْرِ ».",
    tarjih_hattab: "Sur le nom : contre al-Fākihānī, « وَلَا يَلْزَمُ ذَلِكَ؛ لِأَنَّ وَجْهَ التَّسْمِيَةِ لَا يَلْزَمُ اطِّرَادُهُ ». Il comprend d'Ibn al-Munīr que l'interdiction de l'appeler ʿishāʾ est une réprobation ; le duel « الْعِشَاءَيْنِ » de la Mudawwana ne prouve pas ce nom, car il est « مِنْ بَابِ التَّغْلِيبِ » (un seul nom pour deux prières).",
    tanbihat: [
      "Appeler le maghrib « ʿishāʾ » : le hadith d'al-Bukhārī l'interdit ; at-Tanbīhāt : « وَلَا يُقَالُ: لَهَا عِشَاءٌ لَا لُغَةً، وَلَا شَرْعًا ». Ibn al-Munīr, rapporté par Ibn Ḥajar, explique l'interdiction par la confusion avec l'autre prière.",
      "Ibn Farḥūn : le soleil doit avoir disparu aussi pour qui est sur les montagnes ; on se fie à l'obscurité qui monte de l'est, non à la rougeur, qui dure plus longtemps."
    ],
    divergences: [
      "Concordance : al-Dardīr et al-Ḥaṭṭāb exigent la disparition de tout le disque.",
      "Complément d'al-Dasūqī : le coucher des astronomes (le centre du disque) précède celui de la Loi d'un demi-degré."
    ],
    exemple: "En ville, le soleil a disparu derrière les immeubles, mais on le voit encore depuis une colline voisine : le temps du maghrib n'est pas entré. Il entre quand le disque a disparu pour tous, même si de la lumière reste sur les façades.",
    erreurs_frequentes: [
      "Prier le maghrib dès que le soleil passe derrière un bâtiment.",
      "Attendre que la rougeur du ciel disparaisse.",
      "Croire que la lumière restée sur les murs empêche de prier."
    ],
    termes: [
      { ar: "غُرُوب", translit: "ghouroûb", def: "Coucher du soleil ; pour la Loi, la disparition de tout le disque." },
      { ar: "شُعَاع", translit: "chouʿâʿ", def: "Rayons, lumière du soleil qui reste sur les murs ou dans le ciel ; elle ne compte pas pour le coucher." },
      { ar: "صَلَاةُ الشَّاهِدِ", translit: "salâtou ch-châhid", def: "Autre nom du maghrib ; on l'explique par une étoile appelée « shāhid » ou par le voyageur qui la prie comme le résident." }
    ],
    quiz: [
      { q: "Quand entre le temps du maghrib ?", choix: ["Quand tout le disque du soleil a disparu", "Quand la moitié du disque a disparu", "Quand la rougeur du ciel a disparu", "Quand les étoiles paraissent"], bonne: 0, explication: "« وَالْمُرَادُ بِالْغُرُوبِ غُرُوبُ قُرْصِ الشَّمْسِ جَمِيعِهِ »." },
      { q: "La lumière qui reste sur les murs après le coucher empêche-t-elle de prier ?", choix: ["Oui, selon l'école", "Oui, tant qu'elle est rouge", "Seulement en été", "Non ; l'avis contraire d'al-Māwardī va contre le consensus"], bonne: 3, explication: "« فَلَا يَضُرُّ بَقَاءُ شُعَاعِهَا فِي الْجِدَارَاتِ خِلَافًا لِلْمَاوَرْدِيِّ »." },
      { q: "Mise en situation : en ville, le soleil a disparu derrière les immeubles, mais on le voit encore du haut d'une colline voisine. Peut-on prier le maghrib ?", choix: ["Oui, puisqu'il a disparu pour nous", "Non, pas tant qu'on peut le voir d'une hauteur", "Oui, si l'on est en voyage", "Oui, si la lumière a baissé"], bonne: 1, explication: "« بِحَيْثُ لَا يُرَى مِنْهُ شَيْءٌ لَا مِنْ سَهْلٍ، وَلَا مِنْ جَبَلٍ »." },
      { q: "Pourquoi le maghrib s'appelle-t-il « prière du shāhid », selon Mālik ?", choix: ["Parce qu'on la prie devant témoins", "Parce que les anges en témoignent", "Parce que le voyageur ne la raccourcit pas et la prie comme le résident", "Parce qu'elle se fait à la mosquée"], bonne: 2, explication: "« لِأَنَّ الْمُسَافِرَ لَا يَقْصُرُهَا وَيُصَلِّيهَا كَصَلَاةِ الشَّاهِدِ وَهُوَ الْحَاضِرُ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "391-392" },
    alertes: [
      "Duel fautif (n° 750, corrigé) : le premier « ص » porte « بَعْدَ شُرُوطِهِمَا » (569/390) ; le second « ص » d'al-Ḥaṭṭāb (569/391–392), le Mukhtaṣar seul (11355, p. 27) et al-Dardīr (21604/176) : « شُرُوطِهَا ».",
      "Variante (n° 751, précisé) : Mawāhib porte « تُقَدَّرُ » ; le Mukhtaṣar seul et al-Dardīr : « يُقَدَّرُ ». Même sens ; gardé selon Mawāhib.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 177 (Shamela 21604, page 176)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-04b",
    kitab: "sal", bab: "01", fasl: "01", ordre: 4,
    titre: "Le temps choisi du maghrib ne s'étend pas : les deux riwāyas",
    titre_ar: "تُقَدَّرُ بِفِعْلِهَا بَعْدَ شُرُوطِهَا",
    objectif: "Savoir que le temps choisi du maghrib est étroit selon l'avis retenu, et connaître l'avis contraire.",
    matn: "تُقَدَّرُ بِفِعْلِهَا بَعْدَ شُرُوطِهَا",
    regle_pratique: "Le temps choisi du maghrib est étroit : il ne dure que le temps de remplir ses conditions et de faire ses trois rakʿas après le coucher (avis le plus répandu, retenu par al-Dasūqī) ; une autre riwāya de Mālik le fait durer jusqu'à la disparition du crépuscule rouge.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le texte n'en donne pas ici ; le péché du retard est traité plus loin dans le faṣl."
    },
    explication: "Al-Ḥaṭṭāb : « يَعْنِي أَنَّ وَقْتَ الْمَغْرِبِ غَيْرُ مُمْتَدٍّ بَلْ يُقَدَّرُ بِمَا يَسَعُ فِعْلَهَا بَعْدَ شُرُوطِهَا ». C'est l'اِتِّحَاد (ittihâd), le temps unique.\n\nDeux riwāyas : le temps unique, ou un temps prolongé jusqu'à la disparition de la حُمْرَةُ الشَّفَقِ (houmratou ch-chafaq), la rougeur du crépuscule. Ibn al-Ḥājib : « رِوَايَةُ الِاتِّحَادِ أَشْهَرُ ». Sa preuve : dans le hadith de Jibrīl, le maghrib est prié à la même heure les deux jours.\n\nL'اِمْتِدَاد (imtidâd), le prolongement, s'appuie sur le Muwaṭṭaʾ : « إذَا ذَهَبَتْ الْحُمْرَةُ فَقَدْ وَجَبَتْ الْعِشَاءُ وَخَرَجْتُ مِنْ وَقْتِ الْمَغْرِب ». On l'a aussi tiré de quatre passages de la Mudawwana (le voyageur, celui qui cherche l'eau, la nuit de pluie, la jonction). Certains l'ont contesté : ces cas relèvent de l'excuse.",
    aqwal: [
      { auteur: "Ibn al-Ḥājib (« أَشْهَرُ ») ; al-Istidhkār ; Ibn ʿArafa ; sens apparent de la Mudawwana et riwāya des Bagdadiens (aṭ-Ṭirāz) ; riwāya d'Ibn ʿAbd al-Ḥakam et avis d'Ibn al-Mawwāz (al-Jawāhir)", avis: "Le temps choisi du maghrib est unique.", statut: "mashhur" },
      { auteur: "Mālik (al-Muwaṭṭaʾ) ; Ashhab ; choisi par al-Bājī ; « la plupart des gens » (aṭ-Ṭirāz) ; jugé juste par Ibn al-ʿArabī et dit mashhūr par lui et ar-Rajrājī", avis: "Le temps choisi du maghrib dure jusqu'à la disparition du crépuscule rouge.", statut: "qawl" },
      { auteur: "Ashhab (par al-Lakhmī et Ibn al-ʿArabī)", avis: "Il dure jusqu'à trois rakʿas après la disparition du crépuscule.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dasūqī, « وَلَكِنَّ الْحَقَّ أَنَّ الْقَوْلَ بِالِامْتِدَادِ ضَعِيفٌ وَإِنْ كَانَ فِيهِ نَوْعُ قُوَّةٍ وَالْمُعْتَمَدُ مَا مَشَى عَلَيْهِ الْمُصَنِّفُ مِنْ رِوَايَةِ ابْنِ الْقَاسِمِ ».",
    tarjih_hattab: null,
    tanbihat: [
      "Sur le cas de celui qui cherche l'eau, al-Ḥaṭṭāb note qu'on peut retarder une prière au-delà de son temps choisi pour atteindre l'eau ; la permission d'attendre le crépuscule peut venir « لِقُوَّةِ الْقَوْلِ بِالِامْتِدَادِ » (voir l'alerte n° 752).",
      "Aṭ-Ṭirāz : sur l'avis du temps prolongé, le maghrib a-t-il un temps commun avec le ʿishāʾ, avant ou après le crépuscule ? Ces questions se discutent comme pour le ẓuhr et le ʿaṣr.",
      "Avancer le ʿishāʾ avant le crépuscule n'est pas valide selon l'avis mashhūr."
    ],
    divergences: [
      "Concordance : al-Dasūqī retient le temps unique, comme le matn.",
      "Point à comparer : la source du temps unique. Aṭ-Ṭirāz le rapporte des Bagdadiens, al-Jawāhir d'Ibn ʿAbd al-Ḥakam ; al-Dasūqī en fait la riwāya d'Ibn al-Qāsim. Il juge faible le temps prolongé, que d'autres disent juste ou mashhūr."
    ],
    exemple: "Un résident déjà en état d'ablutions entend l'appel du maghrib. Selon l'avis retenu, il prie sans tarder au-delà du temps nécessaire aux conditions et aux trois rakʿas. Selon l'autre riwāya, il aurait jusqu'à la disparition du crépuscule rouge.",
    erreurs_frequentes: [
      "Croire que le temps choisi du maghrib dure jusqu'au ʿishāʾ selon l'avis retenu.",
      "Ignorer que l'école connaît une riwāya du temps prolongé.",
      "Prendre les permissions données au voyageur pour la règle du résident."
    ],
    termes: [
      { ar: "اِتِّحَاد", translit: "ittihâd", def: "Temps unique : le temps choisi du maghrib ne s'étend pas au-delà de la durée de la prière et de ses conditions." },
      { ar: "اِمْتِدَاد", translit: "imtidâd", def: "Prolongement : avis selon lequel le temps choisi du maghrib dure jusqu'à la disparition du crépuscule rouge." },
      { ar: "حُمْرَةُ الشَّفَقِ", translit: "houmratou ch-chafaq", def: "La rougeur du crépuscule ; sa disparition marque le début du ʿishāʾ." }
    ],
    quiz: [
      { q: "Selon l'avis le plus répandu, le temps choisi du maghrib est-il long ?", choix: ["Oui, jusqu'au tiers de la nuit", "Oui, jusqu'à la disparition du crépuscule", "Oui, une heure", "Non : il dure le temps des conditions et de la prière"], bonne: 3, explication: "« يَعْنِي أَنَّ وَقْتَ الْمَغْرِبِ غَيْرُ مُمْتَدٍّ »." },
      { q: "Qui juge plus répandue la riwāya du temps unique ?", choix: ["Ibn al-Ḥājib", "Ibn al-ʿArabī", "Ar-Rajrājī", "Ashhab"], bonne: 0, explication: "« قَالَ ابْنُ الْحَاجِبِ رِوَايَةُ الِاتِّحَادِ أَشْهَرُ »." },
      { q: "Mise en situation : sans excuse, un résident prêt à prier retarde le maghrib d'une demi-heure après le coucher. Selon l'avis retenu par al-Dasūqī ?", choix: ["Il est encore dans le temps choisi", "Il n'y a aucun problème jusqu'au ʿishāʾ", "Il a dépassé le temps choisi", "Sa prière est nulle"], bonne: 2, explication: "« وَالْمُعْتَمَدُ مَا مَشَى عَلَيْهِ الْمُصَنِّفُ مِنْ رِوَايَةِ ابْنِ الْقَاسِمِ » : un temps étroit." },
      { q: "Quelle phrase du Muwaṭṭaʾ fonde l'avis du temps prolongé ?", choix: ["« Le maghrib a un temps unique »", "« Quand la rougeur s'en va, le ʿishāʾ est dû et l'on sort du temps du maghrib »", "« Le maghrib se prie à la nuit noire »", "« Le maghrib se joint au ʿaṣr »"], bonne: 1, explication: "« إذَا ذَهَبَتْ الْحُمْرَةُ فَقَدْ وَجَبَتْ الْعِشَاءُ وَخَرَجْتُ مِنْ وَقْتِ الْمَغْرِب »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "392-396" },
    alertes: [
      "Mot douteux (n° 752, non résolu) : « فَالْأَخْذُ مِنْهَا قَوْلِيٌّ » (569/392) ; lu « قَوِيٌّ » d'après le contexte. Audit (unité 83) : absent des témoins consultés (at-Tawḍīḥ 14442, p. 250–285 ; Ibn ʿArafa 16968, p. 125–150 ; Minaḥ 21614, p. 160–200) ; toujours non résolu. Non cité.",
      "Nom répété (n° 756, non résolu) : « لِابْنِ حَبِيبٍ وَعَبْدِ الْمَلِكِ وَابْن الْمَوَّازِ وَابْنِ حَبِيبٍ وَيَقُولَانِ » (569/395). Audit (unité 83) : la liste n'a été retrouvée ni dans at-Tawḍīḥ ni chez Ibn ʿArafa ; toujours non résolu. Non cité.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 177–178 (Shamela 21604, pages 176–177)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-04c",
    kitab: "sal", bab: "01", fasl: "01", ordre: 4,
    titre: "Ce que compte le temps du maghrib : purification, habits, adhān, iqāma, trois rakʿas",
    titre_ar: "تُقَدَّرُ بِفِعْلِهَا بَعْدَ شُرُوطِهَا — حَدُّ الْوَقْتِ",
    objectif: "Savoir mesurer le temps étroit du maghrib et ce qu'on peut faire une fois la prière commencée.",
    matn: "تُقَدَّرُ بِفِعْلِهَا بَعْدَ شُرُوطِهَا",
    regle_pratique: "Le temps du maghrib se mesure au temps habituel qu'il faut pour se purifier (ghousl compris), s'habiller, faire l'adhān, l'iqāma et trois rakʿas ; qui est déjà prêt prie de préférence aussitôt, sans péché s'il tarde un peu dans cette limite ; une fois commencée, la prière peut se prolonger jusqu'à la disparition du crépuscule.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le texte n'en donne pas ici."
    },
    explication: "Que compte ce temps étroit ? Ibn al-ʿArabī rapporte de Mālik : « وَقْتُهَا مُقَدَّر بِفِعْلِ الطَّهَارَةِ وَلُبْسِ الثِّيَابِ وَالْآذَانِ وَالْإِقَامَةِ وَثَلَاثِ رَكَعَاتٍ ». Ibn ʿArafa ajoute le ghousl.\n\nAl-Ḥaṭṭāb conclut : « فَتَحَصَّلَ مِنْ هَذَا أَنَّهُ عَلَى الْقَوْلَ بِالِاتِّحَادِ لَا بُدَّ مِنْ اعْتِبَارِ قَدْرِ مَا يَسَعُ الْغُسْلَ وَالْوُضُوءَ ». Celui qui a déjà rempli ces conditions fait mieux de prier aussitôt ; s'il tarde un peu dans cette limite, il ne pèche pas. Al-Ḥaṭṭāb y ajoute le temps du اِسْتِبْرَاء (istibrâ'), se vider de l'urine, car il est obligatoire aussi.\n\nOn mesure ce qui est habituel chez la plupart des gens : « فَلَا يُعْتَبَرُ تَطْوِيلُ الْمُوَسْوِسِ، وَلَا تَخْفِيفُ النَّادِرِ مِنْ النَّاسِ ».\n\nCe temps vaut pour commencer la prière. La اِسْتِدَامَة (istidâma), le fait de la prolonger, est permise jusqu'au crépuscule : « فَاتَّفَقُوا عَلَى جَوَازِ اسْتِدَامَتِهَا إلَى مَغِيبِ الشَّفَقِ ».",
    aqwal: [
      { auteur: "Mālik (par Ibn al-ʿArabī, al-ʿĀriḍa)", avis: "Le temps se mesure à la purification, aux habits, à l'adhān, à l'iqāma et à trois rakʿas.", statut: "non_precise" },
      { auteur: "At-Talqīn et Ibn Shās (par at-Tawḍīḥ)", avis: "Sa fin se mesure à l'achèvement de la prière.", statut: "qawl" },
      { auteur: "Ibn Rāshid", avis: "Sens apparent de l'école : la durée de la prière après l'adhān et l'iqāma.", statut: "qawl" },
      { auteur: "Ibn ʿAṭāʾ Allāh", avis: "Le temps des ablutions, de l'adhān et de l'iqāma.", statut: "qawl" },
      { auteur: "Khalīl (at-Tawḍīḥ)", avis: "Compter la purification est l'avis apparent, puisqu'on dit qu'avancer le maghrib vaut mieux.", statut: "non_precise" },
      { auteur: "Nāṣir ad-Dīn al-Laqānī", avis: "Celui dont l'urine tarde à s'arrêter retarde la prière jusqu'à l'arrêt, même au-delà du temps.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : al-Dardīr compte « مِنْ طَهَارَتَيْ حَدَثٍ وَخَبَثٍ وَسَتْرِ عَوْرَةٍ وَاسْتِقْبَالٍ وَيُزَادُ أَذَانٌ وَإِقَامَةٌ ». Al-Dasūqī précise qu'on compte la grande purification pour tous, d'après Ibn ʿArafa et al-Ubbī : « وَالظَّاهِرُ أَنَّ هَذَا هُوَ الْمُعَوَّلُ عَلَيْهِ ».",
    tarjih_hattab: "Il ajoute l'istibrāʾ au temps compté, et suit la réponse d'al-Laqānī : « وَهَذَا هُوَ الظَّاهِرُ عِنْدِي ».",
    tanbihat: [
      "Selon aṭ-Ṭirāz, le temps unique est le sens apparent de la Mudawwana pour le résident ; le voyageur peut parcourir un mille environ avant de s'arrêter pour prier.",
      "Al-Laqānī : celui dont l'urine ne s'arrête qu'après longtemps attend l'arrêt, « لِأَنَّهُ نَاقِضٌ لِلْوُضُوءِ مُنَافٍ لَهُ » ; s'il s'agit d'une incontinence (salas), la règle est autre."
    ],
    divergences: [
      "Concordance : al-Dasūqī reprend d'al-Ḥaṭṭāb la mesure habituelle (« كَذَا اسْتَظْهَرَهُ ح ») et la permission de prolonger la prière jusqu'au crépuscule.",
      "Point à comparer : le temps varie-t-il selon chacun ? Al-Dasūqī rapporte cette lecture, puis retient la grande purification pour tous, de sorte que le temps ne varie pas.",
      "Complément d'al-Dasūqī : le voyageur ne parcourt ce mille que pour une raison, comme atteindre un point d'eau (d'après al-Bunānī et d'autres)."
    ],
    exemple: "Déjà en état d'ablutions, quelqu'un attend quelques minutes après le coucher, dans la limite du temps nécessaire aux conditions, puis prie le maghrib : il a prié dans le temps choisi. Il récite ensuite une longue sourate, ce qui est permis tant que le crépuscule n'a pas disparu.",
    erreurs_frequentes: [
      "Croire qu'il faut commencer le maghrib à la seconde même du coucher.",
      "Mesurer le temps sur sa propre lenteur ou sur un scrupule excessif.",
      "Croire qu'on doit finir le maghrib en quelques minutes une fois commencé."
    ],
    termes: [
      { ar: "اِسْتِدَامَة", translit: "istidâma", def: "Fait de faire durer un acte commencé ; ici, prolonger la prière du maghrib déjà commencée." },
      { ar: "اِسْتِبْرَاء", translit: "istibrâ'", def: "Fait de se vider complètement de l'urine avant de se purifier." }
    ],
    quiz: [
      { q: "Que compte-t-on dans le temps du maghrib, selon al-Ḥaṭṭāb ?", choix: ["La purification, l'habillement, l'adhān, l'iqāma et trois rakʿas", "Les trois rakʿas seulement", "Une heure entière", "Le repas du soir"], bonne: 0, explication: "« لَا بُدَّ مِنْ اعْتِبَارِ قَدْرِ مَا يَسَعُ الْغُسْلَ وَالْوُضُوءَ »." },
      { q: "Mise en situation : déjà en état d'ablutions, quelqu'un attend quelques minutes après le coucher, dans cette limite, puis prie le maghrib. A-t-il péché ?", choix: ["Oui, il fallait prier à la seconde même", "Oui, s'il n'est pas en voyage", "Non : il a prié dans le temps choisi", "Sa prière est un rattrapage"], bonne: 2, explication: "« لَمْ يَأْثَمْ وَكَانَ مُؤَدِّيًا لَهَا فِي وَقْتِهَا الْمُخْتَارِ »." },
      { q: "Une fois le maghrib commencé, jusqu'où peut-on prolonger la récitation ?", choix: ["Jusqu'au tiers de la nuit", "Il faut finir en trois minutes", "Jusqu'au ʿishāʾ, sans limite", "Jusqu'à la disparition du crépuscule"], bonne: 3, explication: "« فَاتَّفَقُوا عَلَى جَوَازِ اسْتِدَامَتِهَا إلَى مَغِيبِ الشَّفَقِ »." },
      { q: "Quel temps de purification compte-t-on ?", choix: ["Celui de la personne la plus lente", "Celui qui est habituel chez la plupart des gens", "Celui de la personne la plus rapide", "Aucun"], bonne: 1, explication: "« فَلَا يُعْتَبَرُ تَطْوِيلُ الْمُوَسْوِسِ، وَلَا تَخْفِيفُ النَّادِرِ مِنْ النَّاسِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "394-396" },
    alertes: [
      "Négation de trop (n° 753, précisé) : « قَدْرُ مَا لَا يَسَعُ الِاسْتِبْرَاءَ الْمُعْتَادَ » (569/393) ; lu sans « لَا », d'après la suite (« فَإِنَّهُ وَاجِبٌ أَيْضًا »).",
      "Faute d'impression (n° 754, corrigé) : la citation d'at-Tilimsānī porte « بِالْفِرَاعِ مِنْهَا » (569/394) ; la citation d'al-Jawāhir, même page : « بِالْفَرَاغِ مِنْهَا ». Non cité.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 177–178 (Shamela 21604, pages 176–177)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-05a",
    kitab: "sal", bab: "01", fasl: "01", ordre: 5,
    titre: "Le ʿishāʾ : de la disparition du crépuscule rouge au premier tiers de la nuit",
    titre_ar: "وَلِلْعِشَاءِ مِنْ غُرُوبِ حُمْرَةِ الشَّفَقِ لِلثُّلُثِ الْأَوَّلِ",
    objectif: "Savoir quand commence et finit le temps choisi du ʿishāʾ.",
    matn: "وَلِلْعِشَاءِ مِنْ غُرُوبِ حُمْرَةِ الشَّفَقِ لِلثُّلُثِ الْأَوَّلِ",
    regle_pratique: "Le temps choisi du ʿishāʾ commence quand la rougeur du crépuscule a disparu et dure jusqu'à la fin du premier tiers de la nuit, compté depuis le coucher du soleil.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le texte n'en donne pas ici."
    },
    explication: "Le début : « فَالْمَعْرُوفُ مِنْ الْمَذْهَبِ أَنَّ أَوَّلَ وَقْتِهَا مَغِيبُ الشَّفَقِ الْأَحْمَرِ ». La حُمْرَةُ الشَّفَقِ (houmratou ch-chafaq) est la rougeur du crépuscule. Sanad en donne la preuve : dans le hadith de Jibrīl, il prie le ʿishāʾ quand le crépuscule a disparu, et ce mot désigne la rougeur dans l'usage de la langue.\n\nAl-Lakhmī et Ibn al-ʿArabī ont tiré d'une phrase d'Ibn Shaʿbān un avis de Mālik pour la blancheur ; al-Māzirī a rejeté cette déduction.\n\nLa fin, selon aṭ-Ṭirāz : « فَمَشْهُورُ الْمَذْهَبِ أَنَّهُ إلَى ثُلُثِ اللَّيْلِ ». C'est l'avis de Mālik, d'Ibn al-Qāsim et d'Ashhab. Ibn Ḥabīb et Ibn al-Mawwāz disent : jusqu'au milieu de la nuit.",
    aqwal: [
      { auteur: "L'avis connu de l'école, la plupart des savants", avis: "Le ʿishāʾ commence à la disparition de la rougeur.", statut: "mashhur" },
      { auteur: "Al-Lakhmī et Ibn al-ʿArabī (déduit d'Ibn Shaʿbān) ; Ibn Hārūn d'après Ibn al-Qāsim", avis: "Il commence à la disparition de la blancheur.", statut: "qawl" },
      { auteur: "ʿIyāḍ", avis: "L'avis de la blancheur lui paraît plus clair, pour sortir de la divergence des linguistes et des juristes.", statut: "non_precise" },
      { auteur: "Mālik, Ibn al-Qāsim, Ashhab (aṭ-Ṭirāz)", avis: "Le temps choisi va jusqu'au tiers de la nuit.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb et Ibn al-Mawwāz", avis: "Il va jusqu'au milieu de la nuit.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr, « مِنْ غُرُوبِ حُمْرَةِ الشَّفَقِ لِلثُّلُثِ (الْأَوَّلِ) مِنْ اللَّيْلِ » ; al-Dasūqī : le tiers est « مَحْسُوبًا مِنْ الْغُرُوبِ ».",
    tarjih_hattab: "Il approuve le rejet par al-Māzirī de l'avis de la blancheur tiré d'Ibn Shaʿbān : « وَمَا قَالَهُ الْمَازِرِيُّ ظَاهِرٌ ».",
    tanbihat: [
      "Aṭ-Ṭirāz : « لَا يُخْتَلَفُ أَنَّ مُبْتَدَأَ وَقْتِ الْعِشَاءِ الِاخْتِيَارِيِّ لَا يَكُونُ قَبْلَ مَغِيبِ الشَّفَقِ ». Contre l'objection tirée d'Ashhab, al-Ḥaṭṭāb répond qu'Ashhab dit seulement espérer que la prière avancée suffise.",
      "Deux arguments rapportés pour l'avis de la rougeur : on s'attache au couchant du milieu (le soleil, puis deux lueurs), comme pour les levants ; et la blancheur peut durer jusqu'au tiers ou au milieu de la nuit."
    ],
    divergences: [
      "Concordance : al-Dardīr et al-Dasūqī retiennent la rougeur et le premier tiers de la nuit.",
      "Complément d'al-Dasūqī : le tiers se compte depuis le coucher ; il rapporte l'avis shāfiʿite d'un temps choisi jusqu'à l'aube, « وَفِيهِ فُسْحَةٌ »."
    ],
    exemple: "Cette nuit-là dure douze heures à partir du coucher du soleil, à 18 h. Le ʿishāʾ commence quand la rougeur du ciel a disparu, et son temps choisi finit à 22 h, au bout du premier tiers.",
    erreurs_frequentes: [
      "Prier le ʿishāʾ avant que la rougeur ait disparu.",
      "Croire que le temps choisi du ʿishāʾ dure jusqu'à l'aube selon l'école.",
      "Compter le tiers de la nuit depuis le début du ʿishāʾ, et non depuis le coucher."
    ],
    termes: [
      { ar: "حُمْرَةُ الشَّفَقِ", translit: "houmratou ch-chafaq", def: "La rougeur du crépuscule ; sa disparition marque le début du ʿishāʾ." }
    ],
    quiz: [
      { q: "Quand commence le temps du ʿishāʾ selon l'avis connu de l'école ?", choix: ["Au coucher du soleil", "À la disparition de la blancheur du ciel", "À la disparition de la rougeur du crépuscule", "Au milieu de la nuit"], bonne: 2, explication: "« أَنَّ أَوَّلَ وَقْتِهَا مَغِيبُ الشَّفَقِ الْأَحْمَرِ »." },
      { q: "Jusqu'à quand dure son temps choisi, selon l'avis mashhūr ?", choix: ["Jusqu'à la fin du premier tiers de la nuit", "Jusqu'au milieu de la nuit", "Jusqu'à l'aube", "Une heure après le crépuscule"], bonne: 0, explication: "« فَمَشْهُورُ الْمَذْهَبِ أَنَّهُ إلَى ثُلُثِ اللَّيْلِ »." },
      { q: "Qui fixe la fin au milieu de la nuit ?", choix: ["Mālik et Ibn al-Qāsim", "Ibn Ḥabīb et Ibn al-Mawwāz", "Ashhab", "Sanad"], bonne: 1, explication: "« وَقَالَ: ابْنُ حَبِيبٍ وَابْن الْمَوَّازِ إلَى نِصْفِ اللَّيْلِ »." },
      { q: "Mise en situation : cette nuit-là dure douze heures à partir du coucher du soleil, à 18 h. Quand finit le temps choisi du ʿishāʾ ?", choix: ["À 20 h", "À minuit", "À 6 h", "À 22 h"], bonne: 3, explication: "Le premier tiers se compte depuis le coucher : « مَحْسُوبًا مِنْ الْغُرُوبِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "397-398" },
    alertes: [
      "Shamela colle « هَذَا » au vers qui précède chez al-Dasūqī (« الشَّفَقُهَذَا », 21604/177) ; la formule « هُوَ الْمَعْرُوفُ مِنْ الْمَذْهَبِ » n'y est pas citée.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 178 (Shamela 21604, page 177)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-05b",
    kitab: "sal", bab: "01", fasl: "01", ordre: 5,
    titre: "Le nom de la prière : « al-ʿishāʾ », « al-ʿatama », « al-ʿishāʾ al-ākhira »",
    titre_ar: "وَلِلْعِشَاءِ — تَسْمِيَتُهَا",
    objectif: "Savoir comment nommer la prière du ʿishāʾ selon l'école.",
    matn: "وَلِلْعِشَاءِ",
    regle_pratique: "On appelle cette prière « al-ʿishāʾ », nom qu'elle porte dans le Coran ; l'appeler « al-ʿatama » est déconseillé (interdit selon un avis), sauf pour se faire comprendre ; dire « al-ʿishāʾ al-ākhira » est permis.",
    qualification: {
      hukm: "makruh",
      nature: "adab",
      effet_si_omis: "Le texte n'en donne pas."
    },
    explication: "Le nom de ʿishāʾ vient de l'obscurité, selon at-Tanbīhāt. Le hadith la nomme aussi عَتَمَة (ʿatama), l'obscurité du premier tiers de la nuit, mais il interdit ce nom : « لَا تَغْلِبَنَّكُمْ الْأَعْرَابُ عَلَى اسْمِ صَلَاتِكُمْ إلَّا أَنَّهَا فِي كِتَابِ اللَّهِ الْعِشَاءُ ».\n\nIbn Nājī rapporte trois avis : permis, mais « al-ʿishāʾ » vaut mieux (ar-Risāla) ; déconseillé (Samāʿ d'Ibn al-Qāsim) ; interdit, d'après Ibn Rushd citant le livre d'Ibn Muzayn.\n\nDans la Samāʿ, Mālik dit : « وَأَرْجُو سَعَةَ تَكْلِيمِ مَنْ لَا يَفْهَمُهَا الْعِشَاءُ بِالْعَتَمَةِ ».\n\nL'expression الْعِشَاءُ الْآخِرَةُ (al-ʿichâ'ou l-âkhira) est permise : elle figure chez Mālik et dans les deux Ṣaḥīḥ.",
    aqwal: [
      { auteur: "Ar-Risāla (par Ibn Nājī)", avis: "Le nom « ʿatama » est permis, mais « ʿishāʾ » vaut mieux.", statut: "qawl" },
      { auteur: "Mālik (Samāʿ d'Ibn al-Qāsim, lu par Ibn Rushd et Ibn ʿArafa)", avis: "Le nom « ʿatama » est déconseillé, sauf pour se faire comprendre.", statut: "non_precise" },
      { auteur: "Ibn Rushd, d'après le livre d'Ibn Muzayn", avis: "Celui qui dit « ʿatama » commet une faute ; Ibn ʿArafa en conclut que ce serait interdit.", statut: "qawl" },
      { auteur: "Al-Aṣmaʿī (rapporté et rejeté par an-Nawawī)", avis: "« Al-ʿishāʾ al-ākhira » serait fautif, faute d'un premier ʿishāʾ.", statut: "qawl" }
    ],
    muatamad: "Non confirmé (texte Dardīr/Dasūqī non fourni sur ce point : al-Dardīr ne traite pas du nom de la prière).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb relève que la Samāʿ ne porte pas le mot de réprobation : « لَكِنْ لَمْ يُصَرِّحْ فِيهَا بِلَفْظِ الْكَرَاهَةِ » ; c'est Ibn Rushd qui l'exprime ainsi.",
      "An-Nawawī : « فِيهِ دَلِيلٌ عَلَى جَوَازِ قَوْلِ الْإِنْسَانِ: الْعِشَاءُ الْآخِرَةُ »."
    ],
    divergences: [
      "Al-Dardīr ne traite pas du nom de la prière : pas de comparaison possible."
    ],
    exemple: "Un père apprend à ses enfants à dire « la prière du ʿishāʾ ». Avec un voisin qui ne connaît que le mot « ʿatama », il peut employer ce mot pour se faire comprendre.",
    erreurs_frequentes: [
      "Croire que « al-ʿatama » est le nom à préférer.",
      "Croire que dire « al-ʿishāʾ al-ākhira » est une faute.",
      "Croire que l'école est unanime sur le statut du nom « ʿatama »."
    ],
    termes: [
      { ar: "عَتَمَة", translit: "ʿatama", def: "Obscurité du premier tiers de la nuit ; nom donné au ʿishāʾ par les Bédouins, déconseillé selon Mālik." },
      { ar: "الْعِشَاءُ الْآخِرَةُ", translit: "al-ʿichâ'ou l-âkhira", def: "« Le dernier ʿishāʾ » : la prière du ʿishāʾ, distinguée du maghrib ; expression permise." }
    ],
    quiz: [
      { q: "Quel nom le Livre de Dieu donne-t-il à cette prière, selon le hadith rapporté par Muslim ?", choix: ["Al-ʿatama", "Al-ʿishāʾ", "Al-ghadāt", "Al-maghrib"], bonne: 1, explication: "« إلَّا أَنَّهَا فِي كِتَابِ اللَّهِ الْعِشَاءُ »." },
      { q: "Selon la Samāʿ d'Ibn al-Qāsim lue par Ibn Rushd, l'appeler « al-ʿatama » est :", choix: ["obligatoire", "recommandé", "indifférent", "déconseillé, sauf pour se faire comprendre"], bonne: 3, explication: "« وَجْهُ كَرَاهِيَةِ مَالِكٍ أَنْ تُسَمَّى الْعِشَاءُ عَتَمَةً إلَّا عِنْدَ الضَّرُورَةِ »." },
      { q: "Que dit an-Nawawī de l'expression « al-ʿishāʾ al-ākhira » ?", choix: ["Elle est interdite", "Elle est déconseillée", "Elle est permise : elle figure dans les deux Ṣaḥīḥ", "Elle désigne le maghrib"], bonne: 2, explication: "« فِيهِ دَلِيلٌ عَلَى جَوَازِ قَوْلِ الْإِنْسَانِ: الْعِشَاءُ الْآخِرَةُ »." },
      { q: "Mise en situation : un père parle à un voisin qui ne connaît que le mot « ʿatama ». Peut-il l'employer ?", choix: ["Oui : Mālik espère que c'est permis pour se faire comprendre", "Non, jamais", "Oui, mais il doit refaire sa prière", "Seulement à la mosquée"], bonne: 0, explication: "« وَأَرْجُو سَعَةَ تَكْلِيمِ مَنْ لَا يَفْهَمُهَا الْعِشَاءُ بِالْعَتَمَةِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "396-397" },
    alertes: [
      "La phrase d'Ibn Rushd (livre d'Ibn Muzayn) est donnée en deux versions sur la même page (569/396) : « مَنْ قَالَ فِيهَا عَتَمَةٌ » et « مَنْ قَالَ فِيهِمَا عَتَمَةٌ ». Sans effet sur la règle.",
      "Al-Dardīr / al-Dasūqī (21604/177) ne traitent pas du nom de la prière."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-06a",
    kitab: "sal", bab: "01", fasl: "01", ordre: 6,
    titre: "Le ṣubḥ : de l'aube vraie à la grande clarté",
    titre_ar: "وَلِلصُّبْحِ مِنْ الْفَجْرِ الصَّادِقِ لِلْإِسْفَارِ الْأَعْلَى",
    objectif: "Savoir distinguer l'aube vraie de la fausse aube et connaître la fin du temps choisi du ṣubḥ.",
    matn: "وَلِلصُّبْحِ مِنْ الْفَجْرِ الصَّادِقِ لِلْإِسْفَارِ الْأَعْلَى",
    regle_pratique: "Le temps choisi du ṣubḥ commence à l'aube vraie, clarté qui s'étale en largeur sur l'horizon (non à la fausse aube, qui monte tout droit), et dure jusqu'à la grande clarté où l'on distingue les visages ; le ṣubḥ fait pendant la fausse aube n'est pas valide.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le ṣubḥ fait pendant la fausse aube ne vaut pas : « وَمَنْ صَلَّى الصُّبْحَ فِيهِ لَمْ تُجِزْهُ بِلَا خِلَافٍ »."
    },
    explication: "Le début : « وَلَا خِلَافَ أَنَّ أَوَّلَ وَقْتِهَا طُلُوعُ الْفَجْرِ الصَّادِقِ وَهُوَ الضِّيَاءُ الْمُعْتَرِضُ فِي الْأُفُقِ ». Le الْفَجْرُ الصَّادِقُ (al-fajrou s-sâdiq), l'aube vraie, est dit مُسْتَطِير (moustatîr) : il se répand en largeur. Le الْفَجْرُ الْكَاذِبُ (al-fajrou l-kâdhib), la fausse aube, est dit مُسْتَطِيل (moustatîl) : il monte en hauteur, puis l'obscurité revient.\n\nAdh-Dhakhīra dit la fausse aube propre à une partie de l'hiver. Al-Ḥaṭṭāb rapporte qu'on l'a contesté : « وَقَالَ إنَّهُ مُسْتَمِرٌّ فِي جَمِيعِ الْأَزْمِنَةِ وَهُوَ الظَّاهِرُ ».\n\nLa fin du temps choisi est discutée. Pour certains, c'est le lever du soleil ; pour d'autres, la grande clarté, le إِسْفَار. At-Tawḍīḥ : « وَمَذْهَبُ الْمُدَوَّنَةِ الْإِسْفَارُ ». Ibn ʿAbd as-Salām le dit mashhūr.\n\nLe ṣubḥ s'appelle aussi صَلَاةُ الْغَدَاةِ (salâtou l-ghadâ) ; an-Nawawī juge ce nom non déconseillé.",
    aqwal: [
      { auteur: "Riwāya d'Ibn al-Qāsim ; la Mudawwana (at-Tawḍīḥ) ; dit mashhūr par Ibn ʿAbd as-Salām", avis: "Le temps choisi finit à la grande clarté.", statut: "mashhur" },
      { auteur: "Riwāya d'Ibn Wahb, avec la majorité ; Ibn Ḥabīb (selon at-Tawḍīḥ) ; mashhūr selon ʿIyāḍ (par al-Dasūqī) ; jugé juste par Ibn al-ʿArabī", avis: "Le temps choisi finit au lever du soleil.", statut: "mashhur" },
      { auteur: "ʿAbd al-Wahhāb et al-Māzirī (par Ibn ʿArafa)", avis: "Une seule voie : le temps choisi va jusqu'au lever du soleil.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : al-Dardīr, « (لِلْإِسْفَارِ) أَيْ الضَّوْءِ (الْأَعْلَى) أَيْ الْبَيِّنِ الْوَاضِحِ وَهُوَ الَّذِي تَتَمَيَّزُ فِيهِ الْوُجُوهُ » ; al-Dasūqī : « وَالْحَاصِلُ أَنَّ كُلًّا مِنْ الْقَوْلَيْنِ قَدْ شُهِرَ لَكِنْ مَا مَشَى عَلَيْهِ الْمُصَنِّفُ أَشْهَرُ وَأَقْوَى ».",
    tarjih_hattab: "Contre adh-Dhakhīra, la fausse aube existe en toute saison : « وَهُوَ الظَّاهِرُ ».",
    tanbihat: [
      "Le sens de la grande clarté est discuté : le moment où l'on distingue les visages (Ibn al-ʿArabī) ; celui où, la prière finie, le bord du soleil paraît (Abū Muḥammad) ; ʿIyāḍ distingue deux isfār, le premier étant l'apparition de l'aube.",
      "Le ṣubḥ est-il une prière du jour ? ʿAbd al-Wahhāb : le jour commence à l'aube, et la nourriture est interdite au jeûneur dès ce moment.",
      "La position d'Ibn Ḥabīb est rapportée de deux façons : at-Tawḍīḥ lui attribue le lever du soleil ; ʿAbd al-Ḥaqq et Ibn ʿArafa citent de lui une grande clarté telle que, la prière finie, le bord du soleil paraît.",
      "Al-Ḥaṭṭāb avoue ne pas comprendre une phrase d'Ibn ʿArafa sur l'interprétation d'Abū Muḥammad : « فَإِنِّي لَمْ أَفْهَمْهُ » (alerte n° 755)."
    ],
    divergences: [
      "Concordance : al-Dardīr et al-Dasūqī retiennent la grande clarté, comme le matn.",
      "Point à comparer : la fausse aube. Al-Dardīr la dit propre à l'hiver (« وَلَا يَكُونُ فِي جَمِيعِ الْأَزْمَانِ بَلْ فِي الشِّتَاءِ »), comme adh-Dhakhīra ; al-Ḥaṭṭāb juge apparent qu'elle existe en toute saison."
    ],
    exemple: "En voyage, avant l'aube, on voit une lueur fine monter tout droit dans le ciel, puis l'obscurité revenir : c'est la fausse aube, on n'y prie pas le ṣubḥ. Quand la clarté s'étale en largeur sur l'horizon, le temps est entré ; on prie avant qu'il fasse grand jour.",
    erreurs_frequentes: [
      "Prier le ṣubḥ dès la première lueur qui monte en hauteur.",
      "Croire que la fausse aube n'existe jamais en été.",
      "Croire que le temps choisi du ṣubḥ dure, selon le matn, jusqu'au lever du soleil."
    ],
    termes: [
      { ar: "الْفَجْرُ الصَّادِقُ", translit: "al-fajrou s-sâdiq", def: "L'aube vraie : la clarté qui s'étale en largeur sur l'horizon ; elle ouvre le temps du ṣubḥ." },
      { ar: "الْفَجْرُ الْكَاذِبُ", translit: "al-fajrou l-kâdhib", def: "La fausse aube : une lueur qui monte tout droit dans le ciel, puis l'obscurité revient ; elle n'ouvre pas le temps du ṣubḥ." },
      { ar: "مُسْتَطِير", translit: "moustatîr", def: "Qui se répand en largeur (avec rā') : se dit de l'aube vraie." },
      { ar: "مُسْتَطِيل", translit: "moustatîl", def: "Qui s'allonge en hauteur (avec lām) : se dit de la fausse aube." },
      { ar: "صَلَاةُ الْغَدَاةِ", translit: "salâtou l-ghadâ", def: "Autre nom du ṣubḥ (al-ghadāt : le début du jour) ; an-Nawawī juge qu'il n'est pas déconseillé." }
    ],
    quiz: [
      { q: "Qu'est-ce que l'aube vraie ?", choix: ["Une lueur qui monte tout droit", "Le lever du soleil", "La clarté qui s'étale en largeur sur l'horizon", "La disparition des étoiles"], bonne: 2, explication: "« وَهُوَ الضِّيَاءُ الْمُعْتَرِضُ فِي الْأُفُقِ »." },
      { q: "Que vaut un ṣubḥ fait pendant la fausse aube ?", choix: ["Il est valide en hiver", "Il n'est pas valide, sans divergence", "Il est valide s'il fait encore nuit", "Il est seulement déconseillé"], bonne: 1, explication: "« وَمَنْ صَلَّى الصُّبْحَ فِيهِ لَمْ تُجِزْهُ بِلَا خِلَافٍ »." },
      { q: "Jusqu'où va le temps choisi du ṣubḥ, selon le matn ?", choix: ["Jusqu'à la grande clarté où l'on distingue les visages", "Jusqu'au milieu de la matinée", "Jusqu'à l'aube vraie", "Jusqu'au déclin"], bonne: 0, explication: "Al-Dardīr : « وَهُوَ الَّذِي تَتَمَيَّزُ فِيهِ الْوُجُوهُ »." },
      { q: "Mise en situation : en été, un voyageur voit une lueur fine monter tout droit dans le ciel, puis l'obscurité revenir. Selon al-Ḥaṭṭāb, peut-il s'agir de la fausse aube ?", choix: ["Non : la fausse aube n'existe qu'en hiver", "Non : c'est l'aube vraie", "C'est le coucher de la lune", "Oui : elle existe en toute saison, selon l'avis qu'il juge apparent"], bonne: 3, explication: "« وَقَالَ إنَّهُ مُسْتَمِرٌّ فِي جَمِيعِ الْأَزْمِنَةِ وَهُوَ الظَّاهِرُ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "398-400" },
    alertes: [
      "Phrase altérée ou elliptique (n° 755, limite du texte) : la citation d'Ibn ʿArafa « تَفْسِيرُ أَبِي مُحَمَّدٍ إيَّاهُ ابْنُ الْحَاجِبِ … » (569/399) ; al-Ḥaṭṭāb : « فَإِنِّي لَمْ أَفْهَمْهُ » ; al-Mashdhālī en explique le début. Non utilisée.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 178–179 (Shamela 21604, pages 177–178)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-01-06b",
    kitab: "sal", bab: "01", fasl: "01", ordre: 6,
    titre: "« C'est la prière médiane » : le ṣubḥ, selon Mālik",
    titre_ar: "وَهِيَ الْوُسْطَى",
    objectif: "Savoir quelle prière l'école malikite identifie à la « prière médiane » du Coran.",
    matn: "وَهِيَ الْوُسْطَى",
    regle_pratique: "Selon Mālik, avis mashhūr de l'école, la « prière médiane » que le Coran demande de préserver est le ṣubḥ ; d'autres savants disent le ʿaṣr.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le texte n'en donne pas."
    },
    explication: "Al-Ḥaṭṭāb : Khalīl indique « أَنَّ صَلَاةَ الصُّبْحِ هِيَ الصَّلَاةُ الْوُسْطَى » ; « وَهَذَا قَوْلُ مَالِكٍ وَهُوَ الْمَشْهُورُ ». C'est aussi l'avis des savants de Médine, de ʿAlī et d'Ibn ʿAbbās.\n\nLa الصَّلَاةُ الْوُسْطَى (as-salâtou l-woustâ) est celle du verset 2, 238. Le mot a deux sens : « la meilleure », ou « celle qui est entre deux ». Al-Ḥaṭṭāb : « وَكِلَا الْأَمْرَيْنِ مَوْجُودٌ فِي الصُّبْحِ ». Son mérite est connu, et elle a un temps à part : le ẓuhr et le ʿaṣr se joignent et se raccourcissent, le maghrib et le ʿishāʾ aussi, tandis que le ṣubḥ est seul.\n\nLes avis sont nombreux : ad-Dimyāṭī en compte dix-sept, et al-Ḥaṭṭāb en arrive à vingt.",
    aqwal: [
      { auteur: "Mālik ; les savants de Médine ; ʿAlī et Ibn ʿAbbās ; ʿUmar (selon Ibn al-Mundhir)", avis: "La prière médiane est le ṣubḥ.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb ; un groupe de Compagnons ; l'école d'ash-Shāfiʿī, suivant le hadith", avis: "C'est le ʿaṣr.", statut: "qawl" },
      { auteur: "Zayd b. Thābit (par al-Muwaṭṭaʾ)", avis: "C'est le ẓuhr.", statut: "qawl" },
      { auteur: "Ibn Qutayba et Qatāda", avis: "C'est le maghrib.", statut: "qawl" },
      { auteur: "Al-Abharī (selon ad-Dimyāṭī) ; choisi par Ibn Abī Jamra", avis: "Ce sont le ṣubḥ et le ʿaṣr.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr, « أَيْ الْفُضْلَى عِنْدَ الْإِمَامِ وَعُلَمَاءِ الْمَدِينَةِ ».",
    tarjih_hattab: "Les deux sens du mot conviennent au ṣubḥ : « وَكِلَا الْأَمْرَيْنِ مَوْجُودٌ فِي الصُّبْحِ ».",
    tanbihat: [
      "Ad-Dimyāṭī (Kashf al-ghiṭāʾ) compte dix-sept avis ; al-Jazūlī et Zarrūq en ajoutent, ce qui fait vingt.",
      "Ibn Nājī : la phrase d'ar-Risāla « عِنْدَ أَهْلِ الْمَدِينَةِ » peut être une approbation ou une prise de distance."
    ],
    divergences: [
      "Point à comparer : al-Dardīr rapporte que le ʿaṣr est « الصَّحِيحُ مِنْ جِهَةِ الْأَحَادِيثِ » ; al-Dasūqī cite le hadith du Fossé. L'école garde le ṣubḥ, comme al-Ḥaṭṭāb.",
      "Complément d'al-Dasūqī : « wusṭā » au sens de « la meilleure », ou de « située entre deux », le ṣubḥ ayant un temps qu'aucune autre prière ne partage."
    ],
    exemple: "Un ami affirme que la prière médiane est le ʿaṣr, d'après le hadith du Fossé. Vous savez que l'école malikite, suivant Mālik, retient le ṣubḥ, tout en reconnaissant la force des hadiths pour le ʿaṣr.",
    erreurs_frequentes: [
      "Croire que l'école malikite identifie la prière médiane au ʿaṣr.",
      "Croire que « médiane » veut seulement dire « du milieu de la journée ».",
      "Croire que la question n'a qu'une ou deux réponses chez les savants."
    ],
    termes: [
      { ar: "الصَّلَاةُ الْوُسْطَى", translit: "as-salâtou l-woustâ", def: "La « prière médiane » du Coran (2, 238) ; pour Mālik, le ṣubḥ ; « wusṭā » veut dire la meilleure, ou celle qui est entre deux." }
    ],
    quiz: [
      { q: "Selon Mālik, quelle est la « prière médiane » ?", choix: ["Le ʿaṣr", "Le ṣubḥ", "Le ẓuhr", "Le maghrib"], bonne: 1, explication: "« أَنَّ صَلَاةَ الصُّبْحِ هِيَ الصَّلَاةُ الْوُسْطَى » ; « وَهَذَا قَوْلُ مَالِكٍ وَهُوَ الْمَشْهُورُ »." },
      { q: "Qui, chez les malikites, dit que c'est le ʿaṣr ?", choix: ["Mālik", "Ibn ʿAbbās", "Ibn Ḥabīb", "ʿAlī"], bonne: 2, explication: "« وَقَالَ ابْنُ حَبِيبٍ هِيَ الْعَصْرُ »." },
      { q: "Que veut dire « wusṭā », selon al-Ḥaṭṭāb ?", choix: ["Seulement « du milieu de la journée »", "« La plus courte »", "« La plus longue »", "« La meilleure » ou « située entre deux » : les deux sens valent pour le ṣubḥ"], bonne: 3, explication: "« وَكِلَا الْأَمْرَيْنِ مَوْجُودٌ فِي الصُّبْحِ »." },
      { q: "Mise en situation : un ami vous dit que la prière médiane est le ʿaṣr, d'après le hadith du Fossé. Que rapporte al-Dardīr ?", choix: ["Que cet avis est le plus fort par les hadiths, l'école retenant le ṣubḥ", "Que cet avis est faux", "Que c'est l'avis de Mālik", "Qu'aucun hadith n'en parle"], bonne: 0, explication: "« وَقِيلَ الْعَصْرُ وَهُوَ الصَّحِيحُ مِنْ جِهَةِ الْأَحَادِيثِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "400-401" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 179 (Shamela 21604, page 178)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-81 */
]);
