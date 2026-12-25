/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 7 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl zak-01-05 (les marchandises, l'argent confié, les biens légués, l'effet des dettes).
   v1.0 : unité 285 — zak-01-05-05b à -09b, l'objet détruit, les deux marchands, les dettes des clients, le stock (Mawāhib, t. 2,
          p. 321–323 ; al-Dardīr / al-Dasūqī, t. 1, p. 473–475) (2026-12-26) ; n° 1680 à 1686 ; témoins : al-Kharashī et al-ʿAdawī
          (91/550–551), al-Mawwāq (21611/901–905), ʿUlaysh (21614/582–583). */
App.data.ajouterFiches([
  /* Unité 285 — zak-01-05-05b à -09b : l'objet détruit, les deux marchands, les dettes des clients, le stock */
  {
    id: "zak-01-05-05b",
    kitab: "zak", bab: "01", fasl: "05", ordre: 5,
    titre: "Même si quelqu'un l'a détruite et en a remboursé la valeur",
    titre_ar: "وَإِنْ لِاسْتِهْلَاكٍ",
    objectif: "Savoir quoi faire quand quelqu'un détruit ta marchandise et te dédommage.",
    matn: "وَإِنْ لِاسْتِهْلَاكٍ",
    regle_pratique: "Quelqu'un détruit ta marchandise et te verse sa valeur en or ou en argent. C'est comme si tu la lui avais vendue : si une année est passée depuis ton capital, tu donnes la zakât le jour où tu reçois cette somme.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si l'année n'est pas finie le jour où l'on reçoit la somme, on attend qu'elle le soit."
    },
    explication: "La fiche 05 demande une vente. Mais ici, tu n'as rien voulu vendre : un voisin a brisé tes jarres, et il t'en doit le prix. Khalīl répond que cela revient au même. Une marchandise est partie, de l'argent est arrivé. L'échange a eu lieu, même forcé. Et si le voisin te donne un autre objet à la place ? Tout dépend de ce que tu veux en faire. Tu comptes le revendre : il prend la suite de l'ancien, avec la même année. Tu veux le garder pour toi : il sort du commerce. Si tu le vends plus tard, une nouvelle année commencera avec son prix.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, al-Mudawwana (par al-Mawwāq)", avis: "Celui dont on a fait périr une bête destinée à la vente donne la zakât sur l'argent reçu, dès qu'il le touche, si l'année est passée.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « أَيْ وَلَوْ كَانَ الْبَيْعُ جَبْرِيًّا كَاسْتِهْلَاكِ شَخْصٍ عَرْضِ تِجَارَةٍ فَأَخَذَ رَبُّهُ مِنْهُ قِيمَتَهُ عَيْنًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Dardīr propose deux façons de rattacher ces mots : à « vendue contre de l'or ou de l'argent » (05), ou à « achetée ou échangée » (01b). La première vise une somme reçue ; la seconde, un autre objet reçu. Les deux règles sont vraies."
    ],
    exemple: "Jamila a acheté des jarres en mouharram, avec l'argent qu'elle venait de recevoir, et attend un bon prix. Quatorze mois plus tard, un charretier les brise toutes. Il lui verse leur valeur, trente dinars. Elle donne la zakât ce jour-là : trois quarts de dinar.",
    erreurs_frequentes: [
      "Traiter ce dédommagement comme un cadeau, et attendre une nouvelle année.",
      "Croire que seule une vente voulue rend la zakât due."
    ],
    termes: [
      { ar: "اِسْتِهْلَاك", translit: "istihlâk", def: "La perte d'un bien causée par quelqu'un, qui en doit la valeur." },
      { ar: "قِيمَة", translit: "qîma", def: "Valeur d'une chose, payée en argent." }
    ],
    quiz: [
      { q: "On détruit ta marchandise et l'on t'en paie la valeur. À quoi compare-t-on cela ?", choix: ["À un cadeau", "À une vente", "À un prêt", "À un héritage"], bonne: 1, explication: "« وَلَا فَرْقَ بَيْنَ أَنْ تَكُونَ الْمُعَاوَضَةُ اخْتِيَارِيَّةً، أَوْ اضْطِرَارِيَّةً » (al-Kharashī)." },
      { q: "À la place de l'argent, on te donne une étoffe, et tu veux la revendre. Que devient-elle ?", choix: ["Un bien personnel", "Une dette", "Un cadeau", "Une marchandise, à la suite de l'ancienne"], bonne: 3, explication: "« فَإِنْ نَوَى بِهَا التِّجَارَةَ زَكَّى ثَمَنَهَا سَاعَةَ يَبِيعُهَا » (al-Mudawwana, par al-Mawwāq), si l'année est passée." },
      { q: "Tu décides au contraire de garder cette étoffe pour toi. Que dois-tu ?", choix: ["Rien sur l'étoffe", "La zakât chaque année", "La zakât le jour même", "La moitié de sa valeur"], bonne: 0, explication: "« وَإِنْ نَوَى بِهَا حِينَ أَخَذَهَا الْقِنْيَةَ فَلَا شَيْءَ عَلَيْهِ فِيهَا » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Mise en situation : tes étoffes à revendre brûlent par la faute d'un voisin. Il te verse vingt-quatre dinars. Tu avais acheté ces étoffes il y a cinq mois, avec de l'argent reçu ce jour-là. Que fais-tu ?", choix: ["Tu donnes la zakât aussitôt", "Tu ne dois jamais rien", "Tu attends la fin de l'année, dans sept mois", "Tu attends un an à partir d'aujourd'hui"], bonne: 2, explication: "L'année suit celle du capital : « وَإِنْ لَمْ يَمْضِ لَهُ حَوْلٌ فَلَا يُزَكِّيهَا » (al-Mudawwana, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "321" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. La page indiquée est celle des segments voisins.",
      "Les exemples suivent le marchand qui attend un bon prix ; celui qui vend au fil des jours compte cette somme avec le reste, à sa date annuelle (fiche 07).",
      "Les textes ne parlent que de celui qui a détruit l'objet. Ils ne disent rien des assurances d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr, t. 1, p. 474 (Shamela 21604, page 473) ; témoins : al-Kharashī et al-ʿAdawī (91/550) ; al-Mawwāq (21611/901–902) ; ʿUlaysh (21614/582)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-06",
    kitab: "zak", bab: "01", fasl: "05", ordre: 6,
    titre: "Le marchand qui attend un bon prix : la marchandise suit la règle de l'argent prêté",
    titre_ar: "فَكَالدَّيْنِ إنْ رَصَدَ بِهِ السُّوقَ",
    objectif: "Savoir quand et combien de fois paie celui qui garde sa marchandise en attendant que les prix montent.",
    matn: "فَكَالدَّيْنِ إنْ رَصَدَ بِهِ السُّوقَ",
    regle_pratique: "Tu gardes ta marchandise en attendant un bon prix. Tu ne dois rien tant que tu n'as pas vendu, même pendant des années. Quand tes ventes atteignent le minimum, tu donnes la zakât sur leur prix, pour une seule année.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une zakât donnée avant la vente ne compte pas, selon l'avis répandu (Ibn Bashīr)."
    },
    explication: "Les conditions sont réunies : tu as une marchandise. Reste à savoir comment payer. Cela dépend de ta façon de vendre. Le مُحْتَكِر (mouhtakir) guette le marché. Il garde son bien jusqu'à y trouver un gain qui en vaut la peine. Khalīl compare sa marchandise à de l'argent prêté : elle est loin de sa main, et il ne sait pas encore ce qu'elle rapportera. On lui applique donc les règles déjà vues pour le prêt (zak-01-04). Rien avant de toucher l'argent. Ensuite, une seule année, même si l'objet a dormi dix ans. Les petites ventes s'additionnent, même si l'argent des premières est dépensé. Le minimum une fois atteint, chaque nouvelle vente est soumise à la zakât, si petite soit-elle.",
    aqwal: [
      { auteur: "Ibn Bashīr (par al-Dasūqī)", avis: "Une seule année, car la zakât vient avec le gain, et l'objet resté des années n'a rapporté qu'une fois.", statut: "non_precise" },
      { auteur: "Mālik (par an-Nawādir)", avis: "Si les petites ventes sont trop nombreuses pour en retenir les dates, on rattache la dernière à celle qui précède.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « أَيْ لِسَنَةٍ مِنْ أَصْلِهِ مَعَ قَبْضِ ثَمَنِهِ عَيْنًا نِصَابًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Que veut dire « guetter le marché » ? Attendre un gain que l'on juge d'ordinaire valable. L'autre marchand se contente du gain qu'il trouve, et vend parfois sans gain (Ibn ʿAbd al-Salām).",
      "L'argent de la première vente a été perdu sans faute, avant que le minimum soit atteint : les anciens divergent. Ibn al-Qāsim et Ashhab font donner la zakât sur le tout (al-Muqaddimāt). La même question est traitée pour le prêt (zak-01-04-05)."
    ],
    divergences: [],
    exemple: "Nadia achète de l'huile avec quinze dinars et la garde trois ans, car les prix sont bas. Elle vend enfin la moitié pour douze dinars, et les dépense. Deux mois plus tard, elle vend le reste dix dinars. Le total fait vingt-deux. Elle donne la zakât ce jour-là, pour une seule année : cinquante-cinq centièmes de dinar.",
    erreurs_frequentes: [
      "Donner pour chacune des années où la marchandise est restée en réserve.",
      "Oublier les premières ventes, parce que leur argent est dépensé.",
      "Payer avant de vendre, en croyant être quitte."
    ],
    termes: [
      { ar: "مُحْتَكِر", translit: "mouhtakir", def: "Ici, commerçant qui garde sa marchandise en attendant que son prix monte." },
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." }
    ],
    quiz: [
      { q: "Tu as gardé un terrain à revendre pendant six ans, en attendant que les prix montent. Combien d'années de zakât donnes-tu à la vente ?", choix: ["Six", "Cinq", "Aucune", "Une"], bonne: 3, explication: "« فَإِذَا بِيعَ زَكَّى لِسَنَةٍ وَاحِدَةٍ » (at-Talqīn, par al-Mawwāq)." },
      { q: "À quoi Khalīl compare-t-il cette marchandise ?", choix: ["À une récolte", "À de l'argent prêté", "À un troupeau", "À un bijou"], bonne: 1, explication: "« فَإِنَّهُ يُزَكَّى زَكَاةَ الدَّيْنِ » (al-Ḥaṭṭāb)." },
      { q: "Tu as vendu pour treize dinars, dépensés depuis, puis pour neuf. Sur combien donnes-tu ?", choix: ["Neuf", "Treize", "Vingt-deux", "Rien"], bonne: 2, explication: "« زَكَّى جَمِيعَهُ، كَانَ مَا قَبَضَهُ أَوَّلًا قَائِمًا أَوْ كَانَ قَدْ أَنْفَقَهُ » (al-Muqaddimāt, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu as déjà donné la zakât sur vingt-cinq dinars de ventes. Tu vends encore une étoffe du même lot, deux dinars. Que fais-tu ?", choix: ["Tu donnes la zakât sur ces deux dinars", "Rien, c'est trop peu", "Tu attends d'en avoir vingt", "Tu donnes encore sur vingt-cinq"], bonne: 0, explication: "« فَإِذَا اقْتَضَى بَعْدَ تَمَامِ النِّصَابِ شَيْئًا زَكَّاهُ، وَإِنْ قَلَّ » (al-Ḥaṭṭāb) : la même règle vaut pour les ventes." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "321-322" },
    alertes: [
      "Texte : Mawāhib (569/871), citant Ibn Farḥūn, porte « فَإِنْ قَبَضَ دُونَ نِصَابٍ دُونَ ضَمٍّ إلَى مَا يُقْبَضُ بَعْدَهُ », « sans l'ajouter » ; le sens demande l'inverse, comme le disent la suite de la page et al-Muqaddimāt : on l'ajoute (n° 1680).",
      "Texte : Mawāhib (569/872) porte, pour Saḥnūn, « فَيَكْثُرُ كَثْرَةَ الْفَوَائِدِ » ; il parle, semble-t-il, de l'argent nouveau, et non des ventes. Lecture proposée : « وَفِي كَثْرَةِ الْفَوَائِدِ » (n° 1681).",
      "Al-Dardīr porte « السُّوقُ » (n° 1655) et ʿUlaysh « لِمَنْ رَصَدَ » (n° 1666).",
      "Mouhtakir : la fiche ne juge pas l'acte de garder des denrées en attendant la hausse ; elle ne parle que de la zakât.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 473–474 (Shamela 21604, pages 472–473) ; témoins : al-Kharashī et al-ʿAdawī (91/550–551) ; al-Mawwāq (21611/902–903) ; ʿUlaysh (21614/582)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-07",
    kitab: "zak", bab: "01", fasl: "05", ordre: 7,
    titre: "Le marchand qui vend au fil des jours : chaque année, il donne sur son or et son argent",
    titre_ar: "وَإِلَّا زَكَّى عَيْنَهُ",
    objectif: "Reconnaître le marchand qui paie chaque année, et savoir ce qu'il compte d'abord.",
    matn: "وَإِلَّا زَكَّى عَيْنَهُ",
    regle_pratique: "Tu vends au prix du jour et tu rachètes sans cesse, comme un boutiquier. Choisis une date dans l'année. Ce jour-là, tu comptes d'abord ton or et ton argent, bijoux compris. Tu y ajoutes ton stock et ce que l'on te doit (fiches suivantes), puis tu donnes la zakât sur le tout.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Voici le second marchand, le مُدِير (moudîr). Il n'attend pas la hausse. Il vend au prix du jour, parfois sans gain, puis remplace aussitôt ce qu'il a vendu. Son argent n'est presque jamais réuni dans sa main. La Mudawwana cite le marchand de grains, le marchand d'étoffes et celui qui expédie des marchandises d'un pays à l'autre. Comment suivrait-il l'année de chaque étoffe ? C'est impossible. On simplifie donc : une date par an, et l'on compte tout ce jour-là. Khalīl commence par le plus facile, l'or et l'argent en main. Un bijou destiné à la vente se compte à son poids. Le travail de l'orfèvre n'ajoute rien.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana", avis: "Ce marchand se choisit un mois dans l'année pour estimer ses marchandises, et donne la zakât avec l'argent qu'il a.", statut: "non_precise" },
      { auteur: "Ibn ʿĀshir (par al-Dasūqī)", avis: "Les artisans, comme les tisserands et les tanneurs, sont apparemment dans le même cas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَهُوَ الَّذِي يَبِيعُ بِالسِّعْرِ الْوَاقِعِ وَيُخْلِفُهُ بِغَيْرِهِ كَأَرْبَابِ الْحَوَانِيتِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui fait commerce de marchandises et de bijoux estime les premières et pèse les seconds, sans compter la valeur du travail (at-Tawḍīḥ, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "L'artisan qui vend ce qu'il fabrique, comme le cordonnier : Ibn Lubb dit qu'il n'estime pas son travail, et attend un an sur le prix ; ash-Shāṭibī le traite comme un marchand. Al-Dasūqī les accorde : s'il achète une matière qui a de la valeur et la travaille pour la revendre, il est marchand ; s'il ne vend guère que le travail de ses mains, il attend un an sur ce que ce travail lui rapporte."
    ],
    exemple: "Walid tient une boutique d'épices et vend aussi quelques bijoux d'or. Il a choisi le premier rajab. Ce jour-là, il a quatorze dinars en caisse. Ses bijoux pèsent six dinars, même s'ils se vendraient huit. Son stock d'épices vaut quarante dinars. Il compte quatorze, six et quarante : soixante. Il donne un dinar et demi.",
    erreurs_frequentes: [
      "Attendre d'avoir tout vendu pour donner la zakât.",
      "Compter un bijou à son prix de vente, et non à son poids.",
      "Changer de date chaque année pour payer moins."
    ],
    termes: [
      { ar: "مُدِير", translit: "moudîr", def: "Commerçant qui vend et rachète sans cesse, sans attendre que les prix montent." },
      { ar: "حُلِيّ", translit: "houliyy", def: "Bijoux et ornements d'or ou d'argent." }
    ],
    quiz: [
      { q: "Lequel de ces marchands paie chaque année sur l'ensemble ?", choix: ["Celui qui garde un terrain dix ans", "Celui qui a hérité d'une maison", "Le boutiquier qui vend et rachète sans cesse", "Celui qui vend sa voiture"], bonne: 2, explication: "« كُلَّمَا بَاعَ اشْتَرَى » (Mālik, par Ibn Yūnus et al-Ḥaṭṭāb)." },
      { q: "Pourquoi lui fixe-t-on une seule date ?", choix: ["Il ne peut suivre l'année de chaque marchandise", "Il vend trop cher", "Il le demande", "Il ne fait pas de gain"], bonne: 0, explication: "« وَلَا يَقْدِرُ أَنْ يَضْبِطَ أَحْوَالَهُ » (al-Muqaddimāt, par al-Ḥaṭṭāb)." },
      { q: "Il vend aussi des bracelets d'or. Comment les compte-t-il ?", choix: ["À leur prix d'achat", "À leur prix de vente", "Il ne les compte pas", "À leur poids"], bonne: 3, explication: "« وَيُزَكِّي الْحُلِيَّ بِالْوَزْنِ وَلَا يَعْتَبِرُ قِيمَةَ الصِّيَاغَةِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu tiens une boutique de tissus. À ta date, tu as dix dinars en caisse et un stock qui en vaut trente. On ne te doit rien. Que donnes-tu ?", choix: ["Rien, tu n'as que dix dinars", "Un dinar", "Un quart de dinar", "Trois dinars"], bonne: 1, explication: "Dix et trente font quarante, et le quarantième de quarante est un. « فَيُزَكِّي ذَلِكَ مَعَ مَا مَعَهُ مِنْ عَيْنٍ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "322" },
    alertes: [
      "Texte : al-Dasūqī (21604/474), citant la Mudawwana, porte « كَالْخَطَّاطِ », « le calligraphe » ; lire « كَالْحَنَّاطِ », « le marchand de grains », comme al-Ḥaṭṭāb et al-Kharashī (n° 1682).",
      "Il faut avoir touché un peu d'argent dans l'année (fiche 05). Le choix de la date est étudié à la fiche 10b.",
      "Les bijoux de l'exemple sont à vendre ; ceux que l'on porte suivent les fiches zak-01-03-16 et suivantes.",
      "Les textes ne disent rien des stocks, des comptes ni des sociétés d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 474–475 (Shamela 21604, pages 473–474) ; témoins : al-Kharashī et al-ʿAdawī (91/551) ; al-Mawwāq (21611/903) ; ʿUlaysh (21614/582)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-07b",
    kitab: "zak", bab: "01", fasl: "05", ordre: 7,
    titre: "Et sur les sommes d'argent qu'on lui doit, déjà exigibles, s'il espère être payé",
    titre_ar: "وَدَيْنَهُ النَّقْدَ الْحَالَّ الْمَرْجُوَّ",
    objectif: "Savoir si le boutiquier compte l'argent que ses clients lui doivent.",
    matn: "وَدَيْنَهُ النَّقْدَ الْحَالَّ الْمَرْجُوَّ",
    regle_pratique: "Tu tiens boutique, et un client te doit de l'argent pour un achat. Si le délai est passé et que tu espères être payé, tu comptes cette somme en entier à ta date annuelle, comme si elle était dans ta caisse.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Pour l'argent prêté, on attendait d'être remboursé. Pourquoi changer ici ? Parce que cette dette vient du commerce. Elle est un morceau du stock, déjà vendu mais pas encore payé. Le boutiquier la compte donc chaque année. Khalīl pose trois conditions. La dette doit être en or ou en argent. Elle doit être exigible : on peut la réclamer dès aujourd'hui. Enfin, on doit espérer la recouvrer, par exemple parce que le client a de quoi payer. On compte alors tout le montant. Ibn Yūnus l'explique : tu pourrais prendre cette somme maintenant, c'est comme si tu l'avais en main. Même si le client traîne depuis des années, on la compte.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (Ibn al-Mawwāz, par al-Mawwāq)", avis: "Le marchand compte la dette qu'il espère recouvrer, à son montant et non à sa valeur, même si on le fait attendre des années.", statut: "non_precise" },
      { auteur: "Certains savants de l'école (par al-Mawwāq)", avis: "Toute dette, exigible ou non, s'estime comme une marchandise.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « (وَدَيْنَهُ) أَيْ عَدَدَهُ » (al-Dardīr) : on compte le montant, et non une valeur estimée.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Fatima vend des étoffes. À sa date, elle a huit dinars en caisse et un stock de soixante. Trois clients lui doivent douze dinars en tout, et le délai est passé. Ils sont honnêtes et ont de quoi payer. Elle compte huit, soixante et douze : quatre-vingts. Elle donne deux dinars.",
    erreurs_frequentes: [
      "Oublier les achats que les clients n'ont pas encore payés.",
      "Appliquer au boutiquier la règle du prêt, et attendre d'être payé.",
      "Compter de la même façon l'argent prêté à un ami : il suit une autre règle (fiche 10)."
    ],
    termes: [
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." }
    ],
    quiz: [
      { q: "Un client te doit cinq dinars, exigibles, et il paiera. Combien comptes-tu ?", choix: ["Cinq", "Quatre", "La moitié", "Rien avant d'être payé"], bonne: 0, explication: "« وَيَحْسُبُ عَدَدَهُ لَا قِيمَتَهُ » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Pourquoi compter une somme que l'on n'a pas reçue ?", choix: ["Pour punir le client", "Parce qu'elle est petite", "Parce qu'on peut la réclamer tout de suite", "Parce qu'elle est écrite"], bonne: 2, explication: "« لِأَنَّهُ قَادِرٌ الْآنَ عَلَى أَخْذِهِ فَكَأَنَّهُ بِيَدِهِ » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "De quelle dette parle cette fiche ?", choix: ["D'un prêt à un ami", "D'une dette née d'une vente de la boutique", "D'une dot promise", "D'un héritage à venir"], bonne: 1, explication: "« أَيْ الْكَائِنَ مِنْ التِّجَارَةِ » (al-Dasūqī)." },
      { q: "Mise en situation : tu tiens boutique. Un client riche te doit dix dinars depuis deux ans. Il remet toujours au lendemain, mais tu sais qu'il paiera. Que fais-tu à ta date ?", choix: ["Tu ne comptes rien", "Tu comptes cinq dinars", "Tu attends, puis tu comptes une seule année", "Tu comptes les dix dinars, chaque année"], bonne: 3, explication: "« وَإِنْ مَطَلَ بِهِ سِنِينَ لَمْ يَأْخُذْهُ » (Ibn al-Qāsim, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "322" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. La page indiquée est celle des segments voisins.",
      "Al-Dardīr, al-Kharashī et le Mukhtaṣar seul ont d'autres voyelles (n° 1656).",
      "Texte : ʿUlaysh (21614/582) porte « الْمَرْجُوَّ) خُلَاصَةً », « en résumé » ; lire « خَلَاصُهُ », « dont on espère le règlement » (n° 1683).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 474 (Shamela 21604, page 473) ; témoins : al-Kharashī (91/551) ; al-Mawwāq (21611/903) ; ʿUlaysh (21614/582)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-08",
    kitab: "zak", bab: "01", fasl: "05", ordre: 8,
    titre: "Les autres dettes de ses clients, il en estime la valeur, même une denrée payée d'avance",
    titre_ar: "وَإِلَّا قَوَّمَهُ وَلَوْ طَعَامَ سَلَمٍ",
    objectif: "Savoir compter une dette de client qui n'est pas encore exigible, ou qui se paie en marchandise.",
    matn: "وَإِلَّا قَوَّمَهُ وَلَوْ طَعَامَ سَلَمٍ",
    regle_pratique: "Tu tiens boutique. Un client te paiera plus tard, ou te doit une marchandise et non de l'argent. Si tu espères être payé, tu ne comptes pas le montant : tu estimes ce que cette dette vaut aujourd'hui, et tu comptes cette valeur.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Trente dinars que l'on te paiera dans un an ne valent pas trente dinars en main. Si tu voulais céder cette dette aujourd'hui, on t'en donnerait moins. C'est cette valeur que tu comptes : c'est la تَقْوِيم (taqwîm), l'estimation. On imagine ce que l'on tirerait de la dette si tu étais en faillite et que l'on vende tes biens. Khalīl ajoute un cas discuté : la denrée payée d'avance, سَلَم (salam). Tu as versé dix dinars, et l'on te livrera du blé dans six mois. Or on n'a pas le droit de revendre un tel blé avant de l'avoir reçu. L'estimer, n'est-ce pas déjà le vendre ? Non, répond Ibn Yūnus. Donner un prix à une chose n'est pas la céder.",
    aqwal: [
      { auteur: "Abū Bakr ibn ʿAbd ar-Raḥmān, approuvé par Ibn Yūnus", avis: "On estime la denrée payée d'avance ; ce n'est pas une vente.", statut: "mashhur" },
      { auteur: "Al-Ibyānī", avis: "On ne l'estime pas, car ce serait comme la vendre avant de l'avoir reçue, ce qui est défendu.", statut: "qawl" },
      { auteur: "Abū ʿImrān", avis: "On ne donne pas la zakât dessus, car on ne peut pas la vendre.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « إذْ لَيْسَ تَقْوِيمُهُ لِمَعْرِفَةِ قِيمَتِهِ بَيْعًا لَهُ حَتَّى يُؤَدِّيَ إلَى بَيْعِهِ قَبْلَ قَبْضِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Khalīl répond à al-Ibyānī dans at-Tawḍīḥ : on estime bien des choses que l'on n'a pas le droit de vendre, comme un chien que quelqu'un a tué (al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Driss vend des étoffes à un tailleur, trente dinars payables dans dix mois. Sa date arrive. Des marchands lui disent qu'une telle dette se céderait aujourd'hui pour l'équivalent de vingt-sept dinars. Son stock vaut trente-trois dinars. Il compte vingt-sept et trente-trois : soixante. Il donne un dinar et demi.",
    erreurs_frequentes: [
      "Compter en entier une somme qui ne sera due que dans un an.",
      "Ne rien compter, parce que l'on n'a encore rien reçu.",
      "Revendre une denrée payée d'avance avant de l'avoir reçue, sous prétexte qu'on peut l'estimer."
    ],
    termes: [
      { ar: "سَلَم", translit: "salam", def: "Achat payé d'avance : on verse le prix tout de suite, et la marchandise est livrée plus tard." },
      { ar: "تَقْوِيم", translit: "taqwîm", def: "Estimation : dire ce qu'une chose vaut en or ou en argent, sans la vendre." }
    ],
    quiz: [
      { q: "Un client te doit vingt dinars, payables dans huit mois. Que comptes-tu à ta date ?", choix: ["Vingt dinars", "Rien", "Ce que cette dette vaut aujourd'hui", "Dix dinars"], bonne: 2, explication: "« يُزَكِّي قِيمَتَهُ لِأَنَّهَا الَّتِي مَلَكَ مِنْهُ الْآنَ » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "Pourquoi al-Ibyānī refuse-t-il d'estimer une denrée payée d'avance ?", choix: ["Elle peut s'abîmer", "Il y voit une vente avant réception", "Elle ne vaut rien", "Elle appartient au vendeur"], bonne: 1, explication: "« لِأَنَّهُ رَأَى أَنَّ ذَلِكَ كَبَيْعِ الطَّعَامِ قَبْلَ قَبْضِهِ وَهُوَ مَمْنُوعٌ » (al-Ḥaṭṭāb)." },
      { q: "Que lui répond-on ?", choix: ["Estimer n'est pas vendre", "La vente est permise", "Le blé n'est pas une denrée", "On paie en blé"], bonne: 0, explication: "« وَلَيْسَ تَقْوِيمُهُ بَيْعًا لَهُ » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "Mise en situation : tu tiens boutique. Tu as payé d'avance de l'huile, livrable dans trois mois. Elle vaut aujourd'hui quinze dinars, et le vendeur est sûr. Ta date arrive. Que fais-tu ?", choix: ["Tu attends la livraison", "Tu la revends aussitôt", "Tu ne la comptes jamais", "Tu ajoutes quinze dinars à ton compte"], bonne: 3, explication: "« الْمَشْهُورُ أَنَّ الْمُدِيرَ يُقَوِّمُ طَعَامَ السَّلَمِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "322" },
    alertes: [
      "Le « ص » de Mawāhib ne porte que « وَلَوْ طَعَامَ سَلَمٍ ».",
      "Comment estimer ? Al-Dardīr le précise : une marchandise due s'estime en argent ; une somme à terme s'estime d'abord en marchandise, puis cette marchandise en argent. L'exemple donne seulement le résultat.",
      "Khalīl cite aussi, parmi les choses que l'on estime sans pouvoir les vendre, un cas de l'ancien droit de l'esclavage ; la fiche ne garde que l'autre exemple.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 474 (Shamela 21604, page 473) ; témoins : al-Kharashī et al-ʿAdawī (91/551) ; al-Mawwāq (21611/903–904) ; ʿUlaysh (21614/582–583)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-09",
    kitab: "zak", bab: "01", fasl: "05", ordre: 9,
    titre: "De même pour ses marchandises, même si elles ne se vendent plus",
    titre_ar: "كَسِلَعِهِ وَلَوْ بَارَتْ",
    objectif: "Savoir estimer son stock, même quand une partie ne trouve pas d'acheteur.",
    matn: "كَسِلَعِهِ وَلَوْ بَارَتْ",
    regle_pratique: "Tu tiens boutique : chaque année, à ta date, tu estimes tout ce que tu as à vendre et tu donnes la zakât sur cette valeur. Tu prends le prix que tu en tirerais aujourd'hui dans une vente normale. Les articles invendus depuis des années comptent aussi.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le stock est le gros morceau du compte. À quel prix l'estimer ? Ni celui que tu as payé, ni celui d'un homme pressé qui brade. On prend le prix d'une vente ordinaire, ce jour-là. Et l'article qui dort depuis trois ans sur l'étagère ? On pourrait dire que tu es devenu, pour lui, un marchand qui attend. Ibn Nāfiʿ et Saḥnūn le pensent. L'avis répandu est autre : ton intention n'a pas changé, et tu le vendrais demain si un client se présentait. Attendre un beau gain est une chose ; attendre un acheteur, une autre. L'article reste donc dans le stock. Mais on le compte à ce qu'il vaut aujourd'hui, souvent bien moins qu'à l'achat.",
    aqwal: [
      { auteur: "Ibn al-Qāsim", avis: "On estime aussi la marchandise qui ne se vend plus.", statut: "mashhur" },
      { auteur: "Ibn Nāfiʿ et Saḥnūn", avis: "On ne l'estime pas ; elle suit la règle du marchand qui attend un bon prix.", statut: "qawl" },
      { auteur: "Mālik, transmis par Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Le marchand qui n'estime pas, mais donne la zakât chaque fois qu'il touche de l'argent, fait bien ; ce n'est pourtant pas l'usage connu. Ibn al-Qāsim préfère que l'on estime.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « أَيْ كَسَادُهَا لَا يَنْقُلُهَا لِلْقِنْيَةِ وَلَا لِلِاحْتِكَارِ » (al-Dardīr) : ne plus se vendre ne la change ni en bien personnel, ni en marchandise gardée pour la hausse.",
    tarjih_hattab: null,
    tanbihat: [
      "Estimer est-il obligatoire ? Une parole de Mālik laisse penser que non ; mais l'obligation découle des termes de la Mudawwana et d'autres livres (al-Ḥaṭṭāb).",
      "On estime en or ce qui se vend d'ordinaire en or, et en argent ce qui se vend en argent. Si les deux se valent, on choisit (al-Ḥaṭṭāb, d'après adh-Dhakhīra et ash-Shāmil).",
      "Des palmiers achetés pour être revendus s'estiment ; leurs dattes, non, car elles ont leur propre zakât (al-Mudawwana).",
      "On prend de force au marchand une partie de ses marchandises, à titre de taxe : il ne les estime pas. Mais si on l'oblige à en vendre pour payer la taxe, il doit la zakât sur cette vente (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Si la moitié du stock ou plus ne se vend plus, al-Lakhmī et Ibn Yūnus disent que personne ne demande de l'estimer. Ibn Bashīr dit que la divergence reste la même (al-Dasūqī). Al-Dardīr ne fait pas cette distinction."
    ],
    exemple: "Bilal tient une boutique de lampes. Son stock se vendrait soixante-douze dinars. Il a aussi un lot de vieilles lampes, payé vingt dinars il y a quatre ans, dont personne ne veut. On lui en donnerait huit aujourd'hui. Il compte soixante-douze et huit : quatre-vingts. Il donne deux dinars.",
    erreurs_frequentes: [
      "Estimer son stock au prix d'achat.",
      "Laisser de côté les articles qui se vendent mal.",
      "Prendre un prix de liquidation pour payer moins."
    ],
    termes: [
      { ar: "بَوَار", translit: "bawâr", def: "Le fait qu'une marchandise ne trouve plus d'acheteur." },
      { ar: "تَقْوِيم", translit: "taqwîm", def: "Estimation : dire ce qu'une chose vaut en or ou en argent, sans la vendre." }
    ],
    quiz: [
      { q: "À quel prix estimes-tu ton stock ?", choix: ["Au prix d'achat", "Au prix d'une vente ordinaire, ce jour-là", "Au prix d'une vente forcée", "Au prix de l'an dernier"], bonne: 1, explication: "« وَإِنَّمَا يُنْظَرُ إلَى قِيمَتِهَا عَلَى الْبَيْعِ الْمَعْرُوفِ دُونَ بَيْعِ الضَّرُورَةِ » (al-Bājī, par al-Mawwāq)." },
      { q: "Des étoffes dorment dans ta boutique depuis trois ans. Que dit l'avis répandu ?", choix: ["On les estime avec le reste", "On les oublie", "On les donne", "On attend de les vendre"], bonne: 0, explication: "« أَنَّ الْمُدِيرَ يُقَوِّمُ سِلَعَهُ، وَلَوْ بَارَتْ سِنِينَ » (al-Kharashī)." },
      { q: "Quelle différence entre attendre la hausse et ne pas trouver d'acheteur ?", choix: ["Aucune", "Le métal de la marchandise", "Le lieu de vente", "Dans le premier cas, on guette un gain important"], bonne: 3, explication: "« أَنَّ الْمُنْتَظَرَ فِي الِاحْتِكَارِ الرِّبْحُ الَّذِي لَهُ بَالٌ » (al-Kharashī)." },
      { q: "Mise en situation : à ta date, ton stock se vendrait trente-deux dinars. Tu as en plus un lot invendu, acheté quinze dinars, qui en vaut huit aujourd'hui. Tu n'as rien d'autre, sauf quelques dirhams reçus et dépensés dans l'année. Que donnes-tu ?", choix: ["Huit dixièmes de dinar", "Rien", "Un dinar", "Un peu plus d'un dinar, sur quarante-sept"], bonne: 2, explication: "Trente-deux et huit font quarante, dont le quarantième est un. On prend la valeur du jour : « بِمَا تُسَاوِي حِينَ تَقْوِيمِهَا » (al-Bājī, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "322-323" },
    alertes: [
      "Le « ص » de Mawāhib porte « كَسِلْعَةٍ », « comme une marchandise » (n° 1657).",
      "Quelles marchandises compte-t-on ? Celles dont on a payé le prix, et celles que l'on possède depuis un an, même non payées (Ibn Rushd, par al-Dasūqī). L'effet des dettes est étudié aux fiches 23 et suivantes.",
      "Texte : Mawāhib (569/873), citant adh-Dhakhīra, porte « فَيُقَوِّمُ مَا يُبَاعُ بِالذَّهَبِ وَمَا يُبَاعُ غَالِبًا بِالْفِضَّةِ بِالْفِضَّةِ » : il manque des mots sur l'or. Le sens est rétabli d'après ash-Shāmil, cité à la suite (n° 1684).",
      "Texte : al-Mawwāq (21611/904) porte « لَوْ بَارَ مَا بِيَدِ الْمُدِيرِ أَوْ أَكْثَرُ » ; il manque « la moitié de », comme le montre al-Dasūqī (n° 1685).",
      "Texte : ʿUlaysh (21614/583) porte « إنْ تَمَّ الْحُلُولُ وَبَاعَ مِنْهَا بِنَقْدٍ وَإِنْ قَالَ » ; lire « الْحَوْلُ », « l'année », et « وَإِنْ قَلَّ », « même peu » (n° 1686).",
      "La réponse sur la taxe vise les péages de l'époque, à Djeddah ; elle ne dit rien des impôts d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 474–475 (Shamela 21604, pages 473–474) ; témoins : al-Kharashī et al-ʿAdawī (91/551) ; al-Mawwāq (21611/904–905) ; ʿUlaysh (21614/583)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-09b",
    kitab: "zak", bab: "01", fasl: "05", ordre: 9,
    titre: "Mais non la dette qu'il n'espère plus recouvrer",
    titre_ar: "لَا إنْ لَمْ يَرْجُهُ",
    objectif: "Savoir quoi faire d'une dette de client que l'on pense perdue.",
    matn: "لَا إنْ لَمْ يَرْجُهُ",
    regle_pratique: "Un client te doit de l'argent, mais il n'a rien, ou il refuse de payer et tu ne peux l'y forcer. Tu ne comptes pas cette somme à ta date annuelle. Si elle te revient un jour, tu donnes la zakât dessus pour une seule année.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien n'est dû tant que la somme n'est pas reçue."
    },
    explication: "Une dette que l'on n'espère plus recouvrer existe sur le papier, mais pas dans ta main. Al-Kharashī dit qu'elle est « comme si elle n'existait pas ». Le client est ruiné, ou bien il est puissant et injuste, et la justice ne l'atteint pas. Te faire payer chaque année sur cet argent serait te faire payer sur du vide. Et s'il finit par payer ? On compare cette somme à l'argent volé ou perdu que l'on retrouve (zak-01-03-10 et -11) : on donne pour une année, et non pour toutes. Entre la dette sûre et la dette perdue, il y a la dette douteuse. Si tu espères en recouvrer une partie, tu comptes cette partie.",
    aqwal: [
      { auteur: "Avis répandu (al-Kharashī)", avis: "On ne donne pas la zakât sur cette dette ; elle est comme inexistante.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb (par al-ʿAdawī)", avis: "Il est d'un avis contraire.", statut: "qawl" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Si cette dette garde une valeur, la moitié ou le tiers par exemple, on compte cette valeur ; la Mudawwana ne vise que la dette qui n'en a plus aucune.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « بِأَنْ كَانَ عَلَى مُعْدِمٍ أَوْ ظَالِمٍ فَلَا يُقَوِّمُهُ لِيُزَكِّيَهُ حَتَّى يَقْبِضَهُ فَإِنْ قَبَضَهُ زَكَّاهُ لِعَامٍ وَاحِدٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Un client d'Omar lui doit dix dinars. Il a fait faillite et quitté la ville. Omar ne compte plus cette somme. Quatre ans plus tard, l'homme revient et paie. Omar donne la zakât sur ces dix dinars pour une seule année, avec le reste de ses biens.",
    erreurs_frequentes: [
      "Payer chaque année sur de l'argent que l'on ne reverra sans doute jamais.",
      "Déclarer perdue une dette que le client peut payer, pour donner moins.",
      "Donner pour toutes les années passées, quand la somme revient."
    ],
    termes: [
      { ar: "مُعْسِر", translit: "mouʿsir", def: "Débiteur qui n'a pas de quoi payer sa dette." },
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." }
    ],
    quiz: [
      { q: "Un client ruiné te doit sept dinars. Que comptes-tu à ta date ?", choix: ["Rien", "Sept dinars", "Quatorze dinars", "Un quarantième"], bonne: 0, explication: "« فَإِنَّهُ لَا يُزَكِّيهِ وَهُوَ كَالْعَدَمِ » (al-Kharashī)." },
      { q: "Il te paie cinq ans plus tard. Combien d'années de zakât donnes-tu sur cette somme ?", choix: ["Cinq", "Aucune", "Quatre", "Une"], bonne: 3, explication: "« فَإِنْ قَبَضَهُ زَكَّاهُ لِعَامٍ وَاحِدٍ » (al-Dardīr)." },
      { q: "À quoi compare-t-on cet argent qui revient ?", choix: ["À une récolte", "À de l'argent volé ou perdu, puis retrouvé", "À un gain de commerce", "À un trésor"], bonne: 1, explication: "« قِيَاسًا عَلَى الْعَيْنِ الضَّائِعَةِ وَالْمَغْصُوبَةِ » (al-Dardīr)." },
      { q: "Mise en situation : un client te doit trente dinars, exigibles. Ses affaires vont mal, et tu n'espères en revoir que vingt. Que comptes-tu ?", choix: ["Trente", "Rien", "Vingt", "Dix"], bonne: 2, explication: "« زَكَّى قَدْرَ مَا رَجَا » (al-ʿAdawī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "322-323" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. Les pages indiquées sont celles des segments voisins.",
      "Donner pour une seule année est un raisonnement des commentateurs, par comparaison : al-Dardīr le signale (« كَذَا اُسْتُظْهِرَ »).",
      "Al-ʿAdawī ne détaille pas l'avis d'Ibn Ḥabīb.",
      "Croisement : al-Sharḥ al-kabīr, t. 1, p. 475 (Shamela 21604, page 474) ; témoins : al-Kharashī et al-ʿAdawī (91/551) ; al-Mawwāq (21611/904–905) ; ʿUlaysh (21614/583)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-285 */
]);
