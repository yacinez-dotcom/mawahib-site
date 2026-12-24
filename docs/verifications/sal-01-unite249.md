# Rapport de vérification — unité 249 (2026-12-24) : les funérailles (suite des actes déconseillés)

**Unité :** fiches sal-01-21-84, -84b, -84c, -84d, -84e, -84f, -84g, -84h (8 fiches), à la suite dans `sal-01-p50.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 239–240 (Shamela 569, pages 789–790), pour la fiche 84. Les sept autres segments sont absents du « ص » : ils reposent sur al-Dardīr et les témoins.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 423–424 (Shamela 21604, pages 422–423).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/491–492) ;
- al-Mawwāq (21611/789–791) ;
- ʿUlaysh (21614/500–503) ;
- at-Tawḍīḥ (14442/639, 647–650, 666).

**Fichiers :**
- `data/lecons/sal/sal-01-p50.js` v50.3 (≈ 191 Ko, désormais figé) ;
- `data/glossaire-p3.js` v2.48 (3 termes : « سِقْط », « بِدْعِيّ », « كَبِيرَة ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.87, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite249\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les huit anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 52 fragments arabes cherchés, sans voyelles ni espaces, dans les pages des six ouvrages. 51 sont trouvés, dans le livre annoncé ; le dernier, « ابْنُ شِهَابٍ » (84c), est une lecture proposée, signalée en alerte (n° 1457).
2. **Attributions** : corrections à la relecture :
   - 84f : al-Dardīr compte l'imam parmi les personnes de mérite ; l'exemple, qui le faisait participer, a été corrigé ;
   - 84g : « on lavait le corps » n'est pas dans ces passages ; remplacé par ce qu'ils disent (on priait sur lui).
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Mashhūr** : 84 (at-Tawḍīḥ) ; 84g, l'imam ne prie pas (at-Tawḍīḥ).
   - **Shādh** : 84g, Ibn Nāfiʿ et Ibn ʿAbd al-Ḥakam (at-Tawḍīḥ).
   - **Rājiḥ** : 84g, mort avant la peine, al-Lakhmī (al-Dardīr).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 84, contre ce que laisse entendre ash-Shāmil.
   - **Hukm** : `makruh` pour 84, 84b, 84c, 84f, 84g, 84h ; `mubah` pour 84e ; 84d porte sur un effet de la vente, sans hukm propre (`mubah` par défaut, alerte).
4. **Divergences notables** :
   - 84 : une seule personne a prié : refaire est obligatoire (Ibn Rushd) ou recommandé (al-Lakhmī, retenu).
   - 84d : la tombe trouvée dans la maison : vente annulable (retenu) ou part du prix (ʿAbd al-Ḥaqq).
   - 84h : la soie : déconseillée (retenu), interdite, permise, ou permise aux femmes.
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire, sauf « عَيْب » (84d), que le glossaire définit pour le mariage.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. 84g est présentée comme une règle du droit classique, non comme une règle à appliquer soi-même.

## Anomalies n° 1455 à 1462

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1455 | 84 | Mawāhib (569/790) : « وَلَا تُكَرَّرُ تَكْرَارًا مَعَ مَا ذَكَرَهُ هُنَا ». | **Corrigé** d'après le sens : « تَكْرَارٌ ». |
| 1456 | 84 | Al-Kharashī (91/491) attribue à Ibn Rushd l'avis qui recommande. | **Corrigé** d'après al-ʿAdawī et al-Ḥaṭṭāb : al-Lakhmī. |
| 1457 | 84c | Al-Mawwāq (21611/790) : « قَالَ شِهَابٌ ». | **Précisé** : sans doute « ابْنُ شِهَابٍ » ; lecture proposée. |
| 1458 | 84d | Al-Kharashī (91/492) : « صَارَ ضَرُورَةً كَثِيرَةً ». | **Corrigé** d'après at-Tawḍīḥ : « ضَرَرُهُ كَثِيرًا ». |
| 1459 | 84d | Un même avis : Saḥnūn (al-Mawwāq) ou Ibn Saḥnūn (ʿUlaysh). | **Précisé** : la fiche suit al-Mawwāq et signale l'écart. |
| 1460 | 84g | Al-Mawwāq (21611/791) : « مُحَارَبٌ ». | **Corrigé** d'après ʿUlaysh : « مُحَارِبٌ ». |
| 1461 | 84g | ʿUlaysh (21614/502) : « لَا يُعَدُّ فِي انْتِقَامِهِ ». | **Corrigé** d'après at-Tawḍīḥ : « لَا بُعْدَ ». |
| 1462 | 84h | Al-Mawwāq (21611/791) : « إلَّا أَنْ يُوجَدَ غَيْرُهُ ». | **Corrigé** : négation perdue, d'après ʿUlaysh. |

Total : 1 462 ; prochain n° = 1463. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p50.js, glossaire-p3.js : OK.
- `verif.js` : 1 909 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 709 | B 1 709 | C 1 709 | D 1 709.
  - Unité 249 (32 questions) : 8 par position ; première réponse : A (la dernière de l'unité 248 était D) ; aucune position répétée de suite ; dernière réponse : A.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 657 fiches, erreurs 0, anomalies 0 ; rendu des 128 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 250 = sal-01-21-85, -86, -86b, -86c, -87, -88, -89, -90 (8 fiches : fin des actes déconseillés, la tombe, début du martyr). Sources : Mawāhib t. 2, à partir de la p. 240 (Shamela 569/790) ; al-Dardīr / al-Dasūqī t. 1, p. 424–425 (Shamela 21604/423–425) ; al-Kharashī à partir de 91/492 ; al-Mawwāq à partir de 21611/791 ; ʿUlaysh à partir de 21614/503 ; at-Tawḍīḥ 14442/642–645, 667. Dans une nouvelle partie, `sal-01-p51.js`, à ajouter au manifeste.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb), option (b) proposée le 2026-12-24.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 249)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 84h ✓ (128 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.87 | glossaire-p3.js v2.48 | sal-01-p50.js v50.3 (figé)
Quiz : A 1 709 | B 1 709 | C 1 709 | D 1 709 ; dernière réponse : A
Anomalies : 1 462 ; prochain n° = 1463 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 250 = sal-01-21-85 à -90 (8 fiches), Mawāhib t. 2, à partir de la p. 240 ; nouvelle partie sal-01-p51.js
Textes attendus : aucun (lecture sur Shamela)
```
