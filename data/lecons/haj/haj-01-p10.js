/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 10 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p9.js — haj-01-11 (la nuit à Mouzdalifa).
   v1.0 : unité 390 — haj-01-11-01 à -04 (Mawāhib, t. 3, p. 119–125 ; al-Dardīr / al-Dasūqī, t. 2, p. 44)
          (2026-12-31) ; n° 2414 et 2415 ; témoins : al-Kharashī et al-ʿAdawī (91/686–687), al-Mawwāq (21611/1212–1214),
          ʿUlaysh (21614/798–799), at-Tawḍīḥ (14442/1093, 1102–1104). */
App.data.ajouterFiches([
  /* Unité 390 — haj-01-11-01 à -04 : prier, dormir, s'arrêter à Mouzdalifa */
  {
    id: "haj-01-11-01",
    kitab: "haj", bab: "01", fasl: "11", ordre: 1,
    titre: "Y prier les deux prières du soir",
    titre_ar: "وَصَلَاتُهُ بِمُزْدَلِفَةَ الْعِشَاءَيْنِ",
    objectif: "Savoir où prier les deux prières du soir, en quittant ʿArafa.",
    matn: "وَصَلَاتُهُ بِمُزْدَلِفَةَ الْعِشَاءَيْنِ",
    regle_pratique: "Le soleil couché, quitte ʿArafa sans prier le maghrib. Prie-le à Mouzdalifa, avec le ʿishāʾ, dès que tu arrives et que la nuit est tombée. C'est une sunna. Si tu restes bloqué en route, voir la fiche 05.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "Celui qui les prie avant d'arriver, sans empêchement, les refait à Mouzdalifa, de préférence (fiche 07)."
    },
    explication: "Le soleil se couche, et toute ta vie, à cette heure-là, tu as prié. Ce soir, non. Ce soir, on te dit : la prière est devant toi. C'est la phrase du Prophète, sur cette route. Tu pars donc avec le maghrib encore à faire, et c'est étrange, presque inquiétant, comme laisser une porte ouverte. Des milliers de gens avancent avec toi dans la même attente. Mouzdalifa vient d'un mot qui veut dire « s'approcher ». Quand tu arrives, la prière passe avant presque tout : avant le repas, avant les gros bagages. Poser ton petit sac, d'accord. Monter la tente, après.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "Celui qui n'a pas d'empêchement et avance au rythme des gens ne prie le maghrib et le ʿishāʾ qu'à Mouzdalifa.", statut: "non_precise" },
      { auteur: "Mālik (at-Tawḍīḥ)", avis: "Même arrivé tôt, on attend que la lueur rouge ait disparu du ciel.", statut: "non_precise" },
      { auteur: "Ashhab (at-Tawḍīḥ)", avis: "Celui qui arrive avant prie aussitôt.", statut: "non_precise" },
      { auteur: "Mālik (al-ʿOutbiyya, par at-Tawḍīḥ)", avis: "On peut poser d'abord un bagage léger ; pour les gros, on prie avant.", statut: "non_precise" }
    ],
    muatamad: "Confirmé, contre la lettre de Khalīl, qui le compte parmi les gestes recommandés : « وَالْمَذْهَبُ أَنَّ جَمْعَهُمَا بِهَا سُنَّةٌ », réunir ces deux prières à Mouzdalifa est une sunna, pour celui qui était à ʿArafa avec l'imam (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb : réunir les deux prières à Mouzdalifa est une sunna.",
    tanbihat: [
      "On ne prie rien en plus entre les deux ; après le ʿishāʾ, on prie le witr (Ibn Shaʿbān, par al-Ḥaṭṭāb).",
      "Un repas léger peut se prendre entre les deux prières, jamais avant le maghrib (Ashhab, par at-Tawḍīḥ)."
    ],
    divergences: [],
    exemple: "« On ne prie pas ? » Romane a déjà étalé son foulard au bord de la route. Le ciel est encore orange derrière eux. Lilian le ramasse, le plie, et le lui rend. « Pas ici. Là-bas. » « Mais c'est l'heure ! » « Je sais. » Elle marche en se retournant tous les dix pas, comme si elle avait oublié un enfant. La nuit tombe. On n'entend plus que les sandales. Et puis des lumières, une plaine, des gens qui s'arrêtent. Quelqu'un lance l'appel. Romane jette son sac n'importe où. « Maintenant ? » « Maintenant. » Elle n'a jamais autant attendu une prière.",
    erreurs_frequentes: [
      "Prier le maghrib à ʿArafa ou au bord de la route, par habitude, alors qu'on peut arriver.",
      "Dîner et s'installer d'abord, prier ensuite."
    ],
    termes: [
      { ar: "مُزْدَلِفَة", translit: "mouzdalifa", def: "Mouzdalifa : lieu où les pèlerins passent la nuit après ʿArafa." },
      { ar: "الْعِشَاءَانِ", translit: "al-ʿichâ'ân", def: "Les deux prières du soir : le maghrib et le ʿishāʾ." },
      { ar: "جَمْعُ تَأْخِيرٍ", translit: "jamʿou ta'khîr", def: "Réunion retardée : prier la première prière à l'heure de la seconde." },
      { ar: "شَفَق", translit: "chafaq", def: "Crépuscule : la lueur rouge qui reste à l'horizon après le coucher du soleil." }
    ],
    quiz: [
      { q: "Où prie-t-on le maghrib, le soir de ʿArafa ?", choix: ["À ʿArafa, au coucher", "À Mouzdalifa, avec le ʿishāʾ", "À Minā", "À La Mecque"], bonne: 1, explication: "« وَصَلَاتُهُ بِمُزْدَلِفَةَ الْعِشَاءَيْنِ » (Khalīl)." },
      { q: "Que fait-on en arrivant ?", choix: ["On dîne d'abord", "On dort", "On va ramasser des cailloux", "On prie, avant de s'installer pour de bon"], bonne: 3, explication: "« وليبدأ بالصلاة ثم يحط » (Mālik, par at-Tawḍīḥ) : on prie, puis on décharge." },
      { q: "Mise en situation : le soleil se couche. Romane veut prier le maghrib au bord de la route, alors que tout avance bien. Que lui dis-tu ?", choix: ["« Attends Mouzdalifa »", "« Oui, c'est l'heure »", "« Prie aussi le ʿishāʾ tout de suite »", "« Ce soir, il n'y a pas de maghrib »"], bonne: 0, explication: "« الصَّلَاةُ أَمَامَك » : la prière est devant toi (parole du Prophète, par al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "119" },
    alertes: [
      "Texte d'at-Tawḍīḥ (14442/1103) : « حط رجله » (« il a posé sa jambe ») ; lire « رَحْلَهُ », « il a posé ses bagages », d'après la suite de la page (n° 2415). Le sens change.",
      "Cette règle suppose que l'on avance avec les autres. Celui qui n'y arrive pas prie à la nuit tombée, là où il est (al-Dasūqī).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 44 (Shamela 21604, page 594) ; témoins : al-Kharashī et al-ʿAdawī (91/686) ; al-Mawwāq (21611/1212–1214) ; ʿUlaysh (21614/798) ; at-Tawḍīḥ (14442/1102–1103)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-11-02",
    kitab: "haj", bab: "01", fasl: "11", ordre: 2,
    titre: "Y passer la nuit",
    titre_ar: "وَبَيَاتُهُ بِهَا",
    objectif: "Savoir s'il faut dormir à Mouzdalifa.",
    matn: "وَبَيَاتُهُ بِهَا",
    regle_pratique: "Passe la nuit à Mouzdalifa, jusqu'à l'aube : c'est recommandé. Dormir ou veiller, peu importe. Si tu t'es arrêté, puis que tu repars avant le matin, tu ne dois rien.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien, si l'on s'est arrêté un moment (fiche 03)."
    },
    explication: "Une nuit par terre, sous le ciel, entre le plus grand jour et la fête. Tu n'as peut-être jamais aussi mal dormi, et tu t'en souviendras toute ta vie. Mais regarde bien, car deux règles se cachent ici. S'arrêter : obligatoire. Rester jusqu'au matin : recommandé. Entre les deux, il y a toute la place pour les faibles, les vieux, les enfants, que les anciens laissaient partir avant l'aube pour leur éviter la foule. Et si tu ne fermes pas l'œil ? Passer la nuit, disent les savants, veut dire être là la nuit. Les ronfleurs et les insomniaques sont à égalité.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "Celui qui s'est arrêté, puis est reparti, ne doit pas de bête.", statut: "non_precise" },
      { auteur: "al-Kāfī (par al-Mawwāq)", avis: "Y passer la nuit est une sunna appuyée ; celui qui ne le fait pas doit une bête, mais la plus grande partie de la nuit suffit. Les faibles peuvent partir avant l'aube.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : y passer la nuit est recommandé, « وَأَمَّا النُّزُولُ بِقَدْرِ حَطِّ الرِّحَالِ… فَوَاجِبٌ », mais s'y arrêter le temps de poser ses bagages est obligatoire (al-Dardīr). Ne pas y rester toute la nuit ne coûte rien (al-Kharashī).",
    tarjih_hattab: "Al-Ḥaṭṭāb : y passer la nuit jusqu'au ṣoubḥ est une sunna.",
    tanbihat: [
      "« Passer la nuit » veut dire être là pendant la nuit, que l'on dorme ou non (al-Dasūqī)."
    ],
    divergences: [
      "Recommandé pour al-Dardīr et al-Kharashī ; sunna pour al-Ḥaṭṭāb ; sunna appuyée, avec une bête pour celui qui la laisse, dans al-Kāfī."
    ],
    exemple: "Marjolaine a un caillou sous l'omoplate. Elle l'enlève. Il y en a un autre. « C'est un lit de cailloux », grogne-t-elle. À côté, son grand-père est assis, emballé dans sa couverture comme un cadeau. Il est minuit passé. Il tousse. Yann s'accroupit : « On vous emmène maintenant, papi ? Avant la foule ? » « J'ai le droit ? » « Vous êtes arrivé, vous avez prié, vous vous êtes posé. Oui. » Le vieil homme regarde le ciel encore un peu. Il glisse un caillou dans la main de sa petite-fille. « Garde-moi la place. » Et elle reste là, les yeux grands ouverts, jusqu'au matin.",
    erreurs_frequentes: [
      "Croire qu'on doit une bête parce qu'on n'a pas réussi à dormir.",
      "Obliger une personne fragile à rester jusqu'au matin."
    ],
    termes: [
      { ar: "مُزْدَلِفَة", translit: "mouzdalifa", def: "Mouzdalifa : lieu où les pèlerins passent la nuit après ʿArafa." },
      { ar: "لَيْلَةُ النَّحْرِ", translit: "laylatou n-nahr", def: "La nuit de la fête : la nuit qui suit le jour de ʿArafa, du coucher du soleil jusqu'à l'aube." }
    ],
    quiz: [
      { q: "Rester à Mouzdalifa jusqu'au matin est :", choix: ["Un pilier", "Interdit", "Recommandé", "Obligatoire, sous peine d'une bête"], bonne: 2, explication: "« وَنُدِبَ بَيَاتُهُ بِهَا » (al-Dardīr)." },
      { q: "On n'a pas fermé l'œil. A-t-on « passé la nuit » ?", choix: ["Oui : être là suffit", "Non, il faut dormir", "Non, il faut deux heures de sommeil", "Seulement si l'on a prié toute la nuit"], bonne: 0, explication: "« الْإِقَامَةُ لَيْلًا سَوَاءٌ نَامَ، أَوْ لَا » (al-Dasūqī)." },
      { q: "Mise en situation : le grand-père de Marjolaine s'est arrêté, a prié, puis repart à une heure du matin. Que doit-il ?", choix: ["Une bête", "Un jeûne", "Revenir avant l'aube", "Rien"], bonne: 3, explication: "« إنْ نَزَلَ ثُمَّ دَفَعَ فَلَا دَمَ عَلَيْهِ » (al-Moudawwana, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "119" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 44 (Shamela 21604, page 594) ; témoins : al-Kharashī et al-ʿAdawī (91/686) ; al-Mawwāq (21611/1213–1214) ; ʿUlaysh (21614/798) ; at-Tawḍīḥ (14442/1102, 1104)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-11-03",
    kitab: "haj", bab: "01", fasl: "11", ordre: 3,
    titre: "Celui qui ne s'y arrête pas du tout doit une bête",
    titre_ar: "وَإِنْ لَمْ يَنْزِلْ فَالدَّمُ",
    objectif: "Savoir ce que doit celui qui traverse Mouzdalifa sans s'arrêter.",
    matn: "وَإِنْ لَمْ يَنْزِلْ فَالدَّمُ",
    regle_pratique: "Arrête-toi à Mouzdalifa avant l'aube, au moins le temps qu'il faut pour poser tes bagages : c'est obligatoire. Traverser sans t'arrêter te coûte une bête, sauf si tu avais une excuse.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une bête, si l'on n'avait pas d'excuse. Rien sinon."
    },
    explication: "Combien de temps faut-il pour poser un sac ? Quelques minutes. Voilà ce qu'on te demande, au minimum. C'est peu, et pourtant c'est la seule partie de cette nuit que l'on paie si on la manque. Al-Ḥaṭṭāb observe les gens de La Mecque : ils arrivent, ils prient, ils dînent, ils ramassent leurs cailloux, ils font un somme, et tout ce temps leurs chameaux restent chargés. Est-ce un arrêt ? Oui, dit-il. Est-ce permis ? Non : c'est faire souffrir l'animal. En revanche, faire plier les genoux au chameau et repartir aussitôt, cela ne compte pas. Ralentir n'est pas s'arrêter.",
    aqwal: [
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "L'arrêt obligatoire, c'est poser ses bagages et pouvoir rester.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Sans excuse, celui qui ne s'est pas arrêté avant l'aube doit une bête ; avec une excuse, il ne doit rien.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Celui qui arrive après l'aube doit une bête, même s'il est faible.", statut: "non_precise" },
      { auteur: "Ibn al-Mājishoūn (par al-Lakhmī, cité par al-Ḥaṭṭāb)", avis: "Jamais de bête pour cela.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَالدَّمُ وَاجِبٌ عَلَيْهِ إلَّا لِعُذْرٍ », une bête, sauf excuse, pour celui qui ne s'est pas arrêté avant l'aube le temps de poser ses bagages (al-Dardīr).",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, celui qui reste un moment s'est bien arrêté, même sans décharger ; laisser la bête chargée n'est pourtant pas permis.",
    tanbihat: [
      "Celui qu'une excuse a retardé ne doit rien, même s'il arrive après le lever du soleil (al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Le car roule au pas. Zoé somnole contre la vitre. Un panneau passe. Elle se redresse d'un coup. « C'était Mouzdalifa ! Monsieur, on ne s'arrête pas ? » Le chauffeur soupire : « Tout le monde dort. On sera mieux à l'hôtel. » Elle se retourne. Des têtes penchées, des bouches ouvertes. Elle a horreur de se faire remarquer. Elle se lève quand même, et elle tape dans ses mains, fort. « Réveillez-vous ! On descend, une demi-heure ! » On râle. On cherche ses chaussures. Une demi-heure plus tard, tout un car est assis par terre, en rond, avec du thé, et plus personne ne râle.",
    erreurs_frequentes: [
      "Traverser Mouzdalifa en car sans descendre et croire que cela suffit.",
      "Se croire en faute alors qu'un vrai empêchement a tout bloqué."
    ],
    termes: [
      { ar: "مُزْدَلِفَة", translit: "mouzdalifa", def: "Mouzdalifa : lieu où les pèlerins passent la nuit après ʿArafa." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "رَحْل", translit: "rahl", def: "Bagages, effets du voyageur." }
    ],
    quiz: [
      { q: "Quel est le minimum obligatoire à Mouzdalifa ?", choix: ["Y dormir toute la nuit", "S'arrêter le temps de poser ses bagages", "La traverser", "Y prier vingt rakʿas"], bonne: 1, explication: "« النُّزُولُ بِقَدْرِ حَطِّ الرِّحَالِ » (al-Dardīr)." },
      { q: "Un accident bloque la route toute la nuit, et l'on arrive après l'aube. Que doit-on ?", choix: ["Une bête", "Deux bêtes", "Recommencer le pèlerinage", "Rien"], bonne: 3, explication: "« وَمَنْ تَرَكَهُ لِعُذْرٍ فَلَا شَيْءَ عَلَيْهِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le car de Zoé traverse Mouzdalifa sans s'arrêter, seulement pour arriver plus vite à l'hôtel. Que doivent les passagers ?", choix: ["Rien", "Un jeûne d'un jour", "Une bête, chacun", "Refaire ʿArafa"], bonne: 2, explication: "« وَإِنْ لَمْ يَنْزِلْ فَالدَّمُ » (Khalīl) : aller plus vite n'est pas donné comme une excuse." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "119–120" },
    alertes: [
      "Al-Kāfī demande un chameau à celui qui ne s'arrête pas du tout (par al-Mawwāq). Les autres textes disent seulement « une bête ».",
      "Ces textes ne disent pas si le passager d'un car que le chauffeur refuse d'arrêter a une excuse. Dans ce cas, pose la question à un savant.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 44 (Shamela 21604, page 594) ; témoins : al-Kharashī et al-ʿAdawī (91/686) ; al-Mawwāq (21611/1213–1214) ; ʿUlaysh (21614/798) ; at-Tawḍīḥ (14442/1104)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-11-04",
    kitab: "haj", bab: "01", fasl: "11", ordre: 4,
    titre: "Réunir les deux prières et raccourcir, sauf si l'on habite là",
    titre_ar: "وَجَمَعَ وَقَصَرَ إلَّا أَهْلُهَا كَمِنًى وَعَرَفَةَ",
    objectif: "Savoir réunir et raccourcir ses prières à Mouzdalifa.",
    matn: "وَجَمَعَ وَقَصَرَ إلَّا أَهْلُهَا كَمِنًى وَعَرَفَةَ",
    regle_pratique: "À Mouzdalifa, prie le maghrib en trois rakʿas, puis le ʿishāʾ en deux. C'est une sunna, même si tu habites La Mecque. Seuls les habitants de Mouzdalifa font le ʿishāʾ en quatre ; mais ils réunissent les deux prières, eux aussi.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "Ces passages n'indiquent aucune réparation."
    },
    explication: "Un habitant de La Mecque est à quelques heures de chez lui. Pourtant, il raccourcit, comme s'il avait traversé la mer. Pourquoi ? Pas à cause de la distance : à cause du Prophète, qui l'a fait ici, et des siens qui l'ont fait avec lui. Le pèlerinage est un voyage à part. Une seule exception, et elle est pleine de bon sens : on ne raccourcit pas dans sa propre maison. L'homme de Mouzdalifa prie complet à Mouzdalifa, celui de ʿArafa à ʿArafa, celui de Minā à Minā. Mais dès qu'ils changent de lieu, ils deviennent voyageurs comme toi. Et réunir les deux prières, cela vaut pour tous.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb)", avis: "Les gens de Minā prient complet à Minā, ceux de ʿArafa à ʿArafa ; tous les autres y raccourcissent.", statut: "non_precise" },
      { auteur: "at-Tawḍīḥ (par al-Ḥaṭṭāb)", avis: "La règle : les gens de chaque lieu prient complet chez eux, et raccourcissent dans les autres lieux du pèlerinage.", statut: "non_precise" },
      { auteur: "Ibn Hāroūn (par al-Ḥaṭṭāb)", avis: "Si l'imam est du lieu, il prie complet, et les gens avec lui.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : tous les pèlerins réunissent, « اسْتِنَانًا », et raccourcissent, sauf les gens de Mouzdalifa, « فَيُتِمُّونَ », qui prient complet (al-Dardīr). L'exception ne porte que sur le raccourcissement (al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb : à lire Khalīl, on croirait que les habitants ne réunissent pas non plus ; en réalité, ils réunissent.",
    tanbihat: [
      "Celui qui part en pèlerinage depuis La Mecque raccourcit à Minā, à ʿArafa et à Mouzdalifa, qu'il soit de la ville ou qu'il y séjourne (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Dasūqī reproche à al-Ḥaṭṭāb d'avoir dispensé les habitants de réunir. Le texte de Mawāhib que nous lisons (569/1229) donne cela comme l'apparence de la phrase, puis dit le contraire : « فَإِنَّهُمْ يُجْمِعُونَ »."
    ],
    exemple: "Bilal est chauffeur à La Mecque. Il a emmené tout le monde, il a porté les sacs, il a trouvé la place. Quand l'imam se lève après les deux rakʿas du ʿishāʾ, il reste assis, embêté. « Moi, j'habite à côté, murmure-t-il à Océane. Je dois en ajouter deux, non ? » « Tu habites ici ? À Mouzdalifa même ? » « Non, à La Mecque. » « Alors c'est comme nous. Deux. » Il sourit, un peu perdu. Il a fait cette route mille fois, pour le travail, la radio à fond. Ce soir, pour la première fois, il est en voyage.",
    erreurs_frequentes: [
      "Raccourcir le maghrib : il reste toujours à trois rakʿas.",
      "Croire qu'un habitant de La Mecque doit prier complet à Mouzdalifa."
    ],
    termes: [
      { ar: "قَصْرُ الصَّلَاةِ", translit: "qasrou s-salât", def: "Raccourcissement de la prière : prier deux unités au lieu de quatre en voyage." },
      { ar: "جَمْعُ تَأْخِيرٍ", translit: "jamʿou ta'khîr", def: "Réunion retardée : prier la première prière à l'heure de la seconde." },
      { ar: "الْعِشَاءَانِ", translit: "al-ʿichâ'ân", def: "Les deux prières du soir : le maghrib et le ʿishāʾ." }
    ],
    quiz: [
      { q: "À Mouzdalifa, combien de rakʿas pour le ʿishāʾ ?", choix: ["Deux, sauf pour les habitants du lieu", "Trois", "Quatre pour tous", "Une"], bonne: 0, explication: "« وَقَصَرَ الْعِشَاءَ إلَّا أَهْلُهَا » (al-Dardīr)." },
      { q: "Les habitants de Mouzdalifa réunissent-ils les deux prières ?", choix: ["Non, jamais", "Oui, mais sans raccourcir", "Oui, et ils raccourcissent", "Seulement les hommes"], bonne: 1, explication: "« أَنَّ أَهْلَهَا يَجْمَعُونَ وَيُتِمُّونَ » (al-Dasūqī)." },
      { q: "Mise en situation : Bilal habite La Mecque et fait son pèlerinage. À Mouzdalifa, il prie le ʿishāʾ :", choix: ["En quatre rakʿas", "Le lendemain", "En deux rakʿas", "En trois rakʿas"], bonne: 2, explication: "« أَنَّ أَهْلَ كُلِّ مَوْضِعٍ يُتِمُّونَ بِهِ وَيَقْصُرُونَ فِيمَا عَدَاهُ » (Bahrām, par al-Ḥaṭṭāb) : on ne prie complet que dans son propre lieu." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "120–125" },
    alertes: [
      "Mawāhib écrit « وَجَمْعٌ وَقَصْرٌ إلَّا لِأَهْلِهَا », al-Mawwāq « إلَّا لِأَهْلِهَا », al-Kharashī et ʿUlaysh « أَهْلَهَا ». Même sens (n° 2379).",
      "Texte de Mawāhib (569/1229–1230) : un avis de certains anciens y est cité deux fois, une fois avec « يُتِمُّونَ » (« tous prient complet »), une fois avec « يَقْصُرُونَ » (« tous raccourcissent »). Nous n'avons pas pu trancher ; la fiche ne s'en sert pas (n° 2414).",
      "Al-Ḥaṭṭāb consacre plusieurs pages au retour de Minā vers La Mecque : ce point n'est pas traité ici.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 44 (Shamela 21604, page 594) ; témoins : al-Kharashī et al-ʿAdawī (91/686–687) ; al-Mawwāq (21611/1214) ; ʿUlaysh (21614/798–799) ; at-Tawḍīḥ (14442/1093, 1102)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-390 */
]);
