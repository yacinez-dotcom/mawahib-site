/* Données — Plan du cours, suite 3 — v1.0 — appelée par data/manifeste.js juste après data/plan-p2.js (B0 v1.5, contrat v1.18).
   Complète le plan par App.data.completerPlan : les nœuds déjà présents dans data/plan.js (même id) sont complétés,
   les nouveaux ajoutés à la suite. Extrait du texte lu (étape 2), jamais écrit de mémoire.
   data/plan-p2.js (v1.19, ≈ 180 Ko) est figé.
   v1.0 : faṣl sal-01-17 (« فَصْلٌ رُخِّصَ لِقِتَالٍ جَائِزٍ », la prière de la peur), 27 segments : 13 lemmes du « ص » de Mawāhib (t. 2, p. 185–189,
          Shamela 569/735–739) et 14 segments absents du « ص », d'après al-Dardīr (t. 1, p. 391–396, Shamela 21604/390–395), contrôlés
          sur al-Kharashī (91/447–451), al-Mawwāq (21611/709–715) et le Mukhtaṣar seul (11355/65–66) (unité 211, n° 1296, 1297). */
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
            }
          ]
        }
      ]
    }
  ]
});
