/* Données — Kitāb al-Ṣiyām, bāb 01 (saw-01) : « بَابٌ يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ » — partie 7 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : saw-01-07 (le jeûne que l'on a promis par un vœu). Dernière partie du bāb.
   v1.0 : unité 338 — saw-01-07-01 à -05b, tenir son vœu ; « un mois », « une année » (Mawāhib, t. 2, p. 451–452 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 538–539) (2026-12-27) ; n° 1903 à 1905 ; témoins : al-Kharashī et al-ʿAdawī
          (91/617–618), al-Mawwāq (21611/1045–1048), ʿUlaysh (21614/678–680).
   v1.1 : unité 339 — saw-01-07-06 à -09, et la synthèse saw-01-07-syn (Mawāhib, t. 2, p. 452–454 ; al-Dardīr /
          al-Dasūqī, t. 1, p. 539–541) (2026-12-27) ; n° 1906 à 1908. Fin de la partie saw-01-07 et du bāb saw-01. */
App.data.ajouterFiches([
  /* Unité 338 — saw-01-07-01 à -05b : tenir son vœu ; « un mois », « une année » */
  {
    id: "saw-01-07-01",
    kitab: "saw", bab: "01", fasl: "07", ordre: 1,
    titre: "On doit tenir sa promesse",
    titre_ar: "وَمَنْذُورُهُ",
    objectif: "Savoir à quoi engage la promesse de jeûner pour Dieu.",
    matn: "وَمَنْذُورُهُ",
    regle_pratique: "Si tu promets à Dieu de jeûner, tu dois le faire. Tu as dit « je dois un jeûne à Dieu », sans rien préciser ? Un jour suffit ; trois, c'est mieux.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "La promesse reste due tant qu'on ne l'a pas tenue."
    },
    explication: "Rien n'obligeait à jeûner ce jour-là. Puis tu as dit : « Pour Dieu, je jeûnerai. » Ces quelques mots changent tout. C'est un نَذْر (nadhr), un vœu, et ce qui était un choix devient un devoir. La règle vaut pour le jeûne, mais aussi pour une aumône, un pèlerinage ou toute autre bonne action. Al-Ḥaṭṭāb s'arrête sur une question très concrète : que doit-on quand la phrase est vague ? Pour « je dois un jeûne à Dieu », c'est un jour. Une autre tournure, « le jeûne s'impose à moi », divise les savants : trois jours pour l'un, un seul pour l'autre. La leçon est simple : avant de promettre, réfléchis, et sois précis.",
    aqwal: [
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "Un vœu qui porte sur une chose permise doit être tenu.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Mashaddālī)", avis: "« Je dois un jeûne à Dieu » : un jour, et il est recommandé d'en faire trois. « Le jeûne s'impose à moi » : trois jours.", statut: "non_precise" },
      { auteur: "Al-Mashaddālī (par al-Ḥaṭṭāb)", avis: "Pour la seconde phrase aussi, un seul jour.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « وَوَجَبَ مَنْذُورُهُ », tenir son vœu est obligatoire, qu'il s'agisse d'un jeûne ou d'autre chose (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Celui qui avait promis de jeûner toute sa vie, et mange par oubli ou avec une bonne excuse, ne doit rien (Ibn ʿArafa). S'il le fait exprès, les savants divergent."
    ],
    divergences: [],
    exemple: "Romain passe un concours. « Si je suis reçu, je jeûnerai pour Dieu ! » Il est reçu, fait la fête, et oublie. Deux mois plus tard, sa sœur lui demande : « Et ta promesse ? » Il ouvre son agenda, rougit un peu, et choisit jeudi.",
    erreurs_frequentes: [
      "Promettre à la légère, sous le coup de l'émotion.",
      "Croire qu'un vœu s'efface avec le temps."
    ],
    termes: [
      { ar: "نَذْر", translit: "nadhr", def: "Vœu par lequel on s'oblige à une œuvre." },
      { ar: "نَاذِر", translit: "nâdhir", def: "Celui qui a fait un vœu." }
    ],
    quiz: [
      { q: "Tu as promis à Dieu un jour de jeûne. Es-tu obligé de le faire ?", choix: ["Oui", "Non, c'est un simple souhait", "Seulement pendant le ramadan", "Seulement si d'autres l'ont entendu"], bonne: 0, explication: "« يَجِبُ الْوَفَاءُ بِنَذْرٍ جَائِزٍ » (Ibn ʿArafa, par al-Mawwāq)." },
      { q: "Tu as dit « je dois un jeûne à Dieu », sans penser à un nombre. Combien de jours dois-tu ?", choix: ["Trois, obligatoirement", "Un, et trois c'est mieux", "Trente", "Aucun"], bonne: 1, explication: "« يَلْزَمُهُ يَوْمٌ وَيُسْتَحَبُّ ثَلَاثَةُ أَيَّامٍ » (Ibn ʿArafa, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Lucille a promis un jour de jeûne si son chat guérissait. Il va mieux. Elle se dit que personne ne le saura. Que lui réponds-tu ?", choix: ["Elle peut l'oublier", "Elle doit jeûner un mois", "Elle peut offrir des croquettes à la place", "Elle doit tenir sa promesse"], bonne: 3, explication: "« وَمَنْذُورُهُ » (Khalīl) : ce que l'on a promis à Dieu est obligatoire." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "451" },
    alertes: [
      "Les vœux ont leur propre chapitre, plus loin dans l'ouvrage. Ici, on ne voit que ce qui touche au jeûne.",
      "Promettre un jeûne qui revient sans cesse est déconseillé : voir saw-01-02-15b.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 538 (Shamela 21604, page 537) ; témoins : al-Kharashī et al-ʿAdawī (91/617) ; al-Mawwāq (21611/1045–1046) ; ʿUlaysh (21614/678)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-07-01b",
    kitab: "saw", bab: "01", fasl: "07", ordre: 1,
    titre: "Et prendre le plus long, si les mots ont deux sens et que l'on n'avait rien précisé",
    titre_ar: "وَالْأَكْثَرُ إنْ احْتَمَلَهُ بِلَفْظِهِ بِلَا نِيَّةٍ",
    objectif: "Savoir quoi faire quand les mots d'un vœu ont deux sens.",
    matn: "وَالْأَكْثَرُ إنْ احْتَمَلَهُ بِلَفْظِهِ بِلَا نِيَّةٍ",
    regle_pratique: "Pense d'abord à ce que tu voulais dire : c'est ton intention qui compte. Si tu n'avais rien de précis en tête, et que tes mots peuvent désigner peu ou beaucoup de jours, prends le plus grand nombre.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Avec le petit nombre, on n'est pas sûr d'être quitte."
    },
    explication: "« Un mois », est-ce vingt-neuf jours ou trente ? Les deux se disent. Alors, comment être certain d'avoir tenu parole ? Première question : à quoi pensais-tu ? Si tu avais une idée claire, la نِيَّة (niyya), l'intention, tranche. Sinon, choisis le plus grand nombre. Ce n'est pas une punition, c'est de l'اِحْتِيَاط (ihtiyât), de la précaution : en jeûnant trente jours, tu es quitte dans tous les cas. En jeûnant vingt-neuf, tu gardes un doute.",
    aqwal: [
      { auteur: "Un premier avis (Ibn Bashīr, par al-Mawwāq)", avis: "On doit le plus grand nombre : c'est le seul moyen d'être sûrement quitte.", statut: "non_precise" },
      { auteur: "Un autre avis (Ibn Bashīr, par al-Mawwāq)", avis: "Le plus petit nombre suffit, tant que l'on n'a pas dit clairement le plus grand.", statut: "qawl" }
    ],
    muatamad: "Confirmé : le plus grand nombre, « احْتِيَاطًا », par précaution ; mais si l'on avait une intention, on suit cette intention (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Bérengère a promis « quelques jours de jeûne ». Combien ? Elle réfléchit : ce soir-là, elle pensait à trois jours, elle s'en souvient très bien. Pas besoin d'aller plus loin : elle doit trois jours. Son intention était claire, elle suffit.",
    erreurs_frequentes: [
      "Chercher le sens le plus commode, une fois la promesse faite.",
      "Oublier de se demander ce que l'on voulait dire au départ."
    ],
    termes: [
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." },
      { ar: "اِحْتِيَاط", translit: "ihtiyât", def: "Précaution : agir de façon à être quitte quelle que soit la réalité." }
    ],
    quiz: [
      { q: "Les mots de ton vœu sont flous. Que regardes-tu en premier ?", choix: ["Le dictionnaire", "Ce que tu voulais dire", "La saison", "L'avis de tes amis"], bonne: 1, explication: "« وَإِلَّا عَمِلَ عَلَى مَا نَوَى » (al-Dardīr) : celui qui avait une intention la suit." },
      { q: "Tu n'avais rien de précis en tête. Quel nombre prends-tu ?", choix: ["La moyenne", "Le plus petit", "Le plus grand", "Celui que tu préfères"], bonne: 2, explication: "« وَالْأَكْثَرُ إنْ احْتَمَلَهُ بِلَفْظِهِ بِلَا نِيَّةٍ » (Khalīl)." },
      { q: "Mise en situation : Gustave a promis de jeûner « un mois ». Il est certain qu'il pensait à vingt-neuf jours. Combien en doit-il ?", choix: ["Trente", "Vingt-neuf", "Un seul", "Soixante"], bonne: 1, explication: "« مُتَعَلِّقَةٍ بِوَاحِدٍ مِنْهُمَا » (al-Dardīr) : quand l'intention vise l'un des deux nombres, c'est lui qui compte." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "451" },
    alertes: [
      "Ce segment n'a pas de paragraphe à lui dans Mawāhib : la page donnée est celle des segments voisins. L'explication suit al-Dardīr et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 538 (Shamela 21604, page 537) ; témoins : al-Kharashī (91/617) ; al-Mawwāq (21611/1046) ; ʿUlaysh (21614/678)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-07-02",
    kitab: "saw", bab: "01", fasl: "07", ordre: 2,
    titre: "« Un mois », c'est trente jours, si l'on ne commence pas avec la nouvelle lune",
    titre_ar: "كَشَهْرٍ فَثَلَاثِينَ إنْ لَمْ يَبْدَأْ بِالْهِلَالِ",
    objectif: "Savoir combien de jours compte « un mois » promis à Dieu.",
    matn: "كَشَهْرٍ فَثَلَاثِينَ إنْ لَمْ يَبْدَأْ بِالْهِلَالِ",
    regle_pratique: "Tu as promis un mois de jeûne ? Compte trente jours. Mais si tu commences le premier jour d'un mois lunaire, jeûne jusqu'à la fin de ce mois : c'est bon, même s'il n'a que vingt-neuf jours.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "S'il manque un jour, la promesse n'est pas tenue."
    },
    explication: "Deux façons de faire, à toi de choisir. La première : tu commences avec le هِلَال (hilâl), la nouvelle lune, et tu t'arrêtes à la suivante. Tu as jeûné un vrai mois, court ou long. La seconde : tu commences n'importe quand. Là, il n'y a plus de lune pour te guider, et tu vas jusqu'à trente. Et pour un demi-mois ? Quinze jours. Même si le mois en compte vingt-neuf, car sa moitié ferait quatorze jours et demi, et un jour commencé se termine. Pour un tiers de mois : dix jours.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "Un mois jeûné d'une lune à l'autre suffit, même de vingt-neuf jours. Sinon, on complète trente jours.", statut: "non_precise" },
      { auteur: "Avis répandu sur le demi-mois (par al-Ḥaṭṭāb)", avis: "On va jusqu'à quinze jours, même si l'on a commencé au milieu d'un mois court.", statut: "mashhur" },
      { auteur: "Ibn al-Mājishūn (par al-Ḥaṭṭāb)", avis: "Quatorze jours suffisent dans ce cas, car promettre un demi-jour n'engage pas.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنْ بَدَأَ بِهِ لَزِمَهُ إتْمَامُهُ كَامِلًا أَوْ نَاقِصًا », celui qui commence avec la lune termine le mois, long ou court ; sinon, trente jours (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Et si l'on a promis « un demi-jour » de jeûne ? Al-Dardīr demande un jour entier. D'autres disent que l'on ne doit rien, car un demi-jour n'est pas un jeûne."
    ],
    divergences: [],
    exemple: "Fleur a promis un mois. Elle hésite entre deux dates. « Si je commence avec la nouvelle lune, mardi, je m'arrête à la suivante. Si je commence samedi, je compte jusqu'à trente. » Elle choisit mardi, et dessine la lune sur son calendrier.",
    erreurs_frequentes: [
      "Commencer au milieu du mois et s'arrêter à vingt-neuf jours.",
      "Suivre les mois du calendrier de la cuisine : on parle ici des mois lunaires."
    ],
    termes: [
      { ar: "هِلَال", translit: "hilâl", def: "La nouvelle lune : le fin croissant qui annonce le début d'un mois." }
    ],
    quiz: [
      { q: "Tu as promis un mois, et tu commences le dixième jour d'un mois lunaire. Combien de jours jeûnes-tu ?", choix: ["Vingt-neuf", "Vingt", "Quinze", "Trente"], bonne: 3, explication: "« كَشَهْرٍ فَثَلَاثِينَ إنْ لَمْ يَبْدَأْ بِالْهِلَالِ » (Khalīl)." },
      { q: "Tu commences avec la nouvelle lune, et le mois n'a que vingt-neuf jours. As-tu tenu ta promesse ?", choix: ["Oui", "Oui, mais il faut expier", "Non, il manque un jour", "Non, il manque un mois"], bonne: 0, explication: "« فَكَانَ الشَّهْرُ تِسْعَةً وَعِشْرِينَ يَوْمًا أَجْزَأَهُ » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : Anselme a promis « un demi-mois ». Combien de jours jeûne-t-il ?", choix: ["Trente", "Quinze", "Quatorze et demi", "Dix"], bonne: 1, explication: "« فَيَلْزَمُهُ فِي النِّصْفِ خَمْسَةَ عَشَرَ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "451-452" },
    alertes: [
      "Ces jours peuvent être espacés : voir saw-01-07-08b.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 538–539 (Shamela 21604, pages 537–538) ; témoins : al-Kharashī et al-ʿAdawī (91/617) ; al-Mawwāq (21611/1046) ; ʿUlaysh (21614/678–679)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-07-03",
    kitab: "saw", bab: "01", fasl: "07", ordre: 3,
    titre: "« Une année », ce sont douze mois entiers",
    titre_ar: "وَابْتِدَاءُ سَنَةٍ",
    objectif: "Savoir ce que doit celui qui a promis de jeûner une année.",
    matn: "وَابْتِدَاءُ سَنَةٍ",
    regle_pratique: "Tu as promis à Dieu de jeûner « une année » ? Tu dois douze mois de jeûne. Tu n'es pas obligé de commencer tout de suite, ni de les faire à la suite.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Les mois promis restent dus."
    },
    explication: "Une année, ce sont douze mois. Celui qui fait ce vœu en juin ne peut pas dire : « Il reste six mois, j'en jeûne six. » Il doit une année complète. En revanche, il prend son temps : la phrase de Khalīl semble dire qu'il faut commencer aussitôt, mais al-Ḥaṭṭāb et al-Dardīr corrigent cette lecture. Un mois jeûné d'une lune à l'autre compte pour un mois, même court. Un mois où l'on a mangé certains jours se complète jusqu'à trente. Tu trouves cela énorme ? Ça l'est. Al-Mawwāq remarque lui-même que bien peu de gens tiennent une telle parole. Autant ne jamais la donner à la légère.",
    aqwal: [
      { auteur: "Avis répandu (par al-Dasūqī)", avis: "Douze mois, pour celui qui a promis une année comme pour celui qui l'avait juré.", statut: "mashhur" },
      { auteur: "Ibn Wahb et Ibn al-Qāsim (par al-Dasūqī)", avis: "Pour celui qui avait juré : trois jours suffisent.", statut: "qawl" },
      { auteur: "D'autres avis, sans nom (par al-Dasūqī)", avis: "Six jours de chawwâl suffisent ; ou bien trois jours par mois.", statut: "qawl" },
      { auteur: "Al-Mawwāq", avis: "À celui qui avait juré, il conseillait de jeûner trois jours par mois, les six jours de chawwâl, et de nourrir dix pauvres. Il s'appuyait sur plusieurs savants, tout en disant que ce n'était pas le choix le plus prudent.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَيَلْزَمُهُ اثْنَا عَشَرَ شَهْرًا وَلَا يَلْزَمُهُ تَتَابُعُهَا », il doit douze mois, sans avoir à les enchaîner (al-Dardīr) ; ni à commencer aussitôt (ʿUlaysh).",
    tarjih_hattab: null,
    tanbihat: [
      "« Commencer une année » ne veut pas dire « commencer aujourd'hui ». Cela veut dire : jeûner une année entière, et non la fin de celle qui est en cours."
    ],
    divergences: [
      "Al-Dardīr trouve le mot « commencer » trompeur, et aurait préféré que Khalīl l'enlève."
    ],
    exemple: "À vingt ans, dans un moment difficile, Hector a promis à Dieu une année de jeûne. Il en a quarante, et cela lui pèse. Il va voir une personne instruite. « Tu dois douze mois, étalés comme tu peux. Mais ne reste pas seul avec ça : ta santé compte, et des savants ont donné des avis plus légers. On va regarder ton cas de près. »",
    erreurs_frequentes: [
      "Promettre une année sur un coup de tête.",
      "Croire que l'on doit commencer le lendemain."
    ],
    termes: [
      { ar: "نَذْر", translit: "nadhr", def: "Vœu par lequel on s'oblige à une œuvre." }
    ],
    quiz: [
      { q: "Tu as promis « une année » de jeûne. Que dois-tu ?", choix: ["Trente jours", "Un jour par an", "Douze mois", "La fin de l'année en cours"], bonne: 2, explication: "« أَنْ يَبْتَدِئَ صَوْمَ سَنَةٍ كَامِلَةٍ » (al-Ḥaṭṭāb)." },
      { q: "Dois-tu commencer le jour même ?", choix: ["Non", "Oui, tout de suite", "Oui, avant la nuit", "Oui, sinon c'est perdu"], bonne: 0, explication: "« لَا يَلْزَمُهُ الشُّرُوعُ فِيهَا مِنْ حِينِ نَذْرِهِ » (ʿUlaysh)." },
      { q: "Mise en situation : Irma a promis « une année » en octobre. Elle pense s'arrêter fin décembre. A-t-elle raison ?", choix: ["Oui, si elle a jeûné tous les jours", "Non, elle doit douze mois", "Oui, l'année est finie", "Non, elle doit deux années"], bonne: 1, explication: "« وَلَا يَجْتَزِئُ بِبَاقِي سَنَةٍ » (al-Dasūqī) : la fin de l'année en cours ne suffit pas." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "452" },
    alertes: [
      "« ص » de Mawāhib : « وَابْتَدَأَ سَنَةً », « et il commence une année » ; al-Dardīr : « وَابْتِدَاءُ سَنَةٍ », « et commencer une année ». Même sens (n° 1846).",
      "Un vœu aussi lourd demande un conseil personnel. La fiche expose les avis, elle ne tranche pas un cas réel. Si le jeûne met la santé en danger, voir saw-01-06-08 et -08b.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 539 (Shamela 21604, page 538) ; témoins : al-Kharashī et al-ʿAdawī (91/618) ; al-Mawwāq (21611/1046–1047) ; ʿUlaysh (21614/679)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-07-04",
    kitab: "saw", bab: "01", fasl: "07", ordre: 4,
    titre: "On remplace les jours où l'on ne peut pas jeûner",
    titre_ar: "وَقَضَى مَا لَا يَصِحُّ صَوْمُهُ فِي سَنَةٍ",
    objectif: "Savoir quels jours ne comptent pas dans une année promise.",
    matn: "وَقَضَى مَا لَا يَصِحُّ صَوْمُهُ فِي سَنَةٍ",
    regle_pratique: "Tu as promis « une année », sans dire laquelle : certains jours ne comptent pas, et tu les remplaces. Ce sont le mois de ramadan, les deux fêtes, les deux jours qui suivent la grande fête, et les jours où tu ne peux pas jeûner, comme ceux des règles.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Sans ces jours de remplacement, l'année n'est pas complète."
    },
    explication: "Tu dois douze mois à Dieu, en plus de ce que tu lui devais déjà. Le ramadan, tu le devais : il ne peut pas servir deux fois. Les jours de fête, on n'a pas le droit de jeûner. Il y a donc des trous dans ton année, et il faut les combler avec d'autres jours. Khalīl dit « rattraper ». Al-Dasūqī trouve le mot un peu inexact : rattraper, c'est refaire un jour précis que l'on a manqué. Or ici, aucun jour n'était fixé. On doit un nombre de jours, voilà tout. Et le quatrième jour de la grande fête ? Les savants en discutent : voir plus bas.",
    aqwal: [
      { auteur: "Mālik (Mudawwana, par al-Mawwāq)", avis: "Douze mois, sans compter le ramadan, ni le jour de la petite fête, ni les jours du sacrifice.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "On complète à trente jours le mois où l'on a dû manger.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : on remplace « كَالْعِيدَيْنِ وَثَانِي النَّحْرِ وَثَالِثِهِ وَرَمَضَانَ », les deux fêtes, les deux jours après la grande fête, et le ramadan (al-Dardīr).",
    tarjih_hattab: "Le quatrième jour de la grande fête : on ne le jeûne pas, et on le remplace, car il est déconseillé d'y jeûner.",
    tanbihat: [],
    divergences: [
      "Le quatrième jour de la grande fête : al-Dardīr ne le compte pas parmi les jours à remplacer. Pour Ibn ʿArafa, on le jeûne, tout simplement. Al-Mawwāq trouve plus clair l'avis que suit aussi al-Ḥaṭṭāb. Chaque avis a ses partisans (al-Dasūqī)."
    ],
    exemple: "Eugénie a fait ses comptes. « Douze mois. Le ramadan tombe dedans ? Il ne compte pas, j'ajoute un mois. La petite fête : un jour. La grande fête et les deux jours d'après : trois jours. Mes règles : je les note au fur et à mesure. » Son cahier ressemble à un carnet de comptable, mais elle sait où elle en est.",
    erreurs_frequentes: [
      "Compter le ramadan dans l'année promise.",
      "Jeûner un jour de fête pour « ne pas perdre de temps »."
    ],
    termes: [
      { ar: "نَذْر", translit: "nadhr", def: "Vœu par lequel on s'oblige à une œuvre." }
    ],
    quiz: [
      { q: "Tu as promis une année, sans dire laquelle. Le ramadan compte-t-il dans tes douze mois ?", choix: ["Oui, il compte double", "Oui, bien sûr", "Oui, s'il a trente jours", "Non, tu ajoutes un mois"], bonne: 3, explication: "« لَيْسَ فِيهَا رَمَضَانُ » (Mālik, par al-Mawwāq)." },
      { q: "Pourquoi dois-tu remplacer les jours de fête ?", choix: ["On n'a pas le droit d'y jeûner", "Ils sont trop courts", "On y mange trop", "Ils portent malheur"], bonne: 0, explication: "« إمَّا لِكَوْنِهِ يَجِبُ فِيهِ الْفِطْرُ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Ferdinand jeûne l'année qu'il a promise. Le jour de la grande fête arrive. Que fait-il ?", choix: ["Il jeûne, une promesse est une promesse", "Il jeûne jusqu'à midi", "Il mange, et ajoute un jour plus tard", "Il mange, et ne remplace rien"], bonne: 2, explication: "« وَقَضَى مَا لَا يَصِحُّ صَوْمُهُ فِي سَنَةٍ » (Khalīl)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "452" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 539 (Shamela 21604, page 538) ; témoins : al-Kharashī et al-ʿAdawī (91/618) ; al-Mawwāq (21611/1047) ; ʿUlaysh (21614/679)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-07-04b",
    kitab: "saw", bab: "01", fasl: "07", ordre: 4,
    titre: "Sauf si l'on a promis une année précise, ou « cette année »",
    titre_ar: "إلَّا أَنْ يُسَمِّيَهَا أَوْ يَقُولَ هَذِهِ وَيَنْوِيَ بَاقِيهَا فَهُوَ",
    objectif: "Savoir ce que change le fait de promettre une année précise.",
    matn: "إلَّا أَنْ يُسَمِّيَهَا أَوْ يَقُولَ هَذِهِ وَيَنْوِيَ بَاقِيهَا فَهُوَ",
    regle_pratique: "Tu as promis une année précise, déjà commencée, ou « cette année » en pensant à ce qu'il en reste ? Tu jeûnes seulement la fin de cette année. Tu commences aussitôt, et tu continues sans interrompre.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Ce qui reste de l'année est dû dès le jour de la promesse."
    },
    explication: "Un seul mot change le calcul. « Une année » : douze mois, quand tu veux. « Cette année » : le temps est fixé, et il a déjà commencé à couler. Khalīl distingue deux cas. Tu as nommé l'année, par exemple « l'an 1450 » : la fin de cette année suffit, sans autre question. Tu as dit « cette année » : c'est plus flou. Pensais-tu à ce qu'il en reste ? Alors tu dois ce reste. Ne pensais-tu à rien de précis ? On revient à la règle générale, et tu dois douze mois. Une année nommée ou désignée s'appelle سَنَةٌ مُعَيَّنَة (sana mouʿayyana), une année précise.",
    aqwal: [
      { auteur: "Mālik (par al-Mawwāq et ʿUlaysh)", avis: "« Cette année » : s'il pensait à ce qu'il en reste, on suit son intention. S'il ne pensait à rien, il doit douze mois.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Une demi-année est passée : il doit douze mois.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Il ne devrait que le reste. Celui qui dit à midi « je prierai aujourd'hui » ne doit que la fin de la journée.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « يَبْتَدِئُهُ مِنْ حِينِ النَّذْرِ وَيُتَابِعُهُ », il commence dès le vœu, et enchaîne les jours (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Dasūqī résume les différences avec une année non précisée : il faut commencer tout de suite, ne pas interrompre, et jeûner aussi le quatrième jour de la grande fête."
    ],
    exemple: "Il reste deux mois avant la nouvelle année lunaire. Placide promet : « Je jeûnerai la fin de cette année. » Le lendemain, il commence. Son ami Régis avait dit : « Je jeûnerai une année », et prend son temps. Même élan, deux promesses différentes : deux mois tout de suite pour l'un, douze mois quand il pourra pour l'autre.",
    erreurs_frequentes: [
      "Dire « cette année » sans savoir ce que l'on veut dire.",
      "Remettre à plus tard un jeûne promis pour une date précise."
    ],
    termes: [
      { ar: "سَنَةٌ مُعَيَّنَة", translit: "sana mouʿayyana", def: "Une année précise, que l'on a nommée ou désignée dans son vœu." },
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." }
    ],
    quiz: [
      { q: "Au milieu de l'année, tu promets de jeûner « cette année », en pensant à ce qu'il en reste. Que dois-tu ?", choix: ["Rien, elle a déjà commencé", "L'année prochaine", "Douze mois", "La fin de cette année"], bonne: 3, explication: "« فَتَكُونُ لَهُ نِيَّتُهُ » (Mālik, par al-Mawwāq)." },
      { q: "Tu as dit « cette année », sans penser à rien de précis. Que dois-tu, selon Mālik ?", choix: ["Un seul jour", "La fin de l'année", "Douze mois", "Trois jours"], bonne: 2, explication: "« عَلَيْهِ صِيَامُ اثْنَيْ عَشَرَ شَهْرًا » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Mise en situation : Solène a promis de jeûner la fin de cette année. Elle préfère attendre le printemps. Peut-elle ?", choix: ["Oui, si elle double les jours", "Oui, elle choisit", "Oui, avec l'accord d'un ami", "Non, elle commence tout de suite"], bonne: 3, explication: "« يَبْتَدِئُهُ مِنْ حِينِ النَّذْرِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "452" },
    alertes: [
      "Ce segment n'a pas de paragraphe à lui dans Mawāhib : la page donnée est celle des segments voisins. L'explication suit al-Dardīr et les témoins.",
      "Selon les manuscrits de Khalīl : « وَيَنْوِيَ », « en pensant à ce qui reste », ou « أَوْ يَنْوِيَ », « ou bien en pensant ». Al-Dardīr, al-Mawwāq et ʿUlaysh retiennent le premier sens (n° 1903).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 539 (Shamela 21604, page 538) ; témoins : al-Kharashī et al-ʿAdawī (91/618) ; al-Mawwāq (21611/1047–1048) ; ʿUlaysh (21614/679–680)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-07-05",
    kitab: "saw", bab: "01", fasl: "07", ordre: 5,
    titre: "Alors on ne remplace pas ces jours",
    titre_ar: "وَلَا يَلْزَمُ الْقَضَاءُ",
    objectif: "Savoir que l'on ne remplace pas les jours interdits d'une année précise.",
    matn: "وَلَا يَلْزَمُ الْقَضَاءُ",
    regle_pratique: "Tu as promis une année précise : ne remplace ni le ramadan, ni les fêtes, ni les deux jours qui suivent la grande fête. Ne remplace pas non plus les jours où la maladie ou les règles t'ont empêché de jeûner.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Rien à remplacer, sauf si l'on avait eu l'intention de le faire."
    },
    explication: "Tu avais promis ces jours-là, et pas d'autres. Certains n'étaient pas disponibles : tant pis, ta promesse ne les visait pas vraiment. Mālik donne une comparaison lumineuse. Quelqu'un promet de prier toute une journée. Doit-il remplacer les heures où la prière est interdite, comme le lever du soleil ? Évidemment non. Pour le jeûne d'une année précise, c'est pareil. Il en va de même quand la maladie t'arrête : le jour fixé est passé, et tu avais une bonne excuse. Seul changement : le quatrième jour de la grande fête, tu le jeûnes, puisque tu l'as promis.",
    aqwal: [
      { auteur: "Mālik (Mudawwana, par al-Mawwāq)", avis: "Il mange le jour de la petite fête et les jours du sacrifice, et ne les remplace pas, ni le ramadan, sauf s'il avait eu l'intention de le faire.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Ce que la maladie ou une autre excuse a fait manquer ne se remplace pas.", statut: "non_precise" },
      { auteur: "Mālik, au sujet d'un mois précis (par al-Ḥaṭṭāb)", avis: "Celui qui a promis le mois de la grande fête remplace les jours du sacrifice. Des savants en ont conclu qu'il existe un désaccord sur l'année aussi.", statut: "qawl" }
    ],
    muatamad: "Confirmé : on ne remplace ni les jours où l'on ne peut pas jeûner, « وَلَا مَا أَفْطَرَهُ لِمَرَضٍ أَوْ حَيْضٍ », ni ceux manqués pour maladie ou règles (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Une femme avait promis de jeûner un certain jour chaque semaine, toute sa vie. Puis elle a promis une année entière. Doit-elle remplacer, ensuite, ces jours déjà pris ? Mālik répond que non. Ibn Rushd explique : son année était précise. Si elle ne l'était pas, elle devrait les remplacer."
    ],
    divergences: [],
    exemple: "Rosine a promis de jeûner toute l'année lunaire 1450. En cours de route, il y a eu le ramadan, les fêtes, et une pneumonie de dix jours. À la fin, elle sort sa calculette. Son grand-père la lui prend doucement des mains. « Tu avais promis cette année-là. Tu as jeûné tout ce qui pouvait l'être. C'est fini, bravo. »",
    erreurs_frequentes: [
      "Appliquer ici la règle de l'année non précisée.",
      "Jeûner malade pour ne pas « perdre » un jour promis."
    ],
    termes: [
      { ar: "سَنَةٌ مُعَيَّنَة", translit: "sana mouʿayyana", def: "Une année précise, que l'on a nommée ou désignée dans son vœu." }
    ],
    quiz: [
      { q: "Tu as promis une année précise. Remplaces-tu le ramadan par un autre mois ?", choix: ["Non", "Oui, toujours", "Oui, par deux mois", "Oui, s'il a trente jours"], bonne: 0, explication: "« وَلَا يَلْزَمُ الْقَضَاءُ » (Khalīl) ; « وَهُوَ رَمَضَانُ وَيَوْمُ الْفِطْرِ وَالنَّحْرِ » (al-Ḥaṭṭāb)." },
      { q: "Pendant cette année précise, une maladie t'a fait manquer dix jours. Que dois-tu ?", choix: ["Dix jours", "Vingt jours", "Rien", "Dix moudds"], bonne: 2, explication: "« لِعُذْرٍ مِنْ مَرَضٍ أَوْ غَيْرِهِ فَلَا قَضَاءَ عَلَيْهِ فِيهِ » (Ibn al-Qāsim, par al-Mawwāq)." },
      { q: "Mise en situation : Théophile a promis « une année », sans dire laquelle. Il ne veut remplacer ni le ramadan, ni les fêtes. A-t-il raison ?", choix: ["Oui, s'il est fatigué", "Oui, c'est la règle", "Non, il doit aussi expier", "Non, il doit les remplacer"], bonne: 3, explication: "« بِغَيْرِ عَيْنِهَا » (Ibn Rushd, par al-Ḥaṭṭāb) : si l'année n'est pas précisée, on remplace." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "452" },
    alertes: [
      "Al-Dardīr écrit « وَلَا يَلْزَمُهُ » au lieu de « وَلَا يَلْزَمُ » : même sens (n° 1847).",
      "Texte de Mawāhib (569/1002) : « وَلِأَنَّ رَمَضَانَ الَّتِي صَامَتْهُ », « et parce que le ramadan qu'elle a jeûné » ; lire « وَلَا رَمَضَانَ الَّذِي », « ni le ramadan qu'elle a jeûné » (n° 1904).",
      "Texte d'al-Mawwāq (21611/1047) : « إلَّا وَإِنْ يَنْوِي » ; lire « إلَّا أَنْ يَنْوِيَ », « sauf s'il en a l'intention » (n° 1905).",
      "Statut : aucun texte ne nomme ce cas « permis ». La fiche emploie ce mot parce qu'il n'y a rien d'obligatoire à faire.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 539 (Shamela 21604, page 538) ; témoins : al-Kharashī et al-ʿAdawī (91/618) ; al-Mawwāq (21611/1047–1048) ; ʿUlaysh (21614/680)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-07-05b",
    kitab: "saw", bab: "01", fasl: "07", ordre: 5,
    titre: "Mais on remplace ceux que l'on a manqués en voyage",
    titre_ar: "بِخِلَافِ فِطْرِهِ لِسَفَرٍ",
    objectif: "Savoir quels jours promis se remplacent quand même.",
    matn: "بِخِلَافِ فِطْرِهِ لِسَفَرٍ",
    regle_pratique: "Tu avais promis un jour ou une année précise, et tu as mangé parce que tu voyageais, ou par oubli ? Remplace ces jours. Le voyage n'est pas une excuse pour un vœu.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Les jours manqués en voyage, par oubli ou exprès se remplacent."
    },
    explication: "Pourquoi la maladie excuse-t-elle, et pas le voyage ? Le malade ne pouvait pas jeûner. Le voyageur, lui, le pouvait : la dispense du voyage a été donnée pour le ramadan, pas pour les promesses que l'on a faites soi-même. Remarque aussi l'honnêteté de Mālik. On lui a posé la question du voyage, et il a répondu : « Je ne sais pas. » Son élève Ibn al-Qāsim a eu l'impression qu'il conseillait de remplacer ces jours. Khalīl et ses commentateurs en font une obligation.",
    aqwal: [
      { auteur: "Mālik (Mudawwana, par al-Mawwāq)", avis: "La maladie : on ne remplace pas. Le voyage : « je ne sais pas ».", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Il lui a semblé que Mālik recommandait de remplacer.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Un mois rompu sans excuse se remplace, du même nombre de jours.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : pour le voyage et l'oubli, « فَيَلْزَمُهُ قَضَاؤُهُ », on doit remplacer (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Celui que l'on a forcé à manger : al-Dardīr et ʿUlaysh disent qu'il remplace le jour. Al-Dasūqī corrige, d'après al-ʿAdawī : l'avis retenu est qu'il ne le remplace pas."
    ],
    exemple: "Aubin avait promis de jeûner tout le mois de rajab. Le 12, il part voir des clients à l'autre bout du pays, et déjeune avec eux. « En voyage, on a le droit ! » Pour le ramadan, oui. Pour son vœu, non. Il devra un jour de plus, après rajab.",
    erreurs_frequentes: [
      "Appliquer à un vœu la dispense du voyage.",
      "Croire qu'un jour promis et oublié est effacé."
    ],
    termes: [
      { ar: "سَفَر", translit: "safar", def: "Voyage." },
      { ar: "نَذْر", translit: "nadhr", def: "Vœu par lequel on s'oblige à une œuvre." }
    ],
    quiz: [
      { q: "Tu avais promis de jeûner un mois précis. Tu as mangé un jour, parce que tu voyageais. Que fais-tu ?", choix: ["Tu recommences le mois", "Rien, tu voyageais", "Tu remplaces ce jour", "Tu expies"], bonne: 2, explication: "« بِخِلَافِ فِطْرِهِ لِسَفَرٍ » (Khalīl)." },
      { q: "Lequel de ces jours promis ne se remplace pas ?", choix: ["Un jour de voyage", "Un jour de maladie", "Un jour oublié", "Un jour rompu exprès"], bonne: 1, explication: "« فَلَا يَقْضِي أَيَّامَ مَرَضِهِ » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : Clémentine avait promis de jeûner lundi prochain. Lundi, elle y pense après son déjeuner. Que doit-elle ?", choix: ["Remplacer ce jour", "Rien, elle a oublié", "Jeûner tous les lundis", "Expier"], bonne: 0, explication: "« أَوْ إكْرَاهٍ أَوْ نِسْيَانٍ فَيَلْزَمُهُ قَضَاؤُهُ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "452" },
    alertes: [
      "Ce segment n'a pas de paragraphe à lui dans Mawāhib : la page donnée est celle des segments voisins. L'explication suit al-Dardīr et les témoins.",
      "Le jour promis puis oublié est discuté : voir saw-01-04-04. La dispense du voyage réservée au ramadan : voir saw-01-06-06.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 539 (Shamela 21604, page 538) ; témoins : al-Kharashī (91/618) ; al-Mawwāq (21611/1047–1048) ; ʿUlaysh (21614/680)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-338 */
  /* Unité 339 — saw-01-07-06 à -09 et synthèse : fin du vœu, fin du bāb */
  {
    id: "saw-01-07-06",
    kitab: "saw", bab: "01", fasl: "07", ordre: 6,
    titre: "« Le jour où untel arrivera » : s'il arrive de nuit, on jeûne le lendemain",
    titre_ar: "وَصَبِيحَةُ الْقُدُومِ فِي يَوْمِ قُدُومِهِ إنْ قَدِمَ لَيْلَةَ غَيْرِ عِيدٍ وَإِلَّا فَلَا",
    objectif: "Savoir quand jeûner si l'on a promis « le jour où untel arrivera ».",
    matn: "وَصَبِيحَةُ الْقُدُومِ فِي يَوْمِ قُدُومِهِ إنْ قَدِمَ لَيْلَةَ غَيْرِ عِيدٍ وَإِلَّا فَلَا",
    regle_pratique: "Tu as promis de jeûner le jour où quelqu'un arrivera ? S'il arrive la nuit, jeûne le lendemain. S'il arrive en pleine journée, ou la veille d'un jour où l'on ne peut pas jeûner, comme une fête, tu ne dois rien.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "S'il est arrivé de jour, il n'y a rien à remplacer."
    },
    explication: "Un jeûne se décide avant l'aube : c'est le تَبْيِيت (tabyît). Tout s'explique par là. Ton frère sonne à deux heures du matin : tu as encore le temps de décider, et tu jeûnes. Il sonne à midi : la journée est déjà entamée, elle ne peut plus devenir un jour de jeûne. Ta promesse portait sur ce jour-là, et ce jour-là n'est plus possible. Tu n'as rien à remplacer. Mais attention si tu as ajouté « toujours ». S'il arrive un lundi, tu jeûneras tous les lundis de ta vie ! Voilà une promesse que l'on regrette vite.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Ḥaṭṭāb)", avis: "Arrivé de nuit : on jeûne au matin. Arrivé de jour, alors que l'on avait décidé de ne pas jeûner : rien à remplacer. Avec « toujours » : on jeûne ce jour chaque semaine.", statut: "non_precise" },
      { auteur: "La Mudawwana (par al-Ḥaṭṭāb)", avis: "« Je jeûnerai demain », et demain est un jour de fête : on ne jeûne pas, et l'on ne remplace pas.", statut: "non_precise" },
      { auteur: "Al-Kharashī", avis: "On ne sait pas s'il est arrivé de nuit ou de jour : on jeûne un jour, par précaution.", statut: "non_precise" },
      { auteur: "Al-ʿAdawī", avis: "On ramène son corps, car il est mort en route : si la promesse venait de la joie de le revoir, on ne doit rien.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : il faut qu'il arrive « لَيْلَةَ يَوْمٍ يُصَامُ تَطَوُّعًا », la nuit d'avant un jour où l'on peut jeûner librement (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "« Toujours », et la personne arrive la veille d'une fête : doit-on jeûner ce jour de la semaine ensuite ? Oui, selon al-Dardīr et al-Dasūqī. Non, selon d'autres."
    ],
    exemple: "« Le jour où papa rentre de mission, je jeûne ! » a promis Maxence. Dimanche, il est réveillé par un taxi : il est trois heures du matin, et son père pose ses valises. Ils rient, ils mangent un morceau ensemble avant l'aube. Puis Maxence tient parole.",
    erreurs_frequentes: [
      "Ajouter « toujours » sans réfléchir à la suite.",
      "Jeûner un jour de fête parce qu'on l'avait promis."
    ],
    termes: [
      { ar: "تَبْيِيت", translit: "tabyît", def: "Décider pendant la nuit, avant l'aube, de jeûner le lendemain." },
      { ar: "نَذْر", translit: "nadhr", def: "Vœu par lequel on s'oblige à une œuvre." }
    ],
    quiz: [
      { q: "La personne arrive à trois heures du matin, avant l'aube. Quand jeûnes-tu ?", choix: ["Jamais", "Le jour qui commence", "La nuit même", "Une semaine plus tard"], bonne: 1, explication: "« فَقَدِمَ لَيْلًا صَامَ صَبِيحَةَ تِلْكَ اللَّيْلَةِ » (la Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Elle arrive à midi, et tu n'avais pas décidé de jeûner ce jour-là. Que dois-tu ?", choix: ["Rien", "Le lendemain", "Deux jours", "Une expiation"], bonne: 0, explication: "« وَإِنْ قَدِمَ نَهَارًا وَبَيَّتَ النَّاذِرُ الْفِطْرَ فَلَا قَضَاءَ عَلَيْهِ » (la Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Diane a promis de jeûner « demain ». Le soir, elle apprend que demain est la grande fête. Que fait-elle ?", choix: ["Elle jeûne jusqu'à midi", "Elle jeûne, elle a promis", "Elle mange, et expie", "Elle mange, et ne remplace rien"], bonne: 3, explication: "« فَلَا يَصُومُهُ وَلَا قَضَاءَ عَلَيْهِ فِيهِ » (la Mudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "452-453" },
    alertes: [
      "« ص » de Mawāhib : « لَيْلَةَ غَيْرِ عِيدٍ » ; al-Dardīr et les témoins : « لَيْلَةً غَيْرَ عِيدٍ ». Même sens (n° 1848).",
      "Texte d'al-Mawwāq (21611/1049) : « وَنِيَّةُ النَّاذِرِ الْفِرَارُ », « avec l'intention de fuir » ; lire « الْفِطْرُ », « de ne pas jeûner », comme chez al-Ḥaṭṭāb (n° 1906).",
      "Texte de ʿUlaysh (21614/681) : « وَلَمْ أَجِدْ نِصَابًا » ; lire « نَصًّا », « je n'ai pas trouvé de texte » (n° 1907).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 539–540 (Shamela 21604, pages 538–539) ; témoins : al-Kharashī et al-ʿAdawī (91/618–619) ; al-Mawwāq (21611/1048–1049) ; ʿUlaysh (21614/680–681)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-07-07",
    kitab: "saw", bab: "01", fasl: "07", ordre: 7,
    titre: "On a oublié quel jour on avait promis : on jeûne la semaine entière",
    titre_ar: "وَصِيَامُ الْجُمُعَةِ إنْ نَسِيَ الْيَوْمَ عَلَى الْمُخْتَارِ",
    objectif: "Savoir quoi faire quand on a oublié le jour promis.",
    matn: "وَصِيَامُ الْجُمُعَةِ إنْ نَسِيَ الْيَوْمَ عَلَى الْمُخْتَارِ",
    regle_pratique: "Tu as promis de jeûner un jour précis de la semaine, et tu ne sais plus lequel ? Jeûne la semaine entière : ton jour s'y trouve forcément.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Sans cela, on n'est pas sûr d'avoir tenu sa promesse."
    },
    explication: "Était-ce mardi ou jeudi ? Impossible de t'en souvenir. Al-Dardīr rapproche ce cas d'un autre, bien connu : quelqu'un a manqué une des cinq prières du jour, et ne sait plus laquelle. Il refait les cinq. Ici, c'est pareil : sept jours, et le doute s'éteint. C'est de l'اِحْتِيَاط (ihtiyât), de la précaution. Le savant Saḥnūn a changé d'avis deux fois sur la question. Il a dit : n'importe quel jour. Puis : le vendredi, car il ferme la semaine, qui commence ici le samedi. Enfin : la semaine entière. C'est ce dernier avis qui l'a emporté. Moralité : note tes promesses !",
    aqwal: [
      { auteur: "Saḥnūn, dernier avis (par al-Ḥaṭṭāb)", avis: "On jeûne toute la semaine.", statut: "mashhur" },
      { auteur: "Saḥnūn, autres avis (par al-Ḥaṭṭāb)", avis: "On jeûne le jour que l'on veut ; ou bien le vendredi.", statut: "qawl" },
      { auteur: "Ibn al-Qāsim, pour le jour de l'arrivée de quelqu'un (par al-Ḥaṭṭāb)", avis: "On jeûne le dernier jour de la semaine.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « أَيْ الْأُسْبُوعِ بِتَمَامِهِ », la semaine au complet (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Un cas voisin : on a jeûné le bon jour, on a mangé par oubli ce jour-là, puis on a oublié quel jour c'était. Un seul jour suffit, avec l'intention de remplacer « ce jour-là »."
    ],
    divergences: [
      "Khalīl attribue ce choix à al-Lakhmī. Al-Dardīr critique le mot employé : pour lui, ce serait une idée personnelle d'al-Lakhmī. Al-Dasūqī et ʿUlaysh montrent que c'est bien un avis de Saḥnūn.",
      "Celui qui avait promis ce jour « pour toujours », puis l'a oublié : selon l'avis suivi, il jeûnerait tous les jours. D'autres lui laissent choisir un jour par semaine (al-Dasūqī)."
    ],
    exemple: "Sur un coup de joie, Blanche a promis un jour de jeûne pour la semaine prochaine. Elle avait dit quel jour, à voix haute, dans la cuisine. Personne ne s'en souvient. « Tant pis, je fais les sept ! » À partir de maintenant, ses promesses vont sur le frigo.",
    erreurs_frequentes: [
      "Choisir le jour le plus facile, en se disant que c'était sûrement celui-là.",
      "Renoncer, puisque l'on a oublié."
    ],
    termes: [
      { ar: "اِحْتِيَاط", translit: "ihtiyât", def: "Précaution : agir de façon à être quitte quelle que soit la réalité." }
    ],
    quiz: [
      { q: "Tu as oublié quel jour de la semaine tu avais promis. Que fais-tu, selon l'avis répandu ?", choix: ["Tu ne dois plus rien", "Tu jeûnes toute la semaine", "Tu jeûnes un mois", "Tu jeûnes le jour de ton choix"], bonne: 1, explication: "« وَالْمَشْهُورُ صَوْمُ الْجُمُعَةِ كُلِّهَا » (al-Ḥaṭṭāb) ; « الْجُمُعَة » veut dire ici la semaine." },
      { q: "À quoi al-Dardīr compare-t-il ce cas ?", choix: ["À une prière manquée, sans savoir laquelle", "À un repas pris par oubli", "À une dette d'argent", "À un voyage trop court"], bonne: 0, explication: "« كَنَاسِي صَلَاةٍ مِنْ الْخَمْسِ يُصَلِّي خَمْسًا » (al-Dardīr)." },
      { q: "Mise en situation : Côme a jeûné le jour qu'il avait promis, mais il a mangé par oubli à midi. Un mois plus tard, il ne sait plus quel jour c'était. Que doit-il ?", choix: ["Rien", "Un mois", "Un seul jour, pour remplacer ce jour-là", "La semaine entière"], bonne: 2, explication: "« يُجْزِئُهُ يَوْمٌ وَاحِدٌ يَنْوِي بِهِ ذَلِكَ الْيَوْمَ » (al-Muqaddimāt, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "453" },
    alertes: [
      "Texte d'al-Dasūqī (21604/539) : « يَصُومُ يَوْمَ الْجُمُعَةِ كُلِّهَا », « le vendredi en entier » ; lire « الْجُمُعَةَ كُلَّهَا », « la semaine entière », comme chez al-Mawwāq qu'il cite (n° 1908).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 540 (Shamela 21604, page 539) ; témoins : al-Kharashī et al-ʿAdawī (91/619) ; al-Mawwāq (21611/1049) ; ʿUlaysh (21614/681)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-07-08",
    kitab: "saw", bab: "01", fasl: "07", ordre: 8,
    titre: "On doit jeûner le quatrième jour de la fête du sacrifice si on l'a promis, mais non les deux d'avant",
    titre_ar: "وَرَابِعُ النَّحْرِ لِنَاذِرِهِ وَإِنْ تَعْيِينًا لَا سَابِقَيْهِ إلَّا لِمُتَمَتِّعٍ",
    objectif: "Savoir si l'on peut promettre de jeûner les jours qui suivent la grande fête.",
    matn: "وَرَابِعُ النَّحْرِ لِنَاذِرِهِ وَإِنْ تَعْيِينًا لَا سَابِقَيْهِ إلَّا لِمُتَمَتِّعٍ",
    regle_pratique: "Tu as promis de jeûner le quatrième jour de la grande fête ? Tiens ta promesse. Mais ne jeûne jamais les deux jours qui suivent la fête, même promis : c'est interdit. Seul le pèlerin qui doit un sacrifice et n'en a pas les moyens peut les jeûner.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Le quatrième jour promis est dû. Une promesse sur les deux jours d'avant n'engage à rien."
    },
    explication: "La grande fête, puis trois jours qui portent un nom : أَيَّامُ التَّشْرِيقِ (ayyâmou t-tachrîq). Les deux premiers sont des jours de fête à part entière, on n'y jeûne pas. Un vœu n'y change rien : on ne peut s'engager que pour une bonne action, pas pour une chose interdite. Le dernier, quatrième jour de la fête, est un peu entre deux. Y jeûner sans raison est déconseillé, mais si tu l'as promis, ta parole l'emporte. Et le pèlerin ? Certaines façons de faire le pèlerinage demandent un هَدْي (hady), une bête à sacrifier. Celui qui n'en a pas les moyens jeûne à la place, et on lui ouvre ces jours-là.",
    aqwal: [
      { auteur: "Avis répandu (ash-Shabībī, par al-Ḥaṭṭāb)", avis: "Les deux jours après la fête : interdits, sauf pour ce pèlerin. Le quatrième : déconseillé, sauf vœu ou jeûne que l'on fait à la suite.", statut: "mashhur" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Celui qui a promis le quatrième jour le jeûne.", statut: "non_precise" },
      { auteur: "Ibn al-Mājishūn (par al-Mawwāq)", avis: "Il ne le jeûne pas.", statut: "qawl" },
      { auteur: "Mālik (al-Bājī, par al-Mawwāq)", avis: "Seul le pèlerin qui ne trouve pas de bête à sacrifier jeûne ces jours.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : promettre les deux premiers jours n'oblige à rien, « بَلْ وَلَا يَجُوزُ », et ce n'est même pas permis (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Pour le quatrième jour, ash-Shabībī cite trois avis : déconseillé (l'avis répandu), permis, ou interdit."
    ],
    divergences: [
      "Khalīl ne parle que d'une sorte de pèlerin. Al-Dardīr et al-Kharashī élargissent à tous ceux qui doivent une bête pour un manque dans leur pèlerinage, et n'en trouvent pas."
    ],
    exemple: "Gaspard a promis de jeûner tous les jeudis. Cette année, la grande fête tombe un lundi. Mardi et mercredi, il mange, comme tout le monde. Jeudi, quatrième jour, il jeûne : c'était promis. Sa tante lui garde une assiette de restes pour le soir.",
    erreurs_frequentes: [
      "Jeûner le lendemain de la grande fête.",
      "Croire qu'un vœu rend permis ce qui est interdit."
    ],
    termes: [
      { ar: "أَيَّامُ التَّشْرِيقِ", translit: "ayyâmou t-tachrîq", def: "Les jours qui suivent le jour du sacrifice ; le dernier est le quatrième jour de la fête." },
      { ar: "هَدْي", translit: "hady", def: "Bête sacrifiée à l'occasion du pèlerinage, parfois à cause d'un manquement." }
    ],
    quiz: [
      { q: "Tu as promis de jeûner le lendemain de la grande fête. Que fais-tu ?", choix: ["Tu ne jeûnes pas", "Tu jeûnes, c'est promis", "Tu jeûnes, puis tu expies", "Tu jeûnes la moitié du jour"], bonne: 0, explication: "« بَلْ وَلَا يَجُوزُ » (al-Dardīr)." },
      { q: "Et si tu as promis le quatrième jour ?", choix: ["Tu ne le jeûnes pas", "Tu le jeûnes", "Tu le remplaces par deux jours", "Tu demandes à changer de jour"], bonne: 1, explication: "« وَرَابِعُ النَّحْرِ لِنَاذِرِهِ وَإِنْ تَعْيِينًا » (Khalīl)." },
      { q: "Mise en situation : Adélie veut jeûner le quatrième jour de la fête, comme jeûne volontaire, sans l'avoir promis. Que lui dis-tu ?", choix: ["C'est très recommandé", "C'est permis au pèlerin seulement", "C'est obligatoire", "C'est déconseillé, choisis un autre jour"], bonne: 3, explication: "« فَيُكْرَهُ صَوْمُهُ عَلَى الْمَشْهُورِ » (ash-Shabībī, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "453" },
    alertes: [
      "« ص » de Mawāhib : « لِنَاذِرٍ » ; al-Dardīr : « لِنَاذِرِهِ ». Même sens (n° 1849).",
      "Le sacrifice et le jeûne du pèlerin sont expliqués dans le livre du pèlerinage.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 540 (Shamela 21604, page 539) ; témoins : al-Kharashī et al-ʿAdawī (91/619) ; al-Mawwāq (21611/1049) ; ʿUlaysh (21614/682–683)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-07-08b",
    kitab: "saw", bab: "01", fasl: "07", ordre: 8,
    titre: "Une année, un mois ou des jours promis n'ont pas à se suivre",
    titre_ar: "لَا تَتَابُعُ سَنَةٍ أَوْ شَهْرٍ أَوْ أَيَّامٍ",
    objectif: "Savoir s'il faut enchaîner les jours que l'on a promis.",
    matn: "لَا تَتَابُعُ سَنَةٍ أَوْ شَهْرٍ أَوْ أَيَّامٍ",
    regle_pratique: "Tu as promis une année, un mois ou quelques jours, sans dire « à la suite » ? Tu peux les espacer. Les enchaîner est recommandé. Mais si tu avais l'intention de les faire à la suite, tu dois les enchaîner.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Rien : les jours espacés comptent."
    },
    explication: "Dix jours promis. Dix lundis, ou dix jours d'un coup ? Les deux conviennent. Ce que tu dois, c'est un nombre. Le تَتَابُع (tatâbouʿ), le fait d'enchaîner, est un plus, pas une obligation. C'est la même souplesse que pour le rattrapage du ramadan. Une seule chose peut changer cela : ton intention. Tu avais bien en tête « dix jours de suite » ? Alors c'est cela que tu as promis. Des savants tardifs ont soutenu le contraire, mais plusieurs commentateurs leur répondent que la Mudawwana est claire.",
    aqwal: [
      { auteur: "Mālik (Mudawwana, par al-Mawwāq)", avis: "Des jours, un mois ou des mois promis sans précision : on enchaîne ou l'on espace, comme on veut.", statut: "non_precise" },
      { auteur: "La Mudawwana (par ʿUlaysh)", avis: "Celui qui avait l'intention d'enchaîner y est tenu.", statut: "non_precise" },
      { auteur: "Al-Ujhūrī (par al-ʿAdawī)", avis: "On n'y est pas tenu, même avec cette intention.", statut: "qawl" }
    ],
    muatamad: "Confirmé : enchaîner n'est pas obligatoire, « مَا لَمْ يَنْوِهِ », tant que l'on n'en a pas eu l'intention ; sinon, c'est obligatoire (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Ujhūrī et ʿAbd al-Bāqī disent que l'intention n'oblige pas à enchaîner. Al-Dardīr, al-Dasūqī et ʿUlaysh retiennent le contraire."
    ],
    exemple: "Lazare a promis huit jours. Il travaille beaucoup. « Un par semaine, le samedi, ça m'ira. » Huit samedis plus tard, il a tenu parole. Sa cousine Flavie avait promis « huit jours d'affilée ». Elle a posé une semaine de congé.",
    erreurs_frequentes: [
      "Oublier que l'on avait dit, ou pensé, « à la suite ».",
      "Croire que des jours espacés ne comptent pas."
    ],
    termes: [
      { ar: "تَتَابُع", translit: "tatâbouʿ", def: "Fait de se suivre sans interruption ; ici, enchaîner les jours de jeûne sans en sauter." }
    ],
    quiz: [
      { q: "Tu as promis dix jours, sans autre précision. Dois-tu les enchaîner ?", choix: ["Non, c'est même interdit", "Oui, sauf en été", "Non, mais c'est recommandé", "Oui, sinon ils ne comptent pas"], bonne: 2, explication: "« بَلْ يُنْدَبُ » (al-Dasūqī) : c'est seulement recommandé." },
      { q: "Tu avais l'intention de les faire à la suite. Que dois-tu ?", choix: ["Un seul jour", "Les espacer", "Le double", "Les enchaîner"], bonne: 3, explication: "« فَإِنْ نَوَاهُ لَزِمَهُ » (ʿUlaysh)." },
      { q: "Mise en situation : Marius a promis un mois de jeûne, sans rien préciser. Il jeûne dix jours par mois, pendant trois mois. A-t-il tenu sa promesse ?", choix: ["Oui, il a fait trente jours", "Oui, mais il doit expier", "Non, il doit recommencer", "Non, il devait les enchaîner"], bonne: 0, explication: "« إنْ شَاءَ تَابَعَهُ أَوْ فَرَّقَهُ » (Mālik, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "453" },
    alertes: [
      "Ce segment n'a pas de paragraphe à lui dans Mawāhib : la page donnée est celle des segments voisins. L'explication suit al-Dardīr et les témoins.",
      "Une année précise, elle, se jeûne sans interruption : voir saw-01-07-04b.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 540–541 (Shamela 21604, pages 539–540) ; témoins : al-Kharashī et al-ʿAdawī (91/619) ; al-Mawwāq (21611/1046 et 1049) ; ʿUlaysh (21614/683)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-07-08c",
    kitab: "saw", bab: "01", fasl: "07", ordre: 8,
    titre: "En voyage pendant le ramadan, un jeûne fait pour autre chose ne compte pour rien",
    titre_ar: "وَإِنْ نَوَى بِرَمَضَانَ فِي سَفَرِهِ غَيْرَهُ أَوْ قَضَاءَ الْخَارِجِ أَوْ نَوَاهُ وَنَذْرًا لَمْ يُجْزِ عَنْ وَاحِدٍ مِنْهُمَا",
    objectif: "Savoir que le ramadan ne peut servir à aucun autre jeûne.",
    matn: "وَإِنْ نَوَى بِرَمَضَانَ فِي سَفَرِهِ غَيْرَهُ أَوْ قَضَاءَ الْخَارِجِ أَوْ نَوَاهُ وَنَذْرًا لَمْ يُجْزِ عَنْ وَاحِدٍ مِنْهُمَا",
    regle_pratique: "Un jour de ramadan ne sert qu'au ramadan. Si tu jeûnes en voyage, ne vise rien d'autre : ni un vœu, ni une expiation, ni un ancien jour à rattraper. Sinon, ta journée ne compte pour aucun des deux.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Le jour ne compte pour rien : on rattrape le ramadan, et l'autre jeûne reste dû."
    },
    explication: "L'idée paraît maligne. En voyage, tu n'es pas obligé de jeûner le ramadan. Alors pourquoi ne pas en profiter pour régler une vieille promesse ? Parce que ces jours sont réservés. Ton vœu n'y trouve pas de place. Et comme ta نِيَّة (niyya), ton intention, visait autre chose, le ramadan n'est pas fait non plus. Tu as eu faim pour rien ! Même résultat si tu vises les deux à la fois. Et pour celui qui est chez lui ? La règle est la même, avec une exception. S'il jeûne ce ramadan en voulant rattraper l'ancien, l'avis le plus fort, d'après al-Dardīr, est que sa journée compte pour le ramadan présent.",
    aqwal: [
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Celui qui, en voyage, jeûne le ramadan pour en rattraper un autre : cela ne suffit pas.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Le raisonnement voudrait que cela suffise, pour le voyageur.", statut: "qawl" },
      { auteur: "Ibn al-Qāsim (par al-Mawwāq)", avis: "Chez soi, jeûner le ramadan pour une expiation ne compte ni pour l'un, ni pour l'autre.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « لَمْ يُجْزِ عَنْ وَاحِدٍ مِنْهُمَا », cela ne compte pour aucun des deux (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Mawwāq reconnaît n'avoir pas trouvé de texte ancien pour deux de ces cas : le voyageur qui vise un autre jeûne, et celui qui vise à la fois le ramadan et un vœu.",
      "L'exception de celui qui est chez lui est discutée : al-Bannānī (par ʿUlaysh) rappelle qu'Ibn Rushd et Ibn al-Ḥājib ont jugé exact l'avis contraire, où la journée ne compte pour rien."
    ],
    exemple: "En route vers l'Espagne, en plein ramadan, Joséphine jeûne avec une idée derrière la tête : payer son vœu de l'an dernier. Le soir, elle en parle à sa mère. « Tu as jeûné pour ton vœu ? Il ne compte pas. Et ton ramadan non plus. » « J'ai donc perdu une journée ? » « Tu as appris une règle. »",
    erreurs_frequentes: [
      "Vouloir faire deux jeûnes en un pendant le ramadan.",
      "Croire que la dispense du voyage libère ces jours pour autre chose."
    ],
    termes: [
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." },
      { ar: "سَفَر", translit: "safar", def: "Voyage." }
    ],
    quiz: [
      { q: "En voyage, pendant le ramadan, tu jeûnes pour tenir un vœu. Pour quoi ta journée compte-t-elle ?", choix: ["Pour les deux", "Pour le vœu", "Pour rien", "Pour le ramadan"], bonne: 2, explication: "« لَمْ يُجْزِ عَنْ وَاحِدٍ مِنْهُمَا » (Khalīl)." },
      { q: "Et si tu vises les deux à la fois ?", choix: ["Elle compte à moitié", "Elle compte pour le vœu", "Elle compte pour les deux", "Elle ne compte pour aucun"], bonne: 3, explication: "« أَوْ نَوَاهُ وَنَذْرًا » (Khalīl)." },
      { q: "Mise en situation : Augustin voyage en ramadan. Il veut jeûner, et il doit aussi trois jours d'un vœu. Que lui conseilles-tu ?", choix: ["De ne plus rien jeûner", "De jeûner pour le ramadan, et de faire son vœu plus tard", "De jeûner pour son vœu d'abord", "De viser les deux, pour gagner du temps"], bonne: 1, explication: "« رَمَضَانَ لَا يُقْبَلُ غَيْرُهُ » (al-Ḥaṭṭāb, p. 449) : ce mois n'accepte aucun autre jeûne." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "453" },
    alertes: [
      "Ce segment n'a pas de paragraphe à lui dans Mawāhib : la page donnée est celle des segments voisins. Al-Ḥaṭṭāb en a déjà parlé p. 449 (saw-01-06-09b). L'explication suit al-Dardīr et les témoins.",
      "Celui qui est chez lui, et a jeûné un ramadan en voulant rattraper l'ancien, trouve deux avis dans saw-01-06-09b.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 541 (Shamela 21604, page 540) ; témoins : al-Kharashī et al-ʿAdawī (91/619) ; al-Mawwāq (21611/1049–1050) ; ʿUlaysh (21614/683–684)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-07-09",
    kitab: "saw", bab: "01", fasl: "07", ordre: 9,
    titre: "Une femme mariée demande l'accord de son mari pour un jeûne volontaire, s'il a besoin d'elle",
    titre_ar: "وَلَيْسَ لِامْرَأَةٍ يَحْتَاجُ لَهَا زَوْجٌ تَطَوُّعٌ بِلَا إذْنٍ",
    objectif: "Savoir quand une femme mariée demande l'accord de son mari avant un jeûne volontaire.",
    matn: "وَلَيْسَ لِامْرَأَةٍ يَحْتَاجُ لَهَا زَوْجٌ تَطَوُّعٌ بِلَا إذْنٍ",
    regle_pratique: "Avant un jeûne volontaire, une femme mariée demande l'accord de son mari, si elle sait qu'il souhaite des moments d'intimité ce jour-là. Pour le ramadan et pour le rattrapage, elle n'a rien à demander.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Jeûner sans cet accord, en sachant qu'il a besoin d'elle, est interdit (al-ʿAdawī)."
    },
    explication: "Quand on jeûne, on n'a pas de rapports de toute la journée. Un jeûne volontaire engage donc aussi l'autre. L'idée de la règle : on ne décide pas seule d'un jour qui touche les deux. Elle a des limites claires. Le ramadan ? Rien à demander. Un jour de ramadan à rattraper ? Rien non plus, et son mari ne peut pas l'obliger à attendre chaʿbân. Elle sait qu'il n'a pas ce souhait, par exemple parce qu'il est absent ? Elle jeûne librement. Elle n'en sait rien ? Elle peut jeûner aussi, dit Ibn ʿArafa. Et une fois l'accord donné, le mari ne peut plus le reprendre.",
    aqwal: [
      { auteur: "La Mudawwana (par al-Mawwāq)", avis: "Si elle sait que son mari a besoin d'elle, elle ne jeûne qu'avec son accord. Si elle sait que non, pas de mal à jeûner.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "Si elle n'en sait rien, le plus proche est que c'est permis.", statut: "non_precise" },
      { auteur: "Al-Bājī (par al-Ḥaṭṭāb)", avis: "Celle qui a commencé ce jeûne sans accord n'a pas le droit de le rompre d'elle-même.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَإِنْ عَلِمَتْ أَنَّهُ لَا يَحْتَاجُ لَهَا جَازَ لَهَا التَّطَوُّعُ بِلَا إذْنٍ », si elle sait qu'il n'a pas besoin d'elle, elle jeûne sans demander (al-Dardīr).",
    tarjih_hattab: "Khalīl ne parle que du jeûne volontaire. Al-Ḥaṭṭāb étend la règle à ce que la femme s'est imposé elle-même, comme un vœu ou l'expiation d'un serment.",
    tanbihat: [
      "Une épouse chrétienne qui jeûne avec les siens : son mari musulman n'a pas à l'en empêcher, ni à la forcer à manger. Ibn al-Qāsim l'enseigne, et son élève Aṣbagh cite le Coran : « Nulle contrainte en religion. »"
    ],
    divergences: [
      "Elle a jeûné sans l'accord demandé. Al-Dardīr et al-Kharashī disent que le mari peut mettre fin à ce jeûne pour des rapports, mais pas la faire manger ou boire. Al-Ḥaṭṭāb pose la question sans la trancher."
    ],
    exemple: "« Je pensais jeûner jeudi, dit Mahaut à son mari au petit-déjeuner. Ça te va ? » « Jeudi, oui. Samedi, j'aurais préféré qu'on soit tous les deux. » « Alors jeudi ! » Trois phrases, et chacun sait à quoi s'en tenir. Pour les deux jours de ramadan qu'elle doit encore, elle l'a simplement prévenu.",
    erreurs_frequentes: [
      "Croire qu'une femme doit demander l'accord de son mari pour le ramadan ou son rattrapage.",
      "Revenir sur un accord déjà donné.",
      "Se servir de cette règle pour contrôler toute la vie religieuse de son épouse."
    ],
    termes: [
      { ar: "تَطَوُّع", translit: "tatawwouʿ", def: "Acte d'adoration volontaire, que l'on fait en plus de ce qui est obligatoire." },
      { ar: "إِذْن", translit: "idhn", def: "Permission." }
    ],
    quiz: [
      { q: "Pour quel jeûne une femme mariée n'a-t-elle rien à demander ?", choix: ["Le rattrapage du ramadan", "Trois jours volontaires par mois", "Un lundi volontaire", "Un jour qu'elle a promis par un vœu"], bonne: 0, explication: "« بِخِلَافِ قَضَاءِ رَمَضَانَ » (al-Ḥaṭṭāb)." },
      { q: "Son mari a donné son accord, puis change d'avis. Peut-il le reprendre ?", choix: ["Oui, une fois par mois", "Oui, quand il veut", "Non", "Oui, avant midi"], bonne: 2, explication: "« لَمْ يَكُنْ لَهُ أَنْ يَرْجِعَ فِي الْإِذْنِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le mari de Quitterie est en déplacement toute la semaine. Elle veut jeûner mercredi, en plus. Que lui dis-tu ?", choix: ["Elle ne peut jeûner que le soir", "Elle peut jeûner", "Elle doit l'expier", "Elle doit attendre son retour"], bonne: 1, explication: "« وَإِنْ عَلِمَتْ عَدَمَهَا فَلَا بَأْسَ » (la Mudawwana, par al-Mawwāq)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "453-454" },
    alertes: [
      "Al-Dardīr : « لِمَرْأَةٍ » et « تَطَوَّعَ » ; Mawāhib : « لِامْرَأَةٍ » et « تَطَوُّعٌ ». Même sens (n° 1850).",
      "Sujet intime : la fiche emploie des mots simples. Elle ne dit pas qu'un mari aurait le droit de forcer son épouse. Les textes lus ici ne traitent pas de la demande inverse, celle du mari à sa femme.",
      "Les mêmes textes parlent aussi des femmes esclaves : c'est du droit ancien, non repris.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 541 (Shamela 21604, page 540) ; témoins : al-Kharashī et al-ʿAdawī (91/619–620) ; al-Mawwāq (21611/1050–1051) ; ʿUlaysh (21614/684)."
    ],
    verification: "verifie"
  },
  {
    id: "saw-01-07-syn",
    type: "synthese",
    kitab: "saw", bab: "01", fasl: "07",
    titre: "Le jeûne que l'on a promis par un vœu",
    quiz: [
      { q: "Tu as dit « je dois un jeûne à Dieu », sans penser à un nombre. Combien de jours dois-tu au moins ?", choix: ["Un", "Aucun", "Trente", "Trois"], bonne: 0, explication: "Voir la fiche 01." },
      { q: "Tu as promis « un mois », et tu commences au milieu d'un mois lunaire. Combien de jours jeûnes-tu ?", choix: ["Quinze", "Trente", "Jusqu'à la nouvelle lune", "Vingt-neuf"], bonne: 1, explication: "Voir la fiche 02." },
      { q: "Mise en situation : en mai, Valentin promet « une année » de jeûne, sans préciser. Que doit-il ?", choix: ["Douze mois, à commencer le jour même", "La fin de l'année, tout de suite", "Douze mois, quand il pourra", "Rien, c'est trop long"], bonne: 2, explication: "Voir la fiche 03." },
      { q: "Dans une année non précisée, que fais-tu du mois de ramadan ?", choix: ["Tu le comptes comme un mois promis", "Tu le comptes double", "Tu ne le jeûnes pas", "Tu le remplaces par un autre mois"], bonne: 3, explication: "Voir la fiche 04." },
      { q: "Tu avais promis une année précise. La maladie t'a fait manquer dix jours. Que dois-tu ?", choix: ["Rien", "Dix jours", "Une expiation", "Une autre année"], bonne: 0, explication: "Voir la fiche 05." },
      { q: "Lequel de ces jours promis dois-tu remplacer ?", choix: ["Un jour de règles, dans une année précise", "Un jour manqué par maladie", "Un jour manqué en voyage", "Un jour de fête, dans une année précise"], bonne: 2, explication: "Voir les fiches 05 et 05b." },
      { q: "Mise en situation : tu as promis de jeûner le jour où ta sœur arrivera. Elle arrive à quinze heures. Que fais-tu ?", choix: ["Tu jeûnes le lendemain", "Tu jeûnes jusqu'au soir", "Tu expies", "Tu ne dois rien"], bonne: 3, explication: "Voir la fiche 06." },
      { q: "Tu as oublié quel jour de la semaine tu avais promis. Que fais-tu ?", choix: ["Tu choisis le vendredi", "Tu jeûnes toute la semaine", "Tu ne dois plus rien", "Tu nourris un pauvre"], bonne: 1, explication: "Voir la fiche 07." },
      { q: "Tu as promis de jeûner le lendemain de la grande fête. Que fais-tu ?", choix: ["Tu jeûnes en cachette", "Tu jeûnes deux jours plus tôt", "Tu manges, c'est un jour interdit", "Tu jeûnes, c'est promis"], bonne: 2, explication: "Voir la fiche 08." },
      { q: "En voyage pendant le ramadan, tu jeûnes en visant un vœu. Pour quoi ta journée compte-t-elle ?", choix: ["Pour les deux", "Pour le vœu", "Pour le ramadan", "Pour rien"], bonne: 3, explication: "Voir la fiche 08c." }
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-339 */
]);
