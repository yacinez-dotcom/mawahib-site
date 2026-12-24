/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 48 — v48.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl sal-01-21 (les funérailles).
   v48.0 : unité 238 — sal-01-21-24 à -27, le salut, le retardataire, le linceul et les dettes (Mawāhib, t. 2, p. 217–218 ;
           al-Dardīr / al-Dasūqī, t. 1, p. 413–414) (2026-12-24) ; nouvelle partie : sal-01-p47.js est figé à ≈ 177 Ko ;
           n° 1384 à 1389 ; témoins : al-Kharashī et al-ʿAdawī (91/472–474), al-Mawwāq (21611/758–760),
           ʿUlaysh (21614/476–478), at-Tawḍīḥ (14442/637, 654–655). */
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
  }
  /* FIN-UNITE-238 */
]);
