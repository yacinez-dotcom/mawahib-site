/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 4 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite et fin du faṣl zak-01-02 (la zakât des récoltes) et sa synthèse.
   v1.0 : unité 269 — zak-01-02-21 à -24c, la récolte vendue ou léguée, l'estimation des fruits sur l'arbre (Mawāhib, t. 2, p. 287–289 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 451–454) (2026-12-25) ; n° 1598 à 1600 ; témoins : al-Kharashī et al-ʿAdawī (91/527–529),
          al-Mawwāq (21611/847, 856–860), ʿUlaysh (21614/556–559), at-Tawḍīḥ (14442/822–823, 828–830, 835), Ibn ʿArafa (16968/480–481).
   v1.1 : unité 270 — zak-01-02-25 à -28b et zak-01-02-syn, estimations divergentes, désastre, surplus, qualité de ce que l'on donne
          (Mawāhib, t. 2, p. 289–290 ; al-Dardīr / al-Dasūqī, t. 1, p. 454–455) (2026-12-25) ; n° 1601 et 1602 ; témoins : al-Kharashī et
          al-ʿAdawī (91/530–531), al-Mawwāq (21611/859–861), ʿUlaysh (21614/559–561), at-Tawḍīḥ (14442/830–834), Ibn ʿArafa (16968/481–484). */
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
  }
  /* FIN-UNITE-270 */
]);
