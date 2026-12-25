/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 5 — v1.2
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl zak-01-03 (l'or et l'argent).
   v1.0 : unité 274 — zak-01-03-13 à -18, l'argent hérité ou légué, les dettes, le poids et la valeur, les bijoux (Mawāhib, t. 2,
          p. 297–300 ; al-Dardīr / al-Dasūqī, t. 1, p. 458–460) (2026-12-25) ; n° 1625 et 1626 ; témoins : al-Kharashī et al-ʿAdawī
          (91/535–536), al-Mawwāq (21611/869–873), ʿUlaysh (21614/566–568), at-Tawḍīḥ (14442/723), Ibn ʿArafa (16968/408–409).
   v1.1 : unité 275 — zak-01-03-18b à -23, les bijoux dispensés et ceux qui ne le sont pas (Mawāhib, t. 2, p. 299–301 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 460–461) (2026-12-25) ; n° 1627 et 1628 ; témoins : al-Kharashī et al-ʿAdawī
          (91/536–537), al-Mawwāq (21611/871–874), ʿUlaysh (21614/568–569), Ibn ʿArafa (16968/409–410).
   v1.2 : unité 276 — zak-01-03-24 à -29b, le gain d'un commerce, puis l'argent nouveau (Mawāhib, t. 2, p. 301–304 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 461–464) (2026-12-25) ; n° 1629 à 1631 ; témoins : al-Kharashī et al-ʿAdawī
          (91/537–540), al-Mawwāq (21611/875–878), ʿUlaysh (21614/569–571). */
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
  },
  /* FIN-UNITE-274 */
  /* Unité 275 — zak-01-03-18b à -23 : les bijoux dispensés, et ceux qui ne le sont pas */
  {
    id: "zak-01-03-18b",
    kitab: "zak", bab: "01", fasl: "03", ordre: 18,
    titre: "Même si le bijou permis appartient à un homme",
    titre_ar: "أَوْ كَانَ لِرَجُلٍ",
    objectif: "Savoir quels bijoux un homme peut posséder sans devoir la zakât dessus.",
    matn: "أَوْ كَانَ لِرَجُلٍ",
    regle_pratique: "Un homme ne doit pas la zakât sur sa bague d'argent, ni sur les bijoux qu'il possède pour que sa femme ou sa fille les portent dès maintenant.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien n'est dû sur ces bijoux."
    },
    explication: "La dispense des bijoux n'est pas réservée aux femmes. Un homme en profite dans deux cas. Premier cas : ce qu'il a le droit de porter lui-même. Les textes citent sa bague d'argent, le nez ou les dents en or qui remplacent les siens, l'ornement de son sabre et de son exemplaire du Coran. Second cas : les bijoux qui restent à lui, mais que portent sa femme ou sa fille. Al-Dardīr y met une condition : elles doivent être là, et en âge de se parer. Un bracelet acheté pour une fille à naître, ou encore trop petite, n'est pas dispensé. Pourquoi ? Personne ne le porte : il attend. Et s'il a donné le bijou à sa femme pour de bon ? Alors il est à elle, et l'on revient à la fiche 16.",
    aqwal: [
      { auteur: "Avis rapporté sans attribution par Ibn ʿAbd al-Barr (chez Ibn ʿArafa)", avis: "La zakât est due sur les bijoux d'un homme.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « اتَّخَذَهُ لِنَفْسِهِ كَخَاتَمٍ وَأَنْفٍ وَأَسْنَانٍ وَحِلْيَةِ مُصْحَفٍ وَسَيْفٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Un nez en or, ou un fil d'or qui tient les dents : pas de zakât (an-Nawādir, cité par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Une femme achète un sabre orné pour son mari : an-Nāṣir al-Laqānī laisse la question ouverte. Al-ʿAdawī penche pour la zakât, car ce sont d'ordinaire les hommes qui achètent des bijoux aux femmes, et non l'inverse (al-Dasūqī)."
    ],
    exemple: "Idris porte une bague d'argent. Il a aussi acheté un collier d'or que sa femme met chaque vendredi, et des bracelets pour sa fille, qui a deux ans : ils sont rangés jusqu'à ce qu'elle grandisse. Rien n'est dû sur la bague ni sur le collier. Les bracelets, eux, comptent pour la zakât.",
    erreurs_frequentes: [
      "Croire qu'un homme doit la zakât sur tout bijou qu'il achète.",
      "Se croire dispensé pour des bijoux achetés à un enfant encore trop petit pour les porter."
    ],
    termes: [
      { ar: "حُلِيّ", translit: "houliyy", def: "Bijoux et ornements d'or ou d'argent." }
    ],
    quiz: [
      { q: "Quel bijou d'homme est dispensé de zakât ?", choix: ["Un bracelet d'or qu'il porte", "Un lingot", "Sa bague d'argent", "Un collier qu'il veut vendre"], bonne: 2, explication: "« وَكَذَلِكَ خَاتَمُهُ الْفِضَّةُ » (al-Ḥaṭṭāb)." },
      { q: "Un homme possède un collier que sa femme porte. Que doit-il ?", choix: ["Rien", "Un quarantième", "La moitié d'un quarantième", "Un dixième"], bonne: 0, explication: "« إذَا كَانَتْ مَوْجُودَةً وَاتَّخَذَهُ لِتَلْبَسَهُ الْآنَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu achètes des bijoux d'or pour ta fille d'un an, à porter quand elle sera grande. Que dit la règle ?", choix: ["Rien n'est dû, c'est un cadeau", "Rien n'est dû, elle est ta fille", "Il est interdit de les acheter", "Ces bijoux comptent pour ta zakât"], bonne: 3, explication: "« فَإِنْ اتَّخَذَهُ لِمَنْ سَيُوجَدُ أَوْ لِمَنْ سَيَصْلُحُ لِصِغَرِهِ الْآنَ فَالزَّكَاةُ » (al-Dardīr)." },
      { q: "Un homme a perdu son nez et en porte un en or. Que doit-il ?", choix: ["Un quarantième", "Rien", "Le remplacer par de l'argent", "La zakât une seule fois"], bonne: 1, explication: "« وَمَنْ اتَّخَذَ أَنْفًا مِنْ ذَهَبٍ أَوْ رَبَطَ بِهِ أَسْنَانَهُ فَلَا زَكَاةَ فِيهِ » (an-Nawādir, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "299-300" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; al-Ḥaṭṭāb donne la règle dans son commentaire du segment 16.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 460 (Shamela 21604, page 459) ; témoins : al-Kharashī et al-ʿAdawī (91/536) ; al-Mawwāq (21611/872–873) ; ʿUlaysh (21614/568) ; Ibn ʿArafa (16968/409)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-19",
    kitab: "zak", bab: "01", fasl: "03", ordre: 19,
    titre: "Ou s'il est destiné à la location",
    titre_ar: "أَوْ كِرَاءٍ",
    objectif: "Savoir si l'on doit la zakât sur des bijoux que l'on loue ou que l'on prête.",
    matn: "أَوْ كِرَاءٍ",
    regle_pratique: "Une femme ne doit pas la zakât sur les bijoux de femme qu'elle loue ou qu'elle prête. Pour un homme qui loue des bijoux de femme, les savants de l'école sont partagés.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien n'est dû sur ces bijoux, sous la réserve des bijoux de femme loués par un homme."
    },
    explication: "Une femme possède une parure qu'elle loue pour les mariages. Elle en tire un gain. Est-ce du commerce ? Non, répond Khalīl. Louer n'est pas vendre : le bijou reste à elle. Al-Dasūqī dit que Khalīl a parlé de la location exprès, pour que l'on ne la confonde pas avec la vente. Le prêt gratuit suit la même règle (al-Lakhmī, dans Mawāhib). Reste un cas discuté : un homme qui loue des bracelets de femme. Lui n'a pas le droit de les porter. Pour les uns, cela ne change rien. Pour les autres, un bijou que son propriétaire ne peut pas porter n'est pas dispensé.",
    aqwal: [
      { auteur: "Al-Mudawwana (par Ibn ʿArafa et al-Mawwāq)", avis: "Rien sur les bijoux que des femmes ont pour les louer, comme la parure louée aux mariées.", statut: "non_precise" },
      { auteur: "Al-Dardīr, d'après ar-Ramāṣī", avis: "Rien sur les bijoux à louer, même si leur propriétaire est un homme.", statut: "rajih" },
      { auteur: "Al-Bājī, suivi par al-Kharashī et al-Bunānī", avis: "L'homme qui loue des bijoux de femme doit la zakât dessus.", statut: "mashhur" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Deux avis sont transmis de Mālik ; le plus clair est que la zakât est due.", statut: "qawl" }
    ],
    muatamad: "Confirmé si le propriétaire a le droit de porter le bijou : rien n'est dû. Pour l'homme qui loue des bijoux de femme, non tranché : al-Dardīr le dispense « عَلَى الْأَرْجَحِ خِلَافًا لِتَشْهِيرِ الْبَاجِيِّ » ; al-Bunānī retient l'avis contraire (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Le bijou destiné au prêt suit la même règle que le bijou à louer : « كَذَلِكَ مَا اُتُّخِذَ لِلْعَارِيَّةِ » (al-Lakhmī, cité par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Dasūqī présente les deux camps. Son maître al-ʿAdawī approuve ar-Ramāṣī ; al-Bunānī répond qu'il n'a pour appuis qu'at-Tawḍīḥ et Ibn al-Ḥājib, et juge l'avis d'al-Bājī conforme à la Mudawwana."
    ],
    exemple: "Zohra possède une ceinture et un diadème d'or. Chaque été, elle les loue à des mariées. Elle ne doit pas la zakât sur ces bijoux. Son voisin Hamid loue lui aussi des parures de mariée, qui lui appartiennent. Pour lui, les savants divergent ; il pose la question à une personne de science.",
    erreurs_frequentes: [
      "Confondre louer et vendre : le bijou à vendre est soumis à la zakât.",
      "Présenter le cas de l'homme comme réglé."
    ],
    termes: [
      { ar: "كِرَاء", translit: "kirâ'", def: "Location : laisser l'usage d'une chose contre un prix." },
      { ar: "إِعَارَة", translit: "iʿâra", def: "Prêt d'usage : on prête une chose pour s'en servir, puis on la rend." }
    ],
    quiz: [
      { q: "Pourquoi Khalīl parle-t-il des bijoux à louer ?", choix: ["Parce que la location est interdite", "Parce qu'ils coûtent plus cher", "Parce qu'ils sont en argent", "Pour qu'on ne les confonde pas avec les bijoux à vendre"], bonne: 3, explication: "« لِئَلَّا يُتَوَهَّمَ أَنَّهُ كَالْمَنْوِيِّ بِهِ التِّجَارَةُ » (al-Dasūqī)." },
      { q: "Une femme prête gratuitement ses bijoux à ses cousines. Que doit-elle dessus ?", choix: ["Un quarantième", "Rien", "La valeur du prêt", "Un quarantième par cousine"], bonne: 1, explication: "« كَذَلِكَ مَا اُتُّخِذَ لِلْعَارِيَّةِ » (al-Lakhmī, dans Mawāhib)." },
      { q: "Quel cas les savants de l'école discutent-ils ?", choix: ["L'homme qui loue des bijoux de femme", "La femme qui porte ses bijoux", "L'homme qui vend des bijoux", "La femme qui vend ses bijoux"], bonne: 0, explication: "« مَا يَتَّخِذُهُ الرَّجُلُ لِلْكِرَاءِ مِنْ حُلِيِّ النِّسَاءِ » (al-Dasūqī)." },
      { q: "Mise en situation : ta tante loue sa parure d'or pour les mariages. Elle te demande si elle doit la zakât dessus. Que dit la Mudawwana ?", choix: ["Oui, comme pour un commerce", "Oui, à chaque location", "Non", "Seulement si elle la loue cher"], bonne: 2, explication: "« لَا زَكَاةَ فِيمَا اتَّخَذْنَهُ لِيُكْرِينَهُ » (al-Mudawwana, par Ibn ʿArafa)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "300" },
    alertes: [
      "Le muʿtamad est discuté pour l'homme qui loue des bijoux de femme : la fiche ne tranche pas.",
      "La fiche parle du bijou lui-même, et non de l'argent reçu pour la location : les passages lus n'en disent rien ici.",
      "Le « ص » de Mawāhib porte « كِرَاءٌ » (n° 1608).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 460 (Shamela 21604, page 459) ; témoins : al-Kharashī et al-ʿAdawī (91/536) ; al-Mawwāq (21611/872–873) ; ʿUlaysh (21614/568) ; Ibn ʿArafa (16968/409)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-20",
    kitab: "zak", bab: "01", fasl: "03", ordre: 20,
    titre: "Mais on paie sur les objets d'or ou d'argent interdits",
    titre_ar: "إلَّا مُحَرَّمًا",
    objectif: "Savoir que la dispense des bijoux ne couvre pas les objets interdits.",
    matn: "إلَّا مُحَرَّمًا",
    regle_pratique: "Les objets d'or ou d'argent dont l'usage est interdit sont soumis à la zakât : la vaisselle, pour tous ; la bague ou le bracelet d'or, pour un homme.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "La dispense est un allègement pour ce que l'on porte avec le droit de le porter. Un objet interdit n'y a pas droit. Il redevient de l'or ou de l'argent comme un autre, et l'on compte son poids. Al-Kharashī distingue plusieurs sortes d'objets. Ceux qui sont interdits à l'homme : une bague d'or, un bracelet. Ceux qui sont interdits à tous, homme ou femme : un pot à khôl, son bâtonnet, de la vaisselle, un brûle-parfum en or ou en argent. Donner la zakât ne rend pas l'objet permis : ce sont deux questions séparées. La vaisselle d'or et d'argent est étudiée dans le livre de la pureté.",
    aqwal: [
      { auteur: "Al-Kharashī", avis: "La zakât est due sur les objets interdits, sans désaccord.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Tous les savants s'accordent : l'or et l'argent travaillés sous une forme interdite sont soumis à la zakât, comme les pièces et le métal brut.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « كَالْأَوَانِي وَالْمَبَاخِرِ وَمُكْحُلَةٍ وَمِرْوَدٍ وَلَوْ لِامْرَأَةٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Bisāṭī préfère le texte qui dit seulement « interdit », sans « à porter ». Il couvre alors aussi ce qui ne se porte pas, comme la vaisselle (cité par al-Ḥaṭṭāb).",
      "Les ornements d'or de la Kaʿba et des mosquées : Ibn Shaʿbān dit que l'imam en donne la zakât chaque année ; ʿAbd al-Ḥaqq pense qu'il n'y en a pas, car une mosquée n'a pas d'obligations religieuses."
    ],
    divergences: [
      "Les bijoux d'un petit garçon : pour al-Dasūqī et al-ʿAdawī, ils ne sont pas interdits, donc pas de zakât. Al-Ḥaṭṭāb note que Khalīl les range parmi les objets interdits, et que le désaccord sur la zakât suit ce désaccord-là."
    ],
    exemple: "Nassim a hérité il y a deux ans d'une chaîne d'or d'homme, qui pèse cinq dinars, et il la porte. Il possède aussi quinze dinars d'or en pièces. Il compte la chaîne avec le reste : cela fait vingt. Il donne un demi-dinar. Et il apprend au passage que cette chaîne ne lui est pas permise.",
    erreurs_frequentes: [
      "Croire que tout objet d'or que l'on porte est dispensé, même pour un homme.",
      "Penser que donner la zakât rend permis l'usage de l'objet."
    ],
    termes: [
      { ar: "إِنَاء", translit: "inâ'", def: "Récipient (pluriel : آنِيَة, أَوَانٍ)." }
    ],
    quiz: [
      { q: "Une femme possède un plateau d'argent pour servir à table. Est-il dispensé de zakât ?", choix: ["Non, la vaisselle d'argent est interdite à tous", "Oui, comme ses bijoux", "Oui, car c'est de l'argent et non de l'or", "Oui, si elle ne s'en sert pas"], bonne: 0, explication: "« أَوْ لِاقْتِنَاءٍ كَالْأَوَانِي لَهُمَا » (al-Kharashī) : interdit aux deux." },
      { q: "Un homme porte une bague d'or. Que dit la règle ?", choix: ["Elle est dispensée", "Elle est dispensée s'il est marié", "Elle est dispensée si elle est légère", "Elle compte pour la zakât"], bonne: 3, explication: "« كَخَاتَمِ ذَهَبٍ وَسِوَارٍ » (al-Kharashī), exemples d'objets interdits à l'homme." },
      { q: "Il donne la zakât dessus. La bague devient-elle permise ?", choix: ["Oui", "Non", "Oui, pour un an", "Oui, s'il donne le double"], bonne: 1, explication: "La zakât porte sur le métal ; l'interdiction de porter la bague demeure." },
      { q: "Mise en situation : tu hérites d'un service de couverts en argent massif, qui dépasse le minimum. Tu le gardes un an. Que fais-tu ?", choix: ["Rien, ce sont des objets de maison", "Rien, tu ne t'en sers pas", "Tu donnes la zakât sur son poids", "Tu donnes la zakât sur son prix d'antiquaire"], bonne: 2, explication: "« فَإِنَّهُ تَجِبُ زَكَاتُهُ بِلَا خِلَافٍ فِي ذَلِكَ » (al-Kharashī) ; on compte le poids (fiche 15c)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "300" },
    alertes: [
      "Le « ص » de Mawāhib porte « مُحَرَّمَ اللُّبْسِ » (n° 1609).",
      "Que la zakât ne rende pas l'objet permis est une précision de notre part, de même que la chaîne et les couverts : les textes citent la bague, le bracelet, la vaisselle, le pot à khôl.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 460 (Shamela 21604, page 459) ; témoins : al-Kharashī et al-ʿAdawī (91/536) ; al-Mawwāq (21611/873) ; ʿUlaysh (21614/568)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-20b",
    kitab: "zak", bab: "01", fasl: "03", ordre: 20,
    titre: "Et sur les bijoux que l'on garde en réserve pour plus tard",
    titre_ar: "أَوْ مُعَدًّا لِعَاقِبَةٍ",
    objectif: "Distinguer le bijou que l'on porte et le bijou gardé comme une épargne.",
    matn: "أَوْ مُعَدًّا لِعَاقِبَةٍ",
    regle_pratique: "Si tu gardes des bijoux non pour les porter, mais comme une réserve à vendre en cas de besoin, tu dois la zakât dessus, même si tu es une femme.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Deux femmes ont le même collier. La première le met. La seconde l'a rangé au fond d'un coffre et se dit : « Si un jour j'ai besoin d'argent, je le vendrai. » Pour la première, c'est une parure. Pour la seconde, c'est de l'argent de côté, qui a la forme d'un collier. La zakât vise la seconde. Khalīl parle de العَاقِبَة (al-ʿâqiba), la suite : ce que la vie réserve, les coups durs. L'intention peut aussi changer en route. Une femme a porté ses bijoux pendant quarante ans. Devenue âgée, elle ne les met plus et les garde pour ses vieux jours. À partir de là, la zakât est due, selon l'avis le plus répandu.",
    aqwal: [
      { auteur: "Avis le plus répandu (al-Kharashī, al-Dasūqī, ʿUlaysh)", avis: "La zakât est due sur les bijoux gardés en réserve, que l'on soit homme ou femme.", statut: "mashhur" },
      { auteur: "Avis rapporté sans attribution (al-ʿAdawī, al-Dasūqī)", avis: "La zakât n'est pas due.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq, d'après Ibn Yūnus)", avis: "Bijoux gardés dès le départ comme réserve : zakât. Bijoux portés, puis gardés en réserve avec l'âge : zakât par précaution.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَفِيهِ الزَّكَاةُ وَلَوْ لِامْرَأَةٍ أَعَدَّتْهُ بَعْدَ كِبَرِهَا لِعَاقِبَتِهَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Sur l'avis d'Ibn Ḥabīb pour la femme âgée : Ibn Yūnus rapporte le mot « par précaution », mais al-Bājī le cite sans ce mot (Ibn ʿArafa)."
    ],
    exemple: "Yamina a soixante-quinze ans. Elle ne porte plus ses bracelets d'or. Elle les garde dans une boîte, « pour le médecin ou pour un toit qui fuit ». Ils pèsent vingt-huit dinars. Un an après cette décision, elle donne sept dixièmes de dinar. Son autre collier, qu'elle met encore aux fêtes, ne compte pas.",
    erreurs_frequentes: [
      "Croire que tout bijou de femme est dispensé, quelle que soit la raison de le garder.",
      "Oublier que l'intention peut changer avec le temps."
    ],
    termes: [
      { ar: "عَاقِبَة", translit: "ʿâqiba", def: "La suite des choses ; ici, les besoins et les coups durs de l'avenir." }
    ],
    quiz: [
      { q: "Qu'est-ce qui rend ces bijoux soumis à la zakât ?", choix: ["Leur beauté", "On les garde comme réserve, et non pour les porter", "Leur ancienneté", "Le fait qu'ils soient en or"], bonne: 1, explication: "« الْمُتَّخَذَ لِلْعَاقِبَةِ أَيْ حَوَادِثِ الدَّهْرِ » (al-Kharashī)." },
      { q: "Une femme portait ses bijoux, puis les garde comme épargne dans sa vieillesse. Que dit l'avis le plus répandu ?", choix: ["La zakât est due", "Rien n'est dû, elle les a portés", "Rien n'est dû, elle est âgée", "La moitié est due"], bonne: 0, explication: "« كَمَا لَوْ كَانَ مُتَّخَذًا لِلِبَاسِهَا فَلَمَّا كَبِرَتْ اتَّخَذَتْهُ لِعَاقِبَتِهَا » (al-Kharashī)." },
      { q: "Mise en situation : tu achètes un gros bracelet d'or, que tu ne porteras jamais, « au cas où ». Que fais-tu au bout d'un an ?", choix: ["Rien, c'est un bijou", "Rien, tu n'as pas eu besoin de le vendre", "Tu donnes la zakât, si ton or atteint le minimum", "Tu le portes une fois pour en être dispensé"], bonne: 2, explication: "« لَكِنْ عُدَّةً لِلدَّهْرِ إنْ احْتَاجَتْ إلَى شَيْءٍ بَاعَتْهُ فَعَلَيْهَا زَكَاتُهُ » (Ibn Ḥabīb, par al-Mawwāq)." },
      { q: "Cette règle vaut-elle aussi pour les hommes ?", choix: ["Non, seulement pour les femmes", "Non, seulement pour les veuves", "Oui, mais seulement pour l'argent", "Oui"], bonne: 3, explication: "« سَوَاءٌ كَانَ لِرَجُلٍ أَوْ امْرَأَةٍ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "300" },
    alertes: [
      "Segment absent du « ص » de Mawāhib, et non commenté par al-Ḥaṭṭāb : la fiche suit al-Dardīr et les témoins ; la référence est celle des segments voisins.",
      "Les passages lus ne traitent pas du bijou que l'on porte tout en se disant qu'on pourrait le vendre un jour.",
      "Texte : ʿUlaysh (21614/568) porte « مُعَدًّى » ; lire « مُعَدًّا », « préparé », comme dans son propre texte de Khalīl et chez al-Dardīr (n° 1627).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 460–461 (Shamela 21604, pages 459–460) ; témoins : al-Kharashī et al-ʿAdawī (91/536) ; al-Mawwāq (21611/872–873) ; ʿUlaysh (21614/568) ; Ibn ʿArafa (16968/410)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-21",
    kitab: "zak", bab: "01", fasl: "03", ordre: 21,
    titre: "Et sur ceux que l'on garde pour les donner en dot",
    titre_ar: "أَوْ صَدَاقٍ",
    objectif: "Savoir ce que doit un homme sur les bijoux qu'il garde pour un mariage à venir.",
    matn: "أَوْ صَدَاقٍ",
    regle_pratique: "Un homme achète des bijoux d'or ou d'argent pour les offrir en dot à la femme qu'il épousera. Tant qu'il les garde, il doit la zakât dessus chaque année.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Ici, la « dot » est le صَدَاق (sadâq) : ce que le mari donne à sa femme pour le mariage. Un homme prépare le sien longtemps à l'avance, en bijoux. Personne ne les porte encore. Or, la dispense vient de là : du bijou porté aujourd'hui, et non de celui qui le sera un jour. Ibn Yūnus le dit bien : ce bijou n'est pas de ceux que l'homme porte, et il n'a pas encore atteint le but espéré. Al-Lakhmī étend la règle à d'autres attentes : le bijou qu'un homme réserve pour parer sa future épouse, ou sa fille quand elle sera grande. Le jour où l'épouse reçoit le bijou et le porte, la dispense commence (fiche 16).",
    aqwal: [
      { auteur: "Mālik et Ibn al-Qāsim (al-Lakhmī, dans Mawāhib)", avis: "La zakât est due sur ces bijoux.", statut: "mashhur" },
      { auteur: "Ashhab (al-Lakhmī, dans Mawāhib)", avis: "La zakât n'est pas due.", statut: "qawl" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Le premier avis est plus clair : l'or est soumis à la zakât par nature, et seul l'usage présent l'en dispense.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « إذَا اتَّخَذَهُ الرَّجُلُ لِأَجْلِ أَنْ يُصْدِقَهُ لِامْرَأَةٍ يَتَزَوَّجُهَا » : la zakât est due, « وَهَذَا هُوَ الْمَشْهُورُ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Une mère garde des bijoux pour une fille à naître ou encore petite. Rien n'est dû, selon ash-Shāmil (cité par al-ʿAdawī) : elle a le droit de les porter elle-même. Al-Lakhmī signale un désaccord (al-Mawwāq)."
    ],
    exemple: "Bilal a vingt-cinq ans et n'est pas encore marié. Il a acheté des bracelets d'or de vingt-deux dinars, pour les offrir à sa future femme. Un an passe : il donne la zakât. Deux ans après, il se marie et les lui remet. Elle les porte. Plus rien n'est dû dessus.",
    erreurs_frequentes: [
      "Croire que l'intention d'offrir dispense de la zakât.",
      "Confondre avec les bijoux de l'épouse, qui sont à elle."
    ],
    termes: [
      { ar: "صَدَاق", translit: "sadâq", def: "Don de mariage que le mari doit à sa femme ; on dit aussi « dot »." }
    ],
    quiz: [
      { q: "Un homme garde des bijoux pour les donner en dot. Qui doit la zakât, tant qu'ils sont chez lui ?", choix: ["Sa future femme", "Personne", "Lui", "Le père de la future femme"], bonne: 2, explication: "« تَجِبُ الزَّكَاةُ فِي الْحُلِيِّ إذَا اتَّخَذَهُ الرَّجُلُ لِيُصْدِقَهُ لِامْرَأَةٍ يَتَزَوَّجُهَا » (al-Kharashī)." },
      { q: "Qui n'est pas de cet avis ?", choix: ["Mālik", "Ashhab", "Ibn al-Qāsim", "Ibn Rushd"], bonne: 1, explication: "« فَتَجِبُ الزَّكَاةُ عِنْدَ مَالِكٍ وَابْنِ الْقَاسِمِ خِلَافًا لِأَشْهَبَ » (dans Mawāhib)." },
      { q: "Pourquoi ce bijou n'est-il pas dispensé, selon Ibn Rushd ?", choix: ["Il est trop lourd", "Il est neuf", "Il est destiné à une femme", "Il ne sert à personne pour l'instant"], bonne: 3, explication: "« وَلَا تَسْقُطُ إلَّا لِلِانْتِفَاعِ بِهِ فِي الْحَالِ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Mise en situation : tu te maries et remets les bijoux à ta femme, qui les porte. Que dois-tu dessus les années suivantes ?", choix: ["Rien", "Un quarantième chaque année", "Un quarantième la première année", "La moitié chacun"], bonne: 0, explication: "Ils sont à elle, et elle les porte : c'est le cas de la fiche 16." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "300" },
    alertes: [
      "Le « ص » de Mawāhib porte « صَدَاقًا » (n° 1608).",
      "Texte : al-Mawwāq (21611/872), sur la mère qui garde des bijoux pour sa fille, porte « لِأَنَّهَا مِمَّنْ لَا يَجُوزُ لَهَا اتِّخَاذُهُ », « car elle n'a pas le droit de les avoir » ; le raisonnement demande le contraire : lecture proposée, sans « لَا » (n° 1628).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 461 (Shamela 21604, page 460) ; témoins : al-Kharashī et al-ʿAdawī (91/536–537) ; al-Mawwāq (21611/872, 874) ; ʿUlaysh (21614/568) ; Ibn ʿArafa (16968/409)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-22",
    kitab: "zak", bab: "01", fasl: "03", ordre: 22,
    titre: "Et sur ceux que l'on destine à la vente",
    titre_ar: "أَوْ مَنْوِيًّا بِهِ التِّجَارَةُ",
    objectif: "Savoir que les bijoux destinés au commerce sont soumis à la zakât, et comment les compter.",
    matn: "أَوْ مَنْوِيًّا بِهِ التِّجَارَةُ",
    regle_pratique: "Les bijoux que l'on a pour les vendre avec un gain sont soumis à la zakât. On compte leur poids chaque année, avec l'or et l'argent que l'on possède par ailleurs.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "C'est l'exception la plus nette. Un bijou dans la vitrine d'un marchand n'est la parure de personne. Al-Kharashī dit que tous s'accordent là-dessus, et que l'homme et la femme sont à égalité. On compte le poids, pas le prix affiché (fiche 15c). Et si l'on change d'avis ? Une femme portait un collier et décide un jour d'en faire commerce. Pour al-Ḥaṭṭāb et al-Kharashī, le collier passe du côté du commerce ; l'année commence le jour de cette décision (al-Kharashī). Al-Bunānī n'est pas d'accord : une simple intention ne suffit pas à changer un bien personnel en marchandise.",
    aqwal: [
      { auteur: "Al-Mudawwana (par al-Mawwāq)", avis: "L'homme qui hérite de bijoux et les garde pour le commerce, ou pour un besoin futur, donne la zakât sur leur poids chaque année.", statut: "non_precise" },
      { auteur: "Ibn al-Ḥājib et d'autres (cités par al-Ḥaṭṭāb), al-Kharashī", avis: "La règle vaut aussi pour un bijou d'abord personnel, que l'on destine ensuite au commerce.", statut: "qawl" },
      { auteur: "Al-Bunānī (par al-Dasūqī)", avis: "Le bijou d'abord personnel ne devient pas soumis à la zakât par la seule intention d'en faire commerce.", statut: "qawl" }
    ],
    muatamad: "Confirmé pour le bijou acquis pour le commerce : « أَيْ الْبَيْعُ وَسَوَاءٌ كَانَ لِرَجُلٍ أَوْ امْرَأَةٍ فَالزَّكَاةُ » (al-Dardīr). Pour le bijou personnel que l'on destine ensuite au commerce, al-Dasūqī rapporte les deux avis sans trancher.",
    tarjih_hattab: null,
    tanbihat: [
      "On hérite d'un bijou sans intention précise. Pour Ibn al-Qāsim, la zakât est due, car l'or y est soumis tant qu'on ne s'en sert pas ; pour Ashhab, non (al-Lakhmī, cité par al-Ḥaṭṭāb). Al-ʿAdawī juge le premier avis le plus fort."
    ],
    divergences: [
      "Ibn Bashīr rapporte lui aussi qu'un bien personnel ne change pas par l'intention. Ibn ʿArafa dit ne pas connaître de texte qui appuie l'ajout d'Ibn al-Ḥājib sur le bijou hérité."
    ],
    exemple: "Leïla tient une petite bijouterie. Elle a en vitrine des bagues d'or qui pèsent ensemble quarante dinars. Elle en demande soixante. Au bout de l'année, elle donne un dinar : le quarantième du poids. L'alliance d'or qu'elle porte au doigt n'entre pas dans le compte.",
    erreurs_frequentes: [
      "Croire qu'une femme qui vend des bijoux est dispensée, parce que ce sont des bijoux.",
      "Mélanger ses bijoux personnels et ceux de la boutique."
    ],
    termes: [
      { ar: "تِجَارَة", translit: "tijâra", def: "Commerce : acheter pour revendre avec un gain." },
      { ar: "قِنْيَة", translit: "qinya", def: "Ce que l'on garde pour son usage, sans vouloir le revendre." }
    ],
    quiz: [
      { q: "Que disent les savants des bijoux gardés pour le commerce ?", choix: ["Ils sont en désaccord", "Tous s'accordent : la zakât est due", "Tous s'accordent : rien n'est dû", "Cela dépend si c'est un homme ou une femme"], bonne: 1, explication: "« تَجِبُ زَكَاتُهُ بِإِجْمَاعٍ سَوَاءٌ كَانَ لِرَجُلٍ أَوْ امْرَأَةٍ » (al-Kharashī)." },
      { q: "Sur quoi calcule-t-on ?", choix: ["Le prix en vitrine", "Le prix d'achat", "Le gain espéré", "Le poids"], bonne: 3, explication: "« أَيْ يُزَكِّي وَزْنَهُ كُلَّ عَامٍ » (al-Kharashī)." },
      { q: "Mise en situation : tu achètes des bracelets pour les revendre. Ils pèsent douze dinars. Tu as aussi dix dinars en pièces depuis un an. Au bout de l'année, sur combien donnes-tu ?", choix: ["Rien, chacun est sous le minimum", "Dix", "Vingt-deux", "Douze"], bonne: 2, explication: "On compte les deux ensemble : « أَوْ عِنْدَهُ مِنْ الذَّهَبِ وَالْفِضَّةِ مَا يُكْمِلُ النِّصَابَ » (al-Kharashī)." },
      { q: "Sur quel point les savants divergent-ils ?", choix: ["Le bijou personnel que l'on décide ensuite de vendre", "Le bijou acheté pour être vendu", "Le bijou porté par sa propriétaire", "La bague d'argent d'un homme"], bonne: 0, explication: "« إذَا اتَّخَذَ الْحُلِيَّ لِلْقِنْيَةِ ابْتِدَاءً ثُمَّ نَوَى بِهِ التِّجَارَةَ فَلَا زَكَاةَ » (al-Bunānī, par al-Dasūqī), contre al-Kharashī." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "300" },
    alertes: [
      "Le « ص » de Mawāhib porte « التِّجَارَةَ » (n° 1610).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 461 (Shamela 21604, page 460) ; témoins : al-Kharashī et al-ʿAdawī (91/537) ; al-Mawwāq (21611/874) ; ʿUlaysh (21614/568) ; Ibn ʿArafa (16968/410)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-22b",
    kitab: "zak", bab: "01", fasl: "03", ordre: 22,
    titre: "Même sertis de pierres : on paie sur le poids du métal, si les pierres se retirent sans dommage",
    titre_ar: "وَإِنْ رُصِّعَ بِجَوْهَرٍ وَزَكَّى الزِّنَةَ إنْ نُزِعَ بِلَا ضَرَرٍ",
    objectif: "Savoir compter un bijou soumis à la zakât quand il porte des pierres.",
    matn: "وَإِنْ رُصِّعَ بِجَوْهَرٍ وَزَكَّى الزِّنَةَ إنْ نُزِعَ بِلَا ضَرَرٍ",
    regle_pratique: "Un bijou soumis à la zakât porte des pierres ? Si on peut les enlever sans rien abîmer et sans frais, on les enlève, on pèse le métal, et on donne la zakât sur ce poids.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si l'on ne peut pas enlever les pierres sans dommage, on estime le poids du métal (fiche 23)."
    },
    explication: "Cette règle ne concerne que les bijoux des fiches précédentes : l'objet interdit, la réserve, la dot à venir, la marchandise. Le collier que sa propriétaire porte reste dispensé, avec ou sans pierres. Prenons un collier à vendre, en or, avec des perles. Les perles ne sont ni or ni argent. Peser le tout serait injuste : on compterait les perles pour de l'or. Khalīl demande donc de séparer. Deux conditions : ne rien casser, et ne rien payer à celui qui enlève les pierres. Et les pierres elles-mêmes ? Si elles sont à vendre, elles suivent les règles des marchandises. Sinon, on ne doit rien dessus.",
    aqwal: [
      { auteur: "Al-Mudawwana (par al-Mawwāq)", avis: "On donne la zakât sur l'or et l'argent du bijou, non sur les pierres, sauf quand on les vend.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « أَيْ وَزْنَ مَا فِيهِ مِنْ عَيْنٍ (إنْ نُزِعَ) الْجَوْهَرُ أَيْ أَمْكَنَ نَزْعُهُ (بِلَا ضَرَرٍ) أَيْ فَسَادٍ أَوْ غُرْمٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Peu importe que les pierres vaillent plus ou moins que l'or (al-Kharashī)."
    ],
    divergences: [],
    exemple: "Un marchand a dans son stock un pendentif d'or. La pierre est tenue par une petite vis. Il la dévisse, pèse l'or seul et trouve trente dinars. Il donne trois quarts de dinar, puis remet la pierre en place. Pour la pierre, il suit la règle des marchandises.",
    erreurs_frequentes: [
      "Peser le bijou avec ses pierres.",
      "Appliquer cette règle au collier que l'on porte, qui est dispensé."
    ],
    termes: [
      { ar: "تَرْصِيع", translit: "tarsîʿ", def: "Sertissage : fixer des pierres sur un bijou." },
      { ar: "جَوْهَر", translit: "jawhar", def: "Pierre précieuse (perle, rubis, émeraude…)." }
    ],
    quiz: [
      { q: "Sur quoi donne-t-on la zakât, pour un collier d'or à vendre orné de perles ?", choix: ["Le poids du collier entier", "Le poids des perles", "Le nombre de perles", "Le poids de l'or seul"], bonne: 3, explication: "« أَيْ وَزْنَ مَا فِيهِ مِنْ عَيْنٍ » (al-Dardīr)." },
      { q: "Que veut dire « sans dommage » pour les commentateurs ?", choix: ["Sans perdre de temps", "Sans le dire au client", "Sans rien casser et sans frais", "Sans toucher l'or"], bonne: 2, explication: "« أَيْ فَسَادٍ أَوْ غُرْمٍ » (al-Dardīr) : ni dégât, ni dépense." },
      { q: "Les pierres d'un bijou gardé en réserve, et non pour le commerce, sont-elles soumises à la zakât ?", choix: ["Non", "Oui, au quarantième", "Oui, au dixième", "Oui, si elles sont rares"], bonne: 0, explication: "« وَإِلَّا فَلَا زَكَاةَ فِيهَا أَصْلًا » (al-Dasūqī, d'après al-ʿAdawī)." },
      { q: "Mise en situation : ta mère porte chaque semaine une bague d'or ornée d'un rubis. Doit-elle enlever la pierre pour peser l'or ?", choix: ["Oui, chaque année", "Non, cette bague est dispensée", "Oui, une seule fois", "Oui, si le rubis est gros"], bonne: 1, explication: "La règle vise seulement « الْمُحَرَّمُ وَالْمُعَدُّ لِلْعَاقِبَةِ وَالصَّدَاقِ وَالْمَنْوِيُّ بِهِ التِّجَارَةُ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "300" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; al-Ḥaṭṭāb en parle avec le segment suivant.",
      "Al-Kharashī imprime « رَصَّعَ » (n° 1611).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 461 (Shamela 21604, page 460) ; témoins : al-Kharashī et al-ʿAdawī (91/537) ; al-Mawwāq (21611/871, 874) ; ʿUlaysh (21614/569)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-23",
    kitab: "zak", bab: "01", fasl: "03", ordre: 23,
    titre: "Sinon, on estime ce poids",
    titre_ar: "وَإِلَّا تَحَرَّى",
    objectif: "Savoir que faire quand on ne peut pas peser le métal à part.",
    matn: "وَإِلَّا تَحَرَّى",
    regle_pratique: "Si l'on ne peut pas enlever les pierres, ou seulement en abîmant le bijou ou en payant, on estime avec soin le poids de l'or ou de l'argent, et on donne la zakât sur cette estimation.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "La loi ne demande pas de casser un bijou pour le peser. Quand l'or et la pierre ne se séparent pas, on estime. Faut-il recommencer chaque année ? Al-Dasūqī répond avec bon sens. Si le bijou sert et s'use, oui, car il perd un peu de métal. Sinon, l'estimation de la première année suffit pour les suivantes. Et les pierres, quand le bijou est une marchandise ? Al-Ḥaṭṭāb l'explique. Le marchand qui vend au fil des jours évalue les pierres chaque année et donne la zakât sur leur valeur. Celui qui garde sa marchandise en attendant un bon prix ne donne rien pour elles avant la vente. Ce jour-là, il cherche quelle part du prix revient aux pierres, et donne la zakât sur cette part.",
    aqwal: [
      { auteur: "Al-Mudawwana (par al-Kharashī)", avis: "On estime le métal et l'on donne la zakât dessus chaque année, qu'il compte plus ou moins que les pierres.", statut: "mashhur" },
      { auteur: "Premier avis contraire, sans attribution (al-ʿAdawī)", avis: "Tout le bijou est traité comme une marchandise.", statut: "qawl" },
      { auteur: "Second avis contraire, sans attribution (al-ʿAdawī)", avis: "La plus petite partie suit la plus grande.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « بِأَنْ لَمْ يُمْكِنْ نَزْعُهُ أَوْ أَمْكَنَ بِضَرَرٍ (تَحَرَّى) مَا فِيهِ مِنْ الْعَيْنِ وَزَكَّاهُ » (al-Dardīr).",
    tarjih_hattab: "Pour partager le prix de vente, il approuve ʿAbd al-Ḥaqq : on compare la valeur des pierres et celle du métal travaillé, et non leurs poids (« وَهُوَ ظَاهِرٌ »).",
    tanbihat: [
      "Tout cela suppose que le bijou soit une marchandise. Sinon, le prix des pierres n'est pas soumis à la zakât (al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Des bagues d'or serties, achetées pour le commerce et gardées en attendant un bon prix, se vendent cent dinars. Sans leurs pierres, elles en vaudraient soixante ; les pierres seules, vingt. Les pierres font donc un quart du total. Un quart du prix leur revient : vingt-cinq dinars. Le marchand donne la zakât sur ces vingt-cinq. Pour l'or, il l'a déjà donnée chaque année, sur le poids estimé. (Calcul d'al-ʿAdawī.)",
    erreurs_frequentes: [
      "Ne rien donner, sous prétexte qu'on ne peut pas peser.",
      "Casser le bijou pour obtenir un poids exact."
    ],
    termes: [
      { ar: "تَحَرٍّ", translit: "taharrin", def: "Estimation : chercher le plus probable quand on ne peut pas être sûr." }
    ],
    quiz: [
      { q: "Les pierres d'un bijou soumis à la zakât ne s'enlèvent qu'en les cassant. Que fait-on ?", choix: ["On estime le poids du métal", "On les casse", "On ne donne rien", "On pèse le tout"], bonne: 0, explication: "« فَيُتَحَرَّى زِنَةُ مَا فِيهِ مِنْ النَّقْدِ فَيُزَكِّيهِ » (al-Ḥaṭṭāb)." },
      { q: "Le bijou reste dans un coffre et ne s'use pas. Faut-il refaire l'estimation chaque année ?", choix: ["Oui, toujours", "Non, celle de la première année suffit", "Oui, deux fois par an", "Oui, par deux personnes"], bonne: 1, explication: "« وَإِلَّا اكْتَفَى بِالتَّحَرِّي فِي أَوَّلِ عَامٍ » (al-Dasūqī)." },
      { q: "À la vente, comment calcule-t-on la part du prix qui revient aux pierres ?", choix: ["D'après leur poids", "D'après leur nombre", "D'après leur couleur", "D'après leur valeur"], bonne: 3, explication: "« عَلَى قِيمَةِ الْحِجَارَةِ وَقِيمَةِ مَا فِيهَا مِنْ الْحِلْيَةِ لَا عَلَى وَزْنِ ذَلِكَ » (ʿAbd al-Ḥaqq, dans Mawāhib)." },
      { q: "Mise en situation : tu gardes en réserve une broche d'or dont les pierres ne s'enlèvent pas. Un bijoutier estime l'or à vingt-quatre dinars. Que fais-tu au bout d'un an ?", choix: ["Rien, on ne peut pas la peser", "Tu donnes sur le prix de la broche", "Tu donnes la zakât sur vingt-quatre dinars", "Tu enlèves les pierres quand même"], bonne: 2, explication: "« وَإِنْ لَمْ يَكُنْ نَزْعُهُ بِلَا ضَرَرٍ » (al-Ḥaṭṭāb) : on s'en tient à l'estimation." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "300-301" },
    alertes: [
      "Les deux sortes de marchands sont étudiées plus loin, avec la zakât du commerce.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 461 (Shamela 21604, page 460) ; témoins : al-Kharashī et al-ʿAdawī (91/537) ; al-Mawwāq (21611/871, 874) ; ʿUlaysh (21614/569)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-275 */
  /* Unité 276 — zak-01-03-24 à -29b : le gain d'un commerce, puis l'argent nouveau */
  {
    id: "zak-01-03-24",
    kitab: "zak", bab: "01", fasl: "03", ordre: 24,
    titre: "Le gain d'un commerce suit l'année de son capital",
    titre_ar: "وَضُمَّ الرِّبْحُ لِأَصْلِهِ",
    objectif: "Savoir quand donner la zakât sur ce que l'on gagne en vendant.",
    matn: "وَضُمَّ الرِّبْحُ لِأَصْلِهِ",
    regle_pratique: "Ce que tu gagnes en vendant suit l'année de l'argent que tu avais au départ. Quand cette année se termine, tu donnes la zakât sur le tout, même si le gain date d'hier.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Faut-il attendre un an pour chaque gain ? Non : un commerçant n'en finirait pas. Khalīl rattache le رِبْح (ribh), le gain, à son capital. La Mudawwana compare avec un troupeau : les petits suivent l'année de leurs mères. Al-Dardīr donne un cas étonnant. Un homme possède un seul dinar le premier mouharram. Il fait du commerce, et ce dinar devient vingt. Son année finit le premier mouharram suivant. Un dinar tout seul n'était pourtant pas soumis à la zakât. Et si l'on n'atteint le minimum qu'après la fin de l'année ? On donne la zakât le jour où on l'atteint, et ce jour devient la nouvelle date (al-Dasūqī). Attention au mot « gain » : il s'agit de ce que l'on a acheté pour le revendre. La vente d'un objet personnel suit une autre règle (fiche 28).",
    aqwal: [
      { auteur: "Ibn al-Qāsim, al-Mudawwana", avis: "Le gain suit l'année de son capital, que celui-ci atteigne le minimum ou non.", statut: "mashhur" },
      { auteur: "Ibn ʿAbd al-Ḥakam (par al-Dasūqī et ʿUlaysh)", avis: "Une nouvelle année commence pour le gain, comme pour un cadeau.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « أَيْ لِحَوْلِ أَصْلِهِ وَلَوْ أَقَلَّ مِنْ نِصَابٍ وَلَا يَسْتَقْبِلُ بِهِ مِنْ حِينِ ظُهُورِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "L'année est finie, la zakât n'a pas encore été donnée, et l'on achète une marchandise que l'on revend avec un gain. Si l'argent de départ atteignait le minimum, on donne sur lui seul ; le gain attend l'année suivante. S'il ne l'atteignait pas, on donne sur le tout le jour de la vente (al-Ḥaṭṭāb, d'après la transmission d'Ibn al-Qāsim)."
    ],
    divergences: [],
    exemple: "Au début de rajab, Salim a dix dinars. Il achète et revend des tissus toute l'année. Une semaine avant la fin, il n'a encore que quinze dinars. Puis une belle vente le porte à vingt-quatre. Au rajab suivant, il donne la zakât sur vingt-quatre dinars : six dixièmes de dinar.",
    erreurs_frequentes: [
      "Compter une année à part pour chaque vente.",
      "Ne donner que sur l'argent de départ, en oubliant le gain."
    ],
    termes: [
      { ar: "رِبْح", translit: "ribh", def: "Gain : ce que le prix de vente d'une marchandise dépasse de son prix d'achat." },
      { ar: "تِجَارَة", translit: "tijâra", def: "Commerce : acheter pour revendre avec un gain." }
    ],
    quiz: [
      { q: "Tu commerces depuis onze mois. Tu fais un gain aujourd'hui. Quand donnes-tu la zakât dessus ?", choix: ["Dans un an", "Dans un mois, avec ton capital", "Jamais", "Aujourd'hui"], bonne: 1, explication: "« لِأَنَّ رِبْحَ الْمَالِ مِنْهُ وَحَوْلَهُ حَوْلُ أَصْلِهِ » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Le capital de départ n'atteignait pas le minimum. Le gain suit-il quand même son année ?", choix: ["Non, jamais", "Non, il faut une nouvelle année", "Seulement si le gain est en or", "Oui"], bonne: 3, explication: "« كَانَ الْأَصْلُ نِصَابًا أَمْ لَا » (al-Mudawwana, par al-Mawwāq)." },
      { q: "À quoi la Mudawwana compare-t-elle le gain ?", choix: ["Aux petits d'un troupeau", "À une récolte", "À un trésor", "À une dette"], bonne: 0, explication: "« كَوِلَادَةِ الْمَاشِيَةِ » (al-Mawwāq)." },
      { q: "Mise en situation : ton année s'est finie avec quinze dinars. Un mois plus tard, une vente te porte à vingt-deux. Que fais-tu ?", choix: ["Tu attends onze mois", "Tu ne donnes que sur sept", "Tu donnes la zakât sur vingt-deux tout de suite", "Tu donnes sur quinze"], bonne: 2, explication: "« فَإِنْ تَمَّ النِّصَابُ بِالرِّبْحِ بَعْدَ الْحَوْلِ زُكِّيَ حِينَئِذٍ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "301-302" },
    alertes: [
      "La fiche parle de l'argent en main après la vente. La marchandise encore en stock est étudiée plus loin.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 461 (Shamela 21604, page 460) ; témoins : al-Kharashī et al-ʿAdawī (91/537–538) ; al-Mawwāq (21611/875) ; ʿUlaysh (21614/569)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-24b",
    kitab: "zak", bab: "01", fasl: "03", ordre: 24,
    titre: "De même pour ce que rapporte un bien que l'on a loué afin de le relouer",
    titre_ar: "كَغَلَّةِ مُكْتَرًى لِلتِّجَارَةِ",
    objectif: "Savoir compter l'année pour l'argent gagné en relouant un bien.",
    matn: "كَغَلَّةِ مُكْتَرًى لِلتِّجَارَةِ",
    regle_pratique: "Tu loues un bien exprès pour le relouer à d'autres. Ce que cela te rapporte suit l'année de l'argent que tu as payé, comme un gain de commerce.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Un homme prend une maison en location, non pour y vivre, mais pour la relouer plus cher. Qu'a-t-il acheté ? L'usage de la maison. Que vend-il ? Ce même usage. Il a donc acheté pour revendre : c'est un commerce, et son loyer est un gain. Mais Khalīl pèse ses mots, et deux cas voisins sont différents. Premier cas : on a acheté la maison elle-même, pour en faire commerce, et on la loue en attendant de la vendre. Second cas : on louait la maison pour y habiter, puis un imprévu fait qu'on la reloue. Dans ces deux cas, le loyer est de l'argent nouveau : on compte une année à partir du jour où on le reçoit.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (al-Kharashī, al-Dasūqī)", avis: "Ce loyer est un gain ; il suit l'année de l'argent payé.", statut: "mashhur" },
      { auteur: "Ashhab (al-Kharashī, al-Dasūqī)", avis: "Ce loyer est de l'argent nouveau : une année à partir de sa réception.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَتُضَمُّ لِلْأَصْلِ فَيَكُونُ حَوْلُهَا حَوْلَ الْأَصْلِ وَلَوْ كَانَ أَقَلَّ مِنْ نِصَابٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Ibn Bashīr dit qu'il n'y a pas de désaccord sur ce point (al-Mawwāq) ; al-Kharashī et al-Dasūqī rapportent pourtant celui d'Ashhab."
    ],
    exemple: "Fouad donne sa zakât chaque année en ramadan. En dhou al-qaʿda, il paie vingt dinars pour louer un grand local, qu'il reloue aussitôt à des artisans. Un mois après, il a reçu vingt-six dinars. Au ramadan suivant, il donne la zakât dessus, sans attendre une année depuis le loyer.",
    erreurs_frequentes: [
      "Étendre la règle au loyer d'une maison dont on est propriétaire.",
      "L'étendre au logement que l'on habitait et que l'on reloue par hasard."
    ],
    termes: [
      { ar: "غَلَّة", translit: "ghalla", def: "Ce que rapporte un bien que l'on garde : loyer, fruits d'un arbre…" },
      { ar: "كِرَاء", translit: "kirâ'", def: "Location : laisser l'usage d'une chose contre un prix." }
    ],
    quiz: [
      { q: "Pourquoi ce loyer est-il considéré comme un gain de commerce ?", choix: ["Parce qu'il est élevé", "Parce que toute location est un commerce", "Parce que la maison lui appartient", "Parce qu'il a acheté l'usage du bien pour le revendre"], bonne: 3, explication: "« لِأَنَّهُ إنَّمَا اشْتَرَى مَنَافِعَ الدَّارِ بِقَصْدِ الرِّبْحِ وَالتِّجَارَةِ » (al-Dasūqī)." },
      { q: "Tu as acheté une maison pour la revendre, et tu la loues en attendant. Quand commence l'année du loyer ?", choix: ["Le jour où tu le reçois", "Le jour de l'achat", "Le jour de la revente", "Le premier mouharram"], bonne: 0, explication: "« فَإِنَّهُ يَسْتَقْبِلُ بِهَا حَوْلًا بَعْدَ قَبْضِهَا » (al-Dardīr)." },
      { q: "Qui compte une nouvelle année pour le loyer d'un bien reloué ?", choix: ["Ibn al-Qāsim", "Khalīl", "Ashhab", "Al-Dardīr"], bonne: 2, explication: "« خِلَافًا لِأَشْهَبَ الْقَائِلِ أَنَّ غَلَّةَ الْمُكْتَرِي لِلتِّجَارَةِ فَائِدَةٌ » (al-Dasūqī)." },
      { q: "Mise en situation : tu loues un appartement pour y vivre. Tu pars six mois et tu le reloues. Quelle règle suit cet argent ?", choix: ["Celle du gain de commerce", "Une année à partir de sa réception", "Aucune zakât, jamais", "La zakât tout de suite"], bonne: 1, explication: "« أَوْ مُكْتَرًى لِلْقِنْيَةِ فَأَكْرَاهُ لِأَمْرٍ حَدَثَ » (al-Dardīr) : c'est de l'argent nouveau." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "301-302" },
    alertes: [
      "Segment absent du « ص » de Mawāhib, et non commenté par al-Ḥaṭṭāb : la fiche suit al-Dardīr et les témoins ; la référence est celle des segments voisins.",
      "La fiche parle seulement de la zakât. Si un contrat de location interdit de relouer, c'est une autre question.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 461–462 (Shamela 21604, pages 460–461) ; témoins : al-Kharashī et al-ʿAdawī (91/538) ; al-Mawwāq (21611/875) ; ʿUlaysh (21614/569)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-25",
    kitab: "zak", bab: "01", fasl: "03", ordre: 25,
    titre: "Même si le capital est emprunté et que l'on n'a rien d'autre pour le rendre",
    titre_ar: "وَلَوْ رِبْحَ دَيْنٍ لَا عِوَضَ لَهُ عِنْدَهُ",
    objectif: "Savoir ce que l'on doit sur un gain fait avec de l'argent emprunté.",
    matn: "وَلَوْ رِبْحَ دَيْنٍ لَا عِوَضَ لَهُ عِنْدَهُ",
    regle_pratique: "Tu commerces avec de l'argent emprunté, et tu n'as rien d'autre pour le rendre. Un an après l'emprunt, mets de côté ce que tu dois. Si ton gain, à lui seul, atteint le minimum, tu donnes la zakât sur ce gain.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si le gain seul n'atteint pas le minimum, rien n'est dû, même si gain et emprunt réunis l'atteignent (al-Dasūqī)."
    },
    explication: "Peut-on devoir la zakât sur un gain, quand le capital n'est même pas à soi ? Oui. Tu empruntes vingt dinars, tu les fais travailler un an, et tu en retires cinquante. Vingt retournent au prêteur. Les trente autres sont bien à toi, et ils dépassent le minimum. Leur année n'a pas commencé le jour du gain, mais le jour de l'emprunt, car depuis ce jour tu répondais de cet argent. Tu achètes à crédit au lieu d'emprunter ? L'année part alors du jour de l'achat. Si tu as par ailleurs de quoi rembourser, c'est encore plus simple : tu donnes sur les cinquante (al-Dardīr).",
    aqwal: [
      { auteur: "Ibn al-Qāsim, et l'avis auquel Mālik est revenu (par al-Mawwāq)", avis: "On donne la zakât sur le gain, un an après l'emprunt ou l'achat à crédit.", statut: "mashhur" },
      { auteur: "Mālik, transmis par Ibn Wahb (al-Bājī, par al-Mawwāq)", avis: "Ce gain est de l'argent nouveau : une nouvelle année commence.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنَّهُ يُزَكِّي لِثَلَاثِينَ مِنْ يَوْمِ السَّلَفِ أَوْ الشِّرَاءِ وَأَوْلَى إنْ كَانَ عِنْدَهُ عِوَضٌ وَيُزَكِّي الْخَمْسِينَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Ibn Rushd distingue les départs : emprunt d'argent, le jour de l'emprunt ; emprunt d'une marchandise, le jour où l'on commence à en faire commerce ; achat à crédit pour le commerce, le jour de l'achat.",
      "La marchandise achetée n'a pas besoin de rester un an chez toi. C'est l'année de l'emprunt qui compte (al-Ḥaṭṭāb, contre ce que laisse entendre at-Tawḍīḥ).",
      "On te confie de l'argent à faire travailler, sans que tu en répondes : pour ton gain, tous sont d'accord, une nouvelle année commence."
    ],
    divergences: [
      "Al-Dasūqī et ʿUlaysh attribuent à Ashhab l'avis de la nouvelle année. Mais al-Bājī rapporte d'Ashhab, d'après Mālik, que l'on donne la zakât sur le gain dès la vente, après une année (al-Mawwāq)."
    ],
    exemple: "Le 10 chaʿban, Rayan emprunte cent dinars à son oncle, sans intérêt. Il n'a rien d'autre. Il achète des outils, les revend, recommence. Le 10 chaʿban suivant, il a cent trente dinars. Il en met cent de côté pour son oncle, et donne la zakât sur trente : trois quarts de dinar.",
    erreurs_frequentes: [
      "Se croire dispensé parce que le capital est emprunté.",
      "Compter l'argent emprunté avec le gain pour atteindre le minimum, quand on n'a rien d'autre."
    ],
    termes: [
      { ar: "قَرْض", translit: "qard", def: "Prêt : remettre une chose à quelqu'un, à charge d'en rendre l'équivalent." },
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." }
    ],
    quiz: [
      { q: "Tu empruntes cinquante dinars, ton seul argent. Un an après, tu en as soixante-quinze. Sur quoi donnes-tu ?", choix: ["Sur vingt-cinq", "Sur soixante-quinze", "Sur cinquante", "Sur rien"], bonne: 0, explication: "« قَضَى الْمِائَةَ وَزَكَّى مَا بَقِيَ إنْ كَانَ مَا بَقِيَ تَجِبُ فِيهِ الزَّكَاةُ » (Mālik, dans Mawāhib) : on rend, puis on donne sur le reste." },
      { q: "De quel jour part l'année, pour de l'argent emprunté ?", choix: ["Du jour de la vente", "Du jour où tu rembourses", "Du jour de l'emprunt", "Du jour où tu fais tes comptes"], bonne: 2, explication: "« مَحْسُوبٌ مِنْ يَوْمِ تَسَلَّفَ الدَّنَانِيرَ » (Ibn Rushd, dans Mawāhib)." },
      { q: "Tu as emprunté vingt dinars et gagné douze. Tu n'as rien d'autre. Que dois-tu ?", choix: ["La zakât sur trente-deux", "Rien", "La zakât sur douze", "La zakât sur vingt"], bonne: 1, explication: "« أَنَّ الرِّبْحَ هُنَا لَا بُدَّ أَنْ يَكُونَ نِصَابًا فَأَكْثَرَ » (al-Ḥaṭṭāb) : douze ne suffit pas." },
      { q: "Mise en situation : tu empruntes vingt dinars pour commercer. Tu possèdes aussi des marchandises qui couvrent la dette. Un an après, tu as cinquante dinars. Sur quoi donnes-tu ?", choix: ["Sur vingt", "Sur trente", "Sur rien", "Sur cinquante"], bonne: 3, explication: "« وَيُزَكِّي الْخَمْسِينَ » (al-Dardīr) : tu as de quoi rembourser." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "301-302" },
    alertes: [
      "La fiche parle de la zakât, non de la façon d'emprunter. « Sans intérêt », dans l'exemple, est une précision de notre part.",
      "Texte : al-Mawwāq (21611/876) glisse « وَتَجَرَ فِيهَا مِنْ يَوْمِ تَسَلَّفَ الدَّنَانِيرَ » au milieu d'un achat à crédit, où il n'est pas question d'emprunt ; ces mots semblent venir de la phrase d'Ibn Rushd, juste avant (n° 1629).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 462 (Shamela 21604, page 461) ; témoins : al-Kharashī et al-ʿAdawī (91/538) ; al-Mawwāq (21611/875–876) ; ʿUlaysh (21614/569)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-26",
    kitab: "zak", bab: "01", fasl: "03", ordre: 26,
    titre: "On ajoute aussi au gain l'argent dépensé après la fin de l'année, une fois la marchandise achetée",
    titre_ar: "وَلِمُنْفَقٍ بَعْدَ حَوْلِهِ مَعَ أَصْلِهِ وَقْتَ الشِّرَاءِ",
    objectif: "Comprendre un cas où l'argent déjà dépensé compte encore.",
    matn: "وَلِمُنْفَقٍ بَعْدَ حَوْلِهِ مَعَ أَصْلِهِ وَقْتَ الشِّرَاءِ",
    regle_pratique: "Ton argent est sous le minimum, et son année est passée. Tu en utilises une partie pour acheter une marchandise, puis tu dépenses le reste. À la vente, tu ajoutes ce reste au prix reçu. Si le total atteint le minimum, tu donnes la zakât.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si la dépense a eu lieu avant l'achat, ou avant la fin de l'année, on ne l'ajoute pas (al-Dasūqī)."
    },
    explication: "Voici le cas, avec les nombres d'al-Dardīr. Tu as dix dinars depuis un an. Avec cinq, tu achètes une marchandise. Ensuite, tu dépenses les cinq autres. Puis tu vends la marchandise quinze dinars. Tu n'as que quinze dinars en main, moins que le minimum. Pourtant, tu donnes la zakât sur vingt. Pourquoi ? Pour Ibn al-Qāsim, le gain ne naît pas le jour de la vente. Il était déjà là, caché dans la marchandise, dès l'achat. La vente l'a seulement montré. Or, ce jour-là, tu avais encore les cinq autres : quinze et cinq, cela fait vingt. Si tu avais dépensé les cinq avant l'achat, les deux sommes ne se seraient jamais trouvées ensemble.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, al-Mudawwana", avis: "On ajoute ce qui a été dépensé après l'achat, et cela seul.", statut: "mashhur" },
      { auteur: "Al-Mughīra (al-Kharashī, al-ʿAdawī)", avis: "Le gain est censé exister dès la fin de l'année : on ajoute aussi ce qui a été dépensé entre cette date et l'achat.", statut: "qawl" },
      { auteur: "Ashhab (al-Kharashī, al-ʿAdawī)", avis: "Le gain n'existe que le jour où on le reçoit : on n'ajoute pas ce qui a été dépensé avant.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَوْ أَنْفَقَ الْخَمْسَةَ قَبْلَ شِرَاءِ السِّلْعَةِ فَلَا زَكَاةَ إلَّا إذَا بَاعَهَا بِنِصَابٍ » (al-Dardīr).",
    tarjih_hattab: "Sur la grammaire de Khalīl : il propose de comprendre que le gain est « compté comme présent au moment de l'achat », plutôt que de lire « au moment de » comme « après ».",
    tanbihat: [
      "Si l'argent a été dépensé avant la fin de l'année, tous s'accordent à ne pas l'ajouter (Ibn ʿArafa, cité par al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Nabil a dix dinars depuis plus d'un an. Lundi, il achète un tapis à cinq dinars pour le revendre. Mardi, il dépense les cinq autres pour sa famille. Six mois plus tard, il vend le tapis quinze dinars. Il donne la zakât sur vingt : un demi-dinar.",
    erreurs_frequentes: [
      "Ajouter des dépenses faites avant l'achat de la marchandise.",
      "Appliquer la règle quand l'année n'était pas encore finie au moment de la dépense."
    ],
    termes: [
      { ar: "رِبْح", translit: "ribh", def: "Gain : ce que le prix de vente d'une marchandise dépasse de son prix d'achat." }
    ],
    quiz: [
      { q: "Pour Ibn al-Qāsim, à partir de quand le gain existe-t-il ?", choix: ["Dès le jour de la vente", "Dès le jour de l'achat", "Dès que l'on reçoit l'argent", "À la fin de l'année"], bonne: 1, explication: "« أَنَّ الرِّبْحَ كَانَ مِلْكًا لَهُ مِنْ يَوْمِ الشِّرَاءِ وَإِنَّمَا الْبَيْعُ كَشَفَهُ » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "Dix dinars, année passée. Tu en dépenses cinq, puis tu achètes une marchandise avec les cinq autres. Tu la vends quinze. Que dois-tu ?", choix: ["Rien", "La zakât sur quinze", "La zakât sur vingt", "La zakât sur dix"], bonne: 0, explication: "« فَلَا زَكَاةَ عَلَيْهِ حَتَّى يَبِيعَهَا بِعِشْرِينَ » (al-Kharashī) : la dépense a précédé l'achat." },
      { q: "La marchandise est vendue deux ans après l'achat. Est-ce que cela change la règle ?", choix: ["Oui, on n'ajoute plus rien", "Oui, on donne deux fois", "Oui, on donne la moitié", "Non"], bonne: 3, explication: "« بِأَيَّامٍ أَوْ سَنَةٍ أَوْ سَنَتَيْنِ بِخَمْسَةَ عَشَرَ فَإِنَّهُ يُزَكِّي عَنْ عِشْرِينَ » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Mise en situation : tu as douze dinars depuis un an. Tu achètes une marchandise à six, puis tu dépenses les six autres. Tu vends la marchandise seize. Sur combien donnes-tu ?", choix: ["Rien", "Seize", "Vingt-deux", "Douze"], bonne: 2, explication: "Seize reçus et six dépensés après l'achat : vingt-deux, au-dessus du minimum." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "302" },
    alertes: [
      "ʿUlaysh, dans son texte de Khalīl, et al-Mawwāq portent « وَلِمُنْفِقٍ » (n° 1612).",
      "Texte : al-Mawwāq (21611/877), citant la Mudawwana, porte « وَلَوْ أَنْفَقَ الْخَمْسَةَ عَشَرَ », « s'il avait dépensé les quinze » ; lire « الْخَمْسَةَ », « les cinq », comme al-Kharashī (91/539) (n° 1630).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 462 (Shamela 21604, page 461) ; témoins : al-Kharashī et al-ʿAdawī (91/538–539) ; al-Mawwāq (21611/876–877) ; ʿUlaysh (21614/570)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-27",
    kitab: "zak", bab: "01", fasl: "03", ordre: 27,
    titre: "L'argent reçu sans contrepartie, comme un cadeau : une nouvelle année commence",
    titre_ar: "وَاسْتَقْبَلَ بِفَائِدَةٍ تَجَدَّدَتْ لَا عَنْ مَالٍ كَعَطِيَّةٍ",
    objectif: "Savoir quand commence l'année pour un cadeau, un héritage ou un salaire.",
    matn: "وَاسْتَقْبَلَ بِفَائِدَةٍ تَجَدَّدَتْ لَا عَنْ مَالٍ كَعَطِيَّةٍ",
    regle_pratique: "L'argent que tu reçois sans l'avoir gagné par la vente d'une marchandise, comme un cadeau, un héritage ou un salaire, commence sa propre année le jour où tu le reçois.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Rien n'est dû avant la fin de cette année."
    },
    explication: "On a vu le gain de commerce, qui suit son capital. Voici l'autre famille : l'argent nouveau. Les juristes l'appellent فَائِدَة (fâ'ida), au pluriel فَوَائِد (fawâ'id). Il ne vient d'aucun capital : rien ne lui donne une année déjà commencée. On part donc de zéro. Khalīl cite le cadeau. Les commentateurs allongent la liste : l'héritage, l'aumône reçue, la dot que reçoit l'épouse, l'indemnité pour une blessure, la part d'une fondation. Al-ʿAdawī ajoute ce que l'on gagne par son travail : la paie d'un copiste, d'un artisan, d'un imam. La Mudawwana disait déjà la même chose du salaire d'un ouvrier. Que faire quand plusieurs sommes arrivent l'une après l'autre ? C'est la fiche 29.",
    aqwal: [
      { auteur: "Al-Mudawwana (par al-Mawwāq)", avis: "Le salaire d'un ouvrier est de l'argent nouveau : une année à partir de sa réception.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (وَاسْتَقْبَلَ) حَوْلًا (بِفَائِدَةٍ) وَهِيَ (الَّتِي تَجَدَّدَتْ لَا عَنْ مَالٍ) » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On met mille dirhams de côté pour les donner à quelqu'un, et des années passent avant qu'il accepte. Pour lui, l'année commence quand il accepte. Pour le donateur, Saḥnūn dit qu'il ne doit rien pour ces années ; Ibn al-Qāsim dit qu'il doit la zakât (Ibn Rushd, cité par al-Ḥaṭṭāb).",
      "S'il refuse, l'argent revient au donateur, qui donne la zakât des années passées (Saḥnūn)."
    ],
    divergences: [],
    exemple: "Pour son mariage, Hiba reçoit de son père vingt-cinq dinars d'or, le 3 safar. C'est son premier argent. Elle ne donne rien ce jour-là. Si elle les a toujours le 3 safar suivant, elle donne la zakât : un quarantième, soit un peu plus d'un demi-dinar.",
    erreurs_frequentes: [
      "Donner la zakât sur un cadeau le jour où on le reçoit, en la croyant obligatoire.",
      "Rattacher son salaire à l'année de son commerce."
    ],
    termes: [
      { ar: "عَطِيَّة", translit: "ʿatiyya", def: "Ce que l'on reçoit en cadeau." }
    ],
    quiz: [
      { q: "Tu reçois un cadeau de trente dinars. Quand donnes-tu la zakât ?", choix: ["Le jour même", "Jamais", "À la fin de l'année de ton commerce", "Un an après l'avoir reçu, si tu l'as toujours"], bonne: 3, explication: "« وَحُكْمُهَا الِاسْتِقْبَالُ بِهَا مِنْ يَوْمِ حُصُولِهَا » (al-Dasūqī)." },
      { q: "Que dit la Mudawwana du salaire d'un ouvrier ?", choix: ["C'est un gain de commerce", "C'est de l'argent nouveau", "Il n'est jamais soumis à la zakât", "On en donne le dixième"], bonne: 1, explication: "« وَإِجَارَةُ الْأَجِيرِ فَائِدَةٌ وَيَسْتَقْبِلُ بِهَا حَوْلًا بَعْدَ الْقَبْضِ » (al-Mawwāq)." },
      { q: "Laquelle de ces sommes n'est pas de l'argent nouveau ?", choix: ["Un héritage", "Une indemnité pour blessure", "Le gain d'une marchandise revendue", "La dot reçue par l'épouse"], bonne: 2, explication: "« أَخْرَجَ بِهِ الرِّبْحَ وَالْغَلَّةَ » (al-Dardīr) : le gain suit son capital (fiche 24)." },
      { q: "Mise en situation : tu es imam, et l'on te verse une somme au début de l'été. Que fais-tu ?", choix: ["Tu comptes une année à partir de ce jour", "Tu donnes un quarantième aussitôt", "Tu ne dois jamais rien dessus", "Tu donnes un cinquième"], bonne: 0, explication: "« كَأُجْرَةِ كِتَابَةٍ أَوْ صَنْعَةٍ أَوْ إمَامَةٍ » (al-ʿAdawī), cités parmi l'argent nouveau." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "302-303" },
    alertes: [
      "Le mot « fâ'ida » a un autre sens dans le glossaire : « remarque utile ». Ici, il désigne l'argent nouveau.",
      "Les textes parlent du salaire en général ; ils ne décrivent pas un salaire versé chaque mois sur un compte. Pour des sommes qui se suivent, voir les fiches 29 et 29b.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 461–463 (Shamela 21604, pages 460–461) ; témoins : al-Kharashī et al-ʿAdawī (91/539) ; al-Mawwāq (21611/877–878) ; ʿUlaysh (21614/570)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-28",
    kitab: "zak", bab: "01", fasl: "03", ordre: 28,
    titre: "De même pour le prix d'un bien que l'on gardait pour son usage",
    titre_ar: "أَوْ غَيْرِ مُزَكًّى كَثَمَنِ مُقْتَنًى",
    objectif: "Savoir ce que l'on doit quand on vend sa maison, sa voiture ou ses affaires.",
    matn: "أَوْ غَيْرِ مُزَكًّى كَثَمَنِ مُقْتَنًى",
    regle_pratique: "Tu vends un bien que tu gardais pour ton usage, comme ta maison ou tes meubles. Le prix est de l'argent nouveau : son année commence le jour où tu le reçois.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Rien n'est dû avant la fin de cette année."
    },
    explication: "Ta maison n'était pas soumise à la zakât : tu y habitais. Le jour où tu la vends, elle se change en argent. Cet argent a-t-il une histoire ? Non. La maison n'avait pas d'« année » à lui transmettre. On repart donc de zéro, comme pour un cadeau. C'est la grande différence avec la marchandise du commerçant, dont le prix suit l'année du capital (fiche 24). Peu importe ce que l'on vend : un terrain, un animal, des vêtements, des outils. Peu importe aussi le bénéfice. Une maison achetée dix et vendue vingt ne donne pas un « gain » au sens de la zakât, car on ne l'avait pas achetée pour la revendre.",
    aqwal: [
      { auteur: "Al-Mudawwana (par al-Mawwāq)", avis: "Celui qui hérite d'un objet et se promet d'en faire commerce n'en fait pas une marchandise par cette intention. Il ne doit rien jusqu'à la vente, puis compte une année à partir de la réception du prix.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَيَسْتَقْبِلُ بِهِ حَوْلًا مِنْ يَوْمِ قَبْضِهِ وَلَوْ أَخَّرَ قَبْضَهُ فِرَارًا عَلَى الرَّاجِحِ » (al-Dardīr) : même si l'on a retardé le paiement pour fuir la zakât.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Si le vendeur a accordé un délai de paiement, Khalīl semble dire autre chose plus loin, d'après Ibn Rushd ; al-Kharashī note que cela s'écarte du sens apparent de la Mudawwana. On y reviendra avec ce passage."
    ],
    exemple: "Karim vend la maison où il a vécu quinze ans, et la clé change de main le 20 joumada. Il reçoit le prix ce jour-là. En cinq mois, il en dépense une partie pour une maison plus petite. Un an après, le 20 joumada, il regarde ce qu'il reste. Si ce reste atteint le minimum, il donne la zakât dessus.",
    erreurs_frequentes: [
      "Donner la zakât sur le prix de sa maison le jour de la vente, en la croyant obligatoire.",
      "Croire qu'un bénéfice sur un bien personnel suit la règle du commerce."
    ],
    termes: [
      { ar: "قِنْيَة", translit: "qinya", def: "Ce que l'on garde pour son usage, sans vouloir le revendre." }
    ],
    quiz: [
      { q: "Pourquoi le prix de ta maison n'a-t-il pas une année déjà commencée ?", choix: ["Parce qu'il est trop élevé", "Parce que la vente est récente", "Parce que la maison n'était pas soumise à la zakât", "Parce qu'une maison n'a pas de prix"], bonne: 2, explication: "« أَوْ تَجَدَّدَتْ عَنْ مَالٍ غَيْرِ مُزَكًّى » (al-Kharashī)." },
      { q: "Tu as acheté un terrain pour ton usage, dix dinars. Tu le vends trente. Comment appelle-t-on les vingt de plus ?", choix: ["Un gain de commerce", "Une dette", "Une récolte", "De l'argent nouveau, comme le reste du prix"], bonne: 3, explication: "« لَا تُسَمَّى رِبْحًا اصْطِلَاحًا » (al-Dasūqī), pour une vente toute semblable." },
      { q: "Un paysan a donné le dixième de son blé, puis vend le reste. Que doit-il sur le prix ?", choix: ["Une année à compter, puis la zakât", "Un dixième de plus", "Un quarantième aussitôt", "Rien, même après un an"], bonne: 0, explication: "« ثَمَنَ الْمُعَشَّرِ وَهِيَ فَائِدَةٌ يَسْتَقْبِلُ بِهَا » (ʿUlaysh)." },
      { q: "Mise en situation : tu vends tes meubles en mars, mais l'acheteur ne te paie qu'en juin. Quand commence l'année ?", choix: ["En mars", "En juin", "En janvier", "Le jour où tu les avais achetés"], bonne: 1, explication: "« مِنْ يَوْمِ قَبْضِهِ » (al-Dardīr) : le jour où tu reçois le prix." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "303" },
    alertes: [
      "Le « ص » de Mawāhib ne porte que « أَوْ غَيْرُ مُزَكًّى » (n° 1613).",
      "La voiture et les meubles sont des exemples de notre part : les textes citent la terre et les bâtiments, les animaux, les vêtements, les armes, le fer et le cuivre.",
      "Un troupeau soumis à la zakât que l'on vend suit une autre règle (al-Kharashī).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 461, 463 (Shamela 21604, pages 460, 462) ; témoins : al-Kharashī et al-ʿAdawī (91/539) ; al-Mawwāq (21611/878) ; ʿUlaysh (21614/570)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-29",
    kitab: "zak", bab: "01", fasl: "03", ordre: 29,
    titre: "Une rentrée d'argent trop petite s'ajoute à la deuxième, ou à la troisième",
    titre_ar: "وَتُضَمُّ نَاقِصَةً وَإِنْ بَعْدَ تَمَامٍ لِثَانِيَةٍ أَوْ ثَالِثَةٍ",
    objectif: "Savoir quelle date retenir quand on reçoit plusieurs petites sommes.",
    matn: "وَتُضَمُّ نَاقِصَةً وَإِنْ بَعْدَ تَمَامٍ لِثَانِيَةٍ أَوْ ثَالِثَةٍ",
    regle_pratique: "Tu reçois plusieurs sommes, et la première est sous le minimum. Tu l'ajoutes à la deuxième, puis à la troisième, jusqu'à atteindre le minimum. L'année de l'ensemble commence le jour où il est atteint.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Tant que le total reste sous le minimum, rien n'est dû."
    },
    explication: "Dix dinars en mouharram, dix autres en ramadan. Quelle date garder ? La seconde. En mouharram, tu n'avais pas encore le minimum : aucune année ne pouvait commencer. En ramadan, tu l'atteins. Les deux sommes n'en font plus qu'une, et l'année part de ramadan. Si les deux premières ne suffisent pas, on attend la troisième, et ainsi de suite. Al-Kharashī y voit une douceur pour le propriétaire : on retient la date la plus tardive. Une fois le minimum atteint, on s'arrête. La somme suivante, même petite, a sa propre année. Et si la première somme suffisait, mais que tu en dépenses une partie avant la fin de son année ? Elle est de nouveau trop petite : on l'ajoute à la suivante.",
    aqwal: [
      { auteur: "Mālik et ses disciples (an-Nawādir, dans Mawāhib)", avis: "Une somme sous le minimum s'ajoute à ce qui vient après elle, jusqu'au minimum. Ce que l'on reçoit ensuite a une nouvelle année.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنْ حَصَلَ مِنْهُمَا نِصَابٌ حُسِبَ حَوْلُهُمَا مِنْ يَوْمِ الثَّانِيَةِ وَيَصِيرَانِ كَالشَّيْءِ الْوَاحِدِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La première somme peut aussi atteindre le minimum grâce à son propre gain. Si c'est avant la fin de son année, elle garde sa date. Si c'est après, et avant l'année de la deuxième, on donne la zakât ce jour-là, qui devient sa nouvelle date (al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Meriem reçoit cinq dinars en mouharram, cinq en rabiʿ et dix en rajab. Elle les garde. En rajab, elle atteint vingt : son année commence là. En chaʿban, on lui offre encore quatre dinars. Au rajab suivant, elle donne la zakât sur vingt, puis, en chaʿban, sur les quatre derniers.",
    erreurs_frequentes: [
      "Faire partir l'année de la première petite somme.",
      "Croire que la somme qui suit, si elle est petite, n'est pas soumise à la zakât."
    ],
    termes: [
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Tu reçois huit dinars en safar et quatorze en chawwal. Quand commence l'année ?", choix: ["En chawwal, pour les deux", "En safar, pour les deux", "Chaque somme a sa date", "Aucune année ne commence"], bonne: 0, explication: "« وَيَصِيرُ حَوْلُهَا مِنْ حَوْلِ الثَّانِيَةِ » (al-Kharashī)." },
      { q: "Deux sommes de cinq dinars, puis une de dix. Que fait-on ?", choix: ["On ne compte que la dernière", "On oublie les deux premières", "On compte trois années à part", "On réunit les trois, à la date de la dernière"], bonne: 3, explication: "« وَيَصِيرُ حَوْلُ الْكُلِّ مِنْ يَوْمِ أَفَادَ الثَّالِثَةَ » (al-Kharashī)." },
      { q: "Tu avais vingt dinars. Avant la fin de l'année, tu en dépenses douze. Que devient leur date ?", choix: ["Elle reste la même", "Le reste s'ajoute à la prochaine somme", "Tu donnes la zakât sur vingt", "Le reste n'est plus jamais compté"], bonne: 1, explication: "« وَالْكَامِلَةُ تَنْقُصُ قَبْلَ حَوْلِهَا كَنَاقِصَةٍ ابْتِدَاءً » (Ibn ʿArafa, par al-Mawwāq)." },
      { q: "Mise en situation : tu as déjà le minimum, avec sa date en rajab. En chaʿban, tu reçois trois dinars. Que fais-tu de ces trois dinars ?", choix: ["Tu les oublies, ils sont trop peu", "Tu donnes dessus en rajab", "Tu donnes dessus en chaʿban suivant", "Tu donnes dessus aussitôt"], bonne: 2, explication: "« فَتُزَكَّى عَلَى حَوْلِهَا وَإِنْ كَانَتْ أَقَلَّ مِنْ نِصَابٍ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "303-304" },
    alertes: [
      "Le « ص » de Mawāhib porte « نَاقِصَةٌ » et « تَمَامِ الثَّانِيَةِ » (n° 1614).",
      "La règle concerne l'or et l'argent. Pour les troupeaux, ce que l'on reçoit après avoir atteint le minimum suit la date du troupeau (al-Dasūqī).",
      "Les textes n'interdisent ni ne conseillent ici de tout donner à une seule date, plus tôt ; ils fixent seulement le moment où la zakât devient obligatoire.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 463 (Shamela 21604, page 462) ; témoins : al-Kharashī et al-ʿAdawī (91/539–540) ; al-Mawwāq (21611/878) ; ʿUlaysh (21614/570–571)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-29b",
    kitab: "zak", bab: "01", fasl: "03", ordre: 29,
    titre: "Sauf si elle est restée suffisante toute une année : elle garde alors sa propre date",
    titre_ar: "إلَّا بَعْدَ حَوْلِهَا كَامِلَةً فَعَلَى حَوْلِهَا كَالْكَامِلَةِ أَوَّلًا",
    objectif: "Savoir quand une somme garde sa date, même si elle a diminué.",
    matn: "إلَّا بَعْدَ حَوْلِهَا كَامِلَةً فَعَلَى حَوْلِهَا كَالْكَامِلَةِ أَوَّلًا",
    regle_pratique: "Si une somme est restée au-dessus du minimum pendant toute une année, elle garde sa date, même si tu en dépenses ensuite une partie. Mais il faut que cette somme et les suivantes, réunies, atteignent encore le minimum.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si toutes les sommes réunies passent sous le minimum, leurs dates tombent et l'on repart de la prochaine somme (al-Mudawwana, dans Mawāhib)."
    },
    explication: "Reprenons la fiche précédente, avec une différence. Tu as reçu vingt dinars en mouharram, et une année entière est passée dessus. Ensuite seulement, tu en dépenses dix. En rajab, tu en reçois dix nouveaux. Faut-il tout regrouper en rajab ? Non. La première somme a déjà fait une année complète, sa date est fixée. Tu as donc deux dates. En mouharram, tu donnes sur tes dix premiers dinars ; en rajab, sur les dix autres. Chacune des deux sommes est trop petite, mais elles se soutiennent : ensemble, elles font vingt. Khalīl termine par le cas le plus simple : la somme restée suffisante depuis le début. Elle ne rejoint pas la suivante, et la suivante ne la rejoint pas.",
    aqwal: [
      { auteur: "Avis retenu par Khalīl (al-Dardīr, al-Dasūqī, ʿUlaysh)", avis: "Chaque somme garde sa date, tant que les deux réunies atteignent le minimum.", statut: "mashhur" },
      { auteur: "Ibn Maslama (par al-Dasūqī et ʿUlaysh)", avis: "La première somme, une fois diminuée, rejoint la date de la seconde.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَيُزَكِّي كُلًّا عَلَى حَوْلِهَا بِالنَّظَرِ لِلْأُخْرَى مَا دَامَ فِي مَجْمُوعِهِمَا نِصَابٌ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Les deux sommes réunies tombent sous le minimum : elles perdent leurs dates et ne font plus qu'une. On attend alors une troisième somme pour repartir (al-Mudawwana, citée par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "L'auteur d'at-Tawḍīḥ, Khalīl lui-même, trouve l'avis d'Ibn Maslama plus logique : en mouharram, les dix dinars de rajab n'ont pas encore un an. On lui répond que l'école suit ici le principe d'Ashhab : il suffit que les deux sommes aient été réunies pendant une partie de l'année (al-Dasūqī)."
    ],
    exemple: "En mouharram, Adam a trente dinars, et il en donne la zakât. En safar, il achète une moto et il lui reste douze dinars. En rajab, il hérite de quinze dinars. Au mouharram suivant, il donne sur douze ; en rajab, sur quinze. Deux dates, deux petites zakâts.",
    erreurs_frequentes: [
      "Tout regrouper à la date de la deuxième somme, alors que la première a déjà passé une année complète.",
      "Se croire dispensé parce que chacune des deux sommes est trop petite."
    ],
    termes: [
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "Une somme garde sa date malgré une dépense. À quelle condition ?", choix: ["Qu'elle soit en or", "Que la dépense soit petite", "Que la dépense soit utile", "Qu'elle soit restée suffisante toute une année"], bonne: 3, explication: "« إنَّمَا عَرَضَ لَهَا بَعْدَ أَنْ حَالَ عَلَيْهَا الْحَوْلُ كَامِلَةً » (al-Ḥaṭṭāb)." },
      { q: "Dix dinars datés de mouharram, dix datés de rajab, comme dans l'explication. Que fais-tu ?", choix: ["Rien, chacune est trop petite", "Tu donnes sur vingt en rajab", "Tu donnes sur dix en mouharram, et sur dix en rajab", "Tu donnes sur vingt en mouharram"], bonne: 2, explication: "« فَإِذَا جَاءَ الْمُحَرَّمُ زَكَّى عَشَرَتَهُ وَإِذَا جَاءَ رَجَبٌ زَكَّى الْأُخْرَى » (al-Dardīr)." },
      { q: "Ces deux sommes réunies tombent à douze dinars, et une année passe ainsi. Que deviennent leurs dates ?", choix: ["Elles restent", "Elles disparaissent", "Seule la première reste", "On les avance d'un mois"], bonne: 1, explication: "« بَطَلَ وَقْتَاهُمَا وَرَجَعَا كَمَالٍ وَاحِدٍ وَلَا زَكَاةَ فِيهِ » (al-Mudawwana, dans Mawāhib)." },
      { q: "Mise en situation : tu as quarante dinars, datés de mouharram, que tu gardes. En rajab, on t'en offre cinq. Que fais-tu des cinq ?", choix: ["Ils ont leur date à eux, en rajab", "Tu donnes dessus en mouharram", "Ils ne comptent pas", "Les quarante passent en rajab"], bonne: 0, explication: "« فَإِنَّهَا لَا تُضَافُ إلَى مَا بَعْدَهَا وَلَا يُضَافُ إلَيْهَا » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "303-304" },
    alertes: [
      "Texte : al-Dasūqī (21604/462) porte « إلَّا إذَا انْقَضَتْ الْأُولَى », « si la première a pris fin » ; lire « نَقَصَتْ », « a diminué », comme le montre la phrase de Khalīl qu'il explique (n° 1631).",
      "La moto est un exemple de notre part.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 463–464 (Shamela 21604, pages 462–463) ; témoins : al-Kharashī (91/540) ; al-Mawwāq (21611/878) ; ʿUlaysh (21614/571)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-276 */
]);
