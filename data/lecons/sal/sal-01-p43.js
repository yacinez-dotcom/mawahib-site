/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 43 — v43.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl sal-01-16 (la prière du vendredi).
   v43.0 : unité 209 — sal-01-16-49b à -51b, les excuses pour manquer la prière du vendredi et la prière en groupe (Mawāhib, t. 2,
           p. 183 ; al-Dardīr / al-Dasūqī, t. 1, p. 389–390) (2026-12-24) ; nouvelle partie : sal-01-p42.js est figé à ≈ 155 Ko ;
           n° 1289 à 1292 ; témoins : al-Kharashī et al-ʿAdawī (91/444–446), al-Mawwāq (21611/703–705), ʿUlaysh (21614/439–441),
           Ibn ʿArafa (16968/381).
   v43.1 : unité 210 — sal-01-16-52 à -54b et synthèse sal-01-16-syn, fin du faṣl de la prière du vendredi (Mawāhib, t. 2,
           p. 183–185 ; al-Dardīr / al-Dasūqī, t. 1, p. 390–391) (2026-12-24) ; n° 1293 à 1295 ; audit de fin de faṣl : 49c complétée ;
           témoins : al-Kharashī et al-ʿAdawī (91/446–447), al-Mawwāq (21611/704–708), ʿUlaysh (21614/441–442). */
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
      "Saḥnūn, par al-Mawwāq : ces malades prient le ẓuhr en groupe là où ils sont, sans appel. Ibn Yūnus trouve son avis plus clair, à cause du tort causé aux gens.",
      "Al-Ḥaṭṭāb, d'après al-Māzarī : si la mosquée est pleine et que ces malades prient à part, sur l'esplanade, là où leur mal ne gêne personne, la prière du vendredi leur est obligatoire."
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
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr. Al-Ḥaṭṭāb en parle toutefois sous le segment 52 (t. 2, p. 184).",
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
  },
  /* FIN-UNITE-209 */
  /* Unité 210 — sal-01-16-52 à -54b : fin des excuses ; ce qui n'est pas une excuse ; synthèse du faṣl */
  {
    id: "sal-01-16-52",
    kitab: "sal", bab: "01", fasl: "16", ordre: 52,
    titre: "Excuse : avoir mangé de l'ail ou un aliment semblable",
    titre_ar: "وَأَكْلُ كَثُومٍ",
    objectif: "Savoir ce que fait celui qui sent l'ail ou l'oignon à l'heure de la prière.",
    matn: "وَأَكْلُ كَثُومٍ",
    regle_pratique: "Si vous sentez l'ail ou l'oignon cru et ne pouvez pas en ôter l'odeur, n'allez pas à la mosquée : c'est une excuse ; mais le vendredi, si vous y êtes tenu, il vous est interdit d'en manger avant la prière sans avoir de quoi ôter l'odeur.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Celui qui a de quoi ôter l'odeur n'est pas excusé : il l'ôte et il vient (al-Dasūqī)."
    },
    explication: "Le Prophète ﷺ a dit à celui qui a mangé de cette plante de ne pas s'approcher de la mosquée. La raison est la gêne : « فَلَا يَقْرَبَنَّ مَسْجِدَنَا يُؤْذِينَا بِرِيحِ الثُّومِ ». La règle vaut donc pour l'oignon, le poireau et tout ce qui sent mauvais, s'ils sont crus ; bien cuits, ils ne gênent plus (al-Bājī, par al-Mawwāq). Al-Ḥaṭṭāb l'étend, d'après d'autres savants, à celui dont le métier laisse une odeur forte et à celui qui a une plaie malodorante. Mais il prévient : Khalīl parle de celui qui en a déjà mangé. En manger exprès le vendredi, sans pouvoir ôter l'odeur à temps, n'est pas permis.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Celui qui a mangé de l'ail, de l'oignon ou du poireau crus doit employer ce qui en ôte l'odeur.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (al-Ubbī, par al-Ḥaṭṭāb)", avis: "Il ne lui paraît pas exclu que manger ces plantes soit déconseillé.", statut: "non_precise" },
      { auteur: "Ibn Wahb (par al-Mawwāq)", avis: "Celui qui en a mangé le vendredi n'assiste à la prière ni dans la mosquée ni sur son parvis.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : excuse ; et « وَحُرِّمَ أَكْلُهُ يَوْمَ الْجُمُعَةِ عَلَى مَنْ تَلْزَمُهُ » (al-Dardīr).",
    tarjih_hattab: "Il comprend, d'après al-Ubbī, que l'on n'a pas le droit d'en manger si l'on sait que l'odeur ne sera pas partie quand le soleil décline.",
    tanbihat: [
      "Al-Ḥaṭṭāb, d'après at-Tamhīd : la même raison permet d'écarter de la mosquée celui qui blesse ses voisins par ses paroles ou ses gestes, jusqu'à ce qu'il se corrige ; un savant l'a jugé ainsi, estimant ce tort pire que l'odeur de l'ail."
    ],
    divergences: [
      "Point à comparer — l'excuse elle-même. Al-Māzarī remarque que Mālik lui interdit la mosquée et son parvis, sans dire que la prière du vendredi tombe (par al-Ḥaṭṭāb). Ibn Shaʿbān : il la prie sur l'esplanade devant la mosquée (par al-Mawwāq).",
      "Point à comparer — en manger un autre jour, hors de la mosquée. Al-Dasūqī : déconseillé si l'on ne compte pas aller à la mosquée ; sinon, l'avis retenu est l'interdiction. ʿUlaysh dit déconseillé, sans cette distinction. Tous deux s'appuient sur al-ʿAdawī, et tiennent pour interdit ce qui gêne quelqu'un."
    ],
    exemple: "Un vendredi à onze heures, Tarik mange par habitude une salade à l'oignon cru, puis se rappelle le jour. Il se brosse les dents et mâche du thym jusqu'à ce que l'odeur parte, et va prier. Le vendredi suivant, il garde l'oignon pour le soir.",
    erreurs_frequentes: [
      "Manger de l'ail cru le vendredi pour se dispenser de la prière.",
      "Venir à la mosquée malgré une odeur forte, en pensant que seule la présence compte."
    ],
    termes: [
      { ar: "ثُوم", translit: "thoûm", def: "Ail." }
    ],
    quiz: [
      { q: "Mise en situation : Tarik a mangé de l'oignon cru le vendredi matin et peut encore en ôter l'odeur. Que fait-il ?", choix: ["Il reste chez lui, il est excusé", "Il va prier sans rien faire", "Il prie dehors, loin de tous", "Il ôte l'odeur et va prier"], bonne: 3, explication: "« مَا لَمْ يَكُنْ مَعَهُ مَا يُزِيلُ بِهِ رَائِحَتَهُ »." },
      { q: "Pourquoi celui qui sent l'ail ne vient-il pas ?", choix: ["Il gêne les autres", "Sa prière serait nulle", "L'ail est impur", "Il n'a plus ses ablutions"], bonne: 0, explication: "« يُؤْذِينَا بِرِيحِ الثُّومِ »." },
      { q: "Et si l'ail est bien cuit ?", choix: ["Il ne peut pas venir", "Il vient après le sermon", "Il doit se laver d'abord", "Il peut venir"], bonne: 3, explication: "« بَعْدَ الْإِنْضَاجِ بِالنَّارِ فَلَا يُمْنَعُ »." },
      { q: "Celui qui est tenu à la prière du vendredi, et n'a rien pour ôter l'odeur, peut-il manger de l'ail cru juste avant ?", choix: ["Oui, librement", "Oui, puisqu'il sera excusé", "Non, c'est interdit", "Oui, s'il prie au dernier rang"], bonne: 2, explication: "« وَحُرِّمَ أَكْلُهُ يَوْمَ الْجُمُعَةِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "183-184" },
    alertes: [
      "Texte : al-Dardīr porte « أَكْلٌ » (n° 1249).",
      "Qualification : « mubah » vise l'absence de celui qui en a mangé ; en manger le vendredi avant la prière est interdit.",
      "Corrigé : Mawāhib (569/734), citant al-Lakhmī, porte « حُضُورُ الْجَمَاعَةِ وَاجِبًا » ; la même citation, plus haut (569/725), porte « حُضُورُ الْجُمُعَةِ » : c'est la prière du vendredi qui est obligatoire (n° 1293).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 390 (Shamela 21604, page 389) ; témoins : al-Kharashī et al-ʿAdawī (91/446) ; al-Mawwāq (21611/706–707) ; ʿUlaysh (21614/441)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-53",
    kitab: "sal", bab: "01", fasl: "16", ordre: 53,
    titre: "Excuse pour la seule prière en groupe : un vent violent, la nuit",
    titre_ar: "كَرِيحٍ عَاصِفَةٍ بِلَيْلٍ",
    objectif: "Savoir quand le vent, le froid ou la chaleur dispensent d'aller à la mosquée.",
    matn: "كَرِيحٍ عَاصِفَةٍ بِلَيْلٍ",
    regle_pratique: "La nuit, un vent violent vous permet de prier chez vous au lieu de rejoindre le groupe ; de jour, il ne suffit pas, et ni le froid ni la chaleur ordinaires ne sont des excuses.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Le passage ne précise pas d'effet."
    },
    explication: "Cette excuse ne concerne pas la prière du vendredi, pour une raison simple : « إذْ لَا تَكُونُ لَيْلًا », elle n'a jamais lieu la nuit (al-Kharashī). C'est la peine de marcher dans le noir et le vent qui compte. Une nuit de froid et de vent, Ibn ʿUmar fit dire après l'appel : priez là où vous êtes ; il rappela que le Prophète ﷺ le faisait annoncer les nuits froides et pluvieuses. Al-Ḥaṭṭāb, d'après Sanad, précise pour la chaleur : les Compagnons priaient le vendredi sous le soleil du Hedjaz, et les gens vaquent à leurs affaires par tous les temps. Seule une chaleur ou un froid extrêmes, qui assèchent l'eau des outres, excusent ceux qui vivent hors des villes.",
    aqwal: [
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "La chaleur et le soleil ne sont pas une excuse, ni le froid, sauf un vent brûlant exceptionnel, pour qui est hors de la ville.", statut: "non_precise" },
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "Ibn ʿUmar a étendu au vent ce qui était dit de la pluie, car la peine est la même.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : excuse la nuit, « لِشِدَّةِ الْمَشَقَّةِ بِخِلَافِهَا نَهَارًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dasūqī, d'après al-ʿAdawī : une foule très dense, qui fait du mal, est aussi une excuse ; une foule ordinaire, non."
    ],
    divergences: [
      "Concordance — al-Ḥaṭṭāb et al-Dasūqī réservent l'excuse de la chaleur et du froid aux cas extrêmes, hors des villes."
    ],
    exemple: "Un soir de tempête, les branches tombent dans la rue. Nour et son père prient le ʿichâ' en groupe à la maison. Le lendemain à midi, il vente encore, mais on y voit clair : le père va prier le ẓuhr à la mosquée.",
    erreurs_frequentes: [
      "Invoquer le vent pour manquer la prière du vendredi.",
      "Se dispenser de la mosquée pour une chaleur ou un froid de saison."
    ],
    termes: [
      { ar: "رِيحٌ عَاصِفَةٌ", translit: "rîhoun ʿâsifa", def: "Vent violent." }
    ],
    quiz: [
      { q: "Mise en situation : une tempête souffle à l'heure du ʿichâ'. Le père de Nour peut-il prier chez lui ?", choix: ["Oui", "Non", "Oui, mais seul", "Oui, s'il refait la prière le lendemain"], bonne: 0, explication: "« كَرِيحٍ عَاصِفَةٍ بِلَيْلٍ »." },
      { q: "Le même vent souffle à midi. Est-ce une excuse ?", choix: ["Oui", "Oui, le vendredi seulement", "Non", "Oui, pour les hommes"], bonne: 2, explication: "« بِخِلَافِهَا نَهَارًا »." },
      { q: "Pourquoi cette excuse ne concerne-t-elle pas la prière du vendredi ?", choix: ["Elle se fait à l'intérieur", "Elle est plus courte", "Elle n'a pas d'appel", "Elle n'a jamais lieu la nuit"], bonne: 3, explication: "« إذْ لَا تَكُونُ لَيْلًا »." },
      { q: "Une chaleur d'été habituelle dispense-t-elle de la prière du vendredi ?", choix: ["Non", "Oui", "Oui, dans les villes", "Oui, au-delà de midi"], bonne: 0, explication: "« أَمَّا الْحَرُّ وَالشَّمْسُ فَلَيْسَ بِعُذْرٍ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "184-185" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 390–391 (Shamela 21604, pages 389–390) ; témoins : al-Kharashī et al-ʿAdawī (91/446) ; al-Mawwāq (21611/707–708) ; ʿUlaysh (21614/441–442)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-53b",
    kitab: "sal", bab: "01", fasl: "16", ordre: 53,
    titre: "N'est pas une excuse : être nouvellement marié",
    titre_ar: "لَا عِرْسٍ",
    objectif: "Savoir si les jours qui suivent le mariage dispensent de la mosquée.",
    matn: "لَا عِرْسٍ",
    regle_pratique: "Le jeune marié va à la prière du vendredi comme les autres : rester auprès de son épouse n'est pas une excuse.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le passage ne précise pas d'effet."
    },
    explication: "Certains disent : l'épouse a droit à la présence de son mari les premiers jours, sept si elle n'avait jamais été mariée, trois sinon ; il peut donc manquer la mosquée. Khalīl l'écarte exprès. Elle n'a pas sur lui un droit tel que « يُبِيحُ لَهُ ذَلِكَ التَّخَلُّفَ », qu'il lui permette de s'absenter (al-Dardīr). Aller prier ne lui coûte rien, et ne fait aucun tort à son épouse (al-Kharashī).",
    aqwal: [
      { auteur: "Mālik, transmis par Ibn al-Qāsim ; approuvé par Ibn Rushd (par al-Mawwāq)", avis: "Le marié ne manque ni la prière du vendredi ni la prière en groupe ; c'est l'avis répandu (ʿUlaysh).", statut: "mashhur" },
      { auteur: "Avis rapporté sans attribution (al-Dasūqī)", avis: "Il peut s'absenter, car son épouse a droit à sept ou trois jours.", statut: "qawl" }
    ],
    muatamad: "Confirmé : ce n'est pas une excuse, « إذْ لَا حَقَّ لَهَا فِي إقَامَةِ زَوْجِهَا عِنْدَهَا » au point de le dispenser (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Mawwāq : Mālik n'aime pas que le marié délaisse toutes les prières en groupe, mais on lui passe d'en manquer quelques-unes pour tenir compagnie à son épouse ; jamais celle du vendredi, qui est obligatoire."
    ],
    divergences: [
      "Point à comparer — la prière en groupe des autres jours. Al-Dardīr : pas d'excuse, comme pour le vendredi. Mālik, par al-Mawwāq : une certaine souplesse."
    ],
    exemple: "Marié le jeudi, Younes prend le lendemain un petit déjeuner tardif avec sa femme, puis fait son lavage et part pour la prière du vendredi. Il rentre aussitôt après.",
    erreurs_frequentes: [
      "Croire que la semaine de noces dispense de la prière du vendredi.",
      "Reprocher à son mari d'aller prier, comme s'il négligeait son épouse."
    ],
    termes: [
      { ar: "عِرْس", translit: "ʿirs", def: "Épouse ; ici, la nouvelle épouse." }
    ],
    quiz: [
      { q: "Mise en situation : Younes s'est marié la veille. Va-t-il à la prière du vendredi ?", choix: ["Non, pendant sept jours", "Non, pendant trois jours", "Non, si son épouse le souhaite", "Oui"], bonne: 3, explication: "« لَا يَتَخَلَّفُ الْعَرُوسُ عَنْ الْجُمُعَةِ »." },
      { q: "Sur quoi s'appuyait l'avis contraire ?", choix: ["La fatigue des noces", "Le nombre des invités", "Le droit de l'épouse à sept ou trois jours", "Un verset"], bonne: 2, explication: "« سَبْعًا إنْ كَانَتْ بِكْرًا أَوْ ثَلَاثًا إنْ كَانَتْ ثَيِّبًا »." },
      { q: "Que dit al-Kharashī de sa venue ?", choix: ["Elle est interdite", "Elle n'est pas pénible et ne nuit pas à l'épouse", "Elle est réservée au dernier jour", "Elle demande l'accord de l'épouse"], bonne: 1, explication: "« إذْ لَا مَشَقَّةَ فِي حُضُورِهِ وَلَا مَضَرَّةَ عَلَيْهَا »." },
      { q: "Pour quelles prières Mālik montre-t-il quelque souplesse ?", choix: ["Celle du vendredi", "Toutes", "Aucune", "Certaines prières en groupe, hors celle du vendredi"], bonne: 3, explication: "« وَخُفِّفَ لَهُ تَرْكُ بَعْضِهَا »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "391" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas dans les pages lues.",
      "Qualification : « wajib » vise la venue à la prière du vendredi.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 391 (Shamela 21604, page 390) ; témoins : al-Kharashī et al-ʿAdawī (91/446) ; al-Mawwāq (21611/708) ; ʿUlaysh (21614/442)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-54",
    kitab: "sal", bab: "01", fasl: "16", ordre: 54,
    titre: "Ni la cécité",
    titre_ar: "أَوْ عَمًى",
    objectif: "Savoir quand un aveugle est tenu à la prière du vendredi.",
    matn: "أَوْ عَمًى",
    regle_pratique: "L'aveugle qui sait aller seul à la mosquée, ou que quelqu'un peut y conduire, même contre un salaire raisonnable, est tenu à la prière du vendredi ; s'il n'a personne et ne trouve pas son chemin, il en est dispensé selon l'avis retenu.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le passage ne précise pas d'effet."
    },
    explication: "La cécité, à elle seule, n'est pas une excuse. Ce qui compte est de pouvoir arriver. Al-Dardīr pose l'exception : « إلَّا أَنْ لَا يَجِدَ قَائِدًا » et qu'il ne se repère pas seul. Celui qui peut payer un accompagnateur au prix courant, sans se ruiner, le fait. Al-Ḥaṭṭāb est plus strict : il suit Sanad, pour qui l'aveugle y est tenu même sans guide. Ce jour-là, dit Sanad, les rues sont pleines de gens qui le mèneront ; il peut venir tôt et rester assis après la prière. Et le Prophète ﷺ dit à un aveugle sans guide, qui entendait l'appel : « réponds-y ».",
    aqwal: [
      { auteur: "Ibn Ḥabīb (Sanad, par al-Ḥaṭṭāb)", avis: "L'aveugle n'y est tenu que s'il a quelqu'un pour le conduire.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Celui qui n'a pas de guide et ne peut arriver seul peut s'absenter.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "La prière du vendredi ne tombe pas, même sans guide.", statut: "qawl" }
    ],
    muatamad: "Confirmé : pas une excuse, sauf pour celui qui n'a pas de guide « وَلَمْ يَهْتَدِ لِلطَّرِيقِ بِنَفْسِهِ » (al-Dardīr).",
    tarjih_hattab: "Il lit Khalīl au sens strict : la cécité n'excuse pas, même sans guide, « وَهُوَ كَذَلِكَ عَلَى مَا قَالَهُ سَنَدٌ ».",
    tanbihat: [
      "Al-ʿAdawī : compte comme ayant un guide celui qui sait que, s'il sort dans la rue, on le mènera à la mosquée."
    ],
    divergences: [
      "Divergence — l'aveugle sans guide, qui ne se repère pas. Al-Ḥaṭṭāb, avec Sanad : il y est tenu. Al-Dardīr, al-Kharashī et ʿUlaysh, comme Ibn Ḥabīb et al-Lakhmī : il en est dispensé."
    ],
    exemple: "Mounir est aveugle et connaît par cœur le trajet jusqu'à sa mosquée : il va à la prière du vendredi. En déménageant, il se retrouve dans un quartier inconnu, sans personne pour l'aider. En attendant d'apprendre le chemin ou de trouver un accompagnateur, il prie le ẓuhr chez lui.",
    erreurs_frequentes: [
      "Penser qu'un aveugle n'est jamais tenu à la prière du vendredi.",
      "Laisser un voisin aveugle sans lui proposer de l'accompagner."
    ],
    termes: [
      { ar: "أَعْمَى", translit: "aʿmâ", def: "Aveugle." }
    ],
    quiz: [
      { q: "Mise en situation : Mounir, aveugle, va chaque jour seul à sa mosquée. Est-il tenu à la prière du vendredi ?", choix: ["Non", "Oui", "Non, sauf s'il a un guide", "Oui, une fois sur deux"], bonne: 1, explication: "« مِمَّنْ يَهْتَدِي لِلْجَامِعِ بِلَا قَائِدٍ »." },
      { q: "Il n'a ni guide ni moyen de trouver le chemin. Que dit al-Dardīr ?", choix: ["Il y est tenu", "Il paie une compensation", "Il est dispensé", "Il prie devant sa porte"], bonne: 2, explication: "« إلَّا أَنْ لَا يَجِدَ قَائِدًا »." },
      { q: "Et al-Ḥaṭṭāb, dans ce même cas ?", choix: ["Il est dispensé", "Il y est tenu, comme le dit Sanad", "Il choisit", "Il n'en parle pas"], bonne: 1, explication: "« وَالظَّاهِرُ عِنْدِي أَنَّهَا لَا تَسْقُطُ عَنْهُ » (Sanad)." },
      { q: "Un accompagnateur propose son aide pour un prix raisonnable. Que doit faire l'aveugle ?", choix: ["L'engager et venir", "Refuser, car rien ne l'y oblige", "Attendre une aide gratuite", "Prier chez lui"], bonne: 0, explication: "« قَائِدًا بِأُجْرَةٍ وَجَبَتْ عَلَيْهِ الْجُمُعَةُ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "185" },
    alertes: [
      "Corrigé : al-Dasūqī porte, pour l'aveugle sans guide, « وَإِلَّا فَلَا يُبَاحُ لَهُ التَّخَلُّفُ », le contraire d'al-Dardīr, qu'il commente ; al-Kharashī (91/446) et ʿUlaysh (21614/442) : « وَإِلَّا فَيُبَاحُ » (n° 1294).",
      "Mawāhib (569/735) : l'aveugle reste assis après la prière « حَتَّى تَنْقَضِيَ الصَّلَاةُ », ce qui n'a pas de sens ; un mot semble altéré ; non utilisé (n° 1295, non résolu, non bloquant).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 391 (Shamela 21604, page 390) ; témoins : al-Kharashī et al-ʿAdawī (91/446) ; al-Mawwāq (21611/704, 708) ; ʿUlaysh (21614/442)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-54b",
    kitab: "sal", bab: "01", fasl: "16", ordre: 54,
    titre: "Ni avoir assisté à la prière de la fête, même avec la permission de l'imam",
    titre_ar: "أَوْ شُهُودِ عِيدٍ وَإِنْ أَذِنَ الْإِمَامُ",
    objectif: "Savoir ce que l'on doit quand l'Aïd tombe un vendredi.",
    matn: "أَوْ شُهُودِ عِيدٍ وَإِنْ أَذِنَ الْإِمَامُ",
    regle_pratique: "Quand l'Aïd tombe un vendredi, celui qui a fait la prière de l'Aïd doit encore faire celle du vendredi s'il y est tenu, même si le gouvernant l'en dispense.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La permission du gouvernant ne sert à rien à ceux qui s'absentent, « لَا يَنْفَعُهُمْ » (al-Dasūqī)."
    },
    explication: "Deux prières se rencontrent le même jour. L'une ne remplace pas l'autre. Le gouvernant peut-il en dispenser les gens ? Non : « إذْ لَا حَقَّ لِلْإِمَامِ فِي ذَلِكَ » (al-Dardīr) ; cette obligation est un droit d'Allah seul, dit ʿUlaysh. La règle vaut pour celui qui habite la localité comme pour celui qui vient des environs, à un farsakh à peu près. Khalīl répond ici à des savants de l'école qui faisaient une exception pour ces derniers : venus dès le matin pour l'Aïd, ils auraient à faire deux fois le trajet un jour de fête.",
    aqwal: [
      { auteur: "Avis répandu (Ibn Bashīr, par al-Mawwāq ; al-Kharashī)", avis: "L'imam ne donne pas cette permission, et elle ne sert à rien s'il la donne.", statut: "mashhur" },
      { auteur: "Muṭarrif, Ibn Wahb et Ibn al-Mājishūn (par al-Dasūqī)", avis: "Sa permission est une excuse pour les habitants des villages voisins, non pour ceux de la localité.", statut: "qawl" }
    ],
    muatamad: "Confirmé : ce n'est pas une excuse, « وَإِنْ أَذِنَ لَهُ الْإِمَامُ فِي التَّخَلُّفِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dasūqī : de même, un autre jour de la semaine, avoir fait la prière de l'Aïd ne dispense pas du ẓuhr en groupe."
    ],
    divergences: [
      "Point à comparer — les habitants des villages voisins. ʿUlaysh et al-ʿAdawī donnent la raison de l'avis contraire : la peine de revenir, un jour où l'on est pris par la fête."
    ],
    exemple: "Cette année, l'Aïd est un vendredi. Salima et son mari vont à la prière de l'Aïd le matin. À midi, le mari quitte la table familiale pour la prière du vendredi, puis revient à la fête.",
    erreurs_frequentes: [
      "Croire que la prière de l'Aïd remplace celle du vendredi dans l'école malikite.",
      "S'appuyer sur l'annonce d'un responsable qui en dispense tout le monde."
    ],
    termes: [
      { ar: "صَلَاةُ الْعِيدِ", translit: "salâtou l-ʿîd", def: "La prière de chacune des deux fêtes de l'année (rupture du jeûne et sacrifice)." }
    ],
    quiz: [
      { q: "Mise en situation : l'Aïd tombe un vendredi. Le mari de Salima a fait la prière de l'Aïd le matin. Que doit-il encore ?", choix: ["Rien", "La prière du vendredi", "Le ẓuhr chez lui, au choix", "Deux rakʿa de plus"], bonne: 1, explication: "« فَلَا يُبَاحُ لِمَنْ شَهِدَ الْعِيدَ »." },
      { q: "Le gouvernant annonce que l'on peut s'en dispenser. Que vaut cette permission, selon l'avis répandu ?", choix: ["Elle vaut pour tous", "Elle vaut pour les malades seuls", "Elle vaut jusqu'au soir", "Rien"], bonne: 3, explication: "« وَلَا يُنْتَفَعُ بِإِذْنِهِ إنْ أَذِنَ »." },
      { q: "Pour qui certains savants de l'école admettaient-ils cette permission ?", choix: ["Les habitants des villages voisins", "Les habitants de la localité", "Les commerçants", "Les imams"], bonne: 0, explication: "« لِأَهْلِ الْقُرَى الَّتِي حَوْلَ قَرْيَةِ الْجُمُعَةِ »." },
      { q: "Pourquoi le gouvernant ne peut-il pas en dispenser ?", choix: ["Il n'a pas assisté à la prière", "Cette obligation ne lui appartient pas", "Il est trop occupé", "Il ne connaît pas les gens"], bonne: 1, explication: "« إذْ لَيْسَ حَقًّا لَهُ »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "391" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas dans les pages lues.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 391 (Shamela 21604, page 390) ; témoins : al-Kharashī et al-ʿAdawī (91/446–447) ; al-Mawwāq (21611/708) ; ʿUlaysh (21614/442)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-syn",
    type: "synthese",
    kitab: "sal", bab: "01", fasl: "16",
    titre: "La prière du vendredi",
    quiz: [
      { q: "Combien d'hommes habitant le lieu faut-il au moins, en plus de l'imam ?", choix: ["Douze", "Trois", "Quarante", "Aucun nombre n'est exigé à la prière"], bonne: 0, explication: "Voir la fiche 08b." },
      { q: "Que faut-il avant la prière du vendredi pour qu'elle soit valable ?", choix: ["Un seul sermon", "Un long silence", "Deux sermons", "Quatre rakʿa"], bonne: 2, explication: "Voir la fiche 11b." },
      { q: "Mise en situation : une femme a fait la prière du vendredi avec l'imam. Doit-elle encore le ẓuhr ?", choix: ["Oui", "Non", "Oui, si elle est en voyage", "Oui, deux rakʿa"], bonne: 1, explication: "Voir la fiche 16." },
      { q: "À quel moment se fait le lavage du vendredi pour compter comme sunna ?", choix: ["De jour, juste avant de partir", "La veille au soir", "Avant l'aube", "Après la prière"], bonne: 0, explication: "Voir la fiche 32." },
      { q: "Mise en situation : votre voisin parle pendant le sermon. Que faites-vous ?", choix: ["Vous lui dites de se taire", "Vous lui faites signe", "Vous vous taisez", "Vous lui lancez un caillou"], bonne: 2, explication: "Voir les fiches 42d et 43." },
      { q: "On entre alors que l'imam est déjà en chaire. Que fait-on ?", choix: ["On prie deux rakʿa", "On enjambe les rangs jusqu'à une place vide", "On salue à la ronde", "On s'assoit sans prier et sans enjamber personne"], bonne: 3, explication: "Voir les fiches 33, 42c et 44." },
      { q: "Quand cesse-t-on de vendre et d'acheter ?", choix: ["Au lever du soleil", "À la fin du sermon", "Au second appel, l'imam étant en chaire", "Au premier appel, où que l'on habite"], bonne: 2, explication: "Voir les fiches 46 et 47." },
      { q: "Laquelle de ces situations est une excuse pour manquer la prière du vendredi ?", choix: ["Un mariage célébré la veille", "Un parent proche qui se meurt", "Une petite pluie", "La prière de l'Aïd faite le matin"], bonne: 1, explication: "Voir les fiches 49b, 50, 53b et 54b." },
    ]
  }
  /* FIN-UNITE-210 */
]);
