/* Données — Plan du cours — v1.99 — squelette kitāb → bāb → faṣl → masʾala.
   Extrait du texte lu (étape 2), jamais écrit de mémoire ; enrichi au fil des unités, jamais réécrit de zéro.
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
          fiche de synthèse sal-01-03-syn (affichée par B2/B3 sans entrée au plan) (unité 106). */
App.data.definirPlan({
  kutub: [
    {
      id: "int",
      titre: "Module 0 — La langue du Mukhtaṣar",
      titre_ar: "اِصْطِلَاحَاتُ المُخْتَصَرِ",
      abwab: [
        {
          id: "int-01",
          titre: "L'introduction de Khalīl",
          titre_ar: "شَرْحُ خُطْبَةِ المُخْتَصَرِ",
          fusul: [
            {
              id: "int-01-01",
              titre: "Les termes techniques annoncés par Khalīl",
              titre_ar: "مُصْطَلَحَاتُ المُصَنِّفِ",
              masail: [
                { id: "int-01-01-01", titre: "« Fîhâ » : la Mudawwana", titre_ar: "فِيهَا" },
                { id: "int-01-01-02", titre: "« Ta'wîlân » : lectures de la Mudawwana", titre_ar: "التَّأْوِيلُ" },
                { id: "int-01-01-03a", titre: "« Ikhtiyâr » : al-Lakhmī", titre_ar: "الِاخْتِيَارُ" },
                { id: "int-01-01-03b", titre: "« Tarjîh » : Ibn Yūnus", titre_ar: "التَّرْجِيحُ" },
                { id: "int-01-01-03c", titre: "« Zouhoûr » : Ibn Rushd", titre_ar: "الظُّهُورُ" },
                { id: "int-01-01-03d", titre: "« Qawl » : al-Māzirī", titre_ar: "القَوْلُ" },
                { id: "int-01-01-04a", titre: "« Khilâf » : plusieurs avis mashhūr", titre_ar: "خِلَافٌ" },
                { id: "int-01-01-04b", titre: "« Qawlâni » : aucun avis jugé plus fort", titre_ar: "قَوْلَانِ أَوْ أَقْوَالٌ" },
                { id: "int-01-01-05", titre: "Les sens implicites : seule la condition", titre_ar: "مَفْهُومُ الشَّرْطِ" },
                { id: "int-01-01-06", titre: "« Souhhiha », « oustouhsina » : un savant non nommé", titre_ar: "صُحِّحَ أَوْ اُسْتُحْسِنَ" },
                { id: "int-01-01-07", titre: "« Taraddoud » : l'hésitation des tardifs", titre_ar: "التَّرَدُّدُ" },
                { id: "int-01-01-08", titre: "« Wa law » : un avis contraire dans l'école", titre_ar: "لَوْ" }
              ]
            },
            {
              id: "int-01-02",
              titre: "Compléments d'al-Ḥaṭṭāb : autres règles de lecture",
              titre_ar: "تَكْمِيلٌ فِي بَيَانِ أُمُورٍ يُحْتَاجُ إِلَيْهَا",
              masail: [
                { id: "int-01-02-01", titre: "Les exemples et les cas regroupés", titre_ar: "التَّمْثِيلُ وَالنَّظَائِرُ" },
                { id: "int-01-02-02", titre: "« Wa » ou « ka » devant une précision", titre_ar: "الوَاوُ وَكَافُ التَّشْبِيهِ" },
                { id: "int-01-02-03", titre: "Un verbe sans sujet renvoie à Mālik", titre_ar: "الفِعْلُ بِلَا فَاعِلٍ مَذْكُورٍ" },
                { id: "int-01-02-04a", titre: "« Nadb » : en dessous de la sunna", titre_ar: "النَّدْبُ" },
                { id: "int-01-02-04b", titre: "Les trois rangs du recommandé", titre_ar: "مَرَاتِبُ المَنْدُوبِ" },
                { id: "int-01-02-05a", titre: "« Jawâz » : le permis", titre_ar: "الجَوَازُ" },
                { id: "int-01-02-05b", titre: "« Fard » et « wâjib »", titre_ar: "الفَرْضُ وَالوَاجِبُ" },
                { id: "int-01-02-06", titre: "« Riwâyât », « aqwâl », « ittifâq », « ijmâʿ »", titre_ar: "الرِّوَايَاتُ وَالأَقْوَالُ" },
                { id: "int-01-02-07a", titre: "« Les sept juristes »", titre_ar: "الفُقَهَاءُ السَّبْعَةُ" },
                { id: "int-01-02-07b", titre: "Médinois, Égyptiens, Irakiens, Maghrébins", titre_ar: "المَدَنِيُّونَ وَالمِصْرِيُّونَ" },
                { id: "int-01-02-08a", titre: "« Al-joumhoûr » et trois mises en garde", titre_ar: "الجُمْهُورُ" },
                { id: "int-01-02-08b", titre: "Les notes d'élèves (« taqâyîd »)", titre_ar: "التَّقَايِيدُ" },
                { id: "int-01-02-09a", titre: "« Yanbaghî » : il convient", titre_ar: "يَنْبَغِي" },
                { id: "int-01-02-09b", titre: "« Lâ ba'sa » : il n'y a pas de mal", titre_ar: "لَا بَأْسَ" },
                { id: "int-01-02-10", titre: "« Makroûh » ou « khilâf al-awlâ »", titre_ar: "المَكْرُوهُ وَخِلَافُ الأَوْلَى" },
                { id: "int-01-02-11", titre: "« Samâʿ » et « rasm » (al-ʿUtbiyya)", titre_ar: "السَّمَاعُ وَالرَّسْمُ" }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "tah",
      titre: "Le livre de la purification",
      titre_ar: "كِتَابُ الطَّهَارَةِ",
      abwab: [
        {
          id: "tah-01",
          titre: "Ce qui lève le hadath et la règle de la souillure",
          titre_ar: "بَابٌ يُرْفَعُ الحَدَثُ وَحُكْمُ الخَبَثِ",
          fusul: [
            /* tah-01-01 — t. 1, p. 43–86 (Shamela 569, pages 42–85) — 34 segments du matn */
            {
              id: "tah-01-01",
              titre: "L'eau qui purifie (ouverture du bāb)",
              titre_ar: "يُرْفَعُ الحَدَثُ وَحُكْمُ الخَبَثِ بِالمُطْلَقِ",
              masail: [
                { id: "tah-01-01-01a", titre: "Seule l'eau absolue purifie", titre_ar: "بَابٌ يُرْفَعُ الْحَدَثُ وَحُكْمُ الْخَبَثِ بِالْمُطْلَقِ …" }, /* p. 43 — un seul segment, quatre sous-fiches (étape 3) */
                { id: "tah-01-01-01b", titre: "Qu'est-ce que l'eau absolue ?", titre_ar: "حَدُّ المَاءِ المُطْلَقِ" }, /* p. 45 */
                { id: "tah-01-01-01c", titre: "L'eau de Zamzam", titre_ar: "مَاءُ زَمْزَمَ" }, /* p. 46 */
                { id: "tah-01-01-01d", titre: "Les puits du pays de Thamūd", titre_ar: "آبَارُ ثَمُودَ" }, /* p. 49 */
                { id: "tah-01-01-02", titre: "Eau recueillie de la rosée", titre_ar: "وَإِنْ جُمِعَ مِنْ نَدًى" }, /* p. 50 */
                { id: "tah-01-01-03", titre: "Eau fondue après avoir gelé", titre_ar: "أَوَذَابَ بَعْدَ جُمُودِهِ" }, /* p. 51 */
                { id: "tah-01-01-04", titre: "Reste bu par un animal, une femme réglée ou une personne en janâba", titre_ar: "أَوْ كَانَ سُؤْرَ بَهِيمَةٍ أَوْ حَائِضٍ …" }, /* p. 51 */
                { id: "tah-01-01-05", titre: "Reste de l'eau de leur purification", titre_ar: "أَوْ فَضْلَةَ طَهَارَتِهِمَا" }, /* p. 52 */
                { id: "tah-01-01-06", titre: "Eau abondante mêlée d'une impureté qui ne l'a pas changée", titre_ar: "أَوْ كَثِيرًا خُلِطَ بِنَجَسٍ لَمْ يُغَيِّرْهُ" }, /* p. 53 */
                { id: "tah-01-01-07", titre: "Doute : ce qui a changé l'eau lui nuit-il ?", titre_ar: "أَوْ شُكَّ فِي مُغَيِّرِهِ هَلْ يَضُرُّ" }, /* p. 53 */
                { id: "tah-01-01-08", titre: "Eau changée par ce qui la jouxte, même une graisse collée", titre_ar: "أَوْ تَغَيَّرَ بِمُجَاوِرِهِ وَإِنْ بِدُهْنٍ لَاصِقٍ" }, /* p. 54 */
                { id: "tah-01-01-09", titre: "Odeur du goudron de l'outre du voyageur", titre_ar: "أَوْ بِرَائِحَةِ قَطِرَانِ وِعَاءِ مُسَافِرٍ" }, /* p. 55 */
                { id: "tah-01-01-10", titre: "Eau changée par ce qui naît d'elle", titre_ar: "أَوْ بِمُتَوَلِّدٍ مِنْهُ" }, /* p. 56 */
                { id: "tah-01-01-11", titre: "Eau changée par son lit, comme le sel", titre_ar: "أَوْ بِقَرَارِهِ كَمِلْحٍ" }, /* p. 56 */
                { id: "tah-01-01-12", titre: "Eau changée par ce qu'on y jette (terre, sel)", titre_ar: "أَوْ بِمَطْرُوحٍ وَلَوْ قَصْدًا مِنْ تُرَابٍ …" }, /* p. 57 */
                { id: "tah-01-01-13", titre: "Le sel : l'avis le plus fort", titre_ar: "وَالْأَرْجَحُ السَّلْبُ بِالْمِلْحِ" }, /* p. 58 */
                { id: "tah-01-01-14", titre: "Sel fabriqué : hésitation (taraddoud)", titre_ar: "وَفِي الِاتِّفَاقِ عَلَى السَّلْبِ بِهِ إنْ …" }, /* p. 58 */
                { id: "tah-01-01-15", titre: "Eau changée par ce qui s'en sépare d'ordinaire", titre_ar: "لَا بِمُتَغَيِّرٍ لَوْنًا أَوْ طَعْمًا أَوْ …" }, /* p. 58 */
                { id: "tah-01-01-16", titre: "Changement net dû à la corde ou au seau du puits", titre_ar: "وَيَضُرُّ بَيِّنُ تَغَيُّرٍ بِحَبْلِ سَانِيَةٍ" }, /* p. 61 */
                { id: "tah-01-01-17a", titre: "La mare changée par les déjections du bétail", titre_ar: "الغَدِيرُ يَتَغَيَّرُ بِرَوْثِ المَاشِيَةِ" }, /* p. 62 — un seul segment, deux sous-fiches (étape 3) */
                { id: "tah-01-01-17b", titre: "Le puits changé par des feuilles ou de la paille", titre_ar: "البِئْرُ تَتَغَيَّرُ بِوَرَقِ الشَّجَرِ أَوِ التِّبْنِ" }, /* p. 62 */
                { id: "tah-01-01-18", titre: "Mélange de même aspect que l'eau : question ouverte", titre_ar: "وَفِي جَعْلِ الْمُخَالِطِ الْمُوَافِقِ كَالْمُخَالِفِ نَظَرٌ" }, /* p. 64 */
                { id: "tah-01-01-19", titre: "Eau passée par la bouche : deux avis", titre_ar: "وَفِي التَّطْهِيرِ بِمَاءٍ جُعِلَ فِي الْفَمِ …" }, /* p. 65 */
                { id: "tah-01-01-20", titre: "Eau déjà utilisée pour lever le hadath", titre_ar: "وَكُرِهَ مَاءٌ مُسْتَعْمَلٌ فِي حَدَثٍ" }, /* p. 66 */
                { id: "tah-01-01-21", titre: "Eau déjà utilisée pour autre chose : hésitation", titre_ar: "وَفِي غَيْرِهِ تَرَدُّدٌ" }, /* p. 69 */
                { id: "tah-01-01-22", titre: "Peu d'eau touchée par une impureté sans changement", titre_ar: "وَيَسِيرٌ كَآنِيَةِ وُضُوءٍ وَغُسْلٍ بِنَجَسٍ لَمْ …" }, /* p. 70 */
                { id: "tah-01-01-23", titre: "Eau où un chien a lapé", titre_ar: "أَوْ وَلَغَ فِيهِ كَلْبٌ" }, /* p. 74 */
                { id: "tah-01-01-24", titre: "Eau stagnante où l'on se lave", titre_ar: "وَرَاكِدٌ يُغْتَسَلُ فِيهِ" }, /* p. 74 */
                { id: "tah-01-01-25", titre: "Reste du buveur de vin et de qui ne se garde pas de l'impur", titre_ar: "وَسُؤْرُ شَارِبِ خَمْرٍ وَمَا أَدْخَلَ يَدَهُ …" }, /* p. 77 */
                { id: "tah-01-01-26", titre: "Exceptions : précaution difficile, ou nourriture", titre_ar: "لَا إنْ عَسُرَ الِاحْتِرَازُ مِنْهُ أَوْ …" }, /* p. 77 */
                { id: "tah-01-01-27", titre: "Eau chauffée au soleil", titre_ar: "كَمُشَمَّسٍ" }, /* p. 78 */
                { id: "tah-01-01-28", titre: "Impureté vue sur sa bouche au moment d'utiliser l'eau", titre_ar: "وَإِنْ رُئِيَتْ عَلَى فِيهِ وَقْتَ اسْتِعْمَالِهِ …" }, /* p. 82 */
                { id: "tah-01-01-29", titre: "Animal terrestre à sang mort dans une eau stagnante", titre_ar: "وَإِذَا مَاتَ بَرِّيٌّ ذُو نَفْسٍ سَائِلَةٍ …" }, /* p. 82 */
                { id: "tah-01-01-30", titre: "Changement dû à l'impureté qui disparaît sans ajout d'eau", titre_ar: "وَإِنْ زَالَ تَغَيُّرُ النَّجِسِ لَا بِكَثْرَةِ …" }, /* p. 84 */
                { id: "tah-01-01-31", titre: "Information donnée par une seule personne, avec sa raison", titre_ar: "وَقُبِلَ خَبَرُ الْوَاحِدِ إنْ بَيَّنَ وَجْهَهَا" }, /* p. 86 ; Mawāhib imprime « وَجْهًا », corrigé (v1.9) */
                { id: "tah-01-01-32", titre: "… ou s'ils sont de la même école", titre_ar: "أَوْ اتَّفَقَا مَذْهَبًا" }, /* p. 86 */
                { id: "tah-01-01-33", titre: "Sinon : il est jugé préférable de délaisser l'eau", titre_ar: "وَإِلَّا فَقَالَ يُسْتَحْسَنُ تَرْكُهُ" }, /* p. 86 */
                { id: "tah-01-01-34", titre: "L'eau versée sur l'impureté, ou l'inverse", titre_ar: "وَوُرُودُ الْمَاءِ عَلَى النَّجَاسَةِ كَعَكْسِهِ" } /* p. 86 */
              ]
            },
            /* tah-01-02 — t. 1, p. 86–130 (Shamela 569, pages 85–129) — 76 segments du matn (75 au squelette + 16b) */
            {
              id: "tah-01-02",
              titre: "Le pur et l'impur",
              titre_ar: "الطَّاهِرُ وَالنَّجِسُ",
              masail: [
                { id: "tah-01-02-01", titre: "Le pur : cadavre de l'animal sans sang", titre_ar: "فَصْلٌ الطَّاهِرُ مَيِّتُ مَا لَا دَمَ …" }, /* p. 86 */
                { id: "tah-01-02-02", titre: "L'animal marin", titre_ar: "وَالْبَحْرِيِّ" }, /* p. 88 */
                { id: "tah-01-02-03", titre: "… même s'il vit longtemps sur terre", titre_ar: "وَلَوْ طَالَتْ حَيَاتُهُ بِبَرٍّ" }, /* p. 88 */
                { id: "tah-01-02-04", titre: "L'animal égorgé rituellement", titre_ar: "وَمَا ذُكِّيَ" }, /* p. 88 ; Mawāhib imprime « ذَكَّى », corrigé (v1.9) */
                { id: "tah-01-02-05", titre: "Ses parties, sauf s'il est interdit à la consommation", titre_ar: "وَجُزْؤُهُ إلَّا مُحَرَّمَ الْأَكْلِ" }, /* p. 88 */
                { id: "tah-01-02-06", titre: "Laine, poils, duvet et crins, même du porc", titre_ar: "وَصُوفٌ وَوَبَرٌ وَزَغَبُ رِيشٍ وَشَعْرٌ وَلَوْ …" }, /* p. 89 */
                { id: "tah-01-02-07", titre: "… s'ils sont tondus", titre_ar: "إنْ جُزَّتْ" }, /* p. 89 */
                { id: "tah-01-02-08", titre: "Les choses inertes", titre_ar: "وَالْجَمَادُ وَهُوَ جِسْمٌ غَيْرُ حَيٍّ وَمُنْفَصِلٍ …" }, /* p. 89 */
                { id: "tah-01-02-09", titre: "… sauf ce qui enivre", titre_ar: "إلَّا الْمُسْكِرَ" }, /* p. 90 */
                { id: "tah-01-02-10", titre: "L'être vivant", titre_ar: "وَالْحَيُّ" }, /* p. 91 */
                { id: "tah-01-02-11", titre: "Ses larmes et sa sueur", titre_ar: "وَدَمْعُهُ وَعَرَقُهُ" }, /* p. 91 */
                { id: "tah-01-02-12", titre: "Sa salive, son mucus et ses œufs", titre_ar: "وَلُعَابُهُ وَمُخَاطُهُ وَبَيْضُهُ" }, /* p. 91 */
                { id: "tah-01-02-13", titre: "… même s'il a mangé de l'impur", titre_ar: "وَلَوْ أَكَلَ نَجِسًا" }, /* p. 92 */
                { id: "tah-01-02-14", titre: "… sauf l'œuf gâté", titre_ar: "إلَّا الْمِذْرَ" }, /* p. 93 */
                { id: "tah-01-02-15", titre: "Ce qui sort après la mort", titre_ar: "وَالْخَارِجُ بَعْدَ الْمَوْتِ" }, /* p. 93 */
                { id: "tah-01-02-16", titre: "Le lait humain, sauf celui d'un mort", titre_ar: "وَلَبَنُ آدَمِيٍّ إلَّا الْمَيِّتِ" }, /* p. 93 */
                { id: "tah-01-02-16b", titre: "Le lait des autres animaux suit leur chair", titre_ar: "وَلَبَنُ غَيْرِهِ تَابِعٌ" }, /* p. 94 — segment manqué par le squelette (v1.9) */
                { id: "tah-01-02-17", titre: "Urine et excréments de l'animal licite", titre_ar: "وَبَوْلٌ وَعَذِرَةٌ مِنْ مُبَاحٍ" }, /* p. 94 */
                { id: "tah-01-02-18", titre: "… sauf s'il se nourrit d'impur", titre_ar: "إلَّا الْمُتَغَذِّي بِنَجَسٍ" }, /* p. 94 */
                { id: "tah-01-02-19", titre: "La vomissure, sauf celle qui a changé", titre_ar: "وَقَيْءٌ إلَّا الْمُتَغَيِّرُ عَنْ الطَّعَامِ" }, /* p. 94 */
                { id: "tah-01-02-20", titre: "Bile jaune et phlegme", titre_ar: "وَصَفْرَاءُ وَبَلْغَمٌ" }, /* p. 95 */
                { id: "tah-01-02-21", titre: "Le fiel de l'animal licite", titre_ar: "وَمَرَارَةُ مُبَاحٍ" }, /* p. 95 */
                { id: "tah-01-02-22", titre: "Le sang non répandu", titre_ar: "وَدَمٌ لَمْ يُسْفَحْ" }, /* p. 96 */
                { id: "tah-01-02-23", titre: "Le musc", titre_ar: "وَمِسْكٌ" }, /* p. 96 */
                { id: "tah-01-02-24", titre: "Sa poche (fa'ra)", titre_ar: "وَفَأْرَتُهُ" }, /* p. 97 */
                { id: "tah-01-02-25", titre: "Culture arrosée d'une impureté", titre_ar: "وَزَرْعٌ بِنَجَسٍ" }, /* p. 97 */
                { id: "tah-01-02-26", titre: "Le vin pétrifié", titre_ar: "وَخَمْرٌ تَحَجَّرَ" }, /* p. 97 */
                { id: "tah-01-02-27", titre: "… ou devenu vinaigre", titre_ar: "أَوْ خُلِّلَ" }, /* p. 97 */
                { id: "tah-01-02-28", titre: "L'impur : ce qui a été excepté", titre_ar: "وَالنَّجَسُ مَا اسْتَثْنَى" }, /* p. 98 */
                { id: "tah-01-02-29", titre: "Cadavre des autres animaux", titre_ar: "وَمَيِّتُ غَيْرِ مَا ذَكَرَ" }, /* p. 98 */
                { id: "tah-01-02-30", titre: "… même un pou", titre_ar: "وَلَوْ قَمْلَةً" }, /* p. 98 */
                { id: "tah-01-02-31", titre: "Le cadavre humain : l'avis le plus apparent", titre_ar: "وَآدَمِيًّا وَالْأَظْهَرُ طَهَارَتُهُ" }, /* p. 99 */
                { id: "tah-01-02-32", titre: "Ce qu'on détache d'un vivant ou d'un mort (corne, os, ivoire, ongle…)", titre_ar: "وَمَا أُبِينَ مِنْ حَيٍّ أَوْ مَيِّتٍ …" }, /* p. 100 */
                { id: "tah-01-02-33", titre: "Le tuyau de plume", titre_ar: "وَقَصَبَةِ رِيشٍ" }, /* p. 100 */
                { id: "tah-01-02-34", titre: "La peau, même tannée", titre_ar: "وَجِلْدٍ وَلَوْ دُبِغَ" }, /* p. 101 */
                { id: "tah-01-02-35", titre: "Tolérance accordée pour la peau tannée", titre_ar: "وَرُخِّصَ فِيهِ مُطْلَقًا" }, /* p. 101 */
                { id: "tah-01-02-36", titre: "… sauf celle du porc", titre_ar: "إلَّا مِنْ خِنْزِيرٍ" }, /* p. 101 */
                { id: "tah-01-02-37", titre: "… après tannage", titre_ar: "بَعْدَ دَبْغِهِ" }, /* p. 101 */
                { id: "tah-01-02-38", titre: "… pour les choses sèches et l'eau", titre_ar: "فِي يَابِسٍ وَمَاءٍ" }, /* p. 101 */
                { id: "tah-01-02-39", titre: "L'ivoire : déconseillé selon la Mudawwana", titre_ar: "وَفِيهَا كَرَاهَةُ الْعَاجِ" }, /* p. 102 */
                { id: "tah-01-02-40", titre: "Abstention sur le kaymakht", titre_ar: "وَالتَّوَقُّفُ فِي الْكَيْمَخْتِ" }, /* p. 103 */
                { id: "tah-01-02-41", titre: "Sperme, madhy et wadî", titre_ar: "وَمَنِيٍّ وَمَذْيٍ وَوَدْيٍ" }, /* p. 104 */
                { id: "tah-01-02-42", titre: "Pus et sanie", titre_ar: "وَقَيْحٍ وَصَدِيدٍ" }, /* p. 104 */
                { id: "tah-01-02-43", titre: "Humidité du sexe", titre_ar: "وَرُطُوبَةِ فَرْجٍ" }, /* p. 105 */
                { id: "tah-01-02-44", titre: "Le sang répandu", titre_ar: "وَدَمٍ مَسْفُوحٍ" }, /* p. 106 */
                { id: "tah-01-02-45", titre: "… même de poisson", titre_ar: "وَلَوْ مِنْ سَمَكٍ" }, /* p. 106 */
                { id: "tah-01-02-46", titre: "… ou de mouche", titre_ar: "وَذُبَابٍ" }, /* p. 106 */
                { id: "tah-01-02-47", titre: "La bile noire", titre_ar: "وَسَوْدَاءَ" }, /* p. 106 */
                { id: "tah-01-02-48", titre: "Cendre et fumée d'une impureté", titre_ar: "وَرَمَادِ نَجِسٍ وَدُخَانِهِ" }, /* p. 106 */
                { id: "tah-01-02-49", titre: "Urine et excréments humains", titre_ar: "وَبَوْلٍ وَعَذِرَةٍ مِنْ آدَمِيٍّ" }, /* p. 108 */
                { id: "tah-01-02-50", titre: "… et de l'animal interdit ou déconseillé", titre_ar: "وَمُحَرَّمٍ وَمَكْرُوهٍ" }, /* p. 108 */
                { id: "tah-01-02-51a", titre: "Nourriture liquide abondante touchée par peu d'impureté", titre_ar: "وَيَنْجُسُ كَثِيرُ طَعَامٍ مَائِعٍ بِنَجَسٍ قَلَّ" }, /* p. 108 — un seul segment, deux sous-fiches (étape 3, v1.13) */
                { id: "tah-01-02-51b", titre: "La souris dans l'huile ou le beurre", titre_ar: "الفَأْرَةُ تَقَعُ فِي الزَّيْتِ وَالسَّمْنِ" }, /* p. 110 */
                { id: "tah-01-02-52", titre: "Nourriture solide : selon la diffusion", titre_ar: "كَجَامِدٍ إنْ أَمْكَنَ السَّرَيَانُ وَإِلَّا فَبِحَسَبِهِ" }, /* p. 112 */
                { id: "tah-01-02-53a", titre: "L'huile et les liquides souillés ne se purifient pas", titre_ar: "وَلَا يَطْهُرُ زَيْتٌ خُولِطَ وَلَحْمٌ طُبِخَ …" }, /* p. 113 — un seul segment, quatre sous-fiches (étape 3, v1.14) */
                { id: "tah-01-02-53b", titre: "La viande cuite avec une impureté", titre_ar: "وَلَحْمٌ طُبِخَ" }, /* p. 114 */
                { id: "tah-01-02-53c", titre: "Olives salées et œufs bouillis avec une impureté", titre_ar: "وَزَيْتُونٌ مُلِّحَ وَبَيْضٌ صُلِقَ بِنَجَسٍ" }, /* p. 114 */
                { id: "tah-01-02-53d", titre: "La poterie imprégnée d'une impureté pénétrante", titre_ar: "وَفَخَّارٌ بِغَوَّاصٍ" }, /* p. 115 */
                { id: "tah-01-02-54a", titre: "Se servir d'une chose souillée", titre_ar: "وَيُنْتَفَعُ بِمُتَنَجِّسٍ لَا نَجَسٍ فِي غَيْرِ مَسْجِدٍ وَآدَمِيٍّ" }, /* p. 117 — un seul segment, trois sous-fiches (étape 3, v1.14) */
                { id: "tah-01-02-54b", titre: "On ne se sert pas d'une chose impure en soi", titre_ar: "لَا نَجَسٍ" }, /* p. 119 */
                { id: "tah-01-02-54c", titre: "Se soigner avec une impureté", titre_ar: "التَّدَاوِي بِالنَّجَسِ" }, /* p. 119 */
                { id: "tah-01-02-55", titre: "Prier avec le vêtement d'un non-musulman", titre_ar: "وَلَا يُصَلَّى بِلِبَاسِ كَافِرٍ" }, /* p. 121 */
                { id: "tah-01-02-56", titre: "… à la différence de ce qu'il a tissé", titre_ar: "بِخِلَافِ نَسْجِهِ" }, /* p. 121 */
                { id: "tah-01-02-57", titre: "Vêtement où dort une autre personne qui prie", titre_ar: "وَلَا بِمَا يَنَامُ فِيهِ مُصَلٍّ آخَرُ" }, /* p. 122 */
                { id: "tah-01-02-58", titre: "Vêtements de qui ne prie pas, sauf pour la tête", titre_ar: "وَلَا بِثِيَابِ غَيْرِ مُصَلٍّ إلَّا لِرَأْسِهِ" }, /* p. 122 */
                { id: "tah-01-02-59", titre: "Vêtement porté contre le sexe par un non-savant", titre_ar: "وَلَا بِمُحَاذِي فَرْجِ غَيْرِ عَالِمٍ" }, /* p. 123 */
                { id: "tah-01-02-60", titre: "Interdit à l'homme : objet orné, même ceinture ou arme", titre_ar: "وَحَرُمَ اسْتِعْمَالُ ذَكَرٍ مُحَلًّى وَلَوْ مِنْطَقَةً …" }, /* p. 124 */
                { id: "tah-01-02-61", titre: "… sauf le Coran", titre_ar: "إلَّا الْمُصْحَفَ" }, /* p. 125 */
                { id: "tah-01-02-62", titre: "… l'épée", titre_ar: "وَالسَّيْفَ" }, /* p. 126 */
                { id: "tah-01-02-63", titre: "… le nez", titre_ar: "وَالْأَنْفَ" }, /* p. 126 */
                { id: "tah-01-02-64", titre: "… l'attache d'une dent", titre_ar: "وَرَبْطَ سِنٍّ" }, /* p. 126 */
                { id: "tah-01-02-65", titre: "… dans tous les cas", titre_ar: "مُطْلَقًا" }, /* p. 126 */
                { id: "tah-01-02-66", titre: "… la bague en argent", titre_ar: "وَخَاتَمَ الْفِضَّةِ" }, /* p. 126 */
                { id: "tah-01-02-67", titre: "Pas ce qui contient de l'or, même peu", titre_ar: "لَا مَا بَعْضُهُ ذَهَبٌ وَلَوْ قَلَّ" }, /* p. 128 */
                { id: "tah-01-02-68", titre: "Récipient d'or ou d'argent", titre_ar: "وَإِنَاءِ نَقْدٍ" }, /* p. 128 */
                { id: "tah-01-02-69", titre: "Le posséder, même pour une femme", titre_ar: "وَاقْتِنَاؤُهُ، وَإِنْ لِامْرَأَةٍ" }, /* p. 128 */
                { id: "tah-01-02-70", titre: "Récipient recouvert ou plaqué", titre_ar: "وَفِي الْمُغَشَّى وَالْمُمَوَّهِ" }, /* p. 128 */
                { id: "tah-01-02-71", titre: "Récipient renforcé ou muni d'un anneau", titre_ar: "وَالْمُضَبَّبِ وَذِي الْحَلْقَةِ" }, /* p. 129 */
                { id: "tah-01-02-72", titre: "Récipient de pierre précieuse : deux avis", titre_ar: "وَإِنَاءِ الْجَوْهَرِ قَوْلَانِ" }, /* p. 129 */
                { id: "tah-01-02-73", titre: "Permis à la femme : ce qu'elle porte", titre_ar: "وَجَائِزٌ لِلْمَرْأَةِ الْمَلْبُوسُ مُطْلَقًا" }, /* p. 130 */
                { id: "tah-01-02-74", titre: "… même une sandale", titre_ar: "وَلَوْ نَعْلًا" }, /* p. 130 */
                { id: "tah-01-02-75", titre: "… mais pas un lit ou semblable", titre_ar: "لَا كَسَرِيرٍ" } /* p. 130 */
              ]
            },
            /* tah-01-03 — t. 1, p. 130–179 (Shamela 569, pages 129–178) — 50 segments du matn */
            {
              id: "tah-01-03",
              titre: "Ôter l'impureté",
              titre_ar: "فِي بَيَانِ حُكْمِ النَّجَاسَةِ",
              masail: [
                { id: "tah-01-03-01a", titre: "Ôter l'impureté pour prier : sunna ou obligation (khilâf)", titre_ar: "فَصْلٌ هَلْ إزَالَةُ النَّجَاسَةِ عَنْ ثَوْبِ …" }, /* p. 130 — un seul segment, huit sous-fiches (étape 3, v1.17) */
                { id: "tah-01-03-01b", titre: "Qui refait la prière faite avec une impureté", titre_ar: "إنْ ذَكَرَ وَقَدَرَ وَإِلَّا أَعَادَ" }, /* p. 130 */
                { id: "tah-01-03-01c", titre: "Le vêtement : tout ce que porte le fidèle", titre_ar: "عَنْ ثَوْبِ مُصَلٍّ" }, /* p. 134 */
                { id: "tah-01-03-01d", titre: "… même le bout de son turban", titre_ar: "وَلَوْ طَرَفَ عِمَامَتِهِ" }, /* p. 134 */
                { id: "tah-01-03-01e", titre: "Le corps, et l'impureté avalée", titre_ar: "وَبَدَنِهِ" }, /* p. 135 */
                { id: "tah-01-03-01f", titre: "Le lieu : là où se posent les membres", titre_ar: "وَمَكَانِهِ" }, /* p. 135 */
                { id: "tah-01-03-01g", titre: "… mais non le bout de sa natte", titre_ar: "لَا طَرَفَ حَصِيرِهِ" }, /* p. 137 */
                { id: "tah-01-03-01h", titre: "Jusqu'à quand refaire la prière", titre_ar: "وَإِلَّا أَعَادَ الظُّهْرَيْنِ لِلِاصْفِرَارِ" }, /* p. 138 */
                { id: "tah-01-03-02", titre: "Impureté qui tombe pendant la prière", titre_ar: "وَسُقُوطُهَا فِي صَلَاةٍ مُبْطِلٌ" }, /* p. 140 */
                { id: "tah-01-03-03", titre: "… ou dont on se souvient pendant la prière", titre_ar: "كَذِكْرِهَا فِيهَا" }, /* p. 140 */
                { id: "tah-01-03-04", titre: "… pas avant la prière", titre_ar: "لَا قَبْلَهَا" }, /* p. 141 */
                { id: "tah-01-03-05", titre: "… ou sous une sandale qu'on retire", titre_ar: "أَوْ كَانَتْ أَسْفَلَ نَعْلٍ فَخَلَعَهَا" }, /* p. 141 */
                { id: "tah-01-03-06", titre: "Tolérance pour ce qui est difficile à éviter", titre_ar: "وَعُفِيَ عَمَّا يَعْسُرُ" }, /* p. 142 */
                { id: "tah-01-03-07", titre: "Le hadath chronique", titre_ar: "كَحَدَثٍ مُسْتَنْكِحٍ" }, /* p. 142 */
                { id: "tah-01-03-08", titre: "Humidité d'hémorroïdes", titre_ar: "وَبَلَلُ بَاسُورٍ" }, /* p. 143 */
                { id: "tah-01-03-09", titre: "… sur la main si on les remet souvent, ou le vêtement", titre_ar: "فِي يَدٍ إنْ كَثُرَ الرَّدُّ، أَوْ …" }, /* p. 144 */
                { id: "tah-01-03-10", titre: "Vêtement de la nourrice qui fait des efforts", titre_ar: "وَثَوْبُ مُرْضِعَةٍ تَجْتَهِدُ" }, /* p. 144 */
                { id: "tah-01-03-11", titre: "Recommandé : un vêtement réservé à la prière", titre_ar: "وَنُدِبَ لَهَا ثَوْبٌ لِلصَّلَاةِ" }, /* p. 145 */
                { id: "tah-01-03-12", titre: "Moins d'un dirham de sang", titre_ar: "وَدُونَ دِرْهَمٍ مِنْ دَمٍ مُطْلَقًا" }, /* p. 146 */
                { id: "tah-01-03-13", titre: "Pus et sanie", titre_ar: "وَقَيْحٍ وَصَدِيدٍ" }, /* p. 147 */
                { id: "tah-01-03-14", titre: "Urine de cheval pour le combattant en terre ennemie", titre_ar: "وَبَوْلُ فَرَسٍ لِغَازٍ بِأَرْضِ حَرْبٍ" }, /* p. 149 */
                { id: "tah-01-03-15", titre: "Trace de mouche venue d'excréments", titre_ar: "وَأَثَرُ ذُبَابٍ مِنْ عَذِرَةٍ" }, /* p. 150 */
                { id: "tah-01-03-16", titre: "Endroit de ventouse essuyé", titre_ar: "وَمَوْضِعُ حِجَامَةٍ مُسِحَ" }, /* p. 150 */
                { id: "tah-01-03-17", titre: "Sinon : refaire dans le temps (interprété par l'oubli)", titre_ar: "وَإِلَّا أَعَادَ فِي الْوَقْتِ وَأُوِّلَ بِالنِّسْيَانِ" }, /* p. 150 */
                { id: "tah-01-03-18", titre: "Boue de pluie, même mêlée d'excréments", titre_ar: "وَكَطِينِ مَطَرٍ، وَإِنْ اخْتَلَطَتْ الْعَذِرَةُ بِالْمُصِيبِ" }, /* p. 150 */
                { id: "tah-01-03-19", titre: "… sauf s'ils dominent", titre_ar: "لَا إنْ غَلَبَتْ" }, /* p. 150 */
                { id: "tah-01-03-20", titre: "Pan de robe allongé d'une femme pour se couvrir", titre_ar: "وَذَيْلُ امْرَأَةٍ مُطَالٍ لِلسَّتْرِ" }, /* p. 152 */
                { id: "tah-01-03-21", titre: "Pied mouillé passant sur une impureté sèche", titre_ar: "وَرِجْلٌ بُلَّتْ يَمُرَّانِ بِنَجَسٍ يَبَسٍ يَطْهُرَانِ …" }, /* p. 153 */
                { id: "tah-01-03-22", titre: "Chaussure et sandale : crottin et urine des bêtes, frottés", titre_ar: "وَخُفٌّ وَنَعْلٌ مِنْ رَوْثِ دَوَابَّ وَبَوْلِهَا …" }, /* p. 153 */
                { id: "tah-01-03-23", titre: "Celui qui fait le mash sans eau : retirer et faire le tayammoum", titre_ar: "فَيَخْلَعُهُ الْمَاسِحُ لَا مَاءَ مَعَهُ وَيَتَيَمَّمُ" }, /* p. 154 */
                { id: "tah-01-03-24", titre: "Pied du pauvre assimilé (choix) ; autres : deux avis", titre_ar: "وَاخْتَارَ إلْحَاقَ رِجْلِ الْفَقِيرِ، وَفِي غَيْرِهِ …" }, /* p. 155 */
                { id: "tah-01-03-25", titre: "Ce qui tombe sur un passant ; croire le musulman", titre_ar: "وَوَاقِعٌ عَلَى مَارٍّ، وَإِنْ سَأَلَ صَدَّقَ …" }, /* p. 155 */
                { id: "tah-01-03-26", titre: "Épée polie et sang licite", titre_ar: "وَكَسَيْفٍ صَقِيلٍ لِإِفْسَادِهِ مِنْ دَمٍ مُبَاحٍ" }, /* p. 156 */
                { id: "tah-01-03-27", titre: "Trace de furoncle non percé", titre_ar: "وَأَثَرُ دُمَّلٍ لَمْ يُنْكَأْ" }, /* p. 156 */
                { id: "tah-01-03-28", titre: "Recommandé si excessif (sang de puces), hors prière", titre_ar: "وَنُدِبَ إنْ تَفَاحَشَ كَدَمِ بَرَاغِيثَ إلَّا …" }, /* p. 158 */
                { id: "tah-01-03-29", titre: "Purifier l'endroit souillé en le lavant, sans intention", titre_ar: "وَيَطْهُرُ مَحَلُّ النَّجَسِ بِلَا نِيَّةٍ بِغَسْلِهِ" }, /* p. 158 */
                { id: "tah-01-03-30", titre: "Endroit connu ; sinon tout l'endroit douteux", titre_ar: "إنْ عَرَفَ وَإِلَّا فَبِجَمِيعِ الْمَشْكُوكِ فِيهِ كَكُمَّيْهِ بِخِلَافِ ثَوْبَيْهِ فَيَتَحَرَّى" }, /* p. 160 */
                { id: "tah-01-03-31", titre: "Avec une eau purifiante qui se sépare de même", titre_ar: "بِطَهُورٍ مُنْفَصِلٍ كَذَلِكَ" }, /* p. 162 */
                { id: "tah-01-03-32", titre: "Pas d'obligation d'essorer", titre_ar: "وَلَا يَلْزَمُ عَصْرُهُ" }, /* p. 163 */
                { id: "tah-01-03-33", titre: "Disparition du goût ; couleur et odeur tenaces", titre_ar: "مَعَ زَوَالِ طَعْمِهِ لَا لَوْنٍ وَرِيحٍ …" }, /* p. 163 */
                { id: "tah-01-03-34", titre: "Eau de lavage changée : impure", titre_ar: "وَالْغُسَالَةُ الْمُتَغَيِّرَةُ نَجِسَةٌ" }, /* p. 164 */
                { id: "tah-01-03-35", titre: "Impureté ôtée sans eau absolue : ce qui touche l'endroit", titre_ar: "وَلَوْ زَالَ عَيْنُ النَّجَاسَةِ بِغَيْرِ الْمَاءِ …" }, /* p. 165 */
                { id: "tah-01-03-36", titre: "Doute sur l'atteinte du vêtement : aspersion (nadh)", titre_ar: "وَإِنْ شَكَّ فِي إصَابَتِهَا الثَّوْبَ وَجَبَ …" }, /* p. 165 */
                { id: "tah-01-03-37", titre: "Aspersion omise : refaire la prière, comme le lavage", titre_ar: "وَإِنْ تَرَكَ أَعَادَ الصَّلَاةَ كَالْغَسْلِ" }, /* p. 166 */
                { id: "tah-01-03-38", titre: "Définition : asperger à la main", titre_ar: "وَهُوَ رَشٌّ بِالْيَدِ" }, /* p. 167 */
                { id: "tah-01-03-39", titre: "Aspersion sans intention", titre_ar: "بِلَا نِيَّةٍ" }, /* p. 167 */
                { id: "tah-01-03-40", titre: "Pas en cas de doute sur l'impureté de ce qui a touché", titre_ar: "لَا إنْ شَكَّ فِي نَجَاسَةِ الْمُصِيبِ" }, /* p. 168 */
                { id: "tah-01-03-41", titre: "Doute sur les deux : rien à faire", titre_ar: "أَوْ فِيهِمَا" }, /* p. 168 */
                { id: "tah-01-03-42", titre: "Le corps : comme le vêtement, ou lavage obligatoire (khilâf)", titre_ar: "وَهَلْ الْجَسَدُ كَالثَّوْبِ أَوْ يَجِبُ غَسْلُهُ …" }, /* p. 168 */
                { id: "tah-01-03-43a", titre: "Eau purifiante confondue avec une eau impure : les cas", titre_ar: "وَإِنْ اشْتَبَهَ طَهُورٌ بِمُتَنَجِّسٍ، أَوْ نَجِسٍ …" }, /* p. 170 — un seul segment, trois sous-fiches (étape 3, v1.20) */
                { id: "tah-01-03-43b", titre: "Autant de prières que d'eaux impures, plus une : les cinq avis", titre_ar: "صَلَّى بِعَدَدِ النَّجِسِ وَزِيَادَةِ إنَاءٍ" }, /* p. 170 */
                { id: "tah-01-03-43c", titre: "Récipients confondus : cas particuliers", titre_ar: "وَإِنْ اشْتَبَهَ طَهُورٌ … — تَنْبِيهَاتٌ" }, /* p. 172 */
                { id: "tah-01-03-44", titre: "Laver sept fois le récipient d'eau (recommandé)", titre_ar: "وَنُدِبَ غَسْلُ إنَاءِ مَاءٍ وَيُرَاقُ لَا …" }, /* p. 174 */
                { id: "tah-01-03-45", titre: "Un lavage de pur culte", titre_ar: "تَعَبُّدًا" }, /* p. 177 */
                { id: "tah-01-03-46", titre: "Pour le lapement d'un chien seulement", titre_ar: "بِوُلُوغِ كَلْبٍ مُطْلَقًا لَا غَيْرِهِ" }, /* p. 177 */
                { id: "tah-01-03-47", titre: "Au moment de se servir du récipient", titre_ar: "عِنْدَ قَصْدِ الِاسْتِعْمَالِ" }, /* p. 178 */
                { id: "tah-01-03-48", titre: "Sans intention", titre_ar: "بِلَا نِيَّةٍ" }, /* p. 178 */
                { id: "tah-01-03-49", titre: "Pas de terre", titre_ar: "وَلَا تَتْرِيبَ" }, /* p. 179 */
                { id: "tah-01-03-50", titre: "Pas de répétition pour plusieurs chiens", titre_ar: "وَلَا يَتَعَدَّدُ بِوُلُوغِ كَلْبٍ أَوْ كِلَابٍ" } /* p. 179 */
              ]
            },
            /* tah-01-04 — t. 1, p. 179–266 (Shamela 569, pages 178–265) — 56 segments du matn */
            {
              id: "tah-01-04",
              titre: "Les ablutions : piliers, sunna, convenances",
              titre_ar: "فَرَائِضُ الوُضُوءِ وَسُنَنُهُ وَفَضَائِلُهُ",
              masail: [
                { id: "tah-01-04-01a", titre: "Les ablutions : définition et statuts", titre_ar: "فَصْلٌ: فَرَائِضُ الْوُضُوءِ" }, /* p. 179 — un seul segment, sept sous-fiches (étape 3, v1.22) */
                { id: "tah-01-04-01b", titre: "Les conditions des ablutions", titre_ar: "فَرَائِضُ الْوُضُوءِ — الشُّرُوطُ" }, /* p. 182 */
                { id: "tah-01-04-01c", titre: "Les sept piliers de Khalīl", titre_ar: "فَرَائِضُ الْوُضُوءِ — عَدَدُهَا" }, /* p. 182 */
                { id: "tah-01-04-01d", titre: "Le visage en largeur : d'une oreille à l'autre", titre_ar: "غَسْلُ مَا بَيْنَ الْأُذُنَيْنِ" }, /* p. 183 */
                { id: "tah-01-04-01e", titre: "Le visage en hauteur : de la racine des cheveux au menton", titre_ar: "وَمَنَابِتِ شَعْرِ الرَّأْسِ الْمُعْتَادِ، وَالذَّقَنِ" }, /* p. 184 */
                { id: "tah-01-04-01f", titre: "La surface de la barbe, même longue", titre_ar: "وَظَاهِرِ اللِّحْيَةِ" }, /* p. 186 */
                { id: "tah-01-04-01g", titre: "Laver le visage : commencer par le haut, gestes à éviter", titre_ar: "غَسْلُ مَا بَيْنَ الْأُذُنَيْنِ — فُرُوعٌ" }, /* p. 187 */
                { id: "tah-01-04-02", titre: "Laver la cloison du nez, les rides du front, les lèvres", titre_ar: "فَيَغْسِلُ الْوَتَرَةَ وَأَسَارِيرَ جَبْهَتِهِ وَظَاهِرَ شَفَتَيْهِ" }, /* p. 188 */
                { id: "tah-01-04-03", titre: "Faire pénétrer l'eau dans les poils qui laissent voir la peau", titre_ar: "بِتَخْلِيلِ شَعْرٍ تَظْهَرُ الْبَشَرَةُ تَحْتَهُ" }, /* p. 188 */
                { id: "tah-01-04-04", titre: "Pas la plaie guérie ni le creux de naissance", titre_ar: "لَا جُرْحًا بَرَأَ أَوْ خُلِقَ غَائِرًا" }, /* p. 190 */
                { id: "tah-01-04-05", titre: "Les mains avec les coudes", titre_ar: "وَيَدَيْهِ بِمِرْفَقَيْهِ" }, /* p. 191 */
                { id: "tah-01-04-06a", titre: "Le reste de l'avant-bras amputé", titre_ar: "وَبَقِيَّةُ مِعْصَمٍ إنْ قُطِعَ" }, /* p. 191 — deux sous-fiches (étape 3, v1.23) */
                { id: "tah-01-04-06b", titre: "Amputé, doigt en plus, peau pendante, ongles longs", titre_ar: "وَبَقِيَّةُ مِعْصَمٍ إنْ قُطِعَ — فُرُوعٌ" }, /* p. 192 */
                { id: "tah-01-04-07", titre: "Comme la main rattachée à l'épaule", titre_ar: "كَكَفٍّ بِمَنْكِبٍ" }, /* p. 193 */
                { id: "tah-01-04-08", titre: "Passer l'eau entre les doigts", titre_ar: "بِتَخْلِيلِ أَصَابِعِهِ" }, /* p. 194 */
                { id: "tah-01-04-09", titre: "Pas besoin de tourner la bague", titre_ar: "لَا إجَالَةِ خَاتَمِهِ" }, /* p. 196 */
                { id: "tah-01-04-10a", titre: "Ôter tout autre obstacle à l'eau", titre_ar: "وَنَقَضَ غَيْرَهُ" }, /* p. 197 — trois sous-fiches (étape 3, v1.24) */
                { id: "tah-01-04-10b", titre: "Un peu de pâte collée : l'endroit resté sec", titre_ar: "وَنَقَضَ غَيْرَهُ — اللُّمْعَةُ الْيَسِيرَةُ" }, /* p. 199 */
                { id: "tah-01-04-10c", titre: "Henné, encre, saleté des ongles et autres cas", titre_ar: "وَنَقَضَ غَيْرَهُ — فُرُوعٌ" }, /* p. 200 */
                { id: "tah-01-04-11a", titre: "Essuyer toute la tête", titre_ar: "وَمَسْحُ مَا عَلَى الْجُمْجُمَةِ" }, /* p. 202 — deux sous-fiches (étape 3, v1.25) */
                { id: "tah-01-04-11b", titre: "L'eau de l'essuyage, la main qui sèche, le début", titre_ar: "وَمَسْحُ مَا عَلَى الْجُمْجُمَةِ — صِفَتُهُ" }, /* p. 204 */
                { id: "tah-01-04-12", titre: "Jusqu'aux tempes, avec les cheveux qui pendent", titre_ar: "بِعَظْمِ صُدْغَيْهِ مَعَ الْمُسْتَرْخِي" }, /* p. 204 */
                { id: "tah-01-04-13a", titre: "Ni l'homme ni la femme ne défont leurs tresses", titre_ar: "وَلَا يَنْقُضُ ضَفْرَهُ رَجُلٌ أَوْ امْرَأَةٌ" }, /* p. 205 — trois sous-fiches (étape 3, v1.25) */
                { id: "tah-01-04-13b", titre: "Henné, voile, turban, parfum : sur quoi l'on n'essuie pas", titre_ar: "وَلَا يَنْقُضُ ضَفْرَهُ — الْحِنَّاءُ وَالْخِمَارُ وَالْعِمَامَةُ" }, /* p. 206 */
                { id: "tah-01-04-13c", titre: "Cheveux coupés après coup, essuyage oublié : deux cas", titre_ar: "وَلَا يَنْقُضُ ضَفْرَهُ — فُرُوعٌ" }, /* p. 209 */
                { id: "tah-01-04-14", titre: "Glisser les mains dessous au retour", titre_ar: "وَيُدْخِلَانِ يَدَيْهِمَا تَحْتَهُ فِي رَدِّ الْمَسْحِ" }, /* p. 210 */
                { id: "tah-01-04-15", titre: "Laver la tête suffit", titre_ar: "وَغَسْلُهُ مُجْزِئٌ" }, /* p. 211 */
                { id: "tah-01-04-16a", titre: "Laver les pieds : la quatrième obligation", titre_ar: "وَغَسْلُ رِجْلَيْهِ بِكَعْبَيْهِ النَّاتِئَيْنِ بِمَفْصِلَيْ السَّاقَيْنِ" }, /* p. 211 — deux sous-fiches (étape 3, v1.26) ; « بِمَفْصِلَيْ » d'après al-Dardīr (anomalie n° 235) */
                { id: "tah-01-04-16b", titre: "Les chevilles : avec le pied, et lesquelles", titre_ar: "بِكَعْبَيْهِ النَّاتِئَيْنِ بِمَفْصِلَيْ السَّاقَيْنِ" }, /* p. 212 */
                { id: "tah-01-04-17", titre: "Recommandé : passer l'eau entre les orteils", titre_ar: "وَنُدِبَ تَخْلِيلُ أَصَابِعِهِمَا" }, /* p. 213 */
                { id: "tah-01-04-18", titre: "Ongles coupés, tête rasée : rien à refaire", titre_ar: "وَلَا يُعِيدُ مَنْ قَلَمَ ظُفْرَهُ أَوْ حَلَقَ رَأْسَهُ" }, /* p. 214 */
                { id: "tah-01-04-19a", titre: "La barbe rasée après les ablutions : deux avis", titre_ar: "وَفِي لِحْيَتِهِ قَوْلَانِ" }, /* p. 216 — deux sous-fiches (étape 3, v1.26) */
                { id: "tah-01-04-19b", titre: "Peau, croûte ou chair ôtées après les ablutions", titre_ar: "وَفِي لِحْيَتِهِ قَوْلَانِ — مَنْ قُطِعَتْ مِنْهُ بِضْعَةٌ" }, /* p. 217 */
                { id: "tah-01-04-20a", titre: "Le frottement : une obligation", titre_ar: "وَالدَّلْكُ" }, /* p. 218 — trois sous-fiches (étape 3, v1.27) */
                { id: "tah-01-04-20b", titre: "Frotter pendant ou après l'eau ; se faire aider", titre_ar: "وَالدَّلْكُ — الْمُقَارَنَةُ وَالِاسْتِنَابَةُ" }, /* p. 219 */
                { id: "tah-01-04-20c", titre: "L'eau doit atteindre le membre : pluie, rivière, mains secouées", titre_ar: "وَالدَّلْكُ — نَقْلُ الْمَاءِ إلَى الْعُضْوِ" }, /* p. 220 */
                { id: "tah-01-04-21a", titre: "La continuité : son statut, et la petite interruption", titre_ar: "وَهَلْ الْمُوَالَاةُ وَاجِبَةٌ إنْ ذَكَرَ وَقَدَرَ … أَوْ سُنَّةٌ؟ خِلَافٌ" }, /* p. 223 — quatre sous-fiches (étape 3, v1.27) ; « سُنَّةٌ » d'après al-Dardīr (anomalie n° 246) */
                { id: "tah-01-04-21b", titre: "L'oubli : reprendre avec l'intention", titre_ar: "وَبَنَى بِنِيَّةٍ إنْ نَسِيَ مُطْلَقًا" }, /* p. 225 */
                { id: "tah-01-04-21c", titre: "L'eau qui manque : reprendre si le délai n'est pas long", titre_ar: "وَإِنْ عَجَزَ بَنَى مَا لَمْ يَطُلْ بِجَفَافِ أَعْضَاءٍ بِزَمَنٍ اعْتَدَلَا" }, /* p. 226 */
                { id: "tah-01-04-21d", titre: "Essuyer la tête avec l'humidité de la barbe : non", titre_ar: "مَسْحُ الرَّأْسِ بِبَلَلِ اللِّحْيَةِ أَوْ الذِّرَاعَيْنِ" }, /* p. 228 */
                { id: "tah-01-04-22a", titre: "L'intention : une obligation des ablutions", titre_ar: "وَنِيَّةُ رَفْعِ الْحَدَثِ — حُكْمُ النِّيَّةِ وَحَقِيقَتُهَا وَمَحَلُّهَا" }, /* p. 230 — quatre sous-fiches (étape 3, v1.28) */
                { id: "tah-01-04-22b", titre: "À quoi sert l'intention, et ses conditions", titre_ar: "وَنِيَّةُ رَفْعِ الْحَدَثِ — حِكْمَةُ النِّيَّةِ وَشُرُوطُهَا وَأَقْسَامُهَا" }, /* p. 232 */
                { id: "tah-01-04-22c", titre: "Les trois visées de l'intention", titre_ar: "أَوْ الْفَرْضِ أَوْ اسْتِبَاحَةِ مَمْنُوعٍ — كَيْفِيَّةُ النِّيَّةِ" }, /* p. 234 */
                { id: "tah-01-04-22d", titre: "Le moment de l'intention : au lavage du visage", titre_ar: "عِنْدَ وَجْهِهِ — وَقْتُ النِّيَّةِ" }, /* p. 235 */
                { id: "tah-01-04-23", titre: "… même avec l'intention de se rafraîchir", titre_ar: "وَإِنْ مَعَ تَبَرُّدٍ" }, /* p. 235 */
                { id: "tah-01-04-24", titre: "Exclure une partie de ce qu'on veut s'autoriser", titre_ar: "أَوْ أَخْرَجَ بَعْضَ الْمُسْتَبَاحِ" }, /* p. 236 */
                { id: "tah-01-04-25", titre: "Oublier un hadath, sans l'exclure", titre_ar: "أَوْ نَسِيَ حَدَثًا لَا أَخْرَجَهُ" }, /* p. 236 */
                { id: "tah-01-04-26", titre: "Intention de purification en général", titre_ar: "أَوْ نَوَى مُطْلَقَ الطَّهَارَةِ" }, /* p. 236 */
                { id: "tah-01-04-27", titre: "Intention de s'autoriser ce pour quoi elle est recommandée", titre_ar: "أَوْ اسْتِبَاحَةَ مَا نُدِبَتْ لَهُ" }, /* p. 237 */
                { id: "tah-01-04-28", titre: "« Si j'ai perdu mes ablutions, alors c'est pour cela »", titre_ar: "أَوْ قَالَ إنْ كُنْتُ أَحْدَثْتُ فَلَهُ" }, /* p. 237 */
                { id: "tah-01-04-29", titre: "Renouvellement, puis hadath découvert", titre_ar: "أَوْ جَدَّدَ فَتَبَيَّنَ حَدَثُهُ" }, /* p. 239 ; « حَدَثُهُ » d'après al-Dardīr et al-Kharashī (anomalie n° 254) */
                { id: "tah-01-04-30", titre: "Partie oubliée lavée avec l'intention de surplus", titre_ar: "أَوْ تَرَكَ لُمْعَةً فَانْغَسَلَتْ بِنِيَّةِ الْفَضْلِ" }, /* p. 239 */
                { id: "tah-01-04-31", titre: "Intention répartie sur les membres", titre_ar: "أَوْ فَرَّقَ النِّيَّةَ عَلَى الْأَعْضَاءِ" }, /* p. 239 */
                { id: "tah-01-04-32a", titre: "Perdre de vue l'intention après l'avoir formée", titre_ar: "وَعُزُوبُهَا بَعْدَهُ … مُغْتَفَرٌ" }, /* p. 239 — deux sous-fiches (étape 3, v1.29) */
                { id: "tah-01-04-32b", titre: "Rejeter l'intention : pendant ou après les ablutions", titre_ar: "وَرَفْضُهَا مُغْتَفَرٌ" }, /* p. 240 */
                { id: "tah-01-04-33", titre: "Intention un peu avant : khilâf", titre_ar: "وَفِي تَقَدُّمِهَا بِيَسِيرٍ خِلَافٌ" }, /* p. 242 */
                { id: "tah-01-04-34a", titre: "Première sunna : se laver les mains trois fois, par culte", titre_ar: "وَسُنَنُهُ غَسْلُ يَدَيْهِ أَوَّلًا ثَلَاثًا تَعَبُّدًا … — الْحُكْمُ وَالصِّفَةُ" }, /* p. 242 — deux sous-fiches (étape 3, v1.29) */
                { id: "tah-01-04-34b", titre: "Mains douteuses ou impures, grand récipient, manière de les laver", titre_ar: "غَسْلُ يَدَيْهِ أَوَّلًا — قَبْلَ إدْخَالِهِمَا الْإِنَاءَ" }, /* p. 243 */
                { id: "tah-01-04-35", titre: "Rinçage de la bouche et aspiration de l'eau", titre_ar: "وَمَضْمَضَةٌ وَاسْتِنْشَاقٌ" }, /* p. 245 */
                { id: "tah-01-04-36", titre: "Insister quand on ne jeûne pas", titre_ar: "وَبَالَغَ مُفْطِرٌ" }, /* p. 246 */
                { id: "tah-01-04-37", titre: "Six poignées, ou une seule", titre_ar: "وَفِعْلُهُمَا بِسِتٍّ أَفْضَلُ وَجَازَا أَوْ إحْدَاهُمَا …" }, /* p. 246 */
                { id: "tah-01-04-38", titre: "Rejeter l'eau du nez", titre_ar: "وَاسْتِنْثَارٌ" }, /* p. 247 */
                { id: "tah-01-04-39", titre: "Essuyer les deux faces de chaque oreille", titre_ar: "وَمَسْحُ وَجْهَيْ كُلِّ أُذُنٍ" }, /* p. 248 */
                { id: "tah-01-04-40", titre: "Reprendre de l'eau pour les oreilles", titre_ar: "وَتَجْدِيدُ مَائِهِمَا" }, /* p. 248 */
                { id: "tah-01-04-41", titre: "Revenir en essuyant la tête", titre_ar: "وَرَدُّ مَسْحِ رَأْسِهِ" }, /* p. 249 */
                { id: "tah-01-04-42", titre: "L'ordre des piliers", titre_ar: "وَتَرْتِيبُ فَرَائِضِهِ" }, /* p. 249 */
                { id: "tah-01-04-43a", titre: "Membre fait hors ordre : seul ou avec la suite", titre_ar: "فَيُعَادُ الْمُنَكَّسُ وَحْدَهُ إنْ بَعُدَ بِجَفَافٍ … — الْحُكْمُ" }, /* p. 250 — deux sous-fiches (étape 3, v1.31) */
                { id: "tah-01-04-43b", titre: "Inversions : cas pratiques et objections", titre_ar: "فَيُعَادُ الْمُنَكَّسُ … — الصُّوَرُ وَالْإِشْكَالَاتُ" }, /* p. 251 */
                { id: "tah-01-04-44a", titre: "Obligation ou sunna oubliée", titre_ar: "وَمَنْ تَرَكَ فَرْضًا أَتَى بِهِ وَبِالصَّلَاةِ … — النِّسْيَانُ" }, /* p. 252 — deux sous-fiches (étape 3, v1.31) */
                { id: "tah-01-04-44b", titre: "Omission voulue, oreilles, doute", titre_ar: "وَمَنْ تَرَكَ فَرْضًا … — الْعَمْدُ وَالْأُذُنَانِ وَالشَّكُّ" }, /* p. 253 */
                { id: "tah-01-04-45", titre: "Convenances : un lieu pur", titre_ar: "وَفَضَائِلُهُ مَوْضِعٌ طَاهِرٌ" }, /* p. 255 */
                { id: "tah-01-04-46", titre: "Peu d'eau, sans limite", titre_ar: "وَقِلَّةُ مَاءٍ بِلَا حَدٍّ كَالْغُسْلِ" }, /* p. 256 */
                { id: "tah-01-04-47", titre: "Commencer par la droite ; récipient ouvert", titre_ar: "وَتَيَمُّنُ أَعْضَاءٍ وَإِنَاءٍ إنْ فُتِحَ" }, /* p. 258 */
                { id: "tah-01-04-48", titre: "Commencer par l'avant de la tête", titre_ar: "وَبَدْءٌ بِمُقَدَّمِ رَأْسِهِ" }, /* p. 259 */
                { id: "tah-01-04-49", titre: "Deuxième et troisième lavage", titre_ar: "وَشَفْعُ غَسْلِهِ وَتَثْلِيثُهُ" }, /* p. 259 */
                { id: "tah-01-04-50", titre: "Les pieds aussi ? La quatrième fois déconseillée ou interdite ? (khilâf)", titre_ar: "وَهَلْ الرِّجْلَانِ كَذَلِكَ أَوْ الْمَطْلُوبُ الْإِنْقَاءُ؟ …" }, /* p. 261 */
                { id: "tah-01-04-51", titre: "Ordre des sunna, entre elles ou avec les piliers", titre_ar: "وَتَرْتِيبُ سُنَنِهِ أَوْ مَعَ فَرَائِضِهِ" }, /* p. 263 */
                { id: "tah-01-04-52", titre: "Le siwâk, même au doigt", titre_ar: "وَسِوَاكٌ وَإِنْ بِأُصْبُعٍ كَصَلَاةٍ بَعُدَتْ مِنْهُ" }, /* p. 263 — matn complété (anomalie n° 278, v1.32) */
                { id: "tah-01-04-53", titre: "La basmala", titre_ar: "وَتَسْمِيَةٌ وَتُشْرَعُ فِي غُسْلٍ وَتَيَمُّمٍ وَأَكْلٍ …" }, /* p. 266 — matn complété (anomalie n° 279, v1.32) */
                { id: "tah-01-04-54", titre: "La basmala en entrant et en sortant (maison, mosquée)", titre_ar: "وَدُخُولٍ وَضِدِّهِ لِمَنْزِلٍ وَمَسْجِدٍ" }, /* p. 266 — génitif (anomalie n° 280, v1.32) */
                { id: "tah-01-04-55", titre: "La basmala : vêtement, porte, lampe, rapport, chaire, défunt", titre_ar: "وَلُبْسٍ وَغَلْقِ بَابٍ وَإِطْفَاءِ مِصْبَاحٍ …" }, /* p. 266 — génitif, matn complété (anomalie n° 280, v1.32) */
                { id: "tah-01-04-55b", titre: "Ce qui n'est pas une convenance : allonger le lavage, essuyer la nuque, ne pas s'essuyer", titre_ar: "وَلَا تُنْدَبُ إِطَالَةُ الْغُرَّةِ …" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 103–104 (anomalie n° 281, v1.33) */
                { id: "tah-01-04-56", titre: "Doute sur une troisième fois : deux avis", titre_ar: "وَإِنْ شَكَّ فِي ثَالِثَةٍ فَفِي كَرَاهَتِهَا …" } /* p. 266 */
              ]
            },
            /* tah-01-05 — t. 1, p. 267–289 (Shamela 569, pages 266–288) — 37 segments du matn */
            {
              id: "tah-01-05",
              titre: "Les convenances des besoins naturels",
              titre_ar: "آدَابُ قَضَاءِ الحَاجَةِ",
              masail: [
                { id: "tah-01-05-01a", titre: "Uriner sur un sol meuble, pur ou impur", titre_ar: "نُدِبَ لِقَاضِي الْحَاجَةِ جُلُوسٌ وَمُنِعَ بِرَخْوٍ نَجِسٍ" }, /* p. 267 ; Mawāhib imprime « وَمِنْهُ », corrigé (v1.8) ; « وَتَعَيَّنَ الْقِيَامُ » absent du « ص » (anomalie n° 290) */
                { id: "tah-01-05-01b", titre: "Le sol dur ; les selles", titre_ar: "وَأَمَّا الْمَوْضِعُ الصُّلْبُ …" }, /* p. 268–269 ; sous-fiche de 01 (v1.34) */
                { id: "tah-01-05-02", titre: "S'appuyer sur le pied gauche, se nettoyer de la main gauche", titre_ar: "وَاعْتِمَادٌ عَلَى رِجْلٍ وَاسْتِنْجَاءٌ بِيَدٍ يُسْرَيَيْنِ" }, /* p. 269 */
                { id: "tah-01-05-03", titre: "Mouiller la main avant, la laver après", titre_ar: "وَبَلُّهَا قَبْلَ لُقِيِّ الْأَذَى وَغَسْلُهَا بِكَتُرَابٍ …" }, /* p. 269 */
                { id: "tah-01-05-04", titre: "Se couvrir jusqu'à l'endroit", titre_ar: "وَسَتْرٌ إلَى مَحِلِّهِ" }, /* p. 269 */
                { id: "tah-01-05-05", titre: "Préparer de quoi se nettoyer", titre_ar: "وَإِعْدَادُ مُزِيلِهِ" }, /* p. 269 */
                { id: "tah-01-05-06", titre: "Un nombre impair", titre_ar: "وَوِتْرُهُ" }, /* p. 270 */
                { id: "tah-01-05-07", titre: "Commencer par l'avant", titre_ar: "وَتَقْدِيمُ قُبُلِهِ" }, /* p. 270 */
                { id: "tah-01-05-08", titre: "Écarter les cuisses", titre_ar: "وَتَفْرِيجُ فَخِذَيْهِ" }, /* p. 270 */
                { id: "tah-01-05-09", titre: "Se détendre", titre_ar: "وَاسْتِرْخَاؤُهُ" }, /* p. 270 */
                { id: "tah-01-05-10", titre: "Se couvrir la tête", titre_ar: "وَتَغْطِيَةُ رَأْسِهِ" }, /* p. 270 */
                { id: "tah-01-05-11", titre: "Ne pas se retourner", titre_ar: "وَعَدَمُ الْتِفَاتِهِ" }, /* p. 270 */
                { id: "tah-01-05-12", titre: "Invocation avant et après", titre_ar: "وَذِكْرُ وِرْدٍ بَعْدَهُ وَقَبْلَهُ" }, /* p. 270 */
                { id: "tah-01-05-13a", titre: "Invocation oubliée à l'entrée", titre_ar: "فَإِنْ فَاتَ فَفِيهِ إِنْ لَمْ يُعَدَّ" }, /* p. 271–272 ; Mawāhib vocalise « يَعُدْ », corrigé (anomalie n° 294, v1.35) */
                { id: "tah-01-05-13b", titre: "Mentionner Dieu dans les lieux d'aisance", titre_ar: "ذِكْرِ اللَّهِ تَعَالَى فِي الْخَلَاءِ" }, /* p. 271–274 ; sous-fiche de 13 (v1.35) */
                { id: "tah-01-05-13c", titre: "Se nettoyer avec une bague gravée", titre_ar: "مَسْأَلَةُ الِاسْتِنْجَاءِ بِالْخَاتَمِ" }, /* p. 272–275 ; sous-fiche de 13 (v1.35) */
                { id: "tah-01-05-14", titre: "Silence, sauf nécessité", titre_ar: "وَسُكُوتٌ إلَّا لِمُهِمٍّ" }, /* p. 275 */
                { id: "tah-01-05-15", titre: "En plein air : se cacher et s'éloigner", titre_ar: "وَبِالْفَضَاءِ تَسَتُّرٌ وَبُعْدٌ" }, /* p. 275 */
                { id: "tah-01-05-16", titre: "Éviter les trous", titre_ar: "وَاتِّقَاءُ جُحْرٍ" }, /* p. 275 */
                { id: "tah-01-05-17", titre: "… le vent", titre_ar: "وَرِيحٍ" }, /* p. 276 ; génitif (anomalie n° 301, v1.36) */
                { id: "tah-01-05-18", titre: "… les points d'eau", titre_ar: "وَمَوْرِدٍ" }, /* p. 276 ; génitif (n° 301, v1.36) */
                { id: "tah-01-05-19", titre: "… le chemin", titre_ar: "وَطَرِيقٍ" }, /* p. 276–277 ; génitif (n° 301, v1.36) */
                { id: "tah-01-05-20", titre: "… l'ombre", titre_ar: "وَظِلٍّ" }, /* p. 277 ; génitif (n° 301, v1.36) */
                { id: "tah-01-05-21", titre: "… le sol dur", titre_ar: "وَصُلْبٍ" }, /* p. 277 ; génitif (n° 301, v1.36) */
                { id: "tah-01-05-22", titre: "Aux latrines : écarter le nom de Dieu", titre_ar: "وَبِكَنِيفٍ نَحَّى ذِكْرَ اللَّهِ" }, /* p. 277–278 */
                { id: "tah-01-05-23", titre: "Pied gauche en entrant, pied droit en sortant", titre_ar: "وَيُقَدِّمُ يُسْرَاهُ دُخُولًا وَيُمْنَاهُ خُرُوجًا عَكْسُ مَسْجِدٍ …" }, /* p. 278–279 ; matn complété (n° 304, v1.36) */
                { id: "tah-01-05-24a", titre: "À la maison : se soulager face à la qibla ou dos à elle", titre_ar: "وَجَازَ بِمَنْزِلٍ وَطْءٌ وَبَوْلٌ مُسْتَقْبِلَ قِبْلَةٍ …" }, /* p. 279–280 ; « قِبْلَةٍ » (n° 305, v1.36) */
                { id: "tah-01-05-24b", titre: "Le rapport conjugal et la qibla", titre_ar: "فِي جَمْعِ الْمُصَنِّفِ الْوَطْءَ مَعَ الْبَوْلِ" }, /* p. 280 ; sous-fiche de 24 (v1.36) */
                { id: "tah-01-05-25", titre: "… pas en plein air", titre_ar: "لَا فِي الْفَضَاءِ" }, /* p. 281 */
                { id: "tah-01-05-26", titre: "Avec un écran : deux avis ; le choix d'al-Lakhmī", titre_ar: "وَبِسَتْرٍ قَوْلَانِ تَحْتَمِلُهُمَا وَالْمُخْتَارُ التَّرْكُ" }, /* p. 281 ; matn complété (n° 306, v1.37) */
                { id: "tah-01-05-27", titre: "Le soleil et la lune", titre_ar: "لَا الْقَمَرَيْنِ" }, /* p. 281 */
                { id: "tah-01-05-28", titre: "Jérusalem (Bayt al-Maqdis)", titre_ar: "وَبَيْتِ الْمَقْدِسِ" }, /* p. 281 ; génitif (n° 307, v1.37) */
                { id: "tah-01-05-29", titre: "Obligatoire : l'istibrâ' en vidant les deux voies", titre_ar: "وَوَجَبَ اسْتِبْرَاءٌ بِاسْتِفْرَاغِ أَخْبَثَيْهِ" }, /* p. 281–282 */
                { id: "tah-01-05-30a", titre: "Presser et tirer doucement le membre", titre_ar: "مَعَ سَلْتِ ذَكَرٍ وَنَتْرٍ خَفَّا" }, /* p. 282–283 ; « خَفَّا » (n° 308, v1.37) */
                { id: "tah-01-05-30b", titre: "Le lavage : ce qu'il faut faire et éviter", titre_ar: "وَلَيْسَ عَلَيْهِ غَسْلُ مَا بَطَنَ مِنْ الْمَخْرَجَيْنِ" }, /* p. 283 ; sous-fiche de 30 (v1.37) */
                { id: "tah-01-05-31", titre: "Recommandé : pierre et eau, puis l'eau seule", titre_ar: "وَنُدِبَ جَمْعُ مَاءٍ وَحَجَرٍ ثُمَّ مَاءٍ" }, /* p. 283–284 ; « مَاءٍ » laissé (n° 309) */
                { id: "tah-01-05-32", titre: "L'eau obligatoire : sperme, règles, lochies", titre_ar: "وَتَعَيَّنَ فِي مَنِيٍّ وَحَيْضٍ وَنِفَاسٍ" }, /* p. 284 */
                { id: "tah-01-05-33a", titre: "… urine de la femme", titre_ar: "وَبَوْلِ امْرَأَةٍ" }, /* p. 284–285 (v1.38) */
                { id: "tah-01-05-33b", titre: "Ce qui s'est beaucoup répandu autour de l'orifice", titre_ar: "وَمُنْتَشِرٍ عَنْ مَخْرَجٍ كَثِيرًا" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 112 (n° 316, v1.38) */
                { id: "tah-01-05-34", titre: "Madhy : laver tout le membre ; intention et prière (deux avis)", titre_ar: "وَمَذْيٍ بِغَسْلِ ذَكَرِهِ كُلِّهِ فَفِي النِّيَّةِ …" }, /* p. 285–286 ; « وَمَذْيٍ » (n° 317, v1.38) */
                { id: "tah-01-05-35", titre: "Pas d'istinjâ' pour un vent", titre_ar: "وَلَا يَسْتَنْجِي مِنْ رِيحٍ" }, /* p. 286 */
                { id: "tah-01-05-36a", titre: "Ce qu'on peut utiliser pour s'essuyer, et ce qu'on ne peut pas", titre_ar: "وَجَازَ بِيَابِسٍ طَاهِرٍ مُنَقٍّ غَيْرِ مُؤْذٍ …" }, /* p. 286–288 (v1.38) */
                { id: "tah-01-05-36b", titre: "Interdit ou déconseillé ? Le charbon, la terre", titre_ar: "الْمَنْعُ فِي هَذِهِ الْأَشْيَاءِ … عَلَى الْكَرَاهَةِ أَوْ عَلَى التَّحْرِيمِ" }, /* p. 288–289 ; sous-fiche de 36 (v1.38) */
                { id: "tah-01-05-37a", titre: "S'il nettoie : cela suffit ; la main", titre_ar: "فَإِنْ أَنْقَتْ أَجْزَأَتْ كَالْيَدِ" }, /* p. 289–290 (v1.38) */
                { id: "tah-01-05-37b", titre: "Moins de trois pierres", titre_ar: "وَدُونَ الثَّلَاثِ" } /* p. 290 ; « وَدُونَ » (n° 324, v1.38) */
              ]
            },
            /* tah-01-06 — t. 1, p. 290–305 (Shamela 569, pages 289–304) — 25 segments du matn, dont 09b, 09c et 15b (16, 20 en trois sous-fiches ; 21, 22 en deux) */
            {
              id: "tah-01-06",
              titre: "Ce qui annule les ablutions",
              titre_ar: "نَوَاقِضُ الوُضُوءِ",
              masail: [
                { id: "tah-01-06-01", titre: "Annulation par le hadath : ce qui sort normalement", titre_ar: "فَصْلٌ نُقِضَ الْوُضُوءُ بِحَدَثٍ وَهُوَ الْخَارِجُ …" }, /* p. 290–291 ; « نُقِضَ » (n° 327, v1.39) */
                { id: "tah-01-06-02", titre: "Pas les calculs ni les vers", titre_ar: "لَا حَصًى وَدُودٌ وَلَوْ بِبِلَّةٍ" }, /* p. 291 */
                { id: "tah-01-06-03a", titre: "Incontinence (salas) selon sa fréquence : quatre cas", titre_ar: "وَبِسَلَسٍ فَارَقَ أَكْثَرَ … وَنُدِبَ إنْ لَازَمَ أَكْثَرَ لَا إنْ شَقَّ" }, /* p. 291–292 (v1.39) */
                { id: "tah-01-06-03b", titre: "Le madhy qu'on peut faire cesser ; le vent ; l'ablution sèche", titre_ar: "كَسَلَسِ مَذْيٍ قَدَرَ عَلَى رَفْعِهِ" }, /* p. 292 ; sous-fiche de 03 (v1.39) */
                { id: "tah-01-06-04", titre: "Fréquence : au temps de prière ou en général (taraddoud)", titre_ar: "وَفِي اعْتِبَارِ الْمُلَازَمَةِ فِي وَقْتِ الصَّلَاةِ …" }, /* p. 292 */
                { id: "tah-01-06-05", titre: "Par les deux voies, ou une ouverture sous l'estomac", titre_ar: "مِنْ مَخْرَجَيْهِ أَوْ ثُقْبَةٍ تَحْتَ الْمَعِدَةِ …" }, /* p. 293 */
                { id: "tah-01-06-06a", titre: "Par sa cause : la perte de raison", titre_ar: "وَبِسَبَبِهِ وَهُوَ زَوَالُ عَقْلٍ" }, /* p. 294–296 (v1.39) */
                { id: "tah-01-06-06b", titre: "Le sommeil : lourd ou léger, court ou long", titre_ar: "وَإِنْ بِنَوْمٍ ثَقُلَ وَلَوْ قَصُرَ لَا خَفَّ وَنُدِبَ إنْ طَالَ" }, /* p. 294–296 ; sous-fiche de 06 (v1.39) */
                { id: "tah-01-06-07", titre: "Toucher une personne qu'on désire d'ordinaire", titre_ar: "وَلَمْسٌ يَلْتَذُّ صَاحِبُهُ بِهِ عَادَةً" }, /* p. 296–297 */
                { id: "tah-01-06-08", titre: "… même un ongle ou un cheveu", titre_ar: "وَلَوْ كَظُفُرٍ أَوْ شَعْرٍ" }, /* p. 297 */
                { id: "tah-01-06-09", titre: "… ou à travers un vêtement", titre_ar: "أَوْ حَائِلٍ وَأُوِّلَ بِالْخَفِيفِ وَبِالْإِطْلَاقِ" }, /* p. 297–298 */
                { id: "tah-01-06-09b", titre: "Rechercher le plaisir ou l'éprouver", titre_ar: "إنْ قَصَدَ لَذَّةً أَوْ وَجَدَهَا لَا انْتَفَيَا" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 120 (n° 338, v1.40) */
                { id: "tah-01-06-09c", titre: "Le baiser sur la bouche", titre_ar: "إلَّا الْقُبْلَةَ بِفَمٍ مُطْلَقًا …" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 120–121 (n° 338, v1.40) */
                { id: "tah-01-06-10", titre: "Ni le plaisir du regard, comme l'érection", titre_ar: "وَلَا لَذَّةٌ بِنَظَرٍ كَإِنْعَاظٍ" }, /* p. 298 ; début du matn complété (n° 338, v1.40) */
                { id: "tah-01-06-11", titre: "Le plaisir avec une proche interdite au mariage", titre_ar: "وَلَذَّةٍ بِمَحْرَمٍ عَلَى الْأَصَحِّ" }, /* p. 298–299 */
                { id: "tah-01-06-12a", titre: "Toucher son propre membre, attaché au corps", titre_ar: "وَمُطْلَقُ مَسِّ ذَكَرِهِ الْمُتَّصِلِ" }, /* p. 299 (v1.41) */
                { id: "tah-01-06-12b", titre: "À travers un écran ; la prière faite sans refaire ses ablutions", titre_ar: "إذَا مَسَّهُ عَلَى حَائِلٍ" }, /* p. 299–300 ; sous-fiche de 12 (v1.41) */
                { id: "tah-01-06-12c", titre: "Même l'hermaphrodite ; avec quelle partie de la main", titre_ar: "وَلَوْ خُنْثَى مُشْكِلًا بِبَطْنٍ أَوْ جَنْبٍ لِكَفٍّ أَوْ أُصْبُعٍ وَإِنْ زَائِدًا حَسَّ" }, /* p. 300 ; fin du segment absente du « ص » (v1.41) */
                { id: "tah-01-06-13", titre: "Par l'apostasie", titre_ar: "وَبِرِدَّةٍ" }, /* p. 300 */
                { id: "tah-01-06-14", titre: "Douter d'un ḥadath après une pureté certaine", titre_ar: "وَبِشَكٍّ فِي حَدَثٍ بَعْدَ طُهْرٍ عُلِمَ" }, /* p. 300 */
                { id: "tah-01-06-15", titre: "… sauf le doute chronique", titre_ar: "إلَّا الْمُسْتَنْكِحَ" }, /* p. 301 ; accusatif (n° 353, v1.41) */
                { id: "tah-01-06-15b", titre: "Douter de ce qui est venu en premier : la pureté ou le ḥadath", titre_ar: "وَبِشَكٍّ فِي سَابِقِهِمَا" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 123 (n° 354, v1.41) */
                { id: "tah-01-06-16a", titre: "Ce qui n'annule pas : l'anus, les testicules, le sexe d'une petite fille", titre_ar: "لَا بِمَسِّ دُبُرٍ أَوْ أُنْثَيَيْنِ أَوْ فَرْجِ صَغِيرَةٍ" }, /* p. 301–302 (v1.42) */
                { id: "tah-01-06-16b", titre: "Ni la vomissure, ni la viande de chameau, ni la saignée, ni le rire dans la prière", titre_ar: "وَقَيْءٍ وَأَكْلِ جَزُورٍ وَذَبْحٍ وَحِجَامَةٍ وَقَهْقَهَةٍ بِصَلَاةٍ" }, /* p. 302 ; « وَ » (n° 355, v1.42) */
                { id: "tah-01-06-16c", titre: "La femme qui touche son propre sexe", titre_ar: "وَمَسِّ امْرَأَةٍ فَرْجَهَا وَأُوِّلَتْ أَيْضًا بِعَدَمِ الْإِلْطَافِ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 123 (n° 356, v1.42) */
                { id: "tah-01-06-17", titre: "Se rincer la bouche après la viande et le lait", titre_ar: "وَنُدِبَ غَسْلُ فَمٍ مِنْ لَحْمٍ وَلَبَنٍ" }, /* p. 302 */
                { id: "tah-01-06-18", titre: "Renouveler ses ablutions si l'on a prié avec", titre_ar: "وَتَجْدِيدُ وُضُوءٍ إنْ صَلَّى بِهِ" }, /* p. 302 */
                { id: "tah-01-06-19", titre: "Douter pendant la prière, puis apprendre qu'on était pur", titre_ar: "وَلَوْ شَكَّ فِي صَلَاتِهِ ثُمَّ بَانَ …" }, /* p. 303 */
                { id: "tah-01-06-20a", titre: "Ce que le ḥadath interdit : la prière, le ṭawâf, toucher le Coran", titre_ar: "وَمَنَعَ حَدَثٌ صَلَاةً وَطَوَافًا وَمَسَّ مُصْحَفٍ وَإِنْ بِقَضِيبٍ" }, /* p. 303 ; début absent du « ص » (n° 366) ; « وَمَسَّ » (n° 367, v1.43) */
                { id: "tah-01-06-20b", titre: "Écrire le Coran ; la nécessité ; le verset abrogé ; le linceul", titre_ar: "وَمِثْلُ الْمَسِّ وَالْحَمْلِ كَتْبُهُ" }, /* p. 303–304 ; sous-fiche de 20 (v1.43) */
                { id: "tah-01-06-20c", titre: "Porter le muṣḥaf ; la pièce de monnaie", titre_ar: "وَحَمْلَهُ وَإِنْ بِعِلَاقَةٍ أَوْ وِسَادَةٍ … لَا دِرْهَمٍ" }, /* fin du segment absente du « ص » ; al-Dardīr, t. 1, p. 125 (n° 376, v1.43) */
                { id: "tah-01-06-21a", titre: "Le livre de tafsîr ; le Coran en caractères non arabes", titre_ar: "وَتَفْسِيرٍ" }, /* p. 304 (v1.43) */
                { id: "tah-01-06-21b", titre: "La tablette de l'enseignant et de l'élève", titre_ar: "وَلَوْحٍ لِمُعَلِّمٍ وَمُتَعَلِّمٍ وَإِنْ حَائِضًا" }, /* fin du segment absente du « ص » ; al-Dardīr, t. 1, p. 126 (n° 377, v1.43) */
                { id: "tah-01-06-22a", titre: "Une partie du Coran pour l'élève, même pubère ; le muṣḥaf complet ; le copiste", titre_ar: "وَجُزْءٍ لِمُتَعَلِّمٍ وَإِنْ بَلَغَ" }, /* p. 304–305 (v1.43) */
                { id: "tah-01-06-22b", titre: "L'amulette coranique couverte, même pour la femme en règles", titre_ar: "وَحِرْزٍ بِسَاتِرٍ وَإِنْ لِحَائِضٍ" } /* fin du segment absente du « ص » ; al-Dardīr, t. 1, p. 126 (n° 380, v1.43) */
              ]
            },
            /* tah-01-07 — t. 1, p. 305–318 (Shamela 569, pages 304–317) — 40 segments du matn, dont 04b, 09b, 09c, 12b, 16b et 16c */
            {
              id: "tah-01-07",
              titre: "Le ghousl (purification majeure)",
              titre_ar: "الطَّهَارَةُ الكُبْرَى وَهِيَ الغُسْلُ",
              masail: [
                { id: "tah-01-07-01", titre: "Ghousl obligatoire pour le sperme", titre_ar: "فَصْلٌ يَجِبُ غُسْلُ ظَاهِرِ الْجَسَدِ بِمَنِيٍّ" }, /* p. 305 */
                { id: "tah-01-07-02", titre: "… même pendant le sommeil", titre_ar: "وَإِنْ بِنَوْمٍ" }, /* p. 305 */
                { id: "tah-01-07-03", titre: "… ou après la fin du plaisir, sans rapport", titre_ar: "أَوْ بَعْدَ ذَهَابِ لَذَّةٍ بِلَا جِمَاعٍ …" }, /* p. 306 */
                { id: "tah-01-07-04", titre: "Pas sans plaisir, ou avec un plaisir inhabituel ; mais les ablutions", titre_ar: "لَا بِلَا لَذَّةٍ أَوْ غَيْرِ مُعْتَادَةٍ وَيَتَوَضَّأُ" }, /* p. 307 ; « وَيَتَوَضَّأُ » (n° 387, v1.44) */
                { id: "tah-01-07-04b", titre: "Celui qui a eu un rapport, s'est lavé, puis émet", titre_ar: "كَمَنْ جَامَعَ فَاغْتَسَلَ ثُمَّ أَمْنَى" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 128 (n° 388, v1.44) */
                { id: "tah-01-07-05", titre: "Pas de reprise de la prière", titre_ar: "وَلَا يُعِيدُ الصَّلَاةَ" }, /* p. 307 */
                { id: "tah-01-07-06", titre: "Deuxième cause : la disparition du gland d'un pubère", titre_ar: "وَبِمَغِيبِ حَشَفَةِ بَالِغٍ لَا مُرَاهِقٍ أَوْ قَدْرِهَا" }, /* p. 307–308 ; « وَبِمَغِيبِ », complété (n° 390, 391, v1.44) */
                { id: "tah-01-07-07", titre: "… dans un sexe, par la voie avant ou arrière", titre_ar: "فِي فَرْجٍ" }, /* p. 308 ; « فِي فَرْجٍ » (n° 395, v1.45) */
                { id: "tah-01-07-08", titre: "… même d'un animal ou d'un mort", titre_ar: "وَإِنْ مِنْ بَهِيمَةٍ وَمَيِّتٍ" }, /* p. 309 */
                { id: "tah-01-07-09", titre: "Recommandé pour l'adolescent, comme pour la fillette", titre_ar: "وَنُدِبَ لِمُرَاهِقٍ كَصَغِيرَةٍ وَطِئَهَا بَالِغٌ" }, /* p. 309 */
                { id: "tah-01-07-09b", titre: "Pas pour le sperme qui parvient au sexe, même avec plaisir", titre_ar: "لَا بِمَنِيٍّ وَصَلَ لِلْفَرْجِ وَلَوِ الْتَذَّتْ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 129–130 (n° 396, v1.45) */
                { id: "tah-01-07-09c", titre: "Troisième et quatrième causes : les règles et les lochies", titre_ar: "وَبِحَيْضٍ وَنِفَاسٍ بِدَمٍ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 130 (n° 397, v1.45) */
                { id: "tah-01-07-10", titre: "Jugé bon : même sans sang", titre_ar: "وَاسْتُحْسِنَ وَبِغَيْرِهِ" }, /* p. 309 */
                { id: "tah-01-07-11", titre: "Pas pour l'istiḥâḍa ; recommandé quand elle s'arrête", titre_ar: "لَا بِاسْتِحَاضَةٍ وَنُدِبَ لِانْقِطَاعِهِ" }, /* p. 310 */
                { id: "tah-01-07-12", titre: "Le ghousl du non-musulman qui embrasse l'islam", titre_ar: "وَيَجِبُ غُسْلُ كَافِرٍ بَعْدَ الشَّهَادَةِ بِمَا ذُكِرَ" }, /* p. 311 ; complété (v1.46) */
                { id: "tah-01-07-12b", titre: "Ghousl valable avant la profession de foi, si l'on a résolu d'embrasser l'islam", titre_ar: "وَصَحَّ قَبْلَهَا وَقَدْ أَجْمَعَ عَلَى الْإِسْلَامِ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 131 (n° 405, v1.46) */
                { id: "tah-01-07-13", titre: "L'islam ne vaut pas sans la profession de foi, sauf incapacité", titre_ar: "لَا الْإِسْلَامُ إلَّا لِعَجْزٍ" }, /* p. 312 */
                { id: "tah-01-07-14", titre: "Doute : madhy ou sperme ?", titre_ar: "وَإِنْ شَكَّ أَمَذْيٌ أَمْ مَنِيٌّ اغْتَسَلَ …" }, /* p. 312 */
                { id: "tah-01-07-15", titre: "Obligatoire : l'intention", titre_ar: "وَوَاجِبُهُ نِيَّةٌ" }, /* p. 312 */
                { id: "tah-01-07-16", titre: "La continuité, comme pour les ablutions", titre_ar: "وَمُوَالَاةٌ كَالْوُضُوءِ" }, /* p. 312 */
                { id: "tah-01-07-16b", titre: "Un seul ghousl pour deux causes, ou pour la janâba et le vendredi", titre_ar: "وَإِنْ نَوَتِ الْحَيْضَ وَالْجَنَابَةَ … حَصَلَا" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 133–134 (n° 406, v1.46) */
                { id: "tah-01-07-16c", titre: "Le ghousl du vendredi ne vaut pas pour la janâba", titre_ar: "وَإِنْ نَسِيَ الْجَنَابَةَ أَوْ قَصَدَ نِيَابَةً عَنْهَا انْتَفَيَا" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 134 (n° 407, v1.46) */
                { id: "tah-01-07-17", titre: "Faire pénétrer l'eau dans les cheveux et les poils", titre_ar: "وَتَخْلِيلُ شَعْرٍ" }, /* p. 312 */
                { id: "tah-01-07-17b", titre: "Presser les tresses, sans les défaire", titre_ar: "وَضَغْثُ مَضْفُورِهِ لَا نَقْضُهُ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 134 (n° 410, v1.47) */
                { id: "tah-01-07-18", titre: "Le frottement", titre_ar: "وَدَلْكٌ" }, /* p. 313 */
                { id: "tah-01-07-18b", titre: "… même après l'eau, ou avec un linge", titre_ar: "وَلَوْ بَعْدَ الْمَاءِ أَوْ بِخِرْقَةٍ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 135 (n° 413, v1.47) */
                { id: "tah-01-07-19", titre: "… ou s'en faire aider", titre_ar: "أَوْ اسْتِنَابَةٌ" }, /* p. 313 */
                { id: "tah-01-07-20", titre: "Impossible : l'obligation tombe", titre_ar: "وَإِنْ تَعَذَّرَ سَقَطَ" }, /* p. 313 */
                { id: "tah-01-07-21", titre: "Sunna : laver les mains d'abord, et le conduit des oreilles", titre_ar: "وَسُنَنُهُ غَسْلُ يَدَيْهِ أَوَّلًا وَصِمَاخُ أُذُنَيْهِ" }, /* p. 313 */
                { id: "tah-01-07-22", titre: "Rinçage de la bouche et aspiration de l'eau", titre_ar: "وَمَضْمَضَةٌ وَاسْتِنْشَاقٌ" }, /* p. 313 */
                { id: "tah-01-07-23", titre: "Recommandé : commencer par ôter la souillure", titre_ar: "وَنُدِبَ بَدْءٌ بِإِزَالَةِ الْأَذَى" }, /* p. 314 */
                { id: "tah-01-07-24a", titre: "Puis les membres des ablutions, une fois, avec quelle intention", titre_ar: "ثُمَّ بِأَعْضَاءِ وُضُوئِهِ كَامِلَةً مَرَّةً" }, /* p. 314–315 (v1.48) */
                { id: "tah-01-07-24b", titre: "« Complètes » : laver les pieds avant ou après le ghousl", titre_ar: "كَامِلَةً" }, /* p. 315 ; sous-fiche de 24 (v1.48) */
                { id: "tah-01-07-25", titre: "Le haut et la droite d'abord", titre_ar: "وَأَعْلَاهُ وَمَيَامِنُهُ" }, /* p. 315 */
                { id: "tah-01-07-26", titre: "Trois fois la tête", titre_ar: "وَتَثْلِيثُ رَأْسِهِ" }, /* p. 315 */
                { id: "tah-01-07-27", titre: "Peu d'eau, sans limite", titre_ar: "وَقِلَّةُ الْمَاءِ بِلَا حَدٍّ" }, /* p. 316 */
                { id: "tah-01-07-27b", titre: "Laver son sexe avant de revenir à un rapport", titre_ar: "كَغَسْلِ فَرْجِ جُنُبٍ لِعَوْدِهِ لِجِمَاعٍ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 137–138 (n° 421, v1.48) */
                { id: "tah-01-07-28", titre: "Faire ses ablutions avant de dormir", titre_ar: "وَوُضُوءُهُ لِنَوْمٍ" }, /* p. 316 */
                { id: "tah-01-07-29", titre: "Pas de tayammoum à la place de ces ablutions", titre_ar: "لَا تَيَمُّمٌ" }, /* p. 316 */
                { id: "tah-01-07-30", titre: "Ces ablutions ne sont annulées que par un rapport", titre_ar: "وَلَمْ يَبْطُلْ إلَّا بِجِمَاعٍ" }, /* p. 316–317 */
                { id: "tah-01-07-31", titre: "Ce qu'interdit la janâba : la lecture du Coran", titre_ar: "وَتَمْنَعُ الْجَنَابَةُ مَوَانِعَ الْأَصْغَرِ وَالْقِرَاءَةَ إلَّا كَآيَةٍ لِلتَّعَوُّذِ وَنَحْوِهِ" }, /* p. 317 */
                { id: "tah-01-07-32", titre: "Ce qu'interdit la janâba : entrer à la mosquée", titre_ar: "وَدُخُولَ مَسْجِدٍ" }, /* p. 317 (n° 428, v1.49) */
                { id: "tah-01-07-32b", titre: "… même pour traverser ; et le non-musulman", titre_ar: "وَلَوْ مُجْتَازًا كَكَافِرٍ وَإِنْ أَذِنَ مُسْلِمٌ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 139 (n° 429, v1.49) */
                { id: "tah-01-07-33", titre: "Les signes du sperme", titre_ar: "وَلِلْمَنِيِّ تَدَفُّقٌ وَرَائِحَةُ طَلْعٍ أَوْ عَجِينٍ" }, /* p. 317–318 */
                { id: "tah-01-07-33b", titre: "Le ghousl vaut ablutions", titre_ar: "وَيُجْزِئُ عَنِ الْوُضُوءِ وَإِنْ تَبَيَّنَ عَدَمُ جَنَابَتِهِ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 139–140 (n° 430, v1.49) */
                { id: "tah-01-07-34", titre: "Les ablutions valent ghousl pour leurs membres", titre_ar: "وَغَسْلُ الْوُضُوءِ عَنْ غُسْلِ مَحِلِّهِ وَلَوْ نَاسِيًا لِجَنَابَتِهِ كَلُمْعَةٍ مِنْهَا وَإِنْ عَنْ جَبِيرَةٍ" } /* p. 318 ; fin absente du « ص » (n° 431, v1.49) */
              ]
            },
            /* tah-01-08 — t. 1, p. 318–325 (Shamela 569, pages 317–324) — 36 segments du matn (v1.54) */
            {
              id: "tah-01-08",
              titre: "Le mash sur les khouff",
              titre_ar: "المَسْحُ عَلَى الخُفَّيْنِ",
              masail: [
                { id: "tah-01-08-01", titre: "Une dispense, pour l'homme et la femme", titre_ar: "فَصْلُ رُخِّصَ لِرَجُلٍ وَامْرَأَةٍ" }, /* p. 318 */
                { id: "tah-01-08-02", titre: "… même la femme en istihâda", titre_ar: "وَإِنْ مُسْتَحَاضَةً" }, /* p. 318 */
                { id: "tah-01-08-02b", titre: "… en résidence ou en voyage", titre_ar: "بِحَضَرٍ أَوْ سَفَرٍ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 141 (n° 436, v1.50) */
                { id: "tah-01-08-03", titre: "Les chaussettes recouvertes de cuir", titre_ar: "مَسْحُ جَوْرَبٍ جِلْدٍ ظَاهِرِهِ وَبَاطِنِهِ" }, /* p. 318 */
                { id: "tah-01-08-04", titre: "Le khouff, même porté sur un autre", titre_ar: "وَخُفٍّ وَلَوْ عَلَى خُفٍّ" }, /* p. 318–319 */
                { id: "tah-01-08-04b", titre: "Sans écran, comme la boue", titre_ar: "بِلَا حَائِلٍ كَطِينٍ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 142 (n° 437, v1.50) */
                { id: "tah-01-08-05", titre: "… sauf l'éperon", titre_ar: "إلَّا الْمِهْمَازَ" }, /* p. 319–320 (n° 439, v1.50) */
                { id: "tah-01-08-05b", titre: "Pas de durée fixée", titre_ar: "وَلَا حَدَّ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 142 (n° 438, v1.50) */
                { id: "tah-01-08-06", titre: "Un khouff de cuir, pur et cousu", titre_ar: "بِشَرْطِ جِلْدٍ طَاهِرٍ خُرِزَ" }, /* p. 320 (n° 447, v1.51) */
                { id: "tah-01-08-07", titre: "Couvrir la partie obligatoire et permettre de marcher", titre_ar: "وَسَتَرَ مَحَلَّ الْفَرْضِ وَأَمْكَنَ تَتَابُعُ الْمَشْيِ بِهِ" }, /* p. 320 (n° 449, v1.51) */
                { id: "tah-01-08-08", titre: "Mis après une purification par l'eau, complète, sans recherche du confort", titre_ar: "بِطَهَارَةِ مَاءٍ كَمُلَتْ بِلَا تَرَفُّهٍ" }, /* p. 320 (n° 452, v1.51) */
                { id: "tah-01-08-09", titre: "Sans désobéissance par le port ou par le voyage", titre_ar: "وَعِصْيَانٍ بِلُبْسِهِ أَوْ سَفَرِهِ" }, /* p. 320 */
                { id: "tah-01-08-09b", titre: "Pas de mash sur un khouff trop large", titre_ar: "فَلَا يُمْسَحُ وَاسِعٌ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 143 (n° 453, v1.51) */
                { id: "tah-01-08-10", titre: "Le khouff déchiré : la limite du tiers du pied", titre_ar: "وَمُخَرَّقٌ قَدْرَ ثُلُثِ الْقَدَمِ وَإِنْ بِشَكٍّ لَا أَقَلَّ إنْ الْتَصَقَ كَمُنْفَتِحٍ صَغُرَ" }, /* p. 320–321 (n° 454, v1.51) */
                { id: "tah-01-08-11", titre: "Pieds lavés et khouff mis avant la fin des ablutions", titre_ar: "أَوْ غَسَلَ رِجْلَيْهِ فَلَبِسَهُمَا ثُمَّ كَمَّلَ" }, /* p. 321 (n° 457, v1.51) */
                { id: "tah-01-08-12", titre: "Un pied chaussé avant l'autre : ôter ce qui a été mis trop tôt", titre_ar: "أَوْ رِجْلًا فَأَدْخَلَهَا حَتَّى يَخْلَعَ الْمَلْبُوسَ قَبْلَ الْكَمَالِ" }, /* p. 321 (n° 458, v1.51) */
                { id: "tah-01-08-12b", titre: "Le pèlerin en état de sacralisation qui porte le khouff sans nécessité", titre_ar: "وَلَا مُحْرِمٌ لَمْ يُضْطَرَّ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 144 (n° 461, v1.52) */
                { id: "tah-01-08-12c", titre: "Le khouff usurpé : hésitation des tardifs", titre_ar: "وَفِي خُفٍّ غُصِبَ تَرَدُّدٌ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 144 (n° 462, v1.52) */
                { id: "tah-01-08-13", titre: "Mettre le khouff pour le seul mash, ou pour dormir", titre_ar: "وَلَا لَابِسٍ لِمُجَرَّدِ الْمَسْحِ أَوْ لِيَنَامَ وَفِيهَا يُكْرَهُ" }, /* p. 321–322 (v1.52) */
                { id: "tah-01-08-14", titre: "Laver le khouff au lieu de l'essuyer : déconseillé", titre_ar: "وَكُرِهَ غَسْلُهُ" }, /* p. 322 */
                { id: "tah-01-08-14b", titre: "Répéter le mash : déconseillé", titre_ar: "وَتَكْرَارُهُ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 145 (n° 463, v1.52) */
                { id: "tah-01-08-15", titre: "Suivre les plis du khouff : déconseillé", titre_ar: "وَتَتَبُّعُ غُضُونِهِ" }, /* p. 322 ; « وَتَتَبُّعُ غُضُونِهِ » (n° 464, v1.52) */
                { id: "tah-01-08-16", titre: "Le mash prend fin avec ce qui oblige au ghousl", titre_ar: "وَبَطَلَ بِغُسْلٍ وَجَبَ" }, /* p. 322 */
                { id: "tah-01-08-17", titre: "Le khouff qui se déchire après le mash", titre_ar: "وَبِخَرْقِهِ كَثِيرًا" }, /* p. 322–323 */
                { id: "tah-01-08-18", titre: "Le pied remonté dans la tige du khouff", titre_ar: "وَبِنَزْعِ أَكْثَرِ رِجْلٍ لِسَاقِ خُفِّهِ" }, /* p. 323 ; « لِسَاقِ خُفِّهِ » (n° 472, v1.53) */
                { id: "tah-01-08-19", titre: "Pas le talon", titre_ar: "لَا الْعَقِبِ" }, /* p. 323 */
                { id: "tah-01-08-20a", titre: "Ôter les khouff après le mash : se hâter", titre_ar: "وَإِنْ نَزَعَهُمَا أَوْ أَعْلَيَيْهِ أَوْ أَحَدَهُمَا بَادَرَ لِلْأَسْفَلِ" }, /* p. 323 ; début et fin absents du « ص », « أَحَدَهُمَا » (n° 473, 474, v1.53) */
                { id: "tah-01-08-20b", titre: "Remettre le khouff du dessus ; le mash ne lève pas le ḥadath", titre_ar: "وَإِنْ نَزَعَهُمَا أَوْ أَعْلَيَيْهِ أَوْ أَحَدَهُمَا بَادَرَ لِلْأَسْفَلِ" }, /* p. 323 (v1.53) */
                { id: "tah-01-08-21", titre: "Comme pour la continuité", titre_ar: "كَالْمُوَالَاةِ" }, /* p. 323 */
                { id: "tah-01-08-22", titre: "Un pied ôté, l'autre coincé, le temps presse : trois avis", titre_ar: "وَإِنْ نَزَعَ رِجْلًا وَعَسُرَتْ الْأُخْرَى وَضَاقَ …" }, /* p. 324 ; « أَوْ مَسْحِهِ » (n° 479, v1.53) */
                { id: "tah-01-08-23", titre: "Recommandé : ôter le khouff chaque vendredi", titre_ar: "وَنُدِبَ نَزْعُهُ كُلَّ جُمُعَةٍ" }, /* p. 324 */
                { id: "tah-01-08-24a", titre: "Comment essuyer : la main droite dessus, la gauche dessous", titre_ar: "وَوَضَعَ يُمْنَاهُ عَلَى طَرَفِ أَصَابِعِهِ وَيُسْرَاهُ …" }, /* p. 324 (v1.54) */
                { id: "tah-01-08-24b", titre: "Essuyer tout le khouff", titre_ar: "وَوَضَعَ يُمْنَاهُ عَلَى طَرَفِ أَصَابِعِهِ وَيُسْرَاهُ …" }, /* p. 324 ; sous-fiche de 24 (v1.54) */
                { id: "tah-01-08-25", titre: "Le pied gauche : la main gauche dessus ? (deux interprétations)", titre_ar: "وَهَلْ الْيُسْرَى كَذَلِكَ أَوْ الْيُسْرَى فَوْقَهَا؟ …" }, /* p. 324 */
                { id: "tah-01-08-26", titre: "Essuyer le dessus et le dessous", titre_ar: "وَمَسَحَ أَعْلَاهُ وَأَسْفَلَهُ" }, /* p. 324–325 */
                { id: "tah-01-08-27", titre: "Le dessus oublié : prière nulle ; le dessous : refaire dans le temps", titre_ar: "وَبَطَلَتْ إنْ تَرَكَ أَعْلَاهُ لَا أَسْفَلَهُ فَفِي الْوَقْتِ" } /* p. 325 ; début absent du « ص » (n° 490, v1.54) */
              ]
            },
            /* tah-01-09 — t. 1, p. 325–361 (Shamela 569, pages 324–360) — 60 segments du matn : 53 numérotés et sept absents du « ص » (22b, 43b, 48b, 48c, 50b, 50c, 51b) (v1.64) */
            {
              id: "tah-01-09",
              titre: "Le tayammoum",
              titre_ar: "التَّيَمُّمُ",
              masail: [
                { id: "tah-01-09-01", titre: "Le tayammoum : définition et statut", titre_ar: "فَصْلٌ يَتَيَمَّمُ" }, /* p. 325 */
                { id: "tah-01-09-02", titre: "Le malade (et le mal de mer)", titre_ar: "ذُو مَرَضٍ" }, /* p. 326 */
                { id: "tah-01-09-03", titre: "Le voyageur : un voyage permis, même court", titre_ar: "وَسَفَرٍ أُبِيحَ" }, /* p. 326 */
                { id: "tah-01-09-04", titre: "Pour l'obligatoire et le surérogatoire", titre_ar: "لِفَرْضٍ وَنَفْلٍ" }, /* p. 328 */
                { id: "tah-01-09-05", titre: "Le résident bien portant : la prière funéraire qui lui revient", titre_ar: "وَحَاضِرٌ صَحَّ لِجِنَازَةٍ إنْ تَعَيَّنَتْ" }, /* p. 328–329 ; « وَحَاضِرٌ » (n° 493, v1.55) */
                { id: "tah-01-09-06", titre: "… et pour les prières obligatoires", titre_ar: "وَفَرْضٍ" }, /* p. 329 */
                { id: "tah-01-09-07", titre: "… sauf la prière du vendredi", titre_ar: "غَيْرِ جُمُعَةٍ" }, /* p. 329 */
                { id: "tah-01-09-08", titre: "… sans refaire la prière", titre_ar: "وَلَا يُعِيدُ" }, /* p. 329 */
                { id: "tah-01-09-09", titre: "… mais pas pour une sunna", titre_ar: "لَا سُنَّةٍ" }, /* p. 329 */
                { id: "tah-01-09-10", titre: "Première condition : ne pas avoir assez d'eau", titre_ar: "إنْ عَدِمُوا مَاءً كَافِيًا" }, /* p. 331 */
                { id: "tah-01-09-11", titre: "Deuxième condition : craindre la maladie", titre_ar: "أَوْ خَافُوا بِاسْتِعْمَالِهِ مَرَضًا، أَوْ زِيَادَتَهُ أَوْ تَأَخُّرَ بُرْءٍ" }, /* p. 333 */
                { id: "tah-01-09-12", titre: "Troisième condition : craindre la soif d'un être protégé", titre_ar: "أَوْ عَطَشَ مُحْتَرَمٍ مَعَهُ" }, /* p. 334 */
                { id: "tah-01-09-13", titre: "Craindre de perdre ses biens en cherchant l'eau", titre_ar: "أَوْ بِطَلَبِهِ تَلَفَ مَالٍ" }, /* p. 335 */
                { id: "tah-01-09-14", titre: "Craindre que le temps ne sorte", titre_ar: "أَوْ خُرُوجَ وَقْتٍ" }, /* p. 336 */
                { id: "tah-01-09-15", titre: "Faute de quelqu'un pour donner l'eau, ou d'un instrument", titre_ar: "كَعَدَمِ مُنَاوِلٍ أَوْ آلَةٍ" }, /* p. 337 */
                { id: "tah-01-09-16", titre: "Craindre de manquer le temps en se servant de l'eau", titre_ar: "وَهَلْ إنْ خَافَ فَوَاتَهُ بِاسْتِعْمَالِهِ؟ خِلَافٌ" }, /* p. 337 */
                { id: "tah-01-09-17a", titre: "Ce qu'on peut faire après l'obligatoire avec le même tayammoum", titre_ar: "وَجَازَ جِنَازَةٌ وَسُنَّةٌ وَمَسُّ مُصْحَفٍ وَقِرَاءَةٌ …" }, /* p. 338–339 (v1.57) */
                { id: "tah-01-09-17b", titre: "Enchaîner ces actes sans longue interruption", titre_ar: "وَجَازَ جِنَازَةٌ وَسُنَّةٌ وَمَسُّ مُصْحَفٍ وَقِرَاءَةٌ …" }, /* p. 339 et 342 ; sous-fiche de 17 (v1.57) */
                { id: "tah-01-09-17c", titre: "Faut-il avoir eu l'intention de la surérogatoire ?", titre_ar: "وَجَازَ جِنَازَةٌ وَسُنَّةٌ وَمَسُّ مُصْحَفٍ وَقِرَاءَةٌ …" }, /* p. 339–340 ; sous-fiche de 17 (v1.57) */
                { id: "tah-01-09-17d", titre: "« إنْ تَأَخَّرَتْ » : la surérogatoire avant l'obligatoire", titre_ar: "وَجَازَ جِنَازَةٌ وَسُنَّةٌ وَمَسُّ مُصْحَفٍ وَقِرَاءَةٌ …" }, /* p. 340–341 ; sous-fiche de 17 (v1.57) */
                { id: "tah-01-09-17e", titre: "Une sunna avec le tayammoum d'une surérogatoire ou d'une autre sunna", titre_ar: "وَجَازَ جِنَازَةٌ وَسُنَّةٌ وَمَسُّ مُصْحَفٍ وَقِرَاءَةٌ …" }, /* p. 341–342 ; sous-fiche de 17 (v1.57) */
                { id: "tah-01-09-18", titre: "Pas une seconde obligatoire, même voulue ; la seconde est nulle", titre_ar: "لَا فَرْضٌ آخَرُ وَلَوْ قَصْدًا وَبَطَلَ …" }, /* p. 342 ; début et fin absents du « ص » (n° 521, v1.57) */
                { id: "tah-01-09-19", titre: "Rien de cela avec un tayammoum simplement recommandé", titre_ar: "لَا بِتَيَمُّمٍ لِمُسْتَحَبٍّ" }, /* p. 342 */
                { id: "tah-01-09-20", titre: "Continuité du tayammoum, et lien avec la prière", titre_ar: "وَلَزِمَ مُوَالَاتُهُ" }, /* p. 342 */
                { id: "tah-01-09-21", titre: "Accepter l'eau qu'on vous donne, non l'argent pour l'acheter", titre_ar: "وَقَبُولُ هِبَةِ مَاءٍ لَا ثَمَنٍ" }, /* p. 343 ; « لَا ثَمَنٍ » absent du « ص » (n° 535, v1.58) */
                { id: "tah-01-09-22", titre: "… ou l'eau, ou l'argent, qu'on vous prête", titre_ar: "أَوْ قَرْضِهِ" }, /* p. 343 (v1.58) */
                { id: "tah-01-09-22b", titre: "Acheter l'eau au prix habituel, même à crédit", titre_ar: "وَأَخْذُهُ بِثَمَنٍ اعْتِيدَ لَمْ يَحْتَجْ لَهُ وَإِنْ بِذِمَّتِهِ" }, /* segment absent du « ص » ; al-Dardīr, t. 1, p. 153 (n° 537, v1.58) */
                { id: "tah-01-09-23a", titre: "Chercher l'eau pour chaque prière, même sur un simple soupçon", titre_ar: "وَطَلَبَهُ لِكُلِّ صَلَاةٍ، وَلَوْ تَوَهَّمَهُ لَا …" }, /* p. 343–344 ; « تَوَهَّمَهُ » corrigé (n° 539, v1.58) */
                { id: "tah-01-09-23b", titre: "Chercher sans peine excessive : jusqu'où aller", titre_ar: "وَطَلَبَهُ لِكُلِّ صَلَاةٍ، وَلَوْ تَوَهَّمَهُ لَا …" }, /* p. 344–345 ; sous-fiche de 23 (v1.58) */
                { id: "tah-01-09-23c", titre: "Demander l'eau à ses compagnons de voyage", titre_ar: "كَرُفْقَةٍ قَلِيلَةٍ أَوْ حَوْلَهُ مِنْ كَثِيرَةٍ …" }, /* p. 345 ; sous-fiche de 23 (v1.58) */
                { id: "tah-01-09-23d", titre: "Qui n'a pas demandé l'eau : refaire la prière ?", titre_ar: "إنْ جَهِلَ بُخْلَهُمْ بِهِ — الْإِعَادَةُ" }, /* p. 345 ; sous-fiche de 23 (v1.58) */
                { id: "tah-01-09-24a", titre: "L'intention du tayammoum ; viser l'état majeur", titre_ar: "وَنِيَّةُ اسْتِبَاحَةِ الصَّلَاةِ وَنِيَّةُ أَكْبَرَ إنْ كَانَ …" }, /* p. 345–346 (v1.59) */
                { id: "tah-01-09-24b", titre: "Préciser la prière visée ; la prière manquée dont on se souvient", titre_ar: "وَنِيَّةُ اسْتِبَاحَةِ الصَّلَاةِ — تَعْيِينُ الْمُسْتَبَاحِ" }, /* p. 346–347 ; sous-fiche de 24 (v1.59) */
                { id: "tah-01-09-24c", titre: "« Même s'il se répète » : le junub vise l'état majeur à chaque tayammoum", titre_ar: "وَلَوْ تَكَرَّرَتْ" }, /* p. 345, 347–348 ; sous-fiche de 24 (v1.59) */
                { id: "tah-01-09-25", titre: "Le tayammoum ne lève pas le ḥadath", titre_ar: "وَلَا يَرْفَعُ الْحَدَثَ" }, /* p. 348 (v1.59) */
                { id: "tah-01-09-26", titre: "Couvrir tout le visage et les mains jusqu'aux poignets", titre_ar: "وَتَعْمِيمُ وَجْهِهِ وَكَفَّيْهِ لِكُوعَيْهِ" }, /* p. 348–350 (v1.59) */
                { id: "tah-01-09-27", titre: "Retirer sa bague ; passer les doigts entre les doigts", titre_ar: "وَنَزَعَ خَاتَمَهُ" }, /* p. 349–350 (v1.59) */
                { id: "tah-01-09-28a", titre: "Un sol pur : la terre et tout ce qui forme la surface du sol", titre_ar: "وَصَعِيدٌ طَهُرَ كَتُرَابٍ" }, /* p. 350–351 (v1.60) */
                { id: "tah-01-09-28b", titre: "La terre est préférable ; la terre transportée", titre_ar: "وَهُوَ الْأَفْضَلُ، وَلَوْ نُقِلَ" }, /* p. 351 ; sous-fiche de 28 (v1.60) */
                { id: "tah-01-09-29", titre: "La neige", titre_ar: "وَثَلْجٍ" }, /* p. 351 */
                { id: "tah-01-09-30", titre: "La boue liquide", titre_ar: "وَخَضْخَاضٍ" }, /* p. 352 (v1.60) */
                { id: "tah-01-09-31", titre: "Sur la boue : poser les mains légèrement, les laisser sécher", titre_ar: "وَفِيهَا جَفَّفَ يَدَيْهِ رُوِيَ بِجِيمٍ وَخَاءٍ" }, /* p. 352 */
                { id: "tah-01-09-32", titre: "Le gypse non cuit", titre_ar: "وَجِصٍّ لَمْ يُطْبَخْ" }, /* p. 352 */
                { id: "tah-01-09-33", titre: "Les minéraux, sauf l'or, l'argent et les pierres précieuses", titre_ar: "وَبِمَعْدِنٍ غَيْرِ نَقْدٍ وَجَوْهَرٍ" }, /* p. 352–353 (v1.60) */
                { id: "tah-01-09-34a", titre: "Le minéral transporté : l'alun, le soufre, l'arsenic", titre_ar: "وَمَنْقُولٍ كَشَبٍّ" }, /* p. 353–354 ; « وَمَنْقُولٍ » (n° 577, v1.61) */
                { id: "tah-01-09-34b", titre: "Le sel", titre_ar: "وَمِلْحٍ" }, /* p. 353 ; sous-fiche de 34 (v1.61) */
                { id: "tah-01-09-35", titre: "Le mur de briques crues ou de pierre", titre_ar: "وَلِمَرِيضٍ حَائِطُ لَبِنٍ، أَوْ حَجَرٌ" }, /* p. 354 */
                { id: "tah-01-09-36", titre: "Pas sur la natte ni sur le bois ; l'herbe", titre_ar: "لَا بِحَصِيرٍ وَخَشَبٍ" }, /* p. 354–355 (v1.61) */
                { id: "tah-01-09-37", titre: "Faire le tayammoum dans le temps de la prière", titre_ar: "وَفِعْلُهُ فِي الْوَقْتِ" }, /* p. 355 ; « وَفِعْلُهُ » (n° 586, v1.61) */
                { id: "tah-01-09-38", titre: "Qui désespère de l'eau : au début du temps choisi", titre_ar: "فَالْآيِسُ أَوَّلَ الْمُخْتَارِ" }, /* p. 355 ; « أَوَّلَ » (n° 588, v1.61) */
                { id: "tah-01-09-39", titre: "Qui hésite : au milieu du temps", titre_ar: "وَالْمُتَرَدِّدُ فِي لُحُوقِهِ، أَوْ وُجُودِهِ وَسَطَهُ" }, /* p. 355 */
                { id: "tah-01-09-40", titre: "Qui espère l'eau : à la fin du temps", titre_ar: "وَالرَّاجِي آخِرَهُ" }, /* p. 356 */
                { id: "tah-01-09-41", titre: "Le maghrib : retarder jusqu'au crépuscule ?", titre_ar: "وَفِيهَا تَأْخِيرُ الْمَغْرِبِ لِلشَّفَقِ" }, /* p. 356 (v1.62) */
                { id: "tah-01-09-42", titre: "Les sunna du tayammoum", titre_ar: "وَسُنَّ تَرْتِيبُهُ وَإِلَى الْمِرْفَقَيْنِ وَتَجْدِيدُ ضَرْبَةٍ لِيَدَيْهِ" }, /* p. 356 (v1.62) */
                { id: "tah-01-09-43", titre: "Recommandé : la basmala, et les autres convenances", titre_ar: "وَنُدِبَ تَسْمِيَةٌ" }, /* p. 356 (v1.62) */
                { id: "tah-01-09-43b", titre: "Comment essuyer les mains", titre_ar: "وَبَدْءٌ بِظَاهِرِ يُمْنَاهُ بِيُسْرَاهُ إلَى الْمِرْفَقِ …" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 158 (n° 598, v1.62) */
                { id: "tah-01-09-44a", titre: "Ce qui annule le tayammoum ; l'eau trouvée avant la prière", titre_ar: "وَبَطَلَ بِمُبْطِلِ الْوُضُوءِ وَبِوُجُودِ الْمَاءِ قَبْلَ الصَّلَاةِ" }, /* p. 356–357 (v1.62) */
                { id: "tah-01-09-44b", titre: "L'eau trouvée pendant la prière ; celui qui l'avait oubliée", titre_ar: "لَا فِيهَا إلَّا نَاسِيَهُ" }, /* p. 357 ; sous-fiche de 44 (v1.62) */
                { id: "tah-01-09-45", titre: "Le négligent refait la prière dans le temps", titre_ar: "وَيُعِيدُ الْمُقَصِّرُ فِي الْوَقْتِ" }, /* p. 357 */
                { id: "tah-01-09-46", titre: "La prière reste valide si on ne la refait pas", titre_ar: "وَصَحَّتْ إنْ لَمْ يُعِدْ" }, /* p. 358 */
                { id: "tah-01-09-47", titre: "L'eau trouvée tout près après la prière", titre_ar: "كَوَاجِدٍ بِقُرْبِهِ" }, /* p. 358 ; « كَوَاجِدِهِ » chez les témoins (n° 607, v1.63) */
                { id: "tah-01-09-48", titre: "L'eau retrouvée dans ses bagages", titre_ar: "أَوْ رَحْلِهِ" }, /* p. 358–359 (v1.63) */
                { id: "tah-01-09-48b", titre: "Les bagages perdus : pas de reprise", titre_ar: "لَا إنْ ذَهَبَ رَحْلُهُ" }, /* absent du « ص » de Mawāhib ; al-Dardīr, t. 1, p. 159–160 (n° 609, v1.63) */
                { id: "tah-01-09-48c", titre: "Le craintif, le malade sans aide, celui qui espérait et a avancé", titre_ar: "وَخَائِفِ لِصٍّ أَوْ سَبُعٍ، وَمَرِيضٍ عَدِمَ مُنَاوِلًا، وَرَاجٍ قَدَّمَ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 160 (n° 611, v1.63) */
                { id: "tah-01-09-49", titre: "Celui qui doutait de pouvoir atteindre l'eau", titre_ar: "وَمُتَرَدِّدٍ فِي لُحُوقِهِ" }, /* p. 358 (v1.63) */
                { id: "tah-01-09-50", titre: "L'eau oubliée, rappelée après la prière", titre_ar: "وَنَاسٍ ذَكَرَ بَعْدَهَا" }, /* p. 358–359 (v1.63) */
                { id: "tah-01-09-50b", titre: "Essuyer jusqu'aux poignets, ou une seule frappe", titre_ar: "كَمُقْتَصِرٍ عَلَى كُوعَيْهِ، لَا عَلَى ضَرْبَةٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 160–161 (n° 616, v1.63) */
                { id: "tah-01-09-50c", titre: "Le tayammoum sur une terre souillée", titre_ar: "وَكَمُتَيَمِّمٍ عَلَى مُصَابِ بَوْلٍ …" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 160–161 (n° 617, v1.63) */
                { id: "tah-01-09-51", titre: "Sans eau : le baiser et le rapport, sauf longue durée", titre_ar: "وَمُنِعَ مَعَ عَدَمِ مَاءٍ تَقْبِيلُ مُتَوَضِّئٍ …" }, /* p. 359 (v1.64) */
                { id: "tah-01-09-51b", titre: "Une prière oubliée parmi les cinq : cinq tayammoums", titre_ar: "وَإِنْ نَسِيَ إحْدَى الْخَمْسِ تَيَمَّمَ خَمْسًا" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 161–162 (n° 620, v1.64) */
                { id: "tah-01-09-52a", titre: "Le mort qui possède l'eau passe avant le junub", titre_ar: "وَقُدِّمَ ذُو مَاءٍ مَاتَ وَمَعَهُ جُنُبٌ" }, /* p. 359–360 (v1.64) */
                { id: "tah-01-09-52b", titre: "Exceptions : la soif, l'eau commune ; payer la valeur", titre_ar: "إلَّا لِخَوْفِ عَطَشٍ كَكَوْنِهِ لَهُمَا وَضَمِنَ قِيمَتَهُ" }, /* fin du segment absente du « ص » ; al-Dardīr, t. 1, p. 162 (n° 621, v1.64) */
                { id: "tah-01-09-53", titre: "Ni eau ni sol : la prière et son rattrapage tombent", titre_ar: "وَتَسْقُطُ صَلَاةٌ وَقَضَاؤُهَا بِعَدَمِ مَاءٍ وَصَعِيدٍ" } /* p. 360–361 ; « مَاءٍ » (n° 624, v1.64) */
              ]
            },
            /* tah-01-10 — t. 1, p. 361–364 (Shamela 569, pages 360–363) — 13 segments du matn : 10 numérotés et trois absents du « ص » (03b, 04b, 05b) ; achevé à l'unité 73 (v1.66) */
            {
              id: "tah-01-10",
              titre: "Le mash sur l'attelle (jabîra)",
              titre_ar: "مَسْحُ الجَبِيرَةِ",
              masail: [
                { id: "tah-01-10-01", titre: "Plaie qu'on craint de laver : essuyer la plaie, puis l'attelle", titre_ar: "فَصْلٌ إنْ خِيفَ غَسْلُ جُرْحٍ كَالتَّيَمُّمِ مَسَحَ ثُمَّ جَبِيرَتَهُ" }, /* p. 361–362 ; « ثُمَّ » (n° 631, v1.65) */
                { id: "tah-01-10-02", titre: "Puis la bande qui tient l'attelle", titre_ar: "ثُمَّ عِصَابَتَهُ" }, /* p. 362 */
                { id: "tah-01-10-03", titre: "Comme pour une saignée", titre_ar: "كَفَصْدٍ" }, /* p. 362 */
                { id: "tah-01-10-03b", titre: "Le fiel sur l'ongle, le papier sur la tempe, le turban", titre_ar: "وَمَرَارَةٍ وَقِرْطَاسِ صُدْغٍ وَعِمَامَةٍ خِيفَ بِنَزْعِهَا" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 163–164 (n° 637, v1.65) */
                { id: "tah-01-10-04", titre: "Même pour le ghousl", titre_ar: "وَإِنْ بِغُسْلٍ" }, /* p. 362 */
                { id: "tah-01-10-04b", titre: "Attelle posée sans purification, bande qui déborde", titre_ar: "أَوْ بِلَا طُهْرٍ وَانْتَشَرَتْ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 164 (n° 638, v1.65) */
                { id: "tah-01-10-05a", titre: "Condition : la plus grande partie du corps est saine", titre_ar: "إنْ صَحَّ جُلُّ جَسَدِهِ" }, /* p. 362 (v1.65) */
                { id: "tah-01-10-05b", titre: "Moindre partie saine, lavage nuisible, une main seule : le tayammoum", titre_ar: "أَوْ أَقَلُّهُ وَلَمْ يَضُرَّ غَسْلُهُ وَإِلَّا فَفَرْضُهُ التَّيَمُّمُ …" }, /* fin du segment et segment suivant absents du « ص » ; al-Dardīr, t. 1, p. 164–165 (n° 639, v1.65) */
                { id: "tah-01-10-06", titre: "S'il lave quand même : cela suffit", titre_ar: "وَإِنْ غَسَلَ أَجْزَأَهُ" }, /* p. 362 ; « أَجْزَأَ » ailleurs (n° 643, v1.66) */
                { id: "tah-01-10-07", titre: "Plaie qu'on ne peut toucher, sur un membre du tayammoum : la laisser et faire les ablutions", titre_ar: "وَإِنْ تَعَذَّرَ مَسُّهَا وَهِيَ بِأَعْضَاءِ تَيَمُّمِهِ تَرَكَهَا وَتَوَضَّأَ" }, /* p. 363 (v1.66) */
                { id: "tah-01-10-08", titre: "Plaie qu'on ne peut toucher, hors des membres du tayammoum : quatre avis", titre_ar: "وَإِلَّا فَثَالِثُهَا يَتَيَمَّمُ إنْ كَثُرَ وَرَابِعُهَا يَجْمَعُهُمَا" }, /* p. 363 (v1.66) */
                { id: "tah-01-10-09", titre: "Attelle retirée ou tombée, même en prière : la remettre et l'essuyer", titre_ar: "وَإِنْ نَزَعَهَا لِدَوَاءٍ، أَوْ سَقَطَتْ وَإِنْ بِصَلَاةٍ قَطَعَ وَرَدَّهَا وَمَسَحَ" }, /* p. 363–364 (v1.66) */
                { id: "tah-01-10-10", titre: "Guérison : faire l'acte d'origine (laver, ou essuyer la tête)", titre_ar: "وَإِنْ صَحَّ غَسَلَ وَمَسَحَ مُتَوَضِّئٌ رَأْسَهُ" } /* p. 364 ; faṣl achevé (unité 73, v1.66) */
              ]
            },
            /* tah-01-11 — t. 1, p. 364–377 (Shamela 569, pages 363–376) — 30 segments du matn, plus sept absents du « ص » (05b, 06b, 09b, 14b, 16b, 28b, 28c) et un tanbīh (02b) ; 20 découpé en 20a et 20b ; faṣl achevé (unité 78, v1.71) */
            {
              id: "tah-01-11",
              titre: "Les règles et les lochies",
              titre_ar: "الحَيْضُ وَالنِّفَاسُ",
              masail: [
                { id: "tah-01-11-01", titre: "Définition des règles : le sang, et aussi l'écoulement jaunâtre ou trouble", titre_ar: "فَصْلٌ الْحَيْضُ دَمٌ كَصُفْرَةٍ أَوْ كُدْرَةٍ" }, /* p. 364–365 (v1.67) */
                { id: "tah-01-11-02a", titre: "Sang sorti de lui-même : ce qui est exclu, et le sang provoqué par un remède", titre_ar: "خَرَجَ بِنَفْسِهِ" }, /* p. 365–366 (v1.67) */
                { id: "tah-01-11-02b", titre: "Remède pour arrêter ou retarder le sang ; jours sans sang entre deux saignements", titre_ar: "خَرَجَ بِنَفْسِهِ — عَكْسُ الْمَسْأَلَةِ" }, /* p. 366–367 ; tanbīh d'al-Ḥaṭṭāb (v1.67) */
                { id: "tah-01-11-03", titre: "Du sexe d'une femme en âge de concevoir : la fillette et la femme âgée", titre_ar: "مِنْ قُبُلِ مَنْ تَحْمِلُ عَادَةً" }, /* p. 367 (v1.67) */
                { id: "tah-01-11-04", titre: "Même d'un seul jet : pas de durée minimale", titre_ar: "وَإِنْ دَفْعَةً" }, /* p. 367 (v1.67) */
                { id: "tah-01-11-05a", titre: "Durée maximale pour la débutante : quinze jours", titre_ar: "وَأَكْثَرُهُ لِمُبْتَدِئَةٍ نِصْفُ شَهْرٍ" }, /* p. 367–368 (v1.67) */
                { id: "tah-01-11-05b", titre: "Comme la pureté minimale : quinze jours", titre_ar: "كَأَقَلِّ الطُّهْرِ" }, /* absent du « ص » ; al-Dardīr, p. 168–169 (v1.67) */
                { id: "tah-01-11-06a", titre: "La femme habituée : trois jours de précaution après sa plus longue habitude", titre_ar: "وَلِمُعْتَادَةٍ ثَلَاثَةٌ اسْتِظْهَارًا عَلَى أَكْثَرِ عَادَتِهَا" }, /* p. 368 (v1.67) */
                { id: "tah-01-11-06b", titre: "Sans dépasser le demi-mois", titre_ar: "مَا لَمْ تُجَاوِزْهُ" }, /* absent du « ص » ; al-Dardīr, p. 169 (v1.67) */
                { id: "tah-01-11-07", titre: "Puis elle est pure : après les jours de précaution", titre_ar: "ثُمَّ هِيَ طَاهِرٌ" }, /* p. 368–369 (v1.68) */
                { id: "tah-01-11-08", titre: "La femme enceinte à partir du troisième mois : vingt jours au plus", titre_ar: "وَلِحَامِلٍ بَعْدَ ثَلَاثَةِ أَشْهُرٍ النِّصْفُ وَنَحْوُهُ" }, /* p. 369 (v1.68) */
                { id: "tah-01-11-09", titre: "Dès le sixième mois de grossesse : vingt jours et ce qui s'en approche", titre_ar: "وَفِي سِتَّةٍ فَأَكْثَرَ عِشْرُونَ يَوْمًا وَنَحْوُهَا" }, /* p. 369 (v1.68) */
                { id: "tah-01-11-09b", titre: "Avant le troisième mois : comme après, ou comme l'habituée ? Deux avis", titre_ar: "وَهَلْ مَا قَبْلَ الثَّلَاثَةِ كَمَا بَعْدَهَا أَوْ كَالْمُعْتَادَةِ؟ قَوْلَانِ" }, /* absent du « ص » ; al-Dardīr, p. 169–170 (v1.68) */
                { id: "tah-01-11-10", titre: "Sang intermittent : additionner les jours de sang, se laver à chaque arrêt", titre_ar: "وَإِنْ تَقَطَّعَ طُهْرٌ لَفَّقَتْ أَيَّامَ الدَّمِ فَقَطْ عَلَى تَفْصِيلِهَا" }, /* p. 369–370 (v1.68) */
                { id: "tah-01-11-11", titre: "Sang distinct après une pureté complète : ce sont des règles", titre_ar: "وَالْمُمَيَّزُ بَعْدَ طُهْرٍ تَمَّ حَيْضٌ" }, /* p. 370 ; « ص » : « ثُمَّ حَيْضٍ » (v1.68) */
                { id: "tah-01-11-12", titre: "Pas de jours de précaution pour les règles distinguées (al-aṣaḥḥ)", titre_ar: "وَلَا تَسْتَظْهِرُ عَلَى الْأَصَحِّ" }, /* p. 370 (v1.68) */
                { id: "tah-01-11-13", titre: "Les signes de la fin des règles : la sécheresse ou la qassa", titre_ar: "وَالطُّهْرُ بِجُفُوفٍ، أَوْ قَصَّةٍ" }, /* p. 370–371 (v1.69) */
                { id: "tah-01-11-14", titre: "La qassa, signe plus sûr que la sécheresse", titre_ar: "وَهِيَ أَبْلَغُ لِمُعْتَادَتِهَا" }, /* p. 371 (v1.69) */
                { id: "tah-01-11-14b", titre: "Attendre la qassa jusqu'à la fin du temps choisi", titre_ar: "فَتَنْتَظِرُهَا لِآخِرِ الْمُخْتَارِ" }, /* absent du « ص » ; al-Dardīr, p. 171 (v1.69) */
                { id: "tah-01-11-15", titre: "La débutante : hésitation sur son signe de pureté", titre_ar: "وَفِي الْمُبْتَدِئَةِ تَرَدُّدٌ" }, /* p. 371–372 (v1.69) */
                { id: "tah-01-11-16", titre: "Vérifier sa pureté : au coucher et aux heures de prière, non avant l'aube", titre_ar: "وَلَيْسَ عَلَيْهَا نَظَرُ طُهْرِهَا قَبْلَ الْفَجْرِ …" }, /* p. 372–373 (v1.69) */
                { id: "tah-01-11-16b", titre: "Ce que les règles empêchent : la prière, le jeûne, le divorce", titre_ar: "وَمَنَعَ صِحَّةَ صَلَاةٍ وَصَوْمٍ وَوُجُوبَهُمَا وَطَلَاقًا" }, /* absent du « ص » ; al-Dardīr, p. 172 (v1.69) */
                { id: "tah-01-11-17", titre: "Les règles empêchent le début de la ʿidda", titre_ar: "وَبَدْءَ عِدَّةٍ" }, /* p. 373 ; « ص » : « وَبَدْءِ » (v1.69) */
                { id: "tah-01-11-18", titre: "Pas de rapport dans le sexe avant la pureté et le ghousl", titre_ar: "وَوَطْءَ فَرْجٍ" }, /* p. 373 ; « ص » : « وَوَطْءِ » (v1.69) */
                { id: "tah-01-11-19", titre: "Ni sous le pagne : entre le nombril et le genou", titre_ar: "أَوْ تَحْتَ إزَارٍ" }, /* p. 373–374 (v1.70) */
                { id: "tah-01-11-20a", titre: "Après l'arrêt du sang : pas de rapport avant le ghousl", titre_ar: "وَلَوْ بَعْدَ نَقَاءٍ" }, /* p. 374 ; « هُمَا مَسْأَلَتَانِ » (v1.70) */
                { id: "tah-01-11-20b", titre: "Le tayammoum ne permet pas le rapport, sauf longue attente", titre_ar: "وَتَيَمُّمٍ" }, /* p. 374 (v1.70) */
                { id: "tah-01-11-21", titre: "Pendant les règles, aucun ghousl ne lève son état, même la janâba", titre_ar: "وَرَفْعَ حَدَثِهَا، وَلَوْ جَنَابَةً" }, /* p. 374 ; « ص » : « وَرَفْعِ » (v1.70) */
                { id: "tah-01-11-22", titre: "Ne pas entrer à la mosquée", titre_ar: "وَدُخُولَ مَسْجِدٍ" }, /* p. 374 ; « ص » : « وَدُخُولِ » (v1.70) */
                { id: "tah-01-11-23", titre: "Ni retraite à la mosquée ni ṭawâf", titre_ar: "فَلَا تَعْتَكِفُ، وَلَا تَطُوفُ" }, /* p. 374 (v1.70) */
                { id: "tah-01-11-24", titre: "Ne pas toucher le muṣḥaf", titre_ar: "وَمَسَّ مُصْحَفٍ" }, /* p. 374–375 ; « ص » : « وَمَسُّ » (v1.70) */
                { id: "tah-01-11-25", titre: "La lecture du Coran reste permise pendant le sang", titre_ar: "لَا قِرَاءَةً" }, /* p. 375 ; « ص » : « لَا قِرَاءَةٍ » (v1.70) */
                { id: "tah-01-11-26", titre: "Le nifās : le sang qui sort à cause de l'accouchement", titre_ar: "وَالنِّفَاسُ دَمٌ خَرَجَ لِلْوِلَادَةِ" }, /* p. 375 (v1.71) */
                { id: "tah-01-11-27", titre: "Le sang entre deux jumeaux est du nifās", titre_ar: "وَلَوْ بَيْنَ تَوْأَمَيْنِ" }, /* p. 375–376 (v1.71) */
                { id: "tah-01-11-28", titre: "Le nifās dure soixante jours au plus, sans minimum", titre_ar: "وَأَكْثَرُهُ سِتُّونَ يَوْمًا" }, /* p. 376 ; « ص » : « … وَلَا حَدَّ لِأَقَلِّهِ », absent des témoins (v1.71) */
                { id: "tah-01-11-28b", titre: "Soixante jours entre les jumeaux : deux nifās", titre_ar: "فَإِنْ تَخَلَّلَهُمَا فَنِفَاسَانِ" }, /* absent du « ص » ; commenté sous 27 ; al-Dardīr, p. 174–175 (v1.71) */
                { id: "tah-01-11-28c", titre: "Le sang du nifās qui s'interrompt", titre_ar: "وَتَقَطُّعُهُ" }, /* absent du « ص » ; al-Dardīr, p. 175 (v1.71) */
                { id: "tah-01-11-29", titre: "Le nifās interdit ce qu'interdisent les règles", titre_ar: "وَمَنْعُهُ كَالْحَيْضِ" }, /* p. 376 (v1.71) */
                { id: "tah-01-11-30", titre: "Le liquide qui précède l'accouchement (al-hādī) et les ablutions", titre_ar: "وَوَجَبَ وُضُوءٌ بِهَادٍ وَالْأَظْهَرُ نَفْيُهُ" } /* p. 376–377 ; fin du faṣl (v1.71) */
              ]
            }
          ]
        }
      ]
    },
    {
      id: "sal",
      titre: "Le livre de la prière",
      titre_ar: "كِتَابُ الصَّلَاةِ",
      abwab: [
        {
          id: "sal-01",
          titre: "La prière : temps, adhān, conditions, actes et prières particulières",
          titre_ar: "بَابُ الْوَقْتِ الْمُخْتَارِ",
          fusul: [
            /* sal-01-01 — t. 1, p. 381–420 (Shamela 569, pages 380–419) — 31 segments, 29 masāʾil, plus dix absents du « ص » (11b, 15b, 16b, 17b, 18b, 18c, 18d, 18e, 26b, 28b) ; 01 et 04 en trois sous-fiches (v1.73, v1.74), 05, 06 (v1.74), 14 (v1.76), 21 (v1.79), 23 (v1.80) et 27 (v1.81) en deux, 29 en trois (v1.82) ; achevé à l'unité 90 (v1.83) */
            {
              id: "sal-01-01",
              titre: "Les temps de la prière (ouverture du bāb)",
              titre_ar: "مَوَاقِيتُ الصَّلَاةِ",
              masail: [
                { id: "sal-01-01-01a", titre: "Les temps de la prière : temps choisi, temps de nécessité, rattrapage", titre_ar: "بَابُ الْوَقْتِ الْمُخْتَارِ" }, /* p. 381–382 ; 2 segments réunis, trois sous-fiches (étape 3, v1.73) */
                { id: "sal-01-01-01b", titre: "Le temps choisi du ẓuhr : du déclin du soleil à l'ombre égale à l'objet", titre_ar: "لِلظُّهْرِ مِنْ زَوَالِ الشَّمْسِ لِآخِرِ الْقَامَةِ بِغَيْرِ ظِلِّ الزَّوَالِ" }, /* p. 382–385, 388–389 ; sous-fiche de 01 (v1.73) */
                { id: "sal-01-01-01c", titre: "Savoir que le temps est entré : instruments, muezzin digne de foi, ciel couvert", titre_ar: "بَابُ الْوَقْتِ الْمُخْتَارِ — مَعْرِفَةُ دُخُولِ الْوَقْتِ" }, /* p. 384–388 ; sous-fiche de 01 (v1.73) */
                { id: "sal-01-01-02", titre: "Le ʿaṣr : de la fin du temps du ẓuhr au jaunissement", titre_ar: "وَهُوَ أَوَّلُ وَقْتِ الْعَصْرِ لِلِاصْفِرَارِ" }, /* p. 389 */
                { id: "sal-01-01-03", titre: "Le temps commun au ẓuhr et au ʿaṣr : divergence sur sa place", titre_ar: "وَاشْتَرَكَتَا بِقَدْرِ إحْدَاهُمَا" }, /* p. 390 */
                { id: "sal-01-01-04a", titre: "Le maghrib entre quand tout le disque du soleil a disparu", titre_ar: "وَلِلْمَغْرِبِ غُرُوبُ الشَّمْسِ" }, /* p. 391–392 ; 2 segments réunis, trois sous-fiches (étape 3, v1.74) ; « شُرُوطِهَا » (n° 750) */
                { id: "sal-01-01-04b", titre: "Le temps choisi du maghrib ne s'étend pas : les deux riwāyas", titre_ar: "تُقَدَّرُ بِفِعْلِهَا بَعْدَ شُرُوطِهَا" }, /* p. 392–395 ; sous-fiche de 04 (v1.74) */
                { id: "sal-01-01-04c", titre: "Ce que compte le temps du maghrib : purification, habits, adhān, iqāma, trois rakʿas", titre_ar: "تُقَدَّرُ بِفِعْلِهَا بَعْدَ شُرُوطِهَا — حَدُّ الْوَقْتِ" }, /* p. 394–396 ; sous-fiche de 04 (v1.74) */
                { id: "sal-01-01-05a", titre: "Le ʿishāʾ : de la disparition du crépuscule rouge au premier tiers de la nuit", titre_ar: "وَلِلْعِشَاءِ مِنْ غُرُوبِ حُمْرَةِ الشَّفَقِ لِلثُّلُثِ الْأَوَّلِ" }, /* p. 397–398 ; deux sous-fiches (étape 3, v1.74) */
                { id: "sal-01-01-05b", titre: "Le nom de la prière : « al-ʿishāʾ », « al-ʿatama », « al-ʿishāʾ al-ākhira »", titre_ar: "وَلِلْعِشَاءِ — تَسْمِيَتُهَا" }, /* p. 396–397 ; sous-fiche de 05 (v1.74) */
                { id: "sal-01-01-06a", titre: "Le ṣubḥ : de l'aube vraie à la grande clarté", titre_ar: "وَلِلصُّبْحِ مِنْ الْفَجْرِ الصَّادِقِ لِلْإِسْفَارِ الْأَعْلَى" }, /* p. 398–400 ; deux sous-fiches (étape 3, v1.74) */
                { id: "sal-01-01-06b", titre: "« C'est la prière médiane » : le ṣubḥ, selon Mālik", titre_ar: "وَهِيَ الْوُسْطَى" }, /* p. 400–401 ; sous-fiche de 06 (v1.74) */
                { id: "sal-01-01-07", titre: "Mourir pendant le temps sans avoir prié : pas de péché, sauf si l'on pensait mourir", titre_ar: "وَإِنْ مَاتَ وَسَطَ الْوَقْتِ بِلَا أَدَاءٍ لَمْ يَعْصِ إلَّا أَنْ يَظُنَّ الْمَوْتَ" }, /* p. 401–402 (v1.75) */
                { id: "sal-01-01-08", titre: "Le mieux pour qui prie seul : prier au début du temps", titre_ar: "وَالْأَفْضَلُ لِفَذٍّ تَقْدِيمُهَا مُطْلَقًا" }, /* p. 402–404 (v1.75) */
                { id: "sal-01-01-09", titre: "… et plutôt qu'en groupe à la fin du temps", titre_ar: "وَعَلَى جَمَاعَةٍ آخِرَهُ" }, /* p. 404–405 (v1.75) */
                { id: "sal-01-01-10", titre: "Le groupe : avancer les prières, retarder le ẓuhr d'un quart de qāma", titre_ar: "وَلِلْجَمَاعَةِ تَقْدِيمُ غَيْرِ الظُّهْرِ وَتَأْخِيرُهَا لِرُبْعِ الْقَامَةِ" }, /* p. 405 (v1.75) */
                { id: "sal-01-01-11", titre: "Le ẓuhr retardé davantage par forte chaleur (ibrâd)", titre_ar: "وَيُزَادُ لِشِدَّةِ الْحَرِّ" }, /* p. 405 (v1.75) */
                { id: "sal-01-01-11b", titre: "Le ʿishāʾ un peu retardé selon la Mudawwana : avis jugé faible", titre_ar: "وَفِيهَا نَدْبُ تَأْخِيرِ الْعِشَاءِ قَلِيلًا" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 180–181 (n° 766, v1.75) */
                { id: "sal-01-01-12", titre: "Doute sur l'entrée du temps : la prière ne vaut pas, même tombée dans le temps", titre_ar: "وَإِنْ شَكَّ فِي دُخُولِ الْوَقْتِ لَمْ تَجُزْ، وَلَوْ وَقَعَتْ فِيهِ" }, /* p. 405–406 (v1.76) */
                { id: "sal-01-01-13", titre: "Le temps de nécessité : il suit le temps choisi, jusqu'au lever, au coucher ou à l'aube", titre_ar: "وَالضَّرُورِيُّ بَعْدَ الْمُخْتَارِ لِلطُّلُوعِ فِي الصُّبْحِ وَلِلْغُرُوبِ فِي الظُّهْرَيْنِ وَلِلْفَجْرِ فِي الْعِشَاءَيْنِ" }, /* p. 406 (v1.76) */
                { id: "sal-01-01-14a", titre: "Une rakʿa complète, avec ses deux prosternations, suffit à atteindre le temps", titre_ar: "وَتُدْرَكُ فِيهِ الصُّبْحُ بِرَكْعَةٍ لَا أَقَلَّ" }, /* p. 406–408 ; deux sous-fiches (étape 3, v1.76) */
                { id: "sal-01-01-14b", titre: "Ce qui dépend d'une rakʿa : obligation, chute de la prière, voyage, groupe, vendredi", titre_ar: "وَتُدْرَكُ فِيهِ الصُّبْحُ بِرَكْعَةٍ — أَحْكَامُ إدْرَاكِ الرَّكْعَةِ" }, /* p. 408 ; sous-fiche de 14 (v1.76) */
                { id: "sal-01-01-15", titre: "Tout ce qui est prié après une rakʿa dans le temps est accompli à temps", titre_ar: "وَالْكُلُّ أَدَاءٌ" }, /* p. 408–409 (v1.76) */
                { id: "sal-01-01-15b", titre: "Deux prières au temps commun : atteintes ensemble si une rakʿa reste après la première", titre_ar: "وَالظُّهْرَانِ وَالْعِشَاءَانِ بِفَضْلِ رَكْعَةٍ عَنْ الْأُولَى لَا الْأَخِيرَةِ كَحَاضِرٍ سَافَرَ وَقَادِمٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 182–183 (n° 776, v1.76) */
                { id: "sal-01-01-16", titre: "Retarder la prière jusqu'au temps de nécessité est un péché, sauf excuse", titre_ar: "وَأَثِمَ إلَّا لِعُذْرٍ" }, /* p. 409–410 (v1.77) */
                { id: "sal-01-01-16b", titre: "Première excuse : la mécréance, même par apostasie", titre_ar: "بِكُفْرٍ وَإِنْ بِرِدَّةٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 183–184 (n° 783, v1.77) */
                { id: "sal-01-01-17", titre: "Deuxième excuse : l'enfance", titre_ar: "وَصِبًا" }, /* p. 410 ; « ص » : « وَصِبَا » (n° 778, v1.77) */
                { id: "sal-01-01-17b", titre: "Troisième et quatrième excuses : l'évanouissement et la démence", titre_ar: "وَإِغْمَاءٍ وَجُنُونٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 184 (n° 784, v1.77) */
                { id: "sal-01-01-18", titre: "Cinquième excuse : le sommeil", titre_ar: "وَنَوْمٍ" }, /* p. 410–411 (v1.77) */
                { id: "sal-01-01-18b", titre: "Dernières excuses : l'oubli et les règles ; l'ivresse illicite n'excuse pas", titre_ar: "وَغَفْلَةٍ كَحَيْضٍ لَا سُكْرٍ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 184 (n° 785, v1.77) */
                { id: "sal-01-01-18c", titre: "Celui dont l'excuse cesse : on compte d'abord le temps de sa purification, sauf pour le converti", titre_ar: "وَالْمَعْذُورُ غَيْرُ كَافِرٍ يُقَدَّرُ لَهُ الطُّهْرُ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 184 (n° 786, v1.78) */
                { id: "sal-01-01-18d", titre: "Croire atteindre les deux prières, puis voir le temps sortir après une rakʿa : on ne doit que la seconde", titre_ar: "وَإِنْ ظَنَّ إدْرَاكَهُمَا فَرَكَعَ فَخَرَجَ الْوَقْتُ قَضَى الْأَخِيرَةَ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 184–185 (n° 788, v1.78) */
                { id: "sal-01-01-18e", titre: "Purification annulée ou faite avec une eau non valable : on ne recompte pas le temps", titre_ar: "وَإِنْ تَطَهَّرَ فَأَحْدَثَ أَوْ تَبَيَّنَ عَدَمُ طَهُورِيَّةِ الْمَاءِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 185 (n° 790, v1.78) */
                { id: "sal-01-01-19", titre: "Se souvenir de prières manquées à faire avant : la prière du moment reste due", titre_ar: "أَوْ ذَكَرَ مَا يُرَتَّبُ فَالْقَضَاءُ" }, /* p. 411 ; « فَالْقَضَاءُ » absent du « ص » (n° 792, v1.78) */
                { id: "sal-01-01-20", titre: "L'excuse qui survient avant la fin du temps fait tomber la prière, sauf le sommeil et l'oubli", titre_ar: "وَأَسْقَطَ عُذْرٌ حَصَلَ غَيْرُ نَوْمٍ وَنِسْيَانٍ الْمُدْرَكَ" }, /* p. 411–412 ; « ص » : « غَيْرَ نَوْمِ وَنِسْيَانِ الْمُدْرِكِ » (n° 795, v1.78) */
                { id: "sal-01-01-21a", titre: "L'enfant : lui ordonner la prière à sept ans, le frapper à dix, séparer les enfants pour dormir", titre_ar: "وَأُمِرَ صَبِيٌّ بِهَا لِسَبْعٍ وَضُرِبَ لِعَشْرٍ" }, /* p. 412–414 ; deux sous-fiches (étape 3, v1.79) */
                { id: "sal-01-01-21b", titre: "Qui est visé par l'ordre de prier, et la récompense de la prière de l'enfant", titre_ar: "وَأُمِرَ صَبِيٌّ بِهَا — الْمَأْمُورُ وَثَوَابُ الصَّبِيِّ" }, /* p. 413–414 (v1.79) */
                { id: "sal-01-01-22", titre: "Surérogatoire interdite au lever et au coucher du soleil et pendant le sermon du vendredi", titre_ar: "وَمُنِعَ نَفْلٌ وَقْتَ طُلُوعِ شَمْسٍ وَغُرُوبِهَا …" }, /* p. 414 */
                { id: "sal-01-01-23a", titre: "La surérogatoire est déconseillée après l'aube et après le ʿaṣr", titre_ar: "وَكُرِهَ بَعْدَ فَجْرٍ وَفَرْضِ عَصْرٍ إلَى أَنْ تَرْتَفِعَ قِيدَ رُمْحٍ وَتُصَلَّى الْمَغْرِبُ" }, /* p. 416–418 ; deux sous-fiches (étape 3, v1.80) */
                { id: "sal-01-01-23b", titre: "Ce qu'on peut prier dans ces deux temps : les deux rakʿas de l'aube, la prière de nuit manquée, le défunt, la prosternation de lecture", titre_ar: "إلَّا رَكْعَتَيْ الْفَجْرِ وَالْوِرْدَ قَبْلَ الْفَرْضِ لِنَائِمٍ عَنْهُ وَجِنَازَةً وَسُجُودَ تِلَاوَةٍ قَبْلَ إسْفَارٍ وَاصْفِرَارٍ" }, /* p. 416–418 (v1.80) */
                { id: "sal-01-01-24", titre: "Celui qui a commencé une prière en temps interdit l'interrompt", titre_ar: "وَقَطَعَ مُحْرِمٌ بِوَقْتِ نَهْيٍ" }, /* p. 418 */
                { id: "sal-01-01-25", titre: "Prier dans un enclos de vaches ou de moutons", titre_ar: "وَجَازَتْ بِمَرْبِضِ بَقَرٍ، أَوْ غَنَمٍ" }, /* p. 418 */
                { id: "sal-01-01-26", titre: "… comme au cimetière, même de non-musulmans", titre_ar: "كَمَقْبَرَةٍ، وَلَوْ لِمُشْرِكٍ" }, /* p. 418 */
                { id: "sal-01-01-26b", titre: "Le dépôt d'ordures, le milieu du chemin et l'abattoir : permis s'ils sont sûrs", titre_ar: "وَمَزْبَلَةٍ وَمَحَجَّةٍ وَمَجْزَرَةٍ إنْ أُمِنَتْ مِنْ النَّجَسِ …" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 188–189 (n° 825, v1.81) */
                { id: "sal-01-01-27a", titre: "La prière est déconseillée dans une église ; on ne la refait pas", titre_ar: "وَكُرِهَتْ بِكَنِيسَةٍ، وَلَمْ تُعَدْ" }, /* p. 419 ; deux sous-fiches (v1.81) */
                { id: "sal-01-01-27b", titre: "Les quatorze lieux où la prière est déconseillée, et un quinzième", titre_ar: "فَائِدَةٌ : تُكْرَهُ الصَّلَاةُ فِي أَرْبَعَةَ عَشَرَ مَوْضِعًا" }, /* p. 419–420 ; « فَائِدَةٌ » d'al-Ḥaṭṭāb (v1.81) */
                { id: "sal-01-01-28", titre: "… et dans un lieu où se reposent les chameaux", titre_ar: "وَبِمَعْطِنِ إبِلٍ" }, /* p. 420 */
                { id: "sal-01-01-28b", titre: "Au maʿṭin, la prière reste déconseillée même si l'endroit est sûr ; deux avis sur la reprise", titre_ar: "وَلَوْ أَمِنَ وَفِي الْإِعَادَةِ قَوْلَانِ" }, /* absent du « ص » ; al-Dardīr, t. 1, p. 189 (n° 826, v1.81) */
                { id: "sal-01-01-29a", titre: "Celui qui délaisse une prière obligatoire sans la nier : la peine prévue par l'école", titre_ar: "وَمَنْ تَرَكَ فَرْضًا أُخِّرَ لِبَقَاءِ رَكْعَةٍ بِسَجْدَتَيْهَا مِنْ الضَّرُورِيِّ …" }, /* p. 420–421 ; trois sous-fiches (v1.82) */
                { id: "sal-01-01-29b", titre: "Après la peine : un homme ordinaire prie sur lui, et sa tombe n'est pas effacée", titre_ar: "وَصَلَّى عَلَيْهِ غَيْرُ فَاضِلٍ، وَلَا يُطْمَسُ قَبْرُهُ" }, /* al-Dardīr, t. 1, p. 190–191 ; « غَيْرُ » (n° 827, v1.82) */
                { id: "sal-01-01-29c", titre: "Pas de peine pour une prière déjà manquée ; celui qui nie l'obligation de la prière est mécréant", titre_ar: "لَا فَائِتَةَ عَلَى الْأَصَحِّ، وَالْجَاحِدُ كَافِرٌ" } /* al-Dardīr, t. 1, p. 191 (v1.82) */
              ]
            },
            /* sal-01-02 — t. 1, p. 421–469 (Shamela 420–468) — 38 segments, 38 masāʾil (v1.72) */
            {
              id: "sal-01-02",
              titre: "L'adhān et l'iqāma",
              titre_ar: "الْأَذَانُ وَالْإِقَامَةُ",
              masail: [
                { id: "sal-01-02-01", titre: "L'adhān, sunna pour un groupe qui en attend d'autres", titre_ar: "فَصْلٌ سُنَّ الْأَذَانُ لِجَمَاعَةٍ طَلَبَتْ غَيْرَهَا" }, /* p. 421 */
                { id: "sal-01-02-02", titre: "… pour une prière obligatoire", titre_ar: "فِي فَرْضٍ" }, /* p. 423 */
                { id: "sal-01-02-03", titre: "… faite à son temps", titre_ar: "وَقْتِيٍّ" }, /* p. 423 */
                { id: "sal-01-02-04", titre: "… même la jumuʿa", titre_ar: "وَلَوْ جُمُعَةً" }, /* p. 424 */
                { id: "sal-01-02-05", titre: "Les formules de l'adhān sont dites deux fois", titre_ar: "وَهُوَ مُثَنًّى" }, /* p. 424 */
                { id: "sal-01-02-06", titre: "… même « la prière vaut mieux que le sommeil »", titre_ar: "وَلَوْ الصَّلَاةُ خَيْرٌ مِنْ النَّوْمِ" }, /* p. 425 */
                { id: "sal-01-02-07", titre: "La reprise (tarjīʿ) des deux attestations", titre_ar: "مُرَجَّعُ الشَّهَادَتَيْنِ" }, /* p. 425 */
                { id: "sal-01-02-08", titre: "… d'une voix plus haute que la première fois", titre_ar: "بِأَرْفَعَ مِنْ صَوْتِهِ أَوَّلًا" }, /* p. 426 */
                { id: "sal-01-02-09", titre: "Formules dites sans voyelle finale", titre_ar: "مَجْزُومٌ" }, /* p. 426 */
                { id: "sal-01-02-10", titre: "Sans interruption, même par un signe pour saluer", titre_ar: "بِلَا فَصْلٍ وَلَوْ بِإِشَارَةٍ لِكَسَلَامٍ" }, /* p. 427 */
                { id: "sal-01-02-11", titre: "Reprendre l'adhān interrompu, si l'arrêt n'est pas long", titre_ar: "وَبَنَى إنْ لَمْ يُطِلْ" }, /* p. 428 */
                { id: "sal-01-02-12", titre: "Pas d'adhān avant le temps", titre_ar: "غَيْرُ مُقَدَّمٍ عَلَى الْوَقْتِ" }, /* p. 428 */
                { id: "sal-01-02-13a", titre: "L'adhān du ṣubḥ, au dernier sixième de la nuit", titre_ar: "إلَّا الصُّبْحَ فَبِسُدُسِ اللَّيْلِ الْأَخِيرِ" }, /* p. 428 */
                { id: "sal-01-02-13b", titre: "Ce que les muezzins ajoutent à l'adhān : formules de la nuit, tathwīb", titre_ar: "إلَّا الصُّبْحَ فَبِسُدُسِ اللَّيْلِ الْأَخِيرِ" }, /* p. 429–433 */
                { id: "sal-01-02-13c", titre: "L'adhān en dehors de la prière", titre_ar: "إلَّا الصُّبْحَ فَبِسُدُسِ اللَّيْلِ الْأَخِيرِ" }, /* p. 432–434 */
                { id: "sal-01-02-14", titre: "Validité de l'adhān : être musulman", titre_ar: "وَصِحَّتُهُ بِإِسْلَامٍ" }, /* p. 434 */
                { id: "sal-01-02-15", titre: "… doué de raison", titre_ar: "وَعَقْلٍ" }, /* p. 434 */
                { id: "sal-01-02-16", titre: "… homme", titre_ar: "وَذُكُورَةٍ" }, /* p. 434 */
                { id: "sal-01-02-17a", titre: "… pubère : l'adhān de l'enfant", titre_ar: "وَبُلُوغٍ" }, /* p. 435 */
                { id: "sal-01-02-17b", titre: "Le muezzin digne de foi et connaisseur des temps ; l'esclave ; la iqāma", titre_ar: "وَبُلُوغٍ" },
                { id: "sal-01-02-18", titre: "Recommandé : un muezzin en état de pureté", titre_ar: "وَنُدِبَ مُتَطَهِّرٌ" }, /* p. 436 */
                { id: "sal-01-02-19a", titre: "… à la voix forte et belle ; le chant dans l'adhān", titre_ar: "صَيِّتٌ" }, /* p. 437 */
                { id: "sal-01-02-19b", titre: "Les fautes de prononciation des muezzins ; le sens des formules", titre_ar: "صَيِّتٌ" },
                { id: "sal-01-02-19c", titre: "Mettre les doigts dans les oreilles pendant l'adhān", titre_ar: "صَيِّتٌ" },
                { id: "sal-01-02-20", titre: "… en hauteur ; le minaret", titre_ar: "مُرْتَفِعٌ" }, /* p. 439 */
                { id: "sal-01-02-21", titre: "… debout, sauf excuse ; l'adhān assis ou monté", titre_ar: "قَائِمٌ إلَّا لِعُذْرٍ" }, /* p. 441 */
                { id: "sal-01-02-22", titre: "… tourné vers la qibla, sauf pour se faire entendre", titre_ar: "مُسْتَقْبِلٌ إلَّا لِإِسْمَاعٍ" }, /* p. 441 */
                { id: "sal-01-02-23a", titre: "Répéter l'adhān en l'entendant : jusqu'où, et la ḥawqala", titre_ar: "وَحِكَايَتُهُ لِسَامِعِهِ لِمُنْتَهَى الشَّهَادَتَيْنِ مَثْنًى وَلَوْ مُتَنَفِّلًا لَا مُفْتَرِضًا" }, /* p. 442 */
                { id: "sal-01-02-23b", titre: "Après les deux attestations : la fin de l'adhān et « as-salâtou khayr »", titre_ar: "وَحِكَايَتُهُ لِسَامِعِهِ لِمُنْتَهَى الشَّهَادَتَيْنِ مَثْنًى وَلَوْ مُتَنَفِّلًا لَا مُفْتَرِضًا" },
                { id: "sal-01-02-23c", titre: "« Mathnâ » : les attestations deux fois, sans la reprise ; plusieurs muezzins", titre_ar: "وَحِكَايَتُهُ لِسَامِعِهِ لِمُنْتَهَى الشَّهَادَتَيْنِ مَثْنًى وَلَوْ مُتَنَفِّلًا لَا مُفْتَرِضًا" },
                { id: "sal-01-02-23d", titre: "Après l'adhān : la prière sur le Prophète ﷺ et la demande de la wasīla", titre_ar: "وَحِكَايَتُهُ لِسَامِعِهِ لِمُنْتَهَى الشَّهَادَتَيْنِ مَثْنًى وَلَوْ مُتَنَفِّلًا لَا مُفْتَرِضًا" },
                { id: "sal-01-02-23e", titre: "Deux rakʿa après l'adhān ; parler pendant l'adhān", titre_ar: "وَحِكَايَتُهُ لِسَامِعِهِ لِمُنْتَهَى الشَّهَادَتَيْنِ مَثْنًى وَلَوْ مُتَنَفِّلًا لَا مُفْتَرِضًا" },
                { id: "sal-01-02-23f", titre: "Répéter l'adhān pendant la prière : surérogatoire oui, obligatoire non", titre_ar: "وَحِكَايَتُهُ لِسَامِعِهِ لِمُنْتَهَى الشَّهَادَتَيْنِ مَثْنًى وَلَوْ مُتَنَفِّلًا لَا مُفْتَرِضًا" },
                { id: "sal-01-02-24", titre: "L'adhān de celui qui prie seul, en voyage", titre_ar: "وَأَذَانُ فَذٍّ إنْ سَافَرَ" }, /* p. 449 */
                { id: "sal-01-02-25", titre: "Pas d'adhān pour un groupe qui n'en attend pas d'autre", titre_ar: "لَا جَمَاعَةٌ لَمْ تَطْلُبْ غَيْرَهَا عَلَى الْمُخْتَارِ" }, /* p. 451 */
                { id: "sal-01-02-26", titre: "Le muezzin aveugle est permis", titre_ar: "وَجَازَ أَعْمَى" }, /* p. 451 */
                { id: "sal-01-02-27", titre: "Plusieurs muezzins", titre_ar: "وَتَعَدُّدُهُ" }, /* p. 452 */
                { id: "sal-01-02-28", titre: "Muezzins à la suite, sauf au maghrib, ou ensemble", titre_ar: "وَتَرَتُّبُهُمْ إلَّا الْمَغْرِبَ وَجَمْعُهُمْ كُلٌّ عَلَى أَذَانِهِ" }, /* p. 452 */
                { id: "sal-01-02-29", titre: "L'iqāma faite par un autre que le muezzin", titre_ar: "وَإِقَامَةُ غَيْرِ مَنْ أَذَّنَ" }, /* p. 453 */
                { id: "sal-01-02-30", titre: "Répéter l'adhān avant le muezzin", titre_ar: "وَحِكَايَتُهُ قَبْلَهُ" }, /* p. 454 */
                { id: "sal-01-02-31a", titre: "Un salaire pour l'adhān, seul ou avec la prière", titre_ar: "وَأُجْرَةٌ عَلَيْهِ أَوْ مَعَ صَلَاةٍ وَكُرِهَ عَلَيْهَا" }, /* p. 454 */
                { id: "sal-01-02-31b", titre: "Un salaire pour diriger la prière seule : déconseillé", titre_ar: "وَأُجْرَةٌ عَلَيْهِ أَوْ مَعَ صَلَاةٍ وَكُرِهَ عَلَيْهَا" },
                { id: "sal-01-02-31c", titre: "L'allocation du trésor public et les biens de mainmorte", titre_ar: "وَأُجْرَةٌ عَلَيْهِ أَوْ مَعَ صَلَاةٍ وَكُرِهَ عَلَيْهَا" },
                { id: "sal-01-02-32a", titre: "Saluer le muezzin pendant l'adhān : déconseillé", titre_ar: "وَسَلَامٌ عَلَيْهِ كَمُلَبٍّ" }, /* p. 458 */
                { id: "sal-01-02-32b", titre: "Ceux qu'il est déconseillé de saluer", titre_ar: "وَسَلَامٌ عَلَيْهِ كَمُلَبٍّ" },
                { id: "sal-01-02-33", titre: "La iqāma faite sur sa monture : déconseillée", titre_ar: "وَإِقَامَةُ رَاكِبٍ" }, /* p. 460 */
                { id: "sal-01-02-34", titre: "L'adhān et la iqāma de celui qui a déjà prié", titre_ar: "أَوْ مُعِيدٍ لِصَلَاتِهِ كَأَذَانِهِ" }, /* p. 460 */
                { id: "sal-01-02-35", titre: "La iqāma : sunna, formules dites une fois, sauf le takbīr", titre_ar: "وَتُسَنُّ إقَامَةٌ مُفْرَدَةٌ وَثُنِّيَ تَكْبِيرُهَا لِفَرْضٍ …" }, /* p. 461 */
                { id: "sal-01-02-36", titre: "La prière reste valide sans iqāma, même laissée exprès", titre_ar: "وَصَحَّتْ وَلَوْ تُرِكَتْ عَمْدًا" }, /* p. 461 */
                { id: "sal-01-02-37a", titre: "La iqāma de la femme : recommandée, à voix basse, pour elle-même", titre_ar: "وَإِنْ أَقَامَتْ الْمَرْأَةُ سِرًّا فَحَسَنٌ" }, /* p. 463 */
                { id: "sal-01-02-37b", titre: "Relier la iqāma à la prière ; ce qui se fait entre les deux", titre_ar: "وَإِنْ أَقَامَتْ الْمَرْأَةُ سِرًّا فَحَسَنٌ — اتِّصَالُ الْإِقَامَةِ بِالصَّلَاةِ" }, /* p. 465 */
                { id: "sal-01-02-37c", titre: "Qui fait la iqāma, et dans quel état", titre_ar: "وَإِنْ أَقَامَتْ الْمَرْأَةُ سِرًّا فَحَسَنٌ — الْمُقِيمُ وَصِفَتُهُ" }, /* p. 465 */
                { id: "sal-01-02-37d", titre: "Le retardataire, celui qui prie chez lui, et la sortie de la mosquée après l'appel", titre_ar: "وَإِنْ أَقَامَتْ الْمَرْأَةُ سِرًّا فَحَسَنٌ — إقَامَةُ الْمُنْفَرِدِ وَالْخُرُوجُ بَعْدَ الْأَذَانِ" }, /* p. 467 */
                { id: "sal-01-02-38", titre: "Se lever pour la prière, pendant ou après la iqāma", titre_ar: "وَلْيَقُمْ مَعَهَا أَوْ بَعْدَهَا بِقَدْرِ الطَّاقَةِ" } /* p. 469 */
              ]
            },
            /* sal-01-03 — t. 1, p. 469–496 (Shamela 468–495) — 15 segments, 15 masāʾil (v1.72) */
            {
              id: "sal-01-03",
              titre: "La pureté, condition de la prière ; le saignement de nez",
              titre_ar: "شَرْطُ الصَّلَاةِ",
              masail: [
                { id: "sal-01-03-01a", titre: "Les trois sortes de conditions de la prière", titre_ar: "فَصْلٌ شُرِطَ لِصَلَاةٍ طَهَارَةُ حَدَثٍ وَخَبَثٍ" }, /* p. 469 */
                { id: "sal-01-03-01b", titre: "La pureté du ḥadath et de l'impureté, condition de validité", titre_ar: "فَصْلٌ شُرِطَ لِصَلَاةٍ طَهَارَةُ حَدَثٍ وَخَبَثٍ" }, /* p. 470 */
                { id: "sal-01-03-02", titre: "Saignement de nez avant la prière, qui dure : retarder jusqu'à la fin du temps choisi", titre_ar: "وَإِنْ رَعَفَ قَبْلَهَا وَدَامَ أَخَّرَ لِآخِرِ الِاخْتِيَارِيِّ وَصَلَّى" }, /* p. 470 */
                { id: "sal-01-03-03a", titre: "Saignement pendant la prière, quand on le croit durable : la terminer", titre_ar: "أَوْ فِيهَا وَإِنْ عِيدًا أَوْ جِنَازَةً وَظَنَّ دَوَامَهُ لَهُ أَتَمَّهَا …" }, /* p. 472 */
                { id: "sal-01-03-03b", titre: "… à la prière de la fête ou funéraire : continuer avec l'imam ou aller laver le sang", titre_ar: "أَوْ فِيهَا وَإِنْ عِيدًا أَوْ جِنَازَةً وَظَنَّ دَوَامَهُ لَهُ أَتَمَّهَا …" }, /* p. 472–474 */
                { id: "sal-01-03-03c", titre: "… sauf s'il risque de salir les nattes de la mosquée : interrompre et sortir", titre_ar: "… أَتَمَّهَا إنْ لَمْ يُلَطِّخْ فُرُشَ مَسْجِدٍ" }, /* p. 474 */
                { id: "sal-01-03-04", titre: "Prier par gestes pour éviter le mal ou de salir ses vêtements", titre_ar: "وَأَوْمَأَ لِخَوْفِ تَأَذِّيهِ أَوْ تَلَطُّخِ ثَوْبِهِ لَا جَسَدِهِ" }, /* p. 474 */
                { id: "sal-01-03-05a", titre: "Saignement léger qui suinte : le rouler entre les doigts et continuer", titre_ar: "وَإِنْ لَمْ يَظُنَّ وَرَشَحَ فَتَلَهُ بِأَنَامِلِ يُسْرَاهُ" }, /* p. 475 */
                { id: "sal-01-03-05b", titre: "Au-delà d'un dirham, ou le sang qui salit, ou la crainte pour la mosquée : la prière s'arrête", titre_ar: "فَإِنْ زَادَ عَنْ دِرْهَمٍ قَطَعَ كَأَنْ لَطَّخَهُ أَوْ خَشِيَ تَلَوُّثَ مَسْجِدٍ" }, /* p. 476 */
                { id: "sal-01-03-05c", titre: "Le sang qui coule sans salir : interrompre ou reprendre la prière (binā'), la reprise recommandée", titre_ar: "وَإِلَّا فَلَهُ الْقَطْعُ وَنُدِبَ الْبِنَاءُ" }, /* p. 477 */
                { id: "sal-01-03-06a", titre: "Sortir en tenant son nez pour aller laver le sang", titre_ar: "فَيَخْرُجُ مُمْسِكَ أَنْفِهِ لِيَغْسِلَ" }, /* p. 478 */
                { id: "sal-01-03-06b", titre: "Aller au lieu le plus proche où l'on peut laver le sang, et qu'il ne soit pas trop loin", titre_ar: "إنْ لَمْ يُجَاوِزْ أَقْرَبَ مَكَانٍ مُمْكِنٍ قَرُبَ" }, /* p. 479 */
                { id: "sal-01-03-06c", titre: "Ne pas tourner le dos à la qibla sans excuse", titre_ar: "وَيَسْتَدْبِرْ قِبْلَةً بِلَا عُذْرٍ" }, /* p. 480 */
                { id: "sal-01-03-06d", titre: "Ne pas marcher sur une impureté en allant laver le sang", titre_ar: "وَيَطَأْ نَجَسًا" }, /* p. 481 */
                { id: "sal-01-03-06e", titre: "Ne pas parler, même par oubli, en allant laver le sang", titre_ar: "وَيَتَكَلَّمْ وَلَوْ سَهْوًا" }, /* p. 482 */
                { id: "sal-01-03-06f", titre: "Celui qui suit l'imam sort-il de sa direction en allant laver le sang ?", titre_ar: "هَلْ يَخْرُجُ مِنْ حُكْمِ الْإِمَامِ" }, /* p. 483 */
                { id: "sal-01-03-07", titre: "Reprendre la prière (binā') en groupe ; pour qui prie seul, divergence", titre_ar: "إنْ كَانَ بِجَمَاعَةٍ وَاسْتَخْلَفَ الْإِمَامُ وَفِي بِنَاءِ الْفَذِّ خِلَافٌ" }, /* p. 484 */
                { id: "sal-01-03-08a", titre: "En reprenant, il ne compte qu'une rakʿa complète", titre_ar: "وَإِذَا بَنَى لَمْ يَعْتَدَّ إلَّا بِرَكْعَةٍ كَمُلَتْ" }, /* p. 484 */
                { id: "sal-01-03-08b", titre: "Saigner avant toute rakʿa : reprendre sur la takbīr d'entrée ; revenir sans takbīr", titre_ar: "وَإِذَا بَنَى لَمْ يَعْتَدَّ إلَّا بِرَكْعَةٍ كَمُلَتْ" }, /* p. 486 */
                { id: "sal-01-03-09a", titre: "S'il pense l'imam fini : terminer sur place, ou au plus proche", titre_ar: "وَأَتَمَّ مَكَانَهُ إنْ ظَنَّ فَرَاغَ إمَامِهِ وَأَمْكَنَ وَإِلَّا فَالْأَقْرَبُ إلَيْهِ" }, /* p. 487 */
                { id: "sal-01-03-09b", titre: "S'il pense rejoindre l'imam, ou en doute : retourner, même pour le seul tashahhud", titre_ar: "وَرَجَعَ إنْ ظَنَّ بَقَاءَهُ أَوْ شَكَّ وَلَوْ بِتَشَهُّدٍ" }, /* p. 488 */
                { id: "sal-01-03-09c", titre: "À la prière du vendredi : retourner dans tous les cas à l'entrée de la mosquée", titre_ar: "وَفِي الْجُمُعَةِ مُطْلَقًا لِأَوَّلِ الْجَامِعِ وَإِلَّا بَطَلَتَا" }, /* p. 489 */
                { id: "sal-01-03-10", titre: "À la prière du vendredi, sans rakʿa complète : recommencer un ẓuhr", titre_ar: "وَإِنْ لَمْ يُتِمَّ رَكْعَةً فِي الْجُمُعَةِ ابْتَدَأَ ظُهْرًا بِإِحْرَامٍ" }, /* p. 491 */
                { id: "sal-01-03-11a", titre: "Saigner après le salut de l'imam : saluer et partir", titre_ar: "وَسَلَّمَ وَانْصَرَفَ إنْ رَعَفَ بَعْدَ سَلَامِ إمَامِهِ" }, /* p. 491 */
                { id: "sal-01-03-11b", titre: "Saigner avant le salut de l'imam : sortir, puis refaire le tashahhud avant de saluer", titre_ar: "لَا قَبْلَهُ" }, /* p. 491 */
                { id: "sal-01-03-12", titre: "Pas de reprise pour une autre cause que le saignement de nez", titre_ar: "وَلَا يَبْنِي بِغَيْرِهِ" }, /* p. 493 */
                { id: "sal-01-03-13a", titre: "Sortir pour un saignement qui n'en était pas un : la prière est à recommencer", titre_ar: "كَظَنِّهِ فَخَرَجَ فَظَهَرَ نَفْيُهُ" }, /* p. 493 */
                { id: "sal-01-03-13b", titre: "S'il était imam : la prière de ceux qui le suivaient est nulle aussi", titre_ar: "كَظَنِّهِ فَخَرَجَ فَظَهَرَ نَفْيُهُ" }, /* p. 494 */
                { id: "sal-01-03-14a", titre: "Le vomissement involontaire n'annule pas la prière", titre_ar: "وَمَنْ ذَرَعَهُ قَيْءٌ لَمْ تَبْطُلْ صَلَاتُهُ" }, /* p. 495 */
                { id: "sal-01-03-14b", titre: "Le liquide acide qui remonte de l'estomac (qals) : même règle que le vomissement", titre_ar: "وَمَنْ ذَرَعَهُ قَيْءٌ لَمْ تَبْطُلْ صَلَاتُهُ" }, /* p. 496 */
                { id: "sal-01-03-15a", titre: "Reprise et rattrapage dans la même prière : la reprise d'abord (cas du saignement de nez)", titre_ar: "وَإِذَا اجْتَمَعَ بِنَاءٌ وَقَضَاءٌ لِرَاعِفٍ أَدْرَكَ الْوُسْطَيَيْنِ أَوْ إحْدَاهُمَا" }, /* p. 496 */
                { id: "sal-01-03-15b", titre: "Le résident derrière un imam en voyage, et la prière de la peur en ville", titre_ar: "أَوْ لِحَاضِرٍ أَدْرَكَ ثَانِيَةَ صَلَاةِ مُسَافِرٍ أَوْ خَوْفٍ بِحَضَرٍ" } /* p. 496 */
              ]
            },
            /* sal-01-04 — t. 1, p. 497–507 (Shamela 496–506) — 18 segments, 17 masāʾil (v1.72) */
            {
              id: "sal-01-04",
              titre: "Couvrir sa ʿawra",
              titre_ar: "سَتْرُ الْعَوْرَةِ",
              masail: [
                { id: "sal-01-04-01", titre: "Couvrir sa ʿawra d'un tissu épais : condition ou obligation (divergence)", titre_ar: "فَصْلٌ هَلْ سَتَرَ عَوْرَتَهُ بِكَثِيفٍ وَإِنْ …" }, /* p. 497 */
                { id: "sal-01-04-02", titre: "… même seul, pour la prière", titre_ar: "وَإِنْ بِخَلْوَةٍ لِلصَّلَاةِ" }, /* p. 497 */
                { id: "sal-01-04-03", titre: "La ʿawra de l'homme, de la servante, et de la femme libre devant une femme", titre_ar: "وَهِيَ مِنْ رَجُلٍ وَأَمَةٍ وَإِنْ بِشَائِبَةٍ …" }, /* p. 498 */
                { id: "sal-01-04-04", titre: "La femme libre devant un homme étranger : tout sauf le visage et les mains", titre_ar: "وَمَعَ أَجْنَبِيٍّ غَيْرِ الْوَجْهِ وَالْكَفَّيْنِ" }, /* p. 499 */
                { id: "sal-01-04-05", titre: "La servante qui découvre sa cuisse, non sa jambe", titre_ar: "كَكَشْفِ أَمَةٍ فَخْذًا لَا رِجْلًا" }, /* p. 500 */
                { id: "sal-01-04-06", titre: "La femme libre devant un maḥram : tout sauf le visage et les extrémités", titre_ar: "وَمَعَ مَحْرَمٍ غَيْرِ الْوَجْهِ وَالْأَطْرَافِ" }, /* p. 500 */
                { id: "sal-01-04-07", titre: "Ce que la femme voit de l'homme étranger", titre_ar: "وَتَرَى مِنْ الْأَجْنَبِيِّ مَا يَرَاهُ مِنْ …" }, /* p. 500 */
                { id: "sal-01-04-08", titre: "La servante n'a pas à se couvrir la tête", titre_ar: "وَلَا تُطْلَبُ أَمَةٌ بِتَغْطِيَةِ رَأْسٍ" }, /* p. 501 */
                { id: "sal-01-04-09", titre: "La fille proche de la puberté : reprise jusqu'au jaunissement", titre_ar: "وَأَعَادَتْ إنْ رَاهَقَتْ لِلِاصْفِرَارِ" }, /* p. 501 */
                { id: "sal-01-04-10", titre: "Retrousser sa manche ou relever ses cheveux pour la prière", titre_ar: "كَكَفْتِ كُمٍّ وَشَعْرٍ لِصَلَاةٍ" }, /* p. 502 */
                { id: "sal-01-04-11", titre: "Se couvrir le bas du visage", titre_ar: "وَتَلَثُّمٌ" }, /* p. 502 */
                { id: "sal-01-04-12", titre: "« كَكَشْفِ مُشْتَرٍ » : découvrir la poitrine ou la jambe", titre_ar: "كَكَشْفِ مُشْتَرٍ صَدْرًا أَوْ سَاقًا" }, /* p. 503 */
                { id: "sal-01-04-13", titre: "S'envelopper sans ouverture (ṣammāʾ), avec un vêtement dessous", titre_ar: "وَصَمَّاءَ بِسِتْرٍ" }, /* p. 503 */
                { id: "sal-01-04-14", titre: "Prier vêtu de soie ou d'or : péché, prière valide", titre_ar: "وَعَصَى وَصَحَّتْ إنْ لَبِسَ حَرِيرًا أَوْ …" }, /* p. 504–506 ; 2 segments réunis */
                { id: "sal-01-04-15", titre: "… ou en regardant un interdit pendant la prière", titre_ar: "أَوْ نَظَرَ مُحَرَّمًا فِيهَا" }, /* p. 506 */
                { id: "sal-01-04-16", titre: "Qui n'a de quoi couvrir qu'une de ses deux parties intimes", titre_ar: "وَإِنْ لَمْ يَجِدْ إلَّا سِتْرًا لِأَحَدِ …" }, /* p. 507 */
                { id: "sal-01-04-17", titre: "Affranchie pendant la prière, ou vêtement trouvé : se couvrir si c'est proche", titre_ar: "فَإِنْ عَلِمَتْ فِي صَلَاةٍ بِعِتْقٍ مَكْشُوفَةَ …" } /* p. 507 */
              ]
            },
            /* sal-01-05 — t. 1, p. 507–514 (Shamela 506–513) — 17 segments, 17 masāʾil (v1.72) */
            {
              id: "sal-01-05",
              titre: "Se tourner vers la qibla",
              titre_ar: "اسْتِقْبَالُ الْقِبْلَةِ",
              masail: [
                { id: "sal-01-05-01", titre: "À La Mecque, en sécurité : se tourner vers la Kaʿba elle-même", titre_ar: "فَصْلُ وَمَعَ الْأَمْنِ اسْتِقْبَالُ عَيْنِ الْكَعْبَةِ …" }, /* p. 507 */
                { id: "sal-01-05-02", titre: "Si c'est difficile : l'effort de recherche (question ouverte)", titre_ar: "فَإِنْ شُقَّ فَفِي الِاجْتِهَادِ نَظَرٌ" }, /* p. 508 */
                { id: "sal-01-05-03", titre: "La prière est nulle si l'on s'écarte de la qibla, même en tombant juste", titre_ar: "وَبَطَلَتْ إنْ خَالَفَهَا وَلَوْ صَادَفَ" }, /* p. 508 */
                { id: "sal-01-05-04", titre: "Le voyageur monté : la direction de sa route, en voyage de qaṣr", titre_ar: "وَصَوْبَ سَفَرٍ قَصَرَ لِرَاكِبٍ دَابَّةً فَقَطْ" }, /* p. 508 */
                { id: "sal-01-05-05", titre: "… même dans une litière", titre_ar: "وَإِنْ بِمَحْمَلٍ" }, /* p. 509 */
                { id: "sal-01-05-06", titre: "… pour une surérogatoire", titre_ar: "فِي نَفْلٍ" }, /* p. 509 */
                { id: "sal-01-05-07", titre: "… même le witr", titre_ar: "وَإِنْ وَتْرًا" }, /* p. 509 */
                { id: "sal-01-05-08", titre: "Suivre l'avis d'un autre, connaisseur et responsable", titre_ar: "وَقَلَّدَ غَيْرَهُ عَارِفًا مُكَلَّفًا" }, /* p. 509 */
                { id: "sal-01-05-09", titre: "Celui qui s'écarte un peu de la qibla", titre_ar: "وَمُنْحَرِفٌ يَسِيرًا" }, /* p. 510 */
                { id: "sal-01-05-10", titre: "Erreur découverte après la prière : refaire dans le temps", titre_ar: "وَبَعْدَهَا أَعَادَ فِي الْوَقْتِ" }, /* p. 510 */
                { id: "sal-01-05-11", titre: "La sunna dans la Kaʿba et dans le Ḥijr", titre_ar: "وَجَازَتْ سُنَّةً فِيهَا وَفِي الْحِجْرِ" }, /* p. 510 */
                { id: "sal-01-05-12", titre: "… vers n'importe quelle direction", titre_ar: "لِأَيِّ جِهَةٍ" }, /* p. 511 */
                { id: "sal-01-05-13", titre: "Pas l'obligatoire : à refaire dans le temps", titre_ar: "لَا فَرْضٌ فَيُعَادُ فِي الْوَقْتِ" }, /* p. 513 */
                { id: "sal-01-05-14", titre: "L'obligatoire est nulle sur le toit de la Kaʿba", titre_ar: "وَبَطَلَ فَرْضٌ عَلَى ظَهْرِهَا" }, /* p. 513 */
                { id: "sal-01-05-15", titre: "« وَإِنْ لِغَيْرِهَا » : même vers une autre direction", titre_ar: "وَإِنْ لِغَيْرِهَا" }, /* p. 514 */
                { id: "sal-01-05-16", titre: "… sauf dans la boue liquide", titre_ar: "وَإِلَّا لِخَضْخَاضٍ" }, /* p. 514 */
                { id: "sal-01-05-17", titre: "… ou pour une maladie ; il la fait sur la monture comme au sol", titre_ar: "أَوْ لِمَرَضٍ وَيُؤَدِّيهَا عَلَيْهَا كَالْأَرْضِ فَلَهَا" } /* p. 514 */
              ]
            },
            /* sal-01-06 — t. 1, p. 514–552 (Shamela 513–551) — 78 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-06",
              titre: "Les obligations de la prière",
              titre_ar: "فَرَائِضُ الصَّلَاةِ",
              masail: []
            },
            /* sal-01-07 — t. 2, p. 2–7 (Shamela 552–557) — 10 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-07",
              titre: "La station debout et ce qui la remplace",
              titre_ar: "الْقِيَامُ وَبَدَلُهُ",
              masail: []
            },
            /* sal-01-08 — t. 2, p. 7–11 (Shamela 557–561) — 6 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-08",
              titre: "Le rattrapage des prières manquées",
              titre_ar: "قَضَاءُ الْفَائِتَةِ",
              masail: []
            },
            /* sal-01-09 — t. 2, p. 14–60 (Shamela 564–610) — 128 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-09",
              titre: "La prosternation de l'oubli",
              titre_ar: "سُجُودُ السَّهْوِ",
              masail: []
            },
            /* sal-01-10 — t. 2, p. 60–65 (Shamela 610–615) — 14 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-10",
              titre: "La prosternation de récitation",
              titre_ar: "سُجُودُ التِّلَاوَةِ",
              masail: []
            },
            /* sal-01-11 — t. 2, p. 66–81 (Shamela 616–631) — 32 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-11",
              titre: "Les prières surérogatoires",
              titre_ar: "النَّافِلَةُ",
              masail: []
            },
            /* sal-01-12 — t. 2, p. 81–99 (Shamela 631–649) — 27 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-12",
              titre: "La prière en groupe",
              titre_ar: "صَلَاةُ الْجَمَاعَةِ",
              masail: []
            },
            /* sal-01-13 — t. 2, p. 103–134 (Shamela 653–684) — 59 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-13",
              titre: "Ceux dont l'imāmat est déconseillé ; suite de la prière en groupe",
              titre_ar: "مَنْ تُكْرَهُ إمَامَتُهُ",
              masail: []
            },
            /* sal-01-14 — t. 2, p. 135–138 (Shamela 685–688) — 5 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-14",
              titre: "Le remplacement de l'imām",
              titre_ar: "الِاسْتِخْلَافُ",
              masail: []
            },
            /* sal-01-15 — t. 2, p. 139–158 (Shamela 689–708) — 42 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-15",
              titre: "La prière du voyageur",
              titre_ar: "صَلَاةُ السَّفَرِ",
              masail: []
            },
            /* sal-01-16 — t. 2, p. 158–185 (Shamela 708–735) — 54 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-16",
              titre: "La prière du vendredi",
              titre_ar: "الْجُمُعَةُ",
              masail: []
            },
            /* sal-01-17 — t. 2, p. 185–188 (Shamela 735–738) — 13 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-17",
              titre: "La prière de la peur",
              titre_ar: "صَلَاةُ الْخَوْفِ",
              masail: []
            },
            /* sal-01-18 — t. 2, p. 189–198 (Shamela 739–748) — 30 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-18",
              titre: "La prière des deux fêtes",
              titre_ar: "صَلَاةُ الْعِيدَيْنِ",
              masail: []
            },
            /* sal-01-19 — t. 2, p. 199–204 (Shamela 749–754) — 15 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-19",
              titre: "La prière de l'éclipse",
              titre_ar: "صَلَاةُ الْكُسُوفِ",
              masail: []
            },
            /* sal-01-20 — t. 2, p. 205–207 (Shamela 755–757) — 11 segments ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-20",
              titre: "La prière pour la pluie",
              titre_ar: "صَلَاةُ الِاسْتِسْقَاءِ",
              masail: []
            },
            /* sal-01-21 — t. 2, p. 207–254 (Shamela 757–804) — 108 segments ; « كِتَابُ الْجَنَائِزِ » dans l'édition ; masāʾil à extraire (squelette, parties suivantes) (v1.72) */
            {
              id: "sal-01-21",
              titre: "Les funérailles",
              titre_ar: "الْجَنَائِزُ",
              masail: []
            }
          ]
        }
      ]
    }
  ]
});
