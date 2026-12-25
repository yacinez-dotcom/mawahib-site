# Rapport de vérification — unité 282 (2026-12-25) : versements employés au commerce, dates oubliées, versements mêlés à de l'argent nouveau ; synthèse et audit de fin de faṣl

**Unité :** fiches zak-01-04-13, -13b, -13c, -14, -14b, -14c (6 fiches) et fiche de synthèse zak-01-04-syn (tableau des 21 règles, quiz de 8 questions), à la suite dans `zak-01-p6.js`. **Le faṣl zak-01-04 (la zakât de l'argent prêté) est terminé.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 315–318 (Shamela 569, pages 865–868). Le segment 13c est sans « ص ». Synthèse : les 21 fiches du faṣl, aucun texte nouveau.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 469–472 (Shamela 21604, pages 468–471).
**Témoins :** al-Kharashī et al-ʿAdawī (91/547–549) ; al-Mawwāq (21611/890, 894–898) ; ʿUlaysh (21614/578–580).

**Fichiers :**
- `data/lecons/zak/zak-01-p6.js` v1.2 ;
- inchangés : le code, le plan, le manifeste, le glossaire (aucun terme nouveau).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite282\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit de fin de faṣl
- **Plan et fiches** : 21 segments, 21 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Termes identiques au glossaire (0 écart).
- **Renvois** : aucun vers une fiche absente. Cinq renvois mènent au faṣl précédent (fiches 01, 10, 11, 13, 13b) ; chacun le dit en toutes lettres.
- **Anomalies du faṣl** : n° 1636 à 1652, toutes signalées dans les fiches.
- **Alertes en attente** : les 8 restent ouvertes ; aucune ne vient de ce faṣl.
- **Statuts du faṣl** : `wajib` 21.
- **Quiz du faṣl** : 92 questions, aucune position de réponse répétée deux fois de suite.

## Contrôles
1. **Traçabilité** : 39 fragments arabes cherchés par empreintes dans les pages lues : 38 trouvés ; 1 est une lecture proposée (« هِيَ وَإِيَّاهُ », n° 1650). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Correction à la relecture** : 14c : voyelles d'une citation d'al-Ḥaṭṭāb remises comme dans l'édition.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les six fiches. En 13 et 13b, il diffère de la lettre de Khalīl, et la règle pratique suit le muʿtamad.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 13 et 13b (il suit Ibn ʿArafa).
   - **Hukm** : `wajib` 6.
4. **Divergences notables** :
   - 13, 13b : trois cas ou neuf ; Ibn Yūnus et Ibn ʿArafa ;
   - 13c : date du premier versement oubliée ;
   - 14 : Ibn al-Qāsim et Ashhab ;
   - 14b : vingt ou vingt-cinq.
5. **Calculs** relus : 20 + 1 = 21, + 19 = 40, au quarantième : 1 ; 15 + 15 = 30 ; 30 + 1 = 31 ; 12 + 9 = 21, 8 + 9 = 17 ; 13 + 8 = 21 ; 10 + 10 = 20 : 0,5 ; 5 + 10 = 15 ; 8 + 13 = 21, 4 + 13 = 17 ; 5 + 10 + 5 = 20 ; 5 + 5 = 10 : 0,25 ; 5 + 10 + 3 = 18 ; 6 + 9 + 7 = 22 ; 8 + 13 = 21 ; 11 + 10 = 21.
6. **Synthèse** : chaque réponse du quiz comparée à la règle pratique de la fiche citée.

## Anomalies n° 1649 à 1652

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1649 | 13 | Mawāhib (569/866) : « أَنَّ الرِّبْحَ بِقَدْرِ حُصُولِهِ ». | **Corrigé** d'après al-Dardīr (21604/469) et la suite de la page : « يُقَدَّرُ ». |
| 1650 | 14 | Mawāhib (569/867) : « وَلَمْ تَجْتَمِعْ هِيَ فَائِدَةً ». | **Précisé** : « هِيَ وَإِيَّاهُ », lecture proposée. |
| 1651 | 14 | ʿUlaysh (21614/580) : « الْمُتَّفَقِ قَبْلَ اسْتِفَادَتِهَا ». | **Corrigé** d'après al-Dardīr (21604/470) : « الْمُنْفَقِ ». |
| 1652 | 14c | Mawāhib (569/868) : « زَكَّى الْخَمْسِينَ ». | **Corrigé** d'après al-Dardīr et Ibn Yūnus (21611/898) : « الْخَمْسَتَيْنِ ». |

Total : 1 652 ; prochain n° = 1653. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p6.js : OK. `verif.js` : 2 039 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 937 | B 1 937 | C 1 937 | D 1 937. Unité 282 : 32 questions (synthèse comprise), 8 par position ; première réponse : C ; dernière : B ; aucune position répétée.
- Contrôle du site : 1 875 fiches, erreurs 0, anomalies 0 ; rendu des 185 pages de la zakât (181 fiches et 4 synthèses) : termes coupés 0, quiz en échec 0, erreurs JS 0. Synthèse relue à l'écran. (Voyelles d'une citation corrigées ensuite ; syntaxe et gabarit revérifiés.)

## Verdict
6 fiches `verifie`, synthèse faite. Faṣl zak-01-04 terminé.

## Suite
Prochaine unité : 283 = squelette du faṣl zak-01-05 (marchandises, argent confié, biens légués, effet des dettes). Source : Mawāhib t. 2, p. 318–334 (Shamela 569/868–884) ; al-Dardīr t. 1, p. 472–486 (21604/471–485) ; premier segment : « وَإِنَّمَا يُزَكَّى عَرْضٌ لَا زَكَاةَ فِي عَيْنِهِ ».
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 282)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 ✓ | zak-01-03 ✓ | zak-01-04 ✓ (21 fiches et synthèse) | zak-01-05 : squelette à faire
Données : plan-p3.js v1.13 | manifeste.js v1.95 | glossaire-p3.js v2.76 | zak-01-p1 à -p5 figés | zak-01-p6.js v1.2
Quiz : A 1 937 | B 1 937 | C 1 937 | D 1 937 ; dernière réponse : B
Anomalies : 1 652 ; prochain n° = 1653 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 283 = squelette de zak-01-05, Mawāhib t. 2, p. 318–334
Textes attendus : aucun (lecture sur Shamela)
```
