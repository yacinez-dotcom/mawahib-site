/* Données — Kitāb al-Ṣiyām, bāb 02 (saw-02) : « بَابٌ الِاعْتِكَافُ نَافِلَةٌ » (la retraite à la mosquée) — partie 2 — v1.3
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Ce fichier : saw-02-03 (ce qui est déconseillé, et ce qui est permis pendant la retraite) ; saw-02-04 (ce qui est recommandé, la nuit du destin, et reprendre sa retraite).
   v1.0 : unité 345 — saw-02-03-01 à -05b (Mawāhib, t. 2, p. 461–462 ; al-Dardīr / al-Dasūqī, t. 1, p. 547–548)
          (2026-12-27) ; n° 1945 à 1948 ; témoins : al-Kharashī et al-ʿAdawī (91/628–629), al-Mawwāq (21611/1061–1063),
          ʿUlaysh (21614/695–697).
   v1.1 : unité 346 — saw-02-03-06 à -11, et la synthèse saw-02-03-syn (Mawāhib, t. 2, p. 462–463 ; al-Dardīr /
          al-Dasūqī, t. 1, p. 548–550) (2026-12-27) ; n° 1949 à 1953. Fin de la partie saw-02-03.
   v1.2 : unité 347 — saw-02-04-01 à -04b (Mawāhib, t. 2, p. 463–464 ; al-Dardīr / al-Dasūqī, t. 1, p. 550–551)
          (2026-12-27) ; n° 1954 à 1957. Début de la partie saw-02-04, la dernière du bāb.
   v1.3 : unité 348 — saw-02-04-04c à -06, et la synthèse saw-02-04-syn (Mawāhib, t. 2, p. 464 ; al-Dardīr /
          al-Dasūqī, t. 1, p. 551–552) (2026-12-27) ; n° 1958 à 1961. Fin de la partie saw-02-04, du bāb saw-02 et du Kitāb al-Ṣiyām. */
