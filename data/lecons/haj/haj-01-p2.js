/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 2 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p1.js — haj-01-02 (être capable de partir), à partir de la fiche 15 ; haj-01-03 (faire faire le pèlerinage par un autre).
   v1.0 : unité 355 — haj-01-02-15 à -19, et la synthèse haj-01-02-syn (Mawāhib, t. 2, p. 528–546 ; al-Dardīr / al-Dasūqī,
          t. 2, p. 10) (2026-12-31) ; n° 2036 à 2046 ; témoins : al-Kharashī et al-ʿAdawī (91/642–643), al-Mawwāq
          (21611/1093–1098), ʿUlaysh (21614/721–723). Fin de la partie haj-01-02.
   v1.1 : unité 356 — haj-01-03-01 à -07 (Mawāhib, t. 2, p. 546–552 ; al-Dardīr / al-Dasūqī, t. 2, p. 11–12)
          (2026-12-31) ; n° 2047 à 2054 ; témoins : al-Kharashī et al-ʿAdawī (91/643–644), al-Mawwāq (21611/1098–1104),
          ʿUlaysh (21614/724–727). */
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
  }
  /* FIN-UNITE-356 */
]);
