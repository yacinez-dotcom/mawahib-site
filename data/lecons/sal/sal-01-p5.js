/* Données — Kitāb al-Ṣalāt, bāb 01 (sal-01) : « بَابُ الْوَقْتِ الْمُخْتَارِ » — partie 5 — v5.4
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 1 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : faṣl sal-01-02 (l'adhān et l'iqāma), à partir de sal-01-02-01 (unité 91) — t. 1, p. 421 et suivantes.
   v5.0 : unité 91 — sal-01-02-01 à -08 (Mawāhib, t. 1, p. 421–426 ; al-Dardīr / al-Dasūqī, t. 1, p. 191–193)
          (2026-11-29) ; nouvelle partie : sal-01-p4.js (≈ 132 Ko) aurait dépassé 190 Ko ; matn corrigé (n° 834, 836) ;
          anomalies n° 834 à 840.
   v5.1 : unité 92 — sal-01-02-09 à -12 (Mawāhib, t. 1, p. 426–428 ; al-Dardīr / al-Dasūqī, t. 1, p. 193–194)
          (2026-11-29) ; matn de 10 corrigé (« لِكَسَلَامٍ », n° 841) ; anomalies n° 841 à 846.
   v5.2 : unité 93 — audit des n° 834 à 846 (Ibn ʿArafa, 16968, p. 146 et 150 : fiches 01 et 10) ; sal-01-02-13a à -13c
          (Mawāhib, t. 1, p. 428–434 ; al-Dardīr / al-Dasūqī, t. 1, p. 194) (2026-11-29) ; matn de 13 complété (n° 848) ;
          anomalies n° 847 à 849.
   v5.3 : unité 94 — sal-01-02-14 à -17b (Mawāhib, t. 1, p. 434–436 ; al-Dardīr / al-Dasūqī, t. 1, p. 195) (2026-11-29) ;
          segment 17 découpé en 17a et 17b.
   v5.4 : 2026-11-29 (paquet de mise à jour, unité 98) — 13a : citation coupée après « اللَّيْلُ الشَّرْعِيُّ » (terme du
          glossaire suivi de « ، », signalé par controle_site.py) ; aucun changement de sens.
   Bāb découpé en parties de moins de 200 Ko ; historique des versions : l'en-tête de chaque partie. */
