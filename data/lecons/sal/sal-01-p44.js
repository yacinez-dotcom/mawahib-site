/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 44 — v44.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : fin du faṣl sal-01-17 (la prière de la peur) et début du faṣl sal-01-18 (la prière des deux fêtes).
   v44.0 : unité 215 — sal-01-17-12 à -13 et synthèse sal-01-17-syn, fin du faṣl de la prière de la peur (Mawāhib, t. 2, p. 188–189 ;
           al-Dardīr / al-Dasūqī, t. 1, p. 394–396) (2026-12-24) ; nouvelle partie : sal-01-p43.js est figé à ≈ 179 Ko ; n° 1303, 1304 ;
           témoins : al-Kharashī et al-ʿAdawī (91/450–451), al-Mawwāq (21611/713–715), ʿUlaysh (21614/446–447),
           al-Dhakhīra (1717/819–824).
   v44.1 : unité 217 — sal-01-18-01 à -06b, la prière des deux fêtes : statut, personnes concernées, heure, takbīr (Mawāhib, t. 2,
           p. 189–192 ; al-Dardīr / al-Dasūqī, t. 1, p. 396–397) (2026-12-24) ; n° 1307 à 1309 ; témoins : al-Kharashī et al-ʿAdawī
           (91/452–454), al-Mawwāq (21611/716–719), ʿUlaysh (21614/447–450), at-Tawḍīḥ (14442/579). */
