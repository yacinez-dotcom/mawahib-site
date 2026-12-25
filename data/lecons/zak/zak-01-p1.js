/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 1 — v1.3
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : début du faṣl zak-01-01 (la zakât du bétail).
   v1.0 : unité 256 — zak-01-01-01 à -07, les conditions, le début des chameaux (Mawāhib, t. 2, p. 255–258 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 430–433) (2026-12-24) ; n° 1513 à 1519 ; témoins : al-Kharashī et al-ʿAdawī (91/501–504),
          al-Mawwāq (21611/808–813), ʿUlaysh (21614/525–528), at-Tawḍīḥ (14442/769–770).
   v1.1 : unité 257 — zak-01-01-07b à -12b, les chameaux à partir de vingt-cinq (Mawāhib, t. 2, p. 258–260 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 433–434) (2026-12-25) ; n° 1520 à 1525 ; témoins : al-Kharashī et al-ʿAdawī (91/504–505),
          al-Mawwāq (21611/812–815), ʿUlaysh (21614/528–532), at-Tawḍīḥ (14442/770–774).
   v1.2 : unité 258 — zak-01-01-13 à -18c, les bovins, les moutons et les chèvres (Mawāhib, t. 2, p. 260–263 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 435) (2026-12-25) ; n° 1526 à 1531 ; témoins : al-Kharashī et al-ʿAdawī (91/505–506),
          al-Mawwāq (21611/816–820), ʿUlaysh (21614/532–534), at-Tawḍīḥ (14442/777–781).
   v1.3 : unité 259 — zak-01-01-19 à -23, les troupeaux mêlés (Mawāhib, t. 2, p. 263–264 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 435–437) (2026-12-25) ; n° 1532 à 1535 ; témoins : al-Kharashī et al-ʿAdawī (91/506–507),
          al-Mawwāq (21611/820–822), ʿUlaysh (21614/534–536), at-Tawḍīḥ (14442/781–785). */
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
  },
  /* Unité 258 — zak-01-01-13 à -18c : les bovins, les moutons et les chèvres */
  {
    id: "zak-01-01-13",
    kitab: "zak", bab: "01", fasl: "01", ordre: 13,
    titre: "Les bovins : un veau de deux ans pour trente têtes",
    titre_ar: "الْبَقَرُ فِي كُلِّ ثَلَاثِينَ تَبِيعٌ ذُو سَنَتَيْنِ",
    objectif: "Savoir à partir de combien de bovins la zakât est due, et ce que l'on donne.",
    matn: "الْبَقَرُ فِي كُلِّ ثَلَاثِينَ تَبِيعٌ ذُو سَنَتَيْنِ",
    regle_pratique: "À partir de trente bovins, on donne un veau mâle de deux ans révolus. Une femelle du même âge est encore mieux, mais personne ne peut l'exiger.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Au-dessous de trente bovins, on ne doit rien (al-Mudawwana, par al-Mawwāq)."
    },
    explication: "Pour les chameaux, le compte commençait à cinq. Pour les bovins, il commence à trente. De trente à trente-neuf têtes, on donne un تَبِيع (tabîʿ), un jeune mâle de deux ans. Son nom veut dire « celui qui suit » : il suit encore sa mère. Et si tu préfères donner une femelle ? Tu donnes mieux que ce que tu dois, car elle aura du lait et des petits. Le collecteur doit donc l'accepter. Mais lui ne peut pas te la réclamer, même si elle est là, dans ton étable. Al-Ḥaṭṭāb s'arrête longuement sur ce point, car Khalīl n'en parle pas dans son texte.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, d'après Mālik (par Ibn ʿArafa, dans Mawāhib)", avis: "Le collecteur ne peut pas forcer le propriétaire à donner la femelle, même si elle est dans le troupeau.", statut: "mashhur" },
      { auteur: "Ashhab, d'après Mālik, et Ibn Ḥabīb (par Ibn ʿArafa, dans Mawāhib)", avis: "Si la femelle est dans le troupeau, le collecteur peut l'exiger.", statut: "shadh" }
    ],
    muatamad: "Confirmé : « تَبِيعٌ) ذَكَرٌ وَالْأُنْثَى أَفْضَلُ (ذُو سَنَتَيْنِ) أَيْ وَدَخَلَ فِي الثَّالِثَةِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le shaykh Zarrūq écrit qu'être un mâle est une « condition ». Al-Ḥaṭṭāb précise : cela veut dire que l'on ne peut pas exiger une femelle, et non qu'il est interdit de la donner.",
      "Si le troupeau n'a que le mâle, tous sont d'accord : on ne peut pas exiger une femelle (at-Tawḍīḥ, dans Mawāhib)."
    ],
    divergences: [
      "L'âge du veau : deux ans révolus (al-Dardīr), ou un an (at-Tawḍīḥ, sans nom d'auteur). Le lexicographe al-Azharī, cité par al-Ḥaṭṭāb, appelle aussi « tabîʿ » la bête d'un an."
    ],
    exemple: "Karim élève trente-deux vaches et veaux. Il a un jeune taureau de deux ans, et une génisse du même âge qu'il garde pour le lait. Le collecteur voudrait la génisse. Karim peut refuser et donner le jeune taureau : sa zakât est complète.",
    erreurs_frequentes: [
      "Appliquer aux bovins le compte des chameaux, une bête pour cinq.",
      "Croire qu'une femelle est refusée, alors qu'elle vaut mieux."
    ],
    termes: [
      { ar: "تَبِيع", translit: "tabîʿ", def: "Veau mâle de deux ans révolus, dû pour trente bovins." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "À partir de combien de bovins doit-on la zakât ?", choix: ["Cinq", "Trente", "Quarante", "Vingt-cinq"], bonne: 1, explication: "« لَيْسَ فِيمَا دُونَ ثَلَاثِينَ مِنْ الْبَقَرِ صَدَقَةٌ » (hadith, dans al-Mudawwana, par al-Mawwāq)." },
      { q: "Que donne-t-on pour trente-cinq bovins ?", choix: ["Une vache de trois ans", "Un veau et un mouton", "Sept moutons", "Un veau de deux ans"], bonne: 3, explication: "« إلَى تِسْعٍ وَثَلَاثِينَ » (al-Kharashī)." },
      { q: "Mise en situation : tu as une génisse et un jeune taureau de deux ans. Le collecteur réclame la génisse. Que réponds-tu ?", choix: ["Tu peux donner le jeune taureau", "Tu dois donner la génisse", "Tu dois donner les deux", "Tu ne donnes plus rien"], bonne: 0, explication: "« وَلَا يُجْبَرُ الْمَالِكُ عَلَى دَفْعِ الْأُنْثَى، وَلَوْ مَوْجُودَةً عَلَى الْمَشْهُورِ » (ash-Shāmil, dans Mawāhib)." },
      { q: "Tu offres toi-même la génisse. Le collecteur peut-il la refuser ?", choix: ["Oui, il faut un mâle", "Oui, s'il a déjà des génisses", "Non, c'est mieux que ce qui est dû", "Non, sauf si elle est grasse"], bonne: 2, explication: "« وَلَيْسَ لِلسَّاعِي أَنْ يَمْتَنِعَ مِنْهَا » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "260-261" },
    alertes: [
      "Al-ʿAdawī (91/505) signale que les copies du Mukhtaṣar diffèrent ; il préfère « الْبَقَرُ فِي ثَلَاثِينَ », sans « كُلِّ » : trente est ici le plus petit nombre, non une règle pour chaque trentaine.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 435 (Shamela 21604, page 434) ; témoins : al-Kharashī et al-ʿAdawī (91/505) ; al-Mawwāq (21611/816–817) ; ʿUlaysh (21614/532) ; at-Tawḍīḥ (14442/777–778)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-14",
    kitab: "zak", bab: "01", fasl: "01", ordre: 14,
    titre: "Une vache de trois ans pour quarante têtes",
    titre_ar: "وَفِي أَرْبَعِينَ مُسِنَّةٌ ذَاتُ ثَلَاثٍ",
    objectif: "Calculer la zakât des bovins à partir de quarante têtes.",
    matn: "وَفِي أَرْبَعِينَ مُسِنَّةٌ ذَاتُ ثَلَاثٍ",
    regle_pratique: "De 40 à 59 bovins, on donne une vache de trois ans révolus. À partir de 60, on compte par dizaines : un veau de deux ans par trentaine, une vache de trois ans par quarantaine.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "De quarante et un à cinquante-neuf, les dix-neuf bêtes en plus ne comptent pas (al-Ḥaṭṭāb)."
    },
    explication: "À quarante têtes, on donne une مُسِنَّة (mousinna), une vache de trois ans. Cela ne change plus jusqu'à cinquante-neuf. À partir de soixante, on partage le troupeau en groupes de trente et de quarante. Soixante : deux fois 30, donc deux veaux. Soixante-dix : 30 + 40, un veau et une vache. Quatre-vingts : deux fois 40, deux vaches. Quatre-vingt-dix : trois veaux. Cent : 30 + 30 + 40, deux veaux et une vache. Cent dix : 30 + 40 + 40, un veau et deux vaches. Al-Ḥaṭṭāb donne, d'après Ibn ʿArafa, une méthode pour les nombres qui ne tombent pas juste. On divise par trente : le résultat est un nombre de veaux. S'il reste une dizaine, on remplace un veau par une vache ; s'il en reste deux, on en remplace deux.",
    aqwal: [
      { auteur: "Ibn Ḥabīb et Ibn al-Mawwāz (par at-Tawḍīḥ)", avis: "La mousinna a trois ans révolus.", statut: "mashhur" },
      { auteur: "Ibn Shaʿbān (par al-Mawwāq)", avis: "Elle a deux ans révolus ; al-Lakhmī juge cet avis juste.", statut: "qawl" },
      { auteur: "At-Talqīn (par al-Mawwāq)", avis: "Elle a quatre ans.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « مُسِنَّةٌ) أُنْثَى (ذَاتُ ثَلَاثٍ) مِنْ السِّنِينَ أَيْ أَوْفَتْهَا وَدَخَلَتْ فِي الرَّابِعَةِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb fait la même réserve que pour les chameaux : la méthode donne toujours un résultat valable, mais pour les grands nombres il peut en exister un autre."
    ],
    divergences: [
      "L'âge de la vache : trois ans révolus (al-Dardīr), deux (Ibn Shaʿbān, al-Lakhmī), ou quatre (at-Talqīn)."
    ],
    exemple: "Une ferme compte soixante-dix-huit bovins. On retient soixante-dix : 30 + 40. Le fermier donne un veau de deux ans et une vache de trois ans. Les huit autres bêtes ne changent rien.",
    erreurs_frequentes: [
      "Donner deux veaux dès cinquante bovins : il faut attendre soixante.",
      "Donner un veau de deux ans pour quarante bovins."
    ],
    termes: [
      { ar: "مُسِنَّة", translit: "mousinna", def: "Vache de trois ans révolus, due pour quarante bovins." },
      { ar: "تَبِيع", translit: "tabîʿ", def: "Veau mâle de deux ans révolus, dû pour trente bovins." },
      { ar: "وَقَص", translit: "waqas", def: "Les bêtes en plus, entre deux paliers, pour lesquelles on ne donne rien." }
    ],
    quiz: [
      { q: "Que donne-t-on pour cinquante bovins ?", choix: ["Une vache de trois ans", "Deux veaux de deux ans", "Un veau et une vache", "Deux vaches de trois ans"], bonne: 0, explication: "« مُسِنَّةٌ ذَاتُ ثَلَاثِ سِنِينَ إلَى تِسْعٍ وَخَمْسِينَ » (al-Kharashī)." },
      { q: "Mise en situation : tu as cent quatre bovins. Que donnes-tu ?", choix: ["Trois vaches", "Trois veaux", "Deux veaux et une vache", "Un veau et deux vaches"], bonne: 2, explication: "On retient 100 = 30 + 30 + 40 : « فَفِيهَا تَبِيعَانِ وَمُسِنَّةٌ » (al-Dasūqī)." },
      { q: "À partir de combien de bovins donne-t-on deux veaux ?", choix: ["Quarante et un", "Cinquante", "Quatre-vingts", "Soixante"], bonne: 3, explication: "« إلَى سِتِّينَ فَتَبِيعَانِ » (al-Ḥaṭṭāb)." },
      { q: "Que compte-t-on pour chaque quarantaine ?", choix: ["Un veau de deux ans", "Une vache de trois ans", "Deux veaux de deux ans", "Une vache d'un an"], bonne: 1, explication: "« وَفِي كُلِّ أَرْبَعِينَ مُسِنَّةٌ » (at-Tawḍīḥ, texte commenté)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "261" },
    alertes: [
      "Le statut « mashhūr » de l'âge de trois ans vient d'at-Tawḍīḥ, qui le déduit : « وَمُقْتَضَى كَلَامِهِ أَنَّهُ الْمَشْهُورُ ».",
      "Texte : Mawāhib (569/811) porte « وَإِنْ كَانَ ثَلَاثِينَ فَمُسِنَّتَانِ » ; après « un tiers », il faut lire « ثُلُثَيْنِ », deux tiers. ʿUlaysh dit : « وَإِنْ بَقِيَ اثْنَانِ » (n° 1526).",
      "Texte : al-Dasūqī (21604/434) porte « فَإِذَا بَلَغَتْ سَنَتَيْنِ فَفِيهَا تَبِيعَانِ » ; lire « سِتِّينَ », soixante, d'après al-Kharashī (n° 1527).",
      "Les nombres de la fiche ont été recalculés par programme.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 435 (Shamela 21604, page 434) ; témoins : al-Kharashī et al-ʿAdawī (91/505) ; al-Mawwāq (21611/817–818) ; ʿUlaysh (21614/532) ; at-Tawḍīḥ (14442/777–778)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-15",
    kitab: "zak", bab: "01", fasl: "01", ordre: 15,
    titre: "Cent vingt bovins : le collecteur choisit entre trois vaches et quatre veaux",
    titre_ar: "وَمِائَةٍ وَعِشْرِينَ كَمِائَتَيْ الْإِبِلِ",
    objectif: "Savoir ce que l'on donne quand deux partages tombent juste.",
    matn: "وَمِائَةٍ وَعِشْرِينَ كَمِائَتَيْ الْإِبِلِ",
    regle_pratique: "Pour 120 bovins, on donne trois vaches de trois ans ou quatre veaux de deux ans. Le collecteur choisit, si le troupeau a les deux ou n'a aucun des deux ; s'il n'a que l'un, on donne celui-là.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si le troupeau n'a aucune des deux solutions, le propriétaire doit se procurer ce que le collecteur a choisi (al-Mudawwana, dans Mawāhib, pour deux cents chameaux)."
    },
    explication: "Cent vingt, c'est trois fois 40 : trois vaches. C'est aussi quatre fois 30 : quatre veaux. Les deux comptes sont justes. Khalīl dit seulement : « comme deux cents chameaux ». Al-Ḥaṭṭāb remarque que Khalīl n'avait pas parlé de ces deux cents chameaux ; il explique donc la règle ici. Pour deux cents chameaux, on hésite de même entre quatre chamelles de trois ans et cinq de deux ans. Le collecteur choisit. Mais si l'éleveur n'a que l'une des deux solutions, on ne l'envoie pas chercher l'autre. C'est la même règle qu'aux fiches 10 et 11.",
    aqwal: [
      { auteur: "Al-Mudawwana (dans Mawāhib)", avis: "Deux cents chameaux : le collecteur choisit, que les deux âges soient dans le troupeau ou non ; s'il n'y en a qu'un, il ne prend que celui-là.", statut: "mashhur" },
      { auteur: "Ibn al-Mawwāz (par al-Mawwāq)", avis: "Cent vingt bovins : la même règle.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « يُخَيَّرُ السَّاعِي فِي أَخْذِ ثَلَاثِ مُسِنَّاتٍ أَوْ أَرْبَعَةِ أَتْبِعَةٍ » (al-Dardīr) ; « وَتَعَيَّنَ أَحَدُهُمَا إذَا وُجِدَ مُنْفَرِدًا » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Pour quatre cents chameaux, le collecteur a trois solutions : huit chamelles de trois ans, dix de deux ans, ou quatre de trois ans et cinq de deux ans (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Qui choisit ? Al-ʿAdawī compte quatre avis : le collecteur ; le propriétaire ; le collecteur si les bêtes sont là, sinon le propriétaire ; et l'avis le plus répandu, celui de la règle.",
      "Quand une seule solution existe, at-Tawḍīḥ, cité par al-Ḥaṭṭāb, dit que le propriétaire choisit ; al-Mudawwana et al-Dasūqī disent que cette solution s'impose."
    ],
    exemple: "Un troupeau compte cent vingt-trois bovins. On y trouve des dizaines de jeunes veaux de deux ans, mais une seule vache de trois ans. Le collecteur aurait aimé trois vaches. Il prend quatre veaux, car c'est la seule solution présente.",
    erreurs_frequentes: [
      "Donner à la fois trois vaches et quatre veaux.",
      "Croire que le choix du collecteur lui permet d'exiger des bêtes absentes, quand l'autre solution est là."
    ],
    termes: [
      { ar: "تَبِيع", translit: "tabîʿ", def: "Veau mâle de deux ans révolus, dû pour trente bovins." },
      { ar: "مُسِنَّة", translit: "mousinna", def: "Vache de trois ans révolus, due pour quarante bovins." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Pour cent vingt bovins, quelles sont les deux solutions ?", choix: ["Deux vaches ou cinq veaux", "Quatre vaches ou trois veaux", "Six veaux ou une vache", "Trois vaches ou quatre veaux"], bonne: 3, explication: "« ثَلَاثِ مُسِنَّاتٍ أَوْ أَرْبَعَةِ أَتْبِعَةٍ » (al-Dardīr)." },
      { q: "Mise en situation : tu as cent vingt bovins, avec quatre veaux de deux ans et aucune vache de trois ans. Que se passe-t-il ?", choix: ["Le collecteur prend les quatre veaux", "Il exige trois vaches", "Il prend deux veaux et de l'argent", "Tu choisis de ne rien donner"], bonne: 0, explication: "« فَإِنْ كَانَ فِيهَا أَحَدُ السِّنِينَ لَمْ يَكُنْ لَهُ غَيْرُهُ » (Ibn al-Mawwāz, par al-Mawwāq)." },
      { q: "Les deux solutions sont dans le troupeau. Qui choisit ?", choix: ["Le propriétaire", "Le collecteur", "Les pauvres", "Un juge"], bonne: 1, explication: "« يُخَيَّرُ السَّاعِي »." },
      { q: "Pourquoi cent vingt pose-t-il question ?", choix: ["C'est le plus grand nombre possible", "Les bêtes y sont trop âgées", "Il se partage par trente et par quarante", "Le hadith l'interdit"], bonne: 2, explication: "« فَهَاهُنَا يَتَّفِقُ الْعَدَدُ » (Ibn Bashīr, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "261-262" },
    alertes: [
      "Texte : al-Mawwāq (21611/818) porte « كَإِنَاءٍ فِي الْبَقَرِ أَوْ لَمْ يَكُونَا » ; lire, d'après le sens, « كَانَا فِي الْبَقَرِ » : « qu'ils soient dans le troupeau ou non » (n° 1528).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 435 (Shamela 21604, page 434) ; témoins : al-Kharashī et al-ʿAdawī (91/505–506) ; al-Mawwāq (21611/818) ; ʿUlaysh (21614/532) ; at-Tawḍīḥ (14442/777)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-16",
    kitab: "zak", bab: "01", fasl: "01", ordre: 16,
    titre: "Les moutons et les chèvres : une bête pour quarante têtes",
    titre_ar: "الْغَنَمُ فِي أَرْبَعِينَ شَاةٌ",
    objectif: "Savoir à partir de combien de moutons et de chèvres la zakât est due.",
    matn: "الْغَنَمُ فِي أَرْبَعِينَ شَاةٌ",
    regle_pratique: "À partir de quarante moutons ou chèvres, on donne une seule bête, et cela jusqu'à cent vingt.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Au-dessous de quarante, on ne doit rien (al-Kharashī)."
    },
    explication: "Quarante bêtes : on en donne une. Quatre-vingts bêtes : combien ? Une encore, et non deux. C'est là que l'on se trompe. Certaines copies du livre de Khalīl portent « dans chaque quarantaine ». Al-Ḥaṭṭāb corrige : il faut enlever le mot « chaque ». Quarante n'est pas une tranche qui se répète : c'est le nombre où la zakât commence. Le mot arabe شَاة (châ) désigne une bête du petit bétail, mâle ou femelle, mouton ou chèvre.",
    aqwal: [
      { auteur: "Hadith rapporté par Ibn Wahb (par al-Mawwāq)", avis: "Rien jusqu'à quarante ; à quarante, une bête, jusqu'à cent vingt.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « الْغَنَمُ فِي أَرْبَعِينَ) مِنْهَا (شَاةٌ », « إلَى مِائَةٍ وَعِشْرِينَ » (al-Dardīr).",
    tarjih_hattab: "Le mot « chaque » n'a pas sa place dans le texte : « وَالصَّوَابُ إسْقَاطُ لَفْظَةِ كُلِّ ».",
    tanbihat: [
      "Dans شَاةٌ, la marque finale indique une seule bête, et non une femelle (al-Dasūqī, al-Kharashī). C'est pourquoi Khalīl ajoute ensuite « mâle ou femelle »."
    ],
    divergences: [],
    exemple: "Fatou possède trente-neuf brebis : elle ne doit rien. Sa sœur en possède quarante depuis un an : elle en donne une. Leur oncle en possède cent dix depuis un an : il en donne une seule, lui aussi.",
    erreurs_frequentes: [
      "Donner deux bêtes pour quatre-vingts moutons, comme obligation.",
      "Compter une bête pour cinq, comme pour les chameaux."
    ],
    termes: [
      { ar: "شَاة", translit: "châ", def: "Une bête du petit bétail : mouton ou chèvre, mâle ou femelle." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." },
      { ar: "مَعْز", translit: "maʿz", def: "Les chèvres." }
    ],
    quiz: [
      { q: "Combien donne-t-on pour quatre-vingts moutons ?", choix: ["Deux bêtes", "Une seule bête", "Aucune bête", "Quatre bêtes"], bonne: 1, explication: "« فِي الثَّمَانِينَ شَاتَيْنِ وَلَيْسَ كَذَلِكَ » (al-Kharashī)." },
      { q: "Mise en situation : ton troupeau compte trente-huit chèvres depuis deux ans. Que dois-tu ?", choix: ["Rien", "Une chèvre", "La moitié d'une chèvre", "Une chèvre pour les deux années"], bonne: 0, explication: "« وَلَا زَكَاةَ فِي أَقَلَّ مِنْ ذَلِكَ » (al-Kharashī)." },
      { q: "Quel mot al-Ḥaṭṭāb veut-il enlever de certaines copies ?", choix: ["« Quarante »", "« Mouton »", "« Chaque »", "« Mâle »"], bonne: 2, explication: "« وَالصَّوَابُ إسْقَاطُ لَفْظَةِ كُلِّ » (al-Ḥaṭṭāb)." },
      { q: "Que désigne le mot « châ » ?", choix: ["Une brebis seulement", "Une chèvre seulement", "Un agneau de moins d'un an", "Un mouton ou une chèvre, mâle ou femelle"], bonne: 3, explication: "« التَّاءُ فِيهَا لِلْوَحْدَةِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "262" },
    alertes: [
      "ʿUlaysh (21614/533) explique « (فِي) كُلِّ (أَرْبَعِينَ) شَاةً », avec « chaque » : c'est ce qu'al-Ḥaṭṭāb et al-Kharashī écartent, car on donnerait alors deux bêtes pour quatre-vingts.",
      "ʿUlaysh, al-Kharashī et le Mukhtaṣar seul portent « شَاةً » ; le texte retenu, « شَاةٌ », est celui de Mawāhib et d'al-Dardīr (n° 1504).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 435 (Shamela 21604, page 434) ; témoins : al-Kharashī et al-ʿAdawī (91/506) ; al-Mawwāq (21611/818) ; ʿUlaysh (21614/533) ; at-Tawḍīḥ (14442/778)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-17",
    kitab: "zak", bab: "01", fasl: "01", ordre: 17,
    titre: "Cette bête, mâle ou femelle, a un an",
    titre_ar: "جَذَعٌ أَوْ جَذَعَةٌ ذُو سَنَةٍ",
    objectif: "Choisir une bête qui a l'âge demandé.",
    matn: "جَذَعٌ أَوْ جَذَعَةٌ ذُو سَنَةٍ",
    regle_pratique: "La bête que l'on donne, mouton ou chèvre, doit avoir un an révolu au moins. Elle peut être mâle ou femelle.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Le collecteur ne prend pas une bête plus jeune (al-Mudawwana, par al-Mawwāq)."
    },
    explication: "Khalīl nomme ici le جَذَع (jadhaʿ) : la bête d'un an. C'est le plus petit âge accepté. Pourquoi ne parle-t-il pas du ثَنِيّ (thanî), plus âgé, que l'on peut donner aussi ? Al-Dasūqī répond : sans doute parce que Khalīl indique seulement le minimum. Attention, le même mot n'a pas partout le même sens. Pour les chameaux, la jadhaʿa avait quatre ans. Pour les moutons et les chèvres, un an.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "On ne prend que le jadhaʿ ou le thanî, sauf si le propriétaire veut donner mieux. On ne prend rien de plus jeune que le jadhaʿ.", statut: "non_precise" },
      { auteur: "At-Tawḍīḥ", avis: "L'âge le plus bas est le jadhaʿ, mouton ou chèvre, mâle ou femelle.", statut: "mashhur" },
      { auteur: "Ibn al-Qaṣṣār (par at-Tawḍīḥ)", avis: "Le mâle de cet âge ne suffit pas : il faut une femelle.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « جَذَعٌ أَوْ جَذَعَةٌ ذُو سَنَةٍ » (al-Dardīr), « أَيْ تَامَّةٍ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Entre une bête d'un an et une bête plus âgée, qui choisit ? Le collecteur (Ashhab), ou le propriétaire (Ibn Nāfiʿ), d'après Ibn ʿArafa, cité par al-Mawwāq et al-Dasūqī."
    ],
    divergences: [
      "L'âge du jadhaʿ (at-Tawḍīḥ) : un an (Ashhab, Ibn Nāfiʿ), dix mois (Ibn Wahb), huit mois (sans nom d'auteur), ou six mois (Ibn Ziyād). Khalīl et al-Dardīr retiennent un an."
    ],
    exemple: "Younes a soixante brebis. En janvier, il veut donner un bel agneau né en avril. L'agneau n'a que neuf mois. Younes choisit plutôt un mâle né deux hivers plus tôt : il a plus d'un an, il convient.",
    erreurs_frequentes: [
      "Donner un agneau de quelques mois.",
      "Croire qu'il faut forcément une femelle."
    ],
    termes: [
      { ar: "جَذَعُ الْغَنَمِ", translit: "jadhaʿou l-ghanam", def: "Mouton ou chèvre d'un an révolu : l'âge le plus bas accepté." },
      { ar: "ثَنِيُّ الْغَنَمِ", translit: "thaniyyou l-ghanam", def: "Mouton ou chèvre plus âgé que le jadhaʿ, dont les dents de lait de devant sont tombées." },
      { ar: "شَاة", translit: "châ", def: "Une bête du petit bétail : mouton ou chèvre, mâle ou femelle." }
    ],
    quiz: [
      { q: "Quel est l'âge minimum de la bête donnée ?", choix: ["Un an révolu", "Six mois", "Deux ans révolus", "Quatre ans"], bonne: 0, explication: "« ذُو سَنَةٍ » : « أَيْ تَامَّةٍ » (al-Dasūqī)." },
      { q: "Peut-on donner un mâle d'un an ?", choix: ["Non, jamais", "Oui, mais il en faut deux", "Seulement s'il n'y a aucune femelle", "Oui, comme une femelle"], bonne: 3, explication: "« أَيْ ذَكَرٌ أَوْ أُنْثَى » (al-Dasūqī)." },
      { q: "Mise en situation : tu n'as que des agneaux de sept mois et des brebis de trois ans. Que donnes-tu ?", choix: ["Un agneau de sept mois", "Une bête qui a l'âge, comme une brebis", "Deux agneaux de sept mois", "Rien cette année"], bonne: 1, explication: "« وَلَا يَأْخُذْ أَقَلَّ مِنْ الْجَذَعِ » (al-Mudawwana, par al-Mawwāq)." },
      { q: "La jadhaʿa des chameaux et celle des moutons ont-elles le même âge ?", choix: ["Oui : un an", "Oui : quatre ans", "Non : quatre ans et un an", "Non : un an et deux ans"], bonne: 2, explication: "Chameaux : fiche 12b ; moutons et chèvres : « ذُو سَنَةٍ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "262" },
    alertes: [
      "At-Tawḍīḥ (14442/779) relève une difficulté : si le jadhaʿ a un an révolu, il est déjà dans sa deuxième année, comme le thanî. Il propose deux réponses, sans trancher.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 435 (Shamela 21604, page 434) ; témoins : al-Kharashī et al-ʿAdawī (91/506) ; al-Mawwāq (21611/818–819) ; ʿUlaysh (21614/533) ; at-Tawḍīḥ (14442/778–779)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-18",
    kitab: "zak", bab: "01", fasl: "01", ordre: 18,
    titre: "Une chèvre convient aussi",
    titre_ar: "وَلَوْ مَعْزًا",
    objectif: "Savoir si l'on peut donner une chèvre.",
    matn: "وَلَوْ مَعْزًا",
    regle_pratique: "Pour un troupeau de chèvres, on donne une bête d'un an du troupeau, mâle ou femelle : on n'est pas obligé de donner un mouton.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "« Même si c'est une chèvre », dit Khalīl. Il répond à un avis qui exigeait un mouton, même de celui qui n'élève que des chèvres. Al-Dardīr le rejette. Al-Ḥaṭṭāb pose alors une question. Khalīl semble accepter le jeune mâle d'un an. Or al-Mudawwana dit aussi que le collecteur ne prend pas de تَيْس (tays), de bouc. Un mâle d'un an n'est-il pas déjà un bouc ? Tout dépend de ce que l'on appelle « tays ». Pour certains, c'est un mâle encore trop jeune pour la reproduction : il vaut moins que ce qui est dû. Pour d'autres, c'est le mâle reproducteur : il vaut plus, et on ne le prend pas sans l'accord du propriétaire. Al-Ḥaṭṭāb propose une solution : à un an révolu, le mâle a passé l'âge du tays ; il convient donc.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (dans Mawāhib)", avis: "Le jadhaʿ du mouton et celui de la chèvre se valent pour la zakât.", statut: "mashhur" },
      { auteur: "Mālik, al-Mudawwana (par Ibn Yūnus, dans Mawāhib)", avis: "Le mouton plus âgé, le thanî, se prend mâle ou femelle ; chez les chèvres, on ne prend que la femelle de cet âge.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Dasūqī)", avis: "La chèvre d'un an ne suffit pas, ni pour des moutons ni pour des chèvres.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَلَوْ) كَانَ (مَعْزًا) خِلَافًا لِمَنْ قَالَ يَتَعَيَّنُ الضَّأْنُ حَتَّى عَنْ الْمَعْزِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La plupart des savants de l'école expliquent « tays » par le mâle préparé pour la reproduction (al-Ḥaṭṭāb, après at-Tawḍīḥ).",
      "Al-Ḥaṭṭāb ne présente sa solution que comme possible : il note lui-même qu'elle s'accorde mal avec une des paroles rapportées par Ibn Yūnus."
    ],
    divergences: [
      "Le jeune bouc trop petit pour la reproduction : le collecteur ne peut pas l'accepter (Ibn Rushd, dans Mawāhib) ; al-ʿAdawī objecte qu'al-Mudawwana le permet s'il y voit un avantage."
    ],
    exemple: "Rachid garde quarante-cinq chèvres dans la montagne. Il n'a aucun mouton. Il donne une chèvre d'un an passé, et n'a pas à descendre au marché acheter une brebis.",
    erreurs_frequentes: [
      "Obliger un éleveur de chèvres à donner un mouton.",
      "Prendre le bouc reproducteur sans l'accord de l'éleveur."
    ],
    termes: [
      { ar: "مَعْز", translit: "maʿz", def: "Les chèvres." },
      { ar: "جَذَعُ الْغَنَمِ", translit: "jadhaʿou l-ghanam", def: "Mouton ou chèvre d'un an révolu : l'âge le plus bas accepté." },
      { ar: "تَيْس", translit: "tays", def: "Bouc ; selon les savants, le mâle trop jeune pour la reproduction, ou le mâle reproducteur." }
    ],
    quiz: [
      { q: "Tu n'élèves que des chèvres. Dois-tu donner un mouton ?", choix: ["Oui, toujours", "Non, une chèvre convient", "Oui, à partir de cent bêtes", "Non, tu ne dois rien"], bonne: 1, explication: "« وَلَوْ مَعْزًا »." },
      { q: "Mise en situation : ton seul bouc reproducteur fait vivre le troupeau. Le collecteur le veut. Peut-il le prendre ?", choix: ["Oui, c'est son choix", "Oui, s'il te paie", "Pas sans ton accord", "Oui, s'il a plus d'un an"], bonne: 2, explication: "« فَلَا يَأْخُذُهُ إلَّا بِرِضَا رَبِّ الْمَاشِيَةِ » (dans Mawāhib)." },
      { q: "Pourquoi le mot « tays » pose-t-il problème ?", choix: ["On lui donne plusieurs sens", "Il désigne un mouton", "Il n'est pas arabe", "Il ne figure dans aucun texte"], bonne: 0, explication: "« قِيلَ هُوَ الذَّكَرُ مِنْ الْمَعْزِ دُونَ سِنِّ الْفَحْلِ », ou « هُوَ الْفَحْلُ الَّذِي يُطْرِقُ » (dans Mawāhib)." },
      { q: "Le jadhaʿ de la chèvre et celui du mouton sont-ils traités de la même façon ?", choix: ["Non, il faut deux chèvres", "Non, la chèvre doit avoir trois ans", "Oui, mais seulement pour les femelles", "Oui, ils se valent"], bonne: 3, explication: "« وَالْجَذَعُ مِنْ الضَّأْنِ وَالْمَعْزِ فِي أَخْذِ الصَّدَقَةِ سَوَاءٌ » (al-Mudawwana)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "262-263" },
    alertes: [
      "La règle vise un troupeau de chèvres : al-Dasūqī (21604/434) et ʿUlaysh (21614/533) limitent ainsi ce segment. Pour un troupeau mêlé, voir les fiches à partir de 19.",
      "L'avis d'Ibn al-Qaṣṣār est rapporté de deux façons : la femelle seule, chez les moutons et les chèvres (at-Tawḍīḥ) ; ou chez les chèvres seulement (al-Dasūqī).",
      "Texte : al-Mawwāq (21611/818) porte « وَالتَّيْسُ دُونَ الْعَمَلِ » ; Mawāhib (569/812) a « دُونَ الْفَحْلِ », retenu (n° 1529).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 435 (Shamela 21604, page 434) ; témoins : al-Kharashī et al-ʿAdawī (91/506) ; al-Mawwāq (21611/818) ; ʿUlaysh (21614/533) ; at-Tawḍīḥ (14442/778)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-18b",
    kitab: "zak", bab: "01", fasl: "01", ordre: 18,
    titre: "Deux bêtes à partir de cent vingt et une, trois à partir de deux cent une, puis une par centaine",
    titre_ar: "وَفِي مِائَةٍ وَإِحْدَى وَعِشْرِينَ شَاتَانِ وَفِي مِائَتَيْنِ وَشَاةٍ ثَلَاثٌ وَفِي أَرْبَعِمِائَةٍ أَرْبَعٌ ثُمَّ لِكُلِّ مِائَةٍ شَاةٌ",
    objectif: "Connaître les paliers des moutons et des chèvres.",
    matn: "وَفِي مِائَةٍ وَإِحْدَى وَعِشْرِينَ شَاتَانِ وَفِي مِائَتَيْنِ وَشَاةٍ ثَلَاثٌ وَفِي أَرْبَعِمِائَةٍ أَرْبَعٌ ثُمَّ لِكُلِّ مِائَةٍ شَاةٌ",
    regle_pratique: "De 121 à 200 bêtes : deux. De 201 à 399 : trois. À 400 : quatre. Ensuite, une de plus à chaque centaine entière.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Entre deux paliers, les bêtes en plus ne changent rien."
    },
    explication: "On a vu qu'une seule bête suffit de quarante à cent vingt. À cent vingt et une, on passe à deux. À deux cent une, on passe à trois. Puis vient un long palier : jusqu'à trois cent quatre-vingt-dix-neuf, on en donne toujours trois. À quatre cents, quatre. À partir de là, le calcul devient simple : autant de bêtes que de centaines entières. Cinq cents : cinq. Cinq cent quatre-vingts : cinq encore.",
    aqwal: [
      { auteur: "Hadith (par al-Mawwāq)", avis: "Deux bêtes de cent vingt et une à deux cents ; trois à partir de deux cent une ; au-delà de trois cents, une par centaine.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « ثَلَاثٌ) إلَى ثَلَاثِمِائَةٍ وَتِسْعَةٍ وَتِسْعِينَ (وَفِي أَرْبَعِمِائَةٍ أَرْبَعٌ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "« Puis une par centaine » s'entend après quatre cents : « أَيْ بَعْدَ الْأَرْبَعمِائَةِ شَاةٍ » (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "Idriss possède trois cent soixante moutons depuis un an. Ce nombre est entre 201 et 399 : il donne trois bêtes. L'année suivante, il en a quatre cent dix : il en donne quatre.",
    erreurs_frequentes: [
      "Donner quatre bêtes dès trois cent une.",
      "Ajouter une bête pour une centaine commencée."
    ],
    termes: [
      { ar: "شَاة", translit: "châ", def: "Une bête du petit bétail : mouton ou chèvre, mâle ou femelle." },
      { ar: "وَقَص", translit: "waqas", def: "Les bêtes en plus, entre deux paliers, pour lesquelles on ne donne rien." },
      { ar: "جَذَعُ الْغَنَمِ", translit: "jadhaʿou l-ghanam", def: "Mouton ou chèvre d'un an révolu : l'âge le plus bas accepté." }
    ],
    quiz: [
      { q: "Combien donne-t-on pour trois cent cinquante moutons ?", choix: ["Quatre bêtes", "Deux bêtes", "Trois bêtes", "Trois bêtes et demie"], bonne: 2, explication: "« إلَى ثَلَاثِمِائَةٍ وَتِسْعَةٍ وَتِسْعِينَ » (al-Dardīr)." },
      { q: "À partir de quel nombre donne-t-on deux bêtes ?", choix: ["Quatre-vingts", "Cent vingt et un", "Cent", "Deux cents"], bonne: 1, explication: "« وَفِي مِائَةٍ وَإِحْدَى وَعِشْرِينَ شَاتَانِ »." },
      { q: "Mise en situation : tu as sept cent quarante moutons. Combien en donnes-tu ?", choix: ["Huit", "Six", "Dix-huit", "Sept"], bonne: 3, explication: "« ثُمَّ لِكُلِّ مِائَةٍ شَاةٌ » : sept centaines entières." },
      { q: "Tu passes de deux cents à deux cent une bêtes. Que se passe-t-il ?", choix: ["Tu donnes trois bêtes au lieu de deux", "Rien ne change", "Tu donnes quatre bêtes", "Tu donnes une bête de moins"], bonne: 0, explication: "« وَفِي مِائَتَيْنِ وَشَاةٍ ثَلَاثٌ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "262" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins. La page indiquée est celle où il se placerait.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 435 (Shamela 21604, page 434) ; témoins : al-Kharashī et al-ʿAdawī (91/506) ; al-Mawwāq (21611/819) ; ʿUlaysh (21614/533) ; at-Tawḍīḥ (14442/778)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-18c",
    kitab: "zak", bab: "01", fasl: "01", ordre: 18,
    titre: "On donne des bêtes de qualité moyenne, ni les meilleures ni les moins bonnes",
    titre_ar: "وَلَزِمَ الْوَسَطُ وَلَوْ انْفَرَدَ الْخِيَارُ أَوْ الشِّرَارُ إلَّا أَنْ يَرَى السَّاعِي أَخْذَ الْمَعِيبَةِ لَا الصَّغِيرَةِ",
    objectif: "Choisir une bête de qualité moyenne.",
    matn: "وَلَزِمَ الْوَسَطُ وَلَوْ انْفَرَدَ الْخِيَارُ أَوْ الشِّرَارُ إلَّا أَنْ يَرَى السَّاعِي أَخْذَ الْمَعِيبَةِ لَا الصَّغِيرَةِ",
    regle_pratique: "On donne une bête de qualité moyenne : ni parmi les meilleures, ni parmi les moins bonnes. On peut offrir mieux si l'on veut.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si tout le troupeau est excellent, ou tout entier mauvais, le propriétaire doit quand même apporter une bête moyenne (al-Dasūqī)."
    },
    explication: "La zakât ne doit ni ruiner l'éleveur, ni léser le pauvre. On ne prend donc pas les meilleures bêtes : celle qui va mettre bas, celle qui donne du lait, le mâle reproducteur, la bête que l'on engraisse. On ne prend pas non plus les mauvaises : la malade, celle qui a un défaut, le petit. Et si le troupeau n'a que des bêtes magnifiques ? On ne force pas l'éleveur : il donne une bête moyenne, prise ailleurs. Et s'il n'a que des bêtes malades ? Même réponse. Une exception : le collecteur peut prendre une bête qui a un défaut, s'il y voit un avantage pour les pauvres. Par exemple, une boiteuse bien grasse, dont ils mangeront la viande. Mais il ne prend jamais une bête trop jeune.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Le collecteur peut prendre la bête à défaut, le bouc ou la vieille bête, si c'est mieux ; des petits, il ne prend rien.", statut: "non_precise" },
      { auteur: "At-Tawḍīḥ, d'après al-Mudawwana", avis: "Si toutes les bêtes sont excellentes, ou toutes mauvaises, l'éleveur apporte une bête qui convient.", statut: "mashhur" },
      { auteur: "Ibn al-Qāsim (par al-ʿAdawī)", avis: "Pour la bête à défaut, l'accord du propriétaire n'est pas nécessaire.", statut: "qawl" },
      { auteur: "Ibn al-Mawwāz (par al-ʿAdawī)", avis: "Il faut l'accord des deux.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَلَزِمَ الْوَسَطُ) فِي الْإِبِلِ وَالْبَقَرِ وَالْغَنَمِ » (al-Dardīr). Pour la bête à défaut, al-Dasūqī exige l'accord du propriétaire : « وَلَكِنْ بِرِضَا رَبِّهَا ».",
    tarjih_hattab: null,
    tanbihat: [
      "La règle vaut pour les trois espèces : chameaux, bovins, moutons et chèvres (al-Dardīr).",
      "At-Tawḍīḥ rappelle les hadiths : on ne prend pas aux gens leurs meilleures bêtes, ni pour la zakât une bête trop vieille ou qui a un défaut."
    ],
    divergences: [
      "Tout le troupeau est excellent, ou mauvais (at-Tawḍīḥ) : l'éleveur apporte une bête qui convient (avis le plus répandu, al-Mudawwana) ; on prend dans le troupeau ; on y prend sauf s'il est excellent ; on y prend sauf si ce sont des petits.",
      "Bête à défaut, prise dans l'intérêt des pauvres : avec l'accord du propriétaire (Ibn al-Mawwāz, al-Dasūqī), ou sans (Ibn al-Qāsim)."
    ],
    exemple: "Aïcha a cinquante brebis. Trois sont superbes et pleines, deux sont malades. Elle donne une brebis ordinaire, en bonne santé. Sa voisine, dont toutes les bêtes ont la gale, en achète une saine au marché.",
    erreurs_frequentes: [
      "Se débarrasser de sa bête malade en la donnant.",
      "Exiger d'un éleveur sa plus belle bête."
    ],
    termes: [
      { ar: "كَرَائِمُ الْأَمْوَالِ", translit: "karâ'imou l-amwâl", def: "Les bêtes de grand prix, que l'on ne prend pas au propriétaire sans son accord." },
      { ar: "سَخْلَة", translit: "sakhla", def: "Le petit de la brebis ou de la chèvre, trop jeune pour être donné." },
      { ar: "ذَاتُ الْعَوَارِ", translit: "dhâtou l-ʿawâr", def: "La bête qui a un défaut." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Quelle bête donne-t-on ?", choix: ["La plus belle", "La plus faible", "La plus jeune", "Une bête de qualité moyenne"], bonne: 3, explication: "« وَلَزِمَ الْوَسَطُ »." },
      { q: "Mise en situation : toutes tes brebis sont malades. Que fais-tu ?", choix: ["Tu te procures une bête moyenne et saine", "Tu donnes la moins malade, d'office", "Tu ne donnes rien", "Tu donnes deux malades"], bonne: 0, explication: "« فَإِنَّ السَّاعِيَ لَا يَأْخُذُ مِنْهَا شَيْئًا وَيَلْزَمُ رَبَّهَا الْوَسَطُ » (al-Dasūqī)." },
      { q: "Quand le collecteur peut-il prendre une bête qui a un défaut ?", choix: ["Quand il est pressé", "Quand l'éleveur est riche", "Si c'est mieux pour les pauvres", "Jamais, dans aucun cas"], bonne: 2, explication: "« أَحَظَّ لِلْفُقَرَاءِ فَلَهُ ذَلِكَ » (al-Dasūqī)." },
      { q: "Et une bête trop jeune ?", choix: ["Il la prend si elle est grasse", "Il ne la prend pas", "Il en prend deux", "Il la prend si l'éleveur insiste"], bonne: 1, explication: "« لَا الصَّغِيرَةِ » : « فَلَيْسَ لَهُ أَخْذُهَا » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "262" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins. La page indiquée est celle où il se placerait.",
      "Texte : al-Dardīr (21604/434) porte « الَّتِي تَبْلُغُ سِنَّ الْإِجْزَاءِ » ; il manque la négation. Corrigé d'après ʿUlaysh (21614/534) : « الَّتِي لَمْ تَبْلُغْ السِّنَّ الْوَاجِبَ » (n° 1530).",
      "Texte : al-Dasūqī (21604/434) porte « لِبُلُوغِهَا مِنْ الْإِجْزَاءِ » ; lire « سِنَّ الْإِجْزَاءِ », d'après al-Kharashī (91/506) (n° 1531).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 435 (Shamela 21604, page 434) ; témoins : al-Kharashī et al-ʿAdawī (91/506) ; al-Mawwāq (21611/819–820) ; ʿUlaysh (21614/533–534) ; at-Tawḍīḥ (14442/779–781)."
    ],
    verification: "verifie"
  },
  /* Unité 259 — zak-01-01-19 à -23 : les troupeaux mêlés */
  {
    id: "zak-01-01-19",
    kitab: "zak", bab: "01", fasl: "01", ordre: 19,
    titre: "On additionne les chameaux à une et à deux bosses",
    titre_ar: "وَضُمَّ بُخْتٌ لِعِرَابٍ",
    objectif: "Savoir compter un troupeau où se mêlent deux races de chameaux.",
    matn: "وَضُمَّ بُخْتٌ لِعِرَابٍ",
    regle_pratique: "Les chameaux à deux bosses et les chameaux à une bosse se comptent ensemble, comme un seul troupeau.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Il existe deux sortes de chameaux. Le بُخْت (boukht) est massif, plutôt court, et porte deux bosses, l'une derrière l'autre. Al-Ḥaṭṭāb cite la description du shaykh Zarrūq, qui en a vu en Égypte et dans le Hedjaz, avec les pèlerins. Le عِرَاب (ʿirâb) n'a qu'une bosse. Ce sont deux sortes, mais une seule espèce : des chameaux. Pour savoir si le nombre qui rend la zakât obligatoire est atteint, on les additionne donc.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "On additionne les deux sortes de chameaux, les buffles et les vaches, les moutons et les chèvres.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَضُمَّ) لِتَكْمِيلِ النِّصَابِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Aucune des deux sortes n'est la principale : on peut dire que l'on ajoute l'une à l'autre, ou l'inverse (al-Kharashī)."
    ],
    divergences: [],
    exemple: "Bilal possède trois chameaux à une bosse et deux à deux bosses. Séparément, aucun groupe n'atteint cinq. Ensemble, ils sont cinq : il doit la zakât.",
    erreurs_frequentes: [
      "Compter chaque sorte à part et conclure que rien n'est dû."
    ],
    termes: [
      { ar: "بُخْت", translit: "boukht", def: "Chameaux à deux bosses." },
      { ar: "عِرَاب", translit: "ʿirâb", def: "Chameaux à une bosse." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Tu as trois chameaux à une bosse et deux à deux bosses. Dois-tu la zakât ?", choix: ["Oui, ils sont cinq en tout", "Non, chaque groupe est trop petit", "Non, le mélange annule la zakât", "Oui, mais sur les trois seulement"], bonne: 0, explication: "« وَضُمَّ بُخْتٌ لِعِرَابٍ »." },
      { q: "Qu'est-ce que le boukht ?", choix: ["Un chameau d'un an", "Un buffle", "Un chameau à deux bosses", "Un chameau malade"], bonne: 2, explication: "« لَهَا سَنَامَانِ: أَحَدُهُمَا خَلْفَ الْآخَرِ » (Zarrūq, dans Mawāhib)." },
      { q: "Pourquoi les additionne-t-on ?", choix: ["Ils ont le même prix", "Ils sont de la même espèce", "Ils mangent la même herbe", "Ils ont le même âge"], bonne: 1, explication: "« صِنْفَانِ مُنْدَرِجَانِ تَحْتَ نَوْعِ الْإِبِلِ » (al-Dasūqī)." },
      { q: "Mise en situation : tu as vingt chameaux à une bosse et cinq à deux bosses. Combien en comptes-tu ?", choix: ["Vingt", "Cinq", "Trente", "Vingt-cinq"], bonne: 3, explication: "On additionne les deux sortes ; vingt-cinq chameaux : voir la fiche 07b." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "263" },
    alertes: [
      "La région d'où vient le chameau à deux bosses varie : l'Irak (Zarrūq, dans Mawāhib ; al-Kharashī), ou le Khorassan (al-Dardīr, al-Dasūqī). Cela ne change pas la règle.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 435–436 (Shamela 21604, pages 434–435) ; témoins : al-Kharashī et al-ʿAdawī (91/506) ; al-Mawwāq (21611/820) ; ʿUlaysh (21614/534) ; at-Tawḍīḥ (14442/781)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-20",
    kitab: "zak", bab: "01", fasl: "01", ordre: 20,
    titre: "On additionne les buffles et les vaches",
    titre_ar: "وَجَامُوسٌ لِبَقَرٍ",
    objectif: "Savoir compter un troupeau de vaches et de buffles.",
    matn: "وَجَامُوسٌ لِبَقَرٍ",
    regle_pratique: "Les buffles et les vaches se comptent ensemble, comme un seul troupeau.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le buffle, جَامُوس (jâmoûs), est pour les savants une sorte de bovin. Al-Ḥaṭṭāb reprend le portrait qu'en fait Zarrūq : noir, énorme, de petits yeux, un long museau, lent, très fort, et presque toujours dans l'eau. On l'ajoute donc aux vaches pour atteindre trente. Quinze buffles et quinze vaches font trente bovins, et l'on doit un veau de deux ans.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Les buffles s'ajoutent aux vaches.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « كَخَمْسَةَ عَشَرَ مِنْ الْجَامُوسِ وَمِثْلِهَا مِنْ الْبَقَرِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dasūqī rapporte d'al-Bisāṭī une remarque sur les mots : le buffle est lui-même un bovin. Il aurait fallu dire « les buffles s'ajoutent aux vaches rousses », car on ajoute une sorte à une autre sorte, et non à l'espèce entière."
    ],
    divergences: [],
    exemple: "Dans le delta, Samir élève dix-huit buffles et douze vaches. Il pensait ne rien devoir, faute d'avoir trente vaches. Mais 18 + 12 = 30 : il doit un veau.",
    erreurs_frequentes: [
      "Croire que le buffle n'est pas concerné par la zakât.",
      "Ajouter des buffles à des chameaux : on n'additionne que deux sortes d'une même espèce."
    ],
    termes: [
      { ar: "جَامُوس", translit: "jâmoûs", def: "Le buffle, compté avec les bovins." },
      { ar: "تَبِيع", translit: "tabîʿ", def: "Veau mâle de deux ans révolus, dû pour trente bovins." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Quinze buffles et quinze vaches : que doit-on ?", choix: ["Rien", "Un veau de deux ans", "Deux veaux", "Une vache et un buffle"], bonne: 1, explication: "« وَيَجِبُ فِيهِ تَبِيعٌ » (al-Kharashī)." },
      { q: "Mise en situation : tu as vingt buffles et cinq vaches. Dois-tu la zakât ?", choix: ["Oui, sur les buffles", "Oui, un veau", "Non, car les buffles sont exclus", "Non, ils ne sont que vingt-cinq"], bonne: 3, explication: "Il faut trente bovins en tout." },
      { q: "À quelle espèce rattache-t-on le buffle ?", choix: ["Aux chameaux", "Aux moutons", "Aux bovins", "À aucune"], bonne: 2, explication: "« الْجَامُوسُ صِنْفٌ مِنْ الْبَقَرِ » (al-Dasūqī)." },
      { q: "Peut-on additionner des vaches et des moutons ?", choix: ["Non, ce sont deux espèces", "Oui, toujours", "Oui, à partir de quarante", "Non, sauf s'ils paissent ensemble"], bonne: 0, explication: "On ajoute seulement deux sortes d'une même espèce (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "263" },
    alertes: [
      "La réponse sur les vaches et les moutons suit la raison donnée par al-Dasūqī et at-Tawḍīḥ : on additionne parce que les deux sortes sont de la même espèce.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 436 (Shamela 21604, page 435) ; témoins : al-Kharashī et al-ʿAdawī (91/506) ; al-Mawwāq (21611/820) ; ʿUlaysh (21614/534) ; at-Tawḍīḥ (14442/781)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-20b",
    kitab: "zak", bab: "01", fasl: "01", ordre: 20,
    titre: "On additionne les moutons et les chèvres",
    titre_ar: "وَضَأْنٌ لِمَعْزٍ",
    objectif: "Savoir compter un troupeau de moutons et de chèvres.",
    matn: "وَضَأْنٌ لِمَعْزٍ",
    regle_pratique: "Les moutons et les chèvres se comptent ensemble, comme un seul troupeau.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le ضَأْن (da'n), c'est la bête à laine ; le مَعْز (maʿz), la bête à poils. En arabe, un même mot les réunit : الْغَنَم, le petit bétail. On les additionne donc pour atteindre quarante. Al-Kharashī en donne la raison : ils rendent à peu près les mêmes services, comme deux variétés d'un même fruit.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Les moutons s'ajoutent aux chèvres.", statut: "non_precise" },
      { auteur: "Ibn Lubāba (par at-Tawḍīḥ)", avis: "On ne les réunit pas pour la zakât.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « كَعِشْرِينَ مِنْ الضَّأْنِ وَمِثْلِهَا مِنْ الْمَعْزِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Des savants de Bagdad en donnent la raison : le nom et l'espèce réunissent toutes ces bêtes (par al-Mawwāq)."
    ],
    divergences: [
      "Additionner moutons et chèvres : oui (al-Mudawwana, avis retenu), non (Ibn Lubāba)."
    ],
    exemple: "Salma garde vingt-cinq brebis et quinze chèvres. Vingt-cinq plus quinze font quarante : elle doit une bête. La fiche suivante dit dans quel groupe la prendre.",
    erreurs_frequentes: [
      "Attendre d'avoir quarante moutons et quarante chèvres.",
      "Donner une bête pour les moutons et une autre pour les chèvres, quand le total n'en demande qu'une."
    ],
    termes: [
      { ar: "ضَأْن", translit: "da'n", def: "Les moutons et les brebis : les bêtes à laine." },
      { ar: "مَعْز", translit: "maʿz", def: "Les chèvres." },
      { ar: "شَاة", translit: "châ", def: "Une bête du petit bétail : mouton ou chèvre, mâle ou femelle." }
    ],
    quiz: [
      { q: "Vingt moutons et vingt chèvres : que doit-on ?", choix: ["Rien", "Deux bêtes", "Une demi-bête de chaque", "Une bête"], bonne: 3, explication: "« فَيَجِبُ فِي الْمِثَالِ شَاةٌ » (al-Kharashī)." },
      { q: "Mise en situation : tu as trente brebis et neuf chèvres. Dois-tu la zakât ?", choix: ["Oui, sur les brebis", "Non, il en manque une", "Oui, une chèvre", "Non, car on ne les additionne pas"], bonne: 1, explication: "30 + 9 = 39 ; il faut quarante bêtes." },
      { q: "Quel savant refusait cette addition ?", choix: ["Ibn Lubāba", "Mālik", "Al-Dardīr", "Al-Kharashī"], bonne: 0, explication: "« أن الضأن والمعز لا يجمعان في الزكاة » (at-Tawḍīḥ)." },
      { q: "Comment al-Kharashī explique-t-il cette règle ?", choix: ["Ils ont la même couleur", "Ils se vendent au même prix", "Ils rendent des services proches", "Ils vivent aussi longtemps"], bonne: 2, explication: "« لِتَقَارُبِ الْمَنْفَعَةِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "263" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins. La page indiquée est celle où il se placerait.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 436 (Shamela 21604, page 435) ; témoins : al-Kharashī et al-ʿAdawī (91/506) ; al-Mawwāq (21611/820) ; ʿUlaysh (21614/534) ; at-Tawḍīḥ (14442/781)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-20c",
    kitab: "zak", bab: "01", fasl: "01", ordre: 20,
    titre: "Une seule bête due pour deux espèces : on la prend dans la plus nombreuse",
    titre_ar: "وَخُيِّرَ السَّاعِي إنْ وَجَبَتْ وَاحِدَةٌ وَتَسَاوَيَا وَإِلَّا فَمِنْ الْأَكْثَرِ",
    objectif: "Savoir de quel groupe prendre la bête quand une seule est due.",
    matn: "وَخُيِّرَ السَّاعِي إنْ وَجَبَتْ وَاحِدَةٌ وَتَسَاوَيَا وَإِلَّا فَمِنْ الْأَكْثَرِ",
    regle_pratique: "Quand un troupeau mêlé ne doit qu'une bête, on la prend dans le groupe le plus nombreux. Si les deux groupes sont égaux, le collecteur choisit.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Trente moutons et vingt chèvres : cinquante bêtes, donc une seule à donner. Un mouton ou une chèvre ? Un mouton, car ils sont les plus nombreux : on juge d'après la majorité. Et vingt moutons avec vingt chèvres ? Aucun groupe ne l'emporte. Le collecteur prend où il veut, en cherchant ce qui est le plus utile. Il y a une limite, qu'al-Ḥaṭṭāb rapporte d'al-Bājī : si un seul des deux groupes contient une bête de l'âge demandé, on prend celle-là. On n'oblige pas l'éleveur à en chercher une dans l'autre.",
    aqwal: [
      { auteur: "At-Tawḍīḥ", avis: "Si les nombres diffèrent, on prend toujours dans le groupe le plus nombreux.", statut: "mashhur" },
      { auteur: "Ibn Maslama (par at-Tawḍīḥ)", avis: "Si le petit groupe atteint à lui seul quarante têtes, comme dans quatre-vingts et quarante, le collecteur choisit.", statut: "qawl" },
      { auteur: "Al-Lakhmī (par at-Tawḍīḥ)", avis: "À égalité, la logique voudrait que l'on prenne une moitié de chaque côté.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَمِنْ الْأَكْثَرِ) إذْ الْحُكْمُ لِلْغَالِبِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Quand l'écart n'est que d'une ou deux bêtes, Ibn ʿAbd as-Salām penche pour traiter les deux groupes comme égaux (par al-Dasūqī).",
      "La même règle vaut pour les chameaux et les bovins : vingt chameaux à deux bosses et seize à une bosse font trente-six ; la chamelle due se prend parmi les vingt (al-Dardīr, al-Dasūqī)."
    ],
    divergences: [
      "À égalité, le collecteur choisit : Ibn Rushd dit que tous sont d'accord (par al-Kharashī). At-Tawḍīḥ rapporte pourtant l'objection d'al-Lakhmī, et la rejette."
    ],
    exemple: "Nadia a vingt vaches et dix buffles. Elle doit un veau de deux ans. Les vaches sont les plus nombreuses : elle donne un veau de vache, non de buffle.",
    erreurs_frequentes: [
      "Prendre la bête dans le petit groupe parce qu'elle coûte moins cher.",
      "Laisser choisir le collecteur alors qu'un groupe est nettement plus nombreux."
    ],
    termes: [
      { ar: "ضَأْن", translit: "da'n", def: "Les moutons et les brebis : les bêtes à laine." },
      { ar: "مَعْز", translit: "maʿz", def: "Les chèvres." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Trente chèvres et quinze moutons : que donne-t-on ?", choix: ["Une chèvre", "Un mouton", "Une chèvre et un mouton", "Rien"], bonne: 0, explication: "« الْحُكْمُ لِلْغَالِبِ » (al-Dardīr)." },
      { q: "Vingt-cinq moutons et vingt-cinq chèvres : qui choisit ?", choix: ["Le propriétaire", "Les pauvres", "Personne : ce sera un mouton", "Le collecteur"], bonne: 3, explication: "« وَخُيِّرَ السَّاعِي إنْ وَجَبَتْ وَاحِدَةٌ وَتَسَاوَيَا »." },
      { q: "Mise en situation : tu as vingt moutons, tous trop jeunes, et vingt chèvres, dont plusieurs ont l'âge. Que prend le collecteur ?", choix: ["Un mouton trop jeune", "Une chèvre qui a l'âge", "Un mouton que tu dois acheter", "Deux moutons trop jeunes"], bonne: 1, explication: "« يُؤْخَذُ مَا وُجِدَ عِنْدَهُ » (al-Bājī, dans Mawāhib)." },
      { q: "Quatre-vingts moutons et quarante chèvres : que dit l'avis le plus répandu ?", choix: ["Une chèvre", "Un mouton et une chèvre", "Un mouton", "Le collecteur choisit"], bonne: 2, explication: "120 bêtes : une seule est due, prise dans le groupe le plus nombreux (at-Tawḍīḥ)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "263-264" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins. La page indiquée est celle où il se placerait.",
      "Texte : Mawāhib (569/814) porte, d'après al-Bājī, « فَإِنْ عُدِمَا فَلَيْسَ لِلسَّاعِي أَنْ يُكَلِّفَهُ ذَلِكَ السِّنَّ مِنْ أَيِّ الْجِنْسَيْنِ شَاءَ » : la négation contredit la fin du passage, qui compare ce cas aux deux cents chameaux. Al-Dasūqī et ʿUlaysh disent que le collecteur choisit aussi quand l'âge manque des deux côtés. Lire « فَلِلسَّاعِي » (n° 1532).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 436 (Shamela 21604, page 435) ; témoins : al-Kharashī et al-ʿAdawī (91/506–507) ; al-Mawwāq (21611/820) ; ʿUlaysh (21614/534) ; at-Tawḍīḥ (14442/782)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-21",
    kitab: "zak", bab: "01", fasl: "01", ordre: 21,
    titre: "Deux bêtes dues : une de chaque espèce, à certaines conditions",
    titre_ar: "وَثِنْتَانِ مِنْ كُلٍّ إنْ تَسَاوَيَا أَوْ الْأَقَلُّ نِصَابٌ غَيْرُ وَقَصٍ وَإِلَّا فَالْأَكْثَرُ",
    objectif: "Savoir de quels groupes prendre les bêtes quand deux sont dues.",
    matn: "وَثِنْتَانِ مِنْ كُلٍّ إنْ تَسَاوَيَا أَوْ الْأَقَلُّ نِصَابٌ غَيْرُ وَقَصٍ وَإِلَّا فَالْأَكْثَرُ",
    regle_pratique: "Quand un troupeau mêlé doit deux bêtes, on en prend une de chaque groupe si les groupes sont égaux. Sinon, on en prend une dans le petit groupe à deux conditions : il compte au moins quarante têtes, et c'est lui qui a rendu la deuxième bête obligatoire.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "S'il manque une des deux conditions, les deux bêtes se prennent dans le grand groupe."
    },
    explication: "Prenons des moutons et des chèvres. Deux bêtes sont dues à partir de cent vingt et une. Premier cas : cent vingt moutons et quarante chèvres. Seuls, les moutons ne devraient qu'une bête. Ce sont les chèvres qui ont fait passer à deux, et elles sont quarante : on prend un mouton et une chèvre. Deuxième cas : cent vingt et un moutons et quarante chèvres. Les moutons, à eux seuls, doivent déjà deux bêtes. Les chèvres n'ont rien changé : on prend deux moutons. Troisième cas : cent moutons et trente chèvres. Les chèvres ont bien fait passer à deux, mais elles ne sont pas quarante : on prend deux moutons. Khalīl appelle « waqas » les bêtes qui n'ont rien changé.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par at-Tawḍīḥ)", avis: "Une bête de chaque groupe, si le petit remplit les deux conditions ; sinon, les deux dans le grand.", statut: "non_precise" },
      { auteur: "Saḥnūn (par at-Tawḍīḥ)", avis: "Si les groupes ne sont pas égaux, on prend toujours les deux dans le grand.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « كَوْنُهُ نِصَابًا أَيْ لَوْ انْفَرَدَ لَوَجَبَتْ فِيهِ الزَّكَاةُ وَكَوْنُهُ غَيْرُ وَقَصٍ أَيْ أَوْجَبَ الثَّانِيَةَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La même règle s'applique aux chameaux et aux bovins (al-Mudawwana, dans Mawāhib). Pour les chameaux, al-Ḥaṭṭāb remarque que la deuxième condition est inutile : la première suffit."
    ],
    divergences: [
      "Groupes inégaux : les deux conditions (Ibn al-Qāsim, avis retenu), ou toujours le grand groupe (Saḥnūn).",
      "Quand le petit groupe compte quarante têtes mais n'a rien changé, Ibn Rushd rapporte deux avis (at-Tawḍīḥ)."
    ],
    exemple: "Othman a cent moutons et cinquante chèvres : cent cinquante bêtes, donc deux à donner. Les moutons seuls n'en devaient qu'une ; les chèvres sont plus de quarante. Il donne un mouton et une chèvre.",
    erreurs_frequentes: [
      "Donner toujours une bête de chaque groupe, sans regarder les deux conditions.",
      "Vérifier que le petit groupe compte quarante têtes, et oublier l'autre condition."
    ],
    termes: [
      { ar: "وَقَص", translit: "waqas", def: "Les bêtes en plus, entre deux paliers, pour lesquelles on ne donne rien." },
      { ar: "ضَأْن", translit: "da'n", def: "Les moutons et les brebis : les bêtes à laine." },
      { ar: "مَعْز", translit: "maʿz", def: "Les chèvres." }
    ],
    quiz: [
      { q: "Soixante-dix moutons et soixante-dix chèvres : que donne-t-on ?", choix: ["Deux moutons", "Un mouton et une chèvre", "Deux chèvres", "Une seule bête"], bonne: 1, explication: "140 bêtes, groupes égaux : « مِنْ كُلٍّ إنْ تَسَاوَيَا »." },
      { q: "Mise en situation : tu as cent cinquante moutons et quarante-cinq chèvres. Que donnes-tu ?", choix: ["Deux moutons", "Un mouton et une chèvre", "Deux chèvres", "Trois moutons"], bonne: 0, explication: "195 bêtes : deux dues. Les moutons seuls en devaient déjà deux ; les chèvres n'ont rien changé." },
      { q: "Cent moutons et vingt et une chèvres : pourquoi ne prend-on pas de chèvre ?", choix: ["Elles sont trop jeunes", "Elles n'ont rien changé au nombre dû", "Le troupeau ne doit rien", "Elles sont moins de quarante"], bonne: 3, explication: "« لَمْ يُؤْخَذْ مِنْهُ، وَلَوْ كَانَ غَيْرَ وَقْصٍ » (al-Kharashī)." },
      { q: "Que dit Saḥnūn quand les groupes sont inégaux ?", choix: ["On prend tout dans le plus petit", "On prend une bête de chaque", "On prend tout dans le plus grand", "Le propriétaire choisit"], bonne: 2, explication: "« مِنَ الأَكْثَرِ مُطْلَقاً » (at-Tawḍīḥ, texte commenté)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "263-264" },
    alertes: [
      "Texte : al-Dardīr (21604/435) porte « كَاثْنَيْنِ وَسِتِّينَ ضَأْنًا وَمِثْلِهَا (أَوْ) مَعْزًا لَمْ يَتَسَاوَيَا » : deux mots ont changé de place. Lire « وَمِثْلِهَا مَعْزًا (أَوْ) لَمْ يَتَسَاوَيَا », d'après le matn (n° 1533).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 436 (Shamela 21604, page 435) ; témoins : al-Kharashī et al-ʿAdawī (91/507) ; al-Mawwāq (21611/820–821) ; ʿUlaysh (21614/534–535) ; at-Tawḍīḥ (14442/783)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-22",
    kitab: "zak", bab: "01", fasl: "01", ordre: 22,
    titre: "Trois bêtes dues pour deux espèces",
    titre_ar: "وَثَلَاثٌ وَتَسَاوَيَا فَمِنْهُمَا وَخُيِّرَ فِي الثَّالِثَةِ وَإِلَّا فَكَذَلِكَ",
    objectif: "Savoir de quels groupes prendre les bêtes quand trois sont dues.",
    matn: "وَثَلَاثٌ وَتَسَاوَيَا فَمِنْهُمَا وَخُيِّرَ فِي الثَّالِثَةِ وَإِلَّا فَكَذَلِكَ",
    regle_pratique: "Quand un troupeau mêlé doit trois bêtes et que les groupes sont égaux, on en prend une de chaque, et le collecteur choisit la troisième. S'ils sont inégaux, on en prend une dans le petit groupe aux deux conditions de la fiche 21, et deux dans le grand ; sinon, les trois dans le grand.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "S'il manque une des deux conditions, les trois bêtes se prennent dans le grand groupe."
    },
    explication: "Cent un moutons et cent une chèvres : deux cent deux bêtes, donc trois à donner. Un mouton, une chèvre, et la troisième au choix du collecteur. Et si les groupes ne sont pas égaux ? On reprend le raisonnement de la fiche 21. Cent soixante-dix moutons et quarante chèvres font deux cent dix. Seuls, les moutons ne devaient que deux bêtes. Les chèvres ont fait passer à trois, et elles sont quarante : une chèvre, deux moutons. Mais avec deux cent un moutons et quarante chèvres, les moutons doivent déjà trois bêtes à eux seuls : trois moutons.",
    aqwal: [
      { auteur: "Al-Mudawwana (par al-Mawwāq)", avis: "Cent soixante-quinze de chaque : une bête de chaque groupe, et la troisième au choix du collecteur.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Dasūqī)", avis: "Groupes inégaux : une bête du petit groupe, aux deux conditions.", statut: "non_precise" },
      { auteur: "Saḥnūn (par al-Dasūqī)", avis: "Groupes inégaux : tout se prend dans le grand.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنْ كَانَ الْأَقَلُّ نِصَابًا غَيْرَ وَقَصٍ أَخَذَ مِنْهُ شَاةً وَأَخَذَ الْبَاقِيَ مِنْ الْأَكْثَرِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb étend la règle aux chameaux : si trois chamelles sont dues et que les deux sortes sont égales, on en prend une de chaque, et le collecteur choisit la troisième."
    ],
    divergences: [
      "Groupes inégaux : les deux conditions (Ibn al-Qāsim, avis retenu), ou toujours le grand groupe (Saḥnūn)."
    ],
    exemple: "Une famille possède cent quatre-vingts moutons et soixante chèvres : deux cent quarante bêtes, donc trois à donner. Seuls, les moutons en devaient deux. Elle donne deux moutons et une chèvre.",
    erreurs_frequentes: [
      "Donner trois bêtes de chaque groupe.",
      "Prendre une chèvre alors que les moutons devaient déjà trois bêtes à eux seuls."
    ],
    termes: [
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." },
      { ar: "وَقَص", translit: "waqas", def: "Les bêtes en plus, entre deux paliers, pour lesquelles on ne donne rien." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Cent dix moutons et cent dix chèvres : que donne-t-on ?", choix: ["Trois moutons", "Deux de chaque", "Une de chaque seulement", "Une de chaque, et une au choix du collecteur"], bonne: 3, explication: "220 bêtes : « فَمِنْهُمَا وَخُيِّرَ فِي الثَّالِثَةِ »." },
      { q: "Deux cents moutons et trente chèvres : que donne-t-on ?", choix: ["Deux moutons et une chèvre", "Trois chèvres", "Trois moutons", "Deux moutons"], bonne: 2, explication: "Les chèvres sont moins de quarante : « كَمِائَتَيْنِ مِنْ الضَّأْنِ وَثَلَاثِينَ مِنْ الْمَعْزِ » (al-Dasūqī)." },
      { q: "Mise en situation : tu as cent soixante-dix chèvres et quarante moutons. Que donnes-tu ?", choix: ["Deux chèvres et un mouton", "Trois chèvres", "Deux moutons et une chèvre", "Trois moutons"], bonne: 0, explication: "210 bêtes : les quarante moutons ont fait passer à trois. Al-Kharashī dit que l'inverse de son exemple se traite de même." },
      { q: "À groupes égaux, qui choisit la troisième bête ?", choix: ["Le propriétaire", "Le collecteur", "Le plus pauvre", "On tire au sort"], bonne: 1, explication: "« وَخُيِّرَ) السَّاعِي (فِي) أَخْذِ (الثَّالِثَةِ) مِنْ أَيِّهِمَا شَاءَ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "263-264" },
    alertes: [
      "Texte : Mawāhib (569/813), sur le cas de trois bêtes, porte « بِأَنْ يَكُونَ هُوَ الْمُوجِبَ لِلشَّاةِ الثَّانِيَةِ » ; il faut « الثَّالِثَةِ », la troisième, d'après al-Dasūqī et al-Kharashī (n° 1534).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 436 (Shamela 21604, page 435) ; témoins : al-Kharashī et al-ʿAdawī (91/507) ; al-Mawwāq (21611/821) ; ʿUlaysh (21614/535) ; at-Tawḍīḥ (14442/784)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-22b",
    kitab: "zak", bab: "01", fasl: "01", ordre: 22,
    titre: "À partir de quatre bêtes dues, on regarde chaque centaine à part",
    titre_ar: "وَاعْتُبِرَ فِي الرَّابِعَةِ فَأَكْثَرَ كُلُّ مِائَةٍ",
    objectif: "Savoir de quels groupes prendre les bêtes à partir de quatre.",
    matn: "وَاعْتُبِرَ فِي الرَّابِعَةِ فَأَكْثَرَ كُلُّ مِائَةٍ",
    regle_pratique: "À partir de quatre cents moutons et chèvres, on prend une bête par centaine, et l'on regarde chaque centaine à part : la bête vient du groupe le plus nombreux dans cette centaine.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "À partir de quatre cents, le calcul est régulier : une bête par centaine. On forme donc des centaines. D'abord celles qui ne contiennent qu'une sorte : chacune donne une bête de cette sorte. Puis la centaine mêlée, avec ce qui reste. On la juge comme si elle était seule : on prend dans la majorité, et si les deux sortes y sont égales, le collecteur choisit. Exemple d'al-Dasūqī : trois cent quarante moutons et soixante chèvres. Trois centaines de moutons donnent trois moutons. Il reste quarante moutons et soixante chèvres : la quatrième bête est une chèvre.",
    aqwal: [
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "On juge la quatrième centaine à part, et de même les suivantes ; à égalité, le collecteur choisit.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَفِي التَّسَاوِي خُيِّرَ السَّاعِي وَإِلَّا فَمِنْ الْأَكْثَرِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Ici, le petit groupe n'a plus besoin d'atteindre quarante têtes à lui seul : on ne regarde que la centaine en question."
    ],
    divergences: [],
    exemple: "Une ferme compte quatre cent soixante moutons et quarante chèvres : cinq cents bêtes. Quatre centaines de moutons, puis une centaine de soixante moutons et quarante chèvres. Elle donne cinq moutons.",
    erreurs_frequentes: [
      "Appliquer ici les deux conditions des fiches 21 et 22.",
      "Donner une bête du petit groupe pour chaque centaine."
    ],
    termes: [
      { ar: "ضَأْن", translit: "da'n", def: "Les moutons et les brebis : les bêtes à laine." },
      { ar: "مَعْز", translit: "maʿz", def: "Les chèvres." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "À partir de combien de bêtes dues regarde-t-on chaque centaine à part ?", choix: ["Une", "Deux", "Quatre", "Trois"], bonne: 2, explication: "« وَاعْتُبِرَ فِي الرَّابِعَةِ فَأَكْثَرَ كُلُّ مِائَةٍ »." },
      { q: "Mise en situation : tu as trois cent cinquante moutons et cinquante chèvres. Que donnes-tu ?", choix: ["Trois moutons, et une bête au choix du collecteur", "Quatre moutons, sans choix", "Trois moutons et une chèvre, sans choix", "Deux moutons et deux chèvres"], bonne: 0, explication: "La dernière centaine compte cinquante moutons et cinquante chèvres : « فَفِي التَّسَاوِي خُيِّرَ السَّاعِي » (al-Dardīr)." },
      { q: "Trois cent quarante moutons et soixante chèvres : que donne-t-on ?", choix: ["Quatre moutons", "Deux moutons et deux chèvres", "Trois chèvres et un mouton", "Trois moutons et une chèvre"], bonne: 3, explication: "« ثَلَاثٌ مِنْ الضَّأْنِ وَوَاحِدَةٌ مِنْ الْمَعْزِ » (al-Dasūqī)." },
      { q: "Comment juge-t-on la centaine mêlée ?", choix: ["D'après tout le troupeau", "Comme si elle était seule", "D'après la première centaine", "D'après le prix des bêtes"], bonne: 1, explication: "« كَمَا لَوْ انْفَرَدَتْ » (al-Kharashī, al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "264" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins. La page indiquée est celle où il se placerait.",
      "Texte : al-Dardīr (21604/435) porte « وَالْمَضْمُونُ عَلَى حِدَةٍ » ; lire « وَالْمَضْمُومُ », « la centaine où l'on a réuni les deux sortes », comme al-Kharashī : « وَالْمَضْمُومَةُ » (n° 1535).",
      "La remarque sur les quarante têtes vient de l'explication d'al-Dardīr (21604/436) à propos des buffles et des vaches, qu'il compare à la quatrième centaine.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 436–437 (Shamela 21604, pages 435–436) ; témoins : al-Kharashī et al-ʿAdawī (91/507) ; al-Mawwāq (21611/821) ; ʿUlaysh (21614/535) ; at-Tawḍīḥ (14442/784)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-23",
    kitab: "zak", bab: "01", fasl: "01", ordre: 23,
    titre: "Quarante buffles et vingt vaches : un veau de chaque espèce",
    titre_ar: "وَفِي أَرْبَعِينَ جَامُوسًا وَعِشْرِينَ بَقَرَةً مِنْهُمَا",
    objectif: "Savoir partager un troupeau mêlé de bovins en trentaines.",
    matn: "وَفِي أَرْبَعِينَ جَامُوسًا وَعِشْرِينَ بَقَرَةً مِنْهُمَا",
    regle_pratique: "Pour quarante buffles et vingt vaches, on donne deux veaux : un buffle et une vache, chacun de deux ans.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Soixante bovins : deux veaux sont dus. Pourquoi pas deux jeunes buffles, puisque les vaches ne sont que vingt ? Al-Ḥaṭṭāb explique : à partir de soixante bovins, le calcul devient régulier, comme à partir de quatre cents moutons. On juge donc chaque trentaine à part. La première est faite de trente buffles : un jeune buffle. Il reste dix buffles et vingt vaches. Dans cette trentaine, les vaches sont les plus nombreuses : un veau de vache. Cela ne contredit pas la fiche 21. Là-bas, le nombre qui rend la deuxième bête obligatoire n'était pas fixe ; ici, c'est toujours trente.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Quarante buffles et vingt vaches : un veau de chaque sorte.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « مِنْهُمَا) مِنْ كُلِّ صِنْفٍ تَبِيعٌ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Bājī voit une difficulté : si Ibn al-Qāsim suivait ici le même raisonnement que pour cent vingt moutons et quarante chèvres, les deux cas devraient se résoudre de la même façon (at-Tawḍīḥ). Ibn Yūnus et al-Dardīr répondent en distinguant les deux cas."
    ],
    divergences: [],
    exemple: "Hassan élève cinquante buffles et dix vaches. Première trentaine : des buffles. Il reste vingt buffles et dix vaches : les buffles l'emportent encore. Il donne deux jeunes buffles.",
    erreurs_frequentes: [
      "Exiger que le petit groupe compte trente têtes à lui seul.",
      "Croire que l'on donne toujours un veau de chaque sorte, quels que soient les nombres."
    ],
    termes: [
      { ar: "جَامُوس", translit: "jâmoûs", def: "Le buffle, compté avec les bovins." },
      { ar: "تَبِيع", translit: "tabîʿ", def: "Veau mâle de deux ans révolus, dû pour trente bovins." }
    ],
    quiz: [
      { q: "Quarante buffles et vingt vaches : que donne-t-on ?", choix: ["Deux jeunes buffles", "Deux veaux de vache", "Un jeune buffle et un veau de vache", "Une vache de trois ans"], bonne: 2, explication: "« وَفِي أَرْبَعِينَ جَامُوسًا وَعِشْرِينَ بَقَرَةً مِنْهُمَا »." },
      { q: "Après la première trentaine de buffles, que reste-t-il ?", choix: ["Vingt buffles et dix vaches", "Dix buffles et dix vaches", "Vingt vaches seulement", "Dix buffles et vingt vaches"], bonne: 3, explication: "« وَيَبْقَى مِنْهَا عَشْرَةٌ تُضَمُّ إلَى عِشْرِينَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu as quarante-cinq vaches et quinze buffles. Que donnes-tu ?", choix: ["Deux veaux de vache, sans choix", "Un veau de vache, et le collecteur choisit l'autre", "Deux jeunes buffles", "Un veau de vache et rien d'autre"], bonne: 1, explication: "Il reste quinze vaches et quinze buffles : à égalité, le collecteur choisit : « وَإِلَّا خُيِّرَ » (al-Dardīr)." },
      { q: "À quoi al-Ḥaṭṭāb compare-t-il ce cas ?", choix: ["Aux quatre cents moutons", "Aux cinq chameaux", "Aux deux cents chameaux", "Aux quarante moutons"], bonne: 0, explication: "« كالْأَرْبعِمِائَةِ فِي الْغَنَمِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "264" },
    alertes: [
      "L'exemple et la mise en situation appliquent la règle à d'autres nombres que ceux du texte.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 436–437 (Shamela 21604, pages 435–436) ; témoins : al-Kharashī et al-ʿAdawī (91/507) ; al-Mawwāq (21611/821–822) ; ʿUlaysh (21614/535–536) ; at-Tawḍīḥ (14442/784–785)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-259 */
]);
