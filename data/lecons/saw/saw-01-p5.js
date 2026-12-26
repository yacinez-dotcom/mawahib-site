/* Données — Kitāb al-Ṣiyām, bāb 01 (saw-01) : « بَابٌ يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ » — partie 5 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : saw-01-05 (ceux qui se sont crus autorisés à rompre ; ce qui n'oblige pas à rattraper).
   v1.0 : unité 331 — saw-01-05-01 à -08, les excuses proches (Mawāhib, t. 2, p. 437–438 ; al-Dardīr / al-Dasūqī,
          t. 1, p. 531–532) (2026-12-27) ; n° 1885 et 1886 ; témoins : al-Kharashī et al-ʿAdawī (91/610–611),
          al-Mawwāq (21611/1020 et 1026–1029), ʿUlaysh (21614/664–666). */
App.data.ajouterFiches([
  /* Unité 331 — saw-01-05-01 à -08 : ceux qui se sont crus autorisés à rompre */
  {
    id: "saw-01-05-01",
    kitab: "saw", bab: "01", fasl: "05", ordre: 1,
    titre: "Pas d'expiation pour celui qui a mangé par oubli, puis s'est cru libre de continuer",
    titre_ar: "لَا إنْ أَفْطَرَ نَاسِيًا",
    objectif: "Savoir ce que doit celui qui a mangé par oubli, puis a cru pouvoir continuer.",
    matn: "لَا إنْ أَفْطَرَ نَاسِيًا",
    regle_pratique: "En ramadan, tu as mangé par oubli ? Arrête-toi jusqu'au soir. Si tu as continué exprès, parce que tu croyais ta journée perdue, tu rattrapes ce jour, sans expier.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape. On n'expie pas, car on s'est trompé de bonne foi."
    },
    explication: "Voici la première des six excuses que Khalīl accepte. Quelqu'un mange par oubli. Il se rappelle soudain que c'est le ramadan. « Mon jeûne est rompu, se dit-il, alors autant déjeuner. » Il se trompe : il devait s'abstenir jusqu'au soir. Mais son raisonnement ne sort pas de nulle part. Il s'appuie sur un fait réel, l'oubli, et ce jour est bien à rattraper. C'est un تَأْوِيلٌ قَرِيب (ta'wîl qarîb), une excuse proche. Il ne se moquait pas du ramadan : il n'expie donc pas. Pour toi qui lis ces lignes, l'excuse n'existe plus. Tu connais la règle !",
    aqwal: [
      { auteur: "Avis répandu (par al-Ḥaṭṭāb)", avis: "Il rattrape, sans expier.", statut: "mashhur" },
      { auteur: "Un autre avis, sans nom (par al-Ḥaṭṭāb)", avis: "Il expie.", statut: "qawl" },
      { auteur: "Un troisième avis, sans nom (par al-Ḥaṭṭāb)", avis: "Il expie seulement s'il a continué par un rapport.", statut: "qawl" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Chaque fois que l'on interrogeait Mālik sur une excuse de ce genre, il ne demandait pas d'expiation.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : l'excuse proche s'appuie sur « أَمْرٍ مَوْجُودٍ », un fait réel, et l'on n'expie pas (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "On t'a forcé à manger, puis tu as continué exprès, en croyant que c'était permis. ʿAbd al-Bāqī penche pour l'expiation. Al-Bannānī (par ʿUlaysh) et al-ʿAdawī n'en demandent pas : c'est comme pour l'oubli."
    ],
    exemple: "Dixième jour du ramadan. Gwenaël finit son café, regarde le calendrier, et pâlit. « C'est fichu », pense-t-il, et il prend aussi un croissant. Le soir, sa cousine lui explique : « Il fallait t'arrêter après le café. Tu rattrapes un jour. Tu n'expies pas, tu ne savais pas. Maintenant, tu sais. »",
    erreurs_frequentes: [
      "Se dire « c'est fichu » et manger toute la journée.",
      "Utiliser cette excuse alors que l'on connaît la règle."
    ],
    termes: [
      { ar: "تَأْوِيلٌ قَرِيب", translit: "ta'wîl qarîb", def: "Excuse « proche » : on s'est cru autorisé à rompre son jeûne, en s'appuyant sur un fait réel. Elle dispense d'expier." }
    ],
    quiz: [
      { q: "En ramadan, tu viens de manger par oubli. Que fais-tu du reste de la journée ?", choix: ["Tu manges, c'est perdu", "Tu t'abstiens jusqu'au soir", "Tu bois seulement", "Tu expies tout de suite"], bonne: 1, explication: "« مُعْتَقِدًا أَنَّ التَّمَادِي لَا يَجِبُ عَلَيْهِ » (al-Ḥaṭṭāb) : croire que l'on n'est plus tenu de continuer, c'est justement l'erreur." },
      { q: "Quelqu'un a continué de manger, croyant de bonne foi que c'était permis. Que doit-il ?", choix: ["Expier seulement", "Rien du tout", "Rattraper, sans expier", "Rattraper et expier"], bonne: 2, explication: "« فَعَلَيْهِ الْقَضَاءُ وَلَا كَفَّارَةَ عَلَيْهِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Sibylle sait qu'après un oubli, il faut s'arrêter. Elle continue quand même, par envie. A-t-elle une excuse ?", choix: ["Non, elle expie aussi", "Oui, si elle a peu mangé", "Non, mais elle ne doit rien", "Oui, l'oubli suffit"], bonne: 0, explication: "« فَلَا خِلَافَ فِي وُجُوبِ الْكَفَّارَةِ عَلَيْهِ » (al-Ḥaṭṭāb), au sujet de celui qui savait que c'était interdit." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "437" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 531 (Shamela 21604, page 530) ; témoins : al-Kharashī et al-ʿAdawī (91/610–611) ; al-Mawwāq (21611/1020 et 1027) ; ʿUlaysh (21614/664–666)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-02",
    kitab: "saw", bab: "01", fasl: "05", ordre: 2,
    titre: "Ni pour celui qui ne s'est lavé qu'après l'aube, et a cru son jeûne perdu",
    titre_ar: "أَوْ لَمْ يَغْتَسِلْ إلَّا بَعْدَ الْفَجْرِ",
    objectif: "Savoir que se laver après l'aube ne casse pas le jeûne.",
    matn: "أَوْ لَمْ يَغْتَسِلْ إلَّا بَعْدَ الْفَجْرِ",
    regle_pratique: "Tu devais te laver, et tu ne l'as fait qu'après l'aube ? Ton jeûne est bon : continue. Si tu as mangé parce que tu le croyais perdu, tu rattrapes ce jour, sans expier.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape, si l'on a mangé. On n'expie pas, si l'on se croyait autorisé."
    },
    explication: "Après un rapport, un rêve ou la fin des règles, il faut faire le غُسْل (ghousl), le grand lavage. On s'est endormi, et l'aube est passée. Le jeûne est-il perdu ? Non. Il suffisait d'avoir décidé de jeûner avant l'aube, et, pour une femme, que ses règles soient finies. Certains l'ignorent et se mettent à manger. Ils ont tort, mais leur erreur a une base réelle : ils n'étaient vraiment pas lavés. C'est donc une excuse proche. Elle est un peu moins solide que celle de l'oubli, remarque Ibn ʿAbd as-Salām. Car ici, le jeûne n'avait aucun problème.",
    aqwal: [
      { auteur: "La Mudawwana (Ibn Bashīr, par al-Mawwāq)", avis: "Une femme voit la fin de ses règles la nuit, ne se lave pas, croit que son jeûne ne compte pas, et mange : elle n'expie pas.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "L'excuse est moins solide que la précédente. On pourrait donc imaginer un désaccord, mais il n'en cite pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est l'un des exemples d'excuse proche, « فَلَا كَفَّارَةَ عَلَيْهِ », on n'expie pas (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-ʿAdawī rappelle que, pour l'école et pour les autres imams, ce jeûne est valable."
    ],
    exemple: "Ludmila se réveille à neuf heures. Ses règles se sont terminées hier soir, elle avait décidé de jeûner, mais elle ne s'est pas lavée. « Zut, mon jeûne ne compte pas. » Elle ouvre un paquet de biscuits, puis hésite et appelle une amie. « Range les biscuits ! Lave-toi, fais ta prière, et continue. Ton jeûne est bon. »",
    erreurs_frequentes: [
      "Croire qu'il faut s'être lavé avant l'aube pour jeûner.",
      "Manger d'abord, et poser la question ensuite.",
      "Retarder son lavage au point de manquer la prière de l'aube."
    ],
    termes: [
      { ar: "غُسْل", translit: "ghousl", def: "Lavage majeur : purification de tout le corps, distincte des ablutions." }
    ],
    quiz: [
      { q: "Tu t'es lavé après l'aube seulement. Tu avais décidé de jeûner. Ton jeûne compte-t-il ?", choix: ["Non, et il faut expier", "Oui, mais il faut le rattraper", "Oui", "Non"], bonne: 2, explication: "« فَصَوْمُهُ صَحِيحٌ عِنْدَنَا » (al-ʿAdawī) : pour l'école, ce jeûne est valable." },
      { q: "Quelqu'un l'ignorait, a cru son jeûne perdu et a mangé. Que doit-il ?", choix: ["Rattraper et expier", "Expier seulement", "Rien", "Rattraper, sans expier"], bonne: 3, explication: "« فَعَلَيْهِ الْقَضَاءُ وَلَا كَفَّارَةَ عَلَيْهِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Octave se réveille après l'aube, sans s'être lavé depuis la veille. Il voulait jeûner. Que fait-il ?", choix: ["Il expie", "Il se lave et continue de jeûner", "Il attend le lendemain", "Il mange et rattrape"], bonne: 1, explication: "« أَوْ لَمْ يَغْتَسِلْ إلَّا بَعْدَ الْفَجْرِ » (Khalīl) : se laver après l'aube n'autorise pas à manger." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "437" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 531 (Shamela 21604, page 530) ; témoins : al-Kharashī et al-ʿAdawī (91/610) ; al-Mawwāq (21611/1020 et 1028) ; ʿUlaysh (21614/665)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-03",
    kitab: "saw", bab: "01", fasl: "05", ordre: 3,
    titre: "Ni pour celui qui a mangé tout près de l'aube",
    titre_ar: "أَوْ تَسَحَّرَ قُرْبَهُ",
    objectif: "Savoir ce qu'il en est quand on a mangé juste avant l'aube.",
    matn: "أَوْ تَسَحَّرَ قُرْبَهُ",
    regle_pratique: "Manger juste avant l'aube ne casse pas le jeûne : continue ta journée. Si tu romps parce que tu crois ton jeûne perdu, tu rattrapes. Et selon l'avis retenu, tu expies aussi, sauf si ton repas touchait l'instant même de l'aube.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape et l'on expie, selon l'avis retenu. Pas d'expiation si le repas touchait l'instant de l'aube."
    },
    explication: "Tu avales ta dernière bouchée, et l'appel retentit deux minutes plus tard. Tout va bien : tu as mangé la nuit. Ton سُحُور (souhoûr), le repas de la fin de la nuit, est fini, et ton jeûne commence. Quelqu'un s'est pourtant dit : « C'était trop près, mon jeûne ne vaut rien », et il a déjeuné. Khalīl range son erreur parmi les excuses acceptées. Les commentateurs hésitent à le suivre. Personne n'a jamais dit que manger près de l'aube casse le jeûne : sur quoi s'appuie-t-il ? Le texte ancien, transmis par Abū Zayd, parlait d'un repas pris « dans l'aube ». Là, le doute se comprend. Mais quelques minutes avant ? Al-Dardīr répond que l'excuse ne tient pas.",
    aqwal: [
      { auteur: "Khalīl", avis: "Celui qui a mangé près de l'aube et s'est cru autorisé à rompre n'expie pas.", statut: "qawl" },
      { auteur: "Abū Zayd, dans ce qu'il a transmis (par al-Dardīr)", avis: "On n'expie pas quand le repas a été pris dans l'aube.", statut: "non_precise" },
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "Celui qui a mangé en doutant de l'aube rattrape, sans expier.", statut: "non_precise" }
    ],
    muatamad: "Contre le sens apparent de Khalīl : « فَاَلَّذِي تَسَحَّرَ قُرْبَهُ عَلَيْهِ الْكَفَّارَةُ؛ لِأَنَّهُ مِنْ الْبَعِيدِ، وَهُوَ الْمُعْتَمَدُ », celui qui a mangé seulement près de l'aube expie (al-Dardīr).",
    tarjih_hattab: "Il explique la phrase comme Khalīl : on n'expie pas. Mais il juge cette excuse plus faible que les deux précédentes.",
    tanbihat: [],
    divergences: [
      "Al-Dardīr propose un accord : si « près » veut dire « collé à l'aube », Khalīl et le texte ancien disent la même chose.",
      "ʿAbd al-Bāqī attribue l'avis retenu à al-Ḥaṭṭāb. Al-Bannānī, cité par ʿUlaysh, le corrige : al-Ḥaṭṭāb a seulement dit que l'excuse était faible."
    ],
    exemple: "Quatre heures cinquante-huit. Eustache croque sa dernière datte. L'aube est à cinq heures. À midi, un doute le prend : « C'était trop juste ! » Avant d'aller à la cantine, il demande à un collègue plus instruit. « Deux minutes avant, c'est encore la nuit. Continue. » Il a bien fait de demander.",
    erreurs_frequentes: [
      "Croire que le jeûne est gâché si l'on a mangé peu avant l'aube.",
      "Rompre d'abord, et chercher une excuse ensuite."
    ],
    termes: [
      { ar: "سُحُور", translit: "souhoûr", def: "Repas que l'on prend à la fin de la nuit, avant une journée de jeûne." }
    ],
    quiz: [
      { q: "Tu finis de manger trois minutes avant l'aube. Ton jeûne est-il valable ?", choix: ["Oui, mais tu le rattrapes", "Seulement si tu n'as bu que de l'eau", "Oui", "Non"], bonne: 2, explication: "« لَمْ يَقُلْ أَحَدٌ إنَّ مَنْ تَسَحَّرَ قُرْبَ الْفَجْرِ يَبْطُلُ صَوْمُهُ » (al-Kharashī) : personne n'a dit le contraire." },
      { q: "Pourquoi cette excuse est-elle jugée faible ?", choix: ["Le jeûne n'est pas obligatoire", "Personne n'a jamais dit que ce repas casse le jeûne", "L'aube n'existe pas en ville", "Le repas était trop copieux"], bonne: 1, explication: "« وَالْعُذْرُ فِي هَذَا أَضْعَفُ » (al-Ḥaṭṭāb), pour cette raison." },
      { q: "Mise en situation : Radegonde a fini son repas dix minutes avant l'aube. Elle s'est crue libre de rompre, et a déjeuné. Que doit-elle, selon l'avis retenu ?", choix: ["Rien", "Expier seulement", "Rattraper seulement", "Rattraper et expier"], bonne: 3, explication: "« وَهُوَ الْمُعْتَمَدُ » (al-Dardīr) : dix minutes avant, l'excuse ne tient pas." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "437-438" },
    alertes: [
      "Texte de Mawāhib, p. 437–438 : « إِنْ لَمْ يُقِلْ أَحَدٌ » ; lire « إِذْ لَمْ يَقُلْ أَحَدٌ », « car personne n'a dit », comme chez al-Kharashī (n° 1885).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 531 (Shamela 21604, page 530) ; témoins : al-Kharashī et al-ʿAdawī (91/610–611) ; al-Mawwāq (21611/1028) ; ʿUlaysh (21614/665)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-04",
    kitab: "saw", bab: "01", fasl: "05", ordre: 4,
    titre: "Ni pour le voyageur rentré dans la nuit",
    titre_ar: "أَوْ قَدِمَ لَيْلًا",
    objectif: "Savoir ce que doit le voyageur rentré pendant la nuit.",
    matn: "أَوْ قَدِمَ لَيْلًا",
    regle_pratique: "Rentré de voyage pendant la nuit, tu jeûnes le lendemain, comme tout le monde. Si tu as mangé parce que tu te croyais dispensé, tu rattrapes ce jour, sans expier.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape. On n'expie pas, si l'on se croyait dispensé."
    },
    explication: "En voyage, on a le droit de ne pas jeûner. Une fois rentré, ce droit s'arrête. Tu arrives à minuit : l'aube te trouve chez toi, et tu jeûnes. Certains s'imaginent une autre règle : « Il fallait rentrer avant le coucher du soleil. Je suis arrivé la nuit, donc demain ne compte pas. » Personne n'a jamais enseigné cela, dit Ibn ʿAbd as-Salām. L'excuse est faible, mais elle reste un تَأْوِيلٌ قَرِيب (ta'wîl qarîb), une excuse proche : il y avait bien eu un voyage, tout juste terminé.",
    aqwal: [
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "Un homme rentre la nuit et croit que, pour devoir jeûner, il fallait rentrer de jour. Il mange : il n'expie pas.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "Son excuse est plus faible que celles de l'oubli et du lavage, car personne n'a soutenu ce qu'il s'est imaginé.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il a cru ne pas devoir jeûner « صَوْمُ صَبِيحَةِ قُدُومِهِ », le lendemain de son retour, et n'expie pas (al-Dardīr).",
    tarjih_hattab: "Il n'a trouvé aucun désaccord sur ce cas.",
    tanbihat: [],
    divergences: [],
    exemple: "Le train de Baudouin arrive à vingt-trois heures. Trois jours de voyage, trois jours sans jeûner : il en avait le droit. Le lendemain matin, son réveil sonne avant l'aube. « Je suis encore un peu en voyage, non ? » marmonne-t-il. « Non, répond sa femme. Tu es dans ton lit. Mange maintenant, tu jeûnes tout à l'heure. »",
    erreurs_frequentes: [
      "Croire que le lendemain du retour est encore un jour de voyage.",
      "Oublier de rattraper aussi les jours de voyage."
    ],
    termes: [
      { ar: "تَأْوِيلٌ قَرِيب", translit: "ta'wîl qarîb", def: "Excuse « proche » : on s'est cru autorisé à rompre son jeûne, en s'appuyant sur un fait réel. Elle dispense d'expier." }
    ],
    quiz: [
      { q: "Tu rentres de voyage à vingt-trois heures, en ramadan. Que fais-tu le lendemain ?", choix: ["Tu jeûnes l'après-midi", "Tu jeûnes", "Tu choisis", "Tu te reposes sans jeûner"], bonne: 1, explication: "« أَوْ قَدِمَ لَيْلًا » (Khalīl) : se croire dispensé ce jour-là est une erreur." },
      { q: "Un voyageur s'est cru dispensé le lendemain de son retour, et a mangé. Que doit-il ?", choix: ["Rattraper, sans expier", "Rien, il était en voyage", "Expier seulement", "Rattraper et expier"], bonne: 0, explication: "« فَعَلَيْهِ الْقَضَاءُ وَلَا كَفَّارَةَ عَلَيْهِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Clothilde rentre à deux heures du matin. Elle sait qu'elle doit jeûner, mais elle est fatiguée, et déjeune exprès. A-t-elle une excuse proche ?", choix: ["Oui, elle était en voyage", "Non, elle savait", "Oui, elle est rentrée la nuit", "Oui, il était tard"], bonne: 1, explication: "« فَظَنُّوا الْإِبَاحَةَ » (Khalīl) : l'excuse ne vaut que pour celui qui se croyait autorisé." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "438" },
    alertes: [
      "La fatigue simple n'est pas une maladie. Celui qui se sent vraiment mal suit une autre règle, vue plus loin (saw-01-06).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 531 (Shamela 21604, page 530) ; témoins : al-Kharashī et al-ʿAdawī (91/611) ; al-Mawwāq (21611/1020) ; ʿUlaysh (21614/665)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-05",
    kitab: "saw", bab: "01", fasl: "05", ordre: 5,
    titre: "Ni pour celui dont le voyage était trop court",
    titre_ar: "أَوْ سَافَرَ دُونَ الْقَصْرِ",
    objectif: "Savoir ce que doit celui dont le voyage était trop court.",
    matn: "أَوْ سَافَرَ دُونَ الْقَصْرِ",
    regle_pratique: "Un petit trajet ne permet pas de ne pas jeûner : il faut un long voyage. Si tu t'es cru dispensé pour un trajet trop court, tu rattrapes ce jour, sans expier.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape. On n'expie pas, si l'on se croyait autorisé."
    },
    explication: "Tous les déplacements ne sont pas des voyages. Pour avoir le droit de ne pas jeûner, il faut au moins la مَسَافَةُ الْقَصْرِ (masâfatou l-qasr), la distance qui permet aussi de raccourcir la prière. Celui qui va dans la ville voisine jeûne donc normalement. Et s'il s'est trompé ? Al-Kharashī prend l'exemple d'un berger parti faire paître ses bêtes : il se croit en voyage et ne jeûne pas. Son excuse est plus solide que les trois précédentes, dit al-Ḥaṭṭāb. Car certains savants ont vraiment permis de ne pas jeûner pour un court trajet.",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "L'excuse est plus forte que les trois précédentes, car certains ont soutenu cet avis.", statut: "non_precise" },
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "Un berger s'éloigne et croit être en voyage : il n'expie pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَظَنَّ إبَاحَةَ الْفِطْرِ فَبَيَّتَهُ », il s'est cru autorisé et a décidé dès la nuit de ne pas jeûner ; il n'expie pas (al-Dardīr).",
    tarjih_hattab: "Celui qui avait commencé la journée en jeûnant chez lui, puis part pour un court trajet et rompt, est dans un autre cas : l'expiation y est discutée, et plus facile encore à demander que pour un long voyage.",
    tanbihat: [],
    divergences: [],
    exemple: "Un samedi de ramadan, Zoltan va voir sa grand-mère à trente minutes de route. La veille, il s'est dit : « Demain, je voyage, je ne jeûne pas. » À midi, il partage le gratin. « Et ton jeûne ? — Je suis en voyage, mamie ! — En voyage ? Tu es venu en chaussons ! » Il rattrapera ce jour, et ne recommencera pas.",
    erreurs_frequentes: [
      "Appeler « voyage » le moindre déplacement.",
      "Rompre en route sans avoir vérifié la distance."
    ],
    termes: [
      { ar: "مَسَافَةُ الْقَصْرِ", translit: "masâfatou l-qasr", def: "Distance à partir de laquelle un voyageur peut raccourcir sa prière." }
    ],
    quiz: [
      { q: "Tu fais vingt minutes de voiture, en ramadan. Peux-tu ne pas jeûner ?", choix: ["Non, le trajet est trop court", "Oui, si tu conduis", "Oui, si tu rattrapes", "Oui, c'est un voyage"], bonne: 0, explication: "« دُونَ مَسَافَةِ الْقَصْرِ » (al-Ḥaṭṭāb) : en dessous de cette distance, on jeûne." },
      { q: "Pourquoi cette excuse est-elle plus solide que les trois précédentes ?", choix: ["Le berger était pauvre", "Le trajet était fatigant", "Des savants ont vraiment soutenu cet avis", "Il faisait chaud"], bonne: 2, explication: "« إِذْ قَدْ ذَهَبَ بَعْضُهُمْ إِلَى أَنَّ ذَلِكَ يُبِيحُ الْإِفْطَارَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Bérénice part travailler dans la ville voisine. Elle se croit en voyage et décide, la nuit, de ne pas jeûner. Que doit-elle ?", choix: ["Rien", "Expier seulement", "Rattraper et expier", "Rattraper, sans expier"], bonne: 3, explication: "« فَعَلَيْهِ الْقَضَاءُ وَلَا كَفَّارَةَ عَلَيْهِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "438" },
    alertes: [
      "La distance exacte est traitée au chapitre de la prière du voyageur. Les règles du jeûne en voyage viennent dans la partie suivante (saw-01-06).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 531–532 (Shamela 21604, pages 530–531) ; témoins : al-Kharashī et al-ʿAdawī (91/611) ; al-Mawwāq (21611/1020 et 1028) ; ʿUlaysh (21614/665)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-06",
    kitab: "saw", bab: "01", fasl: "05", ordre: 6,
    titre: "Ni pour celui qui a vu en plein jour la lune de la fête",
    titre_ar: "أَوْ رَأَى شَوَّالًا نَهَارًا",
    objectif: "Savoir ce que doit celui qui a rompu en voyant la lune en plein jour.",
    matn: "أَوْ رَأَى شَوَّالًا نَهَارًا",
    regle_pratique: "Tu vois la lune de la fête en plein jour, le trentième jour du ramadan ? Continue de jeûner jusqu'au soir. Si tu as rompu parce que tu croyais que la fête était arrivée, tu rattrapes ce jour, sans expier.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape. On n'expie pas, si l'on croyait que c'était la fête."
    },
    explication: "Trentième jour du ramadan, treize heures. Un mince croissant se montre dans le ciel. C'est celui de شَوَّال (chawwâl), le mois de la fête ! « Il était donc là hier soir, se dit-on, et c'est déjà la fête. » Erreur : la lune vue de jour compte pour la nuit qui vient. On finit sa journée. Pourtant, celui qui a rompu de bonne foi a une excuse proche. Il avait vraiment vu la lune. Khalīl ne fait pas de différence entre le matin et l'après-midi. Celui qui l'a vue avant midi est encore plus excusable, note al-Ḥaṭṭāb : des savants ont permis de rompre dans ce cas.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Des gens ont vu la lune à midi, le trentième jour, et ont rompu : ils rattrapent seulement, car ils se croyaient autorisés.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَاعْتَقَدَ أَنَّهُ يَوْمُ عِيدٍ », il a cru que c'était le jour de la fête, et n'expie pas (al-Dardīr).",
    tarjih_hattab: "Avant ou après midi, on n'expie pas : c'est ce qui ressort du texte. Celui qui l'a vue avant midi a une excuse encore plus nette.",
    tanbihat: [],
    divergences: [
      "Pour al-Kharashī aussi, l'heure ne change rien."
    ],
    exemple: "Sur la plage, un trentième jour de ramadan, Siméon pointe le ciel : « Regardez, la lune ! C'est la fête ! » Les enfants sautent de joie, il ouvre une bouteille d'eau et boit. Une vieille dame sourit : « Mon petit, elle annonce ce soir, pas ce matin. » Siméon repose la bouteille. Il lui restait six heures.",
    erreurs_frequentes: [
      "Croire que la lune vue de jour appartient à la nuit passée.",
      "Annoncer la fête aux autres sans avoir vérifié."
    ],
    termes: [
      { ar: "شَوَّال", translit: "chawwâl", def: "Le mois qui suit le ramadan ; son premier jour est celui de la fête." }
    ],
    quiz: [
      { q: "Le trentième jour du ramadan, tu vois la lune à quatorze heures. Que fais-tu ?", choix: ["Tu continues de jeûner jusqu'au soir", "Tu arrêtes, sans rien devoir", "Tu fêtes l'Aïd tout de suite", "Tu manges, puis tu expies"], bonne: 0, explication: "« فَظَنَّ أَنَّ ذَلِكَ يُبِيحُ لَهُ الْإِفْطَارَ » (al-Ḥaṭṭāb) : croire que cela permet de rompre est une erreur." },
      { q: "Des gens ont rompu en la voyant, sûrs que c'était la fête. Que doivent-ils ?", choix: ["Rien", "Rattraper et expier", "Jeûner deux mois", "Rattraper, sans expier"], bonne: 3, explication: "« إنَّمَا عَلَيْهِمْ الْقَضَاءُ » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Mise en situation : Clovis a vu la lune à dix heures, le trentième jour, et a cru que c'était la fête. Il a mangé. Son excuse est-elle acceptée ?", choix: ["Oui, et il ne rattrape pas", "Non, il expie", "Oui, il rattrape sans expier", "Non, il fallait la voir l'après-midi"], bonne: 2, explication: "« وَسَوَاءٌ رَآهُ قَبْلَ الزَّوَالِ، أَوْ بَعْدَهُ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "438" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 531 (Shamela 21604, page 530) ; témoins : al-Kharashī et al-ʿAdawī (91/611) ; al-Mawwāq (21611/1028–1029) ; ʿUlaysh (21614/665)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-07",
    kitab: "saw", bab: "01", fasl: "05", ordre: 7,
    titre: "À condition d'avoir vraiment cru que c'était permis",
    titre_ar: "فَظَنُّوا الْإِبَاحَةَ",
    objectif: "Savoir quand une excuse proche dispense vraiment d'expier.",
    matn: "فَظَنُّوا الْإِبَاحَةَ",
    regle_pratique: "Les six excuses que nous venons de voir ne valent que si tu croyais sincèrement que c'était permis. Si tu savais que non, ou si tu avais un doute, tu expies. Dans le doute, demande avant de rompre.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Celui qui savait, ou qui doutait, rattrape et expie."
    },
    explication: "L'إِبَاحَة (ibâha), c'est le fait qu'une chose soit permise. Khalīl termine sa liste par une condition : « ils ont cru que c'était permis ». Deux personnes font la même chose, et n'ont pas la même dette. L'une était convaincue d'avoir le droit : elle s'est trompée, elle n'expie pas. L'autre se disait : « Est-ce que j'ai le droit ? Je ne sais pas… Tant pis ! » Elle expie. Le doute devait l'arrêter. Celui qui s'est trompé sincèrement a-t-il commis un péché ? Sans doute pas, répond al-Ḥaṭṭāb, d'après Ibn Rushd : il n'a voulu faire aucun mal, et Dieu pardonne l'erreur et l'oubli.",
    aqwal: [
      { auteur: "Ibn Rushd (par al-Ḥaṭṭāb)", avis: "L'avis le plus clair est que l'on n'expie pas. L'expiation efface un péché, et celui qui s'est trompé de bonne foi n'a pas péché.", statut: "rajih" },
      { auteur: "Certains, dont Ibn Rushd explique l'avis (par al-Ḥaṭṭāb)", avis: "Il faut expier dans certains cas : quand on ne sait pas une chose que chacun doit savoir, on s'arrête et on demande.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنْ عَلِمُوا الْحُرْمَةَ أَوْ شَكُّوا فِيهَا فَعَلَيْهِمْ الْكَفَّارَةُ », s'ils savaient que c'était interdit, ou en doutaient, ils expient (al-Dardīr).",
    tarjih_hattab: "Celui qui doutait expie, et plus encore celui qui n'avait qu'une vague idée que c'était permis. Celui qui en était convaincu n'a sans doute pas péché.",
    tanbihat: [
      "Un autre cas proche : on annonce en pleine journée que le ramadan a commencé. Quelqu'un croit ne pas devoir s'arrêter de manger, et continue. Il n'expie pas."
    ],
    divergences: [
      "A-t-on péché quand on s'est trompé sincèrement ? Al-ʿAdawī penche pour le oui : personne ne doit agir sans connaître la règle.",
      "Cette liste n'est pas fermée. Ce qui compte, c'est de s'appuyer sur un fait réel (al-Dasūqī et ʿUlaysh)."
    ],
    exemple: "Deux sœurs sont rentrées de voyage la même nuit, et ont mangé le lendemain. Faustine était sûre d'avoir encore ce droit. Gilberte avait un doute, et s'est dit : « Je demanderai après. » Même gâteau, même table. Faustine rattrape. Gilberte rattrape et expie. Une question posée à temps lui aurait suffi.",
    erreurs_frequentes: [
      "Agir dans le doute, et demander après.",
      "Inventer une excuse à laquelle on ne croyait pas soi-même."
    ],
    termes: [
      { ar: "إِبَاحَة", translit: "ibâha", def: "Permission : statut de l'acte neutre (mubāḥ)." }
    ],
    quiz: [
      { q: "Tu doutes que ce soit permis, et tu romps quand même un jour de ramadan. Que dois-tu ?", choix: ["Demander pardon seulement", "Rattraper et expier", "Rattraper seulement", "Rien"], bonne: 1, explication: "« أَنَّهُمْ لَوْ شَكُّوا فِي الْإِبَاحَةِ لَزِمَتْهُمُ الْكَفَّارَةُ » (al-Ḥaṭṭāb)." },
      { q: "Celui qui s'est trompé sincèrement a-t-il péché, selon al-Ḥaṭṭāb ?", choix: ["Sans doute pas", "Seulement en ramadan", "Oui, gravement", "Oui, s'il a beaucoup mangé"], bonne: 0, explication: "« فَالظَّاهِرُ أَنَّهُ لَا إِثْمَ عَلَيْهِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Théodore hésite. A-t-il encore le droit de manger, après son retour de voyage ? Que lui conseilles-tu ?", choix: ["De manger un peu seulement", "De manger, puis de demander", "De tirer au sort", "De s'abstenir, et de demander"], bonne: 3, explication: "« أَنْ يَتَوَقَّفَ حَتَّى يَسْأَلَ » (Ibn Rushd, par al-Ḥaṭṭāb) : s'arrêter jusqu'à ce que l'on ait demandé." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "438" },
    alertes: [
      "Texte de Mawāhib, p. 438 : « وَمَنْ تَأَوَّلَ فَهِمَ بِذَنَبٍ » ; lire sans doute « فَلَمْ يُذْنِبْ », « n'a pas péché », d'après la suite de la phrase (n° 1886).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 532 (Shamela 21604, page 531) ; témoins : al-Kharashī et al-ʿAdawī (91/611) ; al-Mawwāq (21611/1020) ; ʿUlaysh (21614/665–666)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-08",
    kitab: "saw", bab: "01", fasl: "05", ordre: 8,
    titre: "Une excuse qui ne repose sur rien ne dispense pas d'expier",
    titre_ar: "بِخِلَافِ بَعِيدِ التَّأْوِيلِ",
    objectif: "Savoir reconnaître une excuse qui ne tient pas.",
    matn: "بِخِلَافِ بَعِيدِ التَّأْوِيلِ",
    regle_pratique: "Une excuse qui ne repose sur aucun fait réel ne te dispense pas d'expier, même si tu y croyais. Tu rattrapes le jour, et tu expies.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape et l'on expie."
    },
    explication: "Il y a l'excuse proche, et il y a le تَأْوِيلٌ بَعِيد (ta'wîl baʿîd), l'excuse éloignée. Comment les distinguer ? Demande-toi : quand j'ai rompu, sur quoi est-ce que je m'appuyais ? Sur quelque chose qui était arrivé, comme un oubli ou un voyage ? L'excuse est proche. Sur quelque chose qui n'existait pas encore, comme une fièvre que j'attendais pour l'après-midi ? Elle est éloignée. Al-Dasūqī ajoute un second cas : un fait bien réel, mais que la Loi n'accepte pas comme excuse. Khalīl donne cinq exemples, que nous verrons dans les fiches suivantes. Les savants ne sont pas d'accord sur tous.",
    aqwal: [
      { auteur: "Avis répandu (Ibn Bashīr, par al-Mawwāq)", avis: "Celui qui s'appuie sur une cause qui n'existe pas doit expier.", statut: "mashhur" },
      { auteur: "Ibn ʿAbd as-Salām et Khalīl (par al-Ḥaṭṭāb)", avis: "L'excuse éloignée est celle qui s'appuie sur une cause absente.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : elle s'appuie sur « أَمْرٍ مَعْدُومٍ فَلَا يَنْفَعُ », une chose qui n'existe pas, et ne sert à rien (al-Dardīr).",
    tarjih_hattab: "Cette définition ne convient pas à tous les exemples que donne Khalīl.",
    tanbihat: [],
    divergences: [
      "Al-Dasūqī complète la définition : l'excuse est éloignée aussi quand le fait existe, mais que la Loi ne l'admet pas."
    ],
    exemple: "Deux collègues se confient. « J'ai mangé, dit Fabrice, parce que j'avais oublié, et j'ai cru que c'était fichu. » « Moi, dit Gaétane, parce que je sentais que j'allais être malade. » Elle ne l'était pas encore. Le premier s'appuyait sur un fait, la seconde sur une crainte. Lui n'expie pas. Elle, si.",
    erreurs_frequentes: [
      "Croire que la sincérité suffit toujours.",
      "Prendre une crainte pour un fait."
    ],
    termes: [
      { ar: "تَأْوِيلٌ بَعِيد", translit: "ta'wîl baʿîd", def: "Excuse « éloignée » : on s'est cru autorisé à rompre son jeûne, sans s'appuyer sur un fait réel. Elle ne dispense pas d'expier." }
    ],
    quiz: [
      { q: "Qu'est-ce qu'une excuse éloignée ?", choix: ["Une excuse venue d'un pays lointain", "Une excuse que personne ne croit", "Une excuse qui s'appuie sur une chose qui n'existe pas", "Une excuse donnée trop tard"], bonne: 2, explication: "« مَا اسْتَنَدَ إِلَى سَبَبٍ غَيْرِ مَوْجُودٍ » (al-Ḥaṭṭāb)." },
      { q: "Celui qui a une excuse éloignée doit-il expier ?", choix: ["Oui", "Non", "Seulement la moitié", "Non, s'il est sincère"], bonne: 0, explication: "« أَيْ فَإِنَّ عَلَيْهِ الْكَفَّارَةَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Hilaire est en bonne santé. Il mange le matin, parce qu'il pense tomber malade l'après-midi. Son excuse est-elle proche ou éloignée ?", choix: ["Ni l'une ni l'autre", "Proche, il n'expie pas", "Proche, s'il tombe malade", "Éloignée, il expie"], bonne: 3, explication: "« لِأَنَّهُ مُسْتَنِدٌ لِسَبَبٍ لَمْ يُوجَدْ بَعْدُ » (al-Ḥaṭṭāb), au sujet de celui qui attend sa fièvre." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "438" },
    alertes: [
      "Texte : « بِخِلَافٍ » dans Mawāhib, « بِخِلَافِ » ailleurs ; même sens (n° 1839).",
      "L'exemple parle d'une personne en bonne santé. Celle qui est malade, ou qui craint vraiment pour sa santé, demande conseil à un médecin et suit d'autres règles, vues plus loin (saw-01-06).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 532 (Shamela 21604, page 531) ; témoins : al-Kharashī et al-ʿAdawī (91/611) ; al-Mawwāq (21611/1029) ; ʿUlaysh (21614/666)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-331 */
]);
