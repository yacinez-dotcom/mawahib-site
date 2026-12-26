/* Données — Kitāb al-Ṣiyām, bāb 01 (saw-01) : « بَابٌ يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ » — partie 1 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : faṣl saw-01-01 (comment on sait que le ramadan commence).
   v1.0 : unité 315 — saw-01-01-01 à -08, comment on sait que le ramadan commence (Mawāhib, t. 2, p. 379–386, Shamela 569/929–936 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 509–511) (2026-12-26) ; n° 1851, 1852 ; témoins : al-Kharashī et al-ʿAdawī (91/588–590),
          al-Mawwāq (21611/973–979), ʿUlaysh (21614/630–634).
   v1.1 : unité 316 — saw-01-01-09 à -15, celui qui a vu la lune seul, le calcul, la lune de la fête, la lune vue le jour
          (Mawāhib, t. 2, p. 386–392 ; al-Dardīr / al-Dasūqī, t. 1, p. 511–512) (2026-12-26) ; n° 1853 ; témoins :
          al-Kharashī et al-ʿAdawī (91/590–592), al-Mawwāq (21611/979–983), ʿUlaysh (21614/635–637). */
App.data.ajouterFiches([
  /* Unité 315 — saw-01-01-01 à -08 : comment on sait que le ramadan commence */
  {
    id: "saw-01-01-01",
    kitab: "saw", bab: "01", fasl: "01", ordre: 1,
    titre: "Le ramadan commence quand le mois d'avant, chaʿbân, a eu ses trente jours",
    titre_ar: "يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ",
    objectif: "Savoir à quel moment le ramadan commence quand personne n'a vu la lune.",
    matn: "يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ",
    regle_pratique: "Le mois d'avant, chaʿbân, a eu ses trente jours, et le ciel couvert a empêché de voir la lune : le ramadan commence. Aucun mois ne dure plus de trente jours.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si l'on découvre plus tard que l'on a commencé trop tard, on rattrape les jours manqués."
    },
    explication: "Le mois musulman suit la lune : il a vingt-neuf ou trente jours. Tout se joue donc le soir du vingt-neuvième jour de شَعْبَان (chaʿbân), le mois qui précède. On regarde le ciel. Si l'on voit le fin croissant, le هِلَال (hilâl), le ramadan commence le lendemain. Mais s'il y a des nuages ? On ne devine pas : on compte un jour de plus, le trentième, et le jeûne commence après. Le Prophète l'a dit : si le ciel se couvre, complétez le compte de chaʿbân. Et si les nuages restent des mois ? Mālik répond de compter chaque mois pour trente jours, jusqu'à preuve du contraire. Le صِيَام (siyâm), le jeûne, commence donc sur un fait simple : la lune a été vue, ou le mois est fini.",
    aqwal: [
      { auteur: "Avis répandu de l'école (al-Dardīr)", avis: "On compte trente jours ; on ne s'appuie pas sur le calcul du mouvement de la lune.", statut: "mashhur" },
      { auteur: "Mālik (par al-Ḥaṭṭāb)", avis: "Si le ciel reste couvert plusieurs mois, on compte chacun pour trente jours, et l'on rattrape si l'on découvre une erreur.", statut: "non_precise" },
      { auteur: "ʿAlī al-Ujhūrī (par al-Dasūqī)", avis: "Après quatre mois de trente jours, on compte vingt-neuf jours pour chaʿbân. Al-Dasūqī rapporte que cet avis est faible.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَأَكْمِلُوا عِدَّةَ شَعْبَانَ » (hadith cité par al-Dardīr). Al-Dasūqī ajoute que l'on compte trente jours même après plusieurs mois de trente jours : « وَلَا عِبْرَةَ بِقَوْلِ أَهْلِ الْمِيقَاتِ ».",
    tarjih_hattab: null,
    tanbihat: [
      "On peut dire « ramadan » tout court, sans dire « le mois de ramadan ». Certains l'ont déconseillé, en s'appuyant sur un hadith jugé faible.",
      "Après des mois de nuages, on voit la lune de la fête alors que l'on n'a jeûné que vingt-huit jours : on rattrape un jour. Après vingt-neuf jours, on ne rattrape rien."
    ],
    divergences: [],
    exemple: "Le soir du vingt-neuvième jour de chaʿbân, il pleut sur tout le pays d'Awa. Personne ne voit rien, et aucune nouvelle sûre n'arrive. Le lendemain est le trentième jour de chaʿbân. Le ramadan commence le jour d'après.",
    erreurs_frequentes: [
      "Commencer à jeûner « par prudence », parce que le ciel était couvert (fiche 22).",
      "Croire que chaʿbân a toujours trente jours : si la lune est vue le vingt-neuvième soir, le ramadan commence le lendemain."
    ],
    termes: [
      { ar: "صِيَام", translit: "siyâm", def: "Le jeûne : s'abstenir de manger, de boire et d'avoir des rapports pendant toute la journée, avec l'intention de jeûner." },
      { ar: "شَعْبَان", translit: "chaʿbân", def: "Le mois qui précède le ramadan, dans le calendrier de la lune." },
      { ar: "هِلَال", translit: "hilâl", def: "La nouvelle lune : le fin croissant qui annonce le début d'un mois." }
    ],
    quiz: [
      { q: "Le vingt-neuvième soir de chaʿbân, le ciel est couvert et l'on n'a aucune nouvelle. Que fait-on ?", choix: ["On attend de voir la pleine lune", "On jeûne dès le lendemain", "Chacun choisit", "On compte un trentième jour"], bonne: 3, explication: "« إكْمَالُ شَعْبَانَ ثَلَاثِينَ يَوْمًا وَذَلِكَ إذَا لَمْ يُرَ الْهِلَالُ لِغَيْمٍ أَوْ نَحْوِهِ » (al-Ḥaṭṭāb)." },
      { q: "Combien de jours un mois peut-il durer, au plus ?", choix: ["Vingt-neuf", "Vingt-huit", "Trente", "Trente et un"], bonne: 2, explication: "« لِاسْتِحَالَةِ كَوْنِ الشَّهْرِ وَاحِدًا وَثَلَاثِينَ يَوْمًا » (ʿUlaysh) : un mois ne peut pas avoir trente et un jours." },
      { q: "Les nuages durent plusieurs mois. Comment compte-t-on, selon Mālik ?", choix: ["Trente jours pour chaque mois", "Vingt-neuf jours pour chaque mois", "On ne compte plus", "Un mois sur deux de trente jours"], bonne: 0, explication: "« يُكْمِلُونَ عِدَّةَ الْجَمِيعِ حَتَّى يَظْهَرَ خِلَافُهُ اتِّبَاعًا لِلْحَدِيثِ » (Mālik, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : après des mois de nuages, le village d'Idriss voit la lune de la fête. Il n'a jeûné que vingt-huit jours. Que doit-il ?", choix: ["Rattraper deux jours", "Recommencer le mois", "Rien", "Rattraper un jour"], bonne: 3, explication: "« قَضَوْا يَوْمًا وَاحِدًا » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "379-381" },
    alertes: [
      "Le calcul des astres est l'objet de la fiche 12 ; celle-ci ne fait que l'annoncer.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 509 (Shamela 21604, page 508) ; témoins : al-Kharashī et al-ʿAdawī (91/588) ; al-Mawwāq (21611/973–974) ; ʿUlaysh (21614/630)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-01-02",
    kitab: "saw", bab: "01", fasl: "01", ordre: 2,
    titre: "Ou quand deux témoins dignes de confiance ont vu la lune",
    titre_ar: "أَوْ بِرُؤْيَةِ عَدْلَيْنِ",
    objectif: "Savoir combien de témoins il faut pour annoncer le ramadan.",
    matn: "أَوْ بِرُؤْيَةِ عَدْلَيْنِ",
    regle_pratique: "Il faut deux témoins dignes de confiance qui disent avoir vu la lune. Si tu l'entends d'eux, tu dois jeûner. Et si tu l'as vue toi-même, tu jeûnes aussi, même si tu es seul.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Voir la fiche 11 : celui qui a vu la lune et n'a pas jeûné rattrape et expie."
    },
    explication: "Le ciel est dégagé, on cherche le croissant. Deux personnes le voient. Est-ce assez pour que tout un pays jeûne ? Oui, si chacune est un témoin digne de foi, عَدْل (ʿadl) : quelqu'un de droit, que l'on peut croire. Pourquoi deux ? Parce que l'on demande la même garantie que pour d'autres décisions graves, comme un mariage, explique Ibn Yūnus. Un seul témoin ne suffit pas (fiche 07). Pour l'école, ces deux témoins sont des hommes, musulmans et libres, comme dans le droit ancien du témoignage. Ashhab acceptait pourtant un homme et une femme, et Ibn Maslama un homme et deux femmes. La même règle vaut pour la fin du mois, pour la fête et pour le pèlerinage.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Ḥaṭṭāb)", avis: "On ne commence ni ne finit le ramadan sans deux témoins : hommes, libres, musulmans et dignes de confiance. Avis répandu.", statut: "mashhur" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Un homme et une femme suffisent.", statut: "qawl" },
      { auteur: "Ibn Maslama (par al-Ḥaṭṭāb)", avis: "Un homme et deux femmes suffisent.", statut: "qawl" }
    ],
    muatamad: "Confirmé : deux témoins, selon l'avis répandu (al-Dardīr). « فَكُلُّ مَنْ أَخْبَرَهُ عَدْلَانِ بِرُؤْيَةِ الْهِلَالِ أَوْ سَمِعَهُمَا يُخْبِرَانِ غَيْرَهُ وَجَبَ عَلَيْهِ الصَّوْمُ » : tu n'as pas à attendre la décision d'un juge.",
    tarjih_hattab: null,
    tanbihat: [
      "La même règle s'applique à tout ce qui dépend de la lune et engage un droit : une dette à payer au début du mois, la fin du délai d'attente d'une femme avant de pouvoir se remarier. Pour une simple date, le témoignage d'une seule personne, homme ou femme, suffit (Ibn Farḥūn).",
      "En voyant la nouvelle lune, le Prophète disait : « اللَّهُمَّ أَهِلَّهُ عَلَيْنَا بِالْيُمْنِ وَالْإِيمَانِ وَالسَّلَامَةِ وَالْإِسْلَامِ رَبِّي وَرَبُّك اللَّهُ » : « Ô Dieu, fais-la lever sur nous avec le bien, la foi, le salut et l'islam. Mon Seigneur et le tien est Dieu. » (at-Tirmidhī)."
    ],
    divergences: [],
    exemple: "Le vingt-neuvième soir de chaʿbân, deux hommes connus pour leur droiture arrivent à la mosquée : ils ont vu le croissant. Souleymane les entend le raconter à l'imam. Dès le lendemain, il jeûne.",
    erreurs_frequentes: [
      "Croire que deux témoins quelconques suffisent : il faut qu'ils soient dignes de confiance.",
      "Avoir vu la lune soi-même et ne pas jeûner, parce que l'on était seul."
    ],
    termes: [
      { ar: "عَدْل", translit: "ʿadl", def: "Témoin digne de foi : musulman droit, dont l'information est reçue." },
      { ar: "هِلَال", translit: "hilâl", def: "La nouvelle lune : le fin croissant qui annonce le début d'un mois." }
    ],
    quiz: [
      { q: "Combien de témoins faut-il, selon l'avis répandu ?", choix: ["Deux", "Quarante", "Un seul", "Quatre"], bonne: 0, explication: "« إلَّا بِشَهَادَةِ رَجُلَيْنِ حُرَّيْنِ مُسْلِمَيْنِ عَدْلَيْنِ » (al-Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Tu as vu la lune de tes propres yeux. Que fais-tu ?", choix: ["Tu attends deux témoins", "Tu jeûnes", "Tu jeûnes un jour sur deux", "Tu ne jeûnes pas"], bonne: 1, explication: "« وَأَمَّا مَنْ رَآهُ فَإِنَّهُ يَلْزَمُهُ الصَّوْمُ » (al-Ḥaṭṭāb)." },
      { q: "Qui acceptait le témoignage d'un homme et d'une femme ?", choix: ["Al-Dardīr", "Khalīl", "Saḥnūn", "Ashhab"], bonne: 3, explication: "« فَلَا يَثْبُتُ بِشَهَادَةِ رَجُلٍ وَامْرَأَةٍ خِلَافًا لِأَشْهَبَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Noura entend deux hommes dignes de confiance dire à sa voisine qu'ils ont vu la lune du ramadan. Ils ne lui ont pas parlé, à elle. Doit-elle jeûner ?", choix: ["Non, ils ne lui ont rien dit", "Non, il faut un juge", "Oui", "Seulement si sa voisine jeûne"], bonne: 2, explication: "« أَوْ سَمِعَهُمَا يُخْبِرَانِ غَيْرَهُ وَجَبَ عَلَيْهِ الصَّوْمُ » (al-Dardīr) : les entendre le dire à quelqu'un d'autre suffit." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "381-383" },
    alertes: [
      "Les conditions des témoins (hommes, libres) sont rapportées telles qu'elles figurent dans les textes anciens.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 509–510 (Shamela 21604, pages 508–509) ; témoins : al-Kharashī et al-ʿAdawī (91/588–589) ; al-Mawwāq (21611/974) ; ʿUlaysh (21614/630)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-01-03",
    kitab: "saw", bab: "01", fasl: "01", ordre: 3,
    titre: "Même si le ciel était clair, dans une grande ville",
    titre_ar: "وَلَوْ بِصَحْوٍ بِمِصْرٍ",
    objectif: "Savoir si l'on croit deux témoins quand tout le monde regardait le même ciel.",
    matn: "وَلَوْ بِصَحْوٍ بِمِصْرٍ",
    regle_pratique: "Le ciel était clair, la ville est grande, et deux personnes seulement disent avoir vu la lune : on les croit, si elles sont dignes de confiance.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Imagine une grande ville, un soir sans un nuage. Des milliers de gens cherchent la lune. Deux seulement affirment l'avoir vue. Bizarre, non ? C'est ce que pensait Saḥnūn : « Quel doute plus grand que celui-là ? » Il refusait donc leur témoignage. Khalīl écrit « même si » pour lui répondre. Selon Mālik et ses compagnons, deux témoins de confiance suffisent, même dans ce cas. Un croissant très fin échappe à beaucoup : certains le voient, d'autres non. Al-Ḥaṭṭāb remarque d'ailleurs que Saḥnūn n'a jamais dit combien il lui en fallait. Quand le ciel est couvert, ou que l'endroit est petit, tout le monde est d'accord : deux suffisent.",
    aqwal: [
      { auteur: "Mālik et ses compagnons, à première vue (al-Lakhmī, par al-Mawwāq)", avis: "Deux témoins suffisent, même par ciel clair dans une grande ville.", statut: "non_precise" },
      { auteur: "Saḥnūn (par al-Ḥaṭṭāb)", avis: "On les refuse si personne d'autre ne confirme.", statut: "qawl" },
      { auteur: "Ibn Bashīr (par al-Dasūqī)", avis: "On les refuse si tous regardaient au même endroit ; on les accepte s'ils regardaient ailleurs.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « كَمَا هُوَ قَوْلُ مَالِكٍ وَأَصْحَابِهِ » (al-Dasūqī). Ibn Rushd y lit le sens apparent de la Mudawwana.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Un soir d'été, la moitié d'une grande ville est sur les toits. Le ciel est pur. Deux enseignants, connus pour leur sérieux, disent avoir vu le croissant quelques instants. Personne d'autre ne l'a vu. Leur témoignage est reçu, et la ville jeûne le lendemain.",
    erreurs_frequentes: [
      "Refuser deux témoins sûrs, parce que l'on n'a rien vu soi-même."
    ],
    termes: [
      { ar: "عَدْل", translit: "ʿadl", def: "Témoin digne de foi : musulman droit, dont l'information est reçue." }
    ],
    quiz: [
      { q: "Ciel clair, grande ville, deux témoins de confiance. Suffisent-ils, selon Mālik et ses compagnons ?", choix: ["Oui", "Non", "Non, il en faut dix", "Seulement s'il y a des nuages"], bonne: 0, explication: "« وَالظَّاهِرُ مِنْ قَوْلِ مَالِكٍ وَأَصْحَابِهِ الْجَوَازُ » (al-Lakhmī, par al-Mawwāq)." },
      { q: "Qui les refusait ?", choix: ["Mālik", "Ibn Rushd", "Saḥnūn", "Al-Dardīr"], bonne: 2, explication: "« لَا تُقْبَلُ شَهَادَةُ الشَّاهِدَيْنِ إذَا لَمْ يَشْهَدْ غَيْرُهُمَا فِي الْمِصْرِ الْكَبِيرِ وَالصَّحْوِ » (Saḥnūn, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le ciel est couvert sur la petite ville de Paul. Deux témoins sûrs ont vu la lune dans une éclaircie. Y a-t-il un désaccord ?", choix: ["Oui, Mālik les refuse", "Non, tous les acceptent", "Oui, il en faut quatre", "Oui, Saḥnūn les refuse"], bonne: 1, explication: "Saḥnūn ne les refusait que « فِي الْمِصْرِ الْكَبِيرِ وَالصَّحْوِ » : dans une grande ville, par ciel clair." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "383" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 510 (Shamela 21604, page 509) ; témoins : al-Kharashī et al-ʿAdawī (91/589) ; al-Mawwāq (21611/976) ; ʿUlaysh (21614/630–631)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-01-04",
    kitab: "saw", bab: "01", fasl: "01", ordre: 4,
    titre: "Mais trente jours après, le ciel est clair et personne ne voit la lune : on ne croit plus les deux témoins",
    titre_ar: "فَإِنْ لَمْ يُرَ بَعْدَ ثَلَاثِينَ صَحْوًا كُذِّبَا",
    objectif: "Savoir que faire si la lune de la fête n'apparaît pas après trente jours de jeûne.",
    matn: "فَإِنْ لَمْ يُرَ بَعْدَ ثَلَاثِينَ صَحْوًا كُذِّبَا",
    regle_pratique: "Tu as jeûné trente jours sur la parole de deux témoins. Le soir, le ciel est clair et personne ne voit la nouvelle lune : ils s'étaient trompés. Tu jeûnes encore le lendemain.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Trente jours ont passé. La nouvelle lune doit être là, bien visible. Or le ciel est pur, et l'on ne voit rien. Un mois ne peut pas durer trente et un jours : c'est donc le premier jour qui était faux. On ne croit plus les deux témoins, et le ramadan continue un jour. Mālik était sévère : « Ces deux-là sont de mauvais témoins. » Et s'ils jurent, ce soir-là, voir la lune ? On ne les écoute pas : ils pourraient vouloir sauver leur première parole. Il faut deux conditions : un ciel clair, et personne d'autre qu'eux qui voie la lune. S'il y a des nuages, on ne peut rien leur reprocher : le mois est complet, et c'est la fête.",
    aqwal: [
      { auteur: "Mālik (par al-Ḥaṭṭāb)", avis: "Interrogé sur un cas semblable, au mois de chaʿbân : ce sont de mauvais témoins.", statut: "non_precise" },
      { auteur: "Ibn Ghāzī (par al-Dasūqī)", avis: "On cesse de les croire dans tous les cas, quel que soit le ciel le premier soir, et même dans un petit village.", statut: "qawl" },
      { auteur: "Les commentateurs d'Ibn al-Ḥājib (par al-Dasūqī)", avis: "Seulement s'ils avaient dit voir la lune par ciel clair, dans une grande ville ; al-Dasūqī dit qu'al-Ḥaṭṭāb a choisi cet avis.", statut: "qawl" }
    ],
    muatamad: "Confirmé : par ciel clair, on ne les croit plus, et ce qu'ils disent après trente jours ne compte pas, « لِاتِّهَامِهِمَا عَلَى تَرْوِيجِ شَهَادَتِهِمَا » (al-Dardīr). ʿUlaysh : « وَصِيمَ الْيَوْمُ الْحَادِي وَالثَّلَاثُونَ وُجُوبًا ».",
    tarjih_hattab: "S'ils avaient vu la lune entre les nuages, ou dans un petit lieu, al-Ḥaṭṭāb est plus doux : « فَيُحْمَلُ أَمْرُهُمَا عَلَى السَّدَادِ », on leur garde sa confiance.",
    tanbihat: [
      "Le jeûne des trente jours reste valable, avec l'intention prise au début du mois : on avait une excuse (al-Dasūqī).",
      "Al-Ḥaṭṭāb raconte, d'après son père, une année où des gens avaient annoncé trop tôt le mois du pèlerinage. Beaucoup de pèlerins sont restés à ʿArafa deux jours de suite, et leur pèlerinage a été sauvé."
    ],
    divergences: [
      "Le premier soir, le ciel était couvert, ou le lieu petit : faut-il aussi cesser de les croire ? Al-Ḥaṭṭāb penche pour non, Ibn Ghāzī dit oui. Al-Dardīr ne fait pas la différence."
    ],
    exemple: "Hugo a jeûné trente jours. Le soir du trentième, le ciel est sans nuage au-dessus de sa ville. Des centaines de gens cherchent la lune, sans la trouver. Les deux témoins du début disent la voir. On ne les suit pas : Hugo jeûne un jour de plus.",
    erreurs_frequentes: [
      "S'arrêter de jeûner après trente jours, par ciel clair, alors que personne n'a vu la lune et que le début du mois reposait sur deux témoins.",
      "Croire qu'il faut refaire les trente jours."
    ],
    termes: [
      { ar: "عَدْل", translit: "ʿadl", def: "Témoin digne de foi : musulman droit, dont l'information est reçue." },
      { ar: "هِلَال", translit: "hilâl", def: "La nouvelle lune : le fin croissant qui annonce le début d'un mois." }
    ],
    quiz: [
      { q: "Trente jours après l'annonce de deux témoins, le ciel est clair et personne ne voit la lune. Que fait-on ?", choix: ["On jeûne encore un jour", "On refait tout le mois", "On jeûne trois jours de plus", "On fête la fin du mois"], bonne: 0, explication: "« وَصِيمَ الْيَوْمُ الْحَادِي وَالثَّلَاثُونَ وُجُوبًا » (ʿUlaysh)." },
      { q: "Et si le ciel est couvert ce soir-là ?", choix: ["On cesse de croire les témoins", "On jeûne encore un jour", "On attend une éclaircie", "Le mois est complet : c'est la fête"], bonne: 3, explication: "« أَوْ لَمْ يَرَهُ أَحَدٌ وَكَانَتْ السَّمَاءُ غَيْمًا لَمْ يُكَذَّبَا » (al-Dasūqī) : on continue de les croire." },
      { q: "Les deux témoins du début disent voir la lune, eux seuls. Les croit-on ?", choix: ["Un sur deux", "Non", "Oui", "Oui, s'ils jurent"], bonne: 1, explication: "« لِاتِّهَامِهِمَا عَلَى تَرْوِيجِ شَهَادَتِهِمَا » (al-Dardīr) : ils pourraient défendre leur première parole." },
      { q: "Mise en situation : les témoins s'étaient trompés, et Selma a déjà jeûné trente jours. Que vaut son jeûne ?", choix: ["Il reste valable", "Seule la moitié compte", "Elle doit expier", "Il est perdu"], bonne: 0, explication: "« وَالنِّيَّةُ أَوَّلَ الشَّهْرِ مَعَ التَّكْذِيبِ صَحِيحَةً لِلْعُذْرِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "383" },
    alertes: [
      "Texte : le « ص » de Mawāhib porte « لَمْ يَرَ » et « كَذِبَا » ; lire « لَمْ يُرَ », « on ne l'a pas vue », et « كُذِّبَا », « on ne les croit plus » (n° 1819).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 510 (Shamela 21604, page 509) ; témoins : al-Kharashī et al-ʿAdawī (91/589) ; al-Mawwāq (21611/976–977) ; ʿUlaysh (21614/631–632)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-01-05",
    kitab: "saw", bab: "01", fasl: "01", ordre: 5,
    titre: "Ou quand un grand nombre de personnes l'ont vue",
    titre_ar: "أَوْ مُسْتَفِيضَةٍ",
    objectif: "Savoir quand le grand nombre remplace les deux témoins.",
    matn: "أَوْ مُسْتَفِيضَةٍ",
    regle_pratique: "Un grand nombre de personnes ont vu la lune de leurs yeux, et il est impossible qu'elles se soient toutes entendues pour mentir : le ramadan commence. On ne vérifie pas qui elles sont.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Dans un gros village, tout le monde est dehors : hommes, femmes, gens connus ou non. Et beaucoup crient en même temps : « Elle est là ! » Va-t-on chercher deux témoins parmi eux ? Inutile. C'est ce que l'on appelle la vision مُسْتَفِيضَة (moustafîda), largement répandue. Sa force vient du nombre, et non de la qualité de chacun. Ici, la parole d'une femme pèse autant que celle d'un homme. Une condition, pourtant : chacun doit dire « je l'ai vue », et non « j'ai entendu dire qu'on l'a vue ». Mille personnes peuvent répéter la phrase d'une seule. Combien en faut-il ? Il n'y a pas de chiffre fixe : assez pour que l'on en soit sûr, ou presque.",
    aqwal: [
      { auteur: "Ibn ʿAbd al-Ḥakam (par al-Ḥaṭṭāb)", avis: "Il faut un groupe qui ne peut pas s'être entendu pour mentir, hommes et femmes ; on n'a pas besoin de juger chacun.", statut: "non_precise" },
      { auteur: "Khalīl, dans at-Tawḍīḥ, et Ibn ʿAbd as-Salām (par al-Dasūqī)", avis: "Il suffit que l'on en soit sûr, ou presque, même s'ils sont moins nombreux.", statut: "rajih" }
    ],
    muatamad: "Confirmé : il faut un groupe « لَا يُمْكِنُ تَوَاطُؤُهُمْ عَادَةً عَلَى الْكَذِبِ », qui ne peut pas s'être entendu pour mentir (al-Dardīr). Sur le nombre, al-ʿAdawī retient la définition plus souple : que l'on en soit sûr, ou presque.",
    tarjih_hattab: "Al-Ḥaṭṭāb retient qu'il faut un groupe qui donne la certitude, ou presque : « وَإِنْ لَمْ يَبْلُغُوا عَدَدَ التَّوَاتُرِ », même sans atteindre le nombre d'une transmission de masse.",
    tanbihat: [
      "Al-ʿAdawī précise qu'ils ne sont jamais moins de cinq, et que cinq ne suffisent pas toujours."
    ],
    divergences: [
      "Un groupe formé seulement de femmes et d'esclaves (droit ancien) : al-ʿAdawī dit qu'il ne suffit pas, d'après al-Ḥaṭṭāb. Al-Dardīr dit seulement qu'ils n'ont pas besoin d'être tous des hommes, libres et connus pour leur droiture."
    ],
    exemple: "À la sortie de la prière du soir, des dizaines de familles sur la plage montrent la lune du doigt. Chacun la voit. Marwa appelle son frère, qui habite plus loin : « Nous sommes des dizaines à l'avoir vue. » Pour ceux de la plage, le ramadan est là.",
    erreurs_frequentes: [
      "Prendre pour un grand nombre de témoins une seule nouvelle partagée des milliers de fois.",
      "Vouloir vérifier la réputation de chacun, quand des dizaines de personnes ont vu la lune."
    ],
    termes: [
      { ar: "مُسْتَفِيضَة", translit: "moustafîda", def: "Vision largement répandue : un groupe si nombreux a vu la lune que l'on en est sûr, ou presque." },
      { ar: "تَوَاتُر", translit: "tawâtour", def: "Transmission de masse : nombre d'informateurs tel qu'on ne peut pas les supposer d'accord pour mentir." }
    ],
    quiz: [
      { q: "Que faut-il pour que le grand nombre suffise ?", choix: ["Qu'un juge les ait choisis", "Qu'ils soient tous de la même famille", "Que chacun ait lu la nouvelle", "Que chacun ait vu la lune lui-même"], bonne: 3, explication: "« كُلُّ وَاحِدٍ مِنْهُمْ يُخْبِرُ عَنْ نَفْسِهِ أَنَّهُ رَأَى الْهِلَالَ » (al-Dardīr)." },
      { q: "Dans ce cas, le témoignage des femmes compte-t-il ?", choix: ["Non", "Seulement s'il y a un juge", "Oui", "Seulement à deux contre un"], bonne: 2, explication: "« فَيَرَاهُ الرِّجَالُ وَالنِّسَاءُ » (Ibn ʿAbd al-Ḥakam, par al-Ḥaṭṭāb)." },
      { q: "Faut-il un nombre précis ?", choix: ["Oui, douze", "Non : assez pour en être sûr, ou presque", "Oui, quarante", "Oui, cent"], bonne: 1, explication: "« وَأَنَّهُ لَا بُدَّ مِنْ جَمَاعَةٍ يَحْصُلُ بِهِمْ الْعِلْمُ أَوْ الظَّنُّ الْقَرِيبُ مِنْهُ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Théo reçoit cinquante fois le même message : « Il paraît qu'on a vu la lune. » Personne ne dit l'avoir vue. Est-ce le grand nombre dont parle la règle ?", choix: ["Oui, si le message est récent", "Oui, à partir de trente messages", "Non", "Oui, ils sont cinquante"], bonne: 2, explication: "« إذْ يُحْتَمَلُ كَوْنُهُ أَصْلَهُ عَنْ وَاحِدٍ » (ʿUlaysh) : tout peut venir d'une seule personne." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "383-384" },
    alertes: [
      "Texte : le « ص » de Mawāhib porte « مُسْتَفِيضَةٌ » ; lire « مُسْتَفِيضَةٍ », comme chez ʿUlaysh : « ou par une vision répandue » (n° 1820).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 510 (Shamela 21604, page 509) ; témoins : al-Kharashī et al-ʿAdawī (91/589–590) ; al-Mawwāq (21611/977–978) ; ʿUlaysh (21614/632–633)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-01-06",
    kitab: "saw", bab: "01", fasl: "01", ordre: 6,
    titre: "La nouvelle, bien transmise, vaut pour tous les pays",
    titre_ar: "وَعَمَّ إنْ نُقِلَ بِهِمَا عَنْهُمَا",
    objectif: "Savoir si la lune vue dans un autre pays compte pour toi.",
    matn: "وَعَمَّ إنْ نُقِلَ بِهِمَا عَنْهُمَا",
    regle_pratique: "La lune a été vue dans un autre pays et la nouvelle t'arrive de façon sûre : tu jeûnes aussi, que ce pays soit proche ou loin. Pour les pays très éloignés, plusieurs savants disent non.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "La lune se lève-t-elle pour tous le même soir ? Pas toujours. Le lieu et l'heure de son apparition, les مَطَالِع (matâliʿ), changent d'un pays à l'autre. Faut-il en tenir compte ? Khalīl répond en un mot : « elle vaut pour tous ». Dès que la nouvelle est sûre, tous ceux qui la reçoivent jeûnent. Al-Dardīr le dit clairement : ni la distance ni la différence de lever n'y changent rien. Ibn ʿAbd al-Barr pose une limite : pour des pays très éloignés, comme l'Andalousie et le Khorassan, en Asie, il dit que les savants sont d'accord pour ne pas étendre la règle. Et qu'est-ce qu'une nouvelle sûre ? Deux personnes de confiance la rapportent, ou un grand nombre. Si un juge a déjà décidé, une seule personne de confiance suffit pour te l'apprendre.",
    aqwal: [
      { auteur: "Avis répandu de l'école (al-Ḥaṭṭāb)", avis: "La décision vaut pour tous ceux à qui elle est transmise, quel que soit le juge qui l'a prise.", statut: "mashhur" },
      { auteur: "ʿAbd al-Malik ibn al-Mājishūn (par al-Ḥaṭṭāb)", avis: "La décision d'un juge local ne vaut que pour les gens de son ressort.", statut: "qawl" },
      { auteur: "Ibn ʿAbd al-Barr (par Ibn ʿArafa, cité par al-Ḥaṭṭāb)", avis: "Elle ne s'étend pas aux pays très éloignés ; il dit que les savants sont d'accord là-dessus.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « سَائِرَ الْبِلَادِ قَرِيبًا أَوْ بَعِيدًا » (al-Dardīr), sans regarder si la lune se lève au même moment. Sur les pays très éloignés, al-Dardīr ne dit rien ; al-Dasūqī pense qu'il a pu vouloir dire « loin, mais pas très loin ».",
    tarjih_hattab: null,
    tanbihat: [
      "La nouvelle vient directement des deux témoins, sans décision d'un juge : une seule personne ne suffit pas pour la rapporter (Ibn ʿAbd as-Salām). Elle vient d'un juge, ou d'une foule qui a vu la lune : une seule personne de confiance suffit (Ibn Rushd). Al-Dardīr dit la même chose."
    ],
    divergences: [
      "Pays très éloignés : ʿUlaysh les exclut nettement, « قَرِيبًا أَوْ بَعِيدًا لَا جِدًّا » ; al-Dasūqī rapporte qu'Ibn ʿArafa approuve cette limite.",
      "Deux témoins sans décision d'un juge : al-Kharashī et al-ʿAdawī disent que leur nouvelle ne s'étend pas aux autres pays ; al-Dardīr rejette cet avis."
    ],
    exemple: "Dans le pays de Camille, le ciel est couvert. Dans le pays voisin, la lune a été vue, et l'autorité religieuse l'a annoncé. Une amie digne de confiance l'apprend et lui téléphone. Selon l'avis retenu, Camille jeûne le lendemain.",
    erreurs_frequentes: [
      "Suivre une rumeur dont on ne connaît pas la source.",
      "Dire que tous les savants malikites sont d'accord pour les pays très éloignés."
    ],
    termes: [
      { ar: "مَطَالِع", translit: "matâliʿ", def: "Les lieux et les moments où la lune se lève, qui changent d'un pays à l'autre." },
      { ar: "مُسْتَفِيضَة", translit: "moustafîda", def: "Vision largement répandue : un groupe si nombreux a vu la lune que l'on en est sûr, ou presque." }
    ],
    quiz: [
      { q: "La lune est vue dans un pays voisin, et la nouvelle est sûre. Que fais-tu, selon Khalīl et al-Dardīr ?", choix: ["Tu attends de la voir chez toi", "Tu jeûnes aussi", "Tu ne jeûnes que si tu y as de la famille", "Tu jeûnes deux jours plus tard"], bonne: 1, explication: "« سَائِرَ الْبِلَادِ قَرِيبًا أَوْ بَعِيدًا » (al-Dardīr)." },
      { q: "La lune ne se lève pas au même moment dans les deux pays. Qu'en dit al-Dardīr ?", choix: ["On jeûne la moitié du mois", "Il faut dix témoins", "Cela ne change rien", "Chacun suit son propre ciel"], bonne: 2, explication: "« وَلَا يُرَاعَى فِي ذَلِكَ مَسَافَةُ قَصْرٍ وَلَا اتِّفَاقُ الْمَطَالِعِ وَلَا عَدَمُهَا » (al-Dardīr)." },
      { q: "Que dit Ibn ʿAbd al-Barr des pays très éloignés ?", choix: ["La nouvelle ne s'y étend pas", "Il faut un voyage pour vérifier", "On y jeûne un jour de moins", "Elle s'y étend toujours"], bonne: 0, explication: "« وَأَجْمَعُوا عَلَى عَدَمِ لُحُوقِ حُكْمِ رُؤْيَةِ مَا بَعُدَ كَالْأَنْدَلُسِ مِنْ خُرَاسَانَ » (Ibn ʿAbd al-Barr, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : un juge a confirmé le début du mois dans la ville voisine. Un seul homme, digne de confiance, l'apprend à Lina. Est-ce assez ?", choix: ["Non, il faut deux hommes", "Non, elle doit voir la lune", "Oui", "Non, il faut un écrit"], bonne: 2, explication: "« وَلَوْ نَقَلَ الثُّبُوتَ عِنْدَ الْحَاكِمِ وَاحِدٌ عَلَى الرَّاجِحِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "384" },
    alertes: [
      "Texte : le « ص » porte « نَقَلَ » ; lire « نُقِلَ », « si elle est transmise » (n° 1819). Mawāhib (569/934) porte « مَا بَعْدَ » ; lire « مَا بَعُدَ », « ce qui est éloigné » (n° 1851).",
      "Aucun texte lu ne parle des annonces d'aujourd'hui (télévision, internet) : la fiche ne tranche pas ce point.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 510–511 (Shamela 21604, pages 509–510) ; témoins : al-Kharashī et al-ʿAdawī (91/590) ; al-Mawwāq (21611/976, 978–979) ; ʿUlaysh (21614/633–634)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-01-07",
    kitab: "saw", bab: "01", fasl: "01", ordre: 7,
    titre: "Une seule personne qui a vu la lune ne suffit pas",
    titre_ar: "لَا بِمُنْفَرِدٍ",
    objectif: "Savoir ce que vaut la parole d'une seule personne qui a vu la lune.",
    matn: "لَا بِمُنْفَرِدٍ",
    regle_pratique: "Une seule personne dit avoir vu la lune : cela ne suffit pas pour faire jeûner les autres, même si elle est très respectée. Mais elle, elle doit jeûner.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Un homme droit, que tout le monde estime, est sûr d'avoir vu le croissant. Personne d'autre ne l'a vu. Le croit-on menteur ? Pas du tout. Mais une décision qui engage tout un pays ne repose pas sur une seule paire d'yeux : on peut se tromper de bonne foi. Mālik ne laisse aucune porte ouverte : sur la parole d'un seul, on ne jeûne ni par devoir, ni par recommandation, ni par simple permission. Saḥnūn a cette phrase : « Même s'il était comme ʿUmar ibn ʿAbd al-ʿAzīz, je ne jeûnerais pas sur sa parole. » Il prend là le meilleur exemple de droiture qu'il connaisse. La règle vaut aussi pour un juge ou un calife qui serait seul à avoir vu la lune. Lui seul est tenu par ce qu'il a vu.",
    aqwal: [
      { auteur: "Avis de l'école (Ibn ʿArafa, par al-Ḥaṭṭāb)", avis: "La vision d'un seul ne compte pas pour les autres ; Ibn Ḥārith dit que tous en sont d'accord.", statut: "non_precise" },
      { auteur: "Mālik (al-Lakhmī, par al-Ḥaṭṭāb)", avis: "Il interdit que l'on jeûne sur la parole d'un seul.", statut: "non_precise" },
      { auteur: "Ibn al-Mājishūn (par al-Ḥaṭṭāb)", avis: "Il permet de jeûner quand un seul l'a vue.", statut: "qawl" }
    ],
    muatamad: "Confirmé : non, « وَلَوْ خَلِيفَةً أَوْ قَاضِيًا أَوْ أَعْدَلَ أَهْلِ الزَّمَانِ », même un calife, un juge ou l'homme le plus droit de son temps (al-Dardīr). Celui qui l'a vue doit jeûner, « فَإِنَّهُ يَجِبُ عَلَيْهِ قَطْعًا ».",
    tarjih_hattab: null,
    tanbihat: [
      "Quelqu'un rêve du Prophète, qui lui dit : « Cette nuit est la première du ramadan. » Personne ne jeûne pour cela, pas même lui : on ne retient pas bien ce que l'on entend en dormant (al-Qāḍī ʿIyāḍ).",
      "Il ne faut pas confondre voir et transmettre : une seule personne peut suffire pour t'apprendre qu'un juge a déjà décidé (fiche 06)."
    ],
    divergences: [
      "Les mots de Khalīl peuvent viser celui qui a vu la lune, ou celui qui transmet la nouvelle. Al-Ḥaṭṭāb examine les deux sens ; al-Dardīr et al-Dasūqī retiennent le premier.",
      "Une seule personne transmet la décision d'un juge : Khalīl, dans at-Tawḍīḥ, dit répandu qu'elle ne suffit pas ; Ibn Abī Zayd, Ibn Yūnus et Ibn Rushd disent qu'elle suffit, et al-Dardīr les suit."
    ],
    exemple: "Le vingt-neuvième soir, Bilal est seul sur une colline et voit le croissant. En ville, on ne le suit pas : personne d'autre ne l'a vu, et les responsables guettaient la lune. Le lendemain, Bilal jeûne. Ses voisins comptent le trentième jour de chaʿbân.",
    erreurs_frequentes: [
      "Jeûner parce qu'un homme très pieux, et lui seul, dit avoir vu la lune.",
      "Croire que celui qui l'a vue seul peut faire comme les autres et ne pas jeûner."
    ],
    termes: [
      { ar: "هِلَال", translit: "hilâl", def: "La nouvelle lune : le fin croissant qui annonce le début d'un mois." },
      { ar: "عَدْل", translit: "ʿadl", def: "Témoin digne de foi : musulman droit, dont l'information est reçue." }
    ],
    quiz: [
      { q: "Un homme très pieux est seul à avoir vu la lune. Les autres jeûnent-ils sur sa parole ?", choix: ["Oui, par recommandation", "Oui, s'il est juge", "Oui", "Non"], bonne: 3, explication: "« لَوْ كَانَ مِثْلُ عُمَرَ بْنِ عَبْدِ الْعَزِيزِ مَا صُمْت بِقَوْلِهِ وَلَا أَفْطَرْت » (Saḥnūn, par al-Ḥaṭṭāb)." },
      { q: "Et lui, que doit-il faire ?", choix: ["Choisir", "Jeûner la nuit", "Jeûner", "Faire comme les autres"], bonne: 2, explication: "« وَأَمَّا الرَّائِي فَإِنَّهُ يَجِبُ عَلَيْهِ قَطْعًا » (al-Dardīr)." },
      { q: "Quelqu'un apprend en rêve que le ramadan commence. Que fait-il ?", choix: ["Il prévient le juge", "Il n'en tient pas compte", "Il fait jeûner sa famille", "Il jeûne seul"], bonne: 1, explication: "« لَمْ يَصِحَّ بِذَلِكَ الصَّوْمُ لِصَاحِبِ الْمَنَامِ وَلَا لِغَيْرِهِ بِالْإِجْمَاعِ » (al-Qāḍī ʿIyāḍ, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le juge de la ville est seul à avoir vu la lune. Ses habitants doivent-ils jeûner ?", choix: ["Non, il est seul", "Oui, sauf les malades", "Oui, le matin seulement", "Oui, il est juge"], bonne: 0, explication: "« وَلَوْ خَلِيفَةً أَوْ قَاضِيًا » (al-Dardīr) : même un juge ne compte que pour un." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "384-385" },
    alertes: [
      "La qualification traduit « مَنَعَ مَالِكٌ » : Mālik interdit de jeûner le ramadan sur la parole d'un seul. Pour un lieu où personne ne guette la lune, voir la fiche 08.",
      "Texte : Mawāhib (569/934) porte « لَغْوٌ رُؤْيَةُ الْعَدْلِ » ; lire « لَغْوُ رُؤْيَةِ الْعَدْلِ », « ne pas tenir compte de ce qu'a vu un seul » (n° 1852).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 510–511 (Shamela 21604, pages 509–510) ; témoins : al-Kharashī et al-ʿAdawī (91/590) ; al-Mawwāq (21611/974–976) ; ʿUlaysh (21614/634)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-01-08",
    kitab: "saw", bab: "01", fasl: "01", ordre: 8,
    titre: "Sauf pour les siens, et là où personne ne s'occupe de guetter la lune",
    titre_ar: "إلَّا كَأَهْلِهِ وَمَنْ لَا اعْتِنَاءَ لَهُمْ بِأَمْرِهِ",
    objectif: "Savoir quand la parole d'une seule personne suffit.",
    matn: "إلَّا كَأَهْلِهِ وَمَنْ لَا اعْتِنَاءَ لَهُمْ بِأَمْرِهِ",
    regle_pratique: "Là où tu vis, personne n'est chargé de guetter la lune : une seule personne de confiance qui l'a vue suffit, homme ou femme. Tu jeûnes sur sa parole.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Voir la fiche 11 : ceux qui devaient la suivre et ont mangé rattrapent et expient."
    },
    explication: "La règle des deux témoins suppose quelqu'un pour les entendre : un juge, ou un groupe qui s'occupe de la question. Et là où il n'y a personne ? Un hameau perdu, un pays où nul ne suit la lune. On ne va pas laisser les gens sans réponse. La parole d'un seul suffit alors, comme une information et non plus comme un témoignage. Voilà pourquoi une femme peut l'annoncer aussi bien qu'un homme. La condition : qu'on la sache honnête, et que l'on se fie à elle. Khalīl ajoute « les siens », c'est-à-dire sa famille. Al-Dardīr précise que ces mots sont de trop. Si quelqu'un suit la question chez toi, la parole de ton mari ou de ton père, s'il est seul à avoir vu la lune, ne te suffit pas.",
    aqwal: [
      { auteur: "Avis répandu (al-Ḥaṭṭāb)", avis: "Là où personne ne s'occupe de la lune, un seul témoin de confiance suffit.", statut: "mashhur" },
      { auteur: "Saḥnūn, à première vue (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "Il faut deux témoins partout ; un commentateur, Bahrām, pense qu'il ne parlait pas de ce cas.", statut: "qawl" }
    ],
    muatamad: "Confirmé, avec une correction : la parole d'un seul compte « لِغَيْرِ الْمُعْتَنِي مُطْلَقًا », pour tous ceux qui vivent là où personne ne guette la lune, famille ou non. Elle ne compte pas pour les autres, même de sa famille (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb dit la même chose : ses proches ne le suivent que s'il n'y a personne pour s'occuper de la lune, « إذَا لَمْ يَكُنْ هُنَاكَ مَنْ يَعْتَنِي بِأَمْرِ الْهِلَالِ ».",
    tanbihat: [
      "Dans certaines villes, on allumait des lampes en haut des minarets une fois le mois confirmé. Celui qui les voit de loin doit jeûner : ce n'est plus la parole d'un seul, mais le signe d'une décision (al-Ḥaṭṭāb).",
      "« Personne ne s'en occupe » : il n'y a pas d'autorité, ou bien elle néglige la question (at-Tawḍīḥ)."
    ],
    divergences: [
      "Khalīl écrit « sauf pour les siens et ceux qui ne s'en occupent pas ». Al-Dardīr aurait préféré : « sauf ceux qui ne s'en occupent pas »."
    ],
    exemple: "Inès travaille dans une station isolée, en montagne. Le réseau est coupé, et personne n'y suit le calendrier de la lune. Sa collègue Aminata, qu'elle sait sérieuse, voit le croissant. Le lendemain, Inès jeûne sur sa parole.",
    erreurs_frequentes: [
      "Suivre un proche qui a vu la lune tout seul, alors que des responsables s'en occupent dans la ville.",
      "Croire que seule la parole d'un homme compte dans ce cas."
    ],
    termes: [
      { ar: "عَدْل", translit: "ʿadl", def: "Témoin digne de foi : musulman droit, dont l'information est reçue." },
      { ar: "هِلَال", translit: "hilâl", def: "La nouvelle lune : le fin croissant qui annonce le début d'un mois." }
    ],
    quiz: [
      { q: "Personne ne s'occupe de la lune là où tu vis. Combien de personnes de confiance suffisent ?", choix: ["Une foule", "Une", "Quatre", "Deux"], bonne: 1, explication: "« فَإِنَّ الْمَشْهُورَ حِينَئِذٍ ثُبُوتُ الْهِلَالِ بِرُؤْيَةِ الْعَدْلِ الْوَاحِدِ » (al-Ḥaṭṭāb)." },
      { q: "Dans ce cas, la parole d'une femme suffit-elle ?", choix: ["Oui, si on la sait digne de confiance", "Non", "Seulement pour sa famille", "Oui, avec un homme"], bonne: 0, explication: "« وَلَوْ عَبْدًا أَوْ امْرَأَةً » (al-Dardīr) : même un esclave (droit ancien) ou une femme." },
      { q: "Dans ta ville, des responsables guettent la lune. Ton père est seul à l'avoir vue. Dois-tu jeûner sur sa parole, selon l'avis retenu ?", choix: ["Oui, si tu habites chez lui", "Oui, un jour sur deux", "Oui, c'est ton père", "Non"], bonne: 3, explication: "« إنَّمَا يَلْزَمُ أَهْلَهُ الصَّوْمُ بِرُؤْيَتِهِ إذَا لَمْ يَكُنْ هُنَاكَ مَنْ يَعْتَنِي بِأَمْرِ الْهِلَالِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : quelques familles vivent dans un désert, loin de tout. Une bergère honnête voit la lune du ramadan. Que font-elles ?", choix: ["Elles envoient quelqu'un en ville", "Elles jeûnent", "Seul son mari jeûne", "Elles attendent une seconde personne"], bonne: 1, explication: "« لِغَيْرِ الْمُعْتَنِي مُطْلَقًا » (al-Dardīr) : là où personne ne s'en occupe, sa parole suffit." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "385-386" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 511 (Shamela 21604, page 510) ; témoins : al-Kharashī et al-ʿAdawī (91/590) ; al-Mawwāq (21611/975–976, 978–979) ; ʿUlaysh (21614/634)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-315 */
  /* Unité 316 — saw-01-01-09 à -15 : celui qui a vu la lune seul, le calcul, la lune de la fête */
  {
    id: "saw-01-01-09",
    kitab: "saw", bab: "01", fasl: "01", ordre: 9,
    titre: "Celui qui a vu la lune doit le signaler à l'autorité",
    titre_ar: "وَعَلَى عَدْلٍ أَوْ مَرْجُوٍّ رَفْعُ رُؤْيَتِهِ",
    objectif: "Savoir à qui dire que l'on a vu la lune du ramadan.",
    matn: "وَعَلَى عَدْلٍ أَوْ مَرْجُوٍّ رَفْعُ رُؤْيَتِهِ",
    regle_pratique: "Tu as vu la lune du ramadan : dis-le à l'autorité qui s'en occupe, même si tu es seul et même si l'on ne te connaît pas. C'est une obligation. Et toi, tu jeûnes, quelle que soit sa réponse.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Tu es sûr d'avoir vu le croissant, mais tu es seul. À quoi bon en parler, puisqu'il faut deux témoins ? Justement : quelqu'un d'autre l'a peut-être vu, et se dit la même chose. Si chacun se tait, personne ne jeûnera à temps. Mālik demande donc de prévenir l'imam : « Peut-être un autre l'a-t-il vue avec lui. » Khalīl cite deux personnes : le témoin connu pour sa droiture, et celui que l'on ne connaît pas encore, مَجْهُولُ الْحَالِ (majhoûlou l-ḥâl), mais que quelqu'un pourrait recommander. Et si cet inconnu sait qu'il a un défaut qui ferait écarter sa parole ? Il prévient quand même. À l'autorité de juger, et non à lui.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Celui qui voit seul la lune le signale à l'imam. Si l'on refuse sa parole, il jeûne pour lui-même.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Celui dont on pourrait accepter la parole doit le signaler, même s'il se connaît un défaut.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est obligatoire pour le témoin droit et pour l'inconnu, « بِأَنْ كَانَ مَجْهُولَ الْحَالِ » (al-Dardīr). Al-Dasūqī dit que tous en sont d'accord.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb n'a trouvé aucun désaccord sur celui qui se connaît un défaut. Il rapporte qu'un autre savant, faute d'avoir vu la parole d'Ashhab, croyait la question discutée."
    ],
    divergences: [],
    exemple: "Le vingt-neuvième soir de chaʿbân, Maël voit le croissant depuis son balcon. Il vient d'arriver dans la ville, personne ne le connaît. Il appelle quand même la mosquée chargée de l'annonce. Une heure plus tôt, une autre personne avait appelé : ils sont maintenant deux.",
    erreurs_frequentes: [
      "Se taire, parce que l'on pense être le seul.",
      "Attendre la réponse de l'autorité pour savoir si l'on doit soi-même jeûner."
    ],
    termes: [
      { ar: "عَدْل", translit: "ʿadl", def: "Témoin digne de foi : musulman droit, dont l'information est reçue." },
      { ar: "مَجْهُولُ الْحَالِ", translit: "majhoûlou l-ḥâl", def: "Celui dont on ne sait s'il est droit ou pervers (al-Dardīr)." }
    ],
    quiz: [
      { q: "Tu es seul à avoir vu la lune du ramadan. Que fais-tu d'abord ?", choix: ["Tu cherches un deuxième témoin avant de parler", "Tu te tais", "Tu le signales à l'autorité", "Tu attends le lendemain"], bonne: 2, explication: "« أَيْ يَجِبُ عَلَى كُلٍّ أَنْ يُخْبِرَ الْحَاكِمَ بِأَنَّهُ رَأَى الْهِلَالَ » (al-Dardīr)." },
      { q: "Pourquoi le dire, si tu es seul ?", choix: ["Pour que l'on jeûne sur ta seule parole", "Un autre l'a peut-être vue aussi", "Pour être récompensé en argent", "Pour ne pas avoir à jeûner"], bonne: 1, explication: "« لَعَلَّ غَيْرَهُ رَآهُ مَعَهُ فَتَجُوزُ شَهَادَتُهُمَا » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : Clara a prévenu l'autorité, qui n'a trouvé aucun autre témoin et n'annonce rien. Que fait Clara le lendemain ?", choix: ["Elle jeûne la moitié du jour", "Elle fait comme les autres", "Elle jeûne", "Elle fait jeûner ses voisins"], bonne: 2, explication: "« رَدَّ الْإِمَامُ شَهَادَتَهُ وَلَزِمَهُ الصَّوْمُ فِي نَفْسِهِ » (Mālik, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "386-387" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 511 (Shamela 21604, page 510) ; témoins : al-Kharashī et al-ʿAdawī (91/590) ; al-Mawwāq (21611/979–980) ; ʿUlaysh (21614/635)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-01-10",
    kitab: "saw", bab: "01", fasl: "01", ordre: 10,
    titre: "Même celui dont on n'accepterait pas le témoignage ?",
    titre_ar: "وَالْمُخْتَارُ وَغَيْرِهِمَا",
    objectif: "Savoir si une personne de mauvaise réputation doit signaler qu'elle a vu la lune.",
    matn: "وَالْمُخْتَارُ وَغَيْرِهِمَا",
    regle_pratique: "Tu sais que l'on n'acceptera pas ton témoignage, parce que tu as mauvaise réputation. Il est quand même recommandé de dire que tu as vu la lune. Et tu dois jeûner.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Voici un homme que tout le monde sait malhonnête. Il a vu la lune, vraiment. S'il le dit, on l'écartera. Alors, pourquoi se déplacer ? Parce que sa démarche peut réveiller les autres. Beaucoup hésitent à témoigner, de peur d'être les seuls. En apprenant que quelqu'un l'a dit, un témoin droit osera parler. Et si plusieurs personnes comme lui le disent, leur nombre finit par convaincre (fiche 05). Les mots de Khalīl font croire que c'est une obligation, et qu'al-Lakhmī l'aurait choisie. Al-Ḥaṭṭāb corrige : al-Lakhmī a choisi l'avis d'Ashhab, qui dit « recommandé ».",
    aqwal: [
      { auteur: "Ashhab, choisi par al-Lakhmī (par al-Ḥaṭṭāb)", avis: "C'est recommandé.", statut: "rajih" },
      { auteur: "Ibn ʿAbd al-Ḥakam (par al-Ḥaṭṭāb, d'après at-Tawḍīḥ)", avis: "C'est obligatoire.", statut: "qawl" },
      { auteur: "ʿAbd al-Wahhāb (par al-Mawwāq)", avis: "Il n'a pas à le signaler.", statut: "qawl" }
    ],
    muatamad: "Confirmé : recommandé pour lui, obligatoire pour les deux autres (fiche 09). « أَيْ بِنَدْبِ رَفْعِ الْفَاسِقِ بِخِلَافِ الْعَدْلِ وَمَجْهُولِ الْحَالِ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Le mot « choisi » (الْمُخْتَار) renvoie chez Khalīl à al-Lakhmī. Al-Ḥaṭṭāb signale qu'ici, le renvoi ne correspond pas à ce qu'al-Lakhmī a écrit."
    ],
    divergences: [
      "ʿAbd al-Wahhāb dispensait aussi les femmes et les esclaves (droit ancien) de le signaler. Al-Lakhmī juge l'avis contraire plus clair : réunis, leurs témoignages peuvent donner une certitude."
    ],
    exemple: "Régis sort de plusieurs affaires de vol, et tout le quartier le sait. Il voit le croissant du ramadan. Il va le dire, sans se faire d'illusions. On ne retient pas sa parole. Mais un voisin respecté, qui l'avait vu aussi et n'osait rien dire, se décide à témoigner.",
    erreurs_frequentes: [
      "Croire que celui dont on écarte la parole est dispensé de jeûner."
    ],
    termes: [
      { ar: "عَدْل", translit: "ʿadl", def: "Témoin digne de foi : musulman droit, dont l'information est reçue." }
    ],
    quiz: [
      { q: "Pour celui dont on sait la mauvaise conduite, signaler la lune est…", choix: ["sans aucun intérêt", "recommandé", "obligatoire", "interdit"], bonne: 1, explication: "« وَإِنَّمَا اخْتَارَ قَوْلَ أَشْهَبَ بِالنَّدْبِ » (al-Dardīr, sur al-Lakhmī)." },
      { q: "À quoi cela sert-il, si sa parole est écartée ?", choix: ["À rien", "À remplacer les deux témoins", "À le punir", "À encourager un témoin sûr à parler"], bonne: 3, explication: "« رُبَّمَا كَانَ سَبَبًا فِي تَنْشِيطِ مَنْ تُقْبَلُ شَهَادَتُهُ لِلرَّفْعِ لِلْحَاكِمِ » (al-ʿAdawī)." },
      { q: "Mise en situation : on n'a pas cru Franck, connu pour mentir. Il a pourtant vu la lune. Doit-il jeûner le lendemain ?", choix: ["Oui", "Seulement l'après-midi", "Non", "Seulement s'il trouve un autre témoin"], bonne: 0, explication: "« لِوُجُوبِ الصَّوْمِ عَلَيْهِ بِلَا نِزَاعٍ » (al-Dardīr) : chacun de ceux qui l'ont vue doit jeûner." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "387" },
    alertes: [
      "Texte : le « ص » de Mawāhib porte « وَغَيْرُهُمَا », et al-Dardīr « وَغَيْرِهَا » ; lire « وَغَيْرِهِمَا », « et sur d'autres qu'eux deux » (n° 1821).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 511 (Shamela 21604, page 510) ; témoins : al-Kharashī et al-ʿAdawī (91/590) ; al-Mawwāq (21611/980) ; ʿUlaysh (21614/635)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-01-11",
    kitab: "saw", bab: "01", fasl: "01", ordre: 11,
    titre: "Ils ont vu la lune et n'ont pas jeûné : ils rattrapent et expient ; s'ils se croyaient dispensés, deux lectures",
    titre_ar: "وَإِنْ أَفْطَرُوا فَالْقَضَاءُ وَالْكَفَّارَةُ إلَّا بِتَأْوِيلٍ فَتَأْوِيلَانِ",
    objectif: "Savoir ce que doit celui qui a vu la lune du ramadan et n'a pas jeûné.",
    matn: "وَإِنْ أَفْطَرُوا فَالْقَضَاءُ وَالْكَفَّارَةُ إلَّا بِتَأْوِيلٍ فَتَأْوِيلَانِ",
    regle_pratique: "Tu as vu la lune du ramadan et tu as mangé le lendemain : tu rattrapes ce jour et tu dois une expiation. C'est vrai même si tu croyais qu'être seul te dispensait.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Il reste devoir le jour et l'expiation."
    },
    explication: "Celui qui a vu la lune sait que le ramadan a commencé. Pour lui, il n'y a plus de doute. S'il mange, il rompt un jour de ramadan, avec les mêmes suites que pour tout le monde : rattraper le jour, et faire une كَفَّارَة (kaffâra), une expiation. Mais s'il s'est trompé de bonne foi ? Il s'est dit : « Personne ne jeûne, donc moi non plus. » Khalīl rapporte deux lectures de la Mudawwana. Pour l'une, son excuse est sérieuse : les autres ne jeûnaient vraiment pas. Pour l'autre, elle ne tient pas : il avait vu de ses yeux. ʿUlaysh le résume ainsi : après avoir vu, on n'a plus besoin d'explication. C'est cette lecture, la plus sévère, que l'école a retenue.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Il rattrape et il expie.", statut: "non_precise" },
      { auteur: "Avis répandu (al-Ḥaṭṭāb)", avis: "Il expie, même s'il se croyait dispensé.", statut: "mashhur" },
      { auteur: "Ashhab (par al-Mawwāq)", avis: "Il n'expie pas s'il se croyait dispensé.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَالْمُعْتَمَدُ وُجُوبُ الْكَفَّارَةِ » (al-Dardīr). Il ajoute que Khalīl aurait dû écrire : « ils rattrapent et expient, même s'ils se croyaient dispensés ».",
    tarjih_hattab: "Un homme a jeûné trente jours, seul. Le ciel est clair et personne ne voit la lune de la fête. Certains lui disaient de s'en tenir à ce qu'il avait vu, sans en parler. Al-Ḥaṭṭāb juge cet avis peu crédible : on cesse bien de croire deux témoins dans ce cas (fiche 04), alors un seul !",
    tanbihat: [
      "Il a prévenu l'autorité, on ne l'a pas cru, et il a mangé : il expie, sans discussion possible (fiche saw-01-05-09).",
      "Ceux qui devaient jeûner sur sa parole (fiche 08) et ont mangé expient aussi (al-Dardīr)."
    ],
    divergences: [],
    exemple: "Sabrina voit le croissant, seule. Le lendemain, sa famille compte encore un jour de chaʿbân et déjeune. « Puisque tout le monde mange… », se dit-elle, et elle se sert. Selon l'avis retenu, elle doit rattraper ce jour et faire une expiation.",
    erreurs_frequentes: [
      "Se croire dispensé parce que les autres ne jeûnent pas.",
      "Rattraper le jour et oublier l'expiation."
    ],
    termes: [
      { ar: "كَفَّارَة", translit: "kaffâra", def: "Expiation : acte imposé pour réparer certaines fautes, comme nourrir des pauvres ou jeûner." },
      { ar: "تَأْوِيلَانِ", translit: "ta'wîlâni", def: "« Deux interprétations » : deux façons dont les commentateurs ont compris un passage de la Mudawwana." }
    ],
    quiz: [
      { q: "Tu as vu la lune, et tu as mangé le lendemain sans raison. Que dois-tu ?", choix: ["Rattraper seulement", "Expier seulement", "Rattraper et expier", "Rien"], bonne: 2, explication: "« فَإِنْ أَفْطَرَ لَزِمَهُ الْقَضَاءُ وَالْكَفَّارَةُ » (Mālik, par al-Mawwāq)." },
      { q: "Tu pensais, de bonne foi, qu'être seul te dispensait. Que dit l'avis retenu ?", choix: ["Tu expies quand même", "Tu ne dois rien du tout", "Tu expies la moitié", "Tu n'expies pas"], bonne: 0, explication: "« وَالْمُعْتَمَدُ وُجُوبُ الْكَفَّارَةِ » (al-Dardīr)." },
      { q: "Pourquoi son excuse n'est-elle pas reçue ?", choix: ["Il mentait", "Il n'avait prévenu personne la veille", "Il avait vu la lune de ses yeux", "Il était en bonne santé"], bonne: 2, explication: "« لَيْسَ بَعْدَ الْعِيَانِ بَيَانٌ » (ʿUlaysh) : quand on a vu, il n'y a plus rien à expliquer." },
      { q: "Mise en situation : Karl a vu la lune et a prévenu l'autorité, qui ne l'a pas cru. Il en conclut qu'il peut manger. Que doit-il ?", choix: ["Rien, on ne l'a pas cru", "Une excuse à l'autorité", "Rattraper seulement", "Rattraper et expier"], bonne: 3, explication: "« إذْ رَدُّ الْحَاكِمِ يُصَيِّرُ التَّأْوِيلَ بَعِيدًا » (al-Dardīr) : le refus de l'autorité n'est pas une excuse." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "387" },
    alertes: [
      "Khalīl écrit « sauf s'ils se croyaient dispensés : alors, deux lectures ». L'avis retenu supprime cette exception.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 511–512 (Shamela 21604, pages 510–511) ; témoins : al-Kharashī et al-ʿAdawī (91/590) ; al-Mawwāq (21611/979–980) ; ʿUlaysh (21614/635)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-01-12",
    kitab: "saw", bab: "01", fasl: "01", ordre: 12,
    titre: "Le calcul des astres ne suffit pas",
    titre_ar: "لَا بِمُنَجِّمٍ",
    objectif: "Savoir si le calcul du mouvement de la lune peut fixer le début du ramadan.",
    matn: "لَا بِمُنَجِّمٍ",
    regle_pratique: "Le calcul ne fait pas commencer le ramadan : l'école demande que la lune soit vue, ou que le mois ait trente jours. Celui qui calcule ne s'appuie pas non plus sur son calcul pour lui-même.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "On sait calculer la course de la lune, et même les éclipses. Al-Qarāfī le disait déjà : ce calcul est sûr. Et l'on s'en sert pour les heures de prière. Alors, pourquoi pas pour le ramadan ? Voici sa réponse. Pour la prière, ce qui compte est un fait : le soleil est passé au milieu du ciel. Peu importe comment tu le sais. Pour le jeûne, ce qui compte n'est pas que la lune soit là, mais qu'on la voie. Le Prophète a dit : « Jeûnez quand vous voyez la lune. » Tant qu'on ne l'a pas vue, le signal n'est pas donné. Khalīl parle du مُنَجِّم (mounajjim) : ici, celui qui calcule la lumière et la position du croissant.",
    aqwal: [
      { auteur: "Avis répandu (al-Qarāfī, par al-Ḥaṭṭāb)", avis: "On ne tient pas compte du calcul.", statut: "mashhur" },
      { auteur: "Mālik, transmis par Ibn Nāfiʿ (par al-Ḥaṭṭāb)", avis: "On ne suit pas un imam qui se fonde sur le calcul.", statut: "non_precise" },
      { auteur: "Certains maîtres de Bagdad (Ibn Bazīza, par al-Ḥaṭṭāb)", avis: "Ils rapportent de Mālik qu'on peut s'y fier ; transmission isolée. Ibn ʿArafa ne la connaît chez aucun malikite.", statut: "shadh" },
      { auteur: "Muṭarrif ibn ash-Shikhkhīr (par al-Ḥaṭṭāb)", avis: "Quand le ciel est couvert, celui qui sait calculer peut suivre son calcul, pour lui seul.", statut: "qawl" }
    ],
    muatamad: "Confirmé : non, « لَا فِي حَقِّ غَيْرِهِ وَلَا فِي حَقِّ نَفْسِهِ », ni pour les autres ni pour soi (al-Dardīr) ; même si l'on a le sentiment qu'il dit vrai (al-Dasūqī).",
    tarjih_hattab: "Deux témoins sûrs ont vu la lune, et les calculs disent que c'est impossible. Pour al-Ḥaṭṭāb, les propos des savants de l'école montrent que l'on suit les témoins : « لَا يُلْتَفَتُ لِقَوْلِ أَهَّلِ الْحِسَابِ ». Il précise aussi qu'étudier ces calculs n'est pas interdit : ce n'est pas prétendre connaître l'inconnu.",
    tanbihat: [
      "Ibn Rushd déconseille de passer son temps à calculer quels mois auront vingt-neuf jours. Mais il recommande de connaître les étoiles pour trouver la direction de la prière et les heures de la nuit.",
      "Muṭarrif ibn ash-Shikhkhīr n'est pas le malikite Muṭarrif : il appartient à la génération qui a suivi les Compagnons du Prophète."
    ],
    divergences: [
      "As-Subkī et d'autres savants shāfiʿites refusent les témoins que le calcul contredit : le calcul est sûr, disent-ils, et un témoin peut se tromper."
    ],
    exemple: "Une application annonce : « La lune sera là demain soir. » Demain soir, le ciel est couvert, et aucune nouvelle sûre n'arrive. Pour l'école, l'application ne remplace pas les yeux : Nassim compte trente jours pour chaʿbân.",
    erreurs_frequentes: [
      "Croire que l'école refuse le calcul parce qu'elle le trouve faux.",
      "Étendre ce refus aux horaires de prière, où l'on admet le calcul."
    ],
    termes: [
      { ar: "مُنَجِّم", translit: "mounajjim", def: "Celui qui observe les astres ; ici, celui qui calcule la position et la lumière du croissant." },
      { ar: "هِلَال", translit: "hilâl", def: "La nouvelle lune : le fin croissant qui annonce le début d'un mois." }
    ],
    quiz: [
      { q: "Le calcul suffit-il à faire commencer le ramadan, selon l'avis répandu ?", choix: ["Oui, par temps couvert", "Non", "Oui", "Oui, s'il est fait par ordinateur"], bonne: 1, explication: "« وَالْمَشْهُورُ فِي الْمَذْهَبِ عَدَمُ اعْتِبَارِ الْحِسَابِ » (al-Qarāfī, par al-Ḥaṭṭāb)." },
      { q: "Pourquoi l'accepte-t-on pour les heures de prière ?", choix: ["Les prières sont plus courtes", "Le soleil ne bouge pas", "Par habitude", "Seul compte le fait que l'heure soit là"], bonne: 3, explication: "« فَمَنْ عَلِمَ شَيْئًا بِأَيِّ طَرِيقٍ لَزِمَهُ حُكْمُهُ » (al-Qarāfī, par al-Ḥaṭṭāb) : peu importe comment on sait que l'heure est venue." },
      { q: "Qu'est-ce qui déclenche le jeûne, selon al-Qarāfī ?", choix: ["Qu'une date soit publiée", "Que la lune soit vue", "Que la lune existe", "Que la nuit tombe"], bonne: 1, explication: "« بَلْ نَصَبَ رُؤْيَةَ الْهِلَالِ خَارِجًا عَنْ شُعَاعِ الشَّمْسِ هُوَ السَّبَبُ » (al-Qarāfī, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Édouard est astronome. Le ciel est couvert, mais son calcul dit que la lune est là. Que lui demande l'école ?", choix: ["De ne pas s'appuyer dessus, même pour lui", "De jeûner seul", "De faire jeûner sa ville", "De vérifier trois fois, puis de jeûner"], bonne: 0, explication: "« وَلَا يَجُوزَ لَهُ هُوَ أَنْ يَعْتَمِدَ عَلَى ذَلِكَ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "387-389" },
    alertes: [
      "Cette fiche expose l'avis des textes lus. Elle ne juge pas les décisions prises aujourd'hui par des autorités religieuses qui utilisent le calcul.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 512 (Shamela 21604, page 511) ; témoins : al-Kharashī et al-ʿAdawī (91/590–591) ; al-Mawwāq (21611/980–981) ; ʿUlaysh (21614/635–636)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-01-13",
    kitab: "saw", bab: "01", fasl: "01", ordre: 13,
    titre: "Voir seul la lune de la fin du ramadan : on ne mange pas devant les autres, sauf avec une excuse",
    titre_ar: "وَلَا يُفْطِرُ مُنْفَرِدٌ بِشَوَّالٍ وَلَوْ أَمِنَ الظُّهُورَ إلَّا بِمُبِيحٍ",
    objectif: "Savoir que faire quand on est seul à voir la lune de la fête.",
    matn: "وَلَا يُفْطِرُ مُنْفَرِدٌ بِشَوَّالٍ وَلَوْ أَمِنَ الظُّهُورَ إلَّا بِمُبِيحٍ",
    regle_pratique: "Tu es seul à avoir vu la lune qui termine le ramadan : ne mange pas ce jour-là, même en cachette, mais décide dans ton cœur que tu ne jeûnes pas. Si tu es malade ou en voyage, tu peux manger.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Celui qui a mangé devant les autres est repris. Al-Dasūqī dit de même de celui qui raconte qu'il ne jeûnait pas."
    },
    explication: "C'est une situation étrange. Tu as vu la lune de شَوَّال (chawwâl) : pour toi, le ramadan est fini. Et jeûner le jour de la fête est interdit. Mais tout le monde jeûne encore. Si l'on te voit manger, on te prendra pour quelqu'un qui méprise le ramadan. L'école concilie les deux. Dans ton cœur, tu n'as plus l'intention de jeûner : c'est obligatoire. Dehors, tu ne manges pas : tu protèges ta réputation. Et tout seul, porte fermée ? Non plus. On n'est jamais sûr de ne pas être vu, et l'intention suffit déjà. Une excuse visible change tout : le malade ou le voyageur mange, personne n'y trouvera à redire.",
    aqwal: [
      { auteur: "Mālik, Ibn al-Qāsim et Ashhab (par al-Mawwāq)", avis: "Il ne mange pas.", statut: "non_precise" },
      { auteur: "Mālik (par al-Ḥaṭṭāb)", avis: "Même s'il est sûr que personne ne le verra ; al-Ḥaṭṭāb dit : « c'est l'avis juste ».", statut: "rajih" },
      { auteur: "Ibn al-Jallāb (par al-Ḥaṭṭāb)", avis: "Il peut manger s'il est sûr de ne pas être vu.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "Ne plus avoir l'intention de jeûner est recommandé ; Ibn Rushd dit : obligatoire.", statut: "qawl" }
    ],
    muatamad: "Confirmé : il est interdit de manger, « خَوْفًا مِنْ التُّهْمَةِ بِالْفِسْقِ », de peur d'être mal jugé ; mais renoncer au jeûne dans son cœur est obligatoire, « لِأَنَّهُ يَوْمُ عِيدٍ » (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb tient pour l'avis juste qu'on ne mange pas, même sans risque d'être vu. Avec une excuse, il pense que manger devient obligatoire.",
    tanbihat: [
      "S'il peut manger au moment de l'aube ou du coucher du soleil, c'est bien : si on le surprend, on croira qu'il s'est trompé d'heure (at-Tawḍīḥ).",
      "Celui qui est seul au désert, en voyage, mange (Ibn al-Qāsim)."
    ],
    divergences: [
      "Avec une excuse, est-il obligé de manger ? Al-Ḥaṭṭāb et al-Kharashī disent oui. Al-Dasūqī rapporte une objection : l'intention suffit, puisqu'elle met déjà fin au jeûne."
    ],
    exemple: "Le vingt-neuvième soir du ramadan, Zoé voit nettement le croissant. Personne d'autre ne l'a vu, et l'on annonce un trentième jour. Le lendemain, elle décide dans son cœur qu'elle ne jeûne pas, mais elle ne mange rien. Le même jour, un voyageur seul sur une route du désert l'a vue lui aussi : lui mange.",
    erreurs_frequentes: [
      "Jeûner vraiment ce jour-là, avec l'intention, alors que l'on sait que c'est la fête.",
      "Raconter à tout le monde que l'on ne jeûne pas."
    ],
    termes: [
      { ar: "شَوَّال", translit: "chawwâl", def: "Le mois qui suit le ramadan ; son premier jour est celui de la fête." },
      { ar: "هِلَال", translit: "hilâl", def: "La nouvelle lune : le fin croissant qui annonce le début d'un mois." }
    ],
    quiz: [
      { q: "Tu es seul à avoir vu la lune de la fête. Peux-tu manger chez toi, porte fermée ?", choix: ["Oui, si tu as très faim", "Oui", "Oui, avant midi", "Non"], bonne: 3, explication: "« سَوَاءٌ خَافَ أَنْ يَظْهَرَ عَلَيْهِ أَوْ أَمِنَ مِنَ الظُّهُورِ عَلَيْهِ » (al-Ḥaṭṭāb) : que l'on risque ou non d'être vu." },
      { q: "Et dans ton cœur, que fais-tu ?", choix: ["Tu renonces au jeûne", "Tu gardes l'intention de jeûner", "Rien, cela n'a pas d'importance", "Tu jeûnes pour rattraper un jour"], bonne: 0, explication: "« وَأَمَّا فِطْرُهُ بِالنِّيَّةِ فَوَاجِبٌ؛ لِأَنَّهُ يَوْمُ عِيدٍ » (al-Dardīr)." },
      { q: "Pourquoi ne pas manger ?", choix: ["Pour économiser", "Parce que c'est encore le ramadan pour toi", "Parce que le jeûne est meilleur ce jour-là", "Pour ne pas être mal jugé"], bonne: 3, explication: "« خَوْفًا مِنْ التُّهْمَةِ بِالْفِسْقِ » (al-Dardīr)." },
      { q: "Mise en situation : Solal, malade, est seul à avoir vu la lune de la fête. Peut-il manger ?", choix: ["Oui", "Seulement la nuit", "Non", "Seulement s'il l'annonce"], bonne: 0, explication: "« إلَّا بِمُبِيحٍ » (Khalīl) : sauf avec une excuse, comme la maladie." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "389-391" },
    alertes: [
      "Texte : Mawāhib (569/940) porte « بِمَغَارَةٍ », « dans une grotte » ; al-Mawwāq, sur la même parole, porte « فِي مَفَازٍ », « dans un désert » ; lire « بِمَفَازَةٍ » (n° 1853).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 512 (Shamela 21604, page 511) ; témoins : al-Kharashī et al-ʿAdawī (91/591) ; al-Mawwāq (21611/981–982) ; ʿUlaysh (21614/636)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-01-14",
    kitab: "saw", bab: "01", fasl: "01", ordre: 14,
    titre: "Un témoin au début du mois, un autre à la fin : peut-on réunir leurs témoignages ?",
    titre_ar: "وَفِي تَلْفِيقِ شَاهِدٍ أَوَّلَهُ لِآخَرَ آخِرَهُ",
    objectif: "Savoir si un témoin du début et un témoin de la fin font deux témoins.",
    matn: "وَفِي تَلْفِيقِ شَاهِدٍ أَوَّلَهُ لِآخَرَ آخِرَهُ",
    regle_pratique: "Un homme seul a vu la lune du début du mois, un autre homme seul a vu celle de la fin : on n'additionne pas leurs témoignages. Tu attends deux témoins pour la même lune, ou trente jours.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Adam a vu, seul, la lune du ramadan : on ne l'a pas suivi. Quatre semaines plus tard, Noé voit, seul, celle de la fête. À eux deux, ne font-ils pas deux témoins ? Leurs récits semblent se confirmer. Réunir ainsi deux témoignages s'appelle le تَلْفِيق (talfîq). Si on l'acceptait, il y aurait deux cas. Trente jours séparent les deux lunes : tous deux sont d'accord que le mois est fini, et l'on s'arrête de jeûner. Vingt-neuf jours : ils sont d'accord sur le premier jour, et on le rattrape. Mais l'avis retenu refuse. Chacun parle d'une lune différente, et la parole d'un seul, ici, ne compte pas. Deux fois rien ne font pas une preuve.",
    aqwal: [
      { auteur: "Yaḥyā ibn ʿUmar (par al-Ḥaṭṭāb)", avis: "On ne réunit jamais les deux témoignages. Ibn Zarqūn dit : c'est l'avis juste.", statut: "rajih" },
      { auteur: "Ibn Rushd (par al-Ḥaṭṭāb)", avis: "Les deux cas se valent, et l'avis répandu est que ces témoignages ne sont pas reçus.", statut: "mashhur" },
      { auteur: "Avis rapporté sans attribution (par al-Ḥaṭṭāb)", avis: "On les réunit s'ils sont séparés de vingt-neuf jours, mais non de trente.", statut: "qawl" },
      { auteur: "Al-Lakhmī (par Ibn ʿArafa, cité par al-Ḥaṭṭāb)", avis: "L'inverse, et seulement si le second a vu la lune par temps couvert.", statut: "qawl" }
    ],
    muatamad: "Confirmé : on ne les réunit pas, « وَعَدَمِ تَلْفِيقِهِ، وَهُوَ الرَّاجِحُ » (al-Dardīr). Même après trente jours, il reste interdit de s'arrêter, et l'on n'a pas à rattraper le premier jour.",
    tarjih_hattab: "Khalīl laisse la question ouverte. Al-Ḥaṭṭāb pense qu'il aurait dû s'en tenir à l'avis de Yaḥyā ibn ʿUmar, préféré par Ibn Rushd et par Ibn Zarqūn.",
    tanbihat: [],
    divergences: [],
    exemple: "Un témoin avait vu la lune un lundi soir, seul. Le mois a donc commencé, pour tous, un jour plus tard. Trente jours après ce lundi, un autre témoin voit seul la lune de la fête. La ville de Rita ne s'arrête pas : elle continue de jeûner jusqu'à ses propres trente jours.",
    erreurs_frequentes: [
      "Additionner deux témoins qui n'ont pas vu la même lune."
    ],
    termes: [
      { ar: "تَلْفِيق", translit: "talfîq", def: "Addition de plusieurs petites parties pour juger de leur total." },
      { ar: "شَوَّال", translit: "chawwâl", def: "Le mois qui suit le ramadan ; son premier jour est celui de la fête." }
    ],
    quiz: [
      { q: "Un seul témoin au début du mois, un autre à la fin. Les additionne-t-on, selon l'avis retenu ?", choix: ["Oui, après vingt-neuf jours", "Oui", "Oui, s'ils sont de la même ville", "Non"], bonne: 3, explication: "« وَالصَّوَابُ قَوْلُ يَحْيَى بْنِ عُمَرَ: لَا تُلَفَّقُ الشَّهَادَتَانِ بِحَالٍ » (Ibn Zarqūn, par al-Ḥaṭṭāb)." },
      { q: "Pourquoi ?", choix: ["Ici, la parole d'un seul est comme rien", "Il en faut quatre", "Le mois doit avoir vingt-neuf jours", "Les deux témoins sont des menteurs"], bonne: 0, explication: "« إذْ شَهَادَةُ الْوَاحِدِ فِي الرُّؤْيَةِ كَالْعَدَمِ » (al-Kharashī)." },
      { q: "Mise en situation : un témoin seul avait vu la lune du ramadan. Trente jours plus tard, un autre voit seul celle de la fête. Peut-on rompre le jeûne ?", choix: ["Oui", "Oui, l'après-midi", "Non", "Oui, puis on rattrape"], bonne: 2, explication: "« لَمْ يُفْطَرْ بِشَهَادَتِهِمَا » (Yaḥyā, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "391" },
    alertes: [
      "Texte : al-Dardīr porte « وَلِآخَرَ » ; lire « لِآخَرَ », comme dans Mawāhib et chez les trois témoins (n° 1822).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 512 (Shamela 21604, page 511) ; témoins : al-Kharashī et al-ʿAdawī (91/591) ; al-Mawwāq (21611/982–983) ; ʿUlaysh (21614/636–637)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-01-14b",
    kitab: "saw", bab: "01", fasl: "01", ordre: 14,
    titre: "Un juge d'une autre école décide sur la parole d'un seul témoin : doit-on jeûner ?",
    titre_ar: "وَلُزُومِهِ بِحُكْمِ الْمُخَالِفِ بِشَاهِدٍ تَرَدُّدٌ",
    objectif: "Savoir si la décision d'un juge d'une autre école oblige un malikite à jeûner.",
    matn: "وَلُزُومِهِ بِحُكْمِ الْمُخَالِفِ بِشَاهِدٍ تَرَدُّدٌ",
    regle_pratique: "Un juge d'une autre école annonce le ramadan sur la parole d'un seul témoin. Selon l'avis retenu, cette décision ne t'oblige pas à jeûner. Si tu jeûnes avec les autres, tu ne t'arrêtes pas avant d'avoir vu la fin du mois.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Chez les shāfiʿites, un seul témoin suffit pour annoncer le ramadan. Chez les malikites, il en faut deux. Que faire dans une ville où le juge est shāfiʿite ? Khalīl note que les savants hésitent. Pour Ibn Rāshid al-Qafṣī, un juge a tranché une question discutée : on le suit. Pour al-Qarāfī, son maître, un juge tranche entre des personnes : une vente, une dette. Il ne tranche pas la validité d'une prière ou d'un jeûne. Sur ces sujets, il donne un avis, et non un ordre. C'est cette explication que l'école a retenue. La question n'a rien de théorique : al-Ḥaṭṭāb raconte qu'il l'a vécue lui-même.",
    aqwal: [
      { auteur: "Al-Qarāfī (par al-Ḥaṭṭāb)", avis: "Ce n'est qu'un avis, et non un jugement : le malikite n'est pas obligé de jeûner.", statut: "rajih" },
      { auteur: "Ibn Rāshid al-Qafṣī (par al-Ḥaṭṭāb)", avis: "Le jugement oblige tout le monde.", statut: "qawl" },
      { auteur: "An-Nāṣir al-Laqānī (par al-Dasūqī)", avis: "Il oblige si le juge a déclaré que le mois a commencé, mais non s'il a seulement ordonné de jeûner.", statut: "qawl" }
    ],
    muatamad: "Confirmé : cela n'oblige pas, car le jugement d'un juge n'entre pas dans les actes d'adoration, « وَهُوَ الرَّاجِحُ » (al-Dardīr).",
    tarjih_hattab: "Les gens ont jeûné trente jours après cette annonce, et personne ne voit la lune. Le juge shāfiʿite annonce la fête. Al-Ḥaṭṭāb pense que le malikite ne doit pas rompre : « وَالَّذِي يَظْهَرُ أَنَّهُ لَا يَجُوزُ لَهُ الْفِطْرُ ».",
    tanbihat: [
      "Al-Ḥaṭṭāb a connu cette situation : trente jours de jeûne, pas de lune, les shāfiʿites fêtaient déjà. Les gens lui demandaient quoi faire. Puis la lune est apparue, à la tombée de la nuit.",
      "Sanad hésite : il dit d'abord que l'on n'a pas le droit de s'écarter du jugement, puis que c'est peut-être un simple avis."
    ],
    divergences: [],
    exemple: "Dans la ville où vit Tarek, l'autorité suit une autre école. Elle annonce le ramadan alors qu'un seul homme a vu la lune. Selon l'avis retenu, Tarek, qui suit l'école de Mālik, n'est pas obligé de jeûner ce jour-là par cette annonce.",
    erreurs_frequentes: [
      "Croire que la question ne fait pas débat : Khalīl lui-même écrit que les savants hésitent.",
      "S'arrêter de jeûner après trente jours sur la seule décision du juge, sans que la lune ait été vue."
    ],
    termes: [
      { ar: "فَتْوَى", translit: "fatwâ", def: "Avis donné par un savant sur une question ; il éclaire, sans obliger comme le jugement d'un juge." },
      { ar: "عَدْل", translit: "ʿadl", def: "Témoin digne de foi : musulman droit, dont l'information est reçue." }
    ],
    quiz: [
      { q: "Un juge d'une autre école annonce le ramadan sur la parole d'un seul témoin. Le malikite est-il obligé de jeûner, selon l'avis retenu ?", choix: ["Oui, trois jours", "Non", "Oui", "Oui, s'il habite près du juge"], bonne: 1, explication: "« بِنَاءً عَلَى أَنَّهُ لَا يَدْخُلُ الْعِبَادَاتِ، وَهُوَ الرَّاجِحُ » (al-Dardīr)." },
      { q: "Comment al-Qarāfī l'explique-t-il ?", choix: ["Le juge donne ici un avis, et non un jugement", "Le juge n'est pas musulman", "Le témoin est un menteur", "Le juge a mal compté"], bonne: 0, explication: "« لِأَنَّ ذَلِكَ فَتْوَى وَلَيْسَ بِحُكْمٍ » (al-Qarāfī, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Malik a jeûné trente jours après cette annonce. Personne ne voit la lune, mais le juge annonce la fête. Que dit al-Ḥaṭṭāb ?", choix: ["Il rompt avec les autres", "Il recommence le mois", "Il ne rompt pas", "Il rompt l'après-midi"], bonne: 2, explication: "« وَالَّذِي يَظْهَرُ أَنَّهُ لَا يَجُوزُ لَهُ الْفِطْرُ » (al-Ḥaṭṭāb). Al-Dasūqī en donne la raison : sortir d'un acte d'adoration est plus difficile que d'y entrer." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "391-392" },
    alertes: [
      "Même « ص » que la fiche 14. La fiche expose un débat ancien, au temps où des juges de plusieurs écoles décidaient. Elle ne dit rien d'un cas d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 512 (Shamela 21604, page 511) ; témoins : al-Kharashī et al-ʿAdawī (91/591) ; al-Mawwāq (21611/983) ; ʿUlaysh (21614/637)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-01-15",
    kitab: "saw", bab: "01", fasl: "01", ordre: 15,
    titre: "La lune vue en plein jour compte pour la nuit qui vient",
    titre_ar: "وَرُؤْيَتُهُ نَهَارًا لِلْقَابِلَةِ",
    objectif: "Savoir ce que veut dire une lune aperçue en plein jour.",
    matn: "وَرُؤْيَتُهُ نَهَارًا لِلْقَابِلَةِ",
    regle_pratique: "Tu aperçois la nouvelle lune en plein jour, le matin ou l'après-midi : elle compte pour la nuit qui vient. Tu ne changes rien à ta journée.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Rompre le jeûne ce jour-là, à la fin du ramadan, c'est rompre un jour de ramadan."
    },
    explication: "Le trentième jour du ramadan, vers onze heures, quelqu'un lève les yeux : le croissant est là, tout pâle, dans le ciel bleu. Est-ce déjà la fête ? Faut-il vite rompre le jeûne ? Non. Cette lune annonce la nuit prochaine, et non la nuit passée. Si c'est le dernier jour de chaʿbân, on continue de manger ; si c'est le dernier jour du ramadan, on continue de jeûner. Ibn Ḥabīb voyait les choses autrement : avant le زَوَال (zawâl), le milieu du jour, la lune serait celle de la nuit passée, et il faudrait changer tout de suite. L'avis répandu ne fait pas cette différence : matin ou soir, c'est pour la nuit qui vient.",
    aqwal: [
      { auteur: "Avis répandu (al-Ḥaṭṭāb ; Ibn Bashīr, par al-Mawwāq)", avis: "Elle compte pour la nuit suivante, à toute heure du jour.", statut: "mashhur" },
      { auteur: "Mālik, transmis par Ibn Ḥabīb, qui suit cet avis (par al-Ḥaṭṭāb)", avis: "Vue avant le milieu du jour, elle est celle de la nuit passée ; après, celle de la nuit qui vient.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَلَوْ قَبْلَ الزَّوَالِ », même avant le milieu du jour (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Elle a été vue l'après-midi du vingt-neuvième jour, puis des nuages l'ont cachée le soir. Al-Ḥaṭṭāb conclut, d'après Ibn Ḥabīb, que le mois nouveau commence bien le lendemain."
    ],
    divergences: [],
    exemple: "Le trentième jour du ramadan, à dix heures, la fille de Mehdi crie : « Papa, la lune ! On peut manger ? » Mehdi sourit : « Ce soir. » Toute la famille jeûne jusqu'au coucher du soleil.",
    erreurs_frequentes: [
      "Rompre le jeûne dès que l'on voit la lune dans la journée.",
      "Croire que l'heure change quelque chose, selon l'avis répandu."
    ],
    termes: [
      { ar: "زَوَال", translit: "zawâl", def: "Déclin du soleil : le moment où il quitte le milieu du ciel vers l'ouest ; il marque l'entrée du ẓuhr." },
      { ar: "هِلَال", translit: "hilâl", def: "La nouvelle lune : le fin croissant qui annonce le début d'un mois." }
    ],
    quiz: [
      { q: "Le dernier jour du ramadan, tu vois la nouvelle lune à dix heures du matin. Que fais-tu ?", choix: ["Tu attends midi, puis tu romps", "Tu jeûnes jusqu'au soir", "Tu fais la prière de la fête", "Tu romps tout de suite"], bonne: 1, explication: "« فَيَسْتَمِرُّ مُفْطِرًا إنْ كَانَ فِي آخِرِ شَعْبَانَ وَصَائِمًا إنْ كَانَ فِي آخِرِ رَمَضَانَ » (al-Dardīr)." },
      { q: "Et si tu la vois le dernier jour de chaʿbân, pendant que tu déjeunes ?", choix: ["Tu rattrapes ce jour", "Tu expies", "Tu continues de manger", "Tu t'arrêtes tout de suite"], bonne: 2, explication: "« وَرُؤْيَتُهُ نَهَارًا لِلْقَابِلَةِ » (Khalīl) : elle est pour la nuit qui vient." },
      { q: "Selon l'avis répandu, l'heure à laquelle on la voit change-t-elle quelque chose ?", choix: ["Oui, au lever du soleil", "Oui, avant le milieu du jour", "Oui, après le milieu du jour", "Non"], bonne: 3, explication: "« وَسَوَاءٌ رُؤِيَ بَعْدَ الزَّوَالِ أَوْ قَبْلَهُ عَلَى الْمَشْهُورِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : à neuf heures, un collègue de Nora lui montre la lune : « C'est la fête, viens déjeuner ! » C'est le trentième jour du ramadan. Que fait-elle ?", choix: ["Elle mange un peu, en cachette", "Elle jeûne jusqu'au coucher du soleil", "Elle rompt, puis rattrape", "Elle va déjeuner"], bonne: 1, explication: "« أَوْ صَوْمٍ إِنَّ وَقَعَ فِي آخِرِ رَمَضَانَ » (al-Ḥaṭṭāb) : on reste comme on était." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "392" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 512 (Shamela 21604, page 511) ; témoins : al-Kharashī et al-ʿAdawī (91/591–592) ; al-Mawwāq (21611/983) ; ʿUlaysh (21614/637)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-316 */
]);
