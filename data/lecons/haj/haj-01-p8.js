/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 8 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p7.js — haj-01-08 (entrer en état de pèlerinage avec soin, et dire « Me voici »).
   v1.0 : unité 381 — haj-01-08-01 à -07 (Mawāhib, t. 3, p. 101–105 ; al-Dardīr / al-Dasūqī, t. 2, p. 38–39)
          (2026-12-31) ; n° 2351 à 2357 ; témoins : al-Kharashī et al-ʿAdawī (91/676–678), al-Mawwāq (21611/1188–1194),
          ʿUlaysh (21614/780–784), at-Tawḍīḥ (14442/1049–1053). */
App.data.ajouterFiches([
  /* Unité 381 — haj-01-08-01 à -07 : bains, tenue, bête, prière avant l'entrée en pèlerinage */
  {
    id: "haj-01-08-01",
    kitab: "haj", bab: "01", fasl: "08", ordre: 1,
    titre: "Se laver tout le corps, juste avant",
    titre_ar: "وَالسُّنَّةُ غُسْلٌ مُتَّصِلٌ وَلَا دَمَ",
    objectif: "Savoir se laver avant d'entrer en état de pèlerinage.",
    matn: "وَالسُّنَّةُ غُسْلٌ مُتَّصِلٌ وَلَا دَمَ",
    regle_pratique: "Juste avant d'entrer en état de pèlerinage, lave-toi tout le corps. C'est une sunna, pour le pèlerinage comme pour la ʿoumra, homme ou femme, même pendant les règles. Si tu ne l'as pas fait, tu ne dois aucune bête.",
    qualification: {
      hukm: "sunna",
      nature: "adab",
      effet_si_omis: "Aucune bête, même si on l'a laissé exprès ; mais on a mal agi."
    },
    explication: "Avant un grand rendez-vous, on se lave. Voilà tout l'esprit de ce premier geste. Remarque qui est invité : tout le monde. Même la femme qui a ses règles, même celle qui vient d'accoucher. Car ce bain n'est pas là pour permettre la prière ; il est là pour l'entrée en pèlerinage elle-même. Une seule exigence : qu'il touche ce moment. Lavé le matin, parti le soir ? Le bain ne compte plus. En revanche, boucler son sac, charger la voiture, cela ne coupe rien. Et s'il n'y a pas d'eau, on n'en fait pas un drame : le bain tombe, et l'on ne frotte pas de terre à la place.",
    aqwal: [
      { auteur: "Ibn al-Mawwāz (par al-Ḥaṭṭāb)", avis: "Le laisser, exprès ou par oubli, n'oblige à aucune bête.", statut: "non_precise" },
      { auteur: "Saḥnoūn (par al-Ḥaṭṭāb)", avis: "Celui qui le laisse a mal agi, mais il ne doit rien.", statut: "non_precise" },
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "Se laver le matin et entrer en pèlerinage le soir ne suffit pas.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Tous sont concernés, enfants compris ; sans eau, on ne remplace pas ce bain par la terre.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est une sunna, à faire juste avant ; « وَلَا يَضُرُّ الْفَصْلُ بِشَدِّ رِحَالِهِ، وَإِصْلَاحِ جِهَازِهِ », préparer ses bagages entre les deux ne gêne pas ; aucune bête si on le laisse (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui devait déjà se laver après un rapport peut faire un seul bain pour les deux (at-Tādalī, par al-Ḥaṭṭāb).",
      "Celui qui s'en souvient après être entré en pèlerinage : s'il est déjà loin, il continue ; s'il est encore près, il y a deux avis (Sanad, par al-Ḥaṭṭāb).",
      "Certains conseillent aussi, avant, de se couper les ongles et de retirer les poils que l'on retire d'habitude, mais pas les cheveux (Ibn Bachīr, par al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "« Je ne peux pas y aller. » Mathilde est assise au bord du lit, la serviette sur les genoux. Ses règles, ce matin. Aujourd'hui. Sa tante Judith ouvre la porte de la salle de bains et fait couler l'eau. « Tu te laves, et tu viens. » « Mais je ne peux même pas prier. » « Ce bain-là n'est pas pour la prière. Il est pour le voyage. » Mathilde ne bouge pas. « Il est aussi pour moi ? » « Il est pour tous ceux qui partent. » L'eau fume. Mathilde se lève, et pose son téléphone sur le lit. Elle pleure un peu, sous la douche. Mais pas de tristesse.",
    erreurs_frequentes: [
      "Croire que la femme qui a ses règles n'a pas à se laver.",
      "Se laver le matin pour entrer en pèlerinage le soir."
    ],
    termes: [
      { ar: "غُسْل", translit: "ghousl", def: "Lavage majeur : purification de tout le corps, distincte des ablutions." },
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." },
      { ar: "جَنَابَة", translit: "janâba", def: "État de celui qui doit faire le ghousl après un rapport ou la sortie du sperme." }
    ],
    quiz: [
      { q: "Pour qui ce bain est-il une sunna ?", choix: ["Pour tous ceux qui entrent en état de pèlerinage, même la femme qui a ses règles", "Pour les hommes seulement", "Pour ceux qui ont transpiré", "Pour les adultes seulement"], bonne: 0, explication: "« مِنْ رَجُلٍ أَوْ امْرَأَةٍ مِنْ صَغِيرٍ أَوْ كَبِيرٍ أَوْ حَائِضٍ أَوْ نُفَسَاءَ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Et s'il n'y a pas d'eau ?", choix: ["On attend l'eau, même une semaine", "On frotte ses mains sur la terre", "Pas de bain, et rien à la place", "On doit une bête"], bonne: 2, explication: "« فَإِنْ لَمْ يَحْضُرْ الْمَاءُ سَقَطَ الْغُسْلُ، وَلَا يَتَيَمَّمُ مَكَانَهُ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : lavé à huit heures du matin, le frère de Mathilde n'est entré en état de pèlerinage que le soir. A-t-il fait la sunna ?", choix: ["Oui", "Oui, s'il n'a pas transpiré", "Oui, avec une bête", "Non : trop de temps a passé"], bonne: 3, explication: "« فَلَوْ اغْتَسَلَ فِي أَوَّلِ النَّهَارِ، وَأَحْرَمَ عَشِيَّتَهُ لَمْ يُجْزِهِ الْغُسْلُ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "101–102" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 38 (Shamela 21604, page 588) ; témoins : al-Kharashī et al-ʿAdawī (91/676) ; al-Mawwāq (21611/1188–1189) ; ʿUlaysh (21614/780) ; at-Tawḍīḥ (14442/1049–1050)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-08-02",
    kitab: "haj", bab: "01", fasl: "08", ordre: 2,
    titre: "Celui qui part de Médine se lave de préférence à Médine",
    titre_ar: "وَنُدِبَ بِالْمَدِينَةِ لِلْحُلَيْفِيِّ",
    objectif: "Savoir où se laver quand on part de Médine.",
    matn: "وَنُدِبَ بِالْمَدِينَةِ لِلْحُلَيْفِيِّ",
    regle_pratique: "Tu pars de Médine pour entrer en état de pèlerinage à Dhou l-Ḥoulayfa, tout près ? Lave-toi de préférence à Médine, là où tu loges, puis pars aussitôt. Si tu traînes des heures avant de partir, ce bain ne compte plus.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien : on peut se laver à Dhou l-Ḥoulayfa."
    },
    explication: "Une règle pleine de bon sens. Dhou l-Ḥoulayfa est à deux pas de Médine. Chez toi, tu as de l'eau, une porte qui ferme, une serviette sèche. Là-bas, la foule. Sanad le dit joliment : se laver chez soi cache mieux, et se fait mieux. Il en tire une idée plus large : quiconque loge tout près du lieu où l'on entre en pèlerinage peut faire pareil. Al-Ḥaṭṭāb ajoute son grain : celui qui va faire une ʿoumra depuis at-Tanʿīm peut se laver à La Mecque avant de sortir. Mais attention à la contrepartie. Lavé, habillé, et l'on part. Pas de sieste, pas de dernière boutique.",
    aqwal: [
      { auteur: "Ibn al-Mājishoūn, Ibn Ḥabīb et Saḥnoūn (par al-Ḥaṭṭāb)", avis: "Il est recommandé de se laver à Médine.", statut: "non_precise" },
      { auteur: "D'autres, d'après al-Moudawwana (par al-Ḥaṭṭāb)", avis: "C'est permis, sans être recommandé.", statut: "non_precise" },
      { auteur: "Aboū l-Ḥasan (par al-Ḥaṭṭāb)", avis: "Le mieux serait de se laver à Dhou l-Ḥoulayfa.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Celui qui loge tout près d'un lieu d'entrée, à trois milles environ, peut se laver chez lui.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَنُدِبَ بِالْمَدِينَةِ لِلْحُلَيْفِيِّ », se laver à Médine est recommandé à celui qui entre en pèlerinage à Dhou l-Ḥoulayfa (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb étend l'idée à la ʿoumra depuis at-Tanʿīm : on peut se laver à La Mecque, et c'est peut-être mieux.",
    tanbihat: [
      "Celui qui compte passer un jour ou une nuit à Dhou l-Ḥoulayfa ne se lave pas à Médine pour cela : trop de temps passerait (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Quand retirer ses vêtements ? Al-Dardīr et al-Kharashī : à Dhou l-Ḥoulayfa. Al-Dasūqī rapporte une correction : à Médine, juste après le bain, car le Prophète a fait ainsi."
    ],
    exemple: "« Douche à dix heures, départ à dix heures et quart », annonce Ludovic en tapant dans ses mains. À dix heures dix, tout le monde est propre, le car attend. Et Valentine n'est pas là. Vingt minutes. Une heure. Elle revient enfin, essoufflée, avec trois sacs. « Il y avait des dattes, des dattes, Ludovic, tu n'imagines pas ! » Il regarde sa montre, puis les autres, puis les dattes. « Bon. On est encore dans les temps. Mais personne ne redescend. » Il en prend une, quand même. Il ferme les yeux. « D'accord. Je comprends. On part ! »",
    erreurs_frequentes: [
      "Se laver à Médine le matin et ne partir que le soir.",
      "Croire que ce bain n'est permis que sur le lieu d'entrée."
    ],
    termes: [
      { ar: "ذُو الْحُلَيْفَةِ", translit: "dhou l-ḥoulayfa", def: "Dhou l-Ḥoulayfa : lieu d'entrée en état de pèlerinage de ceux qui viennent de Médine, tout près de cette ville." },
      { ar: "غُسْل", translit: "ghousl", def: "Lavage majeur : purification de tout le corps, distincte des ablutions." },
      { ar: "مِيقَات", translit: "mîqât", def: "Lieu, ou moment, fixé pour entrer en état de pèlerinage." }
    ],
    quiz: [
      { q: "Où le pèlerin qui part de Médine se lave-t-il de préférence ?", choix: ["À La Mecque", "À Médine, puis il part", "À ʿArafa", "Nulle part"], bonne: 1, explication: "« فَيُسْتَحَبُّ لَهُ أَنْ يَغْتَسِلَ بِالْمَدِينَةِ » (al-Ḥaṭṭāb)." },
      { q: "À quelle condition ?", choix: ["Partir aussitôt", "Se laver deux fois", "Jeûner", "Payer le lavage"], bonne: 0, explication: "« لِرَجُلٍ يَغْتَسِلُ ثُمَّ يَرْكَبُ مِنْ فَوْرِهِ » (al-Moudawwana, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : installée à La Mecque, une amie de Valentine veut faire une ʿoumra depuis at-Tanʿīm. Peut-elle se laver dans sa chambre avant d'y aller ?", choix: ["Non, c'est interdit", "Seulement la nuit", "Oui, et c'est même plus discret", "Oui, mais elle doit une bête"], bonne: 2, explication: "« فَإِنَّهُ يَجُوزُ لَهُ أَنْ يَغْتَسِلَ مِنْ مَكَّةَ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "102–103" },
    alertes: [
      "Texte d'at-Tawḍīḥ (14442/1050) : une femme qui a ses règles « لا تؤخر الإحرام عن ذي الحجة » (« ne repousse pas son entrée après le mois du pèlerinage ») ; lire « ذِي الْحُلَيْفَةِ », « ne la repousse pas après Dhou l-Ḥoulayfa » (n° 2351), d'après le contexte. Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 38 (Shamela 21604, page 588) ; témoins : al-Kharashī et al-ʿAdawī (91/676) ; al-Mawwāq (21611/1189–1190) ; ʿUlaysh (21614/780–781) ; at-Tawḍīḥ (14442/1050)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-08-03",
    kitab: "haj", bab: "01", fasl: "08", ordre: 3,
    titre: "Se laver aussi avant d'entrer à La Mecque",
    titre_ar: "وَلِدُخُولِ غَيْرِ حَائِضٍ مَكَّةَ بِطُوًى",
    objectif: "Savoir se laver avant d'entrer à La Mecque.",
    matn: "وَلِدُخُولِ غَيْرِ حَائِضٍ مَكَّةَ بِطُوًى",
    regle_pratique: "Avant d'entrer à La Mecque, lave-toi encore une fois, si tu le peux, tout près de la ville. C'est recommandé. La femme qui a ses règles ou qui vient d'accoucher n'en a pas besoin : ce bain prépare aux tours de la Kaʿba, et elle les fera plus tard.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien. Celui qui ne l'a pas fait avant d'entrer peut encore se laver après (Mālik, par al-Ḥaṭṭāb)."
    },
    explication: "Deuxième bain, et deuxième intention. Le premier disait : « Je pars. » Celui-ci dit : « J'arrive. » Les savants se sont demandé à quoi il servait vraiment, et la réponse change tout. S'il était pour la ville, tout le monde devrait le faire. Mais il est pour les tours. Voilà pourquoi la femme qui ne peut pas encore tourner le laisse sans regret. Autrefois, on s'arrêtait pour cela à Dhoū Ṭouwā, à l'entrée de La Mecque. Celui qui arrive par un autre côté fait pareil à la même distance. Une chose encore : tu es en état de pèlerinage. Donc, main légère ! On ne se récure pas, on ne s'arrache pas un cheveu.",
    aqwal: [
      { auteur: "al-Bājī (par al-Ḥaṭṭāb)", avis: "Ce bain est pour les tours ; la femme qui a ses règles ne le fait pas.", statut: "mashhur" },
      { auteur: "Autre récit de Mālik (par al-Ḥaṭṭāb)", avis: "Il est pour l'entrée en ville ; elle le fait aussi.", statut: "non_precise" },
      { auteur: "Mālik (par al-Ḥaṭṭāb)", avis: "Se laver après être entré : il n'y a pas de gêne.", statut: "non_precise" },
      { auteur: "Aboū Isḥāq at-Toūnisī (par al-Ḥaṭṭāb)", avis: "On ne se frotte pas : on verse seulement l'eau.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est recommandé, sauf à celle qui a ses règles, car « فَلَا يُؤْمَرُ بِهِ إلَّا مَنْ يَصِحُّ مِنْهُ الطَّوَافُ », seul est concerné celui qui peut faire les tours (al-Dardīr).",
    tarjih_hattab: "Celui qui s'est lavé à La Mecque pour sa ʿoumra depuis at-Tanʿīm n'a sans doute pas besoin de recommencer en rentrant.",
    tanbihat: [
      "Se laver, puis dormir hors de la ville et n'entrer que le lendemain : ce bain ne compte pas pour l'entrée (Sanad, par al-Ḥaṭṭāb).",
      "Ce bain suffit aussi pour les tours : on ne se lave pas une deuxième fois (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Ḥaṭṭāb rapporte que la plupart des maîtres disent de seulement verser l'eau. Al-Dardīr retient que l'on se frotte, mais légèrement.",
      "Après l'entrée en ville : pas de gêne, d'après al-Ḥaṭṭāb ; cela ne suffit pas, d'après al-ʿAdawī."
    ],
    exemple: "Cinq kilomètres. Denis a vu le panneau, et depuis il ne dit plus un mot. Le chauffeur propose une pause. « On est presque arrivés ! » râle quelqu'un. Mais Denis descend déjà, sa serviette sous le bras. L'eau de la station est froide, presque glacée. Il la laisse couler sur sa nuque, sur ses épaules, sans frotter fort. Trente heures de voyage s'en vont par le trou du lavabo. Quand il remonte dans le car, les cheveux trempés, Aurore le regarde drôlement. « Tu fais toute une histoire pour une ville. » « Pas pour la ville », dit Denis. « Pour ce qu'il y a au milieu. »",
    erreurs_frequentes: [
      "Se frotter fort, au risque de s'arracher des cheveux ou des poils.",
      "Se croire obligé de le refaire avant de commencer ses tours."
    ],
    termes: [
      { ar: "ذُو طُوًى", translit: "dhoû touwâ", def: "Lieu à l'entrée de La Mecque, compté comme La Mecque elle-même." },
      { ar: "غُسْل", translit: "ghousl", def: "Lavage majeur : purification de tout le corps, distincte des ablutions." },
      { ar: "حَيْض", translit: "ḥayd", def: "Règles, menstrues." }
    ],
    quiz: [
      { q: "Pourquoi celle qui a ses règles ne fait-elle pas ce bain ?", choix: ["Parce que l'eau est froide", "Parce qu'elle n'entre pas à La Mecque", "Parce qu'elle s'est déjà lavée", "Parce qu'il prépare aux tours, et qu'elle ne peut pas encore les faire"], bonne: 3, explication: "« فَلَا يُؤْمَرُ بِهِ إلَّا مَنْ يَصِحُّ مِنْهُ الطَّوَافُ » (al-Dardīr)." },
      { q: "Comment se lave-t-on, d'après al-Dardīr ?", choix: ["En frottant très fort", "En frottant légèrement", "Avec du parfum", "Seulement les mains"], bonne: 1, explication: "« وَيَتَدَلَّكُ فِيهِمَا عَلَى الرَّاجِحِ تَدْلِيكًا خَفِيفًا » (al-Dardīr)." },
      { q: "Mise en situation : Denis s'est lavé près de La Mecque, mais il a dormi à l'hôtel de la station et n'est entré en ville que le lendemain. Son bain compte-t-il pour l'entrée ?", choix: ["Non : il faut se laver juste avant d'entrer", "Oui", "Oui, s'il a bien dormi", "Oui, avec une aumône"], bonne: 0, explication: "« فَلَوْ اغْتَسَلَ ثُمَّ بَاتَ خَارِجَ مَكَّةَ لَمْ يَكْتَفِ بِذَلِكَ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "103–104" },
    alertes: [
      "Mawāhib et al-Mawwāq écrivent « بِذِي طُوًى », al-Kharashī « بِطَوًى » ; nous gardons « بِطُوًى ». Même lieu (n° 2314).",
      "Texte de Mawāhib (569/1213) : « لِمَا هُوَ لِلطَّوَافِ » ; lire « إنَّمَا هُوَ لِلطَّوَافِ », « il est seulement pour les tours », comme quelques lignes plus bas (n° 2352). Même sens.",
      "Texte d'at-Tawḍīḥ (14442/1052) : « غسل الجسد والرأي » (« laver le corps et l'avis ») ; lire « وَالرَّأْسِ », « et la tête », d'après la suite (n° 2353). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 38–39 (Shamela 21604, pages 588–589) ; témoins : al-Kharashī et al-ʿAdawī (91/676–677) ; al-Mawwāq (21611/1191–1192) ; ʿUlaysh (21614/781) ; at-Tawḍīḥ (14442/1051–1052)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-08-03b",
    kitab: "haj", bab: "01", fasl: "08", ordre: 3,
    titre: "Et avant de se tenir à ʿArafa",
    titre_ar: "وَلِلْوُقُوفِ",
    objectif: "Savoir se laver avant de se tenir à ʿArafa.",
    matn: "وَلِلْوُقُوفِ",
    regle_pratique: "Le jour de ʿArafa, lave-toi encore une fois, vers midi, avant la prière. C'est recommandé à tous, même à la femme qui a ses règles ou qui vient d'accoucher. Se laver tôt le matin ne suffit pas.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien."
    },
    explication: "Troisième et dernier bain. Et cette fois, la porte s'ouvre à nouveau à toutes. La femme qui a ses règles ne pouvait pas tourner autour de la Kaʿba, mais elle se tient à ʿArafa comme les autres, à la même heure, sous le même ciel. Alors elle se lave comme les autres. À quel moment ? Al-Dardīr dit : après midi. Un texte cité par al-Ḥaṭṭāb dit : avant midi. L'essentiel est commun : le plus près possible du grand moment, et avant la prière, parce qu'après elle on ne fait plus qu'une chose, se tenir devant Dieu. Pas d'eau, trop de monde ? Tu n'as rien perdu.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "On se lave trois fois : pour entrer en pèlerinage, pour La Mecque, et avant d'aller prier à ʿArafa.", statut: "non_precise" },
      { auteur: "Mālik (par al-Ḥaṭṭāb)", avis: "Des trois, le premier est le plus important.", statut: "non_precise" },
      { auteur: "Ar-Risāla (par al-Ḥaṭṭāb)", avis: "Celui de ʿArafa est une sunna.", statut: "non_precise" },
      { auteur: "Sanad et at-Tādalī (par al-Ḥaṭṭāb)", avis: "Tous ceux qui se tiennent à ʿArafa sont concernés, même la femme qui a ses règles.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « بِعَرَفَةَ وَلَوْ لِحَائِضٍ وَنُفَسَاءَ », c'est recommandé, même à celle qui a ses règles ou vient d'accoucher (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On le fait de préférence avant la prière (Ibn Farḥoūn, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Le moment : après midi, d'après al-Dardīr et al-Kharashī ; avant midi, d'après le commentaire de la ʿOumda cité par al-Ḥaṭṭāb.",
      "Comme pour l'entrée à La Mecque, al-Dardīr retient que l'on se frotte légèrement ; al-Ḥaṭṭāb rapporte que l'on verse seulement l'eau."
    ],
    exemple: "Une bouteille d'eau, un paravent fait de deux draps, et quatre femmes qui montent la garde en riant. C'est tout ce qu'elles ont trouvé. « À moi », dit Annette. « Toi ? Je croyais que... » « Oui. Et alors ? Ici, ça ne change rien. » L'eau tiède lui coule sur le front, sur les bras. Dehors, une rumeur monte, des milliers de gens qui bougent en même temps. Bientôt midi. Annette ressort, le visage brillant, les yeux un peu rouges. « Depuis cinq jours, je regarde les autres prier », dit-elle. « Aujourd'hui, je suis comme vous. » Violette lui tend sa serviette. Personne ne rit plus.",
    erreurs_frequentes: [
      "Se laver à l'aube et croire que cela vaut pour l'après-midi.",
      "Penser que la femme qui a ses règles reste à l'écart ce jour-là."
    ],
    termes: [
      { ar: "الْوُقُوفُ بِعَرَفَةَ", translit: "al-wouqoûfou bi-ʿarafa", def: "Fait de se tenir à ʿArafa au moment fixé : sans cela, pas de pèlerinage." },
      { ar: "يَوْمُ عَرَفَة", translit: "yawmou ʿarafa", def: "Le jour où les pèlerins se tiennent à ʿArafa." },
      { ar: "زَوَال", translit: "zawâl", def: "Déclin du soleil : le moment où il quitte le milieu du ciel vers l'ouest ; il marque l'entrée du ẓuhr." }
    ],
    quiz: [
      { q: "La femme qui a ses règles fait-elle ce bain-là ?", choix: ["Non, jamais", "Seulement les mains", "Oui, comme tous ceux qui se tiennent à ʿArafa", "Oui, mais la veille"], bonne: 2, explication: "« وَيُطْلَبُ بِهِ كُلُّ مَنْ وَقَفَ بِعَرَفَةَ حَتَّى الْحَائِضُ وَالنُّفَسَاءِ » (al-Ḥaṭṭāb)." },
      { q: "Combien de bains sont prévus en tout, d'après al-Moudawwana ?", choix: ["Un", "Deux", "Sept", "Trois : pour entrer en pèlerinage, pour La Mecque, pour ʿArafa"], bonne: 3, explication: "« وَالْغُسْلُ عِنْدَ مَالِكٍ فِي الْحَجِّ فِي ثَلَاثَةِ مَوَاضِعَ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Violette s'est lavée à cinq heures du matin, le jour de ʿArafa, pour être tranquille. Est-ce le bain recommandé ?", choix: ["Oui, largement", "Non : c'est trop loin de l'après-midi", "Oui, si elle ne transpire pas", "Non, et elle doit une bête"], bonne: 1, explication: "« كَمَا لَوْ اغْتَسَلَ صَبِيحَةَ يَوْمِ عَرَفَةَ لِوُقُوفِهِ بَعْدَ الزَّوَالِ » (Sanad, par al-Ḥaṭṭāb) : cité comme exemple d'un bain qui ne suffit pas." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "103–104" },
    alertes: [
      "Texte de Mawāhib (569/1213) : « وَلْيَنْظُرْ قَبْلَ رَوَاحِهِ » (« qu'il regarde avant d'y aller ») ; lire « وَلْيَتَطَهَّرْ », « qu'il se lave », d'après le contexte (n° 2354). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 39 (Shamela 21604, page 589) ; témoins : al-Kharashī et al-ʿAdawī (91/677) ; al-Mawwāq (21611/1191–1192) ; ʿUlaysh (21614/781) ; at-Tawḍīḥ (14442/1051–1052)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-08-04",
    kitab: "haj", bab: "01", fasl: "08", ordre: 4,
    titre: "S'habiller de deux tissus et de sandales",
    titre_ar: "وَلُبْسُ إزَارٍ وَرِدَاءٍ وَنَعْلَيْنِ",
    objectif: "Savoir comment l'homme s'habille pour entrer en état de pèlerinage.",
    matn: "وَلُبْسُ إزَارٍ وَرِدَاءٍ وَنَعْلَيْنِ",
    regle_pratique: "Homme, enlève tes vêtements cousus : c'est obligatoire. Puis mets un tissu autour des reins, un autre sur les épaules, et des sandales : c'est la tenue de la sunna. Un seul grand tissu suffirait, mais tu laisserais la sunna.",
    qualification: {
      hukm: "sunna",
      nature: "adab",
      effet_si_omis: "Avec un seul grand tissu, l'essentiel est fait, mais la sunna est laissée. Garder ses vêtements cousus sans excuse est un péché."
    },
    explication: "Deux choses que l'on mélange souvent. La première est obligatoire : quitter ce qui est cousu à la forme du corps. La seconde est une sunna : la tenue, avec ses trois pièces, un tissu en bas, un tissu en haut, des sandales. Al-Ḥaṭṭāb tient à cette différence, et il reprend même Khalīl, qui avait rangé la première parmi les simples sunnas dans un autre livre. Regarde bien ce que cela donne : un patron et son chauffeur, côte à côte. Même tissu, mêmes sandales. Plus de marque, plus de cravate, plus de grade. Cette tenue parle de l'homme ; ces textes ne la demandent pas à la femme.",
    aqwal: [
      { auteur: "Le cadi ʿAbd al-Wahhāb (par al-Ḥaṭṭāb)", avis: "Quitter les vêtements cousus est obligatoire dès que l'on veut entrer en pèlerinage.", statut: "non_precise" },
      { auteur: "Khalīl (at-Tawḍīḥ)", avis: "Le tissu du bas, celui du haut et les sandales sont une sunna.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "Deux tissus sont recommandés, l'un en haut, l'autre en bas.", statut: "non_precise" },
      { auteur: "La plupart des savants, d'après Ibn ʿAbd as-Salām (par ʿUlaysh)", avis: "Aucune tenue précise n'est demandée : il faut seulement éviter le cousu.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : cette tenue est une sunna ; avec un autre tissu, « أَجْزَأَهُ وَخَالَفَ السُّنَّةَ », cela suffit, mais ce n'est plus la sunna (al-Dardīr). Al-Dasūqī rapporte une objection : pour certains, elle est seulement recommandée.",
    tarjih_hattab: "Retirer le cousu ne doit pas être compté parmi les simples sunnas : c'est obligatoire, et l'on pèche si on le laisse sans excuse.",
    tanbihat: [
      "On rentre le bord du tissu à la taille, sans le nouer et sans ceinture par-dessus ; celui qui le noue ou met une ceinture doit une compensation (ʿUlaysh)."
    ],
    divergences: [],
    exemple: "Rodolphe se bat avec son tissu depuis dix minutes. Il tient, il tombe. Il tient, il tombe. « Il n'y a pas de bouton ? Une épingle ? Rien ? » Dans le miroir, il ne se reconnaît pas. Où sont passés le costume, la montre, le directeur ? À côté de lui, un vieux monsieur rentre le bord du sien d'un seul geste, trente ans d'habitude. « Laissez-moi vous montrer. » Il lui arrange le tissu à la taille, doucement, comme on habille un enfant. « Vous faites quoi, dans la vie ? » demande Rodolphe. « Je balaie une gare. » Dans le miroir, il y a maintenant deux hommes en blanc. Impossible de dire lequel balaie.",
    erreurs_frequentes: [
      "Garder un sous-vêtement cousu, par pudeur ou par habitude.",
      "Croire qu'avec un seul grand tissu tout est à refaire."
    ],
    termes: [
      { ar: "إِزَار", translit: "izâr", def: "Pagne : pièce d'étoffe qui couvre le corps de la taille vers le bas." },
      { ar: "رِدَاء", translit: "ridâ'", def: "Manteau : pièce d'étoffe posée sur les épaules, par-dessus les autres vêtements." },
      { ar: "نَعْل", translit: "naʿl", def: "Sandale." },
      { ar: "التَّجَرُّدُ مِنَ الْمَخِيطِ", translit: "at-tajarroudou mina l-makhît", def: "Pour l'homme : retirer ses vêtements cousus pour entrer en état de pèlerinage." }
    ],
    quiz: [
      { q: "Pour l'homme, qu'est-ce qui est obligatoire ?", choix: ["Retirer les vêtements cousus", "Avoir deux tissus blancs", "Avoir des sandales neuves", "Marcher pieds nus"], bonne: 0, explication: "« لِأَنَّ التَّجَرُّدَ وَاجِبٌ يَأْثَمُ بِتَرْكِهِ لِغَيْرِ عُذْرٍ » (al-Ḥaṭṭāb)." },
      { q: "Et la sunna, dans tout cela ?", choix: ["Un manteau", "Un turban", "Un tissu en bas, un tissu en haut et des sandales", "Un seul tissu, noué au cou"], bonne: 2, explication: "« لُبْسُ إزَارٍ وَرِدَاءٍ وَنَعْلَيْنِ » (Khalīl) : c'est cet ensemble qui est la sunna (al-Dardīr)." },
      { q: "Mise en situation : le voisin de Rodolphe n'a plus qu'un grand tissu, dans lequel il s'enveloppe entièrement. Où en est-il ?", choix: ["Son pèlerinage est nul", "Il doit une bête", "Il doit attendre d'en acheter un autre", "Cela suffit, mais il laisse la sunna"], bonne: 3, explication: "« أَجْزَأَهُ وَخَالَفَ السُّنَّةَ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "104–105" },
    alertes: [
      "Texte de ʿUlaysh (21614/781) : « مِنْ الْمُحِيطِ » (« de ce qui entoure ») ; lire « الْمَخِيطِ », « de ce qui est cousu » (569/1213) (n° 2355). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 39 (Shamela 21604, page 589) ; témoins : al-Kharashī et al-ʿAdawī (91/677) ; al-Mawwāq (21611/1192) ; ʿUlaysh (21614/781–782) ; at-Tawḍīḥ (14442/1052)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-08-05",
    kitab: "haj", bab: "01", fasl: "08", ordre: 5,
    titre: "Marquer la bête que l'on emmène",
    titre_ar: "وَتَقْلِيدُ هَدْيٍ ثُمَّ إشْعَارُهُ",
    objectif: "Savoir quand marquer la bête que l'on emmène avec soi.",
    matn: "وَتَقْلِيدُ هَدْيٍ ثُمَّ إشْعَارُهُ",
    regle_pratique: "Tu emmènes une bête à offrir à La Mecque ? Au moment d'entrer en état de pèlerinage, mets-lui un collier, puis, si c'est un chameau, fais-lui l'entaille qui la marque. C'est une sunna. Prie d'abord tes deux rakʿas : c'est l'ordre retenu.",
    qualification: {
      hukm: "sunna",
      nature: "adab",
      effet_si_omis: "Changer l'ordre ne demande aucune réparation : il est seulement recommandé."
    },
    explication: "Voici un geste d'autrefois. Al-Ḥaṭṭāb le regrettait déjà de son temps, en citant Khalīl : les gens ont oublié. Autrefois, on partait avec sa bête. On lui passait un collier, on lui faisait une petite entaille sur la bosse, et tout le monde savait : celle-là est pour Dieu. Pas un mouton : ces signes sont pour les chameaux et les vaches. L'ordre des gestes a été discuté. Khalīl met la bête avant la prière ; un texte de Mālik met la prière avant, et c'est lui qui l'emporte. Bain, tenue, prière, bête, départ : chacun a sa place.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "On met le collier et l'on marque la bête, puis on prie.", statut: "non_precise" },
      { auteur: "Mālik (al-Mabsoūṭ, par al-Ḥaṭṭāb)", avis: "On prie d'abord.", statut: "non_precise" },
      { auteur: "Khalīl, dans ses Manāsik (par al-Ḥaṭṭāb)", avis: "Emmener une bête est une sunna pour le pèlerin.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "C'est seulement recommandé. Ibn ʿAṭāʾ Allāh juge cet avis faible.", statut: "non_precise" }
    ],
    muatamad: "Confirmé, contre l'ordre de Khalīl : « لَكِنَّ النَّصَّ تَقْدِيمُ الرُّكُوعِ عَلَى التَّقْلِيدِ وَالْإِشْعَارِ », on prie avant de mettre le collier et de marquer la bête (al-Dardīr). Al-Dasūqī : c'est l'avis retenu.",
    tarjih_hattab: null,
    tanbihat: [
      "Cela vise la bête que l'on offre de soi-même, ou que l'on devait d'une année passée. Celle que l'on devra à cause de ce pèlerinage-ci reçoit son collier après l'entrée (al-Dardīr)."
    ],
    divergences: [
      "L'ordre : la bête d'abord, d'après al-Moudawwana et Khalīl ; la prière d'abord, d'après al-Dardīr et al-Dasūqī."
    ],
    exemple: "Justin a retrouvé le cahier de son arrière-grand-père. L'encre a viré au brun. « 14 du mois. Lavé, prié. Mis le collier à la chamelle. Elle me regarde. Je crois qu'elle sait. » Il lit la phrase à voix haute, dans l'appartement silencieux. Romain, son fils, lève les yeux de sa tablette. « Il l'a emmenée jusqu'où ? » « Jusqu'à La Mecque. Quarante jours, à pied, avec elle. » « Et elle portait un collier, comme un cadeau ? » Justin tourne la page. Il n'avait jamais vu les choses ainsi. « Oui, dit-il. Exactement comme un cadeau. »",
    erreurs_frequentes: [
      "Mettre un collier ou faire une entaille à un mouton.",
      "Croire qu'il faut absolument emmener une bête pour que le pèlerinage soit valable."
    ],
    termes: [
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "تَقْلِيدُ الْهَدْيِ", translit: "taqlîdou l-hady", def: "Mettre un collier à la bête que l'on offrira, pour montrer qu'elle est réservée au sacrifice." },
      { ar: "إِشْعَارُ الْهَدْيِ", translit: "ichʿârou l-hady", def: "Faire une petite entaille sur la bosse du chameau que l'on offrira, pour montrer qu'il est réservé au sacrifice." }
    ],
    quiz: [
      { q: "Quel ordre al-Dardīr retient-il ?", choix: ["La bête, puis la prière", "La prière, puis le collier et l'entaille", "L'entaille, puis le bain", "Aucun geste avant ʿArafa"], bonne: 1, explication: "« لَكِنَّ النَّصَّ تَقْدِيمُ الرُّكُوعِ عَلَى التَّقْلِيدِ وَالْإِشْعَارِ » (al-Dardīr)." },
      { q: "Quelle bête ne reçoit pas de collier ?", choix: ["Le mouton", "Le chameau", "La vache", "La chamelle"], bonne: 0, explication: "« وَكَانَ مِمَّا يُقَلَّدُ لَا غَنَمًا » (al-Dardīr)." },
      { q: "Mise en situation : Justin part sans emmener de bête. Que lui manque-t-il pour entrer en état de pèlerinage ?", choix: ["Un collier", "Une autorisation", "Rien : ces gestes sont pour celui qui en emmène une", "Il doit reporter son voyage"], bonne: 2, explication: "« إنْ كَانَ مَعَهُ هَدْيٌ تَطَوُّعًا » (al-Dardīr) : s'il a une bête avec lui." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "105" },
    alertes: [
      "Texte de Mawāhib (569/1214) : « وَلَمْ يَذْكُرْ لِخَلِيلٍ الْهَدْيَ » (« il n'a pas parlé, pour Khalīl, de la bête ») ; lire « تَجْلِيلَ الْهَدْيِ », « il n'a pas parlé de couvrir la bête d'un tissu » (al-Kharashī, 91/677) (n° 2356). Le sens change.",
      "Texte d'al-ʿAdawī (91/677) : « ثُمَّ بِشَعْرِهِ » (« puis avec ses poils ») ; lire « ثُمَّ يُشْعِرُهُ », « puis il la marque » (569/1214) (n° 2357). Le sens change.",
      "L'entaille se fait sur la bosse ; cela vient d'un passage que nous n'avons pas encore étudié (569/1298). La façon de faire sera vue dans sa partie.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 39 (Shamela 21604, page 589) ; témoins : al-Kharashī et al-ʿAdawī (91/677) ; al-Mawwāq (21611/1192–1193) ; ʿUlaysh (21614/783) ; at-Tawḍīḥ (14442/1053)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-08-06",
    kitab: "haj", bab: "01", fasl: "08", ordre: 6,
    titre: "Prier deux rakʿas",
    titre_ar: "ثُمَّ رَكْعَتَانِ",
    objectif: "Savoir prier avant d'entrer en état de pèlerinage.",
    matn: "ثُمَّ رَكْعَتَانِ",
    regle_pratique: "Prie au moins deux rakʿas, puis entre en état de pèlerinage. C'est une sunna. Si c'est un moment où l'on ne prie pas de prière en plus, attends un peu ; si tu ne peux pas attendre, pars sans prier : tu ne dois rien.",
    qualification: {
      hukm: "sunna",
      nature: "adab",
      effet_si_omis: "Aucune bête (Ibn Yoūnous, at-Tawḍīḥ). La femme qui a ses règles les laisse."
    },
    explication: "Lavé, habillé, il manque encore quelque chose : parler à Dieu avant de partir vers Lui. Khalīl dit « deux rakʿas ». Al-Ḥaṭṭāb précise tout de suite : deux, c'est le minimum. Ce qui est sunna, c'est de sortir d'une prière pour entrer en pèlerinage. Al-Moudawwana ne fixe aucune limite : prie autant que tu veux. Et si tu arrives à une heure où les prières en plus ne se font pas, juste après l'aube par exemple ? Tu patientes. Sauf si l'on t'attend, ou si tu as peur d'arriver trop tard : alors tu y vas. Le voyage ne commence pas par un tourment.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "Le mieux est d'entrer en pèlerinage après une prière en plus ; il n'y a pas de limite.", statut: "non_precise" },
      { auteur: "Khalīl, dans ses Manāsik (par al-Ḥaṭṭāb)", avis: "Deux rakʿas ou plus, en dehors de la prière obligatoire.", statut: "non_precise" },
      { auteur: "ʿUlaysh", avis: "Celui qui est en danger, ou qui risque d'arriver trop tard, part sans prier ; ad-Dāwoūdī n'est pas de cet avis.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est une sunna (al-Dardīr) ; « إنْ كَانَ وَقْتُ الْإِحْرَامِ وَقْتَ جَوَازٍ، وَإِلَّا انْتَظَرَهُ بِالْإِحْرَامِ », si l'heure le permet ; sinon, on attend (al-Dasūqī).",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, la sunna n'est pas « deux rakʿas » exactement : c'est de prier avant d'entrer en pèlerinage.",
    tanbihat: [],
    divergences: [],
    exemple: "Tout le monde court. Les valises, les enfants, un passeport introuvable, retrouvé, reperdu. Damien pose son sac. Il cherche des yeux un coin, n'en trouve pas, prend le premier mètre carré libre, entre une poubelle et un distributeur de boissons. Il lève les mains. Et le bruit s'éloigne. Deux rakʿas. À la dernière prosternation, il reste longtemps le front au sol ; un enfant s'arrête pour le regarder. Quand il se relève, rien n'a changé : les valises, les cris, le passeport. « Tu étais où ? » lui lance Henri. « Tout près », dit Damien.",
    erreurs_frequentes: [
      "Croire que sans ces deux rakʿas on n'est pas entré en pèlerinage.",
      "Prier à une heure où ces prières ne se font pas, alors qu'on pourrait attendre."
    ],
    termes: [
      { ar: "رَكْعَة", translit: "rakʿa", def: "Unité de la prière (station debout, inclinaison, deux prosternations) ; au duel رَكْعَتَانِ, deux unités." },
      { ar: "نَفْل", translit: "nafl", def: "Prière ou œuvre surérogatoire (pluriel نَوَافِل) ; chez al-Dardīr, ici, tout ce qui n'est pas obligatoire." },
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." }
    ],
    quiz: [
      { q: "Combien de rakʿas ?", choix: ["Une", "Sept, exactement", "Quatre, exactement", "Deux au moins ; on peut en prier plus"], bonne: 3, explication: "« وَلَا حَدَّ لِتَنَفُّلِهِ » (al-Moudawwana, par al-Ḥaṭṭāb)." },
      { q: "Tu arrives à une heure où les prières en plus ne se font pas, et rien ne presse. Que fais-tu ?", choix: ["Je prie quand même", "J'attends que ce soit l'heure", "Je rentre chez moi", "J'offre une bête"], bonne: 1, explication: "« وَإِلَّا انْتَظَرَهُ بِالْإِحْرَامِ » (al-Dasūqī)." },
      { q: "Mise en situation : le car démarre, Henri n'a pas pu prier, et il doit entrer en état de pèlerinage maintenant. Que doit-il pour cette prière laissée ?", choix: ["Rien", "Une bête", "Dix jours de jeûne", "Recommencer le voyage"], bonne: 0, explication: "« فإن أحرم بغير صلاة فلا دم عليه » (at-Tawḍīḥ)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "105" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 39 (Shamela 21604, page 589) ; témoins : al-Kharashī et al-ʿAdawī (91/677–678) ; al-Mawwāq (21611/1193–1194) ; ʿUlaysh (21614/784) ; at-Tawḍīḥ (14442/1052)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-08-07",
    kitab: "haj", bab: "01", fasl: "08", ordre: 7,
    titre: "Une prière obligatoire peut en tenir lieu",
    titre_ar: "وَالْفَرْضُ مُجْزٍ",
    objectif: "Savoir si l'on peut entrer en état de pèlerinage juste après une prière obligatoire.",
    matn: "وَالْفَرْضُ مُجْزٍ",
    regle_pratique: "Tu viens de faire une des cinq prières ? Tu peux entrer en état de pèlerinage juste après : la sunna est faite. Mais deux rakʿas en plus, rien que pour ce moment, c'est encore mieux.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Se contenter de la prière obligatoire : la sunna est là, le petit plus manque."
    },
    explication: "L'heure du ẓuhr, la mosquée est pleine, le car part dans dix minutes. Faut-il encore deux rakʿas ? Non. Tu as prié : tu peux entrer en pèlerinage sur cette prière-là. Les savants comptent alors comme on compte des points. Après une prière en plus : une sunna, et un mérite de plus. Après une prière obligatoire : la sunna, sans ce petit mérite. Pourquoi cette nuance ? Parce que ton entrée en pèlerinage mérite d'avoir une prière à elle, faite rien que pour elle. Et al-Dasūqī s'interroge encore : une prière sur un mort, une prière promise, cela marche-t-il aussi ? Il laisse la question ouverte.",
    aqwal: [
      { auteur: "Khalīl (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "La sunna est d'entrer en pèlerinage après une prière ; il est recommandé que ce soit une prière en plus.", statut: "non_precise" },
      { auteur: "Avis rapporté dans at-Tawḍīḥ (par al-Ḥaṭṭāb)", avis: "La prière en plus n'a aucun avantage sur l'obligatoire.", statut: "non_precise" },
      { auteur: "Mālik (al-Moudawwana, par al-Mawwāq)", avis: "Après l'une ou l'autre ; celle en plus est préférable.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : la prière obligatoire suffit, « وَفَاتَهُ الْأَفْضَلُ », mais on laisse le meilleur (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "« As-salāmou ʿalaykoum. » L'imam a fini. Baptiste, le guide, se penche vers le rang. « Le car part dans huit minutes. Ceux qui veulent peuvent entrer en état de pèlerinage maintenant, sur cette prière. C'est bon. » On sent les épaules se relâcher. Mais Aurore s'est déjà relevée. « Il me reste combien de temps ? » « Sept minutes. » « Alors j'en fais deux de plus. » « Ce n'est pas nécessaire. » « Je sais », dit-elle en souriant. « Celles-là, c'est juste pour ce jour. » Trois personnes hésitent, regardent la porte. Puis se lèvent avec elle.",
    erreurs_frequentes: [
      "Se croire obligé d'ajouter deux rakʿas après la prière obligatoire.",
      "Laisser partir son groupe pour ces deux rakʿas."
    ],
    termes: [
      { ar: "نَفْل", translit: "nafl", def: "Prière ou œuvre surérogatoire (pluriel نَوَافِل) ; chez al-Dardīr, ici, tout ce qui n'est pas obligatoire." },
      { ar: "رَكْعَة", translit: "rakʿa", def: "Unité de la prière (station debout, inclinaison, deux prosternations) ; au duel رَكْعَتَانِ, deux unités." }
    ],
    quiz: [
      { q: "Tu entres en état de pèlerinage juste après le ẓuhr. La sunna est-elle faite ?", choix: ["Non", "Oui, avec une bête", "Oui", "Seulement le vendredi"], bonne: 2, explication: "« أَنَّ أَصْلَ السُّنَّةِ يَحْصُلُ بِالْإِحْرَامِ عَقِبَ الْفَرِيضَةِ » (al-Ḥaṭṭāb)." },
      { q: "Pourquoi deux rakʿas en plus sont-elles encore mieux ?", choix: ["Parce qu'elles sont plus courtes", "Parce qu'elles remplacent le bain", "Parce que le guide le demande", "Parce que ce moment a alors une prière rien que pour lui"], bonne: 3, explication: "« لِيَكُونَ لِلْإِحْرَامِ صَلَاةٌ تَخُصُّهُ » (al-Ḥaṭṭāb, d'après at-Tawḍīḥ)." },
      { q: "Mise en situation : pressée, une voisine d'Aurore est entrée en état de pèlerinage aussitôt après la prière obligatoire. Elle a peur d'avoir tout raté. Que lui dis-tu ?", choix: ["« Recommence »", "« Tout va bien, la sunna est faite »", "« Tu dois une bête »", "« Attends demain »"], bonne: 1, explication: "« وَفَاتَهُ الْأَفْضَلُ » (al-Dardīr) : elle a seulement laissé le meilleur." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "105" },
    alertes: [
      "Mawāhib et al-Mawwāq écrivent « مُجْزِئٌ » ; nous gardons « مُجْزٍ ». Même sens (n° 2315).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 39 (Shamela 21604, page 589) ; témoins : al-Kharashī et al-ʿAdawī (91/677–678) ; al-Mawwāq (21611/1193–1194) ; ʿUlaysh (21614/784) ; at-Tawḍīḥ (14442/1052)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-381 */
]);
