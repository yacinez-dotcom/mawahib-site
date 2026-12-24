/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 43 — v43.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl sal-01-16 (la prière du vendredi).
   v43.0 : unité 209 — sal-01-16-49b à -51b, les excuses pour manquer la prière du vendredi et la prière en groupe (Mawāhib, t. 2,
           p. 183 ; al-Dardīr / al-Dasūqī, t. 1, p. 389–390) (2026-12-24) ; nouvelle partie : sal-01-p42.js est figé à ≈ 155 Ko ;
           n° 1289 à 1292 ; témoins : al-Kharashī et al-ʿAdawī (91/444–446), al-Mawwāq (21611/703–705), ʿUlaysh (21614/439–441),
           Ibn ʿArafa (16968/381). */
App.data.ajouterFiches([
  /* Unité 209 — sal-01-16-49b à -51b : les excuses pour manquer la prière du vendredi et la prière en groupe */
  {
    id: "sal-01-16-49b",
    kitab: "sal", bab: "01", fasl: "16", ordre: 49,
    titre: "Excuses pour manquer la jumuʿa et la prière en groupe : forte boue et forte pluie",
    titre_ar: "وَعُذْرُ تَرْكِهَا وَالْجَمَاعَةِ شِدَّةُ وَحَلٍ وَمَطَرٍ",
    objectif: "Savoir quand le mauvais temps dispense d'aller à la mosquée.",
    matn: "وَعُذْرُ تَرْكِهَا وَالْجَمَاعَةِ شِدَّةُ وَحَلٍ وَمَطَرٍ",
    regle_pratique: "Une boue ou une pluie vraiment fortes vous permettent de rester chez vous et de prier le ẓuhr, ou de ne pas rejoindre la prière en groupe ; une simple averse ne suffit pas.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Celui qui n'a pas d'excuse n'a pas le droit de manquer la prière du vendredi (ʿUlaysh)."
    },
    explication: "Khalīl ouvre ici la liste des excuses. Al-Dardīr les range en quatre familles : celles qui touchent la personne, sa famille, ses biens, sa religion. La première est le mauvais état du chemin. La mesure est simple, et se juge d'après les gens ordinaires : une boue telle qu'ils retirent leurs chaussures, « عَلَى تَرْكِ الْمَدَاسِ » ; une pluie telle qu'ils se couvrent la tête, « عَلَى تَغْطِيَةِ رُءُوسِهِمْ ». L'excuse permet de s'absenter ; elle n'oblige pas à le faire.",
    aqwal: [
      { auteur: "Mālik, transmis par Ibn al-Qāsim (par al-Mawwāq)", avis: "On peut prier chez soi quand le chemin est plein de boue et de saletés.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "Pour la prière du vendredi, il y a deux transmissions sur la forte pluie ; il ne dit pas laquelle est la plus répandue.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : la forte boue et la forte pluie sont des excuses pour les deux prières (al-Dardīr, al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Mawwāq, d'après Ibn Rushd : Mālik permet aussi, pour la boue, de réunir le maghrib et le ʿichâ'. Or prier à l'heure a plus de mérite que prier en groupe ; si l'on peut laisser le premier, on peut laisser le second."
    ],
    divergences: [
      "Point à comparer — la forte pluie et la prière du vendredi. Khalīl et al-Dardīr la donnent comme excuse sans réserve ; al-Mawwāq rappelle que les transmissions divergent."
    ],
    exemple: "Un orage a noyé les rues du village, et l'on n'avance que pieds nus dans la boue. Karima et son mari prient le ẓuhr chez eux. La semaine suivante, il bruine : son mari prend son manteau et va à la mosquée.",
    erreurs_frequentes: [
      "Se dispenser de la prière du vendredi pour quelques gouttes.",
      "Croire que l'on commet un péché en restant chez soi par très mauvais temps."
    ],
    termes: [
      { ar: "عُذْر", translit: "ʿoudhr", def: "Excuse : circonstance qui justifie une dispense." },
      { ar: "وَحَل", translit: "wahal", def: "Boue ; ici, celle qui oblige à retirer ses chaussures." }
    ],
    quiz: [
      { q: "Mise en situation : il tombe une petite bruine un vendredi. Est-ce une excuse ?", choix: ["Oui", "Oui, si l'on a déjà prié chez soi", "Non", "Oui, pour les hommes seulement"], bonne: 2, explication: "« يَحْمِلُهُمْ عَلَى تَغْطِيَةِ رُءُوسِهِمْ »." },
      { q: "À quoi reconnaît-on une boue assez forte ?", choix: ["Elle dure trois jours", "Les gens ordinaires y retirent leurs chaussures", "Elle entre dans la mosquée", "Elle arrête les bêtes"], bonne: 1, explication: "« أَوَاسِطَ النَّاسِ عَلَى تَرْكِ الْمَدَاسِ »." },
      { q: "Que fait celui qui reste chez lui avec cette excuse ?", choix: ["Il ne prie pas", "Il prie deux rakʿa", "Il prie le ẓuhr", "Il attend le vendredi suivant"], bonne: 2, explication: "L'excuse porte sur la venue, « إبَاحَةِ تَرْكِهَا » ; le ẓuhr reste dû." },
      { q: "L'excuse vaut-elle aussi pour la prière en groupe des autres jours ?", choix: ["Oui", "Non", "Seulement pour l'aube", "Seulement en hiver"], bonne: 0, explication: "« وَتَرْكُ الْجَمَاعَةِ »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "389" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas dans les pages lues.",
      "Texte : al-Kharashī porte « وَحْلٍ وَمَطَرٌ » (n° 1249).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 389 (Shamela 21604, page 388) ; témoins : al-Kharashī et al-ʿAdawī (91/444) ; al-Mawwāq (21611/703–704) ; ʿUlaysh (21614/439)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-49c",
    kitab: "sal", bab: "01", fasl: "16", ordre: 49,
    titre: "Excuse : la lèpre",
    titre_ar: "وَجُذَامٌ",
    objectif: "Savoir quand une maladie qui gêne les autres dispense de la prière du vendredi.",
    matn: "وَجُذَامٌ",
    regle_pratique: "La lèpre avancée, dont l'odeur fait souffrir les autres, dispense de la prière du vendredi et de la prière en groupe ; mais si le malade dispose d'une place à l'écart où cette prière est valable, il y est tenu comme tout le monde.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Le passage ne précise pas d'effet."
    },
    explication: "L'excuse ne tient pas au nom de la maladie, mais à la gêne : « تَضُرُّ رَائِحَتُهُ بِالنَّاسِ » (al-Dardīr). At-Tawḍīḥ tranche ainsi un ancien désaccord : on distingue la maladie dont l'odeur fait souffrir et celle qui ne gêne pas. La lèpre blanche suit la même règle. Le malade n'est pas exclu pour autant. S'il existe un endroit où il peut suivre la prière sans que personne n'en souffre, fût-ce une rue qui touche la mosquée, il doit venir : on respecte alors à la fois le droit d'Allah et celui des gens (al-Dasūqī).",
    aqwal: [
      { auteur: "Saḥnūn (at-Tawḍīḥ, par al-Dasūqī)", avis: "La lèpre dispense de la prière du vendredi.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb et Muṭarrif (par al-Mawwāq)", avis: "Elle n'en dispense pas ; on n'empêche pas ces malades d'entrer à la mosquée pour cette prière.", statut: "qawl" }
    ],
    muatamad: "Confirmé : excuse si la maladie est avancée, « فَالْجُذَامُ غَيْرُ الشَّدِيدِ لَا يَكُونُ عُذْرًا » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Saḥnūn, par al-Mawwāq : ces malades prient le ẓuhr en groupe là où ils sont, sans appel. Ibn Yūnus trouve son avis plus clair, à cause du tort causé aux gens."
    ],
    divergences: [
      "Point à comparer — faut-il que la maladie soit avancée ? ʿAbd al-Bāqī : non, il suffit qu'elle soit établie. Muṣṭafā ar-Rammāṣī et al-Bunānī : oui (al-ʿAdawī, al-Dasūqī)."
    ],
    exemple: "Un homme atteint d'une lèpre avancée craint de faire souffrir ses voisins de rang. La mosquée dispose d'une petite salle attenante d'où l'on suit l'imam. Il s'y installe et prie la prière du vendredi avec tous.",
    erreurs_frequentes: [
      "Écarter un malade de la mosquée alors que sa maladie ne gêne personne.",
      "Se croire dispensé alors qu'une place à l'écart est prévue."
    ],
    termes: [
      { ar: "جُذَام", translit: "joudhâm", def: "Lèpre : maladie qui ronge la chair." },
      { ar: "بَرَص", translit: "baras", def: "Lèpre blanche, maladie qui décolore la peau." }
    ],
    quiz: [
      { q: "Mise en situation : un malade dont l'odeur fait souffrir les autres dispose d'une salle à l'écart, où la prière du vendredi est valable. Que fait-il ?", choix: ["Il reste chez lui", "Il y prie avec tous", "Il prie seul dans cette salle avant les autres", "Il attend d'être guéri"], bonne: 1, explication: "« فَإِنَّهَا تَجِبُ عَلَيْهِمْ اتِّفَاقًا »." },
      { q: "Sur quoi repose l'excuse ?", choix: ["Le nom de la maladie", "L'âge du malade", "La taille de la mosquée", "Le tort causé aux autres"], bonne: 3, explication: "« بَيْنَ مَا تَضُرُّ رَائِحَتُهُ وَمَا لَا تَضُرُّ »." },
      { q: "Une lèpre légère, sans odeur : est-ce une excuse, selon al-Dasūqī ?", choix: ["Oui", "Oui, le vendredi seulement", "Non", "Oui, avec l'accord de l'imam"], bonne: 2, explication: "« غَيْرُ الشَّدِيدِ لَا يَكُونُ عُذْرًا »." },
      { q: "Que font, selon Saḥnūn, plusieurs malades réunis au même endroit ?", choix: ["Ils prient le ẓuhr en groupe, sans appel", "Ils font leur propre prière du vendredi", "Ils ne prient pas", "Ils prient chacun en silence"], bonne: 0, explication: "« أَنْ يُجَمِّعُوا ظُهْرًا بِغَيْرِ أَذَانٍ »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "389" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas dans les pages lues.",
      "La fiche expose la règle du texte ; elle ne donne pas d'avis médical.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 389 (Shamela 21604, page 388) ; témoins : al-Kharashī et al-ʿAdawī (91/444–445) ; al-Mawwāq (21611/704) ; ʿUlaysh (21614/439)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-49d",
    kitab: "sal", bab: "01", fasl: "16", ordre: 49,
    titre: "Excuse : être malade, ou soigner un malade",
    titre_ar: "وَمَرَضٌ وَتَمْرِيضٌ",
    objectif: "Savoir quand la maladie, la sienne ou celle d'un autre, dispense d'aller à la mosquée.",
    matn: "وَمَرَضٌ وَتَمْرِيضٌ",
    regle_pratique: "Vous êtes dispensé de la prière du vendredi et de la prière en groupe si votre maladie rend le trajet pénible, ou si vous veillez votre enfant, votre parent ou votre conjoint malade ; pour toute autre personne, il faut qu'elle n'ait que vous et qu'elle soit en danger sans vous.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Le passage ne précise pas d'effet."
    },
    explication: "Pour le malade, la question n'est pas de savoir si la maladie est grave, mais si le trajet est pénible, « وَإِنْ لَمْ يَشْتَدَّ » (al-Dardīr). Le grand âge compte de même. Celui qui ne peut marcher, mais peut venir en voiture sans peine et sans se ruiner, y est tenu (al-Dasūqī). Pour celui qui soigne, tout dépend du lien. L'enfant, le parent, le conjoint : l'excuse est entière, même si un autre peut s'en occuper. Un oncle, un cousin ou un étranger : il faut deux conditions, « لَيْسَ لَهُ مَنْ يَقُومُ بِهِ وَخُشِيَ عَلَيْهِ » : n'avoir personne d'autre, et courir un risque si on le laisse, comme la soif, la faim ou une chute.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Sont dispensés celui à qui venir est pénible, celui qui ne peut rester dans la mosquée jusqu'à la fin, et l'infirme qui n'a pas de monture.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Dasūqī)", avis: "Le parent éloigné est comme l'étranger : il faut les deux conditions.", statut: "rajih" },
      { auteur: "Ibn al-Ḥājib (par al-Dasūqī)", avis: "Soigner un proche, quel qu'il soit, est une excuse sans condition.", statut: "qawl" }
    ],
    muatamad: "Confirmé : pour le parent éloigné, les deux conditions sont requises, « هُوَ مَا لِابْنِ عَرَفَةَ وَهُوَ الْمُعْتَمَدُ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Mawwāq range aussi sous ce mot celui qui s'occupe d'un frère mort le vendredi : Mālik n'y voit pas de mal (fiche 50)."
    ],
    divergences: [
      "Point à comparer — soigner un très proche. Al-Shāmil semble exiger que le malade périsse si on le laisse ; al-Kharashī écarte cette lecture, contraire à Ibn ʿArafa et à Ibn al-Ḥājib."
    ],
    exemple: "Fatima veille son mari fiévreux ; leur fils aîné, Ilyas, reste aussi auprès de son père : l'excuse vaut pour lui, même si sa mère est là. Leur voisin, dont le cousin est malade mais bien entouré, va à la mosquée.",
    erreurs_frequentes: [
      "Se traîner à la mosquée malgré une vraie peine, en croyant y être obligé.",
      "Invoquer la maladie d'un parent éloigné que d'autres soignent déjà."
    ],
    termes: [
      { ar: "تَمْرِيض", translit: "tamrîd", def: "Soigner un malade, veiller sur lui." }
    ],
    quiz: [
      { q: "Mise en situation : le père d'Ilyas est malade ; sa mère est là pour le soigner. Ilyas peut-il rester auprès de lui le vendredi ?", choix: ["Non, sa mère suffit", "Oui", "Non, sauf si son père va mourir", "Oui, mais il refait la prière le lendemain"], bonne: 1, explication: "« فَعُذْرٌ مُطْلَقًا »." },
      { q: "Le cousin d'un homme est malade, entouré de ses enfants. Cet homme est-il dispensé pour le soigner ?", choix: ["Non", "Oui", "Oui, s'il habite près", "Oui, un vendredi sur deux"], bonne: 0, explication: "« فَلَا بُدَّ مِنْ الْقَيْدَيْنِ »." },
      { q: "Une maladie sans gravité, mais qui rend le trajet pénible : est-ce une excuse ?", choix: ["Non", "Seulement avec un certificat", "Oui", "Seulement pour les personnes âgées"], bonne: 2, explication: "« يَشُقُّ مَعَهُ الْإِتْيَانُ »." },
      { q: "Un homme ne peut marcher jusqu'à la mosquée, mais peut s'y faire conduire sans peine ni grande dépense. Que doit-il ?", choix: ["Y aller", "Rester chez lui", "Donner une aumône à la place", "Prier avec ses voisins"], bonne: 0, explication: "« وَجَبَ عَلَيْهِ إنْ كَانَتْ الْأُجْرَةُ لَا تُجْحِفُ بِهِ »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "389" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas dans les pages lues.",
      "Texte : les commentateurs parlent d'une monture louée ; la fiche dit « en voiture » pour l'usage d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 389 (Shamela 21604, page 388) ; témoins : al-Kharashī et al-ʿAdawī (91/445) ; al-Mawwāq (21611/704) ; ʿUlaysh (21614/439–440)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-50",
    kitab: "sal", bab: "01", fasl: "16", ordre: 50,
    titre: "Excuse : un proche, ou un ami semblable, sur le point de mourir",
    titre_ar: "وَإِشْرَافُ قَرِيبٍ وَنَحْوِهِ",
    objectif: "Savoir que l'on peut manquer la prière du vendredi pour un proche mourant ou mort.",
    matn: "وَإِشْرَافُ قَرِيبٍ وَنَحْوِهِ",
    regle_pratique: "Si un proche, votre conjoint ou un ami intime est sur le point de mourir ou vient de mourir, vous pouvez manquer la prière du vendredi pour être auprès de lui, même si d'autres le soignent ; pour un proche ou le conjoint, une maladie grave suffit déjà.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Le passage ne précise pas d'effet."
    },
    explication: "Ici, l'excuse n'est pas le soin, mais l'épreuve. Al-Dasūqī le dit : on ne s'absente pas « لِأَجْلِ تَمْرِيضِهِ », mais à cause du malheur qui frappe la famille. C'est pourquoi la présence d'un autre soignant n'y change rien. Si la nouvelle arrive pendant le sermon, on peut sortir. Al-Ḥaṭṭāb cite Ibn ʿUmar : prêt pour la prière du vendredi, il fut appelé auprès de Saʿīd ibn Zayd, qui allait très mal ; il laissa la prière et le rejoignit à al-ʿAqīq. Pour un ami, une maladie grave ne suffit pas : il faut qu'il soit à l'agonie.",
    aqwal: [
      { auteur: "Mālik, transmis par Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "On peut manquer la prière du vendredi pour s'occuper d'un frère mort.", statut: "non_precise" },
      { auteur: "Ibn Rushd ; Saḥnūn (par al-Ḥaṭṭāb)", avis: "À condition que personne d'autre ne s'en charge et que l'on craigne pour le corps.", statut: "non_precise" },
      { auteur: "Al-Madkhal (al-ʿAdawī, par al-Dasūqī)", avis: "On peut s'occuper du mort sans aucune de ces conditions.", statut: "rajih" }
    ],
    muatamad: "Confirmé : excuse (al-Dardīr). Pour les soins au mort, « وَالْمُعْتَمَدُ مَا فِي الْمَدْخَلِ » : sans condition (al-Dasūqī).",
    tarjih_hattab: "Pour la préparation du mort, il suit Ibn Rushd : « لَا يَتَخَلَّفُ لِأَجْلِ تَجْهِيزِ الْمَيِّتِ إلَّا أَنْ يَخَافَ ضَيَاعَهُ » ou l'altération du corps ; il explique dans ce sens la permission donnée par Ibn Ḥabīb pour laver un mort.",
    tanbihat: [
      "Al-Ḥaṭṭāb, d'après Sanad et al-Māzarī : celui qui apprend à la mosquée que son père est mourant peut sortir, même pendant le sermon."
    ],
    divergences: [
      "Divergence — s'occuper d'un mort quand rien ne presse. Al-Ḥaṭṭāb, avec Ibn Rushd : ce n'est pas une excuse. Al-Dasūqī et ʿUlaysh, avec al-Madkhal : c'en est une, et c'est l'avis retenu."
    ],
    exemple: "Pendant le sermon, Sofiane reçoit un message : sa mère est au plus mal. Il se lève sans bruit et part la rejoindre. Il priera le ẓuhr auprès d'elle.",
    erreurs_frequentes: [
      "Rester au sermon par scrupule alors qu'un parent se meurt.",
      "S'absenter pour la maladie d'une simple connaissance."
    ],
    termes: [
      { ar: "إِشْرَاف", translit: "ichrâf", def: "Ici : être sur le point de mourir." }
    ],
    quiz: [
      { q: "Mise en situation : pendant le sermon, Sofiane apprend que sa mère se meurt. Que peut-il faire ?", choix: ["Attendre la fin de la prière", "Partir la rejoindre", "Partir seulement si personne n'est près d'elle", "Demander l'accord des voisins"], bonne: 1, explication: "« فَلَهُ أَنْ يَخْرُجَ إلَيْهِ وَالْإِمَامُ يَخْطُبُ »." },
      { q: "Pourquoi est-ce une excuse, même si un autre soigne le mourant ?", choix: ["À cause du trajet", "À cause de l'héritage", "À cause des visites à recevoir", "À cause de l'épreuve qui frappe les proches"], bonne: 3, explication: "« يَدْهَمُ وَيُتْعِبُ الْأَقَارِبَ مِنْ شِدَّةِ الْمُصِيبَةِ »." },
      { q: "Un ami est gravement malade, sans être mourant. Est-ce une excuse ?", choix: ["Oui", "Non", "Oui, s'il habite loin", "Oui, s'il l'a demandé"], bonne: 1, explication: "« فَلَا يُبِيحُ التَّخَلُّفَ شِدَّةُ مَرَضِهِ »." },
      { q: "Que fit Ibn ʿUmar quand on l'appela auprès de Saʿīd ibn Zayd ?", choix: ["Il pria d'abord, puis partit", "Il envoya son fils", "Il attendit le lendemain", "Il laissa la prière du vendredi"], bonne: 3, explication: "« فَتَرَكَهَا وَخَرَجَ إلَيْهِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "183" },
    alertes: [
      "Texte : al-Dardīr porte « وَنَحْوَهُ » (n° 1249).",
      "Corrigé : Mawāhib nomme le malade « سَعِيدِ بْنِ يَزِيدَ » ; c'est Saʿīd ibn Zayd, d'après al-ʿAdawī (91/445) et Ibn ʿArafa (16968/381), qui le fait mourir à al-ʿAqīq (n° 1289).",
      "Corrigé : al-ʿAdawī (91/445) attribue le geste à ʿUmar ; Mawāhib le donne à Ibn ʿUmar, comme al-Bukhārī (hadith 3990) (n° 1290).",
      "Corrigé : al-Mawwāq (21611/705) et le matn de ʿUlaysh (21614/440) portent « إسْرَافُ » ; lire « إشْرَافُ », comme le montre l'explication de ʿUlaysh (n° 1291).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 389–390 (Shamela 21604, pages 388–389) ; témoins : al-Kharashī et al-ʿAdawī (91/445) ; al-Mawwāq (21611/704–705) ; ʿUlaysh (21614/440)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-50b",
    kitab: "sal", bab: "01", fasl: "16", ordre: 50,
    titre: "Excuse : craindre pour ses biens, ou craindre la prison ou les coups",
    titre_ar: "وَخَوْفٌ عَلَى مَالٍ أَوْ حَبْسٌ أَوْ ضَرْبٌ",
    objectif: "Savoir quelles craintes dispensent de la prière du vendredi.",
    matn: "وَخَوْفٌ عَلَى مَالٍ أَوْ حَبْسٌ أَوْ ضَرْبٌ",
    regle_pratique: "Vous pouvez rester chez vous et prier le ẓuhr si, en sortant, vous risquez de perdre un bien important, le vôtre ou celui d'un autre, d'être emprisonné ou frappé injustement, ou d'être forcé à un acte interdit.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Le passage ne précise pas d'effet."
    },
    explication: "Le danger peut venir d'un homme injuste, d'un voleur ou du feu (al-Dasūqī). Pour les biens, il faut que la perte pèse vraiment : « لَهُ بَالٌ », c'est-à-dire qu'elle mette le propriétaire en difficulté. Pour la prison et les coups, le texte ne pose pas de seuil : même peu, cela suffit. Al-Dasūqī étend la règle à deux autres craintes. Celle pour l'honneur : être insulté ou calomnié. Celle pour la religion : être contraint de tuer ou de frapper quelqu'un injustement, ou de prêter serment à un oppresseur.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "On peut s'absenter si l'on craint qu'un gouvernant prenne ses biens, que sa maison soit volée ou ses affaires brûlées.", statut: "non_precise" },
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "De même si l'on craint pour les biens d'autrui.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Celui qui craint d'être emprisonné, frappé ou tué injustement prie le ẓuhr chez lui et ne sort pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : excuse, « وَلَوْ لِغَيْرِهِ », même pour le bien d'un autre (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dasūqī : grammaticalement, on lit « ou craindre la prison ou les coups », et non « craindre pour la prison », qui n'aurait pas de sens."
    ],
    divergences: [
      "Complément — ʿUlaysh et al-ʿAdawī notent aussi que la crainte de la prison ou des coups vaut excuse « même s'ils sont légers »."
    ],
    exemple: "Un incendie menace l'entrepôt de Reda. Il reste sur place pour sauver la marchandise d'un client, et prie le ẓuhr. Son associé craint seulement de manquer une petite vente : il va à la mosquée.",
    erreurs_frequentes: [
      "Tenir la perte d'un gain minime pour une excuse.",
      "S'exposer à une vraie violence en pensant y être obligé."
    ],
    termes: [
      { ar: "خَوْف", translit: "khawf", def: "Crainte ; ici, celle d'un dommage réel pour soi, ses biens, son honneur ou sa religion." }
    ],
    quiz: [
      { q: "Mise en situation : un incendie menace l'entrepôt de Reda à l'heure de la prière du vendredi. Que peut-il faire ?", choix: ["Partir quoi qu'il arrive", "Laisser la prière sans la remplacer", "Rester sauver la marchandise et prier le ẓuhr", "Prier deux rakʿa sur place"], bonne: 2, explication: "« أَوْ يُحْرَقَ مَتَاعُهُ »." },
      { q: "Et si la marchandise appartient à un client ?", choix: ["Ce n'est pas une excuse", "C'est aussi une excuse", "C'est une excuse si le client paie", "C'est une excuse si le client est présent"], bonne: 1, explication: "« خَوْفُهُ عَلَى مَالِ غَيْرِهِ »." },
      { q: "Quelle perte compte ?", choix: ["Toute perte", "Celle d'un objet neuf", "Celle que l'on a déjà subie", "Celle qui met le propriétaire en difficulté"], bonne: 3, explication: "« الَّذِي يُجْحِفُ بِصَاحِبِهِ »." },
      { q: "Laquelle de ces craintes al-Dasūqī ajoute-t-il ?", choix: ["Arriver en retard", "Être forcé à un acte interdit", "Perdre sa place", "Être mal habillé"], bonne: 1, explication: "« الْخَوْفُ عَلَى الْعِرْضِ أَوْ الدِّينِ »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "390" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas dans les pages lues.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 390 (Shamela 21604, page 389) ; témoins : al-Kharashī et al-ʿAdawī (91/445) ; al-Mawwāq (21611/705) ; ʿUlaysh (21614/440)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-50c",
    kitab: "sal", bab: "01", fasl: "16", ordre: 50,
    titre: "Excuse, selon l'avis le plus fort : le débiteur sans ressources qui craint la prison",
    titre_ar: "وَالْأَظْهَرُ وَالْأَصَحُّ أَوْ حَبْسُ مُعْسِرٍ",
    objectif: "Savoir si la peur de ses créanciers dispense de la prière du vendredi.",
    matn: "وَالْأَظْهَرُ وَالْأَصَحُّ أَوْ حَبْسُ مُعْسِرٍ",
    regle_pratique: "Celui qui n'a réellement pas de quoi payer sa dette, mais que l'on croit solvable, peut manquer la prière du vendredi s'il craint d'être emprisonné par ses créanciers ; celui qui peut payer n'a pas cette excuse.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Le passage ne précise pas d'effet."
    },
    explication: "On suppose un homme qui paraît aisé et ne l'est pas. S'il sort, ses créanciers peuvent le faire emprisonner jusqu'à ce qu'il prouve sa pauvreté. Est-ce une contrainte injuste ? Ibn Rushd répond par une formule : « مَظْلُومٌ فِي الْبَاطِنِ », on lui fait tort en réalité, bien que la décision soit fondée en apparence. S'il est déjà reconnu insolvable, il n'a rien à craindre, car on n'a pas le droit de l'emprisonner ; il va donc à la mosquée, sauf s'il craint un abus. « Le plus clair » et « le plus juste » renvoient aux choix d'Ibn Rushd et d'al-Lakhmī.",
    aqwal: [
      { auteur: "Ibn Rushd et al-Lakhmī (al-Dardīr, al-Dasūqī)", avis: "C'est une excuse.", statut: "rajih" },
      { auteur: "Saḥnūn (par al-Dasūqī)", avis: "Ce n'en est pas une : l'emprisonner jusqu'à ce qu'il prouve sa pauvreté est une décision fondée.", statut: "qawl" },
      { auteur: "Mālik, transmis par Ibn al-Qāsim (par al-Mawwāq)", avis: "« Je n'aime pas que l'on laisse la prière du vendredi par crainte de ses créanciers. »", statut: "non_precise" }
    ],
    muatamad: "Confirmé : excuse, « مِنْ الْأَعْذَارِ الْمُبِيحَةِ لِلتَّخَلُّفِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "ʿUlaysh rapporte de Mālik, d'après adh-Dhakhīra, un second avis : la crainte du créancier est une excuse pour celui qui n'a pas de quoi payer."
    ],
    divergences: [
      "Complément — al-Kharashī et al-Dasūqī : Khalīl aurait dû écrire « le choisi » plutôt que « le plus juste », car c'est le choix du seul al-Lakhmī ; et placer ces mots après le cas du débiteur, qu'ils concernent seul."
    ],
    exemple: "Malik passe pour un commerçant prospère, mais il est ruiné et ne peut le prouver. Il sait qu'on l'attend à la mosquée pour le faire arrêter. Il prie le ẓuhr chez lui. Son frère a de quoi payer et repousse l'échéance : lui n'a pas d'excuse.",
    erreurs_frequentes: [
      "Se cacher de ses créanciers alors que l'on a de quoi les payer, en se croyant dispensé.",
      "Croire que toute dette dispense de la prière du vendredi."
    ],
    termes: [
      { ar: "مُعْسِر", translit: "mouʿsir", def: "Débiteur qui n'a pas de quoi payer sa dette." }
    ],
    quiz: [
      { q: "Mise en situation : un homme a de quoi payer sa dette, mais évite son créancier. Peut-il manquer la prière du vendredi ?", choix: ["Non", "Oui", "Oui, une seule fois", "Oui, si la dette est grande"], bonne: 0, explication: "L'excuse ne vaut que pour le « مُعْسِر », celui qui n'a pas de quoi payer." },
      { q: "Et celui qui est ruiné, sans pouvoir le prouver, et craint la prison ?", choix: ["Il doit y aller", "Il doit emprunter", "Il doit vendre sa maison le jour même", "Il est excusé, selon l'avis le plus fort"], bonne: 3, explication: "« فَخَافَ بِالْخُرُوجِ أَنْ يُحْبَسَ لِإِثْبَاتِ عُسْرِهِ »." },
      { q: "Son insolvabilité est déjà reconnue. Est-il encore excusé ?", choix: ["Non, car on n'a pas le droit de l'emprisonner", "Oui, toujours", "Oui, pendant un an", "Oui, si ses créanciers prient au même endroit"], bonne: 0, explication: "« لِأَنَّهُ لَا يَجُوزُ حَبْسُهُ »." },
      { q: "Qui refuse cette excuse ?", choix: ["Ibn Rushd", "Al-Lakhmī", "Al-Dardīr", "Saḥnūn"], bonne: 3, explication: "« وَقَالَ سَحْنُونٌ لَا يُعَدُّ هَذَا عُذْرًا »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "390" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas dans les pages lues.",
      "La fiche expose la règle du texte, dans un droit où l'on emprisonnait pour dette ; elle ne traite pas de la loi d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 390 (Shamela 21604, page 389) ; témoins : al-Kharashī et al-ʿAdawī (91/445–446) ; al-Mawwāq (21611/705) ; ʿUlaysh (21614/440–441)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-51",
    kitab: "sal", bab: "01", fasl: "16", ordre: 51,
    titre: "Excuse : ne pas avoir de quoi se couvrir",
    titre_ar: "وَعُرْيٌ",
    objectif: "Savoir quand le manque de vêtements dispense d'aller à la mosquée.",
    matn: "وَعُرْيٌ",
    regle_pratique: "Celui qui n'a pas de vêtement pour couvrir sa nudité est dispensé d'aller à la prière du vendredi et à la prière en groupe ; selon un avis que plusieurs trouvent plus conforme à la souplesse de l'islam, celui qui n'a qu'un vêtement humiliant pour quelqu'un comme lui l'est aussi.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Al-Bisāṭī va plus loin : sans vêtement, il se peut même qu'il n'ait pas le droit de sortir (par al-Ḥaṭṭāb)."
    },
    explication: "Al-Ḥaṭṭāb explique le mot de Khalīl d'après Bahrām et al-Bisāṭī : il s'agit de ne pas trouver « مَا يَسْتُرُ بِهِ عَوْرَتَهُ », de quoi couvrir les parties du corps que l'on doit cacher. Jusqu'où va cette exigence ? Al-Dasūqī présente trois avis. Un : couvrir le strict minimum, sans lequel la prière est nulle ; il le trouve peu convaincant. Deux : couvrir du nombril au genou ; certains le retiennent. Trois : avoir une tenue qui ne rabaisse pas la personne ; c'est, d'après son maître al-ʿAdawī, l'avis « الْأَلْيَقُ بِالْحَنِيفِيَّةِ السَّمْحَاءِ », le plus conforme à une religion souple.",
    aqwal: [
      { auteur: "Bahrām et al-Bisāṭī (par al-Ḥaṭṭāb) ; Ibn ʿĀshir (par al-Dasūqī)", avis: "Seul compte de pouvoir couvrir sa nudité, et non d'être habillé selon son rang.", statut: "non_precise" },
      { auteur: "Muḥammad aṣ-Ṣaghīr, maître d'al-ʿAdawī (par al-Dasūqī)", avis: "On n'y est tenu que si l'on a un vêtement qui convient à ses semblables et ne rabaisse pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé pour celui qui ne peut couvrir sa nudité, « بِأَنْ لَا يَجِدْ مَا يَسْتُرُ بِهِ عَوْرَتَهُ » (al-Dardīr). Non tranché pour celui qui n'a qu'un vêtement humiliant : certains retiennent « du nombril au genou », al-ʿAdawī et ʿUlaysh penchent pour une tenue convenable.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dasūqī, d'après al-Majmūʿ : il semble que l'on ne sorte pas pour cette prière dans un vêtement impur, puisqu'elle a un remplacement, le ẓuhr."
    ],
    divergences: [
      "Point à comparer — le vêtement humiliant. Al-Ujhūrī : il faut venir. Muṣṭafā ar-Rammāṣī : protéger son honneur est légitime, donc il est excusé (al-ʿAdawī)."
    ],
    exemple: "Un homme secouru après une inondation n'a plus qu'une couverture. Il prie le ẓuhr là où il est. Dès qu'on lui prête une tenue correcte, il retourne à la mosquée.",
    erreurs_frequentes: [
      "S'absenter parce que l'on n'a pas de beaux habits.",
      "Refuser un vêtement prêté, alors qu'il permettrait d'aller prier."
    ],
    termes: [
      { ar: "عَوْرَة", translit: "ʿawra", def: "Parties du corps que l'on doit couvrir ; les découvrir devant autrui est interdit." }
    ],
    quiz: [
      { q: "Mise en situation : un sinistré n'a rien pour couvrir sa nudité un vendredi. Que fait-il ?", choix: ["Il va à la mosquée quand même", "Il laisse la prière", "Il prie le ẓuhr où il est", "Il attend le vendredi suivant"], bonne: 2, explication: "« عَدَمَ وُجْدَانِ مَا يَسْتُرُ بِهِ عَوْرَتَهُ »." },
      { q: "On lui prête une tenue correcte sans qu'il l'ait demandée. Que doit-il, selon l'avis rapporté par al-ʿAdawī ?", choix: ["La refuser", "La payer", "La garder pour l'Aïd", "L'accepter"], bonne: 3, explication: "« فَالظَّاهِرُ وُجُوبُ قَبُولِهِ »." },
      { q: "Quel avis al-Dasūqī présente-t-il, d'après son maître, comme le plus conforme à la souplesse de l'islam ?", choix: ["Le strict minimum suffit", "Il faut un vêtement neuf", "Il faut une tenue qui ne rabaisse pas la personne", "Il faut un vêtement blanc"], bonne: 2, explication: "« الْأَلْيَقُ بِالْحَنِيفِيَّةِ »." },
      { q: "Un homme a des habits simples et propres, mais les trouve démodés. Est-il excusé ?", choix: ["Non", "Oui", "Oui, s'il est connu", "Oui, une fois par mois"], bonne: 0, explication: "« إنْ وَجَدَ مَا يَلِيقُ بِأَمْثَالِهِ وَلَا يُزْرِي بِهِ وَجَبَتْ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "183" },
    alertes: [
      "Muʿtamad non tranché pour le vêtement humiliant : alerte non bloquante ; la règle dit qu'il s'agit d'un avis.",
      "Précisé : al-ʿAdawī (91/446) rapporte l'avis d'un lettré ainsi : « يَجِبُ عَلَيْهِ حُضُورُ الْجُمُعَةِ » ; la phrase le donne comme contraire à celui qui oblige à venir : il faut donc lire « il n'est pas tenu » (n° 1292).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 390 (Shamela 21604, page 389) ; témoins : al-Kharashī et al-ʿAdawī (91/446) ; al-Mawwāq (21611/705) ; ʿUlaysh (21614/441)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-51b",
    kitab: "sal", bab: "01", fasl: "16", ordre: 51,
    titre: "Excuse : espérer échapper à une peine de talion",
    titre_ar: "وَرَجَاءُ عَفْوِ قَوَدٍ",
    objectif: "Comprendre pourquoi l'espoir d'un pardon peut dispenser de la prière du vendredi.",
    matn: "وَرَجَاءُ عَفْوِ قَوَدٍ",
    regle_pratique: "Dans le droit classique, celui qui encourt une peine de talion et espère que la victime ou sa famille lui pardonnera s'il reste caché un temps peut manquer la prière du vendredi et la prière en groupe ; cette excuse ne vaut pas pour une peine que le pardon n'efface pas.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Le passage ne précise pas d'effet."
    },
    explication: "Le talion est un droit des personnes : la victime, ou ses proches, peuvent y renoncer. S'il se montre à la mosquée, le coupable risque d'être pris avant que ce pardon ne vienne. S'il reste à l'écart, la colère peut retomber. Khalīl admet cet espoir comme excuse, « بِاخْتِفَائِهِ وَتَخَلُّفِهِ » (al-Dardīr). La règle vaut pour la vie comme pour une blessure. Elle s'étend aux autres peines que le pardon peut lever, comme celle de la calomnie dans certains cas ; mais non à celle du vol, que le pardon n'efface pas.",
    aqwal: [
      { auteur: "Al-Ḥāwī (par al-Mawwāq)", avis: "Parmi les excuses : l'espoir que la peine soit pardonnée.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : excuse, « طَمَعٌ فِي عَفْوِ قَوَدٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dasūqī : la règle couvre « النَّفْسَ وَغَيْرَهَا », la peine de mort comme celle qui répond à une blessure."
    ],
    divergences: [
      "Complément — la calomnie. ʿUlaysh précise : seulement tant que l'affaire n'est pas arrivée devant le gouvernant."
    ],
    exemple: "Dans un récit d'autrefois, un homme en a blessé un autre lors d'une dispute. Des anciens négocient le pardon. Le vendredi, il reste à l'écart et prie le ẓuhr. Un voleur en fuite, lui, n'a pas cette excuse.",
    erreurs_frequentes: [
      "Étendre cette excuse à toute personne qui fuit la justice.",
      "Croire que l'excuse efface la faute : elle ne porte que sur la présence à la mosquée."
    ],
    termes: [
      { ar: "قَوَد", translit: "qawad", def: "Talion : peine qui rend au coupable le mal qu'il a fait ; la victime ou ses proches peuvent y renoncer." }
    ],
    quiz: [
      { q: "Mise en situation, dans le droit classique : un voleur se cache pour éviter sa peine. Est-il excusé pour la prière du vendredi ?", choix: ["Oui", "Oui, s'il a rendu l'objet", "Oui, tant qu'on le cherche", "Non"], bonne: 3, explication: "« بِخِلَافِ مَا لَا يُفِيدُ فِيهِ الْعَفْوُ كَحَدِّ السَّرِقَةِ »." },
      { q: "Pourquoi le cas du talion est-il différent ?", choix: ["La peine est plus légère", "La victime ou ses proches peuvent pardonner", "Le juge peut oublier", "La faute est moins grave"], bonne: 1, explication: "« عَفْوِ قَوَدٍ وَجَبَ عَلَيْهِ »." },
      { q: "Cette excuse vaut-elle pour une blessure, ou seulement pour un meurtre ?", choix: ["Pour les deux", "Pour le meurtre seul", "Pour la blessure seule", "Pour aucun des deux"], bonne: 0, explication: "« يَشْمَلُ النَّفْسَ وَغَيْرَهَا »." },
      { q: "Que fait-il à la place de la prière du vendredi ?", choix: ["Il ne prie pas", "Il jeûne", "Il prie le ẓuhr", "Il prie deux rakʿa"], bonne: 2, explication: "L'excuse porte sur la présence : « التَّخَلُّفُ عَنْ حُضُورِ الْجُمُعَةِ »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "390" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas dans les pages lues.",
      "Texte : al-Dardīr porte « رَجَا », faute (n° 1249).",
      "La fiche expose une règle du droit pénal classique ; elle ne conseille à personne de se soustraire à la justice de son pays.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 390 (Shamela 21604, page 389) ; témoins : al-Kharashī et al-ʿAdawī (91/446) ; al-Mawwāq (21611/705) ; ʿUlaysh (21614/441)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-209 */
]);
