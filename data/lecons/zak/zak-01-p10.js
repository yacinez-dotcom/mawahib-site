/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 10 — v1.3
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl zak-01-07 (à qui l'on donne la zakât, et comment on la donne).
   v1.0 : unité 301 — zak-01-07-12b à -15, le gardien, les cœurs à gagner, l'esclave à libérer, le prisonnier (Mawāhib, t. 2,
          p. 350 ; al-Dardīr / al-Dasūqī, t. 1, p. 495–496) (2026-12-26) ; n° 1785 à 1787 ; témoins : al-Kharashī et
          al-ʿAdawī (91/571–572), al-Mawwāq (21611/938–939), ʿUlaysh (21614/609–612).
   v1.1 : unité 302 — zak-01-07-15b à -17b, l'endetté, ses conditions, le combattant et son équipement (Mawāhib, t. 2, p. 351 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 496–497) (2026-12-26) ; n° 1788, 1789 ; témoins : al-Kharashī et al-ʿAdawī
          (91/572–573), al-Mawwāq (21611/939–941), ʿUlaysh (21614/612–613).
   v1.2 : unité 303 — zak-01-07-18 à -21b, le voyageur, reprendre la zakât, répartir, confier à un autre (Mawāhib, t. 2,
          p. 351–354 ; al-Dardīr / al-Dasūqī, t. 1, p. 497–499) (2026-12-26) ; n° 1790 à 1793 ; témoins : al-Kharashī et
          al-ʿAdawī (91/573–575), al-Mawwāq (21611/941–945), ʿUlaysh (21614/613–615).
   v1.3 : unité 304 — zak-01-07-22 à -29, les époux, l'or pour l'argent, le change, la frappe, les bijoux (Mawāhib, t. 2,
          p. 354–356 ; al-Dardīr / al-Dasūqī, t. 1, p. 499–500) (2026-12-26) ; n° 1794, 1795 ; témoins : al-Kharashī et
          al-ʿAdawī (91/575–576), al-Mawwāq (21611/945–947), ʿUlaysh (21614/615–617). */
