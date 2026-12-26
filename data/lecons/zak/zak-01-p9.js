/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 9 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl zak-01-06 (les mines et les trésors enfouis).
   v1.0 : unité 295 — zak-01-06-07 à -13, confier l'exploitation, la pépite, le trésor enfoui (Mawāhib, t. 2, p. 338–340 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 488–490) (2026-12-26) ; n° 1745 à 1750 ; témoins : al-Kharashī et al-ʿAdawī
          (91/563–564), al-Mawwāq (21611/924–927), ʿUlaysh (21614/602–604). */
App.data.ajouterFiches([
  /* Unité 295 — zak-01-06-07 à -13 : confier l'exploitation, la pépite, le trésor enfoui */
  {
    id: "zak-01-06-07",
    kitab: "zak", bab: "01", fasl: "06", ordre: 7,
    titre: "On peut céder l'exploitation contre un loyer qui n'est ni de l'or ni de l'argent ; ce qui sort est à l'exploitant",
    titre_ar: "وَجَازَ دَفْعُهُ بِأُجْرَةٍ غَيْرِ نَقْدٍ عَلَى أَنَّ الْمُخْرَجَ لِلْمَدْفُوعِ لَهُ",
    objectif: "Savoir comment on peut confier une mine d'or à quelqu'un contre un paiement.",
    matn: "وَجَازَ دَفْعُهُ بِأُجْرَةٍ غَيْرِ نَقْدٍ عَلَى أَنَّ الْمُخْرَجَ لِلْمَدْفُوعِ لَهُ",
    regle_pratique: "Celui qui tient une mine d'or ou d'argent peut la laisser à un exploitant contre un loyer fixé, à condition que ce loyer ne soit ni de l'or ni de l'argent. L'exploitant garde ce qu'il extrait, et c'est lui qui donne la zakât.",
    qualification: {
      hukm: "mubah",
      nature: "shart",
      effet_si_omis: "Un loyer en or ou en argent n'est pas permis."
    },
    explication: "Tu tiens une mine d'argent, mais tu ne veux pas creuser. Un homme te propose : « Laisse-la-moi un mois, je te donne vingt sacs de blé. » C'est permis. S'il te propose dix dirhams, c'est refusé. Pourquoi ? Il te donnerait de l'argent, et il en tirerait de l'argent, sans que personne sache combien, ni quand. Cela ressemble à un échange d'argent contre argent, qui doit se faire à égalité et de la main à la main. Il faut aussi fixer le travail : une durée, ou une profondeur à creuser. L'inverse est plus simple. Tu engages un ouvrier et ce qu'il extrait est à toi : tu peux le payer en argent, car tu paies son travail.",
    aqwal: [
      { auteur: "Mālik, transmis par Ibn Nāfiʿ (par al-Ḥaṭṭāb)", avis: "Confier la mine contre un loyer est permis.", statut: "non_precise" },
      { auteur: "Saḥnūn (par al-Ḥaṭṭāb)", avis: "Deux avis sont rapportés de lui : il l'interdit, il le permet.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Si on le permet, un loyer en or ou en argent reste interdit pour une mine d'or ou d'argent.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (بِأُجْرَةٍ) مَعْلُومَةٍ يَأْخُذُهَا مِنْ الْعَامِلِ » et « وَزَكَاتُهُ عَلَيْهِ » (al-Dardīr).",
    tarjih_hattab: "Il préfère voir deux cas dans la phrase de Khalīl : la mine louée contre un prix, puis la mine laissée à un groupe qui garde ce qu'il extrait. Il préfère cette lecture à celle d'Ibn Ghāzī, qui y voit l'ouvrier payé.",
    tanbihat: [
      "Al-Ḥaṭṭāb compare ce contrat à la location d'une terre : on ne la loue pas non plus contre ce qui en sort."
    ],
    divergences: [
      "Al-Dardīr et ʿUlaysh lisent une seule phrase : le loyer, « à condition que » ce qui sort soit à l'exploitant. Al-Ḥaṭṭāb et al-Kharashī lisent « et à condition que », et y voient un second cas."
    ],
    exemple: "Autrefois, Brahim tient une mine d'argent. Il la laisse à Saïd pour trois mois, contre dix sacs d'orge. Saïd en tire six cents dirhams. L'argent est à Saïd, qui donne quinze dirhams de zakât. Brahim garde l'orge et ne doit rien sur cet argent.",
    erreurs_frequentes: [
      "Louer une mine d'or contre de l'or.",
      "Croire que le maître de la mine doit la zakât sur ce que l'exploitant extrait pour lui-même.",
      "Confondre l'exploitant, qui garde le métal, et l'ouvrier, qui reçoit un salaire."
    ],
    termes: [
      { ar: "أُجْرَة", translit: "oujra", def: "Salaire, rémunération d'un travail fixée par un contrat de louage." },
      { ar: "مَعْدِن", translit: "maʿdin", def: "Gisement, mine ; par extension, le minéral resté dans son gisement." }
    ],
    quiz: [
      { q: "Contre quoi peut-on laisser une mine d'argent à un exploitant qui garde ce qu'il extrait ?", choix: ["Du blé", "De l'or", "Des dirhams", "Des dinars"], bonne: 0, explication: "« بِأُجْرَةٍ غَيْرِ نَقْدٍ » (Khalīl)." },
      { q: "Qui donne la zakât dans ce cas ?", choix: ["Le maître de la mine", "Les deux, par moitié", "L'exploitant", "Personne"], bonne: 2, explication: "« لِلْمَدْفُوعِ لَهُ) وَزَكَاتُهُ عَلَيْهِ » (al-Dardīr)." },
      { q: "Tu engages un ouvrier, et tout ce qu'il extrait est à toi. Peux-tu le payer en argent ?", choix: ["Non, jamais", "Oui", "Seulement si la mine est de cuivre", "Seulement après un an"], bonne: 1, explication: "« فَيَجُوزُ وَلَوْ بِأُجْرَةٍ نَقْدٍ » (al-Dardīr)." },
      { q: "Mise en situation : tu tiens une mine de cuivre. On te propose de l'exploiter contre cent dirhams d'argent, et l'exploitant gardera le cuivre. Est-ce permis ?", choix: ["Non, le loyer est en argent", "Non, une mine ne se loue jamais", "Oui, mais seulement contre du cuivre", "Oui, car ce n'est pas une mine d'or ni d'argent"], bonne: 3, explication: "« يَجُوزُ دَفْعُ مَعْدِنٍ غَيْرِ النَّقْدِ كَالنُّحَاسِ بِأُجْرَةٍ نَقْدٍ وَغَيْرِ نَقْدٍ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "338" },
    alertes: [
      "Le « ص » de Mawāhib ne porte que le début du segment, avec « بِأُجْرَةِ » ; la suite est lue dans al-Dardīr (n° 1734).",
      "« Celui qui tient la mine » est l'autorité, ou la personne à qui elle l'a confiée (al-Dasūqī) ; voir la fiche 02.",
      "Texte : al-ʿAdawī (91/563) porte « وَلِذَا لَمْ يُعِيرُ بِعِوَضٍ » ; lire « لَمْ يُعَبِّرْ », « il n'a pas employé le mot ». Lecture proposée d'après le sens (n° 1745).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 488–489 (Shamela 21604, pages 487–488) ; témoins : al-Kharashī et al-ʿAdawī (91/563) ; al-Mawwāq (21611/924–925) ; ʿUlaysh (21614/602)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-06-08",
    kitab: "zak", bab: "01", fasl: "06", ordre: 8,
    titre: "Quand ils sont plusieurs à exploiter, chacun regarde sa propre part",
    titre_ar: "وَاعْتُبِرَ مِلْكُ كُلٍّ",
    objectif: "Savoir compter le minimum quand on exploite une mine à plusieurs.",
    matn: "وَاعْتُبِرَ مِلْكُ كُلٍّ",
    regle_pratique: "Vous êtes plusieurs à exploiter une mine et à vous partager ce qui en sort. Chacun regarde sa propre part. Si elle atteint le minimum, il donne la zakât. Sinon, il ne doit rien, même si le total est grand.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Celui dont la part est sous le minimum ne doit rien."
    },
    explication: "Trois hommes creusent ensemble et tirent quarante-cinq dinars d'or. Quinze pour chacun. Ensemble, ils dépassent largement les vingt. Doivent-ils la zakât ? Non, car ils sont comme des associés : chacun possède sa part, et rien d'autre. C'est la même règle que pour deux associés dans un champ. Un autre avis existe : compter le tout, comme si la mine était encore à celui qui l'a laissée. Ibn ʿAbd as-Salām trouve le premier plus clair, et Khalīl ne cite que lui. La fiche compte ici des exploitants qui gardent ce qu'ils extraient. De simples ouvriers payés ne possèdent rien du métal.",
    aqwal: [
      { auteur: "Saḥnūn ; Ibn ʿAbd as-Salām le trouve plus clair", avis: "Comme des associés : chacun regarde sa part, et il faut être libre et musulman.", statut: "non_precise" },
      { auteur: "Ibn al-Mājishūn (par Ibn Yūnus, dans al-Mawwāq)", avis: "Les associés dans une mine comptent comme une seule personne.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَمَنْ بَلَغَتْ حِصَّتُهُ نِصَابًا زَكَّاهُ وَإِلَّا فَلَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb rapporte les deux avis d'Ibn al-Ḥājib, et l'explication d'Ibn ʿAbd as-Salām."
    ],
    divergences: [
      "Al-Jazūlī dit répandu l'avis qui compte les associés comme une seule personne (al-Ḥaṭṭāb, à propos de la fiche 01). Khalīl, al-Dardīr et ʿUlaysh retiennent la part de chacun."
    ],
    exemple: "Autrefois, quatre cousins exploitent une mine d'or. Ils en tirent soixante-dix dinars. Le premier, qui a apporté les outils, en reçoit vingt-cinq ; les trois autres, quinze chacun. Le premier donne la zakât sur ses vingt-cinq dinars. Les autres ne donnent rien.",
    erreurs_frequentes: [
      "Compter le total du groupe au lieu de la part de chacun.",
      "Donner la zakât au nom d'un ouvrier payé, qui ne possède rien du métal."
    ],
    termes: [
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "À deux, vous tirez trente dinars d'une mine, quinze pour chacun. Que donnez-vous ?", choix: ["La zakât sur trente", "Rien", "La zakât sur quinze", "Un cinquième"], bonne: 1, explication: "« فَإِنْ نَابَ كُلَّ وَاحِدٍ نِصَابٌ، وَهُوَ مِنْ أَهْلِ الزَّكَاةِ زَكَّى وَإِلَّا فَلَا » (al-Kharashī)." },
      { q: "À qui Saḥnūn compare-t-il ces exploitants ?", choix: ["À des ouvriers", "À des héritiers", "À des voyageurs", "À des associés"], bonne: 3, explication: "« كَالشُّرَكَاءِ لَا تَجِبُ الزَّكَاةُ إلَّا عَلَى حُرٍّ مُسْلِمٍ » (Saḥnūn, par al-Ḥaṭṭāb)." },
      { q: "L'un des exploitants a vingt-deux dinars, l'autre huit. Qui donne ?", choix: ["Les deux", "Aucun", "Celui qui a vingt-deux dinars", "Celui qui a huit dinars"], bonne: 2, explication: "« فَمَنْ بَلَغَتْ حِصَّتُهُ نِصَابًا زَكَّاهُ » (al-Dardīr)." },
      { q: "Mise en situation : tu exploites une mine d'argent avec quatre amis. Vous tirez mille dirhams et partagez à parts égales. Que dois-tu ?", choix: ["Cinq dirhams", "Rien", "Vingt-cinq dirhams", "Deux cents dirhams"], bonne: 0, explication: "Ta part est de deux cents dirhams, exactement le minimum ; tu en donnes un quarantième. « وَاعْتُبِرَ مِلْكُ كُلٍّ » (Khalīl)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "338" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 489 (Shamela 21604, page 488) ; témoins : al-Kharashī (91/563) ; al-Mawwāq (21611/924–925) ; ʿUlaysh (21614/602)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-06-09",
    kitab: "zak", bab: "01", fasl: "06", ordre: 9,
    titre: "Céder l'exploitation contre une part de ce qui sort ? Deux avis",
    titre_ar: "وَفِي بِجُزْءٍ كَالْقِرَاضِ قَوْلَانِ",
    objectif: "Savoir pourquoi les savants divergent sur le partage du métal avec l'exploitant.",
    matn: "وَفِي بِجُزْءٍ كَالْقِرَاضِ قَوْلَانِ",
    regle_pratique: "Peut-on laisser une mine à quelqu'un contre une part de ce qu'il en tirera, la moitié par exemple ? Deux avis existent dans l'école, et chacun a été préféré par des savants. Dans l'avis qui le permet, l'exploitant donne la zakât si sa part atteint le minimum.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Selon le second avis, ce contrat n'est pas permis."
    },
    explication: "« Creuse, et nous partagerons. » Personne ne sait ce qu'il y aura à partager. Ce flou, غَرَر (gharar), gêne les juristes : l'un travaillera peut-être six mois pour rien. Voilà l'argument de ceux qui interdisent. Ceux qui permettent répondent par une comparaison. On confie bien son argent à un commerçant contre une part du gain, ou un verger contre une part des fruits, et là non plus personne ne connaît la récolte. Les premiers répliquent : ces deux contrats sont des exceptions accordées par la Loi, et l'argent confié est au moins une somme connue. Al-Dardīr constate que chaque avis a ses partisans et ne tranche pas.",
    aqwal: [
      { auteur: "Mālik, et Ibn al-Qāsim (al-Asadiyya) ; choix d'al-Faḍl ibn Maslama", avis: "C'est permis, comme l'argent confié et le verger confié.", statut: "non_precise" },
      { auteur: "Aṣbagh ; choix d'Ibn al-Mawwāz ; « la plupart des élèves de Mālik », dit Ibn Rushd", avis: "Ce n'est pas permis.", statut: "non_precise" }
    ],
    muatamad: "Non tranché : « (قَوْلَانِ) رُجِّحَ كُلٌّ مِنْهُمَا » (al-Dardīr) : chacun des deux avis a été préféré.",
    tarjih_hattab: null,
    tanbihat: [
      "Si l'on permet ce contrat, al-Ḥaṭṭāb pose la question sans répondre : compte-t-on le tout au nom du maître de la mine, ou la part de chacun ? Al-Dardīr et al-Kharashī répondent : la part de chacun."
    ],
    divergences: [
      "La comparaison avec l'argent confié s'arrête là : le commerçant donne la zakât sur sa part même petite (fiche zak-01-05-19) ; ici, l'exploitant ne donne que si sa part atteint le minimum (al-Dardīr, al-Kharashī)."
    ],
    exemple: "Autrefois, Lahcen laisse sa mine à Driss : « La moitié pour toi. » Mālik le permet, Aṣbagh l'interdit. Driss en tire cinquante dinars. Dans l'avis qui le permet, il en garde vingt-cinq et donne la zakât dessus. S'il n'en avait tiré que trente, sa part aurait été de quinze : il n'aurait rien donné.",
    erreurs_frequentes: [
      "Présenter l'un des deux avis comme le seul de l'école.",
      "Appliquer à l'exploitant la règle du commerçant qui donne sur un gain même petit."
    ],
    termes: [
      { ar: "غَرَر", translit: "gharar", def: "Flou, risque : ce qu'un contrat laisse inconnu, au point que l'un des deux peut y perdre." },
      { ar: "قِرَاض", translit: "qirâd", def: "Contrat où l'un confie son argent à un commerçant, et où ils se partagent le gain." }
    ],
    quiz: [
      { q: "Que reprochent à ce contrat ceux qui l'interdisent ?", choix: ["Il est trop long", "La mine appartient aux pauvres", "Le métal est impur", "Personne ne sait ce qu'il y aura à partager"], bonne: 3, explication: "« وَمَنَعَهُ لِأَنَّهُ غَرَرٌ » (al-Dardīr)." },
      { q: "À quoi le comparent ceux qui le permettent ?", choix: ["À un héritage", "À l'argent ou au verger que l'on confie contre une part", "À une vente", "À un cadeau"], bonne: 1, explication: "« جَازَتْ الْمُعَامَلَةُ عَلَيْهَا بِجُزْءٍ كَالْمُسَاقَاةِ وَالْقِرَاضِ » (al-Kharashī)." },
      { q: "Que dit al-Dardīr des deux avis ?", choix: ["Chacun a été préféré par des savants", "Le premier est unanime", "Le second est abandonné", "Les deux sont faibles"], bonne: 0, explication: "« رُجِّحَ كُلٌّ مِنْهُمَا » (al-Dardīr)." },
      { q: "Mise en situation : tu exploites une mine pour le tiers de ce que tu en tires. Tu extrais quarante-cinq dinars, et tu n'as rien d'autre. Que donnes-tu, dans l'avis qui permet ce contrat ?", choix: ["La zakât sur quarante-cinq", "La zakât sur quinze", "Rien", "Un cinquième"], bonne: 2, explication: "Ta part est de quinze dinars, sous le minimum : « فَلَا يُزَكِّي إلَّا إذَا بَلَغَتْ حِصَّتُهُ نِصَابًا » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "338-339" },
    alertes: [
      "Le « ص » de Mawāhib porte « وَبِجُزْءٍ », sans « وَفِي » (n° 1735).",
      "Texte : al-Kharashī (91/563) porte « لِأَنَّهُ غُرُورٌ », « tromperie » ; lire « غَرَرٌ », « flou », comme al-ʿAdawī qui le cite (n° 1746).",
      "Texte : ʿUlaysh (21614/602) porte « لَمَّا يَجُزْ بَيْعُهَا » ; lire « لَمَّا لَمْ يَجُزْ », « comme on ne peut pas les vendre », avec al-Kharashī (n° 1747).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 489 (Shamela 21604, page 488) ; témoins : al-Kharashī et al-ʿAdawī (91/563) ; al-Mawwāq (21611/924–925) ; ʿUlaysh (21614/602)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-06-10",
    kitab: "zak", bab: "01", fasl: "06", ordre: 10,
    titre: "Une pépite déjà pure : on donne le cinquième",
    titre_ar: "وَفِي نَدْرَتِهِ الْخُمُسُ",
    objectif: "Savoir ce que l'on donne sur l'or trouvé déjà pur dans une mine.",
    matn: "وَفِي نَدْرَتِهِ الْخُمُسُ",
    regle_pratique: "Tu trouves dans une mine un morceau d'or ou d'argent déjà pur, qui ne demande aucun nettoyage. Tu donnes un cinquième de ce morceau, même s'il est petit. Cette part va aux besoins communs des musulmans, et non aux seuls bénéficiaires de la zakât.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "D'ordinaire, l'or d'une mine se mérite : il faut le laver et le fondre. On donne donc peu, un quarantième. Mais il arrive qu'un morceau brille au fond du trou, pur, prêt à l'emploi. C'est la نَدْرَة (nadra), la pépite. Elle est tombée du ciel, si l'on peut dire. Ibn al-Qāsim la traite comme un trésor trouvé : un cinquième. Ce n'est plus vraiment une zakât. On ne regarde ni le minimum, ni la situation de celui qui l'a trouvée. Que faire si le morceau est mêlé de terre ? Il faut le nettoyer : c'est de l'or ordinaire, et l'on revient au quarantième. Les commentateurs ajoutent à la pépite l'or qui se sépare de la terre presque sans travail.",
    aqwal: [
      { auteur: "Mālik, transmis par Ibn al-Qāsim", avis: "Un cinquième, comme pour un trésor.", statut: "mashhur" },
      { auteur: "Mālik, transmis par Ibn Nāfiʿ", avis: "Un quarantième : c'est une zakât, et le cinquième ne vaut que pour ce que des hommes ont enfoui.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « (الْخُمُسُ) مُطْلَقًا وَجَدَهَا حُرٌّ أَوْ عَبْدٌ مُسْلِمٌ أَوْ كَافِرٌ بَلَغَتْ نِصَابًا أَمْ لَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Ce qui compte est la pureté du morceau, et non l'effort pour creuser (al-Bājī, dans at-Tawḍīḥ, cité par al-Ḥaṭṭāb).",
      "Ibn Yūnus ne blâmerait pas celui qui exigerait le minimum pour la pépite (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Si la pépite a demandé beaucoup de dépenses ou de travail, al-Dardīr et ʿUlaysh retiennent le quarantième (fiche 13), et non plus le cinquième."
    ],
    exemple: "Autrefois, Azzouz creuse depuis une heure et tombe sur un morceau d'or pur de dix dinars. Il est loin du minimum de vingt. Il donne pourtant deux dinars. Le reste du minerai, mêlé de terre, suit la règle ordinaire : un quarantième, une fois le minimum atteint.",
    erreurs_frequentes: [
      "Donner un quarantième sur un morceau trouvé pur et sans effort.",
      "Attendre le minimum de vingt dinars pour la pépite."
    ],
    termes: [
      { ar: "نَدْرَة", translit: "nadra", def: "Pépite : or ou argent trouvé déjà pur dans une mine." },
      { ar: "خُمُس", translit: "khoumous", def: "Le cinquième : part due sur un trésor enfoui, une pépite ou un butin." }
    ],
    quiz: [
      { q: "Tu trouves dans une mine un morceau d'or pur de cinq dinars. Que donnes-tu ?", choix: ["Un dinar", "Rien, il est trop petit", "Un huitième de dinar", "Un demi-dinar"], bonne: 0, explication: "Un cinquième, même sous le minimum : « بَلَغَتْ نِصَابًا أَمْ لَا » (al-Dardīr)." },
      { q: "Ton morceau d'or est mêlé de terre et demande à être lavé et fondu. Est-ce une pépite ?", choix: ["Oui, tout or de mine en est une", "Oui, s'il est lourd", "Oui, s'il brille", "Non, c'est de l'or ordinaire de la mine"], bonne: 3, explication: "« إذَا كَانَتْ مُمَازِجَةً لِلتُّرَابِ وَتَحْتَاجُ إلَى تَخْلِيصٍ فَهِيَ الْمَعْدِنُ » (al-Ḥaṭṭāb)." },
      { q: "À quoi sert ce cinquième ?", choix: ["À payer les mineurs", "Aux besoins communs des musulmans", "À celui qui l'a trouvé", "Aux seuls pauvres"], bonne: 1, explication: "« فَمَصْرِفُهُ مَصَالِحُ الْمُسْلِمِينَ » (al-Dasūqī)." },
      { q: "Mise en situation : le même jour, sans grand effort, tu trouves un morceau d'argent pur de cent dirhams, et tu extrais du minerai qui donnera trois cents dirhams. Que donnes-tu ?", choix: ["Un quarantième de quatre cents", "Un cinquième de quatre cents", "Vingt dirhams sur le morceau pur, sept et demi sur le reste", "Rien sur le morceau pur"], bonne: 2, explication: "Un cinquième de cent et un quarantième de trois cents : « وَفِي نَدْرَتِهِ الْخُمُسُ » (Khalīl)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "339" },
    alertes: [
      "Le « ص » de Mawāhib porte « نُدْرَتِهِ » ; al-Dardīr, al-ʿAdawī et ʿUlaysh épellent « نَدْرَتِهِ » (n° 1736).",
      "La destination de ce cinquième n'est pas rapportée des anciens : al-Mawwāq dit ne pas l'avoir trouvée et la déduit de l'avis d'Ibn al-Qāsim ; al-Dasūqī le suit.",
      "Texte : al-Mawwāq (21611/926) porte « كَالْغَنَمِ وَالرِّكَازِ », « comme les moutons » ; lire « كَالْمَغْنَمِ », « comme le butin », avec al-Dasūqī qui le cite (n° 1748).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 489 (Shamela 21604, page 488) ; témoins : al-Kharashī et al-ʿAdawī (91/563) ; al-Mawwāq (21611/925–926) ; ʿUlaysh (21614/602–603)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-06-11",
    kitab: "zak", bab: "01", fasl: "06", ordre: 11,
    titre: "Comme pour le trésor enfoui, un bien laissé par des gens d'avant l'islam",
    titre_ar: "كَالرِّكَازِ وَهُوَ دِفْنُ جَاهِلِيٍّ",
    objectif: "Savoir ce qu'est un trésor enfoui au sens de la Loi, et ce que l'on en donne.",
    matn: "كَالرِّكَازِ وَهُوَ دِفْنُ جَاهِلِيٍّ",
    regle_pratique: "Tu trouves un bien enfoui par des gens d'avant l'islam. C'est un trésor : on en donne le cinquième aussitôt. Si le bien vient d'un musulman ou d'un non-musulman protégé, ce n'est pas un trésor, mais un objet trouvé (fiche 18).",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Tu bêches ton jardin et ta pelle heurte une jarre pleine de pièces anciennes. Qui les a cachées ? Tout dépend de la réponse. Si ce sont des gens d'autrefois, disparus depuis des siècles, ces pièces n'ont plus de maître. C'est le رِكَاز (rikâz), le trésor enfoui. Si une inscription montre qu'elles viennent d'un musulman, elles ont peut-être un héritier, et on le cherche. Le trésor n'a coûté aucun travail, et l'on en donne beaucoup : un cinquième. Cette part ne va pas aux seuls bénéficiaires de la zakât. Elle sert aux besoins communs des musulmans, comme le cinquième du butin. Et les quatre autres cinquièmes ? Les fiches 14b à 17 disent à qui ils reviennent.",
    aqwal: [
      { auteur: "Mālik (cité par al-Bukhārī, dans Mawāhib)", avis: "Le trésor est ce qu'ont enfoui les gens d'avant l'islam ; un cinquième, qu'il soit petit ou grand. Une mine n'est pas un trésor.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Ce cinquième va où va celui du butin ; il est permis aux riches comme aux autres.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (كَالرِّكَازِ) فِيهِ الْخُمُسُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb rapporte d'Ibn Ḥajar le sens des mots : « rikâz » vient d'un verbe qui veut dire « enfouir »."
    ],
    divergences: [
      "Khalīl écrit « d'avant l'islam ». Al-Dardīr et ʿUlaysh élargissent : tout non-musulman qui n'est pas protégé, avant l'islam ou après.",
      "Un bien de ces gens trouvé sur le sol, et non enfoui : on en donne aussi le cinquième, mais ce n'est pas un « trésor » au sens propre (al-Dasūqī, ʿUlaysh)."
    ],
    exemple: "Autrefois, un berger trouve dans une plaine déserte une jarre de cinquante pièces d'or, marquées de figures très anciennes. Il donne dix pièces à l'autorité, qui les emploie pour les besoins de tous. Comme la plaine n'est à personne, il garde les quarante autres (fiche 15).",
    erreurs_frequentes: [
      "Garder tout le trésor parce qu'on l'a trouvé.",
      "Traiter un trésor comme une mine : le premier a été caché par des hommes, la seconde est un don de la terre."
    ],
    termes: [
      { ar: "رِكَاز", translit: "rikâz", def: "Trésor enfoui par des gens d'avant l'islam." },
      { ar: "خُمُس", translit: "khoumous", def: "Le cinquième : part due sur un trésor enfoui, une pépite ou un butin." }
    ],
    quiz: [
      { q: "Quelle part donne-t-on sur un trésor enfoui ?", choix: ["Un quarantième", "Un cinquième", "Un dixième", "Rien"], bonne: 1, explication: "« دِفْنُ الْجَاهِلِيَّةِ فِي قَلِيلِهِ وَكَثِيرِهِ الْخُمْسُ » (Mālik, par al-Ḥaṭṭāb)." },
      { q: "Lequel de ces biens est un trésor au sens de la Loi ?", choix: ["Une jarre enfouie par des gens d'avant l'islam", "Le portefeuille d'un passant", "Un filon d'or", "Une bourse cachée par un voisin musulman"], bonne: 0, explication: "« أَيْ غَيْرِ مُسْلِمٍ وَذِمِّيٍّ » (al-Dardīr)." },
      { q: "À quel autre cinquième compare-t-on celui-ci ?", choix: ["À celui de la récolte", "À celui de l'héritage", "À celui du salaire", "À celui du butin"], bonne: 3, explication: "« وَإِنَّمَا هُوَ كَخُمُسِ الْغَنَائِمِ » (al-Lakhmī, par al-Dasūqī)." },
      { q: "Mise en situation : tu trouves dans un terrain désert quarante pièces d'or très anciennes, d'un royaume disparu avant l'islam. Combien donnes-tu ?", choix: ["Une pièce", "Quatre pièces", "Huit pièces", "Vingt pièces"], bonne: 2, explication: "Un cinquième de quarante. Ibn al-Qāsim et Mālik ne posent pas de minimum (fiche 11b)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "339" },
    alertes: [
      "Le « ص » de Mawāhib porte « دِفْنٌ جَاهِلِيٌّ » ; le titre arabe suit al-Dardīr (n° 1737).",
      "Les textes ne disent rien des lois d'aujourd'hui sur les découvertes et les objets anciens, que beaucoup de pays obligent à déclarer.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 489–490 (Shamela 21604, pages 488–489) ; témoins : al-Kharashī et al-ʿAdawī (91/564) ; al-Mawwāq (21611/925–926) ; ʿUlaysh (21614/603)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-06-11b",
    kitab: "zak", bab: "01", fasl: "06", ordre: 11,
    titre: "Même en cas de doute sur son origine, même s'il est petit, même si c'est un simple objet",
    titre_ar: "وَإِنْ بِشَكٍّ أَوْ قَلَّ أَوْ عَرْضًا",
    objectif: "Savoir traiter un trésor d'origine inconnue, très petit, ou fait d'objets.",
    matn: "وَإِنْ بِشَكٍّ أَوْ قَلَّ أَوْ عَرْضًا",
    regle_pratique: "Tu donnes le cinquième d'un trésor même s'il ne porte aucune marque et que tu ignores qui l'a enfoui, même s'il est tout petit, et même s'il ne contient ni or ni argent, mais du cuivre, du marbre ou des bijoux de pierre.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Trois excuses viennent à l'esprit de celui qui trouve. « Je ne sais pas de qui cela vient. » Quand rien ne permet de le savoir, on suppose que ce sont des gens d'avant l'islam, car ce sont eux, le plus souvent, qui enfouissaient leurs biens. « C'est trop peu. » Le minimum concerne la zakât, et ceci n'en est pas une. « Ce ne sont que des vases de cuivre. » Mālik a hésité sur ce point : un cinquième, puis rien, puis de nouveau un cinquième. Ibn al-Qāsim a retenu ce dernier avis, parce que Mālik le tenait encore quand ils se sont quittés. Une exception pour les pierres : si elles sont prises dans un mur, elles suivent le mur.",
    aqwal: [
      { auteur: "Avis répandu ; Ibn al-Qāsim, d'après le dernier avis de Mālik", avis: "Le cinquième est dû, même sur un petit trésor, même sur des objets.", statut: "mashhur" },
      { auteur: "Ibn Saḥnūn (par al-Dasūqī et al-ʿAdawī)", avis: "On ne donne rien sur un trésor très petit.", statut: "qawl" },
      { auteur: "Mālik (autre avis)", avis: "On ne donne rien sur les objets.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « بِأَنْ لَا يَكُونَ عَلَيْهِ عَلَامَةٌ أَوْ انْطَمَسَتْ » (al-Dardīr) : le doute vient d'une marque absente ou effacée.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "La supposition vaut pour ce qui est enfoui. Un bien d'origine inconnue trouvé sur le sol n'est pas présumé d'avant l'islam (al-ʿAdawī)."
    ],
    exemple: "Autrefois, Hafsa trouve en creusant un puits cinq bols de cuivre, sans aucune inscription. Elle ne sait pas d'où ils viennent. Ils valent cinq dinars. Elle donne le cinquième, soit un bol. Son frère a trouvé trois pièces d'argent usées : il en donne aussi le cinquième de la valeur.",
    erreurs_frequentes: [
      "Appliquer au trésor le minimum de la zakât.",
      "Ne rien donner parce que le trésor n'est ni d'or ni d'argent.",
      "Démonter les pierres d'un mur ancien en les prenant pour un trésor."
    ],
    termes: [
      { ar: "رِكَاز", translit: "rikâz", def: "Trésor enfoui par des gens d'avant l'islam." },
      { ar: "عَرْض", translit: "ʿard", def: "Marchandise ou objet : tout bien autre que l'or et l'argent." }
    ],
    quiz: [
      { q: "Une jarre enfouie ne porte aucune marque. D'où suppose-t-on qu'elle vient ?", choix: ["D'un musulman", "D'un voisin", "D'un voyageur récent", "De gens d'avant l'islam"], bonne: 3, explication: "« لِأَنَّ الْغَالِبَ فِي الدِّفْنِ أَنْ يَكُونَ مِنْ أَهْلِ الْجَاهِلِيَّةِ » (al-Kharashī)." },
      { q: "Ton trésor ne vaut que trois dinars. Que donnes-tu, selon l'avis répandu ?", choix: ["Rien", "Un quarantième", "Un cinquième", "La moitié"], bonne: 2, explication: "« الْمَشْهُورُ أَنَّ الرِّكَازَ يُخَمَّسُ، وَلَوْ كَانَ دُونَ النِّصَابِ » (al-Kharashī)." },
      { q: "Pourquoi Ibn al-Qāsim impose-t-il le cinquième sur les objets ?", choix: ["C'est le dernier avis qu'il a reçu de Mālik", "Le cuivre vaut l'or", "Un juge l'a ordonné", "Les objets sont plus lourds"], bonne: 0, explication: "« آخَرُ مَا فَارَقْنَاهُ أَنَّ فِيهِ الْخُمْسُ » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Mise en situation : tu trouves enfouis dix lingots de plomb très anciens, sans marque lisible. Que fais-tu ?", choix: ["Rien, ce n'est pas de l'or", "Tu donnes l'équivalent de deux lingots", "Tu attends un an", "Tu donnes un quart de lingot"], bonne: 1, explication: "Un cinquième, même pour un objet : « كَالْجَوَاهِرِ وَالنُّحَاسِ وَالرَّصَاصِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "339" },
    alertes: [
      "Segment sans « ص » dans Mawāhib, et sans commentaire d'al-Ḥaṭṭāb à cet endroit ; il parle du doute plus loin, à propos des objets trouvés (fiche 18). La fiche suit al-Dardīr. La page indiquée est celle des segments voisins.",
      "Texte : al-Mawwāq (21611/926) porte « سِيَّمَا أَهْلُ الْإِسْلَامِ », « surtout » ; lire « سِيمَا », « la marque ». Lecture proposée d'après le sens (n° 1749).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 490 (Shamela 21604, page 489) ; témoins : al-Kharashī et al-ʿAdawī (91/564) ; al-Mawwāq (21611/926) ; ʿUlaysh (21614/603)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-06-12",
    kitab: "zak", bab: "01", fasl: "06", ordre: 12,
    titre: "Même s'il est trouvé par un esclave (droit ancien) ou un non-musulman",
    titre_ar: "أَوْ وَجَدَهُ عَبْدٌ أَوْ كَافِرٌ",
    objectif: "Savoir que le cinquième ne dépend pas de la personne qui trouve.",
    matn: "أَوْ وَجَدَهُ عَبْدٌ أَوْ كَافِرٌ",
    regle_pratique: "Le cinquième est dû quelle que soit la personne qui trouve le trésor ou la pépite : homme ou femme, adulte ou enfant, riche, pauvre ou endetté, musulman ou non. Être dans le besoin ne permet pas de tout garder.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Pour la zakât, on regarde d'abord la personne. Est-elle musulmane ? A-t-elle des dettes ? Pour le trésor, on ne regarde que l'objet. Le cinquième est comme une part qui n'a jamais été à toi. Tu l'as trouvée, tu la remets. Voilà pourquoi un esclave autrefois, un non-musulman ou un enfant étaient soumis à la même règle. Al-Ḥaṭṭāb rapporte d'at-Tūnisī que nul ne diverge pour la femme et l'enfant. Mālik pense à celui qui serait tenté : le pauvre. Il n'a pas le droit d'emporter le tout en disant que l'aumône est faite pour lui. Il garde sa part, et le cinquième suit son chemin.",
    aqwal: [
      { auteur: "Avis répandu (al-Kharashī)", avis: "Celui qui trouve n'a pas besoin d'être libre et musulman : le cinquième est dû.", statut: "mashhur" },
      { auteur: "At-Tūnisī (par al-Ḥaṭṭāb)", avis: "Aucune divergence pour le trésor trouvé par une femme ou un enfant.", statut: "non_precise" },
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Le pauvre qui trouve un trésor ne peut pas tout garder à cause de sa pauvreté.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « (عَبْدٌ أَوْ كَافِرٌ) أَوْ صَبِيٌّ أَوْ مَدِينٌ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb tire l'accord sur la femme et l'enfant du chapitre sur le butin, dans at-Tawḍīḥ."
    ],
    divergences: [],
    exemple: "Autrefois, une fillette de huit ans trouve dans le désert un petit coffre de vingt pièces d'or très anciennes. Son père doit beaucoup d'argent. Il remet quand même quatre pièces à l'autorité au nom de sa fille. Les seize autres sont à elle, et non à ses créanciers à lui.",
    erreurs_frequentes: [
      "Croire que des dettes dispensent du cinquième, comme pour l'or que l'on possède.",
      "Garder le cinquième parce que l'on est pauvre."
    ],
    termes: [
      { ar: "خُمُس", translit: "khoumous", def: "Le cinquième : part due sur un trésor enfoui, une pépite ou un butin." },
      { ar: "رِكَاز", translit: "rikâz", def: "Trésor enfoui par des gens d'avant l'islam." }
    ],
    quiz: [
      { q: "Un homme très endetté trouve un trésor. Doit-il le cinquième ?", choix: ["Non, ses dettes l'en dispensent", "Seulement la moitié", "Oui", "Seulement après avoir payé ses dettes"], bonne: 2, explication: "« غَنِيٌّ، أَوْ فَقِيرٌ أَوْ مَدِينٌ » (al-Kharashī)." },
      { q: "Que dit Mālik du pauvre qui trouve un trésor ?", choix: ["Il garde tout", "Il ne peut pas tout garder", "Il ne garde rien", "Il le partage avec ses voisins"], bonne: 1, explication: "« وَلَا يَسَعُ الْفَقِيرَ أَنْ يَذْهَبَ بِجَمِيعِهِ » (Mālik, par al-Mawwāq)." },
      { q: "Un enfant trouve un trésor. Que dit-on du cinquième ?", choix: ["On attend qu'il soit adulte", "Les savants de l'école divergent", "Il n'est pas dû", "Il est dû, sans divergence"], bonne: 3, explication: "« لَا خِلَافَ فِي تَخْمِيسِ رِكَازٍ وَجَدَهُ صَبِيٌّ أَوْ امْرَأَةٌ » (at-Tūnisī, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : autrefois, un voyageur chrétien trouve dans une plaine déserte, en pays musulman, cent pièces d'argent d'avant l'islam. Combien remet-il ?", choix: ["Vingt pièces", "Rien, il n'est pas musulman", "Deux pièces et demie", "Cent pièces"], bonne: 0, explication: "« بَلْ يُخَمَّسُ، وَإِنْ وَجَدَهُ عَبْدٌ أَوْ كَافِرٌ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "339" },
    alertes: [
      "Texte : ʿUlaysh (21614/603) porte « حُرٌّ مُسْلِمٌ بَالِغٌ غَيْرَ دَيْنٍ » ; lire « غَيْرُ مَدِينٍ », « sans dettes ». Lecture proposée d'après le sens et al-Dardīr (n° 1750).",
      "La mention de l'esclave relève du droit ancien.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 490 (Shamela 21604, page 489) ; témoins : al-Kharashī (91/564) ; al-Mawwāq (21611/925–926) ; ʿUlaysh (21614/603)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-06-13",
    kitab: "zak", bab: "01", fasl: "06", ordre: 13,
    titre: "Sauf s'il a fallu beaucoup de dépenses ou de travail pour le sortir : on donne alors la zakât ordinaire",
    titre_ar: "إلَّا لِكَبِيرِ نَفَقَةٍ أَوْ عَمَلٍ فِي تَخْلِيصِهِ فَقَطْ فَالزَّكَاةُ",
    objectif: "Savoir quand un trésor ou une pépite ne doit plus qu'un quarantième.",
    matn: "إلَّا لِكَبِيرِ نَفَقَةٍ أَوْ عَمَلٍ فِي تَخْلِيصِهِ فَقَطْ فَالزَّكَاةُ",
    regle_pratique: "Sortir le trésor ou la pépite t'a demandé beaucoup d'argent ou beaucoup de travail. Tu ne donnes plus un cinquième, mais un quarantième. Selon l'avis le plus fort, les gros frais du voyage pour y arriver comptent aussi.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Pourquoi demandait-on un cinquième ? Parce que le trésor était tombé dans tes mains sans effort. Imagine maintenant un homme qui engage dix ouvriers et creuse pendant deux mois. Ce qu'il sort de terre, il l'a gagné. On le traite comme un mineur : un quarantième. Mālik dit avoir entendu des savants donner cette définition : un trésor, c'est ce que l'on trouve sans dépenser d'argent ni fournir un grand travail. Khalīl limite la règle aux frais pour le « dégager ». Al-Ḥaṭṭāb explique : le sortir de terre, et non le purifier, puisqu'un trésor est déjà pur. Khalīl écarte donc les frais de route. Al-Dardīr rapporte cela, puis donne pour plus fort l'avis contraire.",
    aqwal: [
      { auteur: "Mālik, dernier avis (al-Muwaṭṭaʾ) ; lecture d'al-Lakhmī", avis: "Beaucoup d'argent ou de travail : ce n'est plus un trésor, on donne un quarantième.", statut: "non_precise" },
      { auteur: "Mālik, premier avis ; lecture d'Ibn Yūnus", avis: "Un cinquième dans tous les cas.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « (فَالزَّكَاة) رُبْعُ الْعُشْرِ دُونَ الْخُمُسِ » (al-Dardīr). Pour les frais de voyage, différent de Khalīl : « وَالرَّاجِحُ أَنَّهَا تُخْرِجُهُ أَيْضًا فَيُزَكَّى » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "« Dégager » veut dire « sortir de terre » ; une autre copie de Khalīl porte d'ailleurs « l'obtenir » (al-Ḥaṭṭāb).",
      "De l'or pris dans un mur : si l'extraire rapporte plus que le salaire de l'ouvrier, on en donne la zakât ; sinon, rien (al-Ḥaṭṭāb, d'après an-Nawādir)."
    ],
    divergences: [
      "Faut-il alors atteindre le minimum ? Al-Kharashī : oui, la zakât vient « avec ses conditions ». Al-Dasūqī et ʿUlaysh : non, on donne le quarantième sans condition.",
      "L'exception vaut-elle pour la pépite ? Oui, dit al-Dardīr, qui retient cet avis ; d'autres la réservent au trésor."
    ],
    exemple: "Autrefois, Nadir lit dans un vieux récit qu'un trésor dort au pied d'une colline. Il paie huit ouvriers pendant un mois et trouve quatre cents dinars. Il donne dix dinars, un quarantième. Son cousin a heurté une jarre de cent dinars en plantant un arbre : il en donne vingt, un cinquième.",
    erreurs_frequentes: [
      "Croire que quelques coups de pelle suffisent pour passer au quarantième : il faut de gros frais ou un grand travail.",
      "S'arrêter à la lettre de Khalīl pour les frais de voyage."
    ],
    termes: [
      { ar: "رِكَاز", translit: "rikâz", def: "Trésor enfoui par des gens d'avant l'islam." },
      { ar: "رُبُعُ الْعُشْرِ", translit: "roubouʿou l-ʿouchr", def: "Le quart du dixième, c'est-à-dire un quarantième : la part à donner sur l'or et l'argent." }
    ],
    quiz: [
      { q: "Tu as payé vingt ouvriers pendant trois semaines pour sortir un trésor. Que donnes-tu ?", choix: ["Un cinquième", "Un quarantième", "Un dixième", "Rien"], bonne: 1, explication: "« فَالْوَاجِبُ الْقَدْرُ الْمُخْرَجُ فِي الزَّكَاةِ وَهُوَ رُبْعُ الْعُشْرِ » (al-Dasūqī)." },
      { q: "Tu n'as rien payé pour creuser, mais ton voyage a coûté très cher. Que dit l'avis le plus fort ?", choix: ["Le voyage ne compte pas : un cinquième", "Tu ne dois rien", "Le voyage compte aussi : un quarantième", "Tu donnes la moitié"], bonne: 2, explication: "« وَالرَّاجِحُ أَنَّهَا تُخْرِجُهُ أَيْضًا فَيُزَكَّى » (al-Dardīr)." },
      { q: "Selon Mālik dans al-Muwaṭṭaʾ, qu'est-ce qu'un trésor ?", choix: ["Ce que l'on trouve sans dépenses ni grand travail", "Tout ce qui vaut cher", "Ce qui vient d'une mine", "Ce que l'on trouve en creusant longtemps"], bonne: 0, explication: "« مَا لَمْ يُطْلَبْ بِمَالٍ وَلَا كَبِيرِ عَمَلٍ » (al-Muwaṭṭaʾ, par al-Mawwāq)." },
      { q: "Mise en situation : en creusant les fondations de ta maison, tu heurtes une vieille jarre de deux cents pièces d'argent d'avant l'islam. La sortir t'a pris dix minutes. Combien donnes-tu ?", choix: ["Cinq pièces", "Rien", "Vingt pièces", "Quarante pièces"], bonne: 3, explication: "Un cinquième, car tu n'as eu ni gros frais ni grand travail : « إذَا لَمْ يَحْتَجْ لِكَبِيرِ نَفَقَةٍ فِي تَخْلِيصِهِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "339-340" },
    alertes: [
      "La règle pratique suit al-Dardīr pour les frais de voyage, et non la lettre de Khalīl.",
      "Le « ص » de Mawāhib porte « أَوْ عَمِلَ » ; le titre arabe suit al-Dardīr. Autre copie : « تَحْصِيلِهِ », jugée plus claire par al-Dardīr (n° 1738).",
      "Les textes lus ne disent pas à partir de quelle dépense ou de quel travail on parle de « beaucoup ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 490 (Shamela 21604, page 489) ; témoins : al-Kharashī et al-ʿAdawī (91/564) ; al-Mawwāq (21611/926–927) ; ʿUlaysh (21614/603–604)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-295 */
]);
