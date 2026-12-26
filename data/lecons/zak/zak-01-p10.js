/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 10 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl zak-01-07 (à qui l'on donne la zakât, et comment on la donne).
   v1.0 : unité 301 — zak-01-07-12b à -15, le gardien, les cœurs à gagner, l'esclave à libérer, le prisonnier (Mawāhib, t. 2,
          p. 350 ; al-Dardīr / al-Dasūqī, t. 1, p. 495–496) (2026-12-26) ; n° 1785 à 1787 ; témoins : al-Kharashī et
          al-ʿAdawī (91/571–572), al-Mawwāq (21611/938–939), ʿUlaysh (21614/609–612).
   v1.1 : unité 302 — zak-01-07-15b à -17b, l'endetté, ses conditions, le combattant et son équipement (Mawāhib, t. 2, p. 351 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 496–497) (2026-12-26) ; n° 1788, 1789 ; témoins : al-Kharashī et al-ʿAdawī
          (91/572–573), al-Mawwāq (21611/939–941), ʿUlaysh (21614/612–613). */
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
  }
  /* FIN-UNITE-302 */
]);
