/* Données — Plan du cours, suite 2 — v1.7 — appelée par data/manifeste.js juste après data/plan.js (B0 v1.5, contrat v1.18).
   Complète le plan par App.data.completerPlan : les nœuds déjà présents dans data/plan.js (même id) sont complétés,
   les nouveaux ajoutés à la suite. Extrait du texte lu (étape 2), jamais écrit de mémoire.
   v1.0 : faṣl sal-01-06 (« فَصْلٌ فَرَائِضُ الصَّلَاةِ » : obligations, sunan, actes recommandés et réprouvés), 106 segments :
          80 lemmes du « ص » de Mawāhib (t. 1, p. 514–552, Shamela 569/513–551) et 26 segments absents du « ص », d'après
          le Mukhtaṣar seul (11355/35–41), Ibn Ghāzī (14605/69–72) et al-Dardīr (t. 1, p. 231–255, Shamela 21604/230–254) ;
          pages imprimées de Mawāhib en commentaire (unité 117).
   v1.1 : sal-01-06-36b (« وَنُدِبَتْ إنْ أَسَرَّ ») séparé de sal-01-06-37, car c'est une autre règle : 107 segments, dont 27 absents
          du « ص » (unité 125).
   v1.2 : titre de sal-01-06-45b corrigé (unité 126).
   v1.3 : titre de sal-01-06-80b corrigé (« non carrée », et non « non orientée ») (unité 132).
   v1.4 : faṣl sal-01-07 (« فَصْلٌ يَجِبُ بِفَرْضٍ قِيَامٌ »), 20 segments : 10 lemmes du « ص » de Mawāhib (t. 2, p. 2–7, Shamela 569/552–557),
          dont un découpé en deux, et 9 segments absents du « ص », d'après le Mukhtaṣar seul (11355/42), Ibn Ghāzī (14605/73–74)
          et al-Dardīr (t. 1, p. 255–262, Shamela 21604/254–261) (unité 133).
   v1.5 : titre de sal-01-07-07 revu (« de l'œil », au plus près du texte) (unité 134).
   v1.6 : faṣl sal-01-08 (« فَصْلٌ وَجَبَ قَضَاءُ فَائِتَةٍ مُطْلَقًا »), 21 segments : 6 lemmes du « ص » de Mawāhib (t. 2, p. 7–14,
          Shamela 569/557–564), dont le premier découpé en quatre et le dernier en neuf, et 4 segments absents du « ص »,
          d'après le Mukhtaṣar seul (11355/43–44), Ibn Ghāzī (14605/78–81) et al-Dardīr (t. 1, p. 263–273, Shamela 21604/262–272)
          (unité 136).
   v1.7 : titres de sal-01-08-04, -04b, -05 et -06b complétés, pour qu'ils se comprennent seuls (unité 137). */
