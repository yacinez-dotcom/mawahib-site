/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 8 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl zak-01-05 (les marchandises, l'argent confié, les biens légués, l'effet des dettes).
   v1.0 : unité 289 — zak-01-05-24c à -27, les dettes qui dispensent pour l'or et l'argent (Mawāhib, t. 2, p. 328–329 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 481–483) (2026-12-26) ; n° 1709 à 1714 ; témoins : al-Kharashī et al-ʿAdawī
          (91/556–557), al-Mawwāq (21611/913–914), ʿUlaysh (21614/592–594).
   v1.1 : unité 290 — zak-01-05-28 à -29e, les biens qui couvrent la dette (Mawāhib, t. 2, p. 329–331 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 483–484) (2026-12-26) ; n° 1715 à 1721 ; témoins : al-Kharashī et al-ʿAdawī
          (91/557–559), al-Mawwāq (21611/914–916), ʿUlaysh (21614/594–597). */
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
      "Texte : al-Dardīr et al-Kharashī portent « مُخْدِمٍ » ; ʿUlaysh épelle le mot avec un fatḥa, « مُخْدَمٍ », et le titre le suit (n° 1717).",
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
  }
  /* FIN-UNITE-290 */
]);
