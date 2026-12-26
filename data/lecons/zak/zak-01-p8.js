/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 8 — v1.4
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : fin du faṣl zak-01-05 (les dettes, les biens d'un waqf) et faṣl zak-01-06 (les mines et les trésors enfouis).
   v1.0 : unité 289 — zak-01-05-24c à -27, les dettes qui dispensent pour l'or et l'argent (Mawāhib, t. 2, p. 328–329 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 481–483) (2026-12-26) ; n° 1709 à 1714 ; témoins : al-Kharashī et al-ʿAdawī
          (91/556–557), al-Mawwāq (21611/913–914), ʿUlaysh (21614/592–594).
   v1.1 : unité 290 — zak-01-05-28 à -29e, les biens qui couvrent la dette (Mawāhib, t. 2, p. 329–331 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 483–484) (2026-12-26) ; n° 1715 à 1721 ; témoins : al-Kharashī et al-ʿAdawī
          (91/557–559), al-Mawwāq (21611/914–916), ʿUlaysh (21614/594–597).
   v1.2 : unité 291 — zak-01-05-30 à -33c, le salaire payé d'avance, deux sommes et une dette, les biens d'un waqf (Mawāhib, t. 2,
          p. 331–334 ; al-Dardīr / al-Dasūqī, t. 1, p. 484–486) (2026-12-26) ; n° 1722 à 1728 ; témoins : al-Kharashī et
          al-ʿAdawī (91/559–561), al-Mawwāq (21611/916–919), ʿUlaysh (21614/597–599).
   v1.3 : unité 292 — synthèse zak-01-05-syn (tableau des 58 règles, quiz de 8 questions) (2026-12-26). Fin du faṣl zak-01-05.
          Audit : alerte de la fiche 29 renvoyée au n° 1663 (le n° 1717 en était un doublon, annulé).
   v1.4 : unité 294 — zak-01-06-01 à -06, les mines d'or et d'argent (Mawāhib, t. 2, p. 334–338 ; al-Dardīr / al-Dasūqī, t. 1,
          p. 486–488) (2026-12-26) ; n° 1740 à 1744 ; témoins : al-Kharashī et al-ʿAdawī (91/561–563), al-Mawwāq
          (21611/920–924), ʿUlaysh (21614/600–602). */
App.data.ajouterFiches([
  /* Unité 289 — zak-01-05-24c à -27 : les dettes qui dispensent pour l'or et l'argent */
  {
    id: "zak-01-05-24c",
    kitab: "zak", bab: "01", fasl: "05", ordre: 24,
    titre: "Mais les dettes dispensent pour l'or et l'argent, même une dette à payer plus tard, ou une zakât en retard",
    titre_ar: "بِخِلَافِ الْعَيْنِ وَلَوْ دَيْنَ زَكَاةٍ أَوْ مُؤَجَّلًا",
    objectif: "Savoir retirer ses dettes de son or, de son argent et de son stock.",
    matn: "بِخِلَافِ الْعَيْنِ وَلَوْ دَيْنَ زَكَاةٍ أَوْ مُؤَجَّلًا",
    regle_pratique: "Avant de donner la zakât sur ton or, ton argent ou ton stock, retire ce que tu dois, même si la dette n'est à payer que dans un an. S'il reste le minimum, tu donnes sur ce reste. Sinon, tu ne dois rien. Mais regarde d'abord si d'autres biens couvrent ta dette (fiches 28 à 29e).",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Aucune zakât sur la part d'or et d'argent égale à la dette."
    },
    explication: "Pour le blé et les moutons, la dette ne changeait rien. Pour l'or et l'argent, elle change tout. Al-Dasūqī en donne la raison : celui qui doit une somme ne la possède pas tout à fait, car on peut la lui prendre à tout moment. Deux précisions de Khalīl. D'abord, une dette lointaine compte autant qu'une dette d'aujourd'hui. Si tu mourais ou faisais faillite, elle serait réclamée aussitôt. On retire donc son montant entier, et non sa valeur du moment. Ensuite, une zakât que tu as négligée les années passées est une dette comme une autre. On la retire elle aussi. Les disparus et les prisonniers sont dans le même cas : pas de zakât sur leur or pendant l'absence (fiche 24).",
    aqwal: [
      { auteur: "Ibn ʿArafa (par al-Mawwāq et al-Kharashī)", avis: "La dette, même à terme, efface la zakât sur une part égale de l'or et de l'argent.", statut: "non_precise" },
      { auteur: "Al-Mudawwana (par al-Mawwāq)", avis: "Celui qui a cent dinars et doit des zakâts négligées les retire d'abord ; il donne sur le reste, s'il atteint le minimum.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنَّ الدَّيْنَ وَالْفَقْدَ وَالْأَسْرَ يُسْقِطُهَا » et « وَيُعْتَبَرُ عَدَدُهُ لَا قِيمَتُهُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Une dette que l'on te doit à terme s'estime à sa valeur ; celle que tu dois à terme se compte en entier. Ibn Yūnus l'explique : en cas de faillite, la tienne deviendrait exigible, et l'autre serait vendue (al-Dasūqī)."
    ],
    exemple: "Mounir a trente dinars depuis un an. Il doit six dinars à un artisan, payables dans dix mois. Il retire six : il reste vingt-quatre, plus que le minimum. Il donne six dixièmes de dinar. Sa voisine a vingt et un dinars et en doit deux à terme. Il lui en reste dix-neuf : elle ne donne rien, si elle n'a rien d'autre pour couvrir sa dette.",
    erreurs_frequentes: [
      "Croire qu'une petite dette efface toute la zakât : elle n'efface que sa part.",
      "Ne pas compter une dette parce qu'elle est à payer plus tard.",
      "Oublier de regarder ses autres biens."
    ],
    termes: [
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." },
      { ar: "عَيْن", translit: "ʿayn", def: "Ici, l'or et l'argent, par opposition aux objets et aux marchandises." }
    ],
    quiz: [
      { q: "Tu as quarante dinars et tu en dois dix. Tu n'as rien d'autre. Sur combien donnes-tu ?", choix: ["Trente", "Quarante", "Dix", "Rien"], bonne: 0, explication: "« أَيْ يُسْقِطُ زَكَاةَ الْقَدْرِ الْمُسَاوِي لَهُ مِنْ الْعَيْنِ » (al-Dasūqī)." },
      { q: "Ta dette de cinq dinars est à payer dans deux ans. Combien retires-tu ?", choix: ["Rien", "Sa valeur d'aujourd'hui", "Cinq dinars", "La moitié"], bonne: 2, explication: "« وَالْمُعْتَبَرُ عَدَدُهُ لَا قِيمَتُهُ » (al-Kharashī)." },
      { q: "Pourquoi l'endetté est-il traité ainsi ?", choix: ["Il est triste", "Il travaille moins", "Il paie déjà un impôt", "Il ne possède pas tout à fait cet argent"], bonne: 3, explication: "« لِأَنَّ الْمَدِينَ لَيْسَ كَامِلَ الْمِلْكِ » (al-Dasūqī)." },
      { q: "Mise en situation : tu as vingt-deux dinars. Tu t'aperçois que tu n'as pas donné la zakât des années passées : tu dois trois dinars. Que donnes-tu pour cette année, si tu n'as rien d'autre ?", choix: ["La zakât sur vingt-deux", "Rien pour cette année ; tu dois toujours les trois dinars", "Rien du tout", "La zakât sur trois"], bonne: 1, explication: "Il reste dix-neuf dinars, moins que le minimum : « وَلَوْ دَيْنَ زَكَاةٍ » (Khalīl)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "328-329" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. Les pages indiquées sont celles des segments voisins.",
      "La même règle a été vue plus brièvement dans la fiche zak-01-03-15b.",
      "Les textes ne disent rien des crédits d'aujourd'hui, remboursés sur de longues années ; on ne peut pas tirer de cette fiche une règle sûre pour eux.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 481–482 (Shamela 21604, pages 480–481) ; témoins : al-Kharashī (91/556) ; al-Mawwāq (21611/913) ; ʿUlaysh (21614/592–593)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-25",
    kitab: "zak", bab: "01", fasl: "05", ordre: 25,
    titre: "Ou la dot que l'on doit encore à son épouse",
    titre_ar: "أَوْ كَمَهْرٍ",
    objectif: "Savoir si une dette que l'on ne réclame guère compte comme les autres.",
    matn: "أَوْ كَمَهْرٍ",
    regle_pratique: "Tu dois encore à ton épouse sa dot, ou une partie. C'est une dette comme une autre : tu la retires de ton or et de ton argent avant de donner la zakât, même si elle ne te la réclame pas.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Aucune zakât sur la part d'or et d'argent égale à cette dot."
    },
    explication: "Voici une dette particulière. Bien des épouses ne réclament pas leur صَدَاق (sadâq), la dot, tant que le mariage dure. Ibn Ḥabīb en tirait argument : une dette que nul ne demande ne pèse pas sur toi, tu dois donc la zakât. L'avis répandu n'est pas le sien. La dot est due. Si l'homme faisait faillite ou mourait, l'épouse prendrait place parmi les créanciers. Khalīl écrit « comme une dot », et ce petit mot élargit la règle. Il vise toutes les dettes que l'on réclame rarement : celle d'un père, d'une mère ou d'un ami.",
    aqwal: [
      { auteur: "Mālik et Ibn al-Qāsim", avis: "La dot due à l'épouse dispense, comme toute dette.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb et al-Lakhmī", avis: "Toute dette dispense, sauf la dot : les femmes ne la réclament guère qu'en cas de décès, de séparation ou d'un second mariage de l'époux.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « (كَمَهْرٍ) لِزَوْجَةٍ وَلَوْ مُؤَجَّلًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb cite Zarrūq : l'avis le plus connu est que la dot dispense, même si elle n'est réclamée qu'au décès ou à la séparation."
    ],
    divergences: [
      "Fixer le paiement de la dot « au décès ou à la séparation » n'est pas admis dans l'école malikite ; c'est la doctrine d'Abū Ḥanīfa (al-ʿAdawī, al-Dasūqī)."
    ],
    exemple: "Ayoub possède vingt-quatre dinars depuis un an. Il n'a pas encore versé à son épouse huit dinars de sa dot. Elle n'en parle jamais. Il retire pourtant ces huit dinars : il reste seize. Il ne donne rien, s'il n'a pas d'autre bien pour couvrir cette dette.",
    erreurs_frequentes: [
      "Oublier la dot parce que l'épouse ne la demande pas.",
      "Croire que ne pas devoir la zakât dispense de payer la dot."
    ],
    termes: [
      { ar: "صَدَاق", translit: "sadâq", def: "Don de mariage que le mari doit à sa femme ; on dit aussi « dot »." }
    ],
    quiz: [
      { q: "Tu dois à ton épouse dix dinars de dot, qu'elle ne réclame pas. Les retires-tu ?", choix: ["Non, elle n'en parle pas", "Oui, mais la moitié", "Seulement si vous vous séparez", "Oui, en entier"], bonne: 3, explication: "« أَنَّ مَهْرَ الزَّوْجَةِ يُسْقِطُ زَكَاةَ الْعَيْنِ عَنْ زَوْجِهَا » (al-Kharashī)." },
      { q: "Quel savant ne comptait pas la dot parmi ces dettes ?", choix: ["Ibn Ḥabīb", "Mālik", "Ibn al-Qāsim", "Khalīl"], bonne: 0, explication: "« تَسْقُطُ الزَّكَاةُ بِكُلِّ دَيْنٍ إلَّا مُهُورَ النِّسَاءِ » (Ibn Ḥabīb, par al-Dasūqī)." },
      { q: "Khalīl écrit « comme une dot ». Quelles dettes ajoute-t-il ainsi ?", choix: ["Les amendes", "Celles que l'on réclame rarement, à un proche ou à un ami", "Les paris", "Les dettes des voisins seulement"], bonne: 1, explication: "« دَيْنَ الْوَالِدَيْنِ وَالصِّدِّيقِ مِمَّا شَأْنُهُ أَنْ لَا يُطْلَبُ » (al-Dardīr)." },
      { q: "Mise en situation : tu as cent dinars depuis un an, et tu dois cent dinars de dot. Tu n'as pas d'autre bien. Que dois-tu ?", choix: ["Deux dinars et demi", "Cinq dinars", "Rien", "La zakât sur cinquante"], bonne: 2, explication: "C'est l'exemple de la Mudawwana : « وَعَلَيْهِ مَهْرٌ لِامْرَأَتِهِ مِائَةُ دِينَارٍ فَلَا زَكَاةَ عَلَيْهِ » (par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "329" },
    alertes: [
      "Pour al-Lakhmī, l'avis contraire est rapporté par Zarrūq seulement (al-Ḥaṭṭāb).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 482 (Shamela 21604, page 481) ; témoins : al-Kharashī et al-ʿAdawī (91/556–557) ; al-Mawwāq (21611/913) ; ʿUlaysh (21614/593)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-25b",
    kitab: "zak", bab: "01", fasl: "05", ordre: 25,
    titre: "Ou l'entretien de son épouse que l'on n'a pas versé",
    titre_ar: "أَوْ نَفَقَةِ زَوْجَةٍ مُطْلَقًا",
    objectif: "Savoir si l'entretien non versé à l'épouse est une dette.",
    matn: "أَوْ نَفَقَةِ زَوْجَةٍ مُطْلَقًا",
    regle_pratique: "Tu avais de quoi entretenir ton épouse, et tu ne l'as pas fait pendant un temps. Ce que tu lui dois pour cette période est une dette : tu la retires de ton or et de ton argent, qu'un juge l'ait fixée ou non.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Aucune zakât sur la part d'or et d'argent égale à cette somme."
    },
    explication: "L'entretien, نَفَقَة (nafaqa), est ce que le mari doit à son épouse pour vivre. Un mois passe, il ne donne rien, et elle se débrouille avec son argent. Un mois passé ne s'efface pas : le mari le lui doit. Pour les enfants et les parents, la règle sera plus stricte, et il faudra un juge. Pas ici. Al-Dardīr en donne la raison : cet entretien est la contrepartie de la vie conjugale. Ce n'est pas une aide, c'est un dû. Une seule réserve : le mari qui n'avait rien ne devait rien. Aucune dette ne s'est donc formée.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana", avis: "Vingt dinars, et dix dirhams d'entretien dus pour un mois, fixés par le juge ou avancés par l'épouse : la zakât tombe.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim et Ashhab", avis: "Tous deux d'accord : l'entretien de l'épouse dispense, avec ou sans juge.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « حَكَمَ بِهَا حَاكِمٌ أَوْ لَا لِأَنَّهَا فِي نَظِيرِ الِاسْتِمْتَاعِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Bachir a vingt et un dinars. Parti en voyage deux mois, il n'a rien laissé à son épouse, alors qu'il en avait les moyens. Elle a dépensé trois dinars de ses économies. Il les lui doit. Il reste dix-huit dinars : il ne donne pas la zakât, s'il n'a rien d'autre pour couvrir cette dette. Il doit surtout rembourser son épouse.",
    erreurs_frequentes: [
      "Croire que l'entretien des mois passés s'efface de lui-même.",
      "Retirer d'avance l'entretien des mois à venir : on ne parle que de ce qui est déjà dû."
    ],
    termes: [
      { ar: "نَفَقَة", translit: "nafaqa", def: "Entretien : ce que l'on doit à un proche pour vivre, nourriture, vêtement et logement." }
    ],
    quiz: [
      { q: "Faut-il qu'un juge ait fixé l'entretien de l'épouse pour qu'il compte comme dette ?", choix: ["Oui, toujours", "Non", "Oui, après un an", "Seulement si elle travaille"], bonne: 1, explication: "« سَوَاءٌ حَكَمَ بِهَا قَاضٍ أَمْ لَا » (al-Kharashī)." },
      { q: "Pourquoi cette règle est-elle plus souple que pour les enfants ?", choix: ["L'épouse est plus âgée", "Les enfants dépensent moins", "Le juge le demande", "Cet entretien est la contrepartie de la vie conjugale"], bonne: 3, explication: "« لِأَنَّهَا عِوَضٌ عَنْ الِاسْتِمْتَاعِ » (al-Kharashī)." },
      { q: "Le mari n'avait pas de quoi vivre pendant cette période. Que doit-il ?", choix: ["Rien pour cette période", "Le double", "La moitié", "Tout, avec un retard"], bonne: 0, explication: "« وَإِنْ كَانَ مُعْسِرًا فَلَا يَضْمَنُ لَهَا مَا أَنْفَقَتْ » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : tu as vingt dinars tout juste. Tu dois à ton épouse un dinar pour le mois passé. Tu n'as rien d'autre. Que donnes-tu ?", choix: ["Un demi-dinar", "La zakât sur dix-neuf", "Rien", "La zakât sur un dinar"], bonne: 2, explication: "Il reste dix-neuf dinars, moins que le minimum. Même cas dans la Mudawwana : « فَلْيَجْعَلْ نَفَقَتَهَا فِيمَا بِيَدِهِ فَتَسْقُطُ عَنْهُ الزَّكَاةُ » (par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "329" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. La page indiquée est celle des segments voisins.",
      "Al-Mawwāq (21611/913) porte « زَوْجِهِ » pour « زَوْجَةٍ » (n° 1668).",
      "Le détail de cet entretien relève d'un autre livre ; la définition donnée ici est générale.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 482 (Shamela 21604, page 481) ; témoins : al-Kharashī et al-ʿAdawī (91/557) ; al-Mawwāq (21611/913) ; ʿUlaysh (21614/593)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-25c",
    kitab: "zak", bab: "01", fasl: "05", ordre: 25,
    titre: "Ou celui d'un enfant, si un juge l'a ordonné",
    titre_ar: "أَوْ وَلَدٍ إنْ حُكِمَ بِهَا",
    objectif: "Savoir quand l'entretien d'un enfant, non versé, devient une dette.",
    matn: "أَوْ وَلَدٍ إنْ حُكِمَ بِهَا",
    regle_pratique: "Tu n'as pas versé l'entretien de ton enfant pendant un temps, et un juge a fixé ce que tu lui dois. C'est maintenant une dette : tu la retires de ton or et de ton argent avant de donner la zakât.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Sans décision d'un juge, voir la fiche 26."
    },
    explication: "Pour l'enfant, le point de départ est différent. Son entretien est une aide que l'on doit au jour le jour, tant qu'il en a besoin. Le mois est passé, il a vécu, le besoin a disparu : dans l'école, cette somme s'efface d'ordinaire avec le temps. Il faut un juge pour la fixer. Sa décision la transforme en dette ferme, que le père doit payer. Elle entre alors dans la même famille que la dot ou un emprunt. Peu importe que l'enfant ait eu ou non de l'argent à lui pendant ce temps : le juge a parlé, et les deux grands élèves de Mālik sont ici d'accord.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par ʿIyāḍ)", avis: "L'entretien de l'enfant dispense si un juge l'a fixé ; la plupart ont résumé la Mudawwana ainsi.", statut: "non_precise" },
      { auteur: "Sens apparent de la Mudawwana (ʿIyāḍ, par al-Mawwāq)", avis: "Il ne dispense jamais.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « لِأَنَّ الْحُكْمَ صَيَّرَهَا كَالدَّيْنِ فِي اللُّزُومِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Que doit faire le juge, au juste ? Pour al-Dardīr, condamner le père à payer les mois passés ; il faut alors un juge d'une autre école, car le juge malikite les tient pour effacés. Pour al-Bisāṭī, il suffit qu'il ait fixé d'avance le montant de l'entretien ; al-Bunānī et ar-Rammāṣī lui donnent raison (al-Dasūqī).",
      "Si quelqu'un d'autre a nourri l'enfant en comptant être remboursé, cela vaut-il une décision du juge ? Al-ʿAdawī pose la question sans répondre."
    ],
    exemple: "Fouad est séparé de la mère de son fils. Le juge a fixé un entretien de deux dinars par mois. Fouad n'a rien versé depuis quatre mois. Il a vingt-six dinars, et en doit huit. Il reste dix-huit : il ne donne pas la zakât, s'il n'a rien d'autre pour couvrir cette dette.",
    erreurs_frequentes: [
      "Traiter l'entretien de l'enfant comme celui de l'épouse, qui n'a pas besoin d'un juge.",
      "Croire que l'on peut laisser son enfant sans rien parce que la dette s'efface."
    ],
    termes: [
      { ar: "نَفَقَة", translit: "nafaqa", def: "Entretien : ce que l'on doit à un proche pour vivre, nourriture, vêtement et logement." }
    ],
    quiz: [
      { q: "Qu'est-ce qui fait de l'entretien passé de l'enfant une vraie dette ?", choix: ["La décision d'un juge", "La demande de l'enfant", "Un an de retard", "Le nombre d'enfants"], bonne: 0, explication: "« أَنَّ نَفَقَةَ الْوَلَدِ تُسْقِطُ الزَّكَاةَ عَنْ وَالِدِهِ إنْ حُكِمَ بِهَا عَلَى الْوَالِدِ » (al-Kharashī)." },
      { q: "Le juge a fixé la somme. L'enfant avait de l'argent à lui à l'époque. Cela change-t-il la règle ?", choix: ["Oui, la dette tombe", "Non", "Oui, elle est réduite", "Oui, l'enfant paie la zakât"], bonne: 1, explication: "« وَسَوَاءٌ تَقَدَّمَ لِلْوَلَدِ يُسْرٌ أَمْ لَا بِاتِّفَاقٍ » (ʿUlaysh)." },
      { q: "Pourquoi l'entretien passé s'efface-t-il d'ordinaire, sans juge ?", choix: ["L'enfant a grandi", "Le père a oublié", "C'est une aide liée au besoin du moment", "La mère a payé"], bonne: 2, explication: "« مُوَاسَاةٌ تَسْقُطُ بِمُضِيِّ زَمَنِهَا » (al-ʿAdawī, d'après al-Laqānī)." },
      { q: "Mise en situation : un juge t'a condamné à payer cinq dinars pour l'entretien passé de ta fille. Tu as cinquante dinars depuis un an, et rien d'autre. Sur combien donnes-tu la zakât ?", choix: ["Cinquante", "Cinq", "Rien", "Quarante-cinq"], bonne: 3, explication: "On retire la dette fixée par le juge, et le reste dépasse le minimum." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "329" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. La page indiquée est celle des segments voisins.",
      "Al-Dardīr porte « إنْ حَكَمَ بِهَا » et al-Mawwāq « بِهِ » (n° 1661).",
      "Texte : al-Kharashī (91/557) porte « عَشَرَةُ دَرَاهِمَ لِوَالِدِهِ », « pour son père » ; lire « لِوَلَدِهِ », « pour son enfant », comme al-Dasūqī (n° 1710).",
      "Texte : al-Dardīr (21604/481) porte « أَمْ لَا بِإِنْفَاقٍ » ; lire « بِاتِّفَاقٍ », « d'un commun accord », comme ʿUlaysh (n° 1711).",
      "Les textes parlent du juge de leur temps. Ils ne disent rien des tribunaux ni des pensions d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 482 (Shamela 21604, page 481) ; témoins : al-Kharashī et al-ʿAdawī (91/557) ; al-Mawwāq (21611/913) ; ʿUlaysh (21614/593)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-26",
    kitab: "zak", bab: "01", fasl: "05", ordre: 26,
    titre: "Sans décision d'un juge : faut-il que l'enfant ait eu de l'argent à lui ? Deux lectures",
    titre_ar: "وَهَلْ إنْ تَقَدَّمَ يُسْرٌ تَأْوِيلَانِ",
    objectif: "Savoir ce qui se passe quand aucun juge n'a fixé l'entretien de l'enfant.",
    matn: "وَهَلْ إنْ تَقَدَّمَ يُسْرٌ تَأْوِيلَانِ",
    regle_pratique: "Aucun juge n'a fixé l'entretien que tu n'as pas versé à ton enfant. S'il avait alors de l'argent à lui, cette somme ne se retire pas, selon Ibn al-Qāsim : tu dois la zakât. S'il n'avait rien, deux lectures de la Mudawwana existent, et les textes lus ne tranchent pas.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Deux élèves de Mālik se sont exprimés, chacun en une phrase. Ibn al-Qāsim : sans juge, cet entretien ne dispense pas. Ashhab : il dispense. Se contredisent-ils ? Certains savants pensent que non. Chacun aurait eu un cas différent en tête. Ibn al-Qāsim pensait à l'enfant qui avait de quoi vivre pendant ce temps : son père ne lui devait donc rien. Ashhab pensait à l'enfant démuni : la dette est réelle. Voilà la première lecture, celle de l'accord. ʿAbd al-Ḥaqq n'y croit pas. Pour lui, chacun parlait de tous les cas, et ils s'opposent vraiment. Voilà la seconde.",
    aqwal: [
      { auteur: "Ibn al-Qāsim", avis: "Sans juge, l'entretien de l'enfant ne dispense pas.", statut: "non_precise" },
      { auteur: "Ashhab", avis: "Il dispense.", statut: "non_precise" },
      { auteur: "Lecture de certains savants de Kairouan", avis: "Les deux s'accordent : il ne dispense pas si l'enfant avait des moyens ; il dispense s'il n'en avait pas.", statut: "non_precise" },
      { auteur: "Lecture de ʿAbd al-Ḥaqq", avis: "Les deux s'opposent, que l'enfant ait eu des moyens ou non.", statut: "non_precise" }
    ],
    muatamad: "Non tranché : al-Dardīr et al-Dasūqī exposent les deux lectures sans choisir, « فَالْمَذْكُورُ تَأْوِيلُ الْوِفَاقِ وَالْمَحْذُوفُ تَأْوِيلُ الْخِلَافِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb précise que la question de Khalīl porte sur ce qu'il n'a pas écrit : le cas où aucun juge n'a décidé. Khalīl procède souvent ainsi.",
      "Autre dette courante, ajoutée par al-Ḥaṭṭāb : le salaire d'un ouvrier ou d'un transporteur. Il se retire s'ils ont fait le travail (al-Mudawwana, par Ibn ʿArafa)."
    ],
    divergences: [
      "Le texte de Khalīl existe sous deux formes : « si l'enfant avait des moyens » et « s'il n'en avait pas ». Al-Dardīr explique que la seconde n'est juste qu'avec un « même » : « même s'il n'en avait pas ». Al-Kharashī dit la même chose."
    ],
    exemple: "Pendant trois mois, Nassim n'a rien envoyé à son fils étudiant. Aucun juge n'est intervenu. Le fils avait hérité d'une petite somme et vivait dessus. Nassim ne retire rien : il donne la zakât sur tout son argent. Si le fils n'avait rien eu, les savants auraient divergé, et Nassim aurait demandé conseil.",
    erreurs_frequentes: [
      "Retirer de sa zakât des dépenses que l'on aurait dû faire, sans juge ni dette réelle.",
      "Présenter l'une des deux lectures comme la seule."
    ],
    termes: [
      { ar: "تَأْوِيلَانِ", translit: "ta'wîlâni", def: "« Deux interprétations » : deux façons dont les commentateurs ont compris un passage de la Mudawwana." }
    ],
    quiz: [
      { q: "Aucun juge n'a décidé, et l'enfant avait de quoi vivre. Que dit Ibn al-Qāsim ?", choix: ["Le père est dispensé", "L'enfant doit la zakât", "Le père doit la zakât sur tout son argent", "On partage"], bonne: 2, explication: "« فَإِنْ لَمْ يَحْكُمْ بِهَا حَاكِمٌ فَقَالَ ابْنُ الْقَاسِمِ لَا تَسْقُطُ » (al-Dardīr)." },
      { q: "Selon la lecture de l'accord, à quel enfant pensait Ashhab ?", choix: ["À celui qui n'avait rien", "À celui qui était riche", "À celui qui était marié", "À celui qui était absent"], bonne: 0, explication: "« فَإِنْ لَمْ يَتَقَدَّمْ لَهُ يُسْرٌ فَتَسْقُطُ كَمَا هُوَ قَوْلُ أَشْهَبَ » (al-Dardīr)." },
      { q: "Qui pense que les deux élèves de Mālik s'opposent vraiment ?", choix: ["Al-Bisāṭī", "Zarrūq", "Al-Laqānī", "ʿAbd al-Ḥaqq"], bonne: 3, explication: "« وَأَمَّا تَأْوِيلُ الْخِلَافِ فَهُوَ لِعَبْدِ الْحَقِّ » (al-Dasūqī)." },
      { q: "Mise en situation : tu as vingt et un dinars. Un ouvrier a réparé ton toit, et tu lui dois encore deux dinars. Tu n'as rien d'autre. Que donnes-tu ?", choix: ["La zakât sur vingt et un", "Rien : son salaire se retire", "La zakât sur deux", "Deux dinars aux pauvres"], bonne: 1, explication: "Il reste dix-neuf dinars. « أَجْرُ الْأَجِيرِ وَالْجَمَّالِ مُسْقَطٌ إنْ عَمِلَا » (al-Mudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "329" },
    alertes: [
      "Le « ص » de Mawāhib et al-Mawwāq portent « إنْ لَمْ يَتَقَدَّمْ » ; le titre arabe suit al-Dardīr, ʿUlaysh et le Mukhtaṣar seul (n° 1662).",
      "Texte : Mawāhib (569/879) porte, à propos du salaire de la nourrice, « وَإِلَّا فَلَا بُدَّ مِنْ الزَّكَاةِ تَتَوَجَّهُ الْمُطَالَبَةُ بِهِ مِنْ الْإِمَامِ الْعَادِلِ » : la fin de la phrase vient, par erreur, du passage suivant sur l'expiation. La fiche ne tire pas de règle de ce passage (n° 1709).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 482 (Shamela 21604, page 481) ; témoins : al-Kharashī et al-ʿAdawī (91/557) ; al-Mawwāq (21611/913–914) ; ʿUlaysh (21614/593)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-26b",
    kitab: "zak", bab: "01", fasl: "05", ordre: 26,
    titre: "Ou celui d'un parent, si un juge l'a ordonné et que le parent a dû emprunter",
    titre_ar: "أَوْ وَالِدٍ بِحُكْمٍ إنْ تَسَلَّفَ",
    objectif: "Savoir quand l'entretien d'un père ou d'une mère compte comme dette.",
    matn: "أَوْ وَالِدٍ بِحُكْمٍ إنْ تَسَلَّفَ",
    regle_pratique: "Tu devais entretenir ton père ou ta mère, et tu ne l'as pas fait. Tu retires cette somme de ton argent à deux conditions : un juge l'a fixée, et ton parent a emprunté pour vivre en attendant que tu paies.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "S'il manque l'une des deux conditions, tu ne retires rien : la zakât est due."
    },
    explication: "Trois proches, trois degrés. L'épouse : aucune condition. L'enfant : un juge. Le parent : un juge, et un emprunt. Pourquoi cette sévérité pour le père et la mère ? Les commentateurs répondent par une remarque sur le cœur des parents. Un père pardonne à son enfant bien plus que l'enfant ne pardonne à son père. S'il s'est débrouillé avec ses moyens, ou s'il a demandé de l'aide autour de lui, il ne viendra sans doute pas réclamer. La dette n'est pas certaine. Mais s'il a emprunté en comptant sur toi, un créancier attend quelque part. La dette est alors bien réelle.",
    aqwal: [
      { auteur: "Ibn al-Qāsim et Ashhab, al-Mawwāziyya", avis: "L'entretien des parents ne dispense que s'il a été fixé par un juge.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim, al-Mudawwana (par al-Mawwāq)", avis: "Il ne dispense pas, même fixé par un juge.", statut: "non_precise" },
      { auteur: "Interprétation rapportée par al-Māzarī", avis: "Il ne dispense pas si le parent s'est débrouillé sans emprunter.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنْ لَمْ يَحْكُمْ بِهَا أَوْ حَكَمَ بِهَا وَلَمْ يَتَسَلَّفْ بِأَنْ تَحَيَّلَ فِي الْإِنْفَاقِ عَلَى نَفْسِهِ بِسُؤَالٍ أَوْ غَيْرِهِ لَمْ تَسْقُطْ عَنْ الِابْنِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Un juge a fixé pour la mère de Hakim deux dinars par mois. Pendant cinq mois, Hakim ne verse rien. Elle emprunte dix dinars à une voisine. Hakim a vingt-sept dinars : il en retire dix, il en reste dix-sept, il ne donne pas la zakât s'il n'a rien d'autre. Si elle avait vécu sur ses économies, il aurait donné sur les vingt-sept.",
    erreurs_frequentes: [
      "Croire qu'une seule des deux conditions suffit.",
      "Lire cette règle comme une permission de délaisser ses parents : elle ne parle que du calcul de la zakât."
    ],
    termes: [
      { ar: "نَفَقَة", translit: "nafaqa", def: "Entretien : ce que l'on doit à un proche pour vivre, nourriture, vêtement et logement." }
    ],
    quiz: [
      { q: "Quelles sont les deux conditions pour l'entretien d'un parent ?", choix: ["Un juge et un an de retard", "Un emprunt et deux témoins", "La maladie et la vieillesse", "Un juge et un emprunt du parent"], bonne: 3, explication: "« الْأَوَّلُ أَنْ يَحْكُمَ حَاكِمٌ بِهَا … الثَّانِي أَنْ يَتَسَلَّفَا مَا يُنْفِقَانِ » (al-Kharashī)." },
      { q: "Le juge a fixé la somme, mais ta mère a vécu sur ses économies. Que retires-tu ?", choix: ["Toute la somme", "La moitié", "Rien", "Ses économies"], bonne: 2, explication: "« فَلَوْ أَنْفَقَا مِنْ عِنْدِ أَنْفُسِهِمَا لَمْ تَسْقُطْ، وَلَوْ حَكَمَ بِهَا حَاكِمٌ » (al-Kharashī)." },
      { q: "Quelle raison donne-t-on de cette différence avec l'enfant ?", choix: ["Les parents dépensent moins", "Un parent pardonne plus facilement à son enfant", "Les parents sont plus riches", "Le juge est plus lent"], bonne: 1, explication: "« لِأَنَّ الْوَالِدَ يُسَامِحُ وَلَدَهُ أَكْثَرَ مِنْ مُسَامَحَةِ الْوَلَدِ لِوَالِدِهِ » (al-Kharashī)." },
      { q: "Mise en situation : ton père a emprunté quatre dinars pour vivre, car tu ne lui versais rien. Aucun juge n'est intervenu. Tu as vingt-deux dinars. Sur combien donnes-tu ?", choix: ["Vingt-deux", "Dix-huit", "Quatre", "Rien"], bonne: 0, explication: "Il manque la décision du juge : « نَفَقَةُ الْوَالِدِ دُونَ قَضَاءٍ لَغْوٌ » (Ibn ʿArafa, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "329" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. La page indiquée est celle des segments voisins.",
      "Texte : ʿUlaysh (21614/594) et al-Dasūqī (21604/481) portent « تَسَلَّفَ الْوَلَدُ », « l'enfant a emprunté » ; lire « الْوَالِدُ », « le parent », comme l'explique al-Dardīr (n° 1712).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 482 (Shamela 21604, page 481) ; témoins : al-Kharashī (91/557) ; al-Mawwāq (21611/914) ; ʿUlaysh (21614/593–594)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-27",
    kitab: "zak", bab: "01", fasl: "05", ordre: 27,
    titre: "Mais non une expiation, ni un sacrifice dû pour le pèlerinage",
    titre_ar: "لَا بِدَيْنِ كَفَّارَةٍ أَوْ هَدْيٍ",
    objectif: "Connaître deux obligations religieuses qui ne se retirent pas.",
    matn: "لَا بِدَيْنِ كَفَّارَةٍ أَوْ هَدْيٍ",
    regle_pratique: "Tu dois une expiation, ou un sacrifice à cause d'un manquement dans ton pèlerinage. Tu ne retires pas cette dépense de ton or ni de ton argent : tu donnes la zakât comme si elle n'existait pas.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Une zakât en retard se retirait (fiche 24c). On s'attendrait à la même chose pour l'expiation, كَفَّارَة (kaffâra), et pour le sacrifice du pèlerinage, هَدْي (hady). Ce sont aussi des dettes envers Dieu. Khalīl les écarte pourtant. La différence tient à celui qui réclame. La zakât, l'autorité juste vient la chercher, et la prend de force s'il le faut. Personne ne vient frapper à ta porte pour une expiation : elle reste entre toi et ta conscience. Une dette que nul ne peut exiger ne diminue pas ta fortune. D'autres savants contestent cet argument : pour eux, l'autorité peut aussi forcer à payer l'expiation.",
    aqwal: [
      { auteur: "Khalīl et Ibn Rāshid ; al-Māzarī (par Ibn ʿArafa)", avis: "L'expiation et le sacrifice ne comptent pas comme dettes.", statut: "non_precise" },
      { auteur: "Ibn ʿAttāb, avec l'appui d'une phrase d'al-Lakhmī", avis: "Elles comptent comme la zakât en retard, car on peut forcer celui qui les doit à les payer.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَا تَسْقُطُ زَكَاةُ الْعَيْنِ بِهَا » (al-Dardīr) ; al-Dasūqī présente les deux voies sans trancher.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb rapporte la raison d'après at-Tawḍīḥ : la zakât est remise à l'autorité juste, qui peut la réclamer."
    ],
    divergences: [
      "Al-Māzarī est cité des deux côtés. Ibn ʿArafa rapporte de lui que ces dettes ne comptent pas ; Ibn ʿAttāb, qu'il ne fait pas de différence entre elles et la zakât pour ce que l'autorité peut exiger (al-Dasūqī, ʿUlaysh)."
    ],
    exemple: "Djamel a vingt et un dinars depuis un an. Il doit une expiation pour un jour de ramadan rompu volontairement, qui lui coûtera trois dinars. Il ne les retire pas. Il donne la zakât sur vingt et un dinars. Et il doit toujours son expiation.",
    erreurs_frequentes: [
      "Retirer toutes ses dépenses religieuses à venir avant de calculer.",
      "Confondre avec la zakât en retard, qui, elle, se retire."
    ],
    termes: [
      { ar: "كَفَّارَة", translit: "kaffâra", def: "Expiation : acte imposé pour réparer certaines fautes, comme nourrir des pauvres ou jeûner." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Tu dois une expiation de quatre dinars. La retires-tu avant de calculer la zakât ?", choix: ["Oui, en entier", "Non", "Oui, la moitié", "Seulement si elle est ancienne"], bonne: 1, explication: "« الْكَفَّارَةُ وَالْهَدْيُ لَغْوٌ » (al-Māzarī, par al-Ḥaṭṭāb)." },
      { q: "Laquelle de ces dettes se retire, elle ?", choix: ["Un sacrifice du pèlerinage", "Une expiation pour un serment", "Un don promis à soi-même", "Une zakât non donnée l'an passé"], bonne: 3, explication: "La zakât en retard se retire (fiche 24c) : « وَلَوْ دَيْنَ زَكَاةٍ » (Khalīl)." },
      { q: "Quelle différence Khalīl voit-il entre les deux ?", choix: ["Le montant", "La saison", "L'autorité vient réclamer la zakât, non l'expiation", "La zakât est plus ancienne"], bonne: 2, explication: "« أَنَّ دَيْنَهَا تَتَوَجَّهُ الْمُطَالَبَةُ بِهِ مِنْ الْإِمَامِ الْعَادِلِ » (al-Kharashī)." },
      { q: "Mise en situation : tu as vingt-quatre dinars. Tu dois un sacrifice pour ton pèlerinage, qui coûtera cinq dinars. Tu n'as pas d'autre dette. Que donnes-tu ?", choix: ["La zakât sur vingt-quatre", "Rien, il reste dix-neuf", "La zakât sur cinq", "La zakât sur dix-neuf"], bonne: 0, explication: "« لَا يُسْقِطُ أَحَدُهُمَا زَكَاةَ الْعَيْنِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "329" },
    alertes: [
      "Texte : ʿUlaysh (21614/594) attribue la raison à Ibn Rushd, « ابْنُ رُشْدٍ » ; al-Dasūqī, citant at-Tawḍīḥ, à Ibn Rāshid, « ابْنِ رَاشِدٍ ». La fiche suit al-Dasūqī (n° 1713).",
      "Texte : Mawāhib (569/879) porte « وَالْفَرْقُ بَيْنَ دَيْنِ الْكَفَّارَةِ وَالْهَدْيِ، وَكَذَلِكَ الْفَرْقُ » : la phrase est abîmée. Comprendre : la différence entre ces deux dettes et la dette de zakât, comme al-Kharashī (n° 1714).",
      "Al-Ḥaṭṭāb ajoute une phrase isolée d'adh-Dhakhīra : « لَا تَجِبُ الزَّكَاةُ عَلَى الْمَسَاكِينِ عِنْدَ ابْنِ الْقَاسِمِ », la zakât n'est pas due par les pauvres selon Ibn al-Qāsim. Le passage n'explique pas quel cas elle vise.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 482–483 (Shamela 21604, pages 481–482) ; témoins : al-Kharashī et al-ʿAdawī (91/557) ; al-Mawwāq (21611/914) ; ʿUlaysh (21614/594)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-289 */
  /* Unité 290 — zak-01-05-28 à -29e : les biens qui couvrent la dette */
  {
    id: "zak-01-05-28",
    kitab: "zak", bab: "01", fasl: "05", ordre: 28,
    titre: "La dette ne dispense plus si d'autres biens la couvrent : une récolte, même déjà soumise à la zakât, ou le produit d'une mine",
    titre_ar: "إلَّا أَنْ يَكُونَ عِنْدَهُ مُعَشَّرٌ زُكِّيَ أَوْ مَعْدِنٌ",
    objectif: "Savoir mettre une récolte ou le produit d'une mine en face de sa dette.",
    matn: "إلَّا أَنْ يَكُونَ عِنْدَهُ مُعَشَّرٌ زُكِّيَ أَوْ مَعْدِنٌ",
    regle_pratique: "Tu as des dettes, mais aussi une récolte, des bêtes ou de l'or tiré d'une mine. Mets d'abord la valeur de ces biens en face de ta dette. Ce qu'ils couvrent ne se retire plus de ton argent : tu donnes la zakât dessus.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Jusqu'ici, la dette effaçait la zakât sur l'or et l'argent (fiche 24c). Voici la grande exception. Une dette ne te rend pauvre que si tu n'as rien d'autre pour la payer. Si ton grenier est plein, ta dette a de quoi être payée, et ton or redevient libre. Tu objecteras peut-être : « J'ai déjà donné la zakât sur cette récolte ! » Peu importe. Khalīl a choisi exprès ce cas pour lever le doute. Le blé qui reste après la zakât est toujours à toi, et il peut toujours payer une dette. Si tu n'as pas eu à donner, parce que la récolte était trop petite, la règle vaut encore plus. Pour la mine, on compte ce que tu en as extrait, et non le gisement.",
    aqwal: [
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "On estime le blé qui reste après la zakât, on le met en face de la dette, et l'on donne sur la même somme d'argent.", statut: "non_precise" },
      { auteur: "Saḥnūn (par al-Mawwāq)", avis: "De même pour les cent dinars tirés d'une mine.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا تَسْقُطُ الزَّكَاةُ عَنْهُ لِجَعْلِهِ ذَلِكَ فِيمَا عَلَيْهِ مِنْ الدَّيْنِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb cite Ibn Ghāzī : la règle vaut aussi pour les troupeaux, et Khalīl aurait été plus clair en les nommant."
    ],
    divergences: [
      "Faut-il avoir la récolte depuis une année ? Al-Ḥaṭṭāb pose la question sans répondre. Al-Dardīr et al-Dasūqī : non, la condition ne vise que les objets (fiche 29c). Al-Kharashī : chaque bien a sa propre « année », et celle de la récolte est sa maturité ; al-ʿAdawī rapporte une critique de cette idée."
    ],
    exemple: "Omar a trente dinars et doit seize dinars. Il lui reste, après la zakât, du blé pour une valeur de dix dinars. Ce blé couvre dix dinars de la dette. Les six autres se retirent de son or : il reste vingt-quatre dinars. Il donne six dixièmes de dinar. Sans le blé, il n'aurait rien donné.",
    erreurs_frequentes: [
      "Retirer ses dettes de son argent sans regarder ses autres biens.",
      "Croire qu'une récolte sur laquelle on a déjà donné ne compte plus.",
      "Compter la valeur du terrain de la mine, au lieu de ce que l'on en a tiré."
    ],
    termes: [
      { ar: "مُعَشَّر", translit: "mouʿachchar", def: "Récolte dont la zakât est le dixième, ou la moitié du dixième." }
    ],
    quiz: [
      { q: "Tu dois vingt dinars, et ta récolte en vaut vingt. Que devient l'or que tu possèdes ?", choix: ["Il n'est jamais soumis à la zakât", "Il va au créancier", "Il est soumis à la zakât, si le minimum est atteint", "Il est soumis pour moitié"], bonne: 2, explication: "« فَإِنَّ الزَّكَاةَ لَا تَسْقُطُ عَنْهُ لِجَعْلِهِ الْمُعَشَّرَ فِي مُقَابَلَةِ مَا عَلَيْهِ مِنْ الدَّيْنِ » (al-Kharashī)." },
      { q: "Tu as déjà donné la zakât sur cette récolte. Peut-elle encore couvrir ta dette ?", choix: ["Oui, pour ce qu'il en reste", "Non", "Seulement l'année suivante", "Seulement si elle est vendue"], bonne: 0, explication: "« فَإِنَّهُ يُقَوِّمُ مَا بَقِيَ مِنْ الْقَمْحِ فَيَجْعَلُهُ فِي دَيْنِهِ » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "Que compte-t-on dans une mine ?", choix: ["Le terrain", "Les outils", "Le salaire des ouvriers", "Ce que l'on en a extrait"], bonne: 3, explication: "« أَنَّ مَا أَخْرَجَهُ مِنْ الْمَعْدِنِ يَجْعَلُهُ فِي دَيْنِهِ » (al-Dasūqī)." },
      { q: "Mise en situation : tu as cinquante dinars et tu en dois trente. Tes moutons en valent trente. Sur combien donnes-tu pour ton or ?", choix: ["Vingt", "Cinquante", "Trente", "Rien"], bonne: 1, explication: "Les moutons couvrent toute la dette : « وَمِثْلُ الْمُعَشَّرَاتِ مَاشِيَةٌ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "329-330" },
    alertes: [
      "Le « ص » de Mawāhib ne porte pas « أَوْ مَعْدِنٌ » ; ce mot vient d'al-Dardīr et des autres témoins.",
      "Texte : Mawāhib (569/880) et ʿUlaysh (21614/596) portent « خِدْمَةِ الْمُدِيرِ » ; lire « خِدْمَةِ الْمُدَبَّرِ », comme al-ʿAdawī (n° 1715).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 483–484 (Shamela 21604, pages 482–483) ; témoins : al-Kharashī et al-ʿAdawī (91/557–558) ; al-Mawwāq (21611/914) ; ʿUlaysh (21614/594)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-29",
    kitab: "zak", bab: "01", fasl: "05", ordre: 29,
    titre: "Ou la valeur de certains droits sur un esclave (droit ancien)",
    titre_ar: "أَوْ قِيمَةُ كِتَابَةٍ أَوْ رَقَبَةُ مُدَبَّرٍ أَوْ خِدْمَةُ مُعْتَقٍ لِأَجَلٍ أَوْ مُخْدَمٍ أَوْ رَقَبَتِهِ لِمَنْ مَرْجِعُهَا لَهُ",
    objectif: "Comprendre un passage de droit ancien sur les biens qui couvrent une dette.",
    matn: "أَوْ قِيمَةُ كِتَابَةٍ أَوْ رَقَبَةُ مُدَبَّرٍ أَوْ خِدْمَةُ مُعْتَقٍ لِأَجَلٍ أَوْ مُخْدَمٍ أَوْ رَقَبَتِهِ لِمَنْ مَرْجِعُهَا لَهُ",
    regle_pratique: "Règle de droit ancien, sans application aujourd'hui. Le maître endetté mettait en face de sa dette la valeur des droits qu'il gardait sur un esclave en voie d'être libre, puis donnait la zakât sur l'argent ainsi libéré.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Ce passage parle d'un monde disparu. Il aide pourtant à saisir une idée : un droit qui a un prix peut couvrir une dette, même s'il n'est pas de l'argent. Khalīl cite cinq cas. L'esclave qui rachetait sa liberté par versements : on comptait la valeur des versements encore attendus. Celui qui serait libre à la mort du maître : on comptait sa valeur entière. Celui qui serait libre à une date fixée : seulement son travail jusqu'à cette date. Celui qu'un autre vous avait prêté pour un temps : la valeur de ce travail. Enfin, celui qui devait vous revenir après avoir servi quelqu'un d'autre : sa valeur, compte tenu de cette attente.",
    aqwal: [
      { auteur: "Ibn al-Qāsim", avis: "Pour l'esclave qui se rachète, on compte la valeur des versements.", statut: "mashhur" },
      { auteur: "Ashhab", avis: "On compte sa valeur dans son état d'esclave qui se rachète.", statut: "qawl" },
      { auteur: "Aṣbagh", avis: "On compte sa valeur comme s'il n'y avait aucun contrat.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « (أَوْ مَعْدِنٌ أَوْ قِيمَةُ كِتَابَةٍ أَوْ) قِيمَةُ (رَقَبَةِ مُدَبَّرٍ) عَلَى أَنَّهُ قِنٌّ لَا تَدْبِيرَ فِيهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb cite Ibn Yūnus : si l'esclave ne pouvait plus payer et valait plus que ses versements, le maître donnait la zakât sur une part de son argent égale à ce surplus."
    ],
    divergences: [
      "Pour l'esclave libre à la mort du maître, si cette promesse était plus ancienne que la dette, Ashhab ne comptait que son travail ; l'avis répandu compte sa valeur entière (al-Dasūqī).",
      "Pour le travail prêté à vie : Ibn al-Mawwāz le comptait, al-Lakhmī non, car on ne pouvait pas le vendre (al-Dasūqī)."
    ],
    exemple: "Exemple d'al-Dasūqī : un homme a quarante dinars et en doit quarante. Les versements attendus valent vingt dinars. Ils couvrent vingt dinars de la dette. Les vingt autres se retirent de son argent. Il lui reste vingt dinars, sur lesquels il donne la zakât.",
    erreurs_frequentes: [
      "Croire que cette règle a une application aujourd'hui.",
      "Confondre l'argent des versements avec leur valeur du moment."
    ],
    termes: [
      { ar: "كِتَابَة", translit: "kitâba", def: "Contrat par lequel un esclave rachetait sa liberté en plusieurs versements ; droit classique." },
      { ar: "مُدَبَّر", translit: "moudabbar", def: "Esclave que son maître avait déclaré libre à sa mort." }
    ],
    quiz: [
      { q: "Quelle idée générale se cache dans ce passage ancien ?", choix: ["Toute dette s'efface", "Le travail n'a pas de prix", "On ne compte que l'or", "Un droit qui a un prix peut couvrir une dette"], bonne: 3, explication: "« يَجْعَلُ قِيمَةَ كِتَابَةِ مُكَاتَبِهِ فِيمَا عَلَيْهِ مِنْ الدَّيْنِ » (al-Kharashī)." },
      { q: "Selon l'avis répandu, que comptait-on pour l'esclave qui se rachetait ?", choix: ["Rien", "La valeur des versements attendus", "Son salaire", "Sa valeur sans contrat"], bonne: 1, explication: "« هُوَ قَوْلُ ابْنِ الْقَاسِمِ وَهُوَ الْمَشْهُورُ » (al-Dasūqī)." },
      { q: "Pour celui qui serait libre à une date fixée, que comptait-on ?", choix: ["La valeur de son travail jusqu'à cette date", "Sa valeur entière", "La moitié de sa valeur", "Une année de nourriture"], bonne: 0, explication: "« فَإِنَّهُ يَجْعَلُ قِيمَةَ خِدْمَتِهِ إلَى ذَلِكَ الْأَجَلِ » (al-Kharashī)." },
      { q: "Mise en situation : dans l'exemple d'al-Dasūqī, si les versements ne valaient que dix dinars, que donnait l'homme ?", choix: ["La zakât sur quarante", "La zakât sur trente", "Rien", "La zakât sur dix"], bonne: 2, explication: "Dix dinars restent libres, moins que le minimum : « فَلَوْ كَانَتْ قِيمَةُ الْكِتَابَةِ عَشَرَةً فَلَا زَكَاةَ عَلَيْهِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "330" },
    alertes: [
      "Fiche de droit ancien, gardée pour suivre le texte de Khalīl en entier.",
      "Le « ص » de Mawāhib ne porte que « أَوْ قِيمَةُ كِتَابَةٍ » ; la suite est lue dans al-Dardīr et les autres témoins.",
      "Texte : ʿUlaysh (21614/595) porte « عَلَى أَنَّهُ مَنْ كَانَ تَدْبِيرُهُ » ; lire « عَلَى أَنَّهُ قِنٌّ », « comme un simple esclave », d'après al-Dardīr (n° 1716).",
      "Texte : al-Dardīr et al-Kharashī portent « مُخْدِمٍ » ; ʿUlaysh épelle le mot avec un fatḥa, « مُخْدَمٍ », et le titre le suit (n° 1663).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 483–484 (Shamela 21604, pages 482–483) ; témoins : al-Kharashī et al-ʿAdawī (91/557–558) ; al-Mawwāq (21611/914–915) ; ʿUlaysh (21614/594–595)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-29b",
    kitab: "zak", bab: "01", fasl: "05", ordre: 29,
    titre: "Ou une somme que l'on nous doit, si l'on espère être payé",
    titre_ar: "أَوْ عَدَدُ دَيْنٍ حَلَّ أَوْ قِيمَةُ مَرْجُوٍّ",
    objectif: "Savoir compter l'argent que l'on te doit en face de celui que tu dois.",
    matn: "أَوْ عَدَدُ دَيْنٍ حَلَّ أَوْ قِيمَةُ مَرْجُوٍّ",
    regle_pratique: "On te doit de l'argent, et tu espères vraiment être payé. Mets cette somme en face de tes propres dettes. Si elle est déjà exigible, compte-la en entier ; si elle est à payer plus tard, compte sa valeur d'aujourd'hui.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Tu dois cent dinars à Karim, et Samir t'en doit cent. En somme, Samir paiera Karim. L'or que tu as chez toi reste donc libre, et tu donnes la zakât dessus. C'est la réponse de Mālik. Deux questions se posent alors. Samir paiera-t-il ? S'il est solvable et de bonne foi, ou si la justice peut l'y obliger, on compte sur lui. Sinon, voir la fiche 29d. Quand paiera-t-il ? Une somme exigible aujourd'hui vaut son montant. Une somme promise pour dans un an vaut un peu moins, car personne ne te l'achèterait au prix plein. Tes propres dettes à terme, elles, se comptent toujours en entier (fiche 24c).",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana", avis: "Cent dinars en main, cent dinars dus, et cent dinars que l'on vous doit : on donne sur les cent dinars en main, si l'on espère être payé.", statut: "non_precise" },
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "La somme exigible se compte en entier, la somme à terme à sa valeur ; il juge cela conforme à l'avis d'Ibn al-Qāsim.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (عَدَدُ دَيْنٍ حَلَّ) وَرُجِيَ (أَوْ قِيمَةُ) دَيْنٍ مُؤَجَّلٍ (مَرْجُوٍّ) » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb cite al-Lakhmī : si celui qui te doit ne peut payer que la moitié, tu ne comptes que cette moitié.",
      "Pour de la nourriture payée d'avance et pas encore livrée, il rapporte deux avis : compter sa valeur, ou le prix que l'on a payé."
    ],
    divergences: [],
    exemple: "Rachid a quarante dinars et en doit vingt. Un ami solvable lui en doit vingt aussi, mais dans un an. Aujourd'hui, cette promesse vaut quinze dinars. Elle couvre quinze dinars de la dette. Les cinq autres se retirent de son or : il donne la zakât sur trente-cinq dinars.",
    erreurs_frequentes: [
      "Oublier ce que l'on nous doit quand on fait le compte de ses dettes.",
      "Compter en entier une somme qui ne sera payée que bien plus tard.",
      "Confondre avec la zakât sur la créance elle-même, qui a ses propres règles."
    ],
    termes: [
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." },
      { ar: "قِيمَة", translit: "qîma", def: "Valeur d'une chose, payée en argent." }
    ],
    quiz: [
      { q: "On te doit dix dinars, exigibles aujourd'hui, et ton débiteur est solvable. Pour combien les comptes-tu ?", choix: ["Rien", "Dix", "Cinq", "Leur valeur dans un an"], bonne: 1, explication: "« فَالْحَالُّ يَحْسُبُ عَدَدَهُ وَالْمُؤَجَّلُ قِيمَتَهُ » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "Pourquoi une somme à terme se compte-t-elle à sa valeur ?", choix: ["Elle rapporte un intérêt", "Le débiteur est pauvre", "Le juge le fixe", "En cas de faillite, elle serait vendue avant son terme"], bonne: 3, explication: "« لِأَنَّهُ لَوْ مَاتَ أَوْ فَلَّسَ لَبِيعَ الْمُؤَجَّلُ لِغُرَمَائِهِ » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "Quel débiteur permet de compter sur la somme ?", choix: ["Un débiteur en fuite", "Un débiteur ruiné", "Un débiteur solvable et de bonne foi", "Tout débiteur"], bonne: 2, explication: "« بِأَنْ كَانَ عَلَى مَلِيءٍ حَسَنِ الْمُعَامَلَةِ » (ʿUlaysh)." },
      { q: "Mise en situation : tu as cent dinars, tu en dois cent, et un client sûr t'en doit cent, exigibles aujourd'hui. Que donnes-tu sur l'or que tu as en main ?", choix: ["La zakât sur cent", "Rien", "La zakât sur cinquante", "La zakât sur deux cents"], bonne: 0, explication: "« فَلْيُزَكِّ الْمِائَةَ الَّتِي فِي يَدَيْهِ » (Mālik, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "330-331" },
    alertes: [
      "Segment sans « ص » dans Mawāhib ; les deux remarques d'al-Ḥaṭṭāb viennent de son commentaire du segment précédent.",
      "Texte : Mawāhib (569/880) porte « وَإِنْ جَعَلَ مَنَابَهُ فِي حِصَاصِهِ » ; lire sans doute « جُهِلَ », « si l'on ignore sa part », car la phrase finit par « لِجَهْلِهِ ». Lecture proposée d'après le sens, sans autre témoin (n° 1718).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 484 (Shamela 21604, page 483) ; témoins : al-Kharashī (91/558) ; al-Mawwāq (21611/915) ; ʿUlaysh (21614/595)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-29c",
    kitab: "zak", bab: "01", fasl: "05", ordre: 29,
    titre: "Ou un objet que l'on possède depuis une année et que l'on vendrait en cas de faillite",
    titre_ar: "أَوْ عَرْضٌ حَلَّ حَوْلُهُ إنْ بِيعَ وَقُوِّمَ وَقْتَ الْوُجُوبِ عَلَى مُفْلِسٍ",
    objectif: "Savoir quels objets couvrent une dette, et à quel prix.",
    matn: "أَوْ عَرْضٌ حَلَّ حَوْلُهُ إنْ بِيعَ وَقُوِّمَ وَقْتَ الْوُجُوبِ عَلَى مُفْلِسٍ",
    regle_pratique: "Un objet couvre ta dette à deux conditions : tu le possèdes depuis une année, et on le vendrait pour payer tes créanciers si tu faisais faillite. Compte le prix qu'il vaut le jour où ton année de zakât se termine.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Fais le tour de ta maison en te posant une question : si je ne pouvais plus payer mes dettes, que vendrait-on ? Les beaux habits du vendredi, oui, s'ils ont du prix. Les livres, oui. Les vêtements de tous les jours, non : on ne laisse pas un homme sans rien sur le dos. La maison où l'on vit, non plus, si elle n'est pas plus grande que le nécessaire. Tout ce qui se vendrait couvre ta dette, même si tu n'as aucune intention de le vendre. Reste la durée. Selon Ibn al-Qāsim, l'objet doit être à toi depuis une année. Un cadeau reçu la semaine dernière ne prouve pas que tu étais à l'aise toute l'année.",
    aqwal: [
      { auteur: "Ibn al-Qāsim", avis: "L'objet doit être possédé depuis une année.", statut: "mashhur" },
      { auteur: "Ashhab", avis: "Cette durée n'est pas une condition.", statut: "qawl" },
      { auteur: "Al-Mudawwana, Ibn al-Qāsim", avis: "La dette se met en face de tout ce que l'autorité vendrait : serviteur, bague, selle, armes.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « إنْ كَانَ مِمَّا يُبَاعُ عَلَى الْمُفْلِسِ كَثِيَابِ جُمُعَةٍ وَكُتُبِ فِقْهٍ لَا ثِيَابِ جَسَدِهِ وَدَارِ سُكْنَاهُ الَّتِي لَا فَضْلَ فِيهَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "La condition d'une année vaut quand la dette elle-même a duré une année. Sinon, il suffit que l'objet soit à toi depuis aussi longtemps que la dette (al-Dasūqī, d'après Ibn ʿĀshir).",
      "La Mudawwana, dans al-Mawwāq, dit que l'on vend la maison du failli, sans distinguer ; al-Dardīr excepte celle qui n'a rien de superflu."
    ],
    exemple: "Salma a trente dinars et en doit vingt depuis plus d'un an. Elle possède depuis des années une belle collection de livres, qui vaut vingt-cinq dinars. Elle n'a pas envie de la vendre. Mais ces livres couvrent toute la dette. Elle donne donc la zakât sur trente dinars : trois quarts de dinar.",
    erreurs_frequentes: [
      "Se dire endetté, sans zakât à donner, quand on possède de beaux biens inutilisés.",
      "Compter ses vêtements courants ou la maison où l'on vit.",
      "Prendre le prix d'achat au lieu du prix du jour."
    ],
    termes: [
      { ar: "عَرْض", translit: "ʿard", def: "Marchandise ou objet : tout bien autre que l'or et l'argent." },
      { ar: "مُفْلِس", translit: "mouflis", def: "Failli : celui dont les dettes dépassent les biens, et dont on vend les biens pour payer les créanciers." }
    ],
    quiz: [
      { q: "Lequel de ces biens peut couvrir une dette ?", choix: ["Les vêtements de tous les jours", "La petite maison où l'on vit", "Des livres qui ont du prix", "La nourriture du jour"], bonne: 2, explication: "« كَثِيَابِ جُمُعَةٍ وَكُتُبِ فِقْهٍ » (al-Dardīr)." },
      { q: "Quel prix retient-on ?", choix: ["Le prix d'achat", "Le prix à la fin de l'année de zakât", "Le prix le plus haut de l'année", "Le prix fixé par le créancier"], bonne: 1, explication: "« إنَّمَا يُنْظَرُ إلَى قِيمَتِهِ يَوْمَ حَلَّ الْحَوْلُ » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Selon Ibn al-Qāsim, depuis quand dois-tu posséder l'objet ?", choix: ["Un jour", "Un mois", "Peu importe", "Une année"], bonne: 3, explication: "« إنَّمَا يَجْعَلُ الدَّيْنَ فِيمَا مَلَكَ حَوْلًا » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Mise en situation : tu as vingt dinars et tu en dois douze depuis deux ans. Tu possèdes depuis trois ans une bague qui vaut quinze dinars. Que donnes-tu sur tes vingt dinars ?", choix: ["La zakât sur vingt", "Rien", "La zakât sur huit", "La zakât sur trois"], bonne: 0, explication: "La bague couvre la dette : « فَإِنْ كَانَ فِي ذَلِكَ وَفَاءُ دَيْنِهِ زَكَّى الْعِشْرِينَ النَّاضَّةَ » (al-Mudawwana, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "330-331" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. Les pages indiquées sont celles des segments voisins.",
      "Le statut « mashhūr » est donné par al-Kharashī à propos de l'objet reçu en cadeau (fiche 29e), avec la même raison.",
      "Texte : al-Dasūqī (21604/483) porte « وَقَالَ أَشْهَبُ بَعْدَ اشْتِرَاطِهِ » ; lire « بِعَدَمِ اشْتِرَاطِهِ », comme ʿUlaysh (n° 1719).",
      "Texte : al-ʿAdawī (91/558) porte « وَثِيَابٍ جَمَعَتْهُ » ; lire « وَثِيَابِ جُمُعَتِهِ », « ses habits du vendredi », comme al-Mawwāq (n° 1720).",
      "Les textes ne disent rien des biens d'aujourd'hui, comme une voiture ou un ordinateur : la question à se poser reste celle de la vente en cas de faillite.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 484 (Shamela 21604, page 483) ; témoins : al-Kharashī et al-ʿAdawī (91/558) ; al-Mawwāq (21611/915–916) ; ʿUlaysh (21614/595–596)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-29d",
    kitab: "zak", bab: "01", fasl: "05", ordre: 29,
    titre: "Mais non un esclave en fuite (droit ancien), ni une dette que l'on n'espère plus",
    titre_ar: "لَا آبِقٌ وَإِنْ رُجِيَ أَوْ دَيْنٌ لَمْ يُرْجَ",
    objectif: "Reconnaître les biens trop incertains pour couvrir une dette.",
    matn: "لَا آبِقٌ وَإِنْ رُجِيَ أَوْ دَيْنٌ لَمْ يُرْجَ",
    regle_pratique: "Un bien perdu, ou une somme que tu n'espères plus récupérer, ne couvre pas ta dette. Fais comme si tu ne l'avais pas : retire ta dette de ton or et de ton argent.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Aucune zakât sur la part d'or et d'argent égale à la dette, si rien d'autre ne la couvre."
    },
    explication: "Un bien ne couvre une dette que si l'on peut en tirer de l'argent. Khalīl écarte deux cas. Le premier vient du droit ancien : l'esclave en fuite. Les commentateurs y ajoutent le chameau échappé. Même si l'on garde l'espoir de le retrouver, personne n'a le droit de vendre ce qu'il ne peut pas livrer. Il ne paiera donc aucun créancier. Le second te concerne : quelqu'un te doit de l'argent, mais il est ruiné, ou il refuse injustement de payer. Sur le papier, tu es riche. En fait, tu n'as rien. Al-Dardīr le dit en deux mots : c'est comme si cette somme n'existait pas.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, al-Mudawwana", avis: "L'esclave en fuite ne se compte pas, car on ne peut pas le vendre.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Mawwāq)", avis: "On l'estime, compte tenu du risque.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَا يَجْعَلُهُ فِي دَيْنِهِ لِأَنَّهُ كَالْعَدَمِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Yanis a vingt-quatre dinars et en doit dix. Un ancien associé lui en doit dix, mais il est ruiné. Yanis ne compte pas sur lui. Il retire ses dix dinars : il en reste quatorze. Il ne donne rien. Si l'associé avait été solvable, il aurait donné la zakât sur vingt-quatre dinars.",
    erreurs_frequentes: [
      "Donner la zakât comme si l'on était sûr d'être payé par un débiteur ruiné.",
      "Déclarer une somme perdue alors que le débiteur est solvable."
    ],
    termes: [
      { ar: "آبِق", translit: "âbiq", def: "Esclave en fuite." }
    ],
    quiz: [
      { q: "Un homme ruiné te doit vingt dinars. Peux-tu les mettre en face de ta dette ?", choix: ["Oui, en entier", "Oui, pour moitié", "Oui, si tu as un écrit", "Non"], bonne: 3, explication: "« فَإِنْ كَانَ عَلَى مُعْدِمٍ فَهُوَ كَالْعَدَمِ » (al-Kharashī)." },
      { q: "Pourquoi un animal échappé ne compte-t-il pas, même si l'on espère le retrouver ?", choix: ["Il ne vaut plus rien", "Il appartient à celui qui le trouve", "On n'a pas le droit de le vendre en cet état", "Il est trop vieux"], bonne: 2, explication: "« إذْ لَا يَجُوزُ بَيْعُهُ بِحَالٍ » (al-Dardīr)." },
      { q: "Qui estimait malgré tout l'esclave en fuite, en tenant compte du risque ?", choix: ["Ashhab", "Ibn al-Qāsim", "Khalīl", "Al-Dardīr"], bonne: 0, explication: "« خِلَافًا لِأَشْهَبَ أَنَّهُ يُقَوَّمُ عَلَى غَرَرِهِ » (al-Mawwāq)." },
      { q: "Mise en situation : tu as trente dinars et tu en dois quinze. On t'en doit quinze, mais ton débiteur est riche et refuse de payer, et tu n'as aucun moyen de l'y forcer. Tu n'as rien d'autre. Que donnes-tu ?", choix: ["La zakât sur trente", "Rien", "La zakât sur quinze", "La zakât sur quarante-cinq"], bonne: 1, explication: "Il reste quinze dinars, moins que le minimum : « لِعُسْرِ الْمَدِينِ أَوْ ظُلْمِهِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "330-331" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. Les pages indiquées sont celles des segments voisins.",
      "Texte : al-Dardīr (21604/483) porte « ثُمَّ أَخْرَجَ مَالًا يُجْعَلُ », « un bien que l'on met » ; lire « مَا لَا يُجْعَلُ », « ce que l'on ne met pas », comme al-Kharashī (n° 1721).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 484 (Shamela 21604, page 483) ; témoins : al-Kharashī et al-ʿAdawī (91/558) ; al-Mawwāq (21611/916) ; ʿUlaysh (21614/596)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-29e",
    kitab: "zak", bab: "01", fasl: "05", ordre: 29,
    titre: "On vient de lui effacer sa dette, ou de lui offrir de quoi la couvrir : rien n'est dû avant une année",
    titre_ar: "وَإِنْ وُهِبَ الدَّيْنُ أَوْ مَا يُجْعَلُ فِيهِ وَلَمْ يَحِلَّ حَوْلُهُ",
    objectif: "Savoir quand reprend l'année de zakât après la fin d'une dette.",
    matn: "وَإِنْ وُهِبَ الدَّيْنُ أَوْ مَا يُجْعَلُ فِيهِ وَلَمْ يَحِلَّ حَوْلُهُ",
    regle_pratique: "Ta dette couvrait tout ton argent, et ton créancier vient de te l'effacer. Tu ne dois rien aujourd'hui. Compte une année à partir de ce cadeau. De même si l'on t'offre un objet qui suffit à couvrir ta dette.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien n'est dû avant la fin d'une année."
    },
    explication: "Hier encore, tu avais cent dinars et tu en devais cent. Tu n'étais pas riche : chaque pièce était promise à un autre. Aujourd'hui, ton créancier te dit : « Garde tout, je te fais cadeau de ta dette. » Tes cent dinars deviennent vraiment les tiens, mais à partir d'aujourd'hui seulement. C'est comme si tu venais de les recevoir. L'année commence donc maintenant, même si les pièces dorment chez toi depuis longtemps. Et si, au lieu d'effacer la dette, on t'offre un objet qui la couvre ? Même réponse : cet objet n'est pas encore resté une année chez toi (fiche 29c). Ashhab, lui, faisait payer tout de suite dans ce second cas.",
    aqwal: [
      { auteur: "Ibn al-Qāsim", avis: "L'objet offert ne couvre la dette qu'après une année : pas de zakât maintenant.", statut: "mashhur" },
      { auteur: "Ashhab", avis: "On donne la zakât dès maintenant.", statut: "qawl" },
      { auteur: "Mālik, al-Mudawwana", avis: "La dette offerte : rien n'est dû, ni par celui qui l'efface ni par celui qui la devait, avant une année chez ce dernier.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا بُدَّ مِنْ اسْتِقْبَالِ حَوْلٍ مِنْ يَوْمِ الْهِبَةِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Saḥnūn précise : cela vaut pour celui qui n'a rien d'autre. S'il avait de quoi couvrir la dette, il devait déjà la zakât, que la dette soit effacée ou non (al-Mawwāq)."
    ],
    exemple: "Le premier mars, Idris a trente dinars et doit trente dinars à son oncle. Il n'a rien d'autre. Ce jour-là, son oncle lui efface la dette. L'année de ses trente dinars se terminait le deux mars : il ne donne rien à cette date. Il compte une année lunaire à partir du premier mars.",
    erreurs_frequentes: [
      "Donner la zakât le jour où la dette est effacée, en croyant que l'année était déjà passée.",
      "Oublier de noter la nouvelle date de départ."
    ],
    termes: [
      { ar: "هِبَة", translit: "hiba", def: "Don : remettre une chose à quelqu'un sans contrepartie." }
    ],
    quiz: [
      { q: "Ta dette couvrait tout ton or. On te l'efface aujourd'hui. Quand donneras-tu la zakât sur cet or ?", choix: ["Dans une année", "Aujourd'hui", "Jamais", "Dans un mois"], bonne: 0, explication: "« فَلَا بُدَّ مِنْ اسْتِقْبَالِ حَوْلٍ مِنْ يَوْمِ الْهِبَةِ » (al-Dardīr)." },
      { q: "Pourquoi l'année recommence-t-elle ?", choix: ["Le créancier l'a demandé", "L'or a changé de forme", "La dette n'existait pas", "C'est comme si tu recevais cet or aujourd'hui"], bonne: 3, explication: "« لِأَنَّ هِبَةَ الدَّيْنِ مُنْشِئٌ لِمِلْكِ النِّصَابِ » (al-Dardīr)." },
      { q: "On t'offre un objet qui vaut le montant de ta dette, un mois avant la fin de l'année. Que dit Ibn al-Qāsim ?", choix: ["Tu donnes aussitôt", "Tu ne donnes pas encore", "Tu donnes la moitié", "Tu dois vendre l'objet"], bonne: 1, explication: "« لَا يُزَكِّي حَتَّى يَكُونَ الْعَرْضُ عِنْدَهُ مِنْ أَوَّلِ الْحَوْلِ » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Mise en situation : tu as cent dinars et tu en dois cent. Tu possèdes depuis des années un terrain qui vaut plus que cette dette. On te l'efface. Que dis-tu de la zakât de cette année ?", choix: ["Elle est annulée par le cadeau", "Elle commence aujourd'hui", "Elle était déjà due, car le terrain couvrait la dette", "Le créancier la paie"], bonne: 2, explication: "« فَإِنْ كَانَ لَهُ مَالٌ أَوْ عَرْضٌ سِوَاهُ فَعَلَيْهِ زَكَاتُهُ، وُهِبَ لَهُ أَمْ لَا » (Saḥnūn, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "330-331" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. Les pages indiquées sont celles des segments voisins.",
      "Les textes visent une dette qui effaçait toute la zakât. Ils ne traitent pas ici le cas d'une dette qui n'en effaçait qu'une partie.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 484 (Shamela 21604, page 483) ; témoins : al-Kharashī et al-ʿAdawī (91/558–559) ; al-Mawwāq (21611/916) ; ʿUlaysh (21614/596–597)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-290 */
  /* Unité 291 — zak-01-05-30 à -33c : le salarié payé d'avance, deux sommes et une dette, les biens d'un waqf */
  {
    id: "zak-01-05-30",
    kitab: "zak", bab: "01", fasl: "05", ordre: 30,
    titre: "Un salarié payé d'avance pour trois ans : rien n'est dû à la fin de la première année",
    titre_ar: "أَوْ مَرَّ لِكَمُؤَجِّرِ نَفْسِهِ بِسِتِّينَ دِينَارًا ثَلَاثَ سِنِينَ حَوْلٌ فَلَا زَكَاةَ",
    objectif: "Savoir quand commence l'année de zakât d'un salaire reçu d'avance.",
    matn: "أَوْ مَرَّ لِكَمُؤَجِّرِ نَفْسِهِ بِسِتِّينَ دِينَارًا ثَلَاثَ سِنِينَ حَوْلٌ فَلَا زَكَاةَ",
    regle_pratique: "Tu as reçu d'avance le salaire de plusieurs années de travail, et tu n'as rien d'autre. Ce salaire devient le tien au fur et à mesure que tu travailles. La part de la première année n'est à toi qu'à la fin de cette année : tu donneras la zakât dessus un an plus tard.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien n'est dû à la fin de la première année."
    },
    explication: "On t'engage pour trois ans et l'on te verse tout de suite soixante dinars, vingt par année. L'argent est chez toi. Est-il à toi ? Pas encore. Si tu arrêtais demain, il faudrait le rendre. Al-Dasūqī le compare à un dépôt : tu le gardes, mais tu ne le gagnes qu'en travaillant. À la fin de la première année, vingt dinars deviennent vraiment les tiens. Leur année de zakât commence ce jour-là. À la fin de la deuxième année, tu donnes sur ces vingt dinars. À la fin de la troisième, sur quarante. À la fin de la quatrième, sur les soixante. Chaque fois, tu retires ce que la zakât a déjà pris.",
    aqwal: [
      { auteur: "Khalīl ; Ibn Rushd le rattache à Mālik dans la Mudawwana", avis: "Rien à la fin de la première année.", statut: "mashhur" },
      { auteur: "Un avis de Mālik (par al-ʿAdawī et al-Dasūqī)", avis: "On donne sur vingt dinars dès la fin de la première année.", statut: "qawl" },
      { auteur: "Ibn al-Mawwāz (par al-Mawwāq)", avis: "On donne sur trente-neuf dinars et demi à la fin de la première année.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَمَا مَشَى عَلَيْهِ الْمُصَنِّفُ فِي الْأَخِيرِ هُوَ الْمُعْتَمَدُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb explique le mot « soi-même » : celui qui loue sa bête garde un bien à mettre en face de ce qu'il doit encore, et le calcul change (fiche 29c)."
    ],
    divergences: [
      "Al-Mawwāq penchait d'abord pour donner dès la première année, et al-Ujhūrī l'a suivi. Il dit ensuite avoir découvert un texte d'Ibn Rushd en faveur de Khalīl. Ar-Rammāṣī conclut de même."
    ],
    exemple: "Mourad signe pour trois ans et reçoit soixante dinars d'avance. Il les garde. Fin de la première année : rien. Fin de la deuxième : la zakât sur vingt dinars, soit un demi-dinar. Fin de la troisième : la zakât sur quarante, moins le demi-dinar déjà donné.",
    erreurs_frequentes: [
      "Donner la zakât sur toute la somme dès la première année.",
      "Oublier la part de chaque année une fois qu'elle a passé un an chez soi.",
      "Appliquer cette règle à un salaire versé après le travail : il est à toi le jour où tu le reçois."
    ],
    termes: [
      { ar: "إِجَارَة", translit: "ijâra", def: "Louage de services : contrat par lequel on engage quelqu'un pour un travail contre un salaire." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "Tu as reçu soixante dinars d'avance pour trois ans de travail. Que donnes-tu à la fin de la première année ?", choix: ["La zakât sur soixante", "Rien", "La zakât sur quarante", "La zakât sur vingt"], bonne: 1, explication: "« فَإِنَّهُ لَا زَكَاةَ عَلَيْهِ فِي شَيْءٍ مِنْ السِّتِّينَ دِينَارًا » (al-Kharashī)." },
      { q: "À quoi al-Dasūqī compare-t-il l'argent pas encore gagné ?", choix: ["À un cadeau", "À un butin", "À un héritage", "À un dépôt"], bonne: 3, explication: "« لِأَنَّهَا كَانَتْ عِنْدَهُ بِمَثَابَةِ الْوَدِيعَةِ » (al-Dasūqī)." },
      { q: "À la fin de la deuxième année, sur combien donnes-tu ?", choix: ["Vingt dinars", "Soixante dinars", "Quarante dinars", "Rien"], bonne: 0, explication: "« فَإِذَا مَرَّ الْحَوْلُ الثَّانِي زَكَّى عِشْرِينَ » (al-Dardīr)." },
      { q: "Mise en situation : on te verse d'avance quatre-vingts dinars pour deux ans de travail, quarante par année. Un an passe. Quand donneras-tu la zakât sur les quarante premiers ?", choix: ["Aujourd'hui", "Jamais", "Dans un an", "Dans trois ans"], bonne: 2, explication: "Ils ne sont à toi que depuis aujourd'hui : « لَمْ يَتَحَقَّقْ مِلْكُهُ لَهَا إلَّا الْآنَ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "331" },
    alertes: [
      "Le « ص » de Mawāhib porte « أَوْ لِكَمُؤَجِّرٍ نَفْسِهِ » ; le titre arabe suit al-Dardīr (n° 1664).",
      "Texte : al-Dardīr (21604/484) porte « لِمَا رَجَّحَهُ عَلَى الْأُجْهُورِيِّ » ; lire « عَلِيٌّ الْأُجْهُورِيُّ », nom du savant, comme le montre l'abréviation « عج » d'al-Dasūqī (n° 1722).",
      "Texte : al-Kharashī (91/559) porte « فَإِنْ بَقِيَ مِنْ السِّتِّينَ » ; lire « فَإِنَّ مَا بَقِيَ », « ce qui reste » (n° 1723).",
      "Texte : al-Mawwāq (21611/916) porte « إلَى أَنْ يُزَكِّيَ جَمِيعَ السِّنِينَ », « toutes les années » ; lire « السِّتِّينَ », « les soixante ». Lecture proposée d'après le sens (n° 1724).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 484–485 (Shamela 21604, pages 483–484) ; témoins : al-Kharashī et al-ʿAdawī (91/559) ; al-Mawwāq (21611/916–917) ; ʿUlaysh (21614/597)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-30b",
    kitab: "zak", bab: "01", fasl: "05", ordre: 30,
    titre: "Cent dinars de dette et deux fois cent dinars, à des dates différentes : on paie sur les premiers",
    titre_ar: "أَوْ مَدِينِ مِائَةٍ لَهُ مِائَةٌ مُحَرَّمِيَّةٌ وَمِائَةٌ رَجَبِيَّةٌ يُزَكِّي الْأُولَى",
    objectif: "Savoir placer une dette quand on a deux sommes dont l'année finit à des dates différentes.",
    matn: "أَوْ مَدِينِ مِائَةٍ لَهُ مِائَةٌ مُحَرَّمِيَّةٌ وَمِائَةٌ رَجَبِيَّةٌ يُزَكِّي الْأُولَى",
    regle_pratique: "Tu as deux sommes, reçues à des mois différents, et une dette égale à l'une d'elles. Mets la seconde somme en face de la dette, et donne la zakât sur la première quand son année se termine. Quand vient la date de la seconde, tu ne donnes rien dessus.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Tu as deux cents dinars et tu en dois cent. Au total, cent dinars sont libres. Mais lesquels ? La question compte, car les cent premiers ont leur date en mouḥarram, et les cent autres en rajab, six mois plus tard. Khalīl répond : la première date arrive, tu paies sur la première somme. L'autre est mise de côté pour ton créancier. C'est comme si tu l'avais déjà remboursé avec elle. En rajab, cette somme est donc prise par la dette, et tu ne donnes rien. Dans le livre d'Ibn Ḥabīb, on lit un autre calcul : à chaque date, on place la dette sur l'autre somme, et l'on paie deux fois.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, selon Abū Muḥammad", avis: "On donne sur la première somme seulement.", statut: "mashhur" },
      { auteur: "Livre d'Ibn Ḥabīb (par al-Mawwāq)", avis: "On donne sur chaque somme à sa date.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَيَجْعَلُ الرَّجَبِيَّةَ فِي مُقَابَلَةِ الدَّيْنِ عَلَى الْمَشْهُورِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "La seconde somme n'a pas encore passé une année, et elle couvre pourtant la dette. Al-Kharashī y voit un avis répandu bâti sur un avis faible. Al-ʿAdawī répond que la condition d'une année ne vise que les objets (fiche 29c)."
    ],
    exemple: "Leïla a reçu cent dinars en mouḥarram et cent autres en rajab. Elle doit cent dinars. En mouḥarram suivant, elle place la dette sur les cent dinars de rajab et donne deux dinars et demi pour les cent premiers. En rajab, elle ne donne rien : cette somme est prise par la dette.",
    erreurs_frequentes: [
      "Ne rien donner du tout parce que l'on a une dette.",
      "Donner sur les deux sommes, alors que la dette en prend une."
    ],
    termes: [
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." },
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." }
    ],
    quiz: [
      { q: "Tu as cent dinars de mouḥarram, cent de rajab, et cent de dette. Sur quelle somme donnes-tu ?", choix: ["Celle de mouḥarram", "Celle de rajab", "Les deux", "Aucune"], bonne: 0, explication: "« وَزَكَّى الْمِائَةَ الْأُولَى فَقَطْ وَهِيَ الْمَحْرَمِيَّةُ » (al-Kharashī)." },
      { q: "Que devient la somme de rajab dans ce calcul ?", choix: ["Elle est donnée aux pauvres", "Elle est ajoutée à la première", "Elle est placée en face de la dette", "Elle commence une nouvelle année"], bonne: 2, explication: "« جَعَلَ الثَّانِيَةَ فِي دَيْنِهِ وَزَكَّى الْأُولَى » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Pourquoi ne donne-t-on rien en rajab ?", choix: ["Rajab est un mois sacré", "La somme est trop petite", "On a déjà trop donné", "C'est comme si l'on avait remboursé la dette avec cette somme"], bonne: 3, explication: "« فَكَأَنَّهُ قَضَاهَا فَلَمْ يَجِبْ عَلَيْهِ زَكَاتُهَا » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "Mise en situation : tu as quarante dinars dont l'année finit en mars et quarante dont l'année finit en août. Tu dois quarante dinars, et tu n'as rien d'autre. Que donnes-tu en mars ?", choix: ["Rien", "La zakât sur quarante", "La zakât sur quatre-vingts", "La zakât sur vingt"], bonne: 1, explication: "La somme d'août couvre la dette ; celle de mars est libre : « يُزَكِّي الْأُولَى » (Khalīl)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "331" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. La page indiquée est celle des segments voisins.",
      "Les éditions lues vocalisent « مَحْرَمِيَّةٌ » ; le titre arabe porte « مُحَرَّمِيَّةٌ », du mois de mouḥarram (n° 1665). Al-Kharashī, al-Mawwāq commencent par « وَمَدِينِ », et al-Dardīr par « أَوْ مَدِينِ ».",
      "Dans l'exercice, les mois de mars et d'août servent de repères ; l'année de la zakât est lunaire.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 485 (Shamela 21604, page 484) ; témoins : al-Kharashī et al-ʿAdawī (91/559) ; al-Mawwāq (21611/917) ; ʿUlaysh (21614/597)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-31",
    kitab: "zak", bab: "01", fasl: "05", ordre: 31,
    titre: "L'argent immobilisé en waqf pour être prêté est soumis à la zakât",
    titre_ar: "وَزُكِّيَتْ عَيْنٌ وُقِفَتْ لِلسَّلَفِ",
    objectif: "Savoir si l'argent d'une caisse de prêt, immobilisé pour toujours, est soumis à la zakât.",
    matn: "وَزُكِّيَتْ عَيْنٌ وُقِفَتْ لِلسَّلَفِ",
    regle_pratique: "Quelqu'un a immobilisé de l'or ou de l'argent pour qu'on le prête à ceux qui en ont besoin. La zakât reste due chaque année sur ce qui dort dans la caisse, si le minimum est atteint. Le fondateur ou l'administrateur la prend sur cet argent.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Voici une belle idée ancienne : un وَقْف (waqf) d'argent. Un homme met cent dinars dans une caisse. Le voisin en difficulté emprunte, puis rend, et un autre emprunte à son tour. Cet argent sert au bien. Est-il pour autant dispensé de zakât ? Non, car il est toujours considéré comme appartenant au fondateur. Tant que personne n'emprunte, on donne la zakât chaque année. Si quelqu'un emprunte et garde l'argent plusieurs années, on suit la règle des prêts : on donne une seule fois, au retour de l'argent. L'emprunteur, lui, donne la zakât sur ce qu'il a en main, si d'autres biens couvrent sa dette.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana", avis: "Cent dinars immobilisés pour être prêtés sont soumis à la zakât.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "La somme prêtée ne donne lieu à la zakât qu'à son retour, pour une seule année.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (وَزُكِّيَتْ) وُجُوبًا (عَيْنُ) ذَهَبٍ أَوْ فِضَّةٍ (وُقِفَتْ لِلسَّلَفِ) » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb : peu importe que l'argent soit destiné à des personnes nommées ou non.",
      "Une somme confiée à quelqu'un pour acheter un bien à immobiliser : si l'année passe avant l'achat, la zakât est due (al-Ḥaṭṭāb, d'après an-Nawādir)."
    ],
    divergences: [
      "Certains n'admettent pas que l'on immobilise de l'argent. L'avis retenu l'admet, pour le prêt (al-Dasūqī).",
      "De l'argent réservé pour être distribué aux pauvres, et non prêté, n'est pas soumis à la zakât (al-Mudawwana, par al-Kharashī)."
    ],
    exemple: "Une caisse de cent dinars a été créée pour prêter aux habitants d'un village. Personne n'emprunte pendant un an : l'administrateur donne deux dinars et demi, pris dans la caisse. Puis tout est prêté pendant trois ans. Au retour de l'argent, il donne la zakât d'une seule année.",
    erreurs_frequentes: [
      "Croire qu'un argent réservé au bien échappe toujours à la zakât.",
      "Donner pour chaque année où l'argent était prêté.",
      "Confondre avec l'argent laissé pour être distribué (fiche zak-01-03-14)."
    ],
    termes: [
      { ar: "وَقْف", translit: "waqf", def: "Bien de mainmorte : bien immobilisé dont le revenu est affecté à une destination fixée par le fondateur." },
      { ar: "نَاظِر", translit: "nâzir", def: "Administrateur d'un waqf : celui qui en a la charge et veille sur son usage." }
    ],
    quiz: [
      { q: "La somme immobilisée est restée trois ans chez un emprunteur. À son retour, pour combien d'années donne-t-on ?", choix: ["Trois", "Aucune", "Deux", "Une seule"], bonne: 3, explication: "« زُكِّيَتْ بَعْدَ قَبْضِهَا مِنْهُ لِعَامٍ وَاحِدٍ وَلَوْ أَقَامَتْ أَعْوَامًا » (al-Dardīr)." },
      { q: "Pourquoi cet argent reste-t-il soumis à la zakât ?", choix: ["L'immobiliser ne supprime pas sa zakât", "Il rapporte un bénéfice", "Il appartient à l'État", "Les pauvres le réclament"], bonne: 0, explication: "« إذْ وَقْفُهَا لَا يُسْقِطُ زَكَاتَهَا » (al-Dardīr)." },
      { q: "Où l'administrateur prend-il cette zakât ?", choix: ["Sur son salaire", "Sur l'argent de la caisse", "Chez les emprunteurs", "Chez les voisins"], bonne: 1, explication: "« وَقَوْلُهُ: وَزُكِّيَتْ عَيْنٌ أَيْ زُكِّيَتْ مِنْهَا » (al-Kharashī)." },
      { q: "Mise en situation : tu administres une caisse de quarante dinars, immobilisés pour être prêtés. Personne n'a emprunté depuis un an. Que fais-tu ?", choix: ["Rien : c'est une œuvre de bien", "Tu paies de ta poche", "Tu donnes un dinar, pris dans la caisse", "Tu distribues les quarante dinars"], bonne: 2, explication: "« وَتُزَكَّى حَيْثُ لَمْ يَتَسَلَّفْهَا أَحَدٌ وَمَرَّ لَهَا حَوْلٌ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "331-332" },
    alertes: [
      "Texte : al-Dasūqī (21604/484) explique « مَا لَمْ يُوقَفْ » par « أَيْ مِنْ مَالِ الْوَقْفِ » ; lire « الْوَاقِفِ », « des biens du fondateur », comme ʿUlaysh dit ailleurs « مِنْ مَالِ الْوَاقِفِ » (n° 1725).",
      "Les textes parlent d'un waqf fondé par une personne. Ils ne disent rien des caisses d'associations d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 485 (Shamela 21604, page 484) ; témoins : al-Kharashī et al-ʿAdawī (91/559) ; al-Mawwāq (21611/917–918) ; ʿUlaysh (21614/597–598)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-32",
    kitab: "zak", bab: "01", fasl: "05", ordre: 32,
    titre: "De même pour les cultures et les bêtes d'une fondation, ou les petits de ces bêtes",
    titre_ar: "كَنَبَاتٍ وَحَيَوَانٍ أَوْ نَسْلِهِ",
    objectif: "Savoir quels biens d'un waqf restent soumis à la zakât.",
    matn: "كَنَبَاتٍ وَحَيَوَانٍ أَوْ نَسْلِهِ",
    regle_pratique: "Des palmiers, un champ ou un troupeau ont été immobilisés au profit d'autres personnes. La zakât reste due sur la récolte et sur le troupeau, si le minimum est atteint.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "La règle de l'argent s'étend ici à ce qui pousse et à ce qui vit. Pour les plantes, il s'agit d'un verger dont on distribue les fruits, ou de grain que l'on sème chaque année : on garde la semence et l'on distribue le reste. Pour les bêtes, on pense à un troupeau dont on donne le lait et la laine, ou qui porte des charges. Les petits suivent leurs mères, même si le fondateur n'en a rien dit. Dans tous ces cas, le bien est toujours compté comme celui du fondateur. S'il manque un peu pour atteindre le minimum, on ajoute ses autres récoltes ou ses autres bêtes.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana", avis: "La zakât est due sur les vergers immobilisés, et sur les chameaux réservés pour porter des charges.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Sans divergence : pour les bêtes réservées à leur produit, elle est due chaque année, que les bénéficiaires soient nommés ou non.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَيُزَكَّى الْحَبُّ وَالثَّمَرُ إنْ كَانَ فِيهِ نِصَابٌ وَلَوْ بِالضَّمِّ لِحَبِّ الْوَاقِفِ إنْ وُجِدَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb : les loyers de maisons immobilisées ne sont pas soumis à la zakât quand on les touche. Il en va comme de tout loyer : il faut qu'ils restent une année chez leur propriétaire.",
      "Si les bêtes elles-mêmes doivent être distribuées, la règle est autre : voir la fiche zak-01-03-14 (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Du grain immobilisé pour être prêté, et non semé, n'est pas soumis à la zakât (al-Dasūqī, d'après al-ʿAdawī)."
    ],
    exemple: "Hadj Salah a immobilisé une palmeraie au profit des pauvres du village. Cette année, elle donne huit wasq de dattes, plus que le minimum de cinq. L'administrateur retire d'abord la zakât de cette récolte. Il distribue ensuite le reste.",
    erreurs_frequentes: [
      "Croire que le don d'une récolte aux pauvres remplace sa zakât.",
      "Compter à part les petits d'un troupeau immobilisé."
    ],
    termes: [
      { ar: "وَقْف", translit: "waqf", def: "Bien de mainmorte : bien immobilisé dont le revenu est affecté à une destination fixée par le fondateur." },
      { ar: "وَاقِف", translit: "wâqif", def: "Fondateur d'un waqf : celui qui immobilise un bien et en fixe la destination." },
      { ar: "وَسْق", translit: "wasq", def: "Mesure de volume : soixante sâʿ. Cinq wasq font le minimum des récoltes." }
    ],
    quiz: [
      { q: "Un verger immobilisé pour les pauvres donne huit wasq de dattes. La zakât est-elle due ?", choix: ["Non, les pauvres reçoivent tout", "Oui", "Seulement sur trois wasq", "Seulement si on vend les dattes"], bonne: 1, explication: "« تُؤَدَّى الزَّكَاةُ عَلَى الْحَوَائِطِ الْمُحْبَسَةِ » (Mālik, par al-Mawwāq)." },
      { q: "Le fondateur n'a rien dit des petits du troupeau. Que deviennent-ils ?", choix: ["Ils suivent leurs mères", "Ils sont vendus", "Ils reviennent aux héritiers", "Ils ne comptent jamais"], bonne: 0, explication: "« وَنَسْلُهُ تَبَعٌ لَهُ وَلَوْ سَكَتَ عَنْهُ » (al-Dardīr)." },
      { q: "La récolte immobilisée n'atteint pas le minimum. Que regarde-t-on ?", choix: ["La récolte de l'an passé", "Celle du voisin", "Le prix du marché", "Les autres récoltes du fondateur"], bonne: 3, explication: "« ضَمَّهُ الْوَاقِفُ لِمَا يُكْمِلُهُ إنْ كَانَ عِنْدَهُ مَا يُكْمِلُهُ » (al-Kharashī)." },
      { q: "Mise en situation : une maison a été immobilisée au profit d'une école. Le loyer du mois vient d'être versé. Faut-il en donner la zakât aussitôt ?", choix: ["Oui, le dixième", "Oui, le quarantième", "Non", "Oui, la moitié du dixième"], bonne: 2, explication: "« إذَا وُقِفَتْ الدُّورُ فَلَا تَجِبُ الزَّكَاةُ فِي غَلَّاتِهَا » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "332" },
    alertes: [
      "Texte : al-Dasūqī (21604/485) porte « فِي نَقْلٍ مِنْ الْأَنْقَالِ التَّفْرِقَةُ فِيهِ », « la distinction y est faite » ; la suite montre qu'il faut lire « لَا تَفْرِقَةَ فِيهِ », « sans distinction » (n° 1726).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 485–486 (Shamela 21604, pages 484–485) ; témoins : al-Kharashī et al-ʿAdawī (91/560) ; al-Mawwāq (21611/917–918) ; ʿUlaysh (21614/598)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-33",
    kitab: "zak", bab: "01", fasl: "05", ordre: 33,
    titre: "Au profit de mosquées ou de gens non nommés, ou même de personnes nommées, si le fondateur s'en occupe",
    titre_ar: "عَلَى مَسَاجِدَ أَوْ غَيْرِ مُعَيَّنِينَ كَعَلَيْهِمْ إنْ تَوَلَّى الْمَالِكُ تَفْرِقَتَهُ",
    objectif: "Savoir si l'on compte la récolte entière ou la part de chaque bénéficiaire.",
    matn: "عَلَى مَسَاجِدَ أَوْ غَيْرِ مُعَيَّنِينَ كَعَلَيْهِمْ إنْ تَوَلَّى الْمَالِكُ تَفْرِقَتَهُ",
    regle_pratique: "La récolte d'un waqf va à des mosquées, ou à des gens que l'on n'a pas nommés, comme les pauvres. On regarde la récolte entière : si elle atteint le minimum, la zakât est due, même si chacun n'en reçoit qu'un peu.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Dix mosquées se partagent dix wasq de dattes. Chacune en reçoit un seul, bien moins que le minimum de cinq. Faut-il donner ? Oui, car on ne regarde pas les parts, mais l'arbre et son fondateur. Ibn Rushd dit que l'école ne diverge pas quand les bénéficiaires sont des gens non nommés, comme les pauvres ou une tribu. Khalīl ajoute un troisième cas : des personnes nommées, « Zayd et ʿAmr », si le fondateur arrose, soigne et partage lui-même. Il garde la main sur tout. C'est donc encore sa récolte que l'on compte. La suite du texte traite le cas où ce sont eux qui s'en occupent (fiche 33b).",
    aqwal: [
      { auteur: "Ibn Rushd et ar-Rajrājī, pour les gens non nommés", avis: "Sans divergence, on compte la récolte entière au nom du fondateur.", statut: "non_precise" },
      { auteur: "At-Tūnisī, pour les mosquées", avis: "De même ; c'est la voie de Khalīl.", statut: "non_precise" },
      { auteur: "Al-Lakhmī et ʿAbd al-Ḥaqq, pour les mosquées", avis: "Pas de zakât : une mosquée n'a pas d'obligation religieuse, et un mort ne possède plus.", statut: "qawl" },
      { auteur: "Abū Ḥafṣ, pour les mosquées", avis: "On additionne même ce que plusieurs fondateurs ont donné à la même mosquée.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَالزَّكَاةُ فِي جُمْلَتِهِ عَلَى مِلْكِ الْوَاقِفِ إنْ بَلَغَ نِصَابًا » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb : ces distinctions valent si le bien a été remis aux bénéficiaires. S'il ne l'a pas été, il compte simplement parmi les biens du fondateur.",
      "On n'ajoute les autres récoltes du fondateur que s'il est encore en vie quand les arbres donnent (al-Ḥaṭṭāb, d'après Ibn Rushd)."
    ],
    divergences: [
      "Plusieurs personnes ont donné chacune quelques palmiers à la même mosquée. Abū ʿImrān : on compte à part ce que chacun a donné. Abū Ḥafṣ et Ibn al-ʿAṭṭār : on additionne tout (al-Ḥaṭṭāb)."
    ],
    exemple: "Une oliveraie a été immobilisée au profit de six mosquées. La récolte est de sept wasq. Chaque mosquée en reçoit à peine plus d'un. L'administrateur donne la zakât sur les sept wasq, avant de faire les parts.",
    erreurs_frequentes: [
      "Diviser la récolte d'abord, puis conclure que chaque part est trop petite.",
      "Penser que ce qui va à une mosquée échappe à la zakât selon tous."
    ],
    termes: [
      { ar: "وَاقِف", translit: "wâqif", def: "Fondateur d'un waqf : celui qui immobilise un bien et en fixe la destination." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Dix wasq vont à dix mosquées, un wasq pour chacune. Que dit Khalīl ?", choix: ["La zakât est due sur les dix wasq", "Rien n'est dû", "Elle est due sur cinq wasq", "Chaque mosquée décide"], bonne: 0, explication: "« وَإِنْ لَمْ يَنُبْ كُلَّ مِسْكِينٍ، أَوْ مَسْجِدٍ إلَّا وَسْقٌ وَاحِدٌ » (al-Kharashī)." },
      { q: "Les bénéficiaires sont nommés, et le fondateur arrose, soigne et partage lui-même. Que compte-t-on ?", choix: ["La part de chacun", "La récolte entière", "La moitié", "La part du plus riche"], bonne: 1, explication: "« فَيُزَكِّي الْجُمْلَةَ إنْ كَانَ فِيهِ نِصَابٌ » (al-Dardīr)." },
      { q: "Lequel de ces groupes est « non nommé » ?", choix: ["Zayd et ʿAmr", "Mes deux voisins, Ali et Omar", "Les pauvres", "Ma sœur Zaynab"], bonne: 2, explication: "« (غَيْرِ مُعَيَّنِينَ) كَالْفُقَرَاءِ » (al-Dardīr)." },
      { q: "Mise en situation : tu administres un champ immobilisé pour les pauvres. Il donne six wasq de blé, et cent familles attendent leur part. Que fais-tu d'abord ?", choix: ["Tu partages tout", "Tu vends tout", "Tu attends un an", "Tu retires la zakât des six wasq"], bonne: 3, explication: "« زَكَّاهُ الْوَاقِفُ أَوْ النَّاظِرُ قَبْلَ قَسْمِهِ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "332-334" },
    alertes: [
      "Al-Ḥaṭṭāb rapporte la phrase de Khalīl aux plantes seulement ; al-Dardīr et al-Kharashī l'étendent aux petits d'un troupeau. Tous écartent les bêtes réservées à leur lait ou à leur laine (fiche 32).",
      "Texte : Mawāhib (569/884) annonce une réponse d'« أَبُو عُمَرَ », puis la cite sous le nom d'« أَبُو عِمْرَانَ ». La fiche suit le second nom, celui de la citation (n° 1727).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 485–486 (Shamela 21604, pages 484–485) ; témoins : al-Kharashī et al-ʿAdawī (91/560–561) ; al-Mawwāq (21611/918–919) ; ʿUlaysh (21614/598–599)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-33b",
    kitab: "zak", bab: "01", fasl: "05", ordre: 33,
    titre: "Sinon, seulement si la part de chacun atteint le minimum, selon Khalīl",
    titre_ar: "وَإِلَّا إنْ حَصَلَ لِكُلٍّ نِصَابٌ",
    objectif: "Connaître la règle retenue quand des personnes nommées s'occupent elles-mêmes du waqf.",
    matn: "وَإِلَّا إنْ حَصَلَ لِكُلٍّ نِصَابٌ",
    regle_pratique: "Un verger a été immobilisé au profit de personnes nommées, qui l'entretiennent elles-mêmes. L'avis retenu compte quand même la récolte entière : si elle atteint le minimum, la zakât est due. Khalīl, lui, regardait la part de chacun.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Quatre frères reçoivent un verger en waqf. Ils l'arrosent, le taillent et se partagent les fruits. Pour Khalīl, ils ressemblent à des associés. Chacun regarde sa part : s'il a le minimum, il donne ; sinon, il ne donne rien. Le raisonnement se tient. Pourtant, al-Dardīr le dit faible, et ʿUlaysh et al-ʿAdawī aussi. La règle de l'école est plus simple : tout waqf de ce genre se compte en entier, comme si les fruits étaient encore au fondateur, quels que soient les bénéficiaires et ceux qui travaillent. Khalīl a suivi ici Ibn al-Ḥājib, qui disait cet avis répandu. Dans un autre livre, il avoue n'avoir trouvé personne d'autre qui le dise répandu.",
    aqwal: [
      { auteur: "Khalīl, d'après Ibn al-Mawwāz et Ashhab", avis: "On compte la part de chacun, si ce sont eux qui s'occupent du verger. Ibn al-Ḥājib dit cet avis répandu ; al-Dardīr le dit faible.", statut: "qawl" },
      { auteur: "Ibn al-Qāsim dans la Mudawwana, Saḥnūn, les Médinois", avis: "On compte la récolte entière.", statut: "rajih" }
    ],
    muatamad: "Confirmé, contre la lettre de Khalīl : « ثُمَّ مَا ذَكَرَهُ الْمُصَنِّفُ مِنْ التَّفْصِيلِ ضَعِيفٌ وَالْمَذْهَبُ أَنَّ النَّبَاتَ وَالنَّسْلَ كَالْحَيَوَانِ تُزَكَّى جُمْلَتُهُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb recense trois avis : au nom des bénéficiaires, au nom du fondateur, et pas de zakât si les bénéficiaires ont eux-mêmes droit à la zakât.",
      "Selon l'avis de Khalīl, celui dont la part est trop petite y ajoute les fruits de son propre verger, s'il en a un (al-Ḥaṭṭāb, d'après ar-Rajrājī)."
    ],
    divergences: [
      "Khalīl compte la part de chacun ; al-Dardīr, al-ʿAdawī et ʿUlaysh retiennent la récolte entière."
    ],
    exemple: "Quatre sœurs entretiennent un verger immobilisé à leur profit. Il donne douze wasq de dattes, trois pour chacune. Selon Khalīl, aucune ne donne, car trois est moins que cinq. Selon l'avis retenu, la zakât est due sur les douze wasq, avant le partage.",
    erreurs_frequentes: [
      "S'arrêter à la phrase de Khalīl, que les commentateurs disent faible.",
      "Appliquer cette règle à de simples associés : eux possèdent leur part ; ici, les arbres restent comptés au fondateur."
    ],
    termes: [
      { ar: "وَقْف", translit: "waqf", def: "Bien de mainmorte : bien immobilisé dont le revenu est affecté à une destination fixée par le fondateur." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Trois cousins nommés entretiennent un verger en waqf. Il donne neuf wasq. Selon l'avis retenu, que fait-on ?", choix: ["Rien : trois wasq chacun", "Seul l'aîné donne", "On donne la zakât sur les neuf wasq", "On attend l'an prochain"], bonne: 2, explication: "« تُزَكَّى جُمْلَتُهُ عَلَى مِلْكِ الْوَاقِفِ إنْ بَلَغَ نِصَابًا » (al-Dardīr)." },
      { q: "Que disait Khalīl dans ce cas ?", choix: ["On ne donne jamais", "On donne sur le tout", "On donne le double", "Chacun regarde sa propre part"], bonne: 3, explication: "« فَمَنْ حَصَلَ لَهُ نِصَابٌ زَكَّاهُ وَإِلَّا فَلَا » (al-Kharashī)." },
      { q: "Comment al-Dardīr juge-t-il cette distinction de Khalīl ?", choix: ["Unanime", "Faible", "Obligatoire", "Inconnue"], bonne: 1, explication: "« مَا ذَكَرَهُ الْمُصَنِّفُ مِنْ التَّفْصِيلِ ضَعِيفٌ » (al-Dardīr)." },
      { q: "Mise en situation : deux amis reçoivent un champ en waqf et le cultivent. Il donne quatre wasq en tout. Le fondateur n'a aucune autre récolte. Que doit-on, selon l'avis retenu ?", choix: ["Rien : le total est sous le minimum", "La zakât sur quatre wasq", "La zakât sur deux wasq", "La zakât sur cinq wasq"], bonne: 0, explication: "Le minimum est de cinq wasq : « إذَا أَخْرَجَ مِنْ الْجَمِيعِ خَمْسَةَ أَوْسُقٍ فَفِيهَا الزَّكَاةُ » (Saḥnūn, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "332-333" },
    alertes: [
      "La règle pratique suit l'avis retenu (al-Dardīr), et non la lettre de Khalīl.",
      "L'avis de Khalīl est rattaché à Ibn al-Mawwāz par al-Lakhmī, à Ibn al-Qāsim par Ibn Shās, à Ashhab par ar-Rajrājī.",
      "Texte : Mawāhib (569/883), citant Ibn Rushd, porte « وَاخْتُلِفَ إنْ كَانَتْ مُحْبَسَةً عَلَى غَيْرِ مُعَيَّنِينَ », « on diverge pour les gens non nommés » ; lire « لِمُعَيَّنِينَ », « pour des gens nommés », comme al-Mawwāq qui cite le même passage (n° 1728).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 486 (Shamela 21604, page 485) ; témoins : al-Kharashī et al-ʿAdawī (91/560–561) ; al-Mawwāq (21611/918–919) ; ʿUlaysh (21614/599)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-33c",
    kitab: "zak", bab: "01", fasl: "05", ordre: 33,
    titre: "« Les enfants d'untel » : personnes nommées ou non ? Deux avis",
    titre_ar: "وَفِي إلْحَاقِ وَلَدِ فُلَانٍ بِالْمُعَيَّنِينَ أَوْ غَيْرِهِمْ قَوْلَانِ",
    objectif: "Comprendre une question liée à l'avis de Khalīl, et savoir qu'elle ne change rien en pratique.",
    matn: "وَفِي إلْحَاقِ وَلَدِ فُلَانٍ بِالْمُعَيَّنِينَ أَوْ غَيْرِهِمْ قَوْلَانِ",
    regle_pratique: "Un waqf est destiné aux « enfants d'untel ». Selon l'avis retenu, on compte la récolte entière, comme pour tout autre waqf de ce genre. Savoir s'ils sont « nommés » ou non n'a d'importance que dans l'avis de Khalīl.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le fondateur a écrit : « pour les enfants de Zayd ». Zayd est nommé, mais ses enfants, non. Combien sont-ils ? D'autres peuvent naître. Alors, sont-ils « des personnes nommées » ? Ceux qui disent oui regardent le père, que tout le monde connaît. Ceux qui disent non regardent les enfants, dont aucun nom n'est donné. Pour Khalīl, l'enjeu était réel : la part de chacun ne compte que pour des gens nommés (fiche 33b). Mais l'avis retenu ne fait pas cette différence. Al-Dardīr ferme donc la question d'un mot : « Tu connais déjà la règle de l'école. » Al-Mawwāq dit même que Khalīl aurait pu s'en passer.",
    aqwal: [
      { auteur: "Premier avis, rapporté sans attribution", avis: "Ils sont comme des personnes nommées, car leur père l'est.", statut: "non_precise" },
      { auteur: "Second avis, rapporté sans attribution", avis: "Ils sont comme des gens non nommés, car eux-mêmes ne le sont pas.", statut: "non_precise" }
    ],
    muatamad: "La question tombe : « (قَوْلَانِ) وَقَدْ عَلِمْت الْمَذْهَبَ » (al-Dardīr) ; al-Dasūqī précise que la divergence ne vaut que sur la voie faible suivie par Khalīl.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Une tribu, comme « les Banū Tamīm », n'est pas dans ce cas : tous la tiennent pour des gens non nommés (al-Dardīr, al-Kharashī)."
    ],
    exemple: "Un verger a été immobilisé pour « les enfants de Mansour ». Ils sont sept et l'entretiennent. Il donne quatorze wasq, deux pour chacun. On ne cherche pas s'ils sont « nommés » : la récolte dépasse cinq wasq, la zakât est due sur le tout.",
    erreurs_frequentes: [
      "Croire que cette question change la zakât selon l'avis retenu.",
      "Confondre les enfants d'un homme avec une tribu entière."
    ],
    termes: [
      { ar: "وَقْف", translit: "waqf", def: "Bien de mainmorte : bien immobilisé dont le revenu est affecté à une destination fixée par le fondateur." }
    ],
    quiz: [
      { q: "Selon l'avis retenu, que change la réponse à cette question ?", choix: ["Le montant double", "Seuls les aînés donnent", "La zakât tombe", "Rien : on compte la récolte entière"], bonne: 3, explication: "« لَا فَرْقَ بَيْنَ الْمُعَيَّنِينَ وَغَيْرِهِمْ » (al-Dasūqī)." },
      { q: "Que regardent ceux qui traitent ces enfants comme des personnes nommées ?", choix: ["Leur âge", "Leur père, qui est nommé", "Leur nombre", "Leur richesse"], bonne: 1, explication: "« (بِالْمُعَيَّنِينَ) نَظَرًا إلَى الْأَبِ » (al-Dardīr)." },
      { q: "Et une tribu, comme les Banū Tamīm ?", choix: ["Des gens non nommés, selon tous", "Des personnes nommées, selon tous", "Les savants divergent", "Elle ne peut pas recevoir un waqf"], bonne: 0, explication: "« فَمِنْ غَيْرِ الْمُعَيَّنِينَ اتِّفَاقًا » (al-Dardīr)." },
      { q: "Mise en situation : un champ est immobilisé pour « les enfants de Karim ». Ils sont dix et se partagent vingt wasq, deux chacun. Que donne-t-on, selon l'avis retenu ?", choix: ["Rien, car deux est moins que cinq", "La zakât sur deux wasq", "La zakât sur les vingt wasq", "Karim donne de sa poche"], bonne: 2, explication: "« أَنَّ الْمَوْقُوفَ يُزَكَّى جُمْلَتُهُ عَلَى مِلْكِ الْوَاقِفِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "332-334" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. Les pages indiquées sont celles du segment précédent.",
      "La règle pratique suit l'avis retenu (al-Dardīr), et non la lettre de Khalīl.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 486 (Shamela 21604, page 485) ; témoins : al-Kharashī (91/561) ; al-Mawwāq (21611/919) ; ʿUlaysh (21614/599)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-291 */
  /* Unité 292 — zak-01-05-syn : synthèse du faṣl */
  {
    id: "zak-01-05-syn",
    type: "synthese",
    kitab: "zak", bab: "01", fasl: "05",
    titre: "Les marchandises, l'argent confié, les dettes et les biens d'un waqf",
    quiz: [
      { q: "Mise en situation : tu hérites de vingt tapis et tu les vends aussitôt pour trente dinars. Que dois-tu le jour de la vente ?", choix: ["Un quarantième du prix", "Rien : tu attends un an", "Un tapis", "Un dixième du prix"], bonne: 1, explication: "Voir la fiche 01b : un bien hérité n'est pas une marchandise." },
      { q: "Tu tiens boutique et tu fais tes comptes à ta date annuelle. Qu'est-ce que tu ne comptes pas ?", choix: ["Ton argent en caisse", "Le stock invendu", "Une vente dont le paiement est attendu et sûr", "Tes outils et tes récipients"], bonne: 3, explication: "Voir la fiche 11 ; pour le reste, les fiches 07, 07b et 09." },
      { q: "Mise en situation : tu as acheté un terrain pour le revendre quand le prix monterait. Tu le vends six ans après, pour cinquante dinars. Combien d'années de zakât donnes-tu ?", choix: ["Une", "Six", "Aucune", "Cinq"], bonne: 0, explication: "Voir la fiche 06." },
      { q: "Tu as confié ton argent à un commerçant qui vend au fil des jours, près de toi. Quand donnes-tu la zakât, selon l'avis retenu ?", choix: ["Chaque mois", "Jamais", "Quand vous faites vos comptes et vous séparez, pour chaque année passée", "Le jour où tu le lui confies"], bonne: 2, explication: "Voir la fiche 13 ; Khalīl la fait donner chaque année." },
      { q: "Tu as emprunté pour semer. Ta récolte dépasse le minimum, mais tu dois plus qu'elle ne vaut. Que fais-tu ?", choix: ["Tu ne donnes rien", "Tu donnes la zakât de la récolte", "Tu donnes la moitié", "Tu attends d'avoir remboursé"], bonne: 1, explication: "Voir les fiches 23 et 24b." },
      { q: "Mise en situation : tu as trente dinars et tu en dois douze, à payer dans six mois. Tu ne possèdes rien d'autre. Que donnes-tu ?", choix: ["Rien", "La zakât sur trente", "La zakât sur dix-huit", "La zakât sur douze"], bonne: 0, explication: "Voir la fiche 24c : il reste dix-huit dinars, moins que le minimum." },
      { q: "Mise en situation : tu as trente dinars et tu en dois vingt depuis deux ans. Tu possèdes depuis trois ans des livres qui valent vingt-cinq dinars. Sur combien donnes-tu ?", choix: ["Rien", "Dix", "Vingt-cinq", "Trente"], bonne: 3, explication: "Voir la fiche 29c : les livres couvrent la dette." },
      { q: "Un verger a été immobilisé pour les pauvres. Il donne neuf wasq de dattes. Que fait l'administrateur ?", choix: ["Il partage tout, sans zakât", "Il attend une année", "Il retire d'abord la zakât des neuf wasq", "Il regarde la part de chaque pauvre"], bonne: 2, explication: "Voir les fiches 32 et 33." }
    ]
  },
  /* FIN-UNITE-292 */
  /* Unité 294 — zak-01-06-01 à -06 : les mines d'or et d'argent */
  {
    id: "zak-01-06-01",
    kitab: "zak", bab: "01", fasl: "06", ordre: 1,
    titre: "La zakât des mines ne porte que sur l'or et l'argent",
    titre_ar: "وَإِنَّمَا يُزَكَّى مَعْدِنُ عَيْنٍ",
    objectif: "Savoir quelles mines sont soumises à la zakât, et combien on donne.",
    matn: "وَإِنَّمَا يُزَكَّى مَعْدِنُ عَيْنٍ",
    regle_pratique: "Tu tires de l'or ou de l'argent d'une mine. Dès que tu atteins le minimum, tu donnes un quarantième, sans attendre une année. Pour le fer, le cuivre et tout autre minerai, tu ne dois rien.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Une mine, مَعْدِن (maʿdin), ressemble à un champ : on récolte ce que la terre a produit. Voilà pourquoi on n'attend pas une année, comme pour le blé. Mais ce que l'on récolte est de l'or ou de l'argent. La part à donner est donc celle de l'or et de l'argent : un quarantième. Le minimum aussi est le même : vingt dinars d'or ou deux cents dirhams d'argent. Une fois ce seuil atteint, tout ce qui sort ensuite du filon est soumis à la zakât, même un petit morceau. Tes dettes n'y changent rien (fiche zak-01-05-23). Et le cuivre, le plomb, les pierres précieuses ? Rien sur ce que l'on extrait, dit Mālik. Une seule exception pour l'or : la pépite déjà pure, dont on donne bien plus (fiche 10).",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Les mines de plomb, d'arsenic et autres matières semblables ne sont pas soumises à la zakât.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim, al-Mudawwana (par al-Mawwāq)", avis: "Rien avant vingt dinars d'or ou deux cents dirhams d'argent ; ensuite, un quarantième sur tout ce qui sort, peu ou beaucoup.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « ذَهَبٍ أَوْ فِضَّةٍ لَا غَيْرُهُمَا مِنْ الْمَعَادِنِ كَنُحَاسٍ وَحَدِيدٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb : le mot « zakât » montre que cette part va aux mêmes personnes que les autres zakâts, et suit leurs conditions."
    ],
    divergences: [
      "Faut-il être musulman et libre pour la devoir ? Oui, selon Ibn al-Ḥājib, qui ne cite que cet avis. Non, selon al-Jazūlī, qui dit cet autre avis répandu. Al-Ḥaṭṭāb et al-Dasūqī rapportent les deux sans trancher."
    ],
    exemple: "Autrefois, Slimane exploite une mine d'or. En trois semaines, il en tire l'équivalent de vingt-quatre dinars. Il donne aussitôt six dixièmes de dinar. Le mois suivant, le même filon lui donne encore deux dinars : il donne un quarantième de ces deux dinars. Son voisin exploite une mine de cuivre : il ne doit rien sur le cuivre extrait.",
    erreurs_frequentes: [
      "Attendre une année avant de donner.",
      "Donner le dixième, comme pour une récolte.",
      "Croire que le cuivre et le fer extraits sont soumis à la zakât."
    ],
    termes: [
      { ar: "مَعْدِن", translit: "maʿdin", def: "Gisement, mine ; par extension, le minéral resté dans son gisement." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Quelle part donne-t-on sur l'or extrait d'une mine ?", choix: ["Un quarantième", "Un dixième", "Un cinquième", "La moitié"], bonne: 0, explication: "« أَنَّ الْمَأْخُوذَ مِنْهُ رُبْعُ الْعُشْرِ » (al-Ḥaṭṭāb)." },
      { q: "Tu extrais du cuivre. Que dois-tu sur ce que tu extrais ?", choix: ["Un quarantième", "Un dixième", "Rien", "Un cinquième"], bonne: 2, explication: "« أَنَّ مَعْدِنَ غَيْرِ الْعَيْنِ لَا زَكَاةَ فِيهِ » (al-Ḥaṭṭāb)." },
      { q: "Combien de temps attend-on avant de donner la zakât d'une mine d'or ?", choix: ["Une année", "On n'attend pas", "Six mois", "Trois ans"], bonne: 1, explication: "« يَجِبُ فِي الْمَعْدِنِ الزَّكَاةُ عِنْدَ ظُهُورِهِ وَلَا يَنْتَظِرُ بِهِ الْحَوْلَ » (al-Bājī, par al-Mawwāq)." },
      { q: "Mise en situation : tu as tiré vingt dinars d'or d'un filon et donné la zakât. Le lendemain, le même filon te donne un seul dinar. Que fais-tu ?", choix: ["Rien, c'est trop peu", "Tu attends vingt autres dinars", "Tu attends une année", "Tu donnes un quarantième de ce dinar"], bonne: 3, explication: "« ثُمَّ كُلَّمَا اتَّصَلَ بَعْدَ ذَلِكَ خُرُوجُهُ مِمَّا قَلَّ أَوْ كَثُرَ أَخَذَ مِنْهُ رُبْعَ عُشْرِهِ » (Ibn al-Qāsim, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "334" },
    alertes: [
      "Le « ص » de Mawāhib et al-Mawwāq portent « مَعْدِنٌ عَيْنٌ » ; le titre arabe suit al-Dardīr (n° 1729).",
      "Celui qui extrait du cuivre pour en faire commerce n'est pas traité dans ce passage ; pour les marchandises, voir le faṣl zak-01-05.",
      "Les textes ne disent rien des sociétés minières d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 486 (Shamela 21604, page 485) ; témoins : al-Kharashī (91/561) ; al-Mawwāq (21611/920) ; ʿUlaysh (21614/600)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-06-02",
    kitab: "zak", bab: "01", fasl: "06", ordre: 2,
    titre: "La mine dépend de l'autorité, même dans la terre de quelqu'un",
    titre_ar: "وَحُكْمُهُ لِلْإِمَامِ وَلَوْ بِأَرْضِ مُعَيَّنٍ",
    objectif: "Savoir à qui revient la décision sur une mine, selon l'école.",
    matn: "وَحُكْمُهُ لِلْإِمَامِ وَلَوْ بِأَرْضِ مُعَيَّنٍ",
    regle_pratique: "Une mine ne suit pas la propriété du sol. C'est l'autorité qui décide : elle la confie à quelqu'un pour un temps, ou la fait exploiter au profit des musulmans. Cela vaut même si la mine apparaît dans la terre d'une personne.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Tu creuses un puits chez toi et tu tombes sur un filon d'or. Est-il à toi ? L'école répond : non, la décision revient à l'autorité. Mālik en donne une raison très concrète. Une mine attire les pires des hommes. Si chacun se servait, on se battrait et le sang coulerait. Ibn Rushd ajoute une raison de principe : l'or était dans la terre avant tous ses propriétaires ; en achetant le sol, on n'a donc pas acheté l'or. L'autorité peut confier la mine à quelqu'un : c'est l'إِقْطَاع (iqtâʿ). Il l'exploite et garde ce qu'il en tire, mais il ne peut ni la vendre ni la laisser en héritage. Et c'est lui qui donne la zakât.",
    aqwal: [
      { auteur: "Mālik ; Ibn al-Qāsim", avis: "La décision revient à l'autorité, même dans la terre d'une personne.", statut: "non_precise" },
      { auteur: "Livre d'Ibn Saḥnūn (par al-Lakhmī et ar-Rajrājī)", avis: "La mine reste au maître de la terre.", statut: "qawl" },
      { auteur: "Avis rapporté par Ibn Bashīr", avis: "L'or et l'argent à l'autorité ; les autres minerais au maître de la terre.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَالْمُعْتَمَدُ أَنَّهَا لِلْإِمَامِ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb : la règle vise tous les minerais, et non l'or et l'argent seulement ; il le montre par les textes d'al-Lakhmī et d'Ibn Bashīr.",
      "Il critique ceux qui ajoutent ici la terre des ennemis : l'autorité musulmane n'y décide de rien."
    ],
    divergences: [
      "Une terre que ses habitants musulmans ont quittée : al-Ḥaṭṭāb la dit toujours à eux ; al-Dasūqī retient que la mine y revient à l'autorité.",
      "Celui qui reçoit une mine doit-il en prendre possession du vivant du chef qui la lui donne ? Oui, selon al-Dardīr et al-Kharashī (avis répandu) ; al-Bunānī et ʿUlaysh préfèrent l'avis contraire."
    ],
    exemple: "Au temps d'al-Ḥaṭṭāb, un paysan découvre de l'argent sous son champ. Il garde son champ. Mais c'est le gouverneur qui décide de l'exploitation de la mine. Il peut la confier au paysan ou à un autre. Celui qui la reçoit donne la zakât sur ce qu'il extrait.",
    erreurs_frequentes: [
      "Croire que, dans l'école, le maître du sol possède d'office ce qui est dessous.",
      "Confondre une mine avec un trésor enfoui par des hommes (fiches 11 à 15)."
    ],
    termes: [
      { ar: "إِقْطَاع", translit: "iqtâʿ", def: "Le fait, pour l'autorité, de confier une terre ou une mine à quelqu'un pour qu'il l'exploite." },
      { ar: "مَعْدِن", translit: "maʿdin", def: "Gisement, mine ; par extension, le minéral resté dans son gisement." }
    ],
    quiz: [
      { q: "Un filon d'or apparaît dans ton champ. Qui décide de son exploitation, selon l'avis retenu ?", choix: ["Toi seul", "L'autorité", "Le premier qui le voit", "Tes voisins"], bonne: 1, explication: "« وَالْمُعْتَمَدُ أَنَّهَا لِلْإِمَامِ » (al-Dasūqī)." },
      { q: "Quelle raison Mālik donne-t-il ?", choix: ["L'or est interdit", "Le maître du sol est trop riche", "La zakât serait trop forte", "Les mines attirent les pires des hommes"], bonne: 3, explication: "« لِأَنَّ الْمَعَادِنَ يَجْتَمِعُ إلَيْهَا شِرَارُ النَّاسِ » (Mālik, par al-Ḥaṭṭāb)." },
      { q: "Celui à qui l'on confie une mine peut-il la vendre ?", choix: ["Non", "Oui, quand il veut", "Oui, après un an", "Oui, à sa famille"], bonne: 0, explication: "« إنَّمَا يَقْطَعُهُ انْتِفَاعًا لَا تَمْلِيكًا » (al-Bājī, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : l'autorité te confie une mine d'argent. Tu en tires cinq cents dirhams. Qui donne la zakât ?", choix: ["L'autorité", "Personne", "Toi", "L'ancien maître du sol"], bonne: 2, explication: "« وَإِنْ أَقْطَعَهُ لِشَخْصٍ وَجَبَ عَلَيْهِ زَكَاتُهُ إنْ خَرَجَ مِنْهُ نِصَابٌ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "334-336" },
    alertes: [
      "Le « ص » de Mawāhib porte « بِأَرْضٍ مُعَيَّنٍ » ; le titre arabe suit les autres textes (n° 1730).",
      "Cette fiche expose la doctrine de l'école. Les textes ne disent rien des lois d'aujourd'hui sur les mines et le sous-sol.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 486–487 (Shamela 21604, pages 485–486) ; témoins : al-Kharashī et al-ʿAdawī (91/561–562) ; al-Mawwāq (21611/920–921) ; ʿUlaysh (21614/600)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-06-02b",
    kitab: "zak", bab: "01", fasl: "06", ordre: 2,
    titre: "Sauf dans la terre de gens qui ont fait la paix : la mine est à eux",
    titre_ar: "إلَّا مَمْلُوكَةً لِمُصَالَحٍ فَلَهُ",
    objectif: "Connaître l'exception ancienne des terres de paix.",
    matn: "إلَّا مَمْلُوكَةً لِمُصَالَحٍ فَلَهُ",
    regle_pratique: "Règle liée à l'histoire des conquêtes. Des non-musulmans ont gardé leur terre par un accord de paix : la mine qui s'y trouve est à eux. Ils peuvent l'exploiter, l'ouvrir à d'autres ou la fermer, et ils n'en donnent pas la zakât.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Quand une région faisait la paix, صُلْح (soulh), avec les musulmans, ses habitants gardaient leurs terres et payaient une somme fixée. Un accord se respecte. Si l'on découvre une mine sur ces terres, l'autorité n'a donc rien à y décider. La Mudawwana le dit clairement : ils peuvent en interdire l'accès, ou laisser d'autres y travailler. Pas de zakât non plus : ce n'est pas un devoir des non-musulmans. Que se passe-t-il s'ils deviennent musulmans ? L'accord n'a plus d'objet, et la mine suit la règle générale de la fiche 02. Une limite : l'exception ne vise que les terres qui leur appartiennent. Une mine trouvée dans un désert voisin, sans propriétaire, revient à l'autorité.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, al-Mudawwana ; Ibn Nāfiʿ (par ar-Rajrājī)", avis: "La mine est aux gens de la paix ; ar-Rajrājī dit cet avis juste.", statut: "rajih" },
      { auteur: "Al-Wāḍiḥa (par ar-Rajrājī)", avis: "Elle revient à l'autorité.", statut: "qawl" },
      { auteur: "Saḥnūn", avis: "Elle leur reste même s'ils deviennent musulmans.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَهِيَ لِلْمُصَالَحِ لَا لِلْإِمَامِ إلَّا أَنْ يُسْلِمَ فَيَرْجِعَ حُكْمُهُ لِلْإِمَامِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "S'ils deviennent musulmans, al-Ḥaṭṭāb rapporte d'après Ibn Rushd que la décision revient à l'autorité ; c'est ce qu'Ibn al-Qāsim transmet de Mālik dans la Mudawwana."
    ],
    divergences: [],
    exemple: "Autrefois, un village chrétien a gardé ses terres par un accord de paix. On y découvre de l'argent. Le gouverneur ne peut pas confier la mine à l'un de ses proches : elle est aux villageois. Ils décident de l'exploiter eux-mêmes et ne doivent pas la zakât dessus.",
    erreurs_frequentes: [
      "Étendre cette exception à toute terre d'un non-musulman : elle tient à l'accord de paix.",
      "Chercher une application de cette règle aujourd'hui."
    ],
    termes: [
      { ar: "صُلْح", translit: "soulh", def: "Accord de paix ; ici, celui qui laissait à des non-musulmans leurs terres contre une somme fixée." }
    ],
    quiz: [
      { q: "À qui est la mine trouvée dans une terre gardée par un accord de paix ?", choix: ["À l'autorité", "À l'armée", "À celui qui la trouve", "Aux habitants de cette terre"], bonne: 3, explication: "« فَهِيَ لِأَهْلِ الصُّلْحِ دُونَ الْإِمَامِ » (al-Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Peuvent-ils en interdire l'accès aux autres ?", choix: ["Non, jamais", "Oui", "Seulement un jour sur deux", "Seulement si l'autorité le permet"], bonne: 1, explication: "« وَلَهُمْ أَنْ يَمْنَعُوهَا مِنْ النَّاسِ أَوْ يَأْذَنُوا لَهُمْ فِيهَا » (al-Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Ces habitants deviennent musulmans. Que devient la mine, selon l'avis retenu ?", choix: ["Elle est fermée", "Elle est partagée", "La décision revient à l'autorité", "Rien ne change"], bonne: 2, explication: "« عَلَى مَذْهَبِ الْمُدَوَّنَةِ وَهُوَ الرَّاجِحُ لِزَوَالِ أَحْكَامِ الصُّلْحِ بِالْإِسْلَامِ » (al-Dasūqī)." },
      { q: "Mise en situation : autrefois, une mine d'or apparaît dans la terre de villageois protégés par un accord de paix. Le collecteur de la zakât vient. Que prend-il ?", choix: ["Rien", "Un quarantième", "Un cinquième", "Un dixième"], bonne: 0, explication: "« فَمَا وُجِدَ فِيهَا مِنْ الْمَعْدِنِ فَهُوَ لَهُ وَلَا يُزَكَّى » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "334-335" },
    alertes: [
      "Fiche d'intérêt historique, gardée pour suivre le texte de Khalīl en entier.",
      "Le « ص » de Mawāhib porte « لِمَصَالِحَ », « pour des intérêts » ; le titre arabe suit al-Dardīr (n° 1731). Al-Dasūqī et al-ʿAdawī admettent « لِمُصَالَحٍ » et « لِمُصَالِحٍ », de même sens.",
      "Texte : al-Dasūqī (21604/486) porte « وَمَفْهُومُ مَمْلُوكَةٍ إلَى مَا وُجِدَ » ; lire « أَنَّ مَا وُجِدَ », comme al-ʿAdawī (n° 1740).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 487 (Shamela 21604, page 486) ; témoins : al-Kharashī et al-ʿAdawī (91/562) ; al-Mawwāq (21611/920–921) ; ʿUlaysh (21614/600)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-06-03",
    kitab: "zak", bab: "01", fasl: "06", ordre: 3,
    titre: "On additionne ce qui sort d'un même filon, même si le travail s'est interrompu",
    titre_ar: "وَضُمَّ بَقِيَّةُ عِرْقِهِ وَإِنْ تَرَاخَى الْعَمَلُ",
    objectif: "Savoir additionner ce qu'un même filon donne en plusieurs fois.",
    matn: "وَضُمَّ بَقِيَّةُ عِرْقِهِ وَإِنْ تَرَاخَى الْعَمَلُ",
    regle_pratique: "Tu extrais l'or d'un même filon, peu à peu. Additionne tout ce qui en sort, même si tu t'es arrêté de travailler entre-temps, et même si tu as déjà dépensé le début. Quand le total atteint le minimum, tu donnes la zakât sur le tout.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Un filon, عِرْق (ʿirq), se découvre par morceaux. Un jour cinq dinars, un autre jour huit. À chaque fois, on est loin des vingt. Faut-il pour autant ne jamais rien donner ? Non, car c'est une seule et même chose. Dès que le début du filon apparaît, dit al-Māzarī, c'est comme si tout le reste était déjà là. On ne regarde donc que le filon. Continue-t-il ? On additionne. Peu importe que ta pioche se soit cassée, que tu sois tombé malade, ou que tu aies simplement pris du repos. C'est comme un prêt que l'on te rend en plusieurs fois (fiche zak-01-04-05) : les premières sommes comptent, même dépensées.",
    aqwal: [
      { auteur: "Khalīl, at-Tawḍīḥ (par al-Ḥaṭṭāb)", avis: "Le filon et le travail continuent : on additionne, d'un commun accord.", statut: "non_precise" },
      { auteur: "Al-Māzarī (par al-Ḥaṭṭāb)", avis: "Le filon continue et le travail s'arrête : on additionne ; sans aucun doute si l'arrêt est forcé, et, à son avis, même s'il est voulu.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par Ibn ʿArafa)", avis: "On compte même ce qui s'est perdu sans que ce soit ta faute.", statut: "non_precise" },
      { auteur: "Muḥammad (Ibn al-Mawwāz)", avis: "Il diverge avec Ibn al-Qāsim sur ce qui s'est perdu.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « أَيْ انْقَطَعَ اخْتِيَارًا أَوْ اضْطِرَارًا » (al-Dardīr) : même si le travail s'est arrêté, par choix ou par force.",
    tarjih_hattab: "Il écarte la lecture d'un commentateur, pour qui « le travail traîne » voudrait dire « on travaille lentement », et non « on s'arrête » : « لَيْسَ بِظَاهِرٍ ».",
    tanbihat: [
      "Le « travail » est ici l'extraction, et non le nettoyage du métal (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Un filon peut contenir de l'or et de l'argent : on les additionne (al-Dasūqī)."
    ],
    exemple: "Autrefois, Kacem tire neuf dinars d'or d'un filon et les dépense. Il tombe malade trois mois. Il revient au même filon et en tire douze autres. Total : vingt et un. Il donne la zakât sur les vingt et un dinars, soit un peu plus d'un demi-dinar.",
    erreurs_frequentes: [
      "Recommencer à zéro après chaque arrêt du travail.",
      "Oublier ce que l'on a déjà dépensé.",
      "Attendre d'avoir vidé le filon pour donner."
    ],
    termes: [
      { ar: "عِرْق", translit: "ʿirq", def: "Filon : veine de métal que l'on suit dans la mine." }
    ],
    quiz: [
      { q: "Le même filon te donne douze dinars, puis neuf. Sur combien donnes-tu ?", choix: ["Rien", "Douze", "Vingt et un", "Neuf"], bonne: 2, explication: "« يُضَمُّ بَعْضُهُ إلَى بَعْضٍ حَتَّى يَجْتَمِعَ مِنْهُ نِصَابٌ فَيُزَكِّيَهُ » (al-Ḥaṭṭāb)." },
      { q: "Tu t'es arrêté deux mois, sans raison particulière. Le filon continue. Cela change-t-il le calcul ?", choix: ["Non", "Oui, tu repars de zéro", "Oui, tu ne comptes que la moitié", "Oui, tu attends un an"], bonne: 0, explication: "« وَسَوَاءٌ حَصَلَ انْقِطَاعُهُ اخْتِيَارًا، أَوْ اضْطِرَارًا » (al-Kharashī)." },
      { q: "Que regarde-t-on pour additionner ?", choix: ["La saison", "Le nombre d'ouvriers", "Le prix de l'or", "Si le filon continue"], bonne: 3, explication: "« أَنَّ الِاعْتِبَارَ بِالنَّيْلِ دُونَ الْعَمَلِ » (adh-Dhakhīra, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu as tiré dix dinars d'un filon et tu les as dépensés. Le même filon t'en donne dix autres. Que dois-tu ?", choix: ["Rien, il ne te reste que dix dinars", "La zakât sur vingt dinars", "La zakât sur dix dinars", "La zakât dans un an"], bonne: 1, explication: "« يُضَمُّ مَا نِيلَ مِنْهُ إلَى مَا قَبْلَهُ وَلَوْ أَنْفَقَ » (Ibn ʿArafa, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "336" },
    alertes: [
      "Le « ص » de Mawāhib porte « وَضَمَّ بَقِيَّةِ » ; le titre arabe suit les autres textes (n° 1732).",
      "Texte : al-Dardīr (21604/487) énumère « وَانْفِصَالُ الْعِرْقِ دُونَ الْعَمَلِ » ; lire « وَاتِّصَالُ الْعِرْقِ », « le filon continue », comme al-Kharashī : c'est le troisième cas, celui que vise Khalīl (n° 1741).",
      "Texte : Mawāhib (569/886) porte « فَإِنْ انْقَطَعَ اخْتِيَارُ الْغَيْرِ عُذِرَ » ; lire « اخْتِيَارًا لِغَيْرِ عُذْرٍ », « par choix, sans excuse ». Lecture proposée d'après le sens et al-Kharashī (n° 1742).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 487–488 (Shamela 21604, pages 486–487) ; témoins : al-Kharashī (91/562) ; al-Mawwāq (21611/921) ; ʿUlaysh (21614/601)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-06-04",
    kitab: "zak", bab: "01", fasl: "06", ordre: 4,
    titre: "Mais on n'additionne ni deux mines, ni deux filons",
    titre_ar: "لَا مَعَادِنُ وَلَا عِرْقٌ آخَرُ",
    objectif: "Savoir ce que l'on n'additionne pas dans l'exploitation des mines.",
    matn: "لَا مَعَادِنُ وَلَا عِرْقٌ آخَرُ",
    regle_pratique: "Tu exploites deux mines : compte chacune à part. Dans une même mine, un filon s'épuise et tu en trouves un autre : recommence le compte à zéro. Mais si le second filon est apparu avant la fin du premier, additionne-les : c'est l'avis retenu.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien n'est dû sur une mine ou un filon qui n'atteint pas le minimum à lui seul."
    },
    explication: "La fiche 03 additionnait, parce qu'il n'y avait qu'un filon. Ici, il y en a deux. Quand le premier s'épuise, l'histoire est finie. Le suivant est une nouvelle chance, avec un nouveau compte. À plus forte raison, deux mines éloignées ne s'ajoutent pas. On peut s'étonner : deux champs de blé de la même année s'additionnent bien ! Al-Qarāfī répond que le blé des deux champs est à toi avant même la moisson, tandis que l'or n'est à toi qu'une fois extrait. D'autres savants, comme Ibn Rushd, n'acceptent pas cette différence. Reste un cas entre les deux : tu suis un filon, et un second apparaît à côté avant que le premier soit fini. Les commentateurs tardifs retiennent qu'on les additionne.",
    aqwal: [
      { auteur: "Saḥnūn ; « c'est la doctrine », dit adh-Dhakhīra", avis: "Deux mines ne s'additionnent pas, même exploitées en même temps.", statut: "non_precise" },
      { auteur: "Ibn Maslama ; Ibn Rushd y voit le sens de la Mudawwana ; Ibn Yūnus le trouve plus logique", avis: "Deux mines exploitées en même temps s'additionnent, comme deux champs.", statut: "qawl" },
      { auteur: "Mālik et Ibn al-Mājishūn (al-Wāḍiḥa)", avis: "Un filon s'épuise avant le minimum, un autre apparaît : nouveau compte.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا يُضَمُّ مَا خَرَجَ مِنْ وَاحِدٍ مِنْهَا لِمَا خَرَجَ مِنْ آخَرَ وَلَوْ فِي وَقْتٍ وَاحِدٍ » (al-Dardīr), pour les mines. Pour un second filon apparu avant la fin du premier, al-Dasūqī retient qu'on les additionne : « وَهَذَا هُوَ الْمُعْتَمَدُ كَمَا قَرَّرَ شَيْخُنَا ».",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb comprend que Khalīl refuse d'additionner deux mines dans tous les cas, même exploitées en même temps.",
      "Si le second filon apparaît une heure après la fin du premier, on ne les additionne pas non plus (at-Tawḍīḥ)."
    ],
    divergences: [
      "Le second filon apparu avant la fin du premier : prise à la lettre, la phrase de Khalīl refuse l'addition ; al-Dasūqī et ʿUlaysh la retiennent."
    ],
    exemple: "Autrefois, Hammou tire douze dinars d'un filon, qui s'épuise. Une semaine plus tard, il trouve un autre filon et en tire douze autres. Il ne donne rien. Si le second filon était apparu pendant qu'il travaillait encore sur le premier, il aurait donné la zakât sur vingt-quatre dinars.",
    erreurs_frequentes: [
      "Additionner deux mines parce qu'elles ont le même exploitant.",
      "Confondre l'arrêt du travail, qui ne change rien, et la fin du filon, qui change tout."
    ],
    termes: [
      { ar: "عِرْق", translit: "ʿirq", def: "Filon : veine de métal que l'on suit dans la mine." }
    ],
    quiz: [
      { q: "Tu tires quinze dinars d'une mine et quinze d'une autre. Que donnes-tu, selon l'avis retenu ?", choix: ["Rien", "La zakât sur trente", "La zakât sur quinze", "Un cinquième"], bonne: 0, explication: "« بَلْ يُعْتَبَرُ كُلُّ مَعْدِنٍ عَلَى حِدَتِهِ » (al-Dasūqī)." },
      { q: "Ton filon est épuisé. Tu en trouves un autre dans la même mine un mois après. Comment comptes-tu ?", choix: ["Tu ajoutes les deux", "Tu prends la moyenne", "Tu attends un an", "Tu recommences à zéro"], bonne: 3, explication: "« فَإِنَّهُ يَسْتَأْنِفُ فِيهِ مُرَاعَاةَ النِّصَابِ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Pourquoi Ibn Rushd aurait-il additionné deux mines exploitées en même temps ?", choix: ["Elles sont voisines", "Il les compare à deux champs", "L'or est plus rare que le blé", "Le collecteur le demande"], bonne: 1, explication: "« لِأَنَّ الْمَعَادِنَ بِمَنْزِلَةِ الْأَرَضِينَ » (Ibn Rushd, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu as tiré douze dinars d'un filon. Avant qu'il s'épuise, un second filon apparaît à côté et t'en donne dix. Que fais-tu, selon l'avis retenu ?", choix: ["Rien", "La zakât sur douze", "La zakât sur vingt-deux", "La zakât sur dix"], bonne: 2, explication: "« أَنَّهُ يُضَمُّ حَيْثُ بَدَا الْعِرْقُ الثَّانِي قَبْلَ انْقِطَاعِ الْأَوَّلِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "336-337" },
    alertes: [
      "La règle pratique suit l'avis retenu (al-Dasūqī, ʿUlaysh) pour le second filon apparu avant la fin du premier, et non la lettre de Khalīl.",
      "Al-Dasūqī et ʿUlaysh attribuent cet avis à al-Ḥaṭṭāb. Dans l'édition lue (569/886), al-Ḥaṭṭāb dit que les textes de l'école semblent refuser l'addition ; il ne l'admet que si l'on additionne aussi les mines. Al-ʿAdawī, lui, s'appuie sur al-Mawwāq et Bahrām.",
      "Le « ص » de Mawāhib ne porte que « لَا مَعَادِنَ » ; al-Ḥaṭṭāb et al-Kharashī citent « لَا عِرْقَ لِآخَرَ » (n° 1733).",
      "Texte : ʿUlaysh (21614/601) porte « (وَ) يُضَمُّ (عِرْقٌ) », « on additionne » ; la négation est tombée, lire « وَلَا يُضَمُّ », comme al-Dardīr (n° 1743).",
      "Texte : Mawāhib (569/887) porte « إنْ أَبَانَ الزَّرْعُ وَاحِدٌ » ; lire « أَنَّ إبَّانَ الزَّرْعِ وَاحِدٌ », « la saison des semences est la même ». Lecture proposée d'après le sens (n° 1744).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 488 (Shamela 21604, page 487) ; témoins : al-Kharashī et al-ʿAdawī (91/562) ; al-Mawwāq (21611/921–923) ; ʿUlaysh (21614/601)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-06-05",
    kitab: "zak", bab: "01", fasl: "06", ordre: 5,
    titre: "Ajouter une somme que l'on possède depuis une année ? Les savants divergent",
    titre_ar: "وَفِي ضَمِّ فَائِدَةٍ حَالَ حَوْلُهَا",
    objectif: "Savoir si l'on complète l'or d'une mine avec l'argent que l'on avait déjà.",
    matn: "وَفِي ضَمِّ فَائِدَةٍ حَالَ حَوْلُهَا",
    regle_pratique: "Tu as chez toi une somme depuis plus d'une année, et tu tires d'une mine une quantité trop petite pour atteindre le minimum. L'avis retenu : additionne les deux. Si le total atteint le minimum, tu donnes la zakât sur le tout.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Dix dinars dorment dans ton coffre depuis un an. Dix dinars sortent aujourd'hui de ta mine. Les premiers ont attendu leur année. Les seconds n'ont pas besoin d'attendre, puisque la zakât d'une mine est due aussitôt. Les deux sommes sont donc prêtes le même jour. ʿAbd al-Wahhāb et al-Lakhmī en concluent qu'on les additionne. D'autres refusent : une somme soumise à l'année et une autre qui ne l'est pas ne sont pas du même genre. Khalīl écrit seulement que les savants « hésitent ». Al-Ḥaṭṭāb et al-Dardīr trouvent qu'il aurait dû s'en tenir au premier avis. Une condition : la première somme doit être encore là quand l'or sort de la mine.",
    aqwal: [
      { auteur: "ʿAbd al-Wahhāb et al-Lakhmī", avis: "On additionne.", statut: "rajih" },
      { auteur: "Saḥnūn ; Ibn Yūnus comprend ainsi la Mudawwana", avis: "On n'additionne pas, comme pour deux mines.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَهُوَ الْمُعَوَّلُ عَلَيْهِ فَكَانَ عَلَيْهِ الِاقْتِصَارُ عَلَيْهِ » (al-Dardīr) : on s'appuie sur l'avis qui additionne.",
    tarjih_hattab: "Il préfère l'avis qui additionne, le seul rapporté en toutes lettres : « فَالْقَوْلُ بِالضَّمِّ هُوَ الْمَنْصُوصُ فَكَانَ يَنْبَغِي لِلْمُصَنِّفِ الِاقْتِصَارُ عَلَيْهِ ».",
    tanbihat: [
      "Al-Māzarī explique pourquoi l'on ajoute l'argent d'un an, et non l'or d'un ancien filon épuisé : le premier a vraiment passé une année ; pour l'autre, ce n'est qu'une façon de parler (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Et si la somme que tu avais atteint déjà le minimum à elle seule ? At-Tawḍīḥ et al-Dardīr : on ajoute quand même l'or de la mine. Sanad : non, cet or trop petit ne doit rien. Al-Ḥaṭṭāb signale l'écart sans trancher."
    ],
    exemple: "Autrefois, Barka possède douze dinars depuis quatorze mois. Il tire neuf dinars d'une mine. Séparément, aucune somme n'atteint vingt. Ensemble, elles font vingt et un : il donne la zakât sur les vingt et un dinars. S'il avait dépensé ses douze dinars avant de trouver l'or, il n'aurait rien dû.",
    erreurs_frequentes: [
      "Ajouter une somme que l'on n'a pas encore depuis une année.",
      "Ajouter une somme dépensée avant l'extraction."
    ],
    termes: [
      { ar: "تَرَدُّد", translit: "taraddoud", def: "Hésitation, perplexité. Chez Khalīl : hésitation des savants tardifs, sur la transmission des anciens ou faute de texte des anciens." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "Tu as dix dinars depuis un an et tu en tires onze d'une mine. Que fais-tu, selon l'avis retenu ?", choix: ["Rien", "Tu donnes sur onze", "Tu donnes sur dix", "Tu donnes sur vingt et un"], bonne: 3, explication: "« وَلَكِنَّ الْمُعْتَمَدَ مَا قَالَهُ عَبْدُ الْوَهَّابِ مِنْ الضَّمِّ » (al-Dasūqī)." },
      { q: "Quelle condition la première somme doit-elle remplir ?", choix: ["Venir aussi d'une mine", "Avoir passé une année chez toi", "Être plus grande que l'autre", "Être en argent"], bonne: 1, explication: "« وَفِي ضَمِّ فَائِدَةٍ حَالَ حَوْلُهَا » (Khalīl)." },
      { q: "Que reproche al-Ḥaṭṭāb à Khalīl ici ?", choix: ["D'avoir oublié l'argent", "D'avoir changé d'avis", "De ne pas s'être tenu au premier avis", "D'avoir cité Saḥnūn"], bonne: 2, explication: "« فَكَانَ يَنْبَغِي لِلْمُصَنِّفِ الِاقْتِصَارُ عَلَيْهِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu avais douze dinars depuis un an. Tu les as dépensés en mars. En avril, tu tires dix dinars d'une mine. Que dois-tu ?", choix: ["Rien", "La zakât sur vingt-deux", "La zakât sur dix", "La zakât sur douze"], bonne: 0, explication: "« لَوْ تَلِفَتْ قَبْلَ الْإِخْرَاجِ فَلَا زَكَاةَ قَطْعًا » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "337-338" },
    alertes: [
      "La même question a été vue à propos des prêts : fiche zak-01-04-07.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 488 (Shamela 21604, page 487) ; témoins : al-Kharashī et al-ʿAdawī (91/562) ; al-Mawwāq (21611/923–924) ; ʿUlaysh (21614/601)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-06-06",
    kitab: "zak", bab: "01", fasl: "06", ordre: 6,
    titre: "La zakât est-elle due dès l'extraction, ou une fois le métal purifié ? Les savants divergent",
    titre_ar: "وَتَعَلُّقِ الْوُجُوبِ بِإِخْرَاجِهِ أَوْ تَصْفِيَتِهِ تَرَدُّدٌ",
    objectif: "Savoir à quel moment naît la zakât de l'or extrait d'une mine.",
    matn: "وَتَعَلُّقِ الْوُجُوبِ بِإِخْرَاجِهِ أَوْ تَصْفِيَتِهِ تَرَدُّدٌ",
    regle_pratique: "Tu donnes la zakât une fois l'or séparé de sa terre et fondu. Mais naît-elle avant, dès que l'or sort de la mine ? Deux avis existent, et al-Dardīr ne tranche pas. Selon le premier, tu comptes aussi ce que tu as utilisé avant de le purifier ; selon le second, non.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "L'or sort de la mine mêlé de terre. Il faut le laver, puis le fondre : c'est la تَصْفِيَة (tasfiya), la purification. Personne ne demande de donner aux pauvres un tas de boue. Le paiement vient donc toujours après. La question est ailleurs : depuis quand es-tu redevable ? Al-Bājī répond : dès l'extraction. D'autres : seulement quand l'or est pur. Cela change deux choses. D'abord, ce que tu as dépensé ou perdu entre les deux : on le compte selon le premier avis, non selon le second. Ensuite, l'or gardé plusieurs années sans être purifié : le premier avis demande la zakât de chaque année, le second une seule fois.",
    aqwal: [
      { auteur: "Al-Bājī ; sens apparent de la Risāla, selon al-Jazūlī", avis: "Elle est due dès l'extraction.", statut: "non_precise" },
      { auteur: "Autres savants ; as-Sulaymāniyya, selon al-Jazūlī", avis: "Elle n'est due qu'après la purification.", statut: "non_precise" }
    ],
    muatamad: "Non tranché par al-Dardīr. Al-Dasūqī rapporte que certains jugent le premier avis plus clair : « وَالْقَوْلُ الْأَوَّلُ لِلْبَاجِيِّ وَاسْتَظْهَرَهُ بَعْضُهُمْ ».",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb rapporte d'al-Jazūlī le cas de l'or gardé plusieurs années sans être purifié."
    ],
    divergences: [],
    exemple: "Autrefois, Idir extrait du minerai qui contient vingt-deux dinars d'or. Avant de le purifier, il en vend une part qui valait trois dinars. Après la fonte, il lui reste dix-neuf dinars. Premier avis : il donne sur vingt-deux. Second avis : il ne donne rien, car dix-neuf est sous le minimum.",
    erreurs_frequentes: [
      "Donner du minerai brut à la place de l'or.",
      "Présenter l'un des deux avis comme le seul."
    ],
    termes: [
      { ar: "تَصْفِيَة", translit: "tasfiya", def: "Purification du métal : le séparer de sa terre, puis le fondre." },
      { ar: "تَرَدُّد", translit: "taraddoud", def: "Hésitation, perplexité. Chez Khalīl : hésitation des savants tardifs, sur la transmission des anciens ou faute de texte des anciens." }
    ],
    quiz: [
      { q: "Quand remet-on la zakât aux pauvres ?", choix: ["Dès la sortie du minerai", "Après la purification", "Avant de creuser", "Une année après"], bonne: 1, explication: "« وَإِنَّمَا الْمُتَوَقِّفُ عَلَيْهَا الْإِعْطَاءُ لِلْفُقَرَاءِ » (al-Dardīr)." },
      { q: "Selon al-Bājī, depuis quand es-tu redevable ?", choix: ["Depuis la vente", "Depuis la fonte", "Depuis l'extraction", "Depuis un an"], bonne: 2, explication: "« أَنَّ الْوُجُوبَ يَتَعَلَّقُ بِنَفْسِ خُرُوجِهِ مِنْ الْمَعْدِنِ » (al-Bājī, par al-Ḥaṭṭāb)." },
      { q: "Tu gardes ton minerai quatre ans avant de le purifier. Que donnes-tu, selon le premier avis ?", choix: ["La zakât de chacune des années", "Une seule zakât", "Rien", "Un cinquième"], bonne: 0, explication: "« وَعَلَى الْأَوَّلِ يُزَكِّيهِ لِكُلِّ عَامٍ » (al-Dasūqī)." },
      { q: "Mise en situation : ton minerai contenait vingt et un dinars d'or. Tu en as utilisé deux avant de le purifier, et il t'en reste dix-neuf. Que dis-tu à celui qui t'interroge sur la zakât ?", choix: ["Tous les savants l'imposent", "Aucun ne l'impose", "Il faut attendre un an", "Un avis l'impose sur vingt et un, l'autre ne demande rien"], bonne: 3, explication: "« فَعَلَى الْأَوَّلِ يُحْسَبُ دُونَ الثَّانِي » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "338" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 488 (Shamela 21604, page 487) ; témoins : al-Kharashī et al-ʿAdawī (91/562–563) ; al-Mawwāq (21611/924) ; ʿUlaysh (21614/601–602)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-294 */
]);
