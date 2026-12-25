/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 3 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : fin du faṣl zak-01-01 (la zakât du bétail) et sa synthèse ; début du faṣl zak-01-02 (la zakât des récoltes).
   v1.0 : unité 264 — zak-01-01-48 à -53b et zak-01-01-syn, le retour du collecteur, le fuyard, les nombres qui changent, les révoltés
          (Mawāhib, t. 2, p. 273–277 ; al-Dardīr / al-Dasūqī, t. 1, p. 445–447) (2026-12-25) ; n° 1563 à 1570 ; témoins : al-Kharashī
          et al-ʿAdawī (91/518–521), al-Mawwāq (21611/836–839), ʿUlaysh (21614/545–549), at-Tawḍīḥ (14442/811–816), Ibn ʿArafa (16968/471–474).
   v1.1 : unité 266 — zak-01-02-01 à -06b, le minimum, les espèces, la forme de ce que l'on donne (Mawāhib, t. 2, p. 278–281 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 447–449) (2026-12-25) ; n° 1583 à 1588 ; témoins : al-Kharashī et al-ʿAdawī (91/521–523),
          al-Mawwāq (21611/842–846), ʿUlaysh (21614/549–551), at-Tawḍīḥ (14442/817–823, 834–835), Ibn ʿArafa (16968/476–478, 484). */
