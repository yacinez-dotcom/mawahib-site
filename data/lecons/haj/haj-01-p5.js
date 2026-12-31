/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 5 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p4.js — haj-01-04 (entrer en état de pèlerinage : quand, et où), à partir de la fiche 26.
   v1.0 : unité 368 — haj-01-04-26 à -30, et la synthèse haj-01-04-syn (Mawāhib, t. 3, p. 42–44 ; al-Dardīr / al-Dasūqī,
          t. 2, p. 25–26) (2026-12-31) ; n° 2195 à 2201 ; témoins : al-Kharashī et al-ʿAdawī (91/659–660), al-Mawwāq
          (21611/1139–1142), ʿUlaysh (21614/755), at-Tawḍīḥ (14442/1027–1029). Fin de la partie haj-01-04.
   v1.1 : unité 369 — haj-01-05-01 à -08 (Mawāhib, t. 3, p. 44–48 ; al-Dardīr / al-Dasūqī, t. 2, p. 26–27)
          (2026-12-31) ; n° 2202 à 2215 ; témoins : al-Kharashī et al-ʿAdawī (91/660–662), al-Mawwāq (21611/1142–1145),
          ʿUlaysh (21614/755–758), at-Tawḍīḥ (14442/1013, 1047–1049). */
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
  }
  /* FIN-UNITE-369 */
]);
