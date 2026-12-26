/* Données — Kitāb al-Zakāt, bāb 01 (zak-01) : « بَابٌ تَجِبُ زَكَاةُ نِصَابِ النَّعَمِ » — partie 11 — v1.1
   Source : Mawāhib al-Jalīl, al-Ḥaṭṭāb, éd. Dār al-Fikr, 3e éd., 1412 H / 1992, tome 2 (shamela.ws/book/569).
   Croisement : al-Sharḥ al-kabīr d'al-Dardīr et Ḥāshiyat al-Dasūqī (shamela.ws/book/21604), tome 1.
   Cette partie : suite du faṣl zak-01-07 (à qui l'on donne la zakât, et comment on la donne).
   v1.0 : unité 305 — zak-01-07-30 à -33, l'intention, le lieu, l'envoi au loin, la zakât donnée trop tôt (Mawāhib, t. 2,
          p. 356–359 ; al-Dardīr / al-Dasūqī, t. 1, p. 500–501) (2026-12-26) ; n° 1796 à 1798 ; témoins : al-Kharashī et
          al-ʿAdawī (91/576–578), al-Mawwāq (21611/947–952), ʿUlaysh (21614/617–618).
   v1.1 : unité 306 — zak-01-07-34 à -38, ce qui ne suffit pas, la contrainte, l'envoi au loin, la zakât donnée en avance
          (Mawāhib, t. 2, p. 359–362 ; al-Dardīr / al-Dasūqī, t. 1, p. 501–502) (2026-12-26) ; n° 1799, 1800 ; témoins :
          al-Kharashī et al-ʿAdawī (91/577–579), al-Mawwāq (21611/952–955), ʿUlaysh (21614/618–620). */
