/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 2 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl zak-01-01 (la zakât du bétail).
   v1.0 : unité 260 — zak-01-01-24 à -29b, les troupeaux échangés, vendus ou rendus (Mawāhib, t. 2, p. 264–266 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 437–439) (2026-12-25) ; n° 1536 à 1538 ; témoins : al-Kharashī et al-ʿAdawī (91/507–510),
          al-Mawwāq (21611/822–825), ʿUlaysh (21614/536–538), at-Tawḍīḥ (14442/788–793).
   v1.1 : unité 261 — zak-01-01-30 à -37, les troupeaux mis en commun et leurs conditions (Mawāhib, t. 2, p. 266–268 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 439–440) (2026-12-25) ; n° 1539 à 1542 ; témoins : al-Kharashī et al-ʿAdawī (91/510–511),
          al-Mawwāq (21611/825–828), ʿUlaysh (21614/538–539), at-Tawḍīḥ (14442/795–801). */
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
      "Texte : Mawāhib (569/816) porte, d'après al-Bājī, « لَا يُؤْخَذُ بِنَقْضِ حَالِهِمَا » ; lecture proposée d'après le sens : « بِنَقِيضِ », « à l'inverse de leur état » (n° 1539).",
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
  }
  /* FIN-UNITE-261 */
]);
