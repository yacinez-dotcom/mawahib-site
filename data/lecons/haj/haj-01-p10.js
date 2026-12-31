/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 10 — v1.4
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p9.js — haj-01-11 (la nuit à Mouzdalifa), puis haj-01-12 (le jour de la fête).
   v1.0 : unité 390 — haj-01-11-01 à -04 (Mawāhib, t. 3, p. 119–125 ; al-Dardīr / al-Dasūqī, t. 2, p. 44)
          (2026-12-31) ; n° 2414 et 2415 ; témoins : al-Kharashī et al-ʿAdawī (91/686–687), al-Mawwāq (21611/1212–1214),
          ʿUlaysh (21614/798–799), at-Tawḍīḥ (14442/1093, 1102–1104).
   v1.1 : unité 391 — haj-01-11-05 à -12, et la synthèse haj-01-11-syn (Mawāhib, t. 3, p. 125 ; al-Dardīr / al-Dasūqī,
          t. 2, p. 44–45) (2026-12-31) ; n° 2416 à 2418 ; témoins : al-Kharashī et al-ʿAdawī (91/687), al-Mawwāq (21611/1214–1216),
          ʿUlaysh (21614/799–800), at-Tawḍīḥ (14442/1103–1106). Fin de la partie haj-01-11.
   v1.2 : unité 392 — haj-01-12-01 à -08 (Mawāhib, t. 3, p. 125–127 ; al-Dardīr / al-Dasūqī, t. 2, p. 45–46)
          (2026-12-31) ; n° 2419 et 2420 ; témoins : al-Kharashī et al-ʿAdawī (91/687–688), al-Mawwāq (21611/1216–1218),
          ʿUlaysh (21614/800–802), at-Tawḍīḥ (14442/1106–1107).
   v1.3 : unité 393 — haj-01-12-09 à -16 (Mawāhib, t. 3, p. 127–130 ; al-Dardīr / al-Dasūqī, t. 2, p. 46–47)
          (2026-12-31) ; n° 2421 à 2423 ; témoins : al-Kharashī et al-ʿAdawī (91/688–689), al-Mawwāq (21611/1218–1221),
          ʿUlaysh (21614/802–804), at-Tawḍīḥ (14442/1107–1111).
   v1.4 : unité 394 — haj-01-12-16 corrigée : al-Mawwāq (21611/1222) s'est corrigé lui-même ; page ajoutée aux fiches 15 et 16.
          Suite dans haj-01-p11.js. */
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
  },
  /* Unité 391 — haj-01-11-05 à -12 et synthèse : la fin de la nuit, le Monument sacré, Mouḥassir */
  {
    id: "haj-01-11-05",
    kitab: "haj", bab: "01", fasl: "11", ordre: 5,
    titre: "Celui qui ne peut pas suivre les autres les prie en route, à la nuit tombée",
    titre_ar: "وَإِنْ عَجَزَ فَبَعْدَ الشَّفَقِ إنْ نَفَرَ مَعَ الْإِمَامِ",
    objectif: "Savoir prier ce soir-là quand on n'arrive pas à suivre les autres.",
    matn: "وَإِنْ عَجَزَ فَبَعْدَ الشَّفَقِ إنْ نَفَرَ مَعَ الْإِمَامِ",
    regle_pratique: "Tu étais à ʿArafa avec tout le monde, mais tu n'arrives pas à suivre : tu es faible, malade, ou ta monture est épuisée. Attends que la nuit soit bien tombée, puis prie le maghrib et le ʿishāʾ ensemble, là où tu es.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "Ces passages n'indiquent aucune réparation."
    },
    explication: "La règle de ce soir, c'est Mouzdalifa. Mais une règle n'est pas un piège. Si tes jambes ne suivent plus, si l'âne s'est couché au milieu du chemin, on ne te demande pas l'impossible. On te demande une seule chose : attendre que la lueur rouge ait quitté le ciel. Pourquoi ne pas prier le maghrib tout de suite, alors ? Un savant répond : parce que tu restes l'un d'eux. Tu étais debout avec les autres, cet après-midi ; ce soir, tu pries comme eux, à la même heure, simplement ailleurs. Tu as perdu le groupe, pas ta place dedans.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Celui qui a un empêchement, lui ou sa monture, attend la fin de la lueur rouge, puis réunit les deux prières là où il est, et cela suffit.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Retarder ainsi le maghrib est une facilité qui a rang de sunna, pour celui qui s'est tenu à ʿArafa avec les gens.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il réunit les deux prières « فِي أَيِّ مَحَلٍّ كَانَ وَلَوْ فِي غَيْرِ مُزْدَلِفَةَ », où qu'il soit, même hors de Mouzdalifa (al-Dardīr). La condition est d'avoir été à ʿArafa avec l'imam, et non d'en être parti avec lui (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui traîne sans raison réunit aussi les deux prières, mais seulement à Mouzdalifa (ʿUlaysh)."
    ],
    divergences: [
      "Khalīl écrit « s'il est parti avec l'imam » ; al-Dardīr, al-Dasūqī, al-Kharashī et ʿUlaysh corrigent : « s'il s'est tenu à ʿArafa avec l'imam »."
    ],
    exemple: "« Continuez sans moi », dit Virgile. Il est assis sur une pierre, une chaussure à la main, le talon en sang. Aude s'assoit à côté de lui. « Non. » Le flot des gens les contourne, comme l'eau autour d'un rocher. Le ciel passe du rouge au violet, du violet au noir. « On n'y sera jamais pour la prière. » « On n'a pas besoin d'y être. Pas toi. » Elle lève les yeux, elle attend encore un peu, jusqu'à la dernière trace de lumière. Puis elle étale son écharpe sur les cailloux. Le maghrib. Le ʿishāʾ. Ils se relèvent, et Virgile essaie un pas. « Ça va mieux. » Il ment, mais il sourit.",
    erreurs_frequentes: [
      "S'épuiser ou se mettre en danger pour prier absolument à Mouzdalifa.",
      "Prier le ʿishāʾ avant que la nuit soit tombée."
    ],
    termes: [
      { ar: "شَفَق", translit: "chafaq", def: "Crépuscule : la lueur rouge qui reste à l'horizon après le coucher du soleil." },
      { ar: "جَمْعُ تَأْخِيرٍ", translit: "jamʿou ta'khîr", def: "Réunion retardée : prier la première prière à l'heure de la seconde." }
    ],
    quiz: [
      { q: "Celui qui ne peut pas suivre les autres prie les deux prières du soir :", choix: ["Le lendemain", "Là où il est, une fois la nuit tombée", "À ʿArafa, avant le coucher", "Il en est dispensé"], bonne: 1, explication: "« ثُمَّ يَجْمَعُ بَيْنَهُمَا حَيْثُ كَانَ وَيُجْزِيهِ » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Qu'attend-on avant de prier ?", choix: ["Que la lueur rouge ait disparu", "Le lever de la lune", "Minuit", "L'aube"], bonne: 0, explication: "« فَبَعْدَ الشَّفَقِ » (Khalīl)." },
      { q: "Mise en situation : Virgile, blessé au pied, voit la nuit tomber loin de Mouzdalifa. Que lui dis-tu ?", choix: ["« Ne prie pas ce soir »", "« Retourne à ʿArafa »", "« Tu dois une bête »", "« Prie ici les deux prières, à la suite »"], bonne: 3, explication: "« يَجْمَعُ فِي أَيِّ مَحَلٍّ كَانَ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "125" },
    alertes: [
      "ʿUlaysh écrit « وَإِنْ نَفَرَ » (« même s'il est parti avec l'imam ») ; nous gardons « إنْ نَفَرَ », « s'il est parti » (n° 2380). Le sens change.",
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr, al-Dasūqī et al-Mawwāq. La page indiquée est celle où ces mots prendraient place.",
      "Ces textes parlent de la faiblesse de la personne ou de sa monture. Ils ne parlent pas des embouteillages.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 44–45 (Shamela 21604, pages 594–595) ; témoins : al-Kharashī et al-ʿAdawī (91/687) ; al-Mawwāq (21611/1214–1215) ; ʿUlaysh (21614/799) ; at-Tawḍīḥ (14442/1104)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-11-06",
    kitab: "haj", bab: "01", fasl: "11", ordre: 6,
    titre: "Celui qui n'était pas à ʿArafa avec l'imam prie chacune à son heure",
    titre_ar: "وَإِلَّا فَكُلٌّ لِوَقْتِهِ",
    objectif: "Savoir prier le soir quand on est arrivé à ʿArafa en retard.",
    matn: "وَإِلَّا فَكُلٌّ لِوَقْتِهِ",
    regle_pratique: "Tu es arrivé à ʿArafa trop tard, après le départ de l'imam ? Ton pilier compte, mais tu ne réunis pas les prières du soir : prie le maghrib à son heure, et le ʿishāʾ à la sienne.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Ces passages ne le précisent pas."
    },
    explication: "Réunir les prières, ce soir-là, c'est un cadeau. Mais un cadeau pour ceux qui étaient là. Celui qui arrive à ʿArafa quand la plaine se vide, seul, essoufflé, a bien son pilier, Dieu merci ; pour ses prières, en revanche, il redevient quelqu'un comme tout le monde. Al-Ḥaṭṭāb cite une raison très concrète : à cette heure-là, il n'est pas encore sûr d'arriver ! Si un obstacle le retient et qu'il manque son pèlerinage, il aura retardé son maghrib pour rien. Alors on ne parie pas avec la prière. Certains savants étaient plus souples : s'il peut atteindre Mouzdalifa avant le tiers de la nuit, qu'il les réunisse.",
    aqwal: [
      { auteur: "al-Moudawwana (par Ibn ʿArafa, cité par al-Ḥaṭṭāb)", avis: "Celui qui s'est tenu à ʿArafa après l'imam ne réunit pas.", statut: "non_precise" },
      { auteur: "Ibn al-Mawwāz (at-Tawḍīḥ)", avis: "Il prie chaque prière à son heure : réunir n'est prévu que pour celui qui était avec l'imam.", statut: "non_precise" },
      { auteur: "al-Kharashī", avis: "Chaque prière à son heure.", statut: "mashhur" },
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "S'il espère être à Mouzdalifa avant le tiers de la nuit, il attend d'y être pour les réunir.", statut: "non_precise" },
      { auteur: "Mālik (at-Tawḍīḥ)", avis: "Il les réunit dans tous les cas, comme les autres.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَكُلٌّ مِنْ الْفَرْضَيْنِ يُصَلَّى لِوَقْتِهِ… مِنْ غَيْرِ جَمْعٍ », chacune à son heure, sans les réunir (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Il en va de même pour le ẓuhr et l'ʿasr : celui qui quitte La Mecque à midi pour ʿArafa ne les réunit pas avant de partir (Sanad, par al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Vingt heures. Le taxi de Blandine a crevé deux fois. Devant elle, sur la route, des phares, des phares, des phares : tout le monde quitte ʿArafa, et elle, elle y entre. À contre-courant. Le soleil est couché depuis longtemps. « Vous avez prié ? » demande le chauffeur. « J'allais attendre Mouzdalifa, comme les autres. » Il ralentit. « Les autres étaient là à midi. Vous, vous n'y êtes même pas encore. » Elle regarde l'heure, le noir dehors, la route bouchée. Il se gare sur le côté. Trois rakʿas, vite et bien, entre deux coups de klaxon. Puis ils repartent, et la plaine s'ouvre enfin devant elle.",
    erreurs_frequentes: [
      "Retarder le maghrib jusqu'à Mouzdalifa alors qu'on n'est pas encore arrivé à ʿArafa.",
      "Croire que son pèlerinage est perdu parce qu'on est arrivé la nuit."
    ],
    termes: [
      { ar: "الْوَقْتُ الْمُخْتَارُ", translit: "al-waqtou l-moukhtâr", def: "Le temps « choisi » d'une prière, par opposition au temps de nécessité (al-waqt ad-darourî) qui le suit." },
      { ar: "الْوُقُوفُ بِعَرَفَةَ", translit: "al-wouqoûfou bi-ʿarafa", def: "Fait de se tenir à ʿArafa au moment fixé : sans cela, pas de pèlerinage." }
    ],
    quiz: [
      { q: "Arrivé à ʿArafa après le départ de l'imam, comment prie-t-on le soir ?", choix: ["On réunit à Mouzdalifa", "On ne prie pas", "Chaque prière à son heure", "On réunit à midi"], bonne: 2, explication: "« وَإِلَّا فَكُلٌّ لِوَقْتِهِ » (Khalīl)." },
      { q: "Pourquoi ne réunit-il pas ?", choix: ["Parce qu'il est en faute", "Parce qu'il doit une bête", "Parce qu'il fait nuit", "Parce que réunir est prévu pour ceux qui étaient à ʿArafa avec l'imam"], bonne: 3, explication: "« لِأَنَّ الْجَمْعَ إنَّمَا شُرِعَ لِمَنْ وَقَفَ مَعَ الْإِمَامِ » (al-Kharashī)." },
      { q: "Mise en situation : le soleil est couché, et Blandine est encore en route vers ʿArafa. Son maghrib ?", choix: ["Elle attend Mouzdalifa", "Elle le prie maintenant, à son heure", "Elle le prie le lendemain", "Elle le remplace par une aumône"], bonne: 1, explication: "« فَإِنَّهُ يُصَلِّي الصَّلَاةَ لِوَقْتِهَا » (Mālik, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "125" },
    alertes: [
      "Al-Dardīr imprime dans le texte de Khalīl des mots de son propre commentaire, « يَقِفْ مَعَهُ » ; nous gardons « وَإِلَّا فَكُلٌّ لِوَقْتِهِ ». Même sens (n° 2381).",
      "Si l'heure du ʿishāʾ presse et que ʿArafa n'est pas encore atteinte, voir haj-01-07-07.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 45 (Shamela 21604, page 595) ; témoins : al-Kharashī (91/687) ; al-Mawwāq (21611/1215) ; ʿUlaysh (21614/799) ; at-Tawḍīḥ (14442/1103–1104)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-11-07",
    kitab: "haj", bab: "01", fasl: "11", ordre: 7,
    titre: "Celles que l'on a priées avant d'arriver, on les refait",
    titre_ar: "وَإِنْ قُدِّمَتَا عَلَيْهِ أَعَادَهُمَا",
    objectif: "Savoir que faire si l'on a prié trop tôt, ce soir-là.",
    matn: "وَإِنْ قُدِّمَتَا عَلَيْهِ أَعَادَهُمَا",
    regle_pratique: "Tu pouvais arriver à Mouzdalifa, mais tu as prié en route ? Refais les deux prières là-bas : c'est recommandé. Et si tu avais prié le ʿishāʾ avant la nuit tombée, refais-le de toute façon : il ne compte pas.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Le ʿishāʾ prié avant son heure est nul : le refaire est obligatoire."
    },
    explication: "Deux erreurs se ressemblent, et ne pèsent pas pareil. La première : tu as prié au bon moment, mais au mauvais endroit. Tes prières sont valables. Seulement, tu es passé à côté de quelque chose de beau, alors on te propose de recommencer là-bas. La seconde : tu as prié le ʿishāʾ quand le ciel était encore rouge. Là, ce n'est plus une question de beauté. Son heure n'était pas arrivée. C'est comme rompre son jeûne une heure avant le coucher : l'intention est bonne, mais l'heure n'y est pas. Ce ʿishāʾ, on le refait, même le lendemain, même des mois plus tard.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Le maghrib prié avant l'heure de la réunion se refait, tant que son temps n'est pas passé.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "Il se refait toujours, même après son temps.", statut: "non_precise" },
      { auteur: "Ashhab (at-Tawḍīḥ)", avis: "Le maghrib ne se refait pas : il a été prié à son heure, et réunir n'est qu'une facilité.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : prier les deux après la lueur rouge mais avant Mouzdalifa, « أَعَادَهُمَا… نَدْبًا », on les refait, de préférence. Avant la fin de la lueur rouge : le ʿishāʾ, « وُجُوبًا لِبُطْلَانِهَا », obligatoirement, car il est nul ; le maghrib, de préférence, si son temps dure encore (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb : le ʿishāʾ prié avant la fin de la lueur rouge se refait toujours, sauf selon un récit rapporté d'Ashhab.",
    tanbihat: [
      "Tout cela concerne celui qui devait réunir à Mouzdalifa : il était à ʿArafa avec l'imam et avançait avec les gens (al-Dasūqī). Celui qui ne pouvait pas suivre n'a rien à refaire (fiche 05)."
    ],
    divergences: [
      "Le petit mot « عَلَيْهِ » peut désigner l'arrêt à Mouzdalifa ou la lueur rouge. Al-Ḥaṭṭāb, al-Dasūqī et al-ʿAdawī retiennent l'arrêt à Mouzdalifa."
    ],
    exemple: "Titouan est fier de lui. « Moi, j'ai déjà tout prié ! Au bord de la route, le maghrib et le ʿishāʾ, d'un coup. » Il se frotte les mains, prêt à dîner. Urielle ne dit rien. Elle demande seulement : « À quelle heure ? » « Juste après le coucher. » « Le ciel était encore rouge ? » Il réfléchit. Il revoit la crête, la bande orange, la photo qu'il a prise. Il sort son téléphone, il regarde la photo. Son sourire tombe. « Très rouge. » Derrière eux, l'appel s'élève. Urielle lui fait une place dans le rang. « Alors tu arrives juste à temps. »",
    erreurs_frequentes: [
      "Prier le ʿishāʾ dès le coucher du soleil pour être tranquille.",
      "Croire que l'on doit une bête pour avoir prié en route."
    ],
    termes: [
      { ar: "شَفَق", translit: "chafaq", def: "Crépuscule : la lueur rouge qui reste à l'horizon après le coucher du soleil." },
      { ar: "الإِعَادَةُ فِي الوَقْتِ", translit: "al-iʿâdatou fî l-waqt", def: "Refaire la prière seulement tant que son temps n'est pas sorti." },
      { ar: "الإِعَادَةُ أَبَدًا", translit: "al-iʿâdatou abadan", def: "Refaire la prière même après la fin de son temps." }
    ],
    quiz: [
      { q: "Tu as prié les deux prières en route, la nuit tombée, alors que tu pouvais arriver. Que fais-tu à Mouzdalifa ?", choix: ["Tu les refais, de préférence", "Rien, jamais", "Tu offres une bête", "Tu jeûnes le lendemain"], bonne: 0, explication: "« أَعَادَهُمَا بِمَحَلِّ النُّزُولِ وَهُوَ مُزْدَلِفَةُ نَدْبًا » (al-Dardīr)." },
      { q: "Pourquoi le ʿishāʾ prié sous un ciel encore rouge ne compte-t-il pas ?", choix: ["Parce qu'on était en voyage", "Parce qu'on était seul", "Parce que son heure n'était pas arrivée", "Parce qu'il manquait l'imam"], bonne: 2, explication: "« لِكَوْنِهِ صَلَّاهَا قَبْلَ وَقْتِهَا » (at-Tawḍīḥ, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Titouan a prié le ʿishāʾ juste après le coucher du soleil. Que doit-il faire ?", choix: ["Rien", "Demander pardon seulement", "Refaire ʿArafa", "Refaire le ʿishāʾ : c'est obligatoire"], bonne: 3, explication: "« وَالْعِشَاءَ وُجُوبًا لِبُطْلَانِهَا » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "125" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 45 (Shamela 21604, page 595) ; témoins : al-Kharashī et al-ʿAdawī (91/687) ; al-Mawwāq (21611/1215) ; ʿUlaysh (21614/799) ; at-Tawḍīḥ (14442/1104)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-11-08",
    kitab: "haj", bab: "01", fasl: "11", ordre: 8,
    titre: "Repartir après la prière de l'aube, quand il fait encore sombre",
    titre_ar: "وَارْتِحَالُهُ بَعْدَ الصُّبْحِ مُغَلِّسًا",
    objectif: "Savoir quand se mettre en route, le matin de la fête.",
    matn: "وَارْتِحَالُهُ بَعْدَ الصُّبْحِ مُغَلِّسًا",
    regle_pratique: "À Mouzdalifa, prie le ṣoubḥ dès que l'aube paraît, puis va tout de suite au Monument sacré, quand il fait encore sombre. C'est recommandé. Les femmes et les enfants peuvent partir plus tôt.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Ces passages n'indiquent aucune réparation."
    },
    explication: "Les autres jours, on prie, puis on traîne un peu, on boit quelque chose de chaud. Pas ce matin. Ce matin, la prière se fait au tout premier trait de lumière, et tes affaires sont déjà prêtes. Pourquoi cette hâte ? Parce qu'il existe, entre la prière de l'aube et le vrai jour, une petite fenêtre. Quelques minutes de pénombre où l'on se tient devant Dieu, au Monument sacré. Quand il fera clair, elle se refermera. Alors on se lève, on prie, on marche. Ce n'est pas encore le départ pour Minā : c'est un pas de plus, dans le noir, vers l'endroit où l'on va demander.",
    aqwal: [
      { auteur: "al-Kāfī (par al-Mawwāq)", avis: "Le matin, on prie le ṣoubḥ dans la pénombre, on se tient un peu au Monument sacré, puis on va à Minā avant le lever du soleil.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé de partir « بَعْدَ صَلَاةِ الصُّبْحِ مُغَلِّسًا… أَيْ قَبْلَ حُصُولِ الضَّوْءِ », après la prière, avant qu'il fasse clair (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le Prophète a envoyé une de ses épouses en avant, la nuit : sans doute à cause de la foule, et parce que les femmes et les enfants avancent plus lentement (at-Tawḍīḥ)."
    ],
    divergences: [],
    exemple: "Olympe secoue l'épaule de Sacha. « Debout. » « Il fait nuit », proteste-t-il sous la couverture. « Justement. » Il s'assoit, les cheveux dressés, une marque de caillou sur la joue. Une ligne grise à l'est. L'appel. Ils prient épaule contre épaule, et l'on voit leur souffle dans l'air froid. Sacha tend déjà la main vers la thermos. Olympe la referme. « Après. » « Mais j'ai froid ! » « Moi aussi. Viens. » Elle marche devant, il la suit en grognant, il manque de tomber sur quelqu'un qui dort encore. Et puis il voit tous ces gens, dans la pénombre, les mains levées. Il ne grogne plus.",
    erreurs_frequentes: [
      "Se recoucher après le ṣoubḥ et se réveiller en plein jour.",
      "Prier le ṣoubḥ avant l'aube pour gagner du temps."
    ],
    termes: [
      { ar: "غَلَسٌ", translit: "ghalas", def: "La pénombre qui reste après l'aube, avant que le jour soit clair." },
      { ar: "الْمَشْعَرُ الْحَرَامُ", translit: "al-machʿarou l-harâm", def: "Lieu où le pèlerin fait halte le jour du sacrifice." }
    ],
    quiz: [
      { q: "Quand prie-t-on le ṣoubḥ à Mouzdalifa ?", choix: ["Avant l'aube", "Dès le début de son temps", "Au lever du soleil", "À Minā"], bonne: 1, explication: "« بَعْدَ صَلَاةِ الصُّبْحِ أَوَّلَ وَقْتِهَا » (al-Kharashī)." },
      { q: "Dans quelle lumière part-on vers le Monument sacré ?", choix: ["Quand il fait encore sombre", "En plein jour", "Au coucher", "Quand le soleil brûle"], bonne: 0, explication: "« أَيْ قَبْلَ حُصُولِ الضَّوْءِ » (al-Dardīr)." },
      { q: "Mise en situation : Olympe voyage avec trois jeunes enfants et craint la foule du matin. Peut-elle partir plus tôt ?", choix: ["Non, jamais", "Oui, contre une bête", "Oui, c'est permis", "Seulement après midi"], bonne: 2, explication: "« وَوَاسِعٌ لِلنِّسَاءِ وَالصِّبْيَانِ أَنْ يَتَقَدَّمُوا » (Ibn al-Ḥājib, dans at-Tawḍīḥ)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "125" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr, al-Kharashī et al-Mawwāq. La page indiquée est celle où ces mots prendraient place.",
      "Texte d'al-Kharashī (91/687) : « يَرْتَحِلُ قَبْلَ الْوُضُوءِ » (« il part avant ses ablutions ») ; lire « الضَّوْءِ », « avant la lumière » (al-Dardīr, 21604/595) (n° 2416). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 45 (Shamela 21604, page 595) ; témoins : al-Kharashī (91/687) ; al-Mawwāq (21611/1215–1216) ; ʿUlaysh (21614/799) ; at-Tawḍīḥ (14442/1105–1106)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-11-09",
    kitab: "haj", bab: "01", fasl: "11", ordre: 9,
    titre: "S'arrêter au Monument sacré pour invoquer Dieu, jusqu'à ce qu'il fasse clair",
    titre_ar: "وَوُقُوفُهُ بِالْمَشْعَرِ الْحَرَامِ يُكَبِّرُ وَيَدْعُو لِلْإِسْفَارِ",
    objectif: "Savoir ce que l'on fait au Monument sacré.",
    matn: "وَوُقُوفُهُ بِالْمَشْعَرِ الْحَرَامِ يُكَبِّرُ وَيَدْعُو لِلْإِسْفَارِ",
    regle_pratique: "Après le ṣoubḥ, arrête-toi au Monument sacré, à Mouzdalifa. Dis « Allâhou akbar », demande à Dieu pour toi et pour les autres, jusqu'à ce qu'il fasse clair. C'est une sunna. Tu ne peux pas t'approcher ? N'importe quel endroit de Mouzdalifa suffit.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "Rien : celui qui s'est arrêté à Mouzdalifa et part sans cette halte ne doit pas de bête."
    },
    explication: "Bien avant l'islam, un homme de La Mecque, Qouṣayy, avait bâti quelque chose à Mouzdalifa. Pour que les voyageurs qui descendaient de ʿArafa, la nuit, sachent où aller. Un repère dans le noir. C'est de cet endroit que l'on parle. Le nom s'est étendu : pour beaucoup, tout Mouzdalifa s'appelle ainsi, et c'est une bonne nouvelle, car on peut s'arrêter partout. Que dit-on ? Ce qu'on a dit la veille à ʿArafa. Les mêmes mots, la même humilité, mais avec le froid, la fatigue, et la fête qui commence. Un « Allâhou akbar », une demande : l'un des deux suffit déjà.",
    aqwal: [
      { auteur: "Ibn Rouchd (par ʿUlaysh)", avis: "Cette halte fait partie des rites du pèlerinage et de ses sunnas.", statut: "non_precise" },
      { auteur: "al-Qalchānī (par ʿUlaysh)", avis: "C'est une sunna.", statut: "mashhur" },
      { auteur: "Ibn al-Mājishoūn (par al-Dasūqī)", avis: "C'est une obligation.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (at-Tawḍīḥ)", avis: "Tout Mouzdalifa convient, sauf la vallée de Mouḥassir ; on lève les mains, on demande, on répète « lâ ilâha illâ Llâh » et « Allâhou akbar ».", statut: "non_precise" }
    ],
    muatamad: "Confirmé, contre la lettre de Khalīl, qui le compte parmi les gestes recommandés : « وَالْمُعْتَمَدُ أَنَّ الْوُقُوفَ بِالْمَشْعَرِ الْحَرَامِ سُنَّةٌ », c'est une sunna (al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb : s'arrêter n'importe où à Mouzdalifa suffit ; près de la construction, c'est mieux.",
    tanbihat: [
      "L'invocation ou « Allâhou akbar » : l'un des deux suffit pour avoir accompli ce geste (al-Ujhūrī, par al-Dasūqī)."
    ],
    divergences: [
      "Jusqu'à quand ? Jusqu'à ce qu'il fasse clair, pour Khalīl et la Mawwāziyya ; al-Moudawwana dit de partir avant (at-Tawḍīḥ, par al-Ḥaṭṭāb)."
    ],
    exemple: "« C'est là-bas », montre Morgane. Là-bas, c'est un mur de dos. Des milliers de dos. Marius s'élance. Il fait dix mètres en dix minutes, on lui marche sur le pied, il marche sur celui d'un autre. Le ciel pâlit. Il se retourne, affolé : « On va rater le moment ! » Morgane n'a pas bougé. Elle est exactement là où il l'a laissée, les mains levées, les lèvres qui remuent. Il revient vers elle, en jouant des coudes, vexé. « Ici, ça compte ? » Elle hoche la tête sans s'arrêter. Alors il lève les mains, lui aussi. « Allâhou akbar. » Il reste encore un peu de nuit.",
    erreurs_frequentes: [
      "Pousser les gens pour atteindre un endroit précis, alors que tout Mouzdalifa convient.",
      "Filer à Minā dès la prière finie, sans invoquer Dieu."
    ],
    termes: [
      { ar: "الْمَشْعَرُ الْحَرَامُ", translit: "al-machʿarou l-harâm", def: "Lieu où le pèlerin fait halte le jour du sacrifice." },
      { ar: "إِسْفَار", translit: "isfâr", def: "Clarté de l'aube, quand le jour commence à paraître." },
      { ar: "تَكْبِير", translit: "takbîr", def: "Dire « Allâhou akbar » (Dieu est plus grand)." }
    ],
    quiz: [
      { q: "Quel est le statut de cette halte, selon l'avis retenu ?", choix: ["Un pilier", "Interdit", "Permis, sans plus", "Une sunna"], bonne: 3, explication: "« سُنَّةٌ كَمَا قَالَ ابْنُ رُشْدٍ » (al-Dasūqī)." },
      { q: "Que fait-on pendant cette halte ?", choix: ["On jette des cailloux", "On dit « Allâhou akbar » et on invoque Dieu", "On se rase", "On tourne autour du bâtiment"], bonne: 1, explication: "« يُكَبِّرُ وَيَدْعُو لِلْإِسْفَارِ » (Khalīl)." },
      { q: "Mise en situation : la foule empêche Marius d'approcher. Que fait-il ?", choix: ["Il s'arrête là où il est, à Mouzdalifa", "Il pousse", "Il renonce et doit une bête", "Il attend midi"], bonne: 0, explication: "« وَالْوُقُوفُ فِي أَيِّ جُزْءٍ مِنْ الْمُزْدَلِفَةِ يُجْزِي » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "125" },
    alertes: [
      "Mawāhib et al-Mawwāq écrivent « بِالْمَشْعَرِ » sans « الْحَرَامِ » ; le Mukhtaṣar seul écrit « بالمشر ». Même lieu (n° 2382).",
      "Texte de Mawāhib (569/1234), citant al-Moudawwana : « وَلَكِنْ يَرْكَعُونَ قَبْلَ ذَلِكَ » (« ils s'inclinent avant ») ; lire « يَدْفَعُونَ », « ils partent avant » (at-Tawḍīḥ, 14442/1106) (n° 2417). Le sens change.",
      "Texte de ʿUlaysh (21614/800) : « مَحَلِّ الْعَشَائِرِ » (« le lieu des tribus ») ; lire « الشَّعَائِرِ », « le lieu des rites » (al-Dasūqī, al-Kharashī) (n° 2418). Le sens change.",
      "Ces textes parlent de la construction de leur époque. Sur place, on suit les limites affichées de Mouzdalifa.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 45 (Shamela 21604, page 595) ; témoins : al-Kharashī et al-ʿAdawī (91/687) ; al-Mawwāq (21611/1216) ; ʿUlaysh (21614/800) ; at-Tawḍīḥ (14442/1104–1106)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-11-10",
    kitab: "haj", bab: "01", fasl: "11", ordre: 10,
    titre: "Tourné vers la Kaʿba",
    titre_ar: "وَاسْتِقْبَالُهُ بِهِ",
    objectif: "Savoir de quel côté se tourner au Monument sacré.",
    matn: "وَاسْتِقْبَالُهُ بِهِ",
    regle_pratique: "Pendant cette halte, tourne-toi vers la Kaʿba, comme pour prier. Si tu es près du Monument sacré, garde-le à ta gauche. C'est recommandé.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien."
    },
    explication: "On pourrait croire qu'il faut regarder le Monument. C'est lui qu'on est venu voir, non ? Eh bien, non. On lui montre l'épaule gauche, et on regarde ailleurs, vers la Kaʿba, que l'on ne voit pas encore. C'est un joli détail, et il dit beaucoup. Aucun lieu du pèlerinage n'est là pour lui-même. ʿArafa, Mouzdalifa, Minā : tous regardent dans la même direction. Al-Kharashī ajoute les mains : on les lève un peu, sans les lancer vers le ciel. Tu ne sais plus où est la Kaʿba, dans cette pénombre ? Regarde les autres. Pour une fois, tout le monde est tourné du même côté.",
    aqwal: [
      { auteur: "Saḥnoūn (par al-Mawwāq)", avis: "Pendant cette halte, ton visage est tourné vers la Kaʿba.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé de se tourner vers la qibla, « جَاعِلًا لَهُ عَلَى يَسَارِهِ », le Monument sacré à sa gauche (al-Dardīr, al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb dit aussi de garder la construction à sa gauche.",
    tanbihat: [
      "On lève les mains légèrement en invoquant Dieu (al-Kharashī)."
    ],
    divergences: [],
    exemple: "Fleur filme. Le Monument, la foule, le ciel gris, encore le Monument. Elle tourne lentement sur elle-même pour tout prendre. Et dans l'écran, elle voit une chose étrange : tous les visages la regardent. Non. Ils regardent derrière elle. Elle baisse le téléphone. Ronan, à côté, la prend doucement par les épaules et la fait pivoter. « Par là. » « Mais il n'y a rien, par là ! » « Il y a la Kaʿba. » Elle fixe la crête noire, au loin. Elle range l'appareil dans sa poche. Quand elle lève les mains, elle n'a plus rien entre elle et ce qu'elle cherche.",
    erreurs_frequentes: [
      "Se tourner vers le Monument sacré comme si c'était lui la direction de la prière.",
      "Passer ces quelques minutes à filmer."
    ],
    termes: [
      { ar: "قِبْلَة", translit: "qibla", def: "Direction de la prière (vers la Kaʿba)." },
      { ar: "الْمَشْعَرُ الْحَرَامُ", translit: "al-machʿarou l-harâm", def: "Lieu où le pèlerin fait halte le jour du sacrifice." }
    ],
    quiz: [
      { q: "Vers quoi se tourne-t-on pendant la halte ?", choix: ["Vers ʿArafa", "Vers le soleil levant", "Vers la Kaʿba", "Vers le Monument sacré"], bonne: 2, explication: "« نُدِبَ اسْتِقْبَالُ الْوَاقِفِ عِنْدَهُ لِلْقِبْلَةِ » (al-Dasūqī)." },
      { q: "Où se trouve alors le Monument sacré ?", choix: ["À ta gauche", "À ta droite", "Devant toi", "Au-dessus de toi"], bonne: 0, explication: "« جَاعِلًا لَهُ عَلَى يَسَارِهِ » (al-Dardīr)." },
      { q: "Mise en situation : loin du Monument, dans la pénombre, Fleur ne le voit pas. Que fait-elle ?", choix: ["Elle abandonne la halte", "Elle se tourne vers la Kaʿba et invoque Dieu", "Elle attend le soleil", "Elle revient sur ses pas"], bonne: 1, explication: "S'arrêter n'importe où à Mouzdalifa suffit (al-Ḥaṭṭāb), « مُسْتَقْبِلَ الْقِبْلَةِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "125" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots sous ce titre : la fiche s'appuie surtout sur al-Dardīr, al-Dasūqī et al-Kharashī. La page indiquée est celle où ces mots prendraient place.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 45 (Shamela 21604, page 595) ; témoins : al-Kharashī et al-ʿAdawī (91/687) ; al-Mawwāq (21611/1216) ; ʿUlaysh (21614/800) ; at-Tawḍīḥ (14442/1106)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-11-11",
    kitab: "haj", bab: "01", fasl: "11", ordre: 11,
    titre: "Pas après, ni avant la prière de l'aube",
    titre_ar: "وَلَا وُقُوفَ بَعْدَهُ وَلَا قَبْلَ الصُّبْحِ",
    objectif: "Savoir quand la halte au Monument sacré n'a plus de sens.",
    matn: "وَلَا وُقُوفَ بَعْدَهُ وَلَا قَبْلَ الصُّبْحِ",
    regle_pratique: "La halte au Monument sacré se fait entre la prière du ṣoubḥ et la pleine clarté. Avant la prière, elle ne compte pas. Une fois qu'il fait clair, pars : rester jusqu'au lever du soleil est déconseillé.",
    qualification: {
      hukm: "makruh",
      nature: "adab",
      effet_si_omis: "Rester jusqu'au lever du soleil est mal agir, mais ne coûte aucune bête."
    },
    explication: "Avant l'islam, on attendait ici le lever du soleil. On ne partait pas avant de l'avoir vu. Le Prophète a changé cela : on part quand il fait clair, sans attendre. Deux portes, donc. La première s'ouvre avec la prière de l'aube ; celui qui fait sa halte avant de prier est comme quelqu'un qui n'en a pas fait. La seconde se ferme avec la clarté. Et si l'imam traîne ? Tu l'attends tant qu'il fait encore sombre, car c'est à lui de juger. Mais s'il fait grand jour et qu'il est toujours là, on part, et on le laisse. On suit un chef dans son choix, pas dans son erreur.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "Faire halte après l'aube mais avant de prier le ṣoubḥ, c'est comme ne pas l'avoir faite.", statut: "non_precise" },
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb)", avis: "S'il fait clair et que l'imam n'est pas parti, les gens partent et le laissent.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Tarder jusqu'au lever du soleil est déconseillé, sans désaccord ; celui qui le fait agit mal, mais ne doit pas de bête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : pas de halte après la pleine clarté, ni avant la prière du ṣoubḥ, « بَلْ يُكْرَهُ », c'est même déconseillé (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "L'homme part de préférence avec l'imam, pas avant lui (at-Tawḍīḥ)."
    ],
    divergences: [
      "« Pas après » peut aussi se lire : pas après le départ de l'imam. Al-Kharashī préfère cette lecture ; al-Dardīr retient la clarté."
    ],
    exemple: "Gwenaël veut voir le soleil se lever. Il a trouvé un rocher parfait, il a posé son sac, il a croisé les bras. « Un quart d'heure, pas plus. Tu imagines la photo ? » Autour d'eux, la plaine se vide déjà. On distingue les visages, les couleurs, la poussière sur les sandales. Maëva resserre la sangle de son sac. « Il fait clair. » « Justement, c'est magnifique ! » « Autrefois, ils restaient tous pour le voir. Le Prophète, lui, est parti. » Gwenaël regarde l'horizon, qui rosit. Il soupire, il descend du rocher. Le soleil les rattrape en chemin, dans le dos, et leurs ombres partent devant eux.",
    erreurs_frequentes: [
      "Attendre le lever du soleil au Monument sacré.",
      "Faire sa halte la nuit, avant la prière, et partir aussitôt en croyant l'avoir faite."
    ],
    termes: [
      { ar: "إِسْفَار", translit: "isfâr", def: "Clarté de l'aube, quand le jour commence à paraître." },
      { ar: "الْمَشْعَرُ الْحَرَامُ", translit: "al-machʿarou l-harâm", def: "Lieu où le pèlerin fait halte le jour du sacrifice." }
    ],
    quiz: [
      { q: "Quand la halte commence-t-elle ?", choix: ["À minuit", "Au coucher", "Au lever du soleil", "Après la prière du ṣoubḥ"], bonne: 3, explication: "« وَلَا قَبْلَ الصُّبْحِ » (Khalīl), c'est-à-dire avant la prière du ṣoubḥ." },
      { q: "Pourquoi ne pas attendre le lever du soleil ?", choix: ["Parce qu'il fait trop chaud", "Parce que c'est ce que l'on faisait avant l'islam, et que le Prophète a fait autrement", "Parce que les cailloux manquent", "Parce que l'imam dort"], bonne: 1, explication: "« لِمُخَالَفَةِ الْمُشْرِكِينَ فَإِنَّهُمْ كَانُوا يَقِفُونَ لِطُلُوعِ الشَّمْسِ » (al-Kharashī)." },
      { q: "Mise en situation : il fait grand jour, et l'imam n'est toujours pas parti. Que fait Gwenaël ?", choix: ["Il attend l'imam", "Il se rendort", "Il part", "Il retourne à ʿArafa"], bonne: 2, explication: "« وَإِذَا أَسْفَرَ، وَلَمْ يَدْفَعْ الْإِمَامُ دَفَعَ النَّاسُ وَتَرَكُوهُ » (al-Moudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "125" },
    alertes: [
      "Les départs sont aujourd'hui souvent fixés par l'organisation du groupe. Ces textes n'en parlent pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 45 (Shamela 21604, page 595) ; témoins : al-Kharashī (91/687) ; al-Mawwāq (21611/1216) ; ʿUlaysh (21614/800) ; at-Tawḍīḥ (14442/1106)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-11-12",
    kitab: "haj", bab: "01", fasl: "11", ordre: 12,
    titre: "Presser l'allure dans la vallée de Mouḥassir",
    titre_ar: "وَإِسْرَاعٌ بِبَطْنِ مُحَسِّرٍ",
    objectif: "Savoir quoi faire en traversant la vallée de Mouḥassir.",
    matn: "وَإِسْرَاعٌ بِبَطْنِ مُحَسِّرٍ",
    regle_pratique: "Entre Mouzdalifa et Minā, il y a une petite vallée, Mouḥassir. Presse le pas pour la traverser, à l'aller comme au retour : c'est recommandé. Elle est courte. Si la foule t'en empêche, tu ne dois rien.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Ces passages n'indiquent aucune réparation."
    },
    explication: "Tout le chemin, on marche calmement. Et soudain, ici, on accélère. Pourquoi ? Parce que le Prophète l'a fait. D'accord, mais lui, pourquoi ? On a dit que c'était là que l'éléphant de l'armée venue détruire la Kaʿba s'était effondré, là que le châtiment était tombé ; et l'on ne s'attarde pas dans un tel endroit. L'histoire est belle. Seulement, al-ʿAdawī la conteste : cela s'est passé ailleurs, hors du territoire sacré. Et un autre savant, al-Fākihānī, avoue simplement : j'ai cherché la raison, je n'ai rien trouvé de sûr. Voilà. Parfois, on marche plus vite sans savoir pourquoi, seulement parce qu'il marchait plus vite.",
    aqwal: [
      { auteur: "Ibn al-Mawwāz (par al-Mawwāq)", avis: "On quitte le Monument sacré dans le calme, en répétant le nom de Dieu, et on presse le pas dans la vallée de Mouḥassir.", statut: "non_precise" },
      { auteur: "al-Fākihānī (par al-Ḥaṭṭāb)", avis: "Il n'a trouvé aucune explication sûre de ce geste.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé de se presser, « بِدَابَّةٍ، أَوْ مَشْيٍ ذَهَابًا وَإِيَابًا », sur sa monture ou à pied, à l'aller et au retour (al-Dardīr).",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, la vallée de Mouḥassir n'est pas dans Minā : elle est à sa limite.",
    tanbihat: [
      "La vallée est longue comme un jet de pierre (al-Dardīr, al-Kharashī)."
    ],
    divergences: [
      "Mouḥassir est à la limite de Minā (al-Ḥaṭṭāb), entre les deux sans être ni l'un ni l'autre (al-Kharashī), dans Minā (Ibn Nājī, par al-Ḥaṭṭāb), ou un peu dans chacun (par ʿUlaysh)."
    ],
    exemple: "« Pourquoi tout le monde trottine ? » demande Tatiana. Une seconde plus tôt, on avançait comme à un enterrement. Et maintenant, des grands-mères relèvent le bas de leur robe, un monsieur très digne serre son parapluie sous le bras et file. Dorian l'attrape par la main. « Mouḥassir ! Allez ! » Ils courent presque, ils rient, les sacs leur battent le dos. Cent pas, deux cents pas. Puis, d'un coup, tout le monde ralentit, un peu essoufflé, un peu décoiffé, l'air de rien. « C'était quoi ? » halète Tatiana. « Je ne sais pas, dit Dorian. Lui, il l'a fait. »",
    erreurs_frequentes: [
      "Courir en pleine foule et bousculer les gens.",
      "S'installer dans cette vallée pour se reposer.",
      "Raconter l'histoire de l'éléphant ici comme si elle était certaine."
    ],
    termes: [
      { ar: "مُحَسِّرٌ", translit: "mouhassir", def: "Mouḥassir : petite vallée entre Mouzdalifa et Minā." }
    ],
    quiz: [
      { q: "Que fait-on en traversant Mouḥassir ?", choix: ["On presse le pas", "On s'arrête pour prier", "On ramasse une bête", "On se tait"], bonne: 0, explication: "« وَإِسْرَاعٌ بِبَطْنِ مُحَسِّرٍ » (Khalīl)." },
      { q: "Est-ce sûrement là que l'éléphant s'est effondré ?", choix: ["Oui, tous le disent", "Oui, d'après le Coran", "Non : c'était à Médine", "Non : al-ʿAdawī dit que c'était ailleurs"], bonne: 3, explication: "« الْحَقُّ أَنَّ قَضِيَّةَ الْفِيلِ لَمْ تَكُنْ بِوَادِي مُحَسِّرٍ » (al-ʿAdawī)." },
      { q: "Mise en situation : la vallée est noire de monde, et Tatiana ne peut avancer que pas à pas. Que doit-elle ?", choix: ["Une bête", "Attendre la nuit", "Rien : c'était seulement recommandé", "Refaire le trajet"], bonne: 2, explication: "Al-Dardīr : « وَنُدِبَ إسْرَاعٌ », se presser est recommandé, pas obligatoire." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "125" },
    alertes: [
      "La fiche haj-01-10-04 dit, d'après al-Dardīr, que Mouḥassir suit la même règle que Minā pour l'heure du départ. Cela ne dit pas qu'elle en fait partie.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 45 (Shamela 21604, page 595) ; témoins : al-Kharashī et al-ʿAdawī (91/687) ; al-Mawwāq (21611/1216) ; ʿUlaysh (21614/800) ; at-Tawḍīḥ (14442/1105–1106)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-11-syn",
    type: "synthese",
    kitab: "haj", bab: "01", fasl: "11",
    titre: "La nuit à Mouzdalifa",
    quiz: [
      { q: "Le soir de ʿArafa, où prie-t-on le maghrib et le ʿishāʾ ?", choix: ["Chez soi", "À Mouzdalifa, à la suite", "À ʿArafa", "À Minā"], bonne: 1, explication: "« وَصَلَاتُهُ بِمُزْدَلِفَةَ الْعِشَاءَيْنِ » (Khalīl). Fiches 01 et 04." },
      { q: "À Mouzdalifa, qu'est-ce qui est obligatoire ?", choix: ["Dormir jusqu'au matin", "Ramasser cent cailloux", "Voir le lever du soleil", "S'arrêter, au moins le temps de poser ses bagages"], bonne: 3, explication: "« وَإِنْ لَمْ يَنْزِلْ فَالدَّمُ » (Khalīl). Fiche 03." },
      { q: "Mise en situation : le vieil oncle de Dorian s'est arrêté à Mouzdalifa, a prié, puis repart avant l'aube. Que doit-il ?", choix: ["Rien", "Une bête", "Un jeûne", "Revenir"], bonne: 0, explication: "« إنْ نَزَلَ ثُمَّ دَفَعَ فَلَا دَمَ عَلَيْهِ » (al-Moudawwana, par al-Mawwāq). Fiche 02." },
      { q: "Celui qui est blessé et ne peut pas suivre les autres prie :", choix: ["Quand il guérit", "À l'aube", "Là où il est, la nuit tombée", "Avant le coucher"], bonne: 2, explication: "« وَإِنْ عَجَزَ فَبَعْدَ الشَّفَقِ » (Khalīl). Fiche 05." },
      { q: "Le ʿishāʾ prié pendant que le ciel est encore rouge :", choix: ["Compte double", "Compte s'il est court", "Compte en voyage", "Est à refaire, obligatoirement"], bonne: 3, explication: "« وُجُوبًا لِبُطْلَانِهَا » (al-Dardīr). Fiche 07." },
      { q: "Entre quels moments fait-on halte au Monument sacré ?", choix: ["Entre midi et le coucher", "Entre la prière du ṣoubḥ et la pleine clarté", "Entre le coucher et minuit", "Entre le lever du soleil et midi"], bonne: 1, explication: "« وَلَا وُقُوفَ بَعْدَهُ وَلَا قَبْلَ الصُّبْحِ » (Khalīl). Fiches 08, 09 et 11." },
      { q: "Pendant cette halte, on est tourné :", choix: ["Vers le Monument", "Vers Minā", "Vers la Kaʿba", "Vers l'imam"], bonne: 2, explication: "« وَاسْتِقْبَالُهُ بِهِ » (Khalīl) : la qibla. Fiche 10." },
      { q: "Mise en situation : tu arrives dans la vallée de Mouḥassir, et la voie est libre. Que fais-tu ?", choix: ["Tu presses le pas", "Tu t'arrêtes pour déjeuner", "Tu fais demi-tour", "Tu pries deux rakʿas"], bonne: 0, explication: "« وَإِسْرَاعٌ بِبَطْنِ مُحَسِّرٍ » (Khalīl). Fiche 12." }
    ],
    verification: "verifie"
  },
  /* Unité 392 — haj-01-12-01 à -08 : les cailloux de la grande stèle, la petite sortie, la bête */
  {
    id: "haj-01-12-01",
    kitab: "haj", bab: "01", fasl: "12", ordre: 1,
    titre: "Jeter ses cailloux sur la grande stèle dès l'arrivée à Minā",
    titre_ar: "وَرَمْيُهُ الْعَقَبَةَ حِينَ وُصُولِهِ وَإِنْ رَاكِبًا",
    objectif: "Savoir par quoi commencer en arrivant à Minā, le jour de la fête.",
    matn: "وَرَمْيُهُ الْعَقَبَةَ حِينَ وُصُولِهِ وَإِنْ رَاكِبًا",
    regle_pratique: "En arrivant à Minā le matin de la fête, va tout de suite jeter tes sept cailloux sur la grande stèle, avant même de poser tes bagages. Les jeter est obligatoire ; le faire dès l'arrivée est recommandé. Si tu arrives la nuit, attends l'aube au moins, et de préférence le lever du soleil.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien, si on les jette plus tard dans la journée. Avant l'aube, en revanche, ils ne comptent pas."
    },
    explication: "Pas de douche, pas de sieste, pas de petit-déjeuner. D'abord, les cailloux. Les savants appellent ce geste le salut du territoire sacré : on entre, et on salue. Mais pourquoi des cailloux ? Al-Kharashī raconte : Satan s'était mis en travers du chemin d'Ibrāhīm et de son fils, à trois endroits. À chaque fois, le père a dit à l'enfant : jette. Sept cailloux. Tu es sur le même chemin, au même endroit. Khalīl ajoute : même à cheval. Autrement dit, viens comme tu es. À pied, tu jettes à pied. Sur ta monture, tu ne descends pas. L'important, c'est de ne pas faire attendre.",
    aqwal: [
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "La sunna, c'est de se dépêcher : chacun jette comme il est arrivé, à pied ou sur sa monture.", statut: "non_precise" },
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "L'usage est de la viser le matin, une fois le soleil haut, sur sa monture, comme on arrive.", statut: "non_precise" },
      { auteur: "Mālik (par Ibn al-Mawwāz, cité par al-Mawwāq)", avis: "On se place au creux de la vallée, face à la stèle, Minā à sa droite et la Kaʿba à sa gauche.", statut: "non_precise" },
      { auteur: "Mālik (an-Nawādir, par al-Ḥaṭṭāb)", avis: "On la vise d'en bas. Il permettait d'en haut en cas de foule, puis il est revenu sur cet avis.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé de les jeter « حِينَ وُصُولِهِ », dès l'arrivée à Minā (al-Dardīr) ; les jeter est en soi obligatoire. L'heure commence à l'aube et finit au coucher du soleil ; il est recommandé d'attendre que le soleil soit levé (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "On ne reste pas devant cette stèle pour invoquer Dieu : l'endroit est étroit, on s'en va (al-Ḥaṭṭāb, d'après at-Tawḍīḥ).",
      "Jetés la nuit qui suit, ils sont en retard : c'est un rattrapage (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "« D'abord la tente », dit Yvon. Il a une valise dans chaque main, un sac sur le dos, un tapis sous le bras. « D'abord les cailloux », dit Zélie. « Avec les valises ? » « Avec les valises. » Il la regarde, il regarde la foule, il lâche un petit rire désespéré. Et ils y vont. Ils avancent de travers, comme deux crabes, en demandant pardon à tout le monde. Devant la stèle, Yvon pose enfin son chargement entre ses pieds. Sept cailloux. Son bras part, encore, encore. Au dernier, il reste une seconde la main ouverte, vide. « Voilà, souffle-t-il. Maintenant, la tente. »",
    erreurs_frequentes: [
      "Jeter ses cailloux avant l'aube : ils ne comptent pas.",
      "S'installer, dormir, et remettre à l'après-midi sans raison."
    ],
    termes: [
      { ar: "جَمْرَةُ الْعَقَبَةِ", translit: "jamratou l-ʿaqaba", def: "La grande stèle de Minā, sur laquelle on jette sept cailloux le matin de la fête." },
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "Que fait-on en premier en arrivant à Minā, le jour de la fête ?", choix: ["On monte la tente", "On se rase", "On jette sept cailloux sur la grande stèle", "On dort"], bonne: 2, explication: "« وَرَمْيُهُ الْعَقَبَةَ حِينَ وُصُولِهِ » (Khalīl)." },
      { q: "À partir de quand les cailloux de ce jour comptent-ils ?", choix: ["Dès le milieu de la nuit", "Dès l'aube, et de préférence après le lever du soleil", "Après midi", "Après le coucher"], bonne: 1, explication: "« وَقْتَهَا يَدْخُلُ بِطُلُوعِ الْفَجْرِ » (al-Dasūqī)." },
      { q: "Mise en situation : la tante de Zélie, malade, arrive à Minā à deux heures du matin. Quand jette-t-elle ses cailloux ?", choix: ["Tout de suite", "Le lendemain soir", "Jamais", "Après l'aube, et de préférence une fois le soleil levé"], bonne: 3, explication: "« وَلَا يَصِحُّ رَمْيُهُ حِينَئِذٍ فَيَنْتَظِرُ طُلُوعَ الْفَجْرِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "125–126" },
    alertes: [
      "Dans Mawāhib, la parenthèse qui ouvre ces mots manque (n° 2383). Le texte est complet.",
      "Al-Kharashī nomme le fils d'Ibrāhīm « Isḥāq ». La fiche dit seulement « son fils ».",
      "Ces textes parlent de l'endroit tel qu'il était. Sur place, suis le sens de circulation : pousser ou remonter la foule est dangereux.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 45 (Shamela 21604, page 595) ; témoins : al-Kharashī et al-ʿAdawī (91/687–688) ; al-Mawwāq (21611/1216–1217) ; ʿUlaysh (21614/800–801) ; at-Tawḍīḥ (14442/1106–1107)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-02",
    kitab: "haj", bab: "01", fasl: "12", ordre: 2,
    titre: "Pour les autres stèles, y aller à pied",
    titre_ar: "وَالْمَشْيُ فِي غَيْرِهَا",
    objectif: "Savoir comment aller aux stèles les jours suivants.",
    matn: "وَالْمَشْيُ فِي غَيْرِهَا",
    regle_pratique: "Les jours qui suivent la fête, va jeter tes cailloux à pied, si tu le peux : c'est recommandé. Cela vaut pour les trois stèles. Si tu y vas porté ou en fauteuil, tu ne dois rien.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien."
    },
    explication: "Le premier jour, on arrive : on jette comme on est, à cheval ou à pied, parce qu'il faut faire vite. Les jours suivants, c'est différent. On part de sa tente, on y va exprès. Et quand on va exprès vers une adoration, on y va à pied. Al-Ḥaṭṭāb le dit d'une phrase : marcher vers elle est meilleur. On rapporte que le Prophète faisait ainsi, à l'aller et au retour, et que les gens l'ont imité longtemps, avant que quelqu'un ne se mette à y aller sur sa monture. Rien de grave si tu ne peux pas. Mais si tes jambes te portent, offre-leur ce chemin.",
    aqwal: [
      { auteur: "Mālik (al-Mawwāziyya, par al-Ḥaṭṭāb)", avis: "Que l'on marche pour jeter ses cailloux, les jours de Minā. Le dernier jour, quand les gens ont déjà chargé leurs bagages, il laisse le choix.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Marcher le jour de la fête, ou monter les trois jours suivants, ne demande aucune réparation.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé « الْمَشْيُ فِي غَيْرِهَا أَيْ غَيْرِ جَمْرَةِ الْعَقَبَةِ يَوْمَ النَّحْرِ », de marcher pour toutes les stèles, sauf la grande, le jour de la fête (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb explique : marcher vers l'adoration est ici meilleur.",
    tanbihat: [
      "La grande stèle est concernée aussi, les jours qui suivent la fête (al-Dardīr, al-Kharashī)."
    ],
    divergences: [],
    exemple: "Ulrich a repéré une navette. « Regarde, elle passe juste devant ! » Il est déjà sur le marchepied. Gaétane, elle, continue de marcher. « Tu ne montes pas ? » « Non. » « Mais il fait quarante degrés ! » Elle hausse les épaules, elle ajuste son chapeau. « J'ai des jambes. » Il hésite. À l'intérieur, une vieille dame lui sourit, les mains sur sa canne, et il comprend que c'est sa place à elle qu'il allait prendre. Il redescend. Il rattrape Gaétane en trottinant. Ils ne parlent pas beaucoup. À mi-chemin, elle lui tend sa gourde, et il la vide à moitié.",
    erreurs_frequentes: [
      "Obliger une personne fragile à marcher : c'est seulement recommandé.",
      "Croire que cette règle s'applique à l'arrivée du premier jour."
    ],
    termes: [
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "Comment va-t-on aux stèles, les jours après la fête ?", choix: ["À pied, de préférence", "Sur une monture, obligatoirement", "En courant", "Peu importe, mais de nuit"], bonne: 0, explication: "« وَالْمَشْيُ فِي غَيْرِهَا » (Khalīl)." },
      { q: "Et le premier jour, pour la grande stèle ?", choix: ["À pied, sous peine d'une bête", "Pieds nus", "On n'y va pas", "Comme on est arrivé : à pied ou sur sa monture"], bonne: 3, explication: "« فَمَنْ كَانَ رَاكِبًا رَمَى رَاكِبًا قَبْلَ أَنْ يَنْزِلَ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : la vieille dame de la navette va jeter ses cailloux sans marcher. Que doit-elle ?", choix: ["Une bête", "Rien", "Refaire le trajet à pied", "Un jeûne"], bonne: 1, explication: "Ibn al-Qāsim, sur celui qui a une monture ces jours-là : « فَلَا شَيْءَ عَلَيْهِ » (par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "126" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots sous ce titre ; il en parle en expliquant la fiche 01.",
      "Texte d'al-Mawwāq (21611/1217) : « فَأَمَّا فِي يَوْمِ النَّحْرِ فَيَرْمِي مَاشِيًا » (« le jour de la fête, il jette à pied »). C'est l'inverse de ce qu'il vient de citer d'al-Moudawwana et des mots de Khalīl qu'il commente. Il faut sans doute lire « فِي غَيْرِ يَوْمِ النَّحْرِ », « les autres jours » (n° 2419). Le sens s'inverse.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 45 (Shamela 21604, page 595) ; témoins : al-Kharashī (91/688) ; al-Mawwāq (21611/1217) ; ʿUlaysh (21614/801)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-03",
    kitab: "haj", bab: "01", fasl: "12", ordre: 3,
    titre: "Après elle, tout redevient permis, sauf les rapports conjugaux et la chasse",
    titre_ar: "وَحَلَّ بِهَا غَيْرُ نِسَاءٍ وَصَيْدٍ",
    objectif: "Savoir ce qui redevient permis après la grande stèle, et ce qui ne l'est pas encore.",
    matn: "وَحَلَّ بِهَا غَيْرُ نِسَاءٍ وَصَيْدٍ",
    regle_pratique: "Tes sept cailloux jetés sur la grande stèle, presque tout redevient permis : tes vêtements habituels, par exemple. Trois choses restent interdites jusqu'au grand tour : l'intimité avec son conjoint, même un baiser ; se marier ; et chasser.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Un mariage conclu à ce moment-là est nul. Un baiser demande une bête."
    },
    explication: "Le septième caillou touche la pierre, et quelque chose se relâche. Tu peux remettre une chemise. On appelle cela la petite sortie. Petite, parce qu'il reste une porte. Le pèlerinage te tient encore par ce qu'il y a de plus fort : le désir, et la chasse. Il ne les rendra qu'après le grand tour de la Kaʿba. C'est comme quelqu'un qui rentre de voyage : il a posé sa valise, il a ôté son manteau, mais il n'a pas encore embrassé les siens. Et si l'on a laissé passer l'heure de la stèle, sans jeter ? La petite sortie arrive quand même, avec le coucher du soleil.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "Celui qui a jeté ses cailloux sur la grande stèle, tout lui est permis, sauf les femmes, la chasse et le parfum.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Un mariage conclu alors est nul, et celui qui embrasse doit une bête.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par Ibn ʿArafa, cité par al-Ḥaṭṭāb)", avis: "Celui qui est rentré chez lui juste après ʿArafa revient vêtu normalement : l'heure passée vaut le geste.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : restent interdits « نِسَاءٍ بِجِمَاعٍ وَمُقَدِّمَاتِهِ وَعَقْدِ نِكَاحٍ », l'intimité, ce qui y mène et le mariage, ainsi que la chasse ; tout le reste est permis (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Il en va de même pour la femme (al-Dasūqī, al-ʿAdawī, ʿUlaysh).",
      "On peut alors se couper les ongles ou se tailler la moustache, même avant de se raser la tête (al-Moudawwana, par al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Melvin a retrouvé sa chemise à carreaux. Il la boutonne lentement, comme si c'était un costume de mariage. « Ça y est, c'est fini ! » Il ouvre grand les bras vers Tess, sa femme. Elle recule d'un pas, un doigt levé, les yeux qui rient. « Presque. » « Comment ça, presque ? » « Il reste le grand tour. » Ses bras retombent. Il regarde ses manches, ses boutons, sa femme à un mètre de lui. « On y va quand ? » « Tout à l'heure. » « Tout à l'heure quand ? » Elle part devant, son sac sur l'épaule. Il la suit, et il n'a jamais marché aussi vite.",
    erreurs_frequentes: [
      "Croire que tout est fini après les cailloux, et reprendre une vie de couple.",
      "Garder par peur ses vêtements de pèlerin plusieurs jours."
    ],
    termes: [
      { ar: "التَّحَلُّلُ الْأَصْغَرُ", translit: "at-tahalloulou l-asghar", def: "La petite sortie : après les cailloux jetés sur la grande stèle, presque tout redevient permis, sauf les rapports conjugaux et la chasse." },
      { ar: "طَوَافُ الْإِفَاضَةِ", translit: "tawâfou l-ifâda", def: "Le grand tour : les sept tours obligatoires de la Kaʿba, après ʿArafa." },
      { ar: "جَمْرَةُ الْعَقَبَةِ", translit: "jamratou l-ʿaqaba", def: "La grande stèle de Minā, sur laquelle on jette sept cailloux le matin de la fête." }
    ],
    quiz: [
      { q: "Après la grande stèle, qu'est-ce qui reste interdit ?", choix: ["Dormir", "Se couper les ongles", "L'intimité du couple, le mariage et la chasse", "Manger de la viande"], bonne: 2, explication: "« وَحَلَّ بِهَا غَيْرُ نِسَاءٍ وَصَيْدٍ » (Khalīl)." },
      { q: "Jusqu'à quand ?", choix: ["Jusqu'au grand tour", "Jusqu'au coucher du soleil", "Jusqu'à l'année suivante", "Jusqu'aux tours d'adieu"], bonne: 0, explication: "« وَحَلَّ بِهِ مَا بَقِيَ » (Khalīl) : le grand tour rend permis ce qui restait." },
      { q: "Mise en situation : Melvin a jeté ses cailloux. Il veut remettre sa chemise à carreaux avant le grand tour.", choix: ["Interdit", "Permis", "Permis contre une bête", "Permis seulement la nuit"], bonne: 1, explication: "Le vêtement n'est pas dans ce qui reste interdit : « غَيْرُ نِسَاءٍ وَصَيْدٍ » (Khalīl)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "126" },
    alertes: [
      "Al-Kharashī écrit « غَيْرَ » ; nous gardons « غَيْرُ ». Même sens (n° 2384).",
      "Pour les conditions complètes de la sortie définitive, voir la fiche 15.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 45 (Shamela 21604, page 595) ; témoins : al-Kharashī et al-ʿAdawī (91/688) ; al-Mawwāq (21611/1217) ; ʿUlaysh (21614/801)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-04",
    kitab: "haj", bab: "01", fasl: "12", ordre: 4,
    titre: "Le parfum reste déconseillé",
    titre_ar: "وَكُرِهَ الطِّيبُ",
    objectif: "Savoir s'il faut attendre pour se parfumer.",
    matn: "وَكُرِهَ الطِّيبُ",
    regle_pratique: "Après la grande stèle, attends encore pour te parfumer, jusqu'au grand tour : avant, c'est déconseillé. Si tu l'as fait, tu ne dois rien.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Se parfumer avant le grand tour ne demande aucune compensation, selon l'avis connu."
    },
    explication: "Le parfum est à moitié sorti de la prison. Avant les cailloux, il était interdit, et se payait. Maintenant, il ne se paie plus. Mais Mālik fait encore la moue. Attends un peu, dit-il. Pourquoi ? Ces pages ne donnent pas la raison. On remarque seulement sa place dans la liste : juste après les femmes et la chasse, comme un parent éloigné des deux. Quelques heures de patience, donc. Et la bonne nouvelle, si le flacon t'a échappé dans la salle de bains de l'hôtel : tu n'as rien à réparer. C'est la différence entre « déconseillé » et « interdit ».",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "Il n'aime pas que l'on se parfume après la grande stèle et avant le grand tour ; mais si on le fait, on ne doit rien.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَكُرِهَ الطِّيبُ فَلَا فِدْيَةَ فِي فِعْلِهِ », c'est déconseillé, sans compensation (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La même règle vaut pour la femme (ʿUlaysh)."
    ],
    divergences: [],
    exemple: "Le flacon est là, au fond de la trousse. Alix le retrouve en cherchant sa brosse à dents. Elle dévisse le bouchon, juste pour voir. L'odeur lui saute au visage : la maison, le dimanche, sa mère. Elle ferme les yeux. « Tu te parfumes ? » Pélagie est dans l'embrasure de la porte. « Non. Je respire. » Alix revisse le bouchon, un quart de tour après l'autre. « C'est interdit ? » « Non. Mieux vaut attendre, c'est tout. » Elle le pose au bord du lavabo, bien en vue. Ce soir, en rentrant du grand tour, elle en mettra trois gouttes. Et elle appellera sa mère.",
    erreurs_frequentes: [
      "Croire que l'on doit une bête pour un peu de parfum mis après la grande stèle.",
      "Penser que le parfum est permis sans réserve dès les cailloux jetés."
    ],
    termes: [
      { ar: "فِدْيَةُ الْأَذَى", translit: "fidyatou l-adhâ", def: "Compensation due par le pèlerin qui a fait un geste interdit, par exemple se raser à cause d'une gêne." },
      { ar: "طَوَافُ الْإِفَاضَةِ", translit: "tawâfou l-ifâda", def: "Le grand tour : les sept tours obligatoires de la Kaʿba, après ʿArafa." }
    ],
    quiz: [
      { q: "Se parfumer entre la grande stèle et le grand tour est :", choix: ["Obligatoire", "Recommandé", "Interdit, avec une bête", "Déconseillé"], bonne: 3, explication: "« وَكُرِهَ الطِّيبُ » (Khalīl)." },
      { q: "Que doit celui qui l'a fait ?", choix: ["Une bête", "Six pauvres à nourrir", "Rien", "Trois jours de jeûne"], bonne: 2, explication: "« فَإِنْ فَعَلَ فَلَا شَيْءَ عَلَيْهِ » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : Alix a jeté ses cailloux et n'a pas encore fait le grand tour. Elle hésite devant son parfum.", choix: ["Elle attend le grand tour, c'est mieux", "Elle doit s'en mettre", "Elle attend un an", "Elle jette le flacon"], bonne: 0, explication: "« كَرِهَ مَالِكٌ لِمَنْ رَمَى جَمْرَةَ الْعَقَبَةِ أَنْ يَتَطَيَّبَ حَتَّى يُفِيضَ » (par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "126" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr, al-Mawwāq et al-Kharashī. La page indiquée est celle où ces mots prendraient place.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 45 (Shamela 21604, page 595) ; témoins : al-Kharashī (91/688) ; al-Mawwāq (21611/1217–1218) ; ʿUlaysh (21614/801)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-05",
    kitab: "haj", bab: "01", fasl: "12", ordre: 5,
    titre: "Dire « Dieu est le plus grand » avec chaque caillou",
    titre_ar: "وَتَكْبِيرُهُ مَعَ كُلِّ حَصَاةٍ",
    objectif: "Savoir quoi dire en jetant ses cailloux.",
    matn: "وَتَكْبِيرُهُ مَعَ كُلِّ حَصَاةٍ",
    regle_pratique: "À chaque caillou, dis « Allâhou akbar », au moment même où il quitte ta main. C'est recommandé. Si tu l'oublies, tes cailloux comptent quand même.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien : les cailloux sont valables."
    },
    explication: "Sept cailloux, sept fois « Allâhou akbar ». Le mot part avec la pierre. Pas avant, pas après : si le caillou a déjà quitté tes doigts quand tu ouvres la bouche, c'est trop tard pour celui-là. On rapporte même que des anciens voyaient les choses à l'envers : l'essentiel serait la parole, et les cailloux ne serviraient qu'à compter, comme un chapelet que l'on jette ! La grande majorité ne les a pas suivis. Mais l'idée est belle, et elle dit une vérité : sans la parole, on lance des pierres contre un mur. Avec elle, on sait pourquoi.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb)", avis: "« Soubḥâna Llâh » à la place ? La sunna, c'est « Allâhou akbar ». Celui qui ne le dit pas ne doit rien.", statut: "non_precise" },
      { auteur: "Mālik (par Ibn al-Mawwāz, cité par al-Ḥaṭṭāb)", avis: "On le dit à voix haute.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "À chaque geste du pèlerinage, on ajoute : « Ô Dieu, fais-en un pèlerinage accepté et une faute pardonnée. »", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé de dire « تَكْبِيرَةً وَاحِدَةً », un seul « Allâhou akbar » avec chaque caillou (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On tient le caillou entre deux doigts, pas à pleine main (al-Kharashī) ; de la main droite, sauf pour un gaucher (al-ʿAdawī).",
      "Le caillou doit atteindre la stèle, et non tomber par terre autour (al-ʿAdawī)."
    ],
    divergences: [
      "Recommandé pour al-Dardīr ; al-Moudawwana semble en faire une sunna (al-Dasūqī, al-Kharashī)."
    ],
    exemple: "« Allâhou akbar ! » Le caillou de Noé fait un arc parfait. « Un », compte-t-il. Le deuxième part en silence, il a oublié. Le troisième aussi : il est trop occupé à viser. Au quatrième, une petite voix à côté de lui crie le mot à sa place. C'est sa fille, Brune, sept ans, perchée sur les épaules de son oncle. Il se retourne. Elle lui fait les gros yeux. « Papa, tu dis rien ! » Il rougit. Il reprend un caillou, il prend son souffle. « Allâhou akbar. » « Plus fort ! » Alors plus fort. Et les trois derniers, ils les ont dits à deux.",
    erreurs_frequentes: [
      "Insulter la stèle ou lancer des objets au lieu de dire le nom de Dieu.",
      "Croire qu'il faut tout recommencer parce qu'on a oublié la parole."
    ],
    termes: [
      { ar: "تَكْبِير", translit: "takbîr", def: "Dire « Allâhou akbar » (Dieu est plus grand)." },
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "Quand dit-on « Allâhou akbar » ?", choix: ["Une fois, à la fin", "Avec chaque caillou", "Avant de ramasser les cailloux", "En rentrant à la tente"], bonne: 1, explication: "« وَتَكْبِيرُهُ مَعَ كُلِّ حَصَاةٍ » (Khalīl)." },
      { q: "On a oublié de le dire. Les cailloux ?", choix: ["Ils comptent", "Ils sont à refaire", "Ils coûtent une bête", "Ils comptent pour moitié"], bonne: 0, explication: "« فَإِنْ لَمْ يُكَبِّرْ أَجْزَأَهُ » (al-Moudawwana, par al-Mawwāq)." },
      { q: "Mise en situation : Noé lance, puis dit « Allâhou akbar » une fois le caillou parti. Qu'en penses-tu ?", choix: ["Il doit relancer ce caillou", "Il doit une bête", "Son pèlerinage est nul", "Le caillou compte, mais la parole devait partir avec lui"], bonne: 3, explication: "« وَيَفُوتُ الْمَنْدُوبُ بِمُفَارَقَةِ الْحَصَاةِ لِيَدِهِ قَبْلَ النُّطْقِ بِالتَّكْبِيرِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "126" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 45 (Shamela 21604, page 595) ; témoins : al-Kharashī et al-ʿAdawī (91/688) ; al-Mawwāq (21611/1218) ; ʿUlaysh (21614/801)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-06",
    kitab: "haj", bab: "01", fasl: "12", ordre: 6,
    titre: "Les jeter l'un après l'autre, sans pause",
    titre_ar: "وَتَتَابُعُهَا",
    objectif: "Savoir à quel rythme jeter ses cailloux.",
    matn: "وَتَتَابُعُهَا",
    regle_pratique: "Jette tes sept cailloux un par un, à la suite, sans longue pause. C'est recommandé. Ne les lance pas ensemble : une poignée ne compte que pour un seul caillou.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien pour une pause. Mais plusieurs cailloux lancés d'un coup comptent pour un."
    },
    explication: "Il y a deux façons de se tromper, et elles sont opposées. La première : trop lentement. On jette, on bavarde, on prend une photo, on jette encore. La seconde : trop vite. On a peur de la foule, on serre les sept dans le poing, et hop, tout d'un coup ! Raté : un geste, un caillou. Il t'en reste six à faire. Entre les deux, il y a un rythme simple, celui d'un cœur : un, puis un, puis un. Juste assez d'espace pour qu'on puisse les compter. Al-Dasūqī le dit ainsi : le temps qu'il faut pour voir que ce sont deux lancers, et pas un seul.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "On enchaîne les lancers.", statut: "non_precise" },
      { auteur: "al-Kāfī (par al-Mawwāq)", avis: "On ne lance pas deux cailloux ou plus à la fois ; sinon, on compte cela pour un seul.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé que les cailloux se suivent, « مِنْ غَيْرِ تَرَبُّصٍ », sans attendre, sauf le temps de distinguer deux lancers (al-Dardīr, al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb : ces mots parlent des sept cailloux d'une même stèle. Il reporte à plus loin la question de savoir si cela est obligatoire.",
    tanbihat: [
      "Il s'agit des cailloux d'une même stèle, pas du temps qui sépare une stèle d'une autre (al-Kharashī)."
    ],
    divergences: [],
    exemple: "Faustin a tout prévu. Les sept cailloux dans la paume, le poing serré, et il attend son ouverture comme un buteur. « Un seul coup, et on sort de là », glisse-t-il à Ondine. Il arme le bras. Elle lui attrape le poignet. « Un par un. » « Mais tu as vu ce monde ? » « Un par un, Faustin. Sinon, ça fait un. » Il desserre les doigts. Les cailloux ont laissé leurs marques dans sa peau. Il en pince un entre le pouce et l'index. Il lance. Un autre. On le bouscule, il tient bon. Au septième, sa main est légère, et son cœur aussi.",
    erreurs_frequentes: [
      "Lancer ses sept cailloux en une seule poignée.",
      "Interrompre son lancer pour téléphoner ou filmer."
    ],
    termes: [
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." },
      { ar: "جَمْرَةُ الْعَقَبَةِ", translit: "jamratou l-ʿaqaba", def: "La grande stèle de Minā, sur laquelle on jette sept cailloux le matin de la fête." }
    ],
    quiz: [
      { q: "On lance trois cailloux d'un seul coup. Combien comptent ?", choix: ["Trois", "Aucun", "Un", "Six"], bonne: 2, explication: "« فَإِنْ فَعَلَ عَدَّهَا حَصَاةً وَاحِدَةً » (al-Kāfī, par al-Mawwāq)." },
      { q: "Combien de temps entre deux cailloux ?", choix: ["Une minute", "Le temps d'une prière", "Une heure", "Juste de quoi distinguer deux lancers"], bonne: 3, explication: "« إلَّا بِمِقْدَارِ مَا يَتَمَيَّزُ بِهِ كَوْنُهُمَا رَمْيَتَيْنِ » (al-Dasūqī)." },
      { q: "Mise en situation : Faustin a lancé ses sept cailloux en une poignée. Que lui reste-t-il à faire ?", choix: ["Rien", "En jeter encore six, un par un", "Une bête, tout de suite", "Refaire ʿArafa"], bonne: 1, explication: "La poignée ne compte que pour un caillou (al-Kāfī, par al-Mawwāq), et il en faut sept : « مِنْهَا سَبْعٌ يَوْمَ النَّحْرِ » (at-Talqīn, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "126–127" },
    alertes: [
      "Dans Mawāhib, la parenthèse qui ouvre ce mot manque (n° 2385). Le texte est complet.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 46 (Shamela 21604, page 596) ; témoins : al-Kharashī et al-ʿAdawī (91/688) ; al-Mawwāq (21611/1217–1218) ; ʿUlaysh (21614/801)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-07",
    kitab: "haj", bab: "01", fasl: "12", ordre: 7,
    titre: "Ramasser ses cailloux, ne pas casser de pierres",
    titre_ar: "وَلَقْطُهَا",
    objectif: "Savoir où et comment trouver ses cailloux.",
    matn: "وَلَقْطُهَا",
    regle_pratique: "Ramasse des petits cailloux tout faits, gros comme une fève : ne casse pas de pierre pour en fabriquer. Prends à Mouzdalifa les sept de la grande stèle ; les autres, où tu veux. C'est recommandé. Inutile de les laver.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Casser une pierre est déconseillé, sauf si l'on n'a pas le choix. Les cailloux comptent."
    },
    explication: "Tu es à quatre pattes, la nuit, à Mouzdalifa, une lampe entre les dents. Que cherches-tu ? Une fève. Pas un pavé, pas un grain de sable : une fève. Il y en a partout, il suffit de se baisser. Alors pourquoi certains tapent-ils sur des rochers avec un marteau ? Mālik préfère que l'on ramasse. La terre a déjà fait le travail. Et inutile de les laver au savon, comme on le voit parfois : on ne te le demande pas. Sept suffisent pour demain matin. Pour les jours suivants, tu en trouveras à Minā, devant ta tente.",
    aqwal: [
      { auteur: "Mālik (par Ibn al-Mawwāz, cité par al-Ḥaṭṭāb)", avis: "Les ramasser lui plaît mieux que les casser. On n'a pas à les laver. S'il faut en casser, pas de mal.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim et Ibn Ḥabīb (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "Ceux de la grande stèle se prennent à Mouzdalifa ; les autres, où l'on veut.", statut: "non_precise" },
      { auteur: "Ibn al-Ḥājj (par al-ʿAdawī)", avis: "On les prend dans la vallée de Mouḥassir.", statut: "non_precise" },
      { auteur: "Ibn Yoūnous (par al-Mawwāq)", avis: "Leur taille : une fève, à peu près.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé de les ramasser, « مِنْ أَيِّ مَحَلٍّ شَاءَ إلَّا جَمْرَةَ الْعَقَبَةِ فَيُنْدَبُ لَقْطُهَا مِنْ الْمُزْدَلِفَةِ », où l'on veut, sauf ceux de la grande stèle, à Mouzdalifa ; casser une pierre est déconseillé (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Au total, un pèlerin jette soixante-dix cailloux, dont sept le jour de la fête (at-Talqīn, par al-Mawwāq)."
    ],
    divergences: [],
    exemple: "Cléo a rempli une chaussette. « Combien tu en as ? » demande Valère. « Soixante-dix. Et dix de secours. » Elle la soulève, fière, et la chaussette se troue. Quatre-vingts cailloux roulent dans le noir, sous les couvertures, dans une tasse, contre la joue d'un dormeur qui grogne. Ils se mettent à genoux tous les deux, morts de rire, une main sur la bouche. « Sept ! chuchote Valère. Il t'en faut sept pour demain ! Le reste, on le trouvera là-bas. » Elle en choisit sept, à la lampe, un par un. Elle les pose dans sa paume. Ils sont petits, ronds, encore tièdes de la journée.",
    erreurs_frequentes: [
      "Lancer de grosses pierres ou des chaussures : on peut blesser quelqu'un.",
      "Croire que des cailloux pris ailleurs qu'à Mouzdalifa ne valent rien."
    ],
    termes: [
      { ar: "مُزْدَلِفَة", translit: "mouzdalifa", def: "Mouzdalifa : lieu où les pèlerins passent la nuit après ʿArafa." },
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "Quelle taille ont les cailloux ?", choix: ["Celle d'une fève", "Celle d'un poing", "Celle d'un grain de sable", "Celle d'une orange"], bonne: 0, explication: "« قَدْرَ الْفُولَةِ وَنَحْوِهَا » (Ibn Yoūnous, par al-Mawwāq)." },
      { q: "Faut-il les laver ?", choix: ["Oui, trois fois", "Oui, à l'eau de Zamzam", "Non", "Seulement les sept premiers"], bonne: 2, explication: "« وَلَيْسَ عَلَيْهِ غَسْلُهَا » (Mālik, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Cléo a perdu ses cailloux et en ramasse sept à Minā, le matin de la fête. Comptent-ils ?", choix: ["Non, il faut retourner à Mouzdalifa", "Oui, contre une bête", "Non, son pèlerinage est nul", "Oui : les prendre à Mouzdalifa est seulement recommandé"], bonne: 3, explication: "« وَلْيَأْخُذْهَا مِنْ حَيْثُ شَاءَ » (Mālik, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "127" },
    alertes: [
      "Texte d'al-Mawwāq (21611/1218) : « إذَا اجْتَنَبَ رَمَى بِهِ » (« s'il évite, il l'a jeté ») ; il manque sans doute « مَا » : « s'il évite ceux que l'on a déjà jetés » (n° 2420). Le sens change. La règle des cailloux déjà jetés vient plus loin.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 46 (Shamela 21604, page 596) ; témoins : al-Kharashī et al-ʿAdawī (91/688) ; al-Mawwāq (21611/1217–1218) ; ʿUlaysh (21614/801)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-08",
    kitab: "haj", bab: "01", fasl: "12", ordre: 8,
    titre: "Sacrifier sa bête avant midi",
    titre_ar: "وَذَبْحٌ قَبْلَ الزَّوَالِ",
    objectif: "Savoir quand sacrifier sa bête, le jour de la fête.",
    matn: "وَذَبْحٌ قَبْلَ الزَّوَالِ",
    regle_pratique: "Si tu as une bête à offrir, sacrifie-la le jour de la fête, après tes cailloux et avant midi. C'est recommandé ; après midi, c'est déconseillé. Si tu n'en dois pas et n'en offres pas, passe directement à tes cheveux.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Ces passages n'indiquent aucune réparation pour un sacrifice fait après midi."
    },
    explication: "Les cailloux, puis la bête, puis les cheveux. Trois gestes, et l'ordre compte, car le Prophète les a faits ainsi. Chez toi, le jour de la fête, on attend la prière avant de sacrifier. Ici, non. Il n'y a pas de prière de la fête pour les gens de Minā, alors rien à attendre : on peut même le faire avant que le soleil se lève. Pourquoi se presser avant midi ? À cause de la suite. Tant que la bête est là, tes cheveux attendent ; et se raser après midi sans raison est déconseillé. Une seule bête en retard, et toute la matinée se décale.",
    aqwal: [
      { auteur: "Ibn Yoūnous (par al-Mawwāq)", avis: "Les cailloux jetés, on sacrifie sa bête si l'on en a une, puis on se rase : le Prophète a fait ainsi.", statut: "non_precise" },
      { auteur: "Sanad (par al-Kharashī)", avis: "On peut sacrifier avant le lever du soleil : il n'y a pas de prière de la fête pour les gens de Minā.", statut: "non_precise" },
      { auteur: "al-Ḥaṭṭāb", avis: "Retarder le sacrifice après midi est déconseillé, car il passe avant les cheveux.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé de sacrifier « قَبْلَ الزَّوَالِ وَلَوْ قَبْلَ الشَّمْسِ », avant midi, et même avant le lever du soleil ; après midi, c'est déconseillé (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb déduit que retarder le sacrifice après midi est déconseillé, puisque se raser après midi l'est aussi.",
    tanbihat: [
      "Cela ne concerne que celui qui doit une bête ou qui en offre une de lui-même ; les autres se rasent juste après les cailloux (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "Neuf heures. Eloi tourne en rond devant l'enclos. « On n'attend pas la prière de la fête ? » Il a mis sa plus belle tunique, il a même ciré ses sandales. Sylvestre retrousse ses manches. « Pas ici. » « Mais à la maison, on attend toujours ! » « À la maison, oui. Ici, c'est nous qu'on attend. » Il montre Quitterie, assise sur un muret, les ciseaux sur les genoux, qui agite la main avec impatience. Personne ne se coupera les cheveux avant. Eloi regarde le mouton, le mouton regarde Eloi. Il pose la main sur la laine chaude, un moment, sans parler. « D'accord. Allons-y. »",
    erreurs_frequentes: [
      "Attendre une prière de la fête à Minā avant de sacrifier.",
      "Croire que tout pèlerin doit une bête, même sans raison."
    ],
    termes: [
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "زَوَال", translit: "zawâl", def: "Déclin du soleil : le moment où il quitte le milieu du ciel vers l'ouest ; il marque l'entrée du ẓuhr." }
    ],
    quiz: [
      { q: "Dans quel ordre, le matin de la fête ?", choix: ["Les cheveux, la bête, les cailloux", "Les cailloux, la bête, les cheveux", "La bête, les cheveux, les cailloux", "Peu importe"], bonne: 1, explication: "« يَرْمِي ثُمَّ يَنْحَرُ ثُمَّ يَحْلِقُ » (Ibn Yoūnous, par al-Mawwāq)." },
      { q: "Jusqu'à quand est-il recommandé de sacrifier ?", choix: ["Avant midi", "Avant l'aube", "Avant le coucher", "Avant la fin du mois"], bonne: 0, explication: "« وَذَبْحٌ قَبْلَ الزَّوَالِ » (Khalīl)." },
      { q: "Mise en situation : Quitterie ne doit aucune bête et n'en offre pas. Que fait-elle après ses cailloux ?", choix: ["Elle achète une bête", "Elle attend midi", "Elle passe à ses cheveux", "Elle rentre à La Mecque"], bonne: 2, explication: "« وَإِلَّا فَلَا يَلْزَمُهُ ذَبْحٌ أَصْلًا وَيَحْلِقُ بَعْدَ رَمْيِ جَمْرَةِ الْعَقَبَةِ » (al-Dasūqī). La femme raccourcit ses cheveux (fiche 12)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "127" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots sous ce titre ; il en parle en expliquant la fiche suivante.",
      "Aujourd'hui, le sacrifice est souvent confié à un organisme. Ces textes n'en parlent pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 46 (Shamela 21604, page 596) ; témoins : al-Kharashī (91/688) ; al-Mawwāq (21611/1218) ; ʿUlaysh (21614/801–802)."
    ],
    verification: "verifie"
  },
  /* Unité 393 — haj-01-12-09 à -16 : la bête perdue, les cheveux, le grand tour, la grande sortie */
  {
    id: "haj-01-12-09",
    kitab: "haj", bab: "01", fasl: "12", ordre: 9,
    titre: "Si elle s'est perdue, la chercher jusque vers midi",
    titre_ar: "وَطَلَبُ بَدَنَتِهِ لَهُ لِيَحْلِقَ",
    objectif: "Savoir que faire si l'on ne trouve pas sa bête le matin de la fête.",
    matn: "وَطَلَبُ بَدَنَتِهِ لَهُ لِيَحْلِقَ",
    regle_pratique: "Ta bête s'est perdue, ou tu dois encore l'acheter ? Cherche-la dans la matinée, avant de toucher à tes cheveux. Si midi approche et que tu ne l'as toujours pas, rase-toi sans attendre. C'est recommandé.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Ces passages n'indiquent aucune réparation. Se raser après midi sans raison est déconseillé."
    },
    explication: "Deux belles choses, et tu ne peux peut-être pas avoir les deux. La première : sacrifier avant de te raser. La seconde : te raser avant midi. Tant que la matinée dure, cours après la première. Mais midi approche, et l'enclos est toujours vide ? Alors sauve au moins la seconde. Sinon, tu perdras les deux. C'est du bon sens de paysan : on ne laisse pas pourrir la récolte pour chercher un épi. Et ta bête ? Le rasoir ne règle pas son affaire : si tu la devais, tu la dois toujours. Simplement, tes cheveux n'attendent plus.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "Celui qui a perdu sa bête le jour de la fête retarde ses cheveux et la cherche jusqu'à midi. S'il la trouve, bien ; sinon, il se rase.", statut: "non_precise" },
      { auteur: "at-Tawḍīḥ (par al-Ḥaṭṭāb)", avis: "Se raser après midi sans excuse est déconseillé.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé de la chercher jusqu'à ce qu'il reste juste le temps de se raser avant midi ; sinon, on se rase, « لِئَلَّا تَفُوتَهُ الْفَضِيلَتَانِ », pour ne pas perdre les deux mérites (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "« Chercher » vaut aussi pour celui qui n'a pas encore de bête et doit en acheter une (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "« Elle était attachée là ! » Hippolyte montre un piquet, une corde, et rien au bout. Dix heures. Ils fouillent entre les tentes, ils soulèvent des bâches, ils interrogent un enfant qui mange une pastèque. Onze heures. « Une chèvre, brune, avec une oreille cassée ? » Personne. Astrid regarde le soleil, presque au-dessus d'eux. Elle sort le rasoir de sa poche et le lui tend. « Assieds-toi. » « Mais la chèvre ! » « On la cherchera après. Assieds-toi. » Il s'assoit sur une caisse, la tête basse. La première mèche tombe. Et derrière la bâche, juste derrière, quelque chose se met à bêler.",
    erreurs_frequentes: [
      "Se raser dès le matin sans avoir cherché sa bête.",
      "Laisser passer midi à chercher, et perdre les deux."
    ],
    termes: [
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." },
      { ar: "زَوَال", translit: "zawâl", def: "Déclin du soleil : le moment où il quitte le milieu du ciel vers l'ouest ; il marque l'entrée du ẓuhr." },
      { ar: "حِلَاق", translit: "hilâq", def: "Se raser la tête à la fin du pèlerinage ou de la ʿoumra ; ce n'est pas un pilier, mais c'est obligatoire." }
    ],
    quiz: [
      { q: "Jusqu'à quand cherche-t-on sa bête avant de se raser ?", choix: ["Jusque vers midi", "Jusqu'au soir", "Jusqu'au lendemain", "Une heure, pas plus"], bonne: 0, explication: "« وَطَلَبُ بَدَنَتِهِ لَهُ لِيَحْلِقَ » (Khalīl) : jusqu'à midi." },
      { q: "Et si midi approche sans qu'on l'ait trouvée ?", choix: ["On attend", "On se rase quand même", "On rentre chez soi", "On jeûne"], bonne: 1, explication: "« فَإِنْ لَمْ يَجِدْهَا وَخَشِيَ الزَّوَالَ حَلَقَ قَبْلَهُ » (al-Dardīr)." },
      { q: "Mise en situation : il est neuf heures, et la chèvre d'Hippolyte a disparu. Que fait-il d'abord ?", choix: ["Il se rase", "Il quitte Minā", "Il fait le grand tour", "Il la cherche"], bonne: 3, explication: "« أَخَّرَ الْحِلَاقَ وَطَلَبَهَا مَا بَيْنَهُ وَبَيْنَ الزَّوَالِ » (al-Moudawwana, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "127" },
    alertes: [
      "Mawāhib écrit « بَدَنَةٍ » (« une bête ») ; nous gardons « بَدَنَتِهِ », « sa bête » (n° 2386). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 46 (Shamela 21604, page 596) ; témoins : al-Kharashī et al-ʿAdawī (91/688) ; al-Mawwāq (21611/1218–1219) ; ʿUlaysh (21614/802) ; at-Tawḍīḥ (14442/1107)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-10",
    kitab: "haj", bab: "01", fasl: "12", ordre: 10,
    titre: "Puis se raser toute la tête",
    titre_ar: "ثُمَّ حَلْقُهُ وَلَوْ بِنُورَةٍ إنْ عَمَّ رَأْسَهُ",
    objectif: "Savoir se raser la tête à la fin du pèlerinage.",
    matn: "ثُمَّ حَلْقُهُ وَلَوْ بِنُورَةٍ إنْ عَمَّ رَأْسَهُ",
    regle_pratique: "Après tes cailloux et ta bête, l'homme se rase toute la tête, ou raccourcit ses cheveux : l'un des deux est obligatoire, et se raser vaut mieux. N'en laisse pas un morceau : une tête rasée à moitié ne compte pas.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Ne pas le faire avant de rentrer chez soi coûte une bête (fiche 17)."
    },
    explication: "Abū Ḥanīfa, un des plus grands savants de l'islam, va se faire raser à Minā. Il demande le prix. « On ne marchande pas un rite, assieds-toi. » Il s'assoit de travers. « Tourne-toi vers la Kaʿba. » Il tend le côté gauche. « Le droit d'abord. » Il se tait. « Dis Allâhou akbar. » Le barbier lui a appris plusieurs choses ce jour-là, et le grand homme le racontait lui-même ! Al-Ḥaṭṭāb rapporte cette histoire avec un plaisir visible. Alors, tu seras chauve ce soir, et ce n'est pas grave. Demande beaucoup à Dieu pendant que le rasoir passe : on dit que la miséricorde enveloppe le pèlerin à ce moment-là.",
    aqwal: [
      { auteur: "al-Kāfī (par al-Mawwāq)", avis: "On prend toute la tête, que l'on rase ou que l'on raccourcisse. S'arrêter à une partie ne suffit pas.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Enlever ses cheveux avec une pâte à épiler suffit.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Dasūqī)", avis: "La pâte à épiler ne suffit pas.", statut: "non_precise" },
      { auteur: "Mālik (al-Mawwāziyya, par al-Ḥaṭṭāb)", avis: "Celui qu'un mal de tête empêche de se raser et de raccourcir doit une bête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : l'ordre est recommandé, après la bête ; « وَأَمَّا الْحَلْقُ فِي نَفْسِهِ فَوَاجِبٌ », se raser est en soi obligatoire (al-Dardīr), ou raccourcir (al-Kharashī). La pâte à épiler suffit (al-Dasūqī).",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, « commencer par la droite » veut dire la droite de celui que l'on rase. Et celui qui n'a pas pu se raser parce qu'il avait mal devrait le faire une fois guéri.",
    tanbihat: [
      "Le chauve passe le rasoir sur son crâne (al-Moudawwana, par al-Ḥaṭṭāb).",
      "On commence par la droite, tourné vers la Kaʿba (Ibn Ḥabīb et Ibn Shaʿbān, par al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Benoît tient beaucoup à ses boucles. « Juste un peu sur les côtés ? » tente-t-il. Le rasoir s'arrête en l'air. « Tout », répond Davy, derrière lui, « ou bien on raccourcit, mais partout. » Benoît ferme les yeux. « Tout. » Il sent le froid de la lame, à droite d'abord, puis l'air sur sa peau, là où il n'y en avait jamais eu. Il murmure des choses, vite, les poings serrés sur les genoux. Une boucle tombe sur sa main. Quand c'est fini, il passe la paume sur son crâne, une fois, deux fois. Il cherche un miroir. Davy penche la tête. « Tu ressembles à ton père. »",
    erreurs_frequentes: [
      "Couper trois mèches et croire que cela suffit.",
      "Se raser seulement les côtés.",
      "Se raser avant d'avoir jeté ses cailloux (fiche 26)."
    ],
    termes: [
      { ar: "حِلَاق", translit: "hilâq", def: "Se raser la tête à la fin du pèlerinage ou de la ʿoumra ; ce n'est pas un pilier, mais c'est obligatoire." },
      { ar: "نُورَة", translit: "noûra", def: "Chaux employée pour épiler." }
    ],
    quiz: [
      { q: "Quelle part de la tête faut-il raser ?", choix: ["Le tiers", "Le côté droit", "Toute la tête", "Ce que l'on veut"], bonne: 2, explication: "« إنْ عَمَّ رَأْسَهُ » (Khalīl)." },
      { q: "Par quel côté commence-t-on ?", choix: ["Le droit", "Le gauche", "La nuque", "Le front"], bonne: 0, explication: "« وَيَبْدَأُ فِي حِلَاقِهِ بِالشِّقِّ الْأَيْمَنِ » (Ibn Ḥabīb, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le père de Davy est complètement chauve. Que fait-il ?", choix: ["Rien", "Il passe le rasoir sur son crâne", "Il offre une bête", "Il se rase la barbe"], bonne: 1, explication: "« فَإِنَّهُ يُمِرُّ الْمُوسَى عَلَى رَأْسِهِ » (al-Moudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "127–128" },
    alertes: [
      "ʿUlaysh écrit « وَإِنْ عَمَّ » (« même si cela prend toute la tête ») ; nous gardons « إنْ عَمَّ », « à condition de prendre toute la tête » (n° 2387). Le sens change.",
      "Ces textes ne parlent pas d'hygiène. Aujourd'hui, exige une lame neuve : une lame partagée peut transmettre des maladies.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 46 (Shamela 21604, page 596) ; témoins : al-Kharashī et al-ʿAdawī (91/688) ; al-Mawwāq (21611/1219) ; ʿUlaysh (21614/802)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-11",
    kitab: "haj", bab: "01", fasl: "12", ordre: 11,
    titre: "Raccourcir ses cheveux suffit",
    titre_ar: "وَالتَّقْصِيرُ مُجْزٍ",
    objectif: "Savoir si l'homme peut raccourcir ses cheveux au lieu de les raser.",
    matn: "وَالتَّقْصِيرُ مُجْزٍ",
    regle_pratique: "L'homme peut raccourcir ses cheveux au lieu de les raser : cela suffit, mais se raser vaut mieux. Deux cas à part. Si tu finis une ʿoumra et que ton pèlerinage suit de près, raccourcis plutôt. Et si tu as collé, tressé ou noué tes cheveux, tu dois les raser.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien : raccourcir remplace le rasoir."
    },
    explication: "« Ô Dieu, fais miséricorde à ceux qui se sont rasés. » « Et ceux qui ont raccourci ? » « À ceux qui se sont rasés. » Ils insistent. Le Prophète répète. Et tout à la fin, il ajoute : « Et à ceux qui ont raccourci. » Voilà toute la règle dans une scène. Raccourcir compte, mais arrive après. Alors pourquoi, parfois, vaut-il mieux raccourcir ? Parce que tu viens de finir ta ʿoumra, et que le pèlerinage commence dans quelques jours. Il te faudra des cheveux à offrir ! Garde-les. Quant à celui qui les avait collés pour les garder bien propres, il a eu ce confort. Maintenant, il les donne.",
    aqwal: [
      { auteur: "Ibn Rouchd (par al-Ḥaṭṭāb)", avis: "Se raser est meilleur : Dieu l'a cité en premier, et le Prophète a prié trois fois pour ceux qui se rasent, une fois pour ceux qui raccourcissent.", statut: "non_precise" },
      { auteur: "Mālik (par Ibn al-Qāsim, cité par al-Ḥaṭṭāb)", avis: "Celui qui finit une ʿoumra se rase, sauf si le pèlerinage est tout proche : alors raccourcir lui plaît mieux.", statut: "non_precise" },
      { auteur: "al-Moudawwana (par al-Dasūqī)", avis: "Celui qui a tressé, noué ou collé ses cheveux doit les raser.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : raccourcir suffit à l'homme, « لِمَنْ لَهُ الْحَلْقُ أَفْضَلُ », pour qui se raser est meilleur ; sauf celui qui enchaîne sa ʿoumra et son pèlerinage : raccourcir est meilleur pour lui (al-Dardīr). Cheveux collés, tressés ou noués : il faut raser (al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb précise : raccourcir n'est meilleur après la ʿoumra que si les jours du pèlerinage sont proches, à partir du début du mois environ.",
    tanbihat: [
      "Si les cheveux sont trop courts pour être raccourcis, il faut raser (al-Ḥaṭṭāb).",
      "Raser une partie et raccourcir le reste suffit, mais c'est déconseillé (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "Ugo compte sur ses doigts. « On a fini la ʿoumra. Le pèlerinage est dans cinq jours. » Il s'est déjà assis chez le barbier, la serviette autour du cou, prêt pour le grand geste. « À blanc ! » lance-t-il. Régnier pose une main sur son épaule. « Et dans cinq jours, tu raseras quoi ? » Ugo ouvre la bouche. Il la referme. Il se regarde dans le petit miroir piqué de rouille, il passe la main dans ses cheveux noirs. « Court, alors, dit-il au barbier. Mais laissez-en. » L'homme éclate de rire et change de ciseaux. « Ceux-là, on les garde pour plus tard. »",
    erreurs_frequentes: [
      "Croire que raccourcir ne vaut rien.",
      "Se raser à blanc après la ʿoumra, à quelques jours du pèlerinage."
    ],
    termes: [
      { ar: "حِلَاق", translit: "hilâq", def: "Se raser la tête à la fin du pèlerinage ou de la ʿoumra ; ce n'est pas un pilier, mais c'est obligatoire." },
      { ar: "تَلْبِيد", translit: "talbîd", def: "Fait de coller les cheveux avec une gomme ou un onguent (pratique de l'état de sacralisation)." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." }
    ],
    quiz: [
      { q: "Pour l'homme, le jour de la fête, qu'est-ce qui est meilleur ?", choix: ["Raccourcir", "Ne rien faire", "Couper une mèche", "Se raser"], bonne: 3, explication: "« وَالْحَلْقُ أَفْضَلُ » (ʿUlaysh)." },
      { q: "Quand vaut-il mieux raccourcir ?", choix: ["Quand il fait froid", "Quand on est jeune", "Après une ʿoumra suivie de près par le pèlerinage", "Jamais"], bonne: 2, explication: "« فَالتَّقْصِيرُ لَهُ أَفْضَلُ لِبَقَاءِ الشَّعَثِ فِي الْحَجِّ » (al-Dardīr)." },
      { q: "Mise en situation : Régnier avait collé ses cheveux avec une gomme en commençant son pèlerinage. Que fait-il le jour de la fête ?", choix: ["Il les rase", "Il en coupe un centimètre", "Il les lave seulement", "Il choisit"], bonne: 0, explication: "« أَوْ لَبَّدَ فَعَلَيْهِ الْحِلَاقُ » (al-Moudawwana, par al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "127–129" },
    alertes: [
      "Al-Kharashī et al-Mawwāq écrivent « مُجْزِئٌ » ; nous gardons « مُجْزٍ ». Même sens (n° 2388).",
      "Al-Ḥaṭṭāb ne commente pas ces mots sous ce titre ; il en parle en expliquant la fiche 10.",
      "Texte de Mawāhib (569/1236) : « أَرَى أَنْ يَحْلِقَ وَيُقَصِّرَ أَحَبُّ إلَيَّ » (« qu'il se rase et raccourcisse ») ; la suite, chez Ibn Rouchd et Ibn ʿArafa, dit que raccourcir est alors meilleur (n° 2421). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 46 (Shamela 21604, page 596) ; témoins : al-Kharashī (91/688–689) ; al-Mawwāq (21611/1219–1220) ; ʿUlaysh (21614/802–803) ; at-Tawḍīḥ (14442/1107)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-12",
    kitab: "haj", bab: "01", fasl: "12", ordre: 12,
    titre: "La femme raccourcit, elle ne se rase pas",
    titre_ar: "وَهُوَ سُنَّةُ الْمَرْأَةِ",
    objectif: "Savoir ce que fait la femme pour ses cheveux.",
    matn: "وَهُوَ سُنَّةُ الْمَرْأَةِ",
    regle_pratique: "La femme raccourcit ses cheveux : c'est obligatoire, et c'est tout ce qu'on lui demande. Elle ne se rase pas la tête : cela lui est interdit, sauf si un mal à la tête l'exige.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Ces passages ne le précisent pas pour elle à part ; pour la règle générale, voir la fiche 17."
    },
    explication: "Khalīl écrit : « la sunna de la femme ». Ne te laisse pas prendre par le mot. Ici, il ne veut pas dire « un geste conseillé, laissé à ton choix ». Il veut dire : sa manière à elle. L'homme choisit entre deux gestes, elle n'en a qu'un. Raser la tête d'une femme, disent les savants, c'est l'abîmer. Le pèlerinage demande un signe, pas une blessure. Même si elle avait collé ses cheveux pour le voyage, alors que l'homme, dans ce cas, devrait se raser : elle les démêle, elle les peigne, et elle raccourcit. Une petite longueur suffit. La fiche suivante dit combien.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Kharashī)", avis: "Les femmes n'ont qu'à raccourcir.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Se raser est interdit à la femme, car cela l'abîme ; permis si elle a un mal à la tête et que cela lui fait du bien.", statut: "non_precise" },
      { auteur: "al-Balansī (par al-Ḥaṭṭāb)", avis: "Se raser lui est déconseillé.", statut: "non_precise" },
      { auteur: "Mālik (par Ibn al-Mawwāz, cité par al-Ḥaṭṭāb)", avis: "Pour la petite fille, il préfère que l'on rase.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : raccourcir est sa manière de faire, « طَرِيقَتُهَا، وَإِلَّا فَهُوَ مُتَعَيَّنٌ فِي حَقِّهَا », et c'est obligatoire pour elle (al-Dardīr). Se raser lui est interdit, « لِأَنَّهُ مُثْلَةٌ », car cela l'abîme (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Avant neuf ans, on peut raser ou raccourcir (al-ʿAdawī, ʿUlaysh).",
      "Le Prophète a dit que les femmes n'ont qu'à raccourcir (par al-Mawwāq)."
    ],
    divergences: [
      "Interdit, pour al-Dasūqī et al-Kharashī ; déconseillé, selon al-Balansī (par at-Tawḍīḥ, cité par al-Ḥaṭṭāb)."
    ],
    exemple: "Victorine a la main sur sa natte. Une natte grise, longue, qui lui bat les reins depuis quarante ans. Autour d'elle, les hommes sortent des boutiques le crâne luisant, et elle a pâli. « Moi aussi, je dois… ? » « Mais non ! » s'écrie Camille. Elle sort de son sac de petits ciseaux de couture. « Toi, tu en donnes un bout. » « Un bout grand comment ? » Camille lui montre le bout de son doigt. Victorine pousse un tel soupir que tout le monde se retourne. Alors elle défait sa natte, lentement, sous son voile, et elle se met à rire toute seule.",
    erreurs_frequentes: [
      "Croire que la femme gagne plus à se raser.",
      "Croire que le mot « sunna » veut dire ici que c'est facultatif."
    ],
    termes: [
      { ar: "حِلَاق", translit: "hilâq", def: "Se raser la tête à la fin du pèlerinage ou de la ʿoumra ; ce n'est pas un pilier, mais c'est obligatoire." },
      { ar: "تَلْبِيد", translit: "talbîd", def: "Fait de coller les cheveux avec une gomme ou un onguent (pratique de l'état de sacralisation)." }
    ],
    quiz: [
      { q: "Que fait la femme pour ses cheveux ?", choix: ["Elle les rase", "Elle les raccourcit", "Rien", "Elle choisit"], bonne: 1, explication: "« وَلَيْسَ عَلَى النِّسَاءِ إلَّا التَّقْصِيرُ » (al-Moudawwana, par al-Kharashī)." },
      { q: "Que veut dire ici « la sunna de la femme » ?", choix: ["Un geste facultatif", "Une habitude ancienne", "Un geste réservé aux jeunes", "Sa manière à elle, la seule"], bonne: 3, explication: "« أَنَّهُ لَيْسَ لِلْمَرْأَةِ إلَّا هُوَ » (al-Kharashī)." },
      { q: "Mise en situation : Camille avait collé ses cheveux pour le voyage. Que fait-elle ?", choix: ["Elle se rase", "Elle offre une bête", "Elle les démêle, puis les raccourcit", "Elle attend un mois"], bonne: 2, explication: "« تُقَصِّرُهُ بَعْدَ زَوَالِ تَلْبِيدِهِ بِالِامْتِشَاطِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "129" },
    alertes: [
      "Texte de ʿUlaysh (21614/803) : « لِأَنَّهُ مِثْلَهُ » (« parce que c'est pareil ») ; lire « مُثْلَةٌ », « parce que cela l'abîme » (al-Ḥaṭṭāb, al-Dasūqī) (n° 2422). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 46 (Shamela 21604, page 596) ; témoins : al-Kharashī et al-ʿAdawī (91/689) ; al-Mawwāq (21611/1220–1221) ; ʿUlaysh (21614/803)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-13",
    kitab: "haj", bab: "01", fasl: "12", ordre: 13,
    titre: "De combien raccourcir, pour la femme et pour l'homme",
    titre_ar: "تَأْخُذُ قَدْرَ الْأُنْمُلَةِ وَالرَّجُلُ مِنْ قُرْبِ أَصْلِهِ",
    objectif: "Savoir de combien raccourcir ses cheveux.",
    matn: "تَأْخُذُ قَدْرَ الْأُنْمُلَةِ وَالرَّجُلُ مِنْ قُرْبِ أَصْلِهِ",
    regle_pratique: "La femme coupe à peu près la longueur d'un bout de doigt, sur toute sa chevelure. L'homme qui raccourcit coupe près de la racine, partout lui aussi. S'il n'a coupé que les pointes, il a mal fait, mais cela suffit.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien sur la longueur. Mais laisser une partie des cheveux sans y toucher ne suffit pas."
    },
    explication: "Regarde le bout de ton index, au-dessus de la dernière pliure. C'est cela, la mesure de la femme. Un peu plus, un peu moins, personne ne sortira une règle. L'homme, lui, doit y aller plus franchement. Mālik a une image : il tond, comme on tond la laine. Les pointes ? Trop timide ! Mais trop timide, ce n'est pas nul. Une seule chose ne se discute pas, pour elle comme pour lui : partout. Les longs, les courts, devant, derrière. On ne donne pas un coin de sa tête à Dieu en gardant le reste pour soi.",
    aqwal: [
      { auteur: "Mālik (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "L'homme ne coupe pas les pointes : il tond. S'il n'a pris que les pointes, il s'est trompé, mais cela suffit.", statut: "non_precise" },
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "L'homme prend de tous ses cheveux ; ce qu'il en prend suffit.", statut: "non_precise" },
      { auteur: "Mālik (al-Mawwāziyya, par al-Ḥaṭṭāb)", avis: "Il n'y a pas de limite connue : ce que l'homme ou la femme en prend suffit.", statut: "non_precise" },
      { auteur: "Ibn Farḥoūn (par al-Ḥaṭṭāb)", avis: "La femme doit prendre de tous ses cheveux, les longs et les courts.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : la femme prend « مِنْ جَمِيعِ شَعْرِهَا قَدْرَ الْأُنْمُلَةِ », de tous ses cheveux, un bout de doigt, un peu plus ou un peu moins ; l'homme, près de la racine, de préférence ; les pointes suffisent (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb : ces mesures disent ce qui est mieux, et non ce qui est obligatoire.",
    tanbihat: [
      "ʿĀ'icha coupait à peu près le bout de ses mèches (par al-Mawwāq)."
    ],
    divergences: [],
    exemple: "« Un bout de doigt, dit Emeline. Le mien ou le tien ? » Elles comparent leurs index, sérieusement, comme deux couturières. Celui de Servane est plus long. « Le tien, alors. Tu couperas moins. » Emeline rassemble toute sa chevelure dans son poing. Les longues mèches, d'accord. Et les petites, derrière l'oreille, celles qui s'échappent toujours ? Servane les attrape une par une. « Celles-là aussi. » Les ciseaux crissent. Une pluie de petits cheveux bruns sur la serviette. Emeline secoue la tête, étonnée de se sentir si légère. « On ne voit même pas la différence. » Servane replie la serviette. « Lui, Il la voit. »",
    erreurs_frequentes: [
      "Couper trois cheveux et s'arrêter là.",
      "Oublier les mèches courtes."
    ],
    termes: [
      { ar: "حِلَاق", translit: "hilâq", def: "Se raser la tête à la fin du pèlerinage ou de la ʿoumra ; ce n'est pas un pilier, mais c'est obligatoire." }
    ],
    quiz: [
      { q: "Quelle longueur la femme coupe-t-elle ?", choix: ["Un bout de doigt, environ", "La moitié", "Une main", "Jusqu'à la racine"], bonne: 0, explication: "« تَأْخُذُ قَدْرَ الْأُنْمُلَةِ » (Khalīl)." },
      { q: "L'homme n'a coupé que ses pointes, sur toute la tête. Cela suffit-il ?", choix: ["Non, c'est nul", "Oui, mais il aurait dû couper plus court", "Oui, contre une bête", "Non, il doit se raser"], bonne: 1, explication: "« فَإِنْ أَخَذَ مِنْ أَطْرَافِهِ أَخْطَأَ وَأَجْزَأَ » (al-Dardīr)." },
      { q: "Mise en situation : Emeline n'a coupé que deux mèches, devant. Que lui dis-tu ?", choix: ["« C'est parfait »", "« Tu dois une bête »", "« Rase tout »", "« Continue : il faut en prendre partout »"], bonne: 3, explication: "« وَلَا يَجُوزُ لَهُمَا أَنْ يُقَصِّرَا بَعْضًا وَيُبْقَيَا بَعْضًا » (par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "129" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 46 (Shamela 21604, page 596) ; témoins : al-Kharashī et al-ʿAdawī (91/689) ; al-Mawwāq (21611/1221) ; ʿUlaysh (21614/803)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-14",
    kitab: "haj", bab: "01", fasl: "12", ordre: 14,
    titre: "Puis aller faire le grand tour",
    titre_ar: "ثُمَّ يُفِيضُ",
    objectif: "Savoir quand aller faire le grand tour.",
    matn: "ثُمَّ يُفِيضُ",
    regle_pratique: "Tes cheveux coupés, va à La Mecque faire les sept tours du grand tour, le jour même, encore vêtu en pèlerin. Le grand tour est un pilier ; se dépêcher est recommandé. Puis reviens à Minā.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien si on le fait dans les jours qui suivent. Le retarder jusqu'au mois suivant coûte une bête (fiche 18)."
    },
    explication: "Quatre gestes dans la même journée, dans cet ordre : les cailloux, la bête, les cheveux, et la Kaʿba. Tu l'as quittée il y a deux jours, et tu reviens différent. Fatigué, le crâne nu, avec ta poussière de Mouzdalifa. On t'invite à venir tel quel, dans tes deux tissus de pèlerin, sans traîner : juste le temps de faire ce qui ne peut pas attendre. Et ensuite ? Tu aimerais rester, tourner encore, savourer. Mālik préfère que tu rentres à Minā. Tes nuits sont là-bas. L'amour de la Kaʿba, ce jour-là, c'est aussi de savoir la quitter.",
    aqwal: [
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Il est recommandé de faire le grand tour dans ses deux vêtements de pèlerin.", statut: "non_precise" },
      { auteur: "Mālik (par al-Ḥaṭṭāb)", avis: "Le grand tour fini, il préfère que l'on retourne à Minā, sans faire d'autres tours en plus.", statut: "non_precise" },
      { auteur: "Ibn al-Jallāb (at-Tawḍīḥ)", avis: "On peut le retarder jusqu'au dernier jour de Minā ; se dépêcher est meilleur.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé de le faire « فِي ثَوْبَيْ إحْرَامِهِ وَعَقِبَ حَلْقِهِ », dans ses vêtements de pèlerin, juste après les cheveux, sans tarder plus qu'il ne faut (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Son temps commence à l'aube du jour de la fête (al-ʿAdawī, ʿUlaysh), mais il vient après les cailloux (fiche 26).",
      "Si l'appel à la prière retentit pendant que tu es à La Mecque, tu peux y prier avant de rentrer (Mālik, par al-Ḥaṭṭāb).",
      "Tu n'as pas encore fait tes sept trajets entre Ṣafā et Marwa ? Fais-les juste après (haj-01-06-21)."
    ],
    divergences: [],
    exemple: "« On se change d'abord ? » Thibaud a déjà sorti son pantalon. Mahaut secoue la tête : « Comme ça. » Ils sont affreux, tous les deux. Lui, le crâne rouge, le tissu blanc devenu gris. Elle, les yeux cernés, une feuille séchée accrochée à la manche. Ils marchent vers la Kaʿba, et personne ne les regarde, parce que tout le monde leur ressemble. Un tour. Deux tours. Au septième, Thibaud s'arrête, la main sur la poitrine. « Je resterais bien là toute la nuit. » « Moi aussi. » Un silence. Elle le tire par le coude. « Minā. » Il recule, à petits pas, sans tourner le dos tout de suite.",
    erreurs_frequentes: [
      "Remettre le grand tour à plus tard sans raison, et l'oublier.",
      "Rester dormir à La Mecque au lieu de rentrer à Minā."
    ],
    termes: [
      { ar: "طَوَافُ الْإِفَاضَةِ", translit: "tawâfou l-ifâda", def: "Le grand tour : les sept tours obligatoires de la Kaʿba, après ʿArafa." }
    ],
    quiz: [
      { q: "Quand fait-on le grand tour, de préférence ?", choix: ["La veille de ʿArafa", "Un mois après", "Le jour de la fête, après les cheveux", "Avant les cailloux"], bonne: 2, explication: "« ثُمَّ يُفِيضُ » (Khalīl), après les cheveux." },
      { q: "Dans quels vêtements ?", choix: ["Ceux du pèlerin, de préférence", "Des habits neufs, obligatoirement", "Des habits noirs", "Peu importe, mais parfumés"], bonne: 0, explication: "« يُسْتَحَبُّ لِلْحَاجِّ أَنْ يَطُوفَ لِلْإِفَاضَةِ فِي ثَوْبَيْ إحْرَامِهِ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Thibaud a fini son grand tour, et la soirée commence. Que lui conseilles-tu ?", choix: ["De rentrer chez lui", "De retourner à Minā", "De faire dix tours de plus", "D'aller à ʿArafa"], bonne: 1, explication: "« أَنْ يَرْجِعَ إلَى مِنًى، وَلَا يَتَنَفَّلُ بِطَوَافٍ » (Mālik, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "129" },
    alertes: [
      "Texte d'al-Mawwāq (21611/1221) : « لِجَوَازِ الْإِفَاضَةِ » (« pour la permission du grand tour ») ; le contexte demande « لِطَوَافِ الْإِفَاضَةِ », « pour faire le grand tour » (n° 2423). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 46 (Shamela 21604, page 596) ; témoins : al-Kharashī et al-ʿAdawī (91/689) ; al-Mawwāq (21611/1221) ; ʿUlaysh (21614/803–804) ; at-Tawḍīḥ (14442/1110–1111)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-15",
    kitab: "haj", bab: "01", fasl: "12", ordre: 15,
    titre: "Après lui, tout redevient permis, si l'on s'est rasé",
    titre_ar: "وَحَلَّ بِهِ مَا بَقِيَ إنْ حَلَقَ",
    objectif: "Savoir quand l'état de pèlerin est complètement terminé.",
    matn: "وَحَلَّ بِهِ مَا بَقِيَ إنْ حَلَقَ",
    regle_pratique: "Tout te redevient permis, même l'intimité du couple, le mariage et la chasse, quand quatre choses sont faites : les cailloux de la grande stèle (ou leur heure passée), les cheveux, le grand tour, et les sept trajets entre Ṣafā et Marwa. S'il en manque une, attends.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Reprendre l'intimité avant que tout soit fait coûte au moins une bête (fiche 16)."
    },
    explication: "La petite sortie t'avait rendu ta chemise. La grande te rend le reste. On l'attend, on la guette, on court même un peu, avouons-le. Mais fais tes comptes avant d'ouvrir les bras. As-tu coupé tes cheveux ? Khalīl le rappelle en deux mots, parce que l'on oublie. As-tu fait tes trajets entre Ṣafā et Marwa ? Beaucoup les ont faits à l'arrivée ; ceux qui ne les ont pas faits doivent les faire maintenant. Quatre cases à cocher. Quand la dernière est cochée, le pèlerinage te lâche la main. Il reste des nuits à Minā et des cailloux. Mais toi, tu es libre.",
    aqwal: [
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Celui qui n'a pas fait ses trajets avant ʿArafa n'est libéré qu'après le grand tour et les trajets.", statut: "non_precise" },
      { auteur: "al-Kharashī", avis: "Alors tout ce qui était interdit ou déconseillé redevient permis : l'intimité, la chasse, le parfum. Les nuits de Minā qui restent n'y changent rien.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est la grande sortie, « وَهُوَ التَّحَلُّلُ الْأَكْبَرُ », si l'on s'est rasé ou si l'on a raccourci, et si l'on avait déjà fait ses trajets ; sinon, il faut d'abord les faire (al-Dardīr). Les cailloux doivent être jetés, ou leur heure passée (al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb insiste sur les trajets : sans eux, la grande sortie n'a pas lieu, et tous les textes de l'école le disent clairement.",
    tanbihat: [
      "La règle est la même pour la femme."
    ],
    divergences: [],
    exemple: "« Cailloux ? » « Faits. » « Cheveux ? » Nils se frotte le crâne. « Faits. » « Grand tour ? » « On en sort ! » Paloma tient un petit papier plié, elle coche au crayon. Ils sont mariés depuis onze mois, et ils ont l'air de deux écoliers qui préparent une évasion. « Trajets ? » Silence. Nils arrête de sourire. « On les a faits en arrivant… non ? » « Toi, oui. Moi, j'avais mes règles, tu te souviens ? On a dit : plus tard. » Il regarde la longue galerie, là-bas, entre les deux collines. Il lui prend le sac des épaules. « Alors on y va. Je marche avec toi. »",
    erreurs_frequentes: [
      "Oublier ses trajets et se croire libre.",
      "Croire qu'il faut attendre la fin des jours de Minā."
    ],
    termes: [
      { ar: "التَّحَلُّلُ الْأَكْبَرُ", translit: "at-tahalloulou l-akbar", def: "La grande sortie : après le grand tour, et les trajets s'il en reste à faire, tout redevient permis." },
      { ar: "طَوَافُ الْإِفَاضَةِ", translit: "tawâfou l-ifâda", def: "Le grand tour : les sept tours obligatoires de la Kaʿba, après ʿArafa." },
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." }
    ],
    quiz: [
      { q: "Qu'est-ce qui redevient permis après le grand tour, si tout est fait ?", choix: ["Seulement le parfum", "Seulement la chasse", "Rien", "Tout, même l'intimité du couple"], bonne: 3, explication: "« وَحَلَّ بِهِ مَا بَقِيَ » (Khalīl)." },
      { q: "On a fait le grand tour, mais pas encore coupé ses cheveux. Est-on libéré ?", choix: ["Oui", "Oui, contre une bête", "Non", "Oui, mais seulement le soir"], bonne: 2, explication: "« إنْ حَلَقَ » (Khalīl) : à condition de s'être rasé." },
      { q: "Mise en situation : Paloma a tout fait, sauf ses trajets entre Ṣafā et Marwa. Où en est-elle ?", choix: ["Complètement libérée", "Pas encore libérée : elle fait d'abord ses trajets", "Son pèlerinage est perdu", "Elle recommence ʿArafa"], bonne: 1, explication: "« وَإِلَّا لَمْ يَحِلَّ إلَّا بِسَعْيِهِ بَعْدَ الْإِفَاضَةِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "129–130" },
    alertes: [
      "Dans Mawāhib, la parenthèse qui ouvre ces mots manque. ʿUlaysh écrit « وَإِنْ حَلَقَ » (« même s'il s'est rasé ») ; nous gardons « إنْ حَلَقَ », « s'il s'est rasé » (n° 2389). Le sens change.",
      "La remarque sur la femme reprend ce qu'al-Dasūqī dit de la petite sortie (fiche 03).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 46–47 (Shamela 21604, pages 596–597) ; témoins : al-Kharashī (91/689) ; al-Mawwāq (21611/1222) ; ʿUlaysh (21614/804)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-12-16",
    kitab: "haj", bab: "01", fasl: "12", ordre: 16,
    titre: "Des rapports conjugaux avant de se raser obligent à une bête ; la chasse, non",
    titre_ar: "وَإِنْ وَطِئَ قَبْلَهُ فَدَمٌ بِخِلَافِ الصَّيْدِ",
    objectif: "Savoir ce que coûte l'intimité reprise trop tôt.",
    matn: "وَإِنْ وَطِئَ قَبْلَهُ فَدَمٌ بِخِلَافِ الصَّيْدِ",
    regle_pratique: "Tu as fait le grand tour, mais tu n'as pas encore coupé tes cheveux ? N'aie pas encore de rapports avec ton conjoint : cela coûterait une bête. La chasse ou le parfum, à ce moment-là, ne coûtent rien.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Des rapports à ce moment-là coûtent une bête. Le pèlerinage reste valable."
    },
    explication: "Il ne restait que les cheveux. Une paire de ciseaux, deux minutes. Et on n'a pas attendu. Le pèlerinage n'est pas gâché, le grand tour est fait ; mais cette hâte a un prix, une bête. Pourquoi alors ne rien demander à celui qui a chassé au même moment ? Parce que les deux ne pèsent pas pareil. Entre tous les interdits du pèlerin, l'union du couple est le plus lourd ; la chasse est plus légère. Attention, tout change s'il manquait aussi les trajets entre Ṣafā et Marwa : là, même la chasse se paie. Moralité ? Garde des ciseaux dans ta poche.",
    aqwal: [
      { auteur: "al-Kharashī", avis: "Des rapports entre le grand tour et les cheveux : une bête. La chasse au même moment : rien, car elle est plus légère.", statut: "non_precise" },
      { auteur: "al-ʿAdawī", avis: "Avant les trajets entre Ṣafā et Marwa, les rapports demandent une bête, et la chasse, sa propre compensation.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَدَمٌ بِخِلَافِ الصَّيْدِ », une bête pour les rapports, rien pour la chasse, « لِخِفَّتِهِ عَنْ الْوَطْءِ », car elle est plus légère ; mais avant les trajets, les deux se paient (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Pour les rapports avant le grand tour, la règle est plus grave et sera vue plus loin, avec les interdits du pèlerin."
    ],
    divergences: [
      "Al-Mawwāq avait d'abord compris « avant le grand tour », puis il s'est corrigé lui-même : il s'agit d'« avant les cheveux ». Al-Dasūqī, d'après al-Bannānī, le confirme."
    ],
    exemple: "Loup a retrouvé la paire de ciseaux sous le lit, le lendemain matin. Il s'assoit au bord du matelas, il la tourne entre ses doigts, et il ne dit rien pendant un long moment. « On avait tout fait, murmure Wilhelmine. Tout. » « Sauf ça. » Elle se cache le visage dans l'oreiller. Il voudrait rire, il n'y arrive pas tout à fait. « C'est perdu ? Dis-moi que ce n'est pas perdu. » « Ce n'est pas perdu. C'est une bête. » Elle relève la tête, les cheveux en bataille. Il lui tend les ciseaux. « Coupe d'abord. Après, on ira voir le marchand. »",
    erreurs_frequentes: [
      "Croire son pèlerinage annulé, et ne rien réparer.",
      "Oublier ses cheveux en rentrant tard du grand tour."
    ],
    termes: [
      { ar: "جِمَاع", translit: "jimâʿ", def: "Rapport conjugal." },
      { ar: "طَوَافُ الْإِفَاضَةِ", translit: "tawâfou l-ifâda", def: "Le grand tour : les sept tours obligatoires de la Kaʿba, après ʿArafa." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Des rapports après le grand tour, mais avant les cheveux :", choix: ["Une bête", "Rien", "Le pèlerinage est nul", "Un pauvre à nourrir"], bonne: 0, explication: "« وَإِنْ وَطِئَ قَبْلَهُ فَدَمٌ » (Khalīl)." },
      { q: "Et la chasse, au même moment ?", choix: ["Une bête", "Deux bêtes", "Trois jours de jeûne", "Rien"], bonne: 3, explication: "« بِخِلَافِ الصَّيْدِ » (Khalīl)." },
      { q: "Mise en situation : Loup et Wilhelmine demandent si leur pèlerinage est perdu. Que réponds-tu ?", choix: ["« Oui, recommencez »", "« Non, et vous ne devez rien »", "« Non, mais il faut offrir une bête »", "« Oui, sauf si vous jeûnez »"], bonne: 2, explication: "« فَعَلَيْهِ دَمٌ » (al-Kharashī) : les textes ne parlent que d'une bête, pas d'un pèlerinage perdu." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "130" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr, al-Dasūqī et al-Kharashī. La page indiquée est celle où ces mots prendraient place.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 47 (Shamela 21604, page 597) ; témoins : al-Kharashī et al-ʿAdawī (91/689) ; al-Mawwāq (21611/1222) ; ʿUlaysh (21614/804)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-393 */
]);