App.data.ajouterFiches([
  /* Unité 305 — zak-01-07-30 à -33 : l'intention, le lieu, l'envoi au loin, la zakât donnée trop tôt */
  {
    id: "zak-01-07-30",
    kitab: "zak", bab: "01", fasl: "07", ordre: 30,
    titre: "L'intention de donner la zakât est obligatoire",
    titre_ar: "وَوَجَبَ نِيَّتُهَا",
    objectif: "Savoir quand et comment former l'intention de donner sa zakât.",
    matn: "وَوَجَبَ نِيَّتُهَا",
    regle_pratique: "Tu dois avoir l'intention de donner ta zakât, soit quand tu mets la somme de côté, soit quand tu la remets. Sans cette intention, même par oubli ou par ignorance, tu n'es pas quitte.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "Sans intention, par oubli ou par ignorance, la zakât ne compte pas ; former l'intention après avoir donné ne sert à rien (al-Dardīr, al-Dasūqī)."
    },
    explication: "De l'argent passe de ta main à celle d'un pauvre. Est-ce un cadeau, une aumône, le remboursement d'une dette ? Vu de l'extérieur, le geste est le même. C'est la نِيَّة (niyya), l'intention, qui en fait une zakât. Deux moments conviennent : quand tu mets la somme de côté, ou quand tu la donnes. Si tu l'as formée au premier, tu n'as plus à y penser au second. Rien de compliqué : tu comptes ton argent, tu prélèves ce qui est dû, et si l'on te demandait ce que tu fais, tu répondrais « c'est ma zakât ». Cela suffit. Les savants appellent cela نِيَّةٌ حُكْمِيَّةٌ (niyyatoun houkmiyya), une intention présente sans qu'on y pense. Et le pauvre, faut-il lui dire que c'est de la zakât ? Non. C'est même déconseillé, pour ne pas le blesser.",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "L'intention est obligatoire au moment où l'on donne la zakât.", statut: "mashhur" },
      { auteur: "Certains savants de l'école (par al-Qarāfī)", avis: "L'intention n'est pas nécessaire : la zakât ressemble à une dette que l'on rembourse.", statut: "qawl" },
      { auteur: "Sanad (par al-Ḥaṭṭāb)", avis: "Celui qui a mis sa zakât de côté avec l'intention n'a pas besoin de la renouveler en la remettant.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Si l'autorité prend la zakât de force, le plus clair est que la personne est quitte.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنْ لَمْ يَنْوِ وَلَوْ جَهْلًا أَوْ نِسْيَانًا لَمْ يُجْزِهِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Quelqu'un donne la zakât à ta place, sans te le dire. Al-Qarāfī raisonne par comparaison avec le sacrifice : si c'est un ami proche, qui fait d'habitude ce genre de chose pour toi, tu es quitte ; sinon, tu ne l'es pas, car il manque ton intention.",
      "Tu donnes tous tes biens en aumône. Si tu voulais que ta zakât soit dedans, tu es quitte. Si tu n'y as pas pensé, tu ne l'es pas (Sanad).",
      "Le tuteur forme l'intention à la place de l'enfant ou de la personne qui a perdu la raison (al-Kharashī)."
    ],
    divergences: [
      "Al-Kharashī cite un savant, Karīm ad-Dīn, pour qui la zakât compte même si l'on a oublié l'intention ; il invite à y réfléchir. Al-Dardīr dit clairement le contraire."
    ],
    exemple: "Chaque année, Malik offre 50 euros à un voisin pauvre. Cette fois, il les lui remet par habitude. Le soir, il se dit : « Et si c'était ma zakât ? » Trop tard : l'intention vient après le don. Le lendemain, il compte ce qu'il doit, 300 euros, et les met dans une enveloppe pour sa zakât. Quand il la remettra, il n'aura plus à y penser.",
    erreurs_frequentes: [
      "Décider après coup qu'une aumône déjà donnée était de la zakât.",
      "Se dire que l'argent qu'on nous a volé comptera comme zakât : al-Dasūqī dit que cette intention ne sert à rien.",
      "Croire que le pauvre doit savoir que c'est de la zakât."
    ],
    termes: [
      { ar: "نِيَّة", translit: "niyya", def: "Intention : volonté de faire un acte d'adoration ; elle n'est pas exigée pour ôter l'impureté." },
      { ar: "نِيَّةٌ حُكْمِيَّةٌ", translit: "niyyatoun houkmiyya", def: "Intention « de règle » : celle à laquelle on ne pense plus, mais que la Loi tient pour toujours présente." }
    ],
    quiz: [
      { q: "À quel moment peut-on former l'intention ?", choix: ["Quand on met la somme de côté ou quand on la donne", "Seulement au moment de la donner", "Seulement devant un témoin", "N'importe quand dans l'année qui suit"], bonne: 0, explication: "« إذَا نَوَى عِنْدَ عَزْلِهَا كَفَاهُ عَنْ النِّيَّةِ عِنْدَ دَفْعِهَا » (al-Dasūqī)." },
      { q: "Tu as oublié de former l'intention. Es-tu quitte, selon al-Dardīr ?", choix: ["Oui, l'oubli est excusé", "Oui, si la somme est exacte", "Non", "Oui, si le pauvre te remercie"], bonne: 2, explication: "« فَإِنْ لَمْ يَنْوِ وَلَوْ جَهْلًا أَوْ نِسْيَانًا لَمْ يُجْزِهِ » (al-Dardīr)." },
      { q: "Faut-il annoncer au pauvre que c'est de la zakât ?", choix: ["Oui, sinon elle ne compte pas", "Oui, mais par écrit", "Oui, c'est obligatoire", "Non, c'est même déconseillé"], bonne: 3, explication: "« يُكْرَهُ إعْلَامُهُ لِمَا فِيهِ مِنْ كَسْرِ قَلْبِ الْفَقِيرِ » (al-Laqānī, par al-Dardīr)." },
      { q: "Tu comptes ton argent et tu prélèves la part due, sans te dire « c'est ma zakât ». Si l'on te le demandait, tu le dirais. Est-ce suffisant ?", choix: ["Non, il faut recommencer", "Non, il faut le dire à voix haute", "Oui", "Oui, mais pour la moitié"], bonne: 2, explication: "« لَوْ سُئِلَ مَا يَفْعَلُ لَأَجَابَ أَنَّ هَذَا زَكَاةُ مَالٍ أَجْزَأَهُ » (al-Dasūqī)." },
      { q: "Mise en situation : on vole 200 euros à Samia. Elle décide que ce sera sa zakât. Que lui dit-on ?", choix: ["Elle n'a plus rien à donner cette année", "Cela compte si le voleur est pauvre", "Cela compte, puisqu'elle a l'intention", "Cela ne compte pas, elle doit toujours sa zakât"], bonne: 3, explication: "« إذَا نَوَى رَبُّ مَالٍ بِمَا يُسْرَقُ مِنْهُ الزَّكَاةَ لَمْ تُفِدْهُ هَذِهِ النِّيَّةُ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "356-357" },
    alertes: [
      "Texte : al-Dasūqī (21604/499) porte « وَالنِّيَّةُ الْحَكِيمَةُ كَافِيَةٌ » ; il faut lire « الْحُكْمِيَّةُ », comme deux lignes plus loin et chez ʿUlaysh (n° 1796).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 500 (Shamela 21604, page 499) ; témoins : al-Kharashī et al-ʿAdawī (91/576) ; al-Mawwāq (21611/947–948) ; ʿUlaysh (21614/617)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-31",
    kitab: "zak", bab: "01", fasl: "07", ordre: 31,
    titre: "On la distribue là où elle est due, ou tout près",
    titre_ar: "وَتَفْرِقَتُهَا بِمَوْضِعِ الْوُجُوبِ أَوْ قُرْبِهِ",
    objectif: "Savoir où distribuer sa zakât, et quand.",
    matn: "وَتَفْرِقَتُهَا بِمَوْضِعِ الْوُجُوبِ أَوْ قُرْبِهِ",
    regle_pratique: "Donne ta zakât sans attendre, là où elle est due ou tout près. Pour une récolte ou un troupeau, c'est l'endroit où ils se trouvent ; pour l'argent et les marchandises, c'est l'endroit où tu es.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Envoyée au loin, elle est jugée selon les besoins des gens qui la reçoivent : voir la fiche 31b, puis les fiches 34 et 37b."
    },
    explication: "La zakât est d'abord pour les voisins. Le blé pousse ici, les pauvres d'ici le voient pousser : c'est à eux qu'il revient. Pour l'argent, on regarde où se trouve son propriétaire. « Tout près » a un sens précis : tout ce qui est en deçà de مَسَافَةُ الْقَصْرِ (masâfatou l-qasr), la distance à partir de laquelle un voyageur raccourcit sa prière. Dans ce rayon, tout compte comme un seul lieu : tu peux porter ta zakât au village voisin, même s'il y a des pauvres dans ta rue. Al-Ḥaṭṭāb donne l'exemple d'un champ à quelques milles de la ville : on peut porter la récolte aux pauvres de la ville. Et l'on n'attend pas. Garder la somme chez soi pour en donner un peu à chaque visiteur n'est pas permis, dit al-Dasūqī.",
    aqwal: [
      { auteur: "Al-Ḥaṭṭāb", avis: "La zakât doit être distribuée là où elle est due, ou tout près.", statut: "non_precise" },
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "L'usage est que la zakât ne quitte pas l'endroit où on l'a prélevée, sauf s'il en reste.", statut: "non_precise" },
      { auteur: "Saḥnūn (par al-Mawwāq)", avis: "Ce qui est plus proche que la distance de voyage compte comme le même lieu.", statut: "non_precise" },
      { auteur: "Avis rapporté sans attribution (par al-Dasūqī)", avis: "Pour l'argent, c'est l'endroit où il se trouve qui compte, et non celui de son propriétaire.", statut: "qawl" }
    ],
    muatamad: "Confirmé : c'est obligatoire, sans attendre. « لِأَنَّهُ فِي حُكْمِ مَوْضِعِ الْوُجُوبِ » (al-Dardīr) : ce qui est tout près suit la même règle.",
    tarjih_hattab: null,
    tanbihat: [
      "Des gens viennent d'arriver dans la ville : peuvent-ils recevoir ? As-Suyūrī dit non : les gens du pays d'abord. La plupart des maîtres d'al-Burzulī disaient oui. Il conclut qu'on leur donne dans tous les cas : ou bien ils sont devenus des habitants, ou bien ce sont des voyageurs, et le Coran donne un droit aux uns comme aux autres."
    ],
    divergences: [
      "Al-Mawwāq cite une parole plus souple de Mālik : on peut envoyer une part de sa zakât jusqu'en Irak, mais il préfère que l'on favorise les gens dans le besoin autour de soi."
    ],
    exemple: "Nora habite Lyon. Ses marchandises sont dans un entrepôt à Marseille. Elle regarde où elle se trouve, elle : c'est à Lyon qu'elle distribue, ou dans une commune voisine. Son oncle a un verger dans la Drôme : pour ses olives, c'est le verger qui compte. Aucun des deux ne garde la somme six mois dans un tiroir.",
    erreurs_frequentes: [
      "Garder sa zakât chez soi et la distribuer au compte-gouttes.",
      "Croire que l'on doit se limiter à sa rue ou à son quartier.",
      "Pour une récolte, regarder où l'on habite au lieu de regarder où est le champ."
    ],
    termes: [
      { ar: "مَسَافَةُ الْقَصْرِ", translit: "masâfatou l-qasr", def: "Distance à partir de laquelle un voyageur peut raccourcir sa prière." },
      { ar: "مُسْتَحِقّ", translit: "moustahiqq", def: "Ici, celui qui a droit à la zakât." }
    ],
    quiz: [
      { q: "Pour l'argent, quel endroit compte, selon al-Dardīr ?", choix: ["La plus grande ville du pays", "La Mecque", "Celui où se trouve son propriétaire", "Celui où il est né"], bonne: 2, explication: "« مَوْضِعُ الْمَالِكِ » (al-Dardīr)." },
      { q: "Que veut dire « tout près » ?", choix: ["À une heure de cheval", "Dans la même rue", "Dans le même pays", "Plus proche que la distance où l'on raccourcit la prière"], bonne: 3, explication: "« وَهُوَ مَا دُونَ مَسَافَةِ الْقَصْرِ » (al-Dardīr)." },
      { q: "Peut-on garder sa zakât chez soi pour en donner un peu à chaque pauvre qui passe ?", choix: ["Oui, c'est recommandé", "Non", "Oui, pendant un an", "Oui, si la somme est grande"], bonne: 1, explication: "« وَأَمَّا بَقَاؤُهَا عِنْدَهُ وَكُلُّ مَا يَأْتِيهِ أَحَدٌ يُعْطِيهِ مِنْهَا فَلَا يَجُوزُ » (al-Dasūqī)." },
      { q: "Mise en situation : Hassan récolte du blé dans un champ, à quelques kilomètres de la ville où il habite. Peut-il donner la zakât de ce blé aux pauvres de la ville ?", choix: ["Oui, c'est tout près", "Non, sauf avec un juge", "Non, seulement au pied du champ", "Oui, mais il devra recommencer"], bonne: 0, explication: "« فَإِنَّهُ يَجُوزُ لَهُ أَنْ يَحْمِلَهُ إلَى فُقَرَاءِ الْحَاضِرَةِ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "357-358" },
    alertes: [
      "Texte : dans la question des nouveaux venus, Mawāhib (569/907) porte « وَالْمُخْتَارُ لَا يُعْطَى ». Le sens demande « الْمُجْتَازُ », celui qui ne fait que passer ; lecture proposée, sans témoin (n° 1797).",
      "Les textes parlent du trésor public et des transports de leur temps. Ils ne disent rien des États, des associations ni des virements d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 500 (Shamela 21604, page 499) ; témoins : al-Kharashī et al-ʿAdawī (91/577) ; al-Mawwāq (21611/949, 952) ; ʿUlaysh (21614/617)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-31b",
    kitab: "zak", bab: "01", fasl: "07", ordre: 31,
    titre: "Sauf si l'on est plus pauvre ailleurs : on y envoie la plus grande part",
    titre_ar: "إلَّا لِأَعْدَمَ فَأَكْثَرُهَا لَهُ",
    objectif: "Savoir quand on peut envoyer sa zakât au loin.",
    matn: "إلَّا لِأَعْدَمَ فَأَكْثَرُهَا لَهُ",
    regle_pratique: "Si les gens sont plus pauvres ailleurs, même loin, envoie-leur la plus grande part de ta zakât et donne le reste sur place. Si tu donnes tout ici, ou tout là-bas, tu es quitte quand même.",
    qualification: {
      hukm: "mandub",
      nature: "autre",
      effet_si_omis: "Tout distribuer sur place, ou tout envoyer aux plus pauvres : dans les deux cas, on est quitte (al-Dardīr)."
    },
    explication: "La règle de la fiche 31 a une exception, et elle est belle. Une sécheresse frappe une région lointaine. Ici, on est pauvre ; là-bas, on a faim. Que faire ? Mālik dit : si l'on y envoie l'essentiel de la zakât, « je trouve cela bien, car les musulmans se soutiennent entre eux quand le besoin les frappe ». L'essentiel, mais pas tout : une petite part reste pour les pauvres d'ici. Et si plusieurs régions sont dans la misère, on commence par la plus proche. Est-ce un devoir ? Al-Dardīr dit oui. Al-Dasūqī trouve plus juste l'avis d'al-ʿAjmāwī : c'est recommandé, comme de favoriser le plus démuni (fiche 20).",
    aqwal: [
      { auteur: "Mālik, al-Mudawwana (par al-Mawwāq)", avis: "Quand le besoin frappe une région, y envoyer l'essentiel de la zakât est une bonne chose.", statut: "non_precise" },
      { auteur: "Al-Dardīr", avis: "Envoyer la plus grande part aux plus pauvres est obligatoire.", statut: "qawl" },
      { auteur: "Al-ʿAjmāwī (par al-Dasūqī)", avis: "C'est recommandé.", statut: "rajih" }
    ],
    muatamad: "Confirmé pour l'envoi : « فَأَكْثَرُهَا يُنْقَلُ لَهُ ». Al-Dardīr le dit obligatoire ; al-Dasūqī et ʿUlaysh retiennent la recommandation : « فَيُنْدَبُ نَقْلُ أَكْثَرِهَا لَهُمْ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Obligatoire selon al-Dardīr et al-Kharashī ; recommandé selon al-ʿAjmāwī, al-Dasūqī et ʿUlaysh. Al-ʿAdawī note que la Mudawwana semble en faire une obligation."
    ],
    exemple: "Salma doit 900 euros de zakât. Dans sa ville, quelques familles ont du mal à finir le mois. Dans une région éloignée, une inondation a tout emporté. Elle y envoie 600 euros et en donne 300 autour d'elle. Son frère a tout donné sur place : il est quitte lui aussi.",
    erreurs_frequentes: [
      "Tout envoyer au loin en oubliant les pauvres d'à côté.",
      "Croire qu'une zakât envoyée au loin ne compte jamais.",
      "Envoyer sa zakât au loin par simple préférence, quand on n'y est pas plus pauvre qu'ici."
    ],
    termes: [
      { ar: "مُسْتَحِقّ", translit: "moustahiqq", def: "Ici, celui qui a droit à la zakât." },
      { ar: "إِيثَار", translit: "îthâr", def: "Préférence : donner plus à l'un qu'à l'autre, parce qu'il en a davantage besoin." }
    ],
    quiz: [
      { q: "Quand envoie-t-on la plus grande part de sa zakât au loin ?", choix: ["Quand le transport est gratuit", "Quand on y est plus pauvre qu'ici", "Quand on veut voyager", "Quand on y a de la famille"], bonne: 1, explication: "« فَيُنْقَلُ إلَيْهِمْ جُلُّ تِلْكَ الصَّدَقَةِ رَأَيْت ذَلِكَ صَوَابًا » (Mālik, par al-Mawwāq), à propos d'une région frappée par le besoin." },
      { q: "Que devient la petite part qui reste ?", choix: ["On la donne sur place", "On la garde pour soi", "On la jette", "On l'ajoute à celle de l'an prochain"], bonne: 0, explication: "« أَنَّهُ لَا بُدَّ مِنْ تَفْرِقَةِ الْأَقَلِّ بِمَوْضِعِ الْوُجُوبِ » (al-Kharashī)." },
      { q: "Quelle raison Mālik donne-t-il ?", choix: ["Les voyageurs coûtent moins cher", "Les pauvres du lieu sont trop nombreux", "L'argent doit circuler", "Les musulmans se soutiennent quand le besoin les frappe"], bonne: 3, explication: "« لِأَنَّ الْمُسْلِمِينَ أُسْوَةٌ فِيمَا بَيْنَهُمْ إذَا نَزَلَتْ الْحَاجَةُ » (Mālik, par al-Mawwāq)." },
      { q: "Mise en situation : Adel a envoyé toute sa zakât à des gens plus pauvres, très loin, et n'a rien donné sur place. Doit-il recommencer ?", choix: ["Oui, en entier", "Non, il est quitte", "Oui, s'il l'a fait exprès", "Oui, pour la moitié"], bonne: 1, explication: "« فَإِنْ نَقَلَهَا كُلَّهَا لَهُ أَوْ فَرَّقَ الْكُلَّ مَوْضِعَ الْوُجُوبِ أَجْزَأَتْ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "357-358" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : la fiche suit al-Dardīr, al-Dasūqī et les témoins.",
      "Les textes parlent du trésor public et des transports de leur temps. Ils ne disent rien des États, des associations ni des virements d'aujourd'hui.",
      "Muʿtamad : al-Dardīr et al-Dasūqī s'accordent sur l'envoi, mais non sur son statut. Le champ « qualification » suit al-Dasūqī et ʿUlaysh.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 500–501 (Shamela 21604, pages 499–500) ; témoins : al-Kharashī et al-ʿAdawī (91/577) ; al-Mawwāq (21611/949) ; ʿUlaysh (21614/617)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-31c",
    kitab: "zak", bab: "01", fasl: "07", ordre: 31,
    titre: "Le transport est payé par le trésor public ; sinon on vend sur place et l'on rachète là-bas",
    titre_ar: "بِأُجْرَةٍ مِنْ الْفَيْءِ وَإِلَّا بِيعَتْ وَاشْتُرِيَ مِثْلُهَا",
    objectif: "Savoir qui paie le transport d'une zakât en nature.",
    matn: "بِأُجْرَةٍ مِنْ الْفَيْءِ وَإِلَّا بِيعَتْ وَاشْتُرِيَ مِثْلُهَا",
    regle_pratique: "Règle liée aux récoltes et aux troupeaux. Le transport vers les plus pauvres est payé par le trésor public, et non pris sur la zakât. Sinon, on vend la zakât sur place et l'on rachète la même chose là-bas.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Quarante sacs de blé, et des affamés à dix jours de route. Qui paie les chameaux ? Khalīl nomme la caisse commune qu'il appelle al-fay' ; al-Kharashī explique : c'est بَيْتُ الْمَالِ (baytou l-mâl), le trésor public. Celui qui donne n'a rien à payer, et l'on ne prend rien sur la part des pauvres. La caisse est vide ? On vend le blé ici, on voyage léger, et l'on rachète du blé là-bas. Pas forcément autant de sacs : le prix change d'un pays à l'autre. On rachète la même sorte de bien, du blé pour du blé, du bétail pour du bétail. S'il n'y a rien à acheter sur place, on distribue l'argent. Al-ʿAdawī résume l'esprit de la règle : on choisit ce qui est le meilleur pour les pauvres.",
    aqwal: [
      { auteur: "Mālik, transmis par Ibn al-Qāsim (par al-Mawwāq)", avis: "On loue le transport aux frais du trésor public, ou bien l'on vend.", statut: "non_precise" },
      { auteur: "Ibn al-Qāsim (par Ibn Rushd, cité par al-Mawwāq)", avis: "On vend et l'on rachète là-bas ; on ne loue que si le calcul le montre préférable.", statut: "qawl" },
      { auteur: "Mālik, transmis par Ibn Wahb et Muṭarrif (par al-Mawwāq)", avis: "On loue le transport aux frais du trésor public.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « وَإِلَّا فَرَّقَ الثَّمَنَ عَلَيْهِمْ كَالْعَيْنِ » (al-Dardīr) : si l'on ne peut pas racheter, on partage le prix entre eux, comme on le fait pour l'or et l'argent.",
    tarjih_hattab: null,
    tanbihat: [
      "Pour un lieu tout proche, le transport se paie sur la zakât elle-même (al-Dasūqī).",
      "Si la zakât ou son prix se perd en route, celui qui l'a donnée n'a pas à la remplacer (al-Dasūqī)."
    ],
    divergences: [
      "S'il n'y a pas de trésor public, Ibn Rushd dit que tous permettent de payer le transport sur la zakât, quand cela vaut mieux que de la vendre. Al-Dardīr ne donne que la vente."
    ],
    exemple: "Autrefois, un village doit envoyer vingt sacs d'orge à une région affamée. Le trésor public n'a rien. On vend l'orge au marché, et un homme sûr part avec l'argent. Là-bas, l'orge est chère : il n'en rachète que quinze sacs, et les distribue. C'est accepté.",
    erreurs_frequentes: [
      "Prendre le prix d'un long transport sur la part des pauvres, quand le trésor public peut payer.",
      "Croire qu'il faut racheter exactement la même quantité."
    ],
    termes: [
      { ar: "بَيْتُ الْمَالِ", translit: "baytou l-mâl", def: "Le trésor public de la communauté musulmane." },
      { ar: "أُجْرَة", translit: "oujra", def: "Salaire, rémunération d'un travail fixée par un contrat de louage." }
    ],
    quiz: [
      { q: "Qui paie le transport vers une région éloignée ?", choix: ["Le trésor public", "Celui qui donne la zakât", "Le conducteur", "Les pauvres qui la reçoivent"], bonne: 0, explication: "« مِنْ بَيْتِ الْمَالِ لَا مِنْ عِنْدِ مُخْرِجِهَا » (al-Kharashī)." },
      { q: "On a vendu du blé sur place. Que rachète-t-on là-bas ?", choix: ["Ce que le vendeur préfère", "Du blé", "Des vêtements", "Des moutons"], bonne: 1, explication: "« فَيُشْتَرَى بِثَمَنِ الطَّعَامِ طَعَامٌ، وَبِثَمَنِ الْمَاشِيَةِ مَاشِيَةٌ » (ʿUlaysh)." },
      { q: "Avec le prix de vingt sacs, on n'en rachète que quinze. Est-ce accepté ?", choix: ["Non, il en faut vingt", "Oui, mais le donneur ajoute cinq sacs", "Non, on rend l'argent", "Oui, c'est la sorte de bien qui compte, pas la quantité"], bonne: 3, explication: "« أَيْ فِي الْجِنْسِيَّةِ لَا فِي الْقَدْرِ » (al-Dasūqī)." },
      { q: "Mise en situation : autrefois, l'argent de la vente est perdu en route, sans faute de personne. Celui qui avait donné la zakât doit-il la redonner ?", choix: ["Oui, l'année suivante", "Non", "Oui, en entier", "Oui, la moitié"], bonne: 1, explication: "« وَلَا ضَمَانَ عَلَى الْمُخْرِجِ إذَا ضَاعَ الثَّمَنُ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "357-358" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : la fiche suit al-Dardīr, al-Dasūqī et les témoins.",
      "Les textes parlent du trésor public et des transports de leur temps. Ils ne disent rien des États, des associations ni des virements d'aujourd'hui.",
      "Les textes ne disent pas qui paie les frais quand on envoie de l'argent : al-Dardīr limite cette règle aux récoltes et au bétail.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 501 (Shamela 21604, page 500) ; témoins : al-Kharashī et al-ʿAdawī (91/577) ; al-Mawwāq (21611/949) ; ʿUlaysh (21614/617–618)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-32",
    kitab: "zak", bab: "01", fasl: "07", ordre: 32,
    titre: "De même quand il n'y a sur place personne à qui la donner",
    titre_ar: "كَعَدَمِ مُسْتَحِقٍّ",
    objectif: "Savoir quoi faire quand personne, sur place, n'a droit à la zakât.",
    matn: "كَعَدَمِ مُسْتَحِقٍّ",
    regle_pratique: "S'il n'y a personne à qui donner ta zakât, ni sur place ni tout près, envoie-la en entier là où quelqu'un y a droit, même loin.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Imagine un village prospère, où personne ne manque de rien. La zakât ne disparaît pas pour autant. Elle part, et cette fois en entier, puisqu'il n'y a personne à servir ici. Vers où ? Le pays le plus proche où se trouve un مُسْتَحِقّ (moustahiqq), quelqu'un qui y a droit. Le transport suit la règle de la fiche 31c. S'il y a quelques pauvres et qu'il reste de la zakât une fois qu'ils sont servis, on envoie ce reste. Al-Ḥaṭṭāb pousse la question jusqu'au bout. À la fin des temps, l'argent débordera et plus personne n'en voudra. La zakât sera-t-elle encore due ? Ibn ʿArafa répond oui.",
    aqwal: [
      { auteur: "Ibn ʿArafa (par al-Mawwāq)", avis: "S'il n'y a personne sur place, ou s'il en reste, on l'envoie au lieu le plus proche.", statut: "non_precise" },
      { auteur: "Ibn ʿArafa (par al-Ubbī, cité par al-Ḥaṭṭāb)", avis: "Même si plus personne n'acceptait d'argent, la zakât resterait due.", statut: "non_precise" },
      { auteur: "Al-Ubbī (par al-Ḥaṭṭāb)", avis: "Dans ce cas, il se peut que la zakât ne soit plus due, car elle est faite pour soulager les faibles.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « فَإِنَّهَا تُنْقَلُ كُلُّهَا وُجُوبًا لِمَحَلٍّ فِيهِ مُسْتَحِقٌّ وَلَوْ عَلَى مَسَافَةِ الْقَصْرِ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb ne commente pas la règle elle-même, qu'il trouve claire. Il s'attarde sur la fin des temps, quand l'argent débordera."
    ],
    divergences: [],
    exemple: "Dans la petite commune d'Ilyas, il cherche et ne trouve personne qui ait droit à la zakât. Il cherche dans les communes voisines : personne non plus. Il envoie donc ses 700 euros en entier dans la ville la plus proche où des familles en ont besoin, même si elle est à deux heures de route.",
    erreurs_frequentes: [
      "Garder sa zakât parce qu'on ne connaît aucun pauvre autour de soi.",
      "La donner à quelqu'un qui n'y a pas droit, faute de mieux."
    ],
    termes: [
      { ar: "مُسْتَحِقّ", translit: "moustahiqq", def: "Ici, celui qui a droit à la zakât." },
      { ar: "مَسَافَةُ الْقَصْرِ", translit: "masâfatou l-qasr", def: "Distance à partir de laquelle un voyageur peut raccourcir sa prière." }
    ],
    quiz: [
      { q: "Il n'y a personne à qui donner sur place ni tout près. Que fait-on de la zakât ?", choix: ["On n'est plus obligé de la donner", "On la garde", "On l'envoie en entier là où quelqu'un y a droit", "On en envoie seulement la moitié"], bonne: 2, explication: "« فَإِنَّهَا تُنْقَلُ كُلُّهَا وُجُوبًا لِمَحَلٍّ فِيهِ مُسْتَحِقٌّ وَلَوْ عَلَى مَسَافَةِ الْقَصْرِ » (al-Dasūqī)." },
      { q: "Vers quel endroit l'envoie-t-on, selon ʿUlaysh ?", choix: ["Le plus proche où quelqu'un y a droit", "Le plus éloigné", "Celui que l'on préfère", "Le plus riche"], bonne: 0, explication: "« إلَى أَقْرَبِ بَلَدٍ فِيهِ مُسْتَحِقٌّ » (ʿUlaysh)." },
      { q: "Plus personne n'accepte d'argent. La zakât est-elle encore due, selon Ibn ʿArafa ?", choix: ["Non", "Seulement pour les plus riches", "Oui", "Seulement sur les récoltes"], bonne: 2, explication: "« إذَا أَفْضَى الْحَالُ فِي الْمَالِ إلَى أَنْ لَا يَقْبَلَهُ أَحَدٌ لَا تَسْقُطُ الزَّكَاةُ » (Ibn ʿArafa, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Leïla ne connaît aucun pauvre dans son village. Elle hésite à garder sa zakât jusqu'à en rencontrer un. Que lui dit-on ?", choix: ["De la garder jusqu'à l'an prochain", "De la dépenser pour elle", "De la donner à un voisin riche", "De chercher tout près, puis de l'envoyer plus loin s'il n'y a personne"], bonne: 3, explication: "« وَأَمَّا بَقَاؤُهَا عِنْدَهُ وَكُلُّ مَا يَأْتِيهِ أَحَدٌ يُعْطِيهِ مِنْهَا فَلَا يَجُوزُ » (al-Dasūqī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "358" },
    alertes: [
      "Les textes parlent du trésor public et des transports de leur temps. Ils ne disent rien des États, des associations ni des virements d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 500–501 (Shamela 21604, pages 499–500) ; témoins : al-Kharashī (91/577) ; al-Mawwāq (21611/949–950) ; ʿUlaysh (21614/618)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-32b",
    kitab: "zak", bab: "01", fasl: "07", ordre: 32,
    titre: "On l'envoie en avance, pour qu'elle arrive au bout de l'année",
    titre_ar: "وَقُدِّمَ لِيَصِلَ عِنْدَ الْحَوْلِ",
    objectif: "Savoir quand faire partir une zakât que l'on envoie au loin.",
    matn: "وَقُدِّمَ لِيَصِلَ عِنْدَ الْحَوْلِ",
    regle_pratique: "Si tu dois envoyer ta zakât au loin, fais-la partir avant la fin de l'année, pour qu'elle arrive juste quand l'année se termine. Cela vaut pour l'argent, et pour le bétail quand aucun collecteur ne passe.",
    qualification: {
      hukm: "wajib",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Ton année, le حَوْل (hawl), se termine dans trois semaines. Le voyage dure trois semaines. Quand pars-tu ? Maintenant. Si tu attends le dernier jour, les pauvres attendront encore trois semaines. Attention à ne pas confondre : ici, on avance le voyage, pas le don. La zakât est remise aux pauvres quand l'année est finie. Donner avant la fin de l'année est une autre question (fiche 38). Al-Bājī n'était pas d'accord : pour lui, rien ne part tant que l'année n'est pas finie. Et la récolte ? La question ne se pose pas : on n'envoie pas un blé qui n'est pas encore formé.",
    aqwal: [
      { auteur: "Ibn al-Mawwāz (par al-Dasūqī)", avis: "On envoie la zakât assez tôt pour qu'elle arrive à la fin de l'année.", statut: "mashhur" },
      { auteur: "Al-Bājī (par al-Dasūqī)", avis: "On ne l'envoie pas avant que l'année soit finie.", statut: "qawl" },
      { auteur: "Al-Laqānī (par al-ʿAdawī)", avis: "L'envoyer à l'avance est permis, sans être obligatoire.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « أَيْ قُدِّمَ الْمَالُ وُجُوبًا قَبْلَ الْحَوْلِ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Quand un collecteur passe pour le bétail, l'année se termine à son arrivée (al-Dardīr) : on ne donne qu'après sa venue."
    ],
    divergences: [
      "Pour les plus pauvres comme pour les gens sans pauvres : ʿUlaysh applique la règle aux deux cas (31b et 32). Al-Dasūqī la cite pour le second : quand il n'y a personne à qui donner sur place."
    ],
    exemple: "L'année de Tarek finit le 30 du mois. Personne autour de lui n'a droit à la zakât, et il doit la faire porter dans une région éloignée. Le trajet prend dix jours. Il confie la somme à un ami le 20 : elle arrive le 30, et elle est distribuée ce jour-là.",
    erreurs_frequentes: [
      "Confondre envoyer en avance et donner en avance.",
      "Attendre la fin de l'année pour commencer à organiser l'envoi."
    ],
    termes: [
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "Quand fait-on partir une zakât que l'on envoie au loin ?", choix: ["Quand on veut", "Un an à l'avance", "Assez tôt pour qu'elle arrive à la fin de l'année", "Un mois après la fin de l'année"], bonne: 2, explication: "« بِحَيْثُ إنَّهَا تَصِلُ إلَى تِلْكَ النَّاحِيَةِ الَّتِي نُقِلَتْ إلَيْهَا فِي آخِرِ حَوْلِهَا » (al-Kharashī)." },
      { q: "Qui voulait attendre la fin de l'année avant de l'envoyer ?", choix: ["Al-Bājī", "Ibn al-Mawwāz", "Al-Kharashī", "Al-Dardīr"], bonne: 0, explication: "« لَا يَنْقُلُ حَتَّى يَتِمَّ الْحَوْلُ » (al-Bājī, par al-Dasūqī)." },
      { q: "Que met-on en avance dans cette règle ?", choix: ["Sa remise aux pauvres", "Le voyage de la zakât", "Le calcul de l'année suivante", "La récolte"], bonne: 1, explication: "« هَذَا تَقْدِيمُ نَقْلٍ » (al-Dasūqī) : c'est le transport que l'on avance." },
      { q: "Mise en situation : ton année finit dans vingt jours et le trajet en prend quinze. Dans combien de jours, au plus tard, la zakât doit-elle partir ?", choix: ["Cinq jours", "Quinze jours", "Trente-cinq jours", "Vingt jours"], bonne: 0, explication: "« أَيْ قُدِّمَ الْمَالُ وُجُوبًا قَبْلَ الْحَوْلِ » (al-Dardīr) : 20 − 15 = 5." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "358" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : la fiche suit al-Dardīr, al-Dasūqī et les témoins.",
      "Le texte d'al-Dardīr porte « عِنْدَ الْحُلُولِ » ; même sens (n° 1768).",
      "Les textes parlent du trésor public et des transports de leur temps. Ils ne disent rien des États, des associations ni des virements d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 501 (Shamela 21604, page 500) ; témoins : al-Kharashī et al-ʿAdawī (91/577) ; al-Mawwāq (21611/950) ; ʿUlaysh (21614/618)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-33",
    kitab: "zak", bab: "01", fasl: "07", ordre: 33,
    titre: "Donner trop tôt pour une récolte, une dette ou une marchandise : il faut recommencer",
    titre_ar: "وَإِنْ قَدَّمَ مُعَشَّرًا أَوْ دَيْنًا أَوْ عَرْضًا قَبْلَ قَبْضِهِ",
    objectif: "Reconnaître trois cas où l'on a donné sa zakât trop tôt.",
    matn: "وَإِنْ قَدَّمَ مُعَشَّرًا أَوْ دَيْنًا أَوْ عَرْضًا قَبْلَ قَبْضِهِ",
    regle_pratique: "Ne donne pas la zakât d'une récolte avant que le grain soit formé ou que le fruit mûrisse, ni celle de l'argent qu'on te doit avant de l'avoir reçu. Sinon, tu devras la donner une seconde fois.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "La zakât donnée trop tôt ne compte pas : on la donne de nouveau, le moment venu."
    },
    explication: "On peut être trop pressé de bien faire. Premier cas : le blé est encore en herbe, et tu donnes déjà sa zakât, prise sur le blé de l'an dernier. Al-Lakhmī explique pourquoi cela ne compte pas : tu paies pour une récolte que tu n'as pas encore, et dont tu ne connais pas la quantité. Il faut attendre l'إِفْرَاك (ifrâk), le moment où le grain est formé. Même quelques jours trop tôt, c'est trop tôt. Deuxième cas : tu as prêté de l'argent, l'année est passée, et tu donnes la zakât avant d'être remboursé. Troisième cas : tu es un مُحْتَكِر (mouhtakir), tu as gardé une marchandise en attendant un bon prix. Tu l'as vendue à crédit, et tu donnes avant d'avoir touché l'argent. Dans les deux derniers cas, la zakât attend que l'argent soit entre tes mains.",
    aqwal: [
      { auteur: "Al-Lakhmī (par al-Ḥaṭṭāb)", avis: "On ne peut pas donner d'avance la zakât des céréales et des fruits.", statut: "non_precise" },
      { auteur: "Al-Mudawwana (par al-Mawwāq)", avis: "La zakât d'un prêt avant d'être remboursé, ou d'une marchandise avant de l'avoir vendue, ne compte pas.", statut: "non_precise" },
      { auteur: "Bahrām (par al-Ḥaṭṭāb)", avis: "« Avant de recevoir » vise les deux : l'argent prêté et le prix de la marchandise.", statut: "non_precise" },
      { auteur: "Mālik, transmis par Ibn Saḥnūn (par al-Ḥaṭṭāb)", avis: "Une fois le grain formé, donner avant la moisson compte ; mais il n'aime pas qu'on le fasse de soi-même.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : pour la récolte, « قَبْلَ وُجُوبِهِ وَلَوْ بِيَسِيرٍ » (al-Dardīr) ; pour le prêt, « وَلَا بُدَّ مِنْ زَكَاتِهِ بَعْدَ قَبْضِهِ » (al-Dasūqī).",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb compte sept cas où la zakât ne suffit pas. Cette fiche en donne trois ; les autres suivent, des fiches 34 à 36b.",
      "Une fois le grain formé, la zakât est due : on peut la donner avant même la moisson."
    ],
    divergences: [
      "Le مُدِير (moudîr), le commerçant qui vend au fil des jours, n'est pas concerné pour l'argent qu'un client solvable lui doit sur une vente : il peut donner un peu en avance (fiche 38). Mais un prêt, ou une dette dont le client ne peut rien payer, suit la règle de cette fiche (al-Dardīr)."
    ],
    exemple: "Farid a prêté 5 000 euros à son cousin. L'année passe. Il donne tout de suite 125 euros de zakât sur cette somme, alors que rien ne lui a été rendu. Deux ans après, son cousin le rembourse. Farid doit donner 125 euros : la première fois ne comptait pas.",
    erreurs_frequentes: [
      "Donner d'avance la zakât d'une récolte, en se disant qu'elle sera bonne.",
      "Payer la zakât d'un prêt avant d'être remboursé et croire que l'on est quitte.",
      "Confondre avec l'argent que l'on possède déjà : pour lui, un peu d'avance est accepté (fiche 38)."
    ],
    termes: [
      { ar: "إِفْرَاك", translit: "ifrâk", def: "Moment où le grain est formé, bon à manger, et n'a plus besoin d'eau." },
      { ar: "مُحْتَكِر", translit: "mouhtakir", def: "Ici, commerçant qui garde sa marchandise en attendant que son prix monte." },
      { ar: "مُدِير", translit: "moudîr", def: "Commerçant qui vend et rachète sans cesse, sans attendre que les prix montent." }
    ],
    quiz: [
      { q: "Pourquoi la zakât d'une récolte donnée avant qu'elle soit formée ne compte-t-elle pas ?", choix: ["Les pauvres n'aiment pas le blé vert", "Le prix du blé est trop bas", "Il faut l'avis d'un juge", "On ne la possède pas encore et l'on ignore sa quantité"], bonne: 3, explication: "« لِأَنَّهَا زَكَاةٌ عَمَّا لَمْ يَمْلِكْ بَعْدُ وَلَا يَدْرِي مَا قَدْرُهُ » (al-Lakhmī, par al-Ḥaṭṭāb)." },
      { q: "Le grain est formé, mais pas encore moissonné ni nettoyé. Tu donnes ta zakât. Compte-t-elle ?", choix: ["Non, sauf pour les dattes", "Oui", "Non", "Oui, mais il faut ajouter un dixième"], bonne: 1, explication: "« وَلَوْ أَخْرَجَهَا بَعْدَ الْإِفْرَاكِ وَقَبْلَ التَّصْفِيَةِ أَجْزَأَتْ » (al-Kharashī)." },
      { q: "Tu as vendu à crédit une marchandise gardée longtemps. Quand donnes-tu la zakât de son prix ?", choix: ["Quand tu as reçu l'argent", "Avant de la vendre", "Le jour où tu signes la vente", "Le jour où tu l'as achetée"], bonne: 0, explication: "« أَنَّ الثَّمَنَ لَا يُزَكَّى حَتَّى يُقْبَضَ » (al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Inès a prêté 2 000 euros. Elle donne la zakât de cette somme avant d'être remboursée. Puis on la rembourse. Que doit-elle faire ?", choix: ["Rien, elle est quitte", "Demander au pauvre de rendre l'argent", "Donner la zakât, car la première ne comptait pas", "Donner la moitié"], bonne: 2, explication: "« مَنْ زَكَّى دَيْنًا قَبْلَ قَبْضِهِ فَإِنَّهُ لَا يُجْزِئُهُ » (al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "358-359" },
    alertes: [
      "Le « ص » de Mawāhib porte « قَبْلَ الْقَبْضِ » ; même sens (n° 1768).",
      "Texte : al-Dardīr et al-Dasūqī (21604/500) portent plusieurs fois « الْمُدَبَّرِ » ; il faut lire « الْمُدِيرِ », le commerçant qui vend au fil des jours, comme chez al-Kharashī (n° 1798).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 501 (Shamela 21604, page 500) ; témoins : al-Kharashī (91/578) ; al-Mawwāq (21611/950–952) ; ʿUlaysh (21614/618)."
    ],
    verification: "verifie"
  },
  /* FIN-UNITE-305 */
  /* Unité 306 — zak-01-07-34 à -38 : ce qui ne suffit pas, la contrainte, l'envoi au loin, la zakât donnée en avance */
  {
    id: "zak-01-07-34",
    kitab: "zak", bab: "01", fasl: "07", ordre: 34,
    titre: "L'envoyer au loin à des gens moins pauvres : selon Khalīl, il faut recommencer",
    titre_ar: "أَوْ نُقِلَتْ لِدُونِهِمْ",
    objectif: "Savoir si l'on peut envoyer sa zakât à des gens qui en ont moins besoin.",
    matn: "أَوْ نُقِلَتْ لِدُونِهِمْ",
    regle_pratique: "N'envoie pas ta zakât au loin à des gens moins pauvres que ceux d'ici : ce n'est pas permis. Selon Khalīl, tu devrais alors la donner de nouveau ; d'autres savants de l'école disent qu'elle compte.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Selon Khalīl et al-Dardīr, la zakât ne compte pas ; selon Ibn Rushd, elle compte."
    },
    explication: "Envoyer sa zakât vers une misère plus grande, c'est bien (fiche 31b). Mais l'inverse ? Tes voisins manquent de tout, et tu envoies ta zakât dans une ville lointaine où l'on vit mieux. Ce n'est pas le bon choix. La question est de savoir si l'on doit payer deux fois. Khalīl répond oui. Al-Mawwāq objecte : d'après Ibn Rushd, la doctrine de l'école est que cela compte, car « la zakât n'appartient pas à des pauvres précis ». Ceux qui l'ont reçue y avaient droit, eux aussi. Al-Bunānī, cité par al-Dasūqī, juge cette objection claire. La règle ne vise que le vrai lointain : dans le voisinage, on donne à qui l'on veut.",
    aqwal: [
      { auteur: "Khalīl, al-Dardīr et al-Kharashī", avis: "La zakât envoyée au loin à des gens moins pauvres ne compte pas.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Selon la doctrine de l'école, elle compte ; donner sur place est seulement préférable.", statut: "non_precise" },
      { auteur: "Al-Bunānī (par al-Dasūqī)", avis: "Dire qu'elle compte est clair, puisqu'elle est allée à des gens qui y ont droit.", statut: "non_precise" }
    ],
    muatamad: "Partagé : al-Dardīr dit « لَمْ يُجْزِهِ », elle ne compte pas ; al-Dasūqī rapporte l'objection d'al-Mawwāq, « بِأَنَّ الْمَذْهَبَ الْإِجْزَاءُ », et l'approbation d'al-Bunānī. Les textes lus ne tranchent pas.",
    tarjih_hattab: null,
    tanbihat: [
      "Où commence le lointain ? Al-Bājī : tout ce qui est plus proche que la distance où l'on raccourcit la prière compte comme une seule ville (par al-Burzulī)."
    ],
    divergences: [
      "Al-Dardīr : ne compte pas. Al-Mawwāq, d'après Ibn Rushd et al-Kāfī : compte. Al-Bunānī et ʿUlaysh trouvent la seconde position claire."
    ],
    exemple: "Dans la ville de Rachid, des familles dorment dehors. Il envoie pourtant ses 800 euros de zakât dans une région lointaine, où les pauvres ont au moins un toit. Il n'aurait pas dû. Doit-il encore 800 euros ? Oui selon Khalīl, non selon Ibn Rushd.",
    erreurs_frequentes: [
      "Envoyer sa zakât au loin par habitude, sans regarder qui en a le plus besoin.",
      "Présenter l'un des deux avis comme le seul de l'école."
    ],
    termes: [
      { ar: "مَسَافَةُ الْقَصْرِ", translit: "masâfatou l-qasr", def: "Distance à partir de laquelle un voyageur peut raccourcir sa prière." },
      { ar: "إِجْزَاء", translit: "ijzâ'", def: "Fait qu'un acte suffit et acquitte de l'obligation, même s'il n'est pas la manière demandée." }
    ],
    quiz: [
      { q: "On envoie sa zakât au loin, à des gens moins pauvres. Que dit Khalīl ?", choix: ["C'est recommandé", "C'est permis", "Il n'en parle pas", "Il faut la donner de nouveau"], bonne: 3, explication: "« فِي الِاحْتِيَاجِ لَمْ يُجْزِهِ » (al-Dardīr), à propos des mots de Khalīl." },
      { q: "Pourquoi Ibn Rushd dit-il qu'elle compte ?", choix: ["L'argent finit toujours par revenir", "Le voyage est une adoration", "Elle n'appartient pas à des pauvres précis", "Les plus riches la méritent aussi"], bonne: 2, explication: "« وَالزَّكَاةُ لَيْسَتْ لِمَسَاكِينَ بِأَعْيَانِهِمْ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "La commune d'à côté est moins pauvre que la tienne. Tu y donnes ta zakât. La règle de cette fiche te vise-t-elle ?", choix: ["Non, elle vise seulement le lointain", "Oui, si tu y vas à pied", "Oui, sauf pour les récoltes", "Oui, toujours"], bonne: 0, explication: "« كُلَّ مَا دُونَ مَا تُقْصَرُ فِيهِ الصَّلَاةُ كَالْبَلَدِ الْوَاحِدِ » (al-Bājī, par al-Ḥaṭṭāb)." },
      { q: "Mise en situation : Souad veut envoyer sa zakât très loin, là où les gens vivent mieux que ses voisins. Que lui conseille-t-on ?", choix: ["De l'envoyer quand même, sans hésiter", "D'en envoyer le double", "De ne pas la donner du tout", "De la donner autour d'elle"], bonne: 3, explication: "« يُرِيدُ فِي الِاسْتِحْسَانِ لَا أَنَّهُ يَجِبُ عَلَيْهِ إعَادَتُهَا » (Ibn Rushd, par al-Mawwāq) : même celui qui dit qu'elle compte préfère qu'on la donne sur place." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "359" },
    alertes: [
      "Titre et règle disent « selon Khalīl » : d'autres savants de l'école soutiennent le contraire.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 501 (Shamela 21604, page 500) ; témoins : al-Kharashī (91/577–578) ; al-Mawwāq (21611/952) ; ʿUlaysh (21614/618)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-35",
    kitab: "zak", bab: "01", fasl: "07", ordre: 35,
    titre: "La donner par erreur à quelqu'un qui n'y a pas droit, sans pouvoir la reprendre : il faut recommencer, sauf pour l'autorité",
    titre_ar: "أَوْ دُفِعَتْ بِاجْتِهَادٍ لِغَيْرِ مُسْتَحِقٍّ وَتَعَذَّرَ رَدُّهَا إلَّا الْإِمَامَ",
    objectif: "Savoir quoi faire si l'on s'est trompé de personne.",
    matn: "أَوْ دُفِعَتْ بِاجْتِهَادٍ لِغَيْرِ مُسْتَحِقٍّ وَتَعَذَّرَ رَدُّهَا إلَّا الْإِمَامَ",
    regle_pratique: "Tu as donné ta zakât à quelqu'un que tu croyais pauvre, et il ne l'était pas : reprends-la. Si tu ne peux pas, donne-la de nouveau. Mais si c'est l'autorité qui s'est trompée en la distribuant, tu es quitte.",
    qualification: {
      hukm: "wajib",
      nature: "shart",
      effet_si_omis: "La zakât donnée soi-même à quelqu'un qui n'y a pas droit ne compte pas, même si l'on s'est trompé de bonne foi."
    },
    explication: "Tu as cherché, tu as posé des questions, tu as jugé de ton mieux : c'est l'اِجْتِهَاد (ijtihâd). Et tu apprends plus tard que l'homme était riche. Première chose à faire : récupérer l'argent. S'il l'a dépensé, il en rend autant, car il a épargné son propre argent. S'il l'a perdu par accident, il ne rembourse que s'il t'avait trompé, en se faisant passer pour pauvre. Tu n'as rien pu reprendre ? Alors tu donnes de nouveau. Pourquoi l'autorité est-elle traitée autrement ? Parce que sa décision a la force d'un jugement, dit al-Dardīr, et que l'on ne revient pas dessus. Mais al-Dasūqī précise : si le riche a encore l'argent, on le lui reprend quand même.",
    aqwal: [
      { auteur: "Khalīl et al-Dardīr", avis: "Celui qui donne lui-même, et se trompe, n'est pas quitte.", statut: "non_precise" },
      { auteur: "Avis rapporté par Abū ʿUmar (par al-Mawwāq)", avis: "Il a cherché de son mieux : il ne doit plus rien.", statut: "qawl" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Si l'argent est encore là, on le reprend. S'ils l'ont dépensé, ils le remboursent.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « رَبُّهَا لَا تُجْزِي مُطْلَقًا » (al-Dardīr) : pour le propriétaire, elle ne compte jamais dans ce cas.",
    tarjih_hattab: null,
    tanbihat: [
      "Le cas inverse : tu donnes à quelqu'un que tu crois riche, et il se révèle pauvre. Ta zakât compte, mais tu n'as pas de récompense, car tu as mal agi (Ibn al-ʿArabī).",
      "Le tuteur d'une orpheline donne la zakât de ses biens à un homme qu'il croit pauvre, et qui est riche : il n'a rien de plus à faire, car on ne lui demandait que de chercher de son mieux (Ibn Rushd)."
    ],
    divergences: [
      "Al-Dardīr distingue trois personnes : le propriétaire, l'autorité, puis le tuteur, qui est quitte seulement si l'on ne peut pas reprendre l'argent. Al-Dasūqī en voit deux : l'autorité suit la même règle que le tuteur."
    ],
    exemple: "Lina donne 300 euros de zakât à un homme qui dit ne plus rien avoir. Une semaine plus tard, elle apprend qu'il possède deux appartements. Elle lui réclame l'argent. Il a disparu. Elle doit encore 300 euros, et les donne cette fois à une famille qu'elle connaît.",
    erreurs_frequentes: [
      "Se dire « j'ai fait de mon mieux » et ne pas chercher à reprendre l'argent.",
      "Donner sans se renseigner, en pensant que l'erreur sera toujours excusée."
    ],
    termes: [
      { ar: "اِجْتِهَاد", translit: "ijtihâd", def: "Effort d'appréciation : rechercher, d'après des indices, le parti le plus probable." },
      { ar: "مُسْتَحِقّ", translit: "moustahiqq", def: "Ici, celui qui a droit à la zakât." }
    ],
    quiz: [
      { q: "Tu apprends que l'homme à qui tu as donné ta zakât est riche. Que fais-tu d'abord ?", choix: ["Tu lui en donnes encore", "Tu la reprends, si c'est possible", "Tu attends l'année suivante", "Tu ne fais rien"], bonne: 1, explication: "« فَإِنْ أَمْكَنَ رَدُّهَا أَخَذَهَا » (al-Dardīr)." },
      { q: "Et si tu ne peux pas la reprendre ?", choix: ["Tu la donnes de nouveau", "Tu en donnes la moitié", "Tu es quitte", "Tu portes plainte, et cela suffit"], bonne: 0, explication: "« رَبُّهَا لَا تُجْزِي مُطْلَقًا » (al-Dardīr)." },
      { q: "Pourquoi est-on quitte quand c'est l'autorité qui s'est trompée ?", choix: ["Elle ne se trompe jamais", "Elle rembourse toujours", "Elle donne plus que les autres", "Sa décision a la force d'un jugement"], bonne: 3, explication: "« لِأَنَّ اجْتِهَادَهُ حُكْمٌ لَا يُتَعَقَّبُ » (al-Dardīr)." },
      { q: "Un homme t'a trompé en se disant pauvre, puis l'argent a brûlé chez lui. Doit-il te le rendre ?", choix: ["Oui, parce qu'il t'a trompé", "Seulement la moitié", "Non, sauf si tu es pauvre", "Non, c'est un accident"], bonne: 0, explication: "« بِأَنْ أَظْهَرَ لَهُ الْفَقْرَ وَالْحُرِّيَّةَ وَالْإِسْلَامَ » (al-Dasūqī) : voilà ce que veut dire tromper." },
      { q: "Mise en situation : Omar donne sa zakât à un homme qu'il croit riche, pour lui plaire. L'homme est en fait pauvre. Qu'en est-il ?", choix: ["Elle ne compte pas", "Il doit la reprendre", "Elle compte, et il est récompensé deux fois", "Elle compte, mais Omar a mal agi"], bonne: 3, explication: "« فَإِنَّهَا تُجْزِئُ وَيَأْثَمُ » (al-ʿAdawī)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "359" },
    alertes: [
      "Texte : al-Mawwāq porte « إلَّا لِلْإِمَامِ » ; lire « إلَّا الْإِمَامَ » (n° 1769).",
      "Les textes parlent des gouvernants de leur temps, qui prélevaient la zakât. Ils ne disent rien des États ni des impôts d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 501–502 (Shamela 21604, pages 500–501) ; témoins : al-Kharashī et al-ʿAdawī (91/578) ; al-Mawwāq (21611/952) ; ʿUlaysh (21614/618–619)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-36",
    kitab: "zak", bab: "01", fasl: "07", ordre: 36,
    titre: "La remettre de son plein gré à un pouvoir qui la détourne : il faut recommencer",
    titre_ar: "أَوْ طَاعَ بِدَفْعِهَا لِجَائِرٍ فِي صَرْفِهَا",
    objectif: "Comprendre la règle quand le pouvoir détourne la zakât.",
    matn: "أَوْ طَاعَ بِدَفْعِهَا لِجَائِرٍ فِي صَرْفِهَا",
    regle_pratique: "Règle liée aux gouvernants qui prélevaient la zakât. Si tu la remets de ton plein gré à un pouvoir connu pour la détourner, et qu'il la détourne, tu n'es pas quitte : tu dois la donner de nouveau.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "La zakât remise de plein gré, puis détournée, ne compte pas."
    },
    explication: "Autrefois, un gouverneur envoyait ses hommes ramasser la zakât. S'il était juste, on la lui remettait. Mais s'il était جَائِر (jâ'ir), injuste, et qu'il gardait l'argent au lieu de le donner aux pauvres ? Le lui apporter soi-même, c'est l'aider dans sa faute. Al-Ḥaṭṭāb, citant le Tawḍīḥ, dit qu'il faut alors nier la devoir et la lui soustraire autant que possible, pour la donner soi-même aux pauvres. Il y a deux injustices, à ne pas confondre. Celui qui la détourne : rien ne compte. Celui qui en prend trop, mais donne tout aux pauvres : la zakât compte. Et si le gouverneur injuste, pour une fois, distribue bien ce que tu lui as remis, tu es quitte.",
    aqwal: [
      { auteur: "At-Tawḍīḥ (par al-Ḥaṭṭāb)", avis: "La remettre au gouvernant qui la détourne ne suffit pas, car c'est l'aider à mal agir.", statut: "non_precise" },
      { auteur: "Al-Lakhmī (par al-Mawwāq)", avis: "Si l'on pouvait la lui cacher et qu'on la lui a remise, on doit la donner de nouveau.", statut: "non_precise" },
      { auteur: "Ibn Rushd (par al-Mawwāq)", avis: "Le plus juste : ce que prennent les gouvernants compte, même s'ils le distribuent mal, car refuser mènerait à la révolte et au désordre.", statut: "qawl" }
    ],
    muatamad: "Confirmé : la zakât ne compte pas si le pouvoir est connu pour son injustice et la détourne vraiment ; « فَإِنْ لَمْ يَجُرْ بِأَنْ دَفَعَهَا لِمُسْتَحِقِّهَا أَجْزَأَتْ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [
      "Le gouvernant qui prend plus que ce qui est dû, mais le distribue bien : on devrait être quitte, même s'il est déconseillé de la lui remettre (at-Tawḍīḥ)."
    ],
    divergences: [
      "Ibn Rushd s'écarte de Khalīl. Pour lui, remettre la zakât aux gouvernants est obligatoire, afin d'éviter la révolte ; et ce qui est obligatoire doit compter."
    ],
    exemple: "Autrefois, le gouverneur d'une province garde la zakât pour bâtir son palais, et tout le monde le sait. Un éleveur lui apporte lui-même trois moutons. Les pauvres n'en voient jamais la couleur : il doit encore trois moutons. Son voisin, lui, avait donné ses bêtes directement aux familles pauvres.",
    erreurs_frequentes: [
      "Confondre celui qui prend trop et celui qui détourne.",
      "Se servir de cette règle pour ne pas donner sa zakât du tout : elle reste due aux pauvres."
    ],
    termes: [
      { ar: "جَائِر", translit: "jâ'ir", def: "Injuste ; ici, un gouvernant qui détourne la zakât ou en prend trop." },
      { ar: "إِجْزَاء", translit: "ijzâ'", def: "Fait qu'un acte suffit et acquitte de l'obligation, même s'il n'est pas la manière demandée." }
    ],
    quiz: [
      { q: "Un pouvoir détourne la zakât. On la lui remet de son plein gré. Est-on quitte, selon Khalīl ?", choix: ["Oui", "Oui, pour les récoltes", "Non", "Oui, si l'on a un reçu"], bonne: 2, explication: "« لِأَنَّهُ مِنْ بَابِ التَّعَاوُنِ عَلَى الْإِثْمِ » (at-Tawḍīḥ, par al-Ḥaṭṭāb)." },
      { q: "Que veut dire « la détourner », selon al-Dasūqī ?", choix: ["La donner trop tard", "La donner à d'autres que les huit catégories", "La donner en secret", "La donner dans une autre ville"], bonne: 1, explication: "« بِأَنْ يَصْرِفَهَا فِي غَيْرِ الْأَصْنَافِ الثَّمَانِيَةِ » (al-Dasūqī)." },
      { q: "Pourquoi Ibn Rushd dit-il que ce que prennent les gouvernants compte ?", choix: ["Refuser mènerait à la révolte et au désordre", "L'argent est rendu plus tard", "Les pauvres n'ont besoin de rien", "Les gouvernants sont toujours justes"], bonne: 0, explication: "« لِمَا فِي مَنْعِهَا مِنْ الْخُرُوجِ عَلَيْهِمْ الْمُؤَدِّي إلَى الْهَرْجِ وَالْفَسَادِ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Mise en situation : autrefois, un gouverneur prend quatre moutons au lieu de trois, puis les donne tous aux pauvres. La zakât compte-t-elle ?", choix: ["Oui, si le gouverneur s'excuse", "Oui", "Non, il faut en donner un autre", "Non, il faut en donner trois autres"], bonne: 1, explication: "« بِمَعْنَى أَنَّهُ يَأْخُذُ أَكْثَرَ مِنْ الْوَاجِبِ فَيَنْبَغِي أَنَّهُ يُجْزِيهِ ذَلِكَ » (at-Tawḍīḥ, par al-Ḥaṭṭāb)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "359-360" },
    alertes: [
      "Les textes parlent des gouvernants de leur temps, qui prélevaient la zakât. Ils ne disent rien des États ni des impôts d'aujourd'hui.",
      "Texte : al-Mawwāq porte « فِي صُوفِهَا » et al-Dardīr « بِدَفْعِهِمَا » (n° 1769) ; al-Kharashī (91/578) porte « لِجَائِزٍ » pour « لِجَائِرٍ », « à un injuste » (n° 1799).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 502 (Shamela 21604, page 501) ; témoins : al-Kharashī (91/578) ; al-Mawwāq (21611/952) ; ʿUlaysh (21614/619)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-36b",
    kitab: "zak", bab: "01", fasl: "07", ordre: 36,
    titre: "Donner une valeur à la place de ce qui est dû : selon Khalīl, cela ne suffit pas",
    titre_ar: "أَوْ بِقِيمَةٍ لَمْ تُجْزِ",
    objectif: "Savoir si l'on peut donner la valeur au lieu de la chose due.",
    matn: "أَوْ بِقِيمَةٍ لَمْ تُجْزِ",
    regle_pratique: "Donne ce qui est dû : du blé pour du blé, une bête pour un troupeau. Si tu donnes de l'argent à la place, c'est déconseillé, mais tu es quitte selon l'avis le plus fort. Donner des objets à la place est plus discuté : al-Dardīr dit que tu n'es pas quitte.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Selon Khalīl, la valeur ne suffit pas ; selon l'avis le plus fort rapporté par al-Dasūqī, elle suffit, mais c'est déconseillé."
    },
    explication: "Tu dois dix sacs de blé. Tu préfères garder ton blé et donner son prix, la قِيمَة (qîma). Khalīl ferme la porte : cela ne suffit pas. Mais c'est l'un des endroits où il est le plus critiqué, et d'abord par lui-même : dans un autre livre, le Tawḍīḥ, il écrit que l'avis répandu y voit une chose déconseillée, non interdite. Pourquoi déconseillée ? Ibn Rushd donne deux raisons. Garder son blé contre de l'argent, c'est comme racheter sa propre aumône. Et l'on risque de donner moins que ce que l'on doit. Al-Dardīr fait un tri. De l'argent pour une récolte ou du bétail : accepté, à regret. Des vêtements ou de la nourriture pour de l'argent, du blé pour des moutons : refusé.",
    aqwal: [
      { auteur: "Khalīl, Ibn al-Ḥājib et Ibn Bashīr (par al-Dasūqī)", avis: "Donner la valeur ne suffit pas.", statut: "qawl" },
      { auteur: "At-Tawḍīḥ ; Ibn ʿAbd as-Salām (par al-Dasūqī)", avis: "C'est déconseillé, et non interdit.", statut: "mashhur" },
      { auteur: "Al-Misnāwī (par al-Dasūqī)", avis: "Cet avis est le plus fort ; Ibn Rushd dit que l'avis selon lequel cela suffit est « le plus clair ».", statut: "rajih" },
      { auteur: "Al-Dardīr", avis: "L'argent donné pour une récolte ou du bétail suffit, mais c'est déconseillé ; des objets ne suffisent pas.", statut: "non_precise" }
    ],
    muatamad: "Confirmé pour l'argent donné à la place d'une récolte ou du bétail : cela suffit, mais c'est déconseillé (al-Dardīr). Al-Dasūqī étend cela à la valeur en général : « الْمَشْهُورُ فِي إعْطَاءِ الْقِيمَةِ أَنَّهُ مَكْرُوهٌ لَا مُحَرَّمٌ » (at-Tawḍīḥ).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [
      "Al-Misnāwī n'a trouvé chez personne d'autre le tri d'al-Dardīr. Pour lui, l'école n'a que deux positions : la valeur suffit toujours, ou elle ne suffit jamais.",
      "Pour des objets donnés à la place de l'or ou de l'argent, la fiche 23 cite Ibn ʿArafa : selon l'avis répandu, cela ne suffit pas."
    ],
    exemple: "Mourad récolte assez pour devoir dix sacs de blé. Il les vend et donne le prix aux pauvres : ce n'est pas conseillé, mais il est quitte. Son frère donne des couvertures d'une valeur égale : pour al-Dardīr, il doit encore son blé.",
    erreurs_frequentes: [
      "Citer la phrase de Khalīl comme si toute l'école la suivait.",
      "Estimer la valeur à la baisse et priver les pauvres d'une partie de leur droit.",
      "Croire que ce que l'on donne à la place n'a aucune importance."
    ],
    termes: [
      { ar: "قِيمَة", translit: "qîma", def: "Valeur d'une chose, payée en argent." },
      { ar: "كَرَاهَة", translit: "karâha", def: "Fait d'être déconseillé ; elle a des degrés selon la force de la demande." }
    ],
    quiz: [
      { q: "Tu dois du blé, et tu donnes de l'argent. Que dit al-Dardīr ?", choix: ["C'est obligatoire", "C'est recommandé", "Cela ne suffit pas", "Cela suffit, mais c'est déconseillé"], bonne: 3, explication: "« أَنْ أَخْرَجَ الْعَيْنَ عَنْ الْحَرْثِ وَالْمَاشِيَةِ يُجْزِئُ مَعَ الْكَرَاهَةِ » (al-Dardīr)." },
      { q: "Quelle crainte Ibn Rushd a-t-il quand on donne la valeur ?", choix: ["Que le blé pourrisse", "Que le pauvre dépense trop vite", "Que l'on donne moins que ce qui est dû", "Que le prix monte"], bonne: 2, explication: "« وَلِئَلَّا تَكُونَ الْقِيمَةُ أَقَلَّ مِمَّا عَلَيْهِ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Que dit Khalīl lui-même dans un autre livre, le Tawḍīḥ ?", choix: ["C'est la meilleure façon de donner", "L'avis répandu : c'est déconseillé, pas interdit", "C'est toujours interdit", "Il n'en parle pas"], bonne: 1, explication: "« الْمَشْهُورُ فِي إعْطَاءِ الْقِيمَةِ أَنَّهُ مَكْرُوهٌ لَا مُحَرَّمٌ » (at-Tawḍīḥ, par al-Dasūqī)." },
      { q: "Mise en situation : un éleveur doit une brebis. Il donne des vêtements neufs à la place. Que lui dit al-Dardīr ?", choix: ["Il est quitte", "Il est quitte si les vêtements sont chers", "Il doit encore sa brebis", "Il doit deux brebis"], bonne: 2, explication: "« وَأَمَّا إخْرَاجُ الْعَرْضِ عَنْهُمَا أَوْ عَنْ الْعَيْنِ لَمْ يُجْزِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "356, 359" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : la fiche suit al-Dardīr, al-Dasūqī et les témoins.",
      "Al-Ḥaṭṭāb parle de la valeur à la page 356, pour des objets donnés à la place de l'or et de l'argent (fiche 23).",
      "Texte : al-Dardīr (21604/501) est vocalisé « لَمْ يَجُزْ », « n'est pas permis », pour les objets ; lire « لَمْ يُجْزِ », « ne suffit pas », puisqu'il compte les cas qui suffisent (n° 1800).",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 502 (Shamela 21604, page 501) ; témoins : al-Kharashī et al-ʿAdawī (91/578) ; al-Mawwāq (21611/952–953) ; ʿUlaysh (21614/619)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-37",
    kitab: "zak", bab: "01", fasl: "07", ordre: 37,
    titre: "Mais si l'on y a été forcé, on est quitte",
    titre_ar: "لَا إنْ أُكْرِهَ",
    objectif: "Savoir si une zakât prise de force compte.",
    matn: "لَا إنْ أُكْرِهَ",
    regle_pratique: "Règle liée aux gouvernants qui prélevaient la zakât. Si un pouvoir injuste te la prend de force, ou t'oblige à en donner la valeur, tu es quitte.",
    qualification: {
      hukm: "mubah",
      nature: "autre",
      effet_si_omis: "Non précisé dans le passage."
    },
    explication: "Les hommes du gouverneur sont à ta porte. Tu sais qu'il détourne la zakât, mais tu n'as pas le choix. Devras-tu la payer une seconde fois ? Non : l'avis répandu te déclare quitte. La contrainte n'a pas besoin d'être violente. Craindre que le chef te fasse jurer, par exemple, en est déjà une, dit al-Kharashī. Reste une question. Et si cet homme n'a même pas fait semblant de prendre la zakât pour les pauvres, s'il la prend pour lui ? At-Tawḍīḥ hésite. Al-Dasūqī tranche : tu es quitte même dans ce cas, à une condition, qu'il l'ait prise en disant que c'était la zakât. Ce qui est pris à un autre titre, comme un simple vol, ne compte pas.",
    aqwal: [
      { auteur: "Ibn al-Ḥājib (par al-Ḥaṭṭāb)", avis: "S'il l'y oblige, cela compte.", statut: "mashhur" },
      { auteur: "At-Tawḍīḥ (par al-Ḥaṭṭāb)", avis: "Oui, s'il l'a prise pour la distribuer ; non, si l'on sait qu'il l'a prise pour lui.", statut: "qawl" },
      { auteur: "Al-Burzulī (par al-Dasūqī)", avis: "Cela compte même s'il l'a prise pour lui ; c'est l'avis répandu et suivi dans la pratique.", statut: "mashhur" }
    ],
    muatamad: "Confirmé : « فَتُجْزِي » (al-Dardīr), « وَلَوْ أَخَذَهَا الْجَائِرُ لِنَفْسِهِ » (al-Dasūqī) : même si l'injuste l'a prise pour lui.",
    tarjih_hattab: null,
    tanbihat: [
      "Al-Ḥaṭṭāb remarque que, chez Abū al-Ḥasan, le désaccord semble porter aussi sur le cas où le gouvernant a pris la zakât et l'a dépensée pour lui."
    ],
    divergences: [
      "Pour la valeur : Ibn Rushd dit qu'il n'y a pas de mal si l'autorité oblige à payer de cette façon (al-Mawwāq)."
    ],
    exemple: "Autrefois, des soldats arrivent dans une ferme et emportent deux vaches « pour la zakât ». Le fermier sait qu'elles finiront dans les étables du gouverneur. Il n'a rien pu faire : il est quitte. Un mois plus tard, d'autres soldats lui prennent un cheval sans parler de zakât. Cette perte-là ne remplace aucune zakât.",
    erreurs_frequentes: [
      "Croire que tout ce que l'on se fait prendre de force compte comme zakât.",
      "Se dire forcé quand on pouvait facilement refuser."
    ],
    termes: [
      { ar: "جَائِر", translit: "jâ'ir", def: "Injuste ; ici, un gouvernant qui détourne la zakât ou en prend trop." },
      { ar: "إِجْزَاء", translit: "ijzâ'", def: "Fait qu'un acte suffit et acquitte de l'obligation, même s'il n'est pas la manière demandée." }
    ],
    quiz: [
      { q: "Un pouvoir injuste te prend ta zakât de force. Que dit l'avis répandu ?", choix: ["Tu dois jeûner", "Tu es quitte", "Tu dois la donner de nouveau", "Tu dois en redonner la moitié"], bonne: 1, explication: "« فَإِنْ أَجْبَرَهُ أَجْزَأَ عَلَى الْمَشْهُورِ » (Ibn al-Ḥājib, par al-Ḥaṭṭāb)." },
      { q: "À quelle condition est-ce vrai, selon al-Dasūqī ?", choix: ["Qu'il l'ait prise en tant que zakât", "Qu'il la rende un jour", "Qu'il ait donné un reçu", "Qu'il soit connu pour sa bonté"], bonne: 0, explication: "« وَهَذَا كُلُّهُ إذَا أَخَذَهَا بِاسْمِ الزَّكَاةِ وَإِلَّا فَلَا تُجْزِي » (al-Dasūqī)." },
      { q: "Tu crains que le chef te fasse jurer. Est-ce une contrainte, selon al-Kharashī ?", choix: ["Oui, mais seulement la nuit", "Oui", "Non, il faut la prison", "Non, il faut des coups"], bonne: 1, explication: "« كَخَوْفِ أَنْ يُحَلِّفَهُ الْإِمَامُ عَلَيْهَا » (al-Kharashī)." },
      { q: "Mise en situation : autrefois, des brigands volent dix moutons à un berger, sans dire un mot de zakât. Il en devait un. Que doit-il ?", choix: ["Sa zakât, si le troupeau restant est encore assez grand", "Rien, puisqu'on lui en a pris dix", "Rien pendant dix ans", "Dix moutons"], bonne: 0, explication: "« وَهَذَا كُلُّهُ إذَا أَخَذَهَا بِاسْمِ الزَّكَاةِ وَإِلَّا فَلَا تُجْزِي » (al-Dasūqī) : ce qui est pris à un autre titre ne la remplace pas." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "360" },
    alertes: [
      "Les textes parlent des gouvernants de leur temps, qui prélevaient la zakât. Ils ne disent rien des États ni des impôts d'aujourd'hui.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 502 (Shamela 21604, page 501) ; témoins : al-Kharashī (91/578) ; al-Mawwāq (21611/953) ; ʿUlaysh (21614/619)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-37b",
    kitab: "zak", bab: "01", fasl: "07", ordre: 37,
    titre: "De même si on l'a envoyée au loin à des gens aussi pauvres",
    titre_ar: "أَوْ نُقِلَتْ لِمِثْلِهِمْ",
    objectif: "Savoir ce que vaut une zakât envoyée au loin à des gens aussi pauvres.",
    matn: "أَوْ نُقِلَتْ لِمِثْلِهِمْ",
    regle_pratique: "N'envoie pas ta zakât au loin quand les gens d'ici sont aussi pauvres que ceux de là-bas : ce n'est pas permis. Mais si tu l'as fait, tu es quitte.",
    qualification: {
      hukm: "haram",
      nature: "autre",
      effet_si_omis: "Aucune conséquence : on est quitte, mais on n'aurait pas dû l'envoyer."
    },
    explication: "Deux villes, la même misère. Rien ne justifie le voyage : les pauvres d'ici passent d'abord. Pourtant, celui qui a envoyé sa zakât là-bas ne paie pas deux fois. Elle est arrivée chez des gens qui y avaient droit autant que les autres. Il y a donc une différence entre « ce n'est pas permis » et « cela ne compte pas ». Tu peux avoir mal choisi, et être quitte. Voici les trois cas, pour un envoi au loin. Vers des gens plus pauvres : c'est bien (31b). Vers des gens aussi pauvres : ce n'est pas permis, mais cela compte. Vers des gens moins pauvres : ce n'est pas permis, et les savants divergent sur le reste (34).",
    aqwal: [
      { auteur: "Al-Dardīr", avis: "Cela compte, même si ce n'est pas permis.", statut: "non_precise" },
      { auteur: "Al-Mawwāq", avis: "À plus forte raison, puisque, d'après Ibn Rushd, envoyer à des gens moins pauvres compte déjà.", statut: "non_precise" }
    ],
    muatamad: "Confirmé : « فَتُجْزِي وَإِنْ كَانَ لَا يَجُوزُ » (al-Dardīr).",
    tarjih_hattab: null,
    tanbihat: [],
    divergences: [],
    exemple: "Dans la ville de Sofiane comme dans celle de ses parents, à l'autre bout du pays, des familles vivent dans la même gêne. Il envoie ses 500 euros là-bas. Il aurait dû les donner autour de lui. Il ne les doit pas une seconde fois.",
    erreurs_frequentes: [
      "Croire que tout ce qui est interdit est aussi annulé.",
      "Croire que, puisque cela compte, on peut le faire chaque année."
    ],
    termes: [
      { ar: "مَسَافَةُ الْقَصْرِ", translit: "masâfatou l-qasr", def: "Distance à partir de laquelle un voyageur peut raccourcir sa prière." },
      { ar: "إِجْزَاء", translit: "ijzâ'", def: "Fait qu'un acte suffit et acquitte de l'obligation, même s'il n'est pas la manière demandée." }
    ],
    quiz: [
      { q: "On envoie sa zakât au loin, à des gens aussi pauvres que ceux d'ici. Que dit al-Dardīr ?", choix: ["C'est obligatoire", "Cela ne compte pas", "Cela compte, mais ce n'est pas permis", "C'est recommandé"], bonne: 2, explication: "« فَتُجْزِي وَإِنْ كَانَ لَا يَجُوزُ » (al-Dardīr)." },
      { q: "De quelle distance parle-t-on ?", choix: ["Celle où l'on raccourcit la prière, ou plus", "Le village voisin", "Toute distance, même un pas", "La rue d'à côté"], bonne: 0, explication: "« وَبَيْنَهُمَا مَسَافَةُ قَصْرٍ فَتُجْزِئُ وَإِنْ حَرُمَ » (ʿUlaysh)." },
      { q: "Quel envoi au loin est approuvé ?", choix: ["Vers des gens aussi pauvres", "Aucun, jamais", "Vers des gens plus pauvres", "Vers des gens moins pauvres"], bonne: 2, explication: "« فَيُنْدَبُ نَقْلُ أَكْثَرِهَا لَهُمْ » (al-Dasūqī, fiche 31b)." },
      { q: "Mise en situation : Dounia a envoyé sa zakât dans une région lointaine, aussi pauvre que la sienne. Elle s'inquiète. Que lui dit-on ?", choix: ["Elle doit tout redonner", "Elle a fait le meilleur choix", "Elle doit redonner la moitié", "Elle est quitte ; la prochaine fois, qu'elle donne sur place"], bonne: 3, explication: "« وَبَيْنَهُمَا مَسَافَةُ قَصْرٍ فَتُجْزِئُ وَإِنْ حَرُمَ » (ʿUlaysh)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "359-360" },
    alertes: [
      "Segment sans « ص » dans Mawāhib : la fiche suit al-Dardīr, al-Dasūqī et les témoins.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 502 (Shamela 21604, page 501) ; témoins : al-Kharashī (91/577–578) ; al-Mawwāq (21611/953) ; ʿUlaysh (21614/619)."
    ],
    verification: "verifie"
  },
  {
    id: "zak-01-07-38",
    kitab: "zak", bab: "01", fasl: "07", ordre: 38,
    titre: "Ou si on l'a donnée jusqu'à un mois en avance, pour l'argent et le bétail",
    titre_ar: "أَوْ قُدِّمَتْ بِكَشَهْرٍ فِي عَيْنٍ وَمَاشِيَةٍ",
    objectif: "Savoir de combien on peut avancer sa zakât.",
    matn: "أَوْ قُدِّمَتْ بِكَشَهْرٍ فِي عَيْنٍ وَمَاشِيَةٍ",
    regle_pratique: "Tu peux donner la zakât de ton argent ou de ton bétail jusqu'à un mois avant la fin de l'année : elle compte, mais il vaut mieux attendre. Donnée plus d'un mois en avance, elle ne compte pas.",
    qualification: {
      hukm: "makruh",
      nature: "autre",
      effet_si_omis: "Donnée plus d'un mois avant la fin de l'année, la zakât ne compte pas (al-Dardīr)."
    },
    explication: "Ton année finit dans trois semaines, et ton voisin a froid maintenant. Peux-tu donner tout de suite ? Oui. Ashhab était sévère : pour lui, donner avant l'heure, c'est prier avant l'heure, et l'on recommence. Ibn Rushd répond que l'année est un délai accordé à celui qui paie, pour le mettre à l'aise ; elle n'est pas comme l'heure de la prière. Reste à savoir ce que veut dire « un peu en avance ». Un jour ? Dix ? Deux mois ? Al-Ḥaṭṭāb passe en revue toutes les réponses. Celle d'Ibn al-Qāsim l'a emporté : un mois. On ne le fait pas pour le plaisir. Cela reste déconseillé, mais un besoin pressant chez les pauvres peut le rendre utile.",
    aqwal: [
      { auteur: "Al-Mudawwana (par al-Ḥaṭṭāb)", avis: "Donnée un peu avant la fin de l'année, elle compte ; bien avant, elle ne compte pas.", statut: "mashhur" },
      { auteur: "Ibn al-Qāsim, transmis par ʿĪsā (par al-Ḥaṭṭāb)", avis: "« Un peu » veut dire un mois environ.", statut: "mashhur" },
      { auteur: "Ashhab ; Mālik, transmis par lui (par al-Ḥaṭṭāb)", avis: "Elle ne compte pas avant l'heure, comme la prière.", statut: "qawl" },
      { auteur: "Ibn al-Mawwāz (par al-Ḥaṭṭāb)", avis: "Un jour, deux jours, à peu près.", statut: "qawl" },
      { auteur: "Ibn Ḥabīb (par al-Ḥaṭṭāb)", avis: "Dix jours environ.", statut: "qawl" },
      { auteur: "Mālik, transmis par Ziyād (par al-Ḥaṭṭāb)", avis: "Deux mois ou moins.", statut: "qawl" }
    ],
    muatamad: "Confirmé : « إذْ لَا تُجْزِي فِي أَكْثَرَ مِنْ شَهْرٍ عَلَى الْمُعْتَمَدِ » (al-Dardīr) : jusqu'à un mois, pas davantage, et c'est déconseillé.",
    tarjih_hattab: "Al-Ḥaṭṭāb semble retenir la limite d'un mois : il rapporte que l'auteur du Ṭirāz penche pour elle, et ajoute « وَهُوَ الظَّاهِرُ ».",
    tanbihat: [
      "Pour le bétail, cela vaut là où aucun collecteur ne passe. S'il en passe un, on l'attend.",
      "L'auteur du Ṭirāz explique la limite : quand il reste trente jours, on est déjà entré dans le mois de sa zakât, et les pauvres peuvent avoir un besoin pressant.",
      "Pour aucun savant de l'école, à la connaissance d'al-Ḥaṭṭāb, une zakât donnée longtemps à l'avance ne compte."
    ],
    divergences: [
      "Khalīl écrit « un mois environ ». Al-Dardīr corrige : un mois, pas plus. ʿUlaysh comprend la phrase de la même façon.",
      "Si le collecteur passe et qu'on lui remet la zakât un mois avant, elle compte (aṭ-Ṭirāz, par al-Dasūqī)."
    ],
    exemple: "L'année d'Amine finit le 30 du mois de chaʿbân. Il doit 100 euros sur ses 4 000 euros. Le 10, un voisin perd son logement. Amine lui donne les 100 euros : il a vingt jours d'avance, sa zakât compte. Son cousin, lui, donne la sienne quatre mois avant : il devra la donner de nouveau.",
    erreurs_frequentes: [
      "Donner sa zakât très longtemps à l'avance et se croire quitte.",
      "Avancer la zakât d'une récolte : ce cas est différent (fiche 33).",
      "Prendre l'habitude de donner en avance sans raison."
    ],
    termes: [
      { ar: "تَعْجِيل", translit: "taʿjîl", def: "Fait d'avancer un acte ; ici, donner sa zakât avant la fin de l'année." },
      { ar: "حَوْل", translit: "hawl", def: "Une année lunaire entière, pendant laquelle on possède le bien." },
      { ar: "سَاعٍ", translit: "sâʿin", def: "Le collecteur : l'agent envoyé pour recueillir la zakât du bétail." }
    ],
    quiz: [
      { q: "De combien peut-on avancer la zakât de son argent, selon l'avis retenu ?", choix: ["Un mois au plus", "Un an", "Six mois", "Pas même un jour"], bonne: 0, explication: "« إذْ لَا تُجْزِي فِي أَكْثَرَ مِنْ شَهْرٍ عَلَى الْمُعْتَمَدِ » (al-Dardīr)." },
      { q: "À quoi Ashhab compare-t-il la zakât donnée avant l'heure ?", choix: ["À un voyage", "À une prière faite avant l'heure", "À un cadeau", "À un prêt"], bonne: 1, explication: "« لَا تُجْزِئُ قَبْلَ مَحِلِّهَا كَالصَّلَاةِ » (Ashhab, par al-Ḥaṭṭāb)." },
      { q: "Que répond Ibn Rushd à cette comparaison ?", choix: ["Ashhab n'a jamais dit cela", "La prière aussi peut être avancée", "La zakât n'est pas obligatoire", "L'année est un délai accordé, pas une heure de prière"], bonne: 3, explication: "« لِأَنَّ الْحَوْلَ تَوْسِعَةٌ فَلَيْسَ كَالصَّلَاةِ » (Ibn Rushd, par al-Mawwāq)." },
      { q: "Donner quinze jours en avance, est-ce conseillé ?", choix: ["Oui, c'est recommandé", "Oui, c'est obligatoire", "Non, c'est accepté mais déconseillé", "Non, et cela ne compte pas"], bonne: 2, explication: "« فَتُجْزِئُ مَعَ كَرَاهَةِ التَّقْدِيمِ » (al-Dardīr)." },
      { q: "Mise en situation : Yasmina doit donner sa zakât au 1er ramadan. Elle la donne trois mois avant. Que fait-elle au 1er ramadan ?", choix: ["Elle en donne la moitié", "Elle la donne de nouveau", "Rien, elle est quitte", "Elle attend l'année suivante"], bonne: 1, explication: "« إذْ لَا تُجْزِي فِي أَكْثَرَ مِنْ شَهْرٍ عَلَى الْمُعْتَمَدِ » (al-Dardīr)." }
    ],
    ref: { ouvrage: "Mawāhib al-Jalīl", tome: 2, pages: "360-362" },
    alertes: [
      "Le « ص » de Mawāhib ne contient pas « un mois » (n° 1770). Al-Ḥaṭṭāb regrette que Khalīl n'ait pas précisé la durée ; il ne connaissait pas de copie qui la donne.",
      "Croisement : al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 502 (Shamela 21604, page 501) ; témoins : al-Kharashī et al-ʿAdawī (91/578–579) ; al-Mawwāq (21611/953–955) ; ʿUlaysh (21614/619–620)."
    ],
    verification: "verifie"
  }
  /* FIN-UNITE-306 */
]);
