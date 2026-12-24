# Rapport de vérification — unité 220 (2026-12-24) : la prière des deux fêtes (takbīr en chemin, lieu, manière de prier)

**Unité :** fiches sal-01-18-21, -21b, -22, -22b, -22c, -23, -23b, -23c (8 fiches), dans une nouvelle partie, `sal-01-p45.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 195–196 (Shamela 569, pages 745–746) : lemmes 21, 22 et 23 ; les cinq autres segments sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 399–400 (Shamela 21604, pages 398–399).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/456–458) ;
- al-Mawwāq (21611/724–725) ;
- ʿUlaysh (21614/453–455) ;
- at-Tawḍīḥ (14442/579, 583, 584, 586, 587).

**Fichiers :**
- `data/lecons/sal/sal-01-p45.js` v45.0 (nouveau, ≈ 41 Ko) ;
- `data/manifeste.js` v1.82 (ajout de `sal-01-p45.js`) ;
- inchangés : plan-p3.js v1.1, glossaire-p3.js v2.27 (tous les termes étaient déjà définis), sal-01-p44.js v44.3, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite220\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les six anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 55 fragments arabes contrôlés par empreintes, livre par livre.
   - Ceux que l'outil n'a pas retrouvés tels quels ont été vérifiés à la lecture : mots collés dans le texte en ligne, parenthèses d'al-Dardīr, citations d'at-Tawḍīḥ (14442/579 et 583).
   - Une citation d'al-Dardīr (23) réunissait deux passages séparés : elle a été ramenée à ce que porte le texte.
2. **Attributions** : corrections à la relecture :
   - 23 : la réponse sur La Mecque est attribuée à al-Kharashī ; al-Dardīr donne seulement la raison ;
   - 23 : « hors des murs », absent des textes, remplacé par « sans construction ».
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches. En 21b et 22b, al-Dardīr et al-Dasūqī exposent deux avis sans trancher ; les fiches le disent.
   - **Mashhūr** : 23b, lever les mains au premier takbīr seulement (at-Tawḍīḥ).
   - **Rājiḥ** : 21b, « هُوَ الْأَوْلَى », jugement d'Ibn ʿAbd al-Salām ; signalé dans la fiche.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun dans ces passages.
   - **Hukm** : `mandub` pour les huit fiches.
4. **Divergences notables** :
   - 22c : pour les autres que l'imam, al-Dardīr dit « permis » ; al-Dasūqī, d'après al-ʿAdawī, « recommandé, mais moins fortement ».
   - 23 : la chaire en plein air : refusée par al-Madkhal et ash-Shāmil, admise par Ibn Bashīr.
   - 23c : sourates moyennes (al-Dasūqī, ʿUlaysh) ou courtes (al-Kharashī).
5. **Langue** : titres, titres arabes et matn repris du plan par script (8 sur 8) ; termes identiques au glossaire (0 écart).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1316 à 1321

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1316 | 21 | Al-Dasūqī (21604/398) : « أَنَّ التَّكْبِيرَ فِي الطَّرِيقِ بِدْعَةٌ ». | **Précisé** : il s'agit du takbīr dit en groupe ; al-ʿAdawī (91/456) le dit clairement. |
| 1317 | 21b | Mawāhib (569/745) : « اللَّخْمِيُّ عَنْهُمَا ». | **Corrigé** d'après al-Dasūqī et ʿUlaysh : « لِلَّخْمِيِّ عَنْهَا ». |
| 1318 | 21b | ʿUlaysh (21614/454) : « لِابْنِ سَلَمَةَ ». | **Corrigé** d'après Mawāhib et al-Dasūqī : « لِابْنِ مَسْلَمَةَ ». |
| 1319 | 22c | Al-Dasūqī (21604/398) : « وَقَدْ فَعَلَهُ عُمَرُ ». | **Corrigé** d'après al-Kharashī et al-Mawwāq : « ابْنُ عُمَرَ ». |
| 1320 | 23c | L'édition d'al-Dasūqī (21604/399) renvoie « سَبِّحْ » à al-Ḥadīd. | **Corrigé** : al-Aʿlā, d'après ʿUlaysh et al-Kharashī. |
| 1321 | 23b | Al-Dardīr (21604/399) : « تَكْبِيرُهُ الْإِحْرَامِ ». | **Corrigé** d'après al-Dasūqī et ʿUlaysh : « تَكْبِيرَةُ الْإِحْرَامِ ». |

Total : 1 321 ; prochain n° = 1322. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p45.js, manifeste.js : OK.
- `verif.js` : p45 (8 fiches), 1 837 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 525 | B 1 525 | C 1 525 | D 1 525.
  - Unité 220 (32 questions) : 8 par position ; première réponse : C (la dernière de l'unité 219 était B) ; aucune position répétée ; dernière réponse : A.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 479 fiches de règles, erreurs 0, anomalies 0 ; rendu des 31 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0. La nouvelle partie est bien chargée par le manifeste.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 221 = sal-01-18-23d, -24, -24b, -24c, -25, -25b, -26 (7 fiches : les deux sermons, et celui qui a manqué la prière). Sources : Mawāhib t. 2, à partir de la p. 196 (Shamela 569/746–748) ; al-Dardīr / al-Dasūqī t. 1, p. 400–401 (Shamela 21604/399–400) ; al-Kharashī à partir de 91/458 ; al-Mawwāq à partir de 21611/725 ; ʿUlaysh à partir de 21614/455 ; at-Tawḍīḥ 14442/583–584. À la suite dans `sal-01-p45.js`. Puis unité 222 : -27 à -30 (8 fiches), et la synthèse du faṣl.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 220)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -17 ✓ | sal-01-18 : 01 à 23c ✓ (31 fiches sur 46)
Données : plan-p3.js v1.1 | manifeste.js v1.82 | glossaire-p3.js v2.27 | sal-01-p45.js v45.0 (≈ 41 Ko)
Quiz : A 1 525 | B 1 525 | C 1 525 | D 1 525 ; dernière réponse : A
Anomalies : 1 321 ; prochain n° = 1322 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 221 = sal-01-18-23d à -26 (7 fiches), Mawāhib t. 2, à partir de la p. 196 ; al-Dardīr t. 1, p. 400–401
Textes attendus : aucun (lecture sur Shamela)
```
