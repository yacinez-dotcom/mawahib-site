/* Données — Kitāb al-Ṣiyām, bāb 01 (saw-01) : « بَابٌ يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ » — partie 4 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : saw-01-04 (quand on doit rattraper, et quand on doit aussi expier).
   v1.0 : unité 327 — saw-01-04-01 à -05, le rattrapage (Mawāhib, t. 2, p. 427–430 ; al-Dardīr / al-Dasūqī, t. 1,
          p. 525–527) (2026-12-27) ; n° 1877 à 1879 ; témoins : al-Kharashī et al-ʿAdawī (91/604–605), al-Mawwāq
          (21611/1015–1018), ʿUlaysh (21614/655–657).
   v1.1 : unité 328 — saw-01-04-06 à -11, céder ou non à autrui, et les conditions de l'expiation (Mawāhib, t. 2,
          p. 430–434 ; al-Dardīr / al-Dasūqī, t. 1, p. 527–528) (2026-12-27) ; n° 1880 et 1881. */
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
  }
  /* FIN-UNITE-328 */
]);
