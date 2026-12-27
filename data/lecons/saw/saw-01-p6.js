/* Données — Kitāb al-Ṣiyām, bāb 01 (saw-01) : « بَابٌ يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ » — partie 6 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : saw-01-06 (ce qui est permis : le voyage, la maladie ; puis le rattrapage).
   v1.0 : unité 334 — saw-01-06-01 à -05, ce qui est permis au jeûneur, puis le voyage (Mawāhib, t. 2, p. 442–445 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 534) (2026-12-27) ; n° 1890 à 1892 ; témoins : al-Kharashī et al-ʿAdawī
          (91/613–615), al-Mawwāq (21611/1034–1037), ʿUlaysh (21614/670–671). */
App.data.ajouterFiches([
  /* Unité 334 — saw-01-06-01 à -05 : ce qui est permis au jeûneur, puis le voyage */
  {
    id: "saw-01-06-01",
    kitab: "saw", bab: "01", fasl: "06", ordre: 1,
    titre: "On peut se frotter les dents toute la journée",
    titre_ar: "وَجَازَ سِوَاكٌ كُلَّ النَّهَارِ",
    objectif: "Savoir se nettoyer les dents sans risque pendant le jeûne.",
    matn: "وَجَازَ سِوَاكٌ كُلَّ النَّهَارِ",
    regle_pratique: "Tu peux te frotter les dents à toute heure du jour, même en jeûnant. Prends un bâtonnet sec, ou juste mouillé. S'il laisse du jus dans ta bouche, crache-le.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien. Mais si du jus descend dans la gorge, on rattrape ; et si on l'a avalé exprès, on expie aussi."
    },
    explication: "Le سِوَاك (siwâk), c'est le bâtonnet pour les dents, et aussi le geste de se les frotter. Le Prophète l'aurait ordonné avant chaque prière, s'il n'avait craint de rendre la vie difficile aux gens. Il n'a pas fait d'exception pour ceux qui jeûnent. Pourtant, ash-Shāfiʿī et Ibn Ḥanbal le déconseillent l'après-midi. Leur raison est jolie : un hadith dit que le خُلُوف (khouloûf), l'odeur de la bouche du jeûneur, est meilleur pour Dieu que le musc. Pourquoi l'effacer ? L'école malikite répond que cette odeur vient de l'estomac vide, et que le bâtonnet n'y change rien. Une seule précaution : le bois encore vert est déconseillé, car il lâche du jus.",
    aqwal: [
      { auteur: "Mālik (Mudawwana, par al-Mawwāq)", avis: "Pas de mal à se frotter les dents au début et à la fin de la journée, avec un bâtonnet sec, même mouillé. Le bois vert est déconseillé.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "Le bois vert est déconseillé, sauf à un savant.", statut: "non_precise" },
      { auteur: "Al-Bājī (par al-Ḥaṭṭāb)", avis: "Le jus du bois vert change la salive : l'avaler exprès oblige à expier ; par oubli, ou en se croyant autorisé, à rattraper.", statut: "non_precise" },
      { auteur: "Ash-Shāfiʿī et Ibn Ḥanbal (par al-Kharashī)", avis: "Se frotter les dents est déconseillé après midi.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est permis « كُلَّ النَّهَارِ », toute la journée, et même recommandé pour les ablutions, la prière, la lecture du Coran ou l'évocation de Dieu (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Pourquoi dire que cette odeur plaît à Dieu, alors qu'Il n'a pas besoin de sentir ? C'est une image. Pour plusieurs savants cités par al-Ḥaṭṭāb, elle veut dire que Dieu est content du jeûneur et le félicite."
    ],
    divergences: [
      "L'après-midi, avant une prière : est-ce recommandé, ou simplement permis ? Al-Dardīr et al-Kharashī disent recommandé, sans distinguer les heures. Al-ʿAdawī rapporte un avis pour qui c'est seulement permis, puis cite d'autres savants qui parlent comme al-Dardīr."
    ],
    exemple: "Seize heures, un jour de ramadan. Apolline sort d'une réunion et se sent la bouche pâteuse. Elle passe un bâtonnet sec sur ses dents avant la prière. « Tu as le droit ? » demande son frère. « Toute la journée. Je fais juste attention à ne rien avaler. »",
    erreurs_frequentes: [
      "Croire qu'il faut garder une bouche malodorante pour bien jeûner.",
      "Utiliser un bâtonnet encore vert, puis avaler le jus."
    ],
    termes: [
      { ar: "سِوَاك", translit: "siwâk", def: "Frottement des dents avec un bâtonnet (ou autre chose) pour les nettoyer ; aussi le bâtonnet lui-même." },
      { ar: "خُلُوف", translit: "khouloûf", def: "Odeur que prend la bouche de celui qui jeûne, parce que son estomac est vide." }
    ],
    quiz: [
      { q: "Quand peut-on se frotter les dents, en jeûnant ?", choix: ["Le soir seulement", "Jamais", "Toute la journée", "Avant midi seulement"], bonne: 2, explication: "« وَجَازَ سِوَاكٌ كُلَّ النَّهَارِ » (Khalīl)." },
      { q: "Pourquoi le bois encore vert est-il déconseillé ?", choix: ["Il est réservé aux fêtes", "Il lâche du jus, que l'on risque d'avaler", "Il coûte trop cher", "Il abîme les dents"], bonne: 1, explication: "« وَأَكْرَهُهُ بِالْعُودِ الرَّطْبِ خَوْفَ تَحَلُّلِهِ » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : à dix-sept heures, Basile veut se frotter les dents avec un bâtonnet sec, avant la prière. Il jeûne. Que lui dis-tu ?", choix: ["Fais-le, puis rattrape ce jour", "Rince-toi seulement les doigts", "Vas-y, c'est permis", "Attends le coucher du soleil"], bonne: 2, explication: "« أَوَّلَ النَّهَارِ وَآخِرَهُ » (Mālik, par al-Mawwāq) : au début comme à la fin de la journée." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "442" },
    alertes: [
      "Les textes parlent d'un bâtonnet. Le dentifrice et la brosse n'y sont pas nommés : on retient seulement que ce qui se dissout dans la bouche ne doit pas être avalé.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 534 (Shamela 21604, page 533) ; témoins : al-Kharashī et al-ʿAdawī (91/613–614) ; al-Mawwāq (21611/1034) ; ʿUlaysh (21614/670)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-06-02",
    kitab: "saw", bab: "01", fasl: "06", ordre: 2,
    titre: "Et se rincer la bouche quand on a soif",
    titre_ar: "وَمَضْمَضَةٌ لِعَطَشٍ",
    objectif: "Savoir se rafraîchir la bouche quand on a soif, sans casser son jeûne.",
    matn: "وَمَضْمَضَةٌ لِعَطَشٍ",
    regle_pratique: "Tu jeûnes et tu as soif, ou très chaud ? Tu peux te rincer la bouche. Recrache toute l'eau. Quand son goût a disparu, tu peux avaler ta salive.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien. Si de l'eau descend malgré soi pendant un jeûne obligatoire, on rattrape ce jour."
    },
    explication: "La مَضْمَضَة (madmada), c'est le rinçage de la bouche. On la fait déjà pour les ablutions. Mais a-t-on le droit d'en faire une juste parce que la gorge est sèche ? Oui, et la chaleur est une aussi bonne raison que la soif. Sans aucune raison, en revanche, c'est déconseillé : chaque rinçage est un petit risque, car l'eau peut filer dans la gorge. Reste une question que tout le monde se pose : et la salive, après ? Avale-la sans inquiétude, dès qu'il n'y a plus de goût d'eau dans ta bouche.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Celui qui s'est rincé la bouche peut ensuite avaler sa salive.", statut: "non_precise" },
      { auteur: "Al-Bājī (par al-Ḥaṭṭāb)", avis: "À condition que le goût de l'eau ait disparu.", statut: "non_precise" },
      { auteur: "ʿIzz ad-Dīn (par al-Mashaddālī)", avis: "Avaler une salive salie par du sang casse le jeûne.", statut: "non_precise" },
      { auteur: "Ibn Qaddāḥ (par al-Ḥaṭṭāb)", avis: "On rattrape si le sang est passé dans la gorge. Si l'on a craché jusqu'à ce que la salive redevienne blanche, on ne doit rien.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est permis pour la soif « وَنَحْوَهُ كَحَرٍّ », et pour ce qui lui ressemble, comme la chaleur ; sans raison, c'est déconseillé (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Ta gencive saigne ? Crache jusqu'à ce que ta salive soit de nouveau claire. Ensuite, tu ne dois rien. Ibn Qaddāḥ recommande de se rincer avant de prier ou de manger.",
      "Si cela revient sans arrêt et que l'on n'y peut rien, on n'a pas à rattraper. Ashhab recommande de le faire quand même."
    ],
    divergences: [],
    exemple: "Trente-huit degrés sur le chantier. Clovis a la langue collée au palais. Il prend une gorgée d'eau, la garde un instant, et recrache tout. Son chef d'équipe s'étonne : « Tu ne jeûnais pas ? » « Si. J'ai rincé, je n'ai pas bu. » Si la tête lui tourne, il faudra faire plus : s'arrêter, se mettre à l'ombre, et boire si sa santé est en danger.",
    erreurs_frequentes: [
      "Se rincer la bouche toutes les cinq minutes, sans avoir soif.",
      "Avaler tout de suite, quand il reste de l'eau dans la bouche.",
      "Croire qu'il faut cracher sa salive toute la journée."
    ],
    termes: [
      { ar: "مَضْمَضَة", translit: "madmada", def: "Rinçage de la bouche." },
      { ar: "رِيق", translit: "rîq", def: "Salive." }
    ],
    quiz: [
      { q: "Tu as très soif en jeûnant. Peux-tu te rincer la bouche ?", choix: ["Non, jamais", "Oui, mais tu rattrapes ce jour", "Seulement pour les ablutions", "Oui, si tu recraches l'eau"], bonne: 3, explication: "« وَمَضْمَضَةٌ لِعَطَشٍ » (Khalīl)." },
      { q: "Après t'être rincé, quand peux-tu avaler ta salive ?", choix: ["Une heure après", "Quand le goût de l'eau a disparu", "Tout de suite", "Seulement le soir"], bonne: 1, explication: "« بَعْدَ زَوَالِ طَعْمِ الْمَاءِ » (al-Bājī, par al-Ḥaṭṭāb)." },
      { q: "Pourquoi est-ce déconseillé sans raison ?", choix: ["La bouche doit rester sèche", "L'eau perdrait son goût", "Cela gaspille du temps", "De l'eau pourrait descendre dans la gorge"], bonne: 3, explication: "« لِاحْتِمَالِ سَبْقِ شَيْءٍ مِنْهَا إلَى الْحَلْقِ » (al-Dasūqī)." },
      { q: "Mise en situation : la gencive de Delphine saigne un peu pendant qu'elle jeûne. Que fait-elle ?", choix: ["Elle crache jusqu'à ce que sa salive soit claire", "Elle arrête de jeûner", "Elle expie", "Elle avale, ce n'est rien"], bonne: 0, explication: "« وَإِنْ بَسَقَهُ حَتَّى ابْيَضَّ فَلَا شَيْءَ عَلَيْهِ » (Ibn Qaddāḥ, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "442-443" },
    alertes: [
      "Une courte phrase de Mawāhib, p. 442, n'est pas claire : « أَكْرَهُ غَسْلَ الصَّائِمِ رَأْسَهُ فِي الْمَاءِ », « je déconseille au jeûneur de laver sa tête dans l'eau ». Le texte semble coupé juste avant ; la fiche n'en tire aucune règle (n° 1892).",
      "Les textes ne parlent pas du coup de chaleur. L'exemple renvoie à la règle générale : on doit rompre son jeûne si l'on craint pour sa vie (saw-01-06-08b).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 534 (Shamela 21604, page 533) ; témoins : al-Kharashī et al-ʿAdawī (91/614) ; al-Mawwāq (21611/1034–1035) ; ʿUlaysh (21614/670)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-06-02b",
    kitab: "saw", bab: "01", fasl: "06", ordre: 2,
    titre: "Et se réveiller sans s'être lavé après des rapports",
    titre_ar: "وَإِصْبَاحٌ بِجَنَابَةٍ",
    objectif: "Savoir que l'on peut commencer son jeûne avant de s'être lavé.",
    matn: "وَإِصْبَاحٌ بِجَنَابَةٍ",
    regle_pratique: "L'aube se lève et tu ne t'es pas encore lavé, après des rapports ? Ton jeûne est bon. Mieux vaut pourtant se laver avant l'aube. Dans tous les cas, lave-toi à temps pour la prière du matin.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien : le jeûne est valable. Se laver avant l'aube est préférable."
    },
    explication: "Les nuits du ramadan, les époux ont le droit de s'unir. Ensuite, chacun est en état de جَنَابَة (janâba) : il doit faire le غُسْل (ghousl), le grand lavage, avant de prier. Mais pas avant de jeûner ! Le jeûne et la prière n'ont pas les mêmes conditions. Tu peux donc te réveiller à l'aube, jeûner aussitôt, et te laver ensuite. Même celui qui a repoussé exprès son lavage jeûne valablement. Pourquoi Khalīl dit-il alors « permis », et non « très bien » ? Parce que se laver plus tôt reste le meilleur choix.",
    aqwal: [
      { auteur: "La Risāla (par al-Mawwāq)", avis: "S'unir à son épouse la nuit n'est pas interdit à celui qui jeûne le jour, et il n'y a pas de mal à se réveiller sans s'être lavé.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est permis, mais « بِمَعْنَى خِلَافِ الْأَوْلَى », ce n'est pas le meilleur choix (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Le réveil n'a pas sonné. Elzéar ouvre les yeux : l'aube est déjà là, et il ne s'est pas lavé. « Mon jeûne est fichu ? » Sa femme sourit. « Mais non. File sous la douche, et viens prier avant que le soleil se lève. »",
    erreurs_frequentes: [
      "Croire que le jeûne ne compte pas si l'on se lave après l'aube.",
      "Oublier que la prière, elle, exige de s'être lavé."
    ],
    termes: [
      { ar: "جَنَابَة", translit: "janâba", def: "État de celui qui doit faire le ghousl après un rapport ou la sortie du sperme." },
      { ar: "غُسْل", translit: "ghousl", def: "Lavage majeur : purification de tout le corps, distincte des ablutions." }
    ],
    quiz: [
      { q: "Tu te réveilles à l'aube sans t'être lavé après des rapports. Ton jeûne est-il valable ?", choix: ["Oui, mais tu le rattrapes", "Non", "Oui", "Seulement si tu dormais"], bonne: 2, explication: "« إلَى أَنْ يَطْلُعَ الْفَجْرُ وَيَصِحُّ صَوْمُهُ » (al-Kharashī)." },
      { q: "Quel est le meilleur choix ?", choix: ["Se laver après l'aube", "Se laver avant l'aube", "Ne pas se laver ce jour-là", "Attendre midi"], bonne: 1, explication: "« وَالْأَوْلَى الِاغْتِسَالُ مِنْهَا قَبْلَ الْفَجْرِ » (ʿUlaysh)." },
      { q: "Mise en situation : Florimond s'est rendormi sans se laver, et l'aube est passée. Il jeûne. Que doit-il faire maintenant ?", choix: ["Se laver, puis prier avant le lever du soleil", "Expier", "Se laver le soir", "Manger, car son jeûne est perdu"], bonne: 0, explication: "« وَإِصْبَاحٌ بِجَنَابَةٍ » (Khalīl) : le jeûne tient, mais la prière attend qu'il se soit lavé." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "443" },
    alertes: [
      "Ce segment n'a pas de paragraphe à lui dans Mawāhib : la page donnée est celle des segments voisins. L'explication suit al-Dardīr et les témoins.",
      "Coquilles : « بِجِنَايَةٍ » dans l'édition d'al-Kharashī (91/614) et « بِالْجِنَايَةِ » dans celle d'al-Dasūqī (21604/533), « avec un crime » ; lire « جَنَابَةٍ », comme chez Khalīl (n° 1891).",
      "Pour la femme dont les règles sont finies, voir saw-01-03-10. Pour celui qui a mangé en croyant son jeûne perdu, voir saw-01-05-02.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 534 (Shamela 21604, page 533) ; témoins : al-Kharashī et al-ʿAdawī (91/614) ; al-Mawwāq (21611/1035–1036) ; ʿUlaysh (21614/670)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-06-03",
    kitab: "saw", bab: "01", fasl: "06", ordre: 3,
    titre: "Et jeûner toute l'année",
    titre_ar: "وَصَوْمُ دَهْرٍ",
    objectif: "Savoir si l'on peut jeûner tous les jours, et à quelle condition.",
    matn: "وَصَوْمُ دَهْرٍ",
    regle_pratique: "Jeûner presque toute l'année est permis, et même recommandé à celui qui en a vraiment la force, en laissant les jours où le jeûne est interdit. Si cela t'affaiblit ou t'empêche de faire d'autres bonnes actions, alterne : jeûne certains jours, mange les autres.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Rien : c'est un jeûne volontaire."
    },
    explication: "Jeûner chaque jour, c'est le صَوْمُ الدَّهْرِ (sawmou d-dahr). Bonne ou mauvaise idée ? Tout dépend de la personne. Pour Mālik, c'est mieux que d'alterner, mais seulement si l'on garde assez de force pour tout le reste : travailler, aider les siens, prier. Sinon, mieux vaut manger certains jours. Un hadith dit pourtant que le meilleur jeûne est celui de David : un jour sur deux. Et le Prophète a prévenu un compagnon trop zélé que son corps en souffrirait. Les savants répondent que ces paroles visent ceux pour qui c'est trop dur. Tu ne sais pas dans quel groupe tu es ? Commence petit. Trois jours par mois, c'est déjà un beau jeûne.",
    aqwal: [
      { auteur: "Mālik (par al-Ḥaṭṭāb)", avis: "Jeûner sans interruption est meilleur. Ibn Rushd précise : si l'on n'en est pas affaibli dans ses autres bonnes actions ; sinon, on alterne.", statut: "non_precise" },
      { auteur: "Mālik et Ibn al-Qāsim (par al-Mawwāq)", avis: "Pas de mal à jeûner toute l'année, sauf les jours interdits ; des gens de bien l'ont fait.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "C'est bien pour celui qui en a la force.", statut: "non_precise" },
      { auteur: "ʿIzz ad-Dīn ibn ʿAbd as-Salām, savant shāfiʿite (par al-Burzulī)", avis: "C'est mieux pour celui qui en a la force. Le jeûne de David répond à ceux qui demandaient comment espacer leurs jours.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « بِمَعْنَى يُنْدَبُ », c'est recommandé (al-Dardīr), « إنْ لَمْ يُضْعِفْهُ عَنْ عَمَلِ بِرٍّ », si cela n'affaiblit pas dans une autre bonne action (ʿUlaysh).",
    tarjih_hattab: null,
    tanbihat: [
      "Il existe des hadiths contre ce jeûne. Mālik les comprend ainsi : ils visent celui qui en souffre, ou celui qui jeûne même les jours interdits."
    ],
    divergences: [
      "D'autres savants le déconseillent. Personne, dans aucun camp, n'a dit que c'était neutre : c'est soit recommandé, soit déconseillé (al-ʿAdawī)."
    ],
    exemple: "Gontran rentre du travail, épuisé. C'est son vingtième jour de jeûne volontaire. Sa fille lui demande de l'aide pour ses devoirs, et il n'a plus la force de s'asseoir avec elle. « Je crois que j'ai mal choisi, dit-il. Demain, je mange. Je jeûnerai un jour de temps en temps, et le reste du temps je serai là. » C'est le conseil de Mālik, tel qu'Ibn Rushd l'explique.",
    erreurs_frequentes: [
      "Jeûner sans cesse alors que l'on y laisse sa santé ou sa patience.",
      "Jeûner aussi le jour d'une fête, ce qui est interdit.",
      "Croire que plus on se fait mal, plus on est récompensé."
    ],
    termes: [
      { ar: "صَوْمُ الدَّهْرِ", translit: "sawmou d-dahr", def: "Jeûner toute l'année, sauf les jours où le jeûne est interdit." }
    ],
    quiz: [
      { q: "Quand Mālik préfère-t-il que l'on ne jeûne pas tous les jours ?", choix: ["Quand on est en famille", "Quand on a plus de quarante ans", "Quand il fait froid", "Quand cela affaiblit dans les autres bonnes actions"], bonne: 3, explication: "« إذَا لَمْ يَضْعُفْ بِسَبَبِهِ عَنْ شَيْءٍ مِنْ أَعْمَالِ الْبِرِّ » (Ibn Rushd, par al-Ḥaṭṭāb) : ce jeûne n'est meilleur que si l'on n'en est pas affaibli." },
      { q: "Quels jours reste-t-il interdit de jeûner ?", choix: ["Les jours de pluie", "Les vendredis", "Ceux que la Loi a exclus, comme les fêtes", "Aucun"], bonne: 2, explication: "« إلَّا الْأَيَّامَ الَّتِي مُنِعَ صَوْمُهَا » (Mālik et Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Mise en situation : Hermine jeûne presque tous les jours. Elle a des vertiges et perd du poids. Que lui conseilles-tu ?", choix: ["De jeûner aussi les jours de fête", "De jeûner sans boire la nuit", "De tenir encore un mois", "D'arrêter, et de voir un médecin"], bonne: 3, explication: "« عَلَى مَنْ يَشُقُّ عَلَيْهِ » (Mālik, par al-Burzulī) : les hadiths qui l'interdisent visent justement celui à qui cela fait du mal." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "443" },
    alertes: [
      "Texte de Mawāhib : « فَالصَّوْمُ أَوْ الْفِطْرُ », « jeûner, ou manger ». Al-Kharashī, qui cite la même phrase, a « فَالْفِطْرُ وَالصَّوْمُ », « manger et jeûner » ; al-ʿAdawī explique : tantôt l'un, tantôt l'autre (n° 1890).",
      "Al-Ḥaṭṭāb signale aussi un hadith en faveur de ce jeûne, sans être certain de sa source ; la fiche ne s'appuie pas dessus.",
      "Les jours interdits sont vus dans d'autres fiches. Les trois jours par mois sont traités dans la partie saw-01-02.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 534 (Shamela 21604, page 533) ; témoins : al-Kharashī et al-ʿAdawī (91/614) ; al-Mawwāq (21611/1036) ; ʿUlaysh (21614/670)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-06-03b",
    kitab: "saw", bab: "01", fasl: "06", ordre: 3,
    titre: "Et le seul jour du vendredi",
    titre_ar: "وَجُمُعَةٍ فَقَطْ",
    objectif: "Savoir si l'on peut jeûner le vendredi seul.",
    matn: "وَجُمُعَةٍ فَقَطْ",
    regle_pratique: "Tu peux jeûner un vendredi, même sans jeûner la veille ni le lendemain : dans l'école malikite, c'est recommandé. Si tu ajoutes un autre jour, tout le monde est d'accord.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Rien : c'est un jeûne volontaire."
    },
    explication: "Un hadith dit : que personne ne jeûne le vendredi, sauf s'il jeûne aussi un jour avant ou un jour après. Ash-Shāfiʿī le suit à la lettre. Mālik, lui, disait n'avoir jamais entendu personne critiquer ce jeûne. Comment l'école explique-t-elle le hadith ? Le Prophète craignait que ce jeûne devienne obligatoire, si tout le monde s'y mettait. Après sa mort, plus aucune obligation ne pouvait s'ajouter : la raison a disparu, et l'interdiction avec elle. Un autre savant de l'école, ad-Dāwūdī, propose une réponse plus simple : ce hadith n'était peut-être pas arrivé jusqu'à Mālik.",
    aqwal: [
      { auteur: "Mālik (par al-Kharashī)", avis: "Il a vu un savant jeûner le vendredi, en choisissant ce jour exprès, et n'a entendu personne le critiquer.", statut: "non_precise" },
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "C'est un jour de la semaine comme les autres : on peut le jeûner seul.", statut: "non_precise" },
      { auteur: "Ad-Dāwūdī (par al-Mawwāq)", avis: "Le hadith n'est peut-être pas parvenu à Mālik.", statut: "non_precise" },
      { auteur: "Ash-Shāfiʿī (par al-Mawwāq)", avis: "On ne jeûne le vendredi que si l'on jeûne aussi un jour avant ou un jour après.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لَا قَبْلَهُ يَوْمٌ وَلَا بَعْدَهُ يَوْمٌ أَيْ يُنْدَبُ », sans un jour avant ni un jour après, c'est recommandé (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-ʿAdawī rapporte une autre réponse au hadith : on fait passer ici la pratique avant ce texte."
    ],
    exemple: "Isaure a congé le vendredi. Elle aimerait jeûner ce jour-là, mais une amie lui a dit que c'était interdit. « Elle suit sans doute un autre avis, lui explique son oncle. Chez nous, c'est recommandé. Et si tu veux mettre tout le monde d'accord, jeûne aussi le jeudi. »",
    erreurs_frequentes: [
      "Reprocher à quelqu'un de jeûner le vendredi seul, comme s'il n'existait qu'un avis.",
      "Croire que ce jeûne est obligatoire."
    ],
    termes: [
      { ar: "تَطَوُّع", translit: "tatawwouʿ", def: "Acte d'adoration volontaire, que l'on fait en plus de ce qui est obligatoire." }
    ],
    quiz: [
      { q: "Dans l'école malikite, peut-on jeûner le vendredi seul ?", choix: ["Non, c'est interdit", "Oui, c'est recommandé", "Oui, mais il faut le rattraper", "Seulement en voyage"], bonne: 1, explication: "« وَجُمُعَةٍ فَقَطْ » (Khalīl) ; al-Dardīr explique : recommandé." },
      { q: "Pourquoi, selon al-Dasūqī, l'interdiction du hadith ne s'applique-t-elle plus ?", choix: ["On ne craint plus que ce jeûne devienne obligatoire", "Les gens sont plus forts", "Le hadith parlait du samedi", "Le vendredi a changé de place"], bonne: 0, explication: "« فَمَحَلُّ النَّهْيِ عَلَى خَوْفِ فَرْضِهِ » (al-Dasūqī)." },
      { q: "Mise en situation : Joachim veut jeûner un vendredi, d'une façon que personne ne discute. Que fait-il ?", choix: ["Il jeûne seulement le matin", "Il jeûne sans le dire", "Il jeûne en silence", "Il jeûne aussi la veille ou le lendemain"], bonne: 3, explication: "« فَإِنْ ضَمَّ إلَيْهِ آخَرَ فَلَا خِلَافَ فِي نَدْبِهِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "443" },
    alertes: [
      "Ce segment n'a pas de paragraphe à lui dans Mawāhib : la page donnée est celle des segments voisins. L'explication suit al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 534 (Shamela 21604, page 533) ; témoins : al-Kharashī et al-ʿAdawī (91/614) ; al-Mawwāq (21611/1036) ; ʿUlaysh (21614/670)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-06-04",
    kitab: "saw", bab: "01", fasl: "06", ordre: 4,
    titre: "Et ne pas jeûner pendant un long voyage",
    titre_ar: "وَفِطْرٌ بِسَفَرِ قَصْرٍ",
    objectif: "Savoir quel voyage donne le droit de ne pas jeûner.",
    matn: "وَفِطْرٌ بِسَفَرِ قَصْرٍ",
    regle_pratique: "Pendant un long voyage, tu as le droit de ne pas jeûner en ramadan, et tu rattrapes ces jours plus tard. Mais si jeûner ne t'est pas pénible, c'est mieux de le faire. En train, en voiture ou en bateau, la règle est la même.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Les jours non jeûnés se rattrapent. Celui qui peut jeûner sans grande peine fait mieux de jeûner ; mais il ne commet pas de faute en mangeant."
    },
    explication: "Le voyage donne une رُخْصَة (roukhsa), une dispense : c'est écrit dans le Coran. Quel voyage ? Celui qui atteint la مَسَافَةُ الْقَصْرِ (masâfatou l-qasr), la distance qui permet de raccourcir les prières. Sur terre ou sur mer, peu importe. Si tu t'arrêtes deux ou trois jours quelque part, tu gardes ce droit. Tu le perds quand tu décides de rester quatre jours. Khalīl dit « permis ». Plus haut, il disait pourtant que jeûner en voyage est mieux. Al-Ḥaṭṭāb lève la contradiction : « permis » veut dire ici « pas interdit ». Et partir juste pour échapper au jeûne ? Mauvaise idée : voir plus bas.",
    aqwal: [
      { auteur: "Mālik (Mudawwana, par al-Mawwāq)", avis: "Dans un voyage permis et assez long, on jeûne ou non, comme on veut. « Jeûner me plaît davantage. »", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Ḥaṭṭāb)", avis: "Personne ne conteste ce droit. Mālik recommande pourtant de jeûner, et déconseille de ne pas le faire.", statut: "non_precise" },
      { auteur: "Al-Juzūlī (par al-Ḥaṭṭāb)", avis: "Pour un voyage obligatoire ou recommandé, aucun désaccord. Pour un voyage simplement permis, l'avis répandu autorise à ne pas jeûner. Pour un voyage déconseillé ou interdit, il ne l'autorise pas.", statut: "mashhur" },
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Voyager exprès pour ne pas jeûner est déconseillé, mais on n'est pas obligé de jeûner.", statut: "non_precise" },
      { auteur: "Az-Zuhrī, commentateur de la Risāla (par al-Ḥaṭṭāb)", avis: "Celui qui voyage exprès pour ne pas jeûner n'y a pas droit : il obtient l'inverse de ce qu'il cherchait.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « بِمَعْنَى كُرِهَ », c'est permis mais déconseillé, et seulement pour un voyage assez long, en ramadan (al-Dardīr).",
    tarjih_hattab: "Celui qui part uniquement pour ne pas jeûner n'a pas droit à la dispense : al-Ḥaṭṭāb trouve l'avis d'az-Zuhrī évident dans ce cas, même si al-Lakhmī et d'autres disent le contraire.",
    tanbihat: [
      "On s'installe dans une ville pour un, deux ou trois jours : la dispense continue, tant que l'on n'a pas décidé d'y rester quatre jours."
    ],
    divergences: [
      "Al-Dardīr ajoute que la dispense ne concerne que le ramadan. Celui qui jeûne pour une autre raison, comme une expiation, ne s'arrête pas parce qu'il voyage.",
      "Al-Dasūqī signale sans trancher le désaccord rapporté par al-Ḥaṭṭāb, sur celui qui voyage exprès pour ne pas jeûner."
    ],
    exemple: "Léopold traverse la France pour voir sa mère. Dix heures de route, en plein ramadan. Il pourrait manger, il le sait. Mais il se sent en forme, et il préfère jeûner avec tout le monde plutôt que rattraper seul en novembre. Sa sœur, qui conduit avec des maux de tête, ne jeûne pas ce jour-là. Tous les deux ont bien fait.",
    erreurs_frequentes: [
      "Se croire en voyage pour un trajet trop court.",
      "Penser que ne pas jeûner est toujours mieux, comme pour la prière raccourcie.",
      "Partir en voyage uniquement pour manger."
    ],
    termes: [
      { ar: "رُخْصَة", translit: "roukhsa", def: "Dispense accordée par la Loi en raison d'une difficulté." },
      { ar: "مَسَافَةُ الْقَصْرِ", translit: "masâfatou l-qasr", def: "Distance à partir de laquelle un voyageur peut raccourcir sa prière." }
    ],
    quiz: [
      { q: "Quel voyage donne le droit de ne pas jeûner ?", choix: ["Un voyage en bateau seulement", "Un voyage de plus d'un mois", "Un voyage assez long pour raccourcir ses prières", "N'importe quel déplacement"], bonne: 2, explication: "« السَّفَرِ الَّذِي تُقْصَرُ فِيهِ الصَّلَاةُ » (al-Ḥaṭṭāb)." },
      { q: "Tu voyages, et jeûner ne te coûte pas. Que vaut-il mieux faire ?", choix: ["Jeûner", "Jeûner jusqu'à midi", "Manger", "Donner à manger à un pauvre"], bonne: 0, explication: "« وَالصَّوْمُ أَحَبُّ إلَيَّ » (Mālik, par al-Mawwāq)." },
      { q: "Tu passes deux jours dans une ville, au milieu d'un long voyage. As-tu encore le droit de ne pas jeûner ?", choix: ["Seulement si tu dors à l'hôtel", "Oui", "Non", "Oui, mais seulement la nuit"], bonne: 1, explication: "« مَا لَمْ يَنْوِ إقَامَةَ أَرْبَعَةِ أَيَّامٍ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Mathurin n'a rien à faire ailleurs. Il prend la route seulement pour ne pas jeûner. Qu'en pense al-Ḥaṭṭāb ?", choix: ["Il est dispensé de rattraper", "Il a bien raison", "Il n'a pas droit à la dispense", "Il doit faire deux voyages"], bonne: 2, explication: "« لِأَنَّ سَفَرَهُ حِينَئِذٍ لَا يَكُونُ مُبَاحًا » (al-Ḥaṭṭāb) : un tel voyage n'est plus un voyage permis." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "443-444" },
    alertes: [
      "Les textes parlent de la terre et de la mer. Le train et la voiture sont des moyens de voyager sur terre. L'avion n'est pas mentionné.",
      "La distance exacte est traitée au chapitre de la prière du voyageur (sal-01-15). Pourquoi il vaut mieux jeûner : voir saw-01-02-03.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 534 (Shamela 21604, page 533) ; témoins : al-Kharashī et al-ʿAdawī (91/614–615) ; al-Mawwāq (21611/1036–1037) ; ʿUlaysh (21614/670–671)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-06-05",
    kitab: "saw", bab: "01", fasl: "06", ordre: 5,
    titre: "À condition de partir avant l'aube, et de n'avoir pas décidé de jeûner en route",
    titre_ar: "شَرَعَ فِيهِ قَبْلَ الْفَجْرِ وَلَمْ يَنْوِهِ فِيهِ",
    objectif: "Savoir à partir de quel moment un voyageur peut ne pas jeûner.",
    matn: "شَرَعَ فِيهِ قَبْلَ الْفَجْرِ وَلَمْ يَنْوِهِ فِيهِ",
    regle_pratique: "Le premier jour du voyage, tu peux ne pas jeûner seulement si tu as quitté ta ville avant l'aube. Si tu pars après, décide la veille de jeûner, et termine ta journée. De même, si tu as décidé de jeûner pendant le voyage, va jusqu'au bout.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Si une condition manque, on doit jeûner. Rompre sans excuse est interdit, et ce jour se rattrape."
    },
    explication: "Une valise dans l'entrée ne fait pas un voyageur. Pour ne pas jeûner, il faut être vraiment parti : avoir dépassé l'endroit où l'on commence à raccourcir ses prières, et cela avant l'aube. Pourquoi l'aube ? Parce que c'est l'heure où le jeûne commence. À cet instant, soit tu es en route, soit tu es chez toi. Si tu es chez toi, tu jeûnes comme tout le monde : il faut donc le décider pendant la nuit, c'est le تَبْيِيت (tabyît). Dernière condition : en voyage, tu avais le choix. Si tu as choisi de jeûner, tu ne changes plus d'avis au milieu de la journée. Dès le deuxième jour de route, la question de l'heure du départ ne se pose plus.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Toute l'école est d'accord : on ne mange pas avant d'être en voyage.", statut: "non_precise" },
      { auteur: "Avis répandu (par al-Ḥaṭṭāb)", avis: "Celui qui jeûnait chez lui et part après l'aube n'a pas le droit de rompre. Celui qui a décidé de jeûner en voyage non plus.", statut: "mashhur" },
      { auteur: "Un autre avis (par al-Ḥaṭṭāb)", avis: "Celui qui part après l'aube peut rompre une fois en route. Al-Lakhmī le lit dans la Mudawwana.", statut: "qawl" },
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "Celui qui est parti avant l'aube peut ne pas jeûner, sans désaccord : au moment où le jeûne commence, il voyageait.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لَا إنْ شَرَعَ بَعْدَهُ فَلَا يَجُوزُ », si l'on part après l'aube, ce n'est pas permis (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Partir avant l'aube donne le droit de décider, dès la nuit, de ne pas jeûner. Mais jeûner reste mieux."
    ],
    divergences: [
      "Al-Dardīr compte quatre conditions : un voyage assez long, être parti, avant l'aube, et ne pas avoir décidé de jeûner en route. Al-Ḥaṭṭāb, ici, en compte trois : il a traité la longueur du voyage juste avant.",
      "ʿUlaysh accepte aussi que l'on parte à l'instant même de l'aube."
    ],
    exemple: "L'aube est à cinq heures. Ninon charge la voiture à quatre heures et quitte la ville à quatre heures et demie : elle peut ne pas jeûner. Son cousin Octave prend la même route, mais à huit heures. La veille, il a décidé de jeûner, et il va jusqu'au soir. S'il se sentait vraiment mal en chemin, il pourrait s'arrêter : ce serait alors à cause de sa santé, et non du voyage.",
    erreurs_frequentes: [
      "Prendre son petit-déjeuner parce que l'on part dans la matinée.",
      "Ne pas décider de jeûner la veille d'un départ.",
      "Décider de jeûner en voyage, puis manger à midi sans raison."
    ],
    termes: [
      { ar: "تَبْيِيت", translit: "tabyît", def: "Décider pendant la nuit, avant l'aube, de jeûner le lendemain." },
      { ar: "سَفَرُ قَصْرٍ", translit: "safar qaṣr", def: "Voyage assez long pour permettre de raccourcir les prières de quatre rakʿa." }
    ],
    quiz: [
      { q: "Tu pars en voyage à neuf heures du matin, en ramadan. Que fais-tu ce jour-là ?", choix: ["Tu jeûnes", "Tu choisis en route", "Tu manges dès la sortie de la ville", "Tu manges avant de partir"], bonne: 0, explication: "« شَرَعَ فِيهِ قَبْلَ الْفَجْرِ » (Khalīl) : il fallait être parti avant l'aube." },
      { q: "À quel moment le voyage commence-t-il ?", choix: ["Quand on en parle à sa famille", "Quand on arrive là où l'on peut raccourcir ses prières", "Quand on ferme sa valise", "Quand on achète son billet"], bonne: 1, explication: "« بِأَنْ وَصَلَ لِمَحَلِّ بَدْءِ الْقَصْرِ » (al-Dardīr)." },
      { q: "En voyage, tu as décidé la nuit de jeûner. À midi, sans être malade, tu as envie de manger. Que fais-tu, selon l'avis répandu ?", choix: ["Tu continues de jeûner", "Tu manges un peu", "Tu manges, puisque tu voyages", "Tu fais une sieste, puis tu manges"], bonne: 0, explication: "« الْمَشْهُورُ وَالْأَصَحُّ أَنَّهُ لَا يَجُوزُ لَهُ الْفِطْرُ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Pélagie a quitté sa ville une heure avant l'aube, pour un long voyage. Elle n'a pas décidé de jeûner. Peut-elle manger ce jour-là ?", choix: ["Non, c'est interdit", "Non, sauf si elle expie", "Oui, sans rien rattraper", "Oui, et elle rattrapera"], bonne: 3, explication: "« مَنْ سَافَرَ قَبْلَ الْفَجْرِ فَلَا خِلَافَ أَنَّهُ يَجُوزُ لَهُ الْفِطْرُ » (al-Bājī, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "444-445" },
    alertes: [
      "Ce que doit celui qui a rompu alors qu'une condition manquait, et le cas où il doit expier, viennent dans les fiches suivantes (saw-01-06-06 et -06b).",
      "Les textes ne parlent pas de l'avion, ni de l'attente dans une gare ou un aéroport.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 534 (Shamela 21604, page 533) ; témoins : al-Kharashī et al-ʿAdawī (91/614–615) ; al-Mawwāq (21611/1037) ; ʿUlaysh (21614/671)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-334 */
]);
