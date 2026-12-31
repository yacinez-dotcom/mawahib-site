/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 2 — v1.3
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p1.js — haj-01-02 (être capable de partir), à partir de la fiche 15 ; haj-01-03 (faire faire le pèlerinage par un autre).
   v1.0 : unité 355 — haj-01-02-15 à -19, et la synthèse haj-01-02-syn (Mawāhib, t. 2, p. 528–546 ; al-Dardīr / al-Dasūqī,
          t. 2, p. 10) (2026-12-31) ; n° 2036 à 2046 ; témoins : al-Kharashī et al-ʿAdawī (91/642–643), al-Mawwāq
          (21611/1093–1098), ʿUlaysh (21614/721–723). Fin de la partie haj-01-02.
   v1.1 : unité 356 — haj-01-03-01 à -07 (Mawāhib, t. 2, p. 546–552 ; al-Dardīr / al-Dasūqī, t. 2, p. 11–12)
          (2026-12-31) ; n° 2047 à 2054 ; témoins : al-Kharashī et al-ʿAdawī (91/643–644), al-Mawwāq (21611/1098–1104),
          ʿUlaysh (21614/724–727).
   v1.2 : unité 357 — haj-01-03-08 à -14b (Mawāhib, t. 2, p. 552–555 ; al-Dardīr / al-Dasūqī, t. 2, p. 12–14)
          (2026-12-31) ; n° 2055 à 2064 ; témoins : al-Kharashī et al-ʿAdawī (91/644–646), al-Mawwāq (21611/1104–1108),
          ʿUlaysh (21614/727–730).
   v1.3 : unité 358 — haj-01-03-15 à -20 (Mawāhib, t. 2, p. 554–556 ; al-Dardīr / al-Dasūqī, t. 2, p. 14–16)
          (2026-12-31) ; n° 2065 à 2075 ; témoins : al-Kharashī et al-ʿAdawī (91/646–647), al-Mawwāq (21611/1107–1110),
          ʿUlaysh (21614/730–731), at-Tawḍīḥ (14442/998–1000, 1003). */
