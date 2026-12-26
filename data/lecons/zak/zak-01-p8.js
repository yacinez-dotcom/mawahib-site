/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 8 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl zak-01-05 (les marchandises, l'argent confié, les biens légués, l'effet des dettes).
   v1.0 : unité 289 — zak-01-05-24c à -27, les dettes qui dispensent pour l'or et l'argent (Mawāhib, t. 2, p. 328–329 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 481–483) (2026-12-26) ; n° 1709 à 1714 ; témoins : al-Kharashī et al-ʿAdawī
          (91/556–557), al-Mawwāq (21611/913–914), ʿUlaysh (21614/592–594). */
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
  }
  /* FIN-UNITE-289 */
]);
