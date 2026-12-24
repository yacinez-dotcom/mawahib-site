# Rapport de vérification — unité 248 (2026-12-24) : les funérailles (début des actes déconseillés)

**Unité :** fiches sal-01-21-80, -80b, -80c, -81, -81b, -81c, -82, -83 (8 fiches), à la suite dans `sal-01-p50.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 238–239 (Shamela 569, pages 788–789). Les segments 80b, 80c, 81b et 81c sont absents du « ص » ; en 80, il est abrégé.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 422–423 (Shamela 21604, pages 421–422).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/490–491) ;
- al-Mawwāq (21611/786–789) ;
- ʿUlaysh (21614/496–500) ;
- at-Tawḍīḥ (14442/630, 642–643, 668–669).

**Fichiers :**
- `data/lecons/sal/sal-01-p50.js` v50.2 (≈ 144 Ko) ;
- `data/glossaire-p3.js` v2.47 (2 termes : « صِيَاح », « إِذْن ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.87, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite248\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les neuf anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 64 fragments arabes cherchés, sans voyelles ni espaces, dans les pages des six ouvrages ; tous sont trouvés, dans le livre annoncé.
2. **Attributions** : corrections à la relecture :
   - 81 : l'encens est « recommandé » (« مُسْتَحَبٌّ », al-Kharashī) à la mort et pendant le lavage, et non seulement permis ;
   - 81 : al-ʿAdawī et al-Mawwāq ne citent pas le même hadith sur Yā-Sīn ; l'alerte a été reformulée ;
   - 82 : une phrase sur le contact avec le défunt, sans appui dans les textes, a été retirée.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; en 81, al-Dardīr joint à la règle de Mālik la position des savants tardifs, et la fiche donne les deux.
   - **Rājiḥ** : 80b, « عَلَى الْأَوْجَهِ » (al-Dardīr).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun ; en 82, son lien entre les deux versions de Mālik est donné dans l'explication.
   - **Hukm** : `makruh` pour sept fiches ; `mandub` pour 80b.
4. **Divergences notables** :
   - 80b : mettre les restes dans le linceul : recommandé (retenu) ou obligatoire (al-Kharashī, al-Ujhūrī).
   - 81 : récitation du Coran près du mourant et sur la tombe.
   - 81b et 76 : les cris, « déconseillés » ici, « interdits » plus haut ; al-Dardīr préfère le second.
   - 83 : prière sur le défunt à la mosquée : déconseillée (retenu), permise (version des Médinois, al-Lakhmī).
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1446 à 1454

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1446 | 80 | Al-Kharashī (91/490) déconseille aussi « نَقْيُ وَسَخِهَا ». | **Précisé** : al-Madkhal, al-Bājī et Aṣbagh demandent ce nettoyage ; la fiche les suit. |
| 1447 | 80b | ʿUlaysh (21614/496) : « كَنَفِهِ ». | **Corrigé** d'après al-Ḥaṭṭāb : « كَفَنِهِ ». |
| 1448 | 80c | ʿUlaysh (21614/497) : « فِي ضَوَامِرِهِ ». | **Précisé** : mot obscur, sans témoin ; non repris. |
| 1449 | 81 | Al-Mawwāq (21611/787) : « كَتَحْمِيرِ الدَّارِ ». | **Corrigé** : « كَتَجْمِيرِ ». |
| 1450 | 81 | ʿUlaysh (21614/497) : « لَيْسَتْ الْقَارَّةُ ». | **Corrigé** d'après al-Mawwāq : « الْقِرَاءَةُ ». |
| 1451 | 81 | ʿUlaysh (21614/498) : « ابْنُ أَبِي حَمْزَةَ ». | **Corrigé** d'après al-Dasūqī et al-ʿAdawī : « جَمْرَةَ ». |
| 1452 | 81 | Mawāhib (569/788) : « فَلَا يَنْبَغِي إعْمَالُهَا ». | **Corrigé** d'après al-ʿAdawī et ʿUlaysh : « إهْمَالُهَا » ; le sens s'inverse. |
| 1453 | 81c | Al-Mawwāq (21611/788) : « أَوْ بِلَا أَذَانٍ ». | **Corrigé** : « إذْنٍ ». |
| 1454 | 83 | Mawāhib (569/789) : « سَهْلِ بْنِ بَيْضَاءَ ». | **Corrigé** d'après at-Tawḍīḥ et al-ʿAdawī : « سُهَيْل ». |

Total : 1 454 ; prochain n° = 1455. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p50.js, glossaire-p3.js : OK.
- `verif.js` : 1 906 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 701 | B 1 701 | C 1 701 | D 1 701.
  - Unité 248 (32 questions) : 8 par position ; première réponse : C (la dernière de l'unité 247 était B) ; aucune position répétée de suite ; dernière réponse : D.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 649 fiches, erreurs 0, anomalies 0 ; rendu des 120 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 249 = sal-01-21-84, -84b, -84c, -84d, -84e, -84f, -84g, -84h (8 fiches : suite des actes déconseillés). Sources : Mawāhib t. 2, p. 239–240 (Shamela 569/789–790) ; al-Dardīr / al-Dasūqī t. 1, p. 423–424 (Shamela 21604/422–423) ; al-Kharashī à partir de 91/491 ; al-Mawwāq à partir de 21611/789 ; ʿUlaysh à partir de 21614/500 ; at-Tawḍīḥ 14442/639, 644–650, 666. À la suite dans `sal-01-p50.js`, qui sera alors à figer (≈ 190 Ko).

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 248)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 83 ✓ (120 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.87 | glossaire-p3.js v2.47 | sal-01-p50.js v50.2
Quiz : A 1 701 | B 1 701 | C 1 701 | D 1 701 ; dernière réponse : D
Anomalies : 1 454 ; prochain n° = 1455 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 249 = sal-01-21-84 à -84h (8 fiches), Mawāhib t. 2, p. 239–240 ; al-Dardīr t. 1, p. 423–424
Textes attendus : aucun (lecture sur Shamela)
```
