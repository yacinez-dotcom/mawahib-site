/* Données — Kitāb al-Ḥajj, bāb 01 (haj-01) : « بَابٌ فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً » (le pèlerinage et la ʿoumra) — partie 1 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 2.
   Ce fichier : haj-01-01 (l'obligation du pèlerinage, et le pèlerinage des enfants).
   v1.0 : unité 350 — haj-01-01-01 à -07 (Mawāhib, t. 2, p. 465–482 ; al-Dardīr / al-Dasūqī, t. 2, p. 2–4)
          (2026-12-31) ; n° 1997 à 2003 ; témoins : al-Kharashī et al-ʿAdawī (91/634–637), al-Mawwāq (21611/1068–1072),
          ʿUlaysh (21614/708–711).
   v1.1 : unité 351 — haj-01-01-08 à -13b, et la synthèse haj-01-01-syn (Mawāhib, t. 2, p. 482–491 ; al-Dardīr /
          al-Dasūqī, t. 2, p. 4–5) (2026-12-31) ; n° 2004 à 2010. Fin de la partie haj-01-01. */
App.data.ajouterFiches([
  /* Unité 350 — haj-01-01-01 à -07 : l'obligation du pèlerinage, le pèlerinage des enfants */
  {
    id: "haj-01-01-01",
    kitab: "haj", bab: "01", fasl: "01", ordre: 1,
    titre: "Le pèlerinage est obligatoire une fois dans la vie ; la ʿoumra, une fois, est une sounna",
    titre_ar: "فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً",
    objectif: "Savoir combien de fois le pèlerinage et la ʿoumra sont demandés.",
    matn: "فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ مَرَّةً",
    regle_pratique: "Si tu en es capable, tu dois faire le pèlerinage une fois dans ta vie. La ʿoumra, une fois aussi, est une sounna très encouragée. Au-delà, c'est en plus, et c'est recommandé.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Celui qui peut partir et ne part pas est en faute. La Risāla dit seulement : son compte est auprès de Dieu."
    },
    explication: "« Chaque année, Envoyé de Dieu ? » Un homme pose la question trois fois. Le Prophète se tait, puis répond : s'il avait dit oui, ce serait devenu une obligation, et personne n'aurait tenu. Une fois suffit donc, pour toute une vie. Et la ʿoumra ? C'est le petit voyage : les tours de la Kaʿba et les trajets entre Ṣafā et Marwa, sans la journée de ʿArafa. Mālik la compare à la prière du witr : on ne la laisse pas de côté. Tu as déjà fait les deux ? Repartir est une belle chose. Pour la ʿoumra, une par an : la répéter dans la même année est déconseillé, selon l'avis le plus répandu.",
    aqwal: [
      { auteur: "Mālik (par al-Ḥaṭṭāb)", avis: "La ʿoumra est une sounna, comme le witr ; il ne convient pas de l'abandonner.", statut: "mashhur" },
      { auteur: "Ibn Ḥabīb et Abū Bakr ibn al-Jahm (par al-Ḥaṭṭāb)", avis: "La ʿoumra est obligatoire, comme le pèlerinage.", statut: "qawl" },
      { auteur: "Muṭarrif et Ibn al-Mājishūn (par al-Ḥaṭṭāb)", avis: "On peut refaire la ʿoumra dans la même année.", statut: "qawl" }
    ],
    muatamad: "Confirmé : le pèlerinage est l'un des piliers de l'islam, « وَمَا زَادَ عَلَيْهَا مَنْدُوبٌ », et ce qui dépasse une fois est recommandé (al-Dardīr).",
    tarjih_hattab: "Celui qui entre souvent à La Mecque depuis un lieu où l'état de pèlerinage est exigé peut répéter la ʿoumra dans l'année : « وَهُوَ الظَّاهِرُ ». Al-Ḥaṭṭāb précise qu'il ne l'a lu chez personne.",
    tanbihat: [
      "Tu as déjà fait ton pèlerinage obligatoire ? En repartant, pense aussi à faire vivre la Kaʿba au nom de tous. Cette intention te vaut la récompense d'une obligation collective.",
      "On peut faire une ʿoumra avant son premier pèlerinage (Mālik)."
    ],
    divergences: [
      "La ʿoumra est-elle au même niveau que le witr, ou au-dessus ? An-Nawādir rapporte de Mālik qu'elle est « comme le witr ». Ibn al-Ḥājj la met au-dessus ; al-Dardīr et al-Kharashī aussi."
    ],
    exemple: "Sur la porte du frigo, Yolande a collé une photo de la Kaʿba. Sa voisine l'aperçoit en rapportant un plat. « Tu y vas tous les ans ? » Yolande rit en s'essuyant les mains. « Une fois. Une seule fois, et je serai la plus heureuse des femmes. » Chaque mois, elle glisse un billet dans une boîte à biscuits.",
    erreurs_frequentes: [
      "Croire que le pèlerinage est dû chaque année.",
      "Penser que la ʿoumra remplace le pèlerinage."
    ],
    termes: [
      { ar: "حَجّ", translit: "hajj", def: "Pèlerinage : se tenir à ʿArafa la nuit de la fête, faire les sept tours de la Kaʿba et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage." },
      { ar: "عُمْرَة", translit: "ʿoumra", def: "Visite de la Kaʿba : les sept tours et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage, sans se tenir à ʿArafa." },
      { ar: "فَرْضُ الْعَيْنِ", translit: "fardou l-ʿayn", def: "Obligation qui pèse sur chaque personne, et dont nul ne s'acquitte pour les autres." }
    ],
    quiz: [
      { q: "Combien de fois le pèlerinage est-il obligatoire ?", choix: ["Tous les cinq ans", "Chaque année", "Une fois dans la vie", "Une fois tous les dix ans"], bonne: 2, explication: "« الْحَجَّ يَجِبُ مَرَّةً وَاحِدَةً فِي الْعُمْرِ » (al-Ḥaṭṭāb)." },
      { q: "Quel est le statut de la ʿoumra, selon l'avis le plus répandu ?", choix: ["Un simple voyage", "Un acte déconseillé", "Une obligation", "Une sounna très encouragée"], bonne: 3, explication: "« وَالْعُمْرَةُ سُنَّةٌ مُؤَكَّدَةٌ مَرَّةً فِي الْعُمْرِ » (la Risāla, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Romaric a fait deux ʿoumra. « Je suis quitte du pèlerinage », dit-il. Que lui réponds-tu ?", choix: ["Non, le pèlerinage reste à faire", "Oui, deux ʿoumra valent un pèlerinage", "Oui, s'il les a faites en ramadan", "Oui, s'il en fait une troisième"], bonne: 0, explication: "« الْعُمْرَةُ سُنَّةٌ مُؤَكَّدَةٌ وَلَيْسَتْ بِفَرْضٍ كَالْحَجِّ » (Mālik, par al-Ḥaṭṭāb) : ce sont deux actes différents." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "465–471" },
    alertes: [
      "Début du segment dans le « ص » de Mawāhib : « بَابُ فَرْضِ الْحَجِّ وَسُنَّةِ الْعُمْرَةِ » ; la fiche suit « فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ », qu'al-Ḥaṭṭāb trouve lui-même dans la plupart des copies (n° 1962).",
      "Les textes mentionnent des peines anciennes pour celui qui nie l'obligation : la fiche ne les reprend pas.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 2 (Shamela 21604, page 552) ; témoins : al-Kharashī et al-ʿAdawī (91/634–635) ; al-Mawwāq (21611/1068–1069) ; ʿUlaysh (21614/708)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-01-02",
    kitab: "haj", bab: "01", fasl: "01", ordre: 2,
    titre: "Faut-il partir dès que l'on peut, ou a-t-on le droit d'attendre ? Deux avis",
    titre_ar: "وَفِي فَوْرِيَّتِهِ وَتَرَاخِيهِ لِخَوْفِ الْفَوَاتِ خِلَافٌ",
    objectif: "Savoir s'il faut partir dès que l'on en est capable.",
    matn: "وَفِي فَوْرِيَّتِهِ وَتَرَاخِيهِ لِخَوْفِ الْفَوَاتِ خِلَافٌ",
    regle_pratique: "Dès que tu en es capable, pars à la première occasion : c'est l'avis retenu. D'autres savants permettent d'attendre, tant que rien ne menace ton projet.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Selon l'avis retenu, celui qui reporte sans raison est en faute. Quand il part enfin, son pèlerinage compte normalement."
    },
    explication: "L'argent est là, la santé aussi. Tu te dis : « L'an prochain. » As-tu le droit ? Deux avis connus. Premier avis, rapporté de Mālik par les savants d'Irak : non, on part l'année même. Second avis, celui de beaucoup de savants du Maghreb : on peut attendre. Mais attention, ce second avis a une limite, et tout le monde est d'accord sur elle. Ta santé baisse, ta route devient dangereuse, ton argent risque de filer ? Là, plus question de repousser. Al-Ḥaṭṭāb trouve le premier avis plus solide. Personne ne sait de quoi l'an prochain sera fait.",
    aqwal: [
      { auteur: "Mālik, d'après les savants d'Irak (par al-Ḥaṭṭāb)", avis: "C'est à faire aussitôt. Al-Qarāfī et Ibn Bazīza disent que c'est l'avis répandu.", statut: "mashhur" },
      { auteur: "Al-Fākihānī (par al-Ḥaṭṭāb)", avis: "On peut attendre, tant qu'on ne craint pas de le manquer : pour lui, c'est cela, l'avis répandu.", statut: "mashhur" },
      { auteur: "Al-Bājī et Ibn Rushd (par al-Ḥaṭṭāb)", avis: "On peut attendre : ils y voient l'avis de l'école.", statut: "qawl" },
      { auteur: "Saḥnūn (par al-Ḥaṭṭāb)", avis: "On peut attendre jusqu'à soixante ans, pas plus.", statut: "qawl" }
    ],
    muatamad: "Confirmé : partir la première année où l'on peut, « وَلَوْ ظَنَّ السَّلَامَةَ وَهُوَ الْمُعْتَمَدُ », même si l'on pense être encore en forme plus tard (al-Dardīr).",
    tarjih_hattab: "Il faut partir aussitôt : « الْقَوْلَ بِالْفَوْرِ أَرْجَحُ ». Pour lui, Khalīl aurait dû ne garder que cet avis.",
    tanbihat: [
      "Celui qui meurt sans être parti, et sans l'avoir demandé dans son testament : ses héritiers n'ont pas à payer un pèlerinage pour lui (Sanad)."
    ],
    divergences: [
      "Khalīl met les deux avis au même niveau. Al-Ḥaṭṭāb et al-Dardīr tranchent pour le premier.",
      "La question se pose-t-elle aussi pour la ʿoumra ? Al-Ḥaṭṭāb n'a trouvé personne qui en parle, rapporte al-Kharashī. Al-Dasūqī répond que oui, et cite deux auteurs."
    ],
    exemple: "« Quand la terrasse sera finie », disait Aldric. Puis : « Quand Lucie aura son bac. » La terrasse est finie depuis trois ans. Lucie travaille à Nantes. Ce soir, il ouvre l'ordinateur, regarde le solde du compte, puis ses genoux, encore solides. Il appelle sa femme. « Viens voir. On s'inscrit. »",
    erreurs_frequentes: [
      "Attendre la retraite par habitude, sans raison.",
      "Croire qu'un pèlerinage fait en retard ne compte plus."
    ],
    termes: [
      { ar: "فَوْر", translit: "fawr", def: "Immédiateté : faire une chose aussitôt, sans délai." },
      { ar: "تَرَاخٍ", translit: "tarâkhin", def: "Délai : pouvoir attendre avant de faire une chose due. Contraire : fawr." }
    ],
    quiz: [
      { q: "Tu es capable de partir cette année. Que dit l'avis retenu ?", choix: ["Attends que toute la famille puisse venir", "Pars cette année", "Attends d'avoir fini tous tes projets", "Attends d'avoir soixante ans"], bonne: 1, explication: "« فِي وُجُوبِ الْإِتْيَانِ بِهِ أَوَّلَ عَامِ الْقُدْرَةِ عَلَيْهِ » : al-Dardīr parle de la première année où l'on peut." },
      { q: "Selon le second avis, jusqu'à quand peut-on attendre ?", choix: ["Jusqu'à la naissance d'un enfant", "Pour toujours", "Tant que l'on ne craint pas de le manquer", "Exactement dix ans"], bonne: 2, explication: "« وَتَرَاخِيهِ لِخَوْفِ الْفَوَاتِ » (Khalīl)." },
      { q: "Mise en situation : Bérengère pouvait partir il y a cinq ans. Elle part enfin. Que vaut son pèlerinage ?", choix: ["Il compte pour moitié", "Elle doit en faire deux", "Il ne compte pas", "Il compte normalement"], bonne: 3, explication: "« وَيَعْصِي بِتَأْخِيرِهِ », dit al-Kharashī du retard ; mais al-ʿAdawī ajoute « مَعَ كَوْنِهِ أَدَاءً » : le pèlerinage est fait en son temps." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "471–474" },
    alertes: [
      "Texte d'al-Dasūqī (21604/553) : « ابْنِ حَبِيبٍ » ; lire « ابْنِ الْحَاجِبِ », comme dans Mawāhib (569/1023), qu'il cite, et ʿUlaysh (n° 1997).",
      "Texte de Mawāhib (569/1021) : « ابْنُ رَاشِدٍ » ; lire « ابْنُ رُشْدٍ », comme à la page suivante et chez les témoins (n° 1998).",
      "Les textes ne parlent pas des tirages au sort, des quotas ni des listes d'attente d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 2–3 (Shamela 21604, pages 552–553) ; témoins : al-Kharashī et al-ʿAdawī (91/635–636) ; al-Mawwāq (21611/1069–1070) ; ʿUlaysh (21614/708–709)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-01-03",
    kitab: "haj", bab: "01", fasl: "01", ordre: 3,
    titre: "Il faut être musulman pour que le pèlerinage ou la ʿoumra soient valables",
    titre_ar: "وَصِحَّتُهُمَا بِالْإِسْلَامِ",
    objectif: "Connaître la seule condition pour qu'un pèlerinage soit valable.",
    matn: "وَصِحَّتُهُمَا بِالْإِسْلَامِ",
    regle_pratique: "Pour que ton pèlerinage ou ta ʿoumra soient valables, il faut être musulman. C'est la seule condition de validité liée à la personne.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sans elle, le pèlerinage et la ʿoumra ne sont pas valables."
    },
    explication: "Trois petits mots chez Khalīl, et une grande porte ouverte. Le pèlerinage est un acte d'adoration : on le fait avec l'intention d'adorer Dieu, en musulman. Mais regarde ce que Khalīl ne dit pas. Il ne demande ni un âge, ni d'être instruit, ni d'être musulman depuis longtemps. Celui qui a embrassé l'islam hier peut partir demain. Même un bébé peut faire un pèlerinage valable ! Les fiches suivantes l'expliquent. Valable ne veut pourtant pas dire « obligation acquittée » : pour cela, il faut aussi être adulte et sain d'esprit, comme tu le liras à la fiche 13.",
    aqwal: [
      { auteur: "Avis répandu (adh-Dhakhīra, par al-Ḥaṭṭāb)", avis: "L'islam est une condition pour que le pèlerinage soit valable, non pour qu'il soit dû.", statut: "mashhur" },
      { auteur: "Ibn Shās (par al-Mawwāq)", avis: "Pour que le pèlerinage soit valable, il ne faut rien d'autre que l'islam.", statut: "non_precise" },
      { auteur: "Al-Bājī (par al-Ḥaṭṭāb)", avis: "Il faut aussi avoir sa raison.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « مَشْرُوطَةٌ بِالْإِسْلَامِ », leur validité dépend de l'islam (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "L'avis d'al-Bājī sur la raison contredit la Mudawwana, d'après Ibn ʿArafa."
    ],
    divergences: [
      "Al-Dasūqī trouve que Khalīl aurait pu s'en passer : tout acte fait avec une intention d'adoration demande d'être musulman, pas seulement le pèlerinage."
    ],
    exemple: "« Je suis musulmane depuis trois mois », dit Philippine, un peu gênée, au bureau de la mosquée. « Il faut attendre combien de temps avant une ʿoumra ? Il y a un examen ? » La bénévole sourit et lui tend une chaise. « Il n'y a pas d'examen. Assieds-toi, on va regarder les dates ensemble. »",
    erreurs_frequentes: [
      "Croire qu'il faut attendre plusieurs années après son entrée dans l'islam.",
      "Confondre un pèlerinage valable et un pèlerinage qui acquitte l'obligation."
    ],
    termes: [
      { ar: "حَجّ", translit: "hajj", def: "Pèlerinage : se tenir à ʿArafa la nuit de la fête, faire les sept tours de la Kaʿba et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage." },
      { ar: "عُمْرَة", translit: "ʿoumra", def: "Visite de la Kaʿba : les sept tours et les sept trajets entre Ṣafā et Marwa, en état de pèlerinage, sans se tenir à ʿArafa." }
    ],
    quiz: [
      { q: "Quelle est la condition pour qu'un pèlerinage soit valable ?", choix: ["Être musulman", "Parler arabe", "Être marié", "Avoir quarante ans"], bonne: 0, explication: "« وَلَا يُشْتَرَطُ لِصِحَّةِ الْحَجِّ إلَّا الْإِسْلَامُ » (Ibn Shās, par al-Mawwāq)." },
      { q: "Est-ce la même condition pour la ʿoumra ?", choix: ["Non, il faut en plus être adulte", "Oui", "Non, il faut avoir fait le pèlerinage avant", "Non, elle n'a aucune condition"], bonne: 1, explication: "« وَصِحَّتُهُمَا بِالْإِسْلَامِ » (Khalīl) : « leur » validité, aux deux." },
      { q: "Mise en situation : Gaultier est entré dans l'islam la semaine dernière. Un ami lui propose une ʿoumra. Serait-elle valable ?", choix: ["Oui", "Non, il doit attendre un an", "Non, il doit d'abord jeûner un ramadan", "Oui, mais seulement avec sa famille"], bonne: 0, explication: "« بِسَبَبِ أَنَّهُ لَا يُشْتَرَطُ فِي صِحَّةِ الْحَجِّ وَالْعُمْرَةِ إلَّا الْإِسْلَامُ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "474–475" },
    alertes: [
      "« ص » de Mawāhib et al-Mawwāq : « بِإِسْلَامٍ » ; même sens.",
      "Les textes discutent aussi de ceux qui ne sont pas musulmans, et de l'enfant qui quitterait l'islam : la fiche ne reprend pas ces débats.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 3 (Shamela 21604, page 553) ; témoins : al-Kharashī (91/636) ; al-Mawwāq (21611/1070–1071) ; ʿUlaysh (21614/709)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-01-04",
    kitab: "haj", bab: "01", fasl: "01", ordre: 4,
    titre: "Le responsable d'un bébé peut le faire entrer en état de pèlerinage",
    titre_ar: "فَيُحْرِمُ وَلِيٌّ عَنْ رَضِيعٍ وَجُرِّدَ قُرْبَ الْحَرَمِ",
    objectif: "Savoir comment un bébé peut faire le pèlerinage.",
    matn: "فَيُحْرِمُ وَلِيٌّ عَنْ رَضِيعٍ وَجُرِّدَ قُرْبَ الْحَرَمِ",
    regle_pratique: "Ton bébé peut faire le pèlerinage avec toi. Arrivé près de La Mecque, tu as l'intention de l'y faire entrer, et tu lui enlèves ses vêtements cousus si c'est un garçon. C'est recommandé.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Rien : on peut emmener un enfant à La Mecque sans le faire entrer en état de pèlerinage."
    },
    explication: "Une femme soulève son petit garçon et demande au Prophète : « Celui-ci a-t-il un pèlerinage ? » Il répond : « Oui, et toi, tu as une récompense. » Tout est dit. Comment faire, concrètement ? L'adulte n'attend pas de l'enfant une intention : il l'a pour lui. Et il attend d'être près de La Mecque, pour ne pas laisser un tout-petit des jours sans ses vêtements. Pour une fille, c'est le visage et les mains que l'on découvre. À partir de là, on lui évite ce qu'un pèlerin évite, comme le parfum. On ne dit pas la talbiya à sa place. S'il fait froid ? On le garde habillé, et l'on donne une compensation.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Ḥaṭṭāb)", avis: "Le pèlerinage du tout-petit est valable ; son responsable le fait entrer dans l'état de pèlerinage.", statut: "mashhur" },
      { auteur: "Al-Mawwāziyya (par al-Ḥaṭṭāb)", avis: "Pas le bébé ; mais l'enfant de quatre ou cinq ans, oui.", statut: "qawl" },
      { auteur: "ʿIyāḍ (par al-Ḥaṭṭāb)", avis: "Al-Mawwāziyya ne l'interdit pas : elle le déconseille.", statut: "non_precise" },
      { auteur: "Ibn al-Jallāb (par al-Ḥaṭṭāb)", avis: "On ne déshabille pas le bébé ; on déshabille seulement les petits qui bougent déjà.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَيُحْرِمُ نَدْبًا وَلِيٌّ أَبٌ أَوْ غَيْرُهُ عَنْ رَضِيعٍ », le responsable, père ou autre, le fait entrer en état de pèlerinage, et c'est recommandé (al-Dardīr).",
    tarjih_hattab: "L'intention, elle aussi, attend l'arrivée près de La Mecque : « هُوَ الْمُتَعَيَّنُ ».",
    tanbihat: [
      "Khalīl parle du bébé, mais la règle vaut pour tout enfant trop petit pour comprendre.",
      "Le responsable peut être le père, le tuteur, ou toute personne qui a l'enfant à sa charge (aṭ-Ṭirāz)."
    ],
    divergences: [
      "Certains, comme al-Bisāṭī, plaçaient l'intention au point d'entrée habituel, et ne retardaient que les vêtements. Al-Dasūqī répond : « وَهُوَ غَيْرُ صَوَابٍ », ce n'est pas juste."
    ],
    exemple: "L'autocar approche de La Mecque. Au fond, Ombeline déplie deux petits linges blancs sur ses genoux. Isaac, huit mois, gigote et attrape le bout du tissu. Son père se penche, l'enveloppe avec douceur, et murmure son intention pour lui. Isaac éternue. « Pèlerin enrhumé », souffle Ombeline en remontant la couverture.",
    erreurs_frequentes: [
      "Faire attendre un bébé sans vêtements pendant tout le voyage.",
      "Croire que ce pèlerinage le dispensera du sien quand il sera adulte."
    ],
    termes: [
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." },
      { ar: "مِيقَات", translit: "mîqât", def: "Lieu, ou moment, fixé pour entrer en état de pèlerinage." },
      { ar: "وَلِيّ", translit: "waliyy", def: "Tuteur : le père, ou celui qui a la charge de l'enfant ; c'est lui qui ordonne la prière." }
    ],
    quiz: [
      { q: "Qui a l'intention du pèlerinage pour un bébé ?", choix: ["L'imam de la mosquée de La Mecque", "Personne", "Le chauffeur du groupe", "Son responsable"], bonne: 3, explication: "« أَنْ يَنْوِيَ الْوَلِيُّ إدْخَالَهُ فِي الْإِحْرَامِ » (Ibn Farḥūn, par al-Ḥaṭṭāb)." },
      { q: "À quel moment le fait-on entrer en état de pèlerinage ?", choix: ["À l'aéroport de départ", "Près de La Mecque", "Après le retour", "Dès la maison"], bonne: 1, explication: "« وَجُرِّدَ قُرْبَ الْحَرَمِ » (Khalīl)." },
      { q: "Mise en situation : il fait froid, et la petite Ève tousse. Ses parents craignent de la découvrir. Que font-ils ?", choix: ["Ils la gardent habillée et donnent une compensation", "Ils annulent leur propre pèlerinage", "Ils la découvrent malgré tout", "Ils la laissent seule à l'hôtel"], bonne: 0, explication: "« أَحْرَمَ عَنْهُ مِنْ غَيْرِ تَجْرِيدِهِ وَيَفْتَدِي » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "475–480" },
    alertes: [
      "Texte d'al-Dasūqī (21604/553), dans la liste des responsables : « وَغَاصِبٍ », « un usurpateur » ; lire « وَعَاصِبٍ », « un proche parent du côté du père », comme chez ʿUlaysh (n° 1999). Le sens change.",
      "Ibn ʿArafa, sur l'enfant de huit ans : « لَا يَنْتَهِزُ » (al-Mawwāq, 21611/1072) ; lire « لَا يَنْتَهِي », « qui ne s'arrête pas quand on lui interdit » (ʿUlaysh, et la même idée dans la Mudawwana) (n° 2000).",
      "Texte de Mawāhib (569/1026) : « وَتَجْدِيدِ كُلٍّ مِنْهُمَا » (« renouveler ») ; lire « وَتَجْرِيدِ », « enlever les vêtements » : toute la page en parle (n° 2001).",
      "Les textes ne parlent ni des couches ni de l'avion. Pour la santé d'un bébé en voyage, on demande l'avis d'un médecin.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 3 (Shamela 21604, page 553) ; témoins : al-Kharashī et al-ʿAdawī (91/636) ; al-Mawwāq (21611/1071–1072) ; ʿUlaysh (21614/709–710)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-01-05",
    kitab: "haj", bab: "01", fasl: "01", ordre: 5,
    titre: "Et celui d'une personne qui a perdu la raison de façon durable",
    titre_ar: "وَمُطْبَقٍ",
    objectif: "Savoir ce que l'on fait pour un proche qui a perdu la raison.",
    matn: "وَمُطْبَقٍ",
    regle_pratique: "Un proche a perdu la raison de façon durable, et ne comprend plus ce qu'on lui dit ? Son responsable peut lui faire faire le pèlerinage, comme pour un bébé. S'il a des moments de lucidité, on les attend.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Rien : ce pèlerinage n'est pas dû."
    },
    explication: "L'école ne laisse pas cette personne sur le bord du chemin. Elle ne peut plus avoir d'intention ? Quelqu'un l'aura pour elle, avec les mêmes gestes que pour un tout-petit, et au même endroit : près de La Mecque. De qui parle-t-on ? De celui qui ne comprend pas la parole et ne sait pas répondre, même s'il distingue encore un homme d'un cheval, précise al-Ḥaṭṭāb. Et si la lucidité va et vient ? Alors on patiente : c'est à lui de dire son intention, dans un moment clair. Une seule exception : quand attendre lui ferait manquer le pèlerinage. Il n'en devait pas : ce pèlerinage est donc un plus.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Ḥaṭṭāb)", avis: "En tout, cette personne est comme le petit enfant.", statut: "mashhur" },
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "Il en tire un autre avis : si l'on refuse le pèlerinage du bébé, on refuse aussi celui-ci.", statut: "qawl" },
      { auteur: "Al-Bājī (par al-Ḥaṭṭāb)", avis: "Sans la raison, le pèlerinage n'est pas valable.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنْ كَانَ يُفِيقُ أَحْيَانًا اُنْتُظِرَ », s'il retrouve parfois ses esprits, on attend (al-Dardīr).",
    tarjih_hattab: "La bonne définition : « هُوَ الَّذِي لَا يَفْهَمُ الْخِطَابَ وَلَا يُحْسِنُ رَدَّ الْجَوَابِ », celui qui ne comprend pas ce qu'on lui dit et ne sait pas répondre.",
    tanbihat: [
      "Si l'on sait par habitude que la personne ne retrouvera pas ses esprits avant la fin du pèlerinage, on n'attend pas."
    ],
    divergences: [
      "Pour un commentateur de Khalīl, on lui enlève ses vêtements sans attendre d'être près de La Mecque. Al-Ḥaṭṭāb répond que c'est contraire à la Mudawwana."
    ],
    exemple: "Depuis l'accident, Ernest ne parle plus, et ses yeux glissent sur les visages. Sa sœur Odette l'habille chaque matin en lui racontant la météo. Cette année, elle l'emmène. Près de La Mecque, elle prend sa main et dit l'intention pour lui. Il ne répond pas. Elle remet son foulard en place et pousse doucement le fauteuil.",
    erreurs_frequentes: [
      "Décider pour quelqu'un qui a encore des moments de lucidité, sans les attendre.",
      "Croire que cette personne est en faute si elle ne part pas."
    ],
    termes: [
      { ar: "جُنُون", translit: "jounoûn", def: "Démence : perte de la raison ; celui qui en est atteint n'est pas tenu aux obligations tant qu'elle dure." },
      { ar: "وَلِيّ", translit: "waliyy", def: "Tuteur : le père, ou celui qui a la charge de l'enfant ; c'est lui qui ordonne la prière." }
    ],
    quiz: [
      { q: "Une personne a perdu durablement la raison. Qui a l'intention pour elle ?", choix: ["Le médecin", "Le guide du groupe", "Son responsable", "Personne, c'est interdit"], bonne: 2, explication: "« وَكَذَا يُحْرِمُ الْوَلِيُّ عَنْ الْمَجْنُونِ الْمُطْبِقِ قُرْبَ الْحَرَمِ » (al-Ḥaṭṭāb)." },
      { q: "Et si elle retrouve parfois ses esprits ?", choix: ["On fait comme pour un bébé, tout de suite", "On attend un moment de lucidité", "On la ramène à la maison", "On paie quelqu'un à sa place"], bonne: 1, explication: "« فَإِنَّهُ يُنْتَظَرُ بِهِ حَالَ إفَاقَتِهِ » (le commentateur de Khalīl cité par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le frère de Mahaut perd la tête certains jours, et va bien les autres. Aujourd'hui, il est confus. Le départ pour ʿArafa est dans une semaine. Que fait-elle ?", choix: ["Elle part sans lui, sans prévenir", "Elle décide pour lui dès maintenant", "Elle renonce à l'emmener", "Elle attend un jour où il est lucide"], bonne: 3, explication: "« اُنْتُظِرَ » (al-Dardīr) : le temps ne presse pas encore." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "480–481" },
    alertes: [
      "« ص » de Mawāhib : « وَمُطْبِقٌ » ; al-Mawwāq : « وَمُطْبِقٍ » ; la fiche suit « وَمُطْبَقٍ » (al-Dardīr ; ʿUlaysh épelle cette voyelle) (n° 1963).",
      "Les textes emploient un mot ancien, « majnoûn ». Ils ne nomment aucune maladie d'aujourd'hui : pour un proche atteint d'un handicap ou d'une maladie de la mémoire, on demande l'avis d'un savant et d'un médecin.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 3 (Shamela 21604, page 553) ; témoins : al-Kharashī et al-ʿAdawī (91/636) ; al-Mawwāq (21611/1072) ; ʿUlaysh (21614/710)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-01-06",
    kitab: "haj", bab: "01", fasl: "01", ordre: 6,
    titre: "Mais on ne peut pas le faire pour une personne évanouie",
    titre_ar: "لَا مُغْمًى",
    objectif: "Savoir quoi faire pour un compagnon évanoui au moment d'entrer en état de pèlerinage.",
    matn: "لَا مُغْمًى",
    regle_pratique: "On ne peut pas entrer en état de pèlerinage à la place d'une personne évanouie : cela ne compte pas. On la soigne, et on attend. Si elle se réveille à temps pour ʿArafa, elle y entre elle-même.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Ce que ses compagnons ont fait pour elle ne vaut rien."
    },
    explication: "Pour un bébé, oui ; pour un évanoui, non. Étrange ? La raison est simple. L'évanouissement est une maladie qui passe, en général vite. On attend donc que la personne revienne à elle : son intention lui appartient, et personne ne peut l'avoir à sa place. Combien de temps a-t-elle ? Jusqu'à l'aube du jour de la fête. Avant cela, elle peut encore entrer en état de pèlerinage, rejoindre ʿArafa, et son pèlerinage est complet. Et elle n'a rien à payer pour avoir dépassé l'endroit habituel : elle n'y était pour rien. Après cette aube, c'est trop tard pour cette année. Cette fiche parle d'un malaise avant l'entrée en état de pèlerinage ; après, la règle est différente.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Ḥaṭṭāb)", avis: "Ce que ses compagnons ont fait pour lui ne compte pas ; seul compte ce qu'il fait lui-même au réveil.", statut: "non_precise" },
      { auteur: "Ibn Yūnus (par al-Ḥaṭṭāb)", avis: "L'intention est dans le cœur : nul ne l'a pour un autre. Il n'y a pas de désaccord là-dessus.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "S'il se réveille avant le jour de ʿArafa et peut revenir au point d'entrée, c'est mieux ; sinon, il entre là où il est.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَا يَصِحُّ الْإِحْرَامُ عَنْهُ وَلَوْ خِيفَ فَوَاتُ الْحَجِّ », ce n'est pas valable, même si l'on craint qu'il manque le pèlerinage (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Ibn al-Qāsim n'avait rien retenu de Mālik sur une éventuelle compensation : « J'espère qu'il ne doit rien. » Sanad trouve cela évident."
    ],
    divergences: [],
    exemple: "Au point d'entrée, Anselme s'écroule contre la portière du bus. « Il faut dire l'intention pour lui, vite ! » s'affole Régis. Le guide est déjà au téléphone avec les secours. « Non. Ça ne servirait à rien. Mets-lui de l'ombre, plutôt. » Le soir, à l'hôpital, Anselme ouvre un œil. « J'ai raté quoi ? » « Rien encore. À toi de parler. »",
    erreurs_frequentes: [
      "Parler à la place d'un évanoui, puis croire que son pèlerinage est en règle.",
      "Continuer la route sans le faire soigner."
    ],
    termes: [
      { ar: "إِغْمَاء", translit: "ighmâ'", def: "Évanouissement, perte de connaissance." },
      { ar: "مِيقَات", translit: "mîqât", def: "Lieu, ou moment, fixé pour entrer en état de pèlerinage." }
    ],
    quiz: [
      { q: "Un compagnon est évanoui au point d'entrée. Peux-tu entrer en état de pèlerinage à sa place ?", choix: ["Oui, en cas d'urgence", "Oui, si tu es son frère", "Non, cela ne compte pas", "Oui, si le groupe est d'accord"], bonne: 2, explication: "« فَلَوْ أَحْرَمَ عَنْهُ أَحَدٌ لَمْ يَصِحَّ إحْرَامُهُ عَنْهُ » (al-Ḥaṭṭāb)." },
      { q: "Pourquoi est-ce permis pour un bébé, et pas ici ?", choix: ["L'évanouissement passe en général vite", "Le bébé voyage gratuitement", "L'évanoui est trop lourd à porter", "L'évanoui est en faute"], bonne: 0, explication: "« أَنَّ الْإِغْمَاءَ مَرَضٌ يُتَرَقَّبُ زَوَالُهُ بِالْقُرْبِ غَالِبًا » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Solange, évanouie avant le point d'entrée, se réveille la veille de ʿArafa, déjà à La Mecque. Que fait-elle ?", choix: ["Elle rentre chez elle", "Elle entre elle-même en état de pèlerinage et va à ʿArafa", "Elle se contente de ce que son groupe a dit pour elle", "Elle doit payer une bête pour son retard"], bonne: 1, explication: "« ثُمَّ إنْ أَفَاقَ فِي زَمَنٍ يُدْرِكُ الْوُقُوفَ فِيهِ أَحْرَمَ وَأَدْرَكَ وَلَا دَمَ عَلَيْهِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "481" },
    alertes: [
      "Texte de Mawāhib (569/1031) : « وَإِنْ لَمْ يَقِفْ حَتَّى طَلَعَ الْفَجْرُ » (« s'il ne se tient pas à ʿArafa ») ; lire « لَمْ يُفِقْ », « s'il ne se réveille pas », comme plus bas dans la même page et chez al-Mawwāq (n° 2002).",
      "Le conseil d'appeler les secours est un choix de rédaction.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 3 (Shamela 21604, page 553) ; témoins : al-Kharashī et al-ʿAdawī (91/636) ; al-Mawwāq (21611/1072) ; ʿUlaysh (21614/710)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-01-07",
    kitab: "haj", bab: "01", fasl: "01", ordre: 7,
    titre: "L'enfant qui comprend demande l'accord de son responsable ; sinon, celui-ci peut tout arrêter",
    titre_ar: "وَالْمُمَيِّزُ بِإِذْنِهِ وَإِلَّا فَلَهُ تَحْلِيلُهُ",
    objectif: "Savoir comment un enfant qui comprend fait le pèlerinage.",
    matn: "وَالْمُمَيِّزُ بِإِذْنِهِ وَإِلَّا فَلَهُ تَحْلِيلُهُ",
    regle_pratique: "L'enfant qui comprend ce qu'on lui dit, et sait répondre, a sa propre intention. Il lui faut l'accord de son responsable. S'il s'en passe, celui-ci peut arrêter son pèlerinage, si c'est mieux pour l'enfant.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Sans accord, son entrée en état de pèlerinage est valable, mais son responsable peut y mettre fin."
    },
    explication: "À quel âge un enfant fait-il cela lui-même ? Les textes refusent de donner un chiffre. Tu lui parles, il comprend ; tu poses une question, il répond : il est prêt. C'est lui qui a l'intention, pas toi. Mais un pèlerinage est long et fatigant, et tu connais ses forces mieux que lui. D'où la règle de l'accord. Il a commencé sans rien demander ? Regarde son intérêt, pas ton agacement. S'il vaut mieux qu'il continue, il continue. S'il vaut mieux arrêter, tu as l'intention de l'en faire sortir, et tu lui coupes les cheveux. Tu avais dit oui, et il a commencé ? Alors on va jusqu'au bout.",
    aqwal: [
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Même sans accord, l'enfant est bien entré en état de pèlerinage : c'est l'avis le plus clair.", statut: "non_precise" },
      { auteur: "Ibn ʿAbd as-Salām (par al-Ḥaṭṭāb)", avis: "Il se demandait si le responsable a vraiment le droit d'arrêter l'enfant. Ibn ʿArafa répond par des textes de l'école qui l'admettent.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَلَهُ تَحْلِيلُهُ إنْ رَآهُ مَصْلَحَةً », le responsable peut l'arrêter s'il y voit l'intérêt de l'enfant (al-Dardīr). On peut retirer son accord avant que l'enfant commence, non après : « وَهُوَ الْمُعْتَمَدُ » (al-Dasūqī).",
    tarjih_hattab: "On peut retirer son accord tant que l'enfant n'a pas commencé : « الظَّاهِرُ أَنَّ لَهُ الرُّجُوعَ ».",
    tanbihat: [
      "Le responsable peut-il avoir l'intention à la place d'un enfant qui comprend ? Al-Ḥaṭṭāb n'a pas trouvé de texte. D'après la logique de l'école, non : ce que l'enfant peut faire, il le fait.",
      "Si l'enfant est tout près de l'âge adulte, il vaut mieux l'arrêter : il pourra ainsi commencer un pèlerinage qui comptera pour son obligation."
    ],
    divergences: [
      "Al-Kharashī fait partir l'enfant du point d'entrée habituel. Al-ʿAdawī et al-Dardīr précisent : seulement s'il est proche de l'âge adulte ; sinon, près de La Mecque."
    ],
    exemple: "Léopold a neuf ans et un carnet rempli de questions. Dans le bus, il se lève : « Papa, je l'ai dite tout seul, l'intention ! » Son père cligne des yeux. Il pense à la chaleur, aux longues marches. Il regarde aussi ce visage fier. « Tu aurais dû me demander. » Un silence. « Bon. Tu bois quand je te le dis, et tu me tiens la main. On y va. »",
    erreurs_frequentes: [
      "Décider à la place d'un enfant qui comprend.",
      "Arrêter son pèlerinage par colère, sans regarder son intérêt."
    ],
    termes: [
      { ar: "مُمَيِّز", translit: "moumayyiz", def: "Enfant doué de discernement, qui comprend ce qu'on lui dit et sait répondre." },
      { ar: "وَلِيّ", translit: "waliyy", def: "Tuteur : le père, ou celui qui a la charge de l'enfant ; c'est lui qui ordonne la prière." }
    ],
    quiz: [
      { q: "À quoi reconnaît-on l'enfant qui « comprend » ?", choix: ["Il comprend ce qu'on lui dit et sait répondre", "Il a exactement sept ans", "Il mesure plus d'un mètre vingt", "Il sait lire"], bonne: 0, explication: "« الَّذِي يَفْهَمُ الْخِطَابَ وَيُحْسِنُ رَدَّ الْجَوَابِ » (al-Dardīr)." },
      { q: "Un enfant entre en état de pèlerinage sans demander. Que peut faire son responsable ?", choix: ["L'arrêter toujours", "Le punir en le laissant seul", "L'arrêter ou le laisser, selon l'intérêt de l'enfant", "Rien du tout"], bonne: 2, explication: "« بِحَسَبِ مَا يَرَى مِنْ الْمَصْلَحَةِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Adélie, dix ans, a eu l'accord de sa mère et a commencé. Fatiguée, la mère voudrait revenir sur son accord. Le peut-elle ?", choix: ["Oui, avant ʿArafa", "Oui, à tout moment", "Oui, si le père est d'accord", "Non"], bonne: 3, explication: "« فَإِنْ أَحْرَمَ بِإِذْنِهِ لَمْ يَكُنْ لَهُ تَحْلِيلُهُ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "481–482" },
    alertes: [
      "Texte de Mawāhib (569/1032), citant Ashhab : « حَلَّلَ الصَّبِيُّ وَلِيَّهُ », « l'enfant a délié son responsable » ; lire « الصَّبِيَّ وَلِيُّهُ », « le responsable a délié l'enfant » (n° 2003). Le sens s'inverse.",
      "Les textes appliquent la même règle à l'adulte placé sous tutelle.",
      "Si l'enfant est malade ou en danger, on s'occupe d'abord de lui ; ce conseil est un choix de rédaction.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 3–4 (Shamela 21604, pages 553–554) ; témoins : al-Kharashī et al-ʿAdawī (91/636–637) ; ʿUlaysh (21614/711)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-350 */
  /* Unité 351 — haj-01-01-08 à -13b et synthèse : l'enfant et ses proches, les conditions de l'obligation */
  {
    id: "haj-01-01-08",
    kitab: "haj", bab: "01", fasl: "01", ordre: 8,
    titre: "L'enfant arrêté ainsi n'a rien à rattraper ; l'esclave, si (droit ancien)",
    titre_ar: "وَلَا قَضَاءَ بِخِلَافِ الْعَبْدِ",
    objectif: "Savoir si l'enfant que l'on a arrêté doit refaire ce pèlerinage.",
    matn: "وَلَا قَضَاءَ بِخِلَافِ الْعَبْدِ",
    regle_pratique: "Ton enfant avait commencé sans ton accord, et tu as mis fin à son pèlerinage ? Il ne doit rien rattraper, ni maintenant, ni quand il sera grand.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien à rattraper pour l'enfant."
    },
    explication: "On ne demande pas à un enfant de réparer. Pourquoi ? Parce qu'il n'est pas encore tenu aux obligations, et que l'arrêt était dans son intérêt. L'affaire est close. Khalīl oppose aussitôt un autre cas, celui de l'esclave arrêté par son maître : lui doit refaire ce pèlerinage, une fois libre. C'est du droit ancien. Mais la même idée vaut pour l'épouse, disent al-Dardīr et ʿUlaysh. Elle commence un pèlerinage en plus sans l'accord de son mari, et il y met fin : elle le refera plus tard. Pour son pèlerinage obligatoire, c'est différent : là, il n'a pas le droit de l'arrêter.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Ḥaṭṭāb)", avis: "L'esclave arrêté par son maître rattrape ce pèlerinage (droit ancien).", statut: "mashhur" },
      { auteur: "Ashhab et Saḥnūn (par al-Ḥaṭṭāb)", avis: "Il ne rattrape rien, comme l'enfant (droit ancien).", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَلَا قَضَاءَ عَلَيْهِ إذَا حَلَّلَهُ ثُمَّ بَلَغَ », rien à rattraper s'il a été arrêté puis est devenu adulte (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "La différence entre l'enfant et l'esclave : l'enfant n'est pas encore tenu aux obligations, l'esclave l'est."
    ],
    divergences: [
      "Al-Dasūqī explique la différence autrement : on limite l'enfant pour son propre bien, alors que l'esclave et l'épouse le sont pour le droit de quelqu'un d'autre."
    ],
    exemple: "« Alors j'ai un pèlerinage à rendre ? » s'inquiète Théophile, neuf ans, le crâne fraîchement tondu. Il était entré en état de pèlerinage sans rien dire à personne. Hier, avec cette fièvre, son père a tout arrêté. « Tu ne dois rien à personne », dit celui-ci en lui tendant une gourde. Théophile passe la main sur sa tête. « Même pas les cheveux ? » « Même pas les cheveux. »",
    erreurs_frequentes: [
      "Faire porter à un enfant la dette d'un pèlerinage interrompu.",
      "Confondre ce pèlerinage arrêté avec le pèlerinage obligatoire, qu'il devra faire une fois adulte."
    ],
    termes: [
      { ar: "مُمَيِّز", translit: "moumayyiz", def: "Enfant doué de discernement, qui comprend ce qu'on lui dit et sait répondre." },
      { ar: "بُلُوغ", translit: "bouloûgh", def: "Puberté : l'âge où l'on devient responsable des obligations." }
    ],
    quiz: [
      { q: "Ton enfant avait commencé sans ton accord, et tu l'as arrêté. Que doit-il ?", choix: ["Rien", "Un mois de jeûne", "Un pèlerinage à rattraper", "Une bête à sacrifier"], bonne: 0, explication: "« فَلَا يَجِبُ عَلَيْهِ قَضَاؤُهُ لَا قَبْلَ الْبُلُوغِ وَلَا بَعْدَهُ » (al-Ḥaṭṭāb)." },
      { q: "Une épouse entre en état de pèlerinage pour son pèlerinage obligatoire. Son mari peut-il y mettre fin ?", choix: ["Oui, toujours", "Oui, avant ʿArafa", "Oui, s'il paie le voyage", "Non"], bonne: 3, explication: "« وَأَمَّا إذَا أَحْرَمَتْ بِفَرْضٍ فَلَيْسَ لَهُ أَنْ يُحَلِّلَهَا مِنْهُ » (al-Dasūqī)." },
      { q: "Mise en situation : à dix ans, Côme a vu son pèlerinage arrêté par sa mère. Il a maintenant vingt ans. Doit-il d'abord rattraper celui de ses dix ans ?", choix: ["Oui, avant tout autre", "Oui, mais seulement une ʿoumra", "Non, il fait simplement son pèlerinage obligatoire", "Oui, avec une compensation"], bonne: 2, explication: "« وَلَا قَضَاءَ » (Khalīl) : celui de l'enfance n'est pas à rattraper." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "482–483" },
    alertes: [
      "Le cas de l'esclave relève du droit ancien : la fiche le résume.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 4 (Shamela 21604, page 554) ; témoins : al-Kharashī (91/636–637) ; al-Mawwāq (21611/1074–1075) ; ʿUlaysh (21614/711)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-01-09",
    kitab: "haj", bab: "01", fasl: "01", ordre: 9,
    titre: "L'enfant fait lui-même tout ce qu'il peut ; pour le reste, l'adulte agit à sa place, quand c'est possible",
    titre_ar: "وَأَمَرَهُ مَقْدُورَهُ وَإِلَّا نَابَ عَنْهُ إنْ قَبِلَهَا كَطَوَافٍ لَا كَتَلْبِيَةٍ وَرُكُوعٍ",
    objectif: "Savoir ce que l'enfant fait lui-même, et ce que l'on fait pour lui.",
    matn: "وَأَمَرَهُ مَقْدُورَهُ وَإِلَّا نَابَ عَنْهُ إنْ قَبِلَهَا كَطَوَافٍ لَا كَتَلْبِيَةٍ وَرُكُوعٍ",
    regle_pratique: "Ton enfant fait lui-même tout ce qu'il peut. Il ne peut pas marcher ? Tu le portes pour les tours et les trajets. Il ne peut pas lancer les cailloux ? Tu les lances pour lui. La talbiya et la prière, elles, ne se font pas à sa place.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Ce que personne ne peut faire à sa place, comme la talbiya, tombe simplement."
    },
    explication: "Quatre cas, et l'on s'y retrouve toujours. Un : il y arrive seul, alors il le fait. Deux : il n'y arrive pas seul, mais on peut le faire avec lui, sur ton dos ou dans tes bras ; c'est le cas des tours de la Kaʿba. Trois : ce n'est pas possible non plus, mais un autre peut agir pour lui, comme pour les cailloux. Quatre : rien de tout cela, et l'acte tombe, sans rien à payer. Nul ne prie pour un autre. Un détail pratique, rapporté d'al-Qarāfī : fais d'abord tes propres tours, puis les siens. Pour les trajets entre Ṣafā et Marwa, une seule fois suffit pour vous deux. Et s'il parle, apprends-lui la talbiya !",
    aqwal: [
      { auteur: "Avis répandu (par al-Ḥaṭṭāb)", avis: "La talbiya et les deux rakʿas ne se font pas à la place de l'enfant.", statut: "mashhur" },
      { auteur: "Ḥamdīs, d'après Ibn ʿAbd al-Ḥakam (par al-Ḥaṭṭāb)", avis: "Son responsable prie pour lui les deux rakʿas des tours.", statut: "qawl" },
      { auteur: "Al-Qarāfī (par al-Mawwāq)", avis: "Celui qui porte l'enfant a déjà fait ses propres tours ; celui qui lance pour lui a déjà lancé les siens.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَأَمَرَهُ وَلِيُّهُ وُجُوبًا مَقْدُورَهُ », son responsable doit lui faire faire ce dont il est capable (al-Dardīr).",
    tarjih_hattab: "Porter l'enfant, ce n'est pas le remplacer : il fait les tours avec toi. Al-Ḥaṭṭāb propose donc de parler de ce qui se fait « avec lui » : « فَعَلَ بِهِ كَالطَّوَافِ وَالسَّعْيِ ».",
    tanbihat: [
      "Pour les tours, l'enfant suit les mêmes conditions que tout le monde, comme être propre et couvert. Un tout-petit qui perd ses ablutions en route n'annule pas ses tours (Ibn Farḥūn).",
      "Tout cela vaut aussi pour la personne qui a perdu durablement la raison (la Mudawwana)."
    ],
    divergences: [
      "Khalīl donne les tours comme exemple de ce que l'on fait à la place de l'enfant. Al-Ḥaṭṭāb, al-Dardīr et ʿUlaysh trouvent l'exemple mal choisi : lancer les cailloux convient mieux."
    ],
    exemple: "Troisième tour. Iris, quatre ans, marche encore, la main dans celle de son père. Au cinquième, elle s'arrête net. « Mes jambes sont cassées. » Hop, sur les épaules. De là-haut, elle voit tout, et elle répète la talbiya une syllabe sur deux. Demain, il lancera les cailloux pour elle, après les siens.",
    erreurs_frequentes: [
      "Lancer d'abord les cailloux de l'enfant, puis les siens.",
      "Prier à la place de son enfant."
    ],
    termes: [
      { ar: "طَوَاف", translit: "ṭawâf", def: "Les sept tours que l'on fait autour de la Kaʿba." },
      { ar: "سَعْي", translit: "saʿy", def: "Les sept allers-retours entre Ṣafā et Marwa, pendant le pèlerinage." },
      { ar: "تَلْبِيَة", translit: "talbiya", def: "Formule « labbayka Llâhoumma labbayk » que le pèlerin répète ; même règle que l'adhān pour le salut." }
    ],
    quiz: [
      { q: "Ton enfant ne peut plus marcher pendant les tours de la Kaʿba. Que fais-tu ?", choix: ["Tu le portes", "Tu paies quelqu'un pour les faire chez lui", "Tu fais ses tours sans lui", "Tu les remplaces par une prière"], bonne: 0, explication: "« لَا بُدَّ أَنْ يُطَافَ بِهِ وَيَسْعَى مَحْمُولًا » (al-Ḥaṭṭāb)." },
      { q: "Un bébé ne peut pas dire la talbiya. Que fais-tu ?", choix: ["Tu la dis pour lui", "Tu attends qu'il parle", "Tu sacrifies une bête", "Rien, elle tombe"], bonne: 3, explication: "« سَقَطَ حُكْمُ التَّلْبِيَةِ فِي حَقِّهِ » (aṭ-Ṭirāz, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Bastien doit lancer ses cailloux et ceux de sa fille de deux ans. Dans quel ordre ?", choix: ["Seulement les siens, les autres ne comptent pas", "Les siens, puis ceux de sa fille", "Ceux de sa fille, puis les siens", "Tous en même temps"], bonne: 1, explication: "« وَلَا يَرْمِي عَنْهُ إلَّا مَنْ رَمَى عَنْ نَفْسِهِ » (al-Qarāfī, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "483–484" },
    alertes: [
      "« ص » de Mawāhib : « مَقْدُورُهُ » et « قَبْلَهَا » (« avant elle ») ; la fiche suit « مَقْدُورَهُ » et « قَبِلَهَا », « si l'acte accepte que l'on agisse pour lui » (tous les autres) (n° 1964).",
      "Les textes ne parlent pas des poussettes ni des fauteuils roulants.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 4 (Shamela 21604, page 554) ; témoins : al-Kharashī et al-ʿAdawī (91/637) ; al-Mawwāq (21611/1075–1076) ; ʿUlaysh (21614/711–712)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-01-10",
    kitab: "haj", bab: "01", fasl: "01", ordre: 10,
    titre: "L'adulte l'emmène à tous les endroits où il faut être présent",
    titre_ar: "وَأَحْضَرَهُمْ الْمَوَاقِفَ",
    objectif: "Savoir où emmener l'enfant pendant le pèlerinage.",
    matn: "وَأَحْضَرَهُمْ الْمَوَاقِفَ",
    regle_pratique: "Emmène l'enfant avec toi à ʿArafa : c'est obligatoire, et personne ne peut y être à sa place. L'emmener aussi à Mouzdalifa et à Minā est recommandé.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Sans sa présence à ʿArafa, son pèlerinage n'est pas complet."
    },
    explication: "On vient de lire que l'on peut agir pour l'enfant. Un parent fatigué pourrait se dire : « Je vais à ʿArafa pour lui, il reste à l'hôtel. » Khalīl ferme cette porte tout de suite. Être présent, cela ne se fait pas par quelqu'un d'autre. L'enfant doit y être, même endormi contre toi, même dans son landau. Cela vaut pour le bébé, pour l'enfant qui comprend, et pour la personne qui a perdu la raison. Pour les autres étapes, Mouzdalifa et Minā, c'est vivement conseillé, sans être obligatoire. Tiens compte de la foule et de la chaleur.",
    aqwal: [
      { auteur: "Al-Qarāfī (par al-Mawwāq)", avis: "On part avec lui le huitième jour du mois, on se tient avec lui à ʿArafa et on passe la nuit avec lui à Mouzdalifa.", statut: "non_precise" },
      { auteur: "Al-Bisāṭī (par al-Ḥaṭṭāb)", avis: "Khalīl le précise pour que l'on ne croie pas leur présence inutile.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وُجُوبًا بِعَرَفَةَ وَنَدْبًا بِغَيْرِهَا », obligatoire à ʿArafa, recommandé ailleurs (al-Dardīr).",
    tarjih_hattab: "Khalīl parle de trois lieux : ʿArafa, Mouzdalifa et Minā. Al-Ḥaṭṭāb écarte ceux qui n'y voyaient que ʿArafa : « وَهَذَا لَيْسَ بِظَاهِرٍ ».",
    tanbihat: [],
    divergences: [
      "Al-Kharashī ajoute celui qui s'évanouit après être entré en état de pèlerinage : on l'emmène aussi. Al-Ḥaṭṭāb trouve que la phrase de Khalīl ne parle pas de lui.",
      "Al-Dardīr aurait préféré un autre mot que « lieux où l'on se tient », car on ne se tient, à proprement parler, qu'à ʿArafa."
    ],
    exemple: "Sous la tente, à ʿArafa, Lubin dort, la bouche ouverte, un éventail en carton au-dessus de lui. « Il ne se rend compte de rien », sourit sa grand-mère. Elle agite l'éventail d'une main et lève l'autre vers le ciel. Dehors, des milliers de voix. Lubin se retourne, et soupire. Il y était.",
    erreurs_frequentes: [
      "Laisser l'enfant à l'hôtel pendant la journée de ʿArafa, en croyant y être pour lui.",
      "Épuiser un tout-petit pour des étapes qui ne sont que recommandées."
    ],
    termes: [
      { ar: "الْوُقُوفُ بِعَرَفَةَ", translit: "al-wouqoûfou bi-ʿarafa", def: "Fait de se tenir à ʿArafa au moment fixé : sans cela, pas de pèlerinage." },
      { ar: "مُزْدَلِفَة", translit: "mouzdalifa", def: "Mouzdalifa : lieu où les pèlerins passent la nuit après ʿArafa." }
    ],
    quiz: [
      { q: "Peux-tu te tenir à ʿArafa à la place de ton enfant, resté à l'hôtel ?", choix: ["Oui, si tu en as l'intention", "Oui, s'il fait chaud", "Non, il doit y être", "Oui, s'il a moins de deux ans"], bonne: 2, explication: "« وَلَا يَنُوبُ عَنْهُمْ فِي ذَلِكَ » (al-Ḥaṭṭāb)." },
      { q: "L'emmener à Mouzdalifa et à Minā, est-ce obligatoire ?", choix: ["Non, c'est recommandé", "Non, c'est interdit", "Oui, autant qu'à ʿArafa", "Oui, sinon tout est à refaire"], bonne: 0, explication: "« وَنَدْبًا فِي الْبَاقِي » (ʿUlaysh)." },
      { q: "Mise en situation : le petit Oscar s'est endormi avant d'arriver à ʿArafa, et ne se réveille pas de l'après-midi. Était-il présent ?", choix: ["Non, il fallait qu'il soit réveillé", "Oui, il y était, dans les bras de sa mère", "Oui, mais il doit une compensation", "Non, il fallait qu'il parle"], bonne: 1, explication: "« أَحْضَرَ الْوَلِيُّ الرَّضِيعَ » (al-Dardīr) : ce qui est demandé au responsable, c'est de l'amener." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "484" },
    alertes: [
      "Le sommeil de l'enfant n'est pas traité par ces textes : la fiche s'appuie sur ce qu'ils disent du bébé, qu'il suffit d'amener.",
      "Le conseil sur la foule et la chaleur est un choix de rédaction.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 4 (Shamela 21604, page 554) ; témoins : al-Kharashī et al-ʿAdawī (91/637) ; al-Mawwāq (21611/1076) ; ʿUlaysh (21614/712)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-01-11",
    kitab: "haj", bab: "01", fasl: "01", ordre: 11,
    titre: "Qui paie le surcoût du voyage de l'enfant ?",
    titre_ar: "وَزِيَادَةُ النَّفَقَةِ عَلَيْهِ إنْ خِيفَ ضَيْعَةٌ وَإِلَّا فَوَلِيُّهُ",
    objectif: "Savoir qui paie le voyage d'un enfant qui a son propre argent.",
    matn: "وَزِيَادَةُ النَّفَقَةِ عَلَيْهِ إنْ خِيفَ ضَيْعَةٌ وَإِلَّا فَوَلِيُّهُ",
    regle_pratique: "Un voyage coûte plus cher que la vie à la maison. Si l'enfant avait quelqu'un pour le garder, c'est toi qui paies la différence. Si le laisser l'aurait mis en danger, on peut la prendre sur son argent à lui.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Celui qui a dépensé à tort l'argent de l'enfant le lui rend."
    },
    explication: "La règle vise d'abord l'enfant qui possède quelque chose : un héritage, une épargne. Son argent n'est pas le tien. Tu as envie qu'il vienne ? Belle idée, mais c'est ton envie : tu paies le billet, et tout ce qui dépasse ses dépenses ordinaires. Ses repas de tous les jours, eux, peuvent rester à sa charge, comme à la maison. Et si personne ne peut s'occuper de lui en ton absence ? Alors le voyage est dans son intérêt, et le surcoût aussi. Il n'a rien du tout ? C'est toi qui paies, et tu ne lui laisses pas de dette. Le danger, précise al-Dasūqī, ce peut être aussi de mauvaises fréquentations.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Ḥaṭṭāb)", avis: "Père, mère ou tuteur : nul ne dépense l'argent de l'enfant pour ce voyage, sauf s'il craint pour lui en le laissant. Sinon, il rembourse.", statut: "non_precise" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Si le voyage est dangereux pour lui, par grande chaleur ou grand froid, on n'a pas le droit de l'emmener.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَوَلِيُّهُ الْغَارِمُ لِتِلْكَ الزِّيَادَةِ », c'est son responsable qui supporte cette différence (al-Dardīr).",
    tarjih_hattab: "Une mère peut voyager avec son enfant, même sans craindre pour lui, quand le père est mort et n'a pas désigné de tuteur : sa tendresse vaut celle du père, « بَلْ هِيَ أَعْظَمُ », et même plus.",
    tanbihat: [
      "Si le père est vivant, la mère n'emmène l'enfant au loin qu'avec son accord (Sanad).",
      "Si l'enfant tombe malade ou meurt en voyage sans aucune négligence, son responsable n'a rien à payer (Sanad)."
    ],
    divergences: [
      "Khalīl dit que la différence est « à la charge de l'enfant ». Al-Dardīr aurait préféré « sur son argent » : s'il n'en a pas, il ne doit rien."
    ],
    exemple: "À la mort de ses parents, Gaspard a reçu un livret d'épargne. Son oncle Fulbert le garde comme un œuf. « Je l'emmène à La Mecque », annonce-t-il au dîner. « Avec son livret ? » demande sa femme. « Avec le mien. Ta sœur voulait bien le garder. C'est moi qui ai envie qu'il vienne. »",
    erreurs_frequentes: [
      "Se servir dans l'épargne de l'enfant parce que « c'est pour son bien ».",
      "Emmener un enfant fragile en pleine canicule."
    ],
    termes: [
      { ar: "نَفَقَة", translit: "nafaqa", def: "Entretien : ce que l'on doit à un proche pour vivre, nourriture, vêtement et logement." },
      { ar: "وَلِيّ", translit: "waliyy", def: "Tuteur : le père, ou celui qui a la charge de l'enfant ; c'est lui qui ordonne la prière." }
    ],
    quiz: [
      { q: "Ta nièce, dont tu as la garde, a un héritage. Sa grand-mère pouvait la garder, mais tu l'emmènes. Qui paie le billet ?", choix: ["Sa grand-mère", "Ta nièce, sur son héritage", "Toi", "Personne, on emprunte pour elle"], bonne: 2, explication: "« لِأَنَّهُ أَدْخَلَهُ فِي ذَلِكَ مِنْ غَيْرِ ضَرُورَةٍ » (al-Kharashī)." },
      { q: "Et si personne d'autre ne pouvait s'occuper d'elle ?", choix: ["Tu dois payer quand même", "La mosquée paie", "Il faut annuler le voyage", "Le surcoût peut être pris sur son argent"], bonne: 3, explication: "« لِأَنَّ النَّفَقَةَ حِينَئِذٍ مِنْ مَصَالِحِهِ » (al-Kharashī)." },
      { q: "Mise en situation : Clotilde a pris le voyage sur l'épargne de son neveu, alors que ses grands-parents voulaient bien le garder. Que fait-elle ?", choix: ["Rien, c'était pour un pèlerinage", "Elle rembourse ce qui dépasse ses dépenses ordinaires", "Elle rembourse la moitié", "Elle attend qu'il réclame"], bonne: 1, explication: "« إلَّا قَدْرَ مَا كَانَ يُنْفِقُ عَلَيْهِ فِي مَقَامِهِ » (la Mudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "484–486" },
    alertes: [
      "« ص » de Mawāhib : « ضَيَاعُهُ » ; al-Mawwāq : « ضَيْعَتُهُ » ; ʿUlaysh : « ضَيْعَةً » ; la fiche suit « ضَيْعَةٌ » (al-Dardīr, al-Kharashī) ; même sens (n° 1965).",
      "Texte de Mawāhib (569/1035) : « مَنْ يُكَلِّفُهُ », « quelqu'un qui le charge » ; lire « مَنْ يَكْفُلُهُ », « quelqu'un qui s'occupe de lui » (n° 2004).",
      "Texte de ʿUlaysh (21614/712) : « أَيًّا كَانَ أَوْ وَصِيَّهُ » ; lire « أَبًا كَانَ », « que ce soit le père, ou son tuteur » (n° 2005).",
      "Les lois d'aujourd'hui sur l'argent des mineurs et l'autorisation de voyager s'appliquent aussi : on se renseigne.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 4 (Shamela 21604, page 554) ; témoins : al-Kharashī et al-ʿAdawī (91/637) ; al-Mawwāq (21611/1076–1077) ; ʿUlaysh (21614/712)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-01-12",
    kitab: "haj", bab: "01", fasl: "01", ordre: 12,
    titre: "Et qui répare ses erreurs pendant le pèlerinage ?",
    titre_ar: "كَجَزَاءِ صَيْدٍ وَفِدْيَةٍ بِلَا ضَرُورَةٍ",
    objectif: "Savoir qui répare les écarts d'un enfant en état de pèlerinage.",
    matn: "كَجَزَاءِ صَيْدٍ وَفِدْيَةٍ بِلَا ضَرُورَةٍ",
    regle_pratique: "Ton enfant s'est parfumé, ou a porté un vêtement cousu, alors qu'il était en état de pèlerinage ? La compensation est à ta charge, sur ton argent, même s'il en a, et même si c'était nécessaire.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La compensation reste due par le responsable."
    },
    explication: "C'est toi qui l'as fait entrer dans cet état, avec ses interdits. Tu aurais pu l'emmener sans cela ! Il est donc juste que tu en portes les conséquences. Voilà toute la différence avec la fiche précédente : ici, peu importe qu'il ait eu, ou non, quelqu'un pour le garder. Même un parfum mis pour le soigner entre dans la règle. Khalīl écrit pourtant « sans nécessité ». Les commentateurs corrigent : avec ou sans nécessité, c'est pareil. Une précision : tu répares en nourrissant des pauvres ou en sacrifiant une bête. Tu ne peux pas jeûner à sa place.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Ḥaṭṭāb)", avis: "C'est au père de payer, même si l'enfant a de l'argent. Al-Kāfī dit que c'est l'avis le plus connu.", statut: "mashhur" },
      { auteur: "Mālik dans al-Mawwāziyya (par al-Ḥaṭṭāb)", avis: "On suit la règle du surcoût : sur l'argent de l'enfant s'il ne pouvait rester seul, sinon sur celui du responsable. Ibn Yūnus le préfère, et Sanad le dit répandu.", statut: "mashhur" },
      { auteur: "Troisième avis (rapporté sans attribution par al-Ḥaṭṭāb)", avis: "Toujours sur l'argent de l'enfant.", statut: "qawl" }
    ],
    muatamad: "Confirmé : la compensation est toujours à la charge du responsable, nécessité ou non : « هُوَ ظَاهِرُ الْمُدَوَّنَةِ وَهُوَ الْمَذْهَبُ » (al-Dasūqī).",
    tarjih_hattab: "Le premier avis est la lecture la plus juste de Khalīl : « وَالِاحْتِمَالُ الْأَوَّلُ أَقْرَبُ وَأَوْلَى ».",
    tanbihat: [
      "Un animal sauvage tué à l'intérieur du territoire sacré : c'est une faute de l'enfant lui-même, dit Sanad, et l'on prend sur son argent. Al-Ḥaṭṭāb le suit."
    ],
    divergences: [
      "Les mots de Khalīl, « sans nécessité », sont faibles, dit ʿUlaysh : mieux valait les supprimer.",
      "Pour l'animal tué dans le territoire sacré, al-Dardīr suit la règle du surcoût (fiche 11), et non celle de Sanad."
    ],
    exemple: "« Papa, ça sent bon ! » Aglaé, trois ans, a vidé le flacon de sa tante sur sa petite tenue blanche. Son père ferme les yeux une seconde. Il avait oublié de ranger ce sac. Il rince la fillette, note quelque chose sur son téléphone, puis sourit malgré lui. « C'est papa qui paiera. Toi, tu sens la rose. »",
    erreurs_frequentes: [
      "Prendre la compensation sur la tirelire de l'enfant.",
      "Jeûner à la place de l'enfant pour réparer."
    ],
    termes: [
      { ar: "جَزَاءُ الصَّيْدِ", translit: "jazâ'ou ṣ-ṣayd", def: "Compensation due pour un animal sauvage tué en état de pèlerinage, ou dans le territoire sacré." },
      { ar: "وَلِيّ", translit: "waliyy", def: "Tuteur : le père, ou celui qui a la charge de l'enfant ; c'est lui qui ordonne la prière." }
    ],
    quiz: [
      { q: "Ton enfant, en état de pèlerinage, s'est parfumé. Sur quel argent paies-tu la compensation ?", choix: ["Le tien", "Le sien", "Celui du groupe", "Moitié-moitié"], bonne: 0, explication: "« فَالْجَزَاءُ وَالْفِدْيَةُ عَلَى الْأَبِ وَإِنْ كَانَ لِلصَّبِيِّ مَالٌ » (la Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Peux-tu jeûner à sa place pour réparer ?", choix: ["Oui, un mois", "Oui, trois jours", "Non, tu nourris des pauvres ou tu sacrifies", "Oui, s'il est d'accord"], bonne: 2, explication: "« وَلَا يَصُومُ عَنْهُ وَالِدُهُ فِي الْجَزَاءِ وَالْفِدْيَةِ وَلَكِنْ يُطْعِمُ أَوْ يُهْدِي » (la Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Aymeric met une pommade parfumée à son fils malade, en état de pèlerinage. Qui doit la compensation ?", choix: ["Aymeric", "Le médecin", "Personne, c'était pour le soigner", "Son fils, quand il sera grand"], bonne: 0, explication: "« كَمَا إذَا اسْتَعْمَلَ الطِّيبَ بِقَصْدِ الْمُدَاوَاةِ » (al-Dasūqī) : là aussi, c'est au responsable." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "486–487" },
    alertes: [
      "Al-Dardīr écrit « كَجَزَاءٍ صَيْدٍ », et al-Kharashī « كَجَزَاءِ الصَّيْدِ » ; la fiche suit « كَجَزَاءِ صَيْدٍ » (n° 1966).",
      "Texte d'al-Dasūqī (21604/555) : « إدْخَالِهِ الشَّكَّ », « le faire entrer dans le doute » ; lire « النُّسُكَ », « dans l'acte du pèlerinage » (n° 2006).",
      "Texte de Mawāhib (569/1037), citant Sanad : « جَنَابَةٌ » (« une impureté ») ; lire « جِنَايَةٌ », « une faute », comme quelques lignes plus haut (n° 2007). Le sens change.",
      "Les interdits de l'état de pèlerinage et le détail des compensations viendront plus loin dans ce livre.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 4–5 (Shamela 21604, pages 554–555) ; témoins : al-Kharashī et al-ʿAdawī (91/637) ; al-Mawwāq (21611/1077–1078) ; ʿUlaysh (21614/712–713)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-01-13",
    kitab: "haj", bab: "01", fasl: "01", ordre: 13,
    titre: "Le pèlerinage devient obligatoire quand on est adulte et sain d'esprit ; avant, il ne remplace pas l'obligation",
    titre_ar: "وَشَرْطُ وُجُوبِهِ كَوُقُوعِهِ فَرْضًا حُرِّيَّةٌ وَتَكْلِيفٌ",
    objectif: "Savoir à partir de quand le pèlerinage est obligatoire.",
    matn: "وَشَرْطُ وُجُوبِهِ كَوُقُوعِهِ فَرْضًا حُرِّيَّةٌ وَتَكْلِيفٌ",
    regle_pratique: "Le pèlerinage devient obligatoire quand on est adulte et sain d'esprit, si l'on en est capable. Celui que l'on a fait enfant est valable, mais ne le remplace pas : il faudra le refaire.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sans ces conditions, le pèlerinage est valable en plus, et l'obligation reste à accomplir."
    },
    explication: "Ta fille a fait le pèlerinage à huit ans. Elle en est fière, et elle a raison : ses bonnes actions lui sont comptées. Mais à vingt ans, elle devra repartir. Un acte fait avant d'être responsable n'acquitte pas l'obligation d'un adulte, même si l'enfant en avait l'intention. Il en va de même pour celui qui avait perdu la raison et la retrouve. Khalīl ajoute une condition, être libre, qui relève du droit ancien. Et la capacité de partir ? Elle rend le pèlerinage obligatoire, mais rien de plus : celui qui n'en avait pas les moyens et part quand même, au prix de grands efforts, a accompli son obligation.",
    aqwal: [
      { auteur: "Ibn Shās (par al-Mawwāq)", avis: "Pour que le pèlerinage compte comme celui de l'islam, il faut être musulman, libre et responsable.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَلَا يَقَعُ مِنْهُمْ فَرْضًا وَلَوْ نَوَوْهُ », il ne compte pas comme obligatoire, même s'ils en avaient l'intention (al-Dardīr).",
    tarjih_hattab: "Celui dont l'esprit est seulement faible, sans avoir perdu la raison, doit le pèlerinage : « فَالظَّاهِرُ أَنَّ الْحَجَّ لَا يَسْقُطُ عَنْهُ ».",
    tanbihat: [
      "La capacité de partir n'est pas demandée pour que l'obligation soit accomplie : le pauvre arrivé là-bas par n'importe quel moyen fait un pèlerinage obligatoire (at-Tamhīd)."
    ],
    divergences: [
      "Sur la personne à l'esprit faible, al-Kharashī dit le contraire d'al-Ḥaṭṭāb : elle ne le doit pas."
    ],
    exemple: "Dans le vieil album, Honorine, sept ans, tient la main de son grand-père devant la Kaʿba. Elle a vingt-six ans aujourd'hui, et un premier salaire. « Tu l'as déjà fait, toi », dit son frère en tournant la page. « Celui-là, c'était un cadeau. » Elle referme l'album. « Le mien, je le prépare. »",
    erreurs_frequentes: [
      "Se croire quitte grâce à un pèlerinage fait dans l'enfance.",
      "Croire qu'un pèlerinage d'enfant n'a aucune valeur."
    ],
    termes: [
      { ar: "مُكَلَّف", translit: "moukallaf", def: "Personne responsable devant la Loi : pubère et saine d'esprit." },
      { ar: "بُلُوغ", translit: "bouloûgh", def: "Puberté : l'âge où l'on devient responsable des obligations." },
      { ar: "حَجَّةُ الْإِسْلَامِ", translit: "hajjatou l-islâm", def: "Le pèlerinage obligatoire, celui que l'on doit une fois dans sa vie." }
    ],
    quiz: [
      { q: "Tu as fait le pèlerinage à neuf ans. Es-tu quitte, une fois adulte ?", choix: ["Oui, si tu en avais l'intention", "Oui, si tes parents étaient avec toi", "Oui", "Non, il faut le refaire"], bonne: 3, explication: "« فَلَا يَجِبُ وَلَا يَقَعُ فَرْضًا مِنْ صَبِيٍّ » (ʿUlaysh)." },
      { q: "Un homme sans moyens part quand même, au prix de grands efforts. Que vaut son pèlerinage ?", choix: ["Il est à refaire quand il aura de l'argent", "Il compte comme son pèlerinage obligatoire", "Il ne vaut rien", "Il compte comme une ʿoumra"], bonne: 1, explication: "« لَوْ تَكَلَّفَهُ غَيْرُ الْمُسْتَطِيعِ وَقَعَ فَرْضًا » (al-Kharashī)." },
      { q: "Mise en situation : Lazare, dix-neuf ans, a fait le pèlerinage à six ans, sur les épaules de son père. Il a maintenant les moyens de partir. Que fait-il ?", choix: ["Il se contente d'une ʿoumra", "Rien, il est quitte", "Il paie un pauvre à la place", "Il part faire son pèlerinage obligatoire"], bonne: 3, explication: "« وَلَا يُجْزِئُ عَنْ الْفَرْضِ » (al-Ḥaṭṭāb) : le pèlerinage de l'enfant n'acquitte pas l'obligation." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "487" },
    alertes: [
      "Texte d'al-Dardīr (21604/555) : « وَهُوَ ضَرُورَةٌ فَرْضًا » ; lire « وَهُوَ صَرُورَةٌ وَقَعَ فَرْضًا », « s'il ne l'avait jamais fait, cela compte comme obligatoire » (ʿUlaysh, 21614/714) (n° 2008).",
      "La condition d'être libre relève du droit ancien.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 5 (Shamela 21604, page 555) ; témoins : al-Kharashī et al-ʿAdawī (91/638) ; al-Mawwāq (21611/1078) ; ʿUlaysh (21614/713–714)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-01-13b",
    kitab: "haj", bab: "01", fasl: "01", ordre: 13,
    titre: "Il faut l'être déjà au moment où l'on entre en état de pèlerinage, et ne pas avoir voulu un pèlerinage en plus",
    titre_ar: "وَقْتَ إحْرَامِهِ بِلَا نِيَّةِ نَفْلٍ",
    objectif: "Savoir à quel moment ces conditions comptent, et avec quelle intention.",
    matn: "وَقْتَ إحْرَامِهِ بِلَا نِيَّةِ نَفْلٍ",
    regle_pratique: "Pour que ton pèlerinage acquitte l'obligation, sois adulte et sain d'esprit dès l'entrée en état de pèlerinage. Et n'aie pas l'intention d'un pèlerinage « en plus » : fais d'abord l'obligatoire.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Le pèlerinage est valable en plus ; il reste à faire l'obligatoire, une autre année."
    },
    explication: "Tout se joue au départ. Un garçon entre en état de pèlerinage, et devient pubère trois jours plus tard, à la veille de ʿArafa. Peut-il recommencer aussitôt, pour que cela compte ? Non. Il continue ce qu'il a commencé, et refera son pèlerinage plus tard. Un acte commencé « en plus » ne devient pas obligatoire en chemin. Deuxième point, ton intention. Tu dis simplement : « Je fais le pèlerinage » ? Alors c'est ton obligatoire qui compte. Tu décides, au contraire, d'en faire un en plus, avant l'obligatoire ? Il sera en plus, et ton obligation t'attendra encore.",
    aqwal: [
      { auteur: "Mālik (la Mudawwana, par al-Ḥaṭṭāb)", avis: "L'enfant qui devient adulte en route continue son pèlerinage ; il ne peut pas recommencer, et il devra faire celui de l'islam.", statut: "non_precise" },
      { auteur: "ʿIyāḍ (par al-Ḥaṭṭāb)", avis: "Il rapporte de Mālik que recommencer avant ʿArafa suffirait. Al-Ḥaṭṭāb répond que c'est contraire à la Mudawwana.", statut: "qawl" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Celui qui a l'intention du pèlerinage sans préciser accomplit son pèlerinage obligatoire.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنْ نَوَى وَقْتَ إحْرَامِهِ النَّفَلَ وَقَعَ نَفْلًا وَالْفَرْضُ بَاقٍ عَلَيْهِ », avec l'intention d'un pèlerinage en plus, il est en plus, et l'obligation reste (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui avait perdu la raison et la retrouve après que son responsable l'a fait entrer en état de pèlerinage : il continue, semble-t-il à al-Ḥaṭṭāb, sans pouvoir recommencer pour son obligation."
    ],
    divergences: [
      "Faire un pèlerinage en plus avant l'obligatoire : c'est déconseillé, disent al-Ḥaṭṭāb et al-Kharashī. Al-Dasūqī va plus loin : si l'on doit partir dès que l'on peut, c'est interdit."
    ],
    exemple: "Dans la file des bagages, Barnabé discute avec son voisin. « C'est mon premier. Je me suis dit : un en plus, pour m'entraîner, et le vrai dans dix ans. » L'homme pose sa valise. « Tu es là, tu es adulte, tu ne l'as jamais fait. Pourquoi t'entraîner ? » Barnabé rougit. « Je peux encore changer d'intention, on n'est pas arrivés ? » « Oui. Avant d'entrer, oui. »",
    erreurs_frequentes: [
      "Faire un pèlerinage « d'entraînement » avant l'obligatoire.",
      "Recommencer son entrée en état de pèlerinage au milieu, pour le transformer en obligatoire."
    ],
    termes: [
      { ar: "الْإِحْرَامُ بِالْحَجِّ", translit: "al-ihrâmou bi l-hajj", def: "État de pèlerinage : on y entre par l'intention ; certaines choses sont alors interdites, comme le parfum." },
      { ar: "نَفْل", translit: "nafl", def: "Prière ou œuvre surérogatoire (pluriel نَوَافِل) ; chez al-Dardīr, ici, tout ce qui n'est pas obligatoire." },
      { ar: "حَجَّةُ الْإِسْلَامِ", translit: "hajjatou l-islâm", def: "Le pèlerinage obligatoire, celui que l'on doit une fois dans sa vie." }
    ],
    quiz: [
      { q: "Tu fais ton premier pèlerinage, adulte, en te disant seulement : « Je fais le pèlerinage. » Que vaut-il ?", choix: ["C'est ton pèlerinage obligatoire", "C'est un pèlerinage en plus", "C'est une ʿoumra", "Il ne vaut rien sans précision"], bonne: 0, explication: "« فَإِنَّهُ يَنْصَرِفُ إلَى حَجَّةِ الْإِسْلَامِ » (al-Ḥaṭṭāb)." },
      { q: "Un garçon devient pubère après être entré en état de pèlerinage. Que fait-il ?", choix: ["Il continue, et il est quitte", "Il recommence tout de suite", "Il continue, et refera son pèlerinage plus tard", "Il s'arrête et rentre"], bonne: 2, explication: "« فَيُتِمُّهُ نَفْلًا وُجُوبًا وَيَحُجُّ حَجَّةَ الْإِسْلَامِ فِي الْعَامِ الْقَابِلِ » (ʿUlaysh)." },
      { q: "Mise en situation : Hortense, adulte, n'a jamais fait le pèlerinage. Elle est entrée en état de pèlerinage en voulant « un pèlerinage en plus ». Est-elle quitte ?", choix: ["Oui, si elle ajoute une ʿoumra", "Non, l'obligation reste à faire", "Oui, si elle le regrette après", "Oui, tout premier pèlerinage suffit"], bonne: 1, explication: "« مَنْ نَوَى النَّفَلَ لَمْ يُجْزِهِ عَنْ الْفَرْضِ » (Ibn al-Ḥājib, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "487–491" },
    alertes: [
      "« ص » de Mawāhib : « وَقْتُ » ; la fiche suit « وَقْتَ », « au moment où » (n° 1967).",
      "Texte d'al-Kharashī (91/638) : « لِمَا بَعْدَ الْكَافِرِ », « à ce qui suit le non-croyant » ; lire « الْكَافِ », la lettre « k » du mot de Khalīl « كَوُقُوعِهِ », comme chez al-Dasūqī (n° 2009).",
      "Texte de Mawāhib (569/1040) : « بِلَا نِيَّةٍ وَنَفْلٍ », « sans intention et en plus » ; lire « بِلَا نِيَّةِ نَفْلٍ », « sans l'intention d'un pèlerinage en plus » (n° 2010).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 5 (Shamela 21604, page 555) ; témoins : al-Kharashī et al-ʿAdawī (91/638) ; al-Mawwāq (21611/1078–1079) ; ʿUlaysh (21614/713–714)."
    ],
    verification: "verifie"
  },
  {
    id: "haj-01-01-syn",
    type: "synthese",
    kitab: "haj", bab: "01", fasl: "01",
    titre: "À qui le pèlerinage est demandé, et le pèlerinage des enfants",
    quiz: [
      { q: "Combien de fois le pèlerinage est-il obligatoire ?", choix: ["Une fois dans la vie", "Une fois par an", "Autant de fois que l'on peut", "Deux fois"], bonne: 0, explication: "Voir la fiche 01." },
      { q: "Tu es capable de partir dès cette année. Que dit l'avis retenu ?", choix: ["Attends d'avoir des petits-enfants", "Pars à la première occasion", "Attends la retraite", "Pars quand tu veux, sans limite"], bonne: 1, explication: "Voir la fiche 02." },
      { q: "Mise en situation : Cassandre est musulmane depuis deux mois. Sa ʿoumra serait-elle valable ?", choix: ["Non, il faut parler arabe", "Non, il faut d'abord un pèlerinage", "Oui", "Non, il faut un an"], bonne: 2, explication: "Voir la fiche 03." },
      { q: "Où fait-on entrer un bébé en état de pèlerinage ?", choix: ["Près de La Mecque", "À la maison", "Dans l'avion", "À ʿArafa"], bonne: 0, explication: "Voir la fiche 04." },
      { q: "Un compagnon est évanoui avant l'entrée en état de pèlerinage. Que fais-tu ?", choix: ["Tu lui fais dire l'intention à l'oreille", "Tu attends son réveil", "Tu paies une bête pour lui", "Tu y entres à sa place"], bonne: 1, explication: "Voir la fiche 06." },
      { q: "Un enfant de dix ans comprend tout ce qu'on lui dit. Qui a l'intention de son pèlerinage ?", choix: ["Son père, toujours", "Le guide", "Lui, avec l'accord de son responsable", "Personne"], bonne: 2, explication: "Voir la fiche 07." },
      { q: "Quel acte ne fait-on jamais à la place d'un tout-petit ?", choix: ["Avoir l'intention", "Lancer les cailloux", "Sacrifier une bête", "La prière"], bonne: 3, explication: "Voir la fiche 09." },
      { q: "À quel endroit la présence de l'enfant est-elle obligatoire ?", choix: ["À l'hôtel", "À ʿArafa", "Au marché de La Mecque", "À Médine"], bonne: 1, explication: "Voir la fiche 10." },
      { q: "Mise en situation : le petit Marius, en état de pèlerinage, s'est aspergé de parfum. Il a une épargne. Qui paie la compensation ?", choix: ["Personne, il est trop petit", "Marius, sur son épargne", "Le vendeur de parfum", "Son responsable"], bonne: 3, explication: "Voir la fiche 12." },
      { q: "Tu as fait le pèlerinage à sept ans. Que fais-tu, une fois adulte et capable ?", choix: ["Tu fais ton pèlerinage obligatoire", "Tu jeûnes un mois", "Tu donnes le prix du voyage", "Rien, tu es quitte"], bonne: 0, explication: "Voir la fiche 13." }
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-351 */
]);
