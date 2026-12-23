/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 40 — v40.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : fin du faṣl sal-01-15 (la prière du voyageur) ; début du faṣl sal-01-16 (la prière du vendredi).
   v40.0 : unité 196 — sal-01-15-41d, -41e, -42 et synthèse sal-01-15-syn, fin du faṣl (Mawāhib, t. 2, p. 158 ;
           al-Dardīr / al-Dasūqī, t. 1, p. 372) (2026-12-23) ; nouvelle partie : sal-01-p39.js est figé à ≈ 169 Ko ; n° 1246, 1247 ;
           témoins : al-Kharashī et al-ʿAdawī (91/426), al-Mawwāq (21611/670).
   v40.1 : unité 198 — sal-01-16-01 à -04b, le temps, le lieu, la mosquée (Mawāhib, t. 2, p. 158–160 ; al-Dardīr / al-Dasūqī, t. 1,
           p. 372–375) (2026-12-23) ; n° 1250 à 1252 ;
           témoins : al-Kharashī et al-ʿAdawī (91/426–429), al-Mawwāq (21611/670–674). */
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
  },
  /* FIN-UNITE-196 */
  /* Unité 198 — début du faṣl sal-01-16 (la prière du vendredi) */
  {
    id: "sal-01-16-01",
    kitab: "sal", bab: "01", fasl: "16", ordre: 1,
    titre: "Condition de validité : toute la prière et le sermon dans le temps du ẓuhr, jusqu'au coucher",
    titre_ar: "شَرْطُ الْجُمُعَةِ وُقُوعُ كُلِّهَا بِالْخُطْبَةِ وَقْتَ الظُّهْرِ لِلْغُرُوبِ",
    objectif: "Connaître le temps de la prière du vendredi et de son sermon.",
    matn: "شَرْطُ الْجُمُعَةِ وُقُوعُ كُلِّهَا بِالْخُطْبَةِ وَقْتَ الظُّهْرِ لِلْغُرُوبِ",
    regle_pratique: "La prière du vendredi et son sermon ne sont valables que dans le temps qui va du déclin du soleil à son coucher ; il ne faut pourtant pas les retarder exprès au-delà du temps habituel du ẓuhr.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Si une partie de la prière ou du sermon a lieu avant le déclin du soleil, « لَمْ يَصِحَّ » (al-Dardīr)."
    },
    explication: "Cette prière est une obligation pour chacun de ceux qu'elle concerne, « فَرْضُ عَيْنٍ », sans divergence dans l'école (al-Kharashī). Le faṣl commence par ses conditions. Al-Ḥaṭṭāb prévient qu'elles sont de trois sortes : conditions pour qu'elle soit obligatoire, conditions pour qu'elle soit valable, et conditions des deux. Celle-ci touche à la validité. Le sermon et la prière doivent tous deux tomber dans le temps du ẓuhr, qui s'étend ici « مِنْ الزَّوَالِ لِلْغُرُوبِ ». Ce temps long vaut quand un retard est arrivé ; de propos délibéré, « فَلَا يَجُوزُ ذَلِكَ » (al-Ḥaṭṭāb).",
    aqwal: [
      { auteur: "La Mudawwana (par al-Kharashī)", avis: "Le temps s'étend jusqu'au coucher : « وَالْمَشْهُورُ أَنَّهُ مُمْتَدٌّ لِلْغُرُوبِ ».", statut: "mashhur" },
      { auteur: "Avis rapporté sans attribution (al-Dasūqī)", avis: "Le temps s'arrête au jaunissement du soleil.", statut: "qawl" }
    ],
    muatamad: "Confirmé : du déclin au coucher du soleil, « هُوَ الْمُعْتَمَدُ فِي الْمَذْهَبِ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb, d'après Ibn ʿArafa : selon Ibn al-Qāsim, celui qui a prié une rakʿa quand le soleil se couche achève sa prière, « أَنَّ مَنْ صَلَّى رَكْعَةً ثُمَّ غَرَبَتْ أَتَمَّهَا ». Al-Dasūqī : il l'achève comme prière du vendredi ; s'il n'avait pas une rakʿa complète, il l'achève en ẓuhr.",
      "Al-Ḥaṭṭāb, d'après la Mudawwana : si les imams retardent de façon choquante, les gens prient le vendredi sans eux s'ils le peuvent ; sinon ils prient le ẓuhr, puis font avec eux une surérogatoire."
    ],
    divergences: [
      "Concordance : al-Ḥaṭṭāb, al-Dardīr, al-Dasūqī et al-Kharashī placent tous le début au déclin du soleil et la fin au coucher. Faut-il garder du temps pour le ʿaṣr ? Voir la fiche 02."
    ],
    exemple: "Dans une salle de prière, un prédicateur pressé commence son sermon dix minutes avant l'heure du ẓuhr. Ce sermon ne compte pas : il doit le faire une fois le soleil décliné, puis diriger la prière.",
    erreurs_frequentes: [
      "Avancer le sermon avant le déclin du soleil en pensant que seule la prière doit être à l'heure.",
      "Retarder sans raison la prière du vendredi jusqu'à l'heure du ʿaṣr, puisqu'elle « resterait valable »."
    ],
    termes: [
      { ar: "صَلَاةُ الْجُمُعَةِ", translit: "salâtou l-joumouʿa", def: "La prière du vendredi, faite en assemblée à la place du ẓuhr." },
      { ar: "خُطْبَة", translit: "khoutba", def: "Sermon ; celui du vendredi précède la prière du vendredi, et pendant ce temps la surérogatoire est interdite." },
      { ar: "زَوَال", translit: "zawâl", def: "Déclin du soleil : le moment où il quitte le milieu du ciel vers l'ouest ; il marque l'entrée du ẓuhr." }
    ],
    quiz: [
      { q: "Mise en situation : le prédicateur fait son sermon avant le déclin du soleil, puis dirige la prière à l'heure. Est-ce valable ?", choix: ["Oui, la prière est à l'heure", "Non, le sermon aussi doit être dans le temps", "Oui, si le sermon est court", "Oui, le vendredi d'été"], bonne: 1, explication: "« فَلَوْ أَوْقَعَ شَيْئًا مِنْ ذَلِكَ قَبْلَ الزَّوَالِ… » : ce n'est pas valable." },
      { q: "Jusqu'à quand s'étend ce temps, selon l'avis retenu ?", choix: ["Jusqu'à la première heure de l'après-midi", "Jusqu'au jaunissement du soleil", "Jusqu'à la nuit noire", "Jusqu'au coucher du soleil"], bonne: 3, explication: "« وَالْمَشْهُورُ أَنَّهُ مُمْتَدٌّ لِلْغُرُوبِ »." },
      { q: "Peut-on retarder exprès la prière du vendredi, selon al-Ḥaṭṭāb ?", choix: ["Non", "Oui, jusqu'au coucher", "Oui, si l'imam le veut", "Oui, en hiver"], bonne: 0, explication: "« وَأَمَّا ابْتِدَاءً فَلَا يَجُوزُ ذَلِكَ »." },
      { q: "Le soleil se couche alors qu'on a prié une rakʿa complète. Que fait-on ?", choix: ["On interrompt la prière", "On l'achève en quatre rakʿa", "On l'achève comme prière du vendredi", "On recommence le sermon"], bonne: 2, explication: "« أَتَمَّهَا جُمُعَةً » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "158-159" },
    alertes: [
      "Texte : al-Dasūqī (21604/371) porte « أَيْ أَوْقَعَ الْخُطْبَةَ بَعْدَ الزَّوَالِ وَالصَّلَاةَ بَعْدَ الْغُرُوبِ » ; le sens demande « ou bien » : c'est un second cas (n° 1250).",
      "Qualification : « wajib » et « shart » d'après Khalīl (« شَرْطُ ») et al-Ḥaṭṭāb (« شَرْطٌ فِي الصِّحَّةِ »).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 372–373 (Shamela 21604, pages 371–372) ; témoins : al-Kharashī et al-ʿAdawī (91/426–427) ; al-Mawwāq (21611/670–672)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-02",
    kitab: "sal", bab: "01", fasl: "16", ordre: 2,
    titre: "Faut-il garder le temps d'une rakʿa du ʿaṣr ? Deux versions",
    titre_ar: "وَهَلْ إنْ أَدْرَكَ رَكْعَةً مِنْ الْعَصْرِ وَصُحِّحَ أَوْ لَا رُوِيَتْ عَلَيْهِمَا",
    objectif: "Savoir si l'on doit encore la prière du vendredi quand il ne reste plus de temps pour le ʿaṣr.",
    matn: "وَهَلْ إنْ أَدْرَكَ رَكْعَةً مِنْ الْعَصْرِ وَصُحِّحَ أَوْ لَا رُوِيَتْ عَلَيْهِمَا",
    regle_pratique: "Si la prière du vendredi a été très retardée, on la prie encore tant qu'il reste assez de temps avant le coucher du soleil pour le sermon et la prière, même s'il n'en reste plus pour le ʿaṣr.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Selon l'autre avis, s'il ne reste pas une rakʿa pour le ʿaṣr, elle n'est plus obligatoire, « سَقَطَ وُجُوبُهَا » (al-Dardīr), et l'on prie le ẓuhr."
    },
    explication: "« Jusqu'au coucher » : est-ce à prendre à la lettre ? Deux versions de la Mudawwana se sont transmises. Dans celle d'Ibn ʿAttāb, on prie le vendredi même si l'on ne peut faire le ʿaṣr « إلَّا بَعْدَ الْغُرُوبِ ». Dans l'autre, même si c'est seulement « بَعْضَ الْعَصْرِ » qui tombe après le coucher. De la seconde, on tire qu'il faut garder le temps d'une rakʿa du ʿaṣr. ʿIyāḍ la juge plus juste ; c'est à lui que Khalīl fait allusion par « وَصُحِّحَ ». Al-Dardīr et al-Dasūqī retiennent pourtant la première. Dans les deux cas, il s'agit d'un retard subi, non d'un choix.",
    aqwal: [
      { auteur: "Muṭarrif et Ibn al-Mājishūn, de Mālik (par al-Dasūqī) ; version d'Ibn ʿAttāb", avis: "Il suffit que le sermon et la prière aient lieu avant le coucher ; « وَهُوَ الْأَرْجَحُ » (al-Dardīr).", statut: "rajih" },
      { auteur: "ʿĪsā, d'Ibn al-Qāsim (par al-Dasūqī) ; jugé plus juste par ʿIyāḍ", avis: "Il faut pouvoir faire ensuite une rakʿa du ʿaṣr avant le coucher ; ʿIyāḍ : « وَهَذِهِ الرِّوَايَةُ أَصَحُّ ».", statut: "qawl" }
    ],
    muatamad: "Confirmé : pas besoin de garder du temps pour le ʿaṣr, « وَهُوَ الْأَرْجَحُ » (al-Dardīr) ; al-Dasūqī dit faible l'avis que ʿIyāḍ a jugé plus juste.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb rapporte d'at-Tawḍīḥ, d'après at-Tūnisī : pour Ibn al-Qāsim, si l'imam tarde, on l'attend sauf si l'on craint l'entrée du temps du ʿaṣr ; on prie alors le ẓuhr. Saḥnūn le fait attendre plus longtemps ; Abū Muḥammad : seulement si l'on espère sa venue."
    ],
    divergences: [
      "Point à comparer — al-Ḥaṭṭāb rapporte le jugement de ʿIyāḍ sans le discuter ; al-Dardīr et al-Dasūqī retiennent l'autre avis.",
      "Point à comparer — ceux qui ont déjà prié le ʿaṣr par oubli : al-Kharashī dit que, pour eux, tous s'accordent sur le coucher ; un annotateur cité par al-ʿAdawī répond que les auteurs ne font pas cette distinction."
    ],
    exemple: "Une inondation retient l'imam d'un village et les fidèles jusqu'en fin d'après-midi. Il reste vingt minutes avant le coucher : juste de quoi faire un sermon court et la prière. Ils prient le vendredi, puis le ʿaṣr, même s'il tombe après le coucher.",
    erreurs_frequentes: [
      "Croire que « وَصُحِّحَ » chez Khalīl désigne ici l'avis suivi en pratique.",
      "En tirer une permission de retarder la prière du vendredi sans raison."
    ],
    termes: [
      { ar: "صَلَاةُ الْجُمُعَةِ", translit: "salâtou l-joumouʿa", def: "La prière du vendredi, faite en assemblée à la place du ẓuhr." },
      { ar: "غُرُوب", translit: "ghouroûb", def: "Coucher du soleil ; pour la Loi, la disparition de tout le disque." }
    ],
    quiz: [
      { q: "Mise en situation : il reste juste assez de temps avant le coucher pour le sermon et la prière. Que fait le groupe, selon l'avis retenu ?", choix: ["Il prie le ẓuhr", "Il prie le ʿaṣr et laisse le vendredi", "Il attend le vendredi suivant", "Il prie le vendredi"], bonne: 3, explication: "« بَلْ الشَّرْطُ فِعْلُهَا بِخُطْبَتَيْهَا قَبْلَهُ وَهُوَ الْأَرْجَحُ »." },
      { q: "Qui a jugé plus juste l'avis qui garde une rakʿa pour le ʿaṣr ?", choix: ["Al-Dardīr", "ʿIyāḍ", "Al-Dasūqī", "Ibn ʿAttāb"], bonne: 1, explication: "« أَيْ صَحَّحَهُ عِيَاضٌ »." },
      { q: "D'où viennent les deux avis ?", choix: ["De deux hadiths", "De deux villes", "De deux versions de la Mudawwana", "De deux copies de Khalīl"], bonne: 2, explication: "« رُوِيَتْ الْمُدَوَّنَةُ عَلَيْهِمَا »." },
      { q: "Comment al-Dasūqī qualifie-t-il l'avis de ʿIyāḍ ?", choix: ["Faible", "Unanime", "Répandu", "Obligatoire"], bonne: 0, explication: "« وَهُوَ ضَعِيفٌ كَمَا فِي حَاشِيَةِ شَيْخِنَا »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "159" },
    alertes: [
      "Texte : le « ص » de Mawāhib s'arrête à « أَوْ لَا » ; « رُوِيَتْ عَلَيْهِمَا » est complété d'après al-Dardīr ; al-Kharashī : « وَصَحَّحَ » (n° 1249).",
      "Le muʿtamad s'écarte ici de l'avis que Khalīl signale comme jugé plus juste ; la règle pratique suit le muʿtamad.",
      "Qualification : « wajib » et « shart », comme la fiche 01.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 373 (Shamela 21604, page 372) ; témoins : al-Kharashī et al-ʿAdawī (91/427) ; al-Mawwāq (21611/672)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-02b",
    kitab: "sal", bab: "01", fasl: "16", ordre: 2,
    titre: "Condition : un lieu habité à demeure, en dur ou en huttes, non en tentes",
    titre_ar: "بِاسْتِيطَانِ بَلَدٍ أَوْ أَخْصَاصٍ لَا خِيَمٍ",
    objectif: "Savoir dans quels lieux la prière du vendredi peut être établie.",
    matn: "بِاسْتِيطَانِ بَلَدٍ أَوْ أَخْصَاصٍ لَا خِيَمٍ",
    regle_pratique: "La prière du vendredi ne s'établit que dans un lieu que ses habitants ont pris pour y vivre durablement, ville, village ou groupe de huttes ; elle n'est pas valable dans un campement de tentes ni dans un lieu où l'on est seulement de passage.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Un groupe de passage qui prie le vendredi dans un village vide : « لَمْ تَصِحَّ لَهُمْ » (al-Dasūqī, d'après Ibn al-Ḥājib)."
    },
    explication: "Al-Dardīr définit le mot du texte : « الْعَزْمُ عَلَى الْإِقَامَةِ بِنِيَّةِ التَّأْبِيدِ », vouloir demeurer là pour de bon. Les huttes de roseaux suffisent, car on peut y vivre en se passant des autres (al-Kharashī). Les tentes ne suffisent pas : « الْغَالِبَ عَلَى أَهْلِهَا الِارْتِحَالُ », leurs habitants se déplacent le plus souvent, comme des bateaux. S'ils campent à environ un farsakh d'un lieu où se tient cette prière, ils doivent s'y rendre, sans être comptés parmi ceux qui permettent de l'établir. Al-Dasūqī distingue deux choses : que le lieu soit habité durablement est une condition de validité ; que la personne y habite elle-même est une condition pour qu'elle y soit tenue (fiche 16b).",
    aqwal: [
      { auteur: "Ibn Bashīr (par al-Mawwāq)", avis: "« وَالْمَشْهُورُ أَنَّهُ لَا يُشْتَرَطُ أَنْ يَكُونَ مِصْرًا » : une grande ville n'est pas exigée ; un village suffit si l'on peut y vivre toute l'année.", statut: "mashhur" },
      { auteur: "Mālik (par al-Mawwāq)", avis: "« لَيْسَ عَلَى أَهْلِ الْعَمُودِ… » : les gens des tentes n'y sont pas tenus.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : un lieu habité durablement, en dur ou en huttes, non en tentes (al-Dardīr, al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dasūqī : si le lieu et le groupe remplissent cette condition, la prière du vendredi y est obligatoire et valable, même si le pays est sous l'autorité de non-musulmans, « وَلَوْ كَانَتْ تِلْكَ الْبَلَدُ تَحْتَ حُكْمِ الْكُفَّارِ » ; il parle du cas où ceux-ci n'empêchent pas les musulmans de pratiquer.",
      "Al-ʿAdawī cite Abū ʿImrān : ceux qui vivent six mois dans un lieu et six mois dans un autre prient le vendredi, car ils ont comme deux villages."
    ],
    divergences: [
      "Point à comparer — la sorte de condition. Al-Dardīr et al-Kharashī la comptent parmi les conditions de validité ; un annotateur cité par al-ʿAdawī, d'après Ibn Shās, Ibn al-Ḥājib et Ibn ʿArafa, en fait une condition d'obligation. Al-Dasūqī concilie en distinguant le lieu et la personne."
    ],
    exemple: "Trente campeurs passent deux semaines sous la tente, loin de tout village. Ils n'établissent pas la prière du vendredi : ils prient le ẓuhr.",
    erreurs_frequentes: [
      "Établir la prière du vendredi dans un camp de vacances ou de passage.",
      "Croire qu'il faut une grande ville : un village habité toute l'année suffit."
    ],
    termes: [
      { ar: "اِسْتِيطَان", translit: "istîtân", def: "Le fait d'habiter un lieu avec l'intention d'y demeurer pour de bon." },
      { ar: "أَخْصَاص", translit: "akhsâs", def: "Huttes (pluriel de خُصّ, khouss), faites de branchages ou de roseaux." }
    ],
    quiz: [
      { q: "Mise en situation : des campeurs sous la tente, loin de tout village, veulent prier le vendredi entre eux. Que dit la règle ?", choix: ["C'est valable s'ils sont douze", "Ils prient le ẓuhr", "C'est valable avec un sermon", "Ils prient deux rakʿa sans sermon"], bonne: 1, explication: "« لَا تَصِحُّ بِإِقَامَةٍ فِي خِيَمٍ »." },
      { q: "Pourquoi les tentes ne suffisent-elles pas ?", choix: ["Parce que leurs habitants se déplacent le plus souvent", "Parce qu'elles sont trop petites", "Parce qu'elles n'ont pas de porte", "Parce qu'on n'y entend pas l'appel"], bonne: 0, explication: "« لِأَنَّ الْغَالِبَ عَلَى أَهْلِهَا الِارْتِحَالُ »." },
      { q: "Faut-il une grande ville, selon l'avis répandu ?", choix: ["Oui, avec un marché", "Oui, avec un juge", "Oui, et un gouverneur", "Non, un village habité durablement suffit"], bonne: 3, explication: "« وَالْمَشْهُورُ أَنَّهُ لَا يُشْتَرَطُ أَنْ يَكُونَ مِصْرًا »." },
      { q: "Un groupe de passage s'installe un mois dans un village vide et y prie le vendredi. Que vaut cette prière ?", choix: ["Elle est valable", "Elle est valable s'il y a une mosquée", "Elle n'est pas valable", "Elle est seulement déconseillée"], bonne: 2, explication: "« لَمْ تَصِحَّ لَهُمْ كَمَا لَا تَجِبُ… »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "373" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas (n° 1164).",
      "Qualification : « shart » ; validité ou obligation, le rattachement est discuté (voir les divergences).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 373 (Shamela 21604, page 372) ; témoins : al-Kharashī et al-ʿAdawī (91/427–428) ; al-Mawwāq (21611/672–673)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-03",
    kitab: "sal", bab: "01", fasl: "16", ordre: 3,
    titre: "Condition : une mosquée construite",
    titre_ar: "وَبِجَامِعٍ مَبْنِيٍّ",
    objectif: "Savoir que la prière du vendredi demande une mosquée bâtie, dans l'agglomération.",
    matn: "وَبِجَامِعٍ مَبْنِيٍّ",
    regle_pratique: "La prière du vendredi et son sermon se font dans une mosquée bâtie à la manière du pays, située dans l'agglomération ou tout près ; un terrain vide, même entouré de pierres, ne suffit pas.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sur un terrain simplement délimité, « فَلَا تَصِحُّ » (al-Dardīr)."
    },
    explication: "Al-Ḥaṭṭāb : pas de difficulté sur ce point dans l'école, « عَلَى الْمَعْرُوفِ مِنْ الْمَذْهَبِ ». Al-Dardīr précise « bâtie » : « بِنَاءً مُعْتَادًا لِأَهْلِ الْبَلَدِ », comme on bâtit dans le pays ; pour ceux qui vivent dans des huttes, une mosquée de roseaux convient. Le sermon aussi doit se faire à l'intérieur (al-Kharashī). Al-Ḥaṭṭāb ajoute une condition : que la mosquée ne soit pas hors du village. D'après Sanad, la pratique suivie sans interruption en est la preuve ; de plus, on peut raccourcir ses prières hors de la ville, ce qui ne va pas avec la prière du vendredi.",
    aqwal: [
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "« لَا يَصِحُّ أَنْ تُقَامَ الْجُمُعَةُ فِي غَيْرِ مَسْجِدٍ ».", statut: "non_precise" },
      { auteur: "Mālik, par Sanad (cité par al-Ḥaṭṭāb)", avis: "La mosquée doit être « دَاخِلَ الْمِصْرِ », dans l'agglomération.", statut: "non_precise" },
      { auteur: "Abū Muḥammad Ṣāliḥ, par Ibn Nājī ; Yūsuf ibn ʿUmar (par al-Ḥaṭṭāb)", avis: "Hors du village mais proche, elle convient ; loin, non.", statut: "qawl" }
    ],
    muatamad: "Confirmé : une mosquée bâtie, dans l'agglomération ou « قَرِيبًا مِنْهَا بِالْعُرْفِ », proche selon l'usage (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb remarque qu'admettre la mosquée proche mais hors du village contredit aṭ-Ṭirāz de Sanad, qui ne rapporte cette permission que d'Abū Ḥanīfa : « مُخَالِفٌ لِمَا تَقَدَّمَ عَنْ الطِّرَازِ ».",
      "Al-Dasūqī : si la mosquée était proche et que les maisons entre elle et le village se sont écroulées, son éloignement ne gêne pas."
    ],
    divergences: [
      "Point à comparer — la mosquée proche mais hors des maisons : al-Dardīr et al-Dasūqī l'admettent ; al-Ḥaṭṭāb relève que Sanad ne l'admet pas.",
      "Point à comparer — jusqu'où va « proche » : la fumée du village se rabat sur elle ; certains disent quarante coudées, d'autres quarante brasses (al-Dasūqī). Des notes d'Ibn Nājī disent au contraire que quarante coudées, c'est loin."
    ],
    exemple: "Les habitants d'un village tracent un carré avec des pierres dans un champ et veulent y tenir la prière du vendredi. Ce n'est pas valable : il leur faut une mosquée bâtie, dans le village ou tout près.",
    erreurs_frequentes: [
      "Assimiler la prière du vendredi à celle de la fête, qui peut se faire sur un terrain à l'extérieur.",
      "Faire le sermon hors de la mosquée."
    ],
    termes: [
      { ar: "جَامِع", translit: "jâmiʿ", def: "Mosquée où se fait la prière du vendredi." }
    ],
    quiz: [
      { q: "Mise en situation : des villageois veulent tenir la prière du vendredi dans un champ entouré de pierres. Est-ce valable ?", choix: ["Non", "Oui, s'ils sont nombreux", "Oui, avec un tapis", "Oui, l'été"], bonne: 0, explication: "« فَلَا تَصِحُّ فِي بَرَاحِ »." },
      { q: "Que veut dire « bâtie », selon al-Dardīr ?", choix: ["En pierre de taille", "Avec un minaret", "Bâtie comme on bâtit dans le pays", "Plus haute que les maisons"], bonne: 2, explication: "« بِنَاءً مُعْتَادًا لِأَهْلِ الْبَلَدِ »." },
      { q: "Quelle condition al-Ḥaṭṭāb ajoute-t-il ?", choix: ["Qu'elle ait deux portes", "Qu'elle soit ancienne", "Qu'elle soit fermée la nuit", "Qu'elle ne soit pas hors du village"], bonne: 3, explication: "« أَنْ لَا يَكُونَ خَارِجًا عَنْ بِنَاءِ الْقَرْيَةِ »." },
      { q: "Où le sermon doit-il se faire ?", choix: ["Où l'on veut", "Dans la mosquée", "Sur la place", "Au cimetière"], bonne: 1, explication: "« وَلَا بُدَّ فِي الْخُطْبَةِ أَنْ تَكُونَ فِي الْجَامِعِ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "159-160" },
    alertes: [
      "Texte : al-Dardīr et al-Kharashī portent « فِي بَرَاحِ حَجَرٍ » ; al-Dasūqī explique « أُحِيطَ بِأَحْجَارٍ » : il faut sans doute lire un verbe, « un terrain entouré de pierres » (n° 1251).",
      "Qualification : « wajib » et « shart » ; al-Kharashī rapporte aussi l'avis qui en fait une condition d'obligation, ou des deux.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 373–374 (Shamela 21604, pages 372–373) ; témoins : al-Kharashī et al-ʿAdawī (91/428) ; al-Mawwāq (21611/673)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-03b",
    kitab: "sal", bab: "01", fasl: "16", ordre: 3,
    titre: "Une seule mosquée par ville ; s'il y en a plusieurs, la jumuʿa est à la plus ancienne",
    titre_ar: "مُتَّحِدٍ وَالْجُمُعَةُ لِلْعَتِيقِ",
    objectif: "Savoir ce que dit l'école de plusieurs prières du vendredi dans une même ville.",
    matn: "مُتَّحِدٍ وَالْجُمُعَةُ لِلْعَتِيقِ",
    regle_pratique: "Selon l'avis répandu, la prière du vendredi se tient dans une seule mosquée par ville, et si elle se tient dans plusieurs, elle n'est valable que dans celle où elle a été établie en premier ; mais la pratique a suivi l'avis qui en permet plusieurs dans une grande ville.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Selon l'avis répandu, la prière du vendredi faite dans la mosquée plus récente n'est pas valable (al-Dardīr : « فَهِيَ فِي الْجَدِيدِ بَاطِلَةٌ »)."
    },
    explication: "Pourquoi une seule ? Al-Dasūqī : pour suivre l'usage des premières générations, rassembler tout le monde et purifier les cœurs, « وَجَمْعًا لِلْكُلِّ ». « La plus ancienne » n'est pas la première bâtie, mais « مَا أُقِيمَتْ فِيهِ أَوَّلًا », celle où la prière du vendredi s'est tenue en premier. Al-Dardīr excepte trois cas où la prière vaut aussi dans la nouvelle : l'ancienne est délaissée ; un juge a rendu une décision qui suppose sa validité ; l'ancienne est trop étroite et ne peut être agrandie. Al-Dasūqī y joint une inimitié qui rend dangereux d'aller à l'ancienne.",
    aqwal: [
      { auteur: "Avis répandu (al-Dasūqī, al-Kharashī)", avis: "« فَلَا يَجُوزُ التَّعَدُّدُ عَلَى الْمَشْهُورِ », même dans les grandes villes.", statut: "mashhur" },
      { auteur: "Yaḥyā ibn ʿUmar (par al-Dasūqī)", avis: "Plusieurs mosquées sont permises si la ville est grande ; « وَقَدْ جَرَى الْعَمَلُ بِهِ ».", statut: "qawl" }
    ],
    muatamad: "Confirmé comme avis répandu : une seule mosquée, et la prière vaut dans la plus ancienne (al-Dardīr). Al-Dasūqī et al-ʿAdawī notent que la pratique a suivi l'avis contraire de Yaḥyā ibn ʿUmar.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dasūqī : si deux mosquées ont été bâties en même temps, la prière vaut dans celle qu'a autorisée le gouvernant ; à défaut, dans celle où l'on est entré en prière le premier ; si on l'ignore, elle est à refaire dans les deux.",
      "Al-ʿAdawī : pour Khalīl, dans des villes comme Le Caire ou Bagdad, plusieurs mosquées ne devraient pas faire débat ; al-Laqānī répond que la divergence existe là aussi."
    ],
    divergences: [
      "Point à comparer — la reprise quand on ignore laquelle a commencé la première : al-Dasūqī fait refaire la prière du vendredi si le temps le permet, sinon le ẓuhr ; al-ʿAdawī fait refaire le ẓuhr."
    ],
    exemple: "Une grande ville compte dix mosquées où l'on prie le vendredi. Selon l'avis répandu, seule la première où cette prière s'est tenue serait en règle ; selon l'avis de Yaḥyā ibn ʿUmar, que la pratique a suivi, les fidèles des autres mosquées prient valablement.",
    erreurs_frequentes: [
      "Présenter l'avis répandu sans dire que la pratique a suivi l'autre.",
      "Chercher la mosquée la plus ancienne d'après sa date de construction."
    ],
    termes: [
      { ar: "الْجَامِعُ الْعَتِيقُ", translit: "al-jâmiʿou l-ʿatîq", def: "La mosquée ancienne : celle où la prière du vendredi s'est tenue en premier dans la ville, même si elle n'a pas été bâtie la première." },
      { ar: "جَامِع", translit: "jâmiʿ", def: "Mosquée où se fait la prière du vendredi." }
    ],
    quiz: [
      { q: "Quelle est « la plus ancienne » mosquée, dans cette règle ?", choix: ["La première bâtie", "La plus grande", "Celle où la prière du vendredi s'est tenue en premier", "Celle du gouverneur"], bonne: 2, explication: "« أَيْ مَا أُقِيمَتْ فِيهِ أَوَّلًا وَلَوْ تَأَخَّرَ بِنَاؤُهُ »." },
      { q: "Que dit Yaḥyā ibn ʿUmar ?", choix: ["Une seule mosquée, toujours", "Plusieurs sont permises si la ville est grande", "Une mosquée par rue", "Aucune hors de la capitale"], bonne: 1, explication: "« بِجَوَازِ تَعَدُّدِهِ إنْ كَانَ الْبَلَدُ كَبِيرًا »." },
      { q: "Quel avis la pratique a-t-elle suivi, selon al-Dasūqī ?", choix: ["Celui de Yaḥyā ibn ʿUmar", "L'avis répandu", "Celui de ʿIyāḍ", "Aucun des deux"], bonne: 0, explication: "« وَقَدْ جَرَى الْعَمَلُ بِهِ »." },
      { q: "Mise en situation : l'ancienne mosquée est trop étroite et on ne peut pas l'agrandir. Que vaut la prière dans la nouvelle, selon al-Dardīr ?", choix: ["Elle est nulle", "Elle est nulle pour l'imam seul", "Elle se refait en ẓuhr", "Elle est valable"], bonne: 3, explication: "« وَمَا لَمْ يَحْتَاجُوا لِلْجَدِيدِ… لِضِيقِ الْعَتِيقِ وَعَدَمِ إمْكَانِ تَوْسِعَتِهِ »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "374-375" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas (n° 1164).",
      "Texte : al-Dasūqī (21604/374) porte, quand l'inimitié a cessé, « فَلَا تَصِحُّ الْجُمُعَةُ لِلْكُلِّ لَا فِي الْعَتِيقِ » ; le sens demande « sauf dans l'ancienne » (n° 1252).",
      "Qualification : « wajib » et « shart » selon l'avis répandu ; la pratique contraire est signalée dans la règle.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 374–375 (Shamela 21604, pages 373–374) ; témoins : al-Kharashī et al-ʿAdawī (91/428–429) ; al-Mawwāq (21611/673–674)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-04",
    kitab: "sal", bab: "01", fasl: "16", ordre: 4,
    titre: "La plus ancienne l'emporte, même si la prière y est faite plus tard",
    titre_ar: "وَإِنْ تَأَخَّرَ أَدَاءً",
    objectif: "Savoir que l'ordre d'arrivée ne change pas la règle de la mosquée la plus ancienne.",
    matn: "وَإِنْ تَأَخَّرَ أَدَاءً",
    regle_pratique: "Pour l'avis qui n'admet qu'une mosquée par ville, la prière du vendredi vaut dans la plus ancienne même si la nouvelle a fini la sienne avant, et même si l'imam en titre prie dans la nouvelle.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La prière de la nouvelle mosquée est nulle selon cet avis, bien que finie la première (al-Dardīr)."
    },
    explication: "Al-Dardīr décrit le cas : on a prié dans les deux, « وَفَرَغُوا مِنْ صَلَاتِهَا فِي الْجَدِيدِ قَبْلَ جَمَاعَةِ الْعَتِيقِ ». Finir plus tôt ne donne aucun droit. Al-Dasūqī : cela vaut les vendredis qui suivent le premier, celui qui a fait d'elle « l'ancienne ». Al-Mawwāq objecte que les autres auteurs disent plutôt : même si l'imam prie dans la nouvelle. Al-Ḥaṭṭāb lui répond que les deux formules sont fondées : la première est écrite par Sanad, la seconde se comprend de la Mudawwana.",
    aqwal: [
      { auteur: "« Nos savants » (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "Même si la nouvelle a prié la première, « وَلَوْ كَانَ الْإِمَامُ فِي الْجَدِيدِ ».", statut: "non_precise" },
      { auteur: "Abū Muḥammad (par al-Mawwāq)", avis: "La prière du vendredi est à ceux qui ont prié « فِي الْأَقْدَمِ », où que l'imam ait prié.", statut: "non_precise" }
    ],
    muatamad: "Confirmé, dans le cadre de l'avis répandu (al-Dardīr, al-Dasūqī). Pour la pratique contraire, voir la fiche 03b.",
    tarjih_hattab: "Il défend la formule de Khalīl contre al-Mawwāq : « فَاعْتِرَاضُ الْمَوَّاقِ غَيْرُ وَاضِحٍ ».",
    tanbihat: [
      "Al-Kharashī : si l'on a cessé de prier le vendredi dans l'ancienne et qu'on le prie seulement dans la nouvelle, c'est valable ; croire le contraire est une erreur manifeste."
    ],
    divergences: [
      "Point à comparer — la formule de Khalīl : al-Mawwāq la conteste, al-Ḥaṭṭāb la justifie ; la règle est la même."
    ],
    exemple: "Dans un bourg, la nouvelle mosquée finit sa prière du vendredi un quart d'heure avant l'ancienne. Selon l'avis répandu, c'est quand même celle de l'ancienne qui vaut.",
    erreurs_frequentes: [
      "Croire que la première mosquée à finir l'emporte.",
      "Croire que la prière dans la nouvelle est nulle même quand l'ancienne est délaissée."
    ],
    termes: [
      { ar: "الْجَامِعُ الْعَتِيقُ", translit: "al-jâmiʿou l-ʿatîq", def: "La mosquée ancienne : celle où la prière du vendredi s'est tenue en premier dans la ville, même si elle n'a pas été bâtie la première." }
    ],
    quiz: [
      { q: "Mise en situation : dans un bourg, la nouvelle mosquée finit avant l'ancienne. Laquelle vaut, selon l'avis répandu ?", choix: ["La nouvelle", "L'ancienne", "Les deux", "Aucune"], bonne: 1, explication: "« وَالْجُمُعَةُ لِلْعَتِيقِ وَإِنْ تَأَخَّرَ أَدَاءً »." },
      { q: "Et si l'imam en titre prie dans la nouvelle ?", choix: ["La nouvelle l'emporte", "Les deux sont nulles", "Cela ne change rien", "On recommence le lendemain"], bonne: 2, explication: "« وَلَوْ كَانَ الْإِمَامُ فِي الْجَدِيدِ »." },
      { q: "On ne prie plus le vendredi que dans la nouvelle. Que vaut cette prière ?", choix: ["Elle est valable", "Elle est nulle", "Elle vaut pour l'imam seul", "Elle vaut un vendredi sur deux"], bonne: 0, explication: "« لَوْ أُقِيمَتْ فِي الْجَدِيدِ وَحْدَهُ صَحَّتْ »." },
      { q: "Qui a contesté la formule de Khalīl ?", choix: ["Sanad", "Al-Kharashī", "Al-Dardīr", "Al-Mawwāq"], bonne: 3, explication: "« فَاعْتِرَاضُ الْمَوَّاقِ غَيْرُ وَاضِحٍ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "160" },
    alertes: [
      "Qualification : « wajib », par rattachement à la condition de la fiche 03b ; le segment lui-même ne donne pas de terme de qualification ; nature « autre ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 374 (Shamela 21604, page 373) ; témoins : al-Kharashī et al-ʿAdawī (91/429) ; al-Mawwāq (21611/673–674)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-16-04b",
    kitab: "sal", bab: "01", fasl: "16", ordre: 4,
    titre: "Pas dans une mosquée de construction légère",
    titre_ar: "لَا ذِي بِنَاءٍ خَفَّ",
    objectif: "Savoir qu'une construction plus légère que celles du pays ne suffit pas.",
    matn: "لَا ذِي بِنَاءٍ خَفَّ",
    regle_pratique: "La prière du vendredi n'est pas valable dans une mosquée bâtie plus légèrement que ne bâtissent les gens du pays, même si elle a des murs sur les quatre côtés.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Elle n'y est pas valable (al-Dardīr)."
    },
    explication: "C'est l'envers de la fiche 03 : Khalīl exclut ce que « bâtie » laisse dehors. Al-Dardīr explique « légère » : « أَدْنَى مِنْ بُنْيَانِ أَهْلِ الْبَلَدِ ». La mesure est donc l'usage du lieu, non un matériau fixé une fois pour toutes. Des roseaux suffisent à ceux qui vivent dans des huttes de roseaux ; ils ne suffisent pas à une ville de pierre. Al-Kharashī : avoir quatre murs n'y change rien, « وَلَوْ كَانَ الْبِنَاءُ مِنْ الْجِهَاتِ الْأَرْبَعِ ».",
    aqwal: [
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "Il faut « الْبُنْيَانُ الْمَخْصُوصُ عَلَى صِفَةِ الْمَسَاجِدِ », la construction propre aux mosquées.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il faut la construction habituelle du pays (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Mawwāq ne trouve pas ce point chez Ibn Rushd sous cette forme : celui-ci parle du terrain vide, avant qu'on y ait bâti."
    ],
    divergences: [
      "Concordance : al-Dardīr et al-Kharashī prennent tous deux pour mesure la construction habituelle du pays."
    ],
    exemple: "Dans une ville aux maisons de brique, un groupe monte un enclos de planches minces et veut y tenir la prière du vendredi. Ce n'est pas valable, même si l'enclos est fermé de tous côtés.",
    erreurs_frequentes: [
      "Croire que quatre murs suffisent, quel que soit leur genre.",
      "Croire que les roseaux sont toujours exclus : tout dépend de l'usage du lieu."
    ],
    termes: [
      { ar: "جَامِع", translit: "jâmiʿ", def: "Mosquée où se fait la prière du vendredi." }
    ],
    quiz: [
      { q: "Que veut dire « légère », selon al-Dardīr ?", choix: ["Petite", "Sans minaret", "Inférieure à ce que bâtissent les gens du pays", "Construite rapidement"], bonne: 2, explication: "« أَدْنَى مِنْ بُنْيَانِ أَهْلِ الْبَلَدِ »." },
      { q: "Mise en situation : dans une ville de brique, un enclos de planches minces a quatre côtés. La prière du vendredi y est-elle valable ?", choix: ["Oui, il est fermé", "Oui, s'il est propre", "Oui, s'il est grand", "Non"], bonne: 3, explication: "« وَلَوْ كَانَ الْبِنَاءُ مِنْ الْجِهَاتِ الْأَرْبَعِ »." },
      { q: "Des gens vivant dans des huttes de roseaux bâtissent leur mosquée en roseaux. Qu'en est-il ?", choix: ["Elle est exclue", "Elle convient", "Elle convient aux voyageurs seulement", "Elle convient sans le sermon"], bonne: 1, explication: "« فَيَشْمَلُ بِنَاؤُهُ مِنْ بُوصٍ لِأَهْلِ الْأَخْصَاصِ »." },
      { q: "Quelle est donc la mesure ?", choix: ["L'usage du lieu", "Le prix des travaux", "La hauteur des murs", "Le nombre de fidèles"], bonne: 0, explication: "« أَنَّ شَرْطَهُ الْبِنَاءُ الْمُعْتَادُ »." }
    ],
    ref: { ouvrage: "al-Sharḥ al-kabīr (al-Dardīr)", tome: 1, pages: "375" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; fiche d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr ; al-Ḥaṭṭāb ne le commente pas (n° 1164).",
      "Texte : al-Dardīr (21604/374) porte « لِأَذَى بِنَاءٍ خَفَّ », faute pour « لَا ذِي بِنَاءٍ خَفَّ », leçon d'al-Kharashī et d'al-Mawwāq (n° 1249) ; l'explication d'al-Dardīr le confirme.",
      "Qualification : « wajib » et « shart », comme la fiche 03.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 373–375 (Shamela 21604, pages 372–374) ; témoins : al-Kharashī et al-ʿAdawī (91/428–429) ; al-Mawwāq (21611/673–674)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-198 */
]);
