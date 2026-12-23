/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 40 — v40.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : fin du faṣl sal-01-15 (la prière du voyageur).
   v40.0 : unité 196 — sal-01-15-41d, -41e, -42 et synthèse sal-01-15-syn, fin du faṣl (Mawāhib, t. 2, p. 158 ;
           al-Dardīr / al-Dasūqī, t. 1, p. 372) (2026-12-23) ; nouvelle partie : sal-01-p39.js est figé à ≈ 169 Ko ; n° 1246, 1247 ;
           témoins : al-Kharashī et al-ʿAdawī (91/426), al-Mawwāq (21611/670). */
App.data.ajouterFiches([
  /* Unité 196 — fin du faṣl sal-01-15 et synthèse */
  {
    id: "sal-01-15-41d",
    kitab: "sal", bab: "01", fasl: "15", ordre: 41,
    titre: "Ni si la cause survient après la première prière",
    titre_ar: "وَلَا إنْ حَدَثَ السَّبَبُ بَعْدَ الْأُولَى",
    objectif: "Savoir que la raison de réunir doit exister quand on commence la première prière.",
    matn: "وَلَا إنْ حَدَثَ السَّبَبُ بَعْدَ الْأُولَى",
    regle_pratique: "Si la pluie ne commence, ou si le voyage n'est décidé, qu'après le début de la première prière, on ne réunit pas : la seconde se prie à son heure ; mais ceux qui ont réuni quand même n'ont rien à refaire.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Ceux qui ont réuni dans ce cas : « فَلَا شَيْءَ عَلَيْهِمْ » (al-Dasūqī)."
    },
    explication: "Al-Dardīr : la raison peut être « مِنْ مَطَرٍ أَوْ سَفَرٍ ». Il suffit qu'elle survienne après le début de la première prière ; à plus forte raison après sa fin. Pourquoi ? L'intention de réunir doit se former au début de la première, « وَهُوَ الرَّاجِحُ ». À ce moment-là, rien ne permettait encore de réunir. Al-Dasūqī explique l'indulgence pour ceux qui ont réuni : un autre avis place cette intention à la seconde prière, et cette intention est obligatoire sans être une condition de validité.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "« إنْ حَدَثَ مَطَرٌ بَعْدَ صَلَاةِ الْمَغْرِبِ فَلَا جَمْعَ ».", statut: "non_precise" },
      { auteur: "Avis rapporté sans attribution (al-Dasūqī)", avis: "L'intention de réunir se forme à la seconde prière.", statut: "qawl" }
    ],
    muatamad: "Confirmé : pas de réunion, l'intention étant due au début de la première prière, « وَهُوَ الرَّاجِحُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Mawwāq cite Ibn Yaḥyā : la même règle s'applique au voyageur qui ne décide de partir qu'après avoir prié la première.",
      "Al-Dasūqī : l'intention de diriger, elle, se forme à chacune des deux prières, sans divergence."
    ],
    divergences: [
      "Concordance : al-Dardīr, al-Dasūqī et al-Kharashī disent tous la réunion exclue, et sans reprise pour ceux qui l'ont faite. Al-Ḥaṭṭāb ne cite pas ce segment ; sous « وَلَمْ يَرْتَحِلْ », il rapporte d'al-Fākihānī que l'intention se forme au début de la première (fiche 36)."
    ],
    exemple: "Le ciel est clair quand le groupe prie le maghrib. Juste après le salut, un orage éclate. On ne réunit pas : chacun prie le ʿishāʾ à son heure.",
    erreurs_frequentes: [
      "Réunir parce que la pluie s'est mise à tomber pendant ou après le maghrib.",
      "Confondre avec la fiche 41b : là, la pluie tombait déjà au début et s'est arrêtée ensuite."
    ],
    termes: [
      { ar: "نِيَّةُ الْجَمْعِ", translit: "niyyatou l-jamʿ", def: "L'intention de réunir deux prières ; selon l'avis le plus fort, elle se forme au début de la première." },
      { ar: "جَمْع", translit: "jamʿ", def: "Jonction de deux prières en un seul temps (à ʿArafa, la nuit de pluie, en voyage)." }
    ],
    quiz: [
      { q: "Mise en situation : l'orage éclate juste après le salut du maghrib. Que fait le groupe ?", choix: ["Il prie le ʿishāʾ à son heure", "Il réunit aussitôt", "Il refait le maghrib pour réunir", "Il laisse le ʿishāʾ"], bonne: 0, explication: "« فَلَا جَمْعَ » (Ibn al-Qāsim)." },
      { q: "Sur quoi repose cette règle ?", choix: ["Sur la durée de la pluie", "Sur le nombre de fidèles", "Sur l'heure du coucher", "Sur l'intention de réunir, due au début de la première prière"], bonne: 3, explication: "« بِنَاءً عَلَى وُجُوبِ نِيَّةِ الْجَمْعِ عِنْدَ الْأُولَى »." },
      { q: "Ceux qui ont réuni quand même doivent-ils refaire leur prière ?", choix: ["Oui, les deux", "Non", "Oui, la seconde à jamais", "Oui, la première"], bonne: 1, explication: "« فَلَا شَيْءَ عَلَيْهِمْ »." },
      { q: "Un voyageur prie le ẓuhr, puis décide seulement après de partir. Peut-il avancer le ʿaṣr ?", choix: ["Oui, toujours", "Oui, s'il est pressé", "Non, la même règle s'applique", "Oui, s'il voyage en groupe"], bonne: 2, explication: "« الْمُسَافِرُ يَعْزِمُ عَلَى الرَّحِيلِ بَعْدَ أَنْ صَلَّى الْأُولَى » (par al-Mawwāq)." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "372" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas (n° 1164).",
      "Qualification : « haram » traduit « لَا يَجُوزُ » (al-Dardīr) ; nature « autre ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 372 (Shamela 21604, page 371) ; témoins : al-Kharashī et al-ʿAdawī (91/426) ; al-Mawwāq (21611/670)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-15-41e",
    kitab: "sal", bab: "01", fasl: "15", ordre: 41,
    titre: "Ni la femme et le faible chez eux",
    titre_ar: "وَلَا الْمَرْأَةُ وَالضَّعِيفُ بِبَيْتِهِمَا",
    objectif: "Savoir si ceux qui prient chez eux, à côté de la mosquée, réunissent quand le groupe réunit.",
    matn: "وَلَا الْمَرْأَةُ وَالضَّعِيفُ بِبَيْتِهِمَا",
    regle_pratique: "La femme, le malade ou la personne faible qui prie chez elle, à côté de la mosquée, ne réunit pas le maghrib et le ʿishāʾ à cause de la pluie ; si elle l'a fait en suivant le groupe de la mosquée, il n'y a rien à lui reprocher.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "S'ils ont réuni en suivant le groupe de la mosquée : « فَلَا شَيْءَ عَلَيْهِمَا » (al-Dasūqī)."
    },
    explication: "Al-Dardīr en donne la raison : « إذْ لَا ضَرَرَ عَلَيْهِمَا فِي عَدَمِ الْجَمْعِ ». Ils sont déjà chez eux : attendre l'heure du ʿishāʾ ne les expose pas à la pluie. Le « faible » est celui que la maladie ou une autre cause empêche de sortir (al-Kharashī). Al-Dasūqī précise la portée : l'interdit vise le fait de réunir de leur côté, « اسْتِقْلَالًا » ; s'ils suivent le groupe, on tient compte de l'avis qui le permet.",
    aqwal: [
      { auteur: "Abū ʿImrān ; ʿAbd al-Ḥaqq (par al-Kharashī et al-Mawwāq)", avis: "La femme voisine de la mosquée prie avec les gens depuis chez elle, mais « لَا تَجْمَعُ مَعَهُمْ ».", statut: "non_precise" },
      { auteur: "D'autres, non nommés (par al-Kharashī et Ibn Yūnus, cité par al-Mawwāq)", avis: "Elle réunit avec eux, comme celui qui est en retraite à la mosquée, pour le mérite du groupe.", statut: "qawl" }
    ],
    muatamad: "Confirmé : ils ne réunissent pas chez eux (al-Dardīr) ; rien ne leur est reproché s'ils l'ont fait en suivant le groupe (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Kharashī signale que la divergence, rapportée pour la femme, vaut apparemment aussi pour la personne faible."
    ],
    divergences: [
      "Point à comparer — la femme voisine de la mosquée : Abū ʿImrān et ʿAbd al-Ḥaqq l'excluent ; d'autres la comparent à celui qui est en retraite à la mosquée (fiche 41)."
    ],
    exemple: "Fatima habite contre la mosquée et prie chez elle. Un soir d'orage, elle entend que le groupe réunit. Elle prie le maghrib, puis le ʿishāʾ quand son heure est venue.",
    erreurs_frequentes: [
      "Réunir chez soi parce qu'il pleut fort dehors.",
      "Croire que la règle vise la femme qui prie à la mosquée : elle vise celle qui prie chez elle."
    ],
    termes: [
      { ar: "لَيْلَةُ الْمَطَرِ", translit: "laylatou l-matar", def: "Nuit de pluie : nuit où l'on joint le maghrib et le ʿishāʾ en groupe." },
      { ar: "الْعِشَاءَانِ", translit: "al-ʿichâ'ân", def: "Les deux prières du soir : le maghrib et le ʿishāʾ." }
    ],
    quiz: [
      { q: "Mise en situation : Fatima prie chez elle, à côté de la mosquée, un soir d'orage. Quand prie-t-elle le ʿishāʾ ?", choix: ["Juste après le maghrib", "À son heure", "Avant le maghrib", "Le lendemain"], bonne: 1, explication: "« وَلَا الْمَرْأَةُ وَالضَّعِيفُ بِبَيْتِهِمَا »." },
      { q: "Pourquoi ne réunit-elle pas ?", choix: ["Parce qu'attendre ne lui cause pas de gêne", "Parce qu'elle prie à voix basse", "Parce qu'elle est trop près de la mosquée", "Parce que l'appel ne la concerne pas"], bonne: 0, explication: "« إذْ لَا ضَرَرَ عَلَيْهِمَا فِي عَدَمِ الْجَمْعِ »." },
      { q: "Et si elle a réuni en suivant le groupe de la mosquée ?", choix: ["Elle refait les deux prières", "Elle refait le ʿishāʾ à jamais", "Elle n'a rien à refaire", "Elle se prosterne pour l'oubli"], bonne: 2, explication: "« فَلَا شَيْءَ عَلَيْهِمَا »." },
      { q: "Qui est « le faible » dans ce texte, selon al-Kharashī ?", choix: ["Le pauvre", "Le voyageur", "Le débutant", "Celui qu'une maladie ou autre chose affaiblit"], bonne: 3, explication: "« وَالضَّعِيفَ مِنْ مَرَضٍ، أَوْ غَيْرِهِ »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "372" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas (n° 1164).",
      "Texte : chez al-Mawwāq (21611/670), « جَمَعَ مَعَهُمْ كَالْمُعْتَكِفِ » est au masculin alors qu'il s'agit de la femme ; le sens est assuré par al-Kharashī (« تَجْمَعُ الْمَرْأَةُ ») (n° 1246).",
      "Qualification : « haram » traduit « لَا يَجُوزُ » (al-Dasūqī, al-Kharashī) ; nature « autre ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 372 (Shamela 21604, page 371) ; témoins : al-Kharashī et al-ʿAdawī (91/426) ; al-Mawwāq (21611/670)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-15-42",
    kitab: "sal", bab: "01", fasl: "15", ordre: 42,
    titre: "Ni celui qui prie seul à la mosquée, ni un groupe qui n'a pas de gêne",
    titre_ar: "وَلَا مُنْفَرِدٌ بِمَسْجِدٍ كَجَمَاعَةٍ لَا حَرَجَ عَلَيْهِمْ",
    objectif: "Savoir que cette réunion suppose un groupe, et une gêne à rentrer de nuit.",
    matn: "وَلَا مُنْفَرِدٌ بِمَسْجِدٍ كَجَمَاعَةٍ لَا حَرَجَ عَلَيْهِمْ",
    regle_pratique: "Celui qui prie seul à la mosquée ne réunit pas le maghrib et le ʿishāʾ à cause de la pluie, sauf l'imam attitré qui rentre ensuite chez lui ; un groupe qui loge sur place, là même où il prie, ne réunit pas non plus, sauf à suivre des gens venus d'ailleurs.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Le passage ne précise pas d'effet pour eux."
    },
    explication: "Le fidèle seul : al-Dardīr dit qu'il rentre et prie le ʿishāʾ chez lui. Al-Kharashī en donne la raison : « لِأَنَّ شَرْطَ الْجَمْعِ الْجَمَاعَةُ ». L'imam attitré fait exception, car, même seul, il compte comme un groupe. Al-Ḥaṭṭāb rapporte ce cas d'Ibn Nājī, d'après al-Ghubrīnī. Le groupe sans gêne : ce sont, par exemple, « كَأَهْلِ الزَّوَايَا وَالرُّبُطِ », qui vivent là où ils prient. Ils n'ont pas à ressortir : la raison de réunir disparaît. Ils réunissent seulement en suivant un imam ou des fidèles venus de l'extérieur.",
    aqwal: [
      { auteur: "Abū l-Qāsim al-Ghubrīnī, approuvé par Ibn Nājī (par al-Ḥaṭṭāb)", avis: "L'imam attitré, seul, réunit la nuit de pluie, et dit seulement « سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ » en se redressant ; certains maîtres ajoutent « رَبَّنَا وَلَكَ الْحَمْدُ ». Ibn Nājī : « وَالْأَقْرَبُ عِنْدِي هُوَ الْأَوَّلُ ».", statut: "non_precise" },
      { auteur: "Al-Māzarī (par al-Mawwāq)", avis: "Ceux qui restent à la mosquée pour les prières de nuit du Ramadan ne réunissent pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : ni le fidèle seul, sauf l'imam attitré, ni le groupe qui n'a pas de gêne (al-Dardīr). Al-Dasūqī précise que l'imam attitré ne réunit seul que s'il rentre ensuite chez lui.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dasūqī distingue ce cas de l'imam en retraite (fiche 41) : celui-ci ne sort pas et doit laisser un autre diriger ; l'imam qui rentre chez lui n'a pas besoin de remplaçant."
    ],
    divergences: [
      "Point à comparer — ceux qui logent dans une école religieuse. S'ils habitent là même où l'on prie : tous s'accordent, ils ne réunissent qu'en suivant d'autres. S'ils habitent à part : al-Barmūnī et al-Misnāwī leur permettent de réunir ; Bn (Muḥammad al-Bunānī) ne le permet qu'en suivant d'autres (al-Dasūqī).",
      "Point à comparer — le voisin de la mosquée : Ibn ʿArafa le fait réunir sans autre condition ; Bn lui oppose Ibn Yūnus, qui le permet pour le mérite du groupe, donc à la suite des autres."
    ],
    exemple: "Un soir d'orage, Omar arrive dans une mosquée vide et prie le maghrib seul : il priera le ʿishāʾ à son heure. Dans un centre où douze étudiants dorment dans la salle de prière, ils ne réunissent pas non plus entre eux.",
    erreurs_frequentes: [
      "Réunir seul à la mosquée parce qu'il pleut.",
      "Réunir entre personnes logées sur place, qui n'ont pas à ressortir."
    ],
    termes: [
      { ar: "مُنْفَرِد", translit: "mounfarid", def: "Celui qui prie seul ; même sens que fadhdh." },
      { ar: "رَاتِب", translit: "râtib", def: "Imam attitré d'une mosquée." }
    ],
    quiz: [
      { q: "Mise en situation : Omar, simple fidèle, est seul à la mosquée un soir d'orage. Que fait-il du ʿishāʾ ?", choix: ["Il le réunit au maghrib", "Il le prie avant le maghrib", "Il le prie à son heure", "Il le laisse"], bonne: 2, explication: "« وَلَا مُنْفَرِدٌ بِمَسْجِدٍ »." },
      { q: "Qui peut réunir seul à la mosquée ?", choix: ["Le muezzin", "L'imam attitré qui rentre ensuite chez lui", "Le voisin", "Le plus âgé"], bonne: 1, explication: "« إلَّا أَنْ يَكُونَ رَاتِبًا فَيَجْمَعُ »." },
      { q: "Pourquoi le groupe logé sur place ne réunit-il pas ?", choix: ["Parce qu'il est trop petit", "Parce qu'il n'a pas d'imam", "Parce qu'il est en voyage", "Parce qu'il n'a pas de gêne à prier chaque prière à son heure"], bonne: 3, explication: "« أَيْ لَا مَشَقَّةَ عَلَيْهِمْ فِي إيقَاعِ كُلِّ صَلَاةٍ فِي وَقْتِهَا »." },
      { q: "Quand ces gens logés sur place peuvent-ils réunir ?", choix: ["Quand ils suivent des fidèles ou un imam venus de l'extérieur", "Quand ils sont plus de dix", "Quand il neige", "Jamais"], bonne: 0, explication: "« إلَّا أَنْ يَجْمَعُوا تَبَعًا لِمَنْ يَأْتِي لِلصَّلَاةِ مَعَهُمْ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "158" },
    alertes: [
      "Texte : le « ص » de Mawāhib ne cite que « وَلَا مُنْفَرِدٌ بِمَسْجِدٍ » ; la suite est complétée d'après al-Dardīr ; le Mukhtaṣar seul porte « مفرد » (n° 1216).",
      "Texte : al-Kharashī (91/426) porte « فِي الْأَسْفَارِ » (« en voyage ») pour « الْإِسْفَارِ » (tant qu'il reste de la lumière) ; passage non utilisé (n° 1247).",
      "Qualification : « haram » traduit « لَا يَجُوزُ لَهُمْ الْجَمْعُ » (al-Kharashī) ; nature « autre ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 372 (Shamela 21604, page 371) ; témoins : al-Kharashī et al-ʿAdawī (91/426) ; al-Mawwāq (21611/670)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-15-syn",
    type: "synthese",
    kitab: "sal", bab: "01", fasl: "15",
    titre: "La prière du voyageur et la réunion de deux prières",
    quiz: [
      { q: "À partir de quelle distance raccourcit-on ?",
        choix: ["Dix milles", "Un barīd", "Deux barīd", "Quatre barīd, soit quarante-huit milles"],
        bonne: 3,
        explication: "Voir la fiche 02." },
      { q: "Quelles prières se raccourcissent ?",
        choix: ["Toutes", "Le maghrib et le ʿishāʾ", "Le ẓuhr, le ʿaṣr et le ʿishāʾ", "Le ṣubḥ et le ẓuhr"],
        bonne: 2,
        explication: "Voir la fiche 10." },
      { q: "Mise en situation : en voyage, Inès s'installe dans une ville avec l'intention d'y rester quatre jours pleins. Comment prie-t-elle ?",
        choix: ["En entier", "Elle raccourcit", "Elle raccourcit deux jours seulement", "Elle choisit"],
        bonne: 0,
        explication: "Voir la fiche 21." },
      { q: "Un résident prie le ẓuhr derrière un voyageur qui raccourcit. Que fait-il au salut de l'imam ?",
        choix: ["Il salue avec lui", "Il se lève et achève ses quatre rakʿa", "Il recommence sa prière", "Il se prosterne pour l'oubli"],
        bonne: 1,
        explication: "Voir la fiche 22d." },
      { q: "Faut-il être pressé pour réunir le ẓuhr et le ʿaṣr en voyage, selon l'avis répandu ?",
        choix: ["Oui", "Oui, sauf la femme", "Non", "Oui, si le voyage est court"],
        bonne: 2,
        explication: "Voir les fiches 34 et 34b." },
      { q: "Mise en situation : le voyageur a réuni pour partir, puis une panne le retient. Que fait-il ?",
        choix: ["Il refait les deux prières", "Il refait la seconde à jamais", "Il refait la première", "Rien"],
        bonne: 3,
        explication: "Voir la fiche 36." },
      { q: "Pour quelle raison le groupe réunit-il le maghrib et le ʿishāʾ à la mosquée ?",
        choix: ["La boue seule", "Une forte pluie, ou la boue par une nuit sans lune", "L'obscurité seule", "Le vent"],
        bonne: 1,
        explication: "Voir les fiches 37 et 37b." },
      { q: "On a prié le maghrib et l'on arrive quand le groupe a fini le ʿishāʾ réuni, dans une mosquée de quartier. Que fait-on ?",
        choix: ["On attend la disparition du crépuscule", "On le prie seul aussitôt", "On forme un second groupe", "On refait le maghrib"],
        bonne: 0,
        explication: "Voir la fiche 41c." }
    ]
  }
  /* FIN-UNITE-196 */
]);
