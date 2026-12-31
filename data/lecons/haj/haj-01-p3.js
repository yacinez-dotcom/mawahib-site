/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 3 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tomes 2 et 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p2.js — haj-01-03 (faire faire le pèlerinage par un autre), à partir de la fiche 21.
   v1.0 : unité 359 — haj-01-03-21 à -26 (Mawāhib, t. 2, p. 556–559 ; al-Dardīr / al-Dasūqī, t. 2, p. 16–17)
          (2026-12-31) ; n° 2076 à 2085 ; témoins : al-Kharashī et al-ʿAdawī (91/647–649), al-Mawwāq (21611/1110–1114),
          ʿUlaysh (21614/731–735), at-Tawḍīḥ (14442/1001–1004).
   v1.1 : unité 360 — haj-01-03-27 à -31 (Mawāhib, t. 3, p. 2–4 ; al-Dardīr / al-Dasūqī, t. 2, p. 17–19)
          (2026-12-31) ; n° 2086 à 2099 ; témoins : al-Kharashī et al-ʿAdawī (91/649–651), al-Mawwāq (21611/1115–1118),
          ʿUlaysh (21614/735–738), at-Tawḍīḥ (14442/994–996, 1005–1006). */
App.data.ajouterFiches([
  /* Unité 359 — haj-01-03-21 à -26 : l'envoyé qui ne respecte pas le contrat */
  {
    id: "haj-01-03-21",
    kitab: "haj", bab: "01", fasl: "03", ordre: 21,
    titre: "On lui avait demandé le pèlerinage seul, et il y a joint une ʿoumra : cela compte, sauf si le défunt l'avait exigé",
    titre_ar: "أَوْ خَالَفَ إفْرَادًا لِغَيْرِهِ إنْ لَمْ يَشْتَرِطْهُ الْمَيِّتُ",
    objectif: "Savoir ce que vaut un pèlerinage fait autrement que prévu.",
    matn: "أَوْ خَالَفَ إفْرَادًا لِغَيْرِهِ إنْ لَمْ يَشْتَرِطْهُ الْمَيِّتُ",
    regle_pratique: "La famille avait demandé le pèlerinage seul, et l'envoyé y a joint une ʿoumra ? Le pèlerinage compte. Mais si c'est le défunt lui-même qui l'avait exigé, il ne compte pas.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Condition posée par la famille : le pèlerinage compte quand même. Condition posée par le défunt : il ne compte pas (fiches 24, 25 et 25b)."
    },
    explication: "Il y a trois façons de partir. La première : le pèlerinage seul. La deuxième : la ʿoumra d'abord, puis le pèlerinage la même année. La troisième : les deux réunis en une fois. On avait demandé la première, et l'envoyé a choisi une des deux autres. A-t-il trahi sa parole ? Dans ce qu'il a fait, il y a bien un pèlerinage : la famille a donc ce qu'elle voulait, et un peu plus. C'est accepté. Mais si le défunt l'avait écrit de sa main, il avait une raison. On ne sait peut-être pas laquelle ; on la respecte quand même.",
    aqwal: [
      { auteur: "Ibn Shās (par al-Mawwāq)", avis: "Le défunt l'avait exigé dans son testament : ce n'est pas accepté. La condition venait d'un autre : les savants divergent.", statut: "non_precise" },
      { auteur: "Mālik (par at-Tawḍīḥ)", avis: "La famille avait demandé le pèlerinage seul, il a fait la ʿoumra d'abord : c'est accepté. Ibn al-Qāsim disait non, puis il s'est rangé à cet avis.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par at-Tawḍīḥ)", avis: "Tout dépend de la ʿoumra : faite pour le défunt, c'est accepté ; faite pour lui-même, l'envoyé doit l'argent.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Quand c'est accepté, l'envoyé paie lui-même la bête à sacrifier, car il l'a voulu. Il reçoit tout son salaire, et rien de plus.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنَّهُ يُجْزِئُ فِيهِمَا », c'est accepté dans les deux cas ; si le défunt l'avait exigé, « فَلَا يُجْزِئُ غَيْرُ الْإِفْرَادِ », rien d'autre que le pèlerinage seul n'est accepté (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb précise que Khalīl suit ici « أَحَدُ الْقَوْلَيْنِ », l'un des deux avis de l'école.",
      "Pourquoi cette différence ? Le défunt tenait à cette façon de faire : « لِتَعَلُّقِ غَرَضِهِ بِهِ » (al-Dasūqī). Les autres parlent seulement en son nom (ʿUlaysh)."
    ],
    divergences: [],
    exemple: "« Et voilà, annonce Thaddée en posant un sac de dattes. Le pèlerinage, et une ʿoumra en prime. » Les deux sœurs se regardent. « On avait dit le pèlerinage seul. » Il se fige. « C'est votre père qui l'avait écrit ? » « Non. C'est nous. On trouvait ça plus simple. » Il recommence à respirer. « Alors cela compte. Et la bête, je l'ai payée moi-même. » L'aînée ouvre le sac. « Encore heureux. »",
    erreurs_frequentes: [
      "Changer la façon de faire sans regarder qui avait posé la condition.",
      "Réclamer un supplément pour une ʿoumra que personne n'avait demandée."
    ],
    termes: [
      { ar: "إِفْرَاد", translit: "ifrâd", def: "Faire le pèlerinage seul, sans y joindre de ʿoumra." },
      { ar: "قِرَان", translit: "qirân", def: "Réunir la ʿoumra et le pèlerinage en une seule fois, par l'intention." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "عُمْرَة", translit: "ʿoumra", def: "Visite de la Kaʿba : les sept tours et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage, sans se tenir à ʿArafa." }
    ],
    quiz: [
      { q: "Les héritiers avaient demandé le pèlerinage seul. L'envoyé y a joint une ʿoumra. Que vaut le pèlerinage ?", choix: ["Il est nul", "Il compte pour l'envoyé", "Il compte pour moitié", "Il compte"], bonne: 3, explication: "« أَوْ خَالَفَ إفْرَادًا لِغَيْرِهِ إنْ لَمْ يَشْتَرِطْهُ الْمَيِّتُ » (Khalīl)." },
      { q: "Qui paie la bête à sacrifier, dans ce cas ?", choix: ["Les héritiers", "Le défunt", "L'envoyé", "Personne"], bonne: 2, explication: "« لِأَنَّهُ تَعَمَّدَ سَبَبَ ذَلِكَ » (Sanad, par al-Ḥaṭṭāb) : il l'a voulu." },
      { q: "Mise en situation : un testament dit : « Le pèlerinage seul, sans ʿoumra. » Ludivine, l'envoyée, veut y joindre une ʿoumra pour bien faire. Que lui dit-on ?", choix: ["« Bonne idée, c'est mieux »", "« Non : c'est le défunt qui l'a exigé »", "« Oui, si tu ne le dis pas »", "« Oui, si tu es rapide »"], bonne: 1, explication: "« وَإِنْ اشْتَرَطَ الْمَيِّتُ فَلَا يُجْزِئُهُ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "556" },
    alertes: [
      "Le statut « obligatoire » vise le respect du contrat. Khalīl, lui, dit seulement si le pèlerinage est accepté ou non.",
      "Texte d'al-Kharashī (91/647) : « أَفْرَادَ الْغَيْرَةِ » ; lire « إفْرَادًا لِغَيْرِهِ » (Mawāhib, al-Dardīr, ʿUlaysh) (n° 1982).",
      "Texte d'al-Mawwāq (21611/1110) : « وَبَيْنَ أَنْ يَقْصِدَ بِهَا نَفْسَهُ فَيُجْزِئَهُ », « et c'est accepté » ; lire « فَلَا يُجْزِئُهُ », « et ce n'est pas accepté » : la phrase oppose les deux cas (at-Tawḍīḥ) (n° 2076). Le sens s'inverse.",
      "Les trois façons de faire le pèlerinage seront étudiées en détail plus loin dans le livre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 16 (Shamela 21604, page 566) ; témoins : al-Kharashī et al-ʿAdawī (91/647–648) ; al-Mawwāq (21611/1110) ; ʿUlaysh (21614/731–732) ; at-Tawḍīḥ (14442/1003–1004)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-22",
    kitab: "haj", bab: "01", fasl: "03", ordre: 22,
    titre: "Les autres changements de ce genre ne sont pas acceptés",
    titre_ar: "وَإِلَّا فَلَا كَتَمَتُّعٍ بِقِرَانٍ أَوْ عَكْسِهِ أَوْ هُمَا بِإِفْرَادٍ",
    objectif: "Savoir quels changements ne sont jamais acceptés.",
    matn: "وَإِلَّا فَلَا كَتَمَتُّعٍ بِقِرَانٍ أَوْ عَكْسِهِ أَوْ هُمَا بِإِفْرَادٍ",
    regle_pratique: "On avait demandé d'y joindre une ʿoumra, d'une façon précise, et l'envoyé a fait autrement ? Ce n'est pas accepté, que la demande vienne du défunt ou de sa famille. Même s'il pense avoir fait mieux.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Le pèlerinage ne compte pas pour le contrat. Les fiches 24, 25 et 25b disent s'il est annulé ou à refaire."
    },
    explication: "Dans la fiche précédente, on avait demandé le moins, et l'envoyé avait donné le plus. Ici, c'est différent. On avait demandé la ʿoumra d'abord, et il a réuni les deux. Ou l'inverse. Ou bien on voulait une ʿoumra en plus, et il a fait le pèlerinage seul. Quatre cas, une réponse : non. Pourtant, chez les malikites, le pèlerinage seul est le meilleur des trois ! C'est vrai, et cela ne change rien. On le paie pour ce qui est écrit, pas pour ce qui est meilleur. Quelqu'un qu'on engage pour une ʿoumra, et qui fait un pèlerinage, n'a pas fait la ʿoumra.",
    aqwal: [
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Les quatre changements ne sont pas acceptés. Le salaire dépend de la condition du contrat, et l'on ne regarde rien d'autre.", statut: "non_precise" },
      { auteur: "Khalīl (al-Manāsik, par al-Mawwāq)", avis: "On lui a demandé de réunir les deux, il a fait le pèlerinage seul : ce n'est pas accepté, car ce n'est pas ce que l'on voulait.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Ḥaṭṭāb)", avis: "À propos d'al-Qarāfī, qui refuse les changements faits à la place de la ʿoumra d'abord : il dit ne pas connaître cet avis.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لَمْ يَجْزِهِ وَسَوَاءٌ كَانَ الشَّرْطُ فِيمَا بَعْدَ الْكَافِ مِنْ الْمَيِّتِ، أَوْ غَيْرِهِ », ce n'est pas accepté, que la condition vienne du défunt ou d'un autre (al-Dardīr).",
    tarjih_hattab: "Il répond à Ibn ʿArafa que l'avis est connu : « قَدْ تَقَدَّمَ أَنَّهُ نَصَّ عَلَيْهِ صَاحِبُ الطِّرَازِ », Sanad l'a écrit noir sur blanc.",
    tanbihat: [
      "L'envoyé a fait le pèlerinage seul, puis il ajoute une ʿoumra après coup pour se rattraper : cela ne suffit pas non plus (Sanad, par al-Ḥaṭṭāb).",
      "Pour Sanad, ce que l'envoyé a fait autrement que prévu compte pour lui-même. Al-Ḥaṭṭāb comprend : comme un acte en plus, et non comme son pèlerinage obligatoire."
    ],
    divergences: [],
    exemple: "Le menuisier a livré une armoire. Magnifique, en chêne. « J'avais commandé une table », dit Léonie. « Une armoire, c'est mieux ! » Elle tourne autour, passe la main sur le bois. « C'est mieux, oui. Où est-ce que je mange ? » Pascal, qui part demain pour un défunt, assiste à la scène sans un mot. Le soir, il ressort son contrat et le relit, ligne par ligne, un crayon à la main.",
    erreurs_frequentes: [
      "Se dire : « C'est mieux, donc ils seront contents. »",
      "Croire que la famille, contrairement au défunt, ne peut rien exiger."
    ],
    termes: [
      { ar: "إِفْرَاد", translit: "ifrâd", def: "Faire le pèlerinage seul, sans y joindre de ʿoumra." },
      { ar: "قِرَان", translit: "qirân", def: "Réunir la ʿoumra et le pèlerinage en une seule fois, par l'intention." },
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." }
    ],
    quiz: [
      { q: "On avait demandé la ʿoumra d'abord, puis le pèlerinage. L'envoyé a réuni les deux. Qu'en dit-on ?", choix: ["C'est accepté : les deux sont faits", "C'est mieux payé", "C'est accepté si la famille l'avait demandé", "Ce n'est pas accepté"], bonne: 3, explication: "« كَتَمَتُّعٍ بِقِرَانٍ أَوْ عَكْسِهِ » (Khalīl)." },
      { q: "De quoi dépend le salaire ?", choix: ["De ce qui est le plus méritoire", "De ce qui est écrit dans le contrat", "De la fatigue du voyage", "De l'avis des voisins"], bonne: 1, explication: "« الْأُجْرَةُ مُتَعَلِّقَةٌ بِشَرْطِ الْإِجَارَةِ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : une famille demande à Marcelin de réunir la ʿoumra et le pèlerinage. Il pense faire mieux avec le pèlerinage seul. Que lui conseille-t-on ?", choix: ["De faire ce que dit le contrat", "De faire ce qu'il croit meilleur", "De tirer au sort", "De rentrer sans rien faire"], bonne: 0, explication: "« أَوْ هُمَا بِإِفْرَادٍ » (Khalīl) : ce changement-là n'est pas accepté non plus." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "556–557" },
    alertes: [
      "Les textes parlent aussi de l'envoyé qui a oublié ce qu'on lui avait demandé et ne peut plus joindre personne : il fait ce qui est le meilleur, le pèlerinage seul, et l'on juge ensuite (al-ʿAdawī). Aujourd'hui, un appel suffit souvent.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 16 (Shamela 21604, page 566) ; témoins : al-Kharashī et al-ʿAdawī (91/648) ; al-Mawwāq (21611/1110–1111) ; ʿUlaysh (21614/732) ; at-Tawḍīḥ (14442/1002)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-23",
    kitab: "haj", bab: "01", fasl: "03", ordre: 23,
    titre: "Ni de changer le lieu d'entrée que l'on avait fixé",
    titre_ar: "أَوْ مِيقَاتًا شُرِطَ",
    objectif: "Savoir si l'envoyé peut choisir un autre lieu d'entrée.",
    matn: "أَوْ مِيقَاتًا شُرِطَ",
    regle_pratique: "Le contrat fixe le lieu où entrer en état de pèlerinage ? L'envoyé le respecte. S'il y entre ailleurs, ou après l'avoir dépassé, ce n'est pas accepté. S'il y entre avant d'y arriver, c'est accepté.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Année fixée et passée : il rend l'argent. Sinon, il refait le pèlerinage à partir du lieu convenu."
    },
    explication: "Autour de La Mecque, chaque route a son lieu d'entrée. Le contrat dit : « Tu entreras en état de pèlerinage ici. » L'envoyé prend une autre route et entre ailleurs. Ce n'est pas accepté, même si cet autre lieu est celui du pays du défunt. Et s'il est passé devant sans rien faire ? Il peut encore revenir sur ses pas et y entrer : tout va bien. Et s'il y est entré plus tôt, à une étape avant ? Tout va bien aussi : il passera devant le lieu convenu en état de pèlerinage. Il en a fait plus, pas moins.",
    aqwal: [
      { auteur: "Mālik (al-Mawwāziyya, par al-Ḥaṭṭāb)", avis: "Il a dépassé le lieu convenu : il doit un autre pèlerinage, car il n'a pas respecté le contrat.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "On avait fixé le lieu, il est entré en état de pèlerinage ailleurs : il doit le remplacer.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "D'après l'apparence de l'école, ce n'est pas accepté. Il déduit aussi un avis contraire, d'un autre cas. Avant le lieu convenu : rien à lui reprocher.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il entre par un autre lieu, « أَوْ تَجَاوَزَهُ حَلَالًا، ثُمَّ أَحْرَمَ بَعْدَهُ », ou il le dépasse et n'entre qu'après ; « فَلَا يُجْزِئُهُ », ce n'est pas accepté (al-Dardīr). Avant le lieu, c'est accepté (al-Dasūqī, d'après Sanad).",
    tarjih_hattab: "Rien n'était écrit, et c'est alors le lieu du pays du défunt qui s'impose (fiche 04). L'envoyé ne le respecte pas ? D'après l'avis le plus fort, « أَنَّهُ لَا يُجْزِئُهُ », ce n'est pas accepté non plus.",
    tanbihat: [
      "Les mots de Khalīl, « un lieu fixé par condition », laissaient croire le contraire quand rien n'est écrit. Al-Ḥaṭṭāb le relève ; al-Dardīr arrive à la même conclusion que lui."
    ],
    divergences: [],
    exemple: "L'autocar file dans la nuit. Aurèle se réveille en sursaut. « C'était là ? » Son voisin regarde par la vitre. « Il y a dix minutes. » Aurèle remonte l'allée en s'accrochant aux sièges et montre une feuille au chauffeur. « Mon contrat dit : ici. Pas plus loin. » Le chauffeur soupire, puis ralentit. « Il y a une station. Vous trouverez quelqu'un qui remonte. » Aurèle a déjà son sac à la main.",
    erreurs_frequentes: [
      "Choisir le lieu le plus pratique, sans relire le contrat.",
      "Penser que l'on ne peut plus rien réparer une fois le lieu dépassé, alors que l'on peut encore y revenir."
    ],
    termes: [
      { ar: "مِيقَات", translit: "mîqât", def: "Lieu, ou moment, fixé pour entrer en état de pèlerinage." },
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." }
    ],
    quiz: [
      { q: "Le contrat fixait un lieu d'entrée. L'envoyé est entré en état de pèlerinage par un autre. Qu'en dit-on ?", choix: ["C'est accepté : tous les lieux se valent", "C'est accepté s'il est fatigué", "C'est accepté si la route était plus courte", "Ce n'est pas accepté"], bonne: 3, explication: "« أَوْ مِيقَاتًا شُرِطَ » (Khalīl)." },
      { q: "Il est entré en état de pèlerinage avant d'arriver au lieu convenu. Qu'en dit-on ?", choix: ["Il recommence", "Il paie une amende", "C'est accepté", "Le contrat est annulé"], bonne: 2, explication: "« فَإِنْ أَحْرَمَ قَبْلَهُ فَلَا شَيْءَ عَلَيْهِ لِأَنَّهُ زَادَ » (Sanad, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Hermine a dépassé le lieu convenu sans être entrée en état de pèlerinage. Elle s'en rend compte aussitôt. Que fait-elle ?", choix: ["Elle y entre là où elle est", "Elle attend d'être à La Mecque", "Elle rentre chez elle", "Elle revient au lieu convenu et y entre"], bonne: 3, explication: "« وَإِنْ جَاوَزَ الْمِيقَاتَ ثُمَّ رَجَعَ فَأَحْرَمَ مِنْهُ فَلَا شَيْءَ عَلَيْهِ » (Sanad, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "557" },
    alertes: [
      "Texte de Mawāhib (569/1107) : « أَوْ مِيقَاتُ شَرْطٍ » ; al-Kharashī : « شَرَطَ » ; lire « أَوْ مِيقَاتًا شُرِطَ », « un lieu fixé par condition » (al-Dardīr, ʿUlaysh, al-Mawwāq) (n° 1983).",
      "Texte d'al-Kharashī (91/648) : « وَفَاتَ رَدُّ الْمَالِ », « et le remboursement est manqué » ; lire « وَفَاتَ رَدَّ الْمَالَ », « et l'année est passée : il rend l'argent » (at-Tawḍīḥ, même règle) (n° 2077). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 16 (Shamela 21604, page 566) ; témoins : al-Kharashī et al-ʿAdawī (91/648) ; al-Mawwāq (21611/1111–1112) ; ʿUlaysh (21614/732) ; at-Tawḍīḥ (14442/1003)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-24",
    kitab: "haj", bab: "01", fasl: "03", ordre: 24,
    titre: "Si l'année était fixée, ce changement annule le contrat ; un pèlerinage manqué aussi",
    titre_ar: "وَفُسِخَتْ إنْ عُيِّنَ الْعَامُ أَوْ عُدِمَ",
    objectif: "Savoir quand le contrat est annulé.",
    matn: "وَفُسِخَتْ إنْ عُيِّنَ الْعَامُ أَوْ عُدِمَ",
    regle_pratique: "L'année était fixée, et elle passe sans le pèlerinage demandé ? Le contrat peut être annulé. Cela vaut si l'envoyé l'a manqué, ou s'il l'a fait d'une façon qui n'est pas acceptée. Les deux peuvent aussi s'accorder pour attendre l'année suivante.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "L'envoyé qui n'a pas respecté le contrat rend l'argent. Celui qui a été empêché, par une maladie par exemple, garde la part du trajet déjà fait."
    },
    explication: "Le contrat disait : cette année. L'année est finie. Le pèlerinage promis n'existe pas, et ne pourra plus exister : on ne revient pas en arrière. Alors, on se rend ce que l'on se doit. L'envoyé a changé ce qui était écrit ? Il rend l'argent. Il est tombé malade en route ? On lui paie le chemin déjà parcouru. Est-ce une fin obligatoire ? Pas si les deux veulent continuer : ils attendent, d'un commun accord. Et sans année fixée ? Le contrat tient toujours, et l'envoyé repart, sauf dans les cas de la fiche 25.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Il a manqué le pèlerinage par maladie ou autrement : on lui paie la distance parcourue, et le reste du contrat est annulé, si l'année était fixée.", statut: "non_precise" },
      { auteur: "Ibn Abī Zayd (par al-Dasūqī)", avis: "Si les deux sont d'accord pour attendre l'année suivante, c'est permis.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Il a laissé le pèlerinage sans excuse, ou il l'a rendu invalide : les héritiers choisissent entre annuler et attendre.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par ʿUlaysh)", avis: "Manqué, empêché ou rendu invalide, c'est la même règle : annulé si l'année était fixée, à refaire sinon.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فُسِخَتْ الْإِجَارَةُ فِيهَا بَلَاغًا أَوْ ضَمَانًا », le contrat est annulé, quel que soit son type, si l'année était fixée ; « وَرَدَّ الْمَالَ », et il rend l'argent (al-Dardīr, pour les changements non acceptés). « مَنْ أَرَادَهُ لَهُ ذَلِكَ » : l'annulation est au choix de celui qui la veut (al-Dasūqī).",
    tarjih_hattab: "Khalīl a dit plus haut que l'envoyé peut attendre l'année suivante. D'après cela, « فَالظَّاهِرُ أَنَّ الْجَارِيَ عَلَيْهِ أَنَّ الْإِجَارَةَ لَا تَنْفَسِخُ » : le contrat ne serait pas annulé. Ou bien « annulé » veut dire que les héritiers ont le choix.",
    tanbihat: [
      "Le dernier mot de Khalīl peut désigner le pèlerinage manqué, ou l'envoyé lui-même : mort, devenu fou, ou sorti de l'islam (al-Dardīr)."
    ],
    divergences: [
      "L'envoyé a laissé le pèlerinage sans excuse. Pour Sanad, les héritiers ont le choix. Pour aṭ-Ṭafī, qui suit Ibn Rushd, la règle est la même que pour les autres cas (ʿUlaysh).",
      "Al-Ḥaṭṭāb voyait une contradiction entre cette phrase de Khalīl et la fiche 06. Al-Dasūqī la lève : dans les deux cas, on attend si les deux sont d'accord."
    ],
    exemple: "Les valises sont encore dans l'entrée. « L'avion n'est jamais parti », raconte Fernand. « Et le contrat disait cette année », répond Adélaïde. Ils boivent leur café sans parler. « Tu veux qu'on arrête là ? » Elle regarde le calendrier au mur, avec la date entourée en rouge. « Tu repartirais ? » « Demain, si je pouvais. » Elle décroche le calendrier. « Alors on en achète un autre, et on entoure la même date. »",
    erreurs_frequentes: [
      "Croire que l'année écrite n'a pas d'importance.",
      "Annuler en refusant de payer la part du trajet déjà faite à celui qui est tombé malade."
    ],
    termes: [
      { ar: "فَسْخ", translit: "faskh", def: "Annulation d'un contrat : chacun reprend ce qu'il a donné." },
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." }
    ],
    quiz: [
      { q: "L'année était fixée, et elle est passée sans le pèlerinage demandé. Que devient le contrat ?", choix: ["Il double de prix", "Il peut être annulé", "Il passe aux enfants de l'envoyé", "Il dure toute la vie"], bonne: 1, explication: "« وَفُسِخَتْ إنْ عُيِّنَ الْعَامُ أَوْ عُدِمَ » (Khalīl)." },
      { q: "Les deux préfèrent attendre l'année suivante. Est-ce permis ?", choix: ["Non, jamais", "Seulement si le juge signe", "Oui, d'un commun accord", "Seulement s'ils sont de la même famille"], bonne: 2, explication: "« فَإِنْ تَرَاضَيَا عَلَى الْبَقَاءِ لِقَابِلٍ جَازَ » (al-Dasūqī)." },
      { q: "Mise en situation : l'année était fixée. Eugénie est tombée malade à mi-chemin et a manqué le pèlerinage. Elle était engagée à prix fixé, et l'on annule le contrat. Que lui doit-on ?", choix: ["Rien du tout", "La part du trajet déjà faite", "Le double du prix", "Le prix entier"], bonne: 1, explication: "« لَهُ مِنْ الْأُجْرَةِ بِحَسَبِ مَا سَارَ » (al-Lakhmī, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "557–558" },
    alertes: [
      "Texte de Mawāhib et d'al-Mawwāq : « وَعُدِمَ » ; la fiche suit « أَوْ عُدِمَ » (al-Dardīr, ʿUlaysh). Al-Dardīr et ʿUlaysh signalent les deux copies (n° 1984). Dans les deux lectures, l'année est fixée.",
      "Texte de ʿUlaysh (21614/733) : « وَلَهُ الْبَقَاءُ الْقَابِلُ » ; lire « وَلَهُ الْبَقَاءُ لِقَابِلٍ », « il peut attendre l'année suivante » (al-Dasūqī) (n° 2078).",
      "La fiche ne tranche aucun contrat réel : en cas de désaccord, on consulte un savant et un juriste.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 16–17 (Shamela 21604, pages 566–567) ; témoins : al-Kharashī et al-ʿAdawī (91/648) ; al-Mawwāq (21611/1112) ; ʿUlaysh (21614/732–733)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-25",
    kitab: "haj", bab: "01", fasl: "03", ordre: 25,
    titre: "Annulé aussi, sans année fixée, s'il a réuni les deux en une fois, ou s'il a gardé le pèlerinage pour lui",
    titre_ar: "كَغَيْرِهِ وَقَرَنَ أَوْ صَرَفَهُ لِنَفْسِهِ",
    objectif: "Connaître les deux manquements qui annulent le contrat dans tous les cas.",
    matn: "كَغَيْرِهِ وَقَرَنَ أَوْ صَرَفَهُ لِنَفْسِهِ",
    regle_pratique: "Même sans année fixée, le contrat est annulé dans deux cas. L'envoyé a réuni la ʿoumra et le pèlerinage alors qu'on voulait autre chose. Ou bien il a commencé pour le défunt, puis il a gardé le pèlerinage pour lui.",
    qualification: {
      hukm: "haram",
      nature: "mubtil",
      effet_si_omis: "Il rend l'argent. S'il a gardé le pèlerinage pour lui, celui-ci ne compte ni pour le défunt, ni pour lui."
    },
    explication: "Pourquoi être si sévère, puisqu'il pourrait repartir l'an prochain ? Parce que ces deux manquements ne se voient pas. Celui qui fait le pèlerinage seul et celui qui réunit les deux font les mêmes gestes. La différence est dans l'intention, et personne ne lit dans un cœur. S'il l'a fait une fois, il peut recommencer sans que l'on en sache rien. Le deuxième cas est plus triste encore. Il entre en état de pèlerinage pour le défunt. En chemin, il se dit : « Après tout, ce sera pour moi. » Trop tard : un pèlerinage commencé ne change pas de propriétaire. Il ne l'a plus fait pour le défunt, et il ne l'a pas gagné pour lui.",
    aqwal: [
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Il commence pour le défunt, puis garde le pèlerinage pour lui : cela ne compte ni pour l'un, ni pour l'autre, et il n'a droit à aucun salaire.", statut: "non_precise" },
      { auteur: "Al-Qarāfī (adh-Dhakhīra, par al-Kharashī)", avis: "Même réponse : cela ne compte pour aucun des deux.", statut: "non_precise" },
      { auteur: "Ibn Shās (par al-Mawwāq)", avis: "S'il a eu l'intention pour lui-même, le contrat est annulé, sauf si l'année n'était pas fixée.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : s'il l'a gardé pour lui, « لَمْ يَجْزِ عَنْ وَاحِدٍ مِنْهُمَا وَيُفْسَخُ مُطْلَقًا », cela ne compte pour aucun des deux et le contrat est toujours annulé (al-Dardīr). Annulé aussi, sans année fixée, s'il a réuni les deux alors que le défunt voulait le pèlerinage seul, ou que l'on voulait la ʿoumra d'abord.",
    tarjih_hattab: "Pour celui qui devait faire la ʿoumra d'abord et a réuni les deux, il n'a trouvé aucun texte. Il pense que la règle est la même : « الظَّاهِرَ أَنَّ حُكْمَهَا وَحُكْمَ الْأُولَى سَوَاءٌ ».",
    tanbihat: [
      "Autre cas : dès le début, il entre en état de pèlerinage pour lui-même. Le pèlerinage compte alors pour lui. Le contrat est annulé si l'année était fixée ; sinon, les savants divergent (al-Dasūqī)."
    ],
    divergences: [
      "Al-Dardīr et ʿUlaysh ajoutent un cas : on voulait une ʿoumra en plus, et il a fait le pèlerinage seul. Al-ʿAdawī rapporte une objection : cela se voit, il n'y a donc pas de raison d'annuler."
    ],
    exemple: "La lettre fait une page, et Siméon l'a recommencée cinq fois. « Je suis parti pour votre mari. À ʿArafa, j'ai pensé à moi. J'ai changé mon intention. Personne ne l'a vu. » Joséphine la lit debout, puis s'assoit. Dans l'enveloppe, il y a aussi l'argent, tout l'argent. Elle reste longtemps devant la fenêtre. Puis elle prend un stylo. « Personne ne l'avait vu, en effet. Merci de me l'avoir dit. »",
    erreurs_frequentes: [
      "Croire qu'une intention changée en route ne regarde personne.",
      "Penser que l'on peut reprendre pour soi un pèlerinage commencé pour un autre."
    ],
    termes: [
      { ar: "قِرَان", translit: "qirân", def: "Réunir la ʿoumra et le pèlerinage en une seule fois, par l'intention." },
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." },
      { ar: "فَسْخ", translit: "faskh", def: "Annulation d'un contrat : chacun reprend ce qu'il a donné." }
    ],
    quiz: [
      { q: "L'envoyé commence pour le défunt, puis décide que le pèlerinage sera pour lui. Pour qui compte-t-il ?", choix: ["Pour le défunt", "Pour l'envoyé", "Pour les deux", "Pour aucun des deux"], bonne: 3, explication: "« لَمْ يَجْزِ عَنْ وَاحِدٍ مِنْهُمَا » (al-Dardīr)." },
      { q: "Pourquoi ne le laisse-t-on pas recommencer, s'il a réuni les deux contre la volonté du défunt ?", choix: ["Parce que cela ne se voit pas : il pourrait le refaire", "Parce que la route est trop longue", "Parce que le prix a augmenté", "Parce qu'il est trop âgé"], bonne: 0, explication: "« لِأَنَّ عَدَاءَهُ خَفِيٌّ » (al-Dasūqī)." },
      { q: "Mise en situation : Odon est entré en état de pèlerinage pour un défunt. En route, il a envie de le garder pour lui. Que lui dit-on ?", choix: ["« Fais-le, personne ne le saura »", "« Partage en deux »", "« Garde ton intention pour le défunt »", "« Rends la moitié de l'argent »"], bonne: 2, explication: "« ثُمَّ صَرَفَهُ لِنَفْسِهِ لَمْ يُجْزِ عَنْ وَاحِدٍ مِنْهُمَا » (al-Qarāfī, par al-Kharashī) : il y perdrait tout." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "558" },
    alertes: [
      "Texte de Mawāhib : « كَغَيْرِهِ أَوْ قَرَنَ » ; al-Ḥaṭṭāb préfère lui-même la lecture avec « et » : « وَقَرَنَ » (al-Dardīr, ʿUlaysh) (n° 1984).",
      "Texte d'al-ʿAdawī (91/649) : « لَمْ يَجُزْ عَنْ وَاحِدٍ », « ce n'est pas permis » ; lire « لَمْ يُجْزِ », « cela ne compte pas » (al-Kharashī, même page) (n° 2079). Le sens change.",
      "Celui à qui c'est arrivé demande conseil à un savant : la fiche ne tranche pas son cas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 17 (Shamela 21604, page 567) ; témoins : al-Kharashī et al-ʿAdawī (91/648–649) ; al-Mawwāq (21611/1112–1113) ; ʿUlaysh (21614/733) ; at-Tawḍīḥ (14442/1001, 1003)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-25b",
    kitab: "haj", bab: "01", fasl: "03", ordre: 25,
    titre: "Mais s'il a fait la ʿoumra d'abord, puis le pèlerinage, il recommence l'année suivante",
    titre_ar: "وَأَعَادَ إنْ تَمَتَّعَ",
    objectif: "Savoir quand l'envoyé a droit à une deuxième chance.",
    matn: "وَأَعَادَ إنْ تَمَتَّعَ",
    regle_pratique: "Sans année fixée, l'envoyé a fait la ʿoumra d'abord, puis le pèlerinage, alors qu'on lui avait demandé autre chose ? Quand cela n'est pas accepté, le contrat continue. Il refait le pèlerinage l'année suivante, comme prévu.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si l'année était fixée, il n'y a pas de deuxième chance : le contrat est annulé (fiche 24)."
    },
    explication: "La fiche précédente annulait tout. Ici, on donne une deuxième chance. Pourquoi ? Celui qui fait la ʿoumra d'abord ne peut pas le cacher : ses gestes le montrent. S'il recommence l'an prochain, on le saura encore. On peut donc lui faire confiance, les yeux ouverts. Deux cas sont visés. Le défunt voulait le pèlerinage seul. Ou bien on voulait les deux réunis, que la demande vienne du défunt ou d'un autre. Khalīl lui-même n'était pas convaincu par cette raison : si l'on se méfie des intentions, dit-il, il ne faudrait jamais engager personne ! La règle reste pourtant celle-là.",
    aqwal: [
      { auteur: "Ibn ʿAbd as-Salām (par at-Tawḍīḥ)", avis: "Le défunt voulait le pèlerinage seul, et il a fait la ʿoumra d'abord : le contrat tient, et il recommence, si l'année n'était pas fixée.", statut: "non_precise" },
      { auteur: "Ibn Shās (par al-Mawwāq)", avis: "S'il a fait la ʿoumra d'abord, il refait le pèlerinage. S'il a réuni les deux, le contrat est annulé : il a trahi la confiance, et il pourrait recommencer.", statut: "non_precise" },
      { auteur: "Khalīl (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "La raison donnée se discute : si l'on tenait compte du risque sur l'intention, ce contrat ne serait jamais permis.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il refait le pèlerinage « فِي عَامٍ قَابِلٍ وَلَا تُفْسَخُ الْإِجَارَةُ », l'année suivante, et le contrat n'est pas annulé ; « لِأَنَّ عَدَاءَهُ ظَاهِرٌ », car son manquement se voit (al-Dardīr).",
    tarjih_hattab: "On voulait les deux réunis, et il a fait la ʿoumra d'abord : il n'a trouvé aucun texte. Il pense que la règle est la même : « وَالظَّاهِرُ أَنَّ حُكْمَهُمَا سَوَاءٌ ».",
    tanbihat: [
      "Il s'en rend compte à temps : après la ʿoumra, il retourne au pays d'où il est parti, puis il refait le pèlerinage comme demandé, la même année. « فَيُجْزِئُهُ وَهَذَا ظَاهِرٌ » : c'est accepté, et c'est clair (al-Ḥaṭṭāb).",
      "Al-Dardīr en tire une autre règle : celui qui a changé le lieu d'entrée, sans année fixée, repart lui aussi l'année suivante (fiche 23)."
    ],
    divergences: [],
    exemple: "« Tu sais ce qui te sauve ? » demande Gudule en resservant de la soupe. Bertin secoue la tête. « Tu ne sais pas mentir. Tu m'as envoyé la photo de ta ʿoumra. » « J'étais content. » « Mon oncle avait écrit : le pèlerinage seul. » Il repose sa cuillère. « Donc j'ai tout perdu ? » « Non. L'année n'était pas écrite. Tu repars. » Elle pousse le pain vers lui. « Et cette fois, tu m'enverras une photo de l'autre chose. »",
    erreurs_frequentes: [
      "Croire que toute erreur de l'envoyé met fin au contrat.",
      "Refaire le pèlerinage de la même façon, au lieu de suivre ce qui était demandé."
    ],
    termes: [
      { ar: "تَمَتُّع", translit: "tamattouʿ", def: "Façon de faire le pèlerinage qui demande un sacrifice ou, si l'on n'en a pas les moyens, dix jours de jeûne." },
      { ar: "إِفْرَاد", translit: "ifrâd", def: "Faire le pèlerinage seul, sans y joindre de ʿoumra." },
      { ar: "فَسْخ", translit: "faskh", def: "Annulation d'un contrat : chacun reprend ce qu'il a donné." }
    ],
    quiz: [
      { q: "Le défunt voulait le pèlerinage seul, sans fixer d'année. L'envoyé a fait la ʿoumra d'abord. Que fait-il ?", choix: ["Il garde l'argent : c'est accepté", "Il perd le contrat", "Il jeûne un mois", "Il refait le pèlerinage l'année suivante"], bonne: 3, explication: "« وَأَعَادَ إنْ تَمَتَّعَ » (Khalīl)." },
      { q: "Pourquoi a-t-il droit à une deuxième chance ?", choix: ["Parce qu'il s'est excusé", "Parce que c'est moins cher", "Parce que son manquement se voit", "Parce que la famille l'aime bien"], bonne: 2, explication: "« لِأَنَّ عَدَاءَهُ ظَاهِرٌ يُمْكِنُ الِاطِّلَاعُ عَلَيْهِ » (al-Dardīr)." },
      { q: "Mise en situation : le même manquement, mais le contrat de Cunégonde fixait l'année, et cette année est finie. Que lui dit-on ?", choix: ["« Repars l'an prochain, le contrat t'y oblige »", "« C'est accepté »", "« Attends dix ans »", "« Le contrat est annulé »"], bonne: 3, explication: "« وَفُسِخَتْ إنْ عُيِّنَ الْعَامُ » (Khalīl) : la deuxième chance vaut quand l'année n'est pas fixée." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "558–559" },
    alertes: [
      "Texte de ʿUlaysh (21614/734) : « أَوْ تُفْسَخُ الْإِجَارَةُ », « ou le contrat est annulé » ; lire « وَلَا تُفْسَخُ », « et le contrat n'est pas annulé » (al-Dardīr) (n° 2080). Le sens s'inverse.",
      "Les textes lus ne disent pas qui paie ce second voyage. La fiche ne tranche pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 17 (Shamela 21604, page 567) ; témoins : al-Kharashī et al-ʿAdawī (91/648) ; al-Mawwāq (21611/1110, 1113) ; ʿUlaysh (21614/734) ; at-Tawḍīḥ (14442/1003)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-26",
    kitab: "haj", bab: "01", fasl: "03", ordre: 26,
    titre: "L'envoyé a fait d'abord une ʿoumra pour lui-même : le contrat tient-il ? Deux lectures",
    titre_ar: "وَهَلْ تَنْفَسِخُ إنْ اعْتَمَرَ عَنْ نَفْسِهِ فِي الْمُعَيَّنِ أَوْ إلَّا أَنْ يَرْجِعَ لِلْمِيقَاتِ فَيُحْرِمَ عَنْ الْمَيِّتِ فَيُجْزِيَهُ تَأْوِيلَانِ",
    objectif: "Savoir ce que risque l'envoyé qui commence par une ʿoumra pour lui-même.",
    matn: "وَهَلْ تَنْفَسِخُ إنْ اعْتَمَرَ عَنْ نَفْسِهِ فِي الْمُعَيَّنِ أَوْ إلَّا أَنْ يَرْجِعَ لِلْمِيقَاتِ فَيُحْرِمَ عَنْ الْمَيِّتِ فَيُجْزِيَهُ تَأْوِيلَانِ",
    regle_pratique: "Envoyé pour un défunt, ne commence pas par une ʿoumra pour toi. Si tu l'as fait, retourne au lieu d'entrée avant de commencer le pèlerinage du défunt : pour une partie des savants, cela suffit. Partir de La Mecque ne suffit pas.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "S'il commence le pèlerinage du défunt à La Mecque : contrat annulé si l'année était fixée, pèlerinage à refaire sinon."
    },
    explication: "Le voyage est payé pour le défunt. L'envoyé arrive, et il fait d'abord une ʿoumra pour lui. Ensuite seulement, il s'occupe du défunt. À La Mecque, sans ressortir ? Ce n'est pas accepté : il n'a pas fait la route pour celui qui la payait. Et s'il ressort jusqu'au lieu d'entrée, pour recommencer au nom du défunt ? Là, ceux qui expliquent la Moudawwana se séparent. Première lecture : c'est trop tard, son voyage était pour lui. Deuxième lecture : c'est réparé, car c'est au lieu d'entrée qu'il s'était trompé. Khalīl donne les deux, sans choisir. Et s'il retourne jusqu'au pays où on l'a engagé ? Alors tout le monde est d'accord : c'est accepté.",
    aqwal: [
      { auteur: "Al-Moudawwana (par al-Mawwāq)", avis: "Il a fait la ʿoumra pour lui, puis le pèlerinage pour le défunt : ce n'est pas accepté, et il doit un autre pèlerinage, comme prévu au contrat.", statut: "non_precise" },
      { auteur: "Un maître d'Ibn Yūnus (par al-Ḥaṭṭāb)", avis: "Première lecture : ce n'est accepté que s'il repart du lieu où on l'a engagé.", statut: "non_precise" },
      { auteur: "Ibn Yūnus (par al-Mawwāq)", avis: "Deuxième lecture : s'il retourne au lieu d'entrée du défunt et y commence, c'est accepté.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (al-ʿOutbiyya, par at-Tawḍīḥ)", avis: "Autre avis : même depuis La Mecque, c'est accepté, sauf si on lui avait imposé le lieu d'entrée. L'auteur d'al-Bayān juge cela peu probable.", statut: "non_precise" }
    ],
    muatamad: "Non départagé : al-Dardīr et al-Dasūqī exposent les deux lectures sans choisir. Al-Dardīr précise que l'on ne parle d'annulation que si l'année était fixée ; sinon, « وَلَا سَبِيلَ لِلْفَسْخِ », rien ne permet d'annuler.",
    tarjih_hattab: "Il ne choisit pas entre les deux lectures, mais donne un conseil : l'envoyé n'arrive à La Mecque que dans les mois du pèlerinage. S'il arrive avant, « فَالْأَوْلَى أَنْ يُحْرِمَ بِعُمْرَةٍ عَنْ الْمَيِّتِ » : il fait plutôt une ʿoumra pour le défunt, puis retourne au lieu d'entrée.",
    tanbihat: [
      "Quand c'est accepté, et que sa ʿoumra était dans les mois du pèlerinage, il doit une bête à sacrifier. Il la paie lui-même (Sanad, par al-Ḥaṭṭāb).",
      "Il réunit les deux en une fois, la ʿoumra pour lui et le pèlerinage pour le défunt : ce n'est pas accepté (Ibn ʿAbd as-Salām, par al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-Kharashī relie à l'envers les deux lectures et l'annulation. Al-Bannānī le corrige, et al-ʿAdawī aussi : celui qui exige le retour au pays annule le contrat quand l'année est fixée ; celui à qui le lieu d'entrée suffit ne l'annule pas."
    ],
    exemple: "« J'ai fait une ʿoumra en arrivant », raconte Alphonse au téléphone, tout heureux. « Pour mon grand-père ? » demande Capucine. Il y a un blanc. « Pour moi. J'étais là, c'était juste devant... » « Et le pèlerinage, tu l'as commencé ? » « Pas encore. » « Alors ne bouge plus. Enfin si : ressors, va jusqu'au lieu d'entrée, et recommence pour lui. » « Et ça suffira ? » « Pas pour tout le monde. Mais c'est mieux que de rester où tu es. »",
    erreurs_frequentes: [
      "Profiter du voyage payé par un autre pour commencer par soi.",
      "Commencer le pèlerinage du défunt à La Mecque, sans ressortir au lieu d'entrée."
    ],
    termes: [
      { ar: "عُمْرَة", translit: "ʿoumra", def: "Visite de la Kaʿba : les sept tours et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage, sans se tenir à ʿArafa." },
      { ar: "مِيقَات", translit: "mîqât", def: "Lieu, ou moment, fixé pour entrer en état de pèlerinage." },
      { ar: "تَأْوِيلَانِ", translit: "ta'wîlâni", def: "« Deux interprétations » : deux façons dont les commentateurs ont compris un passage de la Mudawwana." },
      { ar: "فَسْخ", translit: "faskh", def: "Annulation d'un contrat : chacun reprend ce qu'il a donné." }
    ],
    quiz: [
      { q: "Il a fait une ʿoumra pour lui, puis commence à La Mecque le pèlerinage du défunt. Que disent les deux lectures ?", choix: ["C'est accepté", "Ce n'est pas accepté", "C'est accepté s'il paie une bête", "C'est mieux ainsi"], bonne: 1, explication: "« وَإِنْ أَحْرَمَ مِنْ مَكَّةَ لَمْ يُجْزِهِ عَلَى كِلَا التَّأْوِيلَيْنِ » (al-Ḥaṭṭāb)." },
      { q: "Il retourne au lieu d'entrée et y commence le pèlerinage du défunt. Qu'en dit-on ?", choix: ["Tous disent que c'est nul", "Tous disent que c'est accepté", "Il y a deux lectures", "Personne n'en parle"], bonne: 2, explication: "« وَإِنْ رَجَعَ إلَى الْمِيقَاتِ فَهُوَ مَحِلُّ التَّأْوِيلَيْنِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Évariste part pour un défunt et arrive à La Mecque bien avant les mois du pèlerinage. Il veut faire une ʿoumra. Que lui conseille al-Ḥaṭṭāb ?", choix: ["De la faire pour le défunt", "De la faire pour lui", "De la faire pour un ami", "De repartir chez lui sans rien faire"], bonne: 0, explication: "« فَالْأَوْلَى أَنْ يُحْرِمَ بِعُمْرَةٍ عَنْ الْمَيِّتِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "559" },
    alertes: [
      "Texte de Mawāhib : « يُفْسَخُ إنْ اعْتَمَرَ لِنَفْسِهِ » ; la fiche suit « تَنْفَسِخُ » et « عَنْ نَفْسِهِ » (al-Dardīr) ; même sens (n° 1985).",
      "Texte de Mawāhib (569/1109) : « وَأَرَى أَنَّهُ لَا يُجْزِئُهُ », « et je pense que » ; lire « وَرَأَى », « et il a pensé que » : al-Ḥaṭṭāb rapporte l'avis d'un autre (at-Tawḍīḥ) (n° 2081).",
      "Texte de Mawāhib (569/1109) : « بَلْ لَا خِلَافَ، قَوْلٌ آخَرَ » ; des mots semblent manquer avant « un autre avis ». Cet autre avis est celui d'Ibn al-Qāsim dans al-ʿOutbiyya (at-Tawḍīḥ) (n° 2082).",
      "Texte de ʿUlaysh (21614/734) : « وَظَاهِرُ الْمُصَنِّفِ » ; lire « وَظَاهِرُ الْمَذْهَبِ », « l'apparence de l'école » (Mawāhib, al-ʿAdawī) (n° 2083).",
      "Texte d'al-Kharashī (91/649) : la liaison entre les deux lectures et l'annulation est inversée ; corrigée par al-Bannānī et al-ʿAdawī (n° 2084). Le sens s'inverse.",
      "Texte d'al-Kharashī (91/649) : « فَأَنْفَقَ فِيهِ عَلَى الْفَسْخِ », « il a dépensé » ; lire « فَاتُّفِقَ », « on est d'accord » (al-ʿAdawī, même page) (n° 2085). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 17 (Shamela 21604, page 567) ; témoins : al-Kharashī et al-ʿAdawī (91/649) ; al-Mawwāq (21611/1114) ; ʿUlaysh (21614/734–735) ; at-Tawḍīḥ (14442/1002)."
    ],
    verification: "verifie"
  },
  /* Unité 360 — haj-01-03-27 à -31 : envoyer quelqu'un à sa place, se faire payer, le testament */
  {
    id: "haj-01-03-27",
    kitab: "haj", bab: "01", fasl: "03", ordre: 27,
    titre: "Celui qui est capable de partir n'a pas le droit d'envoyer quelqu'un pour son pèlerinage obligatoire",
    titre_ar: "وَمُنِعَ اسْتِنَابَةُ صَحِيحٍ فِي فَرْضٍ",
    objectif: "Savoir que l'on ne délègue pas son pèlerinage obligatoire.",
    matn: "وَمُنِعَ اسْتِنَابَةُ صَحِيحٍ فِي فَرْضٍ",
    regle_pratique: "Tu peux partir ? Alors pars toi-même : tu n'as pas le droit d'envoyer quelqu'un faire ton pèlerinage obligatoire, même gratuitement. Si tu es malade et que l'on espère ta guérison, attends d'aller mieux.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Le contrat est nul et on l'annule. Si l'envoyé est allé au bout, il reçoit le salaire habituel, et non la somme promise. Ton obligation reste entière."
    },
    explication: "Peux-tu demander à un ami de prier à ta place ? Non, et l'idée fait sourire. Le pèlerinage obligatoire suit la même logique : c'est ton corps, ta fatigue, ta présence à ʿArafa que l'on attend. Payer un autre, même très cher, n'y change rien. Et si tu es malade ? Tout dépend de l'avenir. Une jambe cassée se répare : on te compte parmi les bien portants, et tu attends. Pour celui qui ne guérira pas, la question est différente. Il n'a plus cette obligation : voir la fiche suivante.",
    aqwal: [
      { auteur: "Sanad (par al-Mawwāq)", avis: "Toutes les écoles sont d'accord : celui qui est en bonne santé ne peut pas envoyer quelqu'un pour le pèlerinage obligatoire.", statut: "non_precise" },
      { auteur: "Ibn Bashīr (par al-Ḥaṭṭāb)", avis: "Celui qui en est capable et envoie un autre : ce n'est pas valable, d'un commun accord.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Ḥaṭṭāb)", avis: "Ce n'est pas valable non plus pour un malade dont on espère la guérison.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Si quelqu'un en bonne santé a engagé un pèlerin, le contrat l'engage.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : interdit à celui qui peut partir, « وَإِنْ كَانَ مَرِيضًا مَرْجُوًّا صِحَّتُهُ », même malade, si l'on espère sa guérison ; le contrat est « فَاسِدَةً يَتَعَيَّنُ فَسْخُهَا », nul, et il faut l'annuler (al-Dardīr).",
    tarjih_hattab: "« وَالظَّاهِرُ: أَنَّهَا لَا تَصِحُّ وَتُفْسَخُ إذَا عُثِرَ عَلَيْهَا » : ce n'est pas valable, semble-t-il, et on l'annule dès qu'on le découvre.",
    tanbihat: [
      "Ashhab parlait peut-être d'un pèlerinage en plus, et non de l'obligatoire. Al-Ḥaṭṭāb y pense, puis remarque qu'Ibn ʿArafa ne l'a pas compris ainsi."
    ],
    divergences: [
      "Un pèlerinage promis par vœu : ʿUlaysh le traite comme l'obligatoire, donc interdit de l'envoyer faire. Al-Dasūqī le traite comme un pèlerinage en plus."
    ],
    exemple: "« Mon chauffeur est très sérieux », explique Hyacinthe. « Je lui paie le voyage, il fait le pèlerinage pour moi. » Il montre son agenda, noir de rendez-vous. Le vieux maître hoche la tête avec intérêt. « Et pour ta visite chez le dentiste, tu l'envoies aussi ? » Hyacinthe rit, puis s'arrête de rire. Il tourne les pages de l'agenda, longtemps, et entoure trois semaines au stylo.",
    erreurs_frequentes: [
      "Penser que l'argent peut remplacer le voyage quand on est capable de partir.",
      "Envoyer quelqu'un parce qu'on est malade, alors qu'on va guérir."
    ],
    termes: [
      { ar: "اسْتِنَابَة", translit: "istinâba", def: "Fait de charger un autre d'accomplir à sa place une partie d'un acte." },
      { ar: "حَجَّةُ الْإِسْلَامِ", translit: "hajjatou l-islâm", def: "Le pèlerinage obligatoire, celui que l'on doit une fois dans sa vie." }
    ],
    quiz: [
      { q: "Tu es en bonne santé et tu as les moyens de partir. Peux-tu envoyer quelqu'un faire ton pèlerinage obligatoire ?", choix: ["Oui, si tu le paies bien", "Oui, si c'est ton frère", "Oui, une seule fois", "Non"], bonne: 3, explication: "« وَمُنِعَ اسْتِنَابَةُ صَحِيحٍ فِي فَرْضٍ » (Khalīl)." },
      { q: "Un malade dont on espère la guérison : que fait-il ?", choix: ["Il envoie un ami", "Il attend d'aller mieux", "Il donne une aumône à la place", "Il paie deux pèlerins"], bonne: 1, explication: "« مَرْجُوَّ الصِّحَّةِ كَالصَّحِيحِ » (al-Ḥaṭṭāb) : il est compté parmi les bien portants." },
      { q: "Mise en situation : Barnabé, chef d'entreprise en pleine forme, engage un étudiant pour son pèlerinage obligatoire. L'étudiant revient. Où en est Barnabé ?", choix: ["Il est quitte", "Il est quitte s'il a payé d'avance", "Il doit toujours faire le sien", "Il doit engager un second étudiant"], bonne: 2, explication: "« أَنَّهَا لَا تَصِحُّ » (al-Ḥaṭṭāb) : ce n'est pas valable, et son obligation demeure." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "2" },
    alertes: [
      "Texte d'al-Mawwāq (21611/1115) : « وَمَنْعُ اسْتِنَابَةِ » ; lire « وَمُنِعَ اسْتِنَابَةُ » (Mawāhib, al-Dardīr, ʿUlaysh) (n° 1986).",
      "Texte d'al-Dasūqī (21604/568) : « أَرْبَابُ الْمَذْهَبِ », « les savants de l'école » ; lire « أَرْبَابُ الْمَذَاهِبِ », « les savants des écoles » (Mawāhib, al-Mawwāq, ʿUlaysh, at-Tawḍīḥ) (n° 2086). Le sens change.",
      "Texte de Mawāhib (569/1111) : « أَنْ يَسْتَنِيبَ فِي مَرَضِهِ », « pour sa maladie » ; lire « فِي فَرْضِهِ », « pour son pèlerinage obligatoire » (al-Mawwāq, at-Tawḍīḥ, ʿUlaysh) (n° 2087). Le sens change.",
      "Avis d'Ashhab : Mawāhib (569/1111) « لَزِمَ بِلَا خِلَافٍ », « sans désaccord » ; ʿUlaysh (21614/736) « لَزِمَ لِلْخِلَافَةِ ». Peut-être « لَزِمَ لِلْخِلَافِ », « à cause du désaccord » (n° 2088, non résolue). La règle pratique n'en dépend pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 17–18 (Shamela 21604, pages 567–568) ; témoins : al-Kharashī et al-ʿAdawī (91/649–650) ; al-Mawwāq (21611/1115) ; ʿUlaysh (21614/735–736) ; at-Tawḍīḥ (14442/994)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-27b",
    kitab: "haj", bab: "01", fasl: "03", ordre: 27,
    titre: "Pour un pèlerinage en plus, ou une ʿoumra, Khalīl dit que c'est déconseillé ; l'avis retenu est plus strict",
    titre_ar: "وَإِلَّا كُرِهَ",
    objectif: "Savoir si l'on peut envoyer quelqu'un quand le pèlerinage n'est pas obligatoire.",
    matn: "وَإِلَّا كُرِهَ",
    regle_pratique: "Pour un pèlerinage en plus, n'envoie personne à ta place : Khalīl dit que c'est déconseillé, et l'avis retenu l'interdit tant que l'on est en vie. De même pour celui qui est trop malade pour partir un jour : il n'a plus cette obligation.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Pour Khalīl, c'est seulement déconseillé, et le contrat est valable. L'avis retenu est plus strict."
    },
    explication: "L'obligation est faite, et l'on aimerait envoyer quelqu'un pour un pèlerinage de plus. Ou bien une mère, très âgée, ne pourra jamais prendre la route. Khalīl répond : c'est déconseillé. Mais les savants venus après lui ont repris les textes, et leur avis est plus ferme : on ne fait pas le pèlerinage à la place d'un vivant, malade ou non, payé ou non. Est-ce dur pour cette mère ? Au contraire. On ne lui demande rien. Celui qui ne peut pas partir n'a pas d'obligation, et donc pas de dette. Et si l'on veut lui faire du bien, une invocation et une aumône faites en son nom sont acceptées, sans aucun désaccord.",
    aqwal: [
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Pour un pèlerinage en plus, l'école dit : déconseillé. Si c'est fait, le contrat est valable. La ʿoumra suit la même règle.", statut: "non_precise" },
      { auteur: "Ibn al-Jallāb (par al-Dasūqī)", avis: "Le malade que l'on n'espère plus voir guérir : il est déconseillé qu'il engage quelqu'un. Si c'est fait, c'est fait.", statut: "non_precise" },
      { auteur: "Mālik (al-Wāḍiḥa, par Ibn Farḥūn, chez al-Ḥaṭṭāb)", avis: "« Ce n'est pas permis. » Pour Ibn Farḥūn, le mot « déconseillé » doit donc se comprendre comme une interdiction.", statut: "non_precise" },
      { auteur: "Ibn Wahb et Abū Muṣʿab (par at-Tawḍīḥ)", avis: "C'est permis à un enfant pour son parent, car un texte l'a autorisé.", statut: "non_precise" }
    ],
    muatamad: "Contre la lettre de Khalīl : « وَالْمُعْتَمَدُ مَنْعُ النِّيَابَةِ عَنْ الْحَيِّ مُطْلَقًا », l'avis retenu est l'interdiction pour une personne vivante, en bonne santé ou malade, pour l'obligatoire comme pour un pèlerinage en plus, payé ou gratuit (al-Dasūqī, d'après aṭ-Ṭafī).",
    tarjih_hattab: "Pour la ʿoumra : « فَلَا يَكُونُ فِي الِاسْتِنَابَةِ فِي الْعُمْرَةِ إلَّا الْكَرَاهَةُ », y envoyer quelqu'un est seulement déconseillé, que l'on soit en bonne santé ou non.",
    tanbihat: [
      "Un commentaire d'al-ʿOumda dit que c'est une belle action quand personne n'est payé. Al-Bannānī comprend : pour un défunt, et non pour un vivant (al-Dasūqī).",
      "Certains actes acceptent toujours d'être faits pour un autre : l'invocation, l'aumône, le paiement d'une dette. D'autres jamais, comme la foi (at-Tawḍīḥ, par al-Dasūqī)."
    ],
    divergences: [
      "Al-Ḥaṭṭāb et al-Dardīr suivent Khalīl : déconseillé. Al-Dasūqī et ʿUlaysh retiennent l'interdiction, et al-ʿAdawī la retient pour le malade.",
      "Les textes lus ne disent pas expressément si l'interdiction retenue par al-Dasūqī vaut aussi pour la ʿoumra."
    ],
    exemple: "« Maman ne marche plus », dit Perrine. « J'ai pensé partir pour elle. » L'imam lui demande : « Elle est triste de ne pas y aller ? » « Elle pense qu'elle doit quelque chose. » Il secoue doucement la tête. « Dis-lui qu'elle ne doit rien. Puis fais une invocation pour elle, ce soir, à voix haute, à côté d'elle. » Perrine rentre. Le lendemain, elle raconte : « Elle a dit âmîn. Elle a dormi jusqu'à neuf heures. »",
    erreurs_frequentes: [
      "Croire qu'un parent trop malade pour voyager « doit » encore son pèlerinage.",
      "Lire le mot « déconseillé » de Khalīl sans savoir que l'avis retenu est plus strict."
    ],
    termes: [
      { ar: "اسْتِنَابَة", translit: "istinâba", def: "Fait de charger un autre d'accomplir à sa place une partie d'un acte." },
      { ar: "تَطَوُّع", translit: "tatawwouʿ", def: "Acte d'adoration volontaire, que l'on fait en plus de ce qui est obligatoire." },
      { ar: "عُمْرَة", translit: "ʿoumra", def: "Visite de la Kaʿba : les sept tours et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage, sans se tenir à ʿArafa." },
      { ar: "صَدَقَة", translit: "sadaqa", def: "Aumône : don fait pour la récompense de l'au-delà." }
    ],
    quiz: [
      { q: "Quel est l'avis retenu : peut-on faire le pèlerinage à la place d'une personne vivante ?", choix: ["Non, que l'on soit payé ou non", "Oui, si c'est gratuit", "Oui, si elle est riche", "Oui, si elle est malade"], bonne: 0, explication: "« وَالْمُعْتَمَدُ مَنْعُ النِّيَابَةِ عَنْ الْحَيِّ مُطْلَقًا » (al-Dasūqī)." },
      { q: "Celui qui ne pourra plus jamais partir : que doit-il ?", choix: ["Il doit payer un pèlerin", "Il doit jeûner un mois", "Il doit envoyer son fils", "Rien : il n'a pas cette obligation"], bonne: 3, explication: "« الْعَاجِزَ لَا فَرِيضَةَ عَلَيْهِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le père d'Ulrich, très âgé, ne peut plus voyager. Ulrich veut faire quelque chose pour lui qui soit accepté sans aucun désaccord. Que choisit-il ?", choix: ["Un pèlerinage fait à sa place", "Une aumône et une invocation", "Une prière rituelle faite à sa place", "Un contrat avec un guide"], bonne: 1, explication: "« وَمِنْهَا مَا يَقْبَلُهَا إجْمَاعًا كَالدُّعَاءِ وَالصَّدَقَةِ » (at-Tawḍīḥ, par al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "2–3" },
    alertes: [
      "D'autres écoles ont un avis différent sur le pèlerinage pour un parent malade : cette fiche expose seulement l'école malikite. Celui qui l'a déjà fait en suivant un savant n'a pas à s'inquiéter ; il peut lui en reparler.",
      "Texte de Mawāhib (569/1111) : « عَدَمُ الْجَوَازِ الَّذِي يُكْرَهُ » ; lire « أَيْ يُكْرَهُ », « c'est-à-dire : déconseillé » (at-Tawḍīḥ) (n° 2089).",
      "Texte d'al-Kharashī (91/650) : « وَالْإِكْرَاهُ », « et la contrainte » ; lire « وَإِلَّا كُرِهَ », « sinon, c'est déconseillé » (al-ʿAdawī, même page) (n° 2090). Le sens change.",
      "Texte de ʿUlaysh (21614/735) : « مِنْ أَكْمَلِ الدُّنْيَا » ; lire « مِنْ أَكْلِ الدُّنْيَا », « gagner sa vie avec un acte fait pour l'au-delà » (Mawāhib, al-Dasūqī) (n° 2091). Le sens change.",
      "Texte de ʿUlaysh (21614/736) : « وَالْمَغْصُوبُ », « ce qui est usurpé » ; lire « وَالْمَعْضُوبُ », « l'infirme » : la définition qui suit le montre (n° 2092). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 18 (Shamela 21604, page 568) ; témoins : al-Kharashī et al-ʿAdawī (91/650) ; al-Mawwāq (21611/1115) ; ʿUlaysh (21614/735–736) ; at-Tawḍīḥ (14442/994–995)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-27c",
    kitab: "haj", bab: "01", fasl: "03", ordre: 27,
    titre: "Partir pour un autre avant d'avoir fait son propre pèlerinage",
    titre_ar: "كَبَدْءِ مُسْتَطِيعٍ بِهِ عَنْ غَيْرِهِ",
    objectif: "Savoir par qui commencer : soi, ou les autres.",
    matn: "كَبَدْءِ مُسْتَطِيعٍ بِهِ عَنْ غَيْرِهِ",
    regle_pratique: "Tu n'as pas encore fait ton pèlerinage et tu peux partir ? Commence par le tien. Partir d'abord pour un autre est interdit selon l'avis le plus fort, car on n'attend pas pour s'acquitter du sien.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Celui qui l'a fait quand même : cela vaut pour l'autre, d'après Mālik, qui n'aimait pas cela. Son propre pèlerinage reste à faire."
    },
    explication: "Un défunt a demandé un pèlerinage dans son testament, et sa famille pense à toi. C'est un honneur. Mais une question vient d'abord : as-tu fait le tien ? Khalīl répond : partir pour un autre avant soi est déconseillé. Il parle comme ceux qui permettent d'attendre. Or l'avis le plus fort est que l'on n'attend pas : dès que tu peux, tu pars pour toi. Prendre ta première occasion pour quelqu'un d'autre, c'est retarder ton propre rendez-vous. Et celui qui n'a pas les moyens de faire le sien ? Il n'est pas en retard. S'il part pour un autre, gratuitement et en se donnant du mal, on ne le lui reproche pas.",
    aqwal: [
      { auteur: "Al-Kāfī (par al-Mawwāq)", avis: "On ne fait pas le pèlerinage pour un autre avant de l'avoir fait pour soi. Si c'est fait, cela compte pour l'autre selon Mālik, qui n'aimait pas cela.", statut: "non_precise" },
      { auteur: "Mālik (al-Moudawwana, par al-Dasūqī)", avis: "Quand un défunt l'a demandé, je préfère que l'envoyé soit quelqu'un qui a déjà fait le pèlerinage.", statut: "non_precise" },
      { auteur: "Ashhab (par at-Tawḍīḥ)", avis: "On peut engager quelqu'un qui ne l'a jamais fait, s'il n'a pas les moyens de partir pour lui-même. S'il les a, cela ne convient pas.", statut: "non_precise" }
    ],
    muatamad: "Contre la lettre de Khalīl : « وَالرَّاجِحُ الْحُرْمَةُ بِنَاءً عَلَى الْفَوْرِ », l'avis le plus fort est l'interdiction, parce que le pèlerinage se fait sans attendre (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui a déjà fait le sien peut partir pour un autre, sans être payé : ce n'est pas déconseillé (al-Dasūqī, al-ʿAdawī)."
    ],
    divergences: [
      "Pour qui part-on, ici ? Aṭ-Ṭafī et al-Bannānī : pour un défunt qui l'a demandé, puisque l'on ne part pas pour un vivant. Al-Dasūqī trouve que la phrase peut aussi viser celui qui part de lui-même, sans qu'on l'envoie."
    ],
    exemple: "« On a pensé à toi pour le pèlerinage de grand-père », annonce la tante. Anatole rougit de plaisir. Puis il compte sur ses doigts. « J'ai économisé, tu sais. J'allais partir cette année. Pour la première fois. » La tante repose sa tasse. « Pour toi ? » « Pour moi. » Elle réfléchit à peine. « Alors va, et reviens nous raconter. Grand-père attendait toujours que les autres soient servis avant lui. »",
    erreurs_frequentes: [
      "Se croire généreux en passant après les autres, quand on doit encore son propre pèlerinage.",
      "Croire qu'en partant pour un autre, on s'acquitte aussi du sien."
    ],
    termes: [
      { ar: "فَوْر", translit: "fawr", def: "Immédiateté : faire une chose aussitôt, sans délai." },
      { ar: "حَجَّةُ الْإِسْلَامِ", translit: "hajjatou l-islâm", def: "Le pèlerinage obligatoire, celui que l'on doit une fois dans sa vie." },
      { ar: "صَرُورَة", translit: "saroûra", def: "Personne qui n'a encore jamais fait le pèlerinage." }
    ],
    quiz: [
      { q: "Tu peux partir et tu n'as jamais fait le pèlerinage. Pour qui pars-tu d'abord ?", choix: ["Pour ton voisin", "Pour celui qui paie le mieux", "Pour toi", "Pour un ami défunt"], bonne: 2, explication: "« لَا يَحُجُّ عَنْ غَيْرِهِ حَتَّى يَحُجَّ عَنْ نَفْسِهِ » (al-Kāfī, par al-Mawwāq)." },
      { q: "Pourquoi l'avis le plus fort est-il l'interdiction ?", choix: ["Parce que le pèlerinage se fait sans attendre", "Parce que la route est dangereuse", "Parce que l'argent est interdit", "Parce qu'il faut être deux"], bonne: 0, explication: "« وَالرَّاجِحُ الْحُرْمَةُ بِنَاءً عَلَى الْفَوْرِ » (al-Dardīr)." },
      { q: "Mise en situation : Dorothée a fait son pèlerinage obligatoire il y a cinq ans. Une amie est morte en demandant un pèlerinage dans son testament. Dorothée propose de partir pour elle, sans être payée. Qu'en dit-on ?", choix: ["C'est interdit", "Elle doit refaire le sien avant", "Il faut d'abord qu'elle soit payée", "Ce n'est pas déconseillé"], bonne: 3, explication: "« بَعْدَ سُقُوطِ الْحَجِّ عَنْ ذَلِكَ الْمُتَطَوِّعِ لَا يُكْرَهُ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "3" },
    alertes: [
      "Cette phrase de Khalīl n'est pas relevée dans le « ص » de Mawāhib. La fiche suit al-Dardīr et les témoins.",
      "Texte de ʿUlaysh (21614/736) : « وَإِلَّا فَهُوَ مُحْرِمٌ », « sinon, il est en état de pèlerinage » ; lire « مُحَرَّمٌ », « sinon, c'est interdit » (al-Dardīr) (n° 2093). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 18 (Shamela 21604, page 568) ; témoins : al-Kharashī et al-ʿAdawī (91/650) ; al-Mawwāq (21611/1115) ; ʿUlaysh (21614/736) ; at-Tawḍīḥ (14442/996)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-28",
    kitab: "haj", bab: "01", fasl: "03", ordre: 28,
    titre: "Se faire payer pour un acte d'adoration est déconseillé",
    titre_ar: "وَإِجَارَةِ نَفْسِهِ",
    objectif: "Savoir ce que l'école pense d'un salaire pour un acte d'adoration.",
    matn: "وَإِجَارَةِ نَفْسِهِ",
    regle_pratique: "Il est déconseillé de se faire payer pour un acte d'adoration, comme le pèlerinage d'un autre. Un travail ordinaire vaut mieux. Deux exceptions connues : enseigner le Coran et faire l'appel à la prière.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Si le contrat est signé, il engage : l'envoyé doit tenir parole."
    },
    explication: "Mālik a une phrase restée célèbre : mouler des briques, couper du bois, conduire des chameaux, j'aime mieux cela que d'adorer Dieu contre un salaire. Il ne méprise pas l'argent. Il aime les choses à leur place. Un métier nourrit, et il n'y a aucune honte à cela. Une adoration se donne, et l'on attend sa récompense ailleurs. Quand on mêle les deux, on ne sait plus très bien pourquoi l'on est parti. Est-ce un péché ? Non : c'est déconseillé. Mais attention à celui qui doit encore son propre pèlerinage et qui peut partir : pour lui, l'avis le plus fort est l'interdiction (fiche 27c).",
    aqwal: [
      { auteur: "Mālik (par al-Kharashī)", avis: "Mouler des briques, porter du bois ou conduire des chameaux vaut mieux qu'une œuvre pour Dieu faite contre un salaire. Depuis le temps du Prophète, rien ne nous est parvenu de quelqu'un, à Médine, qui aurait fait le pèlerinage pour un autre.", statut: "non_precise" },
      { auteur: "Khalīl (at-Tawḍīḥ, par al-Dasūqī)", avis: "L'avis le plus répandu : c'est déconseillé. Prendre un salaire pour une adoration n'est pas dans les habitudes des gens de bien.", statut: "mashhur" },
      { auteur: "Avis rapporté sans attribution (par al-Kharashī)", avis: "C'est permis. Al-Kharashī suppose que l'on y voit une façon de s'entraider dans le bien.", statut: "shadh" }
    ],
    muatamad: "Confirmé : déconseillé « فِي عَمَلٍ لِلَّهِ تَعَالَى حَجًّا، أَوْ غَيْرَهُ », pour tout acte fait pour Dieu, pèlerinage ou autre. Pour celui qui peut partir et n'a pas fait le sien, « وَالرَّاجِحُ الْحُرْمَةُ », l'avis le plus fort est l'interdiction (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Enseigner le Coran aux enfants, faire l'appel à la prière : le salaire est permis, d'un commun accord (al-Dasūqī).",
      "Si celui qui paie n'avait pas le droit de le faire (fiche 27), celui qui accepte l'argent n'en a pas le droit non plus (al-ʿAdawī, ʿUlaysh)."
    ],
    divergences: [
      "At-Tawḍīḥ, Ibn al-Ḥājib et Ibn ʿAbd as-Salām rattachent cette phrase au testament : même quand on exécute le vœu d'un défunt, se faire engager reste déconseillé (al-Dasūqī)."
    ],
    exemple: "Deux propositions sont arrivées le même jour. La première : remplacer un pèlerin, bien payé. La seconde : remplacer Marcellin, le maçon, trois semaines, dos en compote garanti. Bastien pose les deux lettres côte à côte. Le samedi suivant, il est couvert de poussière de la tête aux pieds. « Tu ne regrettes pas ? » demande Marcellin. Bastien s'essuie le front. « Demande-le à mon dos. Moi, non. »",
    erreurs_frequentes: [
      "Faire du pèlerinage des autres un métier comme un autre.",
      "Reprocher son salaire à celui qui enseigne le Coran : il est permis."
    ],
    termes: [
      { ar: "إِجَارَة", translit: "ijâra", def: "Louage de services : contrat par lequel on engage quelqu'un pour un travail contre un salaire." },
      { ar: "مَكْرُوه", translit: "makroûh", def: "Déconseillé : ce dont l'abandon est récompensé et dont l'accomplissement n'est pas puni." },
      { ar: "أَجِير", translit: "ajîr", def: "Salarié : celui qui travaille pour un autre contre un paiement." }
    ],
    quiz: [
      { q: "Que dit l'avis le plus répandu de celui qui se fait payer pour le pèlerinage d'un autre ?", choix: ["C'est obligatoire", "C'est déconseillé", "C'est le meilleur métier", "C'est recommandé"], bonne: 1, explication: "« الْمَشْهُورُ كَرَاهَتُهُ » (at-Tawḍīḥ, par al-Dasūqī)." },
      { q: "Pour quel travail le salaire est-il permis, d'un commun accord ?", choix: ["Prier à la place d'un autre", "Jeûner à la place d'un autre", "Faire les tours de la Kaʿba pour un vivant", "Enseigner le Coran aux enfants"], bonne: 3, explication: "« لِجَوَازِ الْإِجَارَةِ عَلَيْهِمَا اتِّفَاقًا » (al-Dasūqī) : cela, et l'appel à la prière." },
      { q: "Mise en situation : Lambert a déjà fait son pèlerinage. Il a signé un contrat pour partir au nom d'un défunt, puis il apprend que c'est déconseillé. Que fait-il ?", choix: ["Il tient parole", "Il part sans prévenir", "Il garde l'argent et reste chez lui", "Il envoie un enfant"], bonne: 0, explication: "« تَلْزَمُهُ إنْ وَقَعَتْ » (al-Kharashī) : une fois signé, le contrat engage." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "3" },
    alertes: [
      "Texte de Mawāhib (569/1112) : « وَإِجَارَةٌ لِنَفْسِهِ » ; lire « وَإِجَارَةِ نَفْسِهِ » (al-Dardīr, al-Mawwāq, ʿUlaysh) (n° 1987).",
      "Texte d'al-Mawwāq (21611/1115–1116) : « فِي سُوقِ الْإِبِلِ », « au marché des chameaux » ; lire « سَوْقِ الْإِبِلِ », « conduire les chameaux » (al-Kharashī, al-Dasūqī, at-Tawḍīḥ) (n° 2094). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 18 (Shamela 21604, page 568) ; témoins : al-Kharashī et al-ʿAdawī (91/650) ; al-Mawwāq (21611/1115–1116) ; ʿUlaysh (21614/736) ; at-Tawḍīḥ (14442/996)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-29",
    kitab: "haj", bab: "01", fasl: "03", ordre: 29,
    titre: "Si le défunt a demandé un pèlerinage dans son testament, on le paie, dans la limite du tiers",
    titre_ar: "وَنَفَذَتْ الْوَصِيَّةُ بِهِ مِنْ الثُّلُثِ",
    objectif: "Savoir ce que l'on fait d'un testament qui demande un pèlerinage.",
    matn: "وَنَفَذَتْ الْوَصِيَّةُ بِهِ مِنْ الثُّلُثِ",
    regle_pratique: "Le défunt a demandé un pèlerinage dans son testament ? On le fait faire, en payant sur le tiers de ses biens au plus. S'il n'a rien demandé, la famille n'y est pas obligée, même s'il ne l'avait jamais fait.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le tiers ne suffit pas à payer ce pèlerinage et un don d'argent demandé aussi : voir l'explication."
    },
    explication: "C'est étonnant. L'école n'aime pas que l'on parte pour un autre, et pourtant elle exécute ce testament ! Pourquoi ? D'autres savants, comme ash-Shāfiʿī, permettent d'envoyer quelqu'un pour un pèlerinage en plus. L'école en tient compte : ce que le défunt a demandé n'est pas une folie, on le respecte. Mais dans la limite du tiers, comme tout testament. Et s'il a demandé aussi de donner une somme à quelqu'un, et qu'il n'y a pas assez pour les deux ? Pour Ibn Rushd, on donne d'abord la somme : ce don est une bonne action sans aucun doute, le pèlerinage pour un autre est discuté. Dans la Moudawwana, on partage si le défunt n'avait jamais fait le pèlerinage.",
    aqwal: [
      { auteur: "Al-Moudawwana (par al-Ḥaṭṭāb)", avis: "On exécute ce testament, sur le tiers. C'est l'avis le plus répandu.", statut: "mashhur" },
      { auteur: "Ibn Kināna (par al-Ḥaṭṭāb)", avis: "On ne l'exécute pas : un testament ne rend pas permis ce qui est interdit. La somme sert à acheter des bêtes à sacrifier.", statut: "non_precise" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "S'il n'avait jamais fait le pèlerinage, on paie sur tous ses biens, avant le partage.", statut: "non_precise" },
      { auteur: "Mālik (al-ʿOutbiyya, par al-Ḥaṭṭāb)", avis: "Entre un don d'argent et le pèlerinage obligatoire, on commence par le pèlerinage.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : on l'exécute sur le tiers, que le défunt ait déjà fait le pèlerinage ou non, « سَمَّى مَالًا، أَوْ ثُلُثًا، أَوْ أَطْلَقَ », qu'il ait fixé une somme, le tiers, ou rien (al-Dardīr). Face à un don d'argent, si le tiers ne suffit pas, le don passe d'abord (al-Dasūqī, qui suit Ibn Rushd).",
    tarjih_hattab: null,
    tanbihat: [
      "Si le défunt n'a rien demandé, personne n'est obligé de payer. L'avis contraire, que laissait entendre Ibn al-Ḥājib, est inconnu : Ibn ʿArafa le rejette (al-Ḥaṭṭāb)."
    ],
    divergences: [
      "Al-ʿAdawī relève une difficulté : Ibn Kināna parle de « ce qui est interdit », alors qu'al-Ḥaṭṭāb et al-Kharashī parlent de « déconseillé ». Pour lui, l'avis juste est l'interdiction, et l'on exécute quand même le testament pour tenir compte du désaccord."
    ],
    exemple: "Le notaire a fini de lire. « Et un pèlerinage », répète Solange. « Papa ? Il ne parlait jamais de religion. » Son frère regarde ses mains. « Il m'en parlait, à moi. Il disait qu'il avait trop attendu. » Le notaire tourne une page. « Le tiers suffit largement. » Solange se tait un moment. « Alors on le fait bien, dit-elle. On choisit quelqu'un qui priera pour lui sans regarder l'heure. »",
    erreurs_frequentes: [
      "Croire que les enfants doivent payer un pèlerinage que le défunt n'a jamais demandé.",
      "Dépasser le tiers, au détriment des héritiers, sans leur accord."
    ],
    termes: [
      { ar: "وَصِيَّة", translit: "wasiyya", def: "Testament : ce que l'on demande de faire après sa mort, sur le tiers de ses biens au plus." },
      { ar: "ثُلُث", translit: "thoulouth", def: "Le tiers des biens du défunt : la part sur laquelle on exécute son testament." },
      { ar: "صَرُورَة", translit: "saroûra", def: "Personne qui n'a encore jamais fait le pèlerinage." }
    ],
    quiz: [
      { q: "Le défunt a demandé un pèlerinage dans son testament. Sur quel argent le paie-t-on ?", choix: ["Sur l'argent des voisins", "Sur le salaire de ses enfants", "Sur le tiers de ses biens au plus", "Sur la zakât"], bonne: 2, explication: "« وَنَفَذَتْ الْوَصِيَّةُ بِهِ مِنْ الثُّلُثِ » (Khalīl)." },
      { q: "Il n'avait jamais fait le pèlerinage et n'a rien demandé. Sa famille doit-elle payer ?", choix: ["Oui, sur tous ses biens", "Non, elle n'y est pas obligée", "Oui, avant l'enterrement", "Oui, si elle est riche"], bonne: 1, explication: "« فَإِنْ لَمْ يُوصِ فَلَا يَلْزَمُ » (ʿUlaysh)." },
      { q: "Mise en situation : le testament d'Edgar demande un pèlerinage et un don à une amie. Le tiers ne suffit que pour l'un des deux. Que fait-on d'abord, selon l'avis suivi par al-Dasūqī ?", choix: ["Le pèlerinage", "Rien du tout", "On tire au sort", "Le don à l'amie"], bonne: 3, explication: "« فَتُقَدَّمُ وَصِيَّةُ الْمَالِ عَلَى الْوَصِيَّةِ بِالْحَجِّ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "3" },
    alertes: [
      "Texte d'al-Dardīr : « وَنُفِّذَتْ » ; la fiche suit « وَنَفَذَتْ » (Mawāhib et les témoins) ; même sens (n° 1988).",
      "Dans plusieurs livres (Mawāhib 569/1112, al-Kharashī 91/650, ʿUlaysh 21614/736), on lit « ضَرُورَة », « nécessité » ; lire « صَرُورَة », « celui qui n'a jamais fait le pèlerinage » (al-Dardīr, at-Tawḍīḥ) (n° 2095). Le sens change.",
      "Pour un testament réel, on s'adresse à un notaire et à un savant : la fiche ne tranche aucun cas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 19 (Shamela 21604, page 569) ; témoins : al-Kharashī et al-ʿAdawī (91/650) ; al-Mawwāq (21611/1116–1117) ; ʿUlaysh (21614/737) ; at-Tawḍīḥ (14442/995–996)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-30",
    kitab: "haj", bab: "01", fasl: "03", ordre: 30,
    titre: "Un seul pèlerinage, ou plusieurs ? Cela dépend des mots du testament",
    titre_ar: "وَحُجَّ عَنْهُ حِجَجٌ إنْ وَسِعَ وَقَالَ يُحَجُّ بِهِ لَا مِنْهُ وَإِلَّا فَمِيرَاثٌ",
    objectif: "Comprendre comment un petit mot du testament change le nombre de pèlerinages.",
    matn: "وَحُجَّ عَنْهُ حِجَجٌ إنْ وَسِعَ وَقَالَ يُحَجُّ بِهِ لَا مِنْهُ وَإِلَّا فَمِيرَاثٌ",
    regle_pratique: "Le testament dit « avec le tiers de mes biens », et la somme est très grande ? On fait faire autant de pèlerinages qu'elle le permet. S'il dit « en prenant sur le tiers », on en fait faire un seul, et le reste revient aux héritiers.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La somme correspond en gros à un seul pèlerinage : on en fait un, et le reste revient aux héritiers."
    },
    explication: "Deux petits mots, deux volontés. « Avec cet argent » : il donne tout, et l'on dépense tout. « En prenant sur cet argent » : il en donne une part, et une part suffit. Voilà pourquoi on lit un testament lentement. Il faut aussi regarder la somme. « Avec le tiers », et ce tiers paierait dix voyages ? Il ne pensait sûrement pas à un seul : on continue jusqu'au dernier sou. Mais si le tiers ressemble au prix d'un voyage, et que l'on en trouve un moins cher, on n'en fait pas deux pour autant. Il pensait à un seul.",
    aqwal: [
      { auteur: "Ibn Rushd (« avec le tiers », par al-Mawwāq)", avis: "Le tiers est très grand : on le dépense entièrement en pèlerinages, et rien ne revient aux héritiers.", statut: "non_precise" },
      { auteur: "Ibn Rushd (« sur le tiers », par al-Mawwāq)", avis: "Un seul pèlerinage, même si le tiers est très grand : « sur » veut dire une partie.", statut: "non_precise" },
      { auteur: "Ibn Rushd (aucune précision, par al-Mawwāq)", avis: "Il a dit seulement : « Faites le pèlerinage pour moi. » Un seul, ou plusieurs ? Cela dépend d'une question : un ordre demande-t-il que l'on répète l'acte ?", statut: "non_precise" },
      { auteur: "Ibn al-Mawwāz (par ʿUlaysh)", avis: "Il trouve bien de tout mettre dans un seul pèlerinage.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : plusieurs pèlerinages s'il a dit « avec » et que le tiers les permet ; s'il a dit « sur », « فَحَجَّةٌ وَاحِدَةٌ لِأَنَّ مِنْ لِلتَّبْعِيضِ », un seul, car ce mot désigne une partie (al-Dardīr). Il faut une somme vraiment grande, « كَثْرَتُهُ جِدًّا » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "On part du pays du défunt. À la fin, il reste une petite somme, trop faible pour ce trajet : on fait partir quelqu'un d'aussi loin qu'elle le permet, même de La Mecque (Ibn Rushd, par al-Dasūqī).",
      "Tous la même année, ou une année après l'autre ? Al-ʿAdawī pense : la même année (al-Dasūqī)."
    ],
    divergences: [],
    exemple: "« Avec, ou sur ? » Le vieux juriste a posé la question trois fois. Aliénor remonte ses lunettes et relit la page. « Avec le tiers de mes biens. » Il sort une calculatrice, l'éteint, la rallume. « Votre grand-père était dans l'huile d'olive, c'est cela ? » « Oui. Toute sa vie. » « Alors il va falloir trouver onze personnes. » Aliénor s'assoit. « Il a toujours vu grand », dit-elle enfin.",
    erreurs_frequentes: [
      "Lire un testament trop vite, sans s'arrêter sur les petits mots.",
      "Faire deux pèlerinages au rabais avec une somme prévue pour un seul."
    ],
    termes: [
      { ar: "وَصِيَّة", translit: "wasiyya", def: "Testament : ce que l'on demande de faire après sa mort, sur le tiers de ses biens au plus." },
      { ar: "ثُلُث", translit: "thoulouth", def: "Le tiers des biens du défunt : la part sur laquelle on exécute son testament." },
      { ar: "وَارِث", translit: "wârith", def: "Héritier : celui à qui revient une part des biens du défunt." }
    ],
    quiz: [
      { q: "Le testament dit « avec le tiers de mes biens », et ce tiers est immense. Combien de pèlerinages fait-on faire ?", choix: ["Autant que la somme le permet", "Aucun", "Un seul", "Un par héritier"], bonne: 0, explication: "« وَحُجَّ عَنْهُ حِجَجٌ إنْ وَسِعَ وَقَالَ يُحَجُّ بِهِ » (Khalīl)." },
      { q: "Le testament dit « en prenant sur le tiers ». Combien ?", choix: ["Dix", "Autant que possible", "Un seul", "Un tous les ans"], bonne: 2, explication: "« فَحَجَّةٌ وَاحِدَةٌ لِأَنَّ مِنْ لِلتَّبْعِيضِ » (al-Dardīr)." },
      { q: "Mise en situation : Blaise a laissé « le tiers de ses biens » pour un pèlerinage. Ce tiers est à peu près le prix d'un voyage. On trouve un envoyé un peu moins cher. Que devient la différence ?", choix: ["On la met de côté pour un second pèlerinage", "Elle revient aux héritiers", "L'envoyé la garde sans rien dire", "On la jette"], bonne: 1, explication: "« كَانَ الزَّائِدُ مِيرَاثًا » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "3" },
    alertes: [
      "Texte de Mawāhib (569/1112) : « حُجَجٌ », « des arguments » ; ʿUlaysh : « وَحَجَّ » ; al-Kharashī : « إنَّ وَسَّعَ » ; lire « وَحُجَّ عَنْهُ حِجَجٌ إنْ وَسِعَ », « des pèlerinages » (al-Dardīr) (n° 1989). Le sens change.",
      "Texte d'al-Mawwāq (21611/1117) : « وَلَوْ مِنْ مِلْكِهِ », « même de sa propriété » ; lire « وَلَوْ مِنْ مَكَّةَ », « même de La Mecque » (al-Dasūqī, qui le cite) (n° 2096). Le sens change.",
      "Texte d'al-Mawwāq (21611/1117) : « الْأَمْرَ الْمُعَلَّقَ », « l'ordre soumis à une condition » ; lire « الْمُطْلَقَ », « l'ordre sans précision » (même phrase, plus loin) (n° 2097). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 19 (Shamela 21604, page 569) ; témoins : al-Kharashī et al-ʿAdawī (91/650–651) ; al-Mawwāq (21611/1117) ; ʿUlaysh (21614/737)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-03-31",
    kitab: "haj", bab: "01", fasl: "03", ordre: 31,
    titre: "L'argent qui reste revient aux héritiers",
    titre_ar: "كَوُجُودِهِ بِأَقَلَّ أَوْ تَطَوَّعَ غَيْرٌ",
    objectif: "Savoir à qui revient l'argent que l'on n'a pas dépensé.",
    matn: "كَوُجُودِهِ بِأَقَلَّ أَوْ تَطَوَّعَ غَيْرٌ",
    regle_pratique: "Le défunt avait fixé une somme, et l'on trouve quelqu'un pour moins cher ? La différence revient aux héritiers. Quelqu'un part gratuitement ? Toute la somme leur revient.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Deux cas à part : il a dit « avec cette somme », sans parler d'un seul pèlerinage (fiche 32) ; il voulait donner toute la somme à une personne précise (fiche 32b)."
    },
    explication: "Cent pour le voyage, écrivait-il. On trouve un homme sérieux pour cinquante. Que faire des cinquante autres ? Les mettre dans la poche de l'envoyé ? Les donner à qui l'on veut ? Ni l'un, ni l'autre. Le défunt voulait un pèlerinage, et il l'a eu. Ce qui reste n'était pas pour le pèlerinage : c'est à la famille. Et si un ami dit : « Gardez votre argent, je pars pour lui » ? Alors le pèlerinage est fait, et rien n'est dépensé. Toute la somme revient aux héritiers. Personne ne s'est enrichi en cachette, et le défunt a ce qu'il voulait.",
    aqwal: [
      { auteur: "Al-Moudawwana (par al-Mawwāq)", avis: "Il avait dit : « Faites le pèlerinage pour moi avec ces quarante dinars. » On paie les frais de l'envoyé, et il en reste vingt : il les rend aux héritiers.", statut: "non_precise" },
      { auteur: "Al-Qarāfī (par al-Mawwāq)", avis: "Quelqu'un part sans être payé : d'après la règle d'Ibn al-Qāsim, l'argent revient à l'héritage.", statut: "non_precise" },
      { auteur: "Ashhab (par ʿUlaysh)", avis: "Si le défunt avait désigné l'envoyé, la différence est pour lui. Sinon, elle sert à d'autres pèlerinages.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَيَرْجِعُ الْبَاقِي فِي الْأُولَى وَالْكُلُّ فِي الثَّانِيَةِ مِيرَاثًا », le reste dans le premier cas, le tout dans le second, reviennent à l'héritage (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Même règle que pour un autre testament : il avait laissé cent pour acheter et libérer un esclave, on l'a eu pour quatre-vingts, le reste revient à l'héritage (Mālik, par al-Mawwāq ; droit ancien)."
    ],
    divergences: [
      "Al-Ḥaṭṭāb limite la règle au défunt qui n'a désigné personne. Al-Dardīr et al-Kharashī l'appliquent même s'il avait désigné quelqu'un, tant que l'on ne comprend pas qu'il voulait lui donner toute la somme."
    ],
    exemple: "Sur la table, un petit tas de billets que personne n'attendait. « Il en reste la moitié », dit Ambroise, l'envoyé, en refermant son sac. « Et vous n'avez rien gardé ? » s'étonne la veuve. « On avait dit un prix. C'était le mien. » Elle partage les billets en quatre, un tas par enfant. Le plus petit regarde le sien. « C'est papa qui nous l'envoie ? » Ambroise lace ses chaussures sans lever la tête.",
    erreurs_frequentes: [
      "Garder la différence sans rien dire à la famille.",
      "Donner à l'envoyé toute la somme, alors que le défunt n'avait pas voulu la lui offrir."
    ],
    termes: [
      { ar: "وَارِث", translit: "wârith", def: "Héritier : celui à qui revient une part des biens du défunt." },
      { ar: "وَصِيَّة", translit: "wasiyya", def: "Testament : ce que l'on demande de faire après sa mort, sur le tiers de ses biens au plus." },
      { ar: "إِجَارَةُ الْبَلَاغِ", translit: "ijâratou l-balâgh", def: "Contrat où l'on paie au pèlerin envoyé ses frais, à l'aller et au retour." }
    ],
    quiz: [
      { q: "Le défunt avait fixé cent pour un pèlerinage. On trouve un envoyé pour cinquante. À qui va le reste ?", choix: ["À l'envoyé", "À la mosquée", "Au notaire", "Aux héritiers"], bonne: 3, explication: "« كَوُجُودِهِ بِأَقَلَّ » (Khalīl) : là aussi, le reste revient à l'héritage." },
      { q: "Quelqu'un part gratuitement pour le défunt. Que devient la somme ?", choix: ["Elle revient en entier aux héritiers", "Elle paie un second pèlerin", "On la rend à la banque", "Elle est perdue"], bonne: 0, explication: "« وَالْكُلُّ فِي الثَّانِيَةِ مِيرَاثًا » (al-Dardīr)." },
      { q: "Mise en situation : Edwige exécute le testament de son oncle. Il voulait un seul pèlerinage, pour une somme fixée, sans nommer personne. L'envoyé a demandé moins. Que fait-elle de la différence ?", choix: ["Elle la garde pour sa peine", "Elle l'offre à l'envoyé", "Elle la rend aux héritiers", "Elle paie un voyage de plus"], bonne: 2, explication: "« فَلْيَرُدَّ إلَى الْوَرَثَةِ مَا فَضَلَ » (al-Moudawwana, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 3, pages: "4" },
    alertes: [
      "Texte de Mawāhib : « أَوْ تَطَوُّعِ غَيْرٍ » ; la fiche suit « أَوْ تَطَوَّعَ غَيْرٌ » (al-Dardīr, al-Mawwāq, ʿUlaysh) ; même sens.",
      "Texte d'al-Mawwāq (21611/1117) : « بِوُجُودِهِ بِأَقَلَّ » ; lire « كَوُجُودِهِ » (Mawāhib, al-Dardīr, ʿUlaysh) (n° 2098).",
      "Texte de ʿUlaysh (21614/738) : « يَكُونُ لَلْأَجِيرَانِ عَيْنُهُ » ; lire « يَكُونُ لِلْأَجِيرِ إنْ عَيَّنَهُ », « elle est pour l'envoyé, s'il l'a désigné » (même page, plus loin) (n° 2099). Le sens change.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 19 (Shamela 21604, page 569) ; témoins : al-Kharashī et al-ʿAdawī (91/651) ; al-Mawwāq (21611/1117–1118) ; ʿUlaysh (21614/737–738) ; at-Tawḍīḥ (14442/1005–1006)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-360 */
]);
