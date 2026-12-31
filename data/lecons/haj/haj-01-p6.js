/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 6 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p5.js — haj-01-05 (l'intention, et les trois façons de faire le pèlerinage), à partir de la fiche 22.
   v1.0 : unité 372 — haj-01-05-22 à -29 (Mawāhib, t. 3, p. 57–59 ; al-Dardīr / al-Dasūqī, t. 2, p. 29–30)
          (2026-12-31) ; n° 2235 à 2244 ; témoins : al-Kharashī et al-ʿAdawī (91/665–666), al-Mawwāq (21611/1154–1158),
          ʿUlaysh (21614/761–763), at-Tawḍīḥ (14442/1038, 1041–1044). */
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
  }
  /* FIN-UNITE-372 */
]);
