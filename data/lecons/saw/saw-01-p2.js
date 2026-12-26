/* Données — Kitāb al-Ṣiyām, bāb 01 (saw-01) : « بَابٌ يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ » — partie 2 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : saw-01-02 (ce qui est recommandé et ce qui est déconseillé au jeûneur).
   v1.0 : unité 319 — saw-01-02-01 à -05, la langue, rompre et manger la nuit, le voyage, ʿArafa et les neuf jours (Mawāhib,
          t. 2, p. 396–403 ; al-Dardīr / al-Dasūqī, t. 1, p. 515–516) (2026-12-26) ; n° 1856 à 1858 ; témoins : al-Kharashī
          et al-ʿAdawī (91/593–594), al-Mawwāq (21611/989–992), ʿUlaysh (21614/640–641).
   v1.1 : unité 320 — saw-01-02-06 à -08, ʿAchoura, la veille, les mois de mouharram, rajab et chaʿbân (Mawāhib, t. 2,
          p. 403–413 ; al-Dardīr / al-Dasūqī, t. 1, p. 516) (2026-12-26) ; n° 1859 à 1861. */
App.data.ajouterFiches([
  /* Unité 319 — saw-01-02-01 à -05 : la langue, le soir et la nuit, le voyage, ʿArafa */
  {
    id: "saw-01-02-01",
    kitab: "saw", bab: "01", fasl: "02", ordre: 1,
    titre: "Retenir sa langue",
    titre_ar: "وَكَفُّ لِسَانٍ",
    objectif: "Savoir ce que l'on attend de la langue du jeûneur.",
    matn: "وَكَفُّ لِسَانٍ",
    regle_pratique: "Pendant que tu jeûnes, évite de trop parler : c'est recommandé. Quant à dire du mal d'un absent, mentir ou insulter, c'est interdit toute l'année, et plus grave encore quand tu jeûnes.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Dire du mal d'un absent ou mentir ne casse pas le jeûne, mais peut en faire perdre la récompense."
    },
    explication: "On peut avoir l'estomac vide et la bouche pleine de méchancetés. Al-Ḥaṭṭāb sépare deux choses. Les bavardages permis, d'abord : le jeûneur en dit moins, et remplit ce silence du souvenir de Dieu. C'est recommandé. Puis les paroles interdites : la غِيبَة (ghîba), dire du mal d'un absent, colporter des propos pour brouiller les gens, les mots grossiers. Là, se taire est une obligation, en ramadan comme ailleurs. Le jeûne est-il cassé pour autant ? Non. Mais que vaut-il encore ? Le Prophète a dit : « Celui qui ne renonce pas au mensonge, Dieu n'a pas besoin qu'il renonce à manger et à boire. » Et si l'on t'insulte ? Il conseille de répondre : « Je jeûne. »",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "Éviter les paroles inutiles est recommandé ; éviter les paroles interdites est obligatoire, et davantage encore quand on jeûne. Le jeûne n'est pas cassé.", statut: "non_precise" },
      { auteur: "Sufyān ; un avis rapporté de Mujāhid (par al-Ḥaṭṭāb)", avis: "Dire du mal d'un absent casse le jeûne.", statut: "qawl" },
      { auteur: "As-Subkī (par al-Ḥaṭṭāb)", avis: "Les fautes commises en jeûnant font perdre la récompense ; il dit que tous en sont d'accord.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : recommandé pour les paroles inutiles ; pour les paroles interdites, « فَيَجِبُ فِي رَمَضَانَ وَغَيْرِهِ وَيَتَأَكَّدُ فِيهِ », c'est obligatoire en tout temps, et plus encore en ramadan (al-Dardīr).",
    tarjih_hattab: "Un maître disait que le jeûneur n'est que « invité » à retenir sa langue des péchés, puisqu'ils ne cassent pas le jeûne. Al-Ḥaṭṭāb n'est pas d'accord : une chose peut être obligatoire sans être une condition du jeûne.",
    tanbihat: [
      "« Je jeûne » : le dire à voix haute, pour calmer celui qui insulte, ou dans son cœur, pour se calmer soi-même ? An-Nawawī penche pour la voix haute. Ibn al-ʿArabī la réserve au jeûne obligatoire.",
      "On peut dire que l'on jeûne pour s'excuser, mais non pour se vanter."
    ],
    divergences: [],
    exemple: "Au bureau, à la pause, deux collègues se moquent d'une absente. Assia jeûne. Elle change de sujet, puis retourne à sa table. Dans le métro, un homme la bouscule et l'insulte. Elle respire : « Je jeûne. » Et elle ne répond rien d'autre.",
    erreurs_frequentes: [
      "Croire que le jeûne ne concerne que le ventre.",
      "Croire que son jeûne est cassé parce que l'on a dit un mot de trop, et se mettre à manger."
    ],
    termes: [
      { ar: "غِيبَة", translit: "ghîba", def: "Dire du mal d'un absent." }
    ],
    quiz: [
      { q: "Tu as dit du mal d'un absent pendant que tu jeûnais. Ton jeûne est-il cassé ?", choix: ["Oui, et tu expies", "Non, mais tu peux perdre ta récompense", "Oui, tu le rattrapes", "Non, et cela n'a aucune importance"], bonne: 1, explication: "« وَلَكِنَّهُ لَا يَبْطُلُ بِهِ الصَّوْمُ » (al-Ḥaṭṭāb) ; sur la récompense, voir as-Subkī." },
      { q: "Se retenir de dire du mal des absents, c'est…", choix: ["sans rapport avec la religion", "recommandé pendant le ramadan seulement", "obligatoire toute l'année", "obligatoire pendant le ramadan seulement"], bonne: 2, explication: "« فَيَجِبُ فِي رَمَضَانَ وَغَيْرِهِ » (al-Dardīr)." },
      { q: "Et réduire les bavardages permis, quand on jeûne ?", choix: ["C'est interdit", "C'est obligatoire", "C'est déconseillé", "C'est recommandé"], bonne: 3, explication: "« أَنْ يَكُفَّ لِسَانَهُ عَنِ الْإِكْثَارِ مِنَ الْكَلَامِ الْمُبَاحِ » (al-Ḥaṭṭāb) : le jeûneur y est invité." },
      { q: "Mise en situation : un automobiliste insulte Ferdinand, qui jeûne. Que lui conseille le hadith ?", choix: ["De dire : « Je jeûne »", "De répondre sur le même ton", "De ne plus sortir", "De rompre son jeûne"], bonne: 0, explication: "« فَلْيَقُلْ: إِنِّي صَائِمٌ » (hadith, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "396-397" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 515 (Shamela 21604, page 514) ; témoins : al-Kharashī et al-ʿAdawī (91/593) ; al-Mawwāq (21611/989–990) ; ʿUlaysh (21614/640)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-02-02",
    kitab: "saw", bab: "01", fasl: "02", ordre: 2,
    titre: "Rompre le jeûne sans tarder, et prendre le repas de la nuit le plus tard possible",
    titre_ar: "وَتَعْجِيلُ فِطْرٍ وَتَأْخِيرُ سُحُورٍ",
    objectif: "Savoir quand rompre le jeûne le soir, et quand manger la nuit.",
    matn: "وَتَعْجِيلُ فِطْرٍ وَتَأْخِيرُ سُحُورٍ",
    regle_pratique: "Dès que tu es sûr que le soleil est couché, romps ton jeûne avec quelques dattes ou un peu d'eau, puis prie. Et prends ton repas de la nuit le plus tard possible, avant l'aube.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Rompre alors que l'on doute que le soleil soit couché est interdit."
    },
    explication: "Le soleil disparaît. Inutile de tester sa résistance : on rompt tout de suite. C'est le فِطْر (fitr). Avec quoi ? Le Prophète prenait quelques dattes fraîches, sinon des dattes sèches, sinon des gorgées d'eau. Ensuite, il priait. Un petit rien avant la prière, le vrai repas après : c'est ainsi qu'al-Ḥaṭṭāb accorde les récits. À l'autre bout de la nuit, il y a le سُحُور (souhoûr), le repas de la fin de la nuit. Là, c'est l'inverse : plus il est tardif, mieux c'est. Entre la fin de ce repas et la prière de l'aube, le Prophète laissait le temps de réciter cinquante versets. Une seule gorgée d'eau suffit pour en avoir le mérite.",
    aqwal: [
      { auteur: "Al-Lakhmī et d'autres (par al-Ḥaṭṭāb)", avis: "Les deux sont recommandés.", statut: "non_precise" },
      { auteur: "Ar-Risāla (par al-Ḥaṭṭāb)", avis: "Les deux sont une sunna.", statut: "qawl" },
      { auteur: "Al-Jawāhir (par al-Ḥaṭṭāb)", avis: "Rompre vite est une sunna ; manger tard est recommandé.", statut: "qawl" }
    ],
    muatamad: "Confirmé : les deux sont recommandés (al-Dardīr) ; on rompt « بَعْدَ تَحَقُّقِ الْغُرُوبِ قَبْلَ الصَّلَاةِ », une fois sûr du coucher du soleil, et avant de prier.",
    tarjih_hattab: "Al-Ḥaṭṭāb retient que l'on rompt avec peu de chose, que l'on prie, puis que l'on dîne : « c'est ce que font les gens ».",
    tanbihat: [
      "Retarder la rupture du jeûne par excès de zèle, de peur qu'il ne compte pas, est déconseillé. La retarder parce que l'on est occupé ne l'est pas (Ashhab).",
      "En rompant, le Prophète disait : « اللَّهُمَّ لَكَ صَمْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ » : « Ô Dieu, c'est pour toi que j'ai jeûné, et c'est avec ce que tu me donnes que je romps mon jeûne. »",
      "Tu as très faim et le repas est servi : si la faim doit t'empêcher de te concentrer, mange d'abord, puis prie (al-Jazūlī).",
      "Jeûner deux jours de suite sans rien prendre la nuit s'appelle le وِصَال (wisâl). Mālik le déconseille ; al-Lakhmī le permet jusqu'à la fin de la nuit."
    ],
    divergences: [
      "Le repas de la nuit commence à la moitié de la nuit : avant, ce n'est pas un souhoûr (al-Dasūqī)."
    ],
    exemple: "Appel à la prière du soir. Bintou prend trois dattes et un verre d'eau, prie, puis dîne avec ses enfants. Elle met son réveil à quatre heures trente : l'aube est à cinq heures et quart. Elle mange un yaourt et du pain, et s'arrête un peu avant l'aube.",
    erreurs_frequentes: [
      "Attendre que la nuit soit noire, en croyant mieux faire.",
      "Manger jusqu'à la dernière seconde, au risque de dépasser l'aube.",
      "Rompre le jeûne sur un doute, parce que le ciel est sombre."
    ],
    termes: [
      { ar: "فِطْر", translit: "fitr", def: "Fait de rompre le jeûne ; le soir, au coucher du soleil." },
      { ar: "سُحُور", translit: "souhoûr", def: "Repas que l'on prend à la fin de la nuit, avant une journée de jeûne." },
      { ar: "وِصَال", translit: "wisâl", def: "Enchaîner deux jours de jeûne sans manger ni boire la nuit." }
    ],
    quiz: [
      { q: "Le soleil vient de se coucher, tu en es sûr. Que fais-tu d'abord ?", choix: ["Tu attends que la nuit soit noire", "Tu romps ton jeûne avec peu de chose", "Tu dînes longuement, puis tu pries", "Tu attends d'avoir vraiment faim"], bonne: 1, explication: "« بَعْدَ تَحَقُّقِ الْغُرُوبِ قَبْلَ الصَّلَاةِ » (al-Dardīr)." },
      { q: "Tu n'es pas sûr que le soleil soit couché. Peux-tu rompre ?", choix: ["Oui", "Oui, avec de l'eau seulement", "Non, c'est interdit", "Oui, si tu as soif"], bonne: 2, explication: "« حَرُمَ عَلَيْهِ الْفِطْرُ اتِّفَاقًا » (al-Ḥaṭṭāb) : tous sont d'accord." },
      { q: "Quel est le meilleur moment pour le repas de la nuit ?", choix: ["À minuit pile", "Le plus tard possible, avant l'aube", "Juste après la prière du soir", "Pendant l'appel de l'aube"], bonne: 1, explication: "« قَدْرُ قِرَاءَةِ خَمْسِينَ آيَةً » (hadith, par al-Ḥaṭṭāb) : le Prophète finissait peu avant l'aube." },
      { q: "Mise en situation : Youri se réveille cinq minutes avant l'aube, sans rien de prêt. Que peut-il faire pour avoir le mérite de ce repas ?", choix: ["Rien, c'est trop tard", "Jeûner un jour de moins", "Manger après l'aube", "Boire une gorgée d'eau"], bonne: 3, explication: "« تَسَحَّرُوا وَلَوْ بِجُرْعَةٍ مِنْ مَاءٍ » (hadith, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "397-401" },
    alertes: [
      "Texte : Mawāhib (569/950) porte, d'al-Lakhmī, « وَلَا خِلَافَ أَنَّ السُّحُورَ وَاجِبٌ », « nul désaccord que ce repas est obligatoire ». Juste avant, al-Qāḍī ʿIyāḍ dit que tous le tiennent pour recommandé, et non obligatoire. Il manque sans doute le mot « غَيْرُ », « non » (n° 1856).",
      "Texte : au même endroit, « حُكْمَ تَعْجِيلِ السُّحُورِ » ; lire « تَأْخِيرِ » : Khalīl parle de prendre ce repas tard, et non tôt (n° 1857).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 515 (Shamela 21604, page 514) ; témoins : al-Kharashī et al-ʿAdawī (91/593–594) ; al-Mawwāq (21611/990–991) ; ʿUlaysh (21614/640–641)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-02-03",
    kitab: "saw", bab: "01", fasl: "02", ordre: 3,
    titre: "Jeûner le ramadan même en voyage",
    titre_ar: "وَصَوْمٌ بِسَفَرٍ وَإِنْ عَلِمَ دُخُولَهُ بَعْدَ الْفَجْرِ",
    objectif: "Savoir s'il vaut mieux jeûner ou non quand on voyage pendant le ramadan.",
    matn: "وَصَوْمٌ بِسَفَرٍ وَإِنْ عَلِمَ دُخُولَهُ بَعْدَ الْفَجْرِ",
    regle_pratique: "Tu voyages pendant le ramadan et tu peux jeûner sans grande peine : c'est mieux de jeûner, même si tu n'y es pas obligé. Si le voyage rend le jeûne très dur, ne jeûne pas.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Le jour où l'on ne jeûne pas en voyage se rattrape."
    },
    explication: "Un long voyage donne le droit de ne pas jeûner. Faut-il en profiter ? Pour la prière, oui : la raccourcir est mieux. Pour le jeûne, non. Pourquoi cette différence ? Parce qu'en raccourcissant ta prière, tu en es quitte. En ne jeûnant pas, tu gardes une dette, et rattraper seul, plus tard, est plus pénible que jeûner avec tout le monde. Le Coran dit : « Jeûner est meilleur pour vous. » Mais un hadith dit aussi : « Jeûner en voyage n'est pas de la piété. » Le Prophète l'a dit en voyant un homme épuisé, que l'on abritait du soleil. La règle vaut donc pour celui qui en a la force. Et si tu sais que tu seras chez toi peu après l'aube ? Même là, jeûner reste recommandé, et non obligatoire.",
    aqwal: [
      { auteur: "Avis répandu ; Mālik (par al-Ḥaṭṭāb)", avis: "Jeûner est mieux pour qui en a la force ; ne pas jeûner est déconseillé.", statut: "mashhur" },
      { auteur: "Ibn al-Mājishūn (par al-Ḥaṭṭāb)", avis: "Mieux vaut ne pas jeûner.", statut: "qawl" },
      { auteur: "Mālik, dans al-Mukhtaṣar (par al-Ḥaṭṭāb)", avis: "L'un ou l'autre, au choix.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "Mieux vaut ne pas jeûner, sauf en voyage de combat ; al-Mawwāq rapporte de lui l'inverse pour ce voyage.", statut: "qawl" }
    ],
    muatamad: "Confirmé : jeûner est recommandé (al-Dardīr) ; ne pas jeûner est déconseillé (al-Dasūqī), « لِمَنْ لَا يَشُقُّ عَلَيْهِ الصَّوْمُ », pour celui à qui le jeûne n'est pas pénible (ʿUlaysh).",
    tarjih_hattab: null,
    tanbihat: [
      "Que l'on rentre chez soi au début ou à la fin de la journée, l'avis répandu ne fait pas de différence. Aṭ-Ṭirāz en faisait une."
    ],
    divergences: [
      "Les conditions du voyage qui permet de ne pas jeûner sont dans les fiches saw-01-06-04 et saw-01-06-05."
    ],
    exemple: "Constance prend le train pour traverser le pays : cinq heures assise, au frais. Elle jeûne. Le même jour, Boubacar conduit un camion douze heures sous une chaleur étouffante. Il sent qu'il ne tiendra pas : il ne jeûne pas, et rattrapera.",
    erreurs_frequentes: [
      "Se mettre en danger pour jeûner en route.",
      "Croire que l'on doit jeûner parce que l'on arrive tôt chez soi."
    ],
    termes: [
      { ar: "سَفَرُ قَصْرٍ", translit: "safar qaṣr", def: "Voyage assez long pour permettre de raccourcir les prières de quatre rakʿa." }
    ],
    quiz: [
      { q: "Tu fais un long voyage confortable pendant le ramadan. Qu'est-ce qui est mieux, selon l'avis répandu ?", choix: ["Jeûner", "Donner de l'argent à la place", "Jeûner la moitié du jour", "Ne pas jeûner"], bonne: 0, explication: "« أَفْضَلُ مِنَ الْإِفْطَارِ، يُرِيدُ لِمَنْ قَوِيَ عَلَى ذَلِكَ، وَهَذَا هُوَ الْمَشْهُورُ » (al-Ḥaṭṭāb)." },
      { q: "Pourquoi raccourcir la prière en voyage, mais jeûner quand même ?", choix: ["Pour gagner du temps", "Raccourcir acquitte ; ne pas jeûner laisse une dette", "La prière est moins importante", "Le jeûne est plus court en voyage"], bonne: 1, explication: "« أَنَّ الْقَصْرَ تَبْرَأُ مَعَهُ ذِمَّةُ الْمُكَلَّفِ، بِخِلَافِ الْفِطْرِ » (al-Ḥaṭṭāb)." },
      { q: "De qui parle le hadith « jeûner en voyage n'est pas de la piété » ?", choix: ["De celui que le jeûne épuise", "De tous les voyageurs", "De ceux qui voyagent en groupe", "De ceux qui rentrent tôt"], bonne: 0, explication: "« عَلَى مَنْ كَانَ يَحْصُلُ لَهُ مِنَ الصَّوْمِ مَشَقَّةٌ شَدِيدَةٌ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Marguerite est en voyage. Elle sait qu'elle arrivera chez elle une heure après l'aube. Est-elle obligée de jeûner ?", choix: ["Oui, et elle rattrape aussi", "Non, c'est interdit", "Non, mais c'est recommandé", "Oui"], bonne: 2, explication: "« لَا يَجِبُ عَلَيْهِ الصَّوْمُ وَإِنْ عَلِمَ أَنَّهُ يَدْخُلُ إِلَى بَلَدِهِ بَعْدَ الْفَجْرِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "401" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 515 (Shamela 21604, page 514) ; témoins : al-Kharashī et al-ʿAdawī (91/594) ; al-Mawwāq (21611/991–992) ; ʿUlaysh (21614/641)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-02-04",
    kitab: "saw", bab: "01", fasl: "02", ordre: 4,
    titre: "Jeûner le jour de ʿArafa, si l'on n'est pas en pèlerinage",
    titre_ar: "وَصَوْمُ عَرَفَةَ إنْ لَمْ يَحُجَّ",
    objectif: "Savoir qui jeûne le jour de ʿArafa.",
    matn: "وَصَوْمُ عَرَفَةَ إنْ لَمْ يَحُجَّ",
    regle_pratique: "Jeûne le jour de ʿArafa, le neuvième du mois du pèlerinage : c'est vivement recommandé. Mais si tu es en pèlerinage ce jour-là, ne le jeûne pas.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Ce jour-là, les pèlerins se tiennent dans la plaine de ʿArafa. Ceux qui sont restés chez eux peuvent aussi y prendre part, par le jeûne. Le Prophète a dit espérer de Dieu que ce jeûne efface les fautes de deux années : celle qui vient de passer, et celle qui vient. C'est يَوْمُ عَرَفَة (yawmou ʿarafa). Et le pèlerin ? Pour lui, c'est l'inverse : jeûner est déconseillé. Il va rester debout, prier et invoquer pendant des heures. Il a besoin de toutes ses forces. Le Prophète lui-même ne jeûnait pas, ce jour-là, pendant son pèlerinage. La veille, le huitième jour du mois, suit la même règle : bon à jeûner pour tous, sauf pour les pèlerins.",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "Jeûner est recommandé pour ceux qui ne sont pas en pèlerinage, et déconseillé aux pèlerins.", statut: "non_precise" },
      { auteur: "Ashhab, Ibn Wahb et Ibn Ḥabīb (par al-Mawwāq)", avis: "Le pèlerin fait mieux de ne pas jeûner, pour garder la force d'invoquer.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَكُرِهَ لِحَاجٍّ صَوْمُهُمَا لِلتَّقَوِّي عَلَى الْوُقُوفِ وَالدُّعَاءِ » (al-Dardīr) : il est déconseillé au pèlerin de jeûner ces deux jours, le huitième et le neuvième.",
    tarjih_hattab: null,
    tanbihat: [
      "Certains auteurs appellent « jour de Minâ » le huitième jour du mois. Al-Ḥaṭṭāb prévient : il ne s'agit pas des jours de Minâ qui suivent la fête, où l'on ne doit pas jeûner."
    ],
    divergences: [
      "Al-Aqfahsī, cité par al-ʿAdawī, explique « l'année qui vient » : si l'on n'a pas de fautes à effacer, on reçoit une récompense."
    ],
    exemple: "Yasmine travaille à Lille. Le neuvième jour du mois du pèlerinage, elle jeûne. Son père est à La Mecque, en pèlerinage. Il lui envoie un message depuis ʿArafa : il a bien mangé ce matin, pour tenir debout jusqu'au soir.",
    erreurs_frequentes: [
      "Jeûner ce jour-là pendant son propre pèlerinage, en pensant gagner davantage."
    ],
    termes: [
      { ar: "يَوْمُ عَرَفَة", translit: "yawmou ʿarafa", def: "Le jour où les pèlerins se tiennent à ʿArafa." }
    ],
    quiz: [
      { q: "Tu n'es pas en pèlerinage. Que vaut le jeûne du jour de ʿArafa ?", choix: ["Il est vivement recommandé", "Il est obligatoire", "Il est interdit", "Il est déconseillé"], bonne: 0, explication: "« أَنَّهُ يُسْتَحَبُّ صَوْمُ يَوْمِ عَرَفَةَ لِغَيْرِ الْحَاجِّ » (al-Ḥaṭṭāb)." },
      { q: "Quel jour est-ce ?", choix: ["Le quinzième de chaʿbân", "Le premier du ramadan", "Le neuvième du mois du pèlerinage", "Le dixième de mouharram"], bonne: 2, explication: "« وَهُوَ التَّاسِعُ مِنْ ذِي الْحِجَّةِ » (al-Dardīr)." },
      { q: "Mise en situation : Hakim est à ʿArafa, en plein pèlerinage. Il veut jeûner pour gagner plus. Que lui dit l'école ?", choix: ["Jeûne jusqu'à midi", "C'est encore mieux qu'ailleurs", "C'est obligatoire", "C'est déconseillé : garde tes forces"], bonne: 3, explication: "« لِأَنَّ بِالْحَاجِّ حَاجَةً شَدِيدَةً إِلَى تَقْوِيَةِ جِسْمِهِ » (al-Mutayṭiyya, par al-Ḥaṭṭāb) : le pèlerin a grand besoin de ses forces." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "401-402" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 515 (Shamela 21604, page 514) ; témoins : al-Kharashī et al-ʿAdawī (91/594) ; al-Mawwāq (21611/992) ; ʿUlaysh (21614/641)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-02-05",
    kitab: "saw", bab: "01", fasl: "02", ordre: 5,
    titre: "Et les premiers jours du mois du pèlerinage",
    titre_ar: "وَعَشْرُ ذِي الْحِجَّةِ",
    objectif: "Savoir quels jours jeûner au début du mois du pèlerinage.",
    matn: "وَعَشْرُ ذِي الْحِجَّةِ",
    regle_pratique: "Jeûne, si tu le peux, les neuf premiers jours du mois du pèlerinage : c'est recommandé. Le dixième est le jour de la fête : on ne le jeûne pas.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Khalīl parle de « dix jours », mais il faut en compter neuf. Le dixième jour de ذُو الْحِجَّةِ (dhou l-hijja) est la fête du sacrifice, et jeûner y est interdit. On dit « dix » par habitude, pour désigner tout le groupe. Ces jours sont très aimés : « Il n'y a pas de jours où une bonne action vaille mieux que dans ceux-ci », dit un hadith. Pourquoi eux ? Un savant répond que toutes les grandes adorations s'y rencontrent : la prière, le jeûne, l'aumône et le pèlerinage. Combien vaut chaque jour de jeûne ? Un mois, deux mois, un an ? Les textes ne s'accordent pas. Le pèlerin, lui, s'arrête au septième (fiche 04).",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "Jeûner ces neuf jours est recommandé ; le pèlerin n'en jeûne que sept.", statut: "non_precise" },
      { auteur: "Al-Mawāhib al-ladunniyya (par al-Ḥaṭṭāb)", avis: "C'est très vivement recommandé.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : recommandé (al-Dardīr). Ce que « vaut » chaque jour est discuté : « وَاخْتُلِفَ هَلْ كُلُّ يَوْمٍ مِنْ بَقِيَّةِ التِّسْعِ يُكَفِّرُ سَنَةً أَوْ شَهْرَيْنِ أَوْ شَهْرًا ».",
    tarjih_hattab: null,
    tanbihat: [
      "ʿĀ'isha a dit n'avoir jamais vu le Prophète jeûner pendant ces dix jours ; une autre de ses épouses a dit qu'il en jeûnait neuf. Le premier récit ne veut pas dire que c'est déconseillé (al-Mawāhib al-ladunniyya).",
      "Lesquels sont meilleurs, ces dix jours ou les dix derniers du ramadan ? Ibn an-Naqqāsh répond : ces dix jours, pour les journées ; la fin du ramadan, pour les nuits, à cause de la nuit du Destin."
    ],
    divergences: [
      "Le pèlerin : al-ʿAdawī et ʿUlaysh recommandent aussi ces jours aux pèlerins, hors le huitième et le neuvième ; c'est ce que dit al-Ḥaṭṭāb."
    ],
    exemple: "Ivan aimerait jeûner les neuf jours, mais son travail est très physique. Il choisit le premier, le lundi, le jeudi, et le jour de ʿArafa. Le dixième jour, il fête avec sa famille, et mange.",
    erreurs_frequentes: [
      "Jeûner le dixième jour, parce que l'on dit « les dix jours ».",
      "Croire que ces jours sont obligatoires."
    ],
    termes: [
      { ar: "ذُو الْحِجَّةِ", translit: "dhou l-hijja", def: "Le mois du pèlerinage, dernier mois du calendrier de la lune." },
      { ar: "يَوْمُ عَرَفَة", translit: "yawmou ʿarafa", def: "Le jour où les pèlerins se tiennent à ʿArafa." }
    ],
    quiz: [
      { q: "On parle des « dix jours » du mois du pèlerinage. Combien en jeûne-t-on, au plus ?", choix: ["Onze", "Trois", "Neuf", "Dix"], bonne: 2, explication: "« وَالْمُرَادُ بِعَشْرِ ذِي الْحِجَّةِ التِّسْعَةُ الْأَيَّامِ مِنْ أَوَّلِ الشَّهْرِ » (al-Ḥaṭṭāb)." },
      { q: "Pourquoi pas le dixième ?", choix: ["C'est le jour de la fête du sacrifice", "On est trop fatigué", "C'est toujours un vendredi", "C'est un jour de voyage"], bonne: 0, explication: "« إِذْ لَا يُصَامُ يَوْمُ النَّحْرِ » (al-Ḥaṭṭāb)." },
      { q: "Combien de ces jours le pèlerin jeûne-t-il ?", choix: ["Aucun", "Neuf", "Dix", "Sept"], bonne: 3, explication: "« وَأَمَّا الْحَاجُّ فَيَصُومُ سَبْعَةً فَقَطْ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Lorie ne peut jeûner qu'un seul de ces jours. Lequel est le meilleur ?", choix: ["Peu importe", "Le jour de ʿArafa, le neuvième", "Le premier", "Le dixième"], bonne: 1, explication: "Voir la fiche 04. Al-Ḥaṭṭāb rapporte que le jour de ʿArafa est le meilleur des dix, selon l'avis juste." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "402-403" },
    alertes: [
      "Texte : « وَعَشْرُ » dans Mawāhib, « وَعَشْرِ » chez al-Kharashī ; même sens (n° 1827).",
      "Al-ʿAdawī attribue à al-Ḥaṭṭāb l'avis « deux mois » pour chaque jour. Al-Dasūqī lui attribue « un mois », et « un mois » aussi pour le huitième jour. Mawāhib (569/952) porte : un mois, ou un an, pour chaque jour, et un an pour le huitième. La fiche suit Mawāhib (n° 1858).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 515–516 (Shamela 21604, pages 514–515) ; témoins : al-Kharashī et al-ʿAdawī (91/594) ; al-Mawwāq (21611/992) ; ʿUlaysh (21614/641)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-319 */
  /* Unité 320 — saw-01-02-06 à -08 : ʿAchoura, la veille, les mois où jeûner davantage */
  {
    id: "saw-01-02-06",
    kitab: "saw", bab: "01", fasl: "02", ordre: 6,
    titre: "Et ʿAchoura, le dixième jour de mouharram",
    titre_ar: "وَعَاشُورَاءُ",
    objectif: "Savoir ce que l'on fait le jour de ʿAchoura, et ce que l'on n'est pas obligé de faire.",
    matn: "وَعَاشُورَاءُ",
    regle_pratique: "Jeûne le dixième jour de mouharram, ʿAchoura : c'est recommandé. Ce jour-là, sois aussi un peu plus généreux avec les tiens, sans te forcer.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Quand tombe عَاشُورَاء (ʿâchoûrâ') ? Le dixième jour de mouharram, disent Mālik et la plupart des savants. Le Prophète a dit espérer que ce jeûne efface les fautes de l'année passée. Avant le ramadan, c'était même un jeûne obligatoire. Aujourd'hui, il est recommandé. Une deuxième chose l'est aussi : dépenser un peu plus pour sa famille, ses proches, les orphelins et les pauvres. Une promesse s'y attache : Dieu élargit ce que l'on possède, toute l'année. « Nous l'avons essayé, et c'est bien ainsi », dit Jābir. Mais attention : on donne selon ses moyens. Certains savants s'abstenaient exprès de cette dépense, pour montrer qu'elle n'est pas obligatoire. Et le plat spécial, le khôl, l'encens du jour ? Aucun n'est un devoir.",
    aqwal: [
      { auteur: "Mālik et la plupart des savants (al-Ikmāl, par al-Ḥaṭṭāb)", avis: "ʿAchoura est le dixième jour de mouharram.", statut: "non_precise" },
      { auteur: "Ash-Shāfiʿī (adh-Dhakhīra, par al-Ḥaṭṭāb)", avis: "C'est le neuvième.", statut: "qawl" },
      { auteur: "Avis répandu (Ibn al-Ḥājib et Ibn ʿArafa, par al-Ḥaṭṭāb)", avis: "Comme pour tout jeûne, il faut avoir décidé la nuit de jeûner.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "Ce jour-là, par exception, on peut décider le matin, et même après avoir mangé.", statut: "shadh" }
    ],
    muatamad: "Confirmé : jeûner est recommandé, et la générosité envers les proches aussi, « بِالْمَعْرُوفِ », dans la mesure du raisonnable (al-Dardīr).",
    tarjih_hattab: "Entre ʿArafa et ʿAchoura, al-Ḥaṭṭāb donne l'avantage à ʿArafa, qui efface deux années. Al-ʿAdawī le confirme : « وَالْمُعْتَمَدُ أَنَّ عَرَفَةَ أَفْضَلُ مِنْ عَاشُورَاءَ ». Pour la générosité, al-Ḥaṭṭāb conseille la nuit et le jour.",
    tanbihat: [
      "Les fautes effacées sont les petites. Si l'on n'en a pas, les grandes peuvent être allégées, par la grâce de Dieu ; sinon, on monte en degrés (al-Dasūqī).",
      "Manger du poulet ou des graines ce jour-là est simplement permis, répond al-ʿIrāqī, un savant shafiite. En faire un rite obligé, non.",
      "Réserver la visite des tombes à ce jour, ou croire que l'encens acheté ce jour-là guérit : ce sont des inventions (al-Madkhal)."
    ],
    divergences: [
      "Des auteurs citent dix ou douze choses à faire ce jour-là : se laver, mettre du khôl, rendre visite à un savant… Al-Dasūqī les dit recommandées. Al-Kharashī précise que seuls le jeûne et la générosité sont rapportés du Prophète ; pour al-ʿAdawī, le reste est une bonne idée des savants.",
      "Décider le matin : al-Mawwāq rapporte d'Ibn Yūnus que c'est permis pour ʿAchoura. L'avis répandu, chez al-Ḥaṭṭāb, est l'inverse."
    ],
    exemple: "La veille au soir, Maëlle décide de jeûner. Le lendemain, elle rentre avec un gâteau pour ses enfants et un petit cadeau pour sa voisine âgée. Son frère n'a plus un sou : il jeûne, et c'est tout. Tous les deux ont bien fait.",
    erreurs_frequentes: [
      "S'endetter pour un grand repas, comme si c'était un devoir.",
      "Croire que le plat ou l'encens du jour sont des devoirs.",
      "Attendre midi pour décider de jeûner."
    ],
    termes: [
      { ar: "عَاشُورَاء", translit: "ʿâchoûrâ'", def: "Le dixième jour de mouharram." }
    ],
    quiz: [
      { q: "Quel jour est ʿAchoura, pour Mālik ?", choix: ["Le premier de mouharram", "Le quinzième de chaʿbân", "Le dixième de mouharram", "Le neuvième du mois du pèlerinage"], bonne: 2, explication: "« وَقَالَ مَالِكٌ وَالْأَكْثَرُ: هُوَ الْعَاشِرُ » (al-Ikmāl, par al-Ḥaṭṭāb)." },
      { q: "Dépenser davantage pour sa famille ce jour-là, c'est…", choix: ["obligatoire", "recommandé, sans se forcer", "interdit", "réservé aux riches"], bonne: 1, explication: "« لَكِنْ بِشَرْطِ عَدَمِ التَّكَلُّفِ » (al-Madkhal, par al-Ḥaṭṭāb) : à condition de ne pas se forcer." },
      { q: "Lequel efface le plus de fautes ?", choix: ["Aucun des deux", "Le jeûne de ʿAchoura : deux années", "Les deux autant", "Le jeûne de ʿArafa : deux années"], bonne: 3, explication: "« يَوْمُ عَرَفَةَ يُكَفِّرُ » deux années, et ʿAchoura une seule (at-Tawḍīḥ, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Souleymane apprend à huit heures du matin que c'est ʿAchoura. Il n'avait pas prévu de jeûner. Que dit l'avis répandu ?", choix: ["Son jeûne ne compterait pas : il fallait le décider la nuit", "Il peut commencer à jeûner", "Il doit jeûner jusqu'à midi", "Il doit jeûner et rattraper"], bonne: 0, explication: "« لَا يُجْزِئُ إِلَّا بِنِيَّةٍ مِنَ اللَّيْلِ » (at-Tawḍīḥ, par al-Ḥaṭṭāb). Ibn Ḥabīb pensait l'inverse." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "403-406" },
    alertes: [
      "Texte : Mawāhib (569/955) porte que rien n'est établi, parmi ces pratiques, « فِي يَوْمِ الصَّوْمِ وَالتَّوْسِعَةِ », « le jour du jeûne et de la générosité ». Il faut sans doute lire « إِلَّا الصَّوْمَ وَالتَّوْسِعَةَ », « sauf le jeûne et la générosité » : c'est ce que dit al-Kharashī (n° 1859).",
      "Texte : « وَعَاشُورَاءُ » dans Mawāhib, « وَعَاشُورَاءَ » chez al-Dardīr ; même sens (n° 1827).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 516 (Shamela 21604, page 515) ; témoins : al-Kharashī et al-ʿAdawī (91/595) ; al-Mawwāq (21611/993) ; ʿUlaysh (21614/641)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-02-07",
    kitab: "saw", bab: "01", fasl: "02", ordre: 7,
    titre: "Et la veille, le neuvième",
    titre_ar: "وَتَاسُوعَاءُ",
    objectif: "Savoir pourquoi l'on jeûne aussi la veille de ʿAchoura.",
    matn: "وَتَاسُوعَاءُ",
    regle_pratique: "Jeûne aussi la veille de ʿAchoura, le neuvième jour de mouharram : c'est recommandé.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le Prophète jeûnait ʿAchoura. Une année, il a dit : « Si je vis jusqu'à l'an prochain, je jeûnerai le neuvième. » Il est mort avant. Ce neuvième jour s'appelle تَاسُوعَاء (tâsoûʿâ'). Pourquoi le jeûner ? Pour suivre ce souhait, d'abord. Et aussi pour être tranquille : quelques savants pensaient que ʿAchoura était le neuvième jour, et non le dixième. En jeûnant les deux, on ne peut pas se tromper. Ibn ʿAbbās faisait ainsi, même en voyage, de peur de manquer ʿAchoura. Si tu ne peux jeûner qu'un seul des deux jours, choisis le dixième : c'est le meilleur.",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "Jeûner le neuvième est recommandé.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Ḥaṭṭāb)", avis: "Qui veut être sûr de ne pas manquer ʿAchoura jeûne les deux jours.", statut: "non_precise" },
      { auteur: "Certains (Yūsuf ibn ʿUmar, par al-Ḥaṭṭāb)", avis: "On ajoute le onzième jour, au cas où l'on se serait trompé sur le début du mois.", statut: "qawl" }
    ],
    muatamad: "Confirmé : les deux jours sont recommandés, et ʿAchoura est le meilleur, « لِأَنَّهُ أَفْضَلُ مِنْ تَاسُوعَاءَ » (al-Dardīr).",
    tarjih_hattab: "Al-Qurṭubī dit que le Prophète n'a jamais jeûné le neuvième. Al-Ḥaṭṭāb lui oppose un récit d'Ibn ʿAbbās, et invite à réfléchir. Al-ʿAdawī conclut : par prudence, on le jeûne.",
    tanbihat: [
      "D'autres jours sont conseillés : le 3 de mouharram, le 27 de rajab, le 15 de chaʿbân, le 25 du mois qui précède celui du pèlerinage. Et, chaque semaine, le lundi et le jeudi : le Prophète aimait que ses actes soient présentés à Dieu pendant qu'il jeûnait.",
      "Le jour anniversaire de la naissance du Prophète : quelques maîtres n'aimaient pas qu'on le jeûne, car ils y voyaient un jour de fête. Al-ʿAdawī répond que le vendredi aussi est un jour de fête.",
      "Tu as un jour de ramadan à rattraper ? Tu peux le faire le jour de ʿAchoura en visant les deux : pour al-Badr, cité par al-ʿAdawī, il semble que cela compte pour les deux."
    ],
    divergences: [],
    exemple: "Cette année, ʿAchoura tombe un vendredi. Ousmane jeûne le jeudi et le vendredi. Sa femme Clémence travaille de nuit le jeudi : elle ne jeûne que le vendredi, le dixième jour. Elle a gardé le meilleur des deux.",
    erreurs_frequentes: [
      "Croire que jeûner le dixième seul ne vaut rien.",
      "Jeûner le neuvième, et oublier le dixième."
    ],
    termes: [
      { ar: "تَاسُوعَاء", translit: "tâsoûʿâ'", def: "Le neuvième jour de mouharram, veille de ʿAchoura." },
      { ar: "عَاشُورَاء", translit: "ʿâchoûrâ'", def: "Le dixième jour de mouharram." }
    ],
    quiz: [
      { q: "Qu'avait dit le Prophète, la dernière année ?", choix: ["« Jeûnez tout le mois »", "« Si je vis jusqu'à l'an prochain, je jeûnerai le neuvième »", "« Le neuvième est obligatoire »", "« Ne jeûnez plus ʿAchoura »"], bonne: 1, explication: "« إِلَى قَابِلٍ لِأَصُومَنَّ التَّاسِعَ » (hadith, par al-Ḥaṭṭāb)." },
      { q: "Pourquoi Ibn ʿAbbās jeûnait-il les deux jours ?", choix: ["Pour rattraper le ramadan", "Parce que c'était obligatoire", "Pour être sûr de ne pas manquer ʿAchoura", "Pour préparer un voyage"], bonne: 2, explication: "« خَوْفًا أَنْ يَفُوتَهُ يَوْمَ عَاشُورَاءَ » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "Mise en situation : Teresa ne peut jeûner qu'un seul jour. Lequel choisir ?", choix: ["Le dixième, ʿAchoura", "Le onzième", "Le neuvième", "Aucun : c'est deux ou rien"], bonne: 0, explication: "« لِأَنَّهُ أَفْضَلُ مِنْ تَاسُوعَاءَ » (al-Dardīr)." },
      { q: "Quels jours de la semaine est-il conseillé de jeûner ?", choix: ["Le vendredi seulement", "Le samedi et le dimanche", "Le lundi et le jeudi", "Le mardi et le mercredi"], bonne: 2, explication: "« فَصِيَامُهُمَا مُسْتَحَبٌّ » (al-Muqaddimāt, par al-Ḥaṭṭāb), à propos du lundi et du jeudi." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "406-407" },
    alertes: [
      "Al-Kharashī (91/595) donne le 17 de rajab et le 15 du mois qui précède celui du pèlerinage. Al-Ḥaṭṭāb et al-Mawwāq portent le 27 et le 25, pour les mêmes raisons : la fiche les suit (n° 1860).",
      "Texte : « وَتَاسُوعَاءُ » dans Mawāhib, « وَتَاسُوعَاءَ » chez al-Dardīr ; même sens (n° 1827).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 516 (Shamela 21604, page 515) ; témoins : al-Kharashī et al-ʿAdawī (91/595) ; al-Mawwāq (21611/994–995) ; ʿUlaysh (21614/641)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-02-08",
    kitab: "saw", bab: "01", fasl: "02", ordre: 8,
    titre: "Et les mois de mouharram, de rajab et de chaʿbân",
    titre_ar: "وَالْمُحَرَّمُ وَرَجَبٌ وَشَعْبَانُ",
    objectif: "Savoir dans quels mois jeûner davantage, et se méfier des fausses promesses sur le mois de rajab.",
    matn: "وَالْمُحَرَّمُ وَرَجَبٌ وَشَعْبَانُ",
    regle_pratique: "Jeûner pendant les mois de mouharram, de rajab et de chaʿbân est recommandé. Fais ce que tu peux, et ne crois jamais que c'est obligatoire.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Trois mois attirent le jeûneur. Mouharram, d'abord : « Le meilleur jeûne après le ramadan est celui du mois de Dieu, mouharram », dit un hadith. Puis شَعْبَان (chaʿbân) : en dehors du ramadan, c'est le mois où le Prophète jeûnait le plus. Et رَجَب (rajab) ? C'est là que l'on discute. Il fait partie des mois sacrés, الْأَشْهُرُ الْحُرُم (al-achhourou l-houroum), et un hadith invite à y jeûner un peu, puis à s'arrêter. Mais aucun hadith sûr ne parle du jeûne de rajab en particulier. Ibn Ḥajar a examiné ceux qui circulent : ils sont faibles, ou inventés. Peut-on le jeûner quand même ? Oui, répond-il, comme on jeûne n'importe quel jour, sans en faire une obligation ni lui prêter une valeur spéciale. Ceux qui l'interdisaient visaient les gens qui en faisaient un second ramadan.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Les mois où jeûner est conseillé sont trois : mouharram, rajab et chaʿbân.", statut: "non_precise" },
      { auteur: "ʿIzz ad-Dīn ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "Jeûner rajab est une bonne œuvre ; celui qui l'interdit ne connaît pas les règles.", statut: "non_precise" },
      { auteur: "Aṭ-Ṭurṭūshī (par al-Ḥaṭṭāb)", avis: "Jeûner rajab est déconseillé : les gens finiraient par le croire obligatoire.", statut: "qawl" },
      { auteur: "Al-Mawwāq", avis: "Khalīl aurait dû citer mouharram et chaʿbân seulement.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : les trois mois sont recommandés, et le reste des mois sacrés aussi (al-Dardīr). Le meilleur est mouharram, puis rajab : « وَأَفْضَلُهَا الْمُحَرَّمُ فَرَجَبٌ ». Al-Dasūqī rappelle l'objection : rajab et les autres mois sacrés ne sont pas dans les textes de l'école.",
    tarjih_hattab: "Tu fais le vœu de jeûner les quatre mois sacrés : par lequel commencer ? Al-Ḥaṭṭāb pense que l'ordre n'est obligatoire que si tu l'as promis. Sinon, il est seulement préférable.",
    tanbihat: [
      "Les quatre mois sacrés : mouharram, rajab, et les deux mois qui se suivent à la fin de l'année, dont celui du pèlerinage.",
      "La « prière des Raghâ'ib », au mois de rajab, repose sur un hadith inventé (Ibn Ḥajar).",
      "ʿĀ'isha n'a vu le Prophète jeûner un mois entier que pendant le ramadan. D'autres récits disent qu'il jeûnait chaʿbân presque en entier, ou en entier.",
      "Ibn ʿArafa ajoute le mois qui suit le ramadan. Al-Ḥaṭṭāb ne l'a trouvé chez aucun autre auteur de l'école."
    ],
    divergences: [
      "Rajab : al-Dardīr le compte parmi les mois recommandés, comme Khalīl et al-Lakhmī ; al-Mawwāq, al-Dasūqī et ʿUlaysh relèvent que les textes de l'école ne le citent pas."
    ],
    exemple: "Samba reçoit un message : « Un seul jour de rajab vaut mille ans de jeûne ! Fais suivre ! » Il ne fait pas suivre : ce hadith est inventé. Mais il jeûne quand même deux jours de ce mois, tranquillement, comme il le fait chaque mois.",
    erreurs_frequentes: [
      "Faire circuler des récits sur rajab sans vérifier d'où ils viennent.",
      "Jeûner rajab comme un second ramadan, et se sentir coupable d'en manquer un jour.",
      "Oublier chaʿbân, le mois où le Prophète jeûnait beaucoup."
    ],
    termes: [
      { ar: "رَجَب", translit: "rajab", def: "L'un des quatre mois sacrés du calendrier de la lune." },
      { ar: "شَعْبَان", translit: "chaʿbân", def: "Le mois qui précède le ramadan, dans le calendrier de la lune." },
      { ar: "الْأَشْهُرُ الْحُرُم", translit: "al-achhourou l-houroum", def: "Les quatre mois sacrés : mouharram, rajab et les deux derniers mois de l'année." }
    ],
    quiz: [
      { q: "Quel est le meilleur mois pour jeûner, après le ramadan ?", choix: ["Chaʿbân", "Le mois du pèlerinage", "Rajab", "Mouharram"], bonne: 3, explication: "« أَفْضَلُ الصِّيَامِ بَعْدَ رَمَضَانَ شَهْرُ اللَّهِ الْمُحَرَّمُ » (hadith, par al-Ḥaṭṭāb)." },
      { q: "Hors du ramadan, dans quel mois le Prophète jeûnait-il le plus ?", choix: ["Chaʿbân", "Aucun en particulier", "Rajab", "Mouharram"], bonne: 0, explication: "« أَكْثَرَ مِنْهُ صِيَامًا فِي شَعْبَانَ » (ʿĀ'isha, par al-Ḥaṭṭāb)." },
      { q: "Que dit Ibn Ḥajar des hadiths qui vantent le jeûne de rajab ?", choix: ["Ils sont tous sûrs", "Ils sont faibles ou inventés", "Ils interdisent ce jeûne", "Ils rendent ce jeûne obligatoire"], bonne: 1, explication: "« فَهِيَ عَلَى قِسْمَيْنِ: ضَعِيفَةٌ، وَمَوْضُوعَةٌ » (Ibn Ḥajar, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Annabelle veut jeûner quelques jours de rajab, sans les croire obligatoires. Que lui répond Ibn Ḥajar ?", choix: ["C'est interdit", "Elle doit jeûner tout le mois", "Elle doit d'abord faire un vœu", "Rien ne s'y oppose"], bonne: 3, explication: "« مِنْ غَيْرِ أَنْ يَجْعَلَهُ حَتْمًا » (Ibn Ḥajar, par al-Ḥaṭṭāb) : tant qu'elle n'en fait pas une obligation, il n'y a pas de mal." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "407-413" },
    alertes: [
      "Al-Dasūqī et ʿUlaysh prêtent à al-Ḥaṭṭāb la phrase : si Khalīl avait dit « وَالْمُحَرَّمِ وَشَعْبَانَ », il aurait suivi les textes. Elle ne figure pas dans ce passage de Mawāhib : elle est chez al-Mawwāq (21611/995). La fiche l'attribue à al-Mawwāq (n° 1861).",
      "Texte : « وَرَجَبُ » dans Mawāhib, « وَرَجَبٍ » chez al-Dardīr ; même sens (n° 1827).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 516 (Shamela 21604, page 515) ; témoins : al-Kharashī et al-ʿAdawī (91/595–596) ; al-Mawwāq (21611/995–996) ; ʿUlaysh (21614/642)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-320 */
]);
