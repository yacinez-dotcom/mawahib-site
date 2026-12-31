/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 11 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p10.js — haj-01-12 (le jour de la fête), à partir de la fiche 17.
   v1.0 : unité 394 — haj-01-12-17 à -24 (Mawāhib, t. 3, p. 130–131 ; al-Dardīr / al-Dasūqī, t. 2, p. 47–48)
          (2026-12-31) ; n° 2424 ; témoins : al-Kharashī et al-ʿAdawī (91/689–691), al-Mawwāq (21611/1222–1224),
          ʿUlaysh (21614/804–806), at-Tawḍīḥ (14442/1110–1111). */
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
  }
  /* FIN-UNITE-394 */
]);
