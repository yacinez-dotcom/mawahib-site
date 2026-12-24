/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 44 — v44.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : fin du faṣl sal-01-17 (la prière de la peur).
   v44.0 : unité 215 — sal-01-17-12 à -13 et synthèse sal-01-17-syn, fin du faṣl de la prière de la peur (Mawāhib, t. 2, p. 188–189 ;
           al-Dardīr / al-Dasūqī, t. 1, p. 394–396) (2026-12-24) ; nouvelle partie : sal-01-p43.js est figé à ≈ 179 Ko ; n° 1303, 1304 ;
           témoins : al-Kharashī et al-ʿAdawī (91/450–451), al-Mawwāq (21611/713–715), ʿUlaysh (21614/446–447),
           al-Dhakhīra (1717/819–824). */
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
  }
  /* FIN-UNITE-215 */
]);
