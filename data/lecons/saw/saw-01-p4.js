/* Données — Kitāb al-Ṣiyām, bāb 01 (saw-01) : « بَابٌ يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ » — partie 4 — v1.3
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : saw-01-04 (quand on doit rattraper, et quand on doit aussi expier).
   v1.0 : unité 327 — saw-01-04-01 à -05, le rattrapage (Mawāhib, t. 2, p. 427–430 ; al-Dardīr / al-Dasūqī, t. 1,
          p. 525–527) (2026-12-27) ; n° 1877 à 1879 ; témoins : al-Kharashī et al-ʿAdawī (91/604–605), al-Mawwāq
          (21611/1015–1018), ʿUlaysh (21614/655–657).
   v1.1 : unité 328 — saw-01-04-06 à -11, céder ou non à autrui, et les conditions de l'expiation (Mawāhib, t. 2,
          p. 430–434 ; al-Dardīr / al-Dasūqī, t. 1, p. 527–528) (2026-12-27) ; n° 1880 et 1881.
   v1.2 : unité 329 — saw-01-04-12 à -15b, ce qui oblige à expier (suite) et la façon d'expier (Mawāhib, t. 2,
          p. 434–435 ; al-Dardīr / al-Dasūqī, t. 1, p. 528–530) (2026-12-27) ; n° 1882.
   v1.3 : unité 330 — saw-01-04-16 à -18, quand quelqu'un a été forcé, et la synthèse saw-01-04-syn (Mawāhib, t. 2,
          p. 436–437 ; al-Dardīr / al-Dasūqī, t. 1, p. 530–531) (2026-12-27) ; n° 1883 et 1884. Fin de la partie saw-01-04. */
