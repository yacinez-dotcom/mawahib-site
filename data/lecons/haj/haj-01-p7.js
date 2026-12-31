/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 7 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p6.js — haj-01-06 (les sept tours de la Kaʿba, et les sept trajets), à partir de la fiche 16.
   v1.0 : unité 376 — haj-01-06-16 à -22 (Mawāhib, t. 3, p. 79–84 ; al-Dardīr / al-Dasūqī, t. 2, p. 33–34)
          (2026-12-31) ; n° 2280 à 2289 ; témoins : al-Kharashī et al-ʿAdawī (91/670–671), al-Mawwāq (21611/1166, 1170–1175),
          ʿUlaysh (21614/769–772), at-Tawḍīḥ (14442/1058–1059, 1066–1067, 1069–1070). */
App.data.ajouterFiches([
  /* Unité 376 — haj-01-06-16 à -22 : l'impureté vue après, le doute, les galeries, les tours de l'arrivée */
  {
    id: "haj-01-06-16",
    kitab: "haj", bab: "01", fasl: "06", ordre: 16,
    titre: "Il la découvre après : il refait seulement sa prière, si c'est tout récent",
    titre_ar: "وَأَعَادَ رَكْعَتَيْهِ بِالْقُرْبِ",
    objectif: "Savoir que faire si l'on découvre une impureté après ses tours et sa prière.",
    matn: "وَأَعَادَ رَكْعَتَيْهِ بِالْقُرْبِ",
    regle_pratique: "Tu as fini tes sept tours et les deux rakʿas, puis tu vois une impureté sur ton vêtement. Tes tours restent bons. Si c'est tout récent et que tu as gardé tes ablutions, il est recommandé de refaire les deux rakʿas, avec un vêtement propre.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Rien : les tours et la prière restent valables. Si du temps a passé, ou si l'on a perdu ses ablutions, on ne refait rien."
    },
    explication: "Tu respires : tout ne s'écroule pas. Tu ne savais pas, et tu avais fini. L'école compare cela à celui qui a prié, puis découvre une tache une fois l'heure de la prière passée : c'est derrière lui. Alors pourquoi refaire les deux rakʿas ? Parce que leur moment vient à peine de se refermer ; tant que tout est encore chaud, on peut soigner son travail. Aṣbagh, lui, trouve cela inutile : leur temps s'arrête au salut final. Et combien de temps dure ce « tout récent » ? Al-Ḥaṭṭāb a cherché une limite chez les savants. Il n'en a trouvé aucune.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Il refait seulement les deux rakʿas, si c'est récent et s'il a gardé ses ablutions. Khalīl précise : c'est recommandé.", statut: "non_precise" },
      { auteur: "Aṣbagh (par al-Ḥaṭṭāb)", avis: "Il ne les refait pas.", statut: "non_precise" },
      { auteur: "Ashhab (par at-Tawḍīḥ)", avis: "Il refait ses tours obligatoires et ses trajets si c'est récent ; sinon il offre une bête, sans obligation.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il refait « نَدْبًا », à titre recommandé, les deux rakʿas seulement, si c'est récent selon l'usage ; sinon il ne doit rien (al-Dardīr).",
    tarjih_hattab: "Faute de limite connue, al-Ḥaṭṭāb propose de juger « récent » comme pour celui qui a oublié une partie de ses tours : selon l'usage des gens.",
    tanbihat: [
      "S'il voit l'impureté après ses tours mais avant les deux rakʿas, il ne refait pas ses tours : il change de vêtement et prie (Ibn al-Qāsim, par at-Tawḍīḥ)."
    ],
    divergences: [],
    exemple: "Marcel plie son tissu pour s'asseoir, et la voit. Une tache, là, dans le dos. Du sang séché. « Depuis quand ? » demande-t-il à sa femme. « Comment veux-tu que je sache, je marchais devant ! » Il compte sur ses doigts : sept tours, deux rakʿas. Il se voit déjà tout refaire. Elle fouille dans son sac, sort l'autre tissu, bien plié. « Les tours, c'est fait. Change-toi, et refais juste ta prière. » « Juste ça ? » « Juste ça. Et c'est un conseil, même pas une dette. » Marcel la regarde. « Tu avais emporté le deuxième. » « Je te connais. »",
    erreurs_frequentes: [
      "Refaire ses sept tours pour une tache vue après coup.",
      "Se croire obligé de refaire sa prière le lendemain."
    ],
    termes: [
      { ar: "رَكْعَتَا الطَّوَافِ", translit: "rakʿatâ t-tawâf", def: "Les deux unités de prière que l'on fait après le ṭawâf." },
      { ar: "طَوَاف", translit: "ṭawâf", def: "Les sept tours que l'on fait autour de la Kaʿba." }
    ],
    quiz: [
      { q: "Tu découvres une impureté juste après tes tours et ta prière. Que refais-tu ?", choix: ["Mes sept tours et ma prière", "Mes sept tours seulement", "Les deux rakʿas seulement, et c'est recommandé", "Rien n'est valable : je recommence tout"], bonne: 2, explication: "« يُعِيدُ الرَّكْعَتَيْنِ فَقَطْ إنْ كَانَ قَرِيبًا » (al-Ḥaṭṭāb)." },
      { q: "Et si tu t'en aperçois longtemps après ?", choix: ["Tu ne refais rien", "Tu refais tout", "Tu sacrifies une bête", "Tu jeûnes trois jours"], bonne: 0, explication: "« فَإِنْ طَالَ، أَوْ انْتَقَضَ وُضُوءُهُ فَلَا شَيْءَ عَلَيْهِ » (al-Dardīr)." },
      { q: "Mise en situation : Marcel vient de changer de tissu et s'apprête à refaire ses deux rakʿas. Son ami lui dit que ses sept tours sont perdus. A-t-il raison ?", choix: ["Oui", "Oui, mais seulement cinq tours", "Oui, sauf la nuit", "Non, les tours restent bons"], bonne: 3, explication: "« إذَا لَمْ يَذْكُرْ إلَّا بَعْدَ الْفَرَاغِ مِنْهُ فَلَا يُعِيدُ » (Ibn al-Qāsim, par at-Tawḍīḥ)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "79–80" },
    alertes: [
      "Al-Mawwāq rapporte d'al-Lakhmī que, sur la règle d'Ibn al-Qāsim, on ne refait pas les deux rakʿas, et donne l'autre avis à Ibn al-Mawwāz. Al-Ḥaṭṭāb, d'après Ibn Yoūnous et Ibn Rushd, l'attribue à Ibn al-Qāsim : nous suivons al-Ḥaṭṭāb.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 33 (Shamela 21604, page 583) ; témoins : al-Kharashī et al-ʿAdawī (91/670) ; al-Mawwāq (21611/1170–1171) ; ʿUlaysh (21614/769) ; at-Tawḍīḥ (14442/1066–1067)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-17",
    kitab: "haj", bab: "01", fasl: "06", ordre: 17,
    titre: "S'il ne sait plus combien de tours il a faits, il compte le plus petit nombre",
    titre_ar: "وَعَلَى الْأَقَلِّ إنْ شَكَّ",
    objectif: "Savoir combien de tours compter quand on ne sait plus.",
    matn: "وَعَلَى الْأَقَلِّ إنْ شَكَّ",
    regle_pratique: "Tu ne sais plus si tu as fait cinq ou six tours ? Compte cinq, le nombre dont tu es sûr, et continue. Si quelqu'un qui tourne avec toi te donne le compte, tu peux le croire. Et si tu doutes sans arrêt, compte le plus grand nombre.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Un tour dont on doute compte comme un tour manquant : il faut le faire, même si le doute vient après la fin."
    },
    explication: "Cinq ou six ? Entre les deux, une seule chose est certaine : tu en as fait cinq. L'école bâtit toujours sur ce qui est solide. Pour Mālik, douter d'un tour, c'est savoir qu'il manque. Mais deux portes de sortie sont ouvertes. La première s'appelle « ton voisin » : dans la prière, chacun compte pour soi, mais ici, la parole d'un compagnon de marche suffit. La seconde est pour les inquiets, ceux qui doutent de tout, tout le temps. Pour eux, la règle se renverse : prends le plus grand nombre, et passe à autre chose. Al-Jazūlī appelle cela une épreuve ; son remède, ne plus l'écouter.",
    aqwal: [
      { auteur: "Mālik (al-Mouwaṭṭaʾ, par al-Ḥaṭṭāb)", avis: "Celui qui doute, même après ses deux rakʿas, complète d'après ce dont il est sûr, puis refait les deux rakʿas.", statut: "non_precise" },
      { auteur: "Mālik (par Ibn al-Qāsim, cité par al-Ḥaṭṭāb)", avis: "Il accepte que l'on croie deux hommes qui tournaient avec soi ; dans un autre récit, un seul.", statut: "non_precise" },
      { auteur: "al-Abharī (par al-Bājī, cité par al-Ḥaṭṭāb)", avis: "On ne devrait se fier qu'à sa propre certitude, comme dans la prière. Al-Dasūqī juge cet avis faible.", statut: "non_precise" },
      { auteur: "al-Bājī (par al-Ḥaṭṭāb)", avis: "Il se peut qu'un doute venu après la fin soit sans effet. Al-Ḥaṭṭāb : c'est une réflexion à lui, contraire au texte de Mālik.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « عَلَى الْأَقَلِّ إنْ شَكَّ », il compte le plus petit nombre, sauf celui qui doute sans cesse, qui compte le plus grand ; et il suit ce qu'un autre lui dit (al-Dardīr). Al-Dasūqī : à condition que cette personne tourne avec lui.",
    tarjih_hattab: "Al-Ḥaṭṭāb précise que la règle ne vaut pas pour celui qui doute sans cesse : lui n'y prête pas attention.",
    tanbihat: [
      "Celui qui doute une fois rentré dans son pays revient compléter, comme s'il en était sûr (al-Mawwāziyya, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "ʿAbd al-Bāqī accepte la parole de quelqu'un qui ne tournait pas avec toi. Al-Bannānī et al-Dasūqī le corrigent : il doit avoir tourné avec toi."
    ],
    exemple: "« Six », dit Pierrette. « Cinq », dit Yvette. Elles s'arrêtent, se font bousculer, repartent. « On était à six quand le monsieur au parapluie est passé. » « Il est passé deux fois, ton monsieur. » Pierrette ouvre la bouche, la referme. C'est vrai, ça. Il est passé deux fois. « Cinq, alors ? » « Cinq. » Un tour de plus sur des pieds de soixante-dix ans, ce n'est pas rien. Yvette lui prend le bras. « Et si on en avait fait six ? » « Alors on en aura fait huit », dit Pierrette. Et, tout bas : « Je ne m'en plains pas, tu sais. »",
    erreurs_frequentes: [
      "Prendre le plus grand nombre parce qu'on est fatigué.",
      "Recommencer tout depuis le début au moindre doute."
    ],
    termes: [
      { ar: "شَكّ", translit: "chakk", def: "Doute : les deux possibilités se valent." },
      { ar: "مُسْتَنْكِح", translit: "moustankih", def: "Chronique : ce qui revient sans cesse et domine la personne (au moins une fois par jour)." },
      { ar: "شَوْط", translit: "chawt", def: "Un tour complet de la Kaʿba, ou un trajet entre Ṣafā et Marwa." }
    ],
    quiz: [
      { q: "Quatre tours ou cinq ? Tu ne sais plus. Combien en comptes-tu ?", choix: ["Cinq", "Quatre", "Aucun", "Quatre et demi"], bonne: 1, explication: "« يَبْنِي عَلَى الْأَقَلِّ » (Mālik, par al-Ḥaṭṭāb)." },
      { q: "Et celui qui doute sans arrêt, à chaque fois ?", choix: ["Il recommence toujours", "Il compte zéro", "Il compte le plus grand nombre et n'y pense plus", "Il paie quelqu'un pour compter"], bonne: 2, explication: "« إنْ لَمْ يَكُنْ مُسْتَنْكِحًا، وَإِلَّا بَنَى عَلَى الْأَكْثَرِ » (al-Dardīr)." },
      { q: "Mise en situation : Pierrette hésite entre cinq et six. Le mari d'Yvette, qui tourne avec elles depuis le début, assure qu'elles en ont fait six. Peut-elle le croire ?", choix: ["Oui", "Non, jamais", "Seulement s'ils sont quatre", "Seulement s'il jure"], bonne: 0, explication: "« وَيَعْمَلُ بِإِخْبَارِ غَيْرِهِ وَلَوْ وَاحِدًا » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "80" },
    alertes: [
      "Texte de Mawāhib (569/1189) : « فَلِيُعِدْ فَلْيُتِمَّ طَوَافَهُ » (« qu'il refasse, puis complète ses tours ») ; lire « فَلْيَعُدْ », « qu'il revienne et complète » : on ne complète pas ce que l'on vient de refaire (n° 2280). Le sens change.",
      "Texte de Mawāhib (569/1189) : « فَإِنْ اسْتَنْكَحَهُ قَلِيلُهُ عَنْهُ » (« s'il doute sans cesse, un peu de lui ») ; lire « فَلْيَلْهُ عَنْهُ », « qu'il n'y prête pas attention », d'après la suite (n° 2281). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 33 (Shamela 21604, page 583) ; témoins : al-Kharashī et al-ʿAdawī (91/670) ; al-Mawwāq (21611/1171–1172) ; ʿUlaysh (21614/770) ; at-Tawḍīḥ (14442/1070)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-18",
    kitab: "haj", bab: "01", fasl: "06", ordre: 18,
    titre: "Tourner sous les galeries, quand il y a foule",
    titre_ar: "وَجَازَ بِسَقَائِفَ لِزَحْمَةٍ وَإِلَّا أَعَادَ وَلَمْ يَرْجِعْ لَهُ وَلَا دَمَ",
    objectif: "Savoir si l'on peut faire ses tours loin de la Kaʿba, sous les galeries.",
    matn: "وَجَازَ بِسَقَائِفَ لِزَحْمَةٍ وَإِلَّا أَعَادَ وَلَمْ يَرْجِعْ لَهُ وَلَا دَمَ",
    regle_pratique: "Fais tes tours dans l'espace ouvert autour de la Kaʿba. Les anciennes galeries de la mosquée étaient permises seulement quand la foule allait jusque-là. Tourner dessous pour fuir la chaleur ne suffit pas : on recommence tant que l'on est à La Mecque ; rentré chez soi, on doit une bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Sans foule, on refait ses tours tant que l'on est à La Mecque ou tout près. Rentré chez soi, on ne revient pas, mais on doit une bête."
    },
    explication: "Pourquoi la foule change-t-elle tout ? Parce que la foule fait un pont. Quand les gens se touchent, de la Kaʿba jusqu'aux colonnes, le dernier fait encore partie du même cercle, comme les rangs du vendredi qui débordent dans la rue. Sans foule, tu es seul derrière tes colonnes, et le cercle s'est défait. Mais attention aux dates ! Khalīl parle des galeries de son temps. Al-Dardīr, plus tard, prévient que celles de son époque avaient été ajoutées hors de l'ancienne mosquée : pas de tours là, même avec la foule. Et al-Ḥaṭṭāb n'a jamais entendu dire que la foule soit allée jusque-là.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb)", avis: "Pas de mal à tourner derrière Zamzam ou sous les galeries à cause de la foule ; sans foule, on recommence.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Sous les galeries, ce n'est pas valable, même avec la foule : c'est comme être dehors.", statut: "non_precise" },
      { auteur: "Ibn Abī Zayd (par al-Mawwāq)", avis: "Rentré chez lui, il ne revient pas.", statut: "non_precise" },
      { auteur: "Ibn Shabloūn (par al-Mawwāq)", avis: "Il revient, même de son pays.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Tourner derrière Zamzam ne gêne pas : le puits n'est que d'un seul côté.", statut: "non_precise" }
    ],
    muatamad: "Confirmé, sauf pour la bête : Khalīl écrit qu'il n'en doit pas, mais « الْمَذْهَبُ وُجُوبُهُ », l'école la rend obligatoire (al-Dardīr). Al-ʿAdawī dit de même.",
    tarjih_hattab: "Al-Ḥaṭṭāb trouve plus juste, lui aussi, que la bête soit due. Et il met derrière Zamzam au même rang que sous les galeries.",
    tanbihat: [
      "La foule se dégage pendant tes tours : tu finis les autres à l'endroit habituel (al-Dasūqī, d'après al-ʿAdawī).",
      "Une chaleur ou un froid extrêmes : al-ʿAdawī pense que c'est comme la foule. Al-Kharashī dit le contraire pour la chaleur et le froid en général."
    ],
    divergences: [
      "La bête : Khalīl dit non ; al-Ḥaṭṭāb, al-Dardīr et al-ʿAdawī disent oui."
    ],
    exemple: "Quarante-trois degrés. Fabrice regarde les colonnes, là-bas, et l'ombre dessous, bleue, délicieuse. « On tournerait très bien à l'ombre. » « Il n'y a personne, là-bas », dit Nadège. « Justement ! » « Justement. » Elle lui montre le cercle, en plein soleil, les gens coude à coude. « Si la foule va jusqu'aux colonnes, on ira aux colonnes. Là, on serait deux touristes sous un porche. » Fabrice soupire, mouille son mouchoir, le pose sur sa nuque. Au troisième tour, une main inconnue ouvre un parapluie au-dessus de leurs deux têtes, et ne dit rien.",
    erreurs_frequentes: [
      "Aller tourner sous les galeries pour être à l'ombre, sans foule.",
      "Appliquer aux bâtiments d'aujourd'hui ce que Khalīl dit des galeries de son temps."
    ],
    termes: [
      { ar: "سَقِيفَة", translit: "saqîfa", def: "Auvent, toiture couverte au-dessus d'un passage (pluriel سَقَائِف)." },
      { ar: "زَمْزَم", translit: "zamzam", def: "Puits de La Mecque ; son eau est une eau absolue." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Pourquoi la foule permettait-elle de tourner sous les galeries ?", choix: ["Parce qu'on y est mieux", "Parce qu'il y fait frais", "Parce qu'elles sont plus hautes", "Parce qu'elle relie tout le monde à la Kaʿba"], bonne: 3, explication: "« لِأَنَّ الزِّحَامَ يُصَيِّرُ الْجَمِيعَ مُتَّصِلًا بِالْبَيْتِ » (al-Dasūqī)." },
      { q: "Que dit al-Dardīr des galeries de son époque ?", choix: ["On peut toujours y tourner", "On y tourne le vendredi", "On ne peut pas y tourner, même s'il y a foule", "Elles sont réservées aux malades"], bonne: 2, explication: "« فَلَا يَجُوزُ الطَّوَافُ فِيهِ لِزَحْمَةٍ وَلَا غَيْرِهَا » (al-Dardīr)." },
      { q: "Mise en situation : un ami de Fabrice, avant de quitter La Mecque, avoue avoir fait ses tours sous les anciennes galeries, sans foule, pour l'ombre. Que doit-il faire ?", choix: ["Rien", "Les refaire, puisqu'il est encore là", "Une aumône", "Attendre l'an prochain"], bonne: 1, explication: "« أَعَادَ وُجُوبًا مَا دَامَ بِمَكَّةَ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "80–82" },
    alertes: [
      "Mawāhib écrit « وَإِلَّا عَادَ » (« sinon, il revient ») ; nous gardons « وَإِلَّا أَعَادَ », « sinon, il recommence » (n° 2146). Le sens change.",
      "Texte de Mawāhib (569/1190) : « فَلَا يُؤَثِّرُ فِي الْمَقَامِ » (« cela ne gêne pas dans le Maqām ») ; lire « كَالْمَقَامِ », « comme le Maqām », ainsi que l'écrit la suite de la même page (n° 2282). Le sens change.",
      "Texte d'at-Tawḍīḥ (14442/1070) : « شَهَّرَ الْمُصَنِّفُ الْإِجْزَاءَ » (« il a donné pour connu que c'est valable ») ; lire « عَدَمَ الْإِجْزَاءِ », « que ce n'est pas valable » (569/1190) (n° 2283). Le sens s'inverse.",
      "Texte de ʿUlaysh (21614/770) : « بِأَنْ طَافَ بِهَا الْحَرُّ » (« que la chaleur y a tourné ») ; lire « لِحَرٍّ », « à cause de la chaleur » (al-Kharashī, 91/670) (n° 2284). Le sens change.",
      "La mosquée a beaucoup changé depuis ces auteurs. Le texte ne dit rien de ses parties actuelles : cette fiche ne tranche pas pour elles.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 33 (Shamela 21604, page 583) ; témoins : al-Kharashī et al-ʿAdawī (91/670–671) ; al-Mawwāq (21611/1166, 1172–1173) ; ʿUlaysh (21614/770–771) ; at-Tawḍīḥ (14442/1069–1070)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-19",
    kitab: "haj", bab: "01", fasl: "06", ordre: 19,
    titre: "Les tours de l'arrivée sont obligatoires, et les trajets se font juste après, avant ʿArafa",
    titre_ar: "وَوَجَبَ كَالسَّعْيِ قَبْلَ عَرَفَةَ",
    objectif: "Savoir quoi faire en premier quand on arrive à La Mecque pour le pèlerinage.",
    matn: "وَوَجَبَ كَالسَّعْيِ قَبْلَ عَرَفَةَ",
    regle_pratique: "Tu arrives à La Mecque pour le pèlerinage : fais sept tours de la Kaʿba, puis les sept trajets entre Ṣafā et Marwa, avant de partir à ʿArafa. Ces tours de l'arrivée sont obligatoires, à certaines conditions (fiche 20). Les laisser volontairement coûte une bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une bête pour celui qui les a laissés volontairement, ou qui n'a pas fait ses trajets juste après. Rien pour celui qui a oublié. Le pèlerinage reste valable."
    },
    explication: "On n'entre pas chez quelqu'un sans le saluer. Ces tours sont ton bonjour à la Kaʿba. Certains auteurs les appellent « sunna » ; al-Ḥaṭṭāb y voit un mot un peu lâche : puisque les laisser coûte une bête, ils sont bel et bien obligatoires. Ne les confonds pas avec le grand tour, celui d'après ʿArafa. Le grand tour est un pilier : rien ne le remplace. Celui-ci est obligatoire, mais une bête le répare. Et on profite de l'élan pour faire tout de suite les trajets entre Ṣafā et Marwa. Ce sera fait. Au retour de ʿArafa, épuisé, tu te diras merci.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb)", avis: "Ces tours sont obligatoires.", statut: "mashhur" },
      { auteur: "ʿIyāḍ (par al-Mawwāq)", avis: "Pour celui qui n'est pas de La Mecque, c'est une sunna.", statut: "non_precise" },
      { auteur: "Avis cité par Ibn ʿAbd al-Barr (par at-Tawḍīḥ)", avis: "C'est un pilier, comme le grand tour.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Celui qui les a oubliés ne doit pas de bête.", statut: "mashhur" },
      { auteur: "Ibn al-Jallāb et al-Abharī (par al-Ḥaṭṭāb)", avis: "Même par oubli, il doit une bête.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « طَوَافُ الْقُدُومِ », les tours de l'arrivée, sont obligatoires, et les trajets doivent être faits avant ʿArafa (al-Dardīr). Il en dispense celui qui a oublié, si l'oubli a duré jusqu'à ʿArafa.",
    tarjih_hattab: "Pour al-Ḥaṭṭāb, la vérité est qu'ils sont obligatoires ; dire « sunna » est une facilité de langage.",
    tanbihat: [
      "Une femme qui a ses règles ou vient d'accoucher, ou une personne évanouie, n'y est pas tenue si cela dure jusqu'à ʿArafa (al-Dardīr)."
    ],
    divergences: [],
    exemple: "Il est deux heures du matin. Le car s'arrête, tout le monde dort debout. « L'hôtel », grogne Léon. Le guide a l'air d'accord. Mais Josette a déjà vu la lumière, au bout de la rue, blanche comme un matin. Elle ne dit rien. Elle marche. Léon râle, puis la suit, sa valise à la main. Ils tournent le dernier coin. Et là, d'un seul coup, elle est devant eux. La Kaʿba. Plus petite qu'à la télévision, plus grande que tout le reste. Léon pose sa valise. Il ne pense plus du tout à l'hôtel.",
    erreurs_frequentes: [
      "Partir directement à ʿArafa, alors qu'on a tout le temps.",
      "Croire que ces tours de l'arrivée remplacent le grand tour d'après ʿArafa."
    ],
    termes: [
      { ar: "طَوَافُ الْقُدُومِ", translit: "tawâfou l-qoudoûm", def: "Les tours de l'arrivée : les premiers sept tours de la Kaʿba, faits par celui qui arrive pour le pèlerinage." },
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." },
      { ar: "طَوَافُ الْإِفَاضَةِ", translit: "tawâfou l-ifâda", def: "Le grand tour : les sept tours obligatoires de la Kaʿba, après ʿArafa." }
    ],
    quiz: [
      { q: "Quelle est la différence entre les tours de l'arrivée et le grand tour ?", choix: ["Les premiers se réparent par une bête ; le grand tour est un pilier", "Il n'y en a pas", "Les premiers comptent trois tours", "Le grand tour est facultatif"], bonne: 0, explication: "« فَإِنَّ طَوَافَ الْإِفَاضَةِ رُكْنٌ، وَهَذَا وَاجِبٌ، وَلَيْسَ بِرُكْنٍ » (al-Ḥaṭṭāb)." },
      { q: "Quand fait-on les trajets entre Ṣafā et Marwa, pour celui qui a fait ces tours ?", choix: ["Un an plus tard", "Avant les tours", "Jamais", "Juste après, avant ʿArafa"], bonne: 3, explication: "« وَكَذَا يَجِبُ كَوْنُ السَّعْيِ قَبْلَ عَرَفَةَ » (al-Kharashī)." },
      { q: "Mise en situation : Léon et Josette ont une semaine devant eux. Leur voisin de car, dans le même cas, ne va pas à la Kaʿba, par paresse, et part droit à ʿArafa. Que doit-il ?", choix: ["Rien", "Tout refaire l'an prochain", "Une bête", "Sept jours de jeûne, et c'est tout"], bonne: 2, explication: "« فَإِنَّهُ بِمَنْزِلَةِ مَنْ تَرَكَ طَوَافَ الْقُدُومِ، وَيَجِبُ عَلَيْهِ الدَّمُ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "82" },
    alertes: [
      "Texte d'al-Dasūqī (21604/584) : « وَوَجَبَ الطَّوَافُ بِعَرَفَةَ » (« les tours sont obligatoires à ʿArafa ») ; lire « قَبْلَ عَرَفَةَ », « avant ʿArafa », comme le texte qu'il explique (n° 2285). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 33–34 (Shamela 21604, pages 583–584) ; témoins : al-Kharashī et al-ʿAdawī (91/671) ; al-Mawwāq (21611/1173) ; ʿUlaysh (21614/771) ; at-Tawḍīḥ (14442/1058)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-20",
    kitab: "haj", bab: "01", fasl: "06", ordre: 20,
    titre: "À trois conditions",
    titre_ar: "إنْ أَحْرَمَ مِنْ الْحِلِّ وَلَمْ يُرَاهَقْ وَلَمْ يُرْدِفْ بِحَرَمٍ",
    objectif: "Savoir qui doit faire les tours de l'arrivée.",
    matn: "إنْ أَحْرَمَ مِنْ الْحِلِّ وَلَمْ يُرَاهَقْ وَلَمْ يُرْدِفْ بِحَرَمٍ",
    regle_pratique: "Tu dois les tours de l'arrivée, avec les trajets juste après, si tu réponds oui à trois questions. T'es-tu mis en état de pèlerinage en dehors du territoire sacré ? As-tu le temps avant ʿArafa ? N'as-tu pas ajouté ton pèlerinage à une ʿoumra une fois déjà dans le territoire sacré ?",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "S'il manque une seule condition, on n'y est pas tenu, et l'on ne doit pas de bête."
    },
    explication: "Le mot « arrivée » explique presque tout. On salue quand on arrive. Celui qui habite La Mecque et se met en état de pèlerinage chez lui n'arrive de nulle part : pas de tours de l'arrivée. Mais qu'il sorte du territoire sacré, commence là-bas, et revienne : le voilà arrivant, comme toi. Même logique pour celui qui, déjà à La Mecque, ajoute un pèlerinage à sa ʿoumra. Reste le temps. Tu débarques la veille au soir, ʿArafa est demain, et manquer ʿArafa, c'est manquer tout le pèlerinage. Alors on ne discute pas : on file. La Kaʿba comprendra. Tu la retrouveras après.",
    aqwal: [
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "Tous ceux qui commencent hors du territoire sacré et ont le temps y sont tenus, qu'ils soient de La Mecque ou d'ailleurs.", statut: "non_precise" },
      { auteur: "Mālik (al-Mukhtaṣar, par al-Ḥaṭṭāb)", avis: "Arrivé le jour de ʿArafa, on peut remettre ses tours à plus tard. Arrivé la veille avec sa famille, aussi ; seul, on les fait.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par al-Mawwāq)", avis: "Aucune bête pour celui qui n'y est pas tenu.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « شُرُوطٌ ثَلَاثَةٌ », il y a trois conditions, pour ces tours comme pour le fait d'avancer les trajets (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb précise : pour l'habitant de La Mecque, il suffit de sortir du territoire sacré ; pas besoin d'aller jusqu'à l'un des lieux de départ fixés.",
    tanbihat: [
      "Celui qui réunit ʿoumra et pèlerinage dès le départ, hors du territoire sacré, a la même règle que celui qui fait le pèlerinage seul (al-Moudawwana, par al-Ḥaṭṭāb).",
      "Pressé par le temps, on peut quand même faire ses tours si l'on y arrive : c'est valable, et bien (voir fiche 22)."
    ],
    divergences: [],
    exemple: "Le voyage a pris dix-neuf heures de retard. Céline regarde sa montre, puis la foule devant les cars. ʿArafa, c'est aujourd'hui. « Et la Kaʿba ? On ne passe même pas la voir ? » Sa voix tremble un peu. Le guide, un grand monsieur calme, pose sa main sur le toit du car comme on flatte un cheval. « Madame, si vous manquez la Kaʿba ce matin, vous la verrez demain. Si vous manquez ʿArafa, c'est toute l'année. » Céline monte. Elle colle son front à la vitre. Au loin, entre deux tours, elle croit voir un minaret. « À demain », murmure-t-elle.",
    erreurs_frequentes: [
      "Risquer de manquer ʿArafa pour faire d'abord ses sept tours.",
      "Croire que l'habitant de La Mecque en est toujours dispensé."
    ],
    termes: [
      { ar: "طَوَافُ الْقُدُومِ", translit: "tawâfou l-qoudoûm", def: "Les tours de l'arrivée : les premiers sept tours de la Kaʿba, faits par celui qui arrive pour le pèlerinage." },
      { ar: "الْحَرَمُ", translit: "al-haram", def: "Le territoire sacré : La Mecque et la terre qui l'entoure, jusqu'à des limites fixées ; on n'y chasse pas." },
      { ar: "الْحِلُّ", translit: "al-hill", def: "Tout ce qui est au-delà du territoire sacré ; la chasse y est permise." },
      { ar: "رَاهَقَ", translit: "râhaqa", def: "Dans le pèlerinage : arriver si tard que l'on risque de manquer ʿArafa si l'on fait d'abord ses tours." },
      { ar: "إِرْدَافُ الْحَجِّ", translit: "irdâfou l-hajj", def: "Ajouter un pèlerinage à une ʿoumra que l'on a déjà commencée ; on réunit alors les deux." }
    ],
    quiz: [
      { q: "Un habitant de La Mecque commence son pèlerinage chez lui. Doit-il les tours de l'arrivée ?", choix: ["Oui, deux fois", "Non, il n'arrive de nulle part", "Oui, avec une bête", "Oui, la nuit"], bonne: 1, explication: "« لِكَوْنِهِ لَيْسَ بِقَادِمٍ » (at-Tawḍīḥ)." },
      { q: "Et s'il est sorti du territoire sacré pour commencer, puis est revenu à temps ?", choix: ["Il les doit", "Il ne les doit pas", "Il en fait la moitié", "Il choisit"], bonne: 0, explication: "« يُؤْمَرُ بِهِمَا كُلُّ مَنْ أَحْرَمَ مِنْ الْحِلِّ، وَهُوَ غَيْرُ مُرَاهِقٍ » (Ibn ʿAbd as-Salām, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Céline arrive le jour même de ʿArafa et a peur de le manquer. Que fait-elle ?", choix: ["Ses tours, quoi qu'il arrive", "Elle rentre chez elle", "Trois tours seulement", "Elle part à ʿArafa, sans devoir de bête"], bonne: 3, explication: "« فَإِنْ خَشِيَهُ خَرَجَ لِعَرَفَةَ وَتَرَكَهُ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "82–83" },
    alertes: [
      "Mawāhib ne donne que les premiers mots de ce texte ; al-Mawwāq écrit « بِحَرَامٍ ». Nous gardons le texte d'al-Dardīr (n° 2147).",
      "Texte de Mawāhib (569/1192) : l'avis « arrivé le jour de ʿArafa, j'aime qu'il attende… » n'a pas d'auteur ; d'après at-Tawḍīḥ (14442/1059), il est d'Ashhab (n° 2286).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 34 (Shamela 21604, page 584) ; témoins : al-Kharashī et al-ʿAdawī (91/671) ; al-Mawwāq (21611/1173–1174) ; ʿUlaysh (21614/771) ; at-Tawḍīḥ (14442/1058–1059)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-21",
    kitab: "haj", bab: "01", fasl: "06", ordre: 21,
    titre: "Sinon, on fait les trajets plus tard, après le grand tour qui suit ʿArafa",
    titre_ar: "وَإِلَّا سَعَى بَعْدَ الْإِفَاضَةِ",
    objectif: "Savoir quand faire ses trajets si l'on n'a pas fait les tours de l'arrivée.",
    matn: "وَإِلَّا سَعَى بَعْدَ الْإِفَاضَةِ",
    regle_pratique: "Tu n'étais pas tenu aux tours de l'arrivée ? Alors garde les sept trajets entre Ṣafā et Marwa pour plus tard : tu les feras après ʿArafa, juste à la suite du grand tour. Tu ne dois aucune bête pour cela.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Celui qui a fait ses trajets plus tôt les refait après le grand tour ; sinon, il doit une bête (fiche 22)."
    },
    explication: "Les trajets ne voyagent jamais seuls. Ils s'accrochent à des tours du pèlerinage, comme un wagon à une locomotive. Il n'y a que deux locomotives possibles : les tours de l'arrivée, avant ʿArafa, et le grand tour, après. Si la première n'est pas pour toi, le wagon attend la seconde. Voilà pourquoi celui qui habite La Mecque, celui qui a fait d'abord une ʿoumra, ou celui qui est arrivé trop tard, fait ses trajets au retour. Personne ne perd rien. Le compte est le même : sept tours, sept trajets. Seul le jour change.",
    aqwal: [
      { auteur: "Mālik (par at-Tawḍīḥ)", avis: "Il a demandé aux gens de La Mecque, et à tous ceux qui commencent leur pèlerinage depuis La Mecque, de faire leurs trajets après le grand tour.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd al-Barr, dans al-Kāfī (par al-Mawwāq)", avis: "Celui qui craint de manquer ʿArafa laisse tours et trajets ; il fera ses trajets juste après le grand tour.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il fait ses trajets « بَعْدَ الْإِفَاضَةِ », après le grand tour ; pas de tours de l'arrivée, « وَلَا دَمَ », et pas de bête (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Même règle pour celle qui a ses règles ou vient d'accoucher, et pour celui qui a oublié, si cela a duré jusqu'à ʿArafa (al-Dardīr)."
    ],
    divergences: [],
    exemple: "« Tout le groupe a déjà fait ses trajets, sauf nous », dit Blanche, assise sur son lit de camp. Elle a eu ses règles le jour de l'arrivée. Rose, sa sœur, est restée avec elle ; pas obligée, juste sœur. Dehors, on rit, on compare ses ampoules. « On va les faire toutes seules, après », reprend Blanche. Rose ne lève pas les yeux de ses lacets. « Après le grand tour. Quand il fera nuit. Quand les autres dormiront. » Elle tire sur la boucle. « Toi et moi, Ṣafā, Marwa. Personne pour nous dire d'aller plus vite. » Blanche se redresse un peu. « Vu comme ça... »",
    erreurs_frequentes: [
      "Faire ses trajets à l'avance, avant ʿArafa, quand on a commencé son pèlerinage à La Mecque.",
      "Oublier ses trajets après le grand tour, parce que les autres les ont déjà faits."
    ],
    termes: [
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." },
      { ar: "طَوَافُ الْإِفَاضَةِ", translit: "tawâfou l-ifâda", def: "Le grand tour : les sept tours obligatoires de la Kaʿba, après ʿArafa." },
      { ar: "رَاهَقَ", translit: "râhaqa", def: "Dans le pèlerinage : arriver si tard que l'on risque de manquer ʿArafa si l'on fait d'abord ses tours." }
    ],
    quiz: [
      { q: "Tu n'as pas fait les tours de l'arrivée, car tu n'y étais pas tenu. Quand fais-tu tes trajets ?", choix: ["Tout de suite, sans tours", "Jamais", "Après le grand tour", "À ʿArafa"], bonne: 2, explication: "« سَعَى بَعْدَ الْإِفَاضَةِ » (Khalīl)." },
      { q: "Pourquoi doit-on attendre le grand tour ?", choix: ["Parce qu'il fait moins chaud", "Parce que les trajets doivent suivre des tours du pèlerinage", "Parce que Ṣafā est fermée", "Parce que c'est plus joli"], bonne: 1, explication: "« يَجِبُ أَنْ يَكُونَ السَّعْيُ عَقِبَ أَحَدِ طَوَافِي الْحَجِّ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Blanche n'a pu faire ni ses tours de l'arrivée ni ses trajets, à cause de ses règles, qui ont duré jusqu'à ʿArafa. Doit-elle une bête ?", choix: ["Non", "Oui", "Oui, deux", "Oui, si elle est jeune"], bonne: 0, explication: "« وَلَا طَوَافَ قُدُومٍ عَلَيْهِ وَلَا دَمَ كَمَا لَا يَجِبُ عَلَى نَاسٍ وَحَائِضٍ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "83" },
    alertes: [
      "Rose est restée par amitié pour sa sœur : l'exemple ne dit pas qu'elle avait elle-même une dispense.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 34 (Shamela 21604, page 584) ; témoins : al-Kharashī et al-ʿAdawī (91/671) ; al-Mawwāq (21611/1174–1175) ; ʿUlaysh (21614/771) ; at-Tawḍīḥ (14442/1058–1059)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-06-22",
    kitab: "haj", bab: "01", fasl: "06", ordre: 22,
    titre: "Celui qui les a faits trop tôt et ne les refait pas sacrifie une bête",
    titre_ar: "وَإِلَّا فَدَمٌ إنْ قَدَّمَ وَلَمْ يُعِدْ",
    objectif: "Savoir que faire si l'on a fait ses trajets trop tôt.",
    matn: "وَإِلَّا فَدَمٌ إنْ قَدَّمَ وَلَمْ يُعِدْ",
    regle_pratique: "Tu as commencé ton pèlerinage à La Mecque, et tu as déjà fait tes trajets entre Ṣafā et Marwa avant ʿArafa ? Refais-les après le grand tour. Si tu es rentré chez toi sans les refaire, ils comptent quand même, mais tu dois une bête.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une bête, seulement si l'on est rentré sans avoir refait ses trajets après le grand tour."
    },
    explication: "Tu as voulu prendre de l'avance, et c'est humain : la place était vide, tu avais de l'énergie. Mais tu as accroché ton wagon à la mauvaise locomotive. Des tours faits en plus, pour le plaisir, ne sont pas des tours du pèlerinage. Rien n'est cassé pour autant. Tu es encore là ? Refais les trajets après le grand tour, et l'histoire est finie, sans bête. Tu es déjà chez toi ? Mālik dit que tes trajets te suffisent, avec une bête. Un seul échappe à tout cela : le retardataire qui, au pas de course, a réussi ses tours et ses trajets avant ʿArafa. Il en était dispensé ; il a fait mieux.",
    aqwal: [
      { auteur: "Mālik (al-Moudawwana, par al-Ḥaṭṭāb)", avis: "Celui qui est rentré sans les refaire : ses premiers trajets lui suffisent, et il doit une bête.", statut: "mashhur" },
      { auteur: "Mālik (par Ibn al-Qaṣṣār, cité par al-Ḥaṭṭāb)", avis: "Ses trajets lui suffisent. Al-Lakhmī penche pour cet avis.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "Celui qui était pressé et a tout fait quand même a fait ce qui était prévu pour lui à l'origine.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنْ أَعَادَهُ بَعْدَ الْإِفَاضَةِ فَلَا دَمَ عَلَيْهِ », s'il refait ses trajets après le grand tour, il ne doit pas de bête (al-Dardīr) ; sinon, une fois rentré, il en doit une.",
    tarjih_hattab: "La phrase de Khalīl semble viser aussi celui qui était pressé par le temps. Al-Ḥaṭṭāb corrige : lui n'a rien à refaire et ne doit rien.",
    tanbihat: [],
    divergences: [],
    exemple: "Les valises sont dans le couloir. « On a tout fait ? » demande Yvette, son carnet sur les genoux. Son frère coche dans le vide : « Tours, ʿArafa, cailloux, grand tour. Et les trajets, on les a faits le premier jour, tu te rappelles, il n'y avait personne ! » Yvette s'arrête d'écrire. « On a commencé notre pèlerinage à l'hôtel. Ici. À La Mecque. » « Et alors ? » « Alors on est partis trop tôt. » Il regarde les valises. Il regarde l'heure. Le car est dans quatre heures. « Sept trajets, ça se fait », dit-il en remettant ses sandales.",
    erreurs_frequentes: [
      "Faire ses trajets avant ʿArafa, après des tours en plus, « pour être tranquille ».",
      "Croire que le pèlerinage est perdu si l'on est rentré sans les refaire."
    ],
    termes: [
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." },
      { ar: "طَوَافُ الْإِفَاضَةِ", translit: "tawâfou l-ifâda", def: "Le grand tour : les sept tours obligatoires de la Kaʿba, après ʿArafa." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Tu as fait tes trajets trop tôt et tu es encore à La Mecque, après le grand tour. Que fais-tu ?", choix: ["Je paie une bête", "Je ne fais rien", "Je refais mes trajets", "Je refais tout le pèlerinage"], bonne: 2, explication: "« يُؤْمَرُ بِأَنْ يُعِيدَ السَّعْيَ إثْرَ طَوَافِ الْإِفَاضَةِ » (al-Ḥaṭṭāb)." },
      { q: "Tu es déjà rentré chez toi. Que dit Mālik ?", choix: ["Le pèlerinage est nul", "Il faut revenir", "C'est bon, sans rien devoir", "Les trajets suffisent, avec une bête"], bonne: 3, explication: "« رَأَيْتُ السَّعْيَ الْأَوَّلَ يُجْزِئُهُ، وَعَلَيْهِ الدَّمُ » (Mālik, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : un ami d'Yvette, venu de loin et arrivé la veille de ʿArafa, a couru et réussi ses tours de l'arrivée et ses trajets avant de partir. Doit-il les refaire ?", choix: ["Oui, tous", "Non : il a fait ce qui était prévu", "Oui, avec une bête", "Seulement un trajet"], bonne: 1, explication: "« لِأَنَّهُ أَتَى بِمَا هُوَ الْأَصْلُ فِي حَقِّهِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "83–84" },
    alertes: [
      "Mawāhib et al-Mawwāq écrivent « إنْ قَدِمَ وَلَمْ يَعُدْ » (« s'il arrive et ne revient pas ») ; nous gardons « إنْ قَدَّمَ وَلَمْ يُعِدْ », « s'il les a faits trop tôt et ne les refait pas » (n° 2148). Le sens change.",
      "Texte d'al-Dasūqī (21604/584) : « فِي قَوْلِهِ، وَإِلَّا قَدَّمَ » ; lire « وَإِلَّا فَدَمٌ », « sinon, une bête », les mots mêmes de Khalīl (al-Kharashī, 91/671) (n° 2287). Le sens change.",
      "Texte de Mawāhib (569/1193) : « سَعْيَهُ لِآخِرِ إفَاضَتِهِ » (« à la fin de son grand tour ») ; lire « لِإِثْرِ », « à la suite de son grand tour », d'après la suite (n° 2288). Le sens change.",
      "Texte d'al-Mawwāq (21611/1174) : « قَبْلَ خُرُوجِهِ مِنْ عَرَفَاتٍ » (« avant de sortir de ʿArafa ») ; lire « إلَى عَرَفَاتٍ », « avant de partir pour ʿArafa », d'après le cas décrit (n° 2289). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 34 (Shamela 21604, page 584) ; témoins : al-Kharashī et al-ʿAdawī (91/671) ; al-Mawwāq (21611/1174–1175) ; ʿUlaysh (21614/771–772) ; at-Tawḍīḥ (14442/1059)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-376 */
]);
