/* Données — Kitāb al-Ṣiyām, bāb 01 (saw-01) : « بَابٌ يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ » — partie 3 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : saw-01-03 (ce qui rend le jeûne valable : le mois, l'intention, et ce dont on s'abstient).
   v1.0 : unité 323 — saw-01-03-01 à -05, celui qui ne sait pas quel mois on est, et l'intention (Mawāhib, t. 2, p. 417–419 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 519–521) (2026-12-26) ; n° 1869 à 1871 ; témoins : al-Kharashī et al-ʿAdawī
          (91/599–600), al-Mawwāq (21611/1003–1005), ʿUlaysh (21614/646–649). */
App.data.ajouterFiches([
  /* Unité 323 — saw-01-03-01 à -05 : ne pas savoir quel mois on est, l’intention de jeûner */
  {
    id: "saw-01-03-01",
    kitab: "saw", bab: "01", fasl: "03", ordre: 1,
    titre: "Celui qui ne peut rien savoir de la lune, comme un prisonnier, compte des mois de trente jours",
    titre_ar: "وَمَنْ لَا يُمْكِنُهُ رُؤْيَةٌ وَلَا غَيْرُهَا كَأَسِيرٍ كَمَّلَ الشُّهُورَ",
    objectif: "Savoir compter les mois quand on est coupé de tout.",
    matn: "وَمَنْ لَا يُمْكِنُهُ رُؤْيَةٌ وَلَا غَيْرُهَا كَأَسِيرٍ كَمَّلَ الشُّهُورَ",
    regle_pratique: "Tu ne peux ni voir la lune ni avoir de nouvelles, comme un prisonnier ? Compte des mois de trente jours, et jeûne le ramadan d'après ce compte.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Imagine un homme enfermé, sans fenêtre. Il sait quel mois a commencé, mais il ne verra pas le suivant. L'أَسِير (asîr), le prisonnier, est l'exemple de Khalīl. La règle vaut pour tous ceux que l'on a coupés du monde. Que faire ? Compter. Chaque mois reçoit trente jours, comme lorsque les nuages cachent la lune plusieurs mois de suite. Quand son compte arrive au ramadan, il jeûne trente jours. Et s'il apprend plus tard que certains mois n'en avaient que vingt-neuf ? Il a alors commencé trop tard : il rattrape les jours manqués.",
    aqwal: [
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "Un prisonnier libre de ses mouvements suit la lune, ou le compte. Celui qui ne peut rien voir compte trente jours pour chaque mois.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « كَمَا إذَا تَوَالَى غَيْمُهَا », on fait comme si les nuages avaient caché la lune plusieurs mois de suite (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Un exemple d'al-Dasūqī : on a compté trente jours pour chaque mois, puis on apprend que les trois mois d'avant le ramadan étaient courts. On rattrape trois jours."
    ],
    exemple: "Kader est retenu loin de chez lui, dans une pièce sans fenêtre. Le jour de son arrivée, c'était le premier de rajab. Il fait un trait sur le mur chaque jour. Trente traits, puis encore trente : le ramadan peut commencer.",
    erreurs_frequentes: [
      "Abandonner le jeûne parce que l'on n'a pas de calendrier.",
      "Compter des mois de vingt-neuf jours pour finir plus vite."
    ],
    termes: [
      { ar: "أَسِير", translit: "asîr", def: "Prisonnier, retenu par l'ennemi." }
    ],
    quiz: [
      { q: "Tu ne peux pas voir la lune, ni interroger personne. Combien de jours comptes-tu pour chaque mois ?", choix: ["Trente et un", "Vingt-neuf", "Trente", "Vingt-huit"], bonne: 2, explication: "« أَنْ يُكْمِلَ الشُّهُورَ ثَلَاثِينَ يَوْمًا » (al-Kharashī)." },
      { q: "Mise en situation : Nestor, prisonnier, apprend à sa libération que chaʿbân n'avait que vingt-neuf jours. Il avait compté trente. Que lui manque-t-il ?", choix: ["Une expiation", "Le premier jour du ramadan, à rattraper", "Rien du tout", "Tout le mois"], bonne: 1, explication: "Il a commencé un jour trop tard : voir l'exemple d'al-Dasūqī." },
      { q: "À qui cette règle s'adresse-t-elle ?", choix: ["À tous ceux qui sont coupés de toute nouvelle", "À ceux qui voyagent", "Seulement aux prisonniers de guerre", "À ceux qui n'ont pas de montre"], bonne: 0, explication: "« كَأَسِيرٍ وَمَحْبُوسٍ وَنَحْوِهِمَا » (al-Kharashī) : le prisonnier, le détenu et leurs semblables." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "417" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. La page indiquée est celle des segments voisins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 519 (Shamela 21604, page 518) ; témoins : al-Kharashī (91/599) ; al-Mawwāq (21611/1003) ; ʿUlaysh (21614/646–647)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-01b",
    kitab: "saw", bab: "01", fasl: "03", ordre: 1,
    titre: "S'il ne sait plus quel mois on est, il jeûne celui qu'il croit être le ramadan",
    titre_ar: "وَإِنْ الْتَبَسَتْ وَظَنَّ شَهْرًا صَامَهُ",
    objectif: "Savoir quel mois jeûner quand on a perdu le fil du calendrier.",
    matn: "وَإِنْ الْتَبَسَتْ وَظَنَّ شَهْرًا صَامَهُ",
    regle_pratique: "Tu ne sais plus quel mois on est, mais l'un d'eux te paraît être le ramadan ? Jeûne ce mois-là.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Cette fois, c'est plus grave. L'homme enfermé a perdu le compte. Est-ce rajab ? Le ramadan ? Peut-être voit-il la lune, mais il ne sait plus de quel mois elle est. On ne lui demande pas l'impossible : on lui demande de chercher. C'est l'اِجْتِهَاد (ijtihâd), l'effort pour trouver le plus probable. Une saison, une date entendue, un souvenir : tout indice est bon. Si un mois se détache des autres, il le jeûne. Il n'a pas besoin d'en être certain.",
    aqwal: [
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "Il cherche, et suit ce qui lui paraît le plus probable.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : si un mois lui paraît être le ramadan, il le jeûne, « عَرَفَ الْأَهِلَّةَ أَمْ لَا », qu'il voie ou non les lunes (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Magalie est retenue dans un lieu inconnu. Elle ne sait plus la date. Mais un matin, elle a entendu un gardien dire à un autre : « Encore deux semaines avant le ramadan. » Elle compte à partir de là, trouve un mois plus probable que les autres, et le jeûne.",
    erreurs_frequentes: [
      "Attendre d'être tout à fait sûr, et ne jamais jeûner.",
      "Choisir au hasard, alors que l'on a des indices."
    ],
    termes: [
      { ar: "اِجْتِهَاد", translit: "ijtihâd", def: "Effort d'appréciation : rechercher, d'après des indices, le parti le plus probable." }
    ],
    quiz: [
      { q: "Tu as perdu la date, mais un mois te paraît être le ramadan. Que fais-tu ?", choix: ["Tu ne jeûnes pas", "Tu jeûnes ce mois", "Tu attends d'en être sûr", "Tu jeûnes toute l'année"], bonne: 1, explication: "« بَنَى عَلَى ظَنِّهِ وَصَامَهُ » (al-Kharashī) : il suit ce qui lui paraît probable." },
      { q: "Que doit-il faire avant de choisir ?", choix: ["Rien", "Tirer au sort", "Demander pardon", "Chercher des indices"], bonne: 3, explication: "« اجْتَهَدَ وَبَنَى عَلَى ظَنِّهِ » (Ibn Bashīr, par al-Mawwāq)." },
      { q: "Mise en situation : Jamal voit la lune par une lucarne, mais ne sait pas de quel mois elle est. Il pense que c'est le ramadan. Que fait-il ?", choix: ["Il attend trois mois", "Il jeûne un jour sur deux", "Il jeûne ce mois", "Il compte jusqu'à soixante"], bonne: 2, explication: "« عَرَفَ الْأَهِلَّةَ أَمْ لَا » (al-Dardīr) : voir la lune ne suffit pas, il suit ce qui lui paraît probable." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "417" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. La page indiquée est celle des segments voisins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 519 (Shamela 21604, page 518) ; témoins : al-Kharashī (91/599) ; al-Mawwāq (21611/1003–1004) ; ʿUlaysh (21614/647)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-02",
    kitab: "saw", bab: "01", fasl: "03", ordre: 2,
    titre: "Et s'il n'en a aucune idée, il en choisit un",
    titre_ar: "وَإِلَّا تَخَيَّرَ",
    objectif: "Savoir quoi faire quand on n'a aucun indice sur le mois.",
    matn: "وَإِلَّا تَخَيَّرَ",
    regle_pratique: "Tu ne sais plus quel mois on est, et tu n'as aucun indice ? Choisis un mois, et jeûne-le. Si tu hésites seulement entre chaʿbân et le ramadan, jeûne les deux.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Aucun indice. Tous les mois se valent. C'est le شَكّ (chakk), le doute complet. Certains ont dit : jeûnez l'année entière, et vous ne raterez pas le ramadan ! L'avis répandu répond que ce serait trop dur. On choisit donc un mois, et on le jeûne. Mais parfois le doute est plus petit, et l'on peut faire mieux. Tu hésites entre chaʿbân et le ramadan ? Jeûne ce mois et le suivant : le ramadan sera forcément dedans. Tu hésites entre le ramadan et chawwâl ? Un seul mois suffit. Si c'est le ramadan, tu l'as jeûné ; si c'est chawwâl, tu l'as rattrapé.",
    aqwal: [
      { auteur: "Avis répandu (al-Dasūqī et ʿUlaysh)", avis: "Il choisit un mois et le jeûne.", statut: "mashhur" },
      { auteur: "Ibn Bashīr (par al-Dasūqī) ; al-Ḥaṭṭāb rapporte cet avis sans le nommer", avis: "Il jeûne toute l'année.", statut: "qawl" },
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "S'il hésite entre chaʿbân et le ramadan, il jeûne deux mois ; entre le ramadan et chawwâl, un seul.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : si tout se vaut à ses yeux, il choisit un mois et le jeûne, « تَسَاوَتْ عِنْدَهُ الِاحْتِمَالَاتُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Entre chaʿbân, le ramadan et chawwâl : deux mois aussi, celui où il est et le suivant."
    ],
    divergences: [
      "Entre rajab, chaʿbân et le ramadan : trois mois, disent al-Dasūqī et ʿUlaysh. Al-ʿAdawī laissait la question ouverte.",
      "Il hésitait entre le ramadan et chawwâl, et il n'a jeûné qu'un mois. Selon al-Dasūqī, il ajoute un jour, car le premier de chawwâl est la fête. Ibn ʿArafa, chez al-Ḥaṭṭāb, compte un jour, deux ou aucun, selon la longueur des mois (voir la fiche 02b)."
    ],
    exemple: "Milo est retenu depuis très longtemps. Un gardien lui dit : « Le ramadan, c'est ce mois-ci ou le prochain. » Milo jeûne les deux. Son voisin de cellule n'a rien pu apprendre du tout. Il choisit un mois, et s'y tient.",
    erreurs_frequentes: [
      "Ne pas jeûner du tout, puisque l'on ne sait pas.",
      "Se croire obligé de jeûner douze mois."
    ],
    termes: [
      { ar: "شَكّ", translit: "chakk", def: "Doute : les deux possibilités se valent." },
      { ar: "شَعْبَان", translit: "chaʿbân", def: "Le mois qui précède le ramadan, dans le calendrier de la lune." },
      { ar: "شَوَّال", translit: "chawwâl", def: "Le mois qui suit le ramadan ; son premier jour est celui de la fête." }
    ],
    quiz: [
      { q: "Un prisonnier n'a aucune idée du mois. Que fait-il, selon l'avis répandu ?", choix: ["Il choisit un mois et le jeûne", "Il jeûne toute l'année", "Il jeûne un jour par mois", "Il ne jeûne pas"], bonne: 0, explication: "« تَخَيَّرَ شَهْرًا وَصَامَهُ » (al-Kharashī)." },
      { q: "Mise en situation : Imrane hésite. Est-on en chaʿbân ou en ramadan ? Que fait-il ?", choix: ["Il jeûne la moitié du mois", "Il jeûne seulement ce mois", "Il attend le mois suivant", "Il jeûne ce mois et le suivant"], bonne: 3, explication: "« فَإِنَّهُ يَصُومُ شَهْرَيْنِ » (Abū l-Ḥasan, par al-Ḥaṭṭāb)." },
      { q: "Et s'il hésite entre le ramadan et chawwâl ?", choix: ["Il n'en faut aucun", "Il en faut deux", "Un seul mois suffit", "Il en faut trois"], bonne: 2, explication: "« صَامَ الَّذِي هُوَ فِيهِ لَا أَكْثَرَ » (Abū l-Ḥasan, par al-Ḥaṭṭāb)." },
      { q: "Pourquoi l'avis répandu ne demande-t-il pas de jeûner toute l'année ?", choix: ["Le ramadan n'est pas important", "Ce serait trop dur", "C'est interdit de jeûner en hiver", "Personne n'y a pensé"], bonne: 1, explication: "« بِعِظَمِ الْمَشَقَّةِ هُنَا » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "417-418" },
    alertes: [
      "Al-Mawwāq (21611/1004) donne « وَإِلَّا تَحَرَّى », « sinon, il recherche », au lieu de « وَإِلَّا تَخَيَّرَ », « sinon, il choisit ». La fiche suit Mawāhib et les autres (n° 1869).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 519 (Shamela 21604, page 518) ; témoins : al-Kharashī et al-ʿAdawī (91/599) ; al-Mawwāq (21611/1004) ; ʿUlaysh (21614/647)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-02b",
    kitab: "saw", bab: "01", fasl: "03", ordre: 2,
    titre: "Il découvre ensuite son erreur : un mois d'après compte, un mois d'avant ne compte pas",
    titre_ar: "وَأَجْزَأَ مَا بَعْدَهُ بِالْعَدَدِ لَا قَبْلَهُ",
    objectif: "Savoir quoi refaire quand on découvre que l'on a jeûné le mauvais mois.",
    matn: "وَأَجْزَأَ مَا بَعْدَهُ بِالْعَدَدِ لَا قَبْلَهُ",
    regle_pratique: "Tu découvres que tu as jeûné un mois d'après le ramadan ? Il compte, mais complète les jours qui manquent. Un mois d'avant le ramadan ? Il ne compte pas : tu rattrapes tout.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le mois jeûné avant le ramadan ne compte pas : le ramadan entier reste à rattraper."
    },
    explication: "Il sort enfin, et consulte un calendrier. Surprise : il s'est trompé de mois. Deux cas. Il a jeûné après le ramadan : tant mieux, ce mois sert de rattrapage. Il a jeûné avant : l'heure n'était pas venue, comme pour une prière faite trop tôt. Ce mois ne compte pas. Reste un détail : le nombre de jours. On compte jour pour jour. Supposons qu'il ait jeûné شَوَّال (chawwâl). Son premier jour est la fête : il ne compte pas. Les deux mois ont la même longueur ? Il manque un jour. Le ramadan avait trente jours et chawwâl vingt-neuf ? Il en manque deux. L'inverse ? Il ne manque rien.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "Avant le ramadan : cela ne suffit pas. Après : cela suffit.", statut: "non_precise" },
      { auteur: "Avis répandu (al-Dasūqī et ʿUlaysh)", avis: "Il a jeûné chaʿbân plusieurs années de suite, par erreur : aucun ne remplace le ramadan de l'année d'avant. Il rattrape tout.", statut: "mashhur" },
      { auteur: "ʿAbd al-Malik (par al-Dasūqī)", avis: "Si : chaque chaʿbân remplace le ramadan précédent.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَيَعْتَبِرُ فِي الْإِجْزَاءِ مُسَاوَاتَهُمَا بِالْعَدَدِ », il faut le même nombre de jours (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Il a jeûné ce mois sans savoir que c'était le ramadan, comme un jeûne ajouté ou pour un vœu : cela ne compte pas pour le ramadan (Ibn al-Qāsim)."
    ],
    divergences: [
      "Il a jeûné le mois du pèlerinage : la fête et les trois jours qui la suivent ne comptent pas. Si les deux mois ont la même longueur, il manque quatre jours (al-Dasūqī)."
    ],
    exemple: "Tidiane sort de captivité en été. Il regarde les dates : le mois qu'il a jeûné était chawwâl, vingt-neuf jours. Le ramadan en avait trente. Il pose le calcul sur un papier : il lui manque deux jours. Il les jeûne la semaine suivante.",
    erreurs_frequentes: [
      "Refaire tout le mois, alors que l'on a jeûné après le ramadan.",
      "Oublier que le jour de la fête ne compte pas."
    ],
    termes: [
      { ar: "شَوَّال", translit: "chawwâl", def: "Le mois qui suit le ramadan ; son premier jour est celui de la fête." },
      { ar: "شَعْبَان", translit: "chaʿbân", def: "Le mois qui précède le ramadan, dans le calendrier de la lune." }
    ],
    quiz: [
      { q: "Un prisonnier découvre qu'il a jeûné chaʿbân, juste avant le ramadan. Son jeûne compte-t-il pour le ramadan ?", choix: ["Oui, s'il a jeûné trente jours", "Oui", "Oui, pour la moitié", "Non, il rattrape tout"], bonne: 3, explication: "« فَإِنْ كَانَ قَبْلَهُ لَمْ يُجْزِهِ » (la Mudawwana, par al-Mawwāq)." },
      { q: "Et s'il a jeûné un mois d'après ?", choix: ["Il faut expier", "Il compte double", "Il compte ; on complète les jours manquants", "Il ne compte pas"], bonne: 2, explication: "« وَإِنْ كَانَ بَعْدَهُ أَجْزَأَهُ » (la Mudawwana, par al-Mawwāq)." },
      { q: "Mise en situation : Édouard a jeûné chawwâl par erreur. Chawwâl et le ramadan avaient trente jours tous les deux. Combien de jours lui manque-t-il ?", choix: ["Aucun", "Deux", "Quatre", "Un, à cause de la fête"], bonne: 3, explication: "« قَضَى يَوْمًا عَنْ يَوْمِ الْعِيدِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "418" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. La page indiquée est celle des segments voisins.",
      "Texte : Mawāhib (569/968) porte « وَسَمِعَ عِيسَى بْنُ الْقَاسِمِ », comme si c'était un seul homme. Il s'agit de ʿĪsā, qui a entendu Ibn al-Qāsim ; lire « اِبْنَ الْقَاسِمِ » (n° 1870).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 519–520 (Shamela 21604, pages 518–519) ; témoins : al-Kharashī et al-ʿAdawī (91/599) ; al-Mawwāq (21611/1004) ; ʿUlaysh (21614/647–648)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-03",
    kitab: "saw", bab: "01", fasl: "03", ordre: 3,
    titre: "Il ne le saura jamais : son jeûne ne suffit pas, selon Khalīl",
    titre_ar: "أَوْ بَقِيَ عَلَى شَكِّهِ",
    objectif: "Savoir si le jeûne compte quand on ne saura jamais si l'on était en ramadan.",
    matn: "أَوْ بَقِيَ عَلَى شَكِّهِ",
    regle_pratique: "Tu as cherché de ton mieux, tu as jeûné un mois, et tu n'apprends rien de plus ? Ton jeûne compte. C'est l'avis retenu, même si Khalīl dit le contraire.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Selon l'avis retenu, il n'y a rien à refaire. Si l'on apprend plus tard que l'on a jeûné trop tôt, on rattrape."
    },
    explication: "Il a choisi un mois, il l'a jeûné, et personne ne pourra jamais lui dire s'il avait raison. Est-il quitte ? Khalīl répond non : le doute reste, et une obligation ne s'efface qu'avec une certitude. C'est l'avis d'Ibn al-Qāsim. D'autres élèves de Mālik ne sont pas d'accord. On demandait à cet homme un اِجْتِهَاد (ijtihâd), un effort sincère. Il l'a fait. Que lui réclamer de plus ? Tant que rien ne prouve son erreur, son jeûne tient. C'est cette réponse qu'al-Dasūqī retient.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Il recommence : une obligation ne disparaît pas sans certitude.", statut: "qawl" },
      { auteur: "Ashhab, ʿAbd al-Malik et Saḥnūn (par al-Mawwāq)", avis: "Son jeûne suffit, jusqu'à preuve du contraire.", statut: "rajih" },
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Son jeûne suffit, si aucun nouveau doute n'est apparu.", statut: "non_precise" }
    ],
    muatamad: "Contre le texte de Khalīl : le jeûne compte. « وَهَذَا هُوَ الْمُعَوَّلُ عَلَيْهِ », c'est sur cet avis que l'on s'appuie (al-Dasūqī) ; Ibn Yūnus le juge plus fort.",
    tarjih_hattab: null,
    tanbihat: [
      "Un nouveau doute apparaît ensuite. « Était-ce le ramadan, ou un mois d'avant ? » : il rattrape (al-Lakhmī)."
    ],
    divergences: [
      "Khalīl dit que ce jeûne ne suffit pas, et al-Dardīr explique son texte ainsi, avant de citer l'avis contraire. Al-Dasūqī tranche pour l'avis contraire.",
      "« Était-ce le ramadan, ou un mois d'après ? » : selon al-Dasūqī et al-Kharashī, qui citent al-Lakhmī, le jeûne compte."
    ],
    exemple: "Après des mois d'isolement, Selma est libre. Elle avait jeûné le mois qui lui semblait être le bon. Aucun registre, aucun témoin : elle ne saura jamais. On lui répond : « Tu as fait ce que tu pouvais. Tu n'as rien à refaire. »",
    erreurs_frequentes: [
      "Recommencer sans fin, par scrupule.",
      "Croire que cette règle dispense de chercher : elle vaut pour celui qui a fait un effort."
    ],
    termes: [
      { ar: "اِجْتِهَاد", translit: "ijtihâd", def: "Effort d'appréciation : rechercher, d'après des indices, le parti le plus probable." }
    ],
    quiz: [
      { q: "Un prisonnier a jeûné un mois choisi de son mieux. Il ne saura jamais si c'était le ramadan. Quel est l'avis retenu ?", choix: ["Il expie", "Son jeûne compte", "Il jeûne une année", "Il recommence"], bonne: 1, explication: "« وَهَذَا هُوَ الْمُعَوَّلُ عَلَيْهِ » (al-Dasūqī)." },
      { q: "Pourquoi Ibn al-Qāsim demande-t-il de recommencer ?", choix: ["Parce qu'il reste un doute", "Parce qu'il a mangé la nuit", "Parce que le mois était trop court", "Parce que le prisonnier a triché"], bonne: 0, explication: "« إذْ لَا يَزُولُ فَرْضٌ بِغَيْرِ يَقِينٍ » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Mise en situation : un an plus tard, Selma apprend qu'elle avait jeûné rajab, avant le ramadan. Que fait-elle ?", choix: ["Rien, c'est trop vieux", "Elle rattrape le ramadan", "Elle expie", "Elle jeûne un seul jour"], bonne: 1, explication: "« حَتَّى يَنْكَشِفَ أَنَّهُ صَامَ قَبْلَهُ » (al-Mawwāq) : le jeûne compte jusqu'à ce que l'erreur apparaisse. Voir la fiche 02b." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "418" },
    alertes: [
      "Texte : dans Mawāhib (569/968), « رَمَضَانَ أَوْ بَعْدَهُ » (« le ramadan, ou après ») et « رَمَضَانَ أَوْ قَبْلَهُ » (« ou avant ») aboutissent tous deux au rattrapage. Al-Kharashī et al-Dasūqī, qui citent la même phrase d'al-Lakhmī, portent « أَجْزَأَهُ », « cela suffit », pour le premier cas. Ce mot a sans doute sauté (n° 1871).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 520 (Shamela 21604, page 519) ; témoins : al-Kharashī et al-ʿAdawī (91/599–600) ; al-Mawwāq (21611/1004) ; ʿUlaysh (21614/648)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-04",
    kitab: "saw", bab: "01", fasl: "03", ordre: 4,
    titre: "Il se trouve qu'il est tombé juste : les savants hésitent",
    titre_ar: "وَفِي مُصَادَفَتِهِ تَرَدُّدٌ",
    objectif: "Savoir si le jeûne compte quand on est tombé sur le bon mois sans le savoir.",
    matn: "وَفِي مُصَادَفَتِهِ تَرَدُّدٌ",
    regle_pratique: "Tu as choisi un mois sans être sûr, et tu apprends ensuite que c'était bien le ramadan ? Ton jeûne compte.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Il n'y a rien à refaire, selon l'avis retenu."
    },
    explication: "Bonne nouvelle : le mois choisi était le bon ! Faut-il encore se poser une question ? Khalīl signale un تَرَدُّد (taraddoud), une hésitation. Certains ont rapporté qu'Ibn al-Qāsim refusait ce jeûne. L'idée : il doutait en jeûnant, comme celui qui jeûne le jour du doute. Sanad, dans aṭ-Ṭirāz, rejette cette idée. Il compare avec la fin du ramadan : le trentième jour, on ne sait pas toujours si le mois est fini, on jeûne quand même, et ce jour compte. Le doute n'a donc rien gâché. Les commentateurs concluent que Khalīl aurait pu se contenter de dire : ce jeûne suffit.",
    aqwal: [
      { auteur: "Al-Lakhmī ; aṭ-Ṭirāz (par al-Ḥaṭṭāb)", avis: "Son jeûne suffit. Aṭ-Ṭirāz juge l'avis contraire faux.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim, selon an-Nawādir (par al-Dasūqī)", avis: "Son jeûne suffit.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim, selon Ibn Rushd (par al-Mawwāq)", avis: "Son jeûne ne suffit pas. Ibn ʿArafa n'a pas retrouvé cet avis chez Ibn al-Qāsim.", statut: "qawl" }
    ],
    muatamad: "Confirmé : le jeûne suffit, « وَهُوَ الْمُعْتَمَدُ » (al-Dardīr). Al-Dasūqī qualifie l'avis contraire de faible.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Il croyait que c'était le ramadan, sans l'avoir pris au hasard : pour al-Dardīr et al-Kharashī, on n'hésite même pas, son jeûne suffit. Pour al-Dasūqī et al-ʿAdawī, l'hésitation des savants couvrait aussi ce cas."
    ],
    exemple: "Aurèle, isolé dans une base lointaine, n'avait aucun moyen de savoir la date. Il a pris un mois au hasard, et l'a jeûné. De retour, il compare avec un calendrier : c'était exactement le ramadan. Il sourit. Rien à refaire.",
    erreurs_frequentes: [
      "Recommencer, parce que l'on n'était pas sûr au moment de jeûner."
    ],
    termes: [
      { ar: "تَرَدُّد", translit: "taraddoud", def: "Hésitation, perplexité. Chez Khalīl : hésitation des savants tardifs, sur la transmission des anciens ou faute de texte des anciens." }
    ],
    quiz: [
      { q: "Un prisonnier apprend que le mois qu'il avait choisi au hasard était bien le ramadan. Son jeûne compte-t-il ?", choix: ["Non, il recommence", "Seulement la moitié", "Oui, c'est l'avis retenu", "Seulement s'il l'avait deviné"], bonne: 2, explication: "« وَهُوَ الْمُعْتَمَدُ » (al-Dardīr)." },
      { q: "À quoi aṭ-Ṭirāz compare-t-il ce cas ?", choix: ["Au dernier jour du ramadan, quand on doute de la lune", "Au jour de la fête", "À un repas pris par oubli", "À une prière sans ablutions"], bonne: 0, explication: "« أَلَا تَرَى أَنَّهُ إِذَا شَكَّ فِي هِلَالِ شَوَّالٍ » (aṭ-Ṭirāz, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Bilal a jeûné au hasard. C'était le ramadan. Un ami lui dit : « Tu n'étais pas sûr, donc recommence. » Que lui répondre ?", choix: ["Qu'il doit expier", "Qu'il doit jeûner chawwâl", "Que l'ami a raison", "Que son jeûne suffit"], bonne: 3, explication: "« وَرَدَّهُ، وَقَالَ: إِنَّهُ فَاسِدٌ » (al-Ḥaṭṭāb, à propos d'aṭ-Ṭirāz) : l'avis de cet ami est rejeté." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "418" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 520 (Shamela 21604, page 519) ; témoins : al-Kharashī et al-ʿAdawī (91/600) ; al-Mawwāq (21611/1004–1005) ; ʿUlaysh (21614/648–649)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-05",
    kitab: "saw", bab: "01", fasl: "03", ordre: 5,
    titre: "Il faut avoir l'intention de jeûner, la nuit ou au moment même de l'aube",
    titre_ar: "وَصِحَّتُهُ مُطْلَقًا بِنِيَّةٍ مُبَيَّتَةٍ أَوْ مَعَ الْفَجْرِ",
    objectif: "Savoir quand et comment décider de jeûner.",
    matn: "وَصِحَّتُهُ مُطْلَقًا بِنِيَّةٍ مُبَيَّتَةٍ أَوْ مَعَ الْفَجْرِ",
    regle_pratique: "Pour que ton jeûne compte, décide la veille au soir ou pendant la nuit de jeûner le lendemain. Après l'aube, c'est trop tard, même si tu n'as rien mangé.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sans intention avant l'aube, le jeûne n'est pas valable."
    },
    explication: "« Finalement, je n'ai pas pris de petit déjeuner : autant jeûner ! » Belle idée, mais ce jeûne ne compte pas. Il fallait la نِيَّة (niyya), l'intention, avant l'aube. Pourquoi ? On ne peut pas décider aujourd'hui de ce qui est déjà passé. Décider la nuit s'appelle le تَبْيِيت (tabyît). La nuit commence au coucher du soleil : le décider l'après-midi, c'est trop tôt. Le décider à l'instant même de l'aube suffit. Faut-il ensuite rester à jeun ? Non : tu peux manger, boire et dormir jusqu'à l'aube. Faut-il y penser toute la nuit ? Non plus. Faut-il prononcer une phrase ? Mieux vaut s'en passer, dit al-ʿAdawī. Et si tu changes d'avis à trois heures du matin ? Tu en as le droit. Ce qui compte, c'est ce que tu veux quand l'aube se lève.",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "L'intention est une condition de tout jeûne, obligatoire ou non.", statut: "non_precise" },
      { auteur: "ʿAbd al-Wahhāb ; al-Lakhmī et Ibn Rushd (par al-Dasūqī)", avis: "La former au moment même de l'aube suffit.", statut: "non_precise" },
      { auteur: "Mālik, selon Ibn ʿAbd al-Ḥakam (par al-Mawwāq)", avis: "Il faut la former avant l'aube.", statut: "qawl" },
      { auteur: "Certains, sans nom (par al-Ḥaṭṭāb)", avis: "On peut encore décider dans la journée, si l'on n'a pas mangé.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَا تَكْفِي قَبْلَ الْغُرُوبِ وَلَا بَعْدَ الْفَجْرِ », ni avant le coucher du soleil, ni après l'aube (al-Dardīr). Même pour ʿAchoura, selon l'avis répandu (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "L'intention doit être ferme. « Je jeûne demain si c'est le ramadan », la nuit du doute, ne suffit pas (Ibn Juzayy).",
      "Il suffit de vouloir jeûner le ramadan. Penser « c'est obligatoire » n'est pas nécessaire : on le sait déjà (al-Ḥaṭṭāb, d'après ce qu'Ibn Rushd dit de la prière)."
    ],
    divergences: [
      "Tu voulais jeûner, mais tu ne sais plus pour quoi : un jeûne ajouté, un vœu ou un rattrapage ? Il compte comme un jeûne ajouté (al-Dasūqī et ʿUlaysh).",
      "Perdre connaissance pendant la nuit efface l'intention ; si l'on revient à soi avant l'aube, on la forme de nouveau (al-Dasūqī)."
    ],
    exemple: "Vingt-deux heures. Noémie se dit : « Demain, je jeûne. » C'est fait. Elle grignote, dort, se lève à quatre heures pour boire. À l'aube, son jeûne commence. Son frère Rayan se réveille à neuf heures et n'a rien avalé : « Tiens, je jeûne aussi ! » Trop tard pour aujourd'hui. Il décidera ce soir, pour demain.",
    erreurs_frequentes: [
      "Décider de jeûner en milieu de matinée, parce que l'on n'a rien mangé.",
      "Croire que manger après avoir formé son intention l'annule.",
      "Se tourmenter à chercher une formule à réciter."
    ],
    termes: [
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." },
      { ar: "تَبْيِيت", translit: "tabyît", def: "Décider pendant la nuit, avant l'aube, de jeûner le lendemain." }
    ],
    quiz: [
      { q: "Il est huit heures. Tu n'as rien mangé, et tu décides de jeûner aujourd'hui. Ce jeûne compte-t-il ?", choix: ["Non, il fallait décider avant l'aube", "Oui, si c'est un jeudi", "Oui, si tu jeûnes jusqu'à minuit", "Oui"], bonne: 0, explication: "« وَلَا تَكْفِي النِّيَّةُ نَهَارًا » (al-Ḥaṭṭāb)." },
      { q: "Tu décides à vingt-deux heures de jeûner demain. Puis tu manges un fruit. Ton intention tient-elle ?", choix: ["Seulement si c'est une datte", "Oui", "Non, il faut la refaire", "Non, tu ne peux plus jeûner"], bonne: 1, explication: "« وَلَا يَضُرُّ مَا حَدَثَ مِنْ أَكْلٍ أَوْ شُرْبٍ » (al-Dardīr)." },
      { q: "À trois heures du matin, tu renonces à un jeûne non obligatoire. En as-tu le droit ?", choix: ["Oui, mais tu dois rattraper", "Non, il faut expier", "Oui, tant que l'aube n'est pas là", "Non, c'est trop tard"], bonne: 2, explication: "« مَا لَمْ يَطْلَعِ الْفَجْرُ » (Ibn Ḥabīb, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : la nuit du doute, Boris se dit : « Demain, je jeûne si c'est le ramadan. » C'était le ramadan. Son jeûne compte-t-il ?", choix: ["Non, son intention n'était pas ferme", "Oui", "Oui, s'il a bien dormi", "Oui, à moitié"], bonne: 0, explication: "« لَمْ يُجْزِهِ؛ لِعَدَمِ الْجَزْمِ » (Ibn Juzayy, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "418-419" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 520–521 (Shamela 21604, pages 519–520) ; témoins : al-Kharashī et al-ʿAdawī (91/600) ; al-Mawwāq (21611/1005) ; ʿUlaysh (21614/649)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-323 */
]);