App.data.ajouterFiches([
  /* Unité 327 — saw-01-04-01 à -05 : ce que l’on rattrape */
  {
    id: "saw-01-04-01",
    kitab: "saw", bab: "01", fasl: "04", ordre: 1,
    titre: "Un jeûne obligatoire rompu se rattrape toujours",
    titre_ar: "وَقَضَى فِي الْفَرْضِ مُطْلَقًا",
    objectif: "Savoir qu'un jeûne obligatoire rompu se rattrape dans tous les cas.",
    matn: "وَقَضَى فِي الْفَرْضِ مُطْلَقًا",
    regle_pratique: "Ton jeûne de ramadan a été rompu, exprès ou par oubli ? Tu rattrapes ce jour, quelle que soit la raison. Et ce jour-là, si tu as mangé sans raison valable ou par oubli, tu ne manges plus jusqu'au soir.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le jour reste dû tant qu'on ne l'a pas rattrapé."
    },
    explication: "Khalīl ajoute un petit mot : « dans tous les cas ». On a mangé exprès, par oubli, malgré soi ou sous la contrainte : le jour est à refaire. On avait tort, on avait le droit, ou même le devoir de manger, parce que sa vie était en danger : il est à refaire aussi. Le rattrapage n'est donc pas une punition. C'est un jour qui manque. Et le reste de la journée ? Pendant le ramadan, celui qui a oublié pratique l'إِمْسَاك (imsâk) : il ne mange plus jusqu'au soir. Celui qui a rompu exprès, sans raison, fait de même. En revanche, si tu romps un jour que tu étais en train de rattraper, tu peux manger ensuite ou t'abstenir, comme tu veux.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "Celui qui mange, boit ou a un rapport par oubli pendant le ramadan doit seulement rattraper.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "Le ramadan se rattrape, de quelque façon qu'il ait été rompu, même sous la contrainte. Celui qui a mangé par oubli s'abstient le reste du jour : c'est obligatoire.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « عَمْدًا أَوْ سَهْوًا أَوْ غَلَبَةً أَوْ إكْرَاهًا », exprès, par oubli, malgré soi ou sous la contrainte (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Rompre un jeûne peut avoir sept suites, selon les cas. Al-Ḥaṭṭāb les énumère. Les plus courantes : s'abstenir le reste du jour, rattraper, nourrir des pauvres, expier.",
      "Al-Jazūlī compte vingt choses qui rompent le jeûne : dix sur lesquelles tous s'accordent, et dix qui sont discutées."
    ],
    divergences: [
      "Pour une expiation de jours à la suite, manger par oubli n'oblige pas à tout recommencer : on finit la journée, et on continue. Manger exprès fait tout perdre (al-Dardīr)."
    ],
    exemple: "Le troisième jour du ramadan, Honorine croque une pomme en rentrant du travail. Elle avait complètement oublié ! Elle recrache, se rince la bouche, et ne mange plus rien jusqu'au soir. Dans son agenda, elle écrit : « Un jour à rattraper. » Elle n'a commis aucune faute.",
    erreurs_frequentes: [
      "Croire que l'oubli dispense de rattraper un jour de ramadan.",
      "Après avoir mangé par oubli, se dire que la journée est perdue et continuer.",
      "Voir le rattrapage comme une punition."
    ],
    termes: [
      { ar: "إِمْسَاك", translit: "imsâk", def: "Fait de s'abstenir de manger et de boire ; ici, sans que cela compte toujours comme un jeûne." }
    ],
    quiz: [
      { q: "Tu bois par oubli un jour de ramadan. Que dois-tu ?", choix: ["Rien du tout", "T'abstenir jusqu'au soir, puis rattraper", "Rattraper et expier", "Recommencer tout le mois"], bonne: 1, explication: "« نَاسِيًا فَعَلَيْهِ الْقَضَاءُ فَقَطْ » (la Mudawwana, par al-Mawwāq)." },
      { q: "Quelqu'un a dû manger parce que sa vie était en danger. Doit-il rattraper ?", choix: ["Non, il avait le droit", "Non, il expie", "Seulement s'il se sent coupable", "Oui"], bonne: 3, explication: "« كَمَنْ أَفْطَرَ خَوْفَ هَلَاكٍ » (al-Dardīr) : même quand manger était un devoir." },
      { q: "Mise en situation : Pacôme rattrape un jour en novembre. Vers midi, il mange un biscuit par oubli. Peut-il déjeuner ?", choix: ["Non, et il doit jeûner deux jours", "Oui, ou s'abstenir, comme il veut", "Non, c'est interdit", "Oui, mais il doit expier"], bonne: 1, explication: "« خُيِّرَ بَيْنَ الْإِمْسَاكِ وَعَدَمِهِ » (al-Dardīr) : il a le choix. Ce jour reste à rattraper." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "427" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 525–526 (Shamela 21604, pages 524–525) ; témoins : al-Kharashī et al-ʿAdawī (91/604) ; al-Mawwāq (21611/1015) ; ʿUlaysh (21614/655)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-02",
    kitab: "saw", bab: "01", fasl: "04", ordre: 2,
    titre: "Même si l'on a été forcé, ou si l'on dormait",
    titre_ar: "وَإِنْ بِصَبٍّ فِي حَلْقِهِ نَائِمًا كَمُجَامَعَةِ نَائِمَةٍ",
    objectif: "Savoir ce que doit celui dont on a rompu le jeûne sans qu'il le veuille.",
    matn: "وَإِنْ بِصَبٍّ فِي حَلْقِهِ نَائِمًا كَمُجَامَعَةِ نَائِمَةٍ",
    regle_pratique: "On t'a forcé à rompre ton jeûne, ou on l'a rompu pendant que tu dormais ? Tu n'as rien fait de mal, et tu n'expies pas. Tu rattrapes seulement ce jour, si c'était un jeûne obligatoire.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le jour reste à rattraper."
    },
    explication: "Ton petit frère te verse de l'eau dans la bouche pendant ta sieste, et tu avales. Tu n'as rien choisi. Pourtant, de l'eau est arrivée dans ta gorge : la journée ne compte plus. Tu la rattrapes, sans plus. Il n'y a pas de كَفَّارَة (kaffâra), d'expiation, pour celui qui n'a rien voulu. Il en va de même pour une femme avec qui on a eu un rapport pendant qu'elle dormait : elle rattrape un jour, et ne doit rien d'autre. La faute n'est pas la sienne. L'expiation retombe sur celui qui l'a fait. Et si ce jeûne n'était pas obligatoire ? Alors, il n'y a même rien à rattraper.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Ḥaṭṭāb)", avis: "Celui que l'on force, ou qui dormait, rattrape sans expier. Pour un jeûne ajouté, il ne rattrape pas.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa, d'après la Mudawwana (par al-Ḥaṭṭāb)", avis: "Celui qui a versé l'eau, ou qui a eu le rapport, n'expie pas non plus.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb et al-Dasūqī)", avis: "Celui qui a fait cela à un autre doit expier.", statut: "qawl" }
    ],
    muatamad: "Confirmé : la femme endormie rattrape, « وَعَلَيْهِ الْكَفَّارَةُ عَنْهَا عَلَى الْمُعْتَمَدِ », et c'est à l'homme d'expier pour elle (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui que l'on a forcé à manger s'abstient ensuite jusqu'au soir (Ibn Yūnus). Et s'il jeûnait plusieurs jours à la suite, il ne recommence pas depuis le début (Sanad, dans aṭ-Ṭirāz)."
    ],
    divergences: [
      "Celui qui verse de l'eau à un dormeur doit-il expier ? Le texte d'al-Dardīr laisse entendre que non. Al-Bannānī, cité par al-Dasūqī, penche pour le oui, comme Ibn Ḥabīb."
    ],
    exemple: "Fulgence dort sur le canapé, un après-midi de ramadan. Sa petite Alba veut l'aider : « Papa a soif ! » Elle lui verse un peu d'eau entre les lèvres. Il avale, se réveille et éclate de rire. Il ne mange pas jusqu'au soir. Il rattrapera ce jour en hiver.",
    erreurs_frequentes: [
      "Se croire coupable quand on a été forcé.",
      "Penser que l'on doit expier pour ce que l'on n'a pas voulu."
    ],
    termes: [
      { ar: "كَفَّارَة", translit: "kaffâra", def: "Expiation : acte imposé pour réparer certaines fautes, comme nourrir des pauvres ou jeûner." }
    ],
    quiz: [
      { q: "En ramadan, on verse de l'eau dans la bouche d'un dormeur, et il avale. Que doit-il ?", choix: ["Rien", "Expier", "Rattraper ce jour", "Rattraper et expier"], bonne: 2, explication: "« فَالْقَضَاءُ فِي ذَلِكَ كُلِّهِ يَجْزِي بِلَا كَفَّارَةٍ » (la Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Et si c'était un jeûne qu'il faisait en plus ?", choix: ["Il ne doit rien", "Il rattrape", "Il rattrape deux jours", "Il expie"], bonne: 0, explication: "« وَإِنْ كَانَ فِي صَوْمِ تَطَوُّعٍ فَلَا قَضَاءَ عَلَيْهِ » (la Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : on a obligé Séverin, sous la menace, à manger en plein ramadan. Doit-il expier ?", choix: ["Oui, et s'excuser", "Non, il rattrape seulement", "Non, et il ne rattrape pas", "Oui"], bonne: 1, explication: "« فَلَا كَفَّارَةَ عَلَى مُكْرَهٍ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "427" },
    alertes: [
      "Le texte parle d'un rapport avec une femme endormie. La fiche le dit avec des mots simples, et seulement pour ce qui touche au jeûne.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 526–527 (Shamela 21604, pages 525–526) ; témoins : al-Kharashī et al-ʿAdawī (91/604) ; al-Mawwāq (21611/1015–1016) ; ʿUlaysh (21614/655–656)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-03",
    kitab: "saw", bab: "01", fasl: "04", ordre: 3,
    titre: "Même si l'on a mangé sans être sûr que l'aube n'était pas levée",
    titre_ar: "وَكَأَكْلِهِ شَاكًّا فِي الْفَجْرِ",
    objectif: "Savoir quoi faire quand on n'est pas sûr que la nuit dure encore.",
    matn: "وَكَأَكْلِهِ شَاكًّا فِي الْفَجْرِ",
    regle_pratique: "Si tu n'es pas sûr qu'il fasse encore nuit, ne mange pas. Si tu manges quand même, et que tu ne sais toujours pas si l'aube était levée, tu rattrapes ce jour, sans expier.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape si le doute reste, ou si l'on découvre que l'aube était levée. Rien si l'on découvre qu'il faisait encore nuit."
    },
    explication: "Tu ouvres les yeux. Le ciel est-il encore noir, ou un peu clair ? Tu hésites. C'est le شَكّ (chakk), le doute. Dans ce cas, on ne mange pas. Selon l'avis répandu, c'est même interdit. Et si l'on a mangé malgré tout ? Cherche à savoir. Il faisait encore nuit : ton jeûne est bon. L'aube était là : tu rattrapes. Tu ne sauras jamais ? Tu rattrapes aussi. Ibn Yūnus explique pourquoi : tu dois un jour de jeûne, et une dette ne s'efface pas avec un « peut-être ». Le soir, c'est plus strict encore. Manger sans être sûr que le soleil est couché est interdit : tous sont d'accord.",
    aqwal: [
      { auteur: "Avis répandu (Ibn Nājī, par al-Ḥaṭṭāb ; al-Kharashī)", avis: "Manger quand on doute que l'aube soit levée est interdit.", statut: "mashhur" },
      { auteur: "Mālik, dans la Mudawwana (par al-Mawwāq)", avis: "Il n'aimait pas que l'on mange dans ce doute.", statut: "non_precise" },
      { auteur: "Abū ʿImrān (par al-Mawwāq)", avis: "Le rattrapage est obligatoire.", statut: "non_precise" },
      { auteur: "Certains, sans nom (ʿIyāḍ, par al-Mawwāq)", avis: "Mālik demandait ce rattrapage par simple préférence.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَالْقَضَاءُ مَعَ الْحُرْمَةِ », on rattrape, et c'était interdit (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Tu as mangé le soir dans le doute, puis tu apprends que le soleil était couché : tu ne rattrapes pas. Tu avais tort de le faire, mais tu es tombé juste (al-Jazūlī)."
    ],
    divergences: [
      "Manger dans le doute au moment du coucher du soleil : faut-il expier ? Non, selon l'avis répandu (al-Dasūqī et al-Kharashī). Pour l'aube, tous disent non.",
      "Et pour un jeûne non obligatoire ? Al-ʿAdawī ne demande pas de rattraper. Al-Bannānī, cité par al-Dasūqī, et ʿUlaysh le demandent."
    ],
    exemple: "Priam se réveille en sursaut. Quelle heure est-il ? Son téléphone est éteint. Il a très faim, mais il repose son pain : il n'est pas sûr. Il rallume son téléphone : il restait vingt minutes. Il mange tranquillement. La veille, sa cousine avait mangé sans vérifier, et n'a jamais su l'heure. Elle rattrapera.",
    erreurs_frequentes: [
      "Manger vite, en se disant que l'on verra bien.",
      "Rompre le jeûne le soir au hasard, sans vérifier que le soleil est couché."
    ],
    termes: [
      { ar: "شَكّ", translit: "chakk", def: "Doute : les deux possibilités se valent." }
    ],
    quiz: [
      { q: "Tu as mangé sans savoir si l'aube était levée, et tu ne le sauras jamais. Que dois-tu ?", choix: ["Rattraper ce jour", "Rattraper et expier", "Rien", "Expier"], bonne: 0, explication: "« فَلَا يَزُولُ عَنْ ذِمَّتِهِ إلَّا بِيَقِينٍ » (Ibn Yūnus, par al-Mawwāq) : il faut une certitude." },
      { q: "Tu as mangé dans le doute, puis tu apprends qu'il faisait encore nuit. Que dois-tu rattraper ?", choix: ["Tout le mois", "Ce jour", "Deux jours", "Rien"], bonne: 3, explication: "« فَإِنْ تَبَيَّنَ ذَلِكَ فَلَا قَضَاءَ عَلَيْهِ » (al-Dasūqī)." },
      { q: "Mise en situation : le ciel est couvert. Apolline croit que le soleil est couché, mais elle n'en est pas sûre. Que fait-elle ?", choix: ["Elle attend d'être sûre", "Elle mange, le doute lui suffit", "Elle mange, puis rattrape", "Elle boit seulement de l'eau"], bonne: 0, explication: "« إِذَا شَكَّ فِي الْغُرُوبِ لَا يَجُوزُ لَهُ الْأَكْلُ بِاتِّفَاقٍ » (al-Jazūlī, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "427-428" },
    alertes: [
      "Texte d'al-Dasūqī, p. 526 : « النَّقْلَ يُخَالِفُ الْفَرْضَ » ; lire sans doute « النَّفْلَ », le jeûne non obligatoire (n° 1877).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 526 (Shamela 21604, page 525) ; témoins : al-Kharashī et al-ʿAdawī (91/604–605) ; al-Mawwāq (21611/1016) ; ʿUlaysh (21614/656)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-03b",
    kitab: "saw", bab: "01", fasl: "04", ordre: 3,
    titre: "Ou si le doute est venu après",
    titre_ar: "أَوْ طَرَأَ الشَّكُّ",
    objectif: "Savoir quoi faire quand le doute vient après le repas.",
    matn: "أَوْ طَرَأَ الشَّكُّ",
    regle_pratique: "Tu as mangé en étant sûr qu'il faisait nuit, puis tu t'es mis à douter ? Tu n'as rien fait de mal. Mais si tu n'arrives pas à savoir, rattrape ce jour de ramadan.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape un jeûne obligatoire. Pour un jeûne en plus, on ne doit rien."
    },
    explication: "Tu prends ton سُحُور (souhoûr), le repas de la fin de la nuit, l'esprit tranquille. Une heure plus tard, une idée te vient : et si ma montre retardait ? Trop tard, le repas est fini. La différence avec la fiche précédente ? Là-bas, on mangeait en hésitant : c'était interdit. Ici, on était sûr de soi : il n'y a pas de faute. Mais pour un jour de ramadan, le résultat est le même. Il faut être certain de l'avoir jeûné. Sinon, on le rattrape. Pour un jeûne que tu faisais en plus, laisse tomber : tu ne dois rien.",
    aqwal: [
      { auteur: "Mālik, dans la Mudawwana (par al-Mawwāq)", avis: "Celui qui a mangé en ramadan, puis ne sait plus si c'était avant ou après l'aube, rattrape.", statut: "non_precise" },
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "Une obligation ne disparaît pas sans certitude.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَالْقَضَاءُ بِلَا حُرْمَةٍ », on rattrape, mais ce n'était pas interdit (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Un soir, tu as mangé en étant sûr que le soleil était couché, puis tu en as douté : même règle (al-Dardīr et ʿUlaysh).",
      "Tu découvres que l'aube était bel et bien levée : en ramadan, tu finis la journée sans manger, et tu la rattrapes (la Mudawwana, par al-Ḥaṭṭāb)."
    ],
    exemple: "Domitille finit son bol à la cuisine. L'horloge indique cinq heures dix. Dans la matinée, elle remarque qu'elle est arrêtée ! Depuis quand ? Impossible de le savoir. Elle continue de jeûner jusqu'au soir, et elle ajoute un jour sur sa liste. Puis elle change la pile.",
    erreurs_frequentes: [
      "Arrêter de jeûner dès que le doute arrive.",
      "Se croire en faute alors que l'on avait mangé de bonne foi."
    ],
    termes: [
      { ar: "سُحُور", translit: "souhoûr", def: "Repas que l'on prend à la fin de la nuit, avant une journée de jeûne." }
    ],
    quiz: [
      { q: "En ramadan, tu manges, sûr qu'il fait nuit. Plus tard, tu doutes, et tu ne peux pas vérifier. Que dois-tu ?", choix: ["Rien", "Expier", "Rattraper toute la semaine", "Rattraper ce jour"], bonne: 3, explication: "« فَعَلَيْهِ الْقَضَاءُ » (Mālik, par al-Mawwāq)." },
      { q: "As-tu commis une faute en mangeant ?", choix: ["Oui, il fallait rester à jeun", "Non, tu étais sûr de toi", "Oui, mais elle est pardonnée si tu expies", "Oui, une faute grave"], bonne: 1, explication: "« بِلَا حُرْمَةٍ » (al-Dardīr) : ce n'était pas interdit." },
      { q: "Mise en situation : Lazare jeûne un lundi, en plus du ramadan. Le doute lui vient après son repas de la nuit. Que doit-il rattraper ?", choix: ["Ce jour", "Deux jours", "Rien", "Ce jour, et il expie"], bonne: 2, explication: "« وَأَمَّا النَّفَلُ فَلَا قَضَاءَ فِيهِ اتِّفَاقًا » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "427-428" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. La page indiquée est celle des segments voisins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 526 (Shamela 21604, page 525) ; témoins : al-Kharashī (91/605) ; al-Mawwāq (21611/1016–1017) ; ʿUlaysh (21614/656)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-03c",
    kitab: "saw", bab: "01", fasl: "04", ordre: 3,
    titre: "Celui qui ne regarde pas l'heure lui-même suit quelqu'un de sûr ; sinon, il prend ses précautions",
    titre_ar: "وَمَنْ لَمْ يَنْظُرْ دَلِيلَهُ اقْتَدَى بِالْمُسْتَدِلِّ وَإِلَّا احْتَاطَ",
    objectif: "Savoir à qui se fier pour l'heure de l'aube et du coucher du soleil.",
    matn: "وَمَنْ لَمْ يَنْظُرْ دَلِيلَهُ اقْتَدَى بِالْمُسْتَدِلِّ وَإِلَّا احْتَاطَ",
    regle_pratique: "Tu ne regardes pas toi-même l'aube et le coucher du soleil ? Fie-toi à quelqu'un de sérieux qui s'y connaît. Si tu ne trouves personne, prends de la marge : finis de manger plus tôt, et romps ton jeûne plus tard.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si l'on a suivi quelqu'un qui n'est ni sérieux ni compétent, on rattrape (Ibn Ḥabīb)."
    },
    explication: "Peu de gens sortent observer l'horizon à cinq heures du matin. Faut-il s'en inquiéter ? Non. On peut suivre une personne qui observe, ou quelqu'un qui tient l'heure d'elle. Deux qualités comptent : elle s'y connaît, et elle est عَدْل (ʿadl), digne de confiance. C'est le rôle du مُؤَذِّن (mou'adhdhin), le muezzin. Et toi, si tu sais observer l'aube, dois-tu le faire ? Non, tu peux t'en remettre à lui quand même. Pour la direction de la prière, c'est différent : celui qui sait la trouver doit la chercher lui-même, car on s'y trompe plus facilement. Tu es seul en pleine nature ? Mange tôt, et attends le soir que la nuit soit certaine.",
    aqwal: [
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "On peut croire le muezzin compétent et digne de confiance, quand il dit que l'aube n'est pas levée. Si l'on entend l'appel en mangeant, on s'arrête, puis on l'interroge et on suit sa réponse.", statut: "non_precise" },
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "Celui qui n'a personne à suivre cherche de son mieux, et choisit le plus prudent.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Kharashī)", avis: "On pourrait comprendre que cela vaut seulement pour celui qui ne sait pas observer.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَيَجُوزُ التَّقْلِيدُ فِي مَعْرِفَةِ الدَّلِيلِ، وَإِنْ قَدَرَ عَلَى الْمَعْرِفَةِ », on peut suivre quelqu'un, même si l'on sait observer soi-même (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Dasūqī écarte la lecture d'Ibn ʿAbd as-Salām : même celui qui sait observer peut suivre un autre."
    ],
    exemple: "En randonnée, Isaure et Titouan n'ont ni réseau ni montre. Le matin, ils mangent alors que le ciel est encore tout noir. Le soir, ils attendent un bon moment après le coucher du soleil. De retour en ville, c'est plus simple : ils suivent l'appel de la mosquée, dont ils connaissent le sérieux.",
    erreurs_frequentes: [
      "Suivre n'importe qui, sans savoir s'il s'y connaît.",
      "Se croire obligé d'observer le ciel soi-même.",
      "Attendre la dernière seconde quand on n'a aucun moyen de vérifier."
    ],
    termes: [
      { ar: "عَدْل", translit: "ʿadl", def: "Témoin digne de foi : musulman droit, dont l'information est reçue." },
      { ar: "مُؤَذِّن", translit: "mou'adhdhin", def: "Muezzin : celui qui fait l'appel à la prière." }
    ],
    quiz: [
      { q: "Tu sais reconnaître l'aube, mais tu préfères suivre un muezzin sérieux. En as-tu le droit ?", choix: ["Non, tu dois observer toi-même", "Oui", "Seulement en hiver", "Oui, mais tu rattrapes ensuite"], bonne: 1, explication: "« وَإِنْ قَدَرَ عَلَى الْمَعْرِفَةِ » (al-Dardīr) : même celui qui sait le faire." },
      { q: "Tu n'as personne à suivre, et tu ne vois pas bien l'horizon. Que fais-tu le soir ?", choix: ["Tu attends d'être certain que le soleil est couché", "Tu manges dès que tu as faim", "Tu tires au sort", "Tu ne manges pas avant le lendemain"], bonne: 0, explication: "« وَفِطْرِهِ بِالتَّأْخِيرِ مَعَ تَحَقُّقِ غُرُوبِ الشَّمْسِ » (ʿUlaysh)." },
      { q: "Mise en situation : Zéphyrin mange encore quand il entend l'appel de l'aube. Il n'a pas regardé l'heure. Que lui dit Ibn Ḥabīb ?", choix: ["Finis ton assiette", "Arrête de jeûner", "Mange plus vite", "Arrête-toi, puis renseigne-toi"], bonne: 3, explication: "« فَلْيَكُفَّ وَيَسْأَلْ الْمُؤَذِّنَ » (Ibn Ḥabīb, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "427-428" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. La page indiquée est celle des segments voisins.",
      "Les textes parlent d'une personne qui observe le ciel. Ils ne disent rien des calendriers imprimés ou des applications ; la fiche n'en dit rien non plus.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 526–527 (Shamela 21604, pages 525–526) ; témoins : al-Kharashī et al-ʿAdawī (91/605) ; al-Mawwāq (21611/1017) ; ʿUlaysh (21614/656)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-04",
    kitab: "saw", bab: "01", fasl: "04", ordre: 4,
    titre: "Sauf un jour promis par vœu et manqué pour maladie ou pour des règles ; l'oubli est discuté",
    titre_ar: "إلَّا الْمُعَيَّنَ لِمَرَضٍ أَوْ حَيْضٍ أَوْ نِسْيَانٍ",
    objectif: "Savoir si l'on rattrape un jour que l'on avait promis de jeûner.",
    matn: "إلَّا الْمُعَيَّنَ لِمَرَضٍ أَوْ حَيْضٍ أَوْ نِسْيَانٍ",
    regle_pratique: "Tu avais promis de jeûner un jour précis, et la maladie ou les règles t'en ont empêché ? Tu n'as pas à le rattraper. Mais si tu l'as oublié, tu le rattrapes.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Maladie, règles, suites de couches, perte de connaissance : pas de rattrapage. Oubli, voyage ou abandon volontaire : on rattrape."
    },
    explication: "Le نَذْر (nadhr) est un vœu : on promet à Dieu de faire une bonne œuvre. Ici, on a choisi un jour précis : « Je jeûnerai le premier jeudi de mars. » Ce jeudi arrive, et tu es malade. Ce jour ne reviendra pas. Tu n'y es pour rien, et tu ne dois rien. Khalīl met l'oubli dans le même sac. Mais al-Ḥaṭṭāb et les autres commentateurs le corrigent : la Mudawwana dit le contraire. Celui qui oublie a été un peu négligent ; pas celui qui tombe malade. Il ne mange donc plus jusqu'au soir, et il rattrape. Et si tu avais promis « un jour », sans dire lequel ? Alors, rien n'est perdu : tu le feras une fois guéri.",
    aqwal: [
      { auteur: "Avis répandu : Ibn al-Qāsim et Ashhab (par al-Ḥaṭṭāb)", avis: "Malade le jour promis : on ne rattrape pas.", statut: "mashhur" },
      { auteur: "Avis répandu : la Mudawwana (par al-Ḥaṭṭāb) ; Ibn ʿArafa (par al-Mawwāq)", avis: "Celui qui a mangé par oubli finit la journée sans manger, et rattrape.", statut: "mashhur" },
      { auteur: "Khalīl, d'après Ibn al-Ḥājib", avis: "L'oubli dispense aussi de rattraper.", statut: "qawl" },
      { auteur: "Mālik (par al-Mawwāq)", avis: "Une femme a promis de jeûner tous les lundis et jeudis : elle ne rattrape pas ceux où elle avait ses règles ou était malade.", statut: "non_precise" }
    ],
    muatamad: "Confirmé pour la maladie et les règles. Pour l'oubli, l'avis retenu est contraire au texte de Khalīl : « عَلَيْهِ الْقَضَاءُ مَعَ وُجُوبِ إمْسَاكِ بَقِيَّةِ يَوْمِهِ », on rattrape, et on s'abstient le reste du jour (al-Dardīr).",
    tarjih_hattab: "L'oubli oblige à rattraper. Ibn al-Ḥājib s'est trompé en présentant l'avis contraire comme le plus répandu, et Khalīl l'a suivi.",
    tanbihat: [
      "On a voyagé ce jour-là : on rattrape.",
      "Tu crois être mercredi, et tu manges. C'était le jeudi promis ! Tu t'arrêtes, et tu rattrapes.",
      "Tu avais promis de faire une retraite à la mosquée à des dates précises : celle-là se rattrape, même après une maladie ou des règles."
    ],
    divergences: [
      "Forcé de manger le jour promis : il faut rattraper selon al-Ḥaṭṭāb, qui parle d'avis répandu, et selon al-Dardīr. Al-Kharashī dit non. Le maître d'al-Dasūqī penchait aussi pour le non : on est encore moins responsable que le malade.",
      "Tu vas mieux avant la fin des jours promis : tu jeûnes ceux qui restent (al-Dardīr)."
    ],
    exemple: "Philomène a promis de jeûner le 10 avril. Le 9 au soir, elle a quarante de fièvre. Le 10, elle reste au lit, boit et se soigne. Elle ne doit rien. Son mari avait promis le même jour. Lui, il a oublié, et il a pris son café. Il s'arrête aussitôt, et choisit un autre jour pour rattraper.",
    erreurs_frequentes: [
      "Jeûner malade pour tenir sa promesse à tout prix.",
      "Croire que l'oubli dispense, parce que Khalīl l'écrit.",
      "Confondre « jeudi prochain » et « un jour, quand je pourrai »."
    ],
    termes: [
      { ar: "نَذْر", translit: "nadhr", def: "Vœu par lequel on s'oblige à une œuvre." }
    ],
    quiz: [
      { q: "Tu as promis de jeûner jeudi prochain. Ce jeudi, tu es malade. Que dois-tu ?", choix: ["Jeûner deux jeudis", "Rattraper", "Rien", "Expier"], bonne: 2, explication: "« فَلَا يَقْضِي لِفَوَاتِ زَمَنِهِ » (al-Dardīr) : le jour promis est passé." },
      { q: "Tu as promis de jeûner jeudi, et tu as oublié. Quel est l'avis retenu ?", choix: ["Tu rattrapes", "Ta promesse est annulée", "Tu ne dois rien", "Tu expies"], bonne: 0, explication: "« لِأَنَّ عِنْدَهُ نَوْعًا مِنْ التَّفْرِيطِ » (al-Dardīr) : il y a là un peu de négligence." },
      { q: "Mise en situation : Gédéon a promis de jeûner « un jour », sans dire lequel. Il tombe malade. Que fait-il ?", choix: ["Il jeûne malgré la maladie", "Il ne doit plus rien", "Il jeûne un jour, une fois guéri", "Il expie"], bonne: 2, explication: "« فَيَجِبُ فِعْلُهُ بَعْدَ زَوَالِ الْعُذْرِ » (al-Dardīr)." },
      { q: "Une femme a ses règles le jour qu'elle avait promis de jeûner. Que doit-elle ?", choix: ["Rattraper", "Expier", "Jeûner quand même", "Rien"], bonne: 3, explication: "« لِأَنَّ الْحَيْضَةَ كَالْمَرَضِ » (la Mudawwana, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "428-430" },
    alertes: [
      "Texte de Mawāhib, p. 429, citation d'at-Talqīn : « فَيَلْزَمُ قَضَاؤُهُ مَعَ الْعُذْرِ » ; il manque sans doute un mot (« sans excuse »), car la phrase suivante dit l'inverse (n° 1878).",
      "Texte d'al-Dardīr, p. 527 : « الْخَمِيسَ الْمَنْظُورَ » ; lire « الْمَنْذُورَ », le jeudi promis, comme chez al-Dasūqī et ʿUlaysh (n° 1879).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 526–527 (Shamela 21604, pages 525–526) ; témoins : al-Kharashī et al-ʿAdawī (91/605) ; al-Mawwāq (21611/1017–1018) ; ʿUlaysh (21614/656–657)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-05",
    kitab: "saw", bab: "01", fasl: "04", ordre: 5,
    titre: "Un jeûne volontaire se rattrape si on l'a rompu exprès, sans raison valable",
    titre_ar: "وَفِي النَّفْلِ بِالْعَمْدِ الْحَرَامِ",
    objectif: "Savoir quand on rattrape un jeûne que l'on faisait en plus.",
    matn: "وَفِي النَّفْلِ بِالْعَمْدِ الْحَرَامِ",
    regle_pratique: "Quand tu commences un jeûne non obligatoire, finis-le. Si tu le romps exprès, sans vraie raison, tu dois le rattraper. Par oubli, par contrainte ou à cause d'un malaise, tu ne dois rien.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Rompu exprès et sans raison : on rattrape. Dans les autres cas, non."
    },
    explication: "Personne ne t'obligeait à jeûner ce mardi. C'était un تَطَوُّع (tatawwouʿ), un acte fait en plus. Mais une fois commencé, on va jusqu'au bout, disent les malikites. Tu manges un gâteau par simple envie ? Tu dois un jour. Deux conditions sont donc réunies : tu l'as fait exprès, et tu n'en avais pas le droit. S'il en manque une, tu ne dois rien. Tu as mangé par oubli : continue jusqu'au soir, ton jeûne tient. La faim, la soif ou la chaleur te font craindre de tomber malade : mange, tu en as le droit. Tes règles arrivent : rien non plus.",
    aqwal: [
      { auteur: "Mālik (par Ibn Rushd, dans al-Mawwāq)", avis: "On ne rompt pas un jeûne ajouté. Si on le rompt sans excuse, on le rattrape.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "C'est bien l'avis de l'école. Mais l'avis des autres, qui permettent de rompre, lui paraît plus solide, à cause des hadiths.", statut: "qawl" },
      { auteur: "La Mudawwana (par al-Ḥaṭṭāb)", avis: "Partir en voyage n'est pas une excuse pour rompre ce jeûne.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "C'en est une, et l'on ne rattrape pas.", statut: "qawl" }
    ],
    muatamad: "Confirmé : on rattrape si c'est exprès et interdit, « وَلَوْ لِسَفَرٍ طَرَأَ عَلَيْهِ », même à cause d'un voyage imprévu (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Tu as mangé par oubli, puis tu te dis « tant pis » et tu continues exprès : là, tu dois rattraper.",
      "Après un oubli, rattraper reste recommandé, d'après ce qu'Ibn al-Qāsim a entendu de Mālik.",
      "Ce qui est déconseillé pendant un jeûne obligatoire l'est aussi pendant un jeûne ajouté."
    ],
    divergences: [
      "Rompu exprès : faut-il s'abstenir le reste du jour ? Ibn al-Ḥājib rapporte deux avis. Al-Dasūqī retient que non, puisqu'on le rattrape."
    ],
    exemple: "Un jeudi, Ombeline jeûne. À la pause, des collègues apportent des croissants. Elle en prend un sans réfléchir, puis se souvient : « Ah, je jeûne ! » Elle le repose, et continue. Son jeûne tient. Son voisin Barnabé jeûnait aussi. Lui, il a regardé le croissant, a haussé les épaules et l'a mangé. Il rattrapera.",
    erreurs_frequentes: [
      "Croire que l'on peut arrêter un jeûne ajouté quand on veut.",
      "Rompre tout à fait son jeûne après avoir mangé par oubli.",
      "Tenir coûte que coûte alors que l'on se sent mal."
    ],
    termes: [
      { ar: "تَطَوُّع", translit: "tatawwouʿ", def: "Acte d'adoration volontaire, que l'on fait en plus de ce qui est obligatoire." }
    ],
    quiz: [
      { q: "Tu fais un jeûne en plus. À midi, tu manges par simple envie. Que dois-tu ?", choix: ["Rattraper ce jour", "Expier", "Rien, il n'était pas obligatoire", "Jeûner un mois"], bonne: 0, explication: "« فَإِنَّ إِتْمَامَ صَوْمِ النَّفْلِ وَاجِبٌ، وَلَا يَجُوزُ قَطْعُهُ » (al-Ḥaṭṭāb)." },
      { q: "Tu fais un jeûne en plus, et tu manges par oubli. Que fais-tu ?", choix: ["Tu continues, et tu expies", "Tu continues, et tu ne dois rien", "Tu arrêtes, et tu ne dois rien", "Tu arrêtes, et tu rattrapes"], bonne: 1, explication: "« فَإِنْ كَانَ فِي تَطَوُّعٍ فَلَا شَيْءَ عَلَيْهِ وَلَا يُفْطِرُ بَقِيَّةَ يَوْمِهِ » (la Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Sixtine jeûne un jour d'août, en plus du ramadan. La chaleur est terrible, et elle craint de tomber malade. Elle boit. Que doit-elle ?", choix: ["Rattraper deux jours", "Rattraper", "Rien", "Expier"], bonne: 2, explication: "« أَوْ خَوْفِ مَرَضٍ أَوْ زِيَادَتِهِ أَوْ شِدَّةِ جُوعٍ أَوْ عَطَشٍ » (al-Dardīr) : dans ces cas, pas de rattrapage." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "430" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 527 (Shamela 21604, page 526) ; témoins : al-Kharashī et al-ʿAdawī (91/605) ; al-Mawwāq (21611/1018) ; ʿUlaysh (21614/657)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-327 */
  /* Unité 328 — saw-01-04-06 à -11 : céder ou non à autrui ; quand on expie */
  {
    id: "saw-01-04-06",
    kitab: "saw", bab: "01", fasl: "04", ordre: 6,
    titre: "Même si quelqu'un a juré de divorcer si l'on ne mangeait pas",
    titre_ar: "وَلَوْ بِطَلَاقِ بَتٍّ",
    objectif: "Savoir quoi faire quand quelqu'un jure pour te faire manger.",
    matn: "وَلَوْ بِطَلَاقِ بَتٍّ",
    regle_pratique: "Tu fais un jeûne en plus, et quelqu'un jure de divorcer si tu ne manges pas ? Ne romps pas ton jeûne pour autant. Si tu le romps, tu dois le rattraper.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si l'on cède, on rattrape ce jour."
    },
    explication: "« Mange, ou je divorce ! » Certains lancent ce genre de serment pour forcer la main d'un invité. Le طَلَاق (talâq), le divorce, est une chose grave : faut-il céder ? Non. Celui qui jure a pris seul ce risque, et c'est à lui de l'assumer. Muṭarrif le dit : laisse-le manquer à son serment. Ton jeûne, lui, est commencé, et tu le finis. Même si c'est un divorce définitif, précise Khalīl. Il écarte ainsi l'avis de ceux qui permettaient de manger dans ce cas. Il reste une exception, quand un vrai malheur est à craindre : elle est dans la fiche suivante.",
    aqwal: [
      { auteur: "Muṭarrif (par al-Mawwāq)", avis: "On te presse de rompre en jurant par le divorce : laisse l'autre manquer à son serment, et ne romps pas, sauf si tu y vois une raison valable.", statut: "non_precise" },
      { auteur: "Certains, sans nom (par al-Dasūqī)", avis: "Si l'on a juré par un divorce définitif, on peut manger, sans rattraper.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَا يَجُوزُ الْفِطْرُ، وَإِنْ أَفْطَرَ قَضَى », on ne rompt pas ; si on le fait, on rattrape (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Et si c'est toi qui as juré de rompre ton jeûne ? Continue de jeûner, et expie ton serment.",
      "Invité chez des gens, préviens-les que tu jeûnes : ils pourraient cuisiner pour rien. Un hadith dit que l'invité ne fait pas de jeûne en plus sans leur accord. Sa chaîne de transmission est rejetée, mais son sens est juste (al-ʿĀriḍa)."
    ],
    divergences: [],
    exemple: "Repas de famille, un samedi. Cyprien jeûne. Son oncle s'emporte : « Tu manges, ou je divorce de ta tante ! » Un silence. Cyprien lui répond calmement : « Je jeûne, tonton. Garde-moi une part pour ce soir. » Sa tante lève les yeux au ciel et lui prépare une boîte.",
    erreurs_frequentes: [
      "Céder à un serment lancé sous la colère.",
      "Accepter une invitation sans dire que l'on jeûne.",
      "Jurer par le divorce pour obtenir quelque chose."
    ],
    termes: [
      { ar: "طَلَاق", translit: "talâq", def: "Divorce prononcé par le mari." }
    ],
    quiz: [
      { q: "Tu fais un jeûne en plus. Un ami jure de divorcer si tu ne manges pas. Que fais-tu, en règle générale ?", choix: ["Tu manges la moitié", "Tu continues de jeûner", "Tu manges, sans rien devoir", "Tu manges, puis tu expies"], bonne: 1, explication: "« فَلْيُحَنِّثْهُ وَلَا يُفْطِرُ » (Muṭarrif, par al-Mawwāq)." },
      { q: "Et si tu as cédé, sans raison valable ?", choix: ["Tu rattrapes ce jour", "Ton ami rattrape pour toi", "Tu expies", "Tu ne dois rien"], bonne: 0, explication: "« وَإِنْ أَفْطَرَ قَضَى » (al-Dardīr)." },
      { q: "Mise en situation : agacée, Eulalie a juré par Dieu de rompre son jeûne du jour, un jeûne en plus. Que fait-elle ?", choix: ["Elle mange, elle l'a juré", "Elle mange, puis rattrape", "Elle continue, et expie son serment", "Elle continue, et ne doit rien"], bonne: 2, explication: "« كَفَّرَ عَنْ يَمِينِهِ » (al-Ḥaṭṭāb, d'après an-Nawādir)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "430-431" },
    alertes: [
      "Texte : « بِطَلَاقٍ بَتَّ » dans Mawāhib, « بِطَلَاقٍ بَتٍّ » ou « بِطَلَاقِ بَتٍّ » ailleurs ; même sens (n° 1836).",
      "La fiche parle du jeûne. Elle ne dit pas si un tel serment entraîne vraiment un divorce : ces passages n'en traitent pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 527 (Shamela 21604, page 526) ; témoins : al-Kharashī et al-ʿAdawī (91/605–606) ; al-Mawwāq (21611/1018) ; ʿUlaysh (21614/657)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-06b",
    kitab: "saw", bab: "01", fasl: "04", ordre: 6,
    titre: "Mais non si un père ou une mère le demande, par affection",
    titre_ar: "إلَّا لِوَجْهٍ كَوَالِدٍ وَشَيْخٍ وَإِنْ لَمْ يَحْلِفَا",
    objectif: "Savoir dans quels cas on peut rompre un jeûne fait en plus.",
    matn: "إلَّا لِوَجْهٍ كَوَالِدٍ وَشَيْخٍ وَإِنْ لَمْ يَحْلِفَا",
    regle_pratique: "Ton père ou ta mère, par affection, te demande de rompre un jeûne que tu fais en plus ? Tu peux le faire, et tu n'as rien à rattraper. Cela ne vaut pas pour un jeûne obligatoire.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "On peut rompre, et l'on ne rattrape pas."
    },
    explication: "Ta mère te trouve pâle. Tu enchaînes les jeûnes depuis des semaines, et elle s'inquiète. Elle n'a pas besoin de jurer : si elle te le demande par tendresse, tu peux manger. C'était un تَطَوُّع (tatawwouʿ), un acte fait en plus. Khalīl parle aussi du cheikh : celui à qui l'on a promis de ne pas désobéir. Et le serment de divorce de la fiche précédente ? Il y a une exception. L'homme est très attaché à sa femme, et tu crains que, même divorcé, il ne la quitte pas. Là, tu manges, pour éviter le pire. Dans tous ces cas, tu avais le droit de rompre : al-Ḥaṭṭāb en conclut que tu ne rattrapes pas.",
    aqwal: [
      { auteur: "Muṭarrif (par al-Mawwāq)", avis: "Si ses parents, ou l'un des deux, insistent par tendresse, parce qu'il jeûne sans arrêt, qu'il leur obéisse, même s'ils n'ont pas juré.", statut: "non_precise" },
      { auteur: "ʿIyāḍ, suivi par Ibn Ghāzī (par al-Ḥaṭṭāb)", avis: "Il faut tout de même rattraper.", statut: "qawl" },
      { auteur: "Ibn Nājī (par al-Ḥaṭṭāb)", avis: "D'après ce qui ressort de l'école, le professeur n'a pas ici la place du père. Un savant qu'il a connu disait que si.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَيَجُوزُ وَلَا قَضَاءَ », c'est permis, sans rattrapage (al-Dardīr).",
    tarjih_hattab: "On ne rattrape pas. ʿIyāḍ parlait d'un autre cas, celui d'un ami qui invite à manger, où l'on n'a pas le droit de rompre. Ici, on l'a.",
    tanbihat: [
      "Un ami insiste pour que tu manges avec lui : ce n'est pas une raison suffisante, d'après ce qui ressort de l'école (Ibn ʿArafa)."
    ],
    divergences: [
      "Seuls le père et la mère sont visés, pas les grands-parents. Al-Dasūqī précise : des parents musulmans.",
      "Après avoir rompu pour une telle raison, faut-il encore s'abstenir jusqu'au soir ? ʿUlaysh dit oui. Al-Dardīr n'en parle pas ici."
    ],
    exemple: "Depuis un mois, Ildefonse jeûne presque chaque jour, et il a maigri. Un midi, son père pose la main sur son épaule : « Mon fils, mange avec moi. Tu m'inquiètes. » Ildefonse s'assied et mange. Il ne rattrapera pas. Le lendemain, un copain insiste pour une pizza. « Ce soir, avec plaisir ! »",
    erreurs_frequentes: [
      "Rompre un jeûne du ramadan parce qu'un parent le demande.",
      "Mettre sur le même plan un parent inquiet et un ami qui insiste."
    ],
    termes: [
      { ar: "تَطَوُّع", translit: "tatawwouʿ", def: "Acte d'adoration volontaire, que l'on fait en plus de ce qui est obligatoire." }
    ],
    quiz: [
      { q: "Ta mère s'inquiète de te voir jeûner sans arrêt, et te demande de manger. C'est un jeûne en plus. Que peux-tu faire ?", choix: ["Attendre qu'elle jure", "Refuser, c'est obligatoire", "Manger, puis expier", "Manger, sans rien rattraper"], bonne: 3, explication: "« فَلْيُطِعْهُمَا وَإِنْ لَمْ يَحْلِفَا عَلَيْهِ » (Muṭarrif, par al-Mawwāq)." },
      { q: "Pourquoi ne rattrape-t-on pas, selon al-Ḥaṭṭāb ?", choix: ["Parce que la journée était presque finie", "Parce que l'on avait le droit de rompre", "Parce que l'on a déjà beaucoup jeûné", "Parce que les parents rattrapent"], bonne: 1, explication: "« فَالْفِطْرُ مُبَاحٌ، فَلَا يَجِبُ الْقَضَاءُ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : en plein ramadan, le père de Mélisande lui demande de manger avec lui. Elle va bien. Que fait-elle ?", choix: ["Elle jeûne : c'est obligatoire", "Elle mange, puis rattrape", "Elle mange, sans rattraper", "Elle mange si son père insiste"], bonne: 0, explication: "« مِنْ صَوْمِ التَّطَوُّعِ » (al-Dasūqī) : cette permission ne vaut que pour un jeûne en plus." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "430-431" },
    alertes: [
      "Dans Mawāhib, le « ص » ne reprend pas « إلَّا لِوَجْهٍ » ; al-Ḥaṭṭāb l'explique quand même.",
      "Texte de Mawāhib, p. 431 : « رِقُّهُ عِلَّةً لِإِدَامَةِ صَوْمِهِ » ; lire sans doute « رِقَّةً عَلَيْهِ », « par tendresse pour lui », comme chez al-Mawwāq (n° 1880).",
      "Texte d'al-Dardīr, p. 527 : « الْوَلَدُ وَالشَّيْخُ » ; lire « الْوَالِدُ », le parent, comme chez ʿUlaysh (n° 1881).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 527 (Shamela 21604, page 526) ; témoins : al-Kharashī et al-ʿAdawī (91/605–606) ; al-Mawwāq (21611/1018) ; ʿUlaysh (21614/657–658)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-07",
    kitab: "saw", bab: "01", fasl: "04", ordre: 7,
    titre: "On expie si l'on a rompu exprès, sans excuse sérieuse",
    titre_ar: "وَكَفَّرَ إنْ تَعَمَّدَ بِلَا تَأْوِيلٍ قَرِيبٍ",
    objectif: "Savoir quand une rupture de jeûne oblige à expier.",
    matn: "وَكَفَّرَ إنْ تَعَمَّدَ بِلَا تَأْوِيلٍ قَرِيبٍ",
    regle_pratique: "Tu expies quand tu as rompu un jour de ramadan exprès, sans y être forcé, et sans excuse sérieuse. Un oubli, un accident, une contrainte ou un malaise n'obligent pas à expier.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "L'expiation reste due, même si l'on n'a pas de quoi la payer pour l'instant (al-Qarāfī)."
    },
    explication: "Rattraper, c'est rendre un jour. Expier, c'est réparer une faute. L'expiation ne vise donc que celui qui savait ce qu'il faisait, et qui s'en moquait. Les juristes appellent cela اِنْتِهَاك (intihâk) : fouler aux pieds le respect dû au mois. Et celui qui s'est trompé de bonne foi ? S'il avait une raison sérieuse de se croire autorisé, il a un تَأْوِيلٌ قَرِيب (ta'wîl qarîb), une excuse proche. Par exemple, il mange par oubli, pense que son jeûne est perdu, et continue de manger. Il avait tort, mais il ne se moquait de rien : il rattrape sans expier. La partie suivante du cours détaille ces excuses, et celles qui ne tiennent pas.",
    aqwal: [
      { auteur: "Ibn ʿArafa (par al-Ḥaṭṭāb)", avis: "On expie pour un jour de ramadan gâché en foulant aux pieds son respect. Celui qui a mangé par oubli, ou qui s'est trompé sur l'heure de l'aube, n'expie pas.", statut: "non_precise" },
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "L'excuse est proche quand elle s'appuie sur un fait réel. Dans ce cas, pas d'expiation.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Celui qui vient de lui-même demander quoi faire est cru quand il dit qu'il n'a pas agi par insolence.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا كَفَّارَةَ عَلَى نَاسٍ », pas d'expiation pour un oubli, ni pour une contrainte ou une excuse proche (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Quelqu'un mange exprès le trentième jour. Puis on apprend que c'était déjà la fête : il n'expie pas et ne rattrape pas.",
      "Une femme mange exprès, puis comprend que ses règles avaient commencé avant. Expie-t-elle ? Les avis divergent (al-Burzulī). Al-Dasūqī retient que non."
    ],
    divergences: [
      "Manger plusieurs fois le même jour : une seule expiation. Rompre plusieurs jours : une expiation pour chaque jour (al-Kharashī).",
      "Avoir très faim ou très soif, ou craindre de tomber malade : pas d'expiation (al-Dasūqī)."
    ],
    exemple: "Trois amis ont mangé un jour de ramadan. Gontran avait oublié qu'il jeûnait. Hildegarde a eu un malaise, et on lui a donné du sucre. Raoul avait envie d'un sandwich, et il s'est dit : « Tant pis. » Tous les trois rattrapent. Seul Raoul doit aussi expier.",
    erreurs_frequentes: [
      "Croire que l'on expie chaque fois que l'on rompt un jour de ramadan.",
      "Se dire qu'une envie de manger est une excuse.",
      "N'oser demander à personne, alors que l'on s'est trompé de bonne foi."
    ],
    termes: [
      { ar: "اِنْتِهَاك", translit: "intihâk", def: "Rompre le jeûne du ramadan en sachant que c'est interdit, sans se soucier du respect dû à ce mois." },
      { ar: "تَأْوِيلٌ قَرِيب", translit: "ta'wîl qarîb", def: "Excuse « proche » : on s'est cru autorisé à rompre son jeûne, en s'appuyant sur un fait réel. Elle dispense d'expier." }
    ],
    quiz: [
      { q: "Tu as mangé par oubli un jour de ramadan. Dois-tu expier ?", choix: ["Oui", "Oui, si tu as beaucoup mangé", "Non, et tu ne rattrapes pas", "Non, tu rattrapes seulement"], bonne: 3, explication: "« فَلَا كَفَّارَةَ عَلَى نَاسٍ » (al-Dardīr)." },
      { q: "Quelqu'un mange exprès trois fois dans la même journée de ramadan. Combien d'expiations doit-il ?", choix: ["Aucune", "Une", "Trois", "Six"], bonne: 1, explication: "« وَلَا تَتَعَدَّدُ بِتَعَدُّدِ الْأَكَلَاتِ » (al-Kharashī) : on compte les jours, pas les repas." },
      { q: "Mise en situation : en plein ramadan, Tancrède achète un burger et le mange, parce que l'odeur lui plaisait. Que doit-il ?", choix: ["Rattraper et expier", "Rattraper seulement", "Expier seulement", "Rien"], bonne: 0, explication: "« وَكَفَّرَ إنْ تَعَمَّدَ » (Khalīl) : il l'a fait exprès, et sans excuse." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "431" },
    alertes: [
      "« ص » de Mawāhib : seulement jusqu'à « تَعَمَّدَ ». La suite est expliquée d'après al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 527 (Shamela 21604, page 526) ; témoins : al-Kharashī et al-ʿAdawī (91/606) ; al-Mawwāq (21611/1019–1020) ; ʿUlaysh (21614/658)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-08",
    kitab: "saw", bab: "01", fasl: "04", ordre: 8,
    titre: "Et si l'on savait que c'était interdit",
    titre_ar: "وَجَهْلٍ",
    objectif: "Savoir si l'on expie quand on ignorait que c'était interdit.",
    matn: "وَجَهْلٍ",
    regle_pratique: "Tu as fait en jeûnant une chose interdite, sans savoir qu'elle l'était ? Tu n'expies pas. Mais si tu savais que c'était interdit, ne pas connaître l'existence de l'expiation ne t'en dispense pas.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On n'expie pas ce que l'on ignorait être interdit. On expie si l'on savait seulement que c'était interdit."
    },
    explication: "Quelqu'un vient d'entrer dans l'islam. On lui a dit : « Le jour, ne mange pas et ne bois pas. » Personne ne lui a parlé des rapports entre époux. Il l'apprend trop tard. Doit-il expier ? Non : il ne savait pas, il n'a donc manqué de respect à rien. C'est le جَهْل (jahl), l'ignorance, dont parle Khalīl. Attention à la nuance. Celui qui dit : « Je savais que c'était interdit, mais pas qu'il fallait nourrir soixante pauvres » a bien commis la faute en connaissance de cause. Lui, il expie. La leçon ? Quand on ne sait pas, on demande avant.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Dans l'école, l'avis connu est que l'ignorant n'expie pas : il n'a pas voulu fouler son jeûne aux pieds.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (al-Jazūlī, par al-Ḥaṭṭāb)", avis: "L'ignorant ne doit rien, dit-il à propos de l'expiation.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "L'ignorant est comme celui qui l'a fait exprès : il rattrape et il expie.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَأَمَّا جَهْلُ وُجُوبِهَا مَعَ عِلْمِ حُرْمَتِهِ فَلَا يُسْقِطُهَا », ignorer qu'il faut expier, tout en sachant que c'est interdit, n'en dispense pas (al-Dardīr).",
    tarjih_hattab: "Khalīl ne parle pas ici de celui qui ignore que l'on est en ramadan : pour lui, c'est évident, et personne ne discute. Il parle de celui qui ignore une règle connue du jeûne.",
    tanbihat: [
      "Tu as mangé le jour du doute, puis tu apprends que c'était le premier jour du ramadan : pas d'expiation.",
      "On n'a pas le droit de rompre son jeûne en se disant « cela doit être permis », sans l'avoir entendu de quelqu'un (al-Jazūlī)."
    ],
    divergences: [],
    exemple: "Wandrille est musulman depuis dix jours, et c'est son premier ramadan. Il croyait qu'un verre d'eau restait permis. Un collègue lui explique avec le sourire. Wandrille rattrapera, sans expier. Le soir, il écrit une liste de questions pour l'imam. « Comme cela, je saurai. »",
    erreurs_frequentes: [
      "Se croire dispensé d'expier parce que l'on ignorait le montant.",
      "Faire quelque chose sans savoir, au lieu de demander.",
      "Accabler quelqu'un qui débute."
    ],
    termes: [
      { ar: "جَهْل", translit: "jahl", def: "Ignorance : ici, ne pas savoir qu'une chose est interdite pendant le jeûne." }
    ],
    quiz: [
      { q: "Tu savais que c'était interdit, mais tu ignorais qu'il fallait expier. Dois-tu expier ?", choix: ["Non, si tu regrettes", "Seulement la moitié", "Oui", "Non"], bonne: 2, explication: "« تَلْزَمُهُ الْكَفَّارَةُ » (al-Dasūqī), quand on savait que l'acte était interdit." },
      { q: "Pourquoi l'ignorant n'expie-t-il pas, selon al-Lakhmī ?", choix: ["Il est trop pauvre", "Il n'a pas voulu manquer de respect à son jeûne", "Il est nouveau dans le quartier", "Il a déjà rattrapé"], bonne: 1, explication: "« لِأَنَّهُ لَمْ يَقْصِدِ انْتِهَاكَ صَوْمِهِ » (al-Lakhmī, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le trentième jour de chaʿbân, Ferréol déjeune. À quinze heures, on annonce que le ramadan avait commencé. Doit-il expier ?", choix: ["Oui, mais à moitié", "Oui", "Oui, s'il a bien mangé", "Non"], bonne: 3, explication: "« لَا كَفَّارَةَ عَلَيْهِ » (al-Ḥaṭṭāb), au sujet de celui qui a mangé avant l'annonce." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "431-432" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 527 (Shamela 21604, page 526) ; témoins : al-Kharashī et al-ʿAdawī (91/606) ; al-Mawwāq (21611/1020) ; ʿUlaysh (21614/658)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-09",
    kitab: "saw", bab: "01", fasl: "04", ordre: 9,
    titre: "Seulement pendant le ramadan",
    titre_ar: "فِي رَمَضَانَ فَقَطْ",
    objectif: "Savoir pour quels jours l'expiation existe.",
    matn: "فِي رَمَضَانَ فَقَطْ",
    regle_pratique: "On expie seulement pour un jour rompu pendant le mois de ramadan lui-même. Rompre un jour de rattrapage, un jour promis ou un jeûne en plus n'oblige jamais à cette expiation.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Hors du ramadan : pas d'expiation. On suit les règles du rattrapage (fiches 01, 04 et 05)."
    },
    explication: "En novembre, tu rattrapes un jour de ramadan, et tu manges exprès à midi. Faut-il une كَفَّارَة (kaffâra), une expiation ? Non, même si ce jour est obligatoire. Pourquoi cette différence ? Le mois de ramadan a droit à un respect que les autres jours n'ont pas. Et le texte qui impose l'expiation parle du ramadan. On ne l'étend pas à un autre jeûne. Khalīl tient en deux mots : « seulement en ramadan ». Tu n'es pas libre pour autant de rompre quand tu veux : le jour que tu devais, tu le dois toujours.",
    aqwal: [
      { auteur: "Avis répandu (ash-Shāmil, par al-Ḥaṭṭāb)", avis: "Même celui qui a promis de jeûner toute sa vie n'expie pas quand il rompt un jour.", statut: "mashhur" },
      { auteur: "Saḥnūn (par al-Ḥaṭṭāb)", avis: "Celui qui a promis cela et rompt sans excuse nourrit un pauvre d'une mesure (moudd). Il a dit aussi : soixante pauvres.", statut: "qawl" },
      { auteur: "Ibn al-Mājishūn (par al-Ḥaṭṭāb)", avis: "Il expie comme pour un jour de ramadan, car il ne lui reste aucun jour pour rattraper.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « لَا فِي قَضَائِهِ وَلَا فِي كَفَّارَةٍ أَوْ غَيْرِهَا », ni pour un rattrapage, ni pour un jeûne d'expiation ou un autre (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui avait promis de jeûner toute sa vie et rompt un jour exprès ne doit rien, mais il demande pardon à Dieu (Abū l-Ḥasan al-Maqdisī)."
    ],
    divergences: [
      "Celui qui a promis les lundis et jeudis et en rompt un exprès : il rattrape, sans expier (al-Dasūqī, d'après al-Majmūʿ)."
    ],
    exemple: "Quentin a deux jours à rattraper. Le premier, en janvier, il craque devant une crêpe. « Dois-je expier ? » demande-t-il. « Non, lui répond sa sœur, nous ne sommes plus en ramadan. Mais ce jour, tu le dois encore. » Il recommence la semaine suivante, loin de la crêperie.",
    erreurs_frequentes: [
      "Croire qu'un rattrapage rompu oblige à expier.",
      "Prendre un rattrapage à la légère, parce qu'il n'y a pas d'expiation."
    ],
    termes: [
      { ar: "كَفَّارَة", translit: "kaffâra", def: "Expiation : acte imposé pour réparer certaines fautes, comme nourrir des pauvres ou jeûner." }
    ],
    quiz: [
      { q: "Tu romps exprès un jour que tu rattrapais. Dois-tu expier ?", choix: ["Non, mais tu dois toujours ce jour", "Oui, pour deux jours", "Non, et ce jour est effacé", "Oui"], bonne: 0, explication: "« لَا فِي قَضَائِهِ » (al-Dardīr) : pas d'expiation pour un rattrapage." },
      { q: "Pourquoi expie-t-on seulement pendant le ramadan ?", choix: ["Les autres jeûnes sont tous facultatifs", "On y mange davantage", "Ce mois a droit à un respect particulier", "Les jours y sont plus longs"], bonne: 2, explication: "« لِأَدَاءِ رَمَضَانَ حُرْمَةً لَيْسَتْ لِغَيْرِهِ » (al-Dasūqī)." },
      { q: "Mise en situation : Séraphine avait promis de jeûner le 3 mai. Ce jour-là, elle mange exprès, sans raison. Que doit-elle ?", choix: ["Rattraper, sans expier", "Rien", "Jeûner deux mois", "Rattraper et nourrir soixante pauvres"], bonne: 0, explication: "« قَضَاهُ » (la Mudawwana, par al-Ḥaṭṭāb), au sujet de celui qui rompt exprès un jeudi promis." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "432-433" },
    alertes: [
      "Le mot « expiation » désigne ici l'expiation du ramadan, celle que Khalīl décrit plus loin (soixante pauvres à nourrir).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 527–528 (Shamela 21604, pages 526–527) ; témoins : al-Kharashī et al-ʿAdawī (91/606) ; al-Mawwāq (21611/1020) ; ʿUlaysh (21614/658)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-10",
    kitab: "saw", bab: "01", fasl: "04", ordre: 10,
    titre: "Par des rapports",
    titre_ar: "جِمَاعًا",
    objectif: "Savoir ce que l'on doit pour des rapports en plein jour de ramadan.",
    matn: "جِمَاعًا",
    regle_pratique: "Avoir des rapports exprès, un jour de ramadan, oblige à rattraper ce jour et à expier. Cela vaut pour l'homme comme pour la femme, si elle était d'accord.",
    qualification: {
      hukm: "haram",
      nature: "mubtil",
      effet_si_omis: "On rattrape le jour, et chacun des deux expie. Par oubli, on rattrape seulement."
    },
    explication: "Nous avons vu que les époux attendent la nuit (fiche saw-01-03-14). Et s'ils n'attendent pas ? C'est le premier cas d'expiation que cite Khalīl. Le جِمَاع (jimâʿ), le rapport conjugal, rompt le jeûne, même s'il est bref. Le Prophète lui-même a demandé une expiation pour cela, rappelle Ibn Yūnus. Les conditions des fiches précédentes restent valables : il faut l'avoir fait exprès, librement, en sachant que c'est interdit. Un couple qui avait oublié rattrape, sans plus. Celle que l'on a forcée n'expie pas : c'est l'homme qui expie pour elle. Et un rêve, pendant la sieste ? On ne choisit pas ses rêves : le jeûne tient.",
    aqwal: [
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "Le Prophète a rendu l'expiation obligatoire pour celui qui, par un rapport, foule aux pieds le respect du mois.", statut: "non_precise" },
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "Un rapport par oubli pendant le ramadan oblige seulement à rattraper.", statut: "non_precise" },
      { auteur: "ʿAbd al-Wahhāb (par al-Ḥaṭṭāb)", avis: "Un rêve qui se termine par un écoulement, pendant le jour, ne rompt pas le jeûne.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَسَوَاءٌ كَانَ الْمُتَعَمِّدُ رَجُلًا أَوْ امْرَأَةً », que la personne qui l'a fait exprès soit un homme ou une femme (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Pour un rapport par oubli, Ibn ʿArafa signale plusieurs avis. L'un d'eux demande de faire le bien que l'on peut."
    ],
    divergences: [
      "La femme était d'accord le matin, et ses règles arrivent le soir : elle doit tout de même rattraper et expier (la Mudawwana, par al-Mawwāq).",
      "Plusieurs fois le même jour : une seule expiation. Plusieurs jours : une par jour (al-Kharashī)."
    ],
    exemple: "Un dimanche de ramadan, un jeune couple se laisse aller en début d'après-midi. Ils savaient que c'était interdit. Le soir, gênés, ils en parlent à un imam. Il ne les accable pas. Il leur explique ce que chacun doit : un jour à rattraper, et une expiation. Ils s'y mettent dès la semaine suivante.",
    erreurs_frequentes: [
      "Croire que seul l'homme est concerné.",
      "Penser que, puisque la journée est perdue, on peut recommencer.",
      "S'inquiéter d'un rêve fait pendant la sieste."
    ],
    termes: [
      { ar: "جِمَاع", translit: "jimâʿ", def: "Rapport conjugal." }
    ],
    quiz: [
      { q: "Deux époux ont un rapport exprès, en plein jour de ramadan, d'un commun accord. Que doivent-ils ?", choix: ["Ils rattrapent seulement", "La femme seule rattrape", "Chacun rattrape et expie", "L'homme seul expie"], bonne: 2, explication: "« رَجُلًا أَوْ امْرَأَةً » (al-Dardīr) : la règle vise les deux." },
      { q: "Et s'ils avaient tous les deux oublié que c'était le ramadan ?", choix: ["Ils expient", "Ils ne doivent rien", "Ils recommencent le mois", "Ils rattrapent seulement"], bonne: 3, explication: "« أَوْ جَامَعَ فِي رَمَضَانَ نَاسِيًا فَعَلَيْهِ الْقَضَاءُ فَقَطْ » (la Mudawwana, par al-Mawwāq)." },
      { q: "Mise en situation : pendant sa sieste, un jour de ramadan, Lubin fait un rêve et se réveille mouillé. Que doit-il ?", choix: ["Rien, son jeûne tient", "Rattraper et expier", "Expier", "Rattraper ce jour"], bonne: 0, explication: "« لَمْ يَفْسُدْ صَوْمُهُ، وَلَا قَضَاءَ عَلَيْهِ » (ʿAbd al-Wahhāb, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "433" },
    alertes: [
      "Sujet intime : la fiche emploie des mots simples. Les cas particuliers énumérés par les textes ne sont pas repris.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 528 (Shamela 21604, page 527) ; témoins : al-Kharashī et al-ʿAdawī (91/606) ; al-Mawwāq (21611/1015 et 1020) ; ʿUlaysh (21614/658)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-11",
    kitab: "saw", bab: "01", fasl: "04", ordre: 11,
    titre: "Ou en décidant, en pleine journée, de ne plus jeûner",
    titre_ar: "أَوْ رَفْعَ نِيَّةٍ نَهَارًا",
    objectif: "Savoir ce qui se passe quand on décide de ne plus jeûner.",
    matn: "أَوْ رَفْعَ نِيَّةٍ نَهَارًا",
    regle_pratique: "En ramadan, décider pour de bon, en pleine journée, « je ne jeûne plus » rompt ton jeûne, même si tu n'as rien mangé : tu rattrapes et tu expies. Une simple envie de manger, que tu ne suis pas, ne fait rien.",
    qualification: {
      hukm: "haram",
      nature: "mubtil",
      effet_si_omis: "On rattrape le jour, et l'on expie."
    },
    explication: "Le jeûne tient par deux choses : ne rien avaler, et vouloir jeûner. Si l'on retire la نِيَّة (niyya), l'intention, il s'écroule. Cela s'appelle le رَفْض (rafḍ), le rejet. Même chose si l'aube se lève alors que tu avais décidé de ne pas jeûner : changer d'avis avant le lever du soleil ne sert à rien. Faut-il pour autant surveiller chacune de ses pensées ? Non ! « J'ai faim, je mangerais bien quelque chose » n'est pas un rejet. « Si je trouve du pain, je le mange », puis tu n'en trouves pas : rien non plus. Pour rompre ainsi, il faut une vraie décision d'arrêter.",
    aqwal: [
      { auteur: "Mālik, dans la Mudawwana (par al-Mawwāq)", avis: "Celui qui commence la journée en voulant ne pas jeûner rattrape et expie, même s'il n'a rien mangé.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Pour celui qui y renonce plus tard dans la journée, il préfère que l'on expie. Il ne savait plus ce que Mālik avait dit de l'expiation.", statut: "non_precise" },
      { auteur: "Saḥnūn (par al-Ḥaṭṭāb)", avis: "Pas d'expiation, et le rattrapage est seulement recommandé.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "Le vouloir après l'aube ne suffit pas à rompre le jeûne.", statut: "qawl" }
    ],
    muatamad: "Confirmé : expie celui qui a rejeté son intention exprès, « وَأَوْلَى لَيْلًا وَطَلَعَ الْفَجْرُ رَافِعًا لَهَا », et plus encore s'il l'a fait la nuit et que l'aube l'a trouvé ainsi (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "« Si je trouve à manger, je mange. » Tu en trouves, mais tu ne manges pas : rien, disent al-Dardīr et ʿUlaysh. Mais si tu as dit « si j'en trouve, je ne jeûne plus » et que tu en trouves, al-ʿAdawī demande de rattraper et d'expier. Al-Dasūqī explique que les deux phrases sont différentes.",
      "Tu veux boire, tu tends la main vers le verre, puis tu y renonces : rien (al-Lakhmī, par al-Dasūqī)."
    ],
    exemple: "Quatorze heures, premier jour du ramadan. Blaise a mal au ventre tant il a faim. Il ouvre le frigo, regarde un yaourt, soupire, et referme la porte. Son jeûne est intact. Sa colocataire Ysaline, elle, a posé son sac et décidé : « C'est fini, j'arrête. » Une heure après, elle regrette. Trop tard, même si elle n'a rien avalé.",
    erreurs_frequentes: [
      "Croire que seul ce que l'on avale rompt le jeûne.",
      "Prendre une envie de manger pour un rejet du jeûne.",
      "Se dire que l'on peut arrêter à midi et reprendre à treize heures."
    ],
    termes: [
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." },
      { ar: "رَفْض", translit: "rafḍ", def: "Rejet d'un acte d'adoration : l'intention de l'annuler." }
    ],
    quiz: [
      { q: "En plein ramadan, tu décides pour de bon de ne plus jeûner, puis tu regrettes. Tu n'as rien mangé. Ton jeûne tient-il ?", choix: ["Oui, si tu regrettes avant le soir", "Oui, si tu bois seulement", "Oui, tu n'as rien avalé", "Non"], bonne: 3, explication: "« أَوْ رَفْعَ نِيَّةٍ نَهَارًا » (Khalīl) : retirer son intention le jour rompt le jeûne." },
      { q: "Tu te dis : « Si je trouve un gâteau, je le mange. » Tu n'en trouves pas. Que dois-tu ?", choix: ["Rattraper", "Rien", "Rattraper et expier", "Expier"], bonne: 1, explication: "« لَا إنْ عَلَّقَ الْفِطْرَ عَلَى شَيْءٍ وَلَمْ يَحْصُلْ » (al-Dardīr)." },
      { q: "Mise en situation : en ramadan, Aubin a très soif. Il prend un verre, hésite, puis le repose sans boire. Son jeûne est-il rompu ?", choix: ["Oui, dès qu'il a pris le verre", "Oui, il rattrape", "Non", "Oui, il expie"], bonne: 2, explication: "« لِأَنَّ هَذَا لَيْسَ رَفْعًا لِلنِّيَّةِ » (al-Dasūqī), au sujet de celui qui a voulu manger ou boire, puis y a renoncé." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "433-434" },
    alertes: [
      "Texte : « رَفْعُ » dans Mawāhib, « رَفْعَ » ailleurs ; même sens (n° 1837).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 528 (Shamela 21604, page 527) ; témoins : al-Kharashī et al-ʿAdawī (91/606) ; al-Mawwāq (21611/1020) ; ʿUlaysh (21614/658)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-328 */
  /* Unité 329 — saw-01-04-12 à -15b : manger exprès, chercher le plaisir ; comment expier */
  {
    id: "saw-01-04-12",
    kitab: "saw", bab: "01", fasl: "04", ordre: 12,
    titre: "Ou en mangeant ou en buvant, par la bouche",
    titre_ar: "أَوْ أَكْلًا أَوْ شُرْبًا بِفَمٍ فَقَطْ",
    objectif: "Savoir que manger ou boire exprès en ramadan oblige à expier.",
    matn: "أَوْ أَكْلًا أَوْ شُرْبًا بِفَمٍ فَقَطْ",
    regle_pratique: "Manger ou boire exprès un jour de ramadan, même un tout petit peu, oblige à rattraper ce jour et à expier. Ce qui entre par le nez, l'oreille ou l'œil oblige seulement à rattraper.",
    qualification: {
      hukm: "haram",
      nature: "mubtil",
      effet_si_omis: "Par la bouche, exprès : on rattrape et l'on expie. Par une autre voie : on rattrape."
    },
    explication: "C'est le cas le plus courant. On a faim ou soif, on n'a pas d'excuse, et l'on mange. Un seul biscuit suffit. Khalīl précise pourtant : « par la bouche, seulement ». Pourquoi ? La كَفَّارَة (kaffâra), l'expiation, est là pour retenir une envie. On a envie de manger un gâteau. Personne n'a envie de boire par le nez ! Celui qui met des gouttes dans son nez en plein jour rattrape donc sa journée, sans expier. Et un caillou avalé exprès ? D'après ce que Khalīl a choisi plus haut, il compte comme de la nourriture. Mais Ibn ʿAbd as-Salām trouvait plus juste de ne pas demander d'expiation.",
    aqwal: [
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "On expie pour ce qui arrive dans le ventre en passant par la bouche.", statut: "non_precise" },
      { auteur: "Avis répandu (al-Kharashī)", avis: "Ce qui passe par le nez ou l'oreille n'oblige pas à expier.", statut: "mashhur" },
      { auteur: "Abū Muṣʿab (par Ibn Rushd, dans al-Mawwāq)", avis: "Même par une autre voie que la bouche, on expie si on l'a fait exprès.", statut: "qawl" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "Pour de la terre ou un caillou, il est plus juste de ne pas demander d'expiation.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَا كَفَّارَةَ فِيمَا يَصِلُ مِنْ نَحْوِ أَنْفِهِ », pas d'expiation pour ce qui passe par le nez ou une voie semblable (al-Dardīr).",
    tarjih_hattab: "Il se demande si Khalīl vise seulement la nourriture habituelle, ou aussi un caillou. Pour lui, le texte de Khalīl va plutôt dans le second sens.",
    tanbihat: [],
    divergences: [
      "L'eau a atteint la gorge, puis on l'a recrachée : il faut rattraper. Faut-il expier ? Al-Dardīr et al-Dasūqī demandent que l'eau soit arrivée dans le ventre. Al-Bannānī, cité par ʿUlaysh, dit que la gorge suffit. ʿUlaysh soutient le premier avis."
    ],
    exemple: "Quinze heures, en ramadan. Valère passe devant une boulangerie, achète un chausson aux pommes et le mange en marchant. Il n'est ni malade ni en voyage. Il avait juste envie. Le soir, il le regrette. Il devra jeûner un autre jour, et expier. Sa mère, elle, a mis des gouttes dans son nez à midi : un jour à rattraper, rien de plus.",
    erreurs_frequentes: [
      "Croire qu'une petite bouchée ne compte pas.",
      "Se dire que l'on rattrapera, et oublier l'expiation.",
      "Croire que des gouttes dans le nez obligent à expier."
    ],
    termes: [
      { ar: "كَفَّارَة", translit: "kaffâra", def: "Expiation : acte imposé pour réparer certaines fautes, comme nourrir des pauvres ou jeûner." }
    ],
    quiz: [
      { q: "Tu manges exprès un seul biscuit, un jour de ramadan, sans excuse. Que dois-tu ?", choix: ["Rattraper et expier", "Expier seulement", "Rattraper seulement", "Rien, c'est trop peu"], bonne: 0, explication: "« أَيْ وَلَوْ شَيْئًا قَلِيلًا » (al-Dasūqī) : même un petit peu." },
      { q: "Pourquoi n'expie-t-on pas pour ce qui passe par le nez ?", choix: ["Parce que c'est un médicament cher", "Parce que le nez est toujours propre", "Parce que cela ne rompt jamais le jeûne", "Personne n'a envie de se nourrir ainsi"], bonne: 3, explication: "« لِأَنَّ هَذَا لَا تَتَشَوَّفُ إلَيْهِ النُّفُوسُ » (al-Dasūqī)." },
      { q: "Mise en situation : en ramadan, Philibert, en pleine santé, boit un soda à midi parce qu'il fait beau. Que doit-il ?", choix: ["Rattraper et expier", "Rien", "Finir la journée, et c'est tout", "Rattraper seulement"], bonne: 0, explication: "« أَوْ أَكْلًا أَوْ شُرْبًا » (Khalīl) : boire exprès oblige à expier." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "434" },
    alertes: [
      "« ص » de Mawāhib : sans « بِفَمٍ فَقَطْ », « par la bouche seulement ». Ces mots sont expliqués d'après al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 528 (Shamela 21604, page 527) ; témoins : al-Kharashī et al-ʿAdawī (91/606–607) ; al-Mawwāq (21611/1021) ; ʿUlaysh (21614/658–659)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-12b",
    kitab: "saw", bab: "01", fasl: "04", ordre: 12,
    titre: "Même en avalant l'écorce qui sert à se frotter les dents",
    titre_ar: "وَإِنْ بِاسْتِيَاكٍ بِجَوْزَاءَ",
    objectif: "Savoir ce que l'on risque avec un bâtonnet qui laisse du jus dans la bouche.",
    matn: "وَإِنْ بِاسْتِيَاكٍ بِجَوْزَاءَ",
    regle_pratique: "Pendant le jeûne, n'utilise pas un bâtonnet pour les dents qui colore ou parfume ta salive. En ramadan, avaler exprès ce jus oblige à rattraper et à expier.",
    qualification: {
      hukm: "haram",
      nature: "mubtil",
      effet_si_omis: "Avalé exprès : on rattrape et l'on expie. Avalé par oubli : on rattrape."
    },
    explication: "Se frotter les dents avec un bâtonnet, le سِوَاك (siwâk), est permis au jeûneur. Mais il y a bâtonnet et bâtonnet. Autrefois, au Maghreb et en Inde, on se servait d'une écorce tirée des racines du noyer. Elle laisse du jus dans la bouche. Khalīl la prend comme exemple extrême : même avec elle, ce qui descend compte. Al-Bājī donne la règle générale. Dès que la salive est changée par ce que l'on mâche, ce n'est plus de la salive. L'avaler exprès, c'est avaler quelque chose. Un bâtonnet sec, sans goût ni jus, ne pose pas ce problème.",
    aqwal: [
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "Un bâtonnet frais change la salive. Avaler ce jus exprès : on expie. Par oubli, ou en se croyant autorisé : on rattrape seulement.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "Celui qui ne savait pas qu'il fallait cracher ce jus ne doit rien.", statut: "qawl" },
      { auteur: "Ibn Lubāba (par al-Kharashī)", avis: "Écorce de noyer utilisée la nuit, et encore dans la bouche le matin : on rattrape. Utilisée le jour : on rattrape et l'on expie.", statut: "non_precise" }
    ],
    muatamad: "Confirmé pour celui qui l'utilise exprès le jour et l'avale, « وَابْتَلَعَهَا وَلَوْ غَلَبَةً », même sans le vouloir (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Utilisée la nuit, puis avalée exprès le jour : al-Dardīr demande aussi d'expier. Al-Bannānī, cité par al-Dasūqī, conteste : Ibn Lubāba ne demandait d'expier que pour un usage de jour."
    ],
    exemple: "Le grand-père de Thècle lui a offert un bâtonnet encore vert, au goût fort. En ramadan, elle le garde pour le soir. Dans la journée, elle en prend un autre, sec et sans goût. Un midi, distraite, elle prend le vert. Elle sent le jus, crache aussitôt et se rince la bouche.",
    erreurs_frequentes: [
      "Penser que tous les bâtonnets se valent pendant le jeûne.",
      "Avaler le jus en se disant que c'est de la salive."
    ],
    termes: [
      { ar: "سِوَاك", translit: "siwâk", def: "Frottement des dents avec un bâtonnet (ou autre chose) pour les nettoyer ; aussi le bâtonnet lui-même." }
    ],
    quiz: [
      { q: "Ton bâtonnet laisse un jus au goût fort. Tu jeûnes, et tu t'en aperçois. Que fais-tu ?", choix: ["Tu expies tout de suite", "Tu arrêtes de jeûner", "Tu craches", "Tu avales, c'est de la salive"], bonne: 2, explication: "« لِأَنَّهُ يُغَيِّرُ الرِّيقَ » (al-Bājī, par al-Mawwāq) : ce n'est plus de la simple salive." },
      { q: "En ramadan, on avale ce jus par oubli. Que doit-on, selon al-Bājī ?", choix: ["Expier seulement", "Jeûner deux mois", "Rattraper et expier", "Rattraper seulement"], bonne: 3, explication: "« وَفِي التَّأْوِيلِ وَالنِّسْيَانِ الْقَضَاءُ فَقَطْ » (al-Bājī, par al-Mawwāq)." },
      { q: "Mise en situation : Anicet jeûne et veut se frotter les dents à midi. Il a un bâtonnet sec et un autre plein de jus. Lequel prend-il ?", choix: ["Aucun, c'est toujours interdit", "Les deux ensemble", "Le sec", "Celui qui est plein de jus"], bonne: 2, explication: "« مُغَيِّرٍ لِلرِّيقِ » (al-Kharashī) : c'est le bâtonnet frais, qui change la salive, qui pose problème." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "434" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. La page indiquée est celle des segments voisins.",
      "Les textes parlent de bâtonnets et d'écorces. Ils ne disent rien du dentifrice ; la fiche n'en dit rien non plus.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 528–529 (Shamela 21604, pages 527–528) ; témoins : al-Kharashī et al-ʿAdawī (91/607) ; al-Mawwāq (21611/1021) ; ʿUlaysh (21614/659–660)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-12c",
    kitab: "saw", bab: "01", fasl: "04", ordre: 12,
    titre: "Ou en provoquant le plaisir, même en y pensant longtemps, selon son habitude",
    titre_ar: "أَوْ مَنِيًّا وَإِنْ بِإِدَامَةِ فِكْرٍ إلَّا أَنْ يُخَالِفَ عَادَتَهُ عَلَى الْمُخْتَارِ",
    objectif: "Savoir ce que l'on doit quand on a cherché le plaisir en jeûnant.",
    matn: "أَوْ مَنِيًّا وَإِنْ بِإِدَامَةِ فِكْرٍ إلَّا أَنْ يُخَالِفَ عَادَتَهُ عَلَى الْمُخْتَارِ",
    regle_pratique: "En ramadan, provoquer exprès un écoulement de désir oblige à rattraper et à expier, même sans rapport. Cela vaut pour un baiser ou des caresses, et pour des pensées ou des regards que l'on prolonge.",
    qualification: {
      hukm: "haram",
      nature: "mubtil",
      effet_si_omis: "On rattrape et l'on expie. Pour des pensées ou des regards prolongés, on rattrape sans expier si, d'habitude, ils n'ont pas cet effet."
    },
    explication: "Il n'y a pas que les rapports. Celui qui cherche le plaisir en plein jour, jusqu'au bout, a gâché son jeûne de la même façon : il doit la كَفَّارَة (kaffâra), l'expiation. Pour un baiser ou des caresses, une seule fois suffit. Pour une pensée ou un regard, il faut l'avoir fait durer. Une image qui traverse l'esprit n'est pas une faute ; la nourrir pendant une heure, c'est autre chose. Et si l'on ne s'y attendait vraiment pas ? Pour les pensées et les regards, Khalīl en tient compte : si, d'habitude, cela n'a pas cet effet, on rattrape sans expier.",
    aqwal: [
      { auteur: "Mālik, dans la Mudawwana (par al-Dasūqī)", avis: "Dans tous ces cas, on rattrape et l'on expie.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim, dans la Mudawwana (par al-Dasūqī)", avis: "On rattrape et l'on expie, sauf pour un regard ou une pensée que l'on n'a pas prolongés.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Dasūqī)", avis: "On rattrape, sans expier.", statut: "qawl" },
      { auteur: "Al-Lakhmī (par al-Dasūqī)", avis: "Il faut regarder l'habitude de chacun. Celui à qui cela n'arrive jamais n'expie pas.", statut: "qawl" }
    ],
    muatamad: "Confirmé. Pour un baiser ou des caresses, on expie « وَإِنْ خَالَفَ عَادَتَهُ عَلَى الْمُعْتَمَدِ », même si cela n'arrive pas d'habitude (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Bannānī, cité par al-Dasūqī, se demande d'où vient cet avis retenu sur le baiser. Al-ʿAdawī, le maître d'al-Dasūqī, le confirme.",
      "Un baiser d'adieu ou de tendresse, sans chercher le plaisir : on rattrape, sans expier (al-ʿAdawī)."
    ],
    exemple: "Le ramadan, Aurélien et sa femme gardent leurs moments de tendresse pour la nuit. Le jour, quand une pensée lui vient, il se lève, téléphone à un ami ou va marcher. Une fois, il s'est laissé entraîner jusqu'au bout. Il a demandé conseil : un jour à rattraper, et une expiation. Depuis, il évite de rester seul avec son écran.",
    erreurs_frequentes: [
      "Croire que seul un rapport complet oblige à expier.",
      "Se sentir coupable d'une pensée passagère.",
      "Rester dans une situation dont on connaît la suite."
    ],
    termes: [
      { ar: "كَفَّارَة", translit: "kaffâra", def: "Expiation : acte imposé pour réparer certaines fautes, comme nourrir des pauvres ou jeûner." }
    ],
    quiz: [
      { q: "En ramadan, quelqu'un cherche le plaisir seul, exprès, jusqu'au bout. Que doit-il ?", choix: ["Rattraper et expier", "Rattraper seulement", "Rien, il n'y a pas eu de rapport", "Expier seulement"], bonne: 0, explication: "« أَوْ مَنِيًّا وَإِنْ بِإِدَامَةِ فِكْرٍ » (Khalīl) : il range ce cas avec ceux qui obligent à expier." },
      { q: "Une image te traverse l'esprit, et tu passes à autre chose. Rien ne se produit. Ton jeûne est-il touché ?", choix: ["Oui, tu expies", "Oui, tu rattrapes", "Oui, si c'est le ramadan", "Non"], bonne: 3, explication: "« فَالْتَذَّ بِقَلْبِهِ فَلَا حُكْمَ لِلَّذَّةِ » (Ibn Bashīr, par al-Mawwāq)." },
      { q: "Mise en situation : à la gare, Maxence embrasse sa femme pour lui dire au revoir, sans rien chercher. Doit-il expier s'il en résulte un écoulement ?", choix: ["Non", "Oui", "Oui, mais à moitié", "Oui, tous les deux"], bonne: 0, explication: "« لِقُبْلَةِ وَدَاعٍ، أَوْ رَحْمَةٍ فَلَا كَفَّارَةَ عَلَيْهِ » (al-ʿAdawī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "434" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. La page indiquée est celle des segments voisins.",
      "Sujet intime : la fiche emploie des mots simples.",
      "Texte de ʿUlaysh (21614/660) : « الثَّابِتُ لِابْنِ الْقَاسِمِ » ; lire « الثَّالِثُ », le troisième avis, comme chez al-Dasūqī (n° 1882).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 529 (Shamela 21604, page 528) ; témoins : al-Kharashī et al-ʿAdawī (91/607) ; al-Mawwāq (21611/1021–1022) ; ʿUlaysh (21614/660)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-12d",
    kitab: "saw", bab: "01", fasl: "04", ordre: 12,
    titre: "Et si un seul regard a suffi ? Deux lectures",
    titre_ar: "وَإِنْ أَمْنَى بِتَعَمُّدِ نَظْرَةٍ فَتَأْوِيلَانِ",
    objectif: "Savoir si un seul regard suffit pour devoir expier.",
    matn: "وَإِنْ أَمْنَى بِتَعَمُّدِ نَظْرَةٍ فَتَأْوِيلَانِ",
    regle_pratique: "En jeûnant, détourne vite les yeux de ce qui te trouble. Si un seul regard, même voulu, a provoqué un écoulement un jour de ramadan, tu rattrapes ce jour. Selon l'avis le plus solide, tu n'expies pas.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On rattrape, sans expier."
    },
    explication: "La fiche précédente parlait de regards prolongés. Ici, il n'y en a eu qu'un, mais il était voulu. La Mudawwana dit : sans insister du regard, on rattrape seulement. Al-Qābisī, lui, demande d'expier si ce regard était voulu. Sont-ils d'accord ? Khalīl répond : تَأْوِيلَانِ (ta'wîlâni), deux lectures. Selon ʿAbd al-Ḥaqq, oui : la Mudawwana parlait d'un regard qui n'était pas voulu. Selon Ibn Yūnus, non : ce sont deux avis différents. Les commentateurs retiennent le plus simple. Pour un seul regard, on n'expie pas.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Kharashī)", avis: "Celui qui n'a pas insisté du regard rattrape seulement.", statut: "rajih" },
      { auteur: "Al-Qābisī (par al-Dasūqī)", avis: "Si ce regard était voulu, il expie.", statut: "qawl" },
      { auteur: "Al-Bājī (par ʿUlaysh)", avis: "L'avis d'al-Qābisī est le bon.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « الرَّاجِحُ مِنْهُمَا عَدَمُ الْكَفَّارَةِ », la plus solide des deux lectures est de ne pas expier (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Si, d'habitude, un regard n'a pas cet effet, tous sont d'accord : pas d'expiation (al-Dardīr).",
      "Celui à qui cela arrive sans cesse, sans rien chercher, ne rattrape même pas : ce serait trop pénible (al-ʿAdawī)."
    ],
    exemple: "Sur son téléphone, une publicité apparaît. Edmond la regarde deux secondes de trop, puis ferme la page. Le mal est fait. Il interroge l'imam après la prière. « Un jour à rattraper. Rien de plus. » Le soir, Edmond installe un bloqueur de publicités.",
    erreurs_frequentes: [
      "Croire que tout regard oblige à expier.",
      "Prendre cette indulgence pour une permission de regarder."
    ],
    termes: [
      { ar: "تَأْوِيلَانِ", translit: "ta'wîlâni", def: "« Deux interprétations » : deux façons dont les commentateurs ont compris un passage de la Mudawwana." }
    ],
    quiz: [
      { q: "Un seul regard, voulu, a provoqué un écoulement en ramadan. Que dois-tu, selon l'avis le plus solide ?", choix: ["Rattraper et expier", "Rien du tout", "Rattraper, sans expier", "Expier seulement"], bonne: 2, explication: "« الرَّاجِحُ مِنْهُمَا عَدَمُ الْكَفَّارَةِ » (al-Dardīr)." },
      { q: "Que veut dire Khalīl par « deux lectures » ?", choix: ["Deux jours à rattraper", "Deux façons de comprendre la Mudawwana", "Deux expiations à faire", "Deux regards"], bonne: 1, explication: "« فَالتَّأْوِيلَانِ بِالْوِفَاقِ وَالْخِلَافِ » (al-Dasūqī) : al-Qābisī est-il d'accord avec elle, ou non ?" },
      { q: "Mise en situation : dans la rue, en ramadan, le regard de Barthélemy tombe sur une affiche. Il détourne les yeux. Rien ne se produit. Que doit-il ?", choix: ["Rattraper et expier", "Expier", "Rattraper ce jour", "Rien"], bonne: 3, explication: "« بِتَعَمُّدِ نَظْرَةٍ » (Khalīl) : la question se pose pour un regard voulu, suivi d'un écoulement. Ici, il n'y a rien eu." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "434" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. La page indiquée est celle des segments voisins.",
      "Sujet intime : la fiche emploie des mots simples.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 529–530 (Shamela 21604, pages 528–529) ; témoins : al-Kharashī et al-ʿAdawī (91/607–608) ; al-Mawwāq (21611/1022) ; ʿUlaysh (21614/661)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-13",
    kitab: "saw", bab: "01", fasl: "04", ordre: 13,
    titre: "Expier, c'est nourrir soixante pauvres",
    titre_ar: "بِإِطْعَامِ سِتِّينَ مِسْكِينًا",
    objectif: "Savoir à combien de pauvres on donne pour expier.",
    matn: "بِإِطْعَامِ سِتِّينَ مِسْكِينًا",
    regle_pratique: "Pour expier un jour de ramadan, donne à manger à soixante pauvres. Il faut soixante personnes différentes : nourrir la même soixante fois ne compte pas.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "S'il en manque, on complète jusqu'à soixante personnes."
    },
    explication: "Soixante, ce n'est pas un nombre de repas. C'est un nombre de personnes. Un مِسْكِين (miskîn) est quelqu'un qui manque du nécessaire. On pourrait se dire : je connais une famille dans le besoin, je l'aide pendant deux mois, cela revient au même. Eh bien non. Al-Qarāfī explique la différence : le but est de soulager soixante personnes, et non une seule soixante fois. Le bien est plus grand. Et parmi elles, il y a peut-être quelqu'un dont Dieu exauce les prières ! Que leur donne-t-on ? De la nourriture, qui devient à eux : ils la mangent ou la vendent, comme ils veulent.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "Nourrir soixante pauvres, avec une mesure (moudd) pour chacun.", statut: "non_precise" },
      { auteur: "Al-Qarāfī (par al-Ḥaṭṭāb)", avis: "Le but est de soulager soixante personnes.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : le mot de Khalīl veut dire donner à soixante personnes, « أَيْ مُحْتَاجًا », c'est-à-dire à des gens dans le besoin (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Nourrir un seul pauvre pendant soixante jours ne suffit pas."
    ],
    divergences: [
      "« Pauvre » s'entend ici au sens large : toute personne dans le besoin (al-Dardīr)."
    ],
    exemple: "Olympe doit expier un jour. Elle pense d'abord à sa voisine, une dame seule et très pauvre. « Je lui ferai ses courses pendant deux mois ! » C'est une belle idée, mais ce n'est pas l'expiation. Elle aide donc sa voisine d'un côté. De l'autre, elle prépare soixante parts pour soixante personnes.",
    erreurs_frequentes: [
      "Donner soixante parts à une seule famille de cinq personnes.",
      "Compter des repas au lieu de compter des personnes."
    ],
    termes: [
      { ar: "مِسْكِين", translit: "miskîn", def: "Démuni : celui qui n'a rien du tout. Certains savants en font un synonyme de « pauvre »." }
    ],
    quiz: [
      { q: "Peut-on nourrir un seul pauvre pendant soixante jours pour expier ?", choix: ["Oui", "Oui, pendant le ramadan", "Non", "Oui, s'il est très pauvre"], bonne: 2, explication: "« وَلَوْ أَطْعَمَ مِسْكِينًا وَاحِدًا سِتِّينَ يَوْمًا لَمْ يُجْزِهِ » (al-Ḥaṭṭāb)." },
      { q: "Le pauvre reçoit sa part et préfère la vendre. En a-t-il le droit ?", choix: ["Non, il doit la rendre", "Oui, elle est à lui", "Non, il doit la manger", "Oui, s'il en garde la moitié"], bonne: 1, explication: "« سَوَاءٌ أَكَلَهُ أَوْ بَاعَهُ » (al-Dasūqī)." },
      { q: "Mise en situation : Ludivine a donné à quarante personnes différentes. Que lui reste-t-il à faire ?", choix: ["Rien, c'est assez", "Tout recommencer", "Donner à vingt autres personnes", "Donner une deuxième part à vingt d'entre elles"], bonne: 2, explication: "« بِإِطْعَامِ سِتِّينَ مِسْكِينًا » (Khalīl) : il faut arriver à soixante personnes." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "434-435" },
    alertes: [
      "Ces passages ne parlent ni d'un don en argent, ni d'une association qui distribuerait à ta place. La fiche ne tranche pas ces questions.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 530 (Shamela 21604, page 529) ; témoins : al-Kharashī et al-ʿAdawī (91/608) ; al-Mawwāq (21611/1022) ; ʿUlaysh (21614/661)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-14",
    kitab: "saw", bab: "01", fasl: "04", ordre: 14,
    titre: "Une mesure (moudd) pour chacun",
    titre_ar: "لِكُلٍّ مُدٌّ",
    objectif: "Savoir quelle quantité donner à chaque pauvre.",
    matn: "لِكُلٍّ مُدٌّ",
    regle_pratique: "Donne à chacun des soixante pauvres un moudd de nourriture : ce que contiennent deux mains réunies, de taille moyenne. Les inviter à un repas ne remplace pas cette mesure.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Deux mesures à trente pauvres : il manque trente personnes. On donne à trente autres."
    },
    explication: "Le مُدّ (moudd) est une mesure très simple : tu réunis tes deux mains, ni fermées ni bien étalées, et tu les remplis. C'est la part de chacun. On ne peut pas la doubler pour aller plus vite : deux parts à trente personnes, cela fait seulement trente personnes servies. Un grand repas pour soixante invités ? Ashhab l'acceptait, tout en préférant la mesure. L'avis retenu demande de donner la mesure elle-même. Et si l'on doit deux jours ? On expie deux fois, donc cent vingt parts. Mais trois sandwichs avalés le même jour ne font qu'une expiation.",
    aqwal: [
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "C'est le moudd du Prophète. Donner deux mesures à trente pauvres ne suffit pas.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb ; al-Dardīr)", avis: "Un déjeuner et un dîner conviennent aussi, mais il préfère le moudd.", statut: "qawl" },
      { auteur: "Ibn al-Jallāb (par al-Ḥaṭṭāb)", avis: "Celui qui doit deux expiations peut donner le lendemain aux mêmes soixante pauvres pour la seconde.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَلَا يُجْزِئُ غَدَاءٌ أَوْ عَشَاءٌ », un déjeuner ou un dîner ne suffit pas (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Tu as donné deux mesures à trente pauvres ? Tu peux leur reprendre la seconde, s'ils l'ont encore, et la donner à trente autres (Abū l-Ḥasan).",
      "On compte une expiation par jour rompu. Dans un même jour, une seule suffit, même si l'on a recommencé après avoir déjà expié, selon l'avis connu de l'école."
    ],
    divergences: [],
    exemple: "Dimanche, dans la cuisine de Sosthène. Un grand sac, soixante sachets. Pour chacun, il plonge ses deux mains réunies et verse. Sa fille compte à voix haute : « Cinquante-huit, cinquante-neuf, soixante ! » Son neveu avait proposé d'en faire trente gros. « Non, chacun le sien. »",
    erreurs_frequentes: [
      "Donner double part à trente personnes.",
      "Organiser un repas, en croyant que cela suffit.",
      "Compter une expiation pour chaque bouchée d'une même journée."
    ],
    termes: [
      { ar: "مُدّ", translit: "moudd", def: "Mesure de volume : ce que contiennent deux mains réunies, de taille moyenne, ni fermées ni étalées." }
    ],
    quiz: [
      { q: "Quelle quantité donnes-tu à chaque pauvre ?", choix: ["Une poignée d'une main", "Un kilo de viande", "Un repas complet au restaurant", "Un moudd : deux mains réunies, remplies"], bonne: 3, explication: "« مِلْءُ الْيَدَيْنِ الْمُتَوَسِّطَتَيْنِ » (al-Dardīr)." },
      { q: "Tu as rompu exprès deux jours de ramadan. Combien d'expiations dois-tu ?", choix: ["Aucune", "Deux", "Une", "Trois"], bonne: 1, explication: "« وَتَعَدَّدَتْ بِتَعَدُّدِ الْأَيَّامِ » (al-Dardīr) : une par jour." },
      { q: "Mise en situation : Perpétue a donné deux mesures à trente pauvres. A-t-elle fini ?", choix: ["Oui, si elle ajoute un repas", "Non, elle doit jeûner en plus", "Oui, cela fait soixante mesures", "Non, il faut trente autres personnes"], bonne: 3, explication: "« لَمْ يُجْزِهِ حَتَّى يُطْعِمَ ثَلَاثِينَ آخَرِينَ » (adh-Dhakhīra, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "435" },
    alertes: [
      "Texte : « لِكُلِّ مُدٍّ » dans Mawāhib ; lire « لِكُلٍّ مُدٌّ », « à chacun un moudd », comme ailleurs (n° 1838).",
      "Ces passages ne précisent pas quel aliment donner, ni le poids d'un moudd en grammes.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 530 (Shamela 21604, page 529) ; témoins : al-Kharashī et al-ʿAdawī (91/608) ; al-Mawwāq (21611/1022) ; ʿUlaysh (21614/661)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-15",
    kitab: "saw", bab: "01", fasl: "04", ordre: 15,
    titre: "C'est le meilleur des trois choix",
    titre_ar: "وَهُوَ الْأَفْضَلُ",
    objectif: "Savoir comment choisir sa façon d'expier.",
    matn: "وَهُوَ الْأَفْضَلُ",
    regle_pratique: "Pour expier un jour de ramadan, tu as le choix entre plusieurs façons. La meilleure est de nourrir soixante pauvres, parce qu'elle profite à plus de monde.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Une autre façon permise suffit aussi ; celle-ci est la meilleure."
    },
    explication: "Khalīl cite trois façons d'expier. Faut-il les essayer dans l'ordre ? Non : c'est le تَخْيِير (takhyîr), le libre choix. Mālik préférait pourtant la nourriture. La raison est simple : jeûner n'aide que toi, nourrir soulage soixante personnes. Al-Ḥaṭṭāb rapporte une histoire. Un émir d'Andalousie avait rompu son jeûne par un rapport. Yaḥyā ibn Yaḥyā lui répondit aussitôt : « Jeûne ! » Les autres savants se turent, puis lui demandèrent pourquoi il n'avait pas parlé du choix. « Si je le lui laissais, dit-il, il libérerait un esclave et recommencerait chaque jour. » On l'a beaucoup discuté. Al-Dardīr maintient la règle, même pour un calife : nourrir reste le meilleur.",
    aqwal: [
      { auteur: "Mālik (Ibn Yūnus, par al-Mawwāq)", avis: "Il recommandait de nourrir plutôt que de jeûner ou d'affranchir, car cela profite à plus de monde.", statut: "non_precise" },
      { auteur: "Avis connu (al-Kharashī et al-Dardīr)", avis: "On choisit librement entre les trois façons.", statut: "non_precise" },
      { auteur: "Des savants plus tardifs (al-Bājī, par al-Ḥaṭṭāb)", avis: "Ils conseillaient de nourrir dans les temps difficiles, et d'affranchir dans les temps d'abondance.", statut: "qawl" },
      { auteur: "Abū Ibrāhīm (par al-Ḥaṭṭāb)", avis: "Il répondait à l'homme riche de jeûner.", statut: "qawl" },
      { auteur: "Un avis rapporté par Bahrām (par al-ʿAdawī)", avis: "Il faut suivre un ordre entre les trois.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « مِنْ الْعِتْقِ وَالصِّيَامِ وَلَوْ لِلْخَلِيفَةِ », nourrir est meilleur que les deux autres, même pour un calife (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Un savant nommé Fakhr ad-Dīn critique la réponse de Yaḥyā : la Loi laisse le choix, on ne le retire pas. Al-Qarāfī la défend : l'expiation sert à dissuader, et libérer un esclave ne dissuade pas un roi."
    ],
    divergences: [],
    exemple: "Léonce peut jeûner : il est jeune et en forme. Il peut aussi nourrir soixante personnes, ses économies le permettent. Il hésite. « Les deux sont valables, lui dit sa tante. Mais avec la nourriture, soixante personnes seront contentes, et pas seulement toi. » Il va acheter des sachets.",
    erreurs_frequentes: [
      "Croire qu'il faut d'abord prouver que l'on ne peut pas jeûner.",
      "Croire que la meilleure façon est la seule permise."
    ],
    termes: [
      { ar: "تَخْيِير", translit: "takhyîr", def: "Libre choix entre plusieurs façons de faire, sans ordre à respecter." }
    ],
    quiz: [
      { q: "Pour expier un jour de ramadan, faut-il suivre un ordre entre les façons d'expier ?", choix: ["Non, tu choisis", "Oui, jeûner d'abord", "Oui, nourrir d'abord, c'est obligatoire", "Oui, l'imam choisit"], bonne: 0, explication: "« وَالْمَعْرُوفُ أَنَّهَا عَلَى التَّخْيِيرِ » (al-Dardīr)." },
      { q: "Pourquoi nourrir est-il préférable ?", choix: ["C'est plus rapide", "Cela profite à plus de monde", "C'est toujours moins cher", "Cela efface le rattrapage"], bonne: 1, explication: "« لِأَنَّهُ أَعَمُّ نَفْعًا » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "Mise en situation : Irénée a de quoi nourrir soixante pauvres, mais il préfère jeûner. Son expiation est-elle valable ?", choix: ["Oui, même si nourrir est meilleur", "Oui, s'il jeûne quatre mois", "Seulement s'il est pauvre", "Non"], bonne: 0, explication: "« وَإِنْ شَاءَ صَامَ شَهْرَيْنِ » (al-Kharashī) : il a le choix." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "435" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 530 (Shamela 21604, page 529) ; témoins : al-Kharashī et al-ʿAdawī (91/608) ; al-Mawwāq (21611/1023) ; ʿUlaysh (21614/661–662)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-15b",
    kitab: "saw", bab: "01", fasl: "04", ordre: 15,
    titre: "Ou jeûner deux mois de suite, ou libérer un esclave (le dernier choix relève du droit ancien)",
    titre_ar: "أَوْ صِيَامِ شَهْرَيْنِ أَوْ عِتْقِ رَقَبَةٍ كَالظِّهَارِ",
    objectif: "Savoir comment expier en jeûnant.",
    matn: "أَوْ صِيَامِ شَهْرَيْنِ أَوْ عِتْقِ رَقَبَةٍ كَالظِّهَارِ",
    regle_pratique: "Tu peux aussi expier en jeûnant deux mois de suite, sans sauter un jour, avec l'intention d'expier. Si tu manges exprès un de ces jours, tu recommences tout.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Un jour rompu exprès fait perdre les précédents."
    },
    explication: "Deuxième façon : deux mois de jeûne. Le mot important est تَتَابُع (tatâbouʿ), l'enchaînement. Les jours se suivent, sans trou. Et il faut les jeûner pour expier : on en forme l'intention. Une seule suffit pour l'ensemble, dit al-ʿAdawī. Khalīl compare ce jeûne à celui d'une autre expiation, dont il parle plus loin : les mêmes règles d'enchaînement s'appliquent. Il cite aussi une troisième façon : libérer un esclave. Elle relève du droit ancien ; nous la mentionnons sans la détailler. N'oublie pas le principal : en plus de l'expiation, le jour rompu se rattrape.",
    aqwal: [
      { auteur: "Un hadith du Muwaṭṭaʾ (par al-Mawwāq)", avis: "À un homme qui avait rompu son jeûne, le Prophète a demandé de libérer un esclave, ou de jeûner deux mois de suite, ou de nourrir soixante pauvres.", statut: "non_precise" },
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "Ce hadith laisse le choix.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : deux mois « مُتَتَابِعَيْنِ », qui se suivent (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Tu manges par oubli pendant ces deux mois : tu finis la journée sans manger, et tu continues, sans tout reprendre (al-Dardīr, t. 1, p. 526).",
      "Après la nourriture, que préférer ? Libérer un esclave vaut mieux que jeûner, disent al-Dasūqī, al-Kharashī et ʿUlaysh. Al-Kharashī signale aussi l'avis contraire."
    ],
    exemple: "Aldric n'a pas d'argent de côté. Il choisit de jeûner. Il prend son calendrier et cherche deux mois sans ramadan, sans fête, sans opération prévue. Il commence un lundi. Au quarantième jour, un collègue lui tend un éclair au chocolat. Il pense aux trente-neuf jours déjà faits, et sourit : « Garde-le-moi pour ce soir ! »",
    erreurs_frequentes: [
      "Jeûner soixante jours éparpillés dans l'année.",
      "Oublier de rattraper, en plus, le jour rompu.",
      "Commencer sans regarder ce qui va tomber dans ces deux mois."
    ],
    termes: [
      { ar: "تَتَابُع", translit: "tatâbouʿ", def: "Fait de se suivre sans interruption ; ici, enchaîner les jours de jeûne sans en sauter." }
    ],
    quiz: [
      { q: "Tu expies en jeûnant. Peux-tu répartir les jours sur toute l'année ?", choix: ["Oui", "Non, ils se suivent", "Oui, si tu en fais dix de plus", "Oui, les week-ends seulement"], bonne: 1, explication: "« شَهْرَيْنِ مُتَتَابِعَيْنِ » (al-Kharashī) : deux mois qui se suivent." },
      { q: "Au vingtième jour, tu manges exprès, sans excuse. Que se passe-t-il ?", choix: ["Tu ajoutes un jour à la fin", "Tu dois nourrir vingt pauvres", "Tu recommences depuis le début", "Rien, tu continues"], bonne: 2, explication: "« فَإِنْ أَفْطَرَ عَمْدًا فَلَا إمْسَاكَ لِفَسَادِهِ » (al-Dardīr), au sujet des jeûnes qui doivent se suivre : ce qui précède est perdu." },
      { q: "Mise en situation : Ernestine a mangé exprès un jour de ramadan, puis a jeûné deux mois pour expier. Lui reste-t-il quelque chose à faire ?", choix: ["Oui, jeûner un troisième mois", "Oui, rattraper le jour rompu", "Non, tout est réglé", "Oui, nourrir soixante pauvres"], bonne: 1, explication: "« وَفِي الْعَمْدِ الْقَضَاءُ وَالْكَفَّارَةُ » (Ibn al-Mājishūn, par al-Ḥaṭṭāb) : les deux ensemble." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "435" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. La page indiquée est celle des segments voisins.",
      "La libération d'un esclave relève du droit ancien : elle est citée, sans détail.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 530 (Shamela 21604, page 529) ; témoins : al-Kharashī et al-ʿAdawī (91/608) ; al-Mawwāq (21611/1023) ; ʿUlaysh (21614/662)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-329 */
  /* Unité 330 — saw-01-04-16 à -18 et synthèse : quand quelqu’un a été forcé */
  {
    id: "saw-01-04-16",
    kitab: "saw", bab: "01", fasl: "04", ordre: 16,
    titre: "L'homme expie pour l'épouse qu'il a forcée, et pour son esclave (droit ancien)",
    titre_ar: "وَعَنْ أَمَةٍ وَطِئَهَا أَوْ زَوْجَةٍ أَكْرَهَهَا",
    objectif: "Savoir qui expie quand une femme a été forcée.",
    matn: "وَعَنْ أَمَةٍ وَطِئَهَا أَوْ زَوْجَةٍ أَكْرَهَهَا",
    regle_pratique: "Une femme que son mari a forcée, un jour de ramadan, n'expie pas : elle rattrape seulement ce jour. C'est lui qui expie deux fois, une fois pour lui et une fois pour elle.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La femme rattrape. Le mari rattrape, et doit deux expiations."
    },
    explication: "Dans la fiche 10, les deux époux étaient d'accord : chacun expiait pour soi. Ici, la femme n'a rien voulu. On l'a contrainte. Elle n'a commis aucune faute. Son jeûne a pourtant été rompu : elle rattrape un jour, comme tous ceux que l'on a forcés. L'expiation, la كَفَّارَة (kaffâra), retombe entièrement sur l'homme. Qu'est-ce que forcer ? Il n'y a pas que les coups. Al-Dasūqī cite aussi la menace de tout ce qui fait souffrir, jusqu'à la menace de divorcer. Khalīl parle dans la même phrase de la femme esclave : c'est du droit ancien, qui n'a plus d'application aujourd'hui.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "S'il a forcé sa femme en plein jour de ramadan, tous deux rattrapent. Il expie pour elle et pour lui.", statut: "non_precise" },
      { auteur: "Avis répandu (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "L'homme expie pour la femme qu'il a forcée.", statut: "mashhur" }
    ],
    muatamad: "Confirmé : il expie pour « زَوْجَةٍ بَالِغَةٍ عَاقِلَةٍ مُسْلِمَةٍ », une épouse adulte, saine d'esprit et musulmane, qu'il a forcée (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-ʿAdawī étend la règle : celui qui a forcé une femme qui n'est pas la sienne expie aussi pour elle.",
      "Si elle était d'accord, il n'expie pas pour elle : elle expie elle-même."
    ],
    exemple: "Capucine pleure au téléphone avec sa sœur. Son mari l'a forcée, un après-midi de ramadan. « Est-ce que je dois expier ? — Non. Tu n'as rien fait de mal. Tu rattraperas un jour, c'est tout. Lui, il doit réparer pour vous deux. » Puis sa sœur ajoute : « Je viens te chercher. On va en parler à quelqu'un qui peut t'aider. »",
    erreurs_frequentes: [
      "Croire qu'une femme forcée a commis une faute.",
      "Penser que seuls les coups comptent comme une contrainte.",
      "Garder pour soi ce que l'on a subi, au lieu d'en parler à une personne de confiance."
    ],
    termes: [
      { ar: "كَفَّارَة", translit: "kaffâra", def: "Expiation : acte imposé pour réparer certaines fautes, comme nourrir des pauvres ou jeûner." }
    ],
    quiz: [
      { q: "Un mari force sa femme, un jour de ramadan. Que doit-elle ?", choix: ["Expier seulement", "Rattraper et expier", "Rattraper ce jour, sans expier", "Demander pardon à son mari"], bonne: 2, explication: "« فَعَلَيْهِمَا الْقَضَاءُ وَعَلَيْهِ عَنْهَا وَعَنْهُ الْكَفَّارَةُ » (la Mudawwana, par al-Mawwāq)." },
      { q: "Combien d'expiations le mari doit-il ?", choix: ["Deux : pour lui et pour elle", "Trois", "Aucune, elle est sa femme", "Une seule"], bonne: 0, explication: "« وَعَلَيْهِ عَنْهَا وَعَنْهُ الْكَفَّارَةُ » (la Mudawwana, par al-Mawwāq) : pour elle, et pour lui." },
      { q: "Mise en situation : Hortense a cédé parce que son mari menaçait de la frapper. Il lui dit : « Tu étais d'accord. » A-t-elle été forcée, selon al-Dasūqī ?", choix: ["Non, elle a cédé", "Oui", "Non, il ne l'a pas touchée", "Seulement s'il l'a vraiment frappée"], bonne: 1, explication: "« بِخَوْفِ شَيْءٍ مُؤْلِمٍ كَضَرْبٍ » (al-Dasūqī) : la peur d'être frappée suffit." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "436" },
    alertes: [
      "Sujet grave et intime : la fiche emploie des mots simples, et ne traite que du jeûne. Elle ne dit pas qu'un mari aurait le droit de forcer sa femme.",
      "Les règles sur la femme esclave relèvent du droit ancien ; elles ne sont pas reprises.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 530 (Shamela 21604, page 529) ; témoins : al-Kharashī et al-ʿAdawī (91/608–609) ; al-Mawwāq (21611/1024) ; ʿUlaysh (21614/662)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-16b",
    kitab: "saw", bab: "01", fasl: "04", ordre: 16,
    titre: "À sa place, il ne peut pas jeûner",
    titre_ar: "نِيَابَةً فَلَا يَصُومُ وَلَا يَعْتِقُ عَنْ أَمَتِهِ",
    objectif: "Savoir comment on expie à la place de quelqu'un.",
    matn: "نِيَابَةً فَلَا يَصُومُ وَلَا يَعْتِقُ عَنْ أَمَتِهِ",
    regle_pratique: "Celui qui expie à la place de sa femme, parce qu'il l'a forcée, donne de la nourriture. Il ne peut pas jeûner à sa place.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Un jeûne fait pour elle ne compterait pas."
    },
    explication: "Pour sa propre faute, l'homme a le choix : nourrir ou jeûner. Pour celle qu'il a forcée, il agit comme son remplaçant. Et là, une porte se ferme : personne ne jeûne à la place d'un autre. Le jeûne se fait avec son propre corps. On peut payer pour quelqu'un, mais on ne peut pas avoir faim pour lui. Il reste donc la nourriture : soixante parts, une pour chaque مِسْكِين (miskîn), chaque personne dans le besoin. Khalīl mentionne encore la libération d'un esclave, avec ses propres règles. C'est du droit ancien, que nous ne détaillons pas.",
    aqwal: [
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "Quand un homme expie pour lui-même, il choisit entre les trois façons. Pour son épouse, il choisit entre deux : nourrir ou affranchir.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا يَصُومُ », il ne jeûne pas à sa place, car le jeûne ne se fait pas pour un autre (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "L'imam a expliqué à Rodrigue ce qu'il doit. Rodrigue propose : « Je suis en forme, je jeûnerai quatre mois. Deux pour moi, deux pour elle. » L'imam secoue la tête. « Deux mois pour toi, si tu veux. Pour elle, non. Tu nourriras soixante personnes. »",
    erreurs_frequentes: [
      "Vouloir jeûner à la place de quelqu'un.",
      "Donner une seule fois soixante parts pour les deux expiations."
    ],
    termes: [
      { ar: "مِسْكِين", translit: "miskîn", def: "Démuni : celui qui n'a rien du tout. Certains savants en font un synonyme de « pauvre »." }
    ],
    quiz: [
      { q: "Un homme doit expier pour sa femme, qu'il a forcée. Peut-il jeûner deux mois à sa place ?", choix: ["Oui, si elle est d'accord", "Oui, s'il en jeûne trois", "Oui", "Non"], bonne: 3, explication: "« لِأَنَّ الصَّوْمَ لَا يَقْبَلُ النِّيَابَةَ » (al-Kharashī) : on ne jeûne pas à la place d'un autre." },
      { q: "Et pour sa propre faute, peut-il choisir de jeûner ?", choix: ["Seulement s'il est pauvre", "Oui", "Seulement avec sa femme", "Non, jamais"], bonne: 1, explication: "« إذَا كَفَّرَ الرَّجُلُ عَنْ نَفْسِهِ خُيِّرَ » (Ibn Yūnus, par al-Mawwāq) : pour lui-même, il choisit." },
      { q: "Mise en situation : Hector doit une expiation pour lui et une pour sa femme, qu'il a forcée. Il a choisi de nourrir dans les deux cas. Combien de parts ?", choix: ["Cent vingt", "Deux cents", "Soixante", "Trente"], bonne: 0, explication: "« وَعَلَيْهِ عَنْهَا وَعَنْهُ الْكَفَّارَةُ » (la Mudawwana, par al-Mawwāq) : deux expiations, de soixante parts chacune." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "436" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. La page indiquée est celle des segments voisins.",
      "Sujet grave et intime : la fiche emploie des mots simples, et ne traite que du jeûne. Elle ne dit pas qu'un mari aurait le droit de forcer sa femme.",
      "Texte d'al-Mawwāq (21611/1024), sur la femme esclave : « فَلَيْسَ لَهُ الْإِطْعَامُ » ; il manque sans doute « إلَّا » (« il n'a que la nourriture »), d'après al-Dardīr et al-Kharashī (n° 1883).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 530 (Shamela 21604, page 529) ; témoins : al-Kharashī et al-ʿAdawī (91/608–609) ; al-Mawwāq (21611/1024) ; ʿUlaysh (21614/662)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-16c",
    kitab: "saw", bab: "01", fasl: "04", ordre: 16,
    titre: "S'il n'a pas de quoi, elle expie elle-même, puis il la rembourse",
    titre_ar: "وَإِنْ أَعْسَرَ كَفَّرَتْ وَرَجَعَتْ إنْ لَمْ تَصُمْ بِالْأَقَلِّ مِنْ الرَّقَبَةِ وَكَيْلِ الطَّعَامِ",
    objectif: "Savoir ce qui se passe quand la femme paie elle-même l'expiation.",
    matn: "وَإِنْ أَعْسَرَ كَفَّرَتْ وَرَجَعَتْ إنْ لَمْ تَصُمْ بِالْأَقَلِّ مِنْ الرَّقَبَةِ وَكَيْلِ الطَّعَامِ",
    regle_pratique: "L'homme qui a forcé sa femme n'a pas de quoi expier pour elle ? Elle peut nourrir les pauvres avec son argent, et il devra la rembourser. Si elle choisit de jeûner, il n'y a rien à rembourser.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Si elle ne paie pas, personne ne peut l'exiger d'elle (ʿAbd al-Ḥaqq)."
    },
    explication: "Son mari doit expier pour elle, mais ses poches sont vides. Elle a envie d'en finir ? Elle peut avancer la كَفَّارَة (kaffâra), l'expiation, en nourriture. Cela devient une dette du mari envers elle. Combien lui doit-il ? Le moins élevé des montants possibles. Un exemple d'al-ʿAdawī : elle a acheté pour dix ce qui en vaut quinze ; il lui rend dix. Et si elle préfère jeûner deux mois ? Son expiation compte, mais elle ne réclame rien : un jeûne n'a pas de prix. Est-elle obligée de faire cette avance ? D'après ʿAbd al-Ḥaqq, personne ne peut l'exiger d'elle.",
    aqwal: [
      { auteur: "ʿAbd al-Ḥaqq (par al-Mawwāq)", avis: "Si elle a nourri les pauvres avec son argent, elle réclame à son mari le moins élevé des montants. Rien ne l'obligeait à le faire.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "Si elle a expié en jeûnant, elle ne réclame rien.", statut: "non_precise" }
    ],
    muatamad: "Confirmé pour le remboursement : elle se tourne vers lui, sauf si elle a jeûné, « لِأَنَّ الصَّوْمَ لَا ثَمَنَ لَهُ », car le jeûne n'a pas de prix (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Doit-elle vraiment expier quand il n'a pas de quoi ? Al-Kharashī l'y oblige, si elle en a les moyens. Al-Dasūqī et ʿUlaysh rapportent l'objection d'ar-Rammāṣī : d'après ʿAbd al-Ḥaqq, on ne le lui demande pas. La règle pratique suit cette lecture.",
      "Il avait de quoi payer, mais elle a payé elle-même : elle peut aussi se faire rembourser (al-Dardīr).",
      "Comment calculer la somme ? Al-Dardīr distingue plusieurs cas ; al-Bannānī conteste ce détail. Tous retiennent le montant le moins élevé."
    ],
    exemple: "Le mari de Philippine est au chômage, et il doit expier pour elle. Elle décide d'avancer les soixante parts, garde le ticket de caisse, et note la somme. « Tu me la rendras quand tu auras retrouvé du travail. » Il signe un papier.",
    erreurs_frequentes: [
      "Croire que la femme est obligée de payer à la place de celui qui l'a forcée.",
      "Se faire rembourser un jeûne.",
      "Oublier que la dette reste due, même longtemps après."
    ],
    termes: [
      { ar: "كَفَّارَة", translit: "kaffâra", def: "Expiation : acte imposé pour réparer certaines fautes, comme nourrir des pauvres ou jeûner." }
    ],
    quiz: [
      { q: "Le mari n'a pas de quoi expier pour la femme qu'il a forcée. Elle avance la nourriture. Que se passe-t-il ensuite ?", choix: ["Rien, c'est un cadeau", "Elle devra aussi jeûner", "Il devra la rembourser", "Il est puni d'un jour de plus"], bonne: 2, explication: "« رَجَعَتْ عَلَى الزَّوْجِ » (ʿAbd al-Ḥaqq, par al-Mawwāq) : elle se tourne vers lui." },
      { q: "Elle a expié en jeûnant deux mois. Peut-elle lui réclamer de l'argent ?", choix: ["Oui, s'il est riche", "Oui, le prix de soixante parts", "Oui, un salaire", "Non, un jeûne n'a pas de prix"], bonne: 3, explication: "« لِأَنَّ الصَّوْمَ لَا ثَمَنَ لَهُ » (al-Dasūqī)." },
      { q: "Mise en situation : Ambre a acheté en promotion, pour quarante euros, de la nourriture qui en vaut soixante. Combien son mari lui rend-il ?", choix: ["Soixante euros", "Rien", "Quarante euros", "Cent euros"], bonne: 2, explication: "« بِالْأَقَلِّ » (Khalīl) : le moins élevé des montants." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "436" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : il est commenté d'après al-Dardīr et les témoins. La page indiquée est celle des segments voisins.",
      "Sujet grave et intime : la fiche emploie des mots simples, et ne traite que du jeûne. Elle ne dit pas qu'un mari aurait le droit de forcer sa femme.",
      "La comparaison avec le prix d'un esclave, dans le texte de Khalīl, relève du droit ancien ; elle n'est pas reprise.",
      "Texte d'al-Dasūqī, p. 531 : « لَا تُعْطِي الْأَقَلَّ » ; lire « تُعْطَى الْأَقَلَّ », « on lui donne le moins élevé », comme chez ʿUlaysh (n° 1884).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 530–531 (Shamela 21604, pages 529–530) ; témoins : al-Kharashī et al-ʿAdawī (91/609) ; al-Mawwāq (21611/1024–1025) ; ʿUlaysh (21614/662–664)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-17",
    kitab: "saw", bab: "01", fasl: "04", ordre: 17,
    titre: "S'il l'a forcée à un baiser qui a eu le même effet : deux lectures",
    titre_ar: "وَفِي تَكْفِيرِهِ عَنْهَا إنْ أَكْرَهَهَا عَلَى الْقُبْلَةِ حَتَّى أَنْزَلَا تَأْوِيلَانِ",
    objectif: "Connaître un cas où les savants ont lu la Mudawwana de deux façons.",
    matn: "وَفِي تَكْفِيرِهِ عَنْهَا إنْ أَكْرَهَهَا عَلَى الْقُبْلَةِ حَتَّى أَنْزَلَا تَأْوِيلَانِ",
    regle_pratique: "Un mari force sa femme à un baiser ou à des caresses, un jour de ramadan, et un écoulement s'ensuit. Elle rattrape ce jour et n'expie pas. Lui expie pour ce qu'il a fait. Doit-il aussi expier pour elle ? Les savants ont deux lectures.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La femme rattrape. L'homme rattrape et expie pour lui-même ; pour elle, deux lectures."
    },
    explication: "C'est la même histoire que dans la fiche 16, sans rapport complet. Khalīl ne tranche pas. Il écrit تَأْوِيلَانِ (ta'wîlâni), deux lectures de la Mudawwana. Pour Ibn Abī Zayd, l'homme expie deux fois, comme pour un rapport : c'est lui, et lui seul, qui a manqué de respect au mois. Pour al-Qābisī, il expie seulement pour lui-même. ʿIyāḍ trouve que le texte de la Mudawwana va plutôt dans ce sens. Un point, en revanche, n'est pas discuté : elle, on l'a forcée. Dans les deux lectures, elle n'expie pas. Elle rattrape son jour.",
    aqwal: [
      { auteur: "Ibn Abī Zayd ; Ḥamdīs (par al-Ḥaṭṭāb)", avis: "Il expie aussi pour elle. Cet avis est jugé plus fort dans at-Tawḍīḥ, tel qu'al-Ḥaṭṭāb le cite, car la faute vient de l'homme.", statut: "qawl" },
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb) ; al-Qābisī (par al-Dasūqī)", avis: "Il expie pour lui seulement, et elle rattrape.", statut: "qawl" }
    ],
    muatamad: "Non tranché : al-Dardīr cite les deux lectures sans choisir. Ce qui est sûr : « وَلَا كَفَّارَةَ عَلَيْهَا », elle n'expie pas (al-Dardīr) ; et elle rattrape, dans tous les cas (al-Kharashī).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Le même débat existe quand l'écoulement ne concerne que la femme (al-Dardīr)."
    ],
    exemple: "Colombe demande à une enseignante : « Il m'a embrassée de force, et mon jeûne est perdu. Qu'est-ce que je dois ? — Un jour à rattraper, rien d'autre. — Et lui ? — Il doit expier pour lui. Pour toi aussi ? Les savants ne sont pas d'accord. »",
    erreurs_frequentes: [
      "Croire que « deux lectures » veut dire que la femme pourrait devoir expier.",
      "Penser qu'un simple baiser forcé est sans conséquence."
    ],
    termes: [
      { ar: "تَأْوِيلَانِ", translit: "ta'wîlâni", def: "« Deux interprétations » : deux façons dont les commentateurs ont compris un passage de la Mudawwana." }
    ],
    quiz: [
      { q: "Dans ce cas, la femme forcée doit-elle expier ?", choix: ["Non, dans aucune des deux lectures", "Oui, selon al-Qābisī", "Oui, selon Ibn Abī Zayd", "Oui, dans les deux"], bonne: 0, explication: "« وَلَا كَفَّارَةَ عَلَيْهَا أَيْضًا عَلَى هَذَا الثَّانِي » (al-Dardīr) ; et dans la première lecture, c'est l'homme qui expie pour elle." },
      { q: "Sur quoi portent les deux lectures ?", choix: ["Un baiser est-il permis la nuit ?", "La femme rattrape-t-elle ?", "L'homme a-t-il commis une faute ?", "L'homme expie-t-il aussi pour elle ?"], bonne: 3, explication: "« وَفِي تَكْفِيرِهِ عَنْهَا » (Khalīl) : l'expiation qu'il ferait pour elle." },
      { q: "Mise en situation : Lucrèce a vécu cette situation. Elle se demande si elle doit au moins rattraper sa journée. Que lui dis-tu ?", choix: ["Non, elle ne doit rien", "Oui, ce jour est à rattraper", "Oui, et elle expie", "Non, son mari le fera pour elle"], bonne: 1, explication: "« وَعَلَيْهَا الْقَضَاءُ عَلَى كُلِّ حَالٍ اتِّفَاقًا » (al-Kharashī) : tous sont d'accord." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "437" },
    alertes: [
      "Sujet grave et intime : la fiche emploie des mots simples, et ne traite que du jeûne. Elle ne dit pas qu'un mari aurait le droit de forcer sa femme.",
      "Certains commentateurs expliquent l'avis d'al-Qābisī par une raison qui met en doute la contrainte subie. La fiche ne la reprend pas ; al-ʿAdawī précise que la femme n'a pas eu le choix.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 531 (Shamela 21604, page 530) ; témoins : al-Kharashī et al-ʿAdawī (91/609–610) ; al-Mawwāq (21611/1024–1025, sans commentaire propre de ce segment) ; ʿUlaysh (21614/664)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-18",
    kitab: "saw", bab: "01", fasl: "04", ordre: 18,
    titre: "Celui qui force un homme à avoir des rapports : expie-t-il pour lui ? Deux avis",
    titre_ar: "وَفِي تَكْفِيرِ مُكْرِهِ رَجُلٍ لِيُجَامِعَ قَوْلَانِ",
    objectif: "Savoir qui expie quand on force un homme à rompre son jeûne.",
    matn: "وَفِي تَكْفِيرِ مُكْرِهِ رَجُلٍ لِيُجَامِعَ قَوْلَانِ",
    regle_pratique: "Quelqu'un force un homme à rompre son jeûne, par un rapport ou en mangeant ? Celui que l'on a forcé rattrape son jour, sans expier. Et selon l'avis retenu, celui qui l'a forcé n'expie pas à sa place.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "L'homme forcé rattrape, sans expier."
    },
    explication: "Après la femme, l'homme. Lui aussi peut être contraint. Doit-il la كَفَّارَة (kaffâra), l'expiation ? L'avis répandu dit non : il n'a rien voulu. Et celui qui l'a forcé, doit-il expier pour lui ? Khalīl signale deux avis, et le plus solide est non. L'idée est la suivante : l'un a seulement poussé, l'autre a agi. Attention, « il n'expie pas » ne veut pas dire « il n'a rien fait de mal ». L'expiation n'est qu'une des façons de réparer. Al-Ḥaṭṭāb ajoute un cas curieux : quelqu'un te dit « mange, l'aube n'est pas levée », et il ment. Toi, tu n'expies pas : tu l'as cru. Lui non plus, car il n'a fait que parler. Mais s'il t'a mis la bouchée dans la bouche, il expie pour toi.",
    aqwal: [
      { auteur: "Avis répandu (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "L'homme que l'on a forcé à un rapport n'expie pas.", statut: "mashhur" },
      { auteur: "ʿAbd al-Malik (par al-Ḥaṭṭāb)", avis: "Il expie.", statut: "qawl" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "Pour celui qui l'a forcé, il est plus juste de dire qu'il n'expie pas : il a poussé, mais c'est l'autre qui a agi.", statut: "rajih" },
      { auteur: "Abū ʿImrān (par al-Ḥaṭṭāb)", avis: "Celui qui trompe par des paroles n'expie pas. Celui qui met lui-même la nourriture dans la bouche de l'autre expie pour lui.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « أَوْ لَا، وَهُوَ الرَّاجِحُ », celui qui a forcé n'expie pas pour l'autre, et c'est l'avis le plus solide (al-Dardīr). L'homme forcé n'expie pas non plus (al-Dasūqī).",
    tarjih_hattab: "Il hésite sur la façon de lire la phrase de Khalīl : parle-t-elle de celui qui force, ou de celui que l'on force ? Il trouve la seconde lecture très artificielle.",
    tanbihat: [
      "Que l'homme forcé doive rattraper, personne ne le conteste."
    ],
    divergences: [
      "On a forcé quelqu'un à manger ou à boire. Al-Dardīr : celui qui l'a forcé n'expie pas. Al-Kharashī conteste : on rapporte qu'il expie."
    ],
    exemple: "Au lycée, trois élèves coincent Amaury et lui font avaler un jus de fruits. « Alors, ton ramadan ? » Le soir, il a honte. Son père le prend dans ses bras : « Tu n'as rien fait de mal. Tu rattraperas un jour, et tu n'expies pas. » Le lendemain, il va voir le proviseur.",
    erreurs_frequentes: [
      "Se sentir coupable d'avoir été forcé.",
      "Comprendre « il n'expie pas » comme « c'est sans gravité »."
    ],
    termes: [
      { ar: "كَفَّارَة", translit: "kaffâra", def: "Expiation : acte imposé pour réparer certaines fautes, comme nourrir des pauvres ou jeûner." }
    ],
    quiz: [
      { q: "On force un homme à rompre son jeûne de ramadan. Que doit-il ?", choix: ["Rattraper, sans expier", "Rien du tout", "Rattraper et expier", "Expier seulement"], bonne: 0, explication: "« وَلَا خِلَافَ أَنَّ عَلَيْهِ الْقَضَاءَ » (at-Tanbīhāt, par al-Ḥaṭṭāb) ; et il n'expie pas, selon l'avis répandu." },
      { q: "Un menteur te dit que l'aube n'est pas levée, et tu manges. Expies-tu ?", choix: ["Oui, avec lui", "Non, tu l'as cru", "Oui, il fallait vérifier", "Non, et tu ne rattrapes jamais"], bonne: 1, explication: "« وَلَا كَفَّارَةَ عَلَى الْآكِلِ » (Abū ʿImrān, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : par jeu, Côme met de force un bonbon dans la bouche de son ami qui jeûne, en lui jurant qu'il fait encore nuit. Il ment. Qui expie, d'après Abū ʿImrān ?", choix: ["Tous les deux", "Personne", "Côme, pour son ami", "L'ami"], bonne: 2, explication: "« فَهَاهُنَا يُكَفِّرُ عَنْهُ » (Abū ʿImrān, par al-Ḥaṭṭāb) : il a trompé par un geste, et pas seulement par des mots." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "437" },
    alertes: [
      "Sujet grave et intime : la fiche emploie des mots simples, et ne traite que du jeûne.",
      "Les textes parlent aussi des peines ; la fiche ne les reprend pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 531 (Shamela 21604, page 530) ; témoins : al-Kharashī et al-ʿAdawī (91/610) ; al-Mawwāq (21611/1024–1025, sans commentaire propre de ce segment) ; ʿUlaysh (21614/664)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-04-syn",
    type: "synthese",
    kitab: "saw", bab: "01", fasl: "04",
    titre: "Quand on doit rattraper, et quand on doit aussi expier",
    quiz: [
      { q: "Tu bois par oubli un jour de ramadan. Que dois-tu ?", choix: ["Rattraper et expier", "Rien", "Recommencer le mois", "T'abstenir jusqu'au soir, puis rattraper"], bonne: 3, explication: "Voir la fiche 01." },
      { q: "Tu n'es pas sûr qu'il fasse encore nuit. Que fais-tu ?", choix: ["Tu manges vite", "Tu manges, puis tu expies", "Tu ne manges pas", "Tu bois seulement"], bonne: 2, explication: "Voir la fiche 03." },
      { q: "Mise en situation : tu avais promis de jeûner jeudi, et tu tombes malade ce jour-là. Que dois-tu ?", choix: ["Rien", "Jeûner malgré la fièvre", "Rattraper", "Expier"], bonne: 0, explication: "Voir la fiche 04." },
      { q: "Tu fais un jeûne en plus, et tu le romps exprès, sans raison. Que dois-tu ?", choix: ["Jeûner deux mois", "Expier", "Rien", "Rattraper ce jour"], bonne: 3, explication: "Voir la fiche 05." },
      { q: "Mise en situation : ta mère s'inquiète de te voir jeûner sans arrêt, et te demande de rompre un jeûne en plus. Que peux-tu faire ?", choix: ["Rompre, même en ramadan", "Rompre, sans rattraper", "Rompre, puis expier", "Refuser, c'est une obligation"], bonne: 1, explication: "Voir la fiche 06b." },
      { q: "Quand dois-tu expier ?", choix: ["Quand tu manges par oubli", "Quand tu romps un rattrapage", "Quand tu romps un jour de ramadan exprès, sans excuse", "Chaque fois que tu romps un jeûne"], bonne: 2, explication: "Voir les fiches 07 et 09." },
      { q: "Tu décides pour de bon, en plein ramadan, de ne plus jeûner. Tu n'as rien mangé. Ton jeûne tient-il ?", choix: ["Oui, tant que tu ne bois pas", "Oui", "Oui, si tu regrettes vite", "Non"], bonne: 3, explication: "Voir la fiche 11." },
      { q: "Pour expier, à combien de personnes différentes donnes-tu à manger ?", choix: ["Soixante", "Trente, deux fois", "Une seule, soixante fois", "Dix"], bonne: 0, explication: "Voir les fiches 13 et 14." },
      { q: "Quelle est la meilleure façon d'expier ?", choix: ["Demander pardon à voix haute", "Nourrir soixante pauvres", "Rattraper deux jours", "Jeûner deux mois"], bonne: 1, explication: "Voir la fiche 15." },
      { q: "Mise en situation : une femme a été forcée par son mari, un jour de ramadan. Qui expie ?", choix: ["Personne", "Elle", "Lui, pour lui et pour elle", "Chacun pour soi"], bonne: 2, explication: "Voir la fiche 16." }
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-330 */
]);
