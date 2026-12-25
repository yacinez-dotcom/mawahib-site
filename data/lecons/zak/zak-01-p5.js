/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 5 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl zak-01-03 (l'or et l'argent).
   v1.0 : unité 274 — zak-01-03-13 à -18, l'argent hérité ou légué, les dettes, le poids et la valeur, les bijoux (Mawāhib, t. 2,
          p. 297–300 ; al-Dardīr / al-Dasūqī, t. 1, p. 458–460) (2026-12-25) ; n° 1625 et 1626 ; témoins : al-Kharashī et al-ʿAdawī
          (91/535–536), al-Mawwāq (21611/869–873), ʿUlaysh (21614/566–568), at-Tawḍīḥ (14442/723), Ibn ʿArafa (16968/408–409). */
App.data.ajouterFiches([
  /* Unité 274 — zak-01-03-13 à -18 : l'argent hérité ou légué, les dettes, le poids et la valeur, les bijoux */
  {
    id: "zak-01-03-13",
    kitab: "zak", bab: "01", fasl: "03", ordre: 13,
    titre: "L'argent hérité : rien n'est dû avant une année entière, une fois qu'on l'a reçu",
    titre_ar: "وَلَا زَكَاةَ فِي عَيْنٍ فَقَطْ وُرِثَتْ إنْ لَمْ يُعْلَمْ بِهَا أَوْ لَمْ تُوقَفْ إلَّا بَعْدَ حَوْلٍ بَعْدَ قَسْمِهَا أَوْ قَبْضِهَا",
    objectif: "Savoir à partir de quand compter l'année pour l'or et l'argent dont on hérite.",
    matn: "وَلَا زَكَاةَ فِي عَيْنٍ فَقَطْ وُرِثَتْ إنْ لَمْ يُعْلَمْ بِهَا أَوْ لَمْ تُوقَفْ إلَّا بَعْدَ حَوْلٍ بَعْدَ قَسْمِهَا أَوْ قَبْضِهَا",
    regle_pratique: "Quand tu hérites d'or ou d'argent, l'année commence le jour où tu le reçois. Tu ne dois rien pour le temps passé avant, même si tu savais que cet argent t'attendait.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Un parent meurt au loin. L'argent met trois ans à te parvenir. Que dois-tu pour ces trois ans ? La lettre de Khalīl répond avec des détails : cela dépend si tu le savais, et si un juge avait mis la somme en lieu sûr. Mais les commentateurs le corrigent. Al-Dardīr et al-Kharashī jugent ces détails faibles, et al-Ḥaṭṭāb préfère une autre formule. Ce qui compte, c'est la réception, et elle seule. L'argent hérité est comme un cadeau : il entre dans ta vie le jour où tu l'as en main. Si ton représentant le reçoit pour toi, c'est comme si tu le recevais. Et pour un enfant, on compte du jour où son tuteur le reçoit.",
    aqwal: [
      { auteur: "Al-Mudawwana (par al-Dasūqī et al-Mawwāq)", avis: "Une année entière à partir de la réception, sans rien pour le passé.", statut: "mashhur" },
      { auteur: "Avis transmis de Mālik (par al-ʿAdawī)", avis: "L'héritier qui savait donne pour toutes les années passées ; celui qui ignorait, pour une seule.", statut: "qawl" },
      { auteur: "Avis rapporté sans attribution (al-ʿAdawī)", avis: "Si le juge avait confié la somme à un homme sûr, on donne pour toutes les années.", statut: "qawl" }
    ],
    muatamad: "Confirmé, contre la lettre de Khalīl : « وَالْمُعْتَمَدُ أَنَّ الْعَيْنَ الْمَوْرُوثَةَ فَائِدَةٌ يَسْتَقْبِلُ بِهَا حَوْلًا بَعْدَ قَبْضِهَا » (al-Dardīr).",
    tarjih_hattab: "Il préfère la formule d'ash-Shāmil à celle de Khalīl : une année depuis la réception, même après des années, même si l'héritier savait, même si la somme était en lieu sûr.",
    tanbihat: [
      "Pourquoi Khalīl dit-il « seulement » l'or et l'argent ? Parce que les troupeaux et les récoltes suivent une autre règle. Eux grandissent tout seuls. Le troupeau hérité est compté chaque année depuis la mort, même si l'on ne l'a pas encore reçu (al-Dasūqī)."
    ],
    divergences: [
      "Plusieurs héritiers reçoivent la somme ensemble, sans l'avoir partagée : l'année commence dès la réception (al-Dasūqī, ʿUlaysh, al-ʿAdawī) ; Khalīl et al-Kharashī parlent du partage."
    ],
    exemple: "Le frère de Yahya meurt à l'étranger en laissant quarante dinars d'or. Yahya le sait, mais les papiers traînent trois ans. Il reçoit l'or le 1er mouharram. Il ne donne rien ce jour-là. Un an après, le 1er mouharram, il donne un dinar.",
    erreurs_frequentes: [
      "Donner la zakât le jour où l'on reçoit l'héritage.",
      "Compter l'année depuis le jour de la mort."
    ],
    termes: [
      { ar: "وَارِث", translit: "wârith", def: "Héritier : celui à qui revient une part des biens du défunt." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "Tu reçois un héritage en or. Quand commence l'année ?", choix: ["Le jour de la mort", "Le jour où tu l'apprends", "Un an avant", "Le jour où tu le reçois"], bonne: 3, explication: "« فَالْمُعْتَبَرُ فِي الْوُجُوبِ الْقَبْضُ » (ʿUlaysh)." },
      { q: "Ton cousin reçoit l'or à ta place, comme représentant. Que fait-on ?", choix: ["Rien ne commence", "L'année commence ce jour-là", "C'est lui qui doit la zakât", "On attend qu'il te le donne"], bonne: 1, explication: "« وَالْمَشْهُورُ أَنَّ قَبْضَ وَكِيلِهِ كَقَبْضِهِ » (Ibn Farḥūn, dans Mawāhib)." },
      { q: "Mise en situation : tu savais depuis cinq ans que trente dinars t'attendaient. Tu les reçois aujourd'hui. Que dois-tu pour ces cinq ans ?", choix: ["Cinq zakâts", "Une seule zakât", "Rien", "La moitié de l'or"], bonne: 2, explication: "« وَلَا زَكَاةَ لِمَا مَضَى مِنْ الْأَعْوَامِ وَلَوْ وُقِفَتْ وَعَلِمَ بِهَا » (al-Dasūqī)." },
      { q: "Un troupeau hérité suit-il la même règle ?", choix: ["Non, on le compte depuis la mort", "Oui, exactement", "Non, il n'est jamais soumis", "Oui, s'il est petit"], bonne: 0, explication: "« وَأَمَّا الْمَاشِيَةُ فَيُزَكِّي كُلَّ عَامٍ مِنْ يَوْمِ مَوْتِ الْمُوَرِّثِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "297-298" },
    alertes: [
      "La règle pratique suit le muʿtamad, et non la lettre du matn.",
      "Le « ص » de Mawāhib porte « بَعْدَ حَوْلِهَا » et « وَقَبْضِهَا » (n° 1605).",
      "Texte : ʿUlaysh (21614/567), citant la Mudawwana sur le tuteur, porte « فَلْيَتْرُكْ ذَلِكَ », « qu'il laisse cela » ; lire « فَلْيُزَكِّ », « qu'il en donne la zakât », comme al-Dasūqī (21604/458) (n° 1625).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 458–459 (Shamela 21604, pages 457–458) ; témoins : al-Kharashī et al-ʿAdawī (91/535) ; al-Mawwāq (21611/869–870) ; ʿUlaysh (21614/566–567)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-14",
    kitab: "zak", bab: "01", fasl: "03", ordre: 14,
    titre: "Rien sur l'argent qu'un défunt a demandé de distribuer",
    titre_ar: "وَلَا مُوصًى بِتَفْرِقَتِهَا",
    objectif: "Savoir si l'argent légué, en attente d'être distribué, est soumis à la zakât.",
    matn: "وَلَا مُوصًى بِتَفْرِقَتِهَا",
    regle_pratique: "Un défunt a demandé de distribuer une somme. Elle attend chez celui qui en est chargé, et une année passe. On ne doit pas la zakât dessus. Ceux qui la reçoivent comptent une année à partir de ce jour.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien n'est dû sur cette somme tant qu'elle attend, si le défunt est mort avant la fin de l'année."
    },
    explication: "À qui est cet argent ? Plus au défunt : la mort l'a fait sortir de ses biens. Pas à celui qui le garde : il doit seulement le distribuer. Pas encore à ceux qui vont le recevoir : ils ne l'ont pas en main. Or, sans propriétaire, il n'y a pas de zakât (fiche 06b). Peu importe que le défunt ait nommé des personnes ou qu'il ait dit « aux pauvres ». Une précision d'al-Dardīr : on suppose que le défunt est mort avant la fin de son année. S'il est mort après, la zakât était déjà due de son vivant. On la prend d'abord, si la somme atteint le minimum, seule ou avec ses autres biens.",
    aqwal: [
      { auteur: "Mālik, transmis par Ibn al-Qāsim et Ashhab (an-Nawādir, dans Mawāhib)", avis: "Des dinars à distribuer, sur lesquels une année passe : pas de zakât, que les bénéficiaires soient connus ou non.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لِأَنَّهَا خَرَجَتْ عَنْ مِلْكِهِ بِمَوْتِهِ » et « وَلَا يُزَكِّيهَا مَنْ صَارَتْ لَهُ إلَّا بَعْدَ حَوْلٍ مِنْ قَبْضِهَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "L'argent d'une fondation, un waqf, qui attend chez son gérant : pas de zakât sur ce qui doit revenir aux bénéficiaires ; elle est due sur ce que l'on garde pour l'entretien de la fondation (al-Dasūqī, d'après son maître)."
    ],
    divergences: [
      "Un troupeau légué à des personnes nommées : la zakât est due si la part de chacune atteint le minimum. C'est l'avis d'Ibn al-Qāsim dans la Mudawwana, selon al-Dasūqī ; celui d'Ashhab, selon Mawāhib, qui rapporte d'Ibn al-Qāsim qu'il n'y en a pas."
    ],
    exemple: "Avant de mourir, Mansour demande à son ami Ilias de distribuer cinquante dinars d'or à des étudiants pauvres. Ilias les cherche avec soin. Au bout de quatorze mois, il distribue enfin. Il donne la somme entière, sans rien retirer pour la zakât.",
    erreurs_frequentes: [
      "Retirer un quarantième de la somme avant de la distribuer.",
      "Croire que celui qui la garde doit payer de sa poche."
    ],
    termes: [
      { ar: "وَصِيَّة", translit: "wasiyya", def: "Testament : ce que l'on demande de faire après sa mort, sur le tiers de ses biens au plus." }
    ],
    quiz: [
      { q: "Pourquoi cette somme n'est-elle pas soumise à la zakât ?", choix: ["Elle est trop petite", "Elle vient d'un mort", "Personne n'en est encore propriétaire", "Elle est destinée à des étudiants"], bonne: 2, explication: "« لِخُرُوجِهَا عَنْ مِلْكِ رَبِّهَا بِمُجَرَّدِ الْمَوْتِ » (al-Kharashī)." },
      { q: "Tu reçois vingt-cinq dinars d'une telle distribution. Quand donnes-tu la zakât ?", choix: ["Un an après les avoir reçus", "Le jour même", "Jamais", "Un an après la mort du donateur"], bonne: 0, explication: "« إلَّا بَعْدَ حَوْلٍ مِنْ يَوْمِ قَبَضَهَا إذَا كَانَ فِي حِصَّتِهِ نِصَابٌ؛ لِأَنَّهَا فَائِدَةٌ » (al-Kharashī)." },
      { q: "Mise en situation : le défunt possédait ces cinquante dinars depuis plus d'un an quand il est mort, et n'avait pas donné sa zakât. Que fait-on ?", choix: ["Rien", "On prend d'abord la zakât sur la somme", "On double la zakât", "Les bénéficiaires la donnent"], bonne: 1, explication: "« فَإِنْ مَاتَ بَعْدَهُ زُكِّيَتْ عَلَى مِلْكِهِ إنْ كَانَتْ نِصَابًا » (ʿUlaysh)." },
      { q: "Le défunt avait donné les noms des bénéficiaires. Est-ce que cela change la règle, pour de l'or ?", choix: ["Oui, chacun paie tout de suite", "Oui, le plus riche paie", "Oui, on paie la moitié", "Non"], bonne: 3, explication: "« كَانَتْ عَلَى مُعَيَّنِينَ أَوْ مَجْهُولِينَ » (dans Mawāhib) : c'est la même règle." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "298" },
    alertes: [
      "Le « ص » de Mawāhib porte « مُوصِيَ » (n° 1606).",
      "Al-Kharashī étend la règle aux troupeaux et aux récoltes ; al-ʿAdawī et al-Dasūqī jugent cela faible.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 459 (Shamela 21604, page 458) ; témoins : al-Kharashī et al-ʿAdawī (91/535) ; al-Mawwāq (21611/870–871) ; ʿUlaysh (21614/567)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-15",
    kitab: "zak", bab: "01", fasl: "03", ordre: 15,
    titre: "Rien sur l'argent que possédait un esclave (droit ancien)",
    titre_ar: "وَلَا مَالِ رَقِيقٍ",
    objectif: "Comprendre une règle du droit ancien, et ce qu'elle montre de la propriété.",
    matn: "وَلَا مَالِ رَقِيقٍ",
    regle_pratique: "Autrefois, l'esclave ne devait pas la zakât sur ce qu'il possédait, et son maître ne la donnait pas à sa place.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien n'était dû."
    },
    explication: "Cette fiche parle d'un droit qui n'a plus cours. On la garde pour comprendre le livre. Dans les sociétés anciennes, un esclave pouvait avoir de l'argent à lui, gagné par son travail. Mais son maître pouvait le lui reprendre. Sa propriété n'était donc pas complète, et la zakât demande une propriété complète (fiche 06b). Et le maître ? Il pouvait reprendre cet argent, mais il ne l'avait pas repris : ce n'était pas encore le sien. Personne ne devait donc la zakât. Le jour où l'esclave était libéré, tout changeait. Son argent devenait pleinement à lui, et une année commençait.",
    aqwal: [
      { auteur: "Al-Mudawwana (par al-Mawwāq)", avis: "Pas de zakât sur l'or, l'argent, les récoltes, le bétail ou les marchandises d'un esclave, ni pour lui ni pour son maître.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لِعَدَمِ تَمَامِ مِلْكِهِ فَإِنْ انْتَزَعَهُ مِنْهُ سَيِّدُهُ اسْتَقْبَلَ بِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La règle valait aussi pour celui qui n'était libre qu'en partie, ou qui rachetait sa liberté par versements (al-Dardīr, al-Kharashī).",
      "Libéré avant que sa récolte soit mûre, il la donnait à la maturité, comme tout le monde (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "Dans une chronique ancienne, un artisan esclave a mis de côté trente dinars en dix ans. Il est libéré au mois de rajab. Pour les dix années passées, il ne doit rien. Au mois de rajab suivant, il donne la zakât pour la première fois : trois quarts de dinar.",
    erreurs_frequentes: [
      "Croire que le maître devait la zakât sur l'argent de l'esclave.",
      "Lire cette règle comme si elle s'appliquait à un employé d'aujourd'hui : un salarié possède pleinement son salaire."
    ],
    termes: [
      { ar: "رَقِيق", translit: "raqîq", def: "Esclave, homme ou femme ; droit classique." },
      { ar: "مِلْك", translit: "milk", def: "Propriété : le droit de disposer librement d'un bien." }
    ],
    quiz: [
      { q: "Pourquoi l'esclave ne devait-il pas la zakât ?", choix: ["Sa propriété n'était pas complète", "Il était toujours pauvre", "Il ne priait pas", "Il n'avait pas de compte"], bonne: 0, explication: "« إذْ مِلْكُهُ لَمْ يَكْمُلْ » (ash-Shāmil, dans Mawāhib)." },
      { q: "Son maître la donnait-il à sa place ?", choix: ["Oui, toujours", "Oui, la moitié", "Non", "Oui, s'il était riche"], bonne: 2, explication: "« وَلَا زَكَاةَ عَلَى سَيِّدِهِ عَنْهُ » (al-Kharashī)." },
      { q: "Que se passait-il le jour de sa libération ?", choix: ["Il donnait pour le passé", "Il perdait son argent", "Il donnait un cinquième", "Une année commençait pour son argent"], bonne: 3, explication: "« فَإِنْ عَتَقَ اسْتَقْبَلَ حَوْلًا بِالنَّقْدِ وَالْمَاشِيَةِ » (ash-Shāmil, dans Mawāhib)." },
      { q: "Mise en situation : un ami te dit que ton salaire « appartient un peu à ton patron », donc pas de zakât. Que réponds-tu, d'après cette fiche ?", choix: ["Il a raison", "Mon salaire est pleinement à moi, la règle ne me concerne pas", "Il a raison si je suis en apprentissage", "Mon patron doit la donner"], bonne: 1, explication: "La règle vise une propriété que le maître pouvait reprendre : « لِعَدَمِ تَمَامِ تَصَرُّفِهِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "298-299" },
    alertes: [
      "Droit classique de l'esclavage : exposé au passé, pour lire Khalīl. La comparaison avec le salarié est de notre part.",
      "Al-Dardīr imprime « مَالٍ رَقِيقٍ », et le « ص » de Mawāhib « مَالَ » (n° 1607).",
      "Texte : al-Kharashī (91/535) porte « وَلَا فِيمَا يُرِيدُ لِلتِّجَارَةِ », et al-Mawwāq (21611/871) « يُدَبَّرُ » ; lecture proposée : « يُدِيرُ لِلتِّجَارَةِ », « ce qu'il fait circuler dans le commerce », comme la Mudawwana le dit des enfants (al-Mawwāq, 21611/864) (n° 1626).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 459 (Shamela 21604, page 458) ; témoins : al-Kharashī (91/535) ; al-Mawwāq (21611/871) ; ʿUlaysh (21614/567)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-15b",
    kitab: "zak", bab: "01", fasl: "03", ordre: 15,
    titre: "Rien sur l'argent de celui qui a des dettes et rien d'autre pour les couvrir",
    titre_ar: "وَمَدِينٍ",
    objectif: "Savoir si l'on doit la zakât sur son or et son argent quand on a des dettes.",
    matn: "وَمَدِينٍ",
    regle_pratique: "Retire tes dettes de ton or et de ton argent. S'il reste moins que le minimum, et que tu n'as pas d'autres biens pour couvrir ces dettes, tu ne dois pas la zakât.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien n'est dû dans ce cas. Si d'autres biens couvrent les dettes, la zakât est due sur tout l'or et tout l'argent (al-Dasūqī)."
    },
    explication: "Tu as trente dinars, et tu en dois trente à ton voisin. Es-tu riche ? Pas vraiment. Ton voisin peut te les demander demain. Cet argent n'est pas tout à fait à toi, et la zakât n'est pas due. At-Tawḍīḥ rappelle que le calife ʿUthmān l'a dit devant les compagnons du Prophète ﷺ, et que nul ne l'a contredit. Que la dette soit à rembourser aujourd'hui ou dans deux ans n'y change rien. Mais regarde tes autres biens. As-tu des marchandises, ou même des livres, qui valent ces trente dinars ? On les met en face de la dette. Ton or se trouve libéré, et tu donnes la zakât dessus. Un point important : la dette n'efface que la zakât de l'or et de l'argent. Pour les récoltes, le bétail et les mines, on donne quand même.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "Celui qui doit autant qu'il possède, et n'a rien à mettre en face, ne doit pas la zakât.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « إنْ كَانَ الْمَالُ عَيْنًا كَانَ الدَّيْنُ عَيْنًا أَوْ عَرْضًا حَالًّا أَوْ مُؤَجَّلًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La dette ne supprime pas toujours toute la zakât. On doit dix dinars et l'on en possède quarante : il en reste trente, au-dessus du minimum. On donne sur trente (d'après al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Aïcha possède vingt-six dinars d'or. Elle en doit quinze à sa sœur, et n'a rien d'autre de valeur. Il lui en resterait onze : elle ne doit rien. Son frère est dans le même cas, mais il a dans sa boutique des tissus à vendre qui valent quinze dinars. Les tissus couvrent la dette, et il donne la zakât sur ses vingt-six dinars.",
    erreurs_frequentes: [
      "Se croire dispensé dès que l'on a une dette, même petite.",
      "Appliquer la règle à une récolte ou à un troupeau."
    ],
    termes: [
      { ar: "مَدِين", translit: "madîn", def: "Endetté : celui qui doit une somme ou un bien à quelqu'un." },
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." }
    ],
    quiz: [
      { q: "Tu as vingt-cinq dinars et tu en dois vingt. Tu n'as rien d'autre. Que dois-tu ?", choix: ["La zakât sur vingt-cinq", "La zakât sur vingt", "Rien", "La zakât sur cinq"], bonne: 2, explication: "Il en reste cinq, moins que le minimum : « لِأَنَّ الدَّيْنَ يُسْقِطُ زَكَاتَهَا » (al-Kharashī)." },
      { q: "Ta dette n'est à rembourser que dans trois ans. Est-ce que cela change la règle ?", choix: ["Oui, on l'oublie", "Non", "Oui, on en compte un tiers", "Oui, on la double"], bonne: 1, explication: "« حَالًّا أَوْ مُؤَجَّلًا » (al-Dardīr) : à payer maintenant ou plus tard." },
      { q: "Mise en situation : tu as trente dinars, une dette de trente, et des marchandises qui en valent trente. Que fais-tu ?", choix: ["Tu donnes sur trente", "Tu ne donnes rien", "Tu donnes sur soixante", "Tu donnes sur quinze"], bonne: 0, explication: "Les marchandises couvrent la dette : « وَلَوْ كَانَتْ كُتُبًا فَإِنَّهُ يُزَكِّي تِلْكَ الْعَيْنَ » (al-Dasūqī), même si ce sont des livres." },
      { q: "Un paysan endetté récolte cinq wasq de blé. Que doit-il ?", choix: ["Rien, à cause de sa dette", "La moitié", "Rien, s'il doit plus que sa récolte", "La zakât de sa récolte"], bonne: 3, explication: "« إذْ لَا يُسْقِطُ الدَّيْنُ زَكَاةَ حَرْثٍ وَلَا مَاشِيَةٍ » (al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "298-299" },
    alertes: [
      "Segment absent du « ص » de Mawāhib, et non commenté ici par al-Ḥaṭṭāb : la fiche suit al-Dardīr et les témoins ; la référence est celle des segments voisins.",
      "Quels biens peut-on mettre en face d'une dette, et à quelles conditions ? Khalīl y revient plus loin, dans le même livre ; la fiche ne donne que la règle de base. Les textes ne parlent pas des crédits d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 459 (Shamela 21604, page 458) ; témoins : al-Kharashī et al-ʿAdawī (91/535) ; al-Mawwāq (21611/871) ; ʿUlaysh (21614/567) ; at-Tawḍīḥ (14442/723)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-15c",
    kitab: "zak", bab: "01", fasl: "03", ordre: 15,
    titre: "On compte le poids du métal, et non la valeur que lui donnent la frappe, le travail ou la qualité",
    titre_ar: "وَسِكَّةٍ وَصِيَاغَةٍ وَجَوْدَةٍ",
    objectif: "Savoir s'il faut compter le poids ou le prix d'un objet en or ou en argent.",
    matn: "وَسِكَّةٍ وَصِيَاغَةٍ وَجَوْدَةٍ",
    regle_pratique: "Pour l'or et l'argent, on compare le poids au minimum, jamais le prix. Une pièce rare ou un bijou finement travaillé ne comptent pas plus que leur poids.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si le poids n'atteint pas le minimum, rien n'est dû, même si l'objet vaut davantage (al-Dardīr)."
    },
    explication: "Trois choses peuvent faire monter le prix de l'or sans le rendre plus lourd : la frappe d'une belle pièce, la main de l'orfèvre, la qualité du métal. Quinze dinars bien frappés se vendent peut-être vingt. En doit-on la zakât ? Non : ils pèsent quinze. À l'inverse, vingt dinars qui en valent trente comptent pour vingt. Al-ʿAdawī l'explique ainsi : la zakât porte sur des choses, et la beauté du travail n'est pas une chose que l'on puisse peser. Attention toutefois au jour où l'on vend. Si l'on vend cet objet, après une année, pour une somme qui atteint le minimum, on donne la zakât sur ce prix, aussitôt (Mālik).",
    aqwal: [
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "Pour les pièces frappées, tous regardent le poids. Pour un objet dont le travail est interdit, comme un vase d'or, tous aussi. Pour un bijou permis, il y a deux avis.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim et Mālik (par al-Mawwāq)", avis: "Un vase acheté, qui pèse dix dinars et en vaut vingt : rien n'est dû, sauf si on le vend après un an pour une somme qui atteint le minimum.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا زَكَاةَ عَلَيْهِ وَكَذَا لَوْ كَانَ عِنْدَهُ نِصَابٌ لِمَا ذُكِرَ يُسَاوِي أَكْثَرَ فَلَا زَكَاةَ عَلَى الزَّائِدِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Un collectionneur possède une médaille d'or ancienne. Elle pèse douze dinars, mais les musées lui en offrent cent. Il la garde. Il ne doit rien dessus : douze dinars, c'est moins que vingt.",
    erreurs_frequentes: [
      "Faire estimer un bijou par un vendeur pour calculer la zakât sur son prix.",
      "Oublier que la vente change tout : le prix reçu, lui, compte."
    ],
    termes: [
      { ar: "صِيَاغَة", translit: "siyâgha", def: "Travail de l'orfèvre : la forme donnée à l'or ou à l'argent." },
      { ar: "سِكَّة", translit: "sikka", def: "Frappe : la marque qui fait d'un morceau de métal une pièce de monnaie." }
    ],
    quiz: [
      { q: "Des pièces d'or pèsent dix-huit dinars, mais se vendent vingt-deux. La zakât est-elle due ?", choix: ["Oui, sur vingt-deux", "Non", "Oui, sur dix-huit", "Oui, sur quatre"], bonne: 1, explication: "« لَا يُلْتَفَتُ إلَى قِيمَتِهِ بَلْ إلَى وَزْنِهِ » (Ibn Bashīr, par al-Mawwāq)." },
      { q: "Des pièces pèsent quarante dinars et en valent soixante. Sur quoi donnes-tu ?", choix: ["Sur soixante", "Sur cinquante", "Sur vingt", "Sur quarante"], bonne: 3, explication: "« فَلَا زَكَاةَ عَلَى الزَّائِدِ » (al-Dardīr) : rien pour les vingt de plus." },
      { q: "Pourquoi la beauté du travail ne compte-t-elle pas ?", choix: ["La zakât porte sur la matière", "Elle est interdite", "Elle change trop vite", "Personne ne sait la juger"], bonne: 0, explication: "« وَالزَّكَاةُ إنَّمَا تَكُونُ فِي الذَّوَاتِ » (al-Dasūqī)." },
      { q: "Mise en situation : un homme n'a qu'un objet d'or, acheté l'an dernier, qui pèse dix dinars. Après un an, il le vend vingt-quatre dinars. Que fait-il ?", choix: ["Rien, l'objet pesait dix", "Il attend une année", "Il donne la zakât sur vingt-quatre, aussitôt", "Il donne sur dix"], bonne: 2, explication: "« إلَّا أَنْ يَبِيعَهُ بَعْدَ الْحَوْلِ بِمَا تَجِبُ فِيهِ الزَّكَاةُ فَيُزَكِّيَهُ سَاعَةَ بَيْعِهِ » (Ibn al-Qāsim, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "298-299" },
    alertes: [
      "Segment absent du « ص » de Mawāhib, et non commenté par al-Ḥaṭṭāb : la fiche suit al-Dardīr et les témoins ; la référence est celle des segments voisins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 459–460 (Shamela 21604, pages 458–459) ; témoins : al-Kharashī et al-ʿAdawī (91/535–536) ; al-Mawwāq (21611/871) ; ʿUlaysh (21614/567–568)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-16",
    kitab: "zak", bab: "01", fasl: "03", ordre: 16,
    titre: "Rien sur les bijoux permis, même cassés",
    titre_ar: "وَحُلِيٍّ وَإِنْ تَكَسَّرَ",
    objectif: "Savoir si les bijoux que l'on porte sont soumis à la zakât.",
    matn: "وَحُلِيٍّ وَإِنْ تَكَسَّرَ",
    regle_pratique: "Les bijoux d'or et d'argent qu'une femme possède pour les porter ne sont pas soumis à la zakât, quel que soit leur poids. Ils ne le sont pas non plus s'ils sont cassés et qu'on les garde pour les réparer.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien n'est dû sur ces bijoux."
    },
    explication: "Un bracelet d'or pèse parfois plus que le minimum. Pourtant, il n'est pas là pour rapporter ni pour être dépensé : il est là pour être porté, comme un vêtement. L'école malikite le met donc à part. La règle vaut aussi pour l'homme qui achète un bijou à sa femme ou à sa fille, si elles peuvent le porter dès maintenant. Un fermoir casse, une chaîne se rompt ? Le bijou reste un bijou, tant qu'on veut le réparer. Khalīl parle seulement des bijoux permis, et portés. Les fiches suivantes donnent les exceptions : le bijou écrasé, celui que l'on ne réparera pas, l'objet interdit, la réserve pour les mauvais jours, la dot à venir, la vente.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Pas de zakât sur les bijoux que les femmes ont pour les porter ou les louer, ni sur ceux qu'un homme a pour les faire porter à sa famille, ni sur ceux qui sont cassés et gardés pour être réparés.", statut: "non_precise" },
      { auteur: "Avis transmis de Mālik par al-Māwardī (par Ibn ʿArafa)", avis: "La zakât est due sur tous les bijoux.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « جَائِزٍ اتِّخَاذُهُ وَلَوْ لِرَجُلٍ (وَإِنْ تَكَسَّرَ إنْ لَمْ يَتَهَشَّمْ » (al-Dardīr) : le bijou permis, même cassé, tant qu'il n'est pas écrasé.",
    tarjih_hattab: "Il classe les cas. Pour la femme, tous s'accordent sur deux points : rien sur ce qu'elle porte, ou fait porter à sa fille dès maintenant ; la zakât sur ce qu'elle a pour le commerce. Entre les deux, les avis divergent.",
    tanbihat: [
      "L'homme : rien non plus sur sa bague d'argent, ni sur l'ornement de son sabre et de son exemplaire du Coran (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Ibn ʿAbd al-Barr disait que tous s'accordent pour les bijoux des femmes ; Ibn Zarqūn conteste cet accord (Ibn ʿArafa)."
    ],
    exemple: "Samia a reçu de sa mère un collier et six bracelets d'or. Elle les porte aux fêtes et aux mariages. Ensemble, ils pèsent plus que vingt dinars. L'un des bracelets est cassé ; il attend chez elle le passage du bijoutier. Samia ne doit rien.",
    erreurs_frequentes: [
      "Donner chaque année la zakât sur ses bijoux en la croyant obligatoire dans l'école malikite.",
      "Étendre la règle à des lingots ou à des pièces : ce ne sont pas des bijoux."
    ],
    termes: [
      { ar: "حُلِيّ", translit: "houliyy", def: "Bijoux et ornements d'or ou d'argent." }
    ],
    quiz: [
      { q: "Une femme porte ses bijoux d'or, très lourds. Que doit-elle, dans l'école malikite ?", choix: ["Rien", "Un quarantième par an", "Un quarantième une seule fois", "Un dixième"], bonne: 0, explication: "« لَا زَكَاةَ فِيمَا اتَّخَذَ النِّسَاءُ مِنْ الْحُلِيِّ لِيَلْبَسْنَهُ » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Son bracelet se casse, et elle veut le faire réparer. Que doit-elle ?", choix: ["Un quarantième du bracelet", "Rien", "La moitié", "Le prix de la réparation"], bonne: 1, explication: "« وَلَا فِيمَا انْكَسَرَ مِنْهُ فَحُبِسَ لِإِصْلَاحِهِ » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Pour quel bijou tous s'accordent-ils à dire que la zakât est due ?", choix: ["Celui que l'on porte", "Celui de sa fille", "Celui que l'on a pour en faire commerce", "La bague d'argent d'un homme"], bonne: 2, explication: "« وَتَجِبُ فِي وَجْهٍ بِاتِّفَاقٍ وَهُوَ مَا إذَا اتَّخَذَتْهُ لِلتِّجَارَةِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : un homme achète un collier d'or à sa femme, qui le porte aussitôt. Que doit-il ?", choix: ["Un quarantième, car il l'a payé", "Un quarantième, car il est un homme", "La moitié", "Rien"], bonne: 3, explication: "« وَهُوَ مَا إذَا اتَّخَذَهُ لِزَوْجَتِهِ » (al-Ḥaṭṭāb) : là aussi, tous s'accordent." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "299" },
    alertes: [
      "La fiche donne la règle de l'école malikite. D'autres écoles peuvent dire autrement ; elles ne sont pas étudiées ici.",
      "« Comme un vêtement » est une image de notre part. Le « ص » de Mawāhib ne porte que « وَحُلِيٌّ ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 460 (Shamela 21604, page 459) ; témoins : al-Kharashī (91/536) ; al-Mawwāq (21611/872) ; ʿUlaysh (21614/568) ; Ibn ʿArafa (16968/408–409)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-17",
    kitab: "zak", bab: "01", fasl: "03", ordre: 17,
    titre: "Tant qu'ils ne sont pas brisés au point qu'il faille les refondre",
    titre_ar: "إنْ لَمْ يَتَهَشَّمْ",
    objectif: "Savoir à partir de quand un bijou abîmé redevient un simple morceau d'or.",
    matn: "إنْ لَمْ يَتَهَشَّمْ",
    regle_pratique: "Si un bijou est tellement écrasé qu'il faudrait le fondre pour le refaire, il est soumis à la zakât. L'année commence le jour où il a été écrasé, même si l'on compte le faire refaire.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Une chaîne rompue se ressoude. Un collier passé sous une roue, non : il n'en reste que de l'or tordu. Pour lui rendre une forme, il faudrait le fondre et tout recommencer. Ce n'est plus un bijou, c'est du métal, comme le تِبْر (tibr), l'or brut qui n'a pas encore été travaillé. Il perd donc sa dispense. La limite est là : peut-on le réparer sans le fondre ? Si oui, voir la fiche suivante. Si non, l'intention ne compte plus. « Je vais le faire refaire » n'y change rien. On ne donne pas tout de suite : on compte une année à partir de l'accident, puis on donne, si le poids atteint le minimum.",
    aqwal: [
      { auteur: "Ibn Yūnus (dans Mawāhib et chez al-Mawwāq)", avis: "La Mudawwana parle d'un bijou cassé, mais réparable. Écrasé, il est soumis à la zakât, une année après.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَجَبَتْ فِيهِ لِحَوْلٍ بَعْدَ تَهَشُّمِهِ لِأَنَّهُ صَارَ كَالتِّبْرِ وَسَوَاءٌ نَوَى إصْلَاحَهُ أَمْ لَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Ibn al-Mawwāz rapporte une phrase contraire : pas de zakât sur le tibr ni sur le bijou cassé que l'on veut réparer. Al-Ḥaṭṭāb pense que « tibr » y désigne peut-être un bijou écrasé ; il lui paraît peu probable qu'il s'agisse de l'or sorti de la mine."
    ],
    divergences: [],
    exemple: "Un incendie ravage la chambre de Farida. Ses bijoux d'or ont fondu en une masse informe, qui pèse vingt-quatre dinars. Elle veut en faire un nouveau collier, mais remet toujours à plus tard. Un an après l'incendie, elle donne six dixièmes de dinar.",
    erreurs_frequentes: [
      "Croire que l'intention de refaire le bijou suffit toujours.",
      "Compter l'année depuis l'achat du bijou."
    ],
    termes: [
      { ar: "تِبْر", translit: "tibr", def: "Or ou argent brut, qui n'est ni frappé en pièces ni travaillé en bijou." }
    ],
    quiz: [
      { q: "Comment reconnaît-on un bijou « écrasé », au sens de Khalīl ?", choix: ["Il est rayé", "Il a perdu une pierre", "On ne peut le refaire qu'en le fondant", "Il est démodé"], bonne: 2, explication: "« لَا يُمْكِنُ إصْلَاحُهُ إلَّا بِسَبْكِهِ » (al-Dardīr)." },
      { q: "Quand commence l'année pour ce bijou ?", choix: ["Le jour de l'achat", "Le jour où on l'a porté", "Le jour où on le fond", "Le jour où il a été écrasé"], bonne: 3, explication: "« بَعْدَ حَوْلٍ مِنْ يَوْمِ تَهَشَّمَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : ton collier est réduit en miettes d'or. Tu as pris rendez-vous pour le faire refaire. Une année passe. Que dois-tu ?", choix: ["Rien, tu veux le refaire", "La zakât, si le poids atteint le minimum", "La moitié", "Le prix du nouveau collier"], bonne: 1, explication: "« وَسَوَاءٌ نَوَى إصْلَاحَهُ أَمْ لَا » (al-Dardīr)." },
      { q: "À quoi compare-t-on le bijou écrasé ?", choix: ["À de l'or brut", "À un vêtement", "À une dette", "À une récolte"], bonne: 0, explication: "« لِأَنَّهُ كَالتِّبْرِ » (Ibn Yūnus, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "299" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 460 (Shamela 21604, page 459) ; témoins : al-Kharashī et al-ʿAdawī (91/536) ; al-Mawwāq (21611/872) ; ʿUlaysh (21614/568)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-18",
    kitab: "zak", bab: "01", fasl: "03", ordre: 18,
    titre: "Et tant que l'on n'a pas renoncé à les réparer",
    titre_ar: "وَلَمْ يَنْوِ عَدَمَ إصْلَاحِهِ",
    objectif: "Savoir quelle intention il faut avoir pour un bijou cassé.",
    matn: "وَلَمْ يَنْوِ عَدَمَ إصْلَاحِهِ",
    regle_pratique: "Un bijou cassé, mais réparable, n'échappe à la zakât que si tu as l'intention de le réparer. Si tu y as renoncé, ou si tu n'as rien décidé, il y est soumis.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Ici, tout dépend de ce que tu as en tête. Tu veux réparer ta bague : elle reste un bijou, rien n'est dû. Tu te dis « tant pis, je la garde pour l'or » : elle n'est plus un ornement, la zakât est due. Et si tu ne t'es rien dit ? La bague dort dans un tiroir, tu n'y penses pas. La lettre de Khalīl la dispense : il suffit de ne pas avoir renoncé. Al-Kharashī le suit. Mais al-Dardīr et ʿUlaysh corrigent : l'avis retenu est que la zakât est due. Pour eux, Khalīl aurait dû écrire « s'il a l'intention de le réparer ». Le résumé d'al-Dasūqī est simple. Deux cas sont dispensés : le bijou intact, et le bijou cassé que l'on veut réparer. Tout le reste est soumis à la zakât.",
    aqwal: [
      { auteur: "Khalīl ; al-Kharashī le suit", avis: "Sans intention précise, rien n'est dû, car l'on part de l'idée que rien n'est dû.", statut: "qawl" },
      { auteur: "Ce que laisse entendre la Mudawwana (al-Kharashī) ; avis retenu par al-Dardīr et ʿUlaysh", avis: "Sans intention de réparer, la zakât est due. Al-Dardīr et ʿUlaysh parlent d'avis « مُعْتَمَد », et non « rājiḥ ».", statut: "qawl" }
    ],
    muatamad: "Confirmé, contre la lettre de Khalīl : « وَالْمُعْتَمَدُ الزَّكَاةُ فِي الثَّانِيَةِ فَلَوْ قَالَ وَنَوَى إصْلَاحَهُ لَوَافَقَ الْمَذْهَبَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La lettre de Khalīl est plus large que celle de la Mudawwana, qui parle d'un bijou « gardé pour être réparé ». Al-Ḥaṭṭāb l'explique ainsi : pour Khalīl, celui qui n'a pas renoncé à la réparation est comme celui qui garde le bijou pour cela."
    ],
    divergences: [],
    exemple: "Kenza a deux bracelets d'or cassés. Pour le premier, elle a déjà choisi le bijoutier : rien n'est dû. Le second traîne depuis des années au fond d'une boîte ; elle ne sait pas ce qu'elle en fera. Celui-là compte. Elle regarde s'il atteint le minimum, avec l'or et l'argent qu'elle possède par ailleurs.",
    erreurs_frequentes: [
      "Croire qu'un bijou cassé est toujours dispensé.",
      "Se dire « je le réparerai un jour » sans en avoir vraiment l'intention."
    ],
    termes: [
      { ar: "حُلِيّ", translit: "houliyy", def: "Bijoux et ornements d'or ou d'argent." }
    ],
    quiz: [
      { q: "Ton bracelet est cassé et tu as décidé de ne pas le réparer. Que dit la règle ?", choix: ["Rien n'est dû", "Il faut le vendre", "Il faut le donner", "Il est soumis à la zakât"], bonne: 3, explication: "« فَإِنْ نَوَى عَدَمَ إصْلَاحِهِ فَالزَّكَاةُ » (al-Kharashī)." },
      { q: "Tu n'as rien décidé. Quel est l'avis retenu ?", choix: ["Il est soumis à la zakât", "Rien n'est dû", "On donne la moitié", "On demande au bijoutier"], bonne: 0, explication: "« وَهِيَ مَا إذَا تَكَسَّرَ وَلَمْ يَنْوِ شَيْئًا » (al-Dasūqī), le second cas d'al-Dardīr." },
      { q: "Quels bijoux restent dispensés, selon le résumé d'al-Dasūqī ?", choix: ["Tous les bijoux cassés", "Aucun bijou", "L'intact, et le cassé que l'on veut réparer", "Seulement ceux d'argent"], bonne: 2, explication: "« مَا إذَا كَانَ صَحِيحًا لَمْ يَتَكَسَّرْ أَوْ تَكَسَّرَ وَنَوَى إصْلَاحَهُ » (al-Dasūqī)." },
      { q: "Mise en situation : ta chaîne s'est rompue hier. Tu la portes au bijoutier la semaine prochaine. Que dois-tu ?", choix: ["Un quarantième tout de suite", "Rien", "Un quarantième dans un an", "Le prix de la chaîne"], bonne: 1, explication: "Tu veux la réparer : elle reste un bijou, comme si elle était intacte." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "299-300" },
    alertes: [
      "La règle pratique suit le muʿtamad, et non la lettre du matn.",
      "Pour ce cas, les textes lus ne disent pas quel jour commence l'année ; pour le bijou écrasé, c'est le jour où il l'a été (fiche 17).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 460 (Shamela 21604, page 459) ; témoins : al-Kharashī et al-ʿAdawī (91/536) ; al-Mawwāq (21611/873) ; ʿUlaysh (21614/568)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-274 */
]);
