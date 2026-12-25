/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 4 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite et fin du faṣl zak-01-02 (la zakât des récoltes).
   v1.0 : unité 269 — zak-01-02-21 à -24c, la récolte vendue ou léguée, l'estimation des fruits sur l'arbre (Mawāhib, t. 2, p. 287–289 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 451–454) (2026-12-25) ; n° 1598 à 1600 ; témoins : al-Kharashī et al-ʿAdawī (91/527–529),
          al-Mawwāq (21611/847, 856–860), ʿUlaysh (21614/556–559), at-Tawḍīḥ (14442/822–823, 828–830, 835), Ibn ʿArafa (16968/480–481). */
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
  }
  /* FIN-UNITE-269 */
]);
