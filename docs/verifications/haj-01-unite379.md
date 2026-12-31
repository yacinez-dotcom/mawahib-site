# Rapport de vérification — unité 379 (2026-12-31) : squelette du livre du pèlerinage, parties 07 à 09

**Unité :** suite du bāb haj-01 : 58 segments, en trois parties, de « وَلِلْحَجِّ حُضُورُ جُزْءِ عَرَفَةَ » à « وَلِلسَّعْيِ شُرُوطُ الصَّلَاةِ ». La suite, à partir de « وَخُطْبَةٌ بَعْدَ ظُهْرِ السَّابِعِ », est à détailler. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 3, p. 91–117 (Shamela 569, pages 1200–1226).
**Croisement :** al-Sharḥ al-kabīr, t. 2, p. 36–43 (Shamela 21604, pages 586–593).
**Témoins :** al-Kharashī (91/674–684) ; al-Mawwāq (21611/1182–1209) ; ʿUlaysh (21614/776–795) ; Mukhtaṣar seul (11355/98–99).

**Fichiers :**
- `data/plan-p5.js` v1.6 (≈ 63 Ko) ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite379\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Squelette
| Partie | Contenu | Shamela 569 | Lemmes du « ص » | De plus par partage | Sans « ص » | Segments |
|---|---|---|---|---|---|---|
| haj-01-07 | Le quatrième pilier : être présent à ʿArafa | 1200–1207 | 7 | 1 | 0 | 8 |
| haj-01-08 | Entrer en état de pèlerinage avec soin, et dire « Me voici » | 1210–1216 | 13 | 1 | 5 | 19 |
| haj-01-09 | Les beaux gestes des tours, des trajets et de l'arrivée à La Mecque | 1216–1226 | 24 | 0 | 7 | 31 |
| **Total** | | | **44** | **2** | **12** | **58** |

**Sans « ص » :** 08-10, 08-14, 08-16, 08-17, 08-18 ; 09-03, 09-07, 09-11, 09-13, 09-24, 09-26, 09-29. Al-Ḥaṭṭāb ne les commente pas sous ce titre : leurs fiches s'appuieront sur al-Dardīr et al-Dasūqī, en le disant. Le lemme de 08-13 est coupé par un changement de page (1215–1216).

## Contrôle des titres arabes
Les 58 `titre_ar` ont été cherchés par outil dans six textes, sans voyelles ni espaces. **Chacun se trouve dans au moins deux textes.**

| Texte | Trouvés sur 58 |
|---|---|
| Matn d'al-Dardīr (mots entre parenthèses) | 56 |
| ʿUlaysh (matn en tête de page) | 54 |
| Mukhtaṣar seul | 52 |
| al-Mawwāq (mots entre parenthèses) | 51 |
| al-Kharashī (entre « ص » et « ش ») | 50 |
| « ص » de Mawāhib | 38 |

**Voyelles :** chaque titre se retrouve à l'identique dans au moins un des cinq textes vocalisés. Quatre titres (07-01, 08-14, 08-15, 08-17) ont été cherchés en morceaux ; pour 08-17, « وَفَائِتُ » seul a été trouvé ainsi vocalisé, et la suite « الْحَجِّ لِلْحَرَمِ » n'a été contrôlée que sans voyelles.

**Titres français :** ils suivent le matn commenté d'al-Dardīr, lu en entier pour ces trois parties. Le commentaire d'al-Ḥaṭṭāb et la glose d'al-Dasūqī seront lus fiche par fiche.

