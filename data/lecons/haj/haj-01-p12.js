/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 12 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p11.js — haj-01-13 (les jours de Minā), à partir de la fiche 21, et sa synthèse.
   v1.0 : unité 398 — haj-01-13-21 à -25 et la synthèse haj-01-13-syn (Mawāhib, t. 3, p. 136 ;
          al-Dardīr / al-Dasūqī, t. 2, p. 52) (2026-12-31) ; n° 2436 à 2438 ; témoins : al-Kharashī et al-ʿAdawī (91/694–695),
          al-Mawwāq (21611/1230–1231), ʿUlaysh (21614/815–817), at-Tawḍīḥ (14442/1118–1119). */
App.data.ajouterFiches([
  /* Unité 398 — haj-01-13-21 à -25 : jeter pour un enfant, les meilleurs moments, les invocations ; synthèse */
  {
    id: "haj-01-13-21",
    kitab: "haj", bab: "01", fasl: "13", ordre: 21,
    titre: "Jeter pour soi et pour un enfant",
    titre_ar: "وَأَجْزَأَ عَنْهُ وَعَنْ صَبِيٍّ وَلَوْ حَصَاةً حَصَاةً",
    objectif: "Savoir jeter pour soi et pour un enfant, sans se tromper.",
    matn: "وَأَجْزَأَ عَنْهُ وَعَنْ صَبِيٍّ وَلَوْ حَصَاةً حَصَاةً",
    regle_pratique: "Tu peux jeter tes cailloux, puis ceux de l'enfant qui ne sait pas encore les lancer, ou l'inverse : sept pour toi, sept pour lui, à chaque stèle. Alterner un pour toi, un pour lui, compte aussi. Mais un même caillou ne vaut jamais pour deux.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Un caillou lancé pour deux à la fois ne compte pour personne."
    },
    explication: "Sept pour toi, sept pour lui. Quatorze lancers, et un petit bonhomme sur les épaules qui réclame de le faire lui-même. Le plus simple est de finir les tiens, puis de commencer les siens, sans mélanger. Mais imagine que tu aies fait autrement : un pour moi, un pour toi, un pour moi… Est-ce perdu ? Un savant l'a dit. On lui a répondu que ces pauses-là durent le temps d'un souffle, et qu'enchaîner ses cailloux n'est qu'un conseil. C'est donc bon. La seule vraie erreur, c'est l'économie : lancer un caillou en se disant « celui-là, c'est pour nous deux ». Un caillou, une personne.",
    aqwal: [
      { auteur: "al-Qābisī (par al-Mawwāq)", avis: "Qui alterne un caillou pour lui et un pour l'enfant doit recommencer pour lui-même : un seul caillou lui est compté. S'il jette toute une série pour lui, puis toute une série pour l'enfant, cela suffit.", statut: "non_precise" },
      { auteur: "Ibn Yoūnous (par al-Mawwāq)", avis: "L'avis d'al-Qābisī sur l'alternance n'est pas juste, car la coupure est minime.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَأَجْزَأَ الرَّمْيُ عَنْهُ… وَعَنْ صَبِيٍّ », cela suffit pour lui et pour l'enfant, avant ou après, même un caillou chacun à tour de rôle ; mais non un seul caillou pour les deux (al-Dardīr). Al-Kharashī donne cet avis sur l'alternance comme le plus répandu.",
    tarjih_hattab: null,
    tanbihat: [
      "Alterner suffit, mais ce n'est pas le mieux : enchaîner est recommandé (ʿUlaysh).",
      "La règle vaut pour toute personne à la place de qui l'on jette (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "« Moi ! Moi ! » Aurèle a deux ans et un seul mot. Il gigote sur les épaules de Fantin, il lui tire les cheveux comme des rênes. Fantin jette ses sept cailloux tant bien que mal. « Voilà, les miens. Maintenant, les tiens. » Il en prend un, il le montre au petit. « Celui-là, c'est le tien. Tu le vois ? » Aurèle le voit très bien. Il l'attrape et le met dans sa bouche. Philippine bondit, un doigt dans la joue, elle récupère l'objet du culte tout baveux. « On va dire que celui-là reste ici. » Elle en donne un autre. Fantin lance. « Un pour Aurèle ! » Le petit applaudit.",
    erreurs_frequentes: [
      "Lancer un seul caillou pour soi et pour l'enfant.",
      "Croire que l'on doit tout refaire parce que l'on a alterné."
    ],
    termes: [
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." },
      { ar: "تَتَابُعُ الرَّمْيِ", translit: "tatâbouʿ ar-ramy", def: "Enchaîner les jets de cailloux, sans pause inutile." }
    ],
    quiz: [
      { q: "Tu alternes : un caillou pour toi, un pour l'enfant, jusqu'à sept chacun. Est-ce valable ?", choix: ["Non, pour personne", "Oui, pour les deux", "Seulement pour toi", "Seulement pour l'enfant"], bonne: 1, explication: "« وَلَوْ حَصَاةً حَصَاةً » (Khalīl)." },
      { q: "Et si chaque caillou est lancé pour vous deux à la fois ?", choix: ["Cela ne compte pour personne", "Cela compte double", "Cela compte pour toi", "Cela compte pour l'enfant"], bonne: 0, explication: "« لَا إنْ رَمَى الْحَصَاةَ الْوَاحِدَةَ عَنْهُ وَعَنْ غَيْرِهِ؛ لَمْ يُجْزِهِ » (al-Dardīr)." },
      { q: "Mise en situation : Fantin va jeter sur une stèle, pour lui et pour Aurèle. Combien de cailloux lui faut-il ?", choix: ["Sept", "Huit", "Vingt et un", "Quatorze"], bonne: 3, explication: "« رَمَى عَنْ نَفْسِهِ سَبْعًا وَعَنْ الصَّبِيِّ سَبْعًا » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "136" },
    alertes: [
      "Al-Mawwāq écrit « وَعَنْ صَبِيٍّ آخَرَ » (« et pour un autre enfant ») ; nous gardons « وَعَنْ صَبِيٍّ », « et pour un enfant » (n° 2400). Le sens change.",
      "Al-Dasūqī (21604/602) fait dire à al-Qābisī : « وَلَا يَعْتَدُّ بِذَلِكَ وَلَا بِحَصَاةٍ وَاحِدَةٍ » (« pas même un caillou ») ; lire « إلَّا بِحَصَاةٍ وَاحِدَةٍ », « sauf un caillou » (al-Mawwāq, 21611/1230 ; ʿUlaysh, 21614/816) (n° 2436). Le sens s'inverse.",
      "Texte de ʿUlaysh (21614/816) : « بَعِيدٌ عَنْ نَفْسِهِ » (« loin de lui-même ») ; lire « يُعِيدُ عَنْ نَفْسِهِ », « il recommence pour lui-même » (al-Dasūqī, 21604/602) (n° 2437). Le sens change.",
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr et al-Mawwāq. La page indiquée est celle où ces mots prendraient place.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 52 (Shamela 21604, page 602) ; témoins : al-Kharashī et al-ʿAdawī (91/694–695) ; al-Mawwāq (21611/1230–1231) ; ʿUlaysh (21614/815–816)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-22",
    kitab: "haj", bab: "01", fasl: "13", ordre: 22,
    titre: "Le premier jour, le meilleur moment est après le lever du soleil",
    titre_ar: "وَرَمْيُ الْعَقَبَةِ أَوَّلَ يَوْمٍ طُلُوعَ الشَّمْسِ",
    objectif: "Savoir à quel moment jeter sur la grande stèle, le jour de la fête.",
    matn: "وَرَمْيُ الْعَقَبَةِ أَوَّلَ يَوْمٍ طُلُوعَ الشَّمْسِ",
    regle_pratique: "Le jour de la fête, jette les sept cailloux de la grande stèle après le lever du soleil et avant midi : c'est le meilleur moment. Entre l'aube et le lever du soleil, ou l'après-midi, ils comptent, mais c'est déconseillé sans raison valable.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien, tant que c'est fait entre l'aube et le coucher du soleil. Après le coucher, une bête."
    },
    explication: "Le premier matin de la fête a sa lumière à lui. Tu sors de la nuit, tu as encore le froid de Mouzdalifa dans le dos, et le soleil arrive. C'est là. Pas avant, dans le noir, à se pousser. Pas après, quand on a dormi, mangé, discuté, et que l'on y va enfin parce qu'il le faut. La journée entière est valable, de l'aube au coucher ; mais elle a un cœur, et ce cœur bat entre le lever du soleil et midi. Tu es malade ? Tu as oublié ? Alors l'après-midi te va très bien, et personne n'a rien à te dire. On conseille le meilleur, on ne ferme pas la porte.",
    aqwal: [
      { auteur: "Ibn Hāroūn (par al-Ḥaṭṭāb)", avis: "Recommandé après le lever du soleil, permis de l'aube à midi, déconseillé de midi au coucher, sans bête.", statut: "non_precise" },
      { auteur: "al-Jazūlī (par al-Ḥaṭṭāb)", avis: "Déconseillé de midi au coucher, et de l'aube au lever du soleil.", statut: "non_precise" },
      { auteur: "Ibn Rouchd (par ʿUlaysh)", avis: "Jeter après l'aube mais avant le lever du soleil, ou après midi, c'est mal agir ; mais on ne doit rien.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : recommandé « بَعْدَ طُلُوعِهَا إلَى الزَّوَالِ », après le lever du soleil et jusqu'à midi, pour celui qui n'a pas d'excuse (al-Dardīr) ; avant ou après, c'est déconseillé (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Malade, ou distrait ? Jette juste après midi, sans rien te reprocher (al-Dardīr, al-Dasūqī)."
    ],
    divergences: [
      "Entre l'aube et le lever du soleil : permis (Ibn Hāroūn), ou déconseillé (al-Jazūlī, al-Dasūqī)."
    ],
    exemple: "Le ciel est gris perle. Gaspard trépigne au bout de l'allée, les sept cailloux déjà dans la main. « On peut, depuis l'aube ! Je l'ai lu ! » Albane souffle sur son thé. « On peut. » « Alors ? » « Alors regarde. » Elle montre la montagne du menton. Il soupire, il regarde, parce qu'il n'y a rien d'autre à faire. Une ligne jaune apparaît. Elle s'épaissit. D'un coup, le soleil passe par-dessus la crête et tout devient rose : les tentes, les visages, le gobelet en plastique. Gaspard ne trépigne plus. « Maintenant », dit Albane tout bas. Il a failli oublier pourquoi il était là.",
    erreurs_frequentes: [
      "Se précipiter dans le noir pour être le premier.",
      "Remettre à l'après-midi par simple paresse.",
      "Croire que ces cailloux ne comptent plus après midi : c'est faux, ce jour-là."
    ],
    termes: [
      { ar: "جَمْرَةُ الْعَقَبَةِ", translit: "jamratou l-ʿaqaba", def: "La grande stèle de Minā, sur laquelle on jette sept cailloux le matin de la fête." },
      { ar: "زَوَال", translit: "zawâl", def: "Déclin du soleil : le moment où il quitte le milieu du ciel vers l'ouest ; il marque l'entrée du ẓuhr." }
    ],
    quiz: [
      { q: "Quel est le meilleur moment, le jour de la fête ?", choix: ["Dans la nuit", "Juste avant le coucher", "Du lever du soleil à midi", "De midi au coucher"], bonne: 2, explication: "« أَيْ بَعْدَ طُلُوعِهَا إلَى الزَّوَالِ » (al-Dardīr)." },
      { q: "On jette l'après-midi, ce jour-là, sans raison. Que doit-on ?", choix: ["Une bête", "Rien, mais c'est déconseillé", "Tout refaire", "Un jour de jeûne"], bonne: 1, explication: "« وَيُكْرَهُ بَعْدَ الزَّوَالِ إلَى الْغُرُوبِ مِنْ غَيْرِ دَمٍ » (Ibn Hāroūn, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le frère de Gaspard a de la fièvre et ne peut se lever qu'à deux heures de l'après-midi. Que lui dis-tu ?", choix: ["« C'est trop tard »", "« Tu dois une bête »", "« Attends demain »", "« Vas-y maintenant, il n'y a rien à te reprocher »"], bonne: 3, explication: "« وَأَمَّا إذَا كَانَ لِمَرَضٍ، أَوْ نِسْيَانٍ فَلَا كَرَاهَةَ فِي فِعْلِهِ بَعْدَ الزَّوَالِ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "136" },
    alertes: [
      "Mawāhib et al-Kharashī écrivent « وَرَمْيُهُ الْعَقَبَةَ ». Même sens (n° 2401).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 52 (Shamela 21604, page 602) ; témoins : al-Kharashī et al-ʿAdawī (91/695) ; al-Mawwāq (21611/1231) ; ʿUlaysh (21614/816)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-23",
    kitab: "haj", bab: "01", fasl: "13", ordre: 23,
    titre: "Les autres jours, juste après midi, avant de prier",
    titre_ar: "وَإِلَّا إثْرَ الزَّوَالِ قَبْلَ الظُّهْرِ",
    objectif: "Savoir le meilleur moment pour jeter, les jours après la fête.",
    matn: "وَإِلَّا إثْرَ الزَّوَالِ قَبْلَ الظُّهْرِ",
    regle_pratique: "Les jours après la fête, le meilleur moment pour jeter est juste après midi, avant de prier le ẓuhr. Si tu pries d'abord et que tu jettes ensuite, tes cailloux comptent. Avant midi, ils ne comptent pas.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien : jeter après la prière suffit, mais c'est moins bien."
    },
    explication: "D'habitude, quand midi passe, on pense à la prière. Ici, une fois n'est pas coutume, quelque chose passe devant : les cailloux. Le soleil bascule, tu te lèves, tu jettes, et tu pries en revenant. Attention à ne pas confondre deux choses. « Après midi », c'est une obligation : avant, rien ne compte. « Avant le ẓuhr », c'est un conseil : si tu fais l'inverse, tu as moins bien fait, et c'est tout. Tu vois comme un seul petit bout de phrase de Khalīl peut contenir deux poids différents ? Voilà pourquoi on le lit lentement, avec quelqu'un qui explique.",
    aqwal: [
      { auteur: "Ibn al-Mawwāz (par al-Ḥaṭṭāb)", avis: "S'il jette après avoir prié le ẓuhr, cela suffit.", statut: "non_precise" },
      { auteur: "al-Wāḍiḥa (par al-Ḥaṭṭāb)", avis: "Cela suffit, mais il a mal agi.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « نُدِبَ إثْرَ الزَّوَالِ قَبْلَ صَلَاةِ الظُّهْرِ », c'est recommandé juste après midi, avant la prière ; le conseil porte sur « avant le ẓuhr », car attendre midi est une condition (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Cette règle vise les jours après la fête, et non les cailloux du premier jour (al-Kharashī, al-Dasūqī)."
    ],
    divergences: [],
    exemple: "L'appel à la prière s'élève, et Élie saute sur ses pieds, la bouteille d'eau à la main. Il s'est déjà tourné vers la Kaʿba quand Capucine lui tend le petit sac. « D'abord ça. » « Mais c'est l'heure de prier ! » « Oui. Et tu auras encore l'heure en revenant. » Il hésite, un pied sur le tapis, un pied dehors. Tout en lui dit que la prière passe en premier. « Le Prophète aussi priait, tu sais », ajoute-t-elle en souriant. Il replie le tapis sous son bras. Une heure plus tard, ils prient côte à côte, les mains encore grises de poussière.",
    erreurs_frequentes: [
      "Croire que les cailloux jetés après le ẓuhr sont perdus.",
      "Jeter avant midi, en croyant que « avant le ẓuhr » veut dire « le matin »."
    ],
    termes: [
      { ar: "زَوَال", translit: "zawâl", def: "Déclin du soleil : le moment où il quitte le milieu du ciel vers l'ouest ; il marque l'entrée du ẓuhr." },
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "Les jours après la fête, que fait-on de préférence juste après midi ?", choix: ["On jette, puis on prie", "On prie, puis on jette", "On dort", "On se rase"], bonne: 0, explication: "« إثْرَ الزَّوَالِ قَبْلَ الظُّهْرِ » (Khalīl)." },
      { q: "On a prié d'abord, puis jeté. Est-ce valable ?", choix: ["Non", "Oui, contre une bête", "Oui, mais c'est moins bien", "Oui, et c'est mieux"], bonne: 2, explication: "« فَلَوْ رَمَى بَعْدَ أَنْ صَلَّى الظُّهْرَ أَجْزَأَهُ » (Ibn al-Mawwāz, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Élie comprend « avant le ẓuhr » et part jeter à dix heures. Que lui dis-tu ?", choix: ["« Parfait »", "« Attends midi : avant, cela ne compte pas »", "« Prie d'abord, puis pars »", "« Attends la nuit »"], bonne: 1, explication: "« دُخُولَ الزَّوَالِ شَرْطُ صِحَّةٍ فِيهَا » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "136" },
    alertes: [
      "Ces textes ne parlent pas de la foule d'aujourd'hui, ni des heures fixées à chaque groupe. Tout l'après-midi reste valable : suis les consignes.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 52 (Shamela 21604, page 602) ; témoins : al-Kharashī et al-ʿAdawī (91/695) ; al-Mawwāq (21611/1231) ; ʿUlaysh (21614/816)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-24",
    kitab: "haj", bab: "01", fasl: "13", ordre: 24,
    titre: "S'arrêter longuement après les deux premières stèles pour invoquer Dieu",
    titre_ar: "وَوُقُوفُهُ إثْرَ الْأُولَيَيْنِ قَدْرَ إسْرَاعِ الْبَقَرَةِ",
    objectif: "Savoir où s'arrêter pour invoquer Dieu, à Minā.",
    matn: "وَوُقُوفُهُ إثْرَ الْأُولَيَيْنِ قَدْرَ إسْرَاعِ الْبَقَرَةِ",
    regle_pratique: "Après la première stèle, puis après la deuxième, écarte-toi, tourne-toi vers la Kaʿba et invoque Dieu longuement. C'est recommandé. Après la grande, ne t'arrête pas : repars tout de suite. Si tu ne t'arrêtes nulle part, tu ne dois rien.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien : aucun reproche à celui qui ne s'arrête pas."
    },
    explication: "On parle tant des cailloux que l'on oublie ceci : le meilleur moment vient juste après. Tu as jeté, tu fais quelques pas de côté, le bruit s'éloigne. Et là, tu as du temps. Beaucoup de temps. Celui qu'il faut pour lire vite la plus longue sourate du Coran, disent-ils ! Tu peux même t'asseoir. Dis « Allâhou akbar », dis « il n'y a de dieu que Dieu », prie sur le Prophète, et puis parle, avec tes mots, de ceux que tu aimes. À la grande stèle, en revanche, on ne s'attarde pas. La place y est étroite, et quelqu'un attend derrière toi. Avancer, là-bas, c'est aussi une manière d'être bon.",
    aqwal: [
      { auteur: "al-Moudawwana (par al-Mawwāq)", avis: "Il s'arrête près des deux premières stèles pour invoquer Dieu, sans lever les mains.", statut: "non_precise" },
      { auteur: "al-Qāsim et Sālim (par al-Mawwāq)", avis: "Ils s'arrêtaient le temps qu'un lecteur rapide lise la sourate al-Baqara.", statut: "non_precise" },
      { auteur: "al-Bājī (par at-Tawḍīḥ)", avis: "Près des deux premières, il y a de la place ; près de la grande, l'endroit est étroit.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : recommandé, « وُقُوفُهُ أَيْ مُكْثُهُ وَلَوْ جَالِسًا », rester là, même assis, après chacune des deux premières, tourné vers la Kaʿba, pour évoquer et invoquer Dieu ; pas près de la grande (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui ne s'arrête pas et n'invoque pas n'a rien à se reprocher (at-Tawḍīḥ).",
      "On rapporte qu'Ibn Masʿoūd restait moins longtemps : deux fois la Fātiḥa à la première, une fois à la deuxième (at-Tawḍīḥ)."
    ],
    divergences: [
      "Lever les mains : al-Moudawwana préfère que l'on ne les lève pas ; un hadith d'al-Boukhārī dit que le Prophète les levait à ces deux endroits (at-Tawḍīḥ, ʿUlaysh)."
    ],
    exemple: "Marguerite a trouvé un coin de barrière contre lequel s'appuyer. Elle a quatre-vingts ans et une liste. Une vraie, pliée en huit, avec des noms au stylo bleu. Le voisin du troisième. La petite de la boulangerie, qui passe son examen. Fortuné, qui l'accompagne, regarde sa montre, puis la foule, puis la liste. Il y a un verso. « Mamie, on en est où ? » « Aux cousins. » Il s'assoit par terre à côté d'elle. Au bout d'un moment, il ferme les yeux lui aussi. Quand il les rouvre, elle le regarde. « Tu demandais quoi ? » « Rien. » Il se relève, il se frotte le nez. « Que tu finisses ta liste. »",
    erreurs_frequentes: [
      "Repartir en courant sitôt le septième caillou jeté.",
      "S'arrêter au milieu du passage, devant la grande stèle.",
      "Croire qu'il faut réciter la sourate : elle sert seulement à mesurer le temps."
    ],
    termes: [
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." },
      { ar: "جَمْرَةُ الْعَقَبَةِ", translit: "jamratou l-ʿaqaba", def: "La grande stèle de Minā, sur laquelle on jette sept cailloux le matin de la fête." }
    ],
    quiz: [
      { q: "Après quelle stèle ne s'arrête-t-on pas ?", choix: ["La première", "La deuxième", "Aucune", "La grande"], bonne: 3, explication: "« وَلَا يَقِفُ عِنْدَهَا لِلدُّعَاءِ » (al-Dardīr)." },
      { q: "Pourquoi parle-t-on ici de la sourate al-Baqara ?", choix: ["Pour mesurer le temps", "Il faut la réciter", "Elle est écrite sur la stèle", "Pour la prière du soir"], bonne: 0, explication: "« قَدْرَ إسْرَاعِ الْبَقَرَةِ » (Khalīl) : le temps de la lire vite." },
      { q: "Mise en situation : Marguerite ne tient pas debout longtemps. Que lui conseilles-tu ?", choix: ["De ne pas invoquer Dieu", "De payer quelqu'un pour le faire", "De s'asseoir pour le faire", "De revenir la nuit"], bonne: 2, explication: "« وَلَوْ جَالِسًا » (al-Dardīr) : même assis." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "136" },
    alertes: [
      "Al-Mawwāq ajoute le mot « سُورَةِ » (« la sourate »). Même sens (n° 2438).",
      "Ces textes décrivent les lieux tels qu'ils étaient. Si l'on ne te laisse pas t'arrêter, avance : tu ne dois rien.",
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr et al-Mawwāq. La page indiquée est celle où ces mots prendraient place.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 52 (Shamela 21604, page 602) ; témoins : al-Kharashī et al-ʿAdawī (91/695) ; al-Mawwāq (21611/1231) ; ʿUlaysh (21614/816–817) ; at-Tawḍīḥ (14442/1118–1119)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-25",
    kitab: "haj", bab: "01", fasl: "13", ordre: 25,
    titre: "Où se placer après la deuxième",
    titre_ar: "وَتَيَاسُرُهُ فِي الثَّانِيَةِ",
    objectif: "Savoir où se placer pour invoquer Dieu après la deuxième stèle.",
    matn: "وَتَيَاسُرُهُ فِي الثَّانِيَةِ",
    regle_pratique: "Après la première stèle, avance un peu et laisse-la derrière toi. Après la deuxième, avance aussi, mais écarte-toi vers la gauche, là où la place est dégagée. Dans les deux cas, regarde vers la Kaʿba. C'est recommandé, rien de plus.",
    qualification: {
      hukm: "mandub",
      nature: "adab",
      effet_si_omis: "Rien : ailleurs, l'invocation est tout aussi permise."
    },
    explication: "Pourquoi à gauche ? Un commentateur du grand recueil d'al-Boukhārī l'explique joliment : pour être dans un endroit plat, où les cailloux des autres ne te tomberont pas sur la tête ! Le Prophète s'était mis là. Ibn ʿOumar l'avait vu, et il se mettait là aussi. Voilà tout le secret : on suit des pas. Les savants, ensuite, se sont penchés sur la phrase de Khalīl comme sur une carte au trésor : la stèle doit-elle être à ta gauche, ou toi à la sienne ? Retiens l'image simple. Tu avances, tu glisses vers la gauche, tu te tournes vers la Kaʿba, et tu laisses passer les autres.",
    aqwal: [
      { auteur: "Ibn al-Mawwāz (par al-Mawwāq)", avis: "Il jette sur la deuxième, s'en va vers la gauche, dans le creux de la vallée, et se tient devant elle, du côté de sa gauche, le visage vers la Kaʿba.", statut: "non_precise" },
      { auteur: "d'autres savants (Ibn ʿAbd as-Salām, par at-Tawḍīḥ)", avis: "L'avis de Mālik est que l'on se tient à la deuxième comme à la première ; aller vers la gauche est l'avis d'Ibn al-Mawwāz.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : recommandé, « وَتَيَاسُرُهُ فِي وُقُوفِهِ لِلدُّعَاءِ عِنْدَ الْجَمْرَةِ الثَّانِيَةِ » (al-Dardīr). Al-Dasūqī en corrige l'explication : on se place devant la stèle, du côté de sa gauche, si bien qu'elle se trouve à notre droite.",
    tarjih_hattab: null,
    tanbihat: [
      "Pour la grande stèle, on jette d'en bas, avec Minā à sa droite et La Mecque à sa gauche, puis on repart (al-Dardīr)."
    ],
    divergences: [
      "La stèle est à la gauche de celui qui invoque (al-Dardīr, al-Kharashī), ou à sa droite (al-Dasūqī, ʿUlaysh, d'après Ibn al-Mawwāz)."
    ],
    exemple: "Nour tient le plan à l'envers. « Donc la stèle est à ma gauche. » « Non, dit Sélim, c'est toi qui es à sa gauche. » « La gauche de la stèle ? Une stèle n'a pas de gauche ! » Ils tournent sur eux-mêmes au milieu du passage, comme deux aiguilles de boussole affolées. Un petit caillou rebondit sur l'épaule de Sélim. Puis un autre. Une vieille dame, très calme, les prend chacun par la manche, elle les emmène quelques pas plus loin, à gauche, là où il n'y a personne. Elle leur montre une direction du doigt. La Kaʿba. « Ici », dit-elle. Nour replie le plan.",
    erreurs_frequentes: [
      "Rester dans l'axe des tirs pour invoquer Dieu.",
      "Se tourner vers la stèle au lieu de se tourner vers la Kaʿba.",
      "Se disputer pour une place : c'est seulement recommandé."
    ],
    termes: [
      { ar: "رَمْيُ الْجِمَارِ", translit: "ramyou l-jimâr", def: "Lancer des cailloux à Minā, le jour du sacrifice et les jours qui suivent." }
    ],
    quiz: [
      { q: "Vers où se tourne-t-on pour invoquer Dieu après la deuxième stèle ?", choix: ["Vers la stèle", "Vers la Kaʿba", "Vers ʿArafa", "Vers le soleil"], bonne: 1, explication: "« وَوَجْهُهُ إلَى الْبَيْتِ » (Ibn al-Mawwāz, par al-Mawwāq)." },
      { q: "Pourquoi s'écarter ?", choix: ["Pour être vu", "Pour dormir", "Pour ramasser des cailloux", "Pour ne pas recevoir les cailloux des autres"], bonne: 3, explication: "« فِي مَكَان لَا يُصِيبُهُ فِيهِ الرَّمْيُ » (Ibn Ḥajar, par ʿUlaysh)." },
      { q: "Mise en situation : la foule empêche Nour d'aller à gauche. Que lui dis-tu ?", choix: ["« Mets-toi où tu peux, tu ne dois rien »", "« Recommence les sept cailloux »", "« Tu dois une bête »", "« Pousse un peu »"], bonne: 0, explication: "C'est seulement recommandé : « وَنُدِبَ تَيَاسُرُهُ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "136" },
    alertes: [
      "Al-Dasūqī dit qu'al-Dardīr suit ici al-Ḥaṭṭāb. Mais nous n'avons rien trouvé d'al-Ḥaṭṭāb sur ces mots à cet endroit de Mawāhib.",
      "Les lieux ont pu changer depuis ces textes. Sur place, suis les consignes.",
      "Al-Ḥaṭṭāb ne commente pas ces mots : la fiche s'appuie sur al-Dardīr et al-Dasūqī. La page indiquée est celle où ces mots prendraient place.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 52 (Shamela 21604, page 602) ; témoins : al-Kharashī (91/695) ; al-Mawwāq (21611/1231) ; ʿUlaysh (21614/816–817) ; at-Tawḍīḥ (14442/1118–1119)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-13-syn",
    type: "synthese",
    kitab: "haj", bab: "01", fasl: "13",
    titre: "Les jours de Minā : les nuits et les trois stèles",
    quiz: [
      { q: "Combien de nuits passe-t-on à Minā après la fête, si l'on ne part pas plus tôt ?", choix: ["Une", "Deux", "Trois", "Sept"], bonne: 2, explication: "« وَعَادَ لِلْمَبِيتِ بِمِنًى فَوْقَ الْعَقَبَةِ ثَلَاثًا » (Khalīl). Fiche 01." },
      { q: "Qui peut quitter Mouzdalifa pendant la nuit ?", choix: ["Les plus faibles", "Tout le monde", "Les chefs de groupe", "Personne"], bonne: 0, explication: "« وَتَقْدِيمُ الضَّعَفَةِ » (Khalīl). Fiche 06." },
      { q: "Les jours après la fête, à partir de quand les cailloux comptent-ils ?", choix: ["À partir de l'aube", "À partir de midi", "À partir du lever du soleil", "À partir du coucher"], bonne: 1, explication: "« مِنْ الزَّوَالِ لِلْغُرُوبِ » (Khalīl). Fiche 09." },
      { q: "Mise en situation : Nour pose son caillou au pied de la stèle, tout doucement. Que lui dis-tu ?", choix: ["« Très bien »", "« Pose-les tous ensemble »", "« Lance-le : posé, il ne compte pas »", "« Tu dois une bête »"], bonne: 2, explication: "« كَوْنُهُ بِرَمْيٍ لَا وَضْعٍ، أَوْ طَرْحٍ » (al-Dardīr). Fiche 11." },
      { q: "Ton caillou rebondit sur un sac, puis arrive à la stèle par sa force. Compte-t-il ?", choix: ["Non", "À moitié", "Seulement la nuit", "Oui"], bonne: 3, explication: "« وَإِنْ أَصَابَتْ غَيْرَهَا إنْ ذَهَبَتْ بِقُوَّةٍ » (Khalīl). Fiche 12." },
      { q: "Dans quel ordre jette-t-on ?", choix: ["Celle de la mosquée, celle du milieu, la grande", "La grande, celle du milieu, celle de la mosquée", "Celle du milieu d'abord", "Comme on veut"], bonne: 0, explication: "« وَبِتَرَتُّبِهِنَّ » (Khalīl). Fiche 16." },
      { q: "Mise en situation : Élie n'a jeté que cinq cailloux sur chaque stèle. Il s'en aperçoit une heure après. Que jette-t-il ?", choix: ["Deux sur chacune", "Deux, puis sept, puis sept", "Sept sur chacune", "Rien"], bonne: 1, explication: "« اعْتَدَّ بِالْخَمْسِ الْأُوَلِ » (Khalīl). Fiche 19." },
      { q: "Un caillou lancé à la fois pour soi et pour un enfant :", choix: ["Compte pour les deux", "Compte pour l'enfant", "Ne compte pour personne", "Compte pour soi"], bonne: 2, explication: "« لَا إنْ رَمَى الْحَصَاةَ الْوَاحِدَةَ عَنْهُ وَعَنْ غَيْرِهِ؛ لَمْ يُجْزِهِ » (al-Dardīr). Fiche 21." },
      { q: "Où s'arrête-t-on pour invoquer Dieu ?", choix: ["Après la grande seulement", "Après les trois", "Nulle part", "Après les deux premières"], bonne: 3, explication: "« وَوُقُوفُهُ إثْرَ الْأُولَيَيْنِ » (Khalīl). Fiche 24." }
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-398 */
]);
