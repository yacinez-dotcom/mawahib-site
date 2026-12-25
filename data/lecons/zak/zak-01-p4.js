/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 4 — v1.3
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite et fin du faṣl zak-01-02 (la zakât des récoltes) et sa synthèse ; début du faṣl zak-01-03 (l'or et l'argent).
   v1.0 : unité 269 — zak-01-02-21 à -24c, la récolte vendue ou léguée, l'estimation des fruits sur l'arbre (Mawāhib, t. 2, p. 287–289 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 451–454) (2026-12-25) ; n° 1598 à 1600 ; témoins : al-Kharashī et al-ʿAdawī (91/527–529),
          al-Mawwāq (21611/847, 856–860), ʿUlaysh (21614/556–559), at-Tawḍīḥ (14442/822–823, 828–830, 835), Ibn ʿArafa (16968/480–481).
   v1.1 : unité 270 — zak-01-02-25 à -28b et zak-01-02-syn, estimations divergentes, désastre, surplus, qualité de ce que l'on donne
          (Mawāhib, t. 2, p. 289–290 ; al-Dardīr / al-Dasūqī, t. 1, p. 454–455) (2026-12-25) ; n° 1601 et 1602 ; témoins : al-Kharashī et
          al-ʿAdawī (91/530–531), al-Mawwāq (21611/859–861), ʿUlaysh (21614/559–561), at-Tawḍīḥ (14442/830–834), Ibn ʿArafa (16968/481–484).
   v1.2 : unité 272 — zak-01-03-01 à -06, le minimum, la part à donner, l'argent d'un enfant, les pièces légères ou mêlées (Mawāhib, t. 2,
          p. 290–295 ; al-Dardīr / al-Dasūqī, t. 1, p. 455–456) (2026-12-25) ; n° 1620 à 1622 ; témoins : al-Kharashī et al-ʿAdawī (91/531–533),
          al-Mawwāq (21611/861–865), ʿUlaysh (21614/561–563), at-Tawḍīḥ (14442/723), Ibn ʿArafa (16968/405–408).
   v1.3 : unité 273 — zak-01-03-06b à -12, la propriété, l'année, l'argent en dépôt, volé, enterré, perdu ou confié (Mawāhib, t. 2,
          p. 295–297 ; al-Dardīr / al-Dasūqī, t. 1, p. 456–458) (2026-12-25) ; n° 1623 et 1624 ; témoins : al-Kharashī et al-ʿAdawī
          (91/533–534), al-Mawwāq (21611/866–869), ʿUlaysh (21614/563–565). */
