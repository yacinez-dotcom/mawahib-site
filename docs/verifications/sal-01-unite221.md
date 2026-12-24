# Rapport de vérification — unité 221 (2026-12-24) : la prière des deux fêtes (les deux sermons ; celui qui n'y est pas tenu ou l'a manquée)

**Unité :** fiches sal-01-18-23d, -24, -24b, -24c, -25, -25b, -26 (7 fiches), à la suite dans `sal-01-p45.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 196–198 (Shamela 569, pages 746–748) : lemmes 24, 25 et 26 ; les quatre autres segments sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 400–401 (Shamela 21604, pages 399–400).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/458) ;
- al-Mawwāq (21611/725–728) ;
- ʿUlaysh (21614/455–456) ;
- at-Tawḍīḥ (14442/583–584).

**Fichiers :**
- `data/lecons/sal/sal-01-p45.js` v45.1 (≈ 78 Ko) ;
- `data/glossaire-p3.js` v2.28, avec 2 termes (اِسْتِمَاع, بَعْدِيَّة) et une définition corrigée ;
- `data/lecons/sal/sal-01-p44.js` v44.4 : une correction dans la fiche sal-01-18-02 (voir plus bas) ;
- inchangés : plan-p3.js v1.1, manifeste.js v1.82, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite221\` sur le PC (décision du 2026-12-13).

## Correction d'une fiche déjà livrée
La fiche sal-01-18-02 (unité 217) situait al-Mashʿar al-ḥarām « à Mouzdalifa ». Les textes lus pour cette unité ne le disent pas : ils parlent seulement de la halte du pèlerin le jour du sacrifice. La précision est retirée de l'explication, du glossaire et de la définition reprise dans la fiche sal-01-18-21b. La règle ne change pas.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les cinq anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 48 fragments arabes contrôlés par empreintes, livre par livre.
   - Ceux que l'outil n'a pas retrouvés tels quels ont été vérifiés à la lecture : mots collés ou précédés d'un « و » dans le texte en ligne, parenthèses d'al-Dardīr ; les autres sont les lectures proposées aux n° 1322, 1323 et 1325.
2. **Attributions** : corrections à la relecture :
   - 24 : la phrase d'al-Bājī est rendue plus fidèlement ;
   - 25b : « la seule parole demandée », absent des textes, supprimé ;
   - 26 : l'exception du pèlerin est ajoutée à la règle pratique.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches.
     - 24c : l'avis retenu est la sunna, non la recommandation de Khalīl (al-Dardīr).
     - 26 : prier seul (al-Dasūqī, ʿUlaysh : « الرَّاجِحُ »).
   - **Mashhūr** : 23d, l'imam s'assoit deux fois ; 25b, les fidèles disent le takbīr avec lui (at-Tawḍīḥ).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 24, sens de « comme le vendredi » ; 26, pas de seconde prière en groupe à la mosquée ou sur le lieu de la prière.
   - **Hukm** : `sunna` pour 24c ; `mandub` pour les autres.
4. **Divergences notables** :
   - 24 : le silence est-il recommandé ou obligatoire ? Al-ʿAdawī rapporte qu'un commentateur donne le second avis pour retenu.
   - 26 : ash-Shāmil admet la prière en groupe ; al-Dasūqī et ʿUlaysh tiennent l'inverse pour le plus fort.
5. **Langue** : titres, titres arabes et matn repris du plan par script (7 sur 7) ; termes identiques au glossaire (0 écart).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1322 à 1326

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1322 | 23d | Mawāhib (569/747) : « وَالْمُغِيرَةِ بْنِ حَبِيبٍ وَيَذْكُرُ ». | **Corrigé** : deux auteurs, al-Mughīra et Ibn Ḥabīb, d'après al-Dasūqī et at-Tawḍīḥ. |
| 1323 | 25b | ʿUlaysh (21614/455) : « فِي التَّحْلِيلِ ». | **Corrigé** d'après al-Kharashī : « التَّخْلِيل ». |
| 1324 | 26 | Mawāhib (569/747) : « وَالْأَصَحُّ أَنَّهُ لَا يَجُوزُ لَهُمْ جَمْعُهَا », suivi d'une citation d'ash-Shāmil qui dit le contraire. | **Précisé** : « لَا » semble de trop ; aucun avis d'al-Ḥaṭṭāb n'est tiré de cette phrase. |
| 1325 | 26 | ʿUlaysh (21614/456) : « لَا يُقِيمُهَا إلَّا جَمَاعَةً وَلَا فَذًّا ». | **Précisé** d'après al-Dasūqī : ni en groupe, ni seul. |
| 1326 | 26 | Al-Dasūqī (21604/399) : « لِمَنْ يُؤْمَرُ بِصَلَاةِ الْعِيدِ اسْتِنَانًا ». | **Précisé** : une négation manque ; al-Dasūqī le dit lui-même juste avant. |

Total : 1 326 ; prochain n° = 1327. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p44.js, sal-01-p45.js, glossaire-p3.js : OK.
- `verif.js` : p45 (15 fiches), 1 839 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 532 | B 1 532 | C 1 532 | D 1 532.
  - Unité 221 (28 questions) : 7 par position ; première réponse : B (la dernière de l'unité 220 était A) ; aucune position répétée ; dernière réponse : D.
  - Chaque fiche a une mise en situation. Les 28 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 486 fiches de règles, erreurs 0, anomalies 0 ; rendu des 38 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 222 = sal-01-18-27, -27b, -27c, -28, -28b, -28c, -29, -30 (8 fiches : le takbīr après les prières, et la fin du faṣl). Sources : Mawāhib t. 2, p. 198–199 (Shamela 569/748–749) ; al-Dardīr / al-Dasūqī t. 1, p. 401 et suite (Shamela 21604/400–401) ; al-Kharashī à partir de 91/458 ; al-Mawwāq à partir de 21611/728 ; ʿUlaysh à partir de 21614/456 ; at-Tawḍīḥ 14442/584 et 587–588. Puis unité 223 : synthèse du faṣl et audit de fin de faṣl.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 221)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -17 ✓ | sal-01-18 : 01 à 26 ✓ (38 fiches sur 46)
Données : plan-p3.js v1.1 | manifeste.js v1.82 | glossaire-p3.js v2.28 | sal-01-p44.js v44.4 | sal-01-p45.js v45.1 (≈ 78 Ko)
Quiz : A 1 532 | B 1 532 | C 1 532 | D 1 532 ; dernière réponse : D
Anomalies : 1 326 ; prochain n° = 1327 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 222 = sal-01-18-27 à -30 (8 fiches), Mawāhib t. 2, p. 198–199 ; puis 223 = synthèse et audit
Textes attendus : aucun (lecture sur Shamela)
```
