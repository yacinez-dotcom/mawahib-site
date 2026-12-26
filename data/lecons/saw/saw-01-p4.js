/* Données — Kitāb al-Ṣiyām, bāb 01 (saw-01) : « بَابٌ يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ » — partie 4 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : saw-01-04 (quand on doit rattraper, et quand on doit aussi expier).
   v1.0 : unité 327 — saw-01-04-01 à -05, le rattrapage (Mawāhib, t. 2, p. 427–430 ; al-Dardīr / al-Dasūqī, t. 1,
          p. 525–527) (2026-12-27) ; n° 1877 à 1879 ; témoins : al-Kharashī et al-ʿAdawī (91/604–605), al-Mawwāq
          (21611/1015–1018), ʿUlaysh (21614/655–657). */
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
  }
  /* FIN-UNITE-327 */
]);
