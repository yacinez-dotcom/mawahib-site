/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 6 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : faṣl zak-01-04 (la zakât de l'argent prêté).
   v1.0 : unité 280 — zak-01-04-01 à -07, les conditions de la zakât de l'argent prêté (Mawāhib, t. 2, p. 310–313 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 466–468) (2026-12-25) ; n° 1644 à 1646 ; témoins : al-Kharashī et al-ʿAdawī (91/543–545),
          al-Mawwāq (21611/886–891), ʿUlaysh (21614/575–576). */
App.data.ajouterFiches([
  /* Unité 280 — zak-01-04-01 à -07 : l'argent prêté, les conditions de sa zakât */
  {
    id: "zak-01-04-01",
    kitab: "zak", bab: "01", fasl: "04", ordre: 1,
    titre: "L'argent prêté : la zakât concerne ce que l'on avait en main avant de le prêter, ou le prix d'une marchandise vendue à crédit",
    titre_ar: "وَإِنَّمَا يُزَكَّى دَيْنٌ إنْ كَانَ أَصْلُهُ عَيْنًا بِيَدِهِ أَوْ عَرْضَ تِجَارَةٍ",
    objectif: "Savoir quelles sommes que l'on te doit suivent la règle de l'argent prêté.",
    matn: "وَإِنَّمَا يُزَكَّى دَيْنٌ إنْ كَانَ أَصْلُهُ عَيْنًا بِيَدِهِ أَوْ عَرْضَ تِجَارَةٍ",
    regle_pratique: "Tu as prêté de l'argent que tu avais en main, ou vendu à crédit une marchandise que tu gardais en attendant un bon prix. Quand tu es remboursé, tu donnes la zakât sur cet argent, pour une seule année.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Si la somme due n'a jamais été entre tes mains, comme un héritage non encore versé, rien n'est dû avant une année entière après sa réception (al-Dardīr)."
    },
    explication: "On te doit de l'argent. Dois-tu la zakât dessus ? Khalīl regarde d'abord d'où vient cette dette. Premier cas : l'argent était à toi, dans ta main ou dans celle de ton représentant, et tu l'as prêté. Second cas : tu avais une marchandise, et tu l'as vendue à crédit. Dans les deux cas, un bien est sorti de chez toi et doit y revenir. Sa vie continue pendant le prêt. Compare avec un héritage que l'on ne t'a pas encore remis, une dot que le mari doit encore, une indemnité promise. Cet argent n'est jamais passé par toi. Il commence sa vie le jour où tu le reçois (voir les fiches 13 et 27 du faṣl précédent). Les fiches suivantes donnent les autres conditions.",
    aqwal: [
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Il y a quatre sortes de dettes : l'argent nouveau que l'on attend, l'argent volé, le prêt et la vente. La première attend une année après la réception ; les autres sont soumises à la zakât pour une seule année, une fois l'argent rendu.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (إنْ كَانَ أَصْلُهُ عَيْنًا بِيَدِهِ) أَوْ يَدِ وَكِيلِهِ فَأَقْرَضَهُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Khalīl parle ici de la vente faite par le مُحْتَكِر (mouhtakir), le marchand qui attend un bon prix. Celui qui vend au fil des jours suit une autre règle : il compte ce qu'on lui doit chaque année, sans attendre d'être payé (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Ce marchand au fil des jours prête aussi de l'argent à un ami : pour al-Dardīr et al-Dasūqī, ce prêt suit la règle de cette fiche. Selon Ibn Rushd, la Mudawwana semble dire qu'il le compte chaque année (al-Mawwāq)."
    ],
    exemple: "Amine avait trente dinars chez lui. Il les prête à son cousin pour réparer un toit. Trois ans après, le cousin rend tout. Amine donne la zakât ce jour-là : trois quarts de dinar, pour une année et non pour trois. Sa sœur, elle, attendait une part d'héritage depuis trois ans. Elle la reçoit le même jour et ne donne rien encore.",
    erreurs_frequentes: [
      "Croire que l'argent prêté n'est plus jamais soumis à la zakât.",
      "Appliquer cette règle à un héritage ou à une dot non encore reçus."
    ],
    termes: [
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." },
      { ar: "مُحْتَكِر", translit: "mouhtakir", def: "Ici, commerçant qui garde sa marchandise en attendant que son prix monte." }
    ],
    quiz: [
      { q: "Laquelle de ces sommes suit la règle de l'argent prêté ?", choix: ["Un héritage non encore versé", "Trente dinars que tu as prêtés à un ami", "Une indemnité promise", "Une dot non encore reçue"], bonne: 1, explication: "« أَنْ يَكُونَ أَصْلُ هَذَا الدَّيْنِ عَيْنًا بِيَدِهِ، أَوْ بِيَدِ وَكِيلِهِ فَأَقْرَضَهُ » (al-Kharashī)." },
      { q: "Ton représentant prête ton argent en ton nom. Que change-t-on ?", choix: ["Il doit la zakât à ta place", "Rien n'est dû", "On compte deux années", "Rien : sa main vaut la tienne"], bonne: 3, explication: "« وَيَدُ وَكِيلِهِ كَيَدِهِ » (al-Ḥaṭṭāb)." },
      { q: "Pourquoi un héritage non encore reçu suit-il une autre règle ?", choix: ["Il est toujours petit", "Il est interdit de le compter", "Il n'a jamais été entre tes mains", "Il appartient à l'État"], bonne: 2, explication: "« فَلَا زَكَاةَ فِيهِ إلَّا بَعْدَ حَوْلٍ مِنْ قَبْضِهِ » (al-Dardīr)." },
      { q: "Mise en situation : tu gardais un lot de bois en attendant un bon prix. Tu le vends à crédit, quarante dinars. Quelle règle suit cette somme ?", choix: ["Celle de l'argent prêté", "Celle d'un cadeau", "Aucune zakât", "Celle des récoltes"], bonne: 0, explication: "« (أَوْ) كَانَ أَصْلُهُ (عَرْضَ تِجَارَةٍ) بَاعَهُ مُحْتَكِرٌ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "310-311" },
    alertes: [
      "Les textes parlent de dettes entre personnes ; ils ne parlent pas de l'argent déposé en banque.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 466–467 (Shamela 21604, pages 465–466) ; témoins : al-Kharashī et al-ʿAdawī (91/543–544) ; al-Mawwāq (21611/886–887) ; ʿUlaysh (21614/575)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-01b",
    kitab: "zak", bab: "01", fasl: "04", ordre: 1,
    titre: "On ne paie qu'une fois remboursé, en or ou en argent",
    titre_ar: "وَقُبِضَ عَيْنًا",
    objectif: "Savoir à quel moment donner la zakât d'une somme que l'on te doit.",
    matn: "وَقُبِضَ عَيْنًا",
    regle_pratique: "Tant que l'on ne t'a pas remboursé, tu ne donnes pas la zakât sur l'argent prêté. Et si l'on te rembourse avec un objet, tu attends encore de l'avoir vendu.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Rien n'est dû avant le remboursement en or ou en argent."
    },
    explication: "Prêter, c'est prendre un risque. Tant que l'argent est chez l'autre, tu ne sais pas s'il reviendra. L'école malikite ne demande donc rien avant le retour. Khalīl ajoute un mot : il faut recevoir de l'or ou de l'argent. Ton débiteur n'a pas d'argent et te donne un tapis à la place ? Un tapis n'est pas soumis à la zakât. Tu attends de le vendre. On compte alors une année à partir du jour où tu as reçu le tapis, et non depuis le prêt (al-Dasūqī). Une exception : le marchand qui vend au fil des jours. Lui évalue le tapis chaque année avec le reste de sa marchandise.",
    aqwal: [
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "Pas de zakât sur une dette avant de l'encaisser, ni sur une marchandise avant de la changer en argent.", statut: "non_precise" },
      { auteur: "Ash-Shāfiʿī (cité par al-Ḥaṭṭāb)", avis: "Il n'est pas de cet avis pour la première condition, l'attente du remboursement.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَا زَكَاةَ قَبْلَ قَبْضِهِ إنْ كَانَ أَصْلُهُ قَرْضًا أَوْ عَرْضَ مُحْتَكِرٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Karima a prêté vingt-cinq dinars à une voisine. Deux ans passent : elle ne donne rien dessus. La voisine lui remet alors un meuble contre sa dette. Karima ne donne toujours rien. Quatorze mois plus tard, elle vend le meuble vingt-six dinars : elle donne la zakât ce jour-là.",
    erreurs_frequentes: [
      "Donner chaque année la zakât sur un prêt non remboursé, en la croyant obligatoire.",
      "Compter comme de l'argent un objet reçu à la place."
    ],
    termes: [
      { ar: "قَرْض", translit: "qard", def: "Prêt : remettre une chose à quelqu'un, à charge d'en rendre l'équivalent." }
    ],
    quiz: [
      { q: "Ton ami te doit cinquante dinars et ne les a pas encore rendus. Que donnes-tu cette année sur cette somme ?", choix: ["Un quarantième", "La moitié d'un quarantième", "Cela dépend de sa richesse", "Rien"], bonne: 3, explication: "« أَحَدُهُمَا - قَبْضُهُ فَلَا زَكَاةَ عَلَيْهِ قَبْلَ قَبْضِهِ » (al-Ḥaṭṭāb)." },
      { q: "Il te rembourse avec un cheval de trait. Quand donnes-tu la zakât ?", choix: ["Après l'avoir vendu", "Le jour même", "Un an après le prêt", "Jamais"], bonne: 0, explication: "« أَيْ لَا إنْ قَبَضَ عَرْضًا عِوَضًا عَنْ الدَّيْنِ فَإِنَّهُ لَا يَجِبُ عَلَيْهِ الزَّكَاةُ حَتَّى يَبِيعَهُ » (al-Dasūqī)." },
      { q: "De quel jour part l'année, pour l'objet reçu à la place de l'argent ?", choix: ["Du jour du prêt", "Du jour où tu as reçu l'objet", "Du jour où tu le vends", "Du premier mouharram"], bonne: 1, explication: "« فَإِنَّ حَوْلَهُ مِنْ يَوْمِ قَبْضِ الْعَرْضِ » (al-Kharashī)." },
      { q: "Mise en situation : on te rend vingt-deux dinars prêtés il y a un an et demi. Que fais-tu ?", choix: ["Tu attends encore une année", "Tu donnes pour deux années", "Tu donnes la zakât maintenant, pour une année", "Rien, ce n'est pas un gain"], bonne: 2, explication: "Tu es remboursé, en or, et une année est passée. « فَلْيُزَكِّهَا إذَا قَبَضَهَا مَكَانَهُ » (Ibn Yūnus, par al-Mawwāq, pour une vente à crédit)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "310-311" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 467 (Shamela 21604, page 466) ; témoins : al-Kharashī et al-ʿAdawī (91/544) ; al-Mawwāq (21611/887–888) ; ʿUlaysh (21614/575)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-02",
    kitab: "zak", bab: "01", fasl: "04", ordre: 2,
    titre: "Même si l'on a offert cette somme à quelqu'un, et que c'est lui qui la reçoit",
    titre_ar: "وَلَوْ بِهِبَةٍ",
    objectif: "Savoir qui doit la zakât quand on offre une somme que quelqu'un nous doit.",
    matn: "وَلَوْ بِهِبَةٍ",
    regle_pratique: "On te doit une somme depuis plus d'un an. Tu l'offres à une autre personne, et ton débiteur la lui verse. Tu dois la zakât dessus, comme si tu l'avais reçue toi-même.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si tu fais cadeau de la dette au débiteur lui-même, tu ne dois rien (al-Dardīr)."
    },
    explication: "Faut-il que l'argent passe par ta main ? Pas forcément. Rachid te doit trente dinars. Tu dis à ta nièce : « Ces trente dinars sont pour toi, demande-les à Rachid. » Il les lui donne. Sa main a remplacé la tienne : c'est comme si tu avais reçu l'argent, puis l'avais offert. Tu dois donc la zakât. Où la prendre ? Dans tes autres biens. Tu peux aussi la prendre sur la somme offerte, si tu l'avais dit ou voulu au moment du cadeau (al-Dardīr). Tout change si tu dis à Rachid : « Garde-les, je te les offre. » Là, personne n'a rien reçu : tu as seulement effacé une dette. Tu ne dois rien.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Mawwāq et al-Ḥaṭṭāb)", avis: "Celui qui offre la somme doit la zakât.", statut: "mashhur" },
      { auteur: "Ashhab (dans Mawāhib)", avis: "Il ne la doit pas.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنَّ الْوَاهِبَ يُزَكِّيهِ بِقَبْضِ الْمَوْهُوبِ لَهُ لِأَنَّهَا لَا تَتِمُّ إلَّا بِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Il faut que l'année soit déjà complète au moment du cadeau ; sinon, celui qui offre ne doit rien (al-Ḥaṭṭāb).",
      "Le débiteur à qui l'on efface sa dette compte une nouvelle année. S'il avait d'autres biens pour la couvrir, il devait déjà la zakât sur cet argent (al-Mudawwana, dans Mawāhib)."
    ],
    divergences: [
      "Sur quoi prendre cette zakât ? Pour al-Qābisī, suivi par al-Dardīr : sur les autres biens, sauf condition ou intention. Pour Ibn Rushd : toujours sur la somme offerte (al-Dasūqī)."
    ],
    exemple: "Un client doit quarante dinars à Salma depuis deux ans. Elle les offre à une association qui creuse des puits. Le client les verse. Ce jour-là, Salma donne la zakât : un dinar, pris sur son propre argent. L'association a bien reçu les quarante dinars entiers.",
    erreurs_frequentes: [
      "Croire que l'on est quitte parce que l'on a offert l'argent.",
      "Confondre offrir la somme à un autre et l'effacer pour le débiteur."
    ],
    termes: [
      { ar: "هِبَة", translit: "hiba", def: "Don : remettre une chose à quelqu'un sans contrepartie." }
    ],
    quiz: [
      { q: "Tu effaces la dette de ton débiteur. Que dois-tu sur cette somme ?", choix: ["Rien", "Un quarantième", "La moitié d'un quarantième", "Un quarantième par année passée"], bonne: 0, explication: "« فَإِنْ وَهَبَهُ لِلْمَدِينِ فَلَا زَكَاةَ عَلَى الْوَاهِبِ لِعَدَمِ قَبْضِهِ » (al-Dardīr)." },
      { q: "Tu offres la somme à un tiers. À quel moment dois-tu la zakât ?", choix: ["Quand tu annonces le cadeau", "Un an après", "Quand le tiers reçoit l'argent", "Jamais"], bonne: 2, explication: "« أَنَّهُ إنَّمَا يُزَكِّيهِ بَعْدَ أَنْ يَقْبِضَهُ الْمَوْهُوبُ لَهُ » (al-Ḥaṭṭāb)." },
      { q: "Pourquoi le cadeau à un tiers compte-t-il comme un remboursement ?", choix: ["Le tiers est plus pauvre", "Le débiteur est riche", "C'est une aumône", "Sa main vaut celle de celui qui offre"], bonne: 3, explication: "« لِأَنَّ قَبْضَ الْمَوْهُوبِ لَهُ كَقَبْضِ الْوَاهِبِ » (al-Mawwāq)." },
      { q: "Mise en situation : tu veux offrir la somme sans payer la zakât de ta poche. Que peux-tu faire, d'après al-Dardīr ?", choix: ["Rien, c'est interdit", "Dire au bénéficiaire de prendre la zakât sur la somme", "Attendre une année de plus", "Offrir seulement la moitié"], bonne: 1, explication: "« وَيُزَكِّيهِ مِنْ غَيْرِهِ إلَّا لِشَرْطٍ أَوْ ادَّعَى أَنَّهُ أَرَادَ الزَّكَاةَ مِنْهُ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "311-312" },
    alertes: [
      "Texte : Mawāhib (569/862) porte « وَإِنَّمَا وُهِبَ الدَّيْنُ لِلْمَدِينِ », « on ne l'offre qu'au débiteur » ; lecture proposée : « وَإِنْ », « si on l'offre au débiteur », comme le demandent la suite de la phrase et al-Dardīr (n° 1644).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 467 (Shamela 21604, page 466) ; témoins : al-Kharashī et al-ʿAdawī (91/544) ; al-Mawwāq (21611/888–889) ; ʿUlaysh (21614/575)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-03",
    kitab: "zak", bab: "01", fasl: "04", ordre: 3,
    titre: "Ou si l'on règle sa propre dette en chargeant son débiteur de la payer",
    titre_ar: "أَوْ إحَالَةٍ",
    objectif: "Savoir qui doit la zakât quand une dette est réglée par un autre débiteur.",
    matn: "أَوْ إحَالَةٍ",
    regle_pratique: "Tu dois une somme, et l'on t'en doit une autre. Tu dis à ton créancier de se faire payer par ton débiteur, et il accepte. Dès cet accord, tu dois la zakât sur la somme que l'on te devait, si elle date de plus d'un an.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Cette opération s'appelle حَوَالَة (hawâla), le transfert de dette. Ali doit cent dinars à Badr. Chafik doit cent dinars à Ali. Ali dit à Badr : « Fais-toi payer par Chafik. » Ali ne touche rien, mais il a utilisé ces cent dinars : ils ont payé sa dette. C'est comme s'il les avait reçus. Il doit donc la zakât dessus, tout de suite, sans attendre que Badr soit payé. C'est la différence avec le cadeau de la fiche 02. Un cadeau peut encore échouer avant d'être remis ; le transfert, lui, est définitif. Ce cas a une particularité : la même somme concerne trois personnes. Ali, qui la prend sur ses autres biens. Badr, une fois payé. Chafik aussi, s'il a de quoi couvrir sa dette.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (Ibn ʿArafa, dans Mawāhib)", avis: "Celui qui transfère doit la zakât dès le transfert, s'il est solvable.", statut: "non_precise" },
      { auteur: "Lecture d'Ibn Lubāba, et avis d'Aṣbagh (dans Mawāhib)", avis: "Il ne la doit qu'une fois l'autre payé. Ibn Rushd rejette cette lecture.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَيُزَكِّيهِ الْمُحِيلُ بِمُجَرَّدِ الْحَوَالَةِ مِنْ غَيْرِهِ وَأَمَّا الْمُحَالُ فَيُزَكِّيهِ مِنْهُ إنْ قَبَضَهُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le transfert doit avoir lieu après une année complète ; sinon, celui qui transfère ne doit rien (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Mawwāq rapporte d'Ibn al-Qāsim que l'on attend le paiement (« إذَا قَبَضَهَا الْمُحَالُ بِهَا »). Al-Ḥaṭṭāb, avec Ibn Rushd et Ibn ʿArafa, lui attribue la zakât dès le transfert."
    ],
    exemple: "Un grossiste doit soixante dinars à Hassan depuis quinze mois. Hassan doit la même somme à un transporteur. Les trois se mettent d'accord : le grossiste paiera le transporteur. Hassan n'a rien reçu en main. Il donne pourtant, ce jour-là, un dinar et demi pris ailleurs.",
    erreurs_frequentes: [
      "Croire que l'on ne doit rien parce que l'argent n'est pas passé par soi.",
      "Attendre, comme pour un cadeau, que l'autre ait été payé."
    ],
    termes: [
      { ar: "حَوَالَة", translit: "hawâla", def: "Transfert de dette : celui qui doit charge son propre débiteur de payer à sa place." }
    ],
    quiz: [
      { q: "Combien de personnes peuvent devoir la zakât à cause de la même somme transférée ?", choix: ["Une", "Deux", "Trois", "Quatre"], bonne: 2, explication: "« يُخَاطَبُ بِزَكَاتِهِ، وَلَوْ مِنْ غَيْرِهِ ثَلَاثَةٌ » (al-Kharashī)." },
      { q: "Quand celui qui transfère doit-il la zakât ?", choix: ["Un an après le transfert", "Dès le transfert", "Quand l'autre est payé", "Jamais"], bonne: 1, explication: "« وَتَجِبُ عَلَى الْمُحِيلِ الزَّكَاةُ بِنَفْسِ الْإِحَالَةِ » (al-Ḥaṭṭāb)." },
      { q: "Pourquoi n'attend-on pas, comme pour un cadeau ?", choix: ["Un cadeau peut être annulé avant d'être remis, un transfert non", "Le transfert est plus rare", "Le cadeau est plus petit", "Le transfert est écrit"], bonne: 0, explication: "« قَدْ يَطْرَأُ عَلَيْهَا مَا يُبْطِلُهَا مِنْ فَلَسٍ، أَوْ مَوْتٍ بِخِلَافِ الْحَوَالَةِ » (al-ʿAdawī)." },
      { q: "Mise en situation : on t'a offert trente dinars il y a quatre mois, et tu les as aussitôt prêtés. Tu charges aujourd'hui ton débiteur de payer ton loyer à ta place. Que dois-tu sur ces trente dinars ?", choix: ["Un quarantième aussitôt", "Un quarantième dans huit mois", "La moitié d'un quarantième", "Rien, l'année n'était pas complète"], bonne: 3, explication: "« وَهَذَا إذَا كَانَتْ الْهِبَةُ وَالْحَوَالَةُ بَعْدَ تَمَامِ حَوْلٍ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "312" },
    alertes: [
      "Le « ص » de Mawāhib porte « أَوْ بِإِحَالَةٍ », de même sens.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 467 (Shamela 21604, page 466) ; témoins : al-Kharashī et al-ʿAdawī (91/544) ; al-Mawwāq (21611/889) ; ʿUlaysh (21614/575)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-04",
    kitab: "zak", bab: "01", fasl: "04", ordre: 4,
    titre: "Il faut que la somme remboursée atteigne le minimum, en une ou plusieurs fois",
    titre_ar: "كَمُلَ بِنَفْسِهِ",
    objectif: "Savoir quoi faire quand on est remboursé par petites sommes.",
    matn: "كَمُلَ بِنَفْسِهِ",
    regle_pratique: "On te rembourse en plusieurs fois ? Tant que le total reçu est sous le minimum, tu ne donnes rien. Le jour où il l'atteint, tu donnes la zakât sur tout ce que tu as reçu.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sous le minimum, rien n'est dû, sauf si une autre somme le complète (fiches 06 et 07)."
    },
    explication: "Tu as prêté trente dinars. On t'en rend huit, puis sept, puis sept. Après le premier versement, tu n'as que huit dinars. Peut-être ne verras-tu jamais le reste. On ne te demande donc rien : c'est la raison que donne Ibn al-Qāsim. Après le deuxième, tu en es à quinze. Rien encore. Après le troisième, vingt-deux : tu donnes la zakât sur vingt-deux. Une fois cette porte franchie, tu donneras sur chaque versement suivant, même petit (fiche 12). Ce que l'on compte, c'est l'argent reçu, et non la somme prêtée.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "On attend que les versements réunis atteignent le minimum. On donne alors sur le tout, puis sur chaque versement suivant.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « كَأَنْ يَقْبِضَ عِشْرِينَ دِينَارًا جُمْلَةً أَوْ عَشَرَةً ثُمَّ عَشَرَةً فَيُزَكِّيَهُمَا عِنْدَ قَبْضِ الثَّانِيَةِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On regarde ce que l'on reçoit. On te devait vingt dinars d'or, et tu acceptes cent dirhams d'argent : rien n'est dû, car cent est sous le minimum de l'argent.",
      "À l'inverse, on te devait moins que le minimum, et tu reçois à la place une somme qui l'atteint : tu donnes la zakât, car le surplus est un gain, et le gain suit l'année de son capital (al-Ḥaṭṭāb, d'après la transmission d'Aṣbagh)."
    ],
    divergences: [],
    exemple: "Walid a prêté vingt-quatre dinars il y a deux ans. Son ami lui en rend dix en safar : Walid les range et ne donne rien. En joumada, l'ami rend les quatorze autres. Ce jour-là, Walid donne la zakât sur vingt-quatre : six dixièmes de dinar.",
    erreurs_frequentes: [
      "Donner sur chaque petit versement avant d'avoir atteint le minimum, en le croyant obligatoire.",
      "Oublier les premiers versements quand le minimum est atteint."
    ],
    termes: [
      { ar: "اِقْتِضَاء", translit: "iqtidâ'", def: "Encaissement : se faire rembourser ce que quelqu'un doit, en une ou plusieurs fois." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "On te rend neuf dinars, puis neuf autres. Tu n'as rien d'autre. Que dois-tu ?", choix: ["La zakât sur dix-huit", "Rien pour l'instant", "La zakât sur neuf", "La zakât sur la somme prêtée"], bonne: 1, explication: "« وَلَا زَكَاةَ فِي أَقَلَّ مِنْ عِشْرِينَ » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Pourquoi ne donne-t-on rien au premier petit versement ?", choix: ["On ne sait pas si le reste viendra", "Le débiteur doit payer d'abord", "Il est trop récent", "Il appartient encore au débiteur"], bonne: 0, explication: "« لِأَنَّهُ لَا يَدْرِي أَيَقْتَضِي غَيْرَهَا أَمْ لَا » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Tu avais reçu quinze dinars, et l'on t'en rend dix de plus. Sur combien donnes-tu ?", choix: ["Dix", "Quinze", "Vingt", "Vingt-cinq"], bonne: 3, explication: "« حَتَّى يَجْتَمِعَ مَا فِيهِ الزَّكَاةُ فَيُزَكِّيَهُ يَوْمَئِذٍ كُلَّهُ » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : on te devait vingt dinars d'or. Tu acceptes à la place cent vingt dirhams d'argent, et tu n'as rien d'autre. Que dois-tu ?", choix: ["La zakât sur vingt dinars", "La zakât sur cent vingt dirhams", "Rien, il en faudrait deux cents", "La moitié de la zakât"], bonne: 2, explication: "« فَأَخَذَ عَنْهَا مِائَةَ دِرْهَمٍ لَمْ تَجِبْ عَلَيْهِ زَكَاةٌ » (al-Ḥaṭṭāb), pour un cas semblable." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "312" },
    alertes: [
      "Al-Dardīr imprime « كَمَّلَ » (n° 1636).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 467 (Shamela 21604, page 466) ; témoins : al-Kharashī (91/544) ; al-Mawwāq (21611/889) ; ʿUlaysh (21614/576)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-05",
    kitab: "zak", bab: "01", fasl: "04", ordre: 5,
    titre: "Même si le premier versement a disparu avant le second",
    titre_ar: "وَلَوْ تَلِفَ الْمُتَمُّ",
    objectif: "Savoir si un premier versement déjà dépensé ou perdu compte encore.",
    matn: "وَلَوْ تَلِفَ الْمُتَمُّ",
    regle_pratique: "On te rend dix dinars de ton prêt, et tu les dépenses. Puis on t'en rend dix autres. Tu donnes la zakât sur les vingt, comme si les premiers étaient encore là. L'avis le plus répandu dit la même chose s'ils ont été perdus.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si le premier versement a disparu avant que l'année du capital soit complète, on ne le compte pas (al-Dasūqī)."
    },
    explication: "Au premier versement, on ne t'a rien demandé, parce que l'on n'était pas sûr de la suite. Ce n'était pas une dispense, c'était une attente. Le second versement arrive, et le doute disparaît : c'est bien vingt dinars que l'on t'a rendus. Peu importe que tu aies déjà dépensé les dix premiers. Là-dessus, tous s'accordent. Et si tu ne les as pas dépensés, mais perdus sans aucune faute ? Ibn al-Qāsim et Ashhab répondent de la même façon. Ibn al-Mawwāz n'est pas d'accord : on ne répond pas d'un argent perdu sans faute. Une limite est admise par tous : si les dix premiers ont disparu à peine reçus, tu n'en réponds pas.",
    aqwal: [
      { auteur: "Ibn al-Qāsim et Ashhab (par al-Mawwāq)", avis: "On donne sur les vingt, même si les premiers ont été perdus.", statut: "mashhur" },
      { auteur: "Ibn al-Mawwāz ; Ibn Rushd trouve son avis plus clair", avis: "Perdus sans faute : ils ne comptent plus. Le reste ne compte que s'il atteint le minimum à lui seul.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « (وَلَوْ تَلِفَ الْمُتَمُّ) اسْمُ مَفْعُولٍ وَهُوَ الْعَشَرَةُ الْأُولَى قَبْلَ قَبْضِ الثَّانِيَةِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Ibn Rushd explique l'avis d'Ibn al-Qāsim et d'Ashhab : ils tiennent compte de ceux qui demandent la zakât sur une dette avant même qu'elle soit encaissée (dans Mawāhib)."
    ],
    divergences: [],
    exemple: "En mars, on rend à Farah douze dinars d'un prêt vieux de deux ans. Elle paie avec son inscription à l'université. En juillet, on lui rend les treize derniers. Elle donne la zakât sur vingt-cinq dinars, même si elle n'en a plus que treize : un quarantième, soit un peu plus d'un demi-dinar.",
    erreurs_frequentes: [
      "Ne compter que l'argent encore en main le jour du second versement.",
      "Se croire dispensé parce que chaque versement était petit."
    ],
    termes: [
      { ar: "اِقْتِضَاء", translit: "iqtidâ'", def: "Encaissement : se faire rembourser ce que quelqu'un doit, en une ou plusieurs fois." }
    ],
    quiz: [
      { q: "On te rend dix dinars, tu les dépenses, puis on t'en rend dix. Sur combien donnes-tu ?", choix: ["Rien", "Dix", "Cinq", "Vingt"], bonne: 3, explication: "« اقْتَضَى عَشَرَةَ دَنَانِيرَ فَأَنْفَقَهَا ثُمَّ اقْتَضَى عَشَرَةً زَكَّى الْعِشْرِينَ جَمِيعًا » (al-Mawwāq)." },
      { q: "Sur quel cas les savants divergent-ils ?", choix: ["Les premiers dinars dépensés", "Les premiers dinars rangés", "Les premiers dinars perdus sans faute", "Les premiers dinars offerts à l'un de ses enfants"], bonne: 2, explication: "« إذَا تَلِفَ الْمُتَمُّ مِنْ غَيْرِ سَبَبِهِ تَسْقُطُ زَكَاتُهُ » (Ibn al-Mawwāz, par al-ʿAdawī)." },
      { q: "Pourquoi n'avait-on rien demandé au premier versement ?", choix: ["On craignait que la suite ne vienne pas", "Il était dispensé pour toujours", "Il n'était pas à toi", "Il était en argent"], bonne: 0, explication: "« مَخَافَةَ أَنْ لَا يَقْتَضِيَ بَعْدَهَا » (al-Kharashī)." },
      { q: "Mise en situation : on te rend onze dinars d'un vieux prêt. On te les vole le mois suivant. Un an après, on te rend les douze derniers. Que dit l'avis le plus répandu ?", choix: ["Rien n'est dû", "Tu donnes sur vingt-trois", "Tu donnes sur douze", "Le voleur doit la zakât"], bonne: 1, explication: "« وَلَا يَضُرُّ تَلَفُ الْعَشَرَةِ الْأُولَى » (al-Kharashī) : onze et douze font vingt-trois." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "312-313" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 467–468 (Shamela 21604, pages 466–467) ; témoins : al-Kharashī et al-ʿAdawī (91/544) ; al-Mawwāq (21611/889–890) ; ʿUlaysh (21614/576)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-06",
    kitab: "zak", bab: "01", fasl: "04", ordre: 6,
    titre: "Ou qu'elle l'atteigne avec une autre somme, possédée elle aussi depuis une année",
    titre_ar: "أَوْ بِفَائِدَةٍ جَمَعَهُمَا مِلْكٌ وَحَوْلٌ",
    objectif: "Savoir ajouter un remboursement à l'argent que l'on a déjà.",
    matn: "أَوْ بِفَائِدَةٍ جَمَعَهُمَا مِلْكٌ وَحَوْلٌ",
    regle_pratique: "Tu as dix dinars depuis un an, et l'on te rend dix dinars d'un vieux prêt. Tu les additionnes : cela fait vingt, et tu donnes la zakât sur le tout.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si les deux sommes n'ont pas chacune leur année, on ne les additionne pas encore (al-Dasūqī)."
    },
    explication: "Le remboursement est trop petit à lui seul. Mais tu n'es peut-être pas sans rien : tu as une autre somme de côté, reçue en cadeau ou gagnée. Les deux ensemble atteignent le minimum. Khalīl accepte de les réunir à une condition : que chacune ait passé son année. L'argent prêté compte la sienne depuis que tu l'avais, avant même le prêt. L'autre somme doit être chez toi depuis un an. Et si elle n'a que huit mois ? Tu attends quatre mois. Si les deux sommes sont encore là, tu donnes alors sur le tout. Si tu as dépensé le remboursement entre-temps, les deux ne se rencontrent plus.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "L'autre somme s'ajoute à ce que l'on encaisse après elle, même si on l'a dépensée une fois son année passée. Elle ne s'ajoute pas à ce que l'on a encaissé et dépensé avant.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « كَمَا لَوْ مَلَكَ عَشَرَةَ دَنَانِيرَ حَالَ عَلَيْهَا الْحَوْلُ عِنْدَهُ » et que l'on lui en rend dix : « فَإِنَّهُ يُزَكِّيهِمَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "L'année de l'autre somme peut finir avant le remboursement, ou le même jour. Si elle finit après, on repousse la zakât à cette date (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Deux sommes que tu as eues en même temps, sans que leurs années se rejoignent : Ashhab les réunit, Ibn al-Qāsim non (al-Lakhmī, par al-Mawwāq)."
    ],
    exemple: "Pour ses vingt ans, Yasmine a reçu douze dinars d'or. Un an et demi après, on lui rend neuf dinars qu'elle avait prêtés trois ans plus tôt. Douze et neuf font vingt et un. Ce jour-là, elle donne un quarantième du tout, soit un peu plus d'un demi-dinar.",
    erreurs_frequentes: [
      "Regarder chaque somme à part et conclure que rien n'est dû.",
      "Ajouter un cadeau reçu le mois dernier : son année n'est pas passée."
    ],
    termes: [
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "À quelle condition ajoute-t-on une autre somme au remboursement ?", choix: ["Que chacune ait passé son année", "Qu'elles soient égales", "Qu'elles viennent de la même personne", "Qu'elles soient dans la même bourse"], bonne: 0, explication: "« جَمَعَهَا وَالدَّيْنَ مِلْكٌ وَحَوْلٌ » (al-Ḥaṭṭāb)." },
      { q: "Tu as onze dinars depuis deux ans, et l'on te rend quinze dinars d'un vieux prêt. Sur combien donnes-tu ?", choix: ["Onze", "Quinze", "Rien", "Vingt-six"], bonne: 3, explication: "« ثُمَّ اقْتَضَى مِنْ دَيْنِهِ عَشَرَةً بَعْدَ حَوْلٍ فَإِنَّهُ يُزَكِّي عَنْ عِشْرِينَ » (al-Kharashī) : même calcul." },
      { q: "Tu as reçu huit dinars en cadeau il y a dix mois. On te rend aujourd'hui quatorze dinars. Que fais-tu ?", choix: ["Tu donnes sur vingt-deux aujourd'hui", "Tu attends deux mois ; si tout est encore là, tu donnes sur vingt-deux", "Tu ne donneras jamais rien", "Tu donnes sur quatorze"], bonne: 1, explication: "« بَلْ تُؤَخَّرُ الزَّكَاةُ حَتَّى يَكْمُلَ حَوْلُ الْفَائِدَةِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu avais dix dinars depuis plus d'un an. Tu les as dépensés le mois dernier. On te rend aujourd'hui dix dinars prêtés. Que dois-tu ?", choix: ["Rien", "La zakât sur dix", "La zakât sur vingt", "La zakât dans un an"], bonne: 2, explication: "« سَوَاءٌ بَقِيَتْ لِلِاقْتِضَاءِ، أَوْ تَلِفَتْ قَبْلَهُ » (ʿUlaysh) : ils avaient passé leur année." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "313" },
    alertes: [
      "Le mot « fâ'ida » de Khalīl est ici plus large que d'habitude : toute autre somme, gain compris (al-Kharashī, al-Dasūqī). Ce n'est pas le sens donné dans le glossaire.",
      "Texte : al-ʿAdawī (91/545) porte « رُجُوعُ الْمِلْكِ لَهُمَا فِيهِ », « le retour de la propriété » ; lire « وَجَمْعُ », « et que la propriété les réunisse », comme al-Dasūqī (21604/467), qui cite le même passage (n° 1645).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 468 (Shamela 21604, page 467) ; témoins : al-Kharashī et al-ʿAdawī (91/545) ; al-Mawwāq (21611/890) ; ʿUlaysh (21614/576)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-07",
    kitab: "zak", bab: "01", fasl: "04", ordre: 7,
    titre: "Ou avec le métal tiré d'une mine, selon l'avis rapporté",
    titre_ar: "أَوْ بِمَعْدِنٍ عَلَى الْمَنْقُولِ",
    objectif: "Savoir si l'on additionne un remboursement et l'or tiré d'une mine.",
    matn: "أَوْ بِمَعْدِنٍ عَلَى الْمَنْقُولِ",
    regle_pratique: "On te rend une petite somme d'un vieux prêt, et tu as aussi extrait un peu d'or d'une mine. Tu additionnes les deux. Si le total atteint le minimum, tu donnes la zakât. D'autres savants ne les additionnent pas.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "La fiche 06 demandait que chaque somme ait passé son année. L'or d'une mine, lui, n'attend pas : on en donne la zakât dès qu'on l'extrait. Peut-on alors l'ajouter à un remboursement ? Le cadi ʿAbd al-Wahhāb raisonne ainsi : puisqu'il n'a pas besoin d'année, cet or est déjà au même point qu'une somme qui a fini la sienne. Les deux sont prêts : on les réunit. Al-Māzarī approuve, et Khalīl le suit. Ibn Yūnus refuse et dit que cela contredit la Mudawwana. Le mot de Khalīl, « selon ce qui est rapporté », montre d'ailleurs qu'il s'appuie sur un choix d'al-Māzarī.",
    aqwal: [
      { auteur: "Le cadi ʿAbd al-Wahhāb ; al-Māzarī l'approuve (al-Mawwāq, al-Kharashī)", avis: "On ajoute le remboursement à l'or de la mine.", statut: "qawl" },
      { auteur: "Ibn Yūnus, dit aṣ-Ṣiqillī (al-Mawwāq, Ibn ʿArafa dans Mawāhib)", avis: "On ne les ajoute pas : ce serait contraire à la Mudawwana.", statut: "qawl" }
    ],
    muatamad: "Non précisé en toutes lettres : al-Dardīr suit Khalīl et donne sa raison, « لِأَنَّ الْمَعْدِنَ لَا يُشْتَرَطُ فِيهِ الْحَوْلُ », sans employer le mot muʿtamad.",
    tarjih_hattab: null,
    tanbihat: [
      "Pour Ibn ʿAbd as-Salām, cette question n'est pas propre aux prêts : elle se pose chaque fois que l'on a une somme dont l'année est finie et de l'or tiré d'une mine (dans Mawāhib)."
    ],
    divergences: [],
    exemple: "Moussa cherche de l'or. Cette semaine, il en a extrait douze dinars. Le même jour, un ami lui rend neuf dinars prêtés il y a deux ans. Selon Khalīl, Moussa additionne : vingt et un, et il donne la zakât. Selon Ibn Yūnus, il ne les additionne pas, et chaque somme est trop petite.",
    erreurs_frequentes: [
      "Présenter cette règle comme admise par tous.",
      "Étendre l'idée à un cadeau récent : lui a besoin d'une année."
    ],
    termes: [
      { ar: "مَعْدِن", translit: "maʿdin", def: "Gisement, mine ; par extension, le minéral resté dans son gisement." }
    ],
    quiz: [
      { q: "Pourquoi l'or d'une mine peut-il s'ajouter à un vieux prêt, selon Khalīl ?", choix: ["Il est plus pur", "Il n'a pas besoin d'attendre une année", "Il est rare", "Il est dispensé"], bonne: 1, explication: "« لِأَنَّ خُرُوجَ الْعَيْنِ مِنْ الْمَعْدِنِ كَمَالٍ حَالَ حَوْلُهُ » (al-Kharashī)." },
      { q: "Qui refuse cette addition ?", choix: ["Al-Māzarī", "Khalīl", "Ibn Yūnus", "Le cadi ʿAbd al-Wahhāb"], bonne: 2, explication: "« قَالَ ابْنُ يُونُسَ: هَذَا خِلَافُ الْمُدَوَّنَةِ » (al-Mawwāq)." },
      { q: "Peut-on ajouter à un remboursement un cadeau reçu hier ?", choix: ["Oui, comme l'or d'une mine", "Oui, s'il est en or", "Oui, s'il est petit", "Non, son année n'est pas passée"], bonne: 3, explication: "Le cadeau demande une année (fiche 06) ; l'or de la mine, non : « إذْ لَا يُشْتَرَطُ مُرُورُ الْحَوْلِ فِي الْخَارِجِ مِنْهُ » (al-Kharashī)." },
      { q: "Mise en situation : tu extrais huit dinars d'or, et l'on te rend huit dinars d'un vieux prêt. Tu n'as rien d'autre. Que dois-tu, même en suivant Khalīl ?", choix: ["Rien, le total est sous le minimum", "La zakât sur seize", "La zakât sur huit", "Un cinquième du tout"], bonne: 0, explication: "Seize dinars n'atteignent pas vingt : l'addition ne suffit pas." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "313" },
    alertes: [
      "Le « ص » de Mawāhib et al-Kharashī portent « عَلَى الْمَقُولِ » (n° 1637).",
      "Texte : al-Dasūqī (21604/467) et ʿUlaysh (21614/576) attribuent le premier avis au « cadi ʿIyāḍ ». Al-Mawwāq (21611/890–891), qui cite al-Māzarī, nomme ʿAbd al-Wahhāb ; Ibn ʿArafa dit seulement « le cadi ». La fiche suit al-Mawwāq (n° 1646).",
      "La zakât des mines a ses propres règles, étudiées plus loin (faṣl 06).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 468 (Shamela 21604, page 467) ; témoins : al-Kharashī et al-ʿAdawī (91/545) ; al-Mawwāq (21611/890–891) ; ʿUlaysh (21614/576)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-280 */
]);
