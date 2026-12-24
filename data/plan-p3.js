/* Données — Plan du cours, suite 3 — v1.4 — appelée par data/manifeste.js juste après data/plan-p2.js (B0 v1.5, contrat v1.18).
   Complète le plan par App.data.completerPlan : les nœuds déjà présents dans data/plan.js (même id) sont complétés,
   les nouveaux ajoutés à la suite. Extrait du texte lu (étape 2), jamais écrit de mémoire.
   data/plan-p2.js (v1.19, ≈ 180 Ko) est figé.
   v1.0 : faṣl sal-01-17 (« فَصْلٌ رُخِّصَ لِقِتَالٍ جَائِزٍ », la prière de la peur), 27 segments : 13 lemmes du « ص » de Mawāhib (t. 2, p. 185–189,
          Shamela 569/735–739) et 14 segments absents du « ص », d'après al-Dardīr (t. 1, p. 391–396, Shamela 21604/390–395), contrôlés
          sur al-Kharashī (91/447–451), al-Mawwāq (21611/709–715) et le Mukhtaṣar seul (11355/65–66) (unité 211, n° 1296, 1297).
   v1.1 : faṣl sal-01-18 (« فَصْلٌ سُنَّ لِعِيدٍ رَكْعَتَانِ », la prière des deux fêtes), 46 segments : 30 lemmes du « ص » de Mawāhib (t. 2,
          p. 189–199, Shamela 569/739–749) et 16 segments absents du « ص », d'après al-Dardīr (t. 1, p. 396–401, Shamela 21604/395–400),
          contrôlés sur al-Kharashī (91/452–459), al-Mawwāq (21611/716–730), ʿUlaysh (21614/447–457) et le Mukhtaṣar seul
          (11355/67–68) (unité 216, n° 1305, 1306).
   v1.2 : faṣl sal-01-19 (« فَصْلٌ سُنَّ وَإِنْ لِعَمُودِيٍّ … », la prière de l'éclipse), 17 segments : 15 lemmes du « ص » de Mawāhib (t. 2,
          p. 199–204, Shamela 569/749–754) et 2 segments absents du « ص », d'après al-Dardīr (t. 1, p. 401–405, Shamela 21604/400–404),
          contrôlés sur al-Kharashī (91/460–463), al-Mawwāq (21611/731–739), ʿUlaysh (21614/457–462) et le Mukhtaṣar seul
          (11355/69) (unité 224, n° 1331, 1332).
   v1.3 : faṣl sal-01-20 (« فَصْلٌ سُنَّ الِاسْتِسْقَاءُ … », la prière pour la pluie), 18 segments : 11 lemmes du « ص » de Mawāhib (t. 2,
          p. 205–207, Shamela 569/755–757), rangés dans l'ordre du matn, et 7 segments absents du « ص », d'après al-Dardīr (t. 1,
          p. 405–407, Shamela 21604/404–406), contrôlés sur al-Kharashī (91/463–466), al-Mawwāq (21611/740–745), ʿUlaysh
          (21614/463–466) et le Mukhtaṣar seul (11355/70) (unité 228, n° 1342, 1343).
   v1.4 : titre de sal-01-20-11b corrigé : la réserve « وَفِيهِ نَظَرٌ » est d'al-Māzirī, non de Khalīl (unité 231, n° 1355). */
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
            /* sal-01-17 — déjà présent dans data/plan.js (titre, masāʾil vides) : ses masāʾil sont ajoutées ici */
            {
              id: "sal-01-17",
              titre: "La prière de la peur",
              masail: [
                { id: "sal-01-17-01", titre: "Une facilité accordée lors d'un combat permis", titre_ar: "رُخِّصَ لِقِتَالٍ جَائِزٍ" }, /* t. 2, p. 185 */
                { id: "sal-01-17-01b", titre: "Condition : une partie des hommes peut cesser le combat", titre_ar: "أَمْكَنَ تَرْكُهُ لِبَعْضٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 391 */
                { id: "sal-01-17-02", titre: "L'imam peut alors répartir les hommes en groupes", titre_ar: "قَسْمُهُمْ" }, /* t. 2, p. 185 ; al-Kharashī et le Mukhtaṣar seul : « لِبَعْضِ قِسْمِهِمْ » (n° 1297) */
                { id: "sal-01-17-02b", titre: "Même s'ils font face à la qibla", titre_ar: "وَإِنْ وِجَاهَ الْقِبْلَةِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 391 */
                { id: "sal-01-17-02c", titre: "Ou s'ils prient sur leurs montures", titre_ar: "أَوْ عَلَى دَوَابِّهِمْ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 391 */
                { id: "sal-01-17-03", titre: "Deux groupes, pas davantage", titre_ar: "قِسْمَيْنِ" }, /* t. 2, p. 185 */
                { id: "sal-01-17-04", titre: "L'imam leur apprend comment prier ainsi", titre_ar: "وَعَلَّمَهُمْ" }, /* t. 2, p. 186 ; « ص » et al-Kharashī : « وَعِلْمُهُمْ » ; al-Dardīr et al-Mawwāq : « وَعَلَّمَهُمْ » (n° 1296) */
                { id: "sal-01-17-04b", titre: "Il prie avec l'appel et l'iqāma", titre_ar: "وَصَلَّى بِأَذَانٍ وَإِقَامَةٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 392 */
                { id: "sal-01-17-05", titre: "Avec le premier groupe : une rakʿa si la prière en compte deux, sinon deux", titre_ar: "بِالْأُولَى فِي الثُّنَائِيَّةِ رَكْعَةً وَإِلَّا فَرَكْعَتَيْنِ" }, /* t. 2, p. 186 ; « ص » : « فِي الثُّنَائِيَّةِ » ; complété d'après al-Dardīr (t. 1, p. 392) ; « فَرَكْعَتَيْنِ » : al-Kharashī et al-Mawwāq ; al-Dardīr (« فَ » hors du matn) et le Mukhtaṣar seul : « وَإِلَّا رَكْعَتَيْنِ » ; al-Kharashī : « بِالْأَوْلَى » (n° 1297) */
                { id: "sal-01-17-06", titre: "Prière de deux rakʿa : l'imam attend debout, en silence, en invoquant ou en récitant", titre_ar: "ثُمَّ قَامَ سَاكِتًا أَوْ دَاعِيًا أَوْ قَارِئًا فِي الثُّنَائِيَّةِ" }, /* t. 2, p. 186 */
                { id: "sal-01-17-07", titre: "Autres prières : attend-il debout ou assis ? Les transmissions divergent", titre_ar: "وَفِي قِيَامِهِ بِغَيْرِهَا تَرَدُّدٌ" }, /* t. 2, p. 186–187 */
                { id: "sal-01-17-07b", titre: "Le premier groupe termine seul sa prière et s'en va", titre_ar: "وَأَتَمَّتْ الْأُولَى وَانْصَرَفَتْ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 392 */
                { id: "sal-01-17-07c", titre: "L'imam finit avec le second groupe et salue ; ce groupe complète ensuite", titre_ar: "ثُمَّ صَلَّى بِالثَّانِيَةِ مَا بَقِيَ وَسَلَّمَ فَأَتَمُّوا لِأَنْفُسِهِمْ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 393 */
                { id: "sal-01-17-08", titre: "Prier avec deux imams, ou certains seuls : c'est valable", titre_ar: "وَلَوْ صَلَّوْا بِإِمَامَيْنِ أَوْ بَعْضٌ فَذًّا جَازَ" }, /* t. 2, p. 187 */
                { id: "sal-01-17-08b", titre: "Si personne ne peut quitter le combat : retarder jusqu'à la fin du temps de choix", titre_ar: "وَإِنْ لَمْ يُمْكِنْ أَخَّرُوا لِآخِرِ الِاخْتِيَارِيِّ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 393 ; al-Kharashī et le Mukhtaṣar seul : « أَخَّرَ وَالْآخَرُ الِاخْتِيَارِيُّ » (n° 1297) */
                { id: "sal-01-17-08c", titre: "Puis prier par gestes", titre_ar: "وَصَلَّوْا إيمَاءً" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 393 ; al-Dardīr : « صَلُّوا » (n° 1297) */
                { id: "sal-01-17-09", titre: "De même si un ennemi les surprend pendant la prière", titre_ar: "كَأَنْ دَهَمَهُمْ عَدُوٌّ بِهَا" }, /* t. 2, p. 187 ; al-Dardīr : « دَهِمَهُمْ » (n° 1297) */
                { id: "sal-01-17-09b", titre: "Permis par nécessité : marcher, éperonner sa monture, frapper de la lance", titre_ar: "وَحَلَّ لِلضَّرُورَةِ مَشْيٌ وَرَكْضٌ وَطَعْنٌ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 394 */
                { id: "sal-01-17-10", titre: "Permis aussi : ne pas se tourner vers la qibla", titre_ar: "وَعَدَمُ تَوَجُّهٍ" }, /* t. 2, p. 188 */
                { id: "sal-01-17-10b", titre: "Permis aussi : parler, si l'on en a besoin", titre_ar: "وَكَلَامٌ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 394 */
                { id: "sal-01-17-11", titre: "Permis aussi : garder un objet souillé", titre_ar: "وَإِمْسَاكُ مُلَطَّخٍ" }, /* t. 2, p. 188 */
                { id: "sal-01-17-12", titre: "Si le danger cesse pendant la prière, on l'achève normalement", titre_ar: "وَإِنْ أَمِنُوا بِهَا أُتِمَّتْ صَلَاةَ أَمْنٍ" }, /* t. 2, p. 188 ; al-Mawwāq : « أَتَمَّتْ » (n° 1297) */
                { id: "sal-01-17-12b", titre: "S'il cesse après, on ne la refait pas", titre_ar: "وَبَعْدَهَا لَا إعَادَةَ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 394 */
                { id: "sal-01-17-12c", titre: "Ni si l'on a pris à tort des gens pour l'ennemi", titre_ar: "كَسَوَادٍ ظُنَّ عَدُوًّا فَظَهَرَ نَفْيُهُ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 394 */
                { id: "sal-01-17-12d", titre: "Oubli de l'imam avec le premier groupe : ce groupe se prosterne après avoir complété sa prière", titre_ar: "وَإِنْ سَهَا مَعَ الْأُولَى سَجَدَتْ بَعْدَ إكْمَالِهَا" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 394 */
                { id: "sal-01-17-12e", titre: "Le second groupe : prosternation d'avant le salut avec l'imam, celle d'après une fois sa prière complétée", titre_ar: "وَإِلَّا سَجَدَتْ الْقَبْلِيَّ مَعَهُ وَالْبَعْدِيَّ بَعْدَ الْقَضَاءِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 395 */
                { id: "sal-01-17-13", titre: "Une rakʿa par groupe dans une prière de trois ou quatre : quelles prières sont nulles ?", titre_ar: "وَإِنْ صَلَّى فِي ثُلَاثِيَّةٍ أَوْ رُبَاعِيَّةٍ بِكُلٍّ رَكْعَةً بَطَلَتْ الْأُولَى وَالثَّالِثَةُ فِي الرُّبَاعِيَّةِ كَغَيْرِهِمَا عَلَى الْأَرْجَحِ وَصُحِّحَ خِلَافُهُ" } /* t. 2, p. 188–189 ; « ص » : jusqu'à « الْأَرْجَحِ » ; complété d'après al-Dardīr (t. 1, p. 395) ; al-Kharashī, al-Mawwāq et le Mukhtaṣar seul : « بِكُلِّ رَكْعَةٍ » ; al-Dardīr : « وَالثَّالِثَةِ » (n° 1297) */
              ]
            },
            /* sal-01-18 — déjà présent dans data/plan.js (titre, masāʾil vides) : ses masāʾil sont ajoutées ici */
            {
              id: "sal-01-18",
              titre: "La prière des deux fêtes",
              masail: [
                { id: "sal-01-18-01", titre: "Deux rakʿa, sunna pour chacune des deux fêtes", titre_ar: "سُنَّ لِعِيدٍ رَكْعَتَانِ" }, /* t. 2, p. 189 */
                { id: "sal-01-18-02", titre: "Qui est concerné : celui qui est tenu à la prière du vendredi", titre_ar: "لِمَأْمُورِ الْجُمُعَةِ" }, /* t. 2, p. 189–190 */
                { id: "sal-01-18-02b", titre: "Son temps : du moment où les surérogatoires redeviennent permises jusqu'au déclin du soleil", titre_ar: "مِنْ حِلِّ النَّافِلَةِ لِلزَّوَالِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 396 */
                { id: "sal-01-18-03", titre: "On n'appelle pas les gens en disant « aṣ-ṣalāt jāmiʿa »", titre_ar: "وَلَا يُنَادَى الصَّلَاةُ جَامِعَةٌ" }, /* t. 2, p. 191 ; « ص », al-Mawwāq, ʿUlaysh et le Mukhtaṣar seul : « يُنَادِي » ; al-Dardīr et al-Kharashī : « يُنَادَى » (n° 1305) */
                { id: "sal-01-18-04", titre: "Première rakʿa : sept takbīr, en comptant celui d'entrée", titre_ar: "وَافْتَتَحَ بِسَبْعِ تَكْبِيرَاتٍ بِالْإِحْرَامِ" }, /* t. 2, p. 191 */
                { id: "sal-01-18-05", titre: "Seconde rakʿa : cinq takbīr, sans compter celui du lever", titre_ar: "ثُمَّ بِخَمْسٍ غَيْرِ الْقِيَامِ" }, /* t. 2, p. 192 ; al-Kharashī et le Mukhtaṣar seul : « غَيْرَ » (n° 1306) */
                { id: "sal-01-18-06", titre: "Les takbīr se suivent ; l'imam laisse seulement aux fidèles le temps de dire le leur, sans rien réciter", titre_ar: "مُوَالًى إلَّا بِتَكْبِيرِ الْمُؤْتَمِّ بِلَا قَوْلٍ" }, /* t. 2, p. 192 ; « ص » et al-Kharashī : « مُوَالٍ » (n° 1305) ; « ص » jusqu'à « الْمُؤْتَمِّ » ; complété d'après al-Dardīr (t. 1, p. 397) */
                { id: "sal-01-18-06b", titre: "Celui qui n'entend pas l'imam estime le moment de chaque takbīr", titre_ar: "وَتَحَرَّاهُ مُؤْتَمٌّ لَمْ يَسْتَمِعْ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 397 ; al-Kharashī et al-Mawwāq : « لَمْ يَسْمَعْ » (n° 1306) */
                { id: "sal-01-18-07", titre: "Takbīr oubliés : on les dit tant que l'on ne s'est pas incliné, avec une prosternation après le salut", titre_ar: "وَكَبَّرَ نَاسِيهِ إنْ لَمْ يَرْكَعْ وَسَجَدَ بَعْدَهُ" }, /* t. 2, p. 192 */
                { id: "sal-01-18-08", titre: "Si l'on s'est incliné, on continue ; prosternation avant le salut, sauf pour celui qui suit un imam", titre_ar: "وَإِلَّا تَمَادَى وَسَجَدَ غَيْرُ الْمُؤْتَمِّ قَبْلَهُ" }, /* t. 2, p. 192 */
                { id: "sal-01-18-09", titre: "Celui qui arrive pendant la récitation dit les takbīr", titre_ar: "وَمُدْرِكُ الْقِرَاءَةِ يُكَبِّرُ" }, /* t. 2, p. 192 */
                { id: "sal-01-18-10", titre: "Celui qui rejoint la seconde rakʿa en dit cinq", titre_ar: "فَمُدْرِكُ الثَّانِيَةِ يُكَبِّرُ خَمْسًا" }, /* t. 2, p. 192 */
                { id: "sal-01-18-11", titre: "Puis sept, avec celui du lever, dans la rakʿa qu'il rattrape", titre_ar: "ثُمَّ سَبْعًا بِالْقِيَامِ" }, /* t. 2, p. 193 */
                { id: "sal-01-18-12", titre: "Celui qui a manqué les deux rakʿa rattrape la première avec six takbīr", titre_ar: "وَإِنْ فَاتَتْ قَضَى الْأُولَى بِسِتٍّ" }, /* t. 2, p. 193 */
                { id: "sal-01-18-12b", titre: "Dit-il en plus le takbīr du lever ? Deux interprétations", titre_ar: "وَهَلْ بِغَيْرِ الْقِيَامِ تَأْوِيلَانِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 398 */
                { id: "sal-01-18-13", titre: "Recommandé : passer la nuit de la fête en adoration", titre_ar: "وَنُدِبَ إحْيَاءُ لَيْلَتِهِ" }, /* t. 2, p. 193 */
                { id: "sal-01-18-14", titre: "Recommandé : le lavage", titre_ar: "وَغُسْلٌ" }, /* t. 2, p. 193 */
                { id: "sal-01-18-15", titre: "De préférence après la prière du ṣubḥ", titre_ar: "وَبَعْدَ الصُّبْحِ" }, /* t. 2, p. 193 ; al-Kharashī : « وَغُسْلٌ بَعْدَ الصُّبْحِ » ; al-Dardīr en fait une recommandation à part (n° 1306) */
                { id: "sal-01-18-16", titre: "Recommandé : se parfumer et s'embellir, même si l'on ne va pas à la prière", titre_ar: "وَتَطَيُّبٌ وَتَزَيُّنٌ وَإِنْ لِغَيْرِ مُصَلٍّ" }, /* t. 2, p. 194 */
                { id: "sal-01-18-17", titre: "Recommandé : s'y rendre à pied", titre_ar: "وَمَشْيٌ فِي ذَهَابِهِ" }, /* t. 2, p. 194 */
                { id: "sal-01-18-18", titre: "Le jour de la rupture du jeûne : manger avant de partir", titre_ar: "وَفِطْرٌ قَبْلَهُ فِي الْفِطْرِ" }, /* t. 2, p. 194 */
                { id: "sal-01-18-19", titre: "Le jour du sacrifice : attendre pour manger", titre_ar: "وَتَأْخِيرُهُ فِي النَّحْرِ" }, /* t. 2, p. 194 */
                { id: "sal-01-18-20", titre: "Recommandé : sortir après le lever du soleil", titre_ar: "وَخُرُوجٌ بَعْدَ الشَّمْسِ" }, /* t. 2, p. 194 */
                { id: "sal-01-18-21", titre: "Recommandé : dire le takbīr en chemin, une fois le soleil levé", titre_ar: "وَتَكْبِيرٌ فِيهِ حِينَئِذٍ" }, /* t. 2, p. 195 ; le Mukhtaṣar seul : « فقه », faute (n° 1306) */
                { id: "sal-01-18-21b", titre: "Mais pas avant ; l'avis contraire a été jugé correct", titre_ar: "لَا قَبْلَهُ وَصُحِّحَ خِلَافُهُ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 399 ; al-Kharashī et le Mukhtaṣar seul : « وَصَحَّحَ خِلَافَهُ » (n° 1306) */
                { id: "sal-01-18-22", titre: "Le dire à voix haute", titre_ar: "وَجَهْرٌ بِهِ" }, /* t. 2, p. 195 ; al-Kharashī et le Mukhtaṣar seul : « وَجَهَرَ » (n° 1306) */
                { id: "sal-01-18-22b", titre: "Jusqu'à l'arrivée de l'imam, ou jusqu'au début de la prière ? Deux interprétations", titre_ar: "وَهَلْ لِمَجِيءِ الْإِمَامِ أَوْ لِقِيَامِهِ لِلصَّلَاةِ تَأْوِيلَانِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 399 ; le Mukhtaṣar seul : « بالصلاة » (n° 1306) */
                { id: "sal-01-18-22c", titre: "L'imam sacrifie sa bête sur le lieu de la prière", titre_ar: "وَنَحْرُهُ أُضْحِيَّتَهُ بِالْمُصَلَّى" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 399 */
                { id: "sal-01-18-23", titre: "Prier en plein air, sauf à La Mecque", titre_ar: "وَإِيقَاعُهَا بِهِ إلَّا بِمَكَّةَ" }, /* t. 2, p. 195 ; « ص » jusqu'à « بِهِ » ; complété d'après al-Dardīr (t. 1, p. 399) */
                { id: "sal-01-18-23b", titre: "Lever les mains au premier takbīr seulement", titre_ar: "وَرَفْعُ يَدَيْهِ فِي أُولَاهُ فَقَطْ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 400 */
                { id: "sal-01-18-23c", titre: "Réciter des sourates comme al-Aʿlā et ash-Shams", titre_ar: "وَقِرَاءَتُهَا بِكَسَبِّحْ وَالشَّمْسِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 400 */
                { id: "sal-01-18-23d", titre: "Deux sermons, comme le vendredi", titre_ar: "وَخُطْبَتَانِ كَالْجُمُعَةِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 400 */
                { id: "sal-01-18-24", titre: "Les écouter", titre_ar: "وَسَمَاعُهُمَا" }, /* t. 2, p. 196 */
                { id: "sal-01-18-24b", titre: "Se tourner vers celui qui les prononce", titre_ar: "وَاسْتِقْبَالُهُ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 400 */
                { id: "sal-01-18-24c", titre: "Les faire après la prière", titre_ar: "وَبَعْدِيَّتُهُمَا" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 400 ; al-Dardīr et ʿUlaysh : « وَبَعْدِيَّتِهِمَا » ; al-Kharashī et al-Mawwāq au nominatif (n° 1306) */
                { id: "sal-01-18-25", titre: "S'ils ont été faits avant, on les refait", titre_ar: "وَأُعِيدَتَا إنْ قُدِّمَتَا" }, /* t. 2, p. 197 */
                { id: "sal-01-18-25b", titre: "Les ouvrir et les parsemer de takbīr, sans nombre fixé", titre_ar: "وَاسْتِفْتَاحٌ بِتَكْبِيرٍ وَتَخَلُّلُهُمَا بِهِ بِلَا حَدٍّ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 400 */
                { id: "sal-01-18-26", titre: "La prière est recommandée à celui qui n'y est pas tenu, ou qui l'a manquée", titre_ar: "وَإِقَامَةُ مَنْ لَمْ يُؤْمَرْ بِهَا أَوْ فَاتَتْهُ" }, /* t. 2, p. 197 */
                { id: "sal-01-18-27", titre: "Dire le takbīr après quinze prières obligatoires", titre_ar: "وَتَكْبِيرُهُ إثْرَ خَمْسَ عَشْرَةَ فَرِيضَةً" }, /* t. 2, p. 198 ; « ص » : « فَرِيضَةٍ » ; « فَرِيضَةً » avec al-Dardīr et les autres témoins (n° 1305) */
                { id: "sal-01-18-27b", titre: "Après la prosternation d'oubli s'il y en a une ; à partir du ẓuhr du jour du sacrifice", titre_ar: "وَسُجُودِهَا الْبَعْدِيِّ مِنْ ظُهْرِ يَوْمِ النَّحْرِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 401 ; al-Kharashī et le Mukhtaṣar seul : « وَسُجُودُهَا الْبَعْدِيَّ » (n° 1306) */
                { id: "sal-01-18-27c", titre: "Pas après une surérogatoire, ni après une prière rattrapée ces jours-là", titre_ar: "لَا نَافِلَةٍ وَمَقْضِيَّةٍ فِيهَا مُطْلَقًا" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 401 ; al-Kharashī : « لَا نَافِلَةً وَمَقْضِيَّةً » (n° 1306) */
                { id: "sal-01-18-28", titre: "Celui qui l'a oublié le dit s'il s'en souvient peu après", titre_ar: "وَكَبَّرَ نَاسِيهِ إنْ قَرُبَ" }, /* t. 2, p. 198 */
                { id: "sal-01-18-28b", titre: "Le fidèle le dit même si l'imam l'a laissé", titre_ar: "وَالْمُؤْتَمُّ إنْ تَرَكَهُ إمَامُهُ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 401 ; al-Mawwāq : « وَمُؤْتَمٌّ » (n° 1306) */
                { id: "sal-01-18-28c", titre: "Sa formule : « Allāhu akbar », trois fois", titre_ar: "وَلَفْظُهُ وَهُوَ اللَّهُ أَكْبَرُ ثَلَاثًا" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 401 */
                { id: "sal-01-18-29", titre: "La formule plus longue est bonne aussi", titre_ar: "وَإِنْ قَالَ بَعْدَ تَكْبِيرَتَيْنِ لَا إلَهَ إلَّا اللَّهُ ثُمَّ تَكْبِيرَتَيْنِ وَلِلَّهِ الْحَمْدُ فَحَسَنٌ" }, /* t. 2, p. 198 ; « ص » : « ثُمَّ تَكْبِيرَتَيْنِ » seulement ; complété d'après al-Dardīr (t. 1, p. 401) */
                { id: "sal-01-18-30", titre: "Déconseillé : prier des surérogatoires en plein air avant ou après elle, mais non à la mosquée", titre_ar: "وَكُرِهَ تَنَفُّلٌ بِمُصَلًّى قَبْلَهَا وَبَعْدَهَا لَا بِمَسْجِدٍ فِيهِمَا" } /* t. 2, p. 198–199 ; « ص » : « أَوْ بَعْدَهَا » (n° 1305) ; al-Dardīr : « بِمُصَلَّى » ; al-Mawwāq : « إلَّا بِمَسْجِدٍ » (n° 1306) */
              ]
            },
            /* sal-01-19 — déjà présent dans data/plan.js (titre, masāʾil vides) : ses masāʾil sont ajoutées ici */
            {
              id: "sal-01-19",
              titre: "La prière de l'éclipse",
              masail: [
                { id: "sal-01-19-01", titre: "Une sunna, même pour les gens des tentes et le voyageur qui n'est pas pressé", titre_ar: "سُنَّ وَإِنْ لِعَمُودِيٍّ وَمُسَافِرٍ لَمْ يَجِدَّ سَيْرُهُ" }, /* t. 2, p. 199–200 ; « ص » : « لَمْ يُجِدَّ سَيْرَهُ » (n° 1331) ; al-Kharashī et le Mukhtaṣar seul : « لَمْ يَجِدَّ سَيْرَهُ » (n° 1332) */
                { id: "sal-01-19-02", titre: "À l'éclipse du soleil", titre_ar: "لِكُسُوفِ الشَّمْسِ" }, /* t. 2, p. 200 */
                { id: "sal-01-19-03", titre: "Deux rakʿa, à voix basse", titre_ar: "رَكْعَتَانِ سِرًّا" }, /* t. 2, p. 200 */
                { id: "sal-01-19-03b", titre: "Avec une station debout et une inclinaison de plus dans chaque rakʿa", titre_ar: "بِزِيَادَةِ قِيَامَيْنِ وَرُكُوعَيْنِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 402 */
                { id: "sal-01-19-04", titre: "À l'éclipse de lune : des séries de deux rakʿa, comme les surérogatoires", titre_ar: "وَرَكْعَتَانِ رَكْعَتَانِ لِخُسُوفِ قَمَرٍ كَالنَّوَافِلِ" }, /* t. 2, p. 200–201 ; « ص » et al-Mawwāq : « لِخُسُوفِ الْقَمَرِ » (n° 1331) */
                { id: "sal-01-19-04b", titre: "À voix haute", titre_ar: "جَهْرًا" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 402 */
                { id: "sal-01-19-05", titre: "Et sans se réunir en groupe", titre_ar: "بِلَا جَمْعٍ" }, /* t. 2, p. 201 */
                { id: "sal-01-19-06", titre: "Recommandé : prier à la mosquée pour l'éclipse du soleil", titre_ar: "وَنُدِبَ بِالْمَسْجِدِ" }, /* t. 2, p. 201 ; « ص » : « وَنُدِبَ فِي الْمَسْجِدِ » (n° 1331) */
                { id: "sal-01-19-07", titre: "Recommandé : réciter al-Baqara, puis les sourates qui la suivent", titre_ar: "وَقِرَاءَةُ الْبَقَرَةِ ثُمَّ مُوَالِيَاتِهَا فِي الْقِيَامَاتِ" }, /* t. 2, p. 201–202 ; « ص » jusqu'à « مُوَالِيَاتِهَا » ; complété d'après al-Dardīr (t. 1, p. 403) ; al-Dardīr et al-Kharashī : « مُوَالَيَاتِهَا » (n° 1332) */
                { id: "sal-01-19-08", titre: "Recommandé : une exhortation après la prière", titre_ar: "وَوَعْظٌ بَعْدَهَا" }, /* t. 2, p. 202 */
                { id: "sal-01-19-09", titre: "L'inclinaison est presque aussi longue que la récitation", titre_ar: "وَرَكَعَ كَالْقِرَاءَةِ" }, /* t. 2, p. 202 */
                { id: "sal-01-19-10", titre: "La prosternation est presque aussi longue que l'inclinaison", titre_ar: "وَسَجَدَ كَالرُّكُوعِ" }, /* t. 2, p. 202 */
                { id: "sal-01-19-11", titre: "Son temps est celui de la prière de la fête", titre_ar: "وَوَقْتُهَا كَالْعِيدِ" }, /* t. 2, p. 202–203 */
                { id: "sal-01-19-12", titre: "On rattrape la rakʿa par l'inclinaison", titre_ar: "وَتُدْرَكُ الرَّكْعَةُ بِالرُّكُوعِ" }, /* t. 2, p. 203–204 */
                { id: "sal-01-19-13", titre: "On ne la répète pas", titre_ar: "وَلَا تُكَرَّرُ" }, /* t. 2, p. 204 */
                { id: "sal-01-19-14", titre: "Si l'éclipse finit pendant la prière : la termine-t-on comme une surérogatoire ? Deux avis", titre_ar: "وَإِنْ انْجَلَتْ فِي أَثْنَائِهَا فَفِي إتْمَامِهَا كَالنَّوَافِلِ قَوْلَانِ" }, /* t. 2, p. 204 */
                { id: "sal-01-19-15", titre: "Plusieurs prières à la fois : l'obligation que l'on risque de manquer, l'éclipse, la fête ; la demande de pluie un autre jour", titre_ar: "وَقُدِّمَ فَرْضٌ خِيفَ فَوَاتُهُ ثُمَّ كُسُوفٌ ثُمَّ عِيدٌ وَأُخِّرَ الِاسْتِسْقَاءُ لِيَوْمٍ آخَرَ" } /* t. 2, p. 204 */
              ]
            },
            /* sal-01-20 — déjà présent dans data/plan.js (titre, masāʾil vides) : ses masāʾil sont ajoutées ici */
            {
              id: "sal-01-20",
              titre: "La prière pour la pluie",
              masail: [
                { id: "sal-01-20-01", titre: "Une sunna quand l'eau manque pour les cultures ou pour boire, même en bateau : deux rakʿa, à voix haute", titre_ar: "سُنَّ الِاسْتِسْقَاءُ لِزَرْعٍ أَوْ شُرْبٍ بِنَهْرٍ أَوْ غَيْرِهِ وَإِنْ بِسَفِينَةٍ رَكْعَتَانِ جَهْرًا" }, /* t. 2, p. 205–206 */
                { id: "sal-01-20-02", titre: "On la refait si la pluie tarde", titre_ar: "وَكَرَّرَ إنْ تَأَخَّرَ" }, /* t. 2, p. 206 ; placé après 03 dans Mawāhib (n° 1342) ; al-Mawwāq et ʿUlaysh : « وَكُرِّرَ » (n° 1343) */
                { id: "sal-01-20-03", titre: "On sort le matin, à pied", titre_ar: "وَخَرَجُوا ضُحًى مُشَاةً" }, /* t. 2, p. 206 */
                { id: "sal-01-20-04", titre: "En vêtements de travail, avec humilité", titre_ar: "بِبِذْلَةٍ وَتَخَشُّعٍ" }, /* t. 2, p. 206 ; « ص » : « بِبِذْلَةٍ » seulement ; complété d'après al-Dardīr (t. 1, p. 405) */
                { id: "sal-01-20-04b", titre: "Qui sort : les hommes, les femmes âgées, les enfants", titre_ar: "مَشَايِخُ وَمُتَجَالَّةٌ وَصِبْيَةٌ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 405, qui porte « وَصَبِيَّةٌ » ; « وَصِبْيَةٌ » avec al-Kharashī, al-Mawwāq et ʿUlaysh (n° 1343) */
                { id: "sal-01-20-04c", titre: "Mais non les enfants trop petits pour comprendre, ni les bêtes, ni la femme qui a ses règles", titre_ar: "لَا مَنْ لَا يَعْقِلُ مِنْهُمْ وَبَهِيمَةٌ وَحَائِضٌ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 405–406 */
                { id: "sal-01-20-05", titre: "On n'empêche pas les non-musulmans protégés de sortir ; ils se tiennent à part, mais pas un autre jour", titre_ar: "وَلَا يُمْنَعُ ذِمِّيٌّ وَانْفَرَدَ لَا بِيَوْمٍ" }, /* t. 2, p. 206 */
                { id: "sal-01-20-06", titre: "Puis l'imam fait un sermon, comme à la fête", titre_ar: "ثُمَّ خَطَبَ كَالْعِيدِ" }, /* t. 2, p. 206–207 */
                { id: "sal-01-20-07", titre: "Il remplace le takbīr par la demande de pardon et insiste dans l'invocation, à la fin du second sermon, tourné vers la qibla", titre_ar: "وَبَدَّلَ التَّكْبِيرَ بِالِاسْتِغْفَارِ وَبَالَغَ فِي الدُّعَاءِ آخِرَ الثَّانِيَةِ مُسْتَقْبِلًا" }, /* t. 2, p. 207 ; placé après 09 dans Mawāhib (n° 1342) ; « مُسْتَقْبِلًا » absent du « ص » ; complété d'après al-Dardīr (t. 1, p. 406) */
                { id: "sal-01-20-08", titre: "Puis il retourne son vêtement : le côté droit à gauche", titre_ar: "ثُمَّ حَوَّلَ رِدَاءَهُ يَمِينَهُ يَسَارَهُ" }, /* t. 2, p. 207 ; « ص » : « ثُمَّ حَوَّلَ رِدَاءَهُ » seulement ; complété d'après al-Dardīr (t. 1, p. 406) */
                { id: "sal-01-20-09", titre: "Sans mettre le bas en haut", titre_ar: "بِلَا تَنْكِيسٍ" }, /* t. 2, p. 207 */
                { id: "sal-01-20-09b", titre: "Les hommes font de même, eux seuls, en restant assis", titre_ar: "وَكَذَا الرِّجَالُ فَقَطْ قُعُودًا" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 406 */
                { id: "sal-01-20-09c", titre: "Recommandé : faire le sermon à même le sol", titre_ar: "وَنُدِبَ خُطْبَةٌ بِالْأَرْضِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 406 */
                { id: "sal-01-20-09d", titre: "Recommandé : jeûner trois jours avant", titre_ar: "وَصِيَامُ ثَلَاثَةِ أَيَّامٍ قَبْلَهُ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 406 ; al-Kharashī : « ثَلَاثَةٍ قَبْلَهُ » (n° 1343) */
                { id: "sal-01-20-10", titre: "Recommandé : donner l'aumône", titre_ar: "وَصَدَقَةٌ" }, /* t. 2, p. 207 */
                { id: "sal-01-20-10b", titre: "L'imam ne commande ni ce jeûne ni cette aumône, mais le repentir et la réparation des torts", titre_ar: "وَلَا يَأْمُرُ بِهِمَا الْإِمَامُ بَلْ بِتَوْبَةٍ وَرَدِّ تَبِعَةٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 406–407 */
                { id: "sal-01-20-11", titre: "Permis : prier des surérogatoires avant et après elle", titre_ar: "وَجَازَ تَنَفُّلٌ قَبْلَهَا وَبَعْدَهَا" }, /* t. 2, p. 207 */
                { id: "sal-01-20-11b", titre: "Al-Lakhmī a préféré que ceux qui ont de l'eau prient chez eux pour ceux qui en manquent ; al-Māzirī juge cela discutable", titre_ar: "وَاخْتَارَ إقَامَةَ غَيْرِ الْمُحْتَاجِ بِمَحَلِّهِ لِمُحْتَاجٍ قَالَ وَفِيهِ نَظَرٌ" } /* absent du « ص » ; al-Dardīr, t. 1, p. 407 ; al-Kharashī s'arrête à « لِمُحْتَاجٍ », sans « بِمَحَلِّهِ » ; al-Mawwāq : « وَقَالَ فِيهِ نَظَرٌ » (n° 1343) */
              ]
            }
          ]
        }
      ]
    }
  ]
});
