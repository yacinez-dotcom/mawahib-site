/* Données — Kitāb al-Ṣiyām, bāb 01 (saw-01) : « بَابٌ يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ » — partie 3 — v1.3
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : saw-01-03 (ce qui rend le jeûne valable : le mois, l'intention, et ce dont on s'abstient).
   v1.0 : unité 323 — saw-01-03-01 à -05, celui qui ne sait pas quel mois on est, et l'intention (Mawāhib, t. 2, p. 417–419 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 519–521) (2026-12-26) ; n° 1869 à 1871 ; témoins : al-Kharashī et al-ʿAdawī
          (91/599–600), al-Mawwāq (21611/1003–1005), ʿUlaysh (21614/646–649).
   v1.1 : unité 324 — saw-01-03-06 à -10b, une intention pour plusieurs jours, ce qui la coupe, les règles (Mawāhib, t. 2,
          p. 419–422 ; al-Dardīr / al-Dasūqī, t. 1, p. 521–522) (2026-12-26) ; n° 1872.
   v1.2 : unité 325 — saw-01-03-11 à -14c, la raison, la perte de connaissance, ce dont on s'abstient (Mawāhib, t. 2,
          p. 422–424 ; al-Dardīr / al-Dasūqī, t. 1, p. 522–523) (2026-12-26) ; n° 1873 et 1874.
   v1.3 : unité 326 — saw-01-03-15 à -20, ce qui entre dans le corps, et la synthèse saw-01-03-syn (Mawāhib, t. 2,
          p. 424–427 ; al-Dardīr / al-Dasūqī, t. 1, p. 523–525) (2026-12-26) ; n° 1875 et 1876. Fin de la partie saw-01-03. */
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
  },
  /* FIN-UNITE-323 */
  /* Unité 324 — saw-01-03-06 à -10b : une intention pour tout le mois, ce qui la coupe, les règles */
  {
    id: "saw-01-03-06",
    kitab: "saw", bab: "01", fasl: "03", ordre: 6,
    titre: "Une seule intention suffit pour des jours qui doivent se suivre, comme le ramadan",
    titre_ar: "وَكَفَتْ نِيَّةٌ لِمَا يَجِبُ تَتَابُعُهُ",
    objectif: "Savoir s'il faut former son intention chaque nuit du ramadan.",
    matn: "وَكَفَتْ نِيَّةٌ لِمَا يَجِبُ تَتَابُعُهُ",
    regle_pratique: "Au début du ramadan, décide de jeûner tout le mois : cette seule intention suffit, tant que tu jeûnes sans interruption. La renouveler chaque nuit est recommandé.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Si l'on n'a formé l'intention ni au début du mois ni cette nuit-là, le jour ne compte pas."
    },
    explication: "Trente nuits, trente intentions ? Non. Quand des jours de jeûne doivent se suivre, une seule نِيَّة (niyya) vaut pour tous. On la forme la première nuit, après le coucher du soleil. Pourquoi ? Ces jours forment un tout, un peu comme les unités d'une même prière : on ne refait pas son intention à chacune. C'est le cas du ramadan, pour celui qui est en bonne santé et chez lui. C'est aussi le cas des longs jeûnes d'expiation, et d'un vœu à tenir sans interruption. Tu t'es endormi un soir sans penser au lendemain ? Pas d'inquiétude : l'intention du premier soir tient toujours. Mais c'est un minimum. Y penser chaque nuit reste mieux.",
    aqwal: [
      { auteur: "Avis répandu (al-Ḥaṭṭāb)", avis: "Une seule intention, la première nuit, suffit pour tout ce qui doit être jeûné à la suite.", statut: "mashhur" },
      { auteur: "Mālik, dans un autre récit (par al-Ḥaṭṭāb)", avis: "Il faut une intention chaque nuit. Al-Bayān juge cet avis isolé dans l'école.", statut: "shadh" },
      { auteur: "Al-Qāḍī ʿIyāḍ et ash-Shabībī (par al-Ḥaṭṭāb)", avis: "Renouveler l'intention chaque nuit du ramadan est recommandé.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : une seule suffit pour ce qui doit se suivre, « كَالْعِبَادَةِ الْوَاحِدَةِ », comme une seule adoration (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui est malade ou en voyage n'est pas dans ce cas : voir la fiche 08."
    ],
    divergences: [],
    exemple: "Premier soir du ramadan. Mamadou se dit : « Je jeûne ce mois. » Le douzième soir, épuisé, il s'endort sur le canapé à vingt et une heures, et se réveille à huit heures. Il n'a pensé à rien, ni mangé la nuit. Sa journée de jeûne est valable.",
    erreurs_frequentes: [
      "Croire que sa journée est perdue parce que l'on s'est endormi sans y penser.",
      "Oublier de former l'intention la toute première nuit."
    ],
    termes: [
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." },
      { ar: "تَتَابُع", translit: "tatâbouʿ", def: "Fait de se suivre sans interruption ; ici, enchaîner les jours de jeûne sans en sauter." }
    ],
    quiz: [
      { q: "Tu es chez toi, en bonne santé. Combien d'intentions faut-il, au minimum, pour tout le ramadan ?", choix: ["Aucune", "Une seule, la première nuit", "Trente", "Deux"], bonne: 1, explication: "« يَكْفِي فِيهِ نِيَّةٌ وَاحِدَةٌ فِي أَوَّلِ لَيْلَةٍ » (al-Ḥaṭṭāb)." },
      { q: "Et la renouveler chaque nuit ?", choix: ["C'est interdit", "Cela annule la première", "C'est obligatoire", "C'est recommandé"], bonne: 3, explication: "« يُسْتَحَبُّ تَجْدِيدُ النِّيَّةِ لِكُلِّ يَوْمٍ مِنْ رَمَضَانَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le quinzième soir, Clara s'endort sans penser au jeûne. Elle a jeûné tous les jours jusque-là. Son lendemain compte-t-il ?", choix: ["Oui", "Non, et elle doit expier", "Oui, si elle se réveille avant midi", "Non"], bonne: 0, explication: "« فَكَفَتْ النِّيَّةُ الْوَاحِدَةُ » (al-Dardīr) : celle du premier soir suffit." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "419" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 521 (Shamela 21604, page 520) ; témoins : al-Kharashī et al-ʿAdawī (91/600–601) ; al-Mawwāq (21611/1006) ; ʿUlaysh (21614/650)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-07",
    kitab: "saw", bab: "01", fasl: "03", ordre: 7,
    titre: "Mais non pour des jours que l'on fait se suivre par choix, ni pour un jour fixe",
    titre_ar: "لَا مَسْرُودٍ وَيَوْمٍ مُعَيَّنٍ وَرُوِيَتْ عَلَى الِاكْتِفَاءِ فِيهِمَا",
    objectif: "Savoir quels jeûnes demandent une intention chaque nuit.",
    matn: "لَا مَسْرُودٍ وَيَوْمٍ مُعَيَّنٍ وَرُوِيَتْ عَلَى الِاكْتِفَاءِ فِيهِمَا",
    regle_pratique: "Tu jeûnes plusieurs jours de suite par choix, tu rattrapes des jours de ramadan, ou tu jeûnes tous les lundis ? Forme ton intention chaque nuit : une seule pour l'ensemble ne suffit pas.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Un jour commencé sans intention ne compte pas."
    },
    explication: "Pourquoi une seule intention suffit-elle en ramadan, mais pas ici ? Parce qu'ici, rien ne t'oblige à continuer. Enchaîner des jours par choix s'appelle سَرْدُ الصَّوْمِ (sardou s-sawm). Tu pourrais t'arrêter demain : chaque jour est donc une décision nouvelle. Même chose pour celui qui rattrape cinq jours de ramadan à la suite : il a le droit de les espacer. Même chose pour celui qui jeûne tous les lundis, y compris s'il en a fait le vœu. Le moyen le plus simple ? Se le dire le soir : « Demain, je jeûne. »",
    aqwal: [
      { auteur: "La Mudawwana (par al-Kharashī) ; Ibn al-Qāsim (al-Bayān, par al-Kharashī)", avis: "Il faut une intention chaque nuit.", statut: "non_precise" },
      { auteur: "Mālik, dans al-Mabsūṭ et al-Wāḍiḥa (Ibn Rushd, par al-Ḥaṭṭāb)", avis: "Celui qui a l'habitude d'enchaîner les jours n'a pas besoin d'une intention chaque nuit.", statut: "qawl" },
      { auteur: "Ibn Rushd (par al-Ḥaṭṭāb)", avis: "Pour des jours que l'on peut espacer, une seule intention suffit si l'on a décidé dès le début de les enchaîner. Sinon, il en faut une par jour, et personne ne dit le contraire.", statut: "qawl" },
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "Peut-être Mālik ne pensait-il qu'au cas du vœu.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَا بُدَّ مِنْ تَجْدِيدِ النِّيَّةِ لِكُلِّ لَيْلَةٍ » (al-Dardīr). Il juge faible l'autre lecture de la Mudawwana, que Khalīl signale.",
    tarjih_hattab: "Khalīl dit que la Mudawwana a été transmise de deux façons sur ce point. Al-Ḥaṭṭāb a cherché : il n'a trouvé personne qui le rapporte.",
    tanbihat: [],
    divergences: [],
    exemple: "Leïla rattrape quatre jours de ramadan, du lundi au jeudi. Chaque soir, en réglant son réveil, elle se dit : « Demain, je jeûne. » Le mercredi soir, elle oublie. Au réveil, il est sept heures. Elle ne jeûne pas ce jeudi : elle fera son dernier jour plus tard.",
    erreurs_frequentes: [
      "Croire que l'habitude remplace l'intention.",
      "Traiter le rattrapage comme le ramadan lui-même."
    ],
    termes: [
      { ar: "سَرْدُ الصَّوْمِ", translit: "sardou s-sawm", def: "Enchaîner des jours de jeûne les uns après les autres." },
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." }
    ],
    quiz: [
      { q: "Tu rattrapes trois jours de ramadan à la suite. Quand former ton intention ?", choix: ["Ce n'est pas utile", "Une fois, la première nuit", "Chaque nuit", "Le matin, avant de travailler"], bonne: 2, explication: "« مَنْ أَرَادَ قَضَاءَ رَمَضَانَ مُتَتَابِعًا » (al-Ḥaṭṭāb) : il est cité parmi ceux qui la renouvellent chaque nuit." },
      { q: "Pourquoi le ramadan est-il traité autrement ?", choix: ["Il est plus court", "Ses jours doivent obligatoirement se suivre", "Il a lieu en été", "Il est plus facile"], bonne: 1, explication: "« لِجَوَازِ فِطْرِهِ » (al-Abharī, par al-Mawwāq) : ici, on a le droit de ne pas jeûner ; en ramadan, non." },
      { q: "Mise en situation : Augustin jeûne tous les lundis depuis un an. Ce lundi, il se réveille à huit heures. Il n'y avait pas pensé la veille. Son jeûne serait-il valable ?", choix: ["Non", "Oui, s'il n'a pas mangé", "Oui, grâce à l'habitude", "Oui, si c'est un vœu"], bonne: 0, explication: "« لَا بُدَّ لَهُمَا مِنْ التَّبْيِيتِ فِي كُلِّ لَيْلَةٍ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "419-420" },
    alertes: [
      "Texte : la phrase de Khalīl est mal vocalisée dans Mawāhib : « وَيَوْمٌ مُعِيَّنٌ، وَرُويْتُ » ; lire « وَيَوْمٍ مُعَيَّنٍ وَرُوِيَتْ » (n° 1832).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 521 (Shamela 21604, page 520) ; témoins : al-Kharashī et al-ʿAdawī (91/601) ; al-Mawwāq (21611/1006–1007) ; ʿUlaysh (21614/650)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-08",
    kitab: "saw", bab: "01", fasl: "03", ordre: 8,
    titre: "Ni après une interruption, comme une maladie ou un voyage",
    titre_ar: "لَا إنْ انْقَطَعَ تَتَابُعُهُ بِكَمَرَضٍ أَوْ سَفَرٍ",
    objectif: "Savoir quand refaire son intention au milieu du ramadan.",
    matn: "لَا إنْ انْقَطَعَ تَتَابُعُهُ بِكَمَرَضٍ أَوْ سَفَرٍ",
    regle_pratique: "Une maladie, un voyage ou les règles ont coupé ton ramadan ? L'intention du premier soir ne suffit plus. Si tu jeûnes malade ou en voyage, forme-la chaque nuit. Quand tout est fini, forme-la de nouveau pour le reste du mois.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Les jours commencés sans nouvelle intention ne comptent pas."
    },
    explication: "L'intention du premier soir est comme un fil tendu sur tout le mois. Certaines choses le coupent. La maladie et le voyage, d'abord : on a alors le droit de ne pas jeûner. Les jours ne doivent plus se suivre, et chaque jour redevient un choix. Même si tu jeûnes quand même, il te faut donc une نِيَّة (niyya) chaque nuit. Les règles et l'accouchement, ensuite. La perte de connaissance aussi. Une fois rentré, guérie ou purifiée, combien d'intentions ? Une seule, pour tout ce qui reste.",
    aqwal: [
      { auteur: "Mālik, dans al-ʿUtbiyya (par al-Ḥaṭṭāb)", avis: "Celui qui jeûne le ramadan en voyage forme son intention chaque nuit.", statut: "non_precise" },
      { auteur: "Mālik, dans al-Mabsūṭ (par al-Ḥaṭṭāb)", avis: "S'il continue de jeûner en voyage, la première intention lui suffit.", statut: "qawl" },
      { auteur: "Avis répandu (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "Celui qui a cessé de jeûner pour une maladie, des règles, un voyage ou par oubli renouvelle son intention.", statut: "mashhur" }
    ],
    muatamad: "Confirmé : il faut la renouveler, « وَلَوْ اسْتَمَرَّ صَائِمًا », même si l'on a continué de jeûner (al-Dardīr) ; « وَهَذَا هُوَ الْمُعْتَمَدُ » (al-Dasūqī).",
    tarjih_hattab: "Celui qui rompt son jeûne exprès, sans excuse, doit lui aussi refaire son intention.",
    tanbihat: [
      "Tu tombes malade ou tu pars au milieu de la journée : ton intention tient pour ce jour-là. C'est à partir de la nuit suivante qu'il faut la refaire (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Tu as mangé par oubli en pleine journée. Chez al-Ḥaṭṭāb, qui suit at-Tawḍīḥ, il faut refaire l'intention. Al-Dasūqī et al-ʿAdawī retiennent que non : le fil n'est pas coupé. Il l'est, en revanche, si l'on a décidé la nuit de ne pas jeûner, même par oubli.",
      "Quelqu'un t'a forcé à manger : les savants hésitent entre le cas de l'oubli (al-Lakhmī) et celui de la maladie (Ibn Yūnus)."
    ],
    exemple: "Aminata a ses règles du dixième au quinzième jour. Le soir du quinzième, elles sont finies. Elle se dit : « Je jeûne le reste du mois. » C'est suffisant. Son mari Vincent, lui, part trois jours en déplacement, et continue de jeûner : pendant ces trois jours, il forme son intention chaque soir.",
    erreurs_frequentes: [
      "Reprendre le jeûne après ses règles sans y penser la veille.",
      "Croire qu'en voyage, l'intention du début du mois suffit encore."
    ],
    termes: [
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." },
      { ar: "حَيْض", translit: "ḥayd", def: "Règles, menstrues." }
    ],
    quiz: [
      { q: "Tu as été malade trois jours, sans jeûner. Tu es guéri. Que fais-tu avant de reprendre ?", choix: ["Une nouvelle intention, chaque heure", "Une nouvelle intention, pour le reste du mois", "Rien, celle du début suffit", "Une expiation"], bonne: 1, explication: "« يَكْتَفِي بِنِيَّةٍ وَاحِدَةٍ لِجَمِيعِ مَا بَقِيَ » (al-Dasūqī)." },
      { q: "Mise en situation : Basile voyage pendant une semaine de ramadan, et choisit de jeûner. Quand forme-t-il son intention ?", choix: ["Chaque nuit", "Jamais", "Une fois pour la semaine", "Au retour"], bonne: 0, explication: "« بَلْ لَا بُدَّ مِنْ التَّبْيِيتِ كُلَّ لَيْلَةٍ » (al-Dardīr)." },
      { q: "Tu tombes malade à midi, et tu tiens jusqu'au soir. Ce jour est-il valable ?", choix: ["Seulement si tu manges un peu", "Oui", "Seulement si tu refais l'intention à midi", "Non"], bonne: 1, explication: "Al-Ḥaṭṭāb : la maladie survenue dans la journée ne coupe pas l'intention de ce jour-là." },
      { q: "Des règles finies le quinzième soir : que faut-il pour jeûner le lendemain ?", choix: ["Rien de plus", "Attendre deux jours", "L'accord d'un savant", "Une nouvelle intention"], bonne: 3, explication: "« فَلَا تَكْفِي النِّيَّةُ الْأُولَى » (al-Dardīr) : al-Dardīr cite les règles parmi ces interruptions." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "420-421" },
    alertes: [
      "Texte : « بِمَرَضٍ » dans Mawāhib, « بِكَمَرَضٍ » ailleurs : « comme une maladie », ce qui ouvre la règle aux cas semblables (n° 1833).",
      "Texte : Mawāhib (569/971) cite deux fois la même phrase d'at-Talqīn, d'abord avec « أَوْ لَا يَنْقَطِعُ اسْتِدَامَتُهَا », puis avec « وَلَا يُقْطَعُ اسْتِدَامَتُهَا ». La seconde forme convient au sens : l'intention du jour en cours n'est pas coupée (n° 1872).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 521 (Shamela 21604, page 520) ; témoins : al-Kharashī et al-ʿAdawī (91/601) ; al-Mawwāq (21611/1007–1008) ; ʿUlaysh (21614/650–651)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-09",
    kitab: "saw", bab: "01", fasl: "03", ordre: 9,
    titre: "Les règles empêchent de jeûner",
    titre_ar: "وَبِنَقَاءٍ",
    objectif: "Savoir que l'on ne jeûne pas pendant ses règles.",
    matn: "وَبِنَقَاءٍ",
    regle_pratique: "Pendant tes règles, ou tant que tu saignes après un accouchement, ne jeûne pas : ce jeûne ne serait pas valable. Tu rattraperas ces jours plus tard.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Pendant ces jours, le jeûne n'est ni obligatoire ni valable. On les rattrape."
    },
    explication: "Khalīl n'emploie qu'un mot : نَقَاء (naqâ'), l'absence de sang. Pour qu'un jour de jeûne compte, il faut qu'il soit sans sang du début à la fin : ni celui des règles, le حَيْض (ḥayd), ni celui qui suit un accouchement, le نِفَاس (nifâs). Si les règles arrivent à seize heures, ce jour ne compte donc pas. Et si elles se terminent à seize heures ? Lui non plus. Dans ce cas, inutile de s'abstenir jusqu'au soir : Mālik dit qu'elle mange le reste de la journée. Rien de tout cela n'est une faute. Elle n'était pas obligée de jeûner. Elle rattrape, et c'est tout.",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "L'absence de sang, toute la journée, est une condition du jeûne. Tous sont d'accord là-dessus.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Le jeûne ne leur est pas obligatoire, et il n'est pas valable ; mais le rattrapage est obligatoire.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est une condition pour que le jeûne soit valable, et aussi pour qu'il soit obligatoire, « شَرْطُ وُجُوبٍ أَيْضًا » (al-Dardīr).",
    tarjih_hattab: "Un commentateur avait écrit que, pour la plupart des savants, ce n'est pas une condition de validité. Al-Ḥaṭṭāb le corrige : personne ne conteste que c'en est une.",
    tanbihat: [],
    divergences: [
      "Al-Dasūqī préfère parler d'un empêchement plutôt que d'une condition. En pratique, rien ne change."
    ],
    exemple: "Dix-sept heures, un jour de ramadan. Judith découvre que ses règles ont commencé. Elle boit un verre d'eau. Elle note la date dans son téléphone : un jour à rattraper. Sa fille lui demande si c'est grave. « Pas du tout, c'est prévu. »",
    erreurs_frequentes: [
      "Continuer de jeûner pendant ses règles, par scrupule.",
      "S'interdire de manger le reste du jour, une fois les règles arrivées ou finies.",
      "Oublier de noter les jours à rattraper."
    ],
    termes: [
      { ar: "نَقَاء", translit: "naqâ'", def: "Netteté : jours où la femme ne voit pas de sang." },
      { ar: "حَيْض", translit: "ḥayd", def: "Règles, menstrues." },
      { ar: "نِفَاس", translit: "nifâs", def: "Lochies : sang qui suit l'accouchement." }
    ],
    quiz: [
      { q: "Une femme a ses règles pendant le ramadan. Que fait-elle ?", choix: ["Elle ne jeûne pas, et ne rattrape pas", "Elle jeûne sans rattraper", "Elle ne jeûne pas, et rattrape", "Elle jeûne, et rattrape"], bonne: 2, explication: "« لَكِنْ الْقَضَاءُ وَاجِبٌ عَلَيْهِمَا » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Ses règles se terminent à midi. Doit-elle s'abstenir jusqu'au soir ?", choix: ["Seulement si elle s'est lavée", "Non, elle peut manger", "Oui, c'est obligatoire", "Oui, et ce jour compte"], bonne: 1, explication: "« فَلْتُفْطِرْ بَقِيَّةَ يَوْمِهَا » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : les règles d'Oumou commencent dix minutes avant le coucher du soleil. Ce jour compte-t-il ?", choix: ["Oui, si elle n'a pas mangé", "Oui, il ne restait que dix minutes", "Non, elle le rattrape", "Oui, à moitié"], bonne: 2, explication: "« يُرِيدُ فِي جَمِيعِ النَّهَارِ » (al-Ḥaṭṭāb) : il faut toute la journée sans sang." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "421" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 521 (Shamela 21604, page 520) ; témoins : al-Kharashī et al-ʿAdawī (91/601) ; al-Mawwāq (21611/1008) ; ʿUlaysh (21614/651)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-10",
    kitab: "saw", bab: "01", fasl: "03", ordre: 10,
    titre: "Elles finissent juste avant l'aube : on doit jeûner ce jour-là",
    titre_ar: "وَوَجَبَ إنْ طَهُرَتْ قَبْلَ الْفَجْرِ وَإِنْ لَحْظَةً",
    objectif: "Savoir si l'on jeûne quand les règles finissent avant l'aube.",
    matn: "وَوَجَبَ إنْ طَهُرَتْ قَبْلَ الْفَجْرِ وَإِنْ لَحْظَةً",
    regle_pratique: "Tes règles se terminent avant l'aube, même d'un instant ? Jeûne ce jour-là : c'est obligatoire. Décide de jeûner avant l'aube ; tu pourras te laver après.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Ce jour est dû comme les autres jours du ramadan."
    },
    explication: "Il est cinq heures. L'aube est à cinq heures cinq. Elle voit que ses règles sont finies. A-t-elle le temps de se laver ? Non. Peu importe. Pour la prière, il faut le غُسْل (ghousl), les ablutions majeures. Pour le jeûne, non. Il suffit que le sang se soit arrêté, et qu'elle ait décidé de jeûner. Elle se lavera après l'aube, pour prier. Certaines femmes ont l'habitude d'attendre un signe précis avant de se dire purifiées. Ici, elles n'attendent pas : le premier signe de fin suffit.",
    aqwal: [
      { auteur: "Avis répandu (al-Ḥaṭṭāb)", avis: "Elle doit jeûner, même si ses règles finissent un instant avant l'aube.", statut: "mashhur" },
      { auteur: "Ibn al-Mājishūn (par al-Ḥaṭṭāb)", avis: "S'il ne restait pas assez de temps pour se laver, ce jour ne compte pas.", statut: "qawl" },
      { auteur: "Muḥammad ibn Maslama (par al-Ḥaṭṭāb)", avis: "Elle jeûne, et elle rattrape.", statut: "qawl" }
    ],
    muatamad: "Confirmé : dès qu'elle voit un signe de fin avant l'aube, elle doit jeûner. Même si ce signe apparaît au moment de l'aube, son jeûne est valable si elle en forme l'intention aussitôt : « صَحَّ صَوْمُهَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Son jeûne est valable même si elle ne s'est pas lavée du tout (al-Dasūqī). Mais elle ne peut pas prier dans cet état : elle se lave donc sans tarder."
    ],
    exemple: "Fatou se réveille un quart d'heure avant l'aube. Ses règles sont finies. Elle mange deux dattes, se dit : « Je jeûne aujourd'hui », et boit un verre d'eau. L'aube arrive. Alors elle se lave, puis elle prie.",
    erreurs_frequentes: [
      "Ne pas jeûner, parce que l'on n'a pas eu le temps de se laver.",
      "Oublier de former son intention avant l'aube.",
      "Repousser le lavage, et manquer la prière de l'aube."
    ],
    termes: [
      { ar: "غُسْل", translit: "ghousl", def: "Lavage majeur : purification de tout le corps, distincte des ablutions." },
      { ar: "جُفُوف", translit: "joufoûf", def: "Sécheresse : signe de la fin des règles ; le linge introduit dans le sexe ressort sans sang, sans jaunâtre ni trouble." }
    ],
    quiz: [
      { q: "Tes règles finissent cinq minutes avant l'aube. Que fais-tu ce jour-là ?", choix: ["Tu manges", "Tu jeûnes jusqu'à midi", "Tu attends le lendemain", "Tu jeûnes"], bonne: 3, explication: "« وَإِنْ كَانَ ذَلِكَ بِلَحْظَةٍ » (al-Kharashī) : même un instant suffit." },
      { q: "Tu n'as pas eu le temps de te laver avant l'aube. Ton jeûne compte-t-il ?", choix: ["Non, et tu expies", "Oui, si tu le rattrapes", "Oui", "Non"], bonne: 2, explication: "« الطَّهَارَةَ لَيْسَتْ شَرْطًا فِي الصَّوْمِ » (al-Dasūqī)." },
      { q: "Mise en situation : les règles de Sabrina finissent à quatre heures. Elle le voit, et se rendort sans décider de jeûner. Elle se réveille après l'aube. Ce jour compte-t-il ?", choix: ["Oui, car elle dormait", "Oui", "Oui, si elle s'était lavée", "Non, il manque l'intention"], bonne: 3, explication: "Voir les fiches 05 et 08 : après des règles, il faut une nouvelle intention, avant l'aube." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "421-422" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 521–522 (Shamela 21604, pages 520–521) ; témoins : al-Kharashī et al-ʿAdawī (91/601) ; al-Mawwāq (21611/1008) ; ʿUlaysh (21614/651)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-10b",
    kitab: "saw", bab: "01", fasl: "03", ordre: 10,
    titre: "Avant ou après l'aube ? Dans le doute, elle jeûne et rattrape",
    titre_ar: "وَمَعَ الْقَضَاءِ إنْ شَكَّتْ",
    objectif: "Savoir quoi faire quand on ne sait pas si les règles ont fini avant ou après l'aube.",
    matn: "وَمَعَ الْقَضَاءِ إنْ شَكَّتْ",
    regle_pratique: "Tu te réveilles après l'aube, tes règles sont finies, et tu ne sais pas depuis quand ? Abstiens-toi jusqu'au soir, et rattrape aussi ce jour.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si elle ne s'abstient pas, il semble qu'elle n'ait pas à expier (al-Dasūqī)."
    },
    explication: "Sept heures du matin. Plus de sang. Mais quand s'est-il arrêté ? À quatre heures ? À six ? Impossible à dire. L'école lui demande deux choses, et chacune répond à une possibilité. Le sang s'est peut-être arrêté avant l'aube : alors ce jour était dû, et elle s'abstient jusqu'au soir. Il s'est peut-être arrêté après : alors ce jour ne vaut rien, et elle le rattrape. Mālik résume : une obligation ne disparaît pas sans certitude. Et si elle sait que c'était après l'aube ? Là, il n'y a pas de doute : elle peut manger, et elle rattrape (fiche 09).",
    aqwal: [
      { auteur: "Mālik, dans la Mudawwana (par al-Mawwāq)", avis: "Elle jeûne ce jour, et elle le rattrape.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَوَجَبَ عَلَيْهَا الصَّوْمُ مَعَ الْقَضَاءِ », les deux sont obligatoires (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "La prière, c'est différent. Elle ne sait pas si le sang s'est arrêté avant la fin du temps de la prière de la nuit ? Elle n'a pas à la rattraper. Pour la prière, l'heure est passée ; pour le jeûne, la journée est encore là (al-Dasūqī et ʿUlaysh)."
    ],
    exemple: "Élodie se réveille à sept heures. La veille, à minuit, elle saignait encore. Ce matin, plus rien. Elle ne peut pas savoir. Elle ne mange pas jusqu'au soir, et note : « Un jour à rattraper. » Le lendemain, tout est clair : elle jeûne normalement.",
    erreurs_frequentes: [
      "Manger, en se disant : « De toute façon, je rattraperai. »",
      "Ne pas rattraper, parce que l'on s'est abstenue jusqu'au soir."
    ],
    termes: [
      { ar: "حَيْض", translit: "ḥayd", def: "Règles, menstrues." },
      { ar: "شَكّ", translit: "chakk", def: "Doute : les deux possibilités se valent." }
    ],
    quiz: [
      { q: "Tu te réveilles après l'aube. Tes règles ont fini dans la nuit ou au matin, tu l'ignores. Que fais-tu ?", choix: ["Tu t'abstiens, et tu rattrapes", "Tu manges, sans rattraper", "Tu manges, et tu rattrapes", "Tu t'abstiens, sans rattraper"], bonne: 0, explication: "« فَلْتَصُمْ يَوْمَهَا ذَلِكَ وَتَقْضِيهِ » (Mālik, par al-Mawwāq)." },
      { q: "Pourquoi rattraper, puisqu'elle s'est abstenue ?", choix: ["Elle a oublié de se laver", "C'est une punition", "Le sang s'est peut-être arrêté après l'aube", "Elle a mal dormi"], bonne: 2, explication: "« وَالْقَضَاءُ لِاحْتِمَالِهِ بَعْدَهُ » (al-Dasūqī)." },
      { q: "Mise en situation : Maïssa est certaine que ses règles ont fini à neuf heures du matin. Que fait-elle ?", choix: ["Elle peut manger, et elle rattrape", "Elle s'abstient, et ce jour compte", "Elle ne rattrape pas", "Elle s'abstient, et elle expie"], bonne: 0, explication: "« إنْ رَأَتْ الطُّهْرَ بَعْدَ الْفَجْرِ » (Mālik, par al-Mawwāq) : il n'y a pas de doute, voir la fiche 09." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "421-422" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. Les pages indiquées sont celles des segments voisins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 522 (Shamela 21604, page 521) ; témoins : al-Kharashī et al-ʿAdawī (91/601) ; al-Mawwāq (21611/1008) ; ʿUlaysh (21614/651)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-324 */
  /* Unité 325 — saw-01-03-11 à -14c : la raison, la perte de connaissance, les rapports, le désir, vomir */
  {
    id: "saw-01-03-11",
    kitab: "saw", bab: "01", fasl: "03", ordre: 11,
    titre: "Il faut avoir sa raison ; celui qui l'a perdue rattrape, même après des années",
    titre_ar: "وَبِعَقْلٍ وَإِنْ جُنَّ وَلَوْ سِنِينَ كَثِيرَةً",
    objectif: "Savoir ce que doit celui qui a perdu la raison, puis l'a retrouvée.",
    matn: "وَبِعَقْلٍ وَإِنْ جُنَّ وَلَوْ سِنِينَ كَثِيرَةً",
    regle_pratique: "Celui qui a perdu la raison ne jeûne pas, et son jeûne ne serait pas valable. S'il la retrouve, il rattrape les ramadans manqués, même après de longues années.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sans la raison, le jeûne n'est ni obligatoire ni valable. Les jours se rattrapent après la guérison."
    },
    explication: "Pour jeûner, il faut savoir ce que l'on fait. Celui que frappe le جُنُون (jounoûn), la perte de la raison, n'est donc pas concerné tant que cela dure. Personne ne lui reproche rien. Mais s'il guérit ? L'école le compare à un malade. Dieu dit dans le Coran que le malade jeûnera « d'autres jours ». Lui aussi, donc. Six mois, deux ans, dix ans : la durée n'y change rien. Et les prières ? Celles-là, il ne les rattrape pas. Mālik fait la même différence que pour la femme qui a ses règles : elle rattrape le jeûne, et non la prière.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Ḥaṭṭāb) ; avis répandu (al-Dasūqī et ʿUlaysh)", avis: "Il rattrape, que les années soient nombreuses ou non, et qu'il ait perdu la raison avant ou après la puberté.", statut: "mashhur" },
      { auteur: "Mālik, selon Ibn Ḥabīb (al-Lakhmī, par al-Ḥaṭṭāb)", avis: "Pour peu d'années, comme cinq, il rattrape. Pour beaucoup, non : dix, par exemple (al-Dasūqī).", statut: "qawl" },
      { auteur: "Certains, sans nom (par al-Ḥaṭṭāb)", avis: "Il ne rattrape que s'il a perdu la raison après la puberté.", statut: "qawl" }
    ],
    muatamad: "Confirmé : il rattrape, « وَلَوْ جُنَّ سِنِينَ كَثِيرَةً » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Il perd la raison une seule journée : on suit alors les règles de la perte de connaissance (fiches 12 et 13), selon al-Dardīr."
    ],
    exemple: "Pendant deux ans, une maladie a privé Théodore de sa raison. Il ne savait plus où il était. Son traitement l'a guéri. Il lui manque deux ramadans. Il en parle à son médecin, puis les rattrape, quelques jours chaque mois.",
    erreurs_frequentes: [
      "Exiger le jeûne d'une personne qui n'a plus sa raison.",
      "Croire qu'il faut aussi rattraper toutes les prières de cette période."
    ],
    termes: [
      { ar: "جُنُون", translit: "jounoûn", def: "Démence : perte de la raison ; celui qui en est atteint n'est pas tenu aux obligations tant qu'elle dure." }
    ],
    quiz: [
      { q: "Une personne a perdu la raison pendant un ramadan, puis elle a guéri. Que fait-elle ?", choix: ["Elle expie", "Elle ne doit rien", "Elle attend dix ans", "Elle rattrape ce ramadan"], bonne: 3, explication: "« يَعْنِي أَنَّ مَنْ جُنَّ فِي رَمَضَانَ فَعَلَيْهِ قَضَاؤُهُ » (al-Ḥaṭṭāb)." },
      { q: "Et ses prières de cette période ?", choix: ["Elle en rattrape la moitié", "Elle paie à la place", "Elle ne les rattrape pas", "Elle les rattrape toutes"], bonne: 2, explication: "« وَلَا يَقْضِي الصَّلَاةَ كَالْحَائِضِ » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : Gildas guérit après douze ans. Que dit l'avis répandu ?", choix: ["Il rattrape cinq ramadans", "Il rattrape les douze ramadans", "Il ne rattrape rien", "Il rattrape un seul ramadan"], bonne: 1, explication: "« وَسَوَاءً كَانَتِ السُّنُونَ كَثِيرَةً، أَوْ قَلِيلَةً » (al-Ḥaṭṭāb) : nombreuses ou non." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "422" },
    alertes: [
      "Texte : le « ص » de Mawāhib commence à « وَإِنْ جُنَّ » ; « وَبِعَقْلٍ » vient d'al-Dardīr et des témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 522 (Shamela 21604, page 521) ; témoins : al-Kharashī et al-ʿAdawī (91/602) ; al-Mawwāq (21611/1009) ; ʿUlaysh (21614/651)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-12",
    kitab: "saw", bab: "01", fasl: "03", ordre: 12,
    titre: "Celui qui perd connaissance presque toute la journée, ou à l'heure de l'aube, la rattrape",
    titre_ar: "أَوْ أُغْمِيَ يَوْمًا أَوْ جُلَّهُ أَوْ أَقَلَّهُ وَلَمْ يَسْلَمْ أَوَّلَهُ فَالْقَضَاءُ",
    objectif: "Savoir quand une perte de connaissance oblige à rattraper le jour.",
    matn: "أَوْ أُغْمِيَ يَوْمًا أَوْ جُلَّهُ أَوْ أَقَلَّهُ وَلَمْ يَسْلَمْ أَوَّلَهُ فَالْقَضَاءُ",
    regle_pratique: "Tu rattrapes ta journée si tu étais sans connaissance à l'heure de l'aube, même un instant, ou si tu l'es resté plus de la moitié du jour.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Dans ces cas, le jour ne compte pas : on le rattrape."
    },
    explication: "L'إِغْمَاء (ighmâ'), l'évanouissement, n'est pas un sommeil. Le dormeur, si on le secoue, se réveille. L'évanoui, non : pour un temps, il n'est plus là. Deux questions suffisent. Où étais-tu à l'aube ? C'est le moment où le jeûne commence, et l'intention doit être là. Évanoui à cet instant : le jour est perdu. Combien de temps cela a-t-il duré ? Plus de la moitié de la journée : le jour est perdu aussi, même si tu étais conscient à l'aube. Et le dormeur ? S'il a décidé la nuit de jeûner, il peut dormir toute la journée : son jeûne compte.",
    aqwal: [
      { auteur: "Avis répandu (aṭ-Ṭirāz, par al-Ḥaṭṭāb)", avis: "Il rattrape s'il était sans connaissance presque tout le jour, ou une petite partie du jour, mais à l'aube.", statut: "mashhur" },
      { auteur: "Mālik et Ibn al-Qāsim, dans la Mudawwana (par al-Mawwāq)", avis: "Évanoui de l'aube au milieu de la matinée, ou presque toute la journée : ce jour ne suffit pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « بَلْ كَانَ وَقْتَ النِّيَّةِ مُغْمًى عَلَيْهِ », s'il était évanoui à l'heure de l'intention, il rattrape ; de même s'il l'a été tout le jour ou la plus grande partie (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Revenu à lui, il n'est pas tenu de s'abstenir jusqu'au soir (Ibn Ḥabīb). Al-Ḥaṭṭāb ne connaît pas d'avis contraire."
    ],
    divergences: [
      "L'ivresse suit les mêmes règles (al-Dardīr). Celui qui s'est enivré rattrape, et n'a pas le droit de manger le reste du jour (al-Kharashī)."
    ],
    exemple: "Quatre heures du matin. Lassana glisse dans l'escalier et perd connaissance. Quand il ouvre les yeux, le soleil est levé, et les secours sont là. On le soigne, il boit. Ce jour ne comptait déjà plus : il le rattrapera, une fois remis.",
    erreurs_frequentes: [
      "Confondre l'évanouissement et le sommeil.",
      "Croire qu'il suffit d'avoir formé son intention la veille, même si l'on était évanoui à l'aube.",
      "Refuser de boire ou de se soigner après un malaise, pour sauver sa journée."
    ],
    termes: [
      { ar: "إِغْمَاء", translit: "ighmâ'", def: "Évanouissement, perte de connaissance." }
    ],
    quiz: [
      { q: "Tu t'évanouis juste avant l'aube, et tu reviens à toi dix minutes après l'aube. Ton jour compte-t-il ?", choix: ["Non, tu le rattrapes", "Oui, c'était très court", "Oui, si tu avais ton intention", "Non, et tu expies"], bonne: 0, explication: "« مَنْ أُغْمِيَ عَلَيْهِ قَبْلَ الْفَجْرِ فَلَمْ يُفِقْ إلَّا بَعْدَهُ لَمْ يُجْزِهِ صَوْمُهُ » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Tu as décidé hier soir de jeûner, et tu dors de l'aube au coucher du soleil. Ton jour compte-t-il ?", choix: ["Non", "Oui", "Seulement la moitié", "Seulement si tu étais malade"], bonne: 1, explication: "« وَالنَّائِمُ مُكَلَّفٌ لَوْ نُبِّهَ انْتَبَهَ » (Ibn Yūnus, par al-Mawwāq) : le dormeur se réveillerait si on l'appelait." },
      { q: "Mise en situation : Capucine perd connaissance à huit heures du matin, et ne revient à elle qu'au coucher du soleil. Son jour compte-t-il ?", choix: ["Non, elle le rattrape", "Oui, elle était consciente à l'aube", "Oui, à moitié", "Oui, si elle n'a rien bu"], bonne: 0, explication: "« لِأَنَّهُ أُغْمِيَ عَلَيْهِ أَكْثَرَ النَّهَارِ » (Mālik, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "422" },
    alertes: [
      "Texte : le « ص » de Mawāhib commence à « أَوْ جُلَّهُ » et s'arrête à « أَوَّلَهُ » ; le reste vient d'al-Dardīr et des témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 522 (Shamela 21604, page 521) ; témoins : al-Kharashī et al-ʿAdawī (91/602) ; al-Mawwāq (21611/1009) ; ʿUlaysh (21614/652)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-13",
    kitab: "saw", bab: "01", fasl: "03", ordre: 13,
    titre: "Mais non celui qui était conscient à l'aube et l'a perdue la moitié du jour",
    titre_ar: "لَا إنْ سَلِمَ وَلَوْ نِصْفَهُ",
    objectif: "Savoir quand une perte de connaissance ne casse pas le jeûne.",
    matn: "لَا إنْ سَلِمَ وَلَوْ نِصْفَهُ",
    regle_pratique: "Tu étais conscient à l'aube, et tu as perdu connaissance dans la journée, la moitié du jour ou moins ? Ton jeûne compte.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Il n'y a rien à rattraper."
    },
    explication: "Dix heures. Un vertige, le noir. On revient à soi une heure plus tard. A-t-on perdu sa journée ? Non. L'aube avait trouvé quelqu'un d'éveillé, avec son intention. Et l'إِغْمَاء (ighmâ'), l'évanouissement, n'a pas duré plus de la moitié du jour. L'école le traite alors comme un somme. Pourquoi cette indulgence ? Parce que cela arrive souvent. Bien sûr, si l'on a fait boire cette personne pendant ou après son malaise, elle a cessé de jeûner. Et si elle se sent mal, elle a le droit de rompre : la santé d'abord.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "Conscient le matin, avec l'intention de jeûner, puis évanoui jusqu'à midi : ce jour suffit.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "Un court évanouissement après l'aube est comme un sommeil. Mais perdre la raison, même peu de temps, n'est pas dans le même cas.", statut: "qawl" },
      { auteur: "Aṭ-Ṭirāz (par al-Ḥaṭṭāb)", avis: "Perdre la raison et perdre connaissance suivent la même règle.", statut: "qawl" }
    ],
    muatamad: "Confirmé : rien à rattraper s'il était conscient à l'aube et s'il l'est resté au moins la moitié du jour, « فَلَا قَضَاءَ فِي الْحَالَتَيْنِ » (al-Dardīr). Pour une seule journée, perdre la raison suit la même règle.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Il s'évanouit pendant la nuit, et revient à lui juste avant l'aube. Doit-il refaire son intention ? Al-Dardīr dit que non. Al-Dasūqī et ʿUlaysh disent que oui, car l'évanouissement l'a effacée."
    ],
    exemple: "Au bureau, vers onze heures, Sidonie s'évanouit. Elle revient à elle au bout de vingt minutes. Personne ne lui a rien fait avaler. Le médecin l'examine : simple fatigue, elle peut continuer. Sa journée de jeûne est valable. S'il lui avait conseillé de boire, elle aurait bu.",
    erreurs_frequentes: [
      "Croire que tout évanouissement casse le jeûne.",
      "Continuer de jeûner après un malaise, contre l'avis du médecin."
    ],
    termes: [
      { ar: "إِغْمَاء", translit: "ighmâ'", def: "Évanouissement, perte de connaissance." }
    ],
    quiz: [
      { q: "Tu t'évanouis une heure, en milieu de matinée, sans rien avaler. Ton jour compte-t-il ?", choix: ["Non, et tu expies", "Oui", "Oui, mais tu le rattrapes", "Non"], bonne: 1, explication: "« فَلَا أَثَرَ لَهُ كَالنَّوْمِ » (Ibn ʿAbd as-Salām, par al-Ḥaṭṭāb) : c'est comme un sommeil." },
      { q: "Mise en situation : Harouna était conscient à l'aube. Il s'évanouit de neuf heures à midi. Que doit-il ?", choix: ["Expier", "Rattraper ce jour", "Jeûner deux jours", "Rien"], bonne: 3, explication: "« فَأَفَاقَ نِصْفَ النَّهَارِ » (la Mudawwana, par al-Mawwāq) : son jour suffit." },
      { q: "Quelle est la première question à se poser après un évanouissement ?", choix: ["Était-ce un vendredi ?", "Avait-il bien dîné ?", "Était-il conscient à l'aube ?", "Avait-il déjà jeûné la veille ?"], bonne: 2, explication: "« بِأَنْ كَانَ وَقْتَ النِّيَّةِ سَالِمًا » (al-Dardīr) : tout dépend d'abord de l'aube." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "422" },
    alertes: [
      "Texte : Mawāhib (569/972) porte « لِقَتْلِهِ », « parce que cela le tue ». Lire sans doute « لِقِلَّتِهِ », « parce que c'est rare » : la phrase d'avant dit que l'évanouissement, lui, est fréquent (n° 1873).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 522 (Shamela 21604, page 521) ; témoins : al-Kharashī et al-ʿAdawī (91/602) ; al-Mawwāq (21611/1009) ; ʿUlaysh (21614/652)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-14",
    kitab: "saw", bab: "01", fasl: "03", ordre: 14,
    titre: "Il faut s'abstenir de rapports",
    titre_ar: "وَبِتَرْكِ جِمَاعٍ",
    objectif: "Savoir que les rapports conjugaux attendent la nuit.",
    matn: "وَبِتَرْكِ جِمَاعٍ",
    regle_pratique: "Quand tu jeûnes, pas de rapports conjugaux entre l'aube et le coucher du soleil : ils cassent le jeûne. La nuit, ils sont permis.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Le jeûne est cassé. Le jour est à rattraper ; l'expiation est traitée dans la partie suivante."
    },
    explication: "Jeûner, c'est s'abstenir. De nourriture, de boisson, et aussi du جِمَاع (jimâʿ), le rapport conjugal. La règle est nette : dès que le rapport a lieu, le jeûne est cassé, même s'il est très bref. Mais elle ne concerne que le jour. Du coucher du soleil à l'aube, le couple est libre. Et s'il n'a pas eu le temps de se laver avant l'aube ? Le jeûne est valable : on se lave ensuite, pour prier. Khalīl range cette abstention parmi les conditions du jeûne. D'autres disent qu'elle en est le cœur même. En pratique, c'est pareil : sans elle, pas de jeûne.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Il est obligatoire de s'abstenir de rapports, même s'ils ne vont pas jusqu'au bout.", statut: "non_precise" },
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "C'est interdit pendant le jeûne, sans aucun désaccord.", statut: "non_precise" },
      { auteur: "Ash-Shāmil (par al-Ḥaṭṭāb)", avis: "S'abstenir est un pilier du jeûne, et non une simple condition.", statut: "qawl" }
    ],
    muatamad: "Confirmé : le rapport casse le jeûne, « وَإِنْ لَمْ يُنْزِلْ », même s'il ne va pas jusqu'au bout (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Le rapport a eu lieu avant l'aube, et le corps en garde des suites après l'aube : il semble qu'on ne doive rien (al-Dasūqī et al-ʿAdawī)."
    ],
    exemple: "Tous les soirs du ramadan, Achille et Khadija ont la nuit devant eux. Un matin, ils se réveillent juste au moment de l'aube, sans s'être lavés. Leur jeûne commence comme prévu. Ils se lavent, puis ils prient.",
    erreurs_frequentes: [
      "Croire que le couple doit rester séparé tout le mois, même la nuit.",
      "Croire que le jeûne n'est pas valable si l'on ne s'est pas lavé avant l'aube."
    ],
    termes: [
      { ar: "جِمَاع", translit: "jimâʿ", def: "Rapport conjugal." },
      { ar: "غُسْل", translit: "ghousl", def: "Lavage majeur : purification de tout le corps, distincte des ablutions." }
    ],
    quiz: [
      { q: "Quand un couple qui jeûne doit-il s'abstenir de rapports ?", choix: ["De l'aube au coucher du soleil", "Seulement le vendredi", "Seulement les dix derniers jours", "Tout le mois, jour et nuit"], bonne: 0, explication: "« إِمْسَاكٌ مِنْ طُلُوعِ الْفَجْرِ الصَّادِقِ لِلْغُرُوبِ » (ash-Shāmil, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Marcelin et sa femme ont eu un rapport pendant la nuit. L'aube arrive, ils ne se sont pas encore lavés. Leur jeûne est-il valable ?", choix: ["Non, et ils expient", "Oui", "Oui, mais ils rattrapent", "Non"], bonne: 1, explication: "« لِأَنَّ الصَّوْمَ يَصِحُّ بِغَيْرِ غُسْلٍ » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "Un rapport très bref, en pleine journée, casse-t-il le jeûne ?", choix: ["Oui", "Seulement s'il va jusqu'au bout", "Non", "Seulement en ramadan"], bonne: 0, explication: "« يَجِبُ الْإِمْسَاكُ عَنْ الْجِمَاعِ وَإِنْ لَمْ يَكُنْ إنْزَالٌ » (al-Lakhmī, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "422-423" },
    alertes: [
      "Choix de rédaction : mots simples et pudiques. Les textes énumèrent des cas particuliers que la fiche ne reprend pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 523 (Shamela 21604, page 522) ; témoins : al-Kharashī et al-ʿAdawī (91/602–603) ; al-Mawwāq (21611/1009–1010) ; ʿUlaysh (21614/652)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-14b",
    kitab: "saw", bab: "01", fasl: "03", ordre: 14,
    titre: "Et de tout ce qui provoque un écoulement de désir",
    titre_ar: "وَإِخْرَاجِ مَنِيٍّ وَمَذْيٍ",
    objectif: "Savoir ce que le désir fait au jeûne.",
    matn: "وَإِخْرَاجِ مَنِيٍّ وَمَذْيٍ",
    regle_pratique: "Quand tu jeûnes, ne cherche pas le plaisir : si un écoulement de désir en résulte, ton jeûne est cassé. Ce qui arrive pendant le sommeil, ou sans aucun plaisir, ne le casse pas.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Un écoulement de désir pendant l'éveil : on rattrape. S'il s'agit de sperme, on expie aussi (al-Dasūqī)."
    },
    explication: "Le désir peut faire sortir deux liquides. Le premier, le مَذْي (madhy), est fin et vient quand le désir s'éveille. Le second, le مَنِيّ (maniyy), sort quand il va jusqu'au bout. Les deux cassent le jeûne, si l'on était éveillé et qu'il y avait du plaisir. Le mot de Khalīl compte : il parle de « faire sortir ». Ce que l'on n'a pas provoqué n'est donc pas visé. Un rêve pendant la sieste ? Le jeûne tient. Un écoulement dû à une maladie, qui revient sans cesse ? Il tient aussi. Et un simple trouble, sans rien qui sorte ? L'avis retenu est que l'on ne doit rien.",
    aqwal: [
      { auteur: "Mālik, selon Ashhab, dans la Mudawwana (par al-Dasūqī)", avis: "Un trouble sans écoulement : rien à rattraper.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Un trouble né d'un contact : il faut rattraper. Ibn ʿAbd as-Salām dit que cet avis est le plus connu.", statut: "mashhur" },
      { auteur: "Les savants de Bagdad (par al-Mawwāq)", avis: "Pour le liquide fin, rattraper est seulement recommandé.", statut: "qawl" }
    ],
    muatamad: "Confirmé pour les deux écoulements. Pour le trouble sans écoulement : rien, « عَلَى الْمُعْتَمَدِ » (al-Dasūqī et ʿUlaysh), même si l'avis contraire est dit « plus connu ».",
    tarjih_hattab: "Un trouble né d'un regard ou d'une pensée, sans écoulement : pour al-Ḥaṭṭāb, il semble que l'on ne doive rien, même si cela a duré. Il s'appuie sur ʿIyāḍ et Ibn Bashīr.",
    tanbihat: [],
    divergences: [
      "Une pensée ou un regard qui n'a pas duré, et le liquide fin sort. Ibn Rushd et al-Dasūqī penchent pour ne rien demander. Al-ʿAdawī demande de rattraper."
    ],
    exemple: "Mathurin fait une sieste pendant le ramadan. Un rêve le réveille : il doit se laver. Il s'inquiète pour son jeûne. Sa femme le rassure : « Tu dormais, tu n'y es pour rien. » Il se lave, et continue de jeûner.",
    erreurs_frequentes: [
      "Croire qu'un rêve pendant la sieste casse le jeûne.",
      "Chercher le plaisir « juste un peu », en pensant que seul le rapport compte."
    ],
    termes: [
      { ar: "مَذْي", translit: "madhy", def: "Liquide fin qui sort quand le désir s'éveille, chez l'homme et la femme." },
      { ar: "مَنِيّ", translit: "maniyy", def: "Sperme (défini au chapitre du ghousl)." },
      { ar: "اِحْتِلَام", translit: "ihtilâm", def: "Émission nocturne : éjaculation pendant le sommeil." }
    ],
    quiz: [
      { q: "Un rêve pendant la sieste oblige un jeûneur à se laver. Son jeûne est-il cassé ?", choix: ["Oui, il rattrape", "Oui, s'il dormait depuis longtemps", "Oui, il expie", "Non"], bonne: 3, explication: "« وَلَا يَفْسُدُ بِالْإِنْزَالِ عَنْ الِاحْتِلَامِ » (al-Lakhmī, par al-Mawwāq)." },
      { q: "Pendant l'éveil, le désir fait sortir le liquide fin (madhy). Que doit le jeûneur ?", choix: ["Rien, dans tous les cas", "Jeûner deux mois", "Rattraper ce jour", "Expier seulement"], bonne: 2, explication: "« فَسَدَ الصَّوْمُ وَوَجَبَ الْقَضَاءُ » (al-Dasūqī)." },
      { q: "Mise en situation : une maladie provoque chez Fabrice un écoulement qui revient sans cesse, sans aucun plaisir. Il jeûne. Que doit-il ?", choix: ["Rien", "Rattraper chaque jour", "Expier", "Ne plus jeûner"], bonne: 0, explication: "« وَلَا أَثَرَ لِلْمُسْتَنْكِحِ مِنْهُ » (ash-Shāmil, par al-Ḥaṭṭāb) : ce qui revient sans cesse est sans effet." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "422-424" },
    alertes: [
      "Texte : dans Mawāhib (569/973–974), la citation d'Ibn Bashīr sur le regard demande l'expiation pour le liquide fin, et le seul rattrapage pour le sperme. Les deux verbes, « أَمْنَى » et « أَمْذَى », ont sans doute été échangés : la même citation dit l'inverse pour la pensée, et al-Mawwāq (21611/1002) rapporte que tous excluent l'expiation pour le liquide fin (n° 1874).",
      "Choix de rédaction : mots simples et pudiques. Voir aussi la fiche saw-01-02-16, sur les gestes de désir.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 523 (Shamela 21604, page 522) ; témoins : al-Kharashī et al-ʿAdawī (91/602–603) ; al-Mawwāq (21611/1002 et 1010) ; ʿUlaysh (21614/652–653)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-14c",
    kitab: "saw", bab: "01", fasl: "03", ordre: 14,
    titre: "Et de se faire vomir",
    titre_ar: "وَقَيْءٍ",
    objectif: "Savoir si vomir casse le jeûne.",
    matn: "وَقَيْءٍ",
    regle_pratique: "Vomir malgré toi ne casse pas ton jeûne, sauf si un peu redescend dans ta gorge. Te faire vomir exprès le casse : tu rattrapes ce jour.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Se faire vomir : on rattrape. Si l'on ravale exprès, on expie aussi."
    },
    explication: "Un virage de trop, et l'estomac se révolte. Le jeûne est-il perdu ? Non. Le قَيْء (qay'), le vomissement, est sorti sans demander ton avis. C'est comme un rêve : tu n'y es pour rien. Rince-toi la bouche, recrache bien, et continue. En revanche, celui qui provoque le vomissement en est responsable. Et il prend un risque : un peu peut redescendre. Son jeûne est cassé, même si rien n'est redescendu. Même règle pour un jeûne que l'on fait en plus. Il reste un cas : tu vomis malgré toi, et une partie redescend. Si c'est sans le vouloir, tu rattrapes. Si tu l'avales exprès, tu expies aussi.",
    aqwal: [
      { auteur: "Mālik, dans la Mudawwana (par al-Mawwāq)", avis: "Vomir malgré soi : rien. Se faire vomir : on rattrape.", statut: "non_precise" },
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "Il s'est fait vomir sans raison, et un peu est redescendu : il expie.", statut: "non_precise" },
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "D'après ce que disent Mālik et ses élèves, il n'expie pas.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنْ اسْتَدْعَاهُ فَالْقَضَاءُ دُونَ الْكَفَّارَةِ », s'il l'a provoqué, il rattrape sans expier ; il expie si un peu est redescendu, même sans le vouloir (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "En voiture, sur une route de montagne, Bakary est pris de nausées. Il vomit au bord du chemin. Il se rince la bouche, recrache, et se demande s'il doit continuer. Oui, s'il s'en sent capable. S'il se sent faible ou malade, il rompt son jeûne, et rattrapera.",
    erreurs_frequentes: [
      "Croire que tout vomissement casse le jeûne.",
      "S'obliger à tenir alors que l'on est vraiment malade."
    ],
    termes: [
      { ar: "قَيْء", translit: "qay'", def: "Vomissure ; selon al-Dardīr, la nourriture qui ressort après s'être fixée dans l'estomac." },
      { ar: "كَفَّارَة", translit: "kaffâra", def: "Expiation : acte imposé pour réparer certaines fautes, comme nourrir des pauvres ou jeûner." }
    ],
    quiz: [
      { q: "Tu vomis malgré toi, et rien ne redescend. Ton jeûne est-il cassé ?", choix: ["Seulement s'il est tôt", "Oui, tu rattrapes", "Non", "Oui, tu expies"], bonne: 2, explication: "« مَنْ ذَرَعَهُ الْقَيْءُ فِي رَمَضَانَ فَلَا شَيْءَ عَلَيْهِ » (Mālik, par al-Mawwāq)." },
      { q: "Et celui qui l'a provoqué ?", choix: ["Il ne doit rien", "Il rattrape ce jour", "Il recommence le mois", "Il jeûne deux mois"], bonne: 1, explication: "« وَإِنْ تَقَيَّأَ فَعَلَيْهِ الْقَضَاءُ » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : Gontran vomit malgré lui, et un peu redescend sans qu'il puisse l'empêcher. Que doit-il ?", choix: ["Rien", "Deux jours", "Rattraper et expier", "Rattraper ce jour"], bonne: 3, explication: "« إلَّا أَنْ يَرْجِعَ مِنْهُ شَيْءٌ فَالْقَضَاءُ فَقَطْ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "422-423" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 523 (Shamela 21604, page 522) ; témoins : al-Kharashī et al-ʿAdawī (91/602) ; al-Mawwāq (21611/1010–1011) ; ʿUlaysh (21614/653)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-325 */
  /* Unité 326 — saw-01-03-15 à -20 et synthèse : ce qui entre dans le corps */
  {
    id: "saw-01-03-15",
    kitab: "saw", bab: "01", fasl: "03", ordre: 15,
    titre: "Rien ne doit atteindre l'estomac, nourriture ou autre chose",
    titre_ar: "وَإِيصَالِ مُتَحَلِّلٍ أَوْ غَيْرِهِ عَلَى الْمُخْتَارِ لِمَعِدَةٍ",
    objectif: "Savoir que rien ne doit atteindre l'estomac.",
    matn: "وَإِيصَالِ مُتَحَلِّلٍ أَوْ غَيْرِهِ عَلَى الْمُخْتَارِ لِمَعِدَةٍ",
    regle_pratique: "Quand tu jeûnes, n'avale rien : ni nourriture, ni boisson, ni même un objet comme une pièce ou un caillou. Les petits restes coincés entre les dents ne cassent pas le jeûne.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "On rattrape le jour, même si c'était par distraction. Si l'on a avalé exprès, il y a aussi une expiation."
    },
    explication: "Boire et manger cassent le jeûne : personne n'en doute. Mais une pièce de monnaie ? Elle ne nourrit pas. Ibn al-Qāsim en tirait une règle souple. Al-Lakhmī n'était pas d'accord : un caillou occupe l'estomac, la مَعِدَة (maʿida), et trompe un peu la faim. Khalīl le suit. Tout ce qui arrive là par la bouche compte donc. Une seule exception : ce qui restait entre les dents. On a mis cette nourriture dans sa bouche la nuit, à une heure où c'était permis. Si un fragment descend dans la journée, le jeûne tient.",
    aqwal: [
      { auteur: "Ibn al-Mājishūn ; choisi par al-Lakhmī, et préféré par Ibn Yūnus (par al-Ḥaṭṭāb)", avis: "Un caillou ou une pièce compte comme de la nourriture : rattrapage si c'est par distraction, expiation en plus si c'est exprès.", statut: "rajih" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Rien, sauf si c'est exprès : dans ce cas, on rattrape.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « كَدِرْهَمٍ مِنْ مَنْفَذٍ عَالٍ », une pièce, par exemple, quand elle arrive par le haut du corps (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Un reste coincé entre les dents, avalé exprès : Ibn al-Mājishūn ne demande rien. Ibn Rushd trouve cela difficile à admettre."
    ],
    divergences: [
      "Al-Dardīr et ʿUlaysh suivent pourtant la règle souple : même avalé exprès, ce reste ne casse pas le jeûne.",
      "Un remède posé sur une plaie profonde du ventre ne casse pas le jeûne : il n'arrive pas là où vont la nourriture et la boisson (Ibn al-Qāsim, par al-Mawwāq)."
    ],
    exemple: "Vers dix heures, Alassane sent sous sa langue un grain de riz de la nuit. Avant qu'il y pense, le grain est avalé. Il continue de jeûner. Son petit frère, lui, a avalé une bille en jouant. Il ne jeûne pas, il est trop jeune ; mais on appelle tout de suite le médecin.",
    erreurs_frequentes: [
      "Croire que seul ce qui nourrit casse le jeûne.",
      "Se tourmenter pour un reste minuscule entre deux dents."
    ],
    termes: [
      { ar: "مَعِدَة", translit: "maʿida", def: "Estomac." }
    ],
    quiz: [
      { q: "Tu avales une pièce de monnaie par distraction, en ramadan. Que dois-tu, selon l'avis que suit Khalīl ?", choix: ["Rien, elle ne nourrit pas", "Rattraper ce jour", "Expier", "Jeûner deux mois"], bonne: 1, explication: "« فَعَلَيْهِ فِي السَّهْوِ الْقَضَاءُ » (Ibn al-Mājishūn, par al-Dasūqī)." },
      { q: "Un reste de la nuit, coincé entre tes dents, descend dans ta gorge à neuf heures. Ton jeûne est-il cassé ?", choix: ["Oui, tu rattrapes", "Oui, tu expies", "Oui, sauf si c'est du riz", "Non"], bonne: 3, explication: "« لَمْ يَجِبْ عَلَيْهِ قَضَاءٌ » (al-Ḥaṭṭāb) : on ne rattrape pas." },
      { q: "Mise en situation : Dorine se dit qu'un caillou n'est pas de la nourriture, et en avale un exprès pour tenir. Que dit l'avis suivi par Khalīl ?", choix: ["Son jeûne est cassé", "C'est seulement déconseillé", "Son jeûne tient", "C'est une bonne idée"], bonne: 0, explication: "« أَنَّ لِلْحَصَاةِ وَالدِّرْهَمِ حُكْمَ الطَّعَامِ » (Ibn al-Mājishūn, par al-Dasūqī) : cela compte comme de la nourriture." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "424" },
    alertes: [
      "Texte : « لِمَعِدَتِهِ » dans Mawāhib, « لِمَعِدَةٍ » ailleurs ; même sens (n° 1834).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 523–524 (Shamela 21604, pages 522–523) ; témoins : al-Kharashī et al-ʿAdawī (91/603) ; al-Mawwāq (21611/1011) ; ʿUlaysh (21614/653)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-16",
    kitab: "saw", bab: "01", fasl: "03", ordre: 16,
    titre: "Même par un lavement liquide",
    titre_ar: "بِحُقْنَةٍ بِمَائِعٍ",
    objectif: "Savoir si un lavement casse le jeûne.",
    matn: "بِحُقْنَةٍ بِمَائِعٍ",
    regle_pratique: "Un lavement liquide casse le jeûne : fais-le la nuit si tu le peux. Si tu en as vraiment besoin dans la journée, soigne-toi, et rattrape ce jour. Un remède solide ne casse pas le jeûne.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "On rattrape le jour, sans expier."
    },
    explication: "Le حُقْنَة (houqna), le lavement, est un remède liquide que l'on introduit par le bas. Il ne passe pas par la bouche. Casse-t-il quand même le jeûne ? L'avis répandu dit oui. Sanad, cité par al-Kharashī, explique pourquoi : une fois dans les intestins, le corps peut en tirer profit, un peu comme de la nourriture. Al-Lakhmī pensait le contraire, et trouvait son avis meilleur. Et les remèdes solides ? Là, tous s'accordent : ils ne cassent rien, même enduits d'huile. Que faire quand on est malade ? Ne pas attendre par scrupule. Pour celui qui en a vraiment besoin, le lavement n'est pas interdit, dit al-Ḥaṭṭāb.",
    aqwal: [
      { auteur: "Avis répandu (al-Dasūqī et al-Kharashī)", avis: "Un lavement liquide oblige à rattraper.", statut: "mashhur" },
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Il vaut mieux dire qu'il ne casse pas le jeûne : il n'atteint pas l'estomac.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (par al-Dasūqī)", avis: "Rattraper est seulement recommandé.", statut: "qawl" },
      { auteur: "La Mudawwana (par al-Ḥaṭṭāb)", avis: "C'est déconseillé au jeûneur. Si le liquide arrive à l'intérieur, il rattrape sans expier. Avec un remède solide, il ne doit rien.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : un lavement liquide casse le jeûne ; « وَاحْتُرِزَ بِالْمَائِعِ عَنْ الْحُقْنَةِ بِالْجَامِدِ فَلَا قَضَاءَ », un remède solide, non (al-Dardīr).",
    tarjih_hattab: "Celui qui en a vraiment besoin peut le faire : ce n'est pas interdit pour lui. Et même fait exprès, il n'entraîne pas d'expiation.",
    tanbihat: [
      "Abū l-Ḥasan distingue trois cas : on sait que le liquide arrivera à l'intérieur, c'est interdit ; on sait que non, c'est permis ; on l'ignore, c'est déconseillé."
    ],
    divergences: [],
    exemple: "Le médecin de Coralie lui prescrit un lavement. « Est-ce que cela peut attendre ce soir ? » demande-t-elle. « Oui. » Elle le fait après le coucher du soleil, et n'a rien à rattraper. Une autre fois, c'est urgent : elle le fait à midi, et note un jour à rattraper.",
    erreurs_frequentes: [
      "Refuser un soin nécessaire pour ne pas perdre sa journée.",
      "Croire que l'on doit expier."
    ],
    termes: [
      { ar: "حُقْنَة", translit: "houqna", def: "Lavement : remède introduit par l'anus." }
    ],
    quiz: [
      { q: "Un lavement liquide, en plein jour de ramadan : que doit-on, selon l'avis répandu ?", choix: ["Expier seulement", "Rien", "Rattraper et expier", "Rattraper ce jour"], bonne: 3, explication: "« فَلْيَقْضِ وَلَا يُكَفِّرْ » (la Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Et un remède solide, introduit de la même façon ?", choix: ["Rien", "Expier", "Rattraper", "Rattraper deux jours"], bonne: 0, explication: "« وَأَمَّا غَيْرُ الْمَائِعَاتِ فَلَا خِلَافَ فِيهَا » (al-Ḥaṭṭāb) : personne n'en discute." },
      { q: "Mise en situation : Mounir a besoin d'un lavement tout de suite, dit son médecin. Il jeûne. Que fait-il ?", choix: ["Il attend la fin du mois", "Il se soigne, puis expie", "Il attend la nuit, quoi qu'il arrive", "Il se soigne, puis rattrape ce jour"], bonne: 3, explication: "« وَأَمَّا مَنِ اضْطُرَّ لَهَا فَلَا يُحَرَّمُ عَلَيْهِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "424-425" },
    alertes: [
      "Les textes parlent des remèdes de leur temps. Ils ne disent rien des piqûres, des perfusions ou des aérosols : la fiche n'en dit rien non plus.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 524 (Shamela 21604, page 523) ; témoins : al-Kharashī et al-ʿAdawī (91/603) ; al-Mawwāq (21611/1011–1012) ; ʿUlaysh (21614/653)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-17",
    kitab: "saw", bab: "01", fasl: "03", ordre: 17,
    titre: "Ni atteindre la gorge",
    titre_ar: "أَوْ حَلْقٍ",
    objectif: "Savoir que la gorge est la limite à ne pas franchir.",
    matn: "أَوْ حَلْقٍ",
    regle_pratique: "Un liquide qui arrive dans ta gorge casse ton jeûne, même si tu le recraches ensuite. Si un objet solide va jusqu'à la gorge et que tu le ressors, ton jeûne tient.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "On rattrape le jour."
    },
    explication: "Où se trouve la frontière ? Pas à l'estomac : plus haut. La bouche est encore dehors : on peut la rincer. La gorge est déjà dedans. Une gorgée qui l'atteint a cassé le jeûne, même si l'on tousse et que tout ressort. Certains voulaient attendre qu'elle descende plus bas : les commentateurs jugent cet avis faible. Pour un objet solide, al-Dardīr est plus souple : tant qu'il n'est pas arrivé à l'estomac, la مَعِدَة (maʿida), on peut encore le ressortir. Et un saignement de nez ? Si le sang passe dans la bouche sans aller à la gorge, il n'y a rien à faire. On crache.",
    aqwal: [
      { auteur: "Al-Dardīr, d'après al-Bisāṭī ; al-ʿAdawī", avis: "Un objet solide arrivé à la gorge, puis ressorti, ne casse pas le jeûne.", statut: "non_precise" },
      { auteur: "At-Talqīn (par al-Ḥaṭṭāb et al-Mawwāq) ; al-Bannānī", avis: "Solide ou liquide, tout ce qui atteint la gorge casse le jeûne.", statut: "qawl" }
    ],
    muatamad: "Confirmé pour les liquides : « فَإِنَّهُ يُفْسِدُ الصَّوْمَ بِمُجَرَّدِ وُصُولِهِ لِلْحَلْقِ », dès qu'ils touchent la gorge (al-Dasūqī). Pour les solides, les commentateurs ne s'accordent pas (voir les divergences).",
    tarjih_hattab: null,
    tanbihat: [
      "Du sang de nez passe dans la bouche, mais ne redescend pas dans la gorge : rien (al-Burzulī)."
    ],
    divergences: [
      "L'objet solide ressorti de la gorge : rien pour al-Dardīr et al-ʿAdawī. Al-Bannānī, cité par al-Dasūqī et ʿUlaysh, soutient l'inverse, d'après at-Talqīn. La règle pratique suit al-Dardīr."
    ],
    exemple: "Sidy boit par réflexe, en sortant du sport. Il s'en rend compte aussitôt, tousse, et recrache presque tout. Trop tard : l'eau avait atteint la gorge. Il s'abstient jusqu'au soir, et rattrapera. Sa sœur a gardé un noyau de datte dans la bouche ; il glisse, elle le rattrape d'un coup de langue. Pour al-Dardīr, son jeûne tient.",
    erreurs_frequentes: [
      "Croire qu'il suffit de tout recracher après avoir bu.",
      "Croire que le sang de nez casse toujours le jeûne."
    ],
    termes: [
      { ar: "مَعِدَة", translit: "maʿida", def: "Estomac." }
    ],
    quiz: [
      { q: "Une gorgée d'eau atteint ta gorge, puis tu la recraches. Ton jeûne est-il cassé ?", choix: ["Oui, tu rattrapes", "Non", "Seulement si tu avais soif", "Non, si tu te rinces la bouche"], bonne: 0, explication: "« سَوَاءٌ رَدَّهُ أَوْ لَا » (al-Dasūqī) : recrachée ou non." },
      { q: "Et un noyau arrivé à la gorge, que tu ressors ?", choix: ["Il faut jeûner deux mois", "Rien, selon al-Dardīr", "Il faut expier", "Il faut refaire tout le mois"], bonne: 1, explication: "« فَإِنْ رَدَّهُ بَعْدَ وُصُولِهِ الْحَلْقَ فَلَا شَيْءَ فِيهِ » (al-Dardīr)." },
      { q: "Mise en situation : Blandine saigne du nez. Du sang passe dans sa bouche. Elle le crache avant qu'il n'aille à la gorge. Que doit-elle ?", choix: ["Expier", "Rattraper ce jour", "S'arrêter de jeûner", "Rien"], bonne: 3, explication: "« وَلَمْ يَرْجِعْ إِلَى حَلْقِهِ فَلَا شَيْءَ عَلَيْهِ » (al-Burzulī, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "425" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 524 (Shamela 21604, page 523) ; témoins : al-Kharashī et al-ʿAdawī (91/603) ; al-Mawwāq (21611/1011–1013) ; ʿUlaysh (21614/654)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-18",
    kitab: "saw", bab: "01", fasl: "03", ordre: 18,
    titre: "Même en passant par le nez, l'oreille ou l'œil",
    titre_ar: "وَإِنْ مِنْ أَنْفٍ وَأُذُنٍ وَعَيْنٍ",
    objectif: "Savoir ce qu'il en est des gouttes dans le nez, l'oreille ou l'œil.",
    matn: "وَإِنْ مِنْ أَنْفٍ وَأُذُنٍ وَعَيْنٍ",
    regle_pratique: "Mets la nuit tes gouttes pour le nez, les oreilles ou les yeux. Mises de jour, elles cassent le jeûne si elles descendent jusqu'à la gorge. Si tu es sûr qu'elles n'y arrivent pas, il n'y a pas de mal.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Si le produit arrive à la gorge : on continue de jeûner ce jour-là, et on le rattrape, sans expier."
    },
    explication: "La gorge a plusieurs portes. Le nez y mène tout droit : le سَعُوط (saʿoûṭ), le remède que l'on y verse, finit presque toujours par descendre. L'œil et l'oreille aussi, mais plus rarement. Le كُحْل (kouhl), le khôl, peut laisser un goût au fond de la gorge. Comment savoir ? Abū l-Ḥasan donne un conseil malin : essaie un jour où tu ne jeûnes pas. Tu ne sens rien dans la gorge ? Alors, tu peux le faire en jeûnant. Tu sens le goût ? Garde ce remède pour la nuit. Et si ce que tu as mis la nuit descend le jour ? Cela ne compte pas : le geste a été fait à une heure permise.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Ḥaṭṭāb)", avis: "On ne met ni khôl ni huile dans l'oreille, sauf si l'on sait que cela n'arrive pas à la gorge. Si cela y arrive, on finit la journée, et on rattrape sans expier.", statut: "non_precise" },
      { auteur: "Mālik, selon Ashhab (par al-Mawwāq)", avis: "Le khôl est permis : les gens n'étaient pas si stricts sur ces choses.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنْ تَحَقَّقَ عَدَمُ وُصُولِهِ لِلْحَلْقِ مِنْ هَذِهِ الْمَنَافِذِ فَلَا شَيْءَ عَلَيْهِ », si l'on est sûr que rien n'arrive à la gorge, on ne doit rien (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "De l'huile ou du henné sur la tête : si l'on en sent le goût dans la gorge, on rattrape (Ibn Qaddāḥ). Ibn al-Ḥājib rapporte un avis contraire."
    ],
    divergences: [
      "Tu ne sais pas si le produit arrivera à la gorge : c'est déconseillé (al-Dasūqī). Et si le doute reste ensuite, on rattrape (Abū l-Ḥasan, par al-Ḥaṭṭāb).",
      "Le produit mis la nuit, qui descend le jour : rien, dit al-Dardīr. Ibn Hilāl, cité par al-Dasūqī, le permet au début de la nuit seulement ; à la fin de la nuit, il l'interdit.",
      "Tenir de la glace dans la main et en sentir le froid dans la gorge, ou se gratter l'oreille avec un bâtonnet : cela ne casse rien (al-Dardīr ; al-Dasūqī)."
    ],
    exemple: "Zineb a des gouttes pour les yeux, trois fois par jour. Son médecin est d'accord pour qu'elle les mette après le coucher du soleil, puis dans la nuit. Son père, lui, doit en mettre à midi, sans pouvoir attendre. Il a essayé avant le ramadan : il ne sent rien dans la gorge. Il continue donc de jeûner.",
    erreurs_frequentes: [
      "Arrêter un traitement sans en parler à son médecin.",
      "Croire que le khôl mis la nuit casse le jeûne s'il descend le jour."
    ],
    termes: [
      { ar: "سَعُوط", translit: "saʿoûṭ", def: "Remède instillé dans le nez ; l'insistance de l'aspiration n'en est pas un (Ibn Farḥūn)." },
      { ar: "كُحْل", translit: "kouhl", def: "Khôl : fard ou remède que l'on met aux yeux." }
    ],
    quiz: [
      { q: "Tu mets des gouttes dans l'oreille à midi, et tu en sens le goût dans la gorge. Que dois-tu ?", choix: ["Rien", "Finir la journée, puis la rattraper", "Expier", "Manger, puis expier"], bonne: 1, explication: "« فَلْيَتَمَادَ فِي صَوْمِهِ وَلَا يُفْطِرْ بَقِيَّةَ يَوْمِهِ، وَعَلَيْهِ الْقَضَاءُ » (la Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Ce que tu as mis dans l'œil la nuit descend dans la gorge le jour. Ton jeûne est-il cassé ?", choix: ["Non", "Oui, en ramadan seulement", "Oui, si c'est du khôl", "Oui"], bonne: 0, explication: "« وَلَا يَضُرُّهُ هُبُوطُهُ نَهَارًا » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Lucette ne sait pas si son collyre descend dans sa gorge. Que lui conseille Abū l-Ḥasan ?", choix: ["De ne plus se soigner", "De demander à son voisin", "De l'essayer un jour sans jeûne", "De jeûner deux fois"], bonne: 2, explication: "« وَيَخْتَبِرُ نَفْسَهُ فِي غَيْرِ الصَّوْمِ » (Abū l-Ḥasan, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "425" },
    alertes: [
      "Texte de Mawāhib, p. 425 : une phrase d'Abū l-Ḥasan est fautive ; al-Ḥaṭṭāb le signale et la corrige (« لَمْ يَكُنْ عَلَيْهِ شَيْءٌ »). La fiche suit sa correction (n° 1875).",
      "Les textes parlent des remèdes de leur temps. Ils ne disent rien des piqûres, des perfusions ou des aérosols : la fiche n'en dit rien non plus.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 524 (Shamela 21604, page 523) ; témoins : al-Kharashī et al-ʿAdawī (91/603) ; al-Mawwāq (21611/1012–1013) ; ʿUlaysh (21614/654)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-19",
    kitab: "saw", bab: "01", fasl: "03", ordre: 19,
    titre: "La fumée que l'on respire compte aussi",
    titre_ar: "وَبَخُورٍ",
    objectif: "Savoir quand la fumée casse le jeûne.",
    matn: "وَبَخُورٍ",
    regle_pratique: "N'aspire pas la fumée d'encens ni celle du tabac quand tu jeûnes : si elle arrive à la gorge, ton jeûne est cassé. Sentir une odeur ne le casse pas, et la fumée qui entre malgré toi non plus.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Si l'on a aspiré la fumée jusqu'à la gorge, on rattrape le jour."
    },
    explication: "Un parfum flotte dans la maison : ton jeûne ne risque rien. Une odeur n'a pas de corps, on ne l'avale pas. Le بَخُور (bakhoûr), l'encens que l'on brûle, c'est autre chose : il donne de la fumée, et la fumée est une matière. Se pencher dessus et l'aspirer jusqu'à la gorge, c'est faire entrer quelque chose. Même règle pour la vapeur d'une marmite que l'on respire exprès : elle donne des forces, dit Abū l-Ḥasan. Et le دُخَان (doukhân), le tabac que l'on fume ? Al-Dardīr le cite nommément : il casse le jeûne. En revanche, le cuisinier qui reçoit la vapeur sans la chercher n'a rien à rattraper.",
    aqwal: [
      { auteur: "As-Sulaymāniyya (par al-Ḥaṭṭāb)", avis: "Celui qui respire la fumée d'un remède et en sent le goût dans la gorge rattrape ce jour.", statut: "non_precise" },
      { auteur: "Ibn Lubāba (par al-Ḥaṭṭāb)", avis: "Respirer l'encens est déconseillé, mais ne casse pas le jeûne.", statut: "qawl" },
      { auteur: "Ibn Bashīr (par al-Ḥaṭṭāb)", avis: "C'est la matière qui casse le jeûne, et non l'odeur.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَمَتَى وَصَلَ لِلْحَلْقِ أَوْجَبَ الْقَضَاءَ », dès que la fumée arrive à la gorge, on rattrape (al-Dardīr) ; mais non si elle est entrée sans qu'on le veuille (al-Dasūqī).",
    tarjih_hattab: "Ibn Lubāba parle sans doute de celui qui sent l'odeur, sans le goût de la fumée dans la gorge. Ainsi, les deux avis ne se contredisent pas.",
    tanbihat: [
      "Sentir du musc ne casse pas le jeûne : tous sont d'accord.",
      "Certains auteurs interdisent même de sentir les plantes parfumées. Al-Ḥaṭṭāb s'interroge : celui qui fait une retraite à la mosquée jeûne, et il a le droit de se parfumer."
    ],
    divergences: [
      "La fumée du bois, même respirée exprès : rien pour al-Dasūqī et al-ʿAdawī, car elle ne nourrit pas. Al-Bannānī et ʿUlaysh ne sont pas convaincus par cette différence."
    ],
    exemple: "Didier fume depuis vingt ans. Pendant le ramadan, il attend le coucher du soleil pour sa cigarette ; il aimerait d'ailleurs en profiter pour arrêter. Dans l'entrée, sa belle-mère a brûlé de l'encens. Il traverse la pièce, sent le parfum, et son jeûne n'a rien.",
    erreurs_frequentes: [
      "Fumer en jeûnant, en se disant que l'on n'avale rien.",
      "S'inquiéter pour une odeur de cuisine ou de parfum."
    ],
    termes: [
      { ar: "بَخُور", translit: "bakhoûr", def: "Encens : ce que l'on brûle pour parfumer." },
      { ar: "دُخَان", translit: "doukhân", def: "Fumée." }
    ],
    quiz: [
      { q: "Fumer une cigarette en jeûnant, c'est…", choix: ["seulement déconseillé", "permis, on n'avale rien", "permis après midi", "casser son jeûne"], bonne: 3, explication: "« وَمِنْهُ الدُّخَانُ الَّذِي يُشْرَبُ » (al-Dardīr) : il le range avec la fumée qui casse le jeûne." },
      { q: "Tu sens un parfum dans la rue. Ton jeûne est-il cassé ?", choix: ["Non", "Oui", "Oui, si le parfum est fort", "Seulement en ramadan"], bonne: 0, explication: "« لَا بِدُخُولِ رَائِحَتِهِ » (Ibn Bashīr, par al-Ḥaṭṭāb) : une odeur ne casse rien." },
      { q: "Mise en situation : Ismaël prépare le repas du soir. La vapeur de la marmite lui monte au visage, sans qu'il la cherche. Que doit-il ?", choix: ["Rattraper ce jour", "Expier", "Rien", "Arrêter de cuisiner tout le mois"], bonne: 2, explication: "« لَوْ وَصَلَ وَاحِدٌ مِنْهُمَا لِلْحَلْقِ بِغَيْرِ اخْتِيَارِهِ فَلَا قَضَاءَ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "425-426" },
    alertes: [
      "Les textes parlent des remèdes de leur temps. Ils ne disent rien des piqûres, des perfusions ou des aérosols : la fiche n'en dit rien non plus.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 525 (Shamela 21604, page 524) ; témoins : al-Kharashī et al-ʿAdawī (91/603–604) ; al-Mawwāq (21611/1013) ; ʿUlaysh (21614/654–655)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-19b",
    kitab: "saw", bab: "01", fasl: "03", ordre: 19,
    titre: "Et ce que l'on ravale alors qu'on pouvait le cracher",
    titre_ar: "وَقَيْءٍ وَبَلْغَمٍ أَمْكَنَ طَرْحُهُ مُطْلَقًا",
    objectif: "Savoir ce que l'on peut avaler, et ce que l'on doit cracher.",
    matn: "وَقَيْءٍ وَبَلْغَمٍ أَمْكَنَ طَرْحُهُ مُطْلَقًا",
    regle_pratique: "Si un peu de nourriture ou de liquide remonte de ton estomac dans ta bouche, crache-le : le ravaler casse ton jeûne. Les glaires et la salive, elles, ne le cassent pas.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Ravaler ce qui est remonté de l'estomac, même par distraction : on rattrape. Avaler ses glaires : rien."
    },
    explication: "Khalīl met ensemble deux choses qui remontent : ce que l'estomac renvoie, et les glaires. Si on pouvait les cracher et qu'on les avale, dit-il, le jeûne est cassé. Pour l'estomac, c'est exact. Le قَيْء (qay'), le vomissement, ou le قَلْس (qals), la petite remontée acide, sont de la nourriture et de la boisson. Une fois dans la bouche, on les crache. Mais pour les glaires, le بَلْغَم (balgham), les commentateurs corrigent Khalīl : elles ne cassent jamais le jeûne, même arrivées au bout de la langue. Sinon, un enrhumé ne s'en sortirait pas ! Al-Qabbāb parle d'un homme qui s'épuisait à tout cracher, faute de connaître cette règle.",
    aqwal: [
      { auteur: "Ibn Ḥabīb ; Ibn al-Qāsim (par al-Mawwāq)", avis: "Avaler ses glaires n'oblige à rien. Ibn Ḥabīb ajoute : on a tout de même mal agi.", statut: "rajih" },
      { auteur: "Saḥnūn (par al-Mawwāq)", avis: "Avaler ses glaires oblige à rattraper.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "Ravaler une remontée de l'estomac : on rattrape si c'est par distraction ; on expie aussi si c'est exprès.", statut: "non_precise" },
      { auteur: "Mālik, dans al-Majmūʿa (par al-Mawwāq)", avis: "Ravaler une remontée par distraction n'oblige à rien.", statut: "qawl" }
    ],
    muatamad: "Confirmé pour ce qui remonte de l'estomac. Contre le texte de Khalīl pour les glaires : « لَكِنَّ الْمُعْتَمَدَ فِي الْبَلْغَمِ أَنَّهُ لَا يُفْطِرُ مُطْلَقًا », l'avis retenu est qu'elles ne cassent jamais le jeûne (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Si la remontée n'a pas dépassé la gorge, on ne pouvait pas la cracher : le jeûne tient (al-Dardīr).",
      "La salive, même rassemblée dans la bouche : Saḥnūn demandait de rattraper. ʿUlaysh retient l'avis d'Ibn Ḥabīb : rien. Al-ʿAdawī aussi."
    ],
    exemple: "Tanguy est enrhumé, et il jeûne. Il avale sans arrêt, comme tout enrhumé. Rien à craindre. Après la sieste, un renvoi acide lui remonte dans la bouche. Il va au lavabo, crache, se rince, et continue sa journée.",
    erreurs_frequentes: [
      "Cracher sans cesse sa salive ou ses glaires pendant le ramadan.",
      "Ravaler une remontée acide, alors que l'on pouvait la cracher."
    ],
    termes: [
      { ar: "بَلْغَم", translit: "balgham", def: "Phlegme, glaires : ce qui est coagulé comme le mucus et sort de la poitrine ou tombe de la tête (al-Dardīr)." },
      { ar: "قَيْء", translit: "qay'", def: "Vomissure ; selon al-Dardīr, la nourriture qui ressort après s'être fixée dans l'estomac." },
      { ar: "قَلْس", translit: "qals", def: "Remontée : eau que l'estomac rejette, ou qu'un vent pousse de l'entrée de l'estomac, parfois avec de la nourriture (Sanad, al-Dasūqī)." }
    ],
    quiz: [
      { q: "Tu es enrhumé, et tu avales tes glaires en jeûnant. Ton jeûne est-il cassé ?", choix: ["Oui, si tu l'as fait exprès", "Non, jamais", "Oui", "Oui, si elles arrivent sur la langue"], bonne: 1, explication: "« لَا يُفْطِرُ مُطْلَقًا وَلَوْ وَصَلَ إلَى طَرَفِ اللِّسَانِ » (al-Dardīr)." },
      { q: "Un renvoi acide arrive dans ta bouche. Que fais-tu ?", choix: ["Tu arrêtes de jeûner", "Tu l'avales, c'est sans effet", "Tu le craches", "Tu expies"], bonne: 2, explication: "« أَمْكَنَ طَرْحُهُ » (Khalīl) : on pouvait le cracher ; le ravaler casse le jeûne." },
      { q: "Mise en situation : Hawa sent une remontée au fond de la gorge. Elle redescend avant d'atteindre la bouche. Que doit-elle ?", choix: ["Rien", "Rattraper", "Expier", "Rattraper deux jours"], bonne: 0, explication: "« فَإِنْ لَمْ يُمْكِنْ طَرْحُهُ بِأَنْ لَمْ يُجَاوِزْ الْحَلْقَ فَلَا شَيْءَ فِيهِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "425-426" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. Les pages indiquées sont celles des segments voisins.",
      "Texte d'al-Dasūqī, p. 525, sur la salive : un mot semble manquer (« بَعْدَ اجْتِمَاعِهِ »). ʿUlaysh écrit « إلَّا بَعْدَ اجْتِمَاعِهِ » ; la fiche le suit (n° 1876).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 525 (Shamela 21604, page 524) ; témoins : al-Kharashī et al-ʿAdawī (91/604) ; al-Mawwāq (21611/1013–1014) ; ʿUlaysh (21614/655)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-20",
    kitab: "saw", bab: "01", fasl: "03", ordre: 20,
    titre: "Et l'eau avalée sans le vouloir en se rinçant la bouche, ou en se brossant les dents",
    titre_ar: "أَوْ غَالِبٍ مِنْ مَضْمَضَةٍ أَوْ سِوَاكٍ",
    objectif: "Savoir quoi faire quand on avale de l'eau en se rinçant la bouche.",
    matn: "أَوْ غَالِبٍ مِنْ مَضْمَضَةٍ أَوْ سِوَاكٍ",
    regle_pratique: "Tu te rinces la bouche, et un peu d'eau descend malgré toi ? Si ton jeûne est obligatoire, tu rattrapes ce jour. Si c'est un jeûne que tu fais en plus, tu ne dois rien.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Jeûne obligatoire : on rattrape, sans expier. Jeûne en plus : rien."
    },
    explication: "Se rincer la bouche fait partie des ablutions : c'est la مَضْمَضَة (madmada). La Loi le demande, et le jeûne ne l'empêche pas. On peut même le faire pour se rafraîchir, dit Mālik. On pourrait donc penser qu'une goutte avalée ainsi est pardonnée. Khalīl prévient : non. De l'eau est entrée, le jour est à rattraper. Même chose avec le سِوَاك (siwâk), le bâtonnet pour les dents : s'il se mouille et que ce liquide descend, le jeûne est cassé. La solution ? Recracher avec soin. Une fois l'eau bien recrachée, la bouche reste humide. Cette humidité se mêle à la salive, et on peut l'avaler sans crainte.",
    aqwal: [
      { auteur: "Mālik, dans la Mudawwana (par al-Mawwāq)", avis: "L'eau a glissé dans la gorge en se rinçant la bouche : on rattrape un jeûne obligatoire, sans expier. Pour un jeûne en plus, on ne rattrape pas.", statut: "non_precise" },
      { auteur: "Zarrūq (par al-Ḥaṭṭāb)", avis: "Avaler l'eau du rinçage oblige à rattraper. Ce qui en reste dans la salive, après avoir tout recraché, ne fait rien.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : on rattrape, « فِي الْفَرْضِ خَاصَّةً », pour un jeûne obligatoire seulement (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Tes gencives saignent. Tu craches jusqu'à ce que la salive soit claire : rien (Ibn Qaddāḥ). Tu pouvais cracher ce sang, et tu l'avales : le jeûne est cassé ; un autre avis dit non (Ibn Shās). S'il coule sans arrêt à cause d'une maladie : rien."
    ],
    divergences: [
      "Aspirer l'eau par le nez suit la même règle (al-Dardīr)."
    ],
    exemple: "Il fait trente-huit degrés. Kenza se rince la bouche au lavabo, trois fois, et recrache bien. Elle se sent mieux. Le lendemain, elle le refait en riant avec sa sœur, et une gorgée passe. C'est le ramadan : elle s'abstient jusqu'au soir, et rattrapera ce jour.",
    erreurs_frequentes: [
      "Ne plus se rincer la bouche pour les ablutions, par peur d'avaler.",
      "Croire que l'eau avalée pendant les ablutions est toujours pardonnée.",
      "Cracher sa salive pendant une heure après s'être rincé la bouche."
    ],
    termes: [
      { ar: "مَضْمَضَة", translit: "madmada", def: "Rinçage de la bouche." },
      { ar: "سِوَاك", translit: "siwâk", def: "Frottement des dents avec un bâtonnet (ou autre chose) pour les nettoyer ; aussi le bâtonnet lui-même." }
    ],
    quiz: [
      { q: "En ramadan, un peu d'eau descend pendant tes ablutions, sans que tu le veuilles. Que dois-tu ?", choix: ["Expier", "Refaire tes ablutions", "Rattraper ce jour", "Rien"], bonne: 2, explication: "« فَسَبَقَهُ الْمَاءُ إلَى حَلْقِهِ فَلْيَقْضِ » (Mālik, par al-Mawwāq)." },
      { q: "Et si c'était un jeûne que tu faisais en plus ?", choix: ["Rattraper", "Rien", "Rattraper deux jours", "Expier"], bonne: 1, explication: "« وَإِنْ كَانَ فِي تَطَوُّعٍ لَا يَقْضِي » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : Bertille a chaud. Peut-elle se rincer la bouche en jeûnant, juste pour se rafraîchir ?", choix: ["Seulement pour la prière", "Oui, et elle peut boire un peu", "Oui, en recrachant bien", "Non, c'est interdit"], bonne: 2, explication: "« يَتَمَضْمَضَ مِنْ حَرٍّ يَجِدُهُ » (Mālik, par al-Mawwāq) : il n'y voit pas de mal." },
      { q: "Tu as bien recraché, mais ta bouche est encore humide. Peux-tu avaler ta salive ?", choix: ["Seulement après une heure", "Oui", "Seulement la nuit", "Non"], bonne: 1, explication: "« لَا بَقَايَاهُ مَعَ الرِّيقِ بَعْدَ طَرْحِهِ بِالْكُلِّيَّةِ » (Zarrūq, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "426-427" },
    alertes: [
      "Texte : « وَغَالِبٍ » dans Mawāhib, « أَوْ غَالِبٍ » ailleurs ; même sens (n° 1835).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 525 (Shamela 21604, page 524) ; témoins : al-Kharashī et al-ʿAdawī (91/604) ; al-Mawwāq (21611/1014–1015) ; ʿUlaysh (21614/655)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-03-syn",
    type: "synthese",
    kitab: "saw", bab: "01", fasl: "03",
    titre: "Ce qui rend le jeûne valable : le mois, l'intention, et ce dont on s'abstient",
    quiz: [
      { q: "Un prisonnier ne sait plus du tout quel mois on est. Que fait-il ?", choix: ["Il ne jeûne pas", "Il attend sa libération", "Il jeûne toute sa vie", "Il choisit un mois et le jeûne"], bonne: 3, explication: "Voir la fiche 02." },
      { q: "Jusqu'à quand peux-tu décider de jeûner le lendemain ?", choix: ["Jusqu'à minuit", "Jusqu'à l'aube", "Jusqu'au petit déjeuner", "Jusqu'à midi"], bonne: 1, explication: "Voir la fiche 05." },
      { q: "Mise en situation : tu jeûnes le ramadan chez toi, sans interruption. Un soir, tu t'endors sans penser au lendemain. Ce jour compte-t-il ?", choix: ["Non", "Oui, mais tu le rattrapes", "Non, et tu expies", "Oui, l'intention du premier soir suffit"], bonne: 3, explication: "Voir la fiche 06." },
      { q: "Tes règles sont finies avant l'aube, et tu as décidé de jeûner. Tu te laves après l'aube. Ton jeûne compte-t-il ?", choix: ["Oui", "Seulement la moitié", "Non", "Oui, si tu le rattrapes"], bonne: 0, explication: "Voir la fiche 10." },
      { q: "Mise en situation : Anatole était évanoui à l'heure de l'aube, et il est revenu à lui peu après. Que doit-il ?", choix: ["Rien", "Jeûner la nuit", "Rattraper ce jour", "Expier"], bonne: 2, explication: "Voir la fiche 12." },
      { q: "Tu vomis malgré toi, et rien ne redescend. Que se passe-t-il ?", choix: ["Tu rattrapes", "Tu expies", "Tu recommences le mois", "Ton jeûne tient"], bonne: 3, explication: "Voir la fiche 14c." },
      { q: "Peut-on mettre des gouttes dans le nez pendant la journée ?", choix: ["Oui, si l'on expie ensuite", "Mieux vaut attendre la nuit : elles descendent dans la gorge", "Oui, sans aucun risque", "Oui, mais seulement le vendredi"], bonne: 1, explication: "Voir la fiche 18." },
      { q: "Laquelle de ces choses casse le jeûne ?", choix: ["Fumer", "Avaler sa salive", "Avaler ses glaires", "Sentir un parfum"], bonne: 0, explication: "Voir les fiches 19 et 19b." },
      { q: "Mise en situation : pendant ses ablutions, en ramadan, Rokia avale un peu d'eau sans le vouloir. Que doit-elle ?", choix: ["Rien", "Rattraper et expier", "Rattraper ce jour, sans expier", "Refaire tout le mois"], bonne: 2, explication: "Voir la fiche 20." },
      { q: "Tu rattrapes des jours de ramadan, plusieurs jours de suite. Quand former ton intention ?", choix: ["Une seule fois", "Chaque matin", "Jamais", "Chaque nuit"], bonne: 3, explication: "Voir la fiche 07." }
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-326 */
]);
