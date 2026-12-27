/* Données — Kitāb al-Ṣiyām, bāb 01 (saw-01) : « بَابٌ يَثْبُتُ رَمَضَانُ بِكَمَالِ شَعْبَانَ » — partie 7 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : saw-01-07 (le jeûne que l'on a promis par un vœu). Dernière partie du bāb.
   v1.0 : unité 338 — saw-01-07-01 à -05b, tenir son vœu ; « un mois », « une année » (Mawāhib, t. 2, p. 451–452 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 538–539) (2026-12-27) ; n° 1903 à 1905 ; témoins : al-Kharashī et al-ʿAdawī
          (91/617–618), al-Mawwāq (21611/1045–1048), ʿUlaysh (21614/678–680). */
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
  }
  /* FIN-UNITE-338 */
]);
