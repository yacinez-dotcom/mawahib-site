/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 7 — v1.3
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl zak-01-05 (les marchandises, l'argent confié, les biens légués, l'effet des dettes).
   v1.0 : unité 285 — zak-01-05-05b à -09b, l'objet détruit, les deux marchands, les dettes des clients, le stock (Mawāhib, t. 2,
          p. 321–323 ; al-Dardīr / al-Dasūqī, t. 1, p. 473–475) (2026-12-26) ; n° 1680 à 1686 ; témoins : al-Kharashī et al-ʿAdawī
          (91/550–551), al-Mawwāq (21611/901–905), ʿUlaysh (21614/582–583).
   v1.1 : unité 286 — zak-01-05-10 à -12, le prêt, la date annuelle, le changement d'intention, les outils (Mawāhib, t. 2,
          p. 323–325 ; al-Dardīr / al-Dasūqī, t. 1, p. 475–477) (2026-12-26) ; n° 1687 à 1692 ; témoins : al-Kharashī et al-ʿAdawī
          (91/551–553), al-Mawwāq (21611/905–907), ʿUlaysh (21614/583–586).
   v1.2 : unité 287 — zak-01-05-13 à -18, l'argent confié à un commerçant (Mawāhib, t. 2, p. 325–327 ; al-Dardīr / al-Dasūqī,
          t. 1, p. 477–479) (2026-12-26) ; n° 1693 à 1702 ; témoins : al-Kharashī et al-ʿAdawī (91/553–555), al-Mawwāq
          (21611/907–910), ʿUlaysh (21614/586–590).
   v1.3 : unité 288 — zak-01-05-19 à -24b, la part du commerçant, les dettes et les biens visibles (Mawāhib, t. 2, p. 327–329 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 479–481) (2026-12-26) ; n° 1703 à 1708 ; témoins : al-Kharashī et al-ʿAdawī
          (91/555–556), al-Mawwāq (21611/910–912), ʿUlaysh (21614/590–592). */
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
  },
  /* FIN-UNITE-285 */
  /* Unité 286 — zak-01-05-10 à -12 : le prêt, la date annuelle, l'écart après l'estimation, le changement d'intention, les outils */
  {
    id: "zak-01-05-10",
    kitab: "zak", bab: "01", fasl: "05", ordre: 10,
    titre: "Ni l'argent qu'il a prêté ; selon une autre lecture, il l'estime aussi",
    titre_ar: "أَوْ كَانَ قَرْضًا وَتُؤُوِّلَتْ أَيْضًا بِتَقْوِيمِ الْقَرْضِ",
    objectif: "Savoir si le boutiquier compte l'argent qu'il a prêté.",
    matn: "أَوْ كَانَ قَرْضًا وَتُؤُوِّلَتْ أَيْضًا بِتَقْوِيمِ الْقَرْضِ",
    regle_pratique: "Tu tiens boutique et tu as prêté de l'argent à quelqu'un. Tu ne comptes pas ce prêt à ta date annuelle, même si l'emprunteur a de quoi payer. Quand il te rend l'argent, tu donnes la zakât dessus pour une seule année.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Si tu as tardé exprès à reprendre ton argent pour fuir la zakât, tu la dois pour chaque année."
    },
    explication: "Un client te doit dix dinars, un ami t'en doit dix autres. Tu comptes les premiers (fiche 07b), mais pas les seconds. Pourquoi ? Les dix du client viennent d'une vente : ils travaillent encore pour ta boutique. Les dix de l'ami sont un قَرْض (qard), un prêt. Il te rendra dix, et rien de plus. Cet argent a quitté le commerce et ne peut plus grandir. Il suit donc la règle commune du prêt : une année, une fois remboursé. Khalīl cite aussi une autre lecture de la Mudawwana. Elle parle de « ce qu'on lui doit », sans distinguer. Certains en ont conclu que le marchand estime même ses prêts. Al-Dardīr juge cette lecture faible.",
    aqwal: [
      { auteur: "Première lecture : al-Bājī", avis: "Le marchand n'estime que les dettes nées du commerce, et non le prêt.", statut: "mashhur" },
      { auteur: "Seconde lecture : ʿIyāḍ et Ibn Rushd", avis: "Il estime aussi le prêt, car la Mudawwana parle des dettes en général.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَا يُقَوِّمُهُ لِعَدَمِ النَّمَاءِ فِيهِ فَهُوَ خَارِجٌ عَنْ حُكْمِ التِّجَارَةِ » (al-Dardīr) ; il dit de l'autre lecture : « وَهُوَ ضَعِيفٌ ».",
    tarjih_hattab: null,
    tanbihat: [
      "Le marchand qui tarde à reprendre son prêt pour fuir la zakât la donne pour chaque année, sans divergence (ʿAbd al-Ḥaqq, par at-Tawḍīḥ et al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Bājī dit que personne ne conteste la première lecture. Pourtant, Ibn Rushd trouve que le sens apparent de la Mudawwana est l'autre ; al-Dasūqī et ʿUlaysh le reconnaissent aussi."
    ],
    exemple: "Karim tient une quincaillerie. Il a prêté dix dinars à son frère. Pendant trois ans, à sa date, il compte sa caisse, son stock et les achats à crédit de ses clients, mais pas ces dix dinars. Son frère les rend. Karim donne la zakât dessus pour une seule année, avec le reste de ses biens.",
    erreurs_frequentes: [
      "Traiter le prêt à un ami comme l'achat à crédit d'un client.",
      "Oublier la zakât de l'année où l'argent revient.",
      "Laisser traîner un prêt pour échapper à la zakât."
    ],
    termes: [
      { ar: "قَرْض", translit: "qard", def: "Prêt : remettre une chose à quelqu'un, à charge d'en rendre l'équivalent." },
      { ar: "مُدِير", translit: "moudîr", def: "Commerçant qui vend et rachète sans cesse, sans attendre que les prix montent." }
    ],
    quiz: [
      { q: "Pourquoi le boutiquier ne compte-t-il pas un prêt fait à un ami ?", choix: ["L'ami pourrait refuser", "Cet argent n'est plus dans le commerce", "La somme est trop petite", "Un prêt n'est pas de l'argent"], bonne: 1, explication: "« لِأَنَّهُ لَيْسَ مِنْ مَالِ الْإِدَارَةِ » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "L'ami rend l'argent après quatre ans. Combien d'années de zakât ?", choix: ["Quatre", "Trois", "Aucune", "Une"], bonne: 3, explication: "« فَإِنْ قَبَضَهُ زَكَّاهُ لِعَامٍ وَاحِدٍ » (al-Dardīr)." },
      { q: "Que dit al-Dardīr de la lecture qui fait estimer le prêt ?", choix: ["Elle est faible", "Elle est la meilleure", "Elle fait l'unanimité", "Elle ne concerne que les bijoux"], bonne: 0, explication: "« وَهُوَ ضَعِيفٌ » (al-Dardīr)." },
      { q: "Mise en situation : tu tiens boutique. Ton cousin veut te rendre ton prêt depuis trois ans. Tu lui dis d'attendre, pour ne pas donner la zakât. Que dois-tu quand tu reprends l'argent ?", choix: ["Rien", "La zakât d'une année", "La zakât de chaque année passée", "La moitié de la somme"], bonne: 2, explication: "« فَإِنَّهُ يُزَكِّيهِ لِكُلِّ … سَنَةٍ اتِّفَاقًا » (at-Tawḍīḥ, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "323-324" },
    alertes: [
      "Le « ص » de Mawāhib ne porte que « أَوْ كَانَ قَرْضًا ».",
      "« Mashhūr » pour la première lecture vient d'al-Kharashī : « وَكَذَلِكَ عَلَى الْمَشْهُورِ إذَا كَانَ قَرْضًا ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 475 (Shamela 21604, page 474) ; témoins : al-Kharashī et al-ʿAdawī (91/551) ; al-Mawwāq (21611/905) ; ʿUlaysh (21614/583–584)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-10b",
    kitab: "zak", bab: "01", fasl: "05", ordre: 10,
    titre: "Sa date : celle de son argent de départ, ou une date au milieu ? Deux lectures",
    titre_ar: "وَهَلْ حَوْلُهُ لِلْأَصْلِ أَوْ وَسَطٍ مِنْهُ وَمِنْ الْإِدَارَةِ تَأْوِيلَانِ",
    objectif: "Savoir à quelle date le boutiquier fait son compte annuel.",
    matn: "وَهَلْ حَوْلُهُ لِلْأَصْلِ أَوْ وَسَطٍ مِنْهُ وَمِنْ الْإِدَارَةِ تَأْوِيلَانِ",
    regle_pratique: "Tu ouvres une boutique avec de l'argent que tu avais déjà depuis quelques mois. Ta date annuelle est celle de cet argent, et non celle de l'ouverture : le jour où tu l'as reçu, ou celui où tu as donné la zakât dessus.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Prends l'exemple d'al-Dardīr. Un homme reçoit une somme qui atteint le minimum en mouharram. En rajab, il ouvre boutique avec elle. Quand fera-t-il son compte ? Première lecture de la Mudawwana : en mouharram, car l'argent a commencé son année ce mois-là. Changer de métier ne remet pas l'année à zéro. Seconde lecture : en rabiʿ ath-thânî, à mi-chemin. Al-Lakhmī l'explique par un partage. Compter dès mouharram serait dur pour le marchand, dont l'argent est devenu étoffes. Attendre rajab serait dur pour les pauvres. On coupe donc en deux. Al-Dardīr préfère la première lecture : elle est plus proche de la règle générale et plus prudente.",
    aqwal: [
      { auteur: "Mālik ; lecture d'al-Bājī, préférée par Ibn Yūnus", avis: "L'année du marchand est celle de son argent de départ.", statut: "rajih" },
      { auteur: "Lecture d'al-Lakhmī", avis: "On prend une date au milieu, entre celle de l'argent et celle de l'ouverture.", statut: "qawl" },
      { auteur: "Ashhab (par al-Mawwāq)", avis: "Une nouvelle année commence le jour où l'on ouvre boutique.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَالْأَوَّلُ أَوْفَقُ بِظَاهِرِ الشَّرْعِ وَأَسْلَمُ لِلدِّينِ وَالْعِرْضِ فَيَنْبَغِي الِاعْتِمَادُ عَلَيْهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "L'argent que le marchand a en caisse, s'il atteint le minimum : pour plusieurs commentateurs, il suit toujours la date de départ, et la divergence ne vise que le stock. Ar-Rammāṣī répond qu'elle vise tout ce que compte le marchand (al-Dasūqī).",
      "Al-Māzarī trouve que la seconde lecture est le sens apparent des transmissions (al-Dasūqī, ʿUlaysh)."
    ],
    exemple: "Sofiane reçoit trente dinars en mouharram. Six mois plus tard, en rajab, il achète un fonds d'épicerie. Il garde mouharram comme date. Au mouharram suivant, il compte sa caisse, son stock et les dettes de ses clients. Il n'attend pas rajab.",
    erreurs_frequentes: [
      "Faire partir l'année du jour où l'on ouvre boutique, alors que l'on avait l'argent avant.",
      "Changer de date d'une année à l'autre."
    ],
    termes: [
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." },
      { ar: "تَأْوِيلَانِ", translit: "ta'wîlâni", def: "« Deux interprétations » : deux façons dont les commentateurs ont compris un passage de la Mudawwana." }
    ],
    quiz: [
      { q: "Tu reçois ton argent en safar et tu ouvres boutique en chaʿban. Quelle est ta date, selon l'avis retenu ?", choix: ["Safar", "Chaʿban", "Le premier mouharram", "Ramadan"], bonne: 0, explication: "« أَيْ ابْتِدَاءُ حَوْلِهِ مِنْ يَوْمِ مَلَكَ الْأَصْلَ أَوْ زَكَّاهُ » (al-Dardīr)." },
      { q: "Que propose la seconde lecture ?", choix: ["La date de l'ouverture", "La date de la première vente", "Une date à mi-chemin", "N'importe quelle date"], bonne: 2, explication: "« وَعَلَى الثَّانِي يَكُونُ حَوْلُهُ ابْتِدَاءَ رَبِيعٍ الثَّانِي » (al-Dardīr), entre mouharram et rajab." },
      { q: "Et si tu ouvres boutique le mois même où tu reçois l'argent ?", choix: ["Il n'y a pas de date", "Il faut attendre deux ans", "Les savants divergent", "Tout le monde est d'accord : c'est ce mois"], bonne: 3, explication: "« فَحَوْلُهُ الَّذِي يُقَوِّمُ فِيهِ وَيُزَكِّي الشَّهْرَ الَّذِي مَلَكَ فِيهِ الْأَصْلَ اتِّفَاقًا » (al-Dasūqī)." },
      { q: "Mise en situation : tu donnes la zakât sur ton épargne chaque ramadan. En mouharram, tu emploies cette épargne à ouvrir une librairie. Quand fais-tu ton premier compte ?", choix: ["En mouharram suivant", "En ramadan suivant", "Dès l'ouverture", "Deux ans plus tard"], bonne: 1, explication: "« هُوَ رَأْسُ الْحَوْلِ مِنْ يَوْمِ زَكَّى الْمَالَ قَبْلَ أَنْ يُدِيرَهُ » (al-Bājī, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "323-324" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. Les pages indiquées sont celles des segments voisins.",
      "Texte : ʿUlaysh (21614/584) porte « إنْ مَلَكَ نِصَابًا أَوْ زَكَاةً » ; lire « أَوْ زَكَّاهُ », « ou en a donné la zakât », comme al-Dardīr (n° 1692).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 475 (Shamela 21604, page 474) ; témoins : al-Kharashī (91/551–552) ; al-Mawwāq (21611/905–906) ; ʿUlaysh (21614/584)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-10c",
    kitab: "zak", bab: "01", fasl: "05", ordre: 10,
    titre: "Vendre plus cher que l'estimation ne change rien, sauf pour un bijou dont on avait mal estimé le poids",
    titre_ar: "ثُمَّ زِيَادَتُهُ مُلْغَاةٌ بِخِلَافِ حُلِيِّ التَّحَرِّي",
    objectif: "Savoir s'il faut corriger la zakât quand la vente rapporte plus que prévu.",
    matn: "ثُمَّ زِيَادَتُهُ مُلْغَاةٌ بِخِلَافِ حُلِيِّ التَّحَرِّي",
    regle_pratique: "Tu as estimé ton stock et donné la zakât. Puis tu le vends plus cher : tu ne dois rien de plus. Mais si tu découvres que tu t'étais vraiment trompé, tu donnes sur la différence. C'est le cas d'un bijou serti dont tu avais mal deviné le poids.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Sur la différence due à une erreur certaine, la zakât reste à donner."
    },
    explication: "Tu avais estimé tes étoffes à quarante dinars, et tu as donné un dinar. Un mois après, un client les prend toutes pour cinquante. T'étais-tu trompé ? On n'en sait rien. Les prix ont pu monter, ou ce client en avait très envie. L'estimation était bonne le jour où tu l'as faite, et l'affaire est close. Le bijou serti est différent. Tu ne pouvais pas retirer les pierres ; tu as donc évalué le poids de l'or, sept dinars. Plus tard, on retire les pierres : il y en a neuf. L'or n'a pas grandi entre-temps. Tu t'étais trompé, et cela se voit. Tu donnes sur les deux dinars oubliés.",
    aqwal: [
      { auteur: "Abū ʿImrān (par al-Mawwāq)", avis: "Le surplus de prix est un gain nouveau, venu après un compte terminé. Le bijou ressemble à l'homme qui croyait avoir cent et qui découvre qu'il a deux cents.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا زَكَاةَ فِي هَذِهِ الزِّيَادَةِ » et « فَلِذَا لَوْ تَحَقَّقَ الْخَطَأُ لَمْ تُلْغَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Meriem estime sa vaisselle à soixante dinars et donne un dinar et demi. Trois mois après, la mode change, et elle vend le tout soixante-dix. Elle ne donne rien sur les dix de plus. L'an prochain, à sa date, elle comptera l'argent qui lui reste, comme d'habitude.",
    erreurs_frequentes: [
      "Refaire le calcul de l'année passée après chaque bonne vente.",
      "Garder pour soi une erreur que l'on a clairement découverte."
    ],
    termes: [
      { ar: "تَحَرٍّ", translit: "taharrin", def: "Estimation : chercher le plus probable quand on ne peut pas être sûr." },
      { ar: "تَرْصِيع", translit: "tarsîʿ", def: "Sertissage : fixer des pierres sur un bijou." }
    ],
    quiz: [
      { q: "Tu avais estimé un lot à dix dinars. Tu le vends treize. Que dois-tu sur les trois de plus ?", choix: ["La zakât aussitôt", "La moitié", "Un dinar", "Rien"], bonne: 3, explication: "« لِاحْتِمَالِ ارْتِفَاعِ سُوقٍ أَوْ رَغْبَةِ مُشْتَرٍ » (al-Dardīr)." },
      { q: "Pourquoi le bijou serti suit-il une autre règle ?", choix: ["L'erreur y est certaine", "Il coûte plus cher", "Il est porté", "Il est rare"], bonne: 0, explication: "« فَإِنَّ الزِّيَادَةَ تُزَكَّى لِظُهُورِ الْخَطَأِ قَطْعًا » (al-Kharashī)." },
      { q: "À quoi Abū ʿImrān compare-t-il ce bijou mal évalué ?", choix: ["À un cadeau", "À une récolte", "À celui qui se trompe en comptant son argent", "À un prêt"], bonne: 2, explication: "« لِأَنَّهُ كَمَنْ ظَنَّ أَنَّ مَالَهُ مِائَةً فَإِذَا هُوَ مِائَتَانِ » (Abū ʿImrān, par al-Mawwāq)." },
      { q: "Mise en situation : en faisant ton compte, tu avais oublié une étagère entière, qui valait douze dinars. Tu t'en aperçois le lendemain. Que fais-tu ?", choix: ["Rien, le compte est clos", "Tu donnes la zakât sur ces douze dinars", "Tu attends l'an prochain", "Tu doubles ta zakât"], bonne: 1, explication: "L'erreur est certaine : « فَإِنْ تَحَقَّقَ خَطَؤُهُ فِي تَقْوِيمِهَا فَلَا تُلْغَى وَتَجِبُ زَكَاتُهَا » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "323-324" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. Les pages indiquées sont celles des segments voisins.",
      "L'étagère oubliée est un exemple de notre part, tiré de la règle sur l'erreur certaine.",
      "Pour le bijou serti dont on évalue le poids, voir zak-01-03-23.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 475 (Shamela 21604, page 474) ; témoins : al-Kharashī et al-ʿAdawī (91/552) ; al-Mawwāq (21611/906) ; ʿUlaysh (21614/584)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-10d",
    kitab: "zak", bab: "01", fasl: "05", ordre: 10,
    titre: "Le blé, la marchandise reprise à un acheteur en faillite et l'esclave qui n'a pu racheter sa liberté (droit ancien) restent des marchandises",
    titre_ar: "وَالْقَمْحُ وَالْمُرْتَجَعُ مِنْ مُفْلِسٍ وَالْمُكَاتَبُ يَعْجِزُ كَغَيْرِهِ",
    objectif: "Savoir ce que devient une marchandise vendue, puis revenue chez le marchand.",
    matn: "وَالْقَمْحُ وَالْمُرْتَجَعُ مِنْ مُفْلِسٍ وَالْمُكَاتَبُ يَعْجِزُ كَغَيْرِهِ",
    regle_pratique: "Tu vends une marchandise à crédit, l'acheteur fait faillite et tu la reprends : elle est de nouveau dans ton stock, sans que tu aies à le décider. Le blé que tu as à vendre se compte aussi dans le stock, sauf l'année où tu donnes la zakât sur le grain lui-même.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Khalīl réunit trois choses dont on pourrait douter. La première est le blé. Il doit parfois le dixième, comme récolte. Cette année-là, on ne l'estime pas. Mais s'il est trop peu pour devoir le dixième, ou s'il date d'une récolte déjà payée, il compte comme le reste du stock. La deuxième est l'objet repris à un acheteur en faillite, فَلَس (falas). La vente est défaite, et l'objet redevient ce qu'il était. Une marchandise le reste tant que l'on n'a pas voulu la garder pour soi. La troisième relève du droit ancien : l'esclave acheté pour être revendu, qui n'avait pu payer sa liberté. Même raison : il n'était pas devenu un nouveau bien.",
    aqwal: [
      { auteur: "Avis répandu (al-Dasūqī, ʿUlaysh)", avis: "Reprendre l'objet défait la vente ; il redevient une marchandise sans nouvelle intention.", statut: "mashhur" },
      { auteur: "Avis rapporté sans attribution", avis: "C'est comme une nouvelle vente ; si l'on n'a rien décidé, l'objet est pris pour un bien personnel.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَا يَحْتَاجُ وَاحِدٌ مِنْ هَذِهِ الثَّلَاثَةِ إلَى تَجْدِيدِ نِيَّةِ تِجَارَةٍ ثَانِيًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Certaines copies portent « l'annulation » au lieu de « le blé » : il s'agit alors de l'objet dont la vente a été annulée, par exemple pour un défaut. La règle est la même (al-Dardīr, ʿUlaysh).",
      "Attention à une autre façon de reprendre l'objet : l'acheteur et toi décidez ensemble de revenir sur la vente, إِقَالَة (iqâla), ou il te l'offre. L'objet est alors un bien personnel, tant que tu ne veux pas le revendre (al-Dardīr)."
    ],
    exemple: "Hamid vend à crédit dix lampes à un hôtelier. Quatre mois après, l'hôtelier fait faillite, et Hamid reprend ses lampes. À sa date, il les compte dans son stock avec les autres. Le même jour, il compte aussi quelques sacs de blé achetés pour être revendus.",
    erreurs_frequentes: [
      "Croire qu'un objet repris à un client est un bien personnel.",
      "Donner la même année le dixième d'une récolte et un quarantième de sa valeur."
    ],
    termes: [
      { ar: "فَلَس", translit: "falas", def: "La faillite : l'acheteur ne peut pas payer ce qu'il doit." },
      { ar: "إِقَالَة", translit: "iqâla", def: "Annulation amiable : le vendeur reprend le bien et rend le prix." },
      { ar: "مُكَاتَب", translit: "moukâtab", def: "Esclave qui avait convenu avec son maître de racheter sa liberté par versements." }
    ],
    quiz: [
      { q: "Un client en faillite te rend ta marchandise. Que devient-elle ?", choix: ["Un bien personnel", "Un cadeau", "Une marchandise, comme avant", "Une dette"], bonne: 2, explication: "« وَتَرْجِعُ لِمَا كَانَتْ عَلَيْهِ قَبْلَ الْبَيْعِ مِنْ إدَارَةٍ، أَوْ احْتِكَارٍ » (al-Kharashī)." },
      { q: "Le client n'est pas en faillite, mais regrette son achat. Vous annulez la vente d'un commun accord. Que devient l'objet ?", choix: ["Une marchandise, d'office", "Une aumône", "La propriété des deux", "Un bien personnel, sauf si tu veux le revendre"], bonne: 3, explication: "« بِخِلَافِ رُجُوعِهَا إلَيْهِ بِإِقَالَةٍ » (al-Dardīr)." },
      { q: "Quand n'estime-t-on pas son blé ?", choix: ["Quand il est vieux", "L'année où l'on donne la zakât sur le grain", "Quand il est cher", "Jamais, on l'estime toujours"], bonne: 1, explication: "« فَيُزَكِّي عَيْنُهُ وَلَا يُقَوَّمُ » (al-Dardīr)." },
      { q: "Mise en situation : tu as récolté du blé et donné le dixième l'an dernier. Il t'en reste, à vendre dans ta boutique. Ta date arrive, plus d'un an après avoir donné le dixième. Que fais-tu ?", choix: ["Tu l'estimes avec le stock", "Tu donnes encore le dixième", "Tu l'oublies", "Tu attends de l'avoir vendu"], bonne: 0, explication: "« أَوْ كَانَ فِي غَيْرِ الْعَامِ الَّذِي زُكِّيَتْ عَيْنُهُ فِيهِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "323-324" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. Les pages indiquées sont celles des segments voisins.",
      "L'esclavage n'existe plus en droit : ce troisième cas n'est cité que pour comprendre le texte.",
      "Le texte d'al-Mawwāq est altéré ici (n° 1658).",
      "Texte : al-Dasūqī (21604/475) porte « إلَّا بِنِيَّةِ الْقِيمَةِ », « la valeur » ; lire « إلَّا بِنِيَّةِ الْقِنْيَةِ », « l'usage personnel », comme al-Kharashī (n° 1687).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 475–476 (Shamela 21604, pages 474–475) ; témoins : al-Kharashī et al-ʿAdawī (91/552) ; al-Mawwāq (21611/906) ; ʿUlaysh (21614/584–585)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-10e",
    kitab: "zak", bab: "01", fasl: "05", ordre: 10,
    titre: "L'intention suffit pour garder une marchandise pour soi, mais non pour changer un bien personnel en marchandise",
    titre_ar: "وَانْتَقَلَ الْمُدَارُ لِلِاحْتِكَارِ وَهُمَا لِلْقِنْيَةِ بِالنِّيَّةِ لَا الْعَكْسُ وَلَوْ كَانَ أَوَّلًا لِلتِّجَارَةِ",
    objectif: "Savoir ce qui se passe quand on change d'avis sur un objet.",
    matn: "وَانْتَقَلَ الْمُدَارُ لِلِاحْتِكَارِ وَهُمَا لِلْقِنْيَةِ بِالنِّيَّةِ لَا الْعَكْسُ وَلَوْ كَانَ أَوَّلًا لِلتِّجَارَةِ",
    regle_pratique: "Tu décides de garder pour toi une marchandise de ta boutique : ta décision suffit, elle sort du commerce. L'inverse n'est pas vrai. Vouloir revendre un objet qui te servait n'en fait pas une marchandise : tu ne dois rien avant de l'avoir vendu, puis tu attends un an.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Un changement décidé pour fuir la zakât ne la supprime pas, quand on passe de la boutique à l'attente d'un bon prix (al-Dasūqī)."
    },
    explication: "Imagine une pente. En bas, l'objet qui sert : c'est l'état normal des choses. Au milieu, l'objet que l'on garde en attendant un bon prix. En haut, l'objet que l'on vend au fil des jours. L'intention est une cause légère : elle peut faire descendre, mais elle ne fait pas remonter. Tu retires une lampe de ta boutique pour la garder jusqu'à la hausse : elle descend d'un cran. Tu la poses dans ton salon : elle descend tout en bas. Mais tu ne peux pas la faire remonter par une simple décision, même si elle venait de la boutique.",
    aqwal: [
      { auteur: "Mālik et Ibn al-Qāsim", avis: "L'objet que l'on a gardé pour soi ne redevient pas une marchandise par l'intention, même s'il l'avait été.", statut: "mashhur" },
      { auteur: "Ashhab", avis: "S'il avait été acheté pour le commerce, l'intention suffit à l'y ramener.", statut: "qawl" },
      { auteur: "Transmission d'Ibn al-Jallāb (par al-Dasūqī)", avis: "Même garder une marchandise pour soi ne suffit pas à la sortir du commerce : on donne la zakât.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « لِأَنَّ النِّيَّةَ سَبَبٌ ضَعِيفٌ تَنْقُلُ إلَى الْأَصْلِ وَلَا تَنْقُلُ عَنْهُ وَالْأَصْلُ فِي الْعُرُوضِ الْقِنْيَةُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Passer de l'attente d'un bon prix à la vente au fil des jours : l'intention ne suffit pas, c'est l'avis le plus fort (al-Dasūqī, al-ʿAdawī). Ash-Shāmil dit le contraire.",
      "Un marchand décide, un mois avant sa date, d'attendre la hausse. Ibn al-Qāsim l'accepte. On ne le soupçonne pas de fuir la zakât sur une simple impression ; il faut qu'il l'avoue (al-Dasūqī)."
    ],
    exemple: "Anis vend des tapis. Il en choisit un pour son salon : à sa date, il ne le compte pas. Deux ans plus tard, il déménage et veut le vendre. Le tapis ne revient pas dans le stock pour autant. Il le vend vingt-cinq dinars. Cette somme commence alors son année.",
    erreurs_frequentes: [
      "Compter dans son stock un objet de la maison que l'on songe à vendre.",
      "Déclarer que l'on garde tout pour soi la veille de sa date, puis reprendre le commerce le lendemain."
    ],
    termes: [
      { ar: "قِنْيَة", translit: "qinya", def: "Ce que l'on garde pour son usage, sans vouloir le revendre." }
    ],
    quiz: [
      { q: "Tu décides de vendre l'armoire de ta chambre. Devient-elle une marchandise ?", choix: ["Oui, aussitôt", "Non", "Oui, après un mois", "Oui, si elle est chère"], bonne: 1, explication: "« وَالْمُقْتَنَى لَا يَنْتَقِلُ لِوَاحِدٍ مِنْهُمَا بِالنِّيَّةِ » (al-Dardīr)." },
      { q: "Tu prends une étoffe de ta boutique pour t'en faire un habit. Que faut-il pour qu'elle sorte du commerce ?", choix: ["Un an d'attente", "L'accord d'un juge", "Ta seule décision", "La payer deux fois"], bonne: 2, explication: "« ثُمَّ نَوَى بِهِ الْقِنْيَةَ فَإِنَّ ذَلِكَ يَنْتَقِلُ إلَيْهَا عَلَى الْمَشْهُورِ » (al-Dasūqī)." },
      { q: "Pourquoi l'intention agit-elle dans un sens et non dans l'autre ?", choix: ["Un objet est d'abord fait pour servir", "La vente est interdite", "L'objet perd sa valeur", "Le marchand est seul juge"], bonne: 0, explication: "« وَالْأَصْلُ فِي الْعُرُوضِ الْقِنْيَةُ » (al-Dardīr) : l'intention ramène à cet état, et n'en fait pas sortir." },
      { q: "Mise en situation : tu avais gardé pour toi un vase de ta boutique. Tu changes d'avis et le remets en vente ; il est encore là à ta date. Que fais-tu, selon l'avis retenu ?", choix: ["Tu l'estimes avec le stock", "Tu donnes la zakât de deux ans", "Tu le donnes aux pauvres", "Tu ne le comptes pas"], bonne: 3, explication: "« فَلَا يَنْتَقِلُ عَنْهَا إلَى التِّجَارَةِ ثَانِيًا بِالنِّيَّةِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "323-324" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. Les pages indiquées sont celles des segments voisins.",
      "La pente est une image de notre part.",
      "Garder tout pour soi afin de fuir la zakât : al-Dasūqī, d'après al-ʿAdawī, se demande si l'exception vaut aussi dans ce cas, sans trancher.",
      "Texte : al-Mawwāq (21611/906) porte « لَوْ نَوَى حَرَكَتَهُ », « son mouvement » ; lire « حُكْرَتَهُ », « le garder pour la hausse », comme le cite al-Dasūqī (n° 1689).",
      "Texte : ʿUlaysh (21614/585) porte « لِلْإِرَادَةِ », « la volonté » ; lire « لِلْإِدَارَةِ », « la vente au fil des jours » (n° 1688).",
      "Texte : à la même page, « بِالْمُحْتَكَرِ صِحَّتُهَا فِيهَا » : il manque une négation, comme le montre al-Dardīr : « لِعَدَمِ صِحَّتِهَا » (n° 1690).",
      "Texte : ʿUlaysh (21614/586) porte « إنْ كَانَ أَوَّلًا لِلتَّاجِرِ », « au marchand » ; lire « لِلتِّجَارَةِ », « pour le commerce » (n° 1691).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 476 (Shamela 21604, page 475) ; témoins : al-Kharashī et al-ʿAdawī (91/552) ; al-Mawwāq (21611/906) ; ʿUlaysh (21614/585–586)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-10f",
    kitab: "zak", bab: "01", fasl: "05", ordre: 10,
    titre: "Celui qui pratique les deux commerces à la fois",
    titre_ar: "وَإِنْ اجْتَمَعَ إدَارَةٌ وَاحْتِكَارٌ وَتَسَاوَيَا أَوْ احْتَكَرَ الْأَكْثَرَ فَكُلٌّ عَلَى حُكْمِهِ وَإِلَّا فَالْجَمِيعُ لِلْإِدَارَةِ",
    objectif: "Savoir compter quand on tient boutique et que l'on garde aussi des biens en attendant la hausse.",
    matn: "وَإِنْ اجْتَمَعَ إدَارَةٌ وَاحْتِكَارٌ وَتَسَاوَيَا أَوْ احْتَكَرَ الْأَكْثَرَ فَكُلٌّ عَلَى حُكْمِهِ وَإِلَّا فَالْجَمِيعُ لِلْإِدَارَةِ",
    regle_pratique: "Tu tiens boutique, et tu gardes d'autres marchandises en attendant un bon prix. Compare leurs valeurs. Si ta boutique vaut plus, tu estimes tout chaque année. Si elle vaut autant ou moins, chaque part garde sa règle : la boutique chaque année, le reste à la vente.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Un même homme peut faire les deux métiers : une épicerie au rez-de-chaussée, et un terrain acheté pour le revendre dans cinq ans. Quelle règle suivre ? Selon l'avis répandu, on compare. Le terrain vaut autant que l'épicerie, ou davantage : chacun suit sa voie. L'épicerie est comptée chaque année ; le terrain attend la vente. L'épicerie vaut plus que le terrain : elle l'entraîne avec elle. On estime les deux chaque année. Al-ʿAdawī propose une raison : on aurait eu égard à l'intérêt des pauvres. Et si c'est le terrain qui vaut le plus, il n'entraîne pas l'épicerie. Le grand entraîne donc le petit dans un seul sens.",
    aqwal: [
      { auteur: "Ibn al-Qāsim et ʿĪsā ibn Dīnār", avis: "Si la boutique est la plus grande part, tout suit sa règle ; sinon, chaque part suit la sienne.", statut: "mashhur" },
      { auteur: "Ibn al-Mājishūn", avis: "La petite part suit toujours la grande.", statut: "qawl" },
      { auteur: "Ibn al-Mājishūn (autre avis) et Muṭarrif", avis: "Chaque part suit toujours sa propre règle.", statut: "qawl" },
      { auteur: "Ibn Lubāba, d'après la Mudawwana", avis: "Tout suit toujours la règle de la boutique.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « (وَإِلَّا) إنْ أَدَارَ الْأَكْثَرَ (فَالْجَمِيعُ لِلْإِدَارَةِ) وَيَبْطُلُ حُكْمُ الِاحْتِكَارِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Pour deux parts égales, al-Dasūqī dit que tous sont d'accord : chacune garde sa règle. Il cite pourtant Ibn Lubāba, qui fait tout suivre à la boutique, même dans ce cas.",
      "Ibn Rushd trouve plus logique que chaque part garde toujours sa règle (al-Mawwāq)."
    ],
    exemple: "L'épicerie de Yanis vaut soixante dinars, et il garde vingt dinars d'huile en attendant la hausse. L'épicerie l'emporte : il compte quatre-vingts et donne deux dinars. Sa sœur a une épicerie de soixante et un terrain à revendre qui en vaut cent. Elle donne un dinar et demi sur l'épicerie ; pour le terrain, elle attend la vente.",
    erreurs_frequentes: [
      "Estimer un grand terrain chaque année parce que l'on a aussi une petite boutique.",
      "Laisser de côté un petit lot gardé pour la hausse, alors que la boutique vaut bien plus."
    ],
    termes: [
      { ar: "إِدَارَة", translit: "idâra", def: "Ici, commerce de celui qui vend et rachète sans cesse, au prix du jour." },
      { ar: "اِحْتِكَار", translit: "ihtikâr", def: "Ici, commerce de celui qui garde sa marchandise en attendant que son prix monte." }
    ],
    quiz: [
      { q: "Ta boutique vaut quatre-vingts dinars, et tu gardes pour dix dinars de cuivre jusqu'à la hausse. Que comptes-tu chaque année ?", choix: ["Quatre-vingt-dix", "Quatre-vingts", "Dix", "Rien"], bonne: 0, explication: "« فَإِنَّهُ يُزَكِّي جَمِيعَ عُرُوضِهِ عَلَى حُكْمِ الْإِدَارَةِ » (al-Kharashī)." },
      { q: "Les deux parts ont la même valeur. Que fait-on ?", choix: ["Tout suit la boutique", "Chaque part suit sa règle", "Tout attend la vente", "On ne donne rien"], bonne: 1, explication: "« فَكُلٌّ عَلَى حُكْمِهِ » (Khalīl)." },
      { q: "Quelle raison al-ʿAdawī propose-t-il pour faire tout suivre à la boutique ?", choix: ["Le calcul est plus court", "Le marchand le préfère", "Les prix montent", "L'intérêt des pauvres"], bonne: 3, explication: "« وَلَعَلَّهُ لِمُرَاعَاةِ جَانِبِ الْفُقَرَاءِ » (al-ʿAdawī)." },
      { q: "Mise en situation : ta mercerie vaut quarante dinars. Tu possèdes aussi une maison achetée pour la revendre à la hausse, qui en vaut deux cents. Tu n'as rien d'autre. Que donnes-tu à ta date ?", choix: ["Six dinars", "Rien", "Un dinar", "Cinq dinars"], bonne: 2, explication: "La mercerie seule : un quarantième de quarante. La maison attend la vente : « وَالْمُحْتَكَرَ بَعْدَ بَيْعِهِ عَلَى مَا تَقَدَّمَ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "323-324" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. Les pages indiquées sont celles des segments voisins.",
      "La comparaison porte sur la valeur (ʿUlaysh : « أَيْ: الْعَرْضَانِ قِيمَةُ »).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 476–477 (Shamela 21604, pages 475–476) ; témoins : al-Kharashī et al-ʿAdawī (91/552–553) ; al-Mawwāq (21611/906) ; ʿUlaysh (21614/586)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-11",
    kitab: "zak", bab: "01", fasl: "05", ordre: 11,
    titre: "On n'estime pas les récipients et les outils du commerce",
    titre_ar: "وَلَا تُقَوَّمُ الْأَوَانِي",
    objectif: "Savoir ce que le boutiquier laisse en dehors de son compte.",
    matn: "وَلَا تُقَوَّمُ الْأَوَانِي",
    regle_pratique: "À ta date, tu ne comptes pas ce qui te sert à travailler : récipients, outils, bêtes de transport. Tu ne comptes que ce que tu vends.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Aucune zakât sur ces objets ; mais un troupeau qui atteint le minimum doit la sienne, même s'il sert au transport."
    },
    explication: "Un parfumeur a des flacons à vendre et des jarres pour ranger ses huiles. Les flacons partent avec les clients ; les jarres restent. Le métier à tisser, la balance, la bête qui porte les ballots restent eux aussi. Ils aident à vendre, mais on ne les vend pas. On les traite donc comme un bien personnel. Les savants tardifs en ont discuté : ces objets participent au commerce, mais leur matière ne s'en va pas. L'école a retenu ce second point. Deux exceptions. Un récipient en or ou en argent se compte à son poids. Et un troupeau assez nombreux doit sa propre zakât, comme tout bétail.",
    aqwal: [
      { auteur: "Al-Lakhmī", avis: "Les bœufs de labour et les récipients du commerce sont des biens personnels.", statut: "non_precise" },
      { auteur: "Savants tardifs (Ibn ʿArafa et Ibn Rushd, par al-Ḥaṭṭāb)", avis: "Deux avis sur l'outil du tisserand et les récipients du parfumeur : les estimer, car ils aident au commerce, ou non, car ils demeurent.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لِبَقَاءِ عَيْنِهَا فَأَشْبَهَتْ الْقِنْيَةَ إلَّا أَنْ تَجِبَ الزَّكَاةُ فِي عَيْنِهَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le bateau du marchand : acheté pour être revendu, on l'estime ; acheté pour être loué, on ne l'estime pas (Ibn Rushd, par al-Ḥaṭṭāb, qui n'a pas retrouvé ce passage là où on le situe).",
      "Le marchand a envoyé des marchandises au loin quand sa date arrive. S'il en connaît la valeur, ou peut l'évaluer, il la compte. Sinon, il attend leur retour, puis donne pour toutes les années passées (Ibn Rushd).",
      "Si ce bien lointain lui revient sous forme de marchandises, il les estime à l'arrivée et donne pour l'année ou les années passées (al-Laqānī)."
    ],
    divergences: [],
    exemple: "Zineb fabrique des savons. À sa date, elle compte ses savons, ses huiles à revendre et sa caisse. Elle laisse de côté ses chaudrons, ses moules, sa balance et l'âne qui porte les paniers. Sa voisine vend des chaudrons : elle, au contraire, les compte tous.",
    erreurs_frequentes: [
      "Estimer ses étagères, sa balance ou sa voiture de livraison.",
      "Oublier qu'un même objet compte s'il est à vendre.",
      "Croire que la marchandise partie au loin ne compte plus."
    ],
    termes: [
      { ar: "إِنَاء", translit: "inâ'", def: "Récipient (pluriel : آنِيَة, أَوَانٍ)." }
    ],
    quiz: [
      { q: "Lequel de ces objets un parfumeur compte-t-il à sa date ?", choix: ["Ses jarres de réserve", "Sa balance", "Son âne", "Les parfums à vendre"], bonne: 3, explication: "On laisse de côté « الْأَوَانِيَ الَّتِي يُدِيرُ فِيهَا بِضَاعَتَهُ » (al-Kharashī), et non ce que l'on vend." },
      { q: "Pourquoi n'estime-t-on pas les outils ?", choix: ["Ils s'usent vite", "Ils restent, et ressemblent aux biens personnels", "Ils sont trop chers", "Ils appartiennent aux clients"], bonne: 1, explication: "« لِبَقَاءِ عَيْنِهَا فَأَشْبَهَتْ الْقِنْيَةَ » (al-Dardīr)." },
      { q: "Un marchand achète un bateau pour le louer. Que fait-il à sa date ?", choix: ["Il l'estime", "Il en donne une planche", "Il ne l'estime pas", "Il le vend"], bonne: 2, explication: "« وَإِنْ اشْتَرَاهَا لِلْكِرَاءِ لَمْ يُقَوِّمْهَا » (Ibn Rushd, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : ta date arrive, et tu as envoyé des étoffes dans un autre pays. Ton associé t'écrit qu'elles valent trente dinars. Que fais-tu ?", choix: ["Tu ajoutes trente dinars à ton compte", "Tu ne les comptes jamais", "Tu comptes seulement le transport", "Tu attends trois ans"], bonne: 0, explication: "« فَإِنْ كَانَ يَعْلَمُ قَدْرَهُ أَوْ يَتَوَخَّى ذَلِكَ قَوَّمَهُ » (Ibn Rushd, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "324" },
    alertes: [
      "Les textes citent les récipients, l'outil du tisserand, les chameaux et les bœufs. Les étagères, la voiture et les moules sont des exemples de notre part.",
      "Al-Ḥaṭṭāb et al-Kharashī ajoutent deux cas de l'ancien droit de l'esclavage ; la fiche ne les reprend pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 477 (Shamela 21604, page 476) ; témoins : al-Kharashī et al-ʿAdawī (91/553) ; al-Mawwāq (21611/907) ; ʿUlaysh (21614/586)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-12",
    kitab: "zak", bab: "01", fasl: "05", ordre: 12,
    titre: "Le marchand qui devient musulman : quand commence son année ? Deux avis",
    titre_ar: "وَفِي تَقْوِيمِ الْكَافِرِ لِحَوْلٍ مِنْ إسْلَامِهِ أَوْ اسْتِقْبَالِهِ بِالثَّمَنِ قَوْلَانِ",
    objectif: "Savoir ce que doit un marchand qui entre dans l'islam avec son stock.",
    matn: "وَفِي تَقْوِيمِ الْكَافِرِ لِحَوْلٍ مِنْ إسْلَامِهِ أَوْ اسْتِقْبَالِهِ بِالثَّمَنِ قَوْلَانِ",
    regle_pratique: "Un boutiquier devient musulman. Il ne doit rien pour les années d'avant. Pour la suite, deux avis existent : il estime son stock un an après son entrée dans l'islam, ou il attend un an après avoir reçu le prix de ses ventes. Les textes lus ne tranchent pas.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "La marchandise était là avant l'islam de son propriétaire. Il ne l'a pas achetée comme musulman. Faut-il la traiter comme le stock d'un marchand ordinaire ? Premier avis : oui, à partir du jour de sa conversion. Un an plus tard, il estime son stock, ses créances et sa caisse, comme tout boutiquier. Second avis : non. Ce qu'il en tire ressemble à de l'argent nouveau, comme un cadeau. Son année commence donc quand il reçoit le prix. Khalīl cite les deux sans choisir ; pour ʿUlaysh, il n'a pas trouvé lequel était le plus fort. En revanche, tous sont d'accord pour celui qui garde sa marchandise en attendant la hausse : il attend un an après avoir reçu le prix.",
    aqwal: [
      { auteur: "Muḥammad ibn ʿAbd al-Ḥakam", avis: "L'année du boutiquier part du jour où il est devenu musulman ; il estime alors son stock.", statut: "qawl" },
      { auteur: "Yaḥyā ibn ʿUmar", avis: "Il attend un an à partir de la réception du prix, comme celui qui guette la hausse.", statut: "qawl" }
    ],
    muatamad: "Non tranché : al-Dardīr et al-Dasūqī exposent les deux avis sans choisir. Pour celui qui attend la hausse, l'accord est confirmé : « فَيَسْتَقْبِلُ حَوْلًا بِالثَّمَنِ مِنْ قَبْضِهِ اتِّفَاقًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb rapporte les deux avis d'après Ibn ʿArafa, qui cite Ibn Ḥārith, et n'ajoute rien."
    ],
    divergences: [],
    exemple: "Paul tient une papeterie et devient musulman en rajab. Selon le premier avis, il estime son stock au rajab suivant, avec sa caisse et ce que ses clients lui doivent. Selon le second, chaque somme reçue de la vente de cet ancien stock attend un an avant d'être comptée. Paul demande à un savant quel avis suivre.",
    erreurs_frequentes: [
      "Réclamer à un nouveau musulman la zakât des années passées.",
      "Présenter l'un des deux avis comme le seul."
    ],
    termes: [
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." },
      { ar: "مُدِير", translit: "moudîr", def: "Commerçant qui vend et rachète sans cesse, sans attendre que les prix montent." }
    ],
    quiz: [
      { q: "Un boutiquier devient musulman aujourd'hui. Que doit-il pour les dix années passées ?", choix: ["Dix ans de zakât", "Un an de zakât", "Rien", "La moitié de son stock"], bonne: 2, explication: "Aucun des deux avis ne remonte plus haut que ce jour : « لِحَوْلٍ مِنْ يَوْمِ أَسْلَمَ » (al-Ḥaṭṭāb)." },
      { q: "Selon Ibn ʿAbd al-Ḥakam, de quand part l'année de ce boutiquier ?", choix: ["Du jour de sa conversion", "Du jour où il a ouvert", "Du premier mouharram", "De sa première vente"], bonne: 0, explication: "« حَوْلُ الْمُدِيرِ مِنْ يَوْمِ أَسْلَمَ » (Ibn ʿAbd al-Ḥakam, par al-Mawwāq)." },
      { q: "À quoi le second avis compare-t-il le prix des ventes ?", choix: ["À une dette", "À de l'argent nouveau", "À une récolte", "À un trésor"], bonne: 1, explication: "« لِأَنَّهُ كَالْفَائِدَةِ » (al-Dasūqī)." },
      { q: "Mise en situation : un homme devient musulman. Il possède un terrain acheté pour le revendre à la hausse. Il le vend trois ans après, cent dinars. Que doit-il le jour de la vente ?", choix: ["La zakât d'un an", "La zakât de trois ans", "Les savants divergent", "Rien ; il attend un an après avoir reçu le prix"], bonne: 3, explication: "« فَإِنَّهُ يَسْتَقْبِلُ بِثَمَنِ عُرُوضِهِ حَوْلًا مِنْ يَوْمِ قَبْضِهِ قَوْلًا وَاحِدًا » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "325" },
    alertes: [
      "Le « ص » de Mawāhib ne porte que « وَفِي تَقْوِيمِ الْكَافِرِ ».",
      "Le premier avis suppose, comme pour tout boutiquier, qu'il ait touché un peu d'argent depuis sa conversion (al-Dardīr ; fiche 05).",
      "La divergence porte sur le stock possédé avant la conversion, et non sur ce qu'il achète ensuite : c'est notre lecture du passage. De même, « rien pour les années d'avant » se déduit des deux avis, qui ne remontent ni l'un ni l'autre plus haut que la conversion.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 477 (Shamela 21604, page 476) ; témoins : al-Kharashī et al-ʿAdawī (91/553) ; al-Mawwāq (21611/907) ; ʿUlaysh (21614/586)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-286 */
  /* Unité 287 — zak-01-05-13 à -18 : l'argent confié à un commerçant, ce que donne le propriétaire */
  {
    id: "zak-01-05-13",
    kitab: "zak", bab: "01", fasl: "05", ordre: 13,
    titre: "L'argent confié à un commerçant contre une part du gain : selon Khalīl, son propriétaire donne la zakât chaque année, sur ses autres biens",
    titre_ar: "وَالْقِرَاضُ الْحَاضِرُ يُزَكِّيهِ رَبُّهُ إنْ أَدَارَا أَوْ الْعَامِلُ مِنْ غَيْرِهِ",
    objectif: "Savoir qui donne la zakât sur l'argent confié à un commerçant, et quand.",
    matn: "وَالْقِرَاضُ الْحَاضِرُ يُزَكِّيهِ رَبُّهُ إنْ أَدَارَا أَوْ الْعَامِلُ مِنْ غَيْرِهِ",
    regle_pratique: "Tu confies ton argent à un commerçant qui vend au fil des jours, et vous partagez le gain. Tu dois la zakât sur ta mise et sur ta part du gain. Selon l'avis retenu, tu la donnes quand vous faites vos comptes et que vous vous séparez, pour chaque année passée.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Ce contrat s'appelle قِرَاض (qirâd). L'un apporte l'argent, l'autre son travail, et ils se partagent le gain. Al-Ḥaṭṭāb explique le mot : le propriétaire « coupe » un morceau de son bien et le remet à l'autre. Mais ce morceau lui appartient toujours. C'est donc lui qui en doit la zakât. Quand ? Khalīl dit : chaque année, comme pour une boutique, et en payant avec ses autres biens, pour ne pas entamer la mise. Al-Dasūqī signale pourtant que ce n'est pas l'avis retenu. Tant que les comptes ne sont pas faits, on ne sait pas ce que l'on touchera. On attend donc la séparation. Ce jour-là, on donne pour toutes les années, une par une, comme l'expliquent les fiches 14 à 15b.",
    aqwal: [
      { auteur: "Ibn al-Qāsim et Saḥnūn ; Ibn Rushd ne cite que cet avis", avis: "On ne donne rien avant la séparation ; on donne alors pour toutes les années passées.", statut: "rajih" },
      { auteur: "Ibn Yūnus ; Ibn Ḥabīb, selon al-Lakhmī ; suivi par Khalīl", avis: "Le propriétaire donne chaque année, avant la séparation.", statut: "qawl" },
      { auteur: "Avis rapporté par Ibn Bashīr et Ibn Shās", avis: "On donne après la séparation, pour une seule année.", statut: "qawl" }
    ],
    muatamad: "Différent de Khalīl : « وَالثَّانِي وَهُوَ الْمُعْتَمَدُ أَنَّهُ لَا يُزَكَّى إلَّا بَعْدَ الْمُفَاصَلَةِ وَيُزَكَّى حِينَئِذٍ لِلسِّنِينَ الْمَاضِيَةِ كُلِّهَا » (al-Dasūqī). Al-Dardīr explique l'avis de Khalīl sans l'écarter.",
    tarjih_hattab: null,
    tanbihat: [
      "D'après la lettre de Khalīl, le propriétaire donnerait sur tout l'argent. D'après Ibn Yūnus, seulement sur sa mise et sa part du gain (al-Ḥaṭṭāb) ; al-Dardīr l'explique ainsi.",
      "Ibn Yūnus prévient : celui qui repousse la zakât en attendant les comptes, et dont l'argent se perd, la doit pour chaque année (al-Ḥaṭṭāb). Cela suit son propre avis, où l'on paie chaque année."
    ],
    divergences: [
      "Payer avec ses autres biens, n'est-ce pas ajouter à la mise, ce qui est défendu ? Ibn Yūnus répond que l'ajout défendu est celui que le commerçant reçoit et fait fructifier. Ici, il ne reçoit rien (al-Dasūqī).",
      "At-Tawḍīḥ dit que l'avis de Khalīl est le sens apparent de l'école ; ar-Rammāṣī s'en étonne, puisque Ibn Rushd ne le cite même pas (al-Dasūqī)."
    ],
    exemple: "Idris confie cent dinars à Samir, qui tient une boutique dans la même ville. Ils partageront le gain par moitié. Deux ans plus tard, ils font leurs comptes et se séparent. La mise et la part d'Idris valaient cent dix dinars la première année, cent vingt la seconde. Il donne alors la zakât pour ces deux années.",
    erreurs_frequentes: [
      "Croire que le commerçant doit la zakât sur l'argent qu'on lui a confié.",
      "Oublier les années passées, une fois les comptes faits.",
      "Retirer la zakât de l'argent confié sans l'accord du commerçant."
    ],
    termes: [
      { ar: "قِرَاض", translit: "qirâd", def: "Contrat où l'un confie son argent à un commerçant, et où ils se partagent le gain." },
      { ar: "مُفَاصَلَة", translit: "moufâsala", def: "Séparation des deux associés, une fois les comptes faits." }
    ],
    quiz: [
      { q: "Tu confies cent dinars à un commerçant. Qui doit la zakât sur cette mise ?", choix: ["Toi", "Le commerçant", "Ses clients", "Personne"], bonne: 0, explication: "« يُزَكِّيهِ رَبُّهُ » (Khalīl) : le propriétaire de l'argent." },
      { q: "Selon l'avis retenu, quand la donnes-tu ?", choix: ["Le jour où tu confies l'argent", "Chaque mois", "Quand vous faites vos comptes et vous séparez", "Jamais"], bonne: 2, explication: "« أَنَّهُ لَا يُزَكَّى إلَّا بَعْدَ الْمُفَاصَلَةِ » (al-Dasūqī)." },
      { q: "Khalīl fait payer le propriétaire « avec autre chose ». Pourquoi ?", choix: ["Pour payer davantage", "Pour ne pas entamer l'argent confié", "Parce que le commerçant est pauvre", "Parce que l'or est interdit"], bonne: 1, explication: "« لِئَلَّا يَنْقُصَ الْقِرَاضُ » (al-Dardīr)." },
      { q: "Mise en situation : tu avais confié ton argent à une boutiquière. Vous vous séparez après trois ans. Pour combien d'années donnes-tu, selon l'avis retenu ?", choix: ["Aucune", "Une", "Deux", "Trois"], bonne: 3, explication: "« لِلسِّنِينَ الْمَاضِيَةِ كُلِّهَا » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "325" },
    alertes: [
      "La règle pratique suit le muʿtamad donné par al-Dasūqī, et non la lettre de Khalīl.",
      "Le « ص » de Mawāhib, al-Mawwāq, ʿUlaysh et le Mukhtaṣar seul portent « إنْ أَدَارَ », le propriétaire seul ; al-Dardīr et al-Kharashī, « إنْ أَدَارَا », tous les deux (n° 1659). Al-Ḥaṭṭāb et ʿUlaysh l'expliquent eux aussi par « tous les deux ».",
      "Texte : ʿUlaysh (21614/587) porte « كَالْغَالِبِ », « comme le plus souvent » ; lire « كَالْغَائِبِ », « comme l'argent au loin » (n° 1697). Plus loin, « قَوْلِ ابْنِ الْقَاسِمِ سَحْنُونٌ » : il manque « avec », comme chez al-Dasūqī (n° 1698).",
      "Texte : al-Mawwāq (21611/908) porte « لَا يُزَكِّي الْعَالَمُ حِصَّتَهُ », « le savant » ; lire « الْعَامِلُ », « le commerçant » (n° 1696).",
      "Les textes ne parlent ni des banques, ni des fonds, ni des actions d'aujourd'hui : on ne peut pas tirer de cette fiche une règle pour eux.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 477–478 (Shamela 21604, pages 476–477) ; témoins : al-Kharashī et al-ʿAdawī (91/553) ; al-Mawwāq (21611/907–908) ; ʿUlaysh (21614/586–587)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-14",
    kitab: "zak", bab: "01", fasl: "05", ordre: 14,
    titre: "Si cet argent est au loin, il attend, puis donne d'abord pour l'année du retour",
    titre_ar: "وَصَبَرَ إنْ غَابَ فَيُزَكِّي لِسَنَةِ الْفَصْلِ مَا فِيهَا",
    objectif: "Savoir quoi faire quand l'argent confié est parti au loin, sans nouvelles.",
    matn: "وَصَبَرَ إنْ غَابَ فَيُزَكِّي لِسَنَةِ الْفَصْلِ مَا فِيهَا",
    regle_pratique: "Ton argent est au loin avec le commerçant, et tu ne sais pas ce qu'il devient. Tu attends, même des années. Quand il revient, ou que tu en as des nouvelles sûres, tu donnes d'abord la zakât sur ce qu'il y a cette année-là, puis pour les années d'avant.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si l'argent s'est perdu avant de revenir, aucune zakât n'est due dessus."
    },
    explication: "Un commerçant part en voyage avec ton argent. Est-il encore là ? A-t-il doublé, ou coulé avec le bateau ? Tu l'ignores. On ne te demande pas de payer sur une supposition. Le commerçant ne paie pas non plus à ta place. Tu as peut-être des dettes qui te dispensent, ou tu es peut-être mort sans qu'il le sache. Il ne peut le faire que si tu le lui as demandé, ou si l'autorité l'y oblige. Cela te sera alors compté. Au retour, on règle tout. Khalīl parle de « l'année de la séparation », mais les commentateurs précisent : c'est l'année où l'argent est revenu, même si votre contrat continue. On commence par elle, car c'est la seule que tu vois de tes yeux.",
    aqwal: [
      { auteur: "Mālik (Ibn al-Qāsim, al-Wāḍiḥa et al-Lakhmī, par Ibn ʿArafa)", avis: "Si le commerçant est loin, le propriétaire ne donne rien avant de savoir ou de voir l'argent revenir. Si tout est perdu, rien n'est dû.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Le commerçant peut payer si le propriétaire l'en charge, ou si on l'y oblige ; on le retire de la mise.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (وَصَبَرَ) رَبُّهُ بِزَكَاتِهِ وَلَوْ سِنِينَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Kāfī interdit au commerçant de donner la zakât en l'absence du propriétaire, à cause d'une dette ou d'un décès possibles (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Par quelle année commencer ? Al-Dardīr commence par celle du retour. Ar-Rammāṣī répond qu'Ibn Rushd et d'autres commencent par la première. Pour al-Dasūqī, le résultat est le même ; ʿUlaysh montre un cas où il change : quand la somme a augmenté chaque année.",
      "Et si le propriétaire paie sans attendre ? Al-Dasūqī pense que cela compte. S'il a donné trop peu, il complète. S'il a donné trop, il peut reprendre le surplus au pauvre, si celui-ci l'a encore ; al-ʿAdawī rapporte l'avis contraire."
    ],
    exemple: "Khalid confie son argent à un marchand qui part outre-mer. Pendant trois ans, aucune lettre. Khalid ne donne rien sur cet argent. Le marchand revient : la mise de Khalid et sa part du gain font quatre-vingts dinars. Khalid donne deux dinars pour cette année. Puis il regarde les deux années précédentes.",
    erreurs_frequentes: [
      "Payer chaque année sur une somme que l'on imagine.",
      "Croire que l'on ne doit rien pour les années d'absence.",
      "Pour le commerçant : donner la zakât du propriétaire sans son accord."
    ],
    termes: [
      { ar: "قِرَاض", translit: "qirâd", def: "Contrat où l'un confie son argent à un commerçant, et où ils se partagent le gain." }
    ],
    quiz: [
      { q: "Tu n'as aucune nouvelle de ton argent confié. Que fais-tu à ta date ?", choix: ["Tu donnes sur la mise", "Tu attends", "Tu donnes le double", "Tu reprends ta parole"], bonne: 1, explication: "« فَإِنَّ رَبَّهُ يَصْبِرُ إلَى أَنْ يَرْجِعَ إلَيْهِ مَالُهُ، أَوْ يَعْلَمَ أَمْرَهُ » (al-Kharashī)." },
      { q: "Que signifie ici « l'année de la séparation » ?", choix: ["L'année du contrat", "L'année du départ", "L'année d'un divorce", "L'année où l'argent revient"], bonne: 3, explication: "« أَيْ عَنْ سَنَةِ الْحُضُورِ وَلَوْ لَمْ يَحْصُلْ مُفَاصَلَةٌ » (al-Dardīr)." },
      { q: "Pourquoi le commerçant ne paie-t-il pas à ta place ?", choix: ["Tu as peut-être des dettes, ou tu es peut-être mort", "Il est trop pauvre", "Il n'est pas musulman", "Il gagne trop peu"], bonne: 0, explication: "« لِاحْتِمَالِ دَيْنِ رَبِّهِ، أَوْ مَوْتِهِ » (al-Kharashī)." },
      { q: "Mise en situation : après quatre ans sans nouvelles, tu apprends que le bateau a coulé avec tout ton argent confié. Que dois-tu dessus ?", choix: ["Quatre ans de zakât", "Un an de zakât", "Rien", "La moitié de la mise"], bonne: 2, explication: "« فَإِنْ تَلِفَ فَلَا زَكَاةَ » (Ibn ʿArafa, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "325" },
    alertes: [
      "Le « ص » de Mawāhib ne porte que « وَصَبَرَ إنْ غَابَ ».",
      "Al-Mawwāq et le Mukhtaṣar seul portent « الْفَضْلِ », « le surplus », au lieu de « الْفَصْلِ », « la séparation » (n° 1660).",
      "« La seule que tu vois de tes yeux » est une explication de notre part.",
      "Le commerçant vend ici au fil des jours ; s'il attend la hausse, voir la fiche 16.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 478 (Shamela 21604, page 477) ; témoins : al-Kharashī et al-ʿAdawī (91/553–554) ; al-Mawwāq (21611/908–909) ; ʿUlaysh (21614/587–588)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-15",
    kitab: "zak", bab: "01", fasl: "05", ordre: 15,
    titre: "Pour les années d'avant : ce qui dépassait ne compte pas ; ce qui était moindre compte tel quel",
    titre_ar: "وَسَقَطَ مَا زَادَ قَبْلَهَا وَإِنْ نَقَصَ فَلِكُلٍّ مَا فِيهَا",
    objectif: "Calculer la zakât des années où l'argent confié était au loin.",
    matn: "وَسَقَطَ مَا زَادَ قَبْلَهَا وَإِنْ نَقَصَ فَلِكُلٍّ مَا فِيهَا",
    regle_pratique: "Ton argent revient après plusieurs années. S'il y avait plus les années d'avant, tu ne comptes pas ce surplus : tu prends la somme d'aujourd'hui, moins la zakât que tu viens de donner. S'il y avait moins, tu prends pour chaque année ce qu'il y avait.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si la zakât d'une année fait descendre la somme sous le minimum, on ne doit plus rien pour les autres."
    },
    explication: "Deux cas simples. Premier cas : la somme a fondu. Elle valait soixante dinars au loin, il en revient quarante. Les vingt autres, tu ne les as jamais touchés, et tu n'en as pas profité. On ne te fait rien payer dessus. Tu donnes donc sur quarante, puis, pour l'année d'avant, sur ce qui reste une fois la première zakât retirée. Second cas : la somme a grandi. Elle valait vingt-cinq, puis trente, et il revient quarante. Chaque année compte pour ce qu'elle était. On ne te fait pas payer, pour le passé, sur un gain qui n'existait pas encore. Dans les deux cas, on retient ce qui te charge le moins.",
    aqwal: [
      { auteur: "Saḥnūn (par al-Mawwāq)", avis: "Cent, puis deux cents, puis trois cents : on donne sur ce qu'il y avait chaque année. S'il ne revient que cent, on donne sur cent pour chaque année. On retire toujours ce que la zakât a pris.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (وَسَقَطَ مَا زَادَ قَبْلَهَا) لِأَنَّهُ لَمْ يَصِلْ لَهُ وَلَمْ يَنْتَفِعْ بِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On tient compte de ce que la zakât retire à la somme, dans tous ces cas, comme le disent al-Lakhmī et Ibn Yūnus (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "La somme a grandi chaque année : al-Dasūqī prend le total de chaque année sans rien retirer. Saḥnūn retire la zakât déjà donnée, et ʿUlaysh fait de même s'il suit l'ordre d'Ibn Rushd, en commençant par la première année."
    ],
    exemple: "Trois ans d'absence. L'argent de Nora valait cinquante dinars, puis quarante-cinq ; il en revient quarante. Pour cette année, elle donne un dinar. Pour l'année d'avant, elle compte trente-neuf dinars, et pour la première, un peu plus de trente-huit. En tout, un peu moins de trois dinars.",
    erreurs_frequentes: [
      "Payer sur un gain qui a disparu avant de revenir.",
      "Compter toutes les années sur la somme d'aujourd'hui, quand elle a grandi."
    ],
    termes: [
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Il y avait soixante dinars au loin l'an dernier ; il en revient quarante. Que fais-tu des vingt disparus ?", choix: ["Tu donnes la zakât dessus", "Tu les réclames", "Tu en donnes la moitié", "Tu ne les comptes pas"], bonne: 3, explication: "« لِأَنَّ الزَّائِدَ لَمْ يَصِلْ إلَى يَدِهِ فَلَمْ يَنْتَفِعْ بِهِ » (al-Kharashī)." },
      { q: "Trente dinars la première année, quarante la deuxième, cinquante au retour. Sur combien donnes-tu pour la première ?", choix: ["Cinquante", "Trente", "Quarante", "Rien"], bonne: 1, explication: "« وَيُزَكِّي فِي السَّنَةِ الْأُولَى ثَلَاثِينَ » (al-Kharashī)." },
      { q: "Pourquoi l'année d'avant se calcule-t-elle sur un peu moins, quand la somme a fondu ?", choix: ["L'or a perdu son poids", "On offre une remise", "La zakât déjà donnée a réduit la somme", "Le commerçant prend sa part"], bonne: 2, explication: "« وَيُعْتَبَرُ نَقْصُ الزَّكَاةِ فِي ذَلِكَ كُلِّهِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : vingt et un dinars sont restés cinq ans au loin, sans changer. Ils reviennent, et tu n'as rien d'autre. Pour combien d'années donnes-tu ?", choix: ["Deux", "Cinq", "Trois", "Une"], bonne: 0, explication: "Après deux zakâts, il reste un peu moins de vingt dinars : le minimum n'est plus atteint. « وَسَقَطَتْ زَكَاةُ ثَلَاثِ سِنِينَ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "325" },
    alertes: [
      "Le « ص » de Mawāhib ne porte que le début, « وَسَقَطَ مَا زَادَ قَبْلَهَا », suivi de « إلَى آخِرِهِ ».",
      "Calcul de l'exemple : 40 × 1/40 = 1 ; 39 × 1/40 = 0,975 ; 38,025 × 1/40 ≈ 0,951 ; total ≈ 2,93.",
      "Vingt et un dinars : 21 − 0,525 = 20,475 ; 20,475 − 0,512 ≈ 19,96, moins de vingt.",
      "Texte : ʿUlaysh (21614/588) porte « زَكَاةً لِسَنَتَيْنِ » ; lire « زَكَّاهُ لِسَنَتَيْنِ », « il en donne la zakât pour deux ans » (n° 1700).",
      "Texte : al-ʿAdawī (91/554), dans l'exemple d'al-Kharashī, porte « عَنْ مِائَتَيْنِ إلَّا سِتَّةَ دَنَانِيرَ » ; il manque « et cinquante », comme chez al-Dasūqī (n° 1699).",
      "Texte : al-Mawwāq (21611/909) porte « لَا مَا حَطَّتْ الزَّكَاةُ » ; lire « إلَّا مَا », « sauf ce que la zakât a pris », comme plus haut sur la page (n° 1702).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 478–479 (Shamela 21604, pages 477–478) ; témoins : al-Kharashī et al-ʿAdawī (91/554) ; al-Mawwāq (21611/908–909) ; ʿUlaysh (21614/587–588)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-15b",
    kitab: "zak", bab: "01", fasl: "05", ordre: 15,
    titre: "Si la somme a monté puis baissé, l'année la plus basse sert aussi pour celles d'avant",
    titre_ar: "وَأَزْيَدَ وَأَنْقَصَ قُضِيَ بِالنَّقْصِ عَلَى مَا قَبْلَهُ",
    objectif: "Calculer quand la somme au loin a baissé, puis remonté avant de revenir.",
    matn: "وَأَزْيَدَ وَأَنْقَصَ قُضِيَ بِالنَّقْصِ عَلَى مَا قَبْلَهُ",
    regle_pratique: "La somme au loin a été forte, puis a baissé, puis est remontée avant de te revenir. Pour l'année du retour, tu comptes ce qui revient. Pour l'année la plus basse, tu comptes ce qu'il y avait, et tu prends la même somme pour les années d'avant.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Al-Kharashī donne des nombres faciles. Première année : cinquante dinars. Deuxième : trente. Troisième, celle du retour : quarante. Commence par la fin. Pour la troisième, tu comptes quarante. Pour la deuxième, trente. Et pour la première ? Il y avait bien cinquante. Mais vingt ont disparu l'année suivante, sans jamais arriver dans ta main. On ne compte donc que trente. L'année basse agit comme une porte étroite : rien de plus grand, venu d'avant, ne passe à travers. Elle n'agit que vers le passé. Si l'année basse est la première, elle ne change rien aux années suivantes.",
    aqwal: [],
    muatamad: "Confirmé : « فَيُزَكِّي سَنَةَ الْفَصْلِ عَنْ أَرْبَعِمِائَةِ وَعَنْ اللَّتَيْنِ قَبْلَهَا مِائَتَيْنِ مِائَتَيْنِ » (al-Dardīr), pour cinq cents, puis deux cents, puis quatre cents.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-ʿAdawī étend la règle à un cas voisin, d'après al-Ujhūrī : trente, puis vingt-cinq, puis quarante au retour. L'année du retour dépasse toutes les autres ; on compte pourtant vingt-cinq pour les deux premières."
    ],
    exemple: "L'argent d'Ilyes valait soixante dinars la première année, vingt-quatre la deuxième, et il en revient quarante-huit la troisième. Il compte quarante-huit pour la troisième, vingt-quatre pour la deuxième, et vingt-quatre pour la première, au lieu de soixante. Il donne un dinar et cinquième, puis deux fois six dixièmes de dinar : deux dinars et deux cinquièmes.",
    erreurs_frequentes: [
      "Prendre la moyenne des trois années.",
      "Étendre l'année basse aux années qui la suivent."
    ],
    termes: [
      { ar: "قِرَاض", translit: "qirâd", def: "Contrat où l'un confie son argent à un commerçant, et où ils se partagent le gain." }
    ],
    quiz: [
      { q: "Cinquante la première année, trente la deuxième, quarante au retour. Sur combien donnes-tu pour la première ?", choix: ["Cinquante", "Quarante", "Trente", "Rien"], bonne: 2, explication: "« وَعَنْ الْأُولَى ثَلَاثِينَ أَيْضًا » (al-Kharashī)." },
      { q: "Et pour l'année du retour ?", choix: ["Quarante", "Trente", "Cinquante", "Cent vingt"], bonne: 0, explication: "« فَإِنَّهُ يُزَكِّي لِسَنَةَ الِانْفِصَالِ أَرْبَعِينَ » (al-Kharashī)." },
      { q: "Pourquoi l'année basse compte-t-elle aussi pour les années d'avant ?", choix: ["Pour simplifier le calcul", "Pour punir le commerçant", "Parce que l'or avait baissé", "Parce que le surplus n'est jamais arrivé au propriétaire"], bonne: 3, explication: "« لِأَنَّ الزَّائِدَ لَمْ يَصِلْ لِرَبِّ الْمَالِ وَلَا انْتَفَعَ بِهِ » (al-Dardīr)." },
      { q: "Mise en situation : ton argent au loin valait vingt-quatre dinars la première année, soixante la deuxième, et il en revient quarante-huit. Sur combien donnes-tu pour la première année ?", choix: ["Soixante", "Vingt-quatre", "Quarante-huit", "Trente-six"], bonne: 1, explication: "L'année basse est ici la première : on compte ce qu'il y avait. Même cas chez al-Dasūqī : « وَيُزَكِّي عَنْ مِائَتَيْنِ لِلْعَامِ الْأَوَّلِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "325" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb ; la fiche suit al-Dardīr. La page indiquée est celle des segments voisins.",
      "Aucun avis nommé dans les textes lus : al-Dardīr et les témoins donnent la règle et les exemples.",
      "La « porte étroite » est une image de notre part.",
      "Calcul de l'exemple : 48/40 = 1,2 ; 24/40 = 0,6 ; 1,2 + 0,6 + 0,6 = 2,4. La zakât déjà donnée ne change rien ici : il reste toujours plus de vingt-quatre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 479 (Shamela 21604, page 478) ; témoins : al-Kharashī et al-ʿAdawī (91/554) ; al-Mawwāq (21611/908–909) ; ʿUlaysh (21614/589)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-16",
    kitab: "zak", bab: "01", fasl: "05", ordre: 16,
    titre: "Si ce commerçant attend un bon prix, l'argent confié suit la règle de l'argent prêté",
    titre_ar: "وَإِنْ احْتَكَرَا أَوْ الْعَامِلُ فَكَالدَّيْنِ",
    objectif: "Savoir ce que l'on doit quand le commerçant garde la marchandise en attendant la hausse.",
    matn: "وَإِنْ احْتَكَرَا أَوْ الْعَامِلُ فَكَالدَّيْنِ",
    regle_pratique: "Le commerçant à qui tu as confié ton argent attend un bon prix pour vendre. Tu ne donnes rien avant d'avoir repris ton argent. Tu donnes alors la zakât pour une seule année, même s'il l'a gardé longtemps.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Tu connais déjà cette règle : c'est celle de la marchandise que l'on garde pour la hausse (fiche 06). Elle s'applique ici à travers les mains d'un autre. L'argent est chez lui, sous forme d'objets qui attendent leur prix. Même s'il les vend, tu n'as encore rien repris. Tu attends donc la séparation, puis tu donnes une fois. Une nuance quand tu fais toi-même du commerce avec d'autres biens. On compare alors, comme en fiche 10f. Si tu tiens une boutique qui vaut plus que l'argent confié, elle l'entraîne : tu l'estimes chaque année avec elle, si tu sais ce qu'il devient. Si l'argent confié vaut autant ou davantage, il garde sa règle.",
    aqwal: [
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Si tous deux attendent la hausse, ou si le commerçant seul l'attend et tient la plus grande part, le propriétaire donne au retour, pour un an.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par adh-Dhakhīra et al-Ḥaṭṭāb)", avis: "Si le propriétaire tient boutique et que le commerçant attend la hausse, le propriétaire estime l'argent confié et sa part du gain.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « أَنَّهُ إنَّمَا يُزَكِّيهِ بَعْدَ قَبْضِهِ لِسَنَةٍ وَاحِدَةٍ وَلَوْ أَقَامَ أَعْوَامًا » (al-Dardīr).",
    tarjih_hattab: "Il relève que la parole d'Ibn al-Qāsim contredit la phrase de Khalīl, prise sans condition. Il la ramène à la comparaison des deux parts : « فَهُوَ جَارٍ عَلَى مَا تَقَدَّمَ مِنْ اجْتِمَاعِ الْإِدَارَةِ وَالْحُكْرَةِ ».",
    tanbihat: [
      "L'année se termine alors que l'argent est encore en pièces, avant que le commerçant l'ait employé : le propriétaire donne la zakât dessus. S'il en a déjà employé une partie, le propriétaire attend d'avoir repris son argent (Saḥnūn, par adh-Dhakhīra)."
    ],
    divergences: [],
    exemple: "Lamia confie cinquante dinars à un marchand de bois. Il achète des planches et attend quatre ans que les prix montent. Il vend, ils se séparent, et Lamia reprend soixante dinars, sa part du gain comprise. Elle donne un dinar et demi, une seule fois.",
    erreurs_frequentes: [
      "Donner chaque année sur des planches qui attendent leur prix.",
      "Confondre avec le commerçant qui vend au fil des jours : là, on donne pour chaque année (fiche 13)."
    ],
    termes: [
      { ar: "اِحْتِكَار", translit: "ihtikâr", def: "Ici, commerce de celui qui garde sa marchandise en attendant que son prix monte." },
      { ar: "قِرَاض", translit: "qirâd", def: "Contrat où l'un confie son argent à un commerçant, et où ils se partagent le gain." }
    ],
    quiz: [
      { q: "Le commerçant attend la hausse pendant cinq ans. Combien d'années de zakât donnes-tu au retour ?", choix: ["Cinq", "Quatre", "Aucune", "Une"], bonne: 3, explication: "« فَإِنَّ رَبَّهُ لَا يُزَكِّيهِ إلَّا لِسَنَةٍ وَاحِدَةٍ بَعْدَ قَبْضِهِ لَهُ » (al-Kharashī)." },
      { q: "Il a vendu, et l'argent est dans sa caisse. Tu ne l'as pas encore repris. Que dois-tu ?", choix: ["La zakât tout de suite", "La moitié", "Rien encore", "Une année par vente"], bonne: 2, explication: "« أَنَّهُ لَا يُزَكِّيهِ قَبْلَ رُجُوعِهِ لِرَبِّهِ بِالِانْفِصَالِ وَلَوْ نَضَّ بِيَدِ الْعَامِلِ » (al-Dardīr)." },
      { q: "Tu tiens une boutique qui vaut plus que l'argent confié. Que se passe-t-il ?", choix: ["L'argent confié suit la règle de la boutique", "La boutique attend la hausse", "Rien ne change", "Tu ne dois plus rien"], bonne: 0, explication: "« وَإِلَّا كَانَ تَابِعًا لِلْأَكْثَرِ الَّذِي بِيَدِ رَبِّهِ » (al-Dardīr)." },
      { q: "Mise en situation : tu as remis trente dinars à un commerçant. L'année passe, et il n'a encore rien acheté : les pièces sont toujours là. Que fais-tu ?", choix: ["Tu attends la séparation", "Tu donnes la zakât sur ces trente dinars", "Tu donnes pour deux ans", "C'est à lui de payer"], bonne: 1, explication: "« وَهُوَ عَيْنٌ قَبْلَ أَنْ يَسْتَغِلَّهُ قَالَ سَحْنُونٌ: وَيُزَكِّيهِ رَبُّهُ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "326" },
    alertes: [
      "Le « ص » de Mawāhib ne porte que « وَإِنْ احْتَكَرَا ».",
      "Texte : al-Mawwāq (21611/909) porte « فِيمَا يَبْدَأُ الْعَامِلُ », « ce que commence le commerçant » ; lire « فِيمَا بِيَدِ الْعَامِلِ », « ce qu'il a en main » (n° 1701).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 479 (Shamela 21604, page 478) ; témoins : al-Kharashī et al-ʿAdawī (91/554–555) ; al-Mawwāq (21611/909) ; ʿUlaysh (21614/589–590)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-17",
    kitab: "zak", bab: "01", fasl: "05", ordre: 17,
    titre: "S'il achète un troupeau, la zakât du troupeau est donnée tout de suite, et comptée au propriétaire",
    titre_ar: "وَعُجِّلَتْ زَكَاةُ مَاشِيَةِ الْقِرَاضِ مُطْلَقًا وَحُسِبَتْ عَلَى رَبِّهِ",
    objectif: "Savoir ce qui se passe quand l'argent confié devient un troupeau.",
    matn: "وَعُجِّلَتْ زَكَاةُ مَاشِيَةِ الْقِرَاضِ مُطْلَقًا وَحُسِبَتْ عَلَى رَبِّهِ",
    regle_pratique: "Le commerçant achète un troupeau avec ton argent, et ce troupeau atteint le minimum. On en donne la zakât chaque année, sans attendre vos comptes. Elle est à ta charge : on la retire de ta mise, et non de son gain.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Pour l'argent, on attendait la séparation. Pour le bétail, non : la zakât porte sur les bêtes elles-mêmes, et elles sont là, bien visibles. Même règle pour un champ. Mais qui supporte la bête donnée ? Al-Kharashī prend un exemple. Tu confies quarante dinars, et le commerçant achète quarante moutons. On en prend un, qui vaut un dinar. Il vend les autres soixante. Si l'on traite le mouton comme une perte, le gain est de vingt. Mais ce n'est pas une perte : c'est ta zakât. Ta mise descend donc à trente-neuf, et le gain à partager monte à vingt et un. Le commerçant n'a pas payé à ta place.",
    aqwal: [
      { auteur: "Avis répandu ; al-Mudawwana", avis: "La zakât du troupeau est à la charge du propriétaire, sur sa mise.", statut: "mashhur" },
      { auteur: "Ashhab", avis: "On la traite comme une perte : le gain la comble, et tous deux la supportent.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « (وَحُسِبَتْ عَلَى رَبِّهِ) مِنْ رَأْسِ مَالِهِ فَلَا تُجْبَرُ بِالرِّبْحِ كَالْخَسَارَةِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb renvoie à une difficulté soulevée par ar-Rajrājī. Mettre la zakât à la charge du propriétaire revient à ajouter à l'argent confié ; la prendre sur cet argent revient à le réduire. Or les deux sont défendus. Ibn Yūnus répond pour le premier cas : le commerçant ne reçoit rien (fiche 13)."
    ],
    divergences: [
      "D'où vient la bête ? Si le propriétaire est loin, elle est prise dans le troupeau. S'il est présent, deux lectures. Ibn Ḥabīb la prend dans le troupeau, et dit que tous les élèves de Mālik le rapportent ainsi. Ibn Yūnus la fait payer au propriétaire avec ses autres biens : c'est, pour lui, le sens apparent de la Mudawwana."
    ],
    exemple: "Hocine confie cent dinars à un éleveur, qui achète cinquante brebis. Un an après, le collecteur passe et prend une brebis, qui vaut deux dinars. Hocine est en voyage. La mise n'est plus que de quatre-vingt-dix-huit dinars. Au moment des comptes, l'éleveur touche sa part du gain sans rien perdre.",
    erreurs_frequentes: [
      "Attendre la fin du contrat pour donner la zakât du troupeau.",
      "Faire supporter la bête au commerçant, comme une perte."
    ],
    termes: [
      { ar: "مَاشِيَةُ التِّجَارَةِ", translit: "mâchiyatou t-tijâra", def: "Le bétail acheté pour être revendu." },
      { ar: "قِرَاض", translit: "qirâd", def: "Contrat où l'un confie son argent à un commerçant, et où ils se partagent le gain." }
    ],
    quiz: [
      { q: "Pourquoi n'attend-on pas la séparation pour le troupeau ?", choix: ["La zakât porte sur les bêtes elles-mêmes", "Les bêtes coûtent cher", "Le commerçant le demande", "Les bêtes sont malades"], bonne: 0, explication: "« لِتَعَلُّقِ الزَّكَاةِ بِعَيْنِهَا » (al-Kharashī)." },
      { q: "Qui supporte la bête donnée ?", choix: ["Le commerçant", "Tous les deux", "Le collecteur", "Le propriétaire de l'argent"], bonne: 3, explication: "« فَزَكَاتُهَا عَلَى رَبِّ الْمَالِ فِي رَأْسِ مَالِهِ وَلَا شَيْءَ عَلَى الْعَامِلِ » (al-Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Le propriétaire est en voyage. Où prend-on la bête ?", choix: ["Chez un voisin", "Dans le troupeau confié", "On attend son retour", "Dans les biens du commerçant"], bonne: 1, explication: "« فَإِنْ غَابَ رَبُّ الْمَالِ أُخِذَتْ مِنْ غَنَمِ الْقِرَاضِ » (Ibn ʿArafa, par al-Mawwāq)." },
      { q: "Mise en situation : tu confies soixante dinars. Le commerçant achète des moutons. On en prend un pour la zakât, d'une valeur de deux dinars. Il vend le reste quatre-vingt-huit. Quel gain partagez-vous ?", choix: ["Vingt-huit", "Vingt-six", "Trente", "Quatre-vingt-huit"], bonne: 2, explication: "Ta mise descend à cinquante-huit ; quatre-vingt-huit moins cinquante-huit font trente. Même calcul chez al-Kharashī, avec d'autres nombres." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "326-327" },
    alertes: [
      "Le « ص » de Mawāhib ne porte que « وَحُسِبَتْ عَلَى رَبِّهِ ».",
      "Les deux lectures sur la bête (le troupeau, ou les autres biens du propriétaire) ne sont tranchées ni par al-Dardīr ni par al-Dasūqī.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 479 (Shamela 21604, page 478) ; témoins : al-Kharashī et al-ʿAdawī (91/555) ; al-Mawwāq (21611/909) ; ʿUlaysh (21614/590)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-18",
    kitab: "zak", bab: "01", fasl: "05", ordre: 18,
    titre: "Et la zakât al-fitr des esclaves de ce commerce ? (droit ancien) Deux lectures",
    titre_ar: "وَهَلْ عَبِيدُهُ كَذَلِكَ أَوْ تُلْغَى كَالنَّفَقَةِ تَأْوِيلَانِ",
    objectif: "Comprendre une phrase de Khalīl que les commentateurs ont corrigée.",
    matn: "وَهَلْ عَبِيدُهُ كَذَلِكَ أَوْ تُلْغَى كَالنَّفَقَةِ تَأْوِيلَانِ",
    regle_pratique: "Cette règle appartient au droit ancien et ne s'applique plus. Si le commerçant achetait des esclaves avec l'argent confié, leur zakât de la fin du jeûne était due par le propriétaire de l'argent, sur ses propres biens.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Cette fiche sert surtout à lire Khalīl avec prudence. Il demande qui supporte cette dépense, et répond : deux lectures de la Mudawwana. Soit le propriétaire seul, comme pour le troupeau. Soit tous les deux, comme pour la nourriture. Al-Ḥaṭṭāb est allé vérifier dans la Mudawwana. Elle dit clairement que c'est le propriétaire seul, et que la nourriture vient de l'argent confié. Il n'y a rien à interpréter. Les deux lectures existent bien, mais elles portent sur une autre question : le troupeau, quand son propriétaire est présent (fiche 17). Khalīl les a placées au mauvais endroit. Al-Kharashī, al-Dardīr et ʿUlaysh le disent aussi.",
    aqwal: [
      { auteur: "Al-Mudawwana", avis: "Cette zakât est due par le propriétaire de l'argent seul ; la nourriture vient de l'argent confié.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb", avis: "On la traite comme la nourriture ; la mise ne change pas.", statut: "qawl" }
    ],
    muatamad: "Différent de Khalīl : « وَهُوَ غَيْرُ صَحِيحٍ » et « فَهَذَا صَرِيحٌ لَا يَقْبَلُ التَّأْوِيلَ وَلَمْ يَتَأَوَّلْهُ أَحَدٌ » (al-Dardīr) : elle est due par le propriétaire de l'argent.",
    tarjih_hattab: "Il rejette les deux lectures sur ce point : « فَهَذَا صَرِيحٌ لَا يَقْبَلُ التَّأْوِيلَ، وَإِنَّمَا التَّأْوِيلَانِ فِي زَكَاةِ مَاشِيَةِ الْقِرَاضِ ».",
    tanbihat: [
      "L'avis d'Ibn Ḥabīb s'accorde-t-il avec la Mudawwana ? La plupart des savants l'ont cru ; Ibn Yūnus pense que non (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Une seule nuance chez al-ʿAdawī : si le propriétaire était absent, le commerçant avançait cette zakât et la comptait sur la mise."
    ],
    exemple: "L'esclavage a disparu, et cette règle n'a plus d'usage. Un exemple d'aujourd'hui aide seulement à saisir l'idée. Tu confies ton argent à un commerçant. Ses frais de transport viennent de l'argent confié, car ils servent au commerce. Mais une obligation qui t'incombe à toi, propriétaire, tu la paies sur tes biens.",
    erreurs_frequentes: [
      "Citer la phrase de Khalīl sans la correction des commentateurs.",
      "Croire que cette règle s'applique aujourd'hui aux employés d'un commerce."
    ],
    termes: [
      { ar: "تَأْوِيلَانِ", translit: "ta'wîlâni", def: "« Deux interprétations » : deux façons dont les commentateurs ont compris un passage de la Mudawwana." },
      { ar: "رَقِيق", translit: "raqîq", def: "Esclave, homme ou femme ; droit classique." }
    ],
    quiz: [
      { q: "Selon la Mudawwana, qui devait cette zakât ?", choix: ["Le commerçant", "Le propriétaire de l'argent", "Les deux", "Personne"], bonne: 1, explication: "« وَزَكَاةُ الْفِطْرِ عَنْ عَبِيدِ الْقِرَاضِ عَلَى رَبِّ الْمَالِ خَاصَّةً » (par al-Ḥaṭṭāb)." },
      { q: "Que reproche al-Ḥaṭṭāb à la phrase de Khalīl ?", choix: ["Elle place les deux lectures au mauvais endroit", "Elle est trop longue", "Elle oublie Mālik", "Elle parle de bijoux"], bonne: 0, explication: "« وَإِنَّمَا التَّأْوِيلَانِ فِي زَكَاةِ مَاشِيَةِ الْقِرَاضِ » (al-Ḥaṭṭāb)." },
      { q: "D'où venait la nourriture de ces esclaves ?", choix: ["Des biens du propriétaire", "De la zakât", "De l'argent confié", "Du commerçant"], bonne: 2, explication: "« وَأَمَّا نَفَقَتُهُمْ فَمِنْ مَالِ الْقِرَاضِ » (al-Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : un ami te lit cette phrase de Khalīl et en conclut que l'école hésite sur ce point. Que lui réponds-tu ?", choix: ["Il a raison", "L'école hésite sur tout", "Il faut choisir au hasard", "La Mudawwana est claire : c'est le propriétaire de l'argent"], bonne: 3, explication: "« فَهَذَا صَرِيحٌ لَا يَقْبَلُ التَّأْوِيلَ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "326-327" },
    alertes: [
      "Droit ancien : la fiche n'explique le texte que pour permettre de le lire.",
      "Les frais de transport de l'exemple sont une comparaison de notre part, d'après ce que la Mudawwana dit de la nourriture.",
      "La règle pratique suit al-Dardīr, et non la phrase de Khalīl.",
      "Texte : Mawāhib (569/876) porte une fois « عَلَى رَبِّ الدَّيْنِ خَاصَّةً », « le créancier » ; lire « رَبِّ الْمَالِ », comme à la ligne suivante (n° 1693).",
      "Texte : al-Dardīr (21604/478) porte « لَوْ أَبِقَ النَّقْلُ », sans suite ; lire « لَوَافَقَ النَّقْلَ », « ce serait conforme à ce qui est transmis », d'après ʿUlaysh, dont les voyelles sont fautives elles aussi (n° 1694).",
      "Texte : al-Mawwāq (21611/909) porte « فَمَنْ مَاتَ الْقِرَاضُ » ; lire « فَمِنْ مَالِ الْقِرَاضِ », « de l'argent confié » (n° 1695).",
      "Croisement : al-Sharḥ al-kabīr, t. 1, p. 479 (Shamela 21604, page 478) ; témoins : al-Kharashī et al-ʿAdawī (91/555) ; al-Mawwāq (21611/909–910) ; ʿUlaysh (21614/590)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-287 */
  /* Unité 288 — zak-01-05-19 à -24b : la part du commerçant ; les dettes et les récoltes, les mines, les troupeaux */
  {
    id: "zak-01-05-19",
    kitab: "zak", bab: "01", fasl: "05", ordre: 19,
    titre: "Le commerçant donne la zakât sur sa part de gain, même petite",
    titre_ar: "وَزُكِّيَ رِبْحُ الْعَامِلِ وَإِنْ قَلَّ",
    objectif: "Savoir ce que doit le commerçant sur le gain qu'il a reçu.",
    matn: "وَزُكِّيَ رِبْحُ الْعَامِلِ وَإِنْ قَلَّ",
    regle_pratique: "Tu fais fructifier l'argent d'un autre et vous partagez le gain. Quand tu reçois ta part, tu donnes toi-même la zakât dessus, pour une seule année, même si elle est toute petite. Les fiches 20 à 22 donnent les conditions.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "On passe du propriétaire au commerçant. Sa part du gain peut être de trois dinars, bien moins que le minimum de vingt. D'ordinaire, trois dinars ne doivent rien. Ici, ils doivent la zakât. Pourquoi ? Parce que ces trois dinars sont un morceau d'une somme plus grande, qui, elle, la devait. Le commerçant les reçoit comme un salaire pris sur cet argent, et ils en suivent le sort. Deux points à retenir. C'est lui qui paie, et non le propriétaire. Et il paie une fois, au moment du partage, même s'il a travaillé des années avec cet argent.",
    aqwal: [
      { auteur: "Al-Mudawwana ; avis répandu", avis: "Le commerçant donne la zakât sur sa part, même au-dessous du minimum.", statut: "mashhur" },
      { auteur: "Al-Mawwāziyya", avis: "Il ne doit rien si sa part n'atteint pas le minimum.", statut: "qawl" },
      { auteur: "Ibn Rushd ; Ibn ʿArafa ne cite que cet avis", avis: "Si le commerçant vend au fil des jours, il donne au partage pour chaque année passée.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « (وَزُكِّيَ) بِالْبِنَاءِ لِلْمَفْعُولِ وَنَائِبُهُ (رِبْحُ الْعَامِلِ) أَيْ يُزَكِّيهِ الْعَامِلُ » (al-Dardīr). Pour une seule année : al-Dardīr (fiche 13), Ibn Yūnus et al-Kharashī ; voir les divergences.",
    tarjih_hattab: "Il écarte l'avis qui fait payer le propriétaire à la place du commerçant : « وَالْقَوْلُ بِأَنَّ زَكَاتَهُ عَلَى رَبِّ الْمَال لَيْسَ بِالْمَشْهُورِ ».",
    tanbihat: [
      "Le commerçant n'ajoute pas cette part à ses autres biens pour atteindre le minimum. S'il a par ailleurs une petite somme, elle ne doit toujours rien (Ibn al-Qāsim et Aṣbagh, par al-Ḥaṭṭāb).",
      "Dans votre contrat, vous pouvez mettre toute la zakât à la charge du propriétaire. Vous ne pouvez pas mettre celle de l'argent confié à la charge du commerçant (al-Ḥaṭṭāb, d'après Ibn Yūnus et adh-Dhakhīra)."
    ],
    divergences: [
      "Une seule année, ou chaque année ? Al-Kharashī dit que l'avis répandu est une seule. Al-Dasūqī et ʿUlaysh rapportent aussi l'avis d'Ibn Rushd, que certains préfèrent et attribuent à la Mudawwana.",
      "Bahrām a compris la phrase autrement : le propriétaire paierait pour le commerçant. Al-Kharashī juge cette lecture faible."
    ],
    exemple: "Tarek a tenu pendant trois ans un étal avec l'argent de sa tante. Ils font leurs comptes. Il lui rend sa mise et sa part, cinquante dinars en tout. Lui reçoit six dinars de gain. C'est peu, mais il donne la zakât dessus : quinze centièmes de dinar.",
    erreurs_frequentes: [
      "Croire que l'on ne doit rien parce que sa part est petite.",
      "Laisser le propriétaire payer à sa place sans l'avoir convenu.",
      "Ajouter cette part à une autre petite somme pour faire vingt dinars."
    ],
    termes: [
      { ar: "عَامِل", translit: "ʿâmil", def: "Ici, commerçant qui fait fructifier l'argent d'un autre contre une part du gain." },
      { ar: "رِبْح", translit: "ribh", def: "Gain : ce que le prix de vente d'une marchandise dépasse de son prix d'achat." }
    ],
    quiz: [
      { q: "Qui donne la zakât sur la part de gain du commerçant ?", choix: ["Le propriétaire de l'argent", "Le commerçant", "Les clients", "Personne"], bonne: 1, explication: "« يَعْنِي أَنَّ الْعَامِلَ يُزَكِّي رِبْحَهُ » (al-Ḥaṭṭāb)." },
      { q: "Sa part est de quatre dinars. Que doit-il, si les conditions sont réunies ?", choix: ["Rien, c'est moins de vingt", "Quatre dinars", "La zakât sur quatre dinars", "Il attend d'en avoir vingt"], bonne: 2, explication: "« وَلَوْ كَانَ دُونَ النِّصَابِ، هَذَا مَذْهَبُ الْمُدَوَّنَةِ » (al-Ḥaṭṭāb)." },
      { q: "Il a travaillé cinq ans avec cet argent. Combien d'années donne-t-il, selon l'avis répandu ?", choix: ["Une", "Cinq", "Quatre", "Aucune"], bonne: 0, explication: "« لِسَنَةٍ وَاحِدَةٍ عَلَى الْمَشْهُورِ، وَلَوْ أَقَامَ بِيَدِهِ أَعْوَامًا » (al-Kharashī)." },
      { q: "Mise en situation : tu reçois huit dinars de ta part de gain et tu donnes la zakât dessus. Tu as aussi douze dinars d'économies depuis un an. Que fais-tu de ces douze ?", choix: ["Tu les ajoutes et donnes sur vingt", "Tu donnes la moitié", "Tu les donnes au propriétaire", "Rien : on ne les additionne pas"], bonne: 3, explication: "« وَلَا يَضُمُّ الْعَامِلُ مَا رَبِحَ إلَى مَالٍ لَهُ آخَرَ لِيُزَكِّيَ » (Ibn al-Qāsim, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "327-328" },
    alertes: [
      "Texte : ʿUlaysh (21614/590) porte « إنْ أَرَادَا مَعًا », « s'ils veulent » ; lire « أَدَارَا », « s'ils vendent au fil des jours », comme al-Dasūqī (n° 1703).",
      "Texte : al-Dasūqī (21604/478) porte « مَا يَنْوِ بِهِ مِنْ الزَّكَاةِ » ; lire « مَا يَنُوبُهُ », « ce qui lui revient » (n° 1704).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 479–480 (Shamela 21604, pages 478–479) ; témoins : al-Kharashī et al-ʿAdawī (91/555) ; al-Mawwāq (21611/910) ; ʿUlaysh (21614/590)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-20",
    kitab: "zak", bab: "01", fasl: "05", ordre: 20,
    titre: "S'il a gardé cet argent une année",
    titre_ar: "إنْ أَقَامَ بِيَدِهِ حَوْلًا",
    objectif: "Connaître la première condition : la durée du travail avec cet argent.",
    matn: "إنْ أَقَامَ بِيَدِهِ حَوْلًا",
    regle_pratique: "Le commerçant ne doit la zakât sur sa part que si l'argent confié est resté au moins une année lunaire entre ses mains. Si vous partagez avant, il attend un an à partir du partage, et ne donne que si sa part atteint alors le minimum.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Avant une année, sa part est de l'argent nouveau : elle suit la règle commune, minimum et année compris."
    },
    explication: "Première condition : l'année. Mais l'année de quoi ? Le propriétaire avait peut-être cet argent depuis huit mois quand il te l'a remis. Son année à lui se termine quatre mois plus tard, et il paie sur ses biens. La tienne commence quand tu prends l'argent pour travailler. Si vous faites vos comptes au bout de six mois, ton travail n'a pas duré une année. Ta part ressemble alors à n'importe quelle somme reçue : tu la gardes un an, et tu regardes si elle atteint le minimum. Tu perds donc au passage la règle spéciale de la fiche 19, qui faisait payer même sur peu.",
    aqwal: [
      { auteur: "At-Tahdhīb, d'après la Mudawwana", avis: "Celui qui travaille moins d'un an, puis partage, attend un an à partir du partage, si sa part atteint le minimum.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (إنْ أَقَامَ) مَالُ الْقِرَاضِ (بِيَدِهِ حَوْلًا) فَأَكْثَرَ مِنْ يَوْمِ التَّجْرِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "L'année part-elle du jour où l'on reçoit l'argent, ou de celui où l'on commence à commercer ? Al-Dardīr parle du commerce, al-Kharashī de la réception, ʿUlaysh des deux ensemble : la réception en vue du commerce."
    ],
    exemple: "Inès reçoit cent dinars en safar pour les faire fructifier. En chaʿban, six mois après, ils partagent : elle touche vingt-cinq dinars. Elle ne donne rien ce jour-là. En chaʿban suivant, elle a encore vingt-deux dinars. Elle donne la zakât sur ces vingt-deux.",
    erreurs_frequentes: [
      "Compter l'année du propriétaire au lieu de la sienne.",
      "Croire que l'on ne devra jamais rien, parce que l'on a partagé avant un an."
    ],
    termes: [
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "Combien de temps l'argent doit-il rester entre les mains du commerçant ?", choix: ["Une année au moins", "Six mois", "Trois ans", "Peu importe"], bonne: 0, explication: "« لَكِنْ بِشَرْطِ أَنْ يُقِيمَ الْمَالُ بِيَدِ الْعَامِلِ حَوْلًا كَامِلًا مِنْ يَوْمِ أَخَذَهُ » (al-Kharashī)." },
      { q: "Vous partagez après sept mois. Quand commence l'année de sa part ?", choix: ["Sept mois plus tôt", "Au premier mouharram", "Quand il a rencontré le propriétaire", "Le jour du partage"], bonne: 3, explication: "« حَتَّى يَحُولَ حَوْلٌ مِنْ يَوْمِ اقْتَسَمَهُ » (at-Tahdhīb, par al-Ḥaṭṭāb)." },
      { q: "Dans ce cas, une part de cinq dinars, seule, devra-t-elle la zakât un an après ?", choix: ["Oui, même petite", "Non, elle est sous le minimum", "Oui, pour deux ans", "Oui, si elle est en or"], bonne: 1, explication: "« فَيُزَكِّيهِ إنْ كَانَ فِيهِ الزَّكَاةُ » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Mise en situation : tu as travaillé quatorze mois avec l'argent d'un voisin. Vous partagez : il reprend quarante dinars, tu en reçois dix. Vous êtes tous deux musulmans et sans dettes. Que fais-tu ?", choix: ["Tu attends un an", "Rien, c'est trop peu", "Tu donnes la zakât sur dix dinars", "Tu donnes sur cinquante"], bonne: 2, explication: "L'année est passée et sa part atteint le minimum : la tienne suit, même petite (fiche 19)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "327" },
    alertes: [
      "Al-Mawwāq (21611/910) porte « وَإِنْ أَقَامَ », « même s'il a gardé » ; lire « إنْ أَقَامَ », « s'il a gardé » (n° 1706).",
      "Texte : al-Dasūqī (21604/479) porte « وَإِلَّا فَلَا يُشْتَرَطُ الِاكْتِفَاءُ بِحَوْلِ الْأَصْلِ » ; le sens est « sinon on ne l'exige pas, car l'année du capital suffit », comme chez ʿUlaysh (n° 1705).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 480 (Shamela 21604, page 479) ; témoins : al-Kharashī (91/555) ; al-Mawwāq (21611/910–911) ; ʿUlaysh (21614/591)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-21",
    kitab: "zak", bab: "01", fasl: "05", ordre: 21,
    titre: "Si tous deux sont libres, musulmans et sans dettes",
    titre_ar: "وَكَانَا حُرَّيْنِ مُسْلِمَيْنِ بِلَا دَيْنٍ",
    objectif: "Savoir comment la situation de l'un change ce que doit l'autre.",
    matn: "وَكَانَا حُرَّيْنِ مُسْلِمَيْنِ بِلَا دَيْنٍ",
    regle_pratique: "Le commerçant ne doit la zakât sur sa part que si lui et le propriétaire sont musulmans et sans dettes qui la font tomber. Si le propriétaire en est dispensé par ses dettes, le commerçant l'est aussi, même si sa part est grande.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "S'il manque une condition chez l'un ou chez l'autre, le commerçant ne doit rien sur sa part."
    },
    explication: "Voici trois conditions d'un coup, et elles visent les deux hommes. Que le commerçant doive les remplir, cela se comprend. Mais pourquoi le propriétaire ? Souviens-toi de la fiche 19 : la part du commerçant est un morceau de la grande somme. Si la grande somme ne doit rien, le morceau ne doit rien non plus. Un propriétaire criblé de dettes ne paie pas ; son commerçant non plus. L'inverse est plus simple. Si le commerçant seul a des dettes qui avalent son gain, lui seul est dispensé. Sauf s'il a d'autres biens pour les couvrir. La première des trois conditions, être libre, relève du droit ancien.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (Ibn Yūnus, par al-Mawwāq)", avis: "Cinq conditions sont nécessaires : tous deux libres, musulmans, sans dettes ; le propriétaire a de quoi devoir la zakât ; le commerçant a travaillé un an.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (وَكَانَا حُرَّيْنِ مُسْلِمَيْنِ بِلَا دَيْنٍ) عَلَيْهِمَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "D'après la Mudawwana, le commerçant endetté garde l'obligation s'il possède un objet dont la valeur couvre sa dette (al-Ḥaṭṭāb). Les fiches 28 à 29e détaillent ce point."
    ],
    divergences: [],
    exemple: "Farah confie soixante dinars à Malik, qui en tire vingt de gain. Ils partagent après deux ans : dix chacun. Mais Farah doit deux cents dinars à un marchand et n'a rien d'autre. Elle ne doit pas la zakât sur cet argent. Malik ne la doit pas non plus sur ses dix dinars.",
    erreurs_frequentes: [
      "Ne regarder que la situation du commerçant.",
      "Croire que toute dette dispense, même si l'on possède d'autres biens."
    ],
    termes: [
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." },
      { ar: "عَامِل", translit: "ʿâmil", def: "Ici, commerçant qui fait fructifier l'argent d'un autre contre une part du gain." }
    ],
    quiz: [
      { q: "Le propriétaire est dispensé de la zakât par ses dettes. Que doit le commerçant sur une part de trente dinars ?", choix: ["La zakât sur trente", "La zakât sur la moitié", "La dette du propriétaire", "Rien"], bonne: 3, explication: "« فَلَا زَكَاةَ عَلَى الْعَامِلِ فِي حِصَّتِهِ، وَإِنْ نَابَهُ مَا فِيهِ الزَّكَاةُ » (al-Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Seul le commerçant a des dettes, qui dépassent son gain, et il n'a rien d'autre. Qui est dispensé ?", choix: ["Le propriétaire seul", "Le commerçant seul", "Tous les deux", "Personne"], bonne: 1, explication: "« وَإِنْ كَانَ عَلَى الْعَامِلِ وَحْدَهُ دَيْنٌ يَغْتَرِقُ رِبْحَهُ فَلَا زَكَاةَ عَلَيْهِ » (al-Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Pourquoi la situation du propriétaire compte-t-elle ?", choix: ["Il est plus riche", "Il signe le contrat", "La part du commerçant est prise sur son argent", "Il est plus âgé"], bonne: 2, explication: "« فَزَكَاةُ ذَلِكَ الرِّبْحِ تَبَعًا لِلْمَالِ » (al-Dasūqī)." },
      { q: "Mise en situation : ta part de gain est de neuf dinars. Tu en dois neuf à un ami, mais tu possèdes depuis des années une charrette que tu vendrais quinze. Que dois-tu sur ta part ?", choix: ["La zakât : la charrette couvre ta dette", "Rien, tu as une dette", "La charrette", "La moitié"], bonne: 0, explication: "« إلَّا أَنْ يَكُونَ عِنْدَهُ عَرْضٌ يَجْعَلُ دَيْنَهُ فِيهِ » (al-Mudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "327" },
    alertes: [
      "Le « ص » de Mawāhib ne porte que « بِلَا دَيْنٍ ».",
      "Être libre : condition du droit ancien ; l'esclavage n'existe plus en droit.",
      "Le texte de Khalīl imprimé chez ʿUlaysh (21614/591) porte « كَانَا » ; il manque « وَ », « et », présent dans son commentaire (n° 1706).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 480 (Shamela 21604, page 479) ; témoins : al-Kharashī et al-ʿAdawī (91/555) ; al-Mawwāq (21611/910–911) ; ʿUlaysh (21614/591)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-22",
    kitab: "zak", bab: "01", fasl: "05", ordre: 22,
    titre: "Et si la part du propriétaire, gain compris, atteint le minimum",
    titre_ar: "وَحِصَّةُ رَبِّهِ بِرِبْحِهِ نِصَابٌ",
    objectif: "Savoir quel total il faut regarder pour décider si le commerçant paie.",
    matn: "وَحِصَّةُ رَبِّهِ بِرِبْحِهِ نِصَابٌ",
    regle_pratique: "Additionne la mise du propriétaire et sa part du gain. Si ce total atteint le minimum, le commerçant donne la zakât sur sa propre part. Sinon, il ne doit rien, même si sa part est grande : il attend un an après l'avoir reçue.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Si le total du propriétaire est trop petit, la part du commerçant est de l'argent nouveau : son année commence quand il la reçoit."
    },
    explication: "Dernière condition. On ne regarde pas la part du commerçant, mais celle du propriétaire. Al-Dasūqī pousse le cas à l'extrême pour bien le faire sentir. Un homme confie dix dinars, et le commerçant en gagne cent. Le contrat ne donne au propriétaire qu'un centième du gain : un dinar. Il a donc onze dinars, trop peu. Le commerçant en reçoit quatre-vingt-dix-neuf. Doit-il la zakât tout de suite ? Non. La grande somme, celle du propriétaire, ne doit rien ; le morceau suit. Une nuance pourtant : si le propriétaire possède d'autre argent depuis un an, on l'ajoute pour voir si le minimum est atteint.",
    aqwal: [
      { auteur: "Ibn Yūnus (par al-Ḥaṭṭāb)", avis: "Si la mise et la part du propriétaire n'atteignent pas le minimum, le commerçant ne doit rien.", statut: "non_precise" },
      { auteur: "Ashhab, suivi par Saḥnūn", avis: "On ajoute à ce total l'autre argent du propriétaire, si son année est finie ; le commerçant donne alors la zakât sur sa part.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنْ نَقَصَ عَنْهُ فَلَا زَكَاةَ عَلَى الْعَامِلِ وَإِنْ نَابَهُ نِصَابٌ وَيَسْتَقْبِلُ حَوْلًا كَالْفَائِدَةِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "L'exemple d'Ashhab : onze dinars confiés, cinq de gain, et le propriétaire a par ailleurs une somme dont l'année est finie, qui permet d'atteindre le minimum. Le commerçant donne sur sa part (al-Ḥaṭṭāb).",
      "Une sixième condition s'ajoute : que la marchandise soit vendue contre de l'or ou de l'argent, et que la part soit reçue (al-Dardīr)."
    ],
    divergences: [
      "Al-ʿAdawī exprime une réserve sur cet ajout, que Khalīl ne prévoit pas ; al-Dardīr et al-Kharashī l'admettent clairement."
    ],
    exemple: "Kenza confie douze dinars à Nabil. En dix-huit mois, il en gagne dix, partagés par moitié. Kenza a dix-sept dinars, trop peu. Mais elle a aussi huit dinars d'économies depuis plus d'un an : cela fait vingt-cinq. Elle doit la zakât, et Nabil la doit aussi sur ses cinq dinars.",
    erreurs_frequentes: [
      "Regarder si la part du commerçant atteint vingt dinars.",
      "Oublier les autres économies du propriétaire."
    ],
    termes: [
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Quel total regarde-t-on ?", choix: ["Le gain seul", "La part du commerçant", "La mise et la part du propriétaire", "Le chiffre des ventes"], bonne: 2, explication: "« أَيْ وَكَانَ رَأْسُ الْمَالِ مَعَ رِبْحِ رَبِّ الْمَالِ مَجْمُوعُهُمَا نِصَابٌ » (al-Dasūqī)." },
      { q: "Le propriétaire n'a que onze dinars en tout. Le commerçant en reçoit quatre-vingt-dix-neuf. Que doit-il ce jour-là ?", choix: ["Rien ; il attend un an", "La zakât sur quatre-vingt-dix-neuf", "La zakât sur onze", "La zakât sur cent dix"], bonne: 0, explication: "« بَلْ يَسْتَقْبِلُ بِمَا خَصَّهُ وَهُوَ تِسْعَةٌ وَتِسْعُونَ حَوْلًا مِنْ وَقْتِ قَبْضِهِ » (al-Dasūqī)." },
      { q: "Que peut-on ajouter à la part du propriétaire ?", choix: ["Les économies du commerçant", "Le salaire de ses enfants", "La valeur de sa maison", "Son autre argent, possédé depuis un an"], bonne: 3, explication: "« إلَّا أَنْ يَكُونَ عِنْدَ رَبِّهِ مَا لَوْ ضُمَّ إلَيْهِ هَذَا النَّاقِصُ لَكَانَ نِصَابًا » (al-Dardīr)." },
      { q: "Mise en situation : on t'a confié trente dinars il y a deux ans. Vous partagez : le propriétaire repart avec trente-quatre dinars, et toi avec quatre. Que dois-tu ?", choix: ["Rien, quatre c'est trop peu", "La zakât sur quatre", "La zakât sur trente-huit", "Tu attends un an"], bonne: 1, explication: "Son total dépasse vingt ; ta part suit, même petite. « يُزَكِّي وَيُزَكِّي الْعَامِلُ أَيْضًا رِبْحَهُ وَإِنْ قَلَّ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "327-328" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 480 (Shamela 21604, page 479) ; témoins : al-Kharashī et al-ʿAdawī (91/555) ; al-Mawwāq (21611/910–911) ; ʿUlaysh (21614/591)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-22b",
    kitab: "zak", bab: "01", fasl: "05", ordre: 22,
    titre: "Ce commerçant est-il un associé ou un salarié ? Les savants divergent",
    titre_ar: "وَفِي كَوْنِهِ شَرِيكًا أَوْ أَجِيرًا خِلَافٌ",
    objectif: "Comprendre d'où viennent les règles des fiches 19 à 22.",
    matn: "وَفِي كَوْنِهِ شَرِيكًا أَوْ أَجِيرًا خِلَافٌ",
    regle_pratique: "Tu n'as pas à choisir : suis les fiches 19 à 22. Elles traitent le commerçant tantôt comme un salarié, tantôt comme un associé. L'avis le plus répandu voit en lui un salarié payé par une part du gain.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "As-tu remarqué que les règles précédentes ne vont pas toutes dans le même sens ? Le commerçant paie même sur une petite part : c'est le raisonnement du salarié, أَجِير (ajîr), dont le salaire est pris sur l'argent d'un autre. Mais il doit avoir travaillé un an, et être musulman et sans dettes : c'est le raisonnement de l'associé, شَرِيك (charîk). Ibn Yūnus explique que ce mélange est voulu. Ibn al-Qāsim voyait en lui un associé par certains côtés, car il supporte la perte de sa part de gain. Par d'autres, non, car rien du capital ne lui appartient. Il a donc choisi une voie moyenne. Les savants divergent surtout sur les règles que l'on tire de chaque point de vue.",
    aqwal: [
      { auteur: "Avis répandu (al-Dasūqī, ʿUlaysh)", avis: "Le commerçant est un salarié.", statut: "mashhur" },
      { auteur: "Autre avis", avis: "Il est un associé.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَيْسَ الْخِلَافُ فِي كَوْنِهِ شَرِيكًا أَوْ أَجِيرًا كَمَا هُوَ ظَاهِرٌ بَلْ فِي مَسَائِلَ مَبْنِيَّةٍ عَلَى كُلٍّ مِنْهُمَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "D'après la phrase de Khalīl, les deux avis seraient aussi répandus l'un que l'autre. Al-Kharashī, al-Dardīr et ʿUlaysh corrigent : seul « salarié » l'est. Al-Laqānī trouve pourtant dans adh-Dhakhīra de quoi soutenir Khalīl (al-Dasūqī)."
    ],
    exemple: "Un ami dit à Sami : « Tu es salarié, donc tu paies même sur trois dinars. » Un autre répond : « Tu es associé, donc il te faut une année de travail. » Les deux ont raison, chacun pour sa règle. Sami applique les deux : il paie sur trois dinars, à condition d'avoir travaillé un an.",
    erreurs_frequentes: [
      "Choisir un seul point de vue et en tirer toutes les règles.",
      "Croire que cette question change ce que doit le propriétaire sur sa mise."
    ],
    termes: [
      { ar: "شَرِيك", translit: "charîk", def: "Associé : celui qui possède une chose avec un autre." },
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." }
    ],
    quiz: [
      { q: "Quel est l'avis répandu sur le commerçant ?", choix: ["C'est un associé", "C'est un propriétaire", "C'est un emprunteur", "C'est un salarié"], bonne: 3, explication: "« لِأَنَّ الْمَشْهُورَ مِنْهُمَا أَنَّهُ أَجِيرٌ » (al-Dasūqī)." },
      { q: "Quelle règle vient de l'idée qu'il est salarié ?", choix: ["Il paie même sur une petite part", "Il doit travailler un an", "Il doit être sans dettes", "Il partage la maison du propriétaire"], bonne: 0, explication: "« وَيُزَكِّي نَصِيبَهُ وَإِنْ قَلَّ » (al-Dardīr)." },
      { q: "Pourquoi peut-on aussi le voir comme un associé ?", choix: ["Il a payé la moitié du capital", "Il supporte la perte de sa part de gain", "Il est de la famille", "Il signe en premier"], bonne: 1, explication: "« لِكَوْنِهِ يُضَمِّنُهُ حِصَّتَهُ مِنْ الرِّبْحِ لَوْ تَلِفَ » (al-Dardīr)." },
      { q: "Mise en situation : tu as fait fructifier l'argent d'un autre pendant deux ans. Ta part est de cinq dinars, et toutes les conditions sont réunies. Dois-tu trancher entre « salarié » et « associé » avant de payer ?", choix: ["Oui, sinon tu ne paies pas", "Oui, chez un juge", "Non, tu donnes la zakât sur cinq dinars", "Non, tu ne dois rien"], bonne: 2, explication: "Les conditions des fiches 19 à 22 suffisent : elles tiennent déjà compte des deux points de vue." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "327-328" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. Les pages indiquées sont celles des segments voisins.",
      "Al-Dardīr et al-Kharashī tirent de « associé » d'autres règles, liées à l'ancien droit de l'esclavage ; la fiche ne les reprend pas.",
      "Texte : al-Mawwāq (21611/911) porte « وَإِنْ رَبِحَ الْمَالَ مِنْهُ » ; lire « وَأَنَّ رِبْحَ الْمَالِ مِنْهُ », « et que le gain vient du capital » (n° 1707).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 480 (Shamela 21604, page 479) ; témoins : al-Kharashī et al-ʿAdawī (91/555–556) ; al-Mawwāq (21611/911–912) ; ʿUlaysh (21614/591–592)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-23",
    kitab: "zak", bab: "01", fasl: "05", ordre: 23,
    titre: "Avoir des dettes ne dispense pas de la zakât des récoltes, des mines et des troupeaux",
    titre_ar: "وَلَا تَسْقُطُ زَكَاةُ حَرْثٍ وَمَعْدِنٍ وَمَاشِيَةٍ بِدَيْنٍ",
    objectif: "Savoir pour quels biens une dette ne change rien.",
    matn: "وَلَا تَسْقُطُ زَكَاةُ حَرْثٍ وَمَعْدِنٍ وَمَاشِيَةٍ بِدَيْنٍ",
    regle_pratique: "Tu as des dettes, mais aussi une récolte, un troupeau ou le produit d'une mine d'or ou d'argent. Tu dois quand même leur zakât. Même si tu as emprunté pour semer ou pour creuser.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Commence ici un nouveau sujet : les dettes. Khalīl sépare deux familles de biens. D'un côté l'argent, pour lequel une dette peut dispenser (fiche 24c). De l'autre ce qui sort de la terre et ce qui paît dessus. Pour ceux-là, rien à faire : la zakât est due. Al-Kharashī donne deux raisons. Elle porte sur la chose elle-même : tant de grains, telle bête. Et ces biens sont visibles de tous. C'est l'autorité qui venait en prendre la zakât, sans demander au propriétaire s'il devait de l'argent. L'or, lui, est caché ; on fait confiance à celui qui le possède quand il dit avoir des dettes.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana", avis: "La dette ne fait pas tomber la zakât des troupeaux et des fruits.", statut: "non_precise" },
      { auteur: "Mālik (Ibn al-Mawwāz, par al-Mawwāq)", avis: "La dette ne la fait tomber que pour l'or et l'argent. Même celui qui a emprunté pour sa culture ou sa mine la doit.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (وَلَا تَسْقُطُ زَكَاةُ حَرْثٍ) أَيْ حَبٍّ وَثِمَارٍ (وَمَعْدِنٍ وَمَاشِيَةٍ بِدَيْنٍ) أَيْ بِسَبَبِهِ » (al-Dardīr).",
    tarjih_hattab: "La liste de Khalīl est trop courte, dit-il : le trésor enfoui suit la même règle, « فَإِنَّ الرِّكَازَ لَا يَسْقُطُ بِمَا ذُكِرَ », et la zakât al-fitr aussi, selon l'un des deux avis cités par al-Lakhmī.",
    tanbihat: [
      "Celui qui a emprunté pour faire pousser ses cultures ou travailler sa mine n'est dispensé de rien (Ibn Yūnus, par al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Lounis a emprunté trente dinars pour acheter des semences et réparer son puits. Sa récolte de blé atteint le minimum. Il n'a pas encore remboursé un seul dinar. Il donne quand même la zakât de son blé, puis il vend le reste et rembourse.",
    erreurs_frequentes: [
      "Retirer ses emprunts de sa récolte avant de calculer.",
      "Croire que la règle de l'or et de l'argent vaut pour tous les biens."
    ],
    termes: [
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." },
      { ar: "مَعْدِن", translit: "maʿdin", def: "Gisement, mine ; par extension, le minéral resté dans son gisement." }
    ],
    quiz: [
      { q: "Pour lequel de ces biens une dette peut-elle dispenser de la zakât ?", choix: ["Le blé récolté", "L'or", "Les chameaux", "L'argent tiré d'une mine"], bonne: 1, explication: "« إنَّمَا يُسْقِطُ الدَّيْنُ زَكَاةَ الْعَيْنِ فَقَطْ » (Mālik, par al-Mawwāq)." },
      { q: "Tu as emprunté pour planter ta vigne. Que devient la zakât de ton raisin ?", choix: ["Elle tombe", "Elle est réduite de moitié", "Le prêteur la paie", "Elle est due en entier"], bonne: 3, explication: "« لَمْ يُسْقِطْ ذَلِكَ عَنْهُ شَيْئًا مِنْ ذَلِكَ » (Ibn Yūnus, par al-Ḥaṭṭāb)." },
      { q: "Quelle raison al-Kharashī donne-t-il ?", choix: ["Les paysans sont riches", "Les dettes sont mauvaises", "La zakât porte sur la récolte et les bêtes elles-mêmes", "Le blé se conserve"], bonne: 2, explication: "« لِتَعَلُّقِ حَقِّ الزَّكَاةِ بِعَيْنِهَا » (al-Kharashī)." },
      { q: "Mise en situation : tu possèdes cinquante moutons, et tu dois soixante dinars que tu ne peux pas rembourser. L'année des moutons est finie. Que fais-tu ?", choix: ["Tu donnes un mouton", "Tu ne dois rien", "Tu donnes les moutons au créancier", "Tu attends d'avoir remboursé"], bonne: 0, explication: "« لَا يُسْقِطُ الدَّيْنُ زَكَاةَ الْمَاشِيَةِ وَالثِّمَارِ » (Mālik, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "328" },
    alertes: [
      "Texte : Mawāhib (569/878) porte « قَصْرُهُ عَدَدَ الْإِسْقَاطِ عَلَى الثَّلَاثَةِ », « le nombre » ; le sens demande « عَدَمَ الْإِسْقَاطِ », « le fait de ne pas dispenser » (n° 1708).",
      "La zakât al-fitr de celui qui a des dettes sera étudiée avec son propre faṣl ; al-Kharashī et al-Dardīr disent qu'elle ne tombe pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 480 (Shamela 21604, page 479) ; témoins : al-Kharashī (91/556) ; al-Mawwāq (21611/912) ; ʿUlaysh (21614/592)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-24",
    kitab: "zak", bab: "01", fasl: "05", ordre: 24,
    titre: "Ni le fait d'être porté disparu ou prisonnier",
    titre_ar: "أَوْ فَقْدٍ أَوْ أَسْرٍ",
    objectif: "Savoir ce que l'on fait des biens de celui dont on est sans nouvelles.",
    matn: "أَوْ فَقْدٍ أَوْ أَسْرٍ",
    regle_pratique: "Un homme a disparu, ou il est prisonnier. On donne quand même chaque année la zakât de son troupeau et de ses récoltes. Pour son or et son argent, on ne donne rien tant qu'il est absent.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Que faire des biens d'un homme dont on ne sait s'il vit encore ? S'il est mort, ils sont à ses héritiers. L'école part de l'idée qu'il est vivant. Ses brebis continuent d'avoir des petits, son champ continue de donner : ces biens grandissent sans lui. Leur zakât est donc due. Son argent, au contraire, dort dans un coffre. Personne ne le fait fructifier. Et peut-être a-t-il des dettes que l'on ignore. On n'y touche pas. Une question se pose : la zakât demande une intention, et lui n'en a formé aucune. Al-Dasūqī répond que l'intention de celui qui paie remplace la sienne.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, al-Majmūʿa (par an-Nawādir)", avis: "On donne la zakât du troupeau, des cultures et des palmiers du prisonnier et du disparu, mais non celle de leur argent.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Même règle pour celui qui hérite d'un troupeau ou de palmiers sans le savoir : on donne pour toutes les années passées.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (أَوْ) بِسَبَبِ (فَقْدٍ أَوْ أَسْرٍ) … لِحَمْلِهِ عَلَى الْحَيَاةِ » (al-Dardīr) : on le tient pour vivant.",
    tarjih_hattab: null,
    tanbihat: [
      "An-Nawādir explique pourquoi on ne donne rien sur son argent : il a peut-être une raison qui l'en dispense, et que l'on ignore (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Il revient. Que doit-il sur l'argent des années d'absence ? Al-Kharashī penche pour une seule année, comme pour l'argent perdu. Al-Ujhūrī dit : rien, une nouvelle année commence. Al-Dasūqī et al-ʿAdawī, d'après ar-Rammāṣī, trouvent que le sens apparent des textes est de donner pour chaque année : l'absence suspendait seulement le paiement."
    ],
    exemple: "Un marin n'est pas rentré depuis trois ans. Il a laissé soixante brebis et vingt-cinq dinars dans un coffre. Chaque année, son frère donne une bête pour le troupeau. Il laisse les dinars où ils sont. Si le marin revient, on réglera la question de cet argent.",
    erreurs_frequentes: [
      "Arrêter toute zakât parce que le propriétaire a disparu.",
      "Prélever sur son argent, en croyant bien faire."
    ],
    termes: [
      { ar: "مَفْقُود", translit: "mafqoûd", def: "Disparu : celui dont on n'a plus de nouvelles, sans savoir s'il est vivant." },
      { ar: "أَسِير", translit: "asîr", def: "Prisonnier, retenu par l'ennemi." }
    ],
    quiz: [
      { q: "Un homme a disparu en laissant un troupeau. Que fait-on ?", choix: ["Rien avant son retour", "On vend le troupeau", "On donne la zakât du troupeau chaque année", "On le partage"], bonne: 2, explication: "« وَتُزَكَّى مَاشِيَةُ الْأَسِيرِ وَالْمَفْقُودِ وَزَرْعُهُمَا وَنَخْلُهُمَا » (Ibn al-Qāsim, par al-Ḥaṭṭāb)." },
      { q: "Et pour l'argent qu'il a laissé ?", choix: ["On donne chaque année", "On ne donne rien pendant l'absence", "On le donne aux pauvres", "On donne le double"], bonne: 1, explication: "« وَلَا يُزَكَّى نَاضُّهُمَا » (Ibn al-Qāsim, par al-Ḥaṭṭāb)." },
      { q: "Il n'a pas formé d'intention. La zakât de son troupeau compte-t-elle ?", choix: ["Oui, l'intention de celui qui paie suffit", "Non, il faut recommencer", "Seulement s'il revient", "Seulement pour les brebis"], bonne: 0, explication: "« لِأَنَّ نِيَّةَ الْمُخْرِجِ تَقُومُ مَقَامَ نِيَّتِهِ » (al-Dasūqī)." },
      { q: "Mise en situation : ton oncle est prisonnier dans un pays lointain. Tu gardes son verger et ses économies. La récolte de dattes atteint le minimum. Que fais-tu ?", choix: ["Tu ne donnes rien", "Tu donnes sur les économies seulement", "Tu donnes sur les deux", "Tu donnes la zakât des dattes, et tu gardes les économies intactes"], bonne: 3, explication: "« لِأَنَّ التَّنْمِيَةَ فِيهَا مَوْجُودَةٌ بِخِلَافِ الْعَيْنِ » (al-Lakhmī, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "328-329" },
    alertes: [
      "Les textes parlent du prisonnier de guerre (ʿUlaysh). Ils ne disent rien des autres formes de détention.",
      "Savoir qui gère les biens de l'absent, et avec quel droit, n'est pas traité dans ce passage.",
      "La règle sur l'or et l'argent de l'absent est reprise à la fiche 24c.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 480–481 (Shamela 21604, pages 479–480) ; témoins : al-Kharashī et al-ʿAdawī (91/556) ; al-Mawwāq (21611/912) ; ʿUlaysh (21614/592)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-05-24b",
    kitab: "zak", bab: "01", fasl: "05", ordre: 24,
    titre: "Même si la dette égale ce que l'on possède ; une exception pour la zakât al-fitr d'un esclave (droit ancien)",
    titre_ar: "وَإِنْ سَاوَى مَا بِيَدِهِ إلَّا زَكَاةَ فِطْرٍ عَنْ عَبْدٍ عَلَيْهِ مِثْلُهُ",
    objectif: "Savoir si une dette de même nature que la récolte change quelque chose.",
    matn: "وَإِنْ سَاوَى مَا بِيَدِهِ إلَّا زَكَاةَ فِطْرٍ عَنْ عَبْدٍ عَلَيْهِ مِثْلُهُ",
    regle_pratique: "Tu dois autant de blé que tu viens d'en récolter, ou autant de chameaux que tu en possèdes, ou même davantage. Tu donnes quand même la zakât de ta récolte ou de ton troupeau.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Khalīl pousse la règle au bout. Tu récoltes cinq mesures de blé, le minimum exact. Mais tu avais emprunté cinq mesures de blé au printemps. Ce blé semble déjà parti chez ton prêteur. Al-Lakhmī trouvait qu'en bonne logique tu ne devrais rien : te voilà pauvre, ou écrasé de dettes. L'école ne l'a pas suivi. Le blé que tu dois est une promesse ; celui de ton grenier est là, à toi. Il doit sa zakât. L'exception de Khalīl appartient au droit ancien. Celui qui possédait un esclave, en devait un pareil et n'avait rien d'autre ne payait pas pour lui la zakât al-fitr.",
    aqwal: [
      { auteur: "Avis suivi par Khalīl", avis: "La dette ne change rien, même égale à la récolte ou au troupeau, et de même nature.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Kharashī)", avis: "Si la dette est égale, la logique voudrait que la zakât tombe : c'est un pauvre, ou un endetté.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « (وَإِنْ سَاوَى) الدَّيْنُ (مَا بِيَدِهِ) مِنْ ذَلِكَ أَوْ زَادَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Que veut dire « égale » ? Al-Dardīr et al-Kharashī l'entendent de la quantité. Al-ʿAdawī précise : de la même espèce, des chameaux pour des chameaux, comme l'écrit Ibn al-Ḥājib.",
      "L'exception du droit ancien vient de la Mudawwana ; ʿAbd al-Ḥaqq la conteste (al-Dasūqī)."
    ],
    exemple: "Au printemps, Zohra emprunte huit mesures de blé à un voisin. Sa récolte en donne six, plus que le minimum. Tout ira au voisin, et il en manquera deux. Elle donne d'abord la zakât de ses six mesures. Puis elle rembourse ce qu'elle peut.",
    erreurs_frequentes: [
      "Rembourser d'abord, puis dire qu'il ne reste plus assez pour la zakât.",
      "Étendre l'exception du droit ancien à d'autres cas."
    ],
    termes: [
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." },
      { ar: "رَقِيق", translit: "raqîq", def: "Esclave, homme ou femme ; droit classique." }
    ],
    quiz: [
      { q: "Tu possèdes cinq chameaux et tu en dois cinq à un éleveur. Que devient leur zakât ?", choix: ["Elle est due", "Elle tombe", "L'éleveur la paie", "Vous la partagez"], bonne: 0, explication: "« كَمَنْ عَلَيْهِ خَمْسَةُ أَوْسُقٍ أَوْ خَمْسَةٌ مِنْ الْإِبِلِ وَبِيَدِهِ مِثْلُهَا » (al-Dardīr)." },
      { q: "Et si tu en dois dix alors que tu n'en as que cinq ?", choix: ["Elle tombe", "Tu donnes pour dix", "Elle est due quand même", "Tu en donnes la moitié"], bonne: 2, explication: "« أَوْ عَلَيْهِ عَشَرَةٌ وَبِيَدِهِ خَمْسَةٌ » (al-Dardīr) : même règle." },
      { q: "Quel savant trouvait la logique favorable à l'endetté ?", choix: ["Ibn al-Qāsim", "Khalīl", "Ashhab", "Al-Lakhmī"], bonne: 3, explication: "« الْقِيَاسُ سُقُوطُ الزَّكَاةِ لِأَنَّهُ فَقِيرٌ، أَوْ غَارِمٌ » (al-Lakhmī, par al-Kharashī)." },
      { q: "Mise en situation : ta récolte d'orge atteint juste le minimum. Tu en dois la même quantité, et tu n'as rien d'autre. Que fais-tu en premier ?", choix: ["Tu rends toute l'orge", "Tu donnes la zakât de l'orge", "Tu caches ta récolte", "Tu attends l'an prochain"], bonne: 1, explication: "« فَإِنَّ ذَلِكَ لَا يُسْقِطُ شَيْئًا مِنْ الزَّكَاةِ لِتَعَلُّقِهَا بِعَيْنِ ذَلِكَ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "328-329" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr. Les pages indiquées sont celles des segments voisins.",
      "L'exception relève de l'ancien droit de l'esclavage ; elle n'est citée que pour comprendre le texte.",
      "« Mesure » traduit ici le « وَسْق », dont le minimum pour une récolte est de cinq (faṣl zak-01-02).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 481 (Shamela 21604, page 480) ; témoins : al-Kharashī et al-ʿAdawī (91/556) ; ʿUlaysh (21614/592)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-288 */
]);