App.data.ajouterFiches([
  /* Unité 264 — zak-01-01-48 à -53b : le retour du collecteur, celui qui fuit la zakât, les nombres qui changent, les révoltés */
  {
    id: "zak-01-01-48",
    kitab: "zak", bab: "01", fasl: "01", ordre: 48,
    titre: "Il revient après des années : il compte toutes ces années sur le troupeau qu'il trouve",
    titre_ar: "وَإِلَّا عَمِلَ عَلَى الزَّيْدِ وَالنَّقْصِ لِلْمَاضِي بِتَبْدِئَةِ الْعَامِ الْأَوَّلِ إلَّا أَنْ يُنْقِصَ الْأَخْذُ النِّصَابَ أَوْ الصِّفَةَ فَيُعْتَبَرُ",
    objectif: "Savoir calculer la zakât de plusieurs années quand le collecteur a été absent.",
    matn: "وَإِلَّا عَمِلَ عَلَى الزَّيْدِ وَالنَّقْصِ لِلْمَاضِي بِتَبْدِئَةِ الْعَامِ الْأَوَّلِ إلَّا أَنْ يُنْقِصَ الْأَخْذُ النِّصَابَ أَوْ الصِّفَةَ فَيُعْتَبَرُ",
    regle_pratique: "Si le collecteur a été absent plusieurs années et que tu n'as pas donné ta zakât toi-même, il la prend à son retour pour toutes ces années, d'après le nombre de bêtes qu'il trouve. Il commence par la première année, et retire à chaque fois ce qu'il vient de prendre.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si le troupeau trouvé n'atteint plus le minimum, rien n'est dû pour les années passées (al-Mudawwana, dans Mawāhib)."
    },
    explication: "Le collecteur est parti quatre ans. Tu avais cinq chameaux, il en trouve vingt. Il fait comme si tu en avais eu vingt chaque année : quatre moutons par an, seize en tout. L'inverse est vrai aussi : tu en avais vingt, il en trouve cinq, il prend quatre moutons. Pourquoi commencer par la première année ? Parce que chaque prise réduit le troupeau. Il trouve quarante-deux moutons après quatre ans. Première année, un mouton : reste quarante et un. Deuxième, un autre : quarante. Troisième, un autre : trente-neuf. C'est moins que le minimum : la quatrième année tombe. La prise peut aussi changer l'âge de la bête due. Pour quarante-sept chameaux après cinq ans, il prend deux chamelles de trois ans, puis, comme il n'en reste que quarante-cinq, trois chamelles de deux ans.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Il prend la zakât de ce qu'il trouve, pour toutes les années passées, tant que le minimum est là.", statut: "mashhur" },
      { auteur: "Ibn al-Mājishūn (dans at-Tawḍīḥ)", avis: "Pour chaque année passée, on suit le nombre que le propriétaire déclare.", statut: "shadh" }
    ],
    muatamad: "Confirmé : « أَخَذَ عَمَّا مَضَى عَلَى حُكْمِ مَا وَجَدَ مِنْ زِيَادَةٍ أَوْ نَقْصٍ حَالَ مَجِيئِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le propriétaire n'est pas responsable de ce qui a disparu entre-temps, même s'il a vendu ou égorgé des bêtes, sauf s'il voulait fuir la zakât (Ibn ʿArafa et al-Bājī, dans Mawāhib).",
      "Cinq chameaux pendant cinq ans : cinq moutons. Ici, rien ne diminue, car la zakât ne se prend pas sur les chameaux eux-mêmes (al-Mudawwana, dans Mawāhib).",
      "Un troupeau volé, puis rendu, suit la même règle : on paie pour les années passées d'après ce que l'on retrouve (adh-Dhakhīra, dans Mawāhib)."
    ],
    divergences: [
      "Faut-il commencer par la première année ? Personne ne le conteste quand c'est le collecteur qui était absent, dit al-Lakhmī ; al-Dasūqī et ʿUlaysh citent pourtant un avis qui commence par la dernière."
    ],
    exemple: "Après quatre ans de troubles, le collecteur revient chez Boubacar et compte quarante-trois moutons. Il en prend un pour chaque année : quarante-deux, quarante et un, quarante restent après les trois premières. Le minimum est encore atteint pour la quatrième. Il en prend donc quatre.",
    erreurs_frequentes: [
      "Prendre la zakât de chaque année sur le nombre de départ.",
      "Oublier de retirer les bêtes déjà prises avant de calculer l'année suivante."
    ],
    termes: [
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." },
      { ar: "حِقَّة", translit: "hiqqa", def: "Chamelle qui a trois ans révolus et entre dans sa quatrième année." },
      { ar: "بِنْتُ لَبُونٍ", translit: "bintou laboûn", def: "Chamelle qui a deux ans révolus et entre dans sa troisième année." }
    ],
    quiz: [
      { q: "Le collecteur revient après quatre ans. Sur quel nombre de bêtes calcule-t-il ?", choix: ["Sur celui de la première année", "Sur la moyenne des quatre ans", "Sur celui qu'il trouve", "Sur celui du plus gros voisin"], bonne: 2, explication: "« عَلَى حُكْمِ مَا وَجَدَ » (al-Dardīr)." },
      { q: "Il s'est absenté quatre ans. Il trouve quarante-deux moutons. Combien en prend-il ?", choix: ["Trois", "Quatre", "Un", "Huit"], bonne: 0, explication: "« ثَلَاثَ شِيَاهٍ وَيَسْقُطُ الرَّابِعُ » (al-Dardīr)." },
      { q: "Mise en situation : tu avais cent moutons ; pendant l'absence du collecteur, une maladie n'en laisse que trente. Que dois-tu à son retour ?", choix: ["Un mouton par année", "Rien", "Un seul mouton", "Trente moutons"], bonne: 1, explication: "« فَإِنْ وَجَدَهَا أَقَلَّ مِنْ النِّصَابِ فَلَا زَكَاةٌ فِيهَا » (al-Dardīr)." },
      { q: "Cinq chameaux, cinq ans d'absence. Que prend le collecteur ?", choix: ["Un mouton", "Un chameau", "Cinq chameaux", "Cinq moutons"], bonne: 3, explication: "« فَيَأْخُذُ مِنْهُ خَمْسَ شِيَاهٍ لِأَنَّ زَكَاةَ الْإِبِلِ هُنَا مِنْ غَيْرِهَا » (al-Mudawwana, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "273-275" },
    alertes: [
      "Le « ص » de Mawāhib porte « فِي الْمَاضِي » ; le texte retenu, « لِلْمَاضِي », est celui d'al-Dardīr. Le sens est le même.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 445 (Shamela 21604, page 444) ; témoins : al-Kharashī et al-ʿAdawī (91/518) ; al-Mawwāq (21611/836–837) ; ʿUlaysh (21614/545–546) ; at-Tawḍīḥ (14442/814–815) ; Ibn ʿArafa (16968/473–474)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-49",
    kitab: "zak", bab: "01", fasl: "01", ordre: 49,
    titre: "Un troupeau trop petit au départ : on compte à partir de l'année où il a atteint le minimum",
    titre_ar: "كَتَخَلُّفِهِ عَنْ أَقَلَّ فَكَمُلَ وَصُدِّقَ",
    objectif: "Savoir à partir de quelle année payer, si le troupeau était d'abord trop petit.",
    matn: "كَتَخَلُّفِهِ عَنْ أَقَلَّ فَكَمُلَ وَصُدِّقَ",
    regle_pratique: "Si ton troupeau était trop petit au départ du collecteur, puis a atteint le minimum pendant son absence, il prend la zakât à partir de cette année-là seulement. On te croit sur la date, sans serment.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Les années où le minimum n'était pas atteint ne comptent pas (al-Kharashī)."
    },
    explication: "Le collecteur s'absente quatre ans. Tu avais trente moutons. Il en trouve quarante et un. Tu lui dis : « ils étaient quarante et un dès la deuxième année ». Il te croit. Première année : rien, le minimum manquait. Deuxième : un mouton, il en reste quarante. Troisième : un autre, il en reste trente-neuf. Quatrième : rien, le minimum n'est plus là. Il prend donc deux moutons. Fait-on, pour chaque année, le compte des bêtes de cette année-là ? Non, précise al-Ḥaṭṭāb. On cherche seulement la date où le minimum a été atteint. À partir de là, on compte toutes les années sur ce que le collecteur trouve, comme dans la fiche précédente.",
    aqwal: [
      { auteur: "Mālik et Ibn al-Qāsim (dans at-Tawḍīḥ)", avis: "On ne prend la zakât que pour les années où le minimum était atteint, et l'on croit le propriétaire.", statut: "non_precise" },
      { auteur: "Ashhab (dans at-Tawḍīḥ)", avis: "On la prend pour toutes les années d'absence, comme si le troupeau avait toujours été assez grand.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَصُدِّقَ) فِي تَعْيِينِ وَقْتِ الْكَمَالِ بِغَيْرِ يَمِينٍ وَلَوْ مُتَّهَمًا » (al-Dardīr).",
    tarjih_hattab: "Une fois le minimum atteint, on compte sur ce que l'on trouve : « وَلَيْسَ الْمَعْنَى أَنَّهُ يُزَكِّي كُلَّ سَنَةٍ مَا فِيهَا ». Al-Kharashī retient cette lecture.",
    tanbihat: [
      "Le désaccord avec Ashhab ne porte que sur les naissances et les échanges de bêtes. Si le minimum a été atteint par un achat, un don ou un héritage, tous comptent à partir de cette date (al-Ḥaṭṭāb).",
      "Le troupeau était assez grand, puis trop petit, puis de nouveau assez grand par des naissances ? Ibn al-Qāsim fait payer toutes les années ; Muḥammad, seulement depuis la dernière fois où il a atteint le minimum (dans Mawāhib)."
    ],
    divergences: [],
    exemple: "Le collecteur part quand Haroun a vingt-cinq chèvres. Il revient trois ans après et en compte soixante. Haroun dit : « j'ai passé quarante l'an dernier ». On le croit sans le faire jurer. Il donne une chèvre pour l'an dernier et une pour cette année.",
    erreurs_frequentes: [
      "Faire payer les années où le troupeau était trop petit.",
      "Exiger un serment du propriétaire sur cette date."
    ],
    termes: [
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Trente moutons au départ, minimum atteint la troisième année. Pour quelles années paie-t-on ?", choix: ["À partir de la troisième", "Pour toutes les années", "Pour la première seulement", "Pour aucune"], bonne: 0, explication: "« وَيَسْقُطُ مَا قَبْلَهُ وَيُزَكِّيهَا مِنْ حِينَ كَمُلَتْ » (al-Kharashī)." },
      { q: "Mise en situation : le collecteur ne te connaît pas et se méfie. Tu lui dis quand ton troupeau a atteint le minimum. Que fait-il ?", choix: ["Il te fait jurer", "Il exige deux témoins", "Il compte toutes les années", "Il te croit sans serment"], bonne: 3, explication: "« بِغَيْرِ يَمِينٍ وَلَوْ مُتَّهَمًا » (al-Dardīr)." },
      { q: "Que dit Ashhab dans ce cas ?", choix: ["On ne paie jamais", "On paie la dernière année", "On paie toutes les années d'absence", "On paie le double"], bonne: 2, explication: "« وألحقها أشهب بالكاملة » (at-Tawḍīḥ)." },
      { q: "Une fois le minimum atteint, sur quel nombre compte-t-on chaque année ?", choix: ["Sur celui de chaque année", "Sur celui que le collecteur trouve", "Sur quarante, toujours", "Sur celui du départ"], bonne: 1, explication: "« فَمِنْ وَقْتِ كَمَالِهَا نِصَابًا يُزَكِّيهَا عَلَى مَا يَجِدُهَا » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "275" },
    alertes: [
      "Texte : Mawāhib (569/825) porte, d'après an-Nawādir, « إنَّمَا أَخَذْتهَا مِنِّي مُنْذُ سَنَةٍ », « tu me les as prises » ; lecture proposée d'après le sens : « إنَّمَا أَفَدْتهَا مُنْذُ سَنَةٍ », « je ne les ai acquises que depuis un an », comme dans la phrase voisine de la Mudawwana (569/820) (n° 1563).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 445 (Shamela 21604, page 444) ; témoins : al-Kharashī et al-ʿAdawī (91/519) ; al-Mawwāq (21611/837–838) ; ʿUlaysh (21614/546) ; at-Tawḍīḥ (14442/815) ; Ibn ʿArafa (16968/473)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-50",
    kitab: "zak", bab: "01", fasl: "01", ordre: 50,
    titre: "Celui qui a fui la zakât n'est pas cru s'il dit que son troupeau a diminué",
    titre_ar: "لَا إنْ نَقَصَتْ هَارِبًا",
    objectif: "Savoir ce que doit celui qui a fui le collecteur avec son troupeau.",
    matn: "لَا إنْ نَقَصَتْ هَارِبًا",
    regle_pratique: "Celui qui a fui avec son troupeau pour ne pas payer doit la zakât de chaque année passée sur le nombre de bêtes qu'il avait en partant. S'il dit que le troupeau a diminué, on ne le croit pas sans preuve ; le nombre trouvé ne vaut que pour l'année où on le retrouve.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le fuyard reste redevable de sa zakât, même s'il ne lui reste aucune bête (al-Kharashī)."
    },
    explication: "Le propriétaire de la fiche 48 n'avait rien à se reprocher : c'est le collecteur qui manquait. Ici, c'est l'inverse. Le هَارِب (hârib) a emmené son troupeau pour échapper à la zakât. On ne lui fait pas la même faveur. Il est parti avec trois cents moutons. On le retrouve la cinquième année avec quarante. Pour les quatre années passées, on compte trois cents : trois moutons par an, douze en tout. Pour l'année où on le retrouve, on compte ce qu'on voit : quarante moutons, donc un. Il affirme que les pertes datent de la première année ? Sans preuve, cela ne change rien. Avec une preuve, comme des témoins, on suit cette preuve.",
    aqwal: [
      { auteur: "Mālik (par Ibn al-Qāsim et Ashhab, dans Mawāhib)", avis: "Celui qui fuit le collecteur répond de la zakât de son troupeau ; celui qui suit les pâturages, ou chez qui le collecteur n'est pas venu, ne doit que sur ce qu'on trouve.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd al-Salām (dans Mawāhib)", avis: "S'il revient de lui-même en se repentant, on devrait le croire.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَلَا يُصَدَّقُ فِي النَّقْصِ قَبْلَهُ وَلَوْ جَاءَ تَائِبًا إلَّا بِبَيِّنَةٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On commence aussi par la première année, en retirant ce qu'on a pris. Il a fui avec deux cent neuf moutons : trois par an pendant trois ans, il en reste deux cents ; deux seulement pour la quatrième (al-Dasūqī).",
      "Cette zakât reste-t-elle à sa charge comme une dette ? Non, on doit seulement la payer pour les années passées (Ibn ʿAbd al-Salām). Oui, d'après le père d'Ibn Farḥūn : si le troupeau meurt, il la doit encore (dans Mawāhib)."
    ],
    divergences: [
      "Le fuyard repenti est-il cru ? Oui (Ibn ʿAbd al-Salām) ; non (Ibn ʿArafa, al-Dardīr).",
      "Pour l'année où on le retrouve, retire-t-on ce qui a été pris pour les années passées ? Non (al-Dardīr, al-Kharashī) ; oui (al-Bunānī, par al-Dasūqī, et ʿUlaysh)."
    ],
    exemple: "Kamal disparaît avec cent trente moutons à l'approche du collecteur. Trois ans plus tard, on le retrouve avec cinquante. Il dit que les loups ont mangé les autres dès la première année, mais n'a aucun témoin. Pour les deux premières années, on compte cent trente, puis cent vingt-huit moutons : deux par an. Pour la dernière, on en prend un sur les cinquante.",
    erreurs_frequentes: [
      "Appliquer au fuyard la règle du collecteur absent.",
      "Traiter comme un fuyard l'éleveur qui se déplace pour trouver de l'herbe."
    ],
    termes: [
      { ar: "هَارِب", translit: "hârib", def: "Celui qui fuit le collecteur avec son troupeau, pour ne pas payer la zakât." },
      { ar: "بَيِّنَة", translit: "bayyina", def: "Preuve, le plus souvent la parole de témoins dignes de confiance." }
    ],
    quiz: [
      { q: "Il a fui avec trois cents moutons ; on le retrouve la cinquième année avec quarante. Que prend-on pour les quatre années passées ?", choix: ["Quatre moutons", "Rien", "Quarante moutons", "Douze moutons"], bonne: 3, explication: "« فَإِنَّا نَأْخُذُ عَنْ الْأَعْوَامِ الْمَاضِيَةِ اثْنَتَيْ عَشْرَةَ شَاةً » (al-Kharashī)." },
      { q: "Et pour l'année où on le retrouve ?", choix: ["Un mouton, d'après ce qu'on trouve", "Trois moutons, comme avant", "Rien, il a déjà payé", "Douze moutons encore"], bonne: 0, explication: "« وَنَأْخُذُ عَنْ الْعَامِ الْخَامِسِ شَاةً » (al-Kharashī)." },
      { q: "Mise en situation : ton oncle quitte la vallée pour trouver de l'herbe, et manque le collecteur. Est-il traité comme un fuyard ?", choix: ["Oui, il devait attendre", "Non, on compte ce qu'on trouve", "Oui, s'il a beaucoup de bêtes", "Non, il ne doit plus rien"], bonne: 1, explication: "« فَأَمَّا مَنْ يَتْبَعُ الْكَلَأَ أَوْ تَخَلَّفَ عَنْهُ السَّاعِي فَلَا يُؤْخَذُ إلَّا بِزَكَاةِ مَا وَجَدَ » (Mālik, dans Mawāhib)." },
      { q: "Le fuyard peut-il faire admettre que son troupeau a diminué ?", choix: ["Oui, en jurant", "Oui, en revenant de lui-même", "Oui, avec une preuve", "Non, jamais"], bonne: 2, explication: "« يُرِيدُونَ إذَا لَمْ تَقُمْ لَهُ بَيِّنَةٌ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "275-276" },
    alertes: [
      "L'exemple est de notre part ; il suit le calcul d'al-Dardīr.",
      "Texte : al-Kharashī (91/519) porte « وَاعْتَرَضَهُ ابْنُ الرِّفْعَةِ » ; lire « ابْنُ عَرَفَةَ », comme Mawāhib (569/826), qui cite la même objection (n° 1564).",
      "Texte : at-Tawḍīḥ (14442/815), en présentant les deux façons de compter, porte « أو يأخذ أولاً عن العام الأول », ce qui répète la première ; lecture proposée : « الأخير », « la dernière », d'après l'exemple qui suit (n° 1565).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 445 (Shamela 21604, page 444) ; témoins : al-Kharashī et al-ʿAdawī (91/519) ; al-Mawwāq (21611/838–839) ; ʿUlaysh (21614/546–547) ; at-Tawḍīḥ (14442/812, 815–816) ; Ibn ʿArafa (16968/471–472)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-50b",
    kitab: "zak", bab: "01", fasl: "01", ordre: 50,
    titre: "Si son troupeau a augmenté, il paie pour chaque année ce qu'il avait",
    titre_ar: "وَإِنْ زَادَتْ لَهُ فَلِكُلٍّ مَا فِيهِ بِتَبْدِئَةِ الْأَوَّلِ",
    objectif: "Savoir ce que doit le fuyard dont le troupeau a grandi.",
    matn: "وَإِنْ زَادَتْ لَهُ فَلِكُلٍّ مَا فِيهِ بِتَبْدِئَةِ الْأَوَّلِ",
    regle_pratique: "Si le troupeau du fuyard a grandi pendant sa fuite, on prend pour chaque année la zakât du nombre de bêtes qu'il avait cette année-là, en commençant par la première.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Un homme fuit trois ans. La première année, il a quarante moutons ; la deuxième, cent vingt et un ; la troisième, quatre cents. Que prend-on ? Un mouton pour la première, deux pour la deuxième, quatre pour la troisième, répond al-Dardīr. On ne fait pas comme s'il avait eu quatre cents moutons dès le début. Cela surprend : quand c'est le collecteur qui était absent, on compte toutes les années sur le nombre trouvé (fiche 48). Le fuyard serait-il mieux traité que l'innocent ? C'est l'objection d'Ashhab. Tous les autres disent non : le fuyard répond de ce qu'il devait vraiment chaque année, ni plus ni moins (al-Bājī, par al-Mawwāq).",
    aqwal: [
      { auteur: "Mālik et ses élèves de Médine et d'Égypte, sauf Ashhab (al-Lakhmī, par al-Dasūqī)", avis: "On prend pour chaque année la zakât de ce qu'il possédait alors.", statut: "mashhur" },
      { auteur: "Ashhab (par al-Dasūqī)", avis: "On compte toutes les années sur le nombre trouvé : le fuyard ne doit pas être mieux traité que celui chez qui le collecteur n'est pas venu.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « أَخَذَ مِنْهُ عَنْ الْأَوَّلِ شَاةً وَعَنْ الثَّانِي شَاتَيْنِ وَعَنْ الثَّالِثِ أَرْبَعَةً » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "« En commençant par la première » vaut dans les deux cas, que le troupeau ait grandi ou diminué (al-Ḥaṭṭāb).",
      "Il faut savoir combien il avait chaque année. S'il a une preuve, on la suit. Sinon, voir la fiche suivante."
    ],
    divergences: [
      "Dans l'exemple d'al-Dardīr, ʿUlaysh ne prend que trois moutons pour la troisième année : il retire des quatre cents ce qui a déjà été pris."
    ],
    exemple: "Zoubir a fui trois ans avec soixante moutons. La quatrième année, il en achète deux cents. Des témoins connaissent la date de l'achat. On prend un mouton pour chacune des trois premières années. Les deux cents nouveaux ne comptent que depuis l'achat.",
    erreurs_frequentes: [
      "Compter les années passées sur le grand troupeau d'aujourd'hui.",
      "Croire que le fuyard et celui chez qui le collecteur n'est pas venu se calculent pareil."
    ],
    termes: [
      { ar: "هَارِب", translit: "hârib", def: "Celui qui fuit le collecteur avec son troupeau, pour ne pas payer la zakât." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Le troupeau du fuyard a grandi. Sur quel nombre compte-t-on une année passée ?", choix: ["Sur le nombre trouvé", "Sur le nombre de cette année-là", "Sur le plus petit nombre", "Sur le double du départ"], bonne: 1, explication: "« يُزَكِّي لِكُلِّ عَامٍ مِنْ الْأَعْوَامِ الْمَاضِيَةِ مَا فِيهِ » (al-Kharashī)." },
      { q: "Qui s'oppose à cet avis ?", choix: ["Mālik", "Ibn al-Qāsim", "Saḥnoûn", "Ashhab"], bonne: 3, explication: "« إلَّا أَشْهَبَ فَإِنَّهُ قَالَ يُؤْخَذُ لِلْمَاضِي عَلَى مَا وَجَدَ » (al-Dasūqī)." },
      { q: "Mise en situation : un homme a fui trois ans avec quarante, puis cent vingt et un, puis quatre cents moutons. Que prend-on pour la première année ?", choix: ["Un mouton", "Quatre moutons", "Deux moutons", "Rien"], bonne: 0, explication: "« أَخَذَ مِنْهُ عَنْ الْأَوَّلِ شَاةً » (al-Dardīr)." },
      { q: "Quelle est l'objection d'Ashhab ?", choix: ["Le fuyard est trop pauvre", "La zakât est trop lourde", "Le fuyard serait mieux traité que l'innocent", "Le collecteur aurait dû le suivre"], bonne: 2, explication: "« وَلَا يَكُونُ الْهَارِبُ أَحْسَنَ حَالًا مِمَّنْ تَخَلَّفَ عَنْهُ السُّعَاةُ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "275-276" },
    alertes: [
      "Le « ص » de Mawāhib réunit ce segment au précédent et porte « فَلِكُلِّ » (n° 1511).",
      "Texte : al-Kharashī (91/520) porte, d'après Sanad, « اتِّفَاقُ أَهْلِ الْآفَاقِ », « l'accord des gens de tous pays » ; lire « أَهْلِ الْمَذْهَبِ », « des gens de l'école », comme al-Dasūqī et ʿUlaysh (n° 1566).",
      "Texte : ʿUlaysh (21614/547) prend « ثَلَاثَ شِيَاهٍ » pour quatre cents moutons, en retirant les trois déjà pris. Le même calcul, appliqué à la deuxième année, laisserait cent vingt moutons, donc un seul à prendre ; il en prend pourtant deux. La fiche suit al-Dardīr (n° 1567).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 445–446 (Shamela 21604, pages 444–445) ; témoins : al-Kharashī et al-ʿAdawī (91/520) ; al-Mawwāq (21611/838) ; ʿUlaysh (21614/547) ; at-Tawḍīḥ (14442/813) ; Ibn ʿArafa (16968/471)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-51",
    kitab: "zak", bab: "01", fasl: "01", ordre: 51,
    titre: "Est-il cru sur la date de cette augmentation ? Deux avis",
    titre_ar: "وَهَلْ يُصَدَّقُ قَوْلَانِ",
    objectif: "Savoir si l'on croit le fuyard qui dit quand son troupeau a grandi.",
    matn: "وَهَلْ يُصَدَّقُ قَوْلَانِ",
    regle_pratique: "Le fuyard qui dit en quelle année son troupeau a grandi est cru, même sans preuve, selon l'avis le plus fort. Un autre avis demande une preuve ; sans elle, on compte sur le nombre trouvé.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Selon l'avis qui ne le croit pas, on prend la zakât de toutes les années sur le nombre trouvé, sauf pour l'année de sa fuite (al-Kharashī)."
    },
    explication: "On retrouve le fuyard avec mille moutons. Il est parti avec quarante. Il dit : « les autres sont arrivés cette année ». Il n'a pas de témoin. Que faire ? Deux avis. Le premier le croit : il n'y a que lui pour le savoir. Al-Lakhmī ajoute que la zakât n'est due que si l'on reconnaît la devoir, ou si une preuve l'établit ; la faute de cet homme ne suffit pas à admettre tout ce qu'on avance contre lui. Le second ne le croit pas : sa fuite le rend suspect. Khalīl ne choisit pas. Al-Dardīr, lui, dit que le premier est le plus fort. Remarque : on ne le croyait pas quand il disait que son troupeau avait diminué (fiche 50). On est donc sévère dans un cas, plus souple dans l'autre (al-ʿAdawī).",
    aqwal: [
      { auteur: "Ibn al-Qāsim et Saḥnoûn (par al-Dasūqī)", avis: "On le croit. C'est aussi l'avis d'Ibn Ḥārith, d'Ibn Rushd et d'al-Lakhmī, qui le dit meilleur.", statut: "rajih" },
      { auteur: "Ibn al-Mājishūn (par al-Dasūqī)", avis: "On ne le croit pas : on compte toutes les années sur le nombre trouvé.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « هَلْ يُصَدَّقُ) وَهُوَ الْأَرْجَحُ أَوْ لَا (قَوْلَانِ) » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "S'il a une preuve, on la suit sans hésiter (at-Tawḍīḥ, dans Mawāhib). Un seul témoin et un serment suffisent (al-Dasūqī).",
      "Pour l'année de sa fuite, on le croit dans les deux avis (Ibn ʿArafa, dans Mawāhib)."
    ],
    divergences: [
      "S'il revient en se repentant : tous le croient (al-Dardīr, al-Kharashī) ; al-Dasūqī en doute, car Ibn ʿArafa ne fait pas de différence entre le repenti et celui que l'on a rattrapé."
    ],
    exemple: "Anouar a fui il y a trois ans avec cinquante moutons. On le retrouve avec trois cents. Il explique qu'il en a hérité ce printemps. Personne ne peut le confirmer. Selon l'avis le plus fort, on prend un mouton pour chacune des années passées, et trois pour cette année.",
    erreurs_frequentes: [
      "Croire que Khalīl a tranché : il cite deux avis, sans choisir.",
      "Étendre cette règle au troupeau qui a diminué : là, il faut une preuve."
    ],
    termes: [
      { ar: "هَارِب", translit: "hârib", def: "Celui qui fuit le collecteur avec son troupeau, pour ne pas payer la zakât." },
      { ar: "بَيِّنَة", translit: "bayyina", def: "Preuve, le plus souvent la parole de témoins dignes de confiance." }
    ],
    quiz: [
      { q: "Quel avis al-Dardīr juge-t-il le plus fort ?", choix: ["On croit le fuyard", "On ne le croit pas", "On tire au sort", "On attend un an"], bonne: 0, explication: "« وَهُوَ الْأَرْجَحُ » (al-Dardīr)." },
      { q: "Qui dit qu'on ne le croit pas ?", choix: ["Ibn al-Qāsim", "Al-Lakhmī", "Ibn al-Mājishūn", "Saḥnoûn"], bonne: 2, explication: "« وَهَذَا الْقَوْلُ لِابْنِ الْمَاجِشُونِ » (al-Dasūqī)." },
      { q: "Mise en situation : on retrouve un fuyard. Deux témoins confirment que son troupeau n'a grandi que cette année. Que fait-on ?", choix: ["On compte tout sur le nombre trouvé", "On ne prend rien", "On hésite entre deux avis", "On suit les témoins"], bonne: 3, explication: "« فَإِنْ قَامَتْ لَهُ بَيِّنَةٌ عُمِلَ عَلَيْهَا بِلَا إشْكَالٍ » (at-Tawḍīḥ, dans Mawāhib)." },
      { q: "Sur quelle année les deux avis s'accordent-ils à le croire ?", choix: ["Sur la plus riche", "Sur celle de sa fuite", "Sur la dernière", "Sur aucune"], bonne: 1, explication: "« فَيُصَدَّقُ فِيهِ مِنْ غَيْرِ خِلَافٍ » (al-Dasūqī), à propos de l'année de la fuite." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "276" },
    alertes: [
      "L'exemple est de notre part ; que l'on retire ou non les bêtes prises pour les années passées, le résultat est le même.",
      "Texte : Mawāhib (569/826) porte « عَلَى مَا بِهِ فَرَّ فِي عَامٍ » ; lire « عَامَ فَرَّ », « l'année où il a fui », comme Ibn ʿArafa (16968/471) et ʿUlaysh (n° 1568).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 446 (Shamela 21604, page 445) ; témoins : al-Kharashī et al-ʿAdawī (91/520) ; ʿUlaysh (21614/547–548) ; at-Tawḍīḥ (14442/813) ; Ibn ʿArafa (16968/471–472)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-52",
    kitab: "zak", bab: "01", fasl: "01", ordre: 52,
    titre: "Le nombre annoncé et le nombre trouvé diffèrent : on retient le nombre trouvé",
    titre_ar: "وَإِنْ سَأَلَ فَنَقَصَتْ أَوْ زَادَتْ فَالْمَوْجُودُ إنْ لَمْ يُصَدِّقْ أَوْ صَدَّقَ وَنَقَصَتْ",
    objectif: "Savoir quel nombre retenir quand le troupeau change entre l'annonce et le comptage.",
    matn: "وَإِنْ سَأَلَ فَنَقَصَتْ أَوْ زَادَتْ فَالْمَوْجُودُ إنْ لَمْ يُصَدِّقْ أَوْ صَدَّقَ وَنَقَصَتْ",
    regle_pratique: "Le collecteur t'a demandé combien tu as de bêtes, puis revient les compter et trouve un autre nombre. On retient ce qu'il trouve, s'il ne t'avait pas cru, ou s'il t'avait cru et que le troupeau a diminué.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le soir, le collecteur te demande : « combien en as-tu ? » Tu réponds : « cent vingt et un ». Il reviendra demain. Le lendemain, il en compte cent vingt : une brebis est morte dans la nuit. Cent vingt et un, c'étaient deux bêtes à donner ; cent vingt, une seule. Il en prend une. Ta réponse de la veille n'a rien fixé. S'il ne t'avait pas cru, c'est évident : ta parole ne comptait pas. S'il t'avait cru, c'est pareil, car la zakât n'est pas encore prise. Même s'il avait déjà compté lui-même, la règle serait la même, dit al-Lakhmī. Reste un cas : il t'avait cru, et il en trouve davantage. C'est l'objet de la fiche suivante.",
    aqwal: [
      { auteur: "Ibn Yūnus (dans Mawāhib)", avis: "Le collecteur a compté, puis tout périt avant qu'il ait pris la zakât : le propriétaire ne doit rien, car il n'a rien détruit.", statut: "mashhur" },
      { auteur: "Avis rapporté sans attribution (par Ibn Yūnus, dans Mawāhib)", avis: "Dès que le collecteur a compté, la zakât est fixée, même si des bêtes meurent ensuite.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « الْمُعْتَبَرُ (الْمَوْجُودُ) مِنْ زِيَادَةٍ أَوْ نَقْصٍ (إنْ لَمْ يُصَدِّقْ) السَّاعِي رَبَّهَا حِينَ الْإِخْبَارِ » (al-Dardīr).",
    tarjih_hattab: "Si le collecteur n'a compté qu'une partie du troupeau et que des bêtes meurent, on ne doit rien sur elles, à plus forte raison : « فَأَحْرَى إذَا عَدَّ بَعْضَهَا ».",
    tanbihat: [
      "Exception : la zakât prise sur d'autres bêtes. Tu annonces vingt chameaux, il te croit, puis il en meurt : tu dois quand même quatre moutons (al-Lakhmī, dans at-Tawḍīḥ ; al-Dasūqī)."
    ],
    divergences: [
      "Le troupeau a diminué parce que tu as égorgé des bêtes, sans vouloir fuir la zakât : c'est comme si elles étaient mortes (at-Tawḍīḥ, al-Kharashī) ; non, on les compte (Ibn ʿArafa, retenu par al-ʿAdawī)."
    ],
    exemple: "Mehdi annonce quarante moutons. Le collecteur le croit et reviendra le lendemain. Dans la nuit, un mouton meurt. Le lendemain, il en compte trente-neuf : il ne prend rien.",
    erreurs_frequentes: [
      "Croire que le nombre annoncé engage le propriétaire.",
      "Égorger des bêtes pour passer sous le minimum : celui qui cherche à fuir la zakât la doit quand même."
    ],
    termes: [
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Tu annonces cinquante moutons. Le collecteur ne te croit pas et en compte quarante-cinq. Que retient-il ?", choix: ["Cinquante", "La moyenne", "Le nombre du voisin", "Quarante-cinq"], bonne: 3, explication: "« فَإِنْ كَانَ السَّاعِي لَمْ يُصَدِّقْ رَبَّ الْمَاشِيَةِ بِمَا أَخْبَرَهُ بِهِ أَوَّلًا فَالْمُعْتَبَرُ مَا وَجَدَ » (al-Kharashī)." },
      { q: "Mise en situation : tu annonces quarante moutons, il te croit. Le lendemain, un mouton est mort. Que dois-tu ?", choix: ["Un mouton, tu l'as annoncé", "Rien", "Une demi-bête", "Le prix du mouton mort"], bonne: 1, explication: "« أَوْ صُدِّقَ) رَبُّهَا (وَنَقَصَتْ) عَمَّا أَخْبَرَهُ بِهِ » (al-Dardīr) : on retient ce qu'il trouve." },
      { q: "Le collecteur a tout compté. Le troupeau périt avant qu'il ait pris la zakât. Que doit le propriétaire ?", choix: ["Toute la zakât", "La moitié", "Rien, selon l'avis mashhûr", "Un dixième"], bonne: 2, explication: "« لَا شَيْءَ عَلَى رَبِّهَا » (Ibn Yūnus, dans Mawāhib)." },
      { q: "Tu annonces vingt chameaux, il te croit, puis cinq meurent. Que dois-tu ?", choix: ["Quatre moutons, comme annoncé", "Trois moutons, pour quinze", "Rien", "Un chameau"], bonne: 0, explication: "« فَلَا بُدَّ مِنْ أَرْبَعِ شِيَاهٍ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "276-277" },
    alertes: [
      "Le « ص » de Mawāhib porte seulement « أَوْ صُدِّقَ وَنَقَصَتْ » ; le reste du matn est celui d'al-Dardīr. Le texte retenu lit « صَدَّقَ », « le collecteur l'a cru », comme ʿUlaysh.",
      "Texte : Mawāhib (569/827) porte « وَلَوْ تَغَيَّرَ شَرْطُهَا الْمَعْدُودُ بِنَقْصٍ، وَإِنَّمَا » ; lire « شَطْرُهَا الْمَعْدُودُ بِنَقْصٍ أَوْ نَمَاءٍ », « la partie déjà comptée diminue ou grandit », comme Ibn ʿArafa (16968/471) (n° 1569).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 446 (Shamela 21604, page 445) ; témoins : al-Kharashī et al-ʿAdawī (91/520) ; ʿUlaysh (21614/548) ; at-Tawḍīḥ (14442/811–812) ; Ibn ʿArafa (16968/471)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-53",
    kitab: "zak", bab: "01", fasl: "01", ordre: 53,
    titre: "Le collecteur avait cru le propriétaire, et il en trouve davantage : les savants hésitent",
    titre_ar: "وَفِي الزَّيْدِ تَرَدُّدٌ",
    objectif: "Savoir quel nombre retenir quand le troupeau a grandi depuis l'annonce.",
    matn: "وَفِي الزَّيْدِ تَرَدُّدٌ",
    regle_pratique: "Le collecteur t'avait cru, puis il trouve plus de bêtes que tu n'en avais annoncé : les savants tardifs hésitent, mais l'avis retenu est de compter ce qu'il trouve.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Tu annonces cent moutons. Le collecteur te croit. Quand il revient, des agneaux sont nés : il en compte cent vingt et un. Pour cent, c'est une bête ; pour cent vingt et un, deux. Laquelle des deux réponses ? Khalīl écrit تَرَدُّد (taraddoud) : les savants tardifs ne rapportent pas la chose de la même façon. Pour les uns, on s'en tient à cent. Le collecteur a accepté ta parole, et c'est comme la décision d'un juge : elle est fixée. Pour les autres, on compte cent vingt et un, car accepter une parole n'est pas juger. Al-Dardīr et ʿUlaysh retiennent cette seconde réponse. C'est aussi celle du plus grand nombre, dit Ibn ʿArafa : la parole du propriétaire ne fixe rien.",
    aqwal: [
      { auteur: "La plupart (Ibn ʿArafa, dans Mawāhib)", avis: "On retient ce que le collecteur trouve ; l'annonce du propriétaire est sans effet.", statut: "rajih" },
      { auteur: "Première voie rapportée par Ibn Bashīr (dans Mawāhib)", avis: "On retient le nombre que le collecteur avait accepté.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « هَلْ الْعِبْرَةُ بِمَا وَجَدَ وَهُوَ الْمُعْتَمَدُ أَوْ بِمَا أَخْبَرَهُ بِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le collecteur a compté lui-même, et des petits naissent avant qu'il prenne la zakât : la même hésitation existe, car compter vaut comme croire (al-Lakhmī, dans Mawāhib).",
      "Avec l'avis retenu, les fiches 52 et 53 se résument en une phrase : on compte toujours ce que l'on trouve (al-Dardīr)."
    ],
    divergences: [
      "De quelle augmentation parle-t-on ? Des naissances (Ibn Bashīr, Ibn al-Ḥājib), ou des bêtes nouvellement acquises (Ibn ʿAbd al-Salām) ; al-Dasūqī cite les deux."
    ],
    exemple: "Lotfi annonce cent vingt chèvres. Le collecteur le croit et reviendra le lendemain. Dans la nuit, une chèvre met bas. Il en compte cent vingt et une. Selon l'avis retenu, Lotfi doit deux bêtes, et non une.",
    erreurs_frequentes: [
      "Prendre l'hésitation des savants pour une absence de règle : un avis est retenu.",
      "Croire que la parole acceptée par le collecteur est définitive."
    ],
    termes: [
      { ar: "تَرَدُّد", translit: "taraddoud", def: "Hésitation, perplexité. Chez Khalīl : hésitation des savants tardifs, sur la transmission des anciens ou faute de texte des anciens." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Le collecteur t'a cru pour cent moutons et en trouve cent vingt et un. Que retient l'avis suivi ?", choix: ["Cent", "La moyenne", "Cent vingt et un", "Rien, il doit partir"], bonne: 2, explication: "« بِأَنْ أَخْبَرَهُ بِمِائَةِ شَاةٍ فَوَجَدَهَا مِائَةً وَإِحْدَى وَعِشْرِينَ » : on compte « بِمَا وَجَدَ » (al-Dardīr)." },
      { q: "D'où vient l'hésitation des savants ?", choix: ["Du prix des bêtes", "De la saison", "De l'âge des agneaux", "Croire quelqu'un, est-ce comme juger ?"], bonne: 3, explication: "« هَلْ تَصْدِيقُهُ يُعَدُّ كَحُكْمِ الْحَاكِمِ أَمْ لَا » (al-Kharashī)." },
      { q: "Que signifie « taraddoud » chez Khalīl ?", choix: ["Un accord de tous", "Une hésitation des savants tardifs", "Un avis abandonné", "Une erreur de copie"], bonne: 1, explication: "« تَرَدُّدٌ) مِنْ الْمُتَأَخِّرِينَ لِعَدَمِ نَصِّ الْمُتَقَدِّمِينَ » (ʿUlaysh)." },
      { q: "Mise en situation : tu annonces deux cents moutons, le collecteur te croit. Le lendemain, un agneau est né. Que dois-tu, selon l'avis retenu ?", choix: ["Trois moutons", "Deux moutons, il t'a cru", "Deux moutons et l'agneau", "Rien"], bonne: 0, explication: "Deux cent une bêtes, petits compris : « وَالرَّاجِحُ مِنْهُمَا الْعَمَلُ بِمَا وَجَدَ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "277" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 446 (Shamela 21604, page 445) ; témoins : al-Kharashī et al-ʿAdawī (91/520) ; ʿUlaysh (21614/548) ; at-Tawḍīḥ (14442/811–812) ; Ibn ʿArafa (16968/471)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-53b",
    kitab: "zak", bab: "01", fasl: "01", ordre: 53,
    titre: "Les révoltés paient les années passées, sauf s'ils disent l'avoir déjà fait",
    titre_ar: "وَأُخِذَ الْخَوَارِجُ بِالْمَاضِي إنْ لَمْ يَزْعُمُوا الْأَدَاءَ إلَّا أَنْ يَخْرُجُوا لِمَنْعِهَا",
    objectif: "Savoir comment on traite la zakât d'un groupe qui s'est révolté contre l'autorité.",
    matn: "وَأُخِذَ الْخَوَارِجُ بِالْمَاضِي إنْ لَمْ يَزْعُمُوا الْأَدَاءَ إلَّا أَنْ يَخْرُجُوا لِمَنْعِهَا",
    regle_pratique: "Quand un groupe révolté revient sous l'autorité, on lui prend la zakât des années passées. S'il dit l'avoir déjà donnée, on le croit, sauf s'il s'était révolté justement pour ne pas la payer.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Ceux qui se sont révoltés pour ne pas payer ne sont crus qu'avec une preuve (ʿUlaysh)."
    },
    explication: "Un groupe refuse d'obéir au chef légitime et tient une région pendant des années. Il ne lui remet plus la zakât. L'autorité revient. Que fait-on de ces années ? Elles restent dues, sur l'argent, les récoltes et le bétail. Mais on distingue deux situations. Ou bien ces hommes pensaient avoir raison : à leurs yeux, ce chef était injuste, et il ne fallait pas lui donner la zakât. S'ils disent l'avoir donnée eux-mêmes aux pauvres, on les croit. S'ils ne l'ont pas donnée, on les traite comme ceux chez qui le collecteur n'est pas venu : on compte ce qu'on trouve. Ou bien ils se sont révoltés pour garder leur zakât. On ne les croit pas, et on les traite comme le fuyard.",
    aqwal: [
      { auteur: "Al-Mudawwana (par Ibn ʿArafa)", avis: "S'ils ont tenu un pays et qu'on reprend le dessus, on leur prend la zakât des années passées.", statut: "non_precise" },
      { auteur: "Ashhab (dans at-Tawḍīḥ)", avis: "On les croit s'ils disent l'avoir donnée, car ils suivaient une interprétation, à la différence du fuyard ; sauf pour l'année où ils sont repris.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « إنْ لَمْ يَزْعُمُوا الْأَدَاءَ) فَيُصَدَّقُونَ (إلَّا أَنْ يَخْرُجُوا) أَيْ إلَّا أَنْ يَكُونَ خُرُوجُهُمْ (لِمَنْعِهَا) أَيْ الزَّكَاةِ فَلَا يُصَدَّقُونَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Si ces révoltés ont eux-mêmes recueilli la zakât des habitants, elle compte : les habitants n'ont pas à la payer une seconde fois (al-Mudawwana, par Ibn ʿArafa)."
    ],
    divergences: [
      "De qui parle Khalīl ? De ceux qui suivent l'opinion des révoltés contre ʿAlī (al-Kharashī, at-Tawḍīḥ), ou de tout groupe révolté contre le chef légitime (al-ʿAdawī, al-Dardīr).",
      "Les croit-on aussi pour l'année où ils sont repris ? Oui (al-Kharashī, al-Dasūqī) ; non, selon ce que rapporte at-Tawḍīḥ d'Ashhab."
    ],
    exemple: "Une région reste trois ans hors de l'autorité. Quand elle y revient, les éleveurs déclarent : « nous donnions notre zakât aux pauvres du pays ». Leur révolte n'avait rien à voir avec la zakât. On les croit, et on ne leur réclame rien pour ces années.",
    erreurs_frequentes: [
      "Croire qu'une révolte efface la zakât des années passées.",
      "Traiter de la même façon ceux qui avaient leurs raisons et ceux qui refusaient la zakât."
    ],
    termes: [
      { ar: "هَارِب", translit: "hârib", def: "Celui qui fuit le collecteur avec son troupeau, pour ne pas payer la zakât." },
      { ar: "بَيِّنَة", translit: "bayyina", def: "Preuve, le plus souvent la parole de témoins dignes de confiance." }
    ],
    quiz: [
      { q: "Un groupe révolté revient et dit n'avoir rien donné. Que fait-on pour les années passées ?", choix: ["Elles sont oubliées", "On prend la zakât de ces années", "On prend le double", "On prend tout le bétail"], bonne: 1, explication: "« فَإِنَّهَا تُؤْخَذُ مِنْهُمْ فِي تِلْكَ الْأَعْوَامِ الْمَاضِيَةِ عَنْ الْعَيْنِ وَالْحَرْثِ وَالْمَاشِيَةِ » (al-Kharashī)." },
      { q: "Pourquoi peut-on croire ces révoltés, et non le fuyard ?", choix: ["Ils pensaient avoir raison", "Ils sont plus nombreux", "Ils sont plus pauvres", "Ils ont juré"], bonne: 0, explication: "« لِأَنَّهُمْ مُتَأَوِّلُونَ بِخِلَافِ الْهَارِبِ » (Ashhab, par al-Kharashī)." },
      { q: "Mise en situation : des hommes se sont révoltés pour ne plus payer la zakât. Repris, ils affirment l'avoir donnée. Que fait-on ?", choix: ["On les croit", "On partage la différence", "On attend un an", "On ne les croit pas sans preuve"], bonne: 3, explication: "« فَلَا يُصَدَّقُونَ فِي دَعْوَاهُمْ دَفْعَهَا لِمُسْتَحِقِّهَا إلَّا بِبَيِّنَةٍ » (ʿUlaysh)." },
      { q: "Des révoltés ont recueilli la zakât des habitants. Que doivent ces habitants ?", choix: ["La payer de nouveau", "La payer à moitié", "Rien de plus", "La réclamer aux révoltés"], bonne: 2, explication: "« وأخذوا زكاة الناس والجزية أجزأتهم » (al-Mudawwana, par Ibn ʿArafa)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "277" },
    alertes: [
      "Segment absent du « ص » de Mawāhib : la fiche suit al-Dardīr et al-Dasūqī ; la page indiquée est celle du segment précédent.",
      "Al-Kharashī et ʿUlaysh lisent « إلَّا أَنْ يَزْعُمُوا », « sauf s'ils disent » ; le texte retenu, « إنْ لَمْ يَزْعُمُوا », « s'ils ne disent pas », est celui d'al-Dardīr. Le sens est le même.",
      "Texte : al-Dardīr (21604/446) vocalise « وَأَخَذَ الْخَوَارِجُ », « les révoltés ont pris » ; lire « وَأُخِذَ », « on prend aux révoltés », comme ʿUlaysh le précise en toutes lettres (n° 1570).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 447 (Shamela 21604, page 446) ; témoins : al-Kharashī et al-ʿAdawī (91/521) ; ʿUlaysh (21614/549) ; at-Tawḍīḥ (14442/816) ; Ibn ʿArafa (16968/474)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-syn",
    type: "synthese",
    kitab: "zak", bab: "01", fasl: "01",
    titre: "La zakât du bétail",
    quiz: [
      { q: "Combien de moutons faut-il posséder, pendant une année, pour devoir la zakât ?", choix: ["Quarante", "Vingt", "Cinq", "Cent vingt et un"], bonne: 0, explication: "Voir les fiches 02 et 16." },
      { q: "Mise en situation : trois voisins ont quarante moutons chacun et les réunissent, aux conditions voulues. Que donnent-ils ensemble ?", choix: ["Trois moutons", "Deux moutons", "Rien", "Un seul mouton"], bonne: 3, explication: "Voir les fiches 30 à 37 : on compte comme un seul propriétaire, et chacun paie un tiers." },
      { q: "Le collecteur a pris chez un seul éleveur la zakât du troupeau commun. Comment les autres le remboursent-ils ?", choix: ["Avec une bête chacun", "En argent, selon le nombre de bêtes de chacun", "À parts égales, quel que soit le nombre", "Ils ne doivent rien"], bonne: 1, explication: "Voir les fiches 37b, 38 et 39." },
      { q: "Aucun collecteur ne passe dans ton pays. Quand donnes-tu la zakât de ton bétail ?", choix: ["Jamais", "Quand un collecteur viendra", "À la fin de l'année lunaire", "Seulement par testament"], bonne: 2, explication: "Voir la fiche 42b : on la donne soi-même, dès la fin de l'année." },
      { q: "Mise en situation : un éleveur vend tout son troupeau juste avant la fin de l'année, pour échapper à la zakât. Que doit-il ?", choix: ["Rien, il n'a plus de bêtes", "Une amende sans zakât", "La moitié de la zakât", "La zakât du troupeau vendu"], bonne: 3, explication: "Voir la fiche 24 : celui qui fuit la zakât la doit quand même." },
      { q: "Le collecteur a été absent quatre ans. Sur quel nombre compte-t-il les années passées ?", choix: ["Sur les bêtes qu'il trouve", "Sur les bêtes du départ", "Sur une moyenne", "Sur ce que dit le voisin"], bonne: 0, explication: "Voir la fiche 48 ; pour celui qui a fui, voir les fiches 50 et 50b." },
      { q: "Deux frères ont vingt moutons chacun et les gardent ensemble. Que doivent-ils, dans l'école malikite ?", choix: ["Un mouton pour deux", "Un mouton chacun", "Rien", "Un demi-mouton chacun"], bonne: 2, explication: "Voir la fiche 33 : chacun doit posséder le minimum à lui seul." },
      { q: "Mise en situation : le troupeau de ton père a passé l'année ; ton père meurt avant l'arrivée du collecteur attendu. Dois-tu payer cette zakât ?", choix: ["Oui, tout de suite", "Non, une nouvelle année commence pour toi", "Oui, en double", "Non, et tu ne la devras jamais"], bonne: 1, explication: "Voir la fiche 43 ; si tu possèdes déjà un troupeau assez grand, tu y ajoutes ces bêtes." }
    ]
  },
  /* FIN-UNITE-264 */
  /* Unité 266 — zak-01-02-01 à -06b : le minimum des récoltes, les espèces concernées, la forme de ce que l'on donne */
  {
    id: "zak-01-02-01",
    kitab: "zak", bab: "01", fasl: "02", ordre: 1,
    titre: "La zakât des récoltes est due à partir de cinq wasq",
    titre_ar: "وَفِي خَمْسَةِ أَوْسُقٍ فَأَكْثَرَ",
    objectif: "Savoir à partir de quelle quantité une récolte est soumise à la zakât.",
    matn: "وَفِي خَمْسَةِ أَوْسُقٍ فَأَكْثَرَ",
    regle_pratique: "La zakât est obligatoire sur une récolte dès qu'elle atteint cinq wasq, c'est-à-dire trois cents sâʿ. Au-delà, elle porte sur tout, même sur un petit surplus.",
    qualification: {
      hukm: "fard",
      nature: "shart",
      effet_si_omis: "Au-dessous de cinq wasq, rien n'est dû (al-Mudawwana, dans Mawāhib)."
    },
    explication: "Comme le bétail, la récolte a un minimum. On ne la pèse pas : on la mesure en volume. Le وَسْق (wasq) vaut soixante sâʿ ; cinq wasq font donc trois cents sâʿ. Un sâʿ vaut quatre moudd, et un moudd, ce que contiennent deux mains réunies, de taille moyenne, ni fermées ni étalées. Le minimum fait donc mille deux cents fois ce contenu (al-Dasūqī). Khalīl ajoute « et plus ». Ce petit mot marque une différence avec le bétail. Entre deux paliers, quelques moutons de plus ne changeaient rien. Ici, il n'y a pas de palier : ce qui dépasse cinq wasq compte aussi, même peu. On donne une part de l'ensemble.",
    aqwal: [
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "Le minimum est de cinq wasq, et ce qui dépasse suit la même règle.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا وَقَصَ فِي الْحَبِّ » et « فَالنِّصَابُ كَيْلًا ثَلَاثُمِائَةِ صَاعٍ كُلُّ صَاعٍ أَرْبَعَةُ أَمْدَادٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le minimum se compte par propriétaire. Deux associés récoltent huit wasq et les partagent : aucun n'atteint cinq, donc rien n'est dû (al-Dasūqī).",
      "Les mesures d'un pays changent avec le temps. Khalīl rapporte que l'on a vérifié ce minimum en Égypte vers l'an 748 de l'hégire : un peu plus de six ardabb et demi. Trois siècles plus tard, al-Ujhūrī n'en trouve qu'un peu plus de quatre : l'ardabb avait grandi (al-ʿAdawī). La mesure sûre reste celle des deux mains."
    ],
    divergences: [],
    exemple: "Souleymane récolte du blé dans son champ. Une fois le grain nettoyé, il le mesure : trois cent dix sâʿ. Il a dépassé trois cents. Il donne la zakât sur les trois cent dix, et non sur les dix de trop.",
    erreurs_frequentes: [
      "Croire que la zakât ne porte que sur ce qui dépasse cinq wasq.",
      "Additionner les parts de deux propriétaires pour atteindre le minimum."
    ],
    termes: [
      { ar: "وَسْق", translit: "wasq", def: "Mesure de volume : soixante sâʿ. Cinq wasq font le minimum des récoltes." },
      { ar: "صَاع", translit: "sâʿ", def: "Mesure de capacité (quatre mudd), dont le Prophète se servait pour son ghousl." },
      { ar: "مُدّ", translit: "moudd", def: "Mesure de volume : ce que contiennent deux mains réunies, de taille moyenne, ni fermées ni étalées." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Combien de sâʿ font cinq wasq ?", choix: ["Soixante", "Cent", "Trois cents", "Mille deux cents"], bonne: 2, explication: "Cinq fois soixante : « فَالنِّصَابُ كَيْلًا ثَلَاثُمِائَةِ صَاعٍ » (al-Dardīr)." },
      { q: "Une récolte dépasse un peu cinq wasq. Sur quoi porte la zakât ?", choix: ["Sur toute la récolte", "Sur le surplus seulement", "Sur cinq wasq seulement", "Sur rien, avant dix wasq"], bonne: 0, explication: "« مَا زَادَ عَلَى الْخَمْسَةِ أَوْسُقٍ تَتَعَلَّقُ بِهِ الزَّكَاةُ، وَإِنْ قَلَّ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : ton frère et toi partagez huit wasq de blé, à moitié. Que devez-vous ?", choix: ["Une part sur huit wasq", "Une part sur cinq wasq", "Ton frère paie seul", "Rien, chacun a moins de cinq wasq"], bonne: 3, explication: "« ثَمَانِيَةُ أَوْسُقٍ وَقُسِمَتْ بَيْنَ الشَّرِيكَيْنِ فَلَا زَكَاةَ فِيهَا » (al-Dasūqī)." },
      { q: "Qu'est-ce qu'un moudd ?", choix: ["Un sac de grain", "Le contenu de deux mains réunies", "Le contenu d'une main fermée", "Soixante sâʿ"], bonne: 1, explication: "« وَالْمُدُّ مِلْءُ الْيَدَيْنِ الْمُتَوَسِّطَتَيْنِ لَا مَقْبُوضَتَيْنِ وَلَا مَبْسُوطَتَيْنِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "278" },
    alertes: [
      "Aucun des textes lus ne donne d'équivalent en kilogrammes ou en litres. La fiche s'en tient à leurs mesures.",
      "Texte : Mawāhib (569/828) porte « بِمُدٍّ مُعَبَّرٍ » ; lire « مُعَيَّرٍ », « étalonné », comme al-Kharashī (91/521) et at-Tawḍīḥ (14442/821) (n° 1583).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 447 (Shamela 21604, page 446) ; témoins : al-Kharashī et al-ʿAdawī (91/521–522) ; al-Mawwāq (21611/842–843) ; ʿUlaysh (21614/549) ; at-Tawḍīḥ (14442/820–821) ; Ibn ʿArafa (16968/477)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-02",
    kitab: "zak", bab: "01", fasl: "02", ordre: 2,
    titre: "Même si la terre est soumise à un impôt foncier",
    titre_ar: "وَإِنْ بِأَرْضٍ خَرَاجِيَّةٍ",
    objectif: "Savoir si l'impôt sur la terre dispense de la zakât, et qui la paie quand la terre est louée.",
    matn: "وَإِنْ بِأَرْضٍ خَرَاجِيَّةٍ",
    regle_pratique: "L'impôt foncier payé sur une terre ne dispense pas de la zakât de la récolte. C'est celui qui cultive qui la doit, que la terre soit à lui ou qu'il la loue.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Autrefois, certaines terres conquises restaient à leurs habitants, contre une somme versée chaque année au trésor : le خَرَاج (kharâj). Le cultivateur pouvait se dire : « j'ai déjà payé pour cette terre ». Khalīl répond non : il doit aussi la zakât. Pourquoi ? Parce que le kharâj est un loyer (Ibn Yūnus). Un loyer paie l'usage de la terre ; la zakât porte sur ce qui en sort. Ce sont deux choses différentes. La Mudawwana en tire une règle simple pour toute location : le locataire qui sème et récolte doit la zakât de sa récolte. Le propriétaire de la terre ne la doit pas à sa place.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (dans Mawāhib)", avis: "Celui qui loue une terre et la sème doit la zakât de ce qu'elle produit ; le kharâj n'enlève rien à cette zakât.", statut: "non_precise" },
      { auteur: "L'école hanafite (par al-Dasūqī)", avis: "Pas de zakât sur la récolte d'une terre soumise au kharâj. C'est l'avis que Khalīl écarte par son « même si ».", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَالْخَرَاجُ الَّذِي عَلَى الْأَرْضِ لَا يُضَيِّعُ زَكَاةَ مَا خَرَجَ مِنْهَا مِنْ الزَّرْعِ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Il y a deux sortes de kharâj, dit al-Qarāfī. L'un est attaché à la terre conquise et demeure même si l'habitant devient musulman. L'autre vient d'un accord de paix et cesse avec sa conversion (dans Mawāhib).",
      "Une terre prêtée à un enfant : la zakât est due sur sa récolte (adh-Dhakhīra, dans Mawāhib)."
    ],
    divergences: [],
    exemple: "Moustapha loue un champ pour y semer de l'orge. Il paie son loyer, puis récolte plus de cinq wasq. Il doit la zakât sur toute sa récolte. Le propriétaire du champ, lui, a reçu un loyer : il ne doit rien sur cette orge.",
    erreurs_frequentes: [
      "Retirer la zakât parce que l'on a déjà payé une somme sur la terre.",
      "Croire que le propriétaire de la terre louée doit la zakât de la récolte."
    ],
    termes: [
      { ar: "خَرَاج", translit: "kharâj", def: "Somme due chaque année au trésor pour certaines terres, comme un loyer." }
    ],
    quiz: [
      { q: "Le kharâj dispense-t-il de la zakât de la récolte ?", choix: ["Non", "Oui, en entier", "Oui, pour moitié", "Oui, si la terre est petite"], bonne: 0, explication: "« وَلَا يَضَعُ الْخَرَاجُ الَّذِي عَلَى الْأَرْضِ زَكَاةَ مَا خَرَجَ مِنْهَا » (al-Mudawwana, dans Mawāhib)." },
      { q: "Pourquoi ?", choix: ["Il est trop faible", "Il est payé trop tard", "Il est versé aux pauvres", "Il est comme un loyer de la terre"], bonne: 3, explication: "« لِأَنَّ الْخَرَاجَ كِرَاءٌ » (Ibn Yūnus, par al-Dasūqī)." },
      { q: "Mise en situation : tu loues un champ et tu y récoltes huit wasq de blé. Qui doit la zakât ?", choix: ["Le propriétaire du champ", "Toi, qui l'as cultivé", "Vous deux, à moitié", "Personne"], bonne: 1, explication: "« فَزَكَاةُ مَا أَخْرَجَتْ الْأَرْضُ عَلَى الْمُكْتَرِي » (al-Mudawwana, dans Mawāhib)." },
      { q: "Quelle école Khalīl contredit-il ici ?", choix: ["L'école shafiite", "L'école hanbalite", "L'école hanafite", "Aucune"], bonne: 2, explication: "« عَلَى الْحَنَفِيَّةِ الْقَائِلِينَ لَا زَكَاةَ فِي زَرْعِ الْأَرْضِ الْخَرَاجِيَّةِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "278-279" },
    alertes: [
      "Les textes parlent du kharâj, un régime ancien. Ils ne disent rien des impôts d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 447 (Shamela 21604, page 446) ; témoins : al-Kharashī (91/521) ; al-Mawwāq (21611/843–844) ; ʿUlaysh (21614/549)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-03",
    kitab: "zak", bab: "01", fasl: "02", ordre: 3,
    titre: "Le poids de ce minimum : mille six cents ratl",
    titre_ar: "أَلْفٌ وَسِتُّمِائَةِ رِطْلٍ مِائَةٌ وَثَمَانِيَةٌ وَعِشْرُونَ دِرْهَمًا مَكِّيًّا",
    objectif: "Comprendre pourquoi les livres donnent aussi ce minimum en poids, et comment s'en servir.",
    matn: "أَلْفٌ وَسِتُّمِائَةِ رِطْلٍ مِائَةٌ وَثَمَانِيَةٌ وَعِشْرُونَ دِرْهَمًا مَكِّيًّا",
    regle_pratique: "En poids, cinq wasq valent mille six cents ratl de Bagdad. Ce poids est celui de l'orge moyenne : il sert à fabriquer la bonne mesure, et c'est ensuite avec cette mesure que l'on compte toutes les récoltes.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Les récipients changent d'une ville à l'autre et d'un siècle à l'autre. Un poids se transmet mieux. Khalīl donne donc le minimum en رِطْل (ratl), une unité de Bagdad : mille six cents. Un ratl pèse cent vingt-huit dirhams de La Mecque. Une question se pose aussitôt. Un sac de blé et un sac d'orge n'ont pas le même poids. Faudrait-il un minimum différent pour chaque grain ? Non. On pèse une seule fois de l'orge moyenne, on voit quel volume elle occupe, et l'on en fait une mesure. Cette mesure sert ensuite pour le blé, les fèves ou les dattes, quel que soit leur poids (al-Dasūqī, ʿUlaysh). Le poids n'est donc qu'un moyen de retrouver le volume.",
    aqwal: [
      { auteur: "Avis retenu par Khalīl (dans Mawāhib)", avis: "Le ratl pèse cent vingt-huit dirhams.", statut: "non_precise" },
      { auteur: "An-Nawawī (dans Mawāhib)", avis: "Il pèse cent vingt-huit dirhams et quatre septièmes.", statut: "qawl" },
      { auteur: "Avis rapporté sans attribution (dans Mawāhib)", avis: "Il pèse cent trente dirhams.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَيُوزَنُ الْقَدْرُ الْمَذْكُورُ مِنْ الشَّعِيرِ وَيُكَالُ وَيُجْعَلُ مِقْدَارُ الْكَيْلِ ضَابِطًا فَيُعَوَّلُ عَلَيْهِ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Le compte tombe juste. Un sâʿ vaut cinq ratl et un tiers ; trois cents sâʿ font mille six cents ratl (at-Tawḍīḥ).",
      "Sanad tient ce chiffre pour approché : s'il manque un tout petit peu, la zakât est due quand même (al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Dans un village, on veut savoir ce que valent cinq wasq avec les seaux du pays. On pèse de l'orge moyenne selon la valeur du ratl, on la verse dans les seaux, et l'on compte les seaux. Ce nombre servira pour toutes les récoltes du village.",
    erreurs_frequentes: [
      "Peser chaque récolte et la comparer à mille six cents ratl, sans tenir compte du volume.",
      "Prendre le ratl d'un autre pays : il s'agit de celui de Bagdad."
    ],
    termes: [
      { ar: "رِطْل", translit: "ratl", def: "Unité de poids ; celui de Bagdad vaut cent vingt-huit dirhams. On dit aussi « ritl »." },
      { ar: "وَسْق", translit: "wasq", def: "Mesure de volume : soixante sâʿ. Cinq wasq font le minimum des récoltes." },
      { ar: "صَاع", translit: "sâʿ", def: "Mesure de capacité (quatre mudd), dont le Prophète se servait pour son ghousl." }
    ],
    quiz: [
      { q: "Combien de ratl font cinq wasq ?", choix: ["Trois cents", "Cent vingt-huit", "Mille deux cents", "Mille six cents"], bonne: 3, explication: "« وَوَزْنًا (أَلْفٌ وَسِتُّمِائَةِ رِطْلٍ) بَغْدَادِيٍّ » (al-Dardīr)." },
      { q: "Quel grain sert à régler la mesure ?", choix: ["Le riz", "L'orge moyenne", "Le blé dur", "La lentille"], bonne: 1, explication: "« فَيُوزَنُ الْقَدْرُ الْمَذْكُورُ مِنْ الشَّعِيرِ وَيُكَالُ » (al-Dasūqī)." },
      { q: "Mise en situation : ta récolte de fèves est plus lourde que l'orge, pour le même volume. Que compares-tu au minimum ?", choix: ["Son poids", "Son prix", "Son volume", "Le nombre de sacs du voisin"], bonne: 2, explication: "« مِكْيَالُهَا مُدًّا تُكَالُ بِهِ سَائِرُ الْحُبُوبِ وَالثِّمَارِ » (ʿUlaysh)." },
      { q: "Pourquoi donner un poids, alors que l'on mesure un volume ?", choix: ["Pour retrouver la bonne mesure", "Pour fixer le prix du grain", "Pour payer le collecteur", "Pour comparer les pays"], bonne: 0, explication: "« ضَبَطَ الْمُؤَلِّفُ النِّصَابَ بِالْوَزْنِ » (al-Kharashī), car les récipients varient." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "279" },
    alertes: [
      "Le « ص » de Mawāhib en fait deux segments, et ne porte pas « مَكِّيًّا », que l'on trouve chez al-Dardīr.",
      "Aucun des textes lus ne convertit le ratl en kilogrammes.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 447 (Shamela 21604, page 446) ; témoins : al-Kharashī et al-ʿAdawī (91/521) ; al-Mawwāq (21611/844) ; ʿUlaysh (21614/549–550) ; at-Tawḍīḥ (14442/820–821)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-04",
    kitab: "zak", bab: "01", fasl: "02", ordre: 4,
    titre: "Le dirham de cette mesure se pèse en grains d'orge",
    titre_ar: "كُلٌّ خَمْسُونَ وَخُمُسَا حَبَّةٍ مِنْ مُطْلَقِ الشَّعِيرِ",
    objectif: "Savoir sur quoi reposent toutes ces mesures : le poids d'un grain d'orge.",
    matn: "كُلٌّ خَمْسُونَ وَخُمُسَا حَبَّةٍ مِنْ مُطْلَقِ الشَّعِيرِ",
    regle_pratique: "Le dirham qui sert à ces mesures pèse cinquante grains d'orge et deux cinquièmes de grain ; on prend des grains moyens, ni maigres ni bien pleins.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le ratl dépend du dirham. Et le dirham ? Il faut bien s'arrêter à quelque chose que chacun peut trouver partout : un grain d'orge. Ce dirham, que l'on appelle دِرْهَمُ الْكَيْلِ (dirhamou l-kayl), pèse cinquante grains et deux cinquièmes. Certains auteurs, comme Ibn Shās et Ibn al-Ḥājib, donnent plus de cinquante-sept grains. Al-Ḥaṭṭāb les écarte : ce chiffre vient d'Ibn Ḥazm, et contredit l'accord des savants. On peut vérifier. Tous disent que le dirham pèse sept dixièmes du dinar. Le dinar pèse soixante-douze grains. Sept dixièmes de soixante-douze font cinquante et deux cinquièmes. Pourquoi l'orge et non le blé ? Parce que le grain de blé, pris un par un, est plus léger (Zarrūq).",
    aqwal: [
      { auteur: "Ibn al-Qaṭṭān et la plupart (dans at-Tawḍīḥ)", avis: "Le dinar pèse soixante-douze grains d'orge, et le dirham cinquante et deux cinquièmes.", statut: "rajih" },
      { auteur: "Ibn Ḥazm, suivi par Ibn Shās, al-Qarāfī et Ibn al-Ḥājib (dans Mawāhib)", avis: "Le dinar pèse quatre-vingt-deux grains et trois dixièmes, et le dirham cinquante-sept et un peu plus de six dixièmes.", statut: "shadh" }
    ],
    muatamad: "Confirmé : « كُلُّ دِرْهَمٍ مِنْهَا (خَمْسُونَ وَخُمُسَا حَبَّةٍ مِنْ مُطْلَقِ) أَيْ مُتَوَسِّطِ (الشَّعِيرِ) » (al-Dardīr).",
    tarjih_hattab: "Il tranche pour cinquante grains et deux cinquièmes : « هَذَا هُوَ الصَّحِيحُ الْمُعْتَمَدُ ».",
    tanbihat: [
      "Khalīl écrit « de l'orge en général ». Les commentateurs corrigent : il veut dire « de l'orge moyenne » (al-Dasūqī, al-Kharashī).",
      "At-Tawḍīḥ précise la façon de faire : un grain non décortiqué, dont on a coupé la pointe qui dépasse."
    ],
    divergences: [],
    exemple: "Un professeur veut montrer à ses élèves ce que pèse ce dirham. Il choisit de l'orge moyenne, coupe les pointes, compte cinquante grains et ajoute deux cinquièmes d'un grain. Il pose le tout sur une petite balance.",
    erreurs_frequentes: [
      "Confondre ce dirham de poids avec une pièce de monnaie d'aujourd'hui.",
      "Peser des grains de blé : le compte serait faux."
    ],
    termes: [
      { ar: "دِرْهَمُ الْكَيْلِ", translit: "dirhamou l-kayl", def: "Le dirham qui sert à régler les mesures : cinquante grains d'orge moyens et deux cinquièmes." },
      { ar: "رِطْل", translit: "ratl", def: "Unité de poids ; celui de Bagdad vaut cent vingt-huit dirhams. On dit aussi « ritl »." }
    ],
    quiz: [
      { q: "Combien de grains d'orge pèse ce dirham ?", choix: ["Soixante-douze", "Cinquante et deux cinquièmes", "Cent vingt-huit", "Cinquante-sept"], bonne: 1, explication: "« هَذَا هُوَ الصَّحِيحُ الْمُعْتَمَدُ » (al-Ḥaṭṭāb), sur les cinquante grains et deux cinquièmes." },
      { q: "Quels grains choisit-on ?", choix: ["Les plus gros", "Les plus secs", "Des grains moyens", "Des grains décortiqués"], bonne: 2, explication: "« مِنْ مُطْلَقِ) أَيْ مُتَوَسِّطِ (الشَّعِيرِ » (al-Dardīr)." },
      { q: "Quel rapport y a-t-il entre le dirham et le dinar ?", choix: ["Le dirham pèse sept dixièmes du dinar", "Le dirham pèse le double du dinar", "Ils pèsent autant", "Le dirham pèse un dixième du dinar"], bonne: 0, explication: "« لِأَنَّ الدِّرْهَمَ سَبْعَةُ أَعْشَارِ الدِّينَارِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu lis dans un livre que ce dirham pèse plus de cinquante-sept grains. Que penses-tu de ce chiffre, d'après al-Ḥaṭṭāb ?", choix: ["C'est l'avis de tous", "C'est l'avis de Mālik", "C'est une autre façon de dire cinquante", "C'est un avis isolé, à écarter"], bonne: 3, explication: "« بَلْ خَالَفَ الْإِجْمَاعَ » (Ibn ʿAbd al-Salām, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "279" },
    alertes: [
      "Le « ص » de Mawāhib en fait deux segments et vocalise « وَخُمْسَا » ; le sens est le même.",
      "Zarrūq rapporte d'Ibn Ghāzī que le dinar pèse quatre-vingt-seize grains de blé, et dit ne pas savoir d'où il le tient (dans Mawāhib).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 447 (Shamela 21604, page 446) ; témoins : al-Kharashī et al-ʿAdawī (91/521) ; al-Mawwāq (21611/843–845) ; ʿUlaysh (21614/549–550) ; at-Tawḍīḥ (14442/820–821)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-05",
    kitab: "zak", bab: "01", fasl: "02", ordre: 5,
    titre: "Elle porte seulement sur certains grains, les dattes et les raisins secs",
    titre_ar: "مِنْ حَبٍّ وَتَمْرٍ فَقَطْ",
    objectif: "Savoir quelles récoltes sont soumises à la zakât, et lesquelles ne le sont pas.",
    matn: "مِنْ حَبٍّ وَتَمْرٍ فَقَطْ",
    regle_pratique: "La zakât porte sur vingt récoltes seulement : sept céréales, sept légumes secs, quatre graines ou fruits à huile, les dattes et les raisins secs. Les autres fruits, les légumes, les noix, les épices et le miel n'y sont pas soumis.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Rien n'est dû sur les récoltes qui ne sont pas dans cette liste, sauf si l'on en fait commerce : c'est alors la zakât des marchandises (al-Dasūqī)."
    },
    explication: "Khalīl dit « de grains et de dattes, seulement ». Al-Dardīr compte vingt espèces. Sept céréales : le blé, l'orge, le soult (une orge sans enveloppe), l'ʿalas (un grain proche du blé), le riz, le sorgho et le millet. Sept légumes secs, les قَطَانِيّ (qatânî) : pois chiches, fèves, doliques, lentilles, lupin, gesses et pois. Quatre produits à huile : olives, sésame, carthame et graine de radis rouge. Enfin les dattes, et le زَبِيب (zabîb), les raisins secs, qu'al-Ḥaṭṭāb range avec elles. Qu'ont-elles en commun ? Elles nourrissent et se conservent. On vit de blé, de lentilles ou de dattes toute l'année ; on ne vit pas de grenades ou de cumin. Et la figue sèche ? La question a divisé l'école. L'avis suivi est non.",
    aqwal: [
      { auteur: "Mālik (an-Nawādir, dans Mawāhib)", avis: "Pas de zakât sur les fruits, frais ou secs, ni sur les légumes.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb (dans at-Tawḍīḥ)", avis: "La figue est soumise à la zakât. At-Tawḍīḥ l'appelle « le plus proche », tout en disant que le mashhûr est l'inverse.", statut: "qawl" },
      { auteur: "Ibn Wahb (dans at-Tawḍīḥ)", avis: "Pas de zakât sur les olives, ni sur ce qui donne de l'huile.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَهَذِهِ عِشْرُونَ هِيَ الَّتِي تَجِبُ فِيهَا الزَّكَاةُ (فَقَطْ) فَلَا تَجِبُ فِي جَوْزٍ وَلَوْزٍ وَكَتَّانٍ وَغَيْرِ ذَلِكَ » (al-Dardīr) ; pour la figue : « فَلَا تَجِبُ فِي التِّينِ عَلَى الْمُعْتَمَدِ » (al-Kharashī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb donne une longue liste de ce qui n'est pas soumis : grenades, figues, noix, amandes, pistaches, fenugrec, coton, safran, canne à sucre, miel, vinaigre, et les épices comme le poivre, la coriandre, l'anis ou le cumin.",
      "Al-Bisāṭī pensait que personne n'avait parlé des épices. Al-Ḥaṭṭāb le corrige : la Mudawwana, an-Nawādir et adh-Dhakhīra disent qu'elles n'ont pas de zakât.",
      "Ce que l'on cueille dans les montagnes, sur des arbres qui n'appartiennent à personne, n'est pas soumis à la zakât (Mālik, dans Mawāhib)."
    ],
    divergences: [
      "Le miel : pas de zakât ; Ibn Wahb la rend obligatoire (al-Mawwāq, d'après Ibn ʿArafa).",
      "Les noix et les fruits en général : pas de zakât ; Ibn al-Mājishūn la rend obligatoire sur les fruits des arbres (at-Tawḍīḥ).",
      "Le carthame et la graine de radis : soumis à la zakât (al-Dardīr ; mashhûr selon al-Ḥaṭṭāb) ; Ibn Wahb rapporte de Mālik qu'il n'y en a pas sur le carthame (Mawāhib)."
    ],
    exemple: "Naïma a un verger et un champ. Elle récolte des amandes, des grenades, des tomates et des lentilles. Seules les lentilles sont soumises à la zakât, si elles atteignent cinq wasq.",
    erreurs_frequentes: [
      "Donner la zakât des récoltes sur des légumes frais ou des fruits, comme si elle était obligatoire.",
      "Oublier les légumes secs et les olives, qui y sont soumis."
    ],
    termes: [
      { ar: "قَطَانِيّ", translit: "qatânî", def: "Les sept légumes secs soumis à la zakât : pois chiches, fèves, doliques, lentilles, lupin, gesses et pois." },
      { ar: "زَبِيب", translit: "zabîb", def: "Les raisins secs." }
    ],
    quiz: [
      { q: "Laquelle de ces récoltes est soumise à la zakât ?", choix: ["Les lentilles", "Les grenades", "Le cumin", "Les amandes"], bonne: 0, explication: "Les lentilles sont parmi « الْقَطَانِيُّ السَّبْعَةُ » (al-Dardīr)." },
      { q: "Combien d'espèces al-Dardīr compte-t-il ?", choix: ["Quatre", "Vingt", "Sept", "Quarante"], bonne: 1, explication: "« فَهَذِهِ عِشْرُونَ هِيَ الَّتِي تَجِبُ فِيهَا الزَّكَاةُ » (al-Dardīr)." },
      { q: "Mise en situation : tu récoltes beaucoup de figues, que tu fais sécher pour ta famille. Quel est l'avis suivi dans l'école ?", choix: ["Un dixième est dû", "Un vingtième est dû", "Un cinquième est dû", "Rien n'est dû"], bonne: 3, explication: "« فَلَا تَجِبُ فِي التِّينِ عَلَى الْمُعْتَمَدِ » (al-Kharashī)." },
      { q: "Qu'ont en commun les grains soumis à la zakât ?", choix: ["Ils sont chers", "Ils poussent sans eau", "Ils nourrissent et se conservent", "Ils viennent d'Arabie"], bonne: 2, explication: "« أَنْ يَكُونَ مُقْتَاتًا مُدَّخَرًا لِلْعَيْشِ غَالِبًا » (ash-Shāmil, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "279-280" },
    alertes: [
      "« فَقَطْ », « seulement », est pris chez al-Dardīr ; le « ص » de Mawāhib s'arrête à « وَتَمْرٍ ».",
      "Plusieurs noms de plantes n'ont pas de traduction sûre : « اللُّوبِيَا » (doliques), « الْجُلُبَّانُ » (gesses), « الْبَسِيلَةُ » (pois), « الذُّرَةُ » (sorgho).",
      "Texte : al-Kharashī (91/522) cite la graine de radis parmi les espèces soumises, puis parmi celles qui ne le sont pas ; al-ʿAdawī explique : la première est celle du radis rouge, la seconde celle du blanc (n° 1584).",
      "Texte : Mawāhib (569/829), sur les fruits des montagnes, porte « مَا لَا مَالِكَ » ; lecture proposée : « مِمَّا لَا مَالِكَ لَهُ », « qui n'ont pas de propriétaire » (n° 1585).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 447 (Shamela 21604, page 446) ; témoins : al-Kharashī et al-ʿAdawī (91/522) ; al-Mawwāq (21611/845) ; ʿUlaysh (21614/550) ; at-Tawḍīḥ (14442/817–820) ; Ibn ʿArafa (16968/476–477)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-05b",
    kitab: "zak", bab: "01", fasl: "02", ordre: 5,
    titre: "On compte la récolte nettoyée, et telle qu'elle serait une fois sèche",
    titre_ar: "مُنَقًّى مُقَدَّرَ الْجَفَافِ وَإِنْ لَمْ يَجِفَّ",
    objectif: "Savoir dans quel état mesurer la récolte pour la comparer au minimum.",
    matn: "مُنَقًّى مُقَدَّرَ الْجَفَافِ وَإِنْ لَمْ يَجِفَّ",
    regle_pratique: "On compare au minimum la récolte nettoyée de sa paille et de l'enveloppe que l'on jette, et ramenée à ce qu'elle serait une fois sèche, même pour les fruits qui ne sèchent jamais vraiment.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Si la récolte, une fois sèche, n'atteindrait pas cinq wasq, rien n'est dû, même si elle les dépasse fraîche (al-Mudawwana, dans Mawāhib)."
    },
    explication: "Une récolte prend de la place à cause de la paille et de l'eau. On retire les deux. La paille d'abord, avec l'enveloppe que l'on ne garde pas en réserve, comme la gousse des fèves. L'enveloppe que l'on garde avec le grain, elle, reste comptée. L'eau ensuite. Si tu laisses sécher la récolte, rien à calculer : tu mesures après. Mais si tu la manges ou la vends fraîche, il faut estimer. On demande aux gens du métier : combien perd-elle en séchant ? Un tiers ? On compte les deux tiers qui restent. Et le raisin ou les dattes qui, dans certains pays, ne sèchent pas ? On estime quand même, comme si c'était possible (Mālik).",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "On estime le raisin et les dattes qui ne sèchent pas, comme s'ils le pouvaient ; s'ils atteignent cinq wasq, la zakât est due.", statut: "non_precise" },
      { auteur: "ʿAbd al-Malik (par Ibn ʿArafa)", avis: "Pour ceux-là, on mesure les fruits tels qu'ils sont. Ibn ʿArafa juge l'estimation à sec plus juste.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَيُقَالُ مَا يَنْقُصُ هَذَا إذَا جَفَّ » et « فَإِنْ قِيلَ ثُلُثُهُ اُعْتُبِرَ الْبَاقِي » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Combien perd le raisin ? Ibn ʿArafa donne l'exemple de Tunis : trente-six quintaux de raisin frais en font douze une fois secs, soit cinq wasq (al-Mawwāq)."
    ],
    divergences: [
      "Les olives : on les mesure aussi une fois sèches (as-Sulaymāniyya, Ibn ʿAbd al-Barr) ; al-Mawwāq relève qu'al-Lakhmī rapporte autre chose de l'école."
    ],
    exemple: "Hatem cueille quatre cents sâʿ de dattes fraîches pour les vendre aussitôt. Un connaisseur estime qu'elles perdraient la moitié en séchant : deux cents sâʿ. C'est moins que trois cents. Hatem ne doit rien.",
    erreurs_frequentes: [
      "Comparer au minimum la récolte fraîche, avec son eau.",
      "Compter la paille et les gousses dans la récolte."
    ],
    termes: [
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." },
      { ar: "زَبِيب", translit: "zabîb", def: "Les raisins secs." }
    ],
    quiz: [
      { q: "Que retire-t-on avant de mesurer les fèves ?", choix: ["Rien", "La petite peau de la graine", "Les graines trop petites", "La gousse"], bonne: 3, explication: "« كَقِشْرِ الْفُولِ الْأَعْلَى » (al-Dardīr) : l'enveloppe du dessus." },
      { q: "Mise en situation : tu vends quatre cent cinquante sâʿ de raisin frais. Séché, il perdrait un tiers. Quelle quantité compares-tu au minimum ?", choix: ["Quatre cent cinquante", "Cent cinquante", "Trois cents", "Six cents"], bonne: 2, explication: "On compte les deux tiers : « فَإِنْ قِيلَ ثُلُثُهُ اُعْتُبِرَ الْبَاقِي » (al-Dardīr). Trois cents sâʿ : la zakât est due." },
      { q: "Le raisin de ta région ne sèche jamais. Que fait-on ?", choix: ["Il n'a pas de zakât", "On estime comme s'il séchait", "On attend un an", "On le mesure en grappes"], bonne: 1, explication: "« فَلْيُخْرَصْ أَنْ لَوْ كَانَ فِيهِ مُمْكِنًا » (Mālik, par al-Kharashī)." },
      { q: "Tu laisses sécher toute ta récolte de dattes. Quand la mesures-tu ?", choix: ["Une fois sèche", "Le jour de la cueillette", "Avant la cueillette", "Un an après"], bonne: 0, explication: "« فَإِنَّمَا يُزَكَّى بَعْدَ يُبْسِهِ وَجَفَافِهِ مِنْ غَيْرِ تَقْدِيرٍ » (al-ʿAdawī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "279-281" },
    alertes: [
      "Segment absent du « ص » de Mawāhib : la fiche suit al-Dardīr ; al-Ḥaṭṭāb cite la Mudawwana sur ce sujet au segment suivant (p. 281).",
      "Le matn imprimé par ʿUlaysh (21614/550) porte « الْجَفَافِ مَا، وَإِنْ لَمْ يَجِفَّ » ; le mot « مَا » est de trop (n° 1571).",
      "La perte de moitié, dans l'exemple, est un chiffre de notre part.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 447–448 (Shamela 21604, pages 446–447) ; témoins : al-Kharashī et al-ʿAdawī (91/522) ; al-Mawwāq (21611/843, 845–846) ; ʿUlaysh (21614/550) ; at-Tawḍīḥ (14442/820, 823) ; Ibn ʿArafa (16968/477–478)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-06",
    kitab: "zak", bab: "01", fasl: "02", ordre: 6,
    titre: "On donne la part en grain, ou en huile pour ce qui produit de l'huile",
    titre_ar: "نِصْفُ عُشْرِهِ كَزَيْتِ مَا لَهُ زَيْتٌ",
    objectif: "Savoir sous quelle forme donner la zakât d'une récolte, en particulier celle des olives.",
    matn: "نِصْفُ عُشْرِهِ كَزَيْتِ مَا لَهُ زَيْتٌ",
    regle_pratique: "On donne une part de la récolte elle-même, en grain ou en fruits secs. Pour les olives, on donne une part de l'huile, et non des olives.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Donner des olives, ou leur prix, au lieu de l'huile ne suffit pas, si l'on peut savoir combien d'huile elles donnent (al-Dasūqī)."
    },
    explication: "La part est ici d'un vingtième : c'est celle du champ que l'on arrose avec un appareil. Sinon, c'est un dixième (fiche suivante sur l'arrosage). Que donne-t-on ? Du blé pour le blé, des dattes sèches pour les dattes. Pour ce qui produit de l'huile, on donne de l'huile. Attention à ne pas confondre deux choses. Le minimum se mesure en olives : il faut cinq wasq d'olives, quelle que soit la quantité d'huile. Le paiement, lui, se fait en huile. Pour le sésame, le carthame et la graine de radis, on est plus souple : on peut donner des graines. Tu as vendu tes olives ? Tu dois quand même de l'huile. Tu demandes à l'acheteur combien il en a tiré, si tu as confiance en lui ; sinon, à des connaisseurs.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (dans at-Tawḍīḥ et Mawāhib)", avis: "On donne de l'huile, même quand on a vendu les olives.", statut: "mashhur" },
      { auteur: "Avis rapporté par le cadi Abū Muḥammad (dans Mawāhib)", avis: "Celui qui a vendu ses olives donne une part du prix. C'est aussi ce que dit ar-Risāla ; al-Kharashī le juge faible.", statut: "qawl" },
      { auteur: "Ibn ʿAbd al-Ḥakam et Ibn Maslama (par Ibn ʿArafa)", avis: "On donne des olives. Al-Lakhmī les approuve.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنْ أُخْرِجَ مِنْ حَبِّهِ أَجْزَأَ فِي غَيْرِ الزَّيْتُونِ وَأَمَّا هُوَ فَلَا بُدَّ مِنْ الْإِخْرَاجِ مِنْ زَيْتِهِ إنْ كَانَ لَهُ زَيْتٌ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On ne peut vraiment pas savoir combien d'huile les olives auraient donné ? On donne une part de leur prix si on les a vendues, ou de leur valeur si on les a mangées ou offertes (al-Dasūqī, ʿUlaysh).",
      "Des gens vendent leur sésame en graines, sans le presser. Mālik espère que donner des graines suffit (al-Mudawwana, dans Mawāhib)."
    ],
    divergences: [],
    exemple: "Mounir récolte six cents sâʿ d'olives, arrosées à la pompe. Il a dépassé trois cents. Le pressoir lui rend deux cents litres d'huile. Il en donne dix, un vingtième.",
    erreurs_frequentes: [
      "Donner des olives en croyant que cela suffit.",
      "Chercher cinq wasq d'huile : on compte les olives, et non l'huile."
    ],
    termes: [
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." },
      { ar: "وَسْق", translit: "wasq", def: "Mesure de volume : soixante sâʿ. Cinq wasq font le minimum des récoltes." }
    ],
    quiz: [
      { q: "Que donne-t-on pour la zakât des olives ?", choix: ["Des olives", "Du blé", "De l'huile", "Du bois d'olivier"], bonne: 2, explication: "« فَلَا بُدَّ مِنْ الْإِخْرَاجِ مِنْ زَيْتِهِ » (al-Dardīr)." },
      { q: "Pour savoir si le minimum est atteint, que mesure-t-on ?", choix: ["L'huile", "Le prix de l'huile", "Le nombre d'arbres", "Les olives"], bonne: 3, explication: "« وَلَا يُشْتَرَطُ فِي الزَّيْتِ بُلُوغُهُ نِصَابًا » (at-Tawḍīḥ, dans Mawāhib)." },
      { q: "Mise en situation : tu as vendu toutes tes olives à un pressoir en qui tu as confiance. Comment connais-tu ta part ?", choix: ["Tu demandes au pressoir combien d'huile il en a tiré", "Tu donnes un vingtième du prix", "Tu rachètes des olives", "Tu ne dois plus rien"], bonne: 0, explication: "« سَأَلَ الْمُشْتَرِيَ عَمَّا خَرَجَ مِنْهُ إنْ كَانَ يَوْثُقُ بِهِ وَإِلَّا سَأَلَ أَهْلَ الْمَعْرِفَةِ » (at-Tawḍīḥ, dans Mawāhib)." },
      { q: "Tu récoltes du sésame. Peux-tu donner des graines ?", choix: ["Non, jamais", "Oui, cela compte", "Oui, mais en double", "Non, sauf si elles sont vieilles"], bonne: 1, explication: "« أَجْزَأَ فِي غَيْرِ الزَّيْتُونِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "280-281" },
    alertes: [
      "Les quantités de l'exemple sont de notre part.",
      "Texte : Mawāhib (569/831), citant Ibn al-Ḥājib, porte « وَمَا لَا زَيْتَ مِثْلُ مَا لَزِمَهُ زَيْتًا » ; lire « وَمَا لَهُ زَيْتٌ », « et pour ce qui donne de l'huile », comme at-Tawḍīḥ (14442/835) ; la négation renversait le sens (n° 1586).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 448 (Shamela 21604, page 447) ; témoins : al-Kharashī et al-ʿAdawī (91/522–523) ; ʿUlaysh (21614/550–551) ; at-Tawḍīḥ (14442/834–835) ; Ibn ʿArafa (16968/484)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-06b",
    kitab: "zak", bab: "01", fasl: "02", ordre: 6,
    titre: "On donne une part du prix pour les olives sans huile, les fruits qui ne sèchent pas et les fèves vertes",
    titre_ar: "وَثَمَنِ غَيْرِ ذِي الزَّيْتِ وَمَا لَا يَجِفُّ وَفُولٍ أَخْضَرَ",
    objectif: "Connaître les cas où l'on donne de l'argent au lieu d'une part de la récolte.",
    matn: "وَثَمَنِ غَيْرِ ذِي الزَّيْتِ وَمَا لَا يَجِفُّ وَفُولٍ أَخْضَرَ",
    regle_pratique: "On donne une part du prix, et non de la récolte, pour les olives qui ne donnent pas d'huile et pour le raisin et les dattes qui ne sèchent pas. Pour les fèves et les pois chiches consommés verts, on choisit : une part du prix, ou des grains secs.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Donner des raisins secs ou des dattes sèches pour des fruits qui ne sèchent pas ne suffit pas (al-Dasūqī, ʿUlaysh)."
    },
    explication: "On voudrait donner des raisins secs, mais ce raisin ne sèche pas. On voudrait donner de l'huile, mais ces olives n'en ont pas. Alors on vend, et l'on donne une part du prix. Les anciens citaient les olives, le raisin et les dattes d'Égypte. On n'a pas vendu, on a mangé ou offert ? On donne la même part de la valeur, comptée au jour où le fruit était mûr. Le prix peut être faible ou élevé, peu importe : ce qui compte, c'est que la récolte, ramenée à l'état sec, atteigne cinq wasq. Pour les fèves et les pois chiches verts, on a le choix : une part du prix, ou des grains secs, en comptant ce que la récolte aurait donné une fois sèche (al-Dardīr). Ces grains, eux, peuvent sécher (al-ʿAdawī). Et le raisin qui sèche bien, mais que l'on vend frais ? Là, pas de choix : on doit des raisins secs.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (dans Mawāhib)", avis: "Pour le raisin et les dattes qui ne sèchent pas, on prend une part du prix, qu'il dépasse ou non vingt dinars.", statut: "mashhur" },
      { auteur: "Ibn al-Mājishūn (dans at-Tawḍīḥ)", avis: "On donne la même espèce, et non le prix.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (dans at-Tawḍīḥ)", avis: "On donne ce que l'on veut.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « إنْ بِيعَ وَإِلَّا فَنِصْفُ عُشْرِ الْقِيمَةِ » et, pour les fèves vertes, « وَإِنْ شَاءَ أَخْرَجَ عَنْهُ حَبًّا يَابِسًا بَعْدَ اعْتِبَارِ جَفَافِهِ » (al-Dardīr). Pour les fèves, al-Bunānī retient un autre avis : voir les divergences.",
    tarjih_hattab: null,
    tanbihat: [
      "Tu vends frais un raisin qui sèche bien : tu donnes des raisins secs, en calculant ce qu'il aurait donné. Si ce calcul est impossible, tu donnes une part du prix (al-Mudawwana, par ʿUlaysh)."
    ],
    divergences: [
      "Les fèves vendues ou mangées vertes. Mālik, dans al-ʿUtbiyya : des grains secs, obligatoirement ; al-Bunānī y voit l'avis muʿtamad. Mālik, chez Ibn al-Mawwāz : donner une part du prix ne pose pas de problème ; ar-Ramāṣī et al-ʿAdawī le retiennent, et al-Dardīr conclut au choix (al-Dasūqī)."
    ],
    exemple: "Les raisins de Leïla sont gorgés d'eau et ne sèchent pas. Elle les vend 4 000 euros. Un connaisseur estime que, secs, ils dépasseraient cinq wasq. Sa vigne est arrosée à la pompe : elle donne un vingtième du prix, 200 euros.",
    erreurs_frequentes: [
      "Donner de l'argent pour toute récolte vendue : la règle est de donner la récolte.",
      "Comparer le prix à un minimum en argent : c'est la quantité récoltée qui compte."
    ],
    termes: [
      { ar: "قِيمَة", translit: "qîma", def: "Valeur d'une chose, payée en argent." },
      { ar: "زَبِيب", translit: "zabîb", def: "Les raisins secs." }
    ],
    quiz: [
      { q: "Tes raisins ne sèchent pas et tu les vends. Que donnes-tu ?", choix: ["Une part du prix", "Des raisins secs achetés ailleurs", "Rien", "Une part de la vigne"], bonne: 0, explication: "« وَكَذَلِكَ مَا لَا يَجِفُّ كَرُطَبِ مِصْرَ وَعِنَبِهَا » (al-Ḥaṭṭāb) : on donne « مِنْ ثَمَنِهِ »." },
      { q: "Le prix de ces raisins est faible. Est-ce que cela change la règle ?", choix: ["Oui, rien n'est dû", "Oui, on donne la moitié", "Non, si la quantité est atteinte", "Non, mais on attend un an"], bonne: 2, explication: "« قَلَّ الثَّمَنُ أَوْ كَثُرَ » (at-Tawḍīḥ, dans Mawāhib)." },
      { q: "Mise en situation : tu cueilles des fèves vertes pour les vendre au marché. Que peux-tu donner ?", choix: ["Seulement des fèves vertes", "Une part du prix, ou des fèves sèches", "Seulement de l'huile", "Rien, elles sont vertes"], bonne: 1, explication: "« يَجُوزُ الْإِخْرَاجُ مِنْ ثَمَنِهِ أَوْ حَبِّهِ » (al-Dardīr)." },
      { q: "Tu as mangé ces fruits en famille, sans les vendre. Sur quoi calcules-tu ?", choix: ["Sur rien", "Sur le prix de l'année passée", "Sur le poids des noyaux", "Sur leur valeur au jour où ils étaient mûrs"], bonne: 3, explication: "« أَخْرَجَ نِصْفَ عُشْرِ قِيمَتِهِ يَوْمَ طِيبِهِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "280-281" },
    alertes: [
      "Les textes citent l'Égypte de leur temps ; c'est la nature du fruit qui compte, et non le pays.",
      "Le prix de l'exemple est de notre part.",
      "Texte : ʿUlaysh (21614/551) porte « كَزَيْتُونِ مِصْرَ أَنْ يَبِيعَ » ; lire « إنْ بِيعَ », « s'il a été vendu », comme al-Dardīr (n° 1587).",
      "Texte : al-Dasūqī (21604/447), citant Ibn ʿArafa, porte « مَا لَا يَتَرَتَّبُ » ; lire « مَا لَا يَتَزَبَّبُ », « ce qui ne donne pas de raisins secs », comme Ibn ʿArafa (16968/484) et ʿUlaysh (n° 1588).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 448–449 (Shamela 21604, pages 447–448) ; témoins : al-Kharashī et al-ʿAdawī (91/523) ; al-Mawwāq (21611/846) ; ʿUlaysh (21614/551) ; at-Tawḍīḥ (14442/834) ; Ibn ʿArafa (16968/478, 484)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-266 */
]);
