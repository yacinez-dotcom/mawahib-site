/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 3 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tomes 2 et 3 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : suite de haj-01-p2.js — haj-01-03 (faire faire le pèlerinage par un autre), à partir de la fiche 21.
   v1.0 : unité 359 — haj-01-03-21 à -26 (Mawāhib, t. 2, p. 556–559 ; al-Dardīr / al-Dasūqī, t. 2, p. 16–17)
          (2026-12-31) ; n° 2076 à 2085 ; témoins : al-Kharashī et al-ʿAdawī (91/647–649), al-Mawwāq (21611/1110–1114),
          ʿUlaysh (21614/731–735), at-Tawḍīḥ (14442/1001–1004). */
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
  }
  /* FIN-UNITE-359 */
]);
