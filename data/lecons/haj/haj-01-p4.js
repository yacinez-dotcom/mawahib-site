/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 4 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p3.js — haj-01-04 (entrer en état de pèlerinage : quand, et où).
   v1.0 : unité 364 — haj-01-04-01 à -06b (Mawāhib, t. 3, p. 7–26 ; al-Dardīr / al-Dasūqī, t. 2, p. 21–22)
          (2026-12-31) ; n° 2155 à 2167 ; témoins : al-Kharashī et al-ʿAdawī (91/653–655), al-Mawwāq (21611/1122–1126),
          ʿUlaysh (21614/744–746), at-Tawḍīḥ (14442/1016–1018, 1025). */
App.data.ajouterFiches([
  /* Unité 364 — haj-01-04-01 à -06b : l'intention, les mois du pèlerinage, Râbigh, les jours de la ʿoumra */
  {
    id: "haj-01-04-01",
    kitab: "haj", bab: "01", fasl: "04", ordre: 1,
    titre: "Entrer en état de pèlerinage : le premier pilier du pèlerinage et de la ʿoumra",
    titre_ar: "وَرُكْنُهُمَا الْإِحْرَامُ",
    objectif: "Savoir par quoi commencent le pèlerinage et la ʿoumra.",
    matn: "وَرُكْنُهُمَا الْإِحْرَامُ",
    regle_pratique: "Le pèlerinage et la ʿoumra commencent par une intention : « J'y entre. » C'est ce que l'on appelle entrer en état de pèlerinage. Sans elle, rien ne compte, et aucune bête sacrifiée ne peut la remplacer.",
    qualification: {
      hukm: "fard",
      nature: "rukn",
      effet_si_omis: "Pas d'intention, pas de pèlerinage. Il n'y a rien à réparer ni à rattraper : on n'a pas commencé."
    },
    explication: "Un pilier, c'est ce qui tient la maison debout. La ʿoumra en a trois : entrer en état de pèlerinage, faire les sept tours de la Kaʿba, faire les sept trajets entre Ṣafā et Marwa. Le pèlerinage en a un de plus : se tenir à ʿArafa. Tout part donc d'une intention. Elle ouvre une porte, et derrière cette porte la vie change : plus de parfum, plus de chasse, plus de rapports conjugaux. Et la formule que l'on répète, « labbayka » ? Et les vêtements cousus que l'homme retire ? Ils sont obligatoires, eux aussi. Mais si l'on y manque, une bête sacrifiée répare. L'intention, rien ne la répare.",
    aqwal: [
      { auteur: "Plusieurs savants (par al-Ḥaṭṭāb)", avis: "Tous sont d'accord : entrer en état de pèlerinage est un pilier.", statut: "non_precise" },
      { auteur: "al-Dardīr", avis: "Ce pilier, c'est l'intention seule.", statut: "rajih" },
      { auteur: "Khalīl (par al-Ḥaṭṭāb)", avis: "C'est l'intention, avec une parole ou un geste, comme se mettre en route.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "Il faut aussi dire la formule « labbayka », comme on dit le takbīr pour entrer en prière.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est un pilier, et « وَالرَّاجِحُ النِّيَّةُ فَقَطْ », l'avis le plus fort est qu'il s'agit de l'intention seule (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb distingue deux sens du mot : le geste d'entrer, et l'état où l'on se trouve ensuite. Le pilier, c'est le geste d'entrer.",
    tanbihat: [
      "Les gestes du pèlerinage sont de trois sortes. Les piliers : rien ne les remplace. Les gestes obligatoires : si l'on y manque, on sacrifie une bête. Les gestes recommandés : si l'on y manque, on ne doit rien (al-Ḥaṭṭāb).",
      "Laisser exprès un geste obligatoire, en se disant « je paierai une bête », est un péché (Ibn al-Ḥājj, par al-Ḥaṭṭāb).",
      "Les savants discutent de quelques gestes : pilier, ou non ? Al-Ḥaṭṭāb conseille de les faire avec l'intention d'accomplir un pilier : la récompense est plus grande."
    ],
    divergences: [
      "Al-Ḥaṭṭāb garde la définition de Khalīl : l'intention, avec une parole ou un geste. Al-Dardīr et al-Dasūqī retiennent l'intention seule."
    ],
    exemple: "Dans le car, Théophane replie sa serviette blanche pour la troisième fois. « C'est bon, j'y suis ? » Son voisin sourit. « Tu es habillé, c'est tout. » « Et les paroles, là, que tout le monde répète ? » « Il faudra les dire. Mais commence par le cœur. » Théophane ferme les yeux. Le moteur ronfle, quelqu'un tousse. Quand il les rouvre, il n'a pas bougé d'un centimètre, et il est parti.",
    erreurs_frequentes: [
      "Croire que mettre les deux tissus blancs suffit pour être en état de pèlerinage.",
      "Croire qu'une bête sacrifiée remplace n'importe quel oubli."
    ],
    termes: [
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." },
      { ar: "رُكْن", translit: "roukn", def: "Pilier : partie constitutive d'un acte, à l'intérieur de celui-ci, au contraire de la condition." },
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." },
      { ar: "تَلْبِيَة", translit: "talbiya", def: "Formule « labbayka Llâhoumma labbayk » que le pèlerin répète ; même règle que l'adhān pour le salut." }
    ],
    quiz: [
      { q: "Quel pilier le pèlerinage a-t-il de plus que la ʿoumra ?", choix: ["Les sept tours", "L'intention d'y entrer", "Les sept trajets", "Se tenir à ʿArafa"], bonne: 3, explication: "« وَيَخْتَصُّ الْحَجُّ بِرَابِعٍ وَهُوَ الْوُقُوفُ بِعَرَفَةَ » (al-Dardīr)." },
      { q: "Quelqu'un n'a jamais eu l'intention d'entrer en état de pèlerinage. Peut-il se rattraper en sacrifiant une bête ?", choix: ["Non, rien ne remplace un pilier", "Oui, une seule bête", "Oui, deux bêtes", "Oui, s'il est riche"], bonne: 0, explication: "« وَلَا يُجْزِئُ بَدَلًا عَنْهُ دَمٌ وَلَا غَيْرُهُ » (al-Dasūqī)." },
      { q: "Mise en situation : Théophane a l'intention d'entrer en état de pèlerinage, sans avoir encore dit un mot. Où en est-il, selon l'avis le plus fort ?", choix: ["Il n'a pas commencé", "Il doit attendre La Mecque", "Il est en état de pèlerinage", "Il doit recommencer"], bonne: 2, explication: "« وَالرَّاجِحُ النِّيَّةُ فَقَطْ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "7–15" },
    alertes: [
      "Texte de Mawāhib (569/1116) : « وَرُكْنُهَا » ; lire « وَرُكْنُهُمَا », celui du pèlerinage et de la ʿoumra : al-Ḥaṭṭāb l'écrit ainsi lui-même à la page suivante (n° 2115).",
      "Texte de Mawāhib (569/1119) : « وَالثَّانِي: مُخْتَلَفٌ فِيهِمَا » ; lire « وَاثْنَانِ », « et deux », sinon le compte de neuf gestes ne tombe pas juste (al-Dasūqī : « فِي اثْنَيْنِ ») (n° 2155).",
      "Texte de ʿUlaysh (21614/744) : « وَجَزَمَ ابْنُ الْحَاجِبِ بِالتَّأْثِيمِ » ; lire « ابْنُ الْحَاجِّ », dont al-Ḥaṭṭāb (569/1120) cite le texte ; al-Dasūqī aussi (n° 2156). Un nom a été pris pour un autre.",
      "Texte de ʿUlaysh (21614/744) : « وَأَفْعَالُ الْخَيْرِ » (« les bonnes actions ») ; lire « وَأَفْعَالُ الْحَجِّ » (« les gestes du pèlerinage »), comme Mawāhib (569/1119) (n° 2157). Le sens change.",
      "Faut-il une parole ou un geste en plus de l'intention ? Cette fiche donne seulement l'avis retenu ; la question revient dans la partie suivante.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 21 (Shamela 21604, page 571) ; témoins : al-Kharashī et al-ʿAdawī (91/653) ; al-Mawwāq (21611/1122) ; ʿUlaysh (21614/744–745)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-04-02",
    kitab: "haj", bab: "01", fasl: "04", ordre: 2,
    titre: "Pour le pèlerinage, le moment commence avec le mois de chawwâl",
    titre_ar: "وَوَقْتُهُ لِلْحَجِّ شَوَّالٌ لِآخِرِ الْحِجَّةِ",
    objectif: "Savoir à partir de quand, et jusqu'à quand, on peut commencer son pèlerinage.",
    matn: "وَوَقْتُهُ لِلْحَجِّ شَوَّالٌ لِآخِرِ الْحِجَّةِ",
    regle_pratique: "Commence ton pèlerinage à partir du 1er chawwâl, le mois qui suit le ramadan. Tu peux le faire jusqu'à l'aube du jour du sacrifice, à condition d'être à ʿArafa avant cette aube. Pour en sortir, tu as jusqu'à la fin du mois de dhou l-hijja.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Commencer avant chawwâl est déconseillé, mais valable. Après l'aube du jour du sacrifice, c'est trop tard pour cette année."
    },
    explication: "Le Coran dit que le pèlerinage a des mois connus. Il y en a trois : chawwâl, dhou l-qaʿda, dhou l-hijja. Mais attention, la phrase de Khalīl peut tromper. Elle donne l'impression que l'on peut commencer n'importe quand pendant ces trois mois. Non. Il y a deux moments, et il ne faut pas les mélanger. Le premier sert à entrer : du 1er chawwâl à l'aube du jour du sacrifice. Le second sert à sortir : de cette aube à la fin du mois. Pourquoi cette aube ? Parce qu'après elle, ʿArafa est finie. Celui qui commence le lendemain commence, en réalité, le pèlerinage de l'année prochaine.",
    aqwal: [
      { auteur: "Mālik", avis: "Les mois du pèlerinage vont jusqu'à la fin de dhou l-hijja.", statut: "mashhur" },
      { auteur: "Mālik (transmis par Ibn Ḥabīb)", avis: "Ils s'arrêtent au dixième jour de dhou l-hijja.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par Ibn ʿArafa)", avis: "Ils comprennent aussi les jours où l'on lance les cailloux.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : on entre « مِنْ شَوَّالٍ لِطُلُوعِ فَجْرِ يَوْمِ النَّحْرِ », de chawwâl à l'aube du jour du sacrifice ; on peut sortir jusqu'à la fin du mois (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb juge la phrase de Khalīl imprécise : elle donne les mois du pèlerinage, et non le moment d'y entrer.",
    tanbihat: [
      "Pour celui qui vit à La Mecque, le mieux est de commencer dès le 1er dhou l-hijja (Mālik ; avis retenu selon al-Dardīr). Mālik a aussi dit : le huitième jour.",
      "Le désaccord sur la fin des mois peut avoir un effet : celui qui tarde à faire le grand tour de la Kaʿba doit-il une bête ? Selon l'avis le plus répandu, seulement s'il attend le mois suivant (at-Tawḍīḥ, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Dasūqī précise al-Dardīr : le moment d'entrer finit un peu avant l'aube, car il faut encore avoir le temps de se tenir à ʿArafa."
    ],
    exemple: "« Le 1er chawwâl ? Mais c'est le jour de la fête ! » Ombeline a encore du sucre au bout des doigts. Son frère hausse les épaules. « Et alors ? Le ramadan est fini, le pèlerinage peut commencer. » Elle regarde le calendrier, compte sur ses doigts collants. Un, deux, trois mois. « Je n'avais jamais vu ça comme ça. On sort par une porte, et il y en a une autre, juste en face. »",
    erreurs_frequentes: [
      "Croire que l'on peut commencer son pèlerinage n'importe quel jour de dhou l-hijja.",
      "Confondre la date où l'on commence et la date où l'on doit avoir fini."
    ],
    termes: [
      { ar: "أَشْهُرُ الْحَجِّ", translit: "achhourou l-hajj", def: "Les mois du pèlerinage : chawwâl, dhou l-qaʿda et dhou l-hijja." },
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." },
      { ar: "مِيقَات", translit: "mîqât", def: "Lieu, ou moment, fixé pour entrer en état de pèlerinage." },
      { ar: "شَوَّال", translit: "chawwâl", def: "Le mois qui suit le ramadan ; son premier jour est celui de la fête." },
      { ar: "ذُو الْحِجَّةِ", translit: "dhou l-hijja", def: "Le mois du pèlerinage, dernier mois du calendrier de la lune." }
    ],
    quiz: [
      { q: "Quel est le premier jour où l'on peut commencer son pèlerinage sans que ce soit déconseillé ?", choix: ["Le 1er ramadan", "Le 1er chawwâl", "Le 1er dhou l-hijja", "Le jour du sacrifice"], bonne: 1, explication: "« وَلَا خِلَافَ أَنَّ أَوَّلَ أَشْهُرِ الْحَجِّ شَوَّالٌ » (al-Ḥaṭṭāb)." },
      { q: "Jusqu'à quand peut-on encore entrer dans le pèlerinage de l'année ?", choix: ["Jusqu'à l'aube du jour du sacrifice, si l'on a le temps d'être à ʿArafa", "Jusqu'à la fin de dhou l-hijja", "Jusqu'à la fin de chawwâl", "Jusqu'au dernier jour des cailloux"], bonne: 0, explication: "« وَهُوَ مِنْ شَوَّالٍ لِطُلُوعِ فَجْرِ يَوْمِ النَّحْرِ » (al-Dardīr)." },
      { q: "Mise en situation : Ombeline habite à La Mecque et veut faire le pèlerinage. Quand vaut-il mieux qu'elle commence ?", choix: ["Le 1er chawwâl", "Le jour de ʿArafa", "Le lendemain du sacrifice", "Le 1er dhou l-hijja"], bonne: 3, explication: "« وَالْأَفْضَلُ لِأَهْلِ مَكَّةَ الْإِحْرَامُ مِنْ أَوَّلِ الْحَجَّةِ عَلَى الْمُعْتَمَدِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "15–18" },
    alertes: [
      "Texte de Mawāhib (569/1124) : « لِآخِرِ ذِي الْحَجَّةِ », comme al-Mawwāq ; lire « لِآخِرِ الْحِجَّةِ » (al-Dardīr, al-Kharashī, ʿUlaysh). Même sens (n° 2116).",
      "Texte de Mawāhib (569/1125) : « وَمُرَادُهُمْ أَنَّ بِالزَّوَالِ مِنْ التَّاسِعِ انْقَطَعَ وَقْتُ الْإِحْرَامِ », « ils veulent dire que l'on ne peut plus entrer après midi, le neuvième jour » ; il manque une négation, « وَلَيْسَ مُرَادُهُمْ » : la suite dit que celui qui devient musulman à ʿArafa, le soir, y entre encore (n° 2158). Le sens s'inverse.",
      "Une copie de Khalīl peut se lire comme si tout dhou l-hijja servait à commencer : al-Dardīr, al-Kharashī et al-Ḥaṭṭāb corrigent tous les trois cette lecture.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 21 (Shamela 21604, page 571) ; témoins : al-Kharashī et al-ʿAdawī (91/654) ; al-Mawwāq (21611/1123–1124) ; ʿUlaysh (21614/745) ; at-Tawḍīḥ (14442/1016)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-04-03",
    kitab: "haj", bab: "01", fasl: "04", ordre: 3,
    titre: "Commencer avant ce moment, ou avant le lieu prévu, est déconseillé",
    titre_ar: "وَكُرِهَ قَبْلَهُ كَمَكَانِهِ",
    objectif: "Savoir pourquoi il ne faut pas entrer trop tôt en état de pèlerinage.",
    matn: "وَكُرِهَ قَبْلَهُ كَمَكَانِهِ",
    regle_pratique: "N'entre pas en état de pèlerinage avant le mois de chawwâl, ni avant d'arriver au lieu prévu pour cela. Ce n'est pas interdit, mais c'est déconseillé.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Celui qui est entré trop tôt n'a rien perdu : c'est valable, et il doit aller jusqu'au bout."
    },
    explication: "On pourrait se dire : plus je commence tôt, plus c'est beau. Mālik répond non. Le Prophète, paix sur lui, est toujours entré en état de pèlerinage au lieu fixé, et il a dit : prenez de moi vos rites. En faire plus que lui, ce n'est pas mieux faire. Et puis il y a la vie. Des semaines sans parfum, sans rapports conjugaux, sans se couper un ongle… À la longue, on craque, et l'on fait un geste interdit. L'école préfère quelqu'un qui commence à l'heure et qui tient jusqu'au bout.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana)", avis: "C'est déconseillé, avant le mois comme avant le lieu. Mais celui qui l'a fait y est tenu.", statut: "mashhur" },
      { auteur: "Mālik (al-Mawwāziyya)", avis: "Pour le lieu : pas de mal à commencer dès chez soi, sauf si l'on habite tout près du lieu prévu.", statut: "non_precise" },
      { auteur: "Mālik (par al-Lakhmī)", avis: "Pour le lieu : c'est permis, dans tous les cas.", statut: "non_precise" },
      { auteur: "Abū Ḥanīfa, et ash-Shāfiʿī dans l'un de ses deux avis (par al-Ḥaṭṭāb)", avis: "Le mieux est de commencer dès son pays.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « كَمَا يُكْرَهُ الْإِحْرَامُ قَبْلَ مَكَانِهِ », déconseillé avant le moment comme avant le lieu (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb étend la règle : celui qui ajoute le pèlerinage à une ʿoumra avant chawwâl fait aussi une chose déconseillée, mais valable.",
    tanbihat: [
      "Réunir la ʿoumra et le pèlerinage avant chawwâl est déconseillé pour la même raison (al-Ḥaṭṭāb).",
      "D'habitude, promettre à Dieu une chose déconseillée n'engage à rien. Ici, si : celui qui a fait le vœu d'entrer plus tôt doit le faire (al-Ḥaṭṭāb).",
      "Commencer après l'aube du jour du sacrifice, c'est commencer très en avance le pèlerinage suivant : déconseillé aussi (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "Gontran veut frapper fort. « Moi, je commence dès maintenant. En plein ramadan. Trois mois en état de pèlerinage ! » Sa femme pose sa tasse. « Trois mois sans parfum, sans te couper les ongles. » « Oui. » « Et sans moi. » Il ouvre la bouche, la referme. « Le Prophète, paix sur lui, il a fait ça ? » demande-t-elle doucement. Gontran remet la valise en haut de l'armoire. Elle attendra le mois prochain. Lui aussi.",
    erreurs_frequentes: [
      "Croire que commencer très tôt donne forcément plus de récompense.",
      "Croire que c'est interdit, et que tout est à refaire."
    ],
    termes: [
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." },
      { ar: "مِيقَات", translit: "mîqât", def: "Lieu, ou moment, fixé pour entrer en état de pèlerinage." },
      { ar: "مَكْرُوه", translit: "makroûh", def: "Déconseillé : ce dont l'abandon est récompensé et dont l'accomplissement n'est pas puni." },
      { ar: "أَشْهُرُ الْحَجِّ", translit: "achhourou l-hajj", def: "Les mois du pèlerinage : chawwâl, dhou l-qaʿda et dhou l-hijja." }
    ],
    quiz: [
      { q: "Entrer en état de pèlerinage dès le ramadan, c'est :", choix: ["Recommandé", "Obligatoire", "Déconseillé", "Interdit"], bonne: 2, explication: "« وَكَرِهَ مَالِكٌ أَنْ يُحْرِمَ أَحَدٌ قَبْلَ أَنْ يَأْتِيَ مِيقَاتُهُ أَوْ يُحْرِمَ بِالْحَجِّ قَبْلَ أَشْهُرِ الْحَجِّ » (al-Moudawwana, par al-Ḥaṭṭāb)." },
      { q: "Quel argument l'école donne-t-elle à propos du lieu ?", choix: ["Les routes sont mauvaises", "Le Prophète n'est entré en état de pèlerinage qu'au lieu fixé", "Il fait trop chaud", "Les hôtels sont pleins"], bonne: 1, explication: "« لَمْ يُحْرِمْ إلَّا مِنْ الْمِيقَاتِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Gontran est entré en état de pèlerinage en ramadan. Que lui dit-on ?", choix: ["Tu dois tout refaire", "Tu dois deux bêtes", "Tu peux t'arrêter quand tu veux", "C'était déconseillé, mais tu y es : va jusqu'au bout"], bonne: 3, explication: "« فَإِنْ فَعَلَ فِي الْوَجْهَيْنِ جَمِيعًا لَزِمَهُ ذَلِكَ » (al-Moudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "18–21" },
    alertes: [
      "En avion ou par une agence, les lieux d'entrée se franchissent vite. Ces textes n'en parlent pas ici : les lieux eux-mêmes sont expliqués plus loin dans cette partie.",
      "La raison du risque de faire un geste interdit vient de Sanad, à propos de celui qui reste en état de pèlerinage jusqu'à l'année suivante (569/1128).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 21–22 (Shamela 21604, pages 571–572) ; témoins : al-Kharashī et al-ʿAdawī (91/654) ; al-Mawwāq (21611/1124) ; ʿUlaysh (21614/745) ; at-Tawḍīḥ (14442/1025)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-04-04",
    kitab: "haj", bab: "01", fasl: "04", ordre: 4,
    titre: "Et à Râbigh, un peu avant al-Jouḥfa ? Les savants hésitent",
    titre_ar: "وَفِي رَابِغٍ تَرَدُّدٌ",
    objectif: "Savoir si l'on peut entrer en état de pèlerinage à Râbigh.",
    matn: "وَفِي رَابِغٍ تَرَدُّدٌ",
    regle_pratique: "Tu peux entrer en état de pèlerinage à Râbigh, une ville au bord de la mer Rouge, juste avant al-Jouḥfa. Ce n'est pas déconseillé : on la compte avec al-Jouḥfa, qui est le lieu prévu.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Celui qui préfère attendre al-Jouḥfa fait très bien : c'est le lieu prévu."
    },
    explication: "Les pèlerins d'Égypte avaient une habitude : entrer en état de pèlerinage à Râbigh. Or leur lieu prévu est al-Jouḥfa, un tout petit peu plus loin. Alors, trop tôt ou pas ? Deux maîtres se répondent. Ibn al-Ḥājj gronde : vous commencez votre pèlerinage par une chose déconseillée ! Pas d'eau à al-Jouḥfa pour se laver ? Lavez-vous à Râbigh, et attendez. Az-Zawāwī répond plus calmement : Râbigh touche al-Jouḥfa, elle en fait partie, et tout le monde fait ainsi. Khalīl a entendu les deux, et n'a pas tranché. Al-Dardīr, lui, donne raison au second.",
    aqwal: [
      { auteur: "az-Zawāwī (transmis par al-Manoûfī)", avis: "Râbigh dépend d'al-Jouḥfa et la touche : ce n'est pas déconseillé.", statut: "rajih" },
      { auteur: "Ibn al-Ḥājj, l'auteur du Madkhal", avis: "Râbigh est avant al-Jouḥfa : c'est donc commencer trop tôt, et c'est déconseillé.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : ce n'est pas déconseillé, « وَهُوَ الْأَرْجَحُ », c'est l'avis le plus fort (al-Dardīr) ; al-ʿAdawī dit que c'est celui de l'école.",
    tarjih_hattab: null,
    tanbihat: [
      "Ibn Jamāʿa et as-Samhoûdī pensent aussi que l'on y commence un peu trop tôt (cités par al-Ḥaṭṭāb).",
      "Il n'est pas nécessaire d'entrer dans al-Jouḥfa : il suffit d'arriver à sa hauteur (Ibn al-Ḥājj, par al-Ḥaṭṭāb).",
      "Se laver avant d'entrer en état de pèlerinage est recommandé ; y entrer au lieu prévu compte davantage (Ibn al-Ḥājj, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Ḥaṭṭāb rapporte les deux avis sans choisir. Al-Dardīr et al-ʿAdawī choisissent celui d'az-Zawāwī."
    ],
    exemple: "Le car s'arrête à Râbigh. Des portes claquent, tout le monde descend avec sa serviette. Philibert reste assis. « C'est ici ? » « Un peu avant, en vrai », dit le chauffeur. « Avant ? Alors c'est trop tôt ! » Une vieille dame se retourne. « Mon petit, trois pas plus loin, c'est la même terre. » Il regarde la route, puis les douches, puis la route encore. Il finit par descendre. L'eau est froide. Il est content quand même.",
    erreurs_frequentes: [
      "Reprocher à quelqu'un d'être entré en état de pèlerinage à Râbigh.",
      "Croire que cette souplesse vaut pour n'importe quelle ville située avant le lieu prévu."
    ],
    termes: [
      { ar: "الْجُحْفَة", translit: "al-jouhfa", def: "Al-Jouḥfa : lieu d'entrée en état de pèlerinage pour ceux qui viennent, par exemple, d'Égypte ou de Syrie." },
      { ar: "مِيقَات", translit: "mîqât", def: "Lieu, ou moment, fixé pour entrer en état de pèlerinage." },
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." },
      { ar: "تَرَدُّد", translit: "taraddoud", def: "Hésitation, perplexité. Chez Khalīl : hésitation des savants tardifs, sur la transmission des anciens ou faute de texte des anciens." }
    ],
    quiz: [
      { q: "Selon l'avis le plus fort, entrer en état de pèlerinage à Râbigh, est-ce déconseillé ?", choix: ["Non", "Oui, toujours", "Oui, sauf le vendredi", "Oui, sauf pour les femmes"], bonne: 0, explication: "« لِأَنَّهُ مِنْ أَعْمَالِ الْجُحْفَةِ وَمُتَّصِلٌ بِهَا وَهُوَ الْأَرْجَحُ » (al-Dardīr)." },
      { q: "Pourquoi Ibn al-Ḥājj n'était-il pas d'accord ?", choix: ["Il n'y a pas d'eau à Râbigh", "Pour lui, Râbigh est avant al-Jouḥfa", "Râbigh est trop loin de la mer", "Il préférait Médine"], bonne: 1, explication: "« وَهُوَ قَبْلَ الْجُحْفَةِ » (Ibn al-Ḥājj, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Philibert se lave à Râbigh, mais préfère attendre al-Jouḥfa pour l'intention. Que lui dit-on ?", choix: ["Il a commis une faute", "Il doit une bête", "Il fait bien", "Il doit revenir à Râbigh"], bonne: 2, explication: "« وَلِإِمْكَانِ الْغُسْلِ بِرَابِغٍ وَتَأْخِيرُ الْإِحْرَامِ إلَى الْجُحْفَةِ » (Ibn al-Ḥājj, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "21–22" },
    alertes: [
      "Al-Mawwāq (21611/1124) et le Mukhtaṣar seul écrivent « رَابِع » (« quatrième ») ; lire « رَابِغٍ », le nom du lieu, que ʿUlaysh épelle (n° 2117). Le sens change.",
      "Texte d'al-Mawwāq (21611/1124) : « ذَهَبَ إلَى الْكَرَامَةِ » (« le miracle ») ; lire « الْكَرَاهَةِ » (« c'est déconseillé ») (n° 2159). Le sens change.",
      "Texte d'al-Mawwāq (21611/1124) : « وَذَهَبَ غَيْرُهُ إلَى أَنَّهُ يُكْرَهُ لِأَنَّهُ أَوَّلُ الْمِيقَاتِ » ; il manque une négation, « لَا يُكْرَهُ » : c'est l'avis opposé, et sa raison le montre (n° 2160). Le sens s'inverse.",
      "Texte d'at-Tawḍīḥ (14442/1025) : « وراءه قبل الجحفة » (« derrière lui ») ; lire « وَرَآهُ قَبْلَ الْجُحْفَةِ », « il l'a jugée avant al-Jouḥfa » (Mawāhib, 569/1130) (n° 2161). Le sens change.",
      "Al-Dasūqī (21604/572) nomme l'auteur du Madkhal « ʿAbd Allāh ibn al-Ḥājj » ; al-Ḥaṭṭāb, « Abū ʿAbd Allāh ibn al-Ḥājj ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 22 (Shamela 21604, page 572) ; témoins : al-Kharashī et al-ʿAdawī (91/654) ; al-Mawwāq (21611/1124) ; ʿUlaysh (21614/745) ; at-Tawḍīḥ (14442/1025)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-04-05",
    kitab: "haj", bab: "01", fasl: "04", ordre: 5,
    titre: "Mais celui qui commence trop tôt est bien entré en état de pèlerinage",
    titre_ar: "وَصَحَّ",
    objectif: "Savoir que faire quand on est entré trop tôt en état de pèlerinage.",
    matn: "وَصَحَّ",
    regle_pratique: "Tu es entré en état de pèlerinage trop tôt, avant le mois ou avant le lieu ? C'est valable. Tu n'as rien à refaire. Mais tu restes dans cet état, avec tout ce qu'il interdit, jusqu'à la fin de ton pèlerinage.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "On ne peut pas annuler ce que l'on a commencé trop tôt : on est tenu de le terminer."
    },
    explication: "Celui qui prie avant l'heure n'a pas prié. Alors pourquoi celui qui commence son pèlerinage avant l'heure l'a-t-il bien commencé ? Parce que la prière tient d'un seul bloc : si on la commence trop tôt, on la finit trop tôt. Le pèlerinage, lui, a un rendez-vous que personne ne peut avancer : ʿArafa. On peut partir en avance, on n'arrivera pas en avance. Reste que l'on est parti. On ne descend pas du train en marche en disant : tant pis, je recommencerai.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana)", avis: "Avant le mois : c'est valable, et il y est tenu.", statut: "mashhur" },
      { auteur: "Avis rapporté par al-Lakhmī, sans attribution", avis: "Avant le mois : ce n'est pas valable, et l'on en sort en faisant une ʿoumra. Al-Lakhmī penche pour lui (d'après Ibn ʿArafa).", statut: "non_precise" },
      { auteur: "al-Ḥaṭṭāb", avis: "Avant le lieu : c'est valable, et personne ne dit le contraire.", statut: "non_precise" },
      { auteur: "al-Abharī (par al-Ḥaṭṭāb)", avis: "Le pèlerinage ne ressemble pas à la prière : ʿArafa empêche de le finir avant son moment.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَصَحَّ », c'est valable, avant le moment comme avant le lieu, car ce moment sert à bien faire et n'est pas une condition (al-Dardīr) ; al-Dasūqī : valable, donc obligatoire à terminer.",
    tarjih_hattab: "Al-Ḥaṭṭāb rattache le mot « c'est valable » aux deux cas, trop tôt dans l'année et trop tôt sur la route, et non à Râbigh seulement, comme l'a compris Ibn al-Fourāt.",
    tanbihat: [
      "Celui qui commence au mois de mouharram reste en état de pèlerinage jusqu'à ce qu'il ait lancé ses cailloux et se soit rasé, presque un an plus tard (Muḥammad, dans an-Nawādir, par al-Ḥaṭṭāb).",
      "En état de pèlerinage, on peut continuer à travailler, acheter, vendre et voyager (Saḥnoūn et Ibn Rushd, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Qui a dit que ce n'était pas valable ? Al-Ḥaṭṭāb note qu'al-Lakhmī ne nomme personne, et qu'Ibn Farḥoūn est le seul, à sa connaissance, à citer Mālik. ʿUlaysh dit pourtant qu'al-Lakhmī le tient de Mālik."
    ],
    exemple: "Isaure raccroche, toute pâle. « J'ai dit mon intention hier soir. Chez moi. À trois mille kilomètres. » Son oncle continue d'éplucher sa pomme. « Et ? » « Et c'était trop tôt ! Tout est fichu ? » « Rien n'est fichu. Tu as mis le manteau avant d'ouvrir la porte, c'est tout. » Elle respire. « Alors je l'enlève, et je le remettrai là-bas ? » « Ah, non. » Il lui tend un quartier de pomme. « Ce manteau-là, on le garde jusqu'au bout. »",
    erreurs_frequentes: [
      "Se dire « ça ne compte pas », et remettre du parfum en attendant.",
      "Comparer avec la prière, et croire que tout est nul."
    ],
    termes: [
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." },
      { ar: "اِنْعِقَاد", translit: "inʿiqâd", def: "Le fait qu'un acte d'adoration ait commencé valablement ; l'ordre d'interrompre suppose que la prière a commencé." },
      { ar: "مِيقَات", translit: "mîqât", def: "Lieu, ou moment, fixé pour entrer en état de pèlerinage." },
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "On est entré en état de pèlerinage avant chawwâl. Est-ce valable ?", choix: ["Oui, selon l'avis le plus répandu", "Non, jamais", "Seulement si l'on est malade", "Seulement si l'on habite La Mecque"], bonne: 0, explication: "« أَيْ عَلَى الْمَشْهُورِ » (al-Dasūqī)." },
      { q: "Pourquoi est-ce différent de la prière ?", choix: ["Le pèlerinage est plus court", "On peut le faire deux fois", "La prière ne demande pas d'intention", "On ne peut pas finir le pèlerinage avant ʿArafa"], bonne: 3, explication: "« لِأَنَّهُ لَا يُؤَدِّي ذَلِكَ إلَى الْخُرُوجِ مِنْهُ قَبْلَ أَشْهُرِهِ » (al-Abharī, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Isaure est entrée en état de pèlerinage chez elle, trop tôt. Peut-elle remettre du parfum jusqu'au lieu prévu ?", choix: ["Oui, un peu", "Non, elle est déjà en état de pèlerinage", "Oui, mais la nuit seulement", "Oui, si elle paie une bête d'avance"], bonne: 1, explication: "« فَإِنْ فَعَلَ فِي الْوَجْهَيْنِ جَمِيعًا لَزِمَهُ ذَلِكَ » (al-Moudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "18–21" },
    alertes: [
      "Texte de ʿUlaysh (21614/745) : « وَقِيلَ مِيقَاتِهِ الْمَكَانِيِّ » (« et l'on a dit ») ; lire « وَقَبْلَ », « et avant le lieu » (n° 2162). Le sens change.",
      "Al-Ḥaṭṭāb signale lui-même une phrase d'al-Lakhmī qu'il n'a pas comprise, sur celui qui arrive tard après être entré trop tôt (569/1127) ; cette fiche ne l'utilise pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 22 (Shamela 21604, page 572) ; témoins : al-Kharashī et al-ʿAdawī (91/654) ; al-Mawwāq (21611/1124–1125) ; ʿUlaysh (21614/745–746) ; at-Tawḍīḥ (14442/1018)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-04-06",
    kitab: "haj", bab: "01", fasl: "04", ordre: 6,
    titre: "La ʿoumra peut se faire toute l'année",
    titre_ar: "وَلِلْعُمْرَةِ أَبَدًا",
    objectif: "Savoir à quels moments de l'année on peut faire une ʿoumra.",
    matn: "وَلِلْعُمْرَةِ أَبَدًا",
    regle_pratique: "Tu ne fais pas le pèlerinage cette année ? Alors fais ta ʿoumra quand tu veux : en ramadan, en hiver, et même le jour de ʿArafa ou le jour du sacrifice.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Aucun jour n'est obligatoire pour la ʿoumra."
    },
    explication: "Le pèlerinage a ses mois. La ʿoumra a toute l'année. L'école va au bout de cette idée : le jour où des foules se tiennent à ʿArafa, quelqu'un qui n'est pas pèlerin peut être en train de tourner autour de la Kaʿba pour sa ʿoumra. ʿOumar l'a même demandé à deux hommes arrivés trop tard. L'un avait perdu sa monture, l'autre s'était trompé de jour. C'était le jour du sacrifice, leur pèlerinage était manqué. Il leur a dit d'en sortir par une ʿoumra. Si l'on peut en faire une ce jour-là, on peut en faire une n'importe quand.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana)", avis: "La ʿoumra est permise tous les jours de l'année, sauf aux pèlerins.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (al-Moudawwana)", avis: "Même pendant les jours de Minā, que l'on termine sa ʿoumra pendant ces jours ou après.", statut: "non_precise" },
      { auteur: "Le cadi Abū Muḥammad (par Ibn al-Ḥājj)", avis: "Pas le jour du sacrifice.", statut: "non_precise" },
      { auteur: "Abū Ḥanīfa (par Sanad)", avis: "Elle est déconseillée le jour de ʿArafa, le jour du sacrifice et les trois jours suivants.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « أَيْ فِي أَيِّ وَقْتٍ مِنْ السَّنَةِ », à n'importe quel moment de l'année (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb écarte l'avis du cadi Abū Muḥammad : il contredit les textes clairs de l'école.",
    tanbihat: [
      "Le Prophète, paix sur lui, a dit qu'une ʿoumra en ramadan vaut un pèlerinage (cité par Ibn ʿAbd as-Salām, par al-Ḥaṭṭāb).",
      "On peut faire une ʿoumra avant d'avoir fait son premier pèlerinage : le Prophète, paix sur lui, l'a fait (an-Nawādir, par al-Ḥaṭṭāb).",
      "On rapporte d'après ʿĀ'icha que cinq jours sont exclus. Sanad répond que ce récit n'est pas établi ou que, s'il l'est, il parle des pèlerins."
    ],
    divergences: [],
    exemple: "Léopoldine travaille à la cantine. Ses congés tombent en janvier. « Pas en été, pas en ramadan. Janvier, il pleut, personne ne part. » « Personne ne part, donc il y aura de la place », dit sa collègue. « Mais c'est permis, en janvier ? » « La ʿoumra ? C'est permis un mardi, si tu veux. » Léopoldine rit, puis ne rit plus. Elle cherche déjà son passeport dans le tiroir du bas.",
    erreurs_frequentes: [
      "Croire que la ʿoumra ne se fait qu'en ramadan.",
      "Croire qu'il faut d'abord avoir fait le grand pèlerinage."
    ],
    termes: [
      { ar: "عُمْرَة", translit: "ʿoumra", def: "Visite de la Kaʿba : les sept tours et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage, sans se tenir à ʿArafa." },
      { ar: "يَوْمُ عَرَفَة", translit: "yawmou ʿarafa", def: "Le jour où les pèlerins se tiennent à ʿArafa." },
      { ar: "أَيَّامُ التَّشْرِيقِ", translit: "ayyâmou t-tachrîq", def: "Les jours qui suivent le jour du sacrifice ; le dernier est le quatrième jour de la fête." },
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." }
    ],
    quiz: [
      { q: "Quelqu'un qui n'est pas pèlerin veut faire une ʿoumra le jour de ʿArafa. Peut-il ?", choix: ["Non, c'est interdit", "Seulement le soir", "Oui", "Seulement s'il jeûne"], bonne: 2, explication: "« وَلَوْ فِي يَوْمِ عَرَفَةَ أَوْ يَوْمِ النَّحْرِ » (Ibn ʿAbd as-Salām, par al-Ḥaṭṭāb)." },
      { q: "Une ʿoumra en ramadan, qu'en a dit le Prophète, paix sur lui ?", choix: ["Elle ne compte pas", "Elle remplace le jeûne", "Elle est déconseillée", "Elle vaut un pèlerinage"], bonne: 3, explication: "« عُمْرَةٌ فِي رَمَضَانَ تَعْدِلُ حَجَّةً » (hadith cité par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Léopoldine n'a jamais fait le pèlerinage. Peut-elle faire une ʿoumra en janvier ?", choix: ["Oui", "Non, le pèlerinage d'abord", "Non, pas en hiver", "Oui, si elle sacrifie une bête"], bonne: 0, explication: "« وَلَا بَأْسَ أَنْ يَعْتَمِرَ الصَّرُورَةُ قَبْلَ أَنْ يَحُجَّ » (an-Nawādir, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "22–25" },
    alertes: [
      "Texte de Mawāhib (569/1131) : « لِأَنَّ هَؤُلَاءِ لَا يُحِلُّونَ بَعْدَ ذَلِكَ » ; lire « يُحِلُّونَ بَعْدَ ذَلِكَ », sans négation : c'est ainsi qu'Ibn Rushd reprend la phrase quelques lignes plus bas (n° 2163). Le sens s'inverse.",
      "Texte de Mawāhib (569/1131) : « فَلَا حَجَّةَ عَلَيْهِ يَعْتَمِرُ مَتَى شَاءَ » (« pas de pèlerinage pour lui ») ; lire sans doute « فَلَا حَجْرَ عَلَيْهِ », « rien ne l'en empêche », d'après la suite de la phrase (n° 2164). Le sens change.",
      "Texte de Mawāhib (569/1132) : « أَمَّا غَيْرُ ابْنِ الْحَاجِّ » (« un autre qu'Ibn al-Ḥājj ») ; lire « غَيْرُ الْحَاجِّ », « celui qui n'est pas pèlerin » (n° 2165). Le sens change.",
      "Une ʿoumra vaut un pèlerinage pour la récompense. Elle ne remplace pas le pèlerinage obligatoire, qui a un pilier de plus : se tenir à ʿArafa (fiche 01).",
      "« Quand tu veux » parle du moment, pas du nombre. Faire plusieurs ʿoumra dans la même année est déconseillé, selon l'avis le plus répandu ; Moutarrif le permet (at-Tawḍīḥ, 14442/1018). Les passages de cette fiche n'en parlent pas.",
      "Aujourd'hui, les autorités du pays peuvent fermer l'accès à certaines dates. Ces textes n'en parlent pas : renseigne-toi avant de réserver.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 22 (Shamela 21604, page 572) ; témoins : al-Kharashī et al-ʿAdawī (91/654) ; al-Mawwāq (21611/1125) ; ʿUlaysh (21614/746) ; at-Tawḍīḥ (14442/1017–1018)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-04-06b",
    kitab: "haj", bab: "01", fasl: "04", ordre: 6,
    titre: "Sauf pour celui qui fait son pèlerinage : il attend d'avoir tout fini",
    titre_ar: "إلَّا لِمُحْرِمٍ بِحَجٍّ فَلِتَحَلُّلِهِ وَكُرِهَ بَعْدَهُمَا وَقَبْلَ غُرُوبِ الرَّابِعِ",
    objectif: "Savoir quand un pèlerin peut faire une ʿoumra après son pèlerinage.",
    matn: "إلَّا لِمُحْرِمٍ بِحَجٍّ فَلِتَحَلُّلِهِ وَكُرِهَ بَعْدَهُمَا وَقَبْلَ غُرُوبِ الرَّابِعِ",
    regle_pratique: "Tu fais le pèlerinage et tu veux ajouter une ʿoumra ? Attends le coucher du soleil du quatrième jour de la fête. Avant, elle n'est pas valable, ou elle est déconseillée.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Commencée avant d'avoir fini le pèlerinage, cette ʿoumra ne compte pas, et l'on n'a rien à rattraper. Commencée après, mais avant le coucher du soleil, elle est valable et déconseillée : on attend le coucher du soleil pour en faire les gestes."
    },
    explication: "Un pèlerin est déjà occupé : on ne pose pas une ʿoumra par-dessus un pèlerinage. Quand est-il libre ? Regarde le quatrième jour de la fête, le dernier où l'on lance les cailloux. Avant midi, il n'a pas fini : la ʿoumra ne compte pas. L'après-midi, s'il a lancé ses cailloux et fait le grand tour de la Kaʿba, il peut commencer, mais c'est déconseillé, et il ne fait aucun geste avant le coucher du soleil. Le soir, plus aucun souci. Et celui qui a quitté Minā un jour plus tôt ? Même horaire : il est rentré, mais ces heures appartiennent encore au pèlerinage.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana)", avis: "C'est déconseillé aux pèlerins jusqu'au coucher du soleil du dernier jour des cailloux.", statut: "non_precise" },
      { auteur: "Ibn Farḥoūn", avis: "Ici, « déconseillé » veut dire interdit.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (al-Moudawwana)", avis: "Commencée pendant les jours des cailloux, elle ne compte pas, sauf le dernier jour, après les cailloux et le grand tour.", statut: "non_precise" },
      { auteur: "Muḥammad ibn al-Mawwāz", avis: "Commencée ce dernier après-midi, elle compte. Mais les gestes faits avant le coucher du soleil sont nuls.", statut: "non_precise" },
      { auteur: "Ibn Rushd et al-Lakhmī", avis: "En toute logique, ces gestes devraient compter, puisque la ʿoumra a commencé.", statut: "non_precise" }
    ],
    muatamad: "Confirmé, en corrigeant la phrase de Khalīl : tant que le quatrième jour n'est pas passé, avec ses cailloux ou le temps de les lancer, « لَمْ يَنْعَقِدْ », la ʿoumra ne compte pas (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb dit que la phrase de Khalīl contredit les textes de l'école : il ne suffit pas d'avoir lancé les premiers cailloux et fait le grand tour. Il propose une autre phrase, qui ajoute les cailloux du quatrième jour.",
    tanbihat: [
      "En attendant le coucher du soleil, on reste hors du territoire sacré : y entrer pour la ʿoumra, c'est déjà commencer à la faire (un maître cité par ʿAbd al-Ḥaqq).",
      "Pas de ʿoumra non plus au milieu d'une autre ʿoumra : on finit d'abord la première (al-Ḥaṭṭāb).",
      "S'il ne reste qu'à se raser, la ʿoumra commencée est valable (ʿAbd al-Ḥaqq, par al-Ḥaṭṭāb). Une fiche de la partie suivante y revient."
    ],
    divergences: [
      "Khalīl, à la lettre : la ʿoumra est valable dès que l'on est sorti de l'état de pèlerinage, même le premier jour de la fête. Al-Ḥaṭṭāb, al-Dardīr, al-Dasūqī et al-Kharashī corrigent tous : pas avant les cailloux du quatrième jour."
    ],
    exemple: "« C'est fini, on est libres ! » Aubin a quitté Minā la veille. Il tient déjà son sac. « Une petite ʿoumra, et on rentre. » Anselme regarde sa montre : onze heures. « Aujourd'hui, c'est le quatrième jour. Elle ne comptera pas. » « Et à quinze heures ? » « Elle comptera, mais tu attendras le soleil pour bouger. » Aubin repose le sac. « Bon. Et ce soir ? » « Ce soir, je viens avec toi. »",
    erreurs_frequentes: [
      "Croire que l'on est libre dès que l'on quitte Minā.",
      "Faire les sept tours de cette ʿoumra avant le coucher du soleil."
    ],
    termes: [
      { ar: "عُمْرَة", translit: "ʿoumra", def: "Visite de la Kaʿba : les sept tours et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage, sans se tenir à ʿArafa." },
      { ar: "التَّحَلُّلُ مِنَ الْحَجِّ", translit: "at-tahalloulou mina l-hajj", def: "Sortie de l'état de pèlerinage : en deux étapes, ce qui était interdit redevient permis." },
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." },
      { ar: "طَوَافُ الْإِفَاضَةِ", translit: "tawâfou l-ifâda", def: "Le grand tour : les sept tours obligatoires de la Kaʿba, après ʿArafa." },
      { ar: "أَيَّامُ التَّشْرِيقِ", translit: "ayyâmou t-tachrîq", def: "Les jours qui suivent le jour du sacrifice ; le dernier est le quatrième jour de la fête." }
    ],
    quiz: [
      { q: "À partir de quand un pèlerin peut-il commencer une ʿoumra sans aucun souci ?", choix: ["Dès le jour du sacrifice", "Dès qu'il s'est rasé", "Après le coucher du soleil du quatrième jour", "Un mois plus tard"], bonne: 2, explication: "« فَإِذَا غَرَبَتْ الشَّمْسُ مِنْ آخِرِ أَيَّامِ التَّشْرِيقِ جَازَ الْإِحْرَامُ بِهَا » (ash-Shabībī, par al-Ḥaṭṭāb)." },
      { q: "Il a fini ses cailloux et le grand tour, et commence sa ʿoumra le quatrième jour, à seize heures. Que fait-il ?", choix: ["Il tourne tout de suite", "Il attend le coucher du soleil pour tourner", "Il recommence l'année suivante", "Il sacrifie une bête"], bonne: 1, explication: "« لَكِنْ لَا يَفْعَلُ مِنْهَا شَيْئًا حَتَّى تَغْرُبَ الشَّمْسُ » (al-Dardīr)." },
      { q: "Mise en situation : Aubin a quitté Minā un jour plus tôt et commence une ʿoumra le quatrième jour, à dix heures du matin. Qu'en dit-on ?", choix: ["Elle est valable et recommandée", "Elle est valable, avec une bête", "Elle remplace son pèlerinage", "Elle ne compte pas, et il n'a rien à rattraper"], bonne: 3, explication: "« لَمْ يَنْعَقِدْ إحْرَامُهُ، وَلَا قَضَاءَ عَلَيْهِ » (ash-Shabībī, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "22–26" },
    alertes: [
      "Texte de Mawāhib (569/1131) : « إلَّا الْمُحْرِمَ بِحَجٍّ فَلِتَحْلِيلِهِ » ; lire « إلَّا لِمُحْرِمٍ بِحَجٍّ فَلِتَحَلُّلِهِ » (al-Dardīr, ʿUlaysh) (n° 2118). Des copies ont le mot au duel, « ses deux sorties » : al-Ḥaṭṭāb et al-Kharashī le signalent, et la suite, « après elles deux », va dans ce sens.",
      "Texte de Mawāhib (569/1133) : « مَنْ اعْتَمَرَ قَبْلَ الزَّوَالِ فِي أَيَّامِ الرَّمْيِ لَا تَشْغَلُهُ عُمْرَتُهُ عَنْ فِعْلِ الرَّمْيِ فِي وَقْتِهِ إذْ وَقْتُهُ قَبْلَ الزَّوَالِ » ; lire à la fin « بَعْدَ الزَّوَالِ », « après midi », sinon la phrase se contredit (n° 2166). Le sens s'inverse.",
      "Texte de Mawāhib (569/1133) : « أَنَّ كُلَّ حَجَّةٍ بِتَحْلِيلَةٍ » ; ces mots n'ont pas de sens ici. Peut-être « إنْ كَمَّلَ حَجَّهُ بِتَحَلُّلَيْهِ », « s'il a terminé son pèlerinage par ses deux sorties ». Non résolu (n° 2167). La règle de la fiche n'en dépend pas.",
      "Al-Ḥaṭṭāb n'a trouvé aucun texte sur celui qui est entré dans le territoire sacré avant le coucher du soleil, sans rien y faire. Il lui semble qu'il doit en ressortir, puis y rentrer après.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 22 (Shamela 21604, page 572) ; témoins : al-Kharashī et al-ʿAdawī (91/654–655) ; al-Mawwāq (21611/1125–1126) ; ʿUlaysh (21614/746) ; at-Tawḍīḥ (14442/1017–1018)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-364 */
]);
