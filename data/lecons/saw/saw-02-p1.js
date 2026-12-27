/* Données — Kitāb al-Ṣiyām, bāb 02 (saw-02) : « بَابٌ الِاعْتِكَافُ نَافِلَةٌ » (la retraite à la mosquée) — partie 1 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : saw-02-01 (ce qu'est la retraite, et ce qui la rend valable).
   v1.0 : unité 341 — saw-02-01-01 à -07 (Mawāhib, t. 2, p. 454–456 ; al-Dardīr / al-Dasūqī, t. 1, p. 541–543)
          (2026-12-27) ; n° 1929 à 1933 ; témoins : al-Kharashī et al-ʿAdawī (91/620–622), al-Mawwāq (21611/1051–1054),
          ʿUlaysh (21614/685–687). */
App.data.ajouterFiches([
  /* Unité 341 — saw-02-01-01 à -07 : la retraite à la mosquée */
  {
    id: "saw-02-01-01",
    kitab: "saw", bab: "02", fasl: "01", ordre: 1,
    titre: "Se retirer à la mosquée pour adorer Dieu est recommandé",
    titre_ar: "الِاعْتِكَافُ نَافِلَةٌ",
    objectif: "Savoir ce qu'est la retraite à la mosquée, et ce qu'elle vaut.",
    matn: "الِاعْتِكَافُ نَافِلَةٌ",
    regle_pratique: "Se retirer à la mosquée au moins un jour et une nuit, en jeûnant, pour se consacrer à Dieu : c'est recommandé, surtout à la fin du ramadan. Ce n'est jamais obligatoire, sauf si tu l'as promis.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Rien : on ne commet pas de faute en ne le faisant pas."
    },
    explication: "Ferme les yeux un instant. Plus de courses, plus de messages, plus de vaisselle. Une journée et une nuit au moins, dans une mosquée, à prier, à lire le Coran et à parler à Dieu. Voilà l'اِعْتِكَاف (iʿtikâf). Le but ? Ressembler un peu aux anges, dit Khalīl dans un autre livre : eux adorent Dieu sans se laisser distraire. ʿĀ'icha raconte que le Prophète le faisait les dix derniers jours du ramadan, jusqu'à la fin de sa vie, et que ses épouses ont continué après lui. Alors pourquoi seulement « recommandé » ? Parce que beaucoup des premiers musulmans ne le faisaient pas. Mālik s'en étonnait. Il a fini par penser que c'était à cause de sa difficulté.",
    aqwal: [
      { auteur: "Avis répandu (par al-Kharashī)", avis: "C'est recommandé, et non une sunna.", statut: "mashhur" },
      { auteur: "Ibn al-ʿArabī (par al-Dasūqī)", avis: "C'est une sunna.", statut: "qawl" },
      { auteur: "Ibn ʿAbd al-Barr (par al-Ḥaṭṭāb)", avis: "C'est une sunna en ramadan, et c'est permis le reste de l'année.", statut: "qawl" },
      { auteur: "Mālik, transmis par Ibn Nāfiʿ (par al-Ḥaṭṭāb)", avis: "« Je n'ai vu aucun compagnon le faire », sans doute parce que c'est difficile, le jour comme la nuit. Ibn Rushd en a déduit que Mālik le déconseillait.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَهُوَ مَنْدُوبٌ مُؤَكَّدٌ », c'est vivement recommandé (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Khalīl, dans at-Tawḍīḥ, raisonne ainsi : si c'était une sunna, les anciens ne l'auraient pas laissé de côté si souvent."
    ],
    divergences: [
      "Al-Kharashī dit que cet avis est le plus répandu. Al-Dasūqī rapporte la réserve d'al-Misnāwī, qui a cherché et n'a trouvé aucun ancien pour l'écrire noir sur blanc.",
      "Hors du ramadan, Ibn ʿAbd al-Barr aurait dit « permis » (al-Ḥaṭṭāb) ou « recommandé » (al-Dasūqī)."
    ],
    exemple: "Cette année, Théodora a posé deux jours de congé à la fin du ramadan. Elle prépare un petit sac : un vêtement de rechange, un Coran, une gourde pour la nuit. « Tu pars où ? » demande sa collègue. « À deux rues d'ici. Mais j'ai l'impression de partir très loin. »",
    erreurs_frequentes: [
      "Croire que la retraite est obligatoire en ramadan.",
      "Venir à la mosquée pour y passer du temps avec ses amis, et appeler cela une retraite.",
      "Croire qu'une heure passée à la mosquée suffit pour parler de retraite."
    ],
    termes: [
      { ar: "اِعْتِكَاف", translit: "iʿtikâf", def: "Retraite à la mosquée : y rester au moins un jour et une nuit, en jeûnant, pour adorer Dieu." },
      { ar: "مُعْتَكِف", translit: "mouʿtakif", def: "Celui qui fait la retraite pieuse (iʿtikâf) à la mosquée." }
    ],
    quiz: [
      { q: "Que vaut la retraite à la mosquée ?", choix: ["Elle est déconseillée", "Elle est réservée aux savants", "Elle est recommandée", "Elle est obligatoire en ramadan"], bonne: 2, explication: "« الِاعْتِكَافُ نَافِلَةٌ » (Khalīl)." },
      { q: "Combien de temps dure-t-elle au moins ?", choix: ["Un jour et une nuit", "Trois jours", "Dix jours", "Une heure"], bonne: 0, explication: "« يَوْمًا وَلَيْلَةً » (Ibn ʿArafa, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Arsène n'a jamais fait de retraite. Il craint d'avoir commis une faute. Que lui dis-tu ?", choix: ["Il doit rattraper dix jours", "Il doit expier", "Il doit nourrir un pauvre", "Il n'a rien fait de mal"], bonne: 3, explication: "« أَيْ مُسْتَحَبَّةٌ » (al-Ḥaṭṭāb) : c'est recommandé, sans plus." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "454" },
    alertes: [
      "Dans la définition d'Ibn ʿArafa, Mawāhib écrit « لِقُرْبَةٍ نَاجِزَةٍ », « pour une adoration immédiate » ; al-Kharashī : « قَاصِرَةٍ », « qui ne profite qu'à soi », comme la prière. Al-ʿAdawī et ʿUlaysh suivent ce second texte (n° 1929).",
      "Texte de ʿUlaysh (21614/685) : « لِعَارِضَةِ سُنَّةٍ » ; il s'agit d'un titre de livre : lire « الْعَارِضَةِ سُنَّةٌ », « [dans] al-ʿĀriḍa : c'est une sunna », comme dans Mawāhib (n° 1930).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 541 (Shamela 21604, page 540) ; témoins : al-Kharashī et al-ʿAdawī (91/620–621) ; al-Mawwāq (21611/1051) ; ʿUlaysh (21614/685)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-01-01b",
    kitab: "saw", bab: "02", fasl: "01", ordre: 1,
    titre: "Il faut être musulman, et assez grand pour comprendre",
    titre_ar: "وَصِحَّتُهُ لِمُسْلِمٍ مُمَيِّزٍ",
    objectif: "Savoir qui peut faire une retraite.",
    matn: "وَصِحَّتُهُ لِمُسْلِمٍ مُمَيِّزٍ",
    regle_pratique: "Pour que la retraite soit valable, il faut être musulman, et comprendre ce que l'on fait. Un enfant qui comprend ce qu'on lui dit et sait répondre peut donc la faire.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sans cela, la retraite n'est pas valable."
    },
    explication: "Pas d'âge minimum ici, et c'est voulu. Khalīl demande seulement d'être مُمَيِّز (moumayyiz), capable de discernement. Comment le reconnaître ? On parle à l'enfant d'un sujet sérieux : il comprend, et répond comme il faut. Tourner la tête quand on l'appelle ne suffit pas ! Certains y arrivent tôt, d'autres plus tard. La personne qui a perdu la raison, elle, ne peut pas faire de retraite tant qu'elle est dans cet état. Et il faut croire en Dieu et suivre l'islam, car la retraite est une adoration.",
    aqwal: [
      { auteur: "Ibn Shās (par al-Mawwāq)", avis: "Tout musulman qui a sa raison peut la faire, l'enfant compris.", statut: "non_precise" },
      { auteur: "Al-Kharashī", avis: "L'enfant doit comprendre les sujets dont parlent les adultes, et bien répondre. Cela ne dépend pas d'un âge précis.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا يَصِحُّ مِنْ كَافِرٍ وَغَيْرِ مُمَيِّزٍ », elle n'est valable ni pour qui n'est pas musulman, ni pour qui n'a pas de discernement (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Balthazar, onze ans, veut accompagner son père pour une nuit de retraite. « Tu sais ce que c'est ? » « On jeûne, on reste à la mosquée, on prie, et on ne sort pas pour jouer. » Le père sourit : la réponse est bonne. Ils préviennent sa mère, et préparent deux sacs.",
    erreurs_frequentes: [
      "Fixer un âge précis, comme si le texte en donnait un.",
      "Emmener un enfant trop petit, qui s'ennuiera et dérangera les autres."
    ],
    termes: [
      { ar: "مُمَيِّز", translit: "moumayyiz", def: "Enfant doué de discernement, qui comprend ce qu'on lui dit et sait répondre." }
    ],
    quiz: [
      { q: "Quel enfant peut faire une retraite ?", choix: ["Aucun", "Celui qui comprend et sait répondre", "Celui qui sait lire", "Celui qui a quinze ans"], bonne: 1, explication: "« يَفْهَمُ الْخِطَابَ وَيَرُدُّ الْجَوَابَ » (al-Kharashī)." },
      { q: "Le discernement commence-t-il à un âge fixe ?", choix: ["Oui, à sept ans", "Oui, à dix ans", "Oui, à la puberté", "Non, cela dépend de chacun"], bonne: 3, explication: "« وَلَا يَنْضَبِطُ بِسِنٍّ » (al-Kharashī)." },
      { q: "Mise en situation : Noélie, trois ans, répond « oui ! » quand on l'appelle. Peut-elle faire une retraite ?", choix: ["Non, elle ne comprend pas encore", "Oui, elle répond", "Oui, si sa mère est d'accord", "Oui, une demi-journée"], bonne: 0, explication: "« لَا أَنَّهُ إذَا دُعِيَ أَجَابَ » (al-Kharashī) : répondre quand on l'appelle ne suffit pas." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "454" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins.",
      "Les textes ne parlent pas de l'accord des parents, ni de la surveillance d'un enfant qui dort à la mosquée : c'est aux parents d'y veiller.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 541 (Shamela 21604, page 540) ; témoins : al-Kharashī et al-ʿAdawī (91/621) ; al-Mawwāq (21611/1052) ; ʿUlaysh (21614/686)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-01-02",
    kitab: "saw", bab: "02", fasl: "01", ordre: 2,
    titre: "Il faut jeûner, quel que soit le jeûne",
    titre_ar: "بِمُطْلَقِ صَوْمٍ",
    objectif: "Savoir que l'on jeûne pendant sa retraite.",
    matn: "بِمُطْلَقِ صَوْمٍ",
    regle_pratique: "Pas de retraite sans jeûne. N'importe quel jeûne convient : celui du ramadan, un rattrapage, un vœu ou un jeûne volontaire. Celui qui ne peut pas jeûner ne peut pas faire cette retraite, selon l'avis répandu.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sans jeûne, la retraite n'est pas valable."
    },
    explication: "Voilà pourquoi la retraite va si bien avec le ramadan : tu jeûnes déjà, rien à ajouter. Le reste de l'année, choisis un jeûne, celui que tu veux. Khalīl dit « un jeûne quelconque », et chaque mot compte. Tu n'as pas à jeûner exprès pour la retraite. Reste une question douloureuse. Un homme très âgé, une personne malade voudraient se retirer quelques jours. Ils ne peuvent pas jeûner. La réponse de l'école est non : ce ne serait pas une retraite. Al-Lakhmī, lui, aurait voulu leur ouvrir la porte. Rien n'empêche, bien sûr, de venir prier longtemps à la mosquée : la récompense de la prière ne dépend pas de ce nom.",
    aqwal: [
      { auteur: "Avis répandu (par al-Dasūqī)", avis: "Le jeûne est une condition.", statut: "mashhur" },
      { auteur: "Ibn Lubāba (par al-Dasūqī)", avis: "La retraite est valable sans jeûne.", statut: "qawl" },
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Celui qui est en bonne santé mais incapable de jeûner ne devrait pas en être privé.", statut: "qawl" },
      { auteur: "Al-Majmūʿa (citée par al-Lakhmī)", avis: "Rester à la mosquée sans jeûner, à cause d'une faiblesse : « ce n'est pas une retraite ».", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَمَنْ لَا يَسْتَطِيعُ الصَّوْمَ لَا يَصِحُّ اعْتِكَافُهُ », celui qui ne peut pas jeûner ne peut pas faire cette retraite (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Et si l'on tombe malade au milieu de sa retraite ? Les savants se demandent s'il faut rester ou sortir. Khalīl suit ce que dit la Mudawwana ; il en reparle plus loin."
    ],
    divergences: [
      "Al-Ḥaṭṭāb rapporte longuement le raisonnement d'al-Lakhmī, favorable à celui qui ne peut pas jeûner. Al-Dardīr et al-Dasūqī s'en tiennent à la règle."
    ],
    exemple: "Marguerite a quatre-vingt-deux ans, et son médecin lui a interdit de jeûner. Elle rêvait d'une retraite. L'imam lui explique la règle avec douceur, puis ajoute : « Venez quand même. Une heure, un après-midi. Lisez, priez, reposez-vous. Personne ne vous demande un nom pour ça. »",
    erreurs_frequentes: [
      "Faire une retraite en mangeant à midi.",
      "Jeûner contre l'avis de son médecin pour pouvoir faire une retraite.",
      "Croire qu'il faut un jeûne spécial, différent de celui du ramadan."
    ],
    termes: [
      { ar: "اِعْتِكَاف", translit: "iʿtikâf", def: "Retraite à la mosquée : y rester au moins un jour et une nuit, en jeûnant, pour adorer Dieu." }
    ],
    quiz: [
      { q: "Peut-on faire une retraite sans jeûner, selon l'avis répandu ?", choix: ["Oui, hors du ramadan", "Non", "Oui, toujours", "Oui, la nuit seulement"], bonne: 1, explication: "« وَلَا يَصِحُّ الِاعْتِكَافُ دُونَهُ » (Ibn Shās, par al-Mawwāq)." },
      { q: "Quel jeûne convient ?", choix: ["Seulement un jeûne promis", "Seulement un jeûne volontaire", "N'importe lequel", "Seulement le ramadan"], bonne: 2, explication: "« بِمُطْلَقِ صَوْمٍ » (Khalīl)." },
      { q: "Mise en situation : Florian doit rattraper trois jours de ramadan. Peut-il faire une retraite pendant ces trois jours ?", choix: ["Oui, son rattrapage suffit", "Non, il lui faut un autre jeûne", "Non, il doit attendre le ramadan", "Oui, mais le rattrapage ne compte plus"], bonne: 0, explication: "« لِلرَّجُلِ أَنْ يَعْتَكِفَ فِي قَضَاءِ رَمَضَانَ » (ʿAbd al-Malik, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "454-455" },
    alertes: [
      "« ص » de Mawāhib : « وَصِحَّتُهُ بِمُطْلَقِ صَوْمٍ », sans les mots « لِمُسْلِمٍ مُمَيِّزٍ » de la fiche précédente.",
      "Le conseil de venir prier sans faire de retraite est un choix de rédaction : les textes lus ici ne parlent que de la retraite.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 542 (Shamela 21604, page 541) ; témoins : al-Kharashī et al-ʿAdawī (91/621) ; al-Mawwāq (21611/1052) ; ʿUlaysh (21614/686)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-01-03",
    kitab: "saw", bab: "02", fasl: "01", ordre: 3,
    titre: "Même pour une retraite promise par un vœu",
    titre_ar: "وَلَوْ نَذْرًا",
    objectif: "Savoir si une retraite promise peut se faire pendant le ramadan.",
    matn: "وَلَوْ نَذْرًا",
    regle_pratique: "Tu as promis une retraite à Dieu ? Tu peux la faire pendant le ramadan, ou en jeûnant pour une autre raison. Tu n'as pas besoin d'un jeûne réservé à ce vœu.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien : la retraite promise reste due tant qu'on ne l'a pas faite."
    },
    explication: "Le raisonnement se joue sur un détail. Le jeûne est-il un morceau de la retraite, ou une condition pour la faire ? Si c'est un morceau, alors promettre une retraite, c'est aussi promettre un jeûne : celui du ramadan, que tu devais déjà, ne peut pas servir. C'est l'avis de ʿAbd al-Malik et de Saḥnūn. Si c'est une simple condition, il suffit qu'elle soit remplie, peu importe comment. Pense à la prière : il faut être en état d'ablutions, mais ces ablutions n'ont pas à avoir été faites pour elle. C'est ce second avis qui l'a emporté.",
    aqwal: [
      { auteur: "Avis répandu : Mālik et Ibn ʿAbd al-Ḥakam (par al-Dasūqī)", avis: "La retraite promise peut se faire pendant n'importe quel jeûne, y compris le ramadan.", statut: "mashhur" },
      { auteur: "ʿAbd al-Malik et Saḥnūn (par al-Dasūqī)", avis: "Il faut un jeûne propre à ce vœu : ni le ramadan, ni une expiation ne conviennent.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « بَلْ يَجُوزُ فِعْلُهُ فِي رَمَضَانَ وَغَيْرِهِ عَلَى الْمَشْهُورِ », on peut la faire en ramadan ou à un autre moment, selon l'avis répandu (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Un commentateur avait compris : « même si le **jeûne** a été promis ». Al-Ḥaṭṭāb corrige : il s'agit de la **retraite** promise."
    ],
    divergences: [
      "Ibn ʿArafa (par ʿUlaysh) signale qu'un savant, Ibn Zarqūn, n'a pas retrouvé cet avis chez Mālik lui-même."
    ],
    exemple: "« Si mon opération se passe bien, je ferai deux jours de retraite. » C'était en mars. En septembre, Gabin est guéri, et le ramadan approche. Doit-il attendre la fin du mois pour tenir parole ? Non. Il choisit les 23 et 24 du ramadan, et fait d'une pierre deux coups.",
    erreurs_frequentes: [
      "Attendre après le ramadan, en croyant que l'on n'a pas le choix.",
      "Oublier sa promesse, parce qu'aucune date n'était fixée."
    ],
    termes: [
      { ar: "نَذْر", translit: "nadhr", def: "Vœu par lequel on s'oblige à une œuvre." }
    ],
    quiz: [
      { q: "Une retraite promise peut-elle se faire pendant le ramadan ?", choix: ["Non, jamais", "Oui, si l'on jeûne deux fois", "Seulement la nuit", "Oui"], bonne: 3, explication: "« يَجُوزُ أَنْ يُفْعَلَ فِي رَمَضَانَ وَغَيْرِهِ » (al-Kharashī)." },
      { q: "Pour l'avis répandu, qu'est-ce que le jeûne par rapport à la retraite ?", choix: ["Une expiation", "Un morceau de la retraite", "Une condition à remplir", "Un simple conseil"], bonne: 2, explication: "« وَشَرْطُهُ عَلَى الْقَوْلِ الْأَوَّلِ » (ʿUlaysh)." },
      { q: "Mise en situation : Mireille a promis une retraite d'un jour. Demain, elle jeûne pour une autre raison. Peut-elle en profiter pour tenir sa promesse ?", choix: ["Oui", "Oui, mais elle devra rejeûner", "Non, un vœu se fait en ramadan", "Non, il faut un jeûne exprès"], bonne: 0, explication: "« وَلَوْ نَذْرًا » (Khalīl) : même une retraite promise se contente d'un jeûne quelconque." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "455" },
    alertes: [
      "La comparaison avec les ablutions est un choix de rédaction, pour expliquer le mot « condition ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 542 (Shamela 21604, page 541) ; témoins : al-Kharashī et al-ʿAdawī (91/621) ; al-Mawwāq (21611/1052–1053) ; ʿUlaysh (21614/686)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-01-04",
    kitab: "saw", bab: "02", fasl: "01", ordre: 4,
    titre: "Il faut être dans une mosquée",
    titre_ar: "وَمَسْجِدٍ",
    objectif: "Savoir où l'on peut faire sa retraite.",
    matn: "وَمَسْجِدٍ",
    regle_pratique: "La retraite se fait dans une mosquée ouverte à tous. Chez soi, même dans une pièce réservée à la prière, elle n'est pas valable, ni pour un homme, ni pour une femme.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Ailleurs que dans une mosquée, la retraite n'est pas valable."
    },
    explication: "Beaucoup de familles ont un coin de prière à la maison. C'est une belle habitude, et cela porte même un nom : مَسْجِدُ الْبَيْتِ (masjidou l-bayt). Mais on n'y fait pas de retraite. Il faut une vraie mosquée, où chacun peut entrer. Une petite mosquée de quartier convient très bien, sauf dans un cas, que tu verras à la fiche suivante. Et pour une femme ? Abū Ḥanīfa, le fondateur d'une autre école, lui permet de se retirer dans la pièce où elle prie. Mālik n'est pas de cet avis : la règle est la même pour tous.",
    aqwal: [
      { auteur: "Mālik (Ibn Rushd, par al-Ḥaṭṭāb)", avis: "La retraite dans le lieu de prière d'une maison n'est valable ni pour l'homme, ni pour la femme.", statut: "non_precise" },
      { auteur: "Abū Ḥanīfa (par al-Ḥaṭṭāb)", avis: "Une femme peut faire sa retraite dans le lieu de prière de sa maison.", statut: "non_precise" },
      { auteur: "Ibn Lubāba (par al-Burzulī)", avis: "Il n'exige pas de mosquée.", statut: "qawl" },
      { auteur: "Ibn al-Ḥājj (par al-Burzulī)", avis: "On peut faire sa retraite à l'intérieur de la Kaʿba, car c'est une mosquée. Al-Burzulī en doute.", statut: "qawl" }
    ],
    muatamad: "Confirmé : dans une mosquée ouverte à tous, « لَا بِمَسْجِدِ بَيْتٍ وَلَوْ لِامْرَأَةٍ », et non dans celle d'une maison, même pour une femme (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "À l'intérieur de la Kaʿba ? Al-Burzulī hésite : elle est fermée presque tout le temps, et l'on n'y fait pas les prières obligatoires, selon l'avis répandu."
    ],
    divergences: [
      "Pour la Kaʿba, al-Dasūqī tranche : la retraite n'y est pas valable."
    ],
    exemple: "Capucine a transformé un débarras en petit oratoire : un tapis, une lampe, une étagère de livres. « J'y ferai ma retraite ! » annonce-t-elle. Son frère hésite. « Pour prier, c'est parfait. Pour la retraite, il te faut une mosquée. » Ils appellent celle du quartier, pour demander où les femmes peuvent dormir.",
    erreurs_frequentes: [
      "Faire sa retraite dans sa chambre.",
      "Croire que la règle est plus souple pour les femmes dans l'école malikite.",
      "S'installer dans une mosquée sans prévenir ceux qui s'en occupent."
    ],
    termes: [
      { ar: "مَسْجِدُ الْبَيْتِ", translit: "masjidou l-bayt", def: "Lieu de prière aménagé dans une maison." }
    ],
    quiz: [
      { q: "Où la retraite est-elle valable ?", choix: ["Dans n'importe quel lieu propre", "Dans une mosquée ouverte à tous", "Dans la nature", "Dans une pièce calme de la maison"], bonne: 1, explication: "« وَمَسْجِدٍ » (Khalīl) ; « أَيْ مَسْجِدٍ مُبَاحٍ » (al-Ḥaṭṭāb)." },
      { q: "Une femme peut-elle faire sa retraite dans son oratoire, chez elle, selon Mālik ?", choix: ["Oui", "Oui, en ramadan", "Non", "Oui, si elle est mariée"], bonne: 2, explication: "« فَلَا يَصِحُّ عِنْدَ مَالِكٍ لِرَجُلٍ وَلَا امْرَأَةٍ » (Ibn Rushd, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Ulysse habite loin de toute mosquée. Il s'enferme trois jours dans son bureau pour prier. Est-ce une retraite au sens de ces fiches ?", choix: ["Oui, s'il jeûne", "Non, il manque la mosquée", "Oui, s'il ne sort pas", "Oui, il est seul"], bonne: 1, explication: "« فَلَا يَصِحُّ الِاعْتِكَافُ فِي مَسَاجِدِ الْبُيُوتِ » (al-Kharashī) : même un lieu réservé à la prière ne suffit pas." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "455" },
    alertes: [
      "Les textes ne parlent pas des mosquées fermées la nuit, ni des salles de prière d'une entreprise ou d'une université. Avant de prévoir une retraite, on se renseigne auprès de la mosquée.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 542 (Shamela 21604, page 541) ; témoins : al-Kharashī et al-ʿAdawī (91/621) ; al-Mawwāq (21611/1053) ; ʿUlaysh (21614/686)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-01-05",
    kitab: "saw", bab: "02", fasl: "01", ordre: 5,
    titre: "Et dans une grande mosquée du vendredi, si la prière du vendredi tombe pendant la retraite",
    titre_ar: "إلَّا لِمَنْ فَرْضُهُ الْجُمُعَةُ وَتَجِبُ بِهِ فَالْجَامِعُ مِمَّا تَصِحُّ فِيهِ الْجُمُعَةُ",
    objectif: "Savoir quand il faut choisir une grande mosquée.",
    matn: "إلَّا لِمَنْ فَرْضُهُ الْجُمُعَةُ وَتَجِبُ بِهِ فَالْجَامِعُ مِمَّا تَصِحُّ فِيهِ الْجُمُعَةُ",
    regle_pratique: "Si tu dois la prière du vendredi, et qu'un vendredi tombe pendant ta retraite, choisis une mosquée où cette prière a lieu. Une femme, ou quelqu'un que le vendredi n'oblige pas, peut choisir n'importe quelle mosquée.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sinon, il faudra sortir le vendredi, et la retraite sera perdue."
    },
    explication: "Tu te retires du mardi au jeudi ? Toute mosquée convient. Du jeudi au samedi ? Attention, il y a un vendredi au milieu ! Un homme en bonne santé, qui n'est pas en voyage, est tenu à cette prière. S'il s'installe dans une petite mosquée où elle n'a pas lieu, il devra en sortir. Autant s'installer dès le départ dans un جَامِع (jâmiʿ), une mosquée du vendredi. Et où, dans cette mosquée ? Là où l'on prie d'habitude, cour intérieure comprise. Le toit, le minaret, le débarras à lampes ne conviennent pas : on n'y fait pas la prière du vendredi.",
    aqwal: [
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "Toutes les mosquées se valent, sauf si un vendredi tombe pendant la retraite : il faut alors une mosquée du vendredi.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "On ne s'installe ni dans la pièce des lampes, où l'on n'entre qu'avec une permission, ni sur le toit, ni dans le minaret.", statut: "non_precise" },
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "On peut s'installer au fond de la mosquée et dans sa cour.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَالْجَامِعُ هُوَ الْمُتَعَيِّنُ », il faut une mosquée du vendredi ; mais pas son parvis extérieur, ni les rues qui la touchent (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb explique la phrase de Khalīl, très courte ici : « si le vendredi devient obligatoire pendant le temps de sa retraite »."
    ],
    divergences: [
      "Le parvis : la Mudawwana semble l'accepter. Al-Kharashī explique qu'elle parle de la cour intérieure. Al-Dasūqī et al-ʿAdawī notent que la règle est plus stricte pour la retraite que pour la prière du vendredi elle-même."
    ],
    exemple: "Ernest prépare cinq jours de retraite, du mercredi au dimanche. La petite mosquée en bas de chez lui est si commode ! Il compte sur ses doigts, s'arrête sur vendredi, et change d'idée. Ce sera la grande mosquée, à vingt minutes. Sa femme, elle, garde celle d'en bas.",
    erreurs_frequentes: [
      "Oublier de regarder si un vendredi tombe pendant sa retraite.",
      "S'installer sur le parvis, ou dans une salle fermée à clé."
    ],
    termes: [
      { ar: "جَامِع", translit: "jâmiʿ", def: "Mosquée où se fait la prière du vendredi." },
      { ar: "رَحَبَة", translit: "rahaba", def: "Parvis : l'espace ajouté hors de l'enceinte de la mosquée pour l'agrandir." }
    ],
    quiz: [
      { q: "Tu dois la prière du vendredi. Ta retraite va du jeudi au samedi. Quelle mosquée choisis-tu ?", choix: ["N'importe laquelle, puis tu sortiras", "La plus calme", "La plus proche, quelle qu'elle soit", "Une mosquée où l'on fait la prière du vendredi"], bonne: 3, explication: "« وَتَجِبُ بِهِ فَالْجَامِعُ » (Khalīl)." },
      { q: "Ta retraite va du lundi au mercredi. Quelle mosquée convient ?", choix: ["N'importe quelle mosquée ouverte à tous", "Aucune, il faut un vendredi", "Seulement celle de ton quartier", "Seulement une grande mosquée"], bonne: 0, explication: "« وَيَسْتَوِي فِي ذَلِكَ جَمِيعُ الْمَسَاجِدِ » (al-Bājī, par al-Mawwāq)." },
      { q: "Mise en situation : Roxane veut faire une retraite d'une semaine. La petite mosquée de son quartier n'accueille pas la prière du vendredi. Peut-elle s'y installer ?", choix: ["Non, une femme choisit une grande mosquée", "Non, c'est interdit", "Oui, cette prière ne lui est pas obligatoire", "Oui, mais elle sortira le vendredi"], bonne: 2, explication: "« إلَّا لِمَنْ فَرْضُهُ الْجُمُعَةُ » (Khalīl) : la condition ne vise que ceux qui doivent cette prière." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "455" },
    alertes: [
      "« ص » de Mawāhib : « وَتَجِبُ بِهِ » seulement. Al-Mawwāq a « وَتَجِبُ بِالْجَامِعِ », et l'édition d'al-Dardīr « فَرَضَهُ الْجُمُعَةَ » ; la fiche suit ʿUlaysh (n° 1909).",
      "Texte d'al-Kharashī (91/621) : « فَالْجَامِعُ مَعَ تَصِحُّ » ; lire « مِمَّا تَصِحُّ » (n° 1931).",
      "Qui doit la prière du vendredi : voir sal-01-16.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 542 (Shamela 21604, page 541) ; témoins : al-Kharashī et al-ʿAdawī (91/621) ; al-Mawwāq (21611/1053) ; ʿUlaysh (21614/686)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-01-06",
    kitab: "saw", bab: "02", fasl: "01", ordre: 6,
    titre: "Sinon, on sort pour le vendredi, et la retraite est perdue",
    titre_ar: "وَإِلَّا خَرَجَ وَبَطَلَ",
    objectif: "Savoir ce qui arrive si l'on doit quitter sa retraite pour le vendredi.",
    matn: "وَإِلَّا خَرَجَ وَبَطَلَ",
    regle_pratique: "Tu dois la prière du vendredi, et ta mosquée ne la fait pas ? Tu es obligé de sortir pour y aller. Mais ta retraite est perdue, et tu la recommences plus tard.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Rester et manquer le vendredi est une faute ; mais la retraite, elle, n'est pas perdue, selon l'avis retenu."
    },
    explication: "C'est le prix d'un mauvais choix de départ. La prière du vendredi passe avant : on y va, on ne discute pas. Mais en franchissant la porte des deux pieds, on met fin à sa retraite. Même celui qui avait tout prévu, et s'était dit : « Je sortirai juste une heure. » Et s'il décide de rester ? Il manque une prière obligatoire, et c'est une faute. Sa retraite tient-elle quand même ? Al-Ḥaṭṭāb a posé la question, et répondu lui-même : oui, elle tient. Il a désobéi, mais il n'est pas sorti. Seul celui qui ignorait tout de cette règle, comme un musulman de fraîche date, est excusé.",
    aqwal: [
      { auteur: "Avis répandu (Ibn Shās, par al-Mawwāq)", avis: "Sortir pour le vendredi met fin à la retraite.", statut: "mashhur" },
      { auteur: "Mālik, transmis par Ibn al-Jahm (par al-Dasūqī)", avis: "On sort, et la retraite n'est pas perdue.", statut: "qawl" },
      { auteur: "Ibn al-Mājishūn (par al-Dasūqī)", avis: "Elle n'est pas perdue pour celui qui n'avait pas prévu de vendredi, puis qu'une maladie a retardé.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَبَطَلَ اعْتِكَافُهُ بِخُرُوجِهِ بِرِجْلَيْهِ مَعًا », la retraite prend fin quand il sort des deux pieds, et il la refait (al-Dardīr).",
    tarjih_hattab: "Celui qui ne sort pas pour le vendredi commet une faute, mais sa retraite n'est pas perdue : c'est ce qui paraît clair à al-Ḥaṭṭāb.",
    tanbihat: [],
    divergences: [
      "Celui que la maladie a retardé, au point qu'un vendredi tombe dans sa retraite : al-Kharashī dit que tout le monde s'accorde à la sauver. Al-Dasūqī le corrige : c'est seulement l'avis d'Ibn al-Mājishūn, et l'avis répandu dit le contraire."
    ],
    exemple: "Vendredi, midi moins le quart. Anicet est en retraite depuis mercredi, dans une petite mosquée sans prière du vendredi. Il pensait s'éclipser une heure. Le gardien lui explique : « Tu dois y aller, oui. Mais en sortant, tu mets fin à ta retraite. » Anicet y va. Le lundi suivant, il recommence, à la grande mosquée cette fois.",
    erreurs_frequentes: [
      "Manquer la prière du vendredi pour ne pas interrompre sa retraite.",
      "Sortir une heure, puis reprendre comme si de rien n'était."
    ],
    termes: [
      { ar: "جَامِع", translit: "jâmiʿ", def: "Mosquée où se fait la prière du vendredi." }
    ],
    quiz: [
      { q: "Tu es en retraite dans une mosquée sans prière du vendredi, et tu dois cette prière. Que fais-tu ?", choix: ["Tu la rattrapes samedi", "Tu envoies quelqu'un", "Tu restes, ta retraite compte plus", "Tu sors pour y aller"], bonne: 3, explication: "« وَإِلَّا خَرَجَ وَبَطَلَ » (Khalīl)." },
      { q: "Que devient ta retraite, selon l'avis répandu ?", choix: ["Elle compte double", "Elle est perdue", "Elle devient un vœu", "Elle continue au retour"], bonne: 1, explication: "« فَسَدَ اعْتِكَافُهُ » (ʿAbd al-Malik, par al-Mawwāq)." },
      { q: "Mise en situation : Honorat n'est pas sorti pour le vendredi. Il regrette. Sa retraite est-elle perdue, d'après al-Ḥaṭṭāb ?", choix: ["Oui, il recommence", "Oui, et il doit expier", "Non, mais il a commis une faute", "Non, et il n'a rien à se reprocher"], bonne: 2, explication: "« غَايَةُ الْأَمْرِ أَنَّهُ آثِمٌ وَهُوَ الظَّاهِرُ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "455-456" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 542–543 (Shamela 21604, pages 541–542) ; témoins : al-Kharashī et al-ʿAdawī (91/621–622) ; al-Mawwāq (21611/1053–1054) ; ʿUlaysh (21614/687)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-01-07",
    kitab: "saw", bab: "02", fasl: "01", ordre: 7,
    titre: "On sort aussi pour son père ou sa mère malade, et la retraite est perdue",
    titre_ar: "كَمَرَضِ أَبَوَيْهِ",
    objectif: "Savoir quoi faire si son père ou sa mère tombe malade pendant sa retraite.",
    matn: "كَمَرَضِ أَبَوَيْهِ",
    regle_pratique: "Ton père ou ta mère est malade pendant ta retraite ? Va les voir : c'est une obligation. Ta retraite prend fin, et tu la recommenceras un autre jour.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Rester à la mosquée serait un manquement grave envers ses parents."
    },
    explication: "Une retraite se refait. Un moment manqué auprès de sa mère malade, non. C'est la raison que donne Ibn Rushd, et elle suffit. Prendre soin de ses parents est ordonné par le Coran lui-même. Cela passe avant une retraite volontaire, et même avant une retraite promise. Peu importe qu'ils soient musulmans ou non, que la maladie soit grave ou légère, qu'ils soient malades tous les deux ou un seul. On sort. La retraite est interrompue, sans aucune faute. Pour un autre proche, un grand-parent par exemple, on ne doit pas sortir. Celui qui sort quand même met fin à sa retraite.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "On sort pour rendre visite à ses parents malades, et l'on recommence sa retraite. C'est une obligation.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Ḥaṭṭāb)", avis: "Prendre soin d'eux est un devoir fixé par le Coran. La retraite se rattrape ; ce que l'on a manqué auprès d'eux ne se rattrape pas.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Ce devoir est plus fort que celui d'un vœu. Mais il est étranger à la retraite, et il l'interrompt, comme si l'on sortait sauver quelqu'un qui se noie.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَيَخْرُجُ لِبِرِّهِمَا الْآكَدِ مِنْ الِاعْتِكَافِ الْمَنْذُورِ », il sort, car ce devoir passe avant même une retraite promise (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On n'a pas le droit de sortir pour visiter un autre malade. Celui qui le fait met fin à sa retraite, précise al-Ḥaṭṭāb."
    ],
    divergences: [
      "Celui qui refuse de sortir manque gravement à ses parents. Sa retraite est-elle perdue ? Cela dépend de deux lectures, que tu verras plus loin (al-Dardīr)."
    ],
    exemple: "Le téléphone vibre dans le sac de Violette, au deuxième jour de sa retraite. C'est sa sœur : « Maman a de la fièvre, elle te réclame. » Violette regarde son tapis, son Coran, la page commencée. Puis elle plie ses affaires. Dans le taxi, elle ne se sent pas coupable. Elle sait qu'elle est encore en train d'obéir à Dieu.",
    erreurs_frequentes: [
      "Rester à la mosquée en se disant que la prière passe avant tout.",
      "Refuser d'aller voir ses parents parce qu'ils ne sont pas musulmans.",
      "Se croire coupable d'avoir interrompu sa retraite."
    ],
    termes: [
      { ar: "اِعْتِكَاف", translit: "iʿtikâf", def: "Retraite à la mosquée : y rester au moins un jour et une nuit, en jeûnant, pour adorer Dieu." }
    ],
    quiz: [
      { q: "Ta mère tombe malade pendant ta retraite. Que fais-tu ?", choix: ["Tu vas la voir", "Tu demandes l'avis de l'imam", "Tu finis d'abord ta retraite", "Tu restes et tu pries pour elle"], bonne: 0, explication: "« يَجِبُ عَلَيْهِ أَنْ يَخْرُجَ لِعِيَادَتِهِمَا أَوْ عِيَادَةِ أَحَدِهِمَا » (al-Ḥaṭṭāb)." },
      { q: "Pourquoi cela passe-t-il avant la retraite ?", choix: ["La retraite est inutile", "La retraite se refait, pas ce moment", "La mosquée va fermer", "Les parents l'ont interdit"], bonne: 1, explication: "« لِأَنَّهُ لَا يَفُوتُ وَبِرُّهُمَا يَفُوتُ » (Ibn Rushd, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le père de Donatien n'est pas musulman. Il est hospitalisé. Donatien est en retraite. Doit-il sortir ?", choix: ["Non, seulement pour un parent musulman", "Non, s'il a promis cette retraite", "Oui, si l'imam l'accepte", "Oui, c'est son père"], bonne: 3, explication: "« مُسْلِمَيْنِ أَوْ كَافِرَيْنِ » (al-Dasūqī) : musulmans ou non." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "456" },
    alertes: [
      "Texte de Mawāhib (569/1006) : « أَنَّ مَرَضَ الْأَبَوَيْنِ لَا يَخْرُجُ لَهُ » ; il manque « أَحَدِ » : on pourrait croire que l'on ne sort pas pour **un seul** des deux, « et ce n'est pas le cas », dit al-Ḥaṭṭāb, qui venait d'écrire le contraire (n° 1932).",
      "Texte de Mawāhib (569/1006) : « لِتَخْلِيصِ الْغُرَمَاءِ أَوْ الْهَرَمِيِّ » ; lire « الْغَرْقَى وَالْهَدْمَى », « sauver ceux qui se noient ou sont sous les décombres », comme chez al-Kharashī (n° 1933).",
      "Les textes parlent d'une visite. Ils ne disent rien du téléphone.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 543 (Shamela 21604, page 542) ; témoins : al-Kharashī et al-ʿAdawī (91/622) ; al-Mawwāq (21611/1054) ; ʿUlaysh (21614/687)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-341 */
]);
