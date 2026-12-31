/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 6 — v1.3
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p5.js — haj-01-05 (l'intention, et les trois façons de faire le pèlerinage), à partir de la fiche 22.
   v1.0 : unité 372 — haj-01-05-22 à -29 (Mawāhib, t. 3, p. 57–59 ; al-Dardīr / al-Dasūqī, t. 2, p. 29–30)
          (2026-12-31) ; n° 2235 à 2244 ; témoins : al-Kharashī et al-ʿAdawī (91/665–666), al-Mawwāq (21611/1154–1158),
          ʿUlaysh (21614/761–763), at-Tawḍīḥ (14442/1038, 1041–1044).
   v1.1 : unité 373 — haj-01-05-30 à -32, et la synthèse haj-01-05-syn (Mawāhib, t. 3, p. 59–64 ; al-Dardīr / al-Dasūqī,
          t. 2, p. 30) (2026-12-31) ; n° 2245 à 2253 ; témoins : al-Kharashī et al-ʿAdawī (91/666–667), al-Mawwāq
          (21611/1158–1160), ʿUlaysh (21614/763–764), at-Tawḍīḥ (14442/1043, 1045–1047). Fin de la partie haj-01-05.
   v1.2 : unité 374 — haj-01-06-01 à -07 (Mawāhib, t. 3, p. 64–75 ; al-Dardīr / al-Dasūqī, t. 2, p. 30–32)
          (2026-12-31) ; n° 2254 à 2265 ; témoins : al-Kharashī et al-ʿAdawī (91/667–669), al-Mawwāq (21611/1160–1166),
          ʿUlaysh (21614/764–767), at-Tawḍīḥ (14442/1060–1061, 1067–1068).
   v1.3 : unité 375 — haj-01-06-08 à -15 (Mawāhib, t. 3, p. 75–79 ; al-Dardīr / al-Dasūqī, t. 2, p. 31–33)
          (2026-12-31) ; n° 2266 à 2279 ; témoins : al-Kharashī et al-ʿAdawī (91/669–670), al-Mawwāq (21611/1163, 1166–1170),
          ʿUlaysh (21614/767–769), at-Tawḍīḥ (14442/1065–1066, 1069–1071). */
App.data.ajouterFiches([
  /* Unité 372 — haj-01-05-22 à -29 : qui est compté comme habitant de La Mecque, les autres conditions de la bête */
  {
    id: "haj-01-05-22",
    kitab: "haj", bab: "01", fasl: "05", ordre: 22,
    titre: "L'habitant de La Mecque parti pour une affaire reste un habitant",
    titre_ar: "أَوْ خَرَجَ لِحَاجَةٍ",
    objectif: "Savoir si l'habitant de La Mecque qui s'absente reste dispensé de la bête.",
    matn: "أَوْ خَرَجَ لِحَاجَةٍ",
    regle_pratique: "Tu habites La Mecque pour de bon, et tu es parti pour ton travail ou une affaire, avec l'intention de revenir ? Tu es toujours de La Mecque, même après une longue absence. Si tu reviens par une ʿoumra puis fais le pèlerinage, tu ne dois pas de bête.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Pas de bête à offrir. On n'est plus dispensé si l'on a renoncé à habiter La Mecque : voir la fiche 23."
    },
    explication: "Où est-on chez soi ? Là où l'on compte revenir. Un marin passe onze mois sur douze en mer ; demandez-lui où il habite, il ne répondra pas « en mer ». C'est la même chose ici. Tu pars vendre des tissus, soigner un parent, garder une frontière. Les mois passent, les années peut-être. Mais ta maison t'attend, et tu le sais. Tu n'as pas cessé d'être de La Mecque. Cela vaut aussi pour celui qui n'y est pas né : il s'y est installé, il y a laissé les siens, ou même il y vivait seul. Ce n'est pas l'acte de naissance qui compte.",
    aqwal: [
      { auteur: "Mālik (al-ʿOutbiyya et al-Mawwāziyya, par at-Tawḍīḥ)", avis: "Celui qui a laissé sa famille à La Mecque et part pour une expédition ou un commerce ne doit rien à son retour, comme les gens de La Mecque.", statut: "non_precise" },
      { auteur: "Mouḥammad ibn al-Mawwāz (par at-Tawḍīḥ)", avis: "À condition de s'y être installé avant de commencer sa ʿoumra. Même règle s'il y vivait sans famille.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd al-Barr (par Ibn ʿArafa, cité par al-Ḥaṭṭāb)", avis: "On n'est de La Mecque qu'après y avoir habité un an. Ibn ʿArafa : cet avis pose problème.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est parti « وَنِيَّتُهُ الرُّجُوعُ فَلَا دَمَ عَلَيْهِ », avec l'intention de revenir, donc il ne doit pas de bête (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Que l'absence soit longue ou courte ne change rien (al-Kharashī)."
    ],
    divergences: [],
    exemple: "Eugène vend des lampes. Cela fait trois ans qu'il les vend loin de La Mecque, de ville en ville, avec une valise pleine d'ampoules. Quand il revient, en chawwâl, il commence par une ʿoumra. Au retour des trajets, son voisin l'attrape par l'épaule. « Tu fais le pèlerinage, cette année ? Prépare une bête, alors ! » « Pourquoi ? J'habite ici. » « Trois ans qu'on ne t'a pas vu ! » Eugène sort de sa poche une clé, usée, brillante. Il l'enfonce dans la serrure. Elle tourne du premier coup. « Tu vois, dit-il. Elle, elle se souvient. »",
    erreurs_frequentes: [
      "Croire qu'une longue absence fait perdre sa place d'habitant.",
      "Croire qu'il faut être né à La Mecque pour être dispensé."
    ],
    termes: [
      { ar: "حَاضِرُو الْمَسْجِدِ الْحَرَامِ", translit: "hâdirou l-masjidi l-harâm", def: "Ceux qui vivent à La Mecque pour de bon, ou tout près : ils ne doivent pas la bête du qirân ni celle du tamattouʿ." },
      { ar: "وَطَن", translit: "watan", def: "Résidence définitive : le lieu qu'on habite avec l'intention de ne pas le quitter." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." }
    ],
    quiz: [
      { q: "Un habitant de La Mecque part travailler deux ans, avec l'intention de revenir. Qu'est-il, à son retour ?", choix: ["Un visiteur venu de loin", "Un habitant de La Mecque", "Un voyageur", "On ne peut pas savoir"], bonne: 1, explication: "« فَإِنَّهُ مِنْ الْحَاضِرِينَ، وَإِنْ خَرَجَ لِحَاجَةٍ » (al-Ḥaṭṭāb)." },
      { q: "Qu'est-ce qui pourrait changer cela ?", choix: ["Être parti plus d'un an", "Avoir gagné de l'argent", "Avoir voyagé seul", "Avoir renoncé à habiter La Mecque"], bonne: 3, explication: "« إذَا لَمْ يَرْفُضْ سُكْنَاهَا » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Eugène revient à La Mecque par une ʿoumra en chawwâl, puis fait le pèlerinage. Que doit-il ?", choix: ["Rien", "Une bête", "Deux bêtes", "Une compensation"], bonne: 0, explication: "« لَا يَكُونُ مُتَمَتِّعًا، وَلَا دَمَ عَلَيْهِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "57" },
    alertes: [
      "Texte de Mawāhib (569/1166) : « وَلَوْ طَلَب إقَامَتَهُ بِغَيْرِهَا » (« même s'il a cherché à rester ailleurs ») ; lire « وَلَوْ طَالَتْ إقَامَتُهُ », « même s'il est resté longtemps ailleurs » (al-Kharashī, 91/665) (n° 2235). Le sens change.",
      "Texte de Mawāhib (569/1166) : « تَرَكَ آفَاقِيٌّ أَهْلَهُ بِمَكَّةَ أَوْ خَرَجَ لِغَزْوٍ » (« ou il est parti ») ; lire « وَخَرَجَ », « et il est parti », comme dans la phrase de Mālik citée juste avant (n° 2236). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29 (Shamela 21604, page 579) ; témoins : al-Kharashī et al-ʿAdawī (91/665) ; al-Mawwāq (21611/1155–1156) ; ʿUlaysh (21614/762) ; at-Tawḍīḥ (14442/1041–1042)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-23",
    kitab: "haj", bab: "01", fasl: "05", ordre: 23,
    titre: "Mais pas s'il s'est installé ailleurs",
    titre_ar: "لَا انْقَطَعَ بِغَيْرِهَا",
    objectif: "Savoir quand un habitant de La Mecque cesse de l'être.",
    matn: "لَا انْقَطَعَ بِغَيْرِهَا",
    regle_pratique: "Tu habitais La Mecque, mais tu l'as quittée pour t'installer ailleurs, sans idée de revenir y vivre ? Tu es maintenant comme tous ceux qui viennent de loin. Si tu réunis la ʿoumra et le pèlerinage, ou fais l'une puis l'autre, tu dois une bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La bête reste due, comme pour tout visiteur."
    },
    explication: "C'est l'autre moitié de la fiche 22, et tout tient dans une phrase que l'on se dit à soi-même : « je reviendrai », ou « je ne reviendrai pas ». Être né à La Mecque est un honneur, mais ce n'est pas une dispense à vie. Tu as rendu les clés, déménagé les meubles, inscrit les enfants dans une autre ville. Quand tu reviens, tu fais un voyage. Et tu profites, comme les autres, de faire deux choses en un seul voyage. La règle est donc la même que pour eux. Rien d'humiliant là-dedans : elle regarde ta vie d'aujourd'hui, pas ton arbre généalogique.",
    aqwal: [
      { auteur: "al-Ḥaṭṭāb", avis: "Celui qui s'est installé ailleurs et a renoncé à habiter La Mecque n'est plus compté parmi ses habitants.", statut: "non_precise" },
      { auteur: "Ibn al-Ḥājib (par at-Tawḍīḥ)", avis: "Les gens de La Mecque partis s'installer ailleurs sont comme ceux de l'extérieur.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est parti « رَافِضًا سُكْنَاهَا », en renonçant à y habiter ; il doit donc la bête (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La différence avec la fiche 22 tient à une seule chose : l'intention de revenir (al-Kharashī)."
    ],
    divergences: [],
    exemple: "Lucette montre une fenêtre, au troisième étage, avec un pot de basilic. « C'est là que je suis née. » Ses petits-enfants lèvent le nez. « Alors toi, mamie, tu n'as pas besoin d'offrir une bête ? Papa a dit que les gens d'ici n'en offrent pas ! » Lucette regarde le basilic. Ce n'est pas le sien. « Les gens d'ici, oui. » « Mais tu es d'ici ! » « J'étais d'ici. Maintenant je suis de Nantes. » Elle reste encore un moment sous la fenêtre. « J'offrirai une bête, dit-elle. Et ça ne m'empêchera pas de regarder. »",
    erreurs_frequentes: [
      "Se croire dispensé parce que l'on est né à La Mecque.",
      "Croire que garder un cousin ou un ami sur place suffit."
    ],
    termes: [
      { ar: "رَفْضُ السُّكْنَى", translit: "rafdou s-souknâ", def: "Le renoncement à habiter une ville ; il est sans effet si l'on y a une épouse." },
      { ar: "حَاضِرُو الْمَسْجِدِ الْحَرَامِ", translit: "hâdirou l-masjidi l-harâm", def: "Ceux qui vivent à La Mecque pour de bon, ou tout près : ils ne doivent pas la bête du qirân ni celle du tamattouʿ." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Quelqu'un est né à La Mecque et vit ailleurs, pour toujours. Il fait la ʿoumra, puis le pèlerinage. Que doit-il ?", choix: ["Rien, il y est né", "Une demi-bête", "Une bête", "Une aumône"], bonne: 2, explication: "« فَيَلْزَمُهُ دَمُ الْمُتْعَةِ وَالْقِرَانِ » (al-Kharashī)." },
      { q: "Qu'est-ce qui sépare ce cas de celui de la fiche 22 ?", choix: ["La distance", "L'intention de revenir y habiter", "L'âge", "Le nombre d'enfants"], bonne: 1, explication: "« أَمَّا إنَّ لَمْ يَرْفُضْ سُكْنَاهَا فَهُوَ، قَوْلُهُ: أَوْ خَرَجَ لِحَاجَةٍ » (al-Kharashī)." },
      { q: "Mise en situation : le frère de Lucette vit à Lyon, mais il a gardé sa maison à La Mecque et compte y revenir pour toujours. Il fait la ʿoumra, puis le pèlerinage. Que doit-il ?", choix: ["Une bête", "Deux bêtes", "Cela dépend de son âge", "Rien : il est parti sans renoncer à y habiter"], bonne: 3, explication: "« وَأَمَّا إنْ لَمْ يَرْفُضْ سُكْنَاهَا » (al-Dasūqī). Voir la fiche 22." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "57" },
    alertes: [
      "Le « ص » de Mawāhib et d'al-Mawwāq ajoute « إنْ » : « لَا إنْ انْقَطَعَ بِغَيْرِهَا ». Même sens que notre texte.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29 (Shamela 21604, page 579) ; témoins : al-Kharashī et al-ʿAdawī (91/666) ; al-Mawwāq (21611/1155–1156) ; ʿUlaysh (21614/762) ; at-Tawḍīḥ (14442/1042)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-24",
    kitab: "haj", bab: "01", fasl: "05", ordre: 24,
    titre: "Ni celui qui arrive avec l'intention de s'installer",
    titre_ar: "أَوْ قَدِمَ بِهَا يَنْوِي الْإِقَامَةَ",
    objectif: "Savoir si l'on est dispensé quand on arrive à La Mecque pour s'y installer.",
    matn: "أَوْ قَدِمَ بِهَا يَنْوِي الْإِقَامَةَ",
    regle_pratique: "Tu arrives à La Mecque par une ʿoumra, dans les mois du pèlerinage, avec l'intention d'y vivre pour toujours ? Pour cette année, tu n'es pas encore de La Mecque. Si tu fais le pèlerinage, tu dois une bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La bête reste due cette année-là. Les années suivantes, tant que l'on habite La Mecque, on n'en doit plus."
    },
    explication: "Tu as tout vendu. Les cartons sont dans la soute, ton cœur est déjà là-bas. Et l'on te dit : « Pas encore. » C'est un peu dur, mais écoute la raison de Mālik, elle est très humaine. Il dit : peut-être qu'il changera d'avis. Vouloir habiter quelque part et y habiter, ce sont deux choses. On regarde donc où tu en étais au moment précis où tu as commencé ta ʿoumra : tu n'habitais pas encore La Mecque, tu y arrivais. L'an prochain, si tu es toujours là, personne ne te demandera rien. Les murs auront appris ton nom.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "Il doit une bête, il n'est pas comme les gens de La Mecque : il veut seulement y habiter, et il peut changer d'avis.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par at-Tawḍīḥ)", avis: "Le plus juste est qu'il ne doit rien : on tient compte de son intention.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd al-Barr (par al-Mawwāq)", avis: "Il doit une bête cette année-là, puis plus rien tant qu'il habite La Mecque.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il arrive par une ʿoumra « يَنْوِي الْإِقَامَةَ », avec l'intention de s'installer ; « فَعَلَيْهِ الدَّمُ إنْ تَمَتَّعَ، أَوْ قَرَنَ », il doit la bête (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui s'est installé à La Mecque avant les mois du pèlerinage, puis fait une ʿoumra dans ces mois et le pèlerinage, ne doit rien : il était déjà chez lui (al-Moudawwana, par al-Mawwāq)."
    ],
    divergences: [
      "Al-Ḥaṭṭāb lit ici un cas nouveau : toute personne qui arrive pour s'installer. Al-Dardīr et ʿUlaysh relient cette phrase à la précédente : celui qui avait quitté La Mecque et y revient. La règle est la même dans les deux cas."
    ],
    exemple: "Roger pose sa dernière valise dans l'entrée. L'appartement est vide, il y a encore l'étiquette sur la poignée de la porte. « Voilà, dit-il. On est de La Mecque. » Paulette ouvre une fenêtre. En bas, un enfant crie, quelqu'un klaxonne. « Depuis dix minutes », dit-elle. « Et alors ? On ne repart plus ! » « On verra ça l'année prochaine. » « Pour la bête, on est dispensés, non ? » Paulette cherche l'interrupteur. Elle tâtonne, elle se trompe de mur. « Quand je trouverai la lumière du premier coup, dit-elle, on en reparlera. »",
    erreurs_frequentes: [
      "Croire que l'intention de s'installer suffit pour être compté comme habitant.",
      "Croire que l'on devra une bête chaque année, même une fois installé."
    ],
    termes: [
      { ar: "حَاضِرُو الْمَسْجِدِ الْحَرَامِ", translit: "hâdirou l-masjidi l-harâm", def: "Ceux qui vivent à La Mecque pour de bon, ou tout près : ils ne doivent pas la bête du qirân ni celle du tamattouʿ." },
      { ar: "وَطَن", translit: "watan", def: "Résidence définitive : le lieu qu'on habite avec l'intention de ne pas le quitter." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." }
    ],
    quiz: [
      { q: "Pourquoi Mālik demande-t-il une bête à celui qui arrive pour s'installer ?", choix: ["Parce qu'il peut encore changer d'avis", "Parce qu'il est riche", "Parce qu'il a voyagé longtemps", "Parce que sa ʿoumra est nulle"], bonne: 0, explication: "« لِأَنَّهُ إنَّمَا يُرِيدُ السُّكْنَى، وَقَدْ يَبْدُو لَهُ » (al-Moudawwana, par al-Ḥaṭṭāb)." },
      { q: "Quel moment regarde-t-on, pour savoir si l'on est de La Mecque ?", choix: ["Le jour de la naissance", "Le jour de ʿArafa", "Le moment où l'on commence sa ʿoumra", "La fin du pèlerinage"], bonne: 2, explication: "« لِأَنَّ إقَامَتَهُ بِالْفِعْلِ مَعْدُومَةٌ وَقْتَ الْعُمْرَةِ » (al-Kharashī)." },
      { q: "Mise en situation : trois ans plus tard, Roger et Paulette habitent toujours La Mecque. Ils font une ʿoumra en chawwâl, puis le pèlerinage. Que doivent-ils ?", choix: ["Une bête chacun", "Rien", "Une bête pour deux", "Trois bêtes"], bonne: 1, explication: "« ثُمَّ لَا دَمَ عَلَيْهِ بَعْدَمَا دَامَ سَاكِنًا بِمَكَّةَ » (Ibn ʿAbd al-Barr, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "57" },
    alertes: [
      "Texte d'al-Mawwāq (21611/1155) : « بَعْدَ أَنْ وَطِئَهَا » (« après y avoir posé le pied ») ; lire sans doute « اسْتَوْطَنَهَا », « après s'y être installé », d'après le début de la phrase (n° 2237). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29 (Shamela 21604, page 579) ; témoins : al-Kharashī et al-ʿAdawī (91/665–666) ; al-Mawwāq (21611/1155–1156) ; ʿUlaysh (21614/761–762) ; at-Tawḍīḥ (14442/1041)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-25",
    kitab: "haj", bab: "01", fasl: "05", ordre: 25,
    titre: "Il a une famille à La Mecque et une autre ailleurs : sacrifier est recommandé. Deux lectures",
    titre_ar: "وَنُدِبَ لِذِي أَهْلَيْنِ وَهَلْ إلَّا أَنْ يُقِيمَ بِأَحَدِهِمَا أَكْثَرَ فَيُعْتَبَرُ تَأْوِيلَانِ",
    objectif: "Savoir que faire quand on a deux foyers, dont un à La Mecque.",
    matn: "وَنُدِبَ لِذِي أَهْلَيْنِ وَهَلْ إلَّا أَنْ يُقِيمَ بِأَحَدِهِمَا أَكْثَرَ فَيُعْتَبَرُ تَأْوِيلَانِ",
    regle_pratique: "Tu as une famille à La Mecque et une autre ailleurs, et tu vis tantôt ici, tantôt là ? Si tu réunis la ʿoumra et le pèlerinage, ou fais l'une puis l'autre, il est recommandé que tu offres une bête.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Selon l'avis retenu, celui qui ne l'offre pas ne doit rien. D'autres savants l'obligent s'il vit surtout ailleurs qu'à La Mecque."
    },
    explication: "Voici un homme avec deux trousseaux de clés, deux tables où son assiette l'attend. Est-il de La Mecque ? Oui. Est-il d'ailleurs ? Oui aussi. Mālik a réfléchi, et il a eu cette réponse honnête : « C'est une de ces questions qui prêtent à confusion ; le plus prudent est d'offrir une bête. » Ensuite, ses lecteurs se sont partagés. Certains comptent les nuits : où dort-il le plus ? D'autres répondent que Mālik n'a rien compté du tout. On suit ces derniers. La bête est donc conseillée, simplement, parce que dans le doute on aime mieux avoir donné.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "C'est une question qui prête à confusion ; le plus prudent est qu'il offre une bête.", statut: "non_precise" },
      { auteur: "at-Toūnisī (par al-Dasūqī)", avis: "C'est recommandé dans tous les cas, sans regarder où il vit le plus.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "S'il vit ailleurs et ne fait que passer voir les siens à La Mecque, il doit la bête. Dans le cas contraire, il ne doit rien.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Ashhab a raison ; Mālik parlait seulement de celui qui partage son temps entre les deux.", statut: "non_precise" }
    ],
    muatamad: "Confirmé par al-Dardīr : « الْمُعْتَمَدُ الْأَوَّلُ », on retient la première lecture : c'est recommandé dans tous les cas. Al-Kharashī dit de même. Mais al-Dasūqī rapporte la réserve d'Aboū ʿAlī al-Misnāwī : il n'a vu personne le dire avant.",
    tarjih_hattab: "Al-Ḥaṭṭāb remarque que les mots « le plus prudent est d'offrir une bête » font plutôt penser à une obligation. Une autre version d'al-Moudawwana, « la prudence me plaît davantage », va dans le sens d'une recommandation.",
    tanbihat: [
      "Pour l'autre lecture, celle d'al-Lakhmī : on vit surtout à La Mecque, pas de bête ; on vit surtout ailleurs, la bête est obligatoire (al-Dardīr)."
    ],
    divergences: [],
    exemple: "Gilbert a deux brosses à dents, deux paires de pantoufles, et deux enfants qui l'appellent papa dans deux villes. Six mois ici, six mois là. « Alors, demande le boucher, vous êtes d'ici, ou pas ? » Gilbert ouvre la bouche. Il pense à la cuisine jaune, à La Mecque. Puis au jardin, là-bas. « Les deux », dit-il. Le boucher essuie son couteau. « Pour la bête du pèlerinage, ça fait oui, ou non ? » « Ça fait... mieux vaut oui. » « Ah, dit le boucher. Voilà une réponse que j'aime bien. »",
    erreurs_frequentes: [
      "Croire que cette bête est obligatoire comme pour les autres.",
      "Se croire tout à fait dispensé parce que l'on a une maison à La Mecque."
    ],
    termes: [
      { ar: "حَاضِرُو الْمَسْجِدِ الْحَرَامِ", translit: "hâdirou l-masjidi l-harâm", def: "Ceux qui vivent à La Mecque pour de bon, ou tout près : ils ne doivent pas la bête du qirân ni celle du tamattouʿ." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "تَأْوِيلَانِ", translit: "ta'wîlâni", def: "« Deux interprétations » : deux façons dont les commentateurs ont compris un passage de la Mudawwana." }
    ],
    quiz: [
      { q: "Que dit l'avis retenu à celui qui a un foyer à La Mecque et un autre ailleurs ?", choix: ["La bête est interdite", "La bête est obligatoire", "Il doit deux bêtes", "La bête est recommandée"], bonne: 3, explication: "« وَنُدِبَ لِذِي أَهْلِينَ أَيْ مُطْلَقًا » (al-Kharashī)." },
      { q: "Que regardent ceux qui suivent al-Lakhmī ?", choix: ["Où il vit le plus", "Où il est né", "Où il travaille", "Quelle famille est la plus grande"], bonne: 0, explication: "« إلَّا أَنْ يُقِيمَ بِأَحَدِهِمَا أَكْثَرَ » (Khalīl)." },
      { q: "Mise en situation : Gilbert partage son année en deux moitiés égales. Il fait la ʿoumra, puis le pèlerinage. Que lui conseille-t-on ?", choix: ["De déménager", "De ne rien offrir", "D'offrir une bête", "De refaire son pèlerinage"], bonne: 2, explication: "« وَالْأَحْوَطُ أَنْ يُهْدِيَ » (Mālik, al-Moudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "57–58" },
    alertes: [
      "Texte de Mawāhib (569/1166) : « وَإِنْ أَقَامَ فَهُوَ غَيْرُ مَكِّيٍّ، وَلَا دَمَ عَلَيْهِ » (« il n'est pas de La Mecque, et ne doit pas de bête ») ; lire « وَإِنْ أَقَامَ بِغَيْرِهَا أَكْثَرَ فَهُوَ غَيْرُ مَكِّيٍّ، وَعَلَيْهِ الدَّمُ », « s'il vit surtout ailleurs, il n'est pas de La Mecque, et doit la bête » (al-Dardīr ; al-Kharashī) (n° 2238). Le sens s'inverse.",
      "Texte d'al-Mawwāq (21611/1156) : « أَنْ يَأْتِيَ يَوْمَ الْمُتْعَةِ » (« de venir le jour… ») ; lire « بِدَمِ الْمُتْعَةِ », « d'apporter la bête » (569/1167) (n° 2239). Le sens change.",
      "Texte d'al-Mawwāq (21611/1156) : « وَقَالَ أَشْهَبُ: إنَّمَا يَأْتِي » ; il manque « إنْ كَانَ », « s'il ne fait que passer » (569/1167) (n° 2240). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29 (Shamela 21604, page 579) ; témoins : al-Kharashī et al-ʿAdawī (91/666) ; al-Mawwāq (21611/1156–1157) ; ʿUlaysh (21614/762) ; at-Tawḍīḥ (14442/1042–1043)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-26",
    kitab: "haj", bab: "01", fasl: "05", ordre: 26,
    titre: "Autre condition : faire le pèlerinage la même année",
    titre_ar: "وَحَجَّ مِنْ عَامِهِ",
    objectif: "Savoir si la bête est due quand le pèlerinage n'a pas lieu la même année.",
    matn: "وَحَجَّ مِنْ عَامِهِ",
    regle_pratique: "La bête n'est due que si tu fais le pèlerinage l'année même de ta ʿoumra. Tu as fait ta ʿoumra en chawwâl, puis tu es rentré sans faire le pèlerinage ? Tu ne dois rien, même si tu le fais l'année suivante.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Pas de pèlerinage cette année-là : pas de bête. Une exception : celui qui avait réuni les deux et reste en état de pèlerinage jusqu'à l'année suivante la doit toujours."
    },
    explication: "Souviens-toi de ce que cette bête raconte : tu as fait en un voyage ce qui en demande deux. Si le pèlerinage attend l'année suivante, tu feras bien deux voyages, comme tout le monde. Il n'y a donc rien à compenser. La même chose vaut pour celui qui a manqué ʿArafa et qui sort de son état par une ʿoumra : il n'a pas eu son pèlerinage cette année. Un seul reste concerné : celui qui avait réuni les deux et qui s'accroche. Il refuse de sortir, il attend un an entier. Lui n'a pas fait deux voyages : il est toujours dans le premier.",
    aqwal: [
      { auteur: "al-Ḥaṭṭāb", avis: "La bête des deux façons n'est due que si l'on fait le pèlerinage cette année-là.", statut: "non_precise" },
      { auteur: "Khalīl (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "Celui qui a réuni les deux, manque le pèlerinage et reste en état de pèlerinage jusqu'à l'année suivante doit toujours la bête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : la condition vaut pour les deux façons (al-Dardīr) ; celui qui ne fait le pèlerinage que l'année suivante ne doit rien, « فَلَا دَمَ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Quand on a manqué ʿArafa, le mieux est de sortir par une ʿoumra plutôt que d'attendre un an (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "ʿUlaysh réserve cette condition à la troisième façon. Pour celui qui a réuni les deux, il dit autrement la même chose : la bête est due dès qu'il termine ce pèlerinage-là, même l'année d'après."
    ],
    exemple: "En chawwâl, Simone a fait sa ʿoumra. Elle devait rester. Puis le téléphone a sonné : son frère, l'hôpital, viens vite. Elle est rentrée. Un an après, la voilà de nouveau devant la mosquée, et son frère est avec elle, un peu maigre, bien vivant. « Il faut que je paie la bête de l'an dernier », dit-elle. Il secoue la tête. « Tu n'as pas fait le pèlerinage, l'an dernier. » « À cause de toi. » « À cause de moi, dit-il. Donc tu ne dois rien. » Il a l'air assez fier de lui.",
    erreurs_frequentes: [
      "Offrir une bête pour une ʿoumra que l'on a faite sans pèlerinage la même année, en croyant que c'est dû.",
      "Croire que toute ʿoumra faite en chawwâl oblige à quelque chose."
    ],
    termes: [
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "قِرَان", translit: "qirân", def: "Réunir la ʿoumra et le pèlerinage en une seule fois, par l'intention." },
      { ar: "فَوَاتُ الْحَجِّ", translit: "fawâtou l-hajj", def: "Pèlerinage manqué : on n'était pas à ʿArafa au moment fixé." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Une ʿoumra en chawwâl cette année, un pèlerinage l'année suivante. Que doit-on ?", choix: ["Une bête", "Rien", "Deux bêtes", "Une ʿoumra de plus"], bonne: 1, explication: "« ثُمَّ لَمْ يَحُجَّ إلَّا مِنْ قَابِلٍ » … « فَلَا دَمَ » (al-Kharashī)." },
      { q: "Quelqu'un a réuni les deux, a manqué ʿArafa, et reste en état de pèlerinage jusqu'à l'année suivante. La bête est-elle due ?", choix: ["Non", "Non, s'il est malade", "Seulement la moitié", "Oui, toujours"], bonne: 3, explication: "« لَمْ يَسْقُطْ عَنْهُ هَدْيُ الْقِرَانِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : cette année, Simone refait une ʿoumra en chawwâl et, cette fois, reste pour le pèlerinage. Que doit-elle ?", choix: ["Une bête, pour cette année", "Une bête pour l'an dernier", "Deux bêtes", "Rien"], bonne: 0, explication: "« أَنَّ شَرْطَ وُجُوبِ دَمِ الْقِرَانِ وَالتَّمَتُّعِ أَنْ يَحُجَّ مِنْ عَامِهِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "58" },
    alertes: [
      "Texte d'al-ʿAdawī (91/666) : « بِأَنْ يَفُوتَهُ بِحَضَرٍ أَوْ مَرَضٍ » (« parce qu'il est resté chez lui ») ; lire « بِحَصْرٍ », « parce qu'on l'en a empêché », ou par maladie (n° 2241). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29 (Shamela 21604, page 579) ; témoins : al-Kharashī et al-ʿAdawī (91/666) ; al-Mawwāq (21611/1157) ; ʿUlaysh (21614/762) ; at-Tawḍīḥ (14442/1038)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-27",
    kitab: "haj", bab: "01", fasl: "05", ordre: 27,
    titre: "Pour la troisième façon : ne pas être rentré chez soi entre les deux",
    titre_ar: "وَلِلتَّمَتُّعِ عَدَمُ عَوْدِهِ لِبَلَدِهِ",
    objectif: "Savoir ce qui se passe quand on rentre chez soi entre la ʿoumra et le pèlerinage.",
    matn: "وَلِلتَّمَتُّعِ عَدَمُ عَوْدِهِ لِبَلَدِهِ",
    regle_pratique: "Tu as fait ta ʿoumra en chawwâl, tu es rentré chez toi, puis tu es revenu faire le pèlerinage la même année ? Tu ne dois pas de bête. À une condition : n'avoir commencé ton pèlerinage qu'après être rentré.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Rentré chez soi entre les deux : pas de bête. Pas rentré, ou rentré alors que l'on avait déjà commencé le pèlerinage : la bête est due."
    },
    explication: "Toujours la même idée, et elle marche à merveille. Pourquoi cette bête ? Parce que tu as économisé un voyage. Tu es rentré dormir dans ton lit, puis tu as repris la route ? Tu n'as rien économisé du tout : un voyage pour la ʿoumra, un voyage pour le pèlerinage. Le compte est bon. Mais les savants ferment une petite porte de derrière. Si tu commences ton pèlerinage à La Mecque, puis fais un saut chez toi en état de pèlerinage, ce retour-là ne compte pas : ton deuxième voyage n'était pas pour le pèlerinage, il avait déjà commencé.",
    aqwal: [
      { auteur: "al-Bājī (par al-Ḥaṭṭāb)", avis: "Tous sont d'accord : celui qui est rentré chez lui, ou près de chez lui, ne doit pas de bête.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd al-Barr (par al-Mawwāq)", avis: "Il a fait la ʿoumra dans un voyage, et le pèlerinage dans un autre.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : pas de bête, « لِأَنَّهُ لَمْ يَتَمَتَّعْ بِإِسْقَاطِ أَحَدِ السَّفَرَيْنِ », car il n'a pas profité d'un voyage de moins (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb corrige Ibn ʿAbd as-Salām et un autre commentateur : ils pensaient que l'on discutait même du retour chez soi. Là-dessus, personne ne discute ; le désaccord porte sur la fiche 28.",
    tanbihat: [
      "Cette condition ne concerne que la troisième façon. Celui qui a réuni les deux n'est pas concerné (al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Denise a défait sa valise le 3 dhou l-qaʿda. Le 20, elle la refait. « Encore ? » dit sa fille. « La dernière fois, c'était la ʿoumra. Maintenant, c'est le pèlerinage. » « Tu aurais pu rester là-bas ! » « Et ton anniversaire ? » La petite réfléchit. C'est vrai qu'il y avait eu le gâteau, celui au citron. « Et la bête ? demande le grand frère, qui a tout lu. Tu en offres une ? » « Non. J'ai fait deux voyages, j'ai payé deux fois mes jambes. » Denise s'assoit sur la valise pour la fermer. « Deux fois », répète-t-elle.",
    erreurs_frequentes: [
      "Offrir une bête en croyant que toute ʿoumra en chawwâl suivie du pèlerinage y oblige.",
      "Rentrer chez soi après avoir déjà commencé son pèlerinage, et se croire dispensé."
    ],
    termes: [
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "آفَاقِيّ", translit: "âfâqiyy", def: "Celui qui ne réside pas à La Mecque, venu d'ailleurs (al-Dardīr ; al-Dasūqī)." }
    ],
    quiz: [
      { q: "Pourquoi celui qui est rentré chez lui ne doit-il pas de bête ?", choix: ["Parce qu'il est fatigué", "Parce que sa ʿoumra est annulée", "Parce qu'il a fait deux voyages, sans en économiser un", "Parce qu'il n'a pas fait de pèlerinage"], bonne: 2, explication: "« لِأَنَّهُ جَاءَ بِالْعُمْرَةِ فِي سَفَرٍ وَبِالْحَجِّ فِي سَفَرٍ ثَانٍ » (Ibn ʿAbd al-Barr, par al-Mawwāq)." },
      { q: "Quelqu'un commence son pèlerinage à La Mecque, rentre chez lui, puis revient. La bête est-elle due ?", choix: ["Non", "Oui", "Non, s'il est resté une semaine", "Oui, mais deux"], bonne: 1, explication: "« لِأَنَّ سَفَرَهُ لَمْ يَكُنْ لِابْتِدَاءِ حَجٍّ » (al-Dasūqī)." },
      { q: "Mise en situation : le mari de Denise a fait la ʿoumra avec elle, mais il est resté sur place jusqu'au pèlerinage. Que doit-il ?", choix: ["Rien, comme elle", "Une aumône", "Refaire sa ʿoumra", "Une bête"], bonne: 3, explication: "« إذَا اعْتَمَرَ وَحَجَّ مِنْ عَامِهِ وَلَمْ يَنْصَرِفْ إلَى بَلَدِهِ » (Ibn ʿAbd al-Barr, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "58" },
    alertes: [
      "Texte de Mawāhib (569/1167) : « وَلِلْمُتَمَتِّعِ دَمُ عَوْدِهِ لِبَلَدِهِ » (« la bête de son retour chez lui ») ; lire « وَلِلتَّمَتُّعِ عَدَمُ عَوْدِهِ لِبَلَدِهِ », « ne pas être rentré chez lui », comme al-Dardīr (n° 2136). Le sens s'inverse.",
      "Texte de ʿUlaysh (21614/763) : « وَقَبْلَ إحْرَامِهِ بِالْحَجِّ، فَإِنْ عَادَ لَهُ بَعْدَهُ فَلَا دَمَ عَلَيْهِ » (« s'il rentre après l'avoir commencé, il ne doit rien ») ; il contredit la suite de la page et al-Dasūqī : dans ce cas, la bête est due. Lire sans doute « فَإِنْ عَادَ لَهُ فَلَا دَمَ », sans « بَعْدَهُ » (n° 2242). Le sens s'inverse.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29–30 (Shamela 21604, pages 579–580) ; témoins : al-Kharashī et al-ʿAdawī (91/666) ; al-Mawwāq (21611/1154, 1157) ; ʿUlaysh (21614/762–763) ; at-Tawḍīḥ (14442/1044)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-28",
    kitab: "haj", bab: "01", fasl: "05", ordre: 28,
    titre: "Ni être allé aussi loin que chez soi",
    titre_ar: "أَوْ مِثْلِهِ وَلَوْ بِالْحِجَازِ",
    objectif: "Savoir si un voyage ailleurs que chez soi peut compter comme un retour.",
    matn: "أَوْ مِثْلِهِ وَلَوْ بِالْحِجَازِ",
    regle_pratique: "Entre ta ʿoumra et ton pèlerinage, tu es allé ailleurs que chez toi, mais aussi loin de La Mecque que ta propre ville ? C'est comme si tu étais rentré : tu ne dois pas de bête.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Un voyage aussi long que le retour chez soi : pas de bête. Un voyage plus court : la bête est due, voir la fiche 29."
    },
    explication: "On ne te demande pas d'avoir embrassé ta mère ni arrosé tes plantes. Ce qui compte, c'est la route. As-tu refait un vrai voyage, de la même longueur que le tien ? Alors tu n'as rien économisé, où que tu sois allé. Un seul savant a voulu être plus strict : Ibn al-Mawwāz, pour celui qui habite le Ḥijāz, cette région tout autour de La Mecque et de Médine. À celui-là, il demandait de rentrer vraiment chez lui, ou de quitter la région. L'avis le plus répandu ne fait pas de différence. Une route est une route.",
    aqwal: [
      { auteur: "L'école (par al-Ḥaṭṭāb)", avis: "Celui qui va aussi loin que chez lui ne doit pas de bête, même s'il habite le Ḥijāz.", statut: "mashhur" },
      { auteur: "Ibn al-Mawwāz (al-Mawwāziyya, par al-Ḥaṭṭāb)", avis: "Celui qui habite le Ḥijāz doit rentrer dans sa ville même, ou sortir tout à fait du Ḥijāz.", statut: "non_precise" },
      { auteur: "Ibn Yoūnous et al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Cet avis est faible ; il n'y a pas de différence entre le Ḥijāz et le reste.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنْ عَادَ إلَى مِثْلِهِ بَعْدَ أَنْ حَلَّ مِنْ عُمْرَتِهِ بِمَكَّةَ … فَلَا دَمَ عَلَيْهِ », s'il va aussi loin que chez lui après sa ʿoumra, puis revient pour le pèlerinage, pas de bête (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb précise où se trouve le désaccord : seulement sur le voyage vers un lieu aussi éloigné, pas sur le retour chez soi.",
    tanbihat: [
      "Les habitants des villages entre La Mecque et les lieux d'entrée, comme ʿOusfān ou Marr aẓ-Ẓahrān, ne sont pas comptés comme gens de La Mecque : ils doivent la bête (al-Moudawwana, par al-Mawwāq)."
    ],
    divergences: [],
    exemple: "Le comptable de la famille, c'est Huguette. Elle a déplié une carte sur le lit de l'hôtel, avec une ficelle. Un bout sur La Mecque, l'autre sur chez eux. Elle pince la ficelle, la fait tourner comme une aiguille de montre, et la pose sur la ville où son mari est allé voir ses cousins. Le nœud tombe un peu après. « Plus loin que la maison », dit-elle. « Ça veut dire quoi ? » « Que tu as assez marché. Pas de bête. » Il se laisse tomber sur le lit, sur la carte. « Je le savais, dit-il. Mes pieds me l'avaient dit. »",
    erreurs_frequentes: [
      "Croire qu'il faut absolument être rentré dans sa propre maison.",
      "Croire que n'importe quelle excursion compte comme un retour."
    ],
    termes: [
      { ar: "آفَاقِيّ", translit: "âfâqiyy", def: "Celui qui ne réside pas à La Mecque, venu d'ailleurs (al-Dardīr ; al-Dasūqī)." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Entre la ʿoumra et le pèlerinage, quelqu'un est allé aussi loin que chez lui, dans un autre pays. Que doit-il ?", choix: ["Rien", "Une bête", "Deux bêtes", "Une compensation"], bonne: 0, explication: "« إذَا عَادَ إلَى مِثْلِ بَلَدِهِ فِي الْبُعْدِ عَنْ مَكَّةَ سَقَطَ عَنْهُ الدَّمُ » (al-Ḥaṭṭāb)." },
      { q: "Qui faisait une exception pour les habitants du Ḥijāz ?", choix: ["al-Dardīr", "al-Lakhmī", "Ibn al-Mawwāz", "Ibn Yoūnous"], bonne: 2, explication: "« رَدَّ بِلَوْ عَلَى ابْنِ الْمَوَّازِ » (al-Dasūqī)." },
      { q: "Mise en situation : le mari d'Huguette est allé aussi loin que chez lui, mais il avait déjà commencé son pèlerinage avant de partir. Que doit-il ?", choix: ["Rien, il a voyagé", "Une bête", "Un nouveau pèlerinage", "Une aumône"], bonne: 1, explication: "« لَوْ أَحْرَمَ بِالْحَجِّ قَبْلَ عَوْدِهِ لِبَلَدِهِ، أَوْ مِثْلِهِ، ثُمَّ عَادَ فَعَلَيْهِ الدَّمُ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "58" },
    alertes: [
      "ʿUlaysh (21614/762) écrit « أَوْ مِثْلِهَا » dans le texte de Khalīl, et Mawāhib « أَوْ مِثْلُهُ » ; nous gardons « أَوْ مِثْلِهِ », comme al-Dardīr. Même sens (n° 2137).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29–30 (Shamela 21604, pages 579–580) ; témoins : al-Kharashī et al-ʿAdawī (91/666) ; al-Mawwāq (21611/1154, 1157) ; ʿUlaysh (21614/763) ; at-Tawḍīḥ (14442/1044)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-29",
    kitab: "haj", bab: "01", fasl: "05", ordre: 29,
    titre: "Un déplacement plus court ne change rien",
    titre_ar: "لَا أَقَلَّ",
    objectif: "Savoir si une petite excursion entre la ʿoumra et le pèlerinage change quelque chose.",
    matn: "لَا أَقَلَّ",
    regle_pratique: "Entre ta ʿoumra et ton pèlerinage, tu as fait un déplacement plus court que le retour chez toi ? Cela ne change rien : tu dois toujours la bête. Une visite à Médine, par exemple, ne t'en dispense pas si tu viens de bien plus loin.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La bête reste due : ce déplacement compte comme si l'on n'avait pas bougé."
    },
    explication: "Une excursion n'est pas un voyage. Tu as pris un car, dormi deux nuits ailleurs, rapporté des dattes : très bien. Mais tu n'as pas refait ta route. L'économie est toujours là, et la bête aussi. Il existe pourtant un cas plus délicat, et un savant l'a vu : Aboū Mouḥammad. Imagine quelqu'un venu de si loin qu'il n'aurait jamais le temps de rentrer et de revenir avant le pèlerinage. Lui demander de refaire toute sa route n'aurait pas de sens. Pour lui, dit-il, un long trajet vers un pays à mi-chemin suffit. Celui d'Afrique du Nord, par exemple, va jusqu'en Égypte.",
    aqwal: [
      { auteur: "L'école (par al-Ḥaṭṭāb et at-Tawḍīḥ)", avis: "Aller moins loin que chez soi ne dispense pas de la bête.", statut: "mashhur" },
      { auteur: "Aboū Mouḥammad (par at-Tawḍīḥ)", avis: "Celui dont le pays est trop loin pour faire l'aller-retour à temps est dispensé s'il va, par exemple, d'Ifrīqiya jusqu'en Égypte.", statut: "non_precise" },
      { auteur: "Ibn Kināna (par at-Tawḍīḥ)", avis: "Pour ceux de Syrie, d'Égypte ou d'Irak, aller jusqu'à Médine suffit.", statut: "non_precise" },
      { auteur: "al-Moughīra (par at-Tawḍīḥ)", avis: "Il suffit d'une distance où l'on raccourcit la prière.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : s'il va moins loin, « فَلَا يَسْقُطُ عَنْهُ الدَّمُ », il doit toujours la bête (al-Dardīr) ; ce déplacement est « كَالْعَدَمِ », comme rien (al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb trouve claire la précision d'Aboū Mouḥammad, et note qu'Ibn ʿArafa et d'autres l'ont acceptée.",
    tanbihat: [
      "Al-Kharashī remarque que Khalīl n'a pas retenu la précision d'Aboū Mouḥammad dans son livre. Al-ʿAdawī répond qu'il en tient peut-être compte, quand il demande de faire le pèlerinage la même année."
    ],
    divergences: [],
    exemple: "« Trois jours à Médine ! » Émile est rentré bronzé, avec un sac de dattes et une théorie. « J'ai voyagé. Donc plus de bête. » Ginette goûte une datte. « Tu viens de Médine, toi ? » « Non, de Limoges. » « Et tu es rentré à Limoges ? » « ... Non. » « Alors tu as fait une promenade. » Émile s'assoit, un peu vexé. « Une belle promenade », dit-il. « Très belle, dit Ginette. Les dattes sont excellentes. Et on offrira une bête. » Elle en reprend une, et lui tend le sac.",
    erreurs_frequentes: [
      "Croire qu'une visite à Médine efface la bête pour celui qui vient de très loin.",
      "Compter les nuits passées ailleurs, au lieu de la distance."
    ],
    termes: [
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "آفَاقِيّ", translit: "âfâqiyy", def: "Celui qui ne réside pas à La Mecque, venu d'ailleurs (al-Dardīr ; al-Dasūqī)." }
    ],
    quiz: [
      { q: "Quelqu'un vient de très loin. Entre sa ʿoumra et son pèlerinage, il passe trois jours à Médine. La bête est-elle due ?", choix: ["Non, il a voyagé", "Non, à partir de trois nuits", "On ne sait pas", "Oui"], bonne: 3, explication: "« لِأَنَّ رُجُوعَهُ لِمَا ذُكِرَ كَالْعَدَمِ » (al-Kharashī)." },
      { q: "À qui Aboū Mouḥammad demande-t-il moins ?", choix: ["À celui qui n'aurait pas le temps de rentrer et de revenir", "À celui qui est pauvre", "À celui qui voyage en groupe", "À celui qui a déjà fait le pèlerinage"], bonne: 0, explication: "« لِأَنَّ مَوْضِعَهُ لَا يُدْرِكَ أَنْ يَذْهَبَ إلَيْهِ ثُمَّ يَعُودَ مِنْ عَامِهِ » (par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : une amie de Ginette habite Médine. Après sa ʿoumra en chawwâl, elle rentre chez elle, puis revient pour le pèlerinage. Que doit-elle ?", choix: ["Une bête, comme Émile", "Deux bêtes", "Rien : elle est rentrée chez elle", "Une aumône"], bonne: 2, explication: "« وَأَمَّا إذَا رَجَعَ لِبَلَدِهِ فَلَا دَمَ اتِّفَاقًا » (al-Dasūqī). Voir la fiche 27." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "58–59" },
    alertes: [
      "Mawāhib, al-Mawwāq et al-Kharashī écrivent « لَا بِأَقَلَّ » ; nous gardons « لَا أَقَلَّ », comme al-Dardīr. Même sens (n° 2138).",
      "Texte de ʿUlaysh (21614/763) : « بِمَنْ كَانَ أَفْقَهَ إذَا ذَهَبَ إلَيْهِ » (« celui qui est plus savant ») ; lire « أُفُقُهُ », « celui dont le pays… » (al-Kharashī, 91/666) (n° 2243). Le sens change.",
      "Texte d'al-Mawwāq (21611/1158) : « فَعَلَيْهِ دَمٌ لَا أَنْ يَكُونَ مِثْلَ أُفُقِهِ » (« et non pas… ») ; lire « إلَّا أَنْ يَكُونَ », « sauf si c'est aussi loin que son pays » (al-Kāfī, 21611/1154) (n° 2244). Le sens s'inverse.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 30 (Shamela 21604, page 580) ; témoins : al-Kharashī et al-ʿAdawī (91/666) ; al-Mawwāq (21611/1154, 1157–1158) ; ʿUlaysh (21614/763) ; at-Tawḍīḥ (14442/1044)."
    ],
    verification: "verifie"
  },
  /* Unité 373 — haj-01-05-30 à -32 et synthèse : les dernières conditions, le moment de la bête */
  {
    id: "haj-01-05-30",
    kitab: "haj", bab: "01", fasl: "05", ordre: 30,
    titre: "Et avoir fait au moins une partie de la ʿoumra dans les mois du pèlerinage",
    titre_ar: "وَفِعْلُ بَعْضِ رُكْنِهَا فِي وَقْتِهِ",
    objectif: "Savoir si une ʿoumra commencée en ramadan compte pour la troisième façon.",
    matn: "وَفِعْلُ بَعْضِ رُكْنِهَا فِي وَقْتِهِ",
    regle_pratique: "La bête n'est due que si au moins une partie des tours ou des trajets de ta ʿoumra tombe dans les mois du pèlerinage. Ces mois commencent au coucher du soleil, le dernier jour de ramadan. Tout était fini avant ? Pas de bête, même si tu te rases après.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Tours et trajets finis avant ce coucher du soleil : on fait simplement un pèlerinage à part, et l'on ne doit pas de bête."
    },
    explication: "Tout se joue à une heure près. Dernier jour de ramadan, fin d'après-midi : tu marches entre Ṣafā et Marwa. Le soleil descend. Si tu finis ton septième trajet avant qu'il ne disparaisse, ta ʿoumra appartient à ramadan. S'il t'en reste un, un seul, quand il se couche, elle entre dans chawwâl, et te voilà dans la troisième façon, avec sa bête. Pourquoi le rasage ne compte-t-il pas ? Parce que ce n'est pas un pilier. Al-Lakhmī aurait voulu être plus souple : un trajet ou deux, disait-il, c'est si peu ! Mais Mālik a répondu clairement, et l'on s'y tient.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "Il a fait une partie des trajets en ramadan, et le reste une fois chawwâl commencé : s'il fait le pèlerinage cette année-là, il est dans la troisième façon.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par al-Ḥaṭṭāb)", avis: "On pourrait dire que, s'il ne restait qu'un ou deux trajets, il ne doit rien, car c'est très peu.", statut: "non_precise" },
      { auteur: "Ibn Yoūnous (par al-Ḥaṭṭāb)", avis: "Il s'agit du coucher du soleil. Voir le croissant en plein jour ne suffit pas : ce jour est encore de ramadan.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il faut avoir fait une partie d'un pilier de la ʿoumra dans ce temps, qui commence « بِغُرُوبِ الشَّمْسِ مِنْ آخِرِ رَمَضَانَ », au coucher du soleil, le dernier jour de ramadan (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Cette condition ne concerne pas celui qui a réuni les deux : même arrivé avant ces mois, il doit sa bête (al-Moudawwana, par al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Le dernier soir de ramadan, Fernande marche vite, les yeux sur les toits. Le soleil est posé dessus comme une orange. « Il m'en reste deux », souffle-t-elle. Son frère a sorti sa montre. « Si tu finis avant, pas de bête ! » « Et si je cours ? » « Tu as soixante-treize ans. » Elle rit, et cela lui fait perdre dix pas. Elle monte sur Ṣafā. Elle redescend. En bas, un cri de joie court dans la foule : c'est le soir, c'est la fête. Il lui manque un trajet. Elle s'arrête, essoufflée, ravie. « Eh bien, dit-elle, on offrira une bête. »",
    erreurs_frequentes: [
      "Croire que c'est le début de la ʿoumra qui compte, ou le rasage.",
      "Croire que toute ʿoumra faite en ramadan, suivie du pèlerinage, oblige à une bête."
    ],
    termes: [
      { ar: "أَشْهُرُ الْحَجِّ", translit: "achhourou l-hajj", def: "Les mois du pèlerinage : chawwâl, dhou l-qaʿda et dhou l-hijja." },
      { ar: "شَوَّال", translit: "chawwâl", def: "Le mois qui suit le ramadan ; son premier jour est celui de la fête." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." }
    ],
    quiz: [
      { q: "Quand commencent les mois du pèlerinage ?", choix: ["À l'aube de la fête", "Au coucher du soleil, le dernier jour de ramadan", "Le jour de ʿArafa", "Quand on arrive à La Mecque"], bonne: 1, explication: "« وَيَدْخُلُ بِغُرُوبِ الشَّمْسِ مِنْ آخِرِ رَمَضَانَ » (al-Dardīr)." },
      { q: "Quelqu'un finit ses trajets avant ce coucher du soleil et se rase juste après. Il fait le pèlerinage cette année-là. Que doit-il ?", choix: ["Une bête", "Deux bêtes", "Une compensation", "Rien"], bonne: 3, explication: "« لِأَنَّ الْحَلْقَ لَيْسَ مِنْ أَرْكَانِ الْعُمْرَةِ » (al-Kharashī)." },
      { q: "Mise en situation : il manquait un trajet à Fernande au coucher du soleil. Elle le termine, puis reste pour le pèlerinage. Doit-elle une bête ?", choix: ["Oui", "Non, un trajet ne compte pas", "Non, elle avait commencé en ramadan", "Seulement si elle est riche"], bonne: 0, explication: "« فَأَتَمَّ سَعْيَهُ فِيهِ ثُمَّ حَجَّ مِنْ عَامِهِ كَانَ مُتَمَتِّعًا » (al-Moudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "59" },
    alertes: [
      "Texte de Mawāhib (569/1168) : « وَفَعَلَ بَعْضَ رُكْنِهَا » ; lire « وَفِعْلُ بَعْضِ », comme al-Dardīr. Même sens (n° 2139).",
      "Texte d'al-Dardīr (21604/580) : « فَإِنْ حَلَّ مِنْهَا الْغُرُوبَ » ; il manque « قَبْلَ », « s'il en est sorti avant le coucher du soleil », d'après la suite (n° 2245). Le sens change.",
      "Texte de ʿUlaysh (21614/763) : « وَلَوْ شَرْطًا مِنْ السَّعْيِ » (« même une condition ») ; lire « شَوْطًا », « même un seul trajet » (al-Dasūqī) (n° 2246). Le sens change.",
      "Texte d'al-Mawwāq (21611/1158) : « إذْ لَمْ يَرْجِعْ الْحَجُّ بِالْعُمْرَةِ » (« le pèlerinage n'est pas revenu ») ; lire sans doute « لَمْ يُزَاحِمْ الْحَجَّ », « il n'a pas pris, avec sa ʿoumra, la place du pèlerinage » (n° 2247). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 30 (Shamela 21604, page 580) ; témoins : al-Kharashī et al-ʿAdawī (91/666) ; al-Mawwāq (21611/1158) ; ʿUlaysh (21614/763) ; at-Tawḍīḥ (14442/1043)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-31",
    kitab: "haj", bab: "01", fasl: "05", ordre: 31,
    titre: "Faut-il que les deux soient pour la même personne ? Les savants hésitent",
    titre_ar: "وَفِي شَرْطِ كَوْنِهِمَا عَنْ وَاحِدٍ تَرَدُّدٌ",
    objectif: "Savoir si la bête est due quand la ʿoumra et le pèlerinage sont faits pour deux personnes différentes.",
    matn: "وَفِي شَرْطِ كَوْنِهِمَا عَنْ وَاحِدٍ تَرَدُّدٌ",
    regle_pratique: "Tu fais une ʿoumra pour toi, puis, la même année, le pèlerinage pour quelqu'un d'autre ? La bête est due quand même, selon l'avis le plus fort. On regarde celui qui a fait les gestes, pas celui pour qui il les a faits.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La bête reste due, que les deux soient pour la même personne ou non."
    },
    explication: "La question est jolie. D'un côté, on peut se dire : ta ʿoumra est à toi, ce pèlerinage est à ta mère ; personne n'a eu les deux, donc personne n'a « profité ». C'est ce que pensait Ibn al-Ḥājib. De l'autre, on regarde tes pieds : c'est bien toi qui as économisé un voyage. Khalīl écrit « hésitation ». Mais Ibn ʿArafa, qui avait lu presque tout, a répondu qu'il ne connaissait pas cette condition ; il a même trouvé le contraire, écrit noir sur blanc, dans un livre ancien. Et Khalīl lui-même, ailleurs, reconnaît qu'il n'a vu que l'avis qui demande la bête.",
    aqwal: [
      { auteur: "Les auteurs d'an-Nawādir, Ibn Yoūnous et al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Il n'est pas nécessaire que les deux soient pour la même personne : la bête est due.", statut: "non_precise" },
      { auteur: "al-Dardīr", avis: "La bête est due.", statut: "rajih" },
      { auteur: "Ibn al-Ḥājib (par al-Ḥaṭṭāb)", avis: "Il faut que les deux soient pour la même personne ; sinon, pas de bête. Il dit que c'est l'avis le plus connu.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Ḥaṭṭāb)", avis: "Il ne connaît pas cette condition. Il a lu : « Celui qui fait la ʿoumra pour lui, puis le pèlerinage pour un autre la même année, est dans la troisième façon. »", statut: "non_precise" }
    ],
    muatamad: "Confirmé : ce n'est pas une condition, « فَيَجِبُ الدَّمُ وَهُوَ الرَّاجِحُ », donc la bête est due : c'est l'avis le plus fort (al-Dardīr). Al-Kharashī dit de même.",
    tarjih_hattab: "L'hésitation existe bien, dit al-Ḥaṭṭāb, mais l'avis connu est que cette condition n'existe pas. D'habitude, Khalīl garde ce mot pour les cas où aucun avis ne l'emporte.",
    tanbihat: [
      "Si une condition manque, on ne doit pas de bête. Dit-on encore que l'on a fait un « tamattouʿ » ? D'après les mots de Khalīl, oui ; pour le cadi ʿAbd al-Wahhāb, non (al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "« La ʿoumra, c'était pour moi, explique Ginette au guide. Le pèlerinage, c'est pour maman, elle l'avait demandé avant de mourir. Alors je n'ai pas les deux. Et elle non plus. Donc, pas de bête. » Elle a dit cela d'un trait, comme une leçon. Le guide sourit. « Qui a marché ? » « Moi. » « Pour la ʿoumra ? » « Moi. » « Et pour le pèlerinage ? » « ... Moi. » « Alors c'est vous qui l'offrez. » Ginette réfléchit. « Maman aurait dit pareil, dit-elle. Elle ne laissait jamais personne partir sans payer sa part. »",
    erreurs_frequentes: [
      "Se croire dispensé parce que l'un des deux est fait pour quelqu'un d'autre.",
      "Lire « hésitation » chez Khalīl, et croire que l'on peut choisir."
    ],
    termes: [
      { ar: "تَرَدُّد", translit: "taraddoud", def: "Hésitation, perplexité. Chez Khalīl : hésitation des savants tardifs, sur la transmission des anciens ou faute de texte des anciens." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Une ʿoumra pour soi, un pèlerinage pour un autre, la même année. Que dit l'avis le plus fort ?", choix: ["Pas de bête", "Une bête payée par l'autre", "La bête est due", "On refait la ʿoumra"], bonne: 2, explication: "« فَيَجِبُ الدَّمُ وَهُوَ الرَّاجِحُ » (al-Dardīr)." },
      { q: "Que répond Ibn ʿArafa à ceux qui exigent « la même personne » ?", choix: ["Qu'ils ont raison", "Qu'il ne connaît pas cette condition", "Qu'il faut deux bêtes", "Qu'il hésite"], bonne: 1, explication: "« لَا أَعْرِفُهُ » (Ibn ʿArafa, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le cousin de Ginette fait une ʿoumra pour un oncle, puis le pèlerinage pour un autre oncle, la même année. Doit-il une bête ?", choix: ["Non, rien n'est pour lui", "Oui, une par oncle", "Non, sauf s'il est payé", "Oui, une"], bonne: 3, explication: "« أَوْ اعْتَمَرَ عَنْ زَيْدٍ وَحَجَّ عَنْ عَمْرٍو » (al-Dardīr) : c'est un des cas de ce désaccord, et la bête est due." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "59–60" },
    alertes: [
      "Texte de Mawāhib (569/1168) : « إلَّا بِشُرُوطٍ سِتَّةٍ إلَّا أَنْ يَكُونَ مَكِّيًّا » (« sauf s'il est de La Mecque ») ; lire « أَنْ لَا يَكُونَ مَكِّيًّا », « ne pas être de La Mecque » : c'est la première des six conditions (n° 2248). Le sens s'inverse.",
      "Texte de Mawāhib (569/1169) : « قَضَاءُ عُمْرَتِهِ قَبْلَ أَنْ يَحِلَّ مِنْ حَجِّهِ » (« avant d'avoir terminé son pèlerinage ») ; lire « بَعْدَ », « après » (569/1160 ; at-Tawḍīḥ, 14442/1046) (n° 2249). Le sens s'inverse. Règle : voir la fiche 14.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 30 (Shamela 21604, page 580) ; témoins : al-Kharashī et al-ʿAdawī (91/666–667) ; al-Mawwāq (21611/1158–1159) ; ʿUlaysh (21614/763) ; at-Tawḍīḥ (14442/1045)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-32",
    kitab: "haj", bab: "01", fasl: "05", ordre: 32,
    titre: "À quel moment la bête est-elle due, et peut-on la préparer avant ?",
    titre_ar: "وَدَمُ التَّمَتُّعِ يَجِبُ بِإِحْرَامِ الْحَجِّ وَأَجْزَأَ قَبْلَهُ",
    objectif: "Savoir quand la bête devient due, et ce que l'on peut faire d'avance.",
    matn: "وَدَمُ التَّمَتُّعِ يَجِبُ بِإِحْرَامِ الْحَجِّ وَأَجْزَأَ قَبْلَهُ",
    regle_pratique: "Dans la troisième façon, la bête devient due quand tu commences ton pèlerinage. Tu peux la choisir et la marquer plus tôt, même pendant ta ʿoumra. Mais ne la fais pas sacrifier entre ta ʿoumra et ton pèlerinage : attends le jour de la fête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une bête sacrifiée avant le pèlerinage ne compte pas : il faut en offrir une autre. Celui qui meurt avant d'avoir jeté les cailloux sur la grande stèle, le jour de la fête, ne laisse pas cette dette derrière lui."
    },
    explication: "On veut bien faire, et surtout faire vite : la ʿoumra est finie, le marché aux bêtes est là, pourquoi attendre deux semaines ? Khalīl semble même donner le feu vert : « et cela suffit avant ». Al-Ḥaṭṭāb s'arrête longuement sur ce petit mot, et l'on sent qu'il est inquiet. Beaucoup de gens se trompent ici, dit-il. Ce qui suffit avant, c'est de marquer la bête, de lui passer un collier : « celle-ci est réservée ». Pas de la sacrifier. Cette bête est là parce que tu as fait les deux. Tant que tu n'as pas commencé le second, de quoi serait-elle le signe ?",
    aqwal: [
      { auteur: "Ibn Shās, Ibn al-Ḥājib et al-Lakhmī (par al-Ḥaṭṭāb)", avis: "La bête est due dès que l'on commence le pèlerinage.", statut: "non_precise" },
      { auteur: "Ibn Rushd, Ibn al-ʿArabī, Sanad et Ibn ʿArafa (par al-Ḥaṭṭāb)", avis: "Elle n'est vraiment due qu'après les cailloux de la grande stèle, ou une fois passé le temps de ʿArafa.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "On peut la marquer avant de commencer le pèlerinage.", statut: "non_precise" },
      { auteur: "Ashhab et ʿAbd al-Malik (par al-Ḥaṭṭāb)", avis: "Non : marquée trop tôt, elle ne compte pas pour cela.", statut: "non_precise" },
      { auteur: "Le cadi ʿAbd al-Wahhāb (par al-Ḥaṭṭāb)", avis: "On ne la sacrifie pas avant le jour de la fête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : la marquer avant suffit, « وَلَوْ حَالَ إحْرَامِ الْعُمْرَةِ », même pendant la ʿoumra ; la sacrifier avant le pèlerinage, non (al-Dardīr). Il donne deux explications du moment où elle est due ; al-Dasūqī retient celle-ci : elle est due dès le début du pèlerinage, et définitivement après les cailloux de la grande stèle.",
    tarjih_hattab: "Al-Ḥaṭṭāb préfère dire qu'elle n'est due qu'après les cailloux de la grande stèle, car c'est ce que montre le cas de celui qui meurt avant. Et il avertit : s'appuyer sur les mots de Khalīl pour sacrifier avant le pèlerinage est interdit.",
    tanbihat: [
      "Celui qui a manqué ʿArafa ne doit plus cette bête (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Dardīr écrit que personne n'a permis de la sacrifier avant le pèlerinage. Al-Bannānī, cité par al-Dasūqī et ʿUlaysh, répond que ʿIyāḍ rapporte deux réponses dans l'école, dont une qui le permet une fois la ʿoumra finie. Nous gardons la règle d'al-Ḥaṭṭāb, d'al-Dardīr et d'al-Kharashī."
    ],
    exemple: "Alphonse est tombé amoureux d'un mouton. Un grand, avec une tache noire sur l'œil. « Je le prends ! Et on le sacrifie ce soir, comme ça, c'est fait. » Le marchand range son couteau. « Votre pèlerinage a commencé ? » « Dans douze jours. » « Alors ce soir, ce sera un dîner. Pas une offrande. » Alphonse regarde le mouton. Le mouton regarde Alphonse. « Je peux le réserver ? » « Bien sûr. » On lui passe un cordon tressé autour du cou. Il a tout de suite l'air plus important. « Douze jours, dit Alphonse. Nourrissez-le bien. »",
    erreurs_frequentes: [
      "Faire sacrifier sa bête juste après la ʿoumra, pour s'en débarrasser.",
      "Lire « cela suffit avant » comme une permission de la sacrifier avant."
    ],
    termes: [
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "تَقْلِيدُ الْهَدْيِ", translit: "taqlîdou l-hady", def: "Mettre un collier à la bête que l'on offrira, pour montrer qu'elle est réservée au sacrifice." },
      { ar: "جَمْرَةُ الْعَقَبَةِ", translit: "jamratou l-ʿaqaba", def: "La grande stèle de Minā, sur laquelle on jette sept cailloux le matin de la fête." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." }
    ],
    quiz: [
      { q: "Que peut-on faire avant de commencer son pèlerinage ?", choix: ["Marquer la bête que l'on offrira", "La sacrifier", "La manger", "La remplacer par un repas"], bonne: 0, explication: "« أَجْزَأَ جَعْلُهُ هَدْيًا، وَهُوَ تَقْلِيدُهُ وَإِشْعَارُهُ قَبْلَ الْإِحْرَامِ بِالْحَجِّ » (al-Kharashī)." },
      { q: "Quand peut-on la sacrifier ?", choix: ["Dès la fin de la ʿoumra", "La veille de ʿArafa", "À partir du jour de la fête", "Quand on veut"], bonne: 2, explication: "« وَلَا يَجُوزُ تَقْدِيمُهُ قَبْلَ فَجْرِ يَوْمِ النَّحْرِ » (at-Talqīn, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le voisin d'Alphonse a fait sacrifier sa bête juste après sa ʿoumra. Il commence maintenant son pèlerinage. Que lui dit-on ?", choix: ["C'est fait, tout va bien", "Il doit en offrir une autre", "Il ne peut plus faire le pèlerinage", "Il refait sa ʿoumra"], bonne: 1, explication: "« وَلَمْ يَقُلْ أَحَدٌ: إنْ نَحَرَهُ قَبْلَ الْإِحْرَامِ بِالْحَجِّ مُجْزٍ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "60–64" },
    alertes: [
      "Texte de Mawāhib (569/1169) : « وَقَبْلَهُ ابْنُ عَبْدِ السَّلَامِ » (« et avant lui ») ; lire « وَقَبِلَهُ », « et l'ont accepté » : ces auteurs sont venus après (n° 2250). Le sens change.",
      "Texte de Mawāhib (569/1170) : « وَعَادَ فِعْلُهُ إلَى عَدَمِ الْعُمْرَةِ » (« à l'absence de ʿoumra ») ; lire « عَمَلِ الْعُمْرَةِ », « il termine par une ʿoumra » (n° 2251). Le sens s'inverse.",
      "Texte de Mawāhib (569/1170) : « وَذَلِكَ يَجْمُلُ بِالْإِحْرَامِ » (« cela est beau ») ; lire « يَحْصُلُ », « cela se produit dès que l'on commence le pèlerinage » (n° 2252). Le sens change.",
      "Texte d'al-Dardīr (21604/580) : « أَجْزَأَ نَحْوُ دَمِ التَّمَتُّعِ » (« quelque chose comme cette bête ») ; lire « نَحْرُ », « sacrifier cette bête » (n° 2253). Le sens change.",
      "ʿUlaysh (21614/764) rapporte aussi, sous le nom d'al-Māzarī, que sacrifier entre les deux serait l'avis de la majorité. Aucun autre texte lu ne le confirme pour l'école malikite ; al-Ḥaṭṭāb cite cette permission comme l'un des avis d'ash-Shāfiʿī.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 30 (Shamela 21604, page 580) ; témoins : al-Kharashī et al-ʿAdawī (91/667) ; al-Mawwāq (21611/1159–1160) ; ʿUlaysh (21614/763–764) ; at-Tawḍīḥ (14442/1046–1047)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-05-syn",
    type: "synthese",
    kitab: "haj", bab: "01", fasl: "05",
    titre: "L'intention, et les trois façons de faire le pèlerinage",
    quiz: [
      { q: "Qu'est-ce qui fait entrer en état de pèlerinage, selon l'avis le plus fort ?", choix: ["L'intention, à elle seule", "Une parole dite à voix haute", "Les vêtements blancs", "L'arrivée à La Mecque"], bonne: 0, explication: "« هُوَ النِّيَّةُ فَقَطْ » (al-Dardīr). Fiches 01 et 04." },
      { q: "Tu voulais le pèlerinage seul, et ta bouche a dit « ʿoumra ». Que fais-tu ?", choix: ["Une ʿoumra", "Le pèlerinage seul", "Je recommence tout", "Les deux"], bonne: 1, explication: "« وَإِنْ خَالَفَهَا لَفْظُهُ » (Khalīl). Fiche 02." },
      { q: "Mise en situation : Hermine ne sait plus du tout ce qu'elle avait commencé. Que fait-elle ?", choix: ["Elle rentre chez elle", "Elle fait seulement une ʿoumra", "Elle attend l'année suivante", "Elle met l'intention d'un pèlerinage, fait comme si elle réunissait les deux, puis fait une ʿoumra"], bonne: 3, explication: "« وَإِنْ نَسِيَ فَقِرَانٌ وَنَوَى الْحَجَّ وَبَرِئَ مِنْهُ فَقَطْ » (Khalīl). Fiche 07." },
      { q: "Quelle est la meilleure des trois façons ?", choix: ["Le pèlerinage seul", "Réunir la ʿoumra et le pèlerinage", "La ʿoumra d'abord, puis le pèlerinage", "Elles se valent toutes"], bonne: 0, explication: "« وَنُدِبَ إفْرَادٌ » (Khalīl). Fiche 12." },
      { q: "Jusqu'à quand peut-on ajouter un pèlerinage à sa ʿoumra sans que ce soit déconseillé ?", choix: ["Jusqu'au rasage", "Jusqu'à la fin des trajets", "Tant que les sept tours ne sont pas finis", "Jusqu'à ʿArafa"], bonne: 2, explication: "« أَوْ يُرْدِفَهُ بِطَوَافِهَا » (Khalīl). Fiches 13b, 17 et 18." },
      { q: "Quelqu'un a réuni les deux. Combien de fois fait-il les trajets entre Ṣafā et Marwa ?", choix: ["Deux fois", "Une seule fois", "Trois fois", "Il n'en fait pas"], bonne: 1, explication: "« وَتَنْدَرِجُ » (Khalīl) : les gestes de la ʿoumra sont compris dans ceux du pèlerinage. Fiche 16." },
      { q: "Mise en situation : Onésime a commencé son pèlerinage sans s'être rasé après sa ʿoumra. Que lui dis-tu ?", choix: ["« Rase-toi vite »", "« Ta ʿoumra est annulée »", "« Ce n'est rien »", "« Ne te rase plus avant la fin, et tu dois une bête »"], bonne: 3, explication: "« وَحَرُمَ الْحَلْقُ وَأَهْدَى لِتَأْخِيرِهِ » (Khalīl). Fiches 19 et 20." },
      { q: "Qui est dispensé de la bête des deuxième et troisième façons ?", choix: ["Celui qui habite La Mecque pour de bon", "Celui qui y séjourne depuis un an", "Celui qui y est né et vit ailleurs", "Celui qui vient de très loin"], bonne: 0, explication: "« وَشَرْطُ دَمِهِمَا عَدَمُ إقَامَةٍ بِمَكَّةَ » (Khalīl). Fiches 21b à 24." },
      { q: "Une ʿoumra en chawwâl, un retour chez soi, puis le pèlerinage la même année. Que doit-on ?", choix: ["Une bête", "Deux bêtes", "Rien", "Une compensation"], bonne: 2, explication: "« وَلِلتَّمَتُّعِ عَدَمُ عَوْدِهِ لِبَلَدِهِ » (Khalīl). Fiche 27." },
      { q: "Mise en situation : Lazare finit sa ʿoumra en chawwâl et veut sacrifier sa bête tout de suite, avant le pèlerinage. Que lui dit-on ?", choix: ["« Vas-y, c'est fait »", "« Réserve-la, mais attends le jour de la fête »", "« Tu n'en dois pas »", "« Il en faut deux »"], bonne: 1, explication: "« وَدَمُ التَّمَتُّعِ يَجِبُ بِإِحْرَامِ الْحَجِّ وَأَجْزَأَ قَبْلَهُ » (Khalīl) : ce qui suffit avant, c'est de la marquer. Fiche 32." }
    ],
    verification: "verifie"
  },
  /* Unité 374 — haj-01-06-01 à -07 : les sept tours de la Kaʿba, et leurs premières conditions */
  {
    id: "haj-01-06-01",
    kitab: "haj", bab: "01", fasl: "06", ordre: 1,
    titre: "Deuxième pilier : sept tours autour de la Kaʿba",
    titre_ar: "ثُمَّ الطَّوَافُ لَهُمَا سَبْعًا",
    objectif: "Savoir combien de tours faire autour de la Kaʿba, et d'où partir.",
    matn: "ثُمَّ الطَّوَافُ لَهُمَا سَبْعًا",
    regle_pratique: "Fais sept tours complets de la Kaʿba, ni plus ni moins, en partant de la Pierre noire et en revenant à elle. C'est un pilier du pèlerinage comme de la ʿoumra : s'il manque même un morceau de tour, aucune bête ne le remplace.",
    qualification: {
      hukm: "fard",
      nature: "rukn",
      effet_si_omis: "S'il manque un tour, ou une partie, on revient le faire, même de son pays. Si l'on n'est pas parti de la Pierre noire, on complète jusqu'à elle ; rentré chez soi, on doit une bête pour cela."
    },
    explication: "Voilà le cœur de tout. On a parlé d'intentions, de lieux, de conditions ; maintenant, on marche. Sept fois. Pourquoi être si strict sur le nombre ? Ibn al-Qāsim avait d'abord été plus doux : un tour ou deux oubliés, une fois rentré au pays, on laissait passer. Puis il a changé d'avis et suivi Mālik : on revient. Mais ne tombe pas dans l'autre excès. Certains livres conseillent de reculer de trois pas, de se placer au millimètre devant la Pierre. Ibn Farḥoūn appelle cela une gêne que personne ne t'impose. Pars de la Pierre, reviens à la Pierre, compte jusqu'à sept. C'est tout.",
    aqwal: [
      { auteur: "Mālik (par Ibn al-Mawwāz, cité par al-Ḥaṭṭāb)", avis: "Celui qui se souvient d'un tour manquant revient le faire, même de son pays ; de même s'il a un doute.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (premier avis, par al-Ḥaṭṭāb)", avis: "Il passait sur un tour ou deux pour celui qui était rentré chez lui ; il a ensuite suivi Mālik.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Partir de la Pierre noire est une sunna ; si l'on y manque, une bête répare.", statut: "non_precise" },
      { auteur: "Ibn Farḥoūn (par al-Ḥaṭṭāb)", avis: "L'école n'impose pas de position précise devant la Pierre : on veille seulement à partir d'elle.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : sept tours sont une condition, et « وَابْتِدَاؤُهُ مِنْ الْحَجَرِ الْأَسْوَدِ وَاجِبٌ », partir de la Pierre noire est obligatoire (al-Dardīr).",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, partir de la Pierre noire est obligatoire, même si des auteurs disent « sunna » : la définition de l'obligatoire s'y applique. Il refuse aussi l'idée qu'un petit morceau de tour manquant soit sans importance.",
    tanbihat: [
      "Celui qui est parti d'un peu plus loin que la Pierre, avant la porte, et a terminé ses sept tours au même endroit, a bien fait (al-Ḥaṭṭāb).",
      "Celui qui en a fait huit par distraction s'arrête et prie ses deux rakʿas : le tour en trop ne compte pas (al-Bājī, par al-Dasūqī)."
    ],
    divergences: [
      "Partir de la Pierre noire : Khalīl, dans ses Manāsik, et Sanad disent « sunna ». Al-Ḥaṭṭāb et al-Dardīr disent « obligatoire ». Le résultat est le même : une bête pour celui qui est rentré sans l'avoir fait."
    ],
    exemple: "Hélène a noué sept fils de laine à son poignet. À chaque passage devant la Pierre noire, elle en rabat un. Rouge. Jaune. Vert. Au cinquième, la foule l'emporte, elle perd sa sœur, la retrouve, rit, pleure un peu. « On en est à combien ? » crie sa sœur. Hélène lève le bras. Deux fils pendent encore. « Deux ! » « Tu es sûre ? » « La laine est sûre. » Et elles repartent, serrées l'une contre l'autre, dans le grand cercle qui tourne.",
    erreurs_frequentes: [
      "S'arrêter avant d'être revenu à la hauteur de la Pierre noire, au septième tour.",
      "Bloquer la foule pour se placer exactement devant la Pierre."
    ],
    termes: [
      { ar: "طَوَاف", translit: "ṭawâf", def: "Les sept tours que l'on fait autour de la Kaʿba." },
      { ar: "شَوْط", translit: "chawt", def: "Un tour complet de la Kaʿba, ou un trajet entre Ṣafā et Marwa." },
      { ar: "الْحَجَرُ الْأَسْوَدُ", translit: "al-hajarou l-aswad", def: "La Pierre noire, placée dans un angle de la Kaʿba : chaque tour part d'elle et se termine à elle." },
      { ar: "رُكْن", translit: "roukn", def: "Pilier : partie constitutive d'un acte, à l'intérieur de celui-ci, au contraire de la condition." }
    ],
    quiz: [
      { q: "Combien de tours, et à partir d'où ?", choix: ["Sept, en partant de la Pierre noire", "Sept, en partant de la porte", "Trois, en partant de la Pierre noire", "Autant que l'on veut"], bonne: 0, explication: "« وَابْتِدَاؤُهُ مِنْ الْحَجَرِ الْأَسْوَدِ وَاجِبٌ » (al-Dardīr)." },
      { q: "Il manque un tour au grand tour obligatoire. Une bête peut-elle le remplacer ?", choix: ["Oui", "Oui, si l'on est loin", "Oui, avec un jeûne", "Non, on revient le faire"], bonne: 3, explication: "« وَلَمْ يَنُبْ عَنْهُ الدَّمُ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Hélène est partie d'un autre angle de la Kaʿba, sans le savoir, et s'est arrêtée à ce même angle au septième tour. Elle s'en aperçoit aussitôt. Que fait-elle ?", choix: ["Elle refait sept tours", "Rien", "Elle continue jusqu'à la Pierre noire", "Elle sacrifie une bête"], bonne: 2, explication: "« لَغَا مَا قَبْلَ الْحَجَرِ وَأَتَمَّ إلَيْهِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "64–67" },
    alertes: [
      "Texte de Mawāhib (569/1173) : « وَلَا يُجْزِي لِاسْتِيفَاءِ أَشْوَاطِهِ » (« il ne suffit pas, parce que l'on complète ses tours ») ; lire « إلَّا بِاسْتِيفَاءِ », « il ne suffit que si l'on complète ses tours », d'après la suite (n° 2254). Le sens s'inverse.",
      "Texte de Mawāhib (569/1173) : « فَإِذَا فَرَغَ مِنْ سَعْيِهِ » (« quand il a fini ses trajets ») ; lire « سُبْعِهِ », « ses sept tours » : al-Ḥaṭṭāb explique lui-même ce mot à la page suivante (n° 2255). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 30–31 (Shamela 21604, pages 580–581) ; témoins : al-Kharashī (91/667) ; al-Mawwāq (21611/1160–1161) ; ʿUlaysh (21614/764–765) ; at-Tawḍīḥ (14442/1067–1068)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-02",
    kitab: "haj", bab: "01", fasl: "06", ordre: 2,
    titre: "Il faut être pur, et être couvert",
    titre_ar: "بِالطُّهْرَيْنِ وَالسَّتْرِ",
    objectif: "Savoir dans quel état on doit être pour faire les tours.",
    matn: "بِالطُّهْرَيْنِ وَالسَّتْرِ",
    regle_pratique: "Pour tourner autour de la Kaʿba, prépare-toi comme pour la prière : fais tes ablutions, porte des vêtements propres de toute impureté, et couvre ton corps. Une différence avec la prière : tu as le droit de parler.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sans ablutions, les tours ne comptent pas, même par oubli : on revient les faire. Une impureté sur soi, que l'on n'a remarquée qu'après, n'oblige pas à les refaire."
    },
    explication: "Le Prophète a comparé ces tours à une prière. C'est une prière qui marche. Alors on y entre comme dans une prière : lavé, propre, couvert. Si tu découvres, une fois rentré, que tu n'avais pas tes ablutions, il faut revenir : ce n'est pas une punition, c'est que la porte n'avait jamais été ouverte. Pour une tache d'impureté que tu ignorais, l'école est plus douce, comme pour la prière. Et la parole ? Permise. On peut dire « attends-moi », « donne-moi la main ». Mālik aimait pourtant que l'on parle peu. On ne bavarde pas, quand on tourne autour de la maison de Dieu.",
    aqwal: [
      { auteur: "L'école (par al-Ḥaṭṭāb)", avis: "Celui qui a tourné sans ablutions, exprès, par ignorance ou par oubli, n'a pas fait ses tours ; il revient, même de son pays.", statut: "non_precise" },
      { auteur: "al-Moughīra (par at-Tawḍīḥ)", avis: "Il les refait tant qu'il est à La Mecque ; rentré chez lui, c'est valable.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Celui qui remarque une impureté après ses tours ne les refait pas ; il change de vêtement et prie ses deux rakʿas.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Ḥaṭṭāb)", avis: "Deux avis sur celui qui a tourné en sachant qu'il portait une impureté. Al-Ḥaṭṭāb : le plus juste est qu'il refait ses tours.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « طَهَارَةِ الْحَدَثِ وَالْخَبَثِ », être en état d'ablutions et sans impureté, et couvrir son corps, sont des conditions des tours (al-Dardīr).",
    tarjih_hattab: "Une femme a tourné avec les cheveux ou les pieds découverts : pour l'école, ses tours sont valables, contrairement à ce que dit an-Nawawī. Ibn Mouʿallā lui conseille de les refaire si elle peut ; al-Ḥaṭṭāb pense que ce n'est même pas recommandé.",
    tanbihat: [
      "Manger et boire pendant les tours est déconseillé, sauf si l'on a vraiment soif (al-Ḥaṭṭāb).",
      "Celui qui doute de ses ablutions pendant ses tours, puis se rend compte qu'il les avait, ne refait rien (al-Dardīr)."
    ],
    divergences: [],
    exemple: "Devant le robinet, Maurice compte ses doigts mouillés. « Encore ? dit son neveu. Tu les as faites à l'hôtel ! » « J'ai un doute. » « Tu as toujours un doute. » « Oui, dit Maurice, et l'eau est gratuite. » Il se sèche, vérifie son épaule, secoue le tissu blanc comme une nappe. Le neveu soupire, puis remonte sa propre manche, l'air de rien, et tourne le robinet. Ils entrent ensemble. « Et on a le droit de parler ? » « On a le droit », dit Maurice. Et ni l'un ni l'autre ne dit plus un mot.",
    erreurs_frequentes: [
      "Croire que, puisqu'on a le droit de parler, on n'a pas besoin d'ablutions.",
      "Refaire tous ses tours pour une petite tache découverte après."
    ],
    termes: [
      { ar: "طَوَاف", translit: "ṭawâf", def: "Les sept tours que l'on fait autour de la Kaʿba." },
      { ar: "حَدَث", translit: "hadath", def: "Ce qui annule les ablutions (vent, urine…) ; ici, tout annulatif des ablutions." },
      { ar: "عَوْرَة", translit: "ʿawra", def: "Parties du corps qu'on doit couvrir ; les découvrir devant autrui est interdit." }
    ],
    quiz: [
      { q: "Quelle est la différence entre ces tours et la prière ?", choix: ["On peut les faire sans ablutions", "On peut y parler", "On peut les faire découvert", "On peut les faire en dormant"], bonne: 1, explication: "« إلَّا أَنَّهُ يُبَاحُ فِيهِ الْكَلَامُ » (al-Kharashī)." },
      { q: "Quelqu'un a fait le grand tour sans ablutions, par oubli. Rentré chez lui, il s'en souvient. Que dit l'école ?", choix: ["Il revient le faire", "C'est pardonné", "Il offre une bête et c'est tout", "Il jeûne"], bonne: 0, explication: "« لَمْ يَصِحَّ طَوَافُهُ وَرَجَعَ إلَى ذَلِكَ مِنْ بَلَدِهِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : après ses sept tours, avant de prier, Maurice voit une tache d'impureté sur son tissu. Il ne savait pas. Que fait-il ?", choix: ["Il refait ses tours", "Il rentre chez lui", "Il sacrifie une bête", "Il change de vêtement et prie ses deux rakʿas"], bonne: 3, explication: "« وَيَقْلَعُ الثَّوْبَ وَيُصَلِّي الرَّكْعَتَيْنِ بِثَوْبٍ طَاهِرٍ » (Ibn al-Qāsim, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "67–68" },
    alertes: [
      "Mawāhib et al-Kharashī écrivent « وَالسِّتْرِ » ; nous gardons « وَالسَّتْرِ », comme al-Dardīr. Même sens (n° 2140).",
      "Texte de Mawāhib (569/1176) : « الْأَلِفُ وَاللَّامُ … لِلْعَبْدِ » (« pour l'esclave ») ; lire « لِلْعَهْدِ », « ces mots renvoient à ce que l'on connaît déjà », dans le livre de la prière (al-Kharashī, 91/668) (n° 2256). Le sens change.",
      "Celle qui a tourné alors qu'elle avait ses règles, ou celui qui a fait depuis d'autres tours en plus : ces cas viennent plus loin dans le livre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 31 (Shamela 21604, page 581) ; témoins : al-Kharashī et al-ʿAdawī (91/667–668) ; al-Mawwāq (21611/1161–1162) ; ʿUlaysh (21614/765) ; at-Tawḍīḥ (14442/1060–1061)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-03",
    kitab: "haj", bab: "01", fasl: "06", ordre: 3,
    titre: "Si l'on perd ses ablutions, on recommence depuis le début",
    titre_ar: "وَبَطَلَ بِحَدَثٍ بِنَاءٌ",
    objectif: "Savoir que faire si l'on perd ses ablutions au milieu des tours.",
    matn: "وَبَطَلَ بِحَدَثٍ بِنَاءٌ",
    regle_pratique: "Tu perds tes ablutions au milieu de tes sept tours ? Sors les refaire, puis recommence depuis le premier tour : ceux d'avant ne comptent plus. Si c'étaient des tours en plus, non obligatoires, tu n'es pas tenu de les refaire.",
    qualification: {
      hukm: "wajib",
      nature: "mubtil",
      effet_si_omis: "Celui qui reprend là où il s'était arrêté est comme quelqu'un qui n'a pas fait ses tours."
    },
    explication: "Tu en étais au sixième. Il en restait un, un seul ! Et voilà. On a envie de négocier : « Je me lave vite, et je fais le dernier. » L'école répond non, gentiment. Pense encore à la prière : si tu perds tes ablutions à la dernière rakʿa, tu ne reviens pas faire « juste la dernière ». Les tours forment un seul bloc. Même après le septième, tant que tu n'as pas prié les deux rakʿas qui suivent, le bloc n'est pas refermé. Une consolation : pour les trajets entre Ṣafā et Marwa, c'est différent. Les ablutions y sont conseillées, pas obligatoires. Une fois là-bas, tu peux souffler.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "S'il reprend là où il en était, c'est comme s'il n'avait pas fait ses tours.", statut: "mashhur" },
      { auteur: "Mālik (par Ibn Ḥabīb, cité par al-Ḥaṭṭāb)", avis: "Il refait ses ablutions et reprend là où il en était. Ibn Yoūnous juge ce récit faible.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَجَبَ اسْتِئْنَافُ الطَّوَافِ إنْ كَانَ وَاجِبًا », il faut recommencer ses tours s'ils sont obligatoires, ou si on les faisait en plus et que l'on a perdu ses ablutions exprès (al-Dardīr). « وَهُوَ الْمُعْتَمَدُ », c'est l'avis retenu (al-Dasūqī).",
    tarjih_hattab: "Quelqu'un avait repris au milieu, puis apprend qu'il devait recommencer. Al-Ḥaṭṭāb pense qu'il peut compter les tours faits depuis ses nouvelles ablutions, et compléter jusqu'à sept.",
    tanbihat: [
      "Ablutions perdues après les sept tours, mais avant les deux rakʿas : on refait aussi les tours. Celui qui a seulement prié, fait ses trajets, et se trouve déjà loin de La Mecque, prie là où il est et envoie une bête (Ibn Yoūnous, par al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "« Sixième ! » annonce Théodore. Puis il devient tout rouge, et s'arrête. Sa femme comprend avant qu'il ait parlé. « Oh non. » « Si. » « Il en restait un ! » Il regarde la Kaʿba, puis la sortie, puis le monde entre les deux. « Je reviens faire le septième. » « Non. Tu reviens faire le premier. » Théodore ferme les yeux. Il a mal aux pieds. Il a soixante ans. Quand il les rouvre, elle a déjà attrapé sa main. « Je recommence avec toi, dit-elle. Je n'étais pas pressée de finir. »",
    erreurs_frequentes: [
      "Reprendre au tour où l'on s'était arrêté.",
      "Continuer sans rien dire, parce qu'il ne reste qu'un tour."
    ],
    termes: [
      { ar: "حَدَث", translit: "hadath", def: "Ce qui annule les ablutions (vent, urine…) ; ici, tout annulatif des ablutions." },
      { ar: "شَوْط", translit: "chawt", def: "Un tour complet de la Kaʿba, ou un trajet entre Ṣafā et Marwa." },
      { ar: "رَكْعَتَا الطَّوَافِ", translit: "rakʿatâ t-tawâf", def: "Les deux unités de prière que l'on fait après le ṭawâf." },
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." }
    ],
    quiz: [
      { q: "Tu perds tes ablutions au sixième tour obligatoire. Par lequel reprends-tu ?", choix: ["Par le sixième", "Par le septième", "Par le premier", "Je n'ai plus rien à faire"], bonne: 2, explication: "« تَوَضَّأَ وَاسْتَأْنَفَهُ » (al-Ḥaṭṭāb)." },
      { q: "Et si cela arrive pendant les trajets entre Ṣafā et Marwa ?", choix: ["On recommence tout", "Les trajets restent valables sans ablutions", "On sacrifie une bête", "On refait aussi les tours"], bonne: 1, explication: "« فَلَوْ أَتَمَّ سَعْيَهُ، وَهُوَ مُحْدِثٌ أَجْزَأَهُ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : la femme de Théodore faisait sept tours en plus, pour le plaisir. Un vent lui échappe au quatrième. Est-elle obligée de recommencer ?", choix: ["Non", "Oui, tout de suite", "Oui, avant la nuit", "Oui, avec une bête"], bonne: 0, explication: "« وَإِنْ كَانَ تَطَوُّعًا لَمْ يَكُنْ عَلَيْهِ إعَادَتُهُ إلَّا أَنْ يَتَعَمَّدَ الْحَدَثَ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "68–69" },
    alertes: [
      "Al-Dardīr aurait préféré que Khalīl écrive « ces tours sont annulés, et l'on ne reprend pas là où l'on en était » : la phrase actuelle laisse croire que l'on pouvait reprendre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 31 (Shamela 21604, page 581) ; témoins : al-Kharashī et al-ʿAdawī (91/668) ; al-Mawwāq (21611/1162) ; ʿUlaysh (21614/765)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-04",
    kitab: "haj", bab: "01", fasl: "06", ordre: 4,
    titre: "On garde la Kaʿba à sa gauche",
    titre_ar: "وَجَعْلِ الْبَيْتِ عَنْ يَسَارِهِ",
    objectif: "Savoir de quel côté garder la Kaʿba.",
    matn: "وَجَعْلِ الْبَيْتِ عَنْ يَسَارِهِ",
    regle_pratique: "Tourne en gardant la Kaʿba à ta gauche, et marche droit devant toi. Si elle était à ta droite, devant toi ou dans ton dos, ou si tu marchais à reculons, ces tours ne comptent pas.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Ces tours ne comptent pas : on les refait. Pour les tours qui sont un pilier, on revient, même de son pays."
    },
    explication: "Pourquoi à gauche ? Pose la main sur ta poitrine : ton cœur est de ce côté-là. Tu tournes avec le cœur vers la Kaʿba. Al-Qarāfī donne une autre image. La porte de la Kaʿba est comme son visage. En partant de la Pierre noire avec la maison à ta gauche, tu vas à la rencontre de ce visage. De l'autre côté, tu lui tournerais le dos, et l'on ne passe pas ainsi devant quelqu'un de noble. Mais la vraie raison est plus simple : c'est ainsi que le Prophète a tourné, et il a dit : « Prenez de moi vos rites. » Personne, parmi ses compagnons, n'a tourné autrement.",
    aqwal: [
      { auteur: "Mālik (par al-Ḥaṭṭāb)", avis: "C'est une condition : sans elle, c'est comme si l'on n'avait pas fait ses tours.", statut: "non_precise" },
      { auteur: "L'école (par al-Kharashī)", avis: "Celui qui l'a fait à l'envers revient, même de son pays.", statut: "mashhur" },
      { auteur: "Avis rapporté par at-Tawḍīḥ, sans attribution", avis: "Rentré chez lui, il n'a rien à refaire. Khalīl trouve cela peu convaincant.", statut: "non_precise" },
      { auteur: "Aboū Ḥanīfa (par al-Ḥaṭṭāb)", avis: "C'est une sunna ; celui qui est rentré sans l'avoir suivie doit une bête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : si la Kaʿba était à sa droite, devant lui ou dans son dos, « لَمْ يَجْزِهِ », cela ne suffit pas ; il faut aussi marcher vers l'avant (al-Dardīr).",
    tarjih_hattab: "Celui qui garde la Kaʿba à sa gauche mais marche à reculons : al-Ḥaṭṭāb pense que ses tours ne comptent pas.",
    tanbihat: [],
    divergences: [],
    exemple: "Lydie a dessiné une flèche au stylo sur la main gauche de son fils. « Celle-là, toujours du côté de la Kaʿba. » Il a neuf ans, il prend cela très au sérieux. Au deuxième tour, il aperçoit son oncle derrière eux, se retourne, veut marcher à reculons pour lui faire des grimaces. « La flèche ! » dit Lydie. Il regarde sa main, se remet dans le bon sens. Un peu plus loin, il chuchote : « Pourquoi à gauche ? » Lydie prend sa main, la pose sur sa petite poitrine. « Écoute », dit-elle.",
    erreurs_frequentes: [
      "Se retourner et marcher à reculons pour attendre quelqu'un ou prendre une photo.",
      "Avancer de côté, le visage tourné vers la Kaʿba, sur une partie du tour."
    ],
    termes: [
      { ar: "طَوَاف", translit: "ṭawâf", def: "Les sept tours que l'on fait autour de la Kaʿba." },
      { ar: "الْحَجَرُ الْأَسْوَدُ", translit: "al-hajarou l-aswad", def: "La Pierre noire, placée dans un angle de la Kaʿba : chaque tour part d'elle et se termine à elle." }
    ],
    quiz: [
      { q: "De quel côté garde-t-on la Kaʿba ?", choix: ["À droite", "Devant soi", "Peu importe", "À gauche"], bonne: 3, explication: "« أَنْ يَجْعَلَ الْبَيْتَ عَلَى يَسَارِهِ » (al-Ḥaṭṭāb)." },
      { q: "Quelle sagesse al-Ḥaṭṭāb y voit-il ?", choix: ["C'est plus rapide", "Le cœur est ainsi du côté de la Kaʿba", "On voit mieux la foule", "On se fatigue moins"], bonne: 1, explication: "« لِيَكُونَ قَلْبُهُ إلَى جِهَةِ الْبَيْتِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le fils de Lydie a fait la moitié d'un tour à reculons, la Kaʿba bien à sa gauche. Cette moitié compte-t-elle ?", choix: ["Oui, elle était à gauche", "Oui, il est petit", "Non : il faut marcher vers l'avant", "Oui, s'il paie une aumône"], bonne: 2, explication: "« رَجَعَ الْقَهْقَرَى … لَمْ يَجْزِهِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "69–70" },
    alertes: [
      "Mawāhib et al-Mawwāq écrivent « وَجَعَلَ الْبَيْتَ » ; nous gardons « وَجَعْلِ », à la suite des autres conditions, comme al-Dardīr (n° 2141).",
      "Texte d'al-Dardīr (21604/581) : « رَجَعَ الْقَهْقَرَى مِنْ الْأَسْوَدِ الْيَمَانِي » ; il manque « إلَى », « à reculons, de la Pierre noire vers l'angle yéménite » (569/1179) (n° 2257).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 31 (Shamela 21604, page 581) ; témoins : al-Kharashī et al-ʿAdawī (91/668) ; al-Mawwāq (21611/1163–1164) ; ʿUlaysh (21614/765–766) ; at-Tawḍīḥ (14442/1067)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-05",
    kitab: "haj", bab: "01", fasl: "06", ordre: 5,
    titre: "Tout le corps passe en dehors du petit rebord de la Kaʿba",
    titre_ar: "وَخُرُوجِ كُلِّ الْبَدَنِ عَنْ الشَّاذَرْوَانِ",
    objectif: "Savoir où passer quand on marche tout près du mur de la Kaʿba.",
    matn: "وَخُرُوجِ كُلِّ الْبَدَنِ عَنْ الشَّاذَرْوَانِ",
    regle_pratique: "Au pied du mur de la Kaʿba, il y a un petit rebord. Ne marche pas dessus, et garde tout ton corps en dehors, bras compris. Il compte comme un morceau de la Kaʿba, et l'on tourne autour d'elle, pas dedans.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "On refait ces tours tant que l'on est à La Mecque. Si l'on s'en souvient une fois loin, al-Ḥaṭṭāb pense que l'on n'est pas obligé de revenir, à cause du désaccord sur ce rebord."
    },
    explication: "Selon les savants que Khalīl a suivis, les gens de Qouraych, en rebâtissant la Kaʿba, ont fait le mur un peu plus étroit que les fondations. Il est resté ce rebord : le châdharwân. D'où l'idée : si tu passes par-dessus, une partie de toi traverse la maison. Al-Ḥaṭṭāb consacre des pages à ce petit bout de pierre, car d'autres savants ne sont pas du tout d'accord. Ibn Rouchayd s'étonne : aucun compagnon du Prophète n'en a jamais parlé ! Al-Ḥaṭṭāb choisit la prudence, sans dramatiser. Évite-le. Si tu ne l'as pas fait, recommence tant que tu es là. Et si tu es déjà loin, n'en perds pas le sommeil.",
    aqwal: [
      { auteur: "Sanad, Ibn Shās, et ceux qui les suivent (par al-Ḥaṭṭāb)", avis: "Ce rebord fait partie de la Kaʿba : on n'y marche pas.", statut: "non_precise" },
      { auteur: "Ibn Rouchayd, al-Qabbāb et Ibn Farḥoūn (par al-Ḥaṭṭāb)", avis: "Il n'en fait pas partie.", statut: "non_precise" },
      { auteur: "Aboū Ḥanīfa (par al-Ḥaṭṭāb)", avis: "On peut tourner en marchant dessus.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَهُوَ مِنْ أَصْلِ الْبَيْتِ », il fait partie de la Kaʿba ; celui qui y pose parfois le pied n'a pas fait des tours valables (al-Dardīr). Al-Dasūqī : c'est l'avis de la plupart, et il reprend la conclusion d'al-Ḥaṭṭāb pour celui qui est déjà loin.",
    tarjih_hattab: "Al-Ḥaṭṭāb résume : le désaccord est grand ; on doit éviter ce rebord ; si on ne l'a pas fait, on recommence tant que l'on est à La Mecque ; une fois loin, il convient de ne pas obliger à revenir.",
    tanbihat: [],
    divergences: [
      "Al-Dardīr dit seulement que ces tours ne sont pas valables. Al-Ḥaṭṭāb, repris par al-Dasūqī et ʿUlaysh, dispense du retour celui qui est déjà loin."
    ],
    exemple: "Il y a tellement de monde que Gérald finit collé au mur. C'est inespéré : la Kaʿba, là, sous sa joue presque. Il tend la main pour la laisser glisser le long de la pierre en marchant. Quelqu'un lui touche le coude. Une vieille dame, minuscule, lui montre le bas du mur, puis son bras tendu. « Vous êtes à moitié dedans », dit-elle. Gérald retire sa main comme d'une plaque chaude. « Je voulais juste... » « Je sais, dit-elle. Moi aussi. » Et ils s'écartent tous les deux, d'un pas.",
    erreurs_frequentes: [
      "Avancer en laissant sa main traîner sur le mur, au-dessus du rebord.",
      "Croire que l'on a perdu son pèlerinage à cause d'un pas sur ce rebord, il y a des années."
    ],
    termes: [
      { ar: "الشَّاذَرْوَانُ", translit: "ach-châdharwân", def: "Petit rebord bâti au pied du mur de la Kaʿba." },
      { ar: "طَوَاف", translit: "ṭawâf", def: "Les sept tours que l'on fait autour de la Kaʿba." }
    ],
    quiz: [
      { q: "Pourquoi évite-t-on ce petit rebord ?", choix: ["Parce qu'il compte comme un morceau de la Kaʿba", "Parce qu'il glisse", "Parce qu'il est réservé aux gardiens", "Parce qu'il est sale"], bonne: 0, explication: "« أَنَّ الشَّاذَرْوَانَ مِنْ الْبَيْتِ » (al-Ḥaṭṭāb)." },
      { q: "Les savants de l'école sont-ils tous d'accord là-dessus ?", choix: ["Oui, tous", "Oui, sauf un", "Personne n'en parle", "Non, et le désaccord est grand"], bonne: 3, explication: "« فَقَدْ كَثُرَ الِاضْطِرَابُ فِي الشَّاذَرْوَانِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : rentré chez lui depuis un mois, Gérald se souvient qu'il a marché un moment sur ce rebord. Que dit al-Ḥaṭṭāb ?", choix: ["Il doit revenir", "Il convient de ne pas l'obliger à revenir", "Son pèlerinage est nul", "Il doit deux bêtes"], bonne: 1, explication: "« فَيَنْبَغِي أَنْ لَا يُلْزَمَ بِالرُّجُوعِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "70–71" },
    alertes: [
      "Mawāhib et al-Mawwāq écrivent « وَخُرُوجُ » ; nous gardons « وَخُرُوجِ », à la suite des autres conditions (n° 2141).",
      "Texte de Mawāhib (569/1179) : « فَلَا يَمْشِي عَلَى شَاذٍّ رُوَاتِهِ » (« sur le plus rare de ses transmetteurs ») ; lire « عَلَى شَاذَرْوَانِهِ », « sur son rebord » (569/1181) (n° 2258). Le sens change.",
      "Texte d'al-Mawwāq (21611/1164) : cette condition y est attribuée à Ibn Rushd ; ce sont les mots d'Ibn Shās (569/1181) (n° 2259). Un nom a été pris pour un autre.",
      "Textes d'al-ʿAdawī (91/668) et de ʿUlaysh (21614/766) : « ابْنُ رُشْدٍ » ; lire « ابْنُ رُشَيْدٍ », Ibn Rouchayd, comme Mawāhib (569/1179) (n° 2260). Un nom a été pris pour un autre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 31 (Shamela 21604, page 581) ; témoins : al-Kharashī et al-ʿAdawī (91/668–669) ; al-Mawwāq (21611/1164) ; ʿUlaysh (21614/766) ; at-Tawḍīḥ (14442/1068)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-06",
    kitab: "haj", bab: "01", fasl: "06", ordre: 6,
    titre: "Et en dehors du Ḥijr, le demi-cercle à côté d'elle",
    titre_ar: "وَسِتَّةِ أَذْرُعٍ مِنْ الْحِجْرِ",
    objectif: "Savoir si l'on peut couper par le demi-cercle, à côté de la Kaʿba.",
    matn: "وَسِتَّةِ أَذْرُعٍ مِنْ الْحِجْرِ",
    regle_pratique: "À côté de la Kaʿba, il y a un muret en demi-cercle : le Ḥijr. Fais toujours tes tours en passant derrière ce muret, jamais à l'intérieur. Un tour qui coupe par là ne compte pas.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Ce que l'on a tourné à l'intérieur ne compte pas : on le refait. Pour des tours qui sont un pilier, on revient, même de son pays."
    },
    explication: "C'est tentant : il y a une ouverture d'un côté, une autre en face, et un raccourci entre les deux. Mais regarde bien ce que tu traverses. Quand Qouraych a rebâti la Kaʿba, elle a laissé une partie de la maison de ce côté-là. En coupant, tu passes donc à travers. Khalīl est précis : une partie seulement est de la Kaʿba, six coudées. Alors, au-delà, on pourrait ? C'est ici qu'al-Ḥaṭṭāb nous donne une belle leçon. Il avait suivi Khalīl dans un livre précédent, puis il a changé d'avis, et il le dit lui-même. Le Prophète est passé derrière tout le demi-cercle, et il a dit de faire comme lui.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "Ce que l'on tourne à l'intérieur du Ḥijr ne compte pas ; celui qui s'en souvient dans son pays revient.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Passer par-dessus le muret, tout au bout, suffirait, car ce n'est plus la Kaʿba ; mais ce n'est pas bien de le faire.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Marcher sur le muret du Ḥijr ne compte pas non plus.", statut: "non_precise" },
      { auteur: "al-Dardīr", avis: "Il faut passer en dehors du Ḥijr tout entier.", statut: "rajih" },
      { auteur: "Aboū Ḥanīfa (par al-Ḥaṭṭāb)", avis: "Tourner à l'intérieur suffit ; il est recommandé de refaire.", statut: "non_precise" }
    ],
    muatamad: "Confirmé, contre la lettre de Khalīl qui dit « six coudées » : « وَالرَّاجِحُ أَنَّهُ لَا بُدَّ مِنْ الْخُرُوجِ عَنْ جَمِيعِ الْحِجْرِ », le plus fort est qu'il faut passer en dehors du Ḥijr tout entier (al-Dardīr). Al-ʿAdawī et al-Dasūqī disent de même.",
    tarjih_hattab: "Al-Ḥaṭṭāb revient sur ce qu'il avait écrit : on passe derrière tout le Ḥijr. Celui qui a tourné au-delà des six coudées refait ses tours s'il est à La Mecque ; rentré chez lui, il convient de ne pas l'obliger à revenir.",
    tanbihat: [
      "Les tours faits correctement avant restent comptés : on ne refait que ce qui a été tourné à l'intérieur (al-Moudawwana, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Khalīl, d'après al-Lakhmī, demande de passer au-delà de six coudées. Al-Ḥaṭṭāb, al-Dardīr, al-Dasūqī et al-ʿAdawī demandent de passer derrière tout le Ḥijr."
    ],
    exemple: "« Par ici, c'est plus court ! » Edgar a trouvé l'ouverture du muret, il est ravi. Trois personnes le suivent déjà. Arlette reste plantée dehors. « Edgar. Tu tournes autour de quoi, là ? » « De la Kaʿba ! » « Et tu marches où ? » Il regarde ses pieds. Il regarde le muret, d'un côté, de l'autre. « ... Dedans ? » Les trois personnes derrière lui regardent leurs pieds aussi. Tout le monde ressort, à la queue leu leu, un peu penaud. « Ce n'est pas un raccourci, dit Arlette. C'est une maison. »",
    erreurs_frequentes: [
      "Prendre les ouvertures du muret comme un raccourci.",
      "Croire que l'on peut passer dans le fond du Ḥijr, parce que Khalīl parle de six coudées."
    ],
    termes: [
      { ar: "الْحِجْرُ", translit: "al-hijr", def: "L'espace en demi-cercle, entouré d'un muret, à côté de la Kaʿba ; une partie appartenait à la Kaʿba." },
      { ar: "طَوَاف", translit: "ṭawâf", def: "Les sept tours que l'on fait autour de la Kaʿba." },
      { ar: "شَوْط", translit: "chawt", def: "Un tour complet de la Kaʿba, ou un trajet entre Ṣafā et Marwa." }
    ],
    quiz: [
      { q: "Où passe-t-on, quand on arrive au demi-cercle ?", choix: ["Par l'ouverture du milieu", "Sur le muret", "Derrière le muret, en dehors", "Peu importe"], bonne: 2, explication: "« لَا بُدَّ مِنْ الْخُرُوجِ عَنْ جَمِيعِ الْحِجْرِ » (al-Dardīr)." },
      { q: "Pourquoi un tour qui coupe à l'intérieur ne compte-t-il pas ?", choix: ["Parce qu'il est trop court", "Parce qu'on y traverse une partie de la Kaʿba", "Parce que le sol y est différent", "Parce que c'est réservé à la prière"], bonne: 1, explication: "« فَكَأَنَّمَا طَافَ بِبَعْضِ الْبَيْتِ » (al-Lakhmī, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Edgar avait déjà fait quatre tours corrects. Il a coupé par le Ḥijr au cinquième, et s'en rend compte tout de suite. Que fait-il ?", choix: ["Il recommence les cinq", "Il sacrifie une bête", "Il continue comme si de rien n'était", "Il garde ses quatre tours et refait ce qu'il a coupé"], bonne: 3, explication: "« وَيَبْنِي عَلَى مَا طَافَ خَارِجًا مِنْهُ » (al-Moudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "71–74" },
    alertes: [
      "Mawāhib et al-Kharashī écrivent « وَسِتَّةُ » ; nous gardons « وَسِتَّةِ », à la suite des autres conditions (n° 2141).",
      "Texte de ʿUlaysh (21614/766) : « خُرُوجُ كُلِّ الْيَدَيْنِ » (« toutes les mains ») ; lire « كُلِّ الْبَدَنِ », « tout le corps » (al-Dardīr) (n° 2261). Le sens change.",
      "Texte d'al-Mawwāq (21611/1164–1165) : « مَحُوطِ الْحَجَرِ », « أَذْرُعٍ مِنْ الْحَجَرِ » (« la Pierre ») ; lire « الْحِجْرِ », le demi-cercle (al-Dardīr) (n° 2262). Le sens change.",
      "Texte d'al-Dasūqī (21604/582) : « خُرُوجُهُ عَنْ الْحَجِّ » (« sortir du pèlerinage ») ; lire « عَنْ الْحِجْرِ », « passer en dehors du Ḥijr », d'après la suite (n° 2263). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 31–32 (Shamela 21604, pages 581–582) ; témoins : al-Kharashī et al-ʿAdawī (91/669) ; al-Mawwāq (21611/1164–1165) ; ʿUlaysh (21614/766–767) ; at-Tawḍīḥ (14442/1068)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-07",
    kitab: "haj", bab: "01", fasl: "06", ordre: 7,
    titre: "Celui qui a embrassé la Pierre noire se redresse avant d'avancer",
    titre_ar: "وَنَصَبَ الْمُقَبِّلُ قَامَتَهُ",
    objectif: "Savoir comment repartir après avoir embrassé la Pierre noire.",
    matn: "وَنَصَبَ الْمُقَبِّلُ قَامَتَهُ",
    regle_pratique: "Tu viens d'embrasser la Pierre noire, ou de toucher l'angle yéménite ? Garde les pieds sur place, redresse-toi bien droit, et seulement ensuite, avance. N'avance pas penché. Et ne recule pas : tu bousculerais ceux qui sont derrière.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Celui qui a avancé, penché au-dessus du rebord, revient refaire ces quelques pas. S'il s'en rend compte une fois loin de La Mecque, al-Ḥaṭṭāb pense qu'il n'est pas obligé de revenir."
    },
    explication: "C'est la suite logique de la fiche 05. Pour embrasser la Pierre, tu te penches : ta tête passe au-dessus du petit rebord. Si tes pieds avancent pendant ce temps, tu fais un bout de tour avec la tête « dans la maison ». D'où le conseil : embrasse, redresse-toi, marche. Trois temps. Al-Ḥaṭṭāb ajoute aussitôt les critiques, et elles sont savoureuses. « Une chose pareille aurait donc échappé aux compagnons du Prophète ? » demande Ibn Rouchayd. Al-Qabbāb tranche avec bon sens : mieux vaut faire attention ; mais dire que cela annule tout, c'est aller trop loin.",
    aqwal: [
      { auteur: "Khalīl, dans ses Manāsik (par al-Ḥaṭṭāb)", avis: "On ne tourne pas la tête penchée : on garde les pieds en place, on se redresse, puis on avance.", statut: "non_precise" },
      { auteur: "Ibn Rouchayd et Ibn Farḥoūn (par al-Ḥaṭṭāb)", avis: "Il est très invraisemblable que personne n'en ait parlé avant les savants tardifs.", statut: "non_precise" },
      { auteur: "al-Qabbāb (par al-Ḥaṭṭāb)", avis: "Il vaut mieux y faire attention ; mais que cela annule le tour, c'est peu probable.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il se redresse « وُجُوبًا وَكَذَا مُسْتَلِمُ الْيَمَانِي », obligatoirement, et de même celui qui touche l'angle yéménite (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb veut que l'on tienne compte ici du désaccord sur le rebord : celui qui s'en aperçoit une fois loin de La Mecque n'est pas obligé de revenir.",
    tanbihat: [
      "Se redresser ne veut pas dire reculer. Certains font un pas en arrière et gênent ceux qui les suivent : al-Ḥaṭṭāb le signale, d'après Ibn Jamāʿa."
    ],
    divergences: [],
    exemple: "Albert a attendu quarante minutes. Son front touche enfin la Pierre. Une seconde, pas plus. Derrière, on pousse. Sa première idée est de filer, plié en deux, sous les bras des gens. « Debout ! » crie Noëlle, trois mètres plus loin. Elle le lui a fait répéter à l'hôtel, avec l'armoire. Baiser. Debout. Marcher. Il plante ses pieds, se déplie, sent son dos craquer, prend tout le vent de la foule en pleine poitrine. Puis il avance. « Comme avec l'armoire ! » lui crie-t-il. Elle ne l'entend pas. Elle le voit, bien droit. Elle applaudit.",
    erreurs_frequentes: [
      "Repartir plié en deux, pour échapper à la foule.",
      "Reculer d'un pas « pour être sûr », et écraser les pieds de quelqu'un."
    ],
    termes: [
      { ar: "الْحَجَرُ الْأَسْوَدُ", translit: "al-hajarou l-aswad", def: "La Pierre noire, placée dans un angle de la Kaʿba : chaque tour part d'elle et se termine à elle." },
      { ar: "الشَّاذَرْوَانُ", translit: "ach-châdharwân", def: "Petit rebord bâti au pied du mur de la Kaʿba." }
    ],
    quiz: [
      { q: "Que fais-tu juste après avoir embrassé la Pierre noire ?", choix: ["Je me redresse sur place, puis j'avance", "J'avance penché", "Je recule de trois pas", "Je m'assois"], bonne: 0, explication: "« بِأَنْ يَعْتَدِلَ قَائِمًا عَلَى قَدَمَيْهِ ثُمَّ يَطُوفَ » (al-Dardīr)." },
      { q: "Que dit al-Qabbāb de cette précaution ?", choix: ["Elle est inutile", "Elle est interdite", "Elle est préférable, mais l'oublier n'annule sans doute rien", "Elle est réservée aux hommes"], bonne: 2, explication: "« وَالتَّوَقِّي مِنْهُ أَوْلَى، أَمَّا أَنَّ ذَلِكَ مُبْطِلٌ فَبَعِيدٌ » (al-Qabbāb, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : un homme, devant Noëlle, recule d'un grand pas après avoir embrassé la Pierre, « par prudence ». Que faut-il en penser ?", choix: ["Il a raison", "Il gêne les autres, et on ne le lui demande pas", "Il doit reculer de deux pas", "Ses tours sont annulés"], bonne: 1, explication: "« فَرُبَّمَا آذَى مَنْ خَلْفَهُ بِتَأَخُّرِهِ فَلْيَحْذَرْ مِنْ ذَلِكَ » (Ibn Jamāʿa, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "74–75" },
    alertes: [
      "Al-Kharashī écrit « وَنَصْبِ الْمُقْبِلِ » (« celui qui arrive ») ; lire « الْمُقَبِّلُ », « celui qui embrasse », comme al-Dardīr (n° 2142). Le sens change.",
      "Texte d'al-Dardīr (21604/581) : « وَرَأْسُهُ أَوْ يَدُهُ فِي هَوَاءِ الشَّاذَرْوَانِ، وَإِنْ لَمْ يَصِحَّ طَوَافُهُ » (« même si ses tours ne sont pas valables ») ; « وَإِنْ » est en trop : « ses tours ne sont pas valables » (al-Kharashī, 91/669) (n° 2264). Le sens change.",
      "Texte d'al-Mawwāq (21611/1166) : « يَنْتَبِهُ … إلَى مَنْكِبِهِ » (« il fait attention à son épaule ») ; lire « إلَى نُكْتَةٍ », « à un point délicat » (569/1184) (n° 2265). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 31 (Shamela 21604, page 581) ; témoins : al-Kharashī et al-ʿAdawī (91/669) ; al-Mawwāq (21611/1165–1166) ; ʿUlaysh (21614/767) ; at-Tawḍīḥ (14442/1068)."
    ],
    verification: "verifie"
  },
  /* Unité 375 — haj-01-06-08 à -15 : dans la mosquée, à la suite, et quand on est interrompu */
  {
    id: "haj-01-06-08",
    kitab: "haj", bab: "01", fasl: "06", ordre: 8,
    titre: "Les tours se font à l'intérieur de la mosquée",
    titre_ar: "دَاخِلَ الْمَسْجِدِ",
    objectif: "Savoir où l'on a le droit de faire ses tours.",
    matn: "دَاخِلَ الْمَسْجِدِ",
    regle_pratique: "Fais tes sept tours à l'intérieur de la mosquée de La Mecque. Des tours faits en dehors de la mosquée ne comptent pas. Et rapproche-toi de la Kaʿba quand tu le peux sans gêner personne : c'est recommandé.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Des tours faits en dehors de la mosquée ne comptent pas."
    },
    explication: "On pourrait se dire : du moment que je fais le tour de la Kaʿba, peu importe la distance. Eh bien non. Autour d'une ville entière, ce serait encore « tourner autour » ! La mosquée fixe la limite. À l'intérieur, plus on est près, mieux c'est : Sanad compare cela au premier rang dans la prière. Al-Bājī ajoute que les femmes tournent derrière les hommes, comme pour la prière. Reste la question du toit. Al-Ḥaṭṭāb est franc : il n'a trouvé aucun texte de l'école là-dessus. Il pense que cela ne suffit pas ; d'autres écoles l'acceptent. Une réponse honnête, et on voit qu'il l'a cherchée.",
    aqwal: [
      { auteur: "Ibn Rushd (par al-Ḥaṭṭāb)", avis: "Des tours faits hors de la mosquée ne suffisent pas ; là-dessus, aucun désaccord.", statut: "non_precise" },
      { auteur: "al-Ḥaṭṭāb", avis: "Sur le toit de la mosquée, il en va de même à son avis ; il précise n'avoir trouvé aucun texte.", statut: "non_precise" },
      { auteur: "Les écoles d'ach-Chāfiʿī et d'Aboū Ḥanīfa (par al-Ḥaṭṭāb)", avis: "On peut faire ses tours sur le toit de la mosquée.", statut: "non_precise" },
      { auteur: "Sanad (par al-Mawwāq)", avis: "Il est recommandé de se rapprocher de la Kaʿba, comme on recherche le premier rang.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « دَاخِلَ الْمَسْجِدِ », à l'intérieur de la mosquée, est la sixième condition des tours (al-Dardīr).",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, tourner sur le toit revient à tourner dehors. Il le dit avec prudence : c'est son avis, il n'a pas trouvé de texte.",
    tanbihat: [
      "Tourner sous les anciennes galeries de la mosquée, à cause de la foule : ce cas a sa propre fiche, plus loin (fiche 18)."
    ],
    divergences: [],
    exemple: "Germaine tourne tout au bord, loin, là où l'on respire. Son petit-fils lui montre le milieu : « Mamie, là-bas, on touche presque ! » Elle regarde la foule serrée. « Va, toi. Moi, d'ici, je la vois tout entière. » Il hésite. Il fait trois pas vers la Kaʿba, revient, lui reprend le bras. « On se rapproche un peu quand même ? » Un peu, alors. Un mètre par tour. Au septième, Germaine lève la tête : le grand tissu noir est juste là. « Tu as triché », dit-elle. Il sourit : « Un mètre par tour. »",
    erreurs_frequentes: [
      "Croire que l'on peut tourner dans les rues autour de la mosquée quand il y a trop de monde.",
      "Pousser les autres pour se rapprocher : c'est seulement recommandé."
    ],
    termes: [
      { ar: "طَوَاف", translit: "ṭawâf", def: "Les sept tours que l'on fait autour de la Kaʿba." }
    ],
    quiz: [
      { q: "Où fait-on ses sept tours ?", choix: ["Dans les rues voisines, si l'on veut", "N'importe où à La Mecque", "À l'intérieur de la mosquée", "Seulement au premier rang"], bonne: 2, explication: "« فَلَوْ طَافَ خَارِجَهُ لَمْ يُجْزِهِ » (al-Ḥaṭṭāb)." },
      { q: "À quoi Sanad compare-t-il le fait de tourner près de la Kaʿba ?", choix: ["Au premier rang dans la prière", "À un pilier", "À une aumône", "À un jeûne"], bonne: 0, explication: "« الدُّنُوُّ مِنْ الْبَيْتِ كَالصَّفِّ الْأَوَّلِ » (Sanad, par al-Mawwāq)." },
      { q: "Mise en situation : effrayé par la foule, le voisin de Germaine veut faire ses sept tours sur le trottoir, autour de la mosquée. Que lui dis-tu ?", choix: ["C'est mieux ainsi", "C'est valable s'il voit la Kaʿba", "C'est valable avec une bête", "Ces tours ne compteront pas"], bonne: 3, explication: "« مِنْ شُرُوطِ الطَّوَافِ أَنْ يَكُونَ دَاخِلَ الْمَسْجِدِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "75" },
    alertes: [
      "Le texte parle de la mosquée de l'époque et de son toit. Il ne dit rien des étages d'aujourd'hui : cette fiche ne tranche pas ce point.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 31–32 (Shamela 21604, pages 581–582) ; témoins : al-Kharashī et al-ʿAdawī (91/669) ; al-Mawwāq (21611/1166) ; ʿUlaysh (21614/767) ; at-Tawḍīḥ (14442/1069)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-09",
    kitab: "haj", bab: "01", fasl: "06", ordre: 9,
    titre: "Et à la suite, sans longue pause",
    titre_ar: "وَوِلَاءً",
    objectif: "Savoir si l'on peut faire une pause entre les tours.",
    matn: "وَوِلَاءً",
    regle_pratique: "Fais tes sept tours à la suite. Une petite pause ne casse rien. Une longue pause sans raison t'oblige à tout recommencer ; avec une vraie raison, tu reprends où tu en étais, si tu as gardé tes ablutions.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Après une longue pause sans raison, on recommence les sept tours. Une courte pause ne les annule pas."
    },
    explication: "Les sept tours sont comme une phrase. Tu peux reprendre ton souffle au milieu ; si tu pars déjeuner entre deux mots, il faut la redire depuis le début. Le mot important est donc « longue ». S'arrêter un instant pour attendre sa femme, boire parce qu'on a soif, ramasser un objet au bout de la mosquée : al-Ḥaṭṭāb rassure, les tours restent bons. Mais ce n'est pas une invitation à flâner. S'arrêter pour bavarder, dit Ibn Ḥabīb, c'est plus gênant que de parler en marchant. Et Sanad conseille, si l'on a fait une petite pause sans raison, de recommencer. Conseil, pas obligation.",
    aqwal: [
      { auteur: "Ibn Bachīr (par al-Ḥaṭṭāb)", avis: "On ne sépare pas les tours ; sinon on recommence, sauf nécessité, comme la prière obligatoire qui commence.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Une petite pause est sans conséquence ; une pause justifiée aussi, si l'on a gardé ses ablutions.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "La petite pause n'annule rien ; sans raison, elle est déconseillée, et mieux vaut alors recommencer.", statut: "non_precise" },
      { auteur: "Mālik (al-Mawwāziyya, par al-Ḥaṭṭāb)", avis: "Pas de mal à boire de l'eau pendant les tours, pour celui qui a soif.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لَا يُفَرِّقُ بَيْنَ أَجْزَائِهِ وَإِلَّا ابْتَدَأَ », on ne coupe pas ses tours, sinon on recommence ; une petite pause ne fait rien, même sans raison (al-Dardīr).",
    tarjih_hattab: "Celui qui s'arrête un instant pendant ses tours, ou qui va prendre un objet oublié au bout de la mosquée, ne les annule pas.",
    tanbihat: [
      "La même suite est demandée entre les tours, les deux rakʿas et les trajets entre Ṣafā et Marwa (al-Lakhmī, par al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "« Stop, dit Félix. J'ai un caillou dans la chaussette. » « On n'a pas le droit de s'arrêter ! » souffle sa femme. Ils s'arrêtent quand même, une main contre un pilier. Pas de caillou. Un pli. Elle s'agite : « On doit tout refaire, tu crois ? » Un vieux monsieur, assis là, un Coran sur les genoux, a tout entendu. « Trente secondes, dit-il sans lever les yeux. Pour un pli de chaussette, Dieu ne fait pas d'histoires. » Félix remet son pied par terre. « Quatrième », dit-il. Et ils se glissent de nouveau dans le courant.",
    erreurs_frequentes: [
      "Recommencer ses sept tours parce qu'on s'est arrêté une minute.",
      "Faire quatre tours le matin et trois l'après-midi, sans raison."
    ],
    termes: [
      { ar: "شَوْط", translit: "chawt", def: "Un tour complet de la Kaʿba, ou un trajet entre Ṣafā et Marwa." },
      { ar: "طَوَاف", translit: "ṭawâf", def: "Les sept tours que l'on fait autour de la Kaʿba." }
    ],
    quiz: [
      { q: "Tu t'arrêtes une minute pour souffler. Tes tours sont-ils perdus ?", choix: ["Oui, tous", "Non, une petite pause ne casse rien", "Oui, sauf le premier", "Seulement si tu t'es assis"], bonne: 1, explication: "« التَّفْرِيقَ الْيَسِيرَ لَا يُفْسِدُ الطَّوَافَ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Quand une pause oblige-t-elle à recommencer ?", choix: ["Quand on a bu", "Quand on a parlé", "Toujours", "Quand elle est longue et sans raison"], bonne: 3, explication: "« مُتَوَالِيًا بِلَا فَصْلٍ كَثِيرٍ بَيْنَ أَجْزَائِهِ بِلَا عُذْرٍ » (ʿUlaysh)." },
      { q: "Mise en situation : après trois tours, Félix rentre faire la sieste à l'hôtel, puis revient deux heures plus tard, sans autre raison. Que fait-il ?", choix: ["Il reprend au quatrième tour", "Il ne fait plus rien", "Il recommence ses sept tours", "Il donne une aumône"], bonne: 2, explication: "« وَإِلَّا ابْتَدَأَ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "75–76" },
    alertes: [
      "Mawāhib écrit « وَوَلَاءٌ » (« une allégeance ») ; nous gardons « وَوِلَاءً », « à la suite », comme al-Dardīr (n° 2143). Le sens change.",
      "Texte de Mawāhib (569/1185) : « وَلَمْ يَجْرِ فِيهِ التَّفْرِيقُ الْيَسِيرُ مَعَ الذِّكْرِ لِمَا جَاوَزَهُ لِلْفَرِيضَةِ » ; lire sans doute « وَلَوْ لَمْ يَجُزْ … لَمَا جَازَ », « si une petite pause volontaire n'était pas permise, elle ne le serait pas non plus pour la prière obligatoire » : c'est ce que demande la suite du raisonnement (n° 2266). Le sens s'inverse.",
      "Texte d'al-Dardīr (21604/582) : « أَوْ كَثِيرَ الْعُذْرِ » (« ou qu'il ait beaucoup d'excuses ») ; lire « أَوْ كَثِيرًا لِعُذْرٍ », « ou une longue pause avec une raison » (ʿUlaysh, 21614/767) (n° 2267). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 32 (Shamela 21604, page 582) ; témoins : al-Kharashī et al-ʿAdawī (91/669) ; al-Mawwāq (21611/1166–1167) ; ʿUlaysh (21614/767) ; at-Tawḍīḥ (14442/1070)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-10",
    kitab: "haj", bab: "01", fasl: "06", ordre: 10,
    titre: "Si l'on s'arrête pour un enterrement ou pour de l'argent oublié, on recommence",
    titre_ar: "وَابْتَدَأَ إنْ قَطَعَ لِجِنَازَةٍ أَوْ نَفَقَةٍ",
    objectif: "Savoir que faire si un enterrement, ou de l'argent oublié, t'appelle pendant tes tours.",
    matn: "وَابْتَدَأَ إنْ قَطَعَ لِجِنَازَةٍ أَوْ نَفَقَةٍ",
    regle_pratique: "N'interromps pas tes tours pour prier sur un mort : si tu le fais, tu recommences les sept. Même chose si tu sors de la mosquée chercher de l'argent oublié. Si tu le récupères sans sortir de la mosquée, tu reprends où tu en étais.",
    qualification: {
      hukm: "wajib",
      nature: "mubtil",
      effet_si_omis: "Celui qui s'est arrêté pour cela recommence ses sept tours, qu'ils soient obligatoires ou faits en plus."
    },
    explication: "Deux bonnes raisons de s'arrêter, dirait-on. Pourquoi l'école est-elle si ferme ? Pour l'enterrement, parce que d'autres s'en chargent déjà : tu quittes une obligation à toi pour une prière que l'assemblée assure sans toi. Et si personne d'autre ne peut le faire, et que le corps ne peut pas attendre ? Alors tout change : tu t'arrêtes, et tu reprends ensuite. Pour l'argent, Khalīl lui-même trouvait la règle un peu dure : on a bien le droit de couper sa prière pour sauver une somme importante ! D'autres lui ont répondu avec malice : pendant tes tours, tu as le droit de parler. Alors demande à quelqu'un d'y aller.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Celui qui s'est arrêté pour prier sur un mort recommence : il a fait un autre acte, qui ne lui incombait pas.", statut: "mashhur" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Il reprend là où il en était.", statut: "non_precise" },
      { auteur: "Khalīl, dans ses Manāsik (par al-Ḥaṭṭāb)", avis: "On s'arrête pour son argent oublié, comme dans la prière ; mais ensuite on recommence.", statut: "non_precise" },
      { auteur: "al-Moudawwana (par at-Tawḍīḥ)", avis: "On ne sort de ses tours que pour la prière obligatoire.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « إنْ قَطَعَ لِجِنَازَةٍ » ou pour de l'argent, il recommence. Il n'a pas le droit de s'arrêter pour cela, sauf si la prière sur le mort repose sur lui et que le corps risque de s'abîmer : il s'arrête alors, et reprend ensuite (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb approuve Khalīl : on peut s'arrêter pour son argent, quitte à recommencer. Et l'on ne recommence que si l'on est sorti de la mosquée.",
    tanbihat: [],
    divergences: [
      "S'arrêter pour de l'argent : al-Ḥaṭṭāb trouve juste que ce soit permis, comme Khalīl dans ses Manāsik. Al-Dardīr dit que ce n'est pas permis, puis rapporte la préférence de Khalīl."
    ],
    exemple: "Troisième tour. Gaston se tape la poche. Vide. L'autre poche. Vide. « Le portefeuille, dit-il. Il est resté au restaurant. » Il est déjà en train de chercher la sortie. Sa fille l'attrape par le tissu : « Papa. Tu as le droit de parler ? » « Quoi ? » « Pendant les tours. Tu as le droit ? » « Oui, mais... » « Alors parle. » Elle lui montre son frère, assis contre un mur, qui a fini depuis longtemps. Gaston met ses mains en porte-voix. Dix minutes plus tard, au sixième tour, un bras se tend dans la foule. Au bout, un portefeuille.",
    erreurs_frequentes: [
      "Quitter ses tours pour suivre une prière sur un mort, puis reprendre au milieu.",
      "Croire qu'il faut recommencer quand on a ramassé son sac au bord des tours."
    ],
    termes: [
      { ar: "جِنَازَة", translit: "jinâza", def: "Le défunt porté pour être enterré ; ici, la prière sur le défunt." },
      { ar: "شَوْط", translit: "chawt", def: "Un tour complet de la Kaʿba, ou un trajet entre Ṣafā et Marwa." }
    ],
    quiz: [
      { q: "Tu t'es arrêté au quatrième tour pour prier sur un mort, avec tout le monde. Et maintenant ?", choix: ["Je recommence mes sept tours", "Je reprends au quatrième", "J'ai fini", "Je sacrifie une bête"], bonne: 0, explication: "« فَإِنَّهُ يَبْتَدِئُ الطَّوَافَ مِنْ أَوَّلِهِ » (al-Ḥaṭṭāb)." },
      { q: "Dans quel cas s'arrête-t-on quand même pour un mort ?", choix: ["Quand on le connaît", "Quand il y a foule", "Jamais", "Quand cela repose sur nous et que le corps ne peut pas attendre"], bonne: 3, explication: "« فَإِنْ تَعَيَّنَتْ وَجَبَ الْقَطْعُ إنْ خَشِيَ تَغَيُّرَهَا » (al-Dardīr)." },
      { q: "Mise en situation : Gaston voit son portefeuille par terre, au bord des tours, dans la mosquée. Il va le ramasser et revient. Que devient son compte ?", choix: ["Il repart de zéro", "Il reprend où il en était", "Il perd deux tours", "Il doit sortir de la mosquée"], bonne: 1, explication: "« وَلَمْ يَخْرُجْ مِنْ الْمَسْجِدِ فَإِنَّهُ يَبْنِي عَلَى طَوَافِهِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "76" },
    alertes: [
      "Mawāhib écrit « إنْ قَطْعَ الْجِنَازَةَ وَنَفَقَةً » ; nous gardons « إنْ قَطَعَ لِجِنَازَةٍ أَوْ نَفَقَةٍ », comme les autres commentaires (n° 2144).",
      "Texte de Mawāhib (569/1185) : « لِأَنَّهُ فَصْلٌ طَوِيلٌ » (« parce que c'est une longue pause ») ; lire « لَا لِأَنَّهُ », « et non parce que » : la règle vaut même si la pause est courte (al-Kharashī, 91/669) (n° 2268). Le sens s'inverse.",
      "Texte de Mawāhib (569/1185) : « وَهَذَا أَشَدُّ حُرْمَةً » (« et ceci est plus sacré ») ; lire « وَهِيَ », « et elle, la prière, est plus sacrée » (al-ʿAdawī, 91/669) (n° 2269). Le sens s'inverse.",
      "Texte de ʿUlaysh (21614/767) : « فَاضْطَرَّ لِقَطْعِ الْكَلَامِ جَائِزٌ » ; des mots manquent : « il a dû couper sa prière, alors que parler est permis pendant les tours » (al-ʿAdawī, 91/669) (n° 2270).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 32 (Shamela 21604, page 582) ; témoins : al-Kharashī et al-ʿAdawī (91/669) ; al-Mawwāq (21611/1167) ; ʿUlaysh (21614/767) ; at-Tawḍīḥ (14442/1071)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-11",
    kitab: "haj", bab: "01", fasl: "06", ordre: 11,
    titre: "De même si l'on a oublié une partie des tours et que l'on s'en aperçoit trop tard",
    titre_ar: "أَوْ نَسِيَ بَعْضَهُ إنْ فَرَغَ سَعْيُهُ",
    objectif: "Savoir que faire si l'on s'aperçoit qu'il manquait un tour.",
    matn: "أَوْ نَسِيَ بَعْضَهُ إنْ فَرَغَ سَعْيُهُ",
    regle_pratique: "Tu te souviens, après coup, qu'il te manquait un tour ou un morceau de tour. Si c'est tout récent et que tu as gardé tes ablutions, complète ce qui manque. Si c'est trop tard, ou si tu les as perdues, recommence les sept.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Tours incomplets : on les complète ou on les recommence, puis on refait les deux rakʿas et les trajets entre Ṣafā et Marwa qui en dépendaient."
    },
    explication: "Le doute arrive souvent quand les jambes se reposent. « Attends... j'en ai fait six, non ? » Deux questions suffisent. Est-ce que je viens de finir ? Est-ce que j'ai encore mes ablutions ? Deux « oui », et tu vas faire le tour manquant. Un seul « non », et tu recommences. Ce qui surprend, c'est que les trajets entre Ṣafā et Marwa ne comptent pas comme une longue pause, alors qu'ils prennent du temps ! Sanad l'explique : ils sont attachés aux tours, l'ensemble avance comme une seule prière. On compte donc le temps à partir de la fin des trajets.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb)", avis: "Il ne recommence que s'il s'est écoulé longtemps après ses trajets, ou s'il a perdu ses ablutions ; sinon il complète.", statut: "mashhur" },
      { auteur: "Ibn al-Ḥājib (par al-Ḥaṭṭāb)", avis: "S'il a fini ses trajets, il recommence ses tours. Khalīl corrige cette phrase dans at-Tawḍīḥ.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Ce sont les usages des gens qui disent si c'est « récent » ou « ancien ».", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est le temps écoulé qui compte. « وَطَالَ الزَّمَنُ بَعْدَ فَرَاغِهِ بِالْعُرْفِ », s'il s'est passé longtemps après la fin, selon l'usage, il recommence ; sinon il complète (al-Dardīr).",
    tarjih_hattab: "Quand aucun trajet ne suit les tours, comme pour les tours d'adieu ou les tours faits en plus, on compte le temps à partir de la fin des tours.",
    tanbihat: [
      "S'il s'en souvient au milieu de ses trajets, il les arrête, complète ses tours, refait ses deux rakʿas, puis reprend ses trajets depuis le début (at-Tawḍīḥ)."
    ],
    divergences: [
      "La phrase de Khalīl fait croire que l'on recommence dès que les trajets sont finis. Al-Ḥaṭṭāb et al-Dardīr la complètent : il faut aussi que du temps soit passé, ou que les ablutions soient perdues."
    ],
    exemple: "Irène vient de s'asseoir, à Marwa, les pieds en feu. Sa cousine lui tend une datte. « Sept tours, sept trajets, on est des championnes ! » Irène mâche, puis s'arrête de mâcher. « La Pierre noire... on l'a saluée combien de fois ? » Elles comptent. Elles recomptent. Il manque un tour. Silence. « Tu as encore tes ablutions ? » « Oui. Et toi ? » « Oui. » La cousine referme lentement la boîte de dattes. « Alors on y retourne. Un seul. » Puis elle pense aux trajets à refaire, regarde ses pieds, et éclate de rire.",
    erreurs_frequentes: [
      "Se dire « six ou sept, c'est pareil ».",
      "Compléter le tour manquant, mais oublier de refaire les trajets."
    ],
    termes: [
      { ar: "شَوْط", translit: "chawt", def: "Un tour complet de la Kaʿba, ou un trajet entre Ṣafā et Marwa." },
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." },
      { ar: "رَكْعَتَا الطَّوَافِ", translit: "rakʿatâ t-tawâf", def: "Les deux unités de prière que l'on fait après le ṭawâf." }
    ],
    quiz: [
      { q: "Quelles sont les deux questions à se poser ?", choix: ["Ai-je payé ? Ai-je mangé ?", "Suis-je seul ? Fait-il nuit ?", "Est-ce récent ? Ai-je encore mes ablutions ?", "Ai-je bu ? Ai-je parlé ?"], bonne: 2, explication: "« إذَا طَالَ أَمْرُهُ بَعْدَ إكْمَالِ سَعْيِهِ أَوْ انْتَقَضَ وُضُوءُهُ » (al-Ḥaṭṭāb)." },
      { q: "Pourquoi les trajets ne comptent-ils pas comme une longue pause ?", choix: ["Parce qu'ils sont courts", "Parce qu'ils sont attachés aux tours", "Parce qu'on y court", "Parce qu'ils sont facultatifs"], bonne: 1, explication: "« لَمَّا كَانَ السَّعْيُ مُرْتَبِطًا بِالطَّوَافِ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Irène complète son septième tour juste après ses trajets. Que fait-elle ensuite ?", choix: ["Ses deux rakʿas, puis de nouveau ses trajets", "Rien, c'est fini", "Seulement une aumône", "Six autres tours"], bonne: 0, explication: "« بَنَى إنْ قَرُبَ وَبَقِيَ وُضُوءُهُ وَرَكَعَ وَسَعَى » (al-Moudawwana, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "76–77" },
    alertes: [
      "ʿUlaysh écrit, dans le texte de Khalīl, « وَإِنْ فَرَغَ » (« même s'il a fini ») ; nous gardons « إنْ فَرَغَ », « s'il a fini », comme les autres (n° 2145). Le sens change.",
      "Texte d'al-Mawwāq (21611/1167) : « شُرُوطًا » (« des conditions ») ; lire « شَوْطًا », « un tour », d'après la suite (n° 2271). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 32 (Shamela 21604, page 582) ; témoins : al-Kharashī et al-ʿAdawī (91/669) ; al-Mawwāq (21611/1167–1168) ; ʿUlaysh (21614/768) ; at-Tawḍīḥ (14442/1065, 1070)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-12",
    kitab: "haj", bab: "01", fasl: "06", ordre: 12,
    titre: "Mais on s'arrête pour la prière obligatoire, quand elle commence",
    titre_ar: "وَقَطَعَهُ لِلْفَرِيضَةِ",
    objectif: "Savoir que faire quand la prière commence pendant tes tours.",
    matn: "وَقَطَعَهُ لِلْفَرِيضَةِ",
    regle_pratique: "La prière obligatoire commence dans la mosquée pendant tes tours ? Arrête-toi et prie avec l'imam. Ensuite, reprends tes tours où tu en étais. C'est la même règle pour les tours obligatoires et pour ceux que tu fais en plus.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le texte demande de s'arrêter ; il ne dit pas que les tours seraient annulés si l'on continue."
    },
    explication: "C'est l'un des plus beaux moments de La Mecque : l'appel retentit, le grand cercle ralentit, se fige, et devient des rangs. Pourquoi s'arrêter pour cette prière-là, et pas pour un enterrement ? Parce que celle-ci, elle est pour toi. Et l'on ne reste pas à part quand l'imam fait prier l'assemblée. Mais al-Ḥaṭṭāb donne un conseil d'ami : regarde l'heure avant de commencer. Si l'appel est pour dans cinq minutes, attends. Et pour les deux petites rakʿas d'avant la prière de l'aube ? On ne coupe pas pour elles des tours obligatoires. Des tours faits en plus, oui, Mālik l'a permis.",
    aqwal: [
      { auteur: "Ibn Rushd (par al-Ḥaṭṭāb)", avis: "On ne quitte ses tours obligatoires que pour la prière obligatoire.", statut: "non_precise" },
      { auteur: "Khalīl, dans at-Tawḍīḥ (par al-Ḥaṭṭāb)", avis: "Les textes de l'école montrent que s'arrêter est une obligation, pas un choix.", statut: "non_precise" },
      { auteur: "Ibn al-Jallāb (par al-Ḥaṭṭāb)", avis: "Pas de mal à s'arrêter. Al-Ḥaṭṭāb l'explique : il voulait seulement écarter l'idée que ce serait interdit.", statut: "non_precise" },
      { auteur: "Ibn al-Mājishoūn (par Ibn Farḥoūn, cité par al-Ḥaṭṭāb)", avis: "Celui qui a déjà fait cette prière chez lui peut continuer ses tours.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il s'arrête « وُجُوبًا وَلَوْ رُكْنًا », obligatoirement, même si ces tours sont un pilier, quand la prière commence avec l'imam attitré (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb pense que l'on s'arrête aussi si l'on avait déjà fait cette prière chez soi, contre Ibn al-Mājishoūn. Al-Dardīr dit de même pour celui qui l'avait faite seul.",
    tanbihat: [
      "Tu te souviens, pendant tes tours, d'une prière dont l'heure va finir : arrête-toi, fais-la, puis reprends (al-Ḥaṭṭāb).",
      "Le vendredi, quand l'imam est entré pour le sermon, on ne commence pas ses tours. Celui qui tournait déjà s'arrête quand le sermon commence (al-Ḥaṭṭāb, qui n'a pas trouvé de texte sur ce dernier cas)."
    ],
    divergences: [],
    exemple: "Cinquième tour. L'appel éclate dans les haut-parleurs, et Joël sent la foule changer. Devant lui, un homme déplie une veste par terre. Une dame s'assoit. En une minute, il n'y a plus de cercle, il y a des lignes, partout, comme de la limaille autour d'un aimant. « Et mes tours ? » demande Joël, resté debout, tout seul. Son voisin tapote le sol à côté de lui. « Ils t'attendent. Ils ne vont nulle part. » Joël s'aligne. Et quand la prière finit, le cercle se remet à tourner, avec lui dedans, au cinquième.",
    erreurs_frequentes: [
      "Continuer à tourner pendant que l'imam prie, « parce qu'il ne reste que deux tours ».",
      "Recommencer ses sept tours après la prière."
    ],
    termes: [
      { ar: "شَوْط", translit: "chawt", def: "Un tour complet de la Kaʿba, ou un trajet entre Ṣafā et Marwa." },
      { ar: "إِقَامَة", translit: "iqâma", def: "Second appel, dit juste avant de commencer la prière obligatoire." },
      { ar: "رَاتِب", translit: "râtib", def: "Imam attitré d'une mosquée." }
    ],
    quiz: [
      { q: "La prière obligatoire commence pendant ton troisième tour. Que fais-tu ?", choix: ["Je continue", "Je marche plus vite", "Je sors de la mosquée", "Je m'arrête et je prie avec l'imam"], bonne: 3, explication: "« ظَاهِرُهُ وُجُوبُ الْقَطْعِ لِلْفَرِيضَةِ » (al-Ḥaṭṭāb)." },
      { q: "Et après la prière ?", choix: ["Je recommence les sept tours", "Je reprends où j'en étais", "Je suis dispensé du reste", "Je sacrifie une bête"], bonne: 1, explication: "« إذَا قَطَعَهُ لِلْفَرِيضَةِ، كَمَا إذَا رَعَفَ، فَإِنَّهُ يَبْنِي » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Joël arrive à la mosquée cinq minutes avant le début de la prière. Que lui conseille al-Ḥaṭṭāb ?", choix: ["De commencer vite", "De tourner dehors", "D'attendre, puis de tourner après la prière", "De renoncer à ses tours"], bonne: 2, explication: "« فَالْأَوْلَى بِالشَّخْصِ أَنْ لَا يَشْرَعَ فِي الطَّوَافِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "77–78" },
    alertes: [
      "Texte de Mawāhib (569/1187) : « فَيَجِبُ قَطْعُ الطَّوَافِ لِأَجْلِهِ » (« on doit s'arrêter pour lui ») ; lire « فَلَا يَجِبُ » : la phrase d'avant dit que l'on ne s'arrête pas pour un second imam (n° 2272). Le sens s'inverse.",
      "Texte de Mawāhib (569/1187) : « فَلَا يَقْطَعُ لِإِقَامَةِ صَلَاةِ الْإِمَامِ الْأَوَّلِ » (« on ne s'arrête pas pour le premier imam ») ; lire « إلَّا لِإِقَامَةِ », « on ne s'arrête que pour lui » (al-Dardīr, 21604/582) (n° 2273). Le sens s'inverse.",
      "Al-Ḥaṭṭāb parle ici de quatre imams dans la mosquée, un par école : c'était l'usage à son époque.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 32 (Shamela 21604, page 582) ; témoins : al-Kharashī et al-ʿAdawī (91/669–670) ; al-Mawwāq (21611/1168–1169) ; ʿUlaysh (21614/768) ; at-Tawḍīḥ (14442/1070–1071)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-13",
    kitab: "haj", bab: "01", fasl: "06", ordre: 13,
    titre: "Mieux vaut finir le tour en cours avant de s'arrêter",
    titre_ar: "وَنُدِبَ كَمَالُ الشَّوْطِ",
    objectif: "Savoir à quel endroit s'arrêter quand la prière commence.",
    matn: "وَنُدِبَ كَمَالُ الشَّوْطِ",
    regle_pratique: "Quand la prière obligatoire interrompt tes tours, finis si possible le tour en cours, jusqu'à la Pierre noire, avant de t'arrêter. C'est recommandé. Après la prière, reprends tout de suite, sans faire d'autres prières ni t'asseoir longtemps.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Celui qui s'est arrêté au milieu d'un tour reprend de cet endroit ; il est recommandé de refaire ce tour en entier. Celui qui a tardé, ou fait d'autres prières, recommence ses sept tours."
    },
    explication: "C'est comme un livre : on préfère poser le marque-page à la fin d'un chapitre. Ici, la fin du chapitre, c'est la Pierre noire. Tu y arrives, tu t'arrêtes, tu sais exactement où tu en es. Et si tu étais trop loin, ou trop serré ? Pas de panique. Tu repères l'endroit, et tu repars de là. Attention surtout à l'après. La prière finie, on est bien, assis, on prend son chapelet, on discute avec son voisin... et les tours s'effacent. Al-Ḥaṭṭāb prévient : une longue pause, même pour évoquer Dieu, oblige à tout refaire. D'abord les tours, ensuite le reste.",
    aqwal: [
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Il est recommandé de s'arrêter à la fin d'un tour, à la hauteur de la Pierre noire.", statut: "non_precise" },
      { auteur: "al-Moudawwana et al-Mawwāziyya (par at-Tawḍīḥ)", avis: "Celui qui s'est arrêté au milieu reprend de cet endroit.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "Mieux vaut refaire ce tour depuis son début.", statut: "non_precise" },
      { auteur: "Ibn al-Ḥājj (par al-Ḥaṭṭāb)", avis: "S'il a fait des prières en plus avant de finir ses tours, il recommence.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé de finir le tour en cours ; sinon il reprend « مِنْ مَوْضِعِ خَرَجَ », de l'endroit où il s'est arrêté, et le mieux est de refaire ce tour en entier (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb pense que l'on peut finir son tour même si l'imam a déjà commencé la prière ; mais on n'en commence pas un nouveau. Et les deux avis sur l'endroit où reprendre se complètent.",
    tanbihat: [
      "S'il ne reste qu'un ou deux tours, on peut les finir tant que les rangs ne sont pas en place (al-Mawwāziyya, par at-Tawḍīḥ)."
    ],
    divergences: [],
    exemple: "« On s'arrête là ? » « Non, dit Bernadette. Jusqu'à la Pierre. » Autour d'elles, les rangs se forment déjà. Encore vingt mètres. Elles se faufilent, demandent pardon, enjambent un tapis. Dix mètres. La Pierre noire est là. Bernadette pose le pied, et souffle : « Cinq. Cinq tout ronds. » Après la prière, son amie s'étire, sort un paquet de biscuits, s'installe. Bernadette est déjà debout, la main tendue. « Les biscuits, au septième. » « Tu es dure. » « Je suis ronde », répond Bernadette. « Comme mes tours. »",
    erreurs_frequentes: [
      "Commencer un nouveau tour alors que l'imam prie déjà.",
      "Rester longtemps assis après la prière, puis reprendre au milieu de ses tours."
    ],
    termes: [
      { ar: "شَوْط", translit: "chawt", def: "Un tour complet de la Kaʿba, ou un trajet entre Ṣafā et Marwa." },
      { ar: "الْحَجَرُ الْأَسْوَدُ", translit: "al-hajarou l-aswad", def: "La Pierre noire, placée dans un angle de la Kaʿba : chaque tour part d'elle et se termine à elle." },
      { ar: "نَفْل", translit: "nafl", def: "Prière ou œuvre surérogatoire (pluriel نَوَافِل) ; chez al-Dardīr, ici, tout ce qui n'est pas obligatoire." }
    ],
    quiz: [
      { q: "Où vaut-il mieux s'arrêter ?", choix: ["À la hauteur de la Pierre noire, à la fin d'un tour", "N'importe où, tout de suite", "À la porte de la mosquée", "Au milieu du Ḥijr"], bonne: 0, explication: "« أَنْ يَخْرُجَ عَلَى تَمَامِ شَوْطٍ، وَهُوَ إذَا بَلَغَ الْحَجَرَ الْأَسْوَدَ » (al-Ḥaṭṭāb)." },
      { q: "Tu as dû t'arrêter au milieu d'un tour. Après la prière, que vaut-il mieux faire ?", choix: ["Recommencer les sept", "Sauter ce tour", "Refaire ce tour depuis son début", "Sacrifier une bête"], bonne: 2, explication: "« وَاسْتَحَبَّ ابْنُ حَبِيبٍ أَنْ يَبْتَدِئَ ذَلِكَ الشَّوْطَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : après la prière, l'amie de Bernadette reste une heure à bavarder. Il lui restait deux tours. Que fait-elle ?", choix: ["Ses deux tours", "Un seul tour", "Rien", "Elle recommence les sept"], bonne: 3, explication: "« فَإِنَّهُ يَسْتَأْنِفُ الطَّوَافَ لِتَرْكِ الْمُوَالَاةِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "78–79" },
    alertes: [
      "Texte d'al-Kharashī (91/670) : « مِنْ عِنْدِ الْحِجْرِ » (« du demi-cercle ») ; lire « الْحَجَرِ », « de la Pierre noire », comme le précise al-ʿAdawī (n° 2274). Le sens change.",
      "Textes d'al-Kharashī (91/670) et de ʿUlaysh (21614/768) : reprendre de l'endroit où l'on s'est arrêté y est mis sous le nom d'Ibn Ḥabīb ; at-Tawḍīḥ (14442/1071) l'attribue à al-Moudawwana et al-Mawwāziyya, et donne à Ibn Ḥabīb l'autre avis (n° 2275). Un nom a été pris pour un autre.",
      "Texte d'al-Kharashī (91/670) : « ابْنُ الْحَاجِبِ » ; Mawāhib (569/1187) nomme « ابْنُ الْحَاجِّ », Ibn al-Ḥājj ; nous suivons Mawāhib (n° 2276). Un nom a été pris pour un autre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 32 (Shamela 21604, page 582) ; témoins : al-Kharashī et al-ʿAdawī (91/670) ; al-Mawwāq (21611/1169) ; ʿUlaysh (21614/768) ; at-Tawḍīḥ (14442/1071)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-14",
    kitab: "haj", bab: "01", fasl: "06", ordre: 14,
    titre: "Celui qui saigne du nez se lave, puis reprend où il en était",
    titre_ar: "وَبَنَى إنْ رَعَفَ",
    objectif: "Savoir que faire si l'on saigne du nez pendant ses tours.",
    matn: "وَبَنَى إنْ رَعَفَ",
    regle_pratique: "Tu saignes du nez pendant tes tours ? Sors tout de suite laver le sang, puis reviens et reprends où tu en étais. Va au point d'eau le plus proche, sans marcher dans la saleté, et ne t'éloigne pas trop.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Celui qui respecte ces conditions garde ses tours déjà faits. S'il va trop loin sans nécessité, ou marche sur une impureté, il ne peut plus reprendre où il en était."
    },
    explication: "Ici, pas besoin de finir son tour : on sort dès que cela coule. Le saignement de nez a déjà eu tout un chapitre dans le livre de la prière, tu t'en souviens peut-être, avec ses conditions très précises. Pour les tours, c'est plus léger. On a le droit de parler. On n'a pas à rester tourné vers la Kaʿba en allant se laver. Il reste trois choses simples, dictées par le bon sens : au plus près, pas trop loin, et les pieds au propre. Al-Ḥaṭṭāb avoue que l'école n'avait pas écrit ces conditions ; il les propose lui-même, et les auteurs suivants l'ont suivi.",
    aqwal: [
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "Celui qui saigne du nez reprend ses tours là où il en était.", statut: "non_precise" },
      { auteur: "al-Ḥaṭṭāb", avis: "Il pose deux conditions : ne pas dépasser un endroit proche pour un autre bien plus loin, et ne pas trop s'éloigner.", statut: "non_precise" },
      { auteur: "al-Kharashī", avis: "Il ajoute : ne pas marcher sur une impureté.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il reprend « بَعْدَ غَسْلِ الدَّمِ », après avoir lavé le sang, à condition de ne pas dépasser un endroit proche, de ne pas trop s'éloigner et de ne pas marcher sur une impureté (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb aurait préféré que Khalīl écrive « comme s'il saigne du nez » : on comprendrait ainsi que l'on reprend aussi ses tours après la prière obligatoire.",
    tanbihat: [],
    divergences: [],
    exemple: "Une goutte rouge sur le tissu blanc. Puis deux. Rémi lève la main vers son nez. « Penche la tête ! » « Non, en avant ! » « Non, en arrière ! » Tout le monde a un avis. Un garçon d'une dizaine d'années, lui, a un mouchoir. « L'eau, c'est là », dit-il en pointant le doigt. Rémi se lave, attend, revient. Le garçon est resté au même endroit, planté comme un piquet, les bras écartés pour garder la place. « Vous étiez exactement ici. » Rémi rit, le nez encore plein de coton. « Quatrième, alors ? » « Quatrième », confirme le piquet.",
    erreurs_frequentes: [
      "Finir son tour en laissant le sang couler, pour s'arrêter à la Pierre noire.",
      "Rentrer se laver à l'hôtel alors qu'il y a de l'eau tout près."
    ],
    termes: [
      { ar: "رُعَاف", translit: "ruʿâf", def: "Saignement de nez ; chapitre où sont réglés les cas de sang qui coule pendant la prière." },
      { ar: "شَوْط", translit: "chawt", def: "Un tour complet de la Kaʿba, ou un trajet entre Ṣafā et Marwa." }
    ],
    quiz: [
      { q: "Tu saignes du nez au quatrième tour. Que deviennent les tours déjà faits ?", choix: ["Ils sont perdus", "Je les garde, et je reprends après m'être lavé", "Un sur deux compte", "Ils comptent double"], bonne: 1, explication: "« رَجَعَ، وَبَنَى عَلَى طَوَافِهِ » (al-Ḥaṭṭāb)." },
      { q: "Doit-on d'abord finir le tour en cours ?", choix: ["Oui, toujours", "Oui, si l'on est loin", "Oui, en se cachant", "Non, on sort dès que cela coule"], bonne: 3, explication: "« يَخْرُجُ بِمُجَرَّدِ حُصُولِهِ » (al-Dardīr)." },
      { q: "Mise en situation : Rémi passe devant un point d'eau libre, mais préfère aller à son hôtel, à un quart d'heure de là. Peut-il ensuite reprendre au quatrième tour ?", choix: ["Non, il s'est trop éloigné", "Oui, sans problème", "Oui, s'il court", "Oui, s'il a pris un taxi"], bonne: 0, explication: "« وَأَنْ لَا يَبْعُدَ الْمَكَانُ جِدًّا » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "79" },
    alertes: [
      "Texte de ʿUlaysh (21614/769) : « يَبْنِي قَبْلَ تَنَقُّلِهِ » (« avant de se déplacer ») ; lire « تَنَفُّلِهِ », « avant de faire des prières en plus », d'après la suite (n° 2277). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 32 (Shamela 21604, page 582) ; témoins : al-Kharashī et al-ʿAdawī (91/670) ; al-Mawwāq (21611/1169) ; ʿUlaysh (21614/769) ; at-Tawḍīḥ (14442/1066)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-15",
    kitab: "haj", bab: "01", fasl: "06", ordre: 15,
    titre: "Il découvre une impureté sur lui pendant les tours : reprendre, ou recommencer ?",
    titre_ar: "أَوْ عَلِمَ بِنَجَسٍ",
    objectif: "Savoir que faire si l'on découvre une impureté sur soi au milieu des tours.",
    matn: "أَوْ عَلِمَ بِنَجَسٍ",
    regle_pratique: "Tu découvres une impureté sur toi pendant tes tours : enlève-la ou lave-la. Ensuite, al-Dardīr demande de recommencer les sept tours. Khalīl et d'autres permettent de reprendre où l'on en était, si cela a été rapide.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si l'on a mis longtemps à l'enlever, on recommence. Si cela a été rapide, les auteurs sont partagés."
    },
    explication: "Voici un vrai désaccord, et il ne faut pas te le cacher. D'un côté, Khalīl : tu ne savais pas, tu l'enlèves, tu continues. Les tours sont plus souples que la prière, dit-il. De l'autre, Ashhab : comme dans la prière, tout est à refaire. Et chacun a ses défenseurs. Al-Dardīr choisit de recommencer ; al-ʿAdawī aussi. Al-Dasūqī répond que l'avis de Khalīl suit Mālik et Ibn al-Qāsim : comment le dire faible ? Que faire, alors ? Recommencer, c'est suivre al-Dardīr ; reprendre après un geste rapide, c'est suivre Khalīl et al-Ḥaṭṭāb.",
    aqwal: [
      { auteur: "Khalīl et Ibn al-Ḥājib (par al-Ḥaṭṭāb)", avis: "Il enlève l'impureté et reprend où il en était.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Il recommence ses tours.", statut: "non_precise" },
      { auteur: "Aboū Isḥāq at-Toūnisī (par al-Ḥaṭṭāb)", avis: "D'après la règle d'Ibn al-Qāsim, il semble qu'il reprenne où il en était.", statut: "non_precise" },
      { auteur: "al-Dardīr", avis: "Il ne reprend pas : il recommence.", statut: "rajih" }
    ],
    muatamad: "Non départagé : al-Dardīr écrit « وَالرَّاجِحُ أَنَّهُ لَا يَبْنِي بَلْ يَبْطُلُ وَيَبْتَدِئُ », le plus fort est qu'il recommence, et al-ʿAdawī dit de même. Al-Dasūqī, avec al-Bannānī, défend l'avis de Khalīl, conforme pour eux à Mālik et à Ibn al-Qāsim.",
    tarjih_hattab: "Al-Ḥaṭṭāb trouve solide ce que dit Khalīl : on enlève l'impureté et on reprend, si cela n'a pas duré longtemps.",
    tanbihat: [
      "Celui qui a tourné en sachant qu'il portait une impureté refait ses tours : pour al-Ḥaṭṭāb, c'est ce qui ressort de l'école."
    ],
    divergences: [
      "Al-Ḥaṭṭāb, comme Khalīl : reprendre où l'on en était. Al-Dardīr : recommencer. Al-Dasūqī conteste al-Dardīr sur ce point."
    ],
    exemple: "Ghislaine a porté sa petite-fille pendant deux tours. En la reposant, elle sent quelque chose d'humide sur sa manche. Elle ferme les yeux. « Ma chérie... » « J'avais dit pipi, mamie. » « Tu l'avais dit quand ? » « Au premier tour. » Ghislaine lave sa manche, change la petite, revient. Elle en était au troisième. Elle pourrait discuter longtemps avec elle-même. Elle regarde la fillette, toute propre, toute fière. « On refait depuis le début ? » « Tu me portes ? » « Non, dit Ghislaine. Cette fois, tu marches. »",
    erreurs_frequentes: [
      "Garder l'impureté sur soi jusqu'à la fin, puisque « c'est presque fini ».",
      "Affirmer que tous les savants disent la même chose sur ce point."
    ],
    termes: [
      { ar: "شَوْط", translit: "chawt", def: "Un tour complet de la Kaʿba, ou un trajet entre Ṣafā et Marwa." }
    ],
    quiz: [
      { q: "Tu découvres une impureté sur toi au milieu de tes tours. Quelle est la première chose à faire ?", choix: ["Finir vite", "Sacrifier une bête", "L'enlever ou la laver", "Prier deux rakʿas"], bonne: 2, explication: "« فَطَرَحَهَا، أَوْ غَسَلَهَا » (al-Dardīr)." },
      { q: "Que retient al-Dardīr pour la suite ?", choix: ["Reprendre où l'on en était", "Ne rien faire", "Compléter le lendemain", "Recommencer les tours"], bonne: 3, explication: "« وَالرَّاجِحُ أَنَّهُ لَا يَبْنِي بَلْ يَبْطُلُ وَيَبْتَدِئُ » (al-Dardīr)." },
      { q: "Mise en situation : une amie de Ghislaine a mis une heure à se changer, puis a repris au troisième tour. Que disent les textes ?", choix: ["C'est bon pour Khalīl", "C'était trop long : elle devait recommencer", "C'est bon si elle a fait une aumône", "Il lui manque un seul tour"], bonne: 1, explication: "« وَيَبْنِي عَلَى مَا تَقَدَّمَ مِنْ طَوَافِهِ إنْ لَمْ يَطُلْ، وَإِلَّا بَطَلَ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "79" },
    alertes: [
      "Le muʿtamad n'est pas départagé : la règle pratique donne donc les deux avis.",
      "Texte de Mawāhib (569/1188) : « وَلَا يَجُوزُ لَهُ الْبِنَاءُ عَلَى رِوَايَةِ ابْنِ حَبِيبٍ » (« il ne peut pas reprendre, selon le récit d'Ibn Ḥabīb ») ; des mots manquent : c'est dans la prière que l'on ne peut pas reprendre ; dans les tours, le récit d'Ibn Ḥabīb le permet (569/1178) (n° 2278). Le sens s'inverse.",
      "Texte de Mawāhib (569/1188) : « إنَّ ذِكْرَهَا فِيهِ لَا أَعْرِفُهُ » ; il manque « بَنَى » : Ibn ʿArafa ne connaît pas l'avis « s'il s'en souvient pendant ses tours, il reprend » (al-Mawwāq, 21611/1163) (n° 2279).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 32–33 (Shamela 21604, pages 582–583) ; témoins : al-Kharashī et al-ʿAdawī (91/670) ; al-Mawwāq (21611/1163, 1170) ; ʿUlaysh (21614/769) ; at-Tawḍīḥ (14442/1066)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-375 */
]);
