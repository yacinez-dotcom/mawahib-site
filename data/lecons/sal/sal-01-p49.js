/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 49 — v49.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl sal-01-21 (les funérailles).
   v49.0 : unité 242 — sal-01-21-46 à -51, après le lavage ; le linceul (Mawāhib, t. 2, p. 223–225 ; al-Dardīr / al-Dasūqī, t. 1,
           p. 416–417) (2026-12-24) ; nouvelle partie : sal-01-p48.js est figé à ≈ 170 Ko ; n° 1407 à 1409 ; témoins : al-Kharashī
           et al-ʿAdawī (91/475, 478–480), al-Mawwāq (21611/760, 767–770), ʿUlaysh (21614/483–485),
           at-Tawḍīḥ (14442/628–629, 634–635, 637, 639). */
App.data.ajouterFiches([
  /* Unité 242 — sal-01-21-46 à -51 : les funérailles (après le lavage ; le linceul) */
  {
    id: "sal-01-21-46",
    kitab: "sal", bab: "01", fasl: "21", ordre: 46,
    titre: "On le sèche",
    titre_ar: "وَنُشِّفَ",
    objectif: "Savoir sécher le défunt avant de l'envelopper.",
    matn: "وَنُشِّفَ",
    regle_pratique: "Après le dernier lavage, il est recommandé de sécher le défunt avec un linge propre, en gardant son intimité couverte, avant de lui mettre le linceul.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Si on ne le sèche pas, le lavage reste valable ; le linceul risque seulement d'être mouillé (ʿUlaysh)."
    },
    explication: "Le lavage est fini. Le corps est encore humide. On le sèche doucement : c'est le تَنْشِيف (tanchîf). Pourquoi ? ʿUlaysh répond : pour que le linceul ne soit pas trempé, car une étoffe mouillée s'abîme vite dans la tombe. Pendant que l'on essuie, le pagne reste en place. Une question s'est posée : le linge qui a servi est-il devenu impur ? Tout dépend de ce que l'on pense du corps humain après la mort. Ceux qui le disent impur font laver le linge. L'avis le plus fort est que l'être humain ne devient pas impur en mourant. Le linge est donc pur.",
    aqwal: [
      { auteur: "Ashhab (par al-Mawwāq)", avis: "Quand on a fini, on essuie l'eau avec un linge, l'intimité restant couverte.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd al-Ḥakam (par al-Ḥaṭṭāb, al-Kharashī)", avis: "Le linge qui a servi à sécher devient impur.", statut: "qawl" },
      { auteur: "Saḥnūn (par al-Ḥaṭṭāb, al-Kharashī)", avis: "Il reste pur.", statut: "rajih" }
    ],
    muatamad: "Confirmé : « وَنُشِّفَ نَدْبًا قَبْلَ تَكْفِينِهِ » (al-Dardīr). Pour le linge, « الرَّاجِحُ الطَّهَارَةُ » (al-ʿAdawī).",
    tarjih_hattab: null,
    tanbihat: [
      "Khalīl emploie un verbe qui pourrait faire croire à une obligation ; c'est bien une recommandation (al-Dasūqī, al-ʿAdawī).",
      "At-Tūnisī disait de ne pas prier avec ce linge avant de l'avoir lavé (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Le linge : impur (Ibn ʿAbd al-Ḥakam) ou pur (Saḥnūn ; avis jugé juste par al-Bayān et at-Tanbīhāt, d'après at-Tawḍīḥ)."
    ],
    exemple: "Rania essuie sa grand-mère avec une grande serviette, du visage aux pieds, en passant sous le linge qui la couvre. Puis on la porte sur le linceul déjà étendu. La serviette ira à la machine avec le reste, simplement par propreté.",
    erreurs_frequentes: [
      "Envelopper le défunt encore ruisselant.",
      "Jeter le linge en croyant qu'il est impur pour toujours."
    ],
    termes: [
      { ar: "تَنْشِيف", translit: "tanchîf", def: "Séchage : ici, essuyer le corps du défunt après le lavage." },
      { ar: "كَفَن", translit: "kafan", def: "Linceul : les étoffes dans lesquelles on enveloppe le défunt." }
    ],
    quiz: [
      { q: "Que fait-on entre le dernier lavage et le linceul ?", choix: ["On attend une nuit", "On sèche le corps", "On refait les ablutions", "On prie deux rakʿas"], bonne: 1, explication: "« وَنُشِّفَ نَدْبًا قَبْلَ تَكْفِينِهِ » (al-Dardīr)." },
      { q: "Pourquoi, selon ʿUlaysh ?", choix: ["Pour réchauffer le corps", "Pour gagner du temps", "Pour effacer le camphre", "Pour ne pas mouiller le linceul"], bonne: 3, explication: "« لِئَلَّا يَبُلَّ الْكَفَنَ » (ʿUlaysh)." },
      { q: "Mise en situation : Rania se demande si la serviette est devenue impure. Que dit l'avis le plus fort ?", choix: ["Elle est pure", "Elle est impure, il faut la brûler", "Elle est impure pour les hommes seulement", "On ne peut pas savoir"], bonne: 0, explication: "« الرَّاجِحُ الطَّهَارَةُ » (al-ʿAdawī)." },
      { q: "Que devient l'intimité du défunt pendant que l'on essuie ?", choix: ["On la découvre", "On la parfume", "Elle reste couverte", "On la montre à la famille"], bonne: 2, explication: "« وَعَوْرَتُهُ مَسْتُورَةٌ » (Ashhab, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "223-224" },
    alertes: [
      "Le « ص » porte « وَنَشَّفَ » ; al-Dardīr et ʿUlaysh lisent « وَنُشِّفَ ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 416 (Shamela 21604, page 415) ; témoins : al-Kharashī et al-ʿAdawī (91/478–479) ; al-Mawwāq (21611/768) ; ʿUlaysh (21614/483) ; at-Tawḍīḥ (14442/634)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-46b",
    kitab: "sal", bab: "01", fasl: "21", ordre: 46,
    titre: "Celui qui l'a lavé se lave à son tour",
    titre_ar: "وَاغْتِسَالُ غَاسِلِهِ",
    objectif: "Savoir si celui qui a lavé un défunt doit se laver à son tour.",
    matn: "وَاغْتِسَالُ غَاسِلِهِ",
    regle_pratique: "Il est recommandé à celui qui a lavé un défunt de se laver tout le corps quand il a fini ; ce n'est pas une obligation, et aucune intention particulière n'est exigée.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "S'il ne le fait pas, il peut prier avec ses ablutions : ce lavage n'est pas dû à une impureté rituelle (Ibn Rushd, par al-Mawwāq)."
    },
    explication: "Un hadith du Mouwaṭṭa' dit : « Qui lave un mort, qu'il se lave. » Est-ce un ordre strict ? Certains l'ont compris ainsi. Pour la plupart, non, car laver un mort ne rend pas impur. Alors pourquoi ? Al-Kharashī donne une belle raison. Celui qui sait qu'il va se laver après n'a pas peur des éclaboussures. Il fait donc son travail à fond, sans se protéger. ʿUlaysh en ajoute une autre : c'est une épreuve, et l'eau redonne des forces. Comme il s'agit de propreté, il n'y a pas besoin d'intention.",
    aqwal: [
      { auteur: "Mālik, Ibn al-Qāsim et Ashhab (par an-Nawādir, dans at-Tawḍīḥ)", avis: "Se laver ensuite est recommandé.", statut: "non_precise" },
      { auteur: "Mālik, dans al-Wāḍiḥa (par al-Mawwāq)", avis: "Il n'a pas à se laver ; c'est l'avis de la plupart.", statut: "qawl" },
      { auteur: "Ibn al-Qāsim, d'après Mālik (par Ibn Rushd, cité par al-Mawwāq)", avis: "Se laver est obligatoire.", statut: "qawl" },
      { auteur: "Ibn Shaʿbān (par al-Dasūqī)", avis: "Il lave seulement ce qui a touché le défunt ou a été éclaboussé.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَنُدِبَ اغْتِسَالُ غَاسِلِهِ بَعْدَ فَرَاغِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La recommandation vaut aussi pour une femme qui a ses règles (al-Kharashī).",
      "Porter le défunt n'oblige pas à refaire ses ablutions (Mālik, par at-Tawḍīḥ)."
    ],
    divergences: [
      "Recommandé (Khalīl, al-Dardīr), non demandé (Mālik, al-Wāḍiḥa), ou obligatoire (une autre version de Mālik). Ibn Rushd dit que le raisonnement appuie l'avis selon lequel ce n'est pas obligatoire."
    ],
    exemple: "Tarek a lavé un voisin. L'eau a coulé partout, il ne s'en est pas soucié. En rentrant, il prend une douche complète et met des vêtements propres. Si la prière avait commencé tout de suite, il aurait pu prier avec ses ablutions.",
    erreurs_frequentes: [
      "Croire que l'on est en état de grande impureté après avoir lavé un mort.",
      "Laver le défunt à moitié, de peur d'être mouillé."
    ],
    termes: [
      { ar: "غَاسِل", translit: "ghâsil", def: "Celui qui lave le défunt." },
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." }
    ],
    quiz: [
      { q: "Que recommande-t-on à celui qui vient de laver un défunt ?", choix: ["De se laver", "De jeûner", "De ne pas prier ce jour-là", "De s'isoler"], bonne: 0, explication: "« وَاغْتِسَالُ غَاسِلِهِ »." },
      { q: "Quelle raison donne al-Kharashī ?", choix: ["Le mort est impur", "Il lavera mieux, sans craindre d'être mouillé", "C'est une punition", "Cela plaît aux voisins"], bonne: 1, explication: "« فَإِذَا وَطَّنَ نَفْسَهُ عَلَى الْغُسْلِ فَيُمْكِنُهُ أَكْثَرُ » (al-Kharashī)." },
      { q: "Mise en situation : Tarek a fini, et la prière du défunt commence. Il a ses ablutions. Peut-il prier sans s'être douché ?", choix: ["Non, il doit se doucher d'abord", "Non, il a perdu ses ablutions", "Oui, mais assis", "Oui, ce n'est pas obligatoire"], bonne: 3, explication: "« لِأَنَّ غَسْلَ الْمَيِّتِ لَيْسَ لِحَدَثٍ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Faut-il une intention pour ce lavage ?", choix: ["Oui, comme après un rapport", "Oui, dite à voix haute", "Non", "Non, sauf le vendredi"], bonne: 2, explication: "« لَا يَحْتَاجُ هَذَا الْغُسْلُ لِنِيَّةٍ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "223" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 416 (Shamela 21604, page 415) ; témoins : al-Kharashī et al-ʿAdawī (91/479) ; al-Mawwāq (21611/768) ; ʿUlaysh (21614/483–484) ; at-Tawḍīḥ (14442/628–629)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-47",
    kitab: "sal", bab: "01", fasl: "21", ordre: 47,
    titre: "Un linceul blanc et parfumé d'encens",
    titre_ar: "وَبَيَاضُ الْكَفَنِ وَتَجْمِيرُهُ",
    objectif: "Savoir choisir et parfumer le linceul.",
    matn: "وَبَيَاضُ الْكَفَنِ وَتَجْمِيرُهُ",
    regle_pratique: "Il est recommandé que le linceul soit blanc, de préférence en coton, et de le parfumer avec de l'encens, un nombre impair de fois.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Un linceul d'une autre couleur permise reste valable ; le blanc est une recommandation (al-Dardīr)."
    },
    explication: "« Portez du blanc, et enveloppez-y vos morts », dit un hadith cité par Ibn Yūnus. Coton ou lin conviennent, mais le coton est préféré. Sanad disait : parce qu'il couvre mieux. Al-Ḥaṭṭāb n'est pas convaincu, car certains lins couvrent autant. La vraie raison, dit-il, est que le Prophète ﷺ fut enveloppé dans du coton. Une rayure ou une bordure de couleur ne gêne pas. Ensuite vient le تَجْمِير (tajmîr) : passer l'étoffe dans la fumée d'encens. On l'étend au-dessus, sur un support, pour que l'odeur s'accroche. Trois fois, cinq ou sept.",
    aqwal: [
      { auteur: "Aṭ-Ṭirāz (par al-Ḥaṭṭāb)", avis: "Coton ou lin, sans soie ; une marque ou une bordure n'empêche pas l'étoffe d'être blanche.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb, al-Mawwāq)", avis: "On parfume le linceul un nombre impair de fois ; un nombre pair ne gêne pas.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par Ibn ʿArafa, cité par al-Mawwāq)", avis: "La laine convient aussi.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَنُدِبَ بَيَاضُ الْكَفَنِ وَتَجْمِيرُهُ بِالْجِيمِ أَيْ تَطْيِيبُهُ بِالْبَخُورِ » (al-Dardīr).",
    tarjih_hattab: "Il corrige la raison donnée par Sanad : le coton est préféré parce que le Prophète ﷺ y fut enveloppé, et non parce qu'il couvre mieux.",
    tanbihat: [
      "Al-Bisāṭī lisait un autre mot, « تَخْمِير », superposer les étoffes ; al-Ḥaṭṭāb y voit une erreur évidente de lecture.",
      "Ibn ʿUmar parfumait ses propres habits du vendredi un nombre impair de fois (al-Ḥaṭṭāb).",
      "Un linceul noir est déconseillé (at-Tawḍīḥ)."
    ],
    divergences: [
      "La laine : non demandée (Sanad, d'après al-Ḥaṭṭāb) ; possible (Ibn Ḥabīb).",
      "« تَجْمِير », parfumer (al-Ḥaṭṭāb, al-Dardīr, al-Kharashī) ; ʿUlaysh retient aussi « تَخْمِير », poser les étoffes l'une sur l'autre pour que l'odeur y reste."
    ],
    exemple: "Anwar étend trois étoffes de coton blanc sur un séchoir, dans une pièce fermée. Il pose dessous un petit brûleur d'encens et attend que la fumée passe au travers. Il recommence deux fois. Trois en tout.",
    erreurs_frequentes: [
      "Choisir une étoffe de soie pour honorer le défunt.",
      "Poser l'encens si près que le tissu brûle."
    ],
    termes: [
      { ar: "تَجْمِير", translit: "tajmîr", def: "Le fait de parfumer une étoffe à la fumée d'encens." },
      { ar: "بَخُور", translit: "bakhoûr", def: "Encens : ce que l'on brûle pour parfumer." },
      { ar: "كَفَن", translit: "kafan", def: "Linceul : les étoffes dans lesquelles on enveloppe le défunt." }
    ],
    quiz: [
      { q: "Quelle couleur recommande-t-on pour le linceul ?", choix: ["Le noir", "Le vert", "Le rouge", "Le blanc"], bonne: 3, explication: "« وَبَيَاضُ الْكَفَنِ »." },
      { q: "Pourquoi préfère-t-on le coton, selon al-Ḥaṭṭāb ?", choix: ["Le Prophète ﷺ y fut enveloppé", "Il est toujours moins cher", "Il couvre toujours mieux", "Il dure plus longtemps"], bonne: 0, explication: "« لِكَوْنِهِ … كُفِّنَ فِيهِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : l'étoffe blanche trouvée par Anwar a une fine bordure bleue. Peut-il l'utiliser ?", choix: ["Non, elle doit être toute blanche", "Non, sauf pour un enfant", "Oui, cela ne gêne pas", "Oui, s'il la découpe"], bonne: 2, explication: "« مِنْ عَلَمٍ أَوْ حَاشِيَةٍ فَلَا يُخْرِجُهُ ذَلِكَ » (aṭ-Ṭirāz, par al-Ḥaṭṭāb)." },
      { q: "Combien de fois parfume-t-on le linceul, de préférence ?", choix: ["Deux fois", "Un nombre impair de fois", "Quarante fois", "Jamais"], bonne: 1, explication: "« يُجَمَّرُ وِتْرًا » (Ashhab, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "224-225" },
    alertes: [
      "La fiche réunit deux lemmes du « ص ».",
      "Texte : Mawāhib (569/775) porte « وَقَدْ أَجْمَرْت ثِيَابَهُ بَعْدَ ذَلِكَ وَتُرِكَ » ; lu « وِتْرًا », un nombre impair, d'après la suite, « وَإِنْ أَجْمَرْتهَا شَفْعًا » (n° 1407).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 416 (Shamela 21604, page 415) ; témoins : al-Kharashī et al-ʿAdawī (91/479–480) ; al-Mawwāq (21611/768–769) ; ʿUlaysh (21614/484) ; at-Tawḍīḥ (14442/639)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-47b",
    kitab: "sal", bab: "01", fasl: "21", ordre: 47,
    titre: "L'envelopper aussitôt après le lavage",
    titre_ar: "وَعَدَمُ تَأَخُّرِهِ عَنْ الْغُسْلِ",
    objectif: "Savoir quand mettre le linceul.",
    matn: "وَعَدَمُ تَأَخُّرِهِ عَنْ الْغُسْلِ",
    regle_pratique: "Il est recommandé de mettre le linceul aussitôt après le lavage ; attendre est déconseillé.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Si l'on a attendu, on ne refait pas le lavage (Ibn al-Qāsim, par at-Tawḍīḥ)."
    },
    explication: "Tout est prêt : le linceul est étendu, parfumé. On y pose le défunt dès qu'il est sec. Pourquoi se presser ? Al-Dardīr répond : pour que rien ne sorte du corps entre-temps. Il faudrait nettoyer de nouveau. ʿUlaysh ajoute la raison générale : on se hâte de préparer et d'enterrer le défunt. Mais il arrive que l'on doive attendre. On lave le soir, et l'enterrement est le lendemain. Ibn al-Qāsim rassure : le lavage reste valable, on n'a simplement pas fait au mieux.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Mawwāq, at-Tawḍīḥ)", avis: "Lavé le soir et enveloppé le lendemain : le lavage suffit, même si l'on a laissé le meilleur.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَعَدَمُ تَأَخُّرِهِ أَيْ التَّكْفِينِ عَنْ الْغُسْلِ خَوْفَ خُرُوجِ شَيْءٍ مِنْهُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Quelque chose peut sortir même sans attendre : c'est rare, et cela devient fréquent quand le temps passe (al-Dasūqī)."
    ],
    divergences: [
      "Concordance — al-Dardīr, al-Kharashī, al-Mawwāq, ʿUlaysh et at-Tawḍīḥ donnent la même règle ; al-Kharashī précise qu'attendre est déconseillé."
    ],
    exemple: "À la salle de lavage, l'équipe de Souad a tout organisé avant de commencer : les étoffes sont étendues sur la table voisine. Dès que la défunte est sèche, quatre mains la soulèvent. Le linceul est noué cinq minutes plus tard.",
    erreurs_frequentes: [
      "Commencer le lavage sans avoir préparé le linceul.",
      "Refaire le lavage le lendemain parce que l'on a attendu."
    ],
    termes: [
      { ar: "تَكْفِين", translit: "takfîn", def: "Le fait d'envelopper le défunt dans le linceul." },
      { ar: "كَفَن", translit: "kafan", def: "Linceul : les étoffes dans lesquelles on enveloppe le défunt." }
    ],
    quiz: [
      { q: "Quand met-on le linceul ?", choix: ["Avant le lavage", "Trois jours après", "Aussitôt après le lavage", "Au bord de la tombe"], bonne: 2, explication: "« وَعَدَمُ تَأَخُّرِهِ عَنْ الْغُسْلِ »." },
      { q: "Pourquoi ne pas attendre ?", choix: ["De peur qu'il se réveille", "De peur que quelque chose sorte du corps", "De peur que l'encens s'éteigne", "Parce que le lavage expire"], bonne: 1, explication: "« خَوْفَ خُرُوجِ شَيْءٍ مِنْهُ » (al-Dardīr)." },
      { q: "Mise en situation : un défunt a été lavé hier soir, et on l'enveloppe ce matin. Rien n'est sorti du corps. Refait-on le lavage ?", choix: ["Oui, il date d'hier", "Oui, trois fois", "Non, mais on refait les ablutions", "Non, il suffit"], bonne: 3, explication: "« فلا يعاد غسله وقد ترك الأولى » (Ibn al-Qāsim, par at-Tawḍīḥ)." },
      { q: "Attendre sans raison est :", choix: ["Déconseillé", "Recommandé", "Obligatoire", "Une impureté"], bonne: 0, explication: "« وَحُكْمُ تَأْخِيرِهِ عَنْ الْغُسْلِ مَكْرُوهٌ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "224" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 416–417 (Shamela 21604, pages 415–416) ; témoins : al-Kharashī et al-ʿAdawī (91/480) ; al-Mawwāq (21611/769) ; ʿUlaysh (21614/484) ; at-Tawḍīḥ (14442/634)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-48",
    kitab: "sal", bab: "01", fasl: "21", ordre: 48,
    titre: "Plus d'une étoffe",
    titre_ar: "وَالزِّيَادَةُ عَلَى الْوَاحِدِ",
    objectif: "Savoir si une seule étoffe suffit pour le linceul.",
    matn: "وَالزِّيَادَةُ عَلَى الْوَاحِدِ",
    regle_pratique: "Une seule étoffe suffit, mais il est recommandé d'en mettre plus d'une.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "S'en tenir à une seule, quand on peut faire mieux, est déconseillé (al-Jazūlī, par al-Dardīr)."
    },
    explication: "Une étoffe, c'est le minimum. Mais une seule laisse deviner les formes du corps. Deux couvrent mieux. Et trois couvrent bien, avec en plus l'avantage du nombre impair. Al-Kharashī les compte comme des marches : la première recommandation est de dépasser une étoffe, la seconde est d'arriver à un nombre impair. Et si le défunt avait demandé une seule étoffe ? Un héritier en ajoute une deuxième, de lui-même. Il n'a rien à rembourser aux autres, dit Saḥnūn. Se contenter d'une seule n'est pas un mérite, explique Ibn Rushd : cette demande n'oblige donc personne.",
    aqwal: [
      { auteur: "Mālik, dans la Mudawwana (par al-Mawwāq)", avis: "Mieux vaut ne pas envelopper le défunt dans moins de trois étoffes, sauf si l'on n'en trouve pas.", statut: "non_precise" },
      { auteur: "Saḥnūn (par al-Mawwāq)", avis: "Un héritier qui ajoute une étoffe, malgré le testament, n'a rien à rembourser.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq, al-Ḥaṭṭāb)", avis: "On n'est tenu d'exécuter un testament que pour ce qui est un acte pieux ; se limiter à une étoffe n'en est pas un.", statut: "non_precise" },
      { auteur: "Mālik, dans al-Majmūʿa (par al-Ḥaṭṭāb)", avis: "Si une femme n'a que deux étoffes, on l'enveloppe dans les deux ; de même pour un enfant.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَالِاثْنَانِ أَفْضَلُ مِنْ الْوَاحِدِ وَإِنْ كَانَ وِتْرًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Pour un tout petit enfant, une seule étoffe suffit (Ashhab, Saḥnūn, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Concordance — al-Ḥaṭṭāb, al-Dardīr, al-Kharashī, al-Mawwāq et ʿUlaysh donnent la même règle."
    ],
    exemple: "Dans un pays en guerre, il ne reste qu'un drap pour envelopper Hassan. On fait avec, et c'est valable. Un voisin arrive avec une nappe blanche, propre. On l'ajoute : deux valent mieux qu'une.",
    erreurs_frequentes: [
      "Se contenter d'une étoffe alors que l'on peut en acheter trois.",
      "Croire que l'on a mal enterré quelqu'un parce qu'il n'y avait qu'un drap."
    ],
    termes: [
      { ar: "كَفَن", translit: "kafan", def: "Linceul : les étoffes dans lesquelles on enveloppe le défunt." },
      { ar: "وَصِيَّة", translit: "wasiyya", def: "Testament : ce que l'on demande de faire après sa mort, sur le tiers de ses biens au plus." }
    ],
    quiz: [
      { q: "Combien d'étoffes au minimum ?", choix: ["Trois", "Une", "Cinq", "Sept"], bonne: 1, explication: "Dépasser « الْوَاحِدِ » est recommandé : une suffit donc." },
      { q: "Pourquoi deux valent-elles mieux qu'une ?", choix: ["Elles couvrent mieux", "Elles coûtent moins", "Deux est un nombre impair", "Elles sont plus légères"], bonne: 0, explication: "« وَالِاثْنَانِ أَسْتَرُ » (al-Kharashī)." },
      { q: "Mise en situation : Hassan avait demandé une seule étoffe. Son fils en ajoute une. Doit-il la rembourser à ses frères ?", choix: ["Oui, en entier", "Oui, la moitié", "Non", "Non, mais il doit jeûner"], bonne: 2, explication: "« أَنَّهُ لَا ضَمَانَ عَلَى الْوَارِثِ » (Saḥnūn, par al-Mawwāq)." },
      { q: "S'en tenir à une seule étoffe, quand on peut faire mieux, est :", choix: ["Obligatoire", "Recommandé", "Une innovation", "Déconseillé"], bonne: 3, explication: "« وَصَرَّحَ الْجُزُولِيُّ بِكَرَاهَةِ الِاقْتِصَارِ عَلَيْهِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "224" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 417 (Shamela 21604, page 416) ; témoins : al-Kharashī et al-ʿAdawī (91/480) ; al-Mawwāq (21611/767, 769–770) ; ʿUlaysh (21614/484)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-49",
    kitab: "sal", bab: "01", fasl: "21", ordre: 49,
    titre: "On n'impose pas ce surplus à des héritiers qui refusent, sauf testament, dans la limite du tiers",
    titre_ar: "وَلَا يُقْضَى بِالزَّائِدِ إنْ شَحَّ الْوَارِثُ إلَّا أَنْ يُوصِيَ فَفِي ثُلُثِهِ",
    objectif: "Savoir ce que l'on peut exiger des héritiers pour le linceul.",
    matn: "وَلَا يُقْضَى بِالزَّائِدِ إنْ شَحَّ الْوَارِثُ إلَّا أَنْ يُوصِيَ فَفِي ثُلُثِهِ",
    regle_pratique: "Si les héritiers refusent de payer plus d'une étoffe, on ne les y oblige pas, selon Khalīl ; mais si le défunt l'a demandé par testament, on prend le surplus sur le tiers de ses biens.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Un testament qui demande plus de sept étoffes est sans effet, car c'est du gaspillage (al-Dardīr)."
    },
    explication: "Ajouter des étoffes est une recommandation. Un juge n'impose pas une recommandation. Voilà le raisonnement de Khalīl. Une exception : la وَصِيَّة (wasiyya), le testament. Chacun peut disposer du tiers de ses biens. S'il a demandé trois étoffes, les deux de plus se prennent sur ce tiers, à condition qu'il n'ait pas de dettes. Mais d'autres savants lisent Khalīl autrement. Pour al-Oujhoûrî, il parle de la qualité : on n'impose pas une étoffe plus belle que ses habits du vendredi. Pour le nombre, trois étoffes sont un droit du défunt, et le juge peut les imposer.",
    aqwal: [
      { auteur: "Al-Laqānī, suivi par al-Kharashī (par al-Dasūqī)", avis: "On n'impose qu'une étoffe.", statut: "non_precise" },
      { auteur: "ʿĪsā (par al-Kharashī, at-Tawḍīḥ)", avis: "On oblige héritiers et créanciers à payer trois étoffes.", statut: "qawl" },
      { auteur: "Al-Ujhūrī, suivi par al-Bannānī (par al-Dasūqī)", avis: "On n'impose pas une plus belle étoffe, mais on impose trois étoffes.", statut: "qawl" },
      { auteur: "Mālik et Ibn al-Qāsim (par Ibn Rushd, cité par al-Mawwāq)", avis: "Le défunt a demandé un linceul trop luxueux : l'excès revient aux héritiers. Saḥnūn le prenait sur le tiers.", statut: "non_precise" }
    ],
    muatamad: "Discuté : al-Dardīr explique Khalīl comme al-Laqānī. Al-Dasūqī dit que c'est le sens le plus apparent du texte, mais rapporte aussi l'autre lecture, qu'al-Bannānī retient et que certains disent « الْمُعْتَمَدُ » (al-ʿAdawī).",
    tarjih_hattab: null,
    tanbihat: [
      "Un étranger meurt sans héritier connu et ne laisse qu'un ou deux dinars : Saḥnūn est d'avis de tout employer pour son linceul, son parfum et sa tombe (Sanad, par al-Ḥaṭṭāb).",
      "Pour un homme, ʿUlaysh fixe la limite du testament à cinq étoffes, et à sept pour une femme."
    ],
    divergences: [
      "Peut-on obliger les héritiers à payer trois étoffes ? Non (al-Laqānī, al-Kharashī, qui y voit l'avis de l'école) ; oui (ʿĪsā, al-Ujhūrī, al-Bannānī).",
      "Al-Kharashī dit faible l'avis de ʿĪsā ; Ibn ʿAbd as-Salām le trouvait pourtant plus clair."
    ],
    exemple: "Adil avait écrit : « Trois étoffes pour moi. » Il laisse 900 euros et aucune dette. Un héritier veut une seule étoffe. On lui montre l'écrit : les deux de plus coûtent 40 euros, bien moins que le tiers. On suit la demande d'Adil.",
    erreurs_frequentes: [
      "Demander par testament un linceul de grand luxe.",
      "Croire que les dettes passent après un testament."
    ],
    termes: [
      { ar: "وَصِيَّة", translit: "wasiyya", def: "Testament : ce que l'on demande de faire après sa mort, sur le tiers de ses biens au plus." },
      { ar: "وَارِث", translit: "wârith", def: "Héritier : celui à qui revient une part des biens du défunt." },
      { ar: "سَرَف", translit: "saraf", def: "Gaspillage, dépense excessive." }
    ],
    quiz: [
      { q: "Le défunt a demandé trois étoffes par testament. Sur quoi paie-t-on le surplus ?", choix: ["La moitié de ses biens", "Les biens de l'imam", "Le tiers de ses biens", "Rien : on refuse"], bonne: 2, explication: "« إلَّا أَنْ يُوصِيَ فَفِي ثُلُثِهِ »." },
      { q: "Pourquoi, selon al-Dardīr, n'impose-t-on pas le surplus aux héritiers ?", choix: ["Ils sont trop nombreux", "Le tissu est interdit", "Le juge est absent", "C'est une recommandation, non une obligation"], bonne: 3, explication: "« إذْ لَا يُقْضَى بِمُسْتَحَبٍّ » (al-Dardīr)." },
      { q: "Mise en situation : quelqu'un demande par écrit un linceul de douze étoffes. Que fait-on ?", choix: ["On achète les douze", "On ne suit pas cette demande", "On en achète onze", "On demande aux voisins"], bonne: 1, explication: "« بِأَنْ يُوصِيَ بِأَكْثَرَ مِنْ سَبْعَةٍ وَإِلَّا بَطَلَتْ الْوَصِيَّةُ » (al-Dardīr)." },
      { q: "Comment al-Ujhūrī comprend-il Khalīl ?", choix: ["Il parle de la qualité, non du nombre", "Il parle des femmes seulement", "Il parle de la couleur", "Il parle de l'encens"], bonne: 0, explication: "« أَيْ فِي الصِّفَةِ عَلَى مَا يَلْبَسُهُ فِي جُمَعِهِ وَأَعْيَادِهِ » (al-Ujhūrī, par al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "224" },
    alertes: [
      "La fiche réunit deux lemmes du « ص », qui porte « الْوَرَثَةُ » là où al-Dardīr lit « الْوَارِثُ ».",
      "Qualification : « mandub » est celle du surplus d'étoffes ; la fiche dit s'il peut être exigé.",
      "Texte : al-Mawwāq (21611/769–770) porte deux fois « ثَلَاثَةِ أَبْوَابٍ », trois portes ; lu « ثَلَاثَةِ أَثْوَابٍ », trois étoffes, d'après la même page (n° 1408).",
      "Règles du droit classique, exposées telles que le texte les donne ; pour un cas réel, on consulte une personne compétente.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 417 (Shamela 21604, page 416) ; témoins : al-Kharashī et al-ʿAdawī (91/480) ; al-Mawwāq (21611/769) ; ʿUlaysh (21614/484) ; at-Tawḍīḥ (14442/637)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-50",
    kitab: "sal", bab: "01", fasl: "21", ordre: 50,
    titre: "L'obligation : une étoffe qui le couvre tout entier, ou seulement son intimité ? Deux avis",
    titre_ar: "وَهَلْ الْوَاجِبُ ثَوْبٌ يَسْتُرُهُ أَوْ سَتْرُ الْعَوْرَةِ وَالْبَاقِي سُنَّةٌ خِلَافٌ",
    objectif: "Savoir ce que le linceul doit couvrir au minimum.",
    matn: "وَهَلْ الْوَاجِبُ ثَوْبٌ يَسْتُرُهُ أَوْ سَتْرُ الْعَوْرَةِ وَالْبَاقِي سُنَّةٌ خِلَافٌ",
    regle_pratique: "Selon l'avis le plus fort, on doit au défunt une étoffe qui le couvre tout entier ; un autre avis dit que seule son intimité doit l'être, le reste étant une sunna. Pour une femme, tous exigent de couvrir tout le corps.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "S'il n'y a pas assez de tissu, on couvre ce que l'on peut, l'intimité d'abord (al-Lakhmī, par al-ʿAdawī)."
    },
    explication: "Quelle est la part obligatoire du linceul ? Khalīl cite deux réponses. La première : tout le corps. Un vivant n'est tenu de couvrir que son intimité, mais un mort, lui, est couvert en entier. Khalīl y voit ce que les savants ont en tête quand ils parlent du linceul. La seconde : comme pour un vivant, seulement l'intimité, عَوْرَة (ʿawra) ; couvrir le reste est une sunna. C'est l'avis d'Ibn ʿAbd al-Barr et d'Ibn Rushd. En pratique, cela change peu de choses. Même pour ceux qui suivent le second avis, le juge impose de tout couvrir.",
    aqwal: [
      { auteur: "Ibn Bashīr (par al-Ḥaṭṭāb)", avis: "Au minimum, une étoffe qui le couvre tout entier ; il affirme qu'il n'y a pas de désaccord pour le mort.", statut: "rajih" },
      { auteur: "Abū ʿUmar et Ibn Rushd (par Ibn ʿArafa, cité par al-Ḥaṭṭāb)", avis: "L'obligation est de couvrir l'intimité ; le reste est une sunna.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « الرَّاجِحَ مِنْ هَذَيْنِ الْقَوْلَيْنِ أَوَّلُهُمَا » (al-Dasūqī, d'après al-Majmūʿ) ; de même ʿUlaysh. Pour la femme : « فَالْوَاجِبُ سَتْرُ جَمِيعِ بَدَنِهَا اتِّفَاقًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Khalīl écrit « désaccord », mot qu'il réserve aux cas où chaque avis a été dit répandu. Al-Ḥaṭṭāb, d'après Ibn Ghāzī, note que c'est ce que suppose sa phrase ; al-Ujhūrī et al-Kharashī objectent qu'aucun des deux n'a été déclaré tel.",
      "Pour une femme, même le visage et les mains sont couverts (al-Dasūqī, al-ʿAdawī, ʿUlaysh)."
    ],
    divergences: [
      "Tout le corps (Ibn Bashīr, le sens apparent des textes de l'école) ou l'intimité seulement (Ibn ʿAbd al-Barr, Ibn Rushd dans at-Taqyīd wa-t-taqsīm)."
    ],
    exemple: "Après un naufrage, on n'a qu'une petite pièce de toile pour Boubacar. Elle ne couvre pas tout. On couvre d'abord son intimité jusqu'aux genoux, puis vers la poitrine. Le lendemain, un bateau apporte un grand drap : on l'enveloppe en entier.",
    erreurs_frequentes: [
      "Laisser les pieds ou la tête à découvert alors que l'on a assez de tissu.",
      "Croire que le second avis dispense, en pratique, de couvrir tout le corps."
    ],
    termes: [
      { ar: "كَفَن", translit: "kafan", def: "Linceul : les étoffes dans lesquelles on enveloppe le défunt." },
      { ar: "عَوْرَة", translit: "ʿawra", def: "Parties du corps qu'on doit couvrir ; les découvrir devant autrui est interdit." },
      { ar: "سَتْر", translit: "satr", def: "Le fait de couvrir, de cacher (ici sa nudité)." }
    ],
    quiz: [
      { q: "Selon l'avis le plus fort, que doit couvrir le linceul d'un homme ?", choix: ["Son visage", "Ses pieds", "Rien d'obligatoire", "Tout son corps"], bonne: 3, explication: "« ثَوْبٌ يَسْتُرُهُ » ; al-Majmūʿ : « الرَّاجِحَ … أَوَّلُهُمَا » (par al-Dasūqī)." },
      { q: "Et pour une femme ?", choix: ["Seulement les cheveux", "Tout le corps, tous sont d'accord", "Deux avis, comme pour l'homme", "Seulement l'intimité"], bonne: 1, explication: "« اتِّفَاقًا » (al-Dardīr)." },
      { q: "Selon Ibn Rushd, que devient le fait de couvrir le reste du corps d'un homme ?", choix: ["Une sunna", "Une faute", "Une innovation", "Une obligation"], bonne: 0, explication: "« وَالزَّائِدُ لِغَيْرِهَا سُنَّةٌ » (par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : la toile est trop petite pour couvrir Boubacar en entier. Par quoi commence-t-on ?", choix: ["Sa tête", "Ses mains", "Son intimité", "Ses pieds"], bonne: 2, explication: "« بُدِئَ بِسَتْرِ عَوْرَتِهِ » (al-Lakhmī, par al-ʿAdawī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "224-225" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 417 (Shamela 21604, page 416) ; témoins : al-Kharashī et al-ʿAdawī (91/475, 480) ; al-Mawwāq (21611/760, 770) ; ʿUlaysh (21614/484–485) ; at-Tawḍīḥ (14442/635)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-51",
    kitab: "sal", bab: "01", fasl: "21", ordre: 51,
    titre: "Un nombre impair d'étoffes",
    titre_ar: "وَوِتْرُهُ",
    objectif: "Savoir combien d'étoffes choisir pour le linceul.",
    matn: "وَوِتْرُهُ",
    regle_pratique: "À partir de trois, il est recommandé que le nombre d'étoffes soit impair : trois, cinq pour un homme, jusqu'à sept pour une femme.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Un nombre pair convient aussi ; dépasser sept serait du gaspillage (Mālik, par al-Dasūqī)."
    },
    explication: "Khalīl répète ici ce qu'il avait dit pour les lavages (fiche 39b) : un nombre impair, وِتْر (witr). Al-Ḥaṭṭāb remarque la répétition et y met une limite. « Impair » ne vaut qu'à partir de trois. Une seule étoffe, c'est impair, et pourtant deux valent mieux ! La phrase suivante de Khalīl le montre. Al-Mawwāq et al-Kharashī pensent qu'il se répète exprès, pour amener cette suite. Le mieux : cinq étoffes pour un homme, sept pour une femme. Mālik n'aimait pas que l'on aille plus loin.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Un nombre impair est recommandé au-dessus de deux ; on ne dépasse pas sept.", statut: "non_precise" },
      { auteur: "Mālik (par al-Dasūqī)", avis: "Je ne suis pas d'avis de dépasser sept : ce serait une forme de gaspillage.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَالْأَفْضَلُ خَمْسَةٌ لِلرَّجُلِ وَسَبْعَةٌ لِلْمَرْأَةِ » (al-Dardīr).",
    tarjih_hattab: "Il aurait fallu préciser « à partir de trois » : en dessous, deux valent mieux qu'une.",
    tanbihat: [
      "Trois étoffes réunissent deux recommandations : dépasser une seule, et choisir un nombre impair (al-Kharashī)."
    ],
    divergences: [
      "Concordance — al-Ḥaṭṭāb, al-Dardīr, al-Kharashī, al-Mawwāq et ʿUlaysh donnent la même règle et relèvent la répétition."
    ],
    exemple: "Le magasin vend les étoffes à l'unité. Kamel en a déjà quatre pour son père. « Prenez-en une cinquième, ou rendez-en une », conseille l'imam. Il en prend une cinquième : c'est le nombre le plus complet pour un homme.",
    erreurs_frequentes: [
      "Conclure qu'une seule étoffe est mieux que deux, parce que un est impair.",
      "Ajouter sans fin des étoffes pour honorer davantage."
    ],
    termes: [
      { ar: "وِتْر", translit: "witr", def: "Nombre impair." },
      { ar: "كَفَن", translit: "kafan", def: "Linceul : les étoffes dans lesquelles on enveloppe le défunt." },
      { ar: "سَرَف", translit: "saraf", def: "Gaspillage, dépense excessive." }
    ],
    quiz: [
      { q: "Quel est le nombre d'étoffes le plus complet pour un homme ?", choix: ["Deux", "Cinq", "Neuf", "Six"], bonne: 1, explication: "« وَالْأَفْضَلُ خَمْسَةٌ لِلرَّجُلِ » (al-Dardīr)." },
      { q: "À partir de combien l'impair est-il préféré, selon al-Ḥaṭṭāb ?", choix: ["Un", "Deux", "Trois", "Sept"], bonne: 2, explication: "« أَنْ يُقَيِّدَهُ بِالثَّلَاثِ فَمَا فَوْقَهَا » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Kamel a quatre étoffes pour son père. Que lui conseille-t-on ?", choix: ["D'en avoir trois ou cinq", "D'en avoir dix", "De tout rendre", "D'en garder une seule"], bonne: 0, explication: "« وَوِتْرُهُ » : un nombre impair." },
      { q: "Que pensait Mālik d'un linceul de plus de sept étoffes ?", choix: ["C'est le meilleur", "C'est obligatoire pour les savants", "C'est réservé aux enfants", "C'est une forme de gaspillage"], bonne: 3, explication: "« لِأَنَّهُ فِي مَعْنَى السَّرَفِ » (Mālik, par al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "225" },
    alertes: [
      "Texte : ʿUlaysh (21614/485) porte « لَا أَرَى أَنْ يُجَاوِزَ السِّتَّةَ » ; lu « السَّبْعَةَ », d'après al-Dasūqī et al-Kharashī (n° 1409).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 417 (Shamela 21604, page 416) ; témoins : al-Kharashī et al-ʿAdawī (91/480) ; al-Mawwāq (21611/767, 770) ; ʿUlaysh (21614/485)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-242 */
]);