App.data.completerPlan({
  kutub: [
    {
      id: "sal",
      titre: "Kitāb al-Ṣalāt",
      abwab: [
        {
          id: "sal-01",
          titre: "Le bāb des temps de la prière",
          fusul: [
            /* sal-01-06 — déjà présent dans data/plan.js (titre, masāʾil vides) : ses masāʾil sont ajoutées ici */
            {
              id: "sal-01-06",
              titre: "Les obligations de la prière",
              masail: [
                { id: "sal-01-06-01", titre: "Premier pilier : le takbīr d'entrée en prière", titre_ar: "فَرَائِضُ الصَّلَاةِ تَكْبِيرَةُ الْإِحْرَامِ" }, /* p. 514 */
                { id: "sal-01-06-02", titre: "Se tenir debout pour ce takbīr ; le retardataire : deux interprétations", titre_ar: "وَقِيَامٌ لَهَا إلَّا لِمَسْبُوقٍ فَتَأْوِيلَانِ" }, /* p. 514 ; « ص » sans « وَقِيَامٌ لَهَا » */
                { id: "sal-01-06-03", titre: "Seule la formule « Allāhu akbar » est valable", titre_ar: "وَإِنَّمَا يُجْزِئُ اللَّهُ أَكْبَرُ" }, /* p. 514 */
                { id: "sal-01-06-03b", titre: "Celui qui ne peut la prononcer en est dispensé", titre_ar: "فَإِنْ عَجَزَ سَقَطَ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 233 */
                { id: "sal-01-06-04", titre: "L'intention de la prière déterminée", titre_ar: "وَنِيَّةُ الصَّلَاةِ الْمُعَيَّنَةِ" }, /* p. 515 */
                { id: "sal-01-06-05", titre: "Formuler l'intention est permis ; si la parole et l'intention diffèrent, l'intention compte", titre_ar: "وَلَفْظُهُ وَاسِعٌ وَإِنْ تَخَالَفَا فَالْعَقْدُ" }, /* p. 516 ; lemme du « ص » déplacé */
                { id: "sal-01-06-05b", titre: "Rejeter l'intention annule la prière", titre_ar: "وَالرَّفْضُ مُبْطِلٌ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 234 */
                { id: "sal-01-06-06", titre: "Comme qui salue, ou croit avoir salué, puis achève par une surérogatoire", titre_ar: "كَسَلَامٍ أَوْ ظَنِّهِ فَأَتَمَّ بِنَفْلٍ إنْ طَالَتْ أَوْ رَكَعَ وَإِلَّا فَلَا" }, /* p. 516 */
                { id: "sal-01-06-07", titre: "Sans le croire, ou si l'intention s'est éclipsée : rien", titre_ar: "كَأَنْ لَمْ يَظُنَّهُ أَوْ عَزَبَتْ" }, /* p. 516 ; « ص » sans « أَوْ عَزَبَتْ » */
                { id: "sal-01-06-08", titre: "Ne pas viser le nombre de rakʿas, ni « à temps » ou « en rattrapage »", titre_ar: "أَوْ لَمْ يَنْوِ الرَّكَعَاتِ أَوْ الْأَدَاءَ أَوْ ضِدَّهُ" }, /* p. 516 */
                { id: "sal-01-06-08b", titre: "L'intention de suivre l'imam, pour celui qui le suit", titre_ar: "وَنِيَّةُ اقْتِدَاءِ الْمَأْمُومِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 235 */
                { id: "sal-01-06-09", titre: "Entrer en prière avec l'intention de l'imam, sans la connaître", titre_ar: "وَجَازَ لَهُ دُخُولٌ عَلَى مَا أَحْرَمَ بِهِ الْإِمَامُ" }, /* p. 517 */
                { id: "sal-01-06-10", titre: "L'intention qui précède le takbīr : nulle si l'écart est long", titre_ar: "وَبَطَلَتْ بِسَبْقِهَا إنْ كَثُرَ وَإِلَّا فَخِلَافٌ" }, /* p. 518 */
                { id: "sal-01-06-11", titre: "La Fātiḥa, en remuant la langue", titre_ar: "وَفَاتِحَةٌ بِحَرَكَةِ لِسَانٍ" }, /* p. 518 */
                { id: "sal-01-06-12", titre: "… pour l'imam et pour qui prie seul, même sans s'entendre", titre_ar: "عَلَى إمَامٍ وَفَذٍّ وَإِنْ لَمْ يُسْمِعْ نَفْسَهُ" }, /* p. 518 ; « ص » sans « وَإِنْ لَمْ يُسْمِعْ نَفْسَهُ » */
                { id: "sal-01-06-13", titre: "Se tenir debout pour la Fātiḥa ; l'apprendre si possible", titre_ar: "وَقِيَامٌ لَهَا فَيَجِبُ تَعَلُّمُهَا إنْ أَمْكَنَ" }, /* p. 518 ; « ص » : « وَقِيَامٌ لَهَا » */
                { id: "sal-01-06-14", titre: "Sinon, suivre un imam ; à défaut des deux, elle tombe", titre_ar: "وَإِلَّا ائْتَمَّ فَإِنْ لَمْ يُمْكِنَا فَالْمُخْتَارُ سُقُوطُهُمَا" }, /* p. 518 ; « ص » : « وَإِلَّا ائْتَمَّ » */
                { id: "sal-01-06-14b", titre: "Recommandé : un temps d'arrêt entre takbīr et inclinaison", titre_ar: "وَنُدِبَ فَصْلٌ بَيْنَ تَكْبِيرِهِ وَرُكُوعِهِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 237–238 */
                { id: "sal-01-06-14c", titre: "La Fātiḥa dans chaque rakʿa, ou dans la plupart ? (divergence)", titre_ar: "وَهَلْ تَجِبُ الْفَاتِحَةُ فِي كُلِّ رَكْعَةٍ أَوْ الْجُلِّ خِلَافٌ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 238 */
                { id: "sal-01-06-15", titre: "Omettre un verset de la Fātiḥa : prosternation d'oubli", titre_ar: "وَإِنْ تَرَكَ آيَةً مِنْهَا سَجَدَ" }, /* p. 519 */
                { id: "sal-01-06-16", titre: "L'inclinaison : les paumes près des genoux ; ce qui y est recommandé", titre_ar: "وَرُكُوعٌ تَقْرُبُ رَاحَتَاهُ فِيهِ مِنْ رُكْبَتَيْهِ وَنُدِبَ تَمْكِينُهُمَا مِنْهُمَا وَنَصْبُهُمَا" }, /* p. 519 ; « ص » : « تُقَرَّبُ » */
                { id: "sal-01-06-16b", titre: "Se redresser de l'inclinaison", titre_ar: "وَرَفْعٌ مِنْهُ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 239 */
                { id: "sal-01-06-17", titre: "La prosternation sur le front", titre_ar: "وَسُجُودٌ عَلَى جَبْهَتِهِ" }, /* p. 520 */
                { id: "sal-01-06-18", titre: "Sans le nez : refaire dans le temps", titre_ar: "وَأَعَادَ لِتَرْكِ أَنْفِهِ بِوَقْتٍ" }, /* p. 521 */
                { id: "sal-01-06-19", titre: "Sunna : sur la pointe des pieds et les genoux, comme sur les mains", titre_ar: "وَسُنَّ عَلَى أَطْرَافِ قَدَمَيْهِ وَرُكْبَتَيْهِ كَيَدَيْهِ عَلَى الْأَصَحِّ" }, /* p. 521 */
                { id: "sal-01-06-20", titre: "Se redresser de la prosternation", titre_ar: "وَرَفْعٌ مِنْهُ" }, /* p. 522 */
                { id: "sal-01-06-20b", titre: "La position assise du salut final", titre_ar: "وَجُلُوسٌ لِسَلَامٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 240 */
                { id: "sal-01-06-21", titre: "Le salut final, avec l'article « as- »", titre_ar: "وَسَلَامٌ عُرِّفَ بِأَلْ" }, /* p. 522 */
                { id: "sal-01-06-22", titre: "Faut-il l'intention de sortir de la prière par le salut ? (divergence)", titre_ar: "وَفِي اشْتِرَاطِ نِيَّةِ الْخُرُوجِ بِهِ خِلَافٌ" }, /* p. 523 */
                { id: "sal-01-06-22b", titre: "Pour le salut de réponse, « salāmun ʿalaykum » ou « wa ʿalayka s-salām » suffit", titre_ar: "وَأَجْزَأَ فِي تَسْلِيمِهِ الرَّدُّ سَلَامٌ عَلَيْكُمْ وَعَلَيْك السَّلَامُ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 241 */
                { id: "sal-01-06-22c", titre: "Le calme dans chaque position", titre_ar: "وَطُمَأْنِينَةٌ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 241 */
                { id: "sal-01-06-22d", titre: "L'ordre des piliers", titre_ar: "وَتَرْتِيبُ أَدَاءٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 241 */
                { id: "sal-01-06-23", titre: "Se redresser droit : pilier selon l'avis le plus sûr, nié par la majorité", titre_ar: "وَاعْتِدَالٌ عَلَى الْأَصَحِّ وَالْأَكْثَرُ عَلَى نَفْيِهِ" }, /* p. 524 */
                { id: "sal-01-06-24", titre: "Sunna : une sourate après la Fātiḥa, dans les deux premières rakʿas", titre_ar: "وَسُنَنُهَا سُورَةٌ بَعْدَ الْفَاتِحَةِ فِي الْأُولَى وَالثَّانِيَةِ" }, /* p. 524 ; « ص » sans « فِي الْأُولَى وَالثَّانِيَةِ » */
                { id: "sal-01-06-24b", titre: "Se tenir debout pour la sourate", titre_ar: "وَقِيَامٌ لَهَا" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 242 */
                { id: "sal-01-06-25", titre: "La récitation à voix haute : au moins s'entendre soi-même et son voisin", titre_ar: "وَجَهْرٌ أَقَلُّهُ أَنْ يُسْمِعَ نَفْسَهُ وَمَنْ يَلِيهِ" }, /* p. 525 */
                { id: "sal-01-06-25b", titre: "La récitation à voix basse là où elle est prescrite", titre_ar: "وَسِرٌّ بِمَحَلِّهِمَا" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 243 */
                { id: "sal-01-06-26", titre: "Chaque takbīr, sauf celui d'entrée", titre_ar: "وَكُلُّ تَكْبِيرَةٍ إلَّا الْإِحْرَامَ" }, /* p. 525 ; « ص » sans « إلَّا الْإِحْرَامَ » */
                { id: "sal-01-06-27", titre: "« Samiʿa llāhu li-man ḥamidah », pour l'imam et qui prie seul", titre_ar: "وَسَمِعَ اللَّهُ لِمَنْ حَمِدَهُ لِإِمَامٍ وَفَذٍّ" }, /* p. 525 ; « ص » sans « لِإِمَامٍ وَفَذٍّ » */
                { id: "sal-01-06-27b", titre: "Chaque tashahhud", titre_ar: "وَكُلُّ تَشَهُّدٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 243 */
                { id: "sal-01-06-27c", titre: "La première position assise, et le surplus des autres", titre_ar: "وَالْجُلُوسُ الْأَوَّلُ وَالزَّائِدُ عَلَى قَدْرِ السَّلَامِ مِنْ الثَّانِي وَعَلَى الطُّمَأْنِينَةِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 243–244 */
                { id: "sal-01-06-28", titre: "Le salut de réponse à l'imam, puis à gauche", titre_ar: "وَرَدُّ مُقْتَدٍ عَلَى إمَامِهِ ثُمَّ يَسَارِهِ وَبِهِ أَحَدٌ" }, /* p. 526 */
                { id: "sal-01-06-29", titre: "Dire à voix haute le salut de sortie seulement", titre_ar: "وَجَهْرٌ بِتَسْلِيمَةِ التَّحْلِيلِ فَقَطْ" }, /* p. 532 */
                { id: "sal-01-06-30", titre: "Saluer d'abord à gauche puis parler : la prière n'est pas nulle", titre_ar: "وَإِنْ سَلَّمَ عَلَى الْيَسَارِ ثُمَّ تَكَلَّمَ لَمْ تَبْطُلْ" }, /* p. 532 */
                { id: "sal-01-06-31", titre: "La sutra, pour l'imam et qui prie seul", titre_ar: "وَسُتْرَةٌ لِإِمَامٍ وَفَذٍّ" }, /* p. 532 */
                { id: "sal-01-06-32", titre: "… s'ils craignent un passage", titre_ar: "إنْ خَشِيَا مُرُورًا" }, /* p. 532 */
                { id: "sal-01-06-33", titre: "Ce qui sert de sutra : chose pure, fixe, de l'épaisseur d'une lance", titre_ar: "بِطَاهِرٍ ثَابِتٍ غَيْرِ مُشْغِلٍ فِي غِلَظِ رُمْحٍ وَطُولِ ذِرَاعٍ" }, /* p. 532 */
                { id: "sal-01-06-34", titre: "Ce qui ne sert pas de sutra", titre_ar: "لَا دَابَّةٍ وَحَجَرٍ وَاحِدٍ وَخَطٍّ وَأَجْنَبِيَّةٍ وَفِي الْمَحْرَمِ قَوْلَانِ" }, /* p. 533 ; « ص » : « لَا دَابَّةٌ » */
                { id: "sal-01-06-35", titre: "Le péché de qui passe devant, et de qui prie en travers du passage", titre_ar: "وَأَثِمَ مَارٌّ لَهُ مَنْدُوحَةٌ وَمُصَلٍّ تَعَرَّضَ" }, /* p. 534 ; « ص » sans « وَمُصَلٍّ تَعَرَّضَ » */
                { id: "sal-01-06-36", titre: "Le silence de qui suit l'imam, même si l'imam se tait", titre_ar: "وَإِنْصَاتُ مُقْتَدٍ وَلَوْ سَكَتَ إمَامُهُ" }, /* p. 536 */
                { id: "sal-01-06-36b", titre: "Réciter derrière l'imam dans les prières à voix basse", titre_ar: "وَنُدِبَتْ إنْ أَسَرَّ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 247 */
                { id: "sal-01-06-37", titre: "Recommandé : lever les mains au takbīr d'entrée", titre_ar: "كَرَفْعِ يَدَيْهِ مَعَ إحْرَامِهِ حِينَ شُرُوعِهِ" }, /* p. 536 */
                { id: "sal-01-06-38", titre: "Allonger la récitation au ṣubḥ, un peu moins au ẓuhr", titre_ar: "وَتَطْوِيلُ قِرَاءَةٍ بِصُبْحٍ وَالظُّهْرُ تَلِيهَا" }, /* p. 537 ; « ص » : « وَتَطْوِيلُ قِرَاءَةِ صُبْحٍ » */
                { id: "sal-01-06-38b", titre: "L'abréger au maghrib et au ʿaṣr, moyenne au ʿishāʾ", titre_ar: "وَتَقْصِيرُهَا بِمَغْرِبٍ وَعَصْرٍ كَتَوَسُّطٍ بِعِشَاءٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 247 */
                { id: "sal-01-06-39", titre: "La deuxième rakʿa plus courte que la première", titre_ar: "وَثَانِيَةٍ عَنْ أُولَى" }, /* p. 537 */
                { id: "sal-01-06-40", titre: "La première position assise plus courte", titre_ar: "وَجُلُوسٍ أَوَّلٍ" }, /* p. 538 ; « ص » : « وَجُلُوسٌ أَوَّلٌ » */
                { id: "sal-01-06-41", titre: "« Rabbanā wa laka l-ḥamd » pour qui suit et qui prie seul", titre_ar: "وَقَوْلُ مُقْتَدٍ وَفَذٍّ رَبَّنَا وَلَك الْحَمْدُ" }, /* p. 538 */
                { id: "sal-01-06-42", titre: "Les glorifications dans l'inclinaison et la prosternation", titre_ar: "وَتَسْبِيحٌ بِرُكُوعٍ وَسُجُودٍ" }, /* p. 538 */
                { id: "sal-01-06-43", titre: "Le « āmīn » de qui prie seul", titre_ar: "وَتَأْمِينُ فَذٍّ مُطْلَقًا" }, /* p. 538 */
                { id: "sal-01-06-43b", titre: "Le « āmīn » de l'imam et de qui le suit ; le dire à voix basse", titre_ar: "وَإِمَامٍ بِسِرٍّ وَمَأْمُومٍ بِسِرٍّ أَوْ جَهْرٍ إنْ سَمِعَهُ عَلَى الْأَظْهَرِ وَإِسْرَارُهُمْ بِهِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 248 */
                { id: "sal-01-06-44", titre: "Le qunūt, à voix basse, au ṣubḥ seulement, avant l'inclinaison", titre_ar: "وَقُنُوتٌ سِرًّا بِصُبْحٍ فَقَطْ وَقَبْلَ الرُّكُوعِ" }, /* p. 538–539 */
                { id: "sal-01-06-44b", titre: "Ses mots : « Allāhumma innā nastaʿīnuka… »", titre_ar: "وَلَفْظُهُ وَهُوَ اللَّهُمَّ إنَّا نَسْتَعِينُك إلَى آخِرِهِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 248 */
                { id: "sal-01-06-45", titre: "Le takbīr en commençant chaque mouvement, sauf en se levant après deux rakʿas", titre_ar: "وَتَكْبِيرُهُ فِي الشُّرُوعِ إلَّا فِي قِيَامِهِ مِنْ اثْنَتَيْنِ فَلِاسْتِقْلَالِهِ" }, /* p. 540 */
                { id: "sal-01-06-45b", titre: "Comment s'asseoir : la hanche gauche au sol, le pied droit dressé", titre_ar: "وَالْجُلُوسُ كُلُّهُ بِإِفْضَاءِ الْيُسْرَى لِلْأَرْضِ وَالْيُمْنَى عَلَيْهَا وَإِبْهَامِهَا لِلْأَرْضِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 249 */
                { id: "sal-01-06-45c", titre: "Les mains sur les genoux à l'inclinaison, près des oreilles à la prosternation", titre_ar: "وَوَضْعُ يَدَيْهِ عَلَى رُكْبَتَيْهِ بِرُكُوعِهِ وَوَضْعُهُمَا حَذْوَ أُذُنَيْهِ أَوْ قُرْبَهُمَا بِسُجُودٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 249 */
                { id: "sal-01-06-45d", titre: "L'homme écarte ventre et cuisses, coudes et genoux", titre_ar: "وَمُجَافَاةُ رَجُلٍ فِيهِ بَطْنَهُ فَخِذَيْهِ وَمِرْفَقَيْهِ رُكْبَتَيْهِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 249 */
                { id: "sal-01-06-46", titre: "Le manteau (ridāʾ)", titre_ar: "وَالرِّدَاءُ" }, /* p. 540 */
                { id: "sal-01-06-47", titre: "Laisser pendre les bras ; croiser les mains : interprétations", titre_ar: "وَسَدْلُ يَدَيْهِ وَهَلْ يَجُوزُ الْقَبْضُ فِي النَّفْلِ أَوْ إنْ طَوَّلَ وَهَلْ كَرَاهَتُهُ فِي الْفَرْضِ لِلِاعْتِمَادِ أَوْ خِيفَةَ اعْتِقَادِ وُجُوبِهِ أَوْ إظْهَارِ خُشُوعٍ تَأْوِيلَاتٌ" }, /* p. 541 ; « ص » : « وَسَدَلَ » */
                { id: "sal-01-06-48", titre: "Poser les mains avant les genoux en se prosternant", titre_ar: "وَتَقْدِيمُ يَدَيْهِ فِي سُجُودِهِ" }, /* p. 541 */
                { id: "sal-01-06-49", titre: "Les lever après les genoux en se relevant", titre_ar: "وَتَأْخِيرُهُمَا عِنْدَ الْقِيَامِ" }, /* p. 541 */
                { id: "sal-01-06-50", titre: "Fermer la main droite au tashahhud, index et pouce tendus", titre_ar: "وَعَقْدُ يُمْنَاهُ فِي تَشَهُّدَيْهِ الثَّلَاثَ مَادًّا السَّبَّابَةَ وَالْإِبْهَامَ" }, /* p. 541 ; « ص » : « وَعَقْدُهُ » */
                { id: "sal-01-06-51", titre: "Remuer l'index sans cesse", titre_ar: "وَتَحْرِيكُهَا دَائِمًا" }, /* p. 542 */
                { id: "sal-01-06-52", titre: "Tourner à droite pour le salut", titre_ar: "وَتَيَامُنٌ بِالسَّلَامِ" }, /* p. 542 */
                { id: "sal-01-06-53", titre: "L'invocation au second tashahhud", titre_ar: "وَدُعَاءٌ بِتَشَهُّدٍ ثَانٍ" }, /* p. 543 */
                { id: "sal-01-06-54", titre: "Les mots du tashahhud et la prière sur le Prophète : sunna ou mérite ? (divergence)", titre_ar: "وَهَلْ لَفْظُ التَّشَهُّدِ وَالصَّلَاةِ عَلَى النَّبِيِّ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ سُنَّةٌ أَوْ فَضِيلَةٌ خِلَافٌ" }, /* p. 543 */
                { id: "sal-01-06-54b", titre: "Pas de basmala dans le tashahhud", titre_ar: "وَلَا بَسْمَلَةَ فِيهِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 251 */
                { id: "sal-01-06-55", titre: "La basmala et la formule de refuge, permises dans la surérogatoire", titre_ar: "وَجَازَتْ كَتَعَوُّذٍ بِنَفْلٍ" }, /* p. 544 */
                { id: "sal-01-06-56", titre: "… réprouvées dans l'obligatoire", titre_ar: "وَكُرِهَا بِفَرْضٍ" }, /* p. 544 */
                { id: "sal-01-06-57", titre: "Réprouvé : l'invocation avant la récitation", titre_ar: "كَدُعَاءٍ قَبْلَ قِرَاءَةٍ" }, /* p. 544 */
                { id: "sal-01-06-58", titre: "… après la Fātiḥa", titre_ar: "وَبَعْدَ فَاتِحَةٍ" }, /* p. 544 */
                { id: "sal-01-06-59", titre: "… pendant la Fātiḥa ou la sourate", titre_ar: "وَأَثْنَاءَهَا وَأَثْنَاءَ سُورَةٍ" }, /* p. 544 */
                { id: "sal-01-06-59b", titre: "… dans l'inclinaison, et avant le tashahhud", titre_ar: "وَرُكُوعٍ وَقَبْلَ تَشَهُّدٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 252 */
                { id: "sal-01-06-60", titre: "… après le salut de l'imam", titre_ar: "وَبَعْدَ سَلَامِ إمَامٍ" }, /* p. 545 ; « ص » : « صَلَاةِ » */
                { id: "sal-01-06-61", titre: "… dans le premier tashahhud", titre_ar: "وَتَشَهُّدٍ أَوَّلٍ" }, /* p. 545 */
                { id: "sal-01-06-62", titre: "Mais non entre les deux prosternations", titre_ar: "لَا بَيْنَ سَجْدَتَيْهِ" }, /* p. 545 */
                { id: "sal-01-06-62b", titre: "Invoquer ce qu'on veut, même pour ce monde, et nommer qui on veut", titre_ar: "وَدَعَا بِمَا أَحَبَّ وَإِنْ لِدُنْيَا وَسَمَّى مَنْ أَحَبَّ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 252 */
                { id: "sal-01-06-63", titre: "« Ô untel, qu'Allah te fasse ceci » ne rend pas la prière nulle", titre_ar: "وَلَوْ قَالَ يَا فُلَانُ فَعَلَ اللَّهُ بِك كَذَا لَمْ تَبْطُلْ" }, /* p. 545 */
                { id: "sal-01-06-64", titre: "Réprouvé : se prosterner sur un tissu, non sur une natte", titre_ar: "وَكُرِهَ سُجُودٌ عَلَى ثَوْبٍ لَا حَصِيرٍ وَتَرْكُهُ أَحْسَنُ" }, /* p. 545 */
                { id: "sal-01-06-64b", titre: "Celui qui prie par gestes lève vers lui de quoi se prosterner", titre_ar: "وَرَفْعُ مُومٍ مَا يَسْجُدُ عَلَيْهِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 252 */
                { id: "sal-01-06-65", titre: "Se prosterner sur un pli du turban ou un bout de manche", titre_ar: "وَسُجُودٌ عَلَى كَوْرِ عِمَامَتِهِ أَوْ طَرَفِ كُمٍّ" }, /* p. 547 ; « ص » : « عِمَامَةٍ » */
                { id: "sal-01-06-65b", titre: "Déplacer des cailloux de l'ombre vers sa place, à la mosquée", titre_ar: "وَنَقْلُ حَصْبَاءَ مِنْ ظِلٍّ لَهُ بِمَسْجِدٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 253 */
                { id: "sal-01-06-66", titre: "Réciter le Coran dans l'inclinaison ou la prosternation", titre_ar: "وَقِرَاءَةٌ بِرُكُوعٍ أَوْ سُجُودٍ" }, /* p. 547–548 */
                { id: "sal-01-06-67", titre: "Une invocation exclusive", titre_ar: "وَدُعَاءٌ خَاصٌّ" }, /* p. 548 */
                { id: "sal-01-06-68", titre: "… ou en langue étrangère, pour qui sait l'arabe", titre_ar: "أَوْ بِعَجَمِيَّةٍ لِقَادِرٍ" }, /* p. 548 */
                { id: "sal-01-06-69", titre: "Se retourner sans besoin", titre_ar: "وَالْتِفَاتٌ بِلَا حَاجَةٍ" }, /* p. 548 ; « ص » sans « بِلَا حَاجَةٍ » */
                { id: "sal-01-06-70", titre: "Croiser les doigts, les faire craquer", titre_ar: "وَتَشْبِيكُ أَصَابِعَ وَفَرْقَعَتُهَا" }, /* p. 550 */
                { id: "sal-01-06-71", titre: "S'accroupir (iqʿāʾ)", titre_ar: "وَإِقْعَاءٌ" }, /* p. 550 */
                { id: "sal-01-06-72", titre: "Les mains sur les hanches", titre_ar: "وَتَخَصُّرٌ" }, /* p. 550 */
                { id: "sal-01-06-73", titre: "Fermer les yeux", titre_ar: "وَتَغْمِيضُ بَصَرِهِ" }, /* p. 550 */
                { id: "sal-01-06-74", titre: "Lever un pied, poser un pied sur l'autre", titre_ar: "وَرَفْعُهُ رِجْلًا وَوَضْعُ قَدَمٍ عَلَى أُخْرَى" }, /* p. 550 */
                { id: "sal-01-06-75", titre: "Joindre les deux pieds", titre_ar: "وَإِقْرَانُهُمَا" }, /* p. 551 */
                { id: "sal-01-06-76", titre: "Penser aux choses de ce monde", titre_ar: "وَتَفَكُّرٌ بِدُنْيَوِيٍّ" }, /* p. 551 */
                { id: "sal-01-06-77", titre: "Porter quelque chose dans la manche ou la bouche", titre_ar: "وَحَمْلُ شَيْءٍ بِكُمٍّ أَوْ فَمٍ" }, /* p. 551 */
                { id: "sal-01-06-78", titre: "Décorer le mur de la qibla", titre_ar: "وَتَزْوِيقُ قِبْلَةٍ" }, /* p. 551 */
                { id: "sal-01-06-79", titre: "Placer exprès un Coran devant soi pour prier vers lui", titre_ar: "وَتَعَمُّدُ مُصْحَفٍ فِيهِ لِيُصَلِّيَ لَهُ" }, /* p. 552 */
                { id: "sal-01-06-80", titre: "Jouer avec sa barbe ou autre chose", titre_ar: "وَعَبَثٌ بِلِحْيَةٍ أَوْ غَيْرِهَا" }, /* p. 552 */
                { id: "sal-01-06-80b", titre: "Bâtir une mosquée qui n'est pas carrée ; y prier : deux avis", titre_ar: "كَبِنَاءِ مَسْجِدٍ غَيْرِ مُرَبَّعٍ وَفِي كُرْهِ الصَّلَاةِ بِهِ قَوْلَانِ" } /* absent du « ص » ; al-Dardīr, t. 1, p. 255 */
              ]
            },
            /* sal-01-07 — déjà présent dans data/plan.js (titre, masāʾil vides) : ses masāʾil sont ajoutées ici (v1.4) */
            {
              id: "sal-01-07",
              titre: "La station debout et ce qui la remplace",
              masail: [
                { id: "sal-01-07-01", titre: "Se tenir debout dans la prière obligatoire, sauf difficulté", titre_ar: "يَجِبُ بِفَرْضٍ قِيَامٌ إلَّا لِمَشَقَّةٍ" }, /* t. 2, p. 2 */
                { id: "sal-01-07-01b", titre: "… ou crainte d'un mal, comme pour le tayammum", titre_ar: "أَوْ لِخَوْفِهِ بِهِ فِيهَا أَوْ قَبْلُ ضَرَرًا كَالتَّيَمُّمِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 256 */
                { id: "sal-01-07-01c", titre: "Celui qui ne peut se tenir debout sans lâcher un vent", titre_ar: "كَخُرُوجِ رِيحٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 256 */
                { id: "sal-01-07-02", titre: "Sinon, debout en s'appuyant ; pas sur une personne en janāba ou en règles", titre_ar: "ثُمَّ اسْتِنَادٌ لَا لِجُنُبٍ وَحَائِضٍ وَلَهُمَا أَعَادَ بِوَقْتٍ" }, /* t. 2, p. 3 */
                { id: "sal-01-07-02b", titre: "Sinon, assis : sans appui, puis appuyé", titre_ar: "ثُمَّ جُلُوسٌ كَذَلِكَ" }, /* t. 2, p. 3 ; « ص » joint au précédent, sans « كَذَلِكَ » */
                { id: "sal-01-07-03", titre: "S'asseoir en tailleur à la place de la station debout", titre_ar: "وَتَرَبَّعَ كَالْمُتَنَفِّلِ وَغَيَّرَ جِلْسَتَهُ بَيْنَ سَجْدَتَيْهِ" }, /* t. 2, p. 3 ; « ص » : les deux premiers mots */
                { id: "sal-01-07-04", titre: "S'appuyer alors qu'on peut tenir seul", titre_ar: "وَلَوْ سَقَطَ قَادِرٌ بِزَوَالِ عِمَادٍ بَطَلَتْ وَإِلَّا كُرِهَ" }, /* t. 2, p. 4 ; « ص » sans « وَإِلَّا كُرِهَ » */
                { id: "sal-01-07-04b", titre: "Sinon, couché : sur le côté droit, puis le gauche, puis le dos", titre_ar: "ثُمَّ نُدِبَ عَلَى أَيْمَنَ ثُمَّ أَيْسَرَ ثُمَّ ظَهْرٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 258 */
                { id: "sal-01-07-04c", titre: "Faire par gestes ce qu'on ne peut pas faire", titre_ar: "وَأَوْمَأَ عَاجِزٌ إلَّا عَنْ الْقِيَامِ وَمَعَ الْجُلُوسِ أَوْمَأَ لِلسُّجُودِ مِنْهُ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 258 */
                { id: "sal-01-07-04d", titre: "Se pencher autant qu'on peut ? Se prosterner sur le nez ? (interprétations)", titre_ar: "وَهَلْ يَجِبُ فِيهِ الْوُسْعُ وَيُجْزِئُ إنْ سَجَدَ عَلَى أَنْفِهِ تَأْوِيلَانِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 259 */
                { id: "sal-01-07-04e", titre: "Les mains, le turban, dans la prosternation par gestes (interprétations)", titre_ar: "وَهَلْ يُومِئُ بِيَدَيْهِ أَوْ يَضَعُهُمَا عَلَى الْأَرْضِ وَهُوَ الْمُخْتَارُ كَحَسْرِ عِمَامَتِهِ بِسُجُودٍ تَأْوِيلَانِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 259–260 */
                { id: "sal-01-07-04f", titre: "Celui qui, une fois prosterné, ne peut plus se relever", titre_ar: "وَإِنْ قَدَرَ عَلَى الْكُلِّ وَإِنْ سَجَدَ لَا يَنْهَضُ أَتَمَّ رَكْعَةً ثُمَّ جَلَسَ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 260 */
                { id: "sal-01-07-05", titre: "Celui qui va mieux pendant la prière", titre_ar: "وَإِنْ خَفَّ مَعْذُورٌ انْتَقَلَ لِلْأَعْلَى" }, /* t. 2, p. 5 */
                { id: "sal-01-07-06", titre: "Celui qui ne peut réciter la Fātiḥa debout", titre_ar: "وَإِنْ عَجَزَ عَنْ فَاتِحَةٍ قَائِمًا جَلَسَ" }, /* t. 2, p. 5 */
                { id: "sal-01-07-06b", titre: "Celui qui ne peut plus rien faire, sinon l'intention ou un geste des yeux", titre_ar: "وَإِنْ لَمْ يَقْدِرْ إلَّا عَلَى نِيَّةٍ أَوْ مَعَ إيمَاءٍ بِطَرْفٍ فَقَالَ وَغَيْرُهُ لَا نَصَّ وَمُقْتَضَى الْمَذْهَبِ الْوُجُوبُ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 261 */
                { id: "sal-01-07-07", titre: "Se faire opérer de l'œil, si l'on doit ensuite prier assis ou couché", titre_ar: "وَجَازَ قَدْحُ عَيْنٍ أَدَّى لِجُلُوسٍ لَا اسْتِلْقَاءٍ فَيُعِيدُ أَبَدًا وَصُحِّحَ عُذْرُهُ أَيْضًا" }, /* t. 2, p. 6 ; « ص » jusqu'à « اسْتِلْقَاءٍ » */
                { id: "sal-01-07-08", titre: "Couvrir une place impure d'un tissu pur pour y prier", titre_ar: "وَلِمَرِيضٍ سَتْرُ نَجَسٍ بِطَاهِرٍ لِيُصَلِّيَ عَلَيْهِ كَالصَّحِيحِ عَلَى الْأَرْجَحِ" }, /* t. 2, p. 6 ; « ص » jusqu'à « بِطَاهِرٍ » */
                { id: "sal-01-07-09", titre: "Prier assis une surérogatoire", titre_ar: "وَلِمُتَنَفِّلٍ جُلُوسٌ وَلَوْ فِي أَثْنَائِهَا" }, /* t. 2, p. 6 */
                { id: "sal-01-07-10", titre: "… sauf si l'on s'est engagé à la finir debout", titre_ar: "إنْ لَمْ يَدْخُلْ عَلَى الْإِتْمَامِ" }, /* t. 2, p. 7 */
                { id: "sal-01-07-10b", titre: "Mais non couché, même dès le début", titre_ar: "لَا اضْطِجَاعٌ وَإِنْ أَوَّلًا" } /* absent du « ص » ; al-Dardīr, t. 1, p. 262 */
              ]
            },
            /* sal-01-08 — déjà présent dans data/plan.js (titre, masāʾil vides) : ses masāʾil sont ajoutées ici */
            {
              id: "sal-01-08",
              titre: "Le rattrapage des prières manquées",
              masail: [
                { id: "sal-01-08-01a", titre: "Rattraper toute prière manquée, sans tarder", titre_ar: "وَجَبَ قَضَاءُ فَائِتَةٍ مُطْلَقًا" }, /* t. 2, p. 7 ; un seul segment, quatre sous-fiches */
                { id: "sal-01-08-01b", titre: "Rattraper la prière telle qu'elle était due", titre_ar: "صِفَةُ قَضَاءِ الْفَائِتَةِ" }, /* t. 2, p. 8 */
                { id: "sal-01-08-01c", titre: "Pas de surérogatoires tant qu'il reste des prières à rattraper", titre_ar: "تَنَفُّلُ مَنْ عَلَيْهِ فَوَائِتُ" }, /* t. 2, p. 7 */
                { id: "sal-01-08-01d", titre: "Prières dont on ignore le nombre ; simple doute", titre_ar: "الشَّكُّ فِي الْفَوَائِتِ" }, /* t. 2, p. 8 */
                { id: "sal-01-08-01e", titre: "Le ẓuhr avant le ʿaṣr, le maghrib avant le ʿishāʾ", titre_ar: "وَمَعَ ذِكْرٍ تَرْتِيبُ حَاضِرَتَيْنِ شَرْطًا" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 265 */
                { id: "sal-01-08-02", titre: "Rattraper les prières manquées dans leur ordre", titre_ar: "وَالْفَوَائِتِ فِي أَنْفُسِهَا" }, /* t. 2, p. 9 */
                { id: "sal-01-08-02b", titre: "Peu de prières manquées : les faire avant celle du moment", titre_ar: "وَيَسِيرِهَا مَعَ حَاضِرَةٍ وَإِنْ خَرَجَ وَقْتُهَا وَهَلْ أَرْبَعٌ أَوْ خَمْسٌ خِلَافٌ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 266 */
                { id: "sal-01-08-02c", titre: "Avoir fait d'abord la prière du moment", titre_ar: "فَإِنْ خَالَفَ وَلَوْ عَمْدًا أَعَادَ بِوَقْتِ الضَّرُورَةِ وَفِي إعَادَةِ مَأْمُومِهِ خِلَافٌ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 266 */
                { id: "sal-01-08-03", titre: "Se souvenir d'une prière manquée en priant seul", titre_ar: "وَإِنْ ذَكَرَ الْيَسِيرَ فِي صَلَاةٍ وَلَوْ جُمُعَةً قَطَعَ فَذٌّ وَشَفَعَ إنْ رَكَعَ" }, /* t. 2, p. 10 ; « ص » : « قَطَعَ فَذٌّ » */
                { id: "sal-01-08-04", titre: "Se souvenir d'une prière manquée en étant imam", titre_ar: "وَإِمَامٌ وَمَأْمُومُهُ" }, /* t. 2, p. 10 ; « ص » : « وَإِمَامٌ » */
                { id: "sal-01-08-04b", titre: "Se souvenir d'une prière manquée derrière un imam", titre_ar: "لَا مُؤْتَمٌّ فَيُعِيدُ فِي الْوَقْتِ وَلَوْ جُمُعَةً" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 267 */
                { id: "sal-01-08-05", titre: "Se souvenir d'une prière manquée quand on a presque fini", titre_ar: "وَكَمَّلَ فَذٌّ بَعْدَ شَفْعٍ مِنْ الْمَغْرِبِ كَثَلَاثٍ مِنْ غَيْرِهَا" }, /* t. 2, p. 10 */
                { id: "sal-01-08-06a", titre: "Ne plus savoir quelle prière on a manquée", titre_ar: "وَإِنْ جَهِلَ عَيْنَ مَنْسِيَّةٍ مُطْلَقًا صَلَّى خَمْسًا" }, /* t. 2, p. 11 ; un seul segment, neuf sous-fiches */
                { id: "sal-01-08-06b", titre: "Connaître la prière manquée, sans savoir de quel jour", titre_ar: "وَإِنْ عَلِمَهَا دُونَ يَوْمِهَا صَلَّاهَا نَاوِيًا لَهُ" }, /* t. 2, p. 11 */
                { id: "sal-01-08-06c", titre: "Deux prières qui se suivent, sans savoir lesquelles", titre_ar: "وَإِنْ نَسِيَ صَلَاةً وَثَانِيَتَهَا صَلَّى سِتًّا وَنُدِبَ تَقْدِيمُ ظُهْرٍ" }, /* t. 2, p. 11 */
                { id: "sal-01-08-06d", titre: "Deux prières séparées par d'autres, sans savoir lesquelles", titre_ar: "وَفِي ثَالِثَتِهَا أَوْ رَابِعَتِهَا أَوْ خَامِسَتِهَا كَذَلِكَ يُثَنِّي بِالْمَنْسِيِّ" }, /* t. 2, p. 11 */
                { id: "sal-01-08-06e", titre: "La même prière de deux jours, sans savoir laquelle", titre_ar: "وَصَلَّى الْخَمْسَ مَرَّتَيْنِ فِي سَادِسَتِهَا وَحَادِيَةَ عَشْرَتِهَا" }, /* t. 2, p. 11 */
                { id: "sal-01-08-06f", titre: "Deux prières connues de deux jours, sans savoir laquelle vient d'abord", titre_ar: "وَفِي صَلَاتَيْنِ مِنْ يَوْمَيْنِ مُعَيَّنَتَيْنِ لَا يَدْرِي السَّابِقَةَ صَلَّاهُمَا وَأَعَادَ الْمُبْتَدَأَةَ" }, /* t. 2, p. 12 */
                { id: "sal-01-08-06g", titre: "Ne plus savoir si on les a manquées en voyage", titre_ar: "وَمَعَ الشَّكِّ فِي الْقَصْرِ أَعَادَ إثْرَ كُلِّ حَضَرِيَّةٍ سَفَرِيَّةً" }, /* t. 2, p. 12 */
                { id: "sal-01-08-06h", titre: "Trois à cinq prières connues, sans savoir dans quel ordre", titre_ar: "وَثَلَاثًا كَذَلِكَ سَبْعًا وَأَرْبَعًا ثَلَاثَ عَشْرَةَ وَخَمْسًا إحْدَى وَعِشْرِينَ" }, /* t. 2, p. 12 */
                { id: "sal-01-08-06i", titre: "Trois à cinq prières qui se suivent, sans savoir la première", titre_ar: "وَصَلَّى فِي ثَلَاثٍ مُرَتَّبَةٍ مِنْ يَوْمٍ لَا يَعْلَمُ الْأُولَى سَبْعًا وَأَرْبَعًا ثَمَانِيًا وَخَمْسًا تِسْعًا" } /* t. 2, p. 12 */
              ]
            }
          ]
        }
      ]
    }
  ]
});
