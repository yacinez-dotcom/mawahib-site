# Historique des versions de `data/plan.js` (v1.1 à v1.99)

Déplacé de l'en-tête de `data/plan.js` à l'unité 107 (2026-12-02), sans changement de texte, pour garder ce fichier sous 200 Ko. Les versions suivantes sont notées dans l'en-tête du fichier.

```
   v1.1 : Module 0 (kitāb « int »), segments du matn de l'introduction de Khalīl lus dans Mawāhib al-Jalīl,
          tome 1, p. 33–36 (unité 1).
   v1.2 : segments suivants du même faṣl, t. 1, p. 36–39 (unité 2) : int-01-01-04a à -08.
   v1.3 : faṣl int-01-02, le « تَكْمِيلٌ » d'al-Ḥaṭṭāb (t. 1, p. 39–42), ajout du commentateur sans matn de Khalīl.
          Découpé d'après les règles qu'il énonce ; unité 3 : -01 à -06 (p. 39–40). La suite (p. 40–42) viendra avec l'unité 4.
   v1.4 : fin du faṣl int-01-02 (unité 4, p. 40–42) : -07a à -11.
   v1.5 : SQUELETTE du Kitāb al-Ṭahāra (tah), t. 1, p. 43–377 (Shamela 569, pages 42–376).
          Un seul bāb dans le matn (« بَابٌ يُرْفَعُ الْحَدَثُ … »), découpé en 11 sections : l'ouverture du bāb
          (sans titre de faṣl) puis les 10 « فَصْلٌ » du matn et des titres de l'édition. Masʾala = un segment
          « ص (…) » de Mawāhib (428 segments). titre_ar = début du segment tel qu'imprimé (6 mots au plus).
          Liste complète des segments et empreintes : docs/sources/tah-01-segments.md.
   v1.6 : tah-01-01-01 découpée en quatre sous-fiches (01a à 01d), un seul segment du matn portant quatre règles.
   v1.7 : tah-01-01-17 découpée en deux sous-fiches (17a mare, 17b puits) ; titre de 16 précisé (corde ou seau de puisage).
   v1.8 : campagne de correction — titre arabe de tah-01-05-01 corrigé (« وَمُنِعَ » au lieu de « وَمِنْهُ »), d'après le Mukhtaṣar seul
          et Shifāʾ al-Ghalīl (voir docs/sources/tah-01-segments.md).
   v1.9 : tah-01-02-16b ajouté (segment « وَلَبَنُ غَيْرِهِ تَابِعٌ », p. 94, manqué par l'extraction du squelette : anomalie n° 62) ;
          titres arabes alignés sur le matn corrigé : tah-01-01-31 (« وَجْهَهَا », n° 44), tah-01-02-04 (« وَمَا ذُكِّيَ », n° 51).
   Format :
   {
     kutub: [
       { id: "tah", titre: "…", titre_ar: "…", abwab: [
         { id: "tah-01", titre: "…", titre_ar: "…", fusul: [
           { id: "tah-01-01", titre: "…", titre_ar: "…", masail: [
             { id: "tah-01-01-01", titre: "…", titre_ar: "…" }
           ] }
         ] }
       ] }
     ]
   }
   v1.10 : titre arabe de tah-01-02-28 aligné sur le matn corrigé (« وَالنَّجَسُ », anomalie n° 88).
   v1.11 : titre arabe de tah-01-02-33 aligné sur le matn corrigé (« وَقَصَبَةِ رِيشٍ », génitif, anomalie n° 91).
   v1.12 : tah-01-02-40 — lecture « الْكَيْمَخْتِ » (fatḥa sur le kāf, d'après al-Dardīr, Minaḥ et al-Kharashī ; anomalie n° 101) et titre « kaymakht ».
   v1.13 : tah-01-02-48 — matn lu à l'annexion (« وَرَمَادِ نَجِسٍ », d'après al-Dardīr et al-Dasūqī ; anomalie n° 107) ;
          tah-01-02-51 découpé en deux sous-fiches (51a, 51b), étape 3.
   v1.14 : tah-01-02-52 — matn sans « طَالَ » et « فَبِحَسَبِهِ » (Mukhtaṣar seul, Minaḥ, al-Dardīr ; anomalie n° 116) ;
          tah-01-02-53 découpé en quatre sous-fiches (53a à 53d) et tah-01-02-54 en trois (54a à 54c), étape 3.
   v1.15 : tah-01-02-59 — « غَيْرِ عَالِمٍ » (savant), non « عَالَمٍ » (Minaḥ, al-Kharashī, al-Dardīr ; anomalie n° 124).
   v1.16 : tah-01-02-60 — « وَحَرُمَ » (Minaḥ, al-Kharashī, al-Dardīr ; anomalie n° 129).
   v1.17 : tah-01-03-01 découpé en huit sous-fiches (01a à 01h), un seul segment du matn portant huit règles (étape 3, unité 19).
   v1.18 : titres arabes alignés sur les matn corrigés : tah-01-03-19 « لَا إنْ غَلَبَتْ » (Mukhtaṣar seul, al-Dardīr ; anomalie n° 148) ;
          tah-01-03-30 complété jusqu'à « بِخِلَافِ ثَوْبَيْهِ فَيَتَحَرَّى » (duel : Mukhtaṣar seul, al-Dardīr, Ibn Ghāzī ; anomalie n° 162).
   v1.19 : titres français de tah-01-03-39 (« Aspersion sans intention ») et -41 (« Doute sur les deux : rien à faire »), alignés sur les fiches (unité 26).
   v1.20 : tah-01-03-43 découpé en trois sous-fiches (43a à 43c), un seul segment du matn portant plusieurs règles (étape 3, unité 27).
   v1.21 : titres français de tah-01-03-45 à -48, alignés sur les fiches (unité 28).
   v1.22 : tah-01-04-01 découpé en sept sous-fiches (01a à 01g), un seul segment du matn de ≈ 9 pages portant plusieurs sujets
          (définition et statuts, conditions, nombre des piliers, limites du visage, barbe, manière de laver ; unité 29).
   v1.23 : tah-01-04-06 découpé en deux sous-fiches (06a : le reste de l'avant-bras amputé ; 06b : cas particuliers d'aṭ-Ṭirāz ; unité 30).
   v1.24 : tah-01-04-10 découpé en trois sous-fiches (10a à 10c) ; titre arabe « وَنَقَضَ غَيْرَهُ » (Mukhtaṣar seul, Ibn Ghāzī, al-Dardīr ;
          anomalie n° 220), au lieu de « وَنَقْصِ غَيْرِهِ » ; titre français de tah-01-04-09 inchangé (unité 31).
   v1.25 : tah-01-04-11 découpé en 11a et 11b, tah-01-04-13 en 13a à 13c ; titre arabe de 13 « رَجُلٌ أَوْ امْرَأَةٌ »
          (Mukhtaṣar seul, al-Dardīr ; anomalie n° 231) (unité 32).
   v1.26 : tah-01-04-16 découpé en 16a et 16b (« بِمَفْصِلَيْ » d'après al-Dardīr, anomalie n° 235), tah-01-04-19 en 19a et 19b ;
          titre arabe de tah-01-04-18 complété (unité 33).
   v1.27 : tah-01-04-20 découpé en 20a à 20c, tah-01-04-21 en 21a à 21d ; « أَوْ سُنَّةٌ » d'après al-Dardīr (anomalie n° 246) (unité 34).
   v1.28 : tah-01-04-22 découpé en 22a à 22d (unité 35).
   v1.29 : tah-01-04-32 découpé en 32a et 32b, tah-01-04-34 en 34a et 34b ; titre arabe de tah-01-04-29 « حَدَثُهُ » (anomalie n° 254) (unité 36).
   v1.30 : titre arabe de tah-01-04-37 « أَوْ إحْدَاهُمَا » (anomalie n° 261) (unité 37).
   v1.31 : tah-01-04-43 découpé en 43a et 43b, tah-01-04-44 en 44a et 44b ; titre arabe de tah-01-04-48 « وَبَدْءٌ » (anomalie n° 277) (unité 38).
   v1.32 : titres arabes de tah-01-04-52 à -55 complétés d'après le Mukhtaṣar seul, al-Dardīr et al-Kharashī ; titres de -54 et -55 rattachés à la basmala (anomalies n° 278 à 280) (unité 39).
   v1.33 : tah-01-04-55b ajouté (segment « وَلَا تُنْدَبُ إِطَالَةُ الْغُرَّةِ … », absent du « ص » de Mawāhib ; anomalie n° 281) (unité 40).
   v1.34 : tah-01-05-01 découpé en 01a (sol meuble) et 01b (sol dur ; selles) (unité 41).
   v1.35 : tah-01-05-13 découpé en 13a (invocation oubliée), 13b (dhikr dans les lieux d'aisance), 13c (bague gravée) ; matn de 13 vocalisé « يُعَدَّ » (anomalie n° 294) (unité 42).
   v1.36 : titres arabes de tah-01-05-17 à -21 au génitif (dépendent de « وَاتِّقَاءُ », anomalie n° 301) ; matn de 23 complété (« عَكْسُ مَسْجِدٍ وَالْمَنْزِلُ يُمْنَاهُ بِهِمَا », n° 304) ; tah-01-05-24 découpé en 24a (miction et selles) et 24b (rapport conjugal), « مُسْتَقْبِلَ قِبْلَةٍ » (n° 305) (unité 43).
   v1.37 : titre arabe de tah-01-05-26 complété (« وَالْمُخْتَارُ التَّرْكُ », n° 306) ; -28 au génitif « وَبَيْتِ الْمَقْدِسِ » (n° 307) ; -30 « خَفَّا » (n° 308) et découpé en 30a (manière de l'istibrâ') et 30b (le lavage) (unité 44).
   v1.38 : tah-01-05-33 devient 33a, et 33b ajouté (« وَمُنْتَشِرٍ عَنْ مَخْرَجٍ كَثِيرًا », absent du « ص » de Mawāhib, n° 316) ; titre arabe de -34 « وَمَذْيٍ » (n° 317) ; -36 découpé en 36a et 36b ; -37 découpé en 37a et 37b, « وَدُونَ الثَّلَاثِ » (n° 324) (unité 45).
   v1.39 : titre arabe de tah-01-06-01 « نُقِضَ الْوُضُوءُ » (n° 327) ; -03 découpé en 03a et 03b ; -06 découpé en 06a et 06b (unité 46).
   v1.40 : tah-01-06-09b et -09c ajoutés (« إنْ قَصَدَ لَذَّةً … » et « إلَّا الْقُبْلَةَ بِفَمٍ … », absents du « ص » de Mawāhib, n° 338) ;
          titre arabe de -10 complété, « وَلَا لَذَّةٌ بِنَظَرٍ كَإِنْعَاظٍ » ; titres de -07 à -11 précisés (unité 47).
   v1.41 : tah-01-06-12 découpé en 12a, 12b, 12c, titre arabe complété (« بِبَطْنٍ … حَسَّ », absent du « ص ») ;
          titre arabe de -15 « إلَّا الْمُسْتَنْكِحَ » (n° 353) ; -15b ajouté (« وَبِشَكٍّ فِي سَابِقِهِمَا », absent du « ص » de Mawāhib, n° 354) (unité 48).
   v1.42 : tah-01-06-16 découpé en 16a, 16b, 16c (16c : « وَمَسِّ امْرَأَةٍ فَرْجَهَا … », absent du « ص » de Mawāhib, n° 356) ;
          « وَقَيْءٍ » (n° 355) ; titres de -17 à -19 précisés (unité 49).
   v1.43 : tah-01-06-20 découpé en 20a, 20b, 20c (début « وَمَنَعَ حَدَثٌ صَلَاةً وَطَوَافًا » et fin « وَحَمْلَهُ … لَا دِرْهَمٍ »
          absents du « ص » de Mawāhib, n° 366 et 376 ; « وَمَسَّ », n° 367) ; -21 en 21a, 21b (« وَلَوْحٍ … », n° 377) ;
          -22 en 22a, 22b (« وَحِرْزٍ بِسَاتِرٍ وَإِنْ لِحَائِضٍ », n° 380) ; fin du faṣl tah-01-06 (unité 50).
   v1.44 : tah-01-07-04 complété (« وَيَتَوَضَّأُ », n° 387) ; -04b ajouté (« كَمَنْ جَامَعَ فَاغْتَسَلَ ثُمَّ أَمْنَى », absent du « ص », n° 388) ;
          -06 « وَبِمَغِيبِ حَشَفَةِ بَالِغٍ لَا مُرَاهِقٍ أَوْ قَدْرِهَا » (n° 390, 391) (unité 51).
   v1.45 : tah-01-07-07 « فِي فَرْجٍ » (« فِي فَرْجِهِ » dans le « ص », n° 395) ; -09b (« لَا بِمَنِيٍّ وَصَلَ لِلْفَرْجِ وَلَوِ الْتَذَّتْ », n° 396)
          et -09c (« وَبِحَيْضٍ وَنِفَاسٍ بِدَمٍ », n° 397) ajoutés, absents du « ص » ; 35 → 37 segments (unité 52).
   v1.46 : tah-01-07-12 complété (« بِمَا ذُكِرَ ») ; -12b (« وَصَحَّ قَبْلَهَا وَقَدْ أَجْمَعَ عَلَى الْإِسْلَامِ », n° 405), -16b (« وَإِنْ نَوَتِ الْحَيْضَ … حَصَلَا », n° 406)
          et -16c (« وَإِنْ نَسِيَ الْجَنَابَةَ … انْتَفَيَا », n° 407) ajoutés, absents du « ص » ; 37 → 40 segments (unité 53).
   v1.47 : tah-01-07-17b (« وَضَغْثُ مَضْفُورِهِ لَا نَقْضُهُ », n° 410) et -18b (« وَلَوْ بَعْدَ الْمَاءِ أَوْ بِخِرْقَةٍ », n° 413) ajoutés,
          absents du « ص » ; titre de -17 précisé ; 40 → 42 segments (unité 54).
   v1.48 : tah-01-07-24 découpé en 24a (intention, une fois) et 24b (« كَامِلَةً » : les pieds) ; -27b ajouté
          (« كَغَسْلِ فَرْجِ جُنُبٍ لِعَوْدِهِ لِجِمَاعٍ », absent du « ص », n° 421) ; titre de -28 précisé ; 42 → 44 segments (unité 55).
   v1.49 : tah-01-07-32b (« وَلَوْ مُجْتَازًا كَكَافِرٍ وَإِنْ أَذِنَ مُسْلِمٌ », n° 429) et -33b (« وَيُجْزِئُ عَنِ الْوُضُوءِ
          وَإِنْ تَبَيَّنَ عَدَمُ جَنَابَتِهِ », n° 430), absents du « ص », ajoutés ; « وَدُخُولُ » → « وَدُخُولَ » (n° 428) ; titre de -34
          corrigé et son titre_ar complété (n° 431) ; titres de -29 à -31 précisés ; 44 → 46 segments ; faṣl terminé (unité 56).
   v1.50 : tah-01-08-02b (« بِحَضَرٍ أَوْ سَفَرٍ », n° 436), -04b (« بِلَا حَائِلٍ كَطِينٍ », n° 437) et -05b (« وَلَا حَدَّ »,
          n° 438), absents du « ص », ajoutés ; « إلَّا الْمِهْمَازُ » → « إلَّا الْمِهْمَازَ » (n° 439) ; titres de -01 à -04
          précisés ; faṣl tah-01-08 : 27 → 30 segments (unité 57).
   v1.51 : tah-01-08-09b (« فَلَا يُمْسَحُ وَاسِعٌ », n° 453) ajouté ; titre_ar de -06, -07, -08, -10, -11 et -12 complétés d'après le
          matn complet (n° 447, 449, 452, 454, 457, 458) ; titres précisés ; faṣl tah-01-08 : 30 → 31 segments (unité 58).
   v1.52 : tah-01-08-12b (« وَلَا مُحْرِمٌ لَمْ يُضْطَرَّ », n° 461), -12c (« وَفِي خُفٍّ غُصِبَ تَرَدُّدٌ », n° 462) et -14b
          (« وَتَكْرَارُهُ », n° 463), absents du « ص », ajoutés ; « وَتَتَبَّعَ غُضُونَهُ » → « وَتَتَبُّعُ غُضُونِهِ » (n° 464) ;
          titres de -13 à -17 précisés ; faṣl tah-01-08 : 31 → 34 segments (unité 59).
   v1.53 : tah-01-08-18 « لِسَاقِ خُفِّهِ » (n° 472) ; -20 découpé en -20a et -20b, titre_ar complété et corrigé d'après le matn
          complet (« وَإِنْ نَزَعَهُمَا أَوْ أَعْلَيَيْهِ أَوْ أَحَدَهُمَا بَادَرَ لِلْأَسْفَلِ », n° 473, 474) ; titres de -18 à -22 précisés ;
          faṣl tah-01-08 : 34 → 35 segments (unité 60).
   v1.54 : tah-01-08-24 découpé en -24a et -24b ; titre_ar de -27 complété (« وَبَطَلَتْ إنْ تَرَكَ أَعْلَاهُ », n° 490) ;
          titres de -24 à -27 précisés ; faṣl tah-01-08 : 35 → 36 segments ; faṣl terminé (unité 61).
   v1.55 : tah-01-09-05 « وَحَاضِرٌ » (n° 493, au lieu de « وَحَاضِرٍ ») ; titres de tah-01-09-01 à -08 précisés (unité 62).
   v1.56 : titres de tah-01-09-09 à -16 précisés ; titre_ar de tah-01-09-11 complété (unité 63).
   v1.57 : tah-01-09-17 découpé en -17a à -17e ; titre_ar de -18 complété (« لَا فَرْضٌ آخَرُ … », n° 521) ; titres de 18 à 20 précisés (unité 64).
   v1.58 : matn de -21 complété (« لَا ثَمَنٍ », n° 535) ; -22b ajouté (segment absent du « ص », n° 537) ; tah-01-09-23 découpé en -23a à -23d,
          « تَوَهَّمَهُ » corrigé (n° 539) (unité 65).
   v1.59 : tah-01-09-24 découpé en -24a à -24c ; titres de 25 à 27 précisés (unité 66).
   v1.60 : tah-01-09-28 découpé en -28a et -28b ; titres de 30 à 33 précisés (unité 67).
   v1.61 : tah-01-09-34 découpé en -34a et -34b ; titre_ar de 34, 37 et 38 corrigés (n° 577, 586, 588) ; titres de 35 à 40 précisés (unité 68).
   v1.62 : tah-01-09-43b ajouté (segment absent du « ص », n° 598) ; -44 découpé en -44a et -44b ; titres de 41 à 46 précisés (unité 69).
   v1.63 : tah-01-09-48b, -48c, -50b et -50c ajoutés (segments absents du « ص », n° 609, 611, 616, 617) ; titres de 47 à 50 précisés ;
          compte des segments du faṣl tah-01-09 corrigé ; version de l'en-tête remise à jour (unité 70).
   v1.64 : tah-01-09-51b ajouté (segment absent du « ص », n° 620) ; -52 découpé en -52a et -52b (fin du segment absente du « ص »,
          n° 621) ; titre_ar de -53 corrigé (« مَاءٍ », n° 624) ; titres de 51 à 53 précisés ; faṣl tah-01-09 achevé (unité 71).
   v1.65 : tah-01-10-03b et -04b ajoutés (segments absents du « ص », n° 637, 638) ; -05 découpé en -05a et -05b (fin du segment
          et segment suivant absents du « ص », n° 639) ; titre_ar de -01 corrigé (« ثُمَّ », n° 631) ; titres de 01 à 05 précisés (unité 72).
   v1.66 : titres et titre_ar de tah-01-10-06 à -10 précisés ; faṣl tah-01-10 achevé (unité 73).
   v1.67 : faṣl tah-01-11 : 02 découpé en 02a/02b, 05 en 05a/05b (« كَأَقَلِّ الطُّهْرِ », absent du « ص »), 06 en 06a/06b
          (« مَا لَمْ تُجَاوِزْهُ », absent du « ص ») ; titres de 01 à 06a précisés (unité 74).
   v1.68 : faṣl tah-01-11 : 09b ajouté (« وَهَلْ مَا قَبْلَ الثَّلَاثَةِ … قَوْلَانِ », absent du « ص ») ; titre_ar de 11 lu « تَمَّ حَيْضٌ »
          (le « ص » porte « ثُمَّ حَيْضٍ ») ; titres de 07 à 12 précisés (unité 75).
   v1.69 : faṣl tah-01-11 : 14b (« فَتَنْتَظِرُهَا لِآخِرِ الْمُخْتَارِ ») et 16b (« وَمَنَعَ صِحَّةَ صَلَاةٍ … وَطَلَاقًا ») ajoutés, absents du « ص » ;
          titre_ar de 17 et 18 à l'accusatif (« وَبَدْءَ », « وَوَطْءَ ») ; titres de 13 à 18 précisés (unité 76).
   v1.70 : faṣl tah-01-11 : 20 découpé en 20a et 20b (« هُمَا مَسْأَلَتَانِ ») ; titre_ar de 21, 22, 24 et 25 à l'accusatif
          (« وَرَفْعَ », « وَدُخُولَ », « وَمَسَّ », « قِرَاءَةً ») ; titres de 19 à 25 précisés (unité 77).
   v1.71 : faṣl tah-01-11 : 28b (« فَإِنْ تَخَلَّلَهُمَا فَنِفَاسَانِ ») et 28c (« وَتَقَطُّعُهُ ») ajoutés, absents du « ص » ; titre_ar de 28
          ramené aux témoins (sans « وَلَا حَدَّ لِأَقَلِّهِ ») ; titres de 26 à 30 précisés ; faṣl achevé (unité 78).
   v1.72 : SQUELETTE du Kitāb al-Ṣalāt (kitāb « sal »), partie 1 (unité 79) : Mawāhib, t. 1, p. 377 – t. 2, p. 254
          (Shamela 569, pages 376–804), lu le 2026-11-28 ; 751 segments « ص (…) » ; un bāb dans le matn (« بَابُ الْوَقْتِ
          الْمُخْتَارِ »), découpé en 21 sections : l'ouverture du bāb et les 20 « فَصْلٌ » du matn, confirmés par les titres de
          l'édition (les funérailles, « كِتَابُ الْجَنَائِزِ » dans l'édition, sont un faṣl du matn). Masāʾil extraites pour les
          fuṣūl 01 à 05 (119 segments, 116 masāʾil : trois segments qui reprennent les mots du précédent lui sont réunis) ;
          fuṣūl 06 à 21 déclarés, masāʾil à extraire dans les parties suivantes. Liste et empreintes :
          docs/sources/sal-01-segments.md.
   v1.73 : sal-01-01-01 découpé en trois sous-fiches (01a : les temps et leurs sortes ; 01b : le temps choisi du ẓuhr ;
          01c : savoir que le temps est entré) ; titre_ar de sal-01-01-03 raccourci au début du segment (unité 80).
   v1.74 : sal-01-01-04 découpé en 04a à 04c, -05 en 05a et 05b, -06 en 06a et 06b ; titre_ar de 04a à 06b alignés sur
          les fiches ; matn de 04 « بَعْدَ شُرُوطِهَا » (le premier « ص » porte « شُرُوطِهِمَا », n° 750) (unité 81).
   v1.75 : sal-01-01-11b ajouté (« وَفِيهَا نَدْبُ تَأْخِيرِ الْعِشَاءِ قَلِيلًا », absent du « ص », n° 766) ; titre_ar de 07 et 10 complétés ;
          titres de 07, 09 et 11 précisés ; pages de 07 à 11 précisées (unité 82).
   v1.76 : sal-01-01-14 découpé en 14a et 14b ; 15b ajouté (« وَالظُّهْرَانِ وَالْعِشَاءَانِ بِفَضْلِ رَكْعَةٍ … », absent du « ص »,
          n° 776) ; titre_ar de 12 et 13 complétés ; titres de 12 à 15 précisés (unité 83).
   v1.77 : 16b, 17b et 18b ajoutés (« بِكُفْرٍ وَإِنْ بِرِدَّةٍ », « وَإِغْمَاءٍ وَجُنُونٍ », « وَغَفْلَةٍ كَحَيْضٍ لَا سُكْرٍ », absents du « ص »,
          n° 783 à 785) ; titre_ar de 17 d'après al-Dardīr (« وَصِبًا », n° 778) ; titres de 16 à 18 précisés (unité 84).
   v1.78 : 18c, 18d et 18e ajoutés (« وَالْمَعْذُورُ غَيْرُ كَافِرٍ … », « وَإِنْ ظَنَّ إدْرَاكَهُمَا … », « وَإِنْ تَطَهَّرَ فَأَحْدَثَ … »,
          absents du « ص », n° 786, 788, 790) ; titre_ar de 19 complété (« فَالْقَضَاءُ », n° 792) et de 20 corrigé (« غَيْرُ نَوْمٍ
          وَنِسْيَانٍ الْمُدْرَكَ », n° 795) ; titres de 19 et 20 précisés (unité 85).
   v1.79 : sal-01-01-21 découpé en 21a et 21b (étape 3 : deux règles distinctes, l'âge et la manière ; qui est visé et la
          récompense) (unité 86).
   v1.80 : sal-01-01-23 découpé en 23a et 23b (les deux temps déconseillés ; les prières exceptées) (unité 87).
   v1.81 : 26b et 28b ajoutés (« وَمَزْبَلَةٍ وَمَحَجَّةٍ وَمَجْزَرَةٍ … », « وَلَوْ أَمِنَ وَفِي الْإِعَادَةِ قَوْلَانِ », absents du « ص »,
          n° 825, 826) ; 27 découpé en 27a et 27b (l'église ; la « فَائِدَةٌ » des quatorze lieux) (unité 88).
   v1.82 : sal-01-01-29 découpé en 29a, 29b et 29c (la peine ; la prière funéraire et la tombe ; la prière manquée et celui
          qui nie) (unité 89).
   v1.83 : faṣl sal-01-01 achevé : fiche de synthèse sal-01-01-syn (affichée par B2/B3 sans entrée au plan) (unité 90).
   v1.84 : titre_ar de sal-01-02-01 (« فَصْلٌ سُنَّ الْأَذَانُ », n° 834) et -05 (« مُثَنًّى », n° 836) alignés sur les fiches (unité 91).
   v1.85 : sal-01-02-10 : titre et titre_ar alignés sur le matn corrigé (« لِكَسَلَامٍ », n° 841) (unité 92).
   v1.86 : sal-01-02-13 découpé en 13a, 13b, 13c ; matn complété « اللَّيْلِ الْأَخِيرِ » (n° 848) (unité 93).
   v1.87 : titres de sal-01-02-14 à -16 alignés sur les fiches ; sal-01-02-17 découpé en 17a et 17b (unité 94).
   v1.88 : sal-01-02-19 découpé en 19a, 19b et 19c ; titres de 18, 20 à 22 alignés sur les fiches ; matn de 21 complété
          « قَائِمٌ إلَّا لِعُذْرٍ » (n° 851) (unité 95).
   v1.89 : sal-01-02-23 découpé en 23a à 23f (unité 96).
   v1.90 : titres de sal-01-02-24 à -30 alignés sur les fiches ; titre_ar de 25 et 27 corrigés (n° 858, 859) (unité 97).
   v1.91 : sal-01-02-31 découpé en 31a, 31b, 31c et sal-01-02-32 en 32a, 32b ; titres de 33 et 34 alignés sur les fiches ;
          titre_ar de 34 corrigé « مُعِيدٍ » (n° 863) (unité 98).
   v1.92 : sal-01-02-37 découpé en 37a, 37b, 37c et 37d ; titre_ar de 35 corrigé « وَثُنِّيَ تَكْبِيرُهَا » (n° 868) (unité 99).
   v1.93 : faṣl sal-01-02 achevé : fiche de synthèse sal-01-02-syn (affichée par B2/B3 sans entrée au plan) ; titre_ar de 38
          corrigé « وَلْيَقُمْ » (n° 874) ; « la iqāma » harmonisé dans les titres de 35 à 38 (unité 100).
   v1.94 : sal-01-03-01 découpé en 01a et 01b, sal-01-03-03 en 03a, 03b et 03c ; titre_ar de 01 corrigé « شُرِطَ لِصَلَاةٍ »
          (n° 876) ; titres de 02 et 04 complétés (unité 101).
   v1.95 : sal-01-03-05 découpé en 05a, 05b, 05c ; sal-01-03-06 en 06a, 06b, 06c et 06d (06d : fin du segment, à rédiger
          à l'unité 103) ; titre_ar de 06 corrigé « وَيَسْتَدْبِرْ … وَيَطَأْ … وَيَتَكَلَّمْ » (n° 884) (unité 102).
   v1.96 : sal-01-03-06d précisé, 06e et 06f ajoutés (fin du segment 06) ; pages de sal-01-02-37a, -37b, -37d et -38
          corrigées (+1, n° 879) (unité 103).
   v1.97 : sal-01-03-08 découpé en 08a et 08b, sal-01-03-09 en 09a, 09b et 09c ; titres arabes de 07 et 08 complétés ;
          « لِأَوَّلِ الْجَامِعِ » (n° 886) (unité 104).
   v1.98 : sal-01-03-11 découpé en 11a et 11b, sal-01-03-13 en 13a et 13b ; titres de 10 et 12 précisés (unité 105).
   v1.99 : sal-01-03-14 découpé en 14a et 14b, sal-01-03-15 en 15a et 15b (début du matn de 15 ajouté) ; faṣl sal-01-03 achevé :
          fiche de synthèse sal-01-03-syn (affichée par B2/B3 sans entrée au plan) (unité 106).
```
