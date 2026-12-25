/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 2 — v1.4
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl zak-01-01 (la zakât du bétail).
   v1.0 : unité 260 — zak-01-01-24 à -29b, les troupeaux échangés, vendus ou rendus (Mawāhib, t. 2, p. 264–266 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 437–439) (2026-12-25) ; n° 1536 à 1538 ; témoins : al-Kharashī et al-ʿAdawī (91/507–510),
          al-Mawwāq (21611/822–825), ʿUlaysh (21614/536–538), at-Tawḍīḥ (14442/788–793).
   v1.1 : unité 261 — zak-01-01-30 à -37, les troupeaux mis en commun et leurs conditions (Mawāhib, t. 2, p. 266–268 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 439–440) (2026-12-25) ; n° 1539 à 1542 ; témoins : al-Kharashī et al-ʿAdawī (91/510–511),
          al-Mawwāq (21611/825–828), ʿUlaysh (21614/538–539), at-Tawḍīḥ (14442/795–801).
   v1.2 : unité 262 — zak-01-01-37b à -41, qui rembourse quoi entre éleveurs (Mawāhib, t. 2, p. 268–269 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 440–443) (2026-12-25) ; n° 1543 à 1552 ; n° 1539 confirmé (fiche 31) ; témoins : al-Kharashī
          et al-ʿAdawī (91/513–515), al-Mawwāq (21611/826–831), ʿUlaysh (21614/539–542), at-Tawḍīḥ (14442/801–809), Ibn ʿArafa (16968/465–467).
   v1.3 : unité 263 — zak-01-01-42 à -47, le collecteur, son départ et son passage (Mawāhib, t. 2, p. 269–273 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 443–444) (2026-12-25) ; n° 1553 à 1562 ; témoins : al-Kharashī et al-ʿAdawī (91/515–518),
          al-Mawwāq (21611/831–834), ʿUlaysh (21614/542–545), at-Tawḍīḥ (14442/810–814), Ibn ʿArafa (16968/470–475).
   v1.4 : unité 264 (audit de fin de faṣl) — n° 1509 et 1510 signalés dans les fiches 42 et 44 (2026-12-25). */
