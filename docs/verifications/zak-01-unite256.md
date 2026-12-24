# Rapport de vérification — unité 256 (2026-12-24) : la zakât du bétail, conditions et début des chameaux

**Unité :** fiches zak-01-01-01, -02, -02b, -03, -04, -05, -06, -07 (8 fiches), dans un nouveau fichier, `zak-01-p1.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 255–258 (Shamela 569, pages 805–808). Le segment 02b est absent du « ص » : il repose sur al-Dardīr et les témoins.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 430–433 (Shamela 21604, pages 429–432).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/501–504) ;
- al-Mawwāq (21611/808–813) ;
- ʿUlaysh (21614/525–528) ;
- at-Tawḍīḥ (14442/769–770).

**Fichiers :**
- `data/lecons/zak/zak-01-p1.js` v1.0 (nouveau, ≈ 49 Ko) ;
- `data/manifeste.js` v1.90 (ajout de ce fichier) ;
- `data/plan-p3.js` v1.8 (titre de 07 précisé) ;
- `data/glossaire-p3.js` v2.54 (16 termes : « زَكَاة », « النَّعَم », « مِلْك », « حَوْل », « مُودَع », « سَائِمَة », « مَعْلُوفَة », « عَامِلَة », « نِتَاج », « وَحْش », « فَائِدَةُ الْمَاشِيَةِ », « سَاعٍ », « ضَائِنَة », « وَقَص », « مَعْز », « بَعِير ») ;
- inchangé : le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite256\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les sept anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : 61 fragments arabes cherchés, sans voyelles ni espaces, dans les pages des six ouvrages. 60 sont trouvés, dans le livre annoncé ; le dernier, « فِي جَمِيعِ الْمَاشِيَةِ » (05), est une lecture proposée, signalée en alerte (n° 1517).
2. **Attributions et statuts** : corrections à la relecture :
   - 04 : « mashhūr » était attaché à la règle entière ; al-ʿAdawī ne le dit que pour le cas sans collecteur ; ramené à ce cas ;
   - 04, 06 : at-Tawḍīḥ n'est cité qu'à travers Mawāhib ; il ne figure plus parmi les témoins de ces fiches ;
   - 07 : le titre du plan disait « convient » ; al-Dasūqī dit que ce n'est pas permis au départ ; remplacé par « compte ».
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Mashhūr** : 03, jamais de zakât (al-Dasūqī).
   - **Rājiḥ** : 07, le chameau compte (Ibn ʿAbd as-Salām, « الْأَصَحُّ »).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 02 (la propriété, cause de la zakât), 03 (avis faible écarté), 05 (rien entre deux paliers), 06 (la région voisine), 07 (l'âge du chameau).
   - **Hukm** : `fard` (01), `wajib` (02, 02b, 04, 05, 06), `mubah` (03, « rien n'est dû » : alerte), `haram` (07, « غَيْرُ جَائِزٍ ابْتِدَاءً » : alerte).
4. **Divergences notables** :
   - 02b : bêtes nourries ou qui travaillent : zakât due dans l'école, non pour ash-Shāfiʿī ni Abū Ḥanīfa.
   - 03 : l'avis le plus répandu : jamais (al-Dasūqī), ou selon la mère (al-Jazūlī).
   - 04 : sans collecteur, un avis laisse à chaque acquisition sa propre année.
   - 07 : le chameau à la place du mouton : compte, ou non (al-Bājī, Ibn al-ʿArabī).
5. **Calculs** : les exemples et les quiz ont été recalculés : 18 chameaux, 3 moutons ; 19, 3 ; 20, 4 ; 40 + 90 = 130 têtes ; 50 + 80 = 130 têtes, 2 bêtes (à partir de 121) ; 32 bovins, un veau (de 30 à 39).
6. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire.
7. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1513 à 1519

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1513 | 01 | Mawāhib (569/805) : « وَعُلِمَ وُجُوبِهَا ». | **Corrigé** d'après la grammaire : « وَعِلْمُ وُجُوبِهَا » ; lecture proposée. |
| 1514 | 02b | Al-Dasūqī (21604/431) : négation manquante pour les bêtes qui travaillent. | **Corrigé** d'après al-Kharashī (91/502). |
| 1515 | 04 | Mawāhib (569/807) : « حَوْلِ الْأُمَّهَاتِ أَقَلَّ مِنْ نِصَابٍ ». | **Corrigé** d'après al-Dasūqī : « وَإِنْ كَانَتْ الْأُمَّهَاتُ أَقَلَّ ». |
| 1516 | 04 | Al-Dasūqī (21604/431) : « وَضُمِنَتْ الْفَائِدَةُ ». | **Corrigé** : « وَضُمَّتْ », dans tous les autres textes. |
| 1517 | 05 | Mawāhib (569/807) : « فِي جَمْعِ الْمَاشِيَةِ ». | **Corrigé** d'après le sens : « جَمِيعِ » ; lecture proposée. |
| 1518 | 07 | Al-ʿAdawī (91/503) : « عَنْ شَاتَيْنِ مَعَ أَنَّهُ يُجْزِئُ ». | **Corrigé** d'après al-Kharashī et al-Dasūqī : « لَا يُجْزِئُ ». |
| 1519 | 07 | Al-Dasūqī (21604/432) : « وَإِلَّا صَحَّ ». | **Corrigé** : « وَالْأَصَحُّ », dans tous les autres textes. |

Total : 1 519 ; prochain n° = 1520. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p1.js, manifeste.js, glossaire-p3.js, plan-p3.js : OK.
- `verif.js` (glossaire et zak-01-p1.js) : 1 953 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 756 | B 1 756 | C 1 756 | D 1 756.
  - Unité 256 (32 questions) : 8 par position ; première réponse : A (la dernière de l'unité 254 était C) ; aucune position répétée de suite ; dernière réponse : B.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 702 fiches, erreurs 0, anomalies 0 ; rendu des 8 fiches et de 14 fiches d'autres livres (les nouveaux termes du glossaire sont courants) : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 05 relue à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 257 = zak-01-01-07b, -08, -09, -09b, -10, -11, -12, -12b (8 fiches : les chameaux à partir de vingt-cinq). Sources : Mawāhib t. 2, p. 258–260 (Shamela 569/808–810) ; al-Dardīr / al-Dasūqī t. 1, p. 433–434 (Shamela 21604/432–433) ; al-Kharashī à partir de 91/504 ; al-Mawwāq à partir de 21611/812 ; ʿUlaysh à partir de 21614/528 ; at-Tawḍīḥ 14442/770–773. À la suite dans `zak-01-p1.js`.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb), avec un index de recherche par livre.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 256)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 : 01 à 07 ✓ (8 fiches sur 69)
Données : plan-p3.js v1.8 | manifeste.js v1.90 | glossaire-p3.js v2.54 | zak-01-p1.js v1.0
Quiz : A 1 756 | B 1 756 | C 1 756 | D 1 756 ; dernière réponse : B
Anomalies : 1 519 ; prochain n° = 1520 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 257 = zak-01-01-07b à -12b (8 fiches), Mawāhib t. 2, p. 258–260
Textes attendus : aucun (lecture sur Shamela)
```
