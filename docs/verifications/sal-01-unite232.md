# Rapport de vérification — unité 232 (2026-12-24) : plan du faṣl sal-01-21 (les funérailles), première partie

**Unité :** squelette du faṣl sal-01-21 (« فَصْلٌ فِي وُجُوبِ غُسْلِ الْمَيِّتِ … »), première partie : 78 segments, du lavage au parfum du linceul. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 2, p. 207–227 (Shamela 569, pages 757–777).
**Croisement :** al-Sharḥ al-kabīr (matn et commentaire), t. 1, p. 407–418 (Shamela 21604, pages 406–417).
**Témoins :** al-Kharashī (91/467–481) ; al-Mawwāq (21611/746–772) ; ʿUlaysh (21614/467–486) ; Mukhtaṣar seul (11355/71–72).

**Fichiers :**
- `data/plan-p3.js` v1.5 (≈ 54 Ko) ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite232\` sur le PC. Rapports des unités 221 à 232 non enregistrés dans le Projet, qui est plein.

## Pourquoi deux parties
Le faṣl entier va de la p. 207 à la p. 254 (Shamela 569/757–804), jusqu'à « بَابٌ تَجِبُ زَكَاةُ النَّعَمِ » (569/805), exclu. Il compte 108 lemmes dans le « ص », selon `data/plan.js`. Le plan est donc fait en deux unités :
- **232 :** lemmes 1 à 59, jusqu'à « وَلَا يَتَوَلَّيَاهُ » ;
- **233 :** à partir de « وَمَشْيُ مُشَيِّعٍ » (569/777), jusqu'à la fin.

## Numérotation
Le socle n'accepte que deux chiffres pour la masʾala (`RE_ID_FICHE`, `js/socle.js`). Avec 108 lemmes, un numéro par lemme dépasserait 99. Aucun code n'est modifié : des lemmes voisins qui forment une même règle sont réunis.
- **Première partie :** 59 lemmes, 54 numéros. Réunis : 02, 17, 29, 47, 49. Découpé en deux : 35 et 35b.
- **Seconde partie :** 45 numéros disponibles (55 à 99) pour 49 lemmes ; au moins 4 réunions nécessaires.

## Squelette
- **Composition :** 54 numéros issus du « ص », 1 segment tiré d'un même lemme (35b) et 23 segments absents du « ص », pris dans le matn d'al-Dardīr.
- **Contenu :**
  - 01 à 17 : le lavage : statut, qui lave, ablution sèche ;
  - 18 à 25b : la prière sur le défunt ;
  - 26 à 29b : le linceul et les frais ;
  - 30 à 36 : le mourant et les premiers gestes ;
  - 37 à 46b : ce qui est recommandé pour le lavage ;
  - 47 à 54c : ce qui est recommandé pour le linceul.

## Contrôle des titres arabes
Chaque `titre_ar` a été cherché, sans voyelles ni espaces, dans les textes :

| Texte | Trouvés sur 78 | Écarts |
|---|---|---|
| ʿUlaysh (matn seul) | 77 | 39b (n° 1358) |
| Mukhtaṣar seul | 73 | 14 (faute de frappe), 24, 30 (faute de frappe), 39b, 49 (n° 1358 à 1360) |
| al-Kharashī | 64 | 14 titres cités en morceaux ou coupés par le commentaire |
| al-Mawwāq | 58 | 20 titres cités en morceaux, coupés ou non cités |
| « ص » de Mawāhib | 44 | segments absents, réunis ou complétés |
| Matn d'al-Dardīr | 22 | le commentaire est mêlé au matn ; relu en entier |

Les écarts de voyelles avec le « ص » sont notés en commentaire du plan. Chaque titre français a été rédigé d'après le commentaire d'al-Dardīr.

## Anomalies n° 1358 à 1361

| N° | Segment | Constat | Résultat |
|---|---|---|---|
| 1358 | 39b | ʿUlaysh (21614/482) et le Mukhtaṣar seul (11355/72) : « وَإِيثَارُهُ ». | **Corrigé** d'après al-Dardīr, al-Kharashī et al-Mawwāq : « وَإِيتَارُهُ », laver un nombre impair de fois. |
| 1359 | 49 | Mukhtaṣar seul (11355/72) : « ويقضى بالزائد ». | **Corrigé** : « وَلَا يُقْضَى », dans les cinq autres textes. |
| 1360 | 24 | Mukhtaṣar seul (11355/71) : « خفية ». | **Précisé** : « خَفِيفَةٌ » dans les autres textes ; al-Dardīr l'explique par « يُسِرُّهَا », dite à voix basse. |
| 1361 | 31 | Al-Dardīr (21604/413) : « تَقْلِيبُهُ ». | **Précisé** : « وَتَقْبِيلُهُ », tourner vers la qibla, dans les cinq autres textes. |

Total : 1 361 ; prochain n° = 1362. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **01 :** al-Dardīr et ʿUlaysh jugent l'obligation plus forte que la sunna.
- **08 :** droit classique de l'esclavage ; à traiter au passé, comme 05.
- **15 :** al-Dardīr **contredit** Khalīl : tresser les cheveux est recommandé. Al-Ḥaṭṭāb cite Ibn Rushd dans ce sens.
- **18 à 24 :** al-Dardīr ajoute un cinquième pilier : se tenir debout, sauf excuse.
- **22 :** la majorité ne demande pas d'invocation après le quatrième takbīr (al-Dardīr).
- **23, 23b :** refaire la prière sur la tombe est jugé faible par al-Dardīr ; dans le premier cas, on a même dit que l'on ne la refait pas du tout.
- **24 :** le pilier est le salut ; le dire à voix basse est recommandé (al-ʿAdawī).
- **31 :** sur le côté gauche avant le dos ? At-Tawḍīḥ, cité par al-Ḥaṭṭāb, l'ajoute ; Sanad non.
- **54 :** Khalīl met en garde contre l'introduction du coton dans le corps (al-Dardīr).

## Contrôles techniques
- `node --check` : plan-p3.js : OK.
- 78 identifiants, tous distincts ; le plan s'affiche sur le site ; erreurs du socle 0, anomalies 0, erreurs JS 0.
- Quiz inchangés.

## Verdict
Première partie du plan de sal-01-21 en place (78 segments).

## Suite
Prochaine unité : 233 = seconde partie du plan de sal-01-21 (convoi, enterrement, condoléances, visite des tombes, choses déconseillées, martyr). Sources : Mawāhib t. 2, p. 227–254 (Shamela 569/777–804) ; al-Dardīr t. 1, à partir de la p. 418 (Shamela 21604/417) ; ʿUlaysh à partir de 21614/486 ; al-Kharashī à partir de 91/481 ; al-Mawwāq à partir de 21611/772 ; Mukhtaṣar seul 11355/72–74. Numéros à partir de 55. Puis les fiches, à partir de l'unité 234, dans une nouvelle partie `sal-01-p47.js`.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 232)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : plan, 1re partie (78 segments), fiches à faire
Données : plan-p3.js v1.5 | manifeste.js v1.83 | glossaire-p3.js v2.32 | sal-01-p46.js v46.4 (figé)
Quiz : A 1 581 | B 1 581 | C 1 581 | D 1 581 ; dernière réponse : D
Anomalies : 1 361 ; prochain n° = 1362 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 233 = plan de sal-01-21, 2e partie, Mawāhib t. 2, p. 227–254
Textes attendus : aucun (lecture sur Shamela)
```