App.data.ajouterFiches([
  /* Unité 355 — haj-01-02-15 à -19 et synthèse : l'argent du voyage, la façon de partir, les défunts */
  {
    id: "haj-01-02-15",
    kitab: "haj", bab: "01", fasl: "02", ordre: 15,
    titre: "Le pèlerinage payé avec de l'argent interdit est valable, mais c'est un péché",
    titre_ar: "وَصَحَّ بِالْحَرَامِ وَعَصَى",
    objectif: "Savoir ce que vaut un pèlerinage payé avec de l'argent mal acquis.",
    matn: "وَصَحَّ بِالْحَرَامِ وَعَصَى",
    regle_pratique: "Le pèlerinage payé avec de l'argent interdit est valable : tu n'as pas à le refaire. Mais c'est un péché, et tu dois toujours rendre cet argent. Pars avec un argent honnête.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "L'obligation est accomplie, mais la faute reste, et ce que l'on a pris est toujours dû."
    },
    explication: "Un homme vole, puis court demander pardon à La Mecque avec l'argent volé. Son pèlerinage compte-t-il ? Oui : il a fait les gestes, au bon endroit, au bon moment. Est-il quitte pour autant ? Non : il doit tout rembourser. Et qu'y gagne-t-il auprès de Dieu ? Al-Ḥaṭṭāb est sévère : un tel pèlerinage n'est pas accepté, dit-il. Valable, donc, mais les mains vides. D'autres espèrent davantage, et laissent cela à la miséricorde de Dieu. Le plus sage est de ne pas avoir à se poser la question. Avant de faire ta valise, regarde d'où vient ton argent. Et demande-toi pour qui tu pars : pour Dieu, ou pour qu'on t'appelle « hajj » ?",
    aqwal: [
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Celui qui a pris le bien d'autrui et part avec doit le rembourser ; son pèlerinage suffit.", statut: "non_precise" },
      { auteur: "Mālik (rapporté par Ibn Farḥūn, chez al-Ḥaṭṭāb)", avis: "Celui qui part avec de l'argent interdit n'a pas de pèlerinage.", statut: "qawl" },
      { auteur: "Ibn Waḍḍāḥ (par al-Ḥaṭṭāb)", avis: "Si une partie de l'argent est douteuse, on garde le meilleur pour le temps du pèlerinage lui-même.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : l'obligation est accomplie, « إذْ لَا مُنَافَاةَ بَيْنَ الصِّحَّةِ وَالْعِصْيَانِ », car un acte peut être valable et comporter une faute (al-Dardīr).",
    tarjih_hattab: "« فَحَجُّهُ غَيْرُ مَقْبُولٍ » : valable, mais non accepté. Si l'argent est seulement douteux, il faut craindre que le pèlerinage ne soit pas pleinement béni.",
    tanbihat: [
      "Celui qui n'a que de l'argent douteux peut emprunter un argent honnête, si le prêteur est d'accord et s'il a de quoi rendre.",
      "Faire un peu de commerce pendant le voyage n'annule rien et n'est pas un péché. Mieux vaut avoir le cœur libre.",
      "Partir pour être admiré est de l'ostentation : c'est interdit."
    ],
    divergences: [
      "Y a-t-il une récompense ? Al-Ḥaṭṭāb dit que non. Al-Misnāwī (par al-Dasūqī) répond : une faute n'efface pas une bonne action ; l'homme est récompensé pour son pèlerinage, et coupable pour son argent."
    ],
    exemple: "Télesphore a posé une enveloppe sur le comptoir de son ancien patron. « C'est quoi ? » « Quatre ans de petites erreurs de caisse. Elles étaient toujours dans mon sens. » Le patron compte, lève un sourcil. « Tu pars quand ? » « Dans un mois. Enfin, dans six, maintenant. » Il hausse les épaules. « Mais léger. »",
    erreurs_frequentes: [
      "Croire que le pèlerinage efface ce que l'on doit aux gens.",
      "Refaire le pèlerinage au lieu de rembourser celui que l'on a lésé."
    ],
    termes: [
      { ar: "غَصْب", translit: "ghasb", def: "Usurpation : prendre le bien d'autrui sans droit, par la force ou sans son accord." },
      { ar: "رِيَاء", translit: "riyâ'", def: "Ostentation : faire un acte d'adoration pour être vu ou admiré des gens." },
      { ar: "تَوْبَة", translit: "tawba", def: "Repentir : regretter la faute parce qu'elle est un mal, la cesser et décider de ne plus y revenir." }
    ],
    quiz: [
      { q: "Un pèlerinage a été payé avec de l'argent volé. Faut-il le refaire ?", choix: ["Non, mais il faut rendre l'argent", "Oui, l'année suivante", "Non, et on garde l'argent", "Oui, trois fois"], bonne: 0, explication: "« إذَا غَصَبَ مَالًا وَحَجَّ بِهِ ضَمِنَهُ وَأَجْزَأَهُ حَجُّهُ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Tu vends quelques objets pendant ton voyage de pèlerinage. Que devient ton pèlerinage ?", choix: ["Il est annulé", "Il reste valable, sans péché", "Il est à refaire à pied", "Il devient une ʿoumra"], bonne: 1, explication: "« لَا يَقْدَحُ فِي صِحَّةِ الْحَجِّ وَلَا يُوجِبُ إثْمًا » (al-Qarāfī, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Barnabé doit de l'argent à un ami qu'il a trompé. Il se dit : « J'irai au pèlerinage, et tout sera effacé. » Que lui réponds-tu ?", choix: ["Donne-le plutôt à une mosquée", "Attends que ton ami oublie", "Tu as raison, pars vite", "Rends d'abord ce que tu dois"], bonne: 3, explication: "« حَتَّى تَرُدَّ مَا فِي يَدَيْك » (récit rapporté par Ibn Jamāʿa, chez al-Ḥaṭṭāb) : on rend d'abord ce que l'on tient." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "528–534" },
    alertes: [
      "Texte de Mawāhib (569/1080), sur l'argent douteux : « لَا يُحْرَمُ فَإِنَّهُ آثِمٌ » ; lire « لَا يُجْزَمُ بِأَنَّهُ آثِمٌ », « on n'affirme pas qu'il est en faute » : c'est la conclusion du passage (n° 2036).",
      "Texte de Mawāhib (569/1082), sur l'acte fait pour ce monde : « بَلْ تَكُونُ مُصِيبَةً » ; lire « مَعْصِيَةً », « une désobéissance » (n° 2037).",
      "Al-Ḥaṭṭāb cite ici plusieurs récits très durs sur l'argent interdit, sans toujours dire ce qu'ils valent. La fiche n'en reprend qu'une phrase, dans le quiz, et le signale.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 10 (Shamela 21604, page 560) ; témoins : al-Kharashī et al-ʿAdawī (91/642) ; al-Mawwāq (21611/1083–1084, 1093–1094) ; ʿUlaysh (21614/721)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-02-16",
    kitab: "haj", bab: "01", fasl: "02", ordre: 16,
    titre: "Le pèlerinage passe avant l'expédition militaire, sauf en cas de danger (droit ancien)",
    titre_ar: "وَفُضِّلَ حَجٌّ عَلَى غَزْوٍ إلَّا لِخَوْفٍ",
    objectif: "Savoir ce qui passe avant un pèlerinage « en plus ».",
    matn: "وَفُضِّلَ حَجٌّ عَلَى غَزْوٍ إلَّا لِخَوْفٍ",
    regle_pratique: "Un pèlerinage en plus vaut mieux qu'une aumône en plus. Mais en temps de famine, ou quand quelqu'un a besoin de toi tout de suite, l'aide passe avant. Le reste de la règle, sur la guerre, est du droit ancien.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Celui qui choisit l'autre bonne action n'est pas en faute, tant que rien n'est obligatoire."
    },
    explication: "Khalīl compare deux grandes œuvres de son temps : le pèlerinage et la défense des frontières. Cette question appartenait à l'autorité du pays, dans un monde disparu ; nous n'en ferons pas une règle pour aujourd'hui. Mais Mālik poursuit, et là, il nous parle. Le pèlerinage ou l'aumône ? « Le pèlerinage, sauf une année de famine. » On raconte qu'Ibn al-Moubārak, en route pour La Mecque, vit une femme plumer une bête morte pour nourrir ses enfants. Il lui laissa sa mule, ses vivres, son argent, et ne partit pas cette année-là. En rêve, on lui dit que son aumône était acceptée, et qu'un ange avait fait le pèlerinage à sa place.",
    aqwal: [
      { auteur: "Mālik (al-ʿOutbiyya, par al-Ḥaṭṭāb)", avis: "Le pèlerinage plutôt que l'aumône, sauf une année de famine ; et plutôt que l'expédition, sauf une année de danger.", statut: "rajih" },
      { auteur: "Mālik (par Ibn Wahb, chez al-Ḥaṭṭāb)", avis: "L'expédition en plus vaut mieux que le pèlerinage en plus (droit ancien).", statut: "qawl" },
      { auteur: "Ibn Rushd (par al-Ḥaṭṭāb)", avis: "Il s'agit du pèlerinage en plus, pour celui qui a déjà fait l'obligatoire.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : le pèlerinage, même en plus, passe avant l'aumône, « إلَّا فِي سِنِي الْمَسْغَبَةِ », sauf les années de famine (al-Dardīr).",
    tarjih_hattab: "Si tu trouves quelqu'un que tu dois aider avec la somme même de ton voyage, « فَيُقَدَّمُ ذَلِكَ عَلَى الْحَجِّ لِوُجُوبِهِ فَوْرًا » : tu l'aides d'abord, car c'est dû sur-le-champ.",
    tanbihat: [
      "Une seule prière obligatoire vaut plus que le pèlerinage, même obligatoire : si le voyage la fait perdre, on ne part pas.",
      "Pour les visiteurs de La Mecque, tourner autour de la Kaʿba vaut mieux que prier en plus ; pour les habitants, c'est l'inverse."
    ],
    divergences: [
      "Pour le pèlerinage obligatoire en temps de danger, les savants détaillent selon l'avis suivi (partir dès que l'on peut, ou plus tard). La fiche ne reprend pas ce détail, lié à la guerre."
    ],
    exemple: "Les billets étaient déjà imprimés : leur troisième pèlerinage. Puis l'immeuble d'en face a brûlé. Casimir regarde par la fenêtre les gens en pyjama, sur le trottoir, avec leurs couvertures. Il se tourne vers sa femme. Elle a déjà la main sur le téléphone. « L'agence ? » demande-t-il. « L'agence. Et après, descends les matelas. »",
    erreurs_frequentes: [
      "Multiplier les pèlerinages en fermant les yeux sur la détresse de ses voisins.",
      "Donner en aumône l'argent de son pèlerinage obligatoire, pour s'en dispenser."
    ],
    termes: [
      { ar: "صَدَقَة", translit: "sadaqa", def: "Aumône : don fait pour la récompense de l'au-delà." },
      { ar: "تَطَوُّع", translit: "tatawwouʿ", def: "Acte d'adoration volontaire, que l'on fait en plus de ce qui est obligatoire." },
      { ar: "رَاحِلَة", translit: "râḥila", def: "Monture de voyage." }
    ],
    quiz: [
      { q: "Hors temps de famine, que préfère Mālik : un pèlerinage en plus, ou une aumône en plus ?", choix: ["L'aumône", "Ni l'un ni l'autre", "Le pèlerinage", "Les deux à égalité"], bonne: 2, explication: "« قَالَ الْحَجُّ إلَّا أَنْ تَكُونَ سَنَةَ مَجَاعَةٍ » (Mālik, al-ʿOutbiyya, par al-Ḥaṭṭāb)." },
      { q: "Qu'est-ce qui vaut plus que le pèlerinage, d'après al-Ḥaṭṭāb ?", choix: ["Une belle fête", "Une prière obligatoire", "Un long voyage d'études", "Un jour de jeûne en plus"], bonne: 1, explication: "« أَنَّ صَلَاةً وَاحِدَةً فَرِيضَةً أَفْضَلُ مِنْ الْحَجِّ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Léontine a déjà fait son pèlerinage obligatoire. Au moment de repartir, elle apprend que ses voisins n'ont plus de quoi manger, et elle seule peut les aider. Que fait-elle d'abord ?", choix: ["Elle aide ses voisins", "Elle leur envoie une carte de La Mecque", "Elle partage en deux, au hasard", "Elle part, et priera pour eux"], bonne: 0, explication: "« فَيُقَدَّمُ ذَلِكَ عَلَى الْحَجِّ لِوُجُوبِهِ فَوْرًا » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "534–540" },
    alertes: [
      "Al-Mawwāq écrit « وَإِلَّا لِخَوْفٍ » ; la fiche suit « إلَّا لِخَوْفٍ » (n° 1973).",
      "Texte de Mawāhib (569/1085) : dans la liste des quatre cas, deux sont écrits de la même façon ; l'un concerne l'année de danger (ʿUlaysh) (n° 2038).",
      "Texte de Mawāhib (569/1085) : « كَالنَّقْلِ » ; lire « كَالنَّفْلِ », « comme un acte en plus » (n° 2039).",
      "Texte de Mawāhib (569/1086) : « صَارَ فِعْلًا مَكْرُوهًا » ; lire « نَفْلًا », comme Ibn ʿArafa le cite sur la même page (n° 2040).",
      "Texte de Mawāhib (569/1086) : « رِوَايَةِ ابْنِ رُشْدٍ وَفَتْوَى ابْنِ وَهْبٍ », les deux noms sont inversés ; la page suivante est correcte (n° 2041).",
      "Texte d'al-Mawwāq (21611/1095) : « إلَّا فِي الْمُجَامَعَةِ » ; lire « الْمَجَاعَةِ », « la famine » (al-Ḥaṭṭāb) (n° 2042).",
      "Règle de droit ancien pour ce qui touche à la guerre : elle dépendait de l'autorité publique, et la fiche ne l'applique à aucune situation d'aujourd'hui. L'histoire d'Ibn al-Moubārak est un récit édifiant, rapporté d'après Ibn Jamāʿa.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 10 (Shamela 21604, page 560) ; témoins : al-Kharashī et al-ʿAdawī (91/642) ; al-Mawwāq (21611/1094–1095) ; ʿUlaysh (21614/722)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-02-17",
    kitab: "haj", bab: "01", fasl: "02", ordre: 17,
    titre: "Il vaut mieux y aller sur une monture qu'à pied",
    titre_ar: "وَرُكُوبٌ",
    objectif: "Savoir s'il vaut mieux aller au pèlerinage à pied ou en étant transporté.",
    matn: "وَرُكُوبٌ",
    regle_pratique: "Si tu en as les moyens, il vaut mieux faire la route en étant transporté qu'à pied. Le Prophète l'a fait ainsi. Mais les tours de la Kaʿba et le trajet entre Ṣafā et Marwa se font à pied.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Celui qui fait la route à pied n'est pas en faute."
    },
    explication: "Plus on souffre, mieux c'est ? L'école ne raisonne pas ainsi. Le Prophète est parti sur une monture, et c'est lui que l'on suit. Être porté rend aussi plus reconnaissant, et laisse des forces pour l'essentiel. Al-Lakhmī et Sanad n'étaient pas convaincus. Ils citaient cet homme pieux à qui l'on demandait s'il était venu sur une monture : « Un serviteur en fuite ne revient pas chez son maître en étant porté ! » C'est beau, et marcher reste une bonne chose. Mais l'avis suivi est l'autre. Garde tes jambes pour les tours autour de la Kaʿba : là, tu marches, si tu le peux.",
    aqwal: [
      { auteur: "Mālik (an-Nawādir, par al-Ḥaṭṭāb)", avis: "Il préfère la monture à la marche, pour celui qui en trouve une.", statut: "non_precise" },
      { auteur: "Al-Lakhmī et Sanad (par al-Ḥaṭṭāb)", avis: "Marcher vaut mieux ; le Prophète était porté pour ne pas mettre les siens en difficulté.", statut: "qawl" },
      { auteur: "Al-Madkhal (par al-Ḥaṭṭāb)", avis: "Entre les lieux du pèlerinage, on marche de préférence, sauf à ʿArafa et pour lancer les premiers cailloux.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : la monture est préférée à la marche, « لِأَنَّهُ فَعَلَهُ », parce que le Prophète l'a fait (al-Dardīr).",
    tarjih_hattab: "Pour les tours et le trajet entre Ṣafā et Marwa, « الْمَشْيُ فِيهِمَا عِنْدَهُ مِنْ السُّنَنِ الْمُؤَكَّدَةِ » : Mālik y demande la marche. Qui ne marche pas, alors qu'il le pourrait, doit offrir une bête.",
    tanbihat: [
      "Cette préférence vaut même pour celui qui part de La Mecque.",
      "On choisit un moyen de transport fiable, pour ne pas rester en panne au milieu du chemin."
    ],
    divergences: [
      "Entre les lieux du pèlerinage : ʿUlaysh préfère la monture presque partout ; al-Madkhal préfère la marche. Al-Kharashī penche pour la monture."
    ],
    exemple: "« Je ferai la route à pied depuis Djedda », déclare Achille en lissant ses chaussures neuves. Son père pose le menu du dîner. « Tu as déjà mal au genou en descendant l'escalier. » « C'est l'effort qui compte ! » « Alors porte ma valise. Et garde ton genou pour les sept tours. »",
    erreurs_frequentes: [
      "Chercher la fatigue pour elle-même.",
      "Se faire porter pendant les tours alors que l'on peut marcher."
    ],
    termes: [
      { ar: "رَاحِلَة", translit: "râḥila", def: "Monture de voyage." },
      { ar: "طَوَاف", translit: "ṭawâf", def: "Les sept tours que l'on fait autour de la Kaʿba." },
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." }
    ],
    quiz: [
      { q: "Tu as le choix entre la route à pied et un transport. Que préfère l'avis suivi ?", choix: ["La course", "La marche", "Le transport", "Une journée sur deux"], bonne: 2, explication: "« الْحَجُّ عَلَى الْإِبِلِ وَالدَّوَابِّ أَحَبُّ إلَيَّ مِنْ الْمَشْيِ » (Mālik, par al-Ḥaṭṭāb)." },
      { q: "Où la marche est-elle demandée à celui qui le peut ?", choix: ["Nulle part", "Pendant les tours de la Kaʿba", "À ʿArafa, toute la journée", "De chez soi à l'aéroport"], bonne: 1, explication: "« وَأَمَّا الطَّوَافُ وَالسَّعْيُ فَالْمَشْيُ فِيهِمَا وَاجِبٌ » (ʿUlaysh)." },
      { q: "Mise en situation : Zélie pense que son pèlerinage vaudra moins, parce qu'elle prend le car avec son groupe au lieu de marcher. Que lui dis-tu ?", choix: ["Le Prophète aussi était sur une monture", "Elle n'a qu'à jeûner en route", "Elle devra tout refaire", "Elle a raison, qu'elle descende"], bonne: 0, explication: "« وَكَانَ … رَاكِبًا فِيهَا بِلَا شَكٍّ » (Ibn Jamāʿa, par al-Ḥaṭṭāb) : il était sur une monture, sans aucun doute." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "540–542" },
    alertes: [
      "Texte de Mawāhib (569/1091), citant al-Lakhmī : « أَرَى أَنْ أَمْشِيَ أَفْضَلَ » ; lire « أَنَّ الْمَشْيَ أَفْضَلُ », « je pense que la marche vaut mieux » (n° 2043).",
      "Les textes parlent de chameaux et d'autres bêtes. La fiche étend l'idée au car et à la voiture : c'est un choix de rédaction. Celui qui ne peut pas marcher fait les tours en fauteuil ; les conditions seront vues plus loin dans le livre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 10 (Shamela 21604, page 560) ; témoins : al-Kharashī et al-ʿAdawī (91/642) ; al-Mawwāq (21611/1095–1096) ; ʿUlaysh (21614/722)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-02-18",
    kitab: "haj", bab: "01", fasl: "02", ordre: 18,
    titre: "Et sur une selle simple plutôt que dans une litière confortable",
    titre_ar: "وَمُقَتَّبٌ",
    objectif: "Comprendre pourquoi l'école préfère un voyage simple.",
    matn: "وَمُقَتَّبٌ",
    regle_pratique: "Pour le pèlerinage, mieux vaut voyager simplement que dans le luxe, si tu le peux sans te faire du mal. Celui qui a besoin de confort, parce qu'il est malade ou fragile, le prend sans hésiter.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Voyager confortablement n'annule rien. Le faire sans besoin, pour le prestige, est mal vu."
    },
    explication: "Le chameau du Prophète portait une selle usée et une couverture de quatre sous. Il demanda alors à Dieu un pèlerinage sans vanité. À l'époque de Khalīl, certains voyageaient dans une grande litière à rideaux, juchée sur la bête : beaucoup de confort, beaucoup d'allure, et un chameau épuisé. L'école préfère la petite selle. Pour deux raisons : elle ressemble à celle du Prophète, et elle ménage l'animal. Rien n'oblige à souffrir : si tu en as besoin, prends la litière. Mais le rang et la réputation ne sont pas un besoin, précise Ibn Farḥūn. Un voyage vers Dieu n'est pas un défilé.",
    aqwal: [
      { auteur: "Khalīl (al-Manāsik, par al-Ḥaṭṭāb)", avis: "La petite selle vaut mieux, pour celui qui le peut : elle suit l'exemple du Prophète et repose la bête.", statut: "non_precise" },
      { auteur: "Ibn Farḥūn (par al-Ḥaṭṭāb)", avis: "La litière est déconseillée, sauf excuse ou nécessité ; le prestige n'est pas une excuse.", statut: "non_precise" },
      { auteur: "Des savants des premiers temps (par Ibn Jamāʿa, chez al-Ḥaṭṭāb)", avis: "Certains n'y voyaient pas de mal ; la plupart la déconseillaient.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : la petite selle est préférée « عَلَى رُكُوبِ الْمَحْمِلِ وَالْمِحَفَّةِ », à la grande litière et au palanquin (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui a une excuse prend la litière : « les gens dans le besoin ont leurs propres règles ».",
      "Ibn ʿUmar disait déjà, devant le luxe des convois : les pèlerins sont peu nombreux, et les voyageurs beaucoup."
    ],
    divergences: [
      "Al-ʿAdawī relève une question : si dépenser davantage est une forme de reconnaissance, pourquoi pas la litière ? Il répond par l'exemple du Prophète, et sa simplicité."
    ],
    exemple: "« Suite avec vue, majordome, service en chambre », énumère le vendeur. Fidèle hoche la tête poliment. « Et avec un lit, une douche, et un ascenseur pour les jambes de ma mère ? » Le vendeur fait défiler longtemps. « Il reste ça. C'est... simple. » Fidèle regarde la photo : un lit, une lampe, un tapis. « C'est parfait. »",
    erreurs_frequentes: [
      "Faire du pèlerinage une vitrine.",
      "Refuser une aide dont on a vraiment besoin, par fierté."
    ],
    termes: [
      { ar: "رَاحِلَة", translit: "râḥila", def: "Monture de voyage." },
      { ar: "رِيَاء", translit: "riyâ'", def: "Ostentation : faire un acte d'adoration pour être vu ou admiré des gens." }
    ],
    quiz: [
      { q: "Pourquoi l'école préfère-t-elle la petite selle ?", choix: ["Parce que la litière est interdite", "Pour suivre le Prophète et ménager la bête", "Pour arriver plus vite", "Pour payer moins d'impôts"], bonne: 1, explication: "« لِمُوَافَقَتِهِ - عَلَيْهِ السَّلَامُ - وَلِإِرَاحَةِ الدَّابَّةِ » (Khalīl, al-Manāsik, par al-Ḥaṭṭāb)." },
      { q: "Qui peut choisir le confort sans hésiter ?", choix: ["Celui qui est chef d'entreprise", "Celui qui part pour la seconde fois", "Celui qui veut être vu", "Celui qui en a besoin"], bonne: 3, explication: "« وَأَرْبَابُ الضَّرُورَاتِ لَهُمْ أَحْكَامٌ تَخُصُّهُمْ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Hippolyte hésite. Un hôtel de prestige « pour les photos », ou un logement simple et propre, à la même distance ? Il est en bonne santé. Que lui suggère l'esprit de cette fiche ?", choix: ["Rester chez lui", "Le prestige, puisqu'il peut payer", "Le logement simple", "Dormir dehors, sans rien"], bonne: 2, explication: "« وَلَيْسَتْ الرِّيَاسَةُ وَارْتِفَاعُ الْمَنْزِلَةِ عُذْرًا » (Ibn Farḥūn, par al-Ḥaṭṭāb) : le prestige n'est pas une excuse." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "542–543" },
    alertes: [
      "Texte d'al-Mawwāq (21611/1096) : « الْقَتَبُ رَجُلٌ صَغِيرٌ », « un petit homme » ; lire « رَحْلٌ صَغِيرٌ », « une petite selle » (al-Dardīr, al-Ḥaṭṭāb) (n° 2044).",
      "Texte de Mawāhib (569/1092), citant al-Madkhal : « وَالتَّنَطُّفُ فِي الْحَجِّ » ; on attend un mot qui signifie la simplicité (« التَّقَشُّفُ » ?). Aucun autre texte lu ne le confirme : non résolu, et non utilisé (n° 2045).",
      "Les textes comparent deux sortes de selles. L'application aux hôtels et aux séjours d'aujourd'hui est un choix de la fiche : elle en garde l'esprit, pas une règle précise.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 10 (Shamela 21604, page 560) ; témoins : al-Kharashī et al-ʿAdawī (91/642–643) ; al-Mawwāq (21611/1096) ; ʿUlaysh (21614/723)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-02-19",
    kitab: "haj", bab: "01", fasl: "02", ordre: 19,
    titre: "Pour un proche décédé, mieux vaut offrir une aumône ou une prière qu'un pèlerinage",
    titre_ar: "وَتَطَوُّعُ وَلِيِّهِ عَنْهُ بِغَيْرِهِ كَصَدَقَةٍ وَدُعَاءٍ",
    objectif: "Savoir ce que l'on peut offrir de mieux à un proche décédé.",
    matn: "وَتَطَوُّعُ وَلِيِّهِ عَنْهُ بِغَيْرِهِ كَصَدَقَةٍ وَدُعَاءٍ",
    regle_pratique: "Pour un proche décédé, offre une aumône en son nom, ou demande à Dieu de lui faire miséricorde. Cela vaut mieux que de faire un pèlerinage « en plus » à sa place, ce que l'école déconseille.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Celui qui a tout de même fait un pèlerinage en plus pour un défunt : ce pèlerinage est valable, mais déconseillé."
    },
    explication: "Il manque quelqu'un, et l'on voudrait encore faire quelque chose pour lui. L'école comprend ce besoin, et elle te guide vers ce qui l'atteint à coup sûr. Une invocation, le soir, avec son prénom. Un repas offert, un puits, un don, en son nom. Sur cela, dit Khalīl, les savants sont d'accord : le bien lui parvient. Et partir au pèlerinage à sa place ? Là, ils sont partagés, et Mālik préfère que l'on s'en tienne au reste. Tu n'as donc pas besoin d'être riche, ni de prendre l'avion, pour faire du bien à ceux qui sont partis. Une phrase dite avec le cœur suffit.",
    aqwal: [
      { auteur: "Mālik (par Ibn Yūnus, chez al-Ḥaṭṭāb)", avis: "On ne fait pas un pèlerinage en plus pour un défunt ; mieux vaut une offrande ou une aumône en son nom.", statut: "non_precise" },
      { auteur: "Khalīl (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "Ces œuvres sont préférables, car elles parviennent au défunt sans désaccord, au contraire du pèlerinage.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Faire un pèlerinage en plus pour un défunt est déconseillé ; pour un vivant, encore plus. Mais il est valable.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : l'aumône et l'invocation sont préférées, « وَلِوُصُولِهَا لِلْمَيِّتِ بِلَا خِلَافٍ », parce qu'elles parviennent au défunt, sans désaccord (al-Dardīr).",
    tarjih_hattab: "Faire un pèlerinage en plus à la place d'un défunt : « وَحُكْمُهُ الْكَرَاهَةُ », c'est déconseillé.",
    tanbihat: [
      "Ce n'est pas réservé à la famille : un ami, un voisin peuvent offrir une aumône au nom du défunt.",
      "On ne prie pas la prière rituelle et on ne jeûne pas à la place d'un autre, selon l'avis suivi.",
      "Celui qui est mort sans avoir fait le pèlerinage et sans l'avoir demandé : ses proches n'ont rien à payer pour cela."
    ],
    divergences: [
      "Lire le Coran et en offrir la récompense : al-Dardīr dit que les uns le permettent et que les autres le déconseillent. Al-Dasūqī note que l'usage est de le permettre. Ibn Rushd (par al-Dasūqī) ajoute : si on le demande à Dieu dans une invocation, il n'y a plus de désaccord."
    ],
    exemple: "Chaque vendredi, Agathe dépose un panier devant la porte de l'épicerie solidaire. Des oranges, surtout. « Vous venez de la part de qui ? » finit par demander la jeune femme de l'accueil. Agathe hésite. « De mon mari. Il disait que l'hiver, sans oranges, ce n'était pas l'hiver. » Elle repart, le col relevé. « À vendredi. »",
    erreurs_frequentes: [
      "Croire que l'on ne peut plus rien pour ceux qui sont morts.",
      "S'endetter pour un pèlerinage au nom d'un défunt, quand une aumône vaut mieux."
    ],
    termes: [
      { ar: "صَدَقَة", translit: "sadaqa", def: "Aumône : don fait pour la récompense de l'au-delà." },
      { ar: "دُعَاء", translit: "douʿâ'", def: "Invocation : demande adressée à Allah." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Que vaut-il mieux offrir à un proche décédé, d'après l'école ?", choix: ["Un mois de jeûne à sa place", "Un pèlerinage en plus", "Ses prières à rattraper", "Une aumône ou une invocation"], bonne: 3, explication: "« وَتَطَوُّعُ وَلِيِّهِ عَنْهُ بِغَيْرِهِ كَصَدَقَةٍ وَدُعَاءٍ » (Khalīl)." },
      { q: "Pourquoi cette préférence ?", choix: ["Parce que c'est moins fatigant", "Parce que le pèlerinage est trop cher", "Parce que cela lui parvient, sans désaccord", "Parce que personne ne le saura"], bonne: 2, explication: "« لِوُصُولِهَا إلَى الْمَيِّتِ مِنْ غَيْرِ خِلَافٍ » (Khalīl, at-Tawḍīḥ, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Cyprien n'a presque rien. Il aimerait faire quelque chose pour sa grand-mère, morte cet hiver. Que peut-il faire, dès ce soir ?", choix: ["Demander à Dieu de lui faire miséricorde", "Attendre d'avoir de quoi partir à La Mecque", "Emprunter pour un grand repas", "Rien, c'est trop tard"], bonne: 0, explication: "« وَالدُّعَاءُ جَارٍ مَجْرَى الصَّدَقَةِ » (Bahrām, par al-Ḥaṭṭāb) : l'invocation agit comme l'aumône." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "543–546" },
    alertes: [
      "Texte d'al-Mawwāq (21611/1097) : « مَيِّتٍ ضَرُورَةً », « par nécessité » ; lire « صَرُورَةٍ », « qui n'a jamais fait le pèlerinage » (al-Ḥaṭṭāb) (n° 2046).",
      "La fiche parle du pèlerinage « en plus ». Le cas du défunt qui l'a demandé dans son testament sera vu dans la partie suivante.",
      "Al-Ḥaṭṭāb ajoute une longue discussion sur la récompense d'une lecture que l'on offrirait au Prophète, tirée surtout de savants d'autres écoles. La plupart, dit-il, le refusent. La fiche ne la développe pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 10 (Shamela 21604, page 560) ; témoins : al-Kharashī et al-ʿAdawī (91/643) ; al-Mawwāq (21611/1097–1098) ; ʿUlaysh (21614/723)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-02-syn",
    type: "synthese",
    kitab: "haj", bab: "01", fasl: "02",
    titre: "Être capable de partir",
    quiz: [
      { q: "Que veut dire « être capable » de partir ?", choix: ["Avoir plus de quarante ans", "Avoir une grosse somme fixée par la loi", "Être en parfaite santé", "Pouvoir arriver sans peine extrême, en sécurité"], bonne: 3, explication: "« بِإِمْكَانِ الْوُصُولِ بِلَا مَشَقَّةٍ عَظُمَتْ وَأَمْنٍ عَلَى نَفْسٍ وَمَالٍ » (Khalīl). Fiche 02." },
      { q: "Es-tu obligé d'emprunter pour partir, si tu ne peux pas rembourser ?", choix: ["Oui, une seule fois", "Oui, si le prêteur est un ami", "Non", "Oui, avant quarante ans"], bonne: 2, explication: "« لَا بِدَيْنٍ أَوْ عَطِيَّةٍ » (Khalīl). Fiche 08." },
      { q: "Tu as une dette à payer. Qu'est-ce qui passe en premier ?", choix: ["Un nouveau logement", "La dette", "Une ʿoumra", "Le pèlerinage"], bonne: 1, explication: "« فَقَضَاؤُهُ مُقَدَّمٌ عَلَى الْحَجِّ بِلَا خِلَافٍ » (al-Ḥaṭṭāb). Fiche 07." },
      { q: "Mise en situation : Rosine est aveugle. Sa fille peut la guider, et elles ont de quoi voyager. Le pèlerinage lui est-il demandé ?", choix: ["Seulement si elle a un fils", "Seulement à ʿArafa", "Oui", "Non, les aveugles en sont dispensés"], bonne: 2, explication: "« كَأَعْمَى بِقَائِدٍ » (Khalīl). Fiche 04b ; pour l'accompagnateur, voir les fiches 13 et 14." },
      { q: "Quand faut-il compter aussi l'argent du retour ?", choix: ["Seulement en été", "Quand on serait sans ressources là-bas", "Jamais", "Seulement si l'on voyage seul"], bonne: 1, explication: "« وَاعْتُبِرَ مَا يُرَدُّ بِهِ إنْ خَشِيَ ضَيَاعًا » (Khalīl). Fiche 10." },
      { q: "Tu as des biens de valeur, mais peu d'argent sur ton compte. Es-tu dispensé ?", choix: ["Oui, si tu y es attaché", "Non, on doit tout donner", "Non, on peut vendre une partie de ses biens", "Oui, seul l'argent compte"], bonne: 2, explication: "« أَوْ مَا يُبَاعُ عَلَى الْمُفَلَّسِ » (Khalīl). Fiche 06." },
      { q: "Quand ne prend-on pas la mer ?", choix: ["Quand on voyage le vendredi", "Quand le billet est cher", "Quand il pleut un peu", "Quand le naufrage est à craindre"], bonne: 3, explication: "« إلَّا أَنْ يَغْلِبَ عَطَبُهُ » (Khalīl). Fiche 11." },
      { q: "Mise en situation : Victorine n'a ni mari ni proche parent pour l'accompagner à son premier pèlerinage. Une agence sérieuse propose un groupe sûr. Que dit l'avis répandu ?", choix: ["Elle peut partir avec ce groupe", "Elle doit attendre d'être très âgée", "Elle doit renoncer pour toujours", "Elle doit partir seule"], bonne: 0, explication: "« كَرُفْقَةٍ أُمِنَتْ بِفَرْضٍ » (Khalīl). Fiches 13 et 14." },
      { q: "Un pèlerinage a été payé avec de l'argent interdit. Que dit la règle ?", choix: ["Il compte double", "Il est valable, sans péché", "Il est nul", "Il est valable, mais c'est un péché"], bonne: 3, explication: "« وَصَحَّ بِالْحَرَامِ وَعَصَى » (Khalīl). Fiche 15." },
      { q: "Que vaut-il mieux offrir à un proche décédé ?", choix: ["Une aumône ou une invocation", "Un pèlerinage en plus", "Un jeûne à sa place", "Un voyage touristique"], bonne: 0, explication: "« كَصَدَقَةٍ وَدُعَاءٍ » (Khalīl). Fiche 19." }
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-355 */
  /* Unité 356 — haj-01-03-01 à -07 : envoyer quelqu'un, le contrat à prix fixé */
  {
    id: "haj-01-03-01",
    kitab: "haj", bab: "01", fasl: "03", ordre: 1,
    titre: "Mieux vaut un contrat à prix fixé qu'un simple remboursement des frais",
    titre_ar: "وَإِجَارَةُ ضَمَانٍ عَلَى بَلَاغٍ",
    objectif: "Connaître les façons de payer quelqu'un pour faire un pèlerinage à la place d'un autre.",
    matn: "وَإِجَارَةُ ضَمَانٍ عَلَى بَلَاغٍ",
    regle_pratique: "L'école n'aime pas que l'on paie quelqu'un pour faire le pèlerinage d'un autre. Si on le fait quand même, mieux vaut fixer un prix dès le départ que promettre de rembourser les frais.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Le contrat est valable, même s'il est déconseillé."
    },
    explication: "Un défunt a demandé dans son testament que l'on fasse le pèlerinage pour lui. Sa famille cherche un homme de confiance. Comment le payer ? Première façon : on s'accorde sur une somme. S'il dépense moins, il garde le reste ; s'il dépense plus, c'est pour lui. Deuxième façon : on lui rembourse ses frais, aller et retour. L'école préfère la première, parce qu'elle protège mieux l'argent de la famille. Si l'homme ne va pas au bout, on refait les comptes, et il rend ce qui n'a pas été gagné. Attention au mot « mieux » : il veut dire plus sûr, et non plus méritoire. Qui a le droit d'envoyer un autre à sa place ? D'autres fiches le diront.",
    aqwal: [
      { auteur: "Ibn al-Mawwāz (par al-Mawwāq)", avis: "Il préfère le contrat à prix fixé au remboursement des frais.", statut: "non_precise" },
      { auteur: "An-Nawādir (par al-Ḥaṭṭāb)", avis: "Les deux contrats sont déconseillés au même titre ; le prix fixé est plus prudent.", statut: "non_precise" },
      { auteur: "Al-Moutaytiyya (par al-Ḥaṭṭāb)", avis: "Ces deux contrats sont l'avis répandu. Des savants en ajoutent deux autres.", statut: "mashhur" }
    ],
    muatamad: "Confirmé : le prix fixé est préféré « لِكَوْنِهَا أَحْوَطَ », parce qu'il est plus sûr ; mais les deux sont déconseillés, « وَإِلَّا فَهُمَا مَكْرُوهَتَانِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Il existe quatre arrangements : un prix fixé pour une personne précise ; un prix fixé, qui que ce soit qui parte ; le remboursement des frais ; une récompense payée seulement si le pèlerinage est mené au bout.",
      "On peut aussi simplement aider quelqu'un qui part, par un don, sans contrat."
    ],
    divergences: [
      "Ibn ʿĀchir s'étonne : si le défunt a choisi, on lui obéit ; s'il n'a rien dit, c'est le prix fixé. Où est la préférence ? Al-Bannānī (par al-Dasūqī) répond : c'est un conseil pour celui qui rédige son testament."
    ],
    exemple: "« Votre oncle voulait qu'un pèlerin parte pour lui », lit la notaire. Autour de la table, silence. « On remboursera les frais », propose Baudouin. Sa cousine fait glisser une feuille. « Il y a trois ans, tu as remboursé les frais de ton déménageur. » « ... Il avait vraiment pris l'autoroute deux fois ? » « Un prix fixé », dit-elle. « Noir sur blanc. »",
    erreurs_frequentes: [
      "Croire que « mieux » veut dire que l'on y gagne une plus grande récompense.",
      "Envoyer quelqu'un sans avoir écrit ce qui est convenu."
    ],
    termes: [
      { ar: "إِجَارَةُ الضَّمَانِ", translit: "ijâratou ḍ-ḍamân", def: "Contrat à prix fixé pour envoyer un pèlerin : la somme est à lui, et il doit aller au bout." },
      { ar: "إِجَارَةُ الْبَلَاغِ", translit: "ijâratou l-balâgh", def: "Contrat où l'on paie au pèlerin envoyé ses frais, à l'aller et au retour." },
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." },
      { ar: "وَصِيَّة", translit: "wasiyya", def: "Testament : ce que l'on demande de faire après sa mort, sur le tiers de ses biens au plus." }
    ],
    quiz: [
      { q: "Pourquoi préfère-t-on le prix fixé ?", choix: ["C'est toujours moins cher", "L'argent est mieux protégé", "Le voyage est plus court", "La récompense est plus grande"], bonne: 1, explication: "« فَكَانَ هَذَا أَحْوَطَ مِنْ الْبَلَاغِ » (an-Nawādir, par al-Ḥaṭṭāb)." },
      { q: "On a fixé un prix. L'envoyé a dépensé moins que prévu. À qui revient le reste ?", choix: ["À lui", "À une mosquée", "À la famille", "Aux autres pèlerins"], bonne: 0, explication: "« فَيَكُونَ الْفَضْلُ لَهُ وَالنُّقْصَانُ عَلَيْهِ » (Ibn al-Jallāb, par al-Mawwāq)." },
      { q: "Mise en situation : Edwige veut écrire dans son testament qu'un pèlerin parte pour elle. Elle demande quel arrangement choisir. Que lui conseille l'école, si elle y tient ?", choix: ["Une loterie entre ses neveux", "Un accord oral, sans montant", "Un prix fixé d'avance", "Des frais remboursés sans limite"], bonne: 2, explication: "« وَإِجَارَةُ ضَمَانٍ عَلَى بَلَاغٍ » (Khalīl) : le prix fixé passe avant le remboursement des frais." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "546–548" },
    alertes: [
      "Texte de Mawāhib (569/1096), sur la récompense promise à la fin : « وَهُوَ أَنْ يُلْزِمَ نَفْسَهُ شَيْئًا », « il s'engage » ; lire « أَنْ لَا يُلْزِمَ », « il ne s'engage pas » (al-Mawwāq) (n° 2047). Le sens s'inverse.",
      "Texte de Mawāhib (569/1097) : « فِي غَيْرِ الْأَجِيرِ » ; lire « فِي عَيْنِ الْأَجِيرِ », « liée à la personne engagée », comme plus haut sur la même page (n° 2048).",
      "Texte de Mawāhib (569/1097) : « إنْ لَمْ يَكْفُلْ » ; lire « يُكْمِلْ », « s'il ne va pas au bout » : la phrase parle de celui qui meurt avant la fin (n° 2049).",
      "Texte d'al-Dasūqī (21604/561) : « مُحَاسَبَةِ الْأَخِيرِ » ; lire « الْأَجِيرِ », « la personne engagée » (al-Dardīr) (n° 2050).",
      "Texte de ʿUlaysh (21614/724) : « مَا يُنْفِقُهُ بِيَدٍ أَوْ عَوْدًا » ; lire « بَدْءًا وَعَوْدًا », « à l'aller et au retour » (al-Kharashī, al-Dasūqī) (n° 2051).",
      "Les agences qui proposent aujourd'hui un « pèlerinage pour autrui » ne sont pas dans ces textes. Avant de payer, on vérifie le sérieux de la personne, et l'on demande l'avis d'un savant.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 11 (Shamela 21604, page 561) ; témoins : al-Kharashī et al-ʿAdawī (91/643) ; al-Mawwāq (21611/1098–1099) ; ʿUlaysh (21614/724)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-02",
    kitab: "haj", bab: "01", fasl: "03", ordre: 2,
    titre: "Ce contrat à prix fixé suit les mêmes règles que les autres contrats",
    titre_ar: "فَالْمَضْمُونَةُ كَغَيْرِهِ",
    objectif: "Savoir à quoi engage le contrat à prix fixé.",
    matn: "فَالْمَضْمُونَةُ كَغَيْرِهِ",
    regle_pratique: "Ce contrat suit les règles de tous les contrats de travail : une somme connue, un travail connu, et chacun tient parole. L'envoyé dispose de l'argent comme il veut, et il doit faire le pèlerinage promis.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une fois le contrat conclu, on ne peut plus s'en dégager seul, même si on apprend qu'il était déconseillé."
    },
    explication: "Une phrase de quatre mots, et deux lectures. Première lecture : ce contrat ressemble à celui d'un maçon ou d'un transporteur. La somme convenue appartient à l'envoyé ; s'il lui en manque, il complète de sa poche ; s'il lui en reste, tant mieux pour lui. Deuxième lecture : il ressemble aux autres façons d'envoyer quelqu'un, car il est déconseillé comme elles. Les deux idées sont justes. Et voici un cas que l'on a vraiment soumis à Ibn al-Qāsim. Un homme a signé, puis il apprend que l'école n'aime pas cela. Peut-il renoncer ? Non, répond-il. Il fallait y penser avant : la parole donnée l'engage.",
    aqwal: [
      { auteur: "Ibn Shās (al-Jawāhir, par al-Ḥaṭṭāb)", avis: "C'est un contrat de travail comme les autres : la somme est à l'envoyé, qu'elle suffise ou non.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Celui qui s'est engagé, puis change d'avis parce que c'est déconseillé, reste tenu par son contrat.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Si une personne précise est engagée, elle se met en route sans tarder ; sinon, on peut convenir de plusieurs années à l'avance.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : le contrat engage, et porte sur une somme « مَالٍ مَعْلُومٍ يَمْلِكُهُ الْأَجِيرُ », connue, qui appartient à la personne engagée (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb donne les deux lectures de la phrase de Khalīl, sans choisir."
    ],
    divergences: [
      "Al-Dasūqī trouve la deuxième lecture peu naturelle : elle renverrait à une règle que Khalīl n'a pas encore donnée."
    ],
    exemple: "« J'ai promis d'y aller pour le père de Monsieur Vasseur », marmonne Gontran, le contrat à la main. « Et je viens de lire que c'est déconseillé. » Sa femme continue d'éplucher ses pommes. « Tu as signé ? » « Oui. » « Alors tu y vas. Et tu y vas bien. » Elle lui tend un quartier. « La prochaine fois, lis avant. »",
    erreurs_frequentes: [
      "Réclamer un supplément parce que le voyage a coûté plus cher que prévu.",
      "Abandonner un engagement en découvrant, après coup, qu'il était déconseillé."
    ],
    termes: [
      { ar: "إِجَارَةُ الضَّمَانِ", translit: "ijâratou ḍ-ḍamân", def: "Contrat à prix fixé pour envoyer un pèlerin : la somme est à lui, et il doit aller au bout." },
      { ar: "إِجَارَة", translit: "ijâra", def: "Louage de services : contrat par lequel on engage quelqu'un pour un travail contre un salaire." },
      { ar: "أُجْرَة", translit: "oujra", def: "Salaire, rémunération d'un travail fixée par un contrat de louage." },
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." }
    ],
    quiz: [
      { q: "Le prix est fixé, et l'envoyé a tout dépensé avant la fin. Qui paie la suite ?", choix: ["Personne : il s'arrête là", "Le premier qui passe", "La famille du défunt", "Lui, sur son argent"], bonne: 3, explication: "« فَإِنْ عَجَزَ عَنْ كِفَايَتِهِ لَزِمَهُ تَمَامُهُ مِنْ مَالِهِ » (al-Jawāhir, par al-Ḥaṭṭāb)." },
      { q: "À quoi al-Dardīr compare-t-il ce contrat ?", choix: ["À un pari", "À un contrat pour un autre travail", "À une aumône", "À un cadeau"], bonne: 1, explication: "« كَالْمَضْمُونَةِ فِي غَيْرِ الْحَجِّ » (al-Dardīr) : comme le même contrat, en dehors du pèlerinage." },
      { q: "Mise en situation : Parfait a accepté, contre une somme fixée, de partir pour un défunt. Une semaine avant le départ, il veut renoncer, parce qu'un ami lui a dit que c'était déconseillé. Que dit Ibn al-Qāsim ?", choix: ["Il doit tenir son engagement", "Il attend que la famille oublie", "Il garde l'argent et reste chez lui", "Il envoie un message d'excuse"], bonne: 0, explication: "« الْإِجَارَةُ تَلْزَمُهُ » (Ibn al-Qāsim, an-Nawādir, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "548" },
    alertes: [
      "« ص » de Mawāhib et al-Mawwāq : « وَالْمَضْمُونَةُ » ; la fiche suit « فَالْمَضْمُونَةُ » (al-Dardīr, al-Kharashī, ʿUlaysh) ; même sens (n° 1974).",
      "Les règles sur le moment du paiement sont plus détaillées dans les textes ; la fiche n'en garde que l'essentiel. Un vrai contrat se rédige aussi selon la loi du pays.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 11 (Shamela 21604, page 561) ; témoins : al-Kharashī et al-ʿAdawī (91/643) ; al-Mawwāq (21611/1099–1100) ; ʿUlaysh (21614/725)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-03",
    kitab: "haj", bab: "01", fasl: "03", ordre: 3,
    titre: "C'est lui que l'on choisit quand le défunt n'a rien précisé",
    titre_ar: "وَتَعَيَّنَتْ فِي الْإِطْلَاقِ",
    objectif: "Savoir quel contrat choisir quand le défunt n'a rien précisé.",
    matn: "وَتَعَيَّنَتْ فِي الْإِطْلَاقِ",
    regle_pratique: "Un défunt a demandé que l'on fasse le pèlerinage pour lui, sans dire comment payer ? Celui qui s'occupe du testament choisit le prix fixé. Si le défunt avait précisé, on suit ce qu'il a dit.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si l'on a choisi quand même le remboursement des frais, le pèlerinage compte."
    },
    explication: "« Faites le pèlerinage pour moi. » Il n'a rien écrit d'autre. Le voilà qui n'est plus là pour répondre, et c'est toi qui tiens la plume. Que choisir ? Le contrat à prix fixé, dit Khalīl. Rembourser des frais que l'on ne connaît pas, c'est exposer l'argent du défunt au hasard, et cet argent n'est pas le tien. Tu en prends donc plus de soin que du tien. En revanche, s'il avait dit : « Payez-lui ses frais », tu fais ce qu'il a dit, même si tu aurais choisi autrement. Un testament se respecte. Ce n'est pas l'occasion d'avoir raison contre un mort.",
    aqwal: [
      { auteur: "Al-Moutaytiyya (par al-Ḥaṭṭāb)", avis: "Sans demande du défunt, on ne choisit pas le remboursement des frais : ce serait risquer son argent.", statut: "non_precise" },
      { auteur: "Ibn al-ʿAṭṭār (par al-Ḥaṭṭāb)", avis: "Changer le type de contrat choisi par le défunt, c'est trahir son testament.", statut: "non_precise" },
      { auteur: "Un juge de Cordoue et Ibn Zarb (par al-Ḥaṭṭāb)", avis: "Ils imposaient la forme la plus sûre du contrat, quoi qu'ait dit le défunt.", statut: "qawl" }
    ],
    muatamad: "Confirmé : le prix fixé s'impose à celui qui exécute le testament, « لِأَنَّهُ تَغْرِيرٌ بِالْمَالِ », car l'autre contrat met l'argent en danger (al-Dardīr).",
    tarjih_hattab: "Certains comprennent : quand le contrat lui-même ne précise rien. « وَهَذَا لَيْسَ بِصَحِيحٍ », répond al-Ḥaṭṭāb : un contrat doit toujours dire comment on est payé.",
    tanbihat: [
      "Entre les deux formes de prix fixé, la plus sûre est celle qui n'est pas liée à une seule personne : si l'envoyé meurt, le pèlerinage reste dû."
    ],
    divergences: [
      "Al-Dasūqī précise : si l'on a quand même choisi le remboursement des frais, cela suffit."
    ],
    exemple: "Le testament tient sur une demi-page. « Un pèlerinage pour moi. Merci. » Apollinaire retourne la feuille : rien au dos. « Grand-père n'a jamais été bavard », soupire-t-il. Il décroche le téléphone, note trois prix, les entoure, en barre deux. « C'est son argent, pas le mien », dit-il à sa sœur. « Alors je recompte. »",
    erreurs_frequentes: [
      "Gérer l'argent d'un défunt avec moins de soin que le sien.",
      "Modifier un testament clair, parce que l'on a une meilleure idée."
    ],
    termes: [
      { ar: "وَصِيَّة", translit: "wasiyya", def: "Testament : ce que l'on demande de faire après sa mort, sur le tiers de ses biens au plus." },
      { ar: "إِجَارَةُ الضَّمَانِ", translit: "ijâratou ḍ-ḍamân", def: "Contrat à prix fixé pour envoyer un pèlerin : la somme est à lui, et il doit aller au bout." },
      { ar: "إِجَارَةُ الْبَلَاغِ", translit: "ijâratou l-balâgh", def: "Contrat où l'on paie au pèlerin envoyé ses frais, à l'aller et au retour." }
    ],
    quiz: [
      { q: "Le défunt a demandé un pèlerinage, sans préciser comment payer. Que choisit-on ?", choix: ["Le remboursement des frais", "Ce que préfère l'envoyé", "Rien : on annule", "Un prix fixé"], bonne: 3, explication: "« وَتَعَيَّنَتْ فِي الْإِطْلَاقِ » (Khalīl)." },
      { q: "Le défunt avait écrit : « Remboursez-lui ses frais. » Que fait-on ?", choix: ["Ce qu'il a écrit", "Un prix fixé, malgré tout", "Un tirage au sort", "Un vote dans la famille"], bonne: 0, explication: "« أَنَّهُ إنْ قَيَّدَ بِشَيْءٍ تَعَيَّنَ وَلَوْ الْبَلَاغَ » (ʿUlaysh) : s'il a précisé, on le suit." },
      { q: "Mise en situation : Bertille exécute le testament de sa tante. Un voyageur lui dit : « Donnez-moi votre carte, on verra bien ce que ça coûte. » La tante n'avait rien précisé. Que répond Bertille ?", choix: ["Voici la carte et le code", "Partez, on en reparlera", "Convenons d'abord d'un prix", "Payez tout, vous serez récompensé"], bonne: 2, explication: "« فَلَا يَسْتَأْجِرُ النَّاظِرُ بَلَاغًا » (al-Dardīr) : celui qui gère n'engage pas à frais ouverts." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "548–549" },
    alertes: [
      "Un pèlerinage demandé par testament est pris sur le tiers des biens au plus ; cela sera vu plus loin dans cette partie. Pour un vrai testament, on consulte aussi un notaire.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 11–12 (Shamela 21604, pages 561–562) ; témoins : al-Kharashī et al-ʿAdawī (91/643–644) ; al-Mawwāq (21611/1100) ; ʿUlaysh (21614/725)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-04",
    kitab: "haj", bab: "01", fasl: "03", ordre: 4,
    titre: "De même, l'envoyé entre alors en état de pèlerinage au lieu fixé pour le pays du défunt",
    titre_ar: "كَمِيقَاتِ الْمَيِّتِ",
    objectif: "Savoir où l'envoyé entre en état de pèlerinage.",
    matn: "كَمِيقَاتِ الْمَيِّتِ",
    regle_pratique: "Si le défunt n'a rien précisé, l'envoyé entre en état de pèlerinage au lieu fixé pour les gens du pays du défunt, et non au lieu fixé pour son propre pays. Si le défunt avait choisi un lieu, on le suit.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Ce qui se passe s'il ne le respecte pas est traité plus loin, dans cette même partie."
    },
    explication: "Autour de La Mecque, il y a des lieux où le pèlerin change d'état : il se prépare, il dit son intention, et le pèlerinage commence. Chaque pays a le sien. Un voyageur d'Égypte s'arrête à al-Jouḥfa, un voyageur du Yémen à Yalamlam. Mais si un homme de Médine part pour un défunt égyptien ? Il représente l'Égyptien : il passe donc par le lieu des Égyptiens. Al-Ḥaṭṭāb voit les choses autrement : pour lui, c'est le pays où l'on a conclu le contrat qui compte. Les deux avis ont de solides défenseurs. Alors, le plus simple est de l'écrire dans le contrat.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (al-ʿOutbiyya, par al-Ḥaṭṭāb)", avis: "Il entre en état de pèlerinage au lieu fixé pour le défunt, que l'on ait posé cette condition ou non.", statut: "rajih" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "On part du lieu où le défunt a fait son testament, même hors de son pays.", statut: "qawl" },
      { auteur: "Mālik (an-Nawādir, par al-Ḥaṭṭāb)", avis: "À La Mecque, celui qui part pour un autre rejoint de préférence le lieu fixé pour cet homme ; depuis La Mecque, cela suffit aussi.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est le lieu fixé pour le pays du défunt, où que le contrat ait été conclu, « وَهُوَ الْمُعْتَمَدُ » (al-Dasūqī).",
    tarjih_hattab: "C'est le lieu fixé pour le pays où l'on a conclu le contrat. Khalīl aurait dû dire « كَمِيقَاتِ مَحِلِّ الْعَقْدِ » : ce serait plus complet et plus clair.",
    tanbihat: [
      "Pour une personne vivante, le lieu de son pays n'est pas imposé, seulement recommandé (al-ʿAdawī)."
    ],
    divergences: [
      "Désaccord net : al-Dardīr, al-Dasūqī et ʿUlaysh retiennent le pays du défunt ; al-Ḥaṭṭāb, le pays du contrat. Al-Bannānī (par ʿUlaysh) trouve ce second avis plus fort."
    ],
    exemple: "Sur la carte étalée au milieu du salon, Ignace suit une route du doigt. « Ton père vivait à Dakar. Toi, tu m'engages à Lyon. Et moi, je suis né à Istanbul. Je commence où ? » Sa cliente réfléchit, puis pose un sucre sur Dakar. « Là. C'est lui que tu représentes. » Ignace note, relit, hoche la tête. « Je l'écris dans le contrat. »",
    erreurs_frequentes: [
      "Croire que l'envoyé peut commencer où cela l'arrange.",
      "Laisser ce point dans le vague au moment de signer."
    ],
    termes: [
      { ar: "مِيقَات", translit: "mîqât", def: "Lieu, ou moment, fixé pour entrer en état de pèlerinage." },
      { ar: "وَصِيَّة", translit: "wasiyya", def: "Testament : ce que l'on demande de faire après sa mort, sur le tiers de ses biens au plus." },
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." }
    ],
    quiz: [
      { q: "Le défunt n'a rien précisé. Où l'envoyé entre-t-il en état de pèlerinage, selon l'avis retenu ?", choix: ["Où il veut", "À l'aéroport de départ", "Au lieu le plus proche de chez lui", "Au lieu fixé pour le pays du défunt"], bonne: 3, explication: "« أَنْ يُحْرِمَ مِنْ مِيقَاتِ بَلَدِ الْمَيِّتِ » (al-Dasūqī)." },
      { q: "Le défunt avait nommé un lieu précis. Que fait-on ?", choix: ["On choisit plus près", "On le respecte", "On demande au juge", "On tire au sort"], bonne: 1, explication: "« أَنَّ الْمُوصِيَ إذَا عَيَّنَ مَوْضِعَ الْإِحْرَامِ » (al-Dasūqī) : s'il l'a fixé, personne ne discute." },
      { q: "Mise en situation : Sosthène, qui vit à Médine, part pour un défunt égyptien. Le contrat a été signé en Égypte et ne dit rien du lieu. Que fait-il ?", choix: ["Il commence à ʿArafa", "Il suit le lieu des Médinois", "Il annule tout", "Il suit le lieu des Égyptiens"], bonne: 3, explication: "Ici, tous les avis se rejoignent : le pays du défunt est aussi celui du contrat. « مِيقَاتِ الْمَيِّتِ » (Khalīl)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "549" },
    alertes: [
      "Texte de Mawāhib (569/1099) : « فِي الْعَقْدِ بَرِيدٌ », « dans le contrat, une étape » ; lire « يُرِيدُ », « il veut dire » : c'est le verbe qui introduit l'explication (n° 2052).",
      "Texte de Mawāhib (569/1099) : « إلَى نَفْسِ الْمَيِّتِ », « vers le défunt lui-même » ; lire « الْمِيقَاتِ », « le lieu fixé lui-même », comme quelques lignes plus haut (n° 2053).",
      "Al-Dasūqī présente ici Ashhab comme celui qui retient le pays du contrat ; al-Ḥaṭṭāb, d'après al-Lakhmī, lui fait dire : le lieu où le testament a été fait. La fiche suit al-Ḥaṭṭāb.",
      "Les lieux fixés seront étudiés dans la suite du livre. Le titre de cette fiche a été corrigé dans le plan : il parlait d'un lieu « de départ ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 12 (Shamela 21604, page 562) ; témoins : al-Kharashī et al-ʿAdawī (91/644) ; al-Mawwāq (21611/1100) ; ʿUlaysh (21614/725)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-05",
    kitab: "haj", bab: "01", fasl: "03", ordre: 5,
    titre: "Si l'envoyé meurt en route, on paie la part du trajet déjà faite",
    titre_ar: "وَلَهُ بِالْحِسَابِ إنْ مَاتَ وَلَوْ بِمَكَّةَ",
    objectif: "Savoir ce qui est dû si l'envoyé meurt avant la fin.",
    matn: "وَلَهُ بِالْحِسَابِ إنْ مَاتَ وَلَوْ بِمَكَّةَ",
    regle_pratique: "L'envoyé meurt en route, même à La Mecque ? On paie la part du travail déjà faite. Pour la calculer, on regarde la longueur du trajet, mais aussi sa difficulté et ses dangers.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "S'il avait déjà tout reçu, ses héritiers rendent le reste, pris sur ce qu'il laisse."
    },
    explication: "Personne n'aime prévoir ce cas, et c'est pourquoi il faut le prévoir. L'homme avait accepté mille pièces pour tout le voyage. Il meurt à mi-chemin. Lui doit-on la moitié ? Pas forcément. On demande à ceux qui connaissent la route : combien coûterait le voyage entier ? Dix. Et depuis l'endroit où il est mort ? Huit. Il a donc fait deux parts sur dix, soit un cinquième : c'est ce qui revient à ses enfants. Un quart de route difficile peut valoir la moitié du prix. Tout cela se fait avec délicatesse : il y a deux familles en deuil dans cette histoire.",
    aqwal: [
      { auteur: "Avis répandu (par al-Ḥaṭṭāb)", avis: "On compte la part faite, même s'il est mort à La Mecque.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "S'il est mort après être entré à La Mecque, tout le prix est dû. Khalīl juge cet avis faible.", statut: "qawl" },
      { auteur: "Ibn Zarb et d'autres (al-Moutaytiyya, par al-Ḥaṭṭāb)", avis: "Dans une forme de ce contrat, tout serait à rendre. Ibn al-Hindī le leur reproche : sa peine serait perdue.", statut: "qawl" }
    ],
    muatamad: "Confirmé : il reçoit sa part « بِحَسَبِ صُعُوبَةِ الْمَسَافَةِ وَسُهُولَتِهَا وَأَمْنِهَا وَخَوْفِهَا », selon que la route est dure ou facile, sûre ou dangereuse (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Si le contrat ne visait pas une personne précise, un héritier peut finir à sa place ; sinon, on prend dans ses biens de quoi payer un autre pèlerin.",
      "Si l'on remboursait les frais, on lui doit ce qu'il a dépensé. Si l'on avait promis une récompense à la fin, rien n'est dû."
    ],
    divergences: [
      "Al-Dardīr applique ce calcul aux deux formes de prix fixé. Al-Dasūqī le corrige : il ne vaut que si une personne précise était engagée."
    ],
    exemple: "La veuve ouvre la porte avant même qu'il sonne. « Vous venez pour l'argent », dit-elle. Donatien ôte sa casquette. « Je viens pour vous. L'argent, on verra. » Il sort une feuille pliée. « Il avait fait le plus dur, vous savez. La montagne. » Il pose le doigt sur un chiffre. « Ça, c'est à lui. Donc à vous. »",
    erreurs_frequentes: [
      "Diviser la somme selon les kilomètres, sans regarder la difficulté.",
      "Réclamer brutalement l'argent à une famille en deuil."
    ],
    termes: [
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." },
      { ar: "أُجْرَة", translit: "oujra", def: "Salaire, rémunération d'un travail fixée par un contrat de louage." },
      { ar: "تَرِكَة", translit: "tarika", def: "Ensemble des biens laissés par un mort." },
      { ar: "وَارِث", translit: "wârith", def: "Héritier : celui à qui revient une part des biens du défunt." }
    ],
    quiz: [
      { q: "L'envoyé, engagé à prix fixé, meurt en chemin. Que doit-on à sa famille ?", choix: ["La part du travail faite", "Le double", "Tout le prix", "Rien"], bonne: 0, explication: "« وَلَهُ بِالْحِسَابِ إنْ مَاتَ » (Khalīl)." },
      { q: "Comment mesure-t-on cette part ?", choix: ["Par le poids de ses bagages", "Par l'âge de l'envoyé", "Par la distance, la difficulté et le danger", "Par le nombre de jours, et rien d'autre"], bonne: 2, explication: "« لَا بِمُجَرَّدِ قَطْعِ الْمَسَافَةِ » (al-Ḥaṭṭāb) : la distance seule ne suffit pas." },
      { q: "Mise en situation : un envoyé engagé pour 1 000 pièces meurt en route. Le voyage entier vaut 10, le reste du voyage vaut 8. Combien revient à sa famille ?", choix: ["800 pièces", "200 pièces", "500 pièces", "1 000 pièces"], bonne: 1, explication: "C'est l'exemple d'al-Ḥaṭṭāb : « فَيَرُدُّ أَرْبَعَةَ أَخْمَاسِ الْأُجْرَةِ ». On rend quatre cinquièmes, soit 800 ; un cinquième reste dû, soit 200." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "549–550" },
    alertes: [
      "La somme de mille pièces est un choix de la fiche ; les proportions (dix et huit) sont celles des textes.",
      "Aujourd'hui, le droit du travail et les assurances règlent aussi ces situations : on s'y renseigne.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 12 (Shamela 21604, page 562) ; témoins : al-Kharashī et al-ʿAdawī (91/644) ; al-Mawwāq (21611/1100–1102) ; ʿUlaysh (21614/725–726)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-06",
    kitab: "haj", bab: "01", fasl: "03", ordre: 6,
    titre: "De même s'il est bloqué ; il peut aussi attendre l'année suivante",
    titre_ar: "أَوْ صُدَّ وَالْبَقَاءُ لِقَابِلٍ",
    objectif: "Savoir ce qui se passe si l'envoyé est bloqué en route.",
    matn: "أَوْ صُدَّ وَالْبَقَاءُ لِقَابِلٍ",
    regle_pratique: "L'envoyé est arrêté par la maladie ou par un danger ? On lui paie aussi la part déjà faite. Il peut également garder le contrat et partir l'année suivante. Si l'année était fixée, il faut que les deux soient d'accord.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Si l'un des deux préfère mettre fin au contrat, quand l'année était fixée, on y met fin."
    },
    explication: "Une frontière qui ferme, une jambe cassée, et tout s'arrête. Deux portes restent ouvertes. La première : on refait les comptes, comme pour celui qui est mort, et chacun reprend sa route. La seconde : on attend l'année prochaine. Qui décide ? Cela dépend de ce qui était écrit. Si aucune année n'était fixée, l'envoyé choisit, quand l'attente lui serait pénible ; si elle ne l'est pas, il attend et il part. Si l'année était fixée, on ne peut attendre qu'ensemble. Des savants tardifs refusaient cette attente, pour une raison technique : on échangerait une dette contre une autre. Ibn Abī Zayd l'a permise : personne n'avait cherché cela.",
    aqwal: [
      { auteur: "Ibn Abī Zayd (par al-Ḥaṭṭāb)", avis: "Attendre l'année suivante est permis, même si l'année était fixée, car personne ne l'avait calculé.", statut: "rajih" },
      { auteur: "Des savants tardifs (par al-Ḥaṭṭāb)", avis: "C'est interdit quand l'année était fixée : ce serait changer une dette en une autre dette.", statut: "qawl" },
      { auteur: "Ibn Rāshid (par al-Ḥaṭṭāb)", avis: "Si l'année n'était pas fixée et que l'attente n'est pas pénible, le contrat continue ; si elle est pénible, l'envoyé choisit.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : si l'année était fixée et qu'ils veulent continuer, « فَإِنْ تَرَاضَيَا عَلَى الْبَقَاءِ كَانَ لَهُمَا ذَلِكَ », s'ils sont d'accord, ils le peuvent (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb comprend que Khalīl suit l'avis qui permet d'attendre : « وَعَلَيْهِ مَشَى الْمُؤَلِّفُ ».",
    tanbihat: [
      "Avec des frais remboursés, l'envoyé bloqué est aussi remboursé de son retour.",
      "Celui qui aurait dû finir et qui a mal compté les jours est traité comme celui qui a été bloqué (al-Kharashī)."
    ],
    divergences: [
      "Avec des frais remboursés, peut-on aussi attendre ? Al-ʿAdawī dit non. Al-Bannānī (par al-Dasūqī) dit oui, d'après Khalīl lui-même."
    ],
    exemple: "« Plâtre jusqu'en août », annonce Wandrille au téléphone, le pied sur un coussin. Au bout du fil, un silence, puis un soupir. « Papa attendra bien un an de plus. Il a toujours été en retard. » Wandrille rit, puis grimace. « On écrit quelque chose, quand même ? » « On écrit. Et tu ne montes plus sur ce toit. »",
    erreurs_frequentes: [
      "Décider seul de repousser d'un an, quand l'année était convenue.",
      "Garder tout l'argent alors que le voyage s'est arrêté en chemin."
    ],
    termes: [
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." },
      { ar: "أُجْرَة", translit: "oujra", def: "Salaire, rémunération d'un travail fixée par un contrat de louage." },
      { ar: "إِجَارَةُ الضَّمَانِ", translit: "ijâratou ḍ-ḍamân", def: "Contrat à prix fixé pour envoyer un pèlerin : la somme est à lui, et il doit aller au bout." }
    ],
    quiz: [
      { q: "Un envoyé, engagé à prix fixé, est arrêté par la maladie et met fin au contrat. Que lui doit-on ?", choix: ["Le prix entier", "Un autre voyage", "La part déjà faite", "Rien"], bonne: 2, explication: "« وَكَذَلِكَ يَكُونُ لِلْأَجِيرِ بِحِسَابِ مَا سَارَ إذَا صُدَّ » (al-Ḥaṭṭāb)." },
      { q: "L'année était fixée dans le contrat. À quelle condition peut-on attendre la suivante ?", choix: ["Si les deux sont d'accord", "Jamais, d'après Khalīl", "Si l'envoyé le veut, seul", "Si la famille le veut, seule"], bonne: 0, explication: "« لَمْ يَكُنْ لَهُ الْبَقَاءُ إلَّا بِاتِّفَاقِ الْأَجِيرِ وَالْمُؤَجِّرِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le contrat de Ghislaine portait sur cette année précise. Elle est bloquée, et propose de partir l'an prochain. La famille du défunt préfère arrêter. Qui a le dernier mot ?", choix: ["Le premier qui a appelé", "Ghislaine : elle partira", "L'agence de voyage", "La famille : on arrête et on compte"], bonne: 3, explication: "« فَالْقَوْلُ لِمَنْ طَلَبَ الْفَسْخَ مِنْهُمَا » (al-Dardīr) : on suit celui qui demande la fin du contrat." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "550–551" },
    alertes: [
      "Texte de ʿUlaysh (21614/726) : « وَصَدَفِيَّةٍ بِمَرَضٍ », deux mots collés par erreur ; lire « وَصُدَّ فِيهِ », « et il y est arrêté » (al-Dasūqī) (n° 2054).",
      "Les visas refusés et les vols annulés ne sont pas dans ces textes : on relit le contrat, les assurances et la loi. Ce que fait le pèlerin bloqué après être entré en état de pèlerinage sera vu plus loin dans le livre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 12 (Shamela 21604, page 562) ; témoins : al-Kharashī et al-ʿAdawī (91/644) ; al-Mawwāq (21611/1101–1104) ; ʿUlaysh (21614/726–727)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-07",
    kitab: "haj", bab: "01", fasl: "03", ordre: 7,
    titre: "On engage alors quelqu'un d'autre, à partir du lieu où il s'est arrêté",
    titre_ar: "وَاسْتُؤْجِرَ مِنْ الِانْتِهَاءِ",
    objectif: "Savoir comment remplacer un envoyé qui n'est pas allé au bout.",
    matn: "وَاسْتُؤْجِرَ مِنْ الِانْتِهَاءِ",
    regle_pratique: "L'envoyé est mort, ou il s'est arrêté ? On engage quelqu'un d'autre à partir de l'endroit atteint, sans repayer le début du trajet. Mais ce second pèlerin fait un pèlerinage entier : il ne finit pas celui du premier.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si l'année était fixée et qu'il est trop tard, on n'engage personne : on récupère la part non faite."
    },
    explication: "Le premier voyageur s'est arrêté à Médine. Faut-il en faire partir un autre du pays du défunt ? Non : le trajet jusqu'à Médine a été fait, et payé. On cherche donc quelqu'un à Médine. Voilà pour la route. Pour le pèlerinage lui-même, c'est l'inverse : on ne le coupe pas en morceaux. Le premier avait déjà tourné autour de la Kaʿba ? Il ne lui restait qu'un seul geste ? Peu importe. Le second reprend depuis le début : l'entrée en état de pèlerinage, ʿArafa, tout. Un trajet se partage. Un acte d'adoration, non.",
    aqwal: [
      { auteur: "Al-Qābisī (par al-Mawwāq)", avis: "On engage un remplaçant à partir du lieu où le premier est mort, ou a été arrêté.", statut: "non_precise" },
      { auteur: "Khalīl (al-Manāsik, par al-Mawwāq)", avis: "Oui, si c'est possible, car le premier a déjà représenté le défunt jusque-là.", statut: "non_precise" },
      { auteur: "Le commentaire de la ʿOumda (par al-Ḥaṭṭāb)", avis: "Si l'on ne trouve personne, ou si l'argent ne suffit pas, il revient aux héritiers.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : on reprend « مِنْ الِانْتِهَاءِ فِي الْمَسَافَةِ لَا الْعَمَلِ », au point atteint sur la route, et non dans les gestes du pèlerinage (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Cela concerne le prix fixé comme le remboursement des frais (al-Dardīr)."
    ],
    divergences: [
      "Un commentateur cité par al-Kharashī disait que le second termine le travail du premier. Al-Kharashī rejette cette lecture.",
      "Al-ʿAdawī ajoute : si le premier a dépassé le lieu fixé pour entrer en état de pèlerinage, le second doit quand même commencer à ce lieu."
    ],
    exemple: "« Il était arrivé jusqu'à Médine », résume Calixte. « On a trouvé un étudiant, sur place, sérieux. » Sa tante plisse les yeux. « Et il fera juste la fin ? » « Non, tante. La route, on la partage. Le pèlerinage, il le fait en entier. » Elle réfléchit, puis approuve. « Comme une soupe. On ne finit pas celle d'un autre. »",
    erreurs_frequentes: [
      "Repayer un voyage complet depuis le pays du défunt, sans raison.",
      "Croire que deux personnes peuvent se partager les gestes d'un seul pèlerinage."
    ],
    termes: [
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." },
      { ar: "مِيقَات", translit: "mîqât", def: "Lieu, ou moment, fixé pour entrer en état de pèlerinage." },
      { ar: "تَرِكَة", translit: "tarika", def: "Ensemble des biens laissés par un mort." }
    ],
    quiz: [
      { q: "Le premier envoyé est mort à mi-chemin. D'où part son remplaçant ?", choix: ["Du pays du défunt, forcément", "Du lieu atteint par le premier", "De la ville du remplaçant, aux frais de la famille", "De ʿArafa"], bonne: 1, explication: "« مِنْ الْمَوْضِعِ الَّذِي وَصَلَ إلَيْهِ الْأَجِيرُ الْأَوَّلُ » (al-Ḥaṭṭāb)." },
      { q: "Le premier avait déjà fait une partie des gestes du pèlerinage. Que fait le second ?", choix: ["Il recommence le pèlerinage en entier", "Il fait seulement ce qui manque", "Il prie à sa place", "Il fait la moitié"], bonne: 0, explication: "« فَيَبْتَدِئُ الثَّانِي الْعَمَلَ وَلَا يُكْمِلُ عَلَى مَا سَبَقَ » (al-Dardīr)." },
      { q: "Mise en situation : le contrat portait sur cette année seulement. L'envoyé est mort après la journée de ʿArafa, et il est trop tard pour recommencer cette année. Que fait la famille du défunt ?", choix: ["Elle engage quelqu'un pour finir les gestes", "Elle repaie tout le voyage", "Elle récupère la part non faite", "Elle garde le contrat ouvert dix ans"], bonne: 2, explication: "« وَإِلَّا فَلَا اسْتِئْجَارَ وَتَعَيَّنَ فَسْخُ إجَارَةِ الْأَوَّلِ فِيمَا بَقِيَ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "551–552" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 12 (Shamela 21604, page 562) ; témoins : al-Kharashī et al-ʿAdawī (91/644) ; al-Mawwāq (21611/1104) ; ʿUlaysh (21614/727)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-356 */
  /* Unité 357 — haj-01-03-08 à -14b : l'année du contrat, la récompense à la fin, les frais payés */
  {
    id: "haj-01-03-08",
    kitab: "haj", bab: "01", fasl: "03", ordre: 8,
    titre: "On ne peut pas lui imposer de payer lui-même la bête à sacrifier",
    titre_ar: "وَلَا يَجُوزُ اشْتِرَاطٌ كَهَدْيِ تَمَتُّعٍ عَلَيْهِ",
    objectif: "Savoir qui paie la bête à sacrifier, dans un contrat à prix fixé.",
    matn: "وَلَا يَجُوزُ اشْتِرَاطٌ كَهَدْيِ تَمَتُّعٍ عَلَيْهِ",
    regle_pratique: "Le client a accepté une façon de faire le pèlerinage qui demande un sacrifice ? C'est lui qui paie la bête. Il ne peut pas la mettre à la charge de l'envoyé, sauf si elle est décrite avec précision dans le contrat.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "La condition est interdite, parce qu'elle rend le salaire flou."
    },
    explication: "Certaines façons de faire le pèlerinage obligent à sacrifier une bête. Qui la paie, si le client les a acceptées ? Le client. Peut-il écrire dans le contrat : « La bête est pour toi » ? Non, car on ne sait plus combien gagne l'envoyé. Mille pièces, moins une bête : mais laquelle ? Une petite, une grande, à quel prix ? Le salaire devient une devinette. Si tout est écrit, l'animal, son âge, la date, alors la devinette disparaît, et c'est permis. Dernier cas : l'envoyé choisit cette façon de faire sans permission. Là, la bête est pour lui.",
    aqwal: [
      { auteur: "Sanad (at-Tirāz, par al-Ḥaṭṭāb)", avis: "Avec la permission du client, la bête est à sa charge. Sans permission, elle est à la charge de l'envoyé.", statut: "non_precise" },
      { auteur: "Avis répandu (par al-Ḥaṭṭāb)", avis: "Si la bête et la date sont précisées, on peut l'inclure : une vente et un travail peuvent tenir dans un seul contrat.", statut: "mashhur" },
      { auteur: "Bahrām (par al-Ḥaṭṭāb)", avis: "L'interdiction vaudrait aussi pour les autres compensations, comme celle de la chasse.", statut: "qawl" }
    ],
    muatamad: "Confirmé : l'interdiction vient « لِلْجَهْلِ بِثَمَنِ الْهَدْيِ », de ce que l'on ignore le prix de la bête ; si elle est bien décrite, c'est permis (al-Dardīr).",
    tarjih_hattab: "La phrase ne parle que de la bête due pour une façon de faire que le client a permise. Les autres compensations sont à la charge de l'envoyé, qu'on l'ait écrit ou non.",
    tanbihat: [
      "Avec un prix fixé, l'envoyé paie de sa poche ce que ses erreurs entraînent, même s'il ne l'a pas fait exprès (al-Moudawwana).",
      "Un manquement réparé par un sacrifice n'empêche pas le pèlerinage de compter pour le défunt."
    ],
    divergences: [
      "Al-Kharashī propose aussi le sens inverse : l'envoyé ne peut pas faire payer ses fautes par le client. Al-Ḥaṭṭāb trouve cette lecture éloignée du texte."
    ],
    exemple: "« Et la bête, elle est pour toi », ajoute Ferdinand en bas de la page. Yolande retient son stylo. « Quelle bête ? » « Eh bien... une bête. » « Un mouton ? Un chameau ? » Il hésite. « On verra sur place. » Elle repousse la feuille en souriant. « Un chameau, Ferdinand, ça ne se voit pas sur place. Ça se compte avant. »",
    erreurs_frequentes: [
      "Glisser dans un contrat une dépense dont personne ne connaît le prix.",
      "Choisir, sans prévenir le client, une façon de faire qui coûte une bête."
    ],
    termes: [
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "غَرَر", translit: "gharar", def: "Flou, risque : ce qu'un contrat laisse inconnu, au point que l'un des deux peut y perdre." },
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." }
    ],
    quiz: [
      { q: "Le client a permis une façon de faire qui demande un sacrifice. Qui paie la bête ?", choix: ["Le client", "Personne", "Les autres pèlerins", "L'envoyé"], bonne: 0, explication: "« فَإِنَّ الْهَدْيَ عَلَى الْمُسْتَأْجِرِ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Pourquoi ne peut-on pas la mettre à la charge de l'envoyé ?", choix: ["Le voyage est trop long", "Il n'a pas de couteau", "Il n'aime pas la viande", "On ne connaît pas son prix"], bonne: 3, explication: "« لِأَنَّهُ فِي حُكْمِ مَبِيعٍ مَجْهُولٍ صِفَتُهُ » (al-Ḥaṭṭāb) : c'est comme une vente dont l'objet est inconnu." },
      { q: "Mise en situation : le contrat de Théodule est à prix fixé. Sans rien demander, il choisit une façon de faire le pèlerinage qui impose un sacrifice. Qui paie ?", choix: ["La famille du défunt", "Théodule", "Le notaire", "Moitié-moitié"], bonne: 1, explication: "« فَإِنْ فَعَلَ ذَلِكَ بِغَيْرِ إذْنِهِ فَهُوَ عَلَى الْأَجِيرِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "552–553" },
    alertes: [
      "Texte d'al-Mawwāq : « اشْتِرَاطُ كَهَدْيِ » ; la fiche suit « اشْتِرَاطٌ كَهَدْيِ » (« ص » de Mawāhib, al-Dardīr, ʿUlaysh) ; même sens (n° 1975).",
      "Texte d'al-Kharashī (91/645) : « بَلْ الْهَدْيُ فِي ذَلِكَ عَلَى الْمُسْتَأْجَرِ », « à la charge de celui qui est engagé » ; lire « الْمُسْتَأْجِرِ », « de celui qui engage » (al-Ḥaṭṭāb, d'après la même source) (n° 2055). Une voyelle, et le sens s'inverse.",
      "Les différentes façons de faire le pèlerinage seront étudiées dans la suite du livre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 12–13 (Shamela 21604, pages 562–563) ; témoins : al-Kharashī et al-ʿAdawī (91/644–645) ; al-Mawwāq (21611/1104) ; ʿUlaysh (21614/727)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-09",
    kitab: "haj", bab: "01", fasl: "03", ordre: 9,
    titre: "Le contrat est valable sans préciser l'année : c'est alors la première",
    titre_ar: "وَصَحَّ إنْ لَمْ يُعَيِّنْ الْعَامَ وَتَعَيَّنَ الْأَوَّلُ",
    objectif: "Savoir quand partir, si le contrat ne dit pas l'année.",
    matn: "وَصَحَّ إنْ لَمْ يُعَيِّنْ الْعَامَ وَتَعَيَّنَ الْأَوَّلُ",
    regle_pratique: "Le contrat est valable même si l'on a oublié d'écrire l'année. L'envoyé part alors dès la première année où il le peut. S'il la laisse passer, il reste tenu de partir ensuite.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "S'il a retardé exprès, il commet une faute ; le contrat continue, et il part après."
    },
    explication: "On a tout écrit : le nom, le prix, le lieu. Tout, sauf la date. Le contrat est-il nul ? Non. Quand tu appelles un plombier sans fixer de jour, tu ne veux pas dire « dans dix ans ». Tu veux dire : dès que possible. C'est pareil ici. L'envoyé doit partir au premier pèlerinage qu'il peut faire. Et s'il le manque ? Le contrat ne tombe pas : il partira après. Mais s'il a traîné volontairement, il est en faute envers celui qui attendait.",
    aqwal: [
      { auteur: "Avis répandu (par al-Kharashī)", avis: "Le contrat est valable, et la première année s'impose.", statut: "mashhur" },
      { auteur: "Khalīl (at-Tawdīh, par al-Ḥaṭṭāb)", avis: "C'est l'avis le plus clair, comme dans les autres contrats : on retient le moment le plus proche.", statut: "non_precise" },
      { auteur: "Ibn al-ʿAṭṭār (par al-Ḥaṭṭāb)", avis: "Sans année, le contrat ne vaut rien. Ibn Rushd répond : c'est une erreur.", statut: "qawl" }
    ],
    muatamad: "Confirmé : l'année qui s'impose est la première, « فَإِنْ لَمْ يَفْعَلْ فِيهِ أَثِمَ وَلَزِمَهُ فِيمَا بَعْدَهُ » : s'il ne part pas, il est en faute, et il reste tenu de partir ensuite (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Si l'envoyé rate la première année, bloqué par un ennemi ou parce qu'il a mal compté les jours, il refait le pèlerinage l'année suivante (Ibn Rushd)."
    ],
    divergences: [
      "Al-Dasūqī précise : la faute suppose un retard volontaire. Et cette année n'a pas la force d'une année écrite : si elle passe, le contrat ne tombe pas."
    ],
    exemple: "« Tu n'as pas mis la date », remarque Honorine en relisant le contrat de son frère. « Ah. Donc je pars quand je veux ? » Il a déjà l'air soulagé. « Donc tu pars au prochain. » Le soulagement s'en va. « Et si j'avais voulu attendre ? » « Il fallait l'écrire. » Elle lui rend la feuille. « Ta valise est au grenier. »",
    erreurs_frequentes: [
      "Croire qu'un contrat sans date laisse tout le temps que l'on veut.",
      "Croire que le contrat tombe de lui-même, parce que la première année est passée."
    ],
    termes: [
      { ar: "إِجَارَة", translit: "ijâra", def: "Louage de services : contrat par lequel on engage quelqu'un pour un travail contre un salaire." },
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." },
      { ar: "غَرَر", translit: "gharar", def: "Flou, risque : ce qu'un contrat laisse inconnu, au point que l'un des deux peut y perdre." }
    ],
    quiz: [
      { q: "Le contrat ne dit pas l'année. Est-il valable ?", choix: ["Oui, mais pour dix ans", "Seulement si un juge le signe", "Oui", "Non"], bonne: 2, explication: "« وَصَحَّ إنْ لَمْ يُعَيِّنْ الْعَامَ » (Khalīl)." },
      { q: "Quand l'envoyé doit-il partir ?", choix: ["Dans sept ans", "La dernière année de sa vie", "Quand on le lui rappelle", "La première année possible"], bonne: 3, explication: "« أَنْ يَحُجَّ فِي أَوَّلِ عَامٍ يُمْكِنُهُ الْحَجُّ فِيهِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le contrat d'Aristide ne dit pas l'année. Il a raté le premier pèlerinage, parce qu'il avait la flemme. Où en est-il ?", choix: ["Il est en faute, et doit partir ensuite", "Il garde l'argent en dédommagement", "Il est libre, le contrat est fini", "Il doit en trouver deux autres"], bonne: 0, explication: "« أَثِمَ وَلَزِمَهُ فِيمَا بَعْدَهُ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "553" },
    alertes: [
      "« ص » de Mawāhib : « وَصَحَّتْ … وَيُعَيَّنُ » ; la fiche suit « وَصَحَّ … وَتَعَيَّنَ » (al-Dardīr et les témoins) ; même sens (n° 1976).",
      "Texte d'al-Kharashī (91/645) : « وَصَحَّ أَنْ يُعَيِّنَ الْعَامَ », « il est valable de préciser l'année » ; lire « إنْ لَمْ يُعَيِّنْ », « même sans la préciser », comme sur la même page (n° 2056). Le sens s'inverse.",
      "Al-Dasūqī attribue l'avis contraire à Ibn al-Qaṣṣār ; al-Ḥaṭṭāb, al-ʿAdawī et ʿUlaysh, à Ibn al-ʿAṭṭār. La fiche suit ces derniers.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 13 (Shamela 21604, page 563) ; témoins : al-Kharashī et al-ʿAdawī (91/645) ; al-Mawwāq (21611/1104–1105) ; ʿUlaysh (21614/727)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-10",
    kitab: "haj", bab: "01", fasl: "03", ordre: 10,
    titre: "Mais il vaut mieux préciser l'année",
    titre_ar: "وَعَلَى عَامٍ مُطْلَقٍ",
    objectif: "Choisir entre une année précise et « l'année que tu veux ».",
    matn: "وَعَلَى عَامٍ مُطْلَقٍ",
    regle_pratique: "On peut dire à l'envoyé : « Pars l'année que tu veux. » Le contrat est valable. Mais il est plus prudent de fixer une année : d'ici là, il peut mourir, ou l'argent disparaître.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Le contrat reste valable si l'on a laissé le choix de l'année."
    },
    explication: "Trois contrats se ressemblent. « Pars cette année-ci » : la date est fixée. « Pars pour mon père », sans rien ajouter : c'est la première année possible, comme dans la fiche précédente. « Pars quand tu veux » : c'est lui qui choisit. Ce troisième contrat est permis. Est-il sage ? Imagine : tu as payé, et l'homme attend. Une année, deux années. Il tombe malade, il dépense tout, il meurt sans rien laisser. Et ton père n'a toujours pas eu son pèlerinage. Voilà pourquoi al-Dardīr préfère une date.",
    aqwal: [
      { auteur: "Al-Bisātī (par al-Ḥaṭṭāb)", avis: "Khalīl veut dire : on peut engager quelqu'un pour l'année de son choix.", statut: "non_precise" },
      { auteur: "Bahrām (par al-Ḥaṭṭāb)", avis: "Khalīl veut dire : une année fixée vaut mieux qu'une année laissée libre.", statut: "non_precise" },
      { auteur: "Un récit d'Abou Mouhammad (par al-Mawwāq)", avis: "Sans date de départ, le contrat n'est pas permis, sauf si l'on exige qu'il se mette en route.", statut: "qawl" }
    ],
    muatamad: "Confirmé pour la prudence : fixer l'année est « أَحْوَطُ مِنْ الْمُطْلَقِ », plus sûr (al-Dardīr). Al-Dasūqī confirme aussi que laisser le choix est valable.",
    tarjih_hattab: "Al-Ḥaṭṭāb lit la phrase comme al-Bisātī, « فِي أَيِّ عَامٍ شَاءَ », l'année qu'il veut. L'autre lecture lui paraît éloignée du texte.",
    tanbihat: [],
    divergences: [
      "Al-Dardīr suit la lecture de Bahrām, qui a donné le titre de cette fiche. Al-Dasūqī penche pour celle d'al-Ḥaṭṭāb. Les deux règles se complètent."
    ],
    exemple: "« Quand tu veux, prends ton temps ! » Barnabé avait dit cela il y a quatre ans, dans un élan de générosité. Aujourd'hui, il regarde passer, sous sa fenêtre, l'envoyé de sa famille, au volant d'une voiture neuve. « Il a l'air en forme », commente sa mère. « Très », dit Barnabé. Il reprend le contrat. « Trop. »",
    erreurs_frequentes: [
      "Dire « quand tu veux », puis reprocher à l'autre de ne pas être parti.",
      "Payer longtemps à l'avance, sans fixer de date ni demander de nouvelles."
    ],
    termes: [
      { ar: "إِجَارَة", translit: "ijâra", def: "Louage de services : contrat par lequel on engage quelqu'un pour un travail contre un salaire." },
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." },
      { ar: "تَرِكَة", translit: "tarika", def: "Ensemble des biens laissés par un mort." }
    ],
    quiz: [
      { q: "On a dit à l'envoyé : « Pars l'année que tu veux. » Le contrat est-il valable ?", choix: ["Seulement s'il est jeune", "Oui", "Seulement s'il habite La Mecque", "Non"], bonne: 1, explication: "« أَنْ يَحُجَّ عَنْهُ حَجَّةً فِي أَيِّ عَامٍ شَاءَ » (al-Ḥaṭṭāb) : c'est valable." },
      { q: "Pourquoi vaut-il mieux fixer l'année ?", choix: ["Pour choisir la météo", "C'est une obligation absolue", "Les billets sont moins chers", "Il peut mourir, et l'argent se perdre"], bonne: 3, explication: "« لِاحْتِمَالِ مَوْتِ الْأَجِيرِ وَنَفَادِ الْمَالِ مِنْ يَدِهِ » (al-Dardīr)." },
      { q: "Mise en situation : Léopoldine engage un envoyé pour sa grand-mère défunte. Elle veut mettre toutes les chances de son côté. Qu'écrit-elle ?", choix: ["« Un jour, peut-être »", "L'année du départ", "« Quand tu veux »", "« Après tes vacances »"], bonne: 1, explication: "« وَفُضِّلَ عَامٌ مُعَيَّنٌ عَلَى عَامٍ مُطْلَقٍ » (al-Dasūqī, qui explique al-Dardīr) : une année fixée est plus prudente." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "553" },
    alertes: [
      "Texte de Mawāhib (569/1103) : « عَلَى عِزَّاوِيٍّ », mot sans sens ici ; lire « عَلَى غَزْوٍ », « sur une expédition » : ce sont les mots de Khalīl auxquels Bahrām rattache la phrase (al-ʿAdawī) (n° 2057).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 13 (Shamela 21604, page 563) ; témoins : al-Kharashī et al-ʿAdawī (91/645) ; al-Mawwāq (21611/1105) ; ʿUlaysh (21614/727–728)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-11",
    kitab: "haj", bab: "01", fasl: "03", ordre: 11,
    titre: "Et mieux vaut ce contrat qu'une récompense payée seulement à la fin",
    titre_ar: "وَعَلَى الْجِعَالَةِ",
    objectif: "Comprendre la récompense payée seulement à la fin.",
    matn: "وَعَلَى الْجِعَالَةِ",
    regle_pratique: "On peut aussi promettre une récompense : « Si tu fais ce pèlerinage, tu auras telle somme. » S'il ne va pas au bout, il n'a rien. C'est permis, mais un vrai contrat est plus sûr, car celui-là n'oblige pas l'autre à partir.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Si le pèlerinage n'est pas achevé, rien n'est dû."
    },
    explication: "Tu connais les affiches « Chat perdu, récompense » ? Personne n'est obligé de chercher le chat. Celui qui le rapporte est payé ; les autres, non. Ici, c'est pareil. Avantage : tu ne paies qu'à la fin, tu ne risques donc pas ton argent. Inconvénient : l'homme peut changer d'avis, et tu ne peux rien lui reprocher. Il n'avait rien promis. Avec un contrat, il est tenu. À toi de voir ce qui t'inquiète le plus : perdre l'argent, ou perdre l'année.",
    aqwal: [
      { auteur: "Al-Moutaytiyya (par al-Ḥaṭṭāb)", avis: "On ne peut pas exiger que la récompense soit payée d'avance ; la donner d'avance de soi-même est permis.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "On parle de récompense quand le paiement dépend de l'achèvement.", statut: "non_precise" },
      { auteur: "Al-Bannānī (par al-Dasūqī)", avis: "La récompense est au contraire plus sûre, puisque l'on paie après. Khalīl veut seulement dire qu'elle est valable.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : le contrat est « أَحْوَطُ », plus sûr, et non plus méritoire (al-Dardīr). Al-Dasūqī nuance : il est plus sûr parce qu'il engage ; la récompense protège mieux l'argent.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Deux lectures : « mieux vaut un contrat qu'une récompense » (al-Dardīr) ; « la récompense est valable aussi » (al-Bannānī)."
    ],
    exemple: "« Mille pièces si tu y vas », propose Anatole. « Et si je n'y vas pas ? » « Rien. » Son voisin réfléchit, la main sur le portail. « Et si je dis oui, et que demain j'ai mal au dos ? » « Rien non plus. » Le voisin sourit. « Ça me plaît, comme accord. » Anatole, lui, commence à avoir un doute.",
    erreurs_frequentes: [
      "Exiger d'avance l'argent d'une récompense promise pour la fin.",
      "Croire que l'on peut obliger à partir quelqu'un qui n'a signé aucun contrat."
    ],
    termes: [
      { ar: "جِعَالَة", translit: "jiʿâla", def: "Promesse de payer une somme à celui qui mène un travail au bout ; s'il ne finit pas, il n'a rien." },
      { ar: "إِجَارَة", translit: "ijâra", def: "Louage de services : contrat par lequel on engage quelqu'un pour un travail contre un salaire." },
      { ar: "غَرَر", translit: "gharar", def: "Flou, risque : ce qu'un contrat laisse inconnu, au point que l'un des deux peut y perdre." }
    ],
    quiz: [
      { q: "On a promis une récompense. L'envoyé s'arrête à mi-chemin. Que lui doit-on ?", choix: ["Rien", "La moitié", "Le prix du retour, dans tous les cas", "Tout"], bonne: 0, explication: "« إنْ وَفَّى بِالْحَجِّ كَانَ لَهُ جَمِيعُ مَا دَخَلَ عَلَيْهِ وَإِلَّا فَلَا شَيْءَ لَهُ » (al-Kharashī)." },
      { q: "Quel est le point faible de cette promesse ?", choix: ["Elle est interdite", "Elle oblige à payer d'avance", "Elle n'oblige pas l'autre à partir", "Elle coûte le double"], bonne: 2, explication: "« لِكَوْنِ الْعَقْدِ لَيْسَ بِلَازِمٍ » (al-Dasūqī) : cet accord n'engage pas." },
      { q: "Mise en situation : Rosalie promet une récompense à Zéphyrin s'il fait le pèlerinage pour son oncle défunt. Il exige, comme condition, d'être payé avant de partir. Que dit al-Moutaytiyya ?", choix: ["C'est permis s'il insiste", "C'est permis le vendredi", "C'est obligatoire", "Ce n'est pas permis comme condition"], bonne: 3, explication: "« وَلَا يَجُوزُ دَفْعُ الْجُعْلِ بِشَرْطٍ » (al-Moutaytiyya, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "553" },
    alertes: [
      "Le « ص » de Mawāhib écrit « الْجَعَالَةِ », al-Dardīr « الْجِعَالَةِ » : le même mot, avec une autre voyelle.",
      "Al-Kharashī et ʿUlaysh rappellent ici que ces contrats n'apportent pas de récompense divine particulière à celui qui paie ; ce point sera repris plus loin dans cette partie.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 13 (Shamela 21604, page 563) ; témoins : al-Kharashī et al-ʿAdawī (91/645) ; al-Mawwāq (21611/1105–1106) ; ʿUlaysh (21614/728)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-12",
    kitab: "haj", bab: "01", fasl: "03", ordre: 12,
    titre: "L'envoyé suit ce que l'on a compris de la volonté du défunt",
    titre_ar: "وَحَجَّ عَلَى مَا فُهِمَ",
    objectif: "Savoir comment voyager quand on part pour un défunt.",
    matn: "وَحَجَّ عَلَى مَا فُهِمَ",
    regle_pratique: "L'envoyé voyage comme le défunt l'aurait voulu, d'après ses mots ou les circonstances. Si rien ne l'indique, il prend le même genre de monture que le défunt.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Voyager à pied, quand le défunt voulait un voyage en monture, ne remplit pas la mission, selon al-Dardīr."
    },
    explication: "Le défunt voyageait en litière, à l'abri du soleil. Il a laissé une belle somme. L'envoyé, lui, trouve que ses jambes suffisent, et que la différence irait bien dans sa poche. Est-ce honnête ? Non. Il doit chercher ce que cet homme voulait, et le respecter. Qui décide de ce qu'il voulait ? Pas l'envoyé : il a trop d'intérêt à mal comprendre. On regarde ce que les gens, autour, auraient compris. La question à se poser est simple : s'il me voyait, serait-il content ?",
    aqwal: [
      { auteur: "As-Soulaymāniyya (par al-Lakhmī, chez al-Mawwāq)", avis: "L'envoyé ne devrait prendre que le genre de monture que prenait le défunt.", statut: "non_precise" },
      { auteur: "Même source (par al-Ḥaṭṭāb)", avis: "« Aujourd'hui, l'usage est différent » : chacun fait comme il veut, même à pied.", statut: "non_precise" },
      { auteur: "Al-Laqānī (par al-Dasūqī)", avis: "Ce qui compte est ce que les gens comprennent, et non ce que comprend l'envoyé.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il part « عَلَى مَا فُهِمَ مِنْ حَالِ الْمُوصِي », selon ce que l'on a compris du défunt, et c'est une obligation (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Cette règle vaut pour le prix fixé comme pour le remboursement des frais (al-Dardīr)."
    ],
    divergences: [
      "ʿUlaysh explique pourquoi l'on se méfie de l'avis de l'envoyé : on le soupçonne de vouloir garder l'argent pour lui."
    ],
    exemple: "« Il aurait adoré que j'y aille en stop », assure Ulysse, le pouce déjà levé. Autour de la table, personne ne parle. Sa tante ouvre l'album. Le grand-père en cravate, dans le train. Le grand-père en cravate, à la plage. « En stop », répète-t-elle doucement. Ulysse baisse le pouce. « Je vais regarder les billets. »",
    erreurs_frequentes: [
      "Décider seul de ce que voulait le défunt, quand cela nous arrange.",
      "Garder pour soi l'argent prévu pour un voyage correct."
    ],
    termes: [
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." },
      { ar: "وَصِيَّة", translit: "wasiyya", def: "Testament : ce que l'on demande de faire après sa mort, sur le tiers de ses biens au plus." },
      { ar: "رَاحِلَة", translit: "râḥila", def: "Monture de voyage." }
    ],
    quiz: [
      { q: "Comment l'envoyé doit-il voyager ?", choix: ["Comme on l'a compris du défunt", "Toujours en litière", "Comme cela lui coûte le moins", "Toujours à pied"], bonne: 0, explication: "« وَحَجَّ عَلَى مَا فُهِمَ » (Khalīl)." },
      { q: "Qui juge de ce que voulait le défunt ?", choix: ["L'envoyé, tout seul", "Le vendeur de billets", "Le plus jeune des héritiers", "Les gens, d'après les indices"], bonne: 3, explication: "« وَلَا عِبْرَةَ بِفَهْمِ الْأَجِيرِ الْمُخَالِفِ لِفَهْمِ النَّاسِ » (al-Dasūqī)." },
      { q: "Mise en situation : rien, dans le testament, n'indique comment voyager. Maximilienne part pour un défunt qui se déplaçait toujours à dos de chameau. Que lui conseille al-Dasūqī ?", choix: ["De partir en courant", "De choisir le plus luxueux", "De voyager comme lui", "D'attendre un songe"], bonne: 2, explication: "« فَيَنْبَغِي لَهُ أَنْ لَا يَرْكَبَ إلَّا مَا كَانَ يَرْكَبُهُ الْمُوصِي » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "553–554" },
    alertes: [
      "« ص » de Mawāhib et al-Kharashī : « مَا فَهِمَ », « ce qu'il a compris » ; la fiche suit « مَا فُهِمَ », « ce que l'on a compris » (al-Dardīr, al-Mawwāq, ʿUlaysh) (n° 1977). Le sens change.",
      "Texte de Mawāhib (569/1104) : « إلَى مَا كَانَ الْمَيِّتُ يَرْكَبُ » ; lire « إلَّا مَا », « sauf ce que » (al-Mawwāq, qui cite le même passage) (n° 2058).",
      "Texte de Mawāhib (569/1103) : « لَا يَتَعَيَّنُ », « il n'est pas imposé » ; lire « لَا يَنْبَغِي », « il ne convient pas » (al-Mawwāq) (n° 2059). Le sens change.",
      "Texte de ʿUlaysh (21614/728) : « وَالْعِبْرَةُ يُفْهَمُ غَيْرُ الْأَجِيرِ » ; lire « بِفَهْمِ غَيْرِ الْأَجِيرِ », « on retient ce que comprend un autre que l'envoyé » (al-Dasūqī) (n° 2060).",
      "L'avion n'est évidemment pas dans ces textes : on garde l'idée, un voyage du genre que le défunt aurait choisi.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 13 (Shamela 21604, page 563) ; témoins : al-Kharashī et al-ʿAdawī (91/645) ; al-Mawwāq (21611/1106) ; ʿUlaysh (21614/728)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-12b",
    kitab: "haj", bab: "01", fasl: "03", ordre: 12,
    titre: "S'il utilise l'argent pour payer ses dettes, puis part à pied, il est en faute",
    titre_ar: "وَجَنَى إنْ وَفَّى دَيْنَهُ وَمَشَى",
    objectif: "Savoir que l'argent reçu pour un pèlerinage sert au pèlerinage.",
    matn: "وَجَنَى إنْ وَفَّى دَيْنَهُ وَمَشَى",
    regle_pratique: "L'envoyé paie ses dettes avec l'argent du défunt, puis fait le voyage à pied ? Il est en faute. Cet argent lui était donné pour un pèlerinage digne de ce que voulait le défunt.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Les savants discutent de ce qu'il doit rendre : voir l'explication."
    },
    explication: "L'argent est arrivé le matin. À midi, le créancier était payé. Le soir, il restait une paire de sandales et une longue route. L'homme est parti quand même, à pied, en demandant à manger ici et là. Il a fait le pèlerinage ! Oui, mais il a trahi une confiance. Que se passe-t-il ensuite ? Al-Dardīr : il refait un pèlerinage comme il faut, ou il rend l'argent ; si l'année était fixée, le contrat tombe. Al-Ḥaṭṭāb : avec un prix fixé, on ne lui reprend rien, mais cela s'appelle une trahison.",
    aqwal: [
      { auteur: "As-Soulaymāniyya (par al-Lakhmī, chez al-Ḥaṭṭāb)", avis: "Il ne paie pas ses dettes avec cet argent, pour ensuite demander aux gens : « c'est une trahison ».", statut: "non_precise" },
      { auteur: "ʿAbd al-Bāqī (par al-Dasūqī)", avis: "Si l'année était fixée, on lui reprend l'argent. Sinon, il repart une autre année, ou il le rend.", statut: "non_precise" },
      { auteur: "Al-Bannānī (par al-Dasūqī)", avis: "Il dit ne pas savoir sur quoi ʿAbd al-Bāqī s'appuie pour faire rendre l'argent.", statut: "non_precise" }
    ],
    muatamad: "Confirmé pour la faute : « وَجَنَى الْأَجِيرُ أَيْ أَثِمَ » (al-Dardīr). Pour l'argent à rendre, al-Dardīr et al-Ḥaṭṭāb ne sont pas d'accord.",
    tarjih_hattab: "À prix fixé, « فَالظَّاهِرُ أَنَّهُ لَا يَرْجِعُ عَلَيْهِ بِشَيْءٍ » : on ne lui reprend rien, semble-t-il. Si l'on remboursait ses frais, on lui laisse le prix d'un voyage normal, et l'on reprend le reste.",
    tanbihat: [
      "Al-Ḥaṭṭāb a lu dans sa source « خِيَانَةٌ », une trahison ; Khalīl semble avoir lu « جِنَايَةٌ », un tort causé. Un point sépare les deux mots.",
      "S'il est découvert avant de partir, on lui reprend l'argent (al-Dasūqī)."
    ],
    divergences: [
      "Al-Kharashī propose une lecture où marcher suffit. Al-ʿAdawī la juge faible.",
      "Donner l'argent en aumône, ou s'en servir pour se marier, revient au même que payer ses dettes (ʿUlaysh)."
    ],
    exemple: "Le téléphone de Cyprien vibre : la banque le remercie. Il se sent léger, pour la première fois depuis des mois. Puis il voit, sur la table, l'enveloppe vide où sa voisine avait écrit : « Pour maman. » Il reste debout un long moment. Il finit par sonner chez elle. « J'ai fait une bêtise, dit-il. Je préfère que vous l'appreniez par moi. »",
    erreurs_frequentes: [
      "Se dire « c'est juste un emprunt » avec l'argent d'un autre.",
      "Croire qu'un pèlerinage fait à pied efface l'usage que l'on a fait de l'argent."
    ],
    termes: [
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." },
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." },
      { ar: "سُؤَالُ النَّاسِ", translit: "sou'âlou n-nâs", def: "Demander l'aumône : tendre la main aux gens pour vivre." }
    ],
    quiz: [
      { q: "L'envoyé paie ses dettes avec l'argent, puis part à pied. Que dit-on de lui ?", choix: ["Il a doublé sa récompense", "Il n'a rien à se reprocher", "Il est très malin", "Il est en faute"], bonne: 3, explication: "« وَجَنَى إنْ وَفَّى دَيْنَهُ وَمَشَى » (Khalīl)." },
      { q: "On le découvre avant son départ. Que fait-on, selon al-Dasūqī ?", choix: ["On l'accompagne à pied", "On attend dix ans", "On lui reprend l'argent", "On lui en donne encore"], bonne: 2, explication: "« فَلَا إشْكَالَ أَنَّهُ يَرْجِعُ عَلَيْهِ بِالْمَالِ » (al-Dasūqī)." },
      { q: "Mise en situation : Isidore a reçu une somme pour partir au nom d'un défunt. Un ami lui propose : « Règle tes dettes avec, et fais la route à pied. » Que répond-il ?", choix: ["Oui, si personne ne le voit", "Non : cet argent est pour le voyage", "Bonne idée, on partage", "Oui, mais seulement la moitié"], bonne: 1, explication: "« وَإِنَّمَا أَرَادَ الْمَيِّتُ أَنْ يَحُجَّ عَنْهُ بِمَالِهِ » (as-Soulaymāniyya, par al-Ḥaṭṭāb) : le défunt voulait un pèlerinage fait avec son argent." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "553–554" },
    alertes: [
      "Texte d'al-Dasūqī (21604/563) : « أَنْ يَطَّلِعَ عِلِّيّه » ; lire « عَلَيْهِ », « qu'on le découvre » (ʿUlaysh, même phrase) (n° 2061).",
      "Celui qui a déjà fait cela en parle à la famille et demande conseil à un savant : la fiche ne tranche pas son cas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 13–14 (Shamela 21604, pages 563–564) ; témoins : al-Kharashī et al-ʿAdawī (91/645–646) ; al-Mawwāq (21611/1106) ; ʿUlaysh (21614/728–729)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-13",
    kitab: "haj", bab: "01", fasl: "03", ordre: 13,
    titre: "L'autre contrat : on lui donne ses frais, aller et retour, selon l'usage",
    titre_ar: "وَالْبَلَاغُ إعْطَاءُ مَا يُنْفِقُهُ بَدْءًا وَعَوْدًا بِالْعُرْفِ",
    objectif: "Comprendre le contrat où l'on paie les frais du voyage.",
    matn: "وَالْبَلَاغُ إعْطَاءُ مَا يُنْفِقُهُ بَدْءًا وَعَوْدًا بِالْعُرْفِ",
    regle_pratique: "Dans ce contrat, on donne à l'envoyé de quoi vivre à l'aller et au retour, selon l'usage : ni luxe, ni privation. Au retour, il rend ce qui reste, même les vêtements achetés avec cet argent.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "L'argent est donné avant le départ : s'il l'avance de sa poche pour être remboursé, le contrat n'est pas valable."
    },
    explication: "Ici, l'argent n'est pas un salaire. C'est une bourse de voyage, que l'on confie à quelqu'un. Il y prend ce qu'il lui faut : du pain, de l'huile, de la viande de temps en temps, une couverture, des chaussures. Le lendemain du retour, il vide ses poches et ses valises. Le reste de l'argent, il le rend. Le manteau acheté en route, il le rend aussi. Pour éviter les disputes, al-Ḥaṭṭāb donne un conseil simple : dire dès le départ combien il peut dépenser. « L'usage » ne sert que si l'on a oublié d'en parler.",
    aqwal: [
      { auteur: "Ibn al-Mawwāz (par al-Ḥaṭṭāb)", avis: "Il dépense pour le nécessaire : biscuits, vinaigre, huile, viande de temps en temps, vêtements, couchage, chaussures.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Il faut lui donner d'avance de quoi couvrir, en général, l'aller et le retour. S'il avance l'argent, on mêle un prêt et un contrat de travail.", statut: "non_precise" },
      { auteur: "Ibn ʿAskar (par al-Ḥaṭṭāb)", avis: "Pour cet argent, il est comme un mandataire : rien ne va à autre chose qu'au pèlerinage, et il ne garde pas le reste.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : la dépense suit l'usage, « فَلَا يُوَسِّعُ وَلَا يُقَتِّرُ », sans largesse ni avarice ; au retour, « رَدَّ مَا فَضَلَ », il rend le reste (al-Dardīr).",
    tarjih_hattab: "« L'usage » vaut une fois la chose faite. Avant, il convient de fixer la dépense : « فَيَنْبَغِي لَهُ أَنْ يُعَيِّنَ النَّفَقَةَ ».",
    tanbihat: [
      "À prix fixé, l'argent est à lui. Ici, il a seulement le droit de s'en servir pour le voyage."
    ],
    divergences: [
      "Al-Dasūqī donne un exemple de contrat clair : cent dinars, dont dix dirhams à dépenser par jour."
    ],
    exemple: "Eustache pose sur la table une enveloppe, un carnet et une paire de chaussures. « Il reste ceci. Tout est noté. » La fille du défunt tourne les pages. Pain. Pain. Pain. Poulet. Pain. « Vous avez mangé du poulet une fois en trois semaines ? » Il rougit. « Deux. La deuxième, c'était sur mon argent. » Elle repousse les chaussures vers lui. « Gardez-les. C'est moi qui vous les offre. »",
    erreurs_frequentes: [
      "Prendre l'argent des frais pour un salaire, et garder le reste.",
      "Partir sans avoir parlé de la dépense par jour."
    ],
    termes: [
      { ar: "إِجَارَةُ الْبَلَاغِ", translit: "ijâratou l-balâgh", def: "Contrat où l'on paie au pèlerin envoyé ses frais, à l'aller et au retour." },
      { ar: "عُرْف", translit: "ʿourf", def: "L'usage reconnu des gens, qui sert à apprécier une notion que le texte ne mesure pas." },
      { ar: "نَفَقَة", translit: "nafaqa", def: "Entretien : ce que l'on doit à un proche pour vivre, nourriture, vêtement et logement." },
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." }
    ],
    quiz: [
      { q: "Dans ce contrat, que fait l'envoyé de l'argent qui reste ?", choix: ["Il le dépense vite", "Il l'oublie dans sa valise", "Il le rend", "Il le garde"], bonne: 2, explication: "« فَإِذَا رَجَعَ رَدَّ مَا فَضَلَ » (al-Dardīr)." },
      { q: "Que conseille al-Ḥaṭṭāb au moment de signer ?", choix: ["Fixer la dépense", "Compter sur la chance", "Ne parler de rien", "Tout payer au retour"], bonne: 0, explication: "« فَيَنْبَغِي لَهُ أَنْ يُعَيِّنَ النَّفَقَةَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : une famille dit à Philomène : « Avancez tous les frais, on vous remboursera au retour. » Que penser de cet accord ?", choix: ["Il est valable si elle est riche", "C'est la meilleure formule", "Il n'est pas valable ainsi", "Il est obligatoire"], bonne: 2, explication: "« فَإِنَّهُ لَا يَكُونُ بَلَاغًا جَائِزًا » (al-Dasūqī) : ce serait mêler un prêt et un contrat de travail." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "554" },
    alertes: [
      "Texte de Mawāhib (569/1104) : « وَمَا تَلِفَ بِغَيْرِ شَرْطٍ لَمْ يَضْمَنْهُ », « ce qui se perd sans condition » ; peut-être « بِغَيْرِ تَفْرِيطٍ », « sans négligence » (n° 2062, non résolue : aucun autre témoin). La fiche ne s'appuie pas sur cette phrase.",
      "Texte d'al-Mawwāq (21611/1106) : « أَنْ يُنْفِقَ مَالًا بَدَلَهُ مِنْهُ » ; lire « مَا لَا بُدَّ لَهُ مِنْهُ », « ce qui lui est nécessaire » (Mawāhib, et al-Mawwāq page suivante) (n° 2063).",
      "Les notes de frais et les cartes bancaires d'aujourd'hui ne sont pas dans ces textes. L'idée reste la même : une dépense claire, et des comptes au retour.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 14 (Shamela 21604, page 564) ; témoins : al-Kharashī et al-ʿAdawī (91/646) ; al-Mawwāq (21611/1106–1107) ; ʿUlaysh (21614/729)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-14",
    kitab: "haj", bab: "01", fasl: "03", ordre: 14,
    titre: "On lui rembourse aussi une bête ou une compensation, s'il n'a pas fait exprès",
    titre_ar: "وَفِي هَدْيٍ وَفِدْيَةٍ لَمْ يَتَعَمَّدْ مُوجِبَهُمَا",
    objectif: "Savoir qui paie quand l'envoyé doit réparer un manquement.",
    matn: "وَفِي هَدْيٍ وَفِدْيَةٍ لَمْ يَتَعَمَّدْ مُوجِبَهُمَا",
    regle_pratique: "Avec ce contrat, si l'envoyé doit une bête ou une compensation sans l'avoir voulu, par oubli ou par nécessité, l'argent du client la paie. S'il l'a fait exprès, il paie lui-même.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "En cas de doute, on suppose qu'il ne l'a pas fait exprès."
    },
    explication: "Pendant le pèlerinage, certains gestes se réparent : par une bête à sacrifier, ou par une compensation. L'envoyé a oublié quelque chose, ou il a dû se soigner. C'est un risque normal du voyage, au même titre qu'un repas ou une nuit d'auberge : la bourse paie. Mais s'il a décidé, tranquillement, de faire ce qui est interdit ? Alors c'est son affaire, et c'est son argent. Et si l'on ne sait pas ? On lui fait confiance, jusqu'à preuve du contraire.",
    aqwal: [
      { auteur: "Al-Moudawwana (par al-Mawwāq)", avis: "Ce qu'il n'a pas fait exprès, ou qu'il a fait par nécessité, est pris sur l'argent du défunt. Ce qu'il a fait exprès, sur le sien.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "On suppose qu'il ne l'a pas fait exprès, tant que le contraire n'est pas prouvé.", statut: "non_precise" },
      { auteur: "Khalīl (al-Manāsik, par al-Mawwāq)", avis: "Le client paie la bête et la compensation, si l'envoyé n'en a pas provoqué la cause exprès.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : cela vaut s'il a agi « سَهْوًا أَوْ اضْطِرَارًا », par oubli ou par nécessité ; « فَإِنْ تَعَمَّدَ مُوجِبَهُمَا فَلَا يَرْجِعُ », sinon il ne réclame rien (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "C'est la grande différence avec le prix fixé : là, l'envoyé paie tout, exprès ou non (fiche 08)."
    ],
    divergences: [
      "Al-ʿAdawī ajoute : si le contrat prévoit que ces frais seront remboursés, ils le sont même s'il l'a fait exprès."
    ],
    exemple: "« J'ai une dépense bizarre », avoue Séverin en ouvrant son carnet. « Une compensation. J'avais une plaie à la tête, il a fallu raser. » La nièce du défunt lève les yeux. « Vous allez mieux ? » « Très bien. » Elle prend un stylo et ajoute la ligne au total. « Alors c'est pour nous. » Elle réfléchit. « Vous auriez pu nous prévenir, tout de même. »",
    erreurs_frequentes: [
      "Faire payer au client une faute que l'on a commise exprès.",
      "Accuser l'envoyé de l'avoir fait exprès, sans aucune preuve."
    ],
    termes: [
      { ar: "إِجَارَةُ الْبَلَاغِ", translit: "ijâratou l-balâgh", def: "Contrat où l'on paie au pèlerin envoyé ses frais, à l'aller et au retour." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "فِدْيَةُ الْأَذَى", translit: "fidyatou l-adhâ", def: "Compensation due par le pèlerin qui a fait un geste interdit, par exemple se raser à cause d'une gêne." },
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." }
    ],
    quiz: [
      { q: "L'envoyé, payé par ses frais, doit une compensation à cause d'un oubli. Qui la paie ?", choix: ["Le guide", "Le client", "L'envoyé", "Personne"], bonne: 1, explication: "« وَفِي هَدْيٍ وَفِدْيَةٍ لَمْ يَتَعَمَّدْ مُوجِبَهُمَا » (Khalīl)." },
      { q: "On ne sait pas s'il l'a fait exprès. Que suppose-t-on ?", choix: ["Qu'il ne l'a pas fait exprès", "Que c'est la faute du guide", "Que tout est annulé", "Qu'il l'a fait exprès"], bonne: 0, explication: "« هُوَ مَحْمُولٌ عَلَى عَدَمِ التَّعَمُّدِ » (al-Ḥaṭṭāb, d'après Sanad)." },
      { q: "Mise en situation : Odilon voyage avec la bourse d'une famille. Sans aucune raison, et en le sachant, il fait un geste interdit qui oblige à une compensation. Qui la paie ?", choix: ["Le groupe entier", "Odilon", "Sa mairie", "La famille"], bonne: 1, explication: "« وَمَا وَجَبَ عَلَيْهِ مِنْ ذَلِكَ لِتَعَمُّدِهِ فَهُوَ فِي مَالِهِ » (al-Moudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "554" },
    alertes: [
      "Texte d'al-Dardīr : « يَتَعَمَّدُ » ; ʿUlaysh : « مُوجِبُهُمَا » ; la fiche suit « لَمْ يَتَعَمَّدْ مُوجِبَهُمَا » (« ص » de Mawāhib) ; même sens (n° 1978).",
      "Texte d'al-Dasūqī (21604/564) : « حَيْثُ يَثْبُتُ التَّعَمُّدُ », « là où c'est prouvé » ; lire « حَتَّى يَثْبُتَ », « jusqu'à ce que ce soit prouvé » (Sanad, par al-Ḥaṭṭāb ; ʿUlaysh) (n° 2064). Le sens change.",
      "Les gestes interdits et leurs compensations seront étudiés dans la suite du livre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 14 (Shamela 21604, page 564) ; témoins : al-Kharashī et al-ʿAdawī (91/646) ; al-Mawwāq (21611/1107) ; ʿUlaysh (21614/729–730)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-14b",
    kitab: "haj", bab: "01", fasl: "03", ordre: 14,
    titre: "Mais il rend ce qu'il a dépensé en trop",
    titre_ar: "وَرُجِعَ عَلَيْهِ بِالسَّرَفِ",
    objectif: "Savoir ce que l'envoyé doit rendre s'il a trop dépensé.",
    matn: "وَرُجِعَ عَلَيْهِ بِالسَّرَفِ",
    regle_pratique: "L'envoyé qui dépense au-delà de l'usage rend le surplus. On juge d'après sa vie à lui, et non d'après celle du défunt. Les cadeaux pour ses proches sont aussi à sa charge.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Il rembourse seulement ce qui dépasse l'usage."
    },
    explication: "On t'a confié une bourse pour vivre en voyage. Pas pour vivre mieux qu'à la maison ! Un repas correct, oui ; un festin chaque soir, non. Qui fixe la limite ? On regarde ta vie habituelle. Le défunt était très riche et dormait dans la soie ? Ce n'est pas lui qui voyage, c'est toi. Et les cadeaux, au retour ? Ils font plaisir à tes amis : c'est donc à toi de les offrir.",
    aqwal: [
      { auteur: "Khalīl (al-Manāsik, par al-Mawwāq)", avis: "Ce qu'il dépense en trop, ou pour autre chose que le pèlerinage, comme un cadeau à ses amis, est à sa charge.", statut: "non_precise" },
      { auteur: "As-Shāmil (par al-Ḥaṭṭāb)", avis: "Il paie le gaspillage, il rend ce qui reste, et il réclame ce qu'il a dû ajouter.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il rend « الزَّائِدِ عَلَى الْعُرْفِ », ce qui dépasse l'usage. C'est « مَا لَا يَلِيقُ بِحَالِهِ لَا مَا لَا يَلِيقُ بِحَالِ الْمُوصِي », ce qui ne va pas avec sa situation à lui, et non celle du défunt (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Le texte de Khalīl se lit de deux façons : « on lui réclame » ou « le client lui réclame ». Al-Dasūqī accepte les deux."
    ],
    exemple: "« Hammam, hammam, hammam », lit Bérengère à voix haute. « Porte-clés, quarante. » « C'était pour les collègues », explique Dieudonné. « Quarante collègues ? » « ... On est une grande équipe. » Elle entoure deux lignes en rouge et lui rend le carnet, sans se fâcher. « Le pain et le lit, c'est pour nous. La grande équipe, c'est pour toi. »",
    erreurs_frequentes: [
      "Se dire que le défunt était riche, et dépenser comme lui.",
      "Mettre ses souvenirs et ses cadeaux sur la note."
    ],
    termes: [
      { ar: "سَرَف", translit: "saraf", def: "Gaspillage, dépense excessive." },
      { ar: "عُرْف", translit: "ʿourf", def: "L'usage reconnu des gens, qui sert à apprécier une notion que le texte ne mesure pas." },
      { ar: "إِجَارَةُ الْبَلَاغِ", translit: "ijâratou l-balâgh", def: "Contrat où l'on paie au pèlerin envoyé ses frais, à l'aller et au retour." }
    ],
    quiz: [
      { q: "L'envoyé a dépensé bien au-delà de l'usage. Que fait-il ?", choix: ["Il rend toute la bourse", "Il refait le pèlerinage", "Il rend le surplus", "Il ne rend rien"], bonne: 2, explication: "« وَرُجِعَ عَلَيْهِ بِالسَّرَفِ » (Khalīl)." },
      { q: "D'après quelle vie juge-t-on qu'une dépense est excessive ?", choix: ["Celle du défunt", "Celle de l'envoyé", "Celle du plus riche du groupe", "Celle du voisin"], bonne: 1, explication: "« مَا لَا يَلِيقُ بِحَالِهِ » (al-Dardīr)." },
      { q: "Mise en situation : Prosper voyage avec la bourse d'une famille. Il achète des tapis pour ses cousins. Qui les paie ?", choix: ["Prosper", "Le vendeur", "La famille", "Les cousins du défunt"], bonne: 0, explication: "« كَهَدِيَّةٍ لِأَصْحَابِهِ فَإِنَّ ذَلِكَ عَلَيْهِ » (al-Manāsik de Khalīl, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "555" },
    alertes: [
      "Cette phrase de Khalīl n'est pas relevée dans le « ص » de Mawāhib ; la fiche suit al-Dardīr. Al-Ḥaṭṭāb n'en dit qu'un mot, une page plus loin, en citant as-Shāmil.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 14 (Shamela 21604, page 564) ; témoins : al-Kharashī et al-ʿAdawī (91/646) ; al-Mawwāq (21611/1107–1108) ; ʿUlaysh (21614/730)."
    ],
    verification: "verifie"
  },
  /* Unité 358 — haj-01-03-15 à -20 : l'argent épuisé ou perdu, la maladie, l'année avancée, la visite à Médine */
  {
    id: "haj-01-03-15",
    kitab: "haj", bab: "01", fasl: "03", ordre: 15,
    titre: "Si l'argent est épuisé, il continue",
    titre_ar: "وَاسْتَمَرَّ إنْ فَرَغَ",
    objectif: "Savoir ce que fait l'envoyé quand la bourse est vide.",
    matn: "وَاسْتَمَرَّ إنْ فَرَغَ",
    regle_pratique: "L'envoyé payé par ses frais a tout dépensé, sans gaspiller ? Il ne fait pas demi-tour. Il finit le pèlerinage, et on lui rembourse ce qu'il a avancé.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le contrat continue, que l'argent soit épuisé avant ou après l'entrée en état de pèlerinage."
    },
    explication: "La route a coûté plus cher que prévu. Le lit, le pain, le transport : il ne reste rien. Est-ce une raison pour rentrer ? Non. Dans ce contrat, on a promis à l'envoyé ses frais, pas une somme. Une bourse finit toujours par se vider : les deux le savaient en signant. Il avance donc l'argent, et il le réclame ensuite. À qui ? À celui qui l'a engagé, et non à l'héritage du défunt. Pourquoi lui ? Parce qu'il pouvait choisir l'autre contrat, à prix fixé, plus sûr pour l'argent du défunt. Si c'est le défunt qui avait demandé ce contrat-là, voir la fiche 18.",
    aqwal: [
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Il continue, que l'argent soit épuisé avant ou après l'entrée en état de pèlerinage. Ses frais sont à la charge de ceux qui l'ont engagé, car le contrat tient toujours.", statut: "non_precise" },
      { auteur: "Khalīl (al-Manāsik, par al-Mawwāq)", avis: "Si l'argent ne suffit pas, celui qui l'a engagé doit compléter ses frais.", statut: "non_precise" },
      { auteur: "As-Shāmil (par al-Ḥaṭṭāb)", avis: "S'il entre en état de pèlerinage une fois l'argent épuisé, il n'a droit à rien.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il continue « إلَى تَمَامِ الْحَجِّ », jusqu'à la fin du pèlerinage, année fixée ou non, et il réclame ce qu'il a dépensé « عَلَى مُسْتَأْجِرِهِ لَا عَلَى الْمُوصِي », à celui qui l'a engagé et non au défunt (al-Dardīr).",
    tarjih_hattab: "Il écarte la phrase d'as-Shāmil : elle est « مُخَالِفٌ لِمَا ذَكَرْنَاهُ », contraire à ce qui précède, et contraire à ce que ce même livre dit ailleurs.",
    tanbihat: [
      "Épuisé n'est pas perdu. Dépenser l'argent était prévu ; le perdre ne l'était pas. Pour l'argent perdu, la règle change (fiche 17)."
    ],
    divergences: [],
    exemple: "« Il me reste de quoi acheter un citron », annonce Amédée au téléphone. Loin de là, Clotilde pose ses lunettes. « Tu as tenu ton carnet ? » « Chaque ligne. L'auberge a doublé ses prix. » Elle regarde la photo de sa mère, sur le buffet. « Alors avance ce qu'il faut, et continue. Je te rembourserai. » Un temps. « Et Amédée ? Mange autre chose que le citron. »",
    erreurs_frequentes: [
      "Rentrer parce que la bourse est vide, alors que l'on peut continuer.",
      "Prendre le remboursement sur l'héritage, quand le défunt n'avait pas choisi ce contrat."
    ],
    termes: [
      { ar: "إِجَارَةُ الْبَلَاغِ", translit: "ijâratou l-balâgh", def: "Contrat où l'on paie au pèlerin envoyé ses frais, à l'aller et au retour." },
      { ar: "إِجَارَةُ الضَّمَانِ", translit: "ijâratou ḍ-ḍamân", def: "Contrat à prix fixé pour envoyer un pèlerin : la somme est à lui, et il doit aller au bout." },
      { ar: "تَفْرِيط", translit: "tafrît", def: "Manquement, négligence dans ce qu'on devait faire." }
    ],
    quiz: [
      { q: "L'envoyé a dépensé toute la bourse, sans gaspiller. Que fait-il ?", choix: ["Il rentre chez lui", "Il garde la moitié de la route pour l'an prochain", "Il attend sur place qu'on vienne le chercher", "Il continue jusqu'au bout"], bonne: 3, explication: "« وَاسْتَمَرَّ إنْ فَرَغَ » (Khalīl)." },
      { q: "Qui lui rembourse ce qu'il a avancé, si le défunt n'avait rien précisé ?", choix: ["Le défunt, sur son héritage", "Celui qui l'a engagé", "Ses compagnons de route", "Personne"], bonne: 1, explication: "« عَلَى مُسْتَأْجِرِهِ لَا عَلَى الْمُوصِي » (al-Dardīr)." },
      { q: "Mise en situation : Firmin est payé par ses frais. L'argent est fini avant même qu'il entre en état de pèlerinage. Il peut avancer la suite. Que fait-il ?", choix: ["Il rentre, puisqu'il n'a pas commencé", "Il change de défunt", "Il continue, et il note ses dépenses", "Il continue, mais sans rien réclamer"], bonne: 2, explication: "« وَسَوَاءٌ كَانَ فَرَاغُهُ قَبْلَ الْإِحْرَامِ أَوْ بَعْدِهِ » (al-Ḥaṭṭāb, d'après Sanad) : avant ou après, c'est la même règle." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "554–555" },
    alertes: [
      "Les textes ne parlent pas de celui qui n'a rien à avancer et ne trouve personne pour l'aider. La fiche ne tranche pas ce cas : il prévient aussitôt celui qui l'a engagé.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 14 (Shamela 21604, page 564) ; témoins : al-Kharashī (91/646) ; al-Mawwāq (21611/1107) ; ʿUlaysh (21614/730) ; at-Tawḍīḥ (14442/999)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-16",
    kitab: "haj", bab: "01", fasl: "03", ordre: 16,
    titre: "S'il tombe malade après être entré en état de pèlerinage, il continue aussi",
    titre_ar: "أَوْ أَحْرَمَ وَمَرِضَ",
    objectif: "Savoir ce que devient le contrat quand l'envoyé tombe malade.",
    matn: "أَوْ أَحْرَمَ وَمَرِضَ",
    regle_pratique: "L'envoyé tombe malade après être entré en état de pèlerinage ? Il continue, et ses frais habituels restent payés pendant la maladie. Mais si l'année était fixée et qu'il a manqué le pèlerinage, le contrat prend fin.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Malade avant d'entrer en état de pèlerinage, au point de le manquer : il rentre, et on lui paie son séjour de malade et son retour."
    },
    explication: "Une fièvre, une jambe cassée : cela arrive en route. Tout dépend du moment. Il était déjà entré en état de pèlerinage ? On n'en sort pas comme on ôte un manteau. Il se soigne, il reste, puis il termine. Il n'y était pas encore, et le pèlerinage est manqué ? Il rentre à la maison. Dans les deux cas, on paie ce qu'il dépensait en bonne santé : le lit, le repas. Les remèdes, eux, sont à sa charge. Et l'année écrite dans le contrat ? Si elle est passée, le contrat s'arrête : on ne peut plus faire ce qui était promis. Il garde ce qu'il a déjà dépensé, et on lui paie le retour. La santé passe d'abord : un malade voit un médecin, où qu'il soit.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Malade après être entré en état de pèlerinage, il continue. Les frais de la suite et du retour sont pour celui qui l'a engagé.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "On lui paie ce qu'on lui devait quand il était en bonne santé. Ce qui dépasse est pour lui.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Malade avant, il a manqué le pèlerinage, mais il va quand même à La Mecque : cette suite n'est pas payée.", statut: "non_precise" }
    ],
    muatamad: "Confirmé, avec une précision : il continue « إنْ كَانَ الْعَامُ غَيْرَ مُعَيَّنٍ », si l'année n'était pas fixée ; « وَإِلَّا فُسِخَ », sinon le contrat est rompu (al-Dardīr). La même règle vaut s'il est bloqué, ou s'il manque ʿArafa par une erreur de date.",
    tarjih_hattab: "Il tire des mots de Sanad que les remèdes sont payés par l'envoyé : « كَانَ ذَلِكَ فِي مَالِهِ », c'est sur son argent.",
    tanbihat: [
      "Il peut rentrer, mais il reste sur place, malade : ce séjour n'est pas payé, seul le retour l'est (al-ʿAdawī, pour la maladie venue avant)."
    ],
    divergences: [
      "Al-Ḥaṭṭāb dit « il continue », sans parler de l'année. Al-Dardīr, al-Kharashī et ʿUlaysh limitent cela au contrat sans année fixée.",
      "Quand le contrat est rompu, al-Kharashī et ʿUlaysh écrivent que son salaire tombe ; al-Dasūqī dit qu'il garde ce qu'il a dépensé, et que son retour est payé."
    ],
    exemple: "Mélanie compte les gouttes dans un verre d'eau. Sur le lit voisin, Basile fixe le plafond. « Trois semaines que je mange aux frais de cette famille, et je n'ai encore rien fait. » « Vous êtes malade, pas en vacances. » « Et le sirop, qui le paie ? » « Vous. » Il fait la grimace en l'avalant. « Au prix où il est, il pourrait avoir bon goût. »",
    erreurs_frequentes: [
      "Croire qu'une maladie fait sortir de l'état de pèlerinage.",
      "Mettre les remèdes sur la note de la famille, sans que cela ait été convenu."
    ],
    termes: [
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." },
      { ar: "إِجَارَةُ الْبَلَاغِ", translit: "ijâratou l-balâgh", def: "Contrat où l'on paie au pèlerin envoyé ses frais, à l'aller et au retour." },
      { ar: "نَفَقَة", translit: "nafaqa", def: "Entretien : ce que l'on doit à un proche pour vivre, nourriture, vêtement et logement." }
    ],
    quiz: [
      { q: "Aucune année n'était fixée. L'envoyé tombe malade après être entré en état de pèlerinage. Que fait-il ?", choix: ["Il quitte l'état de pèlerinage et rentre", "Il rend tout l'argent", "Il se fait remplacer le jour même", "Il se soigne et il continue"], bonne: 3, explication: "« أَوْ أَحْرَمَ وَمَرِضَ » (Khalīl) : ici aussi, il continue." },
      { q: "Qui paie ses remèdes ?", choix: ["Le défunt", "Celui qui l'a engagé", "L'envoyé", "Le chef du groupe"], bonne: 2, explication: "« لِدَوَاءٍ وَنَحْوِهِ كَانَ ذَلِكَ فِي مَالِهِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le contrat de Zélie fixe l'année. Elle entre en état de pèlerinage, tombe malade et manque ʿArafa. Que devient le contrat ?", choix: ["Il double", "Il prend fin", "Il passe à son frère", "Il continue dix ans"], bonne: 1, explication: "« وَإِنْ كَانَ مُعَيَّنًا فَإِنَّهُ يُفْسَخُ » (al-Dasūqī). Pour quitter l'état de pèlerinage, elle demande la marche à suivre : c'est une autre question." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "555" },
    alertes: [
      "Texte d'al-Dasūqī (21604/564) : « فَإِنَّهُ يُطَالِبُ بِالرُّجُوعِ », « il réclame le retour » ; lire « يُطَالَبُ », « on lui demande de rentrer » (al-Dasūqī, page suivante) (n° 2065). Le sens change.",
      "Texte d'al-Kharashī (91/646) : « لِخَطَأٍ عَدَدٌ » ; lire « لِخَطَأِ عَدَدٍ », « par une erreur de date » (ʿUlaysh, al-Dardīr) (n° 2066).",
      "Les assurances et les rapatriements d'aujourd'hui ne sont pas dans ces textes. Comment sortir de l'état de pèlerinage quand on l'a manqué sera étudié plus loin dans le livre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 14–15 (Shamela 21604, pages 564–565) ; témoins : al-Kharashī et al-ʿAdawī (91/646) ; al-Mawwāq (21611/1108) ; ʿUlaysh (21614/730) ; at-Tawḍīḥ (14442/998–999)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-17",
    kitab: "haj", bab: "01", fasl: "03", ordre: 17,
    titre: "Si l'argent est perdu avant ce moment, il rentre",
    titre_ar: "وَإِنْ ضَاعَتْ قَبْلَهُ رَجَعَ",
    objectif: "Savoir ce que fait l'envoyé quand on lui vole la bourse, ou qu'il la perd.",
    matn: "وَإِنْ ضَاعَتْ قَبْلَهُ رَجَعَ",
    regle_pratique: "L'envoyé perd la bourse avant d'entrer en état de pèlerinage, et il le sait à temps ? Il rentre, et on lui paie le retour. Il ne rembourse pas l'argent perdu. S'il préfère continuer, c'est à ses frais.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "S'il continue alors qu'il pouvait rentrer, il paie sa route jusqu'à La Mecque, puis jusqu'au lieu où il a perdu l'argent. De là jusque chez lui, on le paie."
    },
    explication: "Le sac était là. Il n'y est plus. Que faire ? Le pèlerinage n'est pas encore commencé, et le contrat portait sur cet argent-là. Il rentre donc. On ne lui demande pas de rembourser : cet argent lui était confié. Et s'il ment ? On ne prend pas un témoin pour perdre un sac ! Il jure qu'il dit vrai, et on le croit, qu'il l'ait dit tout de suite ou une fois rentré. Deux exceptions. Le contrat avait prévu ce cas : on suit le contrat. Le retour est impossible : il continue, et la fiche suivante dit qui paie.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Il rentre : l'argent remis est devenu comme l'objet même du contrat. Son retour est payé par celui qui l'a engagé.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "En toute logique, il ne devrait pas rentrer ; mais Ibn al-Qāsim dit qu'il rentre. S'il y a une condition entre eux, on la suit.", statut: "non_precise" },
      { auteur: "Mālik (par al-Mawwāq)", avis: "S'il continue au lieu de rentrer, il le fait de son plein gré : on ne lui doit rien pour l'aller.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Dasūqī)", avis: "Les héritiers doivent envoyer quelqu'un d'autre, si le tiers restant le permet. Pour Ibn al-Qāsim, ils n'y sont pas obligés.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « رَجَعَ إنْ أَمْكَنَهُ الرُّجُوعُ », il rentre s'il le peut ; et l'on paie sa route « مِنْ مَوْضِعِ الضَّيَاعِ لِبَلَدِهِ », du lieu de la perte jusqu'à son pays (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On le croit « مَعَ يَمِينِهِ », s'il jure, parce qu'il ne pouvait pas prendre de témoins (al-Ḥaṭṭāb, d'après aṭ-Ṭirāz).",
      "Avec un contrat à prix fixé, c'est l'inverse : l'argent est à lui, la perte aussi, et il doit toujours le pèlerinage (Ibn al-Qāsim, par al-Mawwāq)."
    ],
    divergences: [
      "S'il a continué, qui paie du lieu de la perte jusque chez lui ? Celui qui l'a engagé, d'après une version suivie par Ibn al-Qāsim, « وَالْأَوَّلُ أَحْسَنُ », la meilleure (at-Tawḍīḥ, par al-Ḥaṭṭāb). L'envoyé, d'après l'autre version, suivie par Ibn Ḥabīb et Ibn Yūnus (at-Tawḍīḥ)."
    ],
    exemple: "Célestin retourne son sac pour la quatrième fois. Une chaussette, un peigne, une carte postale. « Elle était là. » Le vieux gardien de l'auberge lui apporte un thé. « Vous êtes déjà en état de pèlerinage ? » « Non. Demain. » « Alors c'est simple, mon fils : vous rentrez. » Célestin baisse la tête. « Ils ne vont jamais me croire. » « Vous jurerez la vérité. Et vous boirez ce thé avant. »",
    erreurs_frequentes: [
      "Réclamer la bourse perdue à celui à qui on l'avait confiée, comme s'il l'avait volée.",
      "Continuer malgré tout, puis présenter la note à la famille."
    ],
    termes: [
      { ar: "إِجَارَةُ الْبَلَاغِ", translit: "ijâratou l-balâgh", def: "Contrat où l'on paie au pèlerin envoyé ses frais, à l'aller et au retour." },
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." },
      { ar: "نَفَقَة", translit: "nafaqa", def: "Entretien : ce que l'on doit à un proche pour vivre, nourriture, vêtement et logement." }
    ],
    quiz: [
      { q: "La bourse est perdue avant l'entrée en état de pèlerinage. L'envoyé l'apprend aussitôt. Que fait-il ?", choix: ["Il emprunte et présente la note", "Il attend un an sur place", "Il signe un autre contrat en route", "Il rentre"], bonne: 3, explication: "« وَإِنْ ضَاعَتْ قَبْلَهُ رَجَعَ » (Khalīl)." },
      { q: "Personne n'a vu la perte. Que demande-t-on à l'envoyé ?", choix: ["De jurer qu'il dit vrai", "De trouver deux témoins", "De tout rembourser", "De refaire la route"], bonne: 0, explication: "« وَالْقَوْلُ قَوْلُ الْأَجِيرِ فِي ضَيَاعِ النَّفَقَةِ مَعَ يَمِينِهِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : on vole la bourse d'Hortense avant qu'elle entre en état de pèlerinage. Elle pourrait rentrer, mais elle continue. Qui paie sa route du lieu du vol jusqu'à La Mecque ?", choix: ["La famille du défunt", "Le gardien de l'auberge", "Hortense", "L'héritage"], bonne: 2, explication: "« فَإِنْ اسْتَمَرَّ فَلَا نَفَقَةَ لَهُ مِنْ مَوْضِعِ عِلْمِهِ بِضَيَاعِهَا » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "555" },
    alertes: [
      "Une attribution discordante : al-Kharashī prête à Ibn Yūnus les mots « وَهُوَ أَحْسَنُ », « c'est mieux », sur le premier avis ; at-Tawḍīḥ et al-Ḥaṭṭāb le rangent avec le second (n° 2067, non résolue). La règle pratique n'en dépend pas.",
      "Texte d'al-ʿAdawī (91/647) : « جَمَعَ الثُّلُثَ وَعَلَيْهِ رَاضُوهُ » ; lire « جَمِيعَ الثُّلُثِ », « tout le tiers » (Mawāhib, at-Tawḍīḥ) (n° 2068).",
      "Texte de ʿUlaysh (21614/730) : « وَنَفَقَتُهُ عَلَى مُسْتَأْجَرِهِ », où le mot désigne l'envoyé ; lire « مُسْتَأْجِرِهِ », celui qui l'a engagé (al-Dardīr) (n° 2069). Le sens s'inverse.",
      "En cas de vol, on prévient aussi la police du lieu : cela ne se trouve pas dans ces textes.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 15 (Shamela 21604, page 565) ; témoins : al-Kharashī et al-ʿAdawī (91/646–647) ; al-Mawwāq (21611/1108–1109) ; ʿUlaysh (21614/730) ; at-Tawḍīḥ (14442/999)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-17b",
    kitab: "haj", bab: "01", fasl: "03", ordre: 17,
    titre: "Sinon, celui qui l'a engagé paie ses frais",
    titre_ar: "وَإِلَّا فَنَفَقَتُهُ عَلَى آجِرِهِ",
    objectif: "Savoir qui paie quand l'envoyé doit continuer sans argent.",
    matn: "وَإِلَّا فَنَفَقَتُهُ عَلَى آجِرِهِ",
    regle_pratique: "L'argent est perdu alors que l'envoyé est déjà en état de pèlerinage ? Il va jusqu'au bout. Celui qui l'a engagé paie la suite et le retour. De même s'il a appris la perte trop tard, ou s'il ne peut pas rentrer.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Celui qui l'a engagé paie sur son argent à lui, et non sur celui du défunt, sauf dans le cas de la fiche 18."
    },
    explication: "Une fois en état de pèlerinage, on ne rentre pas chez soi parce qu'un sac a disparu. L'envoyé continue donc. Mais qui paie ? Celui qui l'a engagé. Cela semble dur : il n'a rien perdu, lui ! Les savants répondent : il avait le choix entre deux contrats. Avec le prix fixé, la perte aurait été pour l'envoyé. Il a choisi l'autre. Il en porte le risque, même si le défunt a laissé de l'argent. Trois cas suivent cette règle : l'argent est perdu après l'entrée en état de pèlerinage ; il était perdu avant, mais l'envoyé l'a appris après ; il ne peut pas faire demi-tour.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "L'argent est perdu après l'entrée en état de pèlerinage : il continue. L'aller et le retour sont à la charge de celui qui lui a remis l'argent.", statut: "non_precise" },
      { auteur: "Al-Moudawwana (par al-Kharashī)", avis: "C'est à celui qui l'a engagé de payer, même si le défunt a laissé de l'argent.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (al-Manāsik de Khalīl, par al-Mawwāq)", avis: "S'il reste quelque chose du tiers, on paie sur l'argent du défunt.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا يَرْجِعُ بَلْ يَسْتَمِرُّ », il ne rentre pas, il continue ; ses frais sont pour celui qui l'a engagé, « لَا عَلَى الْمُوصِي », et non pour le défunt (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui l'a engagé est « مُفَرِّطٌ فِي تَرْكِ إجَارَةِ الضَّمَانِ » : il a manqué de prudence en laissant de côté le contrat à prix fixé (al-Dasūqī).",
      "S'il ne peut pas rentrer, al-ʿAdawī précise qu'il continue jusqu'à un lieu où l'on peut lui venir en aide."
    ],
    divergences: [
      "ʿUlaysh et al-Dardīr disent que celui qui ne peut pas rentrer finit le pèlerinage. Al-ʿAdawī s'arrête au premier lieu sûr."
    ],
    exemple: "Le message arrive en pleine réunion. « Bourse volée. Déjà en état de pèlerinage. Je fais quoi ? » Gédéon sort dans le couloir. Son associé le suit des yeux. « Un souci ? » « Non. Un choix que j'ai fait en mars. » Il ouvre l'application de sa banque et tape le montant. Son pouce hésite une seconde au-dessus de l'écran. Puis il écrit : « Continue. C'est pour moi. »",
    erreurs_frequentes: [
      "Dire à l'envoyé, déjà en état de pèlerinage, de rentrer.",
      "Se servir dans l'héritage pour réparer un choix que le défunt n'avait pas fait."
    ],
    termes: [
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." },
      { ar: "إِجَارَةُ الْبَلَاغِ", translit: "ijâratou l-balâgh", def: "Contrat où l'on paie au pèlerin envoyé ses frais, à l'aller et au retour." },
      { ar: "إِجَارَةُ الضَّمَانِ", translit: "ijâratou ḍ-ḍamân", def: "Contrat à prix fixé pour envoyer un pèlerin : la somme est à lui, et il doit aller au bout." }
    ],
    quiz: [
      { q: "L'envoyé est en état de pèlerinage quand il perd l'argent. Que fait-il ?", choix: ["Il rentre aussitôt", "Il change d'habits et attend", "Il annule son intention", "Il va jusqu'au bout"], bonne: 3, explication: "« فَلَا يَرْجِعُ بَلْ يَسْتَمِرُّ » (al-Dardīr)." },
      { q: "Le défunt n'avait pas choisi le contrat. Qui paie la suite ?", choix: ["Les autres pèlerins", "L'envoyé", "Celui qui l'a engagé", "Le défunt"], bonne: 2, explication: "« وَإِلَّا فَنَفَقَتُهُ عَلَى آجِرِهِ » (Khalīl)." },
      { q: "Mise en situation : Philémon entre en état de pèlerinage le matin. Le soir, il découvre que la bourse avait disparu la veille. Que fait-il ?", choix: ["Il rentre : la perte date d'avant", "Il paie tout lui-même", "Il rend le contrat", "Il continue, aux frais de celui qui l'a engagé"], bonne: 3, explication: "« أَوْ لَمْ يَعْلَمْ بِهِ حَتَّى أَحْرَمَ » (al-Dardīr) : apprendre la perte après revient à perdre l'argent après." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "555" },
    alertes: [
      "Cette phrase de Khalīl n'est pas relevée à part dans le « ص » de Mawāhib. La fiche suit al-Dardīr et les témoins.",
      "Texte d'al-ʿAdawī (91/647) : « وَالنَّفَقَةُ عَلَى الْأَجِيرِ بَعْدَ أَنْ لَمْ يُوصِ » ; lire « عَلَى الْآجِرِ بَعْدُ إنْ لَمْ يُوصِ », les frais sont pour celui qui engage (phrase de Khalīl ; al-Dardīr) (n° 2070). Le sens s'inverse.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 15 (Shamela 21604, page 565) ; témoins : al-Kharashī et al-ʿAdawī (91/646–647) ; al-Mawwāq (21611/1108–1109) ; ʿUlaysh (21614/730) ; at-Tawḍīḥ (14442/1000)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-18",
    kitab: "haj", bab: "01", fasl: "03", ordre: 18,
    titre: "Sauf si le défunt avait demandé ce type de contrat : on paie alors sur son héritage, dans la limite du tiers",
    titre_ar: "إلَّا أَنْ يُوصِيَ بِالْبَلَاغِ فَفِي بَقِيَّةِ ثُلُثِهِ وَلَوْ قُسِمَ",
    objectif: "Savoir sur quel argent on paie quand le défunt avait choisi lui-même le contrat.",
    matn: "إلَّا أَنْ يُوصِيَ بِالْبَلَاغِ فَفِي بَقِيَّةِ ثُلُثِهِ وَلَوْ قُسِمَ",
    regle_pratique: "Le défunt avait demandé qu'on envoie quelqu'un en payant ses frais ? Si l'argent manque ou se perd, l'envoyé continue, et on le paie sur ce qui reste du tiers de l'héritage, même déjà partagé.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "S'il ne reste rien du tiers, ou pas assez, c'est celui qui a signé le contrat qui paie."
    },
    explication: "Jusqu'ici, celui qui avait choisi ce contrat en portait le risque. La logique reste la même : cette fois, c'est le défunt qui a choisi. On paie donc sur son argent. Mais un testament ne dépasse jamais le tiers des biens. On puise dans ce qui reste de ce tiers. Les héritiers ont déjà tout partagé ? Cela ne change rien : on paie quand même sur ce reste. Et si l'envoyé perd l'argent avant même d'entrer en état de pèlerinage ? Il ne rentre pas : il continue. Il ne reste rien du tiers ? Alors celui qui a signé paie, sauf s'il avait prévenu dès le départ : « C'est tout ce que le défunt a laissé pour cela, tu n'auras rien d'autre. »",
    aqwal: [
      { auteur: "Al-Kharashī", avis: "On paie sur le reste du tiers, même si l'héritage est déjà partagé : c'est l'avis le plus répandu.", statut: "mashhur" },
      { auteur: "Ibn Rāshid (par al-Dasūqī)", avis: "Avis déduit d'un autre cas : une fois l'héritage partagé, on ne réclame plus rien au tiers, mais à celui qui a engagé l'envoyé.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "S'il ne reste rien du tiers, c'est celui qui a conclu le contrat qui paie, qu'il soit chargé du testament ou non.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَالرُّجُوعُ فِي بَقِيَّةِ ثُلُثِ مَالِ الْمُوصِي », on réclame sur le reste du tiers du défunt ; « فَإِنْ لَمْ يَبْقَ شَيْءٌ فَعَلَى آجِرِهِ », et s'il n'en reste rien, à celui qui l'a engagé (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "« C'est tout ce qu'il y a : si tu dépenses plus, tu n'auras rien ; s'il en reste, tu le gardes. » C'est alors un prix fixé, et non plus un paiement des frais (Sanad, par al-Ḥaṭṭāb).",
      "« S'il en reste, tu rends ; s'il en manque, tu n'auras rien. » Si l'on ne sait pas d'avance si la somme suffira, c'est un petit risque : « غَرَرٌ يَسِيرٌ », et le contrat tient (Sanad, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Quand rien n'est encore partagé, at-Tawḍīḥ rapporte l'accord des savants. Le désaccord ne porte que sur l'héritage déjà partagé, et il est déduit d'un autre cas : le testament qui demande d'acheter un esclave pour le libérer."
    ],
    exemple: "Ils sont quatre autour de la table, et personne ne touche au gâteau. « On a déjà tout partagé », répète l'aîné. La plus jeune déplie le testament et pose le doigt sur une ligne. « Papa a écrit : payez-lui ses frais. Pas une somme. Ses frais. » Le silence dure. L'aîné soupire, tire son portefeuille, le pose au milieu. « Il a toujours su nous faire asseoir à la même table. »",
    erreurs_frequentes: [
      "Croire que le partage de l'héritage efface ce que demandait le testament.",
      "Dépasser le tiers des biens pour payer ces frais."
    ],
    termes: [
      { ar: "وَصِيَّة", translit: "wasiyya", def: "Testament : ce que l'on demande de faire après sa mort, sur le tiers de ses biens au plus." },
      { ar: "ثُلُث", translit: "thoulouth", def: "Le tiers des biens du défunt : la part sur laquelle on exécute son testament." },
      { ar: "إِجَارَةُ الْبَلَاغِ", translit: "ijâratou l-balâgh", def: "Contrat où l'on paie au pèlerin envoyé ses frais, à l'aller et au retour." },
      { ar: "غَرَر", translit: "gharar", def: "Flou, risque : ce qu'un contrat laisse inconnu, au point que l'un des deux peut y perdre." }
    ],
    quiz: [
      { q: "Le défunt avait lui-même demandé ce contrat. Sur quel argent paie-t-on la suite ?", choix: ["Sur tout l'héritage, sans limite", "Sur ce qui reste du tiers", "Sur le salaire de l'envoyé", "Sur l'aumône du quartier"], bonne: 1, explication: "« إلَّا أَنْ يُوصِيَ بِالْبَلَاغِ فَفِي بَقِيَّةِ ثُلُثِهِ وَلَوْ قُسِمَ » (Khalīl)." },
      { q: "Il ne reste rien de ce tiers. Qui paie, si personne n'avait prévenu l'envoyé ?", choix: ["Le plus pauvre des héritiers", "Le voisin du défunt", "L'envoyé, dans tous les cas", "Celui qui l'a engagé"], bonne: 3, explication: "« فَإِنْ لَمْ يَبْقَ شَيْءٌ فَعَلَى آجِرِهِ » (al-Dardīr)." },
      { q: "Mise en situation : le testament demandait de payer les frais d'un pèlerin. L'héritage est partagé depuis un mois. L'envoyé, en route, perd la bourse. Il reste de l'argent sur le tiers. Que répondent les héritiers ?", choix: ["« C'est trop tard, on a tout partagé »", "« Rentre, et rembourse-nous »", "« Continue, on paie sur ce qui reste du tiers »", "« Vends ta valise »"], bonne: 2, explication: "« وَلَوْ قُسِّمَ عَلَى الْمَشْهُورِ » (al-Kharashī) : même déjà partagé, selon l'avis le plus répandu." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "555–556" },
    alertes: [
      "Texte de Mawāhib (569/1105) : « وَلَوْ قِسْمٌ » ; lire « وَلَوْ قُسِمَ », « même déjà partagé » (al-Dardīr, ʿUlaysh, al-Mawwāq) (n° 1979).",
      "Pour partager un héritage réel ou exécuter un testament, on s'adresse à un savant et à un notaire : la fiche ne tranche aucun cas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 15 (Shamela 21604, page 565) ; témoins : al-Kharashī et al-ʿAdawī (91/647) ; al-Mawwāq (21611/1109) ; ʿUlaysh (21614/730–731) ; at-Tawḍīḥ (14442/1000)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-19",
    kitab: "haj", bab: "01", fasl: "03", ordre: 19,
    titre: "Partir avant l'année convenue est accepté",
    titre_ar: "وَأَجْزَأَ إنْ قَدَّمَ عَلَى عَامِ الشَّرْطِ",
    objectif: "Savoir si l'envoyé peut partir plus tôt que prévu.",
    matn: "وَأَجْزَأَ إنْ قَدَّمَ عَلَى عَامِ الشَّرْطِ",
    regle_pratique: "Le contrat fixe une année, et l'envoyé fait le pèlerinage avant ? C'est accepté : il a rempli son contrat et il a droit à son salaire. S'il le fait après l'année fixée, ce n'est pas accepté.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Pour certains savants, partir plus tôt est accepté, mais déconseillé."
    },
    explication: "Tu dois de l'argent pour l'été, et tu le rends au printemps. Ton ami peut-il refuser ? Non : une dette payée en avance est une dette payée. Le pèlerinage promis suit la même idée. L'année écrite dans le contrat sert surtout à laisser du temps à l'envoyé. S'il n'en a pas besoin, il y renonce. Et si le client tenait à cette année-là, pour une raison à lui ? Même alors, dit al-Dardīr. Attention au mot « accepté » : il veut dire que l'envoyé est quitte. Il ne veut pas dire que l'obligation du défunt est effacée. Al-Dardīr et al-Kharashī le précisent tous les deux.",
    aqwal: [
      { auteur: "Un savant non nommé (al-Moutaytiyya, par al-Ḥaṭṭāb)", avis: "C'est accepté : cela revient à payer une dette en avance, et celui à qui on la doit est obligé de l'accepter.", statut: "non_precise" },
      { auteur: "Certains savants d'al-Andalus (al-Manāsik de Khalīl, par al-Mawwāq)", avis: "C'est accepté, comme une dette payée avant son terme.", statut: "non_precise" },
      { auteur: "Certains maîtres (par al-ʿAdawī)", avis: "C'est accepté une fois fait, mais déconseillé au départ : Khalīl dit seulement « accepté ».", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لِأَنَّهُ كَدَيْنٍ قُدِّمَ قَبْلَ أَجَلِهِ », c'est comme une dette payée avant son terme ; « وَأَمَّا إنْ أَخَّرَهُ عَنْ عَامِ الشَّرْطِ فَلَا يُجْزِئُ », mais après l'année fixée, ce n'est pas accepté (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On attribuait cette règle au seul Ibn Rāshid. Al-Ḥaṭṭāb corrige : elle se trouve déjà dans al-Moutaytiyya.",
      "Repousser l'année par un nouvel accord : Ibn Zarb, Ibn al-Hindī et Ibn al-ʿAṭṭār l'interdisent, car c'est échanger une dette contre une autre ; Ibn Abī Zamanīn l'admet (al-Moutaytiyya, par al-Ḥaṭṭāb). La fiche 06 retient que les deux peuvent se mettre d'accord."
    ],
    divergences: [
      "Permis dès le départ, ou déconseillé ? La comparaison avec la dette mène à « permis » ; d'autres retiennent « déconseillé » (al-Dasūqī, al-ʿAdawī, ʿUlaysh). Aucun ne tranche nettement.",
      "Que la condition vienne du défunt ou de celui qui exécute son testament, la règle est la même (al-Dasūqī, d'après al-Bannānī, contre Ibn ʿĀshir)."
    ],
    exemple: "« Vous êtes déjà rentré ? » Philippa garde la main sur la porte. « Le contrat disait l'année prochaine. » « J'ai trouvé une place », répond Maxence. « Je me suis dit : pourquoi attendre ? » Elle ne sait pas si elle doit rire ou se fâcher. « J'avais prévu de penser à lui ce jour-là. » Il sort une feuille de sa poche. « Je vous ai noté le jour, et l'heure. Il n'est pas trop tard pour y penser. »",
    erreurs_frequentes: [
      "Croire que « plus tôt » et « plus tard » reviennent au même.",
      "Croire que « accepté » veut dire que l'obligation du défunt est effacée."
    ],
    termes: [
      { ar: "إِجْزَاء", translit: "ijzâ'", def: "Fait qu'un acte suffit et acquitte de l'obligation, même s'il n'est pas la manière demandée." },
      { ar: "بَرَاءَةُ الذِّمَّةِ", translit: "barâ'atou dh-dhimma", def: "Le fait d'être quitte de ce qu'on devait." },
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." },
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." }
    ],
    quiz: [
      { q: "Le contrat fixait une année. L'envoyé a fait le pèlerinage un an plus tôt. Qu'en dit-on ?", choix: ["Il doit tout recommencer", "C'est accepté", "Il perd son salaire", "Il paie une amende"], bonne: 1, explication: "« وَأَجْزَأَ إنْ قَدَّمَ عَلَى عَامِ الشَّرْطِ » (Khalīl)." },
      { q: "Que veut dire « accepté », ici ?", choix: ["Que le défunt n'a plus d'obligation", "Que le contrat recommence", "Que le client paie deux fois", "Que l'envoyé est quitte de ce qu'il devait"], bonne: 3, explication: "« وَمَعْنَى الْإِجْزَاءِ بَرَاءَةُ ذِمَّةِ الْأَجِيرِ » (al-Dardīr)." },
      { q: "Mise en situation : le contrat de Barthélemy fixe cette année. Il ne part pas, et propose de le faire l'an prochain, sans avoir demandé l'accord de personne. Que lui dit-on ?", choix: ["Ce n'est pas accepté ainsi", "C'est mieux encore", "Cela compte double", "Peu importe la date"], bonne: 0, explication: "« وَأَمَّا إنْ أَخَّرَهُ عَنْ عَامِ الشَّرْطِ فَلَا يُجْزِئُ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "556" },
    alertes: [
      "Texte d'al-Mawwāq (21611/1109) : « عَلَى عَامِ الشَّوْطِ », « l'année du tour » ; lire « عَامِ الشَّرْطِ », « l'année convenue » (n° 1980).",
      "Texte de ʿUlaysh (21614/731) : « عَلَى عَدَمِ الشَّرْطِ », « sur l'absence de condition » ; lire « عَلَى عَامِ الشَّرْطِ » (ʿUlaysh, même page) (n° 2071). Le sens change.",
      "Texte d'al-Dardīr (21604/565) : « كَكَوْنِ وَقْفَتِهِ بِالْجُمْلَةِ » ; lire « بِالْجُمُعَةِ », « que le jour de ʿArafa tombe un vendredi » (al-Kharashī, ʿUlaysh) (n° 2072). Le sens change.",
      "Texte de Mawāhib (569/1106) : « إنَّهُ يُجْزَ بِهِ » ; lire « يُجْزِئُهُ », « c'est accepté » (at-Tawḍīḥ, al-Mawwāq) (n° 2073).",
      "Texte de Mawāhib (569/1106) : « الْإِجَارَةَ مُفْتَرِقَةٌ إلَى أَجَلِهِ » ; peut-être « مُفْتَقِرَةٌ إلَى أَجَلٍ », « ce contrat a besoin d'une date » (n° 2074, non résolue : aucun autre témoin). La fiche ne s'appuie pas dessus.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 15–16 (Shamela 21604, pages 565–566) ; témoins : al-Kharashī et al-ʿAdawī (91/647) ; al-Mawwāq (21611/1109–1110) ; ʿUlaysh (21614/731) ; at-Tawḍīḥ (14442/1003)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-20",
    kitab: "haj", bab: "01", fasl: "03", ordre: 20,
    titre: "S'il n'a pas visité Médine, le pèlerinage compte, mais il rend une part du prix",
    titre_ar: "أَوْ تَرَكَ الزِّيَارَةَ وَرَجَعَ بِقِسْطِهَا",
    objectif: "Savoir ce que doit l'envoyé qui n'est pas passé par Médine.",
    matn: "أَوْ تَرَكَ الزِّيَارَةَ وَرَجَعَ بِقِسْطِهَا",
    regle_pratique: "La visite à Médine était prévue, ou elle est dans l'usage, et l'envoyé n'y est pas allé ? Le pèlerinage compte. Mais il rend la part du prix qui correspond à cette visite. De même pour une ʿoumra promise et non faite.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On calcule la part à rendre d'après le trajet qu'il n'a pas fait."
    },
    explication: "Le pèlerinage se fait à La Mecque et autour. La visite à Médine, pour saluer le Prophète, n'en fait pas partie : sans elle, le pèlerinage est complet. Mais on l'avait payée. Tu commandes un repas avec dessert, et le dessert n'arrive pas : le repas était bon, et pourtant on te rembourse le dessert. Combien ? Le prix du trajet manqué. Et que devient cet argent ? Al-Dardīr laisse le choix : le rendre aux héritiers, ou le donner en aumône pour le défunt, explique al-Dasūqī. Doit-il retourner à Médine pour se rattraper ? Là, les savants ne sont pas d'accord.",
    aqwal: [
      { auteur: "Ibn Abī Zayd (al-Manāsik de Khalīl, par al-Mawwāq)", avis: "La visite lui a été impossible : il rend une part du salaire, à la mesure du trajet de la visite.", statut: "non_precise" },
      { auteur: "Avis rapporté sans attribution (même source)", avis: "Il y retourne, jusqu'à faire la visite.", statut: "non_precise" },
      { auteur: "Al-Moutaytiyya (par al-Ḥaṭṭāb)", avis: "S'il laisse la ʿoumra ou la visite, on retire du salaire ce que l'on estime juste.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَيُجْزِئُ الْحَجُّ », le pèlerinage compte, et l'on reprend « بِعِدْلِهَا مِنْ الْأُجْرَةِ », sa valeur sur le salaire (al-Dardīr). Pour celui qui l'a laissée sans excuse, voir les divergences.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb étend la règle : « وَكَذَا لَوْ شَرَطَ عَلَيْهِ الْعُمْرَةَ بَعْدَ الْحَجِّ فَتَرَكَهَا », de même pour la ʿoumra demandée après le pèlerinage et laissée de côté."
    ],
    divergences: [
      "Il l'a laissée sans excuse. Al-Dasūqī et ʿUlaysh, d'après aṭ-Ṭafī : on lui ordonne d'y retourner, sans désaccord. Al-ʿAdawī : avec ou sans excuse, il rend la part, et on ne lui demande pas d'y retourner."
    ],
    exemple: "Une grève, trois jours de bus arrêtés, puis l'avion du retour. Rosemonde pose une enveloppe sur la table de la cuisine. « Le prix de la route de Médine. Je n'ai pas pu. » Le fils du défunt la pousse du doigt, sans l'ouvrir. « Le pèlerinage, lui, est fait ? » « En entier. » Il hoche la tête, longtemps. « Alors ça, dit-il en prenant l'enveloppe, ce sera pour les pauvres, de sa part. »",
    erreurs_frequentes: [
      "Croire que le pèlerinage est nul sans la visite à Médine.",
      "Garder pour soi le prix d'un trajet que l'on n'a pas fait."
    ],
    termes: [
      { ar: "زِيَارَة", translit: "ziyâra", def: "Visite ; dans le livre du pèlerinage, la visite à Médine pour saluer le Prophète." },
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." },
      { ar: "عُذْر", translit: "ʿoudhr", def: "Excuse : circonstance qui justifie une dispense." }
    ],
    quiz: [
      { q: "L'envoyé n'est pas allé à Médine. Que vaut le pèlerinage ?", choix: ["Il est à refaire", "Il compte pour moitié", "Il compte pour l'envoyé seulement", "Il compte"], bonne: 3, explication: "« فَيُجْزِئُ الْحَجُّ » (al-Dardīr)." },
      { q: "Que rend-il ?", choix: ["Tout le salaire", "La part du prix de la visite", "Rien du tout", "Le prix de l'avion du retour"], bonne: 1, explication: "« أَوْ تَرَكَ الزِّيَارَةَ وَرَجَعَ بِقِسْطِهَا » (Khalīl)." },
      { q: "Mise en situation : le contrat de Sosthène prévoyait le pèlerinage, puis une ʿoumra. Il a fait le pèlerinage, et la ʿoumra lui a été impossible. Que fait-il ?", choix: ["Il garde tout : l'essentiel est fait", "Il refait le pèlerinage", "Il rend la part du prix de la ʿoumra", "Il envoie un ami sans rien dire"], bonne: 2, explication: "« رَجَعَ عَلَيْهِ بِقِسْطِ ذَلِكَ مِنْ الْإِجَارَةِ » (al-Ḥaṭṭāb, d'après al-Moutaytiyya)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "556" },
    alertes: [
      "Texte de Mawāhib (569/1106) : « أَوْ تَرَكَ الزِّيَادَةَ », « le supplément » ; lire « الزِّيَارَةَ », « la visite » (tous les autres) (n° 1981). Le sens change.",
      "Texte de ʿUlaysh (21614/731) : « فَقَالَ ابْنُ زَيْدٍ » ; lire « ابْنُ أَبِي زَيْدٍ » (al-Mawwāq, at-Tawḍīḥ) (n° 2075).",
      "Le mérite de la visite et ses règles seront étudiés plus loin dans le livre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 16 (Shamela 21604, page 566) ; témoins : al-Kharashī et al-ʿAdawī (91/647) ; al-Mawwāq (21611/1110) ; ʿUlaysh (21614/731) ; at-Tawḍīḥ (14442/1003)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-358 */
]);