App.data.ajouterFiches([
  /* Unité 269 — zak-01-02-21 à -24c : la récolte vendue ou léguée, l'estimation des fruits sur l'arbre */
  {
    id: "zak-01-02-21",
    kitab: "zak", bab: "01", fasl: "02", ordre: 21,
    titre: "Une récolte vendue après ce moment : c'est le vendeur qui doit la zakât",
    titre_ar: "وَالزَّكَاةُ عَلَى الْبَائِعِ بَعْدَهُمَا",
    objectif: "Savoir qui donne la zakât quand on vend sa récolte.",
    matn: "وَالزَّكَاةُ عَلَى الْبَائِعِ بَعْدَهُمَا",
    regle_pratique: "Si tu vends ta récolte alors qu'elle est déjà mûre, c'est toi, le vendeur, qui en donnes la zakât, et non l'acheteur.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La zakât reste due par le vendeur jusqu'à ce qu'il la donne (Ibn Rushd, par al-Mawwāq)."
    },
    explication: "Tout se joue au moment de la maturité (fiche 19). Dès ce moment, la zakât est due, et elle est due par celui qui possède la récolte. S'il vend ensuite, sa dette ne part pas avec le blé. Al-Kharashī le dit avec une image : les pauvres sont déjà associés à cette récolte, pour un dixième ou un vingtième. Le vendeur a donc vendu une part qui n'était plus tout à fait à lui. Comment connaître la quantité, si l'acheteur a tout emporté ? On le lui demande, s'il est digne de confiance. Sinon, le vendeur estime, et ajoute un peu pour être sûr.",
    aqwal: [
      { auteur: "Mālik, transmis par Ibn al-Qāsim (par al-Mawwāq)", avis: "Le vendeur peut se fier à l'acheteur pour la quantité ; il donne ensuite la zakât.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَيُصَدَّقُ الْمُشْتَرِي فِي مَبْلَغِ مَا حَصَلَ فِيهِ إنْ كَانَ مَأْمُونًا وَإِلَّا تَحَرَّى الْبَائِعُ قَدْرَهُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le vendeur peut convenir que l'acheteur donnera la zakât. Il faut que cet acheteur soit sérieux, que l'on soit sûr qu'elle est due, et que l'on sache si c'est un dixième ou un vingtième (al-Lakhmī, dans Mawāhib).",
      "Le vendeur n'est pas obligé de prendre la zakât sur le grain vendu : il peut la donner avec un autre grain de la même sorte, même plus ancien. Mais il ne donne pas de l'orge pour du blé (al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Le blé de Fouad est mûr, encore sur pied. Il le vend à un meunier qu'il connaît bien. Après la moisson, le meunier lui dit : cinq cents sâʿ. Le champ n'a reçu que la pluie. Fouad donne cinquante sâʿ de blé.",
    erreurs_frequentes: [
      "Croire que la zakât suit la récolte et passe à l'acheteur.",
      "Se dire quitte parce que l'on n'a plus le grain chez soi."
    ],
    termes: [
      { ar: "إِفْرَاك", translit: "ifrâk", def: "Moment où le grain est formé, bon à manger, et n'a plus besoin d'eau." }
    ],
    quiz: [
      { q: "Tu vends ton orge déjà mûre. Qui doit la zakât ?", choix: ["L'acheteur", "Toi", "Vous deux, à moitié", "Personne"], bonne: 1, explication: "« فَالزَّكَاةُ وَاجِبَةٌ عَلَيْهِ حَتَّى يُؤَدِّيَهَا » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Pourquoi ?", choix: ["Le vendeur est plus riche", "L'acheteur a déjà payé", "La vente est annulée", "La zakât était due avant la vente"], bonne: 3, explication: "« لِأَنَّهُ بَاعَهُ بَعْدَ تَعَلُّقِ الزَّكَاةِ فِيهِ » (al-Kharashī)." },
      { q: "Mise en situation : tu ne fais pas confiance à l'acheteur pour te dire la quantité. Que fais-tu ?", choix: ["Tu l'estimes, avec une marge", "Tu ne donnes rien", "Tu donnes au hasard", "Tu attends qu'il paie"], bonne: 0, explication: "« فَعَلَيْهِ أَنْ يَتَوَخَّى قَدْرَهُ وَيَزِيدَ لِيَسْلَمَ » (al-Bayān, dans Mawāhib)." },
      { q: "Peut-on convenir que l'acheteur donnera la zakât ?", choix: ["Non, jamais", "Oui, avec n'importe qui", "Oui, s'il est digne de confiance", "Oui, s'il est pauvre"], bonne: 2, explication: "« إذَا كَانَ ثِقَةً لَا يُتَّهَمُ فِي إخْرَاجِهَا » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "287-288" },
    alertes: [
      "La vente d'un grain formé mais pas encore sec a ses propres règles, dans le livre de la vente ; la fiche ne parle que de la zakât.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 451 (Shamela 21604, page 450) ; témoins : al-Kharashī et al-ʿAdawī (91/527) ; al-Mawwāq (21611/857–858) ; ʿUlaysh (21614/556–557) ; at-Tawḍīḥ (14442/835)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-22",
    kitab: "zak", bab: "01", fasl: "02", ordre: 22,
    titre: "Si le vendeur n'a plus de quoi payer, on la prend à l'acheteur",
    titre_ar: "إلَّا أَنْ يُعْدِمَ فَعَلَى الْمُشْتَرِي",
    objectif: "Savoir ce qui se passe quand le vendeur n'a pas donné la zakât et n'a plus rien.",
    matn: "إلَّا أَنْ يُعْدِمَ فَعَلَى الْمُشْتَرِي",
    regle_pratique: "Si le vendeur n'a plus de quoi donner la zakât, on la prend à l'acheteur qui a encore la récolte, ou qui l'a consommée. L'acheteur réclame ensuite au vendeur la part du prix qui y correspond.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le vendeur devait la zakât. Il ne l'a pas donnée, et le voilà ruiné. Faut-il que les pauvres perdent leur part ? Ibn al-Qāsim répond non : leur part est encore dans le grain, chez l'acheteur. On la prend là. Mais l'acheteur paie à la place d'un autre. Il a donc le droit de se faire rembourser par le vendeur, dès que celui-ci le pourra. Il réclame la part du prix, et aussi la part des frais qu'il a faits pour cette récolte (Ibn Rushd). Si le grain a péri sans qu'il y soit pour rien, on ne lui demande pas la zakât. D'autres savants ne lui demandaient rien dans aucun cas : il a acheté dans les règles.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, al-Mudawwana (par al-Mawwāq)", avis: "On prend la zakât à l'acheteur, si le vendeur est démuni et que le grain est encore là.", statut: "mashhur" },
      { auteur: "Ashhab (dans at-Tawḍīḥ)", avis: "On ne demande rien à l'acheteur, car il avait le droit d'acheter. Saḥnūn et Ibn Rushd préfèrent cet avis.", statut: "qawl" },
      { auteur: "Al-Lakhmī (par al-Dasūqī)", avis: "Tout dépend du vendeur : s'il vendait pour donner la zakât, on ne demande rien à l'acheteur ; si l'on sait qu'il ne la donne pas, on la prend sur le grain.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « زَكَاتُهُ نِيَابَةً إنْ بَقِيَ الْمَبِيعُ بِعَيْنِهِ عِنْدَهُ أَوْ أَتْلَفَهُ هُوَ ثُمَّ يَرْجِعُ عَلَى الْبَائِعِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le grain détruit par une autre personne : on ne demande rien à l'acheteur, et le vendeur doit la zakât quand il en a les moyens (al-Dasūqī, ʿUlaysh)."
    ],
    divergences: [
      "Le grain détruit par une catastrophe naturelle : le vendeur doit la zakât quand il en a les moyens (al-Dardīr, ʿUlaysh) ; al-Dasūqī : personne ne la doit plus, car c'est une perte qui touche aussi les pauvres."
    ],
    exemple: "Rayan achète à son voisin quatre cents sâʿ de blé mûr, pour 2 000 euros. Le voisin fait faillite sans avoir donné la zakât. Le blé est toujours chez Rayan. Il donne quarante sâʿ, un dixième, puis réclame à son voisin un dixième du prix : 200 euros.",
    erreurs_frequentes: [
      "Demander la zakât à l'acheteur alors que le vendeur a de quoi la donner.",
      "Oublier que l'acheteur peut se retourner contre le vendeur."
    ],
    termes: [
      { ar: "مُعْدِم", translit: "mouʿdim", def: "Démuni : qui n'a pas de quoi rembourser." }
    ],
    quiz: [
      { q: "Quand prend-on la zakât à l'acheteur ?", choix: ["Quand le vendeur est démuni", "Toujours", "Quand le prix est élevé", "Quand le vendeur est en voyage"], bonne: 0, explication: "« إلَّا أَنْ يُعْدِمَ فَعَلَى الْمُشْتَرِي » (Khalīl)." },
      { q: "L'acheteur a payé la zakât à la place du vendeur. Que peut-il faire ?", choix: ["Annuler la vente", "Rien du tout", "Réclamer la part du prix", "La reprendre aux pauvres"], bonne: 2, explication: "« وَيَرْجِعُ عَلَى الْبَائِعِ بِمَا يَنُوبُ ذَلِكَ مِنْ الثَّمَنِ » (al-Ḥaṭṭāb)." },
      { q: "Quel est l'argument d'Ashhab ?", choix: ["Le grain n'était pas mûr", "L'acheteur est plus pauvre", "La zakât n'était pas due", "L'acheteur avait le droit d'acheter"], bonne: 3, explication: "« لَا شَيْءَ عَلَى الْمُبْتَاعِ؛ لِأَنَّ الْبَيْعَ كَانَ لَهُ جَائِزًا » (Ashhab, dans at-Tawḍīḥ)." },
      { q: "Mise en situation : tu as acheté du blé mûr, et le vendeur est ruiné. Un inconnu brûle le blé dans ton hangar. Te demande-t-on la zakât ?", choix: ["Oui, en entier", "Non", "Oui, à moitié", "Oui, à la récolte suivante"], bonne: 1, explication: "« أَوْ أَتْلَفَهُ أَجْنَبِيٌّ فَلَا يُزَكِّيهِ الْمُشْتَرِي » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "288" },
    alertes: [
      "Le statut « mashhûr » est pris de la note d'al-ʿAdawī (91/527), qui lit « عَلَى الْمَشْهُورِ » chez al-Kharashī ; le texte imprimé d'al-Kharashī ne porte pas ces mots.",
      "Texte : la même note attribue l'avis contraire à « ابْنُ الْقَاسِمِ » ; lire « أَشْهَبَ », comme at-Tawḍīḥ (14442/835) et al-Dasūqī (n° 1598). Ibn al-Jallāb inversait les deux noms, et at-Tawḍīḥ se demande si chacun n'a pas eu deux avis.",
      "Texte : al-Dasūqī (21604/451) porte « وَيَتَّبِعُ بِهَا الْبَهَائِمَ », « les bêtes » ; lecture proposée : « الْبَائِعَ », « le vendeur », d'après le sens (n° 1599).",
      "Le « ص » de Mawāhib et al-Kharashī vocalisent « يُعْدَمَ » (n° 1576).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 451–452 (Shamela 21604, pages 450–451) ; témoins : al-Kharashī et al-ʿAdawī (91/527) ; al-Mawwāq (21611/858) ; ʿUlaysh (21614/557) ; at-Tawḍīḥ (14442/835)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-22b",
    kitab: "zak", bab: "01", fasl: "02", ordre: 22,
    titre: "Une part de récolte léguée par testament : qui paie l'entretien ?",
    titre_ar: "وَالنَّفَقَةُ عَلَى الْمُوصَى لَهُ الْمُعَيَّنِ بِجُزْءٍ لَا الْمَسَاكِينِ أَوْ كَيْلٍ فَعَلَى الْمَيِّتِ",
    objectif: "Savoir qui paie les frais, et qui doit la zakât, sur une part de récolte laissée par testament.",
    matn: "وَالنَّفَقَةُ عَلَى الْمُوصَى لَهُ الْمُعَيَّنِ بِجُزْءٍ لَا الْمَسَاكِينِ أَوْ كَيْلٍ فَعَلَى الْمَيِّتِ",
    regle_pratique: "Si le défunt a laissé une fraction de sa récolte à une personne précise, comme un quart, c'est elle qui paie l'arrosage et l'entretien de sa part. S'il l'a laissée aux pauvres, ou s'il a fixé une quantité, les frais sont pris sur les biens du défunt.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Un homme meurt, son champ est encore en terre. Il a légué une partie de la récolte. D'ici la moisson, il faut arroser et désherber. Qui paie ? Cela dépend du legs. « Le quart de mon blé à Zayd » : dès la mort, Zayd possède ce quart. Il est associé aux héritiers, et peut s'occuper de sa part. Il en paie donc les frais. « Le quart de mon blé aux pauvres » : on ne sait pas encore à qui ce blé ira. Ils ne le reçoivent qu'une fois mûr. Le défunt paie, sur ce qu'il laisse. « Cinq wasq à Zayd » : en fixant une quantité, le défunt voulait que Zayd reçoive ces cinq wasq entiers. Le défunt paie encore.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Le légataire précis est comme un héritier : il partage les frais avec eux. Pour les pauvres, les frais sont pris sur les biens du défunt jusqu'à ce qu'ils reçoivent leur part.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَعَلَى الْمَيِّتِ) النَّفَقَةُ مِنْ ثُلُثِهِ فِي الْمَسَائِلِ الثَّلَاثِ » (al-Dardīr), pour les pauvres et pour une quantité fixée.",
    tarjih_hattab: null,
    tanbihat: [
      "Et la zakât de la part léguée ? Khalīl n'en parle pas ici ; al-Dardīr complète. Récolte mûre avant la mort : elle est prise sur les biens du défunt, dans tous les cas.",
      "Mort avant la maturité, fraction laissée à une personne précise : cette personne donne la zakât si sa part atteint cinq wasq, seule ou avec sa propre récolte.",
      "Mort avant la maturité, fraction laissée aux pauvres : on donne la zakât sur leur part si elle atteint cinq wasq en tout, même si chacun ne reçoit qu'un moudd, car ils comptent comme un seul propriétaire (al-Dasūqī).",
      "Mort avant la maturité, quantité fixée : la zakât est prise sur les biens du défunt (al-Dardīr, ʿUlaysh)."
    ],
    divergences: [
      "Al-Kharashī limite la règle au legs fait avant la maturité ; al-Dardīr et al-Ujhūrī l'étendent au legs fait après."
    ],
    exemple: "Avant de mourir, Hassan laisse un quart de sa vigne à son ami Tariq. Il reste deux mois avant la vendange. L'arrosage coûte 400 euros. Tariq en paie un quart : 100 euros. S'il avait laissé ce quart aux pauvres, ces 100 euros auraient été pris sur ses biens.",
    erreurs_frequentes: [
      "Faire payer aux pauvres l'entretien de ce qu'on leur a légué.",
      "Confondre une fraction (« le quart ») et une quantité (« cinq wasq »)."
    ],
    termes: [
      { ar: "مُوصًى لَهُ", translit: "moûsan lahou", def: "Légataire : celui à qui une personne laisse un bien par testament." }
    ],
    quiz: [
      { q: "Le défunt a laissé un tiers de son verger aux pauvres. Qui paie l'arrosage de ce tiers ?", choix: ["Les pauvres", "La mosquée", "Le premier qui passe", "On le prend sur les biens du défunt"], bonne: 3, explication: "« فَالنَّفَقَةُ عَلَيْهِ مِنْ مَالِ الْمَيِّتِ حَتَّى يَقْبِضُونَهُ » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Pourquoi le légataire précis d'une fraction paie-t-il ses frais ?", choix: ["Il est devenu associé", "Il est plus riche", "Il l'a promis", "Il habite plus près"], bonne: 0, explication: "« فَصَارَ شَرِيكًا » (al-Kharashī, al-Dasūqī)." },
      { q: "Mise en situation : ton oncle t'a légué cinq wasq de son blé, encore en terre. Qui paie l'entretien ?", choix: ["Toi", "On le prend sur les biens de ton oncle", "Les pauvres", "Toi et tes cousins, à parts égales"], bonne: 1, explication: "C'est une quantité fixée : « ذِكْرَ الْكَيْلِ قَرِينَةٌ عَلَى الْقِيَامِ بِالْمُؤْنَةِ مِنْ مَالِهِ » (al-ʿAdawī)." },
      { q: "La part laissée aux pauvres fait six wasq, partagés entre cent personnes. Donne-t-on la zakât dessus ?", choix: ["Non, chacun reçoit trop peu", "Non, les pauvres n'en doivent jamais", "Oui, ils comptent comme un seul", "Oui, si l'un d'eux travaille"], bonne: 2, explication: "« لِأَنَّهُمْ كَمَالِكٍ وَاحِدٍ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "288" },
    alertes: [
      "Segment absent du « ص » de Mawāhib, et non commenté par al-Ḥaṭṭāb : la fiche suit al-Dardīr et les témoins ; la référence est celle des segments voisins. Al-Dardīr imprime « لَا الْمَسَاكِينُ » (n° 1577).",
      "Les sommes de l'exemple sont de notre part.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 452 (Shamela 21604, page 451) ; témoins : al-Kharashī et al-ʿAdawī (91/527–528) ; al-Mawwāq (21611/856–858) ; ʿUlaysh (21614/557–558) ; at-Tawḍīḥ (14442/822–823)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-23",
    kitab: "zak", bab: "01", fasl: "02", ordre: 23,
    titre: "On n'estime sur l'arbre que les dattes et le raisin",
    titre_ar: "وَإِنَّمَا يُخْرَصُ التَّمْرُ وَالْعِنَبُ",
    objectif: "Comprendre ce qu'est l'estimation sur l'arbre, et à quoi elle s'applique.",
    matn: "وَإِنَّمَا يُخْرَصُ التَّمْرُ وَالْعِنَبُ",
    regle_pratique: "Seuls les dattes et le raisin sont estimés sur l'arbre, avant la cueillette. Pour les olives, le blé ou les légumes secs, on attend la récolte et on la mesure.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Sans estimation, on mesure la récolte une fois sèche ; si les fruits ne sèchent pas, on les mesure frais et l'on calcule ce qu'ils auraient donné (al-Dasūqī)."
    },
    explication: "Un connaisseur passe entre les palmiers. Il regarde les dattes sur l'arbre et dit : « une fois sèches, elles feront tant ». C'est le خَرْص (khars), l'estimation. Celui qui la fait s'appelle le خَارِص (khâris). À quoi bon, puisque l'on pourrait attendre la cueillette ? Parce que les dattes et le raisin se mangent frais. Le propriétaire veut en cueillir, en vendre, en offrir. L'estimation le libère : la part des pauvres est connue, il dispose du reste (al-Mudawwana). Le blé, lui, ne se mange guère avant d'être sec. D'autres ont donné une raison plus simple : la datte et le raisin se voient bien sur l'arbre, l'olive et le grain se cachent (al-Bājī).",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "On n'estime que le raisin et les dattes, car on a besoin de les manger frais.", statut: "mashhur" },
      { auteur: "Ibn al-Mājishūn (dans Mawāhib)", avis: "On estime les olives si leurs propriétaires ont besoin d'en manger, ou si l'on ne peut pas leur faire confiance.", statut: "qawl" },
      { auteur: "Ibn ʿAbd al-Ḥakam (dans Mawāhib)", avis: "Pour le blé, si l'on craint que le propriétaire triche, on place un gardien.", statut: "qawl" },
      { auteur: "Ibn Rushd (dans Mawāhib)", avis: "On n'estime pas le blé d'un homme de confiance. Si l'homme n'est pas sûr, le plus juste est de le permettre, à condition de trouver quelqu'un qui sache le faire.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « إنَّمَا خَصَّ الشَّارِعُ هَذَيْنِ النَّوْعَيْنِ بِالْخَرْصِ دُونَ غَيْرِهِمَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On a dit que les fèves vertes s'estiment aussi (fiches 05b et 06b). Ce n'est pas la même chose : là, on évalue ce que l'on a déjà mangé ou vendu ; ici, on évalue le fruit encore sur l'arbre (ar-Ramāṣī, par al-Dasūqī).",
      "Troisième raison citée par al-Kharashī : on suit simplement ce qui a été transmis, sans chercher plus loin."
    ],
    divergences: [
      "Les dattes et le raisin qui ne sèchent pas : certains disaient qu'il faut toujours les estimer sur l'arbre ; ar-Ramāṣī le refuse, et al-Dasūqī le suit."
    ],
    exemple: "Zakaria a trente palmiers et un champ de blé. En été, un connaisseur vient estimer ses dattes sur l'arbre. Pour le blé, personne ne vient : Zakaria moissonne, nettoie, mesure, puis donne sa part.",
    erreurs_frequentes: [
      "Estimer un champ de blé à l'œil au lieu de mesurer la récolte.",
      "Croire que l'estimation remplace la zakât : elle sert seulement à en connaître le montant."
    ],
    termes: [
      { ar: "خَرْص", translit: "khars", def: "Estimation, sur l'arbre, de ce que des dattes ou du raisin donneront une fois secs." },
      { ar: "خَارِص", translit: "khâris", def: "Estimateur : celui qui évalue les fruits sur l'arbre." }
    ],
    quiz: [
      { q: "Quelles récoltes estime-t-on sur l'arbre ou sur pied ?", choix: ["Toutes", "Les dattes et le raisin", "Le blé et l'orge", "Les olives et le sésame"], bonne: 1, explication: "« لَا يُخْرَصُ إلَّا الْعِنَبُ وَالتَّمْرُ » (al-Mudawwana, dans at-Tawḍīḥ)." },
      { q: "Quelle raison donne la Mudawwana ?", choix: ["Le collecteur est pressé", "Ces fruits sont chers", "On a besoin de les manger frais", "Ils pourrissent vite"], bonne: 2, explication: "« لِلْحَاجَةِ إلَى أَكْلِهِمَا رُطَبَيْنِ » (al-Mudawwana, dans at-Tawḍīḥ)." },
      { q: "Mise en situation : tu as une oliveraie et tu es connu pour ton honnêteté. Comment connaît-on ta part ?", choix: ["On mesure les olives cueillies", "Un estimateur passe avant la cueillette", "On compte les arbres", "Tu donnes comme l'année passée"], bonne: 0, explication: "« لَا يُخْرَصُ الزَّيْتُونُ وَيُؤْمَنُ عَلَيْهِ أَهْلُهُ » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Qu'est-ce que le « khars » ?", choix: ["La cueillette des dattes", "Un impôt sur les palmiers", "Le séchage du raisin", "L'estimation du fruit sur l'arbre"], bonne: 3, explication: "« وَهُوَ حَزْرُ مَا عَلَى النَّخْلِ مِنْ الرُّطَبِ تَمْرًا » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "288" },
    alertes: [
      "Les textes ne donnent pas de qualification à l'estimation. La fiche met « permis », parce qu'ils y voient une facilité pour les propriétaires et disent que l'on peut s'en passer.",
      "Le « ص » de Mawāhib et ʿUlaysh impriment « الثَّمَرُ », « les fruits » ; il s'agit des dattes (n° 1578).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 452–453 (Shamela 21604, pages 451–452) ; témoins : al-Kharashī et al-ʿAdawī (91/528–529) ; al-Mawwāq (21611/847, 858) ; ʿUlaysh (21614/558) ; at-Tawḍīḥ (14442/828) ; Ibn ʿArafa (16968/480–481)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-23b",
    kitab: "zak", bab: "01", fasl: "02", ordre: 23,
    titre: "On le fait dès que leur vente est permise, car leurs propriétaires en ont besoin",
    titre_ar: "إذَا حَلَّ بَيْعُهُمَا وَاخْتَلَفَتْ حَاجَةُ أَهْلِهِمَا",
    objectif: "Savoir à quel moment on estime les fruits, et que faire si personne ne vient.",
    matn: "إذَا حَلَّ بَيْعُهُمَا وَاخْتَلَفَتْ حَاجَةُ أَهْلِهِمَا",
    regle_pratique: "On estime les dattes et le raisin quand ils commencent à mûrir, au moment où l'on a le droit de les vendre. Pas avant.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Si le propriétaire n'a pas besoin de ses fruits avant qu'ils soient secs, on peut attendre et les mesurer (al-Dasūqī)."
    },
    explication: "Pourquoi à ce moment ? Avant, le fruit n'est bon ni à manger ni à vendre : le propriétaire n'en a pas l'usage. Dès qu'il mûrit, chacun a son projet. L'un veut vendre, l'autre manger, le troisième sécher (al-Kharashī). C'est là que l'estimation rend service. Khalīl parle de besoins « différents ». Les commentateurs trouvent le mot peu exact : il suffit qu'il y ait un besoin, même le même pour tous. Et l'on ne vérifie pas ce besoin chez chacun : il est courant, et la règle s'applique à tous. Dernier détail : pour vendre un verger, il suffit qu'une partie commence à mûrir ; pour l'estimer, cela ne suffit pas (al-Dasūqī).",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "On estime la vigne quand elle est mûre et que sa vente est permise, et les palmiers quand les dattes se colorent ; pas avant.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « بِبُدُوِّ صَلَاحِهِمَا » et « وَهَذَا تَعْلِيلٌ بِالشَّأْنِ وَالْمَظِنَّةِ فَلَا يَتَوَقَّفُ التَّخْرِيصُ عَلَى وُجُودِهَا بِالْفِعْلِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Personne ne vient estimer, et tu as besoin de tes fruits ? Tu demandes à des connaisseurs, et tu suis ce qu'ils disent (Sanad, dans Mawāhib).",
      "Tu n'en trouves pas, et tu vends tes fruits frais au marché sans savoir estimer ? Tu donnes la zakât sur l'argent de la vente, si tu sais que le minimum est atteint. Si tu connais la quantité vendue, des connaisseurs te diront ce qu'elle aurait donné une fois sèche. Si le minimum n'est pas sûr, tu ne dois rien (Mālik et Sanad, dans Mawāhib)."
    ],
    divergences: [],
    exemple: "Le raisin d'Élias commence à être doux à la mi-août. Il veut en vendre une partie au marché dès la semaine suivante. Il fait venir un vigneron expérimenté, qui passe tous les ceps en revue et lui dit combien de raisins secs ils donneraient. Élias note ce chiffre, puis vend tranquillement.",
    erreurs_frequentes: [
      "Estimer des fruits encore verts.",
      "Se croire dispensé de zakât parce qu'aucun estimateur n'est passé."
    ],
    termes: [
      { ar: "خَرْص", translit: "khars", def: "Estimation, sur l'arbre, de ce que des dattes ou du raisin donneront une fois secs." }
    ],
    quiz: [
      { q: "Quand estime-t-on les dattes ?", choix: ["Quand le palmier fleurit", "Quand elles sont en caisse", "Quand elles prennent leur couleur", "Un an après la plantation"], bonne: 2, explication: "« وَالنَّخْلُ إذَا أَزْهَتْ وَطَابَتْ وَحَلَّ بَيْعُهَا لَا قَبْلَ ذَلِكَ » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Doit-on prouver que l'on a besoin de ses fruits pour les faire estimer ?", choix: ["Oui, devant deux témoins", "Oui, chaque année", "Oui, si l'on est riche", "Non, la règle est générale"], bonne: 3, explication: "« فَقَدْ صَارَ حُكْمًا مُطَّرِدًا » (al-Mawwāq)." },
      { q: "Mise en situation : tes raisins sont mûrs, tu veux en manger, et aucun estimateur ne passe. Que fais-tu ?", choix: ["Tu ne touches à rien", "Tu demandes à des connaisseurs", "Tu donnes la moitié", "Tu ne dois plus de zakât"], bonne: 1, explication: "« دَعَا أَهْلَ الْمَعْرِفَةِ وَعَمِلَ عَلَى قَوْلِهِمْ » (Sanad, dans Mawāhib)." },
      { q: "Tu n'as pas besoin de tes dattes avant qu'elles soient sèches. Que peux-tu faire ?", choix: ["Attendre, puis les mesurer", "Les donner toutes", "Les vendre vertes", "Rien, l'estimation est obligatoire"], bonne: 0, explication: "« يُنْتَظَرُ جَفَافُهُ وَتُخْرَجُ زَكَاتُهُ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "288" },
    alertes: [
      "Segment absent du « ص » de Mawāhib ; al-Ḥaṭṭāb traite le sujet au segment précédent. Al-Kharashī porte « وَاخْتَلَفَ » (n° 1579).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 453 (Shamela 21604, page 452) ; témoins : al-Kharashī et al-ʿAdawī (91/529) ; al-Mawwāq (21611/858–859) ; ʿUlaysh (21614/558) ; at-Tawḍīḥ (14442/828)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-24",
    kitab: "zak", bab: "01", fasl: "02", ordre: 24,
    titre: "On estime palmier par palmier",
    titre_ar: "نَخْلَةً نَخْلَةً",
    objectif: "Savoir comment se fait une estimation sérieuse.",
    matn: "نَخْلَةً نَخْلَةً",
    regle_pratique: "L'estimateur évalue les palmiers un par un, puis additionne. Il ne juge pas le verger d'un seul coup d'œil. On fait de même pour la vigne, cep par cep.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une estimation du verger en bloc, ou par quarts et par tiers, n'est pas valable (al-Dasūqī, al-Kharashī)."
    },
    explication: "Plus on regarde grand, plus on se trompe. Un verger de cent palmiers, vu de la barrière, ne dit rien de précis. Un seul palmier, si. L'estimateur s'arrête donc devant chaque arbre, évalue ses dattes fraîches, et passe au suivant. À la fin, il fait la somme. Reste à savoir combien tout cela perdra en séchant. Si les palmiers sont de la même sorte et sèchent de la même façon, il calcule la perte une seule fois, sur le total. S'ils sont différents, les uns gorgés d'eau et les autres charnus, il la calcule pour chacun (Sanad). Al-Dardīr est plus souple : des palmiers qui sèchent de la même façon peuvent être évalués ensemble.",
    aqwal: [
      { auteur: "Mālik, transmis par Ibn Nāfiʿ (dans at-Tawḍīḥ)", avis: "On estime palmier par palmier.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « أَنَّهُ يَحْزِرُ كُلَّ نَخْلَةٍ عَلَى حِدَتِهَا لِأَنَّهُ أَقْرَبُ لِلصَّوَابِ فِي التَّخْرِيصِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Des palmiers qui sèchent de la même façon : on peut en évaluer plusieurs ensemble, même de sortes différentes (al-Dardīr, al-Dasūqī, al-ʿAdawī) ; Sanad garde l'évaluation arbre par arbre et ne réunit que le calcul de la perte."
    ],
    exemple: "Un estimateur visite les douze palmiers de Jalal. Il note : quarante sâʿ pour le premier, trente-cinq pour le deuxième, et ainsi de suite. Le total fait quatre cent cinquante sâʿ de dattes fraîches. Tous sont de la même sorte et perdent un tiers en séchant : il retient trois cents sâʿ. Le minimum est atteint.",
    erreurs_frequentes: [
      "Compter les arbres et multiplier par une moyenne.",
      "Appliquer la même perte à des dattes très différentes."
    ],
    termes: [
      { ar: "خَارِص", translit: "khâris", def: "Estimateur : celui qui évalue les fruits sur l'arbre." }
    ],
    quiz: [
      { q: "Pourquoi estimer palmier par palmier ?", choix: ["Pour gagner du temps", "Pour payer l'estimateur", "Pour choisir les meilleurs", "Pour se tromper moins"], bonne: 3, explication: "« لِأَنَّ الْجَمْعَ أَقْرَبُ إلَى الْخَطَأِ » (al-Kharashī)." },
      { q: "Les palmiers sont tous de la même sorte. Que peut-on faire une seule fois ?", choix: ["Regarder le verger", "Calculer la perte au séchage", "Donner la zakât pour dix ans", "Rien"], bonne: 1, explication: "« لَا يَخْتَلِفُ فِي الْجَفَافِ جَمَعَ جُمْلَةَ النَّخَلَاتِ » (Sanad, dans Mawāhib)." },
      { q: "Mise en situation : un ami regarde ta vigne depuis la route et te donne un chiffre. T'y fies-tu ?", choix: ["Oui, si c'est un ami", "Oui, s'il est sûr de lui", "Non, il faut l'évaluer cep par cep", "Non, il faut l'avis de dix personnes"], bonne: 2, explication: "« أَيْ لَا يَجْمَعُ الْخَارِصُ الْحَائِطَ فِي الْحَزْرِ » (al-Kharashī), et de même pour la vigne (al-ʿAdawī)." },
      { q: "Le verger mêle des dattes très aqueuses et des dattes charnues. Comment fait-on ?", choix: ["On calcule la perte pour chacune", "On ne compte que les charnues", "On prend la perte la plus forte", "On attend l'année suivante"], bonne: 0, explication: "« حَزَرَ كُلَّ وَاحِدٍ عَلَى حِدَتِهِ » (Sanad, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "288-289" },
    alertes: [
      "Texte : Mawāhib (569/839) porte « وَحَرَزَ كَمْ يَنْقُصُ » ; lire « وَحَزَرَ », « et il estime », comme deux lignes plus loin dans la même phrase (n° 1600).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 453 (Shamela 21604, page 452) ; témoins : al-Kharashī et al-ʿAdawī (91/529) ; al-Mawwāq (21611/859) ; ʿUlaysh (21614/558–559) ; at-Tawḍīḥ (14442/829) ; Ibn ʿArafa (16968/481)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-24b",
    kitab: "zak", bab: "01", fasl: "02", ordre: 24,
    titre: "On retire ce que le fruit perd en séchant, mais non ce qui tombe de l'arbre",
    titre_ar: "بِإِسْقَاطِ نَقْصِهَا لَا سَقَطِهَا",
    objectif: "Savoir ce que l'estimateur retire de son compte, et ce qu'il laisse.",
    matn: "بِإِسْقَاطِ نَقْصِهَا لَا سَقَطِهَا",
    regle_pratique: "L'estimateur retire ce que le fruit perd en séchant. Il ne retire rien pour ce que le vent fait tomber, ce que les oiseaux mangent, ni ce que la famille consommera.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Deux sortes de pertes attendent le fruit sur l'arbre. La première est certaine : en séchant, il diminue. On la retire, puisque la zakât se calcule sur le fruit sec (fiche 05b). La seconde est incertaine : un coup de vent, des oiseaux, des visiteurs. Combien en perdra-t-on ? Nul ne le sait. L'estimateur n'en tient pas compte, « pour faire passer le droit des pauvres en premier », dit al-Dardīr. Ce que le propriétaire mange ou offre n'est pas retiré non plus, à plus forte raison. Mais si une vraie perte arrive ensuite, après l'estimation, on regarde ce qui reste (fiche 26).",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Les estimateurs ne laissent rien aux propriétaires pour ce qu'ils mangeront ou ce qui se gâtera.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb ; aussi transmis de Mālik (par al-Mawwāq et at-Tawḍīḥ)", avis: "On allège le compte pour ce que l'on mange, ce que l'on offre, ce qui tombe et ce que l'on ramasse.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « السَّاقِطُ بِالْهَوَاءِ وَمَا يَأْكُلُهُ الطَّيْرُ وَنَحْوُهُ فَلَا يَسْقُطُ عَنْ الْمَالِكِ تَغْلِيبًا لِحَقِّ الْفُقَرَاءِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Un estimateur évalue le raisin de Mona à six cents sâʿ frais. Il perdrait un tiers en séchant : il retient quatre cents. Mona fait remarquer que les étourneaux en mangent toujours. L'estimateur ne change pas son chiffre. Sa vigne vit de la pluie : elle donnera quarante sâʿ de raisins secs.",
    erreurs_frequentes: [
      "Retirer d'avance une marge pour les oiseaux et le vent.",
      "Oublier de retirer la perte due au séchage."
    ],
    termes: [
      { ar: "خَرْص", translit: "khars", def: "Estimation, sur l'arbre, de ce que des dattes ou du raisin donneront une fois secs." }
    ],
    quiz: [
      { q: "Que retire l'estimateur ?", choix: ["La part des oiseaux", "La part de la famille", "La perte au séchage", "Rien du tout"], bonne: 2, explication: "« مَا تَنْقُصُهُ عَلَى تَقْدِيرِ الْجَفَافِ » (al-Dardīr)." },
      { q: "Pourquoi ne retire-t-il rien pour les oiseaux ?", choix: ["Pour protéger le droit des pauvres", "Parce qu'ils mangent peu", "Parce qu'on peut les chasser", "Parce que c'est au propriétaire de le dire"], bonne: 0, explication: "« تَغْلِيبًا لِحَقِّ الْفُقَرَاءِ » (al-Dardīr)." },
      { q: "Que disait Ibn Ḥabīb ?", choix: ["On ne retire rien, même au séchage", "On double la part", "On n'estime jamais", "On allège pour ce que l'on mange et ce qui tombe"], bonne: 3, explication: "« يُخَفِّفُ عَنْهُمْ » (Ibn Ḥabīb, par al-Mawwāq). Ibn Yūnus note que c'est contraire à l'avis de Mālik." },
      { q: "Mise en situation : tes dattes fraîches font neuf cents sâʿ et perdent un tiers en séchant. Ta famille en mangera environ cent. Quel chiffre l'estimateur retient-il ?", choix: ["Cinq cents", "Six cents", "Huit cents", "Neuf cents"], bonne: 1, explication: "Il retire le tiers du séchage, et rien pour ce que l'on mange : « لَا يَتْرُكُ الْخُرَّاصُ لِأَصْحَابِ الثِّمَارِ مِمَّا يَخْرُصُونَ شَيْئًا » (al-Mudawwana, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "289" },
    alertes: [
      "Segment absent du « ص » de Mawāhib : la fiche suit al-Dardīr et les témoins ; la référence est celle des segments voisins. Al-Dardīr porte « وَلَا سَقَطُهَا » (n° 1580).",
      "Certaines copies du livre d'Ibn al-Ḥājib disent au contraire que l'on retire ce qui tombe ; at-Tawḍīḥ préfère l'autre lecture.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 454 (Shamela 21604, page 453) ; témoins : al-Kharashī (91/529) ; al-Mawwāq (21611/859) ; ʿUlaysh (21614/559) ; at-Tawḍīḥ (14442/829) ; Ibn ʿArafa (16968/481)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-24c",
    kitab: "zak", bab: "01", fasl: "02", ordre: 24,
    titre: "Un seul estimateur suffit ; si plusieurs ne sont pas d'accord, on suit le plus compétent",
    titre_ar: "وَكَفَى الْوَاحِدُ وَإِنْ اخْتَلَفُوا فَالْأَعْرَفُ",
    objectif: "Savoir à qui se fier pour estimer des fruits.",
    matn: "وَكَفَى الْوَاحِدُ وَإِنْ اخْتَلَفُوا فَالْأَعْرَفُ",
    regle_pratique: "Une seule personne suffit pour estimer, si elle est droite et s'y connaît. Si plusieurs estiment en même temps et ne trouvent pas le même chiffre, on suit celle qui s'y connaît le mieux.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "L'estimation de quelqu'un qui n'est pas droit ou ne s'y connaît pas n'engage pas : on se règle sur ce que l'on récolte vraiment (al-Dasūqī, d'après Ibn Bashīr)."
    },
    explication: "Faut-il deux estimateurs, comme il faut souvent deux témoins ? Non. L'estimateur ne témoigne pas, il tranche, à la manière d'un juge ; et un juge est seul. Le Prophète ﷺ envoyait ʿAbd Allāh ibn Rawāḥa, seul, estimer les fruits de Khaybar (al-Kharashī). On lui demande deux choses : être droit, et savoir estimer. Et si trois personnes sont venues, avec trois chiffres ? On cherche la plus compétente et l'on garde son chiffre. Mais si elles sont venues l'une après l'autre, la première a déjà tranché : on s'en tient à elle. Un propriétaire mécontent ne peut donc pas faire venir un second estimateur pour effacer le premier.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "L'estimateur doit être droit et connaisseur.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (dans Mawāhib)", avis: "Le propriétaire qui se plaint du premier estimateur et en amène un autre n'est pas suivi.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « إنْ كَانَ عَدْلًا عَارِفًا لِأَنَّهُ حَاكِمٌ فَلَا يَتَعَدَّدُ » et « هُوَ الْمَعْمُولُ بِقَوْلِهِ إنْ اتَّحَدَ الزَّمَنُ وَإِلَّا فَالْأَوَّلُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Pour le gibier tué pendant le pèlerinage, il faut deux juges : ils fixent une compensation d'une autre nature que l'animal, comme des experts qui donnent un prix. L'estimateur, lui, ne change pas la nature du fruit (al-Bājī, dans at-Tawḍīḥ)."
    ],
    divergences: [],
    exemple: "Trois voisins évaluent ensemble les dattes de Younès : sept cents sâʿ, six cents, cinq cents. Le deuxième cultive des palmiers depuis trente ans ; les autres débutent. On retient six cents.",
    erreurs_frequentes: [
      "Changer d'estimateur jusqu'à obtenir un chiffre plus bas.",
      "Prendre la moyenne alors que l'un d'eux s'y connaît mieux que les autres."
    ],
    termes: [
      { ar: "خَارِص", translit: "khâris", def: "Estimateur : celui qui évalue les fruits sur l'arbre." },
      { ar: "عَدْل", translit: "ʿadl", def: "Témoin digne de foi : musulman droit, dont l'information est reçue." }
    ],
    quiz: [
      { q: "Combien d'estimateurs faut-il ?", choix: ["Un seul", "Deux", "Trois", "Quatre"], bonne: 0, explication: "« وَكَفَى الْوَاحِدُ » (Khalīl)." },
      { q: "À qui compare-t-on l'estimateur ?", choix: ["À un témoin", "À un marchand", "À un pauvre", "À un juge"], bonne: 3, explication: "« لِأَنَّ الْخَارِصَ حَاكِمٌ » (Ibn al-Qāsim, dans Mawāhib)." },
      { q: "Mise en situation : le chiffre de l'estimateur ne te plaît pas. Tu en fais venir un autre, qui trouve moins. Lequel suit-on ?", choix: ["Le second", "Le premier", "La moyenne des deux", "Celui que tu préfères"], bonne: 1, explication: "« وَأَتَى بِخَارِصٍ آخَرَ لَمْ يُوَافَقْ » (Ibn al-Qāsim, dans Mawāhib)." },
      { q: "Quelles qualités demande-t-on à l'estimateur ?", choix: ["La richesse et l'âge", "La force et la rapidité", "La droiture et la compétence", "La parenté avec le propriétaire"], bonne: 2, explication: "« وَلَا يَكُونُ إلَّا عَدْلًا عَارِفًا » (Mālik, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "289" },
    alertes: [
      "Segment absent du « ص » de Mawāhib : la fiche suit al-Dardīr et les témoins ; al-Ḥaṭṭāb cite Ibn al-Qāsim sur ce sujet un peu plus loin (p. 289).",
      "« مُقَوِّم », l'expert qui donne un prix, est pris chez al-Kharashī et at-Tawḍīḥ pour expliquer la différence avec le gibier ; les règles du pèlerinage viendront en leur lieu.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 454 (Shamela 21604, page 453) ; témoins : al-Kharashī et al-ʿAdawī (91/529) ; al-Mawwāq (21611/859–860) ; ʿUlaysh (21614/559) ; at-Tawḍīḥ (14442/830) ; Ibn ʿArafa (16968/481)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-269 */
  /* Unité 270 — zak-01-02-25 à -28b : estimations divergentes, désastre, surplus, qualité de ce que l'on donne ; synthèse du faṣl */
  {
    id: "zak-01-02-25",
    kitab: "zak", bab: "01", fasl: "02", ordre: 25,
    titre: "À compétence égale, on prend une part de chaque estimation",
    titre_ar: "وَإِلَّا فَمِنْ كُلٍّ جُزْءٌ",
    objectif: "Savoir quel chiffre retenir quand des estimateurs aussi compétents ne sont pas d'accord.",
    matn: "وَإِلَّا فَمِنْ كُلٍّ جُزْءٌ",
    regle_pratique: "Si plusieurs estimateurs, tous aussi compétents, donnent des chiffres différents au même moment, on additionne leurs chiffres et l'on divise par leur nombre.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "La fiche précédente réglait le cas où l'un d'eux s'y connaît mieux. Et s'ils se valent ? On n'a pas de raison de préférer l'un à l'autre. On écoute donc chacun, à part égale. Trois estimateurs : on prend un tiers de chaque chiffre. Deux : la moitié. Quatre : le quart. L'un dit dix wasq, l'autre neuf, le troisième huit. En tout vingt-sept, et le tiers fait neuf. On donne la zakât sur neuf wasq. Al-Kharashī fait une remarque utile : si le résultat tombe sur le chiffre de l'un d'eux, c'est un hasard. On n'a pas choisi celui du milieu, on a fait un calcul.",
    aqwal: [
      { auteur: "Mālik, transmis par Saḥnūn (par Ibn ʿArafa)", avis: "Trois estimateurs divergent : on donne la zakât sur le tiers de la somme de leurs chiffres.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd al-Salām (dans at-Tawḍīḥ)", avis: "D'après la Mudawwana, dans un cas voisin, on suivrait celui qui dit le plus. At-Tawḍīḥ refuse : l'estimateur est comme un juge, et l'on n'écarte pas sa parole.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنْ كَانُوا ثَلَاثَةً أُخِذَ مِنْ قَوْلِ كُلٍّ الثُّلُثُ وَأَرْبَعَةً الرُّبُعُ وَهَكَذَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La règle suppose qu'ils savent tous estimer. Des gens qui n'y connaissent rien ne comptent pas, même s'ils sont égaux (al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Deux vignerons, aussi expérimentés l'un que l'autre, évaluent ensemble la vigne d'Ilyes : trois cent vingt sâʿ de raisins secs pour l'un, trois cent quarante pour l'autre. Il compte trois cent trente. Il donnera la zakât sur ce chiffre.",
    erreurs_frequentes: [
      "Prendre le chiffre le plus bas, parce qu'il arrange.",
      "Faire ce calcul quand l'un des estimateurs s'y connaît mieux : dans ce cas, on suit le meilleur."
    ],
    termes: [
      { ar: "خَارِص", translit: "khâris", def: "Estimateur : celui qui évalue les fruits sur l'arbre." }
    ],
    quiz: [
      { q: "Trois estimateurs égaux disent dix, neuf et cinq wasq. Que retient-on ?", choix: ["Neuf", "Huit", "Dix", "Cinq"], bonne: 1, explication: "La somme fait vingt-quatre, et son tiers huit : « زُكِّيَ ثُلُثُ مَجْمُوعِ مَا قَالُوا » (Saḥnūn, par al-Mawwāq)." },
      { q: "Pourquoi n'écarte-t-on aucun d'eux ?", choix: ["Ils se fâcheraient", "On les a tous payés", "Ils sont parents", "Ils se valent, et leur parole compte"], bonne: 3, explication: "« الْخَارِصَ كَالْحَاكِمِ فَلَا يُلْغَى قَوْلُهُ » (at-Tawḍīḥ)." },
      { q: "Mise en situation : deux estimateurs de même niveau te donnent deux cent quatre-vingts et trois cent vingt sâʿ. Dois-tu la zakât ?", choix: ["Oui : la moitié de la somme fait trois cents", "Non : le premier dit moins de trois cents", "Oui, sur trois cent vingt", "Non, il faut un troisième avis"], bonne: 0, explication: "Avec deux, on prend la moitié de chaque chiffre : « أُخِذَ مِنْ قَوْلِ كُلِّ وَاحِدٍ النِّصْفُ » (at-Tawḍīḥ)." },
      { q: "Le calcul donne justement le chiffre de l'un des trois. Que faut-il en penser ?", choix: ["On a suivi cet estimateur", "Il s'y connaît mieux", "C'est un hasard", "Le calcul est faux"], bonne: 2, explication: "« وَلَيْسَ ذَلِكَ أَخْذًا بِقَوْلِ مَنْ رَأَى تِسْعِينَ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "289" },
    alertes: [
      "Le « ص » de Mawāhib et ʿUlaysh impriment « كُلِّ جُزْءٍ » ; le matn suit al-Dardīr (n° 1581).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 454 (Shamela 21604, page 453) ; témoins : al-Kharashī et al-ʿAdawī (91/530) ; al-Mawwāq (21611/859–860) ; ʿUlaysh (21614/559) ; at-Tawḍīḥ (14442/830) ; Ibn ʿArafa (16968/481)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-26",
    kitab: "zak", bab: "01", fasl: "02", ordre: 26,
    titre: "Un désastre frappe les fruits après l'estimation : on en tient compte",
    titre_ar: "وَإِنْ أَصَابَتْهُ جَائِحَةٌ اُعْتُبِرَتْ",
    objectif: "Savoir ce que devient la zakât quand la récolte est abîmée après l'estimation.",
    matn: "وَإِنْ أَصَابَتْهُ جَائِحَةٌ اُعْتُبِرَتْ",
    regle_pratique: "Si la grêle, le vent, un insecte ou un voleur détruit une partie des fruits après l'estimation et avant la cueillette, on ne compte que ce qui reste. S'il reste moins de cinq wasq, rien n'est dû.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "L'estimation donnait un chiffre. Puis la grêle est passée. Doit-on encore payer pour des fruits perdus ? Non. L'estimation annonçait ce que les propriétaires recevraient ; ils ne l'ont pas reçu. On regarde donc ce qui reste : cinq wasq ou plus, on donne la zakât dessus ; moins, on ne donne rien. Une telle perte s'appelle جَائِحَة (djâ'iha). ʿUlaysh cite le vent brûlant, les sauterelles, les rats, la sécheresse, la neige, la grêle. Al-Lakhmī traite le vol de la même façon. Si l'on avait déjà vendu les fruits sur l'arbre, il faut encore distinguer. La perte atteint un tiers ou plus : l'acheteur a droit à un remboursement, et le vendeur ne compte que le reste. Elle est plus petite : il a gardé tout le prix, il donne donc sur le tout.",
    aqwal: [
      { auteur: "Al-Lakhmī (dans Mawāhib)", avis: "On donne sur ce qui reste, s'il atteint cinq wasq ; sinon, rien.", statut: "mashhur" },
      { auteur: "Ibn al-Jahm (dans at-Tawḍīḥ et par Ibn ʿArafa)", avis: "On donne sur ce qui reste, même au-dessous de cinq wasq.", statut: "qawl" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Fruits vendus, puis abîmés : la zakât ne baisse que si la perte atteint un tiers.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنْ بَقِيَ بَعْدَهَا مَا تَجِبُ فِيهِ الزَّكَاةُ زَكَّاهُ وَإِلَّا فَلَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On croit le propriétaire qui parle d'un désastre (al-Bājī), sauf si son mensonge est évident ; si l'on a un doute, on lui demande de jurer (Ibn ʿAbd al-Barr). Les deux avis sont rapportés par Ibn ʿArafa."
    ],
    divergences: [
      "De quoi parle Khalīl ? De toute perte, que les fruits soient vendus ou non (al-Kharashī, al-Dardīr) ; ou seulement des fruits vendus après leur maturité (ʿAbd ar-Raḥmān, grand-père d'al-Ujhūrī, cité par al-Kharashī et ʿUlaysh). Al-Dasūqī et ʿUlaysh préfèrent la seconde lecture, pour que Khalīl ne se répète pas.",
      "Fruits vendus, perte d'un tiers ou plus, mais l'acheteur ne réclame rien : la zakât baisse quand même (Ibn al-Qāsim, par al-Dasūqī et ʿUlaysh) ; les mots d'al-Ḥaṭṭāb laissent penser qu'il doit réclamer (al-ʿAdawī)."
    ],
    exemple: "On a estimé les dattes de Farid à quatre cents sâʿ. Une tempête en détruit cent soixante avant la cueillette. Il en reste deux cent quarante, moins de trois cents. Il ne doit rien. S'il en avait perdu cinquante, il aurait donné la zakât sur trois cent cinquante.",
    erreurs_frequentes: [
      "Donner la zakât sur le chiffre de l'estimation, malgré la perte.",
      "Appliquer la règle du tiers à celui qui n'a rien vendu : pour lui, toute perte compte."
    ],
    termes: [
      { ar: "جَائِحَة", translit: "djâ'iha", def: "Désastre qui détruit les fruits ou les cultures : grêle, sauterelles, sécheresse, vent brûlant." }
    ],
    quiz: [
      { q: "La grêle détruit une partie de ta vigne après l'estimation. Sur quoi comptes-tu ?", choix: ["Sur ce qui reste", "Sur l'estimation", "Sur la moitié de l'estimation", "Sur la récolte de l'année passée"], bonne: 0, explication: "« فَالْمُعْتَبَرُ مَا بَقِيَ بَعْدَ الْجَائِحَةِ » (at-Tawḍīḥ)." },
      { q: "Tes dattes ont été volées sur l'arbre après l'estimation. Que dois-tu ?", choix: ["Toute la zakât", "La moitié", "Rien pour ce qui a été volé", "Une compensation en argent"], bonne: 2, explication: "« فَإِنْ سُرِقَتْ الثِّمَارُ بَعْدَ الْخَرْصِ أَوْ أُجِيحَتْ لَمْ يَكُنْ عَلَيْهِ شَيْءٌ » (al-Lakhmī, dans Mawāhib)." },
      { q: "Tu as vendu tes fruits mûrs sur l'arbre. Une perte d'un dixième survient. Sur quoi donnes-tu ?", choix: ["Sur rien", "Sur un dixième", "Sur ce qui reste", "Sur le tout"], bonne: 3, explication: "« وَإِنْ كَانَ دُونَ الثُّلُثِ زَكَّى الْجَمِيعَ » (ʿUlaysh) : tu as gardé le prix entier." },
      { q: "Mise en situation : on avait estimé ton raisin à cinq cents sâʿ. Les sauterelles en mangent cent. Que fais-tu ?", choix: ["Tu ne dois plus rien", "Tu donnes sur quatre cents", "Tu donnes sur cinq cents", "Tu attends l'année suivante"], bonne: 1, explication: "Il reste plus de cinq wasq : « زَكَّى عَنْ الْبَاقِي إنْ كَانَ خَمْسَةَ أَوْسُقٍ فَأَكْثَرَ » (al-Lakhmī, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "289" },
    alertes: [
      "Texte : Mawāhib (569/839) porte « فَإِنْ بَلَغَتْ الْجَائِحَةُ الثُّلُثَ حِينَ يَرْجِعُ » ; lire « حَتَّى يَرْجِعَ », « de sorte que l'acheteur se fasse rembourser », comme al-ʿAdawī (91/530) cite ce passage (n° 1601).",
      "Texte : cette même phrase est imprimée deux fois de suite dans Mawāhib (569/839) ; la première est hors de sa place, avant que l'on parle de vente (n° 1602).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 454 (Shamela 21604, page 453) ; témoins : al-Kharashī et al-ʿAdawī (91/530) ; al-Mawwāq (21611/860) ; ʿUlaysh (21614/559–560) ; at-Tawḍīḥ (14442/830) ; Ibn ʿArafa (16968/482)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-27",
    kitab: "zak", bab: "01", fasl: "02", ordre: 27,
    titre: "La récolte dépasse l'estimation : mieux vaut payer aussi sur le surplus",
    titre_ar: "وَإِنْ زَادَتْ عَلَى تَخْرِيصِ عَارِفٍ فَالْأَحَبُّ الْإِخْرَاجُ",
    objectif: "Savoir que faire quand la récolte ne correspond pas à l'estimation.",
    matn: "وَإِنْ زَادَتْ عَلَى تَخْرِيصِ عَارِفٍ فَالْأَحَبُّ الْإِخْرَاجُ",
    regle_pratique: "Si tu récoltes plus que ce que l'estimateur avait dit, donne aussi la zakât sur le surplus. Mālik dit « j'aime mieux » ; la plupart des savants y voient une obligation (fiche suivante).",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Selon la lettre du texte, celui qui ne donne rien sur le surplus n'est pas en faute ; selon la lecture la plus forte, il lui reste une zakât à donner (fiche 27b)."
    },
    explication: "L'estimateur avait dit quatre wasq. On cueille, on sèche, on mesure : cinq. L'homme était droit et compétent, il s'est simplement trompé. Son chiffre valait comme la décision d'un juge. Faut-il s'y tenir, ou suivre la mesure ? Mālik répond qu'il aime mieux que l'on donne la zakât, car, dit-il, les estimateurs tombent rarement juste de nos jours. Si l'estimateur n'était pas compétent, ou pas droit, la question ne se pose même pas : tous s'accordent à suivre la mesure (Ibn Bashīr). Et dans l'autre sens, si l'on récolte moins ? On garde le chiffre de l'estimation, car le propriétaire a pu consommer la différence. Il faut une preuve pour le baisser.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Quatre wasq estimés, cinq récoltés : « j'aime mieux qu'il donne la zakât ».", statut: "non_precise" },
      { auteur: "Ibn al-Jallāb (dans Mawāhib)", avis: "Si l'on récolte moins que l'estimation, la zakât ne baisse pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « عَمَّا زَادَ لِقِلَّةِ إصَابَةِ الْخُرَّاصِ الْيَوْمَ » (al-Dardīr) ; pour le statut, recommandé ou obligatoire, voir la fiche 27b.",
    tarjih_hattab: "Récolte plus petite que l'estimation : il retient les mots d'Ibn Jamāʿa. Devant les hommes, on paie selon l'estimation ; devant Dieu, on ne doit rien de plus que ce que l'on a vraiment récolté. Il y voit un moyen d'accorder les avis.",
    tanbihat: [
      "Une preuve, comme des témoins, montre que la différence ne vient pas du propriétaire : on suit alors la mesure (al-Dardīr, ʿUlaysh)."
    ],
    divergences: [],
    exemple: "On avait estimé le raisin de Nora à trois cent vingt sâʿ secs. Elle en mesure trois cent quatre-vingts. Sa vigne vit de la pluie. Elle donne trente-huit sâʿ, et non trente-deux.",
    erreurs_frequentes: [
      "Garder le surplus en se disant que l'estimateur a parlé.",
      "Baisser soi-même la zakât parce que l'on a récolté moins, après en avoir mangé une partie."
    ],
    termes: [
      { ar: "خَرْص", translit: "khars", def: "Estimation, sur l'arbre, de ce que des dattes ou du raisin donneront une fois secs." }
    ],
    quiz: [
      { q: "Tu récoltes plus que l'estimation. Que disait Mālik ?", choix: ["Que l'estimation suffit", "Qu'il faut refaire l'estimation", "Que le surplus est aux pauvres", "Qu'il aime mieux que l'on donne sur le surplus"], bonne: 3, explication: "« أَحْبَبْتُ لَهُ أَنْ يُزَكِّيَ » (al-Mudawwana, par al-Mawwāq)." },
      { q: "L'estimateur n'y connaissait rien. Quel chiffre suit-on ?", choix: ["La mesure de la récolte", "L'estimation", "La moyenne des deux", "Celui de l'année passée"], bonne: 0, explication: "« فَيَجِبُ الْإِخْرَاجُ عَمَّا زَادَ اتِّفَاقًا » (Ibn Bashīr, par ʿUlaysh)." },
      { q: "Pourquoi ne baisse-t-on pas la zakât quand on récolte moins, sans preuve ?", choix: ["L'estimateur serait vexé", "Le propriétaire a pu consommer la différence", "Le fruit continue de pousser", "La mesure est toujours fausse"], bonne: 1, explication: "« لِاحْتِمَالِ كَوْنِ النَّقْصِ مِنْ أَهْلِ الثَّمَرَةِ » (al-Dardīr)." },
      { q: "Mise en situation : un estimateur compétent t'avait annoncé quatre cents sâʿ. Tu en mesures quatre cent cinquante. Que fais-tu ?", choix: ["Tu donnes sur trois cents", "Tu gardes le secret", "Tu donnes sur quatre cent cinquante", "Tu ne donnes rien"], bonne: 2, explication: "« فَإِنْ وُجِدَ أَكْثَرُ أَخْرَجَ الزَّائِدَ » (Ibn Jamāʿa, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "289" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 454 (Shamela 21604, page 453) ; témoins : al-Kharashī et al-ʿAdawī (91/530) ; al-Mawwāq (21611/860) ; ʿUlaysh (21614/560) ; at-Tawḍīḥ (14442/831) ; Ibn ʿArafa (16968/482–483)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-27b",
    kitab: "zak", bab: "01", fasl: "02", ordre: 27,
    titre: "Est-ce recommandé ou obligatoire ? Deux lectures",
    titre_ar: "وَهَلْ عَلَى ظَاهِرِهِ أَوْ الْوُجُوبِ تَأْوِيلَانِ",
    objectif: "Comprendre comment les savants ont lu le « j'aime mieux » de Mālik.",
    matn: "وَهَلْ عَلَى ظَاهِرِهِ أَوْ الْوُجُوبِ تَأْوِيلَانِ",
    regle_pratique: "Considère que donner la zakât sur le surplus est obligatoire : c'est la lecture de la plupart des savants, et la plus forte. Ibn Rushd et ʿIyāḍ y voient seulement un acte recommandé.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Selon la lecture la plus forte, la zakât du surplus reste due."
    },
    explication: "« J'aime mieux. » Dans la bouche de Mālik, ces mots peuvent dire deux choses. Pour les uns, ils disent ce qu'ils disent : c'est mieux, sans être obligatoire. Mālik donne d'ailleurs une raison : les estimateurs se trompent souvent. Si c'était obligatoire, cette raison ne servirait à rien. Pour les autres, bien plus nombreux, il veut dire « il faut ». L'estimation vaut comme la décision d'un juge ; or, quand un juge s'est trompé de façon évidente, on corrige sa décision. Mālik parle souvent ainsi par prudence : al-Kharashī relève dans la Mudawwana une série de passages où « j'aime mieux » veut dire « il faut ». Khalīl appelle ces deux lectures تَأْوِيلَانِ (ta'wîlâni).",
    aqwal: [
      { auteur: "La plupart des commentateurs ; Ibn Yūnus l'approuve (par al-Mawwāq et Ibn ʿArafa)", avis: "« J'aime mieux » veut dire ici : c'est obligatoire.", statut: "rajih" },
      { auteur: "Ibn Rushd et ʿIyāḍ (par al-Mawwāq)", avis: "C'est recommandé.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « الْوُجُوبِ) وَهُوَ تَأْوِيلُ الْأَكْثَرِ وَالْأَرْجَحُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Un autre recueil des paroles de Mālik, al-ʿUtbiyya, dit simplement « il donne sur le surplus ». On y a vu une obligation (at-Tawḍīḥ)."
    ],
    divergences: [],
    exemple: "Wassim a récolté cinquante sâʿ de plus que prévu. Son frère lui dit : « Mālik a dit qu'il aimait mieux, tu n'es pas obligé. » Wassim lui répond que la plupart des savants ont compris « il faut ». Il donne aussi sur les cinquante.",
    erreurs_frequentes: [
      "Croire que « j'aime mieux », chez Mālik, veut toujours dire « facultatif ».",
      "Ignorer qu'il existe une seconde lecture, et accuser de faute celui qui la suit."
    ],
    termes: [
      { ar: "تَأْوِيلَانِ", translit: "ta'wîlâni", def: "« Deux interprétations » : deux façons dont les commentateurs ont compris un passage de la Mudawwana." }
    ],
    quiz: [
      { q: "Quelle lecture est la plus forte ?", choix: ["C'est interdit", "C'est obligatoire", "C'est recommandé", "C'est indifférent"], bonne: 1, explication: "« وَهُوَ الْأَرْجَحُ، وَتَأْوِيلُ الْأَكْثَرِ » (ʿUlaysh)." },
      { q: "Quel est l'argument de ceux qui disent « obligatoire » ?", choix: ["Le surplus est petit", "L'estimateur le demande", "C'est comme un juge qui s'est trompé", "Le raisin est cher"], bonne: 2, explication: "« كَالْحَاكِمِ يَحْكُمُ بِحُكْمٍ ثُمَّ يَظْهَرُ أَنَّهُ خَطَأٌ صُرَاحٌ » (Ibn Yūnus, par al-Mawwāq)." },
      { q: "Que veut dire « ta'wîlâni » chez Khalīl ?", choix: ["Deux lectures d'un passage de la Mudawwana", "Deux avis du Prophète", "Deux erreurs de copiste", "Deux écoles différentes"], bonne: 0, explication: "Voir le Module 0. Ici, les deux lectures portent sur le mot « j'aime mieux »." },
      { q: "Mise en situation : tu découvres un surplus et tu veux être tranquille. Que fais-tu ?", choix: ["Tu demandes une nouvelle estimation", "Tu le partages avec ton voisin", "Tu attends un an", "Tu donnes la zakât dessus"], bonne: 3, explication: "Les deux lectures s'accordent au moins sur ceci : c'est « الْأَحَبُّ الْإِخْرَاجُ », ce que Mālik préférait." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "289" },
    alertes: [
      "Segment absent du « ص » de Mawāhib, et non commenté par al-Ḥaṭṭāb : la fiche suit al-Dardīr et les témoins ; la référence est celle du segment voisin.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 454 (Shamela 21604, page 453) ; témoins : al-Kharashī et al-ʿAdawī (91/530) ; al-Mawwāq (21611/860) ; ʿUlaysh (21614/560) ; at-Tawḍīḥ (14442/831) ; Ibn ʿArafa (16968/483)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-28",
    kitab: "zak", bab: "01", fasl: "02", ordre: 28,
    titre: "On prend la part sur le grain tel qu'il est, bon ou mauvais",
    titre_ar: "وَأُخِذَ مِنْ الْحَبِّ كَيْفَ كَانَ",
    objectif: "Savoir quelle qualité de grain donner.",
    matn: "وَأُخِذَ مِنْ الْحَبِّ كَيْفَ كَانَ",
    regle_pratique: "On donne la zakât du grain avec le grain que l'on a, bon ou mauvais. Si l'on en a plusieurs sortes ou plusieurs qualités, on donne sur chacune sa part.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Donner une sorte moins bonne à la place d'une meilleure ne suffit pas (al-Dasūqī, ʿUlaysh)."
    },
    explication: "Pour le bétail, on ne prenait ni la plus belle bête ni la plus maigre, mais une bête moyenne. Pour le grain, c'est plus simple : un tas se partage, une brebis non. On prend donc sur le tas lui-même. Ton blé est beau ? Tu donnes du beau. Il est médiocre ? Tu donnes du médiocre, et l'on ne t'oblige pas à en acheter du meilleur. Tu as du beau et du médiocre ? Un dixième de l'un, un dixième de l'autre. Même chose pour le blé, l'orge et le soult, que l'on a additionnés, et pour les légumes secs. Rien n'interdit de faire mieux : donner du blé pour de l'orge est accepté, si l'on donne la même mesure.",
    aqwal: [
      { auteur: "Al-Lakhmī (dans Mawāhib)", avis: "Le blé en partie bon et en partie mauvais : on prend sur chaque part, et non une qualité moyenne.", statut: "non_precise" },
      { auteur: "Ibn al-Jallāb (dans at-Tawḍīḥ)", avis: "Pour les grains et les fruits que l'on additionne, on prend une qualité moyenne.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « نَوْعًا كَانَ أَوْ نَوْعَيْنِ أَوْ أَنْوَاعًا وَيُخْرِجُ مِنْ كُلٍّ بِقَدْرِهِ لَا مِنْ الْوَسَطِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On peut remplacer une sorte par une meilleure de la même famille, à mesure égale, et non par une moins bonne (al-Muqaddimāt, dans Mawāhib).",
      "On ne remplace pas une famille par une autre, même plus chère : du riz ne vaut pas pour des lentilles (al-Dasūqī)."
    ],
    divergences: [
      "Ibn al-Ḥājib parlait d'un accord de tous ; at-Tawḍīḥ en doute, à cause de l'avis d'Ibn al-Jallāb."
    ],
    exemple: "Lamine a récolté, sous la pluie, trois cents sâʿ de beau blé et cent sâʿ de blé abîmé par l'humidité. Il donne trente sâʿ du premier et dix du second. Il n'a pas à donner quarante sâʿ de beau blé, et ne peut pas en donner quarante d'abîmé.",
    erreurs_frequentes: [
      "Donner tout avec la sorte la moins bonne.",
      "Se croire obligé d'acheter un meilleur grain que le sien."
    ],
    termes: [
      { ar: "سُلْت", translit: "soult", def: "Céréale entre l'orge et le blé, dont le grain n'a pas d'enveloppe." },
      { ar: "قَطَانِيّ", translit: "qatânî", def: "Les sept légumes secs soumis à la zakât : pois chiches, fèves, doliques, lentilles, lupin, gesses et pois." }
    ],
    quiz: [
      { q: "Tout ton blé est de qualité médiocre. Que donnes-tu ?", choix: ["Une part de ce blé", "Du blé acheté, plus beau", "Rien", "Le double, pour compenser"], bonne: 0, explication: "« وَكَذَا إنْ كَانَ رَدِيئًا أَوْ وَسَطًا » (al-Ḥaṭṭāb) : on prend sur lui." },
      { q: "Tu as du blé et de l'orge, que l'on a additionnés. Que donnes-tu ?", choix: ["Une part d'orge seulement", "Un mélange des deux", "Le moins bon des deux", "Une part de chacun"], bonne: 3, explication: "« أُخِذَ مِنْ كُلِّ شَيْءٍ بِقَدْرِهِ وَلَمْ يُؤْخَذْ مِنْ الْوَسَطِ » (al-Lakhmī, dans Mawāhib)." },
      { q: "Mise en situation : tu veux donner du blé à la place de l'orge que tu dois. Est-ce accepté ?", choix: ["Non, jamais", "Oui, et tu peux en donner moins", "Oui, à mesure égale", "Seulement si le pauvre le demande"], bonne: 2, explication: "« جَازَ مِنْ الْأَرْفَعِ وَلَمْ يَجُزْ مِنْ الْأَدْنَى » (al-Muqaddimāt, dans Mawāhib)." },
      { q: "Peux-tu donner du riz à la place de lentilles ?", choix: ["Oui, le riz est plus cher", "Non, ce sont deux familles", "Oui, à mesure double", "Oui, si les lentilles sont abîmées"], bonne: 1, explication: "« كَمَا لَا يُجْزِئُ الْإِخْرَاجُ مِنْ جِنْسٍ عَنْ جِنْسٍ آخَرَ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "289-290" },
    alertes: [
      "« Un tas se partage, une brebis non » est une explication de notre part ; les textes comparent les dattes au bétail, et non le grain (fiche 28b).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 454 (Shamela 21604, page 453) ; témoins : al-Kharashī (91/530–531) ; al-Mawwāq (21611/860) ; ʿUlaysh (21614/560–561) ; at-Tawḍīḥ (14442/833) ; Ibn ʿArafa (16968/484)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-28b",
    kitab: "zak", bab: "01", fasl: "02", ordre: 28,
    titre: "Les dattes : une ou deux sortes, on prend sur chacune ; davantage, on prend de la qualité moyenne",
    titre_ar: "كَالتَّمْرِ نَوْعًا أَوْ نَوْعَيْنِ وَإِلَّا فَمِنْ أَوْسَطِهَا",
    objectif: "Savoir quelles dattes donner quand on en a plusieurs sortes.",
    matn: "كَالتَّمْرِ نَوْعًا أَوْ نَوْعَيْنِ وَإِلَّا فَمِنْ أَوْسَطِهَا",
    regle_pratique: "Une seule sorte de dattes : on donne de cette sorte. Deux sortes : une part de chacune. Trois sortes ou plus : on donne tout en dattes de qualité moyenne.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Les dattes suivent d'abord la règle du grain. Une sorte ? On donne de celle-là, même si c'est la meilleure, ou la moins bonne. Deux sortes ? Un peu de chacune. Mais une palmeraie peut porter dix sortes de dattes, et chaque arbre donne peu. Prendre un dixième de chacune serait un casse-tête. Alors on change de règle : tout est donné en dattes moyennes. C'est la règle du bétail qui revient, dit al-Dardīr. Le propriétaire n'est pas forcé de donner ses plus belles, et il n'a pas le droit de donner les pires. Les raisins secs suivent la même règle que les dattes.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Une seule sorte, la meilleure ou la moins bonne : on prend de celle-là. Plusieurs sortes : on prend de la moyenne.", statut: "mashhur" },
      { auteur: "ʿAbd al-Malik ; aussi transmis de Mālik par Ibn Nāfiʿ (dans at-Tawḍīḥ)", avis: "On prend toujours une qualité moyenne, comme pour le bétail.", statut: "qawl" },
      { auteur: "Ashhab (dans at-Tawḍīḥ)", avis: "On prend toujours sur ce que l'on a, une part de chaque sorte.", statut: "qawl" },
      { auteur: "ʿĪsā ibn Dīnār (dans at-Tawḍīḥ)", avis: "Si une sorte est nettement plus abondante, on prend de celle-là.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَمِنْ أَوْسَطِهَا) أَيْ الْأَنْوَاعِ يُؤْخَذُ الْوَاجِبُ قِيَاسًا عَلَى الْمَوَاشِي وَلِكَثْرَةِ أَنْوَاعِ التَّمْرِ » (al-Dardīr).",
    tarjih_hattab: "Pour deux sortes, Ibn Ghāzī disait n'avoir trouvé aucun texte. Al-Ḥaṭṭāb répond que les mots d'Ibn Rushd dans al-Muqaddimāt suffisent : on prend de chacune.",
    tanbihat: [],
    divergences: [
      "Plusieurs sortes de raisins secs : une qualité moyenne, comme pour les dattes (al-Dardīr, qui en fait l'avis de l'école) ; une part de chaque sorte, comme pour le grain (al-Lakhmī, dans Mawāhib)."
    ],
    exemple: "La palmeraie de Brahim porte cinq sortes de dattes, dont une très fine et une autre plutôt dure. Il doit quarante sâʿ en tout. Il les donne avec une sorte ni fine ni dure, celle du milieu.",
    erreurs_frequentes: [
      "Donner les dattes les plus dures parce qu'elles se vendent mal.",
      "Appliquer la règle de la qualité moyenne au blé et aux lentilles."
    ],
    termes: [
      { ar: "زَبِيب", translit: "zabîb", def: "Les raisins secs." }
    ],
    quiz: [
      { q: "Tu as six sortes de dattes. Que donnes-tu ?", choix: ["La meilleure sorte", "La moins bonne sorte", "Une sorte de qualité moyenne", "Une part des six"], bonne: 2, explication: "« إذَا كَانَ الْحَائِطُ أَجْنَاسًا مِنْ التَّمْرِ أُخِذَ مِنْ أَوْسَطِهَا » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Tu n'as qu'une sorte, et elle est excellente. Que donnes-tu ?", choix: ["Une sorte moins bonne, achetée", "De cette sorte", "Son prix", "La moitié de ce que tu dois"], bonne: 1, explication: "« مِنْ أَعْلَى التَّمْرِ أَوْ أَدْنَاهُ أُخِذَ مِنْهُ » (al-Mudawwana, par al-Mawwāq)." },
      { q: "Mise en situation : tes palmiers donnent deux sortes de dattes. Que fais-tu ?", choix: ["Tu donnes la plus abondante", "Tu donnes la moins chère", "Tu les mélanges", "Tu donnes une part de chacune"], bonne: 3, explication: "« أُخِذَ مِنْ كُلِّ وَاحِدٍ بِقِسْطِهِ وَلَا يُنْظَرُ إلَى الْأَكْثَرِ » (Ibn Shās, par al-Mawwāq)." },
      { q: "Pourquoi la règle change-t-elle à partir de trois sortes ?", choix: ["Prendre de chacune serait trop pénible", "Les pauvres le préfèrent", "Les dattes se gâtent", "Le prix devient trop élevé"], bonne: 0, explication: "« فَلَوْ أُخِذَ مِنْ كُلٍّ أَدَّى لِلْمَشَقَّةِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "289-290" },
    alertes: [
      "Le « ص » de Mawāhib imprime « كَالثَّمَرِ », « comme les fruits » ; il s'agit des dattes (n° 1582).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 454–455 (Shamela 21604, pages 453–454) ; témoins : al-Kharashī (91/531) ; al-Mawwāq (21611/861) ; ʿUlaysh (21614/561) ; at-Tawḍīḥ (14442/833–834) ; Ibn ʿArafa (16968/484)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-02-syn",
    type: "synthese",
    kitab: "zak", bab: "01", fasl: "02",
    titre: "La zakât des récoltes : céréales, dattes, raisins, huiles",
    quiz: [
      { q: "À partir de quelle quantité une récolte est-elle soumise à la zakât ?", choix: ["Un wasq", "Trois wasq", "Dix wasq", "Cinq wasq"], bonne: 3, explication: "Voir la fiche 01 : cinq wasq font trois cents sâʿ." },
      { q: "Mise en situation : tu as récolté des tomates, des amandes et des lentilles, trois cents sâʿ de chaque. Sur quoi donnes-tu la zakât ?", choix: ["Sur les trois", "Sur les lentilles", "Sur les amandes", "Sur les tomates"], bonne: 1, explication: "Voir la fiche 05 : vingt espèces seulement y sont soumises." },
      { q: "Un champ est arrosé à la pompe. Quelle part donne-t-on ?", choix: ["Un vingtième", "Un dixième", "Un quarantième", "Un cinquième"], bonne: 0, explication: "Voir la fiche 07 ; pour un champ arrosé des deux façons, voir la fiche 09." },
      { q: "Que peut-on additionner pour atteindre cinq wasq ?", choix: ["Blé et riz", "Dattes et raisins secs", "Lentilles et pois chiches", "Olives et sésame"], bonne: 2, explication: "Voir les fiches 10, 11, 14c et 15." },
      { q: "Mise en situation : tu as récolté deux cent quatre-vingts sâʿ d'orge, après en avoir donné trente aux moissonneurs comme salaire. Dois-tu la zakât ?", choix: ["Non, tu as moins de trois cents sâʿ", "Oui, sur trois cent dix", "Oui, sur trente", "Non, un salaire en dispense"], bonne: 1, explication: "Voir la fiche 17 : ce qui a payé les ouvriers compte." },
      { q: "Tu vends ton blé déjà mûr. Qui donne la zakât ?", choix: ["L'acheteur, dans tous les cas", "Personne", "Les moissonneurs", "Toi, le vendeur"], bonne: 3, explication: "Voir les fiches 19, 21 et 22." },
      { q: "Quelles récoltes estime-t-on sur l'arbre ?", choix: ["Les olives et les noix", "Le blé et l'orge", "Les dattes et le raisin", "Toutes les récoltes"], bonne: 2, explication: "Voir les fiches 23 et 23b." },
      { q: "Mise en situation : tes olives donnent de l'huile. Que donnes-tu pour la zakât ?", choix: ["Une part de l'huile", "Une part des olives", "Leur prix", "Une part de blé"], bonne: 0, explication: "Voir la fiche 06 ; pour les olives sans huile, voir la fiche 06b." }
    ]
  },
  /* FIN-UNITE-270 */
  /* Unité 272 — zak-01-03-01 à -06 : l'or et l'argent, le minimum, la part à donner, l'argent d'un enfant, les pièces légères ou mêlées */
  {
    id: "zak-01-03-01",
    kitab: "zak", bab: "01", fasl: "03", ordre: 1,
    titre: "La zakât est due à partir de deux cents dirhams d'argent ou de vingt dinars d'or",
    titre_ar: "وَفِي مِائَتَيْ دِرْهَمٍ شَرْعِيٍّ أَوْ عِشْرِينَ دِينَارًا فَأَكْثَرَ",
    objectif: "Connaître la quantité d'or ou d'argent à partir de laquelle la zakât est due.",
    matn: "وَفِي مِائَتَيْ دِرْهَمٍ شَرْعِيٍّ أَوْ عِشْرِينَ دِينَارًا فَأَكْثَرَ",
    regle_pratique: "La zakât est obligatoire quand on possède au moins le poids de deux cents dirhams d'argent, ou de vingt dinars d'or. Au-delà, elle porte sur tout, même sur un petit surplus.",
    qualification: {
      hukm: "fard",
      nature: "shart",
      effet_si_omis: "Au-dessous de ce poids, rien n'est dû : tous sont d'accord pour l'or (Ibn Abī Zayd, par al-Mawwāq)."
    },
    explication: "Après le bétail et les récoltes, voici la troisième richesse soumise à la zakât : l'or et l'argent, que l'on appelle نَقْد (naqd). Elle a aussi son minimum. Autrefois, l'argent se comptait en dirhams et l'or en dinars. Mais une pièce n'a pas le même poids partout. On se règle donc sur un poids fixe : cinquante grains d'orge et deux cinquièmes pour le dirham, soixante-douze pour le dinar. Avec une autre pièce, on calcule : combien en faut-il pour atteindre le même poids ? Une seule des deux richesses suffit. Et « plus » ? Comme pour les récoltes, il n'y a pas de palier. Vingt et un dinars : on donne sur vingt et un. Le bétail, lui, avait des paliers, parce qu'il coûte cher à entretenir (al-Dasūqī).",
    aqwal: [
      { auteur: "Al-Mudawwana (dans Mawāhib)", avis: "Tout ce qui dépasse le minimum, peu ou beaucoup, est soumis à la zakât.", statut: "non_precise" },
      { auteur: "Abū Ḥanīfa (par al-Dasūqī)", avis: "Rien sur le surplus tant qu'il n'atteint pas quatre dinars, ou quarante dirhams.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَلَا وَقَصَ فِي الْعَيْنِ كَالْحَرْثِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La méthode d'Ibn ʿArafa pour une pièce quelconque : on multiplie le nombre de pièces du minimum par le nombre de grains de la pièce légale, puis on divise par le nombre de grains de la pièce que l'on a. À Tunis, en 760 de l'hégire, le dirham pesait vingt-quatre grains : il en fallait quatre cent vingt."
    ],
    divergences: [],
    exemple: "Dans un livre d'histoire, Lina lit qu'un marchand possédait trente pièces d'or de quarante-huit grains chacune. Atteignait-il le minimum ? Vingt dinars de soixante-douze grains font mille quatre cent quarante grains. Trente pièces de quarante-huit grains en font autant. Oui, tout juste.",
    erreurs_frequentes: [
      "Compter les pièces sans regarder leur poids.",
      "Croire qu'il faut posséder à la fois l'or et l'argent."
    ],
    termes: [
      { ar: "نَقْد", translit: "naqd", def: "Or et argent (métaux monnayés) ; « les deux naqd » : l'or et l'argent." },
      { ar: "دِينَار", translit: "dînâr", def: "Pièce d'or ; pour la zakât, un poids fixe : soixante-douze grains d'orge moyens." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Quel est le minimum pour l'or ?", choix: ["Cinq dinars", "Dix dinars", "Vingt dinars", "Deux cents dinars"], bonne: 2, explication: "« لَا زَكَاةَ مِنْ الذَّهَبِ فِي أَقَلَّ مِنْ عِشْرِينَ دِينَارًا » (Ibn Abī Zayd, par al-Mawwāq)." },
      { q: "Quelqu'un possède deux cent trente dirhams. Sur quoi donne-t-il ?", choix: ["Sur deux cent trente", "Sur deux cents", "Sur trente", "Sur rien"], bonne: 0, explication: "« وَمَا زَادَ عَلَى ذَلِكَ قَلَّ أَوْ كَثُرَ أُخْرِجَ مِنْهُ رُبْعُ عُشْرِهِ » (al-Mudawwana, dans Mawāhib)." },
      { q: "Pourquoi les savants parlent-ils de grains d'orge ?", choix: ["Pour payer en orge", "Parce que l'orge est chère", "Pour fixer la taille des pièces", "Pour fixer un poids qui ne change pas"], bonne: 3, explication: "Les pièces changent, le poids non : « وَزْنُهُ اثْنَانِ وَسَبْعُونَ حَبَّةً » (Ibn ʿArafa), pour le dinar." },
      { q: "Mise en situation : une vieille pièce d'argent pèse la moitié du dirham légal. Combien en faut-il pour atteindre le minimum ?", choix: ["Cent", "Quatre cents", "Deux cents", "Six cents"], bonne: 1, explication: "C'est le poids qui compte : deux fois plus légères, il en faut deux fois plus." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "290-292" },
    alertes: [
      "Les textes lus donnent ce minimum en pièces et en grains d'orge. Aucun ne le convertit en grammes : la fiche ne donne pas d'équivalence.",
      "Ils parlent d'or, d'argent et de pièces de cuivre. Ils ne disent rien des billets ni des comptes en banque.",
      "La phrase de Khalīl est imprimée dans Mawāhib sans le signe « ص ». L'exemple est un calcul de notre part.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 455 (Shamela 21604, page 454) ; témoins : al-Kharashī et al-ʿAdawī (91/531–532) ; al-Mawwāq (21611/861–862) ; ʿUlaysh (21614/561) ; Ibn ʿArafa (16968/405–406)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-01b",
    kitab: "zak", bab: "01", fasl: "03", ordre: 1,
    titre: "On additionne l'or et l'argent : un dinar compte pour dix dirhams",
    titre_ar: "أَوْ مُجَمَّعٍ مِنْهُمَا بِالْجُزْءِ",
    objectif: "Savoir réunir son or et son argent pour voir si l'on atteint le minimum.",
    matn: "أَوْ مُجَمَّعٍ مِنْهُمَا بِالْجُزْءِ",
    regle_pratique: "Celui qui a un peu d'or et un peu d'argent les additionne. Chaque dinar compte toujours pour dix dirhams, quel que soit son prix réel. Si le total fait deux cents dirhams, il donne sur l'un et sur l'autre.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Dix dinars, c'est la moitié du minimum en or. Cent dirhams, la moitié du minimum en argent. Deux moitiés font un tout : la zakât est due. C'est ce que veut dire بِالْجُزْءِ, « par parts ». On aurait pu faire autrement, et demander : combien valent ces dinars au marché ? Mālik refuse. Une belle pièce peut valoir plus de dix dirhams ; elle n'en compte pas moins pour dix. Prenons cent dirhams et neuf dinars. Neuf dinars comptent pour quatre-vingt-dix. Total : cent quatre-vingt-dix. Il en manque dix, et rien n'est dû, même si ces neuf dinars se vendent cent dirhams.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "On réunit l'or et l'argent, un dinar pour dix dirhams, et l'on donne un quarantième de chacun.", statut: "non_precise" },
      { auteur: "Ibn Lubāba ; Ibn ʿAbd al-Barr l'approuve (par Ibn ʿArafa)", avis: "On ne les additionne pas.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « لِأَنَّ كُلَّ دِينَارٍ يُقَابِلُ عَشَرَةَ دَرَاهِمَ » et « لَا بِالْجُودَةِ وَالرَّدَاءَةِ وَالْقِيمَةِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Dans d'autres chapitres, le dinar vaut douze dirhams : pour le prix du sang, la dot minimale et le vol. Il en vaut dix pour la zakât et pour l'impôt des non-musulmans (al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Un homme possède cent cinquante dirhams et cinq dinars. Les cinq dinars comptent pour cinquante. Total : deux cents. Il donne un quarantième des dirhams, soit trois dirhams et trois quarts, et un quarantième des dinars, soit un huitième de dinar.",
    erreurs_frequentes: [
      "Convertir l'or en argent au prix du jour pour savoir si l'on atteint le minimum.",
      "Se croire dispensé parce qu'aucun des deux n'atteint son propre minimum."
    ],
    termes: [
      { ar: "دِينَار", translit: "dînâr", def: "Pièce d'or ; pour la zakât, un poids fixe : soixante-douze grains d'orge moyens." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Pour la zakât, combien de dirhams compte un dinar ?", choix: ["Douze", "Vingt", "Cela dépend du marché", "Dix"], bonne: 3, explication: "« لِأَنَّ كُلَّ دِينَارٍ يُقَابِلُ عَشَرَةَ دَرَاهِمَ » (al-Dardīr)." },
      { q: "Mise en situation : quelqu'un a cent vingt dirhams et sept dinars. Que doit-il ?", choix: ["Une part sur deux cents", "Rien, le total fait cent quatre-vingt-dix", "Une part sur les dinars", "Une part sur les dirhams"], bonne: 1, explication: "Sept dinars comptent pour soixante-dix : cent vingt et soixante-dix font cent quatre-vingt-dix." },
      { q: "Ses dinars sont très beaux et valent douze dirhams au marché. Est-ce que cela change le compte ?", choix: ["Oui, on compte douze", "Oui, on compte onze", "Non, on compte dix", "Oui, s'il les vend"], bonne: 2, explication: "« قِيمَتُهَا مِائَةُ دِرْهَمٍ فَلَا زَكَاةَ عَلَيْهِ » (al-Mudawwana, par al-Mawwāq), au sujet de cent dirhams et neuf dinars." },
      { q: "Le total atteint le minimum. Sur quoi donne-t-on ?", choix: ["Sur l'or et sur l'argent", "Sur l'or seulement", "Sur l'argent seulement", "Sur le plus abondant"], bonne: 0, explication: "« وَيُخْرِجُ رُبْعَ عُشْرِ كُلِّ صِنْفٍ مِنْهَا » (al-Mudawwana, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "290, 292" },
    alertes: [
      "Texte : ʿUlaysh (21614/561) porte « تِسْعَةَ عَشَرَ دِينَارًا أَوْ عَشَرَةَ دَرَاهِمَ », « dix-neuf dinars ou dix dirhams » ; lecture proposée : « وَعَشَرَةَ », « et dix », car c'est la somme qui fait le minimum (n° 1620).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 455 (Shamela 21604, page 454) ; témoins : al-Kharashī et al-ʿAdawī (91/531) ; al-Mawwāq (21611/862) ; ʿUlaysh (21614/561) ; Ibn ʿArafa (16968/408)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-01c",
    kitab: "zak", bab: "01", fasl: "03", ordre: 1,
    titre: "On donne un quarantième",
    titre_ar: "رُبُعُ الْعُشْرِ",
    objectif: "Savoir calculer la part à donner sur l'or et l'argent.",
    matn: "رُبُعُ الْعُشْرِ",
    regle_pratique: "On donne un quarantième de tout l'or et de tout l'argent que l'on possède, dès que l'on atteint le minimum : cinq dirhams sur deux cents, un demi-dinar sur vingt.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Khalīl dit « le quart du dixième ». Un dixième de deux cents, c'est vingt ; le quart de vingt, c'est cinq. Autrement dit : un quarantième, ou deux et demi pour cent. La part est plus faible que pour les récoltes. Elle porte sur tout, sans palier. Et si le surplus est si petit qu'on ne peut pas le couper en quarante ? Ibn Nājī conseille d'acheter avec lui quelque chose qui se partage, comme du grain, et d'en donner un quarantième. Un mot sur les pièces de cuivre, les فُلُوس (foulous). Mālik est clair : même si elles valent deux cents dirhams, elles ne sont pas soumises à la zakât. Mais celui qui en fait commerce les compte comme une marchandise (ʿUlaysh).",
    aqwal: [
      { auteur: "Al-Mudawwana (dans Mawāhib)", avis: "Pas de zakât sur des pièces de cuivre valant deux cents dirhams.", statut: "non_precise" },
      { auteur: "Le cadi ʿAbd al-Wahhāb, at-Talqīn (dans Mawāhib)", avis: "On donne sur le surplus « autant que possible ». La plupart y voient une simple explication ; Ibn ʿArafa, un autre avis, qu'il refuse.", statut: "qawl" }
    ],
    muatamad: "Confirmé pour les pièces de cuivre : « أَنَّهُ لَا زَكَاةَ فِي الْفُلُوسِ النُّحَاسِ وَهُوَ الْمَذْهَبُ » (al-Dardīr) ; pour la part : « وَهُوَ خَمْسَةُ دَرَاهِمَ وَنِصْفُ دِينَارٍ » (ʿUlaysh).",
    tarjih_hattab: "Sur le surplus trop petit pour être partagé, il trouve claire l'explication d'Ibn Nājī : on donne tout ce qu'il est possible de donner, au besoin en achetant de quoi partager. Cela accorde les deux phrases.",
    tanbihat: [],
    divergences: [],
    exemple: "Un homme possède trois cent soixante dirhams d'argent depuis un an. Un dixième fait trente-six, et le quart de trente-six fait neuf. Il donne neuf dirhams.",
    erreurs_frequentes: [
      "Donner un dixième, comme pour une récolte arrosée par la pluie.",
      "Ne donner que sur ce qui dépasse le minimum."
    ],
    termes: [
      { ar: "رُبُعُ الْعُشْرِ", translit: "roubouʿou l-ʿouchr", def: "Le quart du dixième, c'est-à-dire un quarantième : la part à donner sur l'or et l'argent." },
      { ar: "فُلُوس", translit: "foulous", def: "Petites pièces de cuivre, distinctes des dinars d'or et des dirhams d'argent." }
    ],
    quiz: [
      { q: "Quelle part donne-t-on sur l'or et l'argent ?", choix: ["Un dixième", "Un quarantième", "Un vingtième", "Un cinquième"], bonne: 1, explication: "« أَيْ وَالْوَاجِبُ رُبْعُ الْعُشْرِ فِي مِائَتَيْ دِرْهَمٍ » (al-Kharashī)." },
      { q: "Mise en situation : quelqu'un possède quarante dinars d'or depuis un an. Que donne-t-il ?", choix: ["Quatre dinars", "Deux dinars", "Un demi-dinar", "Un dinar"], bonne: 3, explication: "Un quarantième de quarante : un dinar." },
      { q: "Quelqu'un garde chez lui des pièces de cuivre valant trois cents dirhams. Que doit-il, d'après la Mudawwana ?", choix: ["Rien", "Un quarantième", "Un dixième", "La moitié d'un quarantième"], bonne: 0, explication: "« إذَا كَانَ عِنْدَهُ فُلُوسٌ فِيهَا مِائَتَا دِرْهَمٍ فَلَا زَكَاةَ عَلَيْهِ » (dans Mawāhib)." },
      { q: "Et s'il fait commerce de ces pièces de cuivre ?", choix: ["Rien non plus", "Il donne un dixième", "Il les compte comme une marchandise", "Il doit les fondre"], bonne: 2, explication: "« زُكِّيَتْ زَكَاةَ عَرْضِ التِّجَارَةِ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "290-292" },
    alertes: [
      "Les textes jugent les pièces de cuivre de leur temps, quand l'or et l'argent servaient de monnaie. Ils ne parlent pas des billets ni des comptes d'aujourd'hui : on ne peut pas tirer de cette fiche une règle pour eux. Il faut interroger un savant.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 455 (Shamela 21604, page 454) ; témoins : al-Kharashī et al-ʿAdawī (91/531–533) ; al-Mawwāq (21611/861–863) ; ʿUlaysh (21614/561)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-02",
    kitab: "zak", bab: "01", fasl: "03", ordre: 2,
    titre: "Même si l'argent appartient à un enfant ou à un malade mental",
    titre_ar: "وَإِنْ لِطِفْلٍ أَوْ مَجْنُونٍ",
    objectif: "Savoir si l'argent d'un enfant est soumis à la zakât, et qui la donne.",
    matn: "وَإِنْ لِطِفْلٍ أَوْ مَجْنُونٍ",
    regle_pratique: "L'or et l'argent d'un enfant, ou d'une personne qui n'a pas sa raison, sont soumis à la zakât comme ceux de n'importe qui. C'est le tuteur qui la donne, en la prenant sur leurs biens.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si le tuteur ne l'a pas donnée, l'enfant devenu majeur la donne pour les années passées, une fois ses biens reçus (an-Nawādir, dans Mawāhib)."
    },
    explication: "Un enfant ne prie pas par obligation, il ne jeûne pas par obligation. Pourquoi son argent serait-il soumis à la zakât ? Parce que la zakât dépend de la richesse, et non de l'âge. Posséder le minimum pendant un an suffit à la rendre due. L'enfant, lui, n'est chargé de rien : l'ordre s'adresse à son tuteur. At-Tawḍīḥ rappelle une parole de ʿUmar : faites fructifier les biens des orphelins, pour que la zakât ne les ronge pas. Le tuteur n'y est pas obligé, mais c'est une bonne chose. Il fait bien de donner la zakât devant témoins et de dire pour qui il la donne. S'il ne l'a pas fait, on le croit, pourvu qu'il soit digne de confiance.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "La zakât est due sur les biens des enfants et des orphelins : argent, récoltes, bétail, marchandises. Ibn al-Qāsim y ajoute ceux qui n'ont pas leur raison.", statut: "non_precise" },
      { auteur: "Avis déduit par al-Lakhmī (dans at-Tawḍīḥ et Mawāhib)", avis: "On pourrait discuter pour l'argent que personne ne fait fructifier. Ibn Bashīr et d'autres refusent cette déduction.", statut: "qawl" },
      { auteur: "Abū Ḥanīfa (dans Mawāhib)", avis: "Pas de zakât sur l'argent de l'enfant.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَالْعِبْرَةُ بِمَذْهَبِ الْوَصِيِّ فِي الْوُجُوبِ وَعَدَمِهِ لَا بِمَذْهَبِ أَبِيهِ وَلَا بِمَذْهَبِ الطِّفْلِ » (al-Dardīr) : la zakât est due si le tuteur suit une école qui la rend obligatoire.",
    tarjih_hattab: "Yūsuf ibn ʿUmar rapporte de Mālik que les petits n'ont pas de zakât sur leur argent. Al-Ḥaṭṭāb répond que l'on ne connaît pas cette parole de Mālik, et que tous les autres textes la démentent.",
    tanbihat: [
      "Le tuteur suit une école qui n'impose pas cette zakât, et ne la donne pas. L'enfant grandit et choisit une école qui l'impose : il la donne pour les années passées. S'il choisit une école qui ne l'impose pas, il ne doit rien (al-Dasūqī).",
      "Un adulte qui dépense sans mesure et que l'on a placé sous tutelle doit aussi la zakât, de l'avis de tous (al-Ḥaṭṭāb)."
    ],
    divergences: [],
    exemple: "Younes a neuf ans. À la mort de son père, il a reçu trente dinars d'or, que son oncle garde pour lui. Une année passe après la réception. L'oncle prend trois quarts de dinar sur cet or, un quarantième, et les donne aux pauvres devant sa femme et son frère, en disant : « C'est la zakât de Younes. »",
    erreurs_frequentes: [
      "Attendre la majorité de l'enfant en croyant que rien n'est dû avant.",
      "Croire que le tuteur doit la payer de sa poche."
    ],
    termes: [
      { ar: "وَلِيُّ الْيَتِيمِ", translit: "waliyyou l-yatîm", def: "Tuteur de l'orphelin : celui qui a la charge de l'enfant et de ses biens." }
    ],
    quiz: [
      { q: "Pourquoi l'argent d'un enfant est-il soumis à la zakât ?", choix: ["L'enfant doit s'exercer", "Son père la devait déjà", "Il est toujours riche", "Elle dépend de la richesse, et non de l'âge"], bonne: 3, explication: "« أَنَّ الشَّارِعَ جَعَلَ مِلْكَ النِّصَابِ سَبَبًا فِي الزَّكَاةِ » (ʿUlaysh)." },
      { q: "À qui s'adresse l'ordre de la donner ?", choix: ["À l'enfant", "Au maître d'école", "Au tuteur", "Aux voisins"], bonne: 2, explication: "« الْمُخَاطَبُ بِزَكَاةِ مَالِ الصَّبِيِّ وَالْمَجْنُونِ وَلِيُّهُمَا » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : tu deviens majeur et tu apprends que ton tuteur n'a jamais donné la zakât de ton or. Que fais-tu ?", choix: ["Rien, tu étais enfant", "Tu la donnes pour les années passées", "Tu commences une nouvelle année", "Tu donnes la moitié"], bonne: 1, explication: "« فَلْيُزَكِّ الْيَتِيمُ إذَا قَبَضَهُ لِمَاضِي السِّنِينَ » (an-Nawādir, dans Mawāhib)." },
      { q: "Le tuteur dit avoir donné la zakât, mais sans témoins. Le croit-on ?", choix: ["Oui, s'il est digne de confiance", "Non, jamais", "Oui, s'il est riche", "Non, il doit la redonner"], bonne: 0, explication: "« فَإِنْ لَمْ يُشْهِدْ وَكَانَ مَأْمُونًا صُدِّقَ » (Ibn Ḥabīb, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "292-294" },
    alertes: [
      "Al-Ḥaṭṭāb consacre une longue page au tuteur d'un pays où le juge suit l'école hanafite : craint-on que ce juge l'oblige à rembourser ? La fiche n'en garde que la règle générale.",
      "Le tuteur qui avait emprunté l'argent de l'enfant : l'enfant ne donne que pour une seule année (an-Nawādir, dans Mawāhib).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 455 (Shamela 21604, page 454) ; témoins : al-Kharashī et al-ʿAdawī (91/532) ; al-Mawwāq (21611/863–864) ; ʿUlaysh (21614/561–562) ; at-Tawḍīḥ (14442/723)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-03",
    kitab: "zak", bab: "01", fasl: "03", ordre: 3,
    titre: "Même si les pièces pèsent un peu moins que leur poids",
    titre_ar: "أَوْ نَقَصَتْ",
    objectif: "Savoir compter des pièces usées, un peu plus légères que leur poids normal.",
    matn: "أَوْ نَقَصَتْ",
    regle_pratique: "Des pièces d'or ou d'argent un peu trop légères comptent comme des pièces entières, à condition que tout le monde les accepte au même prix que les bonnes. Si l'écart est important, il faut atteindre le poids du minimum.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Des pièces nettement trop légères et refusées au prix des bonnes : rien n'est dû tant que leur poids réel n'atteint pas le minimum (al-Dardīr)."
    },
    explication: "À force de passer de main en main, une pièce s'use. Vingt dinars usés ne pèsent plus tout à fait vingt dinars. La zakât est-elle due ? Oui, dit Khalīl, si elles « circulent comme les pièces entières ». On regarde ce que l'on peut acheter avec. Une marchandise à vingt dinars neufs se vend-elle aussi pour vingt dinars usés ? Alors l'usure ne compte pas. Khalīl ne fixe pas de limite. Les commentateurs en posent une : l'écart doit être petit, un ou deux grains par pièce. C'est la position de Mālik, d'Ibn al-Qāsim et de Saḥnūn. Al-Ḥaṭṭāb note d'ailleurs que cela va de soi : une pièce qui a perdu beaucoup de son poids ne passe plus pour une bonne.",
    aqwal: [
      { auteur: "Mālik, Ibn al-Qāsim et Saḥnūn (par al-Dasūqī)", avis: "La zakât est due si l'écart est petit et que les pièces circulent comme les bonnes.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb ; aussi dans le livre d'Ibn al-Mawwāz (par al-Mawwāq)", avis: "Elle est due dès que les pièces circulent comme les bonnes, que l'écart soit petit ou grand. Al-Lakhmī choisit cet avis, et Ibn al-Ḥājib le suit.", statut: "qawl" }
    ],
    muatamad: "Confirmé pour un écart léger : « وَهُوَ الصَّوَابُ إذْ هُوَ قَوْلُ مَالِكٍ وَابْنِ الْقَاسِمِ وَسَحْنُونٍ » (al-Dasūqī).",
    tarjih_hattab: "Il lit Khalīl de la même façon : un écart important et une circulation normale ne vont pas ensemble.",
    tanbihat: [
      "Moins de vingt pièces, mais plus lourdes, si bien que le poids y est : la zakât est due (al-Ḥaṭṭāb, al-Dasūqī).",
      "Si toutes les pièces d'un pays deviennent plus légères, il n'y a plus de pièces entières pour comparer. On revient alors au poids (al-Mawwāq)."
    ],
    divergences: [
      "Ce qu'est un petit écart : un ou deux grains, même si toutes les balances le montrent (ʿAbd al-Wahhāb, avis déclaré mashhûr dans ash-Shāmil) ; seulement si les balances ne sont pas d'accord entre elles (al-Abharī, Ibn al-Qaṣṣār)."
    ],
    exemple: "Un marchand d'autrefois a vingt dinars un peu usés : il manque un grain à chacun. Au marché, on les prend comme des neufs. Au bout d'un an, il donne un demi-dinar. Son voisin a vingt dinars rognés, qui ont perdu la moitié de leur poids et que l'on refuse. Il ne doit rien : il lui en faudrait quarante.",
    erreurs_frequentes: [
      "Se dispenser de la zakât pour quelques grains manquants.",
      "Compter des pièces très abîmées comme si elles étaient entières."
    ],
    termes: [
      { ar: "دِينَار", translit: "dînâr", def: "Pièce d'or ; pour la zakât, un poids fixe : soixante-douze grains d'orge moyens." }
    ],
    quiz: [
      { q: "Que veut dire « elles circulent comme les pièces entières » ?", choix: ["Elles sont neuves", "Elles viennent du même pays", "On achète avec elles la même chose", "Elles brillent autant"], bonne: 2, explication: "« بِأَنْ يُشْتَرَى بِهَا مَا يُشْتَرَى بِالْكَامِلَةِ » (ʿUlaysh)." },
      { q: "Quel écart de poids accepte-t-on, selon l'avis suivi ?", choix: ["Un petit écart", "N'importe quel écart", "La moitié", "Aucun"], bonne: 0, explication: "« نَقْصًا لَا يَحُطُّهَا عَنْ الرَّوَاجِ » (al-Dardīr), comme un grain ou deux." },
      { q: "Quelqu'un a quinze pièces d'or lourdes, qui pèsent ensemble vingt dinars. Que doit-il ?", choix: ["Rien, il n'a pas vingt pièces", "Un demi-dinar", "Un dinar", "Quinze quarantièmes de dinar"], bonne: 1, explication: "Le poids y est : « وَالْوَزْنُ كَامِلٌ فَتَجِبُ الزَّكَاةُ فِيهَا » (al-Ḥaṭṭāb). Un quarantième de vingt fait un demi." },
      { q: "Mise en situation : dans un récit ancien, un homme a deux cents dirhams dont on a rogné la moitié du poids. Les marchands n'en veulent plus. Doit-il la zakât ?", choix: ["Oui, il a deux cents pièces", "Oui, sur la moitié", "Oui, s'il est riche", "Non, le poids n'y est pas"], bonne: 3, explication: "« وَأَمَّا نَاقِصَةُ الْوَزْنِ فَلَا زَكَاةَ فِيهَا قَطْعًا » (al-Dardīr), quand elles ne circulent pas comme les bonnes." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "294" },
    alertes: [
      "Al-Ḥaṭṭāb (569/844) ouvre ce segment par « فَلَا خِلَافَ فِي سُقُوطِ الزَّكَاةِ », « on s'accorde à dire que rien n'est dû », juste après « elles circulent comme les pièces entières ». La suite de sa phrase, Khalīl et tous les témoins disent l'inverse ; lecture proposée : « فِي وُجُوبِ الزَّكَاةِ », « que la zakât est due » (n° 1621).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 455–456 (Shamela 21604, pages 454–455) ; témoins : al-Kharashī et al-ʿAdawī (91/532) ; al-Mawwāq (21611/864–865) ; ʿUlaysh (21614/562–563) ; Ibn ʿArafa (16968/406)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-04",
    kitab: "zak", bab: "01", fasl: "03", ordre: 4,
    titre: "Même si le métal est de mauvaise qualité",
    titre_ar: "أَوْ بِرَدَاءَةِ أَصْلٍ",
    objectif: "Savoir compter un or ou un argent naturellement médiocre.",
    matn: "أَوْ بِرَدَاءَةِ أَصْلٍ",
    regle_pratique: "Un or ou un argent de mauvaise qualité, tel que la mine l'a donné et sans rien d'ajouté, compte pour tout son poids. La zakât est due, même s'il se vend moins cher qu'un bel or.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Toutes les mines ne donnent pas le même or. L'un est d'un beau jaune, l'autre est terne. On n'y a rien mêlé : c'est de l'or, simplement moins beau. Il compte donc pour ce qu'il pèse. Ibn ʿAbd al-Barr compare avec les dattes : une datte médiocre compte dans la récolte comme une belle. Khalīl semble demander en plus que ces pièces circulent comme les bonnes. Al-Dardīr l'écarte pour ce cas : la zakât est due dans tous les cas. La condition vise les pièces trop légères (fiche précédente) et les pièces mélangées (fiche suivante).",
    aqwal: [
      { auteur: "Ibn ʿArafa (dans Mawāhib)", avis: "L'or ou l'argent dont seule la mine est mauvaise compte comme de l'or ou de l'argent pur.", statut: "non_precise" },
      { auteur: "Al-Bājī (dans Mawāhib)", avis: "Si ce métal perd du poids quand on l'affine, il n'a pas trouvé de texte. Son avis : une petite perte ne compte pas, si le métal circule comme le pur ; sinon, on ne compte que le pur.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَأَمَّا رَدِيئَةُ الْمَعْدِنِ الْكَامِلَةِ وَزْنًا فَالزَّكَاةُ فِيهَا قَطْعًا وَإِنْ لَمْ تَرُجْ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Le métal qui perd du poids quand on l'affine : al-Ḥaṭṭāb et al-Kharashī suivent al-Bājī et lui appliquent la condition de circulation ; al-Dardīr et al-Dasūqī répondent qu'un métal naturel, sans ajout, ne peut rien perdre de cette façon.",
      "Un métal si mauvais qu'on ne le tient plus pour de l'or ou de l'argent : pas de zakât (ʿUlaysh)."
    ],
    exemple: "Un orfèvre d'autrefois garde deux cents dirhams d'un argent terne, sorti tel quel d'une mine pauvre. Il se vend un peu moins cher que l'argent fin. Un an passe : il donne cinq dirhams de cet argent.",
    erreurs_frequentes: [
      "Compter la valeur de vente au lieu du poids.",
      "Confondre un métal naturellement médiocre et un métal que l'on a mélangé."
    ],
    termes: [
      { ar: "مَعْدِن", translit: "maʿdin", def: "Gisement, mine ; par extension, le minéral resté dans son gisement." }
    ],
    quiz: [
      { q: "Ton argent vient d'une mine médiocre, sans aucun ajout. Que comptes-tu ?", choix: ["Rien", "Tout son poids", "La moitié", "Son prix de vente"], bonne: 1, explication: "« فَالزَّكَاةُ فِيهَا قَطْعًا وَإِنْ لَمْ تَرُجْ » (al-Dardīr)." },
      { q: "À quoi Ibn ʿAbd al-Barr compare-t-il cet or ?", choix: ["À du cuivre", "À des bijoux", "À des dattes médiocres", "À une dette"], bonne: 2, explication: "« كَمَا أَنَّ رَدِيءَ التَّمْرِ وَرَفِيعَهُ سَوَاءٌ » (Ibn ʿAbd al-Barr, par al-Mawwāq)." },
      { q: "Pourquoi al-Dardīr refuse-t-il d'en compter seulement « la part pure » ?", choix: ["C'est trop long", "Le feu l'abîme", "Le prix baisserait", "Il n'y a rien de mêlé à retirer"], bonne: 3, explication: "« إذْ لَيْسَ فِيهَا دَخِيلٌ حَتَّى تَخْلُصَ مِنْهُ » (al-Dardīr)." },
      { q: "Mise en situation : un homme a vingt dinars d'un or terne, qui pèsent bien leur poids. On les échange contre dix-huit dinars d'un bel or. Que doit-il ?", choix: ["Un demi-dinar de cet or", "Rien, il n'a que dix-huit dinars", "Dix-huit quarantièmes", "Un dinar"], bonne: 0, explication: "On regarde le poids : vingt dinars, dont un quarantième fait un demi." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "294" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 456 (Shamela 21604, page 455) ; témoins : al-Kharashī et al-ʿAdawī (91/532) ; al-Mawwāq (21611/865) ; ʿUlaysh (21614/562–563) ; Ibn ʿArafa (16968/408)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-05",
    kitab: "zak", bab: "01", fasl: "03", ordre: 5,
    titre: "Même si un autre métal y est mêlé, quand les pièces circulent comme les bonnes",
    titre_ar: "أَوْ إضَافَةٍ وَرَاجَتْ كَكَامِلَةٍ",
    objectif: "Savoir compter des pièces où l'on a ajouté du cuivre.",
    matn: "أَوْ إضَافَةٍ وَرَاجَتْ كَكَامِلَةٍ",
    regle_pratique: "Des pièces d'or ou d'argent mêlées d'un peu de cuivre comptent pour tout leur poids, si on les accepte partout au même prix que des pièces pures.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "L'argent pur est trop mou pour faire une bonne pièce. En le frappant, on y ajoute souvent un peu de cuivre. Parfois aussi, on en ajoute pour tromper. La pièce est alors مَغْشُوش (maghchoûch), mélangée. Faut-il retirer le cuivre du compte ? On pose la même question que pour les pièces légères : au marché, passe-t-elle comme une pure ? Si oui, on n'entre pas dans ce détail, et la pièce compte en entier. Al-Bājī dit la même chose de ce que l'on ajoute par nécessité, pour pouvoir la frapper. Ibn Rushd est plus strict : pour lui, on ne compte jamais que le métal pur.",
    aqwal: [
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "Ce qu'on ajoute par nécessité pour frapper la pièce compte comme du pur ; au-delà, on ne compte que le pur. Le cadi ʿAbd al-Wahhāb donne une mesure : un soixantième, environ.", statut: "qawl" },
      { auteur: "Ibn al-Fakhkhār (par Ibn ʿArafa)", avis: "Si l'ajout est plus petit que le métal pur, toute la pièce compte comme pure.", statut: "qawl" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Le plus juste est de ne compter que le métal pur.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَمِنْ الْمُضَافَةِ فِي التَّعَامُلِ (كَكَامِلَةٍ) فَتَجِبُ الزَّكَاةُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "« Circuler comme » veut dire : ce que l'on achète avec vingt pièces pures, on l'achète aussi avec vingt pièces mélangées. S'il en faut vingt et une, elles ne circulent pas comme les pures (al-Dasūqī, al-ʿAdawī)."
    ],
    divergences: [],
    exemple: "Dans une ville d'autrefois, l'atelier du sultan met un peu de cuivre dans tous ses dirhams. Personne ne fait la différence. Un habitant en possède deux cents depuis un an. Il donne cinq dirhams, sans chercher combien de cuivre ils contiennent.",
    erreurs_frequentes: [
      "Faire affiner ses pièces alors que tout le monde les prend comme des pures.",
      "Compter comme pures des pièces que les marchands prennent à prix réduit."
    ],
    termes: [
      { ar: "مَغْشُوش", translit: "maghchoûch", def: "Mélangé : or ou argent auquel on a ajouté un autre métal, comme le cuivre." }
    ],
    quiz: [
      { q: "Des dirhams contiennent un peu de cuivre, mais on les accepte comme des purs. Que comptes-tu ?", choix: ["Rien", "Seulement l'argent", "Tout leur poids", "La moitié"], bonne: 2, explication: "« وَرَاجَتْ كَكَامِلَةٍ » (Khalīl) : ils circulent comme les bons." },
      { q: "Comment savoir si une pièce « circule comme une pure » ?", choix: ["En la pesant", "En voyant si elle achète la même chose", "En la goûtant", "En lisant sa date"], bonne: 1, explication: "« بِأَنْ يُشْتَرَى بِالْمُضَافَةِ مَا يُشْتَرَى بِالْخَالِصَةِ » (ʿUlaysh)." },
      { q: "Que pense Ibn Rushd ?", choix: ["On ne compte que le métal pur", "On compte tout, toujours", "On compte le cuivre seulement", "On ne donne rien"], bonne: 0, explication: "« أَنَّهُ لَا يُرَاعَى إلَّا الْخَالِصُ » (Ibn Rushd, par al-Mawwāq). Khalīl suit l'autre avis." },
      { q: "Mise en situation : pour un sac de blé, un marchand demande dix dirhams purs, ou onze dirhams mélangés. Ces derniers circulent-ils comme les purs ?", choix: ["Oui, il les accepte", "Oui, à un dirham près", "Oui, si l'on insiste", "Non, il en faut davantage"], bonne: 3, explication: "« وَلَيْسَ الْمُرَادُ أَنَّ كُلًّا يُشْتَرَى بِهِ السِّلْعَةُ وَإِنْ اخْتَلَفَ الصَّرْفُ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "294" },
    alertes: [
      "« L'argent pur est trop mou » est une explication de notre part ; al-Bājī parle seulement d'une « nécessité de la frappe ». « Un soixantième » : le texte dit « un dâniq pour dix », et nous comptons le dâniq pour un sixième de dirham.",
      "Texte : al-Mawwāq (21611/865), citant Ibn Rushd, porte « مَشُوبَيْنِ بِنَجَاسَةٍ », « mêlés d'une impureté » ; lecture proposée : « بِنُحَاسٍ », « de cuivre », comme al-Lakhmī le dit aussitôt après (n° 1622).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 456 (Shamela 21604, page 455) ; témoins : al-Kharashī et al-ʿAdawī (91/532) ; al-Mawwāq (21611/865) ; ʿUlaysh (21614/562) ; Ibn ʿArafa (16968/408)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-06",
    kitab: "zak", bab: "01", fasl: "03", ordre: 6,
    titre: "Sinon, on ne compte que l'or ou l'argent pur",
    titre_ar: "وَإِلَّا حُسِبَ الْخَالِصُ",
    objectif: "Savoir calculer sur des pièces mélangées que l'on n'accepte pas comme des pures.",
    matn: "وَإِلَّا حُسِبَ الْخَالِصُ",
    regle_pratique: "Si des pièces mélangées valent moins que des pures au marché, on calcule combien elles contiennent d'or ou d'argent. La zakât est due seulement si ce métal pur atteint le minimum.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si le métal pur n'atteint pas le minimum, rien n'est dû (al-Dardīr)."
    },
    explication: "C'est l'autre moitié de la règle précédente. Les marchands ne s'y trompent pas : ces pièces contiennent trop de cuivre, et ils les prennent à prix réduit. On fait alors comme si on les avait fondues et purifiées. Combien resterait-il d'argent ? C'est ce poids-là que l'on compare au minimum. Pas besoin de les fondre pour de bon, il suffit de calculer. Et le cuivre qu'elles contiennent ? Il est traité comme un objet quelconque : rien n'est dû si on le garde, mais il entre dans le compte si on en fait commerce (ʿUlaysh). Cette règle ne vaut que pour les pièces mélangées. Pour les pièces trop légères, il n'y a rien à purifier : on attend d'avoir le poids (fiche 03).",
    aqwal: [
      { auteur: "Al-Lakhmī (dans Mawāhib)", avis: "On regarde le poids de l'argent, et la valeur du cuivre qui s'y trouve.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « عَلَى تَقْدِيرِ التَّصْفِيَةِ فِي الْمُضَافَةِ فَإِنْ بَلَغَ نِصَابًا زُكِّيَ وَإِلَّا فَلَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Comment compter le cuivre quand on fait commerce ? Le commerçant qui vend et achète sans cesse l'estime chaque année ; celui qui attend une hausse donne la zakât quand il vend (al-Ḥaṭṭāb). Ces deux façons seront expliquées avec les marchandises."
    ],
    divergences: [
      "Al-Ḥaṭṭāb et al-Kharashī appliquent aussi ce calcul au métal médiocre qui perd du poids quand on l'affine ; al-Dardīr le réserve aux pièces mélangées (voir la fiche 04)."
    ],
    exemple: "Un homme d'autrefois possède trois cents dirhams, dont un tiers du poids est du cuivre. On les accepte mal. Il calcule l'argent pur : deux cents. Le minimum est atteint, et il donne cinq dirhams d'argent pur. Avec deux cent quarante de ces pièces, il aurait eu cent soixante d'argent, et n'aurait rien dû.",
    erreurs_frequentes: [
      "Compter le poids total de pièces que les marchands refusent au prix des pures.",
      "Croire que l'on ne doit rien dès que l'or ou l'argent est mélangé."
    ],
    termes: [
      { ar: "مَغْشُوش", translit: "maghchoûch", def: "Mélangé : or ou argent auquel on a ajouté un autre métal, comme le cuivre." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Des pièces mélangées sont prises à prix réduit. Que compare-t-on au minimum ?", choix: ["Le métal pur qu'elles contiennent", "Leur nombre", "Leur poids total", "Le poids du cuivre"], bonne: 0, explication: "« وَإِلَّا حُسِبَ الْخَالِصُ » (Khalīl)." },
      { q: "Mise en situation : tu as deux cent cinquante dirhams anciens, à moitié en cuivre, que personne ne prend au prix des purs. Que dois-tu ?", choix: ["Une part sur deux cent cinquante", "Une part sur cent vingt-cinq", "Une part sur deux cents", "Rien"], bonne: 3, explication: "L'argent pur fait cent vingt-cinq dirhams, moins de deux cents : rien n'est dû." },
      { q: "Faut-il fondre les pièces pour connaître leur part d'argent ?", choix: ["Oui, toujours", "Oui, devant un juge", "Non, un calcul suffit", "Oui, chaque année"], bonne: 2, explication: "« عَلَى فَرْضِ تَصْفِيَتِهَا » (ʿUlaysh) : on fait comme si elles étaient purifiées." },
      { q: "Et le cuivre de ces pièces, si l'on ne fait que les garder ?", choix: ["Il compte comme de l'argent", "Il n'est pas soumis à la zakât", "On en donne un dixième", "On le donne aux pauvres"], bonne: 1, explication: "« وَحُكْمُ النُّحَاسِ الَّذِي فِيهَا حُكْمُ الْعَرْضِ » (ʿUlaysh) : comme un objet que l'on garde pour soi." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "294-295" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 456 (Shamela 21604, page 455) ; témoins : al-Kharashī et al-ʿAdawī (91/532) ; al-Mawwāq (21611/865) ; ʿUlaysh (21614/563) ; Ibn ʿArafa (16968/408)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-272 */
  /* Unité 273 — zak-01-03-06b à -12 : être propriétaire, attendre une année ; l'argent que l'on n'a pas chez soi */
  {
    id: "zak-01-03-06b",
    kitab: "zak", bab: "01", fasl: "03", ordre: 6,
    titre: "À condition d'en être pleinement propriétaire",
    titre_ar: "إنْ تَمَّ الْمِلْكُ",
    objectif: "Savoir quel argent compte comme le sien pour la zakât.",
    matn: "إنْ تَمَّ الْمِلْكُ",
    regle_pratique: "On ne doit la zakât que sur l'or et l'argent dont on est vraiment propriétaire. Celui qui garde l'argent d'un autre, ou qui a trouvé un bien perdu, ne la doit pas dessus.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sans propriété pleine et entière, la zakât n'est pas due sur ce bien (al-Dardīr)."
    },
    explication: "Avoir de l'or dans son coffre ne suffit pas. À qui est-il ? Khalīl demande que la مِلْك (milk), la propriété, soit complète. Al-Dardīr y voit deux choses. D'abord, être propriétaire. Celui qui garde un dépôt ne l'est pas, ni celui qui a ramassé une bourse, ni celui qui a volé. Ensuite, l'être pleinement : personne d'autre ne doit avoir de droit sur ce bien. Un homme endetté possède son argent, mais ses créanciers peuvent le lui réclamer. Autrefois, l'esclave pouvait avoir de l'argent, mais son maître pouvait le reprendre. Chez eux, la propriété est incomplète, et des fiches à part en parleront.",
    aqwal: [
      { auteur: "Ibn al-Ḥājib et Khalīl (dans Mawāhib)", avis: "La propriété est une condition de la zakât.", statut: "non_precise" },
      { auteur: "Al-Qarāfī (dans Mawāhib)", avis: "Elle en est plutôt la cause : c'est elle qui apporte la richesse. L'année, elle, est une condition.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَهُوَ مُرَكَّبٌ مِنْ أَمْرَيْنِ الْمِلْكِ وَتَمَامِهِ » (al-Dardīr).",
    tarjih_hattab: "Entre « condition » et « cause », il penche pour al-Qarāfī : « وَالظَّاهِرُ أَنَّهُ سَبَبٌ ». La règle pratique ne change pas.",
    tanbihat: [
      "L'or et l'argent qui ornent la Kaʿba et les mosquées : pas de zakât, pour ʿAbd al-Ḥaqq, qui juge cela plus juste ; pour Ibn Shaʿbān, l'imam la donne (al-Dasūqī, ʿUlaysh)."
    ],
    divergences: [],
    exemple: "Sabrina est trésorière d'un groupe de voisins. Elle garde chez elle, dans une boîte, les bijoux et les pièces d'or qu'on lui a confiés. Il y en a beaucoup. Elle ne doit rien dessus : ils ne sont pas à elle. Chaque propriétaire s'occupe de sa part.",
    erreurs_frequentes: [
      "Donner la zakât sur l'argent d'un autre parce qu'on l'a sous la main.",
      "Se croire dispensé pour un argent que l'on possède, parce qu'il est chez quelqu'un d'autre."
    ],
    termes: [
      { ar: "مِلْك", translit: "milk", def: "Propriété : le droit de disposer librement d'un bien." },
      { ar: "مُودَع", translit: "moûdaʿ", def: "Celui à qui l'on a confié un bien à garder." }
    ],
    quiz: [
      { q: "Un ami t'a confié de l'or à garder. Dois-tu la zakât dessus ?", choix: ["Oui, il est chez toi", "Oui, la moitié", "Non, il n'est pas à toi", "Oui, si tu es pauvre"], bonne: 2, explication: "« فَلَا زَكَاةَ عَلَى حَائِزٍ نِصَابًا غَيْرِ مَالِكٍ لَهُ » (ʿUlaysh)." },
      { q: "Que veut dire une propriété « complète » ?", choix: ["Personne d'autre n'a de droit sur le bien", "On a un titre écrit", "On possède plusieurs biens", "On a payé en une fois"], bonne: 0, explication: "Le débiteur en est l'exemple contraire : ses créanciers ont un droit sur son bien, « فَلَهُمْ فِيهِ حَقٌّ » (al-Dasūqī)." },
      { q: "Mise en situation : tu trouves une bourse pleine d'or et tu la gardes pour la rendre. Une année passe. Que dois-tu ?", choix: ["Un quarantième", "Un cinquième", "La moitié de la bourse", "Rien"], bonne: 3, explication: "« فَلَا زَكَاةَ عَلَى غَاصِبٍ وَمُلْتَقِطٍ لِعَدَمِ الْمِلْكِ » (al-Dardīr). Pour le propriétaire, voir la fiche 11." },
      { q: "Pour al-Qarāfī, qu'est-ce que la propriété, dans la zakât ?", choix: ["Une simple habitude", "Sa cause", "Un détail sans effet", "Un empêchement"], bonne: 1, explication: "« أَنَّهُ سَبَبٌ كَمَا قَالَهُ الْقَرَافِيُّ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "295" },
    alertes: [
      "Le voleur d'argent n'est pas propriétaire ; il doit pourtant la zakât dans un cas, expliqué à la fiche 10.",
      "Le segment porte le signe « ص. », avec un point, dans Mawāhib (569/845) ; le plan, qui le disait absent, est corrigé (v1.11).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 456 (Shamela 21604, page 455) ; témoins : al-Kharashī et al-ʿAdawī (91/533) ; al-Mawwāq (21611/866) ; ʿUlaysh (21614/563)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-07",
    kitab: "zak", bab: "01", fasl: "03", ordre: 7,
    titre: "Et qu'une année soit passée, sauf pour le métal tiré d'une mine",
    titre_ar: "وَحَوْلُ غَيْرِ الْمَعْدِنِ",
    objectif: "Savoir quand donner la zakât de l'or et de l'argent.",
    matn: "وَحَوْلُ غَيْرِ الْمَعْدِنِ",
    regle_pratique: "La zakât de l'or et de l'argent est due quand on les a possédés pendant une année lunaire entière. Une seule exception : l'or et l'argent que l'on tire d'une mine, sur lesquels on donne tout de suite.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Avant la fin de l'année, rien n'est dû (Ibn Rushd, par al-Mawwāq)."
    },
    explication: "Pourquoi attendre un an ? Al-Qarāfī l'explique : il faut laisser au propriétaire le temps de faire fructifier son bien. L'année complète le bienfait de la richesse. Quand elle s'achève, et que le minimum est là, on donne. Le métal sorti de la mine fait exception. Il ressemble à une récolte : on creuse, on extrait, et le gain est là d'un coup. Il n'y a donc rien à attendre, comme pour le blé que l'on moissonne (al-Kharashī). Il en va de même pour certains trésors anciens que l'on déterre à grands frais. La suite du livre parlera des mines et des trésors.",
    aqwal: [
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "La fin de l'année est une condition de la zakât ; pour l'or et l'argent, c'est le passage d'un an.", statut: "non_precise" },
      { auteur: "ʿAbd al-Wahhāb, at-Talqīn (par al-Mawwāq)", avis: "L'année s'applique à tout or et à tout argent, sauf à celui de la mine.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَالزَّكَاةُ بِالْوُجُودِ فِي الرِّكَازِ وَبِإِخْرَاجِهِ أَوْ تَصْفِيَتِهِ فِي الْمَعْدِنِ » (al-Dardīr) : pour eux, pas d'année à attendre.",
    tarjih_hattab: null,
    tanbihat: [
      "Khalīl ne nomme pas le trésor enfoui à côté de la mine. C'est qu'il est rarement soumis à la zakât : le plus souvent, on y prend un cinquième, ce qui est autre chose (al-Ḥaṭṭāb, al-Dasūqī)."
    ],
    divergences: [],
    exemple: "Le 5 ramadan, Omar reçoit trente dinars d'or anciens. Il les garde. Le 5 ramadan suivant, l'année lunaire est finie : il donne trois quarts de dinar. S'il les avait vendus et dépensés au mois de rajab, il n'aurait rien dû.",
    erreurs_frequentes: [
      "Compter une année solaire, qui a environ onze jours de plus.",
      "Attendre un an pour l'or que l'on extrait d'une mine."
    ],
    termes: [
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." },
      { ar: "مَعْدِن", translit: "maʿdin", def: "Gisement, mine ; par extension, le minéral resté dans son gisement." }
    ],
    quiz: [
      { q: "Tu possèdes de l'or au-dessus du minimum. Quand donnes-tu ?", choix: ["Après une année lunaire", "Le jour même", "Tous les six mois", "Quand son prix monte"], bonne: 0, explication: "« وَهُوَ فِي الْعَيْنِ مُضِيُّ عَامٍ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "À quoi al-Kharashī compare-t-il le métal sorti de la mine ?", choix: ["À un cadeau", "À un troupeau", "À une moisson", "À un héritage"], bonne: 2, explication: "« وَأَنَّ خُرُوجَهَا مِنْ الْأَرْضِ كَحَصَادِ الزَّرْعِ » (al-Kharashī)." },
      { q: "Mise en situation : tu as acheté de l'or il y a huit mois lunaires et tu le revends pour payer ton toit. Dois-tu la zakât sur cet or ?", choix: ["Oui, les huit douzièmes", "Non, l'année n'est pas finie", "Oui, en entier", "Oui, sur le prix du toit"], bonne: 1, explication: "« وَشَرْطُ وُجُوبِ الزَّكَاةِ تَمَامُ الْحَوْلِ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "À quoi sert cette attente, selon al-Qarāfī ?", choix: ["À laisser le collecteur arriver", "À peser le métal", "À trouver des pauvres", "À pouvoir faire fructifier son bien"], bonne: 3, explication: "« مُكَمِّلٌ لِنِعْمَةِ الْمِلْكِ بِالتَّمَكُّنِ مِنْ التَّنْمِيَةِ » (al-Qarāfī, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "295" },
    alertes: [
      "Dans l'exemple, l'or est vendu et l'argent dépensé avant la fin de l'année. Si l'on avait gardé le prix de vente, le compte serait différent (fiches 24 et suivantes).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 456–457 (Shamela 21604, pages 455–456) ; témoins : al-Kharashī et al-ʿAdawī (91/533) ; al-Mawwāq (21611/866) ; ʿUlaysh (21614/563)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-08",
    kitab: "zak", bab: "01", fasl: "03", ordre: 8,
    titre: "L'argent confié en dépôt : on paie pour chaque année passée",
    titre_ar: "وَتَعَدَّدَتْ بِتَعَدُّدِهِ فِي مُودَعَةٍ",
    objectif: "Savoir compter la zakât d'un argent laissé plusieurs années en dépôt.",
    matn: "وَتَعَدَّدَتْ بِتَعَدُّدِهِ فِي مُودَعَةٍ",
    regle_pratique: "L'or ou l'argent que l'on a confié à quelqu'un reste à soi. Quand on le reprend après plusieurs années, on donne la zakât pour chacune de ces années.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Tu as laissé ton or chez un ami pendant trois ans. Il n'a pas bougé, il n'a rien rapporté. Pourtant, il était à toi, et tu pouvais le reprendre quand tu voulais. Trois années ont passé : tu donnes trois fois. On commence par la plus ancienne. Attention au calcul : ce que tu donnes pour la première année n'est plus à toi pour la deuxième. Avec quarante dinars, tu donnes un dinar pour la première année ; il en reste trente-neuf pour la deuxième. Et si, à force de donner, on descend au-dessous du minimum, on s'arrête. Faut-il attendre d'avoir repris son dépôt ? C'est ce que dit al-Dardīr. Ibn ʿĀshir trouve plus juste de donner chaque année, avec ce que l'on a sous la main.",
    aqwal: [
      { auteur: "Avis suivi par Khalīl (al-Dasūqī, al-Kharashī)", avis: "On donne pour chaque année passée.", statut: "mashhur" },
      { auteur: "Avis transmis de Mālik (par al-Dasūqī et ʿUlaysh)", avis: "On donne pour une seule année, car cet argent n'a pas pu fructifier.", statut: "qawl" },
      { auteur: "Avis transmis de Mālik par Ibn Nāfiʿ (par al-Dasūqī et ʿUlaysh)", avis: "On ne donne rien pour le passé ; une nouvelle année commence.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنَّهُ يُزَكِّيهَا لِكُلِّ عَامٍ مَضَى بَعْدَ قَبْضِهَا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "L'argent mis de côté pour une dépense reste soumis à la zakât. On envoie de l'argent dans une autre ville pour acheter du blé à manger ; l'année s'achève avant l'achat : la zakât est due (Mālik, transmis par Ashhab, dans Mawāhib).",
      "Le gardien a emprunté le dépôt, ou l'a prêté à un autre. À partir de ce jour, le propriétaire ne donne que pour une seule année : son dépôt est devenu un prêt (an-Nawādir, dans Mawāhib)."
    ],
    divergences: [
      "Faut-il retirer chaque fois ce que l'on a donné ? Oui (al-Dasūqī, ʿUlaysh). Un commentateur cité par al-ʿAdawī répond : seulement si l'on n'a pas d'autres biens qui valent cette zakât.",
      "Ce qu'a transmis Ibn Nāfiʿ : « une nouvelle année » (al-Dasūqī, ʿUlaysh), ou « une seule année » (Ibn Rushd, dans Mawāhib et chez al-Mawwāq)."
    ],
    exemple: "Djamila a confié quarante dinars d'or à sa tante et les reprend deux ans plus tard. Pour la première année, elle donne un dinar. Il en reste trente-neuf. Pour la seconde, elle donne un quarantième de trente-neuf, un peu moins d'un dinar.",
    erreurs_frequentes: [
      "Croire que l'or déposé ailleurs échappe à la zakât.",
      "Ne donner que pour la dernière année."
    ],
    termes: [
      { ar: "مُودَع", translit: "moûdaʿ", def: "Celui à qui l'on a confié un bien à garder." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." }
    ],
    quiz: [
      { q: "Tu reprends un or laissé en dépôt pendant quatre ans. Pour combien d'années donnes-tu ?", choix: ["Une seule", "Quatre", "Aucune", "Deux"], bonne: 1, explication: "« الْمَشْهُورُ أَنَّ الزَّكَاةَ تَتَعَدَّدُ فِي الْعَيْنِ الْمُودَعَةِ بِتَعَدُّدِ الْأَعْوَامِ » (al-Kharashī)." },
      { q: "Par quelle année commence-t-on ?", choix: ["Par la dernière", "Par celle que l'on veut", "Par celle du milieu", "Par la première"], bonne: 3, explication: "« مُبْتَدِئًا بِالْعَامِ الْأَوَّلِ فَمَا بَعْدَهُ » (al-Dasūqī)." },
      { q: "Mise en situation : tu as déposé vingt dinars, tout juste le minimum, et tu les reprends deux ans après. Tu n'as rien d'autre. Que donnes-tu ?", choix: ["Un dinar", "Rien", "Un demi-dinar, pour la première année seulement", "Un dinar et demi"], bonne: 2, explication: "Après le premier demi-dinar, il en reste dix-neuf et demi, moins que le minimum : « فَإِنْ نَقَصَ الْأَخْذُ النِّصَابَ اُعْتُبِرَ » (ʿUlaysh)." },
      { q: "Tu as mis des pièces d'argent de côté pour tes provisions. L'année s'achève, tu n'as rien acheté. Que dit Ashhab, d'après Mālik ?", choix: ["La zakât est due", "Rien n'est dû, c'est pour manger", "On attend l'achat", "On donne la moitié"], bonne: 0, explication: "« مَا أَرَى الزَّكَاةَ إلَّا عَلَيْهِ » (Mālik, dans Mawāhib)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "295-296" },
    alertes: [
      "Le « ص » de Mawāhib ne porte que « فِي مُودَعَةٍ ».",
      "Les textes parlent d'un dépôt d'or ou d'argent gardé tel quel par une personne. Ils ne parlent pas des comptes en banque.",
      "Texte : Mawāhib (569/845), citant Ibn Rushd, porte « هَذَا اعْتِرَافٌ », « c'est un aveu » ; lire « إغْرَاقٌ », « c'est excessif », comme al-Mawwāq (21611/867) (n° 1623).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 457 (Shamela 21604, page 456) ; témoins : al-Kharashī et al-ʿAdawī (91/533–534) ; al-Mawwāq (21611/866–867) ; ʿUlaysh (21614/564)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-09",
    kitab: "zak", bab: "01", fasl: "03", ordre: 9,
    titre: "De même pour l'argent confié à quelqu'un qui le fait fructifier contre un salaire",
    titre_ar: "وَمُتَّجَرٍ فِيهَا بِأَجْرٍ",
    objectif: "Savoir qui doit la zakât d'un argent confié à quelqu'un pour en faire commerce.",
    matn: "وَمُتَّجَرٍ فِيهَا بِأَجْرٍ",
    regle_pratique: "Si tu paies quelqu'un pour faire commerce avec ton argent, et que tout le gain te revient, c'est comme si tu faisais ce commerce toi-même : tu dois la zakât chaque année.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "On peut confier son argent à un commerçant de trois façons, dit at-Tawḍīḥ. Partager le gain avec lui : ce sera l'objet d'un autre chapitre. Lui laisser tout le gain : voir la fiche 12. Ou bien lui donner un salaire et garder tout le gain : c'est le cas ici. Cet homme n'est que ton bras. Quand il achète, c'est toi qui achètes. Ton argent travaille, et tu donnes la zakât chaque année, sans attendre qu'il te revienne. Deux choses comptent. Sais-tu ce qu'il a entre les mains ? Si tu l'ignores, tu attends de le savoir, puis tu donnes pour les années passées. Et quel commerçant es-tu ? La règle vise celui qui vend et rachète sans cesse, le مُدِير (moudîr). Celui qui garde sa marchandise en attendant la hausse, le مُحْتَكِر (mouhtakir), donne une seule fois, quand l'argent lui revient.",
    aqwal: [
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Le marchand qui vend sans cesse estime cette marchandise au mois de sa zakât et donne dessus avec le reste. S'il n'en connaît pas la valeur, il attend, puis donne pour les années passées.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَيُزَكِّيهَا وَهِيَ عِنْدَ التَّاجِرِ حَيْثُ عَلِمَ قَدْرَهَا وَكَانَ مُدِيرًا » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Khalīl parle d'un commerçant payé. S'il travaille gratuitement, c'est la même règle, à plus forte raison (al-Dardīr, al-Kharashī).",
      "Al-Lakhmī ne connaît pas de désaccord : on donne avant même que l'argent ne revienne (dans Mawāhib)."
    ],
    divergences: [],
    exemple: "Un marchand d'épices d'autrefois achète et vend toute l'année. Il remet cent dinars à un voyageur, contre un salaire de deux dirhams par jour, pour acheter et vendre à sa place. Quand vient le mois de sa zakât, il évalue la marchandise que le voyageur a en main, l'ajoute à la sienne, et donne un quarantième du tout.",
    erreurs_frequentes: [
      "Attendre le retour de l'argent quand on en connaît déjà la valeur.",
      "Faire payer la zakât à l'employé."
    ],
    termes: [
      { ar: "مُدِير", translit: "moudîr", def: "Commerçant qui vend et rachète sans cesse, sans attendre que les prix montent." },
      { ar: "مُحْتَكِر", translit: "mouhtakir", def: "Ici, commerçant qui garde sa marchandise en attendant que son prix monte." }
    ],
    quiz: [
      { q: "Tu paies un homme pour faire commerce avec ton argent. À qui est la zakât ?", choix: ["À lui", "À personne", "À vous deux", "À toi"], bonne: 3, explication: "« لِأَنَّ تَحْرِيكَهُ لَهَا كَتَحْرِيكِ رَبِّهَا فَهُوَ وَكِيلٌ » (al-Kharashī)." },
      { q: "Il est parti au loin et tu ignores ce qu'il possède. Que fais-tu ?", choix: ["Tu donnes au hasard", "Tu attends de savoir, puis tu donnes pour les années passées", "Tu ne dois plus rien", "Tu donnes la moitié"], bonne: 1, explication: "« أُخِّرَتْ زَكَاتُهُ إلَى وَقْتِ عِلْمِهِ بِقَدْرِهِ وَيُزَكِّيهِ لِمَا مَضَى » (al-Dasūqī)." },
      { q: "Qu'est-ce qu'un « moudîr » ?", choix: ["Un marchand qui vend et rachète sans cesse", "Un marchand qui attend la hausse", "Un prêteur", "Un gardien de dépôt"], bonne: 0, explication: "L'autre, qui attend la hausse, s'appelle « mouhtakir ». La règle change de l'un à l'autre." },
      { q: "Mise en situation : tu gardes d'habitude ta marchandise jusqu'à la hausse. Tu as confié de l'argent à un employé pendant trois ans. Il te le rend. Pour combien d'années donnes-tu ?", choix: ["Trois", "Aucune", "Une seule", "Deux"], bonne: 2, explication: "« وَإِنْ كَانَ رَبُّ الْمَالِ مُحْتَكِرًا فَإِنَّهُ يُزَكِّي لِعَامٍ وَاحِدٍ بَعْدَ قَبْضِهَا » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "296" },
    alertes: [
      "Le « ص » de Mawāhib porte « وَمُتَّجِرٌ » (n° 1603).",
      "Texte : ʿUlaysh (21614/564) porte « أَخَّرَهَا لَعَلَّهُ » ; lecture proposée : « لِعِلْمِهِ », « jusqu'à ce qu'il sache », comme al-Dardīr le dit au même endroit, « صَبَرَ لِعِلْمِهِ » (n° 1624).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 457 (Shamela 21604, page 456) ; témoins : al-Kharashī et al-ʿAdawī (91/533–534) ; al-Mawwāq (21611/867) ; ʿUlaysh (21614/564)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-10",
    kitab: "zak", bab: "01", fasl: "03", ordre: 10,
    titre: "L'argent pris de force, puis rendu : on paie pour une seule année",
    titre_ar: "لَا مَغْصُوبَةٍ",
    objectif: "Savoir ce que l'on doit sur un argent volé que l'on finit par retrouver.",
    matn: "لَا مَغْصُوبَةٍ",
    regle_pratique: "Si l'on t'a pris ton or ou ton argent de force et qu'on te le rend des années après, tu donnes la zakât pour une seule année.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Quelle différence avec le dépôt ? Le dépôt, tu pouvais le reprendre et en faire commerce. L'argent volé, non : tu ne pouvais rien en faire. Il était encore à toi, mais hors de ta portée. On ne te demande donc pas de donner pour toutes ces années. Une seule suffit, à donner dès que tu le récupères. Et le غَاصِب (ghâsib), celui qui l'a pris ? Il en répond. S'il possède d'autres biens de même valeur, il doit la zakât dessus chaque année, de sa poche, et ne peut pas te la réclamer. Cette règle ne vaut que pour l'or et l'argent. Un troupeau volé a continué à faire des petits : quand il revient, on donne pour chaque année, sauf si le collecteur était déjà passé.",
    aqwal: [
      { auteur: "Avis suivi par Khalīl (al-Ḥaṭṭāb, al-Kharashī)", avis: "Une seule année, au moment où on le récupère.", statut: "mashhur" },
      { auteur: "Ibn Shaʿbān (par al-Dasūqī)", avis: "On donne pour chaque année passée.", statut: "qawl" },
      { auteur: "Avis rapporté sans attribution (al-Dasūqī, d'après Bahrām)", avis: "Rien pour le passé ; une nouvelle année commence.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَإِنَّمَا يُزَكِّيهَا لِعَامٍ وَاحِدٍ بَعْدَ قَبْضِهَا وَلَوْ رَدَّ الْغَاصِبُ رِبْحَهَا مَعَهَا » (al-Dardīr).",
    tarjih_hattab: "At-Tawḍīḥ dit que le voleur ne doit pas de zakât. Al-Ḥaṭṭāb comprend : quand il n'a pas de quoi rembourser. S'il a de quoi, il la doit.",
    tanbihat: [],
    divergences: [
      "Le troupeau volé, puis rendu : chaque année, avis mashhûr (al-Kharashī, al-Dasūqī) ; une seule année, avis qu'Ibn ʿArafa rattache à la Mudawwana."
    ],
    exemple: "Des bandits ont pris quarante dinars d'or au grand-père de Salim. Six ans plus tard, on les lui rend. Il donne un dinar, pour une année. Les cinq autres années, il ne doit rien.",
    erreurs_frequentes: [
      "Donner six fois pour un argent dont on n'a pas pu se servir.",
      "Appliquer la même règle à un troupeau."
    ],
    termes: [
      { ar: "غَاصِب", translit: "ghâsib", def: "Usurpateur : celui qui s'empare de force d'un bien ou d'une personne." }
    ],
    quiz: [
      { q: "On te rend ton or, pris de force il y a cinq ans. Pour combien d'années donnes-tu ?", choix: ["Une seule", "Cinq", "Aucune", "Deux"], bonne: 0, explication: "« فَالْمَشْهُورُ أَنَّهُ يُزَكِّيهَا لِعَامٍ وَاحِدٍ سَاعَةَ يَقْبِضُهَا » (al-Kharashī)." },
      { q: "Pourquoi pas pour toutes les années ?", choix: ["L'or a perdu de sa valeur", "Le voleur a payé pour toi", "Tu étais trop jeune", "Tu ne pouvais pas le faire fructifier"], bonne: 3, explication: "« لِأَنَّهُ لَا يَقْدِرُ عَلَى تَحْرِيكِهَا لِنَفْسِهِ » (al-Dasūqī)." },
      { q: "Le voleur a d'autres biens de même valeur. Que doit-il ?", choix: ["Rien, l'or n'est pas à lui", "Une seule année", "La zakât chaque année, de sa poche", "La moitié"], bonne: 2, explication: "« وَيُزَكِّيهَا الْغَاصِبُ إنْ كَانَ عِنْدَهُ مَا يَجْعَلُهُ فِيهَا لِضَمَانِهِ لَهَا » (al-Kharashī)." },
      { q: "Mise en situation : on a volé cinquante moutons à ta famille. Ils reviennent après trois ans, et aucun collecteur n'est passé chez le voleur. Que dit l'avis mashhûr ?", choix: ["On donne pour une année", "On donne pour chacune des trois années", "On ne donne rien", "Le voleur donne à votre place"], bonne: 1, explication: "« فَالْمَشْهُورُ أَنَّهُ يُزَكِّيهَا لِكُلِّ عَامٍ مَضَى إلَّا أَنْ تَكُونَ السُّعَاةُ قَدْ زَكَّتْهَا » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "296-297" },
    alertes: [
      "Al-Ḥaṭṭāb ajoute une longue discussion sur les palmiers volés et rendus avec leurs fruits ; la fiche ne la reprend pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 457 (Shamela 21604, page 456) ; témoins : al-Kharashī et al-ʿAdawī (91/534) ; al-Mawwāq (21611/867) ; ʿUlaysh (21614/564)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-10b",
    kitab: "zak", bab: "01", fasl: "03", ordre: 10,
    titre: "De même pour l'argent enterré dont on avait oublié la place",
    titre_ar: "وَمَدْفُونَةٍ",
    objectif: "Savoir ce que l'on doit sur un or que l'on avait caché, puis perdu de vue.",
    matn: "وَمَدْفُونَةٍ",
    regle_pratique: "Tu as enterré ton or, puis oublié où. Tu le retrouves des années après : tu donnes la zakât pour une seule année. Mais si tu savais où il était, tu donnes pour chaque année.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Avant les coffres, on cachait son or sous la terre. On pouvait mourir, déménager, oublier. L'or oublié ressemble à l'or volé : il est à toi, mais tu ne peux rien en faire. Une seule année suffit donc. Tout tient à l'oubli. Celui qui sait où est son or et le laisse dormir l'a voulu ainsi. Il pouvait le déterrer demain : il donne pour chaque année, et là-dessus tous sont d'accord (al-Dasūqī, ʿUlaysh). L'endroit compte-t-il ? Ibn al-Mawwāz le pensait : dans sa maison, on finit par chercher et trouver ; dans le désert, non. Khalīl ne fait pas cette différence.",
    aqwal: [
      { auteur: "Mālik, dans une autre transmission (par Ibn Rushd, chez al-Mawwāq)", avis: "L'or enterré suit la règle de l'or perdu : une seule année. Pour Ibn Rushd, c'est l'avis le plus juste.", statut: "rajih" },
      { auteur: "Mālik, transmis par Ibn al-Qāsim (par al-Mawwāq)", avis: "L'or enterré : chaque année passée. L'or tombé et retrouvé : une seule année.", statut: "qawl" },
      { auteur: "Ibn al-Mawwāz (par al-Dasūqī)", avis: "Enterré dans le désert : une année. Dans une maison : chaque année.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (par al-Dasūqī)", avis: "L'inverse d'Ibn al-Mawwāz.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « بِصَحْرَاءَ أَوْ عُمْرَانٍ ضَلَّ صَاحِبُهَا عَنْهَا ثُمَّ وَجَدَهَا بَعْدَ أَعْوَامٍ فَتُزَكَّى لِعَامٍ وَاحِدٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "L'or enterré dans sa maison, puis oublié : une seule année (al-Dardīr, al-Kharashī) ; chaque année, et sans désaccord, d'après Ibn Yūnus. Al-Dasūqī pense que ce « sans désaccord » ne vaut que pour l'école d'Ibn al-Mawwāz."
    ],
    exemple: "En refaisant le sol de sa cave, Hocine retrouve une cruche de vingt-quatre dinars d'or. Il l'avait cachée douze ans plus tôt, et n'arrivait plus à se rappeler l'endroit. Il donne un quarantième, une seule fois : six dixièmes de dinar.",
    erreurs_frequentes: [
      "Se croire dispensé pour un or que l'on a caché exprès.",
      "Donner pour douze années un or dont on ignorait la place."
    ],
    termes: [
      { ar: "مَدْفُونَة", translit: "madfoûna", def: "Enterrée ; ici, la somme d'or ou d'argent que l'on a cachée sous terre." }
    ],
    quiz: [
      { q: "Tu as enterré ton or et tu sais très bien où. Tu le reprends après cinq ans. Que donnes-tu ?", choix: ["Une seule année", "Rien", "Chacune des cinq années", "Deux années"], bonne: 2, explication: "« وَأَمَّا لَوْ كَانَ عَالِمًا بِمَحَلِّهَا وَتَرَكَهَا مَدْفُونَةً اخْتِيَارًا فَإِنَّهَا تُزَكَّى لِسَائِرِ الْأَعْوَامِ اتِّفَاقًا » (al-Dasūqī)." },
      { q: "Et si tu avais oublié la place ?", choix: ["Chaque année", "Une seule année", "Rien du tout", "La moitié des années"], bonne: 1, explication: "« يُزَكِّيهَا لِعَامٍ وَاحِدٍ لَا لِكُلِّ عَامٍ مَضَى » (al-Kharashī)." },
      { q: "Qui distinguait la maison et le désert ?", choix: ["Khalīl", "Al-Dardīr", "Al-Kharashī", "Ibn al-Mawwāz"], bonne: 3, explication: "« وَقَالَ ابْنُ الْمَوَّازِ: إنْ دُفِنَتْ بِصَحْرَاءَ فَتُزَكَّى لِعَامٍ » (ʿUlaysh)." },
      { q: "Mise en situation : ton père retrouve dans son jardin quarante dinars qu'il cherchait depuis huit ans. Que donne-t-il ?", choix: ["Un dinar", "Huit dinars", "Rien", "Quatre dinars"], bonne: 0, explication: "Une seule année : un quarantième de quarante dinars." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "296-297" },
    alertes: [
      "Segment absent du « ص » de Mawāhib, et non commenté par al-Ḥaṭṭāb : la fiche suit al-Dardīr et les témoins ; la référence est celle des segments voisins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 457–458 (Shamela 21604, pages 456–457) ; témoins : al-Kharashī et al-ʿAdawī (91/534) ; al-Mawwāq (21611/868–869) ; ʿUlaysh (21614/564–565)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-11",
    kitab: "zak", bab: "01", fasl: "03", ordre: 11,
    titre: "De même pour l'argent perdu, puis retrouvé",
    titre_ar: "وَضَائِعَةٍ",
    objectif: "Savoir ce que doivent le propriétaire d'un argent perdu et celui qui l'a trouvé.",
    matn: "وَضَائِعَةٍ",
    regle_pratique: "Tu retrouves après des années l'or ou l'argent que tu avais perdu : tu donnes la zakât pour une seule année. Celui qui l'avait ramassé ne doit rien, sauf s'il avait décidé de le garder pour lui.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Une bourse tombe sur la route. Son propriétaire ne peut plus rien en faire, comme pour l'or volé ou oublié : une seule année est due, quand il la retrouve. Peu importe que quelqu'un l'ait ramassée ou qu'elle soit restée dans l'herbe. Et celui qui l'a trouvée ? Tant qu'il la garde pour la rendre, ou pour la donner en aumône, elle n'est pas à lui : il ne doit rien. Tout change le jour où il se dit : « je la garde pour moi ». Une année passe à partir de cette décision, et la zakât est due par lui, s'il possède par ailleurs de quoi rembourser cette somme. Le propriétaire, lui, ne la doit plus pour cette période.",
    aqwal: [
      { auteur: "Avis suivi par Khalīl (al-Kharashī)", avis: "Une seule année, que la bourse ait été ramassée ou non.", statut: "mashhur" },
      { auteur: "Mālik, al-Mughīra et Saḥnūn (par al-ʿAdawī)", avis: "On donne pour toutes les années passées.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (par al-ʿAdawī)", avis: "Si l'on avait perdu tout espoir de la retrouver, une nouvelle année commence.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « سَقَطَتْ مِنْ رَبِّهَا ثُمَّ وَجَدَهَا بَعْدَ أَعْوَامٍ فَتُزَكَّى لِعَامٍ وَاحِدٍ وَلَوْ اُلْتُقِطَتْ » (al-Dardīr).",
    tarjih_hattab: "Al-Bisāṭī disait que la règle ne vise que la bourse ramassée par quelqu'un. Al-Ḥaṭṭāb répond que ce n'est pas exact : Khalīl a choisi un mot large, « perdue », pour couvrir les deux cas.",
    tanbihat: [],
    divergences: [
      "À partir de quand le trouveur doit-il la zakât : dès qu'il décide de garder la somme, avis retenu ici ; ou seulement quand il commence à s'en servir (Ibn al-Qāsim, par Ibn ʿArafa, dans Mawāhib)."
    ],
    exemple: "Malika perd en voyage une bourse de quarante dinars d'or. Un berger la ramasse et la garde dans l'espoir de retrouver sa propriétaire. Quatre ans plus tard, il la lui rend. Malika donne un dinar, pour une année. Le berger ne doit rien.",
    erreurs_frequentes: [
      "Croire que la zakât d'un bien trouvé revient toujours à celui qui le ramasse.",
      "Donner pour toutes les années où l'argent était perdu."
    ],
    termes: [
      { ar: "لُقَطَة", translit: "louqata", def: "Bien perdu que quelqu'un a ramassé." }
    ],
    quiz: [
      { q: "Tu retrouves une somme perdue depuis trois ans. Pour combien d'années donnes-tu ?", choix: ["Trois", "Une seule", "Aucune", "Deux"], bonne: 1, explication: "« فَإِنَّهُ يُزَكِّيهَا لِعَامٍ وَاحِدٍ لَا لِمَاضِي الْأَعْوَامِ وَهُوَ الْمَشْهُورُ » (al-Kharashī)." },
      { q: "Est-ce que cela change si personne ne l'avait ramassée ?", choix: ["Non", "Oui, rien n'est dû", "Oui, on donne pour trois ans", "Oui, on donne la moitié"], bonne: 0, explication: "« وَسَوَاءٌ اُلْتُقِطَتْ أَمْ لَا » (al-Kharashī)." },
      { q: "Mise en situation : tu as ramassé une bourse d'or et tu la gardes pour la rendre. Un an passe. Que dois-tu ?", choix: ["Un quarantième", "Un cinquième", "Rien", "La moitié"], bonne: 2, explication: "« وَلَا شَيْءَ عَلَى الْمُلْتَقِطِ إلَّا أَنْ يَنْوِيَ حَبْسَهَا لِنَفْسِهِ » (al-Ḥaṭṭāb)." },
      { q: "Et si tu décides de la garder pour toi ?", choix: ["Tu ne dois toujours rien", "Tu donnes le jour même", "Tu donnes pour le passé", "Tu donnes après un an, si tu as de quoi la rembourser"], bonne: 3, explication: "« وَيَمُرَّ عَلَيْهَا عَامٌ مِنْ يَوْمِ نِيَّتِهِ فَتَجِبَ عَلَى مُلْتَقِطِهَا إنْ مَلَكَ وَافِيًا بِهَا » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "297" },
    alertes: [
      "A-t-on le droit de garder pour soi un bien trouvé ? Cette fiche n'en parle pas : la question a son propre chapitre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 457–458 (Shamela 21604, pages 456–457) ; témoins : al-Kharashī et al-ʿAdawī (91/534) ; al-Mawwāq (21611/868–869) ; ʿUlaysh (21614/565)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-03-12",
    kitab: "zak", bab: "01", fasl: "03", ordre: 12,
    titre: "De même pour l'argent confié à un commerçant qui garde tout le gain, sans répondre des pertes",
    titre_ar: "وَمَدْفُوعَةٍ عَلَى أَنَّ الرِّبْحَ لِلْعَامِلِ بِلَا ضَمَانٍ",
    objectif: "Savoir ce que l'on doit sur un argent que l'on a laissé à un autre pour qu'il en tire profit.",
    matn: "وَمَدْفُوعَةٍ عَلَى أَنَّ الرِّبْحَ لِلْعَامِلِ بِلَا ضَمَانٍ",
    regle_pratique: "Tu laisses une somme à quelqu'un en lui disant : « fais-en commerce, le gain est pour toi, et tu ne me dois rien en cas de perte. » Quand il te la rend, tu donnes la zakât pour une seule année. Lui ne doit rien sur cette somme.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "C'est un geste généreux : tu prêtes la force de ton argent sans rien en attendre. Tu en restes propriétaire, mais tu as renoncé à t'en servir pour toi. Voilà pourquoi une seule année suffit, comme pour l'argent perdu (Ibn Rushd). Et le commerçant ? La somme n'est pas à lui, et il n'aura pas à la rembourser si elle disparaît : il ne doit rien dessus. Son gain, en revanche, est bien à lui. S'il atteint le minimum, une année commence pour ce gain. Tout change si tu lui as dit : « tu me rembourseras en cas de perte. » C'est alors un simple prêt. Tu donnes toujours pour une seule année, mais lui doit la zakât chaque année, s'il a d'autres biens de même valeur.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, transmis par ʿĪsā (dans Mawāhib et chez al-Mawwāq)", avis: "Une seule année, au retour de l'argent ; mais le marchand qui vend sans cesse donne chaque année avec le reste, s'il sait que la somme est intacte.", statut: "mashhur" },
      { auteur: "Ibn Shaʿbān (dans at-Tawḍīḥ, cité par Mawāhib)", avis: "On donne pour toutes les années passées ; le commerçant ne doit rien.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَيُزَكِّيهَا لِعَامٍ وَاحِدٍ بَعْدَ قَبْضِهَا إنْ لَمْ يَكُنْ مُدِيرًا وَإِلَّا فَلِكُلِّ عَامٍ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Ibn Rushd dit ne pas connaître de désaccord sur ce cas ; at-Tawḍīḥ en rapporte un, celui d'Ibn Shaʿbān.",
      "Le propriétaire qui vend et rachète sans cesse : chaque année, d'après la transmission d'Ibn al-Qāsim ; al-Dasūqī et ʿUlaysh remarquent qu'un prêt ordinaire ne se compte pourtant que pour une année, et laissent la question ouverte."
    ],
    exemple: "Pour aider son neveu, Rachida lui remet quarante dinars d'or : qu'il en fasse commerce, le gain sera pour lui, et tant pis si l'argent est perdu. Trois ans plus tard, il lui rend les quarante dinars. Elle donne un dinar, pour une année. Lui a gagné vingt-cinq dinars : une année après les avoir gagnés, il donnera la zakât dessus.",
    erreurs_frequentes: [
      "Faire payer la zakât de la somme au commerçant qui n'en répond pas.",
      "Oublier que son gain, lui, est soumis à la zakât après une année."
    ],
    termes: [
      { ar: "ضَمَان", translit: "damân", def: "Garantie : le fait de devoir rembourser un bien s'il est perdu ou abîmé." },
      { ar: "مُدِير", translit: "moudîr", def: "Commerçant qui vend et rachète sans cesse, sans attendre que les prix montent." }
    ],
    quiz: [
      { q: "Tu as laissé une somme à un ami, tout le gain pour lui, sans garantie. Il te la rend après quatre ans. Pour combien d'années donnes-tu ?", choix: ["Quatre", "Aucune", "Une seule", "Deux"], bonne: 2, explication: "« حَتَّى يَقْبِضَهَا فَيُزَكِّيَهَا زَكَاةً وَاحِدَةً لِسَنَةٍ » (Ibn al-Qāsim, dans Mawāhib)." },
      { q: "Pourquoi l'ami ne doit-il rien sur cette somme ?", choix: ["Il est pauvre", "Il a déjà payé un salaire", "Il est encore jeune", "Elle n'est pas à lui, et il n'en répond pas"], bonne: 3, explication: "« لِأَنَّهَا لَيْسَتْ لَهُ وَلَا هِيَ فِي ضَمَانِهِ » (Ibn Rushd, dans Mawāhib)." },
      { q: "Et le gain qu'il a fait ?", choix: ["Une année commence pour ce gain", "Rien n'est jamais dû", "Il en donne un dixième aussitôt", "C'est à toi de payer"], bonne: 0, explication: "« فَإِنْ رَبِحَ فِيهَا عِشْرِينَ دِينَارًا اسْتَقْبَلَ بِهَا حَوْلًا » (Ibn Ḥabīb, dans Mawāhib)." },
      { q: "Mise en situation : tu lui avais dit : « si tu perds l'argent, tu me le rembourses. » Qu'est-ce que c'est ?", choix: ["Un cadeau", "Un prêt", "Un dépôt", "Un salaire"], bonne: 1, explication: "« فَإِنَّهَا حِينَئِذٍ تَصِيرُ سَلَفًا فِي ذِمَّتِهِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "296-297" },
    alertes: [
      "Le « ص » de Mawāhib porte « وَمَدْفُوعَةٌ » (n° 1604) ; al-Mawwāq, « بِالضَّمَانِ », qui renverse le sens (n° 1618) ; al-Kharashī, « الرَّابِحَ » (n° 1619).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 458 (Shamela 21604, page 457) ; témoins : al-Kharashī et al-ʿAdawī (91/534) ; al-Mawwāq (21611/869) ; ʿUlaysh (21614/565)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-273 */
]);
