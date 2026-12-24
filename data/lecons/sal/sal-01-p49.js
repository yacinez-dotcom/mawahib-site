/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 49 — v49.2
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl sal-01-21 (les funérailles).
   v49.0 : unité 242 — sal-01-21-46 à -51, après le lavage ; le linceul (Mawāhib, t. 2, p. 223–225 ; al-Dardīr / al-Dasūqī, t. 1,
           p. 416–417) (2026-12-24) ; nouvelle partie : sal-01-p48.js est figé à ≈ 170 Ko ; n° 1407 à 1409 ; témoins : al-Kharashī
           et al-ʿAdawī (91/475, 478–480), al-Mawwāq (21611/760, 767–770), ʿUlaysh (21614/483–485),
           at-Tawḍīḥ (14442/628–629, 634–635, 637, 639).
   v49.1 : unité 243 — sal-01-21-51b à -56, la composition du linceul, le parfum, le début du convoi (Mawāhib, t. 2, p. 225–227 ;
           al-Dardīr / al-Dasūqī, t. 1, p. 417–418) (2026-12-24) ; n° 1410 à 1417 ; témoins : al-Kharashī et al-ʿAdawī (91/480–482),
           al-Mawwāq (21611/770–773), ʿUlaysh (21614/485–486), at-Tawḍīḥ (14442/636–638, 640–642).
   v49.2 : unité 244 — sal-01-21-57 à -61, la place de chacun dans le convoi, la prière sur le défunt (Mawāhib, t. 2, p. 227–228 ;
           al-Dardīr / al-Dasūqī, t. 1, p. 418) (2026-12-24) ; n° 1418 à 1422 ; témoins : al-Kharashī et al-ʿAdawī (91/482–483),
           al-Mawwāq (21611/773–775), ʿUlaysh (21614/486–488), at-Tawḍīḥ (14442/642–643, 654–657). */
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
  /* FIN-UNITE-242 */,
  /* Unité 243 — sal-01-21-51b à -56 : les funérailles (composition du linceul ; parfum ; début du convoi) */
  {
    id: "sal-01-21-51b",
    kitab: "sal", bab: "01", fasl: "21", ordre: 51,
    titre: "Deux valent mieux qu'une, et trois mieux que quatre",
    titre_ar: "وَالِاثْنَانِ عَلَى الْوَاحِدِ وَالثَّلَاثَةُ عَلَى الْأَرْبَعَةِ",
    objectif: "Savoir classer les nombres d'étoffes du linceul, du moins bon au meilleur.",
    matn: "وَالِاثْنَانِ عَلَى الْوَاحِدِ وَالثَّلَاثَةُ عَلَى الْأَرْبَعَةِ",
    regle_pratique: "Pour le linceul, deux étoffes valent mieux qu'une, et trois valent mieux que quatre : on cherche d'abord à bien couvrir, puis à avoir un nombre impair.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Une seule étoffe suffit, mais s'y limiter est déconseillé (al-Jazūlī, par al-Dardīr)."
    },
    explication: "Le meilleur linceul couvre bien et compte un nombre impair d'étoffes, وِتْر (witr). Que faire quand les deux ne vont pas ensemble ? Entre une et deux, on choisit deux. Le nombre est pair, mais une seule étoffe laisse deviner ce qu'elle couvre. Entre trois et quatre, on choisit trois. Trois étoffes couvrent assez, et le nombre est impair. La même règle continue : cinq valent mieux que six. Et sept valent mieux que six, ajoute al-Kharashī ; mais sept, c'est pour une femme (al-ʿAdawī).",
    aqwal: [
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "Deux étoffes sont préférables à une, et trois à quatre.", statut: "non_precise" },
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "Deux, parce qu'une seule laisse deviner ce qui est dessous ; trois, à cause du nombre impair.", statut: "non_precise" },
      { auteur: "Al-Jazūlī (par al-Ḥaṭṭāb et al-Dardīr)", avis: "Se limiter à une seule étoffe est déconseillé.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَنُدِبَ الِاثْنَانِ عَلَى الْوَاحِدِ » et « وَالثَّلَاثَةُ عَلَى الْأَرْبَعَةِ لِحُصُولِ الْوِتْرِيَّةِ وَالسَّتْرِ مَعًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La formule laisse entendre que quatre étoffes valent mieux que deux (al-ʿAdawī).",
      "At-Tawḍīḥ explique la règle ainsi : couvrir est obligatoire, l'impair est recommandé ; la deuxième étoffe complète donc une obligation."
    ],
    divergences: [
      "Trois étoffes valent-elles aussi mieux que six ? Al-ʿAdawī rapporte les deux lectures ; celle qui préfère trois est présentée comme la plus plausible."
    ],
    exemple: "Dans l'armoire de la mosquée, Hichem trouve quatre étoffes pour un défunt sans famille. Il en prend trois et remet la quatrième en place pour quelqu'un d'autre. S'il n'en avait trouvé que deux, il aurait pris les deux.",
    erreurs_frequentes: [
      "Croire que plus il y a d'étoffes, mieux c'est.",
      "Choisir une seule étoffe parce que un est un nombre impair."
    ],
    termes: [
      { ar: "وِتْر", translit: "witr", def: "Nombre impair." },
      { ar: "كَفَن", translit: "kafan", def: "Linceul : les étoffes dans lesquelles on enveloppe le défunt." }
    ],
    quiz: [
      { q: "Pourquoi deux étoffes valent-elles mieux qu'une ?", choix: ["Deux est un nombre béni", "Une seule laisse deviner ce qui est dessous", "Une seule ne suffit jamais", "Deux coûtent moins cher"], bonne: 1, explication: "« لِأَنَّ الْوَاحِدَ يَصِفُ مَا تَحْتَهُ » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "Que réunissent trois étoffes, et pas quatre ?", choix: ["Un prix bas et un tissu léger", "Une étoffe pour chaque fils", "Le nombre le plus élevé permis", "Un corps bien couvert et un nombre impair"], bonne: 3, explication: "« لِحُصُولِ الْوِتْرِيَّةِ وَالسَّتْرِ مَعًا » (al-Dardīr)." },
      { q: "Mise en situation : Hichem dispose de quatre étoffes pour un homme et ne peut pas en obtenir d'autres. Combien en met-il de préférence ?", choix: ["Une", "Deux", "Trois", "Quatre"], bonne: 2, explication: "« وَالثَّلَاثَةُ عَلَى الْأَرْبَعَةِ »." },
      { q: "Se limiter à une seule étoffe quand on peut faire mieux est :", choix: ["Déconseillé", "Interdit", "Obligatoire", "Recommandé"], bonne: 0, explication: "« وَصَرَّحَ الْجُزُولِيُّ بِكَرَاهَةِ الِاقْتِصَارِ عَلَيْهِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "225" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins. Al-Ḥaṭṭāb y fait allusion en commentant « وَوِتْرُهُ » (fiche 51).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 417 (Shamela 21604, page 416) ; témoins : al-Kharashī et al-ʿAdawī (91/480) ; al-Mawwāq (21611/770) ; ʿUlaysh (21614/485) ; at-Tawḍīḥ (14442/638)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-52",
    kitab: "sal", bab: "01", fasl: "21", ordre: 52,
    titre: "Pour l'homme : une chemise, un turban avec un pan, un pagne et deux enveloppes",
    titre_ar: "وَتَقْمِيصُهُ وَتَعْمِيمُهُ وَعَذَبَةٌ فِيهَا وَأُزْرَةٌ وَلِفَافَتَانِ",
    objectif: "Connaître les cinq étoffes du linceul d'un homme et l'ordre où on les met.",
    matn: "وَتَقْمِيصُهُ وَتَعْمِيمُهُ وَعَذَبَةٌ فِيهَا وَأُزْرَةٌ وَلِفَافَتَانِ",
    regle_pratique: "Pour un homme, le linceul recommandé compte cinq pièces : un pagne, une chemise par-dessus, un turban dont un pan couvre le visage, puis deux grandes enveloppes.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Un linceul plus simple reste valable : ces cinq pièces sont une recommandation. En ajouter pour un homme est déconseillé (al-Ḥaṭṭāb)."
    },
    explication: "On habille le défunt un peu comme de son vivant. D'abord le pagne, أُزْرَة (ouzra), des hanches au milieu des jambes. Un pantalon peut le remplacer, et il couvre mieux. Puis la chemise, قَمِيص (qamîs), avec des manches. Puis le turban. On le passe sous le menton, et on en garde un pan, عَذَبَة (ʿadhaba), long d'une coudée. Ce pan se rabat sur le visage. Enfin les deux enveloppes ; une enveloppe se dit لِفَافَة (lifâfa). Celle du dessus est la plus large. On la ferme aussi comme un vêtement : le côté gauche vers la droite, puis le droit par-dessus.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Mettre un turban au défunt est l'usage chez nous, et je le préfère.", statut: "mashhur" },
      { auteur: "Mālik, al-Wāḍiḥa (par al-Dasūqī)", avis: "Lui mettre une chemise est recommandé.", statut: "mashhur" },
      { auteur: "Yaḥyā ibn Yaḥyā (par at-Tawḍīḥ, al-Dasūqī)", avis: "Il est recommandé de ne mettre ni chemise ni turban.", statut: "qawl" },
      { auteur: "Mālik (par Ibn al-Qaṣṣār, dans at-Tawḍīḥ)", avis: "La chemise est déconseillée.", statut: "qawl" },
      { auteur: "Ibn al-Qāsim, dans al-ʿUtbiyya (par at-Tawḍīḥ)", avis: "Trois étoffes, sans pagne ni turban, comme pour le Prophète ﷺ : c'est ce que je préfère.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَهَذِهِ خَمْسَةٌ لِلرَّجُلِ » (al-Dardīr) ; « الْمَشْهُورَ مِنْ الْمَذْهَبِ أَنَّ الْمَيِّتَ يُقَمَّصُ وَيُعَمَّمُ » (at-Tawḍīḥ, par al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "La plus belle étoffe se place à l'extérieur, comme on s'habille de son vivant (Sanad, par al-Ḥaṭṭāb).",
      "On noue le linceul à la tête et aux pieds, et on défait les nœuds dans la tombe ; les laisser ne gêne pas si le corps reste couvert (Ashhab, par al-Ḥaṭṭāb).",
      "Commencer par rabattre le côté droit ne gêne pas (Ashhab, par al-Ḥaṭṭāb).",
      "Pour un petit enfant, une seule étoffe suffit (Ashhab et Saḥnūn, par al-ʿAdawī)."
    ],
    divergences: [
      "La chemise et le turban : recommandés (avis le plus répandu) ou à éviter (Yaḥyā ibn Yaḥyā).",
      "Coudre le linceul : oui, d'après Ibn Shaʿbān ; Abū ʿUmar rapporte au contraire un accord unanime pour ne pas coudre les enveloppes (al-Mawwāq)."
    ],
    exemple: "Sur la table, Nabil étend la grande étoffe, puis la seconde. On y pose son oncle, déjà vêtu du pagne et de la longue chemise, le turban noué sous le menton. Nabil rabat le pan sur le visage. Côté gauche, côté droit, un nœud à la tête, un nœud aux pieds.",
    erreurs_frequentes: [
      "Laisser le visage découvert dans le linceul.",
      "Ajouter une sixième et une septième étoffe pour un homme.",
      "Oublier de défaire les nœuds dans la tombe."
    ],
    termes: [
      { ar: "أُزْرَة", translit: "ouzra", def: "Pagne du linceul : il va des hanches au milieu des jambes, sous la chemise." },
      { ar: "قَمِيص", translit: "qamîs", def: "Chemise longue ; ici, l'une des étoffes du linceul." },
      { ar: "عِمَامَة", translit: "ʿimâma", def: "Turban." },
      { ar: "عَذَبَة", translit: "ʿadhaba", def: "Pan du turban : le bout que l'on laisse pendre." },
      { ar: "لِفَافَة", translit: "lifâfa", def: "Enveloppe : grande étoffe du linceul dans laquelle on roule le défunt." }
    ],
    quiz: [
      { q: "Combien de pièces compte le linceul recommandé pour un homme ?", choix: ["Deux", "Sept", "Cinq", "Quatre"], bonne: 2, explication: "« فَهَذِهِ خَمْسَةٌ لِلرَّجُلِ » (al-Dardīr)." },
      { q: "Que fait-on du pan du turban ?", choix: ["On le coupe", "On le rabat sur le visage", "On le noue aux pieds", "On le glisse dans la chemise"], bonne: 1, explication: "« قَدْرُ ذِرَاعٍ تُطْرَحُ عَلَى وَجْهِهِ » (al-Dardīr)." },
      { q: "Mise en situation : Nabil a deux enveloppes, l'une très belle, l'autre ordinaire. Où met-il la belle ?", choix: ["Contre le corps", "Sous la tête seulement", "Il ne la met pas", "À l'extérieur"], bonne: 3, explication: "« وَيُجْعَلُ أَسْفَلُهَا أَحْسَنَهَا » : étendue la première, elle se retrouve dehors (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Que fait-on des nœuds du linceul une fois le défunt dans la tombe ?", choix: ["On les défait", "On les serre davantage", "On les parfume", "On en ajoute un troisième"], bonne: 0, explication: "« فَإِذَا أَلْحَدْته فِي الْقَبْرِ حَلَلْته » (Ashhab, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "225-226" },
    alertes: [
      "Le « ص » porte « وَأَزَرَةٌ » ; al-Dardīr et ʿUlaysh lisent « وَأُزْرَةٌ ».",
      "Texte : al-Mawwāq (21611/770) porte « عَذَبَةُ كُلِّ شَيْءٍ طَرَفُهُ مُطَّرَفٌ » ; lu « مُطَرِّفٌ », nom d'un compagnon de Mālik, d'après al-Kharashī et at-Tawḍīḥ (n° 1411).",
      "Texte : ʿUlaysh (21614/485) porte « مِنْ فَوْقِ سُتْرَتِهِ إلَى نِصْفِ سَاقِهِ » ; lu « سُرَّتِهِ », le nombril, d'après le sens (n° 1412).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 417 (Shamela 21604, page 416) ; témoins : al-Kharashī et al-ʿAdawī (91/480–481) ; al-Mawwāq (21611/770, 772) ; ʿUlaysh (21614/485) ; at-Tawḍīḥ (14442/640)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-53",
    kitab: "sal", bab: "01", fasl: "21", ordre: 53,
    titre: "Pour la femme : sept étoffes",
    titre_ar: "وَالسَّبْعُ لِلْمَرْأَةِ",
    objectif: "Connaître les sept étoffes du linceul d'une femme.",
    matn: "وَالسَّبْعُ لِلْمَرْأَةِ",
    regle_pratique: "Pour une femme, le linceul le plus complet compte sept pièces : un pagne, une chemise, un voile sur la tête et le cou, puis quatre grandes enveloppes.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Moins de sept pièces convient aussi, pourvu que tout son corps soit couvert, ce qui est obligatoire (al-Dardīr)."
    },
    explication: "Reprenons les cinq pièces de l'homme et changeons deux choses. Le turban devient un voile, خِمَار (khimâr), qui couvre la tête et le cou. Et l'on ajoute deux enveloppes. On arrive à sept. Pourquoi plus que pour un homme ? Al-Mawwāq le rapporte : elle a davantage besoin d'être couverte. Son pagne aussi est plus grand : il va des aisselles aux chevilles, dit ʿUlaysh. Le bout du voile se rabat sur le visage, comme le pan du turban. Les bandes qui servent à fixer le coton ne comptent pas dans les sept.",
    aqwal: [
      { auteur: "Al-Jazūlī (par al-Ḥaṭṭāb)", avis: "On peut aller jusqu'à sept, en ajoutant deux enveloppes.", statut: "non_precise" },
      { auteur: "Al-Bājī et d'autres (par al-Mawwāq)", avis: "Cinq pièces sont recommandées ; aller jusqu'à sept ne gêne pas.", statut: "non_precise" },
      { auteur: "Al-ʿUmda (par al-Ḥaṭṭāb)", avis: "Sept : une chemise, un voile, un pagne et quatre enveloppes.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَالسَّبْعُ لِلْمَرْأَةِ أُزْرَةٌ وَقَمِيصٌ وَخِمَارٌ وَأَرْبَعُ لَفَائِفَ » (al-Dardīr), parmi les actes recommandés.",
    tarjih_hattab: null,
    tanbihat: [
      "Le nombre sept est réservé à la femme : pour un homme, on s'arrête à cinq (al-Ḥaṭṭāb).",
      "Les bandes qui tiennent le coton ou serrent le visage ne sont pas comptées (al-Madkhal, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Sept étoffes : le mieux (al-Dardīr, ʿUlaysh), ou une possibilité au-delà des cinq recommandées (al-Ḥaṭṭāb, al-Bājī par al-Mawwāq)."
    ],
    exemple: "Pour leur mère, Salma et ses sœurs ont préparé sept étoffes, pliées en pile. En bas, les quatre enveloppes. Au-dessus, la chemise, le grand pagne et le voile. Salma recompte à voix basse, puis elles commencent.",
    erreurs_frequentes: [
      "Mettre un turban à une femme au lieu d'un voile.",
      "Compter les bandes de tissu parmi les sept pièces."
    ],
    termes: [
      { ar: "خِمَار", translit: "khimâr", def: "Voile qui couvre la tête de la femme." },
      { ar: "أُزْرَة", translit: "ouzra", def: "Pagne du linceul : il va des hanches au milieu des jambes, sous la chemise." },
      { ar: "قَمِيص", translit: "qamîs", def: "Chemise longue ; ici, l'une des étoffes du linceul." },
      { ar: "لِفَافَة", translit: "lifâfa", def: "Enveloppe : grande étoffe du linceul dans laquelle on roule le défunt." }
    ],
    quiz: [
      { q: "Quelle pièce remplace le turban dans le linceul d'une femme ?", choix: ["Une ceinture", "Un second pagne", "Une couronne de fleurs", "Un voile"], bonne: 3, explication: "« فَتُبَدَّلُ الْعِمَامَةُ بِخِمَارٍ » (al-Kharashī)." },
      { q: "Pourquoi va-t-on jusqu'à sept pour elle ?", choix: ["Elle a plus d'héritiers", "Son lavage est plus long", "Elle a davantage besoin d'être couverte", "Ses étoffes sont moins chères"], bonne: 2, explication: "« لِحَاجَتِهَا إلَى السَّتْرِ » (al-Mawwāq)." },
      { q: "Combien d'enveloppes compte-t-on parmi les sept pièces ?", choix: ["Quatre", "Une", "Deux", "Sept"], bonne: 0, explication: "« وَأَرْبَعُ لَفَائِفَ » (al-Dardīr)." },
      { q: "Mise en situation : Salma a sept étoffes, plus une bande qui tient le coton. A-t-elle dépassé la limite ?", choix: ["Oui, elle doit ôter une enveloppe", "Non, la bande ne compte pas", "Oui, elle doit ôter le voile", "Non, car il n'y a aucune limite"], bonne: 1, explication: "« وَلَا يُحْسَبُ فِي شَيْءٍ مِنْ ذَلِكَ الْخِرَقُ وَلَا الْعَصَائِبُ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "225" },
    alertes: [
      "Texte : al-ʿUmda, citée par al-Ḥaṭṭāb (569/775), annonce cinq pièces pour l'homme et n'en nomme que quatre (« قَمِيصٌ وَإِزَارٌ وَلِفَافَتَانِ ») ; il manque le turban, d'après la liste d'al-Ḥaṭṭāb lui-même à la même page (n° 1410).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 417 (Shamela 21604, page 416) ; témoins : al-Kharashī et al-ʿAdawī (91/481) ; al-Mawwāq (21611/770–771) ; ʿUlaysh (21614/485–486) ; at-Tawḍīḥ (14442/640)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-54",
    kitab: "sal", bab: "01", fasl: "21", ordre: 54,
    titre: "Du parfum dans chaque enveloppe et sur les ouvertures du corps, et du camphre",
    titre_ar: "وَحَنُوطٌ دَاخِلَ كُلِّ لِفَافَةٍ وَعَلَى قُطْنٍ يُلْصَقُ بِمَنَافِذِهِ وَالْكَافُورُ فِيهِ وَفِي مَسَاجِدِهِ وَحَوَاسِّهِ وَمَرَاقِّهِ",
    objectif: "Savoir où mettre le parfum et le coton quand on enveloppe un défunt.",
    matn: "وَحَنُوطٌ دَاخِلَ كُلِّ لِفَافَةٍ وَعَلَى قُطْنٍ يُلْصَقُ بِمَنَافِذِهِ وَالْكَافُورُ فِيهِ وَفِي مَسَاجِدِهِ وَحَوَاسِّهِ وَمَرَاقِّهِ",
    regle_pratique: "Il est recommandé de répandre du parfum, de préférence du camphre, à l'intérieur de chaque étoffe, sur du coton posé contre les ouvertures du corps, sur les sept points de prosternation et là où la peau est fine ; on n'enfonce jamais de coton dans le corps.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Sans parfum, le linceul reste valable : c'est une recommandation. En revanche, enfoncer du coton dans le corps n'est pas permis (Khalīl, par al-Dardīr)."
    },
    explication: "Ce parfum s'appelle حَنُوط (hanoût). Musc ou ambre conviennent. Le camphre, كَافُور (kâfoûr), est préféré, car il raffermit aussi le corps. On en met d'abord dans chaque étoffe, côté intérieur ; jamais dehors, car ce serait une parure. Ensuite sur le corps. Les ouvertures : yeux, oreilles, nez, bouche et bas du corps, avec du coton posé dessus. Les points de prosternation : front, mains, genoux, pieds. Et les مَرَاقّ (marâqq), là où la peau est fine : aisselles, haut des cuisses, plis du ventre. Ce sont les endroits qui s'altèrent le plus vite, explique al-ʿAdawī.",
    aqwal: [
      { auteur: "Mālik (par al-Māzarī, cité par al-Mawwāq)", avis: "Le musc, l'ambre et tout parfum que portent les vivants conviennent.", statut: "non_precise" },
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "Tout parfum pur convient ; le camphre passe en premier. Rien sur l'extérieur du linceul.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "En mettre aussi dans la barbe et les cheveux est possible.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par Ibn Muzayn, dans at-Tawḍīḥ)", avis: "S'il y a peu de parfum, on commence par les points de prosternation.", statut: "non_precise" },
      { auteur: "Saḥnūn (par al-Ḥaṭṭāb, al-Mawwāq)", avis: "On ferme le bas du corps avec un coton parfumé, avec soin et avec douceur.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَنُدِبَ حَنُوطٌ » et « الْأَفْضَلُ أَنْ يَكُونَ كَافُورًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Khalīl met en garde : enfoncer du coton dans le bas du corps, le nez ou la bouche n'est pas permis (al-Dardīr, at-Tawḍīḥ).",
      "Entasser du coton pour égaliser la forme du corps est une innovation et un gaspillage de l'argent des héritiers (al-Madkhal, par al-Ḥaṭṭāb).",
      "« Le camphre dedans » veut dire : que ce parfum soit du camphre (al-Dasūqī, al-ʿAdawī)."
    ],
    divergences: [
      "Les points de prosternation : parfum sans coton (al-Dardīr, al-Dasūqī) ou avec du coton (al-Kharashī).",
      "S'il y a peu de parfum : les points de prosternation d'abord (Ibn al-Qāsim), ou ces points et les plis du corps (al-Madkhal)."
    ],
    exemple: "Bilal ouvre un petit sachet de camphre en poudre. Une pincée sur chaque étoffe, au fur et à mesure qu'on les étend. Puis du coton parfumé, simplement posé sur les yeux, les oreilles, le nez et la bouche. Un peu de poudre sur le front, les mains, les genoux et les pieds. Le sachet est presque vide : c'est assez.",
    erreurs_frequentes: [
      "Enfoncer du coton dans le nez, la bouche ou le bas du corps.",
      "Parfumer l'extérieur du linceul."
    ],
    termes: [
      { ar: "حَنُوط", translit: "hanoût", def: "Parfum que l'on met sur le corps du défunt et entre les étoffes du linceul." },
      { ar: "كَافُور", translit: "kâfoûr", def: "Camphre : parfum blanc et frais, mis dans l'eau du dernier lavage du défunt." },
      { ar: "مَرَاقّ", translit: "marâqq", def: "Endroits du corps où la peau est fine, comme les aisselles et le haut des cuisses." },
      { ar: "لِفَافَة", translit: "lifâfa", def: "Enveloppe : grande étoffe du linceul dans laquelle on roule le défunt." }
    ],
    quiz: [
      { q: "Quel parfum est préféré pour le défunt ?", choix: ["Le camphre", "Le musc", "L'eau de rose", "L'ambre"], bonne: 0, explication: "« الْأَفْضَلُ أَنْ يَكُونَ كَافُورًا » (al-Dardīr)." },
      { q: "Où ne met-on pas de parfum ?", choix: ["Sur le front", "Entre les étoffes", "Sur les genoux", "Sur l'extérieur du linceul"], bonne: 3, explication: "« وَلَا يُجْعَلُ عَلَى ظَاهِرِ الْكَفَنِ » (al-Madkhal, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : un ami conseille à Bilal d'enfoncer du coton dans le nez du défunt pour être tranquille. Que répond-il ?", choix: ["Que c'est obligatoire", "Que ce n'est pas permis", "Que c'est recommandé", "Que c'est réservé aux médecins"], bonne: 1, explication: "« فَإِنَّهُ لَا يَجُوزُ » (Khalīl, par al-Dardīr)." },
      { q: "Il reste très peu de parfum. Par où commencer, selon Ibn al-Qāsim ?", choix: ["Par la barbe", "Par le dos", "Par les points de prosternation", "Par le turban"], bonne: 2, explication: "« أنه يبدأ بالسواجد » (Ibn al-Qāsim, par at-Tawḍīḥ)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "225-227" },
    alertes: [
      "Texte : Mawāhib (569/776) porte « بِقُطْنَةٍ فِيهَا دَرِيرَةٌ » ; lu « ذَرِيرَةٌ », poudre parfumée, d'après at-Tawḍīḥ, « بقطنة فيها طيب » (n° 1413).",
      "Texte : al-Dardīr (21604/417) porte « وَعَكْسِ بَطْنِهِ » et « وَتَحْتِ حُقِّهِ » ; lu « عُكَنِ بَطْنِهِ », les plis du ventre, d'après al-Kharashī, et « حَلْقِهِ », la gorge, d'après ʿUlaysh (n° 1414).",
      "Texte : ʿUlaysh (21614/486) porte « وَرَقَبَتِهِ », son cou, parmi les points de prosternation ; lu « وَرُكْبَتَيْهِ », ses genoux, d'après al-Kharashī et al-Ḥaṭṭāb (n° 1415).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 417–418 (Shamela 21604, pages 416–417) ; témoins : al-Kharashī et al-ʿAdawī (91/481) ; al-Mawwāq (21611/771–772) ; ʿUlaysh (21614/486) ; at-Tawḍīḥ (14442/640–641)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-54b",
    kitab: "sal", bab: "01", fasl: "21", ordre: 54,
    titre: "Même pour le pèlerin en état de sacralisation et la veuve en délai de viduité",
    titre_ar: "وَإِنْ مُحْرِمًا وَمُعْتَدَّةً",
    objectif: "Savoir si l'on parfume un pèlerin ou une veuve qui viennent de mourir.",
    matn: "وَإِنْ مُحْرِمًا وَمُعْتَدَّةً",
    regle_pratique: "On parfume le défunt même s'il est mort en état de sacralisation, et la défunte même si elle était en délai de viduité après la mort de son mari : ces interdits cessent avec la mort.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Le texte ne précise rien de plus que pour les autres défunts : le parfum est une recommandation."
    },
    explication: "De son vivant, le pèlerin en état de sacralisation, مُحْرِم (mouhrim), ne touche pas au parfum. La veuve en délai de viduité, مُعْتَدَّة (mouʿtadda), non plus. Et s'ils meurent pendant cette période ? On les parfume comme les autres. La raison tient en une phrase : la mort met fin aux obligations. Un hadith semble dire autre chose. Le Prophète ﷺ fit un jour une exception pour un pèlerin, en disant qu'il serait ressuscité en répétant sa réponse à l'appel du pèlerinage. At-Tawḍīḥ répond : cela, il le savait par révélation. Nous ne le savons pour personne d'autre.",
    aqwal: [
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "L'avis de l'école est que la mort met fin à l'état de sacralisation.", statut: "non_precise" },
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "On parfume tout défunt que l'on lave et sur qui l'on prie.", statut: "non_precise" },
      { auteur: "Al-Jawāhir (par at-Tawḍīḥ)", avis: "La veuve en délai de viduité est comme les autres : on ne la prive pas de parfum.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَإِنْ كَانَ الْمَيِّتُ مُحْرِمًا وَمُعْتَدَّةً مِنْ وَفَاةٍ لِانْقِطَاعِ التَّكْلِيفِ بِالْمَوْتِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Kharashī ajoute à cette raison l'usage établi, « لِلْعَمَلِ »."
    ],
    divergences: [
      "Concordance — al-Dardīr, al-Kharashī, al-Mawwāq, ʿUlaysh et at-Tawḍīḥ donnent la même règle. At-Tawḍīḥ signale qu'ash-Shāfiʿī est d'un autre avis pour le pèlerin."
    ],
    exemple: "Hajj Omar est mort à La Mecque, encore vêtu de ses deux pièces blanches. « On ne le parfume pas, il était en sacralisation », dit un compagnon de voyage. Le guide malikite du groupe lui explique : cet état s'est arrêté avec sa vie. On le lave, on l'enveloppe et on le parfume.",
    erreurs_frequentes: [
      "Priver de parfum une veuve défunte à cause de son délai.",
      "Croire que l'état de sacralisation continue après la mort."
    ],
    termes: [
      { ar: "مُحْرِم", translit: "mouhrim", def: "Pèlerin en état de sacralisation (iḥrām)." },
      { ar: "مُعْتَدَّة", translit: "mouʿtadda", def: "Femme en délai de viduité ; ici, la veuve, qui ne se parfume pas pendant ce délai." },
      { ar: "حَنُوط", translit: "hanoût", def: "Parfum que l'on met sur le corps du défunt et entre les étoffes du linceul." },
      { ar: "تَكْلِيف", translit: "taklîf", def: "Charge légale : selon la définition rappelée par al-Ḥaṭṭāb, l'obligation de faire ce qui coûte un effort ; l'enfant n'y est pas soumis pour l'obligatoire et l'interdit." }
    ],
    quiz: [
      { q: "Pourquoi parfume-t-on un pèlerin mort en état de sacralisation ?", choix: ["Il l'avait demandé", "Ses obligations cessent avec la mort", "Son pèlerinage est annulé", "Le parfum lui était déjà permis"], bonne: 1, explication: "« لِانْقِطَاعِ التَّكْلِيفِ بِالْمَوْتِ » (al-Dardīr)." },
      { q: "Une veuve meurt pendant son délai de viduité. Que fait-on ?", choix: ["On la parfume comme les autres", "On la lave sans la parfumer", "On attend la fin du délai", "On la parfume si ses fils l'acceptent"], bonne: 0, explication: "« وَإِنْ مُحْرِمًا وَمُعْتَدَّةً »." },
      { q: "Comment at-Tawḍīḥ explique-t-il l'exception du hadith ?", choix: ["Le parfum manquait ce jour-là", "Ce pèlerin était un enfant", "Le Prophète ﷺ savait par révélation l'état de ce pèlerin", "Le hadith parle d'un vivant"], bonne: 2, explication: "« لأن ذلك لا يعلم إلا بالوحي » (at-Tawḍīḥ)." },
      { q: "Mise en situation : le groupe de Hajj Omar suit l'école malikite. Que décide-t-on pour lui ?", choix: ["On lui laisse le visage découvert", "On l'enterre sans le laver", "On demande à un autre pèlerin de jeûner pour lui", "On le parfume"], bonne: 3, explication: "« يُطْلَبُ تَحْنِيطُ الْمَيِّتِ بِكُلِّ نَوْعٍ مِنْ أَنْوَاعِ الطِّيبِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "225-227" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 418 (Shamela 21604, page 417) ; témoins : al-Kharashī et al-ʿAdawī (91/481) ; al-Mawwāq (21611/772) ; ʿUlaysh (21614/486) ; at-Tawḍīḥ (14442/636–637)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-54c",
    kitab: "sal", bab: "01", fasl: "21", ordre: 54,
    titre: "Mais ceux-ci ne parfument pas eux-mêmes un défunt",
    titre_ar: "وَلَا يَتَوَلَّيَاهُ",
    objectif: "Savoir qui ne doit pas parfumer un défunt de ses propres mains.",
    matn: "وَلَا يَتَوَلَّيَاهُ",
    regle_pratique: "Le pèlerin en état de sacralisation et la veuve en délai de viduité peuvent laver un défunt, mais ils ne le parfument pas de leurs mains, car toucher du parfum leur est interdit.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Le passage ne dit pas ce que doit celui qui l'a fait malgré tout."
    },
    explication: "La fiche précédente parlait des morts. Celle-ci parle des vivants. Eux sont toujours tenus par leurs obligations, et toucher du parfum leur est interdit. Une veuve peut donc laver son mari, le sécher et lui mettre son linceul. Pour le parfum, elle laisse faire quelqu'un d'autre. Il y a une exception : si elle a accouché juste après la mort de son mari, son délai est fini, et elle peut le parfumer. Et si personne d'autre n'est là ? On le fait sans toucher le parfum, avec un bâton par exemple, dit al-Kharashī.",
    aqwal: [
      { auteur: "Ibn al-Mājishūn (par al-Mawwāq)", avis: "La femme qui a lavé son mari peut le sécher et l'envelopper, mais non le parfumer, sauf si elle a accouché avant.", statut: "non_precise" },
      { auteur: "ʿAbd al-Malik et Ibn al-Mājishūn (par al-Kharashī)", avis: "S'il n'y a personne d'autre, elle le fait, sans toucher le parfum de la main.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا يَجُوزُ لَهُمَا أَنْ يَتَوَلَّيَا تَحْنِيطَهُ لِحُرْمَةِ مَسِّ الطِّيبِ عَلَيْهِمَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La règle vaut même si le défunt est le propre mari de la veuve (al-Dardīr, ʿUlaysh)."
    ],
    divergences: [
      "Parfumer sans toucher : permis même si quelqu'un d'autre peut le faire (al-Dasūqī), ou seulement s'il n'y a personne (al-Kharashī)."
    ],
    exemple: "Zineb a lavé son mari avec l'aide de sa belle-sœur. Au moment du parfum, elle recule d'un pas. « Fais-le, toi », dit-elle. Sa belle-sœur répand le camphre sur les étoffes et referme le linceul. Zineb reste tout près, sans y toucher.",
    erreurs_frequentes: [
      "Croire que la veuve n'a pas le droit de laver son mari.",
      "Toucher le parfum pendant le délai, en pensant que l'occasion le permet."
    ],
    termes: [
      { ar: "مُعْتَدَّة", translit: "mouʿtadda", def: "Femme en délai de viduité ; ici, la veuve, qui ne se parfume pas pendant ce délai." },
      { ar: "مُحْرِم", translit: "mouhrim", def: "Pèlerin en état de sacralisation (iḥrām)." },
      { ar: "عِدَّة", translit: "ʿidda", def: "Délai de viduité : période que la femme divorcée ou veuve attend avant de pouvoir se remarier." },
      { ar: "حَنُوط", translit: "hanoût", def: "Parfum que l'on met sur le corps du défunt et entre les étoffes du linceul." }
    ],
    quiz: [
      { q: "Pourquoi la veuve en délai ne parfume-t-elle pas le défunt ?", choix: ["Elle est impure", "Le défunt n'est plus son parent", "Toucher du parfum lui est interdit", "Elle n'a pas ses ablutions"], bonne: 2, explication: "« لِحُرْمَةِ مَسِّ الطِّيبِ عَلَيْهِمَا » (al-Dardīr)." },
      { q: "Mise en situation : Zineb veut mettre elle-même le linceul à son mari. Le peut-elle ?", choix: ["Non, elle ne doit pas l'approcher", "Non, sauf si elle a des enfants", "Oui, à condition de le parfumer aussi", "Oui, seul le parfum lui est interdit"], bonne: 3, explication: "« بَلْ تُغَسِّلُهُ وَتُكَفِّنُهُ وَلَا تُحَنِّطُهُ » (al-Kharashī)." },
      { q: "Dans quel cas la veuve peut-elle parfumer son mari ?", choix: ["Si elle a accouché juste après sa mort", "Si le parfum est du camphre", "S'il le lui avait demandé", "Si elle porte du noir"], bonne: 0, explication: "« إلَّا أَنْ تَكُونَ وَضَعَتْ إثْرَ مَوْتِهِ » (al-Dardīr)." },
      { q: "Personne d'autre ne peut parfumer le défunt. Que fait-elle, selon al-Kharashī ?", choix: ["Elle renonce au linceul", "Elle le fait sans toucher le parfum", "Elle attend la fin de son délai", "Elle le fait à mains nues"], bonne: 1, explication: "« وَتَحْتَالُ بِعُودٍ أَوْ بِغَيْرِهِ، وَلَا تَمَسَّهُ بِيَدِهَا » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "225-227" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins.",
      "Texte : al-Dardīr (21604/417) porte « إنْ غَسَّلَ الْمَيِّتَ مَحْرَمٌ أَوْ مُعْتَدَّةٌ » ; lu « مُحْرِمٌ », le pèlerin en état de sacralisation, d'après la même phrase et ʿUlaysh (n° 1416).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 418 (Shamela 21604, page 417) ; témoins : al-Kharashī (91/481–482) ; al-Mawwāq (21611/772–773) ; ʿUlaysh (21614/486)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-55",
    kitab: "sal", bab: "01", fasl: "21", ordre: 55,
    titre: "Convoi : l'accompagner à pied",
    titre_ar: "وَمَشْيُ مُشَيِّعٍ",
    objectif: "Savoir comment se déplacer quand on accompagne un défunt.",
    matn: "وَمَشْيُ مُشَيِّعٍ",
    regle_pratique: "Il est recommandé d'accompagner le défunt à pied à l'aller, vers la prière et vers la tombe ; y aller sur une monture est déconseillé, mais on peut rentrer ainsi après l'enterrement.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Celui qui y va sur une monture a fait une chose déconseillée ; il garde le mérite d'avoir accompagné le défunt (al-Kharashī)."
    },
    explication: "Accompagner un défunt se dit تَشْيِيع (tachyîʿ). On le fait à pied. ʿUlaysh en donne le sens : on vient intercéder pour le mort, et l'on vient avec humilité. Al-Ḥaṭṭāb cite un hadith rapporté par Abū Dāwūd. On amena une monture au Prophète ﷺ pour qu'il la monte, et il refusa. Au retour, on lui en amena une, et il la monta. Voilà toute la règle. À l'aller, on est dans un acte d'adoration. Au retour, cet acte est terminé.",
    aqwal: [
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "Aller sur une monture est déconseillé ; rentrer ainsi après l'enterrement ne gêne pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَكُرِهَ رُكُوبُهُ وَلَا بَأْسَ بِهِ فِي رُجُوعِهِ لِفَرَاغِ الْعِبَادَةِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Marcher, aller d'un bon pas et se tenir devant sont trois mérites distincts, qui s'ajoutent (al-Kharashī)."
    ],
    divergences: [
      "Concordance — al-Ḥaṭṭāb, al-Dardīr, al-Kharashī, al-Mawwāq et ʿUlaysh donnent la même règle."
    ],
    exemple: "Le cimetière est à dix minutes de la mosquée. Mourad laisse sa voiture sur le parking et suit le convoi à pied, avec les autres. Après l'enterrement, un cousin lui propose de le ramener. Il accepte sans hésiter.",
    erreurs_frequentes: [
      "Prendre la voiture par simple confort quand le cimetière est tout près.",
      "Se croire obligé de rentrer à pied aussi."
    ],
    termes: [
      { ar: "تَشْيِيع", translit: "tachyîʿ", def: "Le fait d'accompagner un défunt jusqu'à la prière et à la tombe." },
      { ar: "جِنَازَة", translit: "jinâza", def: "Le défunt porté pour être enterré ; ici, la prière sur le défunt." }
    ],
    quiz: [
      { q: "Comment accompagne-t-on le défunt de préférence ?", choix: ["En courant", "Sur une monture", "Assis sur le brancard", "À pied"], bonne: 3, explication: "« وَمَشْيُ مُشَيِّعٍ »." },
      { q: "Que fit le Prophète ﷺ d'après le hadith cité par al-Ḥaṭṭāb ?", choix: ["Il refusa la monture à l'aller et l'accepta au retour", "Il refusa la monture à l'aller et au retour", "Il prit la monture à l'aller et rentra à pied", "Il prit la monture à l'aller et au retour"], bonne: 0, explication: "« ثُمَّ لَمَّا انْصَرَفَ أُتِيَ بِدَابَّةٍ فَرَكِبَهَا » (Abū Dāwūd, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : après l'enterrement, on propose à Mourad de le raccompagner. Peut-il accepter ?", choix: ["Non, il doit marcher aussi", "Non, sauf s'il est âgé", "Oui, l'acte d'adoration est terminé", "Oui, mais il perd son mérite"], bonne: 2, explication: "« لِفَرَاغِ الْعِبَادَةِ » (al-Dardīr)." },
      { q: "Aller au cimetière sur une monture, sans besoin, est :", choix: ["Obligatoire", "Déconseillé", "Recommandé", "Une cause d'annulation de la prière"], bonne: 1, explication: "« وَيُكْرَهُ الرُّكُوبُ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "227" },
    alertes: [
      "Les textes parlent d'une monture. L'exemple l'applique à la voiture ; le passage n'en parle pas, ni du cas d'un cimetière éloigné.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 418 (Shamela 21604, page 417) ; témoins : al-Kharashī (91/482) ; al-Mawwāq (21611/773) ; ʿUlaysh (21614/486)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-56",
    kitab: "sal", bab: "01", fasl: "21", ordre: 56,
    titre: "Marcher d'un bon pas, sans courir",
    titre_ar: "وَإِسْرَاعُهُ",
    objectif: "Connaître l'allure à tenir quand on porte ou que l'on suit un défunt.",
    matn: "وَإِسْرَاعُهُ",
    regle_pratique: "Il est recommandé de marcher d'un bon pas avec le défunt, plus vite que d'habitude, mais sans courir ni trotter.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Traîner le pas fait manquer la recommandation ; trotter est déconseillé, car cela chasse le recueillement (ʿUlaysh)."
    },
    explication: "Quelle allure prendre ? Al-Ḥaṭṭāb cite une image d'al-Madkhal : celle d'un jeune homme pressé par une affaire. Un hadith en donne la raison : « Hâtez-vous avec vos morts. » Si c'est un bien, vous l'en rapprochez. Si c'est un mal, vous vous en déchargez. Mais un autre hadith demande le calme, سَكِينَة (sakîna). Al-Kharashī accorde les deux. Il s'agit d'aller plus vite qu'en marche ordinaire, sans aller jusqu'au trot, خَبَب (khabab). Trotter nuirait au défunt et à ceux qui l'accompagnent. La règle vaut pour les porteurs comme pour les autres.",
    aqwal: [
      { auteur: "Al-Madkhal, d'après « nos savants » (par al-Ḥaṭṭāb)", avis: "La sunna est de marcher comme un jeune homme pressé par ce qu'il a à faire.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "On ne marche pas à pas lents avec le défunt, mais comme un homme jeune qui va à son affaire.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « مَا فَوْقَ الْمَشْيِ الْمُعْتَادِ وَدُونَ الْخَبَبِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On ne suit pas le défunt avec un brûleur d'encens, on ne crie pas derrière lui, et l'on n'appelle pas à voix haute à demander pardon pour lui (at-Tawḍīḥ)."
    ],
    divergences: [
      "Concordance — al-Ḥaṭṭāb, al-Dardīr, al-Kharashī, al-Mawwāq, ʿUlaysh et at-Tawḍīḥ donnent la même allure."
    ],
    exemple: "Six hommes portent le brancard. Devant, Walid accélère, presque au petit trot, et le brancard se met à balancer. « Doucement », dit son père. Ils reprennent un pas vif et régulier. Personne ne traîne, personne ne court.",
    erreurs_frequentes: [
      "Avancer très lentement en pensant que c'est plus respectueux.",
      "Courir avec le brancard."
    ],
    termes: [
      { ar: "خَبَب", translit: "khabab", def: "Pas de course, trot (al-Dardīr : « أَيْ هَرْوَلَةٍ »)." },
      { ar: "سَكِينَة", translit: "sakîna", def: "Calme, sérénité dans la démarche." },
      { ar: "تَشْيِيع", translit: "tachyîʿ", def: "Le fait d'accompagner un défunt jusqu'à la prière et à la tombe." }
    ],
    quiz: [
      { q: "Quelle est la bonne allure du convoi ?", choix: ["Un bon pas, sans trotter", "La plus lente possible", "Une course légère", "Un pas, puis un arrêt"], bonne: 0, explication: "« مَا فَوْقَ الْمَشْيِ الْمُعْتَادِ وَدُونَ الْخَبَبِ » (al-Dardīr)." },
      { q: "À qui al-Madkhal compare-t-il celui qui marche avec le défunt ?", choix: ["À un soldat qui charge", "À un vieillard qui se promène", "À un jeune homme pressé par une affaire", "À un berger devant son troupeau"], bonne: 2, explication: "« كَالشَّابِّ الْمُسْرِعِ فِي حَاجَتِهِ » (al-Madkhal, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Walid et les autres porteurs se mettent à trotter. Que leur dit-on ?", choix: ["De courir plus vite encore", "De s'arrêter tous les dix pas", "De poser le brancard et d'attendre", "De garder un pas vif, sans trotter"], bonne: 3, explication: "« وَيُكْرَهُ خَبَبُهُ لِإِذْهَابِهِ الْخُشُوعَ » (ʿUlaysh)." },
      { q: "Cette recommandation vaut pour :", choix: ["Les porteurs seulement", "Les porteurs et ceux qui accompagnent", "L'imam seulement", "La famille seulement"], bonne: 1, explication: "« حَامِلًا لِلْمَيِّتِ أَوْ لَا » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "227" },
    alertes: [
      "Texte : ʿUlaysh (21614/486) porte « حَامِلًا لِلْمَيِّتِ أَوَّلًا » ; lu « أَوْ لَا », ou non, d'après al-Dardīr et al-Kharashī (n° 1417).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 418 (Shamela 21604, page 417) ; témoins : al-Kharashī (91/482) ; al-Mawwāq (21611/773) ; ʿUlaysh (21614/486) ; at-Tawḍīḥ (14442/642)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-243 */,
  /* Unité 244 — sal-01-21-57 à -61 : les funérailles (ordre du convoi ; prière sur le défunt) */
  {
    id: "sal-01-21-57",
    kitab: "sal", bab: "01", fasl: "21", ordre: 57,
    titre: "Marcher devant le défunt",
    titre_ar: "وَتَقَدُّمُهُ",
    objectif: "Savoir où se placer dans un convoi quand on est à pied.",
    matn: "وَتَقَدُّمُهُ",
    regle_pratique: "Il est recommandé à celui qui accompagne le défunt à pied de marcher devant lui ; marcher derrière reste permis.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Marcher derrière n'est pas déconseillé : on a seulement laissé le meilleur (Ashhab, par al-Ḥaṭṭāb)."
    },
    explication: "Pourquoi devant ? Parce que l'on vient intercéder pour le mort, et celui qui intercède passe devant, explique al-ʿAdawī. Mālik disait que c'est la sunna. D'autres préféraient marcher derrière, pour méditer sur la mort. L'avis le plus répandu tranche ainsi : les piétons devant, ceux qui ont une monture derrière. Al-Ḥaṭṭāb cite une comparaison d'aṭ-Ṭirāz. C'est comme s'asseoir au deuxième rang alors que le premier est libre. C'est permis, mais le premier valait mieux.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Marcher devant est la sunna ; on peut aussi partir en avance et attendre.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Devant, c'est la sunna ; derrière, il y a de la latitude.", statut: "non_precise" },
      { auteur: "Avis rapporté sans attribution (par at-Tawḍīḥ)", avis: "Les piétons marchent devant, ceux qui sont montés derrière.", statut: "mashhur" },
      { auteur: "Abū Muṣʿab (par al-Bayān, dans at-Tawḍīḥ)", avis: "Devant ou derrière, c'est égal.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَتَقَدُّمُهُ أَيْ الْمُشَيِّعِ الْمَاشِي » (al-Dardīr), parmi les actes recommandés.",
    tarjih_hattab: null,
    tanbihat: [
      "Arrivé au cimetière avant les autres, on peut s'asseoir sans attendre que le brancard soit posé (Mālik, par al-Mawwāq).",
      "On ne part pas avant la fin sans que la famille l'ait permis, sauf si cela se prolonge (al-Jallāb, par at-Tawḍīḥ)."
    ],
    divergences: [
      "Dans l'école : devant (avis le plus répandu), derrière, ou sans préférence ; at-Tawḍīḥ compte jusqu'à six avis.",
      "Ailleurs : les shāfiʿites aiment que l'on reste près du défunt, d'après al-Dasūqī."
    ],
    exemple: "Le convoi quitte la mosquée. Sami rattrape les porteurs, les dépasse et se place quelques mètres devant. Son ami, qui a mal au genou, reste derrière. « Tu ne fais rien de mal », lui a dit Sami. Ils se retrouvent près de la tombe.",
    erreurs_frequentes: [
      "Reprocher à quelqu'un de marcher derrière le défunt.",
      "Croire que passer devant le défunt est un manque de respect."
    ],
    termes: [
      { ar: "تَشْيِيع", translit: "tachyîʿ", def: "Le fait d'accompagner un défunt jusqu'à la prière et à la tombe." },
      { ar: "جِنَازَة", translit: "jinâza", def: "Le défunt porté pour être enterré ; ici, la prière sur le défunt." }
    ],
    quiz: [
      { q: "Où se place de préférence celui qui est à pied ?", choix: ["Derrière le défunt", "Sous le brancard", "Devant le défunt", "À droite du dernier porteur"], bonne: 2, explication: "« الْمَشْيُ أَمَامَ الْجِنَازَةِ هِيَ السُّنَّةُ » (Mālik, par al-Mawwāq)." },
      { q: "Quelle raison donne al-ʿAdawī ?", choix: ["Celui qui intercède passe devant", "Le chemin est plus sûr", "On voit mieux la tombe", "On évite la poussière"], bonne: 0, explication: "« وَشَأْنُ الشَّافِعِ أَنْ يَتَقَدَّمَ » (al-ʿAdawī)." },
      { q: "Mise en situation : l'ami de Sami marche derrière, car il a mal au genou. Que lui dites-vous ?", choix: ["Que son mérite est annulé", "Qu'il doit rentrer chez lui", "Qu'il doit refaire ses ablutions", "Que c'est permis"], bonne: 3, explication: "« أَمَامَهَا السُّنَّةُ وَخَلْفَهَا وَاسِعٌ » (Ashhab, par al-Ḥaṭṭāb)." },
      { q: "À quoi aṭ-Ṭirāz compare-t-il celui qui marche derrière ?", choix: ["À celui qui manque la prière", "À celui qui laisse le premier rang libre", "À celui qui arrive sans ablutions", "À celui qui parle pendant le sermon"], bonne: 1, explication: "« أَنْ يَجْلِسَ فِي الصَّلَاةِ فِي الصَّفِّ الْأَوَّلِ فَلَمْ يَفْعَلْ » (aṭ-Ṭirāz, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "227" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 418 (Shamela 21604, page 417) ; témoins : al-Kharashī et al-ʿAdawī (91/482) ; al-Mawwāq (21611/773) ; ʿUlaysh (21614/486) ; at-Tawḍīḥ (14442/643)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-58",
    kitab: "sal", bab: "01", fasl: "21", ordre: 58,
    titre: "Celui qui est monté et la femme restent derrière",
    titre_ar: "وَتَأَخُّرُ رَاكِبٍ وَامْرَأَةٍ",
    objectif: "Connaître la place, dans le convoi, de celui qui est monté et des femmes.",
    matn: "وَتَأَخُّرُ رَاكِبٍ وَامْرَأَةٍ",
    regle_pratique: "Dans le convoi, il est recommandé que celui qui est sur une monture reste derrière le défunt, et que les femmes marchent derrière lui, après les hommes.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Celui qui est monté et passe devant garde seulement le mérite d'avoir accompagné le défunt (al-Kharashī)."
    },
    explication: "Voici donc l'ordre complet. Les hommes à pied, le défunt, les hommes montés, puis les femmes. Pourquoi mettre derrière celui qui est monté, رَاكِب (râkib) ? Pour ne pas gêner ceux qui marchent, dit ʿUlaysh. Et pourquoi les femmes à la fin ? Al-Ḥaṭṭāb rapporte deux raisons d'aṭ-Ṭirāz. C'est plus discret pour elles. Et c'est aussi leur place dans la prière en commun, derrière les hommes. Sur ce dernier point, at-Tawḍīḥ signale que tous sont d'accord.",
    aqwal: [
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "Celui qui est monté se tient derrière le défunt, et les femmes derrière lui.", statut: "non_precise" },
      { auteur: "Ibn Shaʿbān (par al-Ḥaṭṭāb)", avis: "Les femmes sont derrière les hommes.", statut: "non_precise" },
      { auteur: "Aṭ-Ṭirāz (par al-Ḥaṭṭāb)", avis: "Les femmes marchent derrière le défunt : c'est plus discret pour elles.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَتَأَخُّرُ رَاكِبٍ عَنْ الْجِنَازَةِ وَتَأَخُّرُ امْرَأَةٍ عَنْ الرَّاكِبِ مِنْ الرِّجَالِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Être derrière les piétons ne suffit pas : il faut être derrière le défunt lui-même (al-Dasūqī).",
      "Ibn Shaʿbān donne une autre raison pour celui qui est monté : il a laissé la sunna de la marche, il ne se met donc pas au niveau de ceux qui la suivent (al-Mawwāq)."
    ],
    divergences: [
      "Concordance — al-Ḥaṭṭāb, al-Dardīr, al-Kharashī, al-Mawwāq, ʿUlaysh et at-Tawḍīḥ donnent le même ordre."
    ],
    exemple: "Le grand-père de Lina ne peut plus marcher longtemps. Son fils le conduit en voiture, au pas, derrière le défunt et loin des marcheurs. Lina, sa mère et ses tantes suivent à pied, un peu plus loin.",
    erreurs_frequentes: [
      "Doubler le convoi en klaxonnant pour arriver le premier.",
      "Rouler au milieu de ceux qui marchent."
    ],
    termes: [
      { ar: "رَاكِب", translit: "râkib", def: "Celui qui est sur une monture ; son adhān est permis." },
      { ar: "تَشْيِيع", translit: "tachyîʿ", def: "Le fait d'accompagner un défunt jusqu'à la prière et à la tombe." },
      { ar: "جِنَازَة", translit: "jinâza", def: "Le défunt porté pour être enterré ; ici, la prière sur le défunt." }
    ],
    quiz: [
      { q: "Où se place celui qui accompagne le défunt sur une monture ?", choix: ["Derrière le défunt", "Devant les piétons", "À côté des porteurs", "Au milieu des femmes"], bonne: 0, explication: "« وَتَأَخُّرُ رَاكِبٍ عَنْ الْجِنَازَةِ » (al-Dardīr)." },
      { q: "Pourquoi, selon ʿUlaysh ?", choix: ["Pour arriver plus tard", "Pour porter les fleurs", "Pour ne pas gêner ceux qui marchent", "Pour garder l'entrée du cimetière"], bonne: 2, explication: "« لِئَلَّا يَضُرَّ الْمُشَيِّعِينَ الْمَاشِينَ » (ʿUlaysh)." },
      { q: "Mise en situation : le père de Lina conduit au pas un parent qui ne peut pas marcher. Quelle est sa place ?", choix: ["Devant le défunt, avec les marcheurs", "Derrière le défunt, à l'écart des marcheurs", "À la hauteur du brancard", "Nulle part : il doit rester chez lui"], bonne: 1, explication: "« لِيُخَفِّفَ عَنْ النَّاسِ » (al-ʿAdawī)." },
      { q: "Quelle raison aṭ-Ṭirāz donne-t-il pour la place des femmes ?", choix: ["Elles marchent moins vite", "Elles portent les étoffes", "Elles prient avant les hommes", "C'est plus discret pour elles"], bonne: 3, explication: "« لِأَنَّ ذَلِكَ أَسْتَرُ لَهُنَّ » (aṭ-Ṭirāz, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "227" },
    alertes: [
      "Texte : Mawāhib (569/777) porte « خَلْفَ الْمُشَاةِ، أَوْ يَتَقَدَّمُهُمْ وَلَا يَصْحَبُهُمْ » ; lu ainsi, celui qui est monté pourrait aussi passer devant. La suite de la phrase et les autres livres font plutôt attendre « وَلَا يَتَقَدَّمُهُمْ », il ne les précède pas (n° 1418).",
      "Les textes parlent d'une monture ; l'exemple l'applique à la voiture.",
      "Cette fiche parle de la place des femmes dans le convoi, et non de la question de leur sortie, que ce passage ne traite pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 418 (Shamela 21604, page 417) ; témoins : al-Kharashī et al-ʿAdawī (91/482) ; al-Mawwāq (21611/773) ; ʿUlaysh (21614/486–487) ; at-Tawḍīḥ (14442/643)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-59",
    kitab: "sal", bab: "01", fasl: "21", ordre: 59,
    titre: "Couvrir le brancard d'une défunte d'un dôme de tissu",
    titre_ar: "وَسَتْرُهَا بِقُبَّةٍ",
    objectif: "Savoir comment couvrir le brancard d'une défunte.",
    matn: "وَسَتْرُهَا بِقُبَّةٍ",
    regle_pratique: "Il est recommandé de poser sur le brancard d'une femme une armature couverte d'un tissu, en forme de dôme, pour que l'on ne devine pas la forme de son corps.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Le passage ne prévoit rien à réparer ; on le fait quand on en a les moyens (Ibn al-Qāsim, par al-Mawwāq)."
    },
    explication: "Le brancard s'appelle نَعْش (naʿch). Porté sur les épaules, le corps se voit de tous. On ajoute donc au-dessus un dôme, قُبَّة (qoubba). Al-ʿAdawī rapporte une belle réponse. Vivante, elle passait parmi les gens sans qu'on la remarque. Là, tous les regards vont vers elle. On cache donc jusqu'à sa taille et sa corpulence. Mālik raconte que cela fut fait pour Zaynab, épouse du Prophète ﷺ, et que ʿOumar trouva cela bien. Le brancard d'un homme peut être couvert aussi. Mais on n'y met ni bijoux, ni argent, ni étoffes voyantes.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "On ne renonce pas à couvrir d'un dôme le brancard d'une femme, en ville ou en voyage, quand on le peut.", statut: "non_precise" },
      { auteur: "Mālik (par at-Tawḍīḥ)", avis: "La première pour qui on le fit est Zaynab, épouse du Prophète ﷺ ; ʿUmar l'approuva.", statut: "non_precise" },
      { auteur: "Al-Wāqidī (par at-Tawḍīḥ)", avis: "La première fut Fāṭima.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "On peut poser sur le dôme une étoffe ou un manteau, mais non des voiles de couleur : « je n'aime pas cela ».", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَسَتْرُهَا أَيْ الْمَرْأَةِ الْمَيِّتَةِ بِقُبَّةٍ تُجْعَلُ فَوْقَ ظَهْرِ النَّعْشِ لِأَنَّهُ أَبْلَغُ فِي السَّتْرِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Pendant l'enterrement d'une femme, on tend aussi un tissu au-dessus de la tombe ; pour un homme, c'est possible (Ashhab et Ibn al-Qāsim, par al-Ḥaṭṭāb).",
      "Poser sur le brancard des étoffes de couleur, des bijoux ou de l'argent est blâmable (al-Dasūqī). ʿUlaysh en donne la raison : cela ne convient pas à la mort et relève de l'ostentation, رِيَاء (riyâ')."
    ],
    divergences: [
      "Pour un homme : « il n'y a pas de mal » (al-Ḥaṭṭāb, al-Kharashī). Al-Kharashī ajoute que c'est plus appuyé pour une femme ; al-ʿAdawī en déduit que ce serait demandé aussi pour l'homme."
    ],
    exemple: "Pour Mme Haddad, l'association a sorti les arceaux légers. On les fixe sur le brancard et l'on tend dessus un drap blanc. De loin, on ne voit qu'une forme arrondie. Une nièce voulait y accrocher un collier. Sa tante le lui rend doucement.",
    erreurs_frequentes: [
      "Décorer le brancard de bijoux ou d'étoffes brillantes.",
      "Laisser les formes du corps visibles alors que l'on a de quoi couvrir."
    ],
    termes: [
      { ar: "نَعْش", translit: "naʿch", def: "Brancard sur lequel on porte le défunt." },
      { ar: "قُبَّة", translit: "qoubba", def: "Dôme ; ici, armature couverte d'un tissu, posée sur le brancard d'une défunte." },
      { ar: "رِيَاء", translit: "riyâ'", def: "Ostentation : faire un acte d'adoration pour être vu ou admiré des gens." }
    ],
    quiz: [
      { q: "Que pose-t-on sur le brancard d'une femme ?", choix: ["Une couronne de fleurs", "Un dôme couvert d'un tissu", "Ses bijoux", "Un livre ouvert"], bonne: 1, explication: "« وَسَتْرُهَا بِقُبَّةٍ »." },
      { q: "Pourquoi ?", choix: ["Pour la protéger de la pluie", "Pour alléger le brancard", "Pour montrer son rang", "Pour mieux la cacher aux regards"], bonne: 3, explication: "« لِأَنَّهُ أَبْلَغُ فِي السَّتْرِ » (al-Dardīr)." },
      { q: "Mise en situation : une nièce veut accrocher un collier au brancard. Que lui répond-on ?", choix: ["Que c'est une pratique blâmable", "Que c'est recommandé", "Que c'est permis s'il est en or", "Que seul le mari peut le faire"], bonne: 0, explication: "« فَهُوَ أَمْرٌ مُنْكَرٌ » (al-Dasūqī)." },
      { q: "Et le brancard d'un homme ?", choix: ["Il est interdit de le couvrir", "Il doit rester vide", "On peut le couvrir aussi", "On le couvre de soie"], bonne: 2, explication: "« وَلَا بَأْسَ بِسَتْرِ النَّعْشِ لِلرَّجُلِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "227" },
    alertes: [
      "Le « ص » porte « وَيَسْتُرُهَا » ; al-Dardīr et al-Kharashī lisent « وَسَتْرُهَا ».",
      "Texte : pour l'étoffe que l'on peut poser sur le linceul, al-Dasūqī et ʿUlaysh portent « بِثَوْبٍ سَاذَجٍ », une étoffe unie ; al-Mawwāq et at-Tawḍīḥ, « سَاجٍ ». La règle ne change pas (n° 1419).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 418 (Shamela 21604, page 417) ; témoins : al-Kharashī et al-ʿAdawī (91/482) ; al-Mawwāq (21611/773–774) ; ʿUlaysh (21614/487) ; at-Tawḍīḥ (14442/642)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-59b",
    kitab: "sal", bab: "01", fasl: "21", ordre: 59,
    titre: "Prière : lever les mains au premier takbīr seulement",
    titre_ar: "وَرَفْعُ الْيَدَيْنِ بِأُولَى التَّكْبِيرِ",
    objectif: "Savoir quand lever les mains dans la prière sur le défunt.",
    matn: "وَرَفْعُ الْيَدَيْنِ بِأُولَى التَّكْبِيرِ",
    regle_pratique: "Dans la prière sur le défunt, il est recommandé de lever les mains au premier takbīr seulement, à hauteur des épaules.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "La prière est valable si on ne les lève pas ; les lever aussi aux autres takbīr est contraire au mieux (al-Dasūqī)."
    },
    explication: "Cette prière compte quatre takbīr (fiche 19). On lève les mains au premier, celui qui fait entrer en prière. Pour les trois autres, on les laisse. C'est le رَفْعُ الْيَدَيْنِ (rafʿou l-yadayn), et la règle vaut pour l'imam comme pour ceux qui le suivent. Vous verrez pourtant des fidèles lever les mains quatre fois. C'est un autre avis, rapporté lui aussi de Mālik. La Risāla dit qu'il n'y a pas de mal à cela. Inutile donc de reprendre son voisin.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "On ne lève les mains qu'au premier takbīr.", statut: "mashhur" },
      { auteur: "Mālik, version d'Ibn Wahb, choisie par Ibn Ḥabīb (par at-Tawḍīḥ)", avis: "On les lève à chaque takbīr.", statut: "qawl" },
      { auteur: "Avis rapporté par Ibn Shaʿbān (dans at-Tawḍīḥ)", avis: "On ne les lève à aucun takbīr.", statut: "shadh" },
      { auteur: "La Risāla (par al-Mawwāq)", avis: "Les lever à chaque takbīr ne gêne pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَأَمَّا رَفْعُهُمَا فِي غَيْرِ أُولَاهُ فَخِلَافُ الْأَوْلَى وَهَذَا هُوَ الْمَشْهُورُ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Muṭarrif, Aṣbagh et Ibn al-Mājishūn levaient les mains au premier takbīr, sans juger déconseillé de le faire à tous (at-Tawḍīḥ)."
    ],
    divergences: [
      "Combien d'avis sont répandus ? Ibn Bashīr et Ibn al-Ḥājib en laissent entendre deux : au premier, ou à tous. At-Tawḍīḥ précise que le premier l'est davantage."
    ],
    exemple: "Premier takbīr : Fouad lève les mains, puis les baisse. Au deuxième, son voisin les lève encore, pas lui. Au troisième, même chose. Après le salut, ils se serrent la main : chacun a suivi un avis connu.",
    erreurs_frequentes: [
      "Croire que la prière du voisin est nulle parce qu'il lève les mains quatre fois.",
      "Oublier de dire le takbīr en se concentrant sur le geste."
    ],
    termes: [
      { ar: "رَفْعُ الْيَدَيْنِ", translit: "rafʿou l-yadayn", def: "Le fait de lever les deux mains en disant le takbīr." },
      { ar: "تَكْبِير", translit: "takbîr", def: "Dire « Allâhou akbar » (Dieu est plus grand)." },
      { ar: "خِلَافُ الْأَوْلَى", translit: "khilâfou l-awlâ", def: "« Contraire au mieux » : acte permis, qu'il vaut mieux éviter." }
    ],
    quiz: [
      { q: "À quel takbīr lève-t-on les mains, selon l'avis mashhūr ?", choix: ["Au dernier seulement", "Aux quatre", "À aucun", "Au premier seulement"], bonne: 3, explication: "« لَا يَرْفَعُ يَدَيْهِ، إلَّا فِي الْأُولَى » (Mālik, par al-Mawwāq)." },
      { q: "Lever les mains aux autres takbīr est, selon al-Dasūqī :", choix: ["Interdit", "Contraire au mieux", "Obligatoire", "Une cause d'annulation"], bonne: 1, explication: "« فَخِلَافُ الْأَوْلَى » (al-Dasūqī)." },
      { q: "Mise en situation : le voisin de Fouad lève les mains quatre fois. Que doit penser Fouad ?", choix: ["Que sa prière est nulle", "Qu'il doit l'arrêter", "Qu'il suit un autre avis connu", "Qu'il prie sans intention"], bonne: 2, explication: "« وَإِنْ رَفَعَ فِي كُلِّ تَكْبِيرَةٍ فَلَا بَأْسَ » (la Risāla, par al-Mawwāq)." },
      { q: "Jusqu'où lève-t-on les mains, selon ʿUlaysh ?", choix: ["À hauteur des épaules", "Au-dessus de la tête", "À hauteur du nombril", "Jusqu'aux genoux"], bonne: 0, explication: "« حَذْوَ الْمَنْكِبَيْنِ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "227" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins.",
      "Texte : al-Dardīr (21604/417) porte « بِأُولًى التَّكْبِيرِ » ; lu « بِأُولَى », d'après al-Dasūqī et ʿUlaysh (n° 1420).",
      "Texte : al-ʿAdawī (91/482) annonce quatre avis, mais celui qu'il donne d'Ibn al-Qāsim, « يَرْفَعُ فِي الْأُولَى لَا فِي غَيْرِهَا », répète l'avis mashhūr ; il s'agit sans doute de l'avis « à aucun takbīr », que donne al-Dasūqī. L'attribution n'est pas reprise (n° 1421).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 418 (Shamela 21604, page 417) ; témoins : al-Kharashī et al-ʿAdawī (91/482) ; al-Mawwāq (21611/774) ; ʿUlaysh (21614/487) ; at-Tawḍīḥ (14442/654)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-60",
    kitab: "sal", bab: "01", fasl: "21", ordre: 60,
    titre: "Commencer l'invocation par la louange de Dieu et la prière sur le Prophète ﷺ",
    titre_ar: "وَابْتِدَاءٌ بِحَمْدٍ وَصَلَاةٍ عَلَى نَبِيِّهِ عَلَيْهِ الصَّلَاةُ وَالسَّلَامُ",
    objectif: "Savoir commencer l'invocation dans la prière sur le défunt.",
    matn: "وَابْتِدَاءٌ بِحَمْدٍ وَصَلَاةٍ عَلَى نَبِيِّهِ عَلَيْهِ الصَّلَاةُ وَالسَّلَامُ",
    regle_pratique: "Après chaque takbīr, il est recommandé de louer Allah, puis de prier sur le Prophète ﷺ, avant d'invoquer pour le défunt.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "La prière reste valable si l'on passe directement à l'invocation pour le défunt : c'est elle qui est le pilier (fiche 21)."
    },
    explication: "On n'entre pas dans une demande sans politesse. On loue d'abord Allah, on prie ensuite sur le Prophète ﷺ, et seulement après on demande pour le mort. At-Tawḍīḥ cite deux appuis. Dans at-Tirmidhī, le Prophète ﷺ enseigne cet ordre à celui qui veut invoquer. Et ʿOumar disait que l'invocation reste suspendue entre ciel et terre tant que l'on n'a pas prié sur le Prophète ﷺ. « Louange » ne veut pas dire ici la Fātiḥa. La réciter dans cette prière est déconseillé, sauf si l'on veut tenir compte de l'avis d'ash-Shāfiʿī, qui la juge obligatoire.",
    aqwal: [
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "On loue Allah après chaque takbīr : c'est son choix.", statut: "non_precise" },
      { auteur: "Aṭ-Ṭirāz (par al-Ḥaṭṭāb)", avis: "On ne répète pas la louange et la prière sur le Prophète ﷺ à chaque takbīr.", statut: "qawl" },
      { auteur: "Mālik (par Ibn ʿArafa, dans al-Mawwāq)", avis: "Deux versions : commencer ainsi est recommandé, ou ne l'est pas.", statut: "non_precise" },
      { auteur: "Zarrūq (par al-Ḥaṭṭāb)", avis: "Ne rien réciter du Coran dans cette prière est l'avis mashhūr.", statut: "mashhur" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "On récite la Fātiḥa après le premier takbīr seulement.", statut: "qawl" }
    ],
    muatamad: "Confirmé : louange et prière sur le Prophète ﷺ « إثْرَ كُلِّ تَكْبِيرَةٍ » (al-Dardīr) ; « وَهَذَا هُوَ الْمُعْتَمَدُ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Qui récite la Fātiḥa pour sortir du désaccord doit garder une invocation, avant ou après elle (al-Dasūqī).",
      "Zarrūq et al-Qarāfī admettent cette récitation par scrupule (al-Ḥaṭṭāb, al-Kharashī)."
    ],
    divergences: [
      "Après chaque takbīr (al-Dardīr, al-Dasūqī, al-Kharashī, ʿUlaysh), ou après le premier seulement (aṭ-Ṭirāz, cité par al-Ḥaṭṭāb ; an-Nawādir, par Ibn Yūnus).",
      "Abū Bakr al-Waqār répartit : la louange au premier, la prière sur le Prophète ﷺ au deuxième, l'invocation pour le mort au troisième (at-Tawḍīḥ)."
    ],
    exemple: "Entre deux takbīr, Asma dit tout bas : « Al-ḥamdou lillâh, Allâhoumma ṣalli ʿalâ Mouḥammad », puis : « Ô Allah, pardonne-lui et fais-lui miséricorde. » Trois phrases courtes. Quand l'imam dit le takbīr suivant, elle recommence.",
    erreurs_frequentes: [
      "Croire que « commencer par la louange » veut dire réciter la Fātiḥa.",
      "Faire durer la louange et ne plus avoir le temps d'invoquer pour le défunt."
    ],
    termes: [
      { ar: "دُعَاء", translit: "douʿâ'", def: "Invocation : demande adressée à Allah." },
      { ar: "تَكْبِير", translit: "takbîr", def: "Dire « Allâhou akbar » (Dieu est plus grand)." },
      { ar: "الْفَاتِحَة", translit: "al-fâtiḥa", def: "La sourate d'ouverture du Coran, récitée à chaque prière." }
    ],
    quiz: [
      { q: "Dans quel ordre fait-on l'invocation ?", choix: ["Demande pour le mort, louange, salut", "Fātiḥa, sourate, louange", "Louange, prière sur le Prophète ﷺ, demande pour le mort", "Prière sur le Prophète ﷺ, salut, louange"], bonne: 2, explication: "« وَابْتِدَاءٌ بِحَمْدٍ وَصَلَاةٍ عَلَى نَبِيِّهِ »." },
      { q: "Après quels takbīr, selon l'avis retenu ?", choix: ["Après le premier seulement", "Après le dernier seulement", "Avant le premier", "Après chaque takbīr"], bonne: 3, explication: "« إثْرَ كُلِّ تَكْبِيرَةٍ » (al-Dardīr) ; « وَهَذَا هُوَ الْمُعْتَمَدُ » (al-Dasūqī)." },
      { q: "Mise en situation : Asma récite la Fātiḥa pour tenir compte de l'avis shāfiʿite. Que doit-elle garder ?", choix: ["Une seconde sourate", "Une invocation pour le défunt", "Une prosternation", "Un cinquième takbīr"], bonne: 1, explication: "« لَا بُدَّ مِنْ الدُّعَاءِ قَبْلَهَا أَوْ بَعْدَهَا » (al-Dasūqī)." },
      { q: "Que veut dire ici « louange » ?", choix: ["Faire l'éloge d'Allah", "Réciter la Fātiḥa", "Faire l'éloge du défunt", "Remercier l'imam"], bonne: 0, explication: "« وَهُوَ الثَّنَاءُ عَلَى اللَّهِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "227" },
    alertes: [
      "Le « ص » porte « بِحَمْدِ اللَّهِ » ; al-Dardīr, al-Kharashī et ʿUlaysh lisent « بِحَمْدٍ ».",
      "Al-Ḥaṭṭāb ne cite ici que l'avis d'aṭ-Ṭirāz ; l'avis retenu ensuite dans l'école est l'autre, d'après al-Dasūqī.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 418 (Shamela 21604, page 417) ; témoins : al-Kharashī et al-ʿAdawī (91/482) ; al-Mawwāq (21611/774) ; ʿUlaysh (21614/487) ; at-Tawḍīḥ (14442/655–657)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-60b",
    kitab: "sal", bab: "01", fasl: "21", ordre: 60,
    titre: "Invoquer à voix basse",
    titre_ar: "وَإِسْرَارُ دُعَاءٍ",
    objectif: "Savoir à quelle voix invoquer pour le défunt.",
    matn: "وَإِسْرَارُ دُعَاءٍ",
    regle_pratique: "Dans la prière sur le défunt, il est recommandé que chacun, imam compris, invoque à voix basse, même la nuit.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Le passage ne prévoit rien à réparer. Si le voisin entend quelques mots, ce n'est pas gênant (Ashhab, par al-Mawwāq)."
    },
    explication: "On dit l'invocation tout bas : c'est le إِسْرَار (isrâr). ʿUlaysh cite un verset : « Invoquez votre Seigneur humblement et en secret » (7, 55). Il rappelle aussi un hadith d'al-Boukhârî. Des gens répétaient très fort qu'il n'y a de dieu qu'Allah. Le Prophète ﷺ leur dit de se ménager, car ils n'appelaient ni un sourd ni un absent. Al-Kharashī ajoute que la voix basse touche davantage le cœur. Et la nuit ? On pourrait croire que l'on élève la voix, comme pour la récitation dans les prières de nuit. Non : c'est toujours à voix basse.",
    aqwal: [
      { auteur: "Ashhab (par al-Mawwāq)", avis: "Ni l'imam ni ceux qui le suivent ne disent l'invocation à voix haute ; si le voisin en entend une partie, il n'y a pas de mal.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَنُدِبَ إسْرَارُ دُعَاءٍ وَلَوْ لَيْلًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Il convient de s'entendre soi-même, car ash-Shāfiʿī ne compte pas ce que l'on n'entend pas (al-ʿAdawī)."
    ],
    divergences: [
      "Concordance — al-Dardīr, al-Dasūqī, al-Kharashī, al-Mawwāq et ʿUlaysh donnent la même règle."
    ],
    exemple: "Après la prière du soir, on prie sur un voisin. Le takbīr résonne, puis le silence. Ilyès croit que l'imam a oublié quelque chose. Il comprend en voyant bouger les lèvres de son père : chacun invoque pour soi, tout bas.",
    erreurs_frequentes: [
      "Prendre le silence pour un temps vide et ne rien dire.",
      "Invoquer à voix haute parce qu'il fait nuit."
    ],
    termes: [
      { ar: "إِسْرَار", translit: "isrâr", def: "Le fait de dire à voix basse ; ici, l'invocation pour le défunt." },
      { ar: "دُعَاء", translit: "douʿâ'", def: "Invocation : demande adressée à Allah." }
    ],
    quiz: [
      { q: "À quelle voix dit-on l'invocation pour le défunt ?", choix: ["À voix haute", "À voix basse", "À voix haute pour l'imam seul", "En chœur"], bonne: 1, explication: "« وَإِسْرَارُ دُعَاءٍ »." },
      { q: "On prie sur un défunt la nuit. Que change-t-on ?", choix: ["On élève la voix", "On récite une longue sourate", "Rien, on garde la voix basse", "On ajoute un takbīr"], bonne: 2, explication: "« وَلَوْ لَيْلًا » (al-Dardīr)." },
      { q: "Mise en situation : Ilyès n'entend rien entre les takbīr. Que doit-il faire ?", choix: ["Invoquer lui aussi, tout bas", "Attendre sans rien dire", "Rappeler l'imam à l'ordre", "Sortir de la prière"], bonne: 0, explication: "« لَا يَجْهَرُ الْإِمَامُ وَلَا مَنْ خَلْفَهُ بِشَيْءٍ مِنْ الدُّعَاءِ » (Ashhab, par al-Mawwāq)." },
      { q: "Pourquoi préférer la voix basse, selon al-Kharashī ?", choix: ["Elle va plus vite", "Elle évite de réveiller les voisins", "Elle fatigue moins l'imam", "Elle touche davantage le cœur"], bonne: 3, explication: "« لِأَنَّهُ أَوْقَعُ فِي النَّفْسِ مِنْ الْجَهْرِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "227" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins.",
      "La traduction du verset est de nous.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 418 (Shamela 21604, page 417) ; témoins : al-Kharashī et al-ʿAdawī (91/482) ; al-Mawwāq (21611/774) ; ʿUlaysh (21614/487)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-60c",
    kitab: "sal", bab: "01", fasl: "21", ordre: 60,
    titre: "Porter un petit enfant sur les mains, sans brancard",
    titre_ar: "وَرَفْعُ صَغِيرٍ عَلَى أَكُفٍّ",
    objectif: "Savoir comment porter un petit enfant qui est mort.",
    matn: "وَرَفْعُ صَغِيرٍ عَلَى أَكُفٍّ",
    regle_pratique: "Il est recommandé de porter un petit enfant mort sur les mains, jusqu'à la prière et à la tombe, plutôt que sur un brancard.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Le mettre sur un brancard paraît déconseillé (al-ʿAdawī) ; cela n'empêche ni la prière ni l'enterrement."
    },
    explication: "Un petit enfant se porte dans les bras. On ne sort pas pour lui le grand brancard, نَعْش (naʿch). Al-Dardīr en donne la raison : il y aurait là une forme d'étalage. ʿUlaysh parle aussi d'ostentation, رِيَاء (riyâ'), et du risque de trop afficher son chagrin. Jusqu'à quel âge ? Al-Kharashī ne donne pas de chiffre. « Petit » désigne celui que l'on peut porter à la main sans grande difficulté.",
    aqwal: [
      { auteur: "Ashhab (par al-Mawwāq)", avis: "Je préfère que l'enfant soit porté sur les mains plutôt que sur une bête ou un brancard ; s'il est mis sur une bête, je n'y vois pas de mal.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَنُدِبَ رَفْعُ صَغِيرٍ عَلَى أَكُفٍّ لَا عَلَى نَعْشٍ لِمَا فِيهِ مِنْ التَّفَاخُرِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-ʿAdawī précise que l'étalage est un risque général : il ne dit pas que telle famille cherche à se montrer.",
      "Al-Kharashī aurait placé cette règle plus haut, avec celles du convoi."
    ],
    divergences: [
      "Concordance — al-Dardīr, al-Kharashī, al-Mawwāq, ʿUlaysh et at-Tawḍīḥ donnent la même règle. Pour la bête, Ashhab n'y voit pas de mal ; al-Kharashī l'écarte comme le brancard."
    ],
    exemple: "Le tout-petit est enveloppé de blanc. Son père le tient contre lui, puis son oncle le relaie un moment. Personne n'a apporté de brancard. Ils marchent ensemble, simplement, jusqu'au cimetière.",
    erreurs_frequentes: [
      "Croire que l'enfant est moins honoré parce qu'il est porté sans brancard.",
      "Chercher un âge précis : le texte regarde seulement si l'on peut le porter sans peine."
    ],
    termes: [
      { ar: "نَعْش", translit: "naʿch", def: "Brancard sur lequel on porte le défunt." },
      { ar: "رِيَاء", translit: "riyâ'", def: "Ostentation : faire un acte d'adoration pour être vu ou admiré des gens." }
    ],
    quiz: [
      { q: "Comment porte-t-on un petit enfant mort ?", choix: ["Sur les mains", "Sur le grand brancard", "Dans un coffre", "Sur le dos d'une bête, toujours"], bonne: 0, explication: "« وَرَفْعُ صَغِيرٍ عَلَى أَكُفٍّ »." },
      { q: "Pourquoi éviter le brancard, selon al-Dardīr ?", choix: ["Il est trop lourd", "Il y aurait une forme d'étalage", "Il est réservé aux savants", "Il est impur"], bonne: 1, explication: "« لِمَا فِيهِ مِنْ التَّفَاخُرِ » (al-Dardīr)." },
      { q: "Qui est « petit » dans cette règle, selon al-Kharashī ?", choix: ["Celui qui a moins d'un an", "Celui qui ne prie pas encore", "Celui qui n'a pas de frère", "Celui que l'on porte à la main sans grande peine"], bonne: 3, explication: "« مَنْ يُمْكِنُ حَمْلُهُ عَلَى الْيَدَيْنِ مِنْ غَيْرِ مَشَقَّةٍ فَادِحَةٍ » (al-Kharashī)." },
      { q: "Mise en situation : le cimetière est loin et la famille a dû transporter l'enfant sur une bête. Qu'en dit Ashhab ?", choix: ["Il faut revenir et recommencer", "La prière est nulle", "Il n'y voit pas de mal", "Il faut attendre le lendemain"], bonne: 2, explication: "« فَإِنْ حُمِلَ عَلَى الدَّابَّةِ لَمْ أَرَ بَأْسًا » (Ashhab, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "227" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 418 (Shamela 21604, page 417) ; témoins : al-Kharashī et al-ʿAdawī (91/482) ; al-Mawwāq (21611/774) ; ʿUlaysh (21614/487) ; at-Tawḍīḥ (14442/642)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-61",
    kitab: "sal", bab: "01", fasl: "21", ordre: 61,
    titre: "L'imam se tient au milieu du corps d'un homme et aux épaules d'une femme, la tête du défunt à sa droite",
    titre_ar: "وَوُقُوفُ إمَامٍ بِالْوَسَطِ وَمَنْكِبَيْ الْمَرْأَةِ رَأْسُ الْمَيِّتِ عَنْ يَمِينِهِ",
    objectif: "Savoir où l'imam se place par rapport au défunt.",
    matn: "وَوُقُوفُ إمَامٍ بِالْوَسَطِ وَمَنْكِبَيْ الْمَرْأَةِ رَأْسُ الْمَيِّتِ عَنْ يَمِينِهِ",
    regle_pratique: "Pour la prière, il est recommandé que l'imam se tienne au milieu du corps si c'est un homme, à hauteur des épaules si c'est une femme, avec la tête du défunt à sa droite.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "La prière est valable si la tête a été placée du mauvais côté (Saḥnūn et Ibn al-Qāsim, par al-Mawwāq) ou si l'imam s'est mis ailleurs (Ibn Shaʿbān, par al-ʿAdawī)."
    },
    explication: "L'imam regarde d'abord s'il s'agit d'un homme ou d'une femme. Un homme : il se met au milieu du corps. Une femme : il se met aux épaules ; une épaule se dit مَنْكِب (mankib). Al-Kharashī explique : ainsi, rien ne vient troubler sa prière. Dans les deux cas, la tête est à sa droite. ʿUlaysh y voit un honneur et un bon présage. Il ne colle pas au brancard ; il laisse un empan, ou une coudée. Une seule exception pour la tête : à Médine, dans la رَوْضَة (rawda), on la met à gauche, du côté de la tombe du Prophète ﷺ, par respect.",
    aqwal: [
      { auteur: "Ibn Masʿūd, dans al-Mudawwana (par al-Ḥaṭṭāb)", avis: "Il se tenait au milieu du corps d'un homme et aux épaules d'une femme.", statut: "mashhur" },
      { auteur: "Mālik, version d'Ibn Ghānim (par al-ʿAdawī)", avis: "On se tient au milieu du corps pour la femme aussi.", statut: "qawl" },
      { auteur: "Ibn Shaʿbān (par al-ʿAdawī)", avis: "Où que l'imam se place, c'est permis.", statut: "qawl" },
      { auteur: "Abū ʿUmar (par al-Mawwāq)", avis: "Aucun texte ne fixe de limite ; tout ce qui vient des anciens peut être suivi.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَوُقُوفُ إمَامٍ بِالْوَسَطِ لِلْمَيِّتِ الذَّكَرِ وَمَنْكِبَيْ الْمَرْأَةِ رَأْسُ الْمَيِّتِ عَنْ يَمِينِهِ نَدْبًا إلَّا فِي الرَّوْضَةِ الشَّرِيفَةِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui prie seul se place comme l'imam ; ceux qui suivent se rangent comme pour toute prière en commun (al-Kharashī).",
      "Une femme qui prie sur une femme se place où elle veut (al-Kharashī).",
      "On prie debout ; qui a prié assis sans excuse recommence (Zarrūq, par al-Ḥaṭṭāb). On ne prie pas non plus sur une monture (al-Jawāhir, par al-Ḥaṭṭāb).",
      "Se placer devant l'imam ou devant le défunt est déconseillé ; al-Ḥaṭṭāb en conclut que la prière reste valable."
    ],
    divergences: [
      "Pour une femme : aux épaules (avis le plus répandu) ou au milieu. Un hadith des deux Ṣaḥīḥ rapporte que le Prophète ﷺ se tint au milieu ; al-ʿAdawī et ʿUlaysh répondent qu'il était préservé de toute distraction.",
      "L'écart avec le défunt : un empan ou une coudée ; al-ʿAdawī n'y voit pas de grande différence."
    ],
    exemple: "On dépose deux défunts l'un après l'autre. Pour M. Slimani, l'imam se place au niveau de la taille. Pour Mme Arfa, il avance de deux pas vers la tête et s'arrête aux épaules. À chaque fois, il vérifie d'un coup d'œil : la tête est à droite.",
    erreurs_frequentes: [
      "Refaire la prière parce que la tête était du mauvais côté.",
      "Se coller au brancard."
    ],
    termes: [
      { ar: "مَنْكِب", translit: "mankib", def: "Épaule : jonction des os du bras et de l'omoplate." },
      { ar: "الرَّوْضَة", translit: "ar-rawda", def: "Partie de la mosquée de Médine située entre la tombe du Prophète ﷺ et sa chaire." },
      { ar: "نَعْش", translit: "naʿch", def: "Brancard sur lequel on porte le défunt." }
    ],
    quiz: [
      { q: "Où l'imam se tient-il pour prier sur un homme ?", choix: ["À la tête", "Aux pieds", "À dix pas", "Au milieu du corps"], bonne: 3, explication: "« وَوُقُوفُ إمَامٍ بِالْوَسَطِ »." },
      { q: "Et pour une femme, selon l'avis mashhūr ?", choix: ["À hauteur des épaules", "Aux pieds", "Aux genoux", "Là où se tient sa famille"], bonne: 0, explication: "« وَعِنْدَ مَنْكِبَيْ الْمَرْأَةِ عَلَى الْمَشْهُورِ » (al-Kharashī)." },
      { q: "Mise en situation : après le salut, on s'aperçoit que la tête du défunt était à gauche de l'imam. Que fait-on ?", choix: ["On refait la prière aussitôt", "On ajoute deux prosternations", "Rien, la prière est valable", "On attend un autre imam"], bonne: 2, explication: "« صَلَاتُهُمْ مُجْزِئَةٌ عَنْهُمْ » (Saḥnūn et Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Dans quel lieu place-t-on la tête à gauche de l'imam ?", choix: ["Dans toute mosquée", "Dans la rawḍa, à Médine", "Au cimetière", "À La Mecque"], bonne: 1, explication: "« إلَّا فِي الرَّوْضَةِ الشَّرِيفَةِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "227-228" },
    alertes: [
      "La fiche réunit deux lemmes du « ص », qui porte « وَوُقُوفٌ أَمَامَ الْوَسْطِ » ; al-Dardīr, al-Kharashī et ʿUlaysh lisent « وَوُقُوفُ إمَامٍ بِالْوَسَطِ ».",
      "Texte : l'accord sur l'écart à laisser vient d'aṭ-Ṭabarī d'après al-Ḥaṭṭāb (569/778), qui le cite par le cadi Abū al-Faḍl ; al-ʿAdawī (91/482) porte « الطَّبَرَانِيُّ » (n° 1422).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 418 (Shamela 21604, page 417) ; témoins : al-Kharashī et al-ʿAdawī (91/482–483) ; al-Mawwāq (21611/774–775) ; ʿUlaysh (21614/487–488) ; at-Tawḍīḥ (14442/657)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-244 */
]);
