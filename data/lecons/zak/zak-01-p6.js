/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 6 — v1.3
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : faṣl zak-01-04 (la zakât de l'argent prêté) et sa synthèse ; début du faṣl zak-01-05 (les marchandises).
   v1.0 : unité 280 — zak-01-04-01 à -07, les conditions de la zakât de l'argent prêté (Mawāhib, t. 2, p. 310–313 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 466–468) (2026-12-25) ; n° 1644 à 1646 ; témoins : al-Kharashī et al-ʿAdawī (91/543–545),
          al-Mawwāq (21611/886–891), ʿUlaysh (21614/575–576).
   v1.1 : unité 281 — zak-01-04-08 à -12, le nombre d'années, l'argent que l'on tarde à encaisser, les remboursements successifs
          (Mawāhib, t. 2, p. 313–315 ; al-Dardīr / al-Dasūqī, t. 1, p. 468–469) (2026-12-25) ; n° 1647 et 1648 ; témoins :
          al-Kharashī et al-ʿAdawī (91/545–547), al-Mawwāq (21611/886–887, 891–894), ʿUlaysh (21614/576–578).
   v1.2 : unité 282 — zak-01-04-13 à -14c et zak-01-04-syn, versements employés au commerce, dates oubliées, versements mêlés à de
          l'argent nouveau (Mawāhib, t. 2, p. 315–318 ; al-Dardīr / al-Dasūqī, t. 1, p. 469–472) (2026-12-25) ; n° 1649 à 1652 ;
          témoins : al-Kharashī et al-ʿAdawī (91/547–549), al-Mawwāq (21611/894–898), ʿUlaysh (21614/578–580).
   v1.3 : unité 284 — zak-01-05-01 à -05, quelles marchandises sont soumises à la zakât (Mawāhib, t. 2, p. 318–321 ; al-Dardīr /
          al-Dasūqī, t. 1, p. 472–474) (2026-12-26) ; n° 1670 à 1679 ; témoins : al-Kharashī et al-ʿAdawī (91/549–550),
          al-Mawwāq (21611/898–901), ʿUlaysh (21614/580–582). */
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
  },
  /* FIN-UNITE-280 */
  /* Unité 281 — zak-01-04-08 à -12 : pour combien d'années, l'argent que l'on tarde à encaisser, les remboursements successifs */
  {
    id: "zak-01-04-08",
    kitab: "zak", bab: "01", fasl: "04", ordre: 8,
    titre: "On paie pour une seule année, même si le prêt a duré plus longtemps",
    titre_ar: "لِسَنَةٍ مِنْ أَصْلِهِ",
    objectif: "Savoir pour combien d'années on donne la zakât d'un prêt remboursé.",
    matn: "لِسَنَةٍ مِنْ أَصْلِهِ",
    regle_pratique: "Quand on te rend l'argent que tu avais prêté, tu donnes la zakât une seule fois, même si le prêt a duré dix ans. Il suffit qu'une année soit passée depuis que tu avais cet argent, ou depuis ta dernière zakât dessus.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si l'on te rembourse avant la fin de cette année, rien n'est encore dû (al-Mudawwana, dans Mawāhib)."
    },
    explication: "Pendant le prêt, l'argent ne te servait pas. On ne te réclame donc pas toutes les années passées, mais une seule. De quel jour part-elle ? Pas du jour du remboursement, ni du jour du prêt. Elle part du jour où cet argent est devenu tien, ou de ta dernière zakât. Al-Ḥaṭṭāb donne ce cas : tu gardes une somme huit mois, puis tu la prêtes, et on te la rend quatre mois après. Huit et quatre font douze : tu donnes la zakât aussitôt. Reste le cas de celui qui triche : il laisse traîner la dette exprès, pour échapper à la zakât. Ibn al-Qāsim le traite durement : il donne pour chaque année. D'autres s'en tiennent à une seule.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, transmis par Aṣbagh (Ibn ʿArafa, dans Mawāhib)", avis: "Celui qui retarde exprès le remboursement donne pour chaque année passée.", statut: "qawl" },
      { auteur: "Autre avis, rattaché à la Mudawwana (al-Dasūqī, ʿUlaysh)", avis: "Même alors, il ne donne que pour une seule année.", statut: "qawl" }
    ],
    muatamad: "Confirmé pour le cas ordinaire : « (لِسَنَةٍ) فَقَطْ وَلَوْ أَقَامَ عِنْدَ الْمَدِينِ سِنِينَ » (al-Dardīr). Pour celui qui retarde exprès, al-Dardīr suit Ibn al-Qāsim : chaque année. Mais al-ʿAdawī comprend qu'Ibn ʿArafa préfère l'autre avis.",
    tarjih_hattab: null,
    tanbihat: [
      "Une petite somme rendue avant la fin de l'année ne s'ajoute pas à celles que l'on rendra après (al-Mudawwana, dans Mawāhib)."
    ],
    divergences: [
      "Retard volontaire : al-Ḥaṭṭāb comprend que Khalīl retient une seule année ; al-Dardīr, chaque année."
    ],
    exemple: "En 1440, Samir prête quarante dinars à son associé, juste après en avoir donné la zakât. L'associé fait de mauvaises affaires et ne rembourse qu'en 1447. Samir donne un dinar, et c'est tout. L'année suivante, si l'argent est encore chez lui, il donne de nouveau, comme pour toute somme.",
    erreurs_frequentes: [
      "Multiplier la zakât par le nombre d'années du prêt.",
      "Attendre encore une année après le remboursement."
    ],
    termes: [
      { ar: "قَرْض", translit: "qard", def: "Prêt : remettre une chose à quelqu'un, à charge d'en rendre l'équivalent." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "On te rend un prêt après six ans. Combien de fois donnes-tu la zakât ce jour-là ?", choix: ["Six fois", "Trois fois", "Une fois", "Aucune"], bonne: 2, explication: "« أَنَّ الدَّيْنَ يُزَكَّى زَكَاةً وَاحِدَةً إذَا قَبَضَهُ صَاحِبُهُ » (al-Kharashī)." },
      { q: "Tu as gardé l'argent huit mois, puis tu l'as prêté cinq mois. On te le rend. Que fais-tu ?", choix: ["Tu donnes la zakât aussitôt", "Tu attends sept mois", "Tu attends une année", "Tu ne dois rien"], bonne: 0, explication: "Huit et cinq font treize mois. L'année se compte « مِنْ حِينِ زَكَّى أَصْلَهُ، أَوْ مَلَكَ أَصْلَهُ » (al-Kharashī)." },
      { q: "Pourquoi Ibn al-Qāsim est-il plus sévère avec celui qui laisse traîner exprès ?", choix: ["Il est plus riche", "Le débiteur est pauvre", "Le prêt est illégal", "Il a voulu échapper à la zakât"], bonne: 3, explication: "Il vise celui qui retarde « فِرَارًا مِنْ الزَّكَاةِ » (al-Dardīr) : il obtient le contraire de ce qu'il cherchait (al-ʿAdawī)." },
      { q: "Mise en situation : un ami te rend vingt-quatre dinars prêtés il y a quatre ans. Il avait des difficultés, tu n'as rien retardé. Combien donnes-tu ?", choix: ["Deux dinars et quatre dixièmes", "Six dixièmes de dinar", "Vingt-quatre dixièmes par an", "Rien"], bonne: 1, explication: "Un quarantième de vingt-quatre, une seule fois : six dixièmes." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "313-314" },
    alertes: [
      "« L'argent ne te servait pas » est une explication de notre part.",
      "Si la zakât d'une année était déjà due avant le prêt et n'a pas été donnée, elle reste due en plus (al-ʿAdawī).",
      "Texte : al-ʿAdawī (91/545) porte « لِمَاضِي الْأَعْوَامِ لَهُ بِنَقِيضِ مَقْصُودِهِ » ; un mot manque, sans doute « مُعَامَلَةً » : « pour le traiter à l'inverse de ce qu'il cherchait » (n° 1647).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 468 (Shamela 21604, page 467) ; témoins : al-Kharashī et al-ʿAdawī (91/545) ; al-Mawwāq (21611/887, 891) ; ʿUlaysh (21614/576)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-09",
    kitab: "zak", bab: "01", fasl: "04", ordre: 9,
    titre: "Un cadeau ou une indemnité que l'on tarde à encaisser : une année entière commence quand on les reçoit",
    titre_ar: "وَلَوْ فَرَّ بِتَأْخِيرِهِ إنْ كَانَ عَنْ كَهِبَةٍ أَوْ أَرْشٍ",
    objectif: "Savoir ce que l'on doit sur un cadeau ou une indemnité reçus en retard.",
    matn: "وَلَوْ فَرَّ بِتَأْخِيرِهِ إنْ كَانَ عَنْ كَهِبَةٍ أَوْ أَرْشٍ",
    regle_pratique: "On t'a promis un cadeau en argent, un héritage t'attend, une indemnité t'est due. Tant que tu ne l'as pas reçu, tu ne dois rien. L'année commence le jour de la réception, même si tu as tardé exprès à le prendre.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Rien n'est dû avant une année entière après la réception."
    },
    explication: "La fiche 08 parlait de l'argent qui revient chez toi. Ici, l'argent n'y est jamais venu. Le donateur l'a encore, ou celui qui t'a blessé. Il n'a pas de passé chez toi. Khalīl ajoute un cas extrême : tu pourrais le prendre aujourd'hui, mais tu le laisses là-bas, justement pour retarder la zakât. Même alors, la réponse ne change pas. Ce n'est pas encore ton argent en main, et l'année ne commence qu'à la réception. Tu trouves la phrase de Khalīl difficile ? Al-Ḥaṭṭāb aussi. Il dit que Khalīl a voulu résumer une page d'Ibn Rushd et n'y a pas réussi. Dans certaines copies, on a même ajouté le mot qui manque : « l'année commence ».",
    aqwal: [
      { auteur: "Ibn Rushd (dans Mawāhib et chez al-Mawwāq)", avis: "Héritage, cadeau, indemnité, dot, somme versée pour un divorce : rien avant une année après la réception, que la somme soit due tout de suite ou plus tard, même si on la laisse exprès.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا زَكَاةَ فِيهِ إلَّا بَعْدَ حَوْلٍ مِنْ قَبْضِهِ وَلَوْ أَخَّرَهُ فِرَارًا » (al-Dardīr).",
    tarjih_hattab: "Il aurait préféré que Khalīl écrive clairement : « non si la dette vient d'un cadeau ou d'une indemnité : on compte alors une nouvelle année ».",
    tanbihat: [],
    divergences: [],
    exemple: "Après un accident, l'assurance du responsable doit trente dinars à Rim. Le dossier traîne deux ans. Elle reçoit la somme le 7 rajab. Elle ne donne rien pour les deux années d'attente, ni ce jour-là. Le 7 rajab suivant, elle donne la zakât sur ce qui lui reste, si le minimum est atteint.",
    erreurs_frequentes: [
      "Traiter un héritage en attente comme un prêt que l'on aurait fait.",
      "Donner la zakât dès la réception d'une indemnité, en la croyant obligatoire."
    ],
    termes: [
      { ar: "أَرْش", translit: "arch", def: "Indemnité due à quelqu'un pour une blessure." },
      { ar: "عَطِيَّة", translit: "ʿatiyya", def: "Ce que l'on reçoit en cadeau." }
    ],
    quiz: [
      { q: "Un héritage t'attend depuis trois ans. Tu le reçois. Que dois-tu ce jour-là ?", choix: ["Trois zakâts", "Une zakât", "La moitié d'une zakât", "Rien encore"], bonne: 3, explication: "« فَهَذَا لَا زَكَاةَ فِيهِ إلَّا بَعْدَ حَوْلٍ مِنْ قَبْضِهِ » (al-Kharashī)." },
      { q: "Quelle est la différence avec l'argent que tu avais prêté ?", choix: ["Le prêt est plus grand", "Un héritage n'est jamais soumis à la zakât", "L'argent prêté était passé par ta main", "Il n'y en a pas"], bonne: 2, explication: "Khalīl exige que la somme ait été « عَيْنًا بِيَدِهِ » (al-Dardīr), en or ou en argent dans ta main." },
      { q: "Tu laisses exprès le cadeau chez celui qui te l'offre, pour retarder la zakât. Que dit la règle ?", choix: ["Tu donnes pour chaque année", "Rien ne change : l'année commence à la réception", "Tu perds le cadeau", "Tu donnes le double"], bonne: 1, explication: "« وَإِنْ تَرَكَ قَبْضَهُ فِرَارًا مِنْ الزَّكَاةِ لَمْ نُوجِبْ عَلَيْهِ ذَلِكَ الزَّكَاةَ فِيهِ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Mise en situation : ton mari te devait encore vingt-cinq dinars de dot depuis le mariage, il y a cinq ans. Il te les verse aujourd'hui. Que fais-tu ?", choix: ["Tu comptes une année à partir d'aujourd'hui", "Tu donnes la zakât pour cinq ans", "Tu donnes la zakât pour un an, aussitôt", "Tu ne la donneras jamais"], bonne: 0, explication: "La dot figure dans la liste d'Ibn Rushd : « أَوْ مَهْرِ امْرَأَةٍ » (dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "314" },
    alertes: [
      "La phrase de Khalīl est incomplète dans la plupart des copies ; al-Kharashī donne le mot sous-entendu, « اسْتَقْبَلَ ».",
      "Le Mukhtaṣar seul porte « ولو قر » (n° 1643).",
      "L'assurance est un exemple de notre part ; les textes parlent de celui qui a blessé et de sa famille.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 468 (Shamela 21604, page 467) ; témoins : al-Kharashī (91/545) ; al-Mawwāq (21611/886, 891–892) ; ʿUlaysh (21614/576–577)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-10",
    kitab: "zak", bab: "01", fasl: "04", ordre: 10,
    titre: "Un bien personnel vendu à crédit, dont on tarde exprès à encaisser le prix : on paierait pour chaque année, selon Khalīl",
    titre_ar: "لَا عَنْ مُشْتَرًى لِلْقِنْيَةِ وَبَاعَهُ لِأَجَلٍ فَلِكُلٍّ",
    objectif: "Savoir quoi faire du prix d'un bien personnel vendu à crédit.",
    matn: "لَا عَنْ مُشْتَرًى لِلْقِنْيَةِ وَبَاعَهُ لِأَجَلٍ فَلِكُلٍّ",
    regle_pratique: "Tu vends à crédit un bien que tu avais acheté pour toi. L'année commence le jour où tu reçois le prix, même si tu as tardé à le réclamer. C'est l'avis retenu, contre celui de Khalīl.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Rien n'est dû avant une année entière après la réception du prix."
    },
    explication: "Khalīl suit ici Ibn Rushd : si l'on vend à crédit sa maison ou son chameau, et que l'on tarde exprès à se faire payer, on donnerait la zakât pour chaque année depuis la vente. Mais ce n'est pas l'avis retenu. La Mudawwana rapporte de Mālik une règle sans exception : une année entière à partir de la réception, que la vente soit au comptant ou à crédit, et même si l'on a repoussé le paiement. Al-Mawwāq raconte une scène à ce sujet. Un savant enseigna l'avis d'Ibn Rushd en public. Les gens protestèrent : personne n'avait jamais fait cela. L'affaire remonta au juriste le plus réputé, qui dit : « Ibn Rushd se trompe sur cette question. »",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq et al-ʿAdawī)", avis: "Une année entière à partir de la réception, sans rien pour les années passées.", statut: "mashhur" },
      { auteur: "Ibn Rushd, suivi par Khalīl", avis: "Bien acheté avec de l'argent, vendu à crédit : zakât pour une année depuis la vente ; pour chaque année, si l'on a tardé exprès.", statut: "qawl" }
    ],
    muatamad: "Confirmé, contre la lettre de Khalīl : « وَهُوَ ضَعِيفٌ وَالْمُعْتَمَدُ أَنَّهُ يَسْتَقْبِلُ بِهِ حَوْلًا مِنْ قَبْضِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Quelqu'un achète un objet dont il n'a pas besoin, dans le seul but d'échapper à la zakât de son argent. Selon Ibn Rushd, tous s'accordent à dire qu'elle ne lui est plus réclamée (cité par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Ibn Rushd affirme que son avis ne fait l'objet d'aucun désaccord. Al-Lakhmī dit que l'avis le plus répandu est le contraire (Ibn ʿArafa, chez al-Mawwāq et dans Mawāhib)."
    ],
    exemple: "Hocine vend son tracteur personnel quarante dinars, payables dans un an. À l'échéance, il ne presse pas l'acheteur et reçoit le prix deux ans plus tard, le 1er safar. Selon l'avis retenu, il ne donne rien ce jour-là. Il attend le 1er safar suivant.",
    erreurs_frequentes: [
      "Suivre ici la lettre de Khalīl sans savoir que ses commentateurs la jugent faible.",
      "Confondre avec une marchandise vendue à crédit, qui suit la fiche 01."
    ],
    termes: [
      { ar: "قِنْيَة", translit: "qinya", def: "Ce que l'on garde pour son usage, sans vouloir le revendre." },
      { ar: "فِرَار", translit: "firâr", def: "Fuite ; ici, retarder exprès un paiement pour échapper à la zakât." }
    ],
    quiz: [
      { q: "Quel est l'avis retenu pour le prix d'un bien personnel vendu à crédit ?", choix: ["Une zakât par année depuis la vente", "Une année entière à partir de la réception", "Une zakât aussitôt", "Aucune zakât, jamais"], bonne: 1, explication: "« فَيَسْتَقْبِلُ بِهِ حَوْلًا بَعْدَ قَبْضِهِ وَلَا زَكَاةَ فِيهِ فِيمَا مَضَى » (al-Mudawwana, par al-ʿAdawī)." },
      { q: "De qui vient l'avis repris par Khalīl ?", choix: ["Ibn Rushd", "Mālik", "Ashhab", "Al-Lakhmī"], bonne: 0, explication: "« ثُمَّ مَا مَشَى عَلَيْهِ الْمُؤَلِّفُ طَرِيقَةٌ لِابْنِ رُشْدٍ وَالْمُعْتَمَدُ خِلَافُهَا » (al-Kharashī)." },
      { q: "Pourquoi un bien personnel ne suit-il pas la règle d'une marchandise ?", choix: ["Il est toujours moins cher", "Il est vendu une seule fois", "Il est plus ancien", "On ne l'avait pas acheté pour le revendre"], bonne: 3, explication: "Ce prix est de l'argent nouveau, « عَنْ مَالٍ غَيْرِ مُزَكًّى » (al-Dasūqī) : voir la fiche 28 du faṣl précédent." },
      { q: "Mise en situation : tu vends ta voiture à crédit et l'on te paie dix-huit mois après, vingt-trois dinars. Que fais-tu ?", choix: ["Tu donnes la zakât le jour même", "Tu donnes pour deux années", "Tu attends un an après le paiement", "Tu donnes un dixième"], bonne: 2, explication: "« مِنْ يَوْمِ الْقَبْضِ سَوَاءٌ بَاعَهُ بِنَقْدٍ، أَوْ مُؤَجَّلٍ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "314-315" },
    alertes: [
      "La règle pratique suit le muʿtamad, et non la lettre du matn ; le titre suit la lettre de Khalīl.",
      "La phrase d'Ibn Rushd sur l'objet acheté pour échapper à la zakât est rapportée telle quelle. Elle dit ce qui est réclamé ; ce n'est pas un conseil.",
      "La voiture et le tracteur sont des exemples de notre part.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 468–469 (Shamela 21604, pages 467–468) ; témoins : al-Kharashī et al-ʿAdawī (91/546) ; al-Mawwāq (21611/886–887, 892) ; ʿUlaysh (21614/577)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-10b",
    kitab: "zak", bab: "01", fasl: "04", ordre: 10,
    titre: "Un loyer, ou le prix d'un bien reçu en cadeau, que l'on tarde exprès à encaisser : deux avis",
    titre_ar: "وَعَنْ إجَارَةٍ أَوْ عَرْضٍ مُفَادٍ قَوْلَانِ",
    objectif: "Savoir ce que l'on doit sur un loyer ou un salaire encaissés tard.",
    matn: "وَعَنْ إجَارَةٍ أَوْ عَرْضٍ مُفَادٍ قَوْلَانِ",
    regle_pratique: "On te doit un loyer ou un salaire, ou le prix d'un bien que l'on t'avait offert et que tu as revendu. L'année commence le jour où tu reçois l'argent. L'avis retenu dit la même chose si tu as tardé exprès à le réclamer.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Rien n'est dû avant une année entière après la réception."
    },
    explication: "Deux situations se ressemblent. Tu as loué ta remorque, le locataire s'en est servi, et il te doit encore le loyer. Ou bien ta tante t'a offert une horloge, tu l'as vendue, et l'acheteur ne t'a pas encore payé. Si le retard ne vient pas de toi, tous sont d'accord : l'année commence à la réception. Et si tu as laissé traîner exprès ? Khalīl s'arrête et dit : « deux avis ». Selon le premier, on ne change rien. Selon le second, on donne pour toutes les années passées. Khalīl n'a pas su lequel préférer (ʿUlaysh). Ses commentateurs l'ont fait : ils retiennent le premier.",
    aqwal: [
      { auteur: "Premier avis, retenu par les savants tardifs (ʿUlaysh)", avis: "Une année entière à partir de la réception, même en cas de retard volontaire.", statut: "qawl" },
      { auteur: "Second avis, sans attribution", avis: "En cas de retard volontaire, on donne pour toutes les années passées.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « (قَوْلَانِ) الْمُعْتَمَدُ مِنْهُمَا الْأَوَّلُ وَأَمَّا إذَا لَمْ يَفِرَّ بِتَأْخِيرِهِ اسْتَقْبَلَ اتِّفَاقًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Il faut que le travail soit fait, ou que le bien ait servi : avant cela, on ne te doit encore rien (al-Ḥaṭṭāb). Celui qui est payé d'avance pour plusieurs années suit une autre règle, étudiée plus loin."
    ],
    divergences: [
      "Pour le bien offert puis vendu à crédit, al-Mughīra et Ibn al-Mājishūn comptent l'année à partir de la vente ; l'avis le plus répandu, à partir de la réception (al-Ḥaṭṭāb)."
    ],
    exemple: "Une cliente doit vingt et un dinars à Nora, couturière, pour des robes livrées il y a quatorze mois. Nora n'a pas osé insister. Elle est payée le 9 chawwal. Elle ne doit rien ce jour-là, ni pour les quatorze mois. Si la somme est encore là le 9 chawwal suivant, elle donne la zakât.",
    erreurs_frequentes: [
      "Compter les mois où l'on attendait d'être payé.",
      "Confondre avec un prêt : ici, l'argent n'est jamais passé par ta main."
    ],
    termes: [
      { ar: "إِجَارَة", translit: "ijâra", def: "Louage de services : contrat par lequel on engage quelqu'un pour un travail contre un salaire." },
      { ar: "كِرَاء", translit: "kirâ'", def: "Location : laisser l'usage d'une chose contre un prix." }
    ],
    quiz: [
      { q: "On te paie avec un an de retard un travail déjà fait. Quand commence l'année de zakât ?", choix: ["Le jour où tu es payé", "Le jour où tu as fini le travail", "Le jour où tu as commencé le travail", "Le premier mouharram"], bonne: 0, explication: "« وَإِلَّا اسْتَقْبَلَ حَوْلًا بَعْدَ قَبْضِهِ اتِّفَاقًا » (al-ʿAdawī)." },
      { q: "Sur quel cas portent les « deux avis » de Khalīl ?", choix: ["Un petit salaire", "Un salaire payé en objets", "Un travail mal fait", "Un paiement que l'on a retardé exprès"], bonne: 3, explication: "« مَحَلُّ الْقَوْلَيْنِ حَيْثُ أَخَّرَ قَبْضَهُ فِرَارًا » (al-ʿAdawī)." },
      { q: "Lequel des deux avis est retenu ?", choix: ["La zakât pour chaque année", "Une seule année, aussitôt", "Une année entière à partir de la réception", "Aucun des deux"], bonne: 2, explication: "« أَنَّهُ يَسْتَقْبِلُ بِهِ حَوْلًا مِنْ يَوْمِ قَبْضِهِ وَلَوْ أَخَّرَ قَبْضَهُ فِرَارًا » (al-ʿAdawī)." },
      { q: "Mise en situation : on t'a offert un tableau, et tu l'as vendu à crédit. L'acheteur paie deux ans après, vingt-six dinars. Que dois-tu le jour du paiement ?", choix: ["Deux zakâts", "Rien", "Une zakât", "Un dixième du prix"], bonne: 1, explication: "Une année entière commence ce jour-là, comme pour un cadeau en argent." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "314-315" },
    alertes: [
      "Al-Dardīr imprime « عَنْ إجَازَةِ » (n° 1638).",
      "Segment sans « ص » dans Mawāhib ; al-Ḥaṭṭāb l'explique avec le segment 10. Al-Dardīr cite ici la location d'un esclave, droit ancien ; al-Kharashī et ʿUlaysh citent aussi un objet ou une bête.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 469 (Shamela 21604, page 468) ; témoins : al-Kharashī et al-ʿAdawī (91/546) ; al-Mawwāq (21611/887, 892) ; ʿUlaysh (21614/577)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-10c",
    kitab: "zak", bab: "01", fasl: "04", ordre: 10,
    titre: "Quand un versement complète le précédent, l'année commence ce jour-là",
    titre_ar: "وَحَوْلُ الْمُتَمِّ مِنْ التَّمَامِ",
    objectif: "Savoir quelle date retenir quand un prêt est rendu en deux fois.",
    matn: "وَحَوْلُ الْمُتَمِّ مِنْ التَّمَامِ",
    regle_pratique: "On te rend un premier versement trop petit, puis un second qui permet d'atteindre le minimum. Tu donnes la zakât sur les deux le jour du second. Ce jour devient leur date pour les années suivantes.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "La fiche 04 disait quand donner la première fois. Celle-ci parle de l'année d'après. Tu as reçu dix dinars en mouharram, dix en rajab. En rajab, le minimum est atteint, et tu donnes sur vingt. L'an prochain, faut-il donner en mouharram ou en rajab ? En rajab, pour les deux. Le premier versement, seul, n'avait rien déclenché : sa vraie date est celle du jour où il a été complété. Peu importe s'il a été dépensé entre-temps (fiche 05). Ashhab préférait garder deux dates, une par versement. L'avis le plus répandu est plus simple à suivre.",
    aqwal: [
      { auteur: "Avis le plus répandu (al-Kharashī, ʿUlaysh)", avis: "Les deux versements ont pour date le jour du second.", statut: "mashhur" },
      { auteur: "Ashhab (al-Kharashī, al-Dasūqī)", avis: "Chaque versement garde la date où on l'a reçu.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَالْحَوْلُ فِي الْمُسْتَقْبَلِ مِنْ وَقْتِ قَبْضِ الثَّانِيَةِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Un cousin rend à Malek un prêt vieux de trois ans : treize dinars en safar, douze en ramadan. En ramadan, Malek donne la zakât sur vingt-cinq. L'année suivante, il ne pense plus à safar : sa date est en ramadan pour toute la somme.",
    erreurs_frequentes: [
      "Garder pour date le jour du premier versement.",
      "Donner deux fois par an sur le même prêt déjà réuni."
    ],
    termes: [
      { ar: "اِقْتِضَاء", translit: "iqtidâ'", def: "Encaissement : se faire rembourser ce que quelqu'un doit, en une ou plusieurs fois." }
    ],
    quiz: [
      { q: "Tu reçois onze dinars en rabiʿ et onze en chaʿban. Quelle est leur date pour l'an prochain ?", choix: ["Rabiʿ", "Mouharram", "Une date pour chacun", "Chaʿban"], bonne: 3, explication: "« فَحَوْلُ الْعِشْرِينَ مِنْ رَبِيعٍ عَلَى الْمَشْهُورِ » (al-Kharashī) : dans son exemple, rabiʿ est le mois du second versement." },
      { q: "Qui préférait garder deux dates ?", choix: ["Khalīl", "Ashhab", "Al-Dardīr", "Al-Kharashī"], bonne: 1, explication: "« خِلَافًا لِأَشْهَبَ فِي بَقَاءِ الْمُحَرَّمِيَّةِ عَلَى حَوْلِهَا » (al-Kharashī)." },
      { q: "Pourquoi la date du premier versement est-elle abandonnée ?", choix: ["Il était trop petit pour rendre la zakât due", "Il était trop ancien", "Il était en argent", "Le débiteur l'a demandé"], bonne: 0, explication: "Il attendait d'être complété : c'est « الْمُتَمُّ », celui que l'autre complète (al-Dardīr)." },
      { q: "Mise en situation : on te rend neuf dinars en mars et quinze en août, d'un vieux prêt. Que fais-tu en août ?", choix: ["Tu donnes sur quinze", "Tu attends mars", "Tu donnes sur vingt-quatre", "Tu ne donnes rien"], bonne: 2, explication: "« زَكَّاهُمَا جَمِيعًا وَكَانَ حَوْلُ الْجَمِيعِ مِنْ يَوْمِ اقْتَضَى الثَّانِيَةَ » (al-Lakhmī, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "315" },
    alertes: [
      "Segment absent du « ص » de Mawāhib, et non commenté à part par al-Ḥaṭṭāb : la fiche suit al-Dardīr et les témoins ; la référence est celle du segment voisin.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 469 (Shamela 21604, page 468) ; témoins : al-Kharashī (91/546) ; al-Mawwāq (21611/892–893) ; ʿUlaysh (21614/577–578)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-11",
    kitab: "zak", bab: "01", fasl: "04", ordre: 11,
    titre: "Mais non si la somme n'a diminué qu'après avoir été soumise à la zakât : chaque versement garde sa date",
    titre_ar: "لَا إنْ نَقَصَ بَعْدَ الْوُجُوبِ",
    objectif: "Savoir quand un versement garde sa propre date.",
    matn: "لَا إنْ نَقَصَ بَعْدَ الْوُجُوبِ",
    regle_pratique: "Un premier versement a suffi pour que la zakât soit due. Ensuite, il diminue. Il garde quand même sa date, et le versement suivant a la sienne. Tu donnes sur chacun à sa date, tant que les deux réunis atteignent le minimum.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si les deux réunis passent sous le minimum, rien n'est dû, sauf si un nouveau versement du même prêt les complète (al-Dasūqī)."
    },
    explication: "Compare avec la fiche précédente. Là, le premier versement était trop petit : il n'avait aucune date à garder. Ici, on t'a rendu vingt dinars en mouharram. C'est assez : tu as donné la zakât, et la date est fixée. Puis tu en donnes un demi-dinar, tu en dépenses quelques-uns, et il t'en reste douze. En rajab, on t'en rend dix autres. En mouharram suivant, tu as douze dinars datés de mouharram. Seuls, ils sont trop peu, mais avec les dix de rajab, cela fait vingt-deux. Tu donnes donc sur douze. En rajab, tu donnes sur dix. C'est la même logique que pour les cadeaux successifs (fiche 29b du faṣl précédent).",
    aqwal: [
      { auteur: "Ibn al-Qāsim (Ibn Bashīr, par al-Mawwāq)", avis: "Chaque versement garde sa date.", statut: "mashhur" },
      { auteur: "Avis isolé, sans attribution (Ibn Bashīr, par al-Mawwāq)", avis: "Le premier, une fois diminué, rejoint la date du suivant.", statut: "shadh" }
    ],
    muatamad: "Confirmé : « فَلَا يَكُونُ حَوْلُهُ مِنْ التَّمَامِ بَلْ يُزَكَّى كُلٌّ عَلَى حَوْلِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Sur un vieux prêt, on rend à Ghita trente dinars en safar : elle donne la zakât. Elle achète un ordinateur, et il lui en reste quatorze. En joumada, on lui rend huit dinars, et elle donne aussi dessus. L'année suivante : zakât sur quatorze en safar, sur huit en joumada.",
    erreurs_frequentes: [
      "Tout regrouper à la date du dernier versement.",
      "Croire que rien n'est dû parce que le premier versement est descendu sous le minimum."
    ],
    termes: [
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "On te rend vingt-cinq dinars en mouharram, et tu en donnes la zakât. Il t'en reste onze. On t'en rend douze en rajab. Quelle date garde le premier versement ?", choix: ["Rajab", "Mouharram", "Aucune", "Une date entre les deux"], bonne: 1, explication: "« فَإِنَّ الْأُولَى تَبْقَى عَلَى حَوْلِهَا وَلَا تَنْتَقِلُ » (al-Kharashī)." },
      { q: "Qu'est-ce qui fait la différence avec la fiche 10c ?", choix: ["Le mois du versement", "Le nom du débiteur", "Le premier versement avait déjà rendu la zakât due", "Le métal"], bonne: 2, explication: "« بَعْدَ الْوُجُوبِ أَيْ وُجُوبِ الزَّكَاةِ فِيهِ بِتَمَامِ النِّصَابِ » (al-Dardīr)." },
      { q: "Il reste six dinars du premier versement et neuf du second. Le prêt est entièrement remboursé. Que dois-tu ?", choix: ["Rien", "La zakât sur six, puis sur neuf", "La zakât sur quinze", "Un dinar"], bonne: 0, explication: "Quinze dinars sont sous le minimum. On donne « مَا دَامَ النِّصَابُ فِيهِمَا » (al-Dardīr)." },
      { q: "Mise en situation : il te reste treize dinars datés de safar et dix datés de chaʿban, d'un même prêt. Safar arrive. Que fais-tu ?", choix: ["Rien, treize est trop petit", "Tu donnes sur vingt-trois", "Tu attends chaʿban pour tout", "Tu donnes sur treize"], bonne: 3, explication: "Les deux réunis font vingt-trois. « زَكَّاهُ نَظَرًا لِتَمَامِهِ بِالرَّجَبِيِّ » (ʿUlaysh), pour un cas semblable." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "315" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 469 (Shamela 21604, page 468) ; témoins : al-Kharashī et al-ʿAdawī (91/546) ; al-Mawwāq (21611/893–894) ; ʿUlaysh (21614/578)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-12",
    kitab: "zak", bab: "01", fasl: "04", ordre: 12,
    titre: "Le minimum une fois atteint, on paie sur chaque versement suivant, même petit",
    titre_ar: "ثُمَّ زَكَّى الْمَقْبُوضَ وَإِنْ قَلَّ",
    objectif: "Savoir que faire des petits versements qui suivent.",
    matn: "ثُمَّ زَكَّى الْمَقْبُوضَ وَإِنْ قَلَّ",
    regle_pratique: "Une fois que le total remboursé a atteint le minimum, tu donnes la zakât sur chaque versement suivant, le jour où tu le reçois, même s'il est d'un seul dinar.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Au début, on attendait, car on ne savait pas si le prêt reviendrait. Maintenant, vingt dinars sont revenus : le minimum est atteint. Chaque nouveau versement n'est que la suite de la même somme. Il n'a donc pas à atteindre vingt dinars à lui seul. On te rend trois dinars ? Tu donnes sur trois. Puis un seul ? Tu donnes sur un. Chacun prend pour date le jour où il arrive. Peu importe que les vingt premiers soient encore là ou que tu les aies dépensés. Un seul cas est discuté : ils ont été perdus, sans négligence de ta part, avant même que tu aies pu en donner la zakât.",
    aqwal: [
      { auteur: "Ibn al-Qāsim et Ashhab (dans Mawāhib)", avis: "On donne sur chaque versement suivant, même petit, que les premiers soient encore là, dépensés ou perdus.", statut: "non_precise" },
      { auteur: "Ibn al-Mawwāz (ar-Rajrājī, dans Mawāhib)", avis: "Si les premiers ont été perdus sans négligence, un versement suivant ne compte que s'il atteint le minimum à lui seul.", statut: "qawl" },
      { auteur: "Al-Lakhmī (dans Mawāhib)", avis: "Perdus avant que l'on ait pu donner la zakât : rien sur eux, ni sur la suite, sauf si elle atteint le minimum. Perdus après l'avoir donnée, ou après avoir trop attendu : on donne sur la suite.", statut: "qawl" }
    ],
    muatamad: "Confirmé pour le cas ordinaire : « (وَإِنْ قَلَّ) وَلَوْ دُونَ دِرْهَمٍ حَالَ قَبْضِهِ وَيَبْقَى كُلُّ اقْتِضَاءٍ عَلَى حَوْلِهِ » (al-Dardīr). Pour les premiers dinars perdus avant que l'on ait pu en donner la zakât, al-ʿAdawī juge plus fort l'avis qui ne demande rien sur les petits versements suivants.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Premiers dinars perdus sans négligence : al-Dardīr et al-Kharashī écrivent « qu'ils soient restés ou perdus » sans distinguer ; al-ʿAdawī excepte la perte survenue avant que l'on ait pu payer."
    ],
    exemple: "Un ami rend à Tarek un prêt de trente dinars, vieux de deux ans. En mouharram, vingt-deux dinars : Tarek donne sur vingt-deux. En rabiʿ, cinq : il donne un huitième de dinar. En chaʿban, les trois derniers : il donne encore un quarantième de trois. Il ne se demande plus si le versement est petit.",
    erreurs_frequentes: [
      "Attendre que les versements suivants atteignent de nouveau vingt dinars.",
      "Oublier de donner sur les tout petits derniers versements."
    ],
    termes: [
      { ar: "اِقْتِضَاء", translit: "iqtidâ'", def: "Encaissement : se faire rembourser ce que quelqu'un doit, en une ou plusieurs fois." }
    ],
    quiz: [
      { q: "On t'a déjà rendu vingt dinars d'un prêt, et tu en as donné la zakât. On t'en rend deux de plus. Que fais-tu ?", choix: ["Rien, deux est trop petit", "Tu attends d'en avoir vingt", "Tu donnes un quarantième des deux", "Tu donnes un quarantième de vingt-deux"], bonne: 2, explication: "« ثُمَّ يُزَكِّي قَلِيلَ مَا يَقْتَضِي وَكَثِيرَهُ » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Quelle est la date de ce petit versement, pour l'année suivante ?", choix: ["Celle du premier versement", "Le premier mouharram", "Il n'en a pas", "Le jour où tu l'as reçu"], bonne: 3, explication: "« وَيَكُونُ حَوْلُهُ يَوْمَ قَبْضِهِ وَلَوْ كَانَ دِينَارًا وَاحِدًا » (Ibn Bashīr, par al-Mawwāq)." },
      { q: "Tu avais déjà dépensé les vingt premiers. Est-ce que cela change la règle ?", choix: ["Oui, on repart de zéro", "Non", "Oui, on donne la moitié", "Oui, le versement devient un cadeau"], bonne: 1, explication: "« وَسَوَاءٌ بَقِيَ أَوْ أَنْفَقَهُ » (al-Kharashī)." },
      { q: "Mise en situation : on te rend vingt-quatre dinars, puis quatre, puis un. Sur combien auras-tu donné la zakât en tout ?", choix: ["Vingt-neuf", "Vingt-quatre", "Vingt-huit", "Vingt"], bonne: 0, explication: "Vingt-quatre, puis quatre, puis un : chaque versement compte, « وَإِنْ قَلَّ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "315" },
    alertes: [
      "Texte : Mawāhib (569/865) porte « وَيَكُونُ حَوْلُ مَا اقْتَضَاهُ بَعْدَ النِّصَابِ مِمَّنْ قَبَضَهُ », « de celui qui l'a reçu » ; lecture proposée : « مِنْ يَوْمِ قَبْضِهِ », « du jour où il l'a reçu », d'après Ibn Bashīr et ʿUlaysh (n° 1648).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 469 (Shamela 21604, page 468) ; témoins : al-Kharashī et al-ʿAdawī (91/546–547) ; al-Mawwāq (21611/894) ; ʿUlaysh (21614/578)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-281 */
  /* Unité 282 — zak-01-04-13 à -14c : deux versements qui servent au commerce, dates oubliées, versements mêlés à de l'argent nouveau ; synthèse du faṣl zak-01-04 */
  {
    id: "zak-01-04-13",
    kitab: "zak", bab: "01", fasl: "04", ordre: 13,
    titre: "Deux petits versements, une marchandise achetée avec chacun, les deux possédées en même temps : on paie sur les deux ventes",
    titre_ar: "وَإِنْ اقْتَضَى دِينَارًا فَآخَرَ فَاشْتَرَى بِكُلٍّ سِلْعَةً بَاعَهَا بِعِشْرِينَ فَإِنْ بَاعَهَا مَعًا أَوْ إحْدَاهُمَا بَعْدَ شِرَاءِ الْأُخْرَى زَكَّى الْأَرْبَعِينَ",
    objectif: "Savoir quand le gain de deux petits versements compte en entier.",
    matn: "وَإِنْ اقْتَضَى دِينَارًا فَآخَرَ فَاشْتَرَى بِكُلٍّ سِلْعَةً بَاعَهَا بِعِشْرِينَ فَإِنْ بَاعَهَا مَعًا أَوْ إحْدَاهُمَا بَعْدَ شِرَاءِ الْأُخْرَى زَكَّى الْأَرْبَعِينَ",
    regle_pratique: "On te rend deux dinars d'un vieux prêt. Le même jour, tu achètes une marchandise avec chacun, puis tu vends chacune vingt dinars. Tu donnes la zakât sur les quarante dinars, au moment des ventes.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si les deux achats n'ont pas eu lieu en même temps, l'avis retenu est différent : voir la fiche 13b."
    },
    explication: "Le cas paraît étrange : deux dinars deviennent quarante. Khalīl prend de petits nombres pour bien montrer l'idée. Tu te souviens de la fiche 26 du faṣl précédent : pour Ibn al-Qāsim, le gain est censé exister dès le jour de l'achat. La vente ne fait que le montrer. Ici, les deux marchandises ont été achetées en même temps. Ce jour-là, tu avais donc déjà, cachés dans ces marchandises, vingt et vingt. Tout est arrivé ensemble, et tout compte. Tu vends les deux d'un coup ? Tu donnes sur quarante. Tu vends l'une aujourd'hui et l'autre plus tard ? Tu donnes d'abord sur vingt et un : les vingt de la vente, et le dinar qui a payé l'autre marchandise. Puis sur dix-neuf, à la seconde vente. Cela fait quarante.",
    aqwal: [
      { auteur: "Ibn Yūnus et an-Nawādir ; choisi par Ibn ʿArafa, al-Ḥaṭṭāb et ar-Ramāṣī (al-Dasūqī, ʿUlaysh)", avis: "On donne sur quarante seulement si les deux marchandises ont été achetées en même temps.", statut: "qawl" },
      { auteur: "Khalīl, comme Ibn al-Ḥājib, Ibn Shās, al-Qarāfī et al-Lakhmī", avis: "Il suffit que l'on ait possédé les deux marchandises en même temps, quel que soit l'ordre des achats.", statut: "qawl" }
    ],
    muatamad: "Confirmé, plus étroit que la lettre de Khalīl : « لَكِنَّ الْمُعْتَمَدَ أَنَّهُ إنَّمَا يُزَكِّي الْأَرْبَعِينَ فِي ثَلَاثِ صُوَرٍ وَهِيَ مَا إذَا اشْتَرَى السِّلْعَتَيْنِ بِالدِّينَارَيْنِ مَعًا » (al-Dardīr).",
    tarjih_hattab: "Il choisit l'avis d'Ibn ʿArafa : « وَهُوَ الظَّاهِرُ الَّذِي لَا شَكَّ فِيهِ لِمَنْ تَأَمَّلَ وَأَنْصَفَ ».",
    tanbihat: [
      "On suppose que tu n'as rien d'autre, ou trop peu pour atteindre le minimum (al-Ḥaṭṭāb).",
      "Si la première vente et l'autre dinar n'atteignent pas le minimum, on attend la seconde vente, et l'on donne alors sur le tout (Ibn Yūnus et Ibn ʿArafa, cités par al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "On rend à Issam deux dinars, l'un en mouharram, l'autre en rajab, d'un prêt vieux de deux ans. En rajab, il achète au même marché une vieille montre et un vieux livre, un dinar chacun. Un expert reconnaît leur valeur : il les vend vingt dinars pièce. Il donne la zakât sur quarante : un dinar.",
    erreurs_frequentes: [
      "Croire qu'il faut attendre une année après les ventes.",
      "Appliquer la règle quand les deux achats ont eu lieu à des dates différentes."
    ],
    termes: [
      { ar: "رِبْح", translit: "ribh", def: "Gain : ce que le prix de vente d'une marchandise dépasse de son prix d'achat." },
      { ar: "اِقْتِضَاء", translit: "iqtidâ'", def: "Encaissement : se faire rembourser ce que quelqu'un doit, en une ou plusieurs fois." }
    ],
    quiz: [
      { q: "À quelle condition donne-t-on sur les quarante dinars, selon l'avis retenu ?", choix: ["Vendre les deux marchandises au même client", "Vendre au même prix", "Avoir acheté les deux marchandises en même temps", "Avoir reçu les deux dinars le même jour"], bonne: 2, explication: "« فَإِنْ اشْتَرَاهُمَا مَعًا زَكَّى أَرْبَعِينَ وَإِلَّا أَحَدًا وَعِشْرِينَ » (ʿUlaysh)." },
      { q: "Pour Ibn al-Qāsim, quand le gain existe-t-il ?", choix: ["Le jour de la vente", "Le jour de l'achat", "Un an après la vente", "Le jour où l'on compte son argent"], bonne: 1, explication: "« لِأَنَّ الرِّبْحَ يُقَدَّرُ وُجُودُهُ يَوْمَ الشِّرَاءِ » (al-Dardīr)." },
      { q: "Tu vends la première marchandise vingt dinars, et tu gardes la seconde. Sur combien donnes-tu ce jour-là ?", choix: ["Vingt", "Quarante", "Dix-neuf", "Vingt et un"], bonne: 3, explication: "« عِشْرُونَ ثَمَنُهَا وَالدِّينَارُ الَّذِي اشْتَرَى بِهِ الْأُخْرَى » (al-Dasūqī)." },
      { q: "Mise en situation : avec deux dinars rendus, tu achètes le même matin deux lots de tissu. Tu les vends ensemble, quinze dinars chacun. Sur combien donnes-tu ?", choix: ["Trente", "Quinze", "Deux", "Rien, chacun est sous le minimum"], bonne: 0, explication: "Les deux achats ont eu lieu ensemble : tout compte. Quinze et quinze font trente." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "315-316" },
    alertes: [
      "La règle pratique suit le muʿtamad, plus étroit que la lettre du matn.",
      "Le « ص » de Mawāhib n'a pas « مَعًا » (n° 1639).",
      "Texte : Mawāhib (569/866) porte « أَنَّ الرِّبْحَ بِقَدْرِ حُصُولِهِ », « à la mesure de » ; lire « يُقَدَّرُ », « est censé exister », comme al-Dardīr (21604/469) et la suite de la même page (n° 1649).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 469–470 (Shamela 21604, pages 468–469) ; témoins : al-Kharashī et al-ʿAdawī (91/547) ; al-Mawwāq (21611/894–896) ; ʿUlaysh (21614/578–579)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-13b",
    kitab: "zak", bab: "01", fasl: "04", ordre: 13,
    titre: "Sinon, on paie sur la première vente et sur le dinar de l'autre versement",
    titre_ar: "وَإِلَّا أَحَدًا وَعِشْرِينَ",
    objectif: "Savoir sur combien donner quand les deux achats n'ont pas eu lieu ensemble.",
    matn: "وَإِلَّا أَحَدًا وَعِشْرِينَ",
    regle_pratique: "Même cas que la fiche 13, mais tu as acheté les deux marchandises à des dates différentes. À la première vente, tu donnes sur son prix et sur l'autre dinar : vingt et un. Le gain de la seconde vente attend une année.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Pourquoi une simple différence de date change-t-elle tout ? Suis l'argent. Avec le premier dinar, tu achètes un vase. Son gain compte dès ce jour : le vase vaut déjà vingt dinars. L'autre dinar est encore dans ta poche. Vingt et un : c'est assez, la zakât est due sur les deux. Ensuite seulement, tu utilises l'autre dinar pour acheter une lampe. Ce dinar a déjà été compté. Son gain, dix-neuf dinars, est le gain d'un argent qui a payé sa zakât. Il suit donc l'année qui vient, comme en fiche 24 du faṣl précédent. Khalīl n'applique cette règle que si le vase a été vendu avant l'achat de la lampe. L'avis retenu l'étend à tous les achats faits à des dates différentes.",
    aqwal: [
      { auteur: "Ibn al-Mawwāz (par al-Mawwāq)", avis: "Un dinar rendu devient vingt par le commerce, puis un second dinar rendu devient vingt à son tour : on donne sur vingt et un seulement.", statut: "non_precise" }
    ],
    muatamad: "Confirmé, et étendu : « وَمَا عَدَا هَذِهِ يُزَكِّي أَحَدًا وَعِشْرِينَ » (al-Dardīr).",
    tarjih_hattab: "Même choix qu'en fiche 13 : dans les six cas discutés, il ne retient que vingt et un.",
    tanbihat: [
      "On peut compter onze situations, selon l'ordre des achats et des ventes. Dans trois, tout compte, car les achats ont eu lieu ensemble ; dans les huit autres, on donne sur vingt et un (al-Ḥaṭṭāb, d'après Ibn ʿArafa)."
    ],
    divergences: [
      "Si l'on vend d'abord la marchandise achetée en second, Ibn Yūnus juge l'autre avis erroné ; Ibn ʿArafa lui répond qu'il n'est pas erroné (al-Mawwāq)."
    ],
    exemple: "On rend un dinar à Meriem en mouharram. Elle achète un tapis. En safar, on lui rend un second dinar, et elle achète un miroir. En rabiʿ, elle vend le tapis vingt dinars : elle donne sur vingt et un. En joumada, elle vend le miroir vingt dinars. Pour les dix-neuf de gain, elle attend le mois de rabiʿ suivant.",
    erreurs_frequentes: [
      "Donner sur quarante dans tous les cas, en suivant la lettre de Khalīl.",
      "Oublier l'autre dinar et ne donner que sur vingt."
    ],
    termes: [
      { ar: "رِبْح", translit: "ribh", def: "Gain : ce que le prix de vente d'une marchandise dépasse de son prix d'achat." }
    ],
    quiz: [
      { q: "Que compte-t-on dans les « vingt et un » ?", choix: ["Vingt et un dinars de gain", "Le prix de la première vente et l'autre dinar", "Les deux dinars et dix-neuf de gain sur chacun", "Le prix des deux ventes"], bonne: 1, explication: "« عِشْرِينَ ثَمَنَهَا وَالدِّينَارَ الَّذِي لَمْ يَشْتَرِ بِهِ » (al-Dardīr)." },
      { q: "Que devient le gain de la seconde vente ?", choix: ["Il attend une année", "Il est dispensé pour toujours", "On donne dessus aussitôt", "On le donne en entier"], bonne: 0, explication: "« لِأَنَّهَا رِبْحُ مَالٍ زَكَا نَعَمْ حَوْلُهَا حَوْلُ أَصْلِهَا » (al-Kharashī)." },
      { q: "À partir de quand compte-t-on l'année de ce gain ?", choix: ["De la seconde vente", "Du second achat", "Du jour où l'on a donné la zakât sur les vingt et un", "Du premier mouharram"], bonne: 2, explication: "« فَيُعْتَبَرُ حَوْلُهُ مِنْ يَوْمِ زَكَاتِهِ » (al-Dardīr)." },
      { q: "Mise en situation : tu achètes une première marchandise en safar, une seconde en rabiʿ, avec deux dinars rendus. Tu vends la première trente dinars en joumada. Sur combien donnes-tu ?", choix: ["Trente", "Vingt et un", "Soixante", "Trente et un"], bonne: 3, explication: "Les trente dinars de la vente, et le dinar qui a payé la seconde marchandise." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "315-316" },
    alertes: [
      "La règle pratique suit le muʿtamad, plus large ici que la lettre du matn.",
      "Le « ص » de Mawāhib porte « إحْدَى وَعِشْرِينَ » (n° 1639).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 470 (Shamela 21604, page 469) ; témoins : al-Kharashī et al-ʿAdawī (91/547) ; al-Mawwāq (21611/894–897) ; ʿUlaysh (21614/579)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-13c",
    kitab: "zak", bab: "01", fasl: "04", ordre: 13,
    titre: "Un versement dont on a oublié la date se rattache au versement précédent ; pour l'argent nouveau, c'est l'inverse",
    titre_ar: "وَضُمَّ لِاخْتِلَاطِ أَحْوَالِهِ آخِرٌ لِأَوَّلٍ عَكْسُ الْفَوَائِدِ",
    objectif: "Savoir quelle date retenir quand on a oublié celle d'un versement.",
    matn: "وَضُمَّ لِاخْتِلَاطِ أَحْوَالِهِ آخِرٌ لِأَوَّلٍ عَكْسُ الْفَوَائِدِ",
    regle_pratique: "Tu as oublié la date d'un remboursement ? Tu lui donnes la date du versement connu qui le précède. Pour une somme reçue en cadeau ou gagnée autrement, tu fais l'inverse : tu lui donnes la date de la somme connue qui la suit.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "On te rend un prêt en trois fois : en mouharram, un jour oublié, puis en rajab. Le deuxième versement prend la date de mouharram. Pourquoi la plus tôt ? Parce que l'argent prêté a déjà son année derrière lui. On n'attendait que son retour. Avancer un peu la date ne fait courir aucun risque de payer trop tôt. Pour un cadeau, c'est le contraire. Son année est devant lui. Si tu choisis une date trop proche du début, tu donnes la zakât avant l'heure. On choisit donc la date suivante. Retiens l'image : le prêt regarde en arrière, le cadeau regarde en avant.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "Versements trop nombreux et mêlés : on rattache le dernier à ce qui le précède. Sommes nouvelles mêlées : on rattache la première à la dernière.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنَّهُ يُضَمُّ مَا جُهِلَ وَقْتُهُ لِلْمُتَقَدِّمِ عَلَيْهِ الْمَعْلُومِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Khalīl ne parle pas de celui qui a oublié la date du premier versement. Al-Dasūqī et al-ʿAdawī penchent pour le rattacher au suivant. Si l'on a tout oublié, al-ʿAdawī propose la prudence en faveur des pauvres pour un prêt, et en faveur du propriétaire pour l'argent nouveau."
    ],
    exemple: "Un client rembourse Driss en trois fois. Driss a noté le premier versement, en safar, et le troisième, en chawwal. Pour le deuxième, sa page est tachée. Il le compte avec celui de safar. Son frère a reçu trois cadeaux et oublié la date du deuxième : il le compte avec le troisième.",
    erreurs_frequentes: [
      "Choisir la même règle pour un prêt et pour un cadeau.",
      "Changer aussi les dates que l'on connaît : seule la date oubliée se déplace."
    ],
    termes: [
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "Remboursement en trois fois : rabiʿ, date oubliée, chaʿban. Quelle date prend le deuxième ?", choix: ["Rabiʿ", "Chaʿban", "Une date au milieu", "Aucune, il est dispensé"], bonne: 0, explication: "« فَيُضَمُّ الثَّانِي لِلْأَوَّلِ » (al-Dasūqī), dans un cas semblable." },
      { q: "Trois cadeaux : safar, date oubliée, rajab. Quelle date prend le deuxième ?", choix: ["Safar", "Mouharram", "Il n'en a pas", "Rajab"], bonne: 3, explication: "« ضُمَّتْ الثَّانِيَةُ لِلثَّالِثَةِ » (al-Dasūqī)." },
      { q: "Pourquoi ne pas choisir la date la plus tôt pour un cadeau ?", choix: ["Un cadeau est plus petit", "On donnerait la zakât avant que l'année soit finie", "Un cadeau n'a jamais de date", "Le donateur doit être consulté"], bonne: 1, explication: "« لِأَنَّهُ إذَا رَدَّ آخِرَ الْفَوَائِدِ إلَى الْأَوَّلِ أَدَّى الزَّكَاةَ قَبْلَ حَوْلِهَا » (Ibn Abī Zayd, par al-Mawwāq)." },
      { q: "Mise en situation : un ami t'a remboursé quatre fois. Tu ne connais que la date du premier versement, en mouharram. Que fais-tu pour les trois autres ?", choix: ["Tu leur donnes la date d'aujourd'hui", "Tu ne donnes rien dessus", "Tu leur donnes la date de mouharram", "Tu attends une année de plus"], bonne: 2, explication: "« يَعْنِي إذَا نَسِيَ أَوْقَاتَ الِاقْتِضَاءَاتِ مَا عَدَا وَقْتَ الْأَوَّلِ مِنْهَا فَإِنَّهُ يَضُمُّهَا لَهُ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "317" },
    alertes: [
      "Segment sans « ص » dans Mawāhib ; al-Ḥaṭṭāb y fait allusion en expliquant le segment 14.",
      "ʿUlaysh n'a pas « آخِرٌ » dans son texte de Khalīl, et al-Mawwāq imprime « آخَرُ » (n° 1640).",
      "« Le prêt regarde en arrière » est une image de notre part, d'après la raison donnée par ʿUlaysh.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 470–471 (Shamela 21604, pages 469–470) ; témoins : al-Kharashī et al-ʿAdawī (91/547–548) ; al-Mawwāq (21611/897) ; ʿUlaysh (21614/579)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-14",
    kitab: "zak", bab: "01", fasl: "04", ordre: 14,
    titre: "Un versement s'ajoute à tous les autres ; l'argent nouveau, seulement aux versements qui le suivent",
    titre_ar: "وَالِاقْتِضَاءُ لِمِثْلِهِ مُطْلَقًا وَالْفَائِدَةُ لِلْمُتَأَخِّرِ مِنْهُ",
    objectif: "Savoir ce que l'on additionne quand remboursements et argent nouveau se mêlent.",
    matn: "وَالِاقْتِضَاءُ لِمِثْلِهِ مُطْلَقًا وَالْفَائِدَةُ لِلْمُتَأَخِّرِ مِنْهُ",
    regle_pratique: "Les versements d'un même prêt s'additionnent toujours entre eux, même déjà dépensés. L'argent nouveau, lui, s'ajoute aux versements reçus après la fin de son année, mais pas à ceux que tu avais reçus et dépensés avant.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si ce que l'on peut additionner n'atteint pas le minimum, rien n'est dû."
    },
    explication: "Deux sortes d'argent se croisent : les morceaux d'un prêt qui revient, et de l'argent nouveau, un cadeau par exemple. Les morceaux du prêt sont de la même famille. Ils ont tous déjà passé leur année chez toi ou chez l'emprunteur. On les additionne donc sans condition, avant ou après, dépensés ou non. L'argent nouveau est plus exigeant. Il ne se joint à un versement que si les deux ont vécu une année ensemble. Un versement dépensé avant l'arrivée du cadeau ne l'a jamais rencontré. Dépensé avant la fin de l'année du cadeau, il ne l'a pas accompagné assez longtemps. Mais s'il est encore dans ta bourse le jour où cette année se termine, on les additionne.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (al-Ḥaṭṭāb)", avis: "Un versement dépensé avant la fin de l'année de l'argent nouveau ne s'ajoute pas à lui.", statut: "non_precise" },
      { auteur: "Ashhab (al-Ḥaṭṭāb)", avis: "Il s'y ajoute, si les deux ont été présents en même temps.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « (وَ) ضُمَّتْ (الْفَائِدَةُ لِلْمُتَأَخِّرِ مِنْهُ) أَيْ مِنْ الِاقْتِضَاءِ لَا لِلْمُتَقَدِّمِ مِنْهُ الْمُنْفَقِ قَبْلَ حُصُولِهَا أَوْ حَوْلِهَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Versement dépensé avant même l'arrivée de l'argent nouveau : tous s'accordent à ne pas les additionner. La divergence avec Ashhab ne porte que sur un versement dépensé après (al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Nour reçoit huit dinars d'un prêt et les dépense. Sa tante lui offre ensuite douze dinars. Un an après, le prêt lui rapporte encore neuf dinars. Les douze et les neuf s'additionnent : vingt et un, elle donne dessus. Les huit premiers ne s'ajoutent qu'aux neuf, car ils viennent du même prêt : dix-sept, trop peu.",
    erreurs_frequentes: [
      "Tout additionner sans regarder ce qui a été dépensé, et quand.",
      "Croire que l'argent dépensé ne compte jamais."
    ],
    termes: [
      { ar: "اِقْتِضَاء", translit: "iqtidâ'", def: "Encaissement : se faire rembourser ce que quelqu'un doit, en une ou plusieurs fois." }
    ],
    quiz: [
      { q: "Que peut-on toujours additionner ?", choix: ["Deux cadeaux", "Un cadeau et un prêt", "Un salaire et un cadeau", "Deux versements d'un même prêt"], bonne: 3, explication: "« سَوَاءٌ بَقِيَتْ الِاقْتِضَاءَاتُ السَّابِقَةُ أَوْ أُنْفِقَتْ، أَوْ ضَاعَتْ » (al-Kharashī)." },
      { q: "Tu dépenses un versement, puis on t'offre de l'argent. Les additionne-t-on ?", choix: ["Non", "Oui", "Oui, après une année", "Oui, si les sommes sont égales"], bonne: 0, explication: "« لَا لِلْمُتَقَدِّمِ الْمُنْفَقِ قَبْلَ حُصُولِهَا » (al-Kharashī)." },
      { q: "Le versement est encore dans ta bourse quand l'année du cadeau se termine. Que fait-on ?", choix: ["On ne compte que le cadeau", "On ne compte que le versement", "On additionne les deux", "On attend une année de plus"], bonne: 2, explication: "« أَمَّا لَوْ اسْتَمَرَّ بَاقِيًا حَتَّى حَالَ حَوْلُهَا فَإِنَّهُ يُضَمُّ إلَيْهَا » (al-Kharashī)." },
      { q: "Mise en situation : tu as reçu un cadeau de treize dinars il y a quatorze mois, et tu l'as dépensé le mois dernier. On te rend aujourd'hui huit dinars d'un vieux prêt. Que dois-tu ?", choix: ["Rien, le cadeau est dépensé", "La zakât sur vingt et un", "La zakât sur huit", "La zakât sur treize"], bonne: 1, explication: "Le cadeau avait fini son année : « وَسَوَاءٌ كَانَتْ بَاقِيَةً أَوْ أُنْفِقَتْ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "317-318" },
    alertes: [
      "Texte : Mawāhib (569/867) porte « وَلَمْ تَجْتَمِعْ هِيَ فَائِدَةً », phrase sans suite ; lecture proposée : « هِيَ وَإِيَّاهُ », « et ne s'est pas trouvée avec lui » (n° 1650).",
      "Texte : ʿUlaysh (21614/580) porte « الْمُتَّفَقِ قَبْلَ اسْتِفَادَتِهَا », « convenu » ; lire « الْمُنْفَقِ », « dépensé », comme al-Dardīr (21604/470) (n° 1651).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 471 (Shamela 21604, page 470) ; témoins : al-Kharashī (91/548) ; al-Mawwāq (21611/890, 897) ; ʿUlaysh (21614/580)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-14b",
    kitab: "zak", bab: "01", fasl: "04", ordre: 14,
    titre: "Exemple : on reçoit cinq dinars d'un prêt, puis dix d'argent nouveau, puis dix du prêt : on paie sur les vingt derniers",
    titre_ar: "فَإِنْ اقْتَضَى خَمْسَةً بَعْدَ حَوْلٍ ثُمَّ اسْتَفَادَ عَشَرَةً وَأَنْفَقَهَا بَعْدَ حَوْلِهَا ثُمَّ اقْتَضَى عَشَرَةً زَكَّى الْعَشَرَتَيْنِ",
    objectif: "Appliquer la règle précédente à l'exemple de Khalīl.",
    matn: "فَإِنْ اقْتَضَى خَمْسَةً بَعْدَ حَوْلٍ ثُمَّ اسْتَفَادَ عَشَرَةً وَأَنْفَقَهَا بَعْدَ حَوْلِهَا ثُمَّ اقْتَضَى عَشَرَةً زَكَّى الْعَشَرَتَيْنِ",
    regle_pratique: "On te rend cinq dinars d'un prêt, et tu les dépenses. Tu reçois ensuite dix dinars d'argent nouveau, et leur année passe. Puis on te rend dix dinars du prêt. Tu donnes la zakât sur ces dix et sur les dix d'argent nouveau, mais pas sur les cinq.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si les cinq premiers dinars étaient encore là à la fin de l'année de l'argent nouveau, on les compterait aussi (al-Dardīr)."
    },
    explication: "Khalīl met sa règle en nombres. Prends-la en deux temps. D'abord, l'argent nouveau : dix dinars, qui ont passé leur année. Il s'ajoute au versement qui arrive après, dix dinars. Dix et dix font vingt : la zakât est due. Peu importe que l'argent nouveau ait déjà été dépensé. Ensuite, les cinq premiers dinars. L'argent nouveau ne les a pas rencontrés, ils étaient déjà dépensés. Ils ne s'ajoutent donc qu'aux versements du prêt : cinq et dix font quinze. Trop peu. On les laisse de côté, pour l'instant.",
    aqwal: [
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "Les cinq premiers dinars s'ajoutent aux dix du prêt, mais non à l'argent nouveau venu après eux.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « دُونَ الْخَمْسَةِ الْأُولَى لِعَدَمِ كَمَالِ النِّصَابِ بِالِاقْتِضَاءَيْنِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb insiste : il faut comprendre que les cinq premiers dinars ont été dépensés. Un commentateur les avait crus encore présents ; l'exemple ne tiendrait plus."
    ],
    divergences: [
      "Certains raisonnent autrement : l'argent nouveau se lie aux dix du prêt, et ceux-ci se lient aux cinq. Tout serait donc lié, et l'on donnerait sur vingt-cinq. Khalīl ne suit pas cette idée : l'associé de mon associé n'est pas mon associé (al-Dasūqī, ʿUlaysh)."
    ],
    exemple: "Un ancien collègue rend cinq dinars à Reda, qui les dépense. Le mois suivant, Reda touche une prime de dix dinars. Quatorze mois passent. Le collègue lui rend dix dinars de plus. Reda donne la zakât sur vingt dinars : un demi-dinar. Pour les cinq premiers, il attend de voir si le reste du prêt arrive.",
    erreurs_frequentes: [
      "Additionner les trois sommes et donner sur vingt-cinq.",
      "Ne donner que sur les dix du prêt, ou ne rien donner."
    ],
    termes: [
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Dans l'exemple de Khalīl, sur combien donne-t-on ?", choix: ["Quinze", "Vingt-cinq", "Vingt", "Dix"], bonne: 2, explication: "« الْفَائِدَةُ وَالَّتِي اقْتَضَاهَا بَعْدَهَا » (al-Dardīr) : dix et dix." },
      { q: "Pourquoi les cinq premiers dinars ne s'ajoutent-ils pas à l'argent nouveau ?", choix: ["Ils sont trop peu nombreux", "Ils viennent d'un prêt", "Ils sont en argent", "Ils étaient dépensés avant la fin de son année"], bonne: 3, explication: "« إذَا كَانَ أَنْفَقَهَا قَبْلَ حُصُولِ الْفَائِدَةِ أَوْ قَبْلَ حَوْلِهَا » (al-Kharashī)." },
      { q: "Et si les cinq étaient restés dans la bourse jusque-là ?", choix: ["Rien ne changerait", "On donnerait aussi dessus", "On ne donnerait sur rien", "On attendrait un an"], bonne: 1, explication: "« وَإِلَّا لَوْ بَقِيَتْ إلَى تَمَامِ حَوْلِهَا ضُمَّتْ » (al-Kharashī)." },
      { q: "Mise en situation : on te rend quatre dinars, dépensés aussitôt. Tu reçois ensuite un cadeau de huit dinars. Deux ans après, on te rend treize dinars du même prêt. Sur combien donnes-tu ?", choix: ["Vingt et un", "Vingt-cinq", "Dix-sept", "Treize"], bonne: 0, explication: "Huit et treize font vingt et un. Les quatre premiers ne s'ajoutent qu'aux treize : dix-sept, trop peu." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "317-318" },
    alertes: [
      "Le « ص » de Mawāhib porte « فَأَنْفَقَهَا فَعَلَى حَوْلِهَا » et « الْعِشْرِينَ » (n° 1641).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 471–472 (Shamela 21604, pages 470–471) ; témoins : al-Kharashī (91/548–549) ; al-Mawwāq (21611/897–898) ; ʿUlaysh (21614/580)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-14c",
    kitab: "zak", bab: "01", fasl: "04", ordre: 14,
    titre: "Et sur les cinq premiers aussi, si le prêt en rapporte encore cinq",
    titre_ar: "وَالْأُولَى إنْ اقْتَضَى خَمْسَةً",
    objectif: "Savoir quand on revient sur un versement laissé de côté.",
    matn: "وَالْأُولَى إنْ اقْتَضَى خَمْسَةً",
    regle_pratique: "Suite de l'exemple : on te rend encore cinq dinars du prêt. Les versements du prêt font maintenant cinq, dix et cinq : vingt. Tu donnes la zakât sur ces cinq derniers, et aussi sur les cinq premiers.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Tant que les versements du prêt n'atteignent pas le minimum entre eux, rien n'est dû sur les cinq premiers."
    },
    explication: "Les cinq premiers dinars attendaient. Seuls, ils étaient trop peu, et l'argent nouveau ne pouvait pas les aider. Mais le prêt continue de revenir. Avec ces cinq nouveaux dinars, les versements du prêt atteignent vingt à eux seuls. La porte s'ouvre pour tous. Sur les dix du milieu, tu as déjà donné : tu n'y reviens pas. Il reste les cinq premiers et les cinq derniers. Tu donnes sur dix. En tout, tu auras donné une seule fois sur chaque dinar reçu, prêt et argent nouveau : trente. C'est la même idée qu'en fiche 05 : dépenser un versement ne l'efface pas.",
    aqwal: [
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "Il donne sur ces cinq dinars et sur les cinq premiers, car il a maintenant reçu vingt dinars de son prêt.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (الْأُولَى إنْ اقْتَضَى خَمْسَةً) أُخْرَى مَعَ تَزْكِيَةِ هَذِهِ الْخَمْسَةِ الْمُقْتَضَاةِ أَيْضًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Reprenons Reda. Il a donné sur vingt dinars : la prime et le deuxième versement. Trois mois après, le collègue lui rend les cinq derniers. Reda additionne les versements du prêt : cinq, dix, cinq. Il donne sur les dix dinars restants, un quart de dinar. Le compte est clos.",
    erreurs_frequentes: [
      "Donner une seconde fois sur les dix dinars déjà comptés.",
      "Oublier les cinq premiers, parce qu'ils sont dépensés depuis longtemps."
    ],
    termes: [
      { ar: "اِقْتِضَاء", translit: "iqtidâ'", def: "Encaissement : se faire rembourser ce que quelqu'un doit, en une ou plusieurs fois." }
    ],
    quiz: [
      { q: "Pourquoi les cinq premiers dinars comptent-ils maintenant ?", choix: ["Ils ont été rendus", "L'argent nouveau les complète", "Une année de plus est passée", "Les versements du prêt atteignent vingt à eux seuls"], bonne: 3, explication: "« لِحُصُولِ النِّصَابِ مِنْ مَجْمُوعِ الِاقْتِضَاءَاتِ » (al-Dardīr)." },
      { q: "Sur combien donne-t-on ce jour-là, si l'on avait déjà donné sur les vingt ?", choix: ["Cinq", "Dix", "Vingt", "Trente"], bonne: 1, explication: "« فَإِنَّهُ يُزَكِّي الْأُولَى وَالْأَخِيرَةَ فَقَطْ » (al-Dasūqī) : cinq et cinq." },
      { q: "Au lieu de cinq, on ne te rend que trois dinars. Que fais-tu des cinq premiers ?", choix: ["Rien encore : cinq, dix et trois font dix-huit", "Tu donnes dessus", "Tu donnes la moitié", "Tu les oublies pour toujours"], bonne: 0, explication: "Il faut que les versements du prêt atteignent vingt entre eux." },
      { q: "Mise en situation : un prêt revient en trois fois, six, neuf et sept dinars. Tu as dépensé chaque versement. Tu n'as rien reçu d'autre. Sur combien donnes-tu au troisième ?", choix: ["Sept", "Seize", "Vingt-deux", "Rien, tout est dépensé"], bonne: 2, explication: "Six, neuf et sept font vingt-deux. « الِاقْتِضَاءَاتِ تُضَمُّ لِبَعْضِهَا، وَلَوْ أَنْفَقَ الْمُتَقَدِّمَ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "317-318" },
    alertes: [
      "Le « ص » de Mawāhib et ʿUlaysh portent « وَالْأَوْلَى » (n° 1642) ; le Mukhtaṣar seul, « ابن اقتضى » (n° 1643).",
      "Texte : Mawāhib (569/868) porte « زَكَّى الْخَمْسِينَ », « il donne sur cinquante » ; lire « الْخَمْسَتَيْنِ », « sur les deux cinq », comme le disent al-Dardīr et Ibn Yūnus (n° 1652).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 472 (Shamela 21604, page 471) ; témoins : al-Kharashī (91/549) ; al-Mawwāq (21611/898) ; ʿUlaysh (21614/580)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-04-syn",
    type: "synthese",
    kitab: "zak", bab: "01", fasl: "04",
    titre: "La zakât de l'argent prêté",
    quiz: [
      { q: "Tu as prêté trente dinars. On te les rend après cinq ans. Combien d'années de zakât donnes-tu ?", choix: ["Une", "Cinq", "Quatre", "Aucune"], bonne: 0, explication: "Voir la fiche 08." },
      { q: "Mise en situation : un ami te doit vingt-cinq dinars et n'a encore rien rendu. L'année passe. Que donnes-tu sur cette somme ?", choix: ["Un quarantième", "La moitié d'un quarantième", "Rien avant d'être remboursé", "Un dixième"], bonne: 2, explication: "Voir la fiche 01b." },
      { q: "On te rend huit dinars, puis treize. Tu as dépensé les huit. Sur combien donnes-tu ?", choix: ["Treize", "Vingt et un", "Huit", "Rien"], bonne: 1, explication: "Voir les fiches 04 et 05." },
      { q: "Tu effaces la dette de ton débiteur. Que dois-tu sur cette somme ?", choix: ["Un quarantième", "Un quarantième par année", "La moitié", "Rien"], bonne: 3, explication: "Voir la fiche 02 ; si tu l'offres à un tiers, tu dois la zakât." },
      { q: "Mise en situation : tu reçois une indemnité que l'on te devait depuis deux ans. Quand donneras-tu la zakât dessus ?", choix: ["Aujourd'hui, pour deux ans", "Aujourd'hui, pour un an", "Un an après aujourd'hui, s'il t'en reste assez", "Jamais"], bonne: 2, explication: "Voir la fiche 09 ; même règle pour un bien personnel vendu à crédit (10) ou un salaire payé tard (10b)." },
      { q: "On t'a déjà rendu vingt dinars d'un prêt. On t'en rend trois de plus. Que fais-tu ?", choix: ["Tu donnes sur les trois", "Tu attends d'en avoir vingt", "Rien, c'est trop peu", "Tu donnes sur vingt-trois à nouveau"], bonne: 0, explication: "Voir la fiche 12." },
      { q: "Tu as oublié la date d'un remboursement. Laquelle prends-tu ?", choix: ["Celle du versement suivant", "Celle d'aujourd'hui", "Le premier mouharram", "Celle du versement connu qui précède"], bonne: 3, explication: "Voir la fiche 13c ; pour un cadeau, c'est l'inverse." },
      { q: "Mise en situation : tu as onze dinars depuis plus d'un an, et l'on te rend dix dinars d'un vieux prêt. Que dois-tu ?", choix: ["Rien, chaque somme est trop petite", "La zakât sur vingt et un", "La zakât sur dix", "La zakât sur onze"], bonne: 1, explication: "Voir les fiches 06 et 14." }
    ]
  },
  /* FIN-UNITE-282 */
  /* Unité 284 — zak-01-05-01 à -05 : quelles marchandises sont soumises à la zakât */
  {
    id: "zak-01-05-01",
    kitab: "zak", bab: "01", fasl: "05", ordre: 1,
    titre: "La marchandise : la zakât porte sur son prix, si l'objet n'y est pas lui-même soumis",
    titre_ar: "وَإِنَّمَا يُزَكَّى عَرْضٌ لَا زَكَاةَ فِي عَيْنِهِ",
    objectif: "Savoir sur quoi porte la zakât d'un commerçant : l'objet ou son prix.",
    matn: "وَإِنَّمَا يُزَكَّى عَرْضٌ لَا زَكَاةَ فِي عَيْنِهِ",
    regle_pratique: "Ce que tu achètes pour le revendre est soumis à la zakât par son prix, et non par l'objet lui-même. Mais un troupeau, une récolte ou un bijou qui doit déjà sa propre zakât garde sa règle : on ne l'estime pas comme une marchandise.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Si l'objet est lui-même soumis à la zakât, on la donne sur lui, et non sur son prix."
    },
    explication: "Khalīl passe à la marchandise, عَرْض (ʿard) : tout ce qui n'est ni or ni argent. Une étoffe, du fer ou un terrain ne doivent rien par eux-mêmes. C'est l'argent qu'ils représentent qui compte. Pour le marchand qui vend au fil des jours, on prend la valeur de son stock. Pour celui qui attend un bon prix, on prend la somme reçue à la vente. Les fiches 01 à 05b donnent les conditions. Voici la première : l'objet ne doit pas être soumis à la zakât par lui-même. Quarante moutons, par exemple, doivent déjà un mouton. On ne va pas en plus estimer leur prix. En revanche, vingt moutons achetés pour être revendus n'atteignent pas le minimum du bétail : ils sont une marchandise comme une autre.",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "Le blé et les fruits que l'on achète ne sont pas soumis à la zakât par eux-mêmes ; seuls le sont ceux que l'on tire de sa culture.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « أَمَّا مَا فِي عَيْنِهِ زَكَاةٌ كَنِصَابِ مَاشِيَةٍ وَحُلِيٍّ وَحَرْثٍ فَلَا يُقَوَّمُ وَلَوْ كَانَ رَبُّهُ مُدِيرًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Tu as donné la zakât sur ton troupeau, puis tu le vends. Le prix sera soumis à la zakât un an après le jour où tu l'as donnée sur les bêtes (al-Ḥaṭṭāb).",
      "Une récolte dont on a déjà donné la zakât n'y est plus soumise par elle-même ; elle peut donc devenir une marchandise (al-Dardīr)."
    ],
    divergences: [
      "D'après la phrase d'al-Dardīr, un bijou trop léger pour atteindre le minimum serait estimé comme une marchandise. Al-Dasūqī corrige : un bijou n'est jamais estimé, on ne regarde que son poids."
    ],
    exemple: "Mehdi vend des tissus et des outils. Il a aussi acheté dix brebis pour les revendre. Ses tissus, ses outils et ses dix brebis sont des marchandises. Son voisin a acheté soixante brebis pour les revendre : elles atteignent le minimum du bétail, et il donne une bête, sans estimer leur prix.",
    erreurs_frequentes: [
      "Donner deux fois pour le même troupeau : une bête, puis un quarantième de son prix.",
      "Croire que le blé acheté au marché doit le dixième, comme une récolte."
    ],
    termes: [
      { ar: "عَرْض", translit: "ʿard", def: "Marchandise ou objet : tout bien autre que l'or et l'argent." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Sur quoi porte la zakât d'une étoffe achetée pour être revendue ?", choix: ["Sur un morceau de l'étoffe", "Sur rien", "Sur l'argent qu'elle représente", "Sur le salaire du vendeur"], bonne: 2, explication: "« أَيْ ثَمَنُ عَرْضٍ، أَوْ عِوَضُ عَرْضٍ » (al-Kharashī)." },
      { q: "Tu achètes un sac de blé pour le revendre. Dois-tu le dixième dessus ?", choix: ["Non, ce blé ne vient pas de ta culture", "Oui, comme toute récolte", "Oui, mais seulement la moitié", "Oui, si le blé est neuf"], bonne: 0, explication: "« وَإِنَّمَا تَتَعَلَّقُ الزَّكَاةُ بِهَا إذَا خَرَجَتْ مِنْ الْحَرْثِ » (al-Ḥaṭṭāb)." },
      { q: "Tu donnes la zakât sur ton troupeau, puis tu le vends. Quand la dois-tu sur le prix ?", choix: ["Le jour de la vente", "Jamais", "Un an après la vente", "Un an après l'avoir donnée sur les bêtes"], bonne: 3, explication: "« زَكَّى الثَّمَنَ بَعْدَ حَوْلٍ مِنْ يَوْمِ زَكَّى الرِّقَابَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu fais commerce de bétail. Tu as cinquante moutons, achetés pour être revendus, et leur année est finie. Que fais-tu ?", choix: ["Tu estimes leur prix et donnes un quarantième", "Tu donnes la zakât du bétail, une bête", "Tu donnes les deux", "Rien, ils sont à vendre"], bonne: 1, explication: "Ils atteignent le minimum du bétail : « فَإِنَّ الزَّكَاةَ تُؤْخَذُ مِنْهُ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "318" },
    alertes: [
      "Le « ص » de Mawāhib ne porte que « لَا زَكَاةَ فِي عَيْنِهِ ».",
      "Texte : al-Dasūqī (21604/473) porte « وَهِيَ أَنْ لَا يَكُونَ لَا زَكَاةَ فِي عَيْنِهِ », avec une négation de trop, qui renverse la condition ; la condition est bien que l'objet ne soit pas soumis à la zakât (n° 1674).",
      "Les nombres de bêtes des exemples viennent des fiches sur le bétail (faṣl zak-01-01) : le minimum des moutons est de quarante.",
      "Les textes citent les étoffes, les terrains, le fer et le cuivre. Ils ne disent rien des actions ni des sociétés d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 472 (Shamela 21604, page 471) ; témoins : al-Kharashī et al-ʿAdawī (91/549) ; al-Mawwāq (21611/898) ; ʿUlaysh (21614/580)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-01b",
    kitab: "zak", bab: "01", fasl: "05", ordre: 1,
    titre: "Si on l'a achetée ou échangée, et non reçue en cadeau ou en héritage",
    titre_ar: "مُلِكَ بِمُعَاوَضَةٍ",
    objectif: "Savoir si un objet reçu en cadeau ou en héritage peut devenir une marchandise.",
    matn: "مُلِكَ بِمُعَاوَضَةٍ",
    regle_pratique: "Un objet n'est une marchandise que si tu l'as payé, en argent ou contre un autre bien. S'il te vient d'un cadeau, d'un héritage ou d'une dot, tu ne dois rien dessus. Si tu le vends, tu attends un an à partir du jour où tu reçois le prix.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sans échange contre un bien, l'objet n'est pas une marchandise : une nouvelle année commence quand on reçoit son prix."
    },
    explication: "Voici la deuxième condition : une مُعَاوَضَة (mouʿâwada), un échange où chacun donne quelque chose. Tu as payé dix dinars pour un tapis : c'est un échange. Ton oncle t'en offre un : ce n'en est pas un. La différence reste, même si, en recevant le tapis, tu as aussitôt voulu le revendre. Ton intention seule ne suffit pas à en faire une marchandise. Il faut encore que l'échange porte sur un bien. La dot que reçoit une femme répond au mariage, et non à une somme d'argent. De même, ce qu'un mari reçoit de sa femme pour la libérer du mariage, خُلْع (khoulʿ). Ces objets suivent donc la règle du cadeau.",
    aqwal: [
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "Ce que l'on possède sans échange, par héritage, don ou aumône, n'est pas soumis à la zakât, même si l'on veut en faire commerce.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "La marchandise est ce que l'on possède en échange d'autre chose, en vue d'un gain.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (مُلِكَ بِمُعَاوَضَةٍ) مَالِيَّةٍ لَا هِبَةٍ أَوْ إرْثٍ أَوْ خُلْعٍ أَوْ صَدَاقٍ فَيَسْتَقْبِلُ بِثَمَنِ كُلٍّ حَوْلًا مِنْ قَبْضِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Celui qui retarde exprès l'encaissement du prix pour fuir la zakât : al-Kharashī en fait une exception ; al-ʿAdawī le reprend : même alors, l'année ne commence qu'au jour où il reçoit l'argent."
    ],
    exemple: "Lina hérite de trente tapis. Elle décide le jour même de les vendre dans sa boutique. Elle les vend tous en une journée et reçoit quarante dinars. Elle ne doit rien ce jour-là. Un an plus tard, si cet argent est encore chez elle, elle donne un dinar.",
    erreurs_frequentes: [
      "Croire qu'il suffit de vouloir revendre un cadeau pour en faire une marchandise.",
      "Compter l'année depuis le jour de l'héritage, et non depuis celui où l'on reçoit le prix."
    ],
    termes: [
      { ar: "مُعَاوَضَة", translit: "mouʿâwada", def: "Échange où chacun donne une chose contre une autre, comme une vente." },
      { ar: "خُلْع", translit: "khoulʿ", def: "Séparation où la femme donne un bien à son mari pour qu'il la libère du mariage." },
      { ar: "صَدَاق", translit: "sadâq", def: "Don de mariage que le mari doit à sa femme ; on dit aussi « dot »." }
    ],
    quiz: [
      { q: "Lequel de ces objets peut être une marchandise au sens de la zakât ?", choix: ["Un collier reçu en dot", "Une table offerte", "Un tapis hérité", "Une étoffe achetée pour être revendue"], bonne: 3, explication: "Seule l'étoffe vient d'un échange contre un bien : « مُلِكَ بِمُعَاوَضَةٍ »." },
      { q: "On t'offre une étoffe, et tu veux aussitôt la revendre. Cette intention suffit-elle ?", choix: ["Oui, dès le premier jour", "Non, car tu ne l'as pas payée", "Oui, après un mois", "Oui, si l'étoffe est chère"], bonne: 1, explication: "« وَلَوْ نَوَى بِهِ التِّجَارَةَ حِينَ الْمِلْكِ » (al-Kharashī)." },
      { q: "Quand commence l'année pour le prix d'un objet hérité ?", choix: ["Le jour où l'on reçoit le prix", "Le jour du décès", "Le jour du partage", "Le jour où l'on décide de vendre"], bonne: 0, explication: "« وَيَسْتَقْبِلَ بِثَمَنِهِ حَوْلًا مِنْ يَوْمِ قَبَضَهُ » (al-Kharashī)." },
      { q: "Mise en situation : une femme a reçu en dot des bracelets de cuivre. Elle les vend trois ans après pour vingt-cinq dinars. Que doit-elle le jour de la vente ?", choix: ["La zakât de trois ans", "La zakât d'un an", "Rien ; elle comptera un an à partir de ce jour", "La moitié du prix"], bonne: 2, explication: "La dot n'est pas un échange contre un bien : « بَلْ يَسْتَقْبِلُ بِثَمَنِهِ حَوْلًا مِنْ يَوْمِ قَبْضِهِ » (al-ʿAdawī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "318" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. La page indiquée est celle des segments voisins.",
      "Texte : al-Mawwāq (21611/899), citant Ibn Rushd, porte « فَإِنْ نَوَى بِهَا التِّجَارَةَ », « s'il a voulu en faire commerce » ; lire « وَإِنْ », « même s'il », comme le disent Ibn Bashīr et al-Kharashī (n° 1676).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 472 (Shamela 21604, page 471) ; témoins : al-Kharashī et al-ʿAdawī (91/549) ; al-Mawwāq (21611/898–899) ; ʿUlaysh (21614/581)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-01c",
    kitab: "zak", bab: "01", fasl: "05", ordre: 1,
    titre: "Avec l'intention de la revendre, même si l'on compte aussi la louer en attendant",
    titre_ar: "بِنِيَّةِ تَجْرٍ أَوْ مَعَ نِيَّةِ غَلَّةٍ",
    objectif: "Savoir quelle intention, au moment de l'achat, fait d'un objet une marchandise.",
    matn: "بِنِيَّةِ تَجْرٍ أَوْ مَعَ نِيَّةِ غَلَّةٍ",
    regle_pratique: "Un objet est une marchandise si, en l'achetant, tu veux le revendre avec un gain. C'est encore vrai si tu comptes le louer en attendant de trouver un bon prix.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sans intention de revendre, l'objet est un bien personnel et ne doit rien (fiche 02b)."
    },
    explication: "Troisième condition : l'intention. Deux personnes achètent la même maison. L'une veut y vivre, l'autre veut la revendre plus cher. Rien ne les distingue de l'extérieur. Seule la seconde a acheté une marchandise. Un objet, en effet, est d'abord fait pour servir : c'est son état normal, tant que l'on n'a pas voulu autre chose. Et si l'acheteur a deux projets ? Il achète pour revendre, mais il louera la maison en attendant. L'intention de revendre est là, et la location ne l'efface pas. Al-Lakhmī le dit : presque tous les marchands tirent quelque profit de leur bien avant de trouver un acheteur.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Celui qui achète pour revendre et pour louer doit la zakât, et c'est même un cas des plus clairs.", statut: "rajih" }
    ],
    muatamad: "Confirmé : « بِأَنْ يَنْوِيَ عِنْدَ شِرَائِهِ أَنْ يُكْرِيَهُ وَإِنْ وَجَدَ رِبْحًا بَاعَهُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Salma achète une petite maison pour la revendre. Les prix sont bas cette année. Elle la loue donc à un étudiant, et garde l'œil sur le marché. Au bout de deux ans, elle la vend soixante dinars. La maison est restée une marchandise : Salma doit la zakât sur le prix de vente.",
    erreurs_frequentes: [
      "Croire que louer un bien suffit à le sortir du commerce.",
      "Oublier que l'on regarde l'intention au moment de l'achat."
    ],
    termes: [
      { ar: "تِجَارَة", translit: "tijâra", def: "Commerce : acheter pour revendre avec un gain." },
      { ar: "غَلَّة", translit: "ghalla", def: "Ce que rapporte un bien que l'on garde : loyer, fruits d'un arbre…" }
    ],
    quiz: [
      { q: "Qu'est-ce qui distingue une marchandise d'un bien personnel ?", choix: ["Le prix payé", "La taille de l'objet", "Le métal dont il est fait", "L'intention de le revendre"], bonne: 3, explication: "« أَنْ يَكُونَ نَوَى التِّجَارَةَ بِهَذَا الْعَرْضِ الَّذِي عَاوَضَ عَلَيْهِ » (al-Kharashī)." },
      { q: "Tu achètes un âne pour le revendre, et tu le loues en attendant. Reste-t-il une marchandise ?", choix: ["Non, il est loué", "Oui", "Non, sauf s'il est jeune", "Seulement le premier mois"], bonne: 1, explication: "« أَوْ كَانَتْ نِيَّةُ التِّجَارَةِ مُصَاحَبَةً لِنِيَّةِ الْغَلَّةِ » (al-Dasūqī) : la zakât est due." },
      { q: "Quand doit-on avoir l'intention de revendre ?", choix: ["Au moment de l'achat", "À la fin de l'année", "Le jour de la vente", "Peu importe"], bonne: 0, explication: "« عِنْدَ شِرَائِهِ » (al-Dardīr)." },
      { q: "Mise en situation : tu achètes un terrain pour le revendre. Un paysan te propose de te le louer jusqu'à la vente, et tu acceptes. Que devient ton terrain ?", choix: ["Un bien personnel", "Une récolte", "Il reste une marchandise", "Il n'est plus à toi"], bonne: 2, explication: "« إنْ نَوَى بِشِرَاءِ الْعَرْضِ التِّجَارَةَ وَالْإِجَارَةَ كَانَ ذَلِكَ أَبْيَنَ فِي وُجُوبِ الزَّكَاةِ » (al-Lakhmī, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "318" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. La page indiquée est celle des segments voisins.",
      "Le loyer touché en attendant n'est pas étudié ici : la fiche ne parle que du bien lui-même.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 472 (Shamela 21604, page 471) ; témoins : al-Kharashī (91/549) ; al-Mawwāq (21611/898) ; ʿUlaysh (21614/581)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-02",
    kitab: "zak", bab: "01", fasl: "05", ordre: 2,
    titre: "Ou s'en servir en attendant",
    titre_ar: "أَوْ قِنْيَةٍ عَلَى الْمُخْتَارِ وَالْمُرَجَّحِ",
    objectif: "Savoir ce que devient un objet acheté à la fois pour s'en servir et pour le revendre.",
    matn: "أَوْ قِنْيَةٍ عَلَى الْمُخْتَارِ وَالْمُرَجَّحِ",
    regle_pratique: "Tu achètes un objet pour t'en servir, mais aussi pour le revendre dès que tu y gagnes. Il est une marchandise : tu dois la zakât comme pour les autres.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Ici, les deux intentions tirent en sens contraire. Se servir d'un objet, c'est la قِنْيَة (qinya) : elle écarte la zakât. Vouloir le revendre, c'est le commerce : il la rend obligatoire. Laquelle l'emporte ? Les anciens ne sont pas d'accord. Ibn al-Qāsim fait gagner l'usage : le prix est alors comme de l'argent nouveau. Ashhab, d'après Mālik, fait gagner le commerce. Al-Lakhmī et Ibn Yūnus choisissent cet avis, et Khalīl le suit. Ibn Yūnus explique pourquoi. Si un témoin affirme un droit et qu'un autre le nie, on écoute celui qui l'affirme. De même ici : par prudence, on suit l'intention qui rend la zakât obligatoire.",
    aqwal: [
      { auteur: "Mālik, transmis par Ashhab", avis: "On donne la zakât sur le prix.", statut: "rajih" },
      { auteur: "Ibn al-Qāsim et Ibn al-Mawwāz", avis: "L'usage l'emporte : le prix est comme de l'argent nouveau, et une année commence quand on le reçoit.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « بِأَنْ يَنْوِيَ الِانْتِفَاعَ بِهِ مِنْ رُكُوبٍ أَوْ حَمْلٍ عَلَيْهِ أَوْ وَطْءٍ وَإِنْ وَجَدَ رِبْحًا بَاعَ » (al-Dardīr) ; il suit l'avis choisi par al-Lakhmī et Ibn Yūnus.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb décrit le cas d'après Ibn ʿAbd al-Salām et at-Tawḍīḥ : on achète pour profiter de l'objet lui-même, et, si l'on y trouve un gain, on le vend.",
      "On peut même réunir les trois projets, s'en servir, le louer et le revendre : la règle ne change pas (al-Dardīr, ʿUlaysh)."
    ],
    divergences: [],
    exemple: "Adil achète un cheval. Il le montera pour ses trajets, mais il compte le vendre dès qu'on lui en offre un bon prix. Quinze mois plus tard, un voisin lui en donne trente dinars. Adil avait une intention de commerce dès l'achat : il doit la zakât sur ce prix.",
    erreurs_frequentes: [
      "Croire que s'en servir un peu suffit à le sortir du commerce.",
      "Confondre avec celui qui achète pour son usage, puis change d'avis des années après."
    ],
    termes: [
      { ar: "قِنْيَة", translit: "qinya", def: "Ce que l'on garde pour son usage, sans vouloir le revendre." }
    ],
    quiz: [
      { q: "Tu achètes un objet pour t'en servir et pour le revendre avec un gain. Que suit-on ?", choix: ["L'usage", "Le commerce", "Ni l'un ni l'autre", "Le choix de l'acheteur"], bonne: 1, explication: "« فَتُعَلَّقُ الزَّكَاةُ بِهِ عَلَى الْمُخْتَارِ وَالْأَرْجَحِ » (al-Ḥaṭṭāb)." },
      { q: "Quelle raison donne Ibn Yūnus ?", choix: ["Le gain est plus grand", "L'usage est interdit", "Le vendeur l'exige", "La prudence"], bonne: 3, explication: "« كَانَ الْحُكْمُ لِلَّذِي يُوجِبُ الزَّكَاةَ احْتِيَاطًا » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "Qui fait passer l'usage avant le commerce ?", choix: ["Al-Lakhmī", "Ashhab", "Ibn al-Qāsim", "Ibn Yūnus"], bonne: 2, explication: "« فَغَلَّبَ ابْنُ الْقَاسِمِ الْقِنْيَةَ، وَغَلَّبَ أَشْهَبُ التِّجَارَةَ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Mise en situation : tu achètes une charrette pour tes livraisons, avec l'idée de la revendre dès qu'on t'en offre plus. Dix-huit mois après, tu la vends vingt-deux dinars. Que dois-tu ?", choix: ["La zakât sur vingt-deux dinars", "Rien avant un an", "Rien, elle t'a servi", "La zakât sur le gain seulement"], bonne: 0, explication: "L'intention de revendre était là dès l'achat, et les autres conditions sont réunies : on paie sur le prix." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "318-319" },
    alertes: [
      "Le « ص » de Mawāhib porte « وَالْأَرْجَحِ » ; les autres textes, « وَالْمُرَجَّحِ » (n° 1653).",
      "Texte : Mawāhib (569/869) porte « وَالْقَنِيَّةَ » ; lire « وَالْقِنْيَةَ » (n° 1670).",
      "Texte : ʿUlaysh (21614/581) porte « وَمُقَابَلَةً لِابْنِ الْقَاسِمِ وَابْنِ الْمَوَّازِ وَابْنِ غَازِيٍّ », comme si Ibn Ghāzī soutenait l'avis contraire ; c'est lui qui explique la phrase de Khalīl, comme chez al-Dasūqī (n° 1675).",
      "Le cheval et la charrette sont des exemples de notre part.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 472 (Shamela 21604, page 471) ; témoins : al-Kharashī (91/549) ; al-Mawwāq (21611/898–899) ; ʿUlaysh (21614/581)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-02b",
    kitab: "zak", bab: "01", fasl: "05", ordre: 2,
    titre: "Mais non sans intention, ou si l'on voulait seulement s'en servir ou la louer",
    titre_ar: "لَا بِلَا نِيَّةٍ أَوْ نِيَّةِ قِنْيَةٍ أَوْ غَلَّةٍ أَوْ هُمَا",
    objectif: "Reconnaître les achats qui ne sont pas des marchandises.",
    matn: "لَا بِلَا نِيَّةٍ أَوْ نِيَّةِ قِنْيَةٍ أَوْ غَلَّةٍ أَوْ هُمَا",
    regle_pratique: "Tu ne dois rien sur ce que tu as acheté pour t'en servir, pour le louer, ou sans penser à rien de précis. Si tu le vends un jour, tu attends un an à partir de la réception du prix.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Aucune zakât sur l'objet ; une nouvelle année commence pour le prix, le jour où on le reçoit."
    },
    explication: "Khalīl retourne la condition et cite quatre cas sans zakât. Un : tu as acheté sans intention particulière. On revient alors à l'état normal des objets, et un objet ne doit rien. Deux : tu l'as acheté pour t'en servir. Trois : pour le louer. Quatre : pour les deux. Dans aucun de ces cas tu ne voulais le revendre. Le troisième a fait hésiter. Mālik a d'abord dit que l'on donnait la zakât sur le prix d'un bien acheté pour être loué. Puis il est revenu sur cet avis. Ibn Yūnus trouve le second plus juste : garder un bien pour en toucher le loyer, c'est encore le garder pour soi.",
    aqwal: [
      { auteur: "Mālik (dernier avis), suivi par Ibn al-Qāsim et Ibn Yūnus", avis: "Le bien acheté pour être loué n'est pas une marchandise ; son prix est comme de l'argent nouveau.", statut: "rajih" },
      { auteur: "Mālik (premier avis) ; choix d'al-Lakhmī", avis: "On donne la zakât sur son prix : chercher un gain par la vente ou par le loyer, c'est la même chose.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَا زَكَاةَ » (al-Dardīr) ; pour le bien acheté afin de le louer, al-Dasūqī précise : « فَلَا زَكَاةَ عَلَى مَا رَجَعَ إلَيْهِ مَالِكٌ ».",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Pour celui qui veut à la fois s'en servir et le louer, Ibn Bashīr remarque que ceux qui imposent la zakât sur le bien loué pourraient hésiter ici (al-Mawwāq)."
    ],
    exemple: "Rachid possède trois maisons. Il habite la première. Il a acheté la deuxième pour la louer. Il a acheté la troisième sans savoir qu'en faire. Il ne doit rien sur les maisons elles-mêmes. S'il vend la deuxième, il attendra un an avant de donner sur ce qui lui reste du prix.",
    erreurs_frequentes: [
      "Donner chaque année un quarantième de la valeur de la maison que l'on loue.",
      "Croire que tout objet cher est soumis à la zakât."
    ],
    termes: [
      { ar: "قِنْيَة", translit: "qinya", def: "Ce que l'on garde pour son usage, sans vouloir le revendre." },
      { ar: "غَلَّة", translit: "ghalla", def: "Ce que rapporte un bien que l'on garde : loyer, fruits d'un arbre…" }
    ],
    quiz: [
      { q: "Tu achètes un meuble sans savoir si tu le garderas. Comment le considère-t-on ?", choix: ["Comme une marchandise", "Comme une dette", "Comme un bien personnel, sans zakât", "Comme un trésor"], bonne: 2, explication: "« لِأَنَّ الْأَصْلَ فِي الْعُرُوضِ الْقِنْيَةُ » (al-Kharashī)." },
      { q: "Quel est le dernier avis de Mālik sur le bien acheté pour être loué ?", choix: ["On donne la zakât sur son prix", "Il n'est pas soumis à la zakât", "On donne la moitié", "Il n'a rien dit"], bonne: 1, explication: "« ثُمَّ رَجَعَ فَقَالَ لَا يُزَكِّي وَهُوَ كَالْفَائِدَةِ » (Ibn al-Mawwāz, par al-Mawwāq)." },
      { q: "Pourquoi Ibn Yūnus rapproche-t-il la location de l'usage personnel ?", choix: ["Dans les deux cas, on garde le bien pour en profiter", "Le locataire paie la zakât", "Le loyer est toujours petit", "Une maison ne se vend pas"], bonne: 0, explication: "« فَشِرَاؤُهُ لِلْغَلَّةِ شِرَاءٌ لِلْقِنْيَةِ » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "Mise en situation : tu as acheté un four pour le louer aux fêtes du village. Cinq ans après, tu le vends trente dinars. Que fais-tu ?", choix: ["Tu donnes la zakât de cinq ans", "Tu donnes la zakât le jour de la vente", "Rien, ni maintenant ni plus tard", "Tu attends un an après avoir reçu le prix"], bonne: 3, explication: "Tu ne l'avais pas acheté pour le revendre : « حَتَّى يَبِيعَهُ وَيَسْتَقْبِلَ بِثَمَنِهِ » (Ibn Rushd, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "318-319" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. Les pages indiquées sont celles des segments voisins.",
      "Le loyer que l'on touche est un autre sujet : la fiche ne parle que du bien loué et de son prix de vente.",
      "« Rājiḥ » traduit ici le jugement d'Ibn Yūnus, « وَهَذَا أَصْوَبُ ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 472–473 (Shamela 21604, pages 471–472) ; témoins : al-Kharashī (91/549–550) ; al-Mawwāq (21611/899) ; ʿUlaysh (21614/581)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-03",
    kitab: "zak", bab: "01", fasl: "05", ordre: 3,
    titre: "Si on l'a payée en argent, ou avec un autre objet lui-même acheté",
    titre_ar: "وَكَانَ كَأَصْلِهِ أَوْ عَيْنًا",
    objectif: "Savoir si ce que l'on a donné pour obtenir la marchandise change la règle.",
    matn: "وَكَانَ كَأَصْلِهِ أَوْ عَيْنًا",
    regle_pratique: "Regarde avec quoi tu as payé ta marchandise. Avec de l'argent, ou avec un objet que tu avais toi-même acheté : elle est soumise à la zakât. Avec un objet reçu en cadeau, en héritage ou en dot : si tu la vends, tu attends un an à partir de la réception du prix.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Si l'objet donné en échange avait été reçu sans être payé, une nouvelle année commence quand on touche le prix."
    },
    explication: "Quatrième condition : l'origine. On remonte d'un cran et l'on se demande ce que tu as donné. Premier cas : de l'argent. C'est le plus simple, et peu importe d'où il vient, même d'un cadeau. L'argent, dit al-ʿAdawī, est fait pour acheter et vendre. Deuxième cas : tu as troqué un objet que tu avais acheté. C'était une marchandise ? Tout le monde est d'accord : la zakât est due. C'était un objet pour ton usage, ta mule par exemple ? Selon l'avis répandu, elle est due aussi. L'année part alors du jour où tu as reçu la marchandise, et non du jour où tu avais acheté la mule. Troisième cas : tu as troqué un objet hérité ou offert. Il n'a jamais été payé, et la marchandise suit son sort.",
    aqwal: [
      { auteur: "Avis répandu (at-Tawḍīḥ, Ibn ʿAbd al-Salām, Ibn Farḥūn)", avis: "La marchandise obtenue contre un objet d'usage que l'on avait acheté est soumise à la zakât.", statut: "mashhur" },
      { auteur: "Sanad, qui l'attribue à Mālik", avis: "Elle suit le sort de l'objet d'usage : une nouvelle année commence quand on reçoit le prix.", statut: "shadh" },
      { auteur: "Ibn Ḥārith (par Ibn ʿArafa)", avis: "Si l'objet d'usage avait été hérité, tous s'accordent : ce que l'on obtient contre lui n'est pas une marchandise.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par Ibn ʿArafa)", avis: "Les deux avis existent dans tous les cas, sans distinguer l'achat de l'héritage.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « سَوَاءٌ كَانَ عَرْضَ تِجَارَةٍ أَوْ قِنْيَةٍ » (al-Dardīr), pourvu que cet objet ait été acheté.",
    tarjih_hattab: "Il montre que la phrase de Khalīl, prise à la lettre, demande un objet de commerce au départ, et que cela contredit l'avis répandu : « إلَّا أَنَّهُ خِلَافُ الْمَشْهُورِ مِنْ الْمَذْهَبِ ».",
    tanbihat: [
      "Khalīl a écrit « la marchandise est comme son origine ». Al-Bisāṭī et Ibn Ghāzī auraient dit plutôt « son origine est comme elle » ; al-Ḥaṭṭāb trouve la remarque évidente.",
      "D'où vient la phrase de Khalīl ? Al-Ḥaṭṭāb pense qu'il a suivi ici le livre de Sanad, alors qu'il suit Ibn ʿAbd al-Salām dans at-Tawḍīḥ."
    ],
    divergences: [
      "Comment lire Khalīl ? Pour al-Dardīr, al-Dasūqī et ʿUlaysh, « comme elle » veut seulement dire « acheté », pour le commerce ou pour l'usage. Al-Ḥaṭṭāb juge que cette lecture ôte tout intérêt à la phrase. La règle, elle, est la même pour tous : c'est l'avis répandu.",
      "Al-Dasūqī écrit qu'al-Ḥaṭṭāb approuve la première lecture ; dans le passage lu, son accord porte sur la règle, et non sur cette lecture."
    ],
    exemple: "En safar, Samir échange sa mule, achetée pour ses trajets, contre des étoffes à revendre. Treize mois plus tard, il vend les étoffes vingt-quatre dinars. L'année est passée depuis safar : il donne six dixièmes de dinar. Son cousin a fait le même échange avec une mule héritée : il attend un an après avoir reçu le prix.",
    erreurs_frequentes: [
      "Compter l'année depuis l'achat de l'objet d'usage, et non depuis l'échange.",
      "Appliquer la règle de l'objet offert à l'argent offert : une marchandise achetée avec de l'argent reçu en cadeau est bien une marchandise."
    ],
    termes: [
      { ar: "عَيْن", translit: "ʿayn", def: "Ici, l'or et l'argent, par opposition aux objets et aux marchandises." },
      { ar: "قِنْيَة", translit: "qinya", def: "Ce que l'on garde pour son usage, sans vouloir le revendre." }
    ],
    quiz: [
      { q: "On t'offre vingt dinars, et tu achètes avec eux des étoffes à revendre. Sont-elles une marchandise ?", choix: ["Oui, tu les as payées en argent", "Non, l'argent était un cadeau", "Non, sauf après deux ans", "Seulement la moitié"], bonne: 0, explication: "« فَيَشْمَلُ مَا إذَا جَاءَتْهُ مِنْ هِبَةٍ أَوْ صَدَقَةٍ أَوْ نَحْوِ ذَلِكَ » (al-Dasūqī)." },
      { q: "Tu échanges ton tapis de salon, que tu avais acheté, contre des jarres à revendre. Que dit l'avis répandu ?", choix: ["Les jarres ne sont pas une marchandise", "L'échange est interdit", "Les jarres sont une marchandise", "On donne un tapis"], bonne: 2, explication: "« فَإِنَّهُ يُزَكِّي ثَمَنَهُ كَسَائِرِ عُرُوضِ التِّجَارَةِ » (Ibn Farḥūn, par al-Ḥaṭṭāb)." },
      { q: "Dans ce cas, de quand part l'année ?", choix: ["De l'achat du tapis", "De la vente des jarres", "Du premier mouharram", "Du jour où tu as reçu les jarres"], bonne: 3, explication: "« وَالْمُرَادُ بِأَصْلِهِ الثَّانِي عَرْضُ التِّجَارَةِ » (al-Dasūqī)." },
      { q: "Mise en situation : tu hérites d'une armoire. Tu l'échanges contre des outils à revendre, et tu les vends vingt-cinq dinars deux ans plus tard. Que dois-tu ce jour-là ?", choix: ["La zakât de deux ans", "Rien ; tu attends un an après avoir reçu le prix", "La zakât d'un an", "La zakât sur l'armoire"], bonne: 1, explication: "L'armoire n'avait pas été payée : « فَإِنَّهُ يَسْتَقْبِلُ بِثَمَنِهِ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "319-320" },
    alertes: [
      "La règle pratique suit al-Dardīr, et non la lettre de Khalīl telle que la comprend al-Ḥaṭṭāb.",
      "ʿUlaysh et le Mukhtaṣar seul portent « أَوْ كَانَ », « ou bien » ; c'est « وَكَانَ », une condition de plus (n° 1669).",
      "L'avis contraire est dit « shādhdh » d'après Ibn ʿAbd al-Salām : « لِشُذُوذِهِ وَضَعْفِهِ ». Sanad le présente pourtant comme l'avis de Mālik.",
      "Les deux avis remontent à Ibn al-Qāsim selon al-Dasūqī et ʿUlaysh. Al-Māzarī attribue le premier à Ibn al-Qāsim et à l'un des deux avis d'Ashhab, et le second à l'autre avis d'Ashhab (al-Ḥaṭṭāb).",
      "Texte : Mawāhib (569/870) porte « وَاخْتَصَرَ فِي الذَّخِيرَةِ عَلَى الْقَوْلِ الثَّانِي », « il a résumé » ; lecture proposée : « وَاقْتَصَرَ », « il s'en est tenu au second avis » (n° 1671).",
      "Texte : sur la même page, « يَجْرِي فِي الْحَوْلِ مِنْ غَيْرِ مِلْكِ عَرْضِ التِّجَارَةِ », « sans posséder » ; lecture proposée : « مِنْ حِينِ », « dès qu'il possède » (n° 1672).",
      "Texte : al-Dardīr (21604/472) porte « وَاسْتَقْبَلَ بِثَمَنِهِ », avec un « et » de trop ; ʿUlaysh : « فَإِنَّهُ يَسْتَقْبِلُ بِثَمَنِهِ » (n° 1679).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 473 (Shamela 21604, page 472) ; témoins : al-Kharashī et al-ʿAdawī (91/550) ; al-Mawwāq (21611/898–899) ; ʿUlaysh (21614/581–582)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-04",
    kitab: "zak", bab: "01", fasl: "05", ordre: 4,
    titre: "Même si l'argent de départ était au-dessous du minimum",
    titre_ar: "وَإِنْ قَلَّ",
    objectif: "Savoir si un petit capital de départ dispense de la zakât.",
    matn: "وَإِنْ قَلَّ",
    regle_pratique: "Tu peux avoir commencé ton commerce avec très peu d'argent. Si tu vends ta marchandise pour une somme qui atteint le minimum, tu dois la zakât.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si le prix de vente n'atteint pas le minimum non plus, rien n'est dû sur lui seul."
    },
    explication: "On pourrait croire que l'argent de départ doit déjà atteindre vingt dinars d'or. Khalīl écarte cette idée en deux mots : « même s'il est peu ». Ce qui compte, c'est la somme que tu reçois en vendant. La raison a été vue au faṣl précédent sur l'or et l'argent (zak-01-03-24) : le gain suit l'année de son capital, comme les petits d'un troupeau suivent leurs mères. Un seul dinar bien employé peut donc rendre la zakât due à la fin de l'année. Ces deux mots portent sur l'argent, et non sur la marchandise. On ne parle pas de minimum pour un objet.",
    aqwal: [
      { auteur: "Bahrām (par al-Ḥaṭṭāb)", avis: "« Même s'il est peu » porte sur l'argent de départ.", statut: "non_precise" },
      { auteur: "Al-Bisāṭī (par al-Ḥaṭṭāb)", avis: "On pourrait le rapporter à toute la phrase, objet ou argent, sans que rien ne s'y oppose.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (وَإِنْ قَلَّ) عَنْ نِصَابٍ حَيْثُ بَاعَهُ بِنِصَابٍ » (al-Dardīr).",
    tarjih_hattab: "Il admet la remarque d'al-Bisāṭī, mais la trouve sans utilité : « وَهُوَ كَذَلِكَ إلَّا أَنَّهُ لَا فَائِدَةَ فِيهِ ».",
    tanbihat: [],
    divergences: [],
    exemple: "Hiba possède huit dinars en mouharram. Elle achète avec eux des étoffes et attend que les prix montent. Au mouharram suivant, elle vend le tout vingt-quatre dinars. Elle n'avait que huit dinars au départ. Elle donne pourtant la zakât sur vingt-quatre : six dixièmes de dinar.",
    erreurs_frequentes: [
      "Se croire dispensé parce que l'on a commencé avec moins de vingt dinars.",
      "Ne donner la zakât que sur l'argent de départ."
    ],
    termes: [
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." },
      { ar: "رِبْح", translit: "ribh", def: "Gain : ce que le prix de vente d'une marchandise dépasse de son prix d'achat." }
    ],
    quiz: [
      { q: "Tu commences ton commerce avec cinq dinars. Peux-tu devoir la zakât un an après ?", choix: ["Non, il fallait vingt dinars au départ", "Non, jamais", "Seulement après deux ans", "Oui, si tu vends pour vingt dinars ou plus"], bonne: 3, explication: "« وَإِنْ كَانَتْ دُونَ نِصَابٍ إذَا بَاعَهُ بِنِصَابٍ مِنْ الْعَيْنِ فَأَكْثَرَ » (al-Kharashī)." },
      { q: "Sur quelle somme donnes-tu alors ?", choix: ["Sur tout le prix de vente", "Sur le gain seulement", "Sur les cinq dinars de départ", "Sur la moitié"], bonne: 0, explication: "Le gain suit l'année de son capital : on compte le tout (zak-01-03-24)." },
      { q: "À quoi se rapportent les mots « même s'il est peu », selon Bahrām ?", choix: ["Au nombre de clients", "À l'argent de départ", "Au prix de vente", "Au temps passé"], bonne: 1, explication: "« هَذَا رَاجِعٌ إلَى قَوْلِهِ \" أَوْ عَيْنًا \" » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu as acheté des jarres avec six dinars que tu avais déjà. Quinze mois plus tard, tu les vends dix-huit dinars. Tu n'as rien d'autre. Que dois-tu ?", choix: ["La zakât sur dix-huit", "La zakât sur douze", "Rien, le minimum n'est pas atteint", "La zakât sur six"], bonne: 2, explication: "Il faut que la vente atteigne vingt dinars : « حَيْثُ بَاعَهُ بِنِصَابٍ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "320" },
    alertes: [
      "Les exemples supposent que l'on n'a pas d'autre argent ; sinon, il peut s'ajouter au prix.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 473 (Shamela 21604, page 472) ; témoins : al-Kharashī et al-ʿAdawī (91/550) ; al-Mawwāq (21611/900) ; ʿUlaysh (21614/582)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-05",
    kitab: "zak", bab: "01", fasl: "05", ordre: 5,
    titre: "Et si on la vend contre de l'or ou de l'argent",
    titre_ar: "وَبِيعَ بِعَيْنٍ",
    objectif: "Savoir quelle vente rend la zakât due sur la marchandise.",
    matn: "وَبِيعَ بِعَيْنٍ",
    regle_pratique: "La zakât sur ta marchandise n'est due que si tu en vends contre de l'or ou de l'argent. Si tu attends un bon prix, il faut avoir vendu pour le minimum, vingt dinars d'or ou deux cents dirhams d'argent, en une ou plusieurs fois. Si tu vends au fil des jours, une petite vente suffit. Un simple troc ne compte pas, sauf s'il sert à fuir la zakât.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sans aucune vente contre de l'or ou de l'argent, rien n'est dû ; mais le troc fait pour fuir la zakât ne la supprime pas."
    },
    explication: "Dernière condition : une vente, et une vente en argent. Tant que l'étoffe dort sur l'étagère, son prix n'est qu'une idée. La vente le rend réel, dit al-Qarāfī. Les deux marchands n'ont pourtant pas la même règle. Le مُحْتَكِر (mouhtakir) attend un bon prix. Il paie sur ce qu'il a vendu, une fois le minimum atteint. Le مُدِير (moudîr) vend et rachète sans cesse. Chaque année, il estime tout son stock. Pour cela, il doit avoir touché un peu d'argent, نَاضّ (nâdd), au début, au milieu ou à la fin de l'année. S'il n'a rien touché, il n'estime rien. S'il vend enfin après la fin de l'année, il estime ce jour-là, et sa nouvelle année part de là. Celui qui ne fait que troquer ne doit rien. Mais il ne faut pas en faire une ruse.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana", avis: "Un seul dirham touché dans l'année suffit pour que le marchand qui vend au fil des jours estime son stock.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb", avis: "Il l'estime même s'il n'a rien touché.", statut: "qawl" },
      { auteur: "Ashhab", avis: "Il faut qu'il ait touché une somme qui atteint le minimum.", statut: "qawl" },
      { auteur: "Saḥnūn", avis: "Pour payer, il vend de sa marchandise et donne de l'argent.", statut: "mashhur" },
      { auteur: "Mālik, transmis par Ibn Nāfiʿ", avis: "Il peut aussi donner aux pauvres une marchandise de la même valeur.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « لَا إنْ لَمْ يُبَعْ أَوْ بِيعَ بِعَرْضٍ » (al-Dardīr) : rien n'est dû si l'on n'a pas vendu, ou si l'on a troqué.",
    tarjih_hattab: "Il tient pour plus fort l'avis de Saḥnūn, donner de l'argent et non une marchandise : « وَلَكِنَّ الْمَقْصُودَ أَنَّ الثَّانِيَ هُوَ الرَّاجِحُ ». Il étend aussi aux deux marchands la règle sur le troc fait pour fuir la zakât.",
    tanbihat: [
      "Le marchand qui doit payer n'a pas à brader son stock le jour même : il vend comme on vend d'ordinaire. S'il néglige de vendre et que la marchandise périt, il doit quand même la zakât ; sans négligence, il ne la doit pas sur ce qui a péri (Ibn Rushd).",
      "Celui qui attend un bon prix et donne la zakât avant de vendre n'est pas quitte, selon l'avis répandu (Ibn Bashīr).",
      "Tu vends pour cent dinars, à crédit. Avant d'être payé, tu acceptes un habit à la place. Rien n'est dû avant de vendre l'habit : s'il se vend vingt dinars, tu donnes un demi-dinar (al-Mudawwana)."
    ],
    divergences: [
      "Un dirham est-il le strict minimum ? Al-Dardīr et al-ʿAdawī le disent. Al-Dasūqī et ʿUlaysh jugent que ce n'est qu'un exemple : toute somme suffit, même plus petite."
    ],
    exemple: "Farid tient une boutique de tissus. Toute l'année, il a troqué ses étoffes contre du blé et de l'huile à revendre, sans penser à la zakât. Un seul client l'a payé, deux dirhams. Cela suffit : à la fin de l'année, il estime son stock, trouve quatre-vingts dinars, et donne deux dinars. S'il n'avait fait que des trocs, il n'aurait rien dû.",
    erreurs_frequentes: [
      "Échanger ses marchandises à la fin de l'année pour échapper à la zakât.",
      "Attendre d'avoir vendu tout son stock, quand on tient boutique.",
      "Donner des articles invendus à la place de l'argent."
    ],
    termes: [
      { ar: "نَاضّ", translit: "nâdd", def: "Argent comptant : l'or ou l'argent que l'on touche en vendant sa marchandise." },
      { ar: "مُحْتَكِر", translit: "mouhtakir", def: "Ici, commerçant qui garde sa marchandise en attendant que son prix monte." },
      { ar: "مُدِير", translit: "moudîr", def: "Commerçant qui vend et rachète sans cesse, sans attendre que les prix montent." }
    ],
    quiz: [
      { q: "Tu tiens boutique, et ton stock vaut cent dinars. Cette année, tu n'as touché que trois dirhams ; le reste, ce sont des trocs. Que fais-tu ?", choix: ["Rien, c'est trop peu", "Tu estimes ton stock et donnes la zakât", "Tu donnes la zakât sur trois dirhams", "Tu attends vingt dinars"], bonne: 1, explication: "« إذَا نَضَّ لَهُ شَيْءٌ مَا، وَلَوْ دِرْهَمٌ » (al-Ḥaṭṭāb)." },
      { q: "Tu attends un bon prix. Tu as vendu pour douze dinars, et tu n'as rien d'autre. Que dois-tu ?", choix: ["La zakât sur douze", "La zakât sur tout le stock", "Une étoffe", "Rien, tant que tes ventes n'atteignent pas vingt"], bonne: 3, explication: "« لَكِنَّ الْمُحْتَكِرُ لَا بُدَّ أَنْ يَبِيعَ بِنِصَابٍ وَلَوْ فِي مَرَّاتٍ » (al-Dardīr)." },
      { q: "Un marchand troque tout son stock pour ne pas donner la zakât. Que dit l'école ?", choix: ["C'est habile et permis", "Il est quitte s'il se repent", "On lui réclame la zakât", "Il donne la moitié"], bonne: 2, explication: "« فَلَا يَجُوزُ لَهُ ذَلِكَ بِاتِّفَاقِ الْمَذْهَبِ » (ar-Rajrājī, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu tiens boutique, et ton stock vaut quarante dinars à la fin de l'année. Tu as touché de l'argent, mais tout dépensé. Comment paies-tu ?", choix: ["Tu vends de quoi payer et tu donnes un dinar", "Tu donnes des étoffes invendues", "Tu ne paies rien", "Tu brades tout le jour même"], bonne: 0, explication: "« بَلْ يَبِيعُ عُرُوضَهُ وَيُخْرِجُ عَيْنًا » (Saḥnūn, par al-Ḥaṭṭāb). Un quarantième de quarante : un dinar." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "320-321" },
    alertes: [
      "Le « ص » de Mawāhib porte « وَبَيْعٌ », « une vente » ; les autres textes, « وَبِيعَ », « elle a été vendue » (n° 1654).",
      "« Mashhūr » pour l'avis de Saḥnūn vient d'adh-Dhakhīra, cité par al-Ḥaṭṭāb, et d'al-Dasūqī.",
      "Texte : Mawāhib (569/870), citant la Mudawwana, porte « فَزَكَّى السِّنِينَ », « les années » ; al-Dasūqī (21604/473) porte « وَزَكَّى » seulement, mais « أَوْ طَرَأَ فِيهَا » au lieu de « أَوْ فِي طَرَفَيْهَا ». Chacun corrige l'autre (n° 1673).",
      "Texte : ʿUlaysh (21614/582) porte « وَلَا إنْ لَمْ يُبَعْ بِعَرْضٍ », avec une négation de trop ; le sens est « ou si elle a été troquée », comme chez al-Dardīr (n° 1677).",
      "Texte : al-Dardīr (21604/472) porte « وَالْمُدِيرُ لَا يَقُومُ » ; lire « لَا يُقَوِّمُ », « il n'estime pas » (n° 1678).",
      "Les règles propres à chaque marchand sont expliquées dans les fiches suivantes (06 à 12).",
      "Les textes parlent d'or et d'argent. Ils ne disent rien des billets ni des paiements d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 473–474 (Shamela 21604, pages 472–473) ; témoins : al-Kharashī et al-ʿAdawī (91/550) ; al-Mawwāq (21611/900–901) ; ʿUlaysh (21614/582)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-284 */
]);
