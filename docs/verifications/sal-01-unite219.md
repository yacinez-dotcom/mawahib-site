# Rapport de vérification — unité 219 (2026-12-24) : la prière des deux fêtes (ce qui est recommandé la nuit et le jour de la fête)

**Unité :** fiches sal-01-18-13 à -20 (8 fiches), à la suite dans `sal-01-p44.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 193–195 (Shamela 569, pages 743–745) : lemmes 13 à 20.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 398–399 (Shamela 21604, pages 397–398).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/455–456) ;
- al-Mawwāq (21611/721–723) ;
- ʿUlaysh (21614/452–453) ;
- at-Tawḍīḥ (14442/585).

**Fichiers :**
- `data/lecons/sal/sal-01-p44.js` v44.3 (≈ 158 Ko) ;
- `data/glossaire-p3.js` v2.27, avec 3 termes (إِحْيَاءُ اللَّيْلِ, الْمُصَلَّى, أُضْحِيَّة) ;
- inchangés : plan-p3.js v1.1, manifeste.js v1.81, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite219\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les quatre anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 57 fragments arabes contrôlés par empreintes, livre par livre.
   - 53 retrouvés dans les livres de l'unité.
   - 3 non retrouvés par l'outil et confirmés à la lecture : deux sont collés au mot suivant dans le texte en ligne (569/743 ; 21611/723), un est coupé par une parenthèse chez al-Dardīr (21604/397).
   - 1 est la lecture proposée au n° 1314.
2. **Attributions** : corrections à la relecture :
   - 14 : « pour le jour, non pour la prière » est rattaché à ʿUlaysh et al-Dasūqī ;
   - 14, 17 : une phrase et une question reformulées.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; en 13, il porte sur la recommandation, la durée étant discutée.
   - **Mashhūr** : 14, le lavage est recommandé (al-Ḥaṭṭāb, at-Tawḍīḥ, al-Kharashī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 15, le lavage n'est pas annulé si l'on ne part pas aussitôt ; 16, « même s'il ne prie pas » vaut aussi pour le lavage.
   - **Hukm** : `mandub` pour les huit fiches.
4. **Divergences notables** :
   - 13 : durée de la veillée : la plus grande partie de la nuit (Ibn al-Furāt), le dernier tiers (al-Dardīr), une heure, ou le ʿichâ' et le subh en groupe.
   - 14 : al-Lakhmī et Sanad préfèrent y voir une sunna ; al-Fākihānī dit que c'est l'avis répandu.
   - 19 : at-Tawḍīḥ note que la Mudawwana ne va pas jusqu'à recommander d'attendre pour manger.
5. **Langue** : titres, titres arabes et matn repris du plan par script (8 sur 8) ; termes identiques au glossaire (0 écart).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. En 13, la fiche dit que le hadith est faible, comme le rapporte al-Ḥaṭṭāb.

## Anomalies n° 1312 à 1315

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1312 | 15 | Al-Dasūqī (21604/397) et al-Mawwāq (21611/722) : « اتِّصَالَهُ بِالْغَدِ وَلِأَنَّهُ ». | **Corrigé** d'après Mawāhib (569/744) : « بِالْغُدُوِّ؛ لِأَنَّهُ ». |
| 1313 | 16 | ʿUlaysh (21614/452) : « وَالتَّطْبِيبِ ». | **Corrigé** d'après al-Dasūqī : « وَالتَّطَيُّبِ ». |
| 1314 | 20 | Al-Kharashī (91/456) : « ثُمَّ قَالَ الْمُؤَلِّفُ … وَلَكَانَ أَحْسَنَ ». | **Précisé** : le sens demande « لَوْ قَالَ … لَكَانَ أَحْسَنَ ». |
| 1315 | 19 | ʿUlaysh (21614/453) : « وَالْحَقُّ مَنْ لَا يُضَحَّى عَنْهُ يُضَحِّي ». | **Précisé** : sens donné par al-Dasūqī, « أَلْحَقُوا مَنْ لَا أُضْحِيَّةَ لَهُ بِمَنْ لَهُ أُضْحِيَّةٌ ». |

Total : 1 315 ; prochain n° = 1316. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p44.js, glossaire-p3.js : OK.
- `verif.js` : p44 (30 fiches, synthèse comprise), 1 837 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 517 | B 1 517 | C 1 517 | D 1 517.
  - Unité 219 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 218 était A) ; aucune position répétée ; dernière réponse : B.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 471 fiches de règles, erreurs 0, anomalies 0 ; rendu des 23 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 220 = sal-01-18-21, -21b, -22, -22b, -22c, -23, -23b, -23c (8 fiches : takbīr en chemin, lieu, manière de prier). Sources : Mawāhib t. 2, p. 195 (Shamela 569/745) ; al-Dardīr / al-Dasūqī t. 1, p. 399–400 (Shamela 21604/398–399) ; al-Kharashī à partir de 91/456 ; al-Mawwāq à partir de 21611/723 ; ʿUlaysh à partir de 21614/453 ; at-Tawḍīḥ 14442/583–586. Dans une nouvelle partie `sal-01-p45.js` (manifeste à mettre à jour) : `sal-01-p44.js` est figé à ≈ 158 Ko pour rester sous 200 Ko.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 219)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -17 ✓ | sal-01-18 : 01 à 20 ✓ (23 fiches sur 46)
Données : plan-p3.js v1.1 | manifeste.js v1.81 | glossaire-p3.js v2.27 | sal-01-p44.js v44.3 (≈ 158 Ko, figé)
Quiz : A 1 517 | B 1 517 | C 1 517 | D 1 517 ; dernière réponse : B
Anomalies : 1 315 ; prochain n° = 1316 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 220 = sal-01-18-21 à -23c (8 fiches), Mawāhib t. 2, p. 195 ; al-Dardīr t. 1, p. 399–400 ; nouvelle partie sal-01-p45.js
Textes attendus : aucun (lecture sur Shamela)
```
