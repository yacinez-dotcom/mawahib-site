/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 5 — v1.4
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p4.js — haj-01-04 (entrer en état de pèlerinage : quand, et où), à partir de la fiche 26.
   v1.0 : unité 368 — haj-01-04-26 à -30, et la synthèse haj-01-04-syn (Mawāhib, t. 3, p. 42–44 ; al-Dardīr / al-Dasūqī,
          t. 2, p. 25–26) (2026-12-31) ; n° 2195 à 2201 ; témoins : al-Kharashī et al-ʿAdawī (91/659–660), al-Mawwāq
          (21611/1139–1142), ʿUlaysh (21614/755), at-Tawḍīḥ (14442/1027–1029). Fin de la partie haj-01-04.
   v1.1 : unité 369 — haj-01-05-01 à -08 (Mawāhib, t. 3, p. 44–48 ; al-Dardīr / al-Dasūqī, t. 2, p. 26–27)
          (2026-12-31) ; n° 2202 à 2215 ; témoins : al-Kharashī et al-ʿAdawī (91/660–662), al-Mawwāq (21611/1142–1145),
          ʿUlaysh (21614/755–758), at-Tawḍīḥ (14442/1013, 1047–1049).
   v1.2 : unité 370 — haj-01-05-09 à -15 (Mawāhib, t. 3, p. 48–51 ; al-Dardīr / al-Dasūqī, t. 2, p. 27–28)
          (2026-12-31) ; n° 2216 à 2224 ; témoins : al-Kharashī et al-ʿAdawī (91/662–664), al-Mawwāq (21611/1146–1149),
          ʿUlaysh (21614/758–760), at-Tawḍīḥ (14442/1035–1039, 1047).
   v1.3 : unité 371 — haj-01-05-16 à -21b (Mawāhib, t. 3, p. 51–57 ; al-Dardīr / al-Dasūqī, t. 2, p. 28–29)
          (2026-12-31) ; n° 2225 à 2234 ; témoins : al-Kharashī et al-ʿAdawī (91/664–665), al-Mawwāq (21611/1149–1154),
          ʿUlaysh (21614/760–761), at-Tawḍīḥ (14442/1035–1041).
   v1.4 : unité 372 — haj-01-05-22 à -29 (Mawāhib, t. 3, p. 57–59 ; al-Dardīr / al-Dasūqī, t. 2, p. 29–30)
          (2026-12-31) ; n° 2235 à 2244 ; témoins : al-Kharashī et al-ʿAdawī (91/665–666), al-Mawwāq (21611/1154–1158),
          ʿUlaysh (21614/761–763), at-Tawḍīḥ (14442/1038, 1041–1044). */
