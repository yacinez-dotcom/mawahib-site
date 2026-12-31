/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 5 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p4.js — haj-01-04 (entrer en état de pèlerinage : quand, et où), à partir de la fiche 26.
   v1.0 : unité 368 — haj-01-04-26 à -30, et la synthèse haj-01-04-syn (Mawāhib, t. 3, p. 42–44 ; al-Dardīr / al-Dasūqī,
          t. 2, p. 25–26) (2026-12-31) ; n° 2195 à 2201 ; témoins : al-Kharashī et al-ʿAdawī (91/659–660), al-Mawwāq
          (21611/1139–1142), ʿUlaysh (21614/755), at-Tawḍīḥ (14442/1027–1029). Fin de la partie haj-01-04. */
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
  }
  /* FIN-UNITE-368 */
]);
