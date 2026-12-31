/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 15 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p14.js — haj-01-17 (la compensation), à partir de la fiche 15.
   v1.0 : unité 411 — haj-01-17-15 à -22 (Mawāhib, t. 3, p. 165–166 ; al-Dardīr / al-Dasūqī, t. 2, p. 66–67)
          (2026-12-31) ; n° 2534 à 2538 ; témoins : al-Kharashī et al-ʿAdawī (91/710–712), al-Mawwāq (21611/1264–1267),
          ʿUlaysh (21614/848–851), at-Tawḍīḥ (14442/1179–1181). */
App.data.ajouterFiches([
  /* Unité 411 — haj-01-17-15 à -22 : une seule compensation, le vêtement, la prière, l'excuse, le mouton, les six pauvres */
  {
    id: "haj-01-17-15",
    kitab: "haj", bab: "01", fasl: "17", ordre: 15,
    titre: "Une seule, si tout a été fait d'un coup",
    titre_ar: "أَوْ تَعَدَّدَ مُوجِبُهَا بِفَوْرٍ",
    objectif: "Savoir quand plusieurs gestes faits ensemble comptent pour un.",
    matn: "أَوْ تَعَدَّدَ مُوجِبُهَا بِفَوْرٍ",
    regle_pratique: "Tu as mis une chemise, un bonnet et du parfum au même moment, en état de pèlerinage ? Une seule compensation suffit pour tout. Mais si tu espaces ces gestes, tu en dois une pour chacun.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une seule compensation pour des gestes faits d'un coup. Une par geste s'ils sont espacés."
    },
    explication: "Il y a des gens qui craquent d'un seul coup. Le bonnet, la chemise, le pantalon, un peu de parfum, tant qu'on y est ! Et d'autres qui craquent en plusieurs épisodes : le bonnet lundi, la chemise mardi. Les premiers paient une fois, les seconds paient à chaque fois. Cela te paraît étrange ? Pense à quelqu'un qui tombe dans l'escalier. Il a heurté dix marches, mais il n'est tombé qu'une fois. Attention seulement à ne pas en faire un calcul. On te demande des gestes faits vraiment ensemble, pas dans la même journée. Et si tu avais déjà donné ta compensation avant de continuer, le compteur est reparti. Une dette payée ne couvre pas la suivante.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "S'il s'habille, se parfume, se rase et se coupe les ongles d'un seul coup : une compensation. S'il le fait l'un après l'autre : une pour chaque chose.", statut: "non_precise" },
      { auteur: "Ibn al-Ḥājib (par at-Tawḍīḥ)", avis: "Une seule suffit : c'est l'avis le plus répandu. Mais les ongles d'une main aujourd'hui et ceux de l'autre demain : deux.", statut: "mashhur" }
    ],
    muatamad: "Confirmé : « أَوْ تَعَدَّدَ مُوجِبُهَا… بِفَوْرٍ فَفِدْيَةٌ وَاحِدَةٌ لِأَنَّهُ كَالْفِعْلِ الْوَاحِدِ… فَإِنْ تَرَاخَى مَا بَيْنَ الْفِعْلَيْنِ تَعَدَّدَتْ », une seule pour des gestes faits d'un coup, qui n'en font qu'un ; plusieurs s'ils sont espacés (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui ne peut pas garder ses deux tissus, et met d'un coup bonnet, turban, chemise et pantalon, ne doit qu'une compensation (al-Dardīr)."
    ],
    divergences: [
      "« D'un seul coup » veut dire au même moment (al-Moudawwana, Ibn ʿArafa, al-Dasūqī) ; pour d'autres, dans la même journée (d'après Ibn al-Ḥājib)."
    ],
    exemple: "Il fait un froid à fendre les pierres. Martial claque des dents depuis une demi-heure, ses deux tissus serrés contre lui. Il sort le bonnet de son sac. « Juste ça. » Sonia l'arrête. « Tu auras encore froid dans dix minutes. Tu mettras le pull. Et ensuite les chaussettes. » « Sûrement. » « Alors réfléchis maintenant : de quoi as-tu besoin ? » Il la regarde, il regarde le sac. Il étale tout sur le lit, comme pour un départ au ski. Bonnet, pull, pantalon, chaussettes. Il les enfile d'une traite, en sautillant. Il ressemble à un gros oreiller. « Une seule compensation », annonce Sonia. L'oreiller ne répond pas. Il a déjà les yeux fermés, il a enfin chaud.",
    erreurs_frequentes: [
      "S'habiller morceau par morceau, et payer chaque morceau.",
      "Croire que payer d'avance permet la suite."
    ],
    termes: [
      { ar: "فَوْر", translit: "fawr", def: "Immédiateté : faire une chose aussitôt, sans délai." },
      { ar: "فِدْيَةُ الْأَذَى", translit: "fidyatou l-adhâ", def: "Compensation due par le pèlerin qui a fait un geste interdit, par exemple se raser à cause d'une gêne." }
    ],
    quiz: [
      { q: "Chemise, bonnet et parfum mis d'un seul coup. Combien de compensations ?", choix: ["Trois", "Deux", "Aucune", "Une"], bonne: 3, explication: "« أَوْ تَعَدَّدَ مُوجِبُهَا بِفَوْرٍ » (Khalīl)." },
      { q: "Le bonnet le lundi, la chemise le mercredi, sans l'avoir prévu. Combien ?", choix: ["Deux", "Une", "Aucune", "Quatre"], bonne: 0, explication: "« فَإِنْ تَرَاخَى مَا بَيْنَ الْفِعْلَيْنِ تَعَدَّدَتْ الْفِدْيَةُ » (al-Dardīr)." },
      { q: "Mise en situation : Martial a très froid et sait qu'il lui faudra tout. Que lui conseilles-tu ?", choix: ["De tout mettre en plusieurs jours", "De rester gelé", "De mettre d'un coup tout ce qu'il lui faut", "De payer avant de s'habiller"], bonne: 2, explication: "Les gestes faits ensemble comptent pour un : « لِأَنَّهُ كَالْفِعْلِ الْوَاحِدِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "165" },
    alertes: [
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr et al-Dasūqī. La page indiquée est celle où ces mots prendraient place.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 66 (Shamela 21604, page 616) ; témoins : al-Kharashī et al-ʿAdawī (91/710) ; al-Mawwāq (21611/1264) ; ʿUlaysh (21614/848) ; at-Tawḍīḥ (14442/1179)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-17-16",
    kitab: "haj", bab: "01", fasl: "17", ordre: 16,
    titre: "Une seule, si l'on comptait recommencer",
    titre_ar: "أَوْ نَوَى التَّكْرَارَ",
    objectif: "Savoir quand un geste répété ne compte qu'une fois.",
    matn: "أَوْ نَوَى التَّكْرَارَ",
    regle_pratique: "Tu dois te soigner plusieurs fois avec un remède parfumé, ou te rhabiller chaque fois que tu as froid ? Prévois-le dès la première fois : une seule compensation suffira pour toutes. Ne la donne qu'à la fin, car si tu paies puis recommences, tu en dois une autre.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Sans l'avoir prévu, une compensation pour chaque fois, si elles sont espacées."
    },
    explication: "Voilà une règle qui récompense ceux qui se connaissent. Tu sais que ta crème, il en faudra demain. Tu sais que le froid reviendra cette nuit. Dis-le-toi maintenant, en ouvrant le tube : je recommencerai autant qu'il faudra. C'est tout. Pas de papier à signer, pas de formule. Une pensée, et dix gestes deviennent un seul. Celui qui n'a rien prévu et qui recommence quand même, lui, additionne. Pourquoi cette différence ? Parce que l'un vit une seule décision qui dure, et l'autre en prend une nouvelle chaque matin. Al-Ḥaṭṭāb ajoute même un cas pour nos nuits : enlever sa chemise pour dormir, la remettre au réveil, ce n'est pas recommencer. C'est continuer.",
    aqwal: [
      { auteur: "al-Lakhmī (par al-Mawwāq)", avis: "S'il avait l'intention de tout faire, une seule compensation, même si les gestes sont éloignés. S'il n'en voulait qu'un, puis s'est ravisé, une pour chacun, sauf s'il les a faits d'un coup.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "L'intention se prend dès le premier vêtement : quand la gêne cessera, je l'enlèverai ; si elle revient, je le remettrai.", statut: "non_precise" },
      { auteur: "Ibn al-Ḥājib (par at-Tawḍīḥ)", avis: "Une plaie soignée plusieurs fois avec un remède parfumé : une compensation par fois, sauf s'il comptait recommencer.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « أَوْ نَوَى التَّكْرَارَ… فَفِدْيَةٌ وَاحِدَةٌ مَا لَمْ يُخْرِجْ لِلْأَوَّلِ قَبْلَ فِعْلِ الْمُوجِبِ الثَّانِي وَإِلَّا تَعَدَّدَتْ », une seule s'il comptait recommencer, tant qu'il n'a pas payé pour la première fois avant la seconde (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb : ôter un vêtement pour en mettre un autre, ou pour dormir avant de le remettre, est un seul geste qui continue ; al-Moudawwana le dit.",
    tanbihat: [
      "Cela vaut aussi pour des gestes différents, comme s'habiller et se parfumer, s'il les avait prévus (al-Dardīr)."
    ],
    divergences: [],
    exemple: "Tiphaine a une pommade au camphre et un genou en mauvais état. L'infirmier a été clair : matin et soir, cinq jours. Elle dévisse le bouchon, l'odeur envahit la chambre. « Dix fois, calcule Rayan. Dix compensations. Soixante repas ! On va nourrir tout le quartier. » Elle a déjà la noisette au bout du doigt. Elle s'arrête. Elle ferme les yeux une seconde, elle les rouvre. « Voilà. » « Voilà quoi ? » « J'ai décidé que j'en mettrais dix fois. » « Et ça change quoi ? » « Neuf compensations. » Il ouvre la bouche, il refait le calcul, il siffle d'admiration. « Tu peux décider pareil pour la vaisselle ? » demande-t-il. Elle lui tend le bouchon.",
    erreurs_frequentes: [
      "Commencer un traitement sans penser qu'il faudra continuer.",
      "Payer dès le premier soir, puis recommencer."
    ],
    termes: [
      { ar: "فِدْيَةُ الْأَذَى", translit: "fidyatou l-adhâ", def: "Compensation due par le pèlerin qui a fait un geste interdit, par exemple se raser à cause d'une gêne." },
      { ar: "عُذْر", translit: "ʿoudhr", def: "Excuse : circonstance qui justifie une dispense." }
    ],
    quiz: [
      { q: "Un pèlerin se soigne cinq fois avec un remède parfumé, et l'avait prévu dès le début. Combien de compensations ?", choix: ["Une", "Cinq", "Aucune", "Deux"], bonne: 0, explication: "« أَوْ نَوَى التَّكْرَارَ » (Khalīl)." },
      { q: "Il paie après la première fois, puis recommence. Que se passe-t-il ?", choix: ["Rien, il a payé", "On lui rend son argent", "Il en doit une autre", "Son pèlerinage est annulé"], bonne: 2, explication: "« مَا لَمْ يُخْرِجْ لِلْأَوَّلِ قَبْلَ فِعْلِ الْمُوجِبِ الثَّانِي وَإِلَّا تَعَدَّدَتْ » (al-Dardīr)." },
      { q: "Mise en situation : Rayan porte une chemise à cause du froid. Il l'enlève pour dormir et la remet au réveil. Que lui dis-tu ?", choix: ["« Deux compensations »", "« C'est la même fois qui continue : une seule »", "« Dors avec, sinon tu paies »", "« Une par nuit »"], bonne: 1, explication: "« هَذَا فِعْلٌ وَاحِدٌ مُتَّصِلٌ فِي الْعُرْفِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "165" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 66 (Shamela 21604, page 616) ; témoins : al-Kharashī et al-ʿAdawī (91/710) ; al-Mawwāq (21611/1265) ; ʿUlaysh (21614/849) ; at-Tawḍīḥ (14442/1179)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-17-17",
    kitab: "haj", bab: "01", fasl: "17", ordre: 17,
    titre: "Une seule, si l'on a mis le plus grand vêtement d'abord",
    titre_ar: "أَوْ قَدَّمَ الثَّوْبَ عَلَى السَّرَاوِيلِ",
    objectif: "Savoir si un deuxième vêtement coûte une deuxième compensation.",
    matn: "أَوْ قَدَّمَ الثَّوْبَ عَلَى السَّرَاوِيلِ",
    regle_pratique: "Homme, tu as mis une longue chemise, puis plus tard un pantalon dessous ? Une seule compensation, si le pantalon ne descend pas nettement plus bas et ne te réchauffe pas davantage. Dans l'ordre inverse, le pantalon puis la chemise, c'est deux.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Une compensation si le second vêtement n'apporte rien de plus ; deux s'il couvre ou protège davantage."
    },
    explication: "C'est l'ordre qui compte ? Essaie sur toi. Tu portes une grande chemise jusqu'aux chevilles, et tu enfiles un pantalon par-dessous. Qu'est-ce que tes jambes y gagnent ? Rien, elles étaient déjà cachées. Maintenant, commence par le pantalon. Tes jambes sont couvertes, ton dos ne l'est pas. Tu ajoutes la chemise : ton dos dit merci. Deux mercis, deux compensations ! Voilà le secret : on ne compte pas les vêtements, on compte ce qu'ils t'ont donné. Et si le pantalon dépasse de deux doigts ? Al-Ḥaṭṭāb hausse les épaules, deux doigts n'ont jamais réchauffé personne. Il a dû y penser en regardant ses propres pieds.",
    aqwal: [
      { auteur: "ʿAbd al-Malik (par al-Mawwāq, d'après Ibn Yoūnous)", avis: "S'il a besoin d'une chemise, puis ajoute un pantalon : une compensation, car la chemise couvre déjà cet endroit. S'il a eu besoin du pantalon d'abord : deux.", statut: "non_precise" },
      { auteur: "Khalīl, dans at-Tawḍīḥ (par al-Ḥaṭṭāb)", avis: "À condition que le pantalon ne dépasse pas : sinon, il en tire un profit nouveau, et cela fait deux.", statut: "non_precise" },
      { auteur: "al-Lakhmī (par at-Tawḍīḥ)", avis: "En bonne logique, le pantalon devrait coûter une deuxième compensation.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « قَدَّمَ مَا نَفْعُهُ أَعَمُّ كَأَنْ قَدَّمَ الثَّوْبَ عَلَى السَّرَاوِيلِ », une seule s'il a mis d'abord le vêtement le plus couvrant ; sauf si l'autre ajoute un vrai profit, « كَمَا إذَا طَالَ السَّرَاوِيلُ طُولًا لَهُ بَالٌ… أَوْ دَفَعَ حَرًّا أَوْ بَرْدًا », par sa longueur ou contre le chaud ou le froid (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb nuance Khalīl : si le pantalon ne dépasse que d'un peu, sans aucun profit, il lui semble que l'on n'en doit pas une deuxième.",
    tanbihat: [
      "Même règle pour le bonnet et le turban, si l'un ne dépasse pas l'autre (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Un pantalon ajouté sous une longue chemise : une seule compensation (l'école), deux en bonne logique (al-Lakhmī)."
    ],
    exemple: "Clément se tient devant la glace de l'armoire, qu'il évite soigneusement de regarder. Il porte une chemise de nuit empruntée à son grand-père, immense, qui lui tombe sur les orteils. Une fièvre de cheval, trente-neuf deux : il fallait bien. Huguette lui apporte un pantalon de coton. « Pour tes jambes. » « Ça fera deux ! » gémit-il. « Montre. » Il enfile le pantalon. Elle s'accroupit, elle mesure. Le pantalon s'arrête aux mollets, la chemise traîne par terre. « On ne le voit même pas. Tu as plus chaud ? » Il se concentre. « Non. » « Alors ça fait une. » Il se recouche, soulagé. « Il avait de drôles de goûts, grand-père », dit-il en remontant le col à fleurs.",
    erreurs_frequentes: [
      "Compter les vêtements au lieu de compter ce qu'ils apportent.",
      "Commencer par le plus petit quand on sait qu'il faudra le plus grand."
    ],
    termes: [
      { ar: "سَرَاوِيل", translit: "sarâwîl", def: "Pantalon large porté à même le corps." },
      { ar: "قَمِيص", translit: "qamîs", def: "Chemise longue ; ici, l'une des étoffes du linceul." },
      { ar: "قَلَنْسُوَة", translit: "qalansouwa", def: "Calotte, bonnet porté sur la tête ou sous le turban." },
      { ar: "عِمَامَة", translit: "ʿimâma", def: "Turban." }
    ],
    quiz: [
      { q: "Une longue chemise d'abord, un pantalon plus court ensuite. Combien de compensations ?", choix: ["Deux", "Trois", "Aucune", "Une"], bonne: 3, explication: "« أَوْ قَدَّمَ الثَّوْبَ عَلَى السَّرَاوِيلِ » (Khalīl)." },
      { q: "Le pantalon d'abord, la chemise bien plus tard. Combien ?", choix: ["Une", "Deux", "Aucune", "Quatre"], bonne: 1, explication: "« كَمَا إذَا عَكَسَ فَقَدَّمَ السَّرَاوِيلَ عَلَى الثَّوْبِ » (al-Dardīr)." },
      { q: "Mise en situation : Clément porte une chemise longue. Il ajoute un pantalon épais, qui lui tient vraiment chaud aux jambes. Que lui dis-tu ?", choix: ["« Cela fait deux : il t'apporte quelque chose de plus »", "« Toujours une seule »", "« Rien du tout »", "« Enlève la chemise, et tu ne dois rien »"], bonne: 0, explication: "« أَوْ دَفَعَ حَرًّا أَوْ بَرْدًا فَتَتَعَدَّدُ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "165" },
    alertes: [
      "Texte d'al-ʿAdawī (91/711) : « إذَا لَمْ تَفْضُلْ السَّرَاوِيلُ عَلَى الْعِمَامَةِ » (« ne dépasse pas le turban ») ; lire « عَلَى الثَّوْبِ », « le vêtement », le mot d'al-Kharashī qu'il explique (n° 2534). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 66 (Shamela 21604, page 616) ; témoins : al-Kharashī (91/710–711) ; al-Mawwāq (21611/1265) ; ʿUlaysh (21614/849) ; at-Tawḍīḥ (14442/1179–1180)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-17-18",
    kitab: "haj", bab: "01", fasl: "17", ordre: 18,
    titre: "Un vêtement enlevé aussitôt : rien",
    titre_ar: "وَشَرْطُهَا فِي اللُّبْسِ انْتِفَاعٌ مِنْ حَرٍّ أَوْ بَرْدٍ لَا إنْ نَزَعَ مَكَانَهُ",
    objectif: "Savoir ce que coûte un vêtement mis quelques instants.",
    matn: "وَشَرْطُهَا فِي اللُّبْسِ انْتِفَاعٌ مِنْ حَرٍّ أَوْ بَرْدٍ لَا إنْ نَزَعَ مَكَانَهُ",
    regle_pratique: "Homme, tu as enfilé un vêtement ou une chaussure, et tu l'as retiré aussitôt ? Tu ne dois rien. Tu dois une compensation s'il t'a protégé du chaud ou du froid, ou si tu l'as gardé à peu près une journée. Pour le parfum ou les cheveux coupés, c'est différent : on la doit tout de suite.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Rien si le vêtement est retiré aussitôt. Une compensation, au choix : un mouton, six pauvres à nourrir, ou trois jours de jeûne, s'il a protégé du chaud ou du froid, ou duré environ une journée."
    },
    explication: "Un vêtement a besoin de temps pour devenir un vêtement. Tu l'enfiles, tu l'enlèves : ce n'était qu'un geste. Mālik connaissait le cas du pèlerin au marché qui essaie des chaussures. Il les passe, il regarde ses pieds, il hésite, il les rend. Rien, dit Mālik. Le parfum, lui, ne sait pas attendre : une goutte, et c'est fait, l'air entier est au courant. Les cheveux non plus, on ne les recolle pas. Voilà deux sortes de choses dans la vie, et la règle les sépare avec soin : celles dont on peut revenir, et celles qui sont faites sitôt commencées. Pour les premières, dépêche-toi. Pour les secondes, réfléchis avant.",
    aqwal: [
      { auteur: "Mālik (par at-Tawḍīḥ)", avis: "S'il achète des chaussures et les essaie à ses pieds, il ne doit rien.", statut: "non_precise" },
      { auteur: "Ibn Shās (par al-Mawwāq)", avis: "La compensation est due s'il a profité du vêtement contre le chaud ou le froid, ou s'il l'a gardé comme une journée.", statut: "non_precise" },
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "S'il a noué son tissu, s'en souvient aussitôt et le dénoue, rien ; si cela a duré jusqu'à lui profiter, une compensation.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَشَرْطُهَا فِي اللُّبْسِ انْتِفَاعٌ مِنْ حَرٍّ أَوْ بَرْدٍ… لَا إنْ نَزَعَ مَكَانَهُ فَلَا شَيْءَ عَلَيْهِ », il faut en avoir profité contre le chaud ou le froid ; retiré aussitôt, rien (al-Dardīr). Un tissu trop fin pour protéger compte aussi, si on le garde longtemps, comme une journée (al-Dardīr, al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb : ni profit, ni durée d'une journée ou presque, donc pas de compensation. Presque une journée compte comme une journée.",
    tanbihat: [
      "Ce profit se juge d'après l'usage de tous, non d'après une personne frileuse ou non (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "Assia tient deux pulls, un bleu et un vert, dans une boutique grande comme un placard. C'est pour leur fils. « Il a tes épaules », dit-elle à Denis. « Essaie. » Denis est en état de pèlerinage, et il a l'air d'un homme à qui l'on propose de sauter d'un pont. « Une seconde », dit-elle. Il enfile le bleu. Elle recule, elle plisse les yeux. « Tourne. » « Assia. » « Les manches sont trop courtes. Enlève ! » Il l'arrache par la tête, il reste coincé, il se débat, le vendeur vient l'aider. Il réapparaît, écarlate, les cheveux en l'air. « J'ai eu chaud, là, je t'assure », dit-il. « Ce n'était pas le pull », répond-elle en payant le vert.",
    erreurs_frequentes: [
      "Garder le vêtement en se disant que le mal est fait.",
      "Croire que laver le parfum aussitôt annule la compensation, comme pour un vêtement."
    ],
    termes: [
      { ar: "قَمِيص", translit: "qamîs", def: "Chemise longue ; ici, l'une des étoffes du linceul." },
      { ar: "فِدْيَةُ الْأَذَى", translit: "fidyatou l-adhâ", def: "Compensation due par le pèlerin qui a fait un geste interdit, par exemple se raser à cause d'une gêne." }
    ],
    quiz: [
      { q: "Un pèlerin essaie un manteau et le retire aussitôt. Que doit-il ?", choix: ["Une compensation", "Une bête", "Rien", "Une poignée"], bonne: 2, explication: "« لَا إنْ نَزَعَ مَكَانَهُ » (Khalīl)." },
      { q: "À partir de quand la durée compte-t-elle à elle seule ?", choix: ["Cinq minutes", "Une heure", "Le temps d'un repas", "Une journée environ"], bonne: 3, explication: "« أَوْ دَامَ عَلَيْهِ كَالْيَوْمِ » (Ibn Shās, par al-Mawwāq)." },
      { q: "Mise en situation : Denis garde le pull une demi-heure, parce qu'il a froid, et il se réchauffe. Que doit-il ?", choix: ["Rien, c'est court", "Une compensation", "Une poignée de nourriture", "Le prix du pull"], bonne: 1, explication: "Il en a profité contre le froid : « انْتِفَاعٌ مِنْ حَرٍّ أَوْ بَرْدٍ » (Khalīl)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "165" },
    alertes: [
      "Texte d'al-Ḥaṭṭāb (569/1274) : « مَا لَا يَقَعُ الِانْتِفَاعُ بِهِ كَحَلْقِ الشَّعْرِ » (« ce dont on ne profite pas ») ; lire « مَا لَا يَقَعُ إلَّا مُنْتَفَعًا بِهِ », « ce dont on profite forcément », comme al-Kharashī (91/711) (n° 2535). Le sens s'inverse.",
      "Texte d'al-Dardīr (21604/617) : « أَوْ تَرَاخَى فِي نَزْعِهِ » (« ou qu'il tarde ») ; lire « وَتَرَاخَى », « et qu'il tarde », comme al-Dasūqī le cite (n° 2536). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 66–67 (Shamela 21604, pages 616–617) ; témoins : al-Kharashī et al-ʿAdawī (91/711) ; al-Mawwāq (21611/1265–1266) ; ʿUlaysh (21614/849) ; at-Tawḍīḥ (14442/1179–1180)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-17-19",
    kitab: "haj", bab: "01", fasl: "17", ordre: 19,
    titre: "Un vêtement porté le temps d'une prière",
    titre_ar: "وَفِي صَلَاةٍ قَوْلَانِ",
    objectif: "Savoir ce que l'on doit si l'on a prié avec un vêtement interdit.",
    matn: "وَفِي صَلَاةٍ قَوْلَانِ",
    regle_pratique: "Homme, tu as fait une prière avec un vêtement cousu, puis tu l'as retiré ? Selon l'avis le plus fort, tu ne dois rien, s'il ne t'a protégé ni du chaud ni du froid. Mais ne le fais pas exprès : le porter reste interdit.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Pas de compensation, selon l'avis le plus fort, s'il n'y a eu ni chaud ni froid évité. Sinon, une compensation."
    },
    explication: "Mālik a répondu deux fois, et deux fois différemment. Un jour : il a prié avec, il en a donc profité, qu'il paie. Un autre jour : une prière, c'est vite passé, laissez-le. Ibn al-Qāsim, qui avait entendu les deux, a murmuré à propos de la première : ce n'est pas bien clair. Quel respect, et quelle franchise ! Al-Ḥaṭṭāb s'appuie sur ce murmure pour choisir. Mais il reprend au passage Khalīl, qui se demandait si une prière est longue. Longue ? Une prière ? On a dit qu'il fallait à peu près une journée ! Non, la vraie question était de savoir si être habillé pour prier est déjà un profit. J'aime qu'ils aient tenu à se tromper de raison le moins possible.",
    aqwal: [
      { auteur: "Mālik (première réponse, par al-Ḥaṭṭāb)", avis: "Il donne une compensation.", statut: "non_precise" },
      { auteur: "Mālik (seconde réponse, par al-Ḥaṭṭāb)", avis: "Il n'en donne pas.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "Que Mālik demande une compensation n'est pas clair.", statut: "non_precise" },
      { auteur: "al-Dardīr", avis: "L'avis le plus fort est qu'il ne doit rien.", statut: "rajih" }
    ],
    muatamad: "Confirmé : « قَوْلَانِ الرَّاجِحُ عَدَمُ الْفِدْيَةِ وَظَاهِرُهُ وَلَوْ رُبَاعِيَّةً », deux avis, le plus fort ne demande rien, même pour une prière de quatre unités (al-Dardīr).",
    tarjih_hattab: "Al-Ḥaṭṭāb penche lui aussi pour l'absence de compensation, si le vêtement n'a protégé ni du chaud ni du froid.",
    tanbihat: [],
    divergences: [
      "Une prière très allongée : une compensation de l'accord de tous (al-Dardīr, al-Kharashī) ; les deux avis restent, même alors (al-Dasūqī)."
    ],
    exemple: "L'appel à la prière a surpris Gustave en pleine conversation, sur le seuil, avec la veste du voisin sur les épaules. Il voulait voir si elle fermait. Il a passé les bras, il a tiré la fermeture, et puis tout le monde s'est aligné, alors il s'est aligné aussi. Ce n'est qu'à la dernière salutation, en tournant la tête à droite, qu'il a vu la manche. « Marjorie ! » Elle accourt. « J'ai prié avec ! Quatre unités ! » « Tu avais froid ? » Il fait trente-deux degrés. « J'avais surtout très honte. » Elle fait glisser la fermeture, elle lui retire la veste comme à un enfant. « La honte, ça ne compte pas. » Le voisin récupère son bien. « Elle vous va bien, pourtant », dit-il.",
    erreurs_frequentes: [
      "En conclure que l'on peut s'habiller pour chaque prière.",
      "Croire que la prière elle-même ne compte pas."
    ],
    termes: [
      { ar: "قَمِيص", translit: "qamîs", def: "Chemise longue ; ici, l'une des étoffes du linceul." },
      { ar: "فِدْيَةُ الْأَذَى", translit: "fidyatou l-adhâ", def: "Compensation due par le pèlerin qui a fait un geste interdit, par exemple se raser à cause d'une gêne." }
    ],
    quiz: [
      { q: "Selon l'avis le plus fort, que doit celui qui a prié avec un vêtement cousu, sans en tirer chaleur ni fraîcheur ?", choix: ["Rien", "Une compensation", "Une poignée", "Il refait sa prière et paie"], bonne: 0, explication: "« الرَّاجِحُ عَدَمُ الْفِدْيَةِ » (al-Dardīr)." },
      { q: "Combien de réponses Mālik a-t-il données ?", choix: ["Une", "Deux", "Cinq", "Aucune"], bonne: 1, explication: "« ذِكْرِهِ الْقَوْلَيْنِ مِنْ رِوَايَةِ ابْنِ الْقَاسِمِ عَنْ مَالِكٍ » (al-Ḥaṭṭāb, d'après Sanad)." },
      { q: "Mise en situation : Gustave, frigorifié, garde la veste pendant la prière et se réchauffe. Que doit-il ?", choix: ["Rien, c'était une prière", "Une demi-compensation", "Une prière en plus", "Une compensation"], bonne: 3, explication: "Il a profité de sa chaleur : l'avis plus léger vaut « إذَا لَمْ يَحْصُلْ لَهُ انْتِفَاعٌ مِنْ حَرٍّ أَوْ بَرْدٍ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "165–166" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 67 (Shamela 21604, page 617) ; témoins : al-Kharashī et al-ʿAdawī (91/711) ; al-Mawwāq (21611/1266) ; ʿUlaysh (21614/849–850) ; at-Tawḍīḥ (14442/1180)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-17-20",
    kitab: "haj", bab: "01", fasl: "17", ordre: 20,
    titre: "Avec une excuse, on paie, mais sans faute",
    titre_ar: "وَلَمْ يَأْثَمْ إنْ فَعَلَ لِعُذْرٍ",
    objectif: "Distinguer la faute et la compensation.",
    matn: "وَلَمْ يَأْثَمْ إنْ فَعَلَ لِعُذْرٍ",
    regle_pratique: "Tu es malade, tu as trop chaud ou trop froid ? Tu peux faire ce qui est interdit en temps normal : tu ne commets pas de faute, mais tu donnes la compensation. Sans excuse, tu la dois aussi, et la faute reste : payer ne l'efface pas.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Avec une excuse : une compensation, pas de péché. Sans excuse : une compensation, et le péché demeure, dont il faut se repentir."
    },
    explication: "Il y a toujours quelqu'un pour sortir son portefeuille. « Je mets la chemise, je paie, et voilà. » Khalīl, d'habitude si calme, s'emporte presque dans son grand commentaire. Une erreur claire, dit-il, une ignorance laide ! C'est comme celui qui boirait du vin en se disant que la peine le lavera. La compensation n'est pas un ticket d'entrée. On ne t'a pas vendu l'interdit. Et puis, juste à côté, il y a cet autre homme qui tremble de fièvre et qui n'ose pas se couvrir. À lui, on parle tout doucement. Couvre-toi. Tu n'as rien fait de mal. Tu nourriras six personnes quand tu iras mieux. Le même geste, la même somme, et deux cœurs que tout sépare.",
    aqwal: [
      { auteur: "Khalīl, dans at-Tawḍīḥ", avis: "Des gens font exprès une chose interdite en disant : je paierai. Ils croient échapper ainsi au péché ; c'est une erreur évidente.", statut: "non_precise" },
      { auteur: "Mālik (al-Mawwāziyya, par at-Tawḍīḥ)", avis: "Il ne faut pas faire exprès, sans nécessité, ce qui demande une compensation, sous prétexte qu'elle est légère.", statut: "non_precise" },
      { auteur: "al-Kāfī (par al-Mawwāq)", avis: "De même : la facilité n'est donnée qu'en cas de nécessité.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَلَمْ يَأْثَمْ مُرْتَكِبُ مُوجِبِ الْفِدْيَةِ إنْ فَعَلَ لِعُذْرٍ حَاصِلٍ أَوْ مُتَرَقَّبٍ », aucun péché s'il avait une excuse, présente ou attendue (al-Dardīr) ; sans excuse, « فَإِنَّهُ يَأْثَمُ وَلَا يَرْتَفِعُ ذَلِكَ الْإِثْمُ بِالْفِدْيَةِ », il pèche, et payer n'enlève pas ce péché (al-Dasūqī).",
    tarjih_hattab: "Al-Ḥaṭṭāb l'explique : la compensation vient du profit que l'on a eu, non du péché ; ce profit est parfois permis, à celui qui a une excuse, et parfois interdit.",
    tanbihat: [
      "L'excuse finie, on retire le vêtement : le garder sans l'avoir prévu fait devoir une autre compensation (al-ʿAdawī)."
    ],
    divergences: [
      "Craindre d'être malade suffit-il ? Oui (at-Tājoūrī, al-Dardīr) ; non, il faut l'être (sens apparent d'al-Mawwāq, par al-Dasūqī)."
    ],
    exemple: "Au bout de la table, Fernand explique son système. « J'ai prévu un budget. Une chemise par jour, une compensation par jour. Je suis en vacances, moi ! » Il est très content. Nadia pose sa fourchette. En face d'elle, Ilyès grelotte, les lèvres bleues, une main sur le front. « Et toi, Ilyès, pourquoi tu ne te couvres pas ? » « J'ai peur que ce soit un péché. » Un silence se fait. Nadia regarde l'un, puis l'autre. Elle se lève, elle prend la chemise neuve posée sur la chaise de Fernand, encore pliée, avec son épingle. Elle la met sur les épaules d'Ilyès. « Pour toi, ce n'en est pas un », dit-elle. Fernand regarde sa chemise s'éloigner. Il ne la réclame pas.",
    erreurs_frequentes: [
      "Prévoir de payer pour se permettre l'interdit.",
      "Souffrir par scrupule, alors que l'on a une vraie excuse."
    ],
    termes: [
      { ar: "عُذْر", translit: "ʿoudhr", def: "Excuse : circonstance qui justifie une dispense." },
      { ar: "فِدْيَةُ الْأَذَى", translit: "fidyatou l-adhâ", def: "Compensation due par le pèlerin qui a fait un geste interdit, par exemple se raser à cause d'une gêne." }
    ],
    quiz: [
      { q: "Un malade se couvre la tête par nécessité. Que doit-il ?", choix: ["Rien", "Se repentir et refaire son pèlerinage", "Une compensation, sans aucune faute", "Une bête obligatoirement"], bonne: 2, explication: "« وَلَمْ يَأْثَمْ إنْ فَعَلَ لِعُذْرٍ » (Khalīl) : la compensation, elle, reste due." },
      { q: "Quelqu'un porte une chemise par confort et paie la compensation. Le péché est-il effacé par ce paiement ?", choix: ["Non", "Oui", "À moitié", "Oui, s'il offre un mouton"], bonne: 0, explication: "« وَلَا يَرْتَفِعُ ذَلِكَ الْإِثْمُ بِالْفِدْيَةِ » (al-Dasūqī)." },
      { q: "Mise en situation : Fernand annonce qu'il s'habillera normalement et paiera chaque jour. Que lui réponds-tu ?", choix: ["« Bonne idée »", "« Paie d'avance, c'est moins cher »", "« Tous les deux jours suffisent »", "« La compensation n'achète pas l'interdit »"], bonne: 3, explication: "« مُتَوَهِّمًا أَنَّهُ بِالْفِدْيَةِ يَتَخَلَّصُ مِنَ الْإِثْمِ وَذَلِكَ خَطَأٌ صَرِيحٌ » (Khalīl, at-Tawḍīḥ)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "166" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 67 (Shamela 21604, page 617) ; témoins : al-Kharashī et al-ʿAdawī (91/711) ; al-Mawwāq (21611/1266) ; ʿUlaysh (21614/850) ; at-Tawḍīḥ (14442/1181)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-17-21",
    kitab: "haj", bab: "01", fasl: "17", ordre: 21,
    titre: "Premier choix : un mouton, ou mieux",
    titre_ar: "وَهِيَ نُسُكٌ بِشَاةٍ فَأَعْلَى",
    objectif: "Connaître le premier choix de la compensation.",
    matn: "وَهِيَ نُسُكٌ بِشَاةٍ فَأَعْلَى",
    regle_pratique: "Pour une compensation, tu as trois choix. Le premier est d'offrir un mouton ou une chèvre, ou plus grand, une vache ou un chameau. La bête doit avoir l'âge et la santé demandés pour la fête du sacrifice. On l'égorge et on la donne aux pauvres ; toi, tu n'en manges pas.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La compensation reste due, mais on choisit librement entre les trois : la bête, les six pauvres, ou le jeûne."
    },
    explication: "Voici la première porte, et rien ne t'oblige à la prendre plutôt qu'une autre. Le riche peut jeûner, le pauvre peut offrir un mouton : tu choisis. Mais si tu choisis la bête, choisis-la bien. Pas la borgne, pas la boiteuse dont le vendeur voulait se débarrasser. Et quelle est la meilleure, la petite à la chair tendre, ou la grosse qui remplit dix marmites ? Les savants se sont divisés là-dessus en vrais gourmets. L'un pense au goût, l'autre au nombre de bouches. Tu remarqueras que personne ne pense à toi. Tu ne goûteras pas au plat. C'est peut-être le détail le plus beau : elle est toute pour les autres.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Ḥaṭṭāb)", avis: "On n'accepte pas de bête ayant un défaut.", statut: "non_precise" },
      { auteur: "Aboū al-Ḥasan (par al-Dasūqī)", avis: "Le mouton vaut mieux que le chameau ou la vache.", statut: "non_precise" },
      { auteur: "al-Bājī (par al-Dasūqī)", avis: "Le plus de viande vaut mieux, comme pour les bêtes offertes pendant le pèlerinage ; al-Oubbī dit que c'est l'avis de l'école.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : une bête, « وَيُشْتَرَطُ فِيهَا مِنَ السِّنِّ وَالسَّلَامَةِ مِنَ الْعُيُوبِ مَا يُشْتَرَطُ فِي الْأُضْحِيَّةِ », avec l'âge et l'absence de défaut demandés à la fête du sacrifice (al-Dardīr). La meilleure : « لَكِنَّ الْمَذْهَبَ… أَنَّ كَثْرَةَ اللَّحْمِ أَفْضَلُ », plus il y a de viande, mieux c'est, selon l'école (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Il faut l'égorger : la donner vivante ne suffit pas (al-Dasūqī, ʿUlaysh).",
      "On n'en mange pas soi-même, même si on l'a offerte comme une bête du pèlerinage (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "La meilleure bête : le mouton (Aboū al-Ḥasan, al-Kharashī), ou la plus grosse (al-Bājī, al-Oubbī, al-Dardīr, al-ʿAdawī)."
    ],
    exemple: "L'éleveur a deux moutons à montrer. Le premier est dodu, brillant, il mâche avec distinction. Le second a une patte raide et un œil voilé. « Pour vous, celui-là, je vous le fais à moitié prix », dit l'éleveur à voix basse. Colombe s'accroupit. Le mouton boiteux pose le museau dans sa main, il souffle. Elle fond. « On prend lui ? » « On ne peut pas », dit Yannis. « Pas pour ça. » « Mais il est gentil ! » « Justement. Laisse-le vivre. » Elle réfléchit, elle se relève, elle paie le beau. Au moment de partir, elle se retourne. « Et lui, il s'appelle comment ? » L'éleveur hausse les épaules. « Il n'a pas de nom. » « Maintenant, si », dit Colombe.",
    erreurs_frequentes: [
      "Se croire obligé d'offrir un mouton, alors que l'on peut jeûner.",
      "Garder une part de la viande pour soi."
    ],
    termes: [
      { ar: "شَاة", translit: "châ", def: "Une bête du petit bétail : mouton ou chèvre, mâle ou femelle." },
      { ar: "فِدْيَةُ الْأَذَى", translit: "fidyatou l-adhâ", def: "Compensation due par le pèlerin qui a fait un geste interdit, par exemple se raser à cause d'une gêne." }
    ],
    quiz: [
      { q: "Est-on obligé d'offrir un mouton pour une compensation ?", choix: ["Oui, toujours", "Non, on choisit entre trois choses", "Oui, si l'on est riche", "Non, l'argent suffit"], bonne: 1, explication: "« فِدْيَةُ الْأَذَى عَلَى التَّخْيِيرِ » (Ibn ʿArafa, par al-Mawwāq)." },
      { q: "Peut-on donner la bête vivante aux pauvres ?", choix: ["Oui", "Oui, si elle est grosse", "Non, on l'égorge d'abord", "Oui, le vendredi"], bonne: 2, explication: "« فَلَا يَكْفِي إخْرَاجُهَا غَيْرَ مَذْبُوحَةٍ » (al-Dasūqī)." },
      { q: "Mise en situation : l'éleveur propose à Colombe un mouton boiteux, à moitié prix. Que fait-elle ?", choix: ["Elle en choisit un sans défaut", "Elle le prend, c'est une affaire", "Elle en prend deux boiteux", "Elle le soigne d'abord"], bonne: 0, explication: "« وَالسَّلَامَةِ مِنَ الْعُيُوبِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "166" },
    alertes: [
      "Al-Dardīr lit « نُسُكُ شَاةٍ », et signale l'autre lecture, « بِشَاةٍ ». Même sens (n° 2474).",
      "Texte d'al-Ḥaṭṭāb (569/1275) : « وَلَا يَجُوزُ فِي الْهَدِيَّةِ » (« pour le cadeau ») ; lire « فِي الْهَدْيِ », « pour la bête offerte pendant le pèlerinage » (contexte) (n° 2537). Le sens change.",
      "Texte d'al-Dasūqī (21604/617) : « قَوْلُهُ بِالْبِنَاءِ » (« la construction ») ; lire « بِالْبَاءِ », « avec la lettre bāʾ » (al-Dardīr, même page) (n° 2538). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 67 (Shamela 21604, page 617) ; témoins : al-Kharashī et al-ʿAdawī (91/711–712) ; al-Mawwāq (21611/1266–1267) ; ʿUlaysh (21614/850)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-17-22",
    kitab: "haj", bab: "01", fasl: "17", ordre: 22,
    titre: "Deuxième choix : nourrir six pauvres",
    titre_ar: "أَوْ إطْعَامُ سِتَّةِ مَسَاكِينَ لِكُلٍّ مُدَّانِ كَالْكَفَّارَةِ",
    objectif: "Connaître le deuxième choix de la compensation.",
    matn: "أَوْ إطْعَامُ سِتَّةِ مَسَاكِينَ لِكُلٍّ مُدَّانِ كَالْكَفَّارَةِ",
    regle_pratique: "Deuxième choix : nourrir six pauvres. Donne à chacun deux moudds, c'est-à-dire deux fois ce que contiennent deux mains réunies, de la nourriture que l'on mange le plus dans le pays, comme le blé ou le riz.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si un pauvre a reçu moins de deux moudds, on lui complète sa part."
    },
    explication: "Six personnes, deux mains pleines, deux fois. Tu peux l'apprendre sur tes doigts. Et regarde comme tout y est précis. Pas « un peu », pas « selon ton cœur » : ton cœur, un jour de grande chaleur, pourrait être petit. Une mesure protège les pauvres de nos humeurs. On te dit aussi quoi donner : ce que les gens du pays mangent, et non ce que toi tu manges. Si tu vis de caviar, garde-le ; si tu te contentes de pain sec, ne les y condamne pas. Et ne coupe pas les parts pour faire douze heureux au lieu de six. Mieux vaut six vrais repas que douze bouchées. C'est assez rare, une générosité à qui l'on demande de bien compter.",
    aqwal: [
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "On choisit : trois jours de jeûne, six pauvres avec deux moudds chacun, à la mesure du Prophète, ou une bête.", statut: "non_precise" },
      { auteur: "al-ʿAdawī", avis: "Si l'un a reçu plus de deux moudds et l'autre moins, on complète la part de celui qui a eu moins.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « أَوْ إطْعَامُ سِتَّةِ مَسَاكِينَ لِكُلٍّ مُدَّانِ فَهِيَ ثَلَاثَةُ آصُعٍ… مِنْ غَالِبِ قُوتِ الْبَلَدِ », six pauvres, deux moudds chacun, soit trois ṣāʿ en tout, de la nourriture la plus courante du pays (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Pauvre veut dire ici celui qui n'a pas de quoi manger pour une année (ʿUlaysh).",
      "On ne mélange pas les choix, par exemple trois pauvres et un jour et demi de jeûne, et on ne donne pas plusieurs parts au même pauvre pour arriver à six (règle de l'expiation d'un serment, rappelée par al-Kharashī)."
    ],
    divergences: [],
    exemple: "La table de la cuisine est couverte de riz. Perle verse, à deux mains, comme on puise de l'eau. « Un. » Une deuxième fois. « Deux. » Le sachet est plein, elle fait un nœud. Son père compte à voix haute, avec un sérieux de banquier. Au cinquième, elle s'arrête. « Mes mains sont petites, papa. » C'est vrai. Il regarde les sachets, il regarde ses propres paumes, larges comme des assiettes. On recommence tout. Cette fois, c'est lui qui puise, et elle qui noue. Le sixième sachet déborde un peu. Elle va pour en retirer, puis elle le garde ainsi. « Celui-là, dit-elle, il est pour la dame du premier. Elle a un chat. »",
    erreurs_frequentes: [
      "Donner à trois pauvres, ou à douze, au lieu de six.",
      "Mesurer avec des mains d'enfant."
    ],
    termes: [
      { ar: "مُدّ", translit: "moudd", def: "Mesure de volume : ce que contiennent deux mains réunies, de taille moyenne, ni fermées ni étalées." },
      { ar: "صَاع", translit: "sâʿ", def: "Mesure de capacité (quatre mudd), dont le Prophète se servait pour son ghousl." },
      { ar: "مِسْكِين", translit: "miskîn", def: "Démuni : celui qui n'a rien du tout. Certains savants en font un synonyme de « pauvre »." },
      { ar: "قُوت", translit: "qoût", def: "Nourriture de base : ce dont on vit." }
    ],
    quiz: [
      { q: "Combien de pauvres nourrit-on ?", choix: ["Trois", "Dix", "Soixante", "Six"], bonne: 3, explication: "« أَوْ إطْعَامُ سِتَّةِ مَسَاكِينَ » (Khalīl)." },
      { q: "Combien reçoit chacun ?", choix: ["Un moudd", "Deux moudds", "Un ṣāʿ", "Une poignée d'une main"], bonne: 1, explication: "« لِكُلٍّ مُدَّانِ » (Khalīl)." },
      { q: "Mise en situation : le père de Perle vit dans un pays où tout le monde mange du riz. Que donne-t-il ?", choix: ["Des bonbons", "Ce qui coûte le moins", "Du riz", "Des dattes importées, c'est obligatoire"], bonne: 2, explication: "« مِنْ غَالِبِ قُوتِ الْبَلَدِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "166" },
    alertes: [
      "Le blé, le riz et le caviar sont des exemples de la fiche.",
      "Ces pages ne disent pas si l'on peut donner l'argent de ces repas. Demande à un savant.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 67 (Shamela 21604, page 617) ; témoins : al-Kharashī et al-ʿAdawī (91/711–712) ; al-Mawwāq (21611/1267) ; ʿUlaysh (21614/850–851)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-411 */
]);
