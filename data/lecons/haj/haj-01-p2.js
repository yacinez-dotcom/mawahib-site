/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 2 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p1.js — haj-01-02 (être capable de partir), à partir de la fiche 15.
   v1.0 : unité 355 — haj-01-02-15 à -19, et la synthèse haj-01-02-syn (Mawāhib, t. 2, p. 528–546 ; al-Dardīr / al-Dasūqī,
          t. 2, p. 10) (2026-12-31) ; n° 2036 à 2046 ; témoins : al-Kharashī et al-ʿAdawī (91/642–643), al-Mawwāq
          (21611/1093–1098), ʿUlaysh (21614/721–723). Fin de la partie haj-01-02. */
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
  }
  /* FIN-UNITE-355 */
]);
