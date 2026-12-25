/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 3 — v1.4
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : fin du faṣl zak-01-01 (la zakât du bétail) et sa synthèse ; début du faṣl zak-01-02 (la zakât des récoltes).
   v1.0 : unité 264 — zak-01-01-48 à -53b et zak-01-01-syn, le retour du collecteur, le fuyard, les nombres qui changent, les révoltés
          (Mawāhib, t. 2, p. 273–277 ; al-Dardīr / al-Dasūqī, t. 1, p. 445–447) (2026-12-25) ; n° 1563 à 1570 ; témoins : al-Kharashī
          et al-ʿAdawī (91/518–521), al-Mawwāq (21611/836–839), ʿUlaysh (21614/545–549), at-Tawḍīḥ (14442/811–816), Ibn ʿArafa (16968/471–474).
   v1.1 : unité 266 — zak-01-02-01 à -06b, le minimum, les espèces, la forme de ce que l'on donne (Mawāhib, t. 2, p. 278–281 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 447–449) (2026-12-25) ; n° 1583 à 1588 ; témoins : al-Kharashī et al-ʿAdawī (91/521–523),
          al-Mawwāq (21611/842–846), ʿUlaysh (21614/549–551), at-Tawḍīḥ (14442/817–823, 834–835), Ibn ʿArafa (16968/476–478, 484).
   v1.2 : unité 267 — zak-01-02-07 à -14, un dixième ou un vingtième, ce que l'on additionne (Mawāhib, t. 2, p. 281–284 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 449–450) (2026-12-25) ; n° 1589 à 1595 ; témoins : al-Kharashī et al-ʿAdawī (91/524–525),
          al-Mawwāq (21611/847–851), ʿUlaysh (21614/552–554), at-Tawḍīḥ (14442/824–827, 832–833), Ibn ʿArafa (16968/478–480).
   v1.3 : unité 268 — zak-01-02-14b à -20, ce que l'on n'additionne pas, ce que l'on compte, quand la zakât devient due (Mawāhib, t. 2,
          p. 282–287 ; al-Dardīr / al-Dasūqī, t. 1, p. 450–451) (2026-12-25) ; n° 1596 et 1597 ; n° 1585 (fiche 05) confirmé ; témoins :
          al-Kharashī et al-ʿAdawī (91/525–527), al-Mawwāq (21611/851–856), ʿUlaysh (21614/554–556), at-Tawḍīḥ, Ibn ʿArafa.
   v1.4 : audit de fin de faṣl (unité 270) — alerte n° 1589 (fiche 08) confirmée par Ibn ʿArafa ; renvoi de la fiche 06 précisé. */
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
      "Texte : Mawāhib (569/829), sur les fruits des montagnes, porte « مَا لَا مَالِكَ » ; lire « مِمَّا لَا مَالِكَ لَهُ », « qui n'ont pas de propriétaire », comme al-Mawwāq (21611/853) sur le même sujet (n° 1585).",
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
    explication: "La part est ici d'un vingtième : c'est celle du champ que l'on arrose avec un appareil. Sinon, c'est un dixième (fiche 07). Que donne-t-on ? Du blé pour le blé, des dattes sèches pour les dattes. Pour ce qui produit de l'huile, on donne de l'huile. Attention à ne pas confondre deux choses. Le minimum se mesure en olives : il faut cinq wasq d'olives, quelle que soit la quantité d'huile. Le paiement, lui, se fait en huile. Pour le sésame, le carthame et la graine de radis, on est plus souple : on peut donner des graines. Tu as vendu tes olives ? Tu dois quand même de l'huile. Tu demandes à l'acheteur combien il en a tiré, si tu as confiance en lui ; sinon, à des connaisseurs.",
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
  },
  /* FIN-UNITE-266 */
  /* Unité 267 — zak-01-02-07 à -14 : un dixième ou un vingtième, ce que l'on additionne et à quelle condition */
  {
    id: "zak-01-02-07",
    kitab: "zak", bab: "01", fasl: "02", ordre: 7,
    titre: "Un vingtième si l'on arrose avec un appareil, un dixième sinon",
    titre_ar: "إنْ سُقِيَ بِآلَةٍ وَإِلَّا فَالْعُشْرُ",
    objectif: "Savoir quelle part de la récolte donner, selon la façon dont elle a été arrosée.",
    matn: "إنْ سُقِيَ بِآلَةٍ وَإِلَّا فَالْعُشْرُ",
    regle_pratique: "On donne un vingtième de la récolte si l'on a dû tirer l'eau avec un appareil ou à la main. On donne un dixième si l'eau est venue sans cela : pluie, source, rivière, humidité du sol.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Celui qui donne par ignorance un dixième au lieu d'un vingtième ne peut pas compter le surplus pour un autre champ. Il peut le reprendre s'il est encore entre les mains des pauvres ; sinon, non (al-Burzulī, dans Mawāhib)."
    },
    explication: "Deux champs donnent la même quantité de blé. L'un a bu la pluie. L'autre a demandé des mois de travail : il fallait tirer l'eau du puits. La règle tient compte de cette peine. Le premier donne un dixième, le second la moitié, soit un vingtième. Le mot آلَة (âla), « appareil », est large. Il couvre la roue à eau, le seau tiré par une bête, et même le seau tiré à la main (al-Kharashī, Ibn Abī Zamanīn). En face, il y a tout ce qui arrose sans cet effort : la pluie, les sources, un fleuve comme le Nil. Certaines plantes se passent même d'arrosage : leurs racines trouvent l'eau dans le sol. Elles donnent aussi un dixième.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "Un dixième pour ce que le ciel, l'eau courante ou les racines ont abreuvé ; un vingtième pour ce que l'on arrose avec un seau, une roue ou autre chose de ce genre.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « بِأَنْ سُقِيَ بِغَيْرِهَا كَالنِّيلِ وَالْمَطَرِ وَالسَّيْحِ وَالْعُيُونِ » (al-Dardīr) : là, c'est un dixième.",
    tarjih_hattab: null,
    tanbihat: [
      "La règle vient d'un hadith des deux Sahîh, cité par at-Tawḍīḥ : un dixième pour ce que le ciel et les sources arrosent, un vingtième pour ce que l'on arrose en tirant l'eau.",
      "Un champ de sorgho qui reçoit seulement un peu d'eau au moment des semailles reste au dixième (al-Dasūqī, al-ʿAdawī)."
    ],
    divergences: [
      "Les petits engins à bras qui puisent l'eau du fleuve : ce sont des appareils (az-Zurqānī, al-Kharashī), ou non (ash-Shabrakhītī). Al-Dasūqī ne tranche pas."
    ],
    exemple: "Bilal et Rachid récoltent chacun quatre cents sâʿ d'orge. Le champ de Bilal n'a reçu que la pluie : il donne quarante sâʿ. Rachid a tiré l'eau de son puits avec une pompe : il en donne vingt.",
    erreurs_frequentes: [
      "Donner un quarantième, comme pour l'argent.",
      "Inverser les deux parts : c'est l'arrosage qui demande de la peine qui allège la zakât."
    ],
    termes: [
      { ar: "آلَة", translit: "âla", def: "Instrument pour tirer ou prendre l'eau : seau, corde." },
      { ar: "سَيْح", translit: "sayh", def: "Eau qui coule d'elle-même à la surface du sol, comme celle d'une source ou d'une rivière." }
    ],
    quiz: [
      { q: "Ton blé n'a reçu que la pluie. Quelle part donnes-tu ?", choix: ["Un dixième", "Un vingtième", "Un quarantième", "Un cinquième"], bonne: 0, explication: "« وَإِلَّا فَالْعُشْرُ » (Khalīl) : sans appareil, c'est un dixième." },
      { q: "Pourquoi la part baisse-t-elle quand on tire l'eau ?", choix: ["Le grain est moins bon", "L'eau du puits est impure", "Cela demande plus de peine", "Le champ est plus petit"], bonne: 2, explication: "At-Tawḍīḥ oppose « فِيمَا سُقِيَ بِغَيْرِ مَشَقَّةٍ » et ce qui est arrosé avec peine." },
      { q: "Mise en situation : tu arroses ton champ avec des seaux, à la main. Tu récoltes six cents sâʿ. Combien donnes-tu ?", choix: ["Soixante sâʿ", "Trente sâʿ", "Quinze sâʿ", "Cent vingt sâʿ"], bonne: 1, explication: "La main compte comme un appareil : « كَالدَّوَالِيبِ وَالْأَيْدِي » (al-Kharashī). Un vingtième de six cents : trente." },
      { q: "Des plantes trouvent l'eau par leurs racines, sans aucun arrosage. Que donne-t-on ?", choix: ["Rien", "Un vingtième", "Une part du prix", "Un dixième"], bonne: 3, explication: "« فِيمَا سَقَتْهُ السَّمَاءُ أَوْ شَرِبَ سَيْحًا أَوْ بَعْلًا الْعُشْرُ » (Mālik, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "281-282" },
    alertes: [
      "Les textes parlent de roues, de seaux et de bêtes de somme. La pompe, dans l'exemple, est de notre part : elle sert aussi à tirer l'eau.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 449 (Shamela 21604, page 448) ; témoins : al-Kharashī et al-ʿAdawī (91/524) ; al-Mawwāq (21611/847) ; ʿUlaysh (21614/552) ; at-Tawḍīḥ (14442/832)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-08",
    kitab: "zak", bab: "01", fasl: "02", ordre: 8,
    titre: "Un dixième, même si l'on a acheté l'eau courante ou payé pour l'amener",
    titre_ar: "وَلَوْ اشْتَرَى السَّيْحَ أَوْ أَنْفَقَ عَلَيْهِ",
    objectif: "Savoir si une dépense pour l'eau suffit à réduire la zakât.",
    matn: "وَلَوْ اشْتَرَى السَّيْحَ أَوْ أَنْفَقَ عَلَيْهِ",
    regle_pratique: "Si l'eau coule d'elle-même jusqu'au champ, on donne un dixième, même si on l'a achetée ou si l'on a payé pour la faire venir.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "On vient de voir que tirer l'eau réduit la part. Et si l'on ne tire rien, mais que l'on paie ? Un voisin vend l'eau qui coule sur sa terre. Ou bien on fait creuser un canal depuis la rivière. L'argent dépensé ressemble à une peine. Khalīl répond pourtant : un dixième. Al-Dardīr en donne la raison : la charge reste légère. Une fois le canal ouvert, l'eau arrive seule. Et le hadith parle de ce que les sources arrosent, sans distinguer si l'on a payé ou non. D'autres savants voyaient les choses autrement : payer coûte, donc un vingtième suffirait. Le « même si » de Khalīl leur répond.",
    aqwal: [
      { auteur: "Ibn Ḥabīb et Ibn Bashīr (par ʿUlaysh et al-Mawwāq)", avis: "Un dixième, même si l'on a acheté l'eau.", statut: "mashhur" },
      { auteur: "ʿAbd al-Malik ibn al-Ḥasan (dans at-Tawḍīḥ)", avis: "Un vingtième si l'on a acheté l'eau. Un juriste cité par Ibn Yūnus trouve cela plus juste.", statut: "qawl" },
      { auteur: "Al-Lakhmī (dans at-Tawḍīḥ)", avis: "Pour l'eau amenée à grands frais : un vingtième la première année, un dixième ensuite.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « إلَى أَنْ جَرَى مِنْ أَرْضٍ مُبَاحَةٍ إلَى أَرْضِهِ لِقِلَّةِ الْمُؤْنَةِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb ne discute pas la question : il explique seulement le mot sayh, qui couvre les ruisseaux, les sources et les fleuves.",
      "Ibn Yūnus remarque que tailler et soigner la vigne coûte plus d'efforts que l'arroser. Il aurait trouvé juste de n'y donner qu'un vingtième. C'est une réflexion de sa part, et non la règle suivie (al-Mawwāq)."
    ],
    divergences: [],
    exemple: "Karim paie 300 euros par saison pour que l'eau d'un canal passe dans son champ. Elle y coule seule, sans pompe. Il récolte cinq cents sâʿ de blé : il en donne cinquante.",
    erreurs_frequentes: [
      "Croire que toute dépense réduit la zakât de moitié.",
      "Retirer le prix de l'eau de la récolte avant de calculer la part."
    ],
    termes: [
      { ar: "سَيْح", translit: "sayh", def: "Eau qui coule d'elle-même à la surface du sol, comme celle d'une source ou d'une rivière." }
    ],
    quiz: [
      { q: "Tu achètes l'eau d'un ruisseau, qui coule seule jusqu'à ton champ. Quelle part donnes-tu ?", choix: ["Un vingtième", "Rien", "Un dixième", "Un quinzième"], bonne: 2, explication: "« فَالْمَشْهُورُ الْعُشْرُ » (at-Tawḍīḥ)." },
      { q: "Quelle raison al-Dardīr donne-t-il ?", choix: ["La charge est légère", "L'eau achetée est meilleure", "Le vendeur paie la zakât", "Le canal appartient à tous"], bonne: 0, explication: "« لِقِلَّةِ الْمُؤْنَةِ » (al-Dardīr)." },
      { q: "Que pensait al-Lakhmī de l'eau amenée à grands frais ?", choix: ["Rien n'est dû", "Un vingtième chaque année", "Un dixième chaque année", "Un vingtième la première année, puis un dixième"], bonne: 3, explication: "« نِصْفُ عُشْرِ أَوَّلِ عَامٍ وَعُشْرٌ فِيمَا بَعْدَهُ » (al-Lakhmī, par ʿUlaysh). Ce n'est pas l'avis suivi." },
      { q: "Mise en situation : tu as payé un ouvrier pour creuser une rigole depuis la rivière. L'eau arrive seule, et tu récoltes trois cents sâʿ. Combien donnes-tu ?", choix: ["Quinze sâʿ", "Trente sâʿ", "Trois sâʿ", "Rien, tu as déjà payé"], bonne: 1, explication: "« أَوْ أَجْرَاهُ إلَى أَرْضِهِ بِنَفَقَةٍ » (al-Kharashī) : c'est un dixième entier." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "281" },
    alertes: [
      "Le « ص » de Mawāhib ne porte que « السَّيْحُ » ; le segment entier est pris chez al-Dardīr.",
      "Le prix de l'exemple est de notre part.",
      "Texte : al-Mawwāq (21611/849), citant al-Lakhmī, porte « أَصْلَ مَالِهِ الْعِشْرُونَ السَّقْيُ مِنْهُ عِلَّةٌ » ; lire « أَصْلَ مَائِهِ الْعُشْرُ؛ لِأَنَّ السَّقْيَ مِنْهُ غَلَّةٌ », « un dixième, car l'arrosage est un produit de cette eau », comme Ibn ʿArafa (16968/483), dont ʿUlaysh (21614/552) reprend la phrase (n° 1589).",
      "Texte : al-Mawwāq (21611/849) fait dire à Ibn al-Ḥasan « يُخْرِجُ الْعُشْرَ » ; il manque « نِصْفَ » : at-Tawḍīḥ (14442/832) et ʿUlaysh (21614/552) lui attribuent l'avis contraire à celui d'Ibn Ḥabīb (n° 1590).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 449 (Shamela 21604, page 448) ; témoins : al-Kharashī et al-ʿAdawī (91/524) ; al-Mawwāq (21611/849) ; ʿUlaysh (21614/552) ; at-Tawḍīḥ (14442/832)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-09",
    kitab: "zak", bab: "01", fasl: "02", ordre: 9,
    titre: "Un champ arrosé des deux façons : chaque part suit sa règle ; si l'une l'emporte nettement, les savants divergent",
    titre_ar: "وَإِنْ سُقِيَ بِهِمَا فَعَلَى حُكْمَيْهِمَا وَهَلْ يُغَلَّبُ الْأَكْثَرُ خِلَافٌ",
    objectif: "Savoir calculer la part d'un champ arrosé tantôt par la pluie, tantôt avec un appareil.",
    matn: "وَإِنْ سُقِيَ بِهِمَا فَعَلَى حُكْمَيْهِمَا وَهَلْ يُغَلَّبُ الْأَكْثَرُ خِلَافٌ",
    regle_pratique: "Si les deux arrosages se valent à peu près, on partage la récolte en deux : un dixième sur une moitié, un vingtième sur l'autre. Si l'un des deux fait les deux tiers ou plus, deux avis de même force existent : appliquer sa règle à toute la récolte, ou garder pour chaque part sa règle.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Il pleut au printemps, puis la terre sèche et l'on sort la pompe. Quelle part donner ? Si les deux se valent, on coupe en deux. Un dixième sur une moitié et un vingtième sur l'autre : cela revient à trois quarts d'un dixième de l'ensemble. « Se valoir » s'entend largement : tant que l'un n'atteint pas les deux tiers, on fait comme s'ils étaient égaux. Au-delà, Khalīl écrit خِلَاف (khilâf) : deux avis, chacun déclaré mashhûr par un auteur. Selon le premier, le plus fort l'emporte et règle tout le champ. Selon le second, on reste au partage : deux tiers d'un côté, un tiers de l'autre. Reste à savoir ce que l'on compte : les mois, ou le nombre d'arrosages ? Là encore, les savants ne sont pas d'accord.",
    aqwal: [
      { auteur: "Ibn al-Qāsim ; déclaré mashhûr par Ibn Shās (dans at-Tawḍīḥ et Mawāhib)", avis: "L'arrosage le plus important l'emporte et règle toute la récolte.", statut: "mashhur" },
      { auteur: "Avis déclaré mashhûr par l'auteur d'al-Irshād (dans Mawāhib)", avis: "Chaque part garde sa règle, même si l'un des arrosages l'emporte.", statut: "mashhur" },
      { auteur: "Mālik, autre version (dans at-Tawḍīḥ)", avis: "On regarde seulement l'eau qui a mené la récolte à son terme, c'est-à-dire la dernière.", statut: "qawl" }
    ],
    muatamad: "Confirmé pour le cas où les deux se valent : « فَيُؤْخَذُ لِمَا سُقِيَ بِالسَّيْحِ الْعُشْرُ وَلِمَا سُقِيَ بِآلَةٍ نِصْفُهُ » (al-Dardīr). Pour l'autre cas, al-Dardīr et al-Dasūqī laissent les deux avis sans trancher.",
    tarjih_hattab: null,
    tanbihat: [
      "Le commentateur Bahrām reprochait à Khalīl d'avoir parlé de deux avis de même force. Al-Ḥaṭṭāb répond que les deux ont bien été déclarés mashhûr, et qu'un passage manquait sans doute dans son exemplaire d'at-Tawḍīḥ."
    ],
    divergences: [
      "Comment mesurer « le plus important » : par le nombre d'arrosages (al-Bājī ; al-Dardīr le juge plus clair) ou par la durée (al-Mawwāq le préfère, selon al-Dasūqī).",
      "À partir de quand l'un l'emporte : aux deux tiers (Ibn Rushd, d'après Ibn al-Qāsim), ou dès que l'on s'en approche (Ibn Yūnus, d'après le même)."
    ],
    exemple: "Le champ de Samir a reçu autant d'eau de la pluie que de la pompe. Il récolte mille sâʿ. Sur cinq cents, il donne un dixième : cinquante. Sur les cinq cents autres, un vingtième : vingt-cinq. En tout, soixante-quinze sâʿ.",
    erreurs_frequentes: [
      "Choisir la part la plus faible dès que l'on a utilisé la pompe une fois.",
      "Présenter l'un des deux avis comme le seul de l'école quand un arrosage dépasse les deux tiers."
    ],
    termes: [
      { ar: "خِلَاف", translit: "khilâf", def: "Divergence. Chez Khalīl, en fin de question : des savants de même rang ont déclaré mashhūr des avis différents." },
      { ar: "سَيْح", translit: "sayh", def: "Eau qui coule d'elle-même à la surface du sol, comme celle d'une source ou d'une rivière." },
      { ar: "آلَة", translit: "âla", def: "Instrument pour tirer ou prendre l'eau : seau, corde." }
    ],
    quiz: [
      { q: "Pluie et pompe ont arrosé ton champ à égalité. Que donnes-tu ?", choix: ["Un dixième de tout", "Un vingtième de tout", "Rien", "Un dixième d'une moitié et un vingtième de l'autre"], bonne: 3, explication: "« أَنْ يُقْسَمَ الْحَرْثُ نِصْفَيْنِ » (al-Kharashī)." },
      { q: "Que veut dire « khilâf » chez Khalīl ?", choix: ["Un avis isolé", "Deux avis, chacun déclaré mashhûr", "Une règle abandonnée", "L'accord de tous"], bonne: 1, explication: "« قَوْلَانِ مَشْهُورَانِ » (al-Ḥaṭṭāb) : l'un par Ibn Shās, l'autre par l'auteur d'al-Irshād." },
      { q: "Mise en situation : ton champ a reçu cinq arrosages de pluie et quatre à la pompe. Comment fais-tu ?", choix: ["Comme s'ils étaient égaux", "La pluie l'emporte", "La pompe l'emporte", "Tu choisis"], bonne: 0, explication: "Cinq sur neuf, c'est moins des deux tiers : « وَهُوَ مَا دُونَ الثُّلُثَيْنِ لَهُ حُكْمُ التَّسَاوِي » (al-Kharashī)." },
      { q: "La pluie a fait les deux tiers de l'arrosage, et tu récoltes neuf cents sâʿ. Que donnes-tu, selon l'avis où le plus important l'emporte ?", choix: ["Quarante-cinq sâʿ", "Soixante-quinze sâʿ", "Quatre-vingt-dix sâʿ", "Trente sâʿ"], bonne: 2, explication: "Tout suit la règle de la pluie : un dixième. Selon l'autre avis, ce serait soixante et quinze, soit soixante-quinze." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "282" },
    alertes: [
      "Le « ص » de Mawāhib (569/832) porte « سَقَى » et « حُكْمِهِمَا » ; le matn suit les autres textes (n° 1572).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 449 (Shamela 21604, page 448) ; témoins : al-Kharashī et al-ʿAdawī (91/524) ; al-Mawwāq (21611/849–850) ; ʿUlaysh (21614/552–553) ; at-Tawḍīḥ (14442/833)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-10",
    kitab: "zak", bab: "01", fasl: "02", ordre: 10,
    titre: "On additionne les légumes secs entre eux",
    titre_ar: "وَتُضَمُّ الْقَطَانِيُّ",
    objectif: "Savoir compter ensemble plusieurs petites récoltes de légumes secs.",
    matn: "وَتُضَمُّ الْقَطَانِيُّ",
    regle_pratique: "Pour savoir si l'on atteint cinq wasq, on additionne tous ses légumes secs : lentilles, pois chiches, fèves et les autres. Si le total suffit, on donne une part de chacun.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Un jardinier a un peu de lentilles, un peu de fèves, un peu de pois chiches. Aucun tas n'atteint cinq wasq. Est-il quitte ? Non : pour la zakât, les قَطَانِيّ (qatânî) forment une seule famille. On réunit les tas, au moins par le calcul. Si l'on arrive à cinq wasq, la zakât est due, et l'on donne sur chaque espèce la part qui lui revient. Les sortes de dattes s'additionnent de la même façon, et les sortes de raisins secs aussi. Mais on ne mélange pas les familles : ni les dattes avec les raisins, ni les lentilles avec le blé.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (dans Mawāhib)", avis: "On réunit tous les légumes secs pour la zakât, comme une seule espèce ; on n'y ajoute rien d'autre.", statut: "mashhur" },
      { auteur: "Avis rapporté par le cadi Abū Muḥammad ; al-Bājī le choisit (dans at-Tawḍīḥ)", avis: "On ne les additionne pas : chaque légume sec compte à part.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِذَا اجْتَمَعَ مِنْ جَمِيعِهَا خَمْسَةُ أَوْسُقٍ زَكَّاهُ وَأَخْرَجَ مِنْ كُلٍّ بِحَسَبِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On peut donner une meilleure espèce à la place d'une moins bonne, ou une espèce égale, mais pas l'inverse (al-Dardīr). On donne alors la même mesure, sans rien retirer sous prétexte qu'elle vaut plus cher (al-Dasūqī).",
      "Ce remplacement reste à l'intérieur d'une famille : du blé ne remplace pas des lentilles (al-Dasūqī).",
      "Dans la vente, c'est différent : les légumes secs y sont des espèces distinctes, et l'on peut échanger de main à main une mesure de l'un contre deux de l'autre (al-Kharashī)."
    ],
    divergences: [],
    exemple: "Halima récolte cent vingt sâʿ de lentilles, cent vingt de pois chiches et soixante de fèves : trois cents en tout. Son potager est arrosé à la pompe. Elle donne un vingtième de chaque : six sâʿ de lentilles, six de pois chiches et trois de fèves.",
    erreurs_frequentes: [
      "Se croire dispensé parce qu'aucun légume sec, pris seul, n'atteint cinq wasq.",
      "Donner toute la part avec l'espèce la moins bonne."
    ],
    termes: [
      { ar: "قَطَانِيّ", translit: "qatânî", def: "Les sept légumes secs soumis à la zakât : pois chiches, fèves, doliques, lentilles, lupin, gesses et pois." },
      { ar: "وَسْق", translit: "wasq", def: "Mesure de volume : soixante sâʿ. Cinq wasq font le minimum des récoltes." }
    ],
    quiz: [
      { q: "Peut-on additionner les lentilles et les fèves pour la zakât ?", choix: ["Non, jamais", "Oui", "Seulement si on les a mélangées", "Seulement si on les vend"], bonne: 1, explication: "« وَتُجْمَعُ الْقَطَانِيُّ كُلُّهَا فِي الزَّكَاةِ كَصِنْفٍ وَاحِدٍ » (al-Mudawwana, dans Mawāhib)." },
      { q: "Peut-on ajouter du blé à des lentilles pour atteindre cinq wasq ?", choix: ["Oui, toujours", "Oui, s'il est vieux", "Oui, à moitié", "Non, ce sont deux familles"], bonne: 3, explication: "« فَلَا يُجْزِئُ قَمْحٌ عَنْ عَدَسٍ » (al-Dasūqī) : l'un ne remplace pas l'autre, et la Mudawwana n'ajoute rien aux légumes secs." },
      { q: "Mise en situation : tu as deux cents sâʿ de pois chiches et cent de lentilles, arrosés par la pluie. Que donnes-tu ?", choix: ["Rien, aucun n'atteint trois cents", "Trente sâʿ de pois chiches seulement", "Vingt sâʿ de pois chiches et dix de lentilles", "Dix sâʿ de lentilles seulement"], bonne: 2, explication: "« فَلْيُخْرِجْ مِنْ كُلِّ صِنْفٍ بِقَدْرِهِ » (al-Mudawwana, dans Mawāhib)." },
      { q: "Tu veux donner tes meilleures lentilles à la place de fèves moins bonnes. Est-ce permis ?", choix: ["Oui, en donnant la même mesure", "Oui, en donnant la moitié", "Non", "Seulement avec l'accord du voisin"], bonne: 0, explication: "« بِقَدْرِ مَكِيلَةِ الْمُخْرَجِ عَنْهُ » (al-Dasūqī) : la mesure de ce que l'on remplace." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "282" },
    alertes: [
      "Texte : al-Kharashī (91/524) range le sésame et la graine de radis parmi les légumes secs ; al-ʿAdawī corrige : il faut lire « التُّرْمُسُ », le lupin, au lieu du sésame, et retirer la graine de radis, qui donne de l'huile (n° 1591).",
      "Texte : Mawāhib (569/832) porte « وَلَا تَجْتَمِعُ مِنْ غَيْرِهَا » ; lecture proposée : « مَعَ غَيْرِهَا », d'après le sens (n° 1592).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 449 (Shamela 21604, page 448) ; témoins : al-Kharashī et al-ʿAdawī (91/524) ; al-Mawwāq (21611/850) ; ʿUlaysh (21614/553) ; at-Tawḍīḥ (14442/825–826) ; Ibn ʿArafa (16968/479)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-11",
    kitab: "zak", bab: "01", fasl: "02", ordre: 11,
    titre: "On additionne aussi le blé, l'orge et le soult",
    titre_ar: "كَقَمْحٍ وَشَعِيرٍ وَسُلْتٍ",
    objectif: "Savoir quelles céréales se comptent ensemble.",
    matn: "كَقَمْحٍ وَشَعِيرٍ وَسُلْتٍ",
    regle_pratique: "Le blé, l'orge et le soult se comptent ensemble. Si leur total atteint cinq wasq, on donne une part de chacun.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le blé et l'orge forment une famille, et le سُلْت (soult) en fait partie. Qu'est-ce que le soult ? Un grain entre l'orge et le blé, sans enveloppe. Au Maghreb, on l'appelait « l'orge du Prophète » (al-Kharashī). Pourquoi les réunir ? Parce qu'ils servent presque au même usage : on en fait du pain. C'est le critère donné par at-Tawḍīḥ : on additionne les grains dont l'usage est le même ou s'en rapproche. La famille s'arrête là. On n'y ajoute ni les lentilles, ni le riz, ni le millet, ni le sorgho. Pour l'ʿalas, un grain proche du blé, une fiche à part expliquera pourquoi il compte seul.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Blé, orge et soult sont une seule espèce pour la zakât ; on n'y ajoute rien d'autre.", statut: "non_precise" },
      { auteur: "Avis déduit d'une parole d'as-Suyūrī (dans at-Tawḍīḥ)", avis: "Le blé et l'orge seraient deux familles. As-Suyūrī parlait de la vente ; Ibn ʿArafa refuse d'en tirer un avis sur la zakât.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « بَعْضِهَا لِبَعْضٍ لِأَنَّهَا جِنْسٌ وَاحِدٌ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Additionner veut dire compter ensemble, et non mélanger les tas. Et si chaque grain atteint seul cinq wasq, l'addition ne sert à rien (al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Yanis récolte cent sâʿ de blé, cent cinquante d'orge et quatre-vingts de soult, sous la pluie. Le total fait trois cent trente. Il donne dix sâʿ de blé, quinze d'orge et huit de soult.",
    erreurs_frequentes: [
      "Compter le blé et l'orge séparément.",
      "Ajouter au blé toutes les céréales, y compris le riz et le sorgho."
    ],
    termes: [
      { ar: "سُلْت", translit: "soult", def: "Céréale entre l'orge et le blé, dont le grain n'a pas d'enveloppe." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Quel groupe se compte ensemble ?", choix: ["Blé, riz, millet", "Orge, lentilles, fèves", "Blé, orge, soult", "Blé, dattes, olives"], bonne: 2, explication: "« الْقَمْحُ وَالشَّعِيرُ وَالسُّلْتُ صِنْفٌ وَاحِدٌ » (Mālik, par al-Mawwāq)." },
      { q: "Qu'est-ce que le soult ?", choix: ["Une sorte de datte", "Un grain sans enveloppe, entre l'orge et le blé", "Un légume sec", "Une graine à huile"], bonne: 1, explication: "« حَبٌّ بَيْنَ الشَّعِيرِ وَالْقَمْحِ لَا قِشْرَ لَهُ » (al-Kharashī)." },
      { q: "Mise en situation : tu as deux cents sâʿ de blé et cent vingt d'orge. Que dois-tu ?", choix: ["Rien, aucun n'atteint trois cents", "Une part du blé seulement", "Une part de l'orge seulement", "Une part du blé et une part de l'orge"], bonne: 3, explication: "Trois cent vingt sâʿ en tout : « وَيُخْرِجُ مِنْ كُلِّ صِنْفٍ بِقَدْرِهِ » (al-Mudawwana, dans Mawāhib)." },
      { q: "Selon at-Tawḍīḥ, qu'est-ce qui permet d'additionner deux grains ?", choix: ["Un usage identique ou proche", "La même couleur", "Le même prix", "Le même mois de récolte"], bonne: 0, explication: "« وَالْمُعْتَبَرُ اسْتِوَاءُ الْمَنْفَعَةِ وَتَقَارُبُهَا » (Ibn al-Ḥājib, dans at-Tawḍīḥ)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "282" },
    alertes: [
      "L'exemple du pain, pour l'usage commun, est de notre part.",
      "Texte : Mawāhib (569/832), citant la Mudawwana, porte « فَلْيَتْرُكْ » ; lire « فَلْيُزَكِّ », « qu'il donne la zakât », comme al-Mawwāq (21611/850) et al-Kharashī (91/524) (n° 1593).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 449 (Shamela 21604, page 448) ; témoins : al-Kharashī et al-ʿAdawī (91/524) ; al-Mawwāq (21611/850) ; ʿUlaysh (21614/553) ; at-Tawḍīḥ (14442/824–825) ; Ibn ʿArafa (16968/478)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-12",
    kitab: "zak", bab: "01", fasl: "02", ordre: 12,
    titre: "Même si on les a semés dans des régions différentes",
    titre_ar: "وَإِنْ بِبُلْدَانٍ",
    objectif: "Savoir compter ses récoltes quand on possède des champs éloignés les uns des autres.",
    matn: "وَإِنْ بِبُلْدَانٍ",
    regle_pratique: "Tout ce qu'un même propriétaire récolte dans une même famille de grains se compte ensemble, même si ses champs sont dans des régions différentes.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "La distance ne change rien. Un propriétaire a une vigne dans une vallée et une autre à trois jours de marche. Il réunit les deux récoltes pour savoir s'il atteint cinq wasq. Ce que l'on regarde, c'est la personne qui possède, et non l'endroit où cela pousse. Mālik le dit pour la vigne, puis étend la règle aux grains et aux troupeaux. Sur ce point, on ne connaît pas de désaccord (Ibn ʿAbd al-Salām). Une condition reste à remplir : les deux cultures doivent s'être trouvées en terre en même temps. C'est l'objet de la fiche suivante.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "On réunit les vignes dispersées dans plusieurs régions ; de même pour tous les troupeaux et les grains.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « زُرِعَتْ الْأَصْنَافُ الْمَضْمُومَةُ (بِبُلْدَانٍ) مُتَفَرِّقَةٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Sofiane possède un champ de blé en Beauce et un autre près de Toulouse, semés le même mois. Il récolte cent quatre-vingts sâʿ dans le premier et cent soixante dans le second. Aucun n'atteint trois cents, mais le total fait trois cent quarante. La zakât est due.",
    erreurs_frequentes: [
      "Faire le compte champ par champ.",
      "Réunir les champs de deux propriétaires : on compte pour chaque personne."
    ],
    termes: [
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." },
      { ar: "وَسْق", translit: "wasq", def: "Mesure de volume : soixante sâʿ. Cinq wasq font le minimum des récoltes." }
    ],
    quiz: [
      { q: "Tes deux champs sont dans deux régions. Comment comptes-tu ?", choix: ["Chaque champ à part", "Les deux ensemble", "Le plus grand seulement", "Le plus proche seulement"], bonne: 1, explication: "« جُمِعَ بَعْضُهَا إلَى بَعْضٍ » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Y a-t-il un désaccord sur ce point ?", choix: ["Aucun, selon Ibn ʿAbd al-Salām", "Oui, Mālik le refuse", "Oui, pour la vigne", "Oui, au-delà d'un jour de marche"], bonne: 0, explication: "« لَا خِلَافَ فِيهِ، قَالَهُ ابْنُ عَبْدِ السَّلَامِ » (at-Tawḍīḥ)." },
      { q: "Mise en situation : ton champ donne deux cents sâʿ de blé. Celui de ton frère, dans une autre région, en donne deux cents aussi. Que devez-vous ?", choix: ["Une part sur quatre cents", "Une part sur deux cents, pour l'aîné", "Rien : chacun a moins de trois cents", "Une part à moitié prix"], bonne: 2, explication: "Le minimum doit être « فِي مِلْكٍ وَاحِدٍ » (al-Dasūqī), chez un seul propriétaire (fiche 01)." },
      { q: "À quoi d'autre Mālik étend-il la règle ?", choix: ["Aux maisons", "Aux bijoux", "Aux dettes", "Aux troupeaux"], bonne: 3, explication: "« وَكَذَا جَمِيعُ الْمَاشِيَةِ وَالْحَبِّ » (al-Mudawwana, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "282" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ce segment : il renvoie à un passage d'al-Bayān, non reproduit. La fiche suit al-Dardīr et al-Mawwāq.",
      "« Trois jours de marche » est une image de notre part.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 449 (Shamela 21604, page 448) ; témoins : al-Kharashī (91/524) ; al-Mawwāq (21611/850) ; ʿUlaysh (21614/553) ; at-Tawḍīḥ (14442/827) ; Ibn ʿArafa (16968/479)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-13",
    kitab: "zak", bab: "01", fasl: "02", ordre: 13,
    titre: "À condition d'avoir semé l'un avant de moissonner l'autre",
    titre_ar: "إنْ زُرِعَ أَحَدُهُمَا قَبْلَ حَصَادِ الْآخَرِ",
    objectif: "Savoir quand deux récoltes faites à des moments différents se comptent ensemble.",
    matn: "إنْ زُرِعَ أَحَدُهُمَا قَبْلَ حَصَادِ الْآخَرِ",
    regle_pratique: "On additionne deux récoltes si l'on a semé la seconde avant que la première soit bonne à moissonner. Il faut aussi avoir gardé assez de la première pour atteindre cinq wasq avec la seconde. Sinon, chacune compte à part.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Si la seconde a été semée après, on ne l'ajoute pas à la première : chacune est soumise à la zakât seulement si elle atteint seule cinq wasq (al-Dasūqī, ʿUlaysh)."
    },
    explication: "Pour l'argent, on attend un an. Pour les récoltes, la moisson joue le rôle de cette fin d'année. Deux cultures vont donc ensemble si elles ont partagé un moment de cette « année » : la seconde était déjà semée quand la première est arrivée à maturité. Semée plus tard, elle appartient à l'année d'après, dit Ibn Rushd. Il y a une seconde condition. Quand la seconde récolte est prête, il faut avoir encore chez soi de quoi compléter le minimum. Si l'on a mangé ou vendu la première entre-temps, il n'y a plus rien à additionner. Ces deux conditions valent partout, que les champs soient voisins ou dans des régions différentes.",
    aqwal: [
      { auteur: "Ibn Maslama (dans Mawāhib) ; Ibn al-Qāsim, selon Ibn Rushd (par al-Dasūqī)", avis: "On additionne si l'une a été semée avant la moisson de l'autre.", statut: "non_precise" },
      { auteur: "Mālik, dans le livre d'Ibn Saḥnūn (dans Mawāhib)", avis: "On additionne si les deux se rencontrent dans une même saison de l'année.", statut: "qawl" },
      { auteur: "Mālik, transmis par Ibn Nāfiʿ (dans at-Tawḍīḥ)", avis: "Rien n'est dû tant que chaque récolte n'atteint pas seule le minimum. Al-Lakhmī trouve cet avis meilleur.", statut: "qawl" },
      { auteur: "Al-Lakhmī (dans Mawāhib)", avis: "Si l'on a semé la seconde juste avant la moisson de la première, on n'additionne pas. Al-Kharashī juge cela faible.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَهُوَ وَقْتُ وُجُوبِ الزَّكَاةِ فِيهِ وَلَوْ بِقُرْبِهِ » (al-Dardīr) : même semée peu avant ce moment, la seconde s'ajoute.",
    tarjih_hattab: null,
    tanbihat: [
      "Pourquoi Khalīl a-t-il suivi cet avis, et non celui de la même saison, transmis de Mālik ? Parce qu'Ibn Rushd ne cite que lui et qu'al-Lakhmī le place en premier (al-Ḥaṭṭāb).",
      "Les dattes d'un palmier ne s'ajoutent pas à celles de l'année suivante. Mais une vigne ou un olivier qui donne plusieurs fois dans la même saison : on additionne ces cueillettes (al-Jawāhir et aṭ-Ṭirāz, dans Mawāhib).",
      "Si l'on prend à quelqu'un la zakât de son blé alors que celui-ci est encore sur pied, dans l'épi, cela compte. Mais Mālik n'aime pas qu'il le fasse de lui-même (dans Mawāhib)."
    ],
    divergences: [
      "At-Tatāʾī réservait cette condition aux champs situés dans des régions différentes ; al-Dasūqī et al-ʿAdawī le refusent : elle vaut toujours."
    ],
    exemple: "Amina sème des lentilles en octobre et des pois chiches en mars. Les lentilles sont mûres en juin : cent quatre-vingts sâʿ, qu'elle garde au grenier. En août, elle récolte cent quarante sâʿ de pois chiches. Ils étaient en terre avant la moisson des lentilles : elle additionne. Trois cent vingt : la zakât est due.",
    erreurs_frequentes: [
      "Additionner tout ce que l'on récolte dans une année civile.",
      "Oublier qu'il faut avoir encore la première récolte quand la seconde est prête."
    ],
    termes: [
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "À quelle condition ajoute-t-on une seconde récolte à la première ?", choix: ["L'avoir semée avant la moisson de la première", "L'avoir semée le même jour", "L'avoir récoltée le même mois", "L'avoir vendue avec elle"], bonne: 0, explication: "« بِشَرْطِ أَنْ يُزْرَعَ الثَّانِي قَبْلَ حَصَادِ الْأَوَّلِ » (al-Kharashī)." },
      { q: "Pourquoi la moisson est-elle le repère ?", choix: ["Le prix baisse alors", "Les ouvriers partent", "Il pleut moins", "Elle joue le rôle de la fin de l'année"], bonne: 3, explication: "« لِأَنَّ الْحَصْدَ فِي الْحُبُوبِ كَالْحَوْلِ » (al-Kharashī)." },
      { q: "Mise en situation : tu moissonnes deux cents sâʿ d'orge en juin. En juillet, tu sèmes du blé, qui donne deux cents sâʿ. Que dois-tu ?", choix: ["Une part sur quatre cents", "Rien : on ne les additionne pas", "Une part sur le blé seulement", "Une part sur l'orge seulement"], bonne: 1, explication: "Ce qui est semé après la moisson, « فَكَأَنَّهُ إنَّمَا زَرَعَهُ فِي سَنَةٍ أُخْرَى » (Ibn Rushd, par al-Mawwāq)." },
      { q: "La seconde a bien été semée à temps, mais tu as mangé toute la première avant que la seconde soit prête. Que fais-tu ?", choix: ["Tu additionnes quand même", "Tu rachètes la première", "Tu comptes la seconde seule", "Tu doubles la seconde"], bonne: 2, explication: "Il faut qu'il reste « مِنْ حَبِّ الْأَوَّلِ إلَى اسْتِحْقَاقِ الثَّانِي الْحَصَادَ » (ʿUlaysh) de quoi compléter." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "282, 284" },
    alertes: [
      "Une même terre semée deux fois de suite : Ibn ʿAbd al-Salām dit que personne n'additionne ; Ibn ʿArafa (16968/480) lui répond que le désaccord existe là aussi.",
      "Les mois de l'exemple sont de notre part ; ce qui compte est l'ordre des semailles et des moissons.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 449–450 (Shamela 21604, pages 448–449) ; témoins : al-Kharashī et al-ʿAdawī (91/524–525) ; al-Mawwāq (21611/850–851) ; ʿUlaysh (21614/553–554) ; at-Tawḍīḥ (14442/826) ; Ibn ʿArafa (16968/479–480)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-14",
    kitab: "zak", bab: "01", fasl: "02", ordre: 14,
    titre: "Trois récoltes qui se suivent : celle du milieu s'ajoute à chacune des deux autres",
    titre_ar: "فَيُضَمُّ الْوَسَطُ لَهُمَا",
    objectif: "Savoir compter trois récoltes qui se chevauchent deux à deux.",
    matn: "فَيُضَمُّ الْوَسَطُ لَهُمَا",
    regle_pratique: "Quand trois récoltes se chevauchent deux à deux, on ajoute celle du milieu à la première, puis à la troisième. Chaque fois que l'on atteint cinq wasq, la zakât est due sur les deux que l'on a réunies.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si celle du milieu n'atteint cinq wasq ni avec l'une ni avec l'autre, rien n'est dû, même si les trois ensemble dépassent cinq wasq (al-Ḥaṭṭāb, al-Dardīr)."
    },
    explication: "Imagine trois cultures. La deuxième a été semée avant la moisson de la première. La troisième a été semée après cette moisson, mais avant celle de la deuxième. La première et la troisième ne se sont donc jamais rencontrées ; celle du milieu a connu les deux. On fait alors deux calculs séparés : milieu et première, milieu et troisième. Prenons deux, trois et deux wasq. Deux et trois font cinq : la zakât est due. Trois et deux font cinq : elle est due aussi. On donne donc sur les trois. Prenons deux, deux et deux. Chaque calcul s'arrête à quatre : rien n'est dû. Si la troisième a été semée avant la moisson des deux autres, c'est plus simple : tout s'additionne.",
    aqwal: [
      { auteur: "Ibn Rushd et al-Lakhmī (dans Mawāhib)", avis: "On réunit le milieu avec chacune des deux autres, séparément.", statut: "non_precise" },
      { auteur: "Avis déduit par Ibn Bashīr (dans Mawāhib)", avis: "On réunirait les trois, en passant par celle du milieu. Al-Ḥaṭṭāb : c'est une déduction, et l'on ne s'appuie pas dessus.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « أَيْ لِلطَّرَفَيْنِ عَلَى سَبِيلِ الْبَدَلِيَّةِ إذَا كَانَ فِيهِ مَعَ كُلٍّ مِنْهُمَا نِصَابٌ » (al-Dardīr).",
    tarjih_hattab: "Il défend le choix de Khalīl : la Mudawwana ne dit pas le contraire, comme on l'a prétendu ; et l'avis opposé n'est qu'une déduction, « لِأَنَّهُ تَخْرِيجٌ لَيْسَ بِقَوْلٍ ».",
    tanbihat: [
      "Pour ajouter le milieu à la troisième, il ne faut pas avoir déjà donné la zakât des deux premières. Une fois sa part retirée, le milieu ne suffit plus à compléter la troisième (Ibn Rushd, dans Mawāhib ; al-Dasūqī).",
      "Il faut aussi que chaque récolte soit encore là quand la suivante est prête (al-Dasūqī).",
      "Il arrive que la première moisson soit la plus tardive. Si la troisième a été semée après la moisson de la deuxième, mais avant celle de la première, c'est la première qui joue le rôle du milieu (al-Muqaddimāt, dans Mawāhib)."
    ],
    divergences: [
      "Trois, deux et deux wasq : la zakât est due sur les deux premières, et rien sur la troisième (al-Ḥaṭṭāb, al-Dardīr). Ibn ʿArafa : elle est due aussi sur la troisième. Al-Dardīr et ʿUlaysh signalent que cet avis a été jugé plus fort. Dans l'autre sens (deux, deux et trois), lui aussi laisse la première de côté."
    ],
    exemple: "Idris sème trois légumes secs à quelques semaines d'écart ; chacun ne rencontre que le suivant. Il récolte cent vingt sâʿ de fèves, puis cent quatre-vingts de lentilles, puis cent vingt de pois chiches, et garde tout. Fèves et lentilles : trois cents. Lentilles et pois chiches : trois cents. Il donne la zakât sur les trois.",
    erreurs_frequentes: [
      "Additionner les trois d'un coup, alors que la première et la troisième ne se sont pas rencontrées.",
      "Compter deux fois la zakât de la récolte du milieu : on la donne une seule fois."
    ],
    termes: [
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." },
      { ar: "وَسْق", translit: "wasq", def: "Mesure de volume : soixante sâʿ. Cinq wasq font le minimum des récoltes." }
    ],
    quiz: [
      { q: "Trois récoltes se chevauchent deux à deux : deux, trois et deux wasq. Sur quoi la zakât est-elle due ?", choix: ["Sur rien", "Sur celle du milieu", "Sur les deux premières", "Sur les trois"], bonne: 3, explication: "« مِثْلُ أَنْ يَكُونَ فِيهِ ثَلَاثَةٌ وَفِي كُلٍّ مِنْهُمَا وَسْقَانِ » (al-Dardīr) : on donne sur les trois." },
      { q: "Même cas, avec deux, deux et deux wasq. Que doit-on ?", choix: ["Une part sur six wasq", "Une part sur quatre wasq", "Rien", "Une part sur deux wasq"], bonne: 2, explication: "« وَلَوْ كَانَ كُلُّ وَاحِدٍ مِنْ الثَّلَاثَةِ وَسْقَيْنِ لَمْ تَجِبْ الزَّكَاةُ فِي الْجَمِيعِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu as semé trois cultures de légumes secs, et la troisième était en terre avant la première moisson. Tu récoltes deux wasq de chacune. Comment comptes-tu ?", choix: ["Les trois ensemble : six wasq", "Chacune à part", "Les deux premières seulement", "Les deux dernières seulement"], bonne: 0, explication: "« ضُمَّ الثَّلَاثَةُ بَعْضُهَا إلَى بَعْضٍ » (al-Ḥaṭṭāb) : elles se sont toutes rencontrées." },
      { q: "Tu as déjà donné la zakât des deux premières quand la troisième est prête. Ajoutes-tu celle du milieu à la troisième ?", choix: ["Oui, toujours", "Non : la troisième compte seule", "Oui, mais à moitié", "Seulement si elle est plus grande"], bonne: 1, explication: "« فَلَا يُضَمُّ الْوَسَطُ لَهُ وَيُزَكَّى وَحْدَهُ إنْ كَانَ فِيهِ نِصَابٌ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "282-284" },
    alertes: [
      "Texte : Mawāhib (569/833) porte « وَالْوَسَطُ قَدْ زَكَّاهُ مَعَ الثَّانِي » ; le milieu est lui-même le deuxième : lecture proposée, « مَعَ الْأَوَّلِ », comme ʿUlaysh le dit du même cas (21614/554) (n° 1594).",
      "Al-Ḥaṭṭāb donne d'abord l'exemple deux, trois et deux sans réserve, puis précise, d'après Ibn Rushd, que la troisième n'est pas soumise si l'on a déjà donné la zakât des deux premières. La fiche suit cette précision.",
      "Texte : ʿUlaysh (21614/554) répète « وَالثَّالِثُ بَعْدَ حَصَادِ الْأَوَّلِ » ; une seule fois suffit (n° 1595).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 450 (Shamela 21604, page 449) ; témoins : al-Kharashī et al-ʿAdawī (91/525) ; al-Mawwāq (21611/850–851) ; ʿUlaysh (21614/554) ; at-Tawḍīḥ (14442/826–827) ; Ibn ʿArafa (16968/479–480)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-267 */
  /* Unité 268 — zak-01-02-14b à -20 : ce que l'on n'additionne pas, ce que l'on compte, quand la zakât devient due */
  {
    id: "zak-01-02-14b",
    kitab: "zak", bab: "01", fasl: "02", ordre: 14,
    titre: "Mais la première ne s'ajoute pas à la troisième",
    titre_ar: "لَا أَوَّلٌ لِثَالِثٍ",
    objectif: "Savoir ce qui reste sans zakât quand trois récoltes se chevauchent deux à deux.",
    matn: "لَا أَوَّلٌ لِثَالِثٍ",
    regle_pratique: "On n'additionne pas la première et la troisième récolte si elles ne se sont jamais trouvées en terre ensemble. Si celle du milieu n'atteint cinq wasq ni avec l'une ni avec l'autre, rien n'est dû, même si le total des trois dépasse cinq wasq.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "La fiche précédente disait ce que l'on additionne ; celle-ci dit où l'on s'arrête. La troisième culture a été semée après la moisson de la première : elles n'ont pas partagé la même « année ». On pourrait vouloir les relier par celle du milieu, qui a connu les deux. Khalīl refuse : ce lien ne se transmet pas. Avec deux, deux et deux wasq, on a six wasq en tout, mais jamais plus de quatre dans un même calcul. Rien n'est dû. Avec deux, deux et trois, le milieu et la troisième font cinq : la zakât est due sur ces deux-là. La première reste seule, avec ses deux wasq. On ne donne rien pour elle.",
    aqwal: [
      { auteur: "Al-Lakhmī et Ibn Rushd (par al-Kharashī et Ibn ʿArafa)", avis: "Si le milieu ne suffit avec aucune des deux autres, rien n'est dû sur les trois.", statut: "non_precise" },
      { auteur: "Avis déduit par Ibn Bashīr (dans Mawāhib)", avis: "On donnerait sur les trois, puisque celle du milieu les relie.", statut: "qawl" },
      { auteur: "Ibn ʿArafa (par al-Dardīr)", avis: "Si la première et le milieu font cinq wasq, on donne aussi sur la troisième. Si ce sont le milieu et la troisième, on ne donne rien sur la première.", statut: "rajih" }
    ],
    muatamad: "Confirmé : « إذَا لَمْ يَكُنْ فِي الْوَسَطِ مَعَ كُلٍّ مِنْهُمَا عَلَى الْبَدَلِيَّةِ نِصَابٌ » (al-Dardīr) : alors, on n'ajoute pas. Pour trois, deux et deux wasq, al-Dardīr signale que l'avis d'Ibn ʿArafa a été jugé plus fort.",
    tarjih_hattab: null,
    tanbihat: [
      "Tout dépend de l'ordre des semailles. Si la troisième a été semée avant la moisson de la première, elles se sont rencontrées, et l'on additionne les trois (al-Dasūqī)."
    ],
    divergences: [
      "Trois, deux et deux wasq : rien sur la troisième (al-Ḥaṭṭāb, al-Dardīr), ou la zakât aussi sur elle (Ibn ʿArafa)."
    ],
    exemple: "Nabil récolte cent vingt sâʿ de fèves, puis cent vingt de lentilles, puis cent vingt de pois chiches. Chaque culture n'a rencontré que la suivante. Deux à deux, il n'arrive qu'à deux cent quarante. Il ne doit rien, bien que le tout fasse trois cent soixante.",
    erreurs_frequentes: [
      "Faire le total de l'année sans regarder quelles cultures se sont rencontrées.",
      "Refuser d'additionner les trois quand elles ont toutes été en terre ensemble."
    ],
    termes: [
      { ar: "وَسْق", translit: "wasq", def: "Mesure de volume : soixante sâʿ. Cinq wasq font le minimum des récoltes." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Pourquoi n'ajoute-t-on pas la première à la troisième ?", choix: ["Elles n'ont pas le même prix", "Elles viennent d'une même terre", "Elles ne se sont pas rencontrées en terre", "La première est toujours plus petite"], bonne: 2, explication: "La troisième a été semée « بَعْدَ حَصَادِ الْأَوَّلِ » (al-Dardīr)." },
      { q: "Deux, deux et trois wasq, qui se chevauchent deux à deux. Sur quoi donne-t-on ?", choix: ["Sur les deux dernières", "Sur les trois", "Sur la première seulement", "Sur rien"], bonne: 0, explication: "« وَجَبَتْ فِي الثَّانِي وَالثَّالِثِ لَا فِي الْأَوَّلِ » (al-Ḥaṭṭāb)." },
      { q: "Que fait Ibn ʿArafa du cas « trois, deux et deux » ?", choix: ["Il n'impose rien", "Il ne compte que la première", "Il ne compte que la dernière", "Il donne aussi la zakât sur la troisième"], bonne: 3, explication: "« إنْ كَمُلَ مَعَ الْأَوَّلِ زُكِّيَ الثَّالِثُ مَعَهُمَا » (Ibn ʿArafa, par al-Dardīr)." },
      { q: "Mise en situation : trois récoltes de deux cents, cinquante et deux cents sâʿ se chevauchent deux à deux. Que dois-tu ?", choix: ["Une part sur quatre cent cinquante", "Rien", "Une part sur deux cent cinquante", "Une part sur quatre cents"], bonne: 1, explication: "Deux cents et cinquante font deux cent cinquante, des deux côtés : c'est moins de trois cents." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "282-283" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; al-Ḥaṭṭāb traite le cas au segment précédent. Al-Dardīr imprime « أَوَّلُ » avec un seul signe (n° 1573).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 450 (Shamela 21604, page 449) ; témoins : al-Kharashī et al-ʿAdawī (91/525) ; al-Mawwāq (21611/851–852) ; ʿUlaysh (21614/554) ; at-Tawḍīḥ (14442/826–827) ; Ibn ʿArafa (16968/480)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-14c",
    kitab: "zak", bab: "01", fasl: "02", ordre: 14,
    titre: "On n'ajoute au blé ni l'ʿalas, ni le millet, ni le sorgho, ni le riz : chacun compte à part",
    titre_ar: "لَا لِعَلَسٍ وَدُخْنٍ وَذُرَةٍ وَأُرْزٍ وَهِيَ أَجْنَاسٌ",
    objectif: "Savoir quelles céréales ne s'additionnent avec aucune autre.",
    matn: "لَا لِعَلَسٍ وَدُخْنٍ وَذُرَةٍ وَأُرْزٍ وَهِيَ أَجْنَاسٌ",
    regle_pratique: "L'ʿalas, le millet, le sorgho et le riz comptent chacun à part. On ne les ajoute ni au blé, ni entre eux : chacun doit atteindre seul cinq wasq.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Blé, orge et soult forment une famille. Ces quatre grains, eux, n'ont pas de famille. Al-Kharashī en donne la raison : leurs usages sont trop éloignés. On en parle surtout à cause de l'عَلَس (ʿalas), un grain long, cultivé au Yémen, qui ressemble au blé. En Andalousie, on l'appelait ashqâliya. Il servait de fourrage aux bœufs, et de nourriture aux gens dans les temps durs. À le voir, on l'ajouterait volontiers au blé. C'était d'ailleurs l'avis de Mālik et de la plupart de ses élèves. Mais Khalīl suit ici Ibn al-Qāsim : l'ʿalas compte seul.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, Ibn Wahb et Aṣbagh (par al-Dasūqī)", avis: "On n'ajoute pas l'ʿalas au blé.", statut: "mashhur" },
      { auteur: "Mālik et tous ses élèves sauf Ibn al-Qāsim, d'après Ibn Ḥabīb (dans at-Tawḍīḥ)", avis: "On ajoute l'ʿalas au blé. Ibn Yūnus le choisit, et at-Tawḍīḥ le trouve plus proche.", statut: "qawl" },
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Le millet, le riz et le sorgho sont des espèces séparées : on ne les additionne ni entre eux ni avec d'autres.", statut: "mashhur" },
      { auteur: "Avis déduit par al-Bājī d'une parole d'Ibn Wahb (dans at-Tawḍīḥ)", avis: "On additionne le millet, le riz et le sorgho entre eux.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَهِيَ) فِي نَفْسِهَا (أَجْنَاسٌ) لَا يُضَمُّ بَعْضُهَا لِبَعْضٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "L'ʿalas : Khalīl suit Ibn al-Qāsim dans son Mukhtaṣar ; dans at-Tawḍīḥ, son autre livre, il trouvait l'avis de Mālik plus proche (al-Dasūqī)."
    ],
    exemple: "Moussa récolte deux cents sâʿ de riz et deux cents de sorgho. Il en a quatre cents en tout, mais aucun des deux n'atteint trois cents. Il ne doit rien.",
    erreurs_frequentes: [
      "Additionner toutes les céréales, comme si elles formaient une seule famille.",
      "Croire que le riz n'est pas soumis à la zakât : il l'est, s'il atteint seul cinq wasq."
    ],
    termes: [
      { ar: "عَلَس", translit: "ʿalas", def: "Céréale au grain long, qui ressemble au blé et que l'on garde dans son enveloppe." },
      { ar: "دُخْن", translit: "doukhn", def: "Millet." },
      { ar: "ذُرَة", translit: "dhoura", def: "Sorgho." },
      { ar: "أُرْز", translit: "ourz", def: "Riz." }
    ],
    quiz: [
      { q: "Peut-on ajouter du riz à du blé pour atteindre cinq wasq ?", choix: ["Non", "Oui, toujours", "Oui, si le riz est décortiqué", "Oui, si on les vend ensemble"], bonne: 0, explication: "« لَا لِعَلَسٍ وَدُخْنٍ وَذُرَةٍ وَأُرْزٍ » (Khalīl)." },
      { q: "Qui suit Khalīl au sujet de l'ʿalas ?", choix: ["Ibn Kināna", "Ibn Yūnus", "Ibn Ḥabīb", "Ibn al-Qāsim"], bonne: 3, explication: "« هُوَ قَوْلُ ابْنِ الْقَاسِمِ وَابْنِ وَهْبٍ وَأَصْبَغَ » (al-Dasūqī)." },
      { q: "Pourquoi ces grains comptent-ils à part ?", choix: ["Ils sont plus chers", "Leurs usages sont éloignés", "Ils poussent sans eau", "Ils viennent de loin"], bonne: 1, explication: "« لِتَبَاعُدِ مَنَافِعِهَا » (al-Kharashī)." },
      { q: "Mise en situation : tu récoltes trois cent vingt sâʿ de sorgho et cent de millet, sous la pluie. Que donnes-tu ?", choix: ["Rien", "Quarante-deux sâʿ", "Trente-deux sâʿ de sorgho", "Dix sâʿ de millet"], bonne: 2, explication: "Le sorgho atteint seul le minimum, le millet non : « لَا يُضَمُّ بَعْضُهَا إلَى بَعْضٍ » (al-Mudawwana, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "282-284" },
    alertes: [
      "Segment absent du « ص » de Mawāhib, et non commenté par al-Ḥaṭṭāb : la fiche suit al-Dardīr et les témoins ; la référence est celle des segments voisins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 450 (Shamela 21604, page 449) ; témoins : al-Kharashī et al-ʿAdawī (91/525) ; al-Mawwāq (21611/852) ; ʿUlaysh (21614/554) ; at-Tawḍīḥ (14442/825) ; Ibn ʿArafa (16968/478–479)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-15",
    kitab: "zak", bab: "01", fasl: "02", ordre: 15,
    titre: "Le sésame, la graine de radis et le carthame suivent la règle de l'olive ; le lin, non",
    titre_ar: "وَالسِّمْسِمُ وَبِزْرُ الْفُجْلِ وَالْقُرْطُمُ كَالزَّيْتُونِ لَا الْكَتَّانِ",
    objectif: "Savoir quelles graines à huile sont soumises à la zakât, et comment les compter.",
    matn: "وَالسِّمْسِمُ وَبِزْرُ الْفُجْلِ وَالْقُرْطُمُ كَالزَّيْتُونِ لَا الْكَتَّانِ",
    regle_pratique: "Le sésame, la graine de radis rouge et le carthame sont soumis à la zakât, comme l'olive, dès que les graines atteignent cinq wasq. Chacun compte à part. La graine de lin n'y est pas soumise.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "« Comme l'olive » : en quoi ? Al-Ḥaṭṭāb le précise. On mesure les graines, et non l'huile. Si elles atteignent cinq wasq, on donne un dixième ou un vingtième de l'huile, qu'il y en ait peu ou beaucoup. Mais « comme l'olive » ne veut pas dire « avec l'olive ». Ces récoltes ne forment pas une famille : on ne les additionne pas. Trois wasq d'olives et deux de sésame ne font pas cinq. Et le lin ? Il donne bien de l'huile. Mais ni sa graine ni son huile ne sont une nourriture, dit al-Kharashī : rien n'est dû. Le radis rouge, enfin : c'est sa graine que l'on presse. Le radis blanc ne donne pas d'huile, et sa graine n'est pas soumise à la zakât.",
    aqwal: [
      { auteur: "Mālik, transmis par Ibn al-Qāsim (dans Mawāhib)", avis: "La zakât est due sur la graine de radis et le carthame, et non sur le lin.", statut: "mashhur" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Il paraît plus clair que le carthame n'y est pas soumis.", statut: "qawl" },
      { auteur: "Al-Lakhmī (dans Mawāhib)", avis: "Pas de zakât sur le sésame au Maghreb, car on ne l'y utilise que comme remède. Al-Jazūlī : la vérité est qu'il y est soumis partout.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « كَالزَّيْتُونِ) فِي وُجُوبِ الزَّكَاةِ » et, pour le lin, « فَلَا زَكَاةَ فِيهِ وَلَا فِي زَيْتِهِ » (al-Dardīr).",
    tarjih_hattab: "Il explique la comparaison : même minimum et même façon de donner que l'olive, sans former avec elle une seule famille.",
    tanbihat: [
      "Une graine de radis qui ne donne pas d'huile n'est pas soumise à la zakât. On ne la traite pas comme les olives sans huile, car elle ne se mange pas (Abū al-Ḥasan, dans Mawāhib).",
      "Pour le sésame et le carthame, donner des graines au lieu d'huile suffit (fiche 06)."
    ],
    divergences: [],
    exemple: "Oumar récolte trois cent quarante sâʿ de sésame, arrosé par la pluie, et cent sâʿ de graines de lin. Il donne un dixième de l'huile de sésame. Pour le lin, il ne donne rien.",
    erreurs_frequentes: [
      "Additionner olives et sésame parce que l'on en tire de l'huile.",
      "Croire que toute plante à huile est soumise à la zakât."
    ],
    termes: [
      { ar: "سِمْسِم", translit: "simsim", def: "Sésame, appelé aussi « djouldjoulân »." },
      { ar: "قُرْطُم", translit: "qourtoum", def: "Graine de carthame, dont on tire de l'huile." },
      { ar: "كَتَّان", translit: "kattân", def: "Lin." }
    ],
    quiz: [
      { q: "La graine de lin est-elle soumise à la zakât ?", choix: ["Oui, comme l'olive", "Non, ni elle ni son huile", "Oui, son huile seulement", "Oui, si on la vend"], bonne: 1, explication: "« فَلَا زَكَاةَ فِيهِ وَلَا فِي زَيْتِهِ » (al-Dardīr)." },
      { q: "Mise en situation : tu as cent quatre-vingts sâʿ d'olives et cent vingt de sésame. Que dois-tu ?", choix: ["Une part de l'huile des deux", "Une part des olives seulement", "Rien : on ne les additionne pas", "Une part du sésame seulement"], bonne: 2, explication: "C'est l'exemple d'al-Lakhmī, trois wasq et deux : « لَمْ تَجِبْ فِي ذَلِكَ زَكَاةٌ » (par al-Mawwāq)." },
      { q: "Que mesure-t-on pour savoir si le minimum est atteint ?", choix: ["Les graines", "L'huile", "La surface du champ", "Le prix de vente"], bonne: 0, explication: "« إذَا بَلَغَ كَيْلُ حَبِّ كُلِّ وَاحِدٍ خَمْسَةَ أَوْسُقٍ » (al-Ḥaṭṭāb)." },
      { q: "Pourquoi la graine du radis blanc n'est-elle pas soumise ?", choix: ["Elle est trop petite", "Elle est amère", "Elle est rare", "Elle ne donne pas d'huile"], bonne: 3, explication: "« وَالْفُجْلُ الْأَبْيَضُ لَا زَيْتَ لِحَبِّهِ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "280, 284" },
    alertes: [
      "Texte : Mawāhib (569/834), citant al-Lakhmī, porte « الزَّيْتُونُ أَجْنَاسٌ » ; lire « الزُّيُوتُ », « les huiles sont des espèces différentes », d'après al-Mawwāq (21611/853), « الزُّيُوتُ أَصْنَافٌ » (n° 1596).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 450 (Shamela 21604, page 449) ; témoins : al-Kharashī et al-ʿAdawī (91/525–526) ; al-Mawwāq (21611/852–853) ; ʿUlaysh (21614/555)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-16",
    kitab: "zak", bab: "01", fasl: "02", ordre: 16,
    titre: "On compte l'enveloppe du riz et de l'ʿalas",
    titre_ar: "وَحُسِبَ قِشْرُ الْأُرْزِ وَالْعَلَسِ",
    objectif: "Savoir s'il faut décortiquer le riz avant de le mesurer.",
    matn: "وَحُسِبَ قِشْرُ الْأُرْزِ وَالْعَلَسِ",
    regle_pratique: "On mesure le riz et l'ʿalas avec leur enveloppe. S'ils atteignent ainsi cinq wasq, la zakât est due, même si le grain décortiqué en fait moins.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "On a vu que l'on retire la paille et la gousse avant de mesurer (fiche 05b). Pourquoi pas l'enveloppe du riz ? Parce que l'on garde le riz dedans. Elle le protège au grenier ; elle fait partie de ce que l'on range. L'enveloppe de l'orge suit la même règle (al-Dardīr), et la petite peau des fèves, des pois chiches et des lentilles aussi (ʿUlaysh). Prenons un riz qui remplit cinq wasq avec son enveloppe, et quatre sans elle. La zakât est due. On la donne comme on veut : un dixième du riz tel quel, ou un dixième du riz décortiqué.",
    aqwal: [
      { auteur: "Avis rapporté sans attribution (al-Dasūqī)", avis: "On ne peut donner que du riz avec son enveloppe. Al-Dasūqī l'écarte.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَوْ كَانَ الْأَرُزُّ مَقْشُورًا أَرْبَعَةَ أَوْسُقٍ فَإِنْ كَانَ بِقِشْرِهِ خَمْسَةَ أَوْسُقٍ زُكِّيَ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "On ne relève pas le minimum à cause de l'enveloppe (al-Ḥaṭṭāb). Al-Qarāfī compare avec le noyau de la datte, que l'on ne retire pas non plus ; les shafiites sont d'un autre avis (al-Mawwāq)."
    ],
    divergences: [
      "Bahrām, dans deux de ses commentaires, comprenait que l'on calcule l'enveloppe pour la retirer. On le lui a reproché, et son grand commentaire dit le contraire (al-Ḥaṭṭāb)."
    ],
    exemple: "Mariama récolte trois cents sâʿ de riz avec son enveloppe, sous la pluie. Décortiqué, il en ferait deux cent quarante. La zakât est due. Elle donne trente sâʿ de riz avec enveloppe, ou vingt-quatre de riz décortiqué.",
    erreurs_frequentes: [
      "Décortiquer le riz, puis se croire au-dessous du minimum.",
      "Compter aussi la paille ou la gousse des fèves : celles-ci, on les retire."
    ],
    termes: [
      { ar: "أُرْز", translit: "ourz", def: "Riz." },
      { ar: "عَلَس", translit: "ʿalas", def: "Céréale au grain long, qui ressemble au blé et que l'on garde dans son enveloppe." }
    ],
    quiz: [
      { q: "Pourquoi compte-t-on l'enveloppe du riz ?", choix: ["Elle se mange", "Elle est lourde", "On le garde avec elle", "Elle se vend à part"], bonne: 2, explication: "« قِشْرُ الْأُرْزِ وَالْعَلَسِ) الَّذِي يُخْزَنَانِ بِهِ » (al-Dardīr)." },
      { q: "Mise en situation : ton riz fait trois cent dix sâʿ avec l'enveloppe et deux cent cinquante sans elle. Que fais-tu ?", choix: ["Tu ne dois rien", "Tu dois la zakât", "Tu attends l'année suivante", "Tu retires l'enveloppe et recommences"], bonne: 1, explication: "« فَإِنْ كَانَ بِقِشْرِهِ خَمْسَةَ أَوْسُقٍ زُكِّيَ » (al-Dasūqī)." },
      { q: "Peut-on donner du riz décortiqué ?", choix: ["Non, jamais", "Oui, mais le double", "Seulement à un voyageur", "Oui, comme du riz avec son enveloppe"], bonne: 3, explication: "« بَعْدَ قَشْرِهِ، أَوْ عُشْرُهُ أَوْ نِصْفُهُ بِقِشْرِهِ » (al-Kharashī) : les deux sont acceptés." },
      { q: "Faut-il un minimum plus élevé pour le riz, à cause de son enveloppe ?", choix: ["Non, toujours cinq wasq", "Oui, dix wasq", "Oui, six wasq", "Cela dépend du pays"], bonne: 0, explication: "« وَلَا يُزَادُ فِي النِّصَابِ لِأَجْلِهِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "284" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 450–451 (Shamela 21604, pages 449–450) ; témoins : al-Kharashī et al-ʿAdawī (91/526) ; al-Mawwāq (21611/845, 854) ; ʿUlaysh (21614/555)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-17",
    kitab: "zak", bab: "01", fasl: "02", ordre: 17,
    titre: "On compte aussi ce que l'on a donné, et ce qui a servi à payer les ouvriers",
    titre_ar: "وَمَا تَصَدَّقَ بِهِ وَاسْتَأْجَرَ قَتًّا",
    objectif: "Savoir ce qu'il faut ajouter à la récolte rentrée avant de calculer la zakât.",
    matn: "وَمَا تَصَدَّقَ بِهِ وَاسْتَأْجَرَ قَتًّا",
    regle_pratique: "Avant de calculer, on ajoute à la récolte rentrée ce que l'on en a mangé, donné ou utilisé pour payer les ouvriers depuis qu'elle est mûre. On laisse de côté les toutes petites quantités.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Ce que l'on a donné en aumône ordinaire, ou sans intention précise, ne peut pas être compté ensuite comme zakât (al-Bayān, dans Mawāhib)."
    },
    explication: "Entre le champ et le grenier, une récolte diminue. On en offre aux voisins et l'on paie les moissonneurs avec des gerbes, قَتّ (qatt). La zakât, elle, était déjà due sur tout ce grain, puisqu'il était mûr. On le remet donc dans le compte. Peu importe la façon de payer : des gerbes, une mesure de grain, ou un tiers de la récolte. Al-Dasūqī pose trois limites. Ce que l'on a donné avant la maturité ne compte pas. Une quantité négligeable non plus. Et si l'on a donné tout le champ aux pauvres, on ne doit rien de plus. Une dernière chose : si, en donnant, on avait l'intention de payer sa zakât, c'est fait pour cette part.",
    aqwal: [
      { auteur: "Mālik (dans Mawāhib)", avis: "On compte tout ce que l'on a mangé, offert, donné en aumône ou en fourrage après la maturité, sauf ce qui est négligeable.", statut: "non_precise" },
      { auteur: "Al-Layth et ash-Shāfiʿī (dans Mawāhib)", avis: "On ne compte pas ce que l'on a mangé frais.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb ; aussi transmis de Mālik (dans Mawāhib)", avis: "On le compte pour les grains, et non pour les fruits.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « عَلَى الْفُقَرَاءِ أَوْ أَهْدَاهُ أَوْ وَهَبَهُ لِأَحَدٍ بَعْدَ الْإِفْرَاكِ إنْ لَمْ يَنْوِ بِمَا تَصَدَّقَ بِهِ الزَّكَاةَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Si l'on a donné avec l'intention de la zakât sans connaître la quantité, on n'en retient que ce dont on est sûr (al-Ḥaṭṭāb).",
      "Les glaneurs : ce que ramassent ceux qui accompagnent les moissonneurs compte, car c'est une forme de salaire. Ce que l'on abandonne dans le champ pour n'y plus revenir ne compte pas, et appartient à qui le ramasse (Abū al-Ḥasan, dans Mawāhib et al-Dasūqī).",
      "Ce que l'on doit céder aux gens du pouvoir ne compte pas : c'est comme une perte (al-Burzulī, par al-Mawwāq)."
    ],
    divergences: [],
    exemple: "Abdel rentre deux cent soixante-dix sâʿ de blé, arrosé par la pluie. Il a payé ses moissonneurs avec quarante sâʿ, pris sur ce blé. Le vrai total est de trois cent dix. Il dépasse trois cents, et donne trente et un sâʿ.",
    erreurs_frequentes: [
      "Ne compter que ce qui arrive au grenier.",
      "Donner des sacs à un ami pauvre, puis décider après coup que c'était la zakât."
    ],
    termes: [
      { ar: "قَتّ", translit: "qatt", def: "Gerbes : bottes de tiges liées au moment de la moisson." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Tu as payé tes moissonneurs avec une partie du blé. Que fais-tu pour la zakât ?", choix: ["Tu retires cette part du calcul", "Les moissonneurs la paient", "Tu la comptes à moitié", "Tu ajoutes cette part au calcul"], bonne: 3, explication: "« يُحْسَبُ عَلَيْهِ جَمِيعُ مَا اسْتَأْجَرَ بِهِ فِي حَصَادِهِ » (al-Ḥaṭṭāb)." },
      { q: "Tu as offert un panier de blé encore vert, bien avant sa maturité. Le comptes-tu ?", choix: ["Non", "Oui, en entier", "Oui, à moitié", "Oui, si c'est à un parent"], bonne: 0, explication: "« فَلَا يُحْسَبُ مَا كَانَ مِنْ ذَلِكَ قَبْلَ أَنْ يُفْرِكَ » (Mālik, dans Mawāhib)." },
      { q: "Mise en situation : après la moisson, tu as donné vingt sâʿ à un pauvre, comme simple aumône. Un mois plus tard, tu calcules ta zakât. Que fais-tu de ces vingt sâʿ ?", choix: ["Tu les déduis de ta zakât", "Tu les oublies", "Tu les ajoutes à la récolte, sans les déduire de la zakât", "Tu les lui redemandes"], bonne: 2, explication: "« وَلَا يَجُوزُ لَهُ أَنْ يَحْسِبَهُ مِنْ زَكَاتِهِ إذَا نَوَى بِهِ صَدَقَةَ التَّطَوُّعِ » (al-Bayān, dans Mawāhib)." },
      { q: "Tu as donné une poignée de grains à un enfant. La comptes-tu ?", choix: ["Oui, tout se compte", "Non, c'est négligeable", "Oui, au double", "Oui, si l'enfant est riche"], bonne: 1, explication: "« إلَّا الشَّيْءَ التَّافِهَ الْيَسِيرَ » (Mālik, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "284-285" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 451 (Shamela 21604, page 450) ; témoins : al-Kharashī et al-ʿAdawī (91/526) ; al-Mawwāq (21611/854–855) ; ʿUlaysh (21614/555)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-18",
    kitab: "zak", bab: "01", fasl: "02", ordre: 18,
    titre: "Mais non ce que mange la bête pendant qu'elle bat le grain",
    titre_ar: "لَا أُكُلَ دَابَّةٍ فِي دَرْسِهَا",
    objectif: "Savoir quelles pertes on ne compte pas.",
    matn: "لَا أُكُلَ دَابَّةٍ فِي دَرْسِهَا",
    regle_pratique: "On ne compte pas ce que les bêtes mangent pendant qu'elles battent le grain. On compte ce qu'on leur en donne à manger en dehors de ce travail.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien n'est dû sur ce que la bête a mangé en travaillant."
    },
    explication: "Autrefois, on battait le blé en faisant marcher des bœufs ou des ânes sur les épis. En marchant, la bête baisse la tête et mange. Comment l'en empêcher ? On ne le peut guère. La règle en tient compte : cette perte ressemble à ce que prennent les oiseaux et les bêtes sauvages, ou à ce qu'emporte l'orage (Ibn Rushd). Personne ne la choisit, donc on ne la compte pas. Il en va autrement au repos. Là, c'est le propriétaire qui nourrit sa bête avec son grain. Il a choisi de le faire : il le compte, comme ce qu'il mange lui-même.",
    aqwal: [
      { auteur: "Mālik, transmis par Ibn al-Qāsim (par al-Mawwāq)", avis: "Rien pour ce que mangent les bêtes et les bœufs pendant le battage.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فِي) حَالِ (دَرْسِهَا) وَأَمَّا مَا تَأْكُلُهُ حَالَ اسْتِرَاحَتِهَا فَيُحْسَبُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On n'est pas obligé de museler la bête pendant ce travail, car cela lui fait du tort (ʿUlaysh).",
      "La bête urine parfois sur le grain qu'elle foule. C'est pardonné : on n'a pas à laver le grain (al-Ujhūrī, par al-Dasūqī)."
    ],
    divergences: [],
    exemple: "Les deux bœufs de Tahar battent son orge toute la journée et en mangent un peu. Il ne s'en soucie pas. Le soir, il leur verse six sâʿ de cette orge dans l'auge : ceux-là, il les note, pour les ajouter à sa récolte.",
    erreurs_frequentes: [
      "Estimer ce que la bête a mangé en travaillant, pour l'ajouter au compte.",
      "Ne pas compter le grain que l'on donne soi-même aux bêtes."
    ],
    termes: [
      { ar: "دِرَاس", translit: "dirâs", def: "Foulage, battage du grain sur l'aire." }
    ],
    quiz: [
      { q: "Pourquoi ne compte-t-on pas ce que mange la bête qui bat le grain ?", choix: ["Elle mange très peu", "Elle appartient aux pauvres", "On ne peut guère l'éviter", "Le grain est déjà abîmé"], bonne: 2, explication: "« لِمَشَقَّةِ التَّحَرُّزِ مِنْهُ » (al-Dasūqī, al-Kharashī)." },
      { q: "À quoi Ibn Rushd compare-t-il cette perte ?", choix: ["À un vol", "À une aumône", "À un salaire", "À ce que mangent les bêtes sauvages"], bonne: 3, explication: "« بِمَنْزِلَةِ مَا أَكَلَتْهُ الْوُحُوشُ أَوْ ذَهَبَ بِأَمْرٍ مِنْ السَّمَاءِ » (dans Mawāhib)." },
      { q: "Mise en situation : le soir, tu donnes à ton âne dix sâʿ de la récolte que tu viens de battre. Que fais-tu ?", choix: ["Tu ne les comptes pas", "Tu les ajoutes à la récolte", "Tu les déduis de la zakât", "Tu les remplaces par du foin"], bonne: 1, explication: "« وَأَمَّا مَا تَأْكُلُهُ حَالَ اسْتِرَاحَتِهَا فَيُحْسَبُ » (al-Dardīr)." },
      { q: "Doit-on museler la bête pendant le battage ?", choix: ["Non, cela lui fait du tort", "Oui, toujours", "Oui, si le grain est cher", "Oui, si l'on est pauvre"], bonne: 0, explication: "« وَلَا يَجِبُ تَكْمِيمُهَا؛ لِأَنَّهُ يَضُرُّهَا » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "285" },
    alertes: [
      "Le « ص » de Mawāhib et ʿUlaysh vocalisent « أَكْلَ » ; al-Dardīr précise « أُكُلَ », « ce qui est mangé » (n° 1574).",
      "Texte : al-Dasūqī (21604/450) et al-ʿAdawī (91/526) portent « لِأَنَّهُ يَضْرِبُهَا », « car il la frappe » ; lire « لِأَنَّهُ يَضُرُّهَا », « car cela lui fait du tort », comme ʿUlaysh (21614/555) (n° 1597).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 451 (Shamela 21604, page 450) ; témoins : al-Kharashī et al-ʿAdawī (91/526) ; al-Mawwāq (21611/854) ; ʿUlaysh (21614/555)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-19",
    kitab: "zak", bab: "01", fasl: "02", ordre: 19,
    titre: "La zakât devient due quand le grain est formé et que le fruit mûrit",
    titre_ar: "وَالْوُجُوبُ بِإِفْرَاكِ الْحَبِّ وَطِيبِ الثَّمَرِ",
    objectif: "Reconnaître le moment à partir duquel une récolte est soumise à la zakât.",
    matn: "وَالْوُجُوبُ بِإِفْرَاكِ الْحَبِّ وَطِيبِ الثَّمَرِ",
    regle_pratique: "La zakât devient due quand le grain est formé et n'a plus besoin d'eau, et quand le fruit commence à mûrir. On la donne plus tard, une fois la récolte séchée et nettoyée.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Ce que l'on mange ou donne avant ce moment ne compte pas ; ce que l'on mange ou donne après entre dans le calcul (Ibn Rushd, dans Mawāhib)."
    },
    explication: "Il faut distinguer deux moments. Celui où la zakât devient due : le grain est formé et n'attend plus d'eau. C'est l'إِفْرَاك (ifrâk). Pour les fruits, on regarde un signe : la datte prend sa couleur, le raisin devient doux, l'olive noircit ou presque. Puis celui où on la donne : après la moisson, quand tout est sec. Le Coran dit : « donnez-en le droit le jour de sa récolte ». Ce verset parle du second moment, répond al-Dasūqī, et ne contredit pas le premier. À quoi sert de connaître le premier ? À savoir qui doit la zakât. Si le champ est vendu, donné ou hérité, tout dépend de la date : avant la maturité, ou après.",
    aqwal: [
      { auteur: "Mālik (dans Mawāhib)", avis: "La zakât est due dès que les dattes se colorent, que le raisin est mûr, que l'olive noircit ou presque, et que le grain est formé et se passe d'eau.", statut: "mashhur" },
      { auteur: "Ibn Maslama (dans Mawāhib)", avis: "Elle n'est due qu'à la moisson ou à la cueillette.", statut: "qawl" },
      { auteur: "Al-Mughīra (dans Mawāhib)", avis: "Pour les fruits, elle n'est due qu'après leur estimation sur l'arbre.", statut: "qawl" },
      { auteur: "Al-Ujhūrī (par al-Dasūqī)", avis: "Pour les grains, elle n'est due que lorsqu'ils sont secs. Al-Dasūqī rapporte d'al-Bunānī que c'est faible.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَالْمُعْتَمَدُ أَنَّ الْوُجُوبَ بِالْإِفْرَاكِ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb relève une difficulté : on dit que la zakât est due quand la récolte peut être vendue ; or le grain ne se vend qu'une fois sec. Il propose deux réponses : ou bien « formé » veut dire ici « sec », ou bien le grain formé suffit, car une vente faite à ce stade n'est pas annulée.",
      "Donner la zakât entre la maturité et la cueillette est valable, selon le mashhûr ; selon Ibn Maslama, cela ne compte pas (dans Mawāhib)."
    ],
    divergences: [
      "Al-Kharashī explique « formé » par « sec » ; al-ʿAdawī, dans sa note, revient au sens propre du mot et le dit muʿtamad."
    ],
    exemple: "Les raisins de Selma commencent à être doux le 20 août. Le 10, elle en avait cueilli un panier pour ses voisins : elle ne le compte pas. Le 30, elle en donne trois caisses à sa sœur : elle les note, car la zakât était déjà due.",
    erreurs_frequentes: [
      "Donner la zakât sur des grains encore humides, sans estimer ce qu'il en restera.",
      "Croire que rien n'est dû tant que la moisson n'est pas faite."
    ],
    termes: [
      { ar: "إِفْرَاك", translit: "ifrâk", def: "Moment où le grain est formé, bon à manger, et n'a plus besoin d'eau." }
    ],
    quiz: [
      { q: "Quand la zakât du blé devient-elle due ?", choix: ["Le jour des semailles", "Quand on le vend", "Un an après les semailles", "Quand le grain est formé et n'a plus besoin d'eau"], bonne: 3, explication: "« وَأَفْرَكَ الزَّرْعُ وَاسْتَغْنَى عَنْ الْمَاءِ وَجَبَتْ فِيهِ الزَّكَاةُ » (Mālik, dans Mawāhib)." },
      { q: "Et celle des dattes ?", choix: ["Quand le palmier fleurit", "Quand elles prennent leur couleur", "Quand elles sont en caisse", "Quand elles tombent"], bonne: 1, explication: "« كَزَهْوِ ثَمَرِ النَّخْلِ وَظُهُورِ حَلَاوَةِ الْكَرْمِ » (al-Dardīr)." },
      { q: "Mise en situation : ton blé est formé depuis une semaine. Tu en coupes et tu en offres vingt sâʿ. Les comptes-tu ?", choix: ["Oui", "Non, il n'est pas moissonné", "Non, c'est un cadeau", "Oui, à moitié"], bonne: 0, explication: "La zakât était déjà due : « يَجِبُ عَلَيْهِ أَنْ يُحْصِيَ ذَلِكَ كُلَّهُ » (Mālik, dans Mawāhib)." },
      { q: "Le verset parle du « jour de sa récolte ». Comment al-Dasūqī le comprend-il ?", choix: ["La zakât n'existe pas avant", "Il parle des fruits seulement", "Il fixe le jour où l'on donne", "Il est réservé aux pauvres"], bonne: 2, explication: "« فَالْوُجُوبُ بِالْإِفْرَاكِ وَإِنْ كَانَ الْإِخْرَاجُ بَعْدَ الْيُبْسِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "285-287" },
    alertes: [
      "Le « ص » de Mawāhib porte « أَوْ طِيبِ » ; le matn suit les autres textes (n° 1575).",
      "Verset cité : al-Anʿām, 141. Les savants divergent sur ce « droit » : la zakât, ou autre chose (Ibn ʿAbd al-Salām, dans Mawāhib).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 451 (Shamela 21604, page 450) ; témoins : al-Kharashī et al-ʿAdawī (91/526) ; al-Mawwāq (21611/855) ; ʿUlaysh (21614/555–556) ; at-Tawḍīḥ (14442/827) ; Ibn ʿArafa (16968/480)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-20",
    kitab: "zak", bab: "01", fasl: "02", ordre: 20,
    titre: "Le propriétaire meurt avant ce moment : l'héritier dont la part est trop petite ne doit rien",
    titre_ar: "فَلَا شَيْءَ عَلَى وَارِثٍ قَبْلَهُمَا لَمْ يَصِرْ لَهُ نِصَابٌ",
    objectif: "Savoir qui doit la zakât d'un champ quand son propriétaire vient de mourir.",
    matn: "فَلَا شَيْءَ عَلَى وَارِثٍ قَبْلَهُمَا لَمْ يَصِرْ لَهُ نِصَابٌ",
    regle_pratique: "Si le propriétaire meurt avant que la récolte soit mûre, chaque héritier regarde sa propre part : au-dessous de cinq wasq, il ne doit rien. S'il meurt après, la zakât est due sur l'ensemble, dès que celui-ci atteint cinq wasq.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "C'est ici que la date de la maturité sert. Avant elle, la zakât n'est pas encore due. Le champ passe aux héritiers, et la récolte mûrit chez eux. On compte donc par personne : celui dont la part atteint cinq wasq donne sa zakât, les autres non. Après elle, la zakât était déjà due du vivant du propriétaire. Sa mort n'y change rien : on la prend sur toute la récolte, puis on partage le reste. Al-Dasūqī donne un exemple. Un homme laisse un frère né de la même mère et un oncle paternel. Le champ donne six wasq. Le frère en reçoit un, l'oncle cinq. Si l'homme est mort avant la maturité, l'oncle seul doit la zakât.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Mort après la maturité : la zakât est due sur les biens du défunt, si la récolte atteint le minimum. Mort avant : elle est due par les seuls héritiers dont la part l'atteint.", statut: "non_precise" },
      { auteur: "ʿAbd al-Ḥaqq, d'un de ses maîtres (dans Mawāhib)", avis: "Si les dettes du défunt absorbent tout ce qu'il laisse, la récolte reste considérée comme la sienne : on donne la zakât sur l'ensemble, même s'il est mort avant la maturité.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « إنْ وَرِثَ بَعْدَ الْوُجُوبِ وَجَبَتْ الزَّكَاةُ حَصَلَ لِكُلٍّ نِصَابٌ أَمْ لَا حَيْثُ كَانَ الْمَجْمُوعُ نِصَابًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Mort avant la maturité : l'héritier qui a une autre récolte y ajoute sa part, et donne la zakât si le tout suffit (al-Ḥaṭṭāb). Il faut que les deux puissent s'additionner : même famille, et semailles de l'une avant la moisson de l'autre (ʿUlaysh).",
      "La même règle vaut quand la récolte change de main autrement, par exemple si on l'offre à une personne précise. Avant la maturité, c'est le nouveau propriétaire qui regarde s'il doit la zakât ; après, rien ne change (al-Ḥaṭṭāb, al-Kharashī)."
    ],
    divergences: [
      "Mort après la maturité, quand la récolte entière n'atteint pas cinq wasq : l'héritier n'ajoute pas sa part à sa propre récolte (al-Dasūqī) ; az-Zurqānī et al-ʿAdawī disent qu'il l'ajoute."
    ],
    exemple: "Un homme meurt en mars et laisse deux fils pour seuls héritiers. Son blé, encore vert, donne en juillet cinq cents sâʿ : deux cent cinquante pour chacun. Aucun n'atteint trois cents, et aucun n'a d'autre récolte : ils ne doivent rien. S'il était mort juste avant la moisson, le blé déjà mûr, la zakât aurait été due sur les cinq cents.",
    erreurs_frequentes: [
      "Partager d'abord, puis se croire dispensé, alors que la récolte était mûre avant la mort.",
      "Oublier d'ajouter à sa part ce que l'on récolte ailleurs, quand la mort a eu lieu avant la maturité."
    ],
    termes: [
      { ar: "وَارِث", translit: "wârith", def: "Héritier : celui à qui revient une part des biens du défunt." },
      { ar: "إِفْرَاك", translit: "ifrâk", def: "Moment où le grain est formé, bon à manger, et n'a plus besoin d'eau." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Le propriétaire meurt alors que le blé est encore vert. Comment compte-t-on ?", choix: ["Héritier par héritier", "Sur toute la récolte", "On ne compte rien", "Sur la part de l'aîné"], bonne: 0, explication: "« فَإِنَّمَا يُزَكَّى عَلَى مِلْكِ الْوَارِثِ » (ʿUlaysh)." },
      { q: "Il meurt quand le blé est déjà mûr. Le champ donne quatre cents sâʿ, pour quatre héritiers. Que fait-on ?", choix: ["Rien, chacun a cent sâʿ", "L'aîné paie seul", "On donne la zakât sur quatre cents, puis on partage", "On partage, puis chacun décide"], bonne: 2, explication: "« يُزَكِّي الْجُمْلَةَ عَلَى مِلْكِ الْمَيِّتِ إنْ كَانَ نِصَابًا، وَيُقْسَمُ الْبَاقِي عَلَى الْوَرَثَةِ » (ʿUlaysh)." },
      { q: "Mise en situation : tu hérites de deux cents sâʿ de blé, mûri après la mort de ton oncle. Tu as aussi récolté cent cinquante sâʿ de blé dans ton champ, la même saison. Que fais-tu ?", choix: ["Tu ne dois rien", "Tu additionnes : la zakât est due", "Tu donnes sur ton champ seulement", "Tu donnes sur l'héritage seulement"], bonne: 1, explication: "« إلَّا أَنْ يَكُونَ لَهُ زَرْعٌ فَيَضُمَّهُ لَهُ » (al-Dardīr) : trois cent cinquante sâʿ." },
      { q: "Dans l'exemple d'al-Dasūqī, le frère reçoit un wasq et l'oncle cinq. Qui doit la zakât ?", choix: ["Les deux", "Le frère seul", "Aucun", "L'oncle seul"], bonne: 3, explication: "« فَلَا زَكَاةَ عَلَى الْأَخِ لِلْأُمِّ وَعَلَى الْعَمِّ الزَّكَاةُ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "287" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 451 (Shamela 21604, page 450) ; témoins : al-Kharashī et al-ʿAdawī (91/526–527) ; al-Mawwāq (21611/856) ; ʿUlaysh (21614/556) ; at-Tawḍīḥ (14442/822)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-268 */
]);
