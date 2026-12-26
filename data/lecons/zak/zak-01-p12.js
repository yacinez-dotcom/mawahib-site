/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 12 — v1.0
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : faṣl zak-01-08 (la zakât al-fitr).
   v1.0 : unité 310 — zak-01-08-01 à -05b, la mesure, qui la doit, le moment, l'aliment (Mawāhib, t. 2, p. 364–370 ;
          al-Dardīr / al-Dasūqī, t. 1, p. 504–506) (2026-12-26) ; n° 1811 à 1815 ; témoins : al-Kharashī et al-ʿAdawī
          (91/581–583), al-Mawwāq (21611/959–964), ʿUlaysh (21614/623–625). */
App.data.ajouterFiches([
  /* Unité 310 — zak-01-08-01 à -05b : la mesure, qui la doit, le moment, l'aliment */
  {
    id: "zak-01-08-01",
    kitab: "zak", bab: "01", fasl: "08", ordre: 1,
    titre: "Un sâʿ de nourriture par personne : la Sunna le rend obligatoire ; si l'on a moins, on donne ce que l'on peut",
    titre_ar: "يَجِبُ بِالسُّنَّةِ صَاعٌ أَوْ جُزْؤُهُ",
    objectif: "Savoir ce que l'on doit donner à la fin du ramadan, et combien.",
    matn: "يَجِبُ بِالسُّنَّةِ صَاعٌ أَوْ جُزْؤُهُ",
    regle_pratique: "À la fin du ramadan, donne une mesure de nourriture par personne : un sâʿ, soit quatre fois ce que contiennent deux mains réunies. C'est obligatoire. Si tu n'as pas une mesure entière, donne ce que tu peux.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Voir la fiche 17 : elle reste due, même quand le jour de la fête est passé."
    },
    explication: "Le ramadan finit, la fête approche. Avant de se réjouir, on pense à celui qui n'a rien. C'est la زَكَاةُ الْفِطْرِ (zakâtou l-fitr). Al-Ḥaṭṭāb en donne le but : épargner aux pauvres de mendier ce jour-là. Elle ne se calcule pas sur la fortune, comme l'autre zakât, mais par personne. La quantité est fixée : un صَاع (sâʿ), la mesure du Prophète. Et si tu n'as pas la mesure chez toi ? Al-Ḥaṭṭāb rapporte un repère : prends quatre fois ce que contiennent tes deux mains réunies, ni fermées ni étalées, si tu as des mains de taille moyenne. L'auteur du Qāmūs, un dictionnaire arabe, a fait l'essai : le compte était bon. Son caractère obligatoire vient de la Sunna, et non d'un verset du Coran.",
    aqwal: [
      { auteur: "Avis répandu de l'école (al-Ḥaṭṭāb)", avis: "Elle est obligatoire, et la preuve en est la Sunna.", statut: "mashhur" },
      { auteur: "Certains compagnons de Mālik (par Abū ʿUmar, cité par al-Mawwāq)", avis: "Elle est une sunna, sans être obligatoire ; Abū ʿUmar juge cet avis faible.", statut: "shadh" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "Une demi-mesure suffit, si l'on donne du blé.", statut: "qawl" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Celui qui ne peut donner qu'une partie de la mesure donne cette partie.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : un sâʿ, « أَرْبَعَ حَفَنَاتٍ مُتَوَسِّطَةٍ » (al-Dardīr), quatre doubles poignées moyennes ; ou une partie, « إنْ لَمْ يَقْدِرْ عَلَى الصَّاعِ ».",
    tarjih_hattab: "Tu as une mesure pour toi, et une partie de mesure pour un proche que tu fais vivre : al-Ḥaṭṭāb retient que tu dois donner aussi cette partie.",
    tanbihat: [
      "Une seule mesure, et plusieurs proches à charge : pour qui la donner ? Al-Ḥaṭṭāb n'a trouvé aucun texte. Il propose de suivre l'ordre dans lequel on doit les nourrir.",
      "On ne combat pas les gens d'un pays qui refuseraient de la donner (Ibn Yūnus)."
    ],
    divergences: [
      "« Ou une partie » : pour al-Ḥaṭṭāb et al-Dardīr, la phrase vise celui qui n'a pas assez, et aussi l'esclave de plusieurs maîtres (droit ancien, fiche 06e). D'autres commentateurs n'y voient que l'un des deux cas."
    ],
    exemple: "Hélène et Bachir ont trois jeunes enfants. Ils sont cinq : ils doivent cinq mesures. Bachir prend du blé et compte quatre doubles poignées par personne, soit vingt en tout. Leur voisine, qui vit seule, n'a que la moitié d'une mesure à donner : elle donne cette moitié.",
    erreurs_frequentes: [
      "Donner une seule mesure pour toute la famille.",
      "Ne rien donner parce que l'on n'a pas la mesure entière.",
      "Compter une poignée d'une seule main : il s'agit des deux mains réunies."
    ],
    termes: [
      { ar: "زَكَاةُ الْفِطْرِ", translit: "zakâtou l-fitr", def: "Zakât de la fin du ramadan : une mesure de nourriture pour chaque personne." },
      { ar: "صَاع", translit: "sâʿ", def: "Mesure de capacité (quatre mudd), dont le Prophète se servait pour son ghousl." },
      { ar: "مُدّ", translit: "moudd", def: "Mesure de volume : ce que contiennent deux mains réunies, de taille moyenne, ni fermées ni étalées." }
    ],
    quiz: [
      { q: "Quelle quantité donne-t-on par personne ?", choix: ["Un sâʿ", "Un quarantième de son argent", "Cinq wasq", "Un dixième de ce que l'on possède"], bonne: 0, explication: "« فَوُجِدَ أَرْبَعَ حَفَنَاتٍ مُتَوَسِّطَةٍ » (al-Dardīr) : c'est la mesure du sâʿ." },
      { q: "Tu n'as pas de mesure. Comment compter un sâʿ ?", choix: ["Dix fois deux mains réunies", "Quatre poignées d'une seule main", "Quatre fois ce que contiennent deux mains réunies", "Un grand sac"], bonne: 2, explication: "« مِلْءُ الْيَدَيْنِ الْمُتَوَسِّطَتَيْنِ لَا مَقْبُوضَتَيْنِ وَلَا مَبْسُوطَتَيْنِ » (al-Dasūqī)." },
      { q: "Quel est son but, selon al-Ḥaṭṭāb ?", choix: ["Payer les frais de la mosquée", "Remercier ses voisins", "Remplacer un jour de jeûne oublié", "Que les pauvres n'aient pas à mendier le jour de la fête"], bonne: 3, explication: "« الرِّفْقُ بِالْفُقَرَاءِ فِي إغْنَائِهِمْ عَنْ السُّؤَالِ يَوْمَ الْفِطْرِ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : une fois sa famille nourrie, Idriss n'a que la moitié d'un sâʿ. Que fait-il ?", choix: ["Il ne donne rien", "Il donne cette moitié", "Il attend l'année suivante", "Il jeûne un jour de plus"], bonne: 1, explication: "« مَنْ قَدَرَ عَلَى بَعْضِ الزَّكَاةِ أَخْرَجَهُ عَلَى ظَاهِرِ الْمَذْهَبِ » (Sanad, par al-ʿAdawī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "364-366" },
    alertes: [
      "Texte : al-Dardīr (21604/503) porte « كُلُّ مُدٍّ رِطْلٌ بِالْبَغْدَادِيِّ » ; il manque « وَثُلُثٌ » : le moudd pèse un ratl et un tiers, selon al-Ḥaṭṭāb et al-Kharashī, et selon le calcul d'al-Dasūqī (n° 1811).",
      "Le hadith de l'appel public : al-Dardīr et ʿUlaysh écrivent « dans les rues de Médine » ; al-Dasūqī corrige, « de La Mecque », comme chez al-Ḥaṭṭāb (n° 1812).",
      "Texte : un passage d'ar-Rajrājī (Mawāhib, 569/915) donne quatre doubles poignées pour le moudd ; il faut comprendre « pour le sâʿ », comme chez ad-Dāwūdī, juste après (569/916), al-Dardīr et al-Mawwāq (n° 1815).",
      "Les textes donnent une mesure de volume, et non un poids en kilos : le poids change selon l'aliment.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 504–505 (Shamela 21604, pages 503–504) ; témoins : al-Kharashī et al-ʿAdawī (91/581–582) ; al-Mawwāq (21611/959–960) ; ʿUlaysh (21614/623–624)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-08-02",
    kitab: "zak", bab: "01", fasl: "08", ordre: 2,
    titre: "Si l'on possède plus que la nourriture du jour, pour soi et pour les siens",
    titre_ar: "عَنْهُ فَضَلَ عَنْ قُوتِهِ وَقُوتِ عِيَالِهِ",
    objectif: "Savoir qui doit donner la zakât al-fitr.",
    matn: "عَنْهُ فَضَلَ عَنْ قُوتِهِ وَقُوتِ عِيَالِهِ",
    regle_pratique: "Tu dois la zakât al-fitr si, le jour de la fête, il te reste une mesure de nourriture une fois que toi et ceux que tu fais vivre avez de quoi manger ce jour-là. Pas besoin d'être riche.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Celui à qui il ne reste rien, et qui ne trouve personne pour lui prêter, ne doit rien."
    },
    explication: "Pour la zakât de l'argent, il faut atteindre un minimum et le garder une année. Ici, rien de tel. La question est toute simple : as-tu de quoi nourrir ta maison aujourd'hui ? Reste-t-il une mesure ? Alors tu donnes. Même si tu ne sais pas ce que tu mangeras la semaine prochaine. C'est ce qui rend cette zakât si particulière : des gens modestes la donnent, et peuvent en recevoir le même jour. Al-Dasūqī le dit d'ailleurs : si le pauvre à qui tu l'as remise te la donne à son tour, c'est valable. Le mot قُوت (qoût) désigne la nourriture qui fait vivre, et عِيَال (ʿiyâl), ceux que tu dois nourrir.",
    aqwal: [
      { auteur: "Avis répandu, celui d'al-Jallāb (at-Tawḍīḥ, par al-Ḥaṭṭāb)", avis: "Elle est due dès qu'il reste une mesure après la nourriture du jour, pour soi et les siens.", statut: "mashhur" },
      { auteur: "ʿAbd al-Wahhāb (par al-Mawwāq)", avis: "Elle est due si la donner ne nuit pas à ses moyens de vivre et n'affame personne chez soi.", statut: "qawl" },
      { auteur: "Avis rapporté sans attribution (par Ibn ʿArafa, cité par al-Ḥaṭṭāb)", avis: "Elle est due si l'on possède quinze jours de nourriture.", statut: "qawl" },
      { auteur: "Avis rapporté sans attribution (par Ibn al-Ḥājib, cité par al-Ḥaṭṭāb)", avis: "Elle est due par celui qui n'a pas le droit de la recevoir.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَضَلَ » ce jour-là, « وَلَوْ خَشِيَ الْجُوعَ بَعْدَهُ » (al-Dardīr) : même si l'on craint la faim les jours suivants.",
    tarjih_hattab: null,
    tanbihat: [
      "Il n'est pas nécessaire de posséder le minimum de la zakât : l'école est unanime là-dessus (al-Lakhmī).",
      "Al-Ḥaṭṭāb en tire une conséquence, « à méditer » : avoir seulement un logement ou des livres dont on a besoin ne dispense pas. Il l'oppose à l'avis des hanafites."
    ],
    divergences: [
      "Mālik a eu deux avis sur celui qui ne possédait qu'un esclave (droit ancien) : il doit la donner, ou il ne doit rien."
    ],
    exemple: "Le matin de la fête, Farida a de quoi nourrir ses deux enfants pour la journée, et deux kilos de riz en plus dans le placard. Elle est loin d'être riche, et la fin du mois l'inquiète. Elle donne pourtant ce qu'elle peut de ce riz. À midi, une voisine lui apporte une mesure de blé : elle a le droit de l'accepter.",
    erreurs_frequentes: [
      "Croire qu'il faut être riche, ou devoir la zakât de l'argent, pour devoir celle-ci.",
      "Se dispenser parce que l'on a peur pour la semaine suivante."
    ],
    termes: [
      { ar: "قُوت", translit: "qoût", def: "Nourriture de base : ce dont on vit." },
      { ar: "عِيَال", translit: "ʿiyâl", def: "Les siens : les personnes que l'on doit faire vivre." },
      { ar: "نِصَاب", translit: "nisâb", def: "Quantité à partir de laquelle une règle s'applique ; pour la zakât, celle qui la rend obligatoire." }
    ],
    quiz: [
      { q: "Que faut-il posséder pour devoir la zakât al-fitr ?", choix: ["Une mesure en plus de la nourriture du jour", "Le minimum de la zakât de l'argent", "Une maison", "Un mois de salaire"], bonne: 0, explication: "« فِي ذَلِكَ الْيَوْمِ » (al-Dardīr) : on regarde ce qui reste ce jour-là." },
      { q: "Il te reste une mesure aujourd'hui, mais tu crains de manquer demain. Dois-tu la donner ?", choix: ["Non", "Seulement la moitié", "Seulement si tu es seul", "Oui"], bonne: 3, explication: "« وَلَوْ خَشِيَ الْجُوعَ بَعْدَهُ » (al-Dardīr)." },
      { q: "Faut-il posséder le nisâb, le minimum de la zakât ?", choix: ["Oui, en or", "Oui, en nourriture", "Non", "Oui"], bonne: 2, explication: "« فِي أَنَّهُ لَيْسَ مِنْ شَرْطِ الْغَنَاءِ أَنْ يَمْلِكَ نِصَابًا » (al-Lakhmī, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : le jour de la fête, Joseph a juste assez pour nourrir sa famille, et personne ne peut lui prêter. Que doit-il ?", choix: ["Une mesure, à donner le mois suivant", "Rien", "Une mesure par personne", "Une mesure"], bonne: 1, explication: "« لَا يَفْضُلُ عَنْ قُوتِهِ ذَلِكَ الْيَوْمَ صَاعٌ وَلَا وَجَدَ مَنْ يُسَلِّفُهُ » (al-Jawāhir, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "366" },
    alertes: [
      "Le « ص » de Mawāhib porte « فَضْلٌ » ; lire « فَضَلَ », « qui reste » (n° 1803).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 505 (Shamela 21604, page 504) ; témoins : al-Kharashī et al-ʿAdawī (91/582) ; al-Mawwāq (21611/960–961) ; ʿUlaysh (21614/624)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-08-03",
    kitab: "zak", bab: "01", fasl: "08", ordre: 3,
    titre: "Même en empruntant, si l'on espère pouvoir rembourser",
    titre_ar: "وَإِنْ بِتَسَلُّفٍ",
    objectif: "Savoir s'il faut emprunter pour donner la zakât al-fitr.",
    matn: "وَإِنْ بِتَسَلُّفٍ",
    regle_pratique: "Tu n'as rien de trop le jour de la fête, mais quelqu'un peut te prêter et tu penses pouvoir rembourser : emprunte et donne. Si personne ne te prête, tu ne dois rien, même si tu deviens riche plus tard.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Si l'on n'a rien et que personne ne prête, elle n'est pas due et ne se rattrape pas."
    },
    explication: "Ton salaire tombe dans cinq jours, et la fête est demain. Le placard est vide, mais ton frère peut t'avancer un sac de riz. Tu le prends, tu donnes, tu rembourseras. C'est l'avis de Mālik dans la Mudawwana, et le plus répandu. Tous ne sont pas d'accord. Ibn al-Mawwāz s'inquiète : et si tu ne peux jamais rembourser ? Une dette que l'on porte jusqu'au bout, c'est un grand tort. Abū al-Ḥasan règle la question : on n'est tenu d'emprunter que si l'on espère pouvoir rendre. Et si tu as déjà des dettes ? Al-Dardīr raisonne ainsi : puisqu'on doit parfois s'endetter pour cette zakât, une ancienne dette ne peut pas en dispenser.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Ḥaṭṭāb)", avis: "Celui qui est dans le besoin la donne s'il trouve un prêteur ; sinon il ne la doit pas.", statut: "mashhur" },
      { auteur: "Ibn al-Mawwāz et Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "Il n'est pas obligé d'emprunter : il risque de garder cette dette toute sa vie.", statut: "qawl" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Emprunter est recommandé.", statut: "qawl" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Avoir des dettes n'en dispense pas.", statut: "qawl" },
      { auteur: "ʿAbd al-Wahhāb (par al-Ḥaṭṭāb)", avis: "Avoir des dettes en dispense.", statut: "qawl" }
    ],
    muatamad: "Confirmé : on emprunte si l'on espère pouvoir rendre, « يَرْجُو الْقُدْرَةَ عَلَى وَفَائِهِ » ; et une dette plus ancienne n'en dispense pas, « وَهُوَ الْمَذْهَبُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Une dette dispense-t-elle ? Abū al-Ḥasan parle de deux avis répandus. Al-Ḥaṭṭāb les rapporte sans choisir.",
      "Ibn al-Qaṣṣār conseille de dire au prêteur que c'est pour la zakât al-fitr."
    ],
    divergences: [
      "Al-ʿAdawī : si le prêteur sait que c'est pour cette zakât et accepte quand même, on emprunte, même sans grand espoir de rembourser."
    ],
    exemple: "La veille de la fête, Nabil n'a plus que le repas du lendemain. Il sera payé dans une semaine. Il demande deux mesures de blé à son collègue, pour sa femme et lui, et les rend après la paie. Son cousin est sans travail depuis longtemps, et ne voit pas comment il rembourserait : il n'a pas à emprunter.",
    erreurs_frequentes: [
      "S'endetter alors que l'on sait que l'on ne pourra pas rendre.",
      "Se croire dispensé parce que l'on rembourse un crédit."
    ],
    termes: [
      { ar: "قَرْض", translit: "qard", def: "Prêt : remettre une chose à quelqu'un, à charge d'en rendre l'équivalent." },
      { ar: "دَيْن", translit: "dayn", def: "Dette : ce que l'on doit à quelqu'un." }
    ],
    quiz: [
      { q: "Tu n'as rien de trop, mais tu peux emprunter et rembourser bientôt. Que dit l'avis répandu ?", choix: ["Tu demandes au pauvre de patienter", "Tu ne donnes rien", "Tu attends d'avoir l'argent", "Tu empruntes et tu donnes"], bonne: 3, explication: "« وَيُؤَدِّيهَا الْمُحْتَاجُ إنْ وَجَدَ مَنْ يُسَلِّفُهُ » (al-Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "À quelle condition doit-on emprunter ?", choix: ["Si l'on espère pouvoir rembourser", "Si l'on a des enfants", "Si le prêteur est riche", "Si la somme est petite"], bonne: 0, explication: "« إنَّمَا يَلْزَمُهُ أَنْ يَتَسَلَّفَ إذَا كَانَ يَرْتَجِي وُجُودَ الْقَضَاءِ » (al-Ḥaṭṭāb)." },
      { q: "Tu as déjà une dette envers quelqu'un. Cela te dispense-t-il, selon al-Dardīr ?", choix: ["Oui", "Oui, pour la moitié", "Non", "Oui, si elle est ancienne"], bonne: 2, explication: "« فَالدَّيْنُ السَّابِقُ عَلَيْهَا أَوْلَى أَنْ لَا يُسْقِطَهَا، وَهُوَ الْمَذْهَبُ » (al-Dardīr)." },
      { q: "Mise en situation : il y a trois ans, Lucie n'avait rien et personne n'a pu lui prêter. Elle gagne bien sa vie aujourd'hui. Doit-elle rattraper cette année-là ?", choix: ["Non", "Oui, mais en argent", "Oui, trois fois", "Oui, en entier"], bonne: 0, explication: "« فَإِنْ لَمْ يَجِدْ لَمْ يَلْزَمْهُ » (al-Mudawwana, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "366-367" },
    alertes: [
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 505 (Shamela 21604, page 504) ; témoins : al-Kharashī et al-ʿAdawī (91/582) ; al-Mawwāq (21611/961–962) ; ʿUlaysh (21614/624)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-08-04",
    kitab: "zak", bab: "01", fasl: "08", ordre: 4,
    titre: "Due au coucher du soleil, la veille de la fête, ou à l'aube ? Les savants divergent",
    titre_ar: "وَهَلْ بِأَوَّلِ لَيْلَةِ الْعِيدِ أَوْ بِفَجْرِهِ خِلَافٌ",
    objectif: "Savoir à quel instant la zakât al-fitr devient due.",
    matn: "وَهَلْ بِأَوَّلِ لَيْلَةِ الْعِيدِ أَوْ بِفَجْرِهِ خِلَافٌ",
    regle_pratique: "Elle devient due la veille de la fête au coucher du soleil, selon un avis, ou à l'aube de la fête, selon un autre. Les deux sont répandus. Cela ne change rien pour presque tout le monde : seulement pour une naissance, un décès ou un mariage survenus cette nuit-là.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Le dernier jour du ramadan, le soleil se couche : on rompt le jeûne pour la dernière fois. Est-ce là que naît l'obligation ? Oui, dit un avis de Mālik : c'est « la rupture » qui donne son nom à cette zakât. Non, dit un autre avis, transmis lui aussi de Mālik : la vraie rupture, c'est le lendemain à l'aube, quand on entre dans un jour où l'on ne jeûne pas. Khalīl écrit خِلَاف (khilâf) : chez lui, ce mot signale deux avis également répandus. Où est la différence ? Prends un bébé né à minuit. Au coucher du soleil, il n'était pas là ; à l'aube, il est là. Selon le premier avis, on ne doit rien pour lui ; selon le second, on doit une mesure. S'il était né la veille à midi, on la devrait à coup sûr.",
    aqwal: [
      { auteur: "Mālik, transmis par Ashhab ; Ibn al-Qāsim dans la Mudawwana (par al-Mawwāq)", avis: "Elle est due au coucher du soleil, la veille de la fête.", statut: "mashhur" },
      { auteur: "Mālik, transmis par Ibn al-Qāsim (par al-Mawwāq) ; al-Abharī", avis: "Elle est due à l'aube de la fête.", statut: "mashhur" },
      { auteur: "Ibn Rushd (par al-Mawwāq) ; Ibn al-ʿArabī (par al-Ḥaṭṭāb)", avis: "Le second avis est le plus clair, ou le plus juste.", statut: "qawl" },
      { auteur: "Ibn al-Jahm (par al-Ḥaṭṭāb)", avis: "Elle est due au lever du soleil.", statut: "shadh" },
      { auteur: "Ibn al-Mājishūn (par al-Ḥaṭṭāb)", avis: "L'obligation s'étend du coucher du soleil jusqu'au milieu du jour de la fête.", statut: "qawl" }
    ],
    muatamad: "Non tranché : al-Dardīr cite les deux avis et explique leurs effets, sans choisir. Al-Dasūqī indique que chacun a été déclaré répandu, et que le second a été jugé juste par Ibn Rushd et Ibn al-ʿArabī.",
    tarjih_hattab: null,
    tanbihat: [
      "À quoi sert cette question ? À savoir qui doit la donner quand quelqu'un naît, meurt, se marie, divorce ou entre dans l'islam cette nuit-là.",
      "Un cinquième avis, sans nom, étend l'obligation jusqu'au coucher du soleil du jour de la fête."
    ],
    divergences: [
      "Né ou devenu musulman avant le coucher du soleil : on la doit, tous sont d'accord. Après l'aube : on ne la doit pas, tous sont d'accord (al-Kharashī). Le désaccord porte sur la nuit seule."
    ],
    exemple: "La fille de Claire et Yanis naît à deux heures du matin, la nuit de la fête. Selon le premier avis, ils ne doivent rien pour elle ; selon le second, une mesure. Leur voisin est mort cette même nuit, à dix heures du soir. Selon le premier avis, on prend une mesure sur ses biens ; selon le second, non.",
    erreurs_frequentes: [
      "Confondre cet instant avec le meilleur moment pour la donner (fiche 07).",
      "Croire que l'un des deux avis est une erreur."
    ],
    termes: [
      { ar: "خِلَاف", translit: "khilâf", def: "Divergence. Chez Khalīl, en fin de question : des savants de même rang ont déclaré mashhūr des avis différents." }
    ],
    quiz: [
      { q: "Quels sont les deux moments discutés ?", choix: ["Le premier et le dernier jour du ramadan", "Midi, ou le milieu de l'après-midi", "La veille, ou une semaine après", "Le coucher du soleil la veille, ou l'aube de la fête"], bonne: 3, explication: "« بِأَوَّلِ لَيْلَةِ الْعِيدِ أَوْ بِفَجْرِهِ » (Khalīl)." },
      { q: "Un enfant naît la veille de la fête, à midi. Doit-on la zakât al-fitr pour lui ?", choix: ["Oui, tous sont d'accord", "Les savants divergent", "Seulement s'il pèse assez", "Non, tous sont d'accord"], bonne: 0, explication: "« وَإِنْ وُلِدَ أَوْ أَسْلَمَ قَبْلَ الْغُرُوبِ وَجَبَتْ اتِّفَاقًا » (al-Kharashī)." },
      { q: "Un homme devient musulman le matin de la fête, après l'aube. La doit-il ?", choix: ["Oui, tous sont d'accord", "Oui, deux fois", "Les savants divergent", "Non, tous sont d'accord"], bonne: 3, explication: "« وَمِثْلُ مَنْ ذَكَرَ مَنْ وُلِدَ أَوْ أَسْلَمَ بَعْدَ الْفَجْرِ فَلَا تَجِبُ اتِّفَاقًا » (al-Dasūqī)." },
      { q: "Mise en situation : un homme meurt la nuit de la fête, trois heures après le coucher du soleil. Selon l'avis du coucher du soleil, que fait-on ?", choix: ["On la donne deux fois", "On la donne sur ses biens", "On ne donne rien", "On jeûne à sa place"], bonne: 1, explication: "« فَلَوْ مَاتَ بَعْدَ ذَلِكَ أُخْرِجَتْ عَنْهُ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "367-368" },
    alertes: [
      "Texte : al-Mawwāq porte « أَوْ الْفَجْرِ » ; même sens (n° 1810).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 505 (Shamela 21604, page 504) ; témoins : al-Kharashī et al-ʿAdawī (91/582–583) ; al-Mawwāq (21611/962) ; ʿUlaysh (21614/624)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-08-05",
    kitab: "zak", bab: "01", fasl: "08", ordre: 5,
    titre: "On la donne dans l'aliment principal du pays, parmi neuf aliments",
    titre_ar: "مِنْ أَغْلَبِ الْقُوتِ مِنْ مُعَشَّرٍ أَوْ أَقِطٍ غَيْرَ عَلَسٍ",
    objectif: "Savoir quel aliment donner.",
    matn: "مِنْ أَغْلَبِ الْقُوتِ مِنْ مُعَشَّرٍ أَوْ أَقِطٍ غَيْرَ عَلَسٍ",
    regle_pratique: "Donne l'aliment dont les gens de ton pays se nourrissent le plus, parmi neuf : blé, orge, une céréale proche de l'orge, sorgho, millet, riz, dattes, raisins secs, ou lait caillé séché. C'est le pays qui compte, et non tes goûts.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Selon la Mudawwana, donner de l'argent ou de la farine à la place ne suffit pas."
    },
    explication: "On ne donne pas au pauvre une rareté : on lui donne ce que tout le monde mange. À Médine, au temps de Mālik, c'étaient les dattes. En Égypte, le blé. Khalīl parle d'abord des céréales et des fruits, puis de l'أَقِط (aqit), un lait caillé dont on a retiré le beurre et que l'on fait sécher. Cela fait neuf aliments en tout. Une autre céréale, l'épeautre, n'y est pas : Ibn Ḥabīb l'ajoutait, l'école ne le suit pas. Quel moment de l'année regarde-t-on ? Al-Ḥaṭṭāb préfère le ramadan : c'est ce mois que cette zakât vient purifier. Il écarte l'idée de regarder le jour de la fête, puisque ce jour-là, dit-il, presque personne ne mange comme d'habitude.",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Ḥaṭṭāb)", avis: "On la donne dans l'un des neuf aliments, celui dont le pays se nourrit le plus.", statut: "non_precise" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "L'épeautre s'y ajoute.", statut: "qawl" },
      { auteur: "Ashhab (par al-Ḥaṭṭāb)", avis: "Seulement les six premiers : blé, orge, soult, raisins secs, dattes et lait caillé séché.", statut: "qawl" },
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Donner de l'argent ne suffit pas.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim, transmis par ʿĪsā (par al-Mawwāq)", avis: "Si quelqu'un l'a fait, cela suffit.", statut: "qawl" }
    ],
    muatamad: "Confirmé : l'aliment principal du pays, « مِنْ غَيْرِ نَظَرٍ لِقُوتِ الْمُخْرِجِ » (al-Dasūqī), sans regarder ce que mange celui qui donne. Si plusieurs des neuf sont mangés autant, on choisit (al-Dardīr).",
    tarjih_hattab: "Quel moment compte ? Al-Ḥaṭṭāb retient le ramadan, et non toute l'année ni le jour de la fête : « وَالظَّاهِرُ مَا قَالَهُ ابْنُ عَرَفَةَ ».",
    tanbihat: [
      "Deux ou trois aliments mangés autant dans le pays : al-Ḥaṭṭāb n'a pas trouvé de texte ; il lui semble que chacun donne de ce qu'il mange.",
      "La farine : la Mudawwana la refuse. Ibn Ḥabīb l'accepte, si l'on ajoute ce que le grain aurait donné en plus une fois moulu ; de même pour le pain."
    ],
    divergences: [
      "Le moment qui compte : al-Kharashī dit toute l'année ; le Majmūʿ, cité par al-Dasūqī, le moment où l'on donne.",
      "La farine : al-Dasūqī note que la Mudawwana, à première vue, la refuse, mais que les citations d'al-Mawwāq penchent pour l'accepter, avec le supplément.",
      "Quand plusieurs aliments conviennent, le blé est le meilleur (al-Kharashī, Sanad)."
    ],
    exemple: "Dans un pays où l'on mange surtout du riz, Mounir préfère les pâtes et n'achète jamais de riz. Pour la zakât al-fitr, il en achète quand même : quatre doubles poignées par personne. Son voisin veut donner de l'argent à la place. Selon la Mudawwana, cela ne suffit pas ; Ibn al-Qāsim dit que, si c'est fait, cela suffit.",
    erreurs_frequentes: [
      "Donner ce que l'on préfère, sans regarder ce que mange le pays.",
      "Donner un aliment de luxe, dont le pays ne se nourrit pas.",
      "Présenter l'argent comme la règle de l'école : la Mudawwana dit le contraire."
    ],
    termes: [
      { ar: "قُوت", translit: "qoût", def: "Nourriture de base : ce dont on vit." },
      { ar: "أَقِط", translit: "aqit", def: "Lait caillé dont on a retiré le beurre, et que l'on fait sécher." },
      { ar: "سُلْت", translit: "soult", def: "Céréale entre l'orge et le blé, dont le grain n'a pas d'enveloppe." },
      { ar: "عَلَس", translit: "ʿalas", def: "Céréale au grain long, qui ressemble au blé et que l'on garde dans son enveloppe." },
      { ar: "مُعَشَّر", translit: "mouʿachchar", def: "Récolte dont la zakât est le dixième, ou la moitié du dixième." }
    ],
    quiz: [
      { q: "Quel aliment donne-t-on ?", choix: ["Le plus cher du marché", "Toujours des dattes", "Celui dont le pays se nourrit le plus, parmi neuf", "Celui que l'on préfère"], bonne: 2, explication: "« وَيُخْرِجُ ذَلِكَ أَهْلُ كُلِّ بَلَدٍ مِنْ جُلِّ عَيْشِهِمْ » (al-Mudawwana, par al-Ḥaṭṭāb)." },
      { q: "Que dit la Mudawwana de celui qui donne de l'argent à la place ?", choix: ["C'est obligatoire en ville", "Cela ne suffit pas", "Elle n'en parle pas", "C'est la meilleure façon"], bonne: 1, explication: "« لَا يُجْزِئُهُ أَنْ يَدْفَعَ فِي الْفِطْرَةِ ثَمَنًا » (Mālik, par al-Mawwāq) ; Ibn al-Qāsim : « فَإِنْ فَعَلَ أَجْزَأَهُ »." },
      { q: "Pour savoir ce que mange le pays, quelle période al-Ḥaṭṭāb regarde-t-il ?", choix: ["Le jour de la fête", "L'été", "Le ramadan", "Le premier jour de l'année"], bonne: 2, explication: "« وَالظَّاهِرُ مَا قَالَهُ ابْنُ عَرَفَةَ » (al-Ḥaṭṭāb)." },
      { q: "Dans un pays, on mange autant de blé que de dattes. Que dit al-Dardīr ?", choix: ["On choisit l'un des deux", "On donne une mesure de chaque", "On donne de l'orge", "On ne donne rien"], bonne: 0, explication: "« خُيِّرَ فِي الْإِخْرَاجِ مِنْ أَيُّهَا شَاءَ » (al-Dardīr)." },
      { q: "Mise en situation : Awa vit dans un pays où l'on mange du riz. Elle suit un régime et ne mange que de l'orge. Que donne-t-elle, en principe ?", choix: ["Un repas au restaurant", "Du riz", "De l'orge", "Ce qui coûte le moins"], bonne: 1, explication: "« مِنْ غَيْرِ نَظَرٍ لِقُوتِ الْمُخْرِجِ » (al-Dasūqī) ; pour une nourriture meilleure ou moins bonne, voir les fiches 08 et 15." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "367-370" },
    alertes: [
      "Donner une valeur pour la zakât des biens est une autre question : voir la fiche zak-01-07-36b.",
      "Les textes ne parlent pas des aliments préparés d'aujourd'hui, comme les pâtes ou la semoule en paquet.",
      "Texte : l'avis d'Ashhab, dans Mawāhib (569/918), porte « مِنْ السُّنَّةِ » ; lire « مِنْ السِّتَّةِ », « des six premiers », d'après la suite du passage (n° 1813). Pour la farine (569/920), « بِزَيْفِهِ » ; lire « بِرَيْعِهِ », comme chez al-Dasūqī et al-Mawwāq (n° 1814).",
      "« غَيْرَ عَلَسٍ » ou « غَيْرِ عَلَسٍ » selon les textes ; même sens (n° 1804).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 505–506 (Shamela 21604, pages 504–505) ; témoins : al-Kharashī et al-ʿAdawī (91/583) ; al-Mawwāq (21611/961–964) ; ʿUlaysh (21614/624–625)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-08-05b",
    kitab: "zak", bab: "01", fasl: "08", ordre: 5,
    titre: "Sauf si l'on s'y nourrit d'autre chose",
    titre_ar: "إلَّا أَنْ يُقْتَاتَ غَيْرُهُ",
    objectif: "Savoir quoi donner quand le pays mange autre chose.",
    matn: "إلَّا أَنْ يُقْتَاتَ غَيْرُهُ",
    regle_pratique: "Si les gens de ton pays ne se nourrissent que d'un autre aliment, comme les lentilles, la viande ou le lait, donne de cet aliment.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Un peuple d'éleveurs vit de lait et de viande. Va-t-on lui demander du blé ? Ce serait lui rendre la vie impossible, dit le Tawḍīḥ. On donne donc de ce que l'on mange. Mais attention à un détail, qui a fait discuter les savants. Imagine un pays où l'on ne mange que des pois chiches, alors que l'on trouve de l'orge au marché. Al-Ḥaṭṭāb répond : il faut donner l'orge, puisqu'elle existe et fait partie des neuf. Ar-Rammāṣī, un savant plus tardif, a relu la Mudawwana et répond : non, les pois chiches suffisent, puisque c'est la seule nourriture des gens. Al-Dardīr lui donne raison. Reste à mesurer de la viande : on la pèse, dit-il. D'autres préfèrent donner de quoi faire un déjeuner et un dîner.",
    aqwal: [
      { auteur: "Ibn al-Qāsim, al-Mudawwana (par al-Ḥaṭṭāb)", avis: "Si c'est la nourriture d'un peuple, il peut la donner, et cela suffit.", statut: "mashhur" },
      { auteur: "Muḥammad (par Ibn Nājī, cité par al-Ḥaṭṭāb)", avis: "Les légumes secs ne suffisent pas, même si c'est la nourriture du peuple.", statut: "qawl" },
      { auteur: "Ash-Shabībī (par al-Ḥaṭṭāb)", avis: "Pour la viande ou le lait, on donne ce qui nourrit autant qu'une mesure de grain.", statut: "qawl" },
      { auteur: "Al-Burzulī (par al-Ḥaṭṭāb)", avis: "On mesure la viande et le lait comme le blé.", statut: "qawl" }
    ],
    muatamad: "Différent d'al-Ḥaṭṭāb : « فَلَا يُعَوَّلُ عَلَى مَا فِي الْحَطَّابِ وَمَنْ تَبِعَهُ » (al-Dardīr). On donne ce dont on se nourrit, même si l'un des neuf aliments se trouve dans le pays.",
    tarjih_hattab: "Al-Ḥaṭṭāb comprend l'école ainsi : on ne donne un autre aliment que si aucun des neuf n'existe dans le pays. Pour la viande et le lait, il juge clair l'avis d'ash-Shabībī.",
    tanbihat: [],
    divergences: [
      "Al-Dasūqī et ʿUlaysh précisent : l'autre aliment doit être la seule nourriture du pays. S'il est seulement le plus courant, à côté de l'un des neuf, on donne l'un des neuf.",
      "La viande : al-Dardīr la pèse, soit cinq ratl et un tiers (al-Dasūqī). Al-Dasūqī note que d'autres ont jugé plus juste l'avis d'ash-Shabībī."
    ],
    exemple: "Dans un village de montagne, on vit toute l'année de fèves. Au marché, un marchand vend un peu d'orge, que personne n'achète. Pour al-Dardīr, les villageois donnent des fèves. Pour al-Ḥaṭṭāb, ils devraient donner de l'orge.",
    erreurs_frequentes: [
      "Appliquer cette exception dans un pays où l'on mange surtout du blé ou du riz.",
      "Donner de la viande parce qu'elle vaut plus cher que le grain."
    ],
    termes: [
      { ar: "قُوت", translit: "qoût", def: "Nourriture de base : ce dont on vit." },
      { ar: "قَطَانِيّ", translit: "qatânî", def: "Les sept légumes secs soumis à la zakât : pois chiches, fèves, doliques, lentilles, lupin, gesses et pois." },
      { ar: "رِطْل", translit: "ratl", def: "Unité de poids ; celui de Bagdad vaut cent vingt-huit dirhams. On dit aussi « ritl »." }
    ],
    quiz: [
      { q: "Un pays ne se nourrit que de lentilles. Que donne-t-on ?", choix: ["Du blé, à acheter ailleurs", "Rien", "Des lentilles", "De l'or"], bonne: 2, explication: "« إذَا كَانَ ذَلِكَ عَيْشُ قَوْمٍ فَلَا بَأْسَ بِهِ أَنْ يُؤَدُّوا مِنْ ذَلِكَ » (Ibn al-Qāsim, par al-Ḥaṭṭāb)." },
      { q: "Pourquoi ne pas imposer le blé à ceux qui n'en mangent pas ?", choix: ["Les pauvres n'aiment pas le blé", "Ce serait leur rendre la vie trop difficile", "Le blé est interdit aux éleveurs", "Le blé ne se garde pas"], bonne: 1, explication: "« لِأَنَّ فِي تَكْلِيفِهِ غَيْرَ قُوتِهِ حَرَجًا عَلَيْهِ » (at-Tawḍīḥ, par al-Ḥaṭṭāb)." },
      { q: "On ne mange que des fèves, mais on trouve un peu d'orge dans le pays. Que dit al-Dardīr ?", choix: ["On ne donne rien", "On donne les deux", "On doit donner de l'orge", "On peut donner des fèves"], bonne: 3, explication: "« أَخْرَجَ مِمَّا اُقْتِيتَ وَلَوْ وُجِدَتْ التِّسْعَةُ أَوْ بَعْضُهَا » (al-Dardīr)." },
      { q: "Mise en situation : une famille d'éleveurs ne vit que de viande et de lait. Selon ash-Shabībī, quelle quantité donne-t-elle par personne ?", choix: ["De quoi nourrir quelqu'un autant qu'une mesure de grain", "Une bête entière", "Un seul verre de lait", "Un dixième du troupeau"], bonne: 0, explication: "« مَا يُغَدِّي وَيُعَشِّي » (al-Dasūqī) : de quoi déjeuner et dîner." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "368-369" },
    alertes: [
      "Le « ص » de Mawāhib porte « يَقْتَاتَ غَيْرَهُ » ; même sens (n° 1804).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 505–506 (Shamela 21604, pages 504–505) ; témoins : al-Kharashī et al-ʿAdawī (91/583) ; al-Mawwāq (21611/963) ; ʿUlaysh (21614/625)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-310 */
]);