App.data.ajouterFiches([
  {
    id: "sal-01-02-01",
    kitab: "sal", bab: "01", fasl: "02", ordre: 1,
    titre: "L'adhān, sunna pour un groupe qui en attend d'autres",
    titre_ar: "فَصْلٌ سُنَّ الْأَذَانُ لِجَمَاعَةٍ طَلَبَتْ غَيْرَهَا",
    objectif: "Savoir ce qu'est l'adhān, pour qui il est sunna, et qu'il est en plus une obligation collective dans une ville.",
    matn: "فَصْلٌ سُنَّ الْأَذَانُ لِجَمَاعَةٍ طَلَبَتْ غَيْرَهَا",
    regle_pratique: "L'appel à la prière (adhān) est une sunna pour chaque groupe qui prie là où d'autres viennent le rejoindre (mosquée, lieu où l'on a l'habitude de se réunir) ; dans une ville, il est en plus une obligation collective : il faut qu'il y soit fait au moins une fois.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "Selon Ibn ʿArafa et al-Dardīr, si les habitants d'une ville le délaissent, ils sont combattus pour cela (« يُقَاتَلُونَ لِتَرْكِهِ »). Le passage ne dit pas que la prière faite sans adhān soit nulle, sauf une riwāya rapportée par al-Ṭabarī (voir les avis)."
    },
    explication: "Le mot أَذَان (adhân) veut dire, dans la langue, « l'annonce » : « الْأَذَانُ: الْإِعْلَامُ بِأَيِّ شَيْءٍ كَانَ » ; puis il s'est réservé à l'annonce des prières : « ثُمَّ اُشْتُهِرَ فِي عُرْفِ الشَّرْعِ بِالْإِعْلَامِ بِأَوْقَاتِ الصَّلَاةِ ». Al-Dardīr le définit ainsi : « وَشَرْعًا الْإِعْلَامُ بِدُخُولِ وَقْتِ الصَّلَاةِ بِأَلْفَاظٍ مَشْرُوعَةٍ ». Al-Ḥaṭṭāb rappelle son origine : le songe de ʿAbd Allāh ibn Zayd, confirmé par le Prophète ﷺ.\n\nPour qui est-il sunna ? Pour « un groupe qui en attend d'autres » : « يُرِيدُ الْمَوَاضِعَ الَّتِي جَرَتْ الْعَادَةُ أَنْ يُجْمَعَ النَّاسُ إلَيْهَا كَالْجَوَامِعِ », les mosquées, ʿArafa, Minā, et le grand groupe en voyage. La Mudawwana y joint l'imam de la ville sorti pour un enterrement, qui prie avec adhān et iqāma : « وَكَذَلِكَ إمَامُ الْمِصْرِ يَخْرُجُ إلَى الْجِنَازَةِ فَتَحْضُرُهُ الصَّلَاةُ فَيُصَلِّي بِأَذَانٍ وَإِقَامَةٍ ». Al-Dardīr précise que chaque mosquée a le sien, même collée à une autre : « لِلصَّلَاةِ بِكُلِّ مَسْجِدٍ وَلَوْ تَلَاصَقَتْ أَوْ بَعْضَهَا فَوْقَ بَعْضٍ ».\n\nSunna ou obligation ? Le texte de Khalīl laisse entendre « أَنَّ الْأَذَانَ سُنَّةٌ مُطْلَقًا، وَأَنَّهُ لَا يَجِبُ فِي الْمِصْرِ ». Mais Ibn ʿArafa en fait la doctrine de l'école pour la ville, la مِصْر (misr) : « الْأَذَانُ يَجِبُ عَلَى أَهْلِ الْمِصْرِ كَافَّةً يُقَاتَلُونَ لِتَرْكِهِ ». Al-Ḥaṭṭāb retient cette distinction : obligation collective dans la ville, sunna dans chaque mosquée. Al-Dardīr dit de même : « وَيَجِبُ فِي الْمِصْرِ كِفَايَةً يُقَاتَلُ أَهْلُ الْبَلَدِ عَلَى تَرْكِهِ ».",
    aqwal: [
      { auteur: "Ibn ʿArafa (cité par al-Ḥaṭṭāb)", avis: "L'adhān est obligatoire pour les habitants de la ville, combattus s'ils le délaissent ; la divergence ne porte que sur les mosquées de groupe. Al-Ḥaṭṭāb : « وَجَعَلَهُ الْمَذْهَبَ ».", statut: "non_precise" },
      { auteur: "Al-Ubbī, Sharḥ Muslim (cité par al-Ḥaṭṭāb)", avis: "« وَالْمَشْهُورُ أَنَّ الْأَذَانَ فَرْضُ كِفَايَةٍ عَلَى أَهْلِ الْمِصْرِ لِأَنَّهُ شِعَارُ الْإِسْلَامِ ».", statut: "mashhur" },
      { auteur: "Al-Lakhmī (cité par al-Ḥaṭṭāb)", avis: "Dans les lieux de rassemblement, c'est une sunna à ne pas laisser, plus forte encore dans les mosquées : « وَالْأَذَانُ فِي هَذِهِ الْمَوَاضِعِ سُنَّةٌ لَا تُتْرَكُ، وَهُوَ فِي الْمَسَاجِدِ وَالْجَوَامِعِ آكَدُ ».", statut: "non_precise" },
      { auteur: "Riwāya d'al-Ṭabarī (rapportée par Abū ʿUmar, via Ibn ʿArafa)", avis: "« إنْ تَرَكَهُ أَهْلُ مِصْرٍ عَمْدًا بَطَلَتْ صَلَاتُهُمْ ».", statut: "qawl" },
      { auteur: "Riwāya d'Ashhab (via Ibn ʿArafa)", avis: "« إنْ تَرَكَهُ مُسَافِرٌ عَمْدًا أَعَادَ صَلَاتَهُ ».", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr : sunna pour le groupe qui en attend d'autres, dans chaque mosquée, et obligation collective dans la ville (« وَيَجِبُ فِي الْمِصْرِ كِفَايَةً يُقَاتَلُ أَهْلُ الْبَلَدِ عَلَى تَرْكِهِ »). Al-Dasūqī : « فَإِذَا حَصَلَ فِي الْبَلَدِ فِي أَيْ مَكَان فَقَدْ حَصَلَ فَرْضُ الْكِفَايَةِ وَيُطَالَبُونَ بَعْدَ ذَلِكَ بِسُنِّيَّةِ فِعْلِهِ فِي كُلِّ مَسْجِدٍ ».",
    tarjih_hattab: "Al-Ḥaṭṭāb retient la présentation d'Ibn ʿArafa : « وَلَمْ يَحْكِ ابْنُ عَرَفَةَ فِي وُجُوبِهِ فِي الْمِصْرِ خِلَافًا وَجَعَلَ مَحِلَّ الْخِلَافِ، وُجُوبَهُ فِي مَسَاجِدِ الْجَمَاعَاتِ وَهَذَا هُوَ الظَّاهِرُ ».",
    tanbihat: [
      "Farʿ d'Ibn ʿArafa : l'adhān d'une mosquée ne vaut pas pour une autre, même voisine : « أَذَانُ مَسْجِدَيْنِ مُتَلَاصِقَيْنِ أَوْ مُتَقَارِبَيْنِ أَوْ أَحَدُهُمَا فَوْقَ الْآخَرِ لَا يَكْفِي عَنْهُ فِي الْآخَرِ ». Une mosquée partagée par un mur (ce qui n'est pas permis) a, selon Ibn Rushd, la règle de deux mosquées pour l'adhān et l'imam.",
      "Quel est le meilleur, l'adhān ou l'imamat ? Al-Ḥaṭṭāb cite al-Aqfahsī et al-Shabībī : « فَقِيلَ: الْأَذَانُ أَفْضَلُ وَاخْتَارَهُ عَبْدُ الْحَقِّ وَقِيلَ الْإِمَامَةُ أَفْضَلُ وَقِيلَ هُمَا سَوَاءٌ », et un quatrième avis selon que l'imam remplit ou non les conditions de l'imamat.",
      "ʿIyāḍ (al-Ikmāl) explique la double nature de l'adhān : comme شِعَار (chiʿâr) de l'islam, il est une obligation collective qu'un seul muezzin suffit à remplir dans la ville ; comme annonce des temps, il reste discuté."
    ],
    divergences: [
      "Concordance — l'obligation dans la ville. Al-Ḥaṭṭāb (d'après Ibn ʿArafa) : « وَهَذَا هُوَ الظَّاهِرُ ». Al-Dardīr : « وَيَجِبُ فِي الْمِصْرِ كِفَايَةً ». Al-Dasūqī renvoie à « ح » (al-Ḥaṭṭāb) : « قَالَ ح وَلَمْ يَحْكِ ابْنُ عَرَفَةَ فِي وُجُوبِهِ فِي الْمِصْرِ خِلَافًا ».",
      "Concordance — une mosquée, un adhān. Ibn ʿArafa (par al-Ḥaṭṭāb) et al-Dardīr : chaque mosquée a le sien, même collée à une autre.",
      "Complément — celui qui prie seul, et le groupe qui n'attend personne. Al-Dardīr : « لَا لِمُنْفَرِدٍ وَلَا لِجَمَاعَةٍ لَمْ تَطْلُبْ غَيْرَهَا بَلْ يُكْرَهُ لَهُمْ إنْ كَانُوا بِحَضَرٍ وَيُنْدَبُ إنْ كَانُوا بِسَفَرٍ ». Khalīl et al-Ḥaṭṭāb y reviennent plus loin (sal-01-02-24 et -25)."
    ],
    exemple: "Dans une petite ville, la mosquée principale fait l'adhān à chaque prière : l'obligation collective de la ville est remplie. La petite mosquée du quartier voisin, où les gens viennent aussi prier en groupe, fait quand même son propre adhān : pour elle, c'est une sunna, et l'adhān de la grande mosquée ne la remplace pas.",
    erreurs_frequentes: [
      "Croire que l'adhān d'une mosquée suffit pour toutes les mosquées du quartier.",
      "Croire que l'adhān n'est qu'une sunna, même dans une ville où personne ne le ferait.",
      "Croire que l'adhān est demandé à celui qui prie seul chez lui, comme au groupe de la mosquée."
    ],
    termes: [
      { ar: "أَذَان", translit: "adhân", def: "Appel à la prière : l'annonce de l'entrée du temps de la prière, par des formules prescrites." },
      { ar: "مِصْر", translit: "misr", def: "Ville, agglomération : lieu habité où l'adhān est une obligation collective." },
      { ar: "شِعَار", translit: "chiʿâr", def: "Signe distinctif, marque publique (ici, de l'islam)." },
      { ar: "فَرْضُ الْكِفَايَةِ", translit: "fardou l-kifâya", def: "Obligation collective : quand une partie des musulmans l'accomplit, les autres en sont déchargés." }
    ],
    quiz: [
      { q: "Selon al-Dardīr, quelle est la règle de l'adhān dans une ville ?", choix: ["Une simple recommandation", "Une sunna pour chacun", "Une obligation collective", "Une obligation pour chaque personne"], bonne: 2, explication: "Al-Dardīr : « وَيَجِبُ فِي الْمِصْرِ كِفَايَةً » ; il suffit qu'il y soit fait." },
      { q: "Pour quel groupe l'adhān est-il une sunna ?", choix: ["Le groupe qui prie là où d'autres viennent le rejoindre", "Tout groupe, même chez soi", "Le groupe de voyage seulement", "Le groupe du vendredi seulement"], bonne: 0, explication: "« لِجَمَاعَةٍ طَلَبَتْ غَيْرَهَا » : les mosquées et les lieux où les gens ont l'habitude de se réunir." },
      { q: "Mise en situation : deux mosquées sont collées l'une à l'autre. La première fait l'adhān. La seconde :", choix: ["N'en a pas besoin, le premier suffit", "Le fait seulement le vendredi", "Doit attendre la fin du premier puis prier sans adhān", "Fait son propre adhān : le premier ne vaut pas pour elle"], bonne: 3, explication: "Ibn ʿArafa : « لَا يَكْفِي عَنْهُ فِي الْآخَرِ » ; al-Dardīr : « بِكُلِّ مَسْجِدٍ وَلَوْ تَلَاصَقَتْ »." },
      { q: "Si les habitants d'une ville délaissent tous l'adhān, selon Ibn ʿArafa et al-Dardīr :", choix: ["Rien n'est dit à leur sujet", "Ils sont combattus pour cela", "Leur prière est toujours nulle", "Ils doivent seulement le rattraper"], bonne: 1, explication: "« يُقَاتَلُونَ لِتَرْكِهِ » ; la nullité de la prière n'est qu'une riwāya rapportée par al-Ṭabarī." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "421-423" },
    alertes: [
      "Corrigé (n° 834) : le « ص » de Mawāhib (569/420) a « فَصْلُ سُنَّ الْأَذَانِ » (génitif) ; al-Dardīr (21604/190 : « (سُنَّ الْأَذَانُ) »), al-Kharashī (91/227) et le Mukhtaṣar seul (11355, p. 29) ont « الْأَذَانُ » ; matn corrigé, « فَصْلٌ » mis au nominatif indéfini.",
      "Précisé (n° 835) : al-Kharashī (91/227) et le Mukhtaṣar seul (11355, p. 29) ont le passif « طُلِبَتْ غَيْرُهَا » ; Mawāhib et al-Dardīr ont l'actif « طَلَبَتْ غَيْرَهَا » ; même sens ; matn gardé selon Mawāhib.",
      "Corrigé (audit, unité 93) (n° 839) : Ibn ʿArafa, cité par al-Ḥaṭṭāb, est imprimé dans Mawāhib « طَرِيقًا لِلْبَغْدَادِيَّيْنِ وَالشَّيْخِ » ; Ibn ʿArafa (16968, p. 146) a « طريقا البغداديين والشيخ » : deux voies, celle des Bagdadiens et celle du Shaykh (Ibn Abī Zayd) ; non utilisé comme règle.",
      "Précisé (audit, unité 93) (n° 847) : là où Mawāhib cite Ibn ʿArafa « عَلَى أَهْلِ الْمِصْرِ كَافَّةً », Ibn ʿArafa (16968, p. 146) a « على أهل المصر كفاية » (obligation collective), comme al-Dardīr (« كِفَايَةً ») ; la citation est gardée telle qu'imprimée dans Mawāhib ; la règle pratique suit la lecture d'Ibn ʿArafa et d'al-Dardīr.",
      "Al-Aqfahsī, cité par al-Ḥaṭṭāb : la question porte sur « الْإِقَامَةُ » et la réponse sur « الْإِمَامَةَ » ; les citations voisines (al-Shabībī ; al-ʿAdawī, 91/227) parlent de l'imamat ; lu « l'imamat » (n° 840).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 191–192 (Shamela 21604, pages 190–191) ; témoins : al-Kharashī (91, p. 227), le Mukhtaṣar seul (11355, p. 29)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-02",
    kitab: "sal", bab: "01", fasl: "02", ordre: 2,
    titre: "… pour une prière obligatoire",
    titre_ar: "فِي فَرْضٍ",
    objectif: "Savoir qu'on ne fait pas l'adhān pour une prière sunna ou surérogatoire.",
    matn: "فِي فَرْضٍ",
    regle_pratique: "L'adhān n'est fait que pour une prière obligatoire ; le faire pour une prière sunna ou surérogatoire (comme la prière des fêtes) est déconseillé.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Le passage ne parle pas d'omission : la règle porte sur l'adhān fait là où il n'est pas prévu."
    },
    explication: "Le mot « فِي فَرْضٍ » écarte les autres prières : « اُحْتُرِزَ بِهِ مِنْ السُّنَنِ وَالنَّوَافِلِ فَإِنَّ الْأَذَانَ لَهَا مَكْرُوهٌ ». Ibn Nājī : « وَأَمَّا غَيْرُ الْفَرَائِضِ فَلَا يُؤَذَّنُ لَهَا », et Ibn ʿAbd as-Salām en fait un accord de l'école : « قَالَ ابْنُ عَبْدِ السَّلَامِ اتِّفَاقًا ».\n\nZiyād rapporte pourtant un appel pour les deux fêtes : « وَحَكَى زِيَادٌ النِّدَاءَ لِلْعِيدَيْنِ ». Ibn Nājī répond : s'il s'agit du vrai adhān, cela contredit l'accord, « إنْ أَرَادَ حَقِيقَةَ الْأَذَانِ فَهُوَ يَنْقُضُ الِاتِّفَاقَ الَّذِي ذَكَرَهُ » ; s'il s'agit d'une formule comme « la prière en assemblée », ce sont deux questions différentes : « وَإِنْ عَنَى بِهِ: \" الصَّلَاةَ جَامِعَةً \" مَثَلًا فَهُمَا مَسْأَلَتَانِ فَلَا تَنَاقُضَ ».\n\nAl-Dardīr dit de même : « لَا سُنَّةٍ فَيُكْرَهُ ». Al-Kharashī ajoute l'obligation collective : « وَلَا يُؤَذَّنُ لِفَرْضِ الْكِفَايَةِ أَيْ يُكْرَهُ كَالْأَذَانِ لِلسُّنَّةِ ».",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb ; Ibn ʿAbd as-Salām (via Ibn Nājī)", avis: "L'adhān pour les sunna et les surérogatoires est déconseillé ; Ibn ʿAbd as-Salām dit qu'on s'accorde à ne pas le faire.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (cité par al-Ḥaṭṭāb)", avis: "Il n'est pas permis : « وَالظَّاهِرُ أَنَّهُ لَا يَجُوزُ؛ لِأَنَّهُ غَيْرُ مَشْرُوعٍ ».", statut: "qawl" },
      { auteur: "Ziyād (rapporté par Ibn Nājī)", avis: "Un appel pour les deux fêtes ; Ibn Nājī l'entend d'une autre formule que l'adhān.", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr : « (فِي فَرْضٍ) لَا سُنَّةٍ فَيُكْرَهُ ».",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb ne tranche pas entre « déconseillé » (son texte) et « non permis » (al-Lakhmī) ; al-Dardīr et al-Kharashī disent « déconseillé »."
    ],
    divergences: [
      "Concordance — les sunna. Al-Ḥaṭṭāb : « فَإِنَّ الْأَذَانَ لَهَا مَكْرُوهٌ ». Al-Dardīr : « لَا سُنَّةٍ فَيُكْرَهُ ».",
      "Complément — l'obligation collective. Al-Kharashī (91, p. 228) : « وَلَا يُؤَذَّنُ لِفَرْضِ الْكِفَايَةِ أَيْ يُكْرَهُ كَالْأَذَانِ لِلسُّنَّةِ » ; al-Dardīr le dit de la prière funéraire (sal-01-02-03)."
    ],
    exemple: "Le matin de la fête, les fidèles se rassemblent pour la prière de l'ʿĪd. Le muezzin ne fait pas l'adhān : cette prière n'est pas une obligation, et l'adhān y serait déconseillé.",
    erreurs_frequentes: [
      "Faire l'adhān avant la prière des fêtes ou une autre prière sunna.",
      "Croire que toute prière en groupe demande un adhān."
    ],
    termes: [
      { ar: "سُنَّة", translit: "sounna", def: "Rang le plus haut du recommandé." },
      { ar: "نَوَافِل", translit: "nawâfil", def: "Prières surérogatoires." }
    ],
    quiz: [
      { q: "Selon al-Dardīr, faire l'adhān pour une prière sunna est :", choix: ["Obligatoire", "Recommandé", "Permis", "Déconseillé"], bonne: 3, explication: "« لَا سُنَّةٍ فَيُكْرَهُ »." },
      { q: "Pour quelle prière fait-on l'adhān ?", choix: ["Pour toute prière en groupe", "Pour la prière obligatoire", "Pour les prières de la nuit", "Pour la prière des fêtes"], bonne: 1, explication: "Le matn : « فِي فَرْضٍ »." },
      { q: "Mise en situation : un imam veut appeler les gens à la prière de la fête par l'adhān habituel. Selon le passage :", choix: ["C'est la manière recommandée", "Ce n'est permis que dans une grande ville", "Ce serait déconseillé : on ne fait pas l'adhān pour une prière non obligatoire", "C'est obligatoire pour l'imam de la ville"], bonne: 2, explication: "L'adhān n'est pas fait pour les sunna ; l'appel des fêtes rapporté par Ziyād est, pour Ibn Nājī, une autre formule." },
      { q: "Selon al-Kharashī, l'adhān pour une obligation collective (comme la prière funéraire) :", choix: ["Est déconseillé", "Est obligatoire", "Est une sunna", "N'est fait que la nuit"], bonne: 0, explication: "« وَلَا يُؤَذَّنُ لِفَرْضِ الْكِفَايَةِ أَيْ يُكْرَهُ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "423" },
    alertes: [
      "« زِيَادٌ » : le texte ne donne pas son nom complet ; rapporté tel quel.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 191 (Shamela 21604, page 190) ; témoin : al-Kharashī (91, p. 228)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-03",
    kitab: "sal", bab: "01", fasl: "02", ordre: 3,
    titre: "… faite à son temps",
    titre_ar: "وَقْتِيٍّ",
    objectif: "Savoir qu'on ne fait pas l'adhān pour une prière manquée, ni pour la prière funéraire, ni quand le temps choisi est passé.",
    matn: "وَقْتِيٍّ",
    regle_pratique: "L'adhān n'est fait que pour une prière obligatoire faite dans son temps choisi, même à la fin de ce temps ; il est déconseillé pour une prière manquée, pour la prière funéraire et dans le temps de nécessité, et interdit si l'on pense qu'il ferait sortir le temps.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Le passage ne parle pas d'omission : la règle porte sur l'adhān fait hors de son temps."
    },
    explication: "Le mot « وَقْتِيٍّ » (« de son temps ») écarte la prière manquée : « فَلَا يُؤَذَّنُ لِلْفَائِتَةِ فَإِنَّ ذَلِكَ يَزِيدُهَا تَفْوِيتًا ». Al-Lakhmī : « وَقَالَ: إنَّ الْأَذَانَ لَهَا مَكْرُوهٌ ». At-Tawḍīḥ : « لَا أَذَانَ لِلْفَائِتَةِ إلَّا عَلَى قَوْلٍ شَاذٍّ ».\n\nIbn Nājī compte trois avis. Le premier : « فَقِيلَ: لَا يُؤَذَّنُ لَهَا قَالَهُ أَشْهَبُ، وَهُوَ نَقْلُ الْأَكْثَرِ، وَبِهِ الْفَتْوَى عِنْدَنَا بِأَفْرِيقِيَّةَ ». Le deuxième : « وَقِيلَ يُؤَذَّنُ لِأُولَى الْفَوَائِتِ حَكَاهُ الْأَبْهَرِيُّ رِوَايَةً عَنْ الْمَذْهَبِ ». Le troisième : « وَاخْتَارَ إنْ رَجَا اجْتِمَاعَ النَّاسِ لَهَا أَذَّنَ وَإِلَّا فَلَا ».\n\nL'adhān reste demandé même tard dans le temps : « أَنَّ الْأَذَانَ مَطْلُوبٌ وَلَوْ صُلِّيَتْ الصَّلَاةُ فِي آخِرِ الْوَقْتِ ». Mais vaut-il aussi dans le temps de nécessité ? Al-Ḥaṭṭāb pose la question et cite Ṣāḥib aṭ-Ṭirāz : « وَوَقْتُ الْأَذَانِ لِلصَّلَاةِ إنَّمَا يَتَعَلَّقُ بِوَقْتِهَا الْمُخْتَارِ ». Ibn ʿArafa rapporte d'Ashhab « أَنَّهُ لَا أَذَانَ لِوَقْتِيَّةٍ يُفِيتُهَا الْأَذَانُ ».\n\nAl-Dardīr explique : la prière manquée n'a pas de temps fixé, « بَلْ وَقْتُهَا حَالُ تَذَكُّرِهَا فَيُكْرَهُ الْأَذَانُ لَهَا » ; il écarte aussi la prière funéraire : « وَخَرَجَتْ الْجِنَازَةُ أَيْضًا ». Il ajoute que Khalīl aurait dû dire « du temps choisi » : « وَكَانَ عَلَيْهِ أَنْ يَزِيدَ اخْتِيَارِيٍّ فَيُكْرَهُ فِي الضَّرُورِيِّ ». Le temps choisi compte aussi « par règle », pour les prières réunies : « لِتَدْخُلَ الصَّلَاةُ الْمَجْمُوعَةُ تَقْدِيمًا أَوْ تَأْخِيرًا ».",
    aqwal: [
      { auteur: "Ashhab (via Ibn Nājī)", avis: "Pas d'adhān pour les prières manquées ; c'est ce que rapporte la majorité, et la fatwa en Ifrīqiya.", statut: "non_precise" },
      { auteur: "Riwāya rapportée par al-Abharī (via Ibn Nājī)", avis: "On fait l'adhān pour la première des prières manquées.", statut: "qawl" },
      { auteur: "Avis rapporté par Ibn Nājī (l'auteur du choix n'est pas nommé clairement)", avis: "Adhān pour la prière manquée si l'on espère que les gens se rassemblent pour elle, sinon non.", statut: "qawl" },
      { auteur: "Ibn ʿAbd as-Salām (via Ibn Nājī)", avis: "« الْمَذْهَبُ أَنَّهُ لَا يُؤَذَّنُ لِلْفَوَائِتِ، وَالنَّظَرُ يَقْتَضِي أَنَّهُ مَنْدُوبٌ », d'après le hadith de la vallée.", statut: "qawl" },
      { auteur: "At-Tawḍīḥ (cité par al-Ḥaṭṭāb)", avis: "L'adhān pour la prière manquée n'est qu'un avis isolé.", statut: "shadh" },
      { auteur: "Ibrāhīm ibn Hilāl (cité par al-Ḥaṭṭāb)", avis: "« لَا بَأْسَ بِالْأَذَانِ مَا لَمْ يَخْرُجْ الْوَقْتُ الْمُسْتَحَبُّ وَأَوَّلُ الْوَقْتِ أَوْلَى ».", statut: "non_precise" }
    ],
    muatamad: "Confirmé par al-Dardīr : déconseillé pour la prière manquée, pour la prière funéraire et dans le temps de nécessité (« وَكَانَ عَلَيْهِ أَنْ يَزِيدَ اخْتِيَارِيٍّ فَيُكْرَهُ فِي الضَّرُورِيِّ »). Al-Dasūqī : « إذْ لَوْ خَشِيَ أَيْ ظَنَّ خُرُوجَ الْوَقْتِ بِالْأَذَانِ لَمْ يُؤَذِّنْ لَهَا لِأَنَّهُ يَحْرُمُ حِينَئِذٍ فَإِنْ شَكَّ فَالظَّاهِرُ الْكَرَاهَةُ ».",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb laisse ouverte la question du temps de nécessité (« وَانْظُرْ هَلْ يَشْمَلُ الْوَقْتَ الضَّرُورِيَّ أَوْ يَخْتَصُّ بِالْمُخْتَارِ ») et cite aṭ-Ṭirāz, pour qui l'adhān ne se rattache qu'au temps choisi ; il ne dit pas lui-même ce qu'il retient."
    ],
    divergences: [
      "Concordance — la prière manquée. Al-Ḥaṭṭāb (al-Lakhmī) : « إنَّ الْأَذَانَ لَهَا مَكْرُوهٌ ». Al-Dardīr : « فَيُكْرَهُ الْأَذَانُ لَهَا ».",
      "Concordance — le temps de nécessité. Aṭ-Ṭirāz (par al-Ḥaṭṭāb) : « إنَّمَا يَتَعَلَّقُ بِوَقْتِهَا الْمُخْتَارِ ». Al-Dardīr : « فَيُكْرَهُ فِي الضَّرُورِيِّ ». Al-Ḥaṭṭāb pose la question sans la trancher ; al-Dardīr la tranche.",
      "Complément — la prière funéraire et les prières réunies. Al-Dardīr : « وَخَرَجَتْ الْجِنَازَةُ أَيْضًا » ; al-Dasūqī : « أَيْ فَيُكْرَهُ الْأَذَانُ » … « لَهَا وَلَوْ تَعَيَّنَتْ وَلَوْ عَلَى الْقَوْلِ بِفَرْضِيَّتِهَا ». Pour les prières réunies, l'adhān est fait (« لِتَدْخُلَ الصَّلَاةُ الْمَجْمُوعَةُ ») ; al-Ḥaṭṭāb n'en parle pas ici.",
      "Complément — la crainte de faire sortir le temps. Al-Dasūqī : interdit si on le pense, déconseillé si on en doute. Al-Ḥaṭṭāb rapporte seulement Ashhab, sans degré."
    ],
    exemple: "Un fidèle se réveille après le lever du soleil et prie le ṣubḥ qu'il a manqué : il ne fait pas l'adhān. Un autre arrive à la mosquée à la fin du temps choisi du ẓuhr, sans avoir entendu d'adhān : l'adhān reste demandé tant que le temps choisi n'est pas sorti.",
    erreurs_frequentes: [
      "Faire l'adhān pour rattraper une prière manquée.",
      "Faire l'adhān avant la prière funéraire.",
      "Croire que l'adhān n'est plus demandé à la fin du temps choisi."
    ],
    termes: [
      { ar: "فَائِتَة", translit: "fâ'ita", def: "Prière manquée, rattrapée après son temps." },
      { ar: "الْوَقْتُ الضَّرُورِيُّ", translit: "al-waqtou d-darouriyy", def: "Le temps de nécessité, qui suit le temps choisi." },
      { ar: "شَاذّ", translit: "châdhdh", def: "Isolé : avis qui s'écarte de ce que tient l'école." }
    ],
    quiz: [
      { q: "Pour une prière manquée qu'on rattrape, l'adhān est, selon al-Dardīr :", choix: ["Obligatoire", "Déconseillé", "Recommandé", "Une sunna"], bonne: 1, explication: "« فَيُكْرَهُ الْأَذَانُ لَهَا »." },
      { q: "Selon al-Dasūqī, faire l'adhān quand on pense qu'il fera sortir le temps est :", choix: ["Recommandé", "Permis", "Déconseillé", "Interdit"], bonne: 3, explication: "« لِأَنَّهُ يَحْرُمُ حِينَئِذٍ » ; en cas de doute, déconseillé." },
      { q: "Mise en situation : un groupe prie le ʿaṣr après le jaunissement du soleil, dans le temps de nécessité. Selon al-Dardīr :", choix: ["L'adhān y est déconseillé", "L'adhān y est obligatoire", "L'adhān y est une sunna comme dans le temps choisi", "L'adhān est permis seulement le vendredi"], bonne: 0, explication: "« وَكَانَ عَلَيْهِ أَنْ يَزِيدَ اخْتِيَارِيٍّ فَيُكْرَهُ فِي الضَّرُورِيِّ »." },
      { q: "L'adhān pour la prière funéraire est, selon al-Dardīr et al-Dasūqī :", choix: ["Une sunna", "Obligatoire si le défunt est connu", "Déconseillé, même si elle revient à une seule personne", "Permis au cimetière"], bonne: 2, explication: "« وَخَرَجَتْ الْجِنَازَةُ أَيْضًا » ; al-Dasūqī : « وَلَوْ تَعَيَّنَتْ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "423-424" },
    alertes: [
      "Ibn Nājī : « وَاخْتَارَ إنْ رَجَا … » ; le sujet de « اخْتَارَ » n'est pas nommé (al-Abharī, ou l'auteur du Sharḥ ar-Risāla) ; rapporté sans attribution.",
      "Al-Ḥaṭṭāb renvoie à ce qu'il dira sous « وَذُكُورَةٍ » (sal-01-02-16) pour la parole d'al-Lakhmī ; à compléter alors si besoin.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 191–192 (Shamela 21604, pages 190–191) ; témoin : al-Kharashī (91, p. 227)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-04",
    kitab: "sal", bab: "01", fasl: "02", ordre: 4,
    titre: "… même la jumuʿa",
    titre_ar: "وَلَوْ جُمُعَةً",
    objectif: "Savoir que l'adhān de la prière du vendredi est une sunna, comme pour les autres prières, et connaître l'avis contraire.",
    matn: "وَلَوْ جُمُعَةً",
    regle_pratique: "Pour la prière du vendredi aussi, l'adhān est une sunna, comme pour les autres prières obligatoires ; l'avis qui le rend obligatoire n'est pas suivi.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "Le passage ne dit pas que la prière du vendredi soit nulle sans adhān ; aṭ-Ṭirāz refuse d'en faire une condition."
    },
    explication: "Le mot « وَلَوْ » signale un avis contraire dans l'école. Al-Ḥaṭṭāb : « حَكَى اللَّخْمِيُّ فِي وُجُوبِ الْأَذَانِ لِلْجُمُعَةِ قَوْلَيْنِ وَاخْتَارَ هُوَ وَابْنُ عَبْدِ السَّلَامِ الْوُجُوبَ », « وَعَزَاهُ ابْنُ عَرَفَةَ فِي بَابِ الْجُمُعَةِ لِابْنِ عَبْدِ الْحَكَمِ ». Mais al-Jazūlī précise « بِأَنَّ الْمَشْهُورَ أَنَّهُ سُنَّةٌ كَسَائِرِ الصَّلَوَاتِ ».\n\nSāḥib aṭ-Ṭirāz répond à ceux qui l'exigent : la iqāma n'est pas une condition de la jumuʿa, alors qu'elle touche la prière de plus près : « فَإِنَّا لَمْ نَشْتَرِطْ فِي الْجُمُعَةِ الْإِقَامَةَ، وَهِيَ أَخَصُّ بِالصَّلَاةِ مِنْ الْأَذَانِ ». Et si l'on objecte que l'adhān rend la marche obligatoire et la vente interdite : « قُلْنَا لَيْسَ فِي ذَلِكَ مَا يَدُلُّ عَلَى اشْتِرَاطِهِ وَوُجُوبِهِ ».\n\nAl-Dardīr : « (وَلَوْ جُمُعَةً) خِلَافًا لِمَنْ قَالَ بِوُجُوبِهِ لَهَا ». La règle vaut pour les deux adhāns du vendredi, le plus fort étant celui qu'on faisait devant le Prophète ﷺ : « وَشَمِلَ الْأَوَّلُ وَالثَّانِي الْأَوْكَدَ لِأَنَّهُ الَّذِي كَانَ بَيْنَ يَدَيْهِ ». Al-Kharashī : « إلَى أَنَّ الْمَشْهُورَ أَنَّ الْأَذَانَ سُنَّةٌ فِيهَا كَغَيْرِهَا مِنْ الصَّلَوَاتِ ».",
    aqwal: [
      { auteur: "Al-Jazūlī, Sharḥ ar-Risāla (cité par al-Ḥaṭṭāb) ; al-Kharashī", avis: "L'adhān du vendredi est une sunna, comme pour les autres prières.", statut: "mashhur" },
      { auteur: "Ibn ʿAbd al-Ḥakam (selon Ibn ʿArafa) ; choisi par al-Lakhmī et Ibn ʿAbd as-Salām", avis: "L'adhān du vendredi est obligatoire.", statut: "qawl" },
      { auteur: "Ṣāḥib aṭ-Ṭirāz (cité par al-Ḥaṭṭāb)", avis: "L'obligation est un avis de certains shāfiʿites et d'un tardif malikite ; ce n'est pas une condition de la jumuʿa.", statut: "non_precise" }
    ],
    muatamad: "Confirmé par al-Dardīr : « (وَلَوْ جُمُعَةً) خِلَافًا لِمَنْ قَالَ بِوُجُوبِهِ لَهَا ».",
    tarjih_hattab: null,
    tanbihat: [
      "Aṭ-Ṭirāz : l'obligation de marcher vers la prière et l'interdiction de la vente liées à l'adhān ne prouvent pas qu'il soit obligatoire : « وَإِنَّمَا هِيَ مُرَاعَاةُ وُجُوبِهِ »."
    ],
    divergences: [
      "Concordance — l'avis retenu. Al-Ḥaṭṭāb (al-Jazūlī) : « الْمَشْهُورَ أَنَّهُ سُنَّةٌ ». Al-Dardīr : « خِلَافًا لِمَنْ قَالَ بِوُجُوبِهِ لَهَا ».",
      "Complément — de quel adhān parle Ibn ʿAbd al-Ḥakam. Al-Dasūqī : « هُوَ ابْنُ عَبْدِ الْحَكَمِ قَالَ: إنَّ الْأَذَانَ الثَّانِيَ فِعْلًا الَّذِي هُوَ أَوَّلٌ فِي الْمَشْرُوعِيَّةِ وَاجِبٌ », et « وَالظَّاهِرُ أَنَّ الْوُجُوبَ عِنْدَ ابْنِ عَبْدِ الْحَكَمِ غَيْرُ شَرْطِيٍّ ». Al-Ḥaṭṭāb ne précise pas.",
      "Point à comparer — le premier adhān du vendredi. Al-Dardīr le dit sunna comme le second. Al-Dasūqī rapporte l'objection d'al-Bunānī (« بن ») : « وَإِنَّمَا أَحْدَثَهُ بَعْدَهُ سَيِّدُنَا عُثْمَانُ », « وَالظَّاهِرُ أَنَّهُ مُسْتَحَبٌّ فَقَطْ » ; puis la réponse de son maître al-ʿAdawī (« شَيْخُنَا ») : « فَالْقَوْلُ بِسُنِّيَّتِهِ لَهُ وَجْهٌ ». Al-Ḥaṭṭāb n'en parle pas ici."
    ],
    exemple: "Le vendredi, la mosquée fait l'adhān quand l'imam s'assied pour le sermon, comme on le faisait devant le Prophète ﷺ. C'est une sunna, comme l'adhān des autres prières : si, par négligence, il n'était pas fait, le passage ne dit pas que la prière du vendredi serait nulle.",
    erreurs_frequentes: [
      "Croire que l'adhān du vendredi est une condition de validité de la prière du vendredi.",
      "Croire que l'avis de l'obligation est celui de l'école."
    ],
    termes: [
      { ar: "صَلَاةُ الْجُمُعَةِ", translit: "salâtou l-joumouʿa", def: "La prière du vendredi, faite en assemblée à la place du ẓuhr." },
      { ar: "لَوْ", translit: "law", def: "« Même si ». Chez Khalīl, en fin de règle : signale un avis contraire à l'intérieur de l'école malikite." }
    ],
    quiz: [
      { q: "Selon l'avis mashhūr rapporté par al-Jazūlī, l'adhān du vendredi est :", choix: ["Une sunna, comme pour les autres prières", "Une condition de validité de la prière", "Une obligation pour chacun", "Déconseillé"], bonne: 0, explication: "« بِأَنَّ الْمَشْهُورَ أَنَّهُ سُنَّةٌ كَسَائِرِ الصَّلَوَاتِ »." },
      { q: "À qui Ibn ʿArafa attribue-t-il l'avis de l'obligation ?", choix: ["À Mālik", "À Ibn al-Qāsim", "À Ibn ʿAbd al-Ḥakam", "À Saḥnūn"], bonne: 2, explication: "« وَعَزَاهُ ابْنُ عَرَفَةَ فِي بَابِ الْجُمُعَةِ لِابْنِ عَبْدِ الْحَكَمِ »." },
      { q: "Quel argument aṭ-Ṭirāz donne-t-il contre l'obligation ?", choix: ["Le Prophète ﷺ ne l'a jamais fait le vendredi", "La iqāma, plus proche de la prière, n'est pas elle-même une condition", "L'adhān ne se fait qu'au ẓuhr", "La prière du vendredi n'est pas obligatoire"], bonne: 1, explication: "« فَإِنَّا لَمْ نَشْتَرِطْ فِي الْجُمُعَةِ الْإِقَامَةَ، وَهِيَ أَخَصُّ بِالصَّلَاةِ مِنْ الْأَذَانِ »." },
      { q: "Mise en situation : un vendredi, le muezzin est absent et personne ne fait l'adhān ; l'imam fait le sermon et la prière. Selon le passage :", choix: ["La prière du vendredi est nulle", "Ils doivent prier le ẓuhr à la place", "Ils doivent refaire la prière après un adhān", "La prière vaut : l'adhān du vendredi est une sunna, non une condition"], bonne: 3, explication: "Al-Dardīr : « خِلَافًا لِمَنْ قَالَ بِوُجُوبِهِ لَهَا » ; aṭ-Ṭirāz refuse d'en faire une condition." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "424" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 192 (Shamela 21604, page 191) ; témoin : al-Kharashī (91, p. 228)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-05",
    kitab: "sal", bab: "01", fasl: "02", ordre: 5,
    titre: "Les formules de l'adhān sont dites deux fois",
    titre_ar: "وَهُوَ مُثَنًّى",
    objectif: "Savoir que chaque formule de l'adhān est dite deux fois, sauf la dernière, et ce qui rend l'adhān non valable (formules dites une fois, ordre inversé, oubli, intention).",
    matn: "وَهُوَ مُثَنًّى",
    regle_pratique: "Chaque formule de l'adhān est dite deux fois, sauf la dernière (« lâ ilâha illâ Llâh »), dite une fois ; s'il dit une seule fois toutes les formules ou la plupart, son adhān ne compte pas.",
    qualification: {
      hukm: "sunna",
      nature: "shart",
      effet_si_omis: "Formules dites une fois (toutes, la plupart ou, selon al-Dardīr, la moitié) : l'adhān ne compte pas. Si ce n'est que la moindre partie, cela ne nuit pas (al-Dasūqī)."
    },
    explication: "Le mot مُثَنًّى (mouthannan) veut dire « dit deux fois ». Al-Ḥaṭṭāb le lit « بِضَمِّ الْمِيمِ وَفَتْحِ الثَّاءِ الْمُثَلَّثَةِ وَالنُّونِ الْمُشَدَّدَةِ مِنْ التَّثْنِيَةِ », et non « mathnâ » (« deux par deux »), qui ferait dire chaque formule quatre fois. Le commentateur (al-Shāriḥ) le rapporte au takbīr : « أَيْ مُثَنَّى التَّكْبِيرِ لَا مُرَبَّعَ التَّكْبِيرِ كَمَا يَقُولُهُ الْمُخَالِفُ ». Al-Ḥaṭṭāb l'étend à tout l'adhān : « وَظَاهِرُ كَلَامِ الْمُصَنِّفِ أَنَّهُ رَاجِعٌ لِجَمِيعِ جُمَلِ الْأَذَانِ », sauf la dernière formule, comme dit Ibn ʿArafa : « مُثَنَّى الْجُمَلِ إلَّا الْجُمْلَةَ الْأَخِيرَةَ ».\n\nCombien de formules ? Adh-Dhakhīra : « الْأَذَانُ سَبْعَ عَشَرَةَ جُمْلَةً », et « وَإِلَّا فَكَلِمَاتُهُ ثَمَانٍ وَسِتُّونَ كَلِمَةً ». Al-Ḥaṭṭāb ajoute : « وَيَزِيدُ أَذَانَ الصُّبْحِ ثَمَانِ كَلِمَاتٍ ».\n\nCe qui rend l'adhān non valable :\n— dire les formules une seule fois : « قَالَ ابْنُ عَرَفَةَ وَالْمَازِرِيُّ لَوْ أَوْتَرَ الْأَذَانَ لَمْ يُجْزِهِ », ce que l'on tire de la Mudawwana : « وَإِنْ أَذَّنَ فَأَخْطَأَ فَأَقَامَ سَاهِيًا ابْتَدَأَ الْأَذَانَ » ;\n— vouloir l'adhān et dire la iqāma : « وَلَوْ أَرَادَ الْأَذَانَ فَأَقَامَ لَمْ يُجْزِهِ، وَفِي الْعَكْسِ قَوْلَا مَالِكٍ وَأَصْبَغَ » ; Ibn Nājī : « فَإِنَّهُ لَا يُجْزِئُهُ بِاتِّفَاقٍ » ;\n— oublier une partie : selon aṭ-Ṭirāz, « إنْ ذَكَرَ ذَلِكَ بِالْقُرْبِ أَعَادَ مِنْ مَوْضِعِ نَسِيَ إنْ كَانَ تَرَكَ جُلَّ أَذَانِهِ » ; une formule dite une fois de moins ne fait rien refaire ; « وَإِنْ تَبَاعَدَ لَمْ يُعِدْ قَلَّ أَوْ كَثُرَ، قَالَهُ ابْنُ الْقَاسِمِ وَأَصْبَغُ » ; aṭ-Ṭirāz ajoute : « لَكِنْ يَنْبَغِي إنْ كَانَ مَا تَرَكَ كَثِيرًا أَعَادَ الْأَذَانَ » ;\n— inverser l'ordre : al-Jawāhir, « إنْ نَكَّسَ ابْتَدَأَ » ; al-Fākihānī, « مِنْ صِفَاتِ الْأَذَانِ أَنْ لَا يُنَكِّسَهُ فَإِنْ فَعَلَ ابْتَدَأَ » ; mais Ashhab, pour celui qui dit la seconde attestation avant la première : « فَلْيَقُلْ بَعْدَ ذَلِكَ: أَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ وَيُجْزِئُهُ ».",
    aqwal: [
      { auteur: "Ibn ʿArafa et al-Māzirī (cités par al-Ḥaṭṭāb)", avis: "L'adhān dit en formules simples ne compte pas.", statut: "non_precise" },
      { auteur: "Mālik et Aṣbagh (par Ibn ʿArafa)", avis: "Celui qui voulait la iqāma et a dit l'adhān : deux avis, sans prépondérance indiquée.", statut: "qawl" },
      { auteur: "Al-Māzirī (cité par al-Ḥaṭṭāb)", avis: "La iqāma dite en formules doubles par erreur ne compte pas : « وَالْمَشْهُورُ لَا يُجْزِئُ ».", statut: "mashhur" },
      { auteur: "Aṣbagh (par Ibn Yūnus, via Ibn ʿArafa)", avis: "Cette iqāma compte (« يُجْزِئُ »).", statut: "qawl" },
      { auteur: "Al-Jawāhir (par adh-Dhakhīra) ; al-Fākihānī", avis: "Celui qui inverse l'ordre recommence l'adhān.", statut: "non_precise" },
      { auteur: "Ashhab, al-Majmūʿa (par Ibn Nājī)", avis: "Celui qui a dit la seconde attestation avant la première la redit après, et cela suffit.", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr : « (وَهُوَ) أَيْ الْأَذَانُ بِمَعْنَى الْأَلْفَاظِ (مُثَنًّى) بِضَمٍّ فَفَتْحٍ مِنْ التَّثْنِيَةِ » … « إلَّا الْجُمْلَةَ الْأَخِيرَةَ فَمُنْفَرِدَةٌ اتِّفَاقًا فَلَوْ أَوْتَرَهُ كُلَّهُ أَوْ جُلَّهُ لَمْ يُجْزِهِ كَالنِّصْفِ فِيمَا يَظْهَرُ ».",
    tarjih_hattab: null,
    tanbihat: [
      "L'intention dans l'adhān (tanbīh d'aṭ-Ṭirāz) : « النِّيَّةُ مُعْتَبَرَةٌ فِي الْأَذَانِ ». Celui qui commence à dire « Allâhou akbar » comme simple mention de Dieu, puis décide de faire l'adhān, le recommence. Adh-Dhakhīra hésite entre l'intention de se rapprocher de Dieu et la simple intention de faire l'acte, et dit : « وَالْأَوَّلُ هُوَ الْأَظْهَرُ مِنْ قَوْلِ الْأَصْحَابِ ».",
      "Al-Ḥaṭṭāb préfère parler de « formules » (جُمَل) plutôt que de « mots » (كَلِمَات), comme adh-Dhakhīra.",
      "Celui qui a oublié le tarjīʿ suit la même règle que l'oubli (voir sal-01-02-07)."
    ],
    divergences: [
      "Concordance — la dernière formule. Al-Ḥaṭṭāb (Ibn ʿArafa) : « إلَّا الْجُمْلَةَ الْأَخِيرَةَ ». Al-Dardīr : « فَمُنْفَرِدَةٌ اتِّفَاقًا ».",
      "Complément — combien de formules simples rendent l'adhān nul. Al-Ḥaṭṭāb : « لَوْ أَوْتَرَ الْأَذَانَ لَمْ يُجْزِهِ », sans mesure. Al-Dardīr : « كُلَّهُ أَوْ جُلَّهُ » et « كَالنِّصْفِ فِيمَا يَظْهَرُ » ; al-Dasūqī : « وَأَمَّا لَوْ أَوْتَرَ أَقَلَّهُ فَلَا يَضُرُّ ».",
      "Point à comparer — l'ordre inversé. Al-Dasūqī : « يُعْتَبَرُ فِي كَلِمَاتِ الْأَذَانِ التَّرْتِيبُ فَإِنْ نَكَّسَ شَيْئًا مِنْهُ ابْتَدَأَهُ وَقَالَ الْمَازِرِيُّ فِي شَرْحِ التَّلْقِينِ إنَّهُ يُعِيدُ الْمُنَكَّسَ فَقَطْ ». Al-Ḥaṭṭāb rapporte les deux manières (al-Jawāhir, al-Fākihānī ; Ashhab, al-Māzirī) sans trancher.",
      "Point à comparer — l'intention. Adh-Dhakhīra (par al-Ḥaṭṭāb) tient pour plus apparent qu'il faut l'intention de se rapprocher de Dieu. Al-ʿAdawī (91, p. 227), d'après « عج » (sigle non défini dans la liste d'al-Dasūqī) : « وَلَا بُدَّ فِيهِ مِنْ نِيَّةٍ أَيْ نِيَّةِ الْفِعْلِ وَلَا يُشْتَرَطُ فِيهِ نِيَّةُ التَّقَرُّبِ ». Al-Dardīr n'en parle pas ici."
    ],
    exemple: "Un muezzin débutant dit chaque formule une seule fois, comme dans la iqāma : son adhān ne compte pas, il le recommence en disant chaque formule deux fois et la dernière une fois. Un autre oublie de dire une seconde fois « hayya ʿalâ s-salâ » et ne s'en aperçoit qu'à la fin : il n'a rien à refaire.",
    erreurs_frequentes: [
      "Dire aussi deux fois la dernière formule « lâ ilâha illâ Llâh ».",
      "Croire qu'un adhān dit en formules simples compte quand même.",
      "Lire « mathnâ » (deux par deux) et dire chaque formule quatre fois."
    ],
    termes: [
      { ar: "مُثَنًّى", translit: "mouthannan", def: "Dit deux fois : chaque formule de l'adhān est répétée une fois." },
      { ar: "جُمْلَة", translit: "joumla", def: "Formule : chacune des phrases de l'adhān ou de la iqāma (pluriel جُمَل)." },
      { ar: "إِيتَار", translit: "îtâr", def: "Fait de dire une formule une seule fois (verbe أَوْتَرَ) ; contraire de « dire deux fois »." },
      { ar: "تَنْكِيس", translit: "tankîs", def: "Inversion de l'ordre." }
    ],
    quiz: [
      { q: "Quelle formule de l'adhān est dite une seule fois ?", choix: ["« Allâhou akbar » du début", "« Hayya ʿalâ s-salâ »", "La dernière, « lâ ilâha illâ Llâh »", "« Achhadou anna Mouhammadan rasoûlou Llâh »"], bonne: 2, explication: "Ibn ʿArafa : « مُثَنَّى الْجُمَلِ إلَّا الْجُمْلَةَ الْأَخِيرَةَ »." },
      { q: "Mise en situation : un muezzin dit toutes les formules de l'adhān une seule fois. Selon le passage :", choix: ["Son adhān ne compte pas", "Son adhān compte, mais c'est déconseillé", "Il compte comme une iqāma", "Il compte s'il a dit le takbīr deux fois"], bonne: 0, explication: "« لَوْ أَوْتَرَ الْأَذَانَ لَمْ يُجْزِهِ »." },
      { q: "Selon al-Dasūqī, s'il ne dit une fois que la moindre partie des formules :", choix: ["Il recommence tout", "Il reprend depuis le début des attestations", "La prière qui suit est nulle", "Cela ne nuit pas"], bonne: 3, explication: "« وَأَمَّا لَوْ أَوْتَرَ أَقَلَّهُ فَلَا يَضُرُّ »." },
      { q: "Comment al-Ḥaṭṭāb lit-il le mot du matn ?", choix: ["Mathnâ, « deux par deux »", "Mouthannan, « dit deux fois »", "Mouthnin, « qui fait l'éloge »", "Mouthallath, « dit trois fois »"], bonne: 1, explication: "« بِضَمِّ الْمِيمِ وَفَتْحِ الثَّاءِ الْمُثَلَّثَةِ وَالنُّونِ الْمُشَدَّدَةِ مِنْ التَّثْنِيَةِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "424-425" },
    alertes: [
      "Corrigé (n° 836) : le « ص » de Mawāhib (569/423) a « مُثَنَّى », sans tanwīn ; al-Dardīr (21604/191 : « (مُثَنًّى) بِضَمٍّ فَفَتْحٍ ») et al-Kharashī (91, p. 228 : « وَهُوَ مُثَنًّى ») ont le tanwīn ; matn vocalisé d'après eux. Les citations d'al-Ḥaṭṭāb gardent « مُثَنَّى » tel qu'imprimé.",
      "« قَالَ الشَّارِحُ » : al-Ḥaṭṭāb ne nomme pas ce commentateur ; rapporté comme « le commentateur ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 192–193 (Shamela 21604, pages 191–192) ; témoin : al-Kharashī et al-ʿAdawī (91, p. 227–228)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-06",
    kitab: "sal", bab: "01", fasl: "02", ordre: 6,
    titre: "… même « la prière vaut mieux que le sommeil »",
    titre_ar: "وَلَوْ الصَّلَاةُ خَيْرٌ مِنْ النَّوْمِ",
    objectif: "Savoir que la formule « as-salâtou khayroun mina n-nawm » de l'adhān du ṣubḥ se dit deux fois, et qu'elle se dit même pour celui qui fait l'adhān seul.",
    matn: "وَلَوْ الصَّلَاةُ خَيْرٌ مِنْ النَّوْمِ",
    regle_pratique: "Dans l'adhān du ṣubḥ, la formule « as-salâtou khayroun mina n-nawm » (« la prière vaut mieux que le sommeil ») se dit deux fois, comme les autres, et le muezzin la dit même s'il fait l'adhān seul, loin des gens.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "Selon aṭ-Ṭirāz, la laisser n'annule pas l'adhān (« لَا يَبْطُلُ الْأَذَانُ بِتَرْكِ ذَلِكَ »), mais on ne doit pas la laisser."
    },
    explication: "« وَلَوْ » signale ici aussi un avis contraire : « يَعْنِي أَنَّهُ يُثَنِّيهَا، وَهَذَا مَذْهَبُ الْمُدَوَّنَةِ وَهُوَ الْمَشْهُورُ وَمُقَابِلُهُ لِابْنِ وَهْبٍ يُفْرِدُهَا ». Al-Dardīr précise qu'elle est propre au ṣubḥ : « الْكَائِنَةَ فِي الصُّبْحِ خَاصَّةً » ; al-Dasūqī : « أَيْ قَبْلَ التَّكْبِيرِ الْأَخِيرِ ».\n\nAt-Tawḍīḥ dit que l'avis mashhūr vaut aussi pour celui qui fait l'adhān pour lui-même. Il vise la parole de Mālik sur celui qui vit à l'écart dans son domaine et la laisse : « فِيمَنْ كَانَ فِي ضَيْعَةٍ مُتَحَيِّزًا عَنْ النَّاسِ فَتَرَكَ ذَلِكَ أَرْجُو أَنْ يَكُونَ فِي سَعَةٍ ». Al-Lakhmī en fait un avis et le préfère : « وَهَذَا الْقَوْلُ أَحْسَنُ », car la formule sert à réveiller celui qui dort, « وَأَمَّا مَنْ كَانَ وَحْدَهُ أَوْ مَعَهُ مَنْ لَيْسَ بِنَائِمٍ فَلَا مَعْنًى لِذَلِكَ ». Ṣāḥib aṭ-Ṭirāz le réfute : « هَذَا فَاسِدٌ، فَإِنَّ الْأَذَانَ يُتْبَعُ عَلَى مَا شُرِعَ » ; celui qui est seul dit bien « hayya ʿalâ s-salâ ». La parole de Mālik veut seulement dire que l'adhān reste valable : « وَمُجْمَلُ مَا فِي الْمُخْتَصَرِ عَلَى أَنَّهُ لَا يَبْطُلُ الْأَذَانُ بِتَرْكِ ذَلِكَ لَا أَنَّهُ يَنْبَغِي لَهُ تَرْكُهُ ».\n\nOrigine de la formule : al-Muwaṭṭaʾ rapporte que le muezzin la dit à ʿUmar endormi, qui lui dit de la mettre dans l'appel du ṣubḥ ; d'autres rapportent qu'elle vient du Prophète ﷺ. At-Tawḍīḥ retient le second : « صَادِرٌ عَنْهُ - عَلَيْهِ الصَّلَاةُ وَالسَّلَامُ - ذَكَرَهُ صَاحِبُ الِاسْتِذْكَارِ وَغَيْرُهُ », et la parole de ʿUmar est un reproche fait au muezzin : « إنْكَارٌ عَلَى الْمُؤَذِّنِ أَنْ يَجْعَلَ شَيْئًا مِنْ أَلْفَاظِ الْأَذَانِ فِي غَيْرِ مَحِلِّهِ ».",
    aqwal: [
      { auteur: "La Mudawwana", avis: "La formule se dit deux fois.", statut: "mashhur" },
      { auteur: "Ibn Wahb", avis: "Elle se dit une fois.", statut: "qawl" },
      { auteur: "Mālik, Mukhtaṣar d'Ibn Shaʿbān ; compris comme un avis par al-Lakhmī", avis: "Celui qui fait l'adhān seul, à l'écart, peut la laisser ; al-Lakhmī : « وَهَذَا الْقَوْلُ أَحْسَنُ ».", statut: "qawl" },
      { auteur: "Ṣāḥib aṭ-Ṭirāz (cité par al-Ḥaṭṭāb)", avis: "L'adhān suit la forme prescrite ; la parole de Mālik dit seulement que l'adhān ne devient pas nul si on la laisse.", statut: "non_precise" }
    ],
    muatamad: "Confirmé par al-Dardīr et al-Dasūqī : la formule est dite deux fois (« خِلَافًا لِمَنْ قَالَ بِإِفْرَادِهَا », al-Dasūqī : « أَيْ وَهُوَ ابْنُ وَهْبٍ »), au ṣubḥ seulement, « وَيَقُولُهَا الْمُؤَذِّنُ سَوَاءً أَذَّنَ لِجَمَاعَةٍ أَوْ أَذَّنَ وَحْدَهُ ».",
    tarjih_hattab: "Al-Ḥaṭṭāb approuve la réponse d'aṭ-Ṭirāz à al-Lakhmī : « وَهُوَ ظَاهِرٌ ».",
    tanbihat: [
      "Al-Ḥaṭṭāb note que les récits divergent sur le moment où la formule fut prescrite (ʿUmar, ou le Prophète ﷺ dans le hadith d'Abū Maḥdhūra), et qu'at-Tawḍīḥ ne garde que le second."
    ],
    divergences: [
      "Concordance — celui qui fait l'adhān seul. Aṭ-Ṭirāz (par al-Ḥaṭṭāb) : « هَذَا فَاسِدٌ، فَإِنَّ الْأَذَانَ يُتْبَعُ عَلَى مَا شُرِعَ ». Al-Dasūqī : « خِلَافًا لِمَنْ قَالَ بِتَرْكِهَا رَأْسًا لِمُنْفَرِدٍ » … « وَرَدَّهُ سَنَدٌ بِأَنَّ الْأَذَانَ أَمْرٌ يُتْبَعُ ».",
      "Concordance — l'origine. At-Tawḍīḥ (par al-Ḥaṭṭāb) : la formule vient du Prophète ﷺ ; la parole de ʿUmar est un reproche. Al-Dasūqī dit de même : « وَهَذَا لَا يُنَافِي أَنَّ الْمُشَرِّعَ لِاسْتِعْمَالِهَا فِي أَذَانِ الصُّبْحِ » … le Prophète ﷺ.",
      "Complément — la place de la formule. Al-Dasūqī : avant le dernier takbīr ; al-Ḥaṭṭāb ne le précise pas."
    ],
    exemple: "Un berger fait l'adhān du ṣubḥ seul, dans la montagne, loin de tout village : il dit quand même deux fois « as-salâtou khayroun mina n-nawm », car l'adhān se fait tel qu'il a été prescrit.",
    erreurs_frequentes: [
      "Dire la formule une seule fois.",
      "La dire dans l'adhān d'une autre prière que le ṣubḥ.",
      "La laisser parce qu'on fait l'adhān seul, sans personne pour l'entendre."
    ],
    termes: [
      { ar: "مُؤَذِّن", translit: "mou'adhdhin", def: "Muezzin : celui qui fait l'appel à la prière." }
    ],
    quiz: [
      { q: "Selon la Mudawwana (avis mashhūr), la formule « as-salâtou khayroun mina n-nawm » se dit :", choix: ["Une fois", "Trois fois", "Seulement si des gens dorment", "Deux fois"], bonne: 3, explication: "« وَهَذَا مَذْهَبُ الْمُدَوَّنَةِ وَهُوَ الْمَشْهُورُ » ; Ibn Wahb : une fois." },
      { q: "Dans quel adhān dit-on cette formule ?", choix: ["Dans tous les adhāns", "Seulement dans celui du ṣubḥ", "Dans ceux du ṣubḥ et du ʿishāʾ", "Seulement le vendredi"], bonne: 1, explication: "Al-Dardīr : « الْكَائِنَةَ فِي الصُّبْحِ خَاصَّةً »." },
      { q: "Mise en situation : un homme fait l'adhān du ṣubḥ seul, à la campagne, sans personne autour. Selon al-Dardīr et al-Dasūqī :", choix: ["Il ne dit pas la formule : elle sert à réveiller les dormeurs", "Il la dit une seule fois", "Il la dit deux fois, comme dans l'adhān du groupe", "Il ne fait pas l'adhān du tout"], bonne: 2, explication: "« وَيَقُولُهَا الْمُؤَذِّنُ سَوَاءً أَذَّنَ لِجَمَاعَةٍ أَوْ أَذَّنَ وَحْدَهُ »." },
      { q: "Selon aṭ-Ṭirāz, que veut dire la parole de Mālik sur celui qui la laisse à l'écart des gens ?", choix: ["Que son adhān reste valable, non qu'il doive la laisser", "Qu'il doit la laisser", "Que son adhān est nul", "Qu'il doit recommencer l'adhān"], bonne: 0, explication: "« عَلَى أَنَّهُ لَا يَبْطُلُ الْأَذَانُ بِتَرْكِ ذَلِكَ لَا أَنَّهُ يَنْبَغِي لَهُ تَرْكُهُ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "425" },
    alertes: [
      "Al-Ḥaṭṭāb (569/424) met « وَقِيلَ: أَمَرَ بِهَا رَسُولُ اللَّهِ … » à l'intérieur des guillemets du récit d'al-Muwaṭṭaʾ ; c'est la ponctuation de l'édition ; le sens (deux récits) est clair.",
      "Al-Dasūqī ajoute ici une remarque sur la prière sur le Prophète ﷺ dite après l'adhān ; elle sort du segment et n'est pas reprise.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 192–193 (Shamela 21604, pages 191–192) ; témoin : al-Kharashī (91, p. 228)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-07",
    kitab: "sal", bab: "01", fasl: "02", ordre: 7,
    titre: "La reprise (tarjīʿ) des deux attestations",
    titre_ar: "مُرَجَّعُ الشَّهَادَتَيْنِ",
    objectif: "Savoir ce qu'est le tarjīʿ, qu'il est demandé même quand il y a plusieurs muezzins, et ce que fait celui qui l'a oublié.",
    matn: "مُرَجَّعُ الشَّهَادَتَيْنِ",
    regle_pratique: "Dans l'adhān, le muezzin dit d'abord les deux attestations (deux fois chacune), puis les reprend (tarjīʿ) une seconde fois ; c'est une sunna de l'adhān, demandée à chaque muezzin, et l'adhān reste valable si on l'a oubliée.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "S'il s'en souvient tout de suite, il fait le tarjīʿ et ce qui suit ; si le temps a passé, son adhān est valable et il ne refait rien (al-Ḥaṭṭāb). Al-Dasūqī : « وَلَا يَبْطُلُ الْأَذَانُ بِتَرْكِ التَّرْجِيعِ »."
    },
    explication: "Le تَرْجِيع (tarjîʿ) fait partie de la manière de l'adhān : « يَعْنِي أَنَّ مِنْ صِفَةِ الْأَذَانِ أَنْ يَكُونَ مُرَجَّعَ الشَّهَادَتَيْنِ ». Al-Ḥaṭṭāb explique que, chez les malikites, le mot désigne le retour aux attestations : « أَنَّ التَّرْجِيعَ اسْمٌ لِلْعَوْدِ إلَى الشَّهَادَتَيْنِ ». Al-Dasūqī compte : « أَنَّهُ يَذْكُرُ أَوَّلًا أَرْبَعَ شَهَادَاتٍ ثُمَّ يُعِيدُهَا بِأَرْفَعِ مِنْ صَوْتِهِ بِهَا أَوَّلًا فَالْجُمْلَةُ ثَمَانِ شَهَادَاتٍ ».\n\nAdh-Dhakhīra rapporte qu'Abū Ḥanīfa s'y oppose (« وَخَالَفَ فِي ذَلِكَ أَبُو حَنِيفَةَ »), disant que la cause a disparu (Abū Maḥdhūra avait baissé la voix par gêne), et répond : « وَجَوَابُهُ أَنَّ الْحُكْمَ قَدْ يَنْتَفِي سَبَبُهُ وَيَبْقَى كَالرَّمَلِ فِي الْحَجِّ ». Ibn ʿArafa et Ibn Rushd : « مَذْهَبُ مَالِكٍ التَّرْجِيعُ ». Al-Kharashī : « وَإِنَّمَا طُلِبَ التَّرْجِيعُ لِعَمَلِ أَهْلِ الْمَدِينَةِ ».\n\nPlusieurs muezzins : « وَظَاهِرُ كَلَامِ الْمُصَنِّفِ أَنَّهُ مَطْلُوبٌ وَلَوْ تَعَدَّدَ الْمُؤَذِّنُونَ وَهَذَا هُوَ الْمَعْرُوفُ ». Al-Lakhmī rapporte de Mālik « أَنَّهُمْ إذَا كَثُرُوا يُرَجِّعُ الْأَوَّلُ خَاصَّةً » ; Ṣāḥib aṭ-Ṭirāz répond : « وَهَذَا غَلَطٌ؛ لِأَنَّهُ قَدْ نَصَّ عَلَى أَنَّ ذَلِكَ مِمَّا اُبْتُدِعَ » : Mālik décrivait ce qu'il voyait, sans l'approuver.\n\nCelui qui l'oublie : « إنْ ذَكَرَ ذَلِكَ بِالْقُرْبِ أَعَادَهُ وَمَا بَعْدَهُ، وَإِنْ طَالَ صَحَّ أَذَانُهُ وَلَمْ يُعِدْ شَيْئًا ».",
    aqwal: [
      { auteur: "Ibn ʿArafa et Ibn Rushd (cités par al-Ḥaṭṭāb)", avis: "Le tarjīʿ est la doctrine de Mālik.", statut: "non_precise" },
      { auteur: "Avis répandu, selon al-Ḥaṭṭāb (« وَهَذَا هُوَ الْمَعْرُوفُ »)", avis: "Chaque muezzin fait le tarjīʿ, même s'ils sont plusieurs.", statut: "non_precise" },
      { auteur: "Al-Lakhmī, d'après une parole de Mālik (samāʿ d'Ashhab)", avis: "Quand les muezzins sont nombreux, seul le premier fait le tarjīʿ.", statut: "qawl" },
      { auteur: "ʿIyāḍ (al-Ikmāl, cité par al-Ḥaṭṭāb)", avis: "Aḥmad laisse le choix, et un avis semblable est rapporté de Mālik.", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr et al-Dasūqī : « (مُرَجَّعٌ) بِفَتْحِ الْجِيمِ الْمُشَدَّدَةِ خَبَرٌ ثَانٍ » ; al-Dasūqī : « يَعْنِي أَنَّهُ يُسَنُّ لِلْمُؤَذِّنِ أَنْ يُرَجِّعَ الشَّهَادَتَيْنِ » … « وَلَا يَبْطُلُ الْأَذَانُ بِتَرْكِ التَّرْجِيعِ ».",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui oublie le tarjīʿ suit la règle de l'oubli dans l'adhān (sal-01-02-05) : tout de suite, il le refait avec ce qui suit ; après un long moment, rien."
    ],
    divergences: [
      "Concordance — le statut. Al-Ḥaṭṭāb : « أَنَّ مِنْ صِفَةِ الْأَذَانِ أَنْ يَكُونَ مُرَجَّعَ الشَّهَادَتَيْنِ ». Al-Dasūqī : « يُسَنُّ لِلْمُؤَذِّنِ أَنْ يُرَجِّعَ الشَّهَادَتَيْنِ ».",
      "Concordance — l'oubli. Al-Ḥaṭṭāb : « وَإِنْ طَالَ صَحَّ أَذَانُهُ ». Al-Dasūqī : « وَلَا يَبْطُلُ الْأَذَانُ بِتَرْكِ التَّرْجِيعِ ».",
      "Complément — le compte. Al-Dasūqī : quatre attestations, puis leur reprise, « فَالْجُمْلَةُ ثَمَانِ شَهَادَاتٍ » ; al-Ḥaṭṭāb ne compte pas."
    ],
    exemple: "Dans une mosquée où trois muezzins font l'adhān l'un après l'autre, chacun fait le tarjīʿ : il dit les deux attestations deux fois, puis les reprend. Si l'un l'oublie et ne s'en souvient qu'à la fin de son adhān, après un long moment, son adhān reste valable.",
    erreurs_frequentes: [
      "Croire que seul le premier muezzin fait le tarjīʿ.",
      "Croire que l'adhān est nul si l'on a oublié le tarjīʿ.",
      "Croire que le tarjīʿ est la seule première fois qu'on dit les attestations."
    ],
    termes: [
      { ar: "تَرْجِيع", translit: "tarjîʿ", def: "Reprise : redire les deux attestations de l'adhān, d'une voix plus haute, après les avoir dites une première fois." },
      { ar: "الشَّهَادَتَان", translit: "ach-chahâdatân", def: "Les deux attestations : qu'il n'y a de divinité que Dieu et que Muḥammad est Son Messager." }
    ],
    quiz: [
      { q: "Qu'est-ce que le tarjīʿ chez les malikites ?", choix: ["Dire le takbīr quatre fois", "Reprendre les deux attestations après les avoir dites", "Dire la dernière formule deux fois", "Répéter l'adhān en l'entendant"], bonne: 1, explication: "« أَنَّ التَّرْجِيعَ اسْمٌ لِلْعَوْدِ إلَى الشَّهَادَتَيْنِ »." },
      { q: "Combien d'attestations dit le muezzin en tout, selon al-Dasūqī ?", choix: ["Deux", "Quatre", "Six", "Huit"], bonne: 3, explication: "« فَالْجُمْلَةُ ثَمَانِ شَهَادَاتٍ »." },
      { q: "Quand plusieurs muezzins font l'adhān, selon l'avis répandu :", choix: ["Chacun fait le tarjīʿ", "Seul le premier le fait", "Seul le dernier le fait", "Personne ne le fait"], bonne: 0, explication: "« أَنَّهُ مَطْلُوبٌ وَلَوْ تَعَدَّدَ الْمُؤَذِّنُونَ وَهَذَا هُوَ الْمَعْرُوفُ »." },
      { q: "Mise en situation : un muezzin oublie le tarjīʿ et ne s'en souvient qu'après la fin de l'adhān, longtemps après. Selon al-Ḥaṭṭāb :", choix: ["Il refait tout l'adhān", "Il refait le tarjīʿ seul", "Son adhān est valable, il ne refait rien", "La prière du groupe est nulle"], bonne: 2, explication: "« وَإِنْ طَالَ صَحَّ أَذَانُهُ وَلَمْ يُعِدْ شَيْئًا »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "425-426" },
    alertes: [
      "Précisé (n° 837) : Mawāhib a « مُرَجَّعُ » (annexé) ; al-Dardīr « مُرَجَّعٌ … بِفَتْحِ الْجِيمِ » (tanwīn, puis « الشَّهَادَتَيْنِ ») ; al-Kharashī (91, p. 228) « مُرَجِّعُ » (kasra) ; matn gardé selon Mawāhib, la fatḥa étant expressément donnée par al-Dardīr.",
      "La remarque d'al-Ḥaṭṭāb « وَهُوَ ظَاهِرٌ » à la fin du tanbīh peut viser le dernier avis shāfiʿite (le nom de l'ensemble) ; sens incertain ; non utilisé comme règle.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 193 (Shamela 21604, page 192) ; témoin : al-Kharashī (91, p. 228)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-08",
    kitab: "sal", bab: "01", fasl: "02", ordre: 8,
    titre: "… d'une voix plus haute que la première fois",
    titre_ar: "بِأَرْفَعَ مِنْ صَوْتِهِ أَوَّلًا",
    objectif: "Savoir comment le muezzin règle sa voix : takbīr fort, premières attestations un peu plus bas mais audibles, reprise aussi forte que le takbīr.",
    matn: "بِأَرْفَعَ مِنْ صَوْتِهِ أَوَّلًا",
    regle_pratique: "Le muezzin dit le takbīr du début à voix haute, puis les deux attestations un peu plus bas mais assez fort pour être entendu, puis les reprend aussi haut que le takbīr ; il ne les dit jamais si bas qu'on ne l'entende pas.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "Si les premières attestations ne sont pas entendues, il n'a pas fait la sunna du tarjīʿ : ce qu'il dit ensuite complète l'adhān, mais la sunna du tarjīʿ est manquée (al-Dasūqī)."
    },
    explication: "Al-Ḥaṭṭāb donne deux lectures. Première : « يُحْتَمَلُ أَنْ يُرِيدَ بِأَرْفَعَ مِنْ صَوْتِهِ فِي التَّرْجِيعِ فَقَطْ فَيَكُونُ التَّكْبِيرُ فِي أَوَّلِ الْأَذَانِ مَرْفُوعًا » : la reprise est plus haute que les premières attestations, et le takbīr du début est fort. Seconde : la reprise est plus haute que le début de l'adhān, « فَيَكُونُ التَّكْبِيرُ فِي أَوَّلِ الْأَذَانِ بِغَيْرِ رَفْعٍ وَكِلَا الْوَجْهَيْنِ رُوِيَ عَنْ مَالِكٍ ».\n\nLa première est la plus répandue : « وَالْأَوَّلُ هُوَ الْمَشْهُورُ كَمَا صَرَّحَ بِذَلِكَ الْقَاضِي عِيَاضٌ وَابْنُ الْحَاجِبِ وَالْأَبِيُّ » ; Ibn Bashīr : « وَقَالَ ابْنُ بَشِيرٍ: أَنَّهُ الصَّحِيحُ ». At-Tawḍīḥ, lui, dit : « إنَّ الثَّانِيَ هُوَ ظَاهِرُ الْمُدَوَّنَةِ وَالرِّسَالَةِ وَالْجَلَّابِ وَالتَّلْقِينِ » ; mais « وَلَمْ يَرْتَضِ صَاحِبُ الطِّرَازِ أَنَّ ذَلِكَ ظَاهِرُ الْمُدَوَّنَةِ وَاقْتَصَرَ فِي الشَّامِلِ عَلَى الْأَوَّلِ ».\n\nDans les deux cas, la première fois doit s'entendre. Aṭ-Ṭirāz : la Mudawwana suppose « أَنَّهُ كَانَ لَهُ أَوَّلَ مَرَّةٍ صَوْتٌ يُسْمَعُ، وَأَنَّهُ لَا يُخْفِيهِمَا ». ʿIyāḍ (at-Tanbīhāt) : « وَالْكُلُّ مُتَّفِقُونَ عَلَى أَنَّهُ لَيْسَ بِخَفْضٍ لَا يَقَعُ بِهِ إعْلَامٌ وَإِنَّمَا هُوَ رَفْعٌ دُونَ رَفْعٍ ». Al-Māzirī : « رُبَّمَا غَلِطَ بَعْضُ الْعَوَامّ مِنْ الْمُؤَذِّنِينَ فَيُخْفِي صَوْتَهُ حَتَّى لَا يُسْمَعَ وَهَذَا غَلَطٌ ».\n\nAl-Dardīr suit la première lecture : la reprise vient « عَقِبَ التَّكْبِيرِ الْمُرْتَفِعِ لِخَفْضِهِ صَوْتَهُ بِهِمَا دُونَ التَّكْبِيرِ لَكِنْ بِشَرْطِ الْإِسْمَاعِ وَإِلَّا لَمْ يَكُنْ آتِيًا بِالسُّنَّةِ وَيَكُونُ صَوْتُهُ فِي التَّرْجِيعِ مُسَاوِيًا لِصَوْتِهِ فِي التَّكْبِيرِ ».",
    aqwal: [
      { auteur: "ʿIyāḍ, Ibn al-Ḥājib, al-Ubbī (cités par al-Ḥaṭṭāb) ; riwāya de Mālik", avis: "Takbīr du début fort ; premières attestations plus basses ; reprise plus haute qu'elles.", statut: "mashhur" },
      { auteur: "Ibn Bashīr (cité par al-Ḥaṭṭāb)", avis: "La même lecture est la juste (« الصَّحِيحُ »).", statut: "non_precise" },
      { auteur: "Riwāya de Mālik ; at-Tawḍīḥ y voit la lettre de la Mudawwana, de la Risāla, d'al-Jallāb et d'at-Talqīn", avis: "La reprise est plus haute que tout le début de l'adhān, takbīr compris, qui n'est pas dit fort.", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr (première lecture, à condition d'être entendu) : « عَقِبَ التَّكْبِيرِ الْمُرْتَفِعِ لِخَفْضِهِ صَوْتَهُ بِهِمَا دُونَ التَّكْبِيرِ لَكِنْ بِشَرْطِ الْإِسْمَاعِ ». Al-Kharashī (91, p. 228) : « وَيَكُونُ صَوْتُهُ فِي التَّرْجِيعِ مُسَاوِيًا لِصَوْتِهِ فِي التَّكْبِيرِ هَذَا هُوَ الْمُعْتَمَدُ ».",
    tarjih_hattab: null,
    tanbihat: [
      "On s'accorde à dire fort le takbīr de la fin de l'adhān : « اُتُّفِقَ عَلَى رَفْعِ الصَّوْتِ بِالتَّكْبِيرِ فِي آخِرِ الْأَذَانِ » (at-Tawḍīḥ).",
      "Aṭ-Ṭirāz : l'adhān est une annonce ; la première fois doit donc se faire d'une voix par laquelle l'annonce a lieu."
    ],
    divergences: [
      "Concordance — la lecture retenue. Al-Ḥaṭṭāb : « وَالْأَوَّلُ هُوَ الْمَشْهُورُ ». Al-Dardīr : « عَقِبَ التَّكْبِيرِ الْمُرْتَفِعِ » … « وَيَكُونُ صَوْتُهُ فِي التَّرْجِيعِ مُسَاوِيًا لِصَوْتِهِ فِي التَّكْبِيرِ ».",
      "Concordance — être entendu. Al-Ḥaṭṭāb (ʿIyāḍ, al-Māzirī) : la première fois ne doit pas être inaudible. Al-Dardīr : « لَكِنْ بِشَرْطِ الْإِسْمَاعِ وَإِلَّا لَمْ يَكُنْ آتِيًا بِالسُّنَّةِ ».",
      "Complément — ce que vaut l'adhān sans la sunna. Al-Dasūqī : « بَلْ يَكُونُ مَا أَتَى بِهِ عَلَى أَنَّهُ تَرْجِيعٌ مُتَمِّمًا لِلْأَذَانِ وَفَاتَتْهُ سُنَّةُ التَّرْجِيعِ ». Il note aussi : « أَشَارَ بِهَذَا إلَى أَنَّ أَرْفَعَ مَأْخُوذٌ مِنْ الِارْتِفَاعِ وَهُوَ الْعُلُوُّ »."
    ],
    exemple: "Le muezzin commence par « Allâhou akbar » à pleine voix, dit les deux attestations un peu plus bas, mais de façon que les gens de la rue les entendent, puis les reprend aussi fort que le takbīr. Un débutant qui murmure les premières attestations au point qu'on ne les entend pas manque la sunna du tarjīʿ.",
    erreurs_frequentes: [
      "Dire les premières attestations si bas que personne ne les entend.",
      "Dire le takbīr du début à voix basse, alors que l'avis mashhūr le veut fort.",
      "Croire que « plus haut » veut dire « plus aigu » : il s'agit de la force de la voix."
    ],
    termes: [
      { ar: "تَكْبِير", translit: "takbîr", def: "Dire « Allâhou akbar » (Dieu est plus grand)." }
    ],
    quiz: [
      { q: "Selon l'avis mashhūr, comment le muezzin dit-il le takbīr du début ?", choix: ["À voix haute", "À voix basse", "En murmurant", "Une seule fois"], bonne: 0, explication: "« فَيَكُونُ التَّكْبِيرُ فِي أَوَّلِ الْأَذَانِ مَرْفُوعًا » ; « وَالْأَوَّلُ هُوَ الْمَشْهُورُ »." },
      { q: "Selon al-Dardīr, la voix de la reprise (tarjīʿ) est :", choix: ["Plus basse que le takbīr", "Plus basse que les premières attestations", "Égale à celle du takbīr", "Libre, sans règle"], bonne: 2, explication: "« وَيَكُونُ صَوْتُهُ فِي التَّرْجِيعِ مُسَاوِيًا لِصَوْتِهِ فِي التَّكْبِيرِ »." },
      { q: "Selon at-Tawḍīḥ, la seconde lecture (takbīr du début sans voix forte) est :", choix: ["Un avis isolé", "L'avis d'Ibn Bashīr", "L'avis mashhūr", "La lettre de la Mudawwana, de la Risāla, d'al-Jallāb et d'at-Talqīn"], bonne: 3, explication: "« إنَّ الثَّانِيَ هُوَ ظَاهِرُ الْمُدَوَّنَةِ وَالرِّسَالَةِ وَالْجَلَّابِ وَالتَّلْقِينِ » ; aṭ-Ṭirāz le conteste pour la Mudawwana." },
      { q: "Mise en situation : un muezzin dit les premières attestations si bas que personne ne les entend, puis les reprend fort. Selon al-Dasūqī :", choix: ["Son adhān est nul", "Il a manqué la sunna du tarjīʿ, mais ce qu'il a dit complète l'adhān", "Il a bien fait : c'est la manière recommandée", "Il doit recommencer depuis le début"], bonne: 1, explication: "« بَلْ يَكُونُ مَا أَتَى بِهِ عَلَى أَنَّهُ تَرْجِيعٌ مُتَمِّمًا لِلْأَذَانِ وَفَاتَتْهُ سُنَّةُ التَّرْجِيعِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "426" },
    alertes: [
      "Précisé (n° 838) : le lemme de ce segment (569/425) est imprimé « (بِأَرْفَعَ مِنْ صَوْتِهِ أَوَّلًا)ش » sans le « ص » qui précède les autres ; c'est bien un segment du matn (11355, p. 29 ; 21604/192 ; 91, p. 228) ; sans effet.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 193 (Shamela 21604, page 192) ; témoin : al-Kharashī (91, p. 228)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-91 */
  {
    id: "sal-01-02-09",
    kitab: "sal", bab: "01", fasl: "02", ordre: 9,
    titre: "Formules dites sans voyelle finale",
    titre_ar: "مَجْزُومٌ",
    objectif: "Savoir que le muezzin s'arrête sur la fin de chaque formule de l'adhān, sans voyelle finale, et connaître la divergence sur la force de cette règle.",
    matn: "مَجْزُومٌ",
    regle_pratique: "Le muezzin dit chaque formule de l'adhān en s'arrêtant sur sa dernière lettre, sans voyelle finale (« Allâhou akbar », non « akbarou ») ; la iqāma, elle, peut se dire avec les voyelles finales quand on enchaîne les mots.",
    qualification: {
      hukm: "sunna",
      nature: "autre",
      effet_si_omis: "Selon al-Ḥaṭṭāb (d'après al-Māzirī) et al-Dardīr, ce n'est pas une condition de l'adhān : il reste valable. Al-Dasūqī, d'après al-Bunānī, en fait une condition pour les formules autres que les deux premiers takbīrs (voir les divergences)."
    },
    explication: "Le mot جَزْم (jazm) veut dire ici « arrêt sans voyelle ». Al-Ḥaṭṭāb corrige d'abord l'impression que donne Khalīl : « يَقْتَضِي أَنَّ هَذَا مِنْ الْأَوْصَافِ الْوَاجِبَةِ فِي الْأَذَانِ، وَأَنَّهُ لَا يَصِحُّ بِدُونِهِ وَلَيْسَ كَذَلِكَ ». Ibn ʿArafa rapporte d'al-Māzirī : « اخْتَارَ شُيُوخُ صِقِلِّيَةَ جَزْمَ الْأَذَانِ، وَشُيُوخُ الْقَرَوِيِّينَ إعْرَابَهُ، وَالْجَمِيعُ جَائِزٌ ».\n\nLa manière : al-Jawāhir (par adh-Dhakhīra) : « وَيَجْزِمُ آخِرَ كُلِّ جُمْلَةٍ مِنْ الْأَذَانِ، وَلَا يَصِلُهَا بِمَا بَعْدَهَا، وَيَدْمُجُ الْإِقَامَةَ ». At-Tawḍīḥ : « الْإِقَامَةُ مُعْرَبَةٌ » ; Ibn Farḥūn précise : « الْإِقَامَةُ مُعْرَبَةٌ إذَا وَصَلَ كَلِمَةً بِكَلِمَةٍ فَإِنْ وَقَفَ وَقَفَ عَلَى السُّكُونِ وَأَمَّا الْأَذَانُ فَإِنَّهُ عَلَى الْوَقْفِ ». Al-Lakhmī : « الْأَذَانُ وَالتَّكْبِيرُ كُلُّهُ جَزْمٌ ». Un autre auteur reproche aux gens de dire le premier « akbarou » avec ḍamma : « وَالصَّوَابُ جَزْمُهَا؛ لِأَنَّ الْأَذَانَ سُمِعَ مَوْقُوفًا ».\n\nPour le premier « akbar », ʿIyāḍ (al-Mashāriq) admet aussi la fatḥa : « وَيَجُوزُ فِي الرَّاءِ مِنْ \" أَكْبَرُ \" الْأَوَّلِ السُّكُونُ وَالتَّحْرِيكُ بِالْفَتْحِ ». Al-Ḥaṭṭāb n'est pas de cet avis : « التَّحْرِيكُ بِالْفَتْحِ غَيْرُ ظَاهِرٍ؛ لِأَنَّهُ يَحْتَاجُ إلَى تَكَلُّفٍ ».",
    aqwal: [
      { auteur: "Les maîtres de Sicile (par al-Māzirī, via Ibn ʿArafa)", avis: "Ils choisissent de dire l'adhān sans voyelles finales.", statut: "non_precise" },
      { auteur: "Les maîtres de Kairouan (par al-Māzirī, via Ibn ʿArafa)", avis: "Ils choisissent de le dire avec les voyelles finales ; al-Māzirī : « وَالْجَمِيعُ جَائِزٌ ».", statut: "qawl" },
      { auteur: "Ibn Rāshid (par Ibn Farḥūn, via al-Ḥaṭṭāb)", avis: "La divergence ne porte que sur les deux premiers takbīrs ; personne n'a dit le reste autrement qu'à l'arrêt.", statut: "non_precise" },
      { auteur: "ʿIyāḍ (al-Mashāriq) ; Ibn al-Anbārī", avis: "Le premier « akbar » se dit sans voyelle ou avec fatḥa ; le second sans voyelle (Ibn al-Anbārī admet aussi la ḍamma pour lui).", statut: "qawl" }
    ],
    muatamad: "Non tranché. Al-Dardīr suit al-Ḥaṭṭāb : « (مَجْزُومٌ) نَدْبًا أَيْ مَوْقُوفُ الْجُمَلِ سَاكِنُهَا لِأَجْلِ امْتِدَادِ الصَّوْتِ ». Al-Dasūqī, d'après al-Bunānī et Ibn Rāshid, tient l'arrêt des formules autres que les deux premiers takbīrs pour une condition : « فَجَزْمُ مَا عَدَا التَّكْبِيرَتَيْنِ الْأُولَيَيْنِ مِنْ صِفَاتِهِ الْوَاجِبَةِ أَيْ الَّتِي تَتَوَقَّفُ عَلَيْهَا صِحَّتُهُ ».",
    tarjih_hattab: "Contre ʿIyāḍ, al-Ḥaṭṭāb juge la fatḥa du premier « akbar » peu fondée : « التَّحْرِيكُ بِالْفَتْحِ غَيْرُ ظَاهِرٍ؛ لِأَنَّهُ يَحْتَاجُ إلَى تَكَلُّفٍ ».",
    tanbihat: [
      "Tanbīh d'al-Ḥaṭṭāb : ce qui précède laisse croire que la divergence porte sur toutes les formules ; mais Ibn Farḥūn rapporte d'Ibn Rāshid « أَنَّ الْخِلَافَ إنَّمَا هُوَ فِي التَّكْبِيرَتَيْنِ الْأُولَيَيْنِ ».",
      "Celui qui dit les voyelles devrait, selon l'auteur cité, les dire partout : « وَمَنْ أَعْرَبَ \" اللَّهُ أَكْبَرُ \" لَزِمَهُ أَنْ يُعْرِبَ \" الصَّلَاةَ \" \" وَالْفَلَاحَ \" بِالْخَفْضِ »."
    ],
    divergences: [
      "Divergence — la force de l'arrêt. Al-Ḥaṭṭāb : « وَلَيْسَ كَذَلِكَ » (pas une condition) ; al-Dardīr : « نَدْبًا ». Al-Dasūqī : « وَمَا فِي عبق تَبَعًا لح مِنْ أَنَّ جَزْمَهُ لَيْسَ مِنْ الصِّفَاتِ الْوَاجِبَةِ مُعْتَمِدًا » … « عَلَى مَا قَالَ الْمَازِرِيُّ فَقَدْ رَدَّهُ بْن بِالنَّقْلِ عَنْ أَبِي الْحَسَنِ وَعِيَاضٍ وَابْنِ يُونُسَ وَابْنِ رَاشِدٍ وَالْفَاكِهَانِيِّ وَغَيْرِهِمْ » : pour al-Bunānī (« بن »), l'arrêt est une condition, sauf pour les deux premiers takbīrs. « عبق » : ʿAbd al-Bāqī az-Zurqānī ; « ح » : al-Ḥaṭṭāb.",
      "Concordance — la iqāma. At-Tawḍīḥ (par al-Ḥaṭṭāb) : « الْإِقَامَةُ مُعْرَبَةٌ ». Al-Dasūqī en donne la raison : « وَأُعْرِبَتْ الْإِقَامَةُ لِأَنَّهَا لَا تَحْتَاجُ لِرَفْعِ الصَّوْتِ ».",
      "Complément — les fautes de prononciation. Al-Dasūqī : « وَاعْلَمْ أَنَّ السَّلَامَةَ مِنْ اللَّحْنِ فِي الْأَذَانِ مُسْتَحَبَّةٌ كَمَا فِي خش وَحِينَئِذٍ فَاللَّحْنُ فِيهِ مَكْرُوهٌ » (d'après son maître al-ʿAdawī) ; « خش » : al-Kharashī. Al-Ḥaṭṭāb n'en parle pas ici."
    ],
    exemple: "Le muezzin dit « Allâhou akbar, Allâhou akbar » en s'arrêtant net sur le « r », puis « achhadou an lâ ilâha illa Llâh » en s'arrêtant sur le « h », et ainsi de suite. Pour la iqāma, dite plus vite, il peut enchaîner les formules avec leurs voyelles.",
    erreurs_frequentes: [
      "Dire « Allâhou akbarou » avec la voyelle finale à chaque takbīr de l'adhān.",
      "Croire que les voyelles finales sont interdites dans la iqāma."
    ],
    termes: [
      { ar: "جَزْم", translit: "jazm", def: "Ici : arrêt sur la dernière lettre d'une formule, sans voyelle finale." },
      { ar: "إِعْرَاب", translit: "iʿrâb", def: "Prononciation des voyelles finales qui marquent la fonction des mots ; « مُعْرَبَة » : dite avec ces voyelles." }
    ],
    quiz: [
      { q: "Selon al-Ḥaṭṭāb, dire l'adhān sans voyelles finales est-il une condition de sa validité ?", choix: ["Oui, pour toutes les formules", "Oui, seulement au ṣubḥ", "Non, ce n'en est pas une", "Oui, seulement pour le takbīr"], bonne: 2, explication: "« يَقْتَضِي أَنَّ هَذَا مِنْ الْأَوْصَافِ الْوَاجِبَةِ … وَلَيْسَ كَذَلِكَ »." },
      { q: "Et la iqāma ?", choix: ["Elle peut se dire avec les voyelles finales quand on enchaîne", "Elle doit toujours se dire sans voyelles", "Elle se dit en chantant", "Elle n'a pas de règle"], bonne: 0, explication: "Ibn Farḥūn : « الْإِقَامَةُ مُعْرَبَةٌ إذَا وَصَلَ كَلِمَةً بِكَلِمَةٍ »." },
      { q: "Mise en situation : un muezzin dit « Allâhou akbarou » avec ḍamma au premier takbīr. Selon l'auteur cité par al-Ḥaṭṭāb :", choix: ["C'est la bonne manière", "C'est obligatoire", "C'est permis seulement le vendredi", "Ce n'est pas juste : l'adhān a été transmis à l'arrêt"], bonne: 3, explication: "« وَالصَّوَابُ جَزْمُهَا؛ لِأَنَّ الْأَذَانَ سُمِعَ مَوْقُوفًا »." },
      { q: "Pour al-Dasūqī (d'après al-Bunānī), l'arrêt est une condition de l'adhān :", choix: ["Pour aucune formule", "Pour toutes les formules sauf les deux premiers takbīrs", "Pour les deux premiers takbīrs seulement", "Seulement dans la iqāma"], bonne: 1, explication: "« فَجَزْمُ مَا عَدَا التَّكْبِيرَتَيْنِ الْأُولَيَيْنِ مِنْ صِفَاتِهِ الْوَاجِبَةِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "426-427" },
    alertes: [
      "Muʿtamad non tranché : al-Dardīr (recommandé) et al-Dasūqī (condition, sauf les deux premiers takbīrs) ne disent pas la même chose ; la règle pratique donne la manière, sur laquelle tous s'accordent.",
      "« وَقَالَ غَيْرُهُ » (569/425) : l'auteur de la phrase sur la ḍamma n'est pas nommé ; rapporté sans attribution.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 193–194 (Shamela 21604, pages 192–193) ; témoin : al-Kharashī (91, p. 229)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-10",
    kitab: "sal", bab: "01", fasl: "02", ordre: 10,
    titre: "Sans interruption, même par un signe pour saluer",
    titre_ar: "بِلَا فَصْلٍ وَلَوْ بِإِشَارَةٍ لِكَسَلَامٍ",
    objectif: "Savoir que le muezzin n'interrompt pas l'adhān, même par un geste pour rendre un salut, sauf nécessité, et qu'il rend le salut après.",
    matn: "بِلَا فَصْلٍ وَلَوْ بِإِشَارَةٍ لِكَسَلَامٍ",
    regle_pratique: "Le muezzin n'interrompt pas son adhān (ni la iqāma) pour parler, saluer ou rendre un salut, même d'un signe de la main ; il rend le salut après avoir fini ; s'il doit sauver quelqu'un (un aveugle ou un enfant près d'un puits), il parle, puis reprend.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "L'interruption est déconseillée ; si elle est courte, il reprend là où il s'était arrêté ; si elle est longue, il recommence (sal-01-02-11)."
    },
    explication: "Al-Ḥaṭṭāb : « يَعْنِي أَنَّ الْفَصْلَ بَيْنَ كَلِمَاتِهِ يُخْرِجُهُ عَنْ نِظَامِهِ », on ne sépare donc les formules ni par une parole, ni par un salut, ni par sa réponse, « وَلَوْ بِإِشَارَةٍ لِرَدِّ سَلَامٍ أَوْ غَيْرِهِ ». La Mudawwana : « وَلَا يَتَكَلَّمُ فِي أَذَانِهِ وَلَا فِي تَلْبِيَتِهِ وَلَا يَرُدُّهُ عَلَى مَنْ سَلَّمَ عَلَيْهِمَا ». Sanad : « أَمَّا كَلَامُهُ فَمَكْرُوهٌ لَا يُخْتَلَفُ فِيهِ ». Al-ʿUmda emploie le mot « interdit » pour manger, boire, parler et rendre le salut ; Zarrūq : « فَلَا يَجُوزُ ابْتِدَاءً ».\n\nLa nécessité : s'il craint qu'un enfant, une bête ou un aveugle tombe dans un puits, « فَإِنَّهُ يَتَكَلَّمُ وَيَبْنِي » (al-Majmūʿa) ; Ibn Nājī ajoute « مَا لَمْ يُطِلْ فَإِنْ طَالَ ابْتَدَأَ ». Al-Dardīr : « (بِلَا فَصْلٍ) بَيْنَ كَلِمَاتِهِ بِفِعْلٍ أَوْ قَوْلٍ غَيْرِ وَاجِبٍ فَإِنْ وَجَبَ كَإِنْقَاذِ أَعْمَى فَصَلَ وَبَنَى مَا لَمْ يُطِلْ وَيُكْرَهُ الْفَصْلُ ».\n\nLe salut : on ne le rend pas pendant l'adhān, mais après. Aṭ-Ṭirāz : « فَإِنَّهُ يَرُدُّ بَعْدَ فَرَاغِهِ ». Al-Ḥaṭṭāb : « يُفْهَمُ مِنْ كَلَامِهِ أَنَّ الْمُؤَذِّنَ يَرُدُّ أَيْضًا وَلَوْ لَمْ يَكُنْ الَّذِي سَلَّمَ عَلَيْهِ حَاضِرًا ». Al-Dardīr refuse le geste, contrairement à celui qui le permet comme dans la prière : la prière a dans l'âme un poids qui empêche le geste de mener à la parole, non l'adhān.\n\nLa iqāma suit la même règle : « وَحُكْمُ الْإِقَامَةِ كَحُكْمِ الْأَذَانِ كَمَا، قَالَهُ فِي التَّوْضِيحِ وَغَيْرِهِ ». Ibn Farḥūn y ajoute l'invocation pour celui qui éternue (تَشْمِيتُ الْعَاطِسِ, tachmîtou l-ʿâtis).",
    aqwal: [
      { auteur: "La Mudawwana ; Sanad (cité par al-Ḥaṭṭāb)", avis: "Il ne parle pas et ne rend pas le salut ; parler est déconseillé, sans divergence.", statut: "non_precise" },
      { auteur: "Al-ʿUmda ; Zarrūq, Sharḥ al-Irshād (cités par al-Ḥaṭṭāb)", avis: "Manger, boire, parler, rendre le salut sont interdits pendant l'adhān ; Zarrūq : non permis de prime abord.", statut: "qawl" },
      { auteur: "Al-Majmūʿa ; Ibn Nājī d'après al-Lakhmī", avis: "Celui qui doit parler pour sauver quelqu'un parle et reprend, sauf longue interruption : il recommence.", statut: "non_precise" },
      { auteur: "Avis rapporté par al-Dardīr (« خِلَافًا لِمَنْ قَالَ »)", avis: "Il n'y a pas de mal à rendre le salut d'un geste, comme dans la prière.", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr : l'interruption est déconseillée, même par un geste pour un salut, sauf obligation (« وَيُكْرَهُ الْفَصْلُ (وَلَوْ) كَانَ (بِإِشَارَةٍ لِكَسَلَامٍ) أَوْ رَدِّهِ أَوْ تَشْمِيتِ عَاطِسٍ »). Al-Dasūqī : il rend le salut après avoir fini, « وُجُوبًا وَإِنْ لَمْ يَكُنْ الْمُسْلِمُ حَاضِرًا ».",
    tarjih_hattab: "Al-Ḥaṭṭāb tire d'aṭ-Ṭirāz que le muezzin rend le salut après l'adhān même si celui qui l'a salué est parti : « يُفْهَمُ مِنْ كَلَامِهِ أَنَّ الْمُؤَذِّنَ يَرُدُّ أَيْضًا وَلَوْ لَمْ يَكُنْ الَّذِي سَلَّمَ عَلَيْهِ حَاضِرًا ».",
    tanbihat: [
      "Farʿ du saignement de nez (Ibn ʿArafa, samāʿ de Mūsā) : « إنْ رَعَفَ مُقِيمٌ أَوْ أَحْدَثَ قَطَعَ وَأَقَامَ غَيْرُهُ، وَإِنْ رَعَفَ مُؤَذِّنٌ تَمَادَى فَإِنْ قَطَعَ وَغَسَلَ الدَّمَ ابْتَدَأَ » ; al-Lakhmī : « إنْ قَرُبَ يَبْنِي ». Un autre muezzin ne reprend pas son adhān là où il l'a laissé : il recommence.",
      "Farʿ d'aṭ-Ṭirāz : celui qui s'évanouit ou perd la raison pendant l'adhān, puis revient à lui, « بَنَى فِيمَا قَرُبَ ».",
      "Ibn Farḥūn : « فَإِنْ كَانَ التَّفْرِيقُ يَسِيرًا بَنَى، وَإِنْ كَانَ مُتَفَاحِشًا اسْتَأْنَفَ »."
    ],
    divergences: [
      "Divergence — la longue interruption sans nécessité. Al-Ḥaṭṭāb cite al-ʿUmda (« interdit ») et Zarrūq (« فَلَا يَجُوزُ ابْتِدَاءً ») sans les adoucir. Al-Dasūqī : « وَظَاهِرُ ح أَنَّ الْفَصْلَ بَيْنَ كَلِمَاتِهِ إذَا كَانَ طَوِيلًا فَإِنَّهُ يَحْرُمُ » … « وَهُوَ بَعِيدٌ لِأَنَّ الْأَذَانَ مِنْ أَصْلِهِ سُنَّةٌ » ; avec « عج » (sigle non défini dans la liste d'al-Dasūqī), il tient l'interruption pour seulement déconseillée, courte ou longue.",
      "Concordance — le salut rendu après l'adhān. Al-Ḥaṭṭāb (aṭ-Ṭirāz) : « فَإِنَّهُ يَرُدُّ بَعْدَ فَرَاغِهِ ». Al-Dasūqī : « لَكِنَّهُ يَرُدُّ بَعْدَ فَرَاغِهِ مِنْ الْأَذَانِ وُجُوبًا وَإِنْ لَمْ يَكُنْ الْمُسْلِمُ حَاضِرًا ».",
      "Concordance — le geste. Al-Ḥaṭṭāb : « وَلَوْ بِإِشَارَةٍ لِرَدِّ سَلَامٍ ». Al-Dardīr : « خِلَافًا لِمَنْ قَالَ لَا بَأْسَ بِرَدِّهِ إشَارَةً كَالصَّلَاةِ ». Al-Dasūqī cite Ibn al-Ḥājib d'après al-Bunānī : « فَلَا يَرُدُّ سَلَامًا وَلَوْ بِإِشَارَةٍ عَلَى الْمَشْهُورِ »."
    ],
    exemple: "Pendant l'adhān, un voisin salue le muezzin dans l'escalier du minaret. Le muezzin ne répond ni de la voix ni de la main ; après la dernière formule, il rend le salut, même si le voisin est déjà parti. Mais s'il voit un enfant au bord d'un puits ouvert, il crie pour l'avertir, puis reprend l'adhān là où il l'avait laissé.",
    erreurs_frequentes: [
      "Rendre le salut d'un geste pendant l'adhān, comme on peut le faire dans la prière.",
      "Croire qu'on n'a plus à rendre le salut une fois l'adhān fini.",
      "Croire qu'il faut laisser un danger arriver pour ne pas couper l'adhān."
    ],
    termes: [
      { ar: "تَلْبِيَة", translit: "talbiya", def: "Formule « labbayka Llâhoumma labbayk » que le pèlerin répète ; même règle que l'adhān pour le salut." },
      { ar: "تَشْمِيتُ الْعَاطِسِ", translit: "tachmîtou l-ʿâtis", def: "Dire « yarhamouka Llâh » (que Dieu te fasse miséricorde) à celui qui éternue et loue Dieu." }
    ],
    quiz: [
      { q: "Selon al-Dardīr, interrompre l'adhān pour une parole non obligatoire est :", choix: ["Permis", "Recommandé", "Obligatoire", "Déconseillé"], bonne: 3, explication: "« وَيُكْرَهُ الْفَصْلُ »." },
      { q: "Peut-il rendre un salut d'un signe de la main pendant l'adhān ?", choix: ["Oui, comme dans la prière", "Non, même pas d'un geste", "Oui, si la personne est âgée", "Oui, au minaret seulement"], bonne: 1, explication: "« وَلَوْ بِإِشَارَةٍ » ; al-Dardīr : « خِلَافًا لِمَنْ قَالَ لَا بَأْسَ بِرَدِّهِ إشَارَةً »." },
      { q: "Mise en situation : un muezzin voit un aveugle sur le point de tomber dans un puits. Selon al-Dardīr :", choix: ["Il continue l'adhān sans rien dire", "Il fait un signe sans parler", "Il parle pour le sauver, puis reprend si l'arrêt n'est pas long", "Il doit recommencer tout l'adhān dans tous les cas"], bonne: 2, explication: "« فَإِنْ وَجَبَ كَإِنْقَاذِ أَعْمَى فَصَلَ وَبَنَى مَا لَمْ يُطِلْ »." },
      { q: "Quand rend-il le salut qu'on lui a adressé pendant l'adhān ?", choix: ["Après avoir fini, même si la personne est partie", "Jamais", "Seulement si la personne est encore là", "Au milieu de l'adhān, entre deux formules"], bonne: 0, explication: "Al-Dasūqī : « يَرُدُّ بَعْدَ فَرَاغِهِ مِنْ الْأَذَانِ وُجُوبًا وَإِنْ لَمْ يَكُنْ الْمُسْلِمُ حَاضِرًا »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "427-428" },
    alertes: [
      "Corrigé (n° 841) : le « ص » de Mawāhib (569/426) a « وَلَوْ بِإِشَارَةٍ لِكَلَامٍ » ; al-Dardīr (21604/193 : « (بِإِشَارَةٍ لِكَسَلَامٍ) »), al-Kharashī (91, p. 229) et le Mukhtaṣar seul (11355, p. 29) ont « لِكَسَلَامٍ » ; le commentaire d'al-Ḥaṭṭāb (« وَلَوْ بِإِشَارَةٍ لِرَدِّ سَلَامٍ ») va dans ce sens ; matn corrigé ; plan v1.85.",
      "Al-ʿUmda (569/426) : « وَيُمْنَعُ الْأَكْلَ … » ; l'accusatif après un verbe passif est fautif (n° 845) ; rapporté en français, non cité.",
      "Précisé (audit, unité 93) (n° 844) : Mawāhib (569/426) imprime « بِأَنَّ وَضُوءَهُ طُوِّلَ » et « وَصَحَّحَ » ; Ibn ʿArafa (16968, p. 150) a « بأن وضوءه طول » et « أو صحح » : at-Tūnisī objecte que les ablutions font une longue interruption ; non utilisé.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 194 (Shamela 21604, page 193) ; témoins : al-Kharashī (91, p. 229), le Mukhtaṣar seul (11355, p. 29)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-11",
    kitab: "sal", bab: "01", fasl: "02", ordre: 11,
    titre: "Reprendre l'adhān interrompu, si l'arrêt n'est pas long",
    titre_ar: "وَبَنَى إنْ لَمْ يُطِلْ",
    objectif: "Savoir quand le muezzin interrompu reprend là où il s'était arrêté, et quand il recommence l'adhān.",
    matn: "وَبَنَى إنْ لَمْ يُطِلْ",
    regle_pratique: "Si le muezzin a interrompu son adhān, exprès ou par oubli, il reprend là où il s'était arrêté quand l'arrêt est court ; si l'arrêt est long, il recommence l'adhān depuis le début.",
    qualification: {
      hukm: "sunna",
      nature: "shart",
      effet_si_omis: "Après une longue interruption, la suite ne compte pas comme adhān : il faut le recommencer depuis le début."
    },
    explication: "Al-Ḥaṭṭāb : « فَإِنْ كَانَ الْفَصْلُ يَسِيرًا كَرَدِّ سَلَامٍ أَوْ كَلَامٍ يَسِيرٍ فَإِنَّهُ يَبْنِي، وَإِنْ كَانَ كَثِيرًا فَإِنَّهُ يَسْتَأْنِفُ الْأَذَانَ مِنْ أَوَّلِهِ ». Reprendre là où l'on s'était arrêté se dit بِنَاء (binâ') ; recommencer se dit اِسْتِئْنَاف (isti'nâf).\n\nAn-Nawādir, d'après al-Majmūʿa : « وَلَا يَتَكَلَّمُ فِي أَذَانِهِ فَإِنْ فَعَلَ بَنَى », sauf crainte pour un enfant, un aveugle ou une bête. Ibn Ḥabīb : « وَإِنْ عَرَضَتْ لَهُ حَاجَةٌ مُهِمَّةٌ فَلْيَتَكَلَّمْ وَيَبْنِي » ; le Mukhtaṣar al-Wāḍiḥa ajoute qu'il en va de même pour la talbiya, « وَلَا يَفْعَلُهُ لِغَيْرِ حَاجَةٍ ».\n\nAl-Lakhmī (at-Tabṣira) donne la mesure : « فَإِنْ فَعَلَ وَعَادَ بِالْقُرْبِ بَنَى عَلَى مَا مَضَى، وَإِنْ بَعُدَ مَا بَيْنَ ذَلِكَ اسْتَأْنَفَهُ مِنْ أَوَّلِهِ ». Il en est de même pour un saignement de nez, la crainte de perdre son bien ou de voir tomber un aveugle ou un enfant.\n\nAl-Dardīr : « (وَبَنَى) إنْ فَصَلَ عَمْدًا أَوْ سَهْوًا (إنْ لَمْ يُطِلْ) الْفَصْلَ وَإِلَّا ابْتَدَأَ ». Al-Dasūqī définit la longue interruption : « مَا لَوْ بَنَى مَعَهُ لِظَنِّ أَنَّهُ غَيْرُ أَذَانٍ », c'est-à-dire si longue que la suite ne serait plus reconnue comme un adhān.",
    aqwal: [
      { auteur: "Al-Majmūʿa (par an-Nawādir) ; Ibn Ḥabīb", avis: "Celui qui parle reprend ; en cas de besoin important, il parle et reprend.", statut: "non_precise" },
      { auteur: "Al-Lakhmī, at-Tabṣira (cité par al-Ḥaṭṭāb)", avis: "Il reprend si le retour est proche, recommence s'il est éloigné ; de même pour le saignement de nez ou la crainte pour un bien ou une personne.", statut: "non_precise" },
      { auteur: "Mukhtaṣar al-Wāḍiḥa (cité par al-Ḥaṭṭāb)", avis: "Même règle pour la talbiya ; on ne le fait pas sans besoin.", statut: "non_precise" }
    ],
    muatamad: "Confirmé par al-Dardīr : « (وَبَنَى) إنْ فَصَلَ عَمْدًا أَوْ سَهْوًا (إنْ لَمْ يُطِلْ) الْفَصْلَ وَإِلَّا ابْتَدَأَ ».",
    tarjih_hattab: "Al-Ḥaṭṭāb étend la permission d'interrompre à la crainte de perdre le bien d'autrui : « وَلَا مَفْهُومَ لِقَوْلِهِ: إنْ خَشِيَ تَلَفَ مَالِهِ، بَلْ وَكَذَلِكَ إنْ خَشِيَ تَلَفَ مَالِ غَيْرِهِ لِوُجُوبِ حِفْظِهِ ».",
    tanbihat: [
      "La iqāma suit la même règle de reprise (al-Dasūqī : « وَالْإِقَامَةُ كَالْأَذَانِ فِي الْبِنَاءِ وَعَدَمِهِ ») ; al-Ḥaṭṭāb le dit sous le segment précédent (at-Tawḍīḥ)."
    ],
    divergences: [
      "Concordance — courte ou longue interruption. Al-Ḥaṭṭāb : « فَإِنَّهُ يَبْنِي » / « فَإِنَّهُ يَسْتَأْنِفُ الْأَذَانَ مِنْ أَوَّلِهِ ». Al-Dardīr : « (إنْ لَمْ يُطِلْ) الْفَصْلَ وَإِلَّا ابْتَدَأَ ».",
      "Complément — l'interruption volontaire. Al-Dardīr la met avec l'oubli (« عَمْدًا أَوْ سَهْوًا ») ; al-Ḥaṭṭāb ne distingue pas. Al-Dasūqī : « وَلَا يَلْزَمُ مِنْ كَوْنِ الْفَصْلِ الطَّوِيلِ مُبْطِلًا لِلْأَذَانِ أَنْ يَكُونَ حَرَامًا »."
    ],
    exemple: "Au milieu de l'adhān, le muezzin s'arrête quelques secondes pour répondre à une question urgente : il reprend à la formule suivante. Un autre est appelé pour une affaire et revient un long moment après : il recommence l'adhān depuis le premier « Allâhou akbar ».",
    erreurs_frequentes: [
      "Reprendre là où l'on s'était arrêté après une longue absence.",
      "Recommencer tout l'adhān pour une interruption de quelques secondes."
    ],
    termes: [
      { ar: "بِنَاء", translit: "binâ'", def: "Ici : reprendre l'adhān là où on l'a laissé, sans le recommencer." },
      { ar: "اِسْتِئْنَاف", translit: "isti'nâf", def: "Fait de recommencer un acte depuis le début." }
    ],
    quiz: [
      { q: "Après une courte interruption (rendre un salut, un mot), le muezzin :", choix: ["Recommence tout l'adhān", "Reprend là où il s'était arrêté", "Laisse l'adhān", "Demande à un autre de finir"], bonne: 1, explication: "« فَإِنْ كَانَ الْفَصْلُ يَسِيرًا كَرَدِّ سَلَامٍ أَوْ كَلَامٍ يَسِيرٍ فَإِنَّهُ يَبْنِي »." },
      { q: "Après une longue interruption :", choix: ["Il reprend là où il s'était arrêté", "Il dit seulement les dernières formules", "L'adhān n'est plus demandé", "Il recommence l'adhān depuis le début"], bonne: 3, explication: "« وَإِنْ كَانَ كَثِيرًا فَإِنَّهُ يَسْتَأْنِفُ الْأَذَانَ مِنْ أَوَّلِهِ »." },
      { q: "Selon al-Dasūqī, quand l'interruption est-elle longue ?", choix: ["Quand, en reprenant, on croirait que ce n'est plus un adhān", "Dès qu'il a dit un mot", "Au-delà d'une heure", "Quand il a quitté le minaret"], bonne: 0, explication: "« مَا لَوْ بَنَى مَعَهُ لِظَنِّ أَنَّهُ غَيْرُ أَذَانٍ »." },
      { q: "Mise en situation : pendant l'adhān, le muezzin voit qu'un voleur emporte le sac d'un passant. Selon al-Ḥaṭṭāb :", choix: ["Il ne doit pas s'arrêter pour le bien d'autrui", "Il s'arrête mais recommence obligatoirement", "Il peut s'arrêter pour le protéger, puis reprendre si l'arrêt est court", "Il finit l'adhān puis rattrape le voleur"], bonne: 2, explication: "« بَلْ وَكَذَلِكَ إنْ خَشِيَ تَلَفَ مَالِ غَيْرِهِ لِوُجُوبِ حِفْظِهِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "428" },
    alertes: [
      "Précisé (n° 842) : Mawāhib et al-Dardīr ont « يُطِلْ » (avec complément : « الْفَصْلَ ») ; al-Kharashī (91, p. 229) a « يَطُلْ » ; même sens ; matn gardé selon Mawāhib.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 194 (Shamela 21604, page 193) ; témoin : al-Kharashī (91, p. 229)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-12",
    kitab: "sal", bab: "01", fasl: "02", ordre: 12,
    titre: "Pas d'adhān avant le temps",
    titre_ar: "غَيْرُ مُقَدَّمٍ عَلَى الْوَقْتِ",
    objectif: "Savoir que l'adhān fait avant l'entrée du temps ne compte pas, et ce que l'on fait alors.",
    matn: "غَيْرُ مُقَدَّمٍ عَلَى الْوَقْتِ",
    regle_pratique: "L'adhān ne se fait qu'une fois qu'on est sûr que le temps de la prière est entré (sauf pour le ṣubḥ, voir la fiche suivante) ; fait avant, il est interdit et ne compte pas : le muezzin le refait après l'entrée du temps et prévient les gens, sauf s'ils ont déjà prié dans le temps.",
    qualification: {
      hukm: "haram",
      nature: "shart",
      effet_si_omis: "L'adhān fait avant le temps est nul : on le refait si les gens n'ont pas encore prié ; s'ils ont prié dans le temps, on ne le refait pas ; si la prière elle-même a eu lieu avant le temps, on refait l'adhān et la prière."
    },
    explication: "Al-Ḥaṭṭāb : « يَعْنِي أَنَّهُ يُشْتَرَطُ فِي الْأَذَانِ أَنْ يَكُونَ بَعْدَ تَحَقُّقِ دُخُولِ وَقْتِ الصَّلَاةِ؛ لِأَنَّهُ شُرِعَ لِلْإِعْلَامِ بِذَلِكَ ». S'il est fait avant : « فَإِنْ أَذَّنَ الْمُؤَذِّنُ قَبْلَ الْوَقْتِ أَعَادَ الْأَذَانَ بَعْدَ دُخُولِ الْوَقْتِ », « وَلْيُعْلِمْ أَهْلَ الدُّورِ أَنَّ الْأَذَانَ الْأَوَّلَ كَانَ قَبْلَ الْوَقْتِ فَيُعِيدُ مَنْ كَانَ قَدْ صَلَّى مِنْهُمْ ». Ibn Rushd rappelle que Bilāl, ayant fait l'adhān avant l'aube, reçut l'ordre d'annoncer : « أَلَا إنَّ الْعَبْدَ قَدْ نَامَ ».\n\nMais s'ils ont déjà prié dans le temps : « فَلَا يُعِيدُونَ الْأَذَانَ، قَالَهُ ابْنُ الْقَاسِمِ », et Ibn Rushd en donne la raison : « مَخَافَةَ أَنْ يُقْبِلَ النَّاسُ إلَى الصَّلَاةِ وَقَدْ صُلِّيَتْ فَيَتْعَبُوا لِغَيْرِ فَائِدَةٍ ». Al-Ḥaṭṭāb ajoute : « فَإِنْ تَبَيَّنَ أَنَّ الصَّلَاةَ وَقَعَتْ فِي غَيْرِ الْوَقْتِ فَيُعِيدُونَ الْأَذَانَ وَالصَّلَاةَ ».\n\nAl-Dardīr : « (غَيْرُ مُقَدَّمٍ عَلَى الْوَقْتِ) وُجُوبًا فَيَحْرُمُ قَبْلَهُ وَيَبْطُلُ لِفَوَاتِ فَائِدَتِهِ ». Al-Dasūqī reprend les mêmes cas et conclut : « أَعَادُوا الْأَذَانَ وَالصَّلَاةَ وُجُوبًا قَالَهُ ح ».",
    aqwal: [
      { auteur: "Mālik, al-Mukhtaṣar (par an-Nawādir)", avis: "« وَمَنْ أَذَّنَ فِي غَيْرِ الْوَقْتِ فِي غَيْرِ الصُّبْحِ أَعَادَ الْأَذَانَ ».", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (samāʿ de Mūsā ibn Muʿāwiya) ; Mālik par Ibn Nāfiʿ (al-Majmūʿa)", avis: "Si l'on a prié dans le temps après un adhān fait trop tôt, on ne refait pas l'adhān.", statut: "non_precise" },
      { auteur: "Ashhab (par an-Nawādir)", avis: "Il en va de même pour la iqāma.", statut: "non_precise" }
    ],
    muatamad: "Confirmé par al-Dardīr : « وُجُوبًا فَيَحْرُمُ قَبْلَهُ وَيَبْطُلُ لِفَوَاتِ فَائِدَتِهِ » ; al-Dasūqī : « أَيْ وَتَجِبُ إعَادَتُهُ فِي الْوَقْتِ إذَا عَلِمُوا بِبُطْلَانِهِ قَبْلَ أَنْ يُصَلُّوا ».",
    tarjih_hattab: "Al-Ḥaṭṭāb ajoute deux raisons et un cas : « وَلِأَنَّ الْأَذَانَ إنَّمَا هُوَ لِلِاجْتِمَاعِ لِلصَّلَاةِ » ; si la prière a eu lieu hors du temps, « فَيُعِيدُونَ الْأَذَانَ وَالصَّلَاةَ ».",
    tanbihat: [
      "La condition est d'être sûr que le temps est entré (« بَعْدَ تَحَقُّقِ دُخُولِ وَقْتِ الصَّلَاةِ ») ; sur le doute quant à l'entrée du temps, voir sal-01-01-12."
    ],
    divergences: [
      "Concordance — l'adhān avant le temps. Al-Ḥaṭṭāb : « لِأَنَّ الْأَذَانَ الْأَوَّلَ لَمْ يَجُزْ ». Al-Dardīr : « فَيَحْرُمُ قَبْلَهُ وَيَبْطُلُ ».",
      "Concordance — les trois cas. Al-Dasūqī : « وَأَمَّا إنْ صَلَّوْا فِي الْوَقْتِ ثُمَّ عَلِمُوا أَنَّ الْأَذَانَ قَبْلَ الْوَقْتِ فَلَا يُعِيدُونَ الْأَذَانَ قَالَهُ ابْنُ الْقَاسِمِ » ; pour la prière faite trop tôt, il renvoie à « ح » (al-Ḥaṭṭāb)."
    ],
    exemple: "Un muezzin se trompe d'horaire et fait l'adhān du ẓuhr dix minutes trop tôt. Il refait l'adhān une fois le temps entré et prévient ceux qui l'ont entendu, pour que ceux qui auraient déjà prié refassent leur prière. Si l'on ne s'en aperçoit qu'après que tout le monde a prié, une fois le temps entré, on ne refait pas l'adhān.",
    erreurs_frequentes: [
      "Croire qu'un adhān fait un peu avant le temps compte quand même.",
      "Croire qu'il faut refaire l'adhān même après avoir prié dans le temps.",
      "Oublier de prévenir ceux qui ont pu prier sur la foi d'un adhān trop précoce."
    ],
    termes: [
      { ar: "تَحَقُّق", translit: "tahaqqouq", def: "Fait d'être sûr d'une chose ; ici, de l'entrée du temps." }
    ],
    quiz: [
      { q: "Selon al-Dardīr, faire l'adhān avant l'entrée du temps (hors ṣubḥ) est :", choix: ["Interdit, et l'adhān ne compte pas", "Déconseillé mais valable", "Permis", "Recommandé"], bonne: 0, explication: "« فَيَحْرُمُ قَبْلَهُ وَيَبْطُلُ لِفَوَاتِ فَائِدَتِهِ »." },
      { q: "Mise en situation : le muezzin découvre, avant que les gens prient, qu'il a fait l'adhān trop tôt. Que fait-il ?", choix: ["Rien, l'adhān compte", "Il fait seulement la iqāma", "Il refait l'adhān après l'entrée du temps et prévient les gens", "Il attend le lendemain"], bonne: 2, explication: "« أَعَادَ الْأَذَانَ بَعْدَ دُخُولِ الْوَقْتِ » ; « وَلْيُعْلِمْ أَهْلَ الدُّورِ »." },
      { q: "Si les gens ont déjà prié dans le temps quand on s'en aperçoit :", choix: ["On refait l'adhān et la prière", "On refait seulement la prière", "On refait seulement l'adhān", "On ne refait pas l'adhān"], bonne: 3, explication: "Ibn al-Qāsim : « فَلَا يُعِيدُونَ الْأَذَانَ »." },
      { q: "Et si la prière elle-même a eu lieu avant le temps ?", choix: ["Rien n'est à refaire", "On refait l'adhān et la prière", "On refait seulement l'adhān", "On refait la prière sans adhān"], bonne: 1, explication: "« فَإِنْ تَبَيَّنَ أَنَّ الصَّلَاةَ وَقَعَتْ فِي غَيْرِ الْوَقْتِ فَيُعِيدُونَ الْأَذَانَ وَالصَّلَاةَ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "428" },
    alertes: [
      "Précisé (n° 843) : Mawāhib et al-Dardīr ont « غَيْرُ » (al-Dardīr : « وَهُوَ (غَيْرُ مُقَدَّمٍ …) ») ; al-Kharashī (91, p. 229) a « غَيْرَ » ; matn gardé selon Mawāhib.",
      "Précisé (n° 846) : an-Nawādir (569/427) : « فَلَا يُعِيدُ أَشْهَبُ وَكَذَلِكَ فِي الْإِقَامَةِ » ; « أَشْهَبُ » ouvre une nouvelle phrase (son avis sur la iqāma), la ponctuation de l'édition l'omet.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 194 (Shamela 21604, page 193) ; témoin : al-Kharashī (91, p. 229)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-92 */
  {
    id: "sal-01-02-13a",
    kitab: "sal", bab: "01", fasl: "02", ordre: 13,
    titre: "L'adhān du ṣubḥ, au dernier sixième de la nuit",
    titre_ar: "إلَّا الصُّبْحَ فَبِسُدُسِ اللَّيْلِ الْأَخِيرِ",
    objectif: "Savoir que l'adhān du ṣubḥ peut être avancé au dernier sixième de la nuit, comment compter la nuit, et la divergence sur un second adhān à l'aube.",
    matn: "إلَّا الصُّبْحَ فَبِسُدُسِ اللَّيْلِ الْأَخِيرِ",
    regle_pratique: "Seul l'adhān du ṣubḥ peut être fait avant son temps : il est recommandé de le faire au dernier sixième de la nuit (la nuit comptée du coucher du soleil à l'aube) ; le faire plus tôt est interdit selon al-Dasūqī, et l'on discute s'il faut refaire un adhān à l'aube.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Le passage ne parle pas d'omission : on peut aussi faire l'adhān du ṣubḥ à l'aube, comme les autres. Avant le dernier sixième, l'adhān est interdit (al-Dasūqī, d'après « عج »)."
    },
    explication: "Le ṣubḥ fait exception à la règle précédente : « يَعْنِي أَنَّ صَلَاةَ الصُّبْحِ يُسْتَحَبُّ أَنْ يُقَدَّمَ أَذَانُهَا قَبْلَ وَقْتِهَا بِمِقْدَارِ سُدُسِ اللَّيْلِ », « كَمَا صَرَّحَ بِاسْتِحْبَابِهِ الْجُزُولِيُّ فِي شَرْحِ الرِّسَالَةِ ». La Risāla dit seulement « il n'y a pas de mal » : « وَلَا يُؤَذَّنُ لِصَلَاةٍ قَبْلَ وَقْتِهَا إلَّا الصُّبْحَ فَلَا بَأْسَ أَنْ يُؤَذَّنَ لَهَا فِي السُّدُسِ الْأَخِيرِ مِنْ اللَّيْلِ ». Al-Jazūlī l'entend pourtant comme une recommandation, bien que « فَإِنَّ لَفْظَ لَا بَأْسَ لَا يُسْتَعْمَلُ فِي الْمُسْتَحَبِّ فِعْلُهُ ».\n\nQuelle nuit ? « وَالْمُعْتَبَرُ اللَّيْلُ الشَّرْعِيُّ » : « وَهُوَ مِنْ غُرُوبِ الشَّمْسِ إلَى طُلُوعِ الْفَجْرِ ». On divise donc par six le temps qui va du coucher du soleil à l'aube.\n\nFaut-il un second adhān à l'aube ? Al-Ḥaṭṭāb : « إذَا أَذَّنَ لَهَا فِي السُّدُسِ الْآخِرِ مِنْ اللَّيْلِ فَلَا يُسَنُّ لَهَا أَذَانٌ آخَرُ عِنْدَ طُلُوعِ الْفَجْرِ ». Il le tire d'aṭ-Ṭirāz : « فَإِنَّ الْأَذَانَ الْوَاقِعَ قَبْلَ الْفَجْرِ إنْ كَانَ يُحْسَبُ لِصَلَاةِ الْفَجْرِ فَقَدْ أُذِّنَ لَهَا فَلَا حَاجَةَ لِأَذَانٍ ثَانٍ ». Mais al-Madkhal dit : « وَقَدْ رَتَّبَ الشَّارِعُ - صَلَوَاتُ اللَّهِ وَسَلَامُهُ عَلَيْهِ - لِلصُّبْحِ أَذَانًا قَبْلَ طُلُوعِ الْفَجْرِ وَأَذَانًا عِنْدَ طُلُوعِهِ ». Al-Dardīr retient le second adhān comme plus fort : « وَظَاهِرُهُ أَنَّهُ لَا يُعَادُ عِنْدَ طُلُوعِ الْفَجْرِ وَالرَّاجِحُ الْإِعَادَةُ قِيلَ نَدْبًا وَالرَّاجِحُ سُنَّةً ».",
    aqwal: [
      { auteur: "Al-Jazūlī, Sharḥ ar-Risāla (cité par al-Ḥaṭṭāb) ; al-Dardīr", avis: "Avancer l'adhān du ṣubḥ au dernier sixième de la nuit est recommandé.", statut: "non_precise" },
      { auteur: "Ṣāḥib aṭ-Ṭirāz (Sanad), suivi par al-Ḥaṭṭāb ; choisi par al-Laqānī (par al-Dasūqī)", avis: "L'adhān fait avant l'aube suffit : pas de second adhān prévu à l'aube.", statut: "qawl" },
      { auteur: "Al-Dardīr ; « عج » et al-Bunānī (par al-Dasūqī)", avis: "On refait l'adhān à l'aube, et ce second adhān est une sunna, plus forte que le premier.", statut: "rajih" },
      { auteur: "Ṭfā, al-Rammāṣī (par al-Dasūqī)", avis: "Le second adhān n'est que recommandé.", statut: "qawl" },
      { auteur: "Al-ʿIzziyya et Abū l-Ḥasan sur la Risāla (par al-Dasūqī)", avis: "Le premier adhān est recommandé, le second est la sunna.", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr pour le temps : « (إلَّا الصُّبْحَ) يُسْتَحَبُّ تَقْدِيمُ أَذَانِهَا (بِسُدُسٍ) أَيْ فِي أَوَّلِ سُدُسِ (اللَّيْلِ الْأَخِيرِ) فَالْأَذَانُ سُنَّةٌ وَتَقْدِيمُهُ مُسْتَحَبٌّ ». Pour le second adhān, al-Dardīr s'écarte d'al-Ḥaṭṭāb : il le tient pour plus fort et pour une sunna (voir les divergences).",
    tarjih_hattab: "Al-Ḥaṭṭāb suit aṭ-Ṭirāz, tout en admettant plusieurs muezzins : « يُفْهَمُ مِنْ هَذَا أَنَّ السُّنَّةَ تَحْصُلُ بِالْأَذَانِ قَبْلَ الْفَجْرِ، وَهُوَ ظَاهِرٌ لَكِنَّهُ لَا يَمْتَنِعُ تَعَدُّدُ الْمُؤَذِّنِينَ ».",
    tanbihat: [
      "Plusieurs muezzins (annoncé pour plus loin, sal-01-02-27 et -28) : Ibn Ḥabīb, « يُؤَذِّنُ فِي الصُّبْحِ وَالظُّهْرِ وَالْعِشَاءِ عَشَرَةٌ، وَفِي » … « الْعَصْرِ خَمْسَةٌ، وَفِي الْمَغْرِبِ وَاحِدٌ ».",
      "Al-Madkhal décrit l'usage ancien : « وَالصُّبْحُ يُؤَذَّنُ لَهَا عَلَى الْمَشْهُورِ مِنْ سُدُسِ اللَّيْلِ الْأَخِيرِ إلَى طُلُوعِ الْفَجْرِ », les muezzins se succédant, le dernier à l'aube.",
      "Aṭ-Ṭirāz rapporte un avis selon lequel on ne fait l'adhān avant l'aube que s'il y a un autre muezzin après l'aube : « حَكَاهُ الْخَطَّابِيُّ عَنْ بَعْضِ الْمُتَأَخِّرِينَ، وَهُوَ ضَعِيفٌ »."
    ],
    divergences: [
      "Divergence — le second adhān à l'aube. Al-Ḥaṭṭāb (aṭ-Ṭirāz) : « فَلَا يُسَنُّ لَهَا أَذَانٌ آخَرُ عِنْدَ طُلُوعِ الْفَجْرِ ». Al-Dardīr : « وَالرَّاجِحُ الْإِعَادَةُ قِيلَ نَدْبًا وَالرَّاجِحُ سُنَّةً ». Al-Dasūqī : « وَهَذَا قَوْلُ سَنَدٍ وَهُوَ ظَاهِرُ الْمُصَنِّفِ وَاخْتَارَهُ اللَّقَانِيُّ » ; puis trois avis, dont celui de Ṭfā (« هَذَا مَا اخْتَارَهُ طفى فَعِنْدَهُ الْأَذَانُ الْأَوَّلُ سُنَّةٌ وَتَقْدِيمُهُ مَنْدُوبٌ وَالْأَذَانُ الثَّانِي مَنْدُوبٌ »), et le plus fort : « وَقِيلَ كُلٌّ مِنْهُمَا سُنَّةٌ وَالثَّانِي أَوْكَدُ مِنْ الْأَوَّلِ لِأَنَّهُ الَّذِي تُبْنَى عَلَيْهِ الْعِبَادَةُ وَهَذَا هُوَ الَّذِي اخْتَارَهُ عج وَقَوَّاهُ بْن بِالنُّقُولِ ». « طفى » : Muṣṭafā ar-Rammāṣī ; « بْن » : al-Bunānī ; « عج » : sigle non défini dans la liste d'al-Dasūqī.",
      "Complément — avant le dernier sixième. Al-Dasūqī : « يَحْرُمُ الْأَذَانُ لِلصُّبْحِ قَبْلَ سُدُسِ اللَّيْلِ الْأَخِيرِ كَمَا ذَكَرَهُ عج فِي حَاشِيَتِهِ عَلَى الرِّسَالَةِ ». Al-Ḥaṭṭāb ne le dit pas ici.",
      "Concordance — la nuit comptée depuis le coucher du soleil. Al-Ḥaṭṭāb (al-Jazūlī) : « مِنْ غُرُوبِ الشَّمْسِ إلَى طُلُوعِ الْفَجْرِ ». Al-Dasūqī : « وَيُعْتَبَرُ اللَّيْلُ مِنْ الْغُرُوبِ ». Il donne aussi la raison de l'exception : « أَيْ لِأَنَّهَا تَأْتِي النَّاسَ وَهُمْ نِيَامٌ »."
    ],
    exemple: "Le soleil se couche à 18 h et l'aube paraît à 6 h : la nuit dure douze heures, son dernier sixième commence à 4 h. Le muezzin peut faire l'adhān du ṣubḥ à partir de 4 h, non à 2 h. Selon al-Dardīr, un adhān est refait à 6 h, à l'aube.",
    erreurs_frequentes: [
      "Croire que l'on peut avancer l'adhān de toutes les prières comme celui du ṣubḥ.",
      "Compter la nuit jusqu'au lever du soleil au lieu de l'aube.",
      "Faire l'adhān du ṣubḥ au milieu de la nuit."
    ],
    termes: [
      { ar: "اللَّيْلُ الشَّرْعِيُّ", translit: "al-laylou ch-charʿiyy", def: "La nuit au sens de la Loi : du coucher du soleil à l'aube vraie." }
    ],
    quiz: [
      { q: "Quelle est la seule prière dont l'adhān peut être fait avant son temps ?", choix: ["Le ẓuhr", "Le ʿishāʾ", "Le ṣubḥ", "La prière du vendredi"], bonne: 2, explication: "« إلَّا الصُّبْحَ » : seule exception à « غَيْرُ مُقَدَّمٍ عَلَى الْوَقْتِ »." },
      { q: "Comment compte-t-on la nuit pour trouver son dernier sixième ?", choix: ["Du coucher du soleil à l'aube", "Du coucher au lever du soleil", "De minuit à l'aube", "Du ʿishāʾ à l'aube"], bonne: 0, explication: "« وَالْمُعْتَبَرُ اللَّيْلُ الشَّرْعِيُّ » : « وَهُوَ مِنْ غُرُوبِ الشَّمْسِ إلَى طُلُوعِ الْفَجْرِ »." },
      { q: "Selon al-Dardīr, faut-il refaire un adhān à l'aube après celui du dernier sixième ?", choix: ["Non, jamais", "Non, c'est interdit", "Seulement en Ramaḍān", "Oui : c'est l'avis le plus fort, et ce second adhān est une sunna"], bonne: 3, explication: "« وَالرَّاجِحُ الْإِعَادَةُ قِيلَ نَدْبًا وَالرَّاجِحُ سُنَّةً »." },
      { q: "Mise en situation : la nuit dure douze heures (coucher à 18 h, aube à 6 h). Un muezzin veut faire l'adhān du ṣubḥ à 3 h. Selon al-Dasūqī :", choix: ["C'est recommandé", "C'est interdit : le dernier sixième ne commence qu'à 4 h", "C'est permis s'il le refait à l'aube", "C'est obligatoire en hiver"], bonne: 1, explication: "« يَحْرُمُ الْأَذَانُ لِلصُّبْحِ قَبْلَ سُدُسِ اللَّيْلِ الْأَخِيرِ » ; un sixième de douze heures fait deux heures." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "428-429" },
    alertes: [
      "Corrigé (n° 848) : le « ص » de Mawāhib (569/427) et al-Kharashī (91, p. 229) ont « فَبِسُدُسِ اللَّيْلِ » ; le Mukhtaṣar seul (11355, p. 29), al-Dardīr (21604/193 : « (اللَّيْلِ الْأَخِيرِ) ») et le lemme d'al-Dasūqī ont « اللَّيْلِ الْأَخِيرِ » ; al-Ḥaṭṭāb le commente (« فِي السُّدُسِ الْآخِرِ ») ; matn complété ; plan v1.86.",
      "Précisé (n° 849) : al-Dasūqī préfère « إلَّا الصُّبْحُ » (« بِالرَّفْعِ عَلَى الْبَدَلِيَّةِ … عَلَى الْمُخْتَارِ ») et admet le cas direct (« وَيَجُوزُ نَصْبُهُ ») ; matn gardé au cas direct, selon Mawāhib.",
      "Le passage d'Ibn Ḥabīb est coupé par le changement de page (569/428–429) ; cité en deux morceaux.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 194 (Shamela 21604, page 193) ; témoins : al-Kharashī (91, p. 229), le Mukhtaṣar seul (11355, p. 29)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-13b",
    kitab: "sal", bab: "01", fasl: "02", ordre: 13,
    titre: "Ce que les muezzins ajoutent à l'adhān : formules de la nuit, tathwīb",
    titre_ar: "إلَّا الصُّبْحَ فَبِسُدُسِ اللَّيْلِ الْأَخِيرِ",
    objectif: "Savoir que seul l'adhān est prescrit, et ce que l'école dit des formules que les muezzins y ont ajoutées.",
    matn: "إلَّا الصُّبْحَ فَبِسُدُسِ اللَّيْلِ الْأَخِيرِ",
    regle_pratique: "Ce qui est prescrit avant le ṣubḥ, c'est l'adhān ; les formules que les muezzins y ajoutent (glorifications de la nuit, appel répété entre l'adhān et la iqāma, dit tathwīb) sont des pratiques nouvelles : Mālik déconseillait le tathwīb, et pour le reste les savants cités hésitent entre « bonne innovation » et « déconseillé ».",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Le passage ne parle pas d'omission : il s'agit de ce qu'on ajoute à l'adhān."
    },
    explication: "Al-Jazūlī : « إنَّمَا شُرِعَ لَهَا الْأَذَانُ فَقَطْ وَأَمَّا غَيْرُهُ مِنْ الدُّعَاءِ وَالتَّسْبِيحِ وَغَيْرِهِ مِمَّا يَقُولُهُ الْمُؤَذِّنُونَ فَغَيْرُ مَشْرُوعٍ ». Al-Madkhal (Ibn al-Ḥājj) va plus loin : « وَيَنْهَى الْإِمَامُ الْمُؤَذِّنِينَ عَمَّا أَحْدَثُوهُ مِنْ التَّسْبِيحِ بِاللَّيْلِ » ; il en donne les méfaits (gêne pour ceux qui prient, attroupements) et condamne les manières de réveiller pour le repas de l'aube en Ramaḍān (تَسْحِير, tas-hîr) : « وَكُلُّهَا بِدَعٌ وَبَعْضُهَا أَشْنَعُ مِنْ بَعْضٍ ».\n\nD'autres ont été plus larges. Al-Ḥaṭṭāb : « وَهَذَا الَّذِي قَالَهُ خِلَافُ مَا ذَكَرَهُ ابْنُ سَهْلٍ عَنْ ابْنِ عَتَّابٍ وَالْمَسِيلِيِّ », qui ont permis le dhikr après le milieu de la nuit. Ibn ʿArafa : « وَرَفْعُ الصَّوْتِ بِالدُّعَاءِ وَالذِّكْرِ بِالْمَسْجِدِ آخِرَ اللَّيْلِ مَعَ حُسْنِ النِّيَّةِ قُرْبَةٌ ». Al-Ḥaṭṭāb résume : « وَالْحَاصِلُ أَنَّ التَّسْبِيحَ وَالتَّذْكِيرَ مُحْدَثٌ قَطْعًا وَإِنَّمَا الْخِلَافُ هَلْ هُوَ بِدْعَةٌ حَسَنَةٌ أَوْ مَكْرُوهَةٌ ».\n\nLe تَثْوِيب (tathwîb), appel répété entre l'adhān et la iqāma : Ibn Wahb rapporte de Mālik : « التَّثْوِيبُ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ فِي الْفَجْرِ فِي رَمَضَانَ وَغَيْرِهِ مُحْدَثٌ، وَكَرِهَهُ ». Aṭ-Ṭirāz : « التَّثْوِيبُ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ لَيْسَ بِمَشْرُوعٍ ». Mālik encore : « وَتَنَحْنُحُ الْمُؤَذِّنِ فِي السَّحَرِ مُحْدَثٌ وَكَرِهَهُ ». Ibn Rushd précise que le mot désigne aussi « as-salâtou khayroun mina n-nawm », qui, lui, n'est pas visé : « وَلَيْسَ هَذَا التَّثْوِيبُ الَّذِي كَرِهَهُ أَهْلُ الْعِلْمِ؛ لِأَنَّهُ مِنْ سُنَّةِ الْأَذَانِ ».\n\nLa prière sur le Prophète ﷺ dite par les muezzins après l'adhān est aussi récente ; as-Sakhāwī conclut : « وَالصَّوَابُ أَنَّهُ بِدْعَةٌ حَسَنَةٌ وَفَاعِلُهُ بِحَسَبِ نِيَّتِهِ ».",
    aqwal: [
      { auteur: "Mālik (riwāya d'Ibn Wahb, al-Majmūʿa ; al-ʿUtbiyya)", avis: "Le tathwīb entre l'adhān et la iqāma est nouveau et déconseillé ; « لَيْسَ ذَلِكَ بِصَوَابٍ ».", statut: "non_precise" },
      { auteur: "Al-Jazūlī ; al-Madkhal (Ibn al-Ḥājj)", avis: "Seul l'adhān est prescrit ; les glorifications et le tas-hīr sont des innovations à interdire.", statut: "non_precise" },
      { auteur: "Ibn ʿAttāb et al-Masīlī (par Ibn Sahl) ; Ibn ʿArafa", avis: "Le dhikr et l'invocation des muezzins sont permis après le milieu de la nuit ; à la fin de la nuit, avec une bonne intention, Ibn ʿArafa y voit un acte de rapprochement de Dieu.", statut: "qawl" },
      { auteur: "Ibn Daḥūn et Ibn Jurj (par Ibn Sahl)", avis: "On l'interdit : il faut s'en tenir à ce que faisaient les anciens.", statut: "qawl" },
      { auteur: "Al-Burzulī (résumé par al-Ḥaṭṭāb)", avis: "Rien de tout cela n'est interdit ; une partie est bonne (dhikr de la fin de la nuit, appels « la prière est présente »), une partie permise.", statut: "qawl" }
    ],
    muatamad: "Non confirmé pour le tathwīb : al-Dardīr et al-Dasūqī n'en parlent pas dans les pages croisées. Pour la prière sur le Prophète ﷺ après l'adhān et les formules de la nuit, al-Dasūqī rapporte « bonne innovation » : « وَأَمَّا الصَّلَاةُ عَلَى النَّبِيِّ - صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ - بَعْدَ الْأَذَانِ فَبِدْعَةٌ حَسَنَةٌ ».",
    tarjih_hattab: "Après avoir résumé al-Burzulī, al-Ḥaṭṭāb conclut : « وَالظَّاهِرُ مِنْ كَلَامِ مَالِكٍ كَرَاهَةُ ذَلِكَ كُلِّهِ ».",
    tanbihat: [
      "Le second adhān sur la Ḥazwara, à La Mecque : Abū l-Ḍiyāʾ le compte parmi les choses blâmables ; al-Ḥaṭṭāb : « وَفِي جَعْلِهِ مُنْكَرًا نَظَرٌ », car plusieurs muezzins à la suite sont demandés, sauf au maghrib ; en revanche l'adhān du vendredi à l'entrée de l'imam est « فَإِنَّهُ بِدْعَةٌ لَا أَصْلَ لَهَا ».",
      "Le mot « tathwīb » a deux sens : l'appel répété après l'adhān (déconseillé) et « as-salâtou khayroun mina n-nawm » (sunna de l'adhān du ṣubḥ, sal-01-02-06)."
    ],
    divergences: [
      "Point à comparer — les formules ajoutées. Al-Ḥaṭṭāb : « وَالظَّاهِرُ مِنْ كَلَامِ مَالِكٍ كَرَاهَةُ ذَلِكَ كُلِّهِ ». Al-Dasūqī : « كَمَا أَنَّ مَا يُفْعَلُ لَيْلًا مِنْ الِاسْتِغْفَارَاتِ وَالتَّسَابِيحِ وَالتَّوَسُّلَاتِ فَهُوَ بِدْعَةٌ حَسَنَةٌ كَذَا ذَكَرَ بَعْضُهُمْ ». Al-Dardīr n'en parle pas.",
      "Concordance — la prière sur le Prophète ﷺ après l'adhān. As-Sakhāwī (par al-Ḥaṭṭāb) : « بِدْعَةٌ حَسَنَةٌ ». Al-Dasūqī : « فَبِدْعَةٌ حَسَنَةٌ »."
    ],
    exemple: "Avant l'aube, un muezzin fait l'adhān du ṣubḥ. Selon Mālik, il ne revient pas ensuite répéter « hayya ʿalâ s-salâ » à la porte de l'imam, entre l'adhān et la iqāma. Les formules qu'il dit en plus la nuit au minaret ne font pas partie de l'adhān ; les savants cités divergent sur leur statut.",
    erreurs_frequentes: [
      "Croire que les formules dites la nuit au minaret font partie de l'adhān.",
      "Confondre le tathwīb déconseillé avec « as-salâtou khayroun mina n-nawm », qui est une sunna."
    ],
    termes: [
      { ar: "تَثْوِيب", translit: "tathwîb", def: "Appel répété : ici, ce que le muezzin redit entre l'adhān et la iqāma pour rappeler la prière ; aussi, la formule « as-salâtou khayroun mina n-nawm »." },
      { ar: "تَسْحِير", translit: "tas-hîr", def: "Fait de réveiller les gens pour le repas de l'aube (sahoûr) pendant le Ramaḍān." },
      { ar: "مُحْدَث", translit: "mouhdath", def: "Chose nouvelle, introduite après l'époque des anciens." },
      { ar: "بِدْعَةٌ حَسَنَةٌ", translit: "bidʿatoun hasana", def: "« Bonne innovation » : pratique nouvelle que certains savants jugent bonne." }
    ],
    quiz: [
      { q: "Selon al-Jazūlī, qu'est-ce qui est prescrit pour le ṣubḥ avant l'aube ?", choix: ["Des glorifications au minaret", "Des invocations à voix haute", "Un rappel à la porte de l'imam", "L'adhān seulement"], bonne: 3, explication: "« إنَّمَا شُرِعَ لَهَا الْأَذَانُ فَقَطْ »." },
      { q: "Que dit Mālik (riwāya d'Ibn Wahb) du tathwīb entre l'adhān et la iqāma ?", choix: ["C'est une sunna", "C'est nouveau et il le déconseille", "C'est obligatoire en Ramaḍān", "C'est permis en voyage"], bonne: 1, explication: "« مُحْدَثٌ، وَكَرِهَهُ »." },
      { q: "Selon Ibn Rushd, « as-salâtou khayroun mina n-nawm » est-il le tathwīb déconseillé ?", choix: ["Oui", "Oui, hors du ṣubḥ seulement", "Non, c'est une sunna de l'adhān", "Oui, s'il est dit deux fois"], bonne: 2, explication: "« وَلَيْسَ هَذَا التَّثْوِيبُ الَّذِي كَرِهَهُ أَهْلُ الْعِلْمِ؛ لِأَنَّهُ مِنْ سُنَّةِ الْأَذَانِ »." },
      { q: "Mise en situation : après l'adhān du ṣubḥ, un muezzin va répéter à la porte de l'imam « hayya ʿalâ s-salâ, hayya ʿalâ l-falâh ». Selon la riwāya d'Ibn Wahb, Mālik :", choix: ["Le déconseillait : c'est une chose nouvelle", "Le recommandait", "L'imposait aux muezzins de Médine", "Le permettait seulement le vendredi"], bonne: 0, explication: "« التَّثْوِيبُ بَيْنَ الْأَذَانِ وَالْإِقَامَةِ فِي الْفَجْرِ فِي رَمَضَانَ وَغَيْرِهِ مُحْدَثٌ، وَكَرِهَهُ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "429-433" },
    alertes: [
      "Al-Ḥaṭṭāb (569/431) résume al-Burzulī puis dit « وَالظَّاهِرُ مِنْ كَلَامِ مَالِكٍ كَرَاهَةُ ذَلِكَ كُلِّهِ » ; la phrase suit une remarque introduite par « وَقَدْ تَقَدَّمَ », qui renvoie à ce qu'il a cité plus haut : elle est lue comme sa propre conclusion.",
      "Ibn ʿArafa (cité 569/428) résume en une phrase deux transmissions d'Ibn Sahl (Ibn ʿAttāb et al-Masīlī pour la permission, Ibn Daḥūn et Ibn Jurj pour l'interdiction) ; lue selon l'explication d'al-Ḥaṭṭāb qui précède.",
      "Muʿtamad non confirmé pour le tathwīb : al-Dardīr / al-Dasūqī n'en parlent pas dans les pages lues (21604/192–193).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 193 (Shamela 21604, page 192)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-13c",
    kitab: "sal", bab: "01", fasl: "02", ordre: 13,
    titre: "L'adhān en dehors de la prière",
    titre_ar: "إلَّا الصُّبْحَ فَبِسُدُسِ اللَّيْلِ الْأَخِيرِ",
    objectif: "Savoir ce que disent les auteurs cités de l'adhān fait en dehors de la prière : derrière le voyageur, contre les djinns, dans l'oreille du nouveau-né.",
    matn: "إلَّا الصُّبْحَ فَبِسُدُسِ اللَّيْلِ الْأَخِيرِ",
    regle_pratique: "L'adhān est fait pour la prière : le faire derrière le voyageur qui part ou en montant en bateau est une innovation selon les auteurs cités ; quant à l'adhān dans l'oreille du nouveau-né, Mālik le désapprouvait, mais al-Ḥaṭṭāb note que l'usage s'est établi et qu'il n'y a pas de mal à le suivre.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Le passage ne parle pas d'omission : ces adhāns ne sont pas demandés."
    },
    explication: "Al-Ḥaṭṭāb termine sa digression sur ce qu'ont introduit les muezzins par trois furūʿ.\n\nPremier : l'adhān derrière le voyageur. Al-Madkhal blâme ceux qui, en accompagnant un voyageur, « فَيُؤَذِّنُونَ مَرَّتَيْنِ أَوْ ثَلَاثًا » pour qu'il revienne : « وَهَذَا كُلُّهُ مُخَالِفٌ لِلسُّنَّةِ الْمُطَهَّرَةِ ». Abū l-Layth as-Samarqandī : « أَنَّ الْأَذَانَ عِنْدَ رُكُوبِ الْبَحْرِ مِنْ الْبِدَعِ ». Un shāfiʿite, al-Nāshirī, le recommande en plusieurs cas (« يُسْتَحَبُّ الْأَذَانُ لِمُزْدَحَمِ الْجِنِّ، وَفِي أُذُنِ الْحَزِينِ ») ; pour l'adhān à la mise au tombeau, al-Aṣbaḥī répond : « لَا أَعْلَمُ فِيهِ وُرُودَ خَبَرٍ وَلَا أَثَرٍ ».\n\nDeuxième : l'adhān contre les djinns, recommandé par an-Nawawī d'après un hadith de Muslim. Al-Ḥaṭṭāb : « وَلَمْ أَقِفْ عَلَى اسْتِحْبَابِ ذَلِكَ فِي كَلَامِ أَهْلِ الْمَذْهَبِ ».\n\nTroisième : l'oreille du nouveau-né. Ibn Abī Zayd : « وَكَرِهَ مَالِكٌ أَنْ يُؤَذَّنَ فِي أُذُنِ الصَّبِيِّ الْمَوْلُودِ » ; an-Nawādir : « وَأَنْكَرَ مَالِكٌ أَنْ يُؤَذَّنَ فِي أُذُنِهِ حِينَ يُولَدُ ». Al-Jazūlī : « وَقَدْ اسْتَحَبَّ بَعْضُ أَهْلِ الْعِلْمِ أَنْ يُؤَذِّنَ فِي أُذُنِ الصَّبِيِّ وَيُقِيمَ حِينَ يُولَدُ ». Al-Ḥaṭṭāb cite le hadith d'Abū Rāfiʿ rapporté par an-Nawawī, puis conclut : « وَقَدْ جَرَى عَمَلُ النَّاسِ بِذَلِكَ فَلَا بَأْسَ بِالْعَمَلِ بِهِ ».",
    aqwal: [
      { auteur: "Mālik (par Ibn Abī Zayd et an-Nawādir)", avis: "Il déconseille, et désapprouve, l'adhān dans l'oreille du nouveau-né.", statut: "non_precise" },
      { auteur: "Certains savants (par al-Jazūlī) ; des shāfiʿites (par an-Nawawī)", avis: "Il est recommandé de faire l'adhān dans l'oreille droite du nouveau-né et la iqāma dans la gauche.", statut: "qawl" },
      { auteur: "Al-Madkhal ; Abū l-Layth as-Samarqandī", avis: "L'adhān derrière le voyageur et à l'embarquement est une innovation.", statut: "non_precise" },
      { auteur: "Al-Nāshirī (shāfiʿite)", avis: "L'adhān est recommandé contre les djinns, à l'oreille de l'affligé, derrière le voyageur.", statut: "qawl" }
    ],
    muatamad: "Non confirmé : al-Dardīr et al-Dasūqī ne traitent pas ces cas dans les pages croisées (21604/192–193).",
    tarjih_hattab: "Pour le nouveau-né, contre la désapprobation rapportée de Mālik : « وَقَدْ جَرَى عَمَلُ النَّاسِ بِذَلِكَ فَلَا بَأْسَ بِالْعَمَلِ بِهِ ». Pour les djinns : « وَلَمْ أَقِفْ عَلَى اسْتِحْبَابِ ذَلِكَ فِي كَلَامِ أَهْلِ الْمَذْهَبِ ».",
    tanbihat: [
      "Al-Ḥaṭṭāb explique les deux cas d'al-Nāshirī par des hadiths : « إذَا تَغَوَّلَتْ الْغِيلَانُ فَنَادُوا بِالْأَذَانِ » pour les djinns, et un hadith d'ad-Daylamī pour l'affligé ; il ne les compte pas pour autant parmi les avis de l'école.",
      "Al-Aṣbaḥī juge faible l'analogie entre l'adhān de la naissance et celui de la mise au tombeau : « فَإِنَّ مِثْلَ هَذَا لَا يَثْبُتُ إلَّا تَوْقِيفًا »."
    ],
    divergences: [
      "Point à comparer — aucun passage d'al-Dardīr ou d'al-Dasūqī sur ces cas dans les pages croisées ; à compléter si une autre page en parle."
    ],
    exemple: "À la naissance d'un enfant, la famille veut faire l'adhān dans son oreille. Le passage rapporte que Mālik le désapprouvait, et qu'al-Ḥaṭṭāb, constatant que l'usage s'est établi, n'y voit pas de mal. En revanche, faire l'adhān derrière un parent qui part en voyage, pour qu'il revienne, est compté parmi les innovations.",
    erreurs_frequentes: [
      "Croire que l'adhān derrière le voyageur le fait revenir.",
      "Croire que l'école malikite recommande l'adhān dans l'oreille du nouveau-né : Mālik le désapprouvait, al-Ḥaṭṭāb le dit seulement sans mal."
    ],
    termes: [
      { ar: "غِيلَان", translit: "ghîlân", def: "Selon an-Nawawī, cité par al-Ḥaṭṭāb : une sorte de djinns et de démons qui prennent diverses formes." }
    ],
    quiz: [
      { q: "Que rapporte Ibn Abī Zayd de Mālik sur l'adhān dans l'oreille du nouveau-né ?", choix: ["Il le recommandait", "Il le déconseillait", "Il l'imposait", "Il le permettait pour les garçons seulement"], bonne: 1, explication: "« وَكَرِهَ مَالِكٌ أَنْ يُؤَذَّنَ فِي أُذُنِ الصَّبِيِّ الْمَوْلُودِ »." },
      { q: "Que conclut al-Ḥaṭṭāb sur ce même adhān ?", choix: ["Il est obligatoire", "Il annule la naissance", "Il faut le laisser absolument", "L'usage s'est établi : il n'y a pas de mal à le suivre"], bonne: 3, explication: "« وَقَدْ جَرَى عَمَلُ النَّاسِ بِذَلِكَ فَلَا بَأْسَ بِالْعَمَلِ بِهِ »." },
      { q: "Mise en situation : en accompagnant un parent qui part en voyage, des proches font l'adhān deux fois pour qu'il revienne. Selon al-Madkhal :", choix: ["C'est contraire à la sunna, une innovation", "C'est une sunna", "C'est recommandé pour les longs voyages", "C'est obligatoire"], bonne: 0, explication: "« وَهَذَا كُلُّهُ مُخَالِفٌ لِلسُّنَّةِ الْمُطَهَّرَةِ »." },
      { q: "Pour l'adhān contre les djinns, recommandé par an-Nawawī, al-Ḥaṭṭāb dit :", choix: ["Que Mālik l'imposait", "Que c'est une condition de la prière", "Qu'il ne l'a pas trouvé recommandé chez les malikites", "Que c'est interdit"], bonne: 2, explication: "« وَلَمْ أَقِفْ عَلَى اسْتِحْبَابِ ذَلِكَ فِي كَلَامِ أَهْلِ الْمَذْهَبِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "432-434" },
    alertes: [
      "La dernière phrase d'al-Ḥaṭṭāb est collée au « ص » suivant sur Shamela (« وَاَللَّهُ أَعْلَمُص ») ; citée jusqu'à « بِهِ ».",
      "Muʿtamad non confirmé : al-Dardīr / al-Dasūqī n'en parlent pas dans les pages lues.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 193–194 (Shamela 21604, pages 192–193)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-93 */
  {
    id: "sal-01-02-14",
    kitab: "sal", bab: "01", fasl: "02", ordre: 14,
    titre: "Validité de l'adhān : être musulman",
    titre_ar: "وَصِحَّتُهُ بِإِسْلَامٍ",
    objectif: "Savoir que l'adhān d'un non-musulman ne compte pas, qu'il devient musulman par cet adhān, et ce que vaut l'adhān de celui qui apostasie ensuite.",
    matn: "وَصِحَّتُهُ بِإِسْلَامٍ",
    regle_pratique: "L'adhān n'est valable que fait par un musulman : celui d'un non-musulman ne compte pas, même s'il avait décidé de se convertir avant de commencer, mais il devient musulman par cet adhān ; si le muezzin apostasie après avoir fait l'adhān, il est bien de le refaire.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "L'adhān fait par un non-musulman ne compte pas. Pour celui qui apostasie après l'adhān, il est bien de le refaire ; selon an-Nawādir, ceux qui s'en contentent sont quittes."
    },
    explication: "Ibn al-Ḥājib : « فَلَا يُعْتَدُّ بِأَذَانِ الْكَافِرِ ». Al-Fākihānī ajoute : « فَلَا يَصِحُّ أَذَانُ الْكَافِرِ فَإِنْ أَذَّنَ كَانَ أَذَانُهُ إسْلَامًا » ; at-Tawḍīḥ rapporte la même chose d'Ibn ʿAṭāʾ Allāh.\n\nSon adhān compte-t-il, puisqu'il devient musulman ? Al-Bisāṭī et Ibn Nājī se le demandent ; Ibn Nājī rappelle la Mudawwana sur le ghousl de celui qui a résolu de se convertir : « وَقَدْ قَالَ فِي الْمُدَوَّنَةِ: إذَا أَجْمَعَ عَلَى الْإِسْلَامِ بِقَلْبِهِ، وَاغْتَسَلَ أَجْزَأَهُ الْغُسْلُ ». Al-Ḥaṭṭāb répond que non : plusieurs auteurs de l'école disent que cet adhān ne compte pas, et « فَلِأَنَّ أَوَّلَ الْأَذَانِ أَوْقَعَهُ قَبْلَ حُصُولِ الشَّرْطِ » : il n'est musulman qu'après avoir prononcé les deux attestations. Il ajoute qu'il ne connaît pas de divergence sur le fait qu'il devienne musulman : « يُوهِمُ أَنَّ فِيهِ خِلَافًا وَلَا أَعْلَمُ فِيهِ خِلَافًا ».\n\nS'il revient ensuite à sa religion, il est jugé comme un apostat, sauf s'il fait valoir une excuse et la montre : « فَإِنَّهُ يُقْبَلُ عُذْرُهُ عَلَى أَظْهَرِ الْأَقْوَالِ ».\n\nLe musulman qui apostasie après son adhān : « وَالْمَشْهُورُ مِنْ الْمَذْهَبِ أَنَّ الرِّدَّةَ بِمُجَرَّدِهَا تُبْطِلُ الْعَمَلَ », d'où Ibn ʿArafa : « وَلَوْ ارْتَدَّ بَعْدَهُ بَطَلَ ». An-Nawādir : « وَمَنْ أَذَّنَ لِقَوْمٍ ثُمَّ ارْتَدَّ فَإِنْ أَعَادُوا فَحَسَنٌ، وَإِنْ اجْتَزُوا بِذَلِكَ أَجْزَاهُمْ ».",
    aqwal: [
      { auteur: "Ibn al-Ḥājib, al-Fākihānī, Ibn ʿAṭāʾ Allāh (cités par al-Ḥaṭṭāb)", avis: "L'adhān du non-musulman ne compte pas ; par lui, il devient musulman.", statut: "non_precise" },
      { auteur: "Ibn Nājī ; al-Bisāṭī (cités par al-Ḥaṭṭāb)", avis: "Ils se demandent s'il ne compte pas, puisqu'il devient musulman (Ibn Nājī : comme le ghousl de qui a résolu de se convertir).", statut: "qawl" },
      { auteur: "Avis mashhūr de l'école (selon al-Ḥaṭṭāb) ; Ibn ʿArafa", avis: "L'apostasie annule par elle-même les œuvres : l'adhān de celui qui apostasie ensuite est nul.", statut: "mashhur" },
      { auteur: "An-Nawādir (cité par al-Ḥaṭṭāb)", avis: "Il est bien de le refaire ; ceux qui s'en contentent sont quittes.", statut: "non_precise" }
    ],
    muatamad: "Confirmé par al-Dardīr : « (بِإِسْلَامٍ) فَلَا يَصِحُّ مِنْ كَافِرٍ وَلَوْ عَزَمَ عَلَى الْإِسْلَامِ قَبْلَ شُرُوعِهِ » ; al-Dasūqī : « وَبِهِ جَزَمَ ح خِلَافًا لِاسْتِظْهَارِ ابْنِ نَاجِيٍّ الصِّحَّةَ حَيْثُ عَزَمَ عَلَى الْإِسْلَامِ ».",
    tarjih_hattab: "Al-Ḥaṭṭāb refuse la validité discutée par al-Bisāṭī et Ibn Nājī : « وَأَمَّا بَحْثُهُمَا فِي الْإِجْزَاءِ فَلَيْسَ بِظَاهِرٍ ».",
    tanbihat: [
      "Al-Dasūqī donne la différence avec le ghousl : « أَنَّ الْمُؤَذِّنَ مُخَبَّرٌ فَلَا بُدَّ مِنْ عَدَالَتِهِ لِأَجْلِ أَنْ يُقْبَلَ خَبَرُهُ » (voir aussi sal-01-02-17b)."
    ],
    divergences: [
      "Concordance — le non-musulman qui avait résolu de se convertir. Al-Ḥaṭṭāb : son adhān ne compte pas. Al-Dasūqī : « وَبِهِ جَزَمَ ح ». Al-Bunānī (« بن ») confirme qu'il devient musulman : « وَرَدَّهُ ح بِقَوْلِهِ لَا أَعْلَمُ فِيهِ خِلَافًا ».",
      "Point à comparer — l'apostasie après l'adhān. Al-Ḥaṭṭāb : nul selon Ibn ʿArafa ; an-Nawādir : on peut s'en contenter. Al-Dasūqī, d'après « عج » (sigle non défini dans la liste d'al-Dasūqī) : « فَإِنْ ارْتَدَّ بَعْدَ الْأَذَانِ أُعِيدَ إنْ كَانَ الْوَقْتُ بَاقِيًا » ; son maître al-ʿAdawī : « قَدْ حَصَلَتْ حِينَئِذٍ فَلَا مَعْنَى لِإِعَادَتِهِ », et il renvoie à « ح » : « وَفِي ح عَنْ النَّوَادِرِ أَنَّهُمْ إنْ أَعَادُوا الْأَذَانَ فَحَسَنٌ وَإِنْ اجْتَزَوْا بِهِ أَجْزَأَهُمْ »."
    ],
    exemple: "Un non-musulman qui a appris l'adhān monte au minaret et le fait : par les deux attestations qu'il prononce, il devient musulman, mais l'adhān ne compte pas ; un autre le refait pour la prière.",
    erreurs_frequentes: [
      "Croire que l'adhān d'un non-musulman qui avait l'intention de se convertir compte.",
      "Croire que l'adhān d'un non-musulman ne fait de lui aucun musulman."
    ],
    termes: [
      { ar: "رِدَّة", translit: "ridda", def: "Apostasie : renier l'islam par une parole, un acte ou une croyance." }
    ],
    quiz: [
      { q: "L'adhān d'un non-musulman compte-t-il pour la prière ?", choix: ["Non", "Oui", "Oui, s'il avait décidé de se convertir", "Oui, en voyage"], bonne: 0, explication: "« فَلَا يُعْتَدُّ بِأَذَانِ الْكَافِرِ » ; al-Dardīr : « وَلَوْ عَزَمَ عَلَى الْإِسْلَامِ قَبْلَ شُرُوعِهِ »." },
      { q: "Que devient le non-musulman qui fait l'adhān ?", choix: ["Rien ne change", "Il doit être puni", "Il devient musulman", "Il devient muezzin de la mosquée"], bonne: 2, explication: "Al-Fākihānī : « فَإِنْ أَذَّنَ كَانَ أَذَانُهُ إسْلَامًا »." },
      { q: "Pourquoi, selon al-Ḥaṭṭāb, son adhān ne compte-t-il pas ?", choix: ["Parce que sa voix est faible", "Parce que le début de l'adhān a eu lieu avant qu'il soit musulman", "Parce qu'il n'a pas fait d'ablutions", "Parce qu'il ne connaît pas les temps"], bonne: 1, explication: "« فَلِأَنَّ أَوَّلَ الْأَذَانِ أَوْقَعَهُ قَبْلَ حُصُولِ الشَّرْطِ »." },
      { q: "Mise en situation : un muezzin fait l'adhān, puis renie l'islam. Selon an-Nawādir, cité par al-Ḥaṭṭāb, les gens de la mosquée :", choix: ["Doivent refaire leur prière d'hier", "Ne peuvent prier qu'après un nouveau muezzin désigné par le juge", "Doivent prier sans adhān", "Font bien de refaire l'adhān, mais sont quittes s'ils s'en contentent"], bonne: 3, explication: "« فَإِنْ أَعَادُوا فَحَسَنٌ، وَإِنْ اجْتَزُوا بِذَلِكَ أَجْزَاهُمْ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "434" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 195 (Shamela 21604, page 194) ; témoin : le Mukhtaṣar seul (11355, p. 29)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-15",
    kitab: "sal", bab: "01", fasl: "02", ordre: 15,
    titre: "… doué de raison",
    titre_ar: "وَعَقْلٍ",
    objectif: "Savoir que l'adhān du dément, de l'homme ivre et de l'enfant sans discernement ne compte pas.",
    matn: "وَعَقْلٍ",
    regle_pratique: "L'adhān n'est valable que fait par une personne douée de raison : celui d'un dément, d'un homme ivre ou d'un enfant sans discernement ne compte pas ; mais si les gens ont déjà prié après un tel adhān, ils ne refont pas leur prière.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "L'adhān ne compte pas ; la prière déjà faite après lui n'est pas à refaire (an-Nawādir)."
    },
    explication: "Al-Fākihānī : « فَلَا يَصِحُّ أَذَانُ الْمَجْنُونِ وَلَا السَّكْرَانِ وَلَا الصَّبِيِّ الَّذِي لَمْ يُمَيِّزْ وَلَا خِلَافَ فِي ذَلِكَ ». An-Nawādir : « وَإِذَا أَذَّنَ لِقَوْمٍ سَكْرَانُ أَوْ مَجْنُونٌ لَمْ يُجْزِهِمْ فَإِنْ صَلَّوْا », ils ne refont pas leur prière.\n\nAl-Dardīr précise de quel homme ivre il s'agit : « فَلَا يَصِحُّ مِنْ مَجْنُونٍ وَصَبِيٍّ لَا مَيْزَ لَهُ وَسَكْرَانَ طَافِحٍ », c'est-à-dire l'homme complètement ivre (سَكْرَانُ طَافِحٌ, sakrânoun tâfih).",
    aqwal: [
      { auteur: "Al-Fākihānī (cité par al-Ḥaṭṭāb)", avis: "Pas d'adhān valable du dément, de l'homme ivre, de l'enfant sans discernement ; sans divergence.", statut: "non_precise" },
      { auteur: "An-Nawādir (cité par al-Ḥaṭṭāb)", avis: "Leur adhān ne suffit pas aux gens ; mais s'ils ont prié, ils ne refont pas la prière.", statut: "non_precise" }
    ],
    muatamad: "Confirmé par al-Dardīr : « (وَعَقْلٍ) فَلَا يَصِحُّ مِنْ مَجْنُونٍ وَصَبِيٍّ لَا مَيْزَ لَهُ وَسَكْرَانَ طَافِحٍ ».",
    tarjih_hattab: null,
    tanbihat: [
      "Sur celui qui s'évanouit ou perd la raison au milieu de l'adhān, al-Ḥaṭṭāb rapporte plus haut aṭ-Ṭirāz (sal-01-02-10) : il reprend s'il revient à lui peu après."
    ],
    divergences: [
      "Point à comparer — la démence au milieu de l'adhān. Aṭ-Ṭirāz (par al-Ḥaṭṭāb, 569/426) : « بَنَى فِيمَا قَرُبَ ». Al-Dasūqī : « فَإِنَّهُ يُبْتَدَأُ الْأَذَانُ مِنْ أَوَّلِهِ عَلَى الظَّاهِرِ وَقِيلَ بِالْبِنَاءِ » ; il ne parle pas ici du retard."
    ],
    exemple: "Un homme manifestement ivre monte au minaret et fait l'adhān du ẓuhr : l'adhān ne compte pas, un autre le refait. Si les gens, sans s'en apercevoir, ont déjà prié, ils ne refont pas leur prière.",
    erreurs_frequentes: [
      "Croire qu'un adhān fait par un homme ivre compte s'il a dit toutes les formules.",
      "Croire que la prière faite après un tel adhān est à refaire."
    ],
    termes: [
      { ar: "سَكْرَانُ طَافِحٌ", translit: "sakrânoun tâfih", def: "Homme complètement ivre, qui a perdu toute raison." },
      { ar: "مُمَيِّز", translit: "moumayyiz", def: "Enfant doué de discernement, qui comprend ce qu'on lui dit et sait répondre." }
    ],
    quiz: [
      { q: "Lequel de ces adhāns compte ?", choix: ["Celui d'un dément", "Celui d'un homme ivre", "Celui d'un musulman adulte sain d'esprit", "Celui d'un enfant sans discernement"], bonne: 2, explication: "« فَلَا يَصِحُّ أَذَانُ الْمَجْنُونِ وَلَا السَّكْرَانِ وَلَا الصَّبِيِّ الَّذِي لَمْ يُمَيِّزْ »." },
      { q: "Selon al-Fākihānī, y a-t-il divergence sur ces cas ?", choix: ["Non, aucune", "Oui, pour l'homme ivre", "Oui, pour le dément", "Oui, pour l'enfant"], bonne: 0, explication: "« وَلَا خِلَافَ فِي ذَلِكَ »." },
      { q: "Mise en situation : un groupe prie après l'adhān d'un dément, sans le savoir. Selon an-Nawādir :", choix: ["Ils refont l'adhān et la prière", "Ils refont la prière seule", "La prière est nulle s'ils étaient plus de trois", "Ils ne refont pas leur prière"], bonne: 3, explication: "« لَمْ يُجْزِهِمْ فَإِنْ صَلَّوْا » : ils ne la refont pas." },
      { q: "Quel homme ivre vise al-Dardīr ?", choix: ["Celui qui a bu un peu", "Celui qui est complètement ivre", "Celui qui a bu la veille", "Tout buveur, même à jeun"], bonne: 1, explication: "« وَسَكْرَانَ طَافِحٍ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "434" },
    alertes: [
      "La phrase d'an-Nawādir (569/433) est collée au « ص » suivant sur Shamela (« لَمْ يُعِيدُواص ») ; citée jusqu'à « فَإِنْ صَلَّوْا ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 195 (Shamela 21604, page 194)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-16",
    kitab: "sal", bab: "01", fasl: "02", ordre: 16,
    titre: "… homme",
    titre_ar: "وَذُكُورَةٍ",
    objectif: "Savoir que l'adhān d'une femme ne compte pas, et connaître la divergence sur son degré (déconseillé ou interdit).",
    matn: "وَذُكُورَةٍ",
    regle_pratique: "L'adhān n'est valable que fait par un homme : l'adhān d'une femme (ou d'un hermaphrodite) ne compte pas, et la femme ne fait pas l'adhān ; certains l'ont dit déconseillé, mais al-Ḥaṭṭāb et al-Dasūqī le tiennent pour interdit.",
    qualification: {
      hukm: "haram",
      nature: "shart",
      effet_si_omis: "L'adhān d'une femme ne compte pas. Ibn Farḥūn ajoute que l'information qu'elle donne ainsi sur l'entrée du temps n'est pas reçue."
    },
    explication: "« فَلَا يَصِحُّ أَذَانُ امْرَأَةٍ ». Reste son degré : déconseillé ou interdit ?\n\nAl-Lakhmī range parmi les adhāns déconseillés celui des femmes pour les prières obligatoires ; ash-Shāmil le suit : « وَيُكْرَهُ لِامْرَأَةٍ ». Ṣāḥib aṭ-Ṭirāz : « ظَاهِرُ الْمَذْهَبِ كَرَاهَةُ التَّأْذِينِ لِلْمَرْأَةِ », parce que la voix forte n'est pas demandée aux femmes : elle ne se fait entendre qu'à elle-même et à ses proches, comme dans sa prière et sa talbiya.\n\nD'autres disent « interdit » : al-Qawānīn, « أَنَّ أَذَانَ الْمَرْأَةِ حَرَامٌ » ; at-Tawḍīḥ, « وَأَمَّا الْأَذَانُ فَلَا يُطْلَبُ مِنْ النِّسَاءِ اتِّفَاقًا، وَنَصَّ اللَّخْمِيُّ عَلَى أَنَّهُ مَمْنُوعٌ » ; Ibn Farḥūn, « وَأَمَّا الْأَذَانُ فَمَمْنُوعٌ فِي حَقِّهِنَّ، قَالَهُ اللَّخْمِيُّ؛ لِأَنَّ صَوْتَهَا عَوْرَةٌ ». Le texte conclut : « وَلَيْسَ مَا ذَكَرُوهُ مِنْ الْكَرَاهَةِ بِظَاهِرٍ بَلْ يَنْبَغِي أَنْ تُحْمَلَ الْكَرَاهَةُ فِي آخِرِ كَلَامِ اللَّخْمِيِّ عَلَى الْمَنْعِ ».\n\nSur la raison « sa voix est ʿawra », Ibn Nājī rapporte l'objection de son maître Abū Mahdī : il faut dire « لِأَنَّ رَفْعَ صَوْتِهَا عَوْرَةٌ », puisque les Compagnons ont reçu des hadiths de femmes.\n\nAl-Dardīr : « فَلَا يَصِحُّ مِنْ امْرَأَةٍ أَوْ خُنْثَى لِأَنَّهُ مِنْ مَنَاصِبِ الرِّجَالِ كَالْإِمَامَةِ وَالْقَضَاءِ ».",
    aqwal: [
      { auteur: "Al-Lakhmī (fin de sa division) ; ash-Shāmil ; Ṣāḥib aṭ-Ṭirāz ; al-Qarāfī", avis: "L'adhān de la femme est déconseillé ; aṭ-Ṭirāz : « ظَاهِرُ الْمَذْهَبِ ».", statut: "qawl" },
      { auteur: "Al-Qawānīn ; al-Shabībī ; at-Tawḍīḥ (d'après al-Lakhmī) ; Ibn Farḥūn", avis: "Il est interdit : il n'est pas demandé aux femmes, et leur voix est ʿawra.", statut: "non_precise" },
      { auteur: "Abū Mahdī (par Ibn Nājī) ; Ibn Hārūn", avis: "C'est l'élévation de sa voix qui est ʿawra, non sa voix.", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr pour la non-validité : « فَلَا يَصِحُّ مِنْ امْرَأَةٍ أَوْ خُنْثَى ». Pour le degré, al-Dasūqī dit d'abord « أَيْ لِحُرْمَةِ أَذَانِهَا », en renvoyant à « ح », puis trouve plausible la simple réprobation (voir les divergences) : non tranché.",
    tarjih_hattab: "La karâha d'al-Lakhmī et d'aṭ-Ṭirāz s'entend comme une interdiction : « بَلْ يَنْبَغِي أَنْ تُحْمَلَ الْكَرَاهَةُ فِي آخِرِ كَلَامِ اللَّخْمِيِّ عَلَى الْمَنْعِ » (attribution : voir l'alerte).",
    tanbihat: [
      "Ibn Farḥūn : l'information de la femme sur l'entrée du temps devrait être reçue si elle est digne de foi, mais, ayant fait ce qui lui est interdit, « لَمْ يُقْبَلْ قَوْلُهَا عُقُوبَةً لَهَا ».",
      "La iqāma de la femme, à voix basse, est traitée plus loin (sal-01-02-37)."
    ],
    divergences: [
      "Point à comparer — le degré. Al-Dasūqī : « أَيْ لِحُرْمَةِ أَذَانِهَا وَأَمَّا قَوْلُ اللَّخْمِيِّ وَسَنَدٍ وَالْقَرَافِيِّ يُكْرَهُ أَذَانُهَا فَيَنْبَغِي كَمَا قَالَ ح أَنْ تُحْمَلَ الْكَرَاهَةُ فِي كَلَامِهِمْ عَلَى الْمَنْعِ », puis : « وَقَدْ يُقَالُ إنَّ صَوْتَ الْمَرْأَةِ لَيْسَ عَوْرَةً حَقِيقَةً » … « وَحِينَئِذٍ فَحَمْلُ الْكَرَاهَةِ عَلَى ظَاهِرِهَا وَجِيهٌ ».",
      "Complément — l'hermaphrodite. Al-Dardīr l'exclut avec la femme (« أَوْ خُنْثَى »), comme l'imamat et la fonction de juge ; al-Ḥaṭṭāb n'en parle pas ici."
    ],
    exemple: "Des femmes se réunissent pour prier ensemble chez l'une d'elles. Aucune ne fait l'adhān : il n'est pas demandé aux femmes, et le passage rapporte qu'il leur est interdit ou, selon d'autres, déconseillé.",
    erreurs_frequentes: [
      "Croire qu'un groupe de femmes doit faire l'adhān comme un groupe d'hommes.",
      "Croire que l'adhān d'une femme compte pour une mosquée."
    ],
    termes: [
      { ar: "ذُكُورَة", translit: "dhoukoûra", def: "Le fait d'être de sexe masculin, condition de validité de l'adhān." },
      { ar: "خُنْثَى", translit: "khounthâ", def: "Hermaphrodite, dont le sexe n'est pas établi." }
    ],
    quiz: [
      { q: "L'adhān fait par une femme compte-t-il ?", choix: ["Oui", "Oui, dans une mosquée de femmes", "Oui, en voyage", "Non"], bonne: 3, explication: "« فَلَا يَصِحُّ أَذَانُ امْرَأَةٍ »." },
      { q: "Selon aṭ-Ṭirāz, la « lettre de l'école » dit de l'adhān de la femme qu'il est :", choix: ["Obligatoire", "Déconseillé", "Recommandé", "Permis"], bonne: 1, explication: "« ظَاهِرُ الْمَذْهَبِ كَرَاهَةُ التَّأْذِينِ لِلْمَرْأَةِ »." },
      { q: "Comment le texte de Mawāhib comprend-il cette karâha ?", choix: ["Comme une simple réprobation", "Comme une permission", "Comme une interdiction", "Comme une recommandation"], bonne: 2, explication: "« بَلْ يَنْبَغِي أَنْ تُحْمَلَ الْكَرَاهَةُ فِي آخِرِ كَلَامِ اللَّخْمِيِّ عَلَى الْمَنْعِ »." },
      { q: "Mise en situation : une femme fait l'adhān dans un village et annonce ainsi l'entrée du temps. Selon Ibn Farḥūn :", choix: ["Son information n'est pas reçue, en sanction de ce qu'elle a fait", "Son information est reçue, comme celle de tout témoin", "Elle doit refaire l'adhān plus bas", "Le village doit prier sans attendre"], bonne: 0, explication: "« لَمْ يُقْبَلْ قَوْلُهَا عُقُوبَةً لَهَا »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "434-435" },
    alertes: [
      "Attribution : la phrase « وَلَيْسَ مَا ذَكَرُوهُ مِنْ الْكَرَاهَةِ بِظَاهِرٍ … عَلَى الْمَنْعِ » (569/434) suit « وَكَذَلِكَ، قَالَ الشَّبِيبِيُّ فِي شَرْحِ الرِّسَالَةِ: » ; elle peut être d'al-Shabībī ou d'al-Ḥaṭṭāb. Al-Dasūqī la donne à « ح » (« كَمَا قَالَ ح ») : lue comme celle d'al-Ḥaṭṭāb.",
      "Muʿtamad du degré non tranché : al-Dasūqī donne les deux lectures.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 195 (Shamela 21604, page 194)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-17a",
    kitab: "sal", bab: "01", fasl: "02", ordre: 17,
    titre: "… pubère : l'adhān de l'enfant",
    titre_ar: "وَبُلُوغٍ",
    objectif: "Savoir que l'adhān de l'enfant doué de discernement ne compte pas, sauf s'il se fonde sur un adulte, et connaître les quatre avis.",
    matn: "وَبُلُوغٍ",
    regle_pratique: "L'adhān d'un enfant, même doué de discernement, ne compte pas, même s'il n'y a personne d'autre ; il compte s'il se fonde sur un adulte pour l'adhān ou pour l'entrée du temps, et l'enfant peut faire l'adhān pour lui-même.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "L'adhān de l'enfant seul ne compte pas ; celui de l'enfant qui suit un adulte compte (al-Dardīr ; al-Lakhmī selon Ibn ʿArafa)."
    },
    explication: "« ظَاهِرُهُ أَنَّ أَذَانَ الصَّبِيِّ الْمُمَيِّزِ لَا يَصِحُّ وَلَوْ لَمْ يُوجَدْ غَيْرُهُ وَهَذَا مَذْهَبُ الْمُدَوَّنَةِ ». Ibn ʿArafa donne quatre avis : « وَفِي صِحَّتِهِ مِنْ الصَّبِيِّ الْمُمَيِّزِ ثَالِثُهَا إنْ لَمْ يُوجَدْ غَيْرُهُ، وَرَابِعُهَا إنْ كَانَ ضَابِطًا تَابِعًا لِبَالِغٍ » : valable (riwāya d'Abū l-Faraj), non valable (la Mudawwana), valable s'il n'y a personne d'autre (riwāya d'Ashhab), valable s'il est sûr et suit un adulte (al-Lakhmī).\n\nAl-Ḥaṭṭāb démêle la question avec Ibn Rāshid : si l'enfant est l'un des muezzins, « فَلَا يَنْبَغِي أَنْ يُخْتَلَفَ فِي الْجَوَازِ » ; s'il est celui qui fixe le temps et sur qui l'on se fonde, « فَلَا يَنْبَغِي أَنْ يُخْتَلَفَ فِي الْمَنْعِ », car l'information exige un homme digne de foi. Aṭ-Ṭirāz permet à l'enfant de faire l'adhān pour lui-même ; on le lui demande pour l'habituer. La divergence ne vaut donc que pour le cas où cela a eu lieu : « وَإِنَّمَا يَنْبَغِي أَنْ يَكُونَ مَحِلُّ الْخِلَافِ إذَا وَقَعَ ذَلِكَ ».\n\nIbn Bashīr ne donne que la réprobation et la permission ; le Mukhtaṣar d'al-Waqār : « وَيُكْرَهُ أَذَانُ مَنْ لَمْ يَبْلُغْ الْحُلُمَ ».\n\nAl-Dardīr : « (وَبُلُوغٍ) فَلَا يَصِحُّ مِنْ صَبِيٍّ مُمَيِّزٍ إلَّا أَنْ يَعْتَمِدَ فِيهِ أَوْ فِي دُخُولِ الْوَقْتِ عَلَى بَالِغٍ ».",
    aqwal: [
      { auteur: "La Mudawwana", avis: "L'adhān de l'enfant doué de discernement ne compte pas, même s'il n'y a personne d'autre.", statut: "non_precise" },
      { auteur: "Riwāya d'Abū l-Faraj (al-Ḥāwī)", avis: "Il compte dans tous les cas.", statut: "qawl" },
      { auteur: "Riwāya d'Ashhab (par Ibn ʿArafa) ; al-ʿUtbiyya (par Ibn Yūnus)", avis: "Il compte s'il n'y a personne d'autre (avec des femmes, en un lieu sans homme).", statut: "qawl" },
      { auteur: "Al-Lakhmī (par Ibn ʿArafa)", avis: "Il compte s'il est sûr et suit un adulte.", statut: "non_precise" },
      { auteur: "Ibn Bashīr ; Mukhtaṣar al-Waqār", avis: "Seulement déconseillé (Ibn Bashīr : déconseillé ou permis).", statut: "qawl" }
    ],
    muatamad: "Confirmé par al-Dardīr : « فَلَا يَصِحُّ مِنْ صَبِيٍّ مُمَيِّزٍ إلَّا أَنْ يَعْتَمِدَ فِيهِ أَوْ فِي دُخُولِ الْوَقْتِ عَلَى بَالِغٍ » ; al-Dasūqī : « أَيْ وَلَوْ لَمْ يُوجَدْ غَيْرُهُ ».",
    tarjih_hattab: "Al-Ḥaṭṭāb fixe où porte la divergence : « وَبِهَذَا يَتَحَرَّرُ الْكَلَامُ فِي هَذِهِ الْمَسْأَلَةِ » ; l'avis d'al-Lakhmī « لَا يَنْبَغِي أَنْ يُخْتَلَفَ فِيهِ ».",
    tanbihat: [
      "Al-Fākihānī range la puberté parmi les qualités de perfection du muezzin, sans divergence ; al-Ḥaṭṭāb le concilie avec les autres comme pour l'honorabilité (sal-01-02-17b)."
    ],
    divergences: [
      "Concordance — l'enfant qui suit un adulte. Al-Ḥaṭṭāb (al-Lakhmī, Ibn Rāshid) et al-Dardīr (« إلَّا أَنْ يَعْتَمِدَ … عَلَى بَالِغٍ »).",
      "Complément — l'obligation collective. Al-Dasūqī : « وَظَاهِرُهُ أَنَّهُ يَسْقُطُ بِهِ فَرْضُ الْكِفَايَةِ عَنْ أَهْلِ الْبَلَدِ الْمُكَلَّفِينَ بِهِ فَتَأَمَّلْ » ; al-Ḥaṭṭāb pose la même question sans la trancher."
    ],
    exemple: "Dans une mosquée, le muezzin adulte fixe le temps et fait l'adhān ; un garçon de dix ans, qui le connaît bien, fait l'adhān après lui : cela compte, car il suit un adulte. Mais si, dans un hameau, le seul à faire l'adhān est cet enfant, sans adulte sur qui se fonder, son adhān ne compte pas selon la Mudawwana et al-Dardīr.",
    erreurs_frequentes: [
      "Croire que l'adhān d'un enfant ne compte jamais, même quand il suit un muezzin adulte.",
      "Confier à un enfant la responsabilité de dire l'entrée du temps."
    ],
    termes: [
      { ar: "بُلُوغ", translit: "bouloûgh", def: "Puberté : l'âge où l'on devient responsable des obligations." }
    ],
    quiz: [
      { q: "Selon la Mudawwana, l'adhān d'un enfant doué de discernement, seul :", choix: ["Compte toujours", "Ne compte pas, même s'il n'y a personne d'autre", "Compte s'il est avec des femmes", "Compte seulement en voyage"], bonne: 1, explication: "« لَا يَصِحُّ وَلَوْ لَمْ يُوجَدْ غَيْرُهُ وَهَذَا مَذْهَبُ الْمُدَوَّنَةِ »." },
      { q: "Selon al-Dardīr, quand l'adhān de l'enfant compte-t-il ?", choix: ["Jamais", "Toujours", "Le vendredi seulement", "S'il se fonde sur un adulte, pour l'adhān ou pour le temps"], bonne: 3, explication: "« إلَّا أَنْ يَعْتَمِدَ فِيهِ أَوْ فِي دُخُولِ الْوَقْتِ عَلَى بَالِغٍ »." },
      { q: "Selon Ibn Rāshid, sur quoi ne devrait-il y avoir aucune divergence ?", choix: ["Sur l'interdiction de faire de l'enfant celui qui fixe le temps", "Sur la validité de l'adhān de l'enfant seul", "Sur l'obligation de l'adhān pour l'enfant", "Sur l'adhān de l'enfant pour les fêtes"], bonne: 0, explication: "« فَلَا يَنْبَغِي أَنْ يُخْتَلَفَ فِي الْمَنْعِ » : l'information exige un homme digne de foi." },
      { q: "Mise en situation : un garçon de onze ans, en voyage, prie seul. Peut-il faire l'adhān pour lui-même ?", choix: ["Non, c'est interdit", "Seulement s'il a un adulte avec lui", "Oui : aṭ-Ṭirāz le permet, et on le lui demande pour l'habituer", "Seulement en Ramaḍān"], bonne: 2, explication: "Aṭ-Ṭirāz : « بِأَنَّهُ يَجُوزُ لِلصَّبِيِّ أَنْ يُؤَذِّنَ لِنَفْسِهِ »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "435-436" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 195 (Shamela 21604, page 194)."
    ],
    verification: "verifie"
  },
  {
    id: "sal-01-02-17b",
    kitab: "sal", bab: "01", fasl: "02", ordre: 17,
    titre: "Le muezzin digne de foi et connaisseur des temps ; l'esclave ; la iqāma",
    titre_ar: "وَبُلُوغٍ",
    objectif: "Savoir que le muezzin sur qui l'on se fonde doit être digne de foi et connaître les temps, que la liberté n'est pas exigée, et quelles conditions valent pour la iqāma.",
    matn: "وَبُلُوغٍ",
    regle_pratique: "Celui que l'on charge de l'adhān, et sur qui l'on se fonde pour l'entrée du temps, doit être digne de foi et connaître les temps ; l'esclave peut faire l'adhān ; et celui qui fait la iqāma pour un groupe d'adultes doit être un homme pubère, l'enfant faisant la iqāma pour sa propre prière.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le texte distingue : il faut choisir un muezzin digne de foi et connaisseur des temps ; s'il ne l'est pas et a déjà fait l'adhān, celui-ci reste valable (al-Fākihānī, conciliation d'al-Ḥaṭṭāb), mais Ibn Muḥriz dit qu'on ne le suit pas."
    },
    explication: "Premier tanbīh : l'honorabilité (عَدَالَة) et la connaissance des temps. Ibn ʿArafa : « وَيَجِبُ كَوْنُهُ عَدْلًا عَالِمًا بِالْوَقْتِ إنْ اُقْتُدِيَ بِهِ » ; al-Fākihānī n'en fait que des qualités de perfection. Al-Ḥaṭṭāb concilie : c'est obligatoire au départ, dans le choix du muezzin ; mais l'adhān d'un autre reste valable s'il a eu lieu. Al-Jawāhir : « وَلْيَكُنْ عَدْلًا عَارِفًا بِالْأَوْقَاتِ لِتَقَلُّدِهِ عُهْدَتَهَا » ; al-Ḥaṭṭāb : « وَلَا إشْكَالَ فِي وُجُوبِ ذَلِكَ ابْتِدَاءً ». As-Suyūrī (par al-Burzulī) : on doit confier les temps à quelqu'un de sûr qui les connaît, et punir ceux qui devancent l'heure. Ibn Muḥriz : « لَا يَجُوزُ تَقْلِيدُهُ، وَمَنْ صَلَّى بِتَقْلِيدِهِ لَمْ تُجْزِهِ صَلَاتُهُ ».\n\nDeuxième : la liberté. Yūsuf ibn ʿUmar la comptait parmi les conditions de validité, mais « وَلَمْ يَشْتَرِطْ أَحَدٌ فِي الْمُؤَذِّنِ الْحُرِّيَّةَ، فَيَصِحُّ أَذَانُ الْعَبْدِ ».\n\nTroisième : la iqāma. Ibn ʿAbd as-Salām dit que les conditions de l'adhān, sauf le sexe masculin, valent pour la iqāma, d'après la Mudawwana. Al-Ḥaṭṭāb ne le trouve pas dans la Mudawwana, dont le texte est : « وَلَا يُؤَذِّنُ وَلَا يَؤُمُّ إلَّا مَنْ احْتَلَمَ ». Il conclut, d'après al-ʿUtbiyya et al-Majmūʿa : « فَعُلِمَ مِنْ هَذَا أَنَّهُ يَشْتَرِطُ فِي الْمُقِيمِ لِلْجَمَاعَةِ الْبَالِغِينَ أَنْ يَكُونَ ذَكَرًا بَالِغًا، وَأَمَّا إذَا صَلَّى الصَّبِيُّ لِنَفْسِهِ فَإِنَّهُ يُقِيمُ ».",
    aqwal: [
      { auteur: "Ibn ʿArafa ; al-Jawāhir ; al-ʿUmda ; al-Madkhal", avis: "Le muezzin dont on suit l'adhān doit être digne de foi et connaître les temps.", statut: "non_precise" },
      { auteur: "Al-Fākihānī (cité par al-Ḥaṭṭāb)", avis: "Ce sont des qualités de perfection : sans elles, l'adhān reste valable.", statut: "non_precise" },
      { auteur: "Ibn Muḥriz (par al-Burzulī)", avis: "On ne suit pas celui qui ne connaît pas les temps ; la prière faite sur sa foi ne compte pas.", statut: "qawl" },
      { auteur: "Yūsuf ibn ʿUmar", avis: "La liberté est une condition de validité.", statut: "qawl" },
      { auteur: "Ibn ʿAbd as-Salām ; Ibn ʿArafa (d'après la Mudawwana, selon eux)", avis: "Les conditions de l'adhān, sauf le sexe masculin, valent pour la iqāma.", statut: "qawl" }
    ],
    muatamad: "Confirmé en partie : al-Dasūqī tient l'honorabilité du muezzin pour nécessaire à cause de l'information qu'il donne : « أَنَّ الْمُؤَذِّنَ مُخَبَّرٌ فَلَا بُدَّ مِنْ عَدَالَتِهِ لِأَجْلِ أَنْ يُقْبَلَ خَبَرُهُ ». La liberté et la iqāma ne sont pas traitées dans les pages croisées : non confirmé sur ces deux points.",
    tarjih_hattab: "Al-Ḥaṭṭāb concilie Ibn ʿArafa et al-Fākihānī (obligatoire au départ, valable s'il a eu lieu) et corrige la référence d'Ibn ʿAbd as-Salām à la Mudawwana : « وَلَمْ أَرَ مَا ذَكَرَاهُ عَنْ الْمُدَوَّنَةِ فِيهَا ».",
    tanbihat: [
      "La Mudawwana (al-Umm) donne la raison : « لِأَنَّ الْمُؤَذِّنَ إمَامٌ وَلَا يَكُونُ مَنْ لَمْ يَحْتَلِمْ إمَامًا ».",
      "An-Nawādir préfère l'adhān de l'esclave à celui du Bédouin et de l'enfant né hors mariage (annoncé pour plus loin)."
    ],
    divergences: [
      "Concordance — l'honorabilité. Al-Ḥaṭṭāb (Ibn ʿArafa, al-Jawāhir) : obligatoire au départ. Al-Dasūqī : « فَلَا بُدَّ مِنْ عَدَالَتِهِ لِأَجْلِ أَنْ يُقْبَلَ خَبَرُهُ »."
    ],
    exemple: "Une association qui ouvre une salle de prière choisit comme muezzin un homme connu pour sa droiture et qui sait reconnaître les temps. Un esclave pourrait l'être. Le soir, un garçon qui prie seul chez lui fait la iqāma pour sa propre prière ; mais pour le groupe d'adultes, c'est un homme pubère qui la fait.",
    erreurs_frequentes: [
      "Confier l'annonce des temps à quelqu'un qui ne les connaît pas ou n'est pas sûr.",
      "Croire qu'un esclave ne peut pas faire l'adhān.",
      "Croire que l'enfant peut faire la iqāma pour un groupe d'adultes."
    ],
    termes: [
      { ar: "عَدَالَة", translit: "ʿadâla", def: "Intégrité : qualité du témoin digne de foi." },
      { ar: "حُرِّيَّة", translit: "hourriyya", def: "Liberté : le fait de ne pas être esclave ; elle n'est pas exigée du muezzin." }
    ],
    quiz: [
      { q: "Selon Ibn ʿArafa, le muezzin dont on suit l'adhān doit être :", choix: ["Digne de foi et connaisseur des temps", "Libre et riche", "Imam de la mosquée", "Âgé de plus de quarante ans"], bonne: 0, explication: "« وَيَجِبُ كَوْنُهُ عَدْلًا عَالِمًا بِالْوَقْتِ إنْ اُقْتُدِيَ بِهِ »." },
      { q: "L'esclave peut-il faire l'adhān ?", choix: ["Non, jamais", "Seulement avec l'accord du juge", "Oui : personne n'exige la liberté du muezzin", "Seulement pour le ṣubḥ"], bonne: 2, explication: "« وَلَمْ يَشْتَرِطْ أَحَدٌ فِي الْمُؤَذِّنِ الْحُرِّيَّةَ، فَيَصِحُّ أَذَانُ الْعَبْدِ »." },
      { q: "Selon Ibn Muḥriz, celui qui prie en se fiant à un muezzin qui ne connaît pas les temps :", choix: ["A bien fait", "Doit refaire l'adhān", "Doit prier deux fois", "N'est pas quitte de sa prière"], bonne: 3, explication: "« وَمَنْ صَلَّى بِتَقْلِيدِهِ لَمْ تُجْزِهِ صَلَاتُهُ »." },
      { q: "Mise en situation : un garçon de douze ans veut faire la iqāma pour un groupe d'adultes. Selon la conclusion d'al-Ḥaṭṭāb :", choix: ["Il le peut, comme pour l'adhān", "Non : celui qui fait la iqāma pour des adultes doit être un homme pubère", "Il le peut s'il a une belle voix", "Il le peut si l'imam est d'accord"], bonne: 1, explication: "« يَشْتَرِطُ فِي الْمُقِيمِ لِلْجَمَاعَةِ الْبَالِغِينَ أَنْ يَكُونَ ذَكَرًا بَالِغًا »." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 1, pages: "436" },
    alertes: [
      "Qualification : le champ hukm porte « wajib » pour le choix d'un muezzin digne de foi et connaisseur des temps ; la règle de la iqāma est une condition, celle de l'esclave une permission.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 195 (Shamela 21604, page 194)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-94 */
]);
