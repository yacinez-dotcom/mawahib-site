/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 1 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : début du faṣl zak-01-01 (la zakât du bétail).
   v1.0 : unité 256 — zak-01-01-01 à -07, les conditions, le début des chameaux (Mawāhib, t. 2, p. 255–258 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 430–433) (2026-12-24) ; n° 1513 à 1519 ; témoins : al-Kharashī et al-ʿAdawī (91/501–504),
          al-Mawwāq (21611/808–813), ʿUlaysh (21614/525–528), at-Tawḍīḥ (14442/769–770).
   v1.1 : unité 257 — zak-01-01-07b à -12b, les chameaux à partir de vingt-cinq (Mawāhib, t. 2, p. 258–260 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 433–434) (2026-12-25) ; n° 1520 à 1525 ; témoins : al-Kharashī et al-ʿAdawī (91/504–505),
          al-Mawwāq (21611/812–815), ʿUlaysh (21614/528–532), at-Tawḍīḥ (14442/770–774). */
App.data.ajouterFiches([
  /* Unité 256 — zak-01-01-01 à -07 : les conditions, le début des chameaux */
  {
    id: "zak-01-01-01",
    kitab: "zak", bab: "01", fasl: "01", ordre: 1,
    titre: "La zakât est due sur les chameaux, les bovins, les moutons et les chèvres, à partir d'un certain nombre",
    titre_ar: "تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ",
    objectif: "Savoir ce qu'est la zakât, et sur quels animaux elle est due.",
    matn: "تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ",
    regle_pratique: "La zakât est obligatoire sur trois sortes d'animaux seulement : les chameaux, les bovins, et les moutons et chèvres, dès que le troupeau atteint un nombre minimum.",
    qualification: {
      hukm: "fard",
      nature: "autre",
      effet_si_omis: "En dessous du minimum, rien n'est dû. Celui qui nie l'obligation de la zakât n'est plus musulman, sauf s'il vient d'entrer dans l'islam et ne le savait pas (Ibn Rushd et Ibn ʿArafa, dans Mawāhib)."
    },
    explication: "Le mot زَكَاة (zakâ) a deux sens en arabe : grandir, et purifier. Al-Ḥaṭṭāb explique le lien. La zakât fait grandir le bien dont on la prend, et elle purifie du péché celui qui la donne. Dans la Loi, c'est une part de certains biens, que l'on remet à ceux qui y ont droit. Khalīl commence par le bétail, النَّعَم (an-naʿam) : les chameaux, les bovins, les moutons et les chèvres. Ibn Rushd le dit clairement : aucun autre animal n'est concerné. Il faut encore que le troupeau atteigne un minimum, نِصَاب (nisâb) : cinq chameaux, trente bovins, ou quarante moutons ou chèvres. Les fiches suivantes les détaillent. Pourquoi commencer par les animaux ? Parce qu'ils se multiplient d'eux-mêmes, répond al-Ḥaṭṭāb. Et par les chameaux ? Parce que la lettre d'Abū Bakr sur la zakât commençait par eux.",
    aqwal: [
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Aucun animal n'est soumis à la zakât, sauf les chameaux, les bovins, les moutons et les chèvres.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par Ibn ʿArafa, dans Mawāhib)", avis: "Celui qui nie l'obligation de la zakât est un mécréant.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par Ibn ʿArafa, dans Mawāhib)", avis: "Celui qui la délaisse est un mécréant. Ibn ʿArafa rejette cet avis.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ », c'est-à-dire « الْإِبِلِ وَالْبَقَرِ وَالْغَنَمِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Mālik explique le nisâb ainsi : la quantité qui, une fois atteinte, rend la zakât obligatoire (dans Mawāhib).",
      "Le minimum se compte par troupeau, qu'il soit à un seul propriétaire ou à plusieurs qui les ont mis en commun (al-Dasūqī) : voir les fiches 30 et suivantes."
    ],
    divergences: [
      "Celui qui délaisse la zakât sans la nier : mécréant (Ibn Ḥabīb), ou non (Ibn ʿArafa)."
    ],
    exemple: "Un éleveur a cent chevaux, douze ânes et trente-cinq brebis. Il ne doit pas de zakât sur le bétail : les chevaux et les ânes n'en font pas partie, et il lui manque cinq brebis pour atteindre quarante.",
    erreurs_frequentes: [
      "Croire que la zakât du bétail porte sur tous les animaux d'une ferme.",
      "Croire qu'elle est due dès la première bête."
    ],
    termes: [
      { ar: "زَكَاة", translit: "zakâ", def: "Part obligatoire de certains biens, que l'on remet à ceux que la Loi désigne. En arabe, le mot évoque la croissance et la pureté." },
      { ar: "النَّعَم", translit: "an-naʿam", def: "Le bétail : chameaux, bovins, moutons et chèvres." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Quels animaux sont soumis à la zakât du bétail ?", choix: ["Chameaux, bovins, moutons et chèvres", "Tous les animaux que l'on possède", "Chevaux, ânes et mulets", "Chameaux et chevaux seulement"], bonne: 0, explication: "« الْإِبِلِ وَالْبَقَرِ وَالْغَنَمِ » (al-Dardīr)." },
      { q: "Que veut dire « nisâb » ?", choix: ["La part que l'on donne", "Le pauvre qui la reçoit", "Le nombre à partir duquel elle est due", "Le mois où on la donne"], bonne: 2, explication: "« الْقَدْرُ الَّذِي إذَا بَلَغَهُ الْمَالُ وَجَبَتْ فِيهِ الزَّكَاةُ » (Mālik, dans Mawāhib)." },
      { q: "Mise en situation : tu possèdes vingt chevaux, et rien d'autre. Dois-tu la zakât du bétail ?", choix: ["Oui, un cheval", "Non, aucune", "Oui, un mouton", "Oui, une somme d'argent"], bonne: 1, explication: "« وَلَا تَجِبُ الزَّكَاةُ فِي شَيْءٍ مِنْ الْحَيَوَانِ سِوَى الْإِبِلِ وَالْبَقَرِ وَالْغَنَمِ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Quels sont les deux sens du mot arabe « zakâ » ?", choix: ["Impôt et amende", "Jeûne et prière", "Partage et héritage", "Croissance et pureté"], bonne: 3, explication: "« النُّمُوُّ وَالْبَرَكَةُ » et « وَيُطْلَقُ عَلَى التَّطْهِيرِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "255-256" },
    alertes: [
      "Le « ص » de Mawāhib n'a pas le mot « نِصَابِ » ; il est chez al-Dardīr, al-Kharashī, al-Mawwāq et ʿUlaysh.",
      "Les chevaux et les ânes de l'exemple viennent de nous, d'après la phrase d'Ibn Rushd. S'ils sont achetés pour être revendus, ils relèvent de la zakât des marchandises (faṣl 05).",
      "Texte : Mawāhib (569/805) porte « وَعُلِمَ وُجُوبِهَا لِغَيْرِ حَدِيثِ الْإِسْلَامِ ضَرُورِيٌّ » ; lecture proposée d'après la grammaire : « وَعِلْمُ وُجُوبِهَا » (n° 1513).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 430–431 (Shamela 21604, pages 429–430) ; témoins : al-Kharashī et al-ʿAdawī (91/501–502) ; al-Mawwāq (21611/808–809) ; ʿUlaysh (21614/525–526) ; at-Tawḍīḥ (14442/769)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-02",
    kitab: "zak", bab: "01", fasl: "01", ordre: 2,
    titre: "Il faut en être pleinement propriétaire depuis une année entière",
    titre_ar: "بِمِلْكٍ وَحَوْلٍ كَمُلَا",
    objectif: "Connaître les deux conditions générales : la propriété et l'année.",
    matn: "بِمِلْكٍ وَحَوْلٍ كَمُلَا",
    regle_pratique: "La zakât n'est due que si l'on est pleinement propriétaire du troupeau, et depuis une année lunaire entière.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sans propriété complète, ou avant la fin de l'année, la zakât n'est pas due (al-Dardīr)."
    },
    explication: "Première condition : être propriétaire, مِلْك (milk). Celui qui garde les bêtes d'un autre, celui qui les a trouvées ou volées ne doit rien sur elles : elles ne sont pas à lui. Cette propriété doit être complète, c'est-à-dire que l'on peut en disposer librement. Dans le droit classique, cela excluait l'esclave. Al-Ḥaṭṭāb ajoute une précision : il faut posséder les bêtes elles-mêmes, et non une créance. Si quelqu'un te doit cinq chameaux et te les remet trois ans plus tard, l'année commence le jour où tu les reçois. Seconde condition : une année entière, حَوْل (hawl), doit passer sur le troupeau. Tous sont d'accord sur ce point. Là où un collecteur passe, on attend aussi sa venue ; la fiche 42b en parlera.",
    aqwal: [
      { auteur: "Mālik (dans Mawāhib)", avis: "Celui à qui l'on devait des chameaux, et qui les reçoit des années plus tard, compte une nouvelle année à partir de ce jour.", statut: "non_precise" },
      { auteur: "Sanad, aṭ-Ṭirāz (dans Mawāhib)", avis: "Tous sont d'accord là-dessus.", statut: "non_precise" },
      { auteur: "Mālik, rapporté par Ibn Wahb (dans Mawāhib)", avis: "Le boucher qui achète des moutons pour les abattre, et les a encore un an plus tard, en donne la zakât.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا تَجِبُ عَلَى غَاصِبٍ وَمُودَعٍ بِالْفَتْحِ وَمُلْتَقِطٍ », et « وَكَذَا إنْ لَمْ يَكْمُلْ الْحَوْلُ » (al-Dardīr).",
    tarjih_hattab: "La propriété du nisâb est la cause (sabab) de la zakât, comme le dit al-Qarāfī, plutôt qu'une simple condition : « وَهُوَ الظَّاهِرُ ».",
    tanbihat: [
      "Là où il n'y a pas de collecteur, on peut donner la zakât du bétail un peu avant la fin de l'année, un mois environ : c'est une dispense (al-Dardīr, al-Kharashī).",
      "Pour des petits nés dans l'année, on regarde l'année de leurs mères (al-Dasūqī) : voir les fiches 02b et 04.",
      "Une dette ne dispense pas de la zakât du bétail (aṭ-Ṭirāz, dans Mawāhib)."
    ],
    divergences: [
      "La propriété du nisâb : une cause (al-Qarāfī, al-Ḥaṭṭāb, ʿUlaysh), ou une condition (Ibn al-Ḥājib, Ibn ʿArafa ; avis le plus fort pour al-ʿAdawī). Le résultat pratique est le même."
    ],
    exemple: "Le 1er mouharram, Younès achète soixante brebis. Son cousin lui en confie quarante autres à garder. Un an plus tard, Younès donne la zakât sur ses soixante brebis. Celles du cousin ne comptent pas : c'est au cousin d'y penser.",
    erreurs_frequentes: [
      "Donner la zakât sur des bêtes que l'on garde pour quelqu'un.",
      "Compter l'année à partir du jour où la bête nous était due, et non du jour où on l'a reçue."
    ],
    termes: [
      { ar: "مِلْك", translit: "milk", def: "Propriété : le droit de disposer librement d'un bien." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." },
      { ar: "مُودَع", translit: "moûdaʿ", def: "Celui à qui l'on a confié un bien à garder." }
    ],
    quiz: [
      { q: "Quelles sont les deux conditions de cette fiche ?", choix: ["L'âge et la richesse", "La propriété et l'année entière", "La pluie et le pâturage", "La vente et le bénéfice"], bonne: 1, explication: "« بِمِلْكٍ وَحَوْلٍ كَمُلَا »." },
      { q: "Mise en situation : ton voisin te confie cinquante moutons pendant deux ans. Qui en doit la zakât ?", choix: ["Toi, car tu les nourris", "Vous deux, à moitié", "Le berger que tu paies", "Ton voisin, pas toi"], bonne: 3, explication: "« فَلَا تَجِبُ عَلَى غَاصِبٍ وَمُودَعٍ بِالْفَتْحِ وَمُلْتَقِطٍ » (al-Dardīr)." },
      { q: "On te devait des chameaux ; tu les reçois après trois ans. Quand l'année commence-t-elle ?", choix: ["Le jour de la dette", "Trois ans plus tôt", "Le jour où tu les reçois", "Le jour où tu les vends"], bonne: 2, explication: "« فَقَبَضَهَا بَعْدَ أَعْوَامٍ أَنَّهُ يَسْتَقْبِلُ بِهَا » (Mālik, dans Mawāhib)." },
      { q: "Un boucher garde des moutons plus d'un an avant de les abattre. Que doit-il ?", choix: ["La zakât", "Rien, il est boucher", "Une amende", "Seulement une aumône libre"], bonne: 0, explication: "« إنَّهُ يُزَكِّيهَا » (Mālik, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "256" },
    alertes: [
      "Le mot « lunaire » vient d'al-ʿAdawī, qui parle d'années comptées par les lunes là où aucun collecteur ne passe.",
      "L'esclave et ses biens relèvent du droit classique ; la fiche ne les cite que pour expliquer le mot « pleinement ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 431 (Shamela 21604, page 430) ; témoins : al-Kharashī et al-ʿAdawī (91/502) ; al-Mawwāq (21611/808–810) ; ʿUlaysh (21614/526) ; at-Tawḍīḥ (14442/769)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-02b",
    kitab: "zak", bab: "01", fasl: "01", ordre: 2,
    titre: "Même si on leur donne leur nourriture, si elles travaillent ou si ce sont des petits",
    titre_ar: "وَإِنْ مَعْلُوفَةً وَعَامِلَةً وَنِتَاجًا",
    objectif: "Savoir que la façon d'élever ses bêtes ne change pas l'obligation.",
    matn: "وَإِنْ مَعْلُوفَةً وَعَامِلَةً وَنِتَاجًا",
    regle_pratique: "Dans l'école malikite, la zakât est due même si l'on nourrit ses bêtes toute l'année, si elles travaillent, ou si le troupeau n'est fait que de petits.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si le troupeau n'a que des petits, on n'en donne pas un : on achète une bête qui a l'âge demandé (al-Mudawwana, par al-Mawwāq)."
    },
    explication: "Un hadith parle de la zakât des moutons « qui paissent », سَائِمَة (sâ'ima). Faut-il en conclure que les bêtes nourries à l'étable n'en doivent pas ? D'autres écoles le pensent. Les malikites répondent que le hadith décrit ce qui se faisait le plus souvent chez les Arabes : leurs troupeaux vivaient au pâturage. Il ne pose pas de condition. Il en va de même pour les bêtes qui labourent, portent ou tirent l'eau. Et pour les petits ? Mālik a répondu sur un troupeau entier d'agneaux, de veaux ou de chamelons : s'il atteint le nombre voulu, la zakât est due. Mais le petit n'a pas l'âge pour être donné. Le propriétaire en achète donc un qui l'a.",
    aqwal: [
      { auteur: "Mālik (par Abū ʿUmar, dans al-Mawwāq)", avis: "Les bêtes nourries et celles qui travaillent sont soumises à la zakât, comme celles qui paissent.", statut: "non_precise" },
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Un troupeau entier d'agneaux, de veaux ou de chamelons compte ; le propriétaire doit acheter une bête qui convienne.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَلَوْ فِي كُلِّ الْحَوْلِ » pour les bêtes nourries, « فِي حَرْثٍ أَوْ حَمْلٍ أَوْ سَقْيٍ » pour celles qui travaillent (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "L'année des petits est celle de leurs mères. Si toutes les mères meurent et qu'il reste assez de petits, on donne la zakât à la date des mères (al-Dasūqī, ʿUlaysh).",
      "La même règle vaut pour un troupeau dont toutes les bêtes sont malades ou ont un défaut : on achète une bête qui convienne (al-Mudawwana, par al-Mawwāq)."
    ],
    divergences: [
      "Hors de l'école, cités par al-Dasūqī : pour ash-Shāfiʿī, rien n'est dû si les bêtes ont été nourries, même une semaine ; pour Abū Ḥanīfa et Aḥmad, si elles l'ont été toute l'année ou presque ; pour Dāwūd, les petits ne comptent pas."
    ],
    exemple: "Dans sa ferme du Jura, Sofiane garde quarante-cinq chèvres à l'étable tout l'hiver et leur achète du foin. Un ami lui dit que, puisqu'il les nourrit, il ne doit rien. Dans l'école malikite, si : quarante-cinq chèvres pendant un an, la zakât est due.",
    erreurs_frequentes: [
      "Croire que les bêtes nourries au foin sont dispensées de zakât dans l'école malikite.",
      "Donner un agneau trop jeune, parce que l'on n'a que des agneaux."
    ],
    termes: [
      { ar: "سَائِمَة", translit: "sâ'ima", def: "Bête qui se nourrit elle-même au pâturage." },
      { ar: "مَعْلُوفَة", translit: "maʿloûfa", def: "Bête à qui l'on donne sa nourriture." },
      { ar: "عَامِلَة", translit: "ʿâmila", def: "Bête qui travaille : labour, transport, eau." },
      { ar: "نِتَاج", translit: "nitâj", def: "Les petits du troupeau." }
    ],
    quiz: [
      { q: "Des bœufs de labour, assez nombreux, sont-ils soumis à la zakât ?", choix: ["Non, car ils travaillent", "Oui, mais à moitié", "Oui, comme les autres", "Non, sauf s'ils sont vieux"], bonne: 2, explication: "« وَعَامِلَةً » (Khalīl), « فِي حَرْثٍ أَوْ حَمْلٍ أَوْ سَقْيٍ » (al-Dardīr)." },
      { q: "Comment l'école comprend-elle le mot « qui paissent » dans le hadith ?", choix: ["Il décrit le cas le plus courant", "Il pose une condition", "Il est ajouté par erreur", "Il parle des chameaux seulement"], bonne: 0, explication: "« لِأَنَّهُ الْغَالِبُ عَلَى مَوَاشِي الْعَرَبِ » (al-Dasūqī)." },
      { q: "Mise en situation : ton troupeau ne compte que cinquante agneaux. Que donnes-tu ?", choix: ["Un agneau du troupeau", "Rien, ils sont trop petits", "Deux agneaux à la place d'un mouton", "Une bête de l'âge voulu, que tu achètes"], bonne: 3, explication: "« كُلِّفَ رَبُّهَا أَنْ يَشْتَرِيَ مَا يَجْزِيهِ » (Mālik, par al-Mawwāq)." },
      { q: "Les mères sont mortes, il reste assez de petits. Quelle année compte-t-on ?", choix: ["Celle du dernier né", "Celle des mères", "Une nouvelle année", "Aucune, rien n'est dû"], bonne: 1, explication: "« زَكَّى النِّتَاجَ عَلَى حَوْلِ الْأُمَّهَاتِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "256" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins. La page indiquée est celle où il se placerait.",
      "Texte : al-Dasūqī (21604/431) porte « وَالْعَامِلَةُ فِيهَا عِنْدَ الشَّافِعِيِّ وَأَبِي حَنِيفَةَ » ; il manque la négation. Corrigé d'après al-Kharashī (91/502), qui dit que ces deux écoles ne l'imposent pas (n° 1514).",
      "Al-ʿAdawī discute l'argument tiré du hadith, sans remettre en cause la règle.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 432 (Shamela 21604, page 431) ; témoins : al-Kharashī et al-ʿAdawī (91/502) ; al-Mawwāq (21611/810) ; ʿUlaysh (21614/526) ; at-Tawḍīḥ (14442/769)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-03",
    kitab: "zak", bab: "01", fasl: "01", ordre: 3,
    titre: "Mais non sur une bête née d'un croisement avec une bête sauvage",
    titre_ar: "لَا مِنْهَا وَمِنْ الْوَحْشِ",
    objectif: "Savoir ce qu'il en est des bêtes nées d'un croisement avec un animal sauvage.",
    matn: "لَا مِنْهَا وَمِنْ الْوَحْشِ",
    regle_pratique: "Une bête née d'un animal domestique et d'un animal sauvage n'est pas soumise à la zakât, que la mère soit domestique ou sauvage.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Ces bêtes ne comptent pas dans le nombre minimum ; rien n'est dû sur elles."
    },
    explication: "Un bouc de gazelle saillit une chèvre, ou un taureau sauvage une vache. Le petit est-il du bétail ? Al-Kharashī répond : on n'est pas certain qu'il en fasse partie ; la zakât n'est donc pas due. Ibn Bashīr a relevé trois avis dans l'école : jamais de zakât, toujours, ou seulement si la mère est domestique. Khalīl suit le premier, qu'al-Dasūqī dit le plus répandu. Al-Ḥaṭṭāb écarte le deuxième, qu'il juge faible : al-Lakhmī ne connaissait personne qui impose la zakât quand la mère est sauvage. Mais il note que le troisième a aussi été dit le plus répandu, par al-Jazūlī.",
    aqwal: [
      { auteur: "Ibn ʿAbd al-Ḥakam ; Ibn ʿAbd as-Salām le juge juste (dans Mawāhib)", avis: "Pas de zakât, quelle que soit la mère.", statut: "mashhur" },
      { auteur: "Ibn al-Qaṣṣār (dans Mawāhib)", avis: "Zakât si la mère est domestique, car le petit suit sa mère ; sinon, non.", statut: "qawl" },
      { auteur: "Avis rapporté par Ibn Bashīr et Ibn al-Ḥājib (dans Mawāhib)", avis: "Zakât dans tous les cas.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « كَمَا لَوْ ضَرَبَتْ فَحَوْلُ الظِّبَاءِ إنَاثَ الْغَنَمِ أَوْ الْعَكْسِ » (al-Dardīr) ; « هَذَا هُوَ الْمَشْهُورُ » (al-Dasūqī).",
    tarjih_hattab: "L'avis « zakât dans tous les cas » est écarté : « وَهُوَ ضَعِيفٌ ».",
    tanbihat: [
      "Et les petits de ces petits ? Al-Dardīr et al-Kharashī étendent la règle à toute leur descendance. Al-Bunānī, suivi par al-Dasūqī, la limite au premier croisement : ensuite, la zakât est due sans désaccord.",
      "Al-Ḥaṭṭāb remarque que le troisième avis s'accorde avec ce que Khalīl dit plus loin pour le sacrifice."
    ],
    divergences: [
      "Quel est l'avis le plus répandu ? Jamais de zakât (al-Dasūqī), ou selon la mère (al-Jazūlī, cité par al-Ḥaṭṭāb et al-ʿAdawī)."
    ],
    exemple: "Dans un parc animalier, on a croisé des vaches avec un taureau sauvage. Le propriétaire a trente-deux vaches ordinaires et dix petits nés de ce croisement. Il compte trente-deux bêtes, non quarante-deux : il donne un veau.",
    erreurs_frequentes: [
      "Compter les bêtes croisées avec le troupeau pour atteindre le minimum.",
      "Croire que l'école n'a qu'un avis sur la question."
    ],
    termes: [
      { ar: "النَّعَم", translit: "an-naʿam", def: "Le bétail : chameaux, bovins, moutons et chèvres." },
      { ar: "وَحْش", translit: "wahch", def: "Les animaux sauvages, comme la gazelle ou le bœuf sauvage." }
    ],
    quiz: [
      { q: "Une bête naît d'une chèvre et d'une gazelle mâle. Que dit l'avis suivi par Khalīl ?", choix: ["Pas de zakât sur elle", "Zakât entière", "Demi-zakât", "Zakât si elle est grande"], bonne: 0, explication: "« لَا مِنْهَا وَمِنْ الْوَحْشِ »." },
      { q: "Quelle raison al-Kharashī donne-t-il ?", choix: ["Elle est trop rare", "Sa viande est interdite", "Elle appartient à tous", "On n'est pas sûr qu'elle fasse partie du bétail"], bonne: 3, explication: "« لِعَدَمِ تَحَقُّقِ دُخُولِ هَذَا النَّوْعِ تَحْتَ جِنْسِ بَهِيمَةِ الْأَنْعَامِ » (al-Kharashī)." },
      { q: "Mise en situation : tu as trente-cinq brebis et six bêtes nées d'un croisement avec un mouflon sauvage. Dois-tu la zakât ?", choix: ["Oui, car cela fait quarante et une", "Non, seules trente-cinq comptent", "Oui, une bête croisée", "Oui, deux moutons"], bonne: 1, explication: "Les bêtes croisées ne comptent pas, et trente-cinq est en dessous de quarante." },
      { q: "De quoi dépend la réponse, pour Ibn al-Qaṣṣār ?", choix: ["Du père", "De la taille", "De la mère", "De l'année"], bonne: 2, explication: "« إِنْ كَانَتْ الْأُمَّهَاتُ مِنَ النَّعَمِ وَجَبَتْ » (at-Tawḍīḥ)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "256-257" },
    alertes: [
      "Le champ « hukm » n'a pas de case pour « rien n'est dû » ; « mubah » est notre choix.",
      "Le mouflon du quiz et le taureau de l'exemple sont de nous ; les textes citent la gazelle et le bœuf sauvage.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 432 (Shamela 21604, page 431) ; témoins : al-Kharashī et al-ʿAdawī (91/502) ; al-Mawwāq (21611/810–811) ; ʿUlaysh (21614/526–527) ; at-Tawḍīḥ (14442/769–770)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-04",
    kitab: "zak", bab: "01", fasl: "01", ordre: 4,
    titre: "Des bêtes acquises en cours d'année s'ajoutent au troupeau, s'il atteignait déjà le minimum",
    titre_ar: "وَضُمَّتْ الْفَائِدَةُ لَهُ وَإِنْ قَبْلَ حَوْلِهِ بِيَوْمٍ لَا لِأَقَلَّ",
    objectif: "Savoir quelle date compter quand un troupeau s'agrandit en cours d'année.",
    matn: "وَضُمَّتْ الْفَائِدَةُ لَهُ وَإِنْ قَبْلَ حَوْلِهِ بِيَوْمٍ لَا لِأَقَلَّ",
    regle_pratique: "Si le troupeau atteignait déjà le minimum, les bêtes de même espèce acquises ensuite s'y ajoutent, même un jour avant la fin de l'année, et l'on donne la zakât sur le tout. S'il était trop petit, l'année repart du jour où l'on complète.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une espèce différente garde sa propre année : cinq chameaux reçus ne s'ajoutent pas aux moutons (al-Dasūqī)."
    },
    explication: "Tu as quarante brebis depuis onze mois. Tu en achètes quatre-vingt-dix. À la fin de l'année, comptes-tu quarante ou cent trente ? Cent trente, dit Mālik dans la Mudawwana : on donne la zakât sur le tout, à la date du premier troupeau. Peu importe que les nouvelles bêtes viennent d'un achat, d'un héritage ou d'un cadeau. Mais si tu n'en avais que trente, ton premier troupeau ne comptait pas encore. L'année commence alors le jour où tu atteins quarante. Une exception : les naissances. Les petits suivent l'année de leurs mères, même si les mères étaient trop peu nombreuses. L'argent, lui, obéit à une autre règle : chaque somme garde son année. Al-Dardīr explique pourquoi. Pour le bétail, un collecteur se déplace, et l'on ne peut pas lui demander de revenir pour chaque achat.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Celui qui ajoute des bêtes à un troupeau suffisant donne la zakât sur le tout, à la date du premier ; si le premier était trop petit, il compte une année à partir du second.", statut: "non_precise" },
      { auteur: "Avis rapporté sans attribution (par al-ʿAdawī)", avis: "Là où il n'y a pas de collecteur, chaque acquisition garde sa propre année, comme pour l'argent.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « إذَا كَانَتْ مِنْ جِنْسِهِ », et si le premier troupeau est trop petit, « وَيَسْتَقْبِلُ بِهَا حَوْلًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Même là où aucun collecteur ne passe, les bêtes s'ajoutent : c'est l'avis le plus répandu (al-ʿAdawī, d'après la ʿUtbiyya).",
      "Si le premier troupeau tombe sous le minimum avant la fin de l'année, il ne sert plus de base : on compte une nouvelle année avec les bêtes acquises (at-Tawḍīḥ, dans Mawāhib).",
      "Celui qui possède cinq chameaux depuis un an et reçoit, avant la venue du collecteur, d'autres chameaux qu'on lui devait, les compte tous (aṭ-Ṭirāz, dans Mawāhib)."
    ],
    divergences: [
      "Sans collecteur : on ajoute (avis le plus répandu), ou chaque acquisition garde son année (avis rapporté sans attribution)."
    ],
    exemple: "Amina a cinquante chèvres. Leur année finit le 10 ramadan. Le 9, son père lui en donne quatre-vingts. Le lendemain, elle compte cent trente bêtes et en donne deux. Son frère, lui, n'avait que vingt chèvres et en reçoit autant : son année commence ce jour-là.",
    erreurs_frequentes: [
      "Faire repartir l'année à chaque achat, alors que le troupeau était déjà suffisant.",
      "Traiter l'argent comme le bétail : les deux règles sont différentes."
    ],
    termes: [
      { ar: "فَائِدَةُ الْمَاشِيَةِ", translit: "fâ'idatou l-mâchiya", def: "Bêtes nouvellement acquises : achat, héritage, cadeau, bêtes reçues en paiement." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Tu as quarante brebis depuis presque un an, et tu en achètes quatre-vingt-dix. Sur combien donnes-tu la zakât ?", choix: ["Quarante", "Quatre-vingt-dix", "Aucune, l'année repart", "Cent trente"], bonne: 3, explication: "« زَكَّى الْجَمِيعَ لِحَوْلِ الْأُولَى » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : tu avais trente brebis ; tu en reçois vingt aujourd'hui. Quand donnes-tu la zakât ?", choix: ["Aujourd'hui même", "Dans un an, à partir d'aujourd'hui", "À la date des trente premières", "Jamais"], bonne: 1, explication: "« اسْتَقْبَلَ بِالْجَمِيعِ حَوْلًا مِنْ يَوْمِ أَفَادَ الْآخِرَةَ » (Mālik, par al-Mawwāq)." },
      { q: "Trente brebis mettent bas quinze agneaux. Quelle date compte-t-on ?", choix: ["Celle des mères", "Celle de la naissance", "Celle du sevrage", "Une nouvelle année"], bonne: 0, explication: "« فَحَوْلُهَا حَوْلُهُنَّ » (al-Dasūqī)." },
      { q: "Tu as quarante moutons et tu reçois cinq chameaux. Les ajoutes-tu ?", choix: ["Oui, comme quarante-cinq bêtes", "Oui, s'ils sont jeunes", "Non, chaque espèce a son année", "Non, les chameaux ne comptent jamais"], bonne: 2, explication: "« لَكَانَ كُلٌّ عَلَى حَوْلِهِ اتِّفَاقًا » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "257" },
    alertes: [
      "Texte : Mawāhib (569/807) porte « عَلَى حَوْلِ الْأُمَّهَاتِ أَقَلَّ مِنْ نِصَابٍ » ; il manque une liaison. Corrigé d'après al-Dasūqī : « وَإِنْ كَانَتْ الْأُمَّهَاتُ أَقَلَّ مِنْ نِصَابٍ » (n° 1515).",
      "Texte : al-Dasūqī (21604/431) cite Khalīl avec « وَضُمِنَتْ الْفَائِدَةُ » ; corrigé d'après tous les autres textes : « وَضُمَّتْ » (n° 1516).",
      "Le « ص » de Mawāhib porte « لَا أَقَلَّ » ; « لَا لِأَقَلَّ » est chez al-Dardīr, al-Kharashī et ʿUlaysh.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 432–433 (Shamela 21604, pages 431–432) ; témoins : al-Kharashī et al-ʿAdawī (91/502–503) ; al-Mawwāq (21611/811) ; ʿUlaysh (21614/527)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-05",
    kitab: "zak", bab: "01", fasl: "01", ordre: 5,
    titre: "Les chameaux : un mouton pour cinq têtes",
    titre_ar: "الْإِبِلُ فِي كُلِّ خَمْسٍ ضَائِنَةٌ",
    objectif: "Calculer la zakât de cinq à vingt-quatre chameaux.",
    matn: "الْإِبِلُ فِي كُلِّ خَمْسٍ ضَائِنَةٌ",
    regle_pratique: "De cinq à vingt-quatre chameaux, on donne un mouton pour chaque groupe entier de cinq : un pour cinq, deux pour dix, trois pour quinze, quatre pour vingt.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "En dessous de cinq chameaux, rien n'est dû. Entre deux paliers, les bêtes en plus ne changent rien (al-Mudawwana, dans Mawāhib)."
    },
    explication: "Un chameau a beaucoup de valeur. En donner un sur cinq serait trop lourd. Pour les petits troupeaux, la zakât des chameaux se paie donc en moutons. Le calcul est simple : on compte les groupes entiers de cinq. Neuf chameaux font un groupe : un mouton. Quatorze en font deux : deux moutons. Les bêtes entre deux paliers s'appellent وَقَص (waqas), et l'on ne donne rien pour elles. Khalīl dit ضَائِنَة (dâ'ina), un mot au féminin. Faut-il une brebis ? Non. Pour Ibn al-Qāsim et Ashhab, un mâle convient aussi, comme dans la zakât des moutons. La bête doit avoir l'âge demandé, un an ; la fiche 17 y reviendra. À partir de vingt-cinq chameaux, on ne donne plus de moutons, mais un chameau.",
    aqwal: [
      { auteur: "At-Talqīn (par al-Mawwāq)", avis: "Rien avant cinq chameaux ; puis un mouton pour cinq, deux pour dix, trois pour quinze, quatre pour vingt.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim et Ashhab (dans Mawāhib)", avis: "Le mouton peut être un mâle ou une femelle.", statut: "non_precise" },
      { auteur: "Ibn al-Qaṣṣār (dans Mawāhib)", avis: "Il faut une femelle.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فِي كُلِّ خَمْسٍ مِنْهَا ضَائِنَةٌ » ; le mot vaut pour le mâle et la femelle : « فَيَشْمَلُ الذَّكَرَ وَالْأُنْثَى » (al-Dardīr).",
    tarjih_hattab: "Rien n'est dû sur les bêtes entre deux paliers : al-Ḥaṭṭāb défend ici Khalīl, car c'est la doctrine de la Mudawwana.",
    tanbihat: [
      "Mālik a dit aussi que le mouton est dû pour les cinq chameaux et pour ceux qui les dépassent. Cela ne change rien pour un propriétaire seul ; l'effet apparaît quand deux personnes mettent leurs troupeaux en commun (at-Tawḍīḥ, dans Mawāhib).",
      "Al-Ḥaṭṭāb n'a trouvé personne qui exige une femelle pour les chameaux et accepte un mâle pour les moutons."
    ],
    divergences: [
      "Mâle ou femelle : les deux (Ibn al-Qāsim, Ashhab), ou femelle seulement (Ibn al-Qaṣṣār)."
    ],
    exemple: "Un éleveur du Sud tunisien compte ses chameaux à la fin de l'année : dix-huit. Il fait trois groupes de cinq, et il en reste trois. Il donne trois moutons. L'an prochain, s'il en a vingt, il en donnera quatre.",
    erreurs_frequentes: [
      "Donner un mouton de plus pour les bêtes qui dépassent un palier.",
      "Continuer à donner des moutons à partir de vingt-cinq chameaux."
    ],
    termes: [
      { ar: "ضَائِنَة", translit: "dâ'ina", def: "Un mouton ou une brebis, par opposition à la chèvre." },
      { ar: "وَقَص", translit: "waqas", def: "Les bêtes en plus, entre deux paliers, pour lesquelles on ne donne rien." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Combien donne-t-on pour dix chameaux ?", choix: ["Un mouton", "Deux moutons", "Un chameau", "Dix moutons"], bonne: 1, explication: "Deux groupes de cinq : « فَإِذَا بَلَغَتْ عَشْرًا فَفِيهَا شَاتَانِ » (at-Talqīn, par al-Mawwāq)." },
      { q: "Mise en situation : tu possèdes quatre chameaux depuis des années. Que dois-tu ?", choix: ["Un mouton", "Un demi-mouton", "Rien", "Un chameau"], bonne: 2, explication: "« وَلَا شَيْءَ فِي أَقَلَّ مِنْ خَمْسَةٍ » (al-Kharashī)." },
      { q: "Et pour dix-neuf chameaux ?", choix: ["Trois moutons", "Quatre moutons", "Deux moutons", "Dix-neuf moutons"], bonne: 0, explication: "« فَفِيهَا ثَلَاثُ شِيَاهٍ إلَى تِسْعَ عَشْرَةَ » (al-Kharashī)." },
      { q: "Le mouton donné doit-il être une femelle ?", choix: ["Oui, toujours", "Oui, sauf pour cinq chameaux", "Non, il faut un mâle", "Non, un mâle convient aussi"], bonne: 3, explication: "« فَيَشْمَلُ الذَّكَرَ وَالْأُنْثَى » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "257-258" },
    alertes: [
      "Les deux premières phrases de l'explication (la valeur d'un chameau) sont de nous, pour aider à comprendre ; at-Tawḍīḥ dit seulement qu'il n'y a ici qu'à suivre ce qui a été transmis.",
      "Texte : Mawāhib (569/807) porte « فِي جَمْعِ الْمَاشِيَةِ » ; lecture proposée d'après le sens : « فِي جَمِيعِ الْمَاشِيَةِ » (n° 1517).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 432–433 (Shamela 21604, pages 431–432) ; témoins : al-Kharashī et al-ʿAdawī (91/503–504) ; al-Mawwāq (21611/811–812) ; ʿUlaysh (21614/527–528) ; at-Tawḍīḥ (14442/770)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-06",
    kitab: "zak", bab: "01", fasl: "01", ordre: 6,
    titre: "Une chèvre, si le pays élève surtout des chèvres",
    titre_ar: "إنْ لَمْ يَكُنْ جُلُّ غَنَمِ الْبَلَدِ الْمَعْزَ وَإِنْ خَالَفَتْهُ",
    objectif: "Savoir s'il faut donner un mouton ou une chèvre pour ses chameaux.",
    matn: "إنْ لَمْ يَكُنْ جُلُّ غَنَمِ الْبَلَدِ الْمَعْزَ وَإِنْ خَالَفَتْهُ",
    regle_pratique: "Pour les chameaux, on donne un mouton ; mais si la région élève surtout des chèvres, on donne une chèvre. On regarde les troupeaux de la région, non les siens.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Donner un mouton quand une chèvre suffisait est accepté. Donner une chèvre quand un mouton est dû ne suffit pas (Mālik, dans Mawāhib)."
    },
    explication: "La fiche précédente disait : un mouton pour cinq chameaux. Un mouton ou une chèvre ? Cela dépend de la région. Si l'on y élève surtout des moutons, ou autant des deux, c'est un mouton. Si les chèvres sont plus nombreuses, c'est une chèvre. Et si le propriétaire a lui-même des chèvres dans un pays de moutons ? Mālik répond : on ne regarde pas ce qu'il possède. Il se procure la bête qu'il faut. Il peut toujours donner mieux, c'est-à-dire un mouton : on doit l'accepter. S'il n'y a ni moutons ni chèvres dans la région, on prend pour modèle la région la plus proche.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "On prend l'espèce la plus élevée dans la région, que le propriétaire en ait ou non ; il peut donner mieux.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (dans Mawāhib)", avis: "Si les deux espèces sont à égalité, il est plus juste de laisser choisir le collecteur.", statut: "qawl" },
      { auteur: "Ashhab (dans Mawāhib)", avis: "Une chèvre peut remplacer le mouton dû, si elle est belle au point de le valoir.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَالْعِبْرَةُ بِغَنَمِ الْبَلَدِ », et à égalité un mouton : « أَوْ تَسَاوَيَا » (al-Dardīr).",
    tarjih_hattab: "S'il faut se régler sur la région voisine, on regarde aussi l'espèce qui y est la plus élevée : « وَالظَّاهِرُ أَنَّهُ يُرَاعَى ».",
    tanbihat: [
      "Quand le propriétaire donne un mouton à la place d'une chèvre, le collecteur est obligé de l'accepter (al-Dasūqī).",
      "Zarrūq se demandait si les « moutons des Turcs » sont à compter avec les moutons ou avec les chèvres ; il n'a rien trouvé là-dessus (dans Mawāhib)."
    ],
    divergences: [
      "Autant de moutons que de chèvres dans la région : un mouton (Khalīl, al-Dardīr), ou le choix au collecteur (Ibn ʿAbd as-Salām). Ibn Hārūn parle aussi d'un choix laissé au propriétaire."
    ],
    exemple: "Moussa a sept chameaux et quelques chèvres. Autour de lui, tout le monde élève des moutons. Il pensait donner une de ses chèvres. Il doit plutôt acheter un mouton au marché.",
    erreurs_frequentes: [
      "Choisir l'espèce d'après son propre troupeau.",
      "Donner une chèvre dans une région de moutons, parce qu'elle coûte moins cher."
    ],
    termes: [
      { ar: "ضَائِنَة", translit: "dâ'ina", def: "Un mouton ou une brebis, par opposition à la chèvre." },
      { ar: "مَعْز", translit: "maʿz", def: "Les chèvres." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Sur quoi se règle-t-on pour choisir entre mouton et chèvre ?", choix: ["Sur les troupeaux de la région", "Sur son propre troupeau", "Sur le prix du marché", "Sur l'âge des chameaux"], bonne: 0, explication: "« فَالْعِبْرَةُ بِغَنَمِ الْبَلَدِ » (al-Dardīr)." },
      { q: "Mise en situation : ta région élève surtout des chèvres, et tu veux donner un mouton. Est-ce accepté ?", choix: ["Non, il faut une chèvre", "Oui, avec une somme en plus", "Non, sauf un vendredi", "Oui, on doit l'accepter"], bonne: 3, explication: "« إلَّا أَنْ يَتَطَوَّعَ الْمَالِكُ بِدَفْعِ الضَّأْنِ » (al-Dardīr)." },
      { q: "La région a autant de moutons que de chèvres. Que dit al-Dardīr ?", choix: ["On donne une chèvre", "On ne donne rien", "On donne un mouton", "On donne les deux"], bonne: 2, explication: "« أَوْ تَسَاوَيَا » : le mouton reste dû (al-Dardīr)." },
      { q: "Ni moutons ni chèvres dans la région. Que fait-on ?", choix: ["On donne un chameau", "On suit la région la plus proche", "On est dispensé", "On attend un an de plus"], bonne: 1, explication: "« طُولِبَ بِكَسْبِ أَقْرَبِ بَلَدٍ إلَيْهِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "258" },
    alertes: [
      "Le « ص » de Mawāhib s'arrête à « الْمَعْزَ » ; « وَإِنْ خَالَفَتْهُ » vient d'al-Dardīr.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 433 (Shamela 21604, page 432) ; témoins : al-Kharashī et al-ʿAdawī (91/503) ; al-Mawwāq (21611/811–812) ; ʿUlaysh (21614/528)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-07",
    kitab: "zak", bab: "01", fasl: "01", ordre: 7,
    titre: "Un chameau donné à la place du mouton compte, s'il vaut au moins autant",
    titre_ar: "وَالْأَصَحُّ إجْزَاءُ بَعِيرٍ",
    objectif: "Savoir si l'on peut donner un chameau à la place du mouton.",
    matn: "وَالْأَصَحُّ إجْزَاءُ بَعِيرٍ",
    regle_pratique: "On ne doit pas remplacer le mouton dû par un chameau ; mais si on l'a fait, cela compte, pourvu que le chameau vaille au moins le mouton. Un seul chameau ne remplace jamais deux moutons.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "L'obligation est acquittée si l'on devait un seul mouton ; sinon, non (al-Dardīr, al-Dasūqī)."
    },
    explication: "Tu as cinq chameaux et tu dois un mouton. Pas de mouton sous la main : peux-tu donner l'un de tes chameaux ? Il vaut bien plus. ʿAbd al-Munʿim al-Qarawī dit que cela compte : on a donné mieux que ce que l'on devait, et de la même espèce que son troupeau. Ibn ʿAbd as-Salām juge cet avis le plus juste, et Khalīl le suit. Al-Bājī et Ibn al-ʿArabī refusent : la Loi a demandé un mouton. Khalīl choisit ses mots. Il dit que cela « suffit », إِجْزَاء (ijzâ'), et non que c'est permis. Al-Dasūqī et ʿUlaysh en concluent qu'il ne faut pas commencer par là. Il y a une limite : on remplace un mouton, pas deux. Avec dix chameaux, un seul chameau ne suffit pas, même s'il vaut plus que deux moutons.",
    aqwal: [
      { auteur: "ʿAbd al-Munʿim al-Qarawī ; Ibn ʿAbd as-Salām le juge le plus juste (par al-Dasūqī)", avis: "Un chameau donné pour un mouton compte.", statut: "rajih" },
      { auteur: "Al-Bājī et Ibn al-ʿArabī (dans Mawāhib)", avis: "Il ne compte pas.", statut: "qawl" },
      { auteur: "Ibn ʿArafa (dans Mawāhib)", avis: "Il faut que le chameau vaille le mouton.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « عَنْ الشَّاةِ إنْ وَفَّتْ قِيمَتُهُ بِقِيمَتِهَا » (al-Dardīr) ; « غَيْرُ جَائِزٍ ابْتِدَاءً » (al-Dasūqī).",
    tarjih_hattab: "Le chameau donné doit avoir au moins un an, l'âge le plus bas accepté pour les chameaux : « أَقَلَّ مَا يُجْزِئُ مِنْ الْإِبِلِ وَهُوَ بِنْتُ الْمَخَاضِ أَوْ ابْنُ الْمَخَاضِ ».",
    tanbihat: [
      "Al-Māzarī rattachait ce désaccord à une autre question : peut-on payer la zakât en valeur ? Ibn ʿArafa trouve le rapprochement lointain ; al-Ḥaṭṭāb le défend."
    ],
    divergences: [
      "Le remplacement compte (al-Qarawī, Ibn ʿAbd as-Salām, avis retenu), ou non (al-Bājī, Ibn al-ʿArabī).",
      "L'âge du chameau : un an au moins (al-Ḥaṭṭāb), ou n'importe quel âge s'il vaut le mouton (al-Ujhūrī, noté « عج », suivi par al-Kharashī et al-Dasūqī)."
    ],
    exemple: "Idriss, qui a six chameaux, en a remis un au collecteur, faute de mouton. Le chameau vaut dix fois plus. Sa zakât est acquittée. L'an prochain, il cherchera un mouton d'abord.",
    erreurs_frequentes: [
      "Donner un seul chameau pour dix ou quinze chameaux.",
      "Croire que, puisque cela compte, c'est la bonne manière de faire."
    ],
    termes: [
      { ar: "بَعِير", translit: "baʿîr", def: "Chameau, mâle ou femelle." },
      { ar: "إِجْزَاء", translit: "ijzâ'", def: "Fait qu'un acte suffit et acquitte de l'obligation, même s'il n'est pas la manière demandée." },
      { ar: "ضَائِنَة", translit: "dâ'ina", def: "Un mouton ou une brebis, par opposition à la chèvre." }
    ],
    quiz: [
      { q: "Tu devais un mouton, et tu as donné un chameau de plus grande valeur. Que dit l'avis suivi par Khalīl ?", choix: ["Il faut tout recommencer", "Il faut ajouter un mouton", "On te rend la différence", "Cela compte"], bonne: 3, explication: "« وَالْأَصَحُّ إجْزَاءُ بَعِيرٍ »." },
      { q: "Mise en situation : tu as dix chameaux et tu veux donner un seul chameau. Est-ce suffisant ?", choix: ["Non, même s'il vaut plus", "Oui, s'il est très beau", "Oui, dans tous les cas", "Oui, si le collecteur est d'accord"], bonne: 0, explication: "« وَأَمَّا عَنْ شَاتَيْنِ فَأَكْثَرَ فَلَا يُجْزِئُ قَوْلًا وَاحِدًا » (al-Dasūqī)." },
      { q: "Que montre le mot « suffit » choisi par Khalīl ?", choix: ["Que c'est la meilleure façon", "Que c'est obligatoire", "Qu'il ne fallait pas commencer par là", "Que tous sont d'accord"], bonne: 2, explication: "« غَيْرُ جَائِزٍ ابْتِدَاءً » (al-Dasūqī)." },
      { q: "À quelle condition le chameau remplace-t-il le mouton ?", choix: ["Qu'il soit blanc", "Qu'il vaille au moins le mouton", "Qu'il soit une femelle", "Qu'il vienne d'une autre région"], bonne: 1, explication: "« إنْ وَفَّتْ قِيمَتُهُ بِقِيمَتِهَا » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "258" },
    alertes: [
      "Le champ « hukm » suit « غَيْرُ جَائِزٍ ابْتِدَاءً » : ne pas commencer par là. L'acte, une fois fait, compte.",
      "Le titre du plan a été précisé : « compte », et non « convient ».",
      "Texte : al-ʿAdawī (91/503) porte « إذَا أُخْرِجَ عَنْ شَاتَيْنِ مَعَ أَنَّهُ يُجْزِئُ » ; il manque la négation. Corrigé d'après al-Kharashī (91/504) et al-Dasūqī : « لَا يُجْزِئُ » (n° 1518).",
      "Texte : al-Dasūqī (21604/432) cite Khalīl avec « وَإِلَّا صَحَّ » ; corrigé d'après tous les autres textes : « وَالْأَصَحُّ » (n° 1519).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 433 (Shamela 21604, page 432) ; témoins : al-Kharashī et al-ʿAdawī (91/503–504) ; al-Mawwāq (21611/812–813) ; ʿUlaysh (21614/528)."
    ],
    verification: "verifie"
  },
  /* Unité 257 — zak-01-01-07b à -12b : les chameaux à partir de vingt-cinq */
  {
    id: "zak-01-01-07b",
    kitab: "zak", bab: "01", fasl: "01", ordre: 7,
    titre: "À partir de vingt-cinq chameaux : une chamelle d'un an",
    titre_ar: "إلَى خَمْسٍ وَعِشْرِينَ فَبِنْتُ مَخَاضٍ",
    objectif: "Savoir ce que l'on donne de vingt-cinq à trente-cinq chameaux.",
    matn: "إلَى خَمْسٍ وَعِشْرِينَ فَبِنْتُ مَخَاضٍ",
    regle_pratique: "De vingt-cinq à trente-cinq chameaux, on ne donne plus de moutons : on donne une chamelle d'un an révolu, sans défaut.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Quatre moutons ne suffisent plus dès le vingt-cinquième chameau (al-Dardīr)."
    },
    explication: "Jusqu'à vingt-quatre chameaux, la zakât se payait en moutons. À vingt-cinq, tout change : on donne désormais un chameau. Lequel ? Une femelle d'un an révolu, que l'on appelle بِنْتُ مَخَاضٍ (bintou makhâd). Une seule suffit jusqu'à trente-cinq têtes. Elle doit être saine. Une bête qui a un défaut empêchant de la donner compte comme si elle n'existait pas. La fiche suivante dira quoi faire quand on n'en a pas.",
    aqwal: [
      { auteur: "At-Talqīn (par al-Mawwāq)", avis: "Après vingt-quatre chameaux, on ne doit plus de moutons ; la zakât se prend sur les chameaux eux-mêmes. À vingt-cinq, c'est une chamelle d'un an.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِذَا بَلَغَتْهَا » : « فَبِنْتُ مَخَاضٍ », « إنْ كَانَتْ سَلِيمَةً » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Avant un an, le petit s'appelle حُوَار (houwâr). Le collecteur ne le prend pas à la place, même avec une somme en plus ; si cela s'est fait, cela compte (al-Dasūqī).",
      "Et si la chamelle d'un an est une bête de grand prix ? Al-Dasūqī laisse la question ouverte : on la prend, d'après la lettre de Khalīl ; ou l'on s'en tient au mâle de deux ans, car il est défendu de prendre aux gens leurs plus belles bêtes."
    ],
    divergences: [],
    exemple: "L'an dernier, Brahim avait vingt-quatre chameaux : il a donné quatre moutons. Cette année, une naissance porte son troupeau à vingt-cinq. Il ne va plus au marché aux moutons : il choisit dans son troupeau une chamelle saine, qui a un an passé.",
    erreurs_frequentes: [
      "Continuer à compter un mouton pour cinq au-delà de vingt-quatre.",
      "Donner une chamelle qui n'a pas encore un an."
    ],
    termes: [
      { ar: "بِنْتُ مَخَاضٍ", translit: "bintou makhâd", def: "Chamelle qui a un an révolu et entre dans sa deuxième année." },
      { ar: "حُوَار", translit: "houwâr", def: "Petit du chameau avant un an." },
      { ar: "وَقَص", translit: "waqas", def: "Les bêtes en plus, entre deux paliers, pour lesquelles on ne donne rien." }
    ],
    quiz: [
      { q: "Que donne-t-on pour vingt-cinq chameaux ?", choix: ["Cinq moutons", "Quatre moutons", "Une chamelle d'un an", "Une chamelle de trois ans"], bonne: 2, explication: "« إلَى خَمْسٍ وَعِشْرِينَ فَبِنْتُ مَخَاضٍ »." },
      { q: "Et pour trente-quatre chameaux ?", choix: ["La même chose que pour vingt-cinq", "Deux chamelles d'un an", "Une chamelle et un mouton", "Sept moutons"], bonne: 0, explication: "« إلَى خَمْسٍ وَثَلَاثِينَ » (al-Dardīr)." },
      { q: "Mise en situation : ta seule chamelle d'un an a un défaut qui empêche de la donner. Que vaut-elle ici ?", choix: ["Une moitié de zakât", "Une zakât entière", "Deux moutons", "Comme si tu n'en avais pas"], bonne: 3, explication: "« بِأَنْ لَمْ تَكُنْ أَصْلًا أَوْ كَانَتْ مَعِيبَةً » (al-Dardīr)." },
      { q: "Peut-on donner un petit de six mois avec une somme d'argent ?", choix: ["Oui, c'est mieux", "Non, il n'a pas l'âge", "Oui, si l'on n'a pas de mouton", "Non, sauf s'il est mâle"], bonne: 1, explication: "« وَلَا يَأْخُذُهَا السَّاعِي عَنْ بِنْتِ الْمَخَاضِ مَعَ زِيَادَةِ ثَمَنٍ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "258" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins. La page indiquée est celle où il se placerait.",
      "Les textes parlent d'un collecteur envoyé pour la zakât. Ils ne disent pas ici ce que fait un éleveur quand aucun collecteur ne passe.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 433–434 (Shamela 21604, pages 432–433) ; témoins : al-Kharashī et al-ʿAdawī (91/504–505) ; al-Mawwāq (21611/812) ; ʿUlaysh (21614/528) ; at-Tawḍīḥ (14442/770, 772)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-08",
    kitab: "zak", bab: "01", fasl: "01", ordre: 8,
    titre: "À défaut d'une chamelle d'un an sans défaut : un chameau de deux ans",
    titre_ar: "فَإِنْ لَمْ تَكُنْ لَهُ سَلِيمَةً فَابْنُ لَبُونٍ",
    objectif: "Savoir quoi donner quand on n'a pas de chamelle d'un an.",
    matn: "فَإِنْ لَمْ تَكُنْ لَهُ سَلِيمَةً فَابْنُ لَبُونٍ",
    regle_pratique: "Si l'on n'a pas de chamelle d'un an saine et entièrement à soi, on donne à la place un mâle de deux ans, si l'on en a un. Si l'on n'a ni l'un ni l'autre, on doit se procurer la chamelle.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Quand on a les deux, seule la chamelle d'un an est due (al-Ḥaṭṭāb)."
    },
    explication: "Il y a quatre cas. Tu as la chamelle d'un an : tu la donnes. Tu n'as que le mâle de deux ans, اِبْنُ لَبُونٍ (ibnou laboûn) : tu le donnes. Tu as les deux : c'est la chamelle, et le collecteur ne peut pas t'imposer le mâle. Tu n'as aucun des deux : tu dois trouver une chamelle. « Sans défaut », dit Khalīl. Al-Ḥaṭṭāb ajoute : et sans associé, car une bête que tu possèdes à moitié n'est pas à toi. Pourquoi accepter un mâle ? D'ordinaire, on demande une femelle. Le mâle de deux ans a un an de plus, et cela compense : il se défend des petits fauves, va seul à l'eau et broute les arbres. C'est le seul cas, pour les chameaux, où un mâle remplace une femelle.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, al-Mudawwana (dans Mawāhib)", avis: "Quand il n'y a ni l'un ni l'autre et que le propriétaire apporte un mâle, le collecteur le prend s'il y voit un avantage ; sinon, il réclame la chamelle.", statut: "rajih" },
      { auteur: "Ibn al-Qāsim (par al-Lakhmī, dans Mawāhib)", avis: "Si le collecteur n'avait encore rien réclamé quand le mâle est apporté, il doit l'accepter.", statut: "qawl" },
      { auteur: "Aṣbagh (d'après son principe, par al-Lakhmī, dans Mawāhib)", avis: "Il n'est pas obligé de l'accepter.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « ذَكَرٌ إنْ كَانَ عِنْدَهُ وَإِلَّا كُلِّفَ بِنْتَ مَخَاضٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Donner mieux est toujours possible : une femelle de deux ans à la place de celle d'un an. Le collecteur doit l'accepter (al-Mudawwana, dans Mawāhib ; avis retenu pour al-Dasūqī).",
      "Le hadith dit « un ibn laboûn mâle ». Pourquoi ajouter « mâle » ? Pour montrer la raison de l'année en plus : elle compense le fait que ce n'est pas une femelle (adh-Dhakhīra, dans Mawāhib)."
    ],
    divergences: [
      "Tu as les deux, et le collecteur et toi préférez le mâle : permis (Ibn al-Qāsim ; al-Lakhmī l'approuve), ou interdit (Ashhab)."
    ],
    exemple: "Zineb a vingt-sept chameaux. Elle n'a qu'une chamelle d'un an, et elle la partage avec sa sœur. Elle a aussi un jeune mâle de deux ans. Elle donne le mâle, et sa zakât est complète.",
    erreurs_frequentes: [
      "Donner le mâle de deux ans alors que l'on a une chamelle d'un an saine.",
      "Donner un mâle d'un an : il ne remplace pas la femelle du même âge."
    ],
    termes: [
      { ar: "بِنْتُ مَخَاضٍ", translit: "bintou makhâd", def: "Chamelle qui a un an révolu et entre dans sa deuxième année." },
      { ar: "اِبْنُ لَبُونٍ", translit: "ibnou laboûn", def: "Chameau mâle qui a deux ans révolus et entre dans sa troisième année." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Tu as une chamelle d'un an et un mâle de deux ans. Que donnes-tu ?", choix: ["La chamelle d'un an", "Le mâle, il est plus grand", "Les deux", "Celui que tu préfères"], bonne: 0, explication: "« إذَا وُجِدَا مَعًا تَعَيَّنَتْ بِنْتُ الْمَخَاضِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu n'as ni chamelle d'un an, ni mâle de deux ans. Que dois-tu faire ?", choix: ["Donner cinq moutons", "Attendre l'année suivante", "Donner un mâle d'un an", "Te procurer une chamelle d'un an"], bonne: 3, explication: "« وَإِلَّا كُلِّفَ بِنْتَ مَخَاضٍ » (al-Dardīr)." },
      { q: "Pourquoi le mâle de deux ans peut-il remplacer la femelle d'un an ?", choix: ["Il coûte toujours moins cher", "Son âge et sa force compensent", "Il mange moins", "Il est plus rare"], bonne: 1, explication: "« ابْنَ اللَّبُونِ يَمْتَنِعُ مِنْ صِغَارِ السِّبَاعِ وَيَرِدُ الْمَاءَ وَيَرْعَى الشَّجَرَ » (al-Dasūqī)." },
      { q: "Tu possèdes la moitié d'une chamelle d'un an. Suffit-elle ?", choix: ["Oui, la moitié suffit", "Oui, si l'autre est d'accord", "Non, elle doit être toute à toi", "Non, sauf avec un mouton"], bonne: 2, explication: "« سَلِيمَةً مِنْ عَيْبٍ يَمْنَعُ الْإِجْزَاءَ وَمَنْ شِرْكٍ فِيهَا » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "258-259" },
    alertes: [
      "Al-ʿAdawī (91/504) signale que les deux premiers avis prêtés à Ibn al-Qāsim ne s'accordent pas : le premier, dans la Mudawwana, est le plus fort.",
      "Texte : Mawāhib (569/809) cite at-Tawḍīḥ avec « فَأَجَازَهُ ابْنُ الْقَاسِمِ فِي الْمَوَّازِيَّةِ » ; at-Tawḍīḥ (14442/772) porte « في المدونة », comme Ibn ʿArafa cité à la suite. Corrigé (n° 1520).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 433 (Shamela 21604, page 432) ; témoins : al-Kharashī et al-ʿAdawī (91/504) ; al-Mawwāq (21611/813–814) ; ʿUlaysh (21614/528) ; at-Tawḍīḥ (14442/772–773)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-09",
    kitab: "zak", bab: "01", fasl: "01", ordre: 9,
    titre: "À partir de trente-six : une chamelle de deux ans",
    titre_ar: "وَفِي سِتٍّ وَثَلَاثِينَ بِنْتُ لَبُونٍ",
    objectif: "Savoir ce que l'on donne de trente-six à quarante-cinq chameaux.",
    matn: "وَفِي سِتٍّ وَثَلَاثِينَ بِنْتُ لَبُونٍ",
    regle_pratique: "De trente-six à quarante-cinq chameaux, on donne une chamelle de deux ans révolus ; un mâle de trois ans ne la remplace pas.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si l'on donne un mâle à la place, l'obligation n'est pas acquittée, même si l'on n'a pas de chamelle de cet âge (al-Dasūqī)."
    },
    explication: "À trente-six têtes, on monte d'un an : la bête due est une بِنْتُ لَبُونٍ (bintou laboûn), une chamelle de deux ans. Peut-on la remplacer par un mâle plus âgé, comme à la fiche précédente ? Non. Al-Dasūqī explique la différence. Le mâle de deux ans sait faire des choses que la petite chamelle d'un an ne sait pas faire. Mais un mâle de trois ans ne sait rien faire de plus qu'une chamelle de deux ans. Rien ne compense donc le fait que ce soit un mâle. En revanche, donner une chamelle plus âgée est accepté : on a donné ce qui était dû, et davantage.",
    aqwal: [
      { auteur: "At-Talqīn (par al-Mawwāq)", avis: "À trente-six, une chamelle de deux ans.", statut: "non_precise" },
      { auteur: "Adh-Dhakhīra (dans Mawāhib)", avis: "Une bête d'un âge supérieur, donnée de bon cœur, est acceptée ; tous sont d'accord.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَلَا يُجْزِئُ عَنْهَا حِقٌّ إلَى خَمْسٍ وَأَرْبَعِينَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Un mâle de deux ans ne remplace pas non plus une chamelle de deux ans : à âge égal, le mâle n'est jamais accepté à la place de la femelle (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "Khadija compte quarante chameaux. Elle n'a pas de chamelle de deux ans, mais un beau mâle de trois ans et une chamelle de trois ans. Le mâle ne convient pas. Elle peut acheter une chamelle de deux ans, ou donner celle de trois ans si elle le veut bien.",
    erreurs_frequentes: [
      "Étendre à toutes les tranches la règle du mâle de la fiche 08.",
      "Donner deux chamelles d'un an à la place d'une de deux ans, en pensant bien faire."
    ],
    termes: [
      { ar: "بِنْتُ لَبُونٍ", translit: "bintou laboûn", def: "Chamelle qui a deux ans révolus et entre dans sa troisième année." },
      { ar: "حِقّ", translit: "hiqq", def: "Chameau mâle qui a trois ans révolus." },
      { ar: "اِبْنُ لَبُونٍ", translit: "ibnou laboûn", def: "Chameau mâle qui a deux ans révolus et entre dans sa troisième année." }
    ],
    quiz: [
      { q: "Combien de chameaux faut-il pour devoir une chamelle de deux ans ?", choix: ["De vingt-cinq à trente-cinq", "De trente-six à quarante-cinq", "De quarante-six à soixante", "De dix à vingt"], bonne: 1, explication: "« وَفِي سِتٍّ وَثَلَاثِينَ بِنْتُ لَبُونٍ », jusqu'à quarante-cinq (al-Dardīr)." },
      { q: "Mise en situation : tu dois une chamelle de deux ans ; tu n'as qu'un mâle de trois ans. Le donnes-tu ?", choix: ["Oui, il est plus âgé", "Oui, avec un mouton en plus", "Non, il ne la remplace pas", "Oui, si le collecteur est pressé"], bonne: 2, explication: "« وَلَا يُجْزِئُ عَنْهَا حِقٌّ » (al-Dardīr)." },
      { q: "Tu veux donner une chamelle de trois ans à la place. Est-ce accepté ?", choix: ["Oui, c'est mieux que ce qui est dû", "Non, il faut l'âge exact", "Oui, mais on te rend de l'argent", "Non, sauf si elle est maigre"], bonne: 0, explication: "« وَأَمَّا أَخْذُ الْحِقَّةِ عَنْ بِنْتِ اللَّبُونِ فَتُجْزِئُ » (al-Dasūqī)." },
      { q: "Pourquoi le mâle est-il refusé ici, et accepté à la fiche 08 ?", choix: ["Ici, il est trop lourd", "Ici, il est trop cher", "Ici, le troupeau est trop petit", "Ici, rien ne compense"], bonne: 3, explication: "« فَلَيْسَ فِيهِ مَا يُعَادِلُ فَضِيلَةَ الْأُنُوثَةِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "259" },
    alertes: [
      "L'erreur « deux chamelles d'un an » est un exemple de notre part, sur le modèle de ce que dit adh-Dhakhīra pour la tranche suivante : deux bêtes plus jeunes ne remplacent pas celle qui est due.",
      "Texte : Mawāhib (569/809) porte « وَوُجِدَ حِقٌّ لَمْ يُؤْخَذْ ابْنُ اللَّبُونِ عَنْ بِنْتِ الْمَخَاضِ » ; il manque une liaison. D'après al-Dasūqī : le mâle de trois ans n'est pas pris, à la différence de l'ibn laboûn pour la chamelle d'un an (n° 1521).",
      "Texte : Mawāhib (569/809) porte ensuite « لَا يُؤْخَذُ عَنْهَا إنْ لَمْ تُوجَدْ عِنْدَهُ حِقَّةٌ » ; or la même page dit que la « حِقَّة » est acceptée. Corrigé d'après al-Dardīr : « حِقٌّ » (n° 1522).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 433–434 (Shamela 21604, pages 432–433) ; témoins : al-Kharashī et al-ʿAdawī (91/504) ; al-Mawwāq (21611/814) ; ʿUlaysh (21614/529) ; at-Tawḍīḥ (14442/770, 774)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-09b",
    kitab: "zak", bab: "01", fasl: "01", ordre: 9,
    titre: "De quarante-six à cent vingt chameaux : ce que l'on donne à chaque palier",
    titre_ar: "وَسِتٍّ وَأَرْبَعِينَ حِقَّةٌ وَإِحْدَى وَسِتِّينَ جَذَعَةٌ وَسِتٍّ وَسَبْعِينَ بِنْتَا لَبُونٍ وَإِحْدَى وَتِسْعِينَ حِقَّتَانِ",
    objectif: "Connaître les paliers de quarante-six à cent vingt chameaux.",
    matn: "وَسِتٍّ وَأَرْبَعِينَ حِقَّةٌ وَإِحْدَى وَسِتِّينَ جَذَعَةٌ وَسِتٍّ وَسَبْعِينَ بِنْتَا لَبُونٍ وَإِحْدَى وَتِسْعِينَ حِقَّتَانِ",
    regle_pratique: "De 46 à 60 chameaux : une chamelle de trois ans. De 61 à 75 : une de quatre ans. De 76 à 90 : deux de deux ans. De 91 à 120 : deux de trois ans.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Donner deux chamelles de deux ans quand on en doit une de trois ans ne suffit pas (adh-Dhakhīra, dans Mawāhib)."
    },
    explication: "Le principe reste le même : plus le troupeau grandit, plus la bête due est âgée. De quarante-six à soixante, c'est une حِقَّة (hiqqa), de trois ans. De soixante et un à soixante-quinze, une جَذَعَة (jadhaʿa), de quatre ans. C'est l'âge le plus élevé que la zakât demande. Ensuite, on n'augmente plus l'âge, mais le nombre : deux chamelles de deux ans, puis deux de trois ans. Ces nombres viennent du Prophète ﷺ. At-Tawḍīḥ le dit sans détour : il n'y a rien à expliquer, on suit.",
    aqwal: [
      { auteur: "At-Talqīn (par al-Mawwāq)", avis: "Les mêmes paliers ; la chamelle de quatre ans est « le dernier âge dû dans la zakât ».", statut: "non_precise" },
      { auteur: "Ash-Shāfiʿī (cité dans Mawāhib)", avis: "Deux chamelles de deux ans peuvent remplacer une de trois ans.", statut: "qawl" }
    ],
    muatamad: "Confirmé : al-Dardīr donne les mêmes bornes, « إلَى سِتِّينَ », « إلَى خَمْسٍ وَسَبْعِينَ », « إلَى تِسْعِينَ », « إلَى مِائَةٍ وَعِشْرِينَ ».",
    tarjih_hattab: null,
    tanbihat: [
      "Peut-on donner une bête moins âgée avec de l'argent, ou une plus âgée en se faisant rendre la différence ? Non ; mais si cela s'est fait, cela compte, selon l'avis le plus répandu (al-Ḥaṭṭāb).",
      "De même, on ne paie pas cette zakât en argent ; si on l'a fait, elle compte, selon l'avis le plus répandu (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Compenser une différence d'âge en argent (at-Tawḍīḥ) : interdit (avis le plus répandu), permis, ou déconseillé. Une fois fait, cela compte pour Ibn al-Qāsim, Ashhab et Saḥnūn."
    ],
    exemple: "Omar élève des chameaux avec ses frères. À cinquante têtes, ils ont donné une chamelle de trois ans. Dix ans plus tard, ils en ont quatre-vingts : ils en donnent deux, mais de deux ans seulement.",
    erreurs_frequentes: [
      "Croire que chaque chameau en plus change la zakât : seuls les paliers comptent.",
      "Remplacer une chamelle de trois ans par deux de deux ans."
    ],
    termes: [
      { ar: "حِقَّة", translit: "hiqqa", def: "Chamelle qui a trois ans révolus et entre dans sa quatrième année." },
      { ar: "جَذَعَةُ الْإِبِلِ", translit: "jadhaʿatou l-ibil", def: "Chamelle qui a quatre ans révolus et entre dans sa cinquième année." },
      { ar: "بِنْتُ لَبُونٍ", translit: "bintou laboûn", def: "Chamelle qui a deux ans révolus et entre dans sa troisième année." }
    ],
    quiz: [
      { q: "Quelle est la bête la plus âgée que la zakât demande ?", choix: ["Une chamelle de dix ans", "Une chamelle de deux ans", "Une chamelle de quatre ans", "Un mâle de cinq ans"], bonne: 2, explication: "« وَهِيَ آخِرُ سِنٍّ يَجِبُ فِي الزَّكَاةِ » (at-Talqīn, par al-Mawwāq)." },
      { q: "Mise en situation : tu possèdes cent chameaux depuis un an. Que donnes-tu ?", choix: ["Quatre chamelles de deux ans", "Deux chamelles de trois ans", "Une chamelle de quatre ans", "Vingt moutons"], bonne: 1, explication: "« وَإِحْدَى وَتِسْعِينَ حِقَّتَانِ », jusqu'à cent vingt." },
      { q: "Que donne-t-on pour soixante-dix chameaux ?", choix: ["Deux chamelles de deux ans", "Une chamelle de trois ans", "Deux chamelles d'un an", "Une chamelle de quatre ans"], bonne: 3, explication: "« وَإِحْدَى وَسِتِّينَ جَذَعَةٌ », jusqu'à soixante-quinze." },
      { q: "Tu dois une chamelle de trois ans. Peux-tu en donner deux de deux ans ?", choix: ["Non, cela ne suffit pas", "Oui, deux valent mieux qu'une", "Oui, si elles sont grasses", "Non, il en faudrait trois"], bonne: 0, explication: "« وَلَوْ وَجَبَتْ حِقَّةٌ فَدَفَعَ بِنْتَيْ لَبُونٍ لَمْ تَجُزْ » (adh-Dhakhīra, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "259" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins. La page indiquée est celle où il se placerait.",
      "Les textes parlent d'un collecteur envoyé pour la zakât. Ils ne disent pas ici ce que fait un éleveur quand aucun collecteur ne passe.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 434 (Shamela 21604, page 433) ; témoins : al-Kharashī et al-ʿAdawī (91/504) ; al-Mawwāq (21611/814) ; ʿUlaysh (21614/529) ; at-Tawḍīḥ (14442/770, 774)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-10",
    kitab: "zak", bab: "01", fasl: "01", ordre: 10,
    titre: "De cent vingt et un à cent vingt-neuf : le collecteur choisit entre deux solutions",
    titre_ar: "وَمِائَةٍ وَإِحْدَى وَعِشْرِينَ إلَى تِسْعٍ وَعِشْرِينَ حِقَّتَانِ أَوْ ثَلَاثُ بَنَاتِ لَبُونٍ الْخِيَارُ لِلسَّاعِي",
    objectif: "Savoir ce que l'on donne de cent vingt et un à cent vingt-neuf chameaux.",
    matn: "وَمِائَةٍ وَإِحْدَى وَعِشْرِينَ إلَى تِسْعٍ وَعِشْرِينَ حِقَّتَانِ أَوْ ثَلَاثُ بَنَاتِ لَبُونٍ الْخِيَارُ لِلسَّاعِي",
    regle_pratique: "De 121 à 129 chameaux, on donne soit deux chamelles de trois ans, soit trois de deux ans : c'est le collecteur qui choisit.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Ce que le collecteur a choisi suffit. Le propriétaire n'a rien à ajouter, même s'il jugeait l'autre solution meilleure (Sanad, dans Mawāhib)."
    },
    explication: "À cent vingt chameaux, tous sont d'accord : deux chamelles de trois ans. À cent trente aussi : une de trois ans et deux de deux ans. Entre les deux, on hésite. Le Prophète ﷺ a dit qu'au-delà de cent vingt, on compte une chamelle de deux ans par quarantaine et une de trois ans par cinquantaine. « Au-delà », est-ce une seule bête de plus, ou une dizaine de plus ? Dans cent vingt et un, il y a deux fois cinquante, mais aussi trois fois quarante. Les deux lectures se tiennent. Mālik laisse donc le collecteur choisir. Comment choisit-il ? Il prend ce qui est le plus utile aux pauvres, dit Ibn al-Qaṣṣār. Al-Ḥaṭṭāb retient cette explication.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Le collecteur choisit entre deux chamelles de trois ans et trois de deux ans.", statut: "mashhur" },
      { auteur: "Ibn al-Qāsim (par al-Dasūqī)", avis: "Ce sont trois chamelles de deux ans, sans choix.", statut: "qawl" },
      { auteur: "Avis rapporté sans attribution (par at-Tawḍīḥ)", avis: "Ce sont deux chamelles de trois ans.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « الْخِيَارُ لِلسَّاعِي », « إنْ وُجِدَا أَوْ فُقِدَا » (al-Dardīr).",
    tarjih_hattab: "Le collecteur choisit ce qui est le plus utile aux pauvres (Ibn al-Qaṣṣār), et non selon l'avis juridique qu'il suit (Ibn al-Kātib) : « وَالظَّاهِرُ هُوَ الثَّانِي ».",
    tanbihat: [
      "Il faut une bête entière de plus que cent vingt. Posséder une part d'un chameau supplémentaire ne change rien (al-Ḥaṭṭāb).",
      "Un commentateur de Khalīl a écrit qu'à cent trente, on donne trois chamelles de deux ans : al-Ḥaṭṭāb y voit une distraction. C'est une de trois ans et deux de deux ans."
    ],
    divergences: [
      "De 121 à 129 : le choix au collecteur (Mālik), trois chamelles de deux ans (Ibn al-Qāsim), ou deux de trois ans (at-Tawḍīḥ)."
    ],
    exemple: "La famille Ould Ahmed possède cent vingt-cinq chameaux. Dans le troupeau, il y a des chamelles de deux ans et de trois ans. Le collecteur sait que les familles pauvres du village ont besoin de bêtes à élever : il en prend trois de deux ans.",
    erreurs_frequentes: [
      "Croire que c'est au propriétaire de choisir.",
      "Ajouter une bête, par scrupule, parce que l'on aurait préféré l'autre solution."
    ],
    termes: [
      { ar: "حِقَّة", translit: "hiqqa", def: "Chamelle qui a trois ans révolus et entre dans sa quatrième année." },
      { ar: "بِنْتُ لَبُونٍ", translit: "bintou laboûn", def: "Chamelle qui a deux ans révolus et entre dans sa troisième année." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Qui choisit, de 121 à 129 chameaux ?", choix: ["Le propriétaire", "Les pauvres du village", "Le sort", "Le collecteur"], bonne: 3, explication: "« الْخِيَارُ لِلسَّاعِي »." },
      { q: "Entre quelles solutions ?", choix: ["Deux de trois ans ou trois de deux ans", "Deux de deux ans ou une de quatre ans", "Vingt-quatre moutons ou un chameau", "Une de trois ans ou deux d'un an"], bonne: 0, explication: "« حِقَّتَانِ أَوْ ثَلَاثُ بَنَاتِ لَبُونٍ »." },
      { q: "Mise en situation : le collecteur a pris deux chamelles de trois ans. Tu penses que trois de deux ans auraient mieux valu. Que fais-tu ?", choix: ["Tu ajoutes une chamelle", "Tu reprends les deux bêtes", "Rien, ta zakât est complète", "Tu donnes de l'argent en plus"], bonne: 2, explication: "« أَجْزَأَهُ مَا أَخَذَ السَّاعِي » (Sanad, dans Mawāhib)." },
      { q: "Pourquoi les savants ont-ils hésité sur ce nombre ?", choix: ["Le hadith ne parle pas des chameaux", "« Au-delà » peut vouloir dire une bête ou dix", "Personne n'avait autant de bêtes", "Le prix changeait chaque année"], bonne: 1, explication: "« هل يحمل على زيادة العشرات » ou « على مطلق الزيادة » (at-Tawḍīḥ)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "259-260" },
    alertes: [
      "Les textes parlent d'un collecteur envoyé pour la zakât. Ils ne disent pas ici qui choisit quand aucun collecteur ne passe.",
      "Le « ص » de Mawāhib porte « إلَى تِسْعٍ » et « وَالْخِيَارُ » ; le texte du plan suit al-Dardīr et ʿUlaysh.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 434 (Shamela 21604, page 433) ; témoins : al-Kharashī et al-ʿAdawī (91/504) ; al-Mawwāq (21611/814–815) ; ʿUlaysh (21614/529–531) ; at-Tawḍīḥ (14442/770)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-11",
    kitab: "zak", bab: "01", fasl: "01", ordre: 11,
    titre: "Si le troupeau n'offre que l'une des deux, c'est elle que l'on prend",
    titre_ar: "وَتَعَيَّنَ أَحَدُهُمَا مُنْفَرِدًا",
    objectif: "Savoir quand le collecteur n'a plus le choix.",
    matn: "وَتَعَيَّنَ أَحَدُهُمَا مُنْفَرِدًا",
    regle_pratique: "Le collecteur ne choisit que si le troupeau a les deux solutions, ou aucune. S'il n'en a qu'une, il prend celle-là et ne peut pas exiger l'autre.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une bête qui a un défaut compte comme absente. Une bête de grand prix aussi, sauf si le propriétaire accepte de la donner (Sanad, dans Mawāhib)."
    },
    explication: "Reprenons les cent vingt-cinq chameaux. Le collecteur peut prendre deux chamelles de trois ans ou trois de deux ans. Mais ton troupeau n'a que deux chamelles de trois ans, et aucune de deux ans. Peut-il exiger les autres ? Non, répond Mālik : il prend ce qu'il trouve. Al-Dardīr en donne la raison en un mot : c'est une facilité pour les éleveurs. Et si les deux existent, mais que l'une des solutions repose sur une bête malade ? On fait comme si elle n'existait pas : l'autre s'impose.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "Si l'un des deux âges se trouve dans le troupeau, le collecteur ne peut rien prendre d'autre.", statut: "non_precise" },
      { auteur: "Ibn al-Mawwāz (par at-Tawḍīḥ)", avis: "Le collecteur garde le choix dans tous les cas. Khalīl juge le contraire plus juste.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « إنْ وُجِدَ » : « مُنْفَرِدًا », « لِلرِّفْقِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Si le troupeau n'a aucune des deux solutions, le propriétaire se procure les bêtes. S'il en apporte une, le collecteur garde-t-il le choix ? Oui pour Aṣbagh, non pour Ibn al-Qāsim (al-Māzarī, dans Mawāhib).",
      "La même règle vaut pour deux cents chameaux, où deux solutions sont aussi possibles (al-Ḥaṭṭāb) : voir la fiche 12."
    ],
    divergences: [
      "Une seule des deux solutions dans le troupeau : elle s'impose (Mālik, Ibn ʿAbdoūs, avis retenu), ou le choix demeure (Ibn al-Mawwāz)."
    ],
    exemple: "Le collecteur visite un troupeau de cent vingt-deux chameaux. Il aurait voulu trois chamelles de deux ans. Il n'y en a que deux, et les chamelles de trois ans sont nombreuses. Il en prend deux de trois ans et s'en va : il n'envoie pas le propriétaire en acheter une autre.",
    erreurs_frequentes: [
      "Obliger un éleveur à acheter des bêtes qu'il n'a pas, alors qu'il a l'autre solution.",
      "Prendre de force la plus belle bête du troupeau."
    ],
    termes: [
      { ar: "كَرَائِمُ الْأَمْوَالِ", translit: "karâ'imou l-amwâl", def: "Les bêtes de grand prix, que l'on ne prend pas au propriétaire sans son accord." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Le troupeau n'a que l'une des deux solutions. Que fait le collecteur ?", choix: ["Il prend celle-là", "Il exige l'autre", "Il renonce à la zakât", "Il prend de l'argent"], bonne: 0, explication: "« وَتَعَيَّنَ أَحَدُهُمَا مُنْفَرِدًا »." },
      { q: "Quelle est la raison donnée par al-Dardīr ?", choix: ["Punir le collecteur", "Gagner du temps", "Faciliter les choses à l'éleveur", "Garder les belles bêtes pour l'imam"], bonne: 2, explication: "« لِلرِّفْقِ » (al-Dardīr), « بِأَرْبَابِ الْمَوَاشِي » (al-Dasūqī)." },
      { q: "Mise en situation : parmi les bêtes de l'une des solutions, une est malade. Que devient cette solution ?", choix: ["Elle reste possible", "Elle compte comme absente", "Elle devient obligatoire", "Elle vaut la moitié"], bonne: 1, explication: "« وَكَانَ أَحَدُهُمَا مَعِيبًا كَانَ كَالْعَدَمِ » (Sanad, dans Mawāhib)." },
      { q: "Peut-on prendre à un éleveur ses bêtes de grand prix ?", choix: ["Oui, toujours", "Oui, si les pauvres sont nombreux", "Jamais, même s'il l'accepte", "Seulement s'il l'accepte"], bonne: 3, explication: "« إلَّا أَنْ يَشَاءَ رَبُّ الْمَالِ دَفْعَ الْكَرَائِمِ » (Sanad, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "260" },
    alertes: [
      "Les textes parlent d'un collecteur envoyé pour la zakât. Ils ne disent pas ici qui choisit quand aucun collecteur ne passe.",
      "Dans l'exemple, il manque une seule chamelle de deux ans : la solution n'est pas complète. C'est notre application de la règle.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 434 (Shamela 21604, page 433) ; témoins : al-Kharashī et al-ʿAdawī (91/504–505) ; al-Mawwāq (21611/815) ; ʿUlaysh (21614/529) ; at-Tawḍīḥ (14442/771)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-12",
    kitab: "zak", bab: "01", fasl: "01", ordre: 12,
    titre: "Au-delà, le calcul change à chaque dizaine",
    titre_ar: "ثُمَّ فِي كُلِّ عَشْرٍ يَتَغَيَّرُ الْوَاجِبُ فِي كُلِّ أَرْبَعِينَ بِنْتُ لَبُونٍ وَفِي كُلِّ خَمْسِينَ حِقَّةٌ",
    objectif: "Calculer la zakât à partir de cent trente chameaux.",
    matn: "ثُمَّ فِي كُلِّ عَشْرٍ يَتَغَيَّرُ الْوَاجِبُ فِي كُلِّ أَرْبَعِينَ بِنْتُ لَبُونٍ وَفِي كُلِّ خَمْسِينَ حِقَّةٌ",
    regle_pratique: "À partir de 130 chameaux, on compte par dizaines : on partage le troupeau en groupes de quarante et de cinquante, et l'on donne une chamelle de deux ans par quarantaine et une de trois ans par cinquantaine.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Les bêtes au-dessus de la dizaine ne comptent pas : 137 chameaux se calculent comme 130."
    },
    explication: "Prenons 130 : c'est 40 + 40 + 50. On donne donc deux chamelles de deux ans et une de trois ans. Pour 140 : 40 + 50 + 50, soit une de deux ans et deux de trois ans. Pour 150 : trois fois 50. Pour 160 : quatre fois 40. Pour 170 : 40 + 40 + 40 + 50. Pour 180 : 40 + 40 + 50 + 50. Pour 190 : 40 + 50 + 50 + 50. À 200, deux partages tombent juste : cinq fois 40, ou quatre fois 50. Le collecteur choisit alors, comme à la fiche 10. Al-Ḥaṭṭāb rapporte d'Ibn ʿArafa une méthode pour les grands nombres. On divise par 40 : le résultat donne le nombre de bêtes. S'il reste une dizaine, on remplace une chamelle de deux ans par une de trois ans ; s'il en reste deux, on en remplace deux ; trois, on en remplace trois.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "À 130 : une chamelle de trois ans et deux de deux ans ; personne ne dit le contraire. À 200 : le collecteur choisit.", statut: "non_precise" },
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "Au-delà, seules les dizaines comptent : à chaque dizaine, on remplace une chamelle de deux ans par une de trois ans ; quand toutes ont trois ans, on revient à des chamelles de deux ans, avec une de plus.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَفِي مِائَةٍ وَثَلَاثِينَ حِقَّةٌ وَبِنْتَا لَبُونٍ », et de même jusqu'à 210 (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Pour les grands nombres, plusieurs partages sont possibles. Pour 350 : sept chamelles de trois ans, ou trois de trois ans et cinq de deux ans (al-Ḥaṭṭāb).",
      "À partir de quatre cents, le collecteur peut mêler les deux âges ou n'en prendre qu'un (adh-Dhakhīra, dans Mawāhib)."
    ],
    divergences: [
      "À deux cents chameaux, qui choisit ? Le collecteur (avis le plus répandu), le propriétaire (ʿAbd al-Wahhāb), ou l'un ou l'autre selon ce que contient le troupeau (Mālik, al-Mawwāziyya), d'après at-Tawḍīḥ."
    ],
    exemple: "Une coopérative possède 214 chameaux. On retient 210. 210, c'est 40 × 4 + 50. Elle donne quatre chamelles de deux ans et une de trois ans. Les quatre bêtes en plus ne changent rien.",
    erreurs_frequentes: [
      "Compter bête par bête au lieu de compter par dizaines.",
      "Laisser une dizaine de côté : à partir de 130, chaque dizaine doit entrer dans un groupe de quarante ou de cinquante."
    ],
    termes: [
      { ar: "بِنْتُ لَبُونٍ", translit: "bintou laboûn", def: "Chamelle qui a deux ans révolus et entre dans sa troisième année." },
      { ar: "حِقَّة", translit: "hiqqa", def: "Chamelle qui a trois ans révolus et entre dans sa quatrième année." },
      { ar: "وَقَص", translit: "waqas", def: "Les bêtes en plus, entre deux paliers, pour lesquelles on ne donne rien." }
    ],
    quiz: [
      { q: "Que donne-t-on pour 150 chameaux ?", choix: ["Trois chamelles de deux ans", "Trois chamelles de trois ans", "Quatre chamelles de deux ans", "Une chamelle de quatre ans"], bonne: 1, explication: "150 = 50 × 3 : « فَفِيهَا ثَلَاثُ حِقَاقٍ » (al-Dardīr)." },
      { q: "Mise en situation : tu as 163 chameaux. Que donnes-tu ?", choix: ["Trois chamelles de trois ans", "Quatre chamelles de deux ans et trois moutons", "Cinq chamelles de deux ans", "Quatre chamelles de deux ans"], bonne: 3, explication: "On retient 160 = 40 × 4 : « وَفِي مِائَةٍ وَسِتِّينَ أَرْبَعُ بَنَاتِ لَبُونٍ » (al-Dardīr)." },
      { q: "Pour 200 chameaux, combien de partages tombent juste ?", choix: ["Deux : cinq fois 40, quatre fois 50", "Un seul : quatre fois 50", "Aucun", "Quatre, au choix du propriétaire"], bonne: 0, explication: "« أَرْبَعِ حِقَاقٍ أَوْ خَمْسِ بَنَاتِ لَبُونٍ » (al-Dardīr)." },
      { q: "Que compte-t-on pour une cinquantaine ?", choix: ["Une chamelle de deux ans", "Une chamelle d'un an", "Une chamelle de trois ans", "Un mâle de trois ans"], bonne: 2, explication: "« وَفِي كُلِّ خَمْسِينَ حِقَّةٌ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "260" },
    alertes: [
      "Texte : Mawāhib (569/810) et al-Dasūqī (21604/433) portent « وَإِنْ كَانَ أَرْبَعِينَ فَأَبْدِلْ ثِنْتَيْنِ » ; entre « un quart » et « trois quarts », il faut lire « رُبُعَيْنِ », deux quarts. ʿUlaysh dit la même chose autrement : « وَإِنْ كَانَ اثْنَيْنِ » (n° 1523).",
      "Texte : Mawāhib (569/810) porte « لِثَلَاثِمِائَةٍ وَخَمْسِينَ » ; lecture proposée d'après le sens : « كَثَلَاثِمِائَةٍ وَخَمْسِينَ », « comme 350 » (n° 1524).",
      "Tous les calculs de la fiche ont été refaits par programme, de 130 à 400.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 434 (Shamela 21604, page 433) ; témoins : al-Kharashī et al-ʿAdawī (91/504–505) ; al-Mawwāq (21611/815) ; ʿUlaysh (21614/529–531) ; at-Tawḍīḥ (14442/770–772)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-12b",
    kitab: "zak", bab: "01", fasl: "01", ordre: 12,
    titre: "L'âge des chamelles : un, deux, trois et quatre ans révolus",
    titre_ar: "وَبِنْتُ الْمَخَاضِ الْمُوَفِّيَةُ سَنَةً ثُمَّ كَذَلِكَ",
    objectif: "Reconnaître l'âge des chamelles que l'on donne.",
    matn: "وَبِنْتُ الْمَخَاضِ الْمُوَفِّيَةُ سَنَةً ثُمَّ كَذَلِكَ",
    regle_pratique: "L'âge se compte en années révolues : un an pour la bint makhâd, deux pour la bint laboûn, trois pour la hiqqa, quatre pour la jadhaʿa.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Une bête qui n'a pas terminé l'année demandée n'a pas l'âge : le collecteur ne la prend pas (al-Dasūqī)."
    },
    explication: "Les noms des chamelles racontent leur vie. Une chamelle porte son petit un an, puis l'élève un an. Quand le petit a un an, sa mère est de nouveau pleine : on l'appelle « fille de celle qui porte », بِنْتُ مَخَاضٍ. À deux ans, sa mère a eu un autre petit et a du lait : « fille de celle qui a du lait », بِنْتُ لَبُونٍ. À trois ans, elle a droit, حَقّ, à porter : elle peut recevoir le mâle, et l'on peut charger son dos. C'est la حِقَّة. À quatre ans, elle perd ses dents de lait : c'est la جَذَعَة. Chaque fois, l'année doit être finie. Une chamelle de deux ans et trois mois est une bint laboûn ; une chamelle d'un an et onze mois ne l'est pas encore.",
    aqwal: [
      { auteur: "At-Tanbīhāt (par at-Tawḍīḥ)", avis: "La bint makhâd a terminé sa première année ; sa mère est pleine, ou en âge de l'être.", statut: "non_precise" },
      { auteur: "Ibn Bashīr et d'autres (par al-Mawwāq)", avis: "Le petit s'appelle ḥuwār la première année, puis ibn makhâd la deuxième, et ibn laboûn la troisième.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَبِنْتُ اللَّبُونِ مَا أَوْفَتْ سَنَتَيْنِ », « وَالْحِقَّةُ مَا أَوْفَتْ ثَلَاثَ سِنِينَ », « وَالْجَذَعَةُ مَا أَوْفَتْ أَرْبَعَةً » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le nom dépend de l'âge, non de l'état réel de la mère : la petite garde son nom même si sa mère n'est pas pleine (al-Dardīr, at-Tawḍīḥ).",
      "Le mot jadhaʿa change de sens selon l'animal : pour les moutons, c'est une bête d'un an (fiche 17)."
    ],
    divergences: [],
    exemple: "Le vieux Salem ouvre son carnet de naissances. Une chamelle née il y a deux ans et deux mois : bint laboûn. Une autre, née il y a trois ans moins une semaine : bint laboûn encore. Dans huit jours, ce sera une hiqqa.",
    erreurs_frequentes: [
      "Compter l'année en cours comme une année finie.",
      "Confondre la jadhaʿa des chameaux, quatre ans, avec celle des moutons, un an."
    ],
    termes: [
      { ar: "بِنْتُ مَخَاضٍ", translit: "bintou makhâd", def: "Chamelle qui a un an révolu et entre dans sa deuxième année." },
      { ar: "بِنْتُ لَبُونٍ", translit: "bintou laboûn", def: "Chamelle qui a deux ans révolus et entre dans sa troisième année." },
      { ar: "حِقَّة", translit: "hiqqa", def: "Chamelle qui a trois ans révolus et entre dans sa quatrième année." },
      { ar: "جَذَعَةُ الْإِبِلِ", translit: "jadhaʿatou l-ibil", def: "Chamelle qui a quatre ans révolus et entre dans sa cinquième année." }
    ],
    quiz: [
      { q: "Quel âge a une hiqqa ?", choix: ["Trois ans commencés", "Quatre ans révolus", "Un an révolu", "Trois ans révolus"], bonne: 3, explication: "« وَالْحِقَّةُ مَا أَوْفَتْ ثَلَاثَ سِنِينَ » (al-Dardīr)." },
      { q: "D'où vient le nom « bint laboûn » ?", choix: ["Elle donne déjà du lait", "Sa mère a de nouveau du lait", "Elle est de couleur blanche", "Elle boit encore du lait"], bonne: 1, explication: "« لِأَنَّ أُمَّهَا صَارَتْ لَبُونًا أَيْ ذَاتَ لَبَنٍ » (al-Dardīr)." },
      { q: "Mise en situation : tu dois une bint laboûn. Ta chamelle a un an et dix mois. Convient-elle ?", choix: ["Oui, elle est presque à l'âge", "Oui, elle est même trop âgée", "Non, il lui manque deux mois", "Non, il faut un mâle"], bonne: 2, explication: "Il faut deux ans révolus : « مَا أَوْفَتْ سَنَتَيْنِ » (al-Dardīr)." },
      { q: "Dans quel ordre d'âge croissant les range-t-on ?", choix: ["Makhâd, laboûn, hiqqa, jadhaʿa", "Laboûn, makhâd, jadhaʿa, hiqqa", "Hiqqa, jadhaʿa, makhâd, laboûn", "Jadhaʿa, hiqqa, laboûn, makhâd"], bonne: 0, explication: "Un, deux, trois et quatre ans (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "260" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins. La page indiquée est celle où il se placerait.",
      "Texte : une note de l'édition du Mukhtaṣar seul (11355/75) donne quatre ans à la ḥiqqa et cinq à la jadhaʿa. Corrigé d'après al-Dardīr, al-Kharashī et ʿUlaysh : trois et quatre ans révolus (n° 1525).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 434 (Shamela 21604, page 433) ; témoins : al-Kharashī et al-ʿAdawī (91/505) ; al-Mawwāq (21611/815) ; ʿUlaysh (21614/531–532) ; at-Tawḍīḥ (14442/771)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-257 */
]);