## Anomalies n° 2309 à 2339
| N° | Segment | Constat | Retenu |
|---|---|---|---|
| 2309 | 07-01 | « ص », al-Kharashī : « سَاعَةَ لَيْلَةِ النَّحْرِ » (« à l'heure de la nuit de la fête ») | « سَاعَةً لَيْلَةَ النَّحْرِ », « un moment, la nuit de la fête » (al-Dardīr, ʿUlaysh, al-Mawwāq) |
| 2310 | 07-03 | « ص » : « أَوْ أَخْطَأَ الْحَجَّ » (« il s'est trompé de pèlerinage ») | « الْجَمُّ », « tous les pèlerins » (les cinq autres). **Le sens change** |
| 2311 | 07-04 | « ص » : « لَا الْجَاهِلَ » ; al-Mawwāq : « لَا بِالْجَاهِلِ » | « لَا الْجَاهِلُ » ; même sens |
| 2312 | 07-05 | al-Kharashī : « كَبَطْنِ عَرَفَةَ » (« la vallée de ʿArafa ») | « عُرَنَةَ », « la vallée de ʿOurana ». **Le sens change** |
| 2313 | 07-06 | al-Kharashī : « يُكْرَهُ » | « بِكُرْهٍ » ; même sens |
| 2314 | 08-03 | « ص », al-Mawwāq : « بِذِي طُوًى » ; al-Kharashī : « بِطَوًى » | « بِطُوًى », nom du même lieu |
| 2315 | 08-07 | « ص », al-Mawwāq : « مُجْزِئٌ » | « مُجْزٍ » ; même sens |
| 2316 | 08-08 | « ص » : « يَحْرُمُ إذَا اسْتَوَى » (« c'est interdit quand il est monté ») ; « ص », al-Mawwāq : sans « الرَّاكِبُ » | « يُحْرِمُ الرَّاكِبُ », « le cavalier entre en état de pèlerinage ». **Le sens change** |
| 2317 | 08-10 | absent du « ص » ; ʿUlaysh : « لِغَيْرِ حَالٍّ », Mukhtaṣar seul : « لغير حال » (« pour autre qu'un état ») ; al-Mawwāq : « لِتَغْيِيرِ » | « لِتَغَيُّرِ حَالٍ », « quand l'état change ». **Le sens change** |
| 2318 | 08-13 | al-Kharashī : « تَرَكْت » ; al-Mawwāq : « أَوَّلُهُ » ; « ص » coupé par un changement de page | « تُرِكَتْ أَوَّلَهُ » ; même sens |
| 2319 | 08-14 | absent du « ص » ; al-Kharashī : « وَتَوَسَّطَ » | « وَتَوَسُّطٌ » ; même sens |
| 2320 | 08-15 | « ص » : seulement la fin, « بِرَوَاحِ » ; ʿUlaysh, Mukhtaṣar seul : « لِرَوَاجِ » (« pour le succès ») | « لِرَوَاحِ », « jusqu'au départ » (al-Dardīr, al-Kharashī, al-Mawwāq). **Le sens change** |
| 2321 | 08-17 | absent du « ص » ; al-Dardīr : « وَفَائِتَ » ; ʿUlaysh : « وَفَائِتِ » ; al-Mawwāq : « وَفَائِتُهُ الْحَجُّ » ; al-Kharashī : « الْحَجَّ » | « وَفَائِتُ الْحَجِّ » ; même sens |
| 2322 | 09-02 | « ص » : « وَالْإِقْدَامُ لِقَادِرٍ لَمْ يَعُدَّهُ » (« et l'audace, pour qui ne l'a pas comptée ») | « وَإِلَّا فَدَمٌ لِقَادِرٍ لَمْ يُعِدْهُ », « sinon, une bête ». **Le sens change** |
| 2323 | 09-05 | « ص » : « ثُمَّ عَوْدٌ وَوَضَعَهَا » (« puis un retour ») ; ʿUlaysh : « ثُمَّ عُودٌ » | « ثُمَّ عُودٍ وَوُضِعَا », « puis un bâton ». **Le sens change** |
| 2324 | 09-07 | absent du « ص » ; al-Kharashī : « وَرَمَلَ رَجُلٌ » (« un homme a pressé le pas ») | « وَرَمَلُ رَجُلٍ » ; même sens |
| 2325 | 09-08 | al-Kharashī : « حَمْلًا » ; Mukhtaṣar seul : « وصبييا » | « حُمِلَا » ; même sens |
| 2326 | 09-11 | absent du « ص » ; al-Kharashī : « وَرَقْيُهُ » ; al-Kharashī, al-Mawwāq : « كَمَرْأَةٍ » | « وَرُقِيُّهُ », « كَامْرَأَةٍ » ; même sens |
| 2327 | 09-12 | « ص » : sans « فَوْقَ الرَّمَلِ » | la phrase entière (les autres) |
| 2328 | 09-14 | « ص », al-Mawwāq : « أَوْ وُجُوبِهِمَا » | « وَوُجُوبِهِمَا » ; même sens |
| 2329 | 09-15 | al-Kharashī : « وَنَدْبًا » | « وَنُدِبَا », les deux rakʿas ; même sens |
| 2330 | 09-17 | al-Kharashī : « بِالْمُلْتَزِمِ » (« celui qui s'y tient ») | « بِالْمُلْتَزَمِ », nom du lieu. **Le sens change** |
| 2331 | 09-18 | ʿUlaysh, Mukhtaṣar seul : « الْحَجَرِ الْيَمَانِيِّ » (« la pierre yéménite ») | « الْحَجَرِ وَالْيَمَانِيِّ », « la Pierre et l'angle yéménite » : deux lieux. **Le sens change** |
| 2332 | 09-21 | al-Kharashī : « وَالْبَيْتُ » | « وَالْبَيْتِ », à la suite de « دُخُولُ » ; même sens |
| 2333 | 09-23 | « ص », al-Kharashī : « وَالْمَسْجِدُ » | « وَالْمَسْجِدِ » ; même sens |
| 2334 | 09-26 | absent du « ص » ; ʿUlaysh : « بِالْمَسْجِدِ », sans « وَ » | « وَبِالْمَسْجِدِ » : une recommandation de plus |
| 2335 | 09-27 | « ص » : « وَرَمَلَ مُحْرِمٌ مَنْ كَالتَّنْعِيمِ » (« un pèlerin a pressé le pas, celui qui… ») | « وَرَمَلُ مُحْرِمٍ مِنْ كَالتَّنْعِيمِ ». **Le sens change** |
| 2336 | 09-28 | Mukhtaṣar seul : « بالإضافة » (« par ajout ») ; « ص », al-Mawwāq, ʿUlaysh : « لِمُرَاهِقٍ » | « بِالْإِفَاضَةِ لِمُرَاهَقٍ », « pendant le grand tour ». **Le sens change** |
| 2337 | 09-29 | absent du « ص » ; al-Kharashī : « لَا تَطَوُّعَ وَوَدَاعَ » | « لَا تَطَوُّعٍ وَوَدَاعٍ », à la suite de « رَمَلُ » |
| 2338 | 09-30 | « ص », al-Kharashī : « وَنَقَلَهُ » (« il l'a emportée ») | « وَنَقْلُهُ », « et l'emporter » ; même sens |
| 2339 | 09-31 | al-Mawwāq : « شُرُوطٌ الصَّلَاةُ » | « شُرُوطُ الصَّلَاةِ » ; même sens |

Toutes sont résolues. Dernier n° 2339 (n° 1717 annulé), soit 2 338 anomalies ; prochain n° = 2340. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **Citer chaque anomalie dans l'alerte de sa fiche.**
- **Khalīl n'est pas toujours l'avis retenu.** D'après la lecture d'al-Dardīr, à confirmer fiche par fiche :
  - 07-01 : être à ʿArafa une partie de la journée est aussi obligatoire ; sinon, une bête (21604/587) ;
  - 07-01b : ne faire que passer suffit, mais coûte une bête (587) ;
  - 07-07 : la fatwa fait passer ʿArafa avant la prière (588) ;
  - 08-05, 08-06 : les deux rakʿas viennent avant de marquer la bête (589) ;
  - 08-09, 08-13 : la parole du pèlerin est obligatoire ; la sunna est de la dire aussitôt (589) ;
  - 09-01 : marcher est obligatoire, non une simple sunna (590) ;
  - 09-05 : on dit aussi « Dieu est le plus grand » avec le baiser (591) ;
  - 09-12 : accélérer à l'aller seulement (591) ;
  - 09-14 : obligatoires après des tours obligatoires, d'après l'avis le plus répandu (592).
- **09-20 à 09-24 :** lieux et portes de La Mecque d'autrefois : dire qu'ils ont pu changer, sans rien affirmer.

## Barre de progression (demande de l'utilisateur)
À partir de cette unité, chaque compte rendu donne une barre de progression du livre en cours. **Mesure :** pages de Mawāhib couvertes par des fiches terminées, sur le total du livre.
- Livre du pèlerinage : de 569/1015 (t. 2, p. 465) à 569/1316, où commence « بَابُ الذَّكَاةِ » (t. 3, p. 207), soit 301 pages.
- Fiches terminées jusqu'à 569/1200 : 185 pages sur 301, soit 61 %. Plan détaillé jusqu'à 569/1226 : 211 pages, soit 70 %.

## Contrôles techniques
- `node --check` : plan-p5.js : OK. 237 segments pour haj-01, identifiants tous distincts.
- `verif.js` (haj) : erreurs 0.
- Contrôle du site : 2 451 fiches chargées, erreurs 0, erreurs JS 0, aucune anomalie nouvelle ; les trois parties apparaissent dans le menu. Les pages des fiches n'ont pas été rendues de nouveau.
- Quiz inchangés : A 2 477 | B 2 477 | C 2 477 | D 2 477.

## Verdict
Parties 07 à 09 de haj-01 détaillées : 58 segments.

## Suite
Prochaine unité : 380 = fiches haj-01-07-01 à -07 (8 fiches), dans `haj-01-p7.js` (≈ 107 Ko). Sources : Mawāhib t. 3, p. 91–100 (569/1200–1209) ; al-Dardīr / al-Dasūqī t. 2, p. 36–38 (21604/586–588) ; al-Kharashī à partir de 91/674 ; al-Mawwāq à partir de 21611/1182 ; ʿUlaysh à partir de 21614/776.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 379)
```
Livre du pèlerinage : [████████████░░░░░░░░] 61 % (185 pages sur 301) ; plan jusqu'à 70 %
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -06 ✓ (179 fiches) | haj-01-07 à -09 : plan ✓ (0 fiche sur 58) | suite à détailler
Données : plan-p5.js v1.6 | manifeste.js v1.119 | glossaire-p4.js v1.21 | haj-01-p6.js v1.3 | haj-01-p7.js v1.2
Quiz : A 2 477 | B 2 477 | C 2 477 | D 2 477 ; dernière réponse : B
Anomalies : dernier n° 2339 (n° 1717 annulé) ; prochain n° = 2340 ; alertes en attente : 8
Prochaine unité : 380 = haj-01-07-01 à -07
Textes attendus : aucun (lecture sur Shamela)
```
