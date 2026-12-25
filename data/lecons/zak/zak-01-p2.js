/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 2 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl zak-01-01 (la zakât du bétail).
   v1.0 : unité 260 — zak-01-01-24 à -29b, les troupeaux échangés, vendus ou rendus (Mawāhib, t. 2, p. 264–266 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 437–439) (2026-12-25) ; n° 1536 à 1538 ; témoins : al-Kharashī et al-ʿAdawī (91/507–510),
          al-Mawwāq (21611/822–825), ʿUlaysh (21614/536–538), at-Tawḍīḥ (14442/788–793). */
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
  }
  /* FIN-UNITE-260 */
]);
