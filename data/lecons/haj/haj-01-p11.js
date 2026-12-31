/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 11 — v1.3
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p10.js — haj-01-12 (le jour de la fête), à partir de la fiche 17 ; puis haj-01-13 (les jours de Minā).
   v1.0 : unité 394 — haj-01-12-17 à -24 (Mawāhib, t. 3, p. 130–131 ; al-Dardīr / al-Dasūqī, t. 2, p. 47–48)
          (2026-12-31) ; n° 2424 ; témoins : al-Kharashī et al-ʿAdawī (91/689–691), al-Mawwāq (21611/1222–1224),
          ʿUlaysh (21614/804–806), at-Tawḍīḥ (14442/1110–1111).
   v1.1 : unité 395 — haj-01-12-25 à -27, la synthèse haj-01-12-syn, et haj-01-13-01 à -04 (Mawāhib, t. 3, p. 131–132 ;
          al-Dardīr / al-Dasūqī, t. 2, p. 48–49) (2026-12-31) ; n° 2425 ; témoins : al-Kharashī et al-ʿAdawī (91/691–692),
          al-Mawwāq (21611/1224–1226), ʿUlaysh (21614/806–808), at-Tawḍīḥ (14442/1107–1116).
   v1.2 : unité 396 — haj-01-13-05 à -12 (Mawāhib, t. 3, p. 132–134 ; al-Dardīr / al-Dasūqī, t. 2, p. 49–50)
          (2026-12-31) ; n° 2426 et 2427 ; témoins : al-Kharashī et al-ʿAdawī (91/691–693), al-Mawwāq (21611/1223–1228),
          ʿUlaysh (21614/809–811), at-Tawḍīḥ (14442/1112–1121) ; fiche 13-04 complétée (at-Tawḍīḥ, 14442/1121).
   v1.3 : unité 397 — haj-01-13-13 à -20 (Mawāhib, t. 3, p. 134–136 ; al-Dardīr / al-Dasūqī, t. 2, p. 50–52)
          (2026-12-31) ; n° 2428 à 2435 ; témoins : al-Kharashī et al-ʿAdawī (91/693–694), al-Mawwāq (21611/1228–1230),
          ʿUlaysh (21614/812–815), at-Tawḍīḥ (14442/1115, 1117). */
