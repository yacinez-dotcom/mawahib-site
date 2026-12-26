/* Données — Kitāb al-Ṣiyām, bāb 01 (saw-01) : « بَابٌ يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ » — partie 5 — v1.2
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : saw-01-05 (ceux qui se sont crus autorisés à rompre ; ce qui n'oblige pas à rattraper).
   v1.0 : unité 331 — saw-01-05-01 à -08, les excuses proches (Mawāhib, t. 2, p. 437–438 ; al-Dardīr / al-Dasūqī,
          t. 1, p. 531–532) (2026-12-27) ; n° 1885 et 1886 ; témoins : al-Kharashī et al-ʿAdawī (91/610–611),
          al-Mawwāq (21611/1020 et 1026–1029), ʿUlaysh (21614/664–666).
   v1.1 : unité 332 — saw-01-05-09 à -14, les excuses éloignées, et ce que l'on ne peut pas éviter (Mawāhib, t. 2,
          p. 438–441 ; al-Dardīr / al-Dasūqī, t. 1, p. 532–533) (2026-12-27) ; n° 1887 et 1888.
   v1.2 : unité 333 — saw-01-05-15 à -15d, ce qui n'oblige pas à rattraper (fin), et la synthèse saw-01-05-syn
          (Mawāhib, t. 2, p. 441–442 ; al-Dardīr / al-Dasūqī, t. 1, p. 533–534) (2026-12-27) ; n° 1889. Fin de la partie saw-01-05. */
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
  },
  /* FIN-UNITE-331 */
  /* Unité 332 — saw-01-05-09 à -14 : les excuses éloignées ; ce que l’on ne peut pas éviter */
  {
    id: "saw-01-05-09",
    kitab: "saw", bab: "01", fasl: "05", ordre: 9,
    titre: "Comme celui qui a vu la lune et que l'on n'a pas cru",
    titre_ar: "كَرَاءٍ وَلَمْ يُقْبَلْ",
    objectif: "Savoir ce que doit celui qui a vu la lune et que l'on n'a pas cru.",
    matn: "كَرَاءٍ وَلَمْ يُقْبَلْ",
    regle_pratique: "Tu as vu la lune du ramadan, tu l'as dit, et l'on ne t'a pas cru ? Jeûne quand même. Si tu manges parce que ta parole a été écartée, tu rattrapes ce jour et tu expies, selon l'avis répandu.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape et l'on expie, selon l'avis répandu."
    },
    explication: "C'est le premier exemple de تَأْوِيلٌ بَعِيد (ta'wîl baʿîd), l'excuse éloignée. Un homme voit le croissant. Il va le dire au juge, qui écarte son témoignage. « Puisqu'on ne me croit pas, demain n'est pas le ramadan. » Il mange. Son excuse ne tient pas, répond l'avis répandu : il a vu de ses yeux. S'il est allé jusqu'au juge, c'est qu'il était sûr de lui. Mais la question est disputée. Ashhab le dispense d'expier : le refus du juge est un fait bien réel. Al-Ḥaṭṭāb trouve cet avis plus clair que l'autre.",
    aqwal: [
      { auteur: "Avis répandu : Ibn al-Qāsim (par al-Ḥaṭṭāb et al-Dasūqī)", avis: "Il expie.", statut: "mashhur" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Il n'expie pas.", statut: "qawl" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "Cette excuse est plus proche que celle du voyageur rentré dans la nuit, que l'on accepte pourtant.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Il présente l'absence d'expiation comme l'avis de l'école. Ibn Yūnus semble aller dans le même sens.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَظَنَّ إبَاحَةَ الْفِطْرِ فَأَفْطَرَ فَعَلَيْهِ الْكَفَّارَةُ », il s'est cru autorisé, a mangé, et doit expier (al-Dardīr).",
    tarjih_hattab: "L'avis d'Ashhab, qui n'en demande pas, lui paraît le plus clair. Cette excuse est même plus proche que celle du repas pris juste avant l'aube.",
    tanbihat: [],
    divergences: [
      "Al-Ujhūrī (par al-Dasūqī) : il s'appuyait sur un fait réel, donc l'excuse n'est pas éloignée. Al-Dasūqī répond : le fait est réel, mais la Loi ne l'accepte pas comme excuse."
    ],
    exemple: "Du haut de la colline, Lancelot a vu le croissant, net et fin. Au village, on lui répond : « Tu as rêvé. » Le lendemain, tout le monde déjeune. Lui, non. Son frère s'étonne : « Mais personne ne t'a cru ! » « Moi, je l'ai vu. » Il jeûne, sans faire d'histoires.",
    erreurs_frequentes: [
      "Se fier à l'avis des autres plutôt qu'à ce que l'on a vu de ses yeux.",
      "Croire que la question ne fait aucun débat."
    ],
    termes: [
      { ar: "تَأْوِيلٌ بَعِيد", translit: "ta'wîl baʿîd", def: "Excuse « éloignée » : on s'est cru autorisé à rompre son jeûne, sans s'appuyer sur un fait réel. Elle ne dispense pas d'expier." }
    ],
    quiz: [
      { q: "Tu as vu la lune du ramadan, et l'on a écarté ta parole. Que fais-tu le lendemain ?", choix: ["Tu jeûnes la moitié du jour", "Tu attends un autre témoin", "Tu jeûnes", "Tu manges, comme les autres"], bonne: 2, explication: "« كَرَاءٍ وَلَمْ يُقْبَلْ » (Khalīl) : il range parmi les mauvaises excuses celle de l'homme que l'on n'a pas cru." },
      { q: "Il a mangé parce que l'on ne l'a pas cru. Que dit l'avis répandu ?", choix: ["Il rattrape et il expie", "Il rattrape seulement", "Il ne doit rien", "Il expie seulement"], bonne: 0, explication: "« وَالْمَشْهُورُ وُجُوبُ الْكَفَّارَةِ » (at-Tawḍīḥ, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Pélagie a vu la lune, seule. Le juge a écarté son témoignage, et elle hésite à jeûner. Que lui dis-tu ?", choix: ["Demande à ses voisins", "Jeûne, tu l'as vue", "Jeûne demain, mais pas toute la journée", "Mange, le juge a tranché"], bonne: 1, explication: "« وَلَيْسَ بَعْدَ الْعِيَانِ بَيَانٌ » (ʿUlaysh) : après avoir vu de ses yeux, on n'a plus besoin de preuve." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "438-439" },
    alertes: [
      "Texte : « ص » de Mawāhib, « وَلَمْ يُقْبِلْ » ; lire « وَلَمْ يُقْبَلْ », « et n'a pas été cru », comme ailleurs (n° 1840).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 532 (Shamela 21604, page 531) ; témoins : al-Kharashī et al-ʿAdawī (91/611) ; al-Mawwāq (21611/1029) ; ʿUlaysh (21614/666)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-10",
    kitab: "saw", bab: "01", fasl: "05", ordre: 10,
    titre: "Ou qui mange parce qu'il attend sa fièvre, ou ses règles, même si elles viennent ensuite",
    titre_ar: "لِحُمَّى ثُمَّ حُمَّ أَوْ لِحَيْضٍ ثُمَّ حَصَلَ",
    objectif: "Savoir qu'une fièvre ou des règles que l'on attend ne permettent pas encore de manger.",
    matn: "لِحُمَّى ثُمَّ حُمَّ أَوْ لِحَيْضٍ ثُمَّ حَصَلَ",
    regle_pratique: "Tes règles, ou ta fièvre habituelle, doivent arriver aujourd'hui ? Commence ta journée en jeûnant, si tu en es capable. Tu mangeras quand elles seront là. Si tu as mangé avant, par avance, tu rattrapes et tu expies, selon l'avis répandu.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape et l'on expie, même si la fièvre ou les règles arrivent ensuite."
    },
    explication: "Une femme sait que ses règles viendront aujourd'hui. Un malade attend sa حُمَّى (hoummâ), sa fièvre, qui revient tous les trois jours. Chacun se dit : « Autant manger dès ce matin. » Et ils avaient raison : à quinze heures, tout arrive comme prévu ! Doivent-ils expier quand même ? Oui, selon l'avis répandu. Ibn Yūnus explique : au moment où ils ont mangé, il n'y avait encore rien. Cela pouvait venir, ou ne pas venir. L'excuse s'appuyait sur l'avenir. Il aurait suffi d'attendre que cela commence. Dès que les règles sont là, on ne jeûne plus. Pour la maladie, les règles viennent plus loin.",
    aqwal: [
      { auteur: "Avis répandu (par al-Ḥaṭṭāb) ; la Mudawwana (par al-Mawwāq)", avis: "Dans les deux cas, on rattrape et l'on expie.", statut: "mashhur" },
      { auteur: "Ibn ʿAbd al-Ḥakam (par al-Ḥaṭṭāb)", avis: "On n'expie pas : l'excuse est proche. Ibn Yūnus juge cet avis plus logique (par al-Mawwāq).", statut: "qawl" }
    ],
    muatamad: "Confirmé : même « ثُمَّ حَصَلَ الْحَيْضُ بَعْدَ فِطْرِهَا », si les règles viennent après qu'elle a mangé, elle expie ; et plus encore si elles ne viennent pas (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Elle a mangé exprès, puis découvre que ses règles avaient commencé avant : elle n'expie pas, selon l'avis retenu (al-Dasūqī). Elle n'était déjà plus tenue de jeûner."
    ],
    exemple: "L'application de Marjolaine annonce ses règles pour aujourd'hui. Elle hésite devant la cafetière, puis la repose. « On verra bien. » Elles arrivent à onze heures. Elle se sert alors son café, l'esprit tranquille. Ce jour est à rattraper, comme les suivants, et elle n'a rien à expier.",
    erreurs_frequentes: [
      "Rompre par avance, parce que l'on « sait » que ses règles arrivent.",
      "Se fier à un calendrier plutôt qu'à ce qui s'est vraiment produit."
    ],
    termes: [
      { ar: "حُمَّى", translit: "hoummâ", def: "Fièvre." }
    ],
    quiz: [
      { q: "Tu attends tes règles pour aujourd'hui, mais rien n'a commencé. Peux-tu manger dès le matin ?", choix: ["Oui, elles vont venir", "Oui, si l'application le dit", "Oui, si tu rattrapes", "Non, tu commences la journée en jeûnant"], bonne: 3, explication: "« لِأَنَّهُ مُسْتَنِدٌ لِسَبَبٍ لَمْ يُوجَدْ بَعْدُ » (al-Ḥaṭṭāb) : la raison n'existe pas encore." },
      { q: "Elle a mangé le matin, et ses règles sont venues l'après-midi. Que doit-elle, selon l'avis répandu ?", choix: ["Rien, elle avait raison", "Rattraper seulement", "Rattraper et expier", "Expier seulement"], bonne: 2, explication: "« فَعَلَيْهَا الْقَضَاءُ وَالْكَفَّارَةُ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Romane a jeûné ce matin. Ses règles arrivent à treize heures. Que fait-elle ?", choix: ["Elle attend le lendemain pour manger", "Elle peut manger, et elle rattrapera ce jour", "Elle continue jusqu'au soir", "Elle mange, puis elle expie"], bonne: 1, explication: "Les règles sont là : elle n'est plus tenue de jeûner (fiche saw-01-03-09)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "439" },
    alertes: [
      "Al-Ḥaṭṭāb parle d'un malade capable de jeûner tant que la fièvre n'est pas là. Celui que le jeûne met en danger suit les règles de la maladie (saw-01-06), et l'avis de son médecin.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 532 (Shamela 21604, page 531) ; témoins : al-Kharashī et al-ʿAdawī (91/611) ; al-Mawwāq (21611/1029) ; ʿUlaysh (21614/667)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-11",
    kitab: "saw", bab: "01", fasl: "05", ordre: 11,
    titre: "Ou parce qu'on lui a fait une saignée : un cas discuté",
    titre_ar: "أَوْ حِجَامَةٍ",
    objectif: "Savoir si l'on expie quand on a rompu à cause d'une saignée.",
    matn: "أَوْ حِجَامَةٍ",
    regle_pratique: "Une saignée ne casse pas ton jeûne. Si tu as mangé parce que tu croyais le contraire, tu rattrapes ce jour, sans expier : c'est l'avis retenu.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape, sans expier, selon l'avis retenu."
    },
    explication: "La حِجَامَة (hijâma) est une pose de ventouses qui tire un peu de sang. Elle fatigue, mais ne rompt pas le jeûne. D'où vient alors l'erreur ? D'un hadith : « Celui qui pose les ventouses et celui qui les reçoit ont rompu leur jeûne. » Quelqu'un le lit, le prend au pied de la lettre, et déjeune. Pour Khalīl, l'excuse ne tient pas. Presque tous les commentateurs lui répondent : si une parole du Prophète n'est pas un appui réel, qu'est-ce qui le sera ? Les savants comprennent toutefois ce hadith autrement. Il veut dire que ces deux personnes risquent de devoir rompre : l'une par faiblesse, l'autre en avalant du sang. Et le Prophète lui-même a reçu des ventouses en jeûnant.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Celui qui s'est cru autorisé à manger rattrape seulement.", statut: "rajih" },
      { auteur: "Ibn Ḥabīb et Aṣbagh (par al-Ḥaṭṭāb)", avis: "L'excuse est éloignée. Ibn Ḥabīb demande d'expier.", statut: "qawl" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "L'avis le plus clair est de ne pas expier : celui qui s'est trompé de bonne foi n'a pas péché.", statut: "rajih" }
    ],
    muatamad: "Contre le texte de Khalīl : « وَالْمُعْتَمَدُ فِي هَذَا عَدَمُ الْكَفَّارَةِ؛ لِأَنَّهُ مِنْ الْقَرِيبِ », l'avis retenu est de ne pas expier, car l'excuse est proche (al-Dardīr).",
    tarjih_hattab: "L'avis d'Ibn al-Qāsim est le plus solide, pour celui qui reçoit les ventouses comme pour celui qui les pose.",
    tanbihat: [
      "Certains savants d'autres écoles disent que la saignée rompt vraiment le jeûne. La grande majorité répond par l'exemple du Prophète.",
      "Autres lectures du hadith : il a été abrogé ; ou il parle d'une récompense diminuée."
    ],
    divergences: [],
    exemple: "Anselme sort d'une séance de ventouses, en ramadan. Sur internet, il tombe sur le hadith. « Alors j'ai rompu ! » Il s'achète un sandwich. Le soir, il en parle à un professeur, qui lui explique le sens de ces mots. « Ton jeûne était bon. Tu rattrapes ce jour, et tu n'expies pas. La prochaine fois, appelle-moi avant le sandwich. »",
    erreurs_frequentes: [
      "Lire un hadith seul, sans demander comment les savants le comprennent.",
      "Croire que perdre un peu de sang rompt le jeûne."
    ],
    termes: [
      { ar: "حِجَامَة", translit: "hijâma", def: "Pose de ventouses avec incisions, pour tirer du sang." }
    ],
    quiz: [
      { q: "Une saignée rompt-elle le jeûne, selon l'école ?", choix: ["Non", "Oui", "Oui, si le sang est abondant", "Oui, seulement en ramadan"], bonne: 0, explication: "« لَا يُفْسِدُ الصَّوْمَ ذَرْعُ قَيْءٍ وَلَا حِجَامَةٌ » (at-Talqīn, par al-Mawwāq)." },
      { q: "Quelqu'un l'a cru, et a mangé. Que doit-il, selon l'avis retenu ?", choix: ["Jeûner deux mois", "Rattraper et expier", "Rien", "Rattraper, sans expier"], bonne: 3, explication: "« فَلَيْسَ عَلَيْهِ إِلَّا الْقَضَاءُ » (Ibn al-Qāsim, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Edwige lit un hadith qui semble dire que son jeûne est rompu. Quelle est la bonne réaction ?", choix: ["Continuer de jeûner, et demander son sens", "Manger tout de suite", "Ne plus jamais jeûner ce jour-là", "Expier par prudence"], bonne: 0, explication: "« وَإِنْ كَانَ غَيْرَ مُرَادٍ » (al-Dasūqī) : le sens apparent n'est pas toujours le sens voulu." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "439-440" },
    alertes: [
      "Les textes parlent de la saignée de leur temps. Ils ne disent rien d'une prise de sang ou d'un don ; la fiche n'en dit rien non plus.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 532 (Shamela 21604, page 531) ; témoins : al-Kharashī et al-ʿAdawī (91/611) ; al-Mawwāq (21611/1029–1030 et 1032) ; ʿUlaysh (21614/667)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-11b",
    kitab: "saw", bab: "01", fasl: "05", ordre: 11,
    titre: "Ou parce qu'il a dit du mal d'un absent",
    titre_ar: "أَوْ غِيبَةٍ",
    objectif: "Savoir que dire du mal d'un absent n'autorise pas à rompre.",
    matn: "أَوْ غِيبَةٍ",
    regle_pratique: "Dire du mal d'un absent est grave, mais ton jeûne n'est pas rompu : continue-le, et demande pardon. Si tu manges en croyant ton jeûne perdu, tu rattrapes et tu expies.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape et l'on expie."
    },
    explication: "La غِيبَة (ghîba), c'est dire du mal de quelqu'un en son absence. L'image est connue : c'est comme manger la chair de son frère. Quelqu'un prend l'image à la lettre : « J'ai mangé de la chair, donc mon jeûne est rompu ! » Et il se met à table. Son excuse est jugée éloignée : il doit expier. Médire est un péché, mais ce n'est pas manger. Al-Ḥaṭṭāb fait pourtant une remarque honnête. Il n'a trouvé que l'avis d'Ibn Ḥabīb sur ce cas. Selon lui, le débat sur la saignée pourrait se poser ici aussi.",
    aqwal: [
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "Celui qui rompt parce qu'il a médit expie : son excuse est éloignée.", statut: "non_precise" },
      { auteur: "At-Talqīn (par al-Mawwāq)", avis: "Médire, rapporter les paroles des gens pour semer la discorde, ou accuser à tort sont des péchés qui ne rompent pas le jeûne.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَالْكَفَّارَةُ؛ لِأَنَّهُ تَأْوِيلٌ بَعِيدٌ », il expie, car l'excuse est éloignée (al-Dardīr).",
    tarjih_hattab: "Il ne tranche pas. Il note seulement qu'il n'a vu que l'avis d'Ibn Ḥabīb, et que le raisonnement tenu pour la saignée peut s'appliquer ici.",
    tanbihat: [
      "Deux savants anciens, Sufyān et Mujāhid, auraient dit que médire rompt le jeûne."
    ],
    divergences: [],
    exemple: "À la pause, Sidonie s'est moquée d'une collègue absente. En revenant à son bureau, elle a honte. « Mon jeûne ne vaut plus rien. Autant manger. » Elle ouvre son tiroir, puis le referme. Elle va plutôt trouver ses amies : « J'ai dit n'importe quoi tout à l'heure. Elle est gentille. » Et elle continue de jeûner.",
    erreurs_frequentes: [
      "Croire qu'un péché annule le jeûne, et s'en servir pour manger.",
      "À l'inverse, penser que médire en jeûnant est sans importance."
    ],
    termes: [
      { ar: "غِيبَة", translit: "ghîba", def: "Dire du mal d'un absent." }
    ],
    quiz: [
      { q: "Tu as médit de quelqu'un en jeûnant. Ton jeûne est-il rompu ?", choix: ["Oui, si la personne l'apprend", "Non, et ce n'est rien", "Oui", "Non, mais c'est un péché"], bonne: 3, explication: "« رُكُوبُ مَأْثَمٍ » (at-Talqīn, par al-Mawwāq) : un tel péché ne rompt pas le jeûne." },
      { q: "Quelqu'un a mangé, croyant son jeûne rompu par ses paroles. Que doit-il ?", choix: ["S'excuser seulement", "Rattraper seulement", "Rattraper et expier", "Rien"], bonne: 2, explication: "« وَلَا يُعْذَرُ بِهَذَا التَّأْوِيلِ » (al-Kharashī) : cette excuse n'est pas acceptée." },
      { q: "Mise en situation : Barnabas regrette ce qu'il a dit d'un ami, pendant qu'il jeûnait. Que fait-il ?", choix: ["Il continue de jeûner, et répare ses paroles", "Il jeûne deux jours de plus, c'est obligatoire", "Il expie tout de suite", "Il mange, c'est perdu"], bonne: 0, explication: "« كَالْغِيبَةِ وَالنَّمِيمَةِ وَالْقَذْفِ » (at-Talqīn, par al-Mawwāq) : elle les cite parmi les péchés qui ne rompent pas le jeûne." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "440" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : al-Ḥaṭṭāb en parle dans son commentaire de la saignée (p. 440).",
      "Texte d'al-Mawwāq (21611/1032) : « وَمُضِيِّهِ عَلَى بَيْتِهِ » ; lire sans doute « نِيَّتِهِ », « et s'il garde son intention » (n° 1887).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 532 (Shamela 21604, page 531) ; témoins : al-Kharashī et al-ʿAdawī (91/611–612) ; al-Mawwāq (21611/1030 et 1032) ; ʿUlaysh (21614/667)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-12",
    kitab: "saw", bab: "01", fasl: "05", ordre: 12,
    titre: "Celui qui expie pour lui-même rattrape aussi le jour",
    titre_ar: "وَلَزِمَ مَعَهَا الْقَضَاءُ إنْ كَانَتْ لَهُ",
    objectif: "Savoir que l'expiation ne remplace pas le rattrapage.",
    matn: "وَلَزِمَ مَعَهَا الْقَضَاءُ إنْ كَانَتْ لَهُ",
    regle_pratique: "Si tu expies pour toi-même, tu rattrapes aussi le jour rompu. Si tu expies pour quelqu'un d'autre, c'est cette personne qui rattrape son jour.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le jour reste dû, même après l'expiation."
    },
    explication: "Soixante pauvres nourris : c'est fait. Tout est réglé ? Pas encore. L'expiation, la كَفَّارَة (kaffâra), répare la faute. Mais il manque toujours un jour à ton ramadan. On doit donc deux choses : réparer, et rendre le jour. Khalīl ajoute : « si elle est pour lui ». Souviens-toi de l'homme qui a forcé sa femme. Il expie pour elle, mais il ne jeûne pas à sa place, car personne ne jeûne pour un autre. Elle rattrape donc son jour, et lui le sien.",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "Celui qui doit une expiation pour lui-même doit aussi rattraper. Quand il expie pour un autre, c'est l'autre qui rattrape.", statut: "non_precise" },
      { auteur: "At-Talqīn (par al-Mawwāq)", avis: "Un jour de ramadan gâché ou abandonné se rattrape, quelle que soit la façon.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَالْقَضَاءُ عَلَى ذَلِكَ الْغَيْرِ », le rattrapage revient à l'autre personne (al-Dardīr).",
    tarjih_hattab: "« Si elle est pour lui » : le mot « lui » désigne celui qui expie. Un commentateur l'avait compris du mois de ramadan ; cette lecture n'a pas de raison d'être.",
    tanbihat: [],
    divergences: [],
    exemple: "Leopold tient une liste sur son frigo. « Expiation : soixante parts. » Il barre la ligne, tout content. Sa fille montre la ligne du dessous : « Et le jour lui-même ? » Il avait oublié ! Il choisit un mardi de novembre, et l'écrit en rouge.",
    erreurs_frequentes: [
      "Croire que tout est réglé une fois les pauvres nourris.",
      "Vouloir rattraper le jour d'une autre personne."
    ],
    termes: [
      { ar: "كَفَّارَة", translit: "kaffâra", def: "Expiation : acte imposé pour réparer certaines fautes, comme nourrir des pauvres ou jeûner." }
    ],
    quiz: [
      { q: "Tu as nourri soixante pauvres pour un jour de ramadan rompu exprès. Que te reste-t-il à faire ?", choix: ["Rien", "Rattraper ce jour", "Nourrir encore dix pauvres", "Jeûner deux mois"], bonne: 1, explication: "« يَلْزَمُهُ مَعَهَا الْقَضَاءُ » (al-Ḥaṭṭāb)." },
      { q: "Pourquoi ne peut-on pas rattraper le jour de quelqu'un d'autre ?", choix: ["Il faudrait payer", "C'est réservé aux parents", "Personne ne jeûne à la place d'un autre", "C'est trop long"], bonne: 2, explication: "« إذْ لَا يَصُومُ أَحَدٌ عَنْ أَحَدٍ » (al-Mawwāq)." },
      { q: "Mise en situation : Hugues expie pour sa femme, qu'il avait forcée. Qui rattrape le jour qu'elle a perdu ?", choix: ["Tous les deux, un demi-jour chacun", "Personne", "Lui", "Elle"], bonne: 3, explication: "« فَالْقَضَاءُ عَلَى الْغَيْرِ لَا عَلَى الْمُكَفِّرِ » (al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "440" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 532 (Shamela 21604, page 531) ; témoins : al-Kharashī et al-ʿAdawī (91/612) ; al-Mawwāq (21611/1030–1032) ; ʿUlaysh (21614/667)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-13",
    kitab: "saw", bab: "01", fasl: "05", ordre: 13,
    titre: "Ce qui obligerait à expier en ramadan oblige à rattraper un jeûne volontaire",
    titre_ar: "وَالْقَضَاءُ فِي التَّطَوُّعِ بِمُوجِبِهَا",
    objectif: "Avoir un repère simple pour savoir si l'on rattrape un jeûne fait en plus.",
    matn: "وَالْقَضَاءُ فِي التَّطَوُّعِ بِمُوجِبِهَا",
    regle_pratique: "Un repère pour un jeûne fait en plus : demande-toi si, en ramadan, la même rupture obligerait à expier. Si oui, tu rattrapes ce jeûne. Sinon, en général, tu ne dois rien.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape un jeûne en plus rompu exprès et sans excuse."
    },
    explication: "Pour un تَطَوُّع (tatawwouʿ), un jeûne fait en plus, on n'expie jamais. Mais parfois, on le rattrape. Quand ? Khalīl l'a déjà dit : quand on l'a rompu exprès, sans en avoir le droit. Il donne ici un second repère, qui utilise l'expiation. Manger exprès, par simple envie : en ramadan, on expierait ; ici, on rattrape. Manger par oubli, ou forcé : en ramadan, pas d'expiation ; ici, rien. C'est pratique, mais pas parfait. Al-Dardīr le montre par des exceptions. La plus utile : tu commences la journée en jeûnant, puis tu pars en voyage et tu romps. En ramadan, tu n'expierais pas. Pourtant, ce jeûne en plus se rattrape.",
    aqwal: [
      { auteur: "Al-Kāfī (par al-Mawwāq)", avis: "Celui qui mange exprès, sans avoir oublié qu'il jeûne : il rattrape un jeûne en plus ; en ramadan, il rattrape et il expie. À cause d'une maladie, des règles ou d'un oubli, il ne rattrape pas un jeûne en plus.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Dardīr)", avis: "Une exception : avaler un noyau avec lequel on jouait dans sa bouche. En ramadan, on expie ; un jeûne en plus ne se rattrape pas.", statut: "qawl" }
    ],
    muatamad: "Confirmé avec des réserves : al-Dardīr juge cette règle générale fausse dans plusieurs cas, « وَهَذِهِ الْكُلِّيَّةُ فَاسِدَةُ الْمَنْطُوقِ وَالْمَفْهُومِ ». Le repère sûr est celui de la fiche saw-01-04-05 : exprès, et sans en avoir le droit.",
    tarjih_hattab: "Il cite lui aussi l'exception du voyage : pas d'expiation en ramadan, mais un rattrapage pour le jeûne en plus. Et celui qui s'est cru autorisé à rompre un jeûne en plus ne doit rien, d'après ce qui ressort d'Ibn Nājī.",
    tanbihat: [],
    divergences: [
      "Avec une excuse proche, un jeûne en plus ne se rattrape pas : c'est l'avis le plus solide (al-Dardīr).",
      "Autre exception : un parent demande par affection de rompre. Cela vaut pour un jeûne en plus, pas pour le ramadan (al-Dardīr)."
    ],
    exemple: "Swann jeûne un mercredi, en plus. À quatorze heures, il craque pour une glace. « Je dois quelque chose ? » Sa sœur lui apprend le truc : « Imagine que c'était le ramadan. Tu aurais dû expier ? — Oui, je l'ai fait exprès. — Alors tu rattrapes. » Il rattrapera, sans glace cette fois.",
    erreurs_frequentes: [
      "Expier pour un jeûne qui n'était pas obligatoire.",
      "Prendre ce repère pour une règle sans exception."
    ],
    termes: [
      { ar: "تَطَوُّع", translit: "tatawwouʿ", def: "Acte d'adoration volontaire, que l'on fait en plus de ce qui est obligatoire." }
    ],
    quiz: [
      { q: "Tu romps exprès, par envie, un jeûne fait en plus. Que dois-tu ?", choix: ["Le rattraper", "Expier", "Le rattraper et expier", "Rien"], bonne: 0, explication: "« فَإِنْ كَانَ صَوْمَهُ تَطَوُّعًا فَعَلَيْهِ الْقَضَاءُ » (al-Kāfī, par al-Mawwāq)." },
      { q: "Tu romps un jeûne en plus par oubli. Que dois-tu rattraper ?", choix: ["Ce jour", "Rien", "Tout le mois", "Deux jours"], bonne: 1, explication: "« أَوْ نِسْيَانٍ فَلَا قَضَاءَ عَلَيْهِ » (al-Kāfī, par al-Mawwāq)." },
      { q: "Mise en situation : Magali jeûne un jour en plus. Vers midi, elle part pour un long voyage, et mange en route, sans raison particulière. Que doit-elle ?", choix: ["Rattraper ce jour", "Rien, elle voyage", "Expier", "Rattraper et expier"], bonne: 0, explication: "« وَيَقْضِي فِي النَّفْلِ » (al-Dardīr) : c'est l'une des exceptions." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "440-441" },
    alertes: [
      "Texte d'al-Mawwāq (21611/1032) : « لِمُوجِبِ الْكَفَّارَةِ فِي الْغَرَضِ » ; lire « الْفَرْضِ », le jeûne obligatoire (n° 1888).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 532–533 (Shamela 21604, pages 531–532) ; témoins : al-Kharashī et al-ʿAdawī (91/612) ; al-Mawwāq (21611/1032) ; ʿUlaysh (21614/667–668)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-14",
    kitab: "saw", bab: "01", fasl: "05", ordre: 14,
    titre: "Rien à rattraper pour un vomissement, une mouche ou une poussière que l'on n'a pas pu éviter",
    titre_ar: "وَلَا قَضَاءَ فِي غَالِبِ قَيْءٍ أَوْ ذُبَابٍ أَوْ غُبَارِ طَرِيقٍ أَوْ دَقِيقٍ أَوْ كَيْلٍ أَوْ جِبْسٍ لِصَانِعِهِ",
    objectif: "Savoir ce qui n'oblige pas à rattraper, parce qu'on ne pouvait pas l'éviter.",
    matn: "وَلَا قَضَاءَ فِي غَالِبِ قَيْءٍ أَوْ ذُبَابٍ أَوْ غُبَارِ طَرِيقٍ أَوْ دَقِيقٍ أَوْ كَيْلٍ أَوْ جِبْسٍ لِصَانِعِهِ",
    regle_pratique: "Tu as vomi malgré toi, sans rien ravaler ? Une mouche ou la poussière de la route est entrée dans ta gorge ? Ton jeûne tient, et tu ne rattrapes rien. Pour la farine, le grain ou le plâtre, cela vaut pour ceux qui en font leur métier.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien à rattraper."
    },
    explication: "Après toutes ces ruptures, voici de bonnes nouvelles. Certaines choses entrent ou sortent sans que l'on puisse rien y faire. Le قَيْء (qay'), le vomissement qui vient tout seul. La mouche : on parle, elle vole, et hop ! Le غُبَار (ghoubâr), la poussière du chemin. La Loi n'exige pas l'impossible. Et le boulanger qui respire de la farine, le meunier, le plâtrier ? Eux non plus ne peuvent pas l'éviter : c'est leur métier. Celui qui passe là par hasard peut se protéger. Pour lui, cette indulgence ne joue pas. La poussière du ménage non plus, semble-t-il, d'après les commentateurs.",
    aqwal: [
      { auteur: "Mālik, dans la Mudawwana (par al-Mawwāq)", avis: "Une mouche entre dans la gorge, ou l'on avale avec sa salive un petit reste coincé entre les dents : on ne doit rien.", statut: "non_precise" },
      { auteur: "Ibn al-Mājishūn (par al-Mawwāq)", avis: "La poussière, même abondante, n'oblige pas à rattraper. Il ne connaît personne qui ait dit le contraire.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Mawwāq)", avis: "La poussière de farine oblige à rattraper un jeûne obligatoire.", statut: "qawl" },
      { auteur: "At-Tūnisī (par al-Ḥaṭṭāb)", avis: "Pour les artisans, la question se discute : leur métier l'impose, mais ils pourraient en faire un autre.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَا يُمْكِنُ الِاحْتِرَازُ عَنْهُ », on ne peut pas s'en garder (al-Dardīr). La condition du métier vaut pour la farine, le grain et le plâtre.",
    tarjih_hattab: null,
    tanbihat: [
      "Un ouvrier peut-il moissonner en été, si cela risque de lui faire rompre son jeûne ? Oui, s'il a besoin de ce travail pour vivre ; sinon, c'est déconseillé. Le propriétaire, lui, peut rentrer sa récolte pour ne pas la perdre (al-Burzulī).",
      "Une fileuse mouille le lin entre ses lèvres. Si elle en sent le goût salé dans la gorge, son jeûne est rompu (Ibn Qaddāḥ)."
    ],
    divergences: [
      "Le moustique est traité comme la mouche. Pour les autres insectes, non (al-Dasūqī).",
      "La route est très poussiéreuse : faut-il se couvrir la bouche ? Les commentateurs posent la question ; al-Dasūqī et ʿUlaysh ne la tranchent pas nettement."
    ],
    exemple: "Maëlys est boulangère. Toute la nuit, puis au petit matin, un nuage de farine flotte dans le fournil. « Mon jeûne compte-t-il ? » Oui, c'est son métier. En rentrant à vélo, elle chante, et avale un moucheron. Elle tousse, rit, et continue. Son jeûne n'a toujours rien.",
    erreurs_frequentes: [
      "Rompre son jeûne après avoir avalé un moucheron.",
      "Ravaler ce que l'on vient de vomir.",
      "Penser que n'importe qui peut respirer de la farine sans conséquence."
    ],
    termes: [
      { ar: "قَيْء", translit: "qay'", def: "Vomissure ; selon al-Dardīr, la nourriture qui ressort après s'être fixée dans l'estomac." },
      { ar: "غُبَار", translit: "ghoubâr", def: "Poussière fine." }
    ],
    quiz: [
      { q: "Une mouche entre dans ta gorge pendant que tu parles. Que dois-tu ?", choix: ["Expier", "Rattraper", "Te faire vomir", "Rien"], bonne: 3, explication: "« وَالذُّبَابُ يَطِيرُ فَيَسْبِقُهُ إلَى حَلْقِهِ » (al-Dardīr) : on ne peut pas l'empêcher." },
      { q: "Tu as vomi malgré toi, et rien n'est redescendu. Ton jeûne tient-il ?", choix: ["Oui, si tu n'as vomi qu'une fois", "Non, tu rattrapes", "Oui", "Non, tu expies"], bonne: 2, explication: "« وَلَوْ كَثُرَ مَا لَمْ يَزْدَرِدْ مِنْهُ شَيْئًا » (al-Dardīr) : même abondant, si l'on n'a rien ravalé." },
      { q: "Mise en situation : Jocelyn est plâtrier. En travaillant, il respire de la poussière de plâtre. Que doit-il rattraper ?", choix: ["Ce jour, et il expie", "Rien, c'est son métier", "Ce jour", "Tous ses jours de travail"], bonne: 1, explication: "« لِصَانِعِهِ » (Khalīl) : l'indulgence vaut pour celui dont c'est le métier." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "441" },
    alertes: [
      "Texte : « ص » de Mawāhib, « وَذُبَابٍ وَغُبَارِ » ; ailleurs « أَوْ ذُبَابٍ أَوْ غُبَارِ » ; même sens (n° 1841).",
      "Les textes ne parlent pas des masques de protection modernes. Un artisan se protège comme sa santé et son métier le demandent.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 533 (Shamela 21604, page 532) ; témoins : al-Kharashī et al-ʿAdawī (91/612) ; al-Mawwāq (21611/1032) ; ʿUlaysh (21614/668)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-332 */
  /* Unité 333 — saw-01-05-15 à -15d et synthèse : ce qui n’oblige pas à rattraper */
  {
    id: "saw-01-05-15",
    kitab: "saw", bab: "01", fasl: "05", ordre: 15,
    titre: "Ni pour un produit introduit dans la verge",
    titre_ar: "وَحُقْنَةٍ مِنْ إحْلِيلٍ",
    objectif: "Savoir si un remède introduit par le conduit de l'urine rompt le jeûne.",
    matn: "وَحُقْنَةٍ مِنْ إحْلِيلٍ",
    regle_pratique: "Un homme à qui l'on met un remède, même liquide, dans le conduit de l'urine garde son jeûne : il ne rattrape rien. Ne retarde pas un soin pour cela.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien à rattraper."
    },
    explication: "Nous avons vu que le lavement liquide rompt le jeûne (fiche saw-01-03-16). On pourrait croire que tout remède introduit par le bas suit la même règle. Non. Le conduit par où sort l'urine, chez l'homme, s'appelle إِحْلِيل (ihlîl). Un remède que l'on y met ne va pas jusqu'à l'estomac. Il ne nourrit pas, et ne rompt donc rien. C'est plus léger qu'un lavement, dit Ibn al-Qāsim. Et chez la femme ? Les commentateurs ne sont pas d'accord. Certains exigent un rattrapage si le remède atteint l'estomac. D'autres répondent que ce passage n'y mène pas du tout.",
    aqwal: [
      { auteur: "Avis répandu (al-Kharashī)", avis: "Même liquide, ce remède n'oblige pas à rattraper.", statut: "mashhur" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Verser de l'huile par cette voie n'oblige à rien : c'est plus léger qu'un lavement.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : pas de rattrapage, « وَلَوْ بِمَائِعٍ », même avec un liquide (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le mot désigne le conduit de l'homme, selon ʿIyāḍ et plusieurs dictionnaires. Un autre livre, an-Nihāya, l'emploie aussi pour la femme."
    ],
    divergences: [
      "Pour la femme : ʿAbd al-Bāqī demande de rattraper, comme pour un lavement. Al-Misnāwī, suivi par al-Bannānī et al-Dasūqī, dit que non : cette voie ne mène pas à l'estomac. Al-Dardīr l'a pourtant rangée avec le lavement (t. 1, p. 524)."
    ],
    exemple: "Le médecin de Gaspard doit lui appliquer un produit par cette voie, un matin de ramadan. Gaspard propose de repousser. « Pourquoi attendre ? » Il se renseigne : ce soin ne rompt pas le jeûne. Il le fait à dix heures, et continue sa journée.",
    erreurs_frequentes: [
      "Repousser un soin par peur de rompre son jeûne.",
      "Traiter tous les remèdes introduits par le bas de la même façon."
    ],
    termes: [
      { ar: "إِحْلِيل", translit: "ihlîl", def: "Conduit par où sort l'urine, chez l'homme." }
    ],
    quiz: [
      { q: "Un homme reçoit un remède liquide par le conduit de l'urine, en jeûnant. Doit-il rattraper ?", choix: ["Oui", "Oui, si c'est le ramadan", "Oui, et il expie", "Non"], bonne: 3, explication: "« لَا قَضَاءَ فِيهَا عَلَى الْمَشْهُورِ » (al-Kharashī)." },
      { q: "Pourquoi ce remède ne rompt-il pas le jeûne ?", choix: ["Il est trop froid", "Il n'atteint pas l'estomac", "Il est donné par un médecin", "Il a bon goût"], bonne: 1, explication: "« لِأَنَّهَا لَا تَصِلُ لِمَعِدَتِهِ » (al-Dasūqī)." },
      { q: "Mise en situation : Nestor a mal, et son médecin peut le soigner ainsi ce matin. Il jeûne. Que fait-il ?", choix: ["Il se soigne, puis expie", "Il arrête de jeûner tout le mois", "Il se soigne, et son jeûne tient", "Il attend la nuit, c'est obligatoire"], bonne: 2, explication: "« وَحُقْنَةٍ مِنْ إحْلِيلٍ » (Khalīl) : il le cite parmi ce qui n'oblige pas à rattraper." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "441-442" },
    alertes: [
      "Texte : « فِي إحْلِيلٍ » dans Mawāhib, « مِنْ إحْلِيلٍ » ailleurs ; même sens (n° 1842).",
      "Sujet intime : la fiche emploie des mots simples.",
      "Les textes parlent des remèdes de leur temps. Ils ne disent rien des soins modernes, comme une sonde ; la fiche n'en dit rien non plus.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 533 (Shamela 21604, page 532) ; témoins : al-Kharashī et al-ʿAdawī (91/612) ; al-Mawwāq (21611/1011–1012 et 1033–1034) ; ʿUlaysh (21614/669)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-15b",
    kitab: "saw", bab: "01", fasl: "05", ordre: 15,
    titre: "Ni pour un soin sur une plaie profonde du ventre",
    titre_ar: "أَوْ دَهْنِ جَائِفَةٍ",
    objectif: "Savoir si le soin d'une plaie profonde rompt le jeûne.",
    matn: "أَوْ دَهْنِ جَائِفَةٍ",
    regle_pratique: "Soigner une plaie, même très profonde, au ventre ou au dos, ne rompt pas le jeûne. Fais-toi soigner sans attendre, et ne rattrape rien pour ce soin.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien à rattraper à cause du soin."
    },
    explication: "Une blessure s'enfonce dans le ventre ou dans le dos. Les juristes l'appellent جَائِفَة (jâ'ifa), une plaie qui atteint l'intérieur du corps. On y met un produit gras pour la soigner. Il entre dans le corps : est-ce comme manger ? Non. Il ne rejoint pas le chemin de la nourriture et de la boisson. Les anciens le disaient à leur façon : s'il y arrivait, le blessé mourrait sur-le-champ. Bien sûr, une telle blessure est très grave. La question du jeûne passe après la vie, et un blessé a le droit de ne pas jeûner. La règle dit seulement ceci : le soin, à lui seul, n'annule rien.",
    aqwal: [
      { auteur: "La Mudawwana, Ibn al-Qāsim (par al-Mawwāq)", avis: "Soigner une telle plaie avec un remède, liquide ou non, n'oblige ni à rattraper ni à expier.", statut: "non_precise" },
      { auteur: "Ibn al-Ḥājib (par al-Ḥaṭṭāb, t. 2, p. 425)", avis: "Cette plaie suit la même règle que le lavement.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « لِأَنَّهُ لَا يَصِلُ لِمَحَلِّ الطَّعَامِ وَالشَّرَابِ », car le produit n'arrive pas là où vont la nourriture et la boisson (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Kharashī rejette nettement ce que rapporte Ibn al-Ḥājib."
    ],
    exemple: "Un ouvrier est tombé sur une barre de fer. À l'hôpital, on nettoie la plaie, on y applique un produit, on recoud. Le soir, il demande : « Et mon jeûne ? » Son frère secoue la tête. « Tu as bu, tu as mangé, et tu en avais besoin. Tu rattraperas quand tu seras guéri. Mais ce n'est pas le pansement qui a rompu ton jeûne. »",
    erreurs_frequentes: [
      "Refuser un pansement ou un soin parce que l'on jeûne.",
      "S'obliger à jeûner avec une blessure grave."
    ],
    termes: [
      { ar: "جَائِفَة", translit: "jâ'ifa", def: "Plaie profonde du ventre ou du dos, qui atteint l'intérieur du corps." }
    ],
    quiz: [
      { q: "On soigne une plaie profonde avec un produit gras, en plein jour de ramadan. Ce soin rompt-il le jeûne ?", choix: ["Oui", "Non", "Oui, il faut expier", "Oui, si le produit est liquide"], bonne: 1, explication: "« فَلَا قَضَاءَ عَلَيْهِ وَلَا كَفَّارَةَ » (la Mudawwana, par al-Mawwāq)." },
      { q: "Pourquoi ?", choix: ["La plaie est petite", "Le blessé ne l'a pas demandé", "Le produit est cher", "Le produit ne va pas là où vont les aliments"], bonne: 3, explication: "« إلَى مَدْخَلِ الطَّعَامِ وَالشَّرَابِ » (la Mudawwana, par al-Mawwāq) : il n'atteint pas ce chemin-là." },
      { q: "Mise en situation : Bastien s'est profondément blessé au dos. Il hésite à se faire soigner, parce qu'il jeûne. Que lui dis-tu ?", choix: ["Fais-toi soigner tout de suite", "Attends ce soir", "Mets un tissu et patiente", "Soigne-toi, puis expie"], bonne: 0, explication: "« دَهْنِ جَائِفَةٍ » (Khalīl) : ce soin ne rompt rien, et une blessure grave ne peut pas attendre." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "441-442" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. La page indiquée est celle des segments voisins.",
      "Les textes ne parlent pas de la perfusion. La fiche n'en dit rien non plus.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 533 (Shamela 21604, page 532) ; témoins : al-Kharashī et al-ʿAdawī (91/603 et 612) ; al-Mawwāq (21611/1011 et 1034) ; ʿUlaysh (21614/669)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-15c",
    kitab: "saw", bab: "01", fasl: "05", ordre: 15,
    titre: "Ni pour des écoulements que l'on ne maîtrise pas",
    titre_ar: "وَمَنِيٍّ مُسْتَنْكِحٍ أَوْ مَذْيٍ",
    objectif: "Savoir ce que doit celui qui a des écoulements qu'il ne maîtrise pas.",
    matn: "وَمَنِيٍّ مُسْتَنْكِحٍ أَوْ مَذْيٍ",
    regle_pratique: "Un écoulement de désir te vient sans cesse, au moindre regard ou à la moindre pensée, sans que tu le cherches ? Ton jeûne tient : tu ne rattrapes rien.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien à rattraper, si cela revient très souvent et sans qu'on le cherche. Sinon, on rattrape."
    },
    explication: "Dans la partie précédente, un écoulement de désir obligeait à rattraper. Mais chez certaines personnes, homme ou femme, cela arrive presque chaque fois, dès qu'elles voient ou pensent à quelque chose. Elles ne le cherchent pas, elles ne le font pas durer, et elles n'y peuvent rien. Un tel écoulement est dit مُسْتَنْكِح (moustankih) : il s'impose. Leur demander de rattraper leur ramadan chaque année serait une charge sans fin. La Loi les en dispense. Deux conditions, donc : que ce soit fréquent, et que l'on ne prolonge ni le regard ni la pensée. Celui qui insiste retombe sous la règle ordinaire.",
    aqwal: [
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "Un écoulement causé par une simple pensée, que l'on n'a pas prolongée, ne compte pas s'il est fréquent.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "Un simple regard mérite encore plus cette indulgence.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : cela lui arrive « كُلَّمَا نَظَرَ أَوْ تَفَكَّرَ مِنْ غَيْرِ تَتَابُعٍ », chaque fois qu'il regarde ou qu'il pense, sans insister ; on l'en dispense à cause de la difficulté (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Si cela arrive rarement, ou une fois sur deux, ce n'est pas « fréquent » (al-ʿAdawī)."
    ],
    exemple: "Donatien n'ose en parler à personne. À la moindre image, son corps réagit, et il compte déjà vingt jours à rattraper. Il finit par écrire à un professeur, sans donner son nom. « Tu ne le cherches pas, et cela t'arrive sans cesse ? Tu n'as rien à rattraper. Parles-en aussi à ton médecin, cela se soigne peut-être. »",
    erreurs_frequentes: [
      "Accumuler des jours à rattraper pour une chose que l'on ne maîtrise pas.",
      "Se servir de cette règle pour regarder sans se retenir."
    ],
    termes: [
      { ar: "مُسْتَنْكِح", translit: "moustankih", def: "Chronique : ce qui revient sans cesse et domine la personne (au moins une fois par jour)." }
    ],
    quiz: [
      { q: "Un écoulement te vient très souvent, sans que tu le cherches. Dois-tu rattraper ?", choix: ["Oui, un jour sur deux", "Oui, et expier", "Non", "Oui, chaque fois"], bonne: 2, explication: "« إنْ كَثُرَ لَغْوٌ لِلْمَشَقَّةِ » (Ibn Bashīr, par al-Mawwāq)." },
      { q: "Quelle est l'une des conditions de cette indulgence ?", choix: ["Ne pas prolonger le regard ou la pensée", "Être marié", "Avoir plus de quarante ans", "Jeûner toute l'année"], bonne: 0, explication: "« مِنْ غَيْرِ تَتَابُعٍ » (al-Dardīr) : sans insister." },
      { q: "Mise en situation : cela arrive à Honoré une fois par an, après un regard. Peut-il se dire « c'est plus fort que moi » et ne pas rattraper ?", choix: ["Oui", "Non, ce n'est pas fréquent", "Oui, s'il est gêné", "Oui, s'il demande pardon"], bonne: 1, explication: "« فَإِنْ قَلَّ مَجِيئُهُ أَوْ تَسَاوَى هُوَ وَعَدَمُهُ فَغَيْرُ مُسْتَنْكِحٍ » (al-ʿAdawī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "441-442" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. La page indiquée est celle des segments voisins.",
      "Sujet intime : la fiche emploie des mots simples.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 533 (Shamela 21604, page 532) ; témoins : al-Kharashī et al-ʿAdawī (91/612–613) ; al-Mawwāq (21611/1034) ; ʿUlaysh (21614/669)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-15d",
    kitab: "saw", bab: "01", fasl: "05", ordre: 15,
    titre: "Ni pour celui qui s'arrête à l'instant où l'aube se lève",
    titre_ar: "وَنَزْعِ مَأْكُولٍ أَوْ مَشْرُوبٍ أَوْ فَرْجٍ طُلُوعَ الْفَجْرِ",
    objectif: "Savoir quoi faire quand l'aube se lève pendant que l'on mange.",
    matn: "وَنَزْعِ مَأْكُولٍ أَوْ مَشْرُوبٍ أَوْ فَرْجٍ طُلُوعَ الْفَجْرِ",
    regle_pratique: "L'aube se lève et tu as encore la bouche pleine ? Recrache aussitôt : ton jeûne est bon, et tu ne rattrapes rien. De même, des époux surpris par l'aube se séparent aussitôt. Si l'on continue, le jeûne est rompu.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Celui qui s'arrête à l'instant ne rattrape rien. Celui qui continue rompt son jeûne."
    },
    explication: "Tu as déjà ta نِيَّة (niyya), l'intention de jeûner. Tu mâches, et l'aube paraît. Que faire de la bouchée ? La recracher, sans l'avaler. Le reste de la journée est sauf. Recracher n'est pas manger : tu fais sortir, tu ne fais pas entrer. Faut-il aussi se rincer la bouche ? Non, ce n'est pas nécessaire. Même celui qui s'est endormi avant l'aube sans se rincer la bouche ne doit rien. La règle est la même pour un rapport : on se sépare tout de suite. Ibn al-Mājishūn n'était pas de cet avis, car il voyait dans ce geste encore un rapport. Ibn al-Qāsim, lui, tient ce jeûne pour valable.",
    aqwal: [
      { auteur: "Avis répandu (al-Kharashī ; al-Dasūqī)", avis: "Celui qui s'arrête à l'instant de l'aube ne doit rien.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb, d'après Ibn al-Qāsim (par al-Mawwāq)", avis: "Si l'aube se lève pendant qu'il mange, qu'il jette ce qu'il a dans la bouche. Son jeûne est valable.", statut: "non_precise" },
      { auteur: "Ibn al-Mājishūn (Ibn Shās, par al-Dasūqī)", avis: "Pour un rapport, il faut rattraper, même si l'on s'arrête aussitôt.", statut: "qawl" },
      { auteur: "Ibn al-Ḥājj (par ʿUlaysh)", avis: "Il jette ce qu'il a dans la bouche, et se la rince.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : pas de rattrapage, « وَإِنْ لَمْ يَتَمَضْمَضْ مِنْ الْأَكْلِ », même si l'on ne s'est pas rincé la bouche (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Un écoulement survient après s'être séparés : on ne rattrape rien non plus, sauf si on l'a provoqué en y pensant longuement (al-ʿAdawī, par al-Dasūqī)."
    ],
    exemple: "Il fait encore nuit. Elvire et son fils grignotent devant la fenêtre. Soudain, l'horizon s'éclaire. « Maman, l'aube ! » Le garçon a une demi-crêpe dans la bouche. Il la recrache dans une serviette, dépité. « Bravo, dit-elle. Ton jeûne vient de commencer. » « Elle était au sucre… » « Il en restera ce soir. »",
    erreurs_frequentes: [
      "Finir sa bouchée ou son verre, en se disant que cela ne compte pas.",
      "Croire que le jeûne est perdu parce que l'aube nous a surpris en train de manger."
    ],
    termes: [
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." }
    ],
    quiz: [
      { q: "L'aube se lève, et tu as une bouchée dans la bouche. Que fais-tu ?", choix: ["Tu la gardes jusqu'au soir", "Tu arrêtes de jeûner", "Tu l'avales vite", "Tu la recraches"], bonne: 3, explication: "« فَلْيُلْقِ مَا فِي فِيهِ » (Ibn Ḥabīb, par al-Mawwāq)." },
      { q: "Tu as recraché aussitôt, sans te rincer la bouche. Ton jeûne compte-t-il ?", choix: ["Oui", "Non, et tu expies", "Non", "Oui, mais tu le rattrapes"], bonne: 0, explication: "« وَلَوْ لَمْ يَتَمَضْمَضْ » (al-Kharashī)." },
      { q: "Mise en situation : l'aube se lève. Fulbert le voit bien, mais il finit tranquillement son verre. Son jeûne est-il valable ?", choix: ["Oui, si c'est de l'eau", "Oui, s'il boit vite", "Non, il fallait s'arrêter", "Oui, le verre était commencé"], bonne: 2, explication: "« وَنَزْعِ مَأْكُولٍ أَوْ مَشْرُوبٍ » (Khalīl) : le jeûne est sauf pour celui qui retire l'aliment ou la boisson, non pour celui qui les avale." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "441-442" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. La page indiquée est celle des segments voisins.",
      "Sujet intime : la fiche emploie des mots simples.",
      "Texte de ʿUlaysh (21614/669) : « هَلْ بَعْدَ النَّزْعِ جِمَاعًا » ; lire « يُعَدُّ » au lieu de « بَعْدَ » (« se retirer compte-t-il comme un rapport ? »), d'après al-Dasūqī (n° 1889).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 533–534 (Shamela 21604, pages 532–533) ; témoins : al-Kharashī et al-ʿAdawī (91/613) ; al-Mawwāq (21611/1034) ; ʿUlaysh (21614/669–670)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-05-syn",
    type: "synthese",
    kitab: "saw", bab: "01", fasl: "05",
    titre: "Ceux qui se sont crus autorisés à rompre ; ce qui n'oblige pas à rattraper",
    quiz: [
      { q: "Après avoir mangé par oubli en ramadan, tu as continué, sûr que c'était permis. Que dois-tu ?", choix: ["Rien", "Expier seulement", "Rattraper et expier", "Rattraper, sans expier"], bonne: 3, explication: "Voir la fiche 01." },
      { q: "Tu te laves seulement après l'aube, un jour où tu voulais jeûner. Ton jeûne est-il bon ?", choix: ["Oui, mais tu le rattrapes", "Non", "Oui", "Non, et tu expies"], bonne: 2, explication: "Voir la fiche 02." },
      { q: "Mise en situation : tu vas travailler dans la ville voisine, à vingt minutes. Peux-tu ne pas jeûner ?", choix: ["Oui, c'est un voyage", "Oui, si tu es fatigué", "Oui, si tu rattrapes", "Non, le trajet est trop court"], bonne: 3, explication: "Voir la fiche 05." },
      { q: "Tu doutes d'avoir le droit de rompre, et tu romps quand même. Que dois-tu ?", choix: ["Rien", "Demander, et c'est tout", "Rattraper et expier", "Rattraper seulement"], bonne: 2, explication: "Voir la fiche 07." },
      { q: "Qu'est-ce qui rend une excuse « éloignée » ?", choix: ["Elle est trop longue", "Elle vient d'un ami", "Elle est donnée en retard", "Elle ne s'appuie sur aucun fait réel"], bonne: 3, explication: "Voir la fiche 08." },
      { q: "Mise en situation : tu attends tes règles pour aujourd'hui, et rien n'a commencé. Que fais-tu ce matin ?", choix: ["Tu expies par avance", "Tu commences la journée en jeûnant", "Tu manges par avance", "Tu jeûnes demain à la place"], bonne: 1, explication: "Voir la fiche 10." },
      { q: "Laquelle de ces choses rompt le jeûne ?", choix: ["Une mouche entrée dans la gorge", "Une saignée", "Avaler exprès une bouchée après l'aube", "Dire du mal d'un absent"], bonne: 2, explication: "Voir les fiches 11, 11b, 14 et 15d." },
      { q: "Tu as expié pour un jour de ramadan rompu exprès. Que reste-t-il à faire ?", choix: ["Rattraper ce jour", "Prévenir l'imam", "Expier une deuxième fois", "Rien"], bonne: 0, explication: "Voir la fiche 12." },
      { q: "Mise en situation : en route pour le travail, la poussière du chemin t'entre dans la gorge. Que dois-tu ?", choix: ["Rentrer chez toi", "Rien", "Rattraper", "Expier"], bonne: 1, explication: "Voir la fiche 14." },
      { q: "L'aube se lève pendant que tu manges. Tu recraches aussitôt. Que dois-tu ?", choix: ["Rien, ton jeûne est bon", "Rattraper", "Rattraper et expier", "Expier"], bonne: 0, explication: "Voir la fiche 15d." }
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-333 */
]);
