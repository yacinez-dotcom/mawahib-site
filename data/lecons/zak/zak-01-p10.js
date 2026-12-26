/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 10 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl zak-01-07 (à qui l'on donne la zakât, et comment on la donne).
   v1.0 : unité 301 — zak-01-07-12b à -15, le gardien, les cœurs à gagner, l'esclave à libérer, le prisonnier (Mawāhib, t. 2,
          p. 350 ; al-Dardīr / al-Dasūqī, t. 1, p. 495–496) (2026-12-26) ; n° 1785 à 1787 ; témoins : al-Kharashī et
          al-ʿAdawī (91/571–572), al-Mawwāq (21611/938–939), ʿUlaysh (21614/609–612). */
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
  }
  /* FIN-UNITE-301 */
]);