App.data.ajouterFiches([
  /* Unité 260 — zak-01-01-24 à -29b : les troupeaux échangés, vendus ou rendus */
  {
    id: "zak-01-01-24",
    kitab: "zak", bab: "01", fasl: "01", ordre: 24,
    titre: "Celui qui échange son troupeau pour échapper à la zakât la doit quand même",
    titre_ar: "وَمَنْ هَرَبَ بِإِبْدَالِ مَاشِيَةٍ أُخِذَ بِزَكَاتِهَا وَلَوْ قَبْلَ الْحَوْلِ عَلَى الْأَرْجَحِ",
    objectif: "Savoir ce que doit celui qui se défait de son troupeau pour ne pas payer la zakât.",
    matn: "وَمَنْ هَرَبَ بِإِبْدَالِ مَاشِيَةٍ أُخِذَ بِزَكَاتِهَا وَلَوْ قَبْلَ الْحَوْلِ عَلَى الْأَرْجَحِ",
    regle_pratique: "Celui qui vend ou échange son troupeau pour échapper à la zakât doit quand même la zakât de ce troupeau, même s'il l'a fait peu avant la fin de l'année.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "L'échange n'efface pas la zakât. On la calcule sur le troupeau cédé, non sur ce qui a été reçu, même si cela rapporterait plus (al-Dardīr)."
    },
    explication: "Un éleveur voit la fin de l'année approcher. Vite, il échange ses brebis contre des meubles, ou les vend. Sur les meubles, pas de zakât : il croit avoir gagné. Khalīl répond : on traite cet homme à l'inverse de ce qu'il voulait. Il doit la zakât de ses brebis, comme s'il les avait gardées. Pourquoi pas celle de ce qu'il a reçu ? Parce qu'il ne le possède pas encore depuis un an. Comment sait-on qu'il voulait fuir ? Al-Ḥaṭṭāb cite Abū l-Ḥasan : par son aveu. Al-Dardīr ajoute les signes, par exemple s'il a dit devant témoins que le collecteur n'aurait rien cette année.",
    aqwal: [
      { auteur: "At-Tawḍīḥ", avis: "La zakât n'est pas effacée, tous sont d'accord ; elle est due sur le troupeau cédé.", statut: "mashhur" },
      { auteur: "Ibn Shaʿbān, d'après Mālik (par at-Tawḍīḥ)", avis: "La zakât est due sur l'argent reçu.", statut: "qawl" },
      { auteur: "ʿAbd al-Ḥaqq et Ibn Yūnus (par al-Dasūqī)", avis: "La règle vaut aussi si l'échange a eu lieu peu avant la fin de l'année.", statut: "rajih" },
      { auteur: "Ibn al-Kātib (par al-Dasūqī)", avis: "On n'est en fuite que si l'échange a lieu après la fin de l'année et avant la venue du collecteur.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « أُخِذَ بِزَكَاتِهَا) عَمَلًا لَهُ بِنَقِيضِ قَصْدِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "« Peu avant » : al-Dasūqī donne l'exemple d'un mois. Dans ce délai, l'échange suffit à lui seul comme signe de fuite.",
      "Si l'échange a eu lieu longtemps avant la fin de l'année, on ne réclame pas la zakât du troupeau cédé (al-Dasūqī).",
      "Un troupeau trop petit pour la zakât ne permet pas de fuite : il n'y avait rien à payer (al-Dardīr)."
    ],
    divergences: [
      "Échange peu avant la fin de l'année : c'est une fuite (ʿAbd al-Ḥaqq, Ibn Yūnus, avis retenu), ou non (Ibn al-Kātib)."
    ],
    exemple: "Mourad possède soixante brebis depuis onze mois et une semaine. Il les échange contre une voiture, en disant à son frère : « Cette année, le collecteur n'aura rien. » Quand l'année du troupeau est finie, il doit une bête, comme s'il l'avait gardé.",
    erreurs_frequentes: [
      "Croire qu'une vente de dernière minute efface la zakât.",
      "Réclamer la zakât dès le jour de l'échange : on ne la doit qu'à la fin de l'année du troupeau."
    ],
    termes: [
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." },
      { ar: "إِبْدَال", translit: "ibdâl", def: "Le fait d'échanger ou de vendre son troupeau contre autre chose." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Un éleveur échange son troupeau pour ne pas payer. Que doit-il ?", choix: ["Rien", "La zakât de ce qu'il a reçu", "La zakât du troupeau cédé", "Le double de la zakât"], bonne: 2, explication: "« أُخِذَ بِزَكَاتِهَا »." },
      { q: "Comment sait-on qu'il voulait fuir la zakât ?", choix: ["On ne peut jamais le savoir", "Par son aveu ou par des signes", "Par le prix de vente seulement", "Par la taille du troupeau"], bonne: 1, explication: "« وَيُعْلَمُ هُرُوبُهُ بِإِقْرَارِهِ أَوْ بِقَرَائِنِ الْأَحْوَالِ » (al-Dardīr)." },
      { q: "Mise en situation : tu échanges dix brebis, ton seul troupeau, contre un vélo. Doit-on y voir une fuite ?", choix: ["Non, dix brebis ne devaient rien", "Oui, tu dois une bête", "Oui, tu dois la zakât du vélo", "Non, sauf si le vélo est neuf"], bonne: 0, explication: "« فَإِنْ كَانَ الْمُبْدَلُ دُونَ نِصَابٍ لَمْ يُتَصَوَّرْ هُرُوبُهُ » (al-Dardīr)." },
      { q: "Pourquoi ne prend-on pas la zakât de ce qu'il a reçu ?", choix: ["Cela vaut toujours moins", "Il l'a peut-être volé", "Le collecteur n'en veut pas", "Il ne l'a pas depuis un an"], bonne: 3, explication: "« لِعَدَمِ مُرُورِ الْحَوْلِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "264" },
    alertes: [
      "Khalīl attribue ce choix à Ibn Yūnus (« الْأَرْجَحِ »). Al-Kharashī objecte que c'est son propre avis, et non un choix entre des avis ; al-Dasūqī répond qu'il s'agit bien d'un choix, puisque ʿAbd al-Ḥaqq disait déjà la même chose.",
      "At-Tawḍīḥ (14442/789) dit que cet éleveur « a voulu ou fait ce qui ne lui est pas permis ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 437 (Shamela 21604, page 436) ; témoins : al-Kharashī et al-ʿAdawī (91/507–508) ; al-Mawwāq (21611/822) ; ʿUlaysh (21614/536) ; at-Tawḍīḥ (14442/788–789)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-25",
    kitab: "zak", bab: "01", fasl: "01", ordre: 25,
    titre: "Des bêtes vendues puis rendues : l'année continue de courir",
    titre_ar: "وَبَنَى فِي رَاجِعَةٍ بِعَيْبٍ أَوْ فَلَسٍ",
    objectif: "Savoir compter l'année d'un troupeau vendu, puis revenu à son propriétaire.",
    matn: "وَبَنَى فِي رَاجِعَةٍ بِعَيْبٍ أَوْ فَلَسٍ",
    regle_pratique: "Si des bêtes vendues reviennent au vendeur à cause d'un défaut, ou parce que l'acheteur ne peut pas payer, l'année continue de courir comme s'il ne les avait jamais vendues.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si elles reviennent après la fin de l'année, il donne la zakât dès leur retour (al-Dasūqī)."
    },
    explication: "Tu possèdes un troupeau depuis cinq mois. Tu le vends. Trois mois plus tard, l'acheteur découvre un défaut que tu n'avais pas signalé, et te le rend. Où en est ton année ? À huit mois. Les trois mois passés chez l'acheteur comptent aussi. Pourquoi ? Parce que rendre pour un défaut, c'est défaire la vente depuis le début : aux yeux de la règle, elle n'a pas eu lieu. Il en va de même si l'acheteur est en faillite, فَلَس (falas), et que tu reprends tes bêtes. Et de même, à plus forte raison, si la vente n'était pas valable. L'année part du jour où tu as acquis les bêtes, ou du jour de ta dernière zakât.",
    aqwal: [
      { auteur: "Ibn Saḥnūn (par les Nawādir, dans Mawāhib)", avis: "Des bêtes rendues pour un défaut avant la venue du collecteur : la zakât est à la charge du vendeur.", statut: "non_precise" },
      { auteur: "Avis rapporté sans attribution (par Ibn Bashīr, dans Mawāhib)", avis: "Le vendeur recommence une année.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « عَلَى حَوْلِهَا الْأَصْلِيِّ وَيُزَكِّيهَا عِنْدَ تَمَامِهِ وَكَأَنَّهَا لَمْ تَخْرُجْ عَنْ مِلْكِهِ » (al-Dardīr).",
    tarjih_hattab: "L'avis qui recommence l'année n'est qu'une déduction ; celui de la règle est le seul énoncé tel quel : « وَالْمَنْصُوصُ فِي كِتَابِ ابْنِ سَحْنُونٍ الْأَوَّلُ ».",
    tanbihat: [
      "Le vendeur continue-t-il sa propre année (at-Tawḍīḥ), ou celle de l'acheteur (ar-Rajrājī) ? Al-Ḥaṭṭāb juge les deux formules justes : tout dépend du moment où les bêtes reviennent.",
      "L'acheteur a déjà donné une brebis au collecteur, puis rend le troupeau : il ne doit rien pour cette brebis (Ibn Saḥnūn, dans Mawāhib). S'il avait payé la zakât sans la prendre dans le troupeau, le vendeur la lui rembourse (al-Dasūqī).",
      "L'acheteur est en faillite et le collecteur arrive : la zakât passe avant les créanciers (Ibn Saḥnūn, dans Mawāhib)."
    ],
    divergences: [
      "Bêtes rendues pour un défaut : l'année continue (avis retenu), ou recommence, si l'on voit dans ce retour une nouvelle vente (Ibn Yūnus, par al-Mawwāq)."
    ],
    exemple: "En janvier, Lamine achète cinquante brebis. En mai, il les vend à Pape. En août, Pape découvre une maladie ancienne et les rend. En janvier suivant, Lamine doit une bête : son année ne s'est jamais arrêtée.",
    erreurs_frequentes: [
      "Recommencer l'année à zéro le jour où les bêtes reviennent.",
      "Retirer du compte les mois passés chez l'acheteur."
    ],
    termes: [
      { ar: "فَلَس", translit: "falas", def: "La faillite : l'acheteur ne peut pas payer ce qu'il doit." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "Tu as vendu un troupeau après cinq mois. On te le rend trois mois plus tard, pour un défaut. Où en est l'année ?", choix: ["À zéro", "À huit mois", "À cinq mois", "À trois mois"], bonne: 1, explication: "« وَلَا يُلْغِي الْأَيَّامَ الَّتِي مَكَثَتْهَا عِنْدَ الْمُشْتَرِي » (al-Dasūqī)." },
      { q: "Pourquoi l'année continue-t-elle ?", choix: ["Le troupeau a grandi entre-temps", "L'acheteur a payé la zakât", "Le vendeur a gardé l'argent", "Le retour défait la vente depuis le début"], bonne: 3, explication: "« الرَّدَّ بِالْعَيْبِ نَقْضٌ لِلْبَيْعِ مِنْ أَصْلِهِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : l'acheteur de ton troupeau fait faillite. Tu reprends tes bêtes treize mois après les avoir acquises. Quand donnes-tu la zakât ?", choix: ["Un an après leur retour", "Jamais pour cette année-là", "Tout de suite, à leur retour", "Dans onze mois"], bonne: 2, explication: "« فَإِنْ رَجَعَتْ بَعْدَهُ زَكَّاهَا حِينَ الرُّجُوعِ » (al-Dasūqī)." },
      { q: "Et si la vente elle-même n'était pas valable ?", choix: ["L'année continue aussi", "L'année recommence", "La zakât est effacée", "L'acheteur doit deux zakâts"], bonne: 0, explication: "« وَأَوْلَى بِفَسَادِ بَيْعٍ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "264" },
    alertes: [
      "Texte : al-Mawwāq (21611/822) porte « فَالزَّكَاةُ مُبْتَدَأَةٌ » ; lire « مُبَدَّأَةٌ », « passe en premier », comme Mawāhib (569/814) (n° 1536).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 437–438 (Shamela 21604, pages 436–437) ; témoins : al-Kharashī et al-ʿAdawī (91/508–509) ; al-Mawwāq (21611/822–823) ; ʿUlaysh (21614/536–537) ; at-Tawḍīḥ (14442/788)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-26",
    kitab: "zak", bab: "01", fasl: "01", ordre: 26,
    titre: "Des bêtes de commerce échangées contre de l'argent ou des bêtes semblables : l'année continue",
    titre_ar: "كَمُبَدِّلِ مَاشِيَةِ تِجَارَةٍ وَإِنْ دُونَ نِصَابٍ بِعَيْنٍ أَوْ نَوْعِهَا",
    objectif: "Savoir compter l'année quand on échange des bêtes de commerce, sans vouloir fuir la zakât.",
    matn: "كَمُبَدِّلِ مَاشِيَةِ تِجَارَةٍ وَإِنْ دُونَ نِصَابٍ بِعَيْنٍ أَوْ نَوْعِهَا",
    regle_pratique: "Celui qui vend un troupeau de commerce, ou l'échange contre des bêtes de la même espèce, continue son année ; il doit la zakât de ce qu'il reçoit, si cela atteint le minimum.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si ce qu'il reçoit n'atteint pas le minimum, il ne doit rien (al-Dasūqī)."
    },
    explication: "Ici, personne ne cherche à fuir. Un marchand vend ses bêtes, c'est son métier. S'il les vend contre de l'argent, l'année continue. Mais depuis quand ? Depuis le jour où il possède l'argent qui avait servi à les acheter. Si pourtant il avait déjà donné la zakât de ces bêtes, l'année part de cette zakât. S'il les échange contre des bêtes de la même espèce, des moutons contre des chèvres, par exemple, l'année est celle des bêtes cédées. Cela vaut même si le troupeau cédé était trop petit pour la zakât. At-Tawḍīḥ donne un exemple : vingt buffles échangés contre trente vaches ; l'année des buffles continue.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Dasūqī)", avis: "Contre de l'argent, l'année continue depuis le premier argent.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Dasūqī)", avis: "Contre de l'argent, une nouvelle année commence.", statut: "qawl" },
      { auteur: "At-Tawḍīḥ", avis: "Contre des bêtes de la même espèce, l'année continue, même si le premier troupeau était trop petit.", statut: "mashhur" }
    ],
    muatamad: "Confirmé : « أَيْ أَبْدَلَهَا بِنِصَابِ عَيْنٍ فَيَبْنِي عَلَى حَوْلِ أَصْلِهَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le mot « argent » s'étend ici aux marchandises reçues en échange (al-Dasūqī, d'après le grand commentaire d'al-Kharashī).",
      "En or ou en argent, le minimum est de vingt dinars ou deux cents dirhams (ʿUlaysh)."
    ],
    divergences: [
      "Troupeau de commerce vendu contre de l'argent : l'année continue (Ibn al-Qāsim, avis retenu), ou recommence (Ashhab)."
    ],
    exemple: "Awa est marchande. En janvier, elle a une somme qui atteint le minimum. En mars, elle achète trente moutons pour les revendre. En octobre, elle les revend, et la somme atteint encore le minimum. En janvier, elle doit la zakât de cet argent.",
    erreurs_frequentes: [
      "Faire partir l'année du jour de la vente.",
      "Croire que les bêtes cédées devaient atteindre le minimum : c'est ce que l'on reçoit qui doit l'atteindre."
    ],
    termes: [
      { ar: "مَاشِيَةُ التِّجَارَةِ", translit: "mâchiyatou t-tijâra", def: "Le bétail acheté pour être revendu." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." },
      { ar: "جَامُوس", translit: "jâmoûs", def: "Le buffle, compté avec les bovins." }
    ],
    quiz: [
      { q: "Un marchand échange vingt buffles contre trente vaches. Que devient l'année ?", choix: ["Elle repart de zéro", "Elle est doublée", "Elle s'arrête", "Elle continue depuis les buffles"], bonne: 3, explication: "« بَنَى عَلَى الْمَشْهُورِ » (at-Tawḍīḥ, texte commenté)." },
      { q: "Mise en situation : tu avais l'argent en janvier. Tu achètes des bêtes à revendre en mai, et tu les vends en septembre. Quand finit ton année ?", choix: ["En janvier", "En mai", "En septembre", "Dans deux ans"], bonne: 0, explication: "« وَهُوَ النَّقْدُ الَّذِي اُشْتُرِيَتْ بِهِ » (al-Dardīr)." },
      { q: "Tu avais déjà donné la zakât de ces bêtes avant de les vendre. D'où part l'année ?", choix: ["Du jour de la vente", "Du jour de cette zakât", "Du jour de leur naissance", "Du jour où tu avais l'argent"], bonne: 1, explication: "« بُنِيَ عَلَى حَوْلِ زَكَاةِ عَيْنِهَا » (al-Dardīr)." },
      { q: "Tu échanges quarante moutons contre trente. Que dois-tu à la fin de l'année ?", choix: ["Une bête", "Trois quarts d'une bête", "Rien, trente ne suffisent pas", "La zakât des quarante"], bonne: 2, explication: "« فَلَا زَكَاةَ عَلَيْهِ فِيهَا » (Ibn Rushd, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "264-265" },
    alertes: [
      "L'exemple des vingt buffles vient d'at-Tawḍīḥ (14442/791).",
      "Texte : Mawāhib (569/815) porte « إنْ لَمْ يَكُنْ تَرَكَ رِقَابَهَا » ; lire « زَكَّى رِقَابَهَا », « s'il n'en a pas donné la zakât », d'après la suite de la phrase et al-Dasūqī (n° 1537).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 438 (Shamela 21604, page 437) ; témoins : al-Kharashī et al-ʿAdawī (91/509) ; al-Mawwāq (21611/823) ; ʿUlaysh (21614/537) ; at-Tawḍīḥ (14442/789, 791)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-27",
    kitab: "zak", bab: "01", fasl: "01", ordre: 27,
    titre: "Même si on les reçoit en réparation de bêtes perdues par la faute d'un autre",
    titre_ar: "وَلَوْ لِاسْتِهْلَاكٍ",
    objectif: "Savoir compter l'année quand on reçoit un dédommagement pour des bêtes détruites.",
    matn: "وَلَوْ لِاسْتِهْلَاكٍ",
    regle_pratique: "Si quelqu'un a détruit un troupeau de commerce et donne en réparation de l'argent ou des bêtes de la même espèce, l'année du propriétaire continue, selon Khalīl. Pour les bêtes, l'avis contraire est au moins aussi fort.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Un conducteur renverse ton troupeau de commerce. Il te dédommage. Ce dédommagement est-il un bien nouveau, ou prend-il la place du troupeau perdu ? Khalīl répond : il prend sa place, comme dans un échange. L'année continue donc. Al-Ḥaṭṭāb précise que cela vaut dans les deux cas : si l'on reçoit de l'argent, ou des bêtes de la même espèce. Mais il faut le savoir : pour les bêtes, Ibn al-Qāsim a donné deux réponses dans al-Mudawwana. Selon la seconde, on commence une nouvelle année. Al-Dasūqī rapporte que cette seconde réponse est égale à la première, ou même plus forte.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, al-Mudawwana, première réponse (par al-Dasūqī)", avis: "Contre des bêtes de la même espèce, l'année continue.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim, al-Mudawwana, seconde réponse (par al-Dasūqī)", avis: "Contre des bêtes de la même espèce, une nouvelle année commence.", statut: "non_precise" },
      { auteur: "Saḥnūn (par al-ʿAdawī)", avis: "Contre des bêtes, il juge meilleur que l'année recommence.", statut: "qawl" },
      { auteur: "Ibn al-Qāsim (par al-Dasūqī)", avis: "Contre de l'argent, l'année continue.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Dasūqī)", avis: "Contre de l'argent, une nouvelle année commence.", statut: "qawl" },
      { auteur: "ʿAbd al-Ḥaqq (par al-Dasūqī)", avis: "L'année ne continue que si la destruction n'est pas prouvée par des témoins.", statut: "qawl" }
    ],
    muatamad: "Partagé. Al-Dardīr suit Khalīl : « فَإِنَّهُ يَبْنِي عَلَى حَوْلِ أَصْلِهَا ». Mais pour les bêtes reçues, al-Dasūqī rapporte d'al-Bunānī que l'autre avis est « إمَّا مُسَاوٍ لِلْأَوَّلِ أَوْ أَقْوَى مِنْهُ ».",
    tarjih_hattab: null,
    tanbihat: [
      "Pourquoi la preuve compte-t-elle ? Sans témoins, on peut soupçonner une simple vente de bêtes contre des bêtes (at-Tawḍīḥ)."
    ],
    divergences: [
      "De quoi parle « même » ? De l'argent et des bêtes (al-Ḥaṭṭāb, al-Dardīr, al-Dasūqī), ou des bêtes seulement (al-Kharashī) ; al-ʿAdawī donne raison à al-Ḥaṭṭāb.",
      "Ibn Rushd (par al-Mawwāq) : si les bêtes ont tout à fait disparu, l'année recommence sans désaccord ; si elles existent encore chez celui qui les a prises, elle continue sans désaccord ; les deux réponses d'Ibn al-Qāsim portent sur des bêtes abîmées."
    ],
    exemple: "Le camion d'un voisin tue les cinquante moutons qu'Ismaïl élevait pour les vendre. Le voisin lui en donne cinquante autres. Ismaïl les avait depuis sept mois. Selon Khalīl, il compte cinq mois de plus, puis donne une bête. Selon l'autre avis, il attend une année entière.",
    erreurs_frequentes: [
      "Présenter l'avis de Khalīl comme le seul de l'école sur ce point.",
      "Étendre la règle à des bêtes d'une autre espèce : voir la fiche 29."
    ],
    termes: [
      { ar: "اِسْتِهْلَاك", translit: "istihlâk", def: "La perte d'un bien causée par quelqu'un, qui en doit la valeur." },
      { ar: "مَاشِيَةُ التِّجَارَةِ", translit: "mâchiyatou t-tijâra", def: "Le bétail acheté pour être revendu." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "Selon Khalīl, que devient l'année quand on reçoit des bêtes en réparation ?", choix: ["Elle continue", "Elle recommence", "Elle est réduite de moitié", "Elle ne compte plus"], bonne: 0, explication: "« وَلَوْ لِاسْتِهْلَاكٍ »." },
      { q: "Combien de réponses Ibn al-Qāsim a-t-il données sur les bêtes reçues ?", choix: ["Une seule", "Quatre", "Deux", "Aucune"], bonne: 2, explication: "« قَوْلَانِ لِابْنِ الْقَاسِمِ فِي الْمُدَوَّنَةِ » (al-Dasūqī)." },
      { q: "Mise en situation : on détruit ton troupeau de commerce, et l'on te verse une somme qui atteint le minimum. Que devient l'année, d'après Ibn al-Qāsim ?", choix: ["Elle recommence toujours", "Tu dois deux zakâts", "Tu ne dois jamais rien", "Elle continue"], bonne: 3, explication: "« فَابْنُ الْقَاسِمِ يَقُولُ فِيهِ بِالْبِنَاءِ عَلَى حَوْلِ الْأَصْلِ » (al-Dasūqī)." },
      { q: "Pour al-Ḥaṭṭāb, la règle de Khalīl vise :", choix: ["L'argent seulement", "L'argent et les bêtes de même espèce", "Les bêtes seulement", "Les bêtes d'une autre espèce"], bonne: 1, explication: "« رَاجِعَةٌ إلَى إبْدَالِهَا بِالْعَيْنِ أَوْ بِالْمَاشِيَةِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "265" },
    alertes: [
      "Le désaccord est réel : la fiche n'indique pas un avis unique pour les bêtes reçues en réparation.",
      "Ibn Rushd (sans désaccord si les bêtes ont disparu) et al-Dasūqī (désaccord dans tous les cas, selon d'autres) ne décrivent pas de la même façon les deux réponses d'Ibn al-Qāsim ; at-Tawḍīḥ (14442/792) signale ces deux manières de les rapporter.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 438–439 (Shamela 21604, pages 437–438) ; témoins : al-Kharashī et al-ʿAdawī (91/509) ; al-Mawwāq (21611/823) ; ʿUlaysh (21614/537–538) ; at-Tawḍīḥ (14442/791–793)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-28",
    kitab: "zak", bab: "01", fasl: "01", ordre: 28,
    titre: "De même pour un troupeau que l'on garde pour soi, s'il atteint le minimum",
    titre_ar: "كَنِصَابِ قِنْيَةٍ",
    objectif: "Savoir compter l'année quand on vend un troupeau que l'on gardait pour soi.",
    matn: "كَنِصَابِ قِنْيَةٍ",
    regle_pratique: "Celui qui vend un troupeau gardé pour lui-même, ou l'échange contre des bêtes de la même espèce, continue son année, si ce qu'il cède et ce qu'il reçoit atteignent le minimum.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "S'il reçoit moins que le minimum, il ne doit rien ; tous sont d'accord (at-Tawḍīḥ, dans Mawāhib)."
    },
    explication: "La قِنْيَة (qinya), c'est ce que l'on garde pour soi : ses brebis pour le lait, non pour les revendre. D'ordinaire, celui qui vend un bien gardé pour lui recommence une année avec l'argent. Le bétail fait exception. Pourquoi ? Parce qu'un troupeau doit la zakât même si on le garde pour soi, répond Ibn Yūnus. L'argent reçu prend donc la suite. L'année part du jour où tu as acquis le troupeau, ou de ta dernière zakât. Et si le troupeau était trop petit ? Vendu contre de l'argent, l'année recommence. Échangé contre des bêtes de la même espèce, en nombre suffisant, elle continue.",
    aqwal: [
      { auteur: "Mālik, son dernier avis, al-Mudawwana (par al-Mawwāq)", avis: "Celui qui vend son troupeau après six mois donne la zakât de l'argent six mois plus tard.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Il préfère cet avis.", statut: "non_precise" },
      { auteur: "Ashhab (par at-Tawḍīḥ)", avis: "Une nouvelle année commence ; c'était l'avis que Mālik a quitté.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنَّهُ يَبْنِي عَلَى حَوْلِ أَصْلِهَا وَهُوَ الْمُبَدَّلَةُ فِيهِمَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb signale deux lectures de Khalīl : la phrase parle de l'argent et des bêtes, ou de l'argent seulement. Il ne tranche pas.",
      "Al-Ḥaṭṭāb corrige aussi ce que l'on pourrait déduire de Khalīl : un petit troupeau échangé contre assez de bêtes de la même espèce garde son année, comme le dit ar-Rajrājī.",
      "Pour le bétail gardé pour soi, on ne remonte pas à l'argent qui avait servi à l'acheter, à la différence du bétail de commerce (al-Dasūqī)."
    ],
    divergences: [
      "Troupeau gardé pour soi, vendu contre de l'argent : l'année continue (Ibn al-Qāsim, dernier avis de Mālik), ou recommence (Ashhab)."
    ],
    exemple: "Ousmane garde quarante-cinq brebis pour le lait. Après huit mois, il les vend, et la somme atteint le minimum. Quatre mois plus tard, il donne la zakât de cet argent.",
    erreurs_frequentes: [
      "Appliquer au bétail la règle des autres biens gardés pour soi.",
      "Compter depuis le jour où l'on avait gagné l'argent de l'achat."
    ],
    termes: [
      { ar: "قِنْيَة", translit: "qinya", def: "Ce que l'on garde pour son usage, sans vouloir le revendre." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "Mise en situation : tu vends ton troupeau de soixante brebis, gardé pour le lait, après six mois, pour une somme qui atteint le minimum. Quand donnes-tu la zakât ?", choix: ["Un an plus tard", "Le jour de la vente", "Jamais", "Six mois plus tard"], bonne: 3, explication: "« يُزَكِّي الثَّمَنَ لِسِتَّةِ أَشْهُرٍ أُخْرَى » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Qu'est-ce que la qinya ?", choix: ["Ce que l'on achète pour revendre", "Ce que l'on garde pour soi", "Ce que l'on a volé", "Ce que l'on donne aux pauvres"], bonne: 1, explication: "« الِادِّخَارُ » (al-ʿAdawī)." },
      { q: "Tu vends quatre chameaux gardés pour toi, contre une grosse somme. Que devient l'année ?", choix: ["Elle continue", "Elle est déjà finie", "Elle recommence", "Tu dois un mouton"], bonne: 2, explication: "« كَأَرْبَعٍ مِنْ الْإِبِلِ فَإِنْ أَبْدَلَهَا بِنِصَابِ عَيْنٍ اسْتَقْبَلَ » (al-Dardīr)." },
      { q: "Et si tu échanges ces quatre chameaux contre cinq autres ?", choix: ["L'année continue", "L'année recommence", "Tu ne devras jamais rien", "Tu dois un chameau tout de suite"], bonne: 0, explication: "« وَبِنِصَابٍ مِنْ نَوْعِهَا بَنَى » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "265" },
    alertes: [
      "Texte : al-Mawwāq (21611/824) porte, d'après Ibn al-Qāsim, « لِتَمَامِ حَوْلٍ لَا يَوْمَ زَكَّى الرِّقَابَ » ; lire « مِنْ يَوْمِ », « à partir du jour », comme le dit Ibn al-Mawwāz juste après (n° 1538).",
      "Le « ص » de Mawāhib écrit « قُنْيَةٍ » ; al-ʿAdawī dit que les deux prononciations existent.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 438–439 (Shamela 21604, pages 437–438) ; témoins : al-Kharashī et al-ʿAdawī (91/509–510) ; al-Mawwāq (21611/823–824) ; ʿUlaysh (21614/538) ; at-Tawḍīḥ (14442/789–790)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-29",
    kitab: "zak", bab: "01", fasl: "01", ordre: 29,
    titre: "Mais non si on l'échange contre une autre espèce : l'année repart de zéro",
    titre_ar: "لَا بِمُخَالِفِهَا",
    objectif: "Savoir ce qui se passe quand on échange son troupeau contre une autre espèce.",
    matn: "لَا بِمُخَالِفِهَا",
    regle_pratique: "Celui qui échange son troupeau contre des bêtes d'une autre espèce, sans vouloir fuir la zakât, recommence une année entière.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Rien n'est dû sur les nouvelles bêtes avant un an, compté depuis le jour où on les a reçues."
    },
    explication: "Chameaux, bovins, moutons et chèvres : ce sont trois espèces. On ne les additionne pas. Quand tu échanges des chameaux contre des vaches, tu ne remplaces donc pas un bien par le même : tu en acquiers un nouveau. L'année repart de zéro. Al-Ḥaṭṭāb précise que cela vaut toujours : pour le bétail de commerce comme pour celui que l'on garde, pour un échange voulu comme pour une réparation. Attention à deux cas déjà vus. Si tu échanges pour fuir la zakât, c'est la fiche 24 qui s'applique. Et si l'on te rend tes premières bêtes pour un défaut, c'est la fiche 25 : ton ancienne année continue.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, et ce qu'il rapporte de Mālik (par al-Mawwāq)", avis: "On recommence une année, comme pour des bêtes achetées avec de l'argent : ce sont deux espèces.", statut: "mashhur" }
    ],
    muatamad: "Confirmé : « كَإِبِلٍ بِبَقَرٍ أَوْ غَنَمٍ فَلَا يَبْنِي بَلْ يَسْتَقْبِلُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Des moutons contre des chèvres, ou des vaches contre des buffles, ce n'est pas changer d'espèce : l'année continue (fiches 26 et 28)."
    ],
    divergences: [],
    exemple: "Karim a dix chameaux depuis dix mois. Il quitte le désert pour la montagne, et les échange contre soixante chèvres. Il ne fuit rien : il change de vie. Il donnera sa première zakât sur les chèvres dans un an.",
    erreurs_frequentes: [
      "Continuer l'année des chameaux avec des vaches.",
      "Traiter des chèvres reçues contre des moutons comme une nouvelle espèce."
    ],
    termes: [
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." },
      { ar: "إِبْدَال", translit: "ibdâl", def: "Le fait d'échanger ou de vendre son troupeau contre autre chose." }
    ],
    quiz: [
      { q: "Tu échanges trente vaches contre cinquante moutons, sans vouloir fuir. Que devient l'année ?", choix: ["Elle continue", "Elle est divisée par deux", "Elle repart de zéro", "Elle finit tout de suite"], bonne: 2, explication: "« لَا بِمُخَالِفِهَا »." },
      { q: "Lequel de ces échanges fait recommencer l'année ?", choix: ["Des moutons contre des chèvres", "Des vaches contre des buffles", "Des chameaux à une bosse contre des chameaux à deux bosses", "Des chameaux contre des vaches"], bonne: 3, explication: "« كَإِبِلٍ بِبَقَرٍ أَوْ غَنَمٍ » (al-Dardīr)." },
      { q: "Mise en situation : pour ne pas payer, tu échanges tes chameaux contre des vaches une semaine avant la fin de l'année. Que dois-tu ?", choix: ["La zakât des chameaux", "Rien avant un an", "La zakât des vaches", "La moitié de chacune"], bonne: 0, explication: "C'est une fuite : « أُخِذَ بِزَكَاتِهَا » (fiche 24)." },
      { q: "La règle change-t-elle si le bétail était destiné au commerce ?", choix: ["Oui, l'année continue", "Non, elle est la même", "Oui, on double la zakât", "Oui, rien n'est jamais dû"], bonne: 1, explication: "« سَوَاءٌ كَانَتْ لِلتِّجَارَةِ أَوْ الْقُنْيَةِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "265-266" },
    alertes: [
      "Le statut « mashhūr » vient d'at-Tawḍīḥ (14442/791). Le texte laisse entendre un autre avis, sans le citer.",
      "Le « ص » de Mawāhib porte « لَا مُخَالِفِهَا » ; le texte retenu, « لَا بِمُخَالِفِهَا », est celui d'al-Dardīr et de ʿUlaysh.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 439 (Shamela 21604, page 438) ; témoins : al-Kharashī et al-ʿAdawī (91/510) ; al-Mawwāq (21611/824) ; ʿUlaysh (21614/538) ; at-Tawḍīḥ (14442/791)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-29b",
    kitab: "zak", bab: "01", fasl: "01", ordre: 29,
    titre: "Ni pour une vente annulée d'un commun accord, ni pour des bêtes achetées avec de l'argent",
    titre_ar: "أَوْ رَاجِعَةٍ بِإِقَالَةٍ أَوْ عَيْنًا بِمَاشِيَةٍ",
    objectif: "Connaître deux autres cas où l'année recommence.",
    matn: "أَوْ رَاجِعَةٍ بِإِقَالَةٍ أَوْ عَيْنًا بِمَاشِيَةٍ",
    regle_pratique: "L'année recommence dans deux cas : quand des bêtes vendues reviennent parce que le vendeur et l'acheteur annulent la vente d'un commun accord ; et quand on achète des bêtes avec de l'argent que l'on possédait.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "L'année se compte du jour où les bêtes reviennent, ou du jour de l'achat (ʿUlaysh, al-Dasūqī)."
    },
    explication: "Premier cas. Tu vends ton troupeau, puis tu le regrettes. L'acheteur accepte de te le rendre contre son argent : c'est une إِقَالَة (iqâla). À la fiche 25, un défaut défaisait la vente depuis le début. Ici, non : deux personnes d'accord échangent de nouveau des bêtes contre de l'argent. C'est une nouvelle vente, donc une nouvelle année. Deuxième cas. Tu as une somme depuis huit mois, et tu achètes un troupeau. Les huit mois de l'argent ne se reportent pas sur les bêtes. Pourtant, dans l'autre sens, quand on vend un troupeau, l'année continue. Ibn Rushd explique la différence : vendre ses bêtes peut servir à échapper au collecteur ; en acheter, non.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "L'annulation d'un commun accord est une nouvelle vente : l'année recommence.", statut: "non_precise" },
      { auteur: "Mālik et ses élèves, sauf Ibn al-Qāsim, d'après Ibn Ḥabīb (par al-Mawwāq)", avis: "Si l'on reprend les bêtes à l'acheteur, l'ancienne année continue.", statut: "qawl" },
      { auteur: "At-Tawḍīḥ", avis: "Argent, puis bêtes : l'année recommence.", statut: "mashhur" },
      { auteur: "Ibn Maslama (par at-Tawḍīḥ)", avis: "Argent, puis bêtes : l'année continue.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَا يَبْنِي لِأَنَّهَا ابْتِدَاءُ بَيْعٍ », et « فَإِنَّهُ يَسْتَقْبِلُ بِهَا وَلَا يَبْنِي عَلَى حَوْلِ الثَّمَنِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Si les bêtes reviennent en cadeau ou en aumône, l'année recommence à plus forte raison (al-Dardīr).",
      "Peu importe que l'argent de la vente ait été versé ou non avant l'annulation (al-Dasūqī).",
      "Peu importe que l'on achète les bêtes pour les revendre ou pour les garder (al-Dardīr)."
    ],
    divergences: [
      "Annulation d'un commun accord : l'année recommence (Ibn al-Qāsim, avis retenu), ou continue (Mālik et ses autres élèves, d'après Ibn Ḥabīb)."
    ],
    exemple: "Yaya vend ses quarante brebis en mars. En avril, il les regrette ; l'acheteur, un ami, les lui rend et reprend son argent. L'année de Yaya recommence en avril.",
    erreurs_frequentes: [
      "Confondre l'annulation à l'amiable avec le retour pour un défaut.",
      "Reporter sur un troupeau les mois passés à épargner."
    ],
    termes: [
      { ar: "إِقَالَة", translit: "iqâla", def: "Annulation amiable : le vendeur reprend le bien et rend le prix." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "Le vendeur et l'acheteur annulent la vente à l'amiable. Que devient l'année du vendeur ?", choix: ["Elle recommence", "Elle continue", "Elle passe à l'acheteur", "Elle est déjà finie"], bonne: 0, explication: "« أَوْ رَاجِعَةٍ بِإِقَالَةٍ »." },
      { q: "Pourquoi est-ce différent d'un retour pour un défaut ?", choix: ["Les bêtes sont malades", "C'est une nouvelle vente", "L'acheteur est en faillite", "Le prix a baissé"], bonne: 1, explication: "« لِأَنَّ الْإِقَالَةَ بَيْعٌ حَادِثٌ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Mise en situation : tu épargnes une somme depuis dix mois, puis tu achètes cinquante moutons. Quand donnes-tu la zakât des moutons ?", choix: ["Deux mois après l'achat", "Le jour de l'achat", "Dix mois après l'achat", "Un an après l'achat"], bonne: 3, explication: "« مِنْ يَوْمِ اشْتَرَاهَا » (al-Dasūqī)." },
      { q: "Vendre des bêtes fait continuer l'année, en acheter non. Quelle raison donne Ibn Rushd ?", choix: ["L'argent vaut plus que les bêtes", "Les bêtes vieillissent plus vite", "Vendre peut servir à fuir la zakât", "Acheter est interdit"], bonne: 2, explication: "« في بيع الماشية بالعين بالهروب من الزكاة » (Ibn Rushd, par at-Tawḍīḥ)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "265-266" },
    alertes: [
      "Ce segment est absent du « ص » de Mawāhib : la fiche repose sur al-Dardīr et les témoins. La page indiquée est celle où il se placerait.",
      "Al-Mawwāq (21611/824) remarque que Khalīl suit ici Ibn al-Qāsim, contre ce qu'Ibn Ḥabīb rapporte de Mālik et de ses autres élèves.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 439 (Shamela 21604, page 438) ; témoins : al-Kharashī et al-ʿAdawī (91/510) ; al-Mawwāq (21611/824–825) ; ʿUlaysh (21614/538) ; at-Tawḍīḥ (14442/790)."
    ],
    verification: "verifie"
  },
  /* Unité 261 — zak-01-01-30 à -37 : les troupeaux mis en commun */
  {
    id: "zak-01-01-30",
    kitab: "zak", bab: "01", fasl: "01", ordre: 30,
    titre: "Des troupeaux mis en commun comptent comme ceux d'un seul propriétaire",
    titre_ar: "وَخُلَطَاءُ الْمَاشِيَةِ كَمَالِكٍ فِيمَا وَجَبَ مِنْ قَدْرٍ وَسِنٍّ وَصِنْفٍ",
    objectif: "Comprendre ce que change le fait de réunir plusieurs troupeaux.",
    matn: "وَخُلَطَاءُ الْمَاشِيَةِ كَمَالِكٍ فِيمَا وَجَبَ مِنْ قَدْرٍ وَسِنٍّ وَصِنْفٍ",
    regle_pratique: "Quand plusieurs éleveurs réunissent leurs troupeaux de même espèce, aux conditions des fiches suivantes, on calcule la zakât comme s'il n'y avait qu'un seul propriétaire ; chacun paie sa part.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Trois voisins ont chacun quarante moutons. Séparément, chacun doit une bête : trois en tout. Ils réunissent leurs troupeaux. Cela fait cent vingt moutons, donc une seule bête : chacun en paie le tiers. C'est la خُلْطَة (khoulta). Elle change trois choses, dit Khalīl. Le nombre, comme ici. L'âge : deux éleveurs qui ont chacun trente-six chameaux devraient chacun une chamelle de deux ans ; ensemble, soixante-douze chameaux, une seule de quatre ans. Et la sorte : quatre-vingts chèvres et quarante moutons, une chèvre pour les deux. Attention : chacun reste propriétaire de ses bêtes. Ils ne partagent ni les pertes ni les dépenses du voisin (al-Dasūqī).",
    aqwal: [
      { auteur: "Ibn ʿArafa (dans Mawāhib)", avis: "La khoulta, c'est réunir les troupeaux de deux propriétaires ou plus, chacun ayant le minimum, d'une façon qui les fait compter comme un seul.", statut: "non_precise" },
      { auteur: "Abū Ḥanīfa (cité par at-Tawḍīḥ)", avis: "Réunir des troupeaux n'a pas d'effet, sauf si l'on ne sait plus à qui est chaque bête.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « كَثَلَاثَةٍ لِكُلِّ وَاحِدٍ أَرْبَعُونَ مِنْ الْغَنَمِ فَعَلَيْهِمْ شَاةٌ وَاحِدَةٌ كَالْمَالِكِ الْوَاحِدِ عَلَى كُلٍّ ثُلُثُهَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Réunir les troupeaux ne fait pas toujours payer moins. Deux éleveurs ont chacun cent une bêtes : séparés, deux bêtes en tout ; réunis, deux cent deux, donc trois (al-Dasūqī). Avec cent chacun, rien ne change.",
      "Deux associés qui possèdent ensemble toutes les bêtes, sans que chacun ait les siennes, suivent la même règle ; mais ils n'ont rien à se rembourser (Ibn ʿArafa, dans Mawāhib)."
    ],
    divergences: [],
    exemple: "Hamza, Bilal et Omar ont chacun quarante brebis. Ils les confient au même berger, qui les mène au même puits et au même enclos. Le collecteur prend une seule brebis. Chacun en supporte le tiers.",
    erreurs_frequentes: [
      "Croire que réunir les troupeaux rend les bêtes communes.",
      "Réunir des chameaux et des moutons : la règle ne vaut que pour une même espèce."
    ],
    termes: [
      { ar: "خُلْطَة", translit: "khoulta", def: "Le fait de réunir des troupeaux dont chacun garde ses propres bêtes." },
      { ar: "خَلِيط", translit: "khalît", def: "Celui qui réunit son troupeau à celui d'un autre." },
      { ar: "شَاة", translit: "châ", def: "Une bête du petit bétail : mouton ou chèvre, mâle ou femelle." }
    ],
    quiz: [
      { q: "Trois éleveurs réunissent chacun quarante moutons. Que doivent-ils en tout ?", choix: ["Une bête", "Trois bêtes", "Deux bêtes", "Rien"], bonne: 0, explication: "120 moutons : « فَعَلَيْهِمْ شَاةٌ وَاحِدَةٌ » (al-Dardīr)." },
      { q: "Combien chacun d'eux paie-t-il ?", choix: ["Une bête entière", "Une moitié", "Rien, l'imam paie", "Un tiers de la bête"], bonne: 3, explication: "« عَلَى كُلٍّ ثُلُثُهَا » (al-Dardīr)." },
      { q: "Mise en situation : ton cousin et toi avez chacun cent un moutons. Vous les réunissez. Que devez-vous ensemble ?", choix: ["Deux bêtes", "Une bête", "Trois bêtes", "Quatre bêtes"], bonne: 2, explication: "202 moutons : « عَلَيْهِمَا ثَلَاثُ شِيَاهٍ » (al-Dasūqī)." },
      { q: "Un loup tue dix brebis de ton voisin, dans le troupeau commun. Qui supporte la perte ?", choix: ["Vous deux, à moitié", "Ton voisin seul", "Toi seul", "Le berger, toujours"], bonne: 1, explication: "« حُكْمُ الْخُلَطَاءِ فِي ذَلِكَ حُكْمُ الِانْفِرَادِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "266" },
    alertes: [
      "Le « ص » de Mawāhib porte « وَخَلْطُ الْمَاشِيَةِ كَمَالِكٍ » seulement (n° 1505) ; le texte retenu est celui d'al-Dardīr.",
      "La question du loup applique à un cas concret ce qu'al-Dasūqī dit des pertes et des dépenses.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 439 (Shamela 21604, page 438) ; témoins : al-Kharashī et al-ʿAdawī (91/510–511) ; al-Mawwāq (21611/825) ; ʿUlaysh (21614/538) ; at-Tawḍīḥ (14442/795–796, 800)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-31",
    kitab: "zak", bab: "01", fasl: "01", ordre: 31,
    titre: "Première condition : le vouloir tous, sans chercher à échapper à la zakât",
    titre_ar: "إنْ نُوِيَتْ",
    objectif: "Connaître la première condition : une intention honnête.",
    matn: "إنْ نُوِيَتْ",
    regle_pratique: "Première condition : tous veulent cette réunion, et aucun ne la fait pour payer moins de zakât.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "S'ils ont réuni ou séparé leurs troupeaux pour payer moins, cela ne compte pas : ils paient comme avant (al-Ḥaṭṭāb)."
    },
    explication: "Le Prophète ﷺ a défendu de réunir ce qui est séparé, ou de séparer ce qui est réuni, par peur de la zakât. Trois voisins mettent leurs moutons ensemble la veille du passage du collecteur, pour ne donner qu'une bête au lieu de trois : cela ne vaut rien. Khalīl dit : « si on l'a voulue ». Al-Dardīr explique ce que cela signifie vraiment : il ne faut pas avoir l'intention de fuir. Comment le savoir ? Par des signes, et par la date : une réunion faite tout près de la fin de l'année est suspecte. À partir de quand ? Al-Ḥaṭṭāb rapporte d'Ibn ʿArafa plusieurs réponses : moins de deux mois, un mois, ou moins encore.",
    aqwal: [
      { auteur: "Ibn ʿArafa (dans Mawāhib)", avis: "La fuite se prouve par des signes et par la proximité de la date.", statut: "mashhur" },
      { auteur: "Ibn al-Qāsim (par Ibn ʿArafa, dans Mawāhib)", avis: "Une réunion de moins de deux mois compte, sauf si l'on est tout près de la fin de l'année.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par Ibn ʿArafa, dans Mawāhib)", avis: "Il faut un mois au moins ; au-dessous, cela ne compte pas.", statut: "qawl" },
      { auteur: "Al-Bājī (par Ibn ʿArafa, dans Mawāhib)", avis: "On ne les traite comme des fuyards que si l'on en est sûr ; dans le doute, on s'en tient à ce que l'on voit.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَفِي الْحَقِيقَةِ الشَّرْطُ عَدَمُ نِيَّةِ الْفِرَارِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Si un seul des deux a voulu la réunion, elle ne compte pas (al-Dardīr, al-Kharashī).",
      "Al-Ḥaṭṭāb rapporte un cas : un père donne des moutons à son fils, puis les garde avec les siens. Le collecteur le croit, s'il a des témoins de ce don."
    ],
    divergences: [
      "Peut-on faire jurer ceux que l'on soupçonne ? Trois avis : oui ; non ; oui, seulement s'ils sont connus pour cela (at-Tawḍīḥ)."
    ],
    exemple: "Ali et Hassan ont chacun quarante brebis. Depuis le printemps, ils partagent un berger, car l'un d'eux travaille en ville. Leur réunion est sincère : elle compte. Leur voisin, lui, propose de les rejoindre trois jours avant le collecteur : cela ne compte pas.",
    erreurs_frequentes: [
      "Réunir les troupeaux juste avant le passage du collecteur.",
      "Séparer des troupeaux réunis toute l'année, pour passer de trois bêtes à deux."
    ],
    termes: [
      { ar: "خُلْطَة", translit: "khoulta", def: "Le fait de réunir des troupeaux dont chacun garde ses propres bêtes." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "Quelle intention annule l'effet de la réunion ?", choix: ["Vouloir partager un berger", "Vouloir économiser l'eau", "Vouloir payer moins de zakât", "Vouloir aider un voisin"], bonne: 2, explication: "« فَإِنْ قَصَدَا ذَلِكَ فَلَا أَثَرَ لِلْخُلْطَةِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : ton voisin te propose de réunir vos troupeaux la semaine où le collecteur arrive, « pour ne donner qu'une bête ». Que se passe-t-il ?", choix: ["Vous ne donnez qu'une bête", "Chacun paie comme avant", "Vous ne donnez rien", "Lui seul paie"], bonne: 1, explication: "« وَيُؤْخَذَانِ بِمَا كَانَا عَلَيْهِ » (al-Ḥaṭṭāb)." },
      { q: "Et ceux qui séparent leurs troupeaux pour payer moins ?", choix: ["Ils ne doivent rien", "On les félicite", "Ils choisissent", "On les traite comme s'ils étaient réunis"], bonne: 3, explication: "« وَلا يُفَرَّقُ بَيْنَ مُجْتَمِعٍ خَشْيَةَ الصَّدَقَةِ » (hadith, dans at-Tawḍīḥ)." },
      { q: "Qu'est-ce qui rend une réunion suspecte ?", choix: ["Des signes, et une date trop proche", "Le grand nombre de bêtes", "La race des bêtes", "L'âge des éleveurs"], bonne: 0, explication: "« وَيَثْبُتُ الْفِرَارُ بِالْقَرِينَةِ وَالْقُرْبِ عَلَى الْمَشْهُورِ » (Ibn ʿArafa, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "266" },
    alertes: [
      "Texte : Mawāhib (569/816) porte, d'après al-Bājī, « لَا يُؤْخَذُ بِنَقْضِ حَالِهِمَا » ; lire « بِنَقِيضِ », « à l'inverse de leur état », comme Ibn ʿArafa (16968/465) (n° 1539).",
      "Le « ص » de Mawāhib porte « إنَّ نُوِيَتْ » (n° 1506).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 439–440 (Shamela 21604, pages 438–439) ; témoins : al-Kharashī et al-ʿAdawī (91/511) ; al-Mawwāq (21611/825–826) ; ʿUlaysh (21614/539) ; at-Tawḍīḥ (14442/795–798)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-32",
    kitab: "zak", bab: "01", fasl: "01", ordre: 32,
    titre: "Chacun est libre et musulman",
    titre_ar: "وَكُلٌّ حُرٌّ مُسْلِمٌ",
    objectif: "Connaître la deuxième et la troisième condition.",
    matn: "وَكُلٌّ حُرٌّ مُسْلِمٌ",
    regle_pratique: "Tous ceux qui réunissent leurs troupeaux doivent être musulmans et libres. Sinon, celui qui doit la zakât la paie comme s'il était seul.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Le musulman libre calcule sur ses seules bêtes ; les autres bêtes ne comptent pas (al-Dardīr)."
    },
    explication: "La zakât est un acte d'adoration : elle ne concerne pas l'éleveur non musulman. Si tu gardes tes bêtes avec les siennes, vous ne formez pas un seul groupe pour la zakât. Tu calcules sur ton troupeau, et sur lui seul. À l'époque de ces textes, il existait aussi des esclaves ; eux non plus ne devaient pas la zakât, et la même règle s'appliquait. Al-Ḥaṭṭāb rapporte de Mālik le cas d'un homme et de son esclave qui avaient chacun vingt moutons : ni l'un ni l'autre ne devait rien.",
    aqwal: [
      { auteur: "At-Tawḍīḥ", avis: "Si un seul remplit la condition, il paie comme s'il était seul.", statut: "mashhur" },
      { auteur: "Ibn al-Mājishūn (par at-Tawḍīḥ)", avis: "Il paie sa part de la zakât commune, et la part de l'autre tombe.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَا عِبْرَةَ بِالْخُلْطَةِ وَزَكَّى مُحَصِّلُ الشُّرُوطِ زَكَاةَ انْفِرَادٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Ibn Kināna disait que le maître paie la zakât sur tout, ses biens et ceux de son esclave ; Ibn al-Qāsim met en garde avec force contre cet avis (dans Mawāhib)."
    ],
    divergences: [
      "Un seul des deux remplit la condition : il paie seul (avis le plus répandu), ou il paie sa part du compte commun (Ibn al-Mājishūn)."
    ],
    exemple: "Farid a quatre-vingts moutons. Il partage un berger et un puits avec Pierre, qui n'est pas musulman et en a quarante. Farid ne calcule pas sur cent vingt. Il calcule sur ses quatre-vingts : une bête, entièrement à sa charge.",
    erreurs_frequentes: [
      "Répartir la bête due avec un éleveur qui ne doit pas la zakât.",
      "Croire qu'il est interdit de garder ses bêtes avec celles d'un non-musulman : le texte ne parle que du calcul."
    ],
    termes: [
      { ar: "خُلْطَة", translit: "khoulta", def: "Le fait de réunir des troupeaux dont chacun garde ses propres bêtes." },
      { ar: "خَلِيط", translit: "khalît", def: "Celui qui réunit son troupeau à celui d'un autre." }
    ],
    quiz: [
      { q: "Tu réunis ton troupeau à celui d'un éleveur non musulman. Comment calcules-tu ?", choix: ["Sur toutes les bêtes", "Sur la moitié de tout", "Tu ne dois plus rien", "Sur tes bêtes seulement"], bonne: 3, explication: "« وَيُزَكِّي الْمُسْلِمُ عَلَى حُكْمِ الِانْفِرَادِ » (al-Kharashī)." },
      { q: "Mise en situation : tu as cinquante moutons, ton voisin non musulman en a cinquante. Que donnes-tu ?", choix: ["Une bête, à ta charge", "Une demi-bête", "Deux bêtes", "Rien"], bonne: 0, explication: "Cinquante moutons : une bête ; l'autre troupeau ne compte pas." },
      { q: "Quel savant proposait de payer sa part du compte commun ?", choix: ["Al-Dardīr", "Ibn al-Mājishūn", "Ibn ʿArafa", "Al-Kharashī"], bonne: 1, explication: "« خِلَافًا لِابْنِ الْمَاجِشُونِ » (Ibn ʿArafa, par al-Mawwāq)." },
      { q: "Un seul des deux remplit la condition. La réunion compte-t-elle ?", choix: ["Oui, pour les deux", "Oui, à moitié", "Non", "Oui, l'année suivante"], bonne: 2, explication: "« فَإِنْ فُقِدَا أَوْ أَحَدُهُمَا فَلَا عِبْرَةَ بِالْخُلْطَةِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "266-267" },
    alertes: [
      "Le segment parle d'un statut qui n'existe plus ; la fiche le mentionne parce que le texte de Khalīl le nomme.",
      "Texte : at-Tawḍīḥ (14442/801) porte « يزكي على حكم الإفراط » ; lire « الانفراد », comme al-Kharashī (n° 1540).",
      "Le « ص » de Mawāhib porte « وَكُلُّ حُرٍّ » (n° 1507).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 439–440 (Shamela 21604, pages 438–439) ; témoins : al-Kharashī et al-ʿAdawī (91/511) ; al-Mawwāq (21611/826) ; ʿUlaysh (21614/539) ; at-Tawḍīḥ (14442/801)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-33",
    kitab: "zak", bab: "01", fasl: "01", ordre: 33,
    titre: "Chacun possède assez de bêtes pour devoir la zakât",
    titre_ar: "مَلَكَ نِصَابًا",
    objectif: "Connaître la quatrième condition : le minimum pour chacun.",
    matn: "مَلَكَ نِصَابًا",
    regle_pratique: "Chacun doit posséder à lui seul assez de bêtes pour devoir la zakât. Deux petits troupeaux réunis ne font pas une zakât.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Si un seul a le minimum, il paie seul, sur ses bêtes. Si aucun ne l'a, personne ne doit rien, même si le total l'atteint (al-Mudawwana, par al-Mawwāq)."
    },
    explication: "Deux frères ont chacun vingt moutons. Ensemble, quarante. Doivent-ils une bête ? Non, car aucun des deux ne la devait seul. La réunion change le calcul de ceux qui doivent déjà la zakât ; elle ne la crée pas. Faut-il avoir mis tout son troupeau en commun ? Non. Il suffit de posséder le minimum, même si l'on n'en a réuni qu'une partie. On ajoute alors au troupeau commun les bêtes laissées à part. Al-Ḥaṭṭāb étend le principe : des associés dans un champ, un verger ou une somme d'argent ne doivent la zakât que si la part de chacun atteint le minimum.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Chacun doit avoir de quoi devoir la zakât.", statut: "non_precise" },
      { auteur: "Ibn Wahb (par Ibn Rushd, dans at-Tawḍīḥ)", avis: "Il suffit que le total atteigne le minimum.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « مَلَكَ نِصَابًا) وَخَالَطَ بِهِ أَوْ بِبَعْضِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Si le collecteur prend quand même une bête à deux éleveurs qui n'ont pas chacun le minimum, en suivant un autre avis, ils se la partagent selon le nombre de leurs bêtes (al-Mudawwana, par al-Mawwāq)."
    ],
    divergences: [
      "Faut-il réunir au moins le minimum ? Non : le posséder suffit (Ibn ʿAbd as-Salām, retenu par al-Bunānī et al-ʿAdawī) ; at-Tawḍīḥ l'exige, avis jugé faible (al-Dasūqī)."
    ],
    exemple: "Moussa a trente chèvres, sa sœur Safia en a cinquante. Ils les gardent ensemble. Moussa ne doit rien. Safia doit une chèvre, comme si elle était seule.",
    erreurs_frequentes: [
      "Additionner les bêtes de deux personnes pour atteindre le minimum.",
      "Faire payer une part à celui qui ne possède pas le minimum."
    ],
    termes: [
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." },
      { ar: "خُلْطَة", translit: "khoulta", def: "Le fait de réunir des troupeaux dont chacun garde ses propres bêtes." }
    ],
    quiz: [
      { q: "Deux voisins ont chacun vingt-cinq moutons et les réunissent. Que doivent-ils ?", choix: ["Rien", "Une bête", "Une demi-bête chacun", "Deux bêtes"], bonne: 0, explication: "« فَلَا زَكَاةَ عَلَيْهِمَا » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Mise en situation : tu as soixante moutons, ton ami dix. Vous les réunissez. Qui paie quoi ?", choix: ["Vous partagez une bête", "Vous donnez deux bêtes", "Tu donnes une bête, ton ami rien", "Ton ami paie la plus petite part"], bonne: 2, explication: "« وَالزَّكَاةُ عَلَى مَنْ بَلَغَ حَظُّهُ ذَلِكَ خَاصَّةً » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Faut-il mettre tout son troupeau en commun ?", choix: ["Oui, toujours", "Non, une partie suffit", "Oui, sauf les agneaux", "Non, sauf pour les chameaux"], bonne: 1, explication: "« وَخَالَطَ بِهِ أَوْ بِبَعْضِهِ » (al-Dardīr)." },
      { q: "Trois associés récoltent ensemble. Quand un associé doit-il la zakât ?", choix: ["Dès que le total l'atteint", "Jamais, car il est associé", "Si les autres sont d'accord", "Si sa part atteint le minimum"], bonne: 3, explication: "« إذَا بَلَغَ حَظُّ كُلٍّ مِنْهُمْ مَا فِيهِ الزَّكَاةُ » (Mālik, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "267" },
    alertes: [
      "Le « ص » de Mawāhib porte « مَلَكَا نِصَابًا » ; al-Dardīr et ʿUlaysh ont « مَلَكَ ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 440 (Shamela 21604, page 439) ; témoins : al-Kharashī et al-ʿAdawī (91/511) ; al-Mawwāq (21611/826) ; ʿUlaysh (21614/539) ; at-Tawḍīḥ (14442/800)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-34",
    kitab: "zak", bab: "01", fasl: "01", ordre: 34,
    titre: "Chacun les possède depuis une année",
    titre_ar: "بِحَوْلٍ",
    objectif: "Connaître la cinquième condition : une année pour chacun.",
    matn: "بِحَوْلٍ",
    regle_pratique: "Chacun doit posséder ses bêtes depuis une année entière. En revanche, la réunion elle-même n'a pas besoin de durer un an.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Si l'année n'est finie que pour l'un des deux, il paie seul, sur ses bêtes ; l'autre ne doit encore rien (al-Dasūqī)."
    },
    explication: "De quelle année parle-t-on ? De celle de la propriété, et non de celle de la réunion. Tu possèdes ton troupeau depuis janvier. En juillet, tu le réunis à celui d'un voisin, qui a le sien depuis janvier aussi. En janvier suivant, vous payez comme un seul propriétaire, après six mois de réunion seulement. Mais il ne faut pas se réunir tout à la fin : une réunion faite environ un mois avant l'échéance ne compte pas, dit al-Dardīr. Al-Ḥaṭṭāb ajoute une condition que Khalīl a laissée de côté, tant elle est claire : les bêtes doivent être de la même espèce.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Si l'année n'est finie que pour l'un, lui seul paie ; l'autre attend.", statut: "non_precise" },
      { auteur: "Certains élèves de Mālik (par Ibn ʿAbd al-Barr, dans at-Tawḍīḥ)", avis: "La réunion doit durer une année entière.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَلَا يُشْتَرَطُ مُرُورُ الْحَوْلِ مِنْ يَوْمِ الِاخْتِلَاطِ بَلْ يَكْفِي اخْتِلَاطُهُمَا فِي الْأَثْنَاءِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "L'année part du jour où l'on a acquis les bêtes, ou de la dernière zakât (al-Dardīr)."
    ],
    divergences: [
      "Quand la réunion est-elle trop proche de l'échéance ? À un mois environ (al-Dardīr), à moins d'un mois (al-Kharashī, d'après Ibn Ḥabīb), à deux mois, ou quand le collecteur est sur le point d'arriver (Ibn al-Mawwāz) ; al-ʿAdawī rapporte ces avis."
    ],
    exemple: "Mamadou a cent moutons depuis plus d'un an. Son neveu vient d'en acheter cinquante, il y a trois mois. Ils les gardent ensemble. Cette année, Mamadou donne une bête pour ses cent moutons. Son neveu ne doit encore rien.",
    erreurs_frequentes: [
      "Attendre que la réunion ait duré un an.",
      "Faire payer celui dont l'année n'est pas finie."
    ],
    termes: [
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." },
      { ar: "خُلْطَة", translit: "khoulta", def: "Le fait de réunir des troupeaux dont chacun garde ses propres bêtes." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "De quelle année s'agit-il ?", choix: ["De celle de la réunion", "De celle de la propriété", "De celle du berger", "De l'âge des bêtes"], bonne: 1, explication: "« الْحَوْلَ قَدْ صَاحَبَ الْمِلْكَ وَإِنْ لَمْ يُصَاحِبْ الْخُلْطَةَ » (al-Dasūqī)." },
      { q: "Vous possédez vos bêtes depuis un an, et les gardez ensemble depuis six mois. Comptez-vous comme un seul ?", choix: ["Oui", "Non, il manque six mois", "Non, il faut deux ans", "Oui, mais à moitié"], bonne: 0, explication: "« سِتَّةُ أَشْهُرٍ مِنْ الْخُلْطَةِ زَكَّيَا زَكَاةَ خُلْطَةٍ » (al-Dasūqī)." },
      { q: "Mise en situation : ton année est finie, celle de ton voisin finit dans cinq mois. Vos troupeaux sont réunis. Que se passe-t-il ?", choix: ["Vous payez ensemble", "Tu attends cinq mois", "Il paie pour vous deux", "Tu paies seul, sur tes bêtes"], bonne: 3, explication: "« وَيُزَكِّي مَنْ حَالَ الْحَوْلُ عَلَى مَاشِيَتِهِ زَكَاةَ انْفِرَادٍ » (al-Dasūqī)." },
      { q: "Quelle condition al-Ḥaṭṭāb ajoute-t-il ?", choix: ["Des bêtes du même âge", "Des bêtes du même prix", "Des bêtes de la même espèce", "Des bêtes nées ensemble"], bonne: 2, explication: "« اتِّحَادَ نَوْعَيْ الْمَاشِيَةِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "267" },
    alertes: [
      "Texte : al-Dardīr (21604/439) porte « وَلَمْ تُؤَثِّرْ الْخُلْطَةُ » ; al-Dasūqī, qui le cite, a « لَمْ تُؤَثِّرْ », sans « et » : c'est la réponse à « si » (n° 1541).",
      "Texte : al-Mawwāq (21611/827) porte « سِتَّةَ أَشْهُرٍ بِعُذْرِ زَكَاتِهَا » ; lecture proposée d'après le sens : « بَعْدَ زَكَاتِهَا », « après sa zakât » (n° 1542).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 440 (Shamela 21604, page 439) ; témoins : al-Kharashī et al-ʿAdawī (91/511) ; al-Mawwāq (21611/826–827) ; ʿUlaysh (21614/539) ; at-Tawḍīḥ (14442/797, 800)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-35",
    kitab: "zak", bab: "01", fasl: "01", ordre: 35,
    titre: "Ils partagent la plupart des cinq choses qui suivent",
    titre_ar: "وَاجْتَمَعَا بِمِلْكٍ أَوْ مَنْفَعَةٍ فِي الْأَكْثَرِ",
    objectif: "Connaître la sixième condition : partager la plupart de cinq choses.",
    matn: "وَاجْتَمَعَا بِمِلْكٍ أَوْ مَنْفَعَةٍ فِي الْأَكْثَرِ",
    regle_pratique: "Les troupeaux doivent partager au moins trois choses sur les cinq de la fiche suivante, que ces choses leur appartiennent ou qu'ils en aient seulement l'usage.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "S'ils en partagent moins de trois, on ne les compte pas comme un seul troupeau."
    },
    explication: "Deux éleveurs disent : « Nos troupeaux sont réunis. » Que doivent-ils avoir en commun ? Khalīl compte cinq choses, et il en demande « la plupart » : trois ou plus. Faut-il les posséder ensemble ? Pas forcément, dit al-Ḥaṭṭāb : cela vaut pour les cinq, on peut en être propriétaire ou seulement en avoir l'usage. Un puits creusé à deux convient. Un pré loué convient aussi, un bélier prêté, ou une rivière ouverte à tous.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par at-Tawḍīḥ)", avis: "Il faut trois choses en commun.", statut: "non_precise" },
      { auteur: "Al-Abharī (par at-Tawḍīḥ)", avis: "Deux suffisent.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (par at-Tawḍīḥ)", avis: "Le berger commun suffit.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فِي الْأَكْثَرِ) وَهُوَ ثَلَاثَةٌ أَوْ أَكْثَرُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Personne n'exige les cinq à la fois (al-Bājī, par at-Tawḍīḥ).",
      "L'avis d'Ibn Ḥabīb ne contredit pas vraiment la règle : des troupeaux qui ont le même berger partagent d'ordinaire la plupart des autres choses (at-Tawḍīḥ)."
    ],
    divergences: [
      "Combien de choses en commun : trois (Ibn al-Qāsim, avis retenu), deux (al-Abharī), ou le berger seul (Ibn Ḥabīb)."
    ],
    exemple: "Zaki et Nour ont le même berger et le même bélier, et leurs bêtes boivent à la même rivière. La nuit, chacun rentre les siennes chez lui. Trois choses sur cinq : leurs troupeaux comptent comme un seul.",
    erreurs_frequentes: [
      "Exiger que tout soit commun.",
      "Croire qu'il faut être propriétaire du puits ou du pré."
    ],
    termes: [
      { ar: "خُلْطَة", translit: "khoulta", def: "Le fait de réunir des troupeaux dont chacun garde ses propres bêtes." },
      { ar: "مِلْك", translit: "milk", def: "Propriété : le droit de disposer librement d'un bien." }
    ],
    quiz: [
      { q: "Combien de choses faut-il partager, au moins ?", choix: ["Une", "Deux", "Cinq", "Trois"], bonne: 3, explication: "« وَهُوَ ثَلَاثَةٌ أَوْ أَكْثَرُ » (al-Dardīr)." },
      { q: "Une rivière ouverte à tous peut-elle compter ?", choix: ["Non, il faut la posséder", "Oui, l'usage suffit", "Non, sauf si elle est louée", "Oui, mais pour les vaches seulement"], bonne: 1, explication: "« إبَاحَةٍ لِلنَّاسِ كَنَهْرٍ » (al-Dardīr)." },
      { q: "Mise en situation : vos troupeaux n'ont en commun que le puits et le bélier. Comptent-ils comme un seul ?", choix: ["Oui, deux suffisent d'après l'avis retenu", "Oui, à cause du puits", "Non, il en manque une", "Non, il en manque trois"], bonne: 2, explication: "Il faut la plupart des cinq, donc trois au moins." },
      { q: "Qui pensait que deux choses suffisent ?", choix: ["Al-Abharī", "Ibn al-Qāsim", "Al-Dardīr", "Khalīl"], bonne: 0, explication: "« وبالاثنين للأبهري » (at-Tawḍīḥ)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "267" },
    alertes: [
      "Le « ص » de Mawāhib porte « بِمِلْكٍ أَوْ مَنْفَعَةٍ » seulement ; le reste du segment suit al-Dardīr.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 440 (Shamela 21604, page 439) ; témoins : al-Kharashī et al-ʿAdawī (91/511) ; al-Mawwāq (21611/827) ; ʿUlaysh (21614/539) ; at-Tawḍīḥ (14442/798, 800)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-36",
    kitab: "zak", bab: "01", fasl: "01", ordre: 36,
    titre: "Ces cinq choses : l'eau, le lieu de repos, l'abri de nuit, le berger et le mâle reproducteur",
    titre_ar: "مِنْ مَاءٍ وَمَرَاحٍ وَمَبِيتٍ وَرَاعٍ بِإِذْنِهِمَا وَفَحْلٍ",
    objectif: "Connaître les cinq choses que des troupeaux réunis peuvent partager.",
    matn: "مِنْ مَاءٍ وَمَرَاحٍ وَمَبِيتٍ وَرَاعٍ بِإِذْنِهِمَا وَفَحْلٍ",
    regle_pratique: "Les cinq choses sont : l'eau, le lieu où les bêtes se rassemblent, l'abri de nuit, le berger, avec l'accord des propriétaires, et le mâle reproducteur.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Un berger commun sans l'accord des propriétaires ne compte pas parmi les cinq (al-Dardīr)."
    },
    explication: "Prenons-les une par une. L'eau : un puits commun, une rivière, ou le puits de l'un, que l'autre peut utiliser. Le مَرَاح (marâh) : l'endroit où les bêtes se reposent dans la journée, ou se rassemblent avant de rentrer. L'abri de nuit : là où elles dorment. Al-Ḥaṭṭāb distingue ces deux lieux par une voyelle : avec un « a », marâh, c'est le lieu de rassemblement ; avec un « ou », mourâh, c'est celui de la nuit. Puisque Khalīl nomme la nuit à part, il veut dire ici le premier. Le berger : un seul pour tous, ou plusieurs qui s'entraident. Le mâle : un seul bélier pour tous, ou plusieurs qui servent tout le troupeau.",
    aqwal: [
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "Plusieurs bergers qui s'entraident comptent, si les propriétaires sont d'accord et si le troupeau est assez grand pour en avoir besoin.", statut: "qawl" },
      { auteur: "Ibn al-Qāsim et Ibn Ḥabīb (rapporté par al-Dasūqī)", avis: "Il suffit que les bergers s'entraident, que le troupeau soit grand ou petit.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَرَاعٍ) لِجَمِيعِهَا أَوْ لِكُلِّ مَاشِيَةٍ رَاعٍ وَتَعَاوَنَا وَلَوْ لَمْ يَحْتَجْ لَهُمَا » (al-Dardīr), « عَلَى الْمُعْتَمَدِ خِلَافًا لِلْبَاجِيِّ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Plusieurs lieux de repos ou plusieurs abris de nuit ne gênent pas, si le troupeau en a besoin (al-Dardīr, al-Dasūqī).",
      "Le mâle commun n'est demandé que si les bêtes sont de la même sorte : on ne le demande pas entre des moutons et des chèvres (al-Dardīr)."
    ],
    divergences: [
      "Plusieurs bergers pour un petit troupeau : cela compte (al-Dardīr, al-Dasūqī : avis retenu), ou non (al-Bājī, jugé juste par at-Tawḍīḥ)."
    ],
    exemple: "Deux familles ont chacune leur berger. Le jour, les deux bergers mènent ensemble les deux troupeaux, avec l'accord des familles. Le berger compte donc parmi les choses communes. Les bêtes boivent au même puits et dorment dans le même enclos : trois choses, cela suffit.",
    erreurs_frequentes: [
      "Compter un berger commun que les propriétaires n'ont pas accepté.",
      "Exiger un seul berger : plusieurs conviennent, s'ils s'entraident."
    ],
    termes: [
      { ar: "خُلْطَة", translit: "khoulta", def: "Le fait de réunir des troupeaux dont chacun garde ses propres bêtes." },
      { ar: "فَحْل", translit: "fahl", def: "Le mâle reproducteur du troupeau." }
    ],
    quiz: [
      { q: "Laquelle de ces choses ne fait pas partie des cinq ?", choix: ["L'eau", "La marque sur les bêtes", "Le berger", "L'abri de nuit"], bonne: 1, explication: "« مِنْ مَاءٍ وَمَرَاحٍ وَمَبِيتٍ وَرَاعٍ بِإِذْنِهِمَا وَفَحْلٍ »." },
      { q: "Mise en situation : vos bergers ont réuni vos troupeaux sans vous le dire. Le berger compte-t-il ?", choix: ["Oui, le fait suffit", "Oui, s'ils sont honnêtes", "Non, il faut votre accord", "Non, un berger ne compte jamais"], bonne: 2, explication: "« وَإِلَّا لَمْ يَصِحَّ عَدُّهُ مِنْ الْأَكْثَرِ » (al-Dardīr)." },
      { q: "Que veut dire « marâh » dans ce passage ?", choix: ["Le lieu où les bêtes se rassemblent", "Le lieu où elles dorment", "Le chemin du marché", "L'enclos des malades"], bonne: 0, explication: "« وَالْمَعْنَى الثَّانِي هُوَ الْمُرَادُ فِي كَلَامِ الْمُصَنِّفِ لِذِكْرِهِ الْمَبِيتَ » (al-Ḥaṭṭāb)." },
      { q: "Tu as des moutons, ton voisin des chèvres. Faut-il un mâle commun ?", choix: ["Oui, un bélier", "Oui, un bouc", "Oui, un bélier et un bouc", "Non, ce n'est pas demandé ici"], bonne: 3, explication: "« إنْ كَانَتْ مِنْ صِنْفٍ وَاحِدٍ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "267" },
    alertes: [
      "Le « ص » de Mawāhib et ʿUlaysh écrivent « وَمُرَاحٍ » (n° 1508) ; le texte retenu, « وَمَرَاحٍ », suit al-Dardīr et l'explication d'al-Ḥaṭṭāb.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 440 (Shamela 21604, page 439) ; témoins : al-Kharashī et al-ʿAdawī (91/511) ; al-Mawwāq (21611/827–828) ; ʿUlaysh (21614/539) ; at-Tawḍīḥ (14442/798–799)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-37",
    kitab: "zak", bab: "01", fasl: "01", ordre: 37,
    titre: "Ce partage sert à s'entraider",
    titre_ar: "بِرِفْقٍ",
    objectif: "Savoir dans quel but on partage ces choses.",
    matn: "بِرِفْقٍ",
    regle_pratique: "Ce que l'on partage doit servir à s'entraider : un voisinage par hasard ne suffit pas.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Une chose commune par accident ne compte pas parmi les cinq (al-Bājī, par al-Mawwāq)."
    },
    explication: "Khalīl termine par un seul mot, بِرِفْقٍ : « pour s'aider ». À quoi se rapporte-t-il ? Au mâle seulement, qu'il vient de nommer ? Non, dit al-Ḥaṭṭāb : apparemment, aux cinq choses. Al-Dasūqī donne le détail. Pour l'eau, on partage vraiment le puits. Pour les bergers, ils travaillent ensemble. Pour le bélier, son propriétaire l'a mis à la disposition de tout le troupeau. Voici un contre-exemple d'al-Bājī. Chaque éleveur garde son bélier pour ses brebis. Parfois, le bélier de l'un passe chez l'autre. Ce n'est pas un bélier commun : personne ne l'a voulu.",
    aqwal: [
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "Si chacun garde son mâle pour ses bêtes, et qu'il s'échappe parfois vers les autres, cela ne compte pas.", statut: "non_precise" },
      { auteur: "Ash-Shāmil (dans Mawāhib)", avis: "S'ils réunissent leurs bêtes pour s'entraider, ils sont comme un seul propriétaire.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « بِرِفْقٍ) رَاجِعٌ لِلْجَمِيعِ » (al-Dardīr) ; « أَيْ بِقَصْدِ التَّرَافُقِ وَالتَّعَاوُنِ فِي جَمِيعِ مَا تَقَدَّمَ لَا بِقَصْدِ الْفِرَارِ مِنْ الزَّكَاةِ » (al-Dasūqī).",
    tarjih_hattab: "« Pour s'aider » se rapporte aux cinq choses : « وَالظَّاهِرُ رُجُوعُهُ لِلْجَمِيعِ ».",
    tanbihat: [
      "ʿUlaysh y voit l'explication de la première condition : vouloir la réunion, c'est vouloir s'aider, et non fuir la zakât (fiche 31)."
    ],
    divergences: [],
    exemple: "Les troupeaux d'Adel et de Jamal se croisent chaque soir au même point d'eau, au bord de la route. Chacun a son berger, son enclos et son bélier. Ils ne se sont jamais entendus sur rien : leurs troupeaux restent séparés, et chacun paie la zakât du sien.",
    erreurs_frequentes: [
      "Prendre un simple voisinage pour une réunion de troupeaux.",
      "Croire que ce mot ne parle que du mâle."
    ],
    termes: [
      { ar: "خُلْطَة", translit: "khoulta", def: "Le fait de réunir des troupeaux dont chacun garde ses propres bêtes." },
      { ar: "فَحْل", translit: "fahl", def: "Le mâle reproducteur du troupeau." }
    ],
    quiz: [
      { q: "À quoi se rapporte « pour s'aider », selon al-Ḥaṭṭāb ?", choix: ["Au mâle seulement", "À l'eau seulement", "Aux cinq choses", "Au collecteur"], bonne: 2, explication: "« وَالظَّاهِرُ رُجُوعُهُ لِلْجَمِيعِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le bélier de ton voisin saute parfois la clôture et vient chez toi. Est-ce un bélier commun ?", choix: ["Oui, il sert les deux troupeaux", "Oui, si des agneaux naissent", "Non, sauf s'il vient la nuit", "Non, personne ne l'a voulu"], bonne: 3, explication: "« لِأَنَّ الِارْتِفَاقَ بِذَلِكَ لَمْ يُقْصَدْ » (al-Bājī, par al-Mawwāq)." },
      { q: "Quand plusieurs bergers comptent-ils comme un berger commun ?", choix: ["Quand ils s'entraident", "Quand ils sont parents", "Quand ils ont le même salaire", "Quand ils se connaissent"], bonne: 0, explication: "« وَفِي الرَّاعِي التَّعَاوُنُ حَيْثُ تَعَدَّدَ » (al-Dasūqī)." },
      { q: "Quel but est contraire à cette entraide ?", choix: ["Dépenser moins en foin", "Payer moins de zakât", "Mieux garder les bêtes", "Creuser un puits ensemble"], bonne: 1, explication: "« لَا بِقَصْدِ الْفِرَارِ مِنْ الزَّكَاةِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "267-268" },
    alertes: [
      "L'exemple du point d'eau est de notre part : les deux troupeaux n'y partagent qu'une chose, et sans entente.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 440 (Shamela 21604, page 439) ; témoins : al-Kharashī et al-ʿAdawī (91/511) ; al-Mawwāq (21611/827–828) ; ʿUlaysh (21614/539) ; at-Tawḍīḥ (14442/799)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-261 */
  /* Unité 262 — zak-01-01-37b à -41 : qui rembourse quoi entre éleveurs */
  {
    id: "zak-01-01-37b",
    kitab: "zak", bab: "01", fasl: "01", ordre: 37,
    titre: "Celui à qui l'on a pris la bête se fait rembourser la part de l'autre",
    titre_ar: "وَرَاجَعَ الْمَأْخُوذُ مِنْهُ شَرِيكَهُ بِنِسْبَةِ عَدَدَيْهِمَا",
    objectif: "Savoir partager entre éleveurs la zakât que le collecteur a prise chez un seul.",
    matn: "وَرَاجَعَ الْمَأْخُوذُ مِنْهُ شَرِيكَهُ بِنِسْبَةِ عَدَدَيْهِمَا",
    regle_pratique: "Si le collecteur prend chez un seul éleveur la zakât due pour les troupeaux réunis, les autres lui remboursent leur part, selon le nombre de bêtes de chacun.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Des troupeaux réunis comptent comme un seul. Le collecteur prend donc la zakât où il la trouve : parfois tout chez le même éleveur. Il faut ensuite rétablir l'équilibre. C'est le تَرَاجُع (tarâjouʿ), le remboursement. Comment calculer ? On additionne toutes les bêtes, puis on regarde quelle part du total chacun possède. Exemple d'al-Dardīr : l'un a neuf chameaux, l'autre six. Cela fait quinze chameaux, donc trois moutons à donner. Neuf sur quinze, ce sont trois cinquièmes ; six sur quinze, deux cinquièmes. Le premier supporte trois cinquièmes de la valeur des trois moutons, le second deux cinquièmes. Celui qui a tout donné réclame à l'autre sa part.",
    aqwal: [
      { auteur: "Avis rapporté sans attribution (al-Kharashī)", avis: "Quand chacun des deux a des bêtes en surplus, comme neuf et six chameaux, tous sont d'accord sur ce partage.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَيَرْجِعُ الْمَأْخُوذُ مِنْهُ عَلَى الْآخَرِ بِمَا عَلَيْهِ » (al-Dardīr) ; « بِنِسْبَةِ عَدَدِ كُلٍّ مِنْهُمَا لِمَجْمُوعِ الْعَدَدَيْنِ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Khalīl dit « son associé » ; il veut dire celui qui a réuni son troupeau au sien, et non le copropriétaire des mêmes bêtes (al-Dasūqī, al-ʿAdawī).",
      "La règle vaut aussi quand le collecteur a pris chez les deux, mais trop chez l'un : il réclame ce qui dépasse sa part (al-Dardīr, ʿUlaysh).",
      "Ce calcul par le nombre suppose des bêtes de même espèce (al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Yanis a dix chameaux, Karim quinze. Pour vingt-cinq chameaux, le collecteur prend une chamelle d'un an, chez Karim. Elle vaut 1 000 euros. Yanis possède deux cinquièmes du troupeau : il verse 400 euros à Karim. Karim supporte les 600 euros qui restent.",
    erreurs_frequentes: [
      "Laisser toute la charge à celui chez qui le collecteur s'est servi.",
      "Partager à parts égales, sans regarder le nombre de bêtes."
    ],
    termes: [
      { ar: "تَرَاجُع", translit: "tarâjouʿ", def: "Le remboursement entre éleveurs, quand le collecteur a pris chez l'un la part de l'autre." },
      { ar: "خَلِيط", translit: "khalît", def: "Celui qui réunit son troupeau à celui d'un autre." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Selon quoi partage-t-on la charge ?", choix: ["À parts égales", "Selon la richesse de chacun", "Selon le nombre de bêtes de chacun", "Selon le choix du collecteur"], bonne: 2, explication: "« بِنِسْبَةِ عَدَدِ كُلٍّ مِنْهُمَا لِمَجْمُوعِ الْعَدَدَيْنِ » (al-Dasūqī)." },
      { q: "L'un a neuf chameaux, l'autre six. Quelle part supporte le premier ?", choix: ["Trois cinquièmes", "La moitié", "Deux cinquièmes", "La totalité"], bonne: 0, explication: "« عَلَى صَاحِبِ التِّسْعَةِ ثَلَاثَةُ أَخْمَاسِهَا » (al-Dardīr)." },
      { q: "Mise en situation : le collecteur a pris chez toi toute la zakât du troupeau commun. Que peux-tu faire ?", choix: ["Rien, c'est ta perte", "Reprendre la bête au collecteur", "Ne rien donner l'année suivante", "Réclamer sa part à l'autre éleveur"], bonne: 3, explication: "« فَإِنَّ الْمَأْخُوذَ مِنْهُ يَرْجِعُ عَلَى صَاحِبِهِ » (al-Kharashī)." },
      { q: "Que désigne ici le mot « associé » ?", choix: ["Le copropriétaire des mêmes bêtes", "Celui qui a réuni son troupeau au tien", "Le berger commun", "Le collecteur"], bonne: 1, explication: "« وَأَنَّ الْمُرَادَ بِشَرِيكِهِ خَلِيطُهُ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "268" },
    alertes: [
      "Segment absent du « ص » de Mawāhib : la fiche suit al-Dardīr et al-Dasūqī ; la page indiquée est celle du segment suivant.",
      "Texte : al-Dardīr (21604/439) porte « بِأَنْ تَفِيضَ قِيمَةُ الْمَأْخُوذِ » ; lecture proposée : « تُفَضَّ », « est répartie » ; Ibn ʿArafa (16968/466) emploie ce verbe pour ce partage (n° 1543).",
      "Texte : al-Dardīr (21604/439) vocalise « رَاجَعَ الْمَأْخُوذَ مِنْهُ » ; lire « الْمَأْخُوذُ », sujet du verbe, comme al-Kharashī (n° 1544).",
      "Les nombres de l'exemple sont ceux de ʿUlaysh ; les prix sont de notre part.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 440–441 (Shamela 21604, pages 439–440) ; témoins : al-Kharashī et al-ʿAdawī (91/513) ; ʿUlaysh (21614/539–540) ; at-Tawḍīḥ (14442/801)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-38",
    kitab: "zak", bab: "01", fasl: "01", ordre: 38,
    titre: "On compte toutes les bêtes, même celles en surplus d'un seul des deux",
    titre_ar: "وَلَوْ انْفَرَدَ وَقَصٌ لِأَحَدِهِمَا",
    objectif: "Savoir que les bêtes en surplus entrent dans le partage.",
    matn: "وَلَوْ انْفَرَدَ وَقَصٌ لِأَحَدِهِمَا",
    regle_pratique: "Pour partager la charge, on compte toutes les bêtes de chacun, même celles qui dépassent un palier et n'augmentent pas la zakât.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le وَقَص (waqas), ce sont les bêtes situées entre deux paliers. On doit un mouton pour cinq chameaux, et toujours un seul pour neuf : les quatre de plus ne changent rien. Mais comptent-elles dans le partage ? L'un a neuf chameaux, l'autre cinq. Ensemble, quatorze : deux moutons. Mālik a d'abord dit : un mouton chacun, sans regarder les quatre bêtes en plus. Puis il a changé d'avis : elles comptent. On partage donc les deux moutons en quatorze parts, une par chameau. Le premier en supporte neuf, le second cinq. Chaque part vaut un septième de mouton. Le premier doit donc un mouton et deux septièmes ; le second, cinq septièmes. C'est cet avis que Khalīl retient.",
    aqwal: [
      { auteur: "Mālik, second avis (al-Mudawwana, par al-Dasūqī)", avis: "On partage les deux moutons selon le nombre total de bêtes, surplus compris.", statut: "mashhur" },
      { auteur: "Mālik, premier avis (al-Mudawwana, par al-Dasūqī)", avis: "Un mouton pour chacun ; Mālik a abandonné cet avis.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « عَلَى صَاحِبِ التِّسْعَةِ تِسْعَةُ أَسْبَاعٍ وَعَلَى صَاحِبِ الْخَمْسَةِ خَمْسَةُ أَسْبَاعٍ » (al-Dardīr) ; « وَالْأَخِيرُ مِنْهُمَا هُوَ الْمَشْهُورُ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb s'arrête surtout sur le mot. On dit waqas ou waqs. Pour certains, il ne sert que pour les bovins. Il rappelle qu'on trouve deux avis chez Mālik : la zakât porte-t-elle aussi sur ces bêtes ? (Sanad)",
      "Si le collecteur prend un mouton chez chacun, celui qui a cinq chameaux a trop donné : il réclame deux septièmes de la valeur de son mouton (al-Kharashī)."
    ],
    divergences: [
      "Quand chacun a un surplus, l'accord est-il complet ? Oui, d'après at-Tawḍīḥ. Seulement si les deux surplus réunis font un palier de plus, comme neuf et six, répond al-Bunānī (par al-Dasūqī) ; avec huit et six, on retrouve les deux avis."
    ],
    exemple: "Saïd a neuf chameaux, Nabil cinq. Le collecteur prend deux moutons chez Saïd. Chacun vaut 140 euros : 280 euros en tout, soit 20 euros par chameau. Nabil rembourse 100 euros à Saïd, pour ses cinq chameaux.",
    erreurs_frequentes: [
      "Dire « un mouton chacun » parce que cinq et neuf chameaux doivent chacun un mouton.",
      "Croire que ces bêtes en plus augmentent la zakât : elles changent seulement le partage."
    ],
    termes: [
      { ar: "وَقَص", translit: "waqas", def: "Les bêtes en plus, entre deux paliers, pour lesquelles on ne donne rien." },
      { ar: "تَرَاجُع", translit: "tarâjouʿ", def: "Le remboursement entre éleveurs, quand le collecteur a pris chez l'un la part de l'autre." }
    ],
    quiz: [
      { q: "Qu'est-ce que le waqas ?", choix: ["Une bête malade", "Le premier palier", "La part du collecteur", "Les bêtes entre deux paliers"], bonne: 3, explication: "« هُوَ مَا بَيْنَ الْفَرِيضَتَيْنِ » (al-Ḥaṭṭāb)." },
      { q: "Neuf chameaux et cinq chameaux réunis : deux moutons. Que doit celui qui en a cinq ?", choix: ["Un mouton entier", "Cinq septièmes de mouton", "La moitié d'un mouton", "Rien"], bonne: 1, explication: "« وَعَلَى صَاحِبِ الْخَمْسَةِ خَمْسَةُ أَسْبَاعٍ » (al-Dardīr)." },
      { q: "Mise en situation : tu as neuf chameaux, ton voisin cinq. Il te dit : « un mouton chacun, c'est juste ». Que réponds-tu ?", choix: ["Non, ma part est plus grande que la sienne", "Oui, chacun a passé un seul palier", "Non, il doit donner les deux moutons", "Oui, si nous sommes parents"], bonne: 0, explication: "Un mouton et deux septièmes pour toi : « وَذَلِكَ شَاةٌ كَامِلَةٌ وَسُبْعَانِ » (al-Dasūqī)." },
      { q: "Quel est l'avis de Mālik retenu par Khalīl ?", choix: ["Le premier : un mouton chacun", "Aucun des deux", "Le second : toutes les bêtes comptent", "Celui que choisit le collecteur"], bonne: 2, explication: "« عَلَى الْمَشْهُورِ مِنْ أَنَّ الْأَوْقَاصَ مُزَكَّاةٌ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "268" },
    alertes: [
      "Texte : al-Dasūqī (21604/440) porte « شَاةً وَسَبْعِينَ », « un mouton et soixante-dix » ; lire « وَسُبُعَيْنِ », « et deux septièmes », comme il le calcule lui-même plus bas (n° 1545).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 441 (Shamela 21604, page 440) ; témoins : al-Kharashī et al-ʿAdawī (91/513) ; al-Mawwāq (21611/828) ; ʿUlaysh (21614/540) ; at-Tawḍīḥ (14442/801–802) ; Ibn ʿArafa (16968/466)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-39",
    kitab: "zak", bab: "01", fasl: "01", ordre: 39,
    titre: "Le remboursement se fait en valeur",
    titre_ar: "فِي الْقِيمَةِ",
    objectif: "Savoir sous quelle forme, et à quel prix, on rembourse l'autre éleveur.",
    matn: "فِي الْقِيمَةِ",
    regle_pratique: "On rembourse de l'argent, et non une bête. Le prix est celui de la bête le jour où le collecteur l'a prise.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Deux cas se présentent. Premier cas : l'autre te doit une partie de bête, comme cinq septièmes de mouton. On ne coupe pas un mouton : il paie en argent. Ibn al-Qāsim et Ashhab sont d'accord. Second cas : il te doit une bête entière. L'un a quinze chameaux, l'autre cinq ; ils doivent quatre moutons, pris tous les quatre chez le premier. Le second lui en doit un. Ibn al-Qāsim dit : il en paie la valeur, comme celui qui a fait perdre le bien d'un autre. Ashhab dit : il rend un mouton semblable, comme celui qui a emprunté. Khalīl suit Ibn al-Qāsim. Al-Ḥaṭṭāb le souligne : on paie la valeur même quand on doit une bête entière. Reste le prix. On prend celui du jour où le collecteur est passé, et non celui du jour où l'on rembourse.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (al-Mudawwana, dans Mawāhib)", avis: "On rembourse la valeur, même pour une bête entière (avis mashhûr, dit al-Kharashī), au prix du jour où elle a été prise.", statut: "mashhur" },
      { auteur: "Ashhab (rapporté par al-Dasūqī)", avis: "Pour une bête entière, on rend une bête semblable ; pour une partie, on compte la valeur au jour du remboursement.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَالرُّجُوعُ يَكُونُ (فِي الْقِيمَةِ) يَوْمَ الْأَخْذِ » (al-Dardīr) ; « سَوَاءٌ كَانَ الرُّجُوعُ بِجُزْءٍ أَوْ بِشَاةٍ كَامِلَةٍ خِلَافًا لِأَشْهَبَ فِيهِمَا » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Ibn al-Ḥājib rapporte un avis rare : payer avec une partie de bête. Ibn ʿArafa ne le connaît pas. Ashhab a seulement dit qu'il ne blâmerait pas celui qui l'admet (dans Mawāhib).",
      "Pour le jour du prix, ash-Shāmil ne cite que le premier avis, celui du jour de la prise (al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "En juin, le collecteur prend chez Rachid un mouton que devait Walid. Le mouton vaut alors 150 euros. Walid rembourse en septembre ; les prix sont montés à 200 euros. Il doit 150 euros.",
    erreurs_frequentes: [
      "Imposer à l'autre une bête en remboursement.",
      "Prendre le prix du jour où l'on rembourse."
    ],
    termes: [
      { ar: "قِيمَة", translit: "qîma", def: "Valeur d'une chose, payée en argent." },
      { ar: "تَرَاجُع", translit: "tarâjouʿ", def: "Le remboursement entre éleveurs, quand le collecteur a pris chez l'un la part de l'autre." },
      { ar: "اِسْتِهْلَاك", translit: "istihlâk", def: "La perte d'un bien causée par quelqu'un, qui en doit la valeur." }
    ],
    quiz: [
      { q: "Comment rembourse-t-on une partie de bête ?", choix: ["Avec de la viande", "En argent", "Avec un agneau", "Par du travail"], bonne: 1, explication: "« وَأَمَّا إذَا كَانَ الْوَاجِبُ جُزْءًا فَتَتَعَيَّنُ الْقِيمَةُ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le mouton valait 150 euros quand le collecteur l'a pris ; il en vaut 200 aujourd'hui. Combien dois-tu ?", choix: ["200 euros", "175 euros", "Le prix que l'autre demande", "150 euros"], bonne: 3, explication: "« يَقُولُ تُعْتَبَرُ الْقِيمَةُ يَوْمَ الْأَخْذِ » (Ibn al-Qāsim, par al-Dasūqī)." },
      { q: "Tu dois une bête entière. Que dit Ashhab ?", choix: ["Tu ne dois rien", "Tu dois le double", "Tu rends une bête semblable", "Tu travailles pour l'autre"], bonne: 2, explication: "« وَقَالَ أَشْهَبُ يَرْجِعُ بِمِثْلِهَا » (al-Dasūqī)." },
      { q: "Quel avis Khalīl suit-il ?", choix: ["Celui d'Ibn al-Qāsim : la valeur", "Celui d'Ashhab : une bête semblable", "Les deux, au choix de l'éleveur", "Aucun : il ne se prononce pas"], bonne: 0, explication: "« كَمَا هُوَ ظَاهِرُ قَوْلِ ابْنِ الْقَاسِمِ فِي الْمُدَوَّنَةِ خِلَافًا لِأَشْهَبَ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "268-269" },
    alertes: [
      "Texte : Mawāhib (569/818) porte « بِجُزْءٍ وَحِقَّةٍ », « une partie et une chamelle » ; lire « بِجُزْءٍ مِنْ حِقَّةٍ », « une partie de chamelle », d'après Ibn ʿArafa (16968/466) (n° 1546).",
      "Texte : Mawāhib (569/819) porte « وَتَخْرِيجِ الشَّيْخِ عَلَى أَهْلِ الْمَذْهَبِ » ; lire « عَلَى أَصْلِ أَشْهَبَ », « sur le principe d'Ashhab », d'après Ibn ʿArafa (16968/466) : l'avis du jour du remboursement est tiré d'Ashhab, et non de toute l'école (n° 1547).",
      "Le jour du prix, chez Ashhab : al-Dasūqī et at-Tawḍīḥ lui attribuent l'avis ; Ibn ʿArafa dit qu'on l'a seulement déduit de ses paroles.",
      "Le commentaire de ʿUlaysh porte « بِالْقِيمَةِ » ; le sens est le même.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 441 (Shamela 21604, page 440) ; témoins : al-Kharashī et al-ʿAdawī (91/513) ; al-Mawwāq (21611/828–829) ; ʿUlaysh (21614/540) ; at-Tawḍīḥ (14442/802) ; Ibn ʿArafa (16968/466)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-39b",
    kitab: "zak", bab: "01", fasl: "01", ordre: 39,
    titre: "De même si le collecteur s'est appuyé sur un autre avis pour prendre la bête",
    titre_ar: "كَتَأَوُّلِ السَّاعِي الْأَخْذَ مِنْ نِصَابٍ لَهُمَا أَوْ لِأَحَدِهِمَا وَزَادَ لِلْخُلْطَةِ",
    objectif: "Savoir partager une bête que l'école malikite ne demandait pas, mais que le collecteur a prise d'après un autre avis.",
    matn: "كَتَأَوُّلِ السَّاعِي الْأَخْذَ مِنْ نِصَابٍ لَهُمَا أَوْ لِأَحَدِهِمَا وَزَادَ لِلْخُلْطَةِ",
    regle_pratique: "Si le collecteur prend plus que ne le demande l'école malikite, parce qu'il suit l'avis d'un autre savant, les éleveurs partagent quand même la charge selon le nombre de leurs bêtes.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Chacun doit posséder le minimum à lui seul (fiche 33). Mais d'autres savants ne l'exigent pas. Un collecteur peut suivre leur avis : c'est le تَأَوُّل (ta'awwoul). Khalīl donne deux cas. Un : aucun des deux n'a le minimum, mais leur total l'atteint. Vingt moutons chacun, soit quarante : il en prend un. Ils se le partagent par moitié. Deux : un seul a le minimum, et le collecteur ajoute les bêtes de l'autre. Cent moutons et vingt-cinq : pour cent, il fallait une bête ; pour cent vingt-cinq, il en prend deux. Le premier supporte les quatre cinquièmes des deux bêtes, le second un cinquième. Pourquoi accepter ce que l'école ne demandait pas ? Parce que le collecteur ressemble ici à un juge qui tranche une question discutée : on n'annule pas sa décision (al-Dasūqī).",
    aqwal: [
      { auteur: "Muḥammad et Saḥnoûn (par al-Kharashī et at-Tawḍīḥ)", avis: "Cent et vingt-cinq moutons : on partage les deux bêtes, quatre cinquièmes et un cinquième. Al-ʿAdawī pense que cet avis doit être le plus fort.", statut: "rajih" },
      { auteur: "Ibn ʿAbd al-Ḥakam (par al-Kharashī et at-Tawḍīḥ)", avis: "Celui qui a cent moutons supporte seul la première bête ; on ne partage que la seconde.", statut: "qawl" },
      { auteur: "Rabīʿa (cité par al-ʿAdawī)", avis: "Les deux bêtes étaient vraiment dues. C'est un avis extérieur à l'école.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَعَلَى صَاحِبِ الْمِائَةِ أَرْبَعَةُ أَخْمَاسِهِمَا وَعَلَى الْآخَرِ خُمُسُهُمَا » (al-Dardīr) ; « فَفِي الْمِثَالِ الْأَوَّلِ يَرْجِعُ الْمَأْخُوذُ مِنْهُ عَلَى صَاحِبِهِ بِنِصْفِ قِيمَتِهَا » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Quatre éleveurs ont dix moutons chacun. Le collecteur en prend un, qui vaut quatre dirhams : chacun des trois autres rembourse un dirham (Ibn Rushd, par al-Mawwāq).",
      "S'il en prend deux au lieu d'un, l'un des deux est pris par abus : on ne partage que l'autre. S'ils n'ont pas la même valeur, on partage la moitié de chacun (Ibn al-Qāsim et Ibn Rushd, par al-Mawwāq)."
    ],
    divergences: [],
    exemple: "Ali a cent moutons, Idris vingt-cinq. Le collecteur suit l'avis qui additionne tout : il prend deux moutons de 100 euros chez Ali. Ali supporte 160 euros, Idris lui verse 40 euros.",
    erreurs_frequentes: [
      "Refuser de rembourser parce que, dans l'école malikite, on ne devait rien.",
      "Croire que le passage du collecteur change la règle : l'éleveur ne doit toujours pas de lui-même ce que l'école ne demande pas."
    ],
    termes: [
      { ar: "تَأَوُّل", translit: "ta'awwoul", def: "Agir en s'appuyant sur l'avis d'un savant, même si l'école en suit un autre." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Pourquoi accepte-t-on la décision du collecteur ?", choix: ["Il est plus riche", "Il est toujours infaillible", "L'éleveur a eu tort", "Elle ressemble à celle d'un juge"], bonne: 3, explication: "« أَشْبَهَ حُكْمَ الْحَاكِمِ فِي مَسَائِلِ الْخِلَافِ » (al-Dasūqī)." },
      { q: "Mise en situation : ton frère et toi avez vingt moutons chacun. Le collecteur, qui suit un autre avis, en prend un chez toi. Que te doit ton frère ?", choix: ["La moitié de sa valeur", "Toute sa valeur", "Rien, vous ne deviez rien", "Un quart de sa valeur"], bonne: 0, explication: "« بِنِصْفِ قِيمَتِهَا » (al-Dasūqī)." },
      { q: "Cent moutons et vingt-cinq : le collecteur en prend deux. Quelle part pour celui qui en a vingt-cinq ?", choix: ["La moitié", "Un cinquième", "Un quart", "Rien"], bonne: 1, explication: "« وَعَلَى الْآخَرِ خُمُسُهُمَا » (al-Dardīr)." },
      { q: "Dans ce cas, que demandait l'école malikite au départ ?", choix: ["Deux bêtes, une par éleveur", "Rien à personne", "Une bête, de celui qui en a cent", "Une bête et quart, à partager"], bonne: 2, explication: "« أَنَّ الْمَذْهَبَ لُزُومُ شَاةٍ وَاحِدَةٍ لِصَاحِبِ الْمِائَةِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "268-269" },
    alertes: [
      "Segment absent du « ص » de Mawāhib : la fiche suit al-Dardīr et al-Dasūqī ; les pages indiquées sont celles du segment précédent.",
      "Texte : al-Dasūqī (21604/441) porte « فَلَا يَنْقُصُ », « il ne diminue pas » ; lire « يُنْقَضُ », « on ne l'annule pas », comme al-Kharashī (91/513) : « لَمْ يُنْقَضْ » (n° 1548).",
      "Les prix de l'exemple sont de notre part.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 441–442 (Shamela 21604, pages 440–441) ; témoins : al-Kharashī et al-ʿAdawī (91/513) ; al-Mawwāq (21611/826, 829) ; ʿUlaysh (21614/541) ; at-Tawḍīḥ (14442/802–803)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-39c",
    kitab: "zak", bab: "01", fasl: "01", ordre: 39,
    titre: "Mais on ne se rembourse pas une bête prise par abus",
    titre_ar: "لَا غَصْبًا أَوْ لَمْ يَكْمُلْ لَهُمَا نِصَابٌ",
    objectif: "Savoir quand celui chez qui l'on a pris une bête ne peut rien réclamer.",
    matn: "لَا غَصْبًا أَوْ لَمْ يَكْمُلْ لَهُمَا نِصَابٌ",
    regle_pratique: "Si le collecteur prend une bête par abus, ou alors que toutes les bêtes réunies n'atteignent pas le minimum, celui chez qui il l'a prise supporte seul la perte : il ne réclame rien à l'autre éleveur.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "La bête est perdue pour celui chez qui on l'a prise (al-Dardīr)."
    },
    explication: "Voici la limite de la fiche précédente. Le collecteur ne suit plus l'avis d'un savant : il prend sans droit. Khalīl cite deux cas. Un : il agit par غَصْب (ghasb), volontairement. Deux : le total n'atteint même pas le minimum, comme quinze moutons chacun, soit trente. Il ne s'appuie sur rien : c'est de la pure ignorance. Al-Dardīr rapproche les deux cas : le second est aussi une prise sans droit, mais sans intention. Le résultat est le même. La bête n'a pas été prise au titre de la zakât commune. L'autre éleveur n'y est pour rien : il ne rembourse pas.",
    aqwal: [
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "Si le collecteur a voulu prendre par abus, la perte est pour celui dont il a pris la bête. De même si le total n'atteint pas le minimum.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَهِيَ مُصِيبَةٌ مِمَّنْ أُخِذَ مِنْهُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "L'ignorant est traité comme celui qui prend par abus (al-Kharashī).",
      "Soixante-dix moutons et trente : cent en tout, donc une seule bête. En prendre une de plus est une pure injustice, car la réunion n'y change rien (al-ʿAdawī).",
      "Dans ce cas, la bête réellement due reste due : si elle a été prise chez celui qui ne la devait pas, il la réclame à l'autre (Ibn ʿArafa)."
    ],
    divergences: [],
    exemple: "Farid et Tarek ont chacun quinze moutons. Un collecteur mal informé en prend un chez Farid. Tarek ne lui doit rien : à eux deux, ils n'ont que trente moutons, et aucune zakât n'était due.",
    erreurs_frequentes: [
      "Croire que l'on partage toutes les pertes parce que les troupeaux sont réunis.",
      "Confondre un collecteur qui suit un autre avis et un collecteur qui prend sans aucun appui."
    ],
    termes: [
      { ar: "غَصْب", translit: "ghasb", def: "Usurpation : prendre le bien d'autrui sans droit, par la force ou sans son accord." },
      { ar: "تَأَوُّل", translit: "ta'awwoul", def: "Agir en s'appuyant sur l'avis d'un savant, même si l'école en suit un autre." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Le collecteur a pris une bête par abus. Qui supporte la perte ?", choix: ["Celui chez qui il l'a prise", "Les deux éleveurs, à moitié", "L'autre éleveur, en entier", "Le berger commun"], bonne: 0, explication: "« وَهِيَ مُصِيبَةٌ مِمَّنْ أُخِذَ مِنْهُ » (al-Dardīr)." },
      { q: "Mise en situation : ton voisin et toi avez quinze moutons chacun. Le collecteur en prend un chez lui. Que lui dois-tu ?", choix: ["La moitié", "Un tiers", "Rien", "Un mouton semblable"], bonne: 2, explication: "« فَإِنَّ مَنْ أُخِذَ مِنْ غَنَمِهِ لَا يَرْجِعُ عَلَى صَاحِبِهِ بِشَيْءٍ » (al-Kharashī)." },
      { q: "En quoi les deux cas diffèrent-ils ?", choix: ["Par le prix de la bête", "Par le moment de l'année", "Par l'espèce des bêtes", "Par l'intention du collecteur"], bonne: 3, explication: "« الْأَوَّلَ الْغَصْبُ فِيهِ مَقْصُودٌ وَهَذَا لَيْسَ بِمَقْصُودٍ » (al-Dardīr)." },
      { q: "Le collecteur prend une bête par ignorance. Comment le considère-t-on ?", choix: ["Comme un juge", "Comme celui qui prend par abus", "Comme un emprunteur", "Comme un éleveur associé"], bonne: 1, explication: "« وَالْجَاهِلُ حُكْمُهُ حُكْمُ الْغَاصِبِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "268-269" },
    alertes: [
      "Segment absent du « ص » de Mawāhib : la fiche suit al-Dardīr et al-Dasūqī ; les pages indiquées sont celles du segment 39.",
      "La qualification « harâm » vise l'acte du collecteur, que les textes nomment « غَصْب » ; pour l'éleveur, la règle est l'absence de remboursement.",
      "Texte : al-Dardīr (21604/441) porte « فَلَا تُرَاجِعُ » ; lire « فَلَا تَرَاجُعَ », « pas de remboursement », comme at-Tawḍīḥ (14442/802) : « لا تَرَاجُعَ فِيهِ » (n° 1549).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 442 (Shamela 21604, page 441) ; témoins : al-Kharashī et al-ʿAdawī (91/513–514) ; al-Mawwāq (21611/829) ; ʿUlaysh (21614/541) ; at-Tawḍīḥ (14442/802–803) ; Ibn ʿArafa (16968/467)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-40",
    kitab: "zak", bab: "01", fasl: "01", ordre: 40,
    titre: "Partager son troupeau entre deux associés : tous comptent comme un seul groupe",
    titre_ar: "وَذُو ثَمَانِينَ خَالَطَ بِنِصْفَيْهَا ذَوَيْ ثَمَانِينَ أَوْ بِنِصْفٍ فَقَطْ ذَا أَرْبَعِينَ كَالْخَلِيطِ الْوَاحِدِ",
    objectif: "Savoir calculer la zakât de celui qui réunit son troupeau par moitiés, ou à moitié seulement.",
    matn: "وَذُو ثَمَانِينَ خَالَطَ بِنِصْفَيْهَا ذَوَيْ ثَمَانِينَ أَوْ بِنِصْفٍ فَقَطْ ذَا أَرْبَعِينَ كَالْخَلِيطِ الْوَاحِدِ",
    regle_pratique: "Si un éleveur réunit une moitié de son troupeau avec un voisin et l'autre moitié avec un second, ou s'il n'en réunit qu'une moitié, on compte ensemble toutes ses bêtes et celles des autres, comme un seul troupeau.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Khalīl prend deux cas. Un : tu as quatre-vingts moutons. Tu en réunis quarante avec Brahim, qui en a quarante, et quarante avec Zaki, qui en a quarante aussi. Brahim et Zaki n'ont rien réuni entre eux. Pourtant, on les compte ensemble, car tu les relies : l'associé de ton associé est ton associé. C'est le خَلِيطُ الْخَلِيطِ (khalîtou l-khalît). Total : cent soixante moutons, donc deux bêtes. Deux : tu réunis quarante moutons avec Brahim, et tu gardes les quarante autres chez toi, dans la même ville ou ailleurs. On les compte aussi. Total : cent vingt moutons, donc une bête. La phrase « comme un seul associé » répond aux deux cas, précise al-Ḥaṭṭāb. La fiche suivante donne la part de chacun.",
    aqwal: [
      { auteur: "Ibn al-Qāsim et Ashhab (d'après Ibn Shās et Ibn Rāshid, dans at-Tawḍīḥ)", avis: "Premier cas : tous comptent comme un seul groupe. Ibn Bazīza juge cet avis le plus juste.", statut: "mashhur" },
      { auteur: "Avis rapporté sans attribution (at-Tawḍīḥ)", avis: "Les deux voisins restent étrangers l'un à l'autre : l'associé de l'associé n'est pas un associé.", statut: "qawl" },
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Second cas : on ajoute les bêtes gardées à part à celles du troupeau commun, et le collecteur prend une seule bête.", statut: "mashhur" }
    ],
    muatamad: "Confirmé : « بِنَاءً عَلَى أَنَّ خَلِيطَ الْخَلِيطِ خَلِيطٌ وَهُوَ الْمَشْهُورُ فَعَلَى الثَّلَاثَةِ شَاتَانِ فِي الْأُولَى وَعَلَى الِاثْنَيْنِ شَاةٌ فِي الثَّانِيَةِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Avec ces nombres, les deux avis donnent le même résultat dans le premier cas. La différence apparaît ainsi : tu as quinze chameaux ; tu en réunis cinq avec un voisin qui en a cinq, et dix avec un autre qui en a cinq. Ensemble, vingt-cinq : une chamelle d'un an. Si l'on sépare les groupes : cinq moutons (al-Kharashī, al-Dasūqī).",
      "Al-Bisāṭī objecte que, dans le second cas, il n'y a pas d'associé de l'associé. On lui répond que ce sont les quarante bêtes gardées à part qui tiennent cette place (al-Dasūqī) ; al-ʿAdawī trouve l'objection juste."
    ],
    divergences: [
      "Faut-il couper son troupeau en deux moitiés égales ? Non : cinquante et trente conviennent aussi (ʿUlaysh). Oui, ou du moins chaque part doit atteindre le minimum : trente bêtes réunies ne comptent pas (al-ʿAdawī, at-Tawḍīḥ)."
    ],
    exemple: "Younes a quatre-vingts brebis : quarante au village, dans le troupeau commun avec son cousin, qui en a quarante ; quarante à la montagne, avec son oncle, qui en a quarante. Le collecteur compte cent soixante brebis et prend deux bêtes pour les trois hommes.",
    erreurs_frequentes: [
      "Oublier les bêtes gardées à part, parce qu'elles sont dans un autre lieu.",
      "Calculer la zakât de chaque groupe comme s'il était seul."
    ],
    termes: [
      { ar: "خَلِيطُ الْخَلِيطِ", translit: "khalîtou l-khalît", def: "L'associé de l'associé : deux éleveurs reliés par un troisième, qui a réuni une partie de ses bêtes avec chacun." },
      { ar: "خَلِيط", translit: "khalît", def: "Celui qui réunit son troupeau à celui d'un autre." },
      { ar: "خُلْطَة", translit: "khoulta", def: "Le fait de réunir des troupeaux dont chacun garde ses propres bêtes." }
    ],
    quiz: [
      { q: "Quatre-vingts moutons, réunis par moitiés avec deux voisins qui en ont quarante chacun. Combien de bêtes en tout pour la zakât ?", choix: ["Une", "Quatre", "Deux", "Trois"], bonne: 2, explication: "160 moutons : « فَعَلَى الثَّلَاثَةِ شَاتَانِ فِي الْأُولَى » (al-Dardīr)." },
      { q: "Mise en situation : tu as réuni quarante moutons avec un voisin, qui en a quarante ; tu en gardes quarante dans une autre ville. Que doit le groupe ?", choix: ["Deux bêtes", "Une bête", "Trois bêtes", "Rien"], bonne: 1, explication: "120 moutons : « وَعَلَى الِاثْنَيْنِ شَاةٌ فِي الثَّانِيَةِ » (al-Dardīr)." },
      { q: "Quel est l'avis mashhûr sur l'associé de l'associé ?", choix: ["Il est un associé", "Il est un étranger", "Il paie pour tous", "Il ne paie jamais"], bonne: 0, explication: "« أَنَّ خَلِيطَ الْخَلِيطِ خَلِيطٌ وَهُوَ الْمَشْهُورُ » (al-Dardīr)." },
      { q: "À quoi répond la phrase « comme un seul associé », selon al-Ḥaṭṭāb ?", choix: ["Au premier cas seulement", "Au second cas seulement", "À la question du berger", "Aux deux cas"], bonne: 3, explication: "« هَذَا جَوَابٌ عَنْ الْمَسْأَلَتَيْنِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "269" },
    alertes: [
      "Le « ص » de Mawāhib porte seulement « كَالْخَلِيطِ الْوَاحِدِ » ; le reste du matn est celui d'al-Dardīr.",
      "Texte : al-Dardīr (21604/441) vocalise « ذَوِي ثَمَانِينَ », un pluriel ; lire « ذَوَيْ », un duel : al-Kharashī et ʿUlaysh disent « avec fatḥa sur le wâw » (n° 1550).",
      "Texte : al-Dasūqī (21604/441) porte « كَالْخَيْطِ الْوَاحِدِ », « comme un seul fil » ; lire « كَالْخَلِيطِ », comme tous les autres (n° 1551).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 442 (Shamela 21604, page 441) ; témoins : al-Kharashī et al-ʿAdawī (91/514–515) ; al-Mawwāq (21611/829–830) ; ʿUlaysh (21614/541–542) ; at-Tawḍīḥ (14442/805–809)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-41",
    kitab: "zak", bab: "01", fasl: "01", ordre: 41,
    titre: "Dans ce cas, ce que chacun doit",
    titre_ar: "عَلَيْهِ شَاةٌ وَعَلَى غَيْرِهِ نِصْفٌ بِالْقِيمَةِ",
    objectif: "Savoir ce que chacun supporte dans les deux cas de la fiche 40.",
    matn: "عَلَيْهِ شَاةٌ وَعَلَى غَيْرِهِ نِصْفٌ بِالْقِيمَةِ",
    regle_pratique: "Quand on a réuni quatre-vingts bêtes par moitiés avec deux voisins, qui en ont quarante chacun, on supporte une bête, et chacun des voisins la moitié d'une. Quand on n'en a réuni que la moitié, avec un seul voisin, qui en a quarante, on supporte les deux tiers de la bête due, et lui un tiers.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "La règle ne change pas : chacun paie selon sa part du total. Premier cas : cent soixante moutons, deux bêtes. Tu en possèdes la moitié : tu supportes une bête. Chaque voisin en possède un quart : il supporte une demi-bête. Second cas : cent vingt moutons, une bête. Tu en possèdes les deux tiers, ton voisin un tiers : chacun paie dans cette proportion. Attention à la lecture : « il doit une bête, et l'autre une demie » ne vaut que pour le premier cas. Al-Ḥaṭṭāb le dit nettement, car l'école donne une autre réponse au second. Que vient faire « en valeur » à la fin ? Al-Ḥaṭṭāb voit deux sens. Soit les éleveurs se remboursent en argent, mais Khalīl l'a déjà dit (fiche 39). Soit le collecteur, quand on lui doit une partie de bête, en prend le prix.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq ; dans Mawāhib)", avis: "Second cas : une bête, deux tiers pour celui qui a quatre-vingts moutons, un tiers pour l'autre.", statut: "mashhur" },
      { auteur: "ʿAbd al-Malik et Saḥnoûn (d'après Ibn Shās, par al-Mawwāq)", avis: "Second cas : une bête entière pour celui qui en a quatre-vingts, une demi-bête pour l'autre.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « عَلَيْهِ ثُلُثَاهَا وَعَلَى صَاحِبِ الْأَرْبَعِينَ ثُلُثُهَا » (al-Dardīr, pour le second cas) ; « عَلَى صَاحِبِ الثَّمَانِينَ شَاةٌ وَعَلَى كُلٍّ مِنْ غَيْرِهِ نِصْفٌ » (al-Dasūqī, pour le premier).",
    tarjih_hattab: "La phrase « il doit une bête… » n'explique que le premier cas : « وَلَا يُمْكِنُ جَعْلُهُ بَيَانًا لَهُمَا ».",
    tanbihat: [
      "Al-Mawwāq regrette la formule de Khalīl : lue pour les deux cas, elle donne un avis qui n'est pas mashhûr. La fatwa doit suivre al-Mudawwana.",
      "Quand on doit au collecteur une partie de bête, il en prend le prix, selon l'avis mashhûr ; selon un avis rare, on donne une bête dont il possède une partie (Ibn al-Ḥājib et Ibn Farḥūn, dans Mawāhib)."
    ],
    divergences: [
      "« En valeur » : cela concerne-t-il le collecteur, comme le disent al-Kharashī et at-Tawḍīḥ ? Al-Dasūqī préfère y voir le remboursement entre éleveurs, même si Khalīl se répète : si chacun payait directement sa part au collecteur, il n'y aurait plus rien à rembourser.",
      "Second cas : la part de l'autre éleveur est rapportée de plusieurs façons d'après Saḥnoûn et ʿAbd al-Malik (al-Mawwāq, at-Tawḍīḥ)."
    ],
    exemple: "Mourad a quatre-vingts moutons. Il en a réuni quarante avec Salim, qui en a quarante, et garde les autres chez lui. Le collecteur prend chez Mourad un mouton de 180 euros. Salim lui verse 60 euros, un tiers ; Mourad supporte 120 euros.",
    erreurs_frequentes: [
      "Appliquer « une bête et une demie » au second cas.",
      "Ne compter, pour la part de chacun, que les bêtes mises en commun."
    ],
    termes: [
      { ar: "خَلِيطُ الْخَلِيطِ", translit: "khalîtou l-khalît", def: "L'associé de l'associé : deux éleveurs reliés par un troisième, qui a réuni une partie de ses bêtes avec chacun." },
      { ar: "قِيمَة", translit: "qîma", def: "Valeur d'une chose, payée en argent." },
      { ar: "تَرَاجُع", translit: "tarâjouʿ", def: "Le remboursement entre éleveurs, quand le collecteur a pris chez l'un la part de l'autre." }
    ],
    quiz: [
      { q: "Premier cas : quatre-vingts moutons réunis par moitiés avec deux voisins qui en ont quarante. Que supporte chaque voisin ?", choix: ["Une bête", "Une demi-bête", "Un tiers de bête", "Rien"], bonne: 1, explication: "« وَعَلَى كُلِّ وَاحِدٍ مِنْ خَلِيطَيْهِ نِصْفُ شَاةٍ بِالْقِيمَةِ » (al-Kharashī)." },
      { q: "Mise en situation : tu as quarante moutons, réunis à quarante d'un ami ; il en garde quarante autres chez lui. Une bête est prise. Quelle est ta part ?", choix: ["La moitié", "Les deux tiers", "Un tiers", "Un quart"], bonne: 2, explication: "« وَعَلَى صَاحِبِ الْأَرْبَعِينَ ثُلُثُهَا » (al-Dardīr)." },
      { q: "Selon al-Ḥaṭṭāb, à quel cas s'applique « il doit une bête, et l'autre une demie » ?", choix: ["Au premier seulement", "Au second seulement", "Aux deux", "À aucun des deux"], bonne: 0, explication: "« زِيَادَةُ بَيَانٍ فِي الْأُولَى وَلَا يُمْكِنُ جَعْلُهُ بَيَانًا لَهُمَا » (al-Ḥaṭṭāb)." },
      { q: "On doit au collecteur une partie de bête. Que prend-il, selon l'avis mashhûr ?", choix: ["Une bête entière, sans rien rendre", "Une bête plus jeune", "Rien cette année", "Le prix de cette partie"], bonne: 3, explication: "« وَإِذَا وَجَبَ جُزْءٌ تَعَيَّنَ أَخْذُ الْقِيمَةِ لَا جُزْءٍ عَلَى الْمَشْهُورِ » (Ibn al-Ḥājib, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "269" },
    alertes: [
      "Le « ص » de Mawāhib porte seulement « بِالْقِيمَةِ » ; le reste du matn est celui d'al-Dardīr. Khalīl ne donne pas la réponse du second cas : elle vient de ses commentateurs.",
      "Texte : ʿUlaysh (21614/542), dans un exemple, porte « بِذِي خَمْسَةٍ وَبِعَشَرَةٍ مِنْهَا صَاحِبُ عَشَرَةٍ » : des mots manquent. D'après ses calculs, il parle d'un homme qui a quinze chameaux et en réunit cinq avec un voisin qui en a cinq, dix avec un autre qui en a dix ; lecture proposée (n° 1552).",
      "Les prix de l'exemple sont de notre part.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 442–443 (Shamela 21604, pages 441–442) ; témoins : al-Kharashī et al-ʿAdawī (91/514–515) ; al-Mawwāq (21611/829–831) ; ʿUlaysh (21614/541–542) ; at-Tawḍīḥ (14442/806–809)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-262 */
  /* Unité 263 — zak-01-01-42 à -47 : le collecteur, son départ et son passage */
  {
    id: "zak-01-01-42",
    kitab: "zak", bab: "01", fasl: "01", ordre: 42,
    titre: "Le collecteur part chaque année quand les Pléiades se lèvent à l'aube, même en temps de sécheresse",
    titre_ar: "وَخَرَجَ السَّاعِي وَلَوْ بِجَدْبٍ طُلُوعَ الثُّرَيَّا بِالْفَجْرِ",
    objectif: "Savoir quand le collecteur part recueillir la zakât du bétail.",
    matn: "وَخَرَجَ السَّاعِي وَلَوْ بِجَدْبٍ طُلُوعَ الثُّرَيَّا بِالْفَجْرِ",
    regle_pratique: "Là où un collecteur est nommé, il doit partir chaque année, même quand il y a sécheresse. On lui recommande de partir au début de la saison chaude, quand les troupeaux se rassemblent autour de l'eau.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Partir est obligatoire ; choisir ce moment de l'année est recommandé (al-Dasūqī)."
    },
    explication: "Le propriétaire n'a pas à porter ses bêtes au collecteur : c'est le collecteur qui vient. Quand ? Lorsque les Pléiades, الثُّرَيَّا (ath-thourayyâ), se lèvent à l'aube : vers la mi-mai ou le 22 mai, selon les calculs que rapporte al-Ḥaṭṭāb. L'hiver, les bêtes se contentent d'herbe et se dispersent. L'été, elles viennent aux points d'eau. Le collecteur marche moins, et l'éleveur à qui il manque une bête de l'âge voulu la trouve chez un voisin. Et si l'année est sèche ? Il part quand même, car les pauvres souffrent encore plus. Une difficulté demeure. Cette date suit le soleil, alors que l'année de la zakât suit la lune. L'année lunaire est plus courte de onze jours. En trente-trois ans environ, on perd donc une année de zakât. L'école l'accepte, pour l'intérêt de tous.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "On envoie les collecteurs avant l'été, quand les Pléiades se lèvent avec l'aube.", statut: "non_precise" },
      { auteur: "Ashhab (al-ʿUtbiyya, dans Mawāhib)", avis: "Les collecteurs ne partent pas l'année de sécheresse.", statut: "qawl" },
      { auteur: "Ibn ʿAbd al-Salām (dans Mawāhib)", avis: "Il faut réclamer la zakât au début de l'année lunaire, en mouharram, quelle que soit la saison. C'est aussi l'avis d'ash-Shāfiʿī.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَعَلَى الْمُعْتَمَدِ مِنْ خُرُوجِهِ عَامَ الْجَدْبِ فَيُقْبَلُ مِنْ أَرْبَابِ الْمَاشِيَةِ وَلَوْ الشِّرَارُ » (al-Dasūqī) : il part même par sécheresse, et accepte alors des bêtes médiocres.",
    tarjih_hattab: "L'année perdue l'est vraiment. Ibn ʿArafa la compare à une année où le collecteur n'est pas venu ; al-Ḥaṭṭāb répond : « وَالظَّاهِرُ خِلَافُ مَا ذَكَرَهُ ».",
    tanbihat: [
      "Le propriétaire dit : « je n'ai ces bêtes que depuis un mois ». On le croit, tant que son mensonge n'apparaît pas, et sans le faire jurer (Mālik, al-Mudawwana). Muḥammad veut qu'il jure. D'autres ne font jurer que celui dont on se méfie.",
      "Le collecteur ne se fait pas héberger par ceux chez qui il passe. Chez un homme connu pour recevoir tout le monde, c'est seulement déconseillé. Il n'emprunte pas leurs montures. Boire de l'eau est sans gravité.",
      "Le collecteur n'est pas obligé d'invoquer Dieu pour celui qui donne ; al-Qurṭubiyya le dit recommandé.",
      "Pour les récoltes et les fruits, il part quand ils sont mûrs (Sanad)."
    ],
    divergences: [
      "Par sécheresse, prend-on des bêtes maigres ? Oui, d'après al-Ḥaṭṭāb et al-Dasūqī. Non, d'après certains maîtres, qu'approuve Ibn ʿAbd al-Salām."
    ],
    exemple: "Dans une région d'élevage, le collecteur part fin mai. Il s'installe près des grands puits, où les troupeaux viennent boire. En quelques jours, il voit la plupart des éleveurs, sans courir de pâturage en pâturage.",
    erreurs_frequentes: [
      "Croire que la sécheresse supprime la zakât du bétail.",
      "Croire que le lever des Pléiades remplace l'année de chacun : c'est la date du départ du collecteur."
    ],
    termes: [
      { ar: "الثُّرَيَّا", translit: "ath-thourayyâ", def: "Les Pléiades : un groupe d'étoiles serrées. Leur lever à l'aube annonce la saison chaude." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." },
      { ar: "جَدْب", translit: "jadb", def: "Sécheresse : la terre et les cultures manquent d'eau ; le mot ne se dit pas du besoin des animaux (at-Tawḍīḥ)." }
    ],
    quiz: [
      { q: "Pourquoi partir au début de la saison chaude ?", choix: ["Les bêtes sont plus grasses", "Les troupeaux se rassemblent autour de l'eau", "Les routes sont plus sûres", "Le jeûne est terminé"], bonne: 1, explication: "« لِاجْتِمَاعِ الْمَوَاشِي عَلَى الْمَاءِ إذْ ذَاكَ » (al-Dardīr)." },
      { q: "L'année est très sèche. Que fait le collecteur ?", choix: ["Il attend l'année suivante", "Il part, mais ne prend rien", "Il demande de l'argent aux pauvres", "Il part comme les autres années"], bonne: 3, explication: "« لِأَنَّ الضِّيقَ عَلَى الْفُقَرَاءِ أَشَدُّ » (al-Dasūqī)." },
      { q: "Mise en situation : tu vis près des points d'eau où passe le collecteur. Dois-tu lui conduire tes bêtes ?", choix: ["Non, c'est lui qui vient", "Oui, toujours", "Oui, si elles sont en bonne santé", "Non, sauf pour les moutons"], bonne: 0, explication: "« فَلَا يَلْزَمُ رَبَّ الْمَاشِيَةِ أَنْ يَسُوقَ صَدَقَتَهُ لِلسَّاعِي بَلْ هُوَ يَأْتِيهَا » (al-Dasūqī). Celui qui habite loin de l'eau, lui, doit les amener." },
      { q: "Partir à ce moment précis de l'année, c'est…", choix: ["interdit", "un pilier de la zakât", "recommandé", "sans aucun intérêt"], bonne: 2, explication: "« وَكَوْنُ الْخُرُوجِ وَقْتَ طُلُوعِ الثُّرَيَّا فَهُوَ مَنْدُوبٌ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "269-271" },
    alertes: [
      "Al-Kharashī hésite sur le moment du départ : obligatoire ou recommandé ; al-Dasūqī et ʿUlaysh tranchent pour le second.",
      "Texte : Mawāhib (569/821) porte « أَنَّهُ عَيْنُ مَالِهِ », à propos du serment ; lecture proposée d'après le sens : « غَيَّبَ مَالَهُ », « il a caché ses biens » (n° 1553).",
      "Le matn imprimé par ʿUlaysh (21614/542) porte « بِجَذْبِ » ; lire « بِجَدْبٍ », « par sécheresse » ; al-Dardīr précise que la lettre est un dâl sans point (n° 1509).",
      "Texte : ʿUlaysh (21614/543) porte « بَشَمْسَ » ; lire « بَشَنْسَ », un mois du calendrier copte, comme Mawāhib et al-Dardīr (n° 1554).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 443 (Shamela 21604, page 442) ; témoins : al-Kharashī et al-ʿAdawī (91/515–516) ; al-Mawwāq (21611/831) ; ʿUlaysh (21614/542–543) ; Ibn ʿArafa (16968/475)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-42b",
    kitab: "zak", bab: "01", fasl: "01", ordre: 42,
    titre: "Là où il y a un collecteur, la zakât n'est due qu'à son arrivée",
    titre_ar: "وَهُوَ شَرْطُ وُجُوبٍ إنْ كَانَ وَبَلَغَ",
    objectif: "Savoir à partir de quand la zakât du bétail est due, avec ou sans collecteur.",
    matn: "وَهُوَ شَرْطُ وُجُوبٍ إنْ كَانَ وَبَلَغَ",
    regle_pratique: "S'il y a un collecteur et qu'il peut arriver jusqu'à toi, la zakât de ton bétail n'est due qu'à son arrivée, une fois l'année finie. S'il n'y en a pas, ou s'il ne peut pas t'atteindre, elle est due dès la fin de l'année.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Avant l'arrivée du collecteur, la zakât n'est pas encore due : ce qui meurt entre-temps ne compte pas (al-Dardīr)."
    },
    explication: "Pour l'argent, une année suffit. Pour le bétail, il faut une chose de plus : la venue du collecteur. C'est un شَرْطُ وُجُوبٍ (chartou woujoûb), une condition d'obligation, au même titre que le minimum. Conséquence : entre la fin de l'année et sa venue, tu disposes de ton troupeau. Des bêtes meurent ou se perdent sans faute de ta part ? On ne les compte pas. Tu en manges, tu en vends ? On ne les compte pas non plus, sauf si tu voulais fuir la zakât (Mālik, dans Mawāhib). Le collecteur compte ce qu'il trouve. Khalīl ajoute deux réserves : « s'il existe » et « s'il arrive », c'est-à-dire s'il peut arriver. Sinon, la règle est celle de l'argent : on paie à la fin de l'année. Tous sont d'accord là-dessus.",
    aqwal: [
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "La venue des collecteurs, là où il y en a, est une condition d'obligation.", statut: "mashhur" },
      { auteur: "Avis rapporté par Ibn Bashīr (dans at-Tawḍīḥ et al-ʿAdawī)", avis: "La zakât du bétail est due à la fin de l'année, que le collecteur soit venu ou non.", statut: "shadh" }
    ],
    muatamad: "Confirmé : « فَإِنْ لَمْ يَكُنْ سَاعٍ أَوْ لَمْ يَبْلُغْ وَتَعَذَّرَ وُصُولُهُ فَالْوُجُوبُ بِمُرُورِ الْحَوْلِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le collecteur est arrivé et a compté, mais n'a rien pris encore. Une bête meurt : on ne la compte pas. Mais celle que tu égorges ou vends après son arrivée est comptée (avis retenu, al-Dardīr).",
      "Tes chameaux sont en voyage quand l'année se termine ? On attend leur retour. S'ils sont morts, tu ne dois rien (Ibn Rushd, dans Mawāhib).",
      "Sans collecteur, on donne la zakât chez soi, s'il y a des ayants droit ; sinon, on l'envoie ailleurs, ou on vend les bêtes pour en racheter là-bas (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Bête égorgée ou vendue après l'arrivée du collecteur, sans vouloir fuir : comptée (Ibn ʿArafa, al-Dardīr), ou non (Ibn ʿAbd al-Salām, at-Tawḍīḥ)."
    ],
    exemple: "L'année de Slimane se termine en mars. Le collecteur arrive fin mai. En avril, une maladie tue douze de ses cinquante moutons. Il en reste trente-huit : Slimane ne doit rien. Dans un pays où aucun collecteur ne passe, il aurait dû une bête dès mars.",
    erreurs_frequentes: [
      "Attendre un collecteur là où il n'y en a pas.",
      "Croire que la venue du collecteur dispense d'attendre la fin de l'année : il faut les deux."
    ],
    termes: [
      { ar: "شَرْطُ وُجُوبٍ", translit: "chartou woujoûb", def: "Condition d'obligation : sans elle, l'acte n'est pas dû." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Aucun collecteur n'existe dans ton pays. Quand dois-tu la zakât de ton bétail ?", choix: ["À la fin de l'année", "Jamais", "Quand un collecteur sera nommé", "Au début de l'été"], bonne: 0, explication: "« فَالزَّكَاةُ بِمُرُورِ الْحَوْلِ اتِّفَاقًا » (al-Kharashī)." },
      { q: "Mise en situation : ton année est finie, le collecteur arrive dans un mois. Cinq de tes moutons meurent de maladie. Que se passe-t-il ?", choix: ["Tu paies aussi pour eux", "Tu dois les remplacer", "On ne les compte pas", "Le collecteur les rembourse"], bonne: 2, explication: "« بَعْدَ الْحَوْلِ وَقَبْلَ مَجِيئِهِ فَلَا يُحْسَبُ » (al-Dardīr)." },
      { q: "Que veut dire « condition d'obligation » ici ?", choix: ["Le collecteur doit être payé", "Avant sa venue, la zakât n'est pas due", "Le collecteur doit accepter la bête", "Le propriétaire doit le chercher"], bonne: 1, explication: "« أَنَّ مَجِيءَ السَّاعِي شَرْطٌ فِي وُجُوبِ الزَّكَاةِ كَالنِّصَابِ عَلَى الْمَشْهُورِ » (al-Kharashī)." },
      { q: "Que signifie « et arrive », chez Khalīl ?", choix: ["Il a compté les bêtes", "Il a pris la zakât", "Il a prévenu l'imam", "Il lui est possible d'arriver"], bonne: 3, explication: "« أَيْ أَمْكَنَ بُلُوغُهُ وَوُصُولُهُ لِأَرْبَابِ الْمَوَاشِي » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "270-271" },
    alertes: [
      "Segment absent du « ص » de Mawāhib, mais al-Ḥaṭṭāb le commente à la fin du segment précédent.",
      "Texte : at-Tawḍīḥ (14442/810) porte « أو في الأداب » ; lire « الأداء », « dans l'accomplissement », comme la suite du passage (n° 1555).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 443–444 (Shamela 21604, pages 442–443) ; témoins : al-Kharashī et al-ʿAdawī (91/516–517) ; al-Mawwāq (21611/832) ; ʿUlaysh (21614/543) ; at-Tawḍīḥ (14442/810) ; Ibn ʿArafa (16968/470–471, 475)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-43",
    kitab: "zak", bab: "01", fasl: "01", ordre: 43,
    titre: "Le propriétaire meurt avant l'arrivée du collecteur : l'année repart pour l'héritier",
    titre_ar: "وَقَبْلَهُ يَسْتَقْبِلُ الْوَارِثُ",
    objectif: "Savoir ce que devient la zakât d'un troupeau quand son propriétaire meurt.",
    matn: "وَقَبْلَهُ يَسْتَقْبِلُ الْوَارِثُ",
    regle_pratique: "Si le propriétaire meurt avant l'arrivée du collecteur, même après la fin de l'année, l'héritier ne doit pas de zakât pour lui : il compte une nouvelle année à partir de la mort.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "L'héritier n'est pas obligé de payer pour le défunt ; on le lui recommande (at-Tawḍīḥ, dans Mawāhib)."
    },
    explication: "C'est une conséquence de la fiche précédente. La zakât n'est due qu'à l'arrivée du collecteur. Si le propriétaire meurt avant, il est mort avant de la devoir. C'est, dit la Mudawwana, comme s'il était mort avant la fin de son année. L'héritier reçoit le troupeau comme un bien nouveau, et son année à lui commence. Une exception : s'il possédait déjà assez de bêtes de la même espèce pour devoir la zakât, il y ajoute celles dont il hérite, et paie sur le tout à la date de son propre troupeau. Et si la mort survient après l'arrivée du collecteur, même avant qu'il ait compté ? La zakât était déjà due : on la prend.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Le défunt est comme mort avant la fin de son année, car cette fin, c'est la venue du collecteur après un an.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « إنْ لَمْ يَكُنْ عِنْدَهُ نِصَابٌ وَإِلَّا ضَمَّ مَا وَرِثَهُ لَهُ وَزَكَّى الْجَمِيعَ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Si le collecteur passe chez l'héritier avant la fin de sa nouvelle année, il le laisse jusqu'à l'année suivante (Mālik, adh-Dhakhīra, dans Mawāhib).",
      "La règle suppose qu'un collecteur passe. Là où il n'y en a pas, la zakât est due dès la fin de l'année (fiche 42b)."
    ],
    divergences: [],
    exemple: "Le père de Nassim possède cent moutons. Son année finit en avril ; il meurt début mai ; le collecteur arrive fin mai. Nassim, son seul héritier, n'avait pas de bêtes. Il ne doit rien cette année. S'il garde les moutons, son année court depuis début mai.",
    erreurs_frequentes: [
      "Faire payer l'héritier parce que l'année du défunt était finie.",
      "Oublier d'ajouter les bêtes héritées à celles que l'on a déjà."
    ],
    termes: [
      { ar: "وَارِث", translit: "wârith", def: "Héritier : celui à qui revient une part des biens du défunt." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "Le propriétaire meurt après la fin de l'année, mais avant le collecteur. Que doit l'héritier pour lui ?", choix: ["La zakât entière", "La moitié", "Rien d'obligatoire", "Le double"], bonne: 2, explication: "« لَمْ يَجِبْ عَلَى الْوَارِثِ إخْرَاجُهَا عَنْهُ لَكِنْ يُسْتَحَبُّ » (at-Tawḍīḥ, dans Mawāhib)." },
      { q: "Le collecteur est arrivé, puis le propriétaire meurt avant le comptage. Que fait-on ?", choix: ["On prend la zakât", "On ne prend rien", "On attend un an", "On prend la moitié"], bonne: 0, explication: "« فَإِنْ مَاتَ بَعْدَ الْبُلُوغِ وَقَبْلَ الْعَدِّ وَالْأَخْذِ فَلَا يَسْتَقْبِلُ بَلْ تُؤْخَذُ الزَّكَاةُ » (al-Dardīr)." },
      { q: "Mise en situation : tu as déjà soixante moutons et tu hérites de cinquante autres. Comment paies-tu ?", choix: ["Seulement sur les tiens", "Seulement sur ceux hérités", "Chaque troupeau à sa date", "Sur le tout, à la date des tiens"], bonne: 3, explication: "« فَإِنَّهُ يُضَمُّ لَهُ وَيُزَكِّي الْجَمِيعَ » (al-Kharashī)." },
      { q: "Pourquoi le défunt ne devait-il pas encore la zakât ?", choix: ["Il était malade", "Le collecteur n'était pas venu", "Il avait des dettes", "Son troupeau était trop grand"], bonne: 1, explication: "« إذْ حَوْلُهَا مَجِيءُ السَّاعِي بَعْدَ مُضِيِّ عَامٍ » (al-Mudawwana, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "271" },
    alertes: [
      "Texte : al-Kharashī (91/517) porte « وَإِذَا فَرَغْنَا عَلَى الْمَشْهُورِ », « quand nous avons fini » ; lire « فَرَّعْنَا », « quand nous tirons les conséquences », comme at-Tawḍīḥ (14442/810) (n° 1556).",
      "Texte : ʿUlaysh (21614/543) vocalise « يَسْتَقْبِلُ الْوَارِثَ » ; lire « الْوَارِثُ », sujet du verbe (n° 1557).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 444 (Shamela 21604, page 443) ; témoins : al-Kharashī et al-ʿAdawī (91/517) ; al-Mawwāq (21611/833) ; ʿUlaysh (21614/543) ; at-Tawḍīḥ (14442/810)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-44",
    kitab: "zak", bab: "01", fasl: "01", ordre: 44,
    titre: "S'il a demandé par testament de payer cette zakât, elle ne passe pas avant le reste",
    titre_ar: "وَلَا تُبَدَّأُ إنْ أَوْصَى بِهَا",
    objectif: "Savoir comment exécuter le testament de celui qui a demandé de payer cette zakât.",
    matn: "وَلَا تُبَدَّأُ إنْ أَوْصَى بِهَا",
    regle_pratique: "Si le propriétaire meurt avant l'arrivée du collecteur en demandant par testament de payer la zakât de son troupeau, on la prend sur le tiers de ses biens, comme un don ordinaire : elle ne passe pas avant les demandes prioritaires.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Sans testament, l'héritier n'est pas obligé de payer cette zakât (al-Kharashī)."
    },
    explication: "Le défunt ne devait pas encore cette zakât (fiche 43). Mais il a dit : « payez-la ». Sa demande devient une simple وَصِيَّة (wasiyya), un testament. Or un testament s'exécute sur le tiers des biens, et pas au-delà. Quand ce tiers ne suffit pas à tout, il y a un ordre : la libération d'un captif, par exemple, passe avant. La zakât du troupeau prend rang avec les dons d'argent. Qui la reçoit ? Les héritiers la distribuent eux-mêmes aux pauvres et aux autres ayants droit. Le collecteur n'a pas à la prendre, car elle n'était pas due. Tout change si le propriétaire meurt après l'arrivée du collecteur : la zakât est due, et on la prélève sur tous les biens, qu'il l'ait demandé ou non.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Dasūqī)", avis: "Elle se prend sur le tiers, sans priorité ; les héritiers la donnent aux pauvres, et le collecteur ne la prend pas.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (dans Mawāhib)", avis: "S'il l'a demandé parce qu'il croyait à tort devoir cette zakât, les héritiers n'ont pas à exécuter sa demande.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « بَلْ تَكُونُ فِي مَرْتَبَةِ الْوَصِيَّةِ بِالْمَالِ يُقَدَّمُ عَلَيْهَا فَكُّ الْأَسِيرِ » (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb approuve la réserve d'al-Lakhmī : « وَمَا قَالَهُ اللَّخْمِيُّ ظَاهِرٌ ». Al-Dasūqī la reprend aussi.",
    tanbihat: [
      "Pour la zakât de l'argent que le défunt avait négligé de payer, c'est l'inverse : s'il l'a demandé, elle se prend sur le tiers, mais avant la plupart des autres demandes (al-Mudawwana, par al-Mawwāq)."
    ],
    divergences: [
      "Le défunt croyait-il devoir cette zakât ? Peu importe, d'après le sens apparent de la Mudawwana. Au contraire, cela annule sa demande (al-Lakhmī, al-Ḥaṭṭāb, al-Dasūqī).",
      "Là où aucun collecteur ne passe : on la prélève sur tous les biens, avec ou sans testament (al-Lakhmī, dans Mawāhib) ; ou seulement s'il l'a demandé (des maîtres d'Ibn Yūnus, par al-Mawwāq)."
    ],
    exemple: "Lahcen a cent cinquante moutons. Le collecteur n'est pas encore venu, et il sait qu'il ne doit encore rien. Avant de mourir, il dit pourtant à ses fils : « donnez pour moi la zakât des moutons ». Les fils prennent deux moutons sur le tiers des biens et les donnent à des familles pauvres.",
    erreurs_frequentes: [
      "Remettre cette zakât au collecteur, comme si elle était due.",
      "Donner à cette demande la priorité sur toutes les autres."
    ],
    termes: [
      { ar: "وَصِيَّة", translit: "wasiyya", def: "Testament : ce que l'on demande de faire après sa mort, sur le tiers de ses biens au plus." },
      { ar: "ثُلُث", translit: "thoulouth", def: "Le tiers des biens du défunt : la part sur laquelle on exécute son testament." },
      { ar: "وَارِث", translit: "wârith", def: "Héritier : celui à qui revient une part des biens du défunt." }
    ],
    quiz: [
      { q: "Sur quoi prend-on la zakât demandée par ce testament ?", choix: ["Sur tous les biens", "Sur la part du fils aîné", "Sur la moitié du troupeau", "Sur le tiers des biens"], bonne: 3, explication: "« فَهِيَ مِنْ الثُّلُثِ غَيْرَ مُبْدَأَةٍ » (al-Mudawwana, par al-Dasūqī)." },
      { q: "Mise en situation : le tiers ne suffit pas à la fois pour libérer un captif et pour cette zakât. Que fait-on d'abord ?", choix: ["La zakât", "Libérer le captif", "Les deux à moitié", "Aucun des deux"], bonne: 1, explication: "« وَيَبْدَأُ عَلَيْهَا فَكُّ الْأَسِيرِ » (al-Ḥaṭṭāb)." },
      { q: "Qui distribue cette zakât ?", choix: ["Le collecteur", "Le berger", "Les héritiers", "L'imam seul"], bonne: 2, explication: "« وَلَيْسَ لِلسَّاعِي قَبْضُهَا لِأَنَّهَا لَمْ تَجِبْ عَلَى الْمَيِّتِ » (al-Dasūqī)." },
      { q: "Le propriétaire est mort après l'arrivée du collecteur. Sur quoi prend-on la zakât ?", choix: ["Sur tous les biens, testament ou non", "Sur le tiers, comme un don", "Sur rien, elle tombe", "Sur les biens de l'héritier"], bonne: 0, explication: "« دُفِعَتْ لِلسَّاعِي مِنْ رَأْسِ الْمَالِ لِأَنَّهَا قَدْ وَجَبَتْ أَوْصَى بِهَا أَمْ لَا » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "271-272" },
    alertes: [
      "Le « ص » de Mawāhib porte « وَلَا تَبْدَأُ », l'édition d'al-Dardīr « وَلَا تُبْدَأُ » ; le texte retenu, « وَلَا تُبَدَّأُ », suit la vocalisation donnée en toutes lettres par ʿUlaysh. Le matn imprimé par ʿUlaysh (21614/544) porte aussi « إنْ أَوْصَى بِهِمَا » ; lire « بِهَا », comme son commentaire (n° 1510).",
      "Texte : Mawāhib (569/822) porte « كَأَنْ يَعْتَقِدَ أَنَّهَا لَا تَلْزَمُهُ » ; lecture proposée : « كَانَ يَعْتَقِدُ », « il pensait ne pas la devoir » : c'est la réserve qu'al-Dasūqī donne d'après al-Ḥaṭṭāb (n° 1558).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 444 (Shamela 21604, page 443) ; témoins : al-Kharashī et al-ʿAdawī (91/517) ; al-Mawwāq (21611/833–834) ; ʿUlaysh (21614/543–544) ; at-Tawḍīḥ (14442/810)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-45",
    kitab: "zak", bab: "01", fasl: "01", ordre: 45,
    titre: "Payer avant l'arrivée du collecteur ne compte pas",
    titre_ar: "وَلَا تُجْزِئُ",
    objectif: "Savoir s'il faut attendre le collecteur avant de donner la zakât du bétail.",
    matn: "وَلَا تُجْزِئُ",
    regle_pratique: "Là où passe un collecteur envoyé par une autorité juste, il faut l'attendre : la zakât du bétail donnée avant sa venue ne compte pas, même si l'année est finie.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Ce que l'on a donné ne compte pas comme zakât ; le collecteur peut la réclamer (Mālik, par al-Mawwāq)."
    },
    explication: "Tu veux bien faire : ton année est finie, tu donnes un mouton à un pauvre sans attendre. Cela ne suffit pas. Pourquoi ? Parce que la zakât n'est pas encore due. Ton mouton est un don libre, et un don libre ne remplace pas une obligation (Ibn ʿAbd al-Salām). Al-Qarāfī donne une autre raison : cette zakât doit passer par le collecteur. La donner sans lui, c'est comme remettre à un homme incapable de gérer ses biens son argent sans l'accord de son tuteur. Al-Ḥaṭṭāb précise que la règle tient même pour ceux qui disent la zakât déjà due : la venue du collecteur resterait alors une condition pour s'en acquitter. Une limite importante : tout cela suppose une autorité juste.",
    aqwal: [
      { auteur: "Ibn al-Ḥājib (par al-Mawwāq)", avis: "La zakât donnée après la fin de l'année, mais avant le collecteur, ne compte pas.", statut: "mashhur" },
      { auteur: "Mālik (par al-Mawwāq)", avis: "Si l'autorité est juste, personne ne donne sa zakât avant la venue du collecteur. S'il affirme l'avoir donnée, on ne le croit pas.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Mawwāq)", avis: "On ne lui réclame rien, sauf si on le soupçonne de refuser la zakât.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَلَا تُجْزِئُ) إنْ أَخْرَجَهَا قَبْلَ مَجِيءِ السَّاعِي وَلَوْ بَعْدَ مُرُورِ الْحَوْلِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Si l'autorité est injuste : on donne soi-même sa zakât aux ayants droit, si l'on peut le faire sans être vu. Sinon, on attend ; ce que ses agents prennent suffit (al-Mudawwana, dans Mawāhib et al-Mawwāq).",
      "Khalīl dira plus loin que l'on peut donner la zakât du bétail un mois en avance environ. Cela concerne ceux chez qui aucun collecteur ne vient (al-Dasūqī, al-Kharashī).",
      "Donner la viande de la bête au lieu de la bête vivante : cela ne compte pas (Ibn al-Qāsim), ou cela compte (Ashhab et Ibn al-Mawwāz, dans Mawāhib)."
    ],
    divergences: [],
    exemple: "Dans la région de Bachir, un collecteur passe chaque année fin mai. En mars, Bachir donne un mouton à un voisin pauvre, comme zakât. Fin mai, le collecteur compte ses quarante-cinq moutons et lui en demande un. Bachir le doit : le premier était un don.",
    erreurs_frequentes: [
      "Appliquer cette règle là où aucun collecteur ne passe : on y donne soi-même sa zakât, à la fin de l'année.",
      "Croire que la fin de l'année suffit toujours pour payer."
    ],
    termes: [
      { ar: "إِجْزَاء", translit: "ijzâ'", def: "Fait qu'un acte suffit et acquitte de l'obligation, même s'il n'est pas la manière demandée." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." },
      { ar: "شَرْطُ أَدَاءٍ", translit: "chartou adâ'", def: "Condition d'accomplissement : exigée pour faire l'acte, sans que l'obligation en dépende." }
    ],
    quiz: [
      { q: "Tu donnes ta zakât de bétail avant le collecteur attendu. Que vaut-elle ?", choix: ["Elle compte à moitié", "Elle compte, mais c'est déconseillé", "Elle ne compte pas", "Elle vaut pour deux ans"], bonne: 2, explication: "« أَيْ إذَا أَخْرَجَهَا قَبْلَ مَجِيءِ السَّاعِي » (al-Ḥaṭṭāb), sur les mots « elle ne suffit pas »." },
      { q: "Pour quelle raison, selon Ibn ʿAbd al-Salām ?", choix: ["Le pauvre n'en voulait pas", "La bête était trop jeune", "Il fallait donner de l'argent", "C'est un don libre à la place d'une obligation"], bonne: 3, explication: "« كَالْآتِي بِالتَّطَوُّعِ عَنْ الْوَاجِبِ » (dans Mawāhib)." },
      { q: "Mise en situation : l'autorité est injuste, mais tu peux donner ta zakât sans être vu. Que fais-tu ?", choix: ["Tu la donnes toi-même aux ayants droit", "Tu ne donnes rien", "Tu la donnes au collecteur en double", "Tu vends ton troupeau"], bonne: 0, explication: "« فَلْيَضَعْهَا مَوَاضِعَهَا إنْ خَفِيَ لَهُ ذَلِكَ » (al-Mudawwana, dans Mawāhib)." },
      { q: "À qui s'adresse cette règle ?", choix: ["À tous les éleveurs du monde", "À ceux chez qui un collecteur doit venir", "Aux seuls propriétaires de chameaux", "À ceux qui n'ont pas de bêtes"], bonne: 1, explication: "Payer en avance est « مَحْمُولٌ عَلَى مَنْ لَا سَاعِيَ لَهُمْ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "272" },
    alertes: [
      "Texte : al-Kharashī (91/517) porte « بَلْ وَلَا عَلَى أَنَّهُ شَرْطُ صِحَّةٍ » ; lire « بَلْ وَعَلَى », comme Mawāhib (569/822), « بَلْ وَعَلَى مُقَابِلِهِ أَيْضًا » : la règle vaut aussi pour ceux qui y voient une condition de validité (n° 1559).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 444 (Shamela 21604, page 443) ; témoins : al-Kharashī et al-ʿAdawī (91/517) ; al-Mawwāq (21611/834) ; ʿUlaysh (21614/544) ; at-Tawḍīḥ (14442/810–811) ; Ibn ʿArafa (16968/470)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-46",
    kitab: "zak", bab: "01", fasl: "01", ordre: 46,
    titre: "Le collecteur repasse, et le troupeau a atteint le minimum entre-temps : l'année part de son premier passage",
    titre_ar: "كَمُرُورِهِ بِهَا نَاقِصَةً ثُمَّ رَجَعَ وَقَدْ كَمُلَتْ",
    objectif: "Savoir ce qui se passe si le troupeau devient assez grand juste après le passage du collecteur.",
    matn: "كَمُرُورِهِ بِهَا نَاقِصَةً ثُمَّ رَجَعَ وَقَدْ كَمُلَتْ",
    regle_pratique: "Si le collecteur trouve un troupeau trop petit, puis repasse la même année et le trouve assez grand, il ne prend rien : une nouvelle année est à compter.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le collecteur passe : tu as trente-cinq brebis. C'est trop peu, il s'en va. Un mois plus tard, dix agneaux sont nés. Il repasse et en compte quarante-cinq. Peut-il prendre une bête ? Non. Son premier passage a clos ton année : il n'y avait rien à payer. Une autre commence, à partir de ce passage. D'ailleurs, il n'aurait pas dû revenir : un troupeau ne se compte qu'une fois par an. Sinon, explique Ibn Rushd, il n'y aurait plus de limite, et plus d'année bien fixée. Attention au point de départ. Si le minimum est atteint par des naissances, ou par un échange contre des bêtes de même espèce, l'année part du passage du collecteur. S'il l'est par un achat, un don ou un héritage, les commentateurs diffèrent.",
    aqwal: [
      { auteur: "Mālik (al-Mawwāziyya, dans at-Tawḍīḥ)", avis: "Le collecteur revient et trouve que des naissances ont complété le minimum : il ne prend rien. Al-ʿAdawī dit que cet avis est le plus fort.", statut: "rajih" },
      { auteur: "Ibn ʿAbd al-Ḥakam (dans at-Tawḍīḥ)", avis: "« Je ne sais pas ce qui justifie l'avis de Mālik » : le propriétaire doit payer. Al-Lakhmī l'approuve.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنَّ رَبَّهَا يَسْتَقْبِلُ بِهَا حَوْلًا مِنْ يَوْمِ مُرُورِهِ » (al-Dardīr) ; « أَيْ أَوَّلًا لَا مِنْ يَوْمِ رُجُوعِهِ وَلَا مِنْ يَوْمِ التَّمَامِ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Le désaccord ne porte que sur les naissances et les échanges. Pour un achat, un don, une aumône ou un héritage, tous disent qu'on ne paie rien à ce moment-là (al-Ḥaṭṭāb).",
      "Un homme a cinq chameaux ; l'un s'égare après la fin de l'année, et le collecteur n'en trouve que quatre. Il ne prend rien. Si le chameau est retrouvé ensuite, on donne la zakât à ce moment-là, sans attendre le collecteur (Ibn al-Qāsim, dans Mawāhib) ; pour Ibn Rushd, seulement si l'on espérait encore le retrouver."
    ],
    divergences: [
      "Minimum atteint par un achat, un don ou un héritage : l'année part du premier passage du collecteur (al-Dardīr, ʿUlaysh), ou du jour où le minimum est atteint (al-Kharashī)."
    ],
    exemple: "Le 25 mai, le collecteur compte trente-huit chèvres chez Aïcha et repart. En juin, six chevreaux naissent. En juillet, il repasse par hasard. Il ne prend rien. L'année d'Aïcha a recommencé le 25 mai.",
    erreurs_frequentes: [
      "Croire que la zakât est due dès que le minimum est atteint, à n'importe quel moment.",
      "Compter la nouvelle année depuis le second passage du collecteur."
    ],
    termes: [
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "Le collecteur a trouvé trente moutons. Il revient et en trouve quarante-deux, grâce aux naissances. Que prend-il ?", choix: ["Rien", "Un mouton", "Un agneau", "Deux moutons"], bonne: 0, explication: "« فَلَا يَأْخُذُ مِنْهَا شَيْئًا » (al-Mawwāziyya, dans at-Tawḍīḥ)." },
      { q: "Dans ce cas, d'où part la nouvelle année ?", choix: ["De la première naissance", "Du premier passage du collecteur", "De son second passage", "Du début de mouharram"], bonne: 1, explication: "« حَوْلًا مِنْ يَوْمِ مُرُورِهِ » (al-Dardīr)." },
      { q: "Combien de fois le collecteur doit-il passer chez un éleveur ?", choix: ["À chaque naissance", "Deux fois par an", "Autant qu'il veut", "Une fois par an"], bonne: 3, explication: "« وَلَا يَمُرُّ عَلَيْهَا فِي الْعَامِ إلَّا مَرَّةً » (al-Kharashī)." },
      { q: "Mise en situation : le collecteur t'a trouvé trente chèvres et n'a rien pris. Une semaine après, tu en achètes vingt. Il l'apprend et revient. Que lui dois-tu ?", choix: ["Une chèvre", "Une demi-chèvre", "Rien maintenant", "Une chèvre, si elles sont chères"], bonne: 2, explication: "« فَلَا خِلَافَ فِي أَنَّهَا لَا تَجِبُ الزَّكَاةُ حِينَئِذٍ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "272-273" },
    alertes: [
      "Le « ص » de Mawāhib porte « كَمَرِّهِ » ; le texte retenu, « كَمُرُورِهِ », est celui d'al-Dardīr. Le sens est le même.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 444 (Shamela 21604, page 443) ; témoins : al-Kharashī et al-ʿAdawī (91/517) ; ʿUlaysh (21614/544) ; at-Tawḍīḥ (14442/811) ; Ibn ʿArafa (16968/470)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-01-47",
    kitab: "zak", bab: "01", fasl: "01", ordre: 47,
    titre: "Si le collecteur n'a pas pu venir, la zakât que l'on a donnée soi-même compte",
    titre_ar: "فَإِنْ تَخَلَّفَ وَأُخْرِجَتْ أَجْزَأَ عَلَى الْمُخْتَارِ",
    objectif: "Savoir quoi faire quand le collecteur habituel ne vient pas cette année.",
    matn: "فَإِنْ تَخَلَّفَ وَأُخْرِجَتْ أَجْزَأَ عَلَى الْمُخْتَارِ",
    regle_pratique: "Si le collecteur, qui vient d'habitude, est empêché cette année, on peut donner soi-même sa zakât une fois l'année finie : elle compte, à condition de pouvoir le prouver s'il la réclame plus tard.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "On n'est pas obligé de la donner soi-même. Si l'on attend, le collecteur la prendra à son retour, pour les années passées (fiche suivante)."
    },
    explication: "Le collecteur vient chaque année, mais pas cette fois : des troubles le retiennent. Que faire ? La fiche 45 disait que payer avant lui ne compte pas. Elle parlait d'un collecteur qui arrive la même année. Ici, il ne viendra pas. Donner sa zakât est donc permis, et cela compte. Khalīl dit « selon l'avis choisi » : c'est le choix d'al-Lakhmī. ʿAbd al-Malik s'y oppose : il faut attendre, même des années. Attention : la zakât ne devient pas obligatoire pour autant. On peut la donner, on peut attendre. Si l'on donne, il faut une preuve, comme des témoins, car le collecteur pourra la réclamer. Et s'il s'est absenté sans excuse ? Cela compte aussi : d'après ar-Rajrājī, il ne devrait même pas y avoir de désaccord.",
    aqwal: [
      { auteur: "Al-Lakhmī (dans at-Tawḍīḥ et par ʿUlaysh)", avis: "Le collecteur est empêché : la zakât que l'on donne soi-même compte. C'est l'avis que Khalīl appelle « choisi ».", statut: "rajih" },
      { auteur: "ʿAbd al-Malik (al-Mawwāziyya, dans at-Tawḍīḥ)", avis: "Elle ne compte pas : il faut attendre le collecteur, même plusieurs années.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « أَجْزَأَ) الْإِخْرَاجُ وَإِنْ لَمْ تَجِبْ بَلْ وَجَازَ ابْتِدَاءً » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Vaut-il mieux attendre ? Mālik dit : « il l'attend », si l'autorité est juste. Al-Ḥaṭṭāb pense que cela veut dire : on a le droit de retarder.",
      "Celui qui habite loin des points d'eau où passe le collecteur doit lui amener ses bêtes. Si elles sont trop faibles, ils peuvent convenir d'un prix (an-Nawādir, dans Mawāhib)."
    ],
    divergences: [
      "Absence sans excuse : la zakât donnée soi-même compte, sans désaccord (al-Dardīr ; al-Kharashī, d'après ar-Rajrājī) ; Ibn Rāshid dit au contraire que l'avis mashhûr est qu'elle ne compte pas (al-Kharashī), ce qu'al-ʿAdawī juge faible."
    ],
    exemple: "Cette année, des combats coupent la route du collecteur. L'année d'Abdou se termine. Devant deux témoins, il donne un mouton à une famille pauvre. L'année suivante, le collecteur revient et réclame l'année passée. Les témoins parlent : Abdou ne doit rien pour elle.",
    erreurs_frequentes: [
      "Donner sa zakât sans témoin ni preuve, puis s'étonner qu'on la réclame.",
      "Confondre un collecteur qui a du retard et un collecteur qui ne viendra pas de l'année."
    ],
    termes: [
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." },
      { ar: "إِجْزَاء", translit: "ijzâ'", def: "Fait qu'un acte suffit et acquitte de l'obligation, même s'il n'est pas la manière demandée." }
    ],
    quiz: [
      { q: "Le collecteur est empêché cette année. Que vaut la zakât que tu donnes toi-même ?", choix: ["Rien, il faut l'attendre", "Elle compte", "Elle compte à moitié", "Elle est interdite"], bonne: 1, explication: "« فَأَخْرَجَ رَجُلٌ زَكَاةَ مَاشِيَتِهِ أَجْزَأَتْ » (al-Kharashī)." },
      { q: "Mise en situation : l'an dernier, le collecteur n'est pas venu et tu as donné ta zakât. Il revient et la réclame. Que faut-il ?", choix: ["Une preuve que tu l'as donnée", "Un simple serment", "La payer une seconde fois, dans tous les cas", "L'accord du pauvre"], bonne: 0, explication: "« وَإِنَّمَا يُصَدَّقُ بِبَيِّنَةٍ » (al-Dardīr)." },
      { q: "Quand le collecteur ne vient pas, es-tu obligé de payer dès la fin de l'année ?", choix: ["Oui, le jour même", "Oui, et en double", "Non, mais tu le peux", "Non, et c'est interdit"], bonne: 2, explication: "« لَمْ تَجِبْ الزَّكَاةُ بِمُرُورِ الْحَوْلِ وَلَكِنَّهُ إنْ أَخْرَجَهَا أَجْزَأَتْ » (al-Dardīr)." },
      { q: "Qui dit qu'il faut attendre, même des années ?", choix: ["Al-Lakhmī", "Al-Dardīr", "Ar-Rajrājī", "ʿAbd al-Malik"], bonne: 3, explication: "« وَهُوَ قَوْلُ عَبْدِ الْمَلِكِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "273" },
    alertes: [
      "Al-Ḥaṭṭāb écrit « وَهُوَ الظَّاهِرُ » après avoir rapproché la parole de Mālik du premier avis d'Ibn ʿArafa. On ne sait pas s'il approuve cet avis ou seulement ce rapprochement : aucune préférence ne lui est attribuée ici.",
      "Texte : Mawāhib (569/823) porte « اخْتِيَارَ الْغَيْرِ عُذِرَ » ; lire « اخْتِيَارًا لِغَيْرِ عُذْرٍ », « par choix, sans excuse », comme al-Kharashī (91/518) : « وَأَمَّا إنْ تَخَلَّفَ لَا لِعُذْرٍ » (n° 1560).",
      "Texte : Mawāhib (569/823) porte « لَا تُجْزِئُهُ وَاخْتَارَهُ », comme si al-Lakhmī avait choisi l'avis opposé ; lire « وَاخْتِيَارِهِ », « et d'après son propre choix », comme Ibn ʿArafa (16968/473) : le choix d'al-Lakhmī est de ne pas attendre (n° 1561).",
      "Texte : at-Tawḍīḥ (14442/814) porte « تخلفت السعادة » ; lire « السعاة », « les collecteurs » (n° 1562).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 444 (Shamela 21604, page 443) ; témoins : al-Kharashī et al-ʿAdawī (91/517–518) ; ʿUlaysh (21614/545) ; at-Tawḍīḥ (14442/814) ; Ibn ʿArafa (16968/473)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-263 */
]);
