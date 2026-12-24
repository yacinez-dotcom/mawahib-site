# Rapport de vérification — unité 252 (2026-12-24) : prière sur une tombe ou un absent, qui dirige la prière

**Unité :** fiches sal-01-21-92g, -93, -93b, -94, -95, -96, -96b, -96c (8 fiches), à la suite dans `sal-01-p51.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 250–252 (Shamela 569, pages 800–802), pour les fiches 93, 94, 95 et 96. Les quatre autres segments (92g, 93b, 96b, 96c) sont absents du « ص » : ils reposent sur al-Dardīr et les témoins.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 427–428 (Shamela 21604, pages 426–427).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/496–498) ;
- al-Mawwāq (21611/797, 799–802) ;
- ʿUlaysh (21614/514–518) ;
- at-Tawḍīḥ (14442/652, 662–663).

**Fichiers :**
- `data/lecons/sal/sal-01-p51.js` v51.2 (≈ 147 Ko) ;
- `data/glossaire-p3.js` v2.51 (6 termes : « صَلَاةُ الْغَائِبِ », « تَكْرَار », « وَصِيّ », « شَفَاعَة », « وَلِيُّ الْمَيِّتِ », « دُفْعَةً وَاحِدَةً ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.88, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite252\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les sept anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 58 fragments arabes cherchés, sans voyelles ni espaces, dans les pages des six ouvrages. 56 sont trouvés, dans le livre annoncé ; les deux autres, « أَنْ يُغِيظَهُ » (94) et « إلَيْهِ سُلْطَانُ الْحُكْمِ » (95), sont des lectures proposées, signalées en alerte (n° 1479 et 1480).
2. **Attributions** : corrections à la relecture :
   - 92g : l'avis d'al-ʿAdawī était classé « rājiḥ » ; il dit seulement « الظَّاهِرُ », ramené à « statut non précisé » ;
   - 95 : une phrase sur le calife qui dirigeait le vendredi n'avait pas d'appui dans ces pages ; retirée.
3. **Correction d'une fiche antérieure** : 92 (unité 251), le terme « وَلِيّ » s'affichait avec la définition du tuteur d'un enfant ; remplacé par « وَلِيُّ الْمَيِّتِ ».
4. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Mashhūr** : 93, pas de prière sur la tombe (at-Tawḍīḥ) ; 93b (ʿUlaysh, « هَذَا هُوَ الْمَشْهُورُ »).
   - **Shādh** : 93, Ibn al-Qaṣṣār d'après Mālik (at-Tawḍīḥ, al-Bayān).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun dans ces pages.
   - **Hukm** : `makruh` pour 93 et 93b ; `wajib` pour les autres. Pour 94 à 96b, il s'agit d'un droit de priorité, que le schéma ne prévoit pas ; al-ʿAdawī dit qu'il s'impose. C'est signalé en alerte.
5. **Divergences notables** :
   - 93 : la prière de l'absent : déconseillée (retenu), interdite ou permise.
   - 94 : un proche parent pieux face à l'homme désigné (al-Lakhmī).
   - 95 : quatre avis sur les délégués de l'autorité.
   - 96 : céder sa place malgré un autre parent ; pour Ibn al-Mājishūn, les témoins se contredisent.
   - 96c : les femmes prient ensemble ou l'une après l'autre ; chacune pour soi ou derrière l'une d'elles.
6. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire.
7. **Compréhension** : la règle pratique de chaque fiche se comprend seule. 95 est présentée comme une règle du droit classique ; le lien avec l'imam de mosquée est signalé comme venant de nous.

## Anomalies n° 1477 à 1483

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1477 | 92g | Al-Dardīr (21604/426) : « وَلُفَّ بِخِرْقَةٍ وُورِيَ ». | **Corrigé** d'après al-Kharashī et ʿUlaysh : « وَوُورِيَ ». |
| 1478 | 93 | Mawāhib (569/801) : « وَرُوِيَ: فَإِنَّهُ ». | **Corrigé** d'après al-Mawwāq : « وُورِيَ ». |
| 1479 | 94 | Mawāhib (569/801) : « أَرَادَ أَنْ يَقْبِضَهُ ». | **Corrigé** d'après al-Dasūqī et ʿUlaysh (« إغَاظَة ») : « يُغِيظَهُ » ; lecture proposée. |
| 1480 | 95 | Mawāhib (569/801) : « كَانَ وَلِيُّهُ سُلْطَانَ الْحُكْمِ ». | **Corrigé** d'après le sens : « إلَيْهِ » ; lecture proposée. |
| 1481 | 95 | Mawāhib (569/802) : phrase dans le désordre. | **Corrigé** d'après al-Mawwāq (21611/801). |
| 1482 | 95 | Mawāhib (569/802) : « الْأَمِيرِ الْمُؤْمِنِ ». | **Corrigé** d'après at-Tawḍīḥ : « الأمير ». |
| 1483 | 96c | « الْعَسَّال » (al-Mawwāq) ou « الْغَسَّال » (ʿUlaysh). | **Précisé** : rien ne permet de choisir ; il n'est pas nommé dans la fiche. |

Total : 1 483 ; prochain n° = 1484. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p51.js, glossaire-p3.js : OK.
- `verif.js` (glossaire et partie 51) : 1 927 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 733 | B 1 733 | C 1 733 | D 1 733.
  - Unité 252 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 251 était D) ; aucune position répétée de suite ; dernière réponse : C.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 681 fiches, erreurs 0, anomalies 0 ; rendu des 152 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 253 = sal-01-21-97, -98, -98b, -98c, -98d, -98e, -98f, -98g (8 fiches : le respect de la tombe, l'ouvrir, sa profondeur, les cas d'extrême nécessité). Sources : Mawāhib t. 2, à partir de la p. 252 (Shamela 569/802) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 428 (Shamela 21604/427) ; al-Kharashī à partir de 91/498 ; al-Mawwāq à partir de 21611/802 ; ʿUlaysh à partir de 21614/517 ; at-Tawḍīḥ 14442/664–665 et suite. À la suite dans `sal-01-p51.js`.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb), option (b) proposée le 2026-12-24.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 252)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 96c ✓ (152 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.88 | glossaire-p3.js v2.51 | sal-01-p51.js v51.2
Quiz : A 1 733 | B 1 733 | C 1 733 | D 1 733 ; dernière réponse : C
Anomalies : 1 483 ; prochain n° = 1484 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 253 = sal-01-21-97 à -98g (8 fiches), Mawāhib t. 2, à partir de la p. 252
Textes attendus : aucun (lecture sur Shamela)
```
