# Rapport de vérification — unité 401 (2026-12-31) : squelette du livre du pèlerinage, parties 15 à 18

**Unité :** début du deuxième faṣl (« حَرُمَ بِالْإِحْرَامِ », ce qui est interdit en état de pèlerinage) : 110 segments, en quatre parties, jusqu'à « وَالْفَتْوَى فِي أُمُورِهِنَّ ». La suite (la chasse, le territoire sacré, les bêtes, les empêchements), à partir de « وَحَرُمَ بِهِ وَبِالْحَرَمِ », est à détailler. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 3, p. 140–170 (Shamela 569, pages 1249–1279).
**Croisement :** al-Sharḥ al-kabīr, t. 2, p. 54–71 (Shamela 21604, pages 604–621).
**Témoins :** al-Kharashī (91/698–716) ; al-Mawwāq (21611, à partir de 1237) ; ʿUlaysh (21614/823–860) ; Mukhtaṣar seul (11355/101–103).

**Fichiers :** `data/plan-p5.js` v1.8 (≈ 113 Ko). Inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite401\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Squelette
| Partie | Contenu | Shamela 569 | Avec « ص » | Sans « ص » | Total |
|---|---|---|---|---|---|
| haj-01-15 | Les vêtements, l'ombre, les pansements | 1249–1256 | 23 | 9 | 32 |
| haj-01-16 | Ce qui est déconseillé, les cheveux et les ongles, le parfum | 1256–1270 | 20 | 6 | 26 |
| haj-01-17 | La compensation : quand, combien, comment | 1271–1275 | 19 | 6 | 25 |
| haj-01-18 | L'intimité du couple, et le pèlerinage à refaire | 1275–1279 | 13 | 14 | 27 |
| **Total** | | | **75** | **35** | **110** |

Lemmes du « ص » dans ces pages : 84.
**Sans « ص » :** 15-08, 15-14, 15-15, 15-23, 15-24, 15-27, 15-29, 15-31, 15-32, 16-05, 16-08, 16-10, 16-23, 16-25, 16-26, 17-01, 17-02, 17-08, 17-12, 17-15, 17-25, 18-07, 18-08, 18-11 à -15, 18-18, 18-20, 18-23 à -27. Leurs fiches s'appuieront sur al-Dardīr et al-Dasūqī, en le disant.

## Contrôle des titres arabes
Les 110 `titre_ar` ont été cherchés par outil dans six textes, sans voyelles ni espaces. **109 se trouvent entiers dans au moins deux textes** ; 17-08 n'est entier que chez ʿUlaysh et dans le Mukhtaṣar seul (les autres varient d'une lettre : n° 2469).
**Voyelles :** 106 titres se retrouvent à l'identique dans au moins un texte vocalisé. Les quatre autres (16-10, 16-11, 17-11, 17-24) ont été contrôlés par morceaux ; al-Dardīr discute lui-même les voyelles de « صلعا » (16-10).
**Titres français :** ils suivent le matn commenté d'al-Dardīr, lu en entier pour ces quatre parties. Le commentaire d'al-Ḥaṭṭāb et la glose d'al-Dasūqī seront lus fiche par fiche.
**Absents du matn imprimé d'al-Kharashī :** 16-14, 16-15, 16-20, 16-21, 16-24, 17-02, 18-03, 18-27 (à revoir dans son commentaire).

## Points à retenir pour les fiches (d'après al-Dardīr, à confirmer)
- 15-17 : entrer dans la litière est permis ; « لَا فِيهَا » est un avis faible.
- 15-21 : laver son vêtement pour un simple confort est interdit s'il peut contenir des poux.
- 16-24 : le reste de parfum en grande quantité demande une compensation même enlevé aussitôt (« عَلَى الْمُعْتَمَدِ »).
- 17-13 : le bain chaud ne demande une compensation que si l'on se frotte et enlève la crasse (« الْمُعْتَمَدُ »), contre la lettre de Khalīl.
- 17-19 : le temps d'une prière : pas de compensation (« الرَّاجِحُ »).
- 17-21 : meilleure bête : avis partagés sur le mouton ou la plus grande.
- 17-24 : la simple intention suffit pour que la bête suive la règle du hady (« وَالْمُعْتَمَدُ »).
- 15-29, 18-01 à -07 : sujets intimes : mots simples et pudiques. 18-17, 18-18 : contrainte : la femme n'est jamais en faute ; ton grave, pas de scène légère.
- 17-08, 17-10 : poux, tiques : règle à relier au respect de toute vie en état de pèlerinage seulement si un texte le dit.