App.data.ajouterFiches([
  /* Unité 345 — saw-02-03-01 à -05b : ce qui est déconseillé pendant la retraite */
  {
    id: "saw-02-03-01",
    kitab: "saw", bab: "02", fasl: "03", ordre: 1,
    titre: "Il est déconseillé de manger hors de la mosquée",
    titre_ar: "وَكُرِهَ أَكْلُهُ خَارِجَ الْمَسْجِدِ",
    objectif: "Savoir où manger pendant sa retraite.",
    matn: "وَكُرِهَ أَكْلُهُ خَارِجَ الْمَسْجِدِ",
    regle_pratique: "Mange à l'intérieur de la mosquée ou dans sa cour intérieure. Manger dehors, juste devant la porte, est déconseillé. Aller manger plus loin fait perdre la retraite.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Devant la porte : la retraite reste valable. Plus loin : elle est perdue."
    },
    explication: "Le soleil se couche, tu as faim. Où t'installer ? Dedans, tout simplement. La mosquée est ta maison pour quelques jours, repas compris. La cour intérieure aussi. Al-Majmūʿa ajoute un endroit inattendu : l'intérieur du minaret, porte fermée ! Al-ʿAdawī explique pourquoi : on y mange discrètement, et personne ne vient bavarder. Le pas de la porte, ou le parvis ajouté à l'extérieur, c'est déjà dehors. On l'évite, même pour une bouchée. Et si tu pars au coin de la rue pour dîner, tu as quitté ta retraite.",
    aqwal: [
      { auteur: "Al-Majmūʿa (par al-Mawwāq)", avis: "Sortir manger devant la mosquée est déconseillé. On peut manger dans le minaret, porte fermée.", statut: "non_precise" },
      { auteur: "Al-Bājī (par al-Mawwāq)", avis: "On ne mange que dans la mosquée. Celui qui mange dehors perd sa retraite.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنْ أَكَلَ خَارِجًا عَنْ ذَلِكَ بَطَلَ », celui qui mange plus loin que le devant de la porte ou le parvis perd sa retraite (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Bājī ne fait pas de différence entre le pas de la porte et plus loin. Al-Dasūqī propose de le comprendre comme la Mudawwana : seul le second cas fait perdre la retraite.",
      "Boire dehors : pour al-Dasūqī et ʿUlaysh, ce n'est pas déconseillé. Pour al-ʿAdawī, boire suit la même règle que manger."
    ],
    exemple: "Il fait doux, ce soir. Hilaire attrape son bol de soupe et se dirige vers les marches, dehors. « Reste avec nous », dit Moussa en se poussant un peu. Dans un coin de la cour intérieure, une nappe en papier est déjà dépliée. Hilaire s'assoit. On voit aussi bien les étoiles d'ici.",
    erreurs_frequentes: [
      "Sortir au restaurant d'en face, « juste une demi-heure ».",
      "Laisser des miettes ou des odeurs dans la mosquée, sous prétexte que l'on a le droit d'y manger."
    ],
    termes: [
      { ar: "صَحْن", translit: "ṣaḥn", def: "Cour de la mosquée ; pour la seconde prière en groupe, elle compte comme la mosquée (al-Dasūqī)." },
      { ar: "رَحَبَة", translit: "rahaba", def: "Parvis : l'espace ajouté hors de l'enceinte de la mosquée pour l'agrandir." }
    ],
    quiz: [
      { q: "Où mange-t-on pendant sa retraite ?", choix: ["Dans la mosquée ou sa cour intérieure", "Chez soi", "Au restaurant le plus proche", "Devant la porte"], bonne: 0, explication: "« وَلَا يَأْكُلُ وَلَا يَشْرَبُ إلَّا فِي الْمَسْجِدِ وَرِحَابِهِ » (la Mudawwana, par ʿUlaysh)." },
      { q: "Tu manges une datte sur le pas de la porte. Que devient ta retraite, selon al-Dardīr ?", choix: ["Elle est perdue", "Elle est à moitié perdue", "Elle est meilleure", "Elle reste valable, mais c'est déconseillé"], bonne: 3, explication: "« أَكْلُهُ خَارِجَ الْمَسْجِدِ يَعْنِي بِفِنَائِهِ » (al-Dardīr)." },
      { q: "Mise en situation : Achille quitte la mosquée pour dîner dans une pizzeria, trois rues plus loin. Que devient sa retraite ?", choix: ["Elle continue à son retour", "Elle est suspendue pendant le repas", "Elle est perdue", "Rien ne change"], bonne: 2, explication: "« فَإِنْ خَرَجَ مِنْ ذَلِكَ بَطَلَ اعْتِكَافُهُ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "461" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins.",
      "Dans ces textes, un même mot, « رِحَاب », désigne parfois la cour intérieure, où l'on mange. Le parvis, « رَحْبَة », est ajouté à l'extérieur (al-ʿAdawī, al-Dasūqī).",
      "Le conseil de propreté est un choix de rédaction. Certaines mosquées ont leurs propres règles sur les repas : on se renseigne.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 547 (Shamela 21604, page 546) ; témoins : al-Kharashī et al-ʿAdawī (91/628) ; al-Mawwāq (21611/1061) ; ʿUlaysh (21614/695)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-02",
    kitab: "saw", bab: "02", fasl: "03", ordre: 2,
    titre: "Et d'entrer en retraite sans avoir prévu de quoi vivre",
    titre_ar: "وَاعْتِكَافُهُ غَيْرَ مَكْفِيٍّ",
    objectif: "Savoir ce que l'on prépare avant sa retraite.",
    matn: "وَاعْتِكَافُهُ غَيْرَ مَكْفِيٍّ",
    regle_pratique: "Avant d'entrer, prépare ce qu'il te faut : à manger, à boire, de quoi t'habiller. Commencer sans rien est déconseillé. S'il te manque quelque chose, sors l'acheter au plus près, sans traîner.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "La retraite reste valable. Elle est perdue si l'on s'attarde dehors ou si l'on va plus loin que nécessaire."
    },
    explication: "Règle tes affaires d'abord, entre ensuite. C'est le conseil que Mālik a fini par préférer. Chaque sortie pour un oubli coupe ton élan. Mais tu n'es pas prisonnier ! Tu n'as plus de pain et personne pour t'en apporter ? Va en acheter. Trois limites : le magasin le plus proche, l'achat, le retour. Pas de détour, pas de bavardage avec un voisin, pas de dette à régler au passage. Abū l-Ḥasan donne une image : en prière, celui qui saigne du nez sort se laver et revient. Il est dehors, mais sa prière l'attend. Toi aussi, dehors, tu es encore en retraite.",
    aqwal: [
      { auteur: "Mālik (la Mudawwana, par al-Ḥaṭṭāb)", avis: "Il a d'abord permis de sortir acheter à manger. Puis il a dit : « Je préfère qu'il n'entre qu'après avoir fini ses affaires. »", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Mālik a hésité sur le fait de commencer sans provisions. Une fois que l'on est entré, sortir pour cela n'est pas déconseillé.", statut: "non_precise" },
      { auteur: "Ibn Nāfiʿ, d'après Mālik (par al-Ḥaṭṭāb)", avis: "S'il a commencé sans rien, il peut sortir acheter à manger, mais ne s'arrête pas parler.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَيُنْدَبُ لَهُ أَنْ يُحَصِّلَ مَا يَحْتَاجُ لَهُ », il est recommandé de préparer ce dont on a besoin (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Si l'on se met à discuter dehors, dit Abū l-Ḥasan, la retraite est perdue."
    ],
    divergences: [
      "Peut-on sortir quand quelqu'un pourrait nous apporter à manger ? La phrase de Khalīl ne le précise pas. La Mudawwana parle de celui qui n'a personne. Al-Dasūqī laisse la question ouverte."
    ],
    exemple: "La liste d'Agathe tient sur un ticket de caisse : dattes, pain, soupe en brique, brosse à dents, chaussettes. Elle la relit devant la porte. Et la gourde ? Oubliée. Elle n'est pas encore entrée, alors elle court la chercher. Son voisin de l'an dernier, lui, était sorti quatre fois le premier jour.",
    erreurs_frequentes: [
      "Entrer en comptant sur les autres, sans leur en avoir parlé.",
      "Profiter d'une course pour passer voir un ami.",
      "Se priver de manger, en croyant que sortir en acheter est interdit."
    ],
    termes: [
      { ar: "مُعْتَكِف", translit: "mouʿtakif", def: "Celui qui fait la retraite pieuse (iʿtikâf) à la mosquée." }
    ],
    quiz: [
      { q: "Que fait-on avant d'entrer en retraite ?", choix: ["On prépare de quoi manger et s'habiller", "On dit adieu à ses proches", "On donne tout ce que l'on a", "On ne prévoit rien, par confiance"], bonne: 0, explication: "« وَالْأَحَبُّ إلَيَّ أَنْ لَا يَدْخُلَ مُعْتَكَفَهُ حَتَّى يَفْرُغَ مِنْ حَوَائِجِهِ » (Mālik, par al-Ḥaṭṭāb)." },
      { q: "Tu n'as plus rien à manger, et personne pour t'aider. Que peux-tu faire ?", choix: ["Rester sans manger", "Rentrer dîner chez toi", "Annuler ta retraite", "Sortir en acheter au plus près"], bonne: 3, explication: "« جَازَ أَنْ يَخْرُجَ لِشِرَاءِ طَعَامِهِ » (Ibn Nāfiʿ d'après Mālik, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : en allant acheter du pain, Barnabé s'arrête une demi-heure pour discuter avec un collègue. Que risque-t-il ?", choix: ["De perdre sa retraite", "Rien, il était sorti pour manger", "De devoir expier", "De devoir jeûner deux jours"], bonne: 0, explication: "« فَإِنْ اشْتَغَلَ بِحَدِيثٍ فَسَدَ اعْتِكَافُهُ » (Abū l-Ḥasan, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "461" },
    alertes: [
      "« غَيْرُ » (« ص » de Mawāhib et les témoins) ou « غَيْرَ » (al-Dardīr, suivi ici). Même sens (n° 1918).",
      "Texte de Mawāhib (569/1011) : les deux paroles de Mālik se suivent, « قَالَ: لَا أَرَى ذَلِكَ », et semblent se contredire. Al-Mawwāq a « ثُمَّ قَالَ », « puis il a dit » : Mālik a changé d'avis (n° 1945).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 547–548 (Shamela 21604, pages 546–547) ; témoins : al-Kharashī et al-ʿAdawī (91/628) ; al-Mawwāq (21611/1061) ; ʿUlaysh (21614/695–696)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-02b",
    kitab: "saw", bab: "02", fasl: "03", ordre: 2,
    titre: "Et de passer chez soi, même pour ses besoins",
    titre_ar: "وَدُخُولُهُ مَنْزِلَهُ وَإِنْ لِغَائِطٍ",
    objectif: "Savoir si l'on peut passer chez soi pendant sa retraite.",
    matn: "وَدُخُولُهُ مَنْزِلَهُ وَإِنْ لِغَائِطٍ",
    regle_pratique: "Évite de passer chez toi, même pour aller aux toilettes, si ton mari ou ta femme y est : c'est déconseillé. Si ta maison est vide, il n'y a pas de gêne. Si elle est loin alors qu'il y a plus près, ta retraite est perdue.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "La retraite reste valable si la maison est proche. Elle est perdue si l'on va plus loin que nécessaire."
    },
    explication: "Tu habites à côté. Tu rentres une minute, juste pour les toilettes. Où est le problème ? Dans la minute suivante. On retrouve son foyer, on s'assoit, on se laisse aller. Mālik craignait que l'on soit « occupé par sa famille ». Pourtant, ta femme ou ton mari peut venir te voir à la mosquée, dîner et parler avec toi. Alors, quelle différence ? Al-Dardīr et al-Kharashī répondent : à la mosquée, le lieu te retient. À la maison, rien ne te retient. Personne en haut de l'escalier, toi en bas ? Là, plus de souci.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "Mālik le déconseille, de peur que l'on soit occupé par sa famille.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "Entrer chez soi pour ses besoins est déconseillé. Si l'on reste en bas et que la famille est à l'étage, il n'y a pas de mal.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est déconseillé quand la maison est « الْقَرِيبَ وَبِهِ أَهْلُهُ », proche et occupée par son épouse ; sinon, elle fait perdre la retraite si elle est loin, et ne pose pas de problème si elle est vide (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Les toilettes de la mosquée sont en panne. Fulgence habite juste en face. Il hésite, puis demande au gardien : le café d'à côté accepte de lui prêter les siennes. Le soir, c'est sa femme qui traverse la rue, une casserole à la main. Ils dînent tous les deux dans la cour.",
    erreurs_frequentes: [
      "Rentrer « une minute », puis s'installer.",
      "Croire que l'on n'a pas le droit de recevoir la visite de son mari ou de sa femme à la mosquée."
    ],
    termes: [
      { ar: "مُعْتَكِف", translit: "mouʿtakif", def: "Celui qui fait la retraite pieuse (iʿtikâf) à la mosquée." }
    ],
    quiz: [
      { q: "Pourquoi évite-t-on de passer chez soi, quand son mari ou sa femme y est ?", choix: ["Parce que c'est interdit de le voir", "De peur de se laisser occuper", "Parce que la porte est fermée", "Parce que la maison est impure"], bonne: 1, explication: "« خَوْفَ الشَّغْلِ بِأَهْلِهِ » (la Mudawwana, par al-Mawwāq)." },
      { q: "Ta femme peut-elle venir dîner avec toi à la mosquée ?", choix: ["Seulement le dernier soir", "Non", "Oui", "Seulement sans parler"], bonne: 2, explication: "« جَوَازُ مَجِيءِ زَوْجَتِهِ إلَيْهِ وَأَكْلِهَا مَعَهُ وَحَدِيثِهَا » (al-Kharashī)." },
      { q: "Mise en situation : la maison de Prosper est à deux pas de la mosquée, et sa femme est en voyage. Il y passe pour aller aux toilettes, puis revient. Est-ce déconseillé ?", choix: ["Non", "Oui, toujours", "Oui, sauf la nuit", "Oui, et sa retraite est perdue"], bonne: 0, explication: "« إنْ كَانَ مَنْزِلُهُ خَالِيًا عَنْ أَهْلِهِ » (al-Kharashī) : plus de gêne dans ce cas." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "461" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins.",
      "Les textes parlent du mari et de son épouse. La fiche le dit pour l'un et l'autre : c'est un choix de rédaction, fondé sur la même raison.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 548 (Shamela 21604, page 547) ; témoins : al-Kharashī et al-ʿAdawī (91/628) ; al-Mawwāq (21611/1061–1062) ; ʿUlaysh (21614/696)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-02c",
    kitab: "saw", bab: "02", fasl: "03", ordre: 2,
    titre: "Et de passer son temps à étudier",
    titre_ar: "وَاشْتِغَالُهُ بِعِلْمٍ",
    objectif: "Savoir si la retraite est un moment pour étudier.",
    matn: "وَاشْتِغَالُهُ بِعِلْمٍ",
    regle_pratique: "Évite de passer ta retraite à étudier ou à enseigner : c'est déconseillé si cela prend beaucoup de temps. Un peu ne gêne pas. Et ce que tu dois absolument apprendre, apprends-le.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "La retraite reste valable."
    },
    explication: "Voilà une règle qui étonne. Étudier la religion vaut mieux que prier des prières volontaires, c'est connu ! Alors pourquoi l'éviter ici ? Parce que la retraite a un autre but : nettoyer son cœur. Or le savoir a un petit défaut, remarque al-Dasūqī. On peut en tirer de l'orgueil. La prière et le souvenir de Dieu, eux, rendent plus humble. Rien contre les livres, donc. Ils t'attendront. Pendant quelques jours, tu ne cherches pas à savoir plus. Tu cherches à être plus près de Dieu. Ibn Wahb, un élève de Mālik, n'était pas de cet avis : pour lui, étudier restait permis.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, d'après Mālik (par al-Dasūqī)", avis: "La retraite est faite pour trois choses : évoquer Dieu, réciter le Coran, prier.", statut: "non_precise" },
      { auteur: "Ibn Wahb (par al-Dasūqī)", avis: "Toutes les bonnes actions tournées vers l'au-delà y sont permises, l'étude comprise.", statut: "qawl" },
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "On ne va pas aux cours des savants, et l'on n'écrit de la science qu'un peu. Mālik préfère que l'on s'en passe.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لِأَنَّ الْمَقْصُودَ مِنْ الِاعْتِكَافِ صَفَاءُ الْقَلْبِ », car le but de la retraite est la pureté du cœur (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Dardīr met à part ce que chacun est obligé d'apprendre. Al-Bannānī objecte que la Mudawwana ne fait pas cette exception. Al-Dasūqī défend al-Dardīr : une chose obligatoire ne peut pas être déconseillée."
    ],
    exemple: "Six livres dans le sac de Théophile, bien rangés par taille. « Tu passes un examen ? » s'amuse le gardien. Théophile rougit. Le soir, cinq livres restent au fond du sac. Il ouvre le sixième, le Coran, et lit lentement, sans prendre de notes. Il ne se souvenait plus que c'était si calme.",
    erreurs_frequentes: [
      "Conclure que l'islam se méfie du savoir : la règle ne vaut que pour ces quelques jours.",
      "Refuser d'apprendre comment prier correctement, parce que l'on est en retraite."
    ],
    termes: [
      { ar: "اِعْتِكَاف", translit: "iʿtikâf", def: "Retraite à la mosquée : y rester au moins un jour et une nuit, en jeûnant, pour adorer Dieu." }
    ],
    quiz: [
      { q: "Passer sa retraite à étudier est-il recommandé ?", choix: ["C'est obligatoire", "Oui, c'est le but", "Non, c'est déconseillé si c'est beaucoup", "C'est interdit"], bonne: 2, explication: "« وَاشْتِغَالُهُ بِعِلْمٍ » (Khalīl), parmi les choses déconseillées." },
      { q: "Quel est le but de la retraite, d'après al-Dardīr ?", choix: ["Purifier son cœur", "Rencontrer des savants", "Se reposer", "Apprendre par cœur"], bonne: 0, explication: "« صَفَاءُ الْقَلْبِ وَرِيَاضَةُ النَّفْسِ » (al-Dardīr)." },
      { q: "Mise en situation : pendant sa retraite, Mathilde découvre qu'elle ne sait pas faire une partie obligatoire de sa prière. Peut-elle l'apprendre ?", choix: ["Non, étudier est interdit", "Oui, c'est obligatoire pour elle", "Non, elle attendra la fin", "Oui, mais sa retraite est perdue"], bonne: 1, explication: "« غَيْرَ عَيْنِيٍّ وَإِلَّا لَمْ يُكْرَهْ » (al-Dardīr) : ce que chacun doit apprendre n'est pas déconseillé." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "461" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins.",
      "Dans l'édition d'al-Mawwāq (21611/1062), le mot « وَاشْتِغَالِهِ » est collé à la citation de la Mudawwana : il appartient au texte de Khalīl, « وَاشْتِغَالُهُ بِعِلْمٍ » (n° 1946).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 548 (Shamela 21604, page 547) ; témoins : al-Kharashī et al-ʿAdawī (91/628) ; al-Mawwāq (21611/1062) ; ʿUlaysh (21614/696)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-03",
    kitab: "saw", bab: "02", fasl: "03", ordre: 3,
    titre: "Et de beaucoup écrire, même le Coran",
    titre_ar: "وَكِتَابَتُهُ وَإِنْ مُصْحَفًا إنْ كَثُرَ",
    objectif: "Savoir si l'on peut écrire pendant sa retraite.",
    matn: "وَكِتَابَتُهُ وَإِنْ مُصْحَفًا إنْ كَثُرَ",
    regle_pratique: "Écrire beaucoup pendant sa retraite est déconseillé, même si l'on recopie le Coran. Écrire un peu ne pose pas de problème, mais il vaut mieux s'en passer.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "La retraite reste valable."
    },
    explication: "Avant l'imprimerie, un Coran s'écrivait à la main, lettre après lettre. Quoi de plus beau à faire dans une mosquée ? Et pourtant, Khalīl le cite exprès. On pourrait croire que copier le Coran, c'est comme le réciter. Non, répond al-Kharashī. Quand tu récites, tu parles à Dieu. Quand tu copies, tu surveilles ta plume. Tout est dans la quantité, d'ailleurs. Noter une phrase qui t'a touché ? Un nom à ne pas oublier ? Pas de souci. Et celui qui doit écrire pour gagner de quoi vivre, lui ou sa famille, pendant ces jours-là ? Al-Dasūqī le met à part : on ne déconseille pas à quelqu'un ce dont il a besoin.",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "Un peu d'écriture, de la science ou autre chose, n'est pas déconseillé, comme le rapporte an-Nawādir.", statut: "non_precise" },
      { auteur: "Al-Dasūqī", avis: "Écrire pour gagner ce qu'il faut à soi-même ou à sa famille pendant sa retraite ne devrait pas être déconseillé.", statut: "non_precise" },
      { auteur: "Ibn Wahb (par al-Dasūqī)", avis: "On peut copier des exemplaires du Coran pour la récompense, pour y lire et pour ceux qui en ont besoin, mais non contre un salaire.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « إنْ كَثُرَ » ; « وَلَا بَأْسَ بِالْيَسِيرِ، وَإِنْ كَانَ تَرْكُهُ أَوْلَى », si c'est beaucoup ; un peu ne pose pas de problème, mais s'en passer est mieux (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb remarque que des copies du livre lisent autrement la fin du mot « écriture ». Il préfère la lecture « son écriture », celle de la personne en retraite."
    ],
    divergences: [
      "Al-Mawwāq (par ʿUlaysh) n'a trouvé aucun texte ancien qui parle de la copie du Coran. ʿUlaysh en voit une trace chez Ibn Rushd : l'avis répandu ne la permet pas."
    ],
    exemple: "Dorothée tient un carnet depuis l'enfance. Le premier soir, elle écrit quatre pages sur sa retraite. Le deuxième, elle s'arrête au bout de deux lignes : « Aujourd'hui, j'ai pleuré en priant. » Elle regarde la phrase. Il n'y a rien à ajouter. Elle referme le carnet.",
    erreurs_frequentes: [
      "Transformer sa retraite en séance de travail.",
      "Croire qu'une simple note fait perdre la retraite."
    ],
    termes: [
      { ar: "اِعْتِكَاف", translit: "iʿtikâf", def: "Retraite à la mosquée : y rester au moins un jour et une nuit, en jeûnant, pour adorer Dieu." }
    ],
    quiz: [
      { q: "Recopier longuement le Coran pendant sa retraite, est-ce la même chose que le réciter ?", choix: ["Non, c'est interdit", "Oui, c'est obligatoire", "Non, c'est déconseillé", "Oui, c'est recommandé"], bonne: 2, explication: "« لِئَلَّا يُتَوَهَّمَ أَنَّ كِتَابَتَهُ كَتِلَاوَتِهِ » (al-Kharashī) : pour qu'on ne les confonde pas." },
      { q: "Et écrire quelques lignes ?", choix: ["Cela fait perdre la retraite", "C'est interdit", "C'est obligatoire", "Ce n'est pas déconseillé"], bonne: 3, explication: "« فَلَا تُكْرَهُ كِتَابَةُ الشَّيْءِ الْيَسِيرِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Léopold gagne sa vie en écrivant des lettres pour les autres. Sans une lettre par jour, sa famille ne mange pas. Est-ce déconseillé pendant sa retraite, d'après al-Dasūqī ?", choix: ["Oui, sauf le vendredi", "Non, il en a besoin", "Oui, il doit arrêter", "Oui, il perd sa retraite"], bonne: 1, explication: "« مَا لَمْ تَكُنْ لِمَعَاشِهِ الَّذِي يَحْتَاجُ لَهُ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "461" },
    alertes: [
      "« ص » de Mawāhib : « وَإِنْ كَثُرَ », « même si c'est beaucoup » ; tous les autres textes : « إنْ كَثُرَ », « si c'est beaucoup ». Le sens change. L'explication d'al-Ḥaṭṭāb, juste après, confirme la seconde lecture (n° 1919).",
      "Texte de ʿUlaysh (21614/696) : « لِقُوَّتِهِ », « pour sa force » ; lire « لِقُوتِهِ », « pour sa nourriture », dans le même sens qu'al-Dasūqī (n° 1947).",
      "Les textes ne parlent ni du téléphone, ni du travail à distance. La fiche ne les tranche pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 548 (Shamela 21604, page 547) ; témoins : al-Kharashī et al-ʿAdawī (91/628) ; al-Mawwāq (21611/1062) ; ʿUlaysh (21614/696–697)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-04",
    kitab: "saw", bab: "02", fasl: "03", ordre: 4,
    titre: "Et de faire autre chose que prier, réciter le Coran et évoquer Dieu",
    titre_ar: "وَفِعْلُ غَيْرِ ذِكْرٍ وَصَلَاةٍ وَتِلَاوَةٍ",
    objectif: "Savoir à quoi l'on passe son temps pendant une retraite.",
    matn: "وَفِعْلُ غَيْرِ ذِكْرٍ وَصَلَاةٍ وَتِلَاوَةٍ",
    regle_pratique: "Pendant ta retraite, occupe-toi de trois choses : évoquer Dieu, prier, réciter le Coran. S'occuper d'autre chose est déconseillé.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "La retraite reste valable."
    },
    explication: "Trois choses, seulement ? Regarde tout ce qu'elles contiennent. Évoquer Dieu, c'est dire « gloire à Dieu », lui demander pardon, prier pour le Prophète, demander ce que tu veux dans tes mots à toi. C'est aussi te taire, et penser à ce que Dieu a créé. ʿUlaysh dit que c'était l'adoration des anciens. Quand l'appel à la prière retentit, tu réponds au muezzin. À La Mecque, tu peux tourner autour de la Kaʿba, car c'est comme une prière. Personne n'attend de toi que tu fasses tout à la fois ! Un peu de ceci, un peu de cela, dit al-Dasūqī. Et recoudre son vêtement ? Déconseillé, mais la retraite tient.",
    aqwal: [
      { auteur: "Avis répandu (Ibn ʿArafa, par al-Mawwāq)", avis: "La retraite est réservée à l'évocation de Dieu, à la prière et à la récitation.", statut: "mashhur" },
      { auteur: "Ibn Wahb (par al-Dasūqī)", avis: "Toutes les bonnes actions tournées vers l'au-delà sont permises.", statut: "qawl" },
      { auteur: "Al-Lakhmī (par al-ʿAdawī)", avis: "On s'y tient de jour comme de nuit, selon ses forces.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَأَمَّا الثَّلَاثَةُ فَيُسْتَحَبُّ فِعْلُهَا », ces trois choses sont recommandées (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Répondre au muezzin : personne n'en discute, dit Ibn Nājī.",
      "À La Mecque, on peut faire le ṭawâf, et entrer dans la Kaʿba.",
      "Raccommoder son vêtement est déconseillé, mais ne fait pas perdre la retraite."
    ],
    divergences: [
      "Khalīl dit ce qui est déconseillé, mais pas le statut de ces trois choses. Al-Kharashī et al-Dardīr répondent : recommandées. Al-ʿAdawī rapporte que d'autres hésitent avec « obligatoires »."
    ],
    exemple: "Quinze heures. Fernande a prié, elle a lu, et maintenant ses yeux piquent. Que faire ? Elle pose les mains sur ses genoux. Elle pense à son petit-fils né en mars, à ses doigts minuscules. Elle dit merci. Puis merci encore. L'heure passe sans qu'elle regarde la pendule.",
    erreurs_frequentes: [
      "S'épuiser à réciter sans pause, en croyant que réfléchir en silence ne compte pas.",
      "Remplir ses heures d'autres occupations, même utiles."
    ],
    termes: [
      { ar: "ذِكْر", translit: "dhikr", def: "Invocation, évocation d'Allah (formules de glorification, de louange…)." }
    ],
    quiz: [
      { q: "Quelles sont les trois occupations de la retraite ?", choix: ["Jeûner, dormir, se taire", "Prier, cuisiner, ranger", "Étudier, écrire, enseigner", "Évoquer Dieu, prier, réciter le Coran"], bonne: 3, explication: "« وَفِعْلُ غَيْرِ ذِكْرٍ وَصَلَاةٍ وَتِلَاوَةٍ » (Khalīl) : le reste est déconseillé." },
      { q: "Méditer en silence sur la création, est-ce compris dedans ?", choix: ["Non", "Oui", "Seulement la nuit", "Seulement pour les savants"], bonne: 1, explication: "« وَالتَّفَكُّرَ فِي آيَاتِ اللَّهِ » (al-Kharashī)." },
      { q: "Mise en situation : Gaétan est en retraite à La Mecque. Peut-il tourner autour de la Kaʿba ?", choix: ["Une seule fois", "Non, il doit rester assis", "Oui", "Oui, mais sa retraite est perdue"], bonne: 2, explication: "« لِأَنَّ الطَّوَافَ بِالْبَيْتِ صَلَاةٌ » (Ibn Muḥriz, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "461" },
    alertes: [
      "« ص » de Mawāhib : « وَفِعْلٌ غَيْرُ ذِكْرٍ » ; les autres textes : « وَفِعْلُ غَيْرِ ذِكْرٍ ». Même sens (n° 1920).",
      "Manger, dormir et se laver ne sont pas visés : d'autres fiches en parlent.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 548 (Shamela 21604, page 547) ; témoins : al-Kharashī et al-ʿAdawī (91/628–629) ; al-Mawwāq (21611/1062) ; ʿUlaysh (21614/697)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-05",
    kitab: "saw", bab: "02", fasl: "03", ordre: 5,
    titre: "Comme visiter un malade ou suivre un enterrement, même tout près",
    titre_ar: "كَعِيَادَةٍ وَجِنَازَةٍ وَلَوْ لَاصَقَتْ",
    objectif: "Savoir quoi faire d'un malade ou d'un enterrement pendant sa retraite.",
    matn: "كَعِيَادَةٍ وَجِنَازَةٍ وَلَوْ لَاصَقَتْ",
    regle_pratique: "À l'intérieur de la mosquée, aller voir un malade ou participer à une prière pour un mort est déconseillé pendant ta retraite, même si le mort est tout près. En sortir pour cela n'est pas permis, et fait perdre la retraite.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Dans la mosquée : la retraite reste valable. Dehors : elle est perdue."
    },
    explication: "Visiter un malade, prier pour un mort : deux belles actions. La retraite les met en attente, comme elle met en attente l'étude. Khalīl semble dire que c'est « déconseillé » partout. Al-Ḥaṭṭāb l'arrête : attention, cela ne vaut qu'à l'intérieur de la mosquée. Dehors, ce n'est plus déconseillé, c'est défendu. Rien ne t'oblige pourtant à être froid. Le malade est assis à côté de toi ? Salue-le, demande-lui comment il va. Quelqu'un vient jusqu'à ta place t'annoncer un deuil ? Réponds-lui avec cœur. Tu ne te lèves pas pour aller vers les gens, mais tu accueilles ceux qui viennent.",
    aqwal: [
      { auteur: "Mālik (la Mudawwana, par al-Ḥaṭṭāb)", avis: "« Je n'aime pas » qu'il prie sur un mort, même dans la mosquée. Et même si la foule arrive jusqu'à lui, ajoute-t-il d'après Ibn Nāfiʿ.", statut: "non_precise" },
      { auteur: "Al-Maʿūna (par al-Ḥaṭṭāb)", avis: "Il peut prier sur le mort, sans bouger de sa place.", statut: "qawl" },
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Sortir voir un malade ou assister à un enterrement n'est pas permis : la retraite est perdue.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est déconseillé pour un malade « بِالْمَسْجِدِ إنْ بَعُدَ عَنْهُ », qui est dans la mosquée, mais loin de soi (al-Dardīr) ; dehors, cela « تُبْطِلُ الِاعْتِكَافَ », fait perdre la retraite (al-Dasūqī).",
    tarjih_hattab: "« Déconseillé » ne vaut qu'à l'intérieur de la mosquée : dehors, ce n'est pas permis.",
    tanbihat: [
      "Se dire en entrant « je sortirai s'il y a un enterrement » ne change rien : celui qui sort recommence (Ibn Nāfiʿ, d'après Mālik)."
    ],
    divergences: [
      "Al-Dasūqī ajoute une exception : si personne d'autre ne peut prier sur le mort, ce n'est plus déconseillé."
    ],
    exemple: "Un cercueil entre dans la mosquée, porté par quatre hommes. C'est M. Bertin, le boulanger de la rue. La prière se prépare à deux pas d'Eugène. Il ne se lève pas. Il baisse la tête, et demande à Dieu, tout bas, d'accueillir cet homme qui lui gardait toujours une baguette bien cuite.",
    erreurs_frequentes: [
      "Sortir pour un enterrement, en pensant que la retraite reprendra après.",
      "Tourner le dos à quelqu'un qui vient annoncer son deuil."
    ],
    termes: [
      { ar: "جِنَازَة", translit: "jinâza", def: "Le défunt porté pour être enterré ; ici, la prière sur le défunt." }
    ],
    quiz: [
      { q: "Peux-tu sortir de la mosquée pour visiter un ami malade, sans perdre ta retraite ?", choix: ["Oui, une heure", "Non", "Oui, si tu l'avais prévu en entrant", "Oui, le vendredi"], bonne: 1, explication: "« فَإِنْ فَعَلَ فَسَدَ اعْتِكَافُهُ » (al-Lakhmī, par al-Ḥaṭṭāb)." },
      { q: "Un malade est assis juste à côté de toi, dans la mosquée. Que peux-tu faire ?", choix: ["L'ignorer", "Changer de place", "Le raccompagner chez lui", "Le saluer et prendre de ses nouvelles"], bonne: 3, explication: "« فَلَا بَأْسَ أَنْ يُسَلِّمَ عَلَيْهِ » (Mālik, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : en entrant, Raymonde s'était dit : « Je sortirai si ma voisine est enterrée cette semaine. » Elle sort pour l'enterrement. Que devient sa retraite ?", choix: ["Elle continue, c'était prévu", "Elle la recommence", "Elle ajoute un jour", "Elle la finit chez elle"], bonne: 1, explication: "« وَلَا يَنْفَعُهُ أَنْ يَشْتَرِطَ ذَلِكَ عِنْدَ دُخُولِهِ » (Mālik, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "461-462" },
    alertes: [
      "Pour un père ou une mère, la règle est différente : voir saw-02-01-07 et saw-02-01-08.",
      "Texte de ʿUlaysh (21614/697) : « بَعِيدٍ عَنْهُ كَانَ خَارِجًا مِنْ الْمَسْجِدِ مَنَعَتْ » ; il manque « فَإِنْ » : « et si le malade est hors de la mosquée, c'est défendu », comme al-Dasūqī (n° 1948).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 548 (Shamela 21604, page 547) ; témoins : al-Kharashī et al-ʿAdawī (91/629) ; al-Mawwāq (21611/1062) ; ʿUlaysh (21614/697)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-05b",
    kitab: "saw", bab: "02", fasl: "03", ordre: 5,
    titre: "Ou monter au minaret ou sur le toit pour l'appel à la prière",
    titre_ar: "وَصُعُودُهُ لِتَأْذِينٍ بِمَنَارٍ أَوْ سَطْحٍ",
    objectif: "Savoir si l'on peut faire l'appel à la prière pendant sa retraite.",
    matn: "وَصُعُودُهُ لِتَأْذِينٍ بِمَنَارٍ أَوْ سَطْحٍ",
    regle_pratique: "Pendant ta retraite, évite de monter au minaret ou sur le toit pour appeler à la prière. Depuis ta place ou la cour de la mosquée, tu peux le faire, si ce n'est pas toi qui surveilles les heures.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "La retraite reste valable."
    },
    explication: "L'appel à la prière est une action magnifique. Ce n'est pas lui qui gêne, c'est l'escalier. Monter sur le toit, c'est presque sortir, dit al-Kharashī. Depuis ta place, en revanche, aucun souci. Une nuance : celui qui a la charge des heures doit sans cesse surveiller le ciel, entrer, sortir. Cela occupe l'esprit. Pour lui, même dans la cour, c'est déconseillé. Mālik n'aimait pas non plus que l'on fasse la إِقَامَة (iqâma), la formule qui lance la prière. Pourquoi ? Parce qu'il faut alors marcher jusqu'à l'imam. Quelques pas, mais des pas vers autre chose.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "Mālik déconseille au muezzin en retraite de monter sur le toit. Pour le minaret, il a hésité ; le plus souvent, il le déconseillait.", statut: "non_precise" },
      { auteur: "ʿIyāḍ (par ʿUlaysh)", avis: "C'est déconseillé à celui qui surveille les heures. Sinon, faire l'appel sur place est permis.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est déconseillé en haut, « لَا بِمَكَانِهِ أَوْ صَحْنِهِ فَيَجُوزُ », mais permis depuis sa place ou dans la cour (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Ajhūrī disait que monter n'est pas déconseillé à celui qui surveille les heures. C'est une erreur, répond al-ʿAdawī. Al-Dasūqī conclut : en haut, c'est déconseillé à tout le monde."
    ],
    exemple: "Le muezzin est enrhumé. « Tu as une belle voix, toi », souffle-t-il à Nicodème, en retraite depuis lundi. Nicodème ne monte nulle part. Il se lève, juste là, près de son sac de couchage plié, et lance l'appel. Sa voix tremble un peu au début, puis s'installe.",
    erreurs_frequentes: [
      "Croire que l'appel lui-même est déconseillé pendant la retraite.",
      "Prendre en charge les horaires de la mosquée au milieu de sa retraite."
    ],
    termes: [
      { ar: "إِقَامَة", translit: "iqâma", def: "Second appel, dit juste avant de commencer la prière obligatoire." },
      { ar: "أَذَان", translit: "adhân", def: "Appel à la prière : l'annonce de l'entrée du temps de la prière, par des formules prescrites." }
    ],
    quiz: [
      { q: "Pourquoi évite-t-on de monter au minaret ou sur le toit pour l'appel ?", choix: ["La voix porte trop loin", "C'est dangereux", "L'appel est interdit", "C'est presque sortir de la mosquée"], bonne: 3, explication: "« لِأَنَّهُ كَالْخُرُوجِ مِنْ الْمَسْجِدِ » (al-Kharashī)." },
      { q: "Peux-tu faire l'appel depuis ta place, sans avoir la charge des heures ?", choix: ["Oui", "Seulement à l'aube", "Oui, mais ta retraite est perdue", "Non"], bonne: 0, explication: "« أَذَانُهُ فِي مَحَلِّهِ أَوْ فِي صَحْنِهِ فَجَائِزٌ » (al-Dasūqī)." },
      { q: "Mise en situation : Cyprien, en retraite, surveille chaque jour les heures de prière pour la mosquée. Que dit la règle ?", choix: ["Sa retraite est perdue", "C'est recommandé", "C'est déconseillé, même dans la cour", "C'est obligatoire"], bonne: 2, explication: "« إنْ لَمْ يَكُنْ يَرْصُدُ الْأَوْقَاتَ وَإِلَّا كُرِهَ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "461" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins.",
      "Les textes ne parlent pas du microphone, installé aujourd'hui à l'intérieur. La règle donnée ici est celle de l'appel fait depuis sa place.",
      "L'exemple du ciel que l'on surveille est un choix de rédaction : les textes disent seulement « surveiller les heures ».",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 548 (Shamela 21604, page 547) ; témoins : al-Kharashī et al-ʿAdawī (91/629) ; al-Mawwāq (21611/1063) ; ʿUlaysh (21614/697)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-345 */
  /* Unité 346 — saw-02-03-06 à -11 et synthèse : ce qui est permis pendant la retraite */
  {
    id: "saw-02-03-06",
    kitab: "saw", bab: "02", fasl: "03", ordre: 6,
    titre: "Peut-on être l'imam de la mosquée pendant sa retraite ?",
    titre_ar: "وَتَرَتُّبُهُ لِلْإِمَامَةِ",
    objectif: "Savoir si l'on peut diriger la prière pendant sa retraite.",
    matn: "وَتَرَتُّبُهُ لِلْإِمَامَةِ",
    regle_pratique: "Oui, tu peux être l'imam de la mosquée où tu fais ta retraite. C'est même recommandé, selon l'avis retenu.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Rien : on peut aussi prier derrière un autre."
    },
    explication: "Khalīl range ceci parmi les choses déconseillées. C'est l'un des moments où ses commentateurs le reprennent. D'où vient son avis ? De Saḥnūn, qui en avait deux. Khalīl a retenu le plus sévère. Les autres savants répondent par un exemple qui ferme la discussion : le Prophète lui-même. Il était en retraite dans sa mosquée, il se levait de sa place, et il dirigeait la prière. Marcher vers l'imam, pour lancer la prière, éloigne un peu de sa retraite. Diriger la prière, non : c'est de la prière, et la retraite est faite pour cela.",
    aqwal: [
      { auteur: "Avis répandu (Ibn Nājī, par al-Ḥaṭṭāb)", avis: "Être imam pendant sa retraite est permis.", statut: "mashhur" },
      { auteur: "Saḥnūn (par al-Ḥaṭṭāb)", avis: "Il a deux avis : c'est déconseillé, ou c'est permis.", statut: "qawl" },
      { auteur: "Mālik (Muṭarrif, par al-Mawwāq)", avis: "« Il n'y a pas de mal à cela, et personne ne l'a critiqué. »", statut: "non_precise" },
      { auteur: "ʿIyāḍ (par al-Mawwāq)", avis: "Le Prophète allait de sa place de retraite à sa place d'imam, et cela ne gâchait pas sa retraite.", statut: "non_precise" }
    ],
    muatamad: "Confirmé, contre la phrase de Khalīl : « الْمُعْتَمَدُ الْجَوَازُ بَلْ الِاسْتِحْبَابُ », l'avis retenu est que c'est permis, et même recommandé (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb signale que la Risāla et al-Lakhmī ne citent que l'avis qui permet."
    ],
    divergences: [
      "Khalīl : déconseillé. Al-Dardīr, al-Kharashī et ʿUlaysh : permis, et même recommandé."
    ],
    exemple: "L'imam a perdu sa voix. Dans la rangée, on se regarde. « Et Barthélemy ? Il est là depuis trois jours, il connaît bien le Coran. » Barthélemy hésite : a-t-il le droit de quitter son coin ? Un ancien le rassure. Il s'avance, dirige la prière, puis retourne s'asseoir près de son sac.",
    erreurs_frequentes: [
      "S'arrêter à la phrase de Khalīl, sans lire ses commentateurs.",
      "Refuser de diriger la prière, de peur de perdre sa retraite."
    ],
    termes: [
      { ar: "إِمَام", translit: "imâm", def: "Celui qui dirige la prière et que les autres suivent." }
    ],
    quiz: [
      { q: "Peut-on être imam pendant sa retraite, selon l'avis retenu ?", choix: ["Oui, c'est même recommandé", "Seulement le vendredi", "Non, c'est interdit", "Oui, mais c'est déconseillé"], bonne: 0, explication: "« الْمُعْتَمَدُ الْجَوَازُ بَلْ الِاسْتِحْبَابُ » (al-Dardīr)." },
      { q: "Quel exemple cite ʿIyāḍ ?", choix: ["Celui d'un voyageur", "Celui d'un juge", "Celui de Saḥnūn", "Celui du Prophète"], bonne: 3, explication: "« غَيْرُ قَادِحٍ فِي الِاعْتِكَافِ » (ʿIyāḍ, par al-Mawwāq) : cela ne gâchait pas sa retraite." },
      { q: "Mise en situation : Valère lit dans le livre de Khalīl que c'est déconseillé. Que doit-il encore faire ?", choix: ["Recommencer sa retraite", "Lire ce que disent les commentateurs", "Quitter la mosquée", "Rien, Khalīl suffit"], bonne: 1, explication: "« إنَّهُ الْمَشْهُورُ » (Ibn Nājī, par al-Ḥaṭṭāb) : l'avis répandu est que c'est permis." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "462" },
    alertes: [
      "« ص » de Mawāhib : « وَتَرَتُّبِهِ » ; les autres : « وَتَرَتُّبُهُ ». Al-Dardīr ajoute « أَنَّهُ ». Des copies ont « لِلْإِقَامَةِ », « pour lancer la prière » : cela, Mālik le déconseille bien (saw-02-03-05b) (n° 1921).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 548 (Shamela 21604, page 547) ; témoins : al-Kharashī et al-ʿAdawī (91/629) ; al-Mawwāq (21611/1063) ; ʿUlaysh (21614/697–698)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-07",
    kitab: "saw", bab: "02", fasl: "03", ordre: 7,
    titre: "Il est déconseillé au juge de l'en faire sortir, sauf s'il se cache pour ne pas payer",
    titre_ar: "وَإِخْرَاجُهُ لِحُكُومَةٍ إنْ لَمْ يَلُدَّ بِهِ",
    objectif: "Savoir ce qui se passe si un juge a besoin d'une personne en retraite.",
    matn: "وَإِخْرَاجُهُ لِحُكُومَةٍ إنْ لَمْ يَلُدَّ بِهِ",
    regle_pratique: "Un juge évite de faire sortir quelqu'un de sa retraite pour une affaire : il attend la fin. Mais si cette personne s'est réfugiée à la mosquée pour ne pas payer ce qu'elle doit, il la fait sortir.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Sorti de force : la retraite n'est pas perdue, sauf si l'on fuyait. Sorti de soi-même : elle est perdue."
    },
    explication: "Cette fois, la règle s'adresse au juge. On te réclame quelque chose, et tu es en retraite pour deux jours encore. L'affaire peut bien attendre deux jours ! Mais imagine que ta retraite dure un mois. Celui que tu dois payer, lui, a son loyer. Son droit passe avant ton calme. Et il y a pire : celui qui entre à la mosquée justement pour qu'on le laisse tranquille. Un tapis et un Coran, pour cacher une dette. Là, plus aucun égard : le juge le fait sortir, et sa retraite est perdue. La mosquée n'est pas une cachette.",
    aqwal: [
      { auteur: "Mālik, transmis par Ibn Nāfiʿ (par al-Ḥaṭṭāb)", avis: "Celui que le juge fait sortir malgré lui : « j'aime mieux qu'il recommence », mais s'il reprend là où il en était, cela suffit.", statut: "non_precise" },
      { auteur: "La Mudawwana (par al-Ḥaṭṭāb)", avis: "Celui qui sort pour réclamer un droit, ou qu'on fait sortir pour ce qu'il doit, perd sa retraite.", statut: "non_precise" },
      { auteur: "Al-Qalshānī (par al-Dasūqī)", avis: "S'il fuyait ce qu'il doit, sa retraite est perdue : tous sont d'accord.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : c'est déconseillé au juge, « مَا لَمْ تَطُلْ مُدَّةُ الِاعْتِكَافِ بِحَيْثُ تَضُرُّ بِرَبِّ الْحَقِّ », tant que la retraite n'est pas si longue qu'elle nuise à celui qui réclame son droit (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Pour celui qui fuit, al-Kharashī et al-Dasūqī le font sortir même s'il reste peu de temps. ʿUlaysh dit qu'on attend, s'il ne reste presque rien et que l'on ne craint pas qu'il s'échappe."
    ],
    exemple: "Autrefois, au Caire, un marchand de tissu s'installe à la mosquée le jour où il doit rembourser trois associés. « Je suis en retraite, dit-il. Pour quarante jours. » Le juge écoute, sourit, et envoie deux hommes. Le marchand paie. Son tapis, dit-on, n'avait même pas été déroulé.",
    erreurs_frequentes: [
      "Se servir d'une retraite pour repousser un paiement.",
      "Commencer une retraite sans avoir réglé, ou au moins annoncé, ce que l'on doit."
    ],
    termes: [
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." }
    ],
    quiz: [
      { q: "Le juge peut-il faire sortir celui qui se cache à la mosquée pour ne pas payer ?", choix: ["Non, la mosquée le protège", "Seulement en ramadan", "Seulement après un mois", "Oui"], bonne: 3, explication: "« إنَّمَا اعْتَكَفَ فِرَارًا مِنْ إعْطَاءِ الْحَقِّ » (al-Kharashī) : dans ce cas, il le fait sortir." },
      { q: "Et quelqu'un de bonne foi, dont la retraite finit demain ?", choix: ["Le juge attend de préférence", "Le juge le fait sortir de force", "L'affaire est annulée", "Le juge le punit"], bonne: 0, explication: "« يُكْرَهُ لِلْقَاضِي أَنْ يُخْرِجَهُ » (al-Dardīr)." },
      { q: "Mise en situation : Archibald est en retraite. Il sort de lui-même pour réclamer de l'argent qu'on lui doit. Que devient sa retraite ?", choix: ["Elle compte double", "Elle continue", "Elle est perdue", "Elle est mise en pause"], bonne: 2, explication: "« إنْ خَرَجَ طَائِعًا لِطَلَبِ حَقٍّ لَهُ » (al-Dasūqī) : il a choisi de sortir." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "462" },
    alertes: [
      "« يَلُدَّ » (« ص » de Mawāhib, al-Dardīr) ; « يَلُذْ » (al-Mawwāq) ; « يَلَدَّ » (ʿUlaysh). Le sens est le même : se dérober à ce que l'on doit (n° 1922).",
      "Texte d'al-ʿAdawī (91/629) : « قَاضٍ لَحِقَ » ; lire « قَاضٍ لِحَقٍّ », « un juge, pour un droit » (n° 1949).",
      "Les textes parlent d'un juge d'autrefois. Pour une convocation officielle, voir l'alerte de saw-02-01-08b.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 549 (Shamela 21604, page 548) ; témoins : al-Kharashī et al-ʿAdawī (91/629) ; al-Mawwāq (21611/1063) ; ʿUlaysh (21614/698)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-08",
    kitab: "saw", bab: "02", fasl: "03", ordre: 8,
    titre: "On peut faire réciter le Coran à quelqu'un, ou l'écouter",
    titre_ar: "وَجَازَ إقْرَاءُ قُرْآنٍ",
    objectif: "Savoir si l'on peut réciter le Coran avec quelqu'un pendant sa retraite.",
    matn: "وَجَازَ إقْرَاءُ قُرْآنٍ",
    regle_pratique: "Tu peux réciter le Coran à quelqu'un, ou l'écouter réciter. Si cela devient une longue leçon, c'est déconseillé.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien."
    },
    explication: "Deux personnes, un seul Coran. L'une récite, l'autre écoute, puis on échange. C'est encore du souvenir de Dieu : la retraite ne perd rien. Mais où finit la récitation, et où commence le cours ? Certains, comme l'auteur d'al-Jallāb, permettaient même d'enseigner. D'autres, comme Sanad, le déconseillaient. Al-Bannānī met tout le monde d'accord. Réciter à quelqu'un, même longtemps : oui. Corriger un peu, au passage : oui. Donner des leçons toute la journée : non. Tu reconnais la règle de l'étude, vue plus haut.",
    aqwal: [
      { auteur: "Al-Jallāb (par al-Ḥaṭṭāb)", avis: "On peut réciter, ou faire réciter le Coran à un autre, sans bouger de sa place.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Faire réciter et enseigner ne font pas partie de la retraite : l'école le déconseille.", statut: "non_precise" },
      { auteur: "Al-Shārmasāḥī (par al-Dasūqī)", avis: "C'est permis, même si c'est beaucoup. Mais celui qui le fait pour enseigner s'en tient à peu.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لَا عَلَى وَجْهِ التَّعْلِيمِ وَالتَّعَلُّمِ وَإِلَّا كُرِهَ », permis, mais pas pour enseigner ou apprendre, sinon c'est déconseillé (al-Dardīr).",
    tarjih_hattab: "Khalīl parle de réciter le Coran à un autre, ou de l'écouter réciter.",
    tanbihat: [
      "Un commentateur limitait la phrase d'al-Jallāb à celui qui n'enseigne pas. Al-Ḥaṭṭāb ne trouve pas cette limite évidente : pour l'auteur d'aṭ-Ṭirāz, al-Jallāb s'écarte simplement de l'école."
    ],
    divergences: [
      "Al-Dasūqī rapporte qu'al-Jallāb a été suivi par plusieurs grands auteurs, et propose avec al-Bannānī de concilier les deux avis par la quantité."
    ],
    exemple: "Deux tapis côte à côte. Ariane récite, Yolande suit du doigt. « Tu as sauté un mot », glisse Yolande. Ariane reprend le verset. Une demi-page plus loin, elles échangent. Personne n'est le professeur de personne. Dehors, on entend passer le tramway.",
    erreurs_frequentes: [
      "Monter une école du Coran pendant sa retraite.",
      "Refuser d'aider son voisin à lire un mot."
    ],
    termes: [
      { ar: "ذِكْر", translit: "dhikr", def: "Invocation, évocation d'Allah (formules de glorification, de louange…)." }
    ],
    quiz: [
      { q: "Peux-tu écouter quelqu'un réciter le Coran pendant ta retraite ?", choix: ["Seulement la nuit", "Seulement un imam", "Non", "Oui"], bonne: 3, explication: "« أَوْ سَمَاعُهُ مِنْ الْغَيْرِ » (al-Dardīr)." },
      { q: "À partir de quand est-ce déconseillé ?", choix: ["Quand on est deux", "Dès le premier verset", "Quand cela devient une longue leçon", "Quand on lit sans livre"], bonne: 2, explication: "« إلَّا أَنْ يَكُونَ قَاصِدًا لِلتَّعْلِيمِ فَيَمْتَنِعُ كَثِيرُهُ » (al-Shārmasāḥī, par al-Dasūqī)." },
      { q: "Mise en situation : Joachim, en retraite, propose un cours de lecture du Coran, de dix heures à dix-huit heures, chaque jour. Que dit la règle ?", choix: ["C'est le meilleur usage de sa retraite", "C'est déconseillé", "Sa retraite est perdue", "C'est obligatoire"], bonne: 1, explication: "« وَإِلَّا كُرِهَ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "462" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 549 (Shamela 21604, page 548) ; témoins : al-Kharashī et al-ʿAdawī (91/629) ; al-Mawwāq (21611/1063) ; ʿUlaysh (21614/698–699)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-08b",
    kitab: "saw", bab: "02", fasl: "03", ordre: 8,
    titre: "Et prendre des nouvelles de son voisin, sans se déplacer",
    titre_ar: "وَسَلَامُهُ عَلَى مَنْ بِقُرْبِهِ",
    objectif: "Savoir si l'on peut parler à son voisin pendant sa retraite.",
    matn: "وَسَلَامُهُ عَلَى مَنْ بِقُرْبِهِ",
    regle_pratique: "Tu peux demander à la personne assise près de toi comment elle va, sans te lever et sans que cela dure. Dire « salâm » ne pose jamais de problème.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien. Si l'on se lève pour cela, ou si cela dure, c'est déconseillé."
    },
    explication: "La retraite n'est pas un vœu de silence. Quelqu'un s'assoit à côté de toi : « Bonjour, ça va ? Et les enfants ? » C'est de la simple politesse. Khalīl appelle cela « saluer ». Le mot « salâm », lui, fait partie du souvenir de Dieu : tu peux le dire à qui tu veux. Ce que l'on surveille, c'est la suite. Une question, une réponse, un sourire, et chacun retourne à sa prière. Si tu traverses la salle pour aller discuter, c'est déconseillé. Et si tu sors de la mosquée pour cela, ta retraite est perdue.",
    aqwal: [
      { auteur: "Ibn Nāfiʿ (par al-Mawwāq)", avis: "Si un malade prie à côté de lui, il lui demande comment il va et le salue. Il ne se lève pour personne.", statut: "non_precise" },
      { auteur: "Al-Dasūqī", avis: "C'est permis si la question est légère, sans longueur.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « كَيْفَ حَالُك وَكَيْفَ أَصْبَحْت », « comment vas-tu, comment te sens-tu ce matin ? », sans bouger de sa place (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "« Bien dormi ? » chuchote Wendeline à sa voisine de tapis. « Pas trop, j'ai mal au dos. » Wendeline lui tend son coussin. Elles échangent encore trois mots, puis le silence revient, doux comme un drap. À midi, c'est la voisine qui demande : « Et toi, ça va ? »",
    erreurs_frequentes: [
      "Croire que l'on doit se taire pendant toute sa retraite.",
      "Passer ses soirées à bavarder d'un tapis à l'autre."
    ],
    termes: [
      { ar: "مُعْتَكِف", translit: "mouʿtakif", def: "Celui qui fait la retraite pieuse (iʿtikâf) à la mosquée." }
    ],
    quiz: [
      { q: "Peux-tu demander des nouvelles à ton voisin de tapis ?", choix: ["Oui, brièvement", "Seulement s'il est malade", "Seulement par écrit", "Non, il faut se taire"], bonne: 0, explication: "« سُؤَالُهُ عَنْ حَالِهِ » (al-Dardīr)." },
      { q: "Et traverser la mosquée pour aller discuter ?", choix: ["La retraite est perdue", "C'est obligatoire", "C'est déconseillé", "C'est recommandé"], bonne: 2, explication: "« مِنْ غَيْرِ انْتِقَالٍ لَهُ عَنْ مَجْلِسِهِ وَإِلَّا كُرِهَ » (al-Dardīr)." },
      { q: "Mise en situation : Onésime voit passer un ami dans la rue. Il sort de la mosquée pour bavarder avec lui. Que devient sa retraite ?", choix: ["Elle est perdue", "Elle continue", "Elle est prolongée d'une heure", "C'est seulement déconseillé"], bonne: 0, explication: "« انْتِقَالٌ لِخَارِجِ الْمَسْجِدِ بَطَلَ اعْتِكَافُهُ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "462" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 549 (Shamela 21604, page 548) ; témoins : al-Kharashī (91/629) ; al-Mawwāq (21611/1063) ; ʿUlaysh (21614/699)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-09",
    kitab: "saw", bab: "02", fasl: "03", ordre: 9,
    titre: "Et se parfumer",
    titre_ar: "وَتَطَيُّبُهُ",
    objectif: "Savoir si l'on peut se parfumer pendant sa retraite.",
    matn: "وَتَطَيُّبُهُ",
    regle_pratique: "Pendant ta retraite, tu peux te parfumer, de jour comme de nuit, avec le parfum que tu veux.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien."
    },
    explication: "Attends : celui qui jeûne chez lui, on lui déconseille de se parfumer en journée. Et celui qui est en retraite, qui jeûne aussi, en a le droit ? Oui, et l'explication est simple. On craint que le parfum réveille le désir. À la maison, rien n'arrête la suite. À la mosquée, le lieu te garde, et tu dors loin de ton mari ou de ta femme. La raison de la prudence tombe, la prudence aussi. Pense quand même à tes voisins de tapis : un nuage de parfum, dans une salle fermée, tout le monde n'aime pas.",
    aqwal: [
      { auteur: "Avis répandu (par al-Dasūqī)", avis: "C'est permis, de nuit comme de jour, à l'homme et à la femme.", statut: "mashhur" },
      { auteur: "Ḥamdīs (par al-Dasūqī)", avis: "C'est déconseillé à l'homme et à la femme.", statut: "qawl" },
      { auteur: "Ibn Ḥanbal (aṭ-Ṭirāz, par al-Ḥaṭṭāb)", avis: "Dans son école, il vaut mieux ne pas se parfumer, ni porter de beaux vêtements.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « بِأَنْوَاعِ الطِّيبِ، وَإِنْ كُرِهَ لِصَائِمٍ غَيْرِهِ مُعْتَكِفٍ », tous les parfums, même si c'est déconseillé à celui qui jeûne sans être en retraite (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb s'interroge : un livre, ash-Shāmil, dit que celui qui jeûne ne sent pas de plantes parfumées. Or la personne en retraite jeûne toujours."
    ],
    divergences: [
      "Pour une femme, al-Fākihānī (par al-ʿAdawī) signale un désaccord : Mālik, selon Ibn Wahb, ne le lui permettait pas ; al-Majmūʿa le permet."
    ],
    exemple: "Trois gouttes d'eau de rose, derrière l'oreille : c'est le petit plaisir de Rosemonde, chaque vendredi depuis quarante ans. En retraite, elle avait laissé le flacon à la maison, dans le doute. Sa fille le lui apporte, avec un mot : « J'ai demandé. Tu as le droit. »",
    erreurs_frequentes: [
      "Croire que la retraite interdit tout ce qui est agréable.",
      "Aspirer de la fumée d'encens en journée : la fumée qui arrive à la gorge casse le jeûne."
    ],
    termes: [
      { ar: "مُعْتَكِف", translit: "mouʿtakif", def: "Celui qui fait la retraite pieuse (iʿtikâf) à la mosquée." }
    ],
    quiz: [
      { q: "Peut-on se parfumer pendant sa retraite, en journée ?", choix: ["Non", "Seulement le vendredi", "Seulement après le coucher du soleil", "Oui"], bonne: 3, explication: "« وَلَا بَأْسَ أَنْ يَتَطَيَّبَ الْمُعْتَكِفُ » (la Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Pourquoi est-ce plus souple que pour celui qui jeûne chez lui ?", choix: ["Le parfum purifie la mosquée", "Il est seul dans la salle", "La mosquée le protège de la suite", "Il ne jeûne pas"], bonne: 2, explication: "« لِأَنَّ هَذَا مَعَهُ مَانِعٌ يَمْنَعُهُ » (al-Dardīr)." },
      { q: "Mise en situation : Aldric, en retraite, brûle de l'encens en plein jour et en respire la fumée jusqu'à la gorge. Que penser ?", choix: ["C'est permis à midi seulement", "Son jeûne est en danger, à cause de la fumée", "Sa retraite devient meilleure", "Tout va bien, le parfum est permis"], bonne: 1, explication: "« وَالْمُعْتَكِفَ لَا يَكُونُ إلَّا صَائِمًا » (al-Ḥaṭṭāb) : il jeûne. Pour la fumée, voir saw-01-03-19." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "462" },
    alertes: [
      "Le conseil de penser à ses voisins est un choix de rédaction.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 549 (Shamela 21604, page 548) ; témoins : al-Kharashī et al-ʿAdawī (91/629–630) ; al-Mawwāq (21611/1063–1064) ; ʿUlaysh (21614/699)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-09b",
    kitab: "saw", bab: "02", fasl: "03", ordre: 9,
    titre: "Et se marier, ou marier quelqu'un, sans quitter sa place",
    titre_ar: "وَأَنْ يَنْكِحَ وَيُنْكِحَ بِمَجْلِسِهِ",
    objectif: "Savoir si l'on peut se marier pendant sa retraite.",
    matn: "وَأَنْ يَنْكِحَ وَيُنْكِحَ بِمَجْلِسِهِ",
    regle_pratique: "Tu peux conclure un mariage pendant ta retraite, le tien ou celui d'une personne que tu as la charge de marier, à condition de rester à ta place et que cela ne dure pas.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien. Si l'on se déplace dans la mosquée, ou si cela dure, c'est déconseillé. Si l'on sort, la retraite est perdue."
    },
    explication: "Un mariage, à la mosquée, en pleine retraite ? Oui, si l'on parle bien du contrat : quelques mots, un accord, et c'est fait. La nuit de noces, elle, attendra la fin ! Une question vient tout de suite. Le pèlerin en état de sacralisation, lui, n'a pas le droit de conclure un mariage. Pourquoi cette différence ? Les savants en donnent plusieurs raisons. Un texte particulier l'interdit au pèlerin, et aucun à la personne en retraite. Et puis le pèlerin est souvent en voyage depuis longtemps, sans rien pour le retenir. Toi, tu as le jeûne et la mosquée.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "Il n'y a pas de mal à se parfumer et à se marier.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "Conclure un mariage à sa place, pour soi ou pour un autre, n'est pas interdit. Mais s'occuper longtemps de ce genre de choses est déconseillé.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « بِغَيْرِ انْتِقَالٍ وَلَا طُولٍ », sans se déplacer et sans que cela dure (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-ʿAdawī se demande si marier un fils adulte n'est pas déconseillé, puisque c'est une occupation de plus. Il laisse la question ouverte."
    ],
    exemple: "« Et tu tiens à le faire maintenant ? » « Son père reprend l'avion ce soir. » Alors les deux familles viennent s'asseoir en cercle, autour du sac de couchage de Léandre. Dix minutes, quelques mots, beaucoup de sourires. On lui laisse une boîte de gâteaux pour le soir. Dimanche, il rentrera chez lui marié.",
    erreurs_frequentes: [
      "Organiser une fête autour de sa place.",
      "Confondre le contrat, qui est permis, et la vie de couple, qui attend la fin de la retraite."
    ],
    termes: [
      { ar: "نِكَاح", translit: "nikâh", def: "Mariage ; ici, le contrat de mariage." },
      { ar: "مُحْرِم", translit: "mouhrim", def: "Pèlerin en état de sacralisation (iḥrām)." }
    ],
    quiz: [
      { q: "Peux-tu conclure ton contrat de mariage pendant ta retraite ?", choix: ["Seulement après la moitié", "Non, c'est interdit", "Oui, en sortant une heure", "Oui, à ta place et brièvement"], bonne: 3, explication: "« وَأَنْ يَنْكِحَ وَيُنْكِحَ بِمَجْلِسِهِ » (Khalīl)." },
      { q: "Qui, au contraire, ne peut pas conclure de mariage ?", choix: ["Le pèlerin en état de sacralisation", "Celui qui jeûne", "Le muezzin", "Le voyageur"], bonne: 0, explication: "« خَرَجَ الْمُحْرِمُ بِالْحَدِيثِ » (al-ʿAdawī) : un texte particulier le lui interdit." },
      { q: "Mise en situation : pour son contrat, Tancrède quitte la mosquée et va chez ses beaux-parents. Que devient sa retraite ?", choix: ["C'est seulement déconseillé", "Elle continue, c'est un mariage", "Elle est perdue", "Elle reprend le lendemain"], bonne: 2, explication: "« وَإِنْ كَانَ خَارِجَهُ بَطَلَ اعْتِكَافُهُ » (al-Kharashī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "462" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins.",
      "L'édition d'al-Dardīr met « بِغَيْرِ انْتِقَالٍ وَلَا طُولٍ » entre parenthèses, comme si c'était du Khalīl. Les autres textes ne l'ont pas : c'est l'explication d'al-Dardīr (n° 1950).",
      "Les conditions du mariage lui-même sont dans un autre livre du Mukhtaṣar. Les textes ne parlent pas du mariage à la mairie.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 549 (Shamela 21604, page 548) ; témoins : al-Kharashī et al-ʿAdawī (91/629–630) ; al-Mawwāq (21611/1063–1064) ; ʿUlaysh (21614/699)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-10",
    kitab: "saw", bab: "02", fasl: "03", ordre: 10,
    titre: "Et se couper les ongles ou la moustache, quand on est sorti se laver",
    titre_ar: "وَأَخْذُهُ إذَا خَرَجَ لِكَغُسْلِ جُمُعَةٍ ظُفْرًا أَوْ شَارِبًا",
    objectif: "Savoir quand se couper les ongles pendant sa retraite.",
    matn: "وَأَخْذُهُ إذَا خَرَجَ لِكَغُسْلِ جُمُعَةٍ ظُفْرًا أَوْ شَارِبًا",
    regle_pratique: "Tu es sorti te laver, pour le vendredi par exemple ? Profites-en pour te couper les ongles ou la moustache. Mais ne sors pas seulement pour cela, et évite de le faire dans la mosquée.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien. Dans la mosquée, c'est déconseillé."
    },
    explication: "Se laver pour la prière du vendredi ne se fait pas au milieu des tapis. On sort donc, et c'est permis. Pendant que tu es dehors, autant faire ta toilette complète : ongles, moustache, aisselles. Cinq minutes de plus, et tu reviens net. Dans la mosquée, en revanche, on s'abstient, même en ramassant tout. C'est une question de respect du lieu. Et un ongle cassé, un mardi ? Aṭ-Ṭirāz donne une solution amusante : tu passes la main par la porte, et tu le coupes dehors ! ʿĀ'icha coiffait ainsi le Prophète. Il restait dans la mosquée, et penchait la tête vers sa chambre à elle.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "On sort pour se laver le vendredi.", statut: "non_precise" },
      { auteur: "Aṭ-Ṭirāz (par al-Ḥaṭṭāb)", avis: "On peut se couper les ongles et s'épiler chez soi, quand on est sorti pour le lavage du vendredi : cela fait partie de la propreté.", statut: "non_precise" },
      { auteur: "Aṭ-Ṭirāz (par al-Ḥaṭṭāb)", avis: "Celui qui est en état de grande impureté sort se laver tout de suite : tous les savants sont d'accord.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : pour le vendredi, « أَوْ جَنَابَةٍ أَوْ عِيدٍ », après une grande impureté ou pour une fête, hors de la mosquée ; « وَكُرِهَ فِيهِ », à l'intérieur, c'est déconseillé (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "On ne sort pas seulement pour cela, rappelle al-Ḥaṭṭāb.",
      "Mālik n'aimait pas que l'on se frotte les dents dans la mosquée, à cause de ce qui tombe de la bouche."
    ],
    divergences: [
      "Se raser la tête une fois dehors : al-Kharashī le permet. Al-Dardīr le déconseille, sauf si l'on en souffre, et ʿUlaysh dit que cela prend trop de temps. On penche alors la tête vers quelqu'un qui est dehors."
    ],
    exemple: "Vendredi, dix heures. Zacharie file à la douche, serviette sur l'épaule, coupe-ongles dans la poche. Dix minutes plus tard, il est de retour, les cheveux mouillés. « Tu sens le savon », dit son voisin. « Et j'ai enfin des ongles présentables », répond Zacharie en montrant ses mains.",
    erreurs_frequentes: [
      "Se couper les ongles sur les tapis de la mosquée.",
      "Sortir exprès chez le coiffeur.",
      "Attendre pour se laver, alors que l'on est en état de grande impureté."
    ],
    termes: [
      { ar: "غُسْلُ الْجُمُعَةِ", translit: "ghouslou l-joumouʿa", def: "Le grand lavage fait le vendredi pour la prière du vendredi." }
    ],
    quiz: [
      { q: "Tu es sorti te laver pour le vendredi. Peux-tu te couper les ongles ?", choix: ["Seulement dans la mosquée", "Oui", "Seulement une main", "Non"], bonne: 1, explication: "« وَأَخْذُهُ إذَا خَرَجَ لِكَغُسْلِ جُمُعَةٍ ظُفْرًا أَوْ شَارِبًا » (Khalīl)." },
      { q: "Et sortir uniquement pour cela ?", choix: ["Oui, si l'on fait vite", "Oui, quand on veut", "Non, on ne sort pas pour cela seul", "Oui, une fois par jour"], bonne: 2, explication: "« أَنَّهُ لَا يَخْرُجُ لِذَلِكَ مُسْتَقِلًّا » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : une nuit, en retraite, Aymeric se réveille en état de grande impureté. Que fait-il ?", choix: ["Il recommence sa retraite", "Il sort se laver tout de suite", "Il attend le vendredi", "Il se rendort jusqu'à midi"], bonne: 1, explication: "« وَيَخْرُجُ لِغُسْلِ الْجَنَابَةِ إجْمَاعًا وَلَا يُؤَخِّرُ ذَلِكَ » (aṭ-Ṭirāz, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "462-463" },
    alertes: [
      "Texte de Mawāhib (569/1012) : « يُتِمُّ لِاسْتِبَاحَةِ اللُّبْثِ » ; lire « يَتَيَمَّمُ », « il fait l'ablution sèche », comme la suite et ʿUlaysh (n° 1951).",
      "Texte de Mawāhib (569/1013) : « وَإِنْ جُمُعَةً » ; lire « وَإِنْ جَمَعَهُ », « même s'il le recueille », comme al-ʿAdawī, qui cite Mawāhib. Même confusion chez ʿUlaysh, « وَلَوْ جُمُعَةً فِي ثَوْبٍ » (n° 1952).",
      "Texte de ʿUlaysh (21614/699) : « أَوْ عَبْدٍ أَوْ لِحُرٍّ أَصَابَهُ أَوْ جِنَايَةٌ » ; lire « عِيدٍ », « لِحَرٍّ » et « جَنَابَةٍ » : « pour une fête, à cause de la chaleur, ou d'une grande impureté », comme al-Kharashī (n° 1953).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 549 (Shamela 21604, page 548) ; témoins : al-Kharashī et al-ʿAdawī (91/630) ; al-Mawwāq (21611/1064–1065) ; ʿUlaysh (21614/699–700)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-11",
    kitab: "saw", bab: "02", fasl: "03", ordre: 11,
    titre: "Et attendre dehors que son vêtement soit lavé et sec",
    titre_ar: "وَانْتِظَارُ غَسْلِ ثَوْبِهِ أَوْ تَجْفِيفِهِ",
    objectif: "Savoir quoi faire si son seul vêtement est sale pendant sa retraite.",
    matn: "وَانْتِظَارُ غَسْلِ ثَوْبِهِ أَوْ تَجْفِيفِهِ",
    regle_pratique: "Ton vêtement est taché d'impureté, et tu n'en as pas d'autre ? Tu peux attendre dehors qu'il soit lavé et sec. Si tu en as un autre, ou si quelqu'un peut s'en occuper pour toi, n'attends pas : c'est déconseillé.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien, si l'on n'a pas le choix."
    },
    explication: "Tu ne vas pas revenir à moitié habillé ! Voilà le bon sens de cette règle. Mais la Mudawwana dit pourtant : « il n'attend pas que son vêtement soit lavé et sec ». Une contradiction ? Non, répond Sanad. La Mudawwana parle de celui qui a de quoi se changer. Khalīl parle de celui qui n'a rien d'autre. Dans ce cas, attendre devient une nécessité, comme aller aux toilettes. Tu vois le conseil arriver : glisse un vêtement de rechange dans ton sac. C'est justement la première recommandation de la partie suivante.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Ḥaṭṭāb)", avis: "Il n'attend pas que son vêtement soit lavé et sec.", statut: "non_precise" },
      { auteur: "Première lecture (Abū l-Ḥasan, par al-Ḥaṭṭāb)", avis: "Il n'attend ni le lavage, ni le séchage.", statut: "qawl" },
      { auteur: "Deuxième lecture (Abū l-Ḥasan, par al-Ḥaṭṭāb)", avis: "Il lave lui-même, et attend que cela sèche.", statut: "qawl" },
      { auteur: "Sanad (par al-Kharashī)", avis: "Il attend s'il n'a pas d'autre vêtement, ni personne pour le faire à sa place.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « إذَا لَمْ يَكُنْ لَهُ غَيْرُهُ وَإِلَّا كُرِهَ », s'il n'en a pas d'autre ; sinon, c'est déconseillé (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb rapporte les deux lectures de la Mudawwana. Ibn al-Ḥājib suit la première ; les mots d'Ibn ʿArafa vont dans le sens de la seconde."
    ],
    divergences: [
      "Al-Ḥaṭṭāb s'arrête au désaccord sur la Mudawwana. Al-Kharashī et ʿUlaysh, avec Sanad, le résolvent : elle vise celui qui a un vêtement de rechange."
    ],
    exemple: "Le tambour de la machine tourne. Ghislaine est assise à la laverie, enroulée dans un grand manteau prêté, son Coran sur les genoux. Une seule robe, quelle idée ! Dans dix-huit minutes, tout sera sec. Elle récite à voix basse. L'an prochain, elle en apportera deux.",
    erreurs_frequentes: [
      "S'attarder dehors, alors qu'un vêtement propre attend dans son sac.",
      "Prier avec un vêtement impur, pour ne pas sortir."
    ],
    termes: [
      { ar: "مُعْتَكِف", translit: "mouʿtakif", def: "Celui qui fait la retraite pieuse (iʿtikâf) à la mosquée." }
    ],
    quiz: [
      { q: "Tu n'as qu'un vêtement, et il est devenu impur. Que peux-tu faire ?", choix: ["Attendre dehors qu'il soit lavé et sec", "Rentrer chez toi pour deux jours", "Rester avec toute ta retraite", "Arrêter ta retraite"], bonne: 0, explication: "« وَانْتِظَارُ غَسْلِ ثَوْبِهِ أَوْ تَجْفِيفِهِ » (Khalīl)." },
      { q: "Et si tu as un vêtement de rechange ?", choix: ["Tu dois jeter le premier", "Tu dois attendre aussi", "Ta retraite est perdue", "Il est déconseillé d'attendre"], bonne: 3, explication: "« وَإِلَّا كُرِهَ » (al-Dardīr)." },
      { q: "Mise en situation : Lysandre n'a qu'une tunique, mais son frère propose de la laver et de la lui rapporter, et lui prête un manteau. Doit-il attendre à la laverie ?", choix: ["Non, et sa retraite est finie", "Non, son frère s'en charge", "Oui, il doit être présent", "Oui, sinon elle reste impure"], bonne: 1, explication: "« وَلَا وَجَدَ مَنْ يَسْتَنِيبُهُ » (al-Kharashī) : on n'attend que si personne ne peut le faire à sa place." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "463" },
    alertes: [
      "Fin du segment : « وَتَجْفِيفِهِ » (« ص » de Mawāhib, al-Kharashī) ou « أَوْ تَجْفِيفِهِ » (al-Mawwāq, ʿUlaysh, suivis ici). Al-Dardīr écrit « غُسْلِ » (n° 1923).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 549–550 (Shamela 21604, pages 548–549) ; témoins : al-Kharashī et al-ʿAdawī (91/630) ; al-Mawwāq (21611/1065) ; ʿUlaysh (21614/700)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-03-syn",
    type: "synthese",
    kitab: "saw", bab: "02", fasl: "03",
    titre: "Pendant la retraite : ce qui est déconseillé, ce qui est permis",
    quiz: [
      { q: "Où manges-tu pendant ta retraite ?", choix: ["Chez toi", "Au restaurant d'à côté", "Dans la mosquée ou sa cour intérieure", "Devant la porte"], bonne: 2, explication: "Voir la fiche 01." },
      { q: "Mise en situation : tu sors acheter du pain, faute de provisions. Que dois-tu éviter ?", choix: ["De payer", "De t'arrêter pour discuter", "De revenir aussitôt", "De choisir le magasin le plus proche"], bonne: 1, explication: "Voir la fiche 02." },
      { q: "Quelles sont les trois occupations de la retraite ?", choix: ["Évoquer Dieu, prier, réciter le Coran", "Étudier, écrire, enseigner", "Lire, dormir, manger", "Prier, visiter, soigner"], bonne: 0, explication: "Voir la fiche 04." },
      { q: "Laquelle de ces choses fait perdre la retraite ?", choix: ["Écrire deux lignes dans un carnet", "Sortir visiter un ami malade", "Se parfumer", "Saluer son voisin"], bonne: 1, explication: "Voir les fiches 03, 05, 08b et 09." },
      { q: "Peut-on être l'imam de la mosquée pendant sa retraite, selon l'avis retenu ?", choix: ["Seulement si l'on ne jeûne pas", "Non", "Oui, mais c'est déconseillé", "Oui, c'est même recommandé"], bonne: 3, explication: "Voir la fiche 06." },
      { q: "Quelqu'un entre en retraite pour échapper à une dette. Que fait le juge ?", choix: ["Il ne peut rien faire", "Il le fait sortir", "Il efface la dette", "Il attend quarante jours"], bonne: 1, explication: "Voir la fiche 07." },
      { q: "Réciter le Coran à deux, à tour de rôle, est-ce permis ?", choix: ["Non", "Seulement avec un professeur", "Seulement hors de la mosquée", "Oui"], bonne: 3, explication: "Voir la fiche 08." },
      { q: "Mise en situation : Gédéon veut conclure son contrat de mariage pendant sa retraite. Que lui dis-tu ?", choix: ["C'est interdit, comme pour le pèlerin", "Sors une heure pour le faire", "Fais-le à ta place, en quelques minutes", "Fais-le, avec une fête dans la mosquée"], bonne: 2, explication: "Voir la fiche 09b." },
      { q: "Quand te coupes-tu les ongles pendant ta retraite ?", choix: ["Quand tu es sorti te laver", "En sortant exprès pour cela", "Jamais", "Quand tu veux, sur ton tapis"], bonne: 0, explication: "Voir la fiche 10." },
      { q: "Ton seul vêtement est impur, et personne ne peut t'aider. Que fais-tu ?", choix: ["Tu arrêtes ta retraite", "Tu attends la fin de ta retraite", "Tu le gardes sur toi", "Tu attends dehors qu'il soit lavé et sec"], bonne: 3, explication: "Voir la fiche 11." }
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-346 */
  /* Unité 347 — saw-02-04-01 à -04b : ce qui est recommandé, la nuit du destin */
  {
    id: "saw-02-04-01",
    kitab: "saw", bab: "02", fasl: "04", ordre: 1,
    titre: "Il est recommandé de prévoir un vêtement de rechange",
    titre_ar: "وَنُدِبَ إعْدَادُ ثَوْبٍ",
    objectif: "Savoir quoi glisser dans son sac avant une retraite.",
    matn: "وَنُدِبَ إعْدَادُ ثَوْبٍ",
    regle_pratique: "Emporte un vêtement de rechange. Si une impureté tache celui que tu portes, tu pourras te changer sans attendre.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Rien : la retraite est valable sans cela."
    },
    explication: "Tu te souviens de celle qui attendait devant la machine à laver, enroulée dans un manteau prêté ? Voici le conseil qui lui aurait évité cela. Mālik le donne simplement : « J'aime mieux qu'il prépare un autre vêtement. » Attention à ne pas comprendre de travers. Il ne s'agit pas d'acheter une tenue spéciale pour la retraite, ni de quitter tes habits de tous les jours. Garde ce que tu portes. Ajoute seulement de quoi te changer. Al-Dardīr prend l'exemple de la mère qui allaite : elle aussi garde un vêtement propre pour la prière, au cas où.",
    aqwal: [
      { auteur: "Mālik (la Mudawwana, par al-Mawwāq)", avis: "« J'aime mieux qu'il prépare un autre vêtement », qu'il prendra s'il en a besoin.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « آخَرَ يَلْبَسُهُ إنْ أَصَابَ الَّذِي عَلَيْهِ نَجَاسَةٌ », un autre vêtement, à mettre si une impureté atteint celui que l'on porte (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Kharashī trouve la phrase de Khalīl trop courte : on pourrait croire à un vêtement réservé à la retraite. Il aurait dû dire « un autre vêtement »."
    ],
    exemple: "Deux tuniques sur le lit. Eulalie hésite : la bleue, ou la grise ? Elle se rappelle la laverie de l'an dernier, et ses dix-huit minutes d'attente. Elle plie les deux. Le sac ferme mal, tant pis. Elle s'assoit dessus, et tire sur la fermeture éclair en riant toute seule.",
    erreurs_frequentes: [
      "Acheter une tenue neuve, en croyant qu'il faut un habit spécial.",
      "Partir sans rien, puis devoir attendre dehors."
    ],
    termes: [
      { ar: "مُعْتَكِف", translit: "mouʿtakif", def: "Celui qui fait la retraite pieuse (iʿtikâf) à la mosquée." }
    ],
    quiz: [
      { q: "Que recommande-t-on d'emporter ?", choix: ["Un vêtement de rechange", "Un vêtement blanc et neuf", "Une tenue spéciale pour la retraite", "Rien du tout"], bonne: 0, explication: "« وَنُدِبَ إعْدَادُ ثَوْبٍ » (Khalīl)." },
      { q: "À quoi sert-il ?", choix: ["À recevoir des invités", "À marquer sa place", "À se changer si une impureté tache le premier", "À dormir dessus"], bonne: 2, explication: "« يَلْبَسُهُ إنْ أَصَابَ الَّذِي عَلَيْهِ نَجَاسَةٌ » (al-Dardīr)." },
      { q: "Mise en situation : Gaspard veut quitter ses habits ordinaires et louer une longue robe pour sa retraite. Est-ce ce que le texte demande ?", choix: ["Oui, sinon elle n'est pas valable", "Oui, mais seulement en ramadan", "Oui, c'est obligatoire", "Non, ses habits conviennent"], bonne: 3, explication: "« وَلَيْسَ الْمُرَادُ أَنْ يُعِدَّ لَهُ ثَوْبًا لِلِاعْتِكَافِ » (al-Dardīr) : ce n'est pas le sens." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "463" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 550 (Shamela 21604, page 549) ; témoins : al-Kharashī (91/630) ; al-Mawwāq (21611/1065) ; ʿUlaysh (21614/700)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-04-02",
    kitab: "saw", bab: "02", fasl: "04", ordre: 2,
    titre: "Et de rester à la mosquée la nuit de la fête",
    titre_ar: "وَمُكْثُهُ لَيْلَةَ الْعِيدِ",
    objectif: "Savoir quand rentrer chez soi à la fin du ramadan.",
    matn: "وَمُكْثُهُ لَيْلَةَ الْعِيدِ",
    regle_pratique: "Ta retraite se termine avec le dernier jour du ramadan ? Passe encore la nuit de la fête à la mosquée, et va directement de là à la prière de la fête. C'est recommandé.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "La retraite reste valable : on a seulement manqué une belle façon de la finir."
    },
    explication: "Le croissant est apparu. Dehors, on s'embrasse, on prépare les gâteaux. Ta retraite est finie. Tu pourrais rentrer. Reste encore un peu, dit Khalīl. Demain matin, tu passeras de la mosquée à la prière de la fête, sans rien entre les deux. Une adoration touche l'autre. Et si ta retraite s'arrête avant, le 10 ou le 20 du mois ? Alors rien ne te retient : tu sors au coucher du soleil. Dernier cas, plus rare : la fête tombe au milieu de ta retraite, parce que tu continues après. Là, rester n'est plus un simple conseil. C'est une obligation, selon l'avis le plus fort.",
    aqwal: [
      { auteur: "Avis répandu (par al-Ḥaṭṭāb)", avis: "Rester la nuit de la fête est recommandé. Celui qui sort ne gâche pas sa retraite.", statut: "mashhur" },
      { auteur: "Saḥnūn (par al-Ḥaṭṭāb)", avis: "Celui qui sort cette nuit-là gâche sa retraite.", statut: "qawl" },
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "On demande à celui qui a passé les dix dernières nuits de rester jusqu'à l'aube, puis d'aller à la prière de la fête. Est-ce obligatoire, ou recommandé ? Il y a deux avis.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لِيَمْضِيَ مِنْ مُعْتَكَفِهِ إلَى الْمُصَلَّى لِإِيصَالِ عِبَادَةٍ بِعِبَادَةٍ », pour aller de sa retraite à la prière et relier deux adorations (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui, cette nuit-là, fait une chose interdite pendant la retraite ne la gâche pas non plus. Ibn al-Mājishūn pense le contraire."
    ],
    divergences: [
      "Quand la fête tombe au milieu de la retraite, al-Dardīr ajoute ce que Khalīl ne dit pas : rester est obligatoire selon l'avis le plus fort. Celui qui sort commet une faute, mais ne perd pas sa retraite.",
      "ʿUlaysh se demande si la règle vaut aussi pour la grande fête. Les savants semblent la limiter à celle qui suit le ramadan."
    ],
    exemple: "Trois téléphones sonnent en même temps : c'est la fête demain ! Dans la mosquée, les gens se serrent dans les bras et s'en vont. Honoré, lui, déplie une dernière fois sa couverture. À l'aube, son fils lui apporte une chemise repassée et une part de gâteau. Ils partent ensemble à la prière.",
    erreurs_frequentes: [
      "Se croire en faute d'être rentré le soir du dernier jour.",
      "Attendre la nuit de la fête à la mosquée, alors que sa retraite s'est terminée au milieu du mois."
    ],
    termes: [
      { ar: "مُعْتَكِف", translit: "mouʿtakif", def: "Celui qui fait la retraite pieuse (iʿtikâf) à la mosquée." }
    ],
    quiz: [
      { q: "Ta retraite finit avec le ramadan. Que te recommande-t-on ?", choix: ["De jeûner le jour de la fête", "De rester jusqu'à la prière de la fête", "De recommencer dix jours", "De rentrer avant le coucher du soleil"], bonne: 1, explication: "« وَمُكْثُهُ لَيْلَةَ الْعِيدِ » (Khalīl)." },
      { q: "Tu rentres quand même ce soir-là. Que devient ta retraite, selon l'avis répandu ?", choix: ["Elle est à moitié perdue", "Elle est à refaire l'an prochain", "Elle reste valable", "Elle est perdue"], bonne: 2, explication: "« فَلَوْ خَرَجَ فِيهَا لَمْ يَفْسُدْ اعْتِكَافُهُ عِنْدَ مَالِكٍ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : la retraite de Rosalba va du 1er au 10 du ramadan. Quand peut-elle sortir ?", choix: ["Le 11, après l'aube", "Au coucher du soleil, le 10", "La nuit de la fête", "Le lendemain à midi"], bonne: 1, explication: "« فَيَخْرُجُ إذَا غَرَبَتْ الشَّمْسُ آخِرَ أَيَّامِ اعْتِكَافِهِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "463" },
    alertes: [
      "« ص » de Mawāhib : « وَمُكْثُ لَيْلَةِ الْعِيدِ » ; les autres : « وَمُكْثُهُ لَيْلَةَ الْعِيدِ ». Même sens (n° 1924).",
      "La fête au milieu de la retraite revient plus loin, avec le jour de la fête lui-même.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 550 (Shamela 21604, page 549) ; témoins : al-Kharashī et al-ʿAdawī (91/630) ; al-Mawwāq (21611/1065) ; ʿUlaysh (21614/700)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-04-02b",
    kitab: "saw", bab: "02", fasl: "04", ordre: 2,
    titre: "Et d'entrer avant le coucher du soleil",
    titre_ar: "وَدُخُولُهُ قَبْلَ الْغُرُوبِ وَصَحَّ إنْ دَخَلَ قَبْلَ الْفَجْرِ",
    objectif: "Savoir à quelle heure commencer sa retraite.",
    matn: "وَدُخُولُهُ قَبْلَ الْغُرُوبِ وَصَحَّ إنْ دَخَلَ قَبْلَ الْفَجْرِ",
    regle_pratique: "Entre à la mosquée avant le coucher du soleil, ou juste à ce moment, la veille de ton premier jour. Khalīl le recommande ; selon l'avis le plus fort, c'est obligatoire.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si l'on entre plus tard dans la nuit, avant l'aube : retraite valable pour Khalīl, mais pas selon al-Dardīr, à moins d'ajouter une nuit à la fin."
    },
    explication: "Tu veux commencer samedi ? Sois là vendredi soir, avant que le soleil se couche. Rappelle-toi : la retraite la plus courte fait un jour et une nuit, et la nuit vient d'abord. Celui qui arrive à minuit a déjà perdu un morceau de sa nuit. Khalīl est plus souple : il accepte jusqu'à l'aube. D'où vient cet écart ? Un autre avis dit qu'un seul jour suffit, sans la nuit. ʿUlaysh rapporte que Khalīl l'a suivi ici sans voir qu'il contredisait ce qu'il avait écrit plus haut. Ton train a eu du retard, tu entres à vingt-deux heures ? Reste une nuit de plus à la fin, et ton compte y est.",
    aqwal: [
      { auteur: "Avis cité par Khalīl dans at-Tawḍīḥ (par al-Dasūqī)", avis: "Entrer entre le coucher du soleil et l'aube : la journée compte.", statut: "mashhur" },
      { auteur: "Saḥnūn (par al-Dasūqī)", avis: "Elle ne compte pas.", statut: "qawl" },
      { auteur: "La Mudawwana (par al-ʿAdawī)", avis: "Un jour demande un jour et une nuit. On entre donc au coucher du soleil.", statut: "non_precise" },
      { auteur: "Al-Dasūqī", avis: "Celui qui entre avant l'aube n'est pas quitte, sauf s'il ajoute une nuit ensuite.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَالرَّاجِحُ الْوُجُوبُ », le plus fort est que c'est obligatoire ; et pour celui qui entre juste avant l'aube, « وَالرَّاجِحُ أَنَّهُ لَا يَصِحُّ », le plus fort est que ce n'est pas valable (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Khalīl : recommandé, et valable jusqu'à l'aube. Al-Dardīr : obligatoire, et non valable après la nuit commencée.",
      "Al-Bannānī (par al-Dasūqī) conteste al-Dardīr : pour lui, l'avis retenu est que cette journée compte. Al-Dasūqī rapporte ensuite, d'après al-ʿAdawī, que la durée la plus courte est bien d'un jour et une nuit.",
      "Pour une retraite promise, al-Dardīr et al-Kharashī rendent obligatoire d'entrer au coucher du soleil (voir saw-02-02-04)."
    ],
    exemple: "Dix-sept heures dix. Le soleil se couche dans quarante minutes, et le bus de Donatienne est coincé derrière un camion. Elle regarde l'heure, le ciel, l'heure. Finalement, elle descend et marche. À la porte, elle retire ses chaussures d'un coup de talon. Le ciel est encore orange. Elle est dans les temps.",
    erreurs_frequentes: [
      "Arriver le matin, en pensant que la retraite commence avec le jour.",
      "Oublier la nuit qui précède le premier jour."
    ],
    termes: [
      { ar: "اِعْتِكَاف", translit: "iʿtikâf", def: "Retraite à la mosquée : y rester au moins un jour et une nuit, en jeûnant, pour adorer Dieu." }
    ],
    quiz: [
      { q: "Tu veux que ta retraite commence avec la journée de mardi. Quand entres-tu ?", choix: ["Mardi, à midi", "Mardi, après l'aube", "Lundi, avant le coucher du soleil", "Mardi, au coucher du soleil"], bonne: 2, explication: "« وَدُخُولُهُ قَبْلَ الْغُرُوبِ » (Khalīl)." },
      { q: "Pourquoi la nuit compte-t-elle ?", choix: ["La nuit est plus longue", "La mosquée ferme le jour", "On ne jeûne que la nuit", "Une retraite dure au moins un jour et une nuit"], bonne: 3, explication: "« أَقَلُّهُ يَوْمٌ وَلَيْلَةٌ » (al-Dardīr)." },
      { q: "Mise en situation : Ferréol voulait faire une retraite d'un jour. Retardé, il entre à minuit. Que peut-il faire, d'après al-Dasūqī ?", choix: ["Rien, il est en avance", "Rentrer chez lui, c'est perdu", "Rester une nuit de plus à la fin", "Jeûner deux jours chez lui"], bonne: 2, explication: "« مَا لَمْ يَضُمَّ لَهُ لَيْلَةً فِي الْمُسْتَقْبَلِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "463" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins.",
      "Le statut du tableau suit l'avis le plus fort d'après al-Dardīr. Le titre reprend la phrase de Khalīl, qui dit « recommandé ».",
      "Texte d'al-Dasūqī (21604/549) : « إذَا عَلِمْت هَذَا لَا تَعْلَمُ » ; lire « تَعْلَمُ », « tu sais donc » (n° 1954).",
      "Même page : il fait dire à al-Dardīr « وَالرَّاجِحُ أَنَّهُ يَصِحُّ », « le plus fort est que c'est valable ». Le texte d'al-Dardīr dit l'inverse, « لَا يَصِحُّ » ; al-Dasūqī le cite bien ainsi quelques lignes plus loin (n° 1955).",
      "Texte de ʿUlaysh (21614/701) : « لِأَنَّ إعَادَتَهُ » ; lire « عَادَتَهُ », « son habitude », comme al-ʿAdawī (n° 1956).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 550 (Shamela 21604, page 549) ; témoins : al-Kharashī et al-ʿAdawī (91/630–631) ; al-Mawwāq (21611/1065) ; ʿUlaysh (21614/700–701)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-04-02c",
    kitab: "saw", bab: "02", fasl: "04", ordre: 2,
    titre: "Et de rester dix jours",
    titre_ar: "وَاعْتِكَافُ عَشَرَةٍ",
    objectif: "Savoir combien de jours l'on recommande.",
    matn: "وَاعْتِكَافُ عَشَرَةٍ",
    regle_pratique: "La durée recommandée va de dix jours à un mois. Moins de dix jours, ou plus d'un mois, la retraite est valable, mais déconseillée selon l'avis le plus fort.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "La retraite plus courte reste valable, à partir d'un jour et une nuit."
    },
    explication: "Pourquoi dix ? Parce que le Prophète ne faisait pas moins. Voilà la mesure idéale. Mais ne laisse pas ce chiffre te décourager. Al-Lakhmī rapporte que Mālik, ailleurs, ne voyait « pas de mal » à une retraite plus courte. Et si tu as promis trois jours, tu les dois : ils comptent. Il faut simplement garder les deux choses en tête. Il y a la retraite la plus courte qui soit valable, un jour et une nuit. Et il y a la plus belle, dix jours. Entre les deux, chacun fait selon son travail, sa famille, ses forces.",
    aqwal: [
      { auteur: "Al-Dardīr", avis: "Le plus fort : de dix jours à un mois. En dehors, c'est déconseillé.", statut: "rajih" },
      { auteur: "Autre avis (par al-Dardīr)", avis: "Dix jours sont le maximum. Au-delà, c'est déconseillé. En dessous, il y a deux avis.", statut: "qawl" },
      { auteur: "Mālik (la Mudawwana, par al-ʿAdawī)", avis: "On lui rapportait qu'il fixait le minimum à un jour et une nuit. Il l'a nié : « Le minimum est de dix jours. »", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-ʿAdawī)", avis: "Moins de dix jours : Mālik le déconseille dans la Mudawwana, et ailleurs n'y voit pas de mal.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَهَذَا أَقَلُّ الْمَنْدُوبِ وَأَكْثَرُهُ شَهْرٌ », dix jours sont le minimum recommandé, un mois le maximum ; « هَذَا هُوَ الرَّاجِحُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Lakhmī ne veut pas dépasser dix jours, puisque le Prophète ne l'a pas fait. Al-ʿAdawī répond par un hadith où il fit successivement les trois dizaines du ramadan."
    ],
    exemple: "Dix jours ! Yvonne tient une boulangerie, seule. Elle compte, recompte : impossible. Elle choisit le dernier samedi, du coucher du soleil au coucher du soleil. « C'est peu », s'excuse-t-elle. La vieille Zahra, qui en est à son huitième jour, lui fait une place. « C'est un jour que tu n'avais pas hier. »",
    erreurs_frequentes: [
      "Renoncer à toute retraite, faute de pouvoir faire dix jours.",
      "Croire qu'une retraite de deux jours n'est pas valable."
    ],
    termes: [
      { ar: "اِعْتِكَاف", translit: "iʿtikâf", def: "Retraite à la mosquée : y rester au moins un jour et une nuit, en jeûnant, pour adorer Dieu." }
    ],
    quiz: [
      { q: "Quelle durée minimale est recommandée ?", choix: ["Dix jours", "Un an", "Quarante jours", "Trois jours"], bonne: 0, explication: "« وَاعْتِكَافُ عَشَرَةٍ » (Khalīl)." },
      { q: "Pourquoi ce nombre ?", choix: ["C'est la durée d'un voyage", "Le Prophète ne faisait pas moins", "Il est écrit dans le Coran", "C'est un tiers de l'année"], bonne: 1, explication: "« لَمْ يُنْقِصْ عَنْهَا » (al-Dardīr)." },
      { q: "Mise en situation : Wilfrid ne peut prendre que deux jours de congé. Sa retraite de deux jours sera-t-elle valable ?", choix: ["Non, sauf en ramadan", "Oui, mais il en devra huit", "Non, il faut dix jours", "Oui, même si dix jours valent mieux"], bonne: 3, explication: "« يَوْمٌ وَلَيْلَةٌ، وَهُوَ الْمُعْتَمَدُ » (al-Dasūqī) : c'est la plus courte retraite valable." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "463" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins.",
      "« عَشَرَةٍ » (al-Dardīr, al-Mawwāq), « عَشْرَةٍ » (ʿUlaysh), « عَشْرَةَ أَيَّامٍ » (al-Kharashī). Même sens (n° 1925).",
      "Dans l'édition de ʿUlaysh (21614/702), un membre de phrase est imprimé deux fois. La fiche suit al-Dasūqī (n° 1957).",
      "Inviter chacun à faire selon ses moyens est un choix de rédaction.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 550 (Shamela 21604, page 549) ; témoins : al-Kharashī et al-ʿAdawī (91/631) ; al-Mawwāq (21611/1065) ; ʿUlaysh (21614/701–702)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-04-03",
    kitab: "saw", bab: "02", fasl: "04", ordre: 3,
    titre: "Et de s'installer au fond de la mosquée",
    titre_ar: "وَبِآخِرِ الْمَسْجِدِ",
    objectif: "Savoir où s'installer dans la mosquée.",
    matn: "وَبِآخِرِ الْمَسْجِدِ",
    regle_pratique: "Installe-toi plutôt au fond de la mosquée, là où il y a le moins de monde. Si c'est l'avant qui est calme, choisis l'avant.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Rien : on peut s'installer ailleurs dans la mosquée."
    },
    explication: "Deux raisons, très pratiques. Au fond, on ne te voit pas : ton adoration reste entre toi et Dieu. Et personne ne s'arrête pour discuter. Al-ʿAdawī en tire la conséquence logique : si le fond est bondé et l'avant désert, fais l'inverse. Ce n'est pas le mur du fond qui compte, c'est le calme. Et au moment de la prière ? Tu peux rejoindre le premier rang, dit al-Lakhmī. Ton sac reste à sa place, toi tu avances. La Mudawwana permet même de planter une petite tente, dans la cour.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "On fait sa retraite au fond de la mosquée. Il n'y a pas de mal à s'installer dans sa cour.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "On peut chercher le mérite du premier rang pour la prière.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لِيَبْعُدَ عَمَّنْ يَشْغَلُهُ بِالْحَدِيثِ », pour être loin de ceux qui le distrairaient en parlant (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb n'ajoute qu'une chose, mais utile : être installé au fond n'empêche pas de prier au premier rang."
    ],
    divergences: [
      "Al-Kharashī écarte la « rahaba », moins bonne que l'intérieur de la mosquée. La Mudawwana permet la cour (al-Mawwāq)."
    ],
    exemple: "Côté droit, près du radiateur : tout le monde s'y presse. Lambert fait le tour de la salle, son matelas sous le bras. Au fond à gauche, derrière un pilier, il fait un peu frais, et il n'y a personne. Il déroule son matelas. À l'heure de la prière, il traverse la salle et trouve une place au premier rang.",
    erreurs_frequentes: [
      "Choisir la place la plus en vue.",
      "Rester au fond pendant la prière, alors qu'il y a de la place devant."
    ],
    termes: [
      { ar: "صَحْن", translit: "ṣaḥn", def: "Cour de la mosquée ; pour la seconde prière en groupe, elle compte comme la mosquée (al-Dasūqī)." }
    ],
    quiz: [
      { q: "Où te recommande-t-on de t'installer ?", choix: ["À la place de l'imam", "Sur le trottoir", "Au fond de la mosquée", "Près de la porte d'entrée"], bonne: 2, explication: "« وَبِآخِرِ الْمَسْجِدِ » (Khalīl)." },
      { q: "Pourquoi ?", choix: ["Parce qu'il y fait plus chaud", "Parce que l'avant est interdit", "Pour sortir plus vite", "Pour être au calme et loin des bavardages"], bonne: 3, explication: "« لِأَجْلِ إخْفَاءِ الْعِبَادَةِ وَلِبُعْدِهِ عَمَّنْ يَشْغَلُهُ بِالْحَدِيثِ » (al-Kharashī)." },
      { q: "Mise en situation : à la mosquée de Sixtine, le fond est plein d'enfants qui jouent, et l'avant est vide. Où s'installe-t-elle ?", choix: ["Au fond, c'est la règle", "À l'avant", "Chez elle", "Dehors"], bonne: 1, explication: "« فَإِنْ كَثُرَ النَّاسُ بِهِ وَقَلُّوا بِصَدْرِهِ نُدِبَ بِصَدْرِهِ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "463" },
    alertes: [
      "Les textes ne parlent pas d'une salle réservée aux femmes. Chacune choisit l'endroit calme de celle où elle prie : c'est un choix de rédaction.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 550 (Shamela 21604, page 549) ; témoins : al-Kharashī et al-ʿAdawī (91/631) ; al-Mawwāq (21611/1065) ; ʿUlaysh (21614/702)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-04-03b",
    kitab: "saw", bab: "02", fasl: "04", ordre: 3,
    titre: "Et de choisir le ramadan, surtout ses dix derniers jours",
    titre_ar: "وَبِرَمَضَانَ وَبِالْعَشْرِ الْأَخِيرِ",
    objectif: "Savoir quel moment de l'année choisir.",
    matn: "وَبِرَمَضَانَ وَبِالْعَشْرِ الْأَخِيرِ",
    regle_pratique: "Le meilleur moment pour une retraite est le ramadan, et surtout ses dix derniers jours.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Rien : la retraite est valable toute l'année."
    },
    explication: "Compte les bonnes raisons, comme le fait al-ʿAdawī. Faire une retraite est recommandé : une. La faire en ramadan : deux. La faire dans les dix derniers jours : trois ! Le ramadan est « le seigneur des mois », dit al-Dardīr. Et sa fin contient un trésor. Un récit le raconte joliment. Le Prophète avait passé les dix premiers jours en retraite. L'ange Jibrîl vint lui dire : ce que tu cherches est devant toi. Il fit les dix suivants. Jibrîl revint : c'est encore devant. Alors il fit les dix derniers. Et chaque nuit de cette fin de mois, il réveillait les siens.",
    aqwal: [
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "La meilleure retraite est celle des dix derniers jours du ramadan, pour chercher la nuit du destin.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd al-Salām (par al-Ḥaṭṭāb)", avis: "Ces dix jours sont les meilleurs parce que le Prophète y tenait. La nuit du destin vient en plus, car la retraite ne concerne pas que la nuit.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لِكَوْنِهِ سَيِّدَ الشُّهُورِ », en ramadan, car il est le seigneur des mois, et dans ses dix derniers jours : « فَهُوَ مَنْدُوبٌ ثَالِثٌ », une troisième recommandation (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Ibn ʿAbd al-Salām discute la raison donnée par Khalīl, puis cite un hadith qui va dans son sens : « Cherchez-la dans les dix derniers jours. »"
    ],
    divergences: [],
    exemple: "Le patron de Marcelin accepte dix jours de congé, au choix. En juillet, il y a la mer. Au début du ramadan, il y a le cousin de Marseille. Marcelin pose le doigt sur la dernière dizaine du mois, et l'entoure au feutre rouge. « Ceux-là. » Le cousin comprendra.",
    erreurs_frequentes: [
      "Croire qu'une retraite hors du ramadan n'est pas valable.",
      "Garder ses forces pour le début du mois, et finir à bout."
    ],
    termes: [
      { ar: "لَيْلَةُ الْقَدْرِ", translit: "laylatou l-qadr", def: "La nuit du destin : une nuit où une bonne action vaut mieux que mille mois de bonnes actions." }
    ],
    quiz: [
      { q: "Quel est le meilleur moment pour une retraite ?", choix: ["Le mois de chaʿbân", "Les dix premiers jours du ramadan", "N'importe quel vendredi", "Les dix derniers jours du ramadan"], bonne: 3, explication: "« وَبِرَمَضَانَ وَبِالْعَشْرِ الْأَخِيرِ » (Khalīl)." },
      { q: "Combien de recommandations suit celui qui se retire à ce moment-là ?", choix: ["Trois", "Dix", "Une", "Deux"], bonne: 0, explication: "« فَقَدْ أَتَى بِثَلَاثِ مُسْتَحَبَّاتٍ » (al-ʿAdawī)." },
      { q: "Mise en situation : Clémence ne peut se libérer qu'en novembre, hors du ramadan. Sa retraite sera-t-elle valable, si elle jeûne ?", choix: ["Non, sauf dix jours", "Oui", "Oui, mais elle devra la refaire", "Non, il faut attendre le ramadan"], bonne: 1, explication: "« بِرَمَضَانَ » est rangé parmi les choses recommandées (al-Dardīr) : ce n'est pas une condition." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "463-464" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. Al-Ḥaṭṭāb en parle avec le suivant.",
      "« الْأَوَاخِرِ » (al-Mawwāq) ou « الْأَخِيرِ » (les autres, suivis ici). Même sens (n° 1926).",
      "Le récit de l'ange est rapporté par ʿUlaysh et al-ʿAdawī, sans référence.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 550 (Shamela 21604, page 549) ; témoins : al-Kharashī et al-ʿAdawī (91/631–632) ; al-Mawwāq (21611/1065–1066) ; ʿUlaysh (21614/702)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-04-04",
    kitab: "saw", bab: "02", fasl: "04", ordre: 4,
    titre: "À cause de la nuit du destin : est-elle toujours en ramadan ?",
    titre_ar: "لِلَيْلَةِ الْقَدْرِ الْغَالِبَةِ بِهِ وَفِي كَوْنِهَا بِالْعَامِ أَوْ بِرَمَضَانَ خِلَافٌ",
    objectif: "Savoir ce qu'est la nuit du destin, et quand la chercher.",
    matn: "لِلَيْلَةِ الْقَدْرِ الْغَالِبَةِ بِهِ وَفِي كَوْنِهَا بِالْعَامِ أَوْ بِرَمَضَانَ خِلَافٌ",
    regle_pratique: "Cherche la nuit du destin pendant les dix dernières nuits du ramadan : c'est là qu'elle se trouve le plus souvent. Les savants ne savent pas la fixer avec certitude.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Rien : on a manqué une grande occasion, sans commettre de faute."
    },
    explication: "Une nuit vaut plus que mille mois. Mille mois : plus de quatre-vingts ans, une vie entière de bonnes actions ! C'est لَيْلَةُ الْقَدْرِ (laylatou l-qadr). Pourquoi ce nom ? Peut-être parce que les destins de l'année y sont montrés aux anges. Peut-être à cause de sa grande valeur. Mais laquelle est-ce ? Ibn ʿArafa a compté dix-neuf réponses. Khalīl en retient deux : elle peut tomber n'importe quand dans l'année, ou seulement en ramadan. Bonne nouvelle : pour toi, cela ne change presque rien. Les deux camps disent que c'est le plus souvent à la fin du ramadan. Et si tu pries cette nuit-là sans le savoir ? La récompense est la même, dit al-Dardīr.",
    aqwal: [
      { auteur: "Mālik et la plupart des savants (Ibn Rushd, par al-Dasūqī)", avis: "Elle tourne sur toute l'année. Ibn Rushd juge cet avis le plus juste.", statut: "mashhur" },
      { auteur: "Ibn Ghallāb (par al-Dasūqī)", avis: "Elle est toujours en ramadan : il en fait l'avis répandu.", statut: "mashhur" },
      { auteur: "At-Tawḍīḥ (par al-Ḥaṭṭāb)", avis: "Elle change d'une année à l'autre. Elle n'est pas réservée aux dix dernières nuits, mais c'est là qu'elle est le plus souvent : c'est l'avis le plus exact.", statut: "non_precise" },
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "La plupart des récits la placent dans les dix dernières nuits du ramadan.", statut: "non_precise" }
    ],
    muatamad: "Non tranché : al-Dardīr rapporte les deux avis sans choisir. Il confirme qu'elle a lieu le plus souvent « فِي رَمَضَانَ أَوْ فِي الْعَشْرِ الْأَوَاخِرِ », en ramadan ou dans ses dix dernières nuits.",
    tarjih_hattab: null,
    tanbihat: [
      "At-Tawḍīḥ range les avis en trois groupes : une nuit fixe, mais inconnue ; une nuit fixe et connue (la 21e, la 23e ou la 27e) ; une nuit qui change."
    ],
    divergences: [
      "ʿUlaysh rapporte qu'at-Tawḍīḥ la place toujours dans les dix dernières nuits, et qu'elle y tourne. Le passage cité par al-Ḥaṭṭāb est plus nuancé : « le plus souvent »."
    ],
    exemple: "Deux heures du matin. Bastien bâille, assis en tailleur. « Et si ce n'était pas ce soir ? » « Alors c'était peut-être hier, ou ce sera demain », répond Oumar en lui versant du thé. « On ne saura jamais, alors ? » « Non. C'est pour ça que tu es là les dix soirs. »",
    erreurs_frequentes: [
      "Ne prier qu'une seule nuit, en étant sûr d'avoir trouvé la bonne.",
      "Se décourager parce que l'on ne sait pas laquelle c'est."
    ],
    termes: [
      { ar: "لَيْلَةُ الْقَدْرِ", translit: "laylatou l-qadr", def: "La nuit du destin : une nuit où une bonne action vaut mieux que mille mois de bonnes actions." }
    ],
    quiz: [
      { q: "Quand cherche-t-on surtout la nuit du destin ?", choix: ["Dans les dix dernières nuits du ramadan", "La nuit de la fête", "Une nuit de pleine lune", "La première nuit du ramadan"], bonne: 0, explication: "« الْتَمِسُوهَا فِي الْعَشْرِ الْأَوَاخِرِ » (hadith cité par al-Ḥaṭṭāb)." },
      { q: "Combien vaut une bonne action faite cette nuit-là ?", choix: ["Le double", "Autant qu'un mois", "Plus que mille mois de bonnes actions", "Autant qu'une prière en groupe"], bonne: 2, explication: "« خَيْرٌ مِنْ أَلْفِ شَهْرٍ » (al-Dardīr)." },
      { q: "Mise en situation : Lazarine a prié toute une nuit, sans savoir que c'était la nuit du destin. A-t-elle sa récompense ?", choix: ["Oui", "Seulement si elle l'apprend ensuite", "Non, il fallait le savoir", "La moitié"], bonne: 0, explication: "« سَوَاءٌ عُلِمَتْ أَوْ لَمْ تُعْلَمْ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "463-464" },
    alertes: [
      "Khalīl écrit « خِلَافٌ » : les savants ne sont pas d'accord sur l'avis le plus répandu. Les deux premiers avis portent donc ce statut.",
      "Al-Ḥaṭṭāb rapporte ensuite une longue question sur un divorce lié à cette nuit. Elle relève du livre du divorce, et n'est pas reprise.",
      "« Plus de quatre-vingts ans » est un calcul : mille mois, divisés par douze.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 550–551 (Shamela 21604, pages 549–550) ; témoins : al-Kharashī et al-ʿAdawī (91/632) ; al-Mawwāq (21611/1066) ; ʿUlaysh (21614/702–703)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-04-04b",
    kitab: "saw", bab: "02", fasl: "04", ordre: 4,
    titre: "Elle change de date ; dans le hadith, « la septième » se compte à partir de la fin",
    titre_ar: "وَانْتَقَلَتْ وَالْمُرَادُ بِكَسَابِعَةٍ مَا بَقِيَ",
    objectif: "Comprendre quelles nuits désigne le hadith sur la nuit du destin.",
    matn: "وَانْتَقَلَتْ وَالْمُرَادُ بِكَسَابِعَةٍ مَا بَقِيَ",
    regle_pratique: "La nuit du destin change de date d'une année à l'autre. Pour ne pas la manquer, cherche-la pendant toute la fin du ramadan, sans te limiter à une seule nuit.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Rien : on a manqué une grande occasion, sans commettre de faute."
    },
    explication: "Le Prophète a dit : « Cherchez-la dans la neuvième, la septième et la cinquième. » La neuvième quoi ? Tout dépend du sens dans lequel tu comptes. Mālik compte à l'envers, depuis la fin du mois : la neuvième avant la fin, c'est la nuit du 21. La septième, celle du 23. La cinquième, celle du 25. Il s'appuie sur un autre récit, qui dit « quand il en reste neuf ». D'autres comptent à l'endroit, et trouvent le 29, le 27 et le 25. Et si le mois a trente jours, tout se décale d'une nuit ! Al-ʿAdawī conclut avec sagesse : par prudence, suis les deux calculs. Autant dire : garde toutes ces nuits.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq)", avis: "La neuvième est la nuit du 21, la septième celle du 23, la cinquième celle du 25.", statut: "non_precise" },
      { auteur: "Autre avis (par al-Dardīr)", avis: "On compte depuis le début de la dizaine : la nuit du 29, du 27 et du 25.", statut: "qawl" },
      { auteur: "Les Anṣār (par al-ʿAdawī)", avis: "Ils comptent un mois de trente jours : la nuit du 22, du 24 et du 26.", statut: "qawl" },
      { auteur: "Ath-Thaʿālibī (par ʿUlaysh)", avis: "De son temps, tout le monde honorait la nuit du 27, à cause d'un hadith d'Oubayy ibn Kaʿb, transmis par Mouslim.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَالْمُرَادُ بِالتَّاسِعَةِ لَيْلَةُ إحْدَى وَعِشْرِينَ وَالسَّابِعَةِ لَيْلَةُ ثَلَاثٍ وَعِشْرِينَ وَالْخَامِسَةِ لَيْلَةُ خَمْسٍ وَعِشْرِينَ », 21, 23 et 25 (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Kharashī dit que Khalīl a choisi « la septième » parce que beaucoup la pensent la plus probable. Al-ʿAdawī lui répond que cela vise la nuit du 27, donc l'autre façon de compter."
    ],
    exemple: "Sur le frigo de Célestine, dix cases, une par nuit. Elle coche la 21, la 22, la 23. « Pourquoi tu fais aussi les paires ? » demande son petit frère. Elle hausse les épaules. « Parce que je ne sais pas si le mois aura vingt-neuf ou trente jours. » Il prend le feutre, et coche la 24 à sa place.",
    erreurs_frequentes: [
      "Ne prier que la nuit du 27, et dormir toutes les autres.",
      "Compter depuis la fin sans penser que le mois peut avoir trente jours."
    ],
    termes: [
      { ar: "لَيْلَةُ الْقَدْرِ", translit: "laylatou l-qadr", def: "La nuit du destin : une nuit où une bonne action vaut mieux que mille mois de bonnes actions." }
    ],
    quiz: [
      { q: "La nuit du destin tombe-t-elle chaque année à la même date ?", choix: ["Oui, le 21", "Non, elle change", "Oui, mais seul l'imam la connaît", "Oui, le 27"], bonne: 1, explication: "« وَانْتَقَلَتْ » (Khalīl)." },
      { q: "Selon Mālik, quelle nuit est « la septième » du hadith ?", choix: ["Celle du 7", "Celle du 17", "Celle du 27", "Celle du 23"], bonne: 3, explication: "« وَالسَّابِعَةِ لَيْلَةُ ثَلَاثٍ وَعِشْرِينَ » (al-Dardīr) : il compte depuis la fin." },
      { q: "Mise en situation : Fidèle veut suivre le conseil de prudence d'al-ʿAdawī. Que fait-il ?", choix: ["Il tient compte des deux façons de compter", "Il attend un signe dans le ciel", "Il choisit une nuit au hasard", "Il ne prie que la dernière nuit"], bonne: 0, explication: "« وَالِاحْتِيَاطُ الْعَمَلُ بِكُلٍّ مِنْ الْقَوْلَيْنِ » (al-ʿAdawī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "464" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins.",
      "Al-Dasūqī cite des signes de cette nuit : un ciel clair, une nuit ni chaude ni froide, et un soleil sans rayons le lendemain matin. Ils servent après coup, non à la choisir : cette dernière remarque est un choix de rédaction.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 551 (Shamela 21604, page 550) ; témoins : al-Kharashī et al-ʿAdawī (91/632) ; al-Mawwāq (21611/1066) ; ʿUlaysh (21614/703–704)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-347 */
  /* Unité 348 — saw-02-04-04c à -06 et synthèse : reprendre sa retraite ; fin du livre du jeûne */
  {
    id: "saw-02-04-04c",
    kitab: "saw", bab: "02", fasl: "04", ordre: 4,
    titre: "Après un évanouissement ou une perte de raison, on reprend là où l'on s'était arrêté",
    titre_ar: "وَبَنَى بِزَوَالِ إغْمَاءٍ أَوْ جُنُونٍ",
    objectif: "Savoir comment reprendre une retraite coupée par un malaise.",
    matn: "وَبَنَى بِزَوَالِ إغْمَاءٍ أَوْ جُنُونٍ",
    regle_pratique: "Tu t'évanouis, ou tu perds un moment la raison, pendant une retraite que tu as promise : rien n'est perdu. Dès que tu vas mieux, tu reviens, tu refais les jours manqués et tu finis le reste.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Voir la fiche 05 : celui qui tarde à revenir doit tout recommencer."
    },
    explication: "Tu n'as pas choisi de tomber. L'école en tient compte. Les jours déjà faits restent faits. Khalīl cite l'évanouissement et la perte de raison ; al-Dardīr ajoute les règles, les suites d'un accouchement et la maladie grave. Tout ce qui t'empêche à la fois de jeûner et de rester à la mosquée suit la même règle : on s'arrête, on se soigne, on reprend. Et si tu n'avais rien promis ? Alors tu ne refais pas les jours manqués. Tu termines seulement ceux qui restaient. Un malaise n'est jamais à prendre à la légère : ceux qui sont autour appellent les secours, et la retraite attendra.",
    aqwal: [
      { auteur: "Ibn Shās (par al-Mawwāq)", avis: "L'évanouissement et la perte de raison, quand on ne les a pas provoqués : on reprend, on ne recommence pas.", statut: "non_precise" },
      { auteur: "At-Tawḍīḥ (par al-Dasūqī)", avis: "Dans une retraite volontaire, celui que la maladie ou les règles ont empêché de jeûner ne refait pas ces jours.", statut: "non_precise" },
      { auteur: "Ibn ʿĀshir (par al-Dasūqī)", avis: "Mais s'il restait des jours prévus, il les termine.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « الْإِتْيَانُ بِبَدَلِ مَا حَصَلَ فِيهِ الْمَانِعُ وَتَكْمِيلُ مَا نَذَرَهُ », remplacer les jours empêchés et finir ce que l'on a promis (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Si l'empêchement arrive avant même le début, tout dépend de la promesse. Des jours sans date, ou des jours du ramadan : on les doit encore. Des jours précis, hors du ramadan : on ne les doit plus (al-Dardīr).",
      "Sur des jours précis, hors du ramadan, interrompus par la maladie, il y a trois avis (al-Dasūqī). Al-Dardīr demande de les remplacer si la retraite avait commencé."
    ],
    exemple: "Cinquième jour sur sept. Thibault se lève trop vite, et le sol vient à sa rencontre. Quand il ouvre les yeux, il est à l'hôpital, une perfusion au bras. Il y reste deux nuits. « Tout est à refaire, alors ? » demande-t-il à l'imam. « Rien n'est à refaire. Reviens quand tu tiens debout. Tu reprendras où tu étais. »",
    erreurs_frequentes: [
      "Recommencer du premier jour après un malaise.",
      "Refuser d'aller à l'hôpital, pour ne pas interrompre sa retraite."
    ],
    termes: [
      { ar: "إِغْمَاء", translit: "ighmâ'", def: "Évanouissement, perte de connaissance." },
      { ar: "جُنُون", translit: "jounoûn", def: "Démence : perte de la raison ; celui qui en est atteint n'est pas tenu aux obligations tant qu'elle dure." }
    ],
    quiz: [
      { q: "Tu t'évanouis pendant une retraite promise. Que deviennent les jours déjà faits ?", choix: ["Ils sont remplacés par un don", "Ils restent comptés", "Ils comptent pour moitié", "Ils sont perdus"], bonne: 1, explication: "« فَيُوجِبَانِ الْبِنَاءَ دُونَ اسْتِئْنَافٍ » (Ibn Shās, par al-Mawwāq)." },
      { q: "Et si la retraite était volontaire, sans promesse ?", choix: ["On refait tout", "On expie", "On double les jours", "On ne refait pas les jours manqués"], bonne: 3, explication: "« فَإِنْ كَانَ الِاعْتِكَافُ تَطَوُّعًا فَأَفْطَرَ فِيهِ لِمَرَضٍ أَوْ حَيْضٍ فَلَا قَضَاءَ عَلَيْهِ » (at-Tawḍīḥ, par al-Dasūqī)." },
      { q: "Mise en situation : Perrine avait promis sept jours. Elle s'évanouit le sixième, et passe une nuit et un jour à l'hôpital. Que fait-elle en sortant ?", choix: ["Elle revient et complète ses sept jours", "Elle recommence sept jours", "Elle ne doit plus rien", "Elle attend l'année suivante"], bonne: 0, explication: "« وَبَنَى بِزَوَالِ إغْمَاءٍ أَوْ جُنُونٍ » (Khalīl) : elle reprend là où elle s'était arrêtée." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "464" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins.",
      "Le conseil d'appeler les secours est un choix de rédaction.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 551 (Shamela 21604, page 550) ; témoins : al-Kharashī et al-ʿAdawī (91/632) ; al-Mawwāq (21611/1066) ; ʿUlaysh (21614/705)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-04-04d",
    kitab: "saw", bab: "02", fasl: "04", ordre: 4,
    titre: "De même si la maladie, les règles ou un jour de fête ont empêché de jeûner",
    titre_ar: "كَأَنْ مُنِعَ مِنْ الصَّوْمِ لِمَرَضٍ أَوْ حَيْضٍ أَوْ عِيدٍ",
    objectif: "Savoir quoi faire quand on peut rester à la mosquée, mais pas jeûner.",
    matn: "كَأَنْ مُنِعَ مِنْ الصَّوْمِ لِمَرَضٍ أَوْ حَيْضٍ أَوْ عِيدٍ",
    regle_pratique: "Une petite maladie, des règles qui finissent en pleine journée, un jour de fête : tu ne peux pas jeûner ce jour-là. Ta retraite n'est pas perdue. Tu la continues ensuite, et tu remplaces ce jour si tu l'avais promis.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Voir la fiche 05 : celui qui tarde à reprendre doit tout recommencer."
    },
    explication: "Pas de retraite sans jeûne, tu le sais depuis le début. Alors, quand un jour sans jeûne se glisse au milieu ? On ne casse pas tout pour autant. Ce jour ne compte pas, mais les autres tiennent. Prends une femme dont les règles s'arrêtent à midi. Elle se lave, puis revient tout de suite à la mosquée. Elle ne jeûne pas ce jour-là, et n'est même pas obligée de s'arrêter de manger. Le vrai compte repart le lendemain. Si elle se retrouve pure avant l'aube, c'est encore mieux : elle a l'intention de jeûner, et cette journée compte.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "Celui que la maladie empêche de jeûner reprend là où il en était quand il guérit.", statut: "non_precise" },
      { auteur: "Mālik (par al-Mawwāq)", avis: "La femme pure au début de la journée retourne à la mosquée à l'instant, et continue.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Ḥaṭṭāb)", avis: "Revenue en cours de journée, elle peut manger, et ce jour ne compte pas. Pure avant l'aube, elle a l'intention de jeûner, et il compte.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : la femme pure en journée, « يَجِبُ عَلَيْهَا الرُّجُوعُ لِلْمَسْجِدِ », doit retourner à la mosquée (al-Dardīr) ; après la maladie légère ou la fête, « يَجِبُ عَلَيْهِ الْبِنَاءُ », on doit reprendre (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb cite l'explication d'Ibn Rushd sous le segment de la fiche 05 : elle précise ce que fait la femme pure en cours de journée."
    ],
    divergences: [
      "Khalīl compte les règles parmi ce qui empêche seulement de jeûner. Or elles empêchent aussi d'être à la mosquée ! Al-Dardīr et al-Kharashī répondent : il parle des règles qui viennent de finir, en pleine journée."
    ],
    exemple: "Midi vingt. Noémie sort de la douche, les cheveux enveloppés dans une serviette. Ses règles sont finies. Son sandwich l'attend sur la table. Elle le mange, sans se presser, puis reprend son sac et le chemin de la mosquée. « Déjà ? » s'étonne sa mère. « Déjà. Le vrai retour, c'est demain à l'aube. Mais je dors là-bas. »",
    erreurs_frequentes: [
      "Attendre le lendemain pour revenir, puisque la journée ne compte pas.",
      "Se croire obligée de ne plus manger jusqu'au soir."
    ],
    termes: [
      { ar: "حَيْض", translit: "ḥayd", def: "Règles, menstrues." },
      { ar: "مُعْتَكِف", translit: "mouʿtakif", def: "Celui qui fait la retraite pieuse (iʿtikâf) à la mosquée." }
    ],
    quiz: [
      { q: "Tes règles s'arrêtent à midi, pendant ta retraite. Que fais-tu ?", choix: ["Tu attends la semaine suivante", "Tu te laves et tu retournes à la mosquée", "Tu recommences ta retraite", "Tu attends le lendemain chez toi"], bonne: 1, explication: "« إنَّهَا تَرْجِعُ إلَى الْمَسْجِدِ سَاعَةَ طَهُرَتْ » (Mālik, par al-Mawwāq)." },
      { q: "Cette journée compte-t-elle dans ta retraite ?", choix: ["Non", "Oui, pour moitié", "Oui, entière", "Oui, si tu ne manges plus"], bonne: 0, explication: "« وَلَا تَعْتَدُّ بِهِ فِي اعْتِكَافِهَا » (Ibn Rushd, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Edwige a une angine légère. Elle peut rester à la mosquée, mais doit prendre un médicament à midi. Sa retraite promise est-elle perdue ?", choix: ["Oui, sauf en ramadan", "Oui", "Non, et ce jour compte", "Non, elle remplacera ce jour"], bonne: 3, explication: "« كَأَنْ مُنِعَ مِنْ الصَّوْمِ لِمَرَضٍ » (Khalīl)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "464" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins.",
      "L'explication citée par al-Ḥaṭṭāb vient du commentaire « du premier passage de ce qu'a transmis Ibn al-Qāsim », sans nom d'auteur ; ailleurs, il cite ce commentaire sous le nom d'Ibn Rushd.",
      "La décision de jeûner ou non quand on est malade se prend avec son médecin.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 551–552 (Shamela 21604, pages 550–551) ; témoins : al-Kharashī et al-ʿAdawī (91/632–633) ; al-Mawwāq (21611/1066–1067) ; ʿUlaysh (21614/705)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-04-04e",
    kitab: "saw", bab: "02", fasl: "04", ordre: 4,
    titre: "Sorti pour une excuse, on respecte encore les règles de la retraite",
    titre_ar: "وَخَرَجَ وَعَلَيْهِ حُرْمَتُهُ",
    objectif: "Savoir comment se comporter quand on est sorti pour une excuse.",
    matn: "وَخَرَجَ وَعَلَيْهِ حُرْمَتُهُ",
    regle_pratique: "Si une excuse t'empêche de rester à la mosquée, tu sors ; mais tu es toujours en retraite : pas de relations intimes, ni de gestes de désir. Si elle t'empêche seulement de jeûner, reste à la mosquée, selon l'avis le plus fort.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Celui qui ne respecte pas ces règles dehors perd sa retraite."
    },
    explication: "Deux sortes d'excuses, deux conduites. Les règles, un malaise, une maladie grave : tu ne peux pas rester, donc tu sors. C'est même obligatoire. Chez toi, garde en tête que ta retraite est en pause, pas finie. Tu l'as déjà lu à propos de la femme qui a ses règles : l'interdit tient, même à la maison. Seconde sorte : un rhume, ou un jour de fête. Tu ne peux pas jeûner, mais rien ne t'empêche d'être assis là. Alors reste ! Tu pries, tu récites. Tu fais « ce qui est possible », dit Sanad. Tous les savants ne sont pas d'accord sur ce second point, et la Mudawwana parle bien de sortir.",
    aqwal: [
      { auteur: "Le Qāḍī ʿAbd al-Wahhāb (par al-Dasūqī)", avis: "Quand seul le jeûne est empêché, on ne sort pas.", statut: "rajih" },
      { auteur: "La Mudawwana (at-Tawḍīḥ, par al-Dasūqī)", avis: "On sort.", statut: "qawl" },
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Rester est plus juste.", statut: "non_precise" },
      { auteur: "Sanad (par al-Mawwāq)", avis: "Si la maladie n'oblige pas à sortir, on doit rester, pour adorer Dieu comme on le peut.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : on sort obligatoirement quand on ne peut pas être à la mosquée ; « وَالرَّاجِحُ عَدَمُ جَوَازِ الْخُرُوجِ فِي الْمَانِعِ مِنْ الصَّوْمِ », le plus fort est qu'on ne peut pas sortir quand seul le jeûne est empêché (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Kharashī permet de sortir dans le second cas. Al-ʿAdawī le corrige : l'avis retenu est de rester. Al-Dasūqī note qu'al-Kharashī suit at-Tawḍīḥ, pour qui sortir est l'avis de la Mudawwana."
    ],
    exemple: "Le nez rouge, un mouchoir à la main, Gonzague hésite devant la porte. Rentrer ? Il n'a qu'un gros rhume. Le médecin lui a dit de boire et de manger, pas de rester au lit. Il fait demi-tour, s'enroule dans sa couverture, et avale son bouillon dans un coin de la cour. Demain, il jeûnera peut-être.",
    erreurs_frequentes: [
      "Se croire en vacances de retraite dès que l'on rentre chez soi.",
      "Rester à la mosquée avec une maladie grave ou contagieuse."
    ],
    termes: [
      { ar: "مُعْتَكِف", translit: "mouʿtakif", def: "Celui qui fait la retraite pieuse (iʿtikâf) à la mosquée." }
    ],
    quiz: [
      { q: "Tu es rentré chez toi, gravement malade, au milieu de ta retraite. Es-tu encore tenu à ses règles ?", choix: ["Oui, comme l'absence de relations intimes", "Seulement si tu jeûnes", "Seulement la nuit", "Non, plus aucune"], bonne: 0, explication: "« وَخَرَجَ وَعَلَيْهِ حُرْمَتُهُ » (Khalīl)." },
      { q: "Un simple rhume t'empêche de jeûner. Que fais-tu, selon l'avis le plus fort ?", choix: ["Tu recommences plus tard", "Tu jeûnes quand même", "Tu restes à la mosquée", "Tu rentres jusqu'à la guérison"], bonne: 2, explication: "« عَدَمُ جَوَازِ الْخُرُوجِ فِي الْمَانِعِ مِنْ الصَّوْمِ » (al-Dardīr)." },
      { q: "Mise en situation : Hermine a de la fièvre et ne tient plus debout. Peut-elle rester dans la salle pour ne pas interrompre sa retraite ?", choix: ["Oui, si elle ne mange pas", "Oui, jusqu'au vendredi", "Oui, c'est obligatoire", "Non, elle sort se soigner"], bonne: 3, explication: "« وَالْمَرَضِ الشَّدِيدِ الَّذِي لَا يُطِيقُ الْإِقَامَةَ مَعَهُ فِي الْمَسْجِدِ » (al-Dasūqī) : dans ce cas, on sort." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "464" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins ; al-Lakhmī est cité par al-Ḥaṭṭāb plus haut (569/1005).",
      "Ibn al-Ḥājib est cité de deux façons : al-Dasūqī lui prête comme avis répandu celui de rester ; le texte que reproduit ʿUlaysh (21614/706) dit que l'avis répandu est de sortir. L'original n'a pas été lu (n° 1958, non résolue).",
      "Texte d'al-Mawwāq (21611/1066) : « إنْ كَانَ رَمَضَانُ لَا يَحُوجُهُ » ; lire « مَرَضُهُ », « si sa maladie ne l'oblige pas à sortir » : la suite ne parle que de maladie (n° 1959).",
      "La remarque sur les maladies contagieuses est un choix de rédaction.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 552 (Shamela 21604, page 551) ; témoins : al-Kharashī et al-ʿAdawī (91/633) ; al-Mawwāq (21611/1066) ; ʿUlaysh (21614/705–706)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-04-05",
    kitab: "saw", bab: "02", fasl: "04", ordre: 5,
    titre: "Si l'on tarde à revenir, tout est à refaire",
    titre_ar: "وَإِنْ أَخَّرَهُ بَطَلَ",
    objectif: "Savoir à quel moment revenir après une excuse.",
    matn: "وَإِنْ أَخَّرَهُ بَطَلَ",
    regle_pratique: "Dès que ton excuse est finie, retourne à la mosquée. Si tu tardes, ta retraite est perdue et tu la recommences, même si c'était par oubli.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "On recommence sa retraite depuis le début."
    },
    explication: "L'excuse te protège tant qu'elle dure, pas une journée de plus. Guéri à dix heures, tu ne passes pas l'après-midi au marché. Le lien entre les jours est un fil, et c'est toi qui le tiens. La règle est sévère : même celui qui oublie, même celui que l'on retient de force, doit recommencer. Mais elle n'est pas absurde. Le temps de se laver, de plier ses affaires, de faire le trajet ? Personne ne te le reproche. Seul compte le retard que tout le monde appellerait de la négligence. Et si tu es guéri en pleine nuit, sur une route dangereuse, attends le jour.",
    aqwal: [
      { auteur: "Ibn Ḥabīb (par al-Mawwāq)", avis: "Le malade guéri, ou la femme pure, qui tarde à revenir, de nuit ou de jour, recommence.", statut: "non_precise" },
      { auteur: "ʿAbd al-Ḥaqq (par al-Dasūqī)", avis: "Celui qui attend parce que l'heure est dangereuse ne perd rien.", statut: "non_precise" },
      { auteur: "Al-Bulaydī (par al-Dasūqī)", avis: "On passe sur un petit retard, celui que l'usage ne compte pas comme de la négligence.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَلَوْ لِعُذْرٍ مِنْ نِسْيَانٍ أَوْ إكْرَاهٍ », même si le retard vient d'un oubli ou d'une contrainte (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "À la femme redevenue pure en cours de journée, le texte cité par al-Ḥaṭṭāb demande de revenir sans attendre, même si ce jour ne compte pas (voir la fiche 04d)."
    ],
    divergences: [
      "Khalīl dit « s'il tarde », sans plus. Al-Dasūqī précise avec ʿAbd al-Ḥaqq et al-Bulaydī : un long retard, et sans danger."
    ],
    exemple: "Le médecin a signé la sortie à neuf heures. Ludivine passe chez elle, prend une douche et une chemise propre. Son frère propose un cinéma, « pour fêter ça ». Elle regarde l'affiche, tentée. « Dimanche, d'accord. Là, j'ai cinq jours en jeu. » À dix heures et demie, elle est à sa place, au fond à gauche.",
    erreurs_frequentes: [
      "S'accorder un jour de repos avant de revenir.",
      "Prendre la route de nuit malgré le danger, par peur de tout perdre."
    ],
    termes: [
      { ar: "مُعْتَكِف", translit: "mouʿtakif", def: "Celui qui fait la retraite pieuse (iʿtikâf) à la mosquée." }
    ],
    quiz: [
      { q: "Tu es guéri ce matin. Quand retournes-tu à la mosquée ?", choix: ["Tout de suite", "Quand tu en as envie", "Dans une semaine", "Au prochain vendredi"], bonne: 0, explication: "« رَجَعَ فَوْرًا » (al-Dardīr)." },
      { q: "Tu as oublié de revenir pendant deux jours. Que devient ta retraite ?", choix: ["Tu ajoutes deux jours", "Tu la recommences", "Rien ne change", "Tu expies"], bonne: 1, explication: "« وَلَوْ لِعُذْرٍ مِنْ نِسْيَانٍ أَوْ إكْرَاهٍ » (al-Dardīr)." },
      { q: "Mise en situation : Tristan va mieux à minuit, mais la route de la mosquée est dangereuse la nuit. Il part au lever du jour. A-t-il tout perdu ?", choix: ["Oui, s'il a dormi", "Oui", "Non", "Oui, sauf en ramadan"], bonne: 2, explication: "« لِخَوْفِهِ فِي ذَهَابِهِ لَيْلًا » (al-Dasūqī) : la peur du danger l'excuse." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "464" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 552 (Shamela 21604, page 551) ; témoins : al-Kharashī (91/633) ; al-Mawwāq (21611/1067) ; ʿUlaysh (21614/706)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-04-05b",
    kitab: "saw", bab: "02", fasl: "04", ordre: 5,
    titre: "Sauf la nuit et le jour de la fête",
    titre_ar: "إلَّا لَيْلَةَ الْعِيدِ وَيَوْمَهُ",
    objectif: "Savoir si l'on doit revenir le jour de la fête.",
    matn: "إلَّا لَيْلَةَ الْعِيدِ وَيَوْمَهُ",
    regle_pratique: "Ton excuse se termine la nuit ou le jour de la fête ? Rien ne presse : tu peux attendre que la fête soit passée pour revenir. Ta retraite n'est pas perdue.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien : ce retard ne compte pas."
    },
    explication: "Hier, on te disait de courir. Aujourd'hui, on te dit d'attendre si tu veux. Pourquoi ? À cause d'une petite différence. Si tu guéris un mardi ordinaire, tu ne jeûnes pas ce jour-là, mais les autres le peuvent : c'est un vrai jour de retraite. Le jour de la fête, personne ne jeûne, nulle part. Ce n'est un jour de retraite pour personne. Ton absence n'enlève donc rien. Pour la grande fête, ajoute les deux jours qui suivent. Et toi qui n'as pas eu d'excuse, qui es à la mosquée quand la fête arrive ? C'est l'autre cas : tu restes, selon l'avis le plus fort.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "On ne passe pas le jour de la fête en retraite, car il n'y a pas de retraite sans jeûne. Le lendemain, on revient et on continue.", statut: "non_precise" },
      { auteur: "Mālik, transmis par Ibn Nāfiʿ (par al-Mawwāq)", avis: "Il va à la prière de la fête avec les gens, puis revient à la mosquée, et non chez lui. Ce jour ne compte pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا يَبْطُلُ لِعَدَمِ صِحَّةِ صَوْمِهِ لِكُلِّ أَحَدٍ », elle n'est pas perdue, car personne ne peut jeûner ce jour-là (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Deux passages semblent se contredire : ici, l'on peut attendre ; à la fiche 04e, on ne doit pas sortir. Al-ʿAdawī les accorde : ici, il s'agit de quelqu'un qui était déjà sorti pour une excuse."
    ],
    exemple: "L'appel du croissant tombe à vingt heures : la fête, c'est demain. Isaline vient juste de finir ses règles. Il lui reste trois jours de retraite promise. Elle prépare quand même le petit déjeuner de fête, embrasse ses tantes, goûte à tous les gâteaux. Le lendemain soir, avant le coucher du soleil, elle est de retour à la mosquée.",
    erreurs_frequentes: [
      "Compter le jour de la fête dans sa retraite.",
      "Prolonger la fête une semaine, puis reprendre comme si de rien n'était."
    ],
    termes: [
      { ar: "مُعْتَكِف", translit: "mouʿtakif", def: "Celui qui fait la retraite pieuse (iʿtikâf) à la mosquée." }
    ],
    quiz: [
      { q: "Ton excuse finit la nuit de la fête. Dois-tu revenir aussitôt ?", choix: ["Oui, avant minuit", "Non, tu peux attendre la fin de la fête", "Oui, sinon tout est perdu", "Non, ta retraite est finie"], bonne: 1, explication: "« إلَّا لَيْلَةَ الْعِيدِ وَيَوْمَهُ » (Khalīl)." },
      { q: "Pourquoi ce jour est-il à part ?", choix: ["Il est trop court", "La mosquée est fermée", "Personne ne peut le jeûner", "C'est toujours un vendredi"], bonne: 2, explication: "« بِخِلَافِ يَوْمِ الْعِيدِ فَإِنَّ صَوْمَهُ لَا يَصِحُّ لِأَحَدٍ » (al-Kharashī)." },
      { q: "Mise en situation : Côme guérit le soir de la grande fête. Jusqu'à quand peut-il attendre pour reprendre sa retraite ?", choix: ["Un mois", "Jusqu'à la fin des deux jours qui suivent la fête", "Jusqu'au vendredi", "Il ne peut pas attendre"], bonne: 1, explication: "« وَتَالِيَاهُ فِي عِيدِ الْأَضْحَى » (al-Kharashī) : et les deux jours suivants, pour la grande fête." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "464" },
    alertes: [
      "Ce segment n'a pas de « ص » à lui dans Mawāhib. L'explication suit al-Dardīr et les témoins.",
      "L'édition d'al-Dardīr écrit « وَيَؤُمُّهُ », « et il le dirige » ; lire « وَيَوْمَهُ », « et son jour » (n° 1927).",
      "Texte d'al-ʿAdawī (91/633) : « وَمَكَّنَهُ لَيْلَةَ الْعِيدِ » ; lire « وَمُكْثُهُ », « et rester la nuit de la fête » : il cite la phrase de Khalīl de la fiche 02 (n° 1960).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 552 (Shamela 21604, page 551) ; témoins : al-Kharashī et al-ʿAdawī (91/633) ; al-Mawwāq (21611/1067) ; ʿUlaysh (21614/706)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-04-06",
    kitab: "saw", bab: "02", fasl: "04", ordre: 6,
    titre: "Poser comme condition de ne rien rattraper ne sert à rien",
    titre_ar: "وَإِنْ اشْتَرَطَ سُقُوطَ الْقَضَاءِ لَمْ يُفِدْهُ",
    objectif: "Savoir si l'on peut fixer ses propres conditions à sa retraite.",
    matn: "وَإِنْ اشْتَرَطَ سُقُوطَ الْقَضَاءِ لَمْ يُفِدْهُ",
    regle_pratique: "On ne négocie pas les règles de la retraite. Te dire « si je tombe malade, je ne rattraperai rien » ne sert à rien : ta retraite est valable, mais la condition ne compte pas.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La condition est nulle, et l'on rattrape ce qu'il faut rattraper."
    },
    explication: "Dernière phrase de Khalīl sur la retraite, et dernière du livre du jeûne. Elle vise ceux qui veulent un arrangement. « Je fais une retraite, mais sans jeûner. » « Une retraite, mais seulement le jour. » « Et s'il m'arrive quelque chose, je serai quitte. » La Risāla répond en quatre mots : pas de condition dans la retraite. Tu es libre de la commencer ou non. Tu es libre de choisir sa durée. Une fois dedans, ses règles viennent avec elle. La bonne nouvelle, c'est que ta phrase malheureuse ne gâche rien. On l'efface, et ta retraite continue, comme une vraie.",
    aqwal: [
      { auteur: "Avis répandu (par al-Ḥaṭṭāb)", avis: "La retraite est valable, et la condition ne compte pas.", statut: "mashhur" },
      { auteur: "Ibn al-Qaṣṣār (par al-Ḥaṭṭāb)", avis: "Celui qui met une condition contraire à la retraite n'est tenu à rien : ni condition, ni retraite.", statut: "qawl" },
      { auteur: "Autre avis (al-Jazūlī et Yūsuf ibn ʿUmar, par al-Ḥaṭṭāb)", avis: "Condition posée avant d'entrer : tout est nul. Après être entré : seule la condition est nulle.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « لَمْ يُفِدْهُ شَرْطُهُ وَوَجَبَ الْعَمَلُ عَلَى مُقْتَضَى شَرْطِ الشَّارِعِ », sa condition ne lui sert à rien, et il suit les conditions de la Loi (al-Dardīr). Al-Dasūqī : « عَلَى الْمُعْتَمَدِ ».",
    tarjih_hattab: null,
    tanbihat: [
      "Pour des savants de Bagdad, celui qui a promis une retraite avec une telle condition n'y est tenu que s'il l'a commencée. Alors, il la mène jusqu'au bout, sans la condition."
    ],
    divergences: [
      "Al-Dasūqī étend la règle à toute condition contraire à la retraite, comme ne pas jeûner."
    ],
    exemple: "« Je signe, mais j'ajoute une petite ligne en bas », plaisante Sigismond en posant son sac. « Si j'ai un rhume, je suis quitte. » Le vieux gardien ne lève pas les yeux de son balai. « Il n'y a pas de petite ligne, ici. » Sigismond rit, retire ses chaussures, et entre. Avec toutes les règles.",
    erreurs_frequentes: [
      "Se fabriquer une retraite à la carte.",
      "Croire qu'une mauvaise condition a détruit sa retraite, et tout arrêter."
    ],
    termes: [
      { ar: "اِعْتِكَاف", translit: "iʿtikâf", def: "Retraite à la mosquée : y rester au moins un jour et une nuit, en jeûnant, pour adorer Dieu." }
    ],
    quiz: [
      { q: "Tu entres en retraite en te disant : « Je ne rattraperai rien, quoi qu'il arrive. » Que vaut cette condition ?", choix: ["Elle vaut un jour", "Elle te protège", "Rien", "Elle vaut si un témoin l'a entendue"], bonne: 2, explication: "« لَمْ يُفِدْهُ » (Khalīl) : cela ne lui sert à rien." },
      { q: "Et ta retraite, selon l'avis répandu ?", choix: ["Elle est réduite de moitié", "Elle est nulle", "Elle devient une simple visite", "Elle est valable"], bonne: 3, explication: "« وَيَصِحُّ الِاعْتِكَافُ عَلَى الْمَشْهُورِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Pélagie voudrait une retraite de trois jours « sans jeûner, parce que c'est plus simple ». Que lui réponds-tu ?", choix: ["La condition ne compte pas : elle doit jeûner", "C'est possible pour une femme", "C'est possible si elle l'annonce", "C'est possible hors du ramadan"], bonne: 0, explication: "« أَوْ أَعْتَكِفُ وَلَا أَصُومُ » (al-Dasūqī) : c'est l'une des conditions qu'il déclare sans effet." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "464" },
    alertes: [
      "Fin du segment : « لَمْ يُعِدْهُ », « il ne le refait pas » (« ص » de Mawāhib, ʿUlaysh) ; « لَمْ يُفِدْهُ », « cela ne lui sert à rien » (al-Dardīr, al-Kharashī, al-Mawwāq). Le sens change ; la fiche suit la seconde lecture, que l'explication d'al-Ḥaṭṭāb confirme (n° 1928).",
      "Texte d'al-Dasūqī (21604/551) : « بَلْ يُفِدْهُ شَرْطُهُ », « au contraire, elle lui sert » ; lire « لَمْ يُفِدْهُ », comme la suite de sa propre phrase (n° 1961).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 552 (Shamela 21604, page 551) ; témoins : al-Kharashī et al-ʿAdawī (91/633) ; al-Mawwāq (21611/1067) ; ʿUlaysh (21614/707)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-02-04-syn",
    type: "synthese",
    kitab: "saw", bab: "02", fasl: "04",
    titre: "Réussir sa retraite, chercher la nuit du destin, reprendre après une excuse",
    quiz: [
      { q: "Que glisses-tu dans ton sac pour le cas où ton vêtement serait taché ?", choix: ["Une tenue spéciale", "Rien, on n'emporte rien", "Un tapis neuf", "Un vêtement de rechange"], bonne: 3, explication: "Voir la fiche 01." },
      { q: "Ta retraite finit avec le ramadan. Que te recommande-t-on ?", choix: ["De passer la nuit de la fête à la mosquée", "De jeûner le lendemain", "De sortir avant le coucher du soleil", "De rester une semaine de plus"], bonne: 0, explication: "Voir la fiche 02." },
      { q: "Mise en situation : Ambroise veut une retraite d'un jour, le samedi. Quand entre-t-il ?", choix: ["Vendredi, à minuit", "Samedi matin", "Vendredi, avant le coucher du soleil", "Samedi, à midi"], bonne: 2, explication: "Voir la fiche 02b." },
      { q: "Quelle durée est recommandée, selon l'avis le plus fort ?", choix: ["De dix jours à un mois", "De trois à sept jours", "Un jour, jamais plus", "Quarante jours"], bonne: 0, explication: "Voir la fiche 02c." },
      { q: "Où t'installes-tu de préférence ?", choix: ["Devant la porte", "Au fond, ou là où c'est calme", "À côté de l'imam", "Au milieu du passage"], bonne: 1, explication: "Voir la fiche 03." },
      { q: "Quand cherches-tu la nuit du destin ?", choix: ["Seulement la nuit du 27", "La première nuit du ramadan", "Pendant toutes les dernières nuits du ramadan", "La nuit de la fête"], bonne: 2, explication: "Voir les fiches 04 et 04b." },
      { q: "Mise en situation : au quatrième jour d'une retraite promise, Ondine s'évanouit et part à l'hôpital. Que devient sa retraite ?", choix: ["Elle est quitte", "Elle la recommence", "Elle la donne à quelqu'un d'autre", "Elle la reprend où elle s'était arrêtée"], bonne: 3, explication: "Voir la fiche 04c." },
      { q: "Un rhume t'empêche de jeûner, mais pas d'être assis à la mosquée. Que fais-tu, selon l'avis le plus fort ?", choix: ["Tu rentres chez toi", "Tu arrêtes tout", "Tu restes", "Tu jeûnes malgré tout"], bonne: 2, explication: "Voir la fiche 04e." },
      { q: "Tu es guéri depuis trois jours, et tu n'es pas revenu, sans raison. Que dois-tu faire ?", choix: ["Ajouter trois jours", "Tout recommencer", "Expier", "Rien"], bonne: 1, explication: "Voir la fiche 05." },
      { q: "Tu poses une condition : « Une retraite, mais sans jeûner. » Que se passe-t-il ?", choix: ["La condition est acceptée", "La retraite est interdite pour un an", "Il faut deux témoins", "La condition ne compte pas"], bonne: 3, explication: "Voir la fiche 06." }
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-348 */
]);
