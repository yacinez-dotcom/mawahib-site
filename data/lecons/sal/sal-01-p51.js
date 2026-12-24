/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 51 — v51.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl sal-01-21 (les funérailles).
   v51.0 : unité 250 — sal-01-21-85 à -90, fin des actes déconseillés, la tombe, début du martyr (Mawāhib, t. 2, p. 240–249 ;
           al-Dardīr / al-Dasūqī, t. 1, p. 424–426) (2026-12-24) ; nouvelle partie : sal-01-p50.js est figé à ≈ 191 Ko ;
           n° 1463 à 1468 ; témoins : al-Kharashī et al-ʿAdawī (91/492–494), al-Mawwāq (21611/782, 787, 791–795),
           ʿUlaysh (21614/504–508), at-Tawḍīḥ (14442/642–645, 664). */
App.data.ajouterFiches([
  /* Unité 250 — sal-01-21-85 à -90 : fin des actes déconseillés, la tombe, début du martyr */
  {
    id: "sal-01-21-85",
    kitab: "sal", bab: "01", fasl: "21", ordre: 85,
    titre: "Déconseillé : plus de cinq étoffes pour un homme",
    titre_ar: "وَزِيَادَةُ رَجُلٍ عَلَى خَمْسَةٍ",
    objectif: "Savoir combien d'étoffes au plus on emploie pour un linceul.",
    matn: "وَزِيَادَةُ رَجُلٍ عَلَى خَمْسَةٍ",
    regle_pratique: "Il est déconseillé d'employer plus de cinq étoffes pour le linceul d'un homme, et plus de sept pour celui d'une femme.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Le passage ne prévoit rien à réparer. Ajouter des étoffes relève de l'excès (Sanad, par al-Ḥaṭṭāb)."
    },
    explication: "Pour un homme, cinq étoffes : le turban, le pagne, la chemise et deux draps qui l'enveloppent. Au-delà, c'est trop. Sanad parle de غُلُوّ (ghouloû), l'excès, et cite le hadith : « N'exagérez pas dans le linceul. » Il ajoute que toutes les écoles sont d'accord sur ce point. Pour une femme, on va jusqu'à sept. Ibn Ghāzī s'étonnait : il n'avait vu personne dire clairement que c'était déconseillé. Al-Ḥaṭṭāb lui répond qu'il l'a trouvé dans aṭ-Ṭirāz. Attention à ne pas mal lire la règle. Cinq est un maximum, et non un nombre à atteindre : une seule étoffe suffit (fiche 48).",
    aqwal: [
      { auteur: "Sanad, aṭ-Ṭirāz (par al-Ḥaṭṭāb)", avis: "Au-delà de cinq, c'est déconseillé pour un homme : c'est de l'excès.", statut: "non_precise" },
      { auteur: "Ibn Shaʿbān (par al-Ḥaṭṭāb)", avis: "La femme a plus d'étoffes que l'homme : cinq au moins, sept au plus.", statut: "non_precise" },
      { auteur: "Al-Lakhmī et d'autres (par al-Mawwāq)", avis: "On ne dépasse pas sept.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَكُرِهَ زِيَادَةُ رَجُلٍ عَلَى خَمْسَةٍ » et « وَكَذَا زِيَادَةُ امْرَأَةٍ عَلَى سَبْعَةٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb répond à Ibn Ghāzī : Sanad dit bien, en toutes lettres, que c'est déconseillé."
    ],
    divergences: [
      "La limite pour un homme : cinq (Khalīl, Sanad) ou sept (al-Lakhmī, par al-Mawwāq)."
    ],
    exemple: "Chaque fils a voulu offrir un drap. Il y en a neuf sur la table. L'aîné en choisit cinq et range les autres. « Il n'emportera pas nos cadeaux, dit-il. Donnons-les plutôt à ceux qui en ont besoin. »",
    erreurs_frequentes: [
      "Croire que plus il y a d'étoffes, plus le défunt est honoré.",
      "Retarder l'enterrement pour réunir cinq étoffes, comme si ce nombre était obligatoire."
    ],
    termes: [
      { ar: "كَفَن", translit: "kafan", def: "Linceul : les étoffes dans lesquelles on enveloppe le défunt." },
      { ar: "غُلُوّ", translit: "ghouloû", def: "Excès dans la religion : aller au-delà de ce qui est prescrit ; raison de la réprobation." },
      { ar: "لِفَافَة", translit: "lifâfa", def: "Enveloppe : grande étoffe du linceul dans laquelle on roule le défunt." }
    ],
    quiz: [
      { q: "Combien d'étoffes au plus pour un homme, selon Khalīl ?", choix: ["Deux", "Trois", "Cinq", "Neuf"], bonne: 2, explication: "« وَزِيَادَةُ رَجُلٍ عَلَى خَمْسَةٍ »." },
      { q: "Et pour une femme ?", choix: ["Cinq", "Sept", "Dix", "Une seule"], bonne: 1, explication: "« وَكَذَا زِيَادَةُ امْرَأَةٍ عَلَى سَبْعَةٍ » (al-Dardīr)." },
      { q: "Mise en situation : neuf draps sont offerts pour un défunt. Que fait-on ?", choix: ["On en garde cinq au plus", "On les met tous", "On en ajoute un dixième", "On n'en met aucun"], bonne: 0, explication: "« وَمَا زَادَ عَلَى الْخَمْسَةِ مَكْرُوهٌ لِلرَّجُلِ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Quelle raison donne Sanad ?", choix: ["C'est trop lourd à porter", "La tombe est étroite", "Le tissu est rare", "C'est de l'excès"], bonne: 3, explication: "« لِأَنَّهُ غُلُوٌّ » (Sanad, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "240" },
    alertes: [
      "La traduction du hadith est de nous.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 424 (Shamela 21604, page 423) ; témoins : al-Kharashī (91/492) ; al-Mawwāq (21611/791) ; ʿUlaysh (21614/504)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-86",
    kitab: "sal", bab: "01", fasl: "21", ordre: 86,
    titre: "Déconseillé : que des femmes se réunissent pour pleurer, même en silence",
    titre_ar: "وَاجْتِمَاعُ نِسَاءٍ لِبُكًى وَإِنْ سِرًّا",
    objectif: "Savoir pourquoi l'on évite les réunions de pleurs.",
    matn: "وَاجْتِمَاعُ نِسَاءٍ لِبُكًى وَإِنْ سِرًّا",
    regle_pratique: "Il est déconseillé de se réunir exprès pour pleurer un mort, même en silence ; se réunir pour crier ou se lamenter est interdit.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Si l'on s'est réuni pour autre chose et que les larmes viennent, il n'y a rien à reprocher (al-Kharashī)."
    },
    explication: "Pleurer un mort est permis (fiche 76). Ce qui est visé ici, c'est la réunion organisée pour cela. L'habitude existait, et les femmes en étaient chargées. Khalīl les cite pour cette raison ; al-Dasūqī précise que la règle vaut aussi pour les hommes. Même sans bruit, c'est déconseillé. Avec des cris ou des lamentations, نِيَاحَة (niyâha), c'est interdit, avant l'enterrement comme après. Al-Burzulī range dans le même cas les youyous que l'on pousse au convoi d'un homme pieux. En revanche, venir voir une famille en deuil n'est pas une réunion de pleurs. Si l'émotion monte, on pleure, et c'est tout.",
    aqwal: [
      { auteur: "Al-Burzulī (par al-Ḥaṭṭāb)", avis: "Que des femmes se réunissent pour crier ou se lamenter n'est pas permis, à quelque moment que ce soit.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "Que les femmes se réunissent pour pleurer est déconseillé, même en silence ; ʿUmar dispersa une telle réunion à la mort d'Abū Bakr.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَكُرِهَ اجْتِمَاعُ نِسَاءٍ لِبُكَى » (al-Dardīr) ; « وَلَا مَفْهُومَ لِلنِّسَاءِ بَلْ الرِّجَالُ كَذَلِكَ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb explique le mot مَأْتَم (ma'tam) : d'abord toute réunion de femmes et d'hommes, dans la joie ou la peine ; puis, surtout, celle des femmes pour un mort.",
      "L'interdiction des lamentations date d'après la bataille d'Uḥud : on ne peut donc pas s'appuyer sur des récits plus anciens pour les permettre (Fatḥ al-Bārī, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Une voix à peine élevée : interdite (al-Dardīr), ou déconseillée seulement, l'interdit étant le cri fort (al-Burzulī et Ibn ʿĀshir, par al-Dasūqī et ʿUlaysh)."
    ],
    exemple: "Les voisines passent chez Zohra avec du pain et du thé. On parle de sa mère, une larme vient, puis une autre. Personne n'a rien fait de mal. L'une propose : « Revenons toutes jeudi soir pour la pleurer. » Zohra préfère que l'on revienne prier pour elle.",
    erreurs_frequentes: [
      "Fuir une famille en deuil de peur de pleurer avec elle.",
      "Organiser des soirées de pleurs à dates fixes."
    ],
    termes: [
      { ar: "بُكَاء", translit: "boukâ'", def: "Pleurs. Al-Dardīr distingue la forme longue du mot, les pleurs avec un son, et la forme brève, les larmes sans son." },
      { ar: "نِيَاحَة", translit: "niyâha", def: "Lamentations à voix haute sur un mort." },
      { ar: "مَأْتَم", translit: "ma'tam", def: "Réunion, surtout celle que l'on tient pour un mort." }
    ],
    quiz: [
      { q: "Que vise cette règle ?", choix: ["Verser une larme seul", "Se réunir exprès pour pleurer", "Rendre visite à la famille", "Prier pour le mort"], bonne: 1, explication: "« وَاجْتِمَاعُ نِسَاءٍ لِبُكًى »." },
      { q: "Vaut-elle pour les hommes ?", choix: ["Non, jamais", "Seulement pour les jeunes", "Seulement au cimetière", "Oui, de la même façon"], bonne: 3, explication: "« بَلْ الرِّجَالُ كَذَلِكَ » (al-Dasūqī)." },
      { q: "Mise en situation : des voisines venues aider se mettent à pleurer avec Zohra. Que leur reproche-t-on ?", choix: ["D'être venues", "De ne pas être parties", "Rien", "D'avoir manqué de patience"], bonne: 2, explication: "« فَعَرَضَ لَهُنَّ مَا يُوجِبُهُ فَلَا كَرَاهَةَ » (al-Kharashī)." },
      { q: "Et une réunion où l'on crie et se lamente ?", choix: ["Elle est interdite", "Elle est recommandée", "Elle est permise trois jours", "Elle est permise la nuit"], bonne: 0, explication: "« وَلَا يَجُوزُ اجْتِمَاعُ النِّسَاءِ لِلْبُكَاءِ بِالصُّرَاخِ الْعَالِي » (al-Burzulī, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "240-241" },
    alertes: [
      "Le « ص » porte « لِبُكَاءٍ وَلَوْ سِرًّا » ; al-Dardīr et ʿUlaysh lisent « لِبُكًى وَإِنْ سِرًّا ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 424 (Shamela 21604, page 423) ; témoins : al-Kharashī et al-ʿAdawī (91/492–493) ; al-Mawwāq (21611/782, 791) ; ʿUlaysh (21614/504)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-86b",
    kitab: "sal", bab: "01", fasl: "21", ordre: 86,
    titre: "Déconseillé : un grand brancard, tapissé de soie, ou suivi de feu",
    titre_ar: "وَتَكْبِيرُ نَعْشٍ وَفَرْشُهُ بِحَرِيرٍ وَإِتْبَاعُهُ بِنَارٍ",
    objectif: "Savoir garder un convoi simple.",
    matn: "وَتَكْبِيرُ نَعْشٍ وَفَرْشُهُ بِحَرِيرٍ وَإِتْبَاعُهُ بِنَارٍ",
    regle_pratique: "Il est déconseillé d'employer un brancard plus grand que nécessaire, de le tapisser de soie, ou de faire suivre le défunt de feu, même pour de l'encens.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Le passage ne prévoit rien à réparer. Des encensoirs d'or ou d'argent, eux, sont interdits (ʿUlaysh)."
    },
    explication: "Trois choses à éviter, et une même idée : un convoi n'est pas un défilé. D'abord le brancard, نَعْش (naʿch), trop grand. Al-Dardīr y voit une envie de se vanter, ou de montrer combien le malheur est grand. Ensuite la soie sous le corps. En couvrir le brancard est permis, si elle est unie. Enfin le feu. On craint le mauvais présage : le feu fait penser à l'enfer. S'il sert à brûler un encens de prix, s'ajoute le gaspillage, سَرَف (saraf). Abou Hourayra et ʿÂ'icha le déconseillaient déjà, rapporte ʿUlaysh. ʿUlaysh résume : ces habitudes sont celles d'une fête, et non d'un deuil.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Je n'aime pas que l'on fasse suivre le mort d'un encensoir.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "Agrandir le brancard est déconseillé, et étendre sous l'homme un tapis de soie aussi ; pour une femme, la soie n'est pas déconseillée.", statut: "qawl" },
      { auteur: "Al-Ujhūrī (par ʿUlaysh)", avis: "Pour la soie sous une femme, l'avis d'Ibn Ḥabīb semble celui que l'on retient, car personne n'en cite d'autre.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَفَرْشُهُ بِحَرِيرٍ وَلَوْ لِامْرَأَةٍ » et « وَإِتْبَاعُهُ بِنَارٍ لِلتَّشَاؤُمِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Couvrir le brancard de soie est permis si elle est unie ; de couleurs vives, c'est déconseillé (al-Dasūqī).",
      "Un brancard un peu plus grand n'est pas déconseillé s'il ne donne pas l'idée d'une vanité ou d'un grand malheur (al-ʿAdawī)."
    ],
    divergences: [
      "La soie sous une femme : déconseillée (al-Dardīr, al-ʿAdawī), non déconseillée (Ibn Ḥabīb, suivi par al-Ujhūrī).",
      "Le grand brancard : ʿUlaysh vise celui d'un petit enfant ; les autres ne font pas cette distinction."
    ],
    exemple: "Le cousin a loué un brancard sculpté, deux fois trop grand, et des porteurs d'encens pour ouvrir la marche. Le père du défunt demande le brancard simple de la mosquée. On part sans fumée ni soie. Le silence suffit.",
    erreurs_frequentes: [
      "Louer un matériel de luxe pour que l'on parle du convoi.",
      "Porter des cierges ou des encensoirs devant le défunt."
    ],
    termes: [
      { ar: "نَعْش", translit: "naʿch", def: "Brancard sur lequel on porte le défunt." },
      { ar: "سَرَف", translit: "saraf", def: "Gaspillage, dépense excessive." },
      { ar: "مُبَاهَاة", translit: "moubâhât", def: "Le fait de se vanter, de chercher à impressionner." }
    ],
    quiz: [
      { q: "Quel brancard choisit-on ?", choix: ["Le plus grand possible", "Un brancard doré", "Un brancard couvert de miroirs", "Un brancard simple, à la taille du défunt"], bonne: 3, explication: "« وَتَكْبِيرُ نَعْشٍ » : déconseillé." },
      { q: "Pourquoi éviter le feu ?", choix: ["À cause du mauvais présage", "Parce qu'il éclaire trop", "Parce qu'il chauffe", "Parce qu'il attire les gens"], bonne: 0, explication: "« وَإِتْبَاعُهُ بِنَارٍ لِلتَّشَاؤُمِ » (al-Dardīr)." },
      { q: "Mise en situation : le cousin veut faire marcher des porteurs d'encens devant le convoi. Que dit-on ?", choix: ["Que c'est recommandé", "Que c'est déconseillé", "Que c'est obligatoire pour un notable", "Que l'encens remplace la prière"], bonne: 1, explication: "« أَكْرَهُ أَنْ يُتْبَعَ الْمَيِّتُ بِمِجْمَرٍ » (Mālik, par al-Mawwāq)." },
      { q: "Peut-on couvrir le brancard d'une soie unie ?", choix: ["Non, c'est interdit", "Seulement pour un enfant", "Oui, c'est permis", "Seulement la nuit"], bonne: 2, explication: "« أَنَّ سَتْرَهُ بِهِ جَائِزٌ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "241" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins. La page indiquée est celle où il se placerait.",
      "Pour le feu, al-Kharashī (91/493) écrit « لِلتَّفَاؤُلِ », au sens large de « présage » ; al-Dardīr précise « لِلتَّشَاؤُمِ », « mauvais présage ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 424 (Shamela 21604, page 423) ; témoins : al-Kharashī et al-ʿAdawī (91/493) ; al-Mawwāq (21611/787, 791–792) ; ʿUlaysh (21614/504–505)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-86c",
    kitab: "sal", bab: "01", fasl: "21", ordre: 86,
    titre: "Déconseillé : crier l'annonce du décès à la mosquée ou à sa porte ; l'annoncer à voix basse est bien",
    titre_ar: "وَنِدَاءٌ بِهِ بِمَسْجِدٍ أَوْ بَابِهِ لَا بِكَحِلَقٍ بِصَوْتٍ خَفِيٍّ",
    objectif: "Savoir comment annoncer un décès.",
    matn: "وَنِدَاءٌ بِهِ بِمَسْجِدٍ أَوْ بَابِهِ لَا بِكَحِلَقٍ بِصَوْتٍ خَفِيٍّ",
    regle_pratique: "Il est déconseillé de crier l'annonce d'un décès dans la mosquée ou à sa porte ; prévenir les gens à voix basse est recommandé.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Le passage ne prévoit rien à réparer."
    },
    explication: "Prévenir est une bonne chose. Crier, non. Khalīl vise l'annonce lancée à pleine voix : « Untel est mort, venez à son enterrement ! » Dans la mosquée, on n'élève pas la voix, même pour enseigner. À la porte, on craint que cela n'entraîne à crier dedans. C'était aussi une coutume d'avant l'islam, le نَعْي (naʿy). À la place, on passe de groupe en groupe et l'on informe doucement. C'est même recommandé, dit al-Dardīr, car plus on est nombreux, plus on prie pour le mort. Le Prophète ﷺ reprocha un jour que l'on ait enterré une femme sans le prévenir. Il aurait voulu le savoir.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "Il n'aimait pas l'annonce aux portes des mosquées, ni les cris à l'intérieur ; passer de cercle en cercle sans élever la voix ne pose pas de problème.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Informer sans crier est permis, tout le monde est d'accord.", statut: "non_precise" },
      { auteur: "Ibn Wahb (par al-Mawwāq)", avis: "Il était plus souple sur l'annonce aux portes ; Ibn Rushd préfère l'avis de Mālik.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فُلَانٌ مَاتَ فَاسْعَوْا لِجِنَازَتِهِ » crié est déconseillé ; informer sans crier, « فَلَا يُكْرَهُ بَلْ يُنْدَبُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Ibn ʿAbd al-Barr cite le hadith : quand cent musulmans prient sur un mort et intercèdent pour lui, leur intercession est acceptée. Prévenir beaucoup de monde est donc un bien (par al-Mawwāq)."
    ],
    divergences: [
      "À la porte de la mosquée : déconseillé (Mālik) ou toléré (Ibn Wahb)."
    ],
    exemple: "Après la prière de midi, Jalil va d'un groupe à l'autre : « Le père de Nassim est mort ce matin. On prie sur lui après ʿasr. » Il écrit aussi un message aux amis éloignés. Personne n'a crié, et la mosquée est pleine à l'heure dite.",
    erreurs_frequentes: [
      "Taire un décès en croyant que toute annonce est déconseillée.",
      "Crier la nouvelle au milieu de ceux qui prient."
    ],
    termes: [
      { ar: "نَعْي", translit: "naʿy", def: "Annonce d'un décès ; ici, celle que l'on criait en public avant l'islam." },
      { ar: "جِنَازَة", translit: "jinâza", def: "Le défunt porté pour être enterré ; ici, la prière sur le défunt." },
      { ar: "تَشْيِيع", translit: "tachyîʿ", def: "Le fait d'accompagner un défunt jusqu'à la prière et à la tombe." }
    ],
    quiz: [
      { q: "Comment annoncer un décès ?", choix: ["En criant dans la mosquée", "À voix basse, de groupe en groupe", "En frappant aux portes la nuit", "On ne l'annonce pas"], bonne: 1, explication: "« لَا بِكَحِلَقٍ بِصَوْتٍ خَفِيٍّ »." },
      { q: "Informer sans crier est, selon al-Dardīr :", choix: ["Recommandé", "Interdit", "Déconseillé", "Inutile"], bonne: 0, explication: "« فَلَا يُكْرَهُ بَلْ يُنْدَبُ » (al-Dardīr)." },
      { q: "Mise en situation : Jalil envoie un message discret aux amis du défunt. Qu'en pensent les textes ?", choix: ["C'est une coutume d'avant l'islam", "Il doit d'abord crier à la porte", "Il doit attendre l'enterrement", "C'est une forme d'information sans cri, permise"], bonne: 3, explication: "« وَالْإِعْلَامُ مِنْ غَيْرِ نِدَاءٍ فَذَلِكَ جَائِزٌ بِإِجْمَاعٍ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Pourquoi prévenir du monde ?", choix: ["Pour montrer sa peine", "Pour partager les frais", "Pour que beaucoup prient sur le défunt", "Pour remplir la mosquée"], bonne: 2, explication: "« لِأَنَّهُ وَسِيلَةُ الْمَطْلُوبِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "241" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins. La page indiquée est celle où il se placerait.",
      "L'exemple du message écrit est de nous : les textes parlent d'une annonce de vive voix.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 424 (Shamela 21604, page 423) ; témoins : al-Kharashī et al-ʿAdawī (91/493) ; al-Mawwāq (21611/792–793) ; ʿUlaysh (21614/505) ; at-Tawḍīḥ (14442/642)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-87",
    kitab: "sal", bab: "01", fasl: "21", ordre: 87,
    titre: "Déconseillé : se lever au passage d'un convoi",
    titre_ar: "وَقِيَامٌ لَهَا",
    objectif: "Savoir s'il faut se lever quand passe un convoi.",
    matn: "وَقِيَامٌ لَهَا",
    regle_pratique: "Il est déconseillé de se lever pour un convoi qui passe ; rester debout près de la tombe jusqu'à la fin de l'enterrement ne pose pas de problème.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Le passage ne prévoit rien à réparer. Celui qui s'est levé n'a pas commis de faute ; pour Ibn Ḥabīb, il est même récompensé."
    },
    explication: "Au début, on se levait. Puis le Prophète ﷺ resta assis et demanda aux gens de s'asseoir. Sanad cite les mots du hadith : « Asseyez-vous, faites autrement qu'eux », car des juifs de l'époque se levaient aussi. L'ancienne règle fut donc abrogée, نَسْخ (naskh). Reste une question : que reste-t-il aujourd'hui ? Pour Mālik, mieux vaut rester assis. Khalīl en a tiré « déconseillé ». Ibn Ghāzī trouvait le mot trop fort. Al-Ḥaṭṭāb montre que des anciens, al-Bājī et Sanad, le laissent entendre. Rester assis n'est pas de l'indifférence. Ibn Ḥabīb, cité par ʿUlaysh, demande de ne pas se détourner d'un convoi : ce serait de la rudesse.",
    aqwal: [
      { auteur: "Mālik (par al-Bājī, dans al-Ḥaṭṭāb)", avis: "Le fait que le Prophète ﷺ se soit assis a abrogé l'ancienne pratique ; mieux vaut ne pas se lever.", statut: "non_precise" },
      { auteur: "Ibn al-Mājishūn et Ibn Ḥabīb (par al-Bājī, dans al-Ḥaṭṭāb)", avis: "C'est une facilité : se lever garde une récompense.", statut: "qawl" },
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "D'après l'école, se lever est devenu simplement permis.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Rester debout près du défunt jusqu'à l'enterrement n'a pas été abrogé : il n'y a pas de mal.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَكُرِهَ لِجَالِسٍ مَرَّتْ بِهِ جِنَازَةٌ أَوْ مُشَيِّعٍ سَبَقَهَا لِلْمَقْبَرَةِ وَجَلَسَ قِيَامٌ لَهَا » (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb défend le mot de Khalīl contre la remarque d'Ibn Ghāzī : « déconseillé » se comprend des paroles d'al-Bājī et de Sanad.",
    tanbihat: [
      "Voir un convoi peut être l'occasion d'une invocation ; al-Kharashī en rapporte une, sans dire d'où elle vient."
    ],
    divergences: [
      "Se lever : déconseillé (Khalīl, al-Dardīr), permis (Ibn ʿArafa), méritoire (Ibn al-Mājishūn, Ibn Ḥabīb).",
      "Celui qui accompagne et reste debout jusqu'à ce que l'on pose le défunt : déconseillé ici (al-Dardīr, al-Kharashī, ʿUlaysh) ; la fiche 74 le donnait comme permis."
    ],
    exemple: "Assis à la terrasse d'un café, deux amis voient passer un convoi. L'un hésite à se lever. L'autre pose sa tasse, se tait et prie tout bas pour le défunt. Ils reprennent leur conversation une fois la rue vide.",
    erreurs_frequentes: [
      "Croire que rester assis est un manque de respect.",
      "Reprocher à quelqu'un de s'être levé : des savants de l'école y voient un mérite."
    ],
    termes: [
      { ar: "نَسْخ", translit: "naskh", def: "Abrogation : une règle est remplacée par une règle venue après elle." },
      { ar: "جِنَازَة", translit: "jinâza", def: "Le défunt porté pour être enterré ; ici, la prière sur le défunt." },
      { ar: "مَكْرُوه", translit: "makroûh", def: "Déconseillé : ce dont l'abandon est récompensé et dont l'accomplissement n'est pas puni." }
    ],
    quiz: [
      { q: "Quand un convoi passe, que préfère Mālik ?", choix: ["Que l'on reste assis", "Que l'on se lève", "Que l'on parte", "Que l'on ferme sa porte"], bonne: 0, explication: "« وَاخْتَارُوا أَنْ لَا يَقُومَ » (al-Bājī, par al-Ḥaṭṭāb)." },
      { q: "Pourquoi la règle a-t-elle changé ?", choix: ["Les convois étaient trop nombreux", "Les gens se fatiguaient", "Le Prophète ﷺ s'est ensuite assis", "ʿUmar l'a demandé"], bonne: 2, explication: "« كَانَ يَقُومُ لِلْجِنَازَةِ ثُمَّ جَلَسَ وَأَمَرَهُمْ بِالْجُلُوسِ » (par al-Dasūqī)." },
      { q: "Mise en situation : un ami se lève au passage d'un convoi. Peut-on dire qu'il a péché ?", choix: ["Oui, c'est interdit", "Oui, il doit le réparer", "Non, sauf un vendredi", "Non, des savants y voient même un mérite"], bonne: 3, explication: "« وَأَنَّ الْقِيَامَ فِيهِ أَجْرٌ » (Ibn al-Mājishūn et Ibn Ḥabīb, par al-Ḥaṭṭāb)." },
      { q: "Rester debout près de la tombe jusqu'à la fin est :", choix: ["Interdit", "Sans problème", "Déconseillé", "Abrogé"], bonne: 1, explication: "« وَأَمَّا الْقِيَامُ عَلَى الْجِنَازَةِ حَتَّى تُدْفَنَ فَلَا بَأْسَ بِهِ » (Ibn Rushd, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "241" },
    alertes: [
      "Texte : Mawāhib (569/791) porte « لِمَنْ مَاتَ بِهِ » ; lu « لِمَنْ مَرَّتْ بِهِ », « celui près de qui elle passe », d'après al-Dardīr (lecture proposée, n° 1463).",
      "Texte : Mawāhib (569/791) porte « مِنْ قَوْلِهِ فَأَمَّا نَهْيُ » ; lu « فَلَمَّا نُهِيَ », d'après ʿUlaysh (21614/505) (n° 1464).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 424 (Shamela 21604, page 423) ; témoins : al-Kharashī et al-ʿAdawī (91/493) ; al-Mawwāq (21611/793) ; ʿUlaysh (21614/505) ; at-Tawḍīḥ (14442/643)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-88",
    kitab: "sal", bab: "01", fasl: "21", ordre: 88,
    titre: "Déconseillé : enduire la tombe, la blanchir, bâtir dessus ou autour ; interdit si c'est par vanité",
    titre_ar: "وَتَطْيِينُ قَبْرٍ أَوْ تَبْيِيضُهُ وَبِنَاءٌ عَلَيْهِ أَوْ تَحْوِيزٌ وَإِنْ بُوهِيَ بِهِ حَرُمَ",
    objectif: "Savoir ce que l'on peut construire, ou non, sur une tombe.",
    matn: "وَتَطْيِينُ قَبْرٍ أَوْ تَبْيِيضُهُ وَبِنَاءٌ عَلَيْهِ أَوْ تَحْوِيزٌ وَإِنْ بُوهِيَ بِهِ حَرُمَ",
    regle_pratique: "Il est déconseillé d'enduire une tombe, de la blanchir ou de bâtir dessus ou autour ; c'est interdit si c'est par vanité, et toute grande construction est interdite dans un cimetière commun.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Une construction interdite doit être démolie (al-Dardīr). Demander par testament que l'on bâtisse une maison sur sa tombe est sans effet (Ibn ʿAbd al-Ḥakam, par al-Ḥaṭṭāb)."
    },
    explication: "Al-Ḥaṭṭāb consacre à cette question plusieurs pages. On peut les résumer en trois questions. Pourquoi bâtit-on ? Par vanité, مُبَاهَاة (moubâhât) : c'est interdit. Pour reconnaître la tombe : c'est permis (fiche 89). Sans raison : c'est déconseillé. Où bâtit-on ? Dans un cimetière commun, la terre appartient à tous les morts. Un mausolée, une coupole, une école y prennent la place des autres : al-Ḥaṭṭāb ne connaît aucun malikite qui le permette, que le mort soit un savant, un saint ou un roi. Que bâtit-on ? Un muret bas, pour que la famille retrouve les siens, est admis, même là, selon al-Ḥaṭṭāb. Al-Lakhmī dit pourquoi Mālik n'aimait pas les tombes blanchies : ce sont des demeures de l'au-delà, et le mort n'est embelli que par ses actes.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Ḥaṭṭāb)", avis: "Blanchir les tombes et bâtir dessus est déconseillé.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Ḥaṭṭāb)", avis: "Bâtir sur la tombe même est déconseillé en tout lieu ; bâtir autour l'est dans un cimetière, car on gêne les gens, mais non sur son propre terrain.", statut: "non_precise" },
      { auteur: "Ibn Bashīr (par al-Ḥaṭṭāb)", avis: "Bâtir par vanité est, à ce qu'il semble, interdit.", statut: "non_precise" },
      { auteur: "Ibn al-Qaṣṣār (par al-Ḥaṭṭāb)", avis: "Bâtir une maison autour d'une tombe, sur son propre terrain, est permis.", statut: "qawl" },
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Bâtir des maisons sur les morts est défendu ; un muret bas entre les tombes ne pose pas de problème.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : si l'on bâtit par vanité, ou dans un cimetière commun, « حَرُمَ وَوَجَبَ هَدْمُهُ » (al-Dardīr) ; « وَإِنْ خَلَا عَنْ ذَلِكَ كُرِهَ » (al-Dasūqī).",
    tarjih_hattab: "Un muret bas pour distinguer les tombes est permis même dans un cimetière commun : al-Ḥaṭṭāb suit al-Lakhmī, Ibn Rushd, ʿIyāḍ, Ibn Bashīr et Ibn ʿAbd al-Salām, contre ce que laissent entendre at-Tawḍīḥ et al-Fākihānī.",
    tanbihat: [
      "Ibn Rushd fixe la limite du muret : on doit pouvoir entrer de tous les côtés, sans porte (par al-Ḥaṭṭāb).",
      "Donner en waqf un bâtiment élevé dans un cimetière commun est nul ; les matériaux restent à leur propriétaire, qui doit les enlever (al-Ḥaṭṭāb).",
      "On ne creuse pas d'avance sa tombe dans un cimetière commun, car on prend la place d'un autre ; sur son terrain, c'est permis (al-Madkhal, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Une grande construction sur son propre terrain, sans vanité : permise (Ibn al-Qaṣṣār), défendue (al-Lakhmī), déconseillée (al-Māzarī, al-Madkhal). Al-Ḥaṭṭāb expose les trois.",
      "Le petit muret dans un cimetière commun : permis (al-Ḥaṭṭāb, al-Dasūqī), ou non (sens apparent d'at-Tawḍīḥ et d'al-Fākihānī)."
    ],
    exemple: "Un riche commerçant veut une coupole de marbre pour son père, dans le cimetière du village. Le conseil refuse : six familles n'auraient plus de place. On s'entend sur une bordure de pierres, haute d'une main, que l'on enjambe sans peine.",
    erreurs_frequentes: [
      "Croire qu'un mausolée est permis parce que le défunt était un saint homme.",
      "Aller démolir soi-même une construction ancienne : les textes parlent de l'autorité."
    ],
    termes: [
      { ar: "تَحْوِيز", translit: "tahwîz", def: "Entourer une tombe d'un muret." },
      { ar: "تَطْيِين", translit: "tatyîn", def: "Enduire une tombe de boue ou de terre." },
      { ar: "مُبَاهَاة", translit: "moubâhât", def: "Le fait de se vanter, de chercher à impressionner." }
    ],
    quiz: [
      { q: "Bâtir sur une tombe par vanité est :", choix: ["Permis", "Recommandé", "Sans importance", "Interdit"], bonne: 3, explication: "« وَإِنْ بُوهِيَ بِهِ حَرُمَ »." },
      { q: "Dans un cimetière commun, une coupole pour un savant est :", choix: ["Permise, à cause de son rang", "Recommandée", "Interdite", "Permise si elle est blanche"], bonne: 2, explication: "« وَأَمَّا الْبِنَاءُ الْكَثِيرُ فَلَا يَجُوزُ بِاتِّفَاقٍ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : une famille veut retrouver ses tombes dans un grand cimetière. Que peut-elle faire ?", choix: ["Un muret bas", "Une maison fermée à clé", "Un mausolée", "Une école"], bonne: 0, explication: "« وَلَا بَأْسَ بِالْحَائِطِ الْيَسِيرِ الِارْتِفَاعِ » (al-Lakhmī, par al-Ḥaṭṭāb)." },
      { q: "Selon al-Lakhmī, qu'est-ce qui embellit le mort ?", choix: ["Le marbre", "Ses actes", "La chaux", "Les fleurs"], bonne: 1, explication: "« وَإِنَّمَا يُزَيِّنُ الْمَيِّتَ عَمَلُهُ » (al-Lakhmī, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "241-247" },
    alertes: [
      "Le « ص » porte « وَتَبْيِيضُهُ » ; al-Dardīr et ʿUlaysh lisent « أَوْ تَبْيِيضُهُ ».",
      "Al-Dasūqī et ʿUlaysh citent un hadith selon lequel le mort n'entendrait plus l'adhān si sa tombe est enduite. Son authenticité n'est pas établie dans ces passages : il n'est pas repris.",
      "Texte : Mawāhib (569/793), citant at-Tawḍīḥ, porte « وَاخْتَارَ الْكَرَاهَةَ مِنْ إطْلَاقِ الْمُدَوَّنَةِ » ; lu « وَأَخَذَ », « il a tiré », d'après at-Tawḍīḥ (14442/664) (n° 1465).",
      "Texte : ʿUlaysh (21614/506) porte « إلَّا الْبِنَاءُ الَّذِي يُقْصَدُ بِهِ الْعَلَامَةُ » ; il manque une négation, d'après Mawāhib (569/793) et at-Tawḍīḥ : « لَا يُقْصَدُ » (n° 1466).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 424–425 (Shamela 21604, pages 423–424) ; témoins : al-Kharashī et al-ʿAdawī (91/493–494) ; al-Mawwāq (21611/793–794) ; ʿUlaysh (21614/505–506) ; at-Tawḍīḥ (14442/664)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-89",
    kitab: "sal", bab: "01", fasl: "21", ordre: 89,
    titre: "Permis pour la reconnaître : une pierre ou un morceau de bois, sans inscription",
    titre_ar: "وَجَازَ لِلتَّمْيِيزِ كَحَجَرٍ أَوْ خَشَبَةٍ بِلَا نَقْشٍ",
    objectif: "Savoir comment marquer une tombe.",
    matn: "وَجَازَ لِلتَّمْيِيزِ كَحَجَرٍ أَوْ خَشَبَةٍ بِلَا نَقْشٍ",
    regle_pratique: "On peut poser une pierre ou un morceau de bois sur la tombe pour la reconnaître ; y graver un nom ou une date est déconseillé.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "C'est une permission. Une inscription faite par vanité est interdite (al-Dardīr)."
    },
    explication: "Le Prophète ﷺ porta lui-même une grosse pierre à la tête de la tombe de ʿOuthmân ibn Mazʿoûn. Il dit : « Je marque ainsi la tombe de mon frère. » Il voulait la retrouver et y enterrer les siens. La règle vient de là. Al-Madkhal dit même que c'est recommandé. Une pierre suffit, ou un morceau de bois. Et une inscription ? Ibn al-Qāsim n'aimait pas la dalle sur laquelle on écrit. Ibn Rushd y voit une invention de gens riches, qui cherchaient à se vanter. D'autres savants étaient moins sévères : ils constataient que l'usage s'était répandu partout. Pour le Coran, al-Dardīr est plus ferme : l'interdit semble s'imposer, car on risque de le voir piétiné.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Māzarī, dans al-Ḥaṭṭāb)", avis: "Pas de mal à une pierre ou un bois pour reconnaître la tombe d'un proche, tant que rien n'y est écrit ; la dalle écrite est déconseillée.", statut: "non_precise" },
      { auteur: "Al-Madkhal (par al-Ḥaṭṭāb)", avis: "Marquer la tombe d'une pierre, à la tête, est recommandé.", statut: "qawl" },
      { auteur: "Ibn Rushd (par al-Ḥaṭṭāb)", avis: "La dalle écrite fait partie des innovations ; personne ne conteste qu'elle soit déconseillée.", statut: "non_precise" },
      { auteur: "Al-Ḥākim (par Ibn ʿArafa, dans al-Ḥaṭṭāb)", avis: "La pratique n'a pas suivi les hadiths qui le défendent : on écrit sur les tombes des imams, d'est en ouest.", statut: "qawl" },
      { auteur: "Ibn Qaddāḥ (par al-Burzulī, dans al-Ḥaṭṭāb)", avis: "Sur la tombe d'un homme de bien, c'est chose légère.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « بِلَا نَقْشٍ لِاسْمِهِ أَوْ تَارِيخِ مَوْتِهِ وَإِلَّا كُرِهَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le muret bas et l'enduit sont permis aussi quand ils servent seulement à reconnaître la tombe (al-Kharashī).",
      "Un seul repère suffit ; recouvrir la tombe de grosses pierres n'est pas bien (Mukhtaṣar al-Wāḍiḥa, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "La pierre : permise (Khalīl), recommandée (al-Madkhal).",
      "L'inscription : déconseillée (Ibn al-Qāsim, Ibn Rushd, al-Dardīr) ; tolérée (al-Ḥākim ; Ibn Qaddāḥ pour les gens de bien ; Ibn al-ʿArabī constate que l'usage est général)."
    ],
    exemple: "Un mois après l'enterrement, Selma ne retrouve plus la tombe de sa sœur parmi les autres. Son oncle va chercher une pierre plate et la plante à la tête. Pas de nom, pas de photo. Ils reviendront sans se tromper.",
    erreurs_frequentes: [
      "Croire qu'une tombe doit rester impossible à reconnaître.",
      "Graver des versets du Coran sur une dalle posée au sol."
    ],
    termes: [
      { ar: "قَبْر", translit: "qabr", def: "Tombe." },
      { ar: "نَقْش", translit: "naqch", def: "Gravure, inscription." },
      { ar: "مُبَاح", translit: "moubâh", def: "Acte neutre : le faire ou s'en abstenir revient au même." }
    ],
    quiz: [
      { q: "Que peut-on poser pour reconnaître une tombe ?", choix: ["Une statue", "Une maison", "Une pierre ou un morceau de bois", "Rien du tout"], bonne: 2, explication: "« كَحَجَرٍ أَوْ خَشَبَةٍ بِلَا نَقْشٍ »." },
      { q: "Y graver le nom et la date est, selon al-Dardīr :", choix: ["Recommandé", "Déconseillé", "Obligatoire", "Toujours interdit"], bonne: 1, explication: "« لِاسْمِهِ أَوْ تَارِيخِ مَوْتِهِ وَإِلَّا كُرِهَ » (al-Dardīr)." },
      { q: "Sur quelle tombe le Prophète ﷺ posa-t-il une pierre ?", choix: ["Celle de Ḥamza", "Celle de Jaʿfar", "Celle de Zaynab", "Celle de ʿUthmān ibn Maẓʿūn"], bonne: 3, explication: "« أُعَلِّمُ بِهِ قَبْرَ أَخِي » (Abū Dāwūd, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Selma veut faire graver un verset sur une dalle au sol. Pourquoi l'en dissuader ?", choix: ["Le Coran risque d'être piétiné", "Le marbre coûte cher", "Le verset est trop long", "Seul l'imam peut écrire"], bonne: 0, explication: "« لِأَنَّهُ يُؤَدِّي إلَى امْتِهَانِهِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "247" },
    alertes: [
      "Le « ص » reprend ce segment à partir de « كَحَجَرٍ ».",
      "La traduction du hadith est de nous.",
      "Texte : Mawāhib (569/792) attribue à « مُحَمَّدٍ » la parole « ne mettez pas de pierre sur ma tombe » ; lu « عُمَرَ », d'après al-Mawwāq (21611/794) et ʿUlaysh (21614/507) (n° 1467).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 425 (Shamela 21604, page 424) ; témoins : al-Kharashī et al-ʿAdawī (91/494) ; al-Mawwāq (21611/794–795) ; ʿUlaysh (21614/506–507) ; at-Tawḍīḥ (14442/664)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-90",
    kitab: "sal", bab: "01", fasl: "21", ordre: 90,
    titre: "On ne lave pas le martyr mort au combat, même en terre d'islam, même s'il n'a pas combattu",
    titre_ar: "وَلَا يُغَسَّلُ شَهِيدُ مُعْتَرَكٍ فَقَطْ وَلَوْ بِبَلَدِ الْإِسْلَامِ أَوْ لَمْ يُقَاتِلْ",
    objectif: "Comprendre qui, dans le droit classique, est enterré sans lavage ni prière.",
    matn: "وَلَا يُغَسَّلُ شَهِيدُ مُعْتَرَكٍ فَقَطْ وَلَوْ بِبَلَدِ الْإِسْلَامِ أَوْ لَمْ يُقَاتِلْ",
    regle_pratique: "Dans le droit classique, on ne lave pas celui qui est tué au combat contre une armée ennemie et l'on ne prie pas sur lui ; toutes les autres personnes que l'on appelle « martyrs » sont lavées, et l'on prie sur elles.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Le laver est interdit, d'après Ibn Rushd (par al-Dasūqī)."
    },
    explication: "Le mot شَهِيد (chahîd) a un sens large. Un hadith du Mouwatta' cite sept autres cas : l'épidémie, la noyade, le feu, l'effondrement, la maladie du ventre, la pleurésie, la mort en couches. Ces personnes ont la récompense du martyr, mais on les lave et l'on prie sur elles comme sur tout musulman. Khalīl ne parle que du شَهِيدُ مُعْتَرَكٍ (chahîdou mouʿtarak), celui qui meurt sur un champ de bataille. Mālik dit : ni lavage, ni parfum, ni prière ; on l'enterre dans ses vêtements. La règle est la même si l'ennemi avait envahi un pays musulman, et même si l'homme dormait ou n'avait pas combattu. Celui qui est tué par des voleurs ou injustement est lavé.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Le martyr du champ de bataille n'est ni lavé, ni parfumé, et l'on ne prie pas sur lui ; on l'enterre dans ses vêtements.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim, Ibn Wahb et Ashhab (par at-Tawḍīḥ)", avis: "La règle vaut aussi quand le combat a lieu en pays musulman.", statut: "mashhur" },
      { auteur: "Ibn Shaʿbān (par at-Tawḍīḥ)", avis: "En pays musulman, on le lave et l'on prie sur lui.", statut: "qawl" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Ceux que l'ennemi surprend et tue chez eux, sans combat, sont lavés et l'on prie sur eux.", statut: "qawl" },
      { auteur: "Ibn Wahb, Aṣbagh, Saḥnūn et Ibn Yūnus (par al-Mawwāq)", avis: "Ils ont le statut des martyrs du combat, hommes, femmes et enfants.", statut: "rajih" }
    ],
    muatamad: "Confirmé : « وَلَا يُغَسَّلُ شَهِيدُ مُعْتَرَكٍ أَيْ يَحْرُمُ تَغْسِيلُهُ » (al-Dardīr) ; pour ceux que l'ennemi tue chez eux, l'avis d'Ibn Wahb « هُوَ الْمُعْتَمَدُ » (al-Dasūqī, d'après son maître).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb distingue trois sortes de martyrs : pour ce monde et l'au-delà (mort au combat) ; pour l'au-delà seulement (les sept cas) ; pour ce monde seulement (celui qui avait volé du butin : il n'a pas la récompense entière).",
      "Celui qui est tué en défendant sa famille contre des voleurs est lavé (Ibn al-Qāsim, par al-Mawwāq)."
    ],
    divergences: [
      "Celui qu'un musulman tue par erreur, ou que les chevaux piétinent : al-Dardīr et al-Kharashī le comptent parmi les martyrs du combat. Al-Dasūqī, d'après al-Bannānī, retient le contraire : on le lave et l'on prie sur lui (Ibn Saḥnūn).",
      "L'interdiction de laver : affirmée par Ibn Rushd (al-Dasūqī) ; al-Kharashī dit ne pas l'avoir trouvée."
    ],
    exemple: "Dans un livre d'histoire, Yanis lit qu'à Ouhoud les morts furent enterrés sans être lavés. Son grand-père, lui, s'est noyé en mer. « Lui aussi est martyr ? » demande-t-il. Pour la récompense, oui, répond sa mère. Mais on l'a lavé et l'on a prié sur lui.",
    erreurs_frequentes: [
      "Enterrer sans lavage ni prière une personne morte de maladie ou dans un accident, parce qu'on la dit « martyre ».",
      "Se servir de cette fiche pour décider soi-même qui est martyr."
    ],
    termes: [
      { ar: "شَهِيد", translit: "chahîd", def: "Martyr : mort au combat contre l'ennemi, ou personne à qui le même mérite est promis (noyé, victime d'une épidémie…)." },
      { ar: "مُعْتَرَك", translit: "mouʿtarak", def: "Champ de bataille." },
      { ar: "غُسْل", translit: "ghousl", def: "Lavage majeur : purification de tout le corps, distincte des ablutions." }
    ],
    quiz: [
      { q: "À qui s'applique la règle « ni lavage ni prière » ?", choix: ["À tous les martyrs", "À celui qui est tué au combat contre une armée ennemie", "À ceux qui meurent en voyage", "Aux personnes âgées"], bonne: 1, explication: "« شَهِيدُ مُعْتَرَكٍ فَقَطْ »." },
      { q: "Une personne noyée est-elle lavée ?", choix: ["Non, elle est martyre", "Oui, mais sans prière", "Non, l'eau a suffi", "Oui, et l'on prie sur elle"], bonne: 3, explication: "« أَوْ مَاتَ بِغَرَقٍ أَوْ هَدْمٍ فَإِنَّهُ يُغَسَّلُ وَيُصَلَّى عَلَيْهِ » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : une femme est morte en couches. Sa famille croit qu'une martyre n'est pas lavée. Que lui dit-on ?", choix: ["On l'enterre dans ses vêtements", "On prie sans la laver", "On la lave et l'on prie sur elle", "On la lave sans prier"], bonne: 2, explication: "« فَيَجِبُ تَغْسِيلُهُمْ وَالصَّلَاةُ عَلَيْهِمْ » (ʿUlaysh)." },
      { q: "Et celui qui est tué par des voleurs ?", choix: ["On le lave", "On ne le lave pas", "On ne prie pas sur lui", "On attend le jugement"], bonne: 0, explication: "« أَوْ قَتَلَهُ اللُّصُوصُ » : lavé (Mālik, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "247-249" },
    alertes: [
      "Cette fiche expose une règle du droit classique sur les rites funéraires. Elle ne dit pas qui est martyr aujourd'hui, et n'aborde pas les règles de la guerre.",
      "Al-Ḥaṭṭāb rapporte, d'après as-Suyūṭī, une liste plus longue de martyrs pour l'au-delà ; le passage ne dit rien de l'authenticité de chaque récit : elle n'est pas reprise.",
      "Texte : ʿUlaysh (21614/507) porte « مُقَاصَفَةً » ; lu « مُغَافَصَةً », « par surprise », d'après al-Mawwāq (21611/795) (n° 1468).",
      "Pour les chevaux, Mawāhib (569/798) et al-Mawwāq (21611/795) portent « دَرَسَتْ », « fouler » ; ʿUlaysh (21614/508) et al-Kharashī écrivent « دَاسَتْ », « piétiner ». Le sens est le même.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 425–426 (Shamela 21604, pages 424–425) ; témoins : al-Kharashī et al-ʿAdawī (91/494) ; al-Mawwāq (21611/795) ; ʿUlaysh (21614/507–508) ; at-Tawḍīḥ (14442/645)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-250 */
]);