App.data.ajouterFiches([
  /* Unité 368 — haj-01-04-26 à -30 et synthèse : revenir au lieu d'entrée que l'on a passé */
  {
    id: "haj-01-04-26",
    kitab: "haj", bab: "01", fasl: "04", ordre: 26,
    titre: "Celui qui voulait un pèlerinage ou une ʿoumra retourne au lieu d'entrée",
    titre_ar: "وَإِلَّا رَجَعَ وَإِنْ شَارَفَهَا",
    objectif: "Savoir que faire quand on a passé son lieu d'entrée par erreur.",
    matn: "وَإِلَّا رَجَعَ وَإِنْ شَارَفَهَا",
    regle_pratique: "Tu voulais faire un pèlerinage ou une ʿoumra, et tu as passé le lieu d'entrée sans être en état de pèlerinage ? Fais demi-tour, retournes-y, et commence là. Même si tu es déjà arrivé à La Mecque.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Celui qui ne revient pas et commence plus loin doit une bête ; son pèlerinage est complet."
    },
    explication: "On s'en rend compte d'un coup : le panneau est derrière, la route file, et personne n'a rien dit. Trop tard ? Non. Tant que tu n'as pas mis ton intention, rien n'est joué. Tu reviens, tu entres par la porte, et c'est comme si tu n'étais jamais passé. Khalīl écrit « même s'il s'approche de La Mecque ». On pourrait croire que, une fois dedans, c'est fini. Al-Ḥaṭṭāb et al-Dardīr corrigent : même dedans, on ressort. Une seule chose ferme cette solution : avoir déjà mis son intention.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana)", avis: "Qu'il revienne et entre en état de pèlerinage au lieu d'entrée ; il ne doit rien.", statut: "non_precise" },
      { auteur: "Avis rapporté par Ibn al-Mawwāz, sans attribution", avis: "Il revient tant qu'il n'est pas tout près de La Mecque. S'il en est tout près, il commence où il est et sacrifie une bête.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Cet avis ne s'oppose pas au premier : il le précise. Ibn ʿArafa trouve cela peu convaincant.", statut: "non_precise" }
    ],
    muatamad: "Confirmé, en allant plus loin que les mots de Khalīl : « وَإِنْ دَخَلَهَا مَا لَمْ يُحْرِمْ », même s'il est entré à La Mecque, tant qu'il n'est pas en état de pèlerinage (al-Dardīr).",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, les textes de l'école disent qu'il revient même s'il est entré à La Mecque. Il cite une réponse du mufti d'Égypte de son temps, Nāṣir ad-Dīn, dans ce sens.",
    tanbihat: [
      "Celui qui ne venait pas pour un rite, et qui décide ensuite d'en faire un, n'est pas obligé de revenir ; c'est seulement recommandé (al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "« On l'a passé. » Firmin a dit cela très calmement, ce qui est mauvais signe. Sa femme regarde le téléphone. « De combien ? » « Quarante kilomètres. » Derrière, les enfants chantent. « On est presque arrivés, Firmin. On voit les lumières. » « Je sais. » Il met le clignotant. À la première sortie, il fait demi-tour. Les enfants arrêtent de chanter. « On rentre à la maison ? » « Non, dit leur mère. On recommence bien. »",
    erreurs_frequentes: [
      "Se dire « tant pis, je commence ici », alors que l'on pouvait revenir.",
      "Mettre son intention sur place, puis revenir : c'est trop tard, voir la fiche 29."
    ],
    termes: [
      { ar: "مِيقَات", translit: "mîqât", def: "Lieu, ou moment, fixé pour entrer en état de pèlerinage." },
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." },
      { ar: "نُسُك", translit: "nousouk", def: "Les rites du pèlerinage." }
    ],
    quiz: [
      { q: "Tu as passé le lieu d'entrée sans y entrer en état de pèlerinage, alors que tu venais pour une ʿoumra. Que fais-tu ?", choix: ["Je reviens et j'y entre en état de pèlerinage", "Je continue sans rien dire", "Je rentre dans mon pays", "Je jeûne trois jours"], bonne: 0, explication: "« رَجَعَ وُجُوبًا لِلْمِيقَاتِ وَأَحْرَمَ مِنْهُ » (al-Dardīr)." },
      { q: "Et si tu es déjà dans La Mecque ?", choix: ["C'est trop tard", "Je dois deux bêtes", "Je refais l'année prochaine", "Je reviens quand même, si je n'ai pas encore mis mon intention"], bonne: 3, explication: "« وَإِنْ دَخَلَهَا مَا لَمْ يُحْرِمْ » (al-Dardīr)." },
      { q: "Mise en situation : Firmin s'aperçoit de son oubli à quarante kilomètres du lieu d'entrée. Il a le temps. Que doit-il éviter ?", choix: ["De prévenir sa famille", "De mettre son intention sur place avant de revenir", "De faire demi-tour", "De regarder une carte"], bonne: 1, explication: "« وَأَنَّهُ يَرْجِعُ مَا لَمْ يُحْرِمْ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "42–43" },
    alertes: [
      "Texte de Mawāhib (569/1152) : « أَنَّهُ لَا يُؤْمَرُ بِالرُّجُوعِ إلَى الْمِيقَاتِ … وُجُوبًا » (« on ne lui demande pas de revenir ») ; la négation est en trop : la suite, al-Dardīr et ʿUlaysh disent que revenir est obligatoire (n° 2195). Le sens s'inverse.",
      "Texte d'al-Mawwāq (21611/1139) : « جَاهِلًا أَوْ لَمْ يُحْرِمْ مِنْهُ فَلْيُرَاجِعْ » ; lire « جَاهِلًا وَلَمْ يُحْرِمْ مِنْهُ فَلْيَرْجِعْ », « sans savoir, et n'y est pas entré : qu'il revienne » (Mawāhib, 569/1151) (n° 2196). Le sens change.",
      "La distance de l'exemple est inventée pour l'histoire.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 25 (Shamela 21604, page 575) ; témoins : al-Kharashī et al-ʿAdawī (91/659) ; al-Mawwāq (21611/1139–1140) ; ʿUlaysh (21614/755) ; at-Tawḍīḥ (14442/1028–1029)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-04-27",
    kitab: "haj", bab: "01", fasl: "04", ordre: 27,
    titre: "S'il y retourne à temps, il ne doit rien, même s'il savait",
    titre_ar: "وَلَا دَمَ وَإِنْ عَلِمَ",
    objectif: "Savoir si celui qui revient à son lieu d'entrée doit encore quelque chose.",
    matn: "وَلَا دَمَ وَإِنْ عَلِمَ",
    regle_pratique: "Tu es revenu à ton lieu d'entrée avant de mettre ton intention ? Tu ne dois rien. Même si tu savais, en le passant, que tu n'en avais pas le droit.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Pas de bête. Mais passer ce lieu exprès, quand on vient pour un rite, reste une faute."
    },
    explication: "Voilà quelqu'un qui savait. Il est passé quand même, par flemme ou par bravade, puis il a eu honte et il est revenu. Faut-il le faire payer, pour la leçon ? Des savants l'ont pensé, car al-Moudawwana parle de celui qui « ne savait pas ». Ibn ʿArafa répond qu'il ne connaît pas cet avis dans l'école. Le mot décrit seulement le cas le plus courant : d'habitude, on passe parce qu'on ignore. La bête répare un manque. Or celui qui est revenu n'a plus de manque : il est entré par la porte.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb)", avis: "Celui qui est passé sans savoir revient, et ne doit rien.", statut: "non_precise" },
      { auteur: "Aboū l-Ḥasan aṣ-Ṣaghīr (par at-Tawḍīḥ)", avis: "Même règle s'il l'a fait exprès : le livre parle du cas le plus courant.", statut: "non_precise" },
      { auteur: "Ibn al-Ḥājib (par al-Ḥaṭṭāb)", avis: "S'il ne savait pas, il ne doit rien ; sinon, il doit une bête.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Ḥaṭṭāb)", avis: "L'avis d'Ibn al-Ḥājib ne lui est pas connu.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَلَا دَمَ عَلَيْهِ إذَا رَجَعَ قَبْلَ إحْرَامِهِ », pas de bête s'il revient avant d'être en état de pèlerinage, même s'il savait (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb préfère cette phrase de Khalīl à ce qu'il avait écrit dans son livre sur les rites, où il demandait une bête à celui qui savait.",
    tanbihat: [
      "Peu importe que l'on revienne de près ou de loin (al-Ḥaṭṭāb, contre Ibn Shās et Ibn al-Ḥājib)."
    ],
    divergences: [],
    exemple: "« Je savais. » Lazare a les yeux baissés sur son volant. « J'ai vu le panneau et j'ai accéléré. Je me suis dit : on verra bien. » Il est revenu, seul, une heure de route. L'homme à l'entrée de la mosquée essuie ses mains. « Et vous voilà. » « Combien je dois ? » « Pour être revenu ? Rien. » « Et pour être parti ? » L'homme réfléchit. « Ça, ce n'est pas à moi que ça se dit. » Lazare hoche la tête, et va se laver.",
    erreurs_frequentes: [
      "Croire que l'on doit une bête parce que l'on savait.",
      "Croire que, puisqu'il n'y a pas de bête, il n'y avait pas de faute."
    ],
    termes: [
      { ar: "مِيقَات", translit: "mîqât", def: "Lieu, ou moment, fixé pour entrer en état de pèlerinage." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "إِثْم", translit: "ithm", def: "Péché : ce qui expose à la sanction de Dieu ; ici, retarder la prière sans excuse jusqu'au temps de nécessité." }
    ],
    quiz: [
      { q: "Quelqu'un est passé exprès, puis revient avant d'avoir mis son intention. Que doit-il ?", choix: ["Une bête", "Deux bêtes", "Rien", "Une année d'attente"], bonne: 2, explication: "« بَلْ وَإِنْ عَلِمَ » (al-Dardīr)." },
      { q: "Pourquoi ?", choix: ["Parce qu'en revenant il entre par le bon lieu, comme s'il n'était jamais passé", "Parce qu'il est pauvre", "Parce que personne ne l'a vu", "Parce que la règle est ancienne"], bonne: 0, explication: "« فَكَأَنَّهُ أَحْرَمَ مِنْهُ ابْتِدَاءً » (al-Kharashī)." },
      { q: "Mise en situation : Lazare n'a pas de bête à donner. Peut-il dire qu'il n'a rien fait de mal ?", choix: ["Oui, tout est effacé", "Oui, il n'y a pas de bête", "Oui, il n'était pas seul", "Non : passer exprès reste une faute, même s'il ne doit pas de bête"], bonne: 3, explication: "« وَإِسَاءَتُهُ مُتَّفَقٌ عَلَيْهَا » (at-Tawḍīḥ)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "43–44" },
    alertes: [
      "Texte de Mawāhib (569/1152) : « وَلَوْ عَلِمَ », comme al-Mawwāq ; lire « وَإِنْ عَلِمَ » (al-Dardīr, ʿUlaysh). Même sens (n° 2128).",
      "Texte de Mawāhib (569/1152) : « لِأَنَّهُ لَمْ يَحِلَّ بِنُسُكٍ » ; lire sans doute « لَمْ يُخِلَّ », « il n'a manqué à aucun rite », d'après la suite de la phrase (n° 2197). Le sens change.",
      "Texte de Mawāhib (569/1152) : « إلَّا ابْنَ الْحَاجِبِ وَأَنْكَرَهُ » est écrit deux fois de suite ; une seule suffit (n° 2198).",
      "Texte d'al-Mawwāq (21611/1140) : l'avis « s'il ne savait pas, sinon une bête » y est attribué à Ibn al-Jallāb ; Mawāhib (569/1152) et at-Tawḍīḥ (14442/1027) : Ibn al-Ḥājib (n° 2199). Un nom a été pris pour un autre.",
      "At-Tawḍīḥ (14442/1027–1028) explique Ibn al-Ḥājib comme si son avis était le plus répandu, puis dit que, dans l'école, celui qui revient ne doit rien.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 25 (Shamela 21604, page 575) ; témoins : al-Kharashī et al-ʿAdawī (91/659) ; al-Mawwāq (21611/1140–1141) ; ʿUlaysh (21614/755) ; at-Tawḍīḥ (14442/1027–1029)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-04-28",
    kitab: "haj", bab: "01", fasl: "04", ordre: 28,
    titre: "S'il risque de tout manquer, il continue et sacrifie une bête",
    titre_ar: "مَا لَمْ يَخَفْ فَوْتًا فَالدَّمُ",
    objectif: "Savoir que faire quand on ne peut pas revenir au lieu d'entrée.",
    matn: "مَا لَمْ يَخَفْ فَوْتًا فَالدَّمُ",
    regle_pratique: "Tu ne peux pas revenir ? Tu risques de manquer le pèlerinage, de perdre ton groupe, ou tu es malade ? Alors entre en état de pèlerinage là où tu es, continue, et sacrifie une bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La bête reste due. Le pèlerinage, lui, est complet."
    },
    explication: "Revenir est la règle, mais pas à n'importe quel prix. À quoi bon retrouver la bonne porte, si pendant ce temps tout le monde est à ʿArafa ? On ne perd pas un pèlerinage pour réparer son entrée. L'école ajoute une peur très concrète : perdre ses compagnons. Autrefois, un voyageur isolé pouvait mourir en route. On lui dit donc : commence ici, avance, et répare autrement. La bête n'est pas une punition. Elle prend la place de ce que tu n'as pas pu faire.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana)", avis: "S'il craint de manquer le pèlerinage, il commence où il est, continue, et doit une bête.", statut: "non_precise" },
      { auteur: "at-Tilimsānī (par al-Ḥaṭṭāb)", avis: "De même s'il craint de perdre ses compagnons.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَيُحْرِمُ مِنْ مَكَانِهِ وَيَتَمَادَى », il commence là où il est et continue, avec une bête (al-Dardīr) ; la maladie compte aussi.",
    tarjih_hattab: null,
    tanbihat: [
      "La crainte doit être sérieuse : on pense, selon toute vraisemblance, que l'on manquerait le pèlerinage, ou un groupe que l'on ne peut pas remplacer (al-Kharashī).",
      "Si, malgré tout, on manque le pèlerinage, cette bête n'est plus due : voir la fiche 30 (ʿUlaysh)."
    ],
    divergences: [],
    exemple: "Demain, c'est ʿArafa. Léontine vient de comprendre, dans le car, qu'ils ont passé le lieu d'entrée depuis longtemps. Elle se lève. « Il faut faire demi-tour ! » Quarante têtes se tournent. Le guide lui parle doucement. « Si on fait demi-tour, on n'aura pas ʿArafa. » « Alors c'est perdu ? » « Non. On commence ici, maintenant. Et chacun offrira une bête. » Léontine se rassoit. Dehors, il n'y a rien, une station-service. Quarante voix disent « labbayka ».",
    erreurs_frequentes: [
      "Revenir coûte que coûte, et manquer ʿArafa.",
      "Parler de « risque » pour s'éviter un détour qui était facile."
    ],
    termes: [
      { ar: "فَوَاتُ الْحَجِّ", translit: "fawâtou l-hajj", def: "Pèlerinage manqué : on n'était pas à ʿArafa au moment fixé." },
      { ar: "رُفْقَة", translit: "roufqa", def: "Compagnie de voyage : groupe qui fait halte et repart ensemble." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." }
    ],
    quiz: [
      { q: "Si tu reviens, tu manqueras ʿArafa. Que fais-tu ?", choix: ["Je reviens quand même", "Je commence là où je suis, et je sacrifierai une bête", "Je renonce au pèlerinage", "Je continue sans être en état de pèlerinage"], bonne: 1, explication: "« فَلْيُحْرِمْ مِنْ مَوْضِعِهِ وَيَتَمَادَى، وَعَلَيْهِ دَمٌ » (al-Moudawwana, par al-Ḥaṭṭāb)." },
      { q: "Laquelle de ces raisons ne suffit pas pour ne pas revenir ?", choix: ["Risquer de manquer le pèlerinage", "Être trop malade", "Avoir envie de dormir à l'hôtel", "Perdre un groupe que l'on ne peut pas remplacer"], bonne: 2, explication: "« أَوْ رُفْقَتِهِ، أَوْ لَمْ يَقْدِرْ عَلَى الرُّجُوعِ لِكَمَرَضٍ » (al-Dardīr)." },
      { q: "Mise en situation : Léontine a commencé sur la route et a pu faire tout son pèlerinage. Est-il valable ?", choix: ["Oui, et elle doit une bête", "Non, elle le refait", "Oui, sans rien devoir", "Seulement si le guide est d'accord"], bonne: 0, explication: "« فَعَلَيْهِ دَمٌ لِتَرْكِ الْمِيقَاتِ وَحَجُّهُ تَامٌّ » (al-Barādhiʿī, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "44" },
    alertes: [
      "Al-Ḥaṭṭāb nomme deux craintes : manquer le pèlerinage et perdre son groupe. La maladie vient d'al-Dardīr et de ʿUlaysh.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 25 (Shamela 21604, page 575) ; témoins : al-Kharashī et al-ʿAdawī (91/659–660) ; al-Mawwāq (21611/1141) ; ʿUlaysh (21614/755) ; at-Tawḍīḥ (14442/1028)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-04-29",
    kitab: "haj", bab: "01", fasl: "04", ordre: 29,
    titre: "Retourner après être entré en état de pèlerinage ne répare rien",
    titre_ar: "كَرَاجِعٍ بَعْدَ إحْرَامِهِ",
    objectif: "Savoir si l'on peut effacer une entrée faite trop loin en revenant en arrière.",
    matn: "كَرَاجِعٍ بَعْدَ إحْرَامِهِ",
    regle_pratique: "Tu as passé le lieu d'entrée, puis tu as mis ton intention plus loin. N'essaie pas de réparer en revenant : cela ne change plus rien. Continue ton chemin et sacrifie une bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La bête est due, que l'on revienne ou non."
    },
    explication: "Compare avec la fiche 26. Là, on revenait les mains vides, sans avoir rien commencé. Ici, c'est commencé. Al-Kharashī explique très bien où est la différence. Ce n'est pas d'avoir passé la porte qui oblige à la bête. C'est d'avoir mis son intention au mauvais endroit. Et une intention, on ne la reprend pas pour la reposer ailleurs. Tu peux refaire la route autant de fois que tu veux : le point de départ restera là où il était. Alors, avant de parler, regarde où tu es. C'est la seule leçon de cette fiche.",
    aqwal: [
      { auteur: "L'école (par al-Ḥaṭṭāb)", avis: "Revenir n'efface pas la bête.", statut: "mashhur" },
      { auteur: "Avis rapporté par al-Ḥaṭṭāb, sans attribution", avis: "Revenir efface la bête.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "S'il a commencé tout près du lieu, il ne doit rien.", statut: "non_precise" },
      { auteur: "ash-Shāfiʿī (par al-Mawwāq)", avis: "Revenir efface la bête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَلَا يُسْقِطُهُ عَنْهُ رُجُوعُهُ فَيَلْزَمُهُ الدَّمُ », revenir ne l'en dispense pas, il doit la bête (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb signale que cette question a des « sœurs » dans l'école. At-Tawḍīḥ en cite : celui qui se relève trop tôt dans la prière et se rassoit doit-il encore se prosterner pour son oubli ?"
    ],
    divergences: [],
    exemple: "« J'ai dit mon intention ici, sur ce parking, dit Adélaïde. Et après seulement, j'ai vu la carte. » Elle a déjà les clés à la main. « J'y retourne, je la redis là-bas, et c'est réglé. » « Tu la redis ? dit sa tante. Tu en as une deuxième ? » Adélaïde s'arrête. « Non. C'est la même. » « Et elle est née où ? » Adélaïde regarde le parking, les poubelles, le lampadaire qui clignote. « Ici », dit-elle. Et elle rend les clés.",
    erreurs_frequentes: [
      "Croire que l'on peut « déplacer » son intention.",
      "Perdre des heures à revenir, alors que cela ne sert plus à rien."
    ],
    termes: [
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." },
      { ar: "مِيقَات", translit: "mîqât", def: "Lieu, ou moment, fixé pour entrer en état de pèlerinage." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Qu'est-ce qui oblige ici à sacrifier une bête ?", choix: ["D'avoir fait demi-tour", "D'avoir roulé trop vite", "D'avoir oublié ses papiers", "D'avoir mis son intention après le lieu d'entrée"], bonne: 3, explication: "« إنَّمَا وَجَبَ لِإِحْرَامِهِ بَعْدَ الْمِيقَاتِ » (al-Kharashī)." },
      { q: "Revenir au lieu d'entrée après avoir mis son intention, qu'est-ce que cela change ?", choix: ["Tout est effacé", "Rien : la bête reste due", "On doit une deuxième bête", "L'intention est annulée"], bonne: 1, explication: "« فَالدَّمُ لَا يَسْقُطُ » (Khalīl, dans ses Manāsik, par al-Mawwāq)." },
      { q: "Mise en situation : Adélaïde a passé le lieu d'entrée, mais n'a pas encore mis son intention. Est-elle dans ce cas ?", choix: ["Oui, elle doit une bête", "Oui, elle continue", "Non : elle peut encore revenir sans rien devoir", "Oui, elle recommence l'année prochaine"], bonne: 2, explication: "« وَلَا دَمَ عَلَيْهِ إذَا رَجَعَ قَبْلَ إحْرَامِهِ » (al-Dardīr). Voir la fiche 27." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "44" },
    alertes: [
      "Al-Kharashī note que la phrase de Khalīl peut tromper : elle semble dire que l'on doit une bête pour être revenu. C'est l'intention mise trop loin qui en est la cause.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 25 (Shamela 21604, page 575) ; témoins : al-Kharashī et al-ʿAdawī (91/660) ; al-Mawwāq (21611/1141) ; ʿUlaysh (21614/755) ; at-Tawḍīḥ (14442/1027)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-04-30",
    kitab: "haj", bab: "01", fasl: "04", ordre: 30,
    titre: "Même s'il a rendu son pèlerinage invalide ; mais pas s'il l'a manqué",
    titre_ar: "وَلَوْ أَفْسَدَ لَا فَاتَ",
    objectif: "Savoir ce que devient cette bête quand le pèlerinage tourne mal.",
    matn: "وَلَوْ أَفْسَدَ لَا فَاتَ",
    regle_pratique: "Tu devais une bête pour avoir commencé après le lieu d'entrée. Si tu rends ensuite ton pèlerinage invalide, tu la dois toujours. Si tu manques ʿArafa et que tu termines par une ʿoumra, tu ne la dois plus.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Pèlerinage invalide : la bête reste due, en plus de celle que l'on doit pour l'avoir gâché. Pèlerinage manqué : elle tombe, sauf si l'on reste en état de pèlerinage jusqu'à l'année suivante."
    },
    explication: "Deux malheurs, deux règles, et une seule idée derrière. Cette bête répare un pèlerinage mal commencé. Existe-t-il encore, ce pèlerinage ? Celui qui l'a rendu invalide, par un rapport conjugal par exemple, doit pourtant le mener au bout. Il est toujours là, abîmé. Donc on répare. Celui qui a manqué ʿArafa n'a plus de pèlerinage du tout : il en sort par une ʿoumra qu'il n'avait pas prévue. On ne répare pas ce qui n'existe plus. Et puis, note al-Dardīr, le premier a causé son malheur ; le second l'a subi.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "Pèlerinage invalide : la bête est due. Pèlerinage manqué : elle ne l'est plus.", statut: "non_precise" },
      { auteur: "Khalīl, dans ses Manāsik (par al-Mawwāq)", avis: "Quand le pèlerinage est manqué, la bête tombe.", statut: "mashhur" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Même quand le pèlerinage est manqué, la bête reste due.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : pèlerinage invalide, la bête reste due ; pèlerinage manqué et terminé par une ʿoumra, « فَيَسْقُطُ عَنْهُ دَمُ التَّعَدِّي », cette bête ne l'est plus (al-Dardīr).",
    tarjih_hattab: "La phrase de Khalīl laisse croire à un désaccord sur le pèlerinage invalide. Al-Ḥaṭṭāb précise qu'il n'en connaît pas : on discute seulement du pèlerinage manqué.",
    tanbihat: [
      "Celui qui a manqué ʿArafa et choisit de rester en état de pèlerinage jusqu'à l'année suivante doit toujours la bête (al-Ḥaṭṭāb).",
      "Pèlerinage invalide : cela fait deux bêtes, l'une pour le lieu d'entrée, l'autre pour l'avoir rendu invalide (ʿUlaysh)."
    ],
    divergences: [],
    exemple: "Onésime n'a pas vu ʿArafa. L'autocar est tombé en panne, la nuit est passée, et le jour s'est levé sur la route. À l'hôtel, il fait ses comptes sur une serviette en papier. « Une bête pour le lieu d'entrée... » Hermine, à la table d'à côté, pose sa main sur la serviette. « Celle-là, tu peux la rayer. » « Pourquoi ? » « Tu voulais réparer quoi ? Il n'y a plus rien à réparer. » Onésime la raye. Cela ne le console pas. Un peu, quand même.",
    erreurs_frequentes: [
      "Croire qu'un pèlerinage devenu invalide s'arrête tout de suite.",
      "Croire que celui qui a manqué ʿArafa ne doit plus rien du tout : le reste est expliqué plus loin dans le livre."
    ],
    termes: [
      { ar: "إِفْسَادُ الْحَجِّ", translit: "ifsâdou l-hajj", def: "Rendre son pèlerinage invalide, par exemple par un rapport conjugal : on le termine quand même, puis on le refait." },
      { ar: "فَوَاتُ الْحَجِّ", translit: "fawâtou l-hajj", def: "Pèlerinage manqué : on n'était pas à ʿArafa au moment fixé." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "الْوُقُوفُ بِعَرَفَةَ", translit: "al-wouqoûfou bi-ʿarafa", def: "Fait de se tenir à ʿArafa au moment fixé : sans cela, pas de pèlerinage." }
    ],
    quiz: [
      { q: "Quelqu'un doit une bête pour le lieu d'entrée, puis rend son pèlerinage invalide. Que devient cette bête ?", choix: ["Elle reste due", "Elle disparaît", "Elle est remplacée par un jeûne", "Elle est due par son conjoint"], bonne: 0, explication: "« وَلَا يَسْقُطُ الدَّمُ بِالْإِفْسَادِ » (Khalīl, dans ses Manāsik, par al-Mawwāq)." },
      { q: "Pourquoi ne la doit-on plus quand on a manqué ʿArafa et terminé par une ʿoumra ?", choix: ["Parce que l'on est triste", "Parce que l'on a déjà payé l'hôtel", "Parce que ce pèlerinage n'existe plus", "Parce que la ʿoumra coûte plus cher"], bonne: 2, explication: "« وَلَا فَائِدَةَ فِي جُبْرَانِ عِبَادَةٍ قَدْ عُدِمَتْ مِنْ أَصْلِهَا » (al-Kharashī)." },
      { q: "Mise en situation : Onésime a manqué ʿArafa, mais décide de rester en état de pèlerinage jusqu'à l'année suivante. Doit-il cette bête ?", choix: ["Non, elle est tombée", "Oui, elle reste due", "Non, s'il est malade", "Non, sauf s'il est riche"], bonne: 1, explication: "« فَإِنْ بَقِيَ عَلَى إحْرَامِهِ لِقَابِلٍ فَعَلَيْهِ الدَّمُ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "44" },
    alertes: [
      "Texte de Mawāhib (569/1153) : « لَا يَسْقُطُ عَنْهُ دَمُ مُجَاوَزَةِ الْمِيقَاتِ إلَّا بِالْإِفْسَادِ » (« la bête ne tombe que si l'on rend le pèlerinage invalide ») ; le mot « إلَّا » est en trop : « elle ne tombe pas » (al-Mawwāq, 21611/1141 ; al-Dardīr) (n° 2200). Le sens s'inverse.",
      "Texte d'al-ʿAdawī (91/660) : « لَمْ يُفْتِهِ » (« ne lui a pas donné de réponse ») ; lire « لَمْ يَفُتْهُ », « ne l'a pas manqué » (al-Dardīr) (n° 2201). Le sens change.",
      "Ce que doit encore celui qui a manqué ʿArafa, ou rendu son pèlerinage invalide, est expliqué plus loin par Khalīl. Cette fiche ne parle que de la bête due pour le lieu d'entrée.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 25–26 (Shamela 21604, pages 575–576) ; témoins : al-Kharashī et al-ʿAdawī (91/660) ; al-Mawwāq (21611/1141–1142) ; ʿUlaysh (21614/755)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-04-syn",
    type: "synthese",
    kitab: "haj", bab: "01", fasl: "04",
    titre: "Entrer en état de pèlerinage : quand, et où ?",
    quiz: [
      { q: "Par quoi entre-t-on en état de pèlerinage, selon l'avis le plus fort ?", choix: ["Par les vêtements blancs", "Par le premier tour de la Kaʿba", "Par une parole en arabe", "Par l'intention seule"], bonne: 3, explication: "« وَالرَّاجِحُ النِّيَّةُ فَقَطْ » (al-Dardīr). Fiche 01." },
      { q: "À partir de quel jour peut-on commencer son pèlerinage sans que ce soit déconseillé ?", choix: ["Le 1er chawwâl", "Le 1er ramadan", "Le jour de ʿArafa", "Le 1er mouharram"], bonne: 0, explication: "« وَوَقْتُهُ لِلْحَجِّ شَوَّالٌ لِآخِرِ الْحِجَّةِ » (Khalīl). Fiches 02 et 03." },
      { q: "Un pèlerin veut ajouter une ʿoumra après son pèlerinage. Quand la commence-t-il sans souci ?", choix: ["Le jour du sacrifice", "Le lendemain de ʿArafa", "Dès qu'il quitte Minā", "Après le coucher du soleil du quatrième jour de la fête"], bonne: 3, explication: "« وَقَبْلَ غُرُوبِ الرَّابِعِ » (Khalīl). Fiche 06b." },
      { q: "Tu es à La Mecque et tu veux faire une ʿoumra. D'où pars-tu ?", choix: ["De ton hôtel", "De l'extérieur du territoire sacré", "De l'intérieur de la mosquée", "De ʿArafa seulement"], bonne: 1, explication: "« وَلَهَا وَلِلْقِرَانِ الْحِلُّ » (Khalīl). Fiches 10 et 10b." },
      { q: "Combien de lieux d'entrée y a-t-il pour ceux qui viennent de loin ?", choix: ["Deux", "Trois", "Cinq", "Dix"], bonne: 2, explication: "« وَإِلَّا فَلَهُمَا ذُو الْحُلَيْفَةِ وَالْجُحْفَةُ وَيَلَمْلَمُ وَقَرْنٌ وَذَاتُ عِرْقٍ » (Khalīl). Fiche 13." },
      { q: "Ta route ne passe par aucun de ces lieux. Que fais-tu ?", choix: ["Je n'ai rien à faire", "J'attends La Mecque", "Je fais un long détour", "J'entre à la hauteur de l'un d'eux"], bonne: 3, explication: "« وَحَيْثُ حَاذَى وَاحِدًا أَوْ مَرَّ » (Khalīl). Fiche 15." },
      { q: "Mise en situation : Berthe a ses règles en arrivant à Dhou l-Ḥoulayfa. Que lui conseille-t-on ?", choix: ["De se laver et d'entrer en état de pèlerinage tout de suite", "De rentrer chez elle", "D'attendre une semaine", "De sacrifier une bête"], bonne: 0, explication: "« وَإِنْ لِحَيْضٍ رُجِيَ رَفْعُهُ » (Khalīl). Fiche 18." },
      { q: "Avant de mettre son intention, que fait-on ?", choix: ["On se rase la tête", "On coupe ses ongles et l'on garde ses cheveux", "On se parfume beaucoup", "On ne se lave plus"], bonne: 1, explication: "« وَإِزَالَةِ شَعَثِهِ » (Khalīl). Fiche 20." },
      { q: "Mise en situation : Armande va à La Mecque une fois par an, pour voir sa sœur. Doit-elle être en état de pèlerinage pour y entrer ?", choix: ["Non, c'est une visite de famille", "Non, sauf en ramadan", "Seulement si sa sœur le demande", "Oui"], bonne: 3, explication: "« وَإِلَّا وَجَبَ الْإِحْرَامُ » (Khalīl). Fiche 25." },
      { q: "Tu as passé ton lieu d'entrée sans mettre ton intention, et tu as le temps de revenir. Que fais-tu ?", choix: ["Je mets mon intention sur place", "Je continue sans rien", "Je reviens, j'entre là-bas, et je ne dois rien", "Je paie une bête et je reviens"], bonne: 2, explication: "« وَإِلَّا رَجَعَ وَإِنْ شَارَفَهَا وَلَا دَمَ وَإِنْ عَلِمَ » (Khalīl). Fiches 26 et 27." }
    ],
    verification: "verifie"
  },
  /* Unité 369 — haj-01-05-01 à -08 : l'intention, la préciser ou non, l'oublier */
  {
    id: "haj-01-05-01",
    kitab: "haj", bab: "01", fasl: "05", ordre: 1,
    titre: "C'est l'intention qui fait entrer en état de pèlerinage",
    titre_ar: "وَإِنَّمَا يَنْعَقِدُ بِالنِّيَّةِ",
    objectif: "Savoir ce qui fait vraiment entrer en état de pèlerinage.",
    matn: "وَإِنَّمَا يَنْعَقِدُ بِالنِّيَّةِ",
    regle_pratique: "C'est ton intention qui te fait entrer en état de pèlerinage. Tu décides, dans ton cœur, de commencer un pèlerinage ou une ʿoumra, maintenant. Le jour prévu, le billet ou les vêtements blancs ne le font pas à ta place.",
    qualification: {
      hukm: "fard",
      nature: "rukn",
      effet_si_omis: "Sans intention, on n'est pas en état de pèlerinage : rien n'a commencé."
    },
    explication: "Tu as peut-être décidé il y a six mois. Tu as payé, compté les jours, prévenu tout le monde. Est-ce que cela suffit ? Non : ça, c'est un projet. L'intention dont on parle ici se fait au moment où l'on entre. Les savants ont pris un cas amusant. Un homme jure : « Le jour où je parle à Untel, je suis en état de pèlerinage. » Il lui parle. Y est-il, d'un seul coup, comme par une porte automatique ? Mālik et Ibn al-Qāsim disent non. Il devra le vouloir, ce jour-là, pour de bon. Un acte d'adoration a besoin d'un cœur présent.",
    aqwal: [
      { auteur: "Mālik et Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Celui qui a dit « le jour où je lui parle, je suis en état de pèlerinage » n'y est pas tant qu'il n'y entre pas lui-même.", statut: "non_precise" },
      { auteur: "Saḥnoūn (par al-Ḥaṭṭāb)", avis: "Il y est dès qu'il lui parle, sans rien faire de plus.", statut: "non_precise" },
      { auteur: "Khalīl (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "L'avis de Saḥnoūn pose un vrai problème : c'est un acte d'adoration, il lui faut une intention.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « هُوَ النِّيَّةُ فَقَطْ », c'est l'intention, et elle seule (al-Dardīr). Voir la fiche 04.",
    tarjih_hattab: "Ibn Ghāzī se servait de l'exemple d'Untel pour prouver que l'intention seule suffit. Al-Ḥaṭṭāb corrige : la règle qu'il en tire est celle de Saḥnoūn, pas celle de Mālik.",
    tanbihat: [
      "L'intention, c'est vouloir, dans son cœur, entrer dans ce que le pèlerinage ou la ʿoumra rend sacré, avec ses interdits (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "Dans le salon d'Honorine, le calendrier est barré de rouge jusqu'au 12. Sur la photo du 12, elle a écrit : PÈLERINAGE. Et voilà, on est le 12. « Alors, ça y est, dit son petit-fils, tu es en état de pèlerinage ? » « Pas encore. » « Mais c'est écrit ! » Honorine rit. « C'est le calendrier qui l'a écrit. Moi, je n'ai encore rien dit à Dieu. » Elle ferme sa valise. « Ce sera tout à l'heure, là-bas. Et ce sera moi. »",
    erreurs_frequentes: [
      "Croire qu'on est en état de pèlerinage parce que la date est arrivée.",
      "Prendre une décision ancienne pour l'intention du départ."
    ],
    termes: [
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." },
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." },
      { ar: "رُكْن", translit: "roukn", def: "Pilier : partie constitutive d'un acte, à l'intérieur de celui-ci, au contraire de la condition." }
    ],
    quiz: [
      { q: "Qu'est-ce qui te fait entrer en état de pèlerinage ?", choix: ["Mon billet", "Mes vêtements blancs", "La date du départ", "Mon intention, au moment où je commence"], bonne: 3, explication: "« بِأَنْ يَنْوِيَ فِي قَلْبِهِ الدُّخُولَ فِي حُرُمَاتِ الْحَجِّ » (al-Dasūqī)." },
      { q: "Quelqu'un a dit : « Le jour où je parle à mon cousin, je suis en état de pèlerinage. » Il lui parle. Que dit Mālik ?", choix: ["Il n'y est pas tant qu'il n'y entre pas lui-même", "Il y est aussitôt", "Son cousin y est aussi", "Il doit une bête"], bonne: 0, explication: "« أَنَّهُ لَا يَكُونُ مُحْرِمًا بِذَلِكَ حَتَّى يُنْشِئَ الْإِحْرَامَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Honorine se réveille le matin prévu pour son départ. Rien d'autre ne s'est passé. Où en est-elle ?", choix: ["Elle est en état de pèlerinage", "Elle ne peut plus se parfumer", "Elle n'a pas encore commencé", "Elle a fini"], bonne: 2, explication: "« فَإِنَّ الْإِحْرَامَ عِبَادَةٌ تَفْتَقِرُ إلَى نِيَّةٍ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "44" },
    alertes: [
      "Texte de Mawāhib (569/1153) : « تُفْتَقَرُ إلَيَّ نِيَّةٍ » (« on a besoin de moi, d'une intention ») ; lire « تَفْتَقِرُ إلَى نِيَّةٍ », « elle a besoin d'une intention » (ʿUlaysh, 21614/756) (n° 2202). Le sens change.",
      "Texte de ʿUlaysh (21614/756) : « قَوْلَ سَحْنُونٍ وَخَلِيلٍ وَهُوَ حَقِيقٌ » (« l'avis de Saḥnoūn et de Khalīl ») ; lire « قَوْلَ سَحْنُونٍ، خَلِيلٌ: وَهُوَ حَقِيقٌ » : Khalīl critique cet avis, il ne le suit pas (569/1153) (n° 2203). Le sens s'inverse.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 26 (Shamela 21604, page 576) ; témoins : al-Kharashī et al-ʿAdawī (91/660) ; al-Mawwāq (21611/1142) ; ʿUlaysh (21614/755–756) ; at-Tawḍīḥ (14442/1013)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-02",
    kitab: "haj", bab: "01", fasl: "05", ordre: 2,
    titre: "Même si les mots disent autre chose que l'intention",
    titre_ar: "وَإِنْ خَالَفَهَا لَفْظُهُ",
    objectif: "Savoir que faire quand la langue a dit autre chose que le cœur.",
    matn: "وَإِنْ خَالَفَهَا لَفْظُهُ",
    regle_pratique: "Tu voulais une chose, et ta bouche en a dit une autre ? C'est ton intention qui compte. Tu voulais le pèlerinage seul et tu as dit « pèlerinage et ʿoumra » : tu fais le pèlerinage seul.",
    qualification: {
      hukm: "fard",
      nature: "rukn",
      effet_si_omis: "Rien à refaire : les mots dits par erreur ne changent pas ce que l'on a commencé."
    },
    explication: "L'émotion, la foule, la fatigue : la langue fourche. On en rit dans la vie courante, mais ici on s'affole : « Qu'est-ce que je viens de commencer ? » Ce que tu voulais. Les mots servent à montrer ce qu'il y a dans le cœur. S'ils se trompent, on ne va pas croire les mots contre le cœur ! Il y a pourtant une limite, et elle est logique. Celui qui, sur le moment, a vraiment voulu les deux ne peut pas dire ensuite : « Au départ, je pensais au pèlerinage seul. » Là, ce n'est pas la langue qui a changé. C'est lui.",
    aqwal: [
      { auteur: "Ibn al-Ḥājib (par al-Ḥaṭṭāb)", avis: "Si l'intention et la parole diffèrent, on suit l'intention : c'est l'avis le plus juste.", statut: "non_precise" },
      { auteur: "Mālik (par Ibn al-Qāsim, cité par al-Mawwāq)", avis: "Il voulait le pèlerinage seul, et il a parlé de ʿoumra par erreur : cela ne compte pas, il continue son pèlerinage.", statut: "non_precise" },
      { auteur: "Khalīl (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "Personne, dans l'école, n'a dit clairement que l'on suivrait la parole.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : l'intention compte, « وَإِنْ خَالَفَهَا لَفْظُهُ », même si les mots disent autre chose (al-Dardīr, avec Khalīl).",
    tarjih_hattab: "Al-Ḥaṭṭāb trouve clair ce que dit Sanad : celui qui pensait d'abord au pèlerinage seul, puis, par distraction, a commencé les deux avec l'intention des deux, reste lié par les deux.",
    tanbihat: [
      "Même celui qui a dit exprès autre chose que son intention est engagé par son intention ; la prière est plus stricte sur ce point (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "Fulbert a répété sa phrase tout le trajet. Et devant tout le monde, d'une voix forte, il s'est trompé. Il a dit « ʿoumra ». Il plaque sa main sur sa bouche. « Je voulais dire pèlerinage ! Je peux recommencer ? » Le vieux monsieur assis à côté ne lève même pas les yeux de son chapelet. « Quand tu appelles ton fils par le nom de son frère, tu changes de fils ? » « Non... » « Bon », dit le vieux monsieur.",
    erreurs_frequentes: [
      "Recommencer plusieurs fois parce que la phrase était mal dite.",
      "Dire « ma langue s'est trompée », alors que l'on a changé d'avis après coup."
    ],
    termes: [
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." },
      { ar: "إِفْرَاد", translit: "ifrâd", def: "Faire le pèlerinage seul, sans y joindre de ʿoumra." },
      { ar: "قِرَان", translit: "qirân", def: "Réunir la ʿoumra et le pèlerinage en une seule fois, par l'intention." }
    ],
    quiz: [
      { q: "Tu voulais le pèlerinage seul, et tu as dit « ʿoumra » par erreur. Que fais-tu ?", choix: ["Une ʿoumra", "Un pèlerinage seul", "Les deux", "Rien : tout est annulé"], bonne: 1, explication: "« فَلَيْسَ بِشَيْءٍ وَهُوَ عَلَى حَجِّهِ » (Ibn al-Qāsim, de Mālik, par al-Mawwāq)." },
      { q: "Quand le cœur et la bouche ne disent pas la même chose, lequel suit-on ?", choix: ["La bouche", "Le dernier qui a parlé", "Aucun des deux", "Le cœur"], bonne: 3, explication: "« أَنَّ الْمُعْتَبَرَ مَا نَوَاهُ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Fulbert a bien voulu commencer les deux à la fois. Une heure après, il dit : « Au début, je pensais au pèlerinage seul. » Que se passe-t-il ?", choix: ["Il reste engagé pour les deux", "Il fait le pèlerinage seul", "Il choisit au hasard", "Il redevient libre"], bonne: 0, explication: "« فَلَا يَنْفَعُهُ ذَلِكَ بَعْدَ مَا وَقَعَ الْقِرَانُ » (Sanad, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "44" },
    alertes: [
      "Texte de Mawāhib (569/1153) : « فَإِنَّ هَذَا وَقَّتَ الْإِحْرَامَ بِنِيَّةِ الْقِرَانِ، وَلَفَظَ بِالْقِرَانِ يُخَالِفُ » ; la phrase est abîmée. Nous comprenons, d'après la suite : celui-là a voulu les deux et dit les deux, « بِخِلَافِ », à la différence du cas de Khalīl (n° 2204). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 26 (Shamela 21604, page 576) ; témoins : al-Kharashī et al-ʿAdawī (91/660) ; al-Mawwāq (21611/1142–1143) ; ʿUlaysh (21614/755–756) ; at-Tawḍīḥ (14442/1048)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-03",
    kitab: "haj", bab: "01", fasl: "05", ordre: 3,
    titre: "Un mot de travers n'oblige à rien ; l'intention compte même au milieu d'un rapport conjugal, mais ce pèlerinage sera à refaire",
    titre_ar: "وَلَا دَمَ وَإِنْ بِجِمَاعٍ",
    objectif: "Connaître deux cas limites : la parole qui se trompe, et l'intention mise au milieu d'un rapport conjugal.",
    matn: "وَلَا دَمَ وَإِنْ بِجِمَاعٍ",
    regle_pratique: "Si tes mots se sont trompés, tu ne dois aucune bête pour cela. Autre chose : on ne met pas son intention pendant un rapport conjugal. Celui qui le fait est bien en état de pèlerinage, mais ce pèlerinage est invalide : il doit le finir, le refaire et sacrifier une bête.",
    qualification: {
      hukm: "wajib",
      nature: "mubtil",
      effet_si_omis: "Intention mise pendant un rapport conjugal : le pèlerinage est invalide dès le départ. On doit le terminer, le refaire et sacrifier une bête."
    },
    explication: "Khalīl met deux sujets côte à côte, et l'on peut s'y perdre. Al-Ḥaṭṭāb les sépare. Le premier finit la fiche précédente : la langue a fourché, on ne paie rien. Le second est un cas d'école, qui montre la force de l'intention. Même là, elle « prend ». Et c'est bien le problème : la personne entre dans un état où ce rapport est interdit, au moment même où elle l'a. Son pèlerinage naît donc abîmé. Pourquoi être si sévère, quand le jeûneur surpris par l'aube, lui, n'a qu'à s'arrêter ? Parce que l'aube arrive toute seule. L'intention, c'est toi qui choisis quand la mettre.",
    aqwal: [
      { auteur: "Mālik (premier avis)", avis: "Celui dont les mots se sont trompés ne doit pas de bête.", statut: "non_precise" },
      { auteur: "Mālik (dernier avis, dans al-ʿOutbiyya) et Ibn al-Qāsim (par al-Dasūqī)", avis: "Il doit une bête.", statut: "non_precise" },
      { auteur: "Khalīl, dans ses Manāsik (par al-Ḥaṭṭāb)", avis: "Le premier avis est le plus logique.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Celui qui met son intention pendant un rapport conjugal est engagé dans un pèlerinage invalide : il le finit et le refait.", statut: "non_precise" }
    ],
    muatamad: "Confirmé pour les deux : pas de bête « لِهَذِهِ الْمُخَالَفَةِ », pour cette différence entre les mots et l'intention ; et le pèlerinage commencé pendant un rapport est invalide : « وَيُتِمُّهُ وَيَقْضِيهِ وَيُهْدِي », il le finit, le refait et sacrifie une bête (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb pense que cette personne doit s'arrêter aussitôt, comme pour le jeûne. Il précise qu'il n'a trouvé aucun savant qui l'ait écrit.",
    tanbihat: [
      "Si l'on voulait réunir la ʿoumra et le pèlerinage, on doit la bête de cette façon de faire, même si l'on a dit autre chose (al-Dardīr)."
    ],
    divergences: [
      "Quelqu'un entre en état de pèlerinage en se réservant le droit d'avoir des rapports. Al-Ḥaṭṭāb cite un livre pour qui il n'est pas entré du tout, et invite à y réfléchir. Al-Dasūqī : l'avis sur lequel on s'appuie est qu'il est bien entré, et que sa réserve ne compte pas."
    ],
    exemple: "« J'ai dit “les deux” au lieu de “pèlerinage”, explique Octavie au téléphone. Combien je dois ? » Au bout du fil, sa sœur, qui a étudié ces choses-là, cherche une page. « Tu voulais quoi ? » « Le pèlerinage seul. » « Alors rien. » « Tu es sûre ? J'avais déjà sorti ma carte. » « Range ta carte, Octavie. On ne fait pas payer les langues qui fourchent. » Un silence. « Tant mieux, dit Octavie, avec la mienne je serais ruinée. »",
    erreurs_frequentes: [
      "Croire qu'un mot de travers coûte une bête.",
      "Croire qu'un pèlerinage invalide s'arrête tout de suite : on le termine quand même."
    ],
    termes: [
      { ar: "إِفْسَادُ الْحَجِّ", translit: "ifsâdou l-hajj", def: "Rendre son pèlerinage invalide, par exemple par un rapport conjugal : on le termine quand même, puis on le refait." },
      { ar: "جِمَاع", translit: "jimâʿ", def: "Rapport conjugal." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Tes mots ont dit autre chose que ton intention. Que dois-tu, selon l'avis retenu ?", choix: ["Une bête", "Deux bêtes", "Rien pour cette erreur", "Dix jours de jeûne"], bonne: 2, explication: "« وَالْأَوَّلُ أَقْيَسُ » (Khalīl, dans ses Manāsik, par al-Dasūqī) : le premier avis de Mālik, sans bête." },
      { q: "Pourquoi est-on plus sévère que pour le jeûneur surpris par l'aube ?", choix: ["Parce que le voyage coûte cher", "Parce qu'on choisit le moment de son intention, mais pas celui de l'aube", "Parce que l'aube est plus longue", "Parce que le jeûne ne compte pas"], bonne: 1, explication: "« فَإِنَّهُ لَا اخْتِيَارَ لَهُ فِي طُلُوعِ الْفَجْرِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : un homme demande : « Si je mets mon intention à ce moment-là, est-ce que cela annule tout, et je rentre chez moi ? » Que lui répond-on ?", choix: ["Oui, il n'a rien commencé", "Oui, s'il paie une bête", "Oui, s'il est marié", "Non : il est engagé, il finit ce pèlerinage, le refait et sacrifie une bête"], bonne: 3, explication: "« وَيَنْعَقِدُ فَاسِدًا وَيُتِمُّهُ وَيَقْضِيهِ وَيُهْدِي » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "44–45" },
    alertes: [
      "Sur la bête due pour une erreur de mots, al-Dasūqī et ʿUlaysh rappellent que Mālik a changé d'avis et l'a demandée. Al-Dardīr garde la règle de Khalīl, sans bête.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 26 (Shamela 21604, page 576) ; témoins : al-Kharashī et al-ʿAdawī (91/660–661) ; al-Mawwāq (21611/1142–1143) ; ʿUlaysh (21614/756) ; at-Tawḍīḥ (14442/1048)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-04",
    kitab: "haj", bab: "01", fasl: "05", ordre: 4,
    titre: "Faut-il ajouter une parole ou un geste ? Khalīl dit oui ; l'avis le plus fort dit non",
    titre_ar: "مَعَ قَوْلٍ أَوْ فِعْلٍ تَعَلَّقَا بِهِ",
    objectif: "Savoir si l'intention suffit, ou s'il faut y ajouter une parole ou un geste.",
    matn: "مَعَ قَوْلٍ أَوْ فِعْلٍ تَعَلَّقَا بِهِ",
    regle_pratique: "Dès que tu as l'intention, tu es en état de pèlerinage, même si tu n'as encore rien dit ni rien fait. Dis quand même « labbayka », et que l'homme retire ses vêtements cousus : c'est obligatoire aussi, mais c'est une autre obligation.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Sans parole ni geste, on est quand même en état de pèlerinage, selon l'avis le plus fort. La formule « labbayka » et le retrait des vêtements cousus restent obligatoires, chacun de son côté."
    },
    explication: "Voici un désaccord entre grands savants, et il est utile de le voir de près. Pour Khalīl, l'intention est comme une clé : il faut encore la tourner. Une parole, « labbayka » par exemple, ou un geste, comme se mettre en route. Pour les autres, la clé, c'est déjà la porte ouverte : le jeûneur aussi commence par sa seule intention, sans un mot. C'est ce second avis qui l'a emporté. Concrètement, qu'est-ce que cela change ? Un seul instant : celui où tu as voulu, et où tu n'as encore rien dit. Pour l'avis retenu, tu y es déjà. Donc, déjà, plus de parfum.",
    aqwal: [
      { auteur: "Khalīl, dans ses Manāsik (par al-Ḥaṭṭāb)", avis: "Il faut l'intention, avec une parole ou un geste qui touche au pèlerinage.", statut: "mashhur" },
      { auteur: "al-Lakhmī, Ibn Bachîr et Ibn Shās (par al-Kharashī)", avis: "L'intention seule ne suffit pas.", statut: "non_precise" },
      { auteur: "Le cadi ʿAbd al-Wahhāb, al-Māzarī, Ibn al-ʿArabī et Sanad (par al-Ḥaṭṭāb et al-ʿAdawī)", avis: "L'intention seule suffit.", statut: "non_precise" },
      { auteur: "al-Dardīr", avis: "L'intention seule suffit ; ce que Khalīl a suivi est faible.", statut: "rajih" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Dire « Allâhou akbar » ou « lâ ilâha illa Llâh » en voulant entrer en état de pèlerinage suffit aussi comme parole.", statut: "non_precise" }
    ],
    muatamad: "Contre la lettre de Khalīl. « ثُمَّ الرَّاجِحُ أَنَّ الْإِحْرَامَ هُوَ النِّيَّةُ فَقَطْ », l'avis le plus fort est que l'intention suffit (al-Dardīr). Confirmé par al-Dasūqī et al-ʿAdawī.",
    tarjih_hattab: null,
    tanbihat: [
      "Dans at-Tawḍīḥ, Khalīl lui-même trouve que le texte d'al-Moudawwana va plutôt dans le sens de l'intention seule.",
      "La parole ou le geste doit toucher au pèlerinage : vendre ou écrire ne compte pas (al-Dasūqī)."
    ],
    divergences: [
      "Al-Ḥaṭṭāb donne l'avis de Khalīl comme le plus répandu. Al-Dardīr, al-Dasūqī et al-ʿAdawī retiennent l'autre : l'intention seule."
    ],
    exemple: "Gaspard a fermé les yeux. Il a voulu, de tout son cœur. Quand il les rouvre, son ami lui tend un flacon. « Tiens, un peu de parfum avant de commencer. » Gaspard recule. « Je ne peux plus. » « Mais tu n'as rien dit ! » « J'ai commencé quand même. » L'ami regarde le flacon, puis Gaspard, assis tranquillement sur son sac. « Ça ne se voit pas. » « Non, dit Gaspard. Ça ne se voit pas. » Et il dit « labbayka », doucement, pour la première fois.",
    erreurs_frequentes: [
      "Croire que l'on peut encore se parfumer tant que l'on n'a pas parlé.",
      "Croire que, puisque l'intention suffit, on peut laisser « labbayka »."
    ],
    termes: [
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." },
      { ar: "تَلْبِيَة", translit: "talbiya", def: "Formule « labbayka Llâhoumma labbayk » que le pèlerin répète ; même règle que l'adhān pour le salut." },
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." }
    ],
    quiz: [
      { q: "Selon l'avis le plus fort, que faut-il pour être en état de pèlerinage ?", choix: ["L'intention, et cela suffit", "L'intention et un témoin", "Une parole, sans intention", "L'intention et une bête"], bonne: 0, explication: "« ثُمَّ الرَّاجِحُ أَنَّ الْإِحْرَامَ هُوَ النِّيَّةُ فَقَطْ » (al-Dardīr)." },
      { q: "Et « labbayka », alors ?", choix: ["C'est interdit", "C'est facultatif", "C'est obligatoire, mais à part", "C'est réservé au guide"], bonne: 2, explication: "« وَأَمَّا التَّلْبِيَةُ وَالتَّجَرُّدُ فَكُلٌّ مِنْهُمَا وَاجِبٌ عَلَى حِدَتِهِ » (al-Dasūqī)." },
      { q: "Mise en situation : Gaspard a mis son intention, sans rien dire. On lui propose du parfum. Que répond-il ?", choix: ["« Volontiers, je n'ai pas parlé »", "« Non, je suis déjà en état de pèlerinage »", "« Oui, mais un peu »", "« Demande au guide »"], bonne: 1, explication: "« وَبِهِ صُرِّحَ فِي التَّلْقِينِ وَالْمُعَلِّمِ وَالْقَبَسِ » (al-Dasūqī) : ces livres disent clairement que l'intention suffit." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "45–46" },
    alertes: [
      "Texte d'al-Mawwāq (21611/1144) : « يَنْعَقِدُ الْإِحْرَامُ بِالْقَوْلِ وَالنِّيَّةُ الْمُقْتَرِنَةُ بِقَوْلٍ أَوْ فِعْلٍ » (« par la parole, et l'intention accompagnée d'une parole… ») ; lire « بِالنِّيَّةِ الْمُقْتَرِنَةِ », « par l'intention accompagnée d'une parole ou d'un geste », d'après la suite (n° 2205). Le sens change.",
      "ʿUlaysh (21614/756) range « Allâhou akbar » parmi les paroles sans lien avec le pèlerinage. Al-Ḥaṭṭāb rapporte le contraire d'Ashhab, quand on le dit pour entrer en état de pèlerinage.",
      "Al-Ḥaṭṭāb parle aussi des marques posées sur la bête offerte (un collier, une entaille) : avec l'intention, suffisent-elles comme geste ? Les récits diffèrent. Avec l'avis retenu, la question ne se pose plus.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 26 (Shamela 21604, page 576) ; témoins : al-Kharashī et al-ʿAdawī (91/661) ; al-Mawwāq (21611/1142, 1144) ; ʿUlaysh (21614/756–757) ; at-Tawḍīḥ (14442/1013)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-05",
    kitab: "haj", bab: "01", fasl: "05", ordre: 5,
    titre: "On peut préciser ce que l'on commence, ou le laisser ouvert",
    titre_ar: "بَيَّنَ أَوْ أَبْهَمَ",
    objectif: "Savoir si l'on peut entrer en état de pèlerinage sans dire pour quoi.",
    matn: "بَيَّنَ أَوْ أَبْهَمَ",
    regle_pratique: "Le mieux est de savoir ce que tu commences : un pèlerinage, une ʿoumra, ou les deux. Mais si tu entres en état de pèlerinage sans le préciser, c'est valable. Décide seulement avant de faire quoi que ce soit.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Ne pas préciser n'annule rien. Mais on ne commence aucun geste avant d'avoir choisi."
    },
    explication: "« J'entre, pour Dieu. » Et rien de plus. C'est un peu comme monter dans le train avant de savoir où l'on descend. Est-ce permis ? Oui. Tu es bien en état de pèlerinage, avec tout ce que cela interdit. Mais tu restes sur le quai, en quelque sorte : pas de tours, pas de trajets, tant que tu n'as pas choisi. Pourquoi ? Parce que ces gestes n'ont pas le même sens selon ce que tu fais. Les mêmes sept tours sont un pilier dans la ʿoumra, et une simple arrivée dans le pèlerinage. Il faut bien savoir lesquels tu fais.",
    aqwal: [
      { auteur: "al-Ḥaṭṭāb", avis: "On est en état de pèlerinage, que l'on ait précisé ou non.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Le mieux est de préciser : pèlerinage ou ʿoumra.", statut: "non_precise" },
      { auteur: "Ibn al-Ḥājib (par al-Ḥaṭṭāb)", avis: "Entrer sans préciser est permis, et l'on choisit ensuite.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est valable, « لَكِنْ لَا يَفْعَلُ شَيْئًا إلَّا بَعْدَ التَّعْيِينِ », mais il ne fait rien avant d'avoir choisi (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui n'a jamais fait le pèlerinage et qui veut « un pèlerinage », sans dire si c'est l'obligatoire, fait bien l'obligatoire (Sanad, par al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Le guide passe dans l'allée du car. « Tout le monde a mis son intention ? » « Oui ! » répond Mathurin, très fier. « Et tu fais quoi ? » « Comment ça, je fais quoi ? » « ʿOumra ? Pèlerinage ? Les deux ? » Mathurin ouvre la bouche, la referme. « Je suis entré, dit-il enfin. Je n'ai pas demandé où. » Tout le car rit, et le guide aussi. « Ce n'est pas grave. Mais tu me réponds avant la Kaʿba, d'accord ? »",
    erreurs_frequentes: [
      "Croire que l'on n'est pas en état de pèlerinage tant que l'on n'a pas choisi : les interdits commencent tout de suite.",
      "Commencer ses tours en se disant « on verra après »."
    ],
    termes: [
      { ar: "الْإِحْرَامُ الْمُبْهَمُ", translit: "al-ihrâmou l-moubham", def: "Entrer en état de pèlerinage sans préciser si c'est pour le pèlerinage, pour la ʿoumra, ou pour les deux." },
      { ar: "نُسُك", translit: "nousouk", def: "Les rites du pèlerinage." },
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." }
    ],
    quiz: [
      { q: "Tu es entré en état de pèlerinage sans préciser. Est-ce valable ?", choix: ["Non, il faut recommencer", "Non, sauf à La Mecque", "Oui, contre une bête", "Oui, et je choisirai ensuite"], bonne: 3, explication: "« أَنَّ الْإِحْرَامَ يَنْعَقِدُ سَوَاءٌ بَيَّنَ النُّسُكَ » (al-Ḥaṭṭāb)." },
      { q: "Qu'est-ce qui est le mieux ?", choix: ["Ne rien préciser", "Préciser ce que l'on commence", "Laisser choisir le guide", "Attendre d'avoir fini"], bonne: 1, explication: "« وَالْأَفْضَلُ فِي الْإِحْرَامِ أَنْ يُعَيِّنَ نُسُكَهُ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Mathurin arrive devant la Kaʿba. Il n'a toujours pas choisi. Que fait-il d'abord ?", choix: ["Ses tours", "Ses trajets", "Il choisit", "Il se rase la tête"], bonne: 2, explication: "« وَلَا يَفْعَلُ فِعْلًا إلَّا بَعْدَ التَّعْيِينِ » (Khalīl, dans ses Manāsik, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "46" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 26 (Shamela 21604, page 576) ; témoins : al-Kharashī et al-ʿAdawī (91/661–662) ; al-Mawwāq (21611/1144–1145) ; ʿUlaysh (21614/757) ; at-Tawḍīḥ (14442/1047)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-06",
    kitab: "haj", bab: "01", fasl: "05", ordre: 6,
    titre: "Celui qui n'a rien précisé choisit ensuite : plutôt le pèlerinage seul",
    titre_ar: "وَصَرَفَهُ لِحَجٍّ وَالْقِيَاسُ لِقِرَانٍ",
    objectif: "Savoir quoi choisir quand on est entré en état de pèlerinage sans préciser.",
    matn: "وَصَرَفَهُ لِحَجٍّ وَالْقِيَاسُ لِقِرَانٍ",
    regle_pratique: "Tu n'avais rien précisé, et il faut maintenant choisir ? Prends le pèlerinage seul : c'est ce qui est recommandé. Mais si les mois du pèlerinage n'ont pas encore commencé, choisis plutôt la ʿoumra.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "On peut choisir autre chose. Exception : si l'on a déjà fait ses tours sans avoir choisi, on en fait un pèlerinage."
    },
    explication: "Khalīl donne deux réponses, et les distingue avec soin. La première est la règle. La seconde, dit-il, serait « la logique » : prendre les deux ensemble, comme cela on est sûr de ne rien oublier. C'est tentant. Mais Mālik a répondu, et il a dit qu'il aimait mieux le pèlerinage seul. Quand on a la réponse du maître, on ne la remplace pas par un calcul. Reste une question de calendrier : commencer un pèlerinage avant ses mois est déconseillé. Dans ce cas, la ʿoumra vient toute seule.",
    aqwal: [
      { auteur: "Mālik (al-Mawwāziyya, par al-Ḥaṭṭāb)", avis: "Il aime mieux qu'il fasse le pèlerinage seul.", statut: "non_precise" },
      { auteur: "Zarroūq (par al-Ḥaṭṭāb)", avis: "On le compte comme un pèlerinage.", statut: "mashhur" },
      { auteur: "Ashhab (par Ibn ʿArafa, cité par al-Ḥaṭṭāb)", avis: "Le mieux est le pèlerinage seul ; la logique serait de réunir les deux.", statut: "non_precise" },
      { auteur: "Avis rapporté par at-Tawḍīḥ, sans attribution", avis: "La logique serait d'en faire une ʿoumra.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Ceux qui viennent de loin, comme les gens du Maghreb, font le pèlerinage : ils ne sont venus que pour lui.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَيُنْدَبُ صَرْفُهُ لِلْإِفْرَادِ », il est recommandé d'en faire un pèlerinage seul, dans les mois du pèlerinage ; avant ces mois, une ʿoumra (al-Dardīr). La « logique » dont parle Khalīl n'est pas suivie (al-Dasūqī).",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, « il en fait un pèlerinage » veut dire « c'est préférable ». Avant les mois du pèlerinage, il juge ce choix déconseillé.",
    tanbihat: [
      "Il a fait ses sept tours sans avoir choisi ? Il en fait un pèlerinage : ces tours comptent comme ceux de l'arrivée. Ils ne peuvent pas compter pour une ʿoumra, où ils sont un pilier et demandent une intention (Sanad, par al-Ḥaṭṭāb).",
      "Dans ce cas, il garde ses sept trajets pour plus tard, après le grand tour (Sanad, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Celui qui a déjà fait ses tours : al-Dardīr dit qu'il doit en faire un pèlerinage. Al-Bannānī répond que Sanad a seulement écrit « le mieux est… ». Al-Dasūqī défend al-Dardīr : la raison donnée par Sanad mène bien à une obligation."
    ],
    exemple: "« Bon, dit le guide, tu as réfléchi ? » Mathurin a fait une liste, avec deux colonnes. « Si je prends les deux ensemble, je suis tranquille : je ne rate rien. C'est mathématique. » « C'est vrai, c'est mathématique. » « Alors les deux ! » « Seulement, on a posé la question à Mālik, et il préférait le pèlerinage seul. » Mathurin regarde sa liste. Il y avait mis des couleurs. Il la plie, la range dans sa poche, et soupire. « Le pèlerinage seul », dit-il.",
    erreurs_frequentes: [
      "Choisir le pèlerinage alors que ses mois n'ont pas commencé.",
      "Croire que le mot « logique », chez Khalīl, annonce la règle à suivre."
    ],
    termes: [
      { ar: "الْإِحْرَامُ الْمُبْهَمُ", translit: "al-ihrâmou l-moubham", def: "Entrer en état de pèlerinage sans préciser si c'est pour le pèlerinage, pour la ʿoumra, ou pour les deux." },
      { ar: "إِفْرَاد", translit: "ifrâd", def: "Faire le pèlerinage seul, sans y joindre de ʿoumra." },
      { ar: "قِيَاس", translit: "qiyâs", def: "Analogie : étendre à un cas la règle d'un cas semblable, pour une cause commune." },
      { ar: "طَوَافُ الْقُدُومِ", translit: "tawâfou l-qoudoûm", def: "Les tours de l'arrivée : les premiers sept tours de la Kaʿba, faits par celui qui arrive pour le pèlerinage." }
    ],
    quiz: [
      { q: "Pendant les mois du pèlerinage, que choisir si l'on n'avait rien précisé ?", choix: ["Le pèlerinage seul", "La ʿoumra seule", "Les deux ensemble", "N'importe quoi, au hasard"], bonne: 0, explication: "« أَحَبُّ إلَيَّ أَنْ يُفْرِدَ » (Mālik, par al-Ḥaṭṭāb)." },
      { q: "Pourquoi ne suit-on pas la « logique » de prendre les deux ?", choix: ["Parce que c'est trop long", "Parce que c'est interdit", "Parce que c'est réservé aux Mecquois", "Parce que la réponse de l'école dit autre chose"], bonne: 3, explication: "« إلَّا أَنَّهُ غَيْرُ مُعَوَّلٍ عَلَيْهِ لِمُخَالَفَتِهِ لِلنَّصِّ » (al-Dasūqī)." },
      { q: "Mise en situation : Mathurin est entré en état de pèlerinage pendant le ramadan, sans préciser. Que lui conseille-t-on ?", choix: ["Un pèlerinage", "Une ʿoumra", "Les deux", "D'attendre sans rien faire"], bonne: 1, explication: "« وَإِنْ كَانَ قَبْلَهَا صَرَفَهُ نَدْبًا لِعُمْرَةٍ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "46–47" },
    alertes: [
      "Texte de Mawāhib (569/1155) : « وَصَرَفَهُ لِلْحَجِّ، وَالْقِيَاسُ: الْقِرَانُ » ; lire « لِحَجٍّ وَالْقِيَاسُ لِقِرَانٍ », comme al-Dardīr. Même sens (n° 2129).",
      "Texte de Mawāhib (569/1155) : « إذَا نَظَرَ الْإِحْرَامَ » (« s'il regarde ») ; lire « نَذَرَ », « s'il a fait vœu » : Sanad vient de parler de celui qui s'y est engagé (n° 2206). Le sens change.",
      "Texte de Mawāhib (569/1155) : « وَاَلَّذِي ظَهَرَ لِلذَّاكِرِينَ » (« à ceux qui invoquent Dieu ») ; al-ʿAdawī (91/661) : « لِلْمُذَاكِرِينَ », ceux qui en ont discuté (n° 2207). Le sens change.",
      "Texte d'al-Mawwāq (21611/1145) : « مِمَّنْ لَا يَقْصِدُ إلَى الْحَجِّ » (« ceux qui ne viennent pas pour le pèlerinage ») ; lire « إلَّا الْحَجَّ », « qui ne viennent que pour lui » (at-Tawḍīḥ, 14442/1047) (n° 2208). Le sens s'inverse.",
      "Texte de ʿUlaysh (21614/757) : « إنَّمَا نَقَاؤُهُ عِنْدَ سَنَدٍ » (« sa pureté chez Sanad ») ; lire « إنَّمَا نُقِلَ عَنْ سَنَدٍ », « on ne le rapporte que de Sanad » (al-Dasūqī) (n° 2209). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 26–27 (Shamela 21604, pages 576–577) ; témoins : al-Kharashī et al-ʿAdawī (91/661–662) ; al-Mawwāq (21611/1144–1145) ; ʿUlaysh (21614/757) ; at-Tawḍīḥ (14442/1047)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-07",
    kitab: "haj", bab: "01", fasl: "05", ordre: 7,
    titre: "Il a oublié ce qu'il avait commencé : il fait comme s'il réunissait les deux",
    titre_ar: "وَإِنْ نَسِيَ فَقِرَانٌ وَنَوَى الْحَجَّ وَبَرِئَ مِنْهُ فَقَطْ",
    objectif: "Savoir continuer quand on ne sait plus du tout ce que l'on avait commencé.",
    matn: "وَإِنْ نَسِيَ فَقِرَانٌ وَنَوَى الْحَجَّ وَبَرِئَ مِنْهُ فَقَطْ",
    regle_pratique: "Tu ne sais plus si tu avais commencé un pèlerinage, une ʿoumra ou les deux ? Mets tout de suite l'intention d'un pèlerinage, fais tout comme celui qui réunit les deux, et sacrifie une bête. Ton pèlerinage est fait. Ensuite, fais une ʿoumra.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Sans cette nouvelle intention, on n'est pas quitte du pèlerinage : on n'est pas sûr de l'avoir commencé."
    },
    explication: "Quelle idée géniale, et comme elle est simple ! On ne cherche pas à se souvenir. On cherche une conduite qui marche dans tous les cas. Tu avais commencé un pèlerinage ? L'intention de plus ne gêne pas. Les deux ensemble ? Pareil. Une ʿoumra ? Tu viens d'y ajouter un pèlerinage, et c'est permis. Dans les trois cas, tu as un pèlerinage à coup sûr. Et la ʿoumra ? Là, on n'en sait rien : si tu avais commencé un pèlerinage seul, tu n'en as pas. Alors tu en fais une après. Tu ne sais pas d'où tu viens, mais tu sais où tu vas.",
    aqwal: [
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Celui qui a oublié est compté comme réunissant les deux, forcément.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Il met une nouvelle intention de pèlerinage. S'il s'en aperçoit au milieu des tours ou des trajets, il les finit d'abord.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par al-Mawwāq)", avis: "La réponse d'Ashhab vaut pour les gens de Médine, qui font tantôt l'un, tantôt l'autre. Les gens du Maghreb, eux, ne viennent que pour le pèlerinage.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَيَعْمَلُ عَمَلَ الْقِرَانِ احْتِيَاطًا », par prudence, il fait comme celui qui réunit les deux ; il est quitte du pèlerinage seulement, « فَيَأْتِي بِهَا », et il fait ensuite la ʿoumra (al-Dardīr).",
    tarjih_hattab: "Si le doute vient au milieu des tours ou des trajets, al-Ḥaṭṭāb donne raison à Sanad : on les termine, puis on met l'intention du pèlerinage.",
    tanbihat: [
      "Mettre cette intention pendant les tours, ou juste après, avant la prière, est valable selon l'avis le plus répandu. Après cette prière ou pendant les trajets, elle ne compte pas : on finit les trajets, puis on la met (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Dardīr dit que cette nouvelle intention est obligatoire. Al-Bannānī nuance, et al-Dasūqī le cite : ce qui est obligatoire, c'est de faire les gestes ; la nouvelle intention est nécessaire à celui qui veut être quitte du pèlerinage."
    ],
    exemple: "Philomène a de la fièvre depuis deux jours. Ce matin, elle va mieux, et elle regarde ses vêtements comme si quelqu'un d'autre les avait posés là. « J'ai commencé quelque chose, dit-elle à sa fille. Mais quoi ? » Sa fille ne sait pas. Elles étaient dans deux cars différents. Philomène réfléchit. Puis elle se redresse. « Bon. Je vais faire comme si j'avais tout commencé. » « Tout ? » « Tout. Comme ça, quoi que j'aie dit, je l'aurai fait. » Elle cherche ses sandales. « Et après, une ʿoumra, pour être tranquille. »",
    erreurs_frequentes: [
      "S'arrêter en se disant que tout est annulé.",
      "Oublier la ʿoumra à la fin : on n'est pas sûr de l'avoir faite."
    ],
    termes: [
      { ar: "قِرَان", translit: "qirân", def: "Réunir la ʿoumra et le pèlerinage en une seule fois, par l'intention." },
      { ar: "إِرْدَافُ الْحَجِّ", translit: "irdâfou l-hajj", def: "Ajouter un pèlerinage à une ʿoumra que l'on a déjà commencée ; on réunit alors les deux." },
      { ar: "إِفْرَاد", translit: "ifrâd", def: "Faire le pèlerinage seul, sans y joindre de ʿoumra." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Tu as oublié ce que tu avais commencé. Quelle intention mets-tu maintenant ?", choix: ["Celle d'une ʿoumra", "Aucune", "Celle d'un pèlerinage", "Celle de jeûner"], bonne: 2, explication: "« وَنَوَى الْحَجَّ » (Khalīl) ; « أَيْ يُحْدِثُ نِيَّتَهُ » (al-Dardīr)." },
      { q: "Pourquoi faire encore une ʿoumra à la fin ?", choix: ["Parce qu'on avait peut-être commencé un pèlerinage seul", "Parce que la première était mauvaise", "Pour remplacer la bête", "Pour remercier son groupe"], bonne: 0, explication: "« لِاحْتِمَالِ أَنْ يَكُونَ إحْرَامُهُ الْأَوَّلُ بِإِفْرَادٍ » (al-Dardīr)." },
      { q: "Mise en situation : Philomène s'aperçoit de son oubli au milieu de ses sept trajets entre Ṣafā et Marwa. Que fait-elle ?", choix: ["Elle met l'intention tout de suite et s'arrête", "Elle rentre à l'hôtel", "Elle refait toute l'année suivante", "Elle finit ses trajets, puis met l'intention d'un pèlerinage"], bonne: 3, explication: "« فَإِذَا فَرَغَ مِنْ السَّعْيِ أَحْرَمَ بِالْحَجِّ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "47" },
    alertes: [
      "Texte de Mawāhib (569/1156) : « مِنْ أَنَّهُ وَقَعَ شَكُّهُ » (« son doute est venu ») ; lire « مِنْ أَنَّهُ إنْ وَقَعَ شَكُّهُ », « si son doute vient », d'après la citation de Sanad qui suit (n° 2210). Le sens change.",
      "Texte de Mawāhib (569/1156) : « فَلَيْسَ عَلَى مَا هُوَ عَلَيْهِ » (« il n'est plus dans ce qu'il faisait ») ; lire « فَلْيَمُرَّ عَلَى مَا هُوَ عَلَيْهِ », « qu'il continue », comme al-Ḥaṭṭāb l'écrit plus haut sur la même page (n° 2211). Le sens s'inverse.",
      "Texte de Mawāhib (569/1156) : « يَحْمِلُ عَلَى الْحَجِّ وَالْقِرَانِ » ; at-Tawḍīḥ (14442/1048) : « يعمل », « il agit comme pour le pèlerinage et les deux réunis » (n° 2212). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 27 (Shamela 21604, page 577) ; témoins : al-Kharashī et al-ʿAdawī (91/662) ; al-Mawwāq (21611/1144–1145) ; ʿUlaysh (21614/757–758) ; at-Tawḍīḥ (14442/1048–1049)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-08",
    kitab: "haj", bab: "01", fasl: "05", ordre: 8,
    titre: "Il hésite entre le pèlerinage seul et la ʿoumra : même règle",
    titre_ar: "كَشَكِّهِ أَفْرَدَ أَوْ تَمَتَّعَ",
    objectif: "Savoir continuer quand on hésite seulement entre le pèlerinage et la ʿoumra.",
    matn: "كَشَكِّهِ أَفْرَدَ أَوْ تَمَتَّعَ",
    regle_pratique: "Tu es sûr de n'avoir pas réuni les deux, mais tu hésites : pèlerinage, ou ʿoumra ? Fais comme dans la fiche 07 : mets l'intention d'un pèlerinage, va jusqu'au bout sans te raser avant la fin, puis fais une ʿoumra.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Sans cette nouvelle intention, on n'est pas quitte du pèlerinage : on n'avait peut-être commencé qu'une ʿoumra."
    },
    explication: "L'oubli est plus petit que dans la fiche 07, mais la solution ne change pas. Il y a pourtant un piège au milieu : le rasage. Après les tours et les trajets, celui qui fait une ʿoumra se rase, et c'est fini. Celui qui fait un pèlerinage ne se rase surtout pas : c'est bien trop tôt. Et toi, tu ne sais pas lequel tu es. Alors tu gardes tes cheveux et tu continues. Au pire, tu te seras rasé trop tard pour une ʿoumra ; une bête répare ce retard. L'inverse serait plus grave. Quand on doute, on prend le côté qui ne casse rien.",
    aqwal: [
      { auteur: "al-Lakhmī (par Ibn ʿArafa et al-Mawwāq)", avis: "Il fait ses tours et ses trajets, ne se rase pas, continue comme pour un pèlerinage, et sacrifie une bête pour s'être rasé tard. Il ne parle pas de nouvelle intention.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "La nouvelle intention vient après les trajets, et elle est seulement recommandée.", statut: "non_precise" },
      { auteur: "L'auteur d'ash-Shāmil (par al-Ḥaṭṭāb)", avis: "Pas de ʿoumra à faire ensuite dans ce cas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنَّهُ يَنْوِي الْحَجَّ وَيَبْرَأُ مِنْهُ فَقَطْ وَيَأْتِي بِعُمْرَةٍ », il met l'intention du pèlerinage, il en est quitte, et il fait ensuite une ʿoumra (al-Dardīr). Cette intention est obligatoire (al-ʿAdawī).",
    tarjih_hattab: "Al-Ḥaṭṭāb défend Khalīl contre al-Lakhmī, Ibn ʿAbd as-Salām et Ibn ʿArafa : sans nouvelle intention, on n'est pas quitte du pèlerinage, puisqu'on n'avait peut-être commencé qu'une ʿoumra. Et il la met dès que le doute arrive. Pour la ʿoumra à faire ensuite, il préfère aussi Khalīl à l'auteur d'ash-Shāmil.",
    tanbihat: [
      "Khalīl écrit « pèlerinage seul, ou tamattouʿ ». Il veut dire « ou ʿoumra » : al-Ḥaṭṭāb et al-Dardīr auraient préféré ce mot.",
      "Celui qui hésite entre le pèlerinage seul et les deux réunis continue comme s'il avait réuni les deux (al-Lakhmī, par al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "« Pas les deux, ça j'en suis sûr, dit Isidore. Mais lequel ? » Il a les ciseaux du coiffeur à dix centimètres de l'oreille. « Attendez ! » Le coiffeur s'arrête. « Si c'était une ʿoumra, vous pouvez y aller. Si c'était un pèlerinage, surtout pas. » « Et c'était quoi ? » « Je ne sais plus. » Le coiffeur regarde la file derrière, puis Isidore, puis ses ciseaux. Il les pose. « Alors gardez vos cheveux, monsieur. Ils repousseront moins vite que votre mémoire. »",
    erreurs_frequentes: [
      "Se raser après les trajets, « au cas où » ce serait une ʿoumra.",
      "Se croire quitte du pèlerinage sans avoir mis de nouvelle intention."
    ],
    termes: [
      { ar: "شَكّ", translit: "chakk", def: "Doute : les deux possibilités se valent." },
      { ar: "إِفْرَاد", translit: "ifrâd", def: "Faire le pèlerinage seul, sans y joindre de ʿoumra." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "إِرْدَافُ الْحَجِّ", translit: "irdâfou l-hajj", def: "Ajouter un pèlerinage à une ʿoumra que l'on a déjà commencée ; on réunit alors les deux." }
    ],
    quiz: [
      { q: "Tu hésites : pèlerinage seul, ou ʿoumra ? De quoi seras-tu quitte, si tu suis la règle ?", choix: ["Des deux", "Du pèlerinage seulement", "De la ʿoumra seulement", "De rien"], bonne: 1, explication: "« وَيَبْرَأُ مِنْهُ فَقَطْ » (al-Dardīr)." },
      { q: "Pourquoi ne pas se raser après les trajets ?", choix: ["Parce que le coiffeur est loin", "Parce que c'est réservé aux hommes", "Parce qu'on fait peut-être un pèlerinage", "Parce que c'est toujours interdit"], bonne: 2, explication: "« وَلَا يَحْلِقُ لِإِمْكَانِ أَنْ يَكُونَ فِي حَجٍّ » (al-Lakhmī, par al-Mawwāq)." },
      { q: "Mise en situation : Isidore n'a pas encore fait ses tours quand le doute lui vient. Quand met-il l'intention du pèlerinage ?", choix: ["Tout de suite", "Après s'être rasé", "L'année suivante", "Jamais"], bonne: 0, explication: "« بَلْ يَنْوِيهِ حِينَ وَقَعَ لَهُ الشَّكُّ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "47–48" },
    alertes: [
      "Texte de Mawāhib (569/1157) : « إذَا لَمْ يُحْدِثْ فِيهِ الْحَجَّ » (« s'il n'y fait pas le pèlerinage ») ; lire « نِيَّةَ الْحَجِّ », « s'il ne met pas une nouvelle intention de pèlerinage », comme ʿUlaysh (21614/758) (n° 2213). Le sens change.",
      "Texte d'al-Mawwāq (21611/1144) : « هَلْ أَفْرَدَ أَوْ قَارَنَ وَتَمَادَى » ; lire « أَوْ قَرَنَ تَمَادَى », « … ou réuni les deux, il continue » (569/1157 ; at-Tawḍīḥ, 14442/1049) (n° 2214).",
      "Texte de ʿUlaysh (21614/758) : « فَصْلُ مَا يَصِيرُ بِهِ مُتَمَتِّعًا » ; lire « فَعَلَ », « il a fait ce qui mène au tamattouʿ » (al-ʿAdawī, 91/662) (n° 2215). Le sens change.",
      "La bête : al-Lakhmī la demande pour le rasage tardif. Al-Kharashī dit que l'on fait comme celui qui réunit les deux ; al-Dardīr ne parle pas de bête pour ce cas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 27 (Shamela 21604, page 577) ; témoins : al-Kharashī et al-ʿAdawī (91/662) ; al-Mawwāq (21611/1144–1145) ; ʿUlaysh (21614/758) ; at-Tawḍīḥ (14442/1048–1049)."
    ],
    verification: "verifie"
  },
  /* Unité 370 — haj-01-05-09 à -15 : ce qui ne compte pas, la meilleure façon, réunir la ʿoumra et le pèlerinage */
  {
    id: "haj-01-05-09",
    kitab: "haj", bab: "01", fasl: "05", ordre: 9,
    titre: "Ajouter une ʿoumra à un pèlerinage déjà commencé ne compte pas ; en commencer deux à la fois, non plus",
    titre_ar: "وَلَغَا عُمْرَةٌ عَلَيْهِ كَالثَّانِي فِي حَجَّتَيْنِ أَوْ عُمْرَتَيْنِ",
    objectif: "Savoir ce qui se passe quand on veut ajouter une ʿoumra à son pèlerinage, ou en faire deux d'un coup.",
    matn: "وَلَغَا عُمْرَةٌ عَلَيْهِ كَالثَّانِي فِي حَجَّتَيْنِ أَوْ عُمْرَتَيْنِ",
    regle_pratique: "Tu as commencé un pèlerinage ? N'y ajoute pas une ʿoumra en route : elle ne compterait pas. Ne commence pas non plus deux pèlerinages ou deux ʿoumras à la fois : tu n'en ferais qu'un. Termine d'abord, et fais ta ʿoumra après.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Celui qui l'a fait quand même ne doit rien pour ce qu'il a ajouté : ni bête, ni rattrapage. Il continue simplement ce qu'il avait commencé."
    },
    explication: "On est là-bas, on a le cœur grand, on voudrait tout prendre. Pourquoi pas deux d'un coup ? Parce que cela n'ajoute rien. Les savants donnent une image de poids : le pèlerinage est fort, la ʿoumra est plus légère. On peut poser le lourd sur le léger : ajouter un pèlerinage à une ʿoumra, cela marche, tu le verras à la fiche 13b. Mais le léger ne se pose pas sur le lourd. Et deux choses pareilles ? La première donne déjà tout ce que la seconde aurait donné. La bonne nouvelle, c'est que cette erreur ne coûte rien. Tu n'as pas cassé ton pèlerinage. Il est toujours là, il t'attend.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "Il déconseille d'ajouter à un pèlerinage un autre pèlerinage ou une ʿoumra. Celui qui l'a fait a mal agi ; il continue et ne doit rien.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Dans l'école, on considère que celui-là n'a pas réuni les deux.", statut: "non_precise" },
      { auteur: "Le cadi ʿAbd al-Wahhāb (par al-Lakhmī, dans at-Tawḍīḥ)", avis: "Il rapporte deux avis sur ce que l'on a ajouté en vain : le rattraper plus tard, ou non.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : l'ajout est sans effet, « لِضَعْفِهَا وَقُوَّتِهِ », parce que la ʿoumra est faible et le pèlerinage fort (al-Dardīr). Al-Dasūqī précise : elle n'a même pas commencé, et l'on ne doit rien du tout.",
    tarjih_hattab: null,
    tanbihat: [
      "Vouloir les deux ensemble, dès le premier instant, c'est autre chose : c'est permis, et cela compte. Voir la fiche 13 (al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Justine a une idée. Elle la chuchote à sa voisine de tente, comme un secret. « Demain, je glisse une ʿoumra au milieu. Pour maman. » La voisine se redresse sur un coude. « Au milieu de quoi ? » « De mon pèlerinage. » « Elle ne prendra pas. » « Mais c'est pour maman ! » La voisine cherche sa main dans le noir. « Finis celui-ci. Et après, tu lui en fais une entière, toute à elle. » Justine réfléchit longtemps. « Entière, dit-elle, c'est mieux. »",
    erreurs_frequentes: [
      "Croire que deux intentions donnent deux pèlerinages.",
      "Avoir peur d'avoir gâché son pèlerinage en y ajoutant quelque chose."
    ],
    termes: [
      { ar: "لَغْو", translit: "laghw", def: "Sans effet : acte qui ne compte pas et doit être refait (al-Dardīr, à propos du witr prié trop tôt)." },
      { ar: "عُمْرَة", translit: "ʿoumra", def: "Visite de la Kaʿba : les sept tours et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage, sans se tenir à ʿArafa." },
      { ar: "إِرْدَافُ الْحَجِّ", translit: "irdâfou l-hajj", def: "Ajouter un pèlerinage à une ʿoumra que l'on a déjà commencée ; on réunit alors les deux." }
    ],
    quiz: [
      { q: "Tu es en plein pèlerinage et tu décides d'y ajouter une ʿoumra. Que vaut cet ajout ?", choix: ["Il compte double", "Il annule le pèlerinage", "Il ne compte pas", "Il oblige à une bête"], bonne: 2, explication: "« فَإِنَّ الْعُمْرَةَ لَغْوٌ » (al-Ḥaṭṭāb)." },
      { q: "Quelqu'un commence deux pèlerinages en même temps. Combien en fait-il ?", choix: ["Un seul", "Deux", "Aucun", "Un, et une ʿoumra"], bonne: 0, explication: "« فَإِنَّهُ يَلْزَمُهُ حَجَّةٌ وَاحِدَةٌ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Justine a quand même ajouté sa ʿoumra. Que doit-elle maintenant ?", choix: ["Une bête", "Refaire son pèlerinage", "Jeûner dix jours", "Rien : elle continue son pèlerinage"], bonne: 3, explication: "« وَلْيَتَمَادَ عَلَى حَجِّهِ، وَلَا يَلْزَمُهُ شَيْءٌ فِيمَا أَرْدَفَهُ » (al-Moudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "48" },
    alertes: [
      "Texte de Mawāhib (569/1157) : « وَأَلْغَى عُمْرَةٌ » ; lire « وَلَغَا عُمْرَةٌ », comme al-Dardīr. Même sens (n° 2130).",
      "Texte de Mawāhib (569/1157) : « أَوَّلَ دُخُولِهِ مَكَّةَ بِعَرَفَةَ » (« en entrant à La Mecque, à ʿArafa ») ; lire sans doute « أَوْ بِعَرَفَةَ », « ou à ʿArafa » : ce sont deux moments différents (n° 2216). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 27 (Shamela 21604, page 577) ; témoins : al-Kharashī et al-ʿAdawī (91/662) ; al-Mawwāq (21611/1146) ; ʿUlaysh (21614/758–759) ; at-Tawḍīḥ (14442/1037, 1039)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-10",
    kitab: "haj", bab: "01", fasl: "05", ordre: 10,
    titre: "On ne sort pas de l'état de pèlerinage en y renonçant",
    titre_ar: "وَرَفْضُهُ",
    objectif: "Savoir si l'on peut arrêter un pèlerinage ou une ʿoumra en décidant de renoncer.",
    matn: "وَرَفْضُهُ",
    regle_pratique: "Tu ne peux pas sortir de l'état de pèlerinage en te disant « j'arrête ». Tu y es toujours, avec tous ses interdits. Continue et termine ce que tu as commencé.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Y avoir renoncé dans son cœur ne coûte rien et ne change rien. Mais si l'on a renoncé pendant les tours ou les trajets, ceux-là ne comptent pas : on les refait."
    },
    explication: "Il y a des heures où l'on n'en peut plus. La chaleur, la foule, les pieds en sang. On pose son sac et l'on dit : « C'est fini, j'arrête. » On comprend. Mais on n'en sort pas comme cela. On sort de la prière en y renonçant, du jeûne aussi. Du pèlerinage, non. C'est rassurant, quand on y pense : un moment de découragement ne détruit pas ce que tu as construit. Demain matin tu te lèveras, et ton pèlerinage sera encore là. Une précision quand même : les tours que tu faisais en ayant décidé d'arrêter, ceux-là, il faut les refaire. Un geste sans cœur ne compte pas ; mais l'ensemble, lui, tient bon.",
    aqwal: [
      { auteur: "al-Kharashī", avis: "Renoncer au pèlerinage ne lui fait rien, au contraire de la prière et du jeûne.", statut: "mashhur" },
      { auteur: "ʿAbd al-Ḥaqq (par al-Dasūqī)", avis: "Celui qui renonce, puis fait les gestes demandés, n'a rien perdu. Mais les tours faits pendant qu'il renonçait sont comme s'il ne les avait pas faits.", statut: "non_precise" },
      { auteur: "Mālik et les grands savants (par Sanad, cité par al-Mawwāq)", avis: "Celui qui y renonce sans raison est toujours en état de pèlerinage.", statut: "non_precise" },
      { auteur: "Dāwoūd (par Sanad, cité par al-Mawwāq)", avis: "Il n'est pas de cet avis.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : le renoncement est sans effet, « وَلَوْ حَصَلَ الرَّفْضُ فِي الْأَثْنَاءِ », même s'il arrive au milieu (al-Dardīr).",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, une seule chose y met fin de cette façon : quitter l'islam. Il renvoie au passage où il en parle.",
    tanbihat: [
      "Pas besoin de remettre une nouvelle intention pour la suite : la première tient toujours (al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Valentin est assis par terre, le dos contre un mur, les sandales à la main. « J'arrête », dit-il. Personne ne répond. Son père s'assoit à côté de lui, avec une bouteille d'eau. Ils regardent passer les gens. « J'ai dit que j'arrêtais. » « J'ai entendu. » « Alors je peux me changer ? » « Non. » « Pourquoi ? » « Parce que toi, tu as arrêté. Mais lui, il continue. » Valentin boit. Il boit longtemps. Puis il remet une sandale. « Il est têtu », dit-il.",
    erreurs_frequentes: [
      "Se rhabiller et se parfumer parce que l'on a décidé d'arrêter.",
      "Croire qu'un moment de découragement a tout annulé."
    ],
    termes: [
      { ar: "رَفْض", translit: "rafḍ", def: "Rejet d'un acte d'adoration : l'intention de l'annuler." },
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." },
      { ar: "لَغْو", translit: "laghw", def: "Sans effet : acte qui ne compte pas et doit être refait (al-Dardīr, à propos du witr prié trop tôt)." }
    ],
    quiz: [
      { q: "Tu décides d'abandonner ton pèlerinage. Que se passe-t-il ?", choix: ["Il est annulé", "Rien : tu es toujours en état de pèlerinage", "Il devient une ʿoumra", "Tu dois une bête"], bonne: 1, explication: "« أَنَّ رَفْضَ الْإِحْرَامِ لَغْوٌ لَا يُعْتَدُّ بِهِ » (al-Ḥaṭṭāb)." },
      { q: "Et si tu y as renoncé pendant que tu faisais tes sept tours ?", choix: ["Tout est perdu", "Tes tours comptent double", "Tu passes aux trajets", "Tu refais ces tours, et le reste tient"], bonne: 3, explication: "« اُرْتُفِضَ ذَلِكَ الْفِعْلُ فَقَطْ » (al-Dasūqī)." },
      { q: "Mise en situation : Valentin a dit « j'arrête » à midi. Le soir, on lui tend du parfum. Peut-il en mettre ?", choix: ["Non, il est toujours en état de pèlerinage", "Oui, il a arrêté", "Oui, après une douche", "Oui, contre une bête"], bonne: 0, explication: "« فَيَجِبُ إتْمَامُهُ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "48–49" },
    alertes: [
      "Texte de Mawāhib (569/1157) : « وَرَفَضَهُ » (« et il y a renoncé ») ; lire « وَرَفْضُهُ », « et son renoncement », comme al-Dardīr (n° 2131). Le sens change.",
      "Texte d'al-ʿAdawī (91/663) : « إنَّمَا نَفَى مَوَاضِعَ يَأْتِيهَا » (« il a nié ») ; lire « رَفَضَ », « il a renoncé à » (al-Mawwāq, 21611/1147) (n° 2217). Le sens change.",
      "Texte d'al-Mawwāq (21611/1147) : « لَمْ يُحْمَلْ لِرَفْضِهِ حُكْمٌ … رَافِضٌ بَعْدُ » ; lire « لَمْ يَحْصُلْ … يُعَدُّ », « son renoncement n'a aucun effet… il est compté comme » (al-Dasūqī ; ʿUlaysh) (n° 2218). Le sens change.",
      "Celui qu'une maladie ou un ennemi empêche de continuer, c'est un autre sujet : Khalīl en parle plus loin.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 27 (Shamela 21604, page 577) ; témoins : al-Kharashī et al-ʿAdawī (91/663) ; al-Mawwāq (21611/1146–1147) ; ʿUlaysh (21614/759)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-11",
    kitab: "haj", bab: "01", fasl: "05", ordre: 11,
    titre: "« Je fais comme Zayd » : cette intention est-elle permise ? Les savants hésitent",
    titre_ar: "وَفِي كَإِحْرَامِ زَيْدٍ تَرَدُّدٌ",
    objectif: "Savoir si l'on peut entrer en état de pèlerinage « comme » quelqu'un d'autre.",
    matn: "وَفِي كَإِحْرَامِ زَيْدٍ تَرَدُّدٌ",
    regle_pratique: "Tu peux entrer en état de pèlerinage en te disant « je fais comme Zayd », même sans savoir ce qu'il fait. Demande-le-lui ensuite, et suis-le. S'il n'avait rien commencé, tu choisis toi-même.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Si l'on n'arrive pas à savoir ce que Zayd avait commencé, on est quand même en état de pèlerinage, et l'on choisit."
    },
    explication: "Est-ce sérieux, de commencer un si grand acte en copiant son voisin ? Certains ont trouvé que non : l'intention doit être ferme, et celle-là est floue. Mais regarde qui l'a fait. ʿAlī et Aboū Moūsā arrivaient du Yémen. Ils ne savaient pas ce que le Prophète avait commencé. Ils ont dit : « comme lui ». Et il l'a accepté. L'intention n'est donc pas si floue : tu sais très bien ce que tu veux, tu veux faire comme lui. Il te manque seulement le nom de la chose. Attention, tu ne copies que la façon de faire. Que ce soit ton pèlerinage obligatoire ou un pèlerinage en plus, cela te regarde, toi.",
    aqwal: [
      { auteur: "Ashhab (par at-Tawḍīḥ, d'après Sanad)", avis: "C'est permis.", statut: "non_precise" },
      { auteur: "Mālik (par al-Qourṭoubī, dans al-Moufhim, cité par al-Ḥaṭṭāb)", avis: "Ce n'est pas permis.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Si l'on découvre que Zayd n'avait rien commencé, on est entré sans préciser, et l'on choisit.", statut: "non_precise" }
    ],
    muatamad: "Confirmé par al-Dasūqī. Al-Dardīr laisse les deux avis ; al-Dasūqī tranche : « الْمُعْتَمَدَ مِنْ الْقَوْلَيْنِ الْقَوْلُ بِالْجَوَازِ », l'avis retenu est que c'est permis. ʿUlaysh dit de même.",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, c'est le premier avis qui paraît juste : c'est valable. Si Zayd est mort, ou n'avait rien précisé, il pense que l'on choisit aussi ; il n'a pas trouvé de texte de l'école sur ce point.",
    tanbihat: [
      "On suit Zayd dans la façon de faire seulement. Pour le reste, obligatoire ou en plus, chacun garde sa propre intention (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Ḥaṭṭāb explique le mot de Khalīl par une hésitation des savants tardifs sur ce que dit l'école. Al-Dasūqī répond qu'il s'agit simplement de deux avis : l'un d'Ashhab, l'autre de Mālik."
    ],
    exemple: "« Tu as mis quelle intention, toi ? » demande Zacharie. « La même que mon grand frère », dit Sylvain. « Et c'est laquelle ? » « Aucune idée. Il est dans l'autre car. » Zacharie éclate de rire. Sylvain hausse les épaules. « Quand il fait quelque chose, c'est bien fait. » À l'arrêt suivant, il court le long des vitres, frappe à l'une d'elles, parle avec les mains, revient essoufflé. « Pèlerinage seul ! » crie-t-il. Et il a l'air de quelqu'un qui vient d'apprendre son propre nom.",
    erreurs_frequentes: [
      "Commencer ses tours sans être allé demander.",
      "Croire que l'on copie aussi le caractère obligatoire, ou non, de son pèlerinage."
    ],
    termes: [
      { ar: "تَرَدُّد", translit: "taraddoud", def: "Hésitation, perplexité. Chez Khalīl : hésitation des savants tardifs, sur la transmission des anciens ou faute de texte des anciens." },
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." },
      { ar: "الْإِحْرَامُ الْمُبْهَمُ", translit: "al-ihrâmou l-moubham", def: "Entrer en état de pèlerinage sans préciser si c'est pour le pèlerinage, pour la ʿoumra, ou pour les deux." }
    ],
    quiz: [
      { q: "Tu as dit « comme Zayd », et tu apprends que Zayd n'avait rien commencé. Où en es-tu ?", choix: ["Je n'ai rien commencé non plus", "Je dois une bête", "Je suis en état de pèlerinage, et je choisis", "J'attends que Zayd commence"], bonne: 2, explication: "« فَإِحْرَامُهُ يَقَعُ مُطْلَقًا وَيُعَيِّنُهُ بِمَا شَاءَ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Qui a fait ainsi, et le Prophète l'a accepté ?", choix: ["Mālik et Ashhab", "ʿAlī et Aboū Moūsā", "Les habitants de La Mecque", "Personne"], bonne: 1, explication: "« إهْلَالِ عَلِيٍّ وَأَبِي مُوسَى » (hadith d'al-Boukhārī, par ʿUlaysh)." },
      { q: "Mise en situation : le frère de Sylvain fait un pèlerinage en plus. Sylvain, lui, n'a jamais fait l'obligatoire. Lequel fait-il ?", choix: ["Un pèlerinage en plus, comme son frère", "Aucun", "Les deux", "Celui qu'il a voulu faire, lui"], bonne: 3, explication: "« أَمَّا كُلُّ شَخْصٍ، فَهُوَ عَلَى مَا نَوَاهُ مِنْ فَرْضٍ وَنَفْلٍ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "49" },
    alertes: [
      "Al-Dasūqī (21604/577) attribue à al-Māzarī le récit de l'interdiction par Mālik. Mawāhib, at-Tawḍīḥ et ʿUlaysh nomment l'auteur d'al-Moufhim, al-Qourṭoubī. Nous suivons ces trois textes.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 27 (Shamela 21604, page 577) ; témoins : al-Kharashī et al-ʿAdawī (91/663) ; al-Mawwāq (21611/1147) ; ʿUlaysh (21614/759) ; at-Tawḍīḥ (14442/1047)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-12",
    kitab: "haj", bab: "01", fasl: "05", ordre: 12,
    titre: "La meilleure façon : le pèlerinage seul",
    titre_ar: "وَنُدِبَ إفْرَادٌ",
    objectif: "Connaître la façon de faire le pèlerinage que l'école préfère.",
    matn: "وَنُدِبَ إفْرَادٌ",
    regle_pratique: "Si tu as le choix, fais le pèlerinage seul : c'est la meilleure des trois façons, et elle ne demande pas de bête. Puis, quand il est fini, fais une ʿoumra : c'est une sunna.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Les deux autres façons sont permises et ne sont pas déconseillées ; mais on y sacrifie une bête."
    },
    explication: "Trois chemins, un seul but. Le pèlerinage seul. La ʿoumra et le pèlerinage réunis. La ʿoumra d'abord, le pèlerinage ensuite. Pourquoi l'école met-elle le premier en tête ? C'est ainsi, rapportent Mālik et al-Boukhārī, que le Prophète a fait. Et puis c'est le plus droit : chaque chose à sa place, l'une après l'autre, sans pause au milieu. Sanad a remarqué un détail qui dit tout : les deux autres façons demandent une bête, celle-là non. Or on ne répare que ce qui a un manque. Mais ne va pas juger ton voisin de tente qui fait autrement. Dans l'école même, al-Lakhmī préférait la troisième façon.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Mawwāq)", avis: "Le pèlerinage seul est mieux que les deux autres façons.", statut: "non_precise" },
      { auteur: "aṭ-Ṭourṭoūchī (par al-Ḥaṭṭāb)", avis: "Mālik et ses élèves sont d'accord là-dessus.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par at-Tawḍīḥ et al-Mawwāq)", avis: "La meilleure est la ʿoumra d'abord, puis le pèlerinage.", statut: "non_precise" },
      { auteur: "Mālik (par Ashhab, cité par al-Dasūqī)", avis: "Celui qui arrive juste à temps fait le pèlerinage seul. Celui qui arrive longtemps avant, et craint de manquer de patience, fait plutôt la ʿoumra d'abord.", statut: "non_precise" },
      { auteur: "al-Maqqarī (par al-Ḥaṭṭāb)", avis: "Le pèlerinage seul est le meilleur à condition de faire une ʿoumra après ; sinon, mieux vaut réunir les deux.", statut: "non_precise" }
    ],
    muatamad: "Confirmé. Al-Dardīr semble demander une ʿoumra ensuite pour que cette façon soit la meilleure. Al-Dasūqī corrige : « وَالْمُعْتَمَدُ أَنَّ الْإِفْرَادَ أَفْضَلُ وَلَوْ لَمْ يَعْتَمِرْ بَعْدَهُ », l'avis retenu est qu'elle est la meilleure, même sans ʿoumra après.",
    tarjih_hattab: "Al-Ḥaṭṭāb répond à al-Maqqarī qu'aucun savant de l'école, à sa connaissance, n'a posé cette condition. Son argument : l'école s'appuie sur ce qu'a fait le Prophète, et l'on ne rapporte pas qu'il ait fait une ʿoumra après son pèlerinage.",
    tanbihat: [
      "La ʿoumra que l'on fait après est une sunna à part. Celui qui la laisse manque une sunna, mais son pèlerinage garde sa valeur (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Sur la ʿoumra à faire après, al-Ḥaṭṭāb et al-Dasūqī disent la même chose ; les mots d'al-Dardīr vont dans l'autre sens."
    ],
    exemple: "Autour de la table, Yvonne a étalé trois feuilles. « Première solution. Deuxième. Troisième. » Elle a tout comparé, même les prix. Son mari montre la première. « Celle-là. » « Pourquoi ? C'est celle où l'on reste le plus longtemps sans parfum, sans rien ! » « Justement. On y va pour une chose, on fait cette chose. » Yvonne regarde ses trois feuilles. Elle en retourne deux. « Et la ʿoumra ? » « Après. Quand on aura fini, on aura encore des jambes. » « Toi, peut-être », dit Yvonne.",
    erreurs_frequentes: [
      "Croire que les deux autres façons sont mauvaises ou interdites.",
      "Croire que, sans ʿoumra après, on a mal fait son pèlerinage."
    ],
    termes: [
      { ar: "إِفْرَاد", translit: "ifrâd", def: "Faire le pèlerinage seul, sans y joindre de ʿoumra." },
      { ar: "قِرَان", translit: "qirân", def: "Réunir la ʿoumra et le pèlerinage en une seule fois, par l'intention." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Quelle façon de faire l'école préfère-t-elle ?", choix: ["Le pèlerinage seul", "La ʿoumra et le pèlerinage réunis", "La ʿoumra d'abord, puis le pèlerinage", "La ʿoumra seule"], bonne: 0, explication: "« أَفْضَلُ مِنْ الْإِحْرَامِ بِالْقِرَانِ أَوْ التَّمَتُّعِ » (al-Ḥaṭṭāb)." },
      { q: "Quel signe Sanad donne-t-il de cette préférence ?", choix: ["Elle est plus courte", "Elle est moins chère", "Elle ne demande pas de bête", "Elle est plus récente"], bonne: 2, explication: "« أَنَّهُ لَا يَتَعَلَّقُ بِهِ وُجُوبُ الدَّمِ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Yvonne fait le pèlerinage seul, puis tombe de fatigue et rentre sans avoir fait de ʿoumra. Qu'a-t-elle manqué ?", choix: ["Son pèlerinage", "Une sunna, pas plus", "Un pilier", "Une obligation, avec une bête"], bonne: 1, explication: "« فَإِذَا أَحْرَمَ بِالْحَجِّ وَتَرَكَ الْعُمْرَةَ فَقَدْ تَرَكَ سُنَّةً » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "49" },
    alertes: [
      "Texte de Mawāhib (569/1158) : « وَتَرَكَ الْعُمْرَةَ، وَتَرَكَ السُّنَّةَ » (« et il a laissé la ʿoumra, et il a laissé la sunna ») ; lire « فَقَدْ تَرَكَ السُّنَّةَ », « alors il a laissé la sunna » (al-Kharashī ; al-Dasūqī) (n° 2219). Le sens change.",
      "Texte de Mawāhib (569/1158) : « بِتَفْضِيلِ الْمُتَمَتِّعِ » (« préférer celui qui fait ainsi ») ; lire « التَّمَتُّعِ », « préférer cette façon de faire » (n° 2220).",
      "Texte de ʿUlaysh (21614/759) : « لِأَنَّهُ هَدْيٌ فِيهِ » (« car il y a une bête ») ; lire « لَا هَدْيَ فِيهِ », « car il n'y en a pas » (al-ʿAdawī, 91/663, et la suite de la phrase) (n° 2221). Le sens s'inverse.",
      "Texte d'al-ʿAdawī (91/663) : « مَنْ قَدَّمَ مُرَاهِقًا » (« celui qui présente ») ; lire « قَدِمَ », « celui qui arrive » juste à temps (al-Dasūqī, 21604/577) (n° 2222). Le sens change.",
      "L'avis d'Ashhab n'est pas rapporté partout de la même façon. Pour al-Dasūqī, il préfère réunir les deux. Chez al-Mawwāq, il ne met cette façon qu'en deuxième.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 27–28 (Shamela 21604, pages 577–578) ; témoins : al-Kharashī et al-ʿAdawī (91/663) ; al-Mawwāq (21611/1147–1148) ; ʿUlaysh (21614/759) ; at-Tawḍīḥ (14442/1035)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-13",
    kitab: "haj", bab: "01", fasl: "05", ordre: 13,
    titre: "Ensuite : réunir la ʿoumra et le pèlerinage dès le début",
    titre_ar: "ثُمَّ قِرَانٌ بِأَنْ يُحْرِمَ بِهِمَا وَقَدَّمَهَا",
    objectif: "Savoir réunir la ʿoumra et le pèlerinage dès le départ.",
    matn: "ثُمَّ قِرَانٌ بِأَنْ يُحْرِمَ بِهِمَا وَقَدَّمَهَا",
    regle_pratique: "La deuxième façon, par ordre de mérite, est de réunir la ʿoumra et le pèlerinage. Mets l'intention des deux au même moment. Si tu les nommes, dis la ʿoumra en premier. Tu sacrifieras une bête.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Celui qui choisit cette façon doit une bête. Si l'on met les deux intentions l'une après l'autre, la ʿoumra doit venir en premier : sinon, elle ne compte pas."
    },
    explication: "Un seul voyage, un seul départ, et les deux actes dedans. Vu de l'extérieur, celui qui fait cela ressemble tout à fait à celui qui fait le pèlerinage seul : mêmes gestes, mêmes jours, pas de pause. C'est pour cela que l'école le met juste derrière. Et l'ordre des mots ? Il y a deux cas. Tu veux les deux d'un seul élan : l'ordre n'est qu'une politesse, la ʿoumra d'abord, mais l'inverse est valable. Tu veux l'un, puis l'autre juste après : là, l'ordre compte vraiment. Souviens-toi de la fiche 09 : on ajoute un pèlerinage à une ʿoumra, jamais le contraire.",
    aqwal: [
      { auteur: "Mālik (par Sanad, cité par al-Ḥaṭṭāb)", avis: "Cette façon vient juste après le pèlerinage seul, parce que les gestes sont presque les mêmes.", statut: "non_precise" },
      { auteur: "Khalīl (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "Il est difficile de prouver par la Sunna qu'elle vaut mieux que la ʿoumra d'abord.", statut: "non_precise" },
      { auteur: "al-Abharī (par al-Ḥaṭṭāb)", avis: "Celui qui a nommé le pèlerinage avant la ʿoumra a bien réuni les deux.", statut: "non_precise" },
      { auteur: "Ashhab et l'auteur d'at-Talqīn (par at-Tawḍīḥ)", avis: "La ʿoumra d'abord, puis le pèlerinage, vaut mieux que de réunir les deux.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « قِرَانٌ » vient en deuxième, « لِأَنَّ الْقَارِنَ فِي عَمَلِهِ كَالْمُفْرِدِ », car celui qui réunit les deux fait les mêmes gestes que celui qui fait le pèlerinage seul (al-Dardīr).",
    tarjih_hattab: "Al-Bājī explique qu'al-Abharī parlait de quelqu'un qui voulait les deux ensemble. Al-Ḥaṭṭāb lui donne raison : ce n'est donc pas un avis contraire à celui de l'école.",
    tanbihat: [
      "Celui qui a commencé par le pèlerinage, puis y ajoute une ʿoumra, n'a pas réuni les deux : c'est ce que l'on connaît dans l'école (Sanad, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Ashhab : voir la fiche 12, les récits sur sa préférence diffèrent."
    ],
    exemple: "Augustine s'entraîne devant la glace. « Labbayka pour un pèlerinage et une ʿoumra. » Elle s'arrête. « Non. Pour une ʿoumra et un pèlerinage. » Sa petite-fille lève la tête de son livre. « C'est grave, si tu dis dans l'autre sens ? » « Si je veux les deux d'un coup, non. » « Alors pourquoi tu répètes ? » Augustine s'approche de la glace, remet une mèche en place. « Parce que quand on est invitée, dit-elle, on entre par la bonne porte. »",
    erreurs_frequentes: [
      "Commencer un pèlerinage, puis y ajouter une ʿoumra, en croyant réunir les deux.",
      "Oublier la bête que cette façon de faire demande."
    ],
    termes: [
      { ar: "قِرَان", translit: "qirân", def: "Réunir la ʿoumra et le pèlerinage en une seule fois, par l'intention." },
      { ar: "إِفْرَاد", translit: "ifrâd", def: "Faire le pèlerinage seul, sans y joindre de ʿoumra." },
      { ar: "عُمْرَة", translit: "ʿoumra", def: "Visite de la Kaʿba : les sept tours et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage, sans se tenir à ʿArafa." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Pourquoi cette façon vient-elle juste après le pèlerinage seul ?", choix: ["Parce qu'elle est plus rapide", "Parce que les gestes sont presque les mêmes", "Parce qu'elle ne coûte rien", "Parce qu'elle est réservée aux Mecquois"], bonne: 1, explication: "« أَنَّ الْقَارِنَ فِي عَمَلِهِ كَالْمُفْرِدِ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Tu veux les deux d'un seul élan, et tu nommes le pèlerinage en premier. Est-ce valable ?", choix: ["Non, recommence", "Non, tu dois deux bêtes", "Seulement à La Mecque", "Oui, mais nommer d'abord la ʿoumra est mieux"], bonne: 3, explication: "« وَلَوْ عَكَسَ فِي التَّسْمِيَةِ صَحَّ » (al-Dasūqī)." },
      { q: "Mise en situation : le fils d'Augustine met d'abord l'intention du pèlerinage ; une heure après, celle d'une ʿoumra. Qu'est-il en train de faire ?", choix: ["Les deux réunis", "Une ʿoumra seule", "Un pèlerinage seul", "Rien du tout"], bonne: 2, explication: "« وَإِنْ سَبَقَتْ نِيَّةُ الْحَجِّ لَمْ يَجُزْ أَنْ يُدْخِلَ الْعُمْرَةَ عَلَيْهِ » (Sanad, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "50" },
    alertes: [
      "Texte de Mawāhib (569/1159) : « ثُمَّ قَرَنَ » (« puis il a réuni ») ; lire « ثُمَّ قِرَانٌ », « puis réunir les deux », comme al-Dardīr (n° 2132). Le sens change.",
      "Texte de Mawāhib (569/1159) : « فَلَا يَبْعُدُ قَوْلُ الْأَبْهَرِيِّ خِلَافًا » (« il n'est pas loin d'être un avis contraire ») ; lire « فَلَا يُعَدُّ », « on ne le compte pas comme un avis contraire » : al-Ḥaṭṭāb vient de donner raison à al-Bājī (n° 2223). Le sens s'inverse.",
      "La bête, et ceux qui en sont dispensés parce qu'ils vivent à La Mecque : voir la fiche 21b.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 28 (Shamela 21604, page 578) ; témoins : al-Kharashī et al-ʿAdawī (91/663–664) ; al-Mawwāq (21611/1148) ; ʿUlaysh (21614/759–760) ; at-Tawḍīḥ (14442/1035)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-13b",
    kitab: "haj", bab: "01", fasl: "05", ordre: 13,
    titre: "Ou ajouter le pèlerinage à une ʿoumra commencée, avant la fin de ses tours",
    titre_ar: "أَوْ يُرْدِفَهُ بِطَوَافِهَا",
    objectif: "Savoir ajouter un pèlerinage à une ʿoumra déjà commencée.",
    matn: "أَوْ يُرْدِفَهُ بِطَوَافِهَا",
    regle_pratique: "Tu as commencé une ʿoumra, et tu voudrais finalement les deux ? Mets l'intention du pèlerinage avant d'avoir fini les sept tours de cette ʿoumra. Tu réunis alors les deux, et tu sacrifieras une bête.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Celui qui a laissé passer ce moment ne peut plus réunir les deux de cette façon sans souci : voir les fiches 17 et 18."
    },
    explication: "La vie change les plans. Tu étais parti pour une ʿoumra, et voilà que le pèlerinage devient possible. Faut-il tout finir, puis tout recommencer ? Pas forcément. Tu poses le pèlerinage par-dessus la ʿoumra, et les deux n'en font plus qu'un. C'est le lourd sur le léger de la fiche 09. Mais la porte ne reste pas ouverte longtemps. Avant de tourner autour de la Kaʿba, tout le monde est d'accord : c'est possible. Pendant les tours, Ibn al-Qāsim dit encore oui, et c'est lui que l'on suit. Ensuite, elle se referme, doucement d'abord, puis pour de bon.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "On peut l'ajouter pendant les tours, et ce n'est pas déconseillé.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb, d'après al-Bājī)", avis: "Dès que l'on a commencé les tours, c'est trop tard.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Lakhmī et ʿIyāḍ, cités par al-Ḥaṭṭāb)", avis: "C'est trop tard seulement si l'on va au bout de ces tours ; si on les interrompt, on peut encore.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : avant les tours, ou pendant, « قَبْلَ تَمَامِهِ », avant de les avoir finis (al-Dardīr). C'est l'avis d'Ibn al-Qāsim (al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb relève une inattention dans at-Tawḍīḥ, où Khalīl écrit que c'est permis même après la fin des tours. Il faut dire : tant que les tours ne sont pas finis. Après, c'est déconseillé.",
    tanbihat: [
      "Al-Ḥaṭṭāb aurait écrit « même pendant ses tours » : on aurait compris que c'est possible avant, et qu'il y a un désaccord pour pendant."
    ],
    divergences: [],
    exemple: "Troisième tour. Le téléphone d'Aristide vibre dans sa ceinture : le visa est prolongé. Il peut rester. Il peut faire le pèlerinage. Il s'arrête une seconde, la foule le pousse, il repart. « Papa ? dit sa fille. Ça va ? » « On reste », dit-il. « On reste où ? » « Ici. Pour tout. » Il a les yeux qui brillent. Il ferme les paupières, il ajoute quelque chose à ce qu'il avait déjà dans le cœur. Et quand il les rouvre, c'est toujours le troisième tour, et ce n'est plus le même voyage.",
    erreurs_frequentes: [
      "Croire qu'il faut d'abord terminer la ʿoumra et se raser pour pouvoir commencer un pèlerinage.",
      "Attendre la fin des tours pour se décider."
    ],
    termes: [
      { ar: "إِرْدَافُ الْحَجِّ", translit: "irdâfou l-hajj", def: "Ajouter un pèlerinage à une ʿoumra que l'on a déjà commencée ; on réunit alors les deux." },
      { ar: "قِرَان", translit: "qirân", def: "Réunir la ʿoumra et le pèlerinage en une seule fois, par l'intention." },
      { ar: "طَوَاف", translit: "ṭawâf", def: "Les sept tours que l'on fait autour de la Kaʿba." }
    ],
    quiz: [
      { q: "Jusqu'à quel moment peut-on ajouter le pèlerinage à sa ʿoumra sans que ce soit déconseillé ?", choix: ["Tant que les sept tours ne sont pas finis", "Jusqu'à la fin des trajets", "Jusqu'au rasage", "Jusqu'au retour à la maison"], bonne: 0, explication: "« جَائِزٌ عِنْدَهُ مَا لَمْ يُتِمَّ الطَّوَافَ » (al-Ḥaṭṭāb, sur l'avis d'Ibn al-Qāsim)." },
      { q: "Qui dit que c'est trop tard dès le début des tours ?", choix: ["Ibn al-Qāsim", "Mālik", "al-Dardīr", "Ashhab"], bonne: 3, explication: "« فَإِذَا شَرَعَ فِي الطَّوَافِ فَاتَ الْإِرْدَافُ عِنْدَ أَشْهَبَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Aristide met l'intention du pèlerinage à son troisième tour. Que fait-il, à partir de là ?", choix: ["Une ʿoumra seule", "Deux ʿoumras", "La ʿoumra et le pèlerinage réunis", "Rien, c'est trop tard"], bonne: 2, explication: "« إنْ أَرْدَفَ الْحَجَّ عَلَى الْعُمْرَةِ قَبْلَ أَنْ يُتِمَّ طَوَافَهُ فَهُوَ قَارِنٌ » (al-Kāfī, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "50–51" },
    alertes: [
      "Vocalisation : al-Dardīr et ʿUlaysh écrivent « يُرْدِفُهُ » ; nous gardons « يُرْدِفَهُ », comme Mawāhib et al-Kharashī. Même sens (n° 2133).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 28 (Shamela 21604, page 578) ; témoins : al-Kharashī et al-ʿAdawī (91/664) ; al-Mawwāq (21611/1148–1149) ; ʿUlaysh (21614/760) ; at-Tawḍīḥ (14442/1036)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-14",
    kitab: "haj", bab: "01", fasl: "05", ordre: 14,
    titre: "À condition que la ʿoumra soit encore valable",
    titre_ar: "إنْ صَحَّتْ",
    objectif: "Savoir si l'on peut ajouter un pèlerinage à une ʿoumra devenue invalide.",
    matn: "إنْ صَحَّتْ",
    regle_pratique: "On n'ajoute un pèlerinage qu'à une ʿoumra encore valable. Si la tienne est devenue invalide, par un rapport conjugal par exemple, termine-la quand même. Ensuite, tu dois la refaire.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Le pèlerinage ajouté à une ʿoumra invalide n'a pas commencé : on ne le termine pas, et l'on n'a pas à le rattraper. On reste dans sa ʿoumra."
    },
    explication: "On ne construit pas un étage sur un mur fendu. Ajouter un pèlerinage, c'est l'attacher à la ʿoumra : si celle-ci est gâtée, tout le serait. La règle te protège donc. Ton pèlerinage ne commence pas, et tu n'as rien perdu. Mais que faire, si le temps presse et que le pèlerinage arrive ? D'abord finir cette ʿoumra, même abîmée. Une fois sorti, tu peux commencer un pèlerinage, tout seul, bien propre : il est complet. Et la ʿoumra à refaire ? Elle attendra que tu aies fini. L'idéal reste de la refaire avant, si tu en as le temps.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "On ne peut pas ajouter un pèlerinage à une ʿoumra invalide : on reste dans sa ʿoumra.", statut: "mashhur" },
      { auteur: "ʿAbd al-Malik (par al-Ḥaṭṭāb)", avis: "On le peut ; on doit alors tout refaire l'année suivante, avec les bêtes que cela demande.", statut: "non_precise" },
      { auteur: "Mouḥammad (par al-Ḥaṭṭāb)", avis: "Il a terminé sa ʿoumra invalide, puis fait le pèlerinage la même année, avant de la refaire : son pèlerinage est complet, et il refait la ʿoumra après.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنْ فَسَدَتْ لَمْ يَصِحَّ », si la ʿoumra est invalide, l'ajout n'est pas valable (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui a terminé cette ʿoumra dans les mois du pèlerinage, puis fait le pèlerinage la même année, est dans la troisième façon de faire (al-Ḥaṭṭāb). Voir la fiche 21."
    ],
    divergences: [],
    exemple: "Le couple s'est assis au bout de la rangée, un peu à l'écart. C'est elle qui parle. « Notre ʿoumra n'est plus valable. C'est notre faute. Alors on a pensé : on met tout de suite l'intention du pèlerinage par-dessus, et ça efface. » L'homme qui les écoute ne demande rien de plus. « Ça n'efface pas, dit-il doucement. Mais ce n'est pas fermé non plus. Finissez celle-ci. Après, vous commencerez le pèlerinage. Et après encore, vous referez la ʿoumra. » Elle compte sur ses doigts. « Trois choses. » « Trois choses », dit-il. Le mari respire enfin.",
    erreurs_frequentes: [
      "Ajouter un pèlerinage en pensant réparer une ʿoumra invalide.",
      "Abandonner une ʿoumra invalide sans la terminer."
    ],
    termes: [
      { ar: "عُمْرَةٌ فَاسِدَة", translit: "ʿoumratoun fâsida", def: "ʿOumra devenue invalide, par exemple par un rapport conjugal : on la termine quand même, puis on la refait." },
      { ar: "إِرْدَافُ الْحَجِّ", translit: "irdâfou l-hajj", def: "Ajouter un pèlerinage à une ʿoumra que l'on a déjà commencée ; on réunit alors les deux." },
      { ar: "عُمْرَة", translit: "ʿoumra", def: "Visite de la Kaʿba : les sept tours et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage, sans se tenir à ʿArafa." }
    ],
    quiz: [
      { q: "Peut-on ajouter un pèlerinage à une ʿoumra invalide ?", choix: ["Oui, et cela la répare", "Non, l'ajout ne compte pas", "Oui, contre deux bêtes", "Oui, avant midi"], bonne: 1, explication: "« شَرْطَ الْإِرْدَافِ أَنْ تَكُونَ الْعُمْرَةُ صَحِيحَةً » (al-Ḥaṭṭāb)." },
      { q: "Que fait-on alors de cette ʿoumra ?", choix: ["On la termine, puis on la refait", "On l'abandonne", "On la transforme en pèlerinage", "On n'y pense plus"], bonne: 0, explication: "« وَهُوَ عَلَى عُمْرَتِهِ الْفَاسِدَةِ فَيُتِمُّهَا وَيَقْضِيهَا » (ʿUlaysh)." },
      { q: "Mise en situation : ce couple a terminé sa ʿoumra invalide. Le pèlerinage commence demain, et la ʿoumra n'est pas refaite. S'ils font le pèlerinage, que vaut-il ?", choix: ["Il est invalide aussi", "Il compte pour la ʿoumra", "Il ne vaut qu'à moitié", "Il est complet ; ils referont la ʿoumra après"], bonne: 3, explication: "« وَحَجُّهُ تَامٌّ » (Mouḥammad, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "51" },
    alertes: [
      "Al-Ḥaṭṭāb écrit d'abord que cette personne « ne fait pas le pèlerinage avant d'avoir refait sa ʿoumra », puis que, si elle l'a fait avant, il est valable. Nous comprenons : refaire d'abord est ce qui est demandé, mais l'ordre inverse n'annule rien.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 28 (Shamela 21604, page 578) ; témoins : al-Kharashī et al-ʿAdawī (91/664) ; al-Mawwāq (21611/1149) ; ʿUlaysh (21614/760) ; at-Tawḍīḥ (14442/1038)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-15",
    kitab: "haj", bab: "01", fasl: "05", ordre: 15,
    titre: "Il termine alors ses tours, mais ne fait pas tout de suite les trajets",
    titre_ar: "وَكَمَّلَهُ وَلَا يَسْعَى",
    objectif: "Savoir ce que l'on fait juste après avoir ajouté le pèlerinage au milieu de ses tours.",
    matn: "وَكَمَّلَهُ وَلَا يَسْعَى",
    regle_pratique: "Tu as ajouté le pèlerinage au milieu de tes tours ? Finis les sept tours et fais la prière qui suit. Mais ne fais pas tout de suite les trajets entre Ṣafā et Marwa : garde-les pour plus tard, après le grand tour.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Des trajets faits juste après ces tours ne sont pas à leur place : on doit les faire après un tour obligatoire, ici le grand tour."
    },
    explication: "Tu étais lancé : sept tours, puis sept trajets, c'était le programme de ta ʿoumra. Et d'un coup, au quatrième tour, tu as changé de programme. Tu fais maintenant le pèlerinage, et tu le commences de La Mecque même. Or celui qui part de La Mecque n'a pas de tours d'arrivée à faire : il est déjà là. Tes tours sont donc devenus un cadeau, un acte en plus. On ne laisse pas un cadeau à moitié : tu les finis. Mais les trajets, eux, doivent suivre des tours obligatoires. Les prochains, ce sera le grand tour, au retour de ʿArafa. Un peu de patience : ils t'attendent.",
    aqwal: [
      { auteur: "al-Moudawwana (par at-Tawḍīḥ)", avis: "Il finit ses tours et ne fait pas les trajets.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (par at-Tawḍīḥ)", avis: "Il n'est pas obligé de finir ses tours. Khalīl : ce n'est pas ce que dit al-Moudawwana à première lecture.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il les finit « وُجُوبًا وَصَلَّى رَكْعَتَيْنِ », obligatoirement, et prie deux rakʿas ; « فَيُؤَخِّرُ السَّعْيَ لِلْإِفَاضَةِ », il garde les trajets pour après le grand tour (al-Dardīr).",
    tarjih_hattab: "Un commentateur du livre pense que Khalīl parle ici d'une ʿoumra invalide. Pour al-Ḥaṭṭāb, c'est une inattention évidente : à une ʿoumra invalide, on ne peut rien ajouter, et l'on fait donc ses trajets normalement.",
    tanbihat: [
      "Celui qui a ajouté le pèlerinage à La Mecque avant de commencer ses tours n'a ni tours ni trajets à faire pour l'instant (al-Ḥaṭṭāb).",
      "Celui qui l'a ajouté avant d'entrer dans le territoire sacré fait les tours de l'arrivée, puis les trajets, comme tous ceux qui arrivent (al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Septième tour. Aristide a prié ses deux rakʿas, et sa fille l'attrape par la manche. « Allez, papa, Ṣafā, c'est par là ! » « Non. » « Comment, non ? On a répété le plan hier ! » « Le plan a changé au troisième tour. » Elle ouvre la bouche. Il pose un doigt sur le plan, sur le petit dessin des deux collines, et le fait glisser tout au bout de la feuille, après ʿArafa. « On le fera là. » « Mais on est à côté ! » « Oui, dit Aristide. On viendra exprès. »",
    erreurs_frequentes: [
      "Enchaîner avec les trajets, par habitude.",
      "S'arrêter au milieu des tours parce que l'on a changé de programme."
    ],
    termes: [
      { ar: "إِرْدَافُ الْحَجِّ", translit: "irdâfou l-hajj", def: "Ajouter un pèlerinage à une ʿoumra que l'on a déjà commencée ; on réunit alors les deux." },
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." },
      { ar: "طَوَافُ الْإِفَاضَةِ", translit: "tawâfou l-ifâda", def: "Le grand tour : les sept tours obligatoires de la Kaʿba, après ʿArafa." },
      { ar: "طَوَافُ الْقُدُومِ", translit: "tawâfou l-qoudoûm", def: "Les tours de l'arrivée : les premiers sept tours de la Kaʿba, faits par celui qui arrive pour le pèlerinage." },
      { ar: "رَكْعَتَا الطَّوَافِ", translit: "rakʿatâ t-tawâf", def: "Les deux unités de prière que l'on fait après le ṭawâf." }
    ],
    quiz: [
      { q: "Tu as ajouté le pèlerinage au quatrième tour. Que fais-tu des trois autres ?", choix: ["Je les laisse", "Je les remplace par une bête", "Je les finis", "J'en refais sept de plus"], bonne: 2, explication: "« أَيْ الطَّوَافَ الَّذِي أَرْدَفَ الْحَجَّ فِيهِ وُجُوبًا » (al-Dardīr)." },
      { q: "Quand feras-tu les trajets entre Ṣafā et Marwa ?", choix: ["Tout de suite", "Après le grand tour", "Avant ʿArafa, la nuit", "Jamais"], bonne: 1, explication: "« أَنْ لَا يَسْعَى إلَّا بَعْدَ طَوَافِ الْإِفَاضَةِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le frère d'Aristide a ajouté le pèlerinage à sa ʿoumra sur la route, bien avant le territoire sacré. En arrivant, que fait-il ?", choix: ["Les tours de l'arrivée, puis les trajets", "Rien avant ʿArafa", "Les trajets seulement", "Une autre ʿoumra"], bonne: 0, explication: "« لَزِمَهُ طَوَافُ الْقُدُومِ وَتَقْدِيمُ السَّعْيِ بَعْدَهُ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "51" },
    alertes: [
      "Texte d'al-Dardīr (21604/578) : « بَعْدَ طَوَافٍ وَاجِبٍ بِالْإِرْدَافِ سَقَطَ طَوَافُ الْقُدُومِ » ; lire « وَاجِبٍ، وَبِالْإِرْدَافِ سَقَطَ », « après un tour obligatoire ; or, avec cet ajout, les tours de l'arrivée ne sont plus dus », d'après la suite de la phrase (n° 2224). Le sens change.",
      "ʿUlaysh (21614/760) dit de celui qui ajoute avant ses tours qu'il n'a ni tours ni trajets avant le retour de ʿArafa. Al-Ḥaṭṭāb distingue : ajouté à La Mecque, oui ; ajouté avant le territoire sacré, il fait les tours de l'arrivée.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 28 (Shamela 21604, page 578) ; témoins : al-Kharashī et al-ʿAdawī (91/664) ; al-Mawwāq (21611/1149) ; ʿUlaysh (21614/760) ; at-Tawḍīḥ (14442/1037)."
    ],
    verification: "verifie"
  },
  /* Unité 371 — haj-01-05-16 à -21b : quand il est trop tard, le rasage, la troisième façon et sa bête */
  {
    id: "haj-01-05-16",
    kitab: "haj", bab: "01", fasl: "05", ordre: 16,
    titre: "Les gestes de la ʿoumra sont compris dans ceux du pèlerinage",
    titre_ar: "وَتَنْدَرِجُ",
    objectif: "Savoir combien de fois faire chaque geste quand on a réuni la ʿoumra et le pèlerinage.",
    matn: "وَتَنْدَرِجُ",
    regle_pratique: "Tu as réuni la ʿoumra et le pèlerinage ? Ne fais pas tout en double. Fais les gestes du pèlerinage, une seule fois : ils comptent pour les deux. Et ne te rase pas après tes premiers tours et tes trajets : tu n'as encore rien terminé.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Celui qui se croit sorti de sa ʿoumra après les tours et les trajets, et qui se rase ou se parfume, doit une compensation. S'il a un rapport conjugal, son pèlerinage est à refaire, en réunissant de nouveau les deux."
    },
    explication: "Imagine deux rivières qui se rejoignent. Après, il n'y a plus qu'un seul lit, et l'on ne sait plus dire « cette eau-là vient de celle-ci ». C'est exactement cela. Aboū Ḥanīfa demande deux fois les tours et deux fois les trajets ; l'école malikite, une seule. Le piège est dans la tête. On arrive, on fait ses tours, ses trajets, et l'on se dit : « Bon, la ʿoumra, c'est fait. » Non ! Rien n'est fait. Al-Ḥaṭṭāb insiste beaucoup : la ʿoumra dure jusqu'à la fin, comme le pèlerinage. Les deux sortent ensemble, par la même porte.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb)", avis: "Ses premiers tours et ses trajets sont pour les deux à la fois ; il ne sort pas de l'un sans l'autre.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "Les tours, les trajets et le rasage du pèlerinage dispensent de ceux de la ʿoumra.", statut: "non_precise" },
      { auteur: "Aboū Ḥanīfa (par al-Kharashī)", avis: "Il faut faire deux fois les tours et deux fois les trajets.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « يَسْتَغْنِي بِطَوَافِهِ وَسَعْيِهِ وَحِلَاقِهِ عَمَّا وَافَقَ ذَلِكَ مِنْ عَمَلِهَا », les tours, les trajets et le rasage du pèlerinage suffisent aussi pour la ʿoumra (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb explique quelle intention avoir : on fait les tours de l'arrivée, puis les trajets, pour cet état de pèlerinage où l'on est entré pour les deux. On ne vise pas « les gestes de la ʿoumra », et l'on ne se dit pas qu'elle est finie.",
    tanbihat: [
      "Pas besoin de penser « ceci est pour les deux » à chaque geste. Même celui qui n'y a pas pensé du tout a bien fait (al-Ḥaṭṭāb).",
      "Quelqu'un croyait ne faire qu'une ʿoumra pendant ses premiers tours. S'il s'en rend compte à La Mecque, il recommence les tours et les trajets ; s'il est déjà rentré chez lui, c'est valable (al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "« Et de une ! » dit Désiré en descendant de Marwa. Il cherche déjà le coiffeur des yeux. Odile le retient par le bras. « Où tu vas ? » « Me raser. La ʿoumra, c'est fini, non ? » « Pour ceux qui ne font qu'elle. Toi, tu as pris les deux. » Désiré passe la main dans ses cheveux, qui sont longs, et pleins de poussière. « Alors c'est fini quand ? » « Quand tout sera fini. » Il soupire. « Et de zéro », dit-il. Et ils rient, tous les deux, au milieu de la foule.",
    erreurs_frequentes: [
      "Se raser après les premiers trajets, en croyant sa ʿoumra terminée.",
      "Faire deux fois les tours et deux fois les trajets."
    ],
    termes: [
      { ar: "قِرَان", translit: "qirân", def: "Réunir la ʿoumra et le pèlerinage en une seule fois, par l'intention." },
      { ar: "طَوَافُ الْقُدُومِ", translit: "tawâfou l-qoudoûm", def: "Les tours de l'arrivée : les premiers sept tours de la Kaʿba, faits par celui qui arrive pour le pèlerinage." },
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." },
      { ar: "حِلَاق", translit: "hilâq", def: "Se raser la tête à la fin du pèlerinage ou de la ʿoumra ; ce n'est pas un pilier, mais c'est obligatoire." }
    ],
    quiz: [
      { q: "Tu as réuni les deux. Combien de fois fais-tu les trajets entre Ṣafā et Marwa ?", choix: ["Deux fois", "Trois fois", "Jamais", "Une fois, pour les deux"], bonne: 3, explication: "« يَسْتَغْنِي بِطَوَافِهِ وَسَعْيِهِ » (al-Dardīr)." },
      { q: "Tu as oublié de penser à la ʿoumra pendant tes tours. Que se passe-t-il ?", choix: ["La ʿoumra est perdue", "Rien : c'est valable", "Tu dois une bête", "Tu recommences le voyage"], bonne: 1, explication: "« بَلْ لَوْ لَمْ يَسْتَشْعِرْ الْعُمْرَةَ أَجْزَأَهُ » (al-Dasūqī)." },
      { q: "Mise en situation : Désiré a fait ses premiers tours et ses trajets. Il veut se raser. Que lui dis-tu ?", choix: ["« Vas-y, la ʿoumra est finie »", "« Vas-y, mais paie une bête »", "« Attends : tu ne sortiras de l'une qu'avec l'autre »", "« Demande d'abord au coiffeur »"], bonne: 2, explication: "« وَلَا يَحِلُّ مِنْ وَاحِدَةٍ مِنْهُمَا دُونَ الْأُخْرَى » (al-Moudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "51–53" },
    alertes: [
      "Sanad déconseille à celui qui arrive avant les mois du pèlerinage de faire tout de suite les trajets. Al-Ḥaṭṭāb n'est pas convaincu : pour lui, al-Moudawwana dit plutôt qu'on les fait avant ʿArafa.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 28 (Shamela 21604, page 578) ; témoins : al-Kharashī et al-ʿAdawī (91/664) ; al-Mawwāq (21611/1149–1150) ; ʿUlaysh (21614/760) ; at-Tawḍīḥ (14442/1035–1036, 1038)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-17",
    kitab: "haj", bab: "01", fasl: "05", ordre: 17,
    titre: "Ajouter le pèlerinage après les tours, juste avant la prière, est déconseillé",
    titre_ar: "وَكُرِهَ قَبْلَ الرُّكُوعِ",
    objectif: "Savoir ce qui se passe si l'on ajoute le pèlerinage juste après les tours, avant la prière.",
    matn: "وَكُرِهَ قَبْلَ الرُّكُوعِ",
    regle_pratique: "Tu as fini les sept tours de ta ʿoumra, mais pas encore prié les deux rakʿas qui suivent. N'ajoute pas ton pèlerinage à ce moment-là : c'est déconseillé. Si tu l'as fait, cela compte : tu as réuni les deux, et tu dois une bête.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "L'ajout est valable : on prie ses deux rakʿas, on ne fait pas les trajets tout de suite, et l'on doit la bête de ceux qui réunissent les deux."
    },
    explication: "La porte est en train de se fermer, et tu passes le pied. C'est encore possible, mais ce n'est pas élégant. Pourquoi ce moment plutôt qu'un autre ? Parce que les tours sont faits : la ʿoumra a déjà eu l'essentiel d'elle-même, et ce temps-là est à elle. Il ne lui reste que sa prière. Y glisser un pèlerinage, c'est un peu couper la parole à quelqu'un juste avant son dernier mot. Mais ces deux rakʿas font partie des tours : tant qu'elles ne sont pas dites, les tours ne sont pas tout à fait clos. Voilà pourquoi l'ajout passe encore.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "C'est déconseillé. S'il l'a fait, il y est tenu, il a réuni les deux et doit une bête.", statut: "non_precise" },
      { auteur: "L'école (par al-Ḥaṭṭāb)", avis: "Ajouté après les tours et avant la prière, c'est valable.", statut: "mashhur" },
      { auteur: "Mālik et Ibn al-Qāsim (par at-Tawḍīḥ)", avis: "On rapporte d'eux deux réponses : on peut l'ajouter à ce moment, ou on ne le peut plus.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est déconseillé, « وَيَصِحُّ إرْدَافُهُ », et l'ajout est valable (al-Dardīr). Pendant la prière elle-même, il est valable aussi.",
    tarjih_hattab: null,
    tanbihat: [
      "Raison donnée par al-Kharashī : ce moment appartient à la ʿoumra."
    ],
    divergences: [],
    exemple: "Thérèse a fini. Sept tours, comptés sur les grains de son bracelet. Elle cherche un coin pour prier, et l'idée lui vient, toute chaude : « Et si je restais pour le pèlerinage ? » Elle ferme les yeux et le décide. Puis elle prie. Ensuite seulement, elle le raconte à son fils. Il fait une grimace. « Maman. Deux minutes plus tôt, c'était parfait. » « Et maintenant, c'est raté ? » « Non. C'est compté. C'était juste... pas le bon moment. » Thérèse hausse les épaules. « Les bonnes idées, dit-elle, ça ne prévient pas. »",
    erreurs_frequentes: [
      "Croire que, puisque c'est déconseillé, cela ne compte pas.",
      "Faire les trajets juste après, comme si l'on était encore dans une ʿoumra seule."
    ],
    termes: [
      { ar: "إِرْدَافُ الْحَجِّ", translit: "irdâfou l-hajj", def: "Ajouter un pèlerinage à une ʿoumra que l'on a déjà commencée ; on réunit alors les deux." },
      { ar: "رَكْعَتَا الطَّوَافِ", translit: "rakʿatâ t-tawâf", def: "Les deux unités de prière que l'on fait après le ṭawâf." },
      { ar: "قِرَان", translit: "qirân", def: "Réunir la ʿoumra et le pèlerinage en une seule fois, par l'intention." }
    ],
    quiz: [
      { q: "Quelqu'un ajoute son pèlerinage après ses tours, avant de prier. Que vaut cet ajout ?", choix: ["Il est valable, mais déconseillé", "Il est nul", "Il est recommandé", "Il annule la ʿoumra"], bonne: 0, explication: "« كُرِهَ لَهُ أَنْ يُرْدِفَ الْحَجَّ، فَإِنْ فَعَلَ لَزِمَهُ » (al-Moudawwana, par al-Ḥaṭṭāb)." },
      { q: "Pourquoi est-ce déconseillé à ce moment ?", choix: ["Parce qu'il y a trop de monde", "Parce qu'il fait nuit", "Parce que la prière est annulée", "Parce que ce moment appartient à la ʿoumra"], bonne: 3, explication: "« كَوْنُ الْوَقْتِ مُخْتَصًّا لِلْعُمْرَةِ » (al-Kharashī)." },
      { q: "Mise en situation : Thérèse a ajouté son pèlerinage, puis prié ses deux rakʿas. Que fait-elle des trajets entre Ṣafā et Marwa ?", choix: ["Elle les fait tout de suite", "Elle les garde pour après le grand tour", "Elle n'en fera jamais", "Elle les fait deux fois"], bonne: 1, explication: "« وَيَرْكَعُ لِذَلِكَ الطَّوَافِ وَيَسْعَى بَعْدَ الْإِفَاضَةِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "53" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 28 (Shamela 21604, page 578) ; témoins : al-Kharashī et al-ʿAdawī (91/664) ; al-Mawwāq (21611/1149–1152) ; ʿUlaysh (21614/760) ; at-Tawḍīḥ (14442/1036–1037)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-18",
    kitab: "haj", bab: "01", fasl: "05", ordre: 18,
    titre: "Après cette prière, ce n'est plus possible",
    titre_ar: "لَا بَعْدَهُ",
    objectif: "Savoir à partir de quand on ne peut plus ajouter le pèlerinage à sa ʿoumra.",
    matn: "لَا بَعْدَهُ",
    regle_pratique: "Tu as prié les deux rakʿas après tes tours, ou tu es en train de faire les trajets ? C'est trop tard pour ajouter ton pèlerinage : cela ne compterait pas. Termine ta ʿoumra, rase-toi, puis commence ton pèlerinage à part.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Celui qui l'a fait quand même continue sa ʿoumra. Il ne doit pas de bête, ni de rattrapage pour cet ajout. S'il n'a jamais fait le pèlerinage obligatoire, il lui reste à le faire."
    },
    explication: "Cette fois, la porte est fermée. Les tours sont faits, la prière est dite : la ʿoumra va vers sa fin, et plus rien ne peut s'y accrocher. Est-ce une mauvaise nouvelle ? Pas du tout. Il te reste les trajets et le rasage : c'est court. Après, tu seras libre, et tu pourras commencer un pèlerinage tout neuf. Tu feras simplement la troisième façon au lieu de la deuxième. Beaucoup s'inquiètent : « Mais je l'ai dit ! Je me suis engagé ! » Selon l'avis le plus répandu, tu ne dois rien. Tu avais promis quelque chose qui ne pouvait pas commencer.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "C'est déconseillé. S'il l'a fait, il continue ses trajets, sort de sa ʿoumra, puis commence le pèlerinage.", statut: "non_precise" },
      { auteur: "Yaḥyā ibn ʿOumar (par al-Ḥaṭṭāb)", avis: "« Puis commence le pèlerinage » : s'il le veut.", statut: "non_precise" },
      { auteur: "Ibn Bachîr (par al-Ḥaṭṭāb)", avis: "Il n'a pas à rattraper ce qu'il a ajouté.", statut: "mashhur" },
      { auteur: "ʿIyāḍ (par al-Ḥaṭṭāb)", avis: "La plupart des savants l'obligent à faire ce pèlerinage.", statut: "non_precise" },
      { auteur: "Mālik (autre réponse, par at-Tawḍīḥ)", avis: "On peut encore l'ajouter tant que les trajets ne sont pas finis.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « أَيْ بَعْدَ الرُّكُوعِ فَلَا يَصِحُّ », après cette prière, l'ajout n'est pas valable (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb prévient d'une mauvaise lecture : Khalīl ne veut pas dire « après la prière, ce n'est plus déconseillé ». C'est toujours déconseillé, et en plus cela ne compte pas.",
    tanbihat: [
      "Un cas difficile : quelqu'un a tout terminé, puis se souvient qu'il a manqué un tour de la Kaʿba, sans savoir si c'était pour sa ʿoumra ou pour son pèlerinage. Il revient faire ses tours et ses trajets, et sacrifie une bête. S'il y a eu un rapport conjugal entre-temps, il doit davantage (at-Tawḍīḥ, par al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Irénée court derrière Basile, entre Ṣafā et Marwa. « Attends ! J'ai décidé : j'ajoute le pèlerinage ! » Basile ne ralentit pas. « Trop tard. » « Comment ça, trop tard ? Le pèlerinage est dans une semaine ! » « Trop tard pour l'ajouter. Pas trop tard pour le faire. » Irénée trottine, essoufflé, il réfléchit. « Donc je finis ça... » « Oui. » « Je me rase... » « Oui. » « Et je recommence du début ? » « Voilà. » « Tu aurais pu le dire en marchant moins vite », dit Irénée.",
    erreurs_frequentes: [
      "Croire que l'on a réuni les deux, et ne pas se raser à la fin de sa ʿoumra.",
      "Croire que l'on a manqué son pèlerinage : on peut encore le commencer à part."
    ],
    termes: [
      { ar: "إِرْدَافُ الْحَجِّ", translit: "irdâfou l-hajj", def: "Ajouter un pèlerinage à une ʿoumra que l'on a déjà commencée ; on réunit alors les deux." },
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "رَكْعَتَا الطَّوَافِ", translit: "rakʿatâ t-tawâf", def: "Les deux unités de prière que l'on fait après le ṭawâf." }
    ],
    quiz: [
      { q: "À quel moment est-il trop tard pour ajouter son pèlerinage à sa ʿoumra ?", choix: ["Dès l'arrivée à La Mecque", "Au premier tour", "Après la prière qui suit les tours", "Seulement après le rasage"], bonne: 2, explication: "« وَلَا يَصِحُّ الْإِرْدَافُ حِينَئِذٍ » (al-Ḥaṭṭāb)." },
      { q: "Quelqu'un l'a fait pendant les trajets. Que doit-il ?", choix: ["Terminer sa ʿoumra, et rien de plus", "Une bête", "Deux bêtes", "Refaire sa ʿoumra"], bonne: 0, explication: "« فَإِنْ فَعَلَ فَلْيَمْضِ عَلَى سَعْيِهِ فَيَحِلَّ » (al-Moudawwana, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Irénée n'a jamais fait le pèlerinage. Il croit l'avoir commencé pendant ses trajets, puis il rentre chez lui après sa ʿoumra. Où en est-il ?", choix: ["Il est en état de pèlerinage pour un an", "Il a fait les deux", "Il doit une bête et c'est réglé", "Il a fait une ʿoumra ; le pèlerinage lui reste à faire"], bonne: 3, explication: "« فَإِنْ كَانَ الْحَجُّ حَجَّ الْإِسْلَامِ فَهُوَ فِي ذِمَّتِهِ » (Sanad, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "53–54" },
    alertes: [
      "Texte de Mawāhib (569/1163) : « فَإِنْ شَرَعَ فِي الطَّوَافِ بَعْدَ أَنْ يَرْكَعَ كُرِهَ » (« après avoir prié ») ; lire « قَبْلَ أَنْ يَرْكَعَ », « avant d'avoir prié » : al-Ḥaṭṭāb cite la même phrase ainsi à la page précédente (n° 2225). Le sens s'inverse.",
      "Texte de Mawāhib (569/1162) : « أَوْ عُمْرَةً عَلَى عُمْرَةٍ عَلَى حَجٍّ » (« une ʿoumra sur une ʿoumra sur un pèlerinage ») ; lire sans doute « أَوْ عُمْرَةً عَلَى عُمْرَةٍ أَوْ عَلَى حَجٍّ », « sur une ʿoumra ou sur un pèlerinage » (n° 2226). Le sens change.",
      "Texte de Mawāhib (569/1163) : « هَلْ يَلْزَمُهُ إحْرَامُهُ … أَمْ ذَلِكَ إذَا » ; il manque un mot ; lire « أَمْ لَا؟ وَذَلِكَ إذَا », « y est-il tenu, ou non ? C'est le cas quand… » (n° 2227). Le sens change.",
      "Texte de Mawāhib (569/1163) : « فَقَدْ أَسَاءَ لِلتَّبَاعُدِ » (« il a mal agi ») ; lire « فَسَدَ », « ces tours sont nuls », parce que trop de temps a passé (at-Tawḍīḥ, 14442/1037) (n° 2228). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 28 (Shamela 21604, page 578) ; témoins : al-Kharashī et al-ʿAdawī (91/664) ; al-Mawwāq (21611/1151–1152) ; ʿUlaysh (21614/760) ; at-Tawḍīḥ (14442/1036–1037)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-19",
    kitab: "haj", bab: "01", fasl: "05", ordre: 19,
    titre: "Commencer son pèlerinage après les trajets, sans s'être rasé : valable, mais pas permis",
    titre_ar: "وَصَحَّ بَعْدَ سَعْيٍ",
    objectif: "Savoir si l'on peut commencer un pèlerinage entre les trajets de la ʿoumra et le rasage.",
    matn: "وَصَحَّ بَعْدَ سَعْيٍ",
    regle_pratique: "Tu as fini les trajets de ta ʿoumra ? Rase-toi d'abord, et commence ton pèlerinage après. Si tu l'as commencé avant de te raser, il est valable, mais tu n'avais pas le droit de le faire, et tu dois une bête.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Le pèlerinage commencé trop tôt est valable. On ne peut plus se raser avant sa fin, et l'on doit une bête pour ce retard : voir la fiche 20."
    },
    explication: "Il ne reste qu'une chose à faire, une seule : le rasage. Et on l'oublie, ou bien on est pressé. Que se passe-t-il ? La ʿoumra est complète pour l'essentiel : ses piliers sont faits, et le rasage n'en est pas un. Donc rien n'empêche ton pèlerinage de commencer. Il est bien là, tout seul, sans être réuni à la ʿoumra. Alors où est le problème ? Tu viens de t'interdire de te raser, puisque tu es de nouveau en état de pèlerinage. Et ta ʿoumra attend toujours son dernier geste. Khalīl choisit ses mots avec finesse : il n'écrit pas « c'est permis », il écrit « c'est valable ».",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "Il fait un pèlerinage seul, et doit une bête pour avoir retardé le rasage de sa ʿoumra.", statut: "non_precise" },
      { auteur: "Khalīl, dans ses Manāsik (par al-Ḥaṭṭāb)", avis: "Tous sont d'accord : il n'a pas réuni les deux. Il est dans la troisième façon de faire s'il est sorti de sa ʿoumra dans les mois du pèlerinage.", statut: "non_precise" },
      { auteur: "Ibn Yoūnous (par al-Ḥaṭṭāb)", avis: "C'est « permis ». Al-Ḥaṭṭāb : il faut comprendre « valable ».", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَصَحَّ » veut dire que le pèlerinage est valable ; mais « لَا يَجُوزُ الْقُدُومُ عَلَى ذَلِكَ », on n'a pas le droit de le faire (al-Dasūqī). Al-Dardīr le dit valable, puis demande une bête.",
    tarjih_hattab: "Al-Ḥaṭṭāb trouve évident que ce n'est pas permis : on retarde, ou l'on perd, le rasage de sa ʿoumra.",
    tanbihat: [
      "Si la ʿoumra a été finie avant les mois du pèlerinage, on fait simplement un pèlerinage seul (al-Dardīr)."
    ],
    divergences: [],
    exemple: "Le car pour Minā démarre dans dix minutes. Colette a fini ses trajets à l'instant, les joues rouges. « Vite, mon intention pour le pèlerinage ! » « Et tes cheveux ? » demande Gisèle. « Quoi, mes cheveux ? » « Ta ʿoumra attend encore un petit coup de ciseaux. » « On n'a pas le temps ! » Gisèle fouille dans son sac, en sort une minuscule paire de ciseaux dorés, une paire de couturière. « Trente secondes », dit-elle. Et le car, pour une fois, part en retard.",
    erreurs_frequentes: [
      "Croire que « valable » veut dire « permis ».",
      "Oublier le dernier geste de sa ʿoumra parce que l'on est pressé."
    ],
    termes: [
      { ar: "حِلَاق", translit: "hilâq", def: "Se raser la tête à la fin du pèlerinage ou de la ʿoumra ; ce n'est pas un pilier, mais c'est obligatoire." },
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." },
      { ar: "عُمْرَة", translit: "ʿoumra", def: "Visite de la Kaʿba : les sept tours et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage, sans se tenir à ʿArafa." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Tu as fini les trajets de ta ʿoumra. Que fais-tu avant de commencer ton pèlerinage ?", choix: ["Je recommence les tours", "Je me rase", "Je sacrifie une bête", "J'attends l'année suivante"], bonne: 1, explication: "« تَرْكُ الْإِحْرَامِ بِالْحَجِّ حَتَّى يَحْلِقَ لِلْعُمْرَةِ » (al-Dasūqī)." },
      { q: "Pourquoi le pèlerinage commencé trop tôt est-il quand même valable ?", choix: ["Parce qu'il ne manquait que le rasage, qui n'est pas un pilier", "Parce que tout est permis à La Mecque", "Parce que l'on a payé", "Parce que la ʿoumra est annulée"], bonne: 0, explication: "« لِأَنَّهُ لَمْ يَبْقَ إلَّا الْحَلْقُ، وَلَيْسَ بِرُكْنٍ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le mari de Colette n'a pas attendu les ciseaux. Il a déjà mis son intention de pèlerinage. Que fait-il ?", choix: ["Il la retire", "Un pèlerinage réuni à sa ʿoumra", "Un pèlerinage valable, à part, avec une bête à offrir", "Rien : il doit tout refaire"], bonne: 2, explication: "« فَإِنْ أَرْدَفَ بَعْدَ السَّعْيِ لَمْ يَكُنْ قَارِنًا اتِّفَاقًا » (Khalīl, dans ses Manāsik, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "54" },
    alertes: [
      "Texte de Mawāhib (569/1163) : « لَا أَنَّهُ لَا يَجُوزُ الْإِقْدَامُ عَلَيْهِ » (« et non pas que c'est interdit ») ; le second « لَا » est en trop : « et non pas que c'est permis », d'après la phrase d'avant (n° 2229). Le sens s'inverse.",
      "Texte de ʿUlaysh (21614/760) : « وَأَشْعَرَ قَوْلُهُ صَحَّ بَعْدَ جَوَازِهِ » (« après sa permission ») ; lire « بِعَدَمِ جَوَازِهِ », « le mot \"valable\" laisse entendre que ce n'est pas permis » (n° 2230). Le sens s'inverse.",
      "Le statut « interdit » vient de la formule « on n'a pas le droit » (al-Kharashī, al-Dasūqī). Al-ʿAdawī précise : c'est bien une interdiction que l'on comprend.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 28 (Shamela 21604, page 578) ; témoins : al-Kharashī et al-ʿAdawī (91/664–665) ; al-Mawwāq (21611/1152) ; ʿUlaysh (21614/760)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-20",
    kitab: "haj", bab: "01", fasl: "05", ordre: 20,
    titre: "Mais on ne se rase plus avant la fin, et l'on sacrifie une bête",
    titre_ar: "وَحَرُمَ الْحَلْقُ وَأَهْدَى لِتَأْخِيرِهِ وَلَوْ فَعَلَهُ",
    objectif: "Savoir que faire de ses cheveux quand on a commencé son pèlerinage trop tôt.",
    matn: "وَحَرُمَ الْحَلْقُ وَأَهْدَى لِتَأْخِيرِهِ وَلَوْ فَعَلَهُ",
    regle_pratique: "Tu as commencé ton pèlerinage sans t'être rasé à la fin de ta ʿoumra ? Ne te rase plus avant la fin du pèlerinage, et sacrifie une bête. Si tu te rases quand même, tu dois la bête, et une compensation en plus.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Celui qui se rase avant la fin de son pèlerinage doit deux choses : la bête, et la compensation de celui qui se rase en état de pèlerinage."
    },
    explication: "On connaît tous ce réflexe : on a oublié quelque chose, alors on se dépêche de le faire, même trop tard. Ici, surtout pas. Tu étais en retard d'un rasage ; maintenant, te raser est une faute de plus. Les savants ont bien vu la tentation, et Khalīl ajoute exprès : « même s'il l'a fait ». Autrement dit : te raser n'efface pas la bête. Elle est due depuis l'instant où tu as commencé trop tôt. C'est un peu comme repasser un feu rouge en marche arrière. On ne répare pas une erreur par une autre ; on la laisse derrière soi, on paie ce que l'on doit, et on avance.",
    aqwal: [
      { auteur: "ʿAbd al-Ḥaqq (par al-Ḥaṭṭāb)", avis: "La bête reste due, et celui qui se rase doit aussi une compensation.", statut: "non_precise" },
      { auteur: "Un compagnon d'Ibn Yoūnous (par al-Ḥaṭṭāb)", avis: "S'il se rase, la bête du retard tombe, par comparaison avec une règle de la prière.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "S'il se rase, il n'y a plus de retard, donc plus de bête ; il ne doit que la compensation.", statut: "non_precise" },
      { auteur: "Ibn ʿAṭā' Allāh (par al-Ḥaṭṭāb, d'après at-Tādalī)", avis: "Pas de bête si le pèlerinage commence juste avant ʿArafa et que l'on se rase le jour de la fête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا يُفِيدُهُ، وَلَا بُدَّ مِنْ الْهَدْيِ وَعَلَيْهِ حِينَئِذٍ فِدْيَةٌ أَيْضًا », se raser ne lui sert à rien : il faut la bête, et il doit alors aussi une compensation (al-Dardīr).",
    tarjih_hattab: "Même si le temps entre les deux est très court, al-Ḥaṭṭāb pense que la bête est due : ce rasage-là appartient au pèlerinage, pas à la ʿoumra.",
    tanbihat: [
      "Al-Dasūqī et al-ʿAdawī retiennent la même chose : même la veille, la bête est due."
    ],
    divergences: [],
    exemple: "« J'ai oublié de me raser ! » Nestor a déjà la tondeuse en main. « Pose ça », dit sa femme. « Mais justement, je suis en retard ! » « Tu étais en retard hier. Aujourd'hui, tu es en pèlerinage. » Nestor regarde la tondeuse, qui ronronne. « Donc, si je me rase, je me trompe. Et si je ne me rase pas... » « Tu t'es déjà trompé. Une fois. » Elle appuie sur le bouton, et la tondeuse se tait. « Une fois, dit-elle, ça suffit. »",
    erreurs_frequentes: [
      "Se raser en vitesse pour « rattraper » sa ʿoumra.",
      "Croire que l'on ne doit plus la bête parce que l'on s'est rasé."
    ],
    termes: [
      { ar: "حِلَاق", translit: "hilâq", def: "Se raser la tête à la fin du pèlerinage ou de la ʿoumra ; ce n'est pas un pilier, mais c'est obligatoire." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "فِدْيَةُ الْأَذَى", translit: "fidyatou l-adhâ", def: "Compensation due par le pèlerin qui a fait un geste interdit, par exemple se raser à cause d'une gêne." }
    ],
    quiz: [
      { q: "Tu as commencé ton pèlerinage sans t'être rasé pour ta ʿoumra. Quand te raseras-tu ?", choix: ["Tout de suite", "Avant ʿArafa", "Jamais", "À la fin de mon pèlerinage"], bonne: 3, explication: "« حَتَّى يَفْرُغَ مِنْ حَجِّهِ » (al-Dardīr)." },
      { q: "Quelqu'un se rase quand même, trop tôt. Que doit-il ?", choix: ["Une bête et une compensation", "Rien", "Une compensation seulement", "Refaire sa ʿoumra"], bonne: 0, explication: "« فَيَلْزَمُهُ هَدْيٌ وَفِدْيَةٌ مَعًا » (al-Kharashī)." },
      { q: "Mise en situation : Nestor dit : « Si je me rase maintenant, il n'y a plus de retard, donc plus de bête. » Que lui réponds-tu ?", choix: ["« C'est vrai »", "« La bête est déjà due, et tu devrais une compensation en plus »", "« Seulement si tu te rases la nuit »", "« Demande pardon, et c'est tout »"], bonne: 1, explication: "« وَلَا يَسْقُطُ عَنْهُ دَمُ تَأْخِيرِ الْحِلَاقِ » (ʿAbd al-Ḥaqq, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "54–55" },
    alertes: [
      "Al-Dasūqī explique la bête de deux façons : d'abord parce que l'on a commencé avant de se raser ; ensuite, pour celui qui se rase trop tôt, parce qu'il n'a pas attendu. Le résultat est le même : une bête et une compensation.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 28–29 (Shamela 21604, pages 578–579) ; témoins : al-Kharashī et al-ʿAdawī (91/664–665) ; al-Mawwāq (21611/1152–1153) ; ʿUlaysh (21614/760–761)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-21",
    kitab: "haj", bab: "01", fasl: "05", ordre: 21,
    titre: "Troisième façon : la ʿoumra d'abord, puis le pèlerinage la même année",
    titre_ar: "ثُمَّ تَمَتُّعٌ بِأَنْ يَحُجَّ بَعْدَهَا وَإِنْ بِقِرَانٍ",
    objectif: "Connaître la troisième façon de faire : la ʿoumra d'abord, puis le pèlerinage.",
    matn: "ثُمَّ تَمَتُّعٌ بِأَنْ يَحُجَّ بَعْدَهَا وَإِنْ بِقِرَانٍ",
    regle_pratique: "La troisième façon : tu fais une ʿoumra dans les mois du pèlerinage, tu en sors, puis tu fais ton pèlerinage la même année. Entre les deux, tu vis normalement. Tu sacrifieras une bête.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Celui qui choisit cette façon doit une bête, si les conditions des fiches 21b à 31 sont réunies. S'il réunit en plus une autre ʿoumra à son pèlerinage, il en doit deux."
    },
    explication: "C'est la façon la plus légère, et son nom le dit : « tamattouʿ », c'est profiter. Profiter de quoi ? D'un voyage économisé, disent les uns : tu fais en une fois ce qui en demandait deux. Du répit entre les deux, disent les autres : une fois ta ʿoumra finie, tu retrouves ton parfum, tes vêtements, ta vie de couple, jusqu'au jour où tu recommences. L'école malikite la place en troisième, justement à cause de cette pause. Mais la troisième sur trois bonnes façons ! Al-Lakhmī la mettait première, et des savants refusaient même de les classer, puisque le Prophète les a permises toutes les trois.",
    aqwal: [
      { auteur: "L'école (par al-Kharashī)", avis: "Cette façon vient après la réunion des deux.", statut: "mashhur" },
      { auteur: "Le cadi ʿAbd al-Wahhāb et al-Lakhmī (par al-ʿAdawī)", avis: "Elle vaut mieux que de réunir les deux.", statut: "non_precise" },
      { auteur: "Un groupe de savants (par Ibn Rushd, cité par al-Mawwāq)", avis: "On ne classe pas ces trois façons : le Prophète les a toutes établies, sans en préférer une.", statut: "non_precise" },
      { auteur: "Des savants de Kairouan (par al-Ḥaṭṭāb)", avis: "Celui qui fait la ʿoumra, puis réunit une ʿoumra et un pèlerinage, pourrait ne devoir qu'une bête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : on fait une ʿoumra, « ثُمَّ يُحِلَّ مِنْهَا فِي أَشْهُرِ الْحَجِّ », on en sort dans les mois du pèlerinage, puis on fait le pèlerinage ; si on le réunit à une autre ʿoumra, « وَلَزِمَهُ هَدْيَانِ », on doit deux bêtes (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui a fait plusieurs ʿoumras dans les mois du pèlerinage, puis le pèlerinage, ne doit qu'une seule bête (an-Nawādir, par al-Ḥaṭṭāb).",
      "Même après une ʿoumra devenue invalide, on est dans cette façon de faire (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "Célestine a vingt jours devant elle. Le premier soir, elle fait sa ʿoumra. Le lendemain, elle sort de l'hôtel en robe bleue, parfumée, les cheveux coupés. Un voisin de palier s'arrête, choqué. « Vous n'êtes pas en pèlerinage ? » « Pas encore. » « Mais vous êtes à La Mecque ! » « J'ai fini la première partie. La deuxième commence dans deux semaines. » « Et entre les deux ? » Célestine ajuste son foulard, elle sent la fleur d'oranger. « Entre les deux, dit-elle, je vis. C'est même prévu. »",
    erreurs_frequentes: [
      "Croire que l'on doit rester sans parfum entre la ʿoumra et le pèlerinage.",
      "Oublier la bête, parce que cette façon paraît plus simple."
    ],
    termes: [
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "عُمْرَة", translit: "ʿoumra", def: "Visite de la Kaʿba : les sept tours et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage, sans se tenir à ʿArafa." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "قِرَان", translit: "qirân", def: "Réunir la ʿoumra et le pèlerinage en une seule fois, par l'intention." }
    ],
    quiz: [
      { q: "Quel est l'ordre, dans la troisième façon ?", choix: ["Le pèlerinage, puis la ʿoumra", "Les deux en même temps", "La ʿoumra, on en sort, puis le pèlerinage", "Le pèlerinage seulement"], bonne: 2, explication: "« بِأَنْ يُحْرِمَ بِعُمْرَةٍ وَيَحِلَّ مِنْهَا فِي أَشْهُرِ الْحَجِّ ثُمَّ يَحُجُّ بَعْدَهَا » (al-Ḥaṭṭāb)." },
      { q: "Quelqu'un fait trois ʿoumras en chawwâl, puis le pèlerinage. Combien de bêtes doit-il ?", choix: ["Une", "Trois", "Quatre", "Aucune"], bonne: 0, explication: "« فَهَدْيٌ وَاحِدٌ يُجْزِئُهُ » (an-Nawādir, par al-Dasūqī)." },
      { q: "Mise en situation : Célestine a terminé sa ʿoumra et attend le pèlerinage. Peut-elle se parfumer ?", choix: ["Non, jamais à La Mecque", "Non, elle est en état de pèlerinage", "Oui, contre une compensation", "Oui, jusqu'à ce qu'elle commence son pèlerinage"], bonne: 3, explication: "« لِأَنَّهُ تَمَتَّعَ مِنْ عُمْرَتِهِ بِالنِّسَاءِ وَالطِّيبِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "55" },
    alertes: [
      "Texte de Mawāhib (569/1164) : « ثُمَّ تَمَتَّعَ » (« puis il a profité ») ; lire « ثُمَّ تَمَتُّعٌ », « puis le tamattouʿ », comme al-Dardīr (n° 2134). Le sens change.",
      "Texte de Mawāhib (569/1164) : « دَمَانِ لِتَمَتُّعِهِ وَدَمٌ لِقِرَانِهِ » (« deux bêtes pour l'un, et une pour l'autre ») ; lire « دَمَانِ، دَمٌ لِتَمَتُّعِهِ وَدَمٌ لِقِرَانِهِ », « deux bêtes : une pour l'un, une pour l'autre » (at-Tawḍīḥ, 14442/1040) (n° 2231). Le sens change.",
      "Plusieurs ʿoumras : Mawāhib (569/1164) cite aussi ash-Shāmil, où il est écrit que la bête se répète à chaque ʿoumra. Nous suivons an-Nawādir, repris par al-Kharashī, al-Dasūqī et ʿUlaysh : une seule.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29 (Shamela 21604, page 579) ; témoins : al-Kharashī et al-ʿAdawī (91/665) ; al-Mawwāq (21611/1153–1154) ; ʿUlaysh (21614/761) ; at-Tawḍīḥ (14442/1035, 1040)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-21b",
    kitab: "haj", bab: "01", fasl: "05", ordre: 21,
    titre: "Ces deux façons obligent à sacrifier une bête, sauf pour ceux qui vivent à La Mecque",
    titre_ar: "وَشَرْطُ دَمِهِمَا عَدَمُ إقَامَةٍ بِمَكَّةَ أَوْ ذِي طُوًى وَقْتَ فِعْلِهِمَا وَإِنْ بِانْقِطَاعٍ بِهَا",
    objectif: "Savoir qui doit la bête de la deuxième et de la troisième façon.",
    matn: "وَشَرْطُ دَمِهِمَا عَدَمُ إقَامَةٍ بِمَكَّةَ أَوْ ذِي طُوًى وَقْتَ فِعْلِهِمَا وَإِنْ بِانْقِطَاعٍ بِهَا",
    regle_pratique: "Tu as réuni la ʿoumra et le pèlerinage, ou fait l'une puis l'autre ? Tu dois une bête. Seuls en sont dispensés ceux qui vivent pour de bon à La Mecque, ou tout près, au moment où ils commencent. Y passer quelques mois ne suffit pas.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "La bête reste due. Celui qui vit à La Mecque, lui, ne doit rien."
    },
    explication: "Pourquoi l'habitant de La Mecque est-il dispensé ? Khalīl s'appuie sur le Coran, qui réserve cette règle à « celui dont la famille n'habite pas près de la Mosquée sacrée ». Et cela se comprend : toi, tu as économisé un voyage ; lui, il est chez lui, il n'a rien économisé. Reste à savoir ce que veut dire « habiter ». Deux ans dans un appartement, à cinq minutes de la Kaʿba, avec un billet de retour dans le tiroir : tu n'habites pas, tu séjournes. Habiter, c'est ne plus prévoir de partir. Celui qui a quitté son pays et s'est installé là pour toujours est compté comme un enfant de La Mecque.",
    aqwal: [
      { auteur: "Mālik (al-Mouwaṭṭa', par al-Ḥaṭṭāb)", avis: "Celui qui est venu s'installer à La Mecque et y habite, puis fait une ʿoumra et le pèlerinage, est comme les gens de La Mecque.", statut: "non_precise" },
      { auteur: "al-Bājī (par al-Ḥaṭṭāb)", avis: "Il faut s'être installé avant de commencer sa ʿoumra.", statut: "non_precise" },
      { auteur: "L'école (par at-Tawḍīḥ)", avis: "L'habitant de La Mecque qui réunit les deux ne doit pas de bête.", statut: "mashhur" },
      { auteur: "Ibn al-Mājishoūn (par at-Tawḍīḥ)", avis: "Il en doit une ; al-Lakhmī a choisi cet avis.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : la bête est due à condition de ne pas être installé à La Mecque ; celui qui y séjourne, « الَّذِي نِيَّتُهُ الِانْتِقَالُ مِنْهَا، أَوْ لَا نِيَّةَ لَهُ فَعَلَيْهِ الْهَدْيُ », avec l'intention d'en partir, ou sans intention précise, doit la bête (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb conclut, après avoir cité plusieurs livres : ce qui dispense, c'est de s'être installé pour de bon. Un séjour sans cette intention ne dispense pas, même s'il est très long.",
    tanbihat: [
      "Dhou Ṭouwā est un lieu à l'entrée de La Mecque : il est compté comme La Mecque. Il en va de même de tout endroit que le voyageur qui part de La Mecque doit dépasser avant de pouvoir raccourcir sa prière (al-Dasūqī).",
      "L'habitant de La Mecque a le droit, lui aussi, de choisir ces façons de faire (at-Tawḍīḥ)."
    ],
    divergences: [],
    exemple: "« On est de La Mecque, nous, maintenant », dit Basile. Sa femme lève un sourcil. « Depuis quand ? » « Quatorze mois ! Le boulanger me fait crédit. » « Et la maison de Saumur ? » « On la garde, pour la retraite. » « Et les cartons, dans le couloir ? » Basile regarde les cartons. Il ne les a jamais ouverts. Il y a écrit dessus, de sa main : À RAMENER. « Bon, dit-il. On n'est peut-être pas tout à fait de La Mecque. » « Alors on offrira une bête », dit-elle. « Et le boulanger en aura un morceau. »",
    erreurs_frequentes: [
      "Se croire dispensé parce que l'on travaille à La Mecque depuis des mois.",
      "Croire que l'habitant de La Mecque n'a droit qu'au pèlerinage seul."
    ],
    termes: [
      { ar: "حَاضِرُو الْمَسْجِدِ الْحَرَامِ", translit: "hâdirou l-masjidi l-harâm", def: "Ceux qui vivent à La Mecque pour de bon, ou tout près : ils ne doivent pas la bête du qirân ni celle du tamattouʿ." },
      { ar: "ذُو طُوًى", translit: "dhoû touwâ", def: "Lieu à l'entrée de La Mecque, compté comme La Mecque elle-même." },
      { ar: "وَطَن", translit: "watan", def: "Résidence définitive : le lieu qu'on habite avec l'intention de ne pas le quitter." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Qui est dispensé de la bête ?", choix: ["Celui qui a passé un mois à La Mecque", "Celui qui y habite pour de bon", "Celui qui a déjà fait dix pèlerinages", "Celui qui voyage seul"], bonne: 1, explication: "« وَالْمُرَادُ بِالْإِقَامَةِ: الِاسْتِيطَانُ » (al-Ḥaṭṭāb)." },
      { q: "Un séjour de cinq ans à La Mecque, avec l'idée de rentrer un jour : la bête est-elle due ?", choix: ["Oui", "Non", "Oui, mais la moitié", "Non, après la première année"], bonne: 0, explication: "« وَأَنَّ الْإِقَامَةَ بِغَيْرِ نِيَّةِ الِاسْتِيطَانِ لَا تُسْقِطُ الدَّمَ، وَلَوْ طَالَتْ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : une voisine de Basile a tout vendu et s'est installée à La Mecque pour toujours, il y a un an. Elle fait une ʿoumra, puis le pèlerinage. Que doit-elle ?", choix: ["Une bête", "Deux bêtes", "Rien", "Dix jours de jeûne"], bonne: 2, explication: "« وَهُوَ بِمَنْزِلَةِ أَهْلِ مَكَّةَ إذَا كَانَ مِنْ سَاكِنِيهَا » (Mālik, al-Mouwaṭṭa', par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "55–57" },
    alertes: [
      "Al-Mawwāq (21611/1154) écrit « إقَامَتِهِ » dans le texte de Khalīl, au lieu de « إقَامَةٍ ». Même sens (n° 2135).",
      "Texte de Mawāhib (569/1165) : « بَيْنَ الْحَجُوقَيْنِ » ; lire « الْحَجُونَيْنِ », nom de lieu à La Mecque (al-ʿAdawī, 91/665 ; ʿUlaysh, 21614/761) (n° 2232).",
      "Texte de Mawāhib (569/1165) : « نَاوِيهِ لَمْ يَفْدِهِ » (« il ne l'a pas racheté ») ; lire « لَمْ يُفِدْهُ », « avoir l'intention de s'installer ne lui sert pas », d'après la suite (n° 2233). Le sens change.",
      "Texte d'al-Dasūqī (21604/579) : « يَهْبِطُ مِنْهَا الْمُقْبِرَةُ مَكَّةَ » (« le cimetière en descend ») ; lire « إلَى مَقْبَرَةِ مَكَّةَ », « par où l'on descend vers le cimetière de La Mecque » (569/1165) (n° 2234). Le sens change.",
      "Les autres cas (celui qui s'absente, celui qui arrive pour s'installer, celui qui a deux foyers) : fiches 22 à 25.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29 (Shamela 21604, page 579) ; témoins : al-Kharashī et al-ʿAdawī (91/665) ; al-Mawwāq (21611/1154) ; ʿUlaysh (21614/761) ; at-Tawḍīḥ (14442/1038, 1040–1041)."
    ],
    verification: "verifie"
  },
  /* Unité 372 — haj-01-05-22 à -29 : qui est compté comme habitant de La Mecque, les autres conditions de la bête */
  {
    id: "haj-01-05-22",
    kitab: "haj", bab: "01", fasl: "05", ordre: 22,
    titre: "L'habitant de La Mecque parti pour une affaire reste un habitant",
    titre_ar: "أَوْ خَرَجَ لِحَاجَةٍ",
    objectif: "Savoir si l'habitant de La Mecque qui s'absente reste dispensé de la bête.",
    matn: "أَوْ خَرَجَ لِحَاجَةٍ",
    regle_pratique: "Tu habites La Mecque pour de bon, et tu es parti pour ton travail ou une affaire, avec l'intention de revenir ? Tu es toujours de La Mecque, même après une longue absence. Si tu reviens par une ʿoumra puis fais le pèlerinage, tu ne dois pas de bête.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Pas de bête à offrir. On n'est plus dispensé si l'on a renoncé à habiter La Mecque : voir la fiche 23."
    },
    explication: "Où est-on chez soi ? Là où l'on compte revenir. Un marin passe onze mois sur douze en mer ; demandez-lui où il habite, il ne répondra pas « en mer ». C'est la même chose ici. Tu pars vendre des tissus, soigner un parent, garder une frontière. Les mois passent, les années peut-être. Mais ta maison t'attend, et tu le sais. Tu n'as pas cessé d'être de La Mecque. Cela vaut aussi pour celui qui n'y est pas né : il s'y est installé, il y a laissé les siens, ou même il y vivait seul. Ce n'est pas l'acte de naissance qui compte.",
    aqwal: [
      { auteur: "Mālik (al-ʿOutbiyya et al-Mawwāziyya, par at-Tawḍīḥ)", avis: "Celui qui a laissé sa famille à La Mecque et part pour une expédition ou un commerce ne doit rien à son retour, comme les gens de La Mecque.", statut: "non_precise" },
      { auteur: "Mouḥammad ibn al-Mawwāz (par at-Tawḍīḥ)", avis: "À condition de s'y être installé avant de commencer sa ʿoumra. Même règle s'il y vivait sans famille.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd al-Barr (par Ibn ʿArafa, cité par al-Ḥaṭṭāb)", avis: "On n'est de La Mecque qu'après y avoir habité un an. Ibn ʿArafa : cet avis pose problème.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est parti « وَنِيَّتُهُ الرُّجُوعُ فَلَا دَمَ عَلَيْهِ », avec l'intention de revenir, donc il ne doit pas de bête (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Que l'absence soit longue ou courte ne change rien (al-Kharashī)."
    ],
    divergences: [],
    exemple: "Eugène vend des lampes. Cela fait trois ans qu'il les vend loin de La Mecque, de ville en ville, avec une valise pleine d'ampoules. Quand il revient, en chawwâl, il commence par une ʿoumra. Au retour des trajets, son voisin l'attrape par l'épaule. « Tu fais le pèlerinage, cette année ? Prépare une bête, alors ! » « Pourquoi ? J'habite ici. » « Trois ans qu'on ne t'a pas vu ! » Eugène sort de sa poche une clé, usée, brillante. Il l'enfonce dans la serrure. Elle tourne du premier coup. « Tu vois, dit-il. Elle, elle se souvient. »",
    erreurs_frequentes: [
      "Croire qu'une longue absence fait perdre sa place d'habitant.",
      "Croire qu'il faut être né à La Mecque pour être dispensé."
    ],
    termes: [
      { ar: "حَاضِرُو الْمَسْجِدِ الْحَرَامِ", translit: "hâdirou l-masjidi l-harâm", def: "Ceux qui vivent à La Mecque pour de bon, ou tout près : ils ne doivent pas la bête du qirân ni celle du tamattouʿ." },
      { ar: "وَطَن", translit: "watan", def: "Résidence définitive : le lieu qu'on habite avec l'intention de ne pas le quitter." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." }
    ],
    quiz: [
      { q: "Un habitant de La Mecque part travailler deux ans, avec l'intention de revenir. Qu'est-il, à son retour ?", choix: ["Un visiteur venu de loin", "Un habitant de La Mecque", "Un voyageur", "On ne peut pas savoir"], bonne: 1, explication: "« فَإِنَّهُ مِنْ الْحَاضِرِينَ، وَإِنْ خَرَجَ لِحَاجَةٍ » (al-Ḥaṭṭāb)." },
      { q: "Qu'est-ce qui pourrait changer cela ?", choix: ["Être parti plus d'un an", "Avoir gagné de l'argent", "Avoir voyagé seul", "Avoir renoncé à habiter La Mecque"], bonne: 3, explication: "« إذَا لَمْ يَرْفُضْ سُكْنَاهَا » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Eugène revient à La Mecque par une ʿoumra en chawwâl, puis fait le pèlerinage. Que doit-il ?", choix: ["Rien", "Une bête", "Deux bêtes", "Une compensation"], bonne: 0, explication: "« لَا يَكُونُ مُتَمَتِّعًا، وَلَا دَمَ عَلَيْهِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "57" },
    alertes: [
      "Texte de Mawāhib (569/1166) : « وَلَوْ طَلَب إقَامَتَهُ بِغَيْرِهَا » (« même s'il a cherché à rester ailleurs ») ; lire « وَلَوْ طَالَتْ إقَامَتُهُ », « même s'il est resté longtemps ailleurs » (al-Kharashī, 91/665) (n° 2235). Le sens change.",
      "Texte de Mawāhib (569/1166) : « تَرَكَ آفَاقِيٌّ أَهْلَهُ بِمَكَّةَ أَوْ خَرَجَ لِغَزْوٍ » (« ou il est parti ») ; lire « وَخَرَجَ », « et il est parti », comme dans la phrase de Mālik citée juste avant (n° 2236). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29 (Shamela 21604, page 579) ; témoins : al-Kharashī et al-ʿAdawī (91/665) ; al-Mawwāq (21611/1155–1156) ; ʿUlaysh (21614/762) ; at-Tawḍīḥ (14442/1041–1042)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-23",
    kitab: "haj", bab: "01", fasl: "05", ordre: 23,
    titre: "Mais pas s'il s'est installé ailleurs",
    titre_ar: "لَا انْقَطَعَ بِغَيْرِهَا",
    objectif: "Savoir quand un habitant de La Mecque cesse de l'être.",
    matn: "لَا انْقَطَعَ بِغَيْرِهَا",
    regle_pratique: "Tu habitais La Mecque, mais tu l'as quittée pour t'installer ailleurs, sans idée de revenir y vivre ? Tu es maintenant comme tous ceux qui viennent de loin. Si tu réunis la ʿoumra et le pèlerinage, ou fais l'une puis l'autre, tu dois une bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La bête reste due, comme pour tout visiteur."
    },
    explication: "C'est l'autre moitié de la fiche 22, et tout tient dans une phrase que l'on se dit à soi-même : « je reviendrai », ou « je ne reviendrai pas ». Être né à La Mecque est un honneur, mais ce n'est pas une dispense à vie. Tu as rendu les clés, déménagé les meubles, inscrit les enfants dans une autre ville. Quand tu reviens, tu fais un voyage. Et tu profites, comme les autres, de faire deux choses en un seul voyage. La règle est donc la même que pour eux. Rien d'humiliant là-dedans : elle regarde ta vie d'aujourd'hui, pas ton arbre généalogique.",
    aqwal: [
      { auteur: "al-Ḥaṭṭāb", avis: "Celui qui s'est installé ailleurs et a renoncé à habiter La Mecque n'est plus compté parmi ses habitants.", statut: "non_precise" },
      { auteur: "Ibn al-Ḥājib (par at-Tawḍīḥ)", avis: "Les gens de La Mecque partis s'installer ailleurs sont comme ceux de l'extérieur.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est parti « رَافِضًا سُكْنَاهَا », en renonçant à y habiter ; il doit donc la bête (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La différence avec la fiche 22 tient à une seule chose : l'intention de revenir (al-Kharashī)."
    ],
    divergences: [],
    exemple: "Lucette montre une fenêtre, au troisième étage, avec un pot de basilic. « C'est là que je suis née. » Ses petits-enfants lèvent le nez. « Alors toi, mamie, tu n'as pas besoin d'offrir une bête ? Papa a dit que les gens d'ici n'en offrent pas ! » Lucette regarde le basilic. Ce n'est pas le sien. « Les gens d'ici, oui. » « Mais tu es d'ici ! » « J'étais d'ici. Maintenant je suis de Nantes. » Elle reste encore un moment sous la fenêtre. « J'offrirai une bête, dit-elle. Et ça ne m'empêchera pas de regarder. »",
    erreurs_frequentes: [
      "Se croire dispensé parce que l'on est né à La Mecque.",
      "Croire que garder un cousin ou un ami sur place suffit."
    ],
    termes: [
      { ar: "رَفْضُ السُّكْنَى", translit: "rafdou s-souknâ", def: "Le renoncement à habiter une ville ; il est sans effet si l'on y a une épouse." },
      { ar: "حَاضِرُو الْمَسْجِدِ الْحَرَامِ", translit: "hâdirou l-masjidi l-harâm", def: "Ceux qui vivent à La Mecque pour de bon, ou tout près : ils ne doivent pas la bête du qirân ni celle du tamattouʿ." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Quelqu'un est né à La Mecque et vit ailleurs, pour toujours. Il fait la ʿoumra, puis le pèlerinage. Que doit-il ?", choix: ["Rien, il y est né", "Une demi-bête", "Une bête", "Une aumône"], bonne: 2, explication: "« فَيَلْزَمُهُ دَمُ الْمُتْعَةِ وَالْقِرَانِ » (al-Kharashī)." },
      { q: "Qu'est-ce qui sépare ce cas de celui de la fiche 22 ?", choix: ["La distance", "L'intention de revenir y habiter", "L'âge", "Le nombre d'enfants"], bonne: 1, explication: "« أَمَّا إنَّ لَمْ يَرْفُضْ سُكْنَاهَا فَهُوَ، قَوْلُهُ: أَوْ خَرَجَ لِحَاجَةٍ » (al-Kharashī)." },
      { q: "Mise en situation : le frère de Lucette vit à Lyon, mais il a gardé sa maison à La Mecque et compte y revenir pour toujours. Il fait la ʿoumra, puis le pèlerinage. Que doit-il ?", choix: ["Une bête", "Deux bêtes", "Cela dépend de son âge", "Rien : il est parti sans renoncer à y habiter"], bonne: 3, explication: "« وَأَمَّا إنْ لَمْ يَرْفُضْ سُكْنَاهَا » (al-Dasūqī). Voir la fiche 22." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "57" },
    alertes: [
      "Le « ص » de Mawāhib et d'al-Mawwāq ajoute « إنْ » : « لَا إنْ انْقَطَعَ بِغَيْرِهَا ». Même sens que notre texte.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29 (Shamela 21604, page 579) ; témoins : al-Kharashī et al-ʿAdawī (91/666) ; al-Mawwāq (21611/1155–1156) ; ʿUlaysh (21614/762) ; at-Tawḍīḥ (14442/1042)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-24",
    kitab: "haj", bab: "01", fasl: "05", ordre: 24,
    titre: "Ni celui qui arrive avec l'intention de s'installer",
    titre_ar: "أَوْ قَدِمَ بِهَا يَنْوِي الْإِقَامَةَ",
    objectif: "Savoir si l'on est dispensé quand on arrive à La Mecque pour s'y installer.",
    matn: "أَوْ قَدِمَ بِهَا يَنْوِي الْإِقَامَةَ",
    regle_pratique: "Tu arrives à La Mecque par une ʿoumra, dans les mois du pèlerinage, avec l'intention d'y vivre pour toujours ? Pour cette année, tu n'es pas encore de La Mecque. Si tu fais le pèlerinage, tu dois une bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La bête reste due cette année-là. Les années suivantes, tant que l'on habite La Mecque, on n'en doit plus."
    },
    explication: "Tu as tout vendu. Les cartons sont dans la soute, ton cœur est déjà là-bas. Et l'on te dit : « Pas encore. » C'est un peu dur, mais écoute la raison de Mālik, elle est très humaine. Il dit : peut-être qu'il changera d'avis. Vouloir habiter quelque part et y habiter, ce sont deux choses. On regarde donc où tu en étais au moment précis où tu as commencé ta ʿoumra : tu n'habitais pas encore La Mecque, tu y arrivais. L'an prochain, si tu es toujours là, personne ne te demandera rien. Les murs auront appris ton nom.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "Il doit une bête, il n'est pas comme les gens de La Mecque : il veut seulement y habiter, et il peut changer d'avis.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par at-Tawḍīḥ)", avis: "Le plus juste est qu'il ne doit rien : on tient compte de son intention.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd al-Barr (par al-Mawwāq)", avis: "Il doit une bête cette année-là, puis plus rien tant qu'il habite La Mecque.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il arrive par une ʿoumra « يَنْوِي الْإِقَامَةَ », avec l'intention de s'installer ; « فَعَلَيْهِ الدَّمُ إنْ تَمَتَّعَ، أَوْ قَرَنَ », il doit la bête (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui s'est installé à La Mecque avant les mois du pèlerinage, puis fait une ʿoumra dans ces mois et le pèlerinage, ne doit rien : il était déjà chez lui (al-Moudawwana, par al-Mawwāq)."
    ],
    divergences: [
      "Al-Ḥaṭṭāb lit ici un cas nouveau : toute personne qui arrive pour s'installer. Al-Dardīr et ʿUlaysh relient cette phrase à la précédente : celui qui avait quitté La Mecque et y revient. La règle est la même dans les deux cas."
    ],
    exemple: "Roger pose sa dernière valise dans l'entrée. L'appartement est vide, il y a encore l'étiquette sur la poignée de la porte. « Voilà, dit-il. On est de La Mecque. » Paulette ouvre une fenêtre. En bas, un enfant crie, quelqu'un klaxonne. « Depuis dix minutes », dit-elle. « Et alors ? On ne repart plus ! » « On verra ça l'année prochaine. » « Pour la bête, on est dispensés, non ? » Paulette cherche l'interrupteur. Elle tâtonne, elle se trompe de mur. « Quand je trouverai la lumière du premier coup, dit-elle, on en reparlera. »",
    erreurs_frequentes: [
      "Croire que l'intention de s'installer suffit pour être compté comme habitant.",
      "Croire que l'on devra une bête chaque année, même une fois installé."
    ],
    termes: [
      { ar: "حَاضِرُو الْمَسْجِدِ الْحَرَامِ", translit: "hâdirou l-masjidi l-harâm", def: "Ceux qui vivent à La Mecque pour de bon, ou tout près : ils ne doivent pas la bête du qirân ni celle du tamattouʿ." },
      { ar: "وَطَن", translit: "watan", def: "Résidence définitive : le lieu qu'on habite avec l'intention de ne pas le quitter." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." }
    ],
    quiz: [
      { q: "Pourquoi Mālik demande-t-il une bête à celui qui arrive pour s'installer ?", choix: ["Parce qu'il peut encore changer d'avis", "Parce qu'il est riche", "Parce qu'il a voyagé longtemps", "Parce que sa ʿoumra est nulle"], bonne: 0, explication: "« لِأَنَّهُ إنَّمَا يُرِيدُ السُّكْنَى، وَقَدْ يَبْدُو لَهُ » (al-Moudawwana, par al-Ḥaṭṭāb)." },
      { q: "Quel moment regarde-t-on, pour savoir si l'on est de La Mecque ?", choix: ["Le jour de la naissance", "Le jour de ʿArafa", "Le moment où l'on commence sa ʿoumra", "La fin du pèlerinage"], bonne: 2, explication: "« لِأَنَّ إقَامَتَهُ بِالْفِعْلِ مَعْدُومَةٌ وَقْتَ الْعُمْرَةِ » (al-Kharashī)." },
      { q: "Mise en situation : trois ans plus tard, Roger et Paulette habitent toujours La Mecque. Ils font une ʿoumra en chawwâl, puis le pèlerinage. Que doivent-ils ?", choix: ["Une bête chacun", "Rien", "Une bête pour deux", "Trois bêtes"], bonne: 1, explication: "« ثُمَّ لَا دَمَ عَلَيْهِ بَعْدَمَا دَامَ سَاكِنًا بِمَكَّةَ » (Ibn ʿAbd al-Barr, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "57" },
    alertes: [
      "Texte d'al-Mawwāq (21611/1155) : « بَعْدَ أَنْ وَطِئَهَا » (« après y avoir posé le pied ») ; lire sans doute « اسْتَوْطَنَهَا », « après s'y être installé », d'après le début de la phrase (n° 2237). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29 (Shamela 21604, page 579) ; témoins : al-Kharashī et al-ʿAdawī (91/665–666) ; al-Mawwāq (21611/1155–1156) ; ʿUlaysh (21614/761–762) ; at-Tawḍīḥ (14442/1041)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-25",
    kitab: "haj", bab: "01", fasl: "05", ordre: 25,
    titre: "Il a une famille à La Mecque et une autre ailleurs : sacrifier est recommandé. Deux lectures",
    titre_ar: "وَنُدِبَ لِذِي أَهْلَيْنِ وَهَلْ إلَّا أَنْ يُقِيمَ بِأَحَدِهِمَا أَكْثَرَ فَيُعْتَبَرُ تَأْوِيلَانِ",
    objectif: "Savoir que faire quand on a deux foyers, dont un à La Mecque.",
    matn: "وَنُدِبَ لِذِي أَهْلَيْنِ وَهَلْ إلَّا أَنْ يُقِيمَ بِأَحَدِهِمَا أَكْثَرَ فَيُعْتَبَرُ تَأْوِيلَانِ",
    regle_pratique: "Tu as une famille à La Mecque et une autre ailleurs, et tu vis tantôt ici, tantôt là ? Si tu réunis la ʿoumra et le pèlerinage, ou fais l'une puis l'autre, il est recommandé que tu offres une bête.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Selon l'avis retenu, celui qui ne l'offre pas ne doit rien. D'autres savants l'obligent s'il vit surtout ailleurs qu'à La Mecque."
    },
    explication: "Voici un homme avec deux trousseaux de clés, deux tables où son assiette l'attend. Est-il de La Mecque ? Oui. Est-il d'ailleurs ? Oui aussi. Mālik a réfléchi, et il a eu cette réponse honnête : « C'est une de ces questions qui prêtent à confusion ; le plus prudent est d'offrir une bête. » Ensuite, ses lecteurs se sont partagés. Certains comptent les nuits : où dort-il le plus ? D'autres répondent que Mālik n'a rien compté du tout. On suit ces derniers. La bête est donc conseillée, simplement, parce que dans le doute on aime mieux avoir donné.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "C'est une question qui prête à confusion ; le plus prudent est qu'il offre une bête.", statut: "non_precise" },
      { auteur: "at-Toūnisī (par al-Dasūqī)", avis: "C'est recommandé dans tous les cas, sans regarder où il vit le plus.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "S'il vit ailleurs et ne fait que passer voir les siens à La Mecque, il doit la bête. Dans le cas contraire, il ne doit rien.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Ashhab a raison ; Mālik parlait seulement de celui qui partage son temps entre les deux.", statut: "non_precise" }
    ],
    muatamad: "Confirmé par al-Dardīr : « الْمُعْتَمَدُ الْأَوَّلُ », on retient la première lecture : c'est recommandé dans tous les cas. Al-Kharashī dit de même. Mais al-Dasūqī rapporte la réserve d'Aboū ʿAlī al-Misnāwī : il n'a vu personne le dire avant.",
    tarjih_hattab: "Al-Ḥaṭṭāb remarque que les mots « le plus prudent est d'offrir une bête » font plutôt penser à une obligation. Une autre version d'al-Moudawwana, « la prudence me plaît davantage », va dans le sens d'une recommandation.",
    tanbihat: [
      "Pour l'autre lecture, celle d'al-Lakhmī : on vit surtout à La Mecque, pas de bête ; on vit surtout ailleurs, la bête est obligatoire (al-Dardīr)."
    ],
    divergences: [],
    exemple: "Gilbert a deux brosses à dents, deux paires de pantoufles, et deux enfants qui l'appellent papa dans deux villes. Six mois ici, six mois là. « Alors, demande le boucher, vous êtes d'ici, ou pas ? » Gilbert ouvre la bouche. Il pense à la cuisine jaune, à La Mecque. Puis au jardin, là-bas. « Les deux », dit-il. Le boucher essuie son couteau. « Pour la bête du pèlerinage, ça fait oui, ou non ? » « Ça fait... mieux vaut oui. » « Ah, dit le boucher. Voilà une réponse que j'aime bien. »",
    erreurs_frequentes: [
      "Croire que cette bête est obligatoire comme pour les autres.",
      "Se croire tout à fait dispensé parce que l'on a une maison à La Mecque."
    ],
    termes: [
      { ar: "حَاضِرُو الْمَسْجِدِ الْحَرَامِ", translit: "hâdirou l-masjidi l-harâm", def: "Ceux qui vivent à La Mecque pour de bon, ou tout près : ils ne doivent pas la bête du qirân ni celle du tamattouʿ." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "تَأْوِيلَانِ", translit: "ta'wîlâni", def: "« Deux interprétations » : deux façons dont les commentateurs ont compris un passage de la Mudawwana." }
    ],
    quiz: [
      { q: "Que dit l'avis retenu à celui qui a un foyer à La Mecque et un autre ailleurs ?", choix: ["La bête est interdite", "La bête est obligatoire", "Il doit deux bêtes", "La bête est recommandée"], bonne: 3, explication: "« وَنُدِبَ لِذِي أَهْلِينَ أَيْ مُطْلَقًا » (al-Kharashī)." },
      { q: "Que regardent ceux qui suivent al-Lakhmī ?", choix: ["Où il vit le plus", "Où il est né", "Où il travaille", "Quelle famille est la plus grande"], bonne: 0, explication: "« إلَّا أَنْ يُقِيمَ بِأَحَدِهِمَا أَكْثَرَ » (Khalīl)." },
      { q: "Mise en situation : Gilbert partage son année en deux moitiés égales. Il fait la ʿoumra, puis le pèlerinage. Que lui conseille-t-on ?", choix: ["De déménager", "De ne rien offrir", "D'offrir une bête", "De refaire son pèlerinage"], bonne: 2, explication: "« وَالْأَحْوَطُ أَنْ يُهْدِيَ » (Mālik, al-Moudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "57–58" },
    alertes: [
      "Texte de Mawāhib (569/1166) : « وَإِنْ أَقَامَ فَهُوَ غَيْرُ مَكِّيٍّ، وَلَا دَمَ عَلَيْهِ » (« il n'est pas de La Mecque, et ne doit pas de bête ») ; lire « وَإِنْ أَقَامَ بِغَيْرِهَا أَكْثَرَ فَهُوَ غَيْرُ مَكِّيٍّ، وَعَلَيْهِ الدَّمُ », « s'il vit surtout ailleurs, il n'est pas de La Mecque, et doit la bête » (al-Dardīr ; al-Kharashī) (n° 2238). Le sens s'inverse.",
      "Texte d'al-Mawwāq (21611/1156) : « أَنْ يَأْتِيَ يَوْمَ الْمُتْعَةِ » (« de venir le jour… ») ; lire « بِدَمِ الْمُتْعَةِ », « d'apporter la bête » (569/1167) (n° 2239). Le sens change.",
      "Texte d'al-Mawwāq (21611/1156) : « وَقَالَ أَشْهَبُ: إنَّمَا يَأْتِي » ; il manque « إنْ كَانَ », « s'il ne fait que passer » (569/1167) (n° 2240). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29 (Shamela 21604, page 579) ; témoins : al-Kharashī et al-ʿAdawī (91/666) ; al-Mawwāq (21611/1156–1157) ; ʿUlaysh (21614/762) ; at-Tawḍīḥ (14442/1042–1043)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-26",
    kitab: "haj", bab: "01", fasl: "05", ordre: 26,
    titre: "Autre condition : faire le pèlerinage la même année",
    titre_ar: "وَحَجَّ مِنْ عَامِهِ",
    objectif: "Savoir si la bête est due quand le pèlerinage n'a pas lieu la même année.",
    matn: "وَحَجَّ مِنْ عَامِهِ",
    regle_pratique: "La bête n'est due que si tu fais le pèlerinage l'année même de ta ʿoumra. Tu as fait ta ʿoumra en chawwâl, puis tu es rentré sans faire le pèlerinage ? Tu ne dois rien, même si tu le fais l'année suivante.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Pas de pèlerinage cette année-là : pas de bête. Une exception : celui qui avait réuni les deux et reste en état de pèlerinage jusqu'à l'année suivante la doit toujours."
    },
    explication: "Souviens-toi de ce que cette bête raconte : tu as fait en un voyage ce qui en demande deux. Si le pèlerinage attend l'année suivante, tu feras bien deux voyages, comme tout le monde. Il n'y a donc rien à compenser. La même chose vaut pour celui qui a manqué ʿArafa et qui sort de son état par une ʿoumra : il n'a pas eu son pèlerinage cette année. Un seul reste concerné : celui qui avait réuni les deux et qui s'accroche. Il refuse de sortir, il attend un an entier. Lui n'a pas fait deux voyages : il est toujours dans le premier.",
    aqwal: [
      { auteur: "al-Ḥaṭṭāb", avis: "La bête des deux façons n'est due que si l'on fait le pèlerinage cette année-là.", statut: "non_precise" },
      { auteur: "Khalīl (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "Celui qui a réuni les deux, manque le pèlerinage et reste en état de pèlerinage jusqu'à l'année suivante doit toujours la bête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : la condition vaut pour les deux façons (al-Dardīr) ; celui qui ne fait le pèlerinage que l'année suivante ne doit rien, « فَلَا دَمَ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Quand on a manqué ʿArafa, le mieux est de sortir par une ʿoumra plutôt que d'attendre un an (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "ʿUlaysh réserve cette condition à la troisième façon. Pour celui qui a réuni les deux, il dit autrement la même chose : la bête est due dès qu'il termine ce pèlerinage-là, même l'année d'après."
    ],
    exemple: "En chawwâl, Simone a fait sa ʿoumra. Elle devait rester. Puis le téléphone a sonné : son frère, l'hôpital, viens vite. Elle est rentrée. Un an après, la voilà de nouveau devant la mosquée, et son frère est avec elle, un peu maigre, bien vivant. « Il faut que je paie la bête de l'an dernier », dit-elle. Il secoue la tête. « Tu n'as pas fait le pèlerinage, l'an dernier. » « À cause de toi. » « À cause de moi, dit-il. Donc tu ne dois rien. » Il a l'air assez fier de lui.",
    erreurs_frequentes: [
      "Offrir une bête pour une ʿoumra que l'on a faite sans pèlerinage la même année, en croyant que c'est dû.",
      "Croire que toute ʿoumra faite en chawwâl oblige à quelque chose."
    ],
    termes: [
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "قِرَان", translit: "qirân", def: "Réunir la ʿoumra et le pèlerinage en une seule fois, par l'intention." },
      { ar: "فَوَاتُ الْحَجِّ", translit: "fawâtou l-hajj", def: "Pèlerinage manqué : on n'était pas à ʿArafa au moment fixé." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Une ʿoumra en chawwâl cette année, un pèlerinage l'année suivante. Que doit-on ?", choix: ["Une bête", "Rien", "Deux bêtes", "Une ʿoumra de plus"], bonne: 1, explication: "« ثُمَّ لَمْ يَحُجَّ إلَّا مِنْ قَابِلٍ » … « فَلَا دَمَ » (al-Kharashī)." },
      { q: "Quelqu'un a réuni les deux, a manqué ʿArafa, et reste en état de pèlerinage jusqu'à l'année suivante. La bête est-elle due ?", choix: ["Non", "Non, s'il est malade", "Seulement la moitié", "Oui, toujours"], bonne: 3, explication: "« لَمْ يَسْقُطْ عَنْهُ هَدْيُ الْقِرَانِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : cette année, Simone refait une ʿoumra en chawwâl et, cette fois, reste pour le pèlerinage. Que doit-elle ?", choix: ["Une bête, pour cette année", "Une bête pour l'an dernier", "Deux bêtes", "Rien"], bonne: 0, explication: "« أَنَّ شَرْطَ وُجُوبِ دَمِ الْقِرَانِ وَالتَّمَتُّعِ أَنْ يَحُجَّ مِنْ عَامِهِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "58" },
    alertes: [
      "Texte d'al-ʿAdawī (91/666) : « بِأَنْ يَفُوتَهُ بِحَضَرٍ أَوْ مَرَضٍ » (« parce qu'il est resté chez lui ») ; lire « بِحَصْرٍ », « parce qu'on l'en a empêché », ou par maladie (n° 2241). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29 (Shamela 21604, page 579) ; témoins : al-Kharashī et al-ʿAdawī (91/666) ; al-Mawwāq (21611/1157) ; ʿUlaysh (21614/762) ; at-Tawḍīḥ (14442/1038)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-27",
    kitab: "haj", bab: "01", fasl: "05", ordre: 27,
    titre: "Pour la troisième façon : ne pas être rentré chez soi entre les deux",
    titre_ar: "وَلِلتَّمَتُّعِ عَدَمُ عَوْدِهِ لِبَلَدِهِ",
    objectif: "Savoir ce qui se passe quand on rentre chez soi entre la ʿoumra et le pèlerinage.",
    matn: "وَلِلتَّمَتُّعِ عَدَمُ عَوْدِهِ لِبَلَدِهِ",
    regle_pratique: "Tu as fait ta ʿoumra en chawwâl, tu es rentré chez toi, puis tu es revenu faire le pèlerinage la même année ? Tu ne dois pas de bête. À une condition : n'avoir commencé ton pèlerinage qu'après être rentré.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Rentré chez soi entre les deux : pas de bête. Pas rentré, ou rentré alors que l'on avait déjà commencé le pèlerinage : la bête est due."
    },
    explication: "Toujours la même idée, et elle marche à merveille. Pourquoi cette bête ? Parce que tu as économisé un voyage. Tu es rentré dormir dans ton lit, puis tu as repris la route ? Tu n'as rien économisé du tout : un voyage pour la ʿoumra, un voyage pour le pèlerinage. Le compte est bon. Mais les savants ferment une petite porte de derrière. Si tu commences ton pèlerinage à La Mecque, puis fais un saut chez toi en état de pèlerinage, ce retour-là ne compte pas : ton deuxième voyage n'était pas pour le pèlerinage, il avait déjà commencé.",
    aqwal: [
      { auteur: "al-Bājī (par al-Ḥaṭṭāb)", avis: "Tous sont d'accord : celui qui est rentré chez lui, ou près de chez lui, ne doit pas de bête.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd al-Barr (par al-Mawwāq)", avis: "Il a fait la ʿoumra dans un voyage, et le pèlerinage dans un autre.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : pas de bête, « لِأَنَّهُ لَمْ يَتَمَتَّعْ بِإِسْقَاطِ أَحَدِ السَّفَرَيْنِ », car il n'a pas profité d'un voyage de moins (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb corrige Ibn ʿAbd as-Salām et un autre commentateur : ils pensaient que l'on discutait même du retour chez soi. Là-dessus, personne ne discute ; le désaccord porte sur la fiche 28.",
    tanbihat: [
      "Cette condition ne concerne que la troisième façon. Celui qui a réuni les deux n'est pas concerné (al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Denise a défait sa valise le 3 dhou l-qaʿda. Le 20, elle la refait. « Encore ? » dit sa fille. « La dernière fois, c'était la ʿoumra. Maintenant, c'est le pèlerinage. » « Tu aurais pu rester là-bas ! » « Et ton anniversaire ? » La petite réfléchit. C'est vrai qu'il y avait eu le gâteau, celui au citron. « Et la bête ? demande le grand frère, qui a tout lu. Tu en offres une ? » « Non. J'ai fait deux voyages, j'ai payé deux fois mes jambes. » Denise s'assoit sur la valise pour la fermer. « Deux fois », répète-t-elle.",
    erreurs_frequentes: [
      "Offrir une bête en croyant que toute ʿoumra en chawwâl suivie du pèlerinage y oblige.",
      "Rentrer chez soi après avoir déjà commencé son pèlerinage, et se croire dispensé."
    ],
    termes: [
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "آفَاقِيّ", translit: "âfâqiyy", def: "Celui qui ne réside pas à La Mecque, venu d'ailleurs (al-Dardīr ; al-Dasūqī)." }
    ],
    quiz: [
      { q: "Pourquoi celui qui est rentré chez lui ne doit-il pas de bête ?", choix: ["Parce qu'il est fatigué", "Parce que sa ʿoumra est annulée", "Parce qu'il a fait deux voyages, sans en économiser un", "Parce qu'il n'a pas fait de pèlerinage"], bonne: 2, explication: "« لِأَنَّهُ جَاءَ بِالْعُمْرَةِ فِي سَفَرٍ وَبِالْحَجِّ فِي سَفَرٍ ثَانٍ » (Ibn ʿAbd al-Barr, par al-Mawwāq)." },
      { q: "Quelqu'un commence son pèlerinage à La Mecque, rentre chez lui, puis revient. La bête est-elle due ?", choix: ["Non", "Oui", "Non, s'il est resté une semaine", "Oui, mais deux"], bonne: 1, explication: "« لِأَنَّ سَفَرَهُ لَمْ يَكُنْ لِابْتِدَاءِ حَجٍّ » (al-Dasūqī)." },
      { q: "Mise en situation : le mari de Denise a fait la ʿoumra avec elle, mais il est resté sur place jusqu'au pèlerinage. Que doit-il ?", choix: ["Rien, comme elle", "Une aumône", "Refaire sa ʿoumra", "Une bête"], bonne: 3, explication: "« إذَا اعْتَمَرَ وَحَجَّ مِنْ عَامِهِ وَلَمْ يَنْصَرِفْ إلَى بَلَدِهِ » (Ibn ʿAbd al-Barr, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "58" },
    alertes: [
      "Texte de Mawāhib (569/1167) : « وَلِلْمُتَمَتِّعِ دَمُ عَوْدِهِ لِبَلَدِهِ » (« la bête de son retour chez lui ») ; lire « وَلِلتَّمَتُّعِ عَدَمُ عَوْدِهِ لِبَلَدِهِ », « ne pas être rentré chez lui », comme al-Dardīr (n° 2136). Le sens s'inverse.",
      "Texte de ʿUlaysh (21614/763) : « وَقَبْلَ إحْرَامِهِ بِالْحَجِّ، فَإِنْ عَادَ لَهُ بَعْدَهُ فَلَا دَمَ عَلَيْهِ » (« s'il rentre après l'avoir commencé, il ne doit rien ») ; il contredit la suite de la page et al-Dasūqī : dans ce cas, la bête est due. Lire sans doute « فَإِنْ عَادَ لَهُ فَلَا دَمَ », sans « بَعْدَهُ » (n° 2242). Le sens s'inverse.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29–30 (Shamela 21604, pages 579–580) ; témoins : al-Kharashī et al-ʿAdawī (91/666) ; al-Mawwāq (21611/1154, 1157) ; ʿUlaysh (21614/762–763) ; at-Tawḍīḥ (14442/1044)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-28",
    kitab: "haj", bab: "01", fasl: "05", ordre: 28,
    titre: "Ni être allé aussi loin que chez soi",
    titre_ar: "أَوْ مِثْلِهِ وَلَوْ بِالْحِجَازِ",
    objectif: "Savoir si un voyage ailleurs que chez soi peut compter comme un retour.",
    matn: "أَوْ مِثْلِهِ وَلَوْ بِالْحِجَازِ",
    regle_pratique: "Entre ta ʿoumra et ton pèlerinage, tu es allé ailleurs que chez toi, mais aussi loin de La Mecque que ta propre ville ? C'est comme si tu étais rentré : tu ne dois pas de bête.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Un voyage aussi long que le retour chez soi : pas de bête. Un voyage plus court : la bête est due, voir la fiche 29."
    },
    explication: "On ne te demande pas d'avoir embrassé ta mère ni arrosé tes plantes. Ce qui compte, c'est la route. As-tu refait un vrai voyage, de la même longueur que le tien ? Alors tu n'as rien économisé, où que tu sois allé. Un seul savant a voulu être plus strict : Ibn al-Mawwāz, pour celui qui habite le Ḥijāz, cette région tout autour de La Mecque et de Médine. À celui-là, il demandait de rentrer vraiment chez lui, ou de quitter la région. L'avis le plus répandu ne fait pas de différence. Une route est une route.",
    aqwal: [
      { auteur: "L'école (par al-Ḥaṭṭāb)", avis: "Celui qui va aussi loin que chez lui ne doit pas de bête, même s'il habite le Ḥijāz.", statut: "mashhur" },
      { auteur: "Ibn al-Mawwāz (al-Mawwāziyya, par al-Ḥaṭṭāb)", avis: "Celui qui habite le Ḥijāz doit rentrer dans sa ville même, ou sortir tout à fait du Ḥijāz.", statut: "non_precise" },
      { auteur: "Ibn Yoūnous et al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Cet avis est faible ; il n'y a pas de différence entre le Ḥijāz et le reste.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنْ عَادَ إلَى مِثْلِهِ بَعْدَ أَنْ حَلَّ مِنْ عُمْرَتِهِ بِمَكَّةَ … فَلَا دَمَ عَلَيْهِ », s'il va aussi loin que chez lui après sa ʿoumra, puis revient pour le pèlerinage, pas de bête (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb précise où se trouve le désaccord : seulement sur le voyage vers un lieu aussi éloigné, pas sur le retour chez soi.",
    tanbihat: [
      "Les habitants des villages entre La Mecque et les lieux d'entrée, comme ʿOusfān ou Marr aẓ-Ẓahrān, ne sont pas comptés comme gens de La Mecque : ils doivent la bête (al-Moudawwana, par al-Mawwāq)."
    ],
    divergences: [],
    exemple: "Le comptable de la famille, c'est Huguette. Elle a déplié une carte sur le lit de l'hôtel, avec une ficelle. Un bout sur La Mecque, l'autre sur chez eux. Elle pince la ficelle, la fait tourner comme une aiguille de montre, et la pose sur la ville où son mari est allé voir ses cousins. Le nœud tombe un peu après. « Plus loin que la maison », dit-elle. « Ça veut dire quoi ? » « Que tu as assez marché. Pas de bête. » Il se laisse tomber sur le lit, sur la carte. « Je le savais, dit-il. Mes pieds me l'avaient dit. »",
    erreurs_frequentes: [
      "Croire qu'il faut absolument être rentré dans sa propre maison.",
      "Croire que n'importe quelle excursion compte comme un retour."
    ],
    termes: [
      { ar: "آفَاقِيّ", translit: "âfâqiyy", def: "Celui qui ne réside pas à La Mecque, venu d'ailleurs (al-Dardīr ; al-Dasūqī)." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Entre la ʿoumra et le pèlerinage, quelqu'un est allé aussi loin que chez lui, dans un autre pays. Que doit-il ?", choix: ["Rien", "Une bête", "Deux bêtes", "Une compensation"], bonne: 0, explication: "« إذَا عَادَ إلَى مِثْلِ بَلَدِهِ فِي الْبُعْدِ عَنْ مَكَّةَ سَقَطَ عَنْهُ الدَّمُ » (al-Ḥaṭṭāb)." },
      { q: "Qui faisait une exception pour les habitants du Ḥijāz ?", choix: ["al-Dardīr", "al-Lakhmī", "Ibn al-Mawwāz", "Ibn Yoūnous"], bonne: 2, explication: "« رَدَّ بِلَوْ عَلَى ابْنِ الْمَوَّازِ » (al-Dasūqī)." },
      { q: "Mise en situation : le mari d'Huguette est allé aussi loin que chez lui, mais il avait déjà commencé son pèlerinage avant de partir. Que doit-il ?", choix: ["Rien, il a voyagé", "Une bête", "Un nouveau pèlerinage", "Une aumône"], bonne: 1, explication: "« لَوْ أَحْرَمَ بِالْحَجِّ قَبْلَ عَوْدِهِ لِبَلَدِهِ، أَوْ مِثْلِهِ، ثُمَّ عَادَ فَعَلَيْهِ الدَّمُ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "58" },
    alertes: [
      "ʿUlaysh (21614/762) écrit « أَوْ مِثْلِهَا » dans le texte de Khalīl, et Mawāhib « أَوْ مِثْلُهُ » ; nous gardons « أَوْ مِثْلِهِ », comme al-Dardīr. Même sens (n° 2137).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29–30 (Shamela 21604, pages 579–580) ; témoins : al-Kharashī et al-ʿAdawī (91/666) ; al-Mawwāq (21611/1154, 1157) ; ʿUlaysh (21614/763) ; at-Tawḍīḥ (14442/1044)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-29",
    kitab: "haj", bab: "01", fasl: "05", ordre: 29,
    titre: "Un déplacement plus court ne change rien",
    titre_ar: "لَا أَقَلَّ",
    objectif: "Savoir si une petite excursion entre la ʿoumra et le pèlerinage change quelque chose.",
    matn: "لَا أَقَلَّ",
    regle_pratique: "Entre ta ʿoumra et ton pèlerinage, tu as fait un déplacement plus court que le retour chez toi ? Cela ne change rien : tu dois toujours la bête. Une visite à Médine, par exemple, ne t'en dispense pas si tu viens de bien plus loin.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La bête reste due : ce déplacement compte comme si l'on n'avait pas bougé."
    },
    explication: "Une excursion n'est pas un voyage. Tu as pris un car, dormi deux nuits ailleurs, rapporté des dattes : très bien. Mais tu n'as pas refait ta route. L'économie est toujours là, et la bête aussi. Il existe pourtant un cas plus délicat, et un savant l'a vu : Aboū Mouḥammad. Imagine quelqu'un venu de si loin qu'il n'aurait jamais le temps de rentrer et de revenir avant le pèlerinage. Lui demander de refaire toute sa route n'aurait pas de sens. Pour lui, dit-il, un long trajet vers un pays à mi-chemin suffit. Celui d'Afrique du Nord, par exemple, va jusqu'en Égypte.",
    aqwal: [
      { auteur: "L'école (par al-Ḥaṭṭāb et at-Tawḍīḥ)", avis: "Aller moins loin que chez soi ne dispense pas de la bête.", statut: "mashhur" },
      { auteur: "Aboū Mouḥammad (par at-Tawḍīḥ)", avis: "Celui dont le pays est trop loin pour faire l'aller-retour à temps est dispensé s'il va, par exemple, d'Ifrīqiya jusqu'en Égypte.", statut: "non_precise" },
      { auteur: "Ibn Kināna (par at-Tawḍīḥ)", avis: "Pour ceux de Syrie, d'Égypte ou d'Irak, aller jusqu'à Médine suffit.", statut: "non_precise" },
      { auteur: "al-Moughīra (par at-Tawḍīḥ)", avis: "Il suffit d'une distance où l'on raccourcit la prière.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : s'il va moins loin, « فَلَا يَسْقُطُ عَنْهُ الدَّمُ », il doit toujours la bête (al-Dardīr) ; ce déplacement est « كَالْعَدَمِ », comme rien (al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb trouve claire la précision d'Aboū Mouḥammad, et note qu'Ibn ʿArafa et d'autres l'ont acceptée.",
    tanbihat: [
      "Al-Kharashī remarque que Khalīl n'a pas retenu la précision d'Aboū Mouḥammad dans son livre. Al-ʿAdawī répond qu'il en tient peut-être compte, quand il demande de faire le pèlerinage la même année."
    ],
    divergences: [],
    exemple: "« Trois jours à Médine ! » Émile est rentré bronzé, avec un sac de dattes et une théorie. « J'ai voyagé. Donc plus de bête. » Ginette goûte une datte. « Tu viens de Médine, toi ? » « Non, de Limoges. » « Et tu es rentré à Limoges ? » « ... Non. » « Alors tu as fait une promenade. » Émile s'assoit, un peu vexé. « Une belle promenade », dit-il. « Très belle, dit Ginette. Les dattes sont excellentes. Et on offrira une bête. » Elle en reprend une, et lui tend le sac.",
    erreurs_frequentes: [
      "Croire qu'une visite à Médine efface la bête pour celui qui vient de très loin.",
      "Compter les nuits passées ailleurs, au lieu de la distance."
    ],
    termes: [
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "آفَاقِيّ", translit: "âfâqiyy", def: "Celui qui ne réside pas à La Mecque, venu d'ailleurs (al-Dardīr ; al-Dasūqī)." }
    ],
    quiz: [
      { q: "Quelqu'un vient de très loin. Entre sa ʿoumra et son pèlerinage, il passe trois jours à Médine. La bête est-elle due ?", choix: ["Non, il a voyagé", "Non, à partir de trois nuits", "On ne sait pas", "Oui"], bonne: 3, explication: "« لِأَنَّ رُجُوعَهُ لِمَا ذُكِرَ كَالْعَدَمِ » (al-Kharashī)." },
      { q: "À qui Aboū Mouḥammad demande-t-il moins ?", choix: ["À celui qui n'aurait pas le temps de rentrer et de revenir", "À celui qui est pauvre", "À celui qui voyage en groupe", "À celui qui a déjà fait le pèlerinage"], bonne: 0, explication: "« لِأَنَّ مَوْضِعَهُ لَا يُدْرِكَ أَنْ يَذْهَبَ إلَيْهِ ثُمَّ يَعُودَ مِنْ عَامِهِ » (par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : une amie de Ginette habite Médine. Après sa ʿoumra en chawwâl, elle rentre chez elle, puis revient pour le pèlerinage. Que doit-elle ?", choix: ["Une bête, comme Émile", "Deux bêtes", "Rien : elle est rentrée chez elle", "Une aumône"], bonne: 2, explication: "« وَأَمَّا إذَا رَجَعَ لِبَلَدِهِ فَلَا دَمَ اتِّفَاقًا » (al-Dasūqī). Voir la fiche 27." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "58–59" },
    alertes: [
      "Mawāhib, al-Mawwāq et al-Kharashī écrivent « لَا بِأَقَلَّ » ; nous gardons « لَا أَقَلَّ », comme al-Dardīr. Même sens (n° 2138).",
      "Texte de ʿUlaysh (21614/763) : « بِمَنْ كَانَ أَفْقَهَ إذَا ذَهَبَ إلَيْهِ » (« celui qui est plus savant ») ; lire « أُفُقُهُ », « celui dont le pays… » (al-Kharashī, 91/666) (n° 2243). Le sens change.",
      "Texte d'al-Mawwāq (21611/1158) : « فَعَلَيْهِ دَمٌ لَا أَنْ يَكُونَ مِثْلَ أُفُقِهِ » (« et non pas… ») ; lire « إلَّا أَنْ يَكُونَ », « sauf si c'est aussi loin que son pays » (al-Kāfī, 21611/1154) (n° 2244). Le sens s'inverse.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 30 (Shamela 21604, page 580) ; témoins : al-Kharashī et al-ʿAdawī (91/666) ; al-Mawwāq (21611/1154, 1157–1158) ; ʿUlaysh (21614/763) ; at-Tawḍīḥ (14442/1044)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-372 */
]);