App.data.ajouterFiches([
  /* Unité 301 — zak-01-07-12b à -15 : le gardien, les cœurs à gagner, l'esclave à libérer, le prisonnier */
  {
    id: "zak-01-07-12b",
    kitab: "zak", bab: "01", fasl: "07", ordre: 12,
    titre: "Le gardien de la zakât al-fitr n'est pas payé sur elle",
    titre_ar: "وَلَا يُعْطَى حَارِسُ الْفِطْرَةِ مِنْهَا",
    objectif: "Savoir qui paie ceux qui gardent la zakât.",
    matn: "وَلَا يُعْطَى حَارِسُ الْفِطْرَةِ مِنْهَا",
    regle_pratique: "Celui qui garde la zakât de la fin du ramadan n'est pas payé sur elle. Il en va de même pour le gardien de toute autre zakât. Son salaire vient du trésor public. S'il est pauvre, il peut en recevoir une part, mais comme pauvre.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "À la fin du ramadan, chacun apporte sa mesure de grain : c'est la زَكَاةُ الْفِطْرِ (zakâtou l-fitr). Les sacs s'entassent une nuit dans une cour. Quelqu'un doit veiller dessus. Va-t-on lui laisser un sac pour sa peine ? Non. La fiche 11 a dit qui est payé sur la zakât : ceux qui la recueillent et la distribuent, pas ceux qui la gardent. Cette zakât-là est destinée aux pauvres, et la garder ne donne aucun titre sur elle. Le trésor public paie donc le gardien. Mais si cet homme est pauvre lui-même, rien n'empêche de lui en donner. Il la reçoit alors pour sa pauvreté, et non pour sa nuit de veille.",
    aqwal: [
      { auteur: "Ibn al-Mawwāz (par al-Mawwāq)", avis: "Celui qui s'occupe de sortir la zakât de la fin du ramadan n'est pas payé sur elle.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Cela rejoint ce qu'Ibn al-Qāsim rapporte de Mālik.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « بَلْ مِنْ بَيْتِ الْمَالِ وَكَذَا حَارِسُ زَكَاةِ الْمَالِ أَيْ مِنْ حَيْثُ الْحِرَاسَةُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Kharashī étend la règle à ceux qui recueillent la zakât de la fin du ramadan : eux non plus ne sont pas payés sur elle."
    ],
    exemple: "Autrefois, la veille de la fête, Omar garde les sacs de blé apportés par le quartier. Au matin, le gouverneur le paie sur le trésor public. Omar est pauvre et nourrit cinq enfants : on lui donne aussi quelques mesures de blé, comme aux autres pauvres.",
    erreurs_frequentes: [
      "Prélever un salaire sur la zakât de la fin du ramadan, parce qu'on l'a gardée ou rangée.",
      "Croire que le gardien pauvre n'a droit à rien."
    ],
    termes: [
      { ar: "زَكَاةُ الْفِطْرِ", translit: "zakâtou l-fitr", def: "Zakât de la fin du ramadan : une mesure de nourriture pour chaque personne." },
      { ar: "بَيْتُ الْمَالِ", translit: "baytou l-mâl", def: "Le trésor public de la communauté musulmane." }
    ],
    quiz: [
      { q: "Un homme garde toute la nuit la zakât de la fin du ramadan. Qui le paie ?", choix: ["Les pauvres du quartier", "Le trésor public", "Le plus riche des donateurs", "Il prend un sac"], bonne: 1, explication: "« بَلْ يُعْطَى مِنْ بَيْتِ الْمَالِ » (al-Kharashī)." },
      { q: "Et celui qui garde une autre zakât, un troupeau par exemple ?", choix: ["Il prend un dixième", "Il n'est jamais payé", "Il prend une bête", "C'est la même règle"], bonne: 3, explication: "« وَكَذَا حَارِسُ زَكَاةِ الْمَالِ أَيْ مِنْ حَيْثُ الْحِرَاسَةُ » (al-Dardīr)." },
      { q: "Pourquoi n'est-il pas payé sur elle ?", choix: ["Parce que le grain se perd", "Parce que la garder ne donne aucun droit sur elle", "Parce qu'elle est trop petite", "Parce qu'il est forcément riche"], bonne: 1, explication: "« لِأَنَّهُ لَا مَدْخَلَ لَهُ فِيهَا » (al-Kharashī)." },
      { q: "Mise en situation : le gardien est lui-même très pauvre. Peut-il recevoir de cette zakât ?", choix: ["Non, jamais", "Oui, comme salaire", "Oui, comme pauvre", "Oui, mais l'année suivante"], bonne: 2, explication: "« وَأَمَّا بِغَيْرِهِ كَالْفَقْرِ فَيُعْطَى » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "350" },
    alertes: [
      "Segment sans « ص » et sans commentaire dans Mawāhib : la fiche suit al-Dardīr et les témoins.",
      "Al-Mawwāq porte « جُلُوسُ الْفِطْرَةِ » ; le titre arabe suit les autres textes (n° 1761).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 495 (Shamela 21604, page 494) ; témoins : al-Kharashī et al-ʿAdawī (91/571) ; al-Mawwāq (21611/938) ; ʿUlaysh (21614/609–610)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-12c",
    kitab: "zak", bab: "01", fasl: "07", ordre: 12,
    titre: "Un non-musulman dont on veut gagner le cœur à l'islam ; selon Khalīl, cette règle demeure",
    titre_ar: "وَمُؤَلَّفٌ كَافِرٌ لِيُسْلِمَ وَحُكْمُهُ بَاقٍ",
    objectif: "Savoir ce que devient la part de ceux dont on veut gagner le cœur.",
    matn: "وَمُؤَلَّفٌ كَافِرٌ لِيُسْلِمَ وَحُكْمُهُ بَاقٍ",
    regle_pratique: "Quatrième catégorie : ceux dont on veut gagner le cœur. À un musulman récent, on peut donner la zakât pour affermir sa foi. À un non-musulman, pour l'amener à l'islam, les avis divergent : oui selon Khalīl ; non selon l'avis qu'al-Dasūqī rapporte comme le plus fort, sauf, pour certains savants, si le besoin s'en fait sentir.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le Coran cite « ceux dont les cœurs sont à gagner », الْمُؤَلَّفَةُ قُلُوبُهُمْ (al-mou'allafa qouloûbouhoum). De qui s'agit-il ? Deux lectures existent. Pour Khalīl, d'un non-musulman que l'on encourage à entrer dans l'islam. Pour d'autres, d'un musulman tout récent, dont la foi est encore fragile. Dans le second cas, personne ne discute : on lui donne. Dans le premier, une question se pose. L'islam était faible au début, et il fallait des appuis. Quand il est devenu fort, cette part a-t-elle disparu ? Khalīl répond que non. Mais des commentateurs tardifs le reprennent : l'avis répandu, disent-ils, est qu'elle a pris fin. Al-Lakhmī et Ibn ʿAṭiyya tiennent le milieu : elle revient quand on en a besoin.",
    aqwal: [
      { auteur: "Khalīl, d'après ʿAbd al-Wahhāb, Ibn Bashīr et Ibn al-Ḥājib (par al-Dasūqī)", avis: "La règle demeure : on donne au non-musulman pour l'amener à l'islam. Ibn Bashīr la dit juste.", statut: "qawl" },
      { auteur: "Al-Qabbāb (par al-Dasūqī)", avis: "Cette part a pris fin, parce que l'islam est devenu fort.", statut: "mashhur" },
      { auteur: "Al-Lakhmī et Ibn ʿAṭiyya (par al-Dasūqī)", avis: "Elle revient si, à une époque, on en a besoin.", statut: "rajih" },
      { auteur: "Al-Bājī, d'après l'école (par al-Mawwāq)", avis: "Il s'agit de gens devenus musulmans, dont la foi n'est pas encore affermie.", statut: "non_precise" }
    ],
    muatamad: "Différent de Khalīl pour le non-musulman : al-Dardīr ne discute pas son avis, mais al-Dasūqī et ʿUlaysh rapportent que le plus fort est contraire, « الْمَشْهُورُ مِنْ الْمَذْهَبِ انْقِطَاعُ سَهْمِ هَؤُلَاءِ بِعِزَّةِ الْإِسْلَامِ ». Pour le musulman récent, la règle demeure pour tous (al-Dasūqī, ʿUlaysh).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Qui est visé ? Khalīl suit Ibn Ḥabīb : un non-musulman. Ibn ʿArafa commence par l'autre avis, le musulman récent ; al-Dasūqī en déduit qu'il le juge plus fort.",
      "À ceux qui donnent encore au non-musulman, Abū Muḥammad pose une condition : seulement quand on a besoin d'eux (al-Kharashī, al-Mawwāq)."
    ],
    exemple: "David est devenu musulman il y a deux mois. Sa famille s'est éloignée de lui et il doute. Souad lui donne une part de sa zakât pour le soutenir : on peut le faire. Elle pense aussi à un voisin non musulman qui s'intéresse à l'islam. Là, les avis divergent. Elle lui offre donc un cadeau, et garde sa zakât pour quelqu'un d'autre.",
    erreurs_frequentes: [
      "Présenter comme certaine la règle de Khalīl sur le non-musulman : des commentateurs disent plus fort l'avis contraire.",
      "Oublier le musulman récent, qui peut recevoir selon tous."
    ],
    termes: [
      { ar: "الْمُؤَلَّفَةُ قُلُوبُهُمْ", translit: "al-mou'allafa qouloûbouhoum", def: "Ceux dont on veut gagner le cœur à l'islam, ou affermir la foi." },
      { ar: "كَافِر", translit: "kâfir", def: "Non-musulman : celui qui ne professe pas l'islam." }
    ],
    quiz: [
      { q: "Un homme vient d'entrer dans l'islam et sa foi est fragile. Peut-on lui donner la zakât pour l'affermir ?", choix: ["Non, jamais", "Non, sauf s'il est riche", "Oui, après une année", "Oui, sans désaccord"], bonne: 3, explication: "« وَأَمَّا عَلَى أَنَّهُ مُسْلِمٌ يُعْطَى لِلتَّمْكِينِ فَحُكْمُهُ بَاقٍ بِاتِّفَاقٍ » (ʿUlaysh)." },
      { q: "Que dit Khalīl du non-musulman que l'on veut amener à l'islam ?", choix: ["On lui donne s'il est malade", "On peut encore lui donner", "On lui prête seulement", "On ne lui a jamais donné"], bonne: 1, explication: "« الصَّحِيحُ أَنَّ حُكْمَ الْمُؤَلَّفَةِ قُلُوبُهُمْ بَاقٍ » (Ibn Bashīr, par al-Mawwāq)." },
      { q: "Selon al-Qabbāb, pourquoi cette part a-t-elle pris fin ?", choix: ["Parce que plus personne ne la demandait", "Parce que l'argent manquait", "Parce que Mālik l'a interdite", "Parce que l'islam est devenu fort"], bonne: 3, explication: "« الْمَشْهُورُ مِنْ الْمَذْهَبِ انْقِطَاعُ سَهْمِ هَؤُلَاءِ بِعِزَّةِ الْإِسْلَامِ » (al-Dasūqī)." },
      { q: "Mise en situation : un responsable pense qu'à son époque, on a de nouveau besoin de gagner certains cœurs. Quel avis le soutient ?", choix: ["Celui d'Ibn ʿAbd al-Barr", "Celui d'al-Qabbāb", "Celui d'al-Lakhmī et d'Ibn ʿAṭiyya", "Aucun"], bonne: 2, explication: "« إنْ دَعَتْ الْحَاجَةُ إلَى اسْتِئْلَافِهِمْ فِي بَعْضِ الْأَوْقَاتِ رُدَّ إلَيْهِمْ سَهْمُهُمْ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "350" },
    alertes: [
      "Segment sans « ص » et sans commentaire dans Mawāhib : la fiche suit al-Dardīr et les témoins.",
      "Texte : al-Dasūqī (21604/494) porte « وَالرَّاجِحُ خِلَافَةُ » ; lire « خِلَافُهُ », comme ʿUlaysh. Al-Mawwāq (21611/938) porte « لِيَتَأَلَّقُوا » ; lire « لِيَتَأَلَّفُوا » (n° 1785).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 495 (Shamela 21604, page 494) ; témoins : al-Kharashī et al-ʿAdawī (91/571) ; al-Mawwāq (21611/938) ; ʿUlaysh (21614/610)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-12d",
    kitab: "zak", bab: "01", fasl: "07", ordre: 12,
    titre: "Un esclave croyant, même avec un défaut, acheté avec la zakât pour être libéré (droit ancien)",
    titre_ar: "وَرَقِيقٌ مُؤْمِنٌ وَلَوْ بِعَيْبٍ يُعْتَقُ مِنْهَا",
    objectif: "Comprendre la cinquième catégorie du Coran, liée à l'esclavage.",
    matn: "وَرَقِيقٌ مُؤْمِنٌ وَلَوْ بِعَيْبٍ يُعْتَقُ مِنْهَا",
    regle_pratique: "Droit ancien. Cinquième catégorie : avec l'argent de la zakât, on achetait un esclave musulman, homme ou femme, pour lui rendre la liberté. Même malade ou infirme, il pouvait être choisi.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le Coran a prévu une part de la zakât pour faire sortir des gens de l'esclavage. L'école l'entend ainsi : on achète un رَقِيق (raqîq), un esclave, et on le libère. L'autorité pouvait le faire, et chacun le pouvait aussi avec sa propre zakât. Fallait-il choisir quelqu'un en bonne santé ? Pour d'autres libérations, exigées en réparation d'une faute, oui. Ici, non : l'aveugle ou le paralysé a même davantage besoin d'aide. Une fois libre, il pourra recevoir la zakât à son tour. Une ruse était écartée : acheter son propre père. Il devient libre dès l'achat, par la loi elle-même. On n'a donc rien donné.",
    aqwal: [
      { auteur: "Mālik et ses compagnons, d'après al-Lakhmī (par al-Dasūqī)", avis: "Même un défaut grave n'empêche pas.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Dasūqī)", avis: "Seul un défaut léger est accepté.", statut: "qawl" },
      { auteur: "Aṣbagh (par al-Dasūqī)", avis: "Aucun défaut n'est accepté.", statut: "qawl" },
      { auteur: "Mālik, al-Majmūʿa (par al-ʿAdawī)", avis: "Cette part sert à aider l'esclave qui rachète sa liberté à payer ses derniers versements.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « (بِعَيْبٍ) كَثِيرٍ كَزَمِنٍ » (al-Dardīr) : même un défaut grave, comme une paralysie.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Le maître pouvait-il libérer l'un de ses propres esclaves et compter sa valeur comme zakât ? Oui, selon l'avis le plus fort (al-Lakhmī, al-Dardīr) ; Ibn al-Ḥājib parle seulement d'un esclave acheté.",
      "L'esclave descendant de Hāshim : ʿAbd al-Bāqī et al-ʿAdawī acceptent qu'on le libère ainsi ; al-Bunānī refuse."
    ],
    exemple: "Autrefois, Idris doit trente dinars de zakât. Il achète Bilal, un homme musulman devenu aveugle, et le libère aussitôt. Il est quitte. S'il avait acheté son propre père, celui-ci serait devenu libre par l'achat même, et Idris aurait encore dû ses trente dinars.",
    erreurs_frequentes: [
      "Chercher une application de cette règle aujourd'hui.",
      "Croire que l'on exigeait ici un esclave en bonne santé."
    ],
    termes: [
      { ar: "رَقِيق", translit: "raqîq", def: "Esclave, homme ou femme ; droit classique." },
      { ar: "عِتْق", translit: "ʿitq", def: "Affranchissement d'un esclave." }
    ],
    quiz: [
      { q: "À quoi servait la cinquième part, selon l'avis répandu ?", choix: ["À construire des routes", "À acheter des esclaves pour les libérer", "À payer les soldats", "À nourrir les maîtres"], bonne: 1, explication: "« رِقَابًا يُعْتِقُهُمْ وَوَلَاؤُهُمْ لِلْمُسْلِمِينَ » (Mālik, par al-Mawwāq)." },
      { q: "Pouvait-on choisir un esclave infirme ?", choix: ["Oui, mais à moitié prix", "Non, il fallait la bonne santé", "Non, sauf s'il était jeune", "Oui, il avait même davantage besoin d'aide"], bonne: 3, explication: "« لِأَنَّهُ أَحْوَجُ إلَى الْإِعَانَةِ » (al-Kharashī)." },
      { q: "Que se passait-il si l'on achetait son propre père avec sa zakât ?", choix: ["Le père restait esclave", "On était quitte", "La zakât restait due", "On était quitte deux fois"], bonne: 2, explication: "« فَإِنْ اشْتَرَى بِزَكَاتِهِ مَنْ يُعْتَقُ عَلَيْهِ فَلَا يُجْزِيهِ » (al-Dasūqī)." },
      { q: "Mise en situation : autrefois, un homme libère l'un de ses propres esclaves et compte sa valeur comme zakât. Que dit l'avis le plus fort ?", choix: ["Cela suffit", "Il doit payer une amende", "Il doit le racheter d'abord", "Cela ne suffit pas"], bonne: 0, explication: "« وَيَكْفِي عِتْقُ مَا مَلَكَهُ بِغَيْرِ شِرَاءٍ مِنْهَا عَلَى الرَّاجِحِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "350" },
    alertes: [
      "Segment sans « ص » et sans commentaire dans Mawāhib : la fiche suit al-Dardīr et les témoins.",
      "Droit ancien : la fiche n'explique le texte que pour permettre de le lire.",
      "Texte : al-Dasūqī (21604/495) porte « عَنْ حَبِيبٍ عَنْ مَالِكٍ » ; lire « ابْنِ حَبِيبٍ », comme al-Mawwāq et ʿUlaysh (n° 1786).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 496 (Shamela 21604, page 495) ; témoins : al-Kharashī et al-ʿAdawī (91/571) ; al-Mawwāq (21611/938–939) ; ʿUlaysh (21614/610–611)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-13",
    kitab: "zak", bab: "01", fasl: "07", ordre: 13,
    titre: "Mais pas celui dont la libération est déjà engagée (droit ancien)",
    titre_ar: "لَا عَقْدَ حُرِّيَّةٍ فِيهِ",
    objectif: "Comprendre pourquoi certains esclaves ne pouvaient pas être libérés avec la zakât.",
    matn: "لَا عَقْدَ حُرِّيَّةٍ فِيهِ",
    regle_pratique: "Droit ancien. On ne donnait pas sa zakât en libérant un esclave dont la liberté était déjà engagée : celui qui rachetait la sienne par versements, ou celui que son maître avait promis de libérer à sa mort. S'il était libéré quand même, il restait libre, mais la zakât restait due.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "La zakât reste due ; la libération, elle, n'est pas annulée."
    },
    explication: "Donner la zakât, c'est donner quelque chose de neuf. Or certains esclaves avaient déjà un pied dans la liberté. Le مُكَاتَب (moukâtab) la rachetait par versements. Le مُدَبَّر (moudabbar) devait l'obtenir à la mort de son maître. La mère d'un enfant du maître aussi. En les libérant, le maître ne faisait qu'avancer ce qu'il devait déjà. Khalīl demande donc un esclave sans aucun lien de ce genre. Que faire si c'était déjà fait ? Mālik a changé d'avis. Il disait d'abord : on annule tout, l'esclave redevient ce qu'il était. Il a dit ensuite : on n'annule pas, mais la zakât n'est pas payée. La personne garde sa liberté.",
    aqwal: [
      { auteur: "Mālik, premier avis (par al-Ḥaṭṭāb)", avis: "Cela ne suffit pas, et la libération est annulée.", statut: "qawl" },
      { auteur: "Mālik, dernier avis (par al-Ḥaṭṭāb)", avis: "La libération n'est pas annulée, mais cela ne suffit pas.", statut: "non_precise" },
      { auteur: "Aṣbagh (par al-Mawwāq)", avis: "Le dernier avis de Mālik est que cela suffit.", statut: "qawl" },
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Il n'aime pas que l'on aide avec la zakât un esclave à finir ses versements.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « كَمُكَاتَبٍ وَمُدَبَّرٍ فَإِنْ فَعَلَ لَمْ يُجْزِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb trouve la phrase de Khalīl claire, et rapporte seulement les deux avis de Mālik d'après an-Nawādir."
    ],
    divergences: [
      "Quel est le dernier avis de Mālik ? An-Nawādir, suivi par al-Dasūqī et ʿUlaysh : cela ne suffit pas. Aṣbagh : cela suffit. Al-ʿAdawī pense que le premier rapport doit être retenu."
    ],
    exemple: "Autrefois, Hatim a promis à Yasir de le libérer à sa mort. L'année suivante, il doit vingt dinars de zakât. Il libère Yasir tout de suite, et compte cela comme sa zakât. Yasir est libre, et personne ne revient là-dessus. Mais Hatim doit encore ses vingt dinars.",
    erreurs_frequentes: [
      "Chercher une application de cette règle aujourd'hui.",
      "Croire que la libération est annulée : selon le dernier avis de Mālik, elle ne l'est pas."
    ],
    termes: [
      { ar: "مُكَاتَب", translit: "moukâtab", def: "Esclave qui avait convenu avec son maître de racheter sa liberté par versements." },
      { ar: "مُدَبَّر", translit: "moudabbar", def: "Esclave que son maître avait déclaré libre à sa mort." }
    ],
    quiz: [
      { q: "Pourquoi écarte-t-on l'esclave qui rachète déjà sa liberté ?", choix: ["Parce qu'il est trop cher", "Parce qu'il est trop âgé", "Parce que sa liberté est déjà engagée", "Parce qu'il est absent"], bonne: 2, explication: "« لَا يَجُوزُ لِلرَّجُلِ أَنْ يُعْتِقَ مِنْ زَكَاتِهِ مُكَاتَبَهُ وَلَا مُدَبَّرَهُ وَلَا أُمَّ وَلَدِهِ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Un maître l'a libéré quand même comme zakât. Que devient sa zakât ?", choix: ["Elle est payée", "Elle reste due", "Elle est reportée d'un an", "Elle est payée à moitié"], bonne: 1, explication: "« كَمُكَاتَبٍ وَمُدَبَّرٍ فَإِنْ فَعَلَ لَمْ يُجْزِهِ » (al-Dardīr)." },
      { q: "Et que devient l'homme libéré, selon le dernier avis de Mālik ?", choix: ["Il reste libre", "Il redevient esclave", "Il appartient au trésor public", "Il doit payer sa valeur"], bonne: 0, explication: "« بَلْ يَمْضِي عِتْقُهُ » (al-Dasūqī)." },
      { q: "Mise en situation : autrefois, un maître doit cinquante dinars de zakât. Il libère, à ce titre, un esclave qu'il avait promis de libérer à sa mort. Combien doit-il encore ?", choix: ["Vingt-cinq dinars", "Cinquante dinars", "Rien", "Dix dinars"], bonne: 1, explication: "« وَعَلَى قَوْلِ الْآخَرِ لَا يُرَدُّ وَلَا يُجْزِئُهُ » (an-Nawādir, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "350" },
    alertes: [
      "Droit ancien : la fiche n'explique le texte que pour permettre de le lire.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 496 (Shamela 21604, page 495) ; témoins : al-Kharashī et al-ʿAdawī (91/571) ; al-Mawwāq (21611/939) ; ʿUlaysh (21614/611)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-13b",
    kitab: "zak", bab: "01", fasl: "07", ordre: 13,
    titre: "Le lien de patronage de l'affranchi revient à l'ensemble des musulmans (droit ancien)",
    titre_ar: "وَوَلَاؤُهُ لِلْمُسْلِمِينَ",
    objectif: "Comprendre à qui revenait le lien de patronage d'un esclave libéré avec la zakât.",
    matn: "وَوَلَاؤُهُ لِلْمُسْلِمِينَ",
    regle_pratique: "Droit ancien. Quand un esclave était libéré avec l'argent de la zakât, le lien qui l'unissait d'ordinaire à celui qui l'avait libéré revenait à l'ensemble des musulmans. S'il mourait sans héritier, ses biens allaient au trésor public.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Libérer un esclave créait un lien durable, le وَلَاء (walâ'), que ʿUlaysh compare à un lien de famille. Son effet le plus visible touchait l'héritage : si l'affranchi mourait sans famille, celui qui l'avait libéré héritait de lui. Mais ici, qui a payé ? Pas vraiment le donateur : l'argent de la zakât n'est déjà plus à lui, il est aux musulmans. Le lien suit l'argent. L'héritage va donc au trésor public, et non à celui qui a mené l'opération. Peu importe qu'il l'ait dit ou qu'il se soit tu.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "L'autorité peut acheter des esclaves avec la zakât et les libérer ; leur lien revient aux musulmans. Chacun peut le faire aussi avec sa propre zakât.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لِأَنَّ الْمَالَ لَهُمْ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Autrefois, Nasr achète Jabir avec sa zakât et le libère. Quinze ans plus tard, Jabir meurt. Il laisse quarante dinars et aucun parent. Nasr ne reçoit rien : les quarante dinars vont au trésor public. Si Nasr l'avait libéré avec son propre argent, en dehors de la zakât, il aurait hérité de lui.",
    erreurs_frequentes: [
      "Chercher une application de cette règle aujourd'hui.",
      "Croire que le donateur garde un avantage sur la zakât qu'il a donnée."
    ],
    termes: [
      { ar: "وَلَاء", translit: "walâ'", def: "Lien de patronage entre un affranchi et celui qui l'a libéré ; il peut faire hériter." },
      { ar: "بَيْتُ الْمَالِ", translit: "baytou l-mâl", def: "Le trésor public de la communauté musulmane." }
    ],
    quiz: [
      { q: "À qui revient le lien de patronage d'un esclave libéré avec la zakât ?", choix: ["À celui qui a donné la zakât", "À personne", "À son ancien maître", "À l'ensemble des musulmans"], bonne: 3, explication: "« لِأَنَّ الْمَالَ لَهُمْ » (al-Dardīr)." },
      { q: "Cet affranchi meurt sans aucun héritier. Où vont ses biens ?", choix: ["À l'ancien maître", "À ses voisins", "Au trésor public", "Au donateur"], bonne: 2, explication: "« لِبَيْتِ الْمَالِ لَا لِمُعْتِقِهِ » (al-Dasūqī)." },
      { q: "À quoi ʿUlaysh compare-t-il ce lien ?", choix: ["À un lien de famille", "À un voyage", "À une dette", "À un contrat de vente"], bonne: 0, explication: "« الَّذِي هُوَ لُحْمَةٌ كَلُحْمَةِ النَّسَبِ » (ʿUlaysh)." },
      { q: "Mise en situation : autrefois, l'affranchi laisse une fille, qui n'hérite que de la moitié. Il n'a pas d'autre parent. Où va le reste ?", choix: ["Au donateur de la zakât", "Aux enfants du donateur", "À l'ancien maître", "Au trésor public"], bonne: 3, explication: "« لِبَيْتِ الْمَالِ لَا لِمُعْتِقِهِ » (al-Dasūqī), qui le dit aussi de ce que les héritiers laissent." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "350" },
    alertes: [
      "Segment sans « ص » et sans commentaire propre dans Mawāhib : la fiche suit al-Dardīr et les témoins.",
      "Droit ancien : la fiche n'explique le texte que pour permettre de le lire.",
      "La part de la fille, dans le quiz, est donnée comme une hypothèse ; les règles de l'héritage viennent dans un autre livre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 496 (Shamela 21604, page 495) ; témoins : al-Kharashī (91/571) ; al-Mawwāq (21611/938) ; ʿUlaysh (21614/611)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-14",
    kitab: "zak", bab: "01", fasl: "07", ordre: 14,
    titre: "Et si celui qui donne se réserve ce lien (droit ancien)",
    titre_ar: "وَإِنْ اشْتَرَطَهُ لَهُ",
    objectif: "Comprendre deux cas anciens : garder le lien pour soi, ou libérer en son propre nom.",
    matn: "وَإِنْ اشْتَرَطَهُ لَهُ",
    regle_pratique: "Droit ancien. Celui qui achetait un esclave avec sa zakât et le libérait au nom des musulmans était quitte, même s'il se réservait le lien de patronage : cette réserve ne valait rien. Mais s'il le libérait en son propre nom, il devait donner sa zakât une seconde fois.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Libéré au nom du donateur, l'esclave reste libre, mais la zakât reste due."
    },
    explication: "La phrase de Khalīl est brève : « et s'il se le réserve ». Se réserver quoi ? Al-Dardīr donne deux réponses. Première lecture : le وَلَاء (walâ'), le lien. Le donateur dit : « Tu es libre au nom des musulmans, mais le lien est pour moi. » Sa condition est nulle, et sa zakât est bonne. Seconde lecture : la libération elle-même. Il dit : « Tu es libre en mon nom. » Là, il a fait une bonne action pour son propre compte. Le lien est alors pour lui, puisqu'il revient à celui qui libère. Mais il ne peut pas gagner ce lien et se dire en même temps quitte de sa zakât. Un mot change tout : au nom de qui ?",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "« Libre au nom des musulmans, et le lien est pour moi » : la condition est nulle, la zakât est bonne.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "« Libre en mon nom » : cela ne suffit pas ; il donne sa zakât une seconde fois, car le lien est pour lui.", statut: "mashhur" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Cela suffit ; sa condition est nulle, et le lien est aux musulmans.", statut: "qawl" }
    ],
    muatamad: "Confirmé pour les deux cas. Le lien réservé : « فَشَرْطُهُ بَاطِلٌ وَعِتْقُهُ عَنْ الزَّكَاةِ صَحِيحٌ وَالْوَلَاءُ لَهُمْ ». La libération en son propre nom : « فَلَا يُجْزِئُهُ الْعِتْقُ عَنْ زَكَاتِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Lakhmī distingue un troisième cas : l'esclave que le donateur possédait déjà. S'il dit « libre en mon nom, et le lien est aux musulmans », cela ne suffit pas, sans désaccord (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Ḥaṭṭāb lit la phrase dans le second sens : la libération est valable, mais ne suffit pas pour la zakât. Al-Dardīr expose les deux lectures.",
      "« Libre en mon nom, et le lien est aux musulmans » : Ibn al-Qāsim refuse ; Ashhab accepte, et al-Lakhmī le préfère (al-Ḥaṭṭāb)."
    ],
    exemple: "Autrefois, Salman achète deux hommes avec sa zakât. Au premier, il dit : « Tu es libre au nom des musulmans, mais ton lien est à moi. » Le lien ne sera pas à lui, et la zakât est bonne. Au second, il dit : « Tu es libre en mon nom. » Cet homme est libre, mais Salman doit donner cette part de zakât de nouveau.",
    erreurs_frequentes: [
      "Chercher une application de cette règle aujourd'hui.",
      "Confondre les deux cas : se réserver le lien, et libérer en son propre nom."
    ],
    termes: [
      { ar: "وَلَاء", translit: "walâ'", def: "Lien de patronage entre un affranchi et celui qui l'a libéré ; il peut faire hériter." },
      { ar: "عِتْق", translit: "ʿitq", def: "Affranchissement d'un esclave." }
    ],
    quiz: [
      { q: "« Tu es libre au nom des musulmans, mais ton lien est à moi. » Que vaut cette réserve ?", choix: ["Rien, et la zakât est bonne", "Elle annule la libération", "Elle vaut pour la moitié", "Elle vaut, et la zakât est bonne"], bonne: 0, explication: "« كَانَ وَلَاؤُهَا لِلْمُسْلِمِينَ وَشَرْطُهُ بَاطِلٌ وَهُوَ مُجْزِئٌ عَنْهُ » (al-Lakhmī, par al-Ḥaṭṭāb)." },
      { q: "« Tu es libre en mon nom. » Que devient la zakât, selon Ibn al-Qāsim ?", choix: ["Elle est payée à moitié", "Elle passe à l'année suivante", "Elle est payée", "Il doit la donner une seconde fois"], bonne: 3, explication: "« وَعَلَيْهِ الزَّكَاةُ ثَانِيَةً لِأَنَّ الْوَلَاءَ لَهُ » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Dans ce second cas, l'esclave est-il libre ?", choix: ["Oui", "Seulement s'il paie sa valeur", "Seulement à la mort du donateur", "Non"], bonne: 0, explication: "« وَلَكِنَّهُ يَمْضِي وَالْوَلَاءُ لَهُ » (al-Dardīr)." },
      { q: "Mise en situation : autrefois, un homme libère un esclave « en son propre nom » et pense avoir payé sa zakât. Quel savant lui donne raison ?", choix: ["Al-Dardīr", "Khalīl", "Ashhab", "Ibn al-Qāsim"], bonne: 2, explication: "« وَقَالَ أَشْهَبُ يَجْزِيهِ عَنْهَا فِيهِمَا » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "350" },
    alertes: [
      "Droit ancien : la fiche n'explique le texte que pour permettre de le lire.",
      "Texte : dans les mots d'al-Lakhmī, al-Mawwāq (21611/939) porte « حُرَّةٌ عَلَى الْمُسْلِمِينَ » ; lire « عَنْ الْمُسْلِمِينَ », « au nom des musulmans », comme Mawāhib (n° 1787).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 496 (Shamela 21604, page 495) ; témoins : al-Kharashī et al-ʿAdawī (91/571–572) ; al-Mawwāq (21611/938–939) ; ʿUlaysh (21614/611)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-15",
    kitab: "zak", bab: "01", fasl: "07", ordre: 15,
    titre: "Racheter un prisonnier avec sa zakât ne suffit pas pour s'en acquitter",
    titre_ar: "أَوْ فَكَّ أَسِيرًا لَمْ يُجْزِهِ",
    objectif: "Savoir ce que la zakât ne peut pas financer, même pour une bonne cause.",
    matn: "أَوْ فَكَّ أَسِيرًا لَمْ يُجْزِهِ",
    regle_pratique: "Payer la rançon d'un prisonnier avec ta zakât est une bonne action, mais ta zakât reste due. Il en va de même si tu l'emploies à construire une mosquée ou à acheter un linceul. En revanche, un prisonnier libéré contre une dette peut recevoir la zakât, comme endetté.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La zakât reste due ; la libération du prisonnier, elle, reste acquise."
    },
    explication: "Quoi de plus noble que de faire libérer un prisonnier, أَسِير (asîr) ? Pourtant, l'avis répandu refuse d'y employer la zakât. Le Coran a nommé huit catégories, et celle des esclaves à libérer ne comprend pas le prisonnier de guerre. Ibn Ḥabīb proteste : il a plus de droits encore que l'esclave de chez nous ! Son avis n'a pas été retenu. L'école ouvre pourtant une porte. Si l'ennemi libère cet homme contre une promesse de payer, il a maintenant une dette : il est donc de la sixième catégorie, et tous lui donnent. Al-Ḥaṭṭāb profite de ce passage pour rappeler deux autres emplois refusés : le linceul d'un mort, et la construction d'une mosquée. Pour ces belles causes, il y a l'aumône ordinaire.",
    aqwal: [
      { auteur: "Aṣbagh ; al-Mudawwana, selon Ibn ʿArafa (par al-Mawwāq)", avis: "On ne rachète pas un prisonnier avec la zakât ; si on l'a fait, cela ne suffit pas.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb et Ibn ʿAbd al-Ḥakam (par al-Ḥaṭṭāb)", avis: "Cela suffit ; le prisonnier y a même plus droit que les esclaves.", statut: "qawl" },
      { auteur: "Ibn Ḥārith (par al-Ḥaṭṭāb)", avis: "S'il est libéré contre une dette, on lui donne, d'un commun accord, car il est endetté.", statut: "non_precise" },
      { auteur: "Ibn al-Ḥājib (par al-Ḥaṭṭāb)", avis: "La zakât ne sert ni au linceul d'un mort ni à construire une mosquée.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لَمْ يُجْزِهِ », « أَيْ وَالْفَكُّ مَاضٍ كَالْعِتْقِ » (al-Dasūqī) : cela ne suffit pas, mais la libération reste acquise.",
    tarjih_hattab: "Un prisonnier libéré contre une dette est encore dans le pays ennemi : on peut lui donner là-bas aussi, car il est endetté : « وَالظَّاهِرُ أَنَّهُ إذَا أُطْلِقَ فِي بِلَادِ الْكُفَّارِ … ».",
    tanbihat: [
      "On ne donne pas la zakât au juge, à l'imam d'une mosquée ou au savant, car le trésor public les paie. Si ce salaire s'arrête, cette raison tombe, et l'on peut leur donner (al-Ḥaṭṭāb, d'après Ibn Farḥūn)."
    ],
    divergences: [
      "Un homme met sa zakât de côté, puis il est fait prisonnier. Peut-il se racheter avec ? Oui, selon ash-Shāmil et Ibn Yūnus, cités par al-Ḥaṭṭāb. Non, selon al-Dasūqī et ʿUlaysh : cela suit l'avis d'Ibn ʿAbd al-Ḥakam, et non celui de l'école."
    ],
    exemple: "Une collecte est lancée pour réparer le toit de la mosquée. Yasmine veut y mettre ses 400 euros de zakât. On lui explique que cela ne la rendrait pas quitte. Elle donne donc 50 euros pour le toit, en aumône ordinaire, et ses 400 euros de zakât à une famille pauvre du quartier.",
    erreurs_frequentes: [
      "Mettre sa zakât dans la construction d'une mosquée et se croire quitte.",
      "Croire que toute bonne cause peut recevoir la zakât.",
      "Refuser la zakât à un ancien prisonnier qui doit encore sa rançon."
    ],
    termes: [
      { ar: "أَسِير", translit: "asîr", def: "Prisonnier, retenu par l'ennemi." }
    ],
    quiz: [
      { q: "Tu paies la rançon d'un prisonnier avec ta zakât. Que dit l'avis répandu ?", choix: ["Ta zakât reste due", "Ta zakât compte double", "Le prisonnier doit revenir", "Ta zakât est payée"], bonne: 0, explication: "« الْمَشْهُورُ أَنَّهُ لَا يُجْزِئُ » (Ibn Bashīr, par al-Mawwāq)." },
      { q: "Peut-on employer sa zakât à construire une mosquée ?", choix: ["Oui", "Non", "Oui, si les pauvres y prient", "Oui, si elle est petite"], bonne: 1, explication: "« وَلَا تُصْرَفُ فِي كَفَنِ مَيِّتٍ وَلَا بِنَاءِ مَسْجِدٍ » (Ibn al-Ḥājib, par al-Ḥaṭṭāb)." },
      { q: "Un prisonnier est rentré, mais il a promis de payer sa rançon et n'a rien. Peut-on lui donner la zakât ?", choix: ["Oui, comme endetté", "Non, jamais", "Oui, comme collecteur", "Seulement après une année"], bonne: 0, explication: "« لَوْ أُطْلِقَ أَسِيرٌ بِفِدَاءِ دَيْنٍ عَلَيْهِ أُعْطِيَ اتِّفَاقًا؛ لِأَنَّهُ غَارِمٌ » (Ibn Ḥārith, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : un voisin est mort et sa famille n'a pas de quoi acheter le linceul. Tu veux aider. Que fais-tu ?", choix: ["Tu ne peux rien faire", "Tu paies avec ta zakât, et tu es quitte", "Tu donnes une aumône ordinaire, sans la compter comme zakât", "Tu attends la fin de l'année"], bonne: 2, explication: "« لِأَنَّ الْمَيِّتَ لَا يُوصَفُ بِالْفَقْرِ وَلَا بِالْغِنَى » (Ibn Farḥūn, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "350-351" },
    alertes: [
      "Les textes parlent des prisonniers de guerre d'autrefois.",
      "Le conseil de faire une aumône ordinaire est une précision de notre part : les textes lus disent seulement que la zakât ne sert pas à ces emplois.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 496 (Shamela 21604, page 495) ; témoins : al-Kharashī (91/571–572) ; al-Mawwāq (21611/939) ; ʿUlaysh (21614/611–612)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-301 */
  /* Unité 302 — zak-01-07-15b à -17b : l'endetté, ses conditions, le combattant et son équipement */
  {
    id: "zak-01-07-15b",
    kitab: "zak", bab: "01", fasl: "07", ordre: 15,
    titre: "La personne endettée, même si elle est morte",
    titre_ar: "وَمَدِينٌ وَلَوْ مَاتَ",
    objectif: "Savoir si la zakât peut servir à payer les dettes de quelqu'un.",
    matn: "وَمَدِينٌ وَلَوْ مَاتَ",
    regle_pratique: "Sixième catégorie : la personne endettée qui ne peut pas payer ce qu'elle doit. Tu peux lui donner ta zakât pour régler sa dette. Tu peux même régler ainsi la dette d'une personne morte. Les fiches 16 à 16c posent les conditions.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le Coran nomme cette personne le غَارِم (ghârim). Ce n'est pas tout à fait le pauvre. Quelqu'un peut avoir un toit, un métier, de quoi manger, et une dette qui l'écrase. On l'aide pour sa dette, et seulement à hauteur de ce qu'il doit. S'il est pauvre en plus, il reçoit aux deux titres (fiche 12). Et si la mort survient avant le remboursement ? Certains disaient : c'est au trésor public de payer, pas à la zakât. Khalīl répond « même s'il est mort ». Un argument touche juste : un vivant peut encore gagner de quoi rembourser ; un mort, non. Certains en concluent que sa dette doit passer la première.",
    aqwal: [
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "L'endetté est celui dont les biens sont pris par sa dette ; s'il n'a rien du tout, il est endetté et pauvre, et reçoit aux deux titres.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb et Muḥammad (par al-Mawwāq)", avis: "Ils divergent sur la dette d'un mort : l'un l'accepte, l'autre non.", statut: "qawl" },
      { auteur: "Certains savants (par al-Dasūqī et al-Kharashī)", avis: "La dette d'un mort passe avant celle d'un vivant, car on n'espère plus qu'elle soit payée.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَيُوَفَّى دَيْنُهُ مِنْهَا » (al-Dardīr) : on règle avec la zakât la dette du mort.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Un descendant de Hāshim endetté : al-Dardīr, al-Dasūqī et ʿUlaysh refusent de lui donner la zakât. Al-ʿAdawī rapporte l'avis de Shabrakhītī, qui accepte : la dette humilie plus que la zakât. Pour celui qui est dans le besoin et privé de sa part, voir la fiche 04."
    ],
    exemple: "Le père de Lina est mort en laissant 3 000 euros de dette et aucun bien. Lina ne peut pas payer. Son oncle doit 1 000 euros de zakât. Il les verse à ceux à qui le mort devait de l'argent. La dette tombe à 2 000 euros, et l'oncle est quitte.",
    erreurs_frequentes: [
      "Croire que seule une personne sans rien peut recevoir pour ses dettes.",
      "Croire que la dette d'un mort ne peut plus être aidée."
    ],
    termes: [
      { ar: "غَارِم", translit: "ghârim", def: "Endetté qui ne peut pas payer : la sixième catégorie de ceux qui reçoivent la zakât." },
      { ar: "مَدِين", translit: "madîn", def: "Endetté : celui qui doit une somme ou un bien à quelqu'un." }
    ],
    quiz: [
      { q: "Karima a un logement et un travail, mais une dette qu'elle ne peut pas payer. Peut-elle recevoir la zakât ?", choix: ["Oui, mais seulement comme pauvre", "Non, puisqu'elle travaille", "Non, puisqu'elle a un logement", "Oui, comme endettée"], bonne: 3, explication: "« يُعْطَى مِنْهَا مَا يُوَفِّي بِهِ دَيْنَهُ » (al-Dardīr)." },
      { q: "Une personne est morte endettée. Peut-on régler sa dette avec la zakât, selon l'avis retenu ?", choix: ["Oui", "Oui, la moitié", "Non", "Seulement pour un savant"], bonne: 0, explication: "« فَيُوَفَّى دَيْنُهُ مِنْهَا » (al-Dardīr)." },
      { q: "Pourquoi certains font-ils passer la dette du mort en premier ?", choix: ["Parce qu'elle est toujours plus grande", "Parce qu'il ne pourra plus jamais la payer", "Parce que sa famille est riche", "Parce que le juge l'exige"], bonne: 1, explication: "« لِأَنَّهُ لَا يُرْجَى قَضَاؤُهُ بِخِلَافِ دَيْنِ الْحَيِّ » (al-Dasūqī)." },
      { q: "Mise en situation : ton voisin n'a ni biens, ni revenu, et il a une dette. À quel titre peut-il recevoir ?", choix: ["Comme voyageur", "À aucun titre", "Comme endetté seulement", "Comme endetté et comme pauvre"], bonne: 3, explication: "« وَإِلَّا فَهُوَ غَارِمٌ فَقِيرٌ يُعْطَى بِالْوَصْفَيْنِ » (Ibn Yūnus, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "350-351" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : la fiche suit al-Dardīr et les témoins.",
      "Al-Mawwāq (21611/940) ne précise pas lequel, d'Ibn Ḥabīb ou de Muḥammad, accepte de régler la dette du mort.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 496 (Shamela 21604, page 495) ; témoins : al-Kharashī et al-ʿAdawī (91/572) ; al-Mawwāq (21611/939–940) ; ʿUlaysh (21614/612)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-16",
    kitab: "zak", bab: "01", fasl: "07", ordre: 16,
    titre: "Pour une dette de celles qui peuvent mener en prison",
    titre_ar: "يُحْبَسُ فِيهِ",
    objectif: "Savoir quelles dettes la zakât peut régler.",
    matn: "يُحْبَسُ فِيهِ",
    regle_pratique: "La zakât règle les dettes envers des personnes : un prêt, un achat, un loyer. Elle ne règle pas ce que l'on doit à Dieu, comme une zakât en retard ou une expiation.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "On ne donne pas la zakât pour régler une zakât en retard ou une expiation."
    },
    explication: "Khalīl donne un repère de son époque : une dette « pour laquelle on emprisonne ». Un juge pouvait enfermer celui qui refusait de payer son créancier. Personne n'allait en prison pour une كَفَّارَة (kaffâra), une expiation oubliée. Le repère sépare donc deux genres de dettes : celles que l'on doit aux gens, et celles que l'on doit à Dieu. Seules les premières comptent ici. Faut-il que la personne soit vraiment menacée de prison ? Non, précise al-Dardīr : c'est le genre de la dette qui compte. Un père qui doit de l'argent à son fils n'est pas emprisonné pour cela, par respect. Celui qui n'a rien ne l'est pas non plus. Tous deux peuvent quand même recevoir la zakât.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "La dette doit être due à une personne, et de celles pour lesquelles on emprisonne.", statut: "non_precise" },
      { auteur: "Al-Bisāṭī (par al-Ḥaṭṭāb)", avis: "Celui qui doit de l'argent à son fils ne recevrait rien, si l'on suit ceux qui n'emprisonnent pas un père.", statut: "qawl" }
    ],
    muatamad: "Confirmé : c'est le genre de dette qui compte, « وَخَرَجَ دَيْنُ الْكَفَّارَاتِ وَالزَّكَاةِ » (al-Dardīr).",
    tarjih_hattab: "Un homme à qui un pouvoir injuste réclame de l'argent sous la menace compte parmi les endettés : « وَالظَّاهِرُ أَنَّهُ غَارِمٌ ».",
    tanbihat: [
      "Al-Ḥaṭṭāb relève une difficulté : ash-Shāmil dit que l'on emprisonne celui qui refuse la zakât et cache ses biens. La zakât serait donc, elle aussi, une dette « pour laquelle on emprisonne »."
    ],
    divergences: [
      "Le père qui doit de l'argent à son fils : il reçoit la zakât, c'est l'avis retenu (al-Dasūqī, al-ʿAdawī). Al-Fīshī dit le contraire."
    ],
    exemple: "Mounir doit 600 euros à son garagiste et 200 euros de zakât qu'il n'a pas donnés l'an dernier. Il n'a rien pour payer. Sa sœur peut lui donner sa zakât pour les 600 euros du garagiste. Pour les 200 euros de zakât en retard, elle ne le peut pas : il les donnera quand il pourra.",
    erreurs_frequentes: [
      "Payer la zakât en retard de quelqu'un avec sa propre zakât.",
      "Croire que la personne doit être réellement menacée de prison."
    ],
    termes: [
      { ar: "كَفَّارَة", translit: "kaffâra", def: "Expiation : acte imposé pour réparer certaines fautes, comme nourrir des pauvres ou jeûner." },
      { ar: "غَارِم", translit: "ghârim", def: "Endetté qui ne peut pas payer : la sixième catégorie de ceux qui reçoivent la zakât." }
    ],
    quiz: [
      { q: "Quelles dettes la zakât peut-elle régler ?", choix: ["Toutes les dettes sans distinction", "Aucune dette", "Celles que l'on doit à des personnes", "Celles que l'on doit à Dieu"], bonne: 2, explication: "« بِشَرْطِ أَنْ يَكُونَ الدَّيْنُ لِآدَمِيٍّ وَمِمَّا يُحْبَسُ فِيهِ » (al-Lakhmī, par al-Mawwāq)." },
      { q: "Un homme pauvre doit une expiation. Peux-tu la régler avec ta zakât, à titre de dette ?", choix: ["Oui", "Non", "Oui, la moitié", "Oui, s'il te le demande"], bonne: 1, explication: "« وَخَرَجَ دَيْنُ الْكَفَّارَاتِ وَالزَّكَاةِ » (al-Dardīr)." },
      { q: "Un père doit de l'argent à son fils. Peut-il recevoir la zakât pour le rembourser, selon l'avis retenu ?", choix: ["Non, c'est son fils", "Oui, si le fils est mineur", "Non, sauf s'il est mort", "Oui"], bonne: 3, explication: "« فَيَدْخُلُ دَيْنُ الْوَلَدِ عَلَى وَالِدِهِ وَالدَّيْنُ عَلَى الْمُعْسِرِ » (al-Dardīr)." },
      { q: "Mise en situation : autrefois, un gouverneur injuste exige d'un marchand une somme qu'il n'a pas, et le maltraite. Que pense al-Ḥaṭṭāb ?", choix: ["Qu'il doit s'enfuir", "Qu'il n'a droit à rien", "Qu'il compte parmi les endettés", "Qu'il doit d'abord une année de zakât"], bonne: 2, explication: "« وَالظَّاهِرُ أَنَّهُ غَارِمٌ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "351" },
    alertes: [
      "La prison pour dette est un usage ancien ; ici, elle sert seulement à reconnaître le genre de dette.",
      "Texte : al-Mawwāq (21611/939) porte « وَدَيْنُ الْكَفَّارَةِ الزَّكَاةُ » ; lire « كَالزَّكَاةِ », « la dette d'expiation est comme la zakât », d'après le sens et al-Dardīr (n° 1788).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 496–497 (Shamela 21604, pages 495–496) ; témoins : al-Kharashī et al-ʿAdawī (91/572) ; al-Mawwāq (21611/939–940) ; ʿUlaysh (21614/612)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-16b",
    kitab: "zak", bab: "01", fasl: "07", ordre: 16,
    titre: "Mais non pour une dette faite dans le péché ou pour toucher la zakât, sauf s'il se repent",
    titre_ar: "لَا فِي فَسَادٍ وَلَا لِأَخْذِهَا إلَّا أَنْ يَتُوبَ عَلَى الْأَحْسَنِ",
    objectif: "Savoir quand la cause de la dette empêche de recevoir la zakât.",
    matn: "لَا فِي فَسَادٍ وَلَا لِأَخْذِهَا إلَّا أَنْ يَتُوبَ عَلَى الْأَحْسَنِ",
    regle_pratique: "On ne donne pas la zakât à celui qui s'est endetté pour un péché, comme le jeu ou l'alcool, ni à celui qui avait de quoi vivre et s'est endetté exprès pour la toucher. S'il s'en repent, on peut lui donner.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sans repentir, on ne lui donne pas la zakât pour cette dette."
    },
    explication: "Deux dettes ferment la porte. La première : l'argent est parti au jeu ou en alcool. L'aider, ce serait payer la prochaine partie. La seconde est plus rusée. Un homme a de quoi vivre. Il emprunte, dépense sans compter, puis tend la main : « Je suis endetté ! » Al-Dardīr appelle cela une intention blâmable. Mais ne confonds pas avec le pauvre qui emprunte pour manger et compte sur la zakât pour rembourser : celui-là n'a rien fait de mal, et on lui donne. La porte se rouvre par la تَوْبَة (tawba), le repentir. L'avis « le meilleur », dit Khalīl, est de lui donner alors.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Endetté pour un péché et sans repentir : il ne reçoit rien, d'un commun accord. Après le repentir, deux avis.", statut: "non_precise" },
      { auteur: "Muḥammad ibn ʿAbd al-Ḥakam (par al-Mawwāq)", avis: "Quand sa conduite est devenue bonne, on lui donne.", statut: "rajih" },
      { auteur: "Avis rapporté par Ibn Bashīr (par al-Mawwāq)", avis: "On ne lui donne pas, même après.", statut: "qawl" }
    ],
    muatamad: "Confirmé : après le repentir, « عَمَّا ذَكَرَ مِنْ الْفَسَادِ وَالْقَصْدِ الذَّمِيمِ فَإِنَّهُ يُعْطَى » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Le repentir rouvre-t-il aussi la porte à celui qui s'est endetté pour toucher la zakât ? Bahrām et al-Kharashī ne l'appliquent qu'au péché. Al-Dardīr et ʿUlaysh l'appliquent aux deux ; al-ʿAdawī, cité par al-Dasūqī, juge cela plus clair."
    ],
    exemple: "Fouad a perdu 2 000 euros au jeu et les doit à un ami. Il joue encore : on ne lui donne pas la zakât pour cette dette. Un an plus tard, il a cessé, il regrette, et tout le monde le voit. On peut alors l'aider. Sa voisine Samia, elle, a emprunté pour nourrir ses enfants : on peut l'aider dès maintenant.",
    erreurs_frequentes: [
      "Fermer la porte pour toujours à celui qui s'est repenti.",
      "Traiter comme un tricheur le pauvre qui emprunte pour vivre, en espérant la zakât."
    ],
    termes: [
      { ar: "تَوْبَة", translit: "tawba", def: "Repentir : regretter la faute parce qu'elle est un mal, la cesser et décider de ne plus y revenir." },
      { ar: "غَارِم", translit: "ghârim", def: "Endetté qui ne peut pas payer : la sixième catégorie de ceux qui reçoivent la zakât." }
    ],
    quiz: [
      { q: "Un homme s'est endetté au jeu et continue de jouer. Lui donne-t-on la zakât pour cette dette ?", choix: ["Non", "Oui, s'il est jeune", "Oui, tout de suite", "Oui, la moitié"], bonne: 0, explication: "« كَشُرْبِ خَمْرٍ وَقِمَارٍ » (al-Dardīr)." },
      { q: "Il cesse et se repent. Que dit l'avis retenu ?", choix: ["On ne donne qu'à sa famille", "On peut lui donner", "On attend dix ans", "On ne lui donne plus jamais"], bonne: 1, explication: "« إذَا حَسُنَتْ حَالَةُ مَنْ تَدَايَنَ فِي فَسَادٍ أُعْطِيَ مِنْ الزَّكَاةِ » (Muḥammad ibn ʿAbd al-Ḥakam, par al-Mawwāq)." },
      { q: "Une femme pauvre emprunte pour manger, en comptant sur la zakât pour rembourser. Peut-on lui donner ?", choix: ["Oui, son intention est bonne", "Non, sauf si elle se repent", "Non, c'est une ruse", "Oui, mais une année plus tard"], bonne: 0, explication: "« بِخِلَافِ فَقِيرٍ تَدَايَنَ لِلضَّرُورَةِ نَاوِيًا الْأَخْذَ مِنْهَا فَإِنَّهُ يُعْطَى مِنْهَا لِحُسْنِ قَصْدِهِ » (al-Dardīr)." },
      { q: "Mise en situation : Rayan a de quoi vivre. Il emprunte pour des vacances de luxe, en pensant : « La zakât paiera. » Que fais-tu ?", choix: ["Tu règles la moitié de sa dette", "Tu ne lui donnes pas ta zakât pour cette dette", "Tu règles toute sa dette", "Tu lui prêtes ta zakât"], bonne: 1, explication: "« وَتَوَسَّعَ فِي الْإِنْفَاقِ بِالدَّيْنِ لِأَجْلِ أَنْ يَأْخُذَ مِنْهَا » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "351" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : la fiche suit al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 497 (Shamela 21604, page 496) ; témoins : al-Kharashī et al-ʿAdawī (91/572) ; al-Mawwāq (21611/939–940) ; ʿUlaysh (21614/612–613)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-16c",
    kitab: "zak", bab: "01", fasl: "07", ordre: 16,
    titre: "Une fois comptés l'argent qu'il a en main et la part de ses biens dont il peut se passer",
    titre_ar: "إنْ أَعْطَى مَا بِيَدِهِ مِنْ عَيْنٍ وَفَضْلِ غَيْرِهَا",
    objectif: "Savoir calculer ce que l'on peut donner à une personne endettée.",
    matn: "إنْ أَعْطَى مَا بِيَدِهِ مِنْ عَيْنٍ وَفَضْلِ غَيْرِهَا",
    regle_pratique: "Avant d'aider une personne endettée, compte ce qu'elle peut payer elle-même : son argent, et la part de ses biens dont elle peut se passer. La zakât règle seulement ce qui reste. Si ses biens suffisent à tout payer, elle ne reçoit rien comme endettée.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Tant que ses biens suffisent à payer la dette, elle ne reçoit rien à ce titre."
    },
    explication: "Quelqu'un doit quarante dinars, et en a vingt dans son coffre. Peut-il garder ses vingt dinars et demander quarante ? Non. Ses vingt dinars vont d'abord à la dette, et la zakât règle les vingt autres. Khalīl ajoute le « surplus » du reste. Une maison qui vaut cinquante, alors qu'une maison à trente suffirait : la différence, vingt, compte aussi. On ne lui prend pas son toit ; on compte ce qui dépasse. Faut-il attendre qu'il ait vraiment payé et vendu ? Al-Dardīr répond que non : un calcul suffit. On se demande ce qu'il resterait s'il avait tout donné, et c'est ce reste que l'on règle.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Il a mille, il doit deux mille, et une maison et un serviteur sans surplus : il verse ses mille à sa dette ; pour les mille qui restent, il reçoit.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Kharashī)", avis: "Si le surplus règle toute la dette, il n'est plus endetté ; il peut être pauvre.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « بَلْ الْمَدَارُ عَلَى إعْطَائِهِ مِنْهَا مَا بَقِيَ عَلَيْهِ عَلَى تَقْدِيرِ إعْطَاءِ مَا بِيَدِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Quelle maison lui laisse-t-on ? Celle qui convient à sa condition, dit al-Kharashī. Une maison simplement habitable, répondent al-Dardīr et al-ʿAdawī.",
      "Ailleurs, l'école fait vendre la maison de celui qui ne peut plus payer, et il devient locataire. Al-Dasūqī signale l'écart : la règle d'ici viserait celui que cela mettrait en danger."
    ],
    exemple: "Selma doit 5 000 euros. Elle a 1 500 euros sur son compte et une moto de collection, dont elle peut se passer, qui en vaut 2 000. Elle peut donc payer 3 500 euros. La zakât peut régler les 1 500 euros qui restent. Son logement, modeste, n'entre pas dans le compte.",
    erreurs_frequentes: [
      "Régler toute la dette de quelqu'un sans regarder ce qu'il peut payer lui-même.",
      "Exiger d'une personne endettée qu'elle vende le logement modeste où elle vit."
    ],
    termes: [
      { ar: "عَيْن", translit: "ʿayn", def: "Ici, l'or et l'argent, par opposition aux objets et aux marchandises." },
      { ar: "غَارِم", translit: "ghârim", def: "Endetté qui ne peut pas payer : la sixième catégorie de ceux qui reçoivent la zakât." }
    ],
    quiz: [
      { q: "Un homme doit quarante dinars et en possède vingt. Combien la zakât peut-elle régler ?", choix: ["Dix dinars", "Quarante dinars", "Vingt dinars", "Rien"], bonne: 2, explication: "« فَإِنَّهُ لَا يُعْطَى شَيْئًا مِنْ الزَّكَاةِ إلَّا بَعْدَ إعْطَاءِ الْعِشْرِينَ الَّتِي بِيَدِهِ لِلْغُرَمَاءِ » (al-Kharashī)." },
      { q: "Une personne doit trente dinars. Elle habite une maison qui en vaut cent, alors qu'une maison à soixante lui suffirait. Que reçoit-elle comme endettée ?", choix: ["Rien : le surplus couvre la dette", "Dix dinars", "Soixante dinars", "Trente dinars"], bonne: 0, explication: "« إذْ لَمْ يَبْقَ عَلَيْهِ شَيْءٌ مِنْ الدَّيْنِ » (al-Kharashī)." },
      { q: "Doit-elle avoir réellement tout versé avant de recevoir ?", choix: ["Oui, sauf en voyage", "Non, un calcul suffit", "Oui, devant un juge", "Oui, depuis une année"], bonne: 1, explication: "« عَلَى تَقْدِيرِ إعْطَاءِ مَا بِيَدِهِ » (al-Dardīr)." },
      { q: "Mise en situation : Amin doit 900 euros. Il en a 300, et des objets inutiles qui en valent 200. Combien peux-tu régler avec ta zakât ?", choix: ["600 euros", "700 euros", "900 euros", "400 euros"], bonne: 3, explication: "« إلَّا أَنْ يُؤَدِّيَ الْأَلْفَ فِي دَيْنِهِ فَيَتَبَقَّى عَلَيْهِ أَلْفٌ فَحِينَئِذٍ يُعْطَى » (al-Mudawwana, par al-Mawwāq) ; ici, 900 − 300 − 200 = 400." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "351" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : la fiche suit al-Dardīr et les témoins.",
      "Al-Dardīr porte « إنْ أُعْطِيَ » ; le titre arabe suit les autres textes (n° 1762).",
      "Les sommes en euros des exemples sont une illustration de notre part.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 497 (Shamela 21604, page 496) ; témoins : al-Kharashī et al-ʿAdawī (91/572) ; al-Mawwāq (21611/940) ; ʿUlaysh (21614/613)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-16d",
    kitab: "zak", bab: "01", fasl: "07", ordre: 16,
    titre: "Le combattant",
    titre_ar: "وَمُجَاهِدٌ",
    objectif: "Connaître la septième catégorie, celle du combattant, telle que l'école l'entendait.",
    matn: "وَمُجَاهِدٌ",
    regle_pratique: "Règle ancienne, liée aux armées de l'autorité. Septième catégorie : celui qui part combattre dans l'armée des musulmans, ou qui garde une frontière menacée, recevait une part de la zakât.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le Coran parle de dépenser « dans le chemin de Dieu ». L'école y lit l'armée envoyée par l'autorité, et ceux qui gardaient les frontières : c'est le رِبَاط (ribât). Qui pouvait recevoir cette part ? Celui à qui ce devoir s'adressait : un homme musulman, libre, adulte et capable, et qui ne descende pas de Hāshim. Il fallait aussi qu'il soit réellement engagé, en route ou sur place. Et celui qui a seulement pris la décision de partir ? Les commentateurs en discutent. On craignait une chose toute simple : que l'homme prenne l'argent et reste chez lui. La fiche 19 dit ce que l'on faisait alors.",
    aqwal: [
      { auteur: "Abū ʿUmar (par al-Mawwāq)", avis: "« Dans le chemin de Dieu » désigne l'armée et la garde des frontières.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par ʿUlaysh)", avis: "On donne aussi à celui qui a décidé de partir.", statut: "non_precise" },
      { auteur: "ʿAbd al-Bāqī (par al-Dasūqī)", avis: "On ne donne qu'à celui qui est déjà en route ou sur place.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « أَيْ الْمُتَلَبِّسُ بِهِ إنْ كَانَ مِمَّنْ يَجِبُ عَلَيْهِ » (al-Dardīr) : celui qui y est engagé, et à qui ce devoir s'adresse.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Celui qui a seulement décidé de partir : ʿAbd al-Bāqī refuse ; al-Bunānī et ʿUlaysh acceptent, d'après Ibn ʿArafa."
    ],
    exemple: "Autrefois, Hamid part avec l'armée du gouverneur garder un fort sur la côte. Il laisse son champ pour six mois. On lui donne une part de la zakât. Son voisin Jalal dit qu'il partira « peut-être au printemps » : on ne lui donne rien pour l'instant.",
    erreurs_frequentes: [
      "Chercher dans cette règle une application aux conflits d'aujourd'hui.",
      "Donner à cette catégorie un sens que les textes ne lui donnent pas."
    ],
    termes: [
      { ar: "رِبَاط", translit: "ribât", def: "Garde d'une frontière exposée, dans les armées d'autrefois." }
    ],
    quiz: [
      { q: "Qui l'école lit-elle derrière les mots « dans le chemin de Dieu » ?", choix: ["Tous les voyageurs", "Les marchands", "L'armée de l'autorité et ceux qui gardaient les frontières", "Les constructeurs de routes"], bonne: 2, explication: "« وَذَلِكَ الْجِهَادُ وَالرِّبَاطُ » (Abū ʿUmar, par al-Mawwāq)." },
      { q: "Celui qui garde une frontière est-il compris ?", choix: ["Non", "Seulement après un an", "Seulement s'il est pauvre", "Oui"], bonne: 3, explication: "« وَيَدْخُلُ فِيهِ الْمُرَابِطُ » (al-Dardīr)." },
      { q: "Un homme a seulement pris la décision de partir. Que dit Ibn ʿArafa ?", choix: ["On lui prête une somme", "On peut lui donner", "On attend son retour", "On ne lui donne rien"], bonne: 1, explication: "« يُعْطَى مَنْ عَزَمَ عَلَى الْخُرُوجِ لِلْجِهَادِ أَوْ السَّفَرِ لَهُ » (Ibn ʿArafa, par ʿUlaysh)." },
      { q: "Mise en situation : tu lis cette fiche, et un inconnu te demande ta zakât pour des combattants d'un pays lointain. Que t'apprend ce texte ?", choix: ["Rien sur ce cas : il parle des armées d'autrefois, sous l'autorité", "Que tu dois donner", "Que la moitié de ta zakât lui revient", "Que tu dois partir toi-même"], bonne: 0, explication: "« وَهُوَ شَخْصٌ يُرْسِلُهُ الْإِمَامُ » (al-Kharashī, à propos de l'éclaireur, fiche 17b) : les textes parlent de personnes envoyées par l'autorité." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "351" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : la fiche suit al-Dardīr et les témoins.",
      "Cette fiche expose un texte ancien, qui parle des armées envoyées par l'autorité de l'époque. Elle ne dit rien des conflits d'aujourd'hui et ne peut pas servir à justifier l'envoi d'argent à un groupe armé.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 497 (Shamela 21604, page 496) ; témoins : al-Kharashī et al-ʿAdawī (91/572–573) ; al-Mawwāq (21611/940–941) ; ʿUlaysh (21614/613)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-17",
    kitab: "zak", bab: "01", fasl: "07", ordre: 17,
    titre: "Et son équipement",
    titre_ar: "وَآلَتُهُ",
    objectif: "Savoir ce que la septième part payait, en plus de la personne.",
    matn: "وَآلَتُهُ",
    regle_pratique: "Règle ancienne, liée aux armées de l'autorité. La zakât payait aussi l'équipement du combattant. Cet équipement restait à l'armée ; il ne devenait pas la propriété de celui qui s'en servait.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Nourrir un homme ne suffit pas : il lui faut de quoi remplir sa tâche. Al-Dardīr cite l'épée et la lance. Al-ʿAdawī précise un point utile : ce matériel reste pour les suivants. Al-Dasūqī en tire une conséquence. Celui qui s'en sert peut même descendre de Hāshim, puisqu'il ne reçoit rien pour lui. Al-Ḥaṭṭāb s'arrête sur un emploi inattendu, rapporté d'Ibn ʿAbd al-Ḥakam : la même part pouvait servir à faire la paix avec l'ennemi. Payer pour que la guerre s'arrête entre donc aussi, pour lui, dans cette dépense.",
    aqwal: [
      { auteur: "Ibn ʿAbd al-Ḥakam (par al-Lakhmī, chez al-Ḥaṭṭāb)", avis: "Cette part peut aussi servir à faire la paix avec l'ennemi.", statut: "non_precise" },
      { auteur: "Al-Kharashī", avis: "Elle paie l'équipement du combattant.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « كَسَيْفٍ وَرُمْحٍ تُشْتَرَى مِنْهَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb retient seulement l'ajout d'Ibn ʿAbd al-Ḥakam sur la paix ; il note qu'Ibn ʿArafa, Bahrām et Zarrūq l'ont repris."
    ],
    divergences: [
      "Le descendant de Hāshim ne reçoit pas la zakât comme combattant, mais il peut se servir de cet équipement (al-Dasūqī)."
    ],
    exemple: "Autrefois, un gouverneur achète avec la zakât vingt selles pour les hommes qui gardent la côte. Après six mois, ces hommes rentrent chez eux. Les selles restent au fort, pour ceux qui prennent leur place. La même année, le gouverneur verse une somme à un chef voisin, qui accepte de faire la paix.",
    erreurs_frequentes: [
      "Croire que cet équipement appartenait à celui qui l'utilisait.",
      "Chercher dans cette règle une application aux conflits d'aujourd'hui."
    ],
    termes: [
      { ar: "رِبَاط", translit: "ribât", def: "Garde d'une frontière exposée, dans les armées d'autrefois." }
    ],
    quiz: [
      { q: "Que devenait l'équipement acheté avec la zakât ?", choix: ["Il était rendu au donateur", "Il était à celui qui s'en servait", "Il restait à l'armée", "Il était vendu chaque année"], bonne: 2, explication: "« وَيَبْقَى ذَلِكَ لِلْمُجَاهِدِينَ » (al-ʿAdawī)." },
      { q: "À quel autre emploi Ibn ʿAbd al-Ḥakam étend-il cette part ?", choix: ["À faire la paix avec l'ennemi", "À construire des écoles", "À acheter des terres", "À payer les juges"], bonne: 0, explication: "« وَفِي صُلْحِ الْعَدُوِّ » (Ibn ʿAbd al-Ḥakam, par al-Ḥaṭṭāb)." },
      { q: "Pourquoi un descendant de Hāshim pouvait-il utiliser cet équipement ?", choix: ["Parce qu'il était riche", "Parce qu'il n'en devenait pas propriétaire", "Parce qu'il l'avait payé", "Parce qu'il était plus fort"], bonne: 1, explication: "« لِأَنَّهَا تَبْقَى لِلْجِهَادِ وَلَا يَأْخُذُهَا » (al-Dasūqī)." },
      { q: "Mise en situation : autrefois, un homme rentre de l'armée et veut garder l'épée que la zakât avait payée. Que lui dit-on ?", choix: ["Qu'il en garde la moitié", "Qu'il peut la vendre", "Qu'elle doit rester à l'armée", "Qu'elle est à lui"], bonne: 2, explication: "« وَيَبْقَى ذَلِكَ لِلْمُجَاهِدِينَ » (al-ʿAdawī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "351" },
    alertes: [
      "Cette fiche expose un texte ancien, qui parle des armées envoyées par l'autorité de l'époque. Elle ne dit rien des conflits d'aujourd'hui et ne peut pas servir à justifier l'envoi d'argent à un groupe armé.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 497 (Shamela 21604, page 496) ; témoins : al-Kharashī et al-ʿAdawī (91/573) ; al-Mawwāq (21611/940–941) ; ʿUlaysh (21614/613)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-17b",
    kitab: "zak", bab: "01", fasl: "07", ordre: 17,
    titre: "Même s'il est riche ; et l'éclaireur ; mais ni rempart ni navire",
    titre_ar: "وَلَوْ غَنِيًّا كَجَاسُوسٍ لَا سُورٍ وَمَرْكَبٍ",
    objectif: "Savoir où s'arrête la septième part : personnes oui, constructions non.",
    matn: "وَلَوْ غَنِيًّا كَجَاسُوسٍ لَا سُورٍ وَمَرْكَبٍ",
    regle_pratique: "Règle ancienne, liée aux armées de l'autorité. Le combattant recevait cette part même s'il était riche, et l'éclaireur envoyé par l'autorité aussi, même non musulman. Mais, selon Khalīl, la zakât ne payait ni rempart ni navire. Les travaux publics, comme les ponts, n'en font pas partie non plus.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Pourquoi donner à un riche ? Parce qu'on ne l'aide pas pour sa pauvreté : il laisse ses affaires et risque sa vie pour les autres. ʿĪsā ibn Dīnār pensait le contraire, mais son avis est faible. L'éclaireur informe l'autorité de ce que prépare l'ennemi. Il peut être un كَافِر (kâfir), un non-musulman, car c'est son service que l'on paie. Et les murs de la ville ? Khalīl les écarte, avec Ibn Bashīr, qui dit cet avis répandu. D'autres protestent : Ibn ʿAbd al-Ḥakam les accepte, et Ibn ʿAbd as-Salām trouve que c'est l'avis juste. Al-Kharashī en tire une leçon plus large : mosquées, ponts et linceuls ne sont pas dans la liste des huit.",
    aqwal: [
      { auteur: "Avis répandu (al-Kharashī)", avis: "Le combattant reçoit, même riche.", statut: "mashhur" },
      { auteur: "ʿĪsā ibn Dīnār (par al-Dasūqī)", avis: "S'il a de quoi suffire à son expédition, il ne reçoit rien.", statut: "qawl" },
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "Ni rempart ni navire.", statut: "mashhur" },
      { auteur: "Ibn ʿAbd al-Ḥakam ; Ibn ʿAbd as-Salām le dit juste (par al-Dasūqī)", avis: "La zakât peut payer remparts et navires.", statut: "rajih" },
      { auteur: "Ibn al-Jallāb (par al-Kharashī)", avis: "On ne la dépense pas hors des huit emplois : ni mosquées, ni ponts, ni linceuls.", statut: "non_precise" }
    ],
    muatamad: "Confirmé pour le riche et l'éclaireur : « فَيُعْطَى وَلَوْ كَافِرًا » (al-Dardīr). Pour les remparts et les navires, al-Dardīr suit Khalīl, mais al-Dasūqī rapporte que d'autres savants jugent l'avis contraire plus juste.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Remparts et navires : al-Mawwāq reproche à Khalīl d'avoir suivi Ibn Bashīr, le seul, à sa connaissance, à les refuser. Al-Lakhmī ne rapporte que la permission, et Khalīl lui-même la trouve plus claire dans at-Tawḍīḥ (al-Dasūqī).",
      "Le savant, le juge et le mufti ne reçoivent pas la zakât, sauf si le trésor public ne leur verse pas ce qui leur revient. Faut-il alors qu'ils soient pauvres ? Oui, selon l'avis le plus fort (ʿUlaysh) ; non, selon al-Lakhmī et Ibn Rushd."
    ],
    exemple: "Autrefois, Taher, riche propriétaire, sert un an dans le fort de la côte : il reçoit sa part. Un marchand non musulman, envoyé par le gouverneur, revient dire où se trouve la flotte ennemie : on le paie aussi. Le mur du fort s'écroule : selon Khalīl, la zakât ne paie pas sa réparation.",
    erreurs_frequentes: [
      "Employer sa zakât à un pont, une route ou une mosquée, en pensant à cette catégorie.",
      "Chercher dans cette règle une application aux conflits d'aujourd'hui."
    ],
    termes: [
      { ar: "كَافِر", translit: "kâfir", def: "Non-musulman : celui qui ne professe pas l'islam." },
      { ar: "رِبَاط", translit: "ribât", def: "Garde d'une frontière exposée, dans les armées d'autrefois." }
    ],
    quiz: [
      { q: "Un homme riche sert dans l'armée de l'autorité. Reçoit-il cette part, selon l'avis répandu ?", choix: ["Oui, la moitié", "Seulement s'il s'endette", "Non", "Oui"], bonne: 3, explication: "« وَلَوْ كَانَ غَنِيًّا عَلَى الْمَشْهُورِ » (al-Kharashī)." },
      { q: "Selon Khalīl, la zakât paie-t-elle un rempart ?", choix: ["Non", "Oui, toujours", "Oui, si les pauvres le construisent", "Oui, une année sur deux"], bonne: 0, explication: "« أَنَّ الزَّكَاةَ لَا يَجُوزُ عَمَلُ سُورٍ مِنْهَا وَلَا مَرْكَبٍ عَلَى الْمَشْهُورِ » (al-Kharashī)." },
      { q: "Qui n'est pas de cet avis ?", choix: ["Al-Dardīr", "Al-Kharashī", "Ibn Bashīr", "Ibn ʿAbd al-Ḥakam"], bonne: 3, explication: "« مَا لِابْنِ عَبْدِ الْحَكَمِ فَيَجُوزُ عِنْدَهُ عَمَلُ الْأَسْوَارِ وَالْمَرَاكِبِ مِنْهَا » (al-Dasūqī)." },
      { q: "Mise en situation : ta ville collecte de l'argent pour réparer un pont. Peux-tu y mettre ta zakât ?", choix: ["Oui, si tu habites à côté", "Oui, puisque tout le monde y passe", "Non, ce n'est pas l'un des huit emplois", "Oui, à la place des pauvres"], bonne: 2, explication: "« مِنْ عِمَارَةِ الْمَسَاجِدِ أَوْ بِنَاءِ الْقَنَاطِرِ أَوْ تَكْفِينِ الْمَوْتَى » (Ibn al-Jallāb, par al-Kharashī), parmi les emplois refusés." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "351" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : la fiche suit al-Dardīr et les témoins.",
      "Cette fiche expose un texte ancien, qui parle des armées envoyées par l'autorité de l'époque. Elle ne dit rien des conflits d'aujourd'hui et ne peut pas servir à justifier l'envoi d'argent à un groupe armé.",
      "ʿUlaysh porte « لَا سُوَرٍ » ; le titre arabe suit les autres textes (n° 1763).",
      "Texte : al-Mawwāq (21611/941) porte « فِي مَعْنَى الْمُعَارَضَةِ وَالْأُجْرَةِ » ; lire « الْمُعَاوَضَةِ », « une contrepartie », d'après le sens (n° 1789).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 497 (Shamela 21604, page 496) ; témoins : al-Kharashī et al-ʿAdawī (91/573) ; al-Mawwāq (21611/940–941) ; ʿUlaysh (21614/613)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-302 */
  /* Unité 303 — zak-01-07-18 à -21b : le voyageur, reprendre la zakât, répartir, confier à un autre */
  {
    id: "zak-01-07-18",
    kitab: "zak", bab: "01", fasl: "07", ordre: 18,
    titre: "Le voyageur loin de chez lui, sans de quoi rentrer, si son voyage n'est pas un péché",
    titre_ar: "وَغَرِيبٌ مُحْتَاجٌ لِمَا يُوَصِّلُهُ فِي غَيْرِ مَعْصِيَةٍ",
    objectif: "Savoir quand un voyageur dans le besoin peut recevoir la zakât.",
    matn: "وَغَرِيبٌ مُحْتَاجٌ لِمَا يُوَصِّلُهُ فِي غَيْرِ مَعْصِيَةٍ",
    regle_pratique: "Huitième et dernière catégorie : le voyageur loin de chez lui, qui n'a plus de quoi rentrer. Tu peux lui donner de quoi regagner son pays, même s'il y est riche. S'il voyage pour commettre un péché, il ne reçoit rien tant qu'il ne s'est pas repenti.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Un homme aisé se fait voler sa sacoche à mille kilomètres de chez lui. Là-bas, il a une maison et des économies. Ici, il n'a rien. C'est lui, l'ابْنُ السَّبِيلِ (ibnou s-sabîl), « le fils de la route ». On ne lui demande pas s'il est pauvre chez lui : on veut seulement qu'il rentre. Il reçoit donc de quoi faire le chemin, pas plus. S'il a encore assez pour rentrer, il ne reçoit rien. Reste le but du voyage. Celui qui part commettre un crime ne sera pas aidé. Mais attention à la nuance : celui dont le voyage est honnête, et qui commet une faute en route, reçoit quand même.",
    aqwal: [
      { auteur: "Avis répandu (al-Kharashī)", avis: "Le voyageur bloqué reçoit de quoi rentrer, même s'il est riche chez lui.", statut: "mashhur" },
      { auteur: "Ibn al-Qāsim, transmis par Aṣbagh (par al-Ḥaṭṭāb)", avis: "S'il a de quoi se suffire, mieux vaut qu'il refuse ; s'il accepte, il n'y a pas de mal.", statut: "qawl" },
      { auteur: "Aṣbagh (par al-Ḥaṭṭāb)", avis: "S'il a de quoi se suffire, il ne reçoit rien : il n'est plus de cette catégorie.", statut: "qawl" },
      { auteur: "Avis rapporté par Ibn ʿArafa (par al-Dasūqī)", avis: "Celui qui voyage pour un péché reçoit s'il risque la mort : « il a désobéi, mais nous ne désobéirons pas ».", statut: "qawl" }
    ],
    muatamad: "Confirmé : « لِبَلَدٍ وَلَوْ غَنِيًّا فِيهَا لَا إنْ كَانَ مَعَهُ مَا يُوَصِّلُهُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Il peut avoir un peu d'argent pour manger et manquer de quoi rentrer : il reçoit (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Il voyage pour un péché et risque la mort : al-Dardīr refuse, car il lui suffit de se repentir. La Tabṣira, que cite al-Dasūqī, distingue : rien pour continuer sa route, sauf s'il se repent ; mais de quoi rentrer, s'il risque de mourir."
    ],
    exemple: "Mehdi, commerçant aisé, est en voyage d'affaires. On lui vole tout. Sa banque est fermée pour plusieurs jours et il ne connaît personne. Un habitant lui donne 150 euros de sa zakât, le prix du billet de retour. S'il lui restait 200 euros en poche, on ne lui donnerait rien à ce titre.",
    erreurs_frequentes: [
      "Refuser la zakât à un voyageur bloqué parce qu'il est riche chez lui.",
      "Lui donner bien plus que ce qu'il faut pour rentrer."
    ],
    termes: [
      { ar: "ابْنُ السَّبِيلِ", translit: "ibnou s-sabîl", def: "Voyageur loin de chez lui, qui n'a plus de quoi rentrer." }
    ],
    quiz: [
      { q: "Un voyageur riche chez lui n'a plus de quoi rentrer. Peut-il recevoir la zakât ?", choix: ["Oui, de quoi rentrer", "Oui, autant qu'il veut", "Non, puisqu'il est riche", "Non, sauf s'il est malade"], bonne: 0, explication: "« لِبَلَدٍ وَلَوْ غَنِيًّا فِيهَا » (al-Dardīr)." },
      { q: "Quel est le but de cette part, selon al-Kharashī ?", choix: ["Lui permettre de commercer", "Rembourser ses dettes", "Payer son logement pour l'année", "Le ramener dans son pays"], bonne: 3, explication: "« لِأَنَّ الْمَقْصُودَ إنَّمَا هُوَ إيصَالُهُ إلَى بَلَدِهِ » (al-Kharashī)." },
      { q: "Un homme voyage pour visiter sa mère et commet une faute en chemin. Il se retrouve bloqué. Que dit al-Dasūqī ?", choix: ["Il reçoit la moitié", "Il reçoit, car son voyage était honnête", "Il doit d'abord un an de jeûne", "Il ne reçoit rien"], bonne: 1, explication: "« أَوْ كَانَ عَاصِيًا فِي السَّفَرِ فَيُعْطَى » (al-Dasūqī)." },
      { q: "Mise en situation : un homme part loin pour se venger et tuer quelqu'un. Il n'a plus d'argent. Que fais-tu, selon al-Dardīr ?", choix: ["Tu lui prêtes ta zakât", "Tu lui donnes de quoi continuer", "Tu lui donnes la moitié du trajet", "Rien, tant qu'il ne s'est pas repenti"], bonne: 3, explication: "« وَإِلَّا لَمْ يُعْطَ مَا لَمْ يَتُبْ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "351-352" },
    alertes: [
      "Les sommes en euros de l'exemple sont une illustration de notre part.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 497–498 (Shamela 21604, pages 496–497) ; témoins : al-Kharashī et al-ʿAdawī (91/573) ; al-Mawwāq (21611/941) ; ʿUlaysh (21614/613–614)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-18b",
    kitab: "zak", bab: "01", fasl: "07", ordre: 18,
    titre: "S'il a de l'argent chez lui, il ne reçoit que s'il ne trouve personne pour lui prêter",
    titre_ar: "وَلَمْ يَجِدْ مُسَلِّفًا وَهُوَ مَلِيءٌ بِبَلَدِهِ",
    objectif: "Savoir si le voyageur doit d'abord chercher à emprunter.",
    matn: "وَلَمْ يَجِدْ مُسَلِّفًا وَهُوَ مَلِيءٌ بِبَلَدِهِ",
    regle_pratique: "Le voyageur a de l'argent chez lui, et quelqu'un sur place accepte de lui prêter : il emprunte, et ne reçoit pas la zakât. S'il ne trouve personne pour lui prêter, ou s'il est pauvre chez lui, il la reçoit.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Riche chez lui et sûr de trouver un prêt, il n'a pas droit à la zakât."
    },
    explication: "Deux questions suffisent. A-t-il de quoi rembourser chez lui ? Quelqu'un veut-il lui prêter ici ? Si les deux réponses sont oui, un قَرْض (qard), un prêt, règle tout : il rentre et rembourse. Pas besoin de l'argent des pauvres. Si personne ne lui prête, peu importe qu'il soit riche ou pauvre : il est bloqué, on l'aide. Et si quelqu'un veut bien lui prêter, mais qu'il n'a rien chez lui ? On ne va pas l'enfoncer dans une dette. Il reçoit la zakât. La phrase de Khalīl ne vise donc qu'un seul cas : le riche qui trouve à emprunter.",
    aqwal: [
      { auteur: "Mālik, d'après al-Lakhmī (par al-Mawwāq)", avis: "S'il trouve quelqu'un pour lui prêter, il ne reçoit rien.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Il reçoit quand même.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَوْ وَجَدَ، وَهُوَ مَلِيءٌ بِهَا لَمْ يُعْطَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Kharashī aurait préféré une phrase plus claire : « s'il ne trouve pas de prêteur, ou s'il en trouve un et n'a rien chez lui »."
    ],
    exemple: "Nour et Jad se font voler dans la même gare. Nour a des économies chez elle, et une collègue présente lui propose de l'argent : elle emprunte et remboursera demain. La collègue propose aussi un prêt à Jad, mais il n'a rien chez lui. On donne à Jad de la zakât, pour qu'il ne rentre pas avec une dette.",
    erreurs_frequentes: [
      "Donner la zakât à un voyageur riche à qui l'on propose un prêt.",
      "Pousser un voyageur pauvre à s'endetter pour rentrer."
    ],
    termes: [
      { ar: "قَرْض", translit: "qard", def: "Prêt : remettre une chose à quelqu'un, à charge d'en rendre l'équivalent." },
      { ar: "ابْنُ السَّبِيلِ", translit: "ibnou s-sabîl", def: "Voyageur loin de chez lui, qui n'a plus de quoi rentrer." }
    ],
    quiz: [
      { q: "Un voyageur est riche chez lui et trouve quelqu'un pour lui prêter. Que fait-il ?", choix: ["Il reçoit la zakât", "Il attend un mois", "Il emprunte", "Il reçoit les deux"], bonne: 2, explication: "« فَلَوْ وَجَدَ، وَهُوَ مَلِيءٌ بِهَا لَمْ يُعْطَ » (al-Dardīr)." },
      { q: "Un voyageur est pauvre chez lui et on lui propose un prêt. Que dit al-Dasūqī ?", choix: ["Il ne reçoit rien", "Il reçoit la zakât", "Il reçoit la moitié", "Il doit emprunter"], bonne: 1, explication: "« وَإِنْ وَجَدَ مُسَلِّفًا أُعْطِيَ إنْ كَانَ عَدِيمًا بِبَلَدِهِ لَا إنْ كَانَ مَلِيًّا » (al-Dasūqī)." },
      { q: "Un voyageur ne trouve personne pour lui prêter. Faut-il savoir s'il est riche chez lui ?", choix: ["Non, il reçoit dans les deux cas", "Oui, seul le riche reçoit", "Oui, seul le pauvre reçoit", "Oui, il faut une preuve écrite"], bonne: 0, explication: "« فَإِنْ لَمْ يَجِدْ مُسَلِّفًا أَصْلًا أُعْطِيَ مِنْهَا كَانَ مُعْدِمًا بِبَلَدِهِ أَوْ مَلِيًّا » (al-Dasūqī)." },
      { q: "Mise en situation : tu rencontres un voyageur bloqué, propriétaire de deux magasins dans sa ville. Ton frère propose de lui prêter le prix du billet. Que fais-tu de ta zakât ?", choix: ["Tu la lui donnes", "Tu lui en donnes la moitié", "Tu la gardes pour quelqu'un d'autre", "Tu la donnes à ton frère"], bonne: 2, explication: "« مُسَلِّفًا فَلَا يُعْطَى » (Mālik, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "351-352" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : la fiche suit al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 498 (Shamela 21604, page 497) ; témoins : al-Kharashī et al-ʿAdawī (91/573) ; al-Mawwāq (21611/941–942) ; ʿUlaysh (21614/614)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-18c",
    kitab: "zak", bab: "01", fasl: "07", ordre: 18,
    titre: "On le croit sur parole",
    titre_ar: "وَصُدِّقَ",
    objectif: "Savoir s'il faut demander une preuve au voyageur.",
    matn: "وَصُدِّقَ",
    regle_pratique: "Un inconnu te dit qu'il est en voyage et n'a plus de quoi rentrer. S'il a l'apparence de quelqu'un dans le besoin, tu peux le croire sans preuve ni serment.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "À qui demanderait-il de témoigner ? Il ne connaît personne ici. Mālik le dit en une question : « Où trouverait-il quelqu'un qui le connaisse ? » On le croit donc, si son apparence s'accorde avec ses paroles. C'est la même confiance que pour le pauvre (fiche 02), avec une raison de plus : la preuve est hors de sa portée. Mālik se montrait plus prudent dans un cas. Un homme vit ici depuis un an ou deux, et répète qu'il lui manque de quoi partir. S'il est connu pour dire vrai, on lui donne. Sinon, on peut craindre qu'il prenne l'argent et reste.",
    aqwal: [
      { auteur: "Mālik (par al-Kharashī)", avis: "On le croit : il ne trouverait personne pour le connaître.", statut: "non_precise" },
      { auteur: "Récit de Muḥammad (par al-Mawwāq)", avis: "On croit celui qui a l'apparence d'un pauvre. Celui qui est là depuis un an ou deux reçoit s'il est connu pour dire vrai.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : on le croit, « لِأَنَّهُ لَا يَجِدُ مَنْ يَعْرِفُهُ فِي ذَلِكَ الْمَوْضِعِ حَتَّى يُكَلَّفَ بِالْبَيِّنَةِ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Kharashī précise deux points que le texte de Khalīl ne dit pas : il faut qu'il ait l'apparence d'un pauvre, et l'on ne demande apparemment pas de serment. ʿUlaysh dit de même pour le serment."
    ],
    exemple: "Devant une gare, un homme fatigué, un petit sac à la main, explique qu'il a perdu son portefeuille et veut rentrer chez lui. Imane le croit et lui donne de quoi prendre le train. Un autre, qu'elle voit au même endroit depuis dix-huit mois, raconte la même histoire. Pour lui, elle se renseigne d'abord.",
    erreurs_frequentes: [
      "Exiger une preuve qu'un voyageur ne peut pas fournir.",
      "Croire sans se renseigner celui qui répète la même histoire depuis longtemps."
    ],
    termes: [
      { ar: "ابْنُ السَّبِيلِ", translit: "ibnou s-sabîl", def: "Voyageur loin de chez lui, qui n'a plus de quoi rentrer." },
      { ar: "بَيِّنَة", translit: "bayyina", def: "Preuve, le plus souvent la parole de témoins dignes de confiance." }
    ],
    quiz: [
      { q: "Un voyageur inconnu dit qu'il n'a plus de quoi rentrer. Que fais-tu ?", choix: ["Tu l'emmènes chez un juge", "Tu peux le croire", "Tu exiges deux témoins", "Tu refuses toujours"], bonne: 1, explication: "« قَالَ مَالِكٌ: وَأَيْنَ يَجِدُ مَنْ يَعْرِفُهُ » (al-Kharashī)." },
      { q: "Quelle condition al-Kharashī ajoute-t-il ?", choix: ["Qu'il ait un métier", "Qu'il voyage à pied", "Qu'il ait l'apparence d'un pauvre", "Qu'il soit âgé"], bonne: 2, explication: "« إذَا كَانَ عَلَى هَيْئَةِ الْفُقَرَاءِ » (al-Kharashī)." },
      { q: "Mise en situation : un homme vit dans ta ville depuis deux ans et dit encore qu'il attend de quoi partir. Que fais-tu, selon le récit de Muḥammad ?", choix: ["Tu ne lui donnes jamais", "Tu lui donnes s'il est connu pour dire vrai", "Tu lui donnes le double", "Tu lui donnes toujours"], bonne: 1, explication: "« إنْ عُرِفَ صِدْقُهُ أُعْطِيَ أَخَافُ أَنْ يَأْخُذَ وَيُقِيمَ » (par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "351-352" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : la fiche suit al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 498 (Shamela 21604, page 497) ; témoins : al-Kharashī et al-ʿAdawī (91/573) ; al-Mawwāq (21611/942) ; ʿUlaysh (21614/614)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-19",
    kitab: "zak", bab: "01", fasl: "07", ordre: 19,
    titre: "S'il reste sur place, on lui reprend la zakât, comme au combattant qui ne part pas",
    titre_ar: "وَإِنْ جَلَسَ نُزِعَتْ مِنْهُ كَغَازٍ",
    objectif: "Savoir ce que devient la zakât quand le voyageur ne part pas.",
    matn: "وَإِنْ جَلَسَ نُزِعَتْ مِنْهُ كَغَازٍ",
    regle_pratique: "Un voyageur a reçu de quoi rentrer, puis il reste sur place : on lui reprend la zakât, sauf s'il est pauvre. S'il l'a déjà dépensée, on ne lui réclame rien. À l'inverse, celui qui l'a reçue parce qu'il était pauvre la garde, même s'il devient riche ensuite.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Tout dépend de la raison pour laquelle on a donné. Au voyageur, on a donné pour un voyage. Pas de voyage, plus de raison : l'argent retourne à ceux qui y ont droit. Khalīl lui compare le combattant d'autrefois qui ne partait pas. Mais au pauvre, on a donné parce qu'il était pauvre, et c'était vrai ce jour-là. S'il hérite le lendemain, il ne rend rien. Voilà pourquoi le voyageur qui se trouve être pauvre garde l'argent aussi : il y avait droit de toute façon. Et si l'argent est dépensé ? Pour le voyageur, c'est fini. Pour le combattant riche, non : cela restait une dette.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Celui qui a reçu parce qu'il était pauvre ne rend rien, même s'il devient riche avant de dépenser. Le voyageur qui reste rend, sauf s'il est pauvre.", statut: "non_precise" },
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "Le voyageur arrivé chez lui n'a pas à rembourser ce qu'il a reçu.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : on la lui reprend, « إلَّا أَنْ يَكُونَ فَقِيرًا بِبَلَدِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb rappelle la règle du pauvre pour éclairer celle du voyageur : ce qui compte est la raison pour laquelle on a donné."
    ],
    divergences: [
      "Quand l'argent est déjà dépensé, al-Dasūqī sépare les deux cas : le voyageur ne doit rien, le combattant riche reste redevable."
    ],
    exemple: "Tarik reçoit 120 euros de zakât pour rentrer chez lui, où il a un bon salaire. Il change d'avis et s'installe ici chez un cousin. Il lui reste les 120 euros : il doit les rendre, et ils iront à quelqu'un d'autre. Aïcha a reçu 300 euros parce qu'elle était pauvre. Trois jours après, elle trouve un emploi : elle garde tout.",
    erreurs_frequentes: [
      "Réclamer la zakât à un pauvre qui s'est enrichi depuis.",
      "Garder l'argent d'un voyage que l'on ne fera pas."
    ],
    termes: [
      { ar: "ابْنُ السَّبِيلِ", translit: "ibnou s-sabîl", def: "Voyageur loin de chez lui, qui n'a plus de quoi rentrer." }
    ],
    quiz: [
      { q: "Un voyageur aisé chez lui a reçu de quoi rentrer. Il décide de rester. Que devient l'argent ?", choix: ["Il le garde", "Il en garde la moitié", "On le lui reprend", "Il le rend l'année suivante"], bonne: 2, explication: "« إلَّا أَنْ يَكُونَ فَقِيرًا بِبَلَدِهِ » (al-Dardīr) : seul celui qui est pauvre chez lui le garde." },
      { q: "Une femme pauvre reçoit la zakât. Le lendemain, elle hérite d'une grosse somme. Que rend-elle ?", choix: ["Tout", "La moitié", "Un quarantième", "Rien"], bonne: 3, explication: "« وَمَنْ أَخَذَ زَكَاةً لِفَقْرِهِ لَمْ يَرُدَّهَا إنْ اسْتَغْنَى قَبْلَ إنْفَاقِهَا » (al-Lakhmī, par al-Ḥaṭṭāb)." },
      { q: "Le voyageur est resté, mais il a déjà tout dépensé. Que lui réclame-t-on ?", choix: ["Le double", "La moitié", "Rien", "Toute la somme"], bonne: 2, explication: "« فَإِنْ ذَهَبَتْ لَمْ يُرْجَعْ عَلَيْهِ » (al-Dasūqī)." },
      { q: "Mise en situation : un voyageur reçoit de quoi rentrer, puis reste. Tu apprends qu'il n'a rien non plus dans son pays. Que fais-tu ?", choix: ["Tu lui laisses l'argent", "Tu lui en reprends la moitié", "Tu le fais condamner", "Tu le lui reprends"], bonne: 0, explication: "« فَيَسُوغُ لَهُ أَخْذُهَا لِفَقْرِهِ وَلَا تُنْزَعُ مِنْهُ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "352" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 498 (Shamela 21604, page 497) ; témoins : al-Kharashī et al-ʿAdawī (91/573–574) ; al-Mawwāq (21611/941–942) ; ʿUlaysh (21614/614)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-19b",
    kitab: "zak", bab: "01", fasl: "07", ordre: 19,
    titre: "La reprendre à un endetté qui n'en a plus besoin ? Khalīl signale une hésitation",
    titre_ar: "وَفِي غَارِمٍ يَسْتَغْنِي تَرَدُّدٌ",
    objectif: "Savoir ce que devient la zakât d'une personne endettée qui n'en a plus besoin.",
    matn: "وَفِي غَارِمٍ يَسْتَغْنِي تَرَدُّدٌ",
    regle_pratique: "Une personne reçoit la zakât pour payer sa dette. Avant de payer, elle devient riche. Khalīl signale une hésitation. L'avis retenu : elle rend cette zakât.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Elle a reçu de l'argent pour une dette. Il est encore dans le tiroir quand un héritage arrive. Elle peut maintenant payer seule. Doit-elle rendre ? On peut plaider les deux. Contre : elle a reçu cet argent de façon permise, comme le pauvre de la fiche 19. Pour : on le lui a donné dans un but précis, et ce but n'est pas encore atteint. Khalīl écrit تَرَدُّد (taraddoud), « hésitation ». D'ordinaire, ce mot annonce un désaccord entre plusieurs savants. Ici, c'est l'embarras d'un seul homme, al-Lakhmī. Et il avait fini par pencher d'un côté : la reprendre « serait une opinion solide ».",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Le cas est embarrassant ; dire qu'on la lui reprend serait une opinion solide.", statut: "rajih" }
    ],
    muatamad: "Confirmé : al-Dardīr et al-Dasūqī retiennent qu'on la reprend ; al-Lakhmī « قَدْ اخْتَارَ بَعْدَ التَّرَدُّدِ النَّزْعَ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb cite la phrase d'al-Lakhmī, sans la commenter, à propos de la fiche 19."
    ],
    divergences: [
      "Khalīl écrit « hésitation ». Al-Dardīr, al-Kharashī et ʿUlaysh auraient préféré « al-Lakhmī a choisi de la reprendre », puisqu'il a tranché."
    ],
    exemple: "Mansour doit 800 euros. On lui donne 800 euros de zakât. Le soir même, il apprend qu'il touche une prime de 3 000 euros. Il n'a pas encore payé son créancier. Il rend les 800 euros de zakât, et paie sa dette avec sa prime.",
    erreurs_frequentes: [
      "Garder une zakât reçue pour une dette que l'on peut maintenant payer seul.",
      "Croire que le mot « hésitation » annonce toujours un désaccord entre plusieurs savants."
    ],
    termes: [
      { ar: "غَارِم", translit: "ghârim", def: "Endetté qui ne peut pas payer : la sixième catégorie de ceux qui reçoivent la zakât." },
      { ar: "تَرَدُّد", translit: "taraddoud", def: "Hésitation, perplexité. Chez Khalīl : hésitation des savants tardifs, sur la transmission des anciens ou faute de texte des anciens." }
    ],
    quiz: [
      { q: "Une personne reçoit la zakât pour sa dette, puis devient riche avant de l'avoir payée. Que dit l'avis retenu ?", choix: ["Elle la garde", "Elle rend la zakât", "Elle en garde la moitié", "Elle la donne à sa famille"], bonne: 1, explication: "« وَاخْتَارَ أَخْذَهَا مِنْ غَارِمٍ اسْتَغْنَى » (al-Kharashī)." },
      { q: "Qui hésitait sur ce cas ?", choix: ["Mālik et Ibn al-Qāsim", "Al-Dardīr et al-Dasūqī", "Al-Lakhmī seul", "Tous les savants de Médine"], bonne: 2, explication: "« وَلَوْ قِيلَ يُنْزَعُ مِنْهُ لَكَانَ وَجْهًا » (al-Lakhmī, par al-Ḥaṭṭāb)." },
      { q: "Quel est l'argument de celui qui la laisserait garder ?", choix: ["Elle l'a reçue de façon permise", "Elle l'a gagnée", "Personne ne la réclame", "Elle est maintenant riche"], bonne: 0, explication: "« لِأَنَّهُ أَخْذٌ بِوَجْهٍ جَائِزٍ » (al-Dasūqī)." },
      { q: "Mise en situation : tu as reçu 500 euros de zakât pour payer une dette. Avant que tu paies, ton créancier efface ta dette. Quelle est la raison de rendre la zakât ?", choix: ["La somme est trop petite", "Tu n'es plus endetté", "Le créancier en a besoin", "Tu dois remercier le donateur"], bonne: 1, explication: "« لِذَهَابِ وَصْفِ الْغُرْمِ عَنْهُ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "352" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : al-Ḥaṭṭāb en parle à propos de la fiche 19.",
      "Le cas de la dette effacée, dans le quiz, applique la raison donnée par ʿUlaysh ; les textes ne citent que celui qui devient riche.",
      "Texte : dans les mots d'al-Lakhmī, Mawāhib (569/902) porte « وَفِي الْغَازِي » ; lire « وَفِي الْغَارِمِ », l'endetté, comme al-Mawwāq (n° 1790).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 498 (Shamela 21604, page 497) ; témoins : al-Kharashī et al-ʿAdawī (91/573–574) ; al-Mawwāq (21611/942) ; ʿUlaysh (21614/614)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-20",
    kitab: "zak", bab: "01", fasl: "07", ordre: 20,
    titre: "Il est recommandé de donner davantage au plus démuni, non de servir toutes les catégories",
    titre_ar: "وَنُدِبَ إيثَارُ الْمُضْطَرِّ دُونَ عُمُومِ الْأَصْنَافِ",
    objectif: "Savoir comment répartir sa zakât entre plusieurs personnes.",
    matn: "وَنُدِبَ إيثَارُ الْمُضْطَرِّ دُونَ عُمُومِ الْأَصْنَافِ",
    regle_pratique: "Quand tu répartis ta zakât, il est recommandé de donner davantage à celui qui en a le plus besoin. Il n'est pas recommandé de servir toutes les catégories : une seule suffit.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Donner à d'autres que les plus démunis reste valable."
    },
    explication: "Imagine deux voisins pauvres. L'un mange peu ; l'autre ne mange plus. Leur donner la même somme serait facile, mais Mālik demande de regarder le besoin : il n'y a « pas de part fixée ». Donner plus au plus démuni, c'est l'إِيثَار (îthâr), la préférence. On n'oublie pas l'autre pour autant. Et les huit catégories ? Un autre grand savant, ash-Shāfiʿī, oblige à les servir toutes. L'école de Mālik, non. Elle lit la liste du Coran comme une liste de choix : l'une, ou l'autre. Celui qui tient à respecter aussi l'avis d'ash-Shāfiʿī peut les servir toutes, et c'est alors recommandé. Et à besoin égal ? Mālik préfère le plus pieux, sans priver l'autre.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Ḥaṭṭāb)", avis: "S'il trouve toutes les catégories, il préfère ceux qui sont dans le besoin ; il n'y a pas de part fixée.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Il aime que l'on serve toutes les catégories, pour qu'on n'oublie pas qu'elles y ont droit.", statut: "qawl" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "Le plus rassurant est de les servir toutes, autant que possible.", statut: "qawl" },
      { auteur: "Mālik (par Sanad, chez al-Ḥaṭṭāb)", avis: "À besoin égal, on préfère le plus pieux, sans priver l'autre.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « أَيْ الْمُحْتَاجِ عَلَى غَيْرِهِ بِأَنْ يُزَادَ فِي إعْطَائِهِ مِنْهَا » (al-Dardīr).",
    tarjih_hattab: "Une seule catégorie suffit, sauf les collecteurs : « إلَّا الْعَامِلَ فَلَا تُدْفَعُ إلَيْهِ إلَّا أَنْ تَكُونَ قَدْرَ عَمَلِهِ ». Et l'ordre d'al-Lakhmī est sans doute ce que Khalīl veut dire : « وَلَعَلَّهُ مُرَادُ الْمُؤَلِّفِ ».",
    tanbihat: [
      "L'ordre d'al-Lakhmī : les collecteurs, puis les pauvres et les démunis, avant l'esclave à libérer. Un voyageur que l'attente mettrait en danger passe avant le pauvre du lieu.",
      "Donner tout à une seule personne d'une seule catégorie suffit aussi : c'est ce qu'al-Ḥaṭṭāb comprend d'Ibn ʿAbd as-Salām."
    ],
    divergences: [
      "ʿUlaysh précise que « préférer » veut dire donner plus, et non donner tout. Al-Kharashī ajoute que la préférence vaut aussi entre plusieurs villes."
    ],
    exemple: "Leïla a 900 euros de zakât. Elle connaît trois familles pauvres. Deux ont du mal à finir le mois. La troisième n'a plus de chauffage ni de nourriture. Elle donne 200 euros à chacune des deux premières, et 500 euros à la troisième. Elle ne cherche pas de voyageur ni d'endetté pour compléter la liste.",
    erreurs_frequentes: [
      "Partager à parts égales sans regarder les besoins.",
      "Croire qu'il faut chercher les huit catégories pour être quitte."
    ],
    termes: [
      { ar: "إِيثَار", translit: "îthâr", def: "Préférence : donner plus à l'un qu'à l'autre, parce qu'il en a davantage besoin." }
    ],
    quiz: [
      { q: "Que recommande Khalīl à celui qui répartit sa zakât ?", choix: ["De servir les huit catégories", "De donner d'abord à ses amis", "De donner la même somme à tous", "De donner plus au plus démuni"], bonne: 3, explication: "« بِأَنْ يُزَادَ فِي إعْطَائِهِ مِنْهَا » (al-Dardīr)." },
      { q: "Mālik fixe-t-il une part pour chaque catégorie ?", choix: ["Oui, une part double au pauvre", "Non", "Oui, un quart", "Oui, un huitième"], bonne: 1, explication: "« آثَرَ أَهْلَ الْحَاجَةِ مِنْهُمْ وَلَيْسَ فِي ذَلِكَ قِسْمٌ مُسَمًّى » (al-Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Quand est-il recommandé de servir toutes les catégories, selon al-Dardīr ?", choix: ["Quand on veut respecter aussi l'avis d'ash-Shāfiʿī", "Quand on est très riche", "Pendant le ramadan", "Toujours"], bonne: 0, explication: "« فَلَا يُنْدَبُ إلَّا أَنْ يَقْصِدَ الْخُرُوجَ مِنْ خِلَافِ الشَّافِعِيِّ » (al-Dardīr)." },
      { q: "Mise en situation : deux personnes ont exactement le même besoin. L'une est connue pour sa piété. Que fais-tu, selon Mālik ?", choix: ["Tu ne donnes qu'à elle", "Tu tires au sort", "Tu la préfères, sans priver l'autre", "Tu ne donnes à personne"], bonne: 2, explication: "« يُؤْثَرُ الْأَدْيَنُ وَلَا يُحْرَمُ غَيْرُهُ » (Mālik, par Sanad, chez al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "352-353" },
    alertes: [
      "Texte : al-Kharashī (91/574) porte « وَاسْتَحَبَّ أَصْبَغُ مَذْهَبَ الشَّافِعِيِّ » ; al-Ḥaṭṭāb, d'après adh-Dhakhīra, nomme Ashhab, avec les mêmes raisons. La fiche suit al-Ḥaṭṭāb (n° 1791).",
      "Texte : dans l'ordre d'al-Lakhmī, Mawāhib (569/902) porte « ثُمَّ بِالْفُقَرَاءِ وَالْمَسَاكِينِ مِنْ الْعِتْقِ » ; lire « عَلَى الْعِتْقِ », avant l'esclave à libérer, comme al-Mawwāq (n° 1792).",
      "Abū Bakr et ʿUmar préféraient-ils le plus démuni ou le plus méritant ? Al-Ḥaṭṭāb signale que Sanad et Ibn Yūnus rapportent l'inverse l'un de l'autre ; la fiche n'en parle donc pas plus.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 498 (Shamela 21604, page 497) ; témoins : al-Kharashī et al-ʿAdawī (91/574) ; al-Mawwāq (21611/942–943) ; ʿUlaysh (21614/614)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-21",
    kitab: "zak", bab: "01", fasl: "07", ordre: 21,
    titre: "Il est recommandé de la faire distribuer par quelqu'un d'autre ; c'est parfois obligatoire",
    titre_ar: "وَالِاسْتِنَابَةُ وَقَدْ تَجِبُ",
    objectif: "Savoir quand confier la distribution de sa zakât à quelqu'un d'autre.",
    matn: "وَالِاسْتِنَابَةُ وَقَدْ تَجِبُ",
    regle_pratique: "Il est recommandé de confier la distribution de ta zakât à une personne de confiance, pour ne pas chercher les compliments. C'est obligatoire si tu sais que tu le feras pour être vu, ou si tu ne sais pas à qui elle revient et n'as pas appris les règles.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Celui qui sait qu'il cherchera à être vu, ou qui ignore qui y a droit, est obligé de la confier."
    },
    explication: "Tu poses toi-même l'enveloppe dans la main du voisin. Il te remercie, d'autres le voient. As-tu donné pour Dieu, ou pour ce regard ? Mālik se méfiait de ce petit plaisir. Il conseille de remettre l'argent à quelqu'un de sûr, qui le partagera : c'est l'اسْتِنَابَة (istinâba). Le danger porte un nom, رِيَاء (riyâ'), agir pour être vu. Faut-il alors toujours se cacher ? Certains disent au contraire qu'une obligation se montre, pour donner l'exemple. Al-Ḥaṭṭāb réconcilie tout le monde : cela dépend de toi. Si ton intention est pure et que tu veux entraîner les autres, montre. Si tu crains de te plaire dans leur regard, cache. Et si tu en es certain, tu dois te faire remplacer.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Ḥaṭṭāb)", avis: "Il n'aime pas que l'on distribue soi-même sa zakât, par crainte des louanges ; donner en secret est meilleur.", statut: "non_precise" },
      { auteur: "Ibn Baṭṭāl (par al-Ḥaṭṭāb)", avis: "Montrer l'aumône obligatoire est meilleur ; cacher l'aumône volontaire est meilleur.", statut: "qawl" },
      { auteur: "Zarrūq (par al-Ḥaṭṭāb)", avis: "La cacher est recommandé, sauf là où les gens ne la donnent plus : on la montre alors pour l'exemple.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : obligatoire « إنْ عَلِمَ مِنْ نَفْسِهِ ذَلِكَ أَوْ جَهِلَ مَنْ يَسْتَحِقُّهَا » (al-Dardīr).",
    tarjih_hattab: "Montrer ou cacher : « يَخْتَلِفُ بِاخْتِلَافِ الْأَحْوَالِ ». Celui qui est sûr de son intention la montre ; celui qui craint l'ostentation la cache ; celui qui est certain d'y tomber doit se faire remplacer.",
    tanbihat: [
      "Quelques convenances : donner de la main droite ; celui qui reçoit la zakât pour l'autorité prie pour celui qui la donne. C'est recommandé, et non obligatoire (al-Ḥaṭṭāb).",
      "Celui à qui l'on confie une zakât à distribuer, et qui est pauvre lui-même, peut en prendre une part raisonnable, sans se servir mieux que les autres (Sanad et Ibn Rushd, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Kharashī : l'ignorant doit se faire remplacer. Al-Ḥaṭṭāb lui laisse un autre choix : apprendre les règles.",
      "Si l'autorité est juste, Mālik demande de lui remettre la zakât, et non de la distribuer soi-même (al-Mawwāq) ; voir la fiche 43."
    ],
    exemple: "Omar aime raconter ce qu'il donne. Il le sait, et cela le gêne. Cette année, il remet ses 700 euros de zakât à son amie Hind, discrète, qui connaît les familles du quartier. Rania, elle, voit que personne autour d'elle ne donne plus la zakât. Elle est sûre de son intention : elle en parle ouvertement, pour encourager les autres.",
    erreurs_frequentes: [
      "Distribuer soi-même en sachant que l'on cherche les compliments.",
      "Confier sa zakât à quelqu'un qui n'en connaît pas les règles.",
      "Croire qu'il est toujours mauvais de montrer sa zakât."
    ],
    termes: [
      { ar: "اسْتِنَابَة", translit: "istinâba", def: "Fait de charger un autre d'accomplir à sa place une partie d'un acte." },
      { ar: "رِيَاء", translit: "riyâ'", def: "Ostentation : faire un acte d'adoration pour être vu ou admiré des gens." }
    ],
    quiz: [
      { q: "Pourquoi est-il recommandé de confier sa zakât à quelqu'un ?", choix: ["Pour ne pas chercher les louanges", "Pour gagner du temps", "Pour éviter les pauvres", "Pour payer moins"], bonne: 0, explication: "« خَوْفَ قَصْدِ الْمَحْمَدَةِ » (al-Dardīr)." },
      { q: "Quand est-ce obligatoire ?", choix: ["Quand on est malade seulement", "Jamais", "Quand la somme est grande", "Quand on est certain de le faire pour être vu"], bonne: 3, explication: "« وَمَنْ تَحَقَّقَ وُقُوعُ الرِّيَاءِ وَجَبَ عَلَيْهِ الْإِخْفَاءُ وَالِاسْتِنَابَةُ » (al-Ḥaṭṭāb)." },
      { q: "Ton amie pauvre distribue ta zakât. Peut-elle en garder une part, selon Ibn Rushd ?", choix: ["Non, jamais", "Oui, la moitié", "Oui, sans prendre plus que les autres", "Oui, autant qu'elle veut"], bonne: 2, explication: "« وَالْمَعْرُوفُ أَنْ لَا يُحَابِيَ نَفْسَهُ فَيَأْخُذَ أَكْثَرَ مِمَّا يُعْطِي غَيْرَهُ » (Ibn Rushd, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : ton intention est pure, et tu veux encourager tes collègues, qui oublient leur zakât. Que dit al-Ḥaṭṭāb ?", choix: ["Il est recommandé de la montrer", "Il faut attendre qu'ils commencent", "Il est interdit de la montrer", "Il faut la donner la nuit"], bonne: 0, explication: "« فَمَنْ أَيْقَنَ بِسَلَامَتِهِ مِنْ الرِّيَاءِ وَحَسُنَ قَصْدُهُ فِي الْإِظْهَارِ اُسْتُحِبَّ لَهُ ذَلِكَ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "353-354" },
    alertes: [
      "Texte : al-Kharashī (91/574) rapporte de ʿIyāḍ « الْإِظْهَارُ فِي الْفَضَائِلِ أَفْضَلُ » ; Mawāhib (569/903) porte « الْفَرَائِضِ », « dans les obligations », ce que la suite confirme. La fiche suit Mawāhib (n° 1793).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 498 (Shamela 21604, page 497) ; témoins : al-Kharashī et al-ʿAdawī (91/574) ; al-Mawwāq (21611/944) ; ʿUlaysh (21614/614–615)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-21b",
    kitab: "zak", bab: "01", fasl: "07", ordre: 21,
    titre: "Il est déconseillé à ce mandataire de favoriser les proches",
    titre_ar: "وَكُرِهَ لَهُ حِينَئِذٍ تَخْصِيصُ قَرِيبِهِ",
    objectif: "Savoir ce que doit éviter celui qui distribue la zakât d'un autre.",
    matn: "وَكُرِهَ لَهُ حِينَئِذٍ تَخْصِيصُ قَرِيبِهِ",
    regle_pratique: "Quelqu'un te confie sa zakât à distribuer. Il est déconseillé d'en réserver une part spéciale à ses proches, ou aux tiens. Leur donner comme aux autres, s'ils y ont droit, est permis. Mais si le propriétaire doit entretenir ce proche, tu ne lui donnes rien.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Donner la zakât à un proche que le propriétaire doit entretenir n'est pas déconseillé, mais interdit."
    },
    explication: "On a confié la zakât à un autre pour qu'elle soit distribuée sans complaisance. S'il la garde pour la famille, à quoi bon ? Khalīl parle de « son proche ». Le proche de qui ? Celui du propriétaire de l'argent, répond al-Dardīr, et celui du distributeur aussi. Le mot important est « réserver ». Un cousin pauvre se trouve parmi les pauvres du quartier : il reçoit comme les autres, rien de mal à cela. Ce qui gêne, c'est de le servir mieux, parce qu'il est cousin. Un cas est plus grave. Le propriétaire a un père sans ressources, qu'il doit faire vivre. Lui donner la zakât, ce serait payer une dette avec l'argent des pauvres : c'est interdit. Et si tu distribues ta propre zakât ? Mālik n'aimait pas que l'on serve soi-même ses proches, par crainte de leurs louanges. Mais on l'a vu le faire, et d'autres y voient le meilleur choix : on donne sa zakât, et l'on resserre un lien de famille.",
    aqwal: [
      { auteur: "Al-Kharashī", avis: "Réserver la zakât aux proches du propriétaire est déconseillé ; leur donner comme aux autres ne l'est pas.", statut: "non_precise" },
      { auteur: "Al-Dasūqī et ʿUlaysh", avis: "Le proche du distributeur : c'est déconseillé, même si le distributeur doit l'entretenir, du moment que ce proche est étranger au propriétaire.", statut: "non_precise" },
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Il n'aime pas que l'on donne soi-même sa zakât à ses proches, même ceux que l'on n'entretient pas ; celui qui la distribue pour toi, sans que tu le lui demandes, peut leur donner comme aux autres.", statut: "non_precise" },
      { auteur: "Mālik, transmis par al-Wāqidī (par al-Mawwāq)", avis: "Le proche que tu n'entretiens pas est le meilleur choix pour ta zakât. Al-Lakhmī préfère cet avis.", statut: "rajih" },
      { auteur: "Ibn Ḥabīb ; Ibn al-ʿArabī (par al-Mawwāq)", avis: "Donner à ses proches ne pose pas de problème ; pour Ibn al-ʿArabī, c'est meilleur que de donner à des étrangers.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « أَيْ قَرِيبِ رَبِّ الْمَالِ وَكَذَا قَرِيبُهُ هُوَ إنْ كَانَ لَا تَلْزَمُهُ نَفَقَتُهُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Dardīr met la même condition pour les proches du distributeur : qu'il n'ait pas à les entretenir. Al-Dasūqī et ʿUlaysh la retirent : seul l'entretien dû par le propriétaire rend le don interdit.",
      "Le propriétaire qui distribue lui-même : al-Kharashī trouve déconseillé qu'il réserve sa zakât à un proche. Al-Mawwāq rapporte aussi l'inverse : Muṭarrif a vu Mālik donner la sienne à ses proches."
    ],
    exemple: "Sofia confie 1 000 euros de zakât à Bilal. Parmi les dix familles pauvres du quartier se trouve celle du cousin de Sofia. Bilal donne 100 euros à chacune, cousin compris : c'est bien. S'il avait donné 600 euros au cousin parce que « c'est la famille », ce serait déconseillé. Et rien n'ira au père de Sofia, qu'elle doit faire vivre.",
    erreurs_frequentes: [
      "Écarter un proche pauvre par principe : il peut recevoir comme les autres, si tu n'as pas à le faire vivre.",
      "Faire vivre avec la zakât celui que son propriétaire doit entretenir."
    ],
    termes: [
      { ar: "نَفَقَة", translit: "nafaqa", def: "Entretien : ce que l'on doit à un proche pour vivre, nourriture, vêtement et logement." },
      { ar: "اسْتِنَابَة", translit: "istinâba", def: "Fait de charger un autre d'accomplir à sa place une partie d'un acte." }
    ],
    quiz: [
      { q: "On te confie une zakât. Tu en réserves la plus grande part au cousin du propriétaire, parce qu'il est son cousin. Que dit Khalīl ?", choix: ["C'est recommandé", "C'est obligatoire", "Il n'en dit rien", "C'est déconseillé"], bonne: 3, explication: "« أَيْ قَرِيبِ رَبِّ الْمَالِ » (al-Dardīr), à propos des mots de Khalīl « وَكُرِهَ لَهُ »." },
      { q: "Ce cousin est pauvre, et tu lui donnes comme aux autres. Est-ce déconseillé, selon al-Kharashī ?", choix: ["Non", "Oui, s'il est marié", "Oui, sauf la nuit", "Oui"], bonne: 0, explication: "« وَأَمَّا إعْطَاؤُهُمْ مِثْلَ غَيْرِهِمْ فَلَا كَرَاهَةَ فِي ذَلِكَ » (al-Kharashī)." },
      { q: "Et si le propriétaire doit entretenir ce proche ?", choix: ["Lui donner est recommandé", "Lui donner est déconseillé seulement", "Lui donner la moitié suffit", "Lui donner est interdit"], bonne: 3, explication: "« وَإِلَّا مُنِعَ التَّخْصِيصُ بَلْ يُمْنَعُ الْإِعْطَاءُ لَهُ » (al-Dasūqī)." },
      { q: "Mise en situation : Yanis distribue la zakât d'un collègue. Son propre frère est pauvre, et n'a aucun lien avec ce collègue. Que peut-il faire ?", choix: ["Lui donner presque tout", "Lui donner comme aux autres", "Ne jamais rien lui donner", "Lui donner en cachette une double part"], bonne: 1, explication: "« وَأَمَّا قَرِيبُ النَّائِبِ الْأَجْنَبِيِّ مِنْ الْمُزَكِّي فَيُكْرَهُ تَخْصِيصُهُ » (ʿUlaysh) : c'est le privilège qui est déconseillé." },
      { q: "Que faisait Mālik de sa propre zakât, selon Muṭarrif ?", choix: ["Il la gardait", "Il la donnait aux juges", "Il n'en donnait jamais à ses proches", "Il en donnait à ses proches"], bonne: 3, explication: "« وَحَضَرْت مَالِكًا يُعْطِي زَكَاتَهُ قَرَابَتَهُ » (Muṭarrif, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "353-354" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : la fiche suit al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 498–499 (Shamela 21604, pages 497–498) ; témoins : al-Kharashī (91/575) ; al-Mawwāq (21611/944–945) ; ʿUlaysh (21614/615)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-303 */
  /* Unité 304 — zak-01-07-22 à -29 : les époux, l'or pour l'argent, le change, la frappe, les bijoux */
  {
    id: "zak-01-07-22",
    kitab: "zak", bab: "01", fasl: "07", ordre: 22,
    titre: "Une épouse peut-elle donner sa zakât à son mari ? Interdit ou déconseillé : deux lectures",
    titre_ar: "وَهَلْ يُمْنَعُ إعْطَاءُ زَوْجَةٍ زَوْجًا أَوْ يُكْرَهُ تَأْوِيلَانِ",
    objectif: "Savoir si les époux peuvent se donner leur zakât.",
    matn: "وَهَلْ يُمْنَعُ إعْطَاءُ زَوْجَةٍ زَوْجًا أَوْ يُكْرَهُ تَأْوِيلَانِ",
    regle_pratique: "Une femme qui donne sa zakât à son mari pauvre fait une chose déconseillée, mais elle est quitte : c'est l'avis le plus fort. Un mari, lui, ne peut pas donner sa zakât à sa femme, car il doit déjà la faire vivre. Chacun peut toutefois aider l'autre à payer une dette.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "La zakât donnée par le mari à sa femme, pour vivre, ne compte pas."
    },
    explication: "Une femme a de l'argent, son mari n'en a pas. Peut-elle l'aider avec sa zakât ? La Mudawwana répond en une phrase : « La femme ne donne pas à son mari de sa zakât. » Interdiction, ou simple conseil ? Khalīl annonce تَأْوِيلَانِ (ta'wîlâni), deux lectures. La gêne vient de ceci : le mari se servira de cet argent pour nourrir le foyer, et donc sa femme. Elle récupère en partie ce qu'elle a donné. Ibn al-Qaṣṣār n'y voit qu'une chose déconseillée, et son avis l'a emporté. Dans l'autre sens, pas de discussion : le mari doit l'entretien, et la zakât ne paie pas ce que l'on doit déjà. Reste la dette : l'argent part chez le créancier, il ne revient pas à la maison.",
    aqwal: [
      { auteur: "Ibn al-Qaṣṣār (par al-Dasūqī)", avis: "La femme qui donne à son mari : c'est déconseillé.", statut: "rajih" },
      { auteur: "Ibn Zarqūn ; Mālik, transmis par Ibn Ḥabīb (par al-Mawwāq)", avis: "C'est interdit, et cela ne suffit pas.", statut: "qawl" },
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "L'un des époux peut donner à l'autre de quoi payer sa dette, car le profit ne lui revient pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé par al-Dasūqī et ʿUlaysh : « عَلَى الْكَرَاهَةِ، وَهُوَ الرَّاجِحُ ». Al-Dardīr cite les deux lectures ; pour le mari qui donne à sa femme, il tranche : « وَأَمَّا عَكْسُهُ فَيُمْنَعُ قَطْعًا ».",
    tarjih_hattab: null,
    tanbihat: [
      "Même règle pour les parents : celui qui donne sa zakât à son père et à sa mère, pauvres, pour payer leur dette, est quitte (Abū al-Ḥasan, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Pour les faire vivre, c'est autre chose. Ibn ʿAbd as-Salām distingue deux états du père : gêné, sans plus, son fils peut lui donner la zakât ; dans une grande misère, son fils doit l'entretenir, et ne peut pas lui donner sa zakât (al-Dasūqī)."
    ],
    exemple: "Amel doit 600 euros de zakât. Son mari, Reda, a perdu son travail et doit 400 euros à un ami. Elle lui donne 400 euros pour rembourser cet ami : c'est permis. Pour les 200 euros restants, elle préfère une voisine pauvre. Si elle les avait donnés à Reda pour les courses, elle aurait été quitte, mais ce n'est pas conseillé.",
    erreurs_frequentes: [
      "Pour un mari, compter comme zakât l'argent qu'il donne à sa femme pour vivre.",
      "Croire que les époux ne peuvent jamais s'aider avec la zakât : la dette fait exception."
    ],
    termes: [
      { ar: "تَأْوِيلَانِ", translit: "ta'wîlâni", def: "« Deux interprétations » : deux façons dont les commentateurs ont compris un passage de la Mudawwana." },
      { ar: "نَفَقَة", translit: "nafaqa", def: "Entretien : ce que l'on doit à un proche pour vivre, nourriture, vêtement et logement." }
    ],
    quiz: [
      { q: "Une femme donne sa zakât à son mari pauvre. Que dit l'avis le plus fort ?", choix: ["C'est recommandé", "Elle doit la donner une seconde fois", "C'est déconseillé, mais elle est quitte", "C'est obligatoire"], bonne: 2, explication: "« عَلَى الْكَرَاهَةِ، وَهُوَ الرَّاجِحُ » (al-Dasūqī)." },
      { q: "Un mari donne sa zakât à sa femme pour ses dépenses. Est-il quitte ?", choix: ["Oui, si elle est d'accord", "Non", "Oui, pour la moitié", "Oui"], bonne: 1, explication: "« فَإِنَّهُ لَا يُجْزِئُهُ بِلَا إشْكَالٍ » (al-Kharashī)." },
      { q: "Pourquoi est-on gêné quand la femme donne à son mari ?", choix: ["Parce qu'une partie lui revient, en dépenses du foyer", "Parce que le mari est toujours riche", "Parce que la somme est trop petite", "Parce qu'elle doit d'abord demander à un juge"], bonne: 0, explication: "« لِعَوْدِهَا عَلَيْهَا فِي النَّفَقَةِ » (al-Dardīr)." },
      { q: "Mise en situation : la femme de Karim a une dette ancienne envers une voisine. Peut-il la régler avec sa zakât ?", choix: ["Non, sauf s'ils sont séparés", "Non, c'est sa femme", "Oui, mais cela ne compte pas", "Oui"], bonne: 3, explication: "« جَازَ لِأَنَّ مَنْفَعَةَ ذَلِكَ لَا تَعُودُ لِلْمُعْطِي » (al-Lakhmī, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "354" },
    alertes: [
      "Le « ص » de Mawāhib porte « زَوْجَهَا » ; même sens (n° 1764).",
      "Texte : pour le père simplement gêné, al-Dasūqī (21604/498) porte « لَكِنْ يَشْتَدُّ عَلَيْهِ ذَلِكَ » ; il faut lire « لَا يَشْتَدُّ », « sans que cela devienne grave », puisque la misère grave est le second état (n° 1794).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 499 (Shamela 21604, page 498) ; témoins : al-Kharashī et al-ʿAdawī (91/575) ; al-Mawwāq (21611/945) ; ʿUlaysh (21614/615)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-23",
    kitab: "zak", bab: "01", fasl: "07", ordre: 23,
    titre: "On peut donner de l'or à la place de l'argent, et l'inverse",
    titre_ar: "وَجَازَ إخْرَاجُ ذَهَبٍ عَنْ وَرِقٍ وَعَكْسُهُ",
    objectif: "Savoir si l'on peut donner un métal précieux à la place de l'autre.",
    matn: "وَجَازَ إخْرَاجُ ذَهَبٍ عَنْ وَرِقٍ وَعَكْسُهُ",
    regle_pratique: "Tu dois ta zakât en or : tu peux la donner en argent, et l'inverse. Mais, selon l'avis répandu, tu n'es pas quitte si tu donnes des vêtements ou de la nourriture à la place.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Selon l'avis répandu, des objets ou de la nourriture donnés à la place de l'or ou de l'argent ne suffisent pas."
    },
    explication: "Autrefois, on payait avec deux métaux : l'or, et l'argent, que Khalīl appelle وَرِق (wariq). Un homme devait un dinar d'or. Dix pauvres attendaient. Comment couper une pièce en dix ? Il donnait des pièces d'argent, et chacun avait sa part. C'est permis, car c'est un simple échange, dit ʿAbd al-Wahhāb. Et avec les فُلُوس (foulous), les petites pièces de cuivre ? Oui, selon l'avis répandu, mais c'est déconseillé. Avec un manteau ou un sac de farine ? Là, l'école se raidit : on doit de la monnaie, pas un objet choisi à la place du pauvre. Al-Lakhmī est plus souple : si c'est meilleur pour les pauvres, celui qui le fait « fait bien ».",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "On peut donner des dirhams pour des dinars, et l'inverse, selon leur valeur.", statut: "non_precise" },
      { auteur: "Saḥnūn (par al-ʿAdawī)", avis: "Mieux vaut donner de l'argent pour de l'or : les pauvres le dépensent plus facilement.", statut: "qawl" },
      { auteur: "Avis répandu (al-Dardīr)", avis: "Donner des pièces de cuivre suffit, mais c'est déconseillé.", statut: "mashhur" },
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Donner un objet ou de la nourriture ne suffit pas.", statut: "mashhur" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Donner un objet suffit.", statut: "qawl" },
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Si c'est meilleur pour les pauvres, c'est permis, et même bien.", statut: "qawl" }
    ],
    muatamad: "Confirmé : c'est permis dans les deux sens, « مِنْ غَيْرِ أَوْلَوِيَّةٍ لِأَحَدِهِمَا عَلَى الْآخَرِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui a donné un objet à la place peut le reprendre et donner ce qu'il doit, s'il avait dit que c'était sa zakât et si le pauvre l'a encore (Mālik, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Les pièces de cuivre : al-Dardīr et al-Dasūqī disent que cela suffit. Al-Mawwāq, lui, n'a pas trouvé de texte ancien à ce sujet et refuse les mauvaises monnaies de son temps."
    ],
    exemple: "Autrefois, Haroun doit trois dinars d'or de zakât. Il les change contre des dirhams d'argent et les partage entre douze familles : il est quitte. Son frère doit la même somme. Il achète des couvertures et les distribue. Selon Ibn al-Qāsim, il doit encore sa zakât ; selon Ashhab, il est quitte.",
    erreurs_frequentes: [
      "Remplacer sa zakât en monnaie par des vêtements ou des colis, en ignorant que l'avis répandu ne l'accepte pas.",
      "Croire qu'il faut donner exactement le même métal."
    ],
    termes: [
      { ar: "وَرِق", translit: "wariq", def: "Argent (le métal), par opposition à l'or." },
      { ar: "فُلُوس", translit: "foulous", def: "Petites pièces de cuivre, distinctes des dinars d'or et des dirhams d'argent." }
    ],
    quiz: [
      { q: "Tu dois ta zakât en or. Peux-tu la donner en argent ?", choix: ["Non", "Oui, une année sur deux", "Oui", "Oui, avec l'accord d'un juge"], bonne: 2, explication: "« مِنْ غَيْرِ أَوْلَوِيَّةٍ لِأَحَدِهِمَا عَلَى الْآخَرِ » (al-Dardīr)." },
      { q: "Pourquoi Saḥnūn préfère-t-il que l'on donne de l'argent plutôt que de l'or ?", choix: ["Les pauvres le dépensent plus facilement", "Il est plus rare", "Il est plus beau", "Il ne s'use pas"], bonne: 0, explication: "« لِأَنَّ الْوَرِقَ أَيْسَرُ عَلَى الْفُقَرَاءِ » (Saḥnūn, par al-ʿAdawī)." },
      { q: "On donne des petites pièces de cuivre à la place. Que dit l'avis répandu ?", choix: ["C'est obligatoire", "Cela ne suffit pas", "C'est recommandé", "Cela suffit, mais c'est déconseillé"], bonne: 3, explication: "« فَالْمَشْهُورُ الْإِجْزَاءُ مَعَ الْكَرَاهَةِ » (al-Dardīr)." },
      { q: "Mise en situation : autrefois, un homme doit deux dinars de zakât. Il achète des manteaux et les donne aux pauvres. Que dit l'avis répandu ?", choix: ["Il est quitte", "Il doit encore sa zakât", "Il est quitte pour la moitié", "Il doit le double"], bonne: 1, explication: "« فَإِنْ وَقَعَ فَالْمَشْهُورُ لَا يُجْزِئُ » (Ibn ʿArafa, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "354, 356" },
    alertes: [
      "Les textes parlent de monnaies d'or et d'argent. Ils ne disent rien des billets de banque ni des comptes d'aujourd'hui.",
      "Donner une valeur à la place de ce qui est dû est repris à la fiche 36b ; al-Ḥaṭṭāb traite ici des objets, à la page 356.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 499 (Shamela 21604, page 498) ; témoins : al-Kharashī et al-ʿAdawī (91/575) ; al-Mawwāq (21611/945–946) ; ʿUlaysh (21614/615)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-24",
    kitab: "zak", bab: "01", fasl: "07", ordre: 24,
    titre: "Au taux de change du jour où l'on donne, quel qu'il soit",
    titre_ar: "بِصَرْفِ وَقْتِهِ مُطْلَقًا",
    objectif: "Savoir à quel taux on change l'or en argent pour donner sa zakât.",
    matn: "بِصَرْفِ وَقْتِهِ مُطْلَقًا",
    regle_pratique: "Tu donnes de l'argent à la place de l'or, ou l'inverse : applique le taux du jour où tu donnes. Peu importe qu'il soit plus haut ou plus bas que le jour où ta zakât est devenue due.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le prix de l'or bouge. Tu devais un dinar il y a trois mois, quand il valait onze dirhams. Aujourd'hui, il en vaut treize. Combien donnes-tu ? Treize. Le صَرْف (sarf), le change, se fait au jour où tu donnes, car c'est ce jour-là que tu échanges. Un autre taux existait dans les textes : dix dirhams pour un dinar, le taux ancien de la Loi. Ibn Ḥabīb voulait en faire un plancher : si le dinar tombait à huit, on en donnait dix quand même, pour protéger les pauvres. L'avis retenu ne le suit pas. Le mot « quel qu'il soit », dans la phrase de Khalīl, vise précisément ce point.",
    aqwal: [
      { auteur: "Ibn al-Mawwāz ; ʿAbd al-Wahhāb le dit juste (par al-Mawwāq)", avis: "On suit la valeur du moment, faible ou forte.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb (par al-Dasūqī)", avis: "On suit le taux du moment, sans descendre sous dix dirhams pour un dinar.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « صَرْفُ وَقْتِ الْإِخْرَاجِ وَلَوْ بَعْدَ زَمَنِ الْوُجُوبِ بِمُدَّةٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "« Quel qu'il soit » : égal au taux ancien, plus bas ou plus haut (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Quel avis est le plus répandu ? Al-Māzarī : le taux du jour. Ibn al-Ḥājib : celui d'Ibn Ḥabīb. Al-Dasūqī retient le premier."
    ],
    exemple: "Autrefois, Zakariya devait trois dinars à la fin du mois de rajab. Le dinar valait douze dirhams. Il ne donne que deux mois après, quand le dinar en vaut treize. S'il paie en argent, il donne trente-neuf dirhams, et non trente-six.",
    erreurs_frequentes: [
      "Garder le taux du jour où la zakât est devenue due.",
      "Se servir d'un taux ancien trouvé dans un livre."
    ],
    termes: [
      { ar: "صَرْف", translit: "sarf", def: "Change : échange de l'or contre l'argent, et le taux de cet échange." },
      { ar: "وَرِق", translit: "wariq", def: "Argent (le métal), par opposition à l'or." }
    ],
    quiz: [
      { q: "Quel taux applique-t-on ?", choix: ["Le plus bas de l'année", "Toujours dix dirhams pour un dinar", "Celui du jour où l'on donne", "Celui du jour où la zakât est devenue due"], bonne: 2, explication: "« فَلْيُخْرِجْ صَرْفَهُ فِي ذَلِكَ الْوَقْتِ » (al-Kharashī)." },
      { q: "Le taux du jour est plus bas que le taux ancien. Que dit l'avis retenu ?", choix: ["On attend qu'il remonte", "On revient au taux ancien", "On donne le double", "On suit quand même le taux du jour"], bonne: 3, explication: "« أَيْ سَوَاءٌ كَانَ مُسَاوِيًا لِلصَّرْفِ الْأَوَّلِ أَوْ أَنْقَصَ أَوْ أَزْيَدَ » (al-Ḥaṭṭāb)." },
      { q: "Qui refusait de descendre sous dix dirhams ?", choix: ["Al-Dardīr", "Ibn Ḥabīb", "ʿAbd al-Wahhāb", "Ibn al-Mawwāz"], bonne: 1, explication: "« مَا لَمْ تَنْقُصْ قِيمَتُهُ عَنْ عَشَرَةِ دَرَاهِمَ » (Ibn Ḥabīb, par al-Mawwāq)." },
      { q: "Mise en situation : autrefois, tu dois deux dinars. Le jour dit, le dinar valait quinze dirhams ; aujourd'hui, il en vaut douze. Tu paies en argent aujourd'hui. Combien donnes-tu ?", choix: ["Vingt-quatre dirhams", "Trente dirhams", "Quinze dirhams", "Vingt dirhams"], bonne: 0, explication: "« صَرْفُ وَقْتِ الْإِخْرَاجِ » (al-Dardīr) : 2 × 12 = 24." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "355" },
    alertes: [
      "Les textes parlent de monnaies d'or et d'argent. Ils ne disent rien des billets de banque ni des comptes d'aujourd'hui.",
      "Texte : dans l'avis d'Ibn Ḥabīb, al-Dasūqī (21604/498) porte « صَرْفُ وَقْتِ الْخَرَاجِ » ; lire « الْإِخْرَاجِ », le moment où l'on donne (n° 1795).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 499 (Shamela 21604, page 498) ; témoins : al-Kharashī (91/575) ; al-Mawwāq (21611/945–946) ; ʿUlaysh (21614/615)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-25",
    kitab: "zak", bab: "01", fasl: "07", ordre: 25,
    titre: "En comptant la valeur que la frappe ajoute à la monnaie",
    titre_ar: "بِقِيمَةِ السِّكَّةِ",
    objectif: "Comprendre pourquoi une pièce frappée compte plus que son poids.",
    matn: "بِقِيمَةِ السِّكَّةِ",
    regle_pratique: "Règle liée aux monnaies d'or et d'argent. Tu dois ta zakât sur des pièces frappées, et tu la donnes en métal brut. Ajoute la valeur que la frappe donne aux pièces, pour que le pauvre n'y perde pas.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Un lingot et une pièce du même poids n'ont pas le même prix. La pièce est sûre, acceptée partout : la سِكَّة (sikka), la frappe, lui donne un supplément de valeur. Si tes quarante dinars sont des pièces, le pauvre a droit à un quarantième de ces pièces, donc à une pièce. Tu veux lui donner de l'argent brut à la place ? Al-Dasūqī donne les chiffres : le dinar frappé vaut dix dirhams, le même poids d'or brut en vaut neuf. Tu donnes pour dix. Al-Lakhmī explique : les pauvres sont comme tes associés pour cette part ; tu leur rachètes leur pièce, à son vrai prix. Al-Ḥaṭṭāb dit que tous sont d'accord là-dessus.",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "Quand on change de métal, la valeur de la frappe compte, d'un commun accord.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Les pauvres sont comme des associés ; on leur rachète leur part au prix où ils la vendraient.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَجَبَ عَلَيْهِ مُرَاعَاةُ سِكَّةِ الدِّينَارِ زِيَادَةً عَلَى صَرْفِهِ غَيْرَ مَسْكُوكٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Dardīr trouve la phrase de Khalīl un peu répétitive : si l'on donne des pièces d'argent pour des pièces d'or, le taux du jour contient déjà la valeur de la frappe.",
      "Une vieille monnaie dont la frappe ne vaut plus rien : on ne compte que le métal (al-ʿAdawī)."
    ],
    exemple: "Autrefois, Selim possède quarante dinars frappés et doit un dinar. Il préfère donner de l'argent brut. Au marché, le dinar frappé vaut dix dirhams ; le même poids d'or brut, neuf. Il donne de l'argent pour une valeur de dix dirhams, et non de neuf.",
    erreurs_frequentes: [
      "Compter seulement le poids quand on possède des pièces.",
      "Confondre avec le minimum soumis à la zakât : pour lui, c'est le poids qui compte."
    ],
    termes: [
      { ar: "سِكَّة", translit: "sikka", def: "Frappe : la marque qui fait d'un morceau de métal une pièce de monnaie." },
      { ar: "تِبْر", translit: "tibr", def: "Or ou argent brut, qui n'est ni frappé en pièces ni travaillé en bijou." }
    ],
    quiz: [
      { q: "Tu possèdes des pièces frappées et tu donnes du métal brut. Qu'ajoutes-tu ?", choix: ["Le prix du transport", "Rien", "Un dixième", "La valeur de la frappe"], bonne: 3, explication: "« وَجَبَ عَلَيْهِ مُرَاعَاةُ سِكَّةِ الدِّينَارِ » (al-Dardīr)." },
      { q: "Pourquoi ? Que dit al-Lakhmī des pauvres ?", choix: ["Ils paient un impôt", "Ils ne savent pas peser", "Ils sont comme des associés pour leur part", "Ils aiment les belles pièces"], bonne: 2, explication: "« لِأَنَّ الْمَسَاكِينَ بِذَلِكَ الْجُزْءِ كَالشُّرَكَاءِ » (al-Lakhmī, par al-Mawwāq)." },
      { q: "Tes pièces sont très anciennes, et leur frappe ne vaut plus rien. Que comptes-tu ?", choix: ["Le métal seulement", "L'âge de la pièce", "Le double du poids", "Le prix d'une pièce neuve"], bonne: 0, explication: "« فَلَوْ كَانَتْ مِنْ السِّكَكِ الْقَدِيمَةِ الَّتِي لَا قِيمَةَ لَهَا لَا تُعْتَبَرُ قِيمَتُهَا » (al-ʿAdawī)." },
      { q: "Mise en situation : autrefois, tu dois un dinar frappé, qui vaut douze dirhams. Le même poids d'or brut en vaut onze. Tu donnes de l'argent. Pour quelle valeur ?", choix: ["Onze dirhams", "Douze dirhams", "Dix dirhams", "Un dirham"], bonne: 1, explication: "« فَإِنَّ قِيمَةَ السِّكَّةِ مُعْتَبَرَةٌ اتِّفَاقًا » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "355" },
    alertes: [
      "Les textes parlent de monnaies d'or et d'argent. Ils ne disent rien des billets de banque ni des comptes d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 499–500 (Shamela 21604, pages 498–499) ; témoins : al-Kharashī et al-ʿAdawī (91/575) ; al-Mawwāq (21611/946) ; ʿUlaysh (21614/615–616)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-26",
    kitab: "zak", bab: "01", fasl: "07", ordre: 26,
    titre: "Même quand on donne de l'or pour de l'or, ou de l'argent pour de l'argent",
    titre_ar: "وَلَوْ فِي نَوْعٍ",
    objectif: "Appliquer la même règle quand on donne le même métal.",
    matn: "وَلَوْ فِي نَوْعٍ",
    regle_pratique: "Règle liée aux monnaies d'or et d'argent. Tu possèdes des pièces d'or et tu donnes de l'or brut : ajoute quand même la valeur de la frappe. À l'inverse, si tu possèdes de l'or brut et que tu donnes une pièce, elle doit peser au moins ce que tu dois.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "On pourrait croire que l'or vaut l'or. Tu dois une pièce d'or de tel poids ; tu donnes ce poids d'or en poudre : où est le problème ? Le pauvre reçoit moins, puisque la poudre se vend moins cher que la pièce. L'école demande donc d'ajouter un peu d'or. Ibn Ḥabīb n'était pas de cet avis : le poids suffit. Regarde maintenant l'autre sens. Tu possèdes de l'or brut, et tu veux donner une petite pièce, plus légère, en disant : « Elle vaut autant. » Refusé. Ici, c'est le poids qui commande. Dans les deux cas, al-Dardīr donne la même raison : l'intérêt des pauvres.",
    aqwal: [
      { auteur: "Ibn Bashīr, Ibn al-Ḥājib, Ibn ʿAbd as-Salām et Khalīl (par al-Dasūqī)", avis: "La frappe compte, même quand on donne le même métal.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Dasūqī)", avis: "Dans ce cas, on donne seulement le poids dû.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَيَزِيدُهَا عَلَى وَزْنِ الدِّينَارِ » (al-Dardīr) : il ajoute la valeur de la frappe au poids du dinar.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb lit « même si le métal est le même », pour ce que l'on donne et ce que l'on possède."
    ],
    divergences: [
      "Al-Kharashī donne un exemple d'or brut remis pour une part de dinar frappé : la frappe compte, et elle compte à plus forte raison quand les deux métaux diffèrent."
    ],
    exemple: "Autrefois, Idris doit un dinar frappé sur ses quarante. Il n'a sous la main que de l'or en poudre. Il en donne le poids d'un dinar, plus un peu, pour compenser la frappe. Son cousin possède quarante mesures d'or brut. Il veut donner une jolie pièce, légère, qui se vend au prix d'une mesure : ce n'est pas permis.",
    erreurs_frequentes: [
      "Croire que le poids suffit toujours quand on donne le même métal.",
      "Donner une pièce trop légère, sous prétexte qu'elle se vend bien."
    ],
    termes: [
      { ar: "سِكَّة", translit: "sikka", def: "Frappe : la marque qui fait d'un morceau de métal une pièce de monnaie." },
      { ar: "تِبْر", translit: "tibr", def: "Or ou argent brut, qui n'est ni frappé en pièces ni travaillé en bijou." }
    ],
    quiz: [
      { q: "Tu possèdes des pièces d'or et tu donnes de l'or brut. Le poids suffit-il, selon Khalīl ?", choix: ["Oui, si l'or est très pur", "Oui, l'or vaut l'or", "Non, il faut donner le double", "Non, on ajoute la valeur de la frappe"], bonne: 3, explication: "« فَيَزِيدُهَا عَلَى وَزْنِ الدِّينَارِ » (al-Dardīr)." },
      { q: "Qui pense que le poids suffit dans ce cas ?", choix: ["Ibn Ḥabīb", "Khalīl", "Ibn ʿAbd as-Salām", "Ibn Bashīr"], bonne: 0, explication: "« بَلْ يُخْرِجُ وَزْنَ الْجُزْءِ الَّذِي يَجِبُ إخْرَاجُهُ فَقَطْ » (Ibn Ḥabīb, par al-Dasūqī)." },
      { q: "Quand la valeur de la frappe compte-t-elle, selon ʿUlaysh ?", choix: ["Jamais", "Quand elle est dans le bien que l'on possède", "Quand elle est dans ce que l'on donne", "Toujours, des deux côtés"], bonne: 1, explication: "« فَهِيَ مُعْتَبَرَةٌ فِي الْمُخْرَجِ عَنْهُ مَلْغِيَّةٌ فِي الْمُخْرَجِ » (ʿUlaysh)." },
      { q: "Mise en situation : autrefois, tu possèdes de l'or brut et tu dois une mesure. Tu as une pièce plus légère qu'une mesure, mais de même prix. Peux-tu la donner ?", choix: ["Non, son poids est trop faible", "Oui, puisque le prix est le même", "Oui, si elle est neuve", "Oui, avec l'accord du pauvre"], bonne: 0, explication: "« وَلَا يَجُوزُ أَنْ يُخْرِجَ دِينَارًا وَزْنُهُ أَقَلُّ مِنْ الْمِثْقَالِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "355" },
    alertes: [
      "Le « ص » de Mawāhib porte « وَلَوْ اتَّحَدَ نَوْعٌ » ; même sens (n° 1765).",
      "Les textes parlent de monnaies d'or et d'argent. Ils ne disent rien des billets de banque ni des comptes d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 499–500 (Shamela 21604, pages 498–499) ; témoins : al-Kharashī et al-ʿAdawī (91/575) ; al-Mawwāq (21611/946) ; ʿUlaysh (21614/616)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-27",
    kitab: "zak", bab: "01", fasl: "07", ordre: 27,
    titre: "Mais sans compter le travail du bijoutier",
    titre_ar: "لَا صِيَاغَةٍ فِيهِ",
    objectif: "Savoir si la beauté d'un bijou augmente la zakât.",
    matn: "لَا صِيَاغَةٍ فِيهِ",
    regle_pratique: "Tu dois la zakât sur un bijou d'or et tu la donnes en or : compte le poids de l'or, et non le prix du bijou. Le travail du bijoutier ne compte pas.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Un collier pèse quarante dinars d'or. Mais il est si finement travaillé qu'il se vend cinquante. Sur combien donnes-tu ? Quarante. La صِيَاغَة (siyâgha), le travail de l'orfèvre, ne compte pas quand tu donnes de l'or pour de l'or. Pourquoi cette différence avec la frappe des pièces ? Al-ʿAdawī a une réponse élégante. Tu as le droit de casser ton bijou et de donner au pauvre un morceau d'or : la forme n'a donc jamais été à lui. Mais tu n'as pas le droit de casser une pièce (fiche 29) : le pauvre avait droit à sa valeur entière. Cette fiche ne dit pas quels bijoux sont soumis à la zakât ; d'autres fiches en parlent.",
    aqwal: [
      { auteur: "Khalīl, expliqué par al-Ḥaṭṭāb", avis: "Le travail de l'orfèvre ne compte pas quand on donne le même métal.", statut: "non_precise" },
      { auteur: "Al-Qābisī et Ibn Abī Zayd (par al-Mawwāq)", avis: "On donne un quarantième de la valeur du bijou travaillé, car les pauvres y ont leur part ; en argent, précise Ibn Yūnus, car le même poids d'or brut ne suffirait pas.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنَّهُ يُخْرِجُ عَنْ الْأَرْبَعِينَ وَيَلْغِي الزَّائِدَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Ibn Yūnus trouve bon l'avis d'al-Qābisī, mais note que la Mudawwana dit, à première vue, le contraire (al-Mawwāq)."
    ],
    exemple: "Autrefois, une marchande possède un bracelet d'or de cent dinars de poids, destiné à la vente. Travaillé comme il est, il en vaut cent dix. Elle donne sa zakât en or, sur cent dinars : deux dinars et demi. Les dix dinars de travail ne comptent pas.",
    erreurs_frequentes: [
      "Calculer la zakât d'un bijou sur son prix en vitrine, quand on la donne dans le même métal.",
      "Croire que cette fiche oblige à la zakât sur tous les bijoux."
    ],
    termes: [
      { ar: "صِيَاغَة", translit: "siyâgha", def: "Travail de l'orfèvre : la forme donnée à l'or ou à l'argent." },
      { ar: "حُلِيّ", translit: "houliyy", def: "Bijoux et ornements d'or ou d'argent." }
    ],
    quiz: [
      { q: "Un bijou pèse quarante dinars d'or et en vaut cinquante. Tu donnes ta zakât en or. Sur combien ?", choix: ["Quarante-cinq", "Dix", "Quarante", "Cinquante"], bonne: 2, explication: "« فَإِنَّهُ يُخْرِجُ عَنْ الْأَرْبَعِينَ وَيَلْغِي الزَّائِدَ » (al-Dardīr)." },
      { q: "Pourquoi le travail du bijou ne compte-t-il pas, alors que la frappe d'une pièce compte ?", choix: ["Parce que l'on a le droit de casser son bijou", "Parce que l'orfèvre est déjà payé", "Parce qu'un bijou est moins cher", "Parce que les pauvres n'en portent pas"], bonne: 0, explication: "« أَنَّ الْمَصُوغَ لِصَاحِبِهِ كَسْرُهُ وَإِعْطَاءُ الْجُزْءِ الْوَاجِبِ بَعْدَ الْكَسْرِ » (al-ʿAdawī)." },
      { q: "Un collier très travaillé pèse moins que le minimum, mais sa valeur le dépasse. Que regarde-t-on ?", choix: ["L'âge du collier", "La moyenne des deux", "La valeur", "Le poids"], bonne: 3, explication: "« لِأَنَّ الْمُعْتَبَرَ فِي النِّصَابِ وَالزِّيَادَةِ عَلَيْهِ الْوَزْنُ لَا الْقِيمَةُ » (ʿUlaysh)." },
      { q: "Mise en situation : autrefois, un bijoutier doit la zakât sur un plateau d'argent de quatre cents dirhams de poids, qui en vaut six cents. Il donne de l'argent. Combien ?", choix: ["Quinze dirhams", "Dix dirhams", "Cinq dirhams", "Vingt dirhams"], bonne: 1, explication: "« يَعْنِي لَا بِقِيمَةِ الصِّيَاغَةِ فِي النَّوْعِ الْوَاحِدِ » (al-Ḥaṭṭāb) : 400 / 40 = 10." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "355" },
    alertes: [
      "Le « ص » de Mawāhib porte « لَا صِيَاغَةَ فِيهِ » ; le titre arabe suit al-Dardīr et al-Kharashī (n° 1766).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 500 (Shamela 21604, page 499) ; témoins : al-Kharashī et al-ʿAdawī (91/575–576) ; al-Mawwāq (21611/946–947) ; ʿUlaysh (21614/616)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-28",
    kitab: "zak", bab: "01", fasl: "07", ordre: 28,
    titre: "Et si l'on donne un métal pour l'autre, compte-t-on ce travail ? Les savants divergent",
    titre_ar: "وَفِي غَيْرِهِ تَرَدُّدٌ",
    objectif: "Savoir calculer quand on donne de l'argent pour un bijou d'or.",
    matn: "وَفِي غَيْرِهِ تَرَدُّدٌ",
    regle_pratique: "Tu dois la zakât sur un bijou d'or et tu la donnes en argent. Faut-il compter le travail du bijoutier ? Les savants divergent. L'avis le plus fort : non, compte seulement le poids de l'or, comme dans la fiche 27.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Reprenons le collier : quarante dinars de poids, cinquante de valeur. Cette fois, tu donnes des dirhams. Pour les calculer, il faut bien donner un prix au collier. Lequel ? Ibn al-Kātib : le prix de l'or seul. Tu donnes la valeur d'un dinar. Abū ʿImrān : le vrai prix du collier. Tu donnes la valeur d'un dinar et quart. Les anciens n'avaient rien dit de ce cas, et Khalīl écrit donc تَرَدُّد (taraddoud), « hésitation ». Al-Dardīr trouve plus fort l'avis d'Ibn al-Kātib.",
    aqwal: [
      { auteur: "Ibn al-Kātib (par al-Dasūqī)", avis: "Le travail ne compte pas ; on se fonde sur le poids.", statut: "rajih" },
      { auteur: "Abū ʿImrān (par al-Dasūqī)", avis: "Le travail compte, puisque le métal donné est différent.", statut: "qawl" },
      { auteur: "Al-Qābisī et Ibn Abī Zayd (par al-Mawwāq)", avis: "On donne un quarantième de la valeur du bijou travaillé.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « كَالنَّوْعِ الْوَاحِدِ، وَهُوَ الرَّاجِحُ » (al-Dardīr) : comme pour le même métal, on ne compte pas le travail.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb explique la phrase de Khalīl d'après at-Tawḍīḥ : elle porte bien sur la valeur du travail quand le métal est différent."
    ],
    divergences: [
      "Al-Mawwāq trouve la phrase de Khalīl difficile et en propose une autre. Il rapporte surtout les savants qui comptent le travail."
    ],
    exemple: "Autrefois, Myriam doit la zakât sur un collier d'or destiné à la vente. Il pèse quarante dinars et en vaut cinquante. Le dinar vaut douze dirhams. Selon l'avis le plus fort, elle donne douze dirhams. Selon Abū ʿImrān, elle en donnerait quinze.",
    erreurs_frequentes: [
      "Croire que tous les savants sont d'accord sur ce calcul.",
      "Mélanger les deux méthodes dans un même calcul."
    ],
    termes: [
      { ar: "صِيَاغَة", translit: "siyâgha", def: "Travail de l'orfèvre : la forme donnée à l'or ou à l'argent." },
      { ar: "تَرَدُّد", translit: "taraddoud", def: "Hésitation, perplexité. Chez Khalīl : hésitation des savants tardifs, sur la transmission des anciens ou faute de texte des anciens." }
    ],
    quiz: [
      { q: "Un bijou d'or pèse quarante dinars et en vaut cinquante. Tu donnes ta zakât en argent. Que dit l'avis le plus fort ?", choix: ["Tu calcules sur quarante", "Tu ne donnes rien", "Tu calcules sur quarante-cinq", "Tu calcules sur cinquante"], bonne: 0, explication: "« كَالنَّوْعِ الْوَاحِدِ، وَهُوَ الرَّاجِحُ » (al-Dardīr)." },
      { q: "Qui veut que l'on compte le travail du bijoutier ?", choix: ["Ibn Ḥabīb", "Abū ʿImrān", "Ibn al-Kātib", "Al-Dardīr"], bonne: 1, explication: "« وَأَبُو عِمْرَانَ يَقُولُ تُعْتَبَرُ قِيمَةُ الصِّيَاغَةِ » (al-Dasūqī)." },
      { q: "Pourquoi Khalīl écrit-il « hésitation » ?", choix: ["Les bijoux étaient interdits", "Il avait oublié la réponse", "Le cas ne se présente jamais", "Les anciens n'avaient rien dit de ce cas"], bonne: 3, explication: "« لِعَدَمِ نَصِّ الْمُتَقَدِّمِينَ » (ʿUlaysh)." },
      { q: "Mise en situation : autrefois, un bijou d'or pèse quatre-vingts dinars et en vaut cent. Le dinar vaut dix dirhams. Tu donnes de l'argent, selon l'avis le plus fort. Combien ?", choix: ["Quarante dirhams", "Dix dirhams", "Vingt dirhams", "Vingt-cinq dirhams"], bonne: 2, explication: "« تُلْغَى قِيمَةُ الصِّيَاغَةِ وَإِنَّمَا يُزَكَّى عَنْ الزِّنَةِ » (Ibn al-Kātib, par al-Dasūqī) : 80 / 40 = 2 dinars, soit 20 dirhams." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "355" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 500 (Shamela 21604, page 499) ; témoins : al-Kharashī et al-ʿAdawī (91/576) ; al-Mawwāq (21611/946–947) ; ʿUlaysh (21614/616)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-29",
    kitab: "zak", bab: "01", fasl: "07", ordre: 29,
    titre: "On ne casse pas une pièce de monnaie pour donner la zakât, sauf pour la fondre",
    titre_ar: "لَا كَسْرُ مَسْكُوكٍ إلَّا لِسَبْكٍ",
    objectif: "Comprendre pourquoi on ne cassait pas une pièce pour payer sa zakât.",
    matn: "لَا كَسْرُ مَسْكُوكٍ إلَّا لِسَبْكٍ",
    regle_pratique: "Règle liée aux monnaies d'or et d'argent. Il est interdit de casser une pièce de monnaie, même pour donner la part exacte de ta zakât. C'est permis seulement si tu veux la fondre, pour en faire un bijou par exemple.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Ce n'est pas la zakât qui est annulée : c'est le fait de casser la monnaie qui est interdit."
    },
    explication: "Tu dois un demi-dinar et tu n'as que des dinars entiers. Un coup de ciseaux, et l'affaire est réglée ? Non. Une pièce abîmée circule mal, on la refuse, les prix se dérèglent. Al-Ḥaṭṭāb parle d'un « désordre sur la terre », et ʿUlaysh explique que l'on gêne tout le monde en abîmant ce qui sert à échanger. Que faire alors ? Donner la valeur d'un demi-dinar en argent (fiches 23 et 24). Ou vendre la pièce, donner la moitié du prix aux pauvres et garder l'autre. Un seul motif rend la casse permise : le سَبْك (sabk), la fonte. Le métal change de vie et devient un bijou. Un bijou ou un lingot, eux, peuvent être coupés, puisqu'ils ne sont pas de la monnaie.",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "Casser une pièce entière est interdit d'un commun accord ; pour un quart de pièce, il y a deux avis.", statut: "non_precise" },
      { auteur: "Mālik (par al-Mawwāq)", avis: "Couper des dinars pour en faire des bijoux à sa femme ne pose pas de problème.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Celui qui doit un demi-dinar en donne la valeur, ou vend une pièce et donne la moitié du prix.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « بِأَنْ يَجْعَلَهُ حُلِيًّا لِزَوْجَتِهِ أَوْ يُحَلِّيَ بِهِ مُصْحَفًا أَوْ سَيْفًا » (al-Dardīr) : la fonte est le seul cas permis.",
    tarjih_hattab: null,
    tanbihat: [
      "Pour la petite pièce d'un quart, Khalīl penche pour l'interdiction dans at-Tawḍīḥ (al-Ḥaṭṭāb).",
      "Couper un bijou de commerce pour en donner la zakât : Ibn Rushd n'y voit rien de mal ; Ibn ʿArafa hésite, si cela l'abîme (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Suffit-il de vouloir fondre la pièce, ou faut-il l'avoir fondue ? L'intention suffit (al-Dasūqī).",
      "Faut-il en faire un bijou ? Al-ʿAdawī : non, un lingot convient aussi."
    ],
    exemple: "Autrefois, Khalid doit un demi-dinar sur ses vingt dinars. Il prend une pince pour couper une pièce. Son voisin l'arrête : « Donne plutôt six dirhams, puisque le dinar en vaut douze. » L'année suivante, il fait fondre deux dinars pour offrir une bague à sa femme : c'est permis.",
    erreurs_frequentes: [
      "Croire qu'une bonne intention, comme la zakât, permet d'abîmer la monnaie.",
      "Étendre l'interdiction aux bijoux et aux lingots."
    ],
    termes: [
      { ar: "سَبْك", translit: "sabk", def: "Fonte : faire fondre un métal pour lui donner une autre forme." },
      { ar: "سِكَّة", translit: "sikka", def: "Frappe : la marque qui fait d'un morceau de métal une pièce de monnaie." }
    ],
    quiz: [
      { q: "Tu dois un demi-dinar et tu n'as que des pièces entières. Peux-tu en couper une ?", choix: ["Oui, si le pauvre est d'accord", "Non", "Oui, une fois par an", "Oui, puisque c'est pour la zakât"], bonne: 1, explication: "« لِأَنَّهُ مِنْ الْفَسَادِ » (al-Dardīr)." },
      { q: "Quel motif rend la casse d'une pièce permise ?", choix: ["La cacher", "La rendre plus légère", "La fondre, pour un bijou par exemple", "La partager entre deux pauvres"], bonne: 2, explication: "« بِأَنْ يَجْعَلَهُ حُلِيًّا لِزَوْجَتِهِ » (al-Dardīr)." },
      { q: "Quelle raison ʿUlaysh donne-t-il de l'interdiction ?", choix: ["La pièce appartient au forgeron", "Les pauvres préfèrent les pièces entières", "Le métal perd sa couleur", "On abîme ce qui sert aux échanges, et l'on gêne les gens"], bonne: 3, explication: "« لِأَنَّهُ مِنْ إفْسَادِ مَا بِهِ التَّعَامُلُ فَيُضَيِّقُ عَلَى النَّاسِ » (ʿUlaysh)." },
      { q: "Mise en situation : autrefois, tu dois un demi-dinar. Le dinar vaut dix dirhams. Que fais-tu ?", choix: ["Tu donnes dix dirhams obligatoirement", "Tu attends d'avoir un dinar à devoir", "Tu donnes cinq dirhams", "Tu coupes un dinar en deux"], bonne: 2, explication: "« أَوْ أَخْرَجَ دِينَارًا فَبَاعَهُ وَأَعْطَى الْمَسَاكِينَ نِصْفَ ثَمَنِهِ » (al-Lakhmī, par al-Mawwāq) : la moitié de dix est cinq." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "356" },
    alertes: [
      "Les textes parlent de monnaies d'or et d'argent. Ils ne disent rien des billets de banque ni des comptes d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 500 (Shamela 21604, page 499) ; témoins : al-Kharashī et al-ʿAdawī (91/576) ; al-Mawwāq (21611/946–947) ; ʿUlaysh (21614/617)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-304 */
]);
