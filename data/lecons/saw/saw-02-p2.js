/* Données — Kitāb al-Ṣiyām, bāb 02 (saw-02) : « بَابٌ الِاعْتِكَافُ نَافِلَةٌ » (la retraite à la mosquée) — partie 2 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Ce fichier : saw-02-03 (ce qui est déconseillé, et ce qui est permis pendant la retraite).
   v1.0 : unité 345 — saw-02-03-01 à -05b (Mawāhib, t. 2, p. 461–462 ; al-Dardīr / al-Dasūqī, t. 1, p. 547–548)
          (2026-12-27) ; n° 1945 à 1948 ; témoins : al-Kharashī et al-ʿAdawī (91/628–629), al-Mawwāq (21611/1061–1063),
          ʿUlaysh (21614/695–697).
   v1.1 : unité 346 — saw-02-03-06 à -11, et la synthèse saw-02-03-syn (Mawāhib, t. 2, p. 462–463 ; al-Dardīr /
          al-Dasūqī, t. 1, p. 548–550) (2026-12-27) ; n° 1949 à 1953. Fin de la partie saw-02-03. */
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
  }
  /* FIN-UNITE-346 */
]);