App.data.ajouterFiches([
  /* Unité 394 — haj-01-12-17 à -24 : les retards, le malade, le rattrapage */
  {
    id: "haj-01-12-17",
    kitab: "haj", bab: "01", fasl: "12", ordre: 17,
    titre: "Rentrer chez soi sans s'être rasé oblige aussi à une bête",
    titre_ar: "كَتَأْخِيرِ الْحَلْقِ لِبَلَدِهِ",
    objectif: "Savoir quoi faire si l'on est rentré sans avoir coupé ses cheveux.",
    matn: "كَتَأْخِيرِ الْحَلْقِ لِبَلَدِهِ",
    regle_pratique: "Coupe ou rase tes cheveux avant de rentrer chez toi : c'est obligatoire. Tu es rentré sans l'avoir fait, même par oubli ? Fais-le dès que tu y penses, et offre une bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une bête, que l'on ait oublié, ignoré la règle ou fait exprès. Et les cheveux restent à couper."
    },
    explication: "On imagine mal comment on peut oublier cela. Et pourtant ! On sort du grand tour épuisé, on dort, on fait les valises, et trois jours plus tard, dans le miroir du couloir, à la maison : tous ses cheveux. Le geste n'est pas perdu, il est en retard. Tu le fais, là, devant ton miroir, et tu paies ce retard. Et si tu étais encore à La Mecque, un peu après les jours de Minā ? Là, al-Moudawwana est douce : rien à payer. Ce qui coûte, c'est d'être rentré, ou d'avoir vraiment trop attendu. Personne ne donne un nombre de jours exact.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Dasūqī)", avis: "Se raser à La Mecque pendant ou après les jours de Minā : rien. Rentré chez soi, par ignorance ou par oubli : on se rase ou l'on raccourcit, et l'on offre une bête.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Si cela a trop duré après le grand tour, une bête ; il n'y a pas de limite précise.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Quitter Minā et se raser ailleurs, pendant les mois du pèlerinage, ne coûte rien.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : une bête pour celui qui retarde ses cheveux « وَلَوْ سَهْوًا لِبَلَدِهِ وَلَوْ قَرُبَتْ », même par oubli, jusqu'à son pays, même proche (al-Dardīr). Un très long retard suffit aussi (al-Dasūqī, d'après at-Tounousī).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui s'en souvient à La Mecque, avant le grand tour, coupe ses cheveux, puis fait le grand tour (Ibn al-Qāsim, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Dardīr demande aussi une bête dès que les jours des cailloux sont passés, même si l'on est resté à Minā. Al-Dasūqī le corrige : al-Moudawwana dit le contraire."
    ],
    exemple: "Josselin se brosse les dents dans sa salle de bains, à Quimper. Il chantonne. Il lève les yeux, il voit sa tignasse dans la glace, et la brosse reste en l'air. « Céleste ! » Elle arrive en courant, elle croit qu'il est tombé. Il montre ses cheveux du doigt, la bouche pleine de mousse. Elle met trois secondes à comprendre. « Non. Tu n'as pas… » Il secoue la tête. Elle ouvre le tiroir, elle prend les ciseaux, elle les pose dans sa main. « D'abord ça. » La première mèche tombe dans le lavabo. « Et après ? » « Après, une bête. » Il se remet à couper, sans chantonner.",
    erreurs_frequentes: [
      "Croire que l'oubli efface tout.",
      "Payer la bête et garder ses cheveux tels quels.",
      "Croire que le pèlerinage est perdu."
    ],
    termes: [
      { ar: "حِلَاق", translit: "hilâq", def: "Se raser la tête à la fin du pèlerinage ou de la ʿoumra ; ce n'est pas un pilier, mais c'est obligatoire." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "On rentre chez soi sans avoir coupé ses cheveux. Que faut-il faire ?", choix: ["Rien", "Les couper, et offrir une bête", "Refaire le pèlerinage", "Seulement offrir une bête"], bonne: 1, explication: "« حَلَقَ، أَوْ قَصَّرَ وَأَهْدَى » (al-Moudawwana, par al-Dasūqī)." },
      { q: "Et si c'était un simple oubli ?", choix: ["C'est pareil : une bête", "Rien à faire", "Un jour de jeûne", "Une demi-bête"], bonne: 0, explication: "« كَتَأْخِيرِ الْحَلْقِ وَلَوْ سَهْوًا » (al-Dardīr)." },
      { q: "Mise en situation : Céleste est encore à La Mecque, deux jours après la fin de Minā, et s'aperçoit qu'elle n'a pas raccourci ses cheveux. Que doit-elle, selon al-Moudawwana ?", choix: ["Une bête", "Deux bêtes", "Retourner à ʿArafa", "Rien : elle les raccourcit tout de suite"], bonne: 3, explication: "« وَإِنْ حَلَقَ بِمَكَّةَ أَيَّامَ التَّشْرِيقِ أَوْ بَعْدَهَا… فَلَا شَيْءَ عَلَيْهِ » (al-Moudawwana, par al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "130" },
    alertes: [
      "Mawāhib écrit « كَتَأْخِيرِهِ الْحَلْقَ ». Même sens (n° 2390).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 47 (Shamela 21604, page 597) ; témoins : al-Kharashī et al-ʿAdawī (91/689) ; al-Mawwāq (21611/1222) ; ʿUlaysh (21614/804)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-18",
    kitab: "haj", bab: "01", fasl: "12", ordre: 18,
    titre: "Retarder le grand tour jusqu'au mois suivant aussi",
    titre_ar: "أَوْ الْإِفَاضَةِ لِلْمُحَرَّمِ",
    objectif: "Savoir jusqu'à quand on peut faire le grand tour sans rien devoir.",
    matn: "أَوْ الْإِفَاضَةِ لِلْمُحَرَّمِ",
    regle_pratique: "Fais le grand tour avant la fin du mois du pèlerinage : c'est obligatoire. De même pour tes sept trajets, s'il t'en reste à faire. Au-delà, tu dois toujours les faire, et tu offres une bête en plus.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une bête. Le grand tour reste dû, car c'est un pilier."
    },
    explication: "On t'a dit : le jour même, si tu peux. Bien. Mais la vie s'en mêle : la fièvre, les règles qui arrivent, un enfant malade. Combien de temps as-tu ? Tout le mois. Il reste une vingtaine de jours après la fête, et tant qu'ils courent, tu ne dois rien. Le dernier soir, quand le soleil se couche et que le mois de mouḥarram commence, une porte se ferme derrière toi. Ton pèlerinage n'est pas perdu : le grand tour t'attend toujours, et il t'attendra des années. Seulement, tu l'auras fait hors de sa saison. Une bête, une seule, même si les trajets étaient en retard avec lui.",
    aqwal: [
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Celui qui retarde à la fois le grand tour et les trajets doit une seule bête.", statut: "non_precise" },
      { auteur: "al-Qarāfī (par al-Mawwāq)", avis: "Le choix de l'école est la fin du mois : la bête est due dès que mouḥarram commence.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (at-Tawḍīḥ)", avis: "La bête vient de ce que l'on a fait un pilier hors des mois du pèlerinage.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : une bête pour celui qui retarde « الْإِفَاضَةِ، أَوْ السَّعْيِ », le grand tour ou les trajets, jusqu'au mois de mouḥarram (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Grand tour fait à temps, mais trajets oubliés jusqu'en mouḥarram ? On refait le grand tour, puis les trajets, et l'on offre une bête (Sanad, par al-Ḥaṭṭāb).",
      "Cheveux non coupés avant de rentrer, et grand tour retardé jusqu'en mouḥarram : cela fait deux bêtes (al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Klara compte les cases du calendrier. La fièvre l'a clouée au lit dès le lendemain de la fête. Dix jours, douze jours. « Je n'ai pas fait mon grand tour », répète-t-elle à chaque réveil. Ce matin, elle s'est levée toute seule. Ses jambes tremblent encore. Léandre lui tend sa canne, il montre la date. « Il reste une semaine avant mouḥarram. » « Et si je suis trop lente ? » « Une semaine, Klara. Pour sept tours. » Elle s'appuie sur lui. Ils descendent l'escalier marche après marche. Dehors, la lumière la fait cligner des yeux. Elle n'a jamais trouvé une rue aussi belle.",
    erreurs_frequentes: [
      "Rentrer chez soi sans avoir fait le grand tour, en croyant qu'une bête le remplace.",
      "Paniquer parce qu'on ne l'a pas fait le jour de la fête."
    ],
    termes: [
      { ar: "طَوَافُ الْإِفَاضَةِ", translit: "tawâfou l-ifâda", def: "Le grand tour : les sept tours obligatoires de la Kaʿba, après ʿArafa." },
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." },
      { ar: "الْمُحَرَّمُ", translit: "al-mouharram", def: "Mouḥarram : le premier mois de l'année lunaire, juste après le mois du pèlerinage." }
    ],
    quiz: [
      { q: "À partir de quand le retard du grand tour coûte-t-il une bête ?", choix: ["Dès le soir de la fête", "Dès la fin des jours de Minā", "Dès que le mois de mouḥarram commence", "Jamais"], bonne: 2, explication: "« أَوْ الْإِفَاضَةِ لِلْمُحَرَّمِ » (Khalīl)." },
      { q: "La bête remplace-t-elle le grand tour ?", choix: ["Oui", "Non : il faut faire les deux", "Oui, si l'on est loin", "Oui, pour les malades"], bonne: 1, explication: "« فَيُفِيضُ فِي الْأُولَى… وَيُهْدِي » (ʿUlaysh) : il fait le grand tour, et offre une bête." },
      { q: "Mise en situation : Klara fait son grand tour deux semaines après la fête, toujours dans le mois du pèlerinage. Que doit-elle ?", choix: ["Rien", "Une bête", "Deux bêtes", "Trois jours de jeûne"], bonne: 0, explication: "La bête n'est due qu'« بِدُخُولِ الْمَحْرَمِ », à l'entrée de mouḥarram (al-Qarāfī, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "130" },
    alertes: [
      "Al-Dardīr, al-Kharashī et al-Mawwāq impriment « لِلْمُحْرِمِ » (« pour le pèlerin »), et ʿUlaysh « الْإِضَافَةِ » (« l'ajout ») ; nous gardons « الْإِفَاضَةِ لِلْمُحَرَّمِ », « le grand tour, jusqu'en mouḥarram » (n° 2391). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 47 (Shamela 21604, page 597) ; témoins : al-Kharashī et al-ʿAdawī (91/689–690) ; al-Mawwāq (21611/1222–1223) ; ʿUlaysh (21614/804) ; at-Tawḍīḥ (14442/1110–1111)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-19",
    kitab: "haj", bab: "01", fasl: "12", ordre: 19,
    titre: "Jeter un caillou, ou tous, la nuit au lieu du jour : une bête",
    titre_ar: "وَرَمْيِ كُلِّ حَصَاةٍ أَوْ الْجَمِيعِ لِلَّيْلِ",
    objectif: "Savoir ce que coûtent des cailloux jetés après le coucher du soleil.",
    matn: "وَرَمْيِ كُلِّ حَصَاةٍ أَوْ الْجَمِيعِ لِلَّيْلِ",
    regle_pratique: "Jette tes cailloux avant le coucher du soleil : c'est obligatoire. La nuit tombée, il est trop tard pour ce jour-là : tu les jettes quand même, et tu offres une bête. Un seul caillou en retard ou tous, c'est le même prix.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une bête, pour un seul caillou comme pour tous. On les jette quand même (fiche 23)."
    },
    explication: "Le soleil est une horloge, à Minā. Le jour, tes cailloux sont à l'heure. La nuit, ils sont en retard, et ce retard se paie. Une bête pour un caillou ? Oui, même pour un seul ! Cela paraît sévère, mais regarde l'autre moitié de la règle : une bête aussi pour les vingt et un cailloux de la journée, tous ensemble. On ne multiplie pas. Ce que l'on demande, c'est que ce soit fini avant la nuit. Alors, avant de partir, compte. Sept, et sept, et sept. Le caillou que l'on oublie est toujours le dernier, celui qui est resté au fond de la poche.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Celui qui a laissé des cailloux jusqu'au coucher les jette la nuit ; et il préfère qu'il doive une bête.", statut: "non_precise" },
      { auteur: "al-Kharashī", avis: "La nuit est un temps de rattrapage : on jette, et l'on doit une bête.", statut: "mashhur" },
      { auteur: "al-Bājī (par al-Mawwāq)", avis: "Il hésite : la nuit est-elle encore à l'heure, ou déjà un rattrapage ?", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَدَمٌ وَاحِدٌ لِتَأْخِيرِ حَصَاةٍ أَوْ أَكْثَرَ », une seule bête pour un caillou retardé ou davantage, du jour à la nuit (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "L'heure normale : pour la grande stèle, le jour de la fête, de l'aube au coucher ; pour les trois jours suivants, de midi au coucher (al-Kharashī)."
    ],
    divergences: [],
    exemple: "« Vingt et un », annonce Rainier, content de lui. Ils sont à mi-chemin de la tente, le ciel est tout orange. Il plonge la main dans sa poche pour chercher son mouchoir, et ses doigts touchent quelque chose de rond. Il s'arrête net. Il sort un caillou. « Vingt », corrige Sybille. Ils regardent le caillou, puis le soleil, un doigt au-dessus de la crête. Aucun des deux n'a dit « cours ». Ils ont juste couru. Les sandales claquent, les gens s'écartent, Rainier brandit son bras. « Allâhou akbar ! » Le caillou touche la stèle. Le soleil, une minute plus tard, touche la montagne.",
    erreurs_frequentes: [
      "Jeter ses cailloux la nuit par confort, en croyant que cela revient au même.",
      "Croire qu'il est inutile de les jeter une fois la nuit tombée."
    ],
    termes: [
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Avant quand faut-il jeter ses cailloux ?", choix: ["Avant minuit", "Avant l'aube suivante", "Avant midi", "Avant le coucher du soleil"], bonne: 3, explication: "« عَنْ وَقْتِ الْأَدَاءِ وَهُوَ النَّهَارُ » (al-Dardīr) : l'heure normale, c'est le jour." },
      { q: "On a retardé vingt et un cailloux jusqu'à la nuit. Combien de bêtes ?", choix: ["Vingt et une", "Trois", "Une", "Aucune"], bonne: 2, explication: "« أَوْ الْجَمِيعِ لِلَّيْلِ » (Khalīl) ; « فَدَمٌ وَاحِدٌ » (al-Dardīr)." },
      { q: "Mise en situation : Rainier retrouve un caillou dans sa poche, une heure après le coucher. Que fait-il ?", choix: ["Il le jette, et offre une bête", "Il le garde en souvenir", "Il recommence les vingt et un", "Rien"], bonne: 0, explication: "« وَرَمْيِ كُلِّ حَصَاةٍ » (Khalīl) : un seul caillou retardé suffit." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "130" },
    alertes: [
      "Beaucoup de pèlerins jettent aujourd'hui la nuit à cause de la foule. Ces textes n'en parlent pas : si l'on t'y oblige, demande à un savant.",
      "Texte d'al-Mawwāq (21611/1223) : « الْمَرَّةُ اسْمٌ لِلْحَصَاةِ » (« “la fois” est le nom du caillou ») ; le contexte demande « الْجَمْرَةُ », « le mot jamra désigne le caillou » (n° 2424). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 47 (Shamela 21604, page 597) ; témoins : al-Kharashī (91/690–691) ; al-Mawwāq (21611/1223–1224) ; ʿUlaysh (21614/805)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-20",
    kitab: "haj", bab: "01", fasl: "12", ordre: 20,
    titre: "Même pour un petit enfant ou pour quelqu'un qui ne peut pas",
    titre_ar: "وَإِنْ لِصَغِيرٍ لَا يُحْسِنُ الرَّمْيَ أَوْ عَاجِزٍ",
    objectif: "Savoir qui doit la bête quand un enfant ou un malade n'a pas jeté ses cailloux.",
    matn: "وَإِنْ لِصَغِيرٍ لَا يُحْسِنُ الرَّمْيَ أَوْ عَاجِزٍ",
    regle_pratique: "Ton enfant est trop petit pour lancer ? Jette ses cailloux à sa place avant le coucher du soleil, et tu ne dois rien. Si tu tardes, c'est toi qui dois la bête. Pour un adulte malade, c'est différent : il doit une bête, même si quelqu'un a jeté pour lui à l'heure.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Enfant : une bête, due par celui qui l'a emmené. Malade : une bête, sur son propre argent."
    },
    explication: "Deux personnes ne peuvent pas lancer : un bébé et un malade. Quelqu'un lance pour les deux. L'un ne doit rien, l'autre doit une bête. Injuste ? Réfléchis à qui fait le pèlerinage. Le bébé, lui, ne fait rien : on le porte, on tourne pour lui, on lance pour lui. Du début à la fin, c'est toi. Quand tu lances, le geste est donc fait par celui qui devait le faire. Le malade, au contraire, a tout fait lui-même : ʿArafa, les tours, la nuit. Il ne manque que ce geste-là, et c'est un autre qui l'a fait. Il reste comme un trou dans son pèlerinage. La bête le comble.",
    aqwal: [
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "L'enfant n'est pas l'auteur des gestes ; le malade est l'auteur de tous les autres. Quand on jette pour lui, c'est comme si ce geste manquait.", statut: "non_precise" },
      { auteur: "Mouḥammad Ibn al-Mawwāz (par al-Mawwāq)", avis: "L'enfant assez grand pour savoir lancer le fait lui-même. La bête est due par celui qui l'a emmené, s'il n'a pas jeté pour lui.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : pour le petit enfant ou le fou, « وَالدَّمُ عَلَى الْوَلِيِّ », la bête est due par l'adulte responsable, s'il a tardé ; pour celui qui ne peut pas, elle est due sur son propre argent (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb : se faire remplacer n'efface pas la bête du malade ; seul son rétablissement avant le coucher, s'il jette alors lui-même, l'efface.",
    tanbihat: [
      "Celui qui a perdu connaissance suit la règle du malade ; celui qui n'a pas sa raison, celle de l'enfant (al-Kharashī)."
    ],
    divergences: [],
    exemple: "Anicet a deux séries de cailloux, une dans chaque poche. La gauche pour lui, la droite pour Lila, dix-huit mois, qui dort dans l'écharpe contre sa poitrine. Il a jeté les siens. Il commence ceux de la petite. « Allâhou akbar. » Elle ouvre un œil. Au quatrième, elle tend la main vers le caillou et l'attrape. Elle le regarde, très intéressée, et elle le met dans sa bouche. « Non, non, non ! » Vivette éclate de rire, elle glisse un doigt, elle récupère le caillou tout mouillé. Anicet le lance. Lila suit la courbe des yeux, la bouche ouverte, comme si c'était elle qui l'avait fait.",
    erreurs_frequentes: [
      "Oublier les cailloux du petit parce qu'il dort.",
      "Croire que le malade ne doit rien puisqu'un ami a jeté pour lui."
    ],
    termes: [
      { ar: "وَلِيّ", translit: "waliyy", def: "Tuteur : le père, ou celui qui a la charge de l'enfant ; c'est lui qui ordonne la prière." },
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "Le père jette à temps les cailloux de son bébé. Que doit-on ?", choix: ["Une bête, pour le bébé", "Rien", "Une bête, pour le père", "Deux bêtes"], bonne: 1, explication: "« وَأَمَّا الصَّبِيُّ إذَا رَمَى عَنْهُ وَلِيُّهُ فَلَا هَدْيَ فِي ذَلِكَ » (al-Ḥaṭṭāb)." },
      { q: "Un ami jette à temps pour un adulte malade, qui ne guérit pas. Que doit le malade ?", choix: ["Rien", "Deux bêtes", "Un jeûne d'un jour", "Une bête"], bonne: 3, explication: "« لَكِنَّ اسْتِنَابَتَهُ لَا تُسْقِطُ عَنْهُ الْهَدْيَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Anicet s'est endormi, et la nuit est tombée sans qu'il ait jeté les cailloux de Lila. Qui doit la bête ?", choix: ["Lila, plus tard", "Personne", "Anicet", "L'organisateur du voyage"], bonne: 2, explication: "« فَالدَّمُ وَاجِبٌ عَلَى مَنْ أَحَجَّهُمَا » (al-Dasūqī), celui qui les a emmenés en pèlerinage." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "130–131" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 47–48 (Shamela 21604, pages 597–598) ; témoins : al-Kharashī et al-ʿAdawī (91/690) ; al-Mawwāq (21611/1223) ; ʿUlaysh (21614/805)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-21",
    kitab: "haj", bab: "01", fasl: "12", ordre: 21,
    titre: "Celui qui ne peut pas les fait jeter par un autre",
    titre_ar: "وَيَسْتَنِيبُ فَيَتَحَرَّى وَقْتَ الرَّمْيِ وَيُكَبِّرُ",
    objectif: "Savoir se faire remplacer pour les cailloux.",
    matn: "وَيَسْتَنِيبُ فَيَتَحَرَّى وَقْتَ الرَّمْيِ وَيُكَبِّرُ",
    regle_pratique: "Tu ne peux vraiment pas jeter tes cailloux ? Demande à quelqu'un de le faire pour toi, dans les temps : c'est obligatoire. De ton lit, devine le moment où il lance, et dis « Allâhou akbar » pour chaque caillou. Tu dois quand même une bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Ne demander à personne est une faute, en plus de la bête."
    },
    explication: "Tu es allongé, la fièvre au front, et là-bas, à un kilomètre, ton ami avance avec tes cailloux. Tu crois que tu es dehors ? Non. Tu calcules : il doit y être, maintenant. Il lève le bras. Et toi, dans ta tente, tu dis : « Allâhou akbar. » Une fois. Deux fois. Sept fois. Ta voix et son bras font un seul geste. C'est une des plus belles règles de ce chapitre : le malade n'est pas dispensé, il participe. Quand il devine que l'autre s'est arrêté pour invoquer Dieu, il invoque aussi. À quoi sert le remplaçant, si la bête reste due ? À ce que tu n'aies aucune faute.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "Si l'on ne peut pas porter le malade, ou s'il ne peut pas lancer, un autre jette pour lui.", statut: "non_precise" },
      { auteur: "Mouḥammad Ibn al-Mawwāz (par al-Mawwāq)", avis: "Le remplaçant doit avoir jeté d'abord pour lui-même. Le malade devine l'heure, et dit « Allâhou akbar » pour chaque caillou. Il doit une bête, car c'est un autre qui a jeté.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il se fait remplacer, « وَفَائِدَةُ الِاسْتِنَابَةِ سُقُوطُ الْإِثْمِ », ce qui lui évite la faute, mais non la bête ; il guette l'heure et dit « Allâhou akbar » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Si le remplaçant tarde jusqu'à la nuit, cela fait une seconde bête : pour lui s'il n'avait pas d'excuse, pour le malade s'il en avait une (al-Dasūqī).",
      "Pour la grande stèle, le jour de la fête, le malade qui espère guérir le jour même ne se fait pas remplacer ; les jours suivants, il le peut (al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Ottilie a remonté la couverture jusqu'au menton. Maxime est parti il y a vingt minutes, son petit sac de cailloux dans la main. Elle ferme les yeux, elle le suit. Il longe les tentes blanches. Il tourne à droite. Il se fait bousculer, il dit pardon, il dit toujours pardon. « Maintenant », murmure-t-elle. « Allâhou akbar. » Dans la tente vide, sa voix la surprend. Elle continue, six fois encore, un doigt après l'autre sur la laine. Une heure plus tard, Maxime entre, couvert de poussière. « C'est fait. » « Je sais, dit-elle. J'y étais. »",
    erreurs_frequentes: [
      "Se faire remplacer par simple peur de la foule, alors qu'on peut jeter soi-même.",
      "Envoyer quelqu'un qui n'a pas encore jeté ses propres cailloux.",
      "Rester au lit sans rien dire ni demander à personne."
    ],
    termes: [
      { ar: "الِاسْتِنَابَةُ", translit: "al-istinâba", def: "Demander à quelqu'un de faire un geste à sa place." },
      { ar: "تَكْبِير", translit: "takbîr", def: "Dire « Allâhou akbar » (Dieu est plus grand)." },
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "Que fait le malade pendant que l'autre jette pour lui ?", choix: ["Il devine le moment et dit « Allâhou akbar »", "Il dort", "Il jeûne", "Il compte de l'argent"], bonne: 0, explication: "« فَيَتَحَرَّى وَقْتَ الرَّمْيِ وَيُكَبِّرُ » (Khalīl)." },
      { q: "Qui peut le remplacer ?", choix: ["N'importe qui, même avant d'avoir jeté pour soi", "Quelqu'un qui a déjà jeté ses propres cailloux", "Seulement son père", "Seulement l'imam"], bonne: 1, explication: "« مِمَّنْ قَدْ رَمَى عَنْ نَفْسِهِ » (Mouḥammad, par al-Mawwāq)." },
      { q: "Mise en situation : Ottilie est clouée au lit et se dit : « Puisque je devrai une bête, inutile d'envoyer Maxime. » Que lui dis-tu ?", choix: ["« Tu as raison »", "« Alors, deux bêtes suffisent »", "« Attends l'année prochaine »", "« Envoie-le : sinon, tu es en faute »"], bonne: 3, explication: "« وَإِنْ لَمْ يَسْتَنِبْ وَفَاتَهُ الرَّمْيُ بِالْمَرَّةِ لَزِمَهُ الدَّمُ وَأَثِمَ لِتَقْصِيرِهِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "130–131" },
    alertes: [
      "Mawāhib écrit « وَلْيَسْتَنِبْ », al-Mawwāq « وَكَبَّرَ ». Même sens (n° 2392).",
      "Ces textes parlent de maladie, de vieillesse et de perte de connaissance. Ils ne disent rien de la peur de la foule.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 47–48 (Shamela 21604, pages 597–598) ; témoins : al-Kharashī et al-ʿAdawī (91/690) ; al-Mawwāq (21611/1223) ; ʿUlaysh (21614/805)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-22",
    kitab: "haj", bab: "01", fasl: "12", ordre: 22,
    titre: "S'il guérit à temps, il les jette lui-même",
    titre_ar: "وَأَعَادَ إنْ صَحَّ قَبْلَ الْفَوَاتِ بِالْغُرُوبِ مِنْ الرَّابِعِ",
    objectif: "Savoir quoi faire si l'on guérit pendant les jours de Minā.",
    matn: "وَأَعَادَ إنْ صَحَّ قَبْلَ الْفَوَاتِ بِالْغُرُوبِ مِنْ الرَّابِعِ",
    regle_pratique: "Quelqu'un a jeté pour toi, puis tu te sens mieux ? Rejette toi-même tous ces cailloux, avant le coucher du soleil du quatrième jour de la fête : c'est obligatoire. Si tu le fais le jour même, avant le coucher, tu ne dois plus de bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Refait le jour même : aucune bête. Refait un autre jour : la bête reste due."
    },
    explication: "La fièvre tombe. Tu t'assois au bord du matelas, tu poses un pied par terre, et la terre ne tourne plus. Bonne nouvelle ! Et petite surprise : on te rend tes cailloux. Ton ami avait lancé pour toi parce que tu ne pouvais pas ; maintenant que tu peux, c'est à toi. Il y a un ordre, et al-Ḥaṭṭāb y tient. Tu rattrapes le premier jour en entier, les trois stèles l'une après l'autre. Puis tu repars au début pour le deuxième jour. Trois fois le même chemin, plutôt que trois séries d'un coup au même endroit. C'est plus long. Mais chaque jour a droit à son propre voyage.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "Le malade guéri avant le coucher du dernier jour des cailloux rejette tout ce que l'on avait jeté pour lui, et il doit une bête.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "Il est comme celui qui avait oublié : il fait les trois stèles pour le premier jour, puis pour le deuxième, puis pour le troisième.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il recommence s'il guérit avant le coucher du quatrième jour ; « فَإِنْ أَعَادَ قَبْلَ غُرُوبِ الْأَوَّلِ فَلَا دَمَ وَبَعْدَهُ فَالدَّمُ », avant le coucher du jour même, pas de bête ; après, une bête (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb : recommencer est, semble-t-il, obligatoire.",
    tanbihat: [
      "On ne jette pas trois séries de suite sur la première stèle pour gagner du temps : on finit un jour avant de passer au suivant (al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "« Où tu vas ? » Gwendal est debout. Vraiment debout, sans se tenir à rien, pour la première fois depuis deux jours. Il enfile ses sandales. « Jeter mes cailloux. » Noémi montre son propre sac, vide. « Mais je les ai jetés pour toi ! Hier et avant-hier ! » « Je sais. Merci. » Il lui prend la main, il la serre. « Maintenant, je peux. » Dehors, le soleil est haut. La première stèle, la deuxième, la troisième. Il revient au début. Encore une fois. Noémi marche derrière lui, prête à le rattraper. À la dernière, c'est elle qui est fatiguée.",
    erreurs_frequentes: [
      "Se dire que c'est fait, puisque l'ami a jeté.",
      "Rejeter tous les cailloux en retard sur une seule stèle, puis passer à la suivante."
    ],
    termes: [
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." },
      { ar: "أَيَّامُ التَّشْرِيقِ", translit: "ayyâmou t-tachrîq", def: "Les jours qui suivent le jour du sacrifice ; le dernier est le quatrième jour de la fête." }
    ],
    quiz: [
      { q: "Le malade guérit pendant les jours de Minā. Que fait-il ?", choix: ["Rien, son ami a jeté", "Il attend l'année suivante", "Il rejette lui-même les cailloux", "Il offre deux bêtes"], bonne: 2, explication: "« وَأَعَادَ إنْ صَحَّ قَبْلَ الْفَوَاتِ » (Khalīl)." },
      { q: "Il guérit et rejette ses cailloux le jour même, avant le coucher. La bête ?", choix: ["Elle n'est plus due", "Elle est doublée", "Elle reste due", "Elle devient un jeûne"], bonne: 0, explication: "« فَإِنْ أَعَادَ قَبْلَ غُرُوبِ الْأَوَّلِ فَلَا دَمَ » (al-Dardīr)." },
      { q: "Mise en situation : Gwendal rattrape deux jours. Dans quel ordre ?", choix: ["Quatorze cailloux sur la première stèle, puis sur la deuxième…", "Les trois stèles pour le premier jour, puis les trois pour le deuxième", "Seulement la grande stèle", "Au hasard"], bonne: 1, explication: "« وَلَا يَرْمِي الْجَمْرَةَ الْأُولَى ثَلَاثَ مَرَّاتٍ عَلَى الْأَيَّامِ الثَّلَاثِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "131" },
    alertes: [
      "Le quatrième jour se compte à partir du jour de la fête : c'est le treizième jour du mois.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 48 (Shamela 21604, page 598) ; témoins : al-Kharashī (91/690) ; al-Mawwāq (21611/1223–1224) ; ʿUlaysh (21614/805–806)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-23",
    kitab: "haj", bab: "01", fasl: "12", ordre: 23,
    titre: "On peut se rattraper jusqu'au coucher du soleil du quatrième jour",
    titre_ar: "وَقَضَاءُ كُلٍّ إلَيْهِ وَاللَّيْلُ قَضَاءٌ",
    objectif: "Savoir jusqu'à quand on peut rattraper des cailloux oubliés.",
    matn: "وَقَضَاءُ كُلٍّ إلَيْهِ وَاللَّيْلُ قَضَاءٌ",
    regle_pratique: "Tu as oublié des cailloux ? Rattrape-les, de nuit comme de jour, jusqu'au coucher du soleil du quatrième jour de la fête. Tu dois une bête pour le retard. Après ce dernier coucher, on ne jette plus rien : il reste la bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une bête. Passé le coucher du quatrième jour, on ne peut plus jeter."
    },
    explication: "Imagine un guichet. Il est ouvert le jour : tu passes, tu ne paies rien. Le soir, il ferme, mais il reste une petite fenêtre éclairée sur le côté, toute la nuit et les jours suivants. Tu peux encore passer, avec un supplément : la bête. Et le quatrième jour, au coucher du soleil, la fenêtre s'éteint. Fini. On démonte. Tu remarques une chose ? Les cailloux de ce quatrième jour n'ont pas de seconde chance : leur heure et la fermeture tombent au même moment. Pourquoi Khalīl précise-t-il « la nuit aussi » ? Parce que quelqu'un aurait pu croire qu'on ne rattrape le jour que le jour.",
    aqwal: [
      { auteur: "Ibn Shās (par al-Mawwāq)", avis: "Les cailloux ont trois temps : l'heure normale, le rattrapage, et la fin.", statut: "non_precise" },
      { auteur: "al-Kharashī", avis: "La nuit qui suit chaque jour est un rattrapage, avec une bête.", statut: "mashhur" },
      { auteur: "Avis rapporté sans attribution (par al-Dasūqī)", avis: "La nuit serait encore à l'heure. Al-Dasūqī dit cet avis faible.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : on rattrape « إلَى غُرُوبِ الرَّابِعِ », jusqu'au coucher du quatrième jour ; la nuit compte comme rattrapage, avec une bête ; rien ne se rattrape pour le quatrième jour lui-même (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Si l'on a tout manqué, une seule bête suffit pour l'ensemble ; mais si l'on en avait déjà offert une pour un premier retard, un nouveau retard en demande une autre (al-Kharashī)."
    ],
    divergences: [],
    exemple: "Tiburce se réveille en sursaut. Il fait nuit noire. « Hier, dit-il à voix haute. Hier, on n'a pas fait la deuxième stèle. » Yolaine se redresse, les yeux collés. Elle repasse la journée dans sa tête : la foule, l'évacuation, le grand détour. Il a raison. « On ira demain matin ? » « On peut y aller maintenant. » Deux heures plus tard, ils marchent dans une allée presque vide, sous les lampadaires. Leurs pas résonnent. Sept cailloux chacun, puis les sept de la grande stèle, pour garder l'ordre. « On devra une bête », dit Yolaine. « Oui. » Il souffle. « Mais je vais enfin dormir. »",
    erreurs_frequentes: [
      "Laisser tomber des cailloux oubliés parce que la nuit est venue.",
      "Remettre les cailloux du quatrième jour au soir."
    ],
    termes: [
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." },
      { ar: "أَيَّامُ التَّشْرِيقِ", translit: "ayyâmou t-tachrîq", def: "Les jours qui suivent le jour du sacrifice ; le dernier est le quatrième jour de la fête." }
    ],
    quiz: [
      { q: "Jusqu'à quand peut-on rattraper des cailloux ?", choix: ["Jusqu'à minuit", "Jusqu'à la fin du mois", "Jusqu'au lendemain à midi", "Jusqu'au coucher du soleil du quatrième jour"], bonne: 3, explication: "« وَقَضَاءُ كُلٍّ إلَيْهِ » (Khalīl), « أَيْ إلَى غُرُوبِ الرَّابِعِ » (al-Dardīr)." },
      { q: "Peut-on les rattraper la nuit ?", choix: ["Non", "Oui, sans bête", "Oui, avec une bête", "Seulement avec l'imam"], bonne: 2, explication: "« وَاللَّيْلُ قَضَاءٌ » (Khalīl) ; « يَجِبُ بِهِ الدَّمُ » (al-Dardīr)." },
      { q: "Mise en situation : le quatrième jour, Tiburce oublie ses cailloux, et le soleil se couche. Que lui reste-t-il à faire ?", choix: ["Les jeter la nuit", "Offrir une bête : on ne peut plus jeter", "Revenir le mois suivant", "Refaire le pèlerinage"], bonne: 1, explication: "« وَلَا قَضَاءَ لِلْيَوْمِ » (al-Dardīr) : le quatrième jour ne se rattrape pas ; « وَوَجَبَ الدَّمُ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "131" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr, al-Dasūqī et al-Kharashī. La page indiquée est celle où ces mots prendraient place.",
      "Quand on rattrape une stèle, l'ordre des trois stèles compte : il est traité plus loin (partie 13).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 48 (Shamela 21604, page 598) ; témoins : al-Kharashī et al-ʿAdawī (91/690–691) ; al-Mawwāq (21611/1224) ; ʿUlaysh (21614/806)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-24",
    kitab: "haj", bab: "01", fasl: "12", ordre: 24,
    titre: "Celui qui peut jeter mais pas marcher se fait porter",
    titre_ar: "وَحُمِلَ مُطِيقٌ وَرَمَى",
    objectif: "Savoir que faire si l'on peut lancer, mais pas marcher.",
    matn: "وَحُمِلَ مُطِيقٌ وَرَمَى",
    regle_pratique: "Tu ne peux pas marcher jusqu'à la stèle, mais ton bras fonctionne ? Fais-toi porter ou pousser jusque-là, et jette toi-même : c'est obligatoire si quelqu'un peut t'y emmener. Ne te fais pas remplacer.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Se faire remplacer n'est prévu que si l'on ne peut pas lancer, ou si personne ne peut nous porter."
    },
    explication: "On regarde trop vite ce que les gens ne peuvent plus faire. Khalīl, lui, regarde ce qui reste. Les jambes sont parties ? Et le bras ? Le bras va bien. Alors on porte les jambes, et le bras fait son travail. C'est vrai pour un malade, c'est vrai pour un enfant assez grand pour lancer : on le hisse sur ses épaules, on lui met le caillou dans la main, et il vise. Tu trouves cela dur ? C'est surtout une façon de dire : tu comptes encore. Personne ne fera à ta place ce que tu peux faire. On t'aidera seulement à arriver jusque-là.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "Si l'on peut porter le malade et qu'il a la force de lancer, on le porte et il jette de sa main. Celui qui a perdu connaissance est comme un malade.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : le malade capable de lancer est porté, « وَرَمَى بِنَفْسِهِ وُجُوبًا », et jette lui-même, c'est obligatoire (al-Dardīr), s'il trouve quelqu'un pour le porter (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "La règle vaut aussi pour l'enfant qui sait lancer (al-Dasūqī, al-Kharashī).",
      "On peut être porté par une personne ou par une monture (ʿUlaysh)."
    ],
    divergences: [],
    exemple: "« Donne, je les jette pour toi, ça ira plus vite. » Ilse referme la main sur ses cailloux. Elle a quatre-vingts ans, des genoux en ruine, et un regard qui ne plaisante pas. « Mon bras, il a quoi, mon bras ? » Son petit-fils baisse les yeux. Il débloque les freins du fauteuil, il pousse. Le sol est inégal, les roues tressautent, les gens s'écartent en souriant. Devant la stèle, Ilse se redresse, elle plisse un œil comme à la pétanque. Le premier caillou part, sec, précis. Pascaline, derrière, siffle d'admiration. « Et d'un, dit la vieille dame. Au suivant. »",
    erreurs_frequentes: [
      "Jeter à la place d'une personne âgée sans lui demander si elle peut lancer.",
      "Laisser un enfant capable sur le côté pour aller plus vite."
    ],
    termes: [
      { ar: "الِاسْتِنَابَةُ", translit: "al-istinâba", def: "Demander à quelqu'un de faire un geste à sa place." },
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "Quelqu'un ne peut pas marcher, mais peut lancer. Que fait-on ?", choix: ["On l'emmène, et il jette lui-même", "On jette pour lui", "On ne fait rien", "On attend qu'il marche"], bonne: 0, explication: "« وَحُمِلَ مُطِيقٌ وَرَمَى » (Khalīl)." },
      { q: "Quand peut-il se faire remplacer ?", choix: ["Dès qu'il est fatigué", "Quand il veut", "Jamais", "Si personne ne peut l'emmener, ou s'il ne peut pas lancer"], bonne: 3, explication: "« وَإِنْ لَمْ يَقْدِرْ عَلَى حَمْلِهِ أَوْ لَمْ يَسْتَطِعْ الرَّمْيَ رَمَى عَنْهُ غَيْرُهُ » (al-Moudawwana, par al-Mawwāq)." },
      { q: "Mise en situation : le fauteuil d'Ilse est prêt, son petit-fils aussi, et son bras va bien. Elle doit :", choix: ["Rester à la tente", "Payer une bête d'avance", "Aller jeter ses cailloux elle-même", "Laisser son petit-fils jeter"], bonne: 2, explication: "« وَرَمَى بِيَدِهِ » (al-Moudawwana, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "131" },
    alertes: [
      "Al-Mawwāq écrit « وَحَمَلَ مُطِيقٌ » (« quelqu'un de capable a porté ») ; nous gardons « وَحُمِلَ », « celui qui peut lancer est porté » (n° 2393). Le sens change.",
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr, al-Dasūqī et al-Mawwāq. La page indiquée est celle où ces mots prendraient place.",
      "Si la foule met la personne en danger, ces textes n'en parlent pas : demande à un savant.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 48 (Shamela 21604, page 598) ; témoins : al-Kharashī (91/691) ; al-Mawwāq (21611/1223–1224) ; ʿUlaysh (21614/806)."
    ],
    verification: "verifie"
  },
  /* Unité 395 — haj-01-12-25 à -27 et synthèse ; haj-01-13-01 à -04 : l'ordre des gestes, les nuits de Minā */
  {
    id: "haj-01-12-25",
    kitab: "haj", bab: "01", fasl: "12", ordre: 25,
    titre: "On ne jette pas son caillou dans la main d'un autre",
    titre_ar: "وَلَا يَرْمِي فِي كَفِّ غَيْرِهِ",
    objectif: "Savoir éviter une fausse solution quand on ne peut pas lancer jusqu'à la stèle.",
    matn: "وَلَا يَرْمِي فِي كَفِّ غَيْرِهِ",
    regle_pratique: "Tu ne peux pas aller jusqu'à la stèle ? Ne « lance » pas ton caillou dans la main d'un ami pour qu'il le relance : cela ne compte pas. Soit on t'emmène et tu jettes toi-même (fiche 24), soit ton ami jette vraiment à ta place (fiche 21).",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Un caillou lancé ainsi ne compte pas : il reste à jeter."
    },
    explication: "L'idée a l'air maligne. Le malade est dans sa tente, il lance son caillou, l'ami l'attrape au vol, il court, il le relance sur la stèle. Comme ça, tout le monde a lancé ! Eh bien, non. Al-Kharashī répond en quelques mots : cela ne s'appelle pas jeter. Jeter, c'est viser la stèle. Une paume n'est pas une stèle. Les savants chaféites ont une autre habitude, qui ressemble un peu : le malade pose simplement le caillou dans la main de son remplaçant. Chez nous, on ne demande même pas cela. Ton ami jette pour toi, toi tu dis « Allâhou akbar » de loin, et chacun a son rôle.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Il ne jette pas le caillou dans la main d'un autre pour que celui-ci le jette à sa place.", statut: "non_precise" },
      { auteur: "al-Kharashī", avis: "Cela ne suffit pas, car cela ne s'appelle pas jeter.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنْ فَعَلَ لَمْ يُجْزِهِ », s'il le fait, cela ne compte pas (al-Dardīr). C'est interdit, et sans valeur (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Les chaféites recommandent au malade de déposer le caillou dans la main de son remplaçant (par al-Mawwāq)."
    ],
    divergences: [],
    exemple: "« Attrape ! » Oscar a le pied dans le plâtre et une idée de génie. Il lance son caillou depuis le lit de camp. Philéas le bloque des deux mains, comme un gardien de but. « Et maintenant, tu cours le jeter là-bas. Comme ça, c'est moi qui ai lancé ! » Philéas regarde le caillou dans sa paume. Il a envie de dire oui, Oscar a l'air si content. « Tu as lancé sur moi », dit-il enfin. « Je ne suis pas une stèle. » Un silence. Oscar éclate de rire, il se tient les côtes. « Bon. Alors le fauteuil ? » « Alors le fauteuil. »",
    erreurs_frequentes: [
      "Croire que le caillou « passe » par la main de l'ami jusqu'à la stèle.",
      "Chercher une astuce quand il suffit de se faire emmener."
    ],
    termes: [
      { ar: "الِاسْتِنَابَةُ", translit: "al-istinâba", def: "Demander à quelqu'un de faire un geste à sa place." },
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "Un malade lance son caillou dans la main d'un ami, qui le relance sur la stèle. Ce caillou :", choix: ["Ne compte pas", "Compte", "Compte double", "Compte contre une bête"], bonne: 0, explication: "« وَلَا يَرْمِي فِي كَفِّ غَيْرِهِ » (Khalīl) ; « لَمْ يُجْزِهِ » (al-Dardīr)." },
      { q: "Pourquoi ?", choix: ["Parce que l'ami est debout", "Parce qu'il faut être seul", "Parce que le caillou est trop petit", "Parce que cela ne s'appelle pas jeter"], bonne: 3, explication: "« لِأَنَّ ذَلِكَ لَا يُعَدُّ رَمْيًا » (al-Kharashī)." },
      { q: "Mise en situation : Oscar peut lancer, et Philéas a trouvé un fauteuil. Que font-ils ?", choix: ["Philéas jette pour lui", "Philéas l'emmène, et Oscar jette lui-même", "Ils attendent un an", "Oscar lance depuis la tente"], bonne: 1, explication: "« وَحُمِلَ مُطِيقٌ وَرَمَى » (Khalīl, fiche 24)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "131" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr, al-Dasūqī et al-Kharashī. La page indiquée est celle où ces mots prendraient place.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 48 (Shamela 21604, page 598) ; témoins : al-Kharashī (91/691) ; al-Mawwāq (21611/1224) ; ʿUlaysh (21614/806) ; at-Tawḍīḥ (14442/1115–1116)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-26",
    kitab: "haj", bab: "01", fasl: "12", ordre: 26,
    titre: "Se raser, ou faire le grand tour, avant de jeter ses cailloux",
    titre_ar: "وَتَقْدِيمُ الْحَلْقِ أَوْ الْإِفَاضَةِ عَلَى الرَّمْيِ",
    objectif: "Savoir ce que coûte de passer avant ses cailloux.",
    matn: "وَتَقْدِيمُ الْحَلْقِ أَوْ الْإِفَاضَةِ عَلَى الرَّمْيِ",
    regle_pratique: "Le jour de la fête, jette tes cailloux avant de te raser et avant le grand tour : c'est obligatoire. Rasé avant ? Tu dois une compensation, et tu repasses le rasoir après les cailloux. Grand tour fait avant ? Il compte, mais tu dois une bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Cheveux d'abord : une compensation (fidya). Grand tour d'abord : une bête. Les deux d'abord : les deux."
    },
    explication: "Pourquoi les cailloux d'abord, coûte que coûte ? Parce qu'ils ouvrent la porte. Tant que tu ne les as pas jetés, tu es encore tout entier dans ton état de pèlerin, et un pèlerin ne se rase pas. Celui qui passe chez le barbier avant paie donc comme n'importe quel pèlerin qui se serait coupé les cheveux en chemin. Et ce rasoir-là n'a servi à rien : on le repasse, après, sur un crâne déjà nu. Pour le grand tour, c'est différent. Il est arrivé trop tôt dans la journée, mais il est arrivé : il compte. On répare seulement le désordre.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb et al-Mawwāq)", avis: "Celui qui s'est rasé avant de jeter doit une compensation.", statut: "non_precise" },
      { auteur: "Mālik (par Ibn al-Qāsim, cité par al-Ḥaṭṭāb)", avis: "Le grand tour fait avant les cailloux compte, avec une bête.", statut: "mashhur" },
      { auteur: "Mālik (autre récit, par al-Ḥaṭṭāb)", avis: "Il ne compte pas : c'est comme s'il n'avait pas été fait.", statut: "non_precise" },
      { auteur: "Aṣbagh (par al-Ḥaṭṭāb)", avis: "Il aime mieux que l'on refasse le grand tour, surtout le jour de la fête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : se raser d'abord, « فِيهِ الدَّمُ أَيْ الْفِدْيَةُ », une compensation ; faire le grand tour d'abord, « أَيْ هَدْيٌ », une bête ; les deux d'abord, les deux (al-Dardīr). Le grand tour compte (al-Dasūqī).",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, refaire le grand tour après les cailloux ne semble pas effacer la bête.",
    tanbihat: [
      "Un grand tour fait avant le jour de la fête, lui, ne compte pas du tout : son temps n'a pas commencé (al-Kharashī)."
    ],
    divergences: [
      "Refaire le grand tour après les cailloux efface-t-il la bête ? Al-Dardīr penche pour oui ; al-Ḥaṭṭāb, suivi par al-ʿAdawī, pour non.",
      "Al-Mawwāq prête à al-Moudawwana l'avis que ce grand tour ne compte pas ; ar-Ramāṣī, cité par al-Dasūqī et ʿUlaysh, répond qu'elle ne dit pas cela."
    ],
    exemple: "Mathis sort de chez le barbier en se caressant le crâne. Neuf heures du matin, pas un nuage. « Voilà une bonne chose de faite ! » Lucile le regarde venir. Elle a son petit sac de cailloux à la main, fermé, plein. Elle regarde le sac. Elle regarde le crâne. « Mathis. Tes cailloux. » La main s'arrête sur la tête. « J'y allais justement. » « Après le barbier. » « Il n'y avait personne, alors je me suis dit… » Il ne finit pas sa phrase. Ils vont à la stèle. Au retour, le même barbier le voit s'asseoir dans le même fauteuil, avec rien du tout à raser.",
    erreurs_frequentes: [
      "Profiter d'une place libre chez le barbier avant d'aller à la stèle.",
      "Partir à La Mecque dès le matin pour éviter la foule, sans avoir jeté.",
      "Confondre la compensation et la bête."
    ],
    termes: [
      { ar: "فِدْيَةُ الْأَذَى", translit: "fidyatou l-adhâ", def: "Compensation due par le pèlerin qui a fait un geste interdit, par exemple se raser à cause d'une gêne." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "طَوَافُ الْإِفَاضَةِ", translit: "tawâfou l-ifâda", def: "Le grand tour : les sept tours obligatoires de la Kaʿba, après ʿArafa." }
    ],
    quiz: [
      { q: "Quel geste vient obligatoirement en premier, le jour de la fête ?", choix: ["Les cheveux", "Le grand tour", "La bête", "Les cailloux de la grande stèle"], bonne: 3, explication: "« فَتَقْدِيمُ الرَّمْيِ عَلَى الْحَلْقِ وَالْإِفَاضَةِ وَاجِبٌ » (al-Dardīr)." },
      { q: "Que doit celui qui s'est rasé avant ses cailloux ?", choix: ["Une compensation, et repasser le rasoir ensuite", "Rien", "Recommencer le pèlerinage", "Deux bêtes"], bonne: 0, explication: "« أَمَرَّ الْمُوسَى عَلَى رَأْسِهِ » (al-Dasūqī), en plus de la compensation." },
      { q: "Mise en situation : Lucile a fait son grand tour à l'aube, puis elle a jeté ses cailloux. Son grand tour ?", choix: ["Nul", "Valable, sans rien devoir", "Valable, avec une bête", "À refaire l'année suivante"], bonne: 2, explication: "« الْإِجْزَاءَ مَعَ الْهَدْيِ » (Ibn al-Qāsim d'après Mālik, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "131" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 48 (Shamela 21604, page 598 ; p. 46, page 596, pour l'ordre des quatre gestes) ; témoins : al-Kharashī et al-ʿAdawī (91/691) ; al-Mawwāq (21611/1224) ; ʿUlaysh (21614/806–807) ; at-Tawḍīḥ (14442/1107–1109)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-27",
    kitab: "haj", bab: "01", fasl: "12", ordre: 27,
    titre: "Pour le reste, changer l'ordre n'oblige à rien",
    titre_ar: "لَا إنْ خَالَفَ فِي غَيْرٍ",
    objectif: "Savoir quels changements d'ordre ne coûtent rien.",
    matn: "لَا إنْ خَالَفَ فِي غَيْرٍ",
    regle_pratique: "Le bon ordre du jour de la fête : les cailloux, la bête, les cheveux, le grand tour. Le suivre est recommandé. Si tu l'as changé sans passer devant les cailloux avec tes cheveux ou ton grand tour, tu ne dois rien, même si tu l'as fait exprès.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien, sauf dans les deux cas de la fiche 26."
    },
    explication: "Le Prophète est debout à Minā, et les gens affluent, paniqués. « Je ne savais pas, je me suis rasé avant de sacrifier ! » « Sacrifie, pas de mal. » « Je ne savais pas, j'ai sacrifié avant de jeter ! » « Jette, pas de mal. » Celui qui raconte ajoute : ce jour-là, sur tout ce qu'on lui demanda, avancé ou retardé, il répondit la même chose. Pas de mal. On entend le soupir de soulagement à travers les siècles. Mālik garde seulement deux exceptions, celles de la fiche précédente, parce qu'elles touchent la porte de sortie. Pour les cinq autres mélanges, respire.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "Celui qui sacrifie avant de jeter, ou se rase après les cailloux mais avant de sacrifier : cela compte, et il ne doit rien.", statut: "non_precise" },
      { auteur: "Ibn al-Mājishoūn (at-Tawḍīḥ)", avis: "Celui qui se rase avant de sacrifier doit une bête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : changer l'ordre ailleurs, « عَمْدًا، أَوْ نِسْيَانًا… فَلَا دَمَ », exprès ou par oubli, ne demande pas de bête (al-Dardīr) ; cela fait cinq cas (al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb énumère les cinq cas : la bête avant les cailloux ; les cheveux avant la bête ; le grand tour avant la bête, avant les cheveux, ou avant les deux.",
    tanbihat: [
      "Ne rien devoir ne veut pas dire que l'ordre est sans importance : le Prophète l'a suivi (par al-Mawwāq)."
    ],
    divergences: [],
    exemple: "« J'ai tout fait à l'envers ! » Héloïse débarque sous la tente, essoufflée, les cheveux déjà raccourcis, un reçu à la main. « Les cailloux, d'accord. Mais après, les cheveux, le grand tour, et la bête, elle vient seulement d'être sacrifiée ! La bête en dernier ! » Dimitri lève un sourcil. « Les cailloux en premier ? » « Oui, je te dis. » « Alors assieds-toi. Bois quelque chose. » « Mais je dois combien ? » « Rien. » Elle reste debout, le reçu tremble un peu. « Rien ? » « Rien du tout. » Elle s'assoit enfin, elle boit le verre d'un trait, et elle demande s'il reste des dattes.",
    erreurs_frequentes: [
      "Offrir une bête par peur pour un simple changement d'ordre.",
      "Se servir de cette règle pour passer chez le barbier avant les cailloux."
    ],
    termes: [
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "On s'est rasé après les cailloux, mais avant de sacrifier. Que doit-on ?", choix: ["Une bête", "Rien", "Une compensation", "Un jeûne"], bonne: 1, explication: "« لَا إنْ خَالَفَ فِي غَيْرٍ » (Khalīl)." },
      { q: "Quel est le bon ordre ?", choix: ["Bête, cailloux, cheveux, grand tour", "Grand tour, cailloux, bête, cheveux", "Cailloux, bête, cheveux, grand tour", "Cheveux, bête, grand tour, cailloux"], bonne: 2, explication: "« رَمْيُ الْعَقَبَةِ فَالنَّحْرُ فَالْحَلْقُ فَالْإِفَاضَةُ » (al-Dardīr)." },
      { q: "Mise en situation : Héloïse a jeté, raccourci ses cheveux, fait le grand tour, puis sacrifié. Que doit-elle ?", choix: ["Rien", "Une bête de plus", "Refaire le grand tour", "Repasser les ciseaux"], bonne: 0, explication: "« أَوْ قَدَّمَ الْإِفَاضَةَ عَلَى النَّحْرِ » (al-Ḥaṭṭāb) : c'est un des cinq cas sans rien à payer." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "131" },
    alertes: [
      "ʿUlaysh signale que des savants jugent ce récit du Prophète assez large pour couvrir aussi les deux cas de la fiche 26. L'école de Mālik ne le comprend pas ainsi.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 48 (Shamela 21604, page 598 ; p. 46, page 596, pour l'ordre des quatre gestes) ; témoins : al-Kharashī (91/691) ; al-Mawwāq (21611/1224) ; ʿUlaysh (21614/807–808) ; at-Tawḍīḥ (14442/1108)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-syn",
    type: "synthese",
    kitab: "haj", bab: "01", fasl: "12",
    titre: "Le jour de la fête : les cailloux, la bête, les cheveux, le grand tour",
    quiz: [
      { q: "En arrivant à Minā le jour de la fête, par quoi commence-t-on ?", choix: ["Le grand tour", "Les cheveux", "Le repas", "Les sept cailloux de la grande stèle"], bonne: 3, explication: "« وَرَمْيُهُ الْعَقَبَةَ حِينَ وُصُولِهِ » (Khalīl). Fiche 01." },
      { q: "Après ces cailloux, qu'est-ce qui reste interdit ?", choix: ["Les vêtements cousus", "L'intimité du couple, le mariage et la chasse", "Le sommeil", "Tout"], bonne: 1, explication: "« وَحَلَّ بِهَا غَيْرُ نِسَاءٍ وَصَيْدٍ » (Khalīl). Fiche 03." },
      { q: "Mise en situation : dans la bousculade, Dimitri lance ses sept cailloux en une seule poignée. Que lui dis-tu ?", choix: ["« C'est fait »", "« Tu dois sept bêtes »", "« Cela compte pour un : il t'en reste six »", "« Recommence demain »"], bonne: 2, explication: "« عَدَّهَا حَصَاةً وَاحِدَةً » (al-Kāfī, par al-Mawwāq). Fiche 06." },
      { q: "Que fait la femme pour ses cheveux ?", choix: ["Elle en coupe un bout de doigt, partout", "Elle les rase", "Rien", "Elle coupe une seule mèche"], bonne: 0, explication: "« وَهُوَ سُنَّةُ الْمَرْأَةِ تَأْخُذُ قَدْرَ الْأُنْمُلَةِ » (Khalīl). Fiches 12 et 13." },
      { q: "On est rentré chez soi sans avoir coupé ses cheveux :", choix: ["Rien à faire", "On les coupe, et l'on offre une bête", "Le pèlerinage est nul", "On jeûne un mois"], bonne: 1, explication: "« كَتَأْخِيرِ الْحَلْقِ لِبَلَدِهِ » (Khalīl). Fiche 17." },
      { q: "Un adulte malade fait jeter ses cailloux par un ami et ne guérit pas. Que doit-il ?", choix: ["Rien", "Un jour de jeûne", "Refaire son pèlerinage", "Une bête"], bonne: 3, explication: "« لَا تُسْقِطُ عَنْهُ الْهَدْيَ » (al-Ḥaṭṭāb). Fiches 20 et 21." },
      { q: "Mise en situation : Héloïse a jeté ses cailloux, puis elle a coupé ses cheveux avant de sacrifier sa bête. Que doit-elle ?", choix: ["Une compensation", "Une bête de plus", "Rien", "Refaire le tout"], bonne: 2, explication: "« لَا إنْ خَالَفَ فِي غَيْرٍ » (Khalīl). Fiche 27." }
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-01",
    kitab: "haj", bab: "01", fasl: "13", ordre: 1,
    titre: "Revenir dormir à Minā, trois nuits",
    titre_ar: "وَعَادَ لِلْمَبِيتِ بِمِنًى فَوْقَ الْعَقَبَةِ ثَلَاثًا",
    objectif: "Savoir où passer les nuits qui suivent la fête.",
    matn: "وَعَادَ لِلْمَبِيتِ بِمِنًى فَوْقَ الْعَقَبَةِ ثَلَاثًا",
    regle_pratique: "Après le grand tour, reviens à Minā et passes-y les nuits qui suivent la fête : trois nuits, ou deux si tu pars plus tôt (fiche 03). C'est obligatoire. Attention à la limite : au-delà de la grande stèle, du côté de La Mecque, ce n'est plus Minā.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une bête, si l'on manque la plus grande partie d'une nuit (fiche 02)."
    },
    explication: "Le plus dur est derrière toi. On pourrait croire que c'est fini, et l'hôtel de La Mecque est si confortable. Mais non : on te ramène sous la tente. Pourquoi ? Ces pages ne le disent pas. Elles montrent seulement ʿOumar, le calife, qui faisait repasser la limite aux retardataires : que personne ne dorme derrière la grande stèle ! Il y a quelque chose de beau dans ces nuits où il n'y a presque rien à faire. On a crié, marché, pleuré, tourné. Maintenant, on mange, on parle, on dort côte à côte. C'est peut-être là, sans s'en rendre compte, que le pèlerinage descend en nous.",
    aqwal: [
      { auteur: "ʿOumar (al-Mouwaṭṭa', par al-Ḥaṭṭāb)", avis: "Qu'aucun pèlerin ne passe les nuits de Minā derrière la grande stèle.", statut: "non_precise" },
      { auteur: "ʿIyāḍ (par al-Kharashī)", avis: "Passer ces nuits à Minā est une sunna.", statut: "non_precise" },
      { auteur: "al-Kāfī (par al-Mawwāq)", avis: "Le grand tour fini, on revient à Minā et on y passe toutes ses nuits.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَعَادَ وُجُوبًا… لِلْمَبِيتِ بِمِنًى », le retour pour y passer la nuit est obligatoire ; revenir tout de suite est mieux (al-Dardīr, al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb tient à la limite : « au-dessus de la ʿaqaba » veut dire du côté de Minā par rapport à la grande stèle ; tout le monde est d'accord là-dessus.",
    tanbihat: [
      "Minā va de la grande stèle, côté La Mecque, à la vallée de Mouḥassir, côté Mouzdalifa (ʿUlaysh).",
      "Même un vendredi, mieux vaut rentrer à Minā que rester prier le vendredi à La Mecque (al-Dardīr)."
    ],
    divergences: [
      "Obligatoire pour al-Dardīr, al-Dasūqī et ʿUlaysh ; al-Kharashī et ʿIyāḍ disent « sunna ». Al-ʿAdawī y voit surtout une affaire de mots ; et tous demandent une bête à celui qui y manque."
    ],
    exemple: "L'ascenseur sent le propre, le lit fait deux mètres. Elouan s'y laisse tomber, les bras en croix. « On dort ici. Une seule nuit. Qui le saura ? » Flavie n'a pas enlevé ses chaussures. Elle est debout devant la fenêtre, le sac sur le dos. En bas, la ville clignote. « Nous, répond-elle. Nous, on le saura. » Il grogne dans l'oreiller. Il reste encore une minute, juste une, à écouter le silence de la climatisation. Une heure plus tard, il est allongé sur un matelas mince comme une crêpe, entre un ronfleur et une bouilloire. Quelqu'un lui passe une tasse de thé. Il s'endort en souriant.",
    erreurs_frequentes: [
      "Dormir à l'hôtel de La Mecque parce que c'est plus confortable.",
      "S'installer juste derrière la grande stèle, en croyant être encore à Minā."
    ],
    termes: [
      { ar: "أَيَّامُ التَّشْرِيقِ", translit: "ayyâmou t-tachrîq", def: "Les jours qui suivent le jour du sacrifice ; le dernier est le quatrième jour de la fête." },
      { ar: "جَمْرَةُ الْعَقَبَةِ", translit: "jamratou l-ʿaqaba", def: "La grande stèle de Minā, sur laquelle on jette sept cailloux le matin de la fête." }
    ],
    quiz: [
      { q: "Où passe-t-on les nuits qui suivent la fête ?", choix: ["À La Mecque", "À Minā", "À ʿArafa", "À Mouzdalifa"], bonne: 1, explication: "« وَعَادَ لِلْمَبِيتِ بِمِنًى » (Khalīl)." },
      { q: "Où finit Minā, du côté de La Mecque ?", choix: ["À la Kaʿba", "À Mouzdalifa", "Au premier panneau", "À la grande stèle"], bonne: 3, explication: "« لِأَنَّ الْعَقَبَةَ حَدُّ مِنًى مِنْ جِهَةِ مَكَّةَ » (al-Dasūqī)." },
      { q: "Mise en situation : Elouan veut dormir dans son hôtel de La Mecque pour être mieux reposé. Que lui dis-tu ?", choix: ["« Reviens à Minā : c'est obligatoire »", "« Aucun problème »", "« Seulement si tu jeûnes »", "« Seulement la première nuit »"], bonne: 0, explication: "« أَنَّ الرُّجُوعَ لِلْمَبِيتِ بِمِنًى وَاجِبٌ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "131–132" },
    alertes: [
      "Mawāhib ne donne que « فَوْقَ الْعَقَبَةِ » ; al-Mawwāq écrit « لِلْمَبِيتِ فِيهِ بِمِنًى ». Même sens (n° 2394).",
      "Aujourd'hui, des groupes sont logés hors des limites de Minā, faute de place. Ces textes n'en parlent pas : demande à un savant.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 48 (Shamela 21604, page 598) ; témoins : al-Kharashī et al-ʿAdawī (91/691) ; al-Mawwāq (21611/1224–1225) ; ʿUlaysh (21614/808) ; at-Tawḍīḥ (14442/1111–1112)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-02",
    kitab: "haj", bab: "01", fasl: "13", ordre: 2,
    titre: "Manquer la plus grande partie d'une nuit oblige à une bête",
    titre_ar: "وَإِنْ تَرَكَ جُلَّ لَيْلَةٍ فَدَمٌ",
    objectif: "Savoir à partir de quand une nuit manquée coûte une bête.",
    matn: "وَإِنْ تَرَكَ جُلَّ لَيْلَةٍ فَدَمٌ",
    regle_pratique: "Passe au moins la moitié de chaque nuit à Minā. Si tu en manques plus de la moitié, tu dois une bête, même si tu avais un vrai empêchement. Et si tu manques toutes les nuits, c'est toujours une seule bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une bête, une seule, pour la plus grande partie d'une nuit comme pour toutes les nuits."
    },
    explication: "Tu es parti dîner à La Mecque. Le taxi est coincé, l'heure tourne. Combien de temps as-tu ? La réponse est précise : la moitié de la nuit. Si tu es rentré avant, tout va bien. Au-delà, une bête. « Mais ce n'est pas ma faute ! » Je sais. Et Mālik ne dit pas que tu as péché : à celui qui était resté malade à La Mecque, il a quand même demandé une bête. Il y a des choses que l'on répare sans être coupable, comme on remplace le verre que son enfant a cassé. La bonne nouvelle, c'est que l'on ne compte pas les verres : une bête pour tout.",
    aqwal: [
      { auteur: "al-Kharashī", avis: "Manquer la plus grande partie d'une nuit demande une bête.", statut: "mashhur" },
      { auteur: "Mālik (al-Mawwāziyya, par al-Ḥaṭṭāb)", avis: "Selon un récit, rien n'est dû tant que l'on n'a pas passé la nuit entière hors de Minā.", statut: "non_precise" },
      { auteur: "Mālik (par Ibn Nāfiʿ, cité par al-Dasūqī)", avis: "Celui qu'une maladie a retenu une nuit à La Mecque doit une bête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « جُلَّ لَيْلَةٍ فَأَكْثَرَ فَدَمٌ وَلَوْ كَانَ التَّرْكُ لِضَرُورَةٍ », la plus grande partie d'une nuit ou davantage : une bête, même en cas de nécessité (al-Dardīr) ; une seule, quel que soit le nombre de nuits ; et rien pour une moitié (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui avait une vraie raison doit la bête, mais il n'a pas de faute (ʿUlaysh).",
      "Exceptions : les bergers et ceux qui donnent à boire aux pèlerins (fiche 05)."
    ],
    divergences: [],
    exemple: "Vingt-trois heures. Le bus n'avance plus. Clélia compte les minutes sur la buée de la vitre. « Le soleil s'est couché à quelle heure ? » « Dix-neuf heures », dit Gauvain. « Et l'aube ? » Il calcule, il se trompe, il recommence. « Le milieu, c'est à peu près minuit. » Ils se regardent. Ils se lèvent en même temps. « Monsieur, vous pouvez ouvrir ? » Et les voilà sur le bas-côté, à marcher entre les phares, Clélia en tête, ses sandales à la main parce que la lanière a lâché. Une tente, deux tentes, mille tentes. « Quelle heure ? » « Moins dix. » Elle s'assoit par terre, là, n'importe où.",
    erreurs_frequentes: [
      "Croire qu'une bonne raison supprime la bête.",
      "Offrir trois bêtes pour trois nuits manquées."
    ],
    termes: [
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "أَيَّامُ التَّشْرِيقِ", translit: "ayyâmou t-tachrîq", def: "Les jours qui suivent le jour du sacrifice ; le dernier est le quatrième jour de la fête." }
    ],
    quiz: [
      { q: "Combien de temps faut-il manquer pour devoir une bête ?", choix: ["Une heure", "Un quart de la nuit", "Plus de la moitié d'une nuit", "Deux nuits entières"], bonne: 2, explication: "« وَإِنْ تَرَكَ جُلَّ لَيْلَةٍ فَدَمٌ » (Khalīl), « أَيْ لَا نِصْفَهَا » (al-Dasūqī)." },
      { q: "On a manqué les trois nuits. Combien de bêtes ?", choix: ["Une", "Trois", "Aucune", "Six"], bonne: 0, explication: "« فَاللَّازِمُ دَمٌ وَاحِدٌ وَلَا يَتَعَدَّدُ » (al-Dasūqī)." },
      { q: "Mise en situation : Gauvain, fiévreux, est gardé toute la nuit à l'hôpital de La Mecque. Que doit-il ?", choix: ["Rien", "Un jeûne d'un jour", "Refaire son pèlerinage", "Une bête, sans aucune faute"], bonne: 3, explication: "« فِيمَنْ حَبَسَهُ مَرَضٌ فَبَاتَ فِي مَكَّةَ فَإِنَّ عَلَيْهِ هَدْيًا » (Mālik, par al-Dasūqī) ; « وَإِنْ لَمْ يَأْثَمْ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "131–132" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots sous ce titre ; il en parle en expliquant la fiche 01. La fiche s'appuie sur al-Dardīr, al-Dasūqī et al-Kharashī.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 49 (Shamela 21604, page 599) ; témoins : al-Kharashī et al-ʿAdawī (91/691) ; al-Mawwāq (21611/1225) ; ʿUlaysh (21614/808) ; at-Tawḍīḥ (14442/1111–1112)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-03",
    kitab: "haj", bab: "01", fasl: "13", ordre: 3,
    titre: "Deux nuits suffisent à celui qui est pressé",
    titre_ar: "أَوْ لَيْلَتَيْنِ إنْ تَعَجَّلَ وَلَوْ بَاتَ بِمَكَّةَ أَوْ مَكِّيًّا",
    objectif: "Savoir si l'on peut quitter Minā un jour plus tôt.",
    matn: "أَوْ لَيْلَتَيْنِ إنْ تَعَجَّلَ وَلَوْ بَاتَ بِمَكَّةَ أَوْ مَكِّيًّا",
    regle_pratique: "Tu peux quitter Minā après deux nuits au lieu de trois, une fois jetés les cailloux du deuxième jour. C'est permis, que tu habites loin ou à La Mecque, et même si tu passes la nuit suivante à La Mecque. Rester la troisième nuit est permis aussi.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien : les deux choix se valent."
    },
    explication: "« Celui qui se hâte et part en deux jours, pas de péché sur lui ; et celui qui s'attarde, pas de péché sur lui. » C'est dans le Coran, et l'on dirait que Dieu coupe court à une dispute avant qu'elle ne commence. Car il y en avait une ! Certains, autrefois, accusaient ceux qui restaient. Voilà donc les deux camps renvoyés dos à dos. Tu as un avion, des enfants fatigués, ou simplement envie de rentrer ? Pars. Tu veux une nuit de plus sous les étoiles ? Reste. Al-Dasūqī précise : ce n'est ni mieux, ni moins bien. Seul le chef du pèlerinage ferait mieux de ne pas partir le premier.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "Le pèlerin peut partir plus tôt, après avoir jeté les cailloux du deuxième jour.", statut: "non_precise" },
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "Les gens de La Mecque aussi. Ibn al-Qāsim préfère cet avis.", statut: "non_precise" },
      { auteur: "Mālik (autre récit, par al-Dasūqī)", avis: "Non, pas les gens de La Mecque, sauf s'ils ont une excuse, comme un commerce ou une maladie.", statut: "non_precise" },
      { auteur: "ʿAbd al-Malik et Ibn Ḥabīb (par al-Dasūqī)", avis: "Celui qui part plus tôt, puis dort à La Mecque, doit revenir jeter, et doit une bête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَالتَّعْجِيلُ جَائِزٌ », partir plus tôt est permis, même pour celui qui dort ensuite à La Mecque ou qui y habite ; c'est déconseillé à l'imam (al-Dardīr). Ce n'est ni recommandé ni moins bien (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui part plus tôt aura jeté quarante-neuf cailloux ; celui qui reste, soixante-dix (at-Tawḍīḥ)."
    ],
    divergences: [
      "Al-Kharashī hésite : rester, n'est-ce pas mieux, puisqu'on en fait plus ? Al-Dasūqī répond que les deux se valent."
    ],
    exemple: "Ismérie plie sa couverture. Adeline déplie la sienne. Elles sont côte à côte, elles se regardent, et elles ont la même phrase au bord des lèvres : « Tu ne… ? » « Moi, je pars, dit Ismérie. Les petits m'attendent. » « Moi, je reste. Je ne reviendrai peut-être jamais. » Un silence un peu gêné. Chacune se demande si l'autre a raison. Puis Adeline récite le verset, doucement : pas de péché sur l'une, pas de péché sur l'autre. Ismérie rit, elle a les yeux mouillés. Elle vide ses derniers biscuits dans la main de son amie. « Alors regarde le ciel pour moi, cette nuit. »",
    erreurs_frequentes: [
      "Reprocher à quelqu'un de partir plus tôt, ou de rester.",
      "Partir plus tôt sans avoir jeté les cailloux du deuxième jour."
    ],
    termes: [
      { ar: "التَّعْجِيلُ", translit: "at-taʿjîl", def: "Quitter Minā un jour plus tôt, après deux nuits au lieu de trois." },
      { ar: "أَيَّامُ التَّشْرِيقِ", translit: "ayyâmou t-tachrîq", def: "Les jours qui suivent le jour du sacrifice ; le dernier est le quatrième jour de la fête." }
    ],
    quiz: [
      { q: "Partir de Minā après deux nuits est :", choix: ["Interdit", "Permis", "Obligatoire", "Une faute à réparer"], bonne: 1, explication: "« أَوْ لَيْلَتَيْنِ إنْ تَعَجَّلَ » (Khalīl)." },
      { q: "Un habitant de La Mecque peut-il le faire ?", choix: ["Non", "Oui, contre une bête", "Seulement les vieillards", "Oui"], bonne: 3, explication: "« أَوْ مَكِّيًّا » (Khalīl)." },
      { q: "Mise en situation : Adeline reste une troisième nuit, et Ismérie s'en va. Laquelle a raison ?", choix: ["Adeline", "Ismérie", "Les deux", "Aucune"], bonne: 2, explication: "« جَوَازًا مُسْتَوِيَ الطَّرَفَيْنِ » (al-Dasūqī) : les deux choix se valent." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "132" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr, al-Dasūqī et al-Kharashī. La page indiquée est celle où ces mots prendraient place.",
      "Texte d'al-Mawwāq (21611/1225) : « بِسَبْعٍ وَأَرْبَعِينَ حَصَاةً » (« quarante-sept cailloux ») ; le compte est de quarante-neuf : 7 le jour de la fête, puis 21 et 21 (at-Tawḍīḥ, 14442/1114) (n° 2425). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 49 (Shamela 21604, page 599) ; témoins : al-Kharashī et al-ʿAdawī (91/692) ; al-Mawwāq (21611/1225) ; ʿUlaysh (21614/808) ; at-Tawḍīḥ (14442/1114)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-04",
    kitab: "haj", bab: "01", fasl: "13", ordre: 4,
    titre: "À condition de partir avant le coucher du soleil",
    titre_ar: "قَبْلَ الْغُرُوبِ مِنْ الثَّانِي فَيَسْقُطُ عَنْهُ رَمْيُ الثَّالِثِ",
    objectif: "Savoir jusqu'à quelle heure on peut encore quitter Minā plus tôt.",
    matn: "قَبْلَ الْغُرُوبِ مِنْ الثَّانِي فَيَسْقُطُ عَنْهُ رَمْيُ الثَّالِثِ",
    regle_pratique: "Pour partir plus tôt, il faut avoir quitté Minā, au-delà de la grande stèle, avant le coucher du soleil du deuxième jour après la fête. Si le soleil se couche alors que tu y es encore, tu restes : tu y passes la nuit, et tu jettes les cailloux du lendemain.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Le soleil couché, la troisième nuit et les cailloux du troisième jour redeviennent obligatoires."
    },
    explication: "Le soleil est l'arbitre, une fois de plus. Tant qu'il est au-dessus de la crête, tu es libre. Il passe derrière, et c'est comme si tu avais signé pour une nuit de plus. Al-Dasūqī le dit joliment : celui qui est encore là s'est engagé. Et si tu pars à temps, que faire des vingt et un cailloux que tu avais ramassés pour le dernier jour ? Beaucoup les enterrent, avec sérieux, comme un petit trésor. Sanad hausse les épaules : on ne connaît aucune origine à cela. Jette-les par terre, ou donne-les à quelqu'un qui reste. Ce ne sont que des cailloux.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "Tant que le soleil n'est pas couché. S'il se couche et que l'on est à Minā, on reste pour jeter le lendemain. Celui qui part quand même agit mal et doit une bête.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Celui qui est parti à temps ne jette pas le troisième jour. Enterrer les cailloux qui restent n'a aucune origine connue.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنْ غَرَبَتْ وَهُوَ بِمِنًى لَمْ يُبَحْ لَهُ التَّعْجِيلُ », si le soleil se couche alors qu'il est à Minā, il ne peut plus partir plus tôt ; parti à temps, il n'a plus ni la nuit ni les cailloux du troisième jour (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb : c'est la grande stèle qu'il faut avoir dépassée avant le coucher.",
    tanbihat: [
      "Tu peux changer d'avis jusqu'au dernier moment : revenu à Minā, tu peux encore décider de partir avant le coucher (al-Ḥaṭṭāb).",
      "Tu es à La Mecque dans la journée et tu décides, avant le coucher, d'y passer la nuit ? C'est permis. Le soleil couché, il est trop tard : tu devras jeter le lendemain (al-Ḥaṭṭāb).",
      "Tu étais déjà parti, et tu repasses par Minā, sur ta route ou pour un objet oublié ? Si le soleil s'y couche, tu peux repartir quand même (Mālik, par at-Tawḍīḥ)."
    ],
    divergences: [
      "Al-Dasūqī écrit que sortir avant le coucher n'est exigé que des gens de La Mecque, et que l'intention suffit aux autres. Al-ʿAdawī dit autre chose : l'intention suffit à celui qui n'est déjà plus à Minā. Al-Ḥaṭṭāb et al-Kharashī demandent à tous d'avoir dépassé la grande stèle ; la fiche les suit."
    ],
    exemple: "Samuel ferme la dernière valise à genoux. « On y est ! » Dehors, la lumière est déjà longue et dorée. Trop longue. Lise lève la main pour se protéger les yeux. Entre eux et la grande stèle, il y a dix mille personnes qui ont eu la même idée. Ils poussent, ils tirent, une roulette se casse. Le soleil touche la crête. La moitié. Un trait. Plus rien. Autour d'eux, les épaules retombent, une par une. Samuel regarde la stèle, là-bas, à trois cents pas. Lise s'assoit sur la valise. « Bon, dit-elle. Il te reste des cailloux ? » Il fouille sa poche. « Vingt et un. »",
    erreurs_frequentes: [
      "Commencer ses valises en fin d'après-midi.",
      "Partir de nuit en se disant qu'on avait l'intention de partir plus tôt.",
      "Croire qu'il faut enterrer les cailloux qui restent."
    ],
    termes: [
      { ar: "التَّعْجِيلُ", translit: "at-taʿjîl", def: "Quitter Minā un jour plus tôt, après deux nuits au lieu de trois." },
      { ar: "جَمْرَةُ الْعَقَبَةِ", translit: "jamratou l-ʿaqaba", def: "La grande stèle de Minā, sur laquelle on jette sept cailloux le matin de la fête." }
    ],
    quiz: [
      { q: "Avant quel moment faut-il avoir quitté Minā pour partir plus tôt ?", choix: ["Le coucher du soleil du deuxième jour après la fête", "Midi", "Minuit", "L'aube du quatrième jour"], bonne: 0, explication: "« قَبْلَ الْغُرُوبِ مِنْ الثَّانِي » (Khalīl)." },
      { q: "Que faire des cailloux que l'on n'a pas eu à jeter ?", choix: ["Les enterrer, obligatoirement", "Les laisser, ou les donner", "Les rapporter à La Mecque", "Les jeter la veille"], bonne: 1, explication: "« وَمَا يَفْعَلُهُ النَّاسُ مِنْ دَفْنِهِ لَا يُعْرَفُ لَهُ أَصْلٌ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le soleil se couche, et Samuel et Lise sont encore dans Minā avec leurs valises. Que font-ils ?", choix: ["Ils partent quand même, sans rien devoir", "Ils partent et jeûnent", "Ils passent la nuit et jettent le lendemain", "Ils refont ʿArafa"], bonne: 2, explication: "« لَزِمَهُ الْمَبِيتُ بِمِنًى وَرَمَى الْيَوْمَ الرَّابِعَ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "132" },
    alertes: [
      "« Le deuxième jour » se compte après la fête : c'est le douzième jour du mois. Le lendemain est le troisième jour des cailloux, et le quatrième de la fête.",
      "Ces textes ne parlent pas de celui qui était en route et qu'un embouteillage a bloqué à l'intérieur de Minā. Dans ce cas, demande à un savant.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 49 (Shamela 21604, page 599) ; témoins : al-Kharashī et al-ʿAdawī (91/692) ; al-Mawwāq (21611/1225–1226) ; ʿUlaysh (21614/809) ; at-Tawḍīḥ (14442/1121)."
    ],
    verification: "verifie"
  },
  /* Unité 396 — haj-01-13-05 à -12 : les dispenses, les trois stèles, le caillou et le lancer */
  {
    id: "haj-01-13-05",
    kitab: "haj", bab: "01", fasl: "13", ordre: 5,
    titre: "Les bergers ont le droit de partir et de revenir le troisième jour",
    titre_ar: "وَرُخِّصَ لِرَاعٍ بَعْدَ الْعَقَبَةِ أَنْ يَنْصَرِفَ وَيَأْتِيَ الثَّالِثَ فَيَرْمِيَ لِلْيَوْمَيْنِ",
    objectif: "Savoir qui est dispensé des nuits de Minā, et comment.",
    matn: "وَرُخِّصَ لِرَاعٍ بَعْدَ الْعَقَبَةِ أَنْ يَنْصَرِفَ وَيَأْتِيَ الثَّالِثَ فَيَرْمِيَ لِلْيَوْمَيْنِ",
    regle_pratique: "Le berger de chameaux peut quitter Minā après la grande stèle, le jour de la fête, et ne revenir que deux jours plus tard : il jette alors les cailloux des deux jours, sans rien devoir. Si tu n'es pas dans ce cas, cette dispense n'est pas pour toi.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien : c'est une permission. S'il revient encore plus tard, il doit une bête."
    },
    explication: "Pendant que des milliers de pèlerins prient à Minā, qui garde leurs chameaux ? Il faut bien quelqu'un. Et ce quelqu'un est aussi un pèlerin ! Le Prophète y a pensé : va avec tes bêtes, et reviens après-demain, tu jetteras pour les deux jours. Ceux qui puisaient l'eau de Zamzam pour les autres avaient aussi leur dispense, un peu différente : la nuit seulement, car on puisait la nuit. Le jour, ils venaient jeter comme tout le monde. Tu vois la finesse ? On ne dispense pas quelqu'un de tout parce qu'il est occupé. On regarde ce que son travail l'empêche de faire, et on lui rend juste cela.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "Les bergers de chameaux jettent sur la grande stèle, s'en vont, et reviennent le deuxième jour de Minā jeter pour la veille et pour le jour même. Ensuite, ils partent ou ils restent.", statut: "non_precise" },
      { auteur: "Mouḥammad Ibn al-Mawwāz (par al-Ḥaṭṭāb)", avis: "Ils peuvent aussi venir jeter la nuit ce qu'ils ont manqué le jour.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Ceux qui donnent à boire dorment à La Mecque, viennent jeter à Minā le jour, et repartent.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَرُخِّصَ جَوَازًا لِرَاعٍ لِإِبِلٍ فَقَطْ », c'est permis au berger de chameaux seulement, qui jette pour les deux jours le troisième jour de la fête ; et celui qui donne l'eau est dispensé des nuits seulement (al-Dardīr).",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, venir jeter la nuit leur est permis à plus forte raison, et cela ne contredit personne.",
    tanbihat: [
      "Le « troisième jour » se compte à partir de la fête : c'est le douzième jour du mois (al-Kharashī)."
    ],
    divergences: [
      "Bergers de chameaux seulement (al-Dardīr) ou bergers en général (Khalīl, tel qu'il s'exprime) : al-Dasūqī et ʿUlaysh rapportent la discussion.",
      "Jeter la nuit : al-Ḥaṭṭāb l'accepte ; al-Dasūqī juge cet avis faible, car une dispense ne s'étend pas."
    ],
    exemple: "Odilon garde quarante chameaux dans un vallon où il n'y a que du vent. Il est midi. Là-bas, derrière la montagne, tout le monde jette ses cailloux. Il le sait, il entend presque les voix. Une chamelle lui mâchonne la manche. « Toi, tu t'en moques », lui dit-il. Le lendemain, un cousin vient prendre la relève. Odilon marche toute la matinée. À midi passé, il est devant la première stèle, poussiéreux, les poches pleines. Il jette pour hier. Il refait le chemin, il jette pour aujourd'hui. Un gamin l'observe, sourcils froncés. « Pourquoi vous le faites deux fois ? » « Parce qu'hier, je gardais ton chameau. »",
    erreurs_frequentes: [
      "Se croire dispensé parce qu'on a du travail ou un magasin.",
      "Croire que le berger ne jette rien pour la journée manquée."
    ],
    termes: [
      { ar: "رُخْصَة", translit: "roukhsa", def: "Dispense accordée par la Loi en raison d'une difficulté." },
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "Que fait le berger quand il revient à Minā ?", choix: ["Il ne jette plus rien", "Il jette pour les deux jours", "Il offre deux bêtes", "Il refait le grand tour"], bonne: 1, explication: "« فَيَرْمِيَ لِلْيَوْمَيْنِ » (Khalīl)." },
      { q: "De quoi sont dispensés ceux qui puisent l'eau pour les pèlerins ?", choix: ["Des nuits à Minā, seulement", "De tous les cailloux", "De ʿArafa", "De tout"], bonne: 0, explication: "« فِي تَرْكِ الْمَبِيتِ خَاصَّةً » (al-Dardīr)." },
      { q: "Mise en situation : le cousin d'Odilon tient une boutique à La Mecque et voudrait la même dispense. Que lui dis-tu ?", choix: ["« Bien sûr »", "« Oui, contre une bête payée d'avance »", "« Oui, un jour sur deux »", "« Non : elle est pour les bergers »"], bonne: 3, explication: "« وَمَعْلُومٌ أَنَّ الرُّخْصَةَ لَا تَتَعَدَّى مَحَلَّهَا » (al-Dasūqī) : une dispense ne s'étend pas." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "132" },
    alertes: [
      "Ces textes ne parlent pas des métiers d'aujourd'hui (soignants, chauffeurs, agents de sécurité). Si tu es dans ce cas, demande à un savant.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 49 (Shamela 21604, page 599) ; témoins : al-Kharashī et al-ʿAdawī (91/692) ; al-Mawwāq (21611/1226) ; ʿUlaysh (21614/809–810) ; at-Tawḍīḥ (14442/1121)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-06",
    kitab: "haj", bab: "01", fasl: "13", ordre: 6,
    titre: "Les plus faibles peuvent quitter Mouzdalifa pendant la nuit",
    titre_ar: "وَتَقْدِيمُ الضَّعَفَةِ فِي الرَّدِّ لِلْمُزْدَلِفَةِ",
    objectif: "Savoir faire partir les plus fragiles avant la foule.",
    matn: "وَتَقْدِيمُ الضَّعَفَةِ فِي الرَّدِّ لِلْمُزْدَلِفَةِ",
    regle_pratique: "Les femmes, les enfants, les malades et ceux qui les valent peuvent quitter Mouzdalifa dans la nuit, avant la foule. C'est même recommandé pour eux. Deux conditions : s'être arrêté un moment à Mouzdalifa, et ne pas jeter ses cailloux avant l'aube.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien s'ils restent. Traverser Mouzdalifa sans s'arrêter coûte une bête, même à eux."
    },
    explication: "Imagine le matin de la fête. Des centaines de milliers de gens se lèvent en même temps et prennent la même route. Maintenant, imagine une grand-mère au milieu. Le Prophète a fait partir les siens en avance, dans le noir et le calme. Voilà d'où vient la règle. Ce n'est pas une petite faveur que l'on accorde en soupirant : pour eux, c'est le mieux. Al-Dasūqī va jusqu'à dire qu'ils gardent la récompense de la nuit qu'ils n'ont pas finie. On peut aussi faire l'inverse : les laisser dormir, et partir quand la route s'est vidée. L'essentiel est de ne pas les jeter dans la cohue.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "L'homme part avec l'imam, de préférence ; les femmes et les enfants peuvent partir avant ou après.", statut: "non_precise" },
      { auteur: "Zarroūq (par al-Ḥaṭṭāb)", avis: "Il n'y a pas de mal à faire partir les faibles pendant la nuit.", statut: "non_precise" },
      { auteur: "at-Talqīn (par al-Ḥaṭṭāb)", avis: "L'imam peut faire partir les faibles de sa famille, avec une bête. Al-Ḥaṭṭāb trouve cela difficile à comprendre.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَرُخِّصَ نَدْبًا تَقْدِيمُ الضَّعَفَةِ », c'est une dispense recommandée, pour les femmes, les enfants, les malades et ceux qui leur ressemblent ; elle ne permet pas de se passer tout à fait de l'arrêt à Mouzdalifa (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Arrivés à Minā dans la nuit, ils attendent l'aube pour jeter leurs cailloux (al-Kharashī), et de préférence le lever du soleil (al-Dasūqī).",
      "Ils sont dispensés de la halte au Monument sacré après la prière de l'aube (ʿUlaysh)."
    ],
    divergences: [],
    exemple: "Deux heures du matin. Bertille boutonne le manteau de sa mère, un bouton sur deux, parce que ses doigts sont gelés. « Et toi, tu ne viens pas ? » « Moi, je reste avec les autres. » La vieille dame serre les lèvres. « Je ne veux pas qu'on me traite comme une infirme. » Marceau s'accroupit devant elle, il cale ses pieds sur les repose-pieds du fauteuil. « Le Prophète l'a fait pour les siens, madame. » Elle réfléchit. Elle relève le menton, comme une reine qui accepte un carrosse. « Dans ce cas. » La route est vide, fraîche, bleue. Marceau pousse. On entend juste les roues.",
    erreurs_frequentes: [
      "Jeter les cailloux de la grande stèle avant l'aube parce qu'on est arrivé tôt.",
      "Passer par Mouzdalifa sans s'y arrêter du tout.",
      "Envoyer en avant des hommes en pleine forme, pour gagner du temps."
    ],
    termes: [
      { ar: "مُزْدَلِفَة", translit: "mouzdalifa", def: "Mouzdalifa : lieu où les pèlerins passent la nuit après ʿArafa." },
      { ar: "رُخْصَة", translit: "roukhsa", def: "Dispense accordée par la Loi en raison d'une difficulté." }
    ],
    quiz: [
      { q: "Qui peut quitter Mouzdalifa pendant la nuit ?", choix: ["Tout le monde, c'est mieux", "Seulement l'imam", "Les femmes, les enfants, les malades", "Personne"], bonne: 2, explication: "« وَتَقْدِيمُ الضَّعَفَةِ » (Khalīl), « مِنْ النِّسَاءِ وَالصِّبْيَانِ وَالْمَرْضَى » (al-Dardīr)." },
      { q: "Que doivent-ils faire avant de partir ?", choix: ["Voir le lever du soleil", "S'être arrêtés un moment à Mouzdalifa", "Sacrifier leur bête", "Se raser"], bonne: 1, explication: "« بَعْدَ الْقَدْرِ الْوَاجِبِ مِنْ النُّزُولِ بِهَا » (al-Kharashī)." },
      { q: "Mise en situation : la mère de Bertille arrive à la grande stèle à trois heures du matin. Que fait-elle ?", choix: ["Elle attend l'aube pour jeter", "Elle jette tout de suite", "Elle ne jettera pas", "Elle retourne à Mouzdalifa"], bonne: 0, explication: "« وَمَنْ أَتَى مِنًى قَبْلَ الْفَجْرِ أَخَّرَ رَمْيَ جَمْرَةِ الْعَقَبَةِ إلَى الْفَجْرِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "133" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 49–50 (Shamela 21604, pages 599–600) ; témoins : al-Kharashī et al-ʿAdawī (91/692) ; al-Mawwāq (21611/1227) ; ʿUlaysh (21614/811)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-07",
    kitab: "haj", bab: "01", fasl: "13", ordre: 7,
    titre: "L'étape d'al-Mouḥaṣṣab : on peut la laisser, sauf si l'on sert d'exemple",
    titre_ar: "وَتَرْكُ التَّحْصِيبِ لِغَيْرِ مُقْتَدًى بِهِ",
    objectif: "Savoir s'il faut s'arrêter à al-Mouḥaṣṣab en rentrant à La Mecque.",
    matn: "وَتَرْكُ التَّحْصِيبِ لِغَيْرِ مُقْتَدًى بِهِ",
    regle_pratique: "En quittant Minā le dernier jour, il est recommandé de s'arrêter à al-Mouḥaṣṣab, juste avant La Mecque, et d'y prier du ẓuhr au ʿishāʾ. Tu peux t'en passer sans rien devoir. Seul celui que les gens prennent en exemple devrait éviter de le laisser.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien. C'est seulement moins bien, et déconseillé à celui que l'on imite."
    },
    explication: "Un vallon plein de gravier, entre deux montagnes, à l'entrée de La Mecque. Les torrents y ont roulé leurs cailloux pendant des siècles : c'est de là que vient son nom. Le Prophète s'y est arrêté en revenant de Minā. Il y a prié quatre prières, puis il est entré dans la ville. Rien d'obligatoire là-dedans. Mais Khalīl glisse une remarque pleine de sagesse : si l'on te regarde, si l'on t'imite, arrête-toi. Un geste que plus personne ne fait finit par disparaître. Ceux que les autres suivent ont une charge en plus : ils gardent la mémoire. Toi, si personne ne te suit, tu choisis.",
    aqwal: [
      { auteur: "Mālik (par al-ʿAdawī)", avis: "Si le départ tombe un vendredi, il n'aime pas que l'imam reste à al-Mouḥaṣṣab : qu'il entre à La Mecque prier le vendredi avec les gens.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est permis de laisser « النُّزُولِ بِالْمُحَصَّبِ », l'arrêt à al-Mouḥaṣṣab, sauf à celui que l'on prend en exemple, à moins que ce ne soit un vendredi (al-Dardīr). C'est moins bien pour les uns, déconseillé pour les autres (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Cela ne concerne pas celui qui est parti de Minā un jour plus tôt (al-Dasūqī, al-Kharashī)."
    ],
    divergences: [],
    exemple: "Le car s'arrête, et tout le monde proteste. « Pourquoi ici ? Il n'y a rien ! » Hermance, elle, est déjà descendue. C'est elle qui guide le groupe depuis trois semaines ; quand elle boit, ils boivent, quand elle s'assoit, ils s'assoient. Elle étale son tapis. Un à un, en grommelant, ils la rejoignent. « Le Prophète a prié ici, dit-elle. Quatre prières. » Donovan regarde autour de lui le béton, les fils électriques, un chat. « Et si on était rentrés directement ? » « Vous, rien de grave. » « Et vous ? » Elle lisse un pli du tapis. « Moi, vous me regardez. »",
    erreurs_frequentes: [
      "Croire que manquer cet arrêt coûte une bête.",
      "Confondre al-Mouḥaṣṣab avec Mouḥassir, la petite vallée où l'on presse le pas."
    ],
    termes: [
      { ar: "الْمُحَصَّبُ", translit: "al-mouhassab", def: "Al-Mouḥaṣṣab : vallon de gravier, à l'entrée de La Mecque, où le Prophète s'est arrêté en revenant de Minā." },
      { ar: "التَّحْصِيبُ", translit: "at-tahsîb", def: "S'arrêter à al-Mouḥaṣṣab, en revenant de Minā." }
    ],
    quiz: [
      { q: "Laisser l'arrêt à al-Mouḥaṣṣab, pour un pèlerin ordinaire :", choix: ["Coûte une bête", "Annule le pèlerinage", "Est interdit", "Est permis, même si s'arrêter est mieux"], bonne: 3, explication: "« وَتَرْكُ التَّحْصِيبِ لِغَيْرِ مُقْتَدًى بِهِ » (Khalīl), parmi les permissions." },
      { q: "Pour qui est-ce déconseillé de le laisser ?", choix: ["Pour les malades", "Pour les enfants", "Pour celui que les gens prennent en exemple", "Pour les bergers"], bonne: 2, explication: "« وَأَمَّا الْمُقْتَدَى بِهِ فَلَا يُرَخَّصُ لَهُ فِي تَرْكِهِ » (al-Dardīr)." },
      { q: "Mise en situation : Donovan rentre directement à La Mecque avec sa mère fatiguée. Que doit-il ?", choix: ["Rien", "Une bête", "Quatre prières de plus", "Revenir le lendemain"], bonne: 0, explication: "C'est une permission : « وَرُخِّصَ » (al-Dardīr) ; al-Dasūqī : simplement moins bien." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "133" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr, al-Dasūqī et al-Kharashī. La page indiquée est celle où ces mots prendraient place.",
      "Ces textes décrivent l'endroit tel qu'il était. Nous ne disons rien de ce qu'il est aujourd'hui : le décor de la scène est inventé.",
      "Khalīl revient sur cet arrêt un peu plus loin (haj-01-14-01).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 50 (Shamela 21604, page 600) ; témoins : al-Kharashī et al-ʿAdawī (91/692–693) ; ʿUlaysh (21614/811)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-08",
    kitab: "haj", bab: "01", fasl: "13", ordre: 8,
    titre: "Chaque jour, les trois stèles, la grande en dernier",
    titre_ar: "وَرَمَى كُلَّ يَوْمٍ الثَّلَاثَ وَخَتَمَ بِالْعَقَبَةِ",
    objectif: "Savoir combien de cailloux jeter chaque jour, et où.",
    matn: "وَرَمَى كُلَّ يَوْمٍ الثَّلَاثَ وَخَتَمَ بِالْعَقَبَةِ",
    regle_pratique: "Chacun des jours de Minā qui suivent la fête, jette vingt et un cailloux : sept sur la première stèle, la plus proche de la mosquée de Minā, sept sur celle du milieu, et sept sur la grande, en dernier. C'est obligatoire.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une bête, si l'on en laisse ne serait-ce qu'un seul sans le jeter à temps (haj-01-12-19)."
    },
    explication: "Le jour de la fête, une seule stèle. Maintenant, les trois. Tu pars du côté de la mosquée, et tu avances vers La Mecque. La première. Puis celle du milieu. Puis la grande, que tu connais déjà. On tourne le dos à ʿArafa, on marche vers la maison. Sept, sept, sept. Le lendemain, tu recommences, exactement pareil, et l'on se surprend à trouver cela presque doux. Compte sur la semaine : sept le premier jour, vingt et un chaque jour ensuite. Si tu restes jusqu'au bout, soixante-dix. Si tu pars plus tôt, quarante-neuf. C'est tout un sac, au départ. À la fin, il est vide.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "Les trois jours qui suivent la fête, on jette chaque jour sur trois stèles, à pied, après midi et avant la prière, sept cailloux sur chacune.", statut: "non_precise" },
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "On s'arrête pour invoquer Dieu près des deux premières ; près de la grande, non.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « كُلَّ وَاحِدَةٍ بِسَبْعِ حَصَيَاتٍ », sept cailloux sur chacune, en commençant par celle de la mosquée, puis celle du milieu, et en finissant par la grande (al-Dardīr). C'est obligatoire (ʿUlaysh).",
    tarjih_hattab: null,
    tanbihat: [
      "Soixante-dix cailloux en tout pour celui qui reste, quarante-neuf pour celui qui part plus tôt (al-Dardīr)."
    ],
    divergences: [],
    exemple: "« Première », annonce Lison, sérieuse comme un contrôleur. Elle a neuf ans, un carnet, et un crayon attaché par une ficelle. Son père jette. Elle trace des barres. Sept. « Deuxième ! » Ils marchent, il lui tient la main dans la foule. Sept barres encore. « Et la grande. » Il est fatigué, il lance un peu vite. « Papa. » « Quoi ? » « Six. » Il fouille ses poches. Rien. Il retourne le sac. Un caillou tombe, le dernier, caché dans la couture. Il le lui montre, entre deux doigts. Elle attend qu'il touche la stèle avant de tracer la dernière barre.",
    erreurs_frequentes: [
      "Commencer par la grande stèle parce qu'elle est plus proche de l'hôtel.",
      "Jeter sept cailloux en tout, au lieu de sept par stèle."
    ],
    termes: [
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." },
      { ar: "جَمْرَةُ الْعَقَبَةِ", translit: "jamratou l-ʿaqaba", def: "La grande stèle de Minā, sur laquelle on jette sept cailloux le matin de la fête." },
      { ar: "أَيَّامُ التَّشْرِيقِ", translit: "ayyâmou t-tachrîq", def: "Les jours qui suivent le jour du sacrifice ; le dernier est le quatrième jour de la fête." }
    ],
    quiz: [
      { q: "Combien de cailloux par jour, après la fête ?", choix: ["Sept", "Vingt et un", "Quarante-neuf", "Trois"], bonne: 1, explication: "« الثَّلَاثَ كُلَّ وَاحِدَةٍ بِسَبْعِ حَصَيَاتٍ » (al-Dardīr) : trois fois sept." },
      { q: "Par quelle stèle finit-on ?", choix: ["Celle de la mosquée", "Celle du milieu", "N'importe laquelle", "La grande"], bonne: 3, explication: "« وَخَتَمَ بِالْعَقَبَةِ » (Khalīl)." },
      { q: "Mise en situation : Lison compte seulement six barres pour la grande stèle. Que dit-elle à son père ?", choix: ["« Ça ira »", "« Recommence les vingt et un »", "« Il t'en manque un »", "« Tu dois sept bêtes »"], bonne: 2, explication: "Il en faut sept sur chacune : « كُلَّ وَاحِدَةٍ بِسَبْعِ حَصَيَاتٍ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "133" },
    alertes: [
      "Al-Mawwāq écrit « وَرَمْيُ كُلِّ يَوْمٍ », ʿUlaysh « وَرَمْيِ ». Même sens (n° 2395).",
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr et al-Mawwāq. La page indiquée est celle où ces mots prendraient place.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 50 (Shamela 21604, page 600) ; témoins : al-Kharashī et al-ʿAdawī (91/693) ; al-Mawwāq (21611/1227) ; ʿUlaysh (21614/811) ; at-Tawḍīḥ (14442/1112, 1114)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-09",
    kitab: "haj", bab: "01", fasl: "13", ordre: 9,
    titre: "De midi au coucher du soleil",
    titre_ar: "مِنْ الزَّوَالِ لِلْغُرُوبِ",
    objectif: "Savoir à quelle heure jeter ses cailloux, les jours après la fête.",
    matn: "مِنْ الزَّوَالِ لِلْغُرُوبِ",
    regle_pratique: "Les jours qui suivent la fête, jette tes cailloux après midi et avant le coucher du soleil. Avant midi, ils ne comptent pas. N'attends pas la fin de l'après-midi, quand le soleil jaunit : c'est déconseillé.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Avant midi : à refaire. Après le coucher : on jette quand même, avec une bête."
    },
    explication: "Le jour de la fête, on pouvait y aller dès le matin. C'est fini. Maintenant, on attend. Le soleil monte, la chaleur aussi, tes cailloux sont prêts depuis l'aube, et tu attends qu'il bascule. ʿOumar, raconte-t-on, sortait alors en disant « Allâhou akbar » ; les gens le reprenaient, de proche en proche, et l'on savait que c'était l'heure. Trop tôt, ton caillou n'est rien qu'un caillou. Trop tard, il coûte une bête. Entre les deux, tu as tout un après-midi. Vise le début si tu peux ; et si la foule te fait peur, laisse passer la première vague.",
    aqwal: [
      { auteur: "al-Ḥaṭṭāb", avis: "C'est l'heure normale ; le meilleur de ce temps va de midi au moment où le soleil jaunit.", statut: "non_precise" },
      { auteur: "al-Kharashī", avis: "Jeter avant midi, un de ces trois jours, ne suffit pas.", statut: "non_precise" },
      { auteur: "al-ʿOutbiyya (par al-Mawwāq)", avis: "Après le jaunissement, l'heure est passée, sauf pour un malade ou celui qui avait oublié.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : l'heure normale de chacune va « مِنْ الزَّوَالِ لِلْغُرُوبِ », de midi au coucher (al-Dardīr) ; la nuit est un rattrapage, avec une bête (al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb partage cette heure en deux : la meilleure jusqu'au jaunissement du soleil, puis le reste jusqu'au coucher.",
    tanbihat: [
      "Le mieux est de jeter juste après midi, avant de prier le ẓuhr (al-Kharashī) : voir la fiche 23."
    ],
    divergences: [],
    exemple: "Il est onze heures, et l'allée est presque vide. Ilan n'en revient pas. « Regarde ! Personne ! On y va maintenant, on a fini en dix minutes ! » Kenza vérifie l'heure sur son téléphone. « Non. » « Mais dans deux heures, ce sera l'enfer ! » « Dans deux heures, ça comptera. » Il gémit, il se rassoit à l'ombre, il fait rouler ses cailloux d'une main dans l'autre. Le temps ne passe pas. Une fourmi traverse sa sandale. Enfin, l'appel. Kenza se lève, elle secoue sa robe. « Maintenant ? » « Maintenant. Mais on laisse passer les plus pressés. » Il soupire. « Tu es insupportable. » « Je sais. »",
    erreurs_frequentes: [
      "Jeter le matin pour éviter la foule : ces cailloux ne comptent pas.",
      "Confondre avec le jour de la fête, où l'on peut jeter dès le matin."
    ],
    termes: [
      { ar: "زَوَال", translit: "zawâl", def: "Déclin du soleil : le moment où il quitte le milieu du ciel vers l'ouest ; il marque l'entrée du ẓuhr." },
      { ar: "غُرُوب", translit: "ghouroûb", def: "Coucher du soleil ; pour la Loi, la disparition de tout le disque." },
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "À partir de quand jette-t-on, les jours après la fête ?", choix: ["À partir de midi", "À partir de l'aube", "À partir du lever du soleil", "À partir du coucher"], bonne: 0, explication: "« مِنْ الزَّوَالِ لِلْغُرُوبِ » (Khalīl)." },
      { q: "Quand devient-il déconseillé d'attendre encore ?", choix: ["Dès une heure", "Quand le soleil jaunit", "Juste après le ẓuhr", "Jamais"], bonne: 1, explication: "« الْوَقْتُ الْمُخْتَارُ مِنْهُ مِنْ الزَّوَالِ إلَى الِاصْفِرَارِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Ilan a jeté ses cailloux à onze heures, le lendemain de la fête. Que doit-il faire ?", choix: ["Rien", "Offrir une bête, c'est tout", "Rentrer chez lui", "Les rejeter après midi"], bonne: 3, explication: "« فَلَوْ رَمَى فِي وَاحِدٍ قَبْلَ الزَّوَالِ لَمْ يُجْزِهِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "133" },
    alertes: [
      "Ces textes disent que jeter avant midi ne suffit pas, sans parler de la foule d'aujourd'hui. Si l'on t'impose une autre heure, demande à un savant.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 50 (Shamela 21604, page 600) ; témoins : al-Kharashī (91/691, 693) ; al-Mawwāq (21611/1223–1224, 1227) ; ʿUlaysh (21614/811) ; at-Tawḍīḥ (14442/1119)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-10",
    kitab: "haj", bab: "01", fasl: "13", ordre: 10,
    titre: "Avec quoi : une petite pierre",
    titre_ar: "وَصِحَّتُهُ بِحَجَرٍ كَحَصَى الْخَذْفِ",
    objectif: "Savoir avec quoi jeter.",
    matn: "وَصِحَّتُهُ بِحَجَرٍ كَحَصَى الْخَذْفِ",
    regle_pratique: "Jette de vraies pierres, petites, à peu près comme une fève. C'est une condition. Trop petites, comme un pois chiche, elles ne comptent pas. Trop grosses, elles comptent, mais c'est déconseillé : tu pourrais blesser quelqu'un.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Ce qui n'est pas une pierre, ou qui est trop petit, ne compte pas."
    },
    explication: "Les enfants arabes avaient un jeu : une petite pierre pincée entre deux doigts, une pichenette, et hop. Ces pierres-là, tout le monde en connaissait la taille. C'est la mesure que l'on a gardée pour Minā. Une fève, dit l'un. Un noyau de datte, dit l'autre. Entre la pistache et la noisette, dit un troisième, et l'on se croirait au marché. Marbre ou silex, peu importe : pourvu que ce soit de la pierre. Et le gros caillou de l'homme en colère, qui veut assommer Satan ? Satan n'aura rien, mais le voisin, si. Mālik, prudent, les aimait juste un peu plus gros que ceux du jeu.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "Il aime que les cailloux soient un peu plus gros que ceux que l'on lance entre deux doigts.", statut: "non_precise" },
      { auteur: "Ibn Shās (par al-Ḥaṭṭāb)", avis: "Il faut que ce soit de la pierre ; rien d'autre ne suffit.", statut: "non_precise" },
      { auteur: "Ibn Nājī (par al-Ḥaṭṭāb)", avis: "Plus gros qu'une pistache, plus petit qu'une noisette.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est une condition, « بِحَجَرٍ لَا طِينٍ وَمَعْدِنٍ », de la pierre, ni terre ni métal ; trop petite, « كَالْحِمَّصَةِ », comme un pois chiche, elle ne suffit pas ; trop grosse, elle suffit mais c'est déconseillé (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Chacun porte ses propres cailloux, de préférence, sans les faire porter par un autre (az-Zāhī, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Kharashī exclut une sorte de galet, « الزَّلَط » ; al-ʿAdawī le corrige, et al-Dasūqī le compte parmi les pierres."
    ],
    exemple: "Priam pose sa trouvaille sur la natte avec un bruit sourd. Eliette lâche sa tasse. « Tu comptes jeter ça ? » C'est un pavé. Un vrai. « Il l'a bien mérité ! » Il a les yeux qui brillent, il pense à toutes les mauvaises idées de sa vie. Elle prend le pavé, elle a besoin des deux mains. « Et le monsieur qui est devant toi, il a mérité quoi ? » Il ouvre la bouche. Il imagine le monsieur. Il rougit jusqu'aux oreilles. Alors il sort dans la nuit, il s'accroupit, et il cherche longtemps, à la lueur du téléphone, des choses minuscules.",
    erreurs_frequentes: [
      "Lancer de grosses pierres par colère.",
      "Lancer des graviers minuscules, du sable, des pièces ou des bouchons."
    ],
    termes: [
      { ar: "حَصَى الْخَذْفِ", translit: "hasâ l-khadhf", def: "Petites pierres que l'on lance entre deux doigts, grosses à peu près comme une fève." },
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "Quelle est la bonne taille ?", choix: ["Un pois chiche", "Un poing", "Une fève, à peu près", "Une orange"], bonne: 2, explication: "« وَهُوَ قَدْرُ الْفُولِ » (al-Dardīr)." },
      { q: "Une grosse pierre a été lancée. Compte-t-elle ?", choix: ["Oui, mais c'est déconseillé", "Non", "Oui, et c'est mieux", "Elle compte pour trois"], bonne: 0, explication: "« وَيَكْرَهُ الْكَبِيرُ خَوْفَ الْأَذِيَّةِ وَلِمُخَالَفَتِهِ السُّنَّةَ وَأَجْزَأَ » (al-Dardīr)." },
      { q: "Mise en situation : à court de cailloux, Eliette veut lancer des bouchons de bouteille. Que lui dis-tu ?", choix: ["« Bonne idée »", "« Non : il faut de la pierre »", "« Oui, s'ils sont lourds »", "« Oui, mais deux par deux »"], bonne: 1, explication: "« وَلَا يُجْزِي غَيْرُ الْحَجَرِ » (Ibn Shās, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "133" },
    alertes: [
      "Al-Dardīr imprime le mot « الْخَذْفِ » hors du texte de Khalīl. Même sens (n° 2396).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 50 (Shamela 21604, page 600) ; témoins : al-Kharashī et al-ʿAdawī (91/693) ; al-Mawwāq (21611/1227) ; at-Tawḍīḥ (14442/1112, 1114)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-11",
    kitab: "haj", bab: "01", fasl: "13", ordre: 11,
    titre: "Il faut la jeter, et vers la stèle",
    titre_ar: "وَرَمْيٍ وَإِنْ بِمُتَنَجِّسٍ عَلَى الْجَمْرَةِ",
    objectif: "Savoir ce qui fait qu'un caillou est vraiment « jeté ».",
    matn: "وَرَمْيٍ وَإِنْ بِمُتَنَجِّسٍ عَلَى الْجَمْرَةِ",
    regle_pratique: "Il faut lancer le caillou, de la main, et vers la stèle : c'est une condition. Le poser ou le laisser tomber ne suffit pas. Vise plutôt le pied de la stèle, là où les cailloux s'amassent. Un caillou sali par une impureté compte, mais c'est déconseillé.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Un caillou posé, ou lancé ailleurs, ne compte pas : on en jette un autre."
    },
    explication: "Tu es tout près. Si près que tu pourrais tendre le bras et poser ton caillou, bien proprement. Eh bien, non. On a dit : jeter. Il faut un élan, même petit. De la main, précise al-Dasūqī, qui avait dû tout voir : ni avec un arc, ni du pied, ni en soufflant de la bouche ! Et où viser ? Le pilier que tu vois n'est qu'un repère. Quelqu'un l'a bâti au milieu pour dire : c'est ici. La vraie cible, c'est l'endroit où tombent les cailloux, à son pied. Alors ne cherche pas l'exploit, le caillou tout en haut. Vise bas.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "S'il l'a posé, ou laissé tomber, cela ne suffit pas, car le Prophète les a lancés.", statut: "non_precise" },
      { auteur: "Ibn Farḥoūn (par al-Ḥaṭṭāb)", avis: "Le pilier n'est pas la stèle : il est là comme un signe, au milieu. Le mot désigne le tout.", statut: "non_precise" },
      { auteur: "Zarroūq (par al-Ḥaṭṭāb)", avis: "De quelque côté que l'on lance, si cela tombe au bon endroit, c'est valable.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Un caillou impur suffit, mais il vaut mieux recommencer tant qu'on le peut.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « كَوْنُهُ بِرَمْيٍ لَا وَضْعٍ، أَوْ طَرْحٍ », lancer, et non poser ni laisser tomber ; la stèle est « الْبِنَاءُ وَمَا تَحْتَهُ », le pilier et ce qui est à son pied ; un caillou impur suffit, mais on le refait de préférence (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb regrette que Khalīl ne dise pas que le caillou impur est déconseillé.",
    tanbihat: [
      "Celui qui lance sept cailloux d'un coup n'en a jeté qu'un (al-Dasūqī)."
    ],
    divergences: [
      "La stèle, c'est le pilier avec son pied (al-Dardīr, et c'est l'avis retenu selon al-Dasūqī), ou seulement l'endroit où tombent les cailloux (al-Bājī, par al-Ḥaṭṭāb)."
    ],
    exemple: "Charlie a réussi à atteindre le bord. Il est collé à la barrière, le nez presque sur les cailloux. « Je n'ai plus qu'à les poser ! » crie-t-il par-dessus son épaule. Gilda, écrasée contre son dos, secoue la tête. « Lance ! » « Mais je suis à dix centimètres ! » « Lance quand même ! » Il recule le coude, il cogne un monsieur, il s'excuse. Il lance. Le caillou fait un tout petit saut ridicule et retombe parmi les autres. « Comme ça ? » « Comme ça. » Il recommence, six fois, six petits sauts. Le monsieur derrière lui se met à compter tout haut, pour l'aider.",
    erreurs_frequentes: [
      "Poser le caillou au lieu de le lancer.",
      "Viser le haut du pilier, au risque que le caillou reparte dans la foule.",
      "Donner des coups de pied ou frapper le pilier."
    ],
    termes: [
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." },
      { ar: "مُتَنَجِّس", translit: "moutanajjis", def: "Chose pure en soi devenue souillée par une impureté." }
    ],
    quiz: [
      { q: "On pose le caillou au pied de la stèle, délicatement. Compte-t-il ?", choix: ["Oui", "Oui, si l'on dit « Allâhou akbar »", "Oui, s'il est propre", "Non : il faut le lancer"], bonne: 3, explication: "« إنْ وَضَعَ الْحَصَاةَ وَضْعًا أَوْ طَرَحَهَا لَمْ يُجْزِهِ » (al-Moudawwana, par al-Mawwāq)." },
      { q: "Que vise-t-on de préférence ?", choix: ["Le sommet du pilier", "Le ciel", "Le pied du pilier, où s'amassent les cailloux", "Le mur d'en face"], bonne: 2, explication: "« وَلَا تَرْمِ فِي الْبِنَاءِ، بَلْ ارْمِ أَسْفَلَهُ » (Khalīl, dans son livre sur le pèlerinage, par al-ʿAdawī)." },
      { q: "Mise en situation : Gilda s'aperçoit que le caillou qu'elle vient de lancer était sale. Que doit-elle ?", choix: ["Une bête", "Rien d'obligatoire : il compte, et le refaire est mieux", "Tout recommencer depuis la première stèle", "Laver la stèle"], bonne: 1, explication: "« وَإِنْ بِمُتَنَجِّسٍ لَكِنَّهُ يُكْرَهُ وَنُدِبَ إعَادَتُهُ بِطَاهِرٍ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "133–134" },
    alertes: [
      "Al-Mawwāq et ʿUlaysh écrivent « وَرَمَى » (« et il a jeté »), al-Kharashī « وَرَمْيٌ » ; nous gardons « وَرَمْيٍ », « à condition de lancer » (n° 2397). Le sens change.",
      "Ces textes parlent des stèles de leur époque. Sur place, suis les indications.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 50 (Shamela 21604, page 600) ; témoins : al-Kharashī et al-ʿAdawī (91/693) ; al-Mawwāq (21611/1227–1228) ; at-Tawḍīḥ (14442/1114–1115)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-12",
    kitab: "haj", bab: "01", fasl: "13", ordre: 12,
    titre: "Elle a d'abord touché autre chose",
    titre_ar: "وَإِنْ أَصَابَتْ غَيْرَهَا إنْ ذَهَبَتْ بِقُوَّةٍ",
    objectif: "Savoir si un caillou qui a rebondi compte.",
    matn: "وَإِنْ أَصَابَتْ غَيْرَهَا إنْ ذَهَبَتْ بِقُوَّةٍ",
    regle_pratique: "Ton caillou touche d'abord autre chose, un sac, une épaule, puis arrive à la stèle par la force de ton lancer ? Il compte. S'il s'est arrêté en route et que quelqu'un d'autre l'y a envoyé, il ne compte pas : jettes-en un autre.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Arrivé par ton seul lancer, le caillou compte. Sinon, on en jette un autre."
    },
    explication: "Le caillou part, il tape contre un bagage, il ricoche, et plouf, il tombe au bon endroit. Tu es sauvé ? Oui. C'est toujours ton bras qui l'a porté jusque-là. Maintenant, change une seule chose : il tombe dans le bagage, il y reste. Le propriétaire le trouve, il secoue son sac, et le caillou roule jusqu'à la stèle. Là, non. Ce n'est plus ton lancer, c'est le sien. La question n'est donc pas « où est-il arrivé ? », mais « qui l'y a conduit ? ». Même un caillou tombé un peu court, qui roule tout seul jusqu'à la stèle, compte : c'est encore toi.",
    aqwal: [
      { auteur: "al-Moudawwana (par at-Tawḍīḥ)", avis: "Tombé dans la litière d'un homme qui l'a secouée : cela ne suffit pas. Il a touché la litière, puis a continué par la force du premier lancer jusqu'à la stèle : cela suffit.", statut: "non_precise" },
      { auteur: "Sanad (at-Tawḍīḥ)", avis: "S'il roule jusqu'à la stèle, il compte, car c'est l'effet du lancer. Si l'on doute qu'il soit arrivé, il semble que cela ne suffise pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : toucher d'abord autre chose n'empêche rien, « إنْ ذَهَبَتْ بَعْدَ إصَابَتِهَا غَيْرَهَا إلَى الْجَمْرَةِ بِقُوَّةٍ », si le caillou continue avec force jusqu'à la stèle (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Un caillou tombé un peu avant, et qui roule jusqu'à la stèle, compte aussi (al-Dardīr). S'il redescend vers elle depuis une hauteur, non (Sanad, par al-Kharashī)."
    ],
    divergences: [],
    exemple: "Le caillou de Jade part de travers. Il tape le parapluie d'un monsieur, clac, il rebondit, et il disparaît au milieu des autres, au pied de la stèle. Elle met la main devant sa bouche. Le monsieur se retourne, il cherche des yeux. « Pardon ! » Il hausse les épaules, il rit, il en a vu d'autres. « Ça compte, ça ? » demande-t-elle à Nolwenn. « Il est arrivé tout seul ? » « Tout seul. » « Alors il compte. » Le suivant tombe tout droit dans la capuche du même monsieur. Il s'y installe. Jade attend un miracle. Rien. Nolwenn lui tend un autre caillou. « Celui-là, tu le recommences. »",
    erreurs_frequentes: [
      "Compter un caillou resté dans le sac ou la capuche de quelqu'un.",
      "Se dire « il a dû arriver » quand on n'en sait rien."
    ],
    termes: [
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "Le caillou rebondit sur un sac et arrive à la stèle par sa force. Compte-t-il ?", choix: ["Oui", "Non", "À moitié", "Seulement le jour de la fête"], bonne: 0, explication: "« وَإِنْ أَصَابَتْ غَيْرَهَا إنْ ذَهَبَتْ بِقُوَّةٍ » (Khalīl)." },
      { q: "Il reste dans le sac, et le propriétaire le secoue au-dessus de la stèle. Compte-t-il ?", choix: ["Oui", "Oui, si le propriétaire est d'accord", "Oui, contre une bête", "Non"], bonne: 3, explication: "« وإن وقعت في محمل رجل فنفضها صاحب المحمل لم يجزه » (al-Moudawwana, par at-Tawḍīḥ)." },
      { q: "Mise en situation : la foule est dense, et Jade ne sait pas si son caillou est arrivé. Que fait-elle ?", choix: ["Elle le compte", "Elle compte pour deux", "Elle en jette un autre", "Elle offre une bête"], bonne: 2, explication: "« فَلَوْ شَكَّ فِي وُصُولِهَا فَالظَّاهِرُ عَدَمُ الْإِجْزَاءِ » (Sanad, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "134" },
    alertes: [
      "ʿUlaysh écrit « وَإِنْ ذَهَبَتْ » (« même s'il est parti avec force ») ; nous gardons « إنْ ذَهَبَتْ », « s'il est parti avec force » (n° 2398). Le sens change.",
      "Texte d'al-Mawwāq (21611/1228) : « فَقَبَضَهَا صَاحِبُ الْمَحْمَلِ » (« le propriétaire l'a attrapé ») ; lire « فَنَفَضَهَا », « il l'a secoué » (at-Tawḍīḥ, 14442/1115) (n° 2426). Le sens change.",
      "Texte d'al-Kharashī (91/693) : « مِنْ تَحَمُّلٍ » (« par endurance ») ; lire « مِنْ مَحْمِلٍ », « une litière » (al-Dardīr, 21604/600) (n° 2427). Le sens change.",
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr, al-Mawwāq et at-Tawḍīḥ. La page indiquée est celle où ces mots prendraient place.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 50 (Shamela 21604, page 600) ; témoins : al-Kharashī et al-ʿAdawī (91/693) ; al-Mawwāq (21611/1228) ; at-Tawḍīḥ (14442/1115)."
    ],
    verification: "verifie"
  },
  /* Unité 397 — haj-01-13-13 à -20 : le caillou perdu, l'ordre des stèles, les oublis */
  {
    id: "haj-01-13-13",
    kitab: "haj", bab: "01", fasl: "13", ordre: 13,
    titre: "Elle est tombée avant la stèle",
    titre_ar: "لَا دُونَهَا وَإِنْ أَطَارَتْ غَيْرَهَا لَهَا",
    objectif: "Savoir que faire d'un caillou qui n'est pas arrivé.",
    matn: "لَا دُونَهَا وَإِنْ أَطَارَتْ غَيْرَهَا لَهَا",
    regle_pratique: "Un caillou tombé avant la stèle, ou passé loin derrière, ne compte pas : jettes-en un autre. C'est vrai même s'il a heurté un autre caillou et que celui-là a sauté jusqu'à la stèle.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Le caillou ne compte pas : on en jette un autre."
    },
    explication: "Tu lances. Trop court. Ton caillou s'arrête par terre, au milieu des sandales, et tu sens bien qu'il n'ira pas plus loin. Un de perdu, un autre à jeter, ce n'est pas un drame. Mais voici plus drôle : il tombe sur un caillou qui traînait là, et c'est l'autre qui bondit, tout droit, au bon endroit ! Un coup de billard. On applaudirait presque. Seulement, celui que tu as lancé est resté dehors, et celui qui est arrivé, tu ne l'as pas lancé. Rien ne compte. En revanche, si ton propre caillou roule jusqu'au bout, même lentement, même en hésitant, il est à toi.",
    aqwal: [
      { auteur: "Ibn ʿAbd al-Barr (par al-Mawwāq)", avis: "Tous sont d'accord : si le caillou n'est tombé ni dans la stèle ni près d'elle, on recommence.", statut: "non_precise" },
      { auteur: "Sanad (par at-Tawḍīḥ)", avis: "Tombé avant, sur un autre caillou qui s'envole jusqu'au but : cela ne suffit pas.", statut: "non_precise" },
      { auteur: "Sanad (par at-Tawḍīḥ)", avis: "Viser autre chose exprès, et tomber dans la stèle par hasard, ne suffit pas non plus : l'intention manque.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : tombé « دُونَهَا وَلَمْ تَصِلْ فَلَا تُجْزِئُ », avant la stèle et sans l'atteindre, il ne suffit pas ; de même s'il la dépasse et tombe loin d'elle ; mais s'il roule jusqu'à elle, il suffit (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Jeté trop loin, il ne compte pas davantage (al-Dardīr).",
      "Tu ne sais pas s'il est arrivé ? Il semble qu'il ne compte pas (Sanad)."
    ],
    divergences: [],
    exemple: "Barnabé prend son élan comme s'il lançait un javelot. Le caillou file, il tape le sol un mètre trop tôt, toc, et un autre caillou s'envole, décrit une jolie courbe et disparaît au pied de la stèle. Il se retourne, les deux bras en l'air. « Vous avez vu ça ? Vous avez vu ? » Hortense a vu. « Magnifique, dit-elle. Et le tien, il est où ? » Il baisse les bras. Il cherche par terre. Le sien est là, tout bête, contre la sandale d'un inconnu. « Ah. » Elle lui ouvre la main et y dépose un caillou neuf. « Celui-ci, sans billard. »",
    erreurs_frequentes: [
      "Compter un caillou tombé trop court, parce qu'on a « bien visé ».",
      "Compter celui des autres, que le tien a fait sauter."
    ],
    termes: [
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "Ton caillou tombe trop court et s'arrête. Que fais-tu ?", choix: ["Rien, l'intention suffit", "Tu en jettes un autre", "Tu recommences les sept", "Tu offres une bête"], bonne: 1, explication: "« دُونَهَا وَلَمْ تَصِلْ فَلَا تُجْزِئُ » (al-Dardīr)." },
      { q: "Il tombe trop court, puis roule tout seul jusqu'à la stèle. Compte-t-il ?", choix: ["Oui", "Non", "Oui, mais seulement la nuit", "Oui, pour la moitié"], bonne: 0, explication: "« وَتَدَحْرَجَتْ حَتَّى وَصَلَتْ إلَيْهَا أَجْزَأَتْ » (al-Dardīr)." },
      { q: "Mise en situation : le caillou de Barnabé reste par terre, mais en fait sauter un autre dans la stèle. Combien en a-t-il jeté ?", choix: ["Un", "Deux", "Un et demi", "Aucun"], bonne: 3, explication: "« وَإِنْ أَطَارَتْ » (Khalīl) : « لَمْ تُجْزِهِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "134" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr, al-Mawwāq et at-Tawḍīḥ. La page indiquée est celle où ces mots prendraient place.",
      "Texte d'al-Mawwāq (21611/1228) : « وَقَدْ خَرَجَتْ إلَيْهَا » (« alors qu'il était sorti vers elle ») ; lire « وَتَدَحْرَجَتْ إلَيْهَا », « et il a roulé jusqu'à elle » (at-Tawḍīḥ, 14442/1115) (n° 2428). Le sens change.",
      "Texte d'al-Mawwāq (21611/1228) : « دُونَ الْمَرْسَى » (« avant le port ») ; lire « دُونَ الْمَرْمَى », « avant le but » (at-Tawḍīḥ, 14442/1115) (n° 2429). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 50 (Shamela 21604, page 600) ; témoins : al-Kharashī (91/693) ; al-Mawwāq (21611/1228) ; ʿUlaysh (21614/813) ; at-Tawḍīḥ (14442/1115)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-14",
    kitab: "haj", bab: "01", fasl: "13", ordre: 14,
    titre: "Ni terre, ni métal",
    titre_ar: "وَلَا طِينٌ وَمَعْدِنٌ",
    objectif: "Savoir ce que l'on ne peut pas jeter à la place d'une pierre.",
    matn: "وَلَا طِينٌ وَمَعْدِنٌ",
    regle_pratique: "Ne jette ni terre, ni métal : cela ne compte pas. Une motte sèche, une pièce, un boulon, de l'or même, rien de cela ne remplace un petit caillou.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Ce que l'on a jeté ne compte pas : il faut jeter de vraies pierres à la place."
    },
    explication: "Il y a toujours quelqu'un pour demander : et avec une pièce d'or, alors ? C'est mieux qu'un caillou, non ? C'est plus cher ! Justement, non. On ne fait pas de cadeau à la stèle, et le prix n'a rien à voir. On refait un geste, avec ce que le Prophète avait jeté : des petites pierres. La terre séchée se défait dans la main. Le fer, le cuivre, le soufre sortent bien du sol, eux aussi, mais personne ne les appelle des cailloux. Ce qui compte ici ne vaut rien. Il suffit de se baisser. Riche ou pauvre, tout le monde se baisse pareil.",
    aqwal: [
      { auteur: "adh-Dhakhīra (par al-Mawwāq)", avis: "L'avis apparent de l'école écarte la terre et les métaux, ceux que l'on forge comme le fer, et les autres minerais.", statut: "non_precise" },
      { auteur: "al-Kāfī (par al-Mawwāq)", avis: "Ni motte de terre, ni rien d'autre que la pierre.", statut: "non_precise" },
      { auteur: "Ibn Hāroūn (par al-Ḥaṭṭāb)", avis: "Dire que rien d'autre que la pierre ne suffit mérite discussion.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : ne suffit ni la terre ni le métal, « كَذَهَبٍ وَحَدِيدٍ وَمَغْرَةٍ وَكِبْرِيتٍ », comme l'or, le fer, l'ocre et le soufre, car il faut que ce soit de la pierre (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le marbre est permis ici : c'est de la pierre (al-Kharashī).",
      "La poterie et le plâtre ne comptent pas non plus (ʿUlaysh)."
    ],
    divergences: [],
    exemple: "Octave tâte ses poches pour la troisième fois. Il lui manque un caillou. Un seul. Autour de lui, le sol est lisse, balayé, pas un gravier. Ses doigts tombent sur une pièce. Il la regarde. Elle est ronde, elle est lourde, elle a la bonne taille. « Suzon… » « Non. » « Je n'ai rien dit. » « Tu allais lancer une pièce. » Il la remet dans sa poche, vexé. « Dieu sait bien que je n'ai plus de caillou. » Elle dénoue un petit sac, elle le secoue, il en tombe trois. « Et moi, je sais bien que tu comptes mal. »",
    erreurs_frequentes: [
      "Lancer une pièce, une clé ou un bijou quand on manque de cailloux.",
      "Croire qu'un objet précieux vaut mieux qu'une pierre."
    ],
    termes: [
      { ar: "طِين", translit: "tîn", def: "Boue, terre mouillée." },
      { ar: "مَعْدِن", translit: "maʿdin", def: "Gisement, mine ; par extension, le minéral resté dans son gisement." }
    ],
    quiz: [
      { q: "Peut-on jeter une petite boule de terre séchée ?", choix: ["Oui", "Oui, si elle est dure", "Non", "Oui, le dernier jour"], bonne: 2, explication: "« وَلَا طِينٌ » (Khalīl) : cela ne suffit pas (al-Dardīr)." },
      { q: "Pourquoi l'or et le fer ne comptent-ils pas ?", choix: ["Parce que c'est du gaspillage", "Parce qu'il faut de la pierre", "Parce qu'ils sont trop lourds", "Parce qu'ils brillent"], bonne: 1, explication: "« لِاشْتِرَاطِ الْحَجَرِيَّةِ » (al-Dardīr)." },
      { q: "Mise en situation : Octave a déjà lancé sa pièce. Que fait-il ?", choix: ["Il jette un vrai caillou à la place", "Il lance une deuxième pièce", "Il va rechercher la première", "Rien"], bonne: 0, explication: "La pièce ne compte pas : « وَلَا يُجْزِئُ طِينٌ وَلَا مَعْدِنٌ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "134" },
    alertes: [
      "Al-Mawwāq écrit « وَلَا طِينٍ وَلَا مَعْدِنٍ », ʿUlaysh « وَلَا طِينٍ وَمَعْدِنٍ ». Même sens (n° 2399).",
      "Ces textes ne parlent pas du béton ni du goudron. Dans le doute, prends un vrai caillou.",
      "Al-Ḥaṭṭāb ne commente pas ces mots à cet endroit : la fiche s'appuie sur al-Dardīr et al-Mawwāq. La page indiquée est celle où ces mots prendraient place.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 50 (Shamela 21604, page 600) ; témoins : al-Kharashī (91/693–694) ; al-Mawwāq (21611/1228) ; ʿUlaysh (21614/812–813)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-15",
    kitab: "haj", bab: "01", fasl: "13", ordre: 15,
    titre: "Le caillou resté coincé dans la stèle : les savants hésitent",
    titre_ar: "وَفِي إجْزَاءِ مَا وَقَفَ بِالْبِنَاءِ تَرَدُّدٌ",
    objectif: "Savoir si un caillou coincé dans le pilier compte.",
    matn: "وَفِي إجْزَاءِ مَا وَقَفَ بِالْبِنَاءِ تَرَدُّدٌ",
    regle_pratique: "Ton caillou s'est coincé dans une fente du pilier et n'est pas retombé ? Il compte, selon l'avis le mieux fondé. Mais des savants ont hésité : si tu as encore un caillou en main, en lancer un autre te met l'esprit en paix.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Le caillou coincé compte, selon l'avis retenu ; selon l'autre avis, il faut en jeter un autre."
    },
    explication: "Voilà une question que les anciens n'avaient pas posée. Le caillou monte, il tape le pilier, et il reste là-haut, logé dans une fissure, comme un oiseau dans un mur. A-t-il touché la stèle ? Tout dépend de ce qu'on appelle la stèle. Le pilier en fait-il partie ? Alors oui, il y est. Est-ce seulement le sol, à son pied ? Alors non, il est encore en route. Khalīl avait deux maîtres, et ils ne répondaient pas pareil : l'un penchait pour oui, l'autre, à La Mecque, disait non. Il a écrit honnêtement : on hésite. Ceux qui sont venus après ont tranché pour le oui.",
    aqwal: [
      { auteur: "al-Ḥaṭṭāb", avis: "Il semble que cela suffise.", statut: "non_precise" },
      { auteur: "al-Manoūfī, maître de Khalīl (par at-Tawḍīḥ)", avis: "Il penchait pour dire que cela suffit, car le pilier tient à la stèle.", statut: "non_precise" },
      { auteur: "Khalīl de La Mecque, autre maître de Khalīl (par at-Tawḍīḥ)", avis: "Il répondait que cela ne suffit pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : cela suffit, « وَهُوَ الْأَوْجَهُ », c'est l'avis le mieux fondé, puisque la stèle comprend le pilier ; Khalīl aurait pu ne pas parler d'hésitation (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb penche pour dire que cela suffit : « الظَّاهِرُ الْإِجْزَاءُ ».",
    tanbihat: [
      "Un caillou tombé derrière la grande stèle, sur son dos, ne compte pas, sans hésitation (al-ʿAdawī, ʿUlaysh).",
      "Pour éviter la question, vise le pied du pilier (Khalīl, dans son livre sur le pèlerinage)."
    ],
    divergences: [],
    exemple: "« Il est resté ! » Timothée pointe le doigt vers le haut. Tout le monde lève la tête. Dans une fente du mur, à trois mètres, son caillou le nargue. « Il va tomber », dit Prune. Ils attendent. Il ne tombe pas. Un pigeon vient l'examiner, il repart. « Et maintenant ? » Prune hausse les épaules. « Il compte. Enfin, la plupart le disent. » « La plupart ? » Il se mord la lèvre, il fouille son sac, il en trouve un de trop. « Tu sais quoi ? Je le lance. » Cette fois, il vise en bas. Il l'entend tomber parmi les autres. Il respire.",
    erreurs_frequentes: [
      "Viser le haut du pilier pour le plaisir.",
      "Croire que les savants qui hésitent ne savent rien : ici, l'hésitation a été levée."
    ],
    termes: [
      { ar: "تَرَدُّد", translit: "taraddoud", def: "Hésitation, perplexité. Chez Khalīl : hésitation des savants tardifs, sur la transmission des anciens ou faute de texte des anciens." }
    ],
    quiz: [
      { q: "Le caillou reste coincé dans le pilier. Quel est l'avis retenu ?", choix: ["Tout est à refaire", "Il ne compte pas", "Il compte s'il tombe avant la nuit", "Il compte"], bonne: 3, explication: "« فَمَا وَقَفَ مِنْ الْحَصَيَاتِ بِالْبِنَاءِ مُجْزِئٌ » (al-Dardīr)." },
      { q: "Qui hésitait, dans la phrase de Khalīl ?", choix: ["Mālik et Ibn al-Qāsim", "Les compagnons du Prophète", "Ses deux maîtres", "Les pèlerins"], bonne: 2, explication: "« تَرَدُّدٌ » : « بَيْنَ شَيْخَيْ الْمُصَنِّفِ » (al-Dasūqī)." },
      { q: "Mise en situation : Timothée n'a plus un seul caillou, et le dernier est coincé là-haut. Que lui dis-tu ?", choix: ["« Il compte, selon l'avis retenu »", "« Grimpe le chercher »", "« Tu dois une bête »", "« Recommence les sept »"], bonne: 0, explication: "« الظَّاهِرُ الْإِجْزَاءُ » (al-Ḥaṭṭāb) ; « وَهُوَ الْأَوْجَهُ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "134" },
    alertes: [
      "Texte de ʿUlaysh (21614/813) : « لِلشَّيْخَيْنِ الْمُتَقَدِّمِينَ لِعَدَمِ نَصِّ الْمُتَقَدِّمِينَ » (« deux maîtres anciens, faute de texte des anciens ») ; lire « الْمُتَأَخِّرَيْنِ », « deux maîtres tardifs » (al-Kharashī, 91/694) (n° 2431). Le sens s'inverse.",
      "Relancer un caillou pour être tranquille est un conseil de prudence de cette fiche : ces textes ne le demandent pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 50–51 (Shamela 21604, pages 600–601) ; témoins : al-Kharashī et al-ʿAdawī (91/693–694) ; al-Mawwāq (21611/1228) ; ʿUlaysh (21614/813) ; at-Tawḍīḥ (14442/1115)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-16",
    kitab: "haj", bab: "01", fasl: "13", ordre: 16,
    titre: "Il faut suivre l'ordre des trois stèles",
    titre_ar: "وَبِتَرَتُّبِهِنَّ",
    objectif: "Savoir jeter sur les trois stèles dans le bon ordre.",
    matn: "وَبِتَرَتُّبِهِنَّ",
    regle_pratique: "Respecte l'ordre : d'abord la stèle proche de la mosquée de Minā, puis celle du milieu, puis la grande. C'est une condition. Si tu t'es trompé, même sans le vouloir, refais celle que tu avais jetée trop tôt, et celles qui viennent après elle.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Ce qui a été jeté trop tôt ne compte pas. Refait le jour même : rien de plus. Jamais refait : une bête."
    },
    explication: "Un, deux, trois. Pas deux, un, trois. On dirait un escalier : tu ne peux pas poser le pied sur la troisième marche tant que la deuxième n'est pas là. Si tu commences par la grande stèle, tes sept cailloux tombent dans le vide, en quelque sorte. Ils sont bien partis, bien lancés, ils ne comptent pas. Et ne dis pas « je ne savais pas » : ici, l'oubli n'excuse pas. La bonne nouvelle, c'est qu'il ne faut presque jamais tout refaire. Cherche simplement jusqu'où l'ordre était bon. À partir de là, tu reprends. Le jour même, cela ne coûte que des cailloux et un peu de marche.",
    aqwal: [
      { auteur: "Mālik et Ibn al-Qāsim (par al-Mawwāq)", avis: "Celui qui a inversé l'ordre refait celle qu'il a avancée et ce qui vient après elle, seulement.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est une condition, « فَإِنْ نَكَّسَ، أَوْ تَرَكَ الْأُولَى مَثَلًا، أَوْ بَعْضَهَا وَلَوْ سَهْوًا لَمْ يُجْزِهِ », s'il inverse, s'il laisse la première ou une partie, même par oubli, cela ne suffit pas (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Ne rien refaire du tout revient à n'avoir pas jeté : une bête est due (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "Malo sort de l'hôtel, il marche droit devant lui, et la première stèle qu'il rencontre, c'est la grande. Alors il jette. Sept beaux lancers. Puis la suivante. Puis la dernière, tout au bout, près de la mosquée. Il rentre, content. Nadège, qui épluche une orange, lui demande par où il est passé. Il raconte. L'épluchure s'arrête. « Tu l'as fait à l'envers. » « Comment ça, à l'envers ? » Elle aligne trois quartiers sur la serviette et les touche du doigt. « Celle de la mosquée, tu l'as faite : elle est bonne. Il te reste le milieu, puis la grande. » Quatorze cailloux. Il regarde l'heure, il attrape un quartier. « Je le mange en route. »",
    erreurs_frequentes: [
      "Commencer par la grande stèle parce que l'on arrive du côté de La Mecque.",
      "Croire que l'oubli ou l'ignorance rend l'ordre facultatif.",
      "Tout recommencer depuis le début quand la première était bonne."
    ],
    termes: [
      { ar: "تَرْتِيبُ الْجِمَارِ", translit: "tartîb al-jimâr", def: "L'ordre des trois stèles : celle de la mosquée de Minā, celle du milieu, puis la grande." },
      { ar: "جَمْرَةُ الْعَقَبَةِ", translit: "jamratou l-ʿaqaba", def: "La grande stèle de Minā, sur laquelle on jette sept cailloux le matin de la fête." }
    ],
    quiz: [
      { q: "Quel est le bon ordre ?", choix: ["La grande, le milieu, la mosquée", "La mosquée, le milieu, la grande", "Le milieu, la grande, la mosquée", "Comme on veut"], bonne: 1, explication: "« يَبْدَأَ بِاَلَّتِي تَلِي مَسْجِدَ مِنًى، ثُمَّ بِالْوُسْطَى وَيَخْتِمَ بِالْعَقَبَةِ » (al-Dardīr)." },
      { q: "Il s'est trompé d'ordre sans le savoir. Est-ce valable ?", choix: ["Oui, l'oubli excuse", "Oui, contre une prière", "Oui, pour un premier pèlerinage", "Non"], bonne: 3, explication: "« وَلَوْ سَهْوًا لَمْ يُجْزِهِ » (al-Dardīr)." },
      { q: "Mise en situation : Malo a fait la grande, puis le milieu, puis celle de la mosquée. Que doit-il refaire ce soir, avant le coucher ?", choix: ["Rien", "Les trois", "Le milieu, puis la grande", "La mosquée seulement"], bonne: 2, explication: "Seule la première est à sa place : « أَعَادَ الْمُقَدَّمَ وَمَا بَعْدَهُ فَقَطْ » (Mālik et Ibn al-Qāsim, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "134" },
    alertes: [
      "Attention aux noms : al-Kharashī appelle « la plus grande » la stèle proche de la mosquée. Dans nos fiches, « la grande » est toujours celle du côté de La Mecque.",
      "Texte d'al-Mawwāq (21611/1229) : le passage d'al-Kāfī sur l'ordre inversé est brouillé, des mots y sont répétés ou déplacés (n° 2430). Nous ne l'utilisons pas ; la règle de Mālik, juste avant, est claire.",
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr et al-Dasūqī. La page indiquée est celle où ces mots prendraient place.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 51 (Shamela 21604, page 601) ; témoins : al-Kharashī (91/694) ; al-Mawwāq (21611/1228–1229) ; ʿUlaysh (21614/813–814)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-17",
    kitab: "haj", bab: "01", fasl: "13", ordre: 17,
    titre: "Celui qui a oublié une stèle",
    titre_ar: "وَأَعَادَ مَا حَضَرَ بَعْدَ الْمَنْسِيَّةِ وَمَا بَعْدَهَا فِي يَوْمِهَا فَقَطْ",
    objectif: "Savoir réparer l'oubli d'une stèle, un autre jour.",
    matn: "وَأَعَادَ مَا حَضَرَ بَعْدَ الْمَنْسِيَّةِ وَمَا بَعْدَهَا فِي يَوْمِهَا فَقَطْ",
    regle_pratique: "Tu découvres un autre jour que tu avais oublié une stèle ? Jette-la, puis celles qui la suivaient ce jour-là. Si tu avais déjà jeté pour aujourd'hui, recommence aussi, de préférence. Ne refais pas les jours entre les deux. Et tu dois une bête pour le retard.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une bête est due pour le retard. Après le coucher du soleil du treizième jour, on ne peut plus jeter."
    },
    explication: "C'est un peu comme un carnet où il manque une ligne. Tu ne déchires pas tout le carnet. Tu ouvres la bonne page, tu écris la ligne qui manque, et tu recopies ce qui venait dessous. Ensuite, tu reviens à la page du jour. Et les pages du milieu ? Fermées. Elles sont justes, leur heure est passée, laisse-les dormir. Al-Kharashī compare avec la prière : tu as oublié celle de l'aube, tu t'en aperçois le soir ; tu la fais, puis celles dont l'heure n'est pas finie, et tu ne reviens pas sur le ẓuhr ni le ʿasr. C'est le même esprit : on répare, on ne se noie pas.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb)", avis: "S'il se rappelle, avant le coucher du soleil, un caillou oublié la veille à la première stèle : un caillou sur la première, sept et sept sur les deux autres, puis il refait ceux du jour. Il doit une bête pour la veille.", statut: "non_precise" },
      { auteur: "Ibn Hāroūn (par al-Ḥaṭṭāb)", avis: "Refaire ceux du jour est seulement recommandé.", statut: "non_precise" },
      { auteur: "un avis rapporté par Ibn Shās (par al-Ḥaṭṭāb)", avis: "Il ne refait pas ce qu'il a jeté le jour même.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : la stèle oubliée et celles d'après, le même jour, « وُجُوبًا », c'est obligatoire ; celles du jour présent, « نَدْبًا », c'est recommandé ; les jours entre les deux ne sont pas refaits (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb n'a trouvé aucun texte pour celui qui n'a plus le temps que d'une série avant le coucher. Il lui semble que l'on rattrape d'abord la veille ; sauf le dernier jour, où l'on jette d'abord pour le jour même.",
    tanbihat: [
      "Tu t'en souviens avant d'avoir jeté pour aujourd'hui ? Rattrape d'abord, puis jette pour aujourd'hui : là, l'ordre est obligatoire (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "Gontran ouvre son sac le dernier jour, il a fini, il veut jeter le papier. Dedans, un petit paquet noué. Sept cailloux. Sur le papier, son écriture : « 11, première. » Il s'assoit d'un coup sur la valise. « Esther. Le premier jour. La première stèle. » Elle comprend aussitôt. Il est quatre heures, le soleil est encore haut. « Tu fais celle-là. Puis les deux autres, pour ce jour-là. Hier, tu n'y touches pas. » « Et aujourd'hui ? » « Aujourd'hui, tu recommences, c'est mieux. » Il compte sur ses doigts. Quarante-deux cailloux. Il retire sa veste, il la lui tend. « Garde-moi la valise. »",
    erreurs_frequentes: [
      "Ne jeter que la stèle oubliée, sans celles qui la suivaient.",
      "Recommencer tous les jours depuis le début.",
      "Attendre d'être rentré : après le coucher du soleil du treizième jour, il est trop tard."
    ],
    termes: [
      { ar: "تَرْتِيبُ الْجِمَارِ", translit: "tartîb al-jimâr", def: "L'ordre des trois stèles : celle de la mosquée de Minā, celle du milieu, puis la grande." },
      { ar: "قَضَاء", translit: "qadâ'", def: "Rattrapage : faire la prière après la sortie de son temps." }
    ],
    quiz: [
      { q: "Le lendemain, on se rappelle avoir oublié la première stèle. Que jette-t-on pour la veille ?", choix: ["Les trois : elle, puis les deux suivantes", "Elle seule", "La grande seule", "Rien, c'est trop tard"], bonne: 0, explication: "« وَإِعَادَةِ مَا بَعْدَهَا وُجُوبًا أَيْضًا لِوُجُوبِ التَّرْتِيبِ » (al-Dardīr)." },
      { q: "Que fait-on des jours passés entre l'oubli et aujourd'hui ?", choix: ["On les refait tous", "On n'y touche pas", "On en refait la moitié", "On paie pour chacun"], bonne: 1, explication: "« وَلَا يُعِيدُ جَمَرَاتِ الْيَوْمِ الثَّالِثِ » (al-Dardīr)." },
      { q: "Mise en situation : Gontran veut tout laisser et rentrer chez lui. Il est quatre heures, le dernier jour. Que lui dis-tu ?", choix: ["« Rentre, ça n'a pas d'importance »", "« Jette ce soir, après le coucher »", "« Attends demain »", "« Rattrape-toi maintenant, et offre une bête »"], bonne: 3, explication: "Il en est encore temps avant le coucher ; « وَعَلَيْهِ دَمٌ لِلْأَمْسِ » (al-Moudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "134–135" },
    alertes: [
      "Texte de ʿUlaysh (21614/814) : « أَوْ رَمَى فِي رَابِعِهِ » (« ou bien il a jeté le quatrième jour ») ; lire « وَرَمَى », « et il a jeté » (al-Kharashī, 91/694 : « ثُمَّ رَمَى ») (n° 2432). Le sens change.",
      "Texte d'al-Mawwāq (21611/1230) : « وَإِنْ لَمْ يَذْكُرْ إلَّا بَعْدَ يَوْمِهِ » (« après son jour ») ; lire « بَعْدَ رَمْيِ يَوْمَيْنِ », « après deux jours de jet » (al-Ḥaṭṭāb, 569/1244) (n° 2433). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 51 (Shamela 21604, page 601) ; témoins : al-Kharashī (91/694) ; al-Mawwāq (21611/1229–1230) ; ʿUlaysh (21614/814) ; at-Tawḍīḥ (14442/1117)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-18",
    kitab: "haj", bab: "01", fasl: "13", ordre: 18,
    titre: "Ne pas traîner entre deux jets",
    titre_ar: "وَنُدِبَ تَتَابُعُهُ",
    objectif: "Savoir s'il faut jeter ses cailloux sans s'arrêter.",
    matn: "وَنُدِبَ تَتَابُعُهُ",
    regle_pratique: "Jette tes cailloux l'un après l'autre, sans traîner, et passe d'une stèle à la suivante en ne t'arrêtant que pour invoquer Dieu. C'est recommandé. Une pause, un imprévu, un oubli n'annulent rien : tu reprends où tu en étais.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien : les cailloux déjà jetés comptent. Évite pourtant de t'interrompre exprès : pour certains savants, cela annule."
    },
    explication: "Le geste a son rythme. Un caillou, « Allâhou akbar ». Un autre, « Allâhou akbar ». Pas besoin de courir, pas besoin de consulter son téléphone entre le troisième et le quatrième non plus. Mais la vie s'en mêle : quelqu'un te bouscule, un enfant pleure, tes cailloux s'éparpillent. Faut-il tout reprendre ? Non. Compare avec les ablutions, dit Khalīl dans un autre livre, c'est exactement l'inverse : là-bas, il faut enchaîner, et l'ordre est souple ; ici, l'ordre est strict, et l'on peut souffler. Souviens-toi de cela : à Minā, ce qui compte, c'est « lequel d'abord », pas « combien de temps entre deux ».",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb)", avis: "On enchaîne les jets, sans rien attendre entre deux cailloux.", statut: "non_precise" },
      { auteur: "Abū al-Ḥasan aṣ-Ṣaghīr (par al-Ḥaṭṭāb)", avis: "C'est seulement le meilleur : les cas d'oubli, dans al-Moudawwana, le montrent.", statut: "non_precise" },
      { auteur: "Ibn Bashīr (par al-Ḥaṭṭāb)", avis: "Celui qui sait où manque un caillou jette ce caillou seulement, sans refaire toute la stèle.", statut: "mashhur" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "S'interrompre exprès ne suffit pas, de l'accord de tous.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَنُدِبَ تَتَابُعُهُ », enchaîner est recommandé ; al-Dardīr l'explique des stèles entre elles, puis juge plus juste de l'entendre des cailloux entre eux. Al-Bājī, Ibn Bashīr et Ibn Rāshid donnent cet avis comme le plus répandu (al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb expose deux voies sans trancher en son nom : recommandé en tout cas (l'avis le plus répandu), ou condition pour celui qui n'a pas oublié.",
    tanbihat: [
      "Jeter un caillou sur chaque stèle, et faire sept fois le tour, laisse la première complète et un seul caillou valable sur la deuxième : il en reste six, puis sept (Ibn al-Mawwāz, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Enchaîner est recommandé (Ibn Bashīr, Abū al-Ḥasan, Khalīl) ; pour Sanad, Ibn Hāroūn et Ibn ʿAbd as-Salām, c'est une condition quand on n'a pas oublié (al-Ḥaṭṭāb, al-Dasūqī)."
    ],
    exemple: "Quatre. Cinq. Et là, un coup d'épaule, et le sac de Kléber se renverse. Les cailloux roulent partout, sous les pieds, sous les robes. Il se retrouve à quatre pattes. « Laisse-les ! » crie Imane. « Ils sont propres ! » « On va te marcher dessus ! » Elle le tire par la ceinture, elle l'emmène à l'écart, elle vérifie qu'il a ses dix doigts. Ils boivent. Il tremble un peu. Dix minutes passent. « Il faut que je recommence tout ? » Elle lui donne deux cailloux à elle. « Tu en étais à cinq. » « Oui. » « Alors six, et sept. » Il se relève, il inspire. « Allâhou akbar. »",
    erreurs_frequentes: [
      "Recommencer les sept cailloux parce que l'on a été interrompu.",
      "S'arrêter exprès au milieu pour téléphoner ou se filmer."
    ],
    termes: [
      { ar: "تَتَابُعُ الرَّمْيِ", translit: "tatâbouʿ ar-ramy", def: "Enchaîner les jets de cailloux, sans pause inutile." },
      { ar: "تَرْتِيبُ الْجِمَارِ", translit: "tartîb al-jimâr", def: "L'ordre des trois stèles : celle de la mosquée de Minā, celle du milieu, puis la grande." }
    ],
    quiz: [
      { q: "Enchaîner les cailloux sans pause est :", choix: ["Interdit", "Obligatoire, sinon tout est nul", "Recommandé", "Sans intérêt"], bonne: 2, explication: "« وَنُدِبَ تَتَابُعُهُ » (Khalīl)." },
      { q: "À Minā, qu'est-ce qui est strict ?", choix: ["L'ordre des stèles", "La vitesse", "Le silence", "La couleur des cailloux"], bonne: 0, explication: "« لِأَنَّ التَّرْتِيبَ هُنَا وَاجِبٌ وَالْفَوْرَ لَيْسَ بِوَاجِبٍ » (at-Tawḍīḥ, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Kléber a jeté cinq cailloux, puis a dû s'arrêter dix minutes. Combien en jette-t-il encore sur cette stèle ?", choix: ["Sept", "Deux", "Cinq", "Aucun"], bonne: 1, explication: "Les cinq premiers comptent : « اعْتَدَّ بِالْخَمْسِ الْأُوَلِ » (Khalīl)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "134–136" },
    alertes: [
      "Texte d'al-Ḥaṭṭāb (569/1244) : « إلَّا أَنَّهُ مِنْ شُرُوطِ صِحَّةِ الرَّمْيِ » (« sauf que c'est une condition ») ; lire « لَا أَنَّهُ », « et non une condition », comme l'exigent la suite de la phrase et le résumé d'al-Ḥaṭṭāb (569/1245) (n° 2434). Le sens s'inverse.",
      "Texte d'al-Ḥaṭṭāb (569/1245) : « وَاجِبٌ مُطْلَقًا مَعَ الذِّكْرِ » ; lire « مُطْلَقًا أَوْ مَعَ الذِّكْرِ », « dans tous les cas, ou seulement quand on n'a pas oublié » (569/1243) (n° 2435). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 51 (Shamela 21604, page 601) ; témoins : al-Kharashī et al-ʿAdawī (91/694) ; al-Mawwāq (21611/1229) ; ʿUlaysh (21614/814–815)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-19",
    kitab: "haj", bab: "01", fasl: "13", ordre: 19,
    titre: "Celui qui n'a jeté que cinq cailloux à chaque stèle",
    titre_ar: "فَإِنْ رَمَى بِخَمْسٍ خَمْسٍ اعْتَدَّ بِالْخَمْسِ الْأُوَلِ",
    objectif: "Savoir corriger un compte trop court sur les trois stèles.",
    matn: "فَإِنْ رَمَى بِخَمْسٍ خَمْسٍ اعْتَدَّ بِالْخَمْسِ الْأُوَلِ",
    regle_pratique: "Tu n'as jeté que cinq cailloux sur chaque stèle ? Seuls les cinq de la première comptent. Ajoutes-y deux, puis jette sept cailloux sur la deuxième et sept sur la grande. Le jour même, tu ne dois rien d'autre ; plus tard, tu dois aussi une bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Complété le jour même : rien de plus. Complété après le coucher du soleil : une bête."
    },
    explication: "On croirait un problème d'école. Cinq, cinq et cinq : il en manque deux partout, donc six à jeter ? Eh non ! Réfléchis avec l'escalier. La première stèle n'était pas finie quand tu es passé à la deuxième. Donc la deuxième est venue trop tôt. Et la troisième aussi. Ces dix cailloux-là s'effacent. Mais les cinq premiers, eux, étaient à leur place, et rien ne les abîme : tu les gardes. Deux plus sept plus sept, seize. Tu tiens là toute la leçon des deux fiches d'avant, en un seul exemple : l'ordre est obligatoire, voilà pourquoi tu perds dix cailloux ; enchaîner est seulement recommandé, voilà pourquoi tu en sauves cinq.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb)", avis: "Il s'en souvient le jour même : deux cailloux sur la première, sept sur celle du milieu, sept sur la grande, et aucune bête. Le lendemain, il fait de même, et offre une bête, selon l'un des deux avis de Mālik.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il garde les cinq premiers, « وَكَمَّلَهَا بِحَصَاتَيْنِ وَرَمَى الثَّانِيَةَ وَالثَّالِثَةَ بِسَبْعٍ سَبْعٍ », il les complète par deux cailloux et en jette sept sur chacune des deux autres, sans bête s'il s'en souvient le jour même (al-Dardīr) ; après le coucher, une bête (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Que ce soit exprès ou par oubli, le compte est le même (al-Dasūqī)."
    ],
    divergences: [
      "Pour ceux qui font de l'enchaînement une condition, même les cinq premiers sont perdus (al-Dasūqī, ʿUlaysh)."
    ],
    exemple: "« Cinq, comme les cinq prières », explique Raoul, très fier de sa logique. Léopoldine pose sa fourchette. « Cinq cailloux ? Par stèle ? » « Bien sûr. » Autour de la table, on arrête de mâcher. Elle prend le sel, le poivre et la moutarde, elle les met en file. « Là, sur la première, il t'en manque deux. Tu y vas, tu les jettes. » Il hoche la tête. « Et deux au poivre, et deux à la moutarde. » « Non. Sept au poivre. Sept à la moutarde. » « Mais j'en avais déjà mis cinq ! » « Trop tôt. » Il contemple la moutarde avec rancune. Dehors, il fait encore jour. Il prend ses chaussures.",
    erreurs_frequentes: [
      "Ajouter deux cailloux à chaque stèle, et se croire quitte.",
      "Tout refaire, vingt et un cailloux, alors que cinq sont déjà bons."
    ],
    termes: [
      { ar: "تَرْتِيبُ الْجِمَارِ", translit: "tartîb al-jimâr", def: "L'ordre des trois stèles : celle de la mosquée de Minā, celle du milieu, puis la grande." },
      { ar: "تَتَابُعُ الرَّمْيِ", translit: "tatâbouʿ ar-ramy", def: "Enchaîner les jets de cailloux, sans pause inutile." }
    ],
    quiz: [
      { q: "Cinq cailloux sur chaque stèle : combien restent valables ?", choix: ["Quinze", "Dix", "Aucun", "Cinq"], bonne: 3, explication: "« اعْتَدَّ بِالْخَمْسِ الْأُوَلِ » (Khalīl)." },
      { q: "Pourquoi les dix autres sont-ils perdus ?", choix: ["Ils étaient trop petits", "Il faisait nuit", "La première stèle n'était pas finie", "Il a mal visé"], bonne: 2, explication: "« لِأَنَّ الثَّانِيَةَ وَالثَّالِثَةَ وَقَعَتَا قَبْلَ إكْمَالِ الْأُولَى » (al-Dardīr)." },
      { q: "Mise en situation : Raoul repart avant le coucher du soleil. Combien de cailloux emporte-t-il ?", choix: ["Six", "Seize", "Vingt et un", "Deux"], bonne: 1, explication: "Deux, puis sept, puis sept : « رَمَى الْأُولَى بِحَصَاتَيْنِ ثُمَّ الْوُسْطَى بِسَبْعٍ ثُمَّ الْعَقَبَةَ بِسَبْعٍ » (al-Moudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "135" },
    alertes: [
      "Al-Ḥaṭṭāb ne reprend pas ces mots de Khalīl à part, mais il cite le cas d'al-Moudawwana dans son commentaire de l'enchaînement (p. 135).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 51 (Shamela 21604, page 601) ; témoins : al-Kharashī et al-ʿAdawī (91/694) ; al-Mawwāq (21611/1229–1230) ; ʿUlaysh (21614/814–815)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-20",
    kitab: "haj", bab: "01", fasl: "13", ordre: 20,
    titre: "Celui à qui il manque un caillou, sans savoir où",
    titre_ar: "وَإِنْ لَمْ يَدْرِ مَوْضِعَ حَصَاةٍ اعْتَدَّ بِسِتٍّ مِنْ الْأُولَى",
    objectif: "Savoir que faire quand il manque un caillou, sans savoir où.",
    matn: "وَإِنْ لَمْ يَدْرِ مَوْضِعَ حَصَاةٍ اعْتَدَّ بِسِتٍّ مِنْ الْأُولَى",
    regle_pratique: "Il te manque un caillou, et tu ne sais pas à quelle stèle ? Fais comme s'il manquait à la première : jettes-y un caillou, puis sept sur celle du milieu et sept sur la grande. Fait le jour même, cela ne coûte rien d'autre.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Un caillou manque peut-être. Réparé le jour même : rien de plus ; un autre jour : une bête."
    },
    explication: "Tu glisses la main dans ta poche, et tu sens quelque chose de dur. Un caillou. Il ne devrait pas être là. Lequel est-ce ? Le septième de la première ? Le quatrième de la grande ? Tu as beau fermer les yeux et refaire le chemin, rien. On ne te demande pas de deviner. On te demande de prendre le cas le plus gênant : il manquait à la première. Tu la complètes, et tu refais les deux autres, puisqu'elles sont peut-être venues trop tôt. Quinze cailloux, et plus aucun doute, quel que soit l'endroit. C'est le prix de la tranquillité. Il n'est pas très élevé.",
    aqwal: [
      { auteur: "Mālik, premier avis (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "Un caillou sur la première, puis sept et sept sur les deux autres. C'est l'avis que prend Ibn al-Qāsim.", statut: "mashhur" },
      { auteur: "Mālik, second avis (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "Sept cailloux sur chacune des trois.", statut: "non_precise" },
      { auteur: "Livre d'al-Abharī (par al-Ḥaṭṭāb)", avis: "Celui à qui il reste un caillou en main le jette sur la première, puis sept et sept. D'autres disent qu'il recommence tout ; le premier avis nous plaît davantage.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « اعْتَدَّ بِسِتٍّ مِنْ الْأُولَى », il compte six cailloux sur la première, qu'il soit sûr de l'oubli ou qu'il en doute (al-Dardīr), puis il la complète et jette sept et sept (al-Dasūqī). Al-Bājī dit que c'est l'avis le plus répandu (ʿUlaysh).",
    tarjih_hattab: null,
    tanbihat: [
      "Sûr d'avoir fini la première ? Un caillou sur la deuxième, puis sept sur la grande (al-Dardīr, al-Dasūqī). Sûr des deux premières ? Un caillou sur la grande suffit (ʿUlaysh).",
      "Deux cailloux manquants ? Il en compte cinq sur la première, et ainsi de suite (al-Dasūqī).",
      "Il ne sait même plus de quel jour il s'agit ? Il fait cette réparation pour chacun des deux jours, avec une bête (al-Dasūqī)."
    ],
    divergences: [
      "Mālik est revenu de ce premier avis (al-Mawwāq, ʿUlaysh) ; l'école a pourtant gardé le premier, celui de Khalīl et d'Ibn al-Qāsim."
    ],
    exemple: "Cyprien vide ses poches sur le lit : un mouchoir, un ticket, un bonbon, un caillou. Il fixe le caillou. Le caillou le fixe. « Jonas ? » « Mmh. » « Tu en avais pris combien pour moi ? » « Vingt et un. Je les ai comptés deux fois. » Silence. Jonas se redresse sur un coude. « Oh non. » « Je ne sais pas laquelle. » Ils refont tout, à voix basse, la dame au parapluie, le petit garçon, le moment où il a éternué. « C'est là ! Non. Peut-être. » Jonas se lève, il cherche ses sandales sous le lit. « Un, sept et sept. Viens. Je t'accompagne, et cette fois, on compte tout haut. »",
    erreurs_frequentes: [
      "Jeter le caillou restant au hasard et se dire que c'est fait.",
      "Se torturer pour deviner, au lieu de suivre la règle.",
      "Compter dans sa tête quand on est fatigué : à voix haute, on se trompe moins."
    ],
    termes: [
      { ar: "شَكّ", translit: "chakk", def: "Doute : les deux possibilités se valent." },
      { ar: "تَرْتِيبُ الْجِمَارِ", translit: "tartîb al-jimâr", def: "L'ordre des trois stèles : celle de la mosquée de Minā, celle du milieu, puis la grande." }
    ],
    quiz: [
      { q: "Il manque un caillou, on ne sait où. À quelle stèle le compte-t-on ?", choix: ["À la première", "À celle du milieu", "À la grande", "À aucune"], bonne: 0, explication: "« اعْتَدَّ بِسِتٍّ مِنْ الْأُولَى » (Khalīl)." },
      { q: "Et si l'on est sûr d'avoir bien fini la première ?", choix: ["On la refait quand même", "On ne fait rien", "On recommence les trois", "On fait comme s'il manquait à la deuxième"], bonne: 3, explication: "« اعْتَدَّ بِسِتٍّ مِنْ الثَّانِيَةِ » (al-Dardīr)." },
      { q: "Mise en situation : Cyprien trouve un caillou dans sa poche, l'après-midi même, sans savoir d'où il vient. Combien en jette-t-il en tout ?", choix: ["Un", "Vingt et un", "Quinze", "Sept"], bonne: 2, explication: "Un, puis sept, puis sept : « فَيُكَمِّلُهَا بِحَصَاةٍ، ثُمَّ يَرْمِي الثَّانِيَةَ وَالثَّالِثَةَ بِسَبْعٍ سَبْعٍ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "135" },
    alertes: [
      "Al-Ḥaṭṭāb ne reprend pas ces mots de Khalīl à part, mais il cite le cas d'al-Moudawwana dans son commentaire de l'enchaînement (p. 135).",
      "Ces textes ne parlent pas ici de celui qui doute sans cesse, à chaque prière et à chaque compte. Si c'est ton cas, demande à un savant.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 51–52 (Shamela 21604, pages 601–602) ; témoins : al-Kharashī (91/694) ; al-Mawwāq (21611/1230) ; ʿUlaysh (21614/815)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-397 */
]);
