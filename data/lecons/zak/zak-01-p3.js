/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 3 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : fin du faṣl zak-01-01 (la zakât du bétail) et sa synthèse.
   v1.0 : unité 264 — zak-01-01-48 à -53b et zak-01-01-syn, le retour du collecteur, le fuyard, les nombres qui changent, les révoltés
          (Mawāhib, t. 2, p. 273–277 ; al-Dardīr / al-Dasūqī, t. 1, p. 445–447) (2026-12-25) ; n° 1563 à 1570 ; témoins : al-Kharashī
          et al-ʿAdawī (91/518–521), al-Mawwāq (21611/836–839), ʿUlaysh (21614/545–549), at-Tawḍīḥ (14442/811–816), Ibn ʿArafa (16968/471–474). */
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
  }
  /* FIN-UNITE-264 */
]);
