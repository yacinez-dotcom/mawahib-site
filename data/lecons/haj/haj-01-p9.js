/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 9 — v1.2
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p8.js — haj-01-09 (les beaux gestes des tours, des trajets et de l'arrivée), à partir de la fiche 14.
   v1.0 : unité 385 — haj-01-09-14 à -21 (Mawāhib, t. 3, p. 110–113 ; al-Dardīr / al-Dasūqī, t. 2, p. 41–42)
          (2026-12-31) ; n° 2367 à 2370 ; témoins : al-Kharashī et al-ʿAdawī (91/681–683), al-Mawwāq (21611/1202–1205),
          ʿUlaysh (21614/791–793), at-Tawḍīḥ (14442/1057–1058, 1072–1074, 1078–1079, 1084).
   v1.1 : unité 386 — haj-01-09-22 à -29 (Mawāhib, t. 3, p. 113–115 ; al-Dardīr / al-Dasūqī, t. 2, p. 42–43)
          (2026-12-31) ; n° 2371 à 2373 ; témoins : al-Kharashī et al-ʿAdawī (91/683–684), al-Mawwāq (21611/1206–1208),
          ʿUlaysh (21614/793–794), at-Tawḍīḥ (14442/1057, 1072–1074, 1081–1082).
   v1.2 : unité 387 — haj-01-09-30 et -31, et la synthèse haj-01-09-syn (Mawāhib, t. 3, p. 115–117 ; al-Dardīr / al-Dasūqī,
          t. 2, p. 43) (2026-12-31) ; n° 2374 ; témoins : al-Kharashī et al-ʿAdawī (91/684), al-Mawwāq (21611/1208–1210),
          ʿUlaysh (21614/794–795). Fin de la partie haj-01-09. */
App.data.ajouterFiches([
  /* Unité 385 — haj-01-09-14 à -21 : les deux rakʿas, le mur, la Pierre, l'arrivée à La Mecque */
  {
    id: "haj-01-09-14",
    kitab: "haj", bab: "01", fasl: "09", ordre: 14,
    titre: "Les deux rakʿas qui suivent les tours : sunna, ou obligation ? Les savants hésitent",
    titre_ar: "وَفِي سُنِّيَّةِ رَكْعَتَيْ الطَّوَافِ وَوُجُوبِهِمَا تَرَدُّدٌ",
    objectif: "Savoir si les deux rakʿas qui suivent les tours sont obligatoires.",
    matn: "وَفِي سُنِّيَّةِ رَكْعَتَيْ الطَّوَافِ وَوُجُوبِهِمَا تَرَدُّدٌ",
    regle_pratique: "Après tes sept tours obligatoires, prie deux rakʿas : c'est obligatoire. Après des tours faits en plus, prie-les aussi ; les savants hésitent seulement sur leur statut. Essaie de les prier avant de perdre tes ablutions.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Oubliées, avec tes ablutions encore valables : tu les pries là où tu es. Ablutions perdues, tout près de La Mecque : tu refais tes tours, puis les deux rakʿas, et tes trajets s'il y en avait. Déjà loin ou rentré : tu les pries, et tu offres une bête."
    },
    explication: "Sept tours, puis deux rakʿas. On les voit comme un petit supplément ; l'école les voit comme la fin des tours. Khalīl avoue que les savants hésitent. L'un dit : toujours une sunna. Un autre : toujours obligatoires. Un troisième : comme les tours eux-mêmes, obligatoires s'ils le sont. Al-Ḥaṭṭāb pèse tout cela et conclut pour le cas qui te concerne d'abord : après des tours obligatoires, elles sont obligatoires. Et si tu les as oubliées ? Tout dépend de deux choses : as-tu encore tes ablutions, et es-tu encore près ? C'est pour cela qu'on te conseille de ne pas traîner. Tu finis, tu trouves un coin, tu pries.",
    aqwal: [
      { auteur: "al-Bājī (par al-Ḥaṭṭāb)", avis: "Elles sont obligatoires dans tous les cas.", statut: "non_precise" },
      { auteur: "Le cadi ʿAbd al-Wahhāb (par al-Ḥaṭṭāb)", avis: "Elles sont une sunna dans tous les cas.", statut: "non_precise" },
      { auteur: "al-Abharī et Ibn Rouchd (par al-Ḥaṭṭāb)", avis: "Elles suivent les tours : obligatoires après des tours obligatoires, recommandées après les autres.", statut: "mashhur" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Elles ne sont pas un pilier ; elles sont obligatoires, et se réparent par une bête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé pour les tours obligatoires : « الْمَشْهُورُ وُجُوبُهُمَا فِي الْوَاجِبِ », elles sont obligatoires (al-Dardīr). Pour les tours en plus, al-Dardīr laisse les deux avis à égalité.",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, le plus clair est qu'elles suivent le statut des tours, et l'avis le plus fort est qu'elles sont obligatoires.",
    tanbihat: [
      "Celui qui a perdu ses ablutions après des tours en plus prie simplement ses deux rakʿas, ou refait les tours s'il le veut (al-ʿAdawī)."
    ],
    divergences: [
      "Al-Dasūqī précise que l'avis « le plus répandu » cité par al-Dardīr est un choix d'al-Ajhoūrī, et compte quatre avis en tout."
    ],
    exemple: "Sept. Delphine ferme les doigts sur son septième caillou de poche, sa façon à elle de compter. Fini ! Elle sort du courant, étourdie, les jambes molles. « On va boire ? » propose Vivien. « On va manger ? » Elle a déjà fait trois pas vers la sortie. Quelque chose la gratte, dans un coin de la tête. Elle fouille sa poche : sept cailloux. Et un huitième, plus gros, plus blanc. Sa mère le lui a donné en disant : « Celui-là, c'est pour ne pas oublier la fin. » « Attends-moi », dit-elle. Elle déplie son tapis derrière une colonne. Deux rakʿas. Elle change le caillou de poche. Maintenant, c'est fini.",
    erreurs_frequentes: [
      "Partir directement vers Ṣafā après le septième tour.",
      "Croire que la prière obligatoire qui suit remplace ces deux rakʿas (al-ʿAdawī : rien ne les remplace)."
    ],
    termes: [
      { ar: "رَكْعَتَا الطَّوَافِ", translit: "rakʿatâ t-tawâf", def: "Les deux unités de prière que l'on fait après le ṭawâf." },
      { ar: "طَوَاف", translit: "ṭawâf", def: "Les sept tours que l'on fait autour de la Kaʿba." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Après des tours obligatoires, les deux rakʿas sont :", choix: ["Obligatoires", "Permises", "Déconseillées", "Réservées aux hommes"], bonne: 0, explication: "« أَنَّ الرَّاجِحَ وَالْمَشْهُورَ مِنْ الْمَذْهَبِ وُجُوبُ رَكْعَتَيْ الطَّوَافِ » (al-Ḥaṭṭāb)." },
      { q: "Tu les as oubliées, mais tu as toujours tes ablutions, et tu es à l'hôtel. Que fais-tu ?", choix: ["Tu refais tes tours", "Tu offres une bête", "Tu les pries là où tu es", "Tu les laisses"], bonne: 2, explication: "« أَنَّهُ يَصِحُّ أَنْ يَرْكَعَهُمَا فِي كُلِّ مَوْضِعٍ » (al-Ḥaṭṭāb), tant que les ablutions tiennent." },
      { q: "Mise en situation : rentrée dans son pays, une amie de Delphine s'aperçoit qu'elle n'a jamais prié ces deux rakʿas, après des tours obligatoires. Que fait-elle ?", choix: ["Rien", "Elle repart à La Mecque", "Elle jeûne un mois", "Elle les prie chez elle, et offre une bête"], bonne: 3, explication: "« وَالْمَذْهَبُ: أَنَّهُمَا وَاجِبَتَانِ تُجْبَرَانِ بِالدَّمِ » (Sanad, par al-Ḥaṭṭāb) ; et at-Tawḍīḥ, d'après al-Moudawwana." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "110–111" },
    alertes: [
      "Mawāhib et al-Mawwāq écrivent « أَوْ وُجُوبِهِمَا » ; nous gardons « وَوُجُوبِهِمَا ». Même sens (n° 2328).",
      "Texte d'al-ʿAdawī (91/681) : « إنْ تَعَمَّدَ النَّقْصَ » (« s'il a voulu la diminution ») ; lire « النَّقْضَ », « s'il a rompu ses ablutions exprès », d'après le contexte (n° 2367). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 41–42 (Shamela 21604, pages 591–592) ; témoins : al-Kharashī et al-ʿAdawī (91/681) ; al-Mawwāq (21611/1202) ; ʿUlaysh (21614/791) ; at-Tawḍīḥ (14442/1072, 1074)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-15",
    kitab: "haj", bab: "01", fasl: "09", ordre: 15,
    titre: "Quelles sourates y réciter",
    titre_ar: "وَنُدِبَا كَالْإِحْرَامِ بِالْكَافِرُونَ وَالْإِخْلَاصِ",
    objectif: "Savoir quoi réciter dans les deux rakʿas qui suivent les tours.",
    matn: "وَنُدِبَا كَالْإِحْرَامِ بِالْكَافِرُونَ وَالْإِخْلَاصِ",
    regle_pratique: "Dans ces deux rakʿas, récite la Fātiḥa, puis « Dis : ô vous les mécréants » dans la première, et « Dis : Il est Dieu, l'Unique » dans la seconde. C'est recommandé. La Fātiḥa seule suffit.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien : une autre sourate, ou la Fātiḥa seule, convient."
    },
    explication: "Deux sourates courtes, que les enfants connaissent. Pourquoi celles-là ? Al-Dardīr répond : parce qu'elles parlent toutes deux de Dieu seul, à un moment où tu as tout laissé pour Lui. La première dit : je n'adore que Lui. La seconde dit : voici qui Il est. On les récite aussi avant d'entrer en état de pèlerinage. Dans quel ordre ? Un livre ancien les inverse, en s'appuyant sur un récit du Prophète. Al-Ḥaṭṭāb n'est pas convaincu : le récit les cite toutes les deux sans dire laquelle vient d'abord, et l'ordre inverse allongerait la seconde rakʿa. Tu les as inversées sans le vouloir ? Ta prière est bonne.",
    aqwal: [
      { auteur: "Ibn Farḥoūn et Ibn Jamāʿa (par al-Ḥaṭṭāb)", avis: "« Les mécréants » d'abord, puis « l'Unique ».", statut: "non_precise" },
      { auteur: "Moukhtaṣar al-Wāḍiḥa et Ibn al-Ḥājj (par al-Ḥaṭṭāb)", avis: "« L'Unique » d'abord, puis « les mécréants ».", statut: "non_precise" },
      { auteur: "Ibn al-Ḥājj (par al-Ḥaṭṭāb)", avis: "La Fātiḥa seule suffit.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est recommandé, « بَعْدَ الْفَاتِحَةِ لِاشْتِمَالِهِمَا عَلَى التَّوْحِيدِ », après la Fātiḥa, car ces deux sourates affirment que Dieu est Un (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb retient l'ordre « les mécréants », puis « l'Unique », et répond à ceux qui l'inversent.",
    tanbihat: [],
    divergences: [],
    exemple: "Omer a soixante-quatre ans, il s'est converti il y a huit mois, et il connaît trois sourates. Pas une de plus. Ce soir, après ses tours, il se place au dernier rang des gens qui prient, et la honte le prend. Tous ces savants. Toutes ces barbes blanches. Il récite ce qu'il sait : la Fātiḥa, puis ses deux petites sourates, l'une après l'autre. Il salue. Son voisin, un professeur, lui sourit. « Vous avez choisi exactement celles qu'il fallait. » Omer croit à une politesse. « Je n'ai pas choisi. Je n'ai que ça. » L'homme rit doucement. « Alors on vous les avait gardées. »",
    erreurs_frequentes: [
      "Chercher une longue sourate et bloquer la place.",
      "Recommencer parce qu'on a inversé les deux sourates."
    ],
    termes: [
      { ar: "رَكْعَتَا الطَّوَافِ", translit: "rakʿatâ t-tawâf", def: "Les deux unités de prière que l'on fait après le ṭawâf." }
    ],
    quiz: [
      { q: "Quelles sourates recommande-t-on, après la Fātiḥa ?", choix: ["Les deux plus longues", "« Les mécréants », puis « l'Unique »", "N'importe laquelle, sept fois", "Aucune : c'est interdit"], bonne: 1, explication: "« بِالْكَافِرُونَ وَالْإِخْلَاصِ » (Khalīl)." },
      { q: "Et si l'on ne récite que la Fātiḥa ?", choix: ["Cela suffit", "Il faut recommencer", "On doit une bête", "Les tours sont nuls"], bonne: 0, explication: "« وَلَوْ اقْتَصَرَ عَلَى أُمِّ الْقُرْآنِ وَحْدَهَا أَجْزَأَهُ » (Ibn al-Ḥājj, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Omer a récité « l'Unique » d'abord, puis « les mécréants ». Que lui dis-tu ?", choix: ["« Recommence »", "« Offre une aumône »", "« Ta prière est bonne ; l'autre ordre est préféré »", "« Refais tes tours »"], bonne: 2, explication: "L'ordre inverse est même celui d'Ibn al-Ḥājj ; al-Ḥaṭṭāb préfère l'autre, pour ne pas « تَطْوِيلُ الثَّانِيَةِ عَلَى الْأُولَى », allonger la seconde plus que la première." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "111" },
    alertes: [
      "Al-Kharashī écrit « وَنَدْبًا » ; nous gardons « وَنُدِبَا ». Même sens (n° 2329).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 42 (Shamela 21604, page 592) ; témoins : al-Kharashī (91/681–682) ; al-Mawwāq (21611/1202–1203) ; ʿUlaysh (21614/792) ; at-Tawḍīḥ (14442/1072)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-16",
    kitab: "haj", bab: "01", fasl: "09", ordre: 16,
    titre: "Les prier derrière le Maqâm d'Ibrâhîm",
    titre_ar: "وَبِالْمَقَامِ",
    objectif: "Savoir où prier les deux rakʿas après les tours.",
    matn: "وَبِالْمَقَامِ",
    regle_pratique: "Prie-les de préférence derrière le Maqām d'Ibrāhīm. S'il y a du monde, prie-les n'importe où dans la mosquée. Après des tours obligatoires, évite seulement le demi-cercle à côté de la Kaʿba, l'intérieur de la Kaʿba et son toit.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien : elles sont valables ailleurs, même hors de la mosquée, tant que les ablutions tiennent."
    },
    explication: "Le Maqām, c'est une pierre : celle sur laquelle Ibrāhīm s'est tenu, quand il bâtissait la Kaʿba ou quand il a appelé les gens. Prier derrière elle, c'est mettre ses pas dans les siens. Mais « derrière » ne veut pas dire « collé contre » ! Quand la foule tourne à cet endroit, s'y planter pour prier, c'est se faire marcher dessus. Ibn ʿAbd al-Barr te libère : là où c'est facile, dans la mosquée. Un détail important, en revanche : dans le demi-cercle à côté de la Kaʿba, tu es presque dans la Kaʿba. Les deux rakʿas obligatoires n'y ont pas leur place ; al-Moudawwana le permet seulement après des tours faits en plus.",
    aqwal: [
      { auteur: "Ibn ʿAbd al-Barr (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "Derrière le Maqām ; sinon, là où c'est facile dans la mosquée, sauf dans le demi-cercle.", statut: "non_precise" },
      { auteur: "Zarroūq (par al-Ḥaṭṭāb)", avis: "Derrière le Maqām, après tous les tours.", statut: "mashhur" },
      { auteur: "Ibn ʿAbdoūs (par al-Ḥaṭṭāb)", avis: "Derrière le Maqām, pour les tours de l'arrivée.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Celui qui les a priées dans le demi-cercle après des tours obligatoires recommence tant qu'il est à La Mecque.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est recommandé « أَيْ خَلْفَهُ لَا دَاخِلَهُ », derrière le Maqām et non à l'intérieur (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb classe les lieux : n'importe où, c'est valable ; à La Mecque ou dans la mosquée, c'est recommandé ; derrière le Maqām, c'est le mieux.",
    tanbihat: [],
    divergences: [],
    exemple: "Il reste une place. Une seule, juste derrière le Maqām, entre deux dos. Etienne plonge. Il lève les mains, il commence, et aussitôt le flot le heurte : un genou, une hanche, une poussette. Sa femme, Faustine, fait barrage avec son corps, les bras écartés, écarlate. « Dépêche-toi ! » À la prosternation, quelqu'un trébuche sur lui et tombe. Une vieille dame. Etienne l'aide à se relever, honteux. Il regarde sa belle place. Puis il recule, loin, jusqu'aux colonnes, où l'on entend enfin son propre souffle. Il recommence. D'ici, entre deux piliers, on voit le Maqām. Tout petit. Bien en face.",
    erreurs_frequentes: [
      "Bloquer ceux qui tournent pour prier tout contre le Maqām.",
      "Prier les deux rakʿas obligatoires dans le demi-cercle."
    ],
    termes: [
      { ar: "مَقَامُ إِبْرَاهِيمَ", translit: "maqâmou Ibrâhîm", def: "Le Maqām d'Ibrāhīm : la pierre sur laquelle Ibrāhīm s'est tenu, près de la Kaʿba." },
      { ar: "رَكْعَتَا الطَّوَافِ", translit: "rakʿatâ t-tawâf", def: "Les deux unités de prière que l'on fait après le ṭawâf." },
      { ar: "الْحِجْرُ", translit: "al-hijr", def: "L'espace en demi-cercle, entouré d'un muret, à côté de la Kaʿba ; une partie appartenait à la Kaʿba." }
    ],
    quiz: [
      { q: "Quel est le meilleur endroit ?", choix: ["Le toit de la Kaʿba", "La porte de la mosquée", "Le demi-cercle", "Derrière le Maqām d'Ibrāhīm"], bonne: 3, explication: "« وَبِالْمَقَامِ » (Khalīl), « أَيْ خَلْفَهُ لَا دَاخِلَهُ » (al-Dardīr)." },
      { q: "Et si l'on n'y arrive pas ?", choix: ["On attend la nuit", "On les prie là où c'est facile dans la mosquée", "On ne les prie pas", "On offre une bête"], bonne: 1, explication: "« وَإِنْ لَمْ يُمْكِنْهُ فَحَيْثُ يَتَيَسَّرُ مِنْ الْمَسْجِدِ » (Ibn ʿAbd al-Barr, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Faustine a prié ses deux rakʿas sous les colonnes, très loin du Maqām. Sont-elles valables ?", choix: ["Oui", "Non", "Seulement si elle voyait le Maqām", "Oui, avec une aumône"], bonne: 0, explication: "« أَنَّهُ يَصِحُّ أَنْ يَرْكَعَهُمَا فِي كُلِّ مَوْضِعٍ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "111–112" },
    alertes: [
      "Texte de Mawāhib (569/1220) : « مَا خَلَا الْحَجَرَ » (« sauf la Pierre ») ; lire « الْحِجْرَ », « sauf le demi-cercle », d'après la suite (n° 2368). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 42 (Shamela 21604, page 592) ; témoins : al-Kharashī (91/682) ; al-Mawwāq (21611/1203–1204) ; ʿUlaysh (21614/792) ; at-Tawḍīḥ (14442/1072–1073)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-17",
    kitab: "haj", bab: "01", fasl: "09", ordre: 17,
    titre: "Invoquer Dieu entre la porte et la Pierre noire",
    titre_ar: "وَدُعَاءٌ بِالْمُلْتَزَمِ",
    objectif: "Savoir où et comment invoquer Dieu tout contre la Kaʿba.",
    matn: "وَدُعَاءٌ بِالْمُلْتَزَمِ",
    regle_pratique: "Après tes tours et tes deux rakʿas, si tu peux, va contre le mur de la Kaʿba, entre la porte et la Pierre noire. Colles-y ta poitrine, ton visage, tes bras, et demande. C'est recommandé. Trop de monde ? Demande de là où tu es.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien."
    },
    explication: "Entre la porte et la Pierre noire, il y a un pan de mur, tout petit. Son nom vient d'un mot qui veut dire « se tenir serré contre ». On y va comme on se jette dans des bras. La poitrine, la joue, les bras ouverts, les paumes à plat : Ibn ʿOumar faisait ainsi, et disait avoir vu le Prophète le faire. Que dire ? Ce qui te pèse. Là aussi, sans limite. Quand ? Al-Ḥaṭṭāb pense qu'il vaut mieux y aller après les deux rakʿas. Et si tu ne peux pas l'atteindre, Zarroūq énumère bien d'autres endroits : la Pierre, l'angle yéménite, le demi-cercle. Le mur est petit. L'écoute, elle, ne l'est pas.",
    aqwal: [
      { auteur: "Al-Wāḍiḥa (par al-Ḥaṭṭāb)", avis: "Pour les tours d'adieu : deux rakʿas, l'eau de Zamzam, puis ce mur, où l'on invoque longuement ; on y colle son visage et sa poitrine.", statut: "non_precise" },
      { auteur: "Zarroūq (par al-Ḥaṭṭāb)", avis: "On invoque aussi Dieu au Maqām, à la Pierre noire, à l'angle yéménite et dans le demi-cercle.", statut: "non_precise" },
      { auteur: "Mālik (at-Tawḍīḥ)", avis: "Tout cela est large. On ne s'accroche pas à l'étoffe de la Kaʿba.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est recommandé après les tours et les deux rakʿas, « وَاضِعًا صَدْرَهُ وَوَجْهَهُ وَذِرَاعَيْهِ عَلَيْهِ بَاسِطًا كَفَّيْهِ », la poitrine, le visage et les bras contre le mur, les paumes ouvertes (al-Dardīr).",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, mieux vaut y invoquer Dieu après les deux rakʿas.",
    tanbihat: [],
    divergences: [
      "Dans al-Mouwaṭṭa', ce lieu est « entre l'angle et le Maqām » (al-Kharashī, al-Mawwāq). Al-Dardīr et al-Ḥaṭṭāb disent : entre la porte et la Pierre."
    ],
    exemple: "Trois heures du matin. Un trou dans la foule, un vrai. Renaud n'a pas réfléchi : il est contre le mur, la joue sur la pierre froide, les bras en croix. Il avait préparé des phrases, de belles phrases, dans le train, dans le car. Il n'en reste rien. « Aide-moi », dit-il. C'est tout. « Aide-moi. » Ses épaules se mettent à trembler. À côté de lui, un inconnu, la joue contre la même pierre, tremble aussi. Ils ne se regardent pas. Au bout d'un moment, Renaud s'écarte, pour laisser la place. Quelqu'un attendait derrière, sans rien dire, une main sur la bouche.",
    erreurs_frequentes: [
      "Rester longtemps contre le mur et empêcher les autres d'y venir.",
      "Tirer sur l'étoffe de la Kaʿba."
    ],
    termes: [
      { ar: "الْمُلْتَزَمُ", translit: "al-moultazam", def: "La partie du mur de la Kaʿba entre la porte et la Pierre noire : on y colle sa poitrine pour invoquer Dieu." },
      { ar: "دُعَاء", translit: "douʿâ'", def: "Invocation : demande adressée à Allah." },
      { ar: "الْحَجَرُ الْأَسْوَدُ", translit: "al-hajarou l-aswad", def: "La Pierre noire, placée dans un angle de la Kaʿba : chaque tour part d'elle et se termine à elle." }
    ],
    quiz: [
      { q: "Où se trouve ce lieu, d'après al-Dardīr ?", choix: ["Au sommet de Ṣafā", "Derrière le Maqām", "Entre la porte de la Kaʿba et la Pierre noire", "À la source de Zamzam"], bonne: 2, explication: "« وَهُوَ مَا بَيْنَ الْبَابِ وَالْحَجَرِ الْأَسْوَدِ مِنْ الْحَائِطِ » (al-Dardīr)." },
      { q: "Quand y va-t-on, de préférence ?", choix: ["Avant les tours", "Pendant le troisième tour", "Après ʿArafa seulement", "Après les tours et les deux rakʿas"], bonne: 3, explication: "« أَنْ يَكُونَ الدُّعَاءُ بِالْمُلْتَزَمِ بَعْدَ الرَّكْعَتَيْنِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le lendemain à midi, Renaud ne peut même pas approcher du mur. Que fait-il ?", choix: ["Il pousse", "Il invoque Dieu de là où il est", "Il ne demande rien", "Il refait ses tours"], bonne: 1, explication: "C'est recommandé, et l'on invoque Dieu en beaucoup d'autres endroits : « وَلَا حَدَّ فِي ذَلِكَ كُلِّهِ » (Zarroūq, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "112" },
    alertes: [
      "Al-Kharashī écrit « بِالْمُلْتَزِمِ » (« auprès de celui qui s'y tient ») ; nous gardons « بِالْمُلْتَزَمِ », le nom du lieu (n° 2330). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 42 (Shamela 21604, page 592) ; témoins : al-Kharashī (91/682) ; al-Mawwāq (21611/1204) ; ʿUlaysh (21614/792) ; at-Tawḍīḥ (14442/1084)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-18",
    kitab: "haj", bab: "01", fasl: "09", ordre: 18,
    titre: "Embrasser la Pierre et toucher l'angle yéménite aux tours suivants",
    titre_ar: "وَاسْتِلَامُ الْحَجَرِ وَالْيَمَانِيِّ بَعْدَ الْأَوَّلِ",
    objectif: "Savoir quoi faire à la Pierre et à l'angle yéménite aux tours suivants.",
    matn: "وَاسْتِلَامُ الْحَجَرِ وَالْيَمَانِيِّ بَعْدَ الْأَوَّلِ",
    regle_pratique: "Après le premier tour, continue si tu peux : embrasse la Pierre noire à chaque passage, et touche de la main l'angle yéménite. C'est seulement recommandé. Les deux autres angles, on ne les touche pas.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien."
    },
    explication: "Au premier tour, c'est une sunna ; ensuite, c'est un cadeau que tu peux t'offrir ou non. Mālik le dit avec sa douceur habituelle : si tu veux, tu touches ; si tu veux, tu passes. Al-Ḥaṭṭāb a fait le compte de celui qui n'en manque aucun : huit baisers, un au départ et un à la fin de chaque tour. Et les deux angles du côté du demi-cercle ? On ne les touche pas, et l'on ne dit rien en passant devant. Des savants en donnent la raison : ce ne sont pas les vrais angles de la maison bâtie par Ibrāhīm, puisqu'une partie est restée dehors, dans le demi-cercle.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Mawwāq)", avis: "À chaque passage, il touche la Pierre s'il le veut, ou la laisse.", statut: "non_precise" },
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb)", avis: "On ne touche pas les deux autres angles, et l'on n'y dit pas « Dieu est le plus grand ».", statut: "non_precise" },
      { auteur: "Aboū l-Faraj (par al-Ḥaṭṭāb)", avis: "On dit « Dieu est le plus grand » en passant devant chaque angle.", statut: "non_precise" },
      { auteur: "Al-Qābisī (at-Tawḍīḥ)", avis: "Si la Kaʿba retrouvait la forme que lui avait donnée Ibrāhīm, on embrasserait aussi ces deux angles.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est recommandé, « بِكُلِّ شَوْطٍ بَعْدَ الْأَوَّلِ », à chaque tour après le premier (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb en déduit que toucher l'angle yéménite au premier tour est une sunna, comme embrasser la Pierre.",
    tanbihat: [
      "Ce geste compte davantage pendant des tours obligatoires que pendant des tours en plus (al-Moudawwana, par al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Au premier tour, Séverine a pu. Elle a encore la fraîcheur de la Pierre sur les lèvres. Au deuxième, elle repart à l'assaut, comme tout le monde. Au troisième aussi. Elle ne voit plus rien d'autre : ni le ciel, ni la Kaʿba, ni les visages. Seulement ce petit cercle noir à atteindre. « Tu joues à quoi ? » lui demande Kévin, son mari, en la rattrapant. Elle va répondre quelque chose de piquant. Elle ne trouve pas. Alors elle lui prend le bras et se laisse porter vers l'extérieur. « Allāhou akbar », dit-elle en passant, de loin. Et pour la première fois depuis deux tours, elle lève les yeux.",
    erreurs_frequentes: [
      "Se battre pour la Pierre à chaque tour.",
      "Embrasser ou toucher les quatre angles."
    ],
    termes: [
      { ar: "الْحَجَرُ الْأَسْوَدُ", translit: "al-hajarou l-aswad", def: "La Pierre noire, placée dans un angle de la Kaʿba : chaque tour part d'elle et se termine à elle." },
      { ar: "الرُّكْنُ الْيَمَانِيُّ", translit: "ar-roukn al-yamânî", def: "L'angle yéménite de la Kaʿba : pendant les tours, on le touche de la main, sans l'embrasser." }
    ],
    quiz: [
      { q: "Après le premier tour, embrasser la Pierre est :", choix: ["Recommandé", "Obligatoire", "Interdit", "Une condition des tours"], bonne: 0, explication: "« وَاسْتِلَامُ الْحَجَرِ وَالْيَمَانِيِّ بَعْدَ الْأَوَّلِ » (Khalīl), parmi les gestes recommandés." },
      { q: "Que fait-on devant les deux autres angles ?", choix: ["On les embrasse", "On les touche deux fois", "On passe, sans les toucher", "On s'y arrête pour prier"], bonne: 2, explication: "« أَنَّ الرُّكْنَيْنِ الشَّامِيَّيْنِ لَا يُسْتَلَمَانِ، وَلَا يُكَبَّرُ عِنْدَهُمَا » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Séverine n'a embrassé la Pierre qu'au premier tour. Combien de tours doit-elle refaire ?", choix: ["Six", "Un", "Sept", "Aucun"], bonne: 3, explication: "C'est seulement recommandé : « إنْ شَاءَ اسْتَلَمَ أَوْ تَرَكَ » (al-Moudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "112" },
    alertes: [
      "ʿUlaysh et le Mukhtaṣar seul écrivent « الْحَجَرِ الْيَمَانِيِّ » (« la pierre yéménite ») ; nous gardons « الْحَجَرِ وَالْيَمَانِيِّ », « la Pierre et l'angle yéménite » (n° 2331). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 42 (Shamela 21604, page 592) ; témoins : al-Kharashī (91/682) ; al-Mawwāq (21611/1197, 1204–1205) ; ʿUlaysh (21614/792) ; at-Tawḍīḥ (14442/1078–1079)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-19",
    kitab: "haj", bab: "01", fasl: "09", ordre: 19,
    titre: "S'en tenir à la parole du pèlerin enseignée par le Prophète",
    titre_ar: "وَاقْتِصَارٌ عَلَى تَلْبِيَةِ الرَّسُولِ",
    objectif: "Savoir quelle formule dire quand on dit « Me voici ».",
    matn: "وَاقْتِصَارٌ عَلَى تَلْبِيَةِ الرَّسُولِ",
    regle_pratique: "Pour dire « Me voici », garde les mots du Prophète, sans rien ajouter : c'est recommandé. Si tu as ajouté quelques mots de louange, ou si tu l'as dite un peu autrement, tu ne dois rien.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien : personne n'a demandé une bête pour cela (al-Jazūlī, par al-Ḥaṭṭāb)."
    },
    explication: "« لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ، لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ، إِنَّ الْحَمْدَ وَالنِّعْمَةَ لَكَ وَالْمُلْكَ، لَا شَرِيكَ لَكَ ». Voilà la phrase, tout entière. Faut-il s'y tenir ? Al-Kharashī rapporte que ʿOumar et son fils y ajoutaient des mots à eux, des mots d'amour et de crainte. Des compagnons du Prophète, donc ! Et pourtant Mālik, selon les récits, préférait que l'on s'en tienne à la phrase, ou n'aimait pas les ajouts, ou les permettait. Retiens l'esprit : pourquoi chercher mieux que ce qu'il a dit ? Mais si ton cœur déborde et qu'il en sort trois mots de plus, tu n'as rien cassé. Personne ne te réclamera de bête.",
    aqwal: [
      { auteur: "Mālik (par al-Kharashī)", avis: "S'en tenir à cette phrase est meilleur. On rapporte aussi de lui que l'ajout est déconseillé, et qu'il est permis.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Mawwāq)", avis: "Celui qui s'y tient a déjà une belle part ; il n'y a pas de mal à ajouter.", statut: "non_precise" },
      { auteur: "Al-Jazūlī (par al-Ḥaṭṭāb)", avis: "Nous n'avons vu personne demander une bête à celui qui la dit autrement.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : s'en tenir à la formule du Prophète est recommandé, « وَكَرِهَ مَالِكٌ الزِّيَادَةَ عَلَيْهَا », et Mālik déconseillait d'y ajouter (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Dans le car, chacun a sa façon. Il y a la voix grave du fond, qui fait trembler les vitres. Il y a les jumelles, qui la chantent presque. Et il y a Jocelyne, deuxième rang, qui ajoute à chaque fois, tout bas, « me voici, avec mes fautes ». Son neveu Tancrède, qui a suivi un cours, se penche vers elle. « Tante, ce n'est pas dans le texte. » Elle rougit jusqu'aux oreilles. « Ah bon ? Je dois quelque chose ? » « Non, non, rien du tout. » Il hésite. Il voit ses yeux. « Les mots du Prophète, c'est mieux », dit-il doucement. « Mais ça aussi, je crois que c'est arrivé. »",
    erreurs_frequentes: [
      "Remplacer la formule par une chanson ou une autre phrase.",
      "Accuser celui qui ajoute une louange d'avoir gâché son pèlerinage."
    ],
    termes: [
      { ar: "تَلْبِيَة", translit: "talbiya", def: "Formule « labbayka Llâhoumma labbayk » que le pèlerin répète ; même règle que l'adhān pour le salut." }
    ],
    quiz: [
      { q: "Quelle formule recommande-t-on ?", choix: ["La plus longue", "Celle du Prophète, sans rien ajouter", "Une formule à inventer", "Celle du guide"], bonne: 1, explication: "« وَاقْتِصَارٌ عَلَى تَلْبِيَةِ الرَّسُولِ » (Khalīl)." },
      { q: "Que doit celui qui a ajouté des mots de louange ?", choix: ["Rien", "Une bête", "Un jeûne", "Recommencer"], bonne: 0, explication: "« وَلَا بَأْسَ إنْ زَادَ عَلَى ذَلِكَ » (Ashhab, par al-Mawwāq)." },
      { q: "Mise en situation : Jocelyne demande à Tancrède ce qui est le mieux. Que répond-il ?", choix: ["« Ajoute le plus possible »", "« Ne dis plus rien »", "« Les mots du Prophète, tels quels »", "« Dis-la à l'envers »"], bonne: 2, explication: "« وَالِاقْتِصَارُ عَلَيْهَا أَفْضَلُ » (Mālik, par al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "112" },
    alertes: [
      "La phrase est donnée ici d'après al-Dardīr, al-Kharashī et ʿUlaysh. Al-Mawwāq (21611/1194) la cite avec un « لَبَّيْكَ » de moins : un mot est tombé (n° 2369).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 42 (Shamela 21604, page 592) ; témoins : al-Kharashī et al-ʿAdawī (91/681–682) ; al-Mawwāq (21611/1205) ; ʿUlaysh (21614/792–793)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-20",
    kitab: "haj", bab: "01", fasl: "09", ordre: 20,
    titre: "Entrer à La Mecque de jour",
    titre_ar: "وَدُخُولُ مَكَّةَ نَهَارًا",
    objectif: "Savoir à quel moment de la journée entrer à La Mecque.",
    matn: "وَدُخُولُ مَكَّةَ نَهَارًا",
    regle_pratique: "Entre à La Mecque de jour, dans la matinée si tu peux, et va droit à la Kaʿba. C'est recommandé. Si tu arrives de nuit, tu peux dormir tout près et entrer le matin ; mais entrer de nuit est permis aussi.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien."
    },
    explication: "Le Prophète est arrivé un soir aux portes de la ville. Il a dormi là, à Dhoū Ṭouwā, et il est entré le matin. On imagine cette nuit : si près. Pourquoi attendre ? Les textes ne le disent pas ici, mais Sanad laisse deviner le sens : arriver reposé, lavé, et tourner aussitôt. C'est tout le contraire de notre arrivée habituelle, à bout de forces, valises à la main, à minuit. Si ton programme ne te laisse pas le choix, ne t'inquiète pas : al-Moudawwana dit que c'est permis. Et pour les femmes, Mālik préférait même que celle qui arrive de jour attende la nuit pour ses tours.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Mawwāq)", avis: "Arriver de nuit : on peut entrer. Le jour est recommandé.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Celui qui arrive de nuit, ou en fin de journée, dort à Dhoū Ṭouwā, se lave le matin et entre.", statut: "non_precise" },
      { auteur: "Le cadi ʿIyāḍ (par al-Mawwāq)", avis: "Il est recommandé d'aller droit à la Kaʿba, sans détour.", statut: "non_precise" },
      { auteur: "Mālik (at-Tawḍīḥ)", avis: "La femme arrivée de jour retarde de préférence ses tours jusqu'à la nuit.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé d'y entrer de jour, « أَيْ ضُحًى », c'est-à-dire dans la matinée (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "« On y va maintenant ! » Il est une heure du matin, et ils sont quatre, debout sur le trottoir de l'hôtel, tout près de La Mecque, les yeux rouges. Huguette tient à peine sur ses jambes. La lueur de la ville monte dans le ciel, juste là. « J'ai attendu trente ans », dit-elle. « Je peux bien attendre six heures. » Son frère proteste. Elle monte se coucher. À sept heures, elle est lavée, reposée, elle a mis son voile propre. La lumière du matin entre avec elle. Son frère, qui n'a pas dormi, bâille à côté. « Tu avais raison », grogne-t-il. Elle ne l'entend pas. Elle vient de voir la Kaʿba.",
    erreurs_frequentes: [
      "Se croire en faute parce que le car est arrivé la nuit.",
      "Faire les boutiques ou déballer longuement avant d'aller à la Kaʿba."
    ],
    termes: [
      { ar: "ذُو طُوًى", translit: "dhoû touwâ", def: "Lieu à l'entrée de La Mecque, compté comme La Mecque elle-même." },
      { ar: "طَوَافُ الْقُدُومِ", translit: "tawâfou l-qoudoûm", def: "Les tours de l'arrivée : les premiers sept tours de la Kaʿba, faits par celui qui arrive pour le pèlerinage." }
    ],
    quiz: [
      { q: "À quel moment est-il recommandé d'entrer à La Mecque ?", choix: ["Au milieu de la nuit", "Au coucher du soleil", "À l'heure du repas", "De jour, dans la matinée"], bonne: 3, explication: "« وَدُخُولُ مَكَّةَ نَهَارًا » (Khalīl), « أَيْ ضُحًى » (al-Dardīr)." },
      { q: "Et si l'on arrive de nuit ?", choix: ["On repart", "On peut entrer, c'est permis", "On doit une bête", "On attend trois jours"], bonne: 1, explication: "« فَوَاسِعٌ لَهُ أَنْ يَدْخُلَ » (al-Moudawwana, par al-Mawwāq)." },
      { q: "Mise en situation : comme Huguette, tu arrives tout près de la ville à une heure du matin. Que conseille Sanad ?", choix: ["Dormir à côté, te laver le matin, puis entrer", "Entrer en courant", "Attendre le vendredi", "Faire tes tours sans te laver"], bonne: 0, explication: "« أَنْ يَبِيتَ بِذِي طُوًى، فَإِذَا أَصْبَحَ وَأَرَادَ دُخُولَ مَكَّةَ اغْتَسَلَ » (Sanad, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "112–113" },
    alertes: [
      "Texte d'al-Mawwāq (21611/1205) : « يُسْتَحَبُّ الْقَصْرُ » (« il est recommandé de raccourcir ») ; lire « الْقَصْدُ », « d'aller droit » à la Kaʿba, d'après la suite (n° 2370). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 42 (Shamela 21604, page 592) ; témoins : al-Kharashī (91/683) ; al-Mawwāq (21611/1205) ; ʿUlaysh (21614/793) ; at-Tawḍīḥ (14442/1057–1058)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-21",
    kitab: "haj", bab: "01", fasl: "09", ordre: 21,
    titre: "Entrer dans la Kaʿba, si l'on peut",
    titre_ar: "وَالْبَيْتِ",
    objectif: "Savoir s'il faut entrer dans la Kaʿba.",
    matn: "وَالْبَيْتِ",
    regle_pratique: "Entrer dans la Kaʿba est recommandé, de jour comme de nuit, si l'on en a la possibilité. Sinon, entre dans le demi-cercle, juste à côté : une partie de cet espace appartient à la Kaʿba. Et si même cela est impossible, regarde-la : c'est recommandé aussi.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien : cela ne fait pas partie du pèlerinage."
    },
    explication: "ʿĀ'icha voulait y entrer. Le Prophète l'a menée, un soir, chez l'homme qui gardait la clé. Celui-ci s'est excusé : on ne l'ouvre jamais la nuit, ni avant l'islam ni depuis. Et le Prophète n'a pas insisté. Il a pris ʿĀ'icha par le chemin d'à côté, jusqu'au demi-cercle, et lui a dit : prie ici. Al-Ḥaṭṭāb aime cette histoire. Il y lit la délicatesse envers le gardien, et la solution pour nous tous. Car le demi-cercle, sur six coudées, c'est la Kaʿba. Une fois dedans, on y prie des prières en plus, et l'on retire ses chaussures avant d'entrer dans la Kaʿba.",
    aqwal: [
      { auteur: "Mālik (Moukhtaṣar al-Wāḍiḥa, par al-Ḥaṭṭāb)", avis: "Y entrer et y prier autant qu'on le peut : c'est large, et c'est beau.", statut: "non_precise" },
      { auteur: "Sanad (at-Tawḍīḥ)", avis: "Il est recommandé d'y entrer, parce que le Prophète l'a fait.", statut: "non_precise" },
      { auteur: "Ibn Abī Jamra (par al-Ḥaṭṭāb)", avis: "Regarder la Kaʿba est recommandé.", statut: "non_precise" },
      { auteur: "Mālik (at-Tawḍīḥ)", avis: "Il déconseille d'y entrer avec ses chaussures.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est recommandé, « أَيْ الْكَعْبَةِ نَهَارًا، أَوْ لَيْلًا », de jour ou de nuit (al-Dardīr). Al-Dasūqī : entrer dans la partie du demi-cercle qui appartient à la Kaʿba suffit pour ce geste.",
    tarjih_hattab: "Al-Ḥaṭṭāb retient que l'on peut y entrer aussi de nuit : si le Prophète n'a pas insisté, c'était pour ménager le cœur du gardien.",
    tanbihat: [
      "Les prières obligatoires ne se font ni dans la Kaʿba, ni dans le demi-cercle (al-Moudawwana, par al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "« Tu crois qu'on pourra entrer dedans ? » Tobias a posé la question vingt fois depuis Paris. Son père a cherché une réponse gentille. Il ne l'a pas trouvée. Maintenant, ils sont devant, et la porte est là-haut, dorée, fermée. Tobias baisse la tête. « Viens », dit son père. Ils se glissent dans le demi-cercle de marbre, attendent, avancent, attendent encore. Un petit espace s'ouvre, contre le mur. « Là. Trois pas. » « C'est quoi, là ? » « C'est dedans. » Tobias regarde ses pieds. Il regarde le ciel au-dessus de lui, tout bleu. « Dedans, il n'y a pas de toit ? » « Ici, non. » Le garçon sourit, et se met à prier.",
    erreurs_frequentes: [
      "Croire que le pèlerinage est incomplet sans entrer dans la Kaʿba.",
      "Payer ou se battre pour y entrer."
    ],
    termes: [
      { ar: "الْحِجْرُ", translit: "al-hijr", def: "L'espace en demi-cercle, entouré d'un muret, à côté de la Kaʿba ; une partie appartenait à la Kaʿba." },
      { ar: "نَافِلَة", translit: "nâfila", def: "Œuvre surérogatoire ; chez Ibn Rushd et al-Māzirī, troisième rang du recommandé." }
    ],
    quiz: [
      { q: "Peut-on entrer dans la Kaʿba la nuit ?", choix: ["Non, c'est interdit", "Seulement les hommes", "Oui, de jour comme de nuit", "Seulement après ʿArafa"], bonne: 2, explication: "« نَهَارًا، أَوْ لَيْلًا » (al-Dardīr)." },
      { q: "On ne peut pas y entrer. Que propose al-Dasūqī ?", choix: ["D'attendre un an", "De monter sur le toit", "De refaire ses tours", "D'entrer dans la partie du demi-cercle qui appartient à la Kaʿba"], bonne: 3, explication: "« أَنَّ مَنْ دَخَلَ فِي ذَلِكَ الْمِقْدَارِ فَقَدْ أَتَى بِهَذَا الْمُسْتَحَبِّ » (al-Dasūqī)." },
      { q: "Mise en situation : la grand-mère de Tobias ne peut plus marcher dans la foule. Elle regarde la Kaʿba depuis un banc. Que lui dis-tu ?", choix: ["« Cela ne sert à rien »", "« C'est recommandé, cela aussi »", "« Ferme les yeux »", "« Il faut entrer dans la Kaʿba »"], bonne: 1, explication: "« وَيُسْتَحَبُّ النَّظَرُ إلَى الْبَيْتِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "113" },
    alertes: [
      "Al-Kharashī écrit « وَالْبَيْتُ » ; nous gardons « وَالْبَيْتِ ». Même sens (n° 2332).",
      "Ces textes ne disent pas qui peut entrer dans la Kaʿba aujourd'hui, ni comment.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 42 (Shamela 21604, page 592) ; témoins : al-Kharashī et al-ʿAdawī (91/683) ; al-Mawwāq (21611/1205) ; ʿUlaysh (21614/793) ; at-Tawḍīḥ (14442/1084)."
    ],
    verification: "verifie"
  },
  /* Unité 386 — haj-01-09-22 à -29 : entrer, sortir, prier après les tours, presser le pas */
  {
    id: "haj-01-09-22",
    kitab: "haj", bab: "01", fasl: "09", ordre: 22,
    titre: "Celui qui vient de Médine entre par le haut de la ville",
    titre_ar: "وَمِنْ كَدَاءٍ لِمَدَنِيٍّ",
    objectif: "Savoir par quel côté entrer à La Mecque.",
    matn: "وَمِنْ كَدَاءٍ لِمَدَنِيٍّ",
    regle_pratique: "Tu arrives de Médine ? Entre de préférence à La Mecque par le haut de la ville, comme le Prophète, si c'est possible et sans gêner personne. C'est recommandé. Si ta route passe ailleurs, tu ne dois rien.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien : ce n'est ni une obligation, ni même une sunna (al-Fākihānī, par al-Ḥaṭṭāb)."
    },
    explication: "Le haut de la ville, c'est un passage étroit appelé Kadā'. Pourquoi là ? As-Souhaylī raconte : c'est de cet endroit qu'Ibrāhīm avait demandé à Dieu que des cœurs descendent vers les siens. Alors le voyageur descend, comme dans la prière. Les savants ont discuté : est-ce pour tout le monde, ou seulement pour ceux dont c'est la route ? Khalīl et al-Dardīr disent : pour qui vient de Médine. Al-Fākihānī dit : pour tous, quitte à faire un détour. Et si le passage est bouché de monde ? Al-Dasūqī est catégorique : on n'y va pas. Une belle entrée ne se fait pas sur les pieds des autres.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb)", avis: "Pour celui qui arrive de Médine.", statut: "non_precise" },
      { auteur: "al-Fākihānī (par al-Ḥaṭṭāb)", avis: "Pour tout le monde, même si ce n'est pas sa route.", statut: "mashhur" },
      { auteur: "Al-Jazūlī (par al-Ḥaṭṭāb)", avis: "Pour toute personne qui entre, d'après ar-Risāla.", statut: "non_precise" },
      { auteur: "Ibn Jamāʿa (par al-Dasūqī)", avis: "Seulement si cela ne cause ni foule, ni gêne pour personne.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est recommandé « لِمَنْ أَتَى مِنْ طَرِيقِ الْمَدِينَةِ », à celui qui arrive par la route de Médine, qu'il y habite ou non (al-Dardīr). Al-Dasūqī signale qu'al-Ajhoūrī penche pour l'avis d'al-Fākihānī : tout le monde.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Pour qui ? Pour celui qui vient de Médine, d'après Khalīl et al-Dardīr ; pour tous, d'après al-Fākihānī."
    ],
    exemple: "« Le chauffeur dit que par en haut, c'est fermé. Travaux. » Francine replie la carte sur laquelle elle avait tracé la route au feutre rouge. Elle avait tout préparé, des semaines entières. Entrer par là, pas ailleurs. Rodrigue la regarde du coin de l'œil. « Ça va ? » « Ça va. » Ça ne va pas. Le car s'enfonce dans un tunnel, un virage, un autre. Elle fixe ses mains. Et puis la route descend. Elle descend longuement, en courbe, et la ville s'ouvre en dessous, pleine de lumières. Francine pose la main sur la vitre. « On descend », dit-elle. « On descend quand même. »",
    erreurs_frequentes: [
      "Croire que l'entrée par un autre côté gâche quelque chose.",
      "Forcer un passage bondé pour suivre cette recommandation."
    ],
    termes: [
      { ar: "كَدَاءٌ", translit: "kadâ'", def: "Kadā' : passage sur les hauteurs de La Mecque, par où le Prophète est entré dans la ville." }
    ],
    quiz: [
      { q: "Pour qui Khalīl et al-Dardīr recommandent-ils d'entrer par le haut ?", choix: ["Pour celui qui arrive par la route de Médine", "Pour les habitants de La Mecque", "Pour les malades", "Pour personne"], bonne: 0, explication: "« وَمِنْ كَدَاءٍ لِمَدَنِيٍّ » (Khalīl)." },
      { q: "Et si le passage est bondé ?", choix: ["On pousse", "On attend trois jours", "On passe ailleurs", "On doit une bête"], bonne: 2, explication: "« إنْ لَمْ يُؤَدِّ لِزَحْمَةٍ، أَوْ ضِيقٍ أَوْ أَذِيَّةِ أَحَدٍ » (al-Dasūqī) : seulement si cela ne gêne personne." },
      { q: "Mise en situation : le car de Rodrigue est entré par un autre côté. Que doit-il ?", choix: ["Une bête", "Ressortir et recommencer", "Un jeûne", "Rien"], bonne: 3, explication: "« فَإِنْ لَمْ يَفْعَلْ فَلَا حَرَجَ » (al-Fākihānī, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "113" },
    alertes: [
      "Les textes décrivent la ville d'autrefois. Les routes d'aujourd'hui ne sont pas étudiées ici.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 42 (Shamela 21604, page 592) ; témoins : al-Kharashī et al-ʿAdawī (91/683) ; al-Mawwāq (21611/1206) ; ʿUlaysh (21614/793) ; at-Tawḍīḥ (14442/1057)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-23",
    kitab: "haj", bab: "01", fasl: "09", ordre: 23,
    titre: "Et dans la mosquée par la porte des Banoû Chayba",
    titre_ar: "وَالْمَسْجِدِ مِنْ بَابِ بَنِي شَيْبَةَ",
    objectif: "Savoir par quelle porte entrer dans la grande mosquée.",
    matn: "وَالْمَسْجِدِ مِنْ بَابِ بَنِي شَيْبَةَ",
    regle_pratique: "Entre de préférence dans la grande mosquée par la porte des Banoū Chayba, appelée ensuite « porte de la Paix », même si elle n'est pas sur ton chemin. C'est recommandé. Avance le pied droit, et demande à Dieu les portes de Sa miséricorde.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien."
    },
    explication: "Le Prophète est entré par cette porte-là. Al-Ḥaṭṭāb se demande : faut-il la chercher, même quand on arrive de l'autre côté ? Oui, dit-il, car ce n'est pas un grand effort. Il a même trouvé des savants qui la conseillent à celui qui revient de Minā. Mais retiens surtout la seconde moitié de la règle, celle qui vaut pour toutes les portes, de toutes les mosquées du monde : le pied droit d'abord, et cette phrase, « ouvre-moi les portes de Ta miséricorde ». Tu peux rater la bonne porte de pierre. Celle-là, tu peux toujours la demander.",
    aqwal: [
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "Le Prophète est entré par la porte des Banoū Chayba.", statut: "non_precise" },
      { auteur: "Khalīl, dans ses Manāsik (par al-Mawwāq)", avis: "On avance le pied droit, on prie pour le Prophète, puis l'on demande pardon et miséricorde ; c'est recommandé dans toute mosquée.", statut: "non_precise" },
      { auteur: "Yoūsouf ibn ʿOumar et ath-Thaʿālibī (par al-Ḥaṭṭāb)", avis: "Celui qui revient de Minā pour le grand tour entre aussi par là.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est recommandé, et cette porte est « الْمَعْرُوفِ الْآنَ بِبَابِ السَّلَامِ », celle que l'on appelait déjà « porte de la Paix » du temps d'al-Dardīr. Al-Dasūqī : même si elle n'est pas sur le chemin.",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, il est recommandé de la chercher même si elle n'est pas sur ta route, car l'effort n'est pas grand.",
    tanbihat: [],
    divergences: [],
    exemple: "Deux heures qu'ils tournent autour des murs. Jérémie montre son téléphone à un gardien, puis à un autre ; chacun tend le bras dans une direction différente. « On prend celle-ci ! » supplie Kelly, qui boite. « Mais ce n'est pas la bonne. » « Jérémie. Il y a combien de portes ? » Il ne sait pas. Beaucoup. Elle s'arrête devant la plus proche, retire ses chaussures, les serre contre elle. Elle avance le pied droit, très lentement, comme on entre dans l'eau. Ses lèvres remuent. Jérémie range son téléphone. Il a cherché la porte tout l'après-midi. Elle, elle a demandé qu'on lui ouvre.",
    erreurs_frequentes: [
      "Épuiser sa famille pour trouver une porte précise.",
      "Entrer sans rien dire, les yeux sur son téléphone."
    ],
    termes: [
      { ar: "دُعَاء", translit: "douʿâ'", def: "Invocation : demande adressée à Allah." }
    ],
    quiz: [
      { q: "Quel pied avance-t-on en entrant dans une mosquée ?", choix: ["Le gauche", "Le droit", "Les deux ensemble", "Peu importe"], bonne: 1, explication: "« وَيُقَدِّمُ رِجْلَهُ الْيُمْنَى عِنْدَ الدُّخُولِ » (Khalīl, par al-Mawwāq)." },
      { q: "Cette porte n'est pas sur ton chemin. Que dit al-Ḥaṭṭāb ?", choix: ["On la cherche quand même : l'effort est petit", "On l'oublie, c'est interdit", "On doit une bête", "On entre par le toit"], bonne: 0, explication: "« إذْ لَا كَبِيرَ كُلْفَةٍ فِي ذَلِكَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : épuisée, Kelly est entrée par la porte la plus proche. Ses tours sont-ils valables ?", choix: ["Non", "Oui, avec une bête", "Oui", "Seulement si elle ressort par la bonne porte"], bonne: 2, explication: "C'est une simple recommandation : « وَالْمَسْجِدِ مِنْ بَابِ بَنِي شَيْبَةَ » vient dans la liste des gestes recommandés (Khalīl, al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "113–114" },
    alertes: [
      "Mawāhib et al-Kharashī écrivent « وَالْمَسْجِدُ » ; nous gardons « وَالْمَسْجِدِ ». Même sens (n° 2333).",
      "La mosquée a changé depuis ces textes. Ils ne disent pas où se trouve cette porte aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 42 (Shamela 21604, page 592) ; témoins : al-Kharashī et al-ʿAdawī (91/683) ; al-Mawwāq (21611/1206–1207) ; ʿUlaysh (21614/793)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-24",
    kitab: "haj", bab: "01", fasl: "09", ordre: 24,
    titre: "Il repart par le bas de la ville",
    titre_ar: "وَخُرُوجُهُ مِنْ كُدًى",
    objectif: "Savoir par quel côté quitter La Mecque.",
    matn: "وَخُرُوجُهُ مِنْ كُدًى",
    regle_pratique: "Quand tu quittes La Mecque pour Médine, sors de préférence par le bas de la ville, comme le Prophète. C'est recommandé. Si ta route passe ailleurs, tu ne dois rien.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien."
    },
    explication: "On entre par le haut, on sort par le bas. Les deux passages ont presque le même nom : Kadā' pour l'entrée, Koudā pour la sortie. ʿUlaysh s'arrête sur ce détail et en fait un petit bijou. Le premier nom se prononce la bouche ouverte, et il s'allonge : celui qui arrive ouvre grand la porte de l'espérance. Le second se dit les lèvres serrées, et il est court : celui qui part serre contre lui ce qu'il a reçu, et ne demande plus rien d'autre. Voilà peut-être le seul conseil dont tu aies besoin le dernier jour. Ne pas regarder ce qui t'a manqué. Bien tenir ce que tu emportes.",
    aqwal: [
      { auteur: "Al-Mouwaṭṭa' (par al-Mawwāq)", avis: "Le Prophète entrait par le passage du haut et sortait par celui du bas.", statut: "non_precise" },
      { auteur: "La plupart des savants (at-Tawḍīḥ)", avis: "L'entrée se dit « Kadā' », la sortie « Koudā ». Certains disent l'inverse.", statut: "non_precise" },
      { auteur: "Al-Qarāfī (par al-Mawwāq)", avis: "Il donne au second une autre prononciation : « Koudayy ».", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé à celui qui vient de Médine « مِنْ كُدًى », de sortir par Koudā (al-Dardīr) ; al-Dasūqī : « وَهِيَ الطَّرِيقُ الَّتِي بِأَسْفَلِ مَكَّةَ », le passage du bas de La Mecque.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "« Tu regardes quoi ? » demande Gauthier. Béatrice est à genoux sur la banquette arrière, le front contre la lunette, comme les enfants. Les minarets rapetissent. « Je n'ai pas touché la Pierre », dit-elle. « Je n'ai pas prié derrière le Maqām. J'ai été malade deux jours. » Une bosse, un virage, et la ville disparaît d'un seul coup. Elle reste là un moment, face à la vitre vide. Puis elle se retourne et s'assoit. Elle ouvre son sac, vérifie : la petite bouteille, le chapelet de sa mère, un caillou de rien. Elle referme. Elle serre le sac contre elle, à deux bras. « Mais j'y étais », dit-elle.",
    erreurs_frequentes: [
      "Partir en ne pensant qu'à ce qu'on n'a pas pu faire.",
      "Faire un long détour pour sortir par un endroit précis."
    ],
    termes: [
      { ar: "كُدًى", translit: "koudâ", def: "Koudā : passage dans le bas de La Mecque, par où le Prophète est sorti de la ville." },
      { ar: "كَدَاءٌ", translit: "kadâ'", def: "Kadā' : passage sur les hauteurs de La Mecque, par où le Prophète est entré dans la ville." }
    ],
    quiz: [
      { q: "Par où le Prophète sortait-il de La Mecque ?", choix: ["Par le haut", "Par la porte de Ṣafā", "Par ʿArafa", "Par le passage du bas"], bonne: 3, explication: "« وَيَخْرُجُ مِنْ الثَّنِيَّةِ السُّفْلَى » (al-Mouwaṭṭa', par al-Mawwāq)." },
      { q: "Que voit ʿUlaysh dans la différence entre les deux noms ?", choix: ["Une erreur", "Celui qui entre ouvre la porte de l'espérance ; celui qui sort serre ce qu'il a reçu", "Deux tribus", "Deux saisons"], bonne: 1, explication: "« الدَّاخِلَ يَفْتَحُ بَابَ الرَّجَاءِ » (ʿUlaysh)." },
      { q: "Mise en situation : la voiture de Gauthier est sortie par une autre route. Que doit-il ?", choix: ["Rien", "Une bête", "Revenir", "Une aumône"], bonne: 0, explication: "C'est seulement recommandé : « وَمِمَّا يُسْتَحَبُّ الْخُرُوجُ لِلْمَدَنِيِّ مِنْ مَكَّةَ مِنْ كُدًى » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "114" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr et les autres commentateurs. La page indiquée est celle où ces mots prendraient place.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 42 (Shamela 21604, page 592) ; témoins : al-Kharashī et al-ʿAdawī (91/683) ; al-Mawwāq (21611/1207) ; ʿUlaysh (21614/793–794) ; at-Tawḍīḥ (14442/1057)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-25",
    kitab: "haj", bab: "01", fasl: "09", ordre: 25,
    titre: "Tours finis après la prière de l'après-midi : prier les deux rakʿas après le coucher du soleil",
    titre_ar: "وَرُكُوعُهُ لِلطَّوَافِ بَعْدَ الْمَغْرِبِ قَبْلَ تَنَفُّلِهِ",
    objectif: "Savoir quand prier les deux rakʿas si l'on a fini ses tours après l'ʿasr ou après le ṣoubḥ.",
    matn: "وَرُكُوعُهُ لِلطَّوَافِ بَعْدَ الْمَغْرِبِ قَبْلَ تَنَفُّلِهِ",
    regle_pratique: "Tu finis tes tours après la prière de l'ʿasr ? Attends le coucher du soleil, prie le maghrib, puis tes deux rakʿas, avant toute autre prière en plus. Après le ṣoubḥ, attends que le soleil soit levé. Garde tes ablutions jusque-là.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Les prier juste avant le maghrib, une fois le soleil couché, est permis (Mālik, par al-Mawwāq)."
    },
    explication: "Il y a deux moments où l'on ne fait pas de prières en plus : après le ṣoubḥ et après l'ʿasr. Tes deux rakʿas se plient à cette règle, même quand elles sont obligatoires. Alors elles attendent, et toi aussi. Combien de temps ? Jusqu'après le maghrib. Et là, elles passent avant tout le reste. Ibn Rouchd aurait préféré les faire avant le maghrib, pour ne pas les éloigner des tours ; elles sont si courtes. Al-Dasūqī retient quand même l'avis de Khalīl. Le vrai piège est ailleurs : perdre ses ablutions pendant l'attente. Après des tours obligatoires, il faudrait les refaire. Et n'enchaîne pas sept tours, puis sept autres, pour passer le temps !",
    aqwal: [
      { auteur: "Mālik (Ibn al-Qāsim, par al-Mawwāq)", avis: "Après le maghrib de préférence ; juste avant, c'est permis.", statut: "non_precise" },
      { auteur: "Ibn Rouchd (at-Tawḍīḥ)", avis: "Mieux vaut les prier avant le maghrib : elles restent proches des tours et sont courtes.", statut: "non_precise" },
      { auteur: "Al-Qarāfī (par al-Mawwāq)", avis: "Après le ṣoubḥ, on attend que le soleil se lève.", statut: "mashhur" },
      { auteur: "Mouṭarrif et Ibn al-Mājishoūn (at-Tawḍīḥ)", avis: "Après le ṣoubḥ, s'il fait encore sombre, on peut les prier.", statut: "non_precise" },
      { auteur: "Ibn al-Jallāb (par al-Ḥaṭṭāb)", avis: "Il est déconseillé d'enchaîner plusieurs fois sept tours et de regrouper leurs rakʿas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : après le maghrib et « قَبْلَ تَنَفُّلِهِ », avant toute prière en plus (al-Dardīr). Al-Dasūqī : c'est l'avis retenu, contre celui d'Ibn Rouchd.",
    tarjih_hattab: "Al-Ḥaṭṭāb précise que tout cela suppose que l'on ait gardé ses ablutions.",
    tanbihat: [
      "Celui qui a enchaîné deux fois sept tours, exprès ou par oubli, prie deux rakʿas pour chacune (al-Moudawwana, par al-Ḥaṭṭāb).",
      "Ablutions perdues avant les deux rakʿas : après des tours obligatoires, on recommence les tours ; après des tours en plus, seulement si on le veut, à condition de ne pas les avoir perdues exprès (Mālik, par al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Quarante minutes. C'est ce qu'il reste avant le coucher du soleil, et Isabelle, assise en tailleur, garde ses ablutions comme on porte un verre plein. Pas un geste de trop. Pas une gorgée d'eau : on ne sait jamais. « Tu veux un café ? » lui propose Nathan. « Surtout pas. » « On fait encore sept tours, en attendant ? » « Non plus. D'abord je finis ceux-là. » Il soupire, s'assoit à côté d'elle. Ils regardent les gens tourner. La lumière devient dorée, puis rose, puis grise. L'appel. Le maghrib. Et juste après, avant même que Nathan ait tourné la tête, elle est debout. Deux rakʿas. Le verre n'a pas débordé.",
    erreurs_frequentes: [
      "Prier les deux rakʿas juste après l'ʿasr.",
      "Enchaîner sept nouveaux tours sans avoir prié pour les premiers."
    ],
    termes: [
      { ar: "رَكْعَتَا الطَّوَافِ", translit: "rakʿatâ t-tawâf", def: "Les deux unités de prière que l'on fait après le ṭawâf." },
      { ar: "طَوَاف", translit: "ṭawâf", def: "Les sept tours que l'on fait autour de la Kaʿba." },
      { ar: "نَفْل", translit: "nafl", def: "Prière ou œuvre surérogatoire (pluriel نَوَافِل) ; chez al-Dardīr, ici, tout ce qui n'est pas obligatoire." }
    ],
    quiz: [
      { q: "Tu finis tes tours après l'ʿasr. Quand pries-tu les deux rakʿas, de préférence ?", choix: ["Tout de suite", "Le lendemain", "Après le maghrib, avant toute prière en plus", "Avant de dormir"], bonne: 2, explication: "« وَرُكُوعُهُ لِلطَّوَافِ بَعْدَ الْمَغْرِبِ قَبْلَ تَنَفُّلِهِ » (Khalīl)." },
      { q: "Peut-on enchaîner trois fois sept tours, puis prier pour tous ?", choix: ["Oui, c'est mieux", "Oui, la nuit seulement", "Oui, sans prier du tout", "C'est déconseillé : on prie après chaque fois sept"], bonne: 3, explication: "« وَيُكْرَهُ أَنْ يَطُوفَ الْمَرْءُ أَسَابِيعَ » (Ibn al-Jallāb, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Nathan prie ses deux rakʿas une fois le soleil couché, mais juste avant le maghrib. Que lui dis-tu ?", choix: ["« C'est nul »", "« C'est permis ; après le maghrib, c'est encore mieux »", "« Refais tes tours »", "« Tu dois une bête »"], bonne: 1, explication: "« وَإِنْ رَكَعَهُمَا قَبْلَ الْمَغْرِبِ فَجَائِزٌ وَبَعْدَ الْمَغْرِبِ أَحَبُّ إلَيْنَا » (al-Mawwāq, d'après Ibn al-Qāsim)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "114–115" },
    alertes: [
      "Texte de Mawāhib (569/1223) : « وَهَذَا حُكْمُ الْعَائِدِ فِي ذَلِكَ » (« c'est la règle de celui qui revient ») ; lire « الْعَامِدِ », « de celui qui le fait exprès », d'après la suite (n° 2371). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 42–43 (Shamela 21604, pages 592–593) ; témoins : al-Kharashī et al-ʿAdawī (91/683–684) ; al-Mawwāq (21611/1207–1208) ; ʿUlaysh (21614/794) ; at-Tawḍīḥ (14442/1072–1074)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-26",
    kitab: "haj", bab: "01", fasl: "09", ordre: 26,
    titre: "Et les prier dans la mosquée",
    titre_ar: "وَبِالْمَسْجِدِ",
    objectif: "Savoir s'il vaut mieux prier les deux rakʿas dans la mosquée.",
    matn: "وَبِالْمَسْجِدِ",
    regle_pratique: "Prie tes deux rakʿas dans la grande mosquée de préférence. Si tu as dû sortir, prie-les là où tu es, tant que tu as tes ablutions : c'est valable, et tu n'as pas à revenir.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien, si l'on a gardé ses ablutions."
    },
    explication: "Khalīl avait déjà dit : derrière le Maqām. Pourquoi ajouter : dans la mosquée ? Al-Dasūqī se pose la même question et sourit presque : c'était déjà compris. Mais pense à celui qui vient de finir ses tours après l'ʿasr. Il doit attendre une heure, il a faim, son hôtel est à cinq minutes. Il sort. C'est pour lui que cette petite règle existe. Reste, si tu le peux : l'attente fait partie du voyage, et la mosquée est le plus bel endroit pour attendre. Et si tu es sorti, le soleil se couche, tu pries dans ta chambre, sur ta serviette. C'est bon. Personne ne te renverra là-bas.",
    aqwal: [
      { auteur: "al-Bājī (at-Tawḍīḥ)", avis: "Il est recommandé de les prier dans la mosquée.", statut: "non_precise" },
      { auteur: "Mālik (al-Mawwāziyya, at-Tawḍīḥ)", avis: "L'heure le surprend chez lui : j'espère que cela suffit s'il les prie là.", statut: "non_precise" },
      { auteur: "Al-Qarāfī (par al-Mawwāq)", avis: "Priées en chemin avec les mêmes ablutions, elles comptent ; il ne revient pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est recommandé dans la mosquée ; « فَلَوْ صَلَّاهُمَا خَارِجَهُ أَجْزَأَهُ », et priées dehors, elles comptent (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Dardīr parle de les refaire, tant qu'on a ses ablutions, quand on les a priées dehors. Al-Qarāfī dit seulement que l'on n'a pas à revenir."
    ],
    divergences: [],
    exemple: "Sandrine a dû remonter : l'enfant dormait debout. Elle l'a couché dans le grand lit, tout habillé, une sandale encore au pied. Par la fenêtre, dix étages plus bas, la mosquée est comme un lac de lumière. L'appel du maghrib monte. Elle prie entre le lit et la valise. Puis ses deux rakʿas, celles des tours, qu'elle garde depuis l'après-midi. Quand elle a fini, elle appuie son front à la vitre. « Tu aurais voulu être en bas », dit Evariste, qui vient de rentrer avec le pain. L'enfant bouge, soupire, attrape un coin de son voile. « Non », dit-elle. « Ici, c'est bien aussi. »",
    erreurs_frequentes: [
      "Croire que les deux rakʿas priées à l'hôtel sont perdues.",
      "Quitter la mosquée sans raison, et perdre ses ablutions en route."
    ],
    termes: [
      { ar: "رَكْعَتَا الطَّوَافِ", translit: "rakʿatâ t-tawâf", def: "Les deux unités de prière que l'on fait après le ṭawâf." }
    ],
    quiz: [
      { q: "Où prie-t-on ces deux rakʿas, de préférence ?", choix: ["Dans la grande mosquée", "Dans la rue", "À Minā", "Chez soi, toujours"], bonne: 0, explication: "« وَبِالْمَسْجِدِ » (Khalīl)." },
      { q: "Priées à l'hôtel, avec les mêmes ablutions, elles sont :", choix: ["Nulles", "À payer par une bête", "Valables", "À refaire le lendemain"], bonne: 2, explication: "« فَلَوْ صَلَّاهُمَا خَارِجَهُ أَجْزَأَهُ » (al-Dardīr)." },
      { q: "Mise en situation : Evariste a prié les siennes sur le parking, en rentrant, avec ses ablutions des tours. Doit-il retourner à la mosquée ?", choix: ["Oui, tout de suite", "Oui, avant minuit", "Oui, avec une aumône", "Non"], bonne: 3, explication: "« فَإِنْ صَلَّاهُمَا فِي طَرِيقِهِ بِوُضُوءٍ وَاحِدٍ فَلَا رُجُوعَ عَلَيْهِ » (al-Qarāfī, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "115" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ce mot ici : la fiche s'appuie sur al-Dardīr, al-Dasūqī et les autres commentateurs. La page indiquée est celle où ce mot prendrait place.",
      "ʿUlaysh écrit « بِالْمَسْجِدِ », sans « et » ; nous gardons « وَبِالْمَسْجِدِ », une recommandation de plus (n° 2334).",
      "Texte d'al-Dardīr (21604/593) : « أَجْزَأَهُ أَوْ أَعَادَهُمَا » (« cela suffit, ou il les refait ») ; la phrase se lit mieux avec « وَأَعَادَهُمَا », « et il les refait », sans certitude (n° 2372). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 43 (Shamela 21604, page 593) ; témoins : al-Kharashī et al-ʿAdawī (91/684) ; al-Mawwāq (21611/1208) ; ʿUlaysh (21614/794) ; at-Tawḍīḥ (14442/1073)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-27",
    kitab: "haj", bab: "01", fasl: "09", ordre: 27,
    titre: "Presser aussi le pas si l'on commence tout près de La Mecque",
    titre_ar: "وَرَمَلُ مُحْرِمٍ مِنْ كَالتَّنْعِيمِ",
    objectif: "Savoir si l'on presse le pas quand on a commencé tout près de La Mecque.",
    matn: "وَرَمَلُ مُحْرِمٍ مِنْ كَالتَّنْعِيمِ",
    regle_pratique: "Homme, tu es entré en état de ʿoumra tout près, à at-Tanʿīm par exemple ? Presse le pas aussi pendant tes trois premiers tours. Pour toi, c'est recommandé ; pour celui qui vient de loin, c'est une sunna.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien."
    },
    explication: "Celui qui arrive de loin presse le pas, on l'a vu. Mais celui qui habite l'hôtel d'en face, et qui a pris un taxi pour aller à at-Tanʿīm et revenir ? On hésite. Est-il vraiment quelqu'un qui « arrive » ? Trois réponses circulaient : oui comme les autres, non pas du tout, oui mais moins fort. La troisième l'a emporté. Al-Moudawwana le dit joliment : pour lui, ce n'est pas demandé avec la même force. Alors ne te crois pas trop voisin pour ce geste. Même après un quart d'heure de route, tu entres chez Quelqu'un. On peut arriver de tout près.",
    aqwal: [
      { auteur: "al-Moudawwana (at-Tawḍīḥ)", avis: "C'est recommandé, avec moins d'insistance que pour celui qui vient d'un lieu d'entrée.", statut: "mashhur" },
      { auteur: "Mālik (at-Tawḍīḥ)", avis: "Celui qui fait une ʿoumra presse le pas, qu'il habite La Mecque ou non, car il arrive.", statut: "non_precise" },
      { auteur: "Ibn ʿOumar (par Ibn al-Mawwāz, at-Tawḍīḥ)", avis: "Quand il commençait à La Mecque, il ne pressait pas le pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est recommandé à l'homme qui a commencé à at-Tanʿīm ou à al-Jiʿrāna, « فِي الْأَشْوَاطِ الثَّلَاثَةِ الْأُوَلِ مِنْ طَوَافِهِ », pendant les trois premiers tours (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb précise que cela vaut pour un pèlerinage, une ʿoumra, ou les deux réunis.",
    tanbihat: [],
    divergences: [],
    exemple: "« Vous venez d'où ? » demande le jeune homme, en sautillant à côté de lui. « Moi ? De Dakar. Deux jours de voyage. » Il est poussiéreux, radieux. « Et vous ? » Urbain hésite. Il pourrait dire Lille. Mais il est ici depuis trois semaines, et ce matin, il est juste allé à at-Tanʿīm, en taxi, entre le petit déjeuner et la sieste. « De l'hôtel », avoue-t-il. Le jeune homme éclate de rire. « Alors vous aussi, vous arrivez ! » Et il lui prend le bras. Urbain se met à sautiller, un peu gêné d'abord. Au deuxième tour, il a oublié l'hôtel. Au troisième, il a deux jours de voyage dans les jambes.",
    erreurs_frequentes: [
      "Croire que ce geste est réservé à ceux qui viennent de très loin.",
      "Se le reprocher si l'on a marché."
    ],
    termes: [
      { ar: "الرَّمَلُ", translit: "ar-ramal", def: "Presser le pas en faisant de petits bonds légers et en bougeant les épaules, pendant les trois premiers tours." },
      { ar: "التَّنْعِيمُ", translit: "at-tanʿîm", def: "At-Tanʿîm : lieu proche de La Mecque, hors du territoire sacré, d'où ʿÂ'icha a fait une ʿoumra." },
      { ar: "عُمْرَة", translit: "ʿoumra", def: "Visite de la Kaʿba : les sept tours et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage, sans se tenir à ʿArafa." }
    ],
    quiz: [
      { q: "Pour celui qui a commencé à at-Tanʿīm, presser le pas est :", choix: ["Obligatoire", "Recommandé", "Interdit", "Inutile"], bonne: 1, explication: "« مُسْتَحَبٌّ سَوَاءٌ أَحْرَمَ بِحَجٍّ أَوْ بِعُمْرَةٍ أَوْ بِقِرَانٍ » (al-Ḥaṭṭāb)." },
      { q: "Pendant quels tours ?", choix: ["Les trois premiers", "Les quatre derniers", "Les sept", "Le dernier seulement"], bonne: 0, explication: "« فِي الْأَشْوَاطِ الثَّلَاثَةِ الْأُوَلِ مِنْ طَوَافِهِ » (al-Dardīr)." },
      { q: "Mise en situation : la femme de Urbain a fait la même ʿoumra depuis at-Tanʿīm. Presse-t-elle le pas ?", choix: ["Oui, comme lui", "Oui, deux fois plus", "Non : ce geste est pour l'homme", "Seulement la nuit"], bonne: 2, explication: "Al-Dardīr parle ici de « رَمَلُ رَجُلٍ », l'homme ; les femmes marchent (fiche 07)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "115" },
    alertes: [
      "Mawāhib écrit « وَرَمَلَ مُحْرِمٌ مَنْ كَالتَّنْعِيمِ » (« un pèlerin a pressé le pas, celui qui… ») ; nous gardons « وَرَمَلُ مُحْرِمٍ مِنْ كَالتَّنْعِيمِ » (n° 2335). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 43 (Shamela 21604, page 593) ; témoins : al-Kharashī et al-ʿAdawī (91/684) ; al-Mawwāq (21611/1208) ; ʿUlaysh (21614/794) ; at-Tawḍīḥ (14442/1081–1082)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-28",
    kitab: "haj", bab: "01", fasl: "09", ordre: 28,
    titre: "Ou pendant le grand tour, pour qui n'a pas fait les tours de l'arrivée",
    titre_ar: "أَوْ بِالْإِفَاضَةِ لِمُرَاهَقٍ",
    objectif: "Savoir si l'on presse le pas pendant le grand tour.",
    matn: "أَوْ بِالْإِفَاضَةِ لِمُرَاهَقٍ",
    regle_pratique: "Homme, tu n'as pas fait les tours de l'arrivée, parce que tu étais en retard ou que tu as commencé à La Mecque ? Presse le pas pendant les trois premiers tours du grand tour, après ʿArafa. C'est recommandé. Si tu avais fait les tours de l'arrivée, marche.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien."
    },
    explication: "Presser le pas est le geste de l'arrivée. Mais certains n'ont jamais « arrivé » : le retardataire qui a filé droit à ʿArafa, celui qui a commencé à La Mecque même, celui qui a oublié. Pour eux, le premier vrai rendez-vous avec la Kaʿba, c'est le grand tour. Alors le geste se déplace : ils le font là. Et celui qui a bien fait ses tours d'arrivée, mais en marchant, exprès ou par oubli ? Pour lui, c'est trop tard, et ce n'est pas grave : on ne se rattrape pas ici. Khalīl n'a cité que le retardataire ; al-Ḥaṭṭāb et al-Dardīr ont élargi la phrase, pour que chacun s'y retrouve.",
    aqwal: [
      { auteur: "al-Dardīr", avis: "Pour tous ceux qui n'ont pas fait les tours de l'arrivée, quelle qu'en soit la raison.", statut: "non_precise" },
      { auteur: "Ibn Yoūnous (par al-Mawwāq)", avis: "On presse le pas seulement pendant les tours que suivent des trajets : ceux de l'arrivée, ou le grand tour pour le retardataire.", statut: "non_precise" },
      { auteur: "Khalīl (at-Tawḍīḥ)", avis: "Le grand tour est pour eux le premier.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est recommandé à « كُلِّ مَنْ لَمْ يَطُفْ لِلْقُدُومِ لِفَقْدِ شَرْطِهِ، أَوْ نِسْيَانِهِ », tous ceux qui n'ont pas fait les tours de l'arrivée, parce qu'ils n'étaient pas demandés ou par oubli (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb aurait préféré que Khalīl écrive « quelqu'un comme le retardataire », pour inclure celui qui commence à La Mecque et celui qui a oublié.",
    tanbihat: [],
    divergences: [],
    exemple: "Oriane filme tout. Ce matin, son mari Florian entre enfin sur l'esplanade, pour la toute première fois. Pneu crevé, frontière fermée, deux nuits sans dormir : il est arrivé à ʿArafa avec une heure d'avance, et rien d'autre. La Kaʿba, il ne l'avait jamais vue. Il s'arrête net. Sa main cherche le mur. Autour de lui, les gens tournent en marchant, tranquilles, ils la connaissent depuis une semaine. Florian, lui, commence à trotter, à petits bonds, comme un gamin. « Pourquoi il court, papa ? » demande la petite. Oriane baisse son téléphone. « Parce que lui, dit-elle, il arrive seulement maintenant. »",
    erreurs_frequentes: [
      "Presser le pas pendant le grand tour alors qu'on a déjà fait les tours de l'arrivée.",
      "Croire que le retardataire a perdu ce geste pour de bon."
    ],
    termes: [
      { ar: "الرَّمَلُ", translit: "ar-ramal", def: "Presser le pas en faisant de petits bonds légers et en bougeant les épaules, pendant les trois premiers tours." },
      { ar: "طَوَافُ الْإِفَاضَةِ", translit: "tawâfou l-ifâda", def: "Le grand tour : les sept tours obligatoires de la Kaʿba, après ʿArafa." },
      { ar: "رَاهَقَ", translit: "râhaqa", def: "Dans le pèlerinage : arriver si tard que l'on risque de manquer ʿArafa si l'on fait d'abord ses tours." }
    ],
    quiz: [
      { q: "Qui presse le pas pendant le grand tour ?", choix: ["Tout le monde", "Personne", "Les femmes", "L'homme qui n'a pas fait les tours de l'arrivée"], bonne: 3, explication: "« أَوْ بِالْإِفَاضَةِ لِمُرَاهَقٍ » (Khalīl), élargi par al-Dardīr." },
      { q: "Il a fait les tours de l'arrivée, mais en marchant. Presse-t-il le pas pendant le grand tour ?", choix: ["Oui, pour rattraper", "Non", "Oui, deux fois", "Oui, avec une bête"], bonne: 1, explication: "« فَلَا يُنْدَبُ الرَّمَلُ فِي الْإِفَاضَةِ » (al-Dardīr)." },
      { q: "Mise en situation : le frère d'Florian habite La Mecque et a commencé son pèlerinage là. Que fait-il pendant ses trois premiers tours, après ʿArafa ?", choix: ["Il presse le pas, de préférence", "Il marche obligatoirement", "Il s'arrête à chaque tour", "Il se fait porter"], bonne: 0, explication: "Celui qui commence à La Mecque n'a pas de tours d'arrivée : il est concerné lui aussi (al-Ḥaṭṭāb, al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "115" },
    alertes: [
      "Le Mukhtaṣar seul écrit « بِالْإِضَافَةِ » (« par ajout »), et Mawāhib « لِمُرَاهِقٍ » ; nous gardons « بِالْإِفَاضَةِ لِمُرَاهَقٍ », « pendant le grand tour, pour le retardataire » (n° 2336). Le sens change.",
      "Texte d'al-Kharashī (91/684) : « أَيْ: إضَافَةَ الْوَقْتِ » (« c'est-à-dire l'ajout du temps ») ; lire « أَضَاقَ بِهِ الْوَقْتُ » ou une forme proche, « le temps lui a manqué », d'après le contexte (n° 2373). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 43 (Shamela 21604, page 593) ; témoins : al-Kharashī et al-ʿAdawī (91/684) ; al-Mawwāq (21611/1208) ; ʿUlaysh (21614/794) ; at-Tawḍīḥ (14442/1081–1082)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-29",
    kitab: "haj", bab: "01", fasl: "09", ordre: 29,
    titre: "Mais pas pour des tours en plus, ni pour ceux de l'adieu",
    titre_ar: "لَا تَطَوُّعٍ وَوَدَاعٍ",
    objectif: "Savoir pendant quels tours on ne presse pas le pas.",
    matn: "لَا تَطَوُّعٍ وَوَدَاعٍ",
    regle_pratique: "Pour des tours que tu fais en plus, et pour les tours d'adieu, marche tranquillement. Ne presse pas le pas : ce n'est pas demandé, et c'est même déconseillé.",
    qualification: {
      hukm: "makruh",
      nature: "adab",
      effet_si_omis: "Celui qui presse le pas quand même ne doit rien : ses tours sont valables."
    },
    explication: "Un geste a son moment. Petits bonds et épaules qui roulent, c'est la joie de l'arrivée. Un soir où tu viens tourner pour le plaisir, tu n'arrives pas : tu es là. Et le dernier jour, pour les tours d'adieu, encore moins. Qui voudrait se presser ? Les savants sont tous d'accord sur ce point. La raison d'al-Kharashī est simple : rien n'est rapporté là-dessus. Voilà une façon de penser à garder. Une bonne chose n'est pas bonne partout. On n'invente pas des gestes parce qu'on les trouve beaux ; on demande quand ils ont été faits. Marche, donc. Lentement, si tu veux. C'est la dernière fois.",
    aqwal: [
      { auteur: "Sanad (par al-Mawwāq)", avis: "Pour les tours d'adieu, personne ne dit le contraire : on marche.", statut: "non_precise" },
      { auteur: "Ibn Yoūnous (par al-Mawwāq)", avis: "On ne presse pas le pas pendant des tours en plus.", statut: "non_precise" },
      { auteur: "al-Kharashī et ʿUlaysh", avis: "C'est déconseillé dans les deux cas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لَا تَطَوُّعٍ وَوَدَاعٍ », presser le pas n'est recommandé ni pour des tours en plus, ni pour ceux de l'adieu (al-Dardīr). Al-Kharashī et ʿUlaysh précisent : c'est déconseillé.",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Le car part dans deux heures. Thaïs a mis exprès ses chaussettes épaisses, celles qui ne glissent pas. Elle connaît le chemin par cœur, maintenant : le vert, l'angle, le vent toujours un peu frais près du demi-cercle. À côté d'elle, un homme trotte, à petits bonds, un tout nouveau, les yeux partout. Elle lui sourit. Elle, elle ralentit. Au cinquième tour, elle ralentit encore. Au septième, elle marche si doucement que des enfants la dépassent. Margaux, sa fille, a compris ; elle a glissé sa main dans la sienne et ne dit rien. Il reste vingt mètres. Dix. Thaïs fait des pas de plus en plus petits.",
    erreurs_frequentes: [
      "Presser le pas à chaque fois que l'on tourne autour de la Kaʿba.",
      "Se dépêcher pendant les tours d'adieu pour ne pas rater le car."
    ],
    termes: [
      { ar: "الرَّمَلُ", translit: "ar-ramal", def: "Presser le pas en faisant de petits bonds légers et en bougeant les épaules, pendant les trois premiers tours." },
      { ar: "طَوَافُ الْوَدَاعِ", translit: "tawâfou l-wadâʿ", def: "Les tours d'adieu : les sept tours que l'on fait avant de quitter La Mecque." },
      { ar: "تَطَوُّع", translit: "tatawwouʿ", def: "Acte d'adoration volontaire, que l'on fait en plus de ce qui est obligatoire." }
    ],
    quiz: [
      { q: "Pour les tours d'adieu, comment tourne-t-on ?", choix: ["En courant", "En pressant le pas trois tours", "En marchant", "À reculons"], bonne: 2, explication: "« لَا يُخْتَلَفُ فِي طَوَافِ الْوَدَاعِ أَنَّهُ لَا رَمَلَ فِيهِ » (Sanad, par al-Mawwāq)." },
      { q: "Pourquoi ne presse-t-on pas le pas pendant des tours en plus, d'après al-Kharashī ?", choix: ["Parce qu'on est fatigué", "Parce que c'est la nuit", "Parce que le sol glisse", "Parce que rien n'est rapporté là-dessus"], bonne: 3, explication: "« لَا يُسْتَحَبُّ الرَّمَلُ فِي حَقِّهِ لِعَدَمِ الْوَارِدِ فِيهِ » (al-Kharashī)." },
      { q: "Mise en situation : le mari de Margaux a pressé le pas pendant ses tours d'adieu. Que lui dis-tu ?", choix: ["« Tes tours sont nuls »", "« Tes tours sont bons, mais pour l'adieu, on marche »", "« Offre une bête »", "« Recommence demain »"], bonne: 1, explication: "C'est seulement déconseillé : « وَالظَّاهِرُ كَرَاهَتُهُ فِيهِمَا » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "115" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr et les autres commentateurs. La page indiquée est celle où ces mots prendraient place.",
      "Al-Kharashī écrit « لَا تَطَوُّعَ وَوَدَاعَ » ; nous gardons « لَا تَطَوُّعٍ وَوَدَاعٍ ». Même sens (n° 2337).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 43 (Shamela 21604, page 593) ; témoins : al-Kharashī et al-ʿAdawī (91/684) ; al-Mawwāq (21611/1208) ; ʿUlaysh (21614/794)."
    ],
    verification: "verifie"
  },
  /* Unité 387 — haj-01-09-30, -31 et synthèse : Zamzam, les ablutions pour les trajets */
  {
    id: "haj-01-09-30",
    kitab: "haj", bab: "01", fasl: "09", ordre: 30,
    titre: "Boire beaucoup d'eau de Zamzam, et en emporter",
    titre_ar: "وَكَثْرَةُ شُرْبِ مَاءِ زَمْزَمَ وَنَقْلُهُ",
    objectif: "Savoir profiter de l'eau de Zamzam.",
    matn: "وَكَثْرَةُ شُرْبِ مَاءِ زَمْزَمَ وَنَقْلُهُ",
    regle_pratique: "Tant que tu es à La Mecque, bois beaucoup d'eau de Zamzam, et demande à Dieu en la buvant. Tu peux aussi faire tes ablutions et te laver avec. Emporte-en chez toi si tu peux. Tout cela est recommandé.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien."
    },
    explication: "On rapporte que cette eau sert à ce pour quoi on la boit. Al-Ḥaṭṭāb consacre une page entière à peser cette parole : certains spécialistes l'ont jugée solide, d'autres l'ont discutée. Puis il se met à raconter. Un savant l'a bue pour devenir un grand connaisseur du hadith ; vingt ans plus tard, il était revenu demander davantage. Quelqu'un l'a bue pour ne plus avoir soif le jour du Jugement. Et lui ? « J'en ai bu pour plusieurs choses. J'en ai obtenu certaines, et j'espère les autres. » Voilà. On sent l'homme derrière le livre, son gobelet à la main. Bois, demande, et garde l'espoir pour le reste.",
    aqwal: [
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "Celui qui fait le pèlerinage boit beaucoup de cette eau, s'en sert pour ses ablutions et pour se laver, invoque Dieu en la buvant, et en emporte dans son pays.", statut: "non_precise" },
      { auteur: "Ibn ʿAbbās (par al-Mawwāq)", avis: "Que l'on dise en la buvant : « Ô Dieu, je Te demande une science utile et la guérison de tout mal. »", statut: "non_precise" },
      { auteur: "al-Kharashī", avis: "ʿĀ'icha emportait de cette eau, et disait que le Prophète le faisait aussi.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il est recommandé d'en boire beaucoup, et de l'emporter « إلَى الْبِلَادِ », dans son pays (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb défend la parole « l'eau de Zamzam sert à ce pour quoi on la boit », et rejette comme fausse celle qui dit la même chose de l'aubergine.",
    tanbihat: [
      "Il est aussi recommandé de tourner souvent autour de la Kaʿba pendant son séjour (Ibn Ḥabīb et Ibn al-Ḥājj, par al-Ḥaṭṭāb). Pour celui qui vient de loin, tourner vaut mieux que prier des prières en plus.",
      "Une fois emportée, cette eau garde ce qu'elle a de particulier (ʿUlaysh)."
    ],
    divergences: [],
    exemple: "Bruno remplit son gobelet pour la troisième fois. « Celui-là, c'est pour quoi ? » demande Lisa. « Pour mes genoux. » « Et le deuxième ? » « Pour que le petit ait son examen. » « Et le premier ? » Il rougit un peu. « J'avais soif. » Elle éclate de rire, si fort que des gens se retournent. Puis elle prend le gobelet, le remplit à ras bord, et ne dit plus rien. Elle le tient longtemps à deux mains, sans boire. Bruno attend. Il voit ses lèvres bouger, s'arrêter, recommencer. Elle boit enfin, d'un trait, les yeux fermés. « C'était pour quoi ? » Elle s'essuie la bouche. « Pour toi. »",
    erreurs_frequentes: [
      "Boire sans rien demander, par pure habitude.",
      "Répandre des paroles inventées sur les vertus d'un aliment."
    ],
    termes: [
      { ar: "زَمْزَم", translit: "zamzam", def: "Puits de La Mecque ; son eau est une eau absolue." },
      { ar: "دُعَاء", translit: "douʿâ'", def: "Invocation : demande adressée à Allah." }
    ],
    quiz: [
      { q: "Que fait-on en buvant l'eau de Zamzam ?", choix: ["On invoque Dieu", "On se tait toute la journée", "On jeûne ensuite", "On compte les gorgées à voix haute"], bonne: 0, explication: "« وَيُكْثِرُ مِنْ الدُّعَاءِ عِنْدَ شُرْبِهِ » (Ibn Ḥabīb, par al-Ḥaṭṭāb)." },
      { q: "Peut-on faire ses ablutions avec cette eau ?", choix: ["Non, c'est interdit", "Seulement la nuit", "Oui, c'est même recommandé pendant le séjour", "Seulement si elle est chaude"], bonne: 2, explication: "« وَيَكُونُ مِنْهُ شُرْبُهُ وَوُضُوءُهُ وَاغْتِسَالُهُ مَا أَقَامَ بِمَكَّةَ » (Ibn Ḥabīb, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Lisa met une petite bouteille d'eau de Zamzam dans sa valise. Que lui dis-tu ?", choix: ["« C'est défendu »", "« Elle ne vaut plus rien dehors »", "« Tu dois une bête »", "« Bonne idée : c'est recommandé »"], bonne: 3, explication: "« وَيُسْتَحَبُّ لِمَنْ حَجَّ أَنْ يَتَزَوَّدَ مِنْهُ إلَى بَلَدِهِ » (Ibn Ḥabīb, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "115–117" },
    alertes: [
      "Mawāhib et al-Kharashī écrivent « وَنَقَلَهُ » (« il l'a emportée ») ; nous gardons « وَنَقْلُهُ », « et l'emporter ». Même sens (n° 2338).",
      "Texte de Mawāhib (569/1225) : Ibn Ḥajar y dirait de cette parole du Prophète « لَا يَصْلُحُ لِلِاحْتِجَاجِ بِهِ » (« elle ne peut pas servir de preuve ») ; al-Kharashī (91/684) cite la même phrase sans « لَا » : « elle peut servir de preuve ». Le reste du passage va dans le sens d'al-Kharashī (n° 2374). Le sens s'inverse.",
      "Ces textes parlent d'espérance et de prière. Boire cette eau ne remplace pas un traitement.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 43 (Shamela 21604, page 593) ; témoins : al-Kharashī et al-ʿAdawī (91/684) ; al-Mawwāq (21611/1208–1209) ; ʿUlaysh (21614/794–795)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-31",
    kitab: "haj", bab: "01", fasl: "09", ordre: 31,
    titre: "Faire ses trajets avec ses ablutions, propre et couvert",
    titre_ar: "وَلِلسَّعْيِ شُرُوطُ الصَّلَاةِ",
    objectif: "Savoir s'il faut ses ablutions pour les trajets entre Ṣafā et Marwa.",
    matn: "وَلِلسَّعْيِ شُرُوطُ الصَّلَاةِ",
    regle_pratique: "Fais tes trajets avec tes ablutions, sans impureté sur toi et le corps couvert : c'est recommandé. Si tu perds tes ablutions en route, tu peux les refaire et reprendre où tu en étais, ou continuer ainsi : tes trajets sont valables.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien : les trajets faits sans ablutions sont valables."
    },
    explication: "Les tours sont comme une prière ; les trajets, non. Voilà toute la différence. Pendant les tours, perdre ses ablutions oblige à tout reprendre. Entre Ṣafā et Marwa, on respire. Une femme qui a fait ses tours et ses deux rakʿas en état de pureté, et dont les règles arrivent juste après ? Elle peut faire ses trajets. Al-Ḥaṭṭāb se pose alors une bonne question : ces trajets doivent se suivre sans longue coupure ; comment peut-on s'arrêter pour des ablutions qui ne sont que recommandées ? Réponse : parce que cela prend peu de temps. Et si c'est un besoin pressant qui te tord le ventre, vas-y sans remords.",
    aqwal: [
      { auteur: "Mālik (par al-Ḥaṭṭāb)", avis: "Celui qui perd ses ablutions les refait de préférence et reprend où il en était ; s'il continue, il n'a rien à refaire.", statut: "non_precise" },
      { auteur: "Ibn Hāroūn (par al-Ḥaṭṭāb)", avis: "C'est surtout pour celui qu'un besoin pressant a fait sortir ; pour un simple gaz, il continue.", statut: "non_precise" },
      { auteur: "Ibn Yoūnous (par al-Mawwāq)", avis: "La femme qui a ses règles fait ses trajets, si elle était en état de pureté pendant ses tours et ses deux rakʿas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est recommandé « طَهَارَةِ حَدَثٍ وَخَبَثٍ وَسَتْرِ عَوْرَةٍ », ses ablutions, la propreté et le corps couvert (al-Dardīr). Al-Dasūqī : celui qui continue sans ablutions a des trajets valables.",
    tarjih_hattab: "Al-Ḥaṭṭāb comprend des paroles de Mālik que refaire ses ablutions est recommandé dans tous les cas, même pour un simple gaz.",
    tanbihat: [
      "Se tourner vers la Kaʿba ne fait pas partie de cette recommandation : en marchant, c'est impossible (al-Dardīr)."
    ],
    divergences: [],
    exemple: "Coralie s'arrête net entre Ṣafā et Marwa. Elle vient de comprendre. Ses règles. Maintenant. « Non, non, non. » Elle cherche des yeux un mur, une chaise, une sortie. Maud revient sur ses pas. « Tu as fini tes tours ? » « Oui. » « Et tes deux rakʿas ? » « Oui, il y a dix minutes. Pourquoi ? » « Alors marche. » « Mais je ne peux pas ! » « Pour les tours, tu ne pourrais pas. Ici, tu peux. » Coralie la regarde, bouche ouverte. Elle fait un pas, comme on teste la glace d'un lac. Puis un autre. Au bout du trajet, elle monte sur Marwa, elle se retourne, et elle rit, et elle pleure.",
    erreurs_frequentes: [
      "Interrompre ses trajets et rentrer à l'hôtel parce qu'on a perdu ses ablutions.",
      "Croire que la même souplesse vaut pour les tours."
    ],
    termes: [
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." },
      { ar: "وُضُوء", translit: "woudoû'", def: "Ablutions mineures : laver des membres déterminés d'une manière déterminée ; avec fatḥa (waḍoû'), l'eau des ablutions." },
      { ar: "حَيْض", translit: "ḥayd", def: "Règles, menstrues." }
    ],
    quiz: [
      { q: "Pour les trajets, avoir ses ablutions est :", choix: ["Obligatoire", "Recommandé", "Interdit", "Un pilier"], bonne: 1, explication: "« وَلِلسَّعْيِ شُرُوطُ الصَّلَاةِ » (Khalīl), parmi les gestes recommandés." },
      { q: "Et si l'on continue sans ablutions ?", choix: ["Les trajets sont valables", "Ils sont nuls", "On doit une bête", "On recommence les tours"], bonne: 0, explication: "« فَإِنْ لَمْ يَتَوَضَّأْ فَلَا شَيْءَ عَلَيْهِ » (at-Tawḍīḥ, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : au quatrième trajet, Yann perd ses ablutions. Il les refait à la fontaine la plus proche. Où reprend-il ?", choix: ["Au premier trajet", "Il refait d'abord ses tours", "Là où il s'était arrêté", "Le lendemain"], bonne: 2, explication: "« أَنْ يَتَوَضَّأَ وَيَبْنِيَ » (at-Tawḍīḥ, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "117" },
    alertes: [
      "Al-Mawwāq écrit « شُرُوطٌ الصَّلَاةُ » ; nous gardons « شُرُوطُ الصَّلَاةِ ». Même sens (n° 2339).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 43 (Shamela 21604, page 593) ; témoins : al-Kharashī et al-ʿAdawī (91/684) ; al-Mawwāq (21611/1209–1210) ; ʿUlaysh (21614/795)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-09-syn",
    type: "synthese",
    kitab: "haj", bab: "01", fasl: "09",
    titre: "Les beaux gestes des tours, des trajets et de l'arrivée à La Mecque",
    quiz: [
      { q: "Tu peux marcher. Comment fais-tu tes tours obligatoires ?", choix: ["Porté, si je préfère", "Dans un fauteuil, pour aller vite", "Comme je veux", "À pied : c'est obligatoire"], bonne: 3, explication: "L'avis retenu : marcher est obligatoire (al-Dardīr, al-Ḥaṭṭāb), et non une simple sunna. Fiches 01 et 02." },
      { q: "Trop de monde devant la Pierre noire. Que fais-tu ?", choix: ["Je pousse", "Je dis « Allāhou akbar » en passant, et j'avance", "Je m'arrête et je fais de grands signes", "J'abandonne mes tours"], bonne: 1, explication: "« وَلِلزَّحْمَةِ لَمْسٌ بِيَدٍ ثُمَّ عُودٍ وَوُضِعَا عَلَى فِيهِ ثُمَّ كَبَّرَ » (Khalīl). Fiche 05." },
      { q: "Quand l'homme qui vient de loin presse-t-il le pas ?", choix: ["Aux trois premiers tours de l'arrivée ou de la ʿoumra", "Pendant les sept tours", "Pendant les tours d'adieu", "Jamais"], bonne: 0, explication: "« وَرَمَلُ رَجُلٍ فِي الثَّلَاثَةِ الْأُوَلِ » (Khalīl). Fiches 07 et 29." },
      { q: "Mise en situation : Samson a fini ses tours obligatoires et file vers Ṣafā. Qu'a-t-il oublié d'obligatoire ?", choix: ["De boire", "De se raser", "Ses deux rakʿas", "De changer de vêtements"], bonne: 2, explication: "« وَفِي سُنِّيَّةِ رَكْعَتَيْ الطَّوَافِ وَوُجُوبِهِمَا تَرَدُّدٌ » (Khalīl) ; l'avis retenu les dit obligatoires après des tours obligatoires. Fiche 14." },
      { q: "Où prie-t-on ces deux rakʿas, si c'est possible sans gêner ?", choix: ["Sur le toit de la Kaʿba", "Dans la rue", "Dans le demi-cercle", "Derrière le Maqām d'Ibrāhīm"], bonne: 3, explication: "« وَبِالْمَقَامِ » (Khalīl). Fiche 16." },
      { q: "Entre Ṣafā et Marwa, où l'homme accélère-t-il ?", choix: ["Partout", "Entre les deux repères verts", "En haut des collines", "Nulle part"], bonne: 1, explication: "« وَإِسْرَاعٌ بَيْنَ الْأَخْضَرَيْنِ فَوْقَ الرَّمَلِ » (Khalīl). Fiche 12." },
      { q: "Mise en situation : tours finis après l'ʿasr. Elie garde ses ablutions et attend. Quand prie-t-il ses deux rakʿas ?", choix: ["Après le maghrib, avant toute prière en plus", "Tout de suite", "Le lendemain midi", "Il ne les prie pas"], bonne: 0, explication: "« وَرُكُوعُهُ لِلطَّوَافِ بَعْدَ الْمَغْرِبِ قَبْلَ تَنَفُّلِهِ » (Khalīl). Fiche 25." },
      { q: "Que dit-on à Dieu pendant les tours et les trajets ?", choix: ["Un texte imposé", "Rien", "Une formule par tour", "Ce que l'on veut"], bonne: 3, explication: "« وَالدُّعَاءُ بِلَا حَدٍّ » (Khalīl). Fiches 06 et 13." },
      { q: "On ne peut pas entrer dans la Kaʿba. Que peut-on faire à la place ?", choix: ["Payer le gardien", "Entrer dans la partie du demi-cercle qui appartient à la Kaʿba", "Recommencer son pèlerinage", "Offrir une bête"], bonne: 1, explication: "« وَالْبَيْتِ » (Khalīl) ; al-Dasūqī : le demi-cercle suffit pour ce geste. Fiche 21." },
      { q: "Mise en situation : pendant ses trajets, une amie de Maud perd ses ablutions et continue. Ses trajets ?", choix: ["Nuls", "À refaire avec les tours", "Valables", "Valables avec une bête"], bonne: 2, explication: "« وَلِلسَّعْيِ شُرُوطُ الصَّلَاةِ » (Khalīl) : c'est seulement recommandé. Fiche 31." }
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-387 */
]);
