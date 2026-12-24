/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 48 — v48.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl sal-01-21 (les funérailles).
   v48.0 : unité 238 — sal-01-21-24 à -27, le salut, le retardataire, le linceul et les dettes (Mawāhib, t. 2, p. 217–218 ;
           al-Dardīr / al-Dasūqī, t. 1, p. 413–414) (2026-12-24) ; nouvelle partie : sal-01-p47.js est figé à ≈ 177 Ko ;
           n° 1384 à 1389 ; témoins : al-Kharashī et al-ʿAdawī (91/472–474), al-Mawwāq (21611/758–760),
           ʿUlaysh (21614/476–478), at-Tawḍīḥ (14442/637, 654–655).
   v48.1 : unité 239 — sal-01-21-28 à -34, qui paie ; auprès du mourant (Mawāhib, t. 2, p. 218–221 ; al-Dardīr / al-Dasūqī, t. 1,
           p. 413–414) (2026-12-24) ; n° 1390 à 1396 ; témoins : al-Kharashī et al-ʿAdawī (91/474–476), al-Mawwāq (21611/760–764),
           ʿUlaysh (21614/478–481), at-Tawḍīḥ (14442/620–622, 638–639). */
App.data.ajouterFiches([
  /* Unité 238 — sal-01-21-24 à -27 : les funérailles (le salut, le retardataire, le linceul et les dettes) */
  {
    id: "sal-01-21-24",
    kitab: "sal", bab: "01", fasl: "21", ordre: 24,
    titre: "Quatrième pilier : un seul salut, à voix basse",
    titre_ar: "وَتَسْلِيمَةٌ خَفِيفَةٌ",
    objectif: "Savoir comment finir la prière sur un défunt.",
    matn: "وَتَسْلِيمَةٌ خَفِيفَةٌ",
    regle_pratique: "On termine la prière sur le défunt par un seul salut, dit à voix basse, que l'on soit imam ou que l'on prie derrière lui.",
    qualification: {
      hukm: "fard",
      nature: "rukn",
      effet_si_omis: "Le pilier est le salut lui-même ; la voix basse est seulement recommandée (al-Kharashī)."
    },
    explication: "Les invocations sont finies. On dit une fois « as-salâmou ʿalaykoum » : c'est le سَلَام (salâm), le salut qui fait sortir de la prière. Un seul, pour tout le monde. Khalīl le dit « léger », c'est-à-dire à voix basse. Dans les cinq prières, celui qui prie derrière l'imam lui rend ensuite son salut. Et ici ? L'avis mashhūr est que non : ni à l'imam, ni au voisin de gauche. ʿUlaysh donne deux raisons : c'est ainsi que l'on a toujours fait, et l'on doit se hâter d'enterrer le défunt.",
    aqwal: [
      { auteur: "La Mudawwana (par ʿUlaysh)", avis: "On ne rend pas le salut à l'imam.", statut: "mashhur" },
      { auteur: "Mālik, dans al-Wāḍiḥa (par al-Ḥaṭṭāb, al-Mawwāq)", avis: "Seul celui qui a entendu l'imam lui rend le salut.", statut: "qawl" },
      { auteur: "Ibn Ghānim, d'après Mālik (par al-Mawwāq, al-Dasūqī)", avis: "On rend le salut à l'imam ; al-Dasūqī ajoute : et au voisin de gauche.", statut: "qawl" },
      { auteur: "Ibn Rushd (par al-Ḥaṭṭāb, ʿUlaysh)", avis: "Cette version explique toutes les autres : on rend le salut à l'imam.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « تَسْلِيمَةٌ خَفِيفَةٌ أَيْ يُسِرُّهَا نَدْبًا » (al-Dardīr) ; et l'on ne rend pas le salut (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb relève que, dans al-Wāḍiḥa, rendre le salut semble même obligatoire pour qui a entendu l'imam ; il invite à y réfléchir, sans trancher.",
      "« Léger » peut aussi vouloir dire bref : on ne traîne pas sur les mots (al-ʿAdawī, d'après son maître)."
    ],
    divergences: [
      "Rendre le salut à l'imam : non (la Mudawwana, al-Dasūqī, ʿUlaysh) ; oui si on l'a entendu (al-Wāḍiḥa, al-Lakhmī, Ibn Nājī, cités par al-Ḥaṭṭāb). ʿUlaysh dit faible l'explication d'Ibn Rushd."
    ],
    exemple: "Adam prie pour la première fois derrière l'imam sur un défunt. L'imam salue. Adam salue une fois, tout bas. Il attend un second salut, comme il l'a vu ailleurs : il n'y en a pas. La prière est finie, on porte le défunt.",
    erreurs_frequentes: [
      "Attendre un second salut, ou en faire un.",
      "Croire que la prière est nulle parce que l'on a salué à voix haute."
    ],
    termes: [
      { ar: "سَلَام", translit: "salâm", def: "Salut final (« as-salâmou ʿalaykoum ») qui termine la prière." },
      { ar: "رُكْن", translit: "roukn", def: "Pilier : partie constitutive d'un acte, à l'intérieur de celui-ci, au contraire de la condition." }
    ],
    quiz: [
      { q: "Combien de saluts terminent la prière sur le défunt ?", choix: ["Un seul", "Deux", "Quatre", "Aucun"], bonne: 0, explication: "« وَتَسْلِيمَةٌ خَفِيفَةٌ »." },
      { q: "Mise en situation : Adam, derrière l'imam, a entendu son salut. Doit-il le lui rendre, selon l'avis mashhūr ?", choix: ["Oui, deux fois", "Oui, à voix haute", "Non, il salue une fois et c'est tout", "Non, il ne salue pas du tout"], bonne: 2, explication: "« أَنَّ الْمَأْمُومَ لَا يَرُدُّ عَلَى الْإِمَامِ » (ʿUlaysh)." },
      { q: "Saluer à voix basse est :", choix: ["Un pilier", "Recommandé", "Interdit", "Réservé aux femmes"], bonne: 1, explication: "« أَيْ يُسِرُّهَا نَدْبًا » (al-Dardīr)." },
      { q: "Quel est le pilier, au juste ?", choix: ["La voix basse", "Le regard vers la droite", "La réponse à l'imam", "Le salut lui-même"], bonne: 3, explication: "« فَإِنَّ الرُّكْنَ هُوَ التَّسْلِيمَةُ وَالْخِفَّةُ مَنْدُوبَةٌ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "217" },
    alertes: [
      "Qualification : « fard » suit l'avis selon lequel cette prière est obligatoire (fiche 01).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 413 (Shamela 21604, page 412) ; témoins : al-Kharashī et al-ʿAdawī (91/473) ; al-Mawwāq (21611/758–759) ; ʿUlaysh (21614/476)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-24b",
    kitab: "sal", bab: "01", fasl: "21", ordre: 24,
    titre: "L'imam se fait entendre de ceux qui sont près de lui",
    titre_ar: "وَسَمَّعَ الْإِمَامُ مَنْ يَلِيهِ",
    objectif: "Savoir jusqu'où doit porter la voix de l'imam quand il salue.",
    matn: "وَسَمَّعَ الْإِمَامُ مَنْ يَلِيهِ",
    regle_pratique: "Il est recommandé à l'imam de dire son salut assez fort pour que ceux qui prient derrière lui l'entendent ; eux saluent pour eux-mêmes, tout bas.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Si l'imam salue trop bas, la prière reste valable : c'est une recommandation (al-Dardīr)."
    },
    explication: "Le salut est à voix basse. Mais si personne n'entend l'imam, comment savoir que c'est fini ? Ibn Rushd l'explique : l'imam se fait entendre parce que les autres le suivent et saluent après lui. Eux n'ont personne à prévenir : ils saluent seulement pour sortir de la prière. Chacun salue donc pour soi. Khalīl dit : l'imam se fait entendre de « ceux qui sont près de lui ». Qui est-ce ? Tous ceux qui prient derrière lui, d'après al-Mawwāq et al-Dasūqī. Seulement le premier rang, selon al-Oujhoûrî.",
    aqwal: [
      { auteur: "Mālik (par Ibn al-Qāsim, rapporté par al-Mawwāq)", avis: "L'imam salue une fois et se fait entendre de ceux qui sont près de lui. Les autres saluent une fois pour eux-mêmes ; s'ils se font entendre du voisin, il n'y voit pas de mal.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "L'imam se fait entendre parce qu'on le suit ; les autres saluent seulement pour sortir de la prière.", statut: "non_precise" },
      { auteur: "Al-Ujhūrī (par al-Dasūqī, ʿUlaysh)", avis: "« Ceux qui sont près de lui » : le premier rang seulement.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَسَمَّعَ الْإِمَامُ نَدْبًا مَنْ يَلِيهِ » (al-Dardīr) ; al-Dasūqī comprend : tous ceux qui prient derrière lui.",
    tarjih_hattab: null,
    tanbihat: [
      "« Pas de mal » à se faire entendre du voisin : al-ʿAdawī précise que ce n'est pas ce qu'il y a de mieux, puisque la voix basse est recommandée."
    ],
    divergences: [
      "« Ceux qui sont près de lui » : tous ceux qui suivent l'imam (al-Mawwāq, al-Kharashī, al-Dasūqī) ou le premier rang (al-Ujhūrī)."
    ],
    exemple: "Dans une grande cour, l'imam murmure son salut. Le deuxième rang ne sait pas si la prière est finie. La fois suivante, il salue un peu plus fort, sans crier. Tous saluent alors après lui, chacun pour soi.",
    erreurs_frequentes: [
      "Pour l'imam : murmurer au point que personne ne sait que c'est fini.",
      "Pour les autres : saluer à voix haute, tous ensemble."
    ],
    termes: [
      { ar: "سَمَّعَ", translit: "sammaʿa", def: "Faire entendre : ici, dire le salut assez fort pour être entendu." },
      { ar: "سَلَام", translit: "salâm", def: "Salut final (« as-salâmou ʿalaykoum ») qui termine la prière." }
    ],
    quiz: [
      { q: "Qui doit entendre le salut de l'imam, selon al-Dasūqī ?", choix: ["Le défunt seul", "Les passants", "Tous ceux qui prient derrière lui", "Personne"], bonne: 2, explication: "« الْمُرَادُ بِمَنْ يَلِيهِ جَمِيعُ الْمَأْمُومِينَ » (al-Dasūqī)." },
      { q: "Pourquoi l'imam se fait-il entendre ?", choix: ["Parce que les autres le suivent", "Pour réveiller les gens", "Pour saluer le défunt", "Parce qu'il est plus âgé"], bonne: 0, explication: "« لِأَنَّهُمْ يَقْتَدُونَ بِهِ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Mise en situation : vous priez derrière l'imam, qui vient de saluer. Comment saluez-vous ?", choix: ["Une fois, en criant", "Deux fois, vers chaque côté", "Vous ne saluez pas", "Une fois, pour vous-même"], bonne: 3, explication: "« يُسَلِّمُونَ وَاحِدَةً فِي أَنْفُسِهِمْ » (al-Mawwāq)." },
      { q: "L'imam a salué trop bas. La prière est-elle valable ?", choix: ["Non, on la refait", "Oui, c'était une recommandation", "Non, sauf pour lui", "Oui, si l'on était trois"], bonne: 1, explication: "« نَدْبًا » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "217" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib ; al-Ḥaṭṭāb en parle sous « وَتَسْلِيمَةٌ خَفِيفَةٌ ».",
      "Texte : al-Mawwāq (21611/759) porte « وَسَمَّعَ مَنْ يَلِيهِ مَنْ وَرَاءَهُ يُسَلِّمُونَ » ; lu « وَمَنْ وَرَاءَهُ », d'après al-Wāḍiḥa chez al-Ḥaṭṭāb (n° 1384).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 413 (Shamela 21604, page 412) ; témoins : al-Kharashī et al-ʿAdawī (91/473) ; al-Mawwāq (21611/759) ; ʿUlaysh (21614/476)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-25",
    kitab: "sal", bab: "01", fasl: "21", ordre: 25,
    titre: "Le retardataire attend le takbīr suivant",
    titre_ar: "وَصَبَرَ الْمَسْبُوقُ لِلتَّكْبِيرِ",
    objectif: "Savoir comment rejoindre une prière sur un défunt déjà commencée.",
    matn: "وَصَبَرَ الْمَسْبُوقُ لِلتَّكْبِيرِ",
    regle_pratique: "Si l'on arrive alors que l'imam et les autres sont en train d'invoquer, on attend le takbīr suivant et on le dit avec l'imam ; s'ils sont en train de dire le takbīr, on le dit tout de suite avec eux.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le takbīr dit trop tôt ne compte pas, d'après la plupart ; la prière reste valable (al-Dardīr)."
    },
    explication: "On arrive en retard : on est مَسْبُوق (masboûq). L'imam a déjà dit un ou plusieurs takbīr. Dans une prière ordinaire, on entre aussitôt. Ici, on patiente. Pourquoi ? Chaque takbīr ressemble à une rakʿa. Celui de tout à l'heure est passé ; le dire maintenant, ce serait rattraper une rakʿa pendant que l'imam prie encore. En attendant, on peut invoquer, ou se taire. Et si l'imam a déjà dit le quatrième ? Il ne reste que le salut : on n'entre plus. Un autre avis, soutenu par de grands savants, permet d'entrer tout de suite, tant que l'imam n'a pas dit le takbīr suivant.",
    aqwal: [
      { auteur: "Mālik, dans la Mudawwana (par al-Mawwāq)", avis: "On attend que l'imam dise un takbīr, on le dit avec lui, et l'on rattrape le reste après.", statut: "non_precise" },
      { auteur: "Ashhab, d'après Mālik (par al-Ḥaṭṭāb)", avis: "On dit un takbīr dès que l'on arrive : aucun n'est perdu tant que l'imam n'a pas dit le suivant.", statut: "qawl" },
      { auteur: "Ibn Rushd, Sanad (par al-Ḥaṭṭāb), Ibn Ḥabīb (par al-Kharashī)", avis: "Ils choisissent l'avis rapporté par Ashhab.", statut: "qawl" },
      { auteur: "Ibn Yūnus, Sanad (par al-Kharashī, ʿUlaysh)", avis: "Après le quatrième takbīr, on n'entre plus.", statut: "non_precise" },
      { auteur: "Mālik (par al-Kharashī, ʿUlaysh)", avis: "Après le quatrième, on entre et l'on dit quatre takbīr.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَصَبَرَ الْمَسْبُوقُ وُجُوبًا » (al-Dardīr) ; « وَلَا يَعْتَدُّ بِهَا عِنْدَ الْأَكْثَرِ » pour le takbīr dit trop tôt.",
    tarjih_hattab: null,
    tanbihat: [
      "Peu importe que l'on ait manqué un takbīr ou plusieurs (al-Maʿūna, par al-Ḥaṭṭāb).",
      "En attendant, on invoque (al-Majmūʿa, Ibn Nājī) ; Sanad laisse le choix entre invoquer et se taire."
    ],
    divergences: [
      "Attendre (la Mudawwana, Khalīl, al-Dardīr) ou entrer tout de suite (Ashhab, Ibn Rushd, Sanad). Ibn Rushd juge la seconde réponse de Mālik plus juste que celle de la Mudawwana.",
      "Qui n'a pas attendu et compte ce takbīr parmi les quatre : sa prière est nulle (ʿUlaysh)."
    ],
    exemple: "Mariam arrive au cimetière. L'imam a dit deux takbīr, et tout le monde invoque en silence. Elle se met en rang et invoque aussi, sans dire de takbīr. L'imam dit le troisième : elle le dit avec lui, c'est son premier. Après le salut, elle rattrapera le reste.",
    erreurs_frequentes: [
      "Dire le takbīr en arrivant, au milieu des invocations, et le compter.",
      "Attendre alors que l'imam est justement en train de dire un takbīr."
    ],
    termes: [
      { ar: "مَسْبُوق", translit: "masboûq", def: "Celui qui a rejoint l'imam en retard, après une ou plusieurs rakʿa." },
      { ar: "تَكْبِير", translit: "takbîr", def: "Dire « Allâhou akbar » (Dieu est plus grand)." }
    ],
    quiz: [
      { q: "On arrive pendant les invocations. Que fait-on ?", choix: ["On dit vite tous les takbīr manqués", "On repart", "On récite la Fātiḥa à voix haute", "On attend le takbīr suivant"], bonne: 3, explication: "« وَصَبَرَ الْمَسْبُوقُ لِلتَّكْبِيرِ »." },
      { q: "Et si l'on arrive au moment même du takbīr ?", choix: ["On attend le suivant", "On le dit avec eux", "On ne prie pas", "On le dit après le salut"], bonne: 1, explication: "« فَإِنْ أَدْرَكَهُمْ فِي التَّكْبِيرِ كَبَّرَ مَعَهُمْ » (al-Dardīr)." },
      { q: "Que peut-on faire en attendant ?", choix: ["Invoquer ou se taire", "Parler avec son voisin", "Saluer l'imam", "S'asseoir et manger"], bonne: 0, explication: "« إنْ شَاءَ دَعَا وَإِنْ شَاءَ سَكَتَ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Mariam arrive après le quatrième takbīr ; il ne reste que le salut. Que fait-elle, selon l'avis qu'Ibn Yūnus juge le bon ?", choix: ["Elle dit quatre takbīr très vite", "Elle salue avec l'imam et c'est tout", "Elle n'entre pas dans la prière", "Elle demande à l'imam de recommencer"], bonne: 2, explication: "« وَلَمْ يَبْقَ إلَّا السَّلَامُ لَا يَدْخُلُ مَعَهُ وَصَوَّبَهُ ابْنُ يُونُسَ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "217-218" },
    alertes: [
      "Le « ص » porte « وَصَبْرُ الْمَسْبُوقِ » ; al-Dardīr lit « وَصَبَرَ الْمَسْبُوقُ ».",
      "Texte : Mawāhib (569/767) porte « فَجَوَابُهُ فِي الْمُدَوَّنَةِ وَلَيْسَ بِصَحِيحٍ » ; lu sans le « و », « لَيْسَ بِصَحِيحٍ », d'après la suite de la phrase (n° 1385).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 413 (Shamela 21604, page 412) ; témoins : al-Kharashī et al-ʿAdawī (91/473) ; al-Mawwāq (21611/759) ; ʿUlaysh (21614/476) ; at-Tawḍīḥ (14442/654–655)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-25b",
    kitab: "sal", bab: "01", fasl: "21", ordre: 25,
    titre: "Il rattrape avec les invocations si l'on laisse le corps en place, sinon par des takbīr à la suite",
    titre_ar: "وَدَعَا إنْ تُرِكَتْ وَإِلَّا وَالَى",
    objectif: "Savoir rattraper les takbīr manqués.",
    matn: "وَدَعَا إنْ تُرِكَتْ وَإِلَّا وَالَى",
    regle_pratique: "Après le salut de l'imam, le retardataire dit les takbīr qui lui manquent ; selon Khalīl, il invoque entre eux si l'on laisse le défunt en place, et les enchaîne si on l'emporte ; un autre avis, jugé plus fort par plusieurs commentateurs, les enchaîne dans tous les cas.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Sans ces takbīr, la prière du retardataire n'a pas ses quatre takbīr (fiche 19)."
    },
    explication: "L'imam a salué. Le retardataire, lui, n'a pas fini. Il lui manque un, deux ou trois takbīr. Doit-il invoquer après chacun ? Cela dépend de ce que font les gens, dit Khalīl. Ils attendent ? Il prend le temps d'invoquer. Ils soulèvent déjà le corps ? Il enchaîne, وَالَى (wâlâ), et salue. Sinon, il finirait par prier sur un absent, puisque le défunt serait parti. Mais ce partage n'est pas celui de la Mudawwana. Mālik y dit simplement : il rattrape les takbīr « à la suite ». Ar-Rammāṣī et al-ʿAdawī préfèrent s'en tenir là.",
    aqwal: [
      { auteur: "Mālik, dans la Mudawwana (par al-Mawwāq, ʿUlaysh)", avis: "Il rattrape les takbīr à la suite.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq, ʿUlaysh)", avis: "Si l'on tarde à emporter le corps, il prend son temps pour invoquer ; sinon, s'il invoque, qu'il fasse court.", statut: "non_precise" },
      { auteur: "Ibn al-Jallāb (par at-Tawḍīḥ)", avis: "Si on lui laisse le défunt, il invoque et n'enchaîne pas.", statut: "non_precise" },
      { auteur: "Avis rapporté sans attribution (par Ibn ʿArafa, cité par ʿUlaysh)", avis: "Il a le choix.", statut: "qawl" }
    ],
    muatamad: "Discuté : al-Dardīr suit Khalīl. Al-Dasūqī rapporte que son maître, après ar-Rammāṣī, retient d'enchaîner « مُطْلَقًا », dans tous les cas ; al-ʿAdawī dit que cet avis de la Mudawwana « هُوَ الْمُعْتَمَدُ ». Al-Bannānī, lui, appuie Khalīl.",
    tarjih_hattab: null,
    tanbihat: [
      "L'invocation est un pilier : comment l'abandonner ? Elle est un pilier pour les autres ; pour le retardataire, on l'a allégée (al-Dasūqī).",
      "Même si le défunt reste, al-Kharashī conseille des invocations courtes, sauf si l'on tarde vraiment à l'emporter."
    ],
    divergences: [
      "Invoquer si le corps reste, sinon enchaîner (Khalīl, al-Dardīr, al-Bannānī) ; enchaîner toujours (la Mudawwana, ar-Rammāṣī, al-ʿAdawī).",
      "Selon al-Bājī, l'avis d'Ibn Ḥabīb peut aussi se comprendre comme une explication de la Mudawwana (ʿUlaysh)."
    ],
    exemple: "Il manque deux takbīr à Mariam quand l'imam salue. Déjà, des hommes soulèvent le brancard. Elle dit « Allâhou akbar » deux fois de suite, puis salue. Tous les avis s'accordent ici : elle pouvait enchaîner.",
    erreurs_frequentes: [
      "Saluer avec l'imam alors qu'il manque des takbīr.",
      "Retenir le défunt et les porteurs pour faire de longues invocations."
    ],
    termes: [
      { ar: "وَالَى", translit: "wâlâ", def: "Enchaîner : ici, dire les takbīr à la suite, sans invocation entre eux." },
      { ar: "مَسْبُوق", translit: "masboûq", def: "Celui qui a rejoint l'imam en retard, après une ou plusieurs rakʿa." },
      { ar: "دُعَاء", translit: "douʿâ'", def: "Invocation : demande adressée à Allah." }
    ],
    quiz: [
      { q: "Quand le retardataire rattrape-t-il ses takbīr ?", choix: ["Pendant les invocations de l'imam", "Après le salut de l'imam", "Le lendemain", "Jamais"], bonne: 1, explication: "« بَعْدَ سَلَامِ إمَامِهِ » (al-Dardīr)." },
      { q: "Mise en situation : on emporte le corps dès le salut ; il manque deux takbīr à Mariam. Que fait-elle ?", choix: ["Elle les dit à la suite, puis salue", "Elle fait arrêter le convoi", "Elle abandonne sa prière", "Elle invoque longuement entre les deux"], bonne: 0, explication: "« وَإِلَّا وَالَى »." },
      { q: "Pourquoi enchaîner quand le corps s'en va ?", choix: ["Pour gagner la course", "Parce que le takbīr est interdit", "Pour que l'imam attende", "Pour ne pas prier sur un absent"], bonne: 3, explication: "« لِئَلَّا تَصِيرَ صَلَاةً عَلَى غَائِبٍ » (al-Dardīr)." },
      { q: "Que dit la Mudawwana du rattrapage ?", choix: ["Une Fātiḥa entre chacun", "On ne rattrape rien", "Les takbīr se disent à la suite", "On refait toute la prière"], bonne: 2, explication: "« مَا فَاتَهُ مِنْ التَّكْبِيرِ مُتَتَابِعًا » (par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "214, 217" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib ; al-Ḥaṭṭāb en parle sous « وَالدُّعَاءُ » (569/764).",
      "Texte : al-ʿAdawī (91/472) porte « فَالْوَاجِبُ أَنْ يُقَالَ » après une question ; lu « فَالْجَوَابُ » d'après le sens (n° 1386).",
      "Texte : ʿUlaysh (21614/477) porte « يُكَبِّرُ تَبَعًا » ; lu « تِبَاعًا », à la suite, d'après at-Tawḍīḥ (n° 1387).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 413 (Shamela 21604, page 412) ; témoins : al-Kharashī et al-ʿAdawī (91/472–473) ; al-Mawwāq (21611/759) ; ʿUlaysh (21614/477) ; at-Tawḍīḥ (14442/655)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-26",
    kitab: "sal", bab: "01", fasl: "21", ordre: 26,
    titre: "On l'enveloppe dans ce qu'il portait pour le vendredi",
    titre_ar: "وَكُفِّنَ بِمَلْبُوسِهِ لِجُمُعَةٍ",
    objectif: "Savoir de quelle qualité doit être le linceul.",
    matn: "وَكُفِّنَ بِمَلْبُوسِهِ لِجُمُعَةٍ",
    regle_pratique: "On enveloppe le défunt dans des étoffes de la qualité de celles qu'il portait le vendredi ; si les héritiers ne sont pas d'accord entre eux, c'est cette qualité que l'on retient.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "S'il a demandé moins que cela par testament, on suit sa volonté (al-Dardīr)."
    },
    explication: "Ni luxe, ni avarice : comment choisir le كَفَن (kafan), le linceul ? Khalīl donne un repère simple : ce que la personne portait le vendredi. Al-Kharashī y voit deux idées, toutes deux justes. La première sert quand on se dispute. Un héritier veut une belle étoffe, un autre la moins chère. On regarde comment le défunt s'habillait pour le vendredi et les fêtes, et l'on prend l'équivalent. La seconde est un souhait : l'envelopper dans ses propres habits du vendredi, même usés, en espérant leur bénédiction. Ibn Ḥabīb aimait que l'on en laisse la demande, comme pour les habits du pèlerinage.",
    aqwal: [
      { auteur: "Al-Bayān (par al-Ḥaṭṭāb, d'après at-Tawḍīḥ)", avis: "On prend l'équivalent de ce qu'il portait le vendredi et aux fêtes ; en cas de désaccord des héritiers, c'est ce que l'on décide.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "Il est bon de demander, par testament, à être enveloppé dans ses habits du vendredi ou de son pèlerinage.", statut: "non_precise" },
      { auteur: "Al-Bannānī (par al-Dasūqī)", avis: "D'après les termes des savants, c'est plutôt une obligation.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَكُفِّنَ نَدْبًا بِمَلْبُوسِهِ لِجُمُعَةٍ وَقَضَى لَهُ بِهِ عِنْدَ التَّنَازُعِ إلَّا أَنْ يُوصِيَ بِأَقَلَّ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Saʿd ibn Abī Waqqāṣ demanda à être enveloppé dans la tunique de laine qu'il portait à Badr (al-Mawwāq).",
      "On peut préparer son linceul de son vivant, et s'en servir si l'on en a besoin (al-Aqfahsī, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Recommandé (al-Dardīr) ou obligatoire (al-Bannānī) ? Al-Bannānī remarque qu'un juge n'impose pas ce qui est seulement recommandé.",
      "La même qualité (al-Bayān, ar-Rammāṣī) ou les habits eux-mêmes (Ibn Ḥabīb) : al-Kharashī juge les deux sens valables."
    ],
    exemple: "Le père de Nour allait à la mosquée le vendredi en coton blanc, simple et propre. Un oncle propose une étoffe de luxe, un cousin le tissu le moins cher. On choisit un bon coton blanc, comme celui qu'il portait. Tout le monde s'apaise.",
    erreurs_frequentes: [
      "Dépenser beaucoup pour un linceul, afin de montrer son rang.",
      "Prendre ce qu'il y a de plus pauvre alors que le défunt s'habillait bien le vendredi."
    ],
    termes: [
      { ar: "كَفَن", translit: "kafan", def: "Linceul : les étoffes dans lesquelles on enveloppe le défunt." },
      { ar: "وَارِث", translit: "wârith", def: "Héritier : celui à qui revient une part des biens du défunt." }
    ],
    quiz: [
      { q: "Quel repère Khalīl donne-t-il pour le linceul ?", choix: ["Ce que le défunt portait le vendredi", "Ce que choisit le voisin", "L'étoffe la plus chère", "L'habit de travail"], bonne: 0, explication: "« وَكُفِّنَ بِمَلْبُوسِهِ لِجُمُعَةٍ »." },
      { q: "Mise en situation : les frères de Nour se disputent sur la qualité du linceul. Que retient-on ?", choix: ["La plus chère", "La moins chère", "Le choix de l'aîné", "La qualité de ses habits du vendredi"], bonne: 3, explication: "« وَيُقْضَى بِذَلِكَ عِنْدَ اخْتِلَافِ الْوَرَثَةِ فِيهِ » (al-Bayān, par al-Ḥaṭṭāb)." },
      { q: "Le défunt avait demandé un linceul plus simple que ses habits du vendredi. Que fait-on ?", choix: ["On l'ignore", "On double la dépense", "On suit sa demande", "On demande au juge"], bonne: 2, explication: "« إلَّا أَنْ يُوصِيَ بِأَقَلَّ مِنْ ذَلِكَ » (al-Dardīr)." },
      { q: "Peut-on l'envelopper dans ses propres habits du vendredi, même usés ?", choix: ["Non, il faut du neuf", "Oui, c'est même souhaité", "Non, c'est interdit", "Oui, mais seulement pour un pèlerin"], bonne: 1, explication: "« أَيْ وَلَوْ كَانَ قَدِيمًا » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "218" },
    alertes: [
      "Les règles d'héritage et de dettes sont exposées telles que le texte les donne ; pour un cas réel, on consulte une personne compétente.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 413–414 (Shamela 21604, pages 412–413) ; témoins : al-Kharashī et al-ʿAdawī (91/473–474) ; al-Mawwāq (21611/760) ; ʿUlaysh (21614/477–478) ; at-Tawḍīḥ (14442/637)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-26b",
    kitab: "sal", bab: "01", fasl: "21", ordre: 26,
    titre: "Le linceul et l'enterrement se paient avant les dettes, sauf celles garanties par un gage",
    titre_ar: "وَقُدِّمَ كَمَئُونَةِ الدَّفْنِ عَلَى دَيْنِ غَيْرِ الْمُرْتَهِنِ",
    objectif: "Savoir ce que l'on paie en premier avec ce que le défunt a laissé.",
    matn: "وَقُدِّمَ كَمَئُونَةِ الدَّفْنِ عَلَى دَيْنِ غَيْرِ الْمُرْتَهِنِ",
    regle_pratique: "Avec l'argent du défunt, on paie d'abord le linceul et tout ce qu'il faut pour l'enterrer, puis ses dettes ; mais un bien laissé en gage revient d'abord à celui qui l'a reçu en gage.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Les créanciers ordinaires ne peuvent pas s'y opposer (al-Ḥaṭṭāb)."
    },
    explication: "Le défunt laisse un peu d'argent, et des dettes. Par quoi commencer ? Par lui. On prend sur l'ensemble de ses biens de quoi le laver, le parfumer, l'envelopper, le porter, creuser la tombe, et la faire garder s'il le faut. Ibn Yūnus dit pourquoi : couvrir le défunt et le protéger est un droit d'Allah, il passe avant. Ensuite vient la دَيْن (dayn), la dette. Il y a une exception : le رَهْن (rahn), le gage. Le défunt avait remis un objet à quelqu'un en garantie d'une dette. Cet objet est déjà réservé. Même si c'était une étoffe gardée pour son linceul, elle revient d'abord à celui qui la tient en gage.",
    aqwal: [
      { auteur: "Mālik (par Ibn Yūnus, rapporté par al-Mawwāq)", avis: "Le gage passe avant le linceul, et le linceul avant les dettes.", statut: "non_precise" },
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "Couvrir et protéger le défunt est un droit d'Allah ; celui qui tient le gage l'a pris en échange de quelque chose.", statut: "non_precise" },
      { auteur: "Al-Bayān (par at-Tawḍīḥ)", avis: "Il n'y a pas de désaccord là-dessus.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَقُدِّمَ الْكَفَنُ مِنْ رَأْسِ الْمَالِ كَمَئُونَةِ الدَّفْنِ » (al-Dardīr), avant les dettes ordinaires.",
    tarjih_hattab: null,
    tanbihat: [
      "Passe aussi avant le linceul tout droit attaché à un bien précis, comme la zakāt due sur une récolte ou un troupeau (al-Dardīr, al-Kharashī, ʿUlaysh)."
    ],
    divergences: [
      "Concordance — al-Dardīr, al-Kharashī, al-Mawwāq, ʿUlaysh et at-Tawḍīḥ donnent la même règle."
    ],
    exemple: "Salim meurt. Il laisse 2 000 euros, une dette de 3 000 euros envers un ami, et une montre laissée en gage chez un bijoutier. La famille paie d'abord le linceul et l'enterrement. Le bijoutier est réglé sur la montre. L'ami reçoit ce qui reste.",
    erreurs_frequentes: [
      "Laisser le défunt sans linceul convenable parce qu'il avait des dettes.",
      "Vendre pour le linceul un objet qu'il avait laissé en gage."
    ],
    termes: [
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." },
      { ar: "رَهْن", translit: "rahn", def: "Gage : bien remis à quelqu'un en garantie d'une dette." },
      { ar: "كَفَن", translit: "kafan", def: "Linceul : les étoffes dans lesquelles on enveloppe le défunt." }
    ],
    quiz: [
      { q: "Que paie-t-on d'abord sur l'argent du défunt : l'enterrement ou une dette ordinaire ?", choix: ["La dette", "Les cadeaux aux invités", "L'héritage", "L'enterrement"], bonne: 3, explication: "« وَالْكَفَنُ أَوْلَى مِنْ الدَّيْنِ » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : le voisin de Salim réclame son argent avant l'achat du linceul. Il n'a aucun gage. Que lui répond-on ?", choix: ["Il est payé le premier", "On partage en deux", "Le linceul passe avant", "Il n'aura jamais rien"], bonne: 2, explication: "« عَلَى دَيْنِ غَيْرِ الْمُرْتَهِنِ »." },
      { q: "Et un objet laissé en gage ?", choix: ["Il sert d'abord à payer celui qui le tient", "On le vend pour le linceul", "On l'enterre avec le défunt", "Il revient à l'aîné"], bonne: 0, explication: "« وَالرَّهْنُ أَوْلَى مِنْ الْكَفَنِ » (Mālik, par al-Mawwāq)." },
      { q: "Que comprennent les frais payés en premier ?", choix: ["Un grand repas", "Laver, envelopper, porter, creuser", "Un voyage de la famille", "Une tombe en marbre"], bonne: 1, explication: "« مِنْ غُسْلٍ وَحَنُوطٍ وَحَمْلٍ وَحَفْرِ قَبْرٍ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "218" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins ; al-Ḥaṭṭāb rappelle la règle sous « إنْ فُقِدَ الدَّيْنُ ».",
      "Texte : al-Mawwāq (21611/760) porte « فِي إقْبَارِهِ إلَّا أَنْ يُوَارَى » ; lu « إلَى أَنْ يُوَارَى », jusqu'à ce qu'il soit enterré, d'après le sens (n° 1388).",
      "Texte : at-Tawḍīḥ (14442/637) porte « فالراهن أحق به » ; lu « فالمرتهن », celui qui a reçu le gage, d'après al-Mawwāq et al-Kharashī (n° 1389).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 413 (Shamela 21604, page 412) ; témoins : al-Kharashī et al-ʿAdawī (91/474) ; al-Mawwāq (21611/760) ; ʿUlaysh (21614/478) ; at-Tawḍīḥ (14442/637)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-26c",
    kitab: "sal", bab: "01", fasl: "21", ordre: 26,
    titre: "Même s'il faut un second linceul parce que le premier a été volé",
    titre_ar: "وَلَوْ سُرِقَ",
    objectif: "Savoir que faire si le linceul est volé.",
    matn: "وَلَوْ سُرِقَ",
    regle_pratique: "Si le linceul est volé, avant ou après l'enterrement, on en achète un autre avec les biens du défunt, toujours avant de payer ses dettes, même si l'héritage a déjà été partagé.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On ne recommence ni le lavage ni la prière (Ibn al-Qāsim)."
    },
    explication: "Cela arrivait : on ouvrait une tombe pour prendre l'étoffe. Que doit-on au défunt ? La même chose qu'au premier jour. Un nouveau كَفَن (kafan), et on l'enterre de nouveau. L'argent se prend au même endroit : dans ce qu'il a laissé, avant les dettes. Même si elles dépassent tout ce qu'il possédait. Et si les héritiers ont déjà partagé ? Cela ne change rien, dit Ibn Rushd. En revanche, on ne refait pas le lavage. On ne refait pas la prière non plus : la première suffit.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "On l'enveloppe et on l'enterre de nouveau, sur l'ensemble de ses biens et avant les dettes ; on ne refait ni le lavage ni la prière.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Peu importe que les biens aient été partagés ou non.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَلَوْ سُرِقَ الْكَفَنُ قَبْلَ الدَّفْنِ أَوْ بَعْدَهُ فَيُقَدَّمُ فِي كَفَنٍ آخَرَ وَلَوْ قُسِّمَ الْمَالُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Des gens ont donné de l'argent pour un linceul, et finalement un autre l'a offert : on rend l'argent à ceux qui l'ont donné, sauf s'ils le laissent à la famille. Si on ne les connaît pas, on le donne en aumône pour eux (al-ʿAdawī)."
    ],
    divergences: [
      "Concordance — al-Dardīr, al-Kharashī, al-Mawwāq et ʿUlaysh donnent la même règle."
    ],
    exemple: "Le linceul préparé pour Hamid disparaît de la voiture, la veille de l'enterrement. Ses fils en rachètent un avec l'argent qu'il a laissé. Un créancier proteste. On lui explique : ce second linceul passe avant sa dette, comme le premier.",
    erreurs_frequentes: [
      "Refaire la prière sur le défunt après avoir remplacé le linceul.",
      "Dire que les biens sont partagés et qu'il est donc trop tard."
    ],
    termes: [
      { ar: "سَرِقَة", translit: "sariqa", def: "Vol : prendre en cachette le bien d'autrui." },
      { ar: "كَفَن", translit: "kafan", def: "Linceul : les étoffes dans lesquelles on enveloppe le défunt." },
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." }
    ],
    quiz: [
      { q: "Le linceul a été volé. Avec quel argent en achète-t-on un autre ?", choix: ["Celui de l'imam", "Celui des créanciers", "Celui du défunt, avant ses dettes", "Aucun : on s'en passe"], bonne: 2, explication: "« فَيُقَدَّمُ فِي كَفَنٍ آخَرَ » (al-Dardīr)." },
      { q: "Faut-il refaire la prière sur le défunt ?", choix: ["Oui, toujours", "Non, la première suffit", "Oui, si le vol a eu lieu de nuit", "Non, mais on refait le lavage"], bonne: 1, explication: "« وَالصَّلَاةُ الْأُولَى تُجْزِئُهُ » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Mise en situation : l'héritage de Hamid est déjà partagé quand on découvre le vol. Que font ses fils ?", choix: ["Ils ne font rien", "Ils attendent le voleur", "Ils demandent aux créanciers", "Ils paient quand même un autre linceul"], bonne: 3, explication: "« وَلَوْ قُسِّمَ الْمَالُ » (al-Dardīr)." },
      { q: "Le vol a eu lieu avant l'enterrement. La règle change-t-elle ?", choix: ["Non, c'est la même", "Oui, on attend un mois", "Oui, les dettes passent avant", "Oui, on enterre sans linceul"], bonne: 0, explication: "« قَبْلَ الدَّفْنِ أَوْ بَعْدَهُ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "218" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 413 (Shamela 21604, page 412) ; témoins : al-Kharashī et al-ʿAdawī (91/474) ; al-Mawwāq (21611/760) ; ʿUlaysh (21614/478)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-27",
    kitab: "sal", bab: "01", fasl: "21", ordre: 27,
    titre: "Le linceul volé, retrouvé après avoir été remplacé, revient aux héritiers s'il n'y a pas de dette",
    titre_ar: "ثُمَّ إنْ وُجِدَ وَعُوِّضَ وُرِثَ إنْ فُقِدَ الدَّيْنُ",
    objectif: "Savoir à qui revient un linceul volé que l'on retrouve.",
    matn: "ثُمَّ إنْ وُجِدَ وَعُوِّضَ وُرِثَ إنْ فُقِدَ الدَّيْنُ",
    regle_pratique: "Si l'on retrouve le linceul volé après l'avoir remplacé, il revient aux héritiers ; mais si le défunt a encore des dettes, il sert d'abord à les payer.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Retrouvé avant d'avoir été remplacé, il sert au défunt, si c'est encore possible (al-ʿAdawī, d'après al-Bisāṭī)."
    },
    explication: "On a acheté un second linceul, et le premier réapparaît. Le défunt n'en a plus besoin. L'étoffe redevient un bien comme un autre. Elle va donc aux héritiers, وَارِث (wârith). Mais dans tout héritage, les dettes passent avant. Pourquoi Khalīl le rappelle-t-il, alors que tout le monde le sait ? Al-Ḥaṭṭāb répond. On vient de dire que les créanciers ne peuvent rien réclamer sur le linceul. Quelqu'un pourrait croire qu'ils n'y ont jamais droit, même quand il ne sert plus. Khalīl écarte cette erreur.",
    aqwal: [
      { auteur: "Ibn Saḥnūn (par al-Mawwāq)", avis: "Le premier linceul, si on le retrouve, fait partie de l'héritage.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd al-Ḥakam (par al-Mawwāq)", avis: "Sauf s'il y a une dette : il revient alors aux créanciers.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وُرِّثَ الْمَوْجُودُ عَلَى الْفَرَائِضِ إنْ فُقِدَ الدَّيْنُ وَإِلَّا جُعِلَ فِيهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb explique la condition « s'il n'y a pas de dette » : elle évite de croire que les créanciers n'ont aucun droit sur un linceul devenu inutile."
    ],
    divergences: [
      "Concordance — al-Ḥaṭṭāb, al-Dardīr, al-Kharashī, al-Mawwāq et ʿUlaysh donnent la même règle."
    ],
    exemple: "Une semaine après l'enterrement de Hamid, on retrouve le premier linceul sous un siège. Hamid devait encore cent euros à un voisin. Ses fils rapportent l'étoffe au magasin et donnent l'argent au voisin. Sans cette dette, ils l'auraient partagé entre eux.",
    erreurs_frequentes: [
      "Rouvrir la tombe pour y mettre le linceul retrouvé.",
      "Partager l'étoffe entre héritiers alors qu'une dette reste à payer."
    ],
    termes: [
      { ar: "وَارِث", translit: "wârith", def: "Héritier : celui à qui revient une part des biens du défunt." },
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." },
      { ar: "كَفَن", translit: "kafan", def: "Linceul : les étoffes dans lesquelles on enveloppe le défunt." }
    ],
    quiz: [
      { q: "Le linceul volé est retrouvé après avoir été remplacé. Le défunt n'a aucune dette. À qui revient-il ?", choix: ["Au fossoyeur", "Aux héritiers", "À la mosquée", "À celui qui l'a retrouvé"], bonne: 1, explication: "« وُرِثَ إنْ فُقِدَ الدَّيْنُ »." },
      { q: "Et si le défunt avait une dette ?", choix: ["Elle va quand même aux héritiers", "On l'enterre avec lui", "On la garde en souvenir", "L'étoffe sert à la payer"], bonne: 3, explication: "« فَهُوَ لِلْغُرَمَاءِ » (Ibn ʿAbd al-Ḥakam, par al-Mawwāq)." },
      { q: "Pourquoi Khalīl rappelle-t-il que la dette passe avant ?", choix: ["Parce que l'on hérite avant de payer", "Parce que le linceul est impur", "Pour écarter un malentendu", "Parce que le vol est pardonné"], bonne: 2, explication: "« خَشْيَةَ أَنْ يُتَوَهَّمَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : on retrouve le linceul de Hamid avant d'en avoir acheté un autre, et avant l'enterrement. Que fait-on ?", choix: ["On l'enveloppe dedans", "On le donne aux héritiers", "On en achète un neuf quand même", "On le vend"], bonne: 0, explication: "« لَوْ وُجِدَ قَبْلَ أَنْ يُعَوَّضَ يُكَفَّنُ فِيهِ » (al-ʿAdawī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "218" },
    alertes: [
      "Qualification : le passage ne donne pas de statut ; « mubah » signifie ici que l'étoffe redevient un bien ordinaire.",
      "Le « ص » porte seulement « إنْ فُقِدَ الدَّيْنُ » ; le reste est complété d'après al-Dardīr.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 413 (Shamela 21604, page 412) ; témoins : al-Kharashī et al-ʿAdawī (91/474) ; al-Mawwāq (21611/760) ; ʿUlaysh (21614/478)."
    ],
    verification: "verifie"
  },
  /* Unité 239 — sal-01-21-28 à -34 : les funérailles (qui paie ; auprès du mourant) */
  {
    id: "sal-01-21-28",
    kitab: "sal", bab: "01", fasl: "21", ordre: 28,
    titre: "De même si une bête a dévoré le corps",
    titre_ar: "كَأَكْلِ السَّبُعِ الْمَيِّتَ",
    objectif: "Savoir à qui revient le linceul si le corps a disparu.",
    matn: "كَأَكْلِ السَّبُعِ الْمَيِّتَ",
    regle_pratique: "Si une bête sauvage a emporté le corps et qu'il ne reste que le linceul, celui-ci revient aux héritiers, une fois les dettes du défunt payées.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "S'il reste une dette, l'étoffe sert d'abord à la payer (al-Dardīr)."
    },
    explication: "Le cas est triste, et il était connu autrefois, dans les régions isolées. Une bête, سَبُع (saboûʿ), a ouvert la tombe. Le corps n'est plus là, l'étoffe est restée. À qui est-elle ? Khalīl répond : comme dans la fiche 27. Al-Kharashī fait remarquer que c'est l'image inversée. Là, on avait un linceul de trop, et le défunt était dans l'autre. Ici, il y a un linceul, et plus de défunt. Mais la conclusion est la même. L'étoffe ne sert plus à couvrir quelqu'un : elle rejoint l'héritage, après les dettes.",
    aqwal: [
      { auteur: "Abū al-ʿAlāʾ al-Baṣrī (par al-Mawwāq, at-Tawḍīḥ)", avis: "Si la tombe a été ouverte, que la bête a mangé le corps et que le linceul est resté, il est aux héritiers.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنَّ الْكَفَنَ يُوَرَّثُ إنْ فُقِدَ الدَّيْنُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Si l'on craint que la tombe soit ouverte, on la fait garder aux frais du Trésor public : Ibn Ghāzī le rapporte d'al-Māzirī, qui semble le tenir d'al-Qābisī (al-Ḥaṭṭāb).",
      "Ibn ʿArafa n'a parlé ni de l'un ni de l'autre de ces deux cas (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Concordance — al-Ḥaṭṭāb, al-Dardīr, al-Kharashī, al-Mawwāq, ʿUlaysh et at-Tawḍīḥ donnent la même règle."
    ],
    exemple: "Dans un vieux récit, un berger est enterré à la hâte loin de tout. Quand ses fils reviennent, la tombe est ouverte et vide ; seul le tissu est resté. Il leur revient. Comme leur père devait encore un peu d'argent, ils commencent par régler cette dette.",
    erreurs_frequentes: [
      "Croire que l'étoffe n'appartient plus à personne.",
      "Oublier les dettes du défunt avant de partager."
    ],
    termes: [
      { ar: "سَبُع", translit: "saboûʿ", def: "Bête féroce (lion, loup…)." },
      { ar: "كَفَن", translit: "kafan", def: "Linceul : les étoffes dans lesquelles on enveloppe le défunt." },
      { ar: "وَارِث", translit: "wârith", def: "Héritier : celui à qui revient une part des biens du défunt." }
    ],
    quiz: [
      { q: "Le corps a disparu et le linceul est resté. Le défunt n'avait pas de dette. À qui revient l'étoffe ?", choix: ["Au gardien", "Aux héritiers", "À la mosquée", "À personne"], bonne: 1, explication: "« كَأَكْلِ السَّبُعِ الْمَيِّتَ », comme le linceul retrouvé." },
      { q: "Mise en situation : les fils du berger veulent partager l'étoffe, mais leur père devait de l'argent. Que font-ils d'abord ?", choix: ["Ils partagent tout de suite", "Ils enterrent l'étoffe", "Ils la donnent au plus jeune", "Ils règlent la dette"], bonne: 3, explication: "« إنْ فُقِدَ الدَّيْنُ » (al-Dardīr)." },
      { q: "Que dit al-Kharashī de ce cas, par rapport au linceul volé puis retrouvé ?", choix: ["C'est l'image inversée, avec la même règle", "C'est tout l'opposé", "Cela n'a aucun lien", "C'est un cas interdit"], bonne: 0, explication: "« تَشْبِيهٌ فِي الْحُكْمِ مَعَ قَلْبِ الصُّورَةِ » (al-Kharashī)." },
      { q: "On craint que des bêtes ouvrent la tombe. Qui paie pour la faire garder, d'après ce qu'al-Ḥaṭṭāb rapporte ?", choix: ["Le voisin", "L'imam", "Le Trésor public", "Le fossoyeur"], bonne: 2, explication: "« كَانَتْ حِرَاسَتُهُ مِنْ بَيْتِ الْمَالِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "218" },
    alertes: [
      "Qualification : le passage ne donne pas de statut ; « mubah » signifie ici que l'étoffe redevient un bien ordinaire.",
      "Al-Dardīr compte les frais de garde parmi les dépenses prises sur les biens du défunt (fiche 26b) ; al-Ḥaṭṭāb rapporte ici le Trésor public, quand on craint que la tombe soit ouverte.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 413 (Shamela 21604, page 412) ; témoins : al-Kharashī (91/474) ; al-Mawwāq (21611/760) ; ʿUlaysh (21614/478–479) ; at-Tawḍīḥ (14442/638)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-29",
    kitab: "sal", bab: "01", fasl: "21", ordre: 29,
    titre: "Les frais sont dus par celui qui l'entretenait, parent ou maître, mais non par le mari",
    titre_ar: "وَهُوَ عَلَى الْمُنْفِقِ بِقَرَابَةٍ أَوْ رِقٍّ لَا زَوْجِيَّةٍ",
    objectif: "Savoir qui paie quand le défunt n'a rien laissé.",
    matn: "وَهُوَ عَلَى الْمُنْفِقِ بِقَرَابَةٍ أَوْ رِقٍّ لَا زَوْجِيَّةٍ",
    regle_pratique: "Si le défunt n'a rien laissé, son linceul et son enterrement sont payés par le parent qui devait subvenir à ses besoins : le père pour son enfant, l'enfant pour ses parents ; le mari n'y est pas obligé pour sa femme.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "S'il n'y a personne pour payer, on se tourne vers le Trésor public, puis vers les musulmans (fiche 29b)."
    },
    explication: "On paie d'abord avec ce que le défunt possédait. Il n'avait rien ? On cherche qui lui devait la نَفَقَة (nafaqa), l'entretien. Un père paie pour son petit enfant, et pour son enfant adulte qu'une infirmité empêche de travailler. Un enfant paie pour son père et sa mère. Le droit ancien disait aussi : le maître payait pour celui qui était son esclave. Et le mari ? Il entretenait sa femme de son vivant. Mais le mariage prend fin avec la mort : l'avis retenu est qu'il n'est pas obligé. Rien ne l'empêche de le faire de bon cœur. D'autres avis, dont un de Mālik, l'y obligent.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, Ibn al-Mājishūn (par at-Tawḍīḥ)", avis: "Les frais suivent l'entretien : le parent qui le devait les paie.", statut: "non_precise" },
      { auteur: "Al-Māzirī (par at-Tawḍīḥ)", avis: "Les frais ne suivent pas l'entretien.", statut: "qawl" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq, al-Kharashī)", avis: "Le mari ne doit rien, que sa femme soit riche ou pauvre.", statut: "non_precise" },
      { auteur: "Mālik, dans al-Wāḍiḥa (par at-Tawḍīḥ)", avis: "Le mari paie, même si elle était riche.", statut: "qawl" },
      { auteur: "Mālik, dans al-ʿUtbiyya, d'après Ibn Shās ; Saḥnūn, d'après ar-Risāla (par at-Tawḍīḥ)", avis: "Le mari paie si elle était pauvre.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « مِنْ أَنَّ الزَّوْجَ لَا يَلْزَمُهُ كَفَنُ الزَّوْجَةِ وَلَوْ فَقِيرَةً هُوَ الْمُعْتَمَدُ » (al-Dasūqī) ; de même ʿUlaysh.",
    tarjih_hattab: null,
    tanbihat: [
      "Le défunt a un père et un fils : c'est le fils qui paie (al-Jazūlī, par al-Ḥaṭṭāb).",
      "Ce qui compte est de devoir l'entretien, non de l'avoir versé (al-Kharashī, al-ʿAdawī).",
      "Droit ancien : un maître et son esclave mouraient ensemble, et il n'y avait qu'un linceul. On en enveloppait l'esclave, car le maître pouvait être pris en charge par le Trésor public (al-Jazūlī, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Le mari : aucune obligation (Ibn al-Qāsim, Khalīl, al-Dardīr) ; toujours (Mālik, al-Wāḍiḥa) ; si elle était pauvre (Mālik, al-ʿUtbiyya).",
      "Aṣbagh n'obligeait pas les parents non plus ; Ibn Ḥabīb juge plus juste de les obliger (at-Tawḍīḥ)."
    ],
    exemple: "Leïla meurt sans rien laisser. Son fils Bilal travaille : c'est à lui de payer le linceul et l'enterrement. Son mari propose de tout prendre en charge. Il n'y est pas obligé, selon l'avis retenu, mais c'est un beau geste, et Bilal accepte.",
    erreurs_frequentes: [
      "Faire payer la famille alors que le défunt a laissé de quoi payer.",
      "Reprocher au mari d'avoir manqué à une obligation, alors que l'avis retenu ne l'y oblige pas."
    ],
    termes: [
      { ar: "نَفَقَة", translit: "nafaqa", def: "Entretien : la nourriture, le logement et les vêtements que l'on doit à certains proches." },
      { ar: "كَفَن", translit: "kafan", def: "Linceul : les étoffes dans lesquelles on enveloppe le défunt." }
    ],
    quiz: [
      { q: "Un jeune enfant meurt sans rien posséder. Qui paie son enterrement ?", choix: ["Son maître d'école", "Son petit frère", "L'imam", "Son père"], bonne: 3, explication: "« عَلَى الْأَبِ أَنْ يُكَفِّنَ وَلَدَهُ الصَّغِيرَ » (al-Lakhmī, par al-Mawwāq)." },
      { q: "Mise en situation : Leïla ne laisse rien. Son mari et son fils, qui a un bon métier, sont là. Qui est obligé de payer, selon l'avis retenu ?", choix: ["Son fils", "Son mari", "Personne", "Les deux à moitié"], bonne: 0, explication: "« بِقَرَابَةٍ … لَا زَوْجِيَّةٍ »." },
      { q: "Pourquoi le mari n'est-il pas obligé, selon al-Dardīr ?", choix: ["Il est trop triste", "Il n'a jamais entretenu sa femme", "Le mariage prend fin avec la mort", "Il hérite de tout"], bonne: 2, explication: "« لِانْقِطَاعِ الْعِصْمَةِ بِالْمَوْتِ » (al-Dardīr)." },
      { q: "Le défunt a laissé assez d'argent. Son père doit-il payer ?", choix: ["Oui, toujours", "Non, on prend sur les biens du défunt", "Oui, la moitié", "Non, c'est à l'imam"], bonne: 1, explication: "« هَذَا كُلُّهُ إنْ لَمْ يَكُنْ لِلْمَيِّتِ مَالٌ » (al-Lakhmī, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "218" },
    alertes: [
      "La fiche réunit deux lemmes du « ص » ; « لَا زَوْجِيَّةٍ » est complété d'après al-Dardīr.",
      "Texte : al-Mawwāq (21611/761) porte « يُقْضَى عَلَى الزَّوْجِ بِكَفَنِهَا إنْ كَانَتْ مُوسِرَةً » ; lu « وَإِنْ كَانَتْ مُوسِرَةً », même si elle était riche, d'après at-Tawḍīḥ (n° 1390).",
      "Règles du droit classique, exposées telles que le texte les donne ; pour un cas réel, on consulte une personne compétente.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 413–414 (Shamela 21604, pages 412–413) ; témoins : al-Kharashī et al-ʿAdawī (91/474–475) ; al-Mawwāq (21611/760–761) ; ʿUlaysh (21614/479) ; at-Tawḍīḥ (14442/638)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-29b",
    kitab: "sal", bab: "01", fasl: "21", ordre: 29,
    titre: "Le pauvre : le Trésor public paie, sinon les musulmans",
    titre_ar: "وَالْفَقِيرُ مِنْ بَيْتِ الْمَالِ وَإِلَّا فَعَلَى الْمُسْلِمِينَ",
    objectif: "Savoir qui paie l'enterrement d'une personne pauvre et seule.",
    matn: "وَالْفَقِيرُ مِنْ بَيْتِ الْمَالِ وَإِلَّا فَعَلَى الْمُسْلِمِينَ",
    regle_pratique: "Si le défunt n'a rien laissé et que personne ne lui devait l'entretien, le Trésor public paie son enterrement ; à défaut, c'est une obligation collective pour les musulmans de l'endroit.",
    qualification: {
      hukm: "fard",
      nature: "autre",
      effet_si_omis: "Si personne ne s'en charge, tous ceux qui pouvaient le faire ont manqué à leur devoir ; si quelques-uns s'en chargent, les autres en sont quittes (fiche 01)."
    },
    explication: "Quelqu'un meurt sans argent et sans famille. Personne ne peut dire : « ce n'est pas mon affaire. » Le premier à payer est le بَيْتُ الْمَالِ (baytou l-mâl), le Trésor public. Il n'existe pas, ou l'on ne peut rien en obtenir ? Alors le devoir revient aux musulmans. C'est une obligation collective : dès que quelques-uns paient, les autres en sont déchargés. ʿUlaysh précise qui : ceux de l'endroit où la personne est morte. Al-Kharashī ajoute que l'on regarde d'abord s'il existe un fonds prévu pour cela.",
    aqwal: [
      { auteur: "Ibn Shās (par al-Kharashī)", avis: "On paie avec le Trésor public ; s'il n'y en a pas, tous les musulmans en ont la charge.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "De même, si le défunt n'a ni parent ni enfant, ou s'ils sont pauvres.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَإِلَّا فَعَلَى الْمُسْلِمِينَ فَرْضُ كِفَايَةٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "« Pauvre » veut dire ici : sans argent, et sans personne qui lui devait l'entretien (al-ʿAdawī).",
      "Si l'on n'a pas assez de tissu pour tout couvrir, on commence par l'intimité, jusqu'aux genoux, puis on remonte vers la poitrine (al-Lakhmī, par al-ʿAdawī)."
    ],
    divergences: [
      "Concordance — al-Dardīr, al-Kharashī, al-Mawwāq, ʿUlaysh et at-Tawḍīḥ donnent la même règle."
    ],
    exemple: "Un vieil homme meurt dans un foyer. On ne lui connaît aucune famille. L'imam en parle le vendredi. En une heure, les fidèles réunissent de quoi l'enterrer dignement, et vingt personnes suivent son convoi.",
    erreurs_frequentes: [
      "Laisser traîner l'enterrement parce que « ce n'est à personne de payer ».",
      "Croire que chacun doit payer, même quand la somme est déjà réunie."
    ],
    termes: [
      { ar: "بَيْتُ الْمَالِ", translit: "baytou l-mâl", def: "Le trésor public de la communauté musulmane." },
      { ar: "فَرْضُ الْكِفَايَةِ", translit: "fardou l-kifâya", def: "Obligation collective : quand une partie des musulmans l'accomplit, les autres en sont déchargés." },
      { ar: "فَقِير", translit: "faqîr", def: "Pauvre : ici, celui qui n'a rien laissé et à qui personne ne devait l'entretien." }
    ],
    quiz: [
      { q: "Un défunt n'a ni argent ni famille. Qui paie d'abord ?", choix: ["Le fossoyeur", "Son ancien patron", "Le Trésor public", "Personne"], bonne: 2, explication: "« وَالْفَقِيرُ مِنْ بَيْتِ الْمَالِ »." },
      { q: "Et s'il n'y a pas de Trésor public ?", choix: ["On n'enterre pas", "Les musulmans, ensemble", "Seulement l'imam", "On attend un héritier"], bonne: 1, explication: "« وَإِلَّا فَعَلَى الْمُسْلِمِينَ »." },
      { q: "Mise en situation : à la mosquée, la somme pour enterrer le vieil homme est déjà réunie. Êtes-vous encore obligé de donner ?", choix: ["Oui, chacun doit la somme entière", "Oui, sinon l'enterrement est nul", "Non, car il était pauvre", "Non, d'autres s'en sont chargés"], bonne: 3, explication: "C'est une obligation collective : « فَرْضُ كِفَايَةٍ » (al-Dardīr)." },
      { q: "Selon ʿUlaysh, quels musulmans sont concernés ?", choix: ["Ceux de son pays ou de sa ville", "Ceux du monde entier", "Seulement ses amis", "Seulement les riches"], bonne: 0, explication: "« الَّذِينَ فِي بَلَدِهِ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "218" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 414 (Shamela 21604, page 413) ; témoins : al-Kharashī et al-ʿAdawī (91/474–475) ; al-Mawwāq (21611/761) ; ʿUlaysh (21614/479) ; at-Tawḍīḥ (14442/639)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-30",
    kitab: "sal", bab: "01", fasl: "21", ordre: 30,
    titre: "Recommandé au mourant : avoir bonne opinion de Dieu",
    titre_ar: "وَنُدِبَ تَحْسِينُ ظَنِّهِ بِاَللَّهِ تَعَالَى",
    objectif: "Savoir quel état d'esprit garder à l'approche de la mort.",
    matn: "وَنُدِبَ تَحْسِينُ ظَنِّهِ بِاَللَّهِ تَعَالَى",
    regle_pratique: "Quand on sent la mort approcher, il est recommandé d'avoir bonne opinion d'Allah : espérer Sa miséricorde et Son pardon plus que l'on ne craint Sa punition.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Les proches aident le malade en lui rappelant la miséricorde d'Allah (ʿUlaysh)."
    },
    explication: "Toute la vie, le croyant avance avec deux sentiments : la crainte, qui pousse à bien agir, et l'espoir, رَجَاء (rajâ'). Quand la fin approche, dit ʿIyāḍ, l'espoir doit l'emporter. Pourquoi ? La crainte servait à faire agir. Or le temps d'agir est passé. Il reste à se confier à Celui que l'on va rencontrer. Al-Ḥaṭṭāb cite la parole d'Allah : « Je suis auprès de l'opinion que Mon serviteur a de Moi. » Et celle du Prophète ﷺ, trois jours avant sa mort : « Que nul d'entre vous ne meure sans avoir bonne opinion d'Allah. » Al-Ḥaṭṭāb ajoute : n'attendons pas ce jour-là, car nul ne sait quel souffle sera le dernier.",
    aqwal: [
      { auteur: "ʿIyāḍ (par al-Mawwāq, al-Kharashī)", avis: "Tant que l'on peut agir, mieux vaut que la crainte domine ; quand la fin est proche, que ce soit l'espoir.", statut: "non_precise" },
      { auteur: "Ibn al-ʿArabī, dans al-Futūḥāt (par al-Ḥaṭṭāb)", avis: "Aie toujours bonne opinion de ton Seigneur ; laisse ceux qui disent de craindre d'abord et d'espérer à la fin.", statut: "qawl" },
      { auteur: "Avis rapporté sans attribution (par al-Dasūqī, ʿUlaysh)", avis: "En bonne santé, crainte et espoir s'équilibrent, comme les deux ailes d'un oiseau.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « بِأَنْ يَرْجُوَ رَحْمَتَهُ وَسَعَةَ عَفْوِهِ زِيَادَةً عَلَى حَالَةِ الصِّحَّةِ » (al-Dardīr). Pour celui qui est en bonne santé, al-Dasūqī et ʿUlaysh retiennent que la crainte domine.",
    tarjih_hattab: "Pour lui, on doit garder bonne opinion d'Allah en tout temps, et plus encore dans la maladie et à la mort.",
    tanbihat: [
      "La crainte ne doit jamais mener au désespoir : elle devient alors blâmable (al-ʿAdawī).",
      "Ceux qui entourent le malade lui parlent de la miséricorde d'Allah : Il l'a faite de cent parts, en a envoyé une seule sur terre, et garde les autres pour l'au-delà (ʿUlaysh)."
    ],
    divergences: [
      "Pour le mourant, tous sont d'accord. Pour celui qui est en bonne santé, trois avis : la crainte domine, l'espoir domine, ou les deux s'équilibrent."
    ],
    exemple: "Le grand-père de Sami est très malade. Il pense à ses erreurs et s'inquiète. Sami ne lui fait pas la leçon. Il lui prend la main et lui parle des cent parts de miséricorde. Son grand-père sourit et répète : « Allah pardonne. »",
    erreurs_frequentes: [
      "Rappeler ses fautes à quelqu'un qui va mourir.",
      "Confondre l'espoir avec l'insouciance quand on a encore toute la vie pour agir."
    ],
    termes: [
      { ar: "رَجَاء", translit: "rajâ'", def: "Espoir : compter sur la miséricorde et le pardon d'Allah." },
      { ar: "خَوْف", translit: "khawf", def: "Crainte : ici, celle de la punition d'Allah, qui pousse à bien agir." },
      { ar: "مُحْتَضَر", translit: "mouhtadar", def: "Mourant : celui chez qui les signes de la mort sont apparus." }
    ],
    quiz: [
      { q: "Quel sentiment doit dominer à l'approche de la mort ?", choix: ["La peur", "La colère", "L'indifférence", "L'espoir en la miséricorde d'Allah"], bonne: 3, explication: "« اُسْتُحِبَّ غَلَبَةُ الرَّجَاءِ » (ʿIyāḍ, par al-Mawwāq)." },
      { q: "Pourquoi la crainte dominait-elle avant ?", choix: ["Elle rend triste", "Elle pousse à agir", "Elle éloigne la mort", "Elle remplace la prière"], bonne: 1, explication: "« لِيَحْمِلَهُ عَلَى كَثِيرِ الْعَمَلِ » (al-Dardīr)." },
      { q: "Mise en situation : le grand-père de Sami, mourant, s'angoisse pour ses fautes. Que fait Sami ?", choix: ["Il lui parle de la miséricorde d'Allah", "Il lui fait la liste de ses fautes", "Il change de pièce", "Il lui dit qu'il est trop tard"], bonne: 0, explication: "« أَنْ يَذْكُرَ لَهُ مَا يُقَوِّي رَجَاءَهُ » (ʿUlaysh)." },
      { q: "Faut-il attendre la fin de sa vie pour avoir bonne opinion d'Allah, selon al-Ḥaṭṭāb ?", choix: ["Oui, c'est interdit avant", "Oui, à partir de soixante ans", "Non, il la faut toujours", "Non, sauf en voyage"], bonne: 2, explication: "« أَنْ يَكُونَ دَائِمًا حَسَنَ الظَّنِّ بِاَللَّهِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "218-219" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 414 (Shamela 21604, page 413) ; témoins : al-Kharashī et al-ʿAdawī (91/475) ; al-Mawwāq (21611/761–762) ; ʿUlaysh (21614/479)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-31",
    kitab: "sal", bab: "01", fasl: "21", ordre: 31,
    titre: "Le tourner vers la qibla quand son regard se fige, sur le côté droit, sinon sur le dos",
    titre_ar: "وَتَقْبِيلُهُ عِنْدَ إحْدَادِهِ عَلَى أَيْمَنَ ثُمَّ ظَهْرٍ",
    objectif: "Savoir comment installer une personne qui est en train de mourir.",
    matn: "وَتَقْبِيلُهُ عِنْدَ إحْدَادِهِ عَلَى أَيْمَنَ ثُمَّ ظَهْرٍ",
    regle_pratique: "Quand le regard du mourant se fige vers le haut, il est recommandé de le tourner vers la qibla, couché sur le côté droit ; si ce n'est pas possible, sur le dos, les pieds vers la qibla.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Si on ne peut pas le déplacer, on le laisse comme il est ; aucune obligation n'est manquée."
    },
    explication: "Le malade respire encore, mais ses yeux se fixent vers le haut : Khalīl appelle cela إِحْدَاد (ihdâd). C'est le moment de le tourner doucement vers la قِبْلَة (qibla). Pas avant : cela l'effraierait. On le met sur le côté droit, comme celui qui prie couché, et comme il sera dans sa tombe. Sinon, sur le dos, les pieds vers la qibla. Et le côté gauche ? Khalīl n'en parle pas. Pour les uns, il vient après le droit ; pour d'autres, après le dos. Mālik a dit aussi que ce geste n'était pas une pratique ancienne. Ibn Ḥabīb l'explique : il ne voulait pas que l'on en fasse une règle établie.",
    aqwal: [
      { auteur: "Mālik, dans al-Wāḍiḥa (par al-Mawwāq)", avis: "Je n'aime pas que l'on y renonce, si on peut le faire.", statut: "non_precise" },
      { auteur: "Mālik, d'après Ibn al-Qāsim (par at-Tawḍīḥ)", avis: "C'est déconseillé : ce n'est pas une pratique ancienne.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq, at-Tawḍīḥ)", avis: "On ne le tourne que lorsque son regard se fige.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Côté droit, sinon sur le dos, les pieds vers la qibla : c'est l'avis de la plupart.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَنُدِبَ لِحَاضِرِهِ … عِنْدَ إحْدَادِهِ أَيْ شُخُوصِ بَصَرِهِ لِلسَّمَاءِ عَلَى شِقٍّ أَيْمَنَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb s'étonne : pour la prière du malade, Khalīl met le côté gauche avant le dos ; ici, il ne le cite pas. Al-Kharashī y voit un bon présage : on ne nomme que la droite.",
      "Pour le lavage, c'est autre chose : on le couche d'abord sur le côté gauche, afin de laver le droit en premier (al-Jawāhir, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Recommandé (Khalīl ; « le plus juste » d'après Ibn al-Ḥājib) ou déconseillé (une version de Mālik).",
      "Le côté gauche : après le droit (ʿUlaysh), ou après le dos (al-Dasūqī, d'après Ibn al-Qāsim)."
    ],
    exemple: "À l'hôpital, le regard de la mère d'Anissa se fige. L'infirmière explique que les appareils empêchent de la tourner sur le côté. On oriente seulement le lit, les pieds vers la qibla. C'est suffisant.",
    erreurs_frequentes: [
      "Déplacer un malade encore conscient et l'effrayer.",
      "Forcer un mouvement qui le ferait souffrir."
    ],
    termes: [
      { ar: "إِحْدَاد", translit: "ihdâd", def: "Fixité du regard : ici, le moment où les yeux du mourant se figent vers le haut." },
      { ar: "قِبْلَة", translit: "qibla", def: "Direction de la prière (vers la Kaʿba)." },
      { ar: "مُحْتَضَر", translit: "mouhtadar", def: "Mourant : celui chez qui les signes de la mort sont apparus." }
    ],
    quiz: [
      { q: "Quand tourne-t-on le mourant vers la qibla ?", choix: ["Quand son regard se fige", "Dès qu'il tombe malade", "Trois jours avant", "Seulement après l'enterrement"], bonne: 0, explication: "« عِنْدَ إحْدَادِهِ »." },
      { q: "Sur quel côté le couche-t-on d'abord ?", choix: ["Le gauche", "Le ventre", "Le droit", "Peu importe"], bonne: 2, explication: "« عَلَى أَيْمَنَ ثُمَّ ظَهْرٍ »." },
      { q: "Mise en situation : on ne peut pas mettre la mère d'Anissa sur le côté. Que fait-on ?", choix: ["On débranche les appareils", "Sur le dos, les pieds vers la qibla", "On renonce à toute prière plus tard", "On la met debout"], bonne: 1, explication: "« فَعَلَى ظَهْرٍ وَرِجْلَاهُ لِلْقِبْلَةِ » (al-Dardīr)." },
      { q: "Pourquoi ne pas le faire trop tôt ?", choix: ["Pour ne pas fatiguer l'imam", "Parce que la qibla change", "Parce que c'est réservé aux hommes", "Pour ne pas l'effrayer"], bonne: 3, explication: "« أَيْ لَا قَبْلَهُ لِئَلَّا يُفْزِعَهُ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "219" },
    alertes: [
      "Texte : al-Dardīr (21604/413) porte « تَقْلِيبُهُ » ; lu « تَقْبِيلُهُ », le tourner vers la qibla, d'après Mawāhib, al-Kharashī et ʿUlaysh (n° 1391).",
      "Texte : al-Mawwāq (21611/762) porte « عِنْدَ إحْدَادٍ نَظِيرِهِ » ; lu « إحْدَادِ نَظَرِهِ », d'après at-Tawḍīḥ (n° 1392).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 414 (Shamela 21604, page 413) ; témoins : al-Kharashī et al-ʿAdawī (91/475) ; al-Mawwāq (21611/762) ; ʿUlaysh (21614/480) ; at-Tawḍīḥ (14442/620–621)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-32",
    kitab: "sal", bab: "01", fasl: "21", ordre: 32,
    titre: "Éloigner de lui la femme qui a ses règles et celui qui est en état de grande impureté",
    titre_ar: "وَتَجَنُّبُ حَائِضٍ وَجُنُبٍ لَهُ",
    objectif: "Savoir qui et quoi garder près d'une personne qui meurt.",
    matn: "وَتَجَنُّبُ حَائِضٍ وَجُنُبٍ لَهُ",
    regle_pratique: "Il est recommandé que la femme qui a ses règles ou ses lochies, et la personne en état de grande impureté, ne restent pas dans la pièce du mourant, et que l'endroit soit propre et sente bon.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Leur présence n'est pas une faute grave : Mālik ne voyait pas de mal à ce qu'ils lui ferment les yeux (al-Ḥaṭṭāb)."
    },
    explication: "Pourquoi cette recommandation ? À cause des anges, qui viennent près du mourant à ce moment-là. Al-Māzirī rappelle qu'ils n'entrent pas là où se trouve une personne en état de grande impureté, جُنُب (jounoub), ou une femme qui a ses règles, حَائِض (hâ'id). Cela ne dit rien de la valeur de ces personnes : c'est une affaire de pureté rituelle. Le jounoub peut d'ailleurs simplement se laver et revenir. On éloigne aussi le chien, la statue et ce qui sert au divertissement. On apporte un parfum. On garde près de lui les plus doux et les plus pieux des siens. Et l'on invoque beaucoup, car les anges disent « âmîn ».",
    aqwal: [
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb, al-Mawwāq)", avis: "Il est préférable que la femme qui a ses règles et la personne non musulmane ne soient pas présentes, et que rien d'impur ne soit près de lui.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "On récite le Coran près de lui, on met du parfum, et l'on éloigne la femme qui a ses règles et le jounoub.", statut: "non_precise" },
      { auteur: "Mālik (par al-Ḥaṭṭāb, al-Mawwāq)", avis: "Pas de mal à ce que la femme qui a ses règles et le jounoub lui ferment les yeux.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَنُدِبَ تَجَنُّبُ حَائِضٍ وَنُفَسَاءَ وَجُنُبٍ لَهُ لِأَجْلِ الْمَلَائِكَةِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "« Éloigner » veut dire : ne pas être dans la même pièce que lui (al-Dasūqī, al-ʿAdawī).",
      "On écarte aussi un enfant qui s'agite et n'écoute pas (al-Madkhal, par al-Ḥaṭṭāb).",
      "Qui pleure à haute voix va plus loin, pour que le mourant ne l'entende pas (al-Madkhal). On n'éloigne pas celui qui pleure sans bruit (al-ʿAdawī).",
      "Khalīl, dans at-Tawḍīḥ, ne retient pas l'idée de réciter le Coran à ce moment-là : Mālik ne connaissait pas cette pratique chez les anciens."
    ],
    divergences: [
      "Réciter le Coran près du mourant : recommandé (Ibn Ḥabīb, al-Lakhmī) ; déconseillé (Mālik, d'après Ashhab), avis que Khalīl préfère dans at-Tawḍīḥ."
    ],
    exemple: "Warda veille son père mourant. Elle a ses règles. Elle l'embrasse, puis s'assied dans la pièce voisine, porte ouverte, et invoque pour lui. Son frère reste au chevet. Un peu d'eau de rose parfume la chambre.",
    erreurs_frequentes: [
      "Traiter une femme qui a ses règles comme si elle était fautive.",
      "Laisser crier et s'agiter autour du mourant."
    ],
    termes: [
      { ar: "حَائِض", translit: "hâ'id", def: "Femme en période de règles." },
      { ar: "جُنُب", translit: "jounoub", def: "Personne en état de janâba, qui doit faire le ghousl." },
      { ar: "نُفَسَاء", translit: "noufasâ'", def: "Femme en période de lochies, après l'accouchement." }
    ],
    quiz: [
      { q: "Pourquoi cette recommandation ?", choix: ["À cause de la contagion", "À cause des anges présents", "À cause du bruit", "À cause de l'héritage"], bonne: 1, explication: "« لِأَجْلِ الْمَلَائِكَةِ » (al-Dardīr)." },
      { q: "Que veut dire « éloigner » ici ?", choix: ["Ne pas être dans la même pièce", "Quitter la ville", "Ne plus lui parler de la semaine", "Rester à deux mètres"], bonne: 0, explication: "« أَنْ لَا يَكُونُوا فِي الْبَيْتِ الَّذِي هُوَ فِيهِ » (al-Dasūqī)." },
      { q: "Mise en situation : le père de Warda vient de mourir, et elle est seule avec lui, avec ses règles. Peut-elle lui fermer les yeux ?", choix: ["Non, c'est interdit", "Non, elle attend la nuit", "Oui, mais elle refait ses ablutions avant", "Oui, sans aucun mal"], bonne: 3, explication: "« لَا بَأْسَ أَنْ تُغْمِضَهُ الْحَائِضُ وَالْجُنُبُ » (Mālik, par al-Ḥaṭṭāb)." },
      { q: "Que fait-on beaucoup, au chevet du mourant ?", choix: ["On parle d'argent", "On mange", "On invoque pour lui", "On se dispute sur le linceul"], bonne: 2, explication: "« وَكَثْرَةُ الدُّعَاءِ لَهُ وَلِلْحَاضِرِينَ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "219" },
    alertes: [
      "Texte : al-Dasūqī (21604/413) porte « لِدَفْعِ الْتِفَاتَاتٍ » ; lu « الْفَتَّانَاتِ », les tentateurs, d'après la même page plus loin et ʿUlaysh (n° 1393).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 414 (Shamela 21604, page 413) ; témoins : al-Kharashī et al-ʿAdawī (91/475–476) ; al-Mawwāq (21611/762) ; ʿUlaysh (21614/480) ; at-Tawḍīḥ (14442/620–622)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-33",
    kitab: "sal", bab: "01", fasl: "21", ordre: 33,
    titre: "Dire près de lui l'attestation de foi",
    titre_ar: "وَتَلْقِينُهُ الشَّهَادَةَ",
    objectif: "Savoir aider un mourant à finir sur l'attestation de foi.",
    matn: "وَتَلْقِينُهُ الشَّهَادَةَ",
    regle_pratique: "Il est recommandé de dire doucement près du mourant : « Il n'y a de dieu qu'Allah, et Mouḥammad est le messager d'Allah », sans lui ordonner de le répéter ; s'il le dit, on se tait, sauf s'il parle ensuite d'autre chose.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "S'il ne répond pas, on ne s'inquiète pas et l'on n'insiste pas (al-Ḥaṭṭāb)."
    },
    explication: "Ce geste s'appelle تَلْقِين (talqîn) : dire une parole pour que l'autre la reprenne. Le but est que l'attestation de foi, شَهَادَة (chahâda), soit sa dernière parole. Comment faire ? Une seule personne parle, d'une voix calme. Elle ne dit pas « Répète ! », elle dit la phrase, tout simplement. Un silence, puis elle recommence. S'il la dit, c'est fini : on ne le fatigue plus. S'il ajoute « j'ai soif », on la redit plus tard. Et s'il ne répond pas ? Il voit peut-être ce que nous ne voyons pas. Al-Qarāfī rassure : celui qui perd la parole ou la conscience meurt avec la foi qu'il avait.",
    aqwal: [
      { auteur: "Ibn al-Fākihānī (par al-Ḥaṭṭāb)", avis: "Ce qui est voulu, ce sont les deux attestations ensemble.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "On le lui redit, une fois après l'autre.", statut: "non_precise" },
      { auteur: "Al-Madkhal (par al-Ḥaṭṭāb)", avis: "Si l'on est plusieurs, chacun à son tour, jamais tous ensemble : cela le gênerait.", statut: "non_precise" },
      { auteur: "Al-Qarāfī (par al-Ḥaṭṭāb)", avis: "Celui qui ne peut plus parler ni penser meurt croyant, s'il l'était.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَيُقَالُ بِحَضْرَتِهِ أَشْهَدُ أَنْ لَا إلَهَ إلَّا اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ وَلَا يُقَالُ لَهُ قُلْ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Pourquoi ne pas dire « Répète » ? Il pourrait dire « non » à tout autre chose, et l'on se tromperait sur lui (al-Dasūqī).",
      "Il vaut mieux que ce ne soit pas un héritier ; sinon, le plus proche (Zarrūq, par al-Ḥaṭṭāb), ou un fils (ʿUlaysh).",
      "Après l'enterrement : al-Ḥaṭṭāb rapporte que plusieurs savants aiment que l'on rappelle encore l'attestation au défunt, à voix basse, une fois les gens partis ; al-Madkhal appelle innovation de le faire en criant devant tout le monde. ʿIzz ad-Dīn n'en était pas partisan."
    ],
    divergences: [
      "Pour un enfant aussi ? Oui (ar-Risāla ; « rājiḥ » selon al-Dasūqī, « muʿtamad » selon al-ʿAdawī) ; non, dit an-Nawawī, suivi par al-Kharashī."
    ],
    exemple: "Au chevet de sa grand-mère, Ilyas dit tout bas : « Lâ ilâha illa Llâh, Mouḥammadoun rasoûlou Llâh. » Un moment plus tard, elle remue les lèvres et le dit. Ilyas se tait. Sa tante veut recommencer ; il lui fait signe que c'est bien ainsi.",
    erreurs_frequentes: [
      "Répéter sans arrêt, à plusieurs, autour du mourant.",
      "Croire qu'il a perdu la foi parce qu'il n'a pas répondu."
    ],
    termes: [
      { ar: "تَلْقِين", translit: "talqîn", def: "Dire l'attestation de foi près du mourant pour qu'il la reprenne." },
      { ar: "شَهَادَة", translit: "chahâda", def: "Attestation de foi : il n'y a de dieu qu'Allah, et Mouḥammad est Son messager." },
      { ar: "مُحْتَضَر", translit: "mouhtadar", def: "Mourant : celui chez qui les signes de la mort sont apparus." }
    ],
    quiz: [
      { q: "Comment dit-on l'attestation près du mourant ?", choix: ["On la dit doucement, sans rien lui ordonner", "On lui crie : « Répète ! »", "On l'écrit sur un papier", "On la chante à plusieurs"], bonne: 0, explication: "« وَلَا يُقَالُ لَهُ قُلْ » (al-Dardīr)." },
      { q: "Mise en situation : la grand-mère d'Ilyas vient de dire l'attestation. Que fait-il ?", choix: ["Il la fait répéter dix fois", "Il appelle toute la famille pour l'entendre", "Il lui pose des questions", "Il se tait"], bonne: 3, explication: "« لِأَنَّ الْمَقْصُودَ أَنْ يَكُونَ آخِرَ كَلَامِهِ » (at-Tawḍīḥ, par al-Ḥaṭṭāb)." },
      { q: "Et si, ensuite, elle demande de l'eau ?", choix: ["On ne lui donne rien", "C'est trop tard", "On redira l'attestation, doucement", "On lui reproche d'avoir parlé"], bonne: 2, explication: "« وَإِذَا قَالَهَا مَرَّةً ثُمَّ تَكَلَّمَ أُعِيدَ تَلْقِينُهُ » (at-Tawḍīḥ, par al-Ḥaṭṭāb)." },
      { q: "Un croyant perd conscience et meurt sans avoir rien dit. Que dit al-Qarāfī ?", choix: ["On ne prie pas sur lui", "Il est mort croyant", "Il a perdu la foi", "On ne peut rien en dire"], bonne: 1, explication: "« مَاتَ مُؤْمِنًا » (al-Qarāfī, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "219-220" },
    alertes: [
      "Texte : al-Kharashī (91/476) porte « وَيَنْبَغِي أَنْ لَا يُلَقِّنَهُ غَيْرُ وَارِثِهِ », sens renversé ; lu sans « لَا », d'après Zarrūq chez al-Ḥaṭṭāb (n° 1394).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 414 (Shamela 21604, page 413) ; témoins : al-Kharashī et al-ʿAdawī (91/476) ; al-Mawwāq (21611/762–763) ; ʿUlaysh (21614/480) ; at-Tawḍīḥ (14442/621)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-21-34",
    kitab: "sal", bab: "01", fasl: "21", ordre: 34,
    titre: "Lui fermer les yeux",
    titre_ar: "وَتَغْمِيضُهُ",
    objectif: "Savoir quand et comment fermer les yeux d'un défunt.",
    matn: "وَتَغْمِيضُهُ",
    regle_pratique: "Dès que l'on est sûr que la personne est morte, et pas avant, il est recommandé de lui fermer doucement les yeux.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Le faire avant la mort est déconseillé : cela pourrait l'effrayer (al-Dasūqī)."
    },
    explication: "C'est le premier geste après la mort. Le Prophète ﷺ entra chez Aboû Salama, dont le regard était resté fixe, et il lui ferma les yeux. On le fait pour lui garder un beau visage. Mais il faut être certain qu'il est mort. Al-Ḥaṭṭāb rapporte quatre signes : le souffle s'est arrêté, le regard s'est figé, les lèvres se sont écartées et ne se rejoignent plus, les pieds sont retombés. On peut dire en même temps : « Au nom d'Allah, et selon la religion du messager d'Allah. Ô Allah, facilite-lui son affaire, adoucis-lui sa mort, rends-le heureux de Te rencontrer, et fais que ce vers quoi il part soit meilleur que ce qu'il a quitté. »",
    aqwal: [
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb, al-Mawwāq)", avis: "On lui ferme les yeux quand il est mort, et l'on invoque pour lui.", statut: "non_precise" },
      { auteur: "Avis rapporté sans attribution (par Ibn Yūnus, cité par al-Mawwāq)", avis: "Fermer les yeux est une sunna.", statut: "qawl" },
      { auteur: "Mālik (par al-Mawwāq)", avis: "La femme qui a ses règles et le jounoub peuvent le faire.", statut: "non_precise" },
      { auteur: "Yūsuf ibn ʿUmar (par al-Ḥaṭṭāb)", avis: "On ne le fait qu'une fois les quatre signes réunis.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « إذَا قَضَى أَيْ تَحَقَّقَ خُرُوجُ رُوحِهِ شَرْطٌ فِي الْأَمْرَيْنِ قَبْلَهُ » (al-Dardīr).",
    tarjih_hattab: "Bahrām tirait des mots de l'invocation que l'on ferme les yeux avant la mort ; al-Ḥaṭṭāb le contredit : c'est après, et « adoucis-lui sa mort » parle de ce qui vient ensuite.",
    tanbihat: [
      "Celui qui s'en charge est le plus doux de ses proches (al-ʿAdawī).",
      "Les yeux restent ouverts : al-Ḥaṭṭāb rapporte de Sufyān ath-Thawrī que deux personnes tirent légèrement, l'une par le bras, l'autre par les gros orteils, et que les yeux se ferment."
    ],
    divergences: [
      "Recommandé (Khalīl, al-Dardīr) ou sunna (avis cité par Ibn Yūnus).",
      "Avant ou après la mort ? Après (al-Ḥaṭṭāb, al-Dardīr, at-Tawḍīḥ) ; Bahrām avait compris autrement un passage d'Ibn Abī Zayd."
    ],
    exemple: "Le médecin confirme le décès. Hugo, converti depuis peu, s'approche de son ami et lui ferme les yeux du bout des doigts. Il ne connaît pas l'invocation en arabe. Il dit en français : « Ô Allah, facilite-lui ce qui l'attend. »",
    erreurs_frequentes: [
      "Fermer les yeux d'une personne qui respire encore.",
      "Laisser les yeux ouverts en pensant que cela n'a pas d'importance."
    ],
    termes: [
      { ar: "تَغْمِيض", translit: "taghmîd", def: "Le fait de fermer les yeux du défunt." },
      { ar: "إِحْدَاد", translit: "ihdâd", def: "Fixité du regard : ici, le moment où les yeux du mourant se figent vers le haut." }
    ],
    quiz: [
      { q: "Quand ferme-t-on les yeux ?", choix: ["Dès que la personne s'endort", "Une heure avant", "Quand la mort est certaine", "Après l'enterrement"], bonne: 2, explication: "« إذَا قَضَى » (Khalīl) ; « تَحَقَّقَ خُرُوجُ رُوحِهِ » (al-Dardīr)." },
      { q: "Pourquoi ce geste ?", choix: ["Pour lui garder un beau visage", "Pour qu'il ne voie rien", "Pour cacher ses larmes", "Pour éloigner les visiteurs"], bonne: 0, explication: "« لِمَا فِي فَتْحِ عَيْنَيْهِ مِنْ قُبْحِ الْمَنْظَرِ » (al-Dardīr)." },
      { q: "Lequel de ces signes de la mort al-Ḥaṭṭāb rapporte-t-il ?", choix: ["Des mains froides", "L'arrêt du souffle", "Un visage pâle", "Un sommeil profond"], bonne: 1, explication: "« إذَا انْقَطَعَ نَفَسُهُ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : l'ami de Hugo respire encore, très faiblement, les yeux ouverts. Un voisin veut les lui fermer. Que lui dites-vous ?", choix: ["Oui, c'est plus paisible", "Oui, si l'on fait vite", "Non, c'est toujours interdit", "Pas encore : il est vivant"], bonne: 3, explication: "« فَيُكْرَهُ فِعْلُ شَيْءٍ مِنْهُمَا قَبْلَ خُرُوجِ رُوحِهِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "220-221" },
    alertes: [
      "Texte : at-Tawḍīḥ (14442/622) porte « وعلى وفاة رسول الله » ; lu « وَعَلَى مِلَّةِ رَسُولِ اللَّهِ », la religion, d'après al-Ḥaṭṭāb (n° 1395).",
      "Texte : Mawāhib (569/771) porte « وَانْحَدَرَ بَصَرُهُ » ; compris « إحْدَادُ بَصَرِهِ », le regard figé, d'après al-Kharashī (n° 1396).",
      "Les quatre signes viennent du texte ; aujourd'hui, c'est un médecin qui constate le décès.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 414 (Shamela 21604, page 413) ; témoins : al-Kharashī et al-ʿAdawī (91/476) ; al-Mawwāq (21611/763–764) ; ʿUlaysh (21614/481) ; at-Tawḍīḥ (14442/621–622)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-239 */
]);