## Anomalies n° 2448 à 2487
| N° | Segment | Constat | Retenu |
|---|---|---|---|
| 2448 | 15-08 | al-Mawwāq « وَلَا بِلَا عُذْرٍ » ; al-Kharashī « وَلَوْ بِلَا عُذْرٍ » | « وَإِنْ بِلَا عُذْرٍ » ; même sens |
| 2449 | 15-09 | Mukhtaṣar seul « وَاحْتِرَامٍ » (« respect ») ; al-Dardīr, al-Mawwāq « وَاسْتِثْفَارٍ » | « وَاحْتِزَامٍ أَوْ اسْتِثْفَارٍ », « se ceinturer ». **Le sens change** |
| 2450 | 15-16 | « ص » « أَوْ خِبَاءٍ » ; Mukhtaṣar seul « بنباء » | « بِبِنَاءٍ وَخِبَاءٍ » ; même sens |
| 2451 | 15-17 | al-Kharashī : sans « لَا فِيهَا » (« pas dedans ») | la phrase entière. **Le sens change** |
| 2452 | 15-18 | « ص » « بِعِصِيٍّ » (« des bâtons ») | « بِعَصًا » ; même sens |
| 2453 | 15-19 | « ص », al-Mawwāq « وَفَقْرٍ » (« besoin et pauvreté ») | « أَوْ فَقْرٍ », « ou ». **Le sens change** |
| 2454 | 15-20 | « ص » « وَإِبْدَالُهُ ثَوْبَهُ » | « وَإِبْدَالُ ثَوْبِهِ » ; même sens |
| 2455 | 15-21 | « ص », al-Mawwāq « إلَّا النَّجِسَ » | « إلَّا لِنَجَسٍ » ; même sens |
| 2456 | 15-22 | « ص », al-Mawwāq « وَرَبْطُ جُرْحِهِ » (« bander sa plaie ») | « وَبَطُّ جُرْحِهِ », « percer sa plaie » : la bander demande une compensation (15-27). **Le sens s'inverse** |
| 2457 | 15-25 | al-Mawwāq « مِنْطَقَتِهِ » | « مِنْطَقَةٍ » ; même sens |
| 2458 | 15-31 | al-Mawwāq « ذَهَبَتْ » (« l'argent est parti ») ; al-Kharashī « ذَهَبٍ » (« de l'or ») | « ذَهَبَ », « son propriétaire est parti ». **Le sens change** |
| 2459 | 15-32 | al-Mawwāq « وَلِلْمَرْأَةِ » | « وَلِمَرْأَةٍ » ; même sens |
| 2460 | 16-05 | al-Dardīr « تَبَرُّدٌ بِمَكَانٍ » (« se rafraîchir ») ; al-Mawwāq « فِيهِ طِيبٌ » | « وَمُكْثٌ بِمَكَانٍ », « rester ». **Le sens change** |
| 2461 | 16-07 | al-Kharashī, al-Mawwāq « وَتَجْفِيفُهُ » ; « ص » « وَتَجْفِيفُهَا » | « أَوْ تَجْفِيفُهُ » ; même sens |
| 2462 | 16-09 | al-Dardīr, Mukhtaṣar seul « مَرْأَةٍ » | « امْرَأَةٍ » ; même sens |
| 2463 | 16-13 | al-Kharashī « شَعْرِهِ » | « شَعْرٍ » ; même sens |
| 2464 | 16-14 | « ص », al-Mawwāq : sans « أَوْ لِغَيْرِ عِلَّةٍ » (« ou sans raison ») | la phrase entière. **Le sens change** |
| 2465 | 16-26 | ʿUlaysh « وَلَا تُخْلَقُ » (« n'est pas créée ») | « وَلَا تُخَلَّقُ », « n'est pas parfumée ». **Le sens change** |
| 2466 | 17-03 | « ص » « بِالصَّوْمِ » | « بِصَوْمٍ » ; même sens |
| 2467 | 17-04 | ʿUlaysh, Mukhtaṣar seul « الْمُلْتَقِي » (« celui qui rencontre ») | « الْمُلْقِي », « celui qui jette ». **Le sens change** |
| 2468 | 17-07 | ʿUlaysh « فِي الظُّفْرِ » | « وَفِي الظُّفُرِ » ; même sens |
| 2469 | 17-08 | al-Mawwāq « أَوْ طَرَحَهَا » ; al-Dardīr « وَقَمْلَةٍ » ; al-Kharashī : sans « وَطَرْحِهَا » | la phrase de ʿUlaysh ; même sens |
| 2470 | 17-09 | « ص » « الْمَحَاجِمِ » | « الْحِجَامَةِ » ; même sens |
| 2471 | 17-10 | Mukhtaṣar seul « رغوث » | « بُرْغُوثٍ » ; lettre tombée |
| 2472 | 17-11 | al-Kharashī « أَوْ قَتْلِ » ; al-Mawwāq « كَثِيرٍ » | « وَقَتْلِ قَمْلٍ كَثُرَ » ; même sens |
| 2473 | 17-12 | al-Mawwāq « إنْ كَثُرَتْ » (« si elles sont nombreuses ») | « إنْ كَبُرَتْ », « si elle est grande ». **Le sens change** |
| 2474 | 17-21 | al-Dardīr « نُسُكُ شَاةٍ » (il signale l'autre lecture) | « نُسُكٌ بِشَاةٍ » ; même sens |
| 2475 | 17-24 | al-Mawwāq « أَوْ بِمَكَانٍ » | « أَوْ مَكَانٍ » ; même sens |
| 2476 | 17-25 | al-Kharashī : sans « إنْ لَمْ يَبْلُغْ مُدَّيْنِ » | la phrase entière. **Le sens change** |
| 2477 | 18-02 | « ص » « وَأُفْسِدَ » | « وَأَفْسَدَ » ; même sens |
| 2478 | 18-04 | ʿUlaysh « وَإِنْ وَقَعَ » (« même si ») ; « ص », al-Kharashī, al-Mawwāq : sans ces mots | « إنْ وَقَعَ », « si cela arrive ». **Le sens change** |
| 2479 | 18-05 | al-Mawwāq : sans « أَوْ بَعْدَهُ » (« ou après ») | la phrase entière. **Le sens change** |
| 2480 | 18-08 | al-Kharashī « فَهُوَ بَاقٍ عَلَيْهِ » | « فَهُوَ عَلَيْهِ » ; même sens |
| 2481 | 18-09 | ʿUlaysh, Mukhtaṣar seul « ثَالِثِهِ » | « ثَالِثَةٍ » ; même sens |
| 2482 | 18-17 | ʿUlaysh, Mukhtaṣar seul « مُكْرَهَةٍ » | « مُكْرَهَتِهِ » ; même sens |
| 2483 | 18-18 | al-Kharashī, al-Mawwāq : sans « عَلَيْهِ » ; al-Kharashī : sans « كَالْمُتَقَدِّمِ » | la phrase entière ; même sens |
| 2484 | 18-21 | al-Kharashī « فَإِنْ تَعَدَّاهُ » | « وَإِنْ تَعَدَّاهُ » ; même sens |
| 2485 | 18-25 | al-Mawwāq « السَّلَالِيمُ » | « السَّلَالِمُ » ; même sens |
| 2486 | 18-27 | al-Mawwāq « فِي أَمْرِهِنَّ » | « فِي أُمُورِهِنَّ » ; même sens |
| 2487 | 15-01 | al-Kharashī « عَلَى امْرَأَةٍ » | « عَلَى الْمَرْأَةِ » ; même sens |

Dernier n° 2487 (n° 1717 annulé), soit 2 486 anomalies ; prochain n° = 2488. Non résolues : 68, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : plan-p5.js : OK. 439 segments pour haj-01, identifiants tous distincts, 18 parties.
- Site chargé dans un navigateur : 2 601 fiches, 2 234 termes, erreurs 0, anomalies 0, erreurs JS 0. Les parties nouvelles apparaissent au plan ; un segment sans fiche affiche le message prévu.

## Verdict
Parties 15 à 18 de haj-01 détaillées : 110 segments.

## Suite
Prochaine unité : 402 = haj-01-15-01 à -08 (gants, visage, vêtements d'homme, bague, tête couverte, épée). Sources : Mawāhib 569/1249–1251 ; al-Dardīr / al-Dasūqī 21604/604–605 ; al-Kharashī 91/698–700 ; al-Mawwāq 21611/1237 et suivantes ; ʿUlaysh 21614/823–826. Dernière bonne réponse des quiz : D (position 3).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 401)
```
Livre du pèlerinage : [████████████████░░░░] 78 % (234 pages sur 301) ; plan : 88 % (264 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -14 ✓ (329 fiches) | haj-01-15 à -18 : plan ✓ (0 fiche sur 110) | suite à détailler
Données : plan-p5.js v1.8 | manifeste.js v1.124 | glossaire-p4.js v1.33 | haj-01-p12.js v1.2
Quiz : A 2 606 | B 2 606 | C 2 606 | D 2 606 ; dernière réponse : D
Anomalies : dernier n° 2487 (n° 1717 annulé) ; prochain n° = 2488 ; alertes en attente : 8
Prochaine unité : 402 = haj-01-15-01 à -08
Textes attendus : aucun (lecture sur Shamela)
```