App.data.ajouterFiches([
  /* Unité 215 — sal-01-17-12 à -13 et synthèse : la fin du danger, l'oubli de l'imam, une rakʿa par groupe */
  {
    id: "sal-01-17-12",
    kitab: "sal", bab: "01", fasl: "17", ordre: 12,
    titre: "Si le danger cesse pendant la prière, on l'achève normalement",
    titre_ar: "وَإِنْ أَمِنُوا بِهَا أُتِمَّتْ صَلَاةَ أَمْنٍ",
    objectif: "Savoir comment finir la prière quand le danger disparaît avant la fin.",
    matn: "وَإِنْ أَمِنُوا بِهَا أُتِمَّتْ صَلَاةَ أَمْنٍ",
    regle_pratique: "Si le danger cesse pendant la prière, on ne la recommence pas : on la termine normalement ; celui qui priait seul finit seul, et ceux qui priaient en deux groupes se retrouvent derrière l'imam.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Celui qui a de l'avance attend l'imam ; s'il finit avant lui, exprès ou par ignorance, sa prière est nulle (al-Dasūqī, d'après al-ʿAdawī)."
    },
    explication: "La facilité s'arrête avec la peur. Dans la mêlée, c'est simple : « يُتِمُّ كُلُّ إنْسَانٍ صَلَاتَهُ » (al-Ḥaṭṭāb), chacun finit la sienne, mais normalement. Avec deux groupes, tout dépend du moment. Le premier groupe est encore avec l'imam : il reste, et le second les rejoint. Le premier vient de quitter l'imam : ceux qui n'ont encore rien fait seuls reviennent aussitôt derrière lui. Ceux qui ont déjà fait une rakʿa seuls attendent que l'imam l'ait faite, puis le suivent. Ceux qui ont fini et salué n'ont rien à refaire.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, dernier avis (par al-Ḥaṭṭāb)", avis: "Le second groupe peut rejoindre l'imam. Ibn Rushd juge cet avis juste (par al-Mawwāq).", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim, premier avis (par al-Ḥaṭṭāb)", avis: "Le second groupe prie avec un autre imam, car le premier avait commencé une prière de la peur.", statut: "qawl" }
    ],
    muatamad: "Confirmé : ils finissent ensemble, « وَدَخَلَتْ الثَّانِيَةُ مَعَهُ » (al-Dardīr).",
    tarjih_hattab: "Il préfère appliquer la phrase de Khalīl aux deux formes de la prière de la peur : « وَهُوَ الْأَحْسَنُ ».",
    tanbihat: [
      "Al-Ḥaṭṭāb, d'après al-Fākihānī : dans le cas inverse, si une grande peur survient pendant une prière normale, on l'interrompt pour revenir à la prière de la peur.",
      "Al-Ḥaṭṭāb invite à comparer avec la jonction des prières du soir pour la pluie : si la pluie cesse après le début, on continue pourtant la jonction."
    ],
    divergences: [
      "Point à comparer — le danger qui survient en pleine prière. Al-Fākihānī (par al-Ḥaṭṭāb) : on interrompt. Selon l'avis répandu que donne al-Dasūqī, chacun continue s'il est impossible de former deux groupes (fiche 09)."
    ],
    exemple: "Au ʿasr, le premier groupe a quitté l'imam après deux rakʿa. Bilal en est à sa troisième, seul, quand on annonce que les assaillants sont partis. Il finit cette rakʿa et attend. L'imam fait sa troisième rakʿa avec les autres ; Bilal fait alors la quatrième derrière lui et salue avec lui.",
    erreurs_frequentes: [
      "Recommencer la prière parce que le danger est passé.",
      "Continuer par gestes alors que l'on peut de nouveau s'incliner et se prosterner."
    ],
    termes: [
      { ar: "صَلَاةُ أَمْنٍ", translit: "salâtou amn", def: "Prière en sécurité : la prière faite normalement, par opposition à la prière de la peur." }
    ],
    quiz: [
      { q: "Le danger cesse pendant la prière. Que fait-on ?", choix: ["On recommence", "On la termine normalement", "On la finit par gestes", "On l'abandonne"], bonne: 1, explication: "« أُتِمَّتْ صَلَاةَ أَمْنٍ »." },
      { q: "Vous veniez de quitter l'imam et n'aviez encore rien fait seul. Le danger cesse. Que faites-vous ?", choix: ["Vous finissez seul", "Vous saluez tout de suite", "Vous cherchez un autre imam", "Vous revenez derrière lui"], bonne: 3, explication: "« رَجَعَ إلَيْهِ وُجُوبًا مَنْ لَمْ يَفْعَلْ لِنَفْسِهِ شَيْئًا »." },
      { q: "Mise en situation : Bilal a fait seul sa troisième rakʿa quand le danger cesse. Que fait-il ?", choix: ["Il attend que l'imam l'ait faite, puis le suit", "Il finit seul sans attendre", "Il refait toute la prière", "Il refait la troisième avec l'imam"], bonne: 0, explication: "« انْتَظَرَ الْإِمَامَ حَتَّى يَفْعَلَ مَا فَعَلَهُ ثُمَّ يَقْتَدِي بِهِ »." },
      { q: "Que dit Ibn al-Qāsim du second groupe, dans son dernier avis ?", choix: ["Il prie seul", "Il prend un autre imam", "Il peut rejoindre l'imam", "Il attend la prière suivante"], bonne: 2, explication: "« لَا بَأْسَ أَنْ يَدْخُلُوا مَعَهُ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "188" },
    alertes: [
      "Texte : al-Mawwāq et ʿUlaysh portent « أَتَمَّتْ » dans le matn ; ʿUlaysh explique pourtant « أُتِمَّتْ », comme Mawāhib et al-Dardīr (n° 1297).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 394 (Shamela 21604, page 393) ; témoins : al-Kharashī et al-ʿAdawī (91/450) ; al-Mawwāq (21611/713–714) ; ʿUlaysh (21614/446)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-17-12b",
    kitab: "sal", bab: "01", fasl: "17", ordre: 12,
    titre: "S'il cesse après, on ne la refait pas",
    titre_ar: "وَبَعْدَهَا لَا إعَادَةَ",
    objectif: "Savoir si l'on refait une prière de la peur une fois en sécurité.",
    matn: "وَبَعْدَهَا لَا إعَادَةَ",
    regle_pratique: "Une prière de la peur terminée ne se refait pas, même si la sécurité revient avant la fin de son temps et même si on l'a faite par gestes.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien à refaire, « فِي وَقْتٍ وَلَا غَيْرِهِ » (al-Dardīr)."
    },
    explication: "On a prié à cheval, sans se tourner vers la qibla, peut-être en courant. Puis tout s'apaise, et il reste du temps. Faut-il refaire la prière « comme il faut » ? Non. Elle a été faite comme la Loi le demandait à ce moment-là. Al-ʿAdawī rapporte la raison : cette manière de prier est permise « بِالنَّصِّ الصَّرِيحِ », par un texte clair du Coran et de la Sunna. C'est ce qui la distingue de celui qui a dû prier avec une impureté, faute de mieux, et qui trouve ensuite un vêtement pur : lui refait sa prière tant que le temps dure.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "Ils ne refont pas, s'ils retrouvent la sécurité dans le temps.", statut: "mashhur" },
      { auteur: "Al-Mughīra (par al-Dasūqī)", avis: "Ils refont la prière tant que le temps dure.", statut: "qawl" }
    ],
    muatamad: "Confirmé : pas de reprise ; al-Dasūqī dit que c'est l'avis répandu, « هُوَ الْمَشْهُورُ ».",
    tarjih_hattab: null,
    tanbihat: [
      "Al-ʿAdawī : c'est Ibn Nājī qui a soulevé la comparaison avec l'impureté, et al-Laqānī qui a donné la réponse."
    ],
    divergences: [
      "Concordance — al-Dardīr, al-Kharashī et ʿUlaysh : on ne refait la prière ni dans le temps ni après."
    ],
    exemple: "Mounia a prié le ʿasr par gestes pendant l'attaque de son village. Une heure plus tard, tout est calme et le soleil est encore haut. Elle se demande si elle doit reprendre sa prière avec de vraies prosternations. Non : elle est quitte.",
    erreurs_frequentes: [
      "Refaire par scrupule une prière de la peur bien faite.",
      "Laisser passer l'heure en se disant que l'on priera mieux plus tard."
    ],
    termes: [
      { ar: "الإِعَادَةُ فِي الوَقْتِ", translit: "al-iʿâdatou fî l-waqt", def: "Refaire la prière seulement tant que son temps n'est pas sorti." }
    ],
    quiz: [
      { q: "Le danger cesse après la prière, mais avant la fin du temps. Refait-on la prière ?", choix: ["Non", "Oui, c'est obligatoire", "Oui, si on l'a faite par gestes", "Oui, si on l'a faite seul"], bonne: 0, explication: "« لَا إعَادَةَ عَلَيْهِمْ فِي وَقْتٍ وَلَا غَيْرِهِ »." },
      { q: "Qui tenait pour une reprise dans le temps ?", choix: ["Mālik", "Al-Dardīr", "Al-Mughīra", "Al-Kharashī"], bonne: 2, explication: "« خِلَافًا لِقَوْلِ الْمُغِيرَةِ بِالْإِعَادَةِ فِي الْوَقْتِ »." },
      { q: "Mise en situation : Mounia a prié par gestes pendant l'attaque. Une heure après, tout est calme. Que doit-elle ?", choix: ["Refaire avec de vraies prosternations", "Rien", "Refaire deux rakʿa", "Faire une prosternation d'oubli"], bonne: 1, explication: "« وَلَا إعَادَةَ عَلَيْهِمْ إنْ أَمِنُوا فِي الْوَقْتِ » (Mālik)." },
      { q: "Pourquoi celui qui a dû prier avec une impureté est-il traité autrement ?", choix: ["Il a prié trop vite", "Il n'était pas en danger de mort", "Il n'avait pas d'imam", "Aucun texte clair ne vise son cas"], bonne: 3, explication: "« لَمْ يَرِدْ فِيهَا الْإِذْنُ بِالصَّرَاحَةِ »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "394" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas dans les pages lues.",
      "Qualification : « mubah » veut dire ici qu'aucune reprise n'est due.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 394 (Shamela 21604, page 393) ; témoins : al-Kharashī et al-ʿAdawī (91/450–451) ; al-Mawwāq (21611/714) ; ʿUlaysh (21614/446)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-17-12c",
    kitab: "sal", bab: "01", fasl: "17", ordre: 12,
    titre: "Ni si l'on a pris à tort des gens pour l'ennemi",
    titre_ar: "كَسَوَادٍ ظُنَّ عَدُوًّا فَظَهَرَ نَفْيُهُ",
    objectif: "Savoir ce que vaut une prière de la peur faite à cause d'une fausse alerte.",
    matn: "كَسَوَادٍ ظُنَّ عَدُوًّا فَظَهَرَ نَفْيُهُ",
    regle_pratique: "Si l'on a cru voir l'ennemi et prié la prière de la peur, puis découvert que ce n'était pas lui, la prière est valable et ne se refait pas.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien à refaire : « فَلَا إعَادَةَ » (al-Dardīr)."
    },
    explication: "Un سَوَاد (sawâd), une masse sombre, apparaît au loin. On croit à une troupe ennemie. On prie vite, en deux groupes ou par gestes. Puis on découvre un troupeau de chameaux. La prière reste bonne. Il suffisait de croire sincèrement au danger, pour l'avoir vu ou pour l'avoir appris d'une personne digne de confiance (al-Kharashī). La règle est la même si l'ennemi était bien là, mais qu'un fleuve l'empêchait de passer. Al-Kharashī répond à une objection : une croyance démentie ne compte pas, d'ordinaire. Oui, mais ici elle n'a pas fait abandonner la prière, elle en a seulement changé la manière.",
    aqwal: [
      { auteur: "Ashhab (par al-Mawwāq)", avis: "Leur prière est complète, même si la masse aperçue était un troupeau de chameaux.", statut: "non_precise" },
      { auteur: "Muḥammad ibn al-Mawwāz (par al-Mawwāq et al-Dhakhīra)", avis: "Il est préférable de refaire la prière, tant que le temps dure.", statut: "qawl" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "On peut faire la prière de la peur dès que l'on craint l'ennemi, sans l'avoir vu.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « أَيْ أَنَّهُ غَيْرُ عَدُوٍّ فَلَا إعَادَةَ » (al-Dardīr) ; al-Dasūqī : ni dans le temps, ni après.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dhakhīra explique pourquoi l'on ne compare pas ce cas à celui qui a prié en se croyant à tort en état d'ablution : les ablutions sont une condition, et elles manquaient ; la peur est une cause, et elle était bien là."
    ],
    divergences: [
      "Point à comparer — celui qui a prié sur sa monture par peur d'une bête ou d'un voleur, à tort : il lui est recommandé de refaire sa prière dans le temps (fiche sal-01-05-15b). La règle de Khalīl, ici, vise l'ennemi."
    ],
    exemple: "Au crépuscule, les guetteurs voient une file sombre avancer vers le village, là où l'ennemi était attendu. Les hommes prient le maghrib en deux groupes. La file arrive : ce sont des chameliers. L'imam rassure tout le monde : la prière est bonne.",
    erreurs_frequentes: [
      "Croire qu'une fausse alerte annule la prière.",
      "Croire qu'il faut avoir vu l'ennemi de ses yeux pour prier de cette manière."
    ],
    termes: [
      { ar: "سَوَاد", translit: "sawâd", def: "Masse sombre vue de loin ; ici, une troupe de gens que l'on prend pour l'ennemi." }
    ],
    quiz: [
      { q: "On a pris un troupeau pour l'ennemi et fait la prière de la peur. Que vaut-elle ?", choix: ["Elle est nulle", "Elle est valable", "Elle est à refaire le lendemain", "Elle compte comme surérogatoire"], bonne: 1, explication: "« إنَّ صَلَاتَهُمْ تَامَّةٌ » (Ashhab)." },
      { q: "Mise en situation : un homme de confiance annonce l'approche de l'ennemi, vous priez en deux groupes, puis on apprend qu'il s'est trompé. Que faites-vous ?", choix: ["Rien, la prière est faite", "Vous la refaites tous", "Le second groupe la refait", "L'imam seul la refait"], bonne: 0, explication: "« أَوْ بِإِخْبَارِ ثِقَةٍ »." },
      { q: "L'ennemi était bien là, mais un fleuve l'arrêtait. Et la prière ?", choix: ["Nulle", "À refaire dans le temps", "Valable pour le premier groupe seulement", "Valable"], bonne: 3, explication: "« بِأَنْ تَبَيَّنَ أَنَّ بَيْنَهُمَا نَهْرًا »." },
      { q: "Que préférait Ibn al-Mawwāz ?", choix: ["Ne jamais prier ainsi", "Jeûner un jour", "Refaire la prière", "Prier assis"], bonne: 2, explication: "« وَاسْتَحَبَّ مُحَمَّدٌ الْإِعَادَةَ »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "394" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas dans les pages lues.",
      "Qualification : « mubah » veut dire ici qu'aucune reprise n'est due.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 394 (Shamela 21604, page 393) ; témoins : al-Kharashī et al-ʿAdawī (91/451) ; al-Mawwāq (21611/714–715) ; ʿUlaysh (21614/446) ; al-Dhakhīra (1717/823)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-17-12d",
    kitab: "sal", bab: "01", fasl: "17", ordre: 12,
    titre: "Oubli de l'imam avec le premier groupe : ce groupe se prosterne après avoir complété sa prière",
    titre_ar: "وَإِنْ سَهَا مَعَ الْأُولَى سَجَدَتْ بَعْدَ إكْمَالِهَا",
    objectif: "Savoir ce que fait le premier groupe quand l'imam a commis un oubli avec lui.",
    matn: "وَإِنْ سَهَا مَعَ الْأُولَى سَجَدَتْ بَعْدَ إكْمَالِهَا",
    regle_pratique: "Si l'imam oublie quelque chose pendant qu'il prie avec le premier groupe, ceux-ci finissent leur prière et font eux-mêmes la prosternation d'oubli, avant ou après leur salut selon le cas, sans attendre l'imam.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "Leur prière est nulle si la prosternation réparait l'oubli de trois sunan et qu'un long moment a passé (al-Dasūqī)."
    },
    explication: "D'ordinaire, on fait la prosternation d'oubli avec l'imam. Mais le premier groupe l'a quitté avant la fin : il s'en charge donc lui-même, une fois sa prière complétée. La prosternation قَبْلِيّ (qabliyy) se fait avant le salut du groupe, la prosternation بَعْدِيّ (baʿdiyy) après. Il la fait avant l'imam, ce qui est admis « لِلضَّرُورَةِ » (al-Dasūqī). Et si l'un d'eux oublie à son tour quelque chose en finissant seul ? Si cet oubli demande une prosternation d'avant le salut, elle l'emporte, et il se prosterne avant de saluer. En revanche, ce que l'imam oublie après leur départ ne les concerne plus.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, dans la Mudawwana (par al-Mawwāq)", avis: "Ils se prosternent après avoir complété leur prière, que ce soit avant ou après le salut.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « الْقَبْلِيَّ قَبْلَ سَلَامِهَا وَالْبَعْدِيَّ بَعْدَ سَلَامِهَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dasūqī : si l'oubli a pu passer inaperçu, l'imam le signale au groupe par un geste ; à défaut, il dit « soubḥâna-llâh ». Il ne leur parle que si l'oubli est de ceux qui annulent la prière."
    ],
    divergences: [
      "Concordance — al-Dardīr, al-Dasūqī, al-Kharashī et ʿUlaysh donnent la même règle."
    ],
    exemple: "Au ẓuhr, l'imam se relève après la deuxième rakʿa sans s'asseoir pour le tachahhoud. Le premier groupe finit seul ses deux rakʿa ; avant de saluer, chacun fait la prosternation d'oubli, puis va prendre la garde.",
    erreurs_frequentes: [
      "Partir à la garde en laissant à l'imam le soin de réparer l'oubli.",
      "Attendre que l'imam se prosterne."
    ],
    termes: [
      { ar: "سُجُودُ السَّهْوِ", translit: "soujoûdou s-sahw", def: "Prosternation d'oubli : deux prosternations faites pour réparer un oubli dans la prière." },
      { ar: "قَبْلِيّ", translit: "qabliyy", def: "« D'avant » : la prosternation d'oubli faite avant le salut." },
      { ar: "بَعْدِيّ", translit: "baʿdiyy", def: "« D'après » : la prosternation d'oubli faite après le salut." }
    ],
    quiz: [
      { q: "L'imam a commis un oubli avec le premier groupe. Quand celui-ci se prosterne-t-il ?", choix: ["Avant de quitter l'imam", "Jamais", "Avec le second groupe", "Après avoir complété sa prière"], bonne: 3, explication: "« سَجَدَتْ بَعْدَ إكْمَالِهَا »." },
      { q: "Mise en situation : vous avez quitté l'imam et fini votre prière. Vous apprenez qu'il a ensuite commis un oubli avec le second groupe. Que devez-vous ?", choix: ["Une prosternation d'oubli", "Rien", "Refaire la prière", "Rejoindre l'imam"], bonne: 1, explication: "« لَا يَلْزَمُ الْأُولَى سُجُودٌ لِسَهْوِهِ مَعَ الثَّانِيَةِ »." },
      { q: "L'oubli de l'imam est passé inaperçu. Comment le signale-t-il d'abord ?", choix: ["Il parle", "Il s'arrête de prier", "Par un geste", "Il ne le signale pas"], bonne: 2, explication: "« وَإِنْ كَانَ مِمَّا يَخْفَى أَشَارَ لَهَا »." },
      { q: "Pourquoi peut-on se prosterner ici avant l'imam ?", choix: ["Par nécessité", "Parce que l'imam l'ordonne", "Parce que la prière est courte", "On ne le peut pas"], bonne: 0, explication: "« قَبْلَ إمَامِهَا لِلضَّرُورَةِ »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "394-395" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas dans les pages lues.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 394–395 (Shamela 21604, pages 393–394) ; témoins : al-Kharashī et al-ʿAdawī (91/451) ; al-Mawwāq (21611/715) ; ʿUlaysh (21614/446) ; al-Dhakhīra (1717/824)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-17-12e",
    kitab: "sal", bab: "01", fasl: "17", ordre: 12,
    titre: "Le second groupe : prosternation d'avant le salut avec l'imam, celle d'après une fois sa prière complétée",
    titre_ar: "وَإِلَّا سَجَدَتْ الْقَبْلِيَّ مَعَهُ وَالْبَعْدِيَّ بَعْدَ الْقَضَاءِ",
    objectif: "Savoir ce que fait le second groupe pour réparer un oubli de l'imam.",
    matn: "وَإِلَّا سَجَدَتْ الْقَبْلِيَّ مَعَهُ وَالْبَعْدِيَّ بَعْدَ الْقَضَاءِ",
    regle_pratique: "Le second groupe fait avec l'imam la prosternation d'avant le salut ; pour celle d'après le salut, il attend d'avoir complété sa prière ; et cela même si l'imam a commis l'oubli avant son arrivée.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "Faire avec l'imam la prosternation d'après le salut, avant d'avoir complété, annule la prière (al-Dasūqī, ʿUlaysh)."
    },
    explication: "Ceux du second groupe sont dans la situation du مَسْبُوق (masboûq), le retardataire. Ils suivent donc sa règle. L'imam se prosterne avant de saluer : ils le font avec lui, puis se lèvent pour compléter. L'imam salue, puis se prosterne : ils ne le suivent pas ; ils se lèvent, complètent, saluent et se prosternent ensuite. Attention à un point. Les mots de Khalīl laissent croire que cela ne vaut que pour un oubli commis avec eux. Al-Dardīr le corrige : l'oubli commis avec le premier groupe, ou entre les deux, les engage aussi. Le retardataire répare tout ce que l'imam a oublié, même avant son arrivée.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, dans la Mudawwana (par al-Mawwāq)", avis: "Avant le salut, ils se prosternent avec l'imam ; après le salut, seulement une fois leur prière complétée.", statut: "non_precise" }
    ],
    muatamad: "Confirmé, avec une correction du texte de Khalīl : « فَالْوَجْهُ حَذْفُ وَإِلَّا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dasūqī : ils font la prosternation d'avant le salut même si l'imam l'a laissée.",
      "Al-Dasūqī : s'ils la retardent jusqu'à la fin de leur prière, celle-ci est nulle pour Ibn al-Qāsim, valable pour ʿĪsā ibn Dīnār, comme pour tout retardataire."
    ],
    divergences: [
      "Point à comparer — les mots « وَإِلَّا » (« sinon »). Al-Dardīr voudrait les supprimer. Al-Dasūqī propose de les garder, en comprenant : « et si c'est au second groupe de se prosterner »."
    ],
    exemple: "Au ʿasr, l'imam a oublié le premier tachahhoud avec le premier groupe. Sami arrive avec le second. À la fin, l'imam se prosterne avant de saluer : Sami se prosterne avec lui, bien qu'il n'ait pas vu l'oubli. L'imam salue ; Sami se lève et fait ses deux rakʿa manquantes.",
    erreurs_frequentes: [
      "Se dire que l'oubli commis avant son arrivée ne compte pas.",
      "Se prosterner avec l'imam après son salut, avant d'avoir complété sa prière."
    ],
    termes: [
      { ar: "مَسْبُوق", translit: "masboûq", def: "Celui qui a rejoint l'imam en retard, après une ou plusieurs rakʿa." },
      { ar: "سَهْو", translit: "sahw", def: "Oubli, inadvertance." }
    ],
    quiz: [
      { q: "L'imam se prosterne pour un oubli après son salut. Que fait le second groupe ?", choix: ["Il se prosterne avec lui", "Il ne se prosterne jamais", "Il complète sa prière, puis se prosterne", "Il refait la prière"], bonne: 2, explication: "« وَالْبَعْدِيَّ بَعْدَ الْقَضَاءِ »." },
      { q: "Et si l'imam se prosterne avant son salut ?", choix: ["Il se prosterne avec lui", "Il attend d'avoir complété", "Il reste assis sans rien faire", "Il salue"], bonne: 0, explication: "« سَجَدَتْ الْقَبْلِيَّ مَعَهُ »." },
      { q: "Mise en situation : Sami rejoint l'imam avec le second groupe. L'oubli a eu lieu avant son arrivée. Doit-il réparer cet oubli ?", choix: ["Non, il n'était pas là", "Non, c'est au premier groupe seul", "Seulement s'il le souhaite", "Oui"], bonne: 3, explication: "« سَوَاءٌ سَهَا مَعَهَا أَوْ مَعَ الْأُولَى »." },
      { q: "À qui le second groupe ressemble-t-il ?", choix: ["Au voyageur", "Au retardataire", "À l'imam remplaçant", "À celui qui prie seul depuis le début"], bonne: 1, explication: "« كَمَا يَسْجُدُ الْمَسْبُوقُ الْقَبْلِيَّ مَعَهُ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "395" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas dans les pages lues.",
      "Précisé : al-Dhakhīra (1717/824) rapporte de la Mudawwana que l'imam attend assis que le second groupe ait complété, se prosterne avec lui, puis salue. Al-Mawwāq (21611/715) en rapporte la règle que suivent al-Dardīr et la fiche (n° 1303).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 395 (Shamela 21604, page 394) ; témoins : al-Kharashī et al-ʿAdawī (91/451) ; al-Mawwāq (21611/715) ; ʿUlaysh (21614/446)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-17-13",
    kitab: "sal", bab: "01", fasl: "17", ordre: 13,
    titre: "Une rakʿa par groupe dans une prière de trois ou quatre : quelles prières sont nulles ?",
    titre_ar: "وَإِنْ صَلَّى فِي ثُلَاثِيَّةٍ أَوْ رُبَاعِيَّةٍ بِكُلٍّ رَكْعَةً بَطَلَتْ الْأُولَى وَالثَّالِثَةُ فِي الرُّبَاعِيَّةِ كَغَيْرِهِمَا عَلَى الْأَرْجَحِ وَصُحِّحَ خِلَافُهُ",
    objectif: "Savoir quelles prières sont nulles si l'imam a formé trois ou quatre groupes.",
    matn: "وَإِنْ صَلَّى فِي ثُلَاثِيَّةٍ أَوْ رُبَاعِيَّةٍ بِكُلٍّ رَكْعَةً بَطَلَتْ الْأُولَى وَالثَّالِثَةُ فِي الرُّبَاعِيَّةِ كَغَيْرِهِمَا عَلَى الْأَرْجَحِ وَصُحِّحَ خِلَافُهُ",
    regle_pratique: "L'imam ne doit pas former un groupe par rakʿa : s'il le fait au maghrib ou dans une prière de quatre rakʿa, la prière du premier groupe est nulle, et aussi celle du troisième dans une prière de quatre ; les autres sont valables, selon l'avis retenu.",
    qualification: {
      hukm: "sunna",
      nature: "mubtil",
      effet_si_omis: "Ceux qui ont quitté l'imam au mauvais moment refont leur prière ; pour Saḥnūn, tous la refont, imam compris."
    },
    explication: "La règle était : deux groupes (fiche 03). Un imam se trompe et fait une rakʿa avec chacun de trois ou quatre groupes. Qui a bien prié ? On regarde si chacun a quitté l'imam au bon moment. Le premier groupe devait faire deux rakʿa avec lui ; il est parti après une seule, « فِي غَيْرِ مَحَلِّ الْمُفَارَقَةِ », au mauvais moment (al-Dardīr) : prière nulle. Dans une prière de quatre, le troisième groupe est dans le même cas. Le deuxième et le quatrième ressemblent à des retardataires qui ont manqué une rakʿa ; au maghrib, le troisième a prié comme prévu. Leur prière est bonne, comme celle de l'imam. Khalīl cite ensuite l'avis de Saḥnūn, qui annule tout, « عَلَى الْأَرْجَحِ », selon le choix d'Ibn Yūnus ; puis il signale que l'avis contraire a été jugé correct.",
    aqwal: [
      { auteur: "Muṭarrif, Ibn al-Mājishūn et Aṣbagh (par al-Mawwāq et ʿUlaysh)", avis: "Seules sont nulles les prières du premier groupe et, dans une prière de quatre rakʿa, du troisième. Ibn al-Ḥājib juge cet avis correct (al-Dasūqī).", statut: "rajih" },
      { auteur: "Saḥnūn (par al-Ḥaṭṭāb)", avis: "Toutes les prières sont nulles, celle de l'imam aussi, car il a délaissé la manière prescrite.", statut: "qawl" },
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "L'avis de Saḥnūn est le bon.", statut: "qawl" }
    ],
    muatamad: "Confirmé pour le premier avis : « وَيَنْبَغِي أَنْ يَكُونَ هُوَ الرَّاجِحُ » (al-Dardīr) ; ʿUlaysh : « وَهُوَ الرَّاجِحُ ».",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb : même question si l'imam fait, au maghrib, une rakʿa avec le premier groupe et deux avec le second. Pour Saḥnūn, toutes les prières sont nulles ; d'après l'avis d'Ibn al-Mājishūn, seul le premier groupe refait la sienne (at-Tirāz)."
    ],
    divergences: [
      "Point à comparer — al-Ḥaṭṭāb expose les deux avis sans en retenir un ; al-Dardīr et ʿUlaysh préfèrent le premier."
    ],
    exemple: "Au maghrib, un imam mal informé forme trois groupes et fait une rakʿa avec chacun. Le lendemain, un savant de passage leur explique : ceux du premier groupe refont leur maghrib ; les deux autres groupes et l'imam n'ont rien à refaire.",
    erreurs_frequentes: [
      "Penser qu'il faut autant de groupes que de rakʿa.",
      "Croire que l'erreur de l'imam annule forcément la prière de tous."
    ],
    termes: [
      { ar: "الأَرْجَح", translit: "al-arjah", def: "Forme nominale : choix d'Ibn Yūnus parmi des avis déjà transmis." },
      { ar: "صُحِّحَ", translit: "souhhiha", def: "« A été jugé correct » : jugement d'un savant non nommé, autre que les quatre." }
    ],
    quiz: [
      { q: "Au maghrib, l'imam a formé trois groupes d'une rakʿa chacun. Quelle prière est nulle, selon l'avis retenu ?", choix: ["Celle de l'imam", "Celle du deuxième groupe", "Celle du troisième groupe", "Celle du premier groupe"], bonne: 3, explication: "« بَطَلَتْ الْأُولَى »." },
      { q: "Mise en situation : vous étiez dans le troisième groupe d'un ẓuhr fait avec quatre groupes, une rakʿa chacun. Que faites-vous, selon l'avis retenu ?", choix: ["Rien", "Vous ajoutez une rakʿa", "Vous refaites la prière", "Vous faites une prosternation d'oubli"], bonne: 2, explication: "« وَالثَّالِثَةُ فِي الرُّبَاعِيَّةِ »." },
      { q: "Que dit Saḥnūn ?", choix: ["Toutes les prières sont nulles", "Toutes sont valables", "Seule celle de l'imam est nulle", "Seul le dernier groupe refait"], bonne: 0, explication: "« بَلْ تَفْسُدُ عَلَيْهِ وَعَلَيْهِمْ أَجْمَعِينَ »." },
      { q: "Pourquoi la prière du premier groupe est-elle nulle ?", choix: ["Il a prié trop tôt", "Il a quitté l'imam au mauvais moment", "Il était trop nombreux", "Il n'a pas fait l'appel"], bonne: 1, explication: "« فَارَقَتْ فِي غَيْرِ مَحَلِّ الْمُفَارَقَةِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "188-189" },
    alertes: [
      "Texte : le « ص » s'arrête à « الْأَرْجَحِ » ; complété d'après al-Dardīr. Al-Kharashī, al-Mawwāq et le Mukhtaṣar seul portent « بِكُلِّ رَكْعَةٍ » ; lu « بِكُلٍّ رَكْعَةً » avec Mawāhib et al-Dardīr (n° 1297).",
      "Précisé : al-Mawwāq (21611/715) semble ranger Ibn Yūnus parmi les tenants du premier avis (« وَأَصْبَغُ وَابْنُ يُونُسَ ») ; plus loin, il cite son choix pour celui de Saḥnūn : « وَهَذَا هُوَ الصَّوَابُ ». Son nom doit ouvrir la phrase suivante (n° 1304).",
      "Qualification : « sunna » vise la répartition en deux groupes ; le passage ne qualifie pas le fait de s'en écarter, il dit quelles prières sont nulles.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 395–396 (Shamela 21604, pages 394–395) ; témoins : al-Kharashī et al-ʿAdawī (91/451) ; al-Mawwāq (21611/715) ; ʿUlaysh (21614/447) ; al-Dhakhīra (1717/819)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-17-syn",
    type: "synthese",
    kitab: "sal", bab: "01", fasl: "17",
    titre: "La prière de la peur",
    quiz: [
      { q: "Qu'est-ce que la prière de la peur ?", choix: ["Une prière en plus des cinq", "Une invocation contre le danger", "Une prière obligatoire faite d'une manière particulière", "Une prière de nuit"], bonne: 2, explication: "Voir la fiche 01." },
      { q: "En combien de groupes l'imam répartit-il les fidèles ?", choix: ["Deux", "Trois", "Quatre", "Un par rakʿa"], bonne: 0, explication: "Voir les fiches 03 et 13." },
      { q: "Mise en situation : vous êtes du premier groupe au maghrib. Combien de rakʿa faites-vous avec l'imam ?", choix: ["Une", "Deux", "Trois", "Aucune"], bonne: 1, explication: "Voir la fiche 05." },
      { q: "Comment le premier groupe finit-il sa prière ?", choix: ["Derrière l'un des siens", "Avec le second groupe", "Il ne la finit pas", "Chacun seul"], bonne: 3, explication: "Voir la fiche 07b." },
      { q: "Personne ne peut quitter son poste et l'heure va passer. Comment prie-t-on ?", choix: ["Chacun seul, par gestes s'il le faut", "On ne prie pas", "Derrière un imam, en rangs", "On prie le lendemain"], bonne: 0, explication: "Voir les fiches 08b et 08c." },
      { q: "Au plus fort du danger, laquelle de ces choses reste interdite pendant la prière ?", choix: ["Prévenir un compagnon", "Courir pour se protéger", "Tourner le dos à la qibla si l'on y est forcé", "Parler sans nécessité"], bonne: 3, explication: "Voir les fiches 09b, 10 et 10b." },
      { q: "Le danger cesse une fois la prière finie. Que fait-on ?", choix: ["On la refait aussitôt", "Rien", "On la refait si l'on a prié par gestes", "On la refait en groupe"], bonne: 1, explication: "Voir la fiche 12b." },
      { q: "Mise en situation : vous rejoignez l'imam avec le second groupe. Il se prosterne après son salut pour un oubli. Que faites-vous ?", choix: ["Vous vous prosternez avec lui", "Vous ne vous prosternez jamais", "Vous complétez votre prière, puis vous vous prosternez", "Vous refaites la prière"], bonne: 2, explication: "Voir la fiche 12e." }
    ]
  },
  /* Unité 217 — sal-01-18-01 à -06b : la prière des deux fêtes (statut, personnes concernées, heure, takbīr) */
  {
    id: "sal-01-18-01",
    kitab: "sal", bab: "01", fasl: "18", ordre: 1,
    titre: "Deux rakʿa, sunna pour chacune des deux fêtes",
    titre_ar: "سُنَّ لِعِيدٍ رَكْعَتَانِ",
    objectif: "Savoir ce qu'est la prière de la fête et quel est son statut.",
    matn: "سُنَّ لِعِيدٍ رَكْعَتَانِ",
    regle_pratique: "Le jour de la rupture du jeûne et le jour du sacrifice, on fait une prière de deux rakʿa en groupe : c'est une sunna pour chaque personne concernée.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "Al-Ḥaṭṭāb n'a trouvé personne qui dise que celui qui la laisse sans excuse commet un péché : « وَلَمْ أَرَ مَنْ قَالَهُ »."
    },
    explication: "Le mot عِيد (ʿîd), fête, vient d'un verbe qui veut dire « revenir » : la fête revient chaque année, ou, dit ʿIyāḍ, elle revient avec la joie. Il y en a deux, et aucune ne l'emporte sur l'autre (al-Dardīr). Le Prophète ﷺ fit cette prière pour la première fois à la fête de la rupture du jeûne, en l'an 2 de l'Hégire (al-Dasūqī). Khalīl la dit sunna. C'est une سُنَّةُ عَيْنٍ (sounnatou ʿayn) : elle est demandée à chacun, et non au groupe dans son ensemble. D'autres savants l'ont jugée obligatoire, pour chacun ou collectivement.",
    aqwal: [
      { auteur: "Avis répandu (Ibn Rushd, par al-Ḥaṭṭāb ; al-Dasūqī)", avis: "Sunna pour chacun.", statut: "mashhur" },
      { auteur: "Ibn Rizq, maître d'Ibn Rushd (par al-Ḥaṭṭāb)", avis: "Obligation collective : il suffit que certains la fassent.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (Ibn Ḥārith, par al-Dasūqī)", avis: "Obligation pour chacun.", statut: "qawl" },
      { auteur: "Avis rapporté sans attribution (al-Dasūqī, al-Kharashī)", avis: "Sunna collective.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « سُنَّ عَيْنًا », sunna pour chacun (al-Dardīr) ; al-Dasūqī : « هَذَا هُوَ الْمَشْهُورُ ».",
    tarjih_hattab: null,
    tanbihat: [
      "Ibn ʿAbd al-Salām disait que des savants d'al-Andalus y voyaient une obligation collective. Ibn ʿArafa répondit qu'il ne connaissait pas cet avis dans l'école. Al-Ḥaṭṭāb donne raison au premier : Ibn Rushd le rapporte de son maître Ibn Rizq."
    ],
    divergences: [
      "Concordance — al-Ḥaṭṭāb, al-Dardīr, al-Dasūqī et al-Kharashī tiennent la sunna pour chacun pour l'avis répandu."
    ],
    exemple: "Au matin de la fête qui suit le Ramadan, Yanis rejoint les gens de son quartier sur le terrain où l'on prie. Il fait deux rakʿa derrière l'imam. Il fera de même le jour du sacrifice.",
    erreurs_frequentes: [
      "Croire que la prière de la fête est une sixième prière obligatoire.",
      "Penser que l'une des deux fêtes compte plus que l'autre pour cette prière."
    ],
    termes: [
      { ar: "صَلَاةُ الْعِيدِ", translit: "salâtou l-ʿîd", def: "La prière de chacune des deux fêtes de l'année (rupture du jeûne et sacrifice)." },
      { ar: "سُنَّةُ عَيْنٍ", translit: "sounnatou ʿayn", def: "Sunna individuelle : elle est demandée à chacun ; que d'autres la fassent n'en dispense pas." }
    ],
    quiz: [
      { q: "Quel est le statut de la prière de la fête, selon l'avis répandu ?", choix: ["Sunna pour chacun", "Obligatoire pour chacun", "Simplement permise", "Déconseillée"], bonne: 0, explication: "« سُنَّ عَيْنًا »." },
      { q: "Combien de rakʿa compte-t-elle ?", choix: ["Quatre", "Une", "Deux", "Trois"], bonne: 2, explication: "« رَكْعَتَانِ »." },
      { q: "Laquelle des deux fêtes l'emporte sur l'autre pour cette prière ?", choix: ["La rupture du jeûne", "Aucune", "Le sacrifice", "Celle qui tombe un vendredi"], bonne: 1, explication: "« وَلَيْسَ أَحَدُهُمَا أَوْكَدَ مِنْ الْآخَرِ »." },
      { q: "Mise en situation : Yanis se dit que ses voisins feront la prière de la fête, et qu'il peut donc s'en passer. Que lui répond l'avis répandu ?", choix: ["Il a raison", "Il a raison s'ils sont plus de douze", "Il a raison pour la fête du sacrifice", "Cette sunna est demandée à chacun, donc à lui aussi"], bonne: 3, explication: "« أَنَّهُمَا سُنَّتَانِ عَلَى الْأَعْيَانِ » (Ibn Rushd)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "189" },
    alertes: [
      "La phrase d'al-Ḥaṭṭāb sur celui qui laisse cette prière se trouve sous le lemme 02 (569/740–741).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 396 (Shamela 21604, page 395) ; témoins : al-Kharashī et al-ʿAdawī (91/452) ; al-Mawwāq (21611/716) ; ʿUlaysh (21614/447–448)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-18-02",
    kitab: "sal", bab: "01", fasl: "18", ordre: 2,
    titre: "Qui est concerné : celui qui est tenu à la prière du vendredi",
    titre_ar: "لِمَأْمُورِ الْجُمُعَةِ",
    objectif: "Savoir à qui cette sunna s'adresse, et ce qu'il en est des autres.",
    matn: "لِمَأْمُورِ الْجُمُعَةِ",
    regle_pratique: "Si vous êtes tenu à la prière du vendredi, la prière de la fête est une sunna pour vous ; les femmes, les enfants et les voyageurs n'y sont pas tenus, mais elle leur est recommandée ; le pèlerin, à Minā, ne la fait pas.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "Le passage ne précise pas d'effet."
    },
    explication: "La règle suit celle du vendredi. Est concerné l'homme qui habite la localité, ou à un فَرْسَخ (farsakh) au plus, trois milles, et qui n'a pas d'excuse. Pour les autres, al-Ḥaṭṭāb résume : « يُسْتَحَبُّ لَهُمْ إقَامَتُهَا », il leur est recommandé de la faire. Le pèlerin est à part. Le jour du sacrifice, il a fait halte à الْمَشْعَرُ الْحَرَامُ (al-machʿarou l-harâm), à Mouzdalifa : cette halte lui en tient lieu. Les habitants de Minā qui ne font pas le pèlerinage ne la font pas en groupe non plus, pour que les pèlerins ne soient pas tentés de les suivre. Chacun peut la faire seul (al-Dasūqī). Tout cela vaut pour la fête du sacrifice, non pour l'autre.",
    aqwal: [
      { auteur: "Mālik (par al-Ḥaṭṭāb)", avis: "Les gens de La Mecque font la prière de la fête, non ceux de Minā.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Les habitants de Minā qui ne font pas le pèlerinage ne la font pas en groupe ; seul, il n'y voit pas de mal.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لِمَنْ يُؤْمَرُ بِالْجُمُعَةِ وُجُوبًا » ; aux autres, elle est recommandée, sauf au pèlerin (al-Dardīr).",
    tarjih_hattab: "Partir en voyage le matin de la fête, avant la prière : Ibn Rushd l'interdit une fois le soleil levé ; Ibn Nājī en reste à la réponse transmise par Ibn al-Qāsim : « لَا يُعْجِبُنِي », cela ne me plaît pas. Al-Ḥaṭṭāb choisit le second : « وَهَذَا هُوَ الظَّاهِرُ ».",
    tanbihat: [
      "Al-Ḥaṭṭāb, d'après an-Nawādir : des gens qui délaissent la prière du vendredi alors qu'ils y sont tenus font quand même celle de la fête, en groupe et avec un sermon.",
      "Al-Ḥaṭṭāb : un voyageur ne dirige pas la prière de la fête, d'après la position d'Ibn al-Qāsim, puisqu'elle ne lui est pas demandée comme sunna."
    ],
    divergences: [
      "Concordance — al-Ḥaṭṭāb et al-Dardīr écartent tous deux le pèlerin, sans même lui recommander cette prière."
    ],
    exemple: "Nadia et ses enfants accompagnent son mari à la prière de la fête. Pour lui, c'est une sunna ; pour eux, une œuvre recommandée. Leur cousin accomplit le pèlerinage cette année : ce matin-là, à Minā, il ne fait pas la prière de la fête.",
    erreurs_frequentes: [
      "Croire que les femmes n'ont pas à faire cette prière : elle leur est recommandée.",
      "Penser que le pèlerin doit la faire à Minā."
    ],
    termes: [
      { ar: "فَرْسَخ", translit: "farsakh", def: "Parasange : mesure de distance de trois milles." },
      { ar: "الْمَشْعَرُ الْحَرَامُ", translit: "al-machʿarou l-harâm", def: "Lieu de Mouzdalifa où le pèlerin fait halte le matin du jour du sacrifice." }
    ],
    quiz: [
      { q: "Pour qui la prière de la fête est-elle une sunna ?", choix: ["Pour tous, sans exception", "Pour celui qui est tenu à la prière du vendredi", "Pour l'imam seulement", "Pour le voyageur"], bonne: 1, explication: "« لِمَأْمُورِ الْجُمُعَةِ »." },
      { q: "Et pour une femme ?", choix: ["Interdite", "Obligatoire", "Sunna", "Recommandée"], bonne: 3, explication: "« بَلْ تَنْدُبُ لَهُمْ »." },
      { q: "Mise en situation : vous êtes pèlerin à Minā, le jour du sacrifice. Faites-vous la prière de la fête ?", choix: ["Non", "Oui, en groupe", "Oui, seul", "Oui, si vous n'êtes pas fatigué"], bonne: 0, explication: "« لَا سُنَّةً وَلَا اسْتِحْبَابًا »." },
      { q: "Pourquoi le pèlerin ne la fait-il pas ?", choix: ["Il est en voyage", "Il n'a pas d'imam", "Sa halte à al-Mashʿar al-ḥarām en tient lieu", "Il doit jeûner"], bonne: 2, explication: "« وُقُوفُهُمْ بِالْمَشْعَرِ الْحَرَامِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "189-191" },
    alertes: [
      "Al-Dardīr et al-Ḥaṭṭāb citent aussi l'esclave parmi ceux à qui cette prière est seulement recommandée.",
      "Précisé : Mawāhib (569/740), citant Ashhab, porte « أَنْ يُطَوِّلَ الْعِيدَ فِي جَمَاعَةٍ » ; le sens demande « أَنْ يُصَلُّوا », faire la prière en groupe, comme l'indique la suite (« وَلَوْ صَلَّاهَا مُصَلٍّ لِنَفْسِهِ ») et comme l'expliquent al-Dasūqī et ʿUlaysh (n° 1308).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 396 (Shamela 21604, page 395) ; témoins : al-Kharashī et al-ʿAdawī (91/452–453) ; al-Mawwāq (21611/716–717) ; ʿUlaysh (21614/448)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-18-02b",
    kitab: "sal", bab: "01", fasl: "18", ordre: 2,
    titre: "Son temps : du moment où les surérogatoires redeviennent permises jusqu'au déclin du soleil",
    titre_ar: "مِنْ حِلِّ النَّافِلَةِ لِلزَّوَالِ",
    objectif: "Savoir entre quelles heures se fait la prière de la fête.",
    matn: "مِنْ حِلِّ النَّافِلَةِ لِلزَّوَالِ",
    regle_pratique: "On fait la prière de la fête le matin, une fois le soleil un peu monté dans le ciel, et avant qu'il décline à midi ; après, on ne la fait plus, même le lendemain.",
    qualification: {
      hukm: "sunna",
      nature: "shart",
      effet_si_omis: "Une fois le soleil décliné, on ne la rattrape pas : « فَلَا تُقْضَى بَعْدَهُ » (al-Kharashī)."
    },
    explication: "Le début est le moment où les prières surérogatoires redeviennent permises : le soleil s'est levé, puis il a monté de la hauteur d'une lance, « قَيْدَ رُمْحٍ » (al-Kharashī). La fin est le زَوَال (zawâl), quand il quitte le milieu du ciel. Il suffit d'avoir fait une rakʿa avant (al-Dardīr). Et si l'on prie juste après le lever, sans attendre ? Al-ʿAdawī comprend que la prière est valable, mais déconseillée, comme toute surérogatoire à ce moment. Il ne faut pas trop tarder non plus. Le jour du sacrifice, l'imam sort même plus tôt et fait plus court, car les gens ont leurs bêtes à sacrifier.",
    aqwal: [
      { auteur: "Mālik (al-Lakhmī, par al-Mawwāq)", avis: "Si l'on apprend après le déclin du soleil que c'était la fête, on ne prie ni ce jour-là ni un autre.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Il suit le hadith d'après lequel on rompt le jeûne et on sort prier le lendemain.", statut: "qawl" },
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "Il est recommandé de la faire quand le soleil est levé et bien blanc, sans la retarder.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : jusqu'au déclin du soleil, « وَلَوْ بِإِدْرَاكِ رَكْعَةٍ مِنْهَا قَبْلَهُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dasūqī : pour ash-Shāfiʿī, le temps commence dès le lever du soleil. Selon la lecture d'al-ʿAdawī, les deux écoles tiennent alors la prière pour valable ; elles divergent seulement sur le fait qu'elle soit déconseillée."
    ],
    divergences: [
      "Point à comparer — prier juste après le lever du soleil. Al-Dasūqī et ʿUlaysh rapportent d'al-ʿAdawī que c'est valable, mais déconseillé. ʿUlaysh cite aussi une autre lecture : le temps n'est pas encore entré."
    ],
    exemple: "La nouvelle de la fin du Ramadan n'arrive au village qu'à onze heures. Le soleil n'a pas encore décliné : on rompt le jeûne, on se rassemble et l'on prie. Si elle était arrivée à quinze heures, on aurait rompu le jeûne, mais il n'y aurait plus eu de prière de la fête, selon Mālik.",
    erreurs_frequentes: [
      "Faire la prière de la fête l'après-midi.",
      "La faire dès que le soleil pointe à l'horizon."
    ],
    termes: [
      { ar: "زَوَال", translit: "zawâl", def: "Déclin du soleil : le moment où il quitte le milieu du ciel vers l'ouest ; il marque l'entrée du ẓuhr." },
      { ar: "نَافِلَة", translit: "nâfila", def: "Œuvre surérogatoire ; chez Ibn Rushd et al-Māzirī, troisième rang du recommandé." }
    ],
    quiz: [
      { q: "Quand commence le temps de la prière de la fête ?", choix: ["À l'aube", "Dès l'appel du ṣubḥ", "À midi", "Quand le soleil a monté de la hauteur d'une lance"], bonne: 3, explication: "« وَهُوَ بِارْتِفَاعِ الشَّمْسِ قَيْدَ رُمْحٍ »." },
      { q: "Quand finit-il ?", choix: ["Au déclin du soleil", "Au coucher du soleil", "Au milieu de la nuit", "À l'heure du ʿasr"], bonne: 0, explication: "« مِنْ حِلِّ النَّافِلَةِ لِلزَّوَالِ »." },
      { q: "Mise en situation : on apprend à quinze heures que c'était le jour de la fête. Quand prie-t-on, selon Mālik ?", choix: ["Aussitôt", "Le lendemain matin", "Plus du tout", "Après le maghrib"], bonne: 2, explication: "« لَمْ يُصَلِّ فِي بَقِيَّةِ الْيَوْمِ وَلَا فِي غَيْرِهِ »." },
      { q: "Pourquoi l'imam sort-il plus tôt le jour du sacrifice ?", choix: ["Il fait plus chaud", "Les gens ont leurs bêtes à sacrifier", "La prière est plus longue", "Il y a plus de monde"], bonne: 1, explication: "« لِشُغْلِ النَّاسِ فِي ذَبَائِحِهِمْ » (Mālik)." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "396" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas à cet endroit.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 396 (Shamela 21604, page 395) ; témoins : al-Kharashī et al-ʿAdawī (91/453) ; al-Mawwāq (21611/717–718) ; ʿUlaysh (21614/448)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-18-03",
    kitab: "sal", bab: "01", fasl: "18", ordre: 3,
    titre: "On n'appelle pas les gens en disant « aṣ-ṣalāt jāmiʿa »",
    titre_ar: "وَلَا يُنَادَى الصَّلَاةُ جَامِعَةٌ",
    objectif: "Savoir si l'on fait une annonce avant la prière de la fête.",
    matn: "وَلَا يُنَادَى الصَّلَاةُ جَامِعَةٌ",
    regle_pratique: "La prière de la fête n'a ni appel ni iqāma, et l'on ne l'annonce pas non plus en criant « aṣ-ṣalāt jāmiʿa » : c'est déconseillé.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Le passage ne précise pas d'effet."
    },
    explication: "La formule الصَّلَاةُ جَامِعَةٌ (as-salâtou jâmiʿa) veut dire : la prière vous appelle à vous réunir. Khalīl écarte cette annonce. Al-Dardīr explique qu'elle est déconseillée, ou qu'il vaut mieux s'en passer. La raison : « لِعَدَمِ وُرُودِ ذَلِكَ فِيهَا », rien de tel n'est rapporté pour la fête (al-Dasūqī). On l'a rapporté du Prophète ﷺ pour l'éclipse. Les deux cas ne se ressemblent pas : l'éclipse est rare et surprend tout le monde, alors que la fête revient et que chacun la connaît.",
    aqwal: [
      { auteur: "Ibn Nājī, d'après ses maîtres (par al-Ḥaṭṭāb)", avis: "Cette annonce est une innovation, car rien n'a été rapporté à ce sujet.", statut: "non_precise" },
      { auteur: "Yūsuf ibn ʿUmar (par al-Ḥaṭṭāb)", avis: "Il n'y a pas de mal à le dire, même si c'est une innovation.", statut: "qawl" },
      { auteur: "Zarrūq (par al-Ḥaṭṭāb)", avis: "On l'annonce ; mais la Risāla semble dire le contraire.", statut: "qawl" },
      { auteur: "Al-Kharashī", avis: "C'est permis, car un hadith le rapporterait pour la fête.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « بَلْ هُوَ مَكْرُوهٌ أَوْ خِلَافُ الْأَوْلَى » (al-Dardīr) ; al-Dasūqī et ʿUlaysh rejettent l'avis d'al-Kharashī.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb, d'après Zarrūq : cette prière n'a pas d'appel, car l'appel est réservé aux prières obligatoires.",
      "Al-Dasūqī rapporte une lecture plus souple : annoncer la prière serait permis, et Khalīl n'écarterait que l'idée que cette formule est demandée."
    ],
    divergences: [
      "Divergence — le hadith. Al-Kharashī le cite pour la fête. Al-Dasūqī et ʿUlaysh répondent qu'il ne concerne que l'éclipse."
    ],
    exemple: "Le matin de la fête, les gens arrivent peu à peu sur le terrain. Un jeune propose de prendre le micro pour crier « aṣ-ṣalāt jāmiʿa ». L'imam l'arrête : les rangs sont formés, il s'avance et dit le takbīr d'entrée.",
    erreurs_frequentes: [
      "Faire l'appel ou l'iqāma pour la prière de la fête.",
      "Étendre à la fête l'annonce rapportée pour l'éclipse."
    ],
    termes: [
      { ar: "الصَّلَاةُ جَامِعَةٌ", translit: "as-salâtou jâmiʿa", def: "« La prière vous appelle à vous réunir » : annonce faite sans appel à la prière, connue pour l'éclipse." }
    ],
    quiz: [
      { q: "Quel est le statut de cette annonce pour la fête, selon l'avis retenu ?", choix: ["Sunna", "Obligatoire", "Déconseillée", "Recommandée"], bonne: 2, explication: "« بَلْ هُوَ مَكْرُوهٌ »." },
      { q: "Pour quelle prière cette annonce est-elle rapportée ?", choix: ["Le vendredi", "L'éclipse", "Le ṣubḥ", "Les funérailles"], bonne: 1, explication: "« وَإِنَّمَا وَرَدَ فِي الْكُسُوفِ »." },
      { q: "Mise en situation : vous organisez la prière de la fête. Que prévoyez-vous avant que l'imam commence ?", choix: ["L'appel et l'iqāma", "L'iqāma seule", "L'annonce « aṣ-ṣalāt jāmiʿa »", "Aucun appel et aucune annonce de ce genre"], bonne: 3, explication: "« وَلَا يُنَادَى الصَّلَاةُ جَامِعَةٌ »." },
      { q: "Pourquoi la fête n'est-elle pas comparable à l'éclipse sur ce point ?", choix: ["La fête revient et chacun la connaît", "La fête a lieu la nuit", "L'éclipse dure plus longtemps", "L'éclipse n'a pas de prière"], bonne: 0, explication: "« لِتَكْرَارِ الْعِيدِ وَشُهْرَتِهِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "191" },
    alertes: [
      "Texte : le « ص » de Mawāhib porte « يُنَادِي » ; lu « يُنَادَى » avec al-Dardīr et al-Kharashī ; ʿUlaysh précise « بِفَتْحِ الدَّالِ » (n° 1305).",
      "Corrigé : Mawāhib (569/741) dit que, d'après at-Tawḍīḥ, ash-Shāmil et al-Jazūlī, « يُنَادِي الصَّلَاةُ جَامِعَةٌ » ; il manque la négation. At-Tawḍīḥ (14442/579) porte « وَمَذْهَبُنَا لَا يُنَادِي: الصَّلَاةُ جَامِعَةٌ », et al-Dasūqī leur attribue l'avis que c'est déconseillé (n° 1307).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 396–397 (Shamela 21604, pages 395–396) ; témoins : al-Kharashī et al-ʿAdawī (91/453) ; al-Mawwāq (21611/718) ; ʿUlaysh (21614/449) ; at-Tawḍīḥ (14442/579)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-18-04",
    kitab: "sal", bab: "01", fasl: "18", ordre: 4,
    titre: "Première rakʿa : sept takbīr, en comptant celui d'entrée",
    titre_ar: "وَافْتَتَحَ بِسَبْعِ تَكْبِيرَاتٍ بِالْإِحْرَامِ",
    objectif: "Savoir combien de takbīr on dit au début de la première rakʿa.",
    matn: "وَافْتَتَحَ بِسَبْعِ تَكْبِيرَاتٍ بِالْإِحْرَامِ",
    regle_pratique: "Dans la première rakʿa, avant de réciter, on dit sept fois « Allāhu akbar » : le takbīr d'entrée, puis six autres.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "L'imam, ou celui qui prie seul, se prosterne avant le salut s'il en a oublié un (al-Dasūqī)."
    },
    explication: "Le premier des sept est la تَكْبِيرَةُ الْإِحْرَامِ (takbîratou l-ihrâm), qui fait entrer en prière. Les autres sont propres à la fête. Chacun est une سُنَّةٌ مُؤَكَّدَة (sounna mou'akkada), une sunna confirmée. Les dire avant la récitation est recommandé. Ce nombre est rapporté d'Abū Hurayra dans le Muwaṭṭaʾ (al-Dasūqī). Et si l'imam en dit plus ? On ne le suit pas : « وَالْخَطَأُ لَا يُتْبَعُ فِيهِ », on ne suit pas une erreur (Sanad, par al-Ḥaṭṭāb). Les chaféites en disent huit, car ils comptent sept takbīr en plus du premier : derrière eux, on s'arrête à sept.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "Sept, avec le takbīr d'entrée, tous avant la récitation.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Si l'imam en dit plus de sept, on ne le suit pas.", statut: "non_precise" },
      { auteur: "« شب » (sigle d'un commentateur, cité par al-ʿAdawī)", avis: "Derrière un imam dont l'école en compte plus, on les dit avec lui ; al-ʿAdawī ne le suit pas.", statut: "qawl" }
    ],
    muatamad: "Confirmé : sept avec le premier ; derrière un chaféite, « فَلَا يُكَبِّرُ مَعَهُ الثَّامِنَةَ » (al-Dardīr).",
    tarjih_hattab: "Si l'imam en dit moins de sept, il n'a pas trouvé de texte explicite ; il tire de Mukhtaṣar al-Wāḍiḥa que « الْمَأْمُومَ يُكْمِلُ التَّكْبِيرَ », le fidèle complète.",
    tanbihat: [
      "Al-Ḥaṭṭāb, d'après Ibn Ḥabīb : ceux qui suivent l'imam disent ces takbīr à voix haute, de façon à être entendus de leur voisin."
    ],
    divergences: [
      "Concordance — al-Ḥaṭṭāb, al-Dasūqī et al-ʿAdawī : le fidèle ne suit l'imam ni dans ce qu'il ajoute, ni dans ce qu'il oublie ; il complète."
    ],
    exemple: "L'imam dit le takbīr d'entrée, puis cinq autres, et commence à réciter : il en manque un. Hawa, dans les rangs, dit elle-même le septième.",
    erreurs_frequentes: [
      "Compter sept takbīr en plus de celui d'entrée.",
      "Suivre l'imam dans un huitième takbīr."
    ],
    termes: [
      { ar: "تَكْبِيرَةُ الْإِحْرَامِ", translit: "takbîratou l-ihrâm", def: "La takbīr qui fait entrer en prière." },
      { ar: "سُنَّةٌ مُؤَكَّدَة", translit: "sounna mou'akkada", def: "Sunna confirmée ; Khalīl distingue la sunna confirmée de celle qui ne l'est pas." }
    ],
    quiz: [
      { q: "Combien de takbīr dit-on en tout avant la récitation, dans la première rakʿa ?", choix: ["Cinq", "Sept", "Huit", "Six"], bonne: 1, explication: "« بِسَبْعِ تَكْبِيرَاتٍ بِالْإِحْرَامِ »." },
      { q: "Le takbīr d'entrée est-il compris dans ce nombre ?", choix: ["Oui", "Non", "Seulement pour l'imam", "Seulement à la fête du sacrifice"], bonne: 0, explication: "« وَالْأُولَى مِنْهُنَّ تَكْبِيرَةُ الْإِحْرَامِ »." },
      { q: "Mise en situation : vous priez derrière un imam chaféite, qui dit un huitième takbīr. Que faites-vous ?", choix: ["Vous le dites avec lui", "Vous quittez la prière", "Vous vous prosternez", "Vous ne le dites pas"], bonne: 3, explication: "« فَلَا يُكَبِّرُ مَعَهُ الثَّامِنَةَ »." },
      { q: "Quel est le statut de chacun de ces takbīr ?", choix: ["Obligatoire", "Simplement permis", "Sunna confirmée", "Pilier de la prière"], bonne: 2, explication: "« وَكُلُّ وَاحِدَةٍ مِنْ هَذَا التَّكْبِيرِ سُنَّةٌ مُؤَكَّدَةٌ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "191-192" },
    alertes: [
      "Qualification : « sunna » vise les six takbīr propres à la fête ; le takbīr d'entrée est obligatoire dans toute prière.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 397 (Shamela 21604, page 396) ; témoins : al-Kharashī et al-ʿAdawī (91/453–454) ; al-Mawwāq (21611/718–719) ; ʿUlaysh (21614/449)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-18-05",
    kitab: "sal", bab: "01", fasl: "18", ordre: 5,
    titre: "Seconde rakʿa : cinq takbīr, sans compter celui du lever",
    titre_ar: "ثُمَّ بِخَمْسٍ غَيْرِ الْقِيَامِ",
    objectif: "Savoir combien de takbīr on dit au début de la seconde rakʿa, et que faire derrière un imam d'une autre école.",
    matn: "ثُمَّ بِخَمْسٍ غَيْرِ الْقِيَامِ",
    regle_pratique: "Dans la seconde rakʿa, une fois debout et avant de réciter, on dit cinq fois « Allāhu akbar », en plus de celui que l'on a dit en se levant.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "L'imam, ou celui qui prie seul, se prosterne avant le salut s'il en a oublié un (al-Dasūqī)."
    },
    explication: "On se relève de la première rakʿa en disant le takbīr habituel. Puis viennent les cinq de la fête. Pourquoi compter le premier takbīr dans la première rakʿa, et pas dans la seconde ? Le maître d'Ibn Nājī répondait que celui du lever se dit pendant le mouvement ; il est donc à part des autres, que l'on dit debout (al-Ḥaṭṭāb). Une question divise les savants. L'imam ḥanafite dit ses takbīr de la seconde rakʿa après la récitation. Le malikite qui prie derrière lui l'attend-il ? Al-Ḥaṭṭāb le pense. Al-Dardīr dit non, et le nomme : « فَلَا يُؤَخِّرُهُ تَبَعًا لَهُ خِلَافًا لِلْحَطَّابِ ».",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "Cinq, sans compter celui du lever, avant la récitation ; il en va de même pour les deux fêtes.", statut: "non_precise" },
      { auteur: "« عج » (sigle d'un commentateur, cité par al-ʿAdawī)", avis: "D'après la généralité de leurs propos, on dit ces takbīr avant la récitation, quel que soit l'imam.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : cinq « غَيْرِ تَكْبِيرَةِ الْقِيَامِ » ; derrière un ḥanafite, on ne les retarde pas (al-Dardīr). Ici, l'avis retenu ne suit pas al-Ḥaṭṭāb.",
    tarjih_hattab: "Derrière un ḥanafite, « فَالظَّاهِرُ أَنَّ الْمَأْمُومَ يُؤَخِّرُ التَّكْبِيرَ تَبَعًا لِلْإِمَامِ », comme on suit l'imam qui retarde le qounoût.",
    tanbihat: [
      "Al-Ḥaṭṭāb laisse une question ouverte : si l'imam les retarde et en dit aussi moins, le suit-on dans ce nombre ?"
    ],
    divergences: [
      "Divergence — l'imam ḥanafite. Al-Ḥaṭṭāb et al-Kharashī : le fidèle retarde ses takbīr avec lui. Al-Dardīr, al-Dasūqī et ʿUlaysh : il les dit avant la récitation. Al-ʿAdawī explique la différence avec le qounoût : ne pas suivre l'imam obligerait alors à s'écarter de lui dans un pilier, l'inclinaison ; ici, non."
    ],
    exemple: "En voyage d'affaires, Sofiane fait la prière de la fête derrière un imam ḥanafite. À la seconde rakʿa, l'imam récite aussitôt. Selon l'avis retenu, Sofiane dit ses cinq takbīr dès qu'il est debout, puis écoute la récitation.",
    erreurs_frequentes: [
      "Compter le takbīr du lever parmi les cinq.",
      "Dire ces takbīr après la Fâtiḥa."
    ],
    termes: [
      { ar: "تَكْبِير", translit: "takbîr", def: "Dire « Allâhou akbar » (Dieu est plus grand)." }
    ],
    quiz: [
      { q: "Combien de takbīr de la fête dit-on dans la seconde rakʿa ?", choix: ["Cinq, en plus de celui du lever", "Cinq, avec celui du lever", "Sept", "Trois"], bonne: 0, explication: "« ثُمَّ بِخَمْسٍ غَيْرِ الْقِيَامِ »." },
      { q: "À quel moment les dit-on ?", choix: ["Après la récitation", "Pendant l'inclinaison", "Après le salut", "Avant la récitation"], bonne: 3, explication: "« وَذَلِكَ كُلُّهُ قَبْلَ الْقِرَاءَةِ »." },
      { q: "Derrière un imam ḥanafite qui les retarde, que fait le malikite selon al-Ḥaṭṭāb ?", choix: ["Il ne les dit pas", "Il quitte le groupe", "Il les retarde avec lui", "Il les dit après le salut"], bonne: 2, explication: "« يُؤَخِّرُ التَّكْبِيرَ تَبَعًا لِلْإِمَامِ »." },
      { q: "Mise en situation : Sofiane est dans ce cas et suit l'avis retenu par al-Dardīr. Que fait-il ?", choix: ["Il attend la fin de la récitation", "Il dit ses cinq takbīr avant la récitation", "Il en dit trois", "Il se prosterne pour oubli"], bonne: 1, explication: "« فَلَا يُؤَخِّرُهُ تَبَعًا لَهُ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "191-192" },
    alertes: [
      "Texte : al-Kharashī et le Mukhtaṣar seul portent « غَيْرَ » ; lu « غَيْرِ » avec Mawāhib et al-Dardīr (n° 1306).",
      "Corrigé : Mawāhib (569/741) dit que les ḥanafites placent ces takbīr « بَعْدَ الرُّكُوعِ » (après l'inclinaison) ; al-Dasūqī précise : « بَعْدَ الْقِرَاءَةِ وَقَبْلَ الرُّكُوعِ » (après la récitation, avant l'inclinaison), et al-Kharashī parle aussi de la récitation (n° 1309).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 397 (Shamela 21604, page 396) ; témoins : al-Kharashī et al-ʿAdawī (91/453–454) ; al-Mawwāq (21611/718–719) ; ʿUlaysh (21614/449)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-18-06",
    kitab: "sal", bab: "01", fasl: "18", ordre: 6,
    titre: "Les takbīr se suivent ; l'imam laisse seulement aux fidèles le temps de dire le leur, sans rien réciter",
    titre_ar: "مُوَالًى إلَّا بِتَكْبِيرِ الْمُؤْتَمِّ بِلَا قَوْلٍ",
    objectif: "Savoir à quel rythme se disent les takbīr de la fête.",
    matn: "مُوَالًى إلَّا بِتَكْبِيرِ الْمُؤْتَمِّ بِلَا قَوْلٍ",
    regle_pratique: "L'imam enchaîne les takbīr en laissant après chacun un court silence, le temps que les fidèles disent le leur, sans rien réciter entre deux takbīr.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Dire quelque chose entre deux takbīr est déconseillé, ou il vaut mieux s'en abstenir (al-Dardīr)."
    },
    explication: "Les takbīr se disent à la suite, وِلَاء (wilâ'). Une seule chose les sépare : l'imam se tait « بِقَدْرِ تَكْبِيرِ الْمُؤْتَمِّ », le temps que ceux qui le suivent disent le takbīr. Ibn Ḥabīb parle d'un petit instant. Pourquoi cette pause ? S'il enchaînait sans attendre, les gens s'embrouilleraient. Pendant ce silence, l'imam n'ajoute ni « al-ḥamdou li-llâh », ni « lâ ilâha illa-llâh », ni invocation. Celui qui prie seul n'attend personne : il les enchaîne sans pause.",
    aqwal: [
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "L'imam s'arrête un petit instant après chaque takbīr ; entre deux, il n'y a pas d'invocation.", statut: "non_precise" },
      { auteur: "Ibn Farḥūn (par al-Ḥaṭṭāb)", avis: "Celui qui prie seul les enchaîne, car l'imam n'attend que pour ceux qui sont derrière lui.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : à la suite, « لَا يَفْصِلُ بَيْنَ آحَادِهِ », sauf ce temps de silence (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb, d'après l'un des maîtres cités dans Tahdhīb aṭ-Ṭālib : cette attente ne vaut pas pour les takbīr dits après les prières les jours qui suivent la fête du sacrifice ; là, chacun les dit pour soi."
    ],
    divergences: [
      "Concordance — al-Ḥaṭṭāb, al-Dardīr, al-Kharashī et ʿUlaysh donnent la même règle."
    ],
    exemple: "L'imam dit « Allāhu akbar », se tait deux secondes, le temps que les rangs répondent, puis dit le suivant. Le même matin, Idriss, malade, prie chez lui : il dit ses takbīr l'un après l'autre, sans pause.",
    erreurs_frequentes: [
      "Enchaîner si vite que les fidèles ne peuvent pas suivre.",
      "Ajouter une formule entre les takbīr en croyant qu'elle est demandée."
    ],
    termes: [
      { ar: "وِلَاء", translit: "wilâ'", def: "À la suite, l'un juste après l'autre, sans séparation." },
      { ar: "مُؤْتَمّ", translit: "mou'tamm", def: "Celui qui suit un imam dans la prière (même sens que ma'moûm)." }
    ],
    quiz: [
      { q: "Que dit l'imam entre deux takbīr ?", choix: ["« Al-ḥamdou li-llâh »", "Une invocation", "« Lâ ilâha illa-llâh »", "Rien"], bonne: 3, explication: "« بِلَا قَوْلٍ »." },
      { q: "Pourquoi se tait-il un instant après chacun ?", choix: ["Pour reprendre son souffle", "Pour réfléchir", "Pour laisser les fidèles dire le leur", "Pour compter"], bonne: 2, explication: "« بِقَدْرِ تَكْبِيرِ الْمُؤْتَمِّ »." },
      { q: "Mise en situation : Idriss fait la prière de la fête seul chez lui. Marque-t-il une pause entre les takbīr ?", choix: ["Oui, la même que l'imam", "Non, il les enchaîne", "Oui, plus longue", "Il n'en dit qu'un"], bonne: 1, explication: "« مَنْ صَلَّى وَحْدَهُ فَإِنَّهُ يُتَابِعُ التَّكْبِيرَ »." },
      { q: "Que se passerait-il si l'imam les enchaînait sans pause ?", choix: ["Les fidèles s'embrouilleraient", "Sa prière serait nulle", "Il faudrait recommencer", "Rien ne changerait"], bonne: 0, explication: "« خَشْيَةَ التَّخْلِيطِ عَلَى مَنْ خَلْفَهُ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "191-192" },
    alertes: [
      "Texte : le « ص » de Mawāhib et al-Kharashī portent « مُوَالٍ » ; lu « مُوَالًى » avec al-Dardīr et ʿUlaysh (n° 1305) ; le « ص » s'arrête à « الْمُؤْتَمِّ », complété d'après al-Dardīr.",
      "Qualification : « mandub » suit al-ʿAdawī (« نَدْبًا فِيمَا يَظْهَرُ »).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 397 (Shamela 21604, page 396) ; témoins : al-Kharashī et al-ʿAdawī (91/453–454) ; al-Mawwāq (21611/719) ; ʿUlaysh (21614/449)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-18-06b",
    kitab: "sal", bab: "01", fasl: "18", ordre: 6,
    titre: "Celui qui n'entend pas l'imam estime le moment de chaque takbīr",
    titre_ar: "وَتَحَرَّاهُ مُؤْتَمٌّ لَمْ يَسْتَمِعْ",
    objectif: "Savoir que faire quand on n'entend pas les takbīr de l'imam.",
    matn: "وَتَحَرَّاهُ مُؤْتَمٌّ لَمْ يَسْتَمِعْ",
    regle_pratique: "Si vous n'entendez ni l'imam ni les autres fidèles, vous estimez le moment où l'imam dit chaque takbīr et vous dites le vôtre ; mais pour le takbīr d'entrée, il faut être sûr que l'imam est déjà entré en prière.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Dire les takbīr sans rien estimer fait manquer une recommandation, non la sunna : « فَاتَهُ مَنْدُوبٌ وَأَتَى بِالسُّنَّةِ » (al-Dasūqī)."
    },
    explication: "La foule est grande, ou l'on entend mal. On ne renonce pas pour autant à ces takbīr. On fait une estimation, تَحَرٍّ (taharrin) : on se représente que l'imam vient de dire le sien, puis qu'il a laissé la pause, et l'on suit ce rythme (al-Kharashī). Attention : cela ne vaut pas pour le premier takbīr. « بَلْ لَا بُدَّ فِيهَا مِنْ الْيَقِينِ », il faut une certitude (al-Dasūqī). Al-Kharashī compare avec le « âmîn » que l'on dit après la Fâtiḥa de l'imam : celui qui n'entend pas ne cherche pas à en deviner le moment, car on répond alors à ce que fait un autre. Le takbīr, lui, est demandé à chacun.",
    aqwal: [
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "Celui qui n'entend pas le takbīr de son imam en estime le moment.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : pour celui qui n'entend le takbīr « مِنْ إمَامٍ وَلَا مَأْمُومٍ » (al-Dardīr) ; al-Dasūqī : c'est une recommandation.",
    tarjih_hattab: null,
    tanbihat: [
      "ʿUlaysh : on peut ne pas entendre parce que l'on est loin, ou parce que l'on est sourd ; la règle est la même."
    ],
    divergences: [
      "Concordance — al-Dardīr, al-Dasūqī, al-Kharashī, al-ʿAdawī et ʿUlaysh donnent la même règle."
    ],
    exemple: "Au dernier rang, le haut-parleur tombe en panne après le takbīr d'entrée. Safia n'entend plus rien. Elle dit ses six takbīr en laissant entre eux un petit temps, comme le ferait l'imam, puis attend la suite.",
    erreurs_frequentes: [
      "Ne rien dire parce que l'on n'entend pas l'imam.",
      "Entrer en prière en devinant le premier takbīr de l'imam."
    ],
    termes: [
      { ar: "تَحَرٍّ", translit: "taharrin", def: "Estimation : chercher le plus probable quand on ne peut pas être sûr." },
      { ar: "تَكْبِيرَةُ الْإِحْرَامِ", translit: "takbîratou l-ihrâm", def: "La takbīr qui fait entrer en prière." }
    ],
    quiz: [
      { q: "Vous n'entendez pas les takbīr de l'imam. Que faites-vous ?", choix: ["Vous n'en dites aucun", "Vous les dites tous après le salut", "Vous estimez leur moment et dites les vôtres", "Vous recommencez la prière"], bonne: 2, explication: "« تَحَرَّاهُ » (Ibn Ḥabīb)." },
      { q: "Cette estimation suffit-elle pour le takbīr d'entrée ?", choix: ["Oui", "Non, il faut une certitude", "Oui, si l'on est loin", "Oui, si l'on est nombreux"], bonne: 1, explication: "« بَلْ لَا بُدَّ فِيهَا مِنْ الْيَقِينِ »." },
      { q: "Et si l'on entend son voisin, mais pas l'imam ?", choix: ["On le suit, sans avoir à deviner", "On estime quand même", "On se tait", "On change de rang"], bonne: 0, explication: "« إنْ سَمِعَهُ مِنْهُ أَوْ مِنْ الْمَأْمُومِ »." },
      { q: "Mise en situation : le haut-parleur tombe en panne après le takbīr d'entrée. Safia n'entend plus rien. Combien de takbīr dit-elle encore dans la première rakʿa ?", choix: ["Aucun", "Cinq", "Sept", "Six"], bonne: 3, explication: "Sept avec celui d'entrée, qu'elle a déjà dit (fiche 04)." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "397" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas dans les pages lues.",
      "Texte : al-Dardīr porte « لَمْ يَسْتَمِعْ » (n'écoute pas) ; al-Kharashī et al-Mawwāq, « لَمْ يَسْمَعْ » (n'entend pas), et c'est ce sens qu'al-Dardīr explique (n° 1306).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 397 (Shamela 21604, page 396) ; témoins : al-Kharashī et al-ʿAdawī (91/454) ; al-Mawwāq (21611/719) ; ʿUlaysh (21614/449–450)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-217 */
]);
