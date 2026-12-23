# Rapport de vérification — unité 193 (2026-12-23) : sal-01-15-34 à -34g (réunir le ẓuhr et le ʿaṣr en voyage)

**Unité :** fiches sal-01-15-34, -34b, -34c, -34d, -34e, -34f et -34g, à la suite dans `sal-01-p39.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 153–154 (Shamela 569, pages 703–704) : lemme 34 seul ; 34b à 34g sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 368–369 (Shamela 21604, pages 367–368).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/421–423) ;
- al-Mawwāq (21611/663–665) ;
- Mukhtaṣar seul (11355/57).

**Fichiers :**
- `data/lecons/sal/sal-01-p39.js` v39.1 (≈ 84 Ko) ;
- `data/glossaire-p3.js` v2.04, avec 5 termes ;
- inchangés : plan-p2.js v1.18, manifeste.js v1.75, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite193\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Quatre anomalies nouvelles (n° 1236 à 1239).

**Fiche déjà livrée complétée :** sal-01-15-33, une divergence ajoutée (arrivée de nuit après une absence courte ou longue ; al-Dasūqī contre ʿAbq, 21604/367).

## Contrôles
1. **Traçabilité** : 73 fragments arabes contrôlés par empreintes dans les pages citées (celui ajouté en fiche 33 compris) : tous retrouvés au premier passage. Ce contrôle porte sur les citations ; les paraphrases ont été rédigées d'après les pages lues.
2. **Attributions** :
   - 34 : Ibn ʿArafa, Ibn al-Ḥājib, Mālik et ʿAbd al-Wahhāb, par al-Mawwāq ; Ibn Rushd, par al-Dasūqī ; Ibn ʿĀt et Zarrūq, par al-Ḥaṭṭāb.
   - 34b : la Mudawwana, Ibn Ḥabīb et Abū ʿUmar, par al-Mawwāq.
   - 34c : Ibn ʿArafa et Mālik (Abū l-Faraj), par al-Mawwāq.
   - 34d : Ibn Bashīr et al-Lakhmī, par al-Mawwāq.
   - 34e : Ibn Maslama, par al-Kharashī et al-ʿAdawī ; Ibn Rushd, par al-ʿAdawī ; al-Lakhmī, par al-Dasūqī.
   - 34f : la Mudawwana, Ibn Ḥabīb et Ibn Yūnus, par al-Mawwāq.
   - 34g : Ashhab et al-Lakhmī, par al-Mawwāq.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour 6 fiches ; en 34b, la condition de hâte **n'est pas retenue** (al-Dardīr : « وَالْمَشْهُورُ الْأَوَّلُ »).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 34 (celui qui voyage à pied réunit lui aussi).
   - **Hukm** : `wajib` en 34d (premier cas seulement) ; `mubah` dans les autres. Alerte « Qualification » dans les sept fiches.
4. **Divergences notables** :
   - 34 : la réunion en mer ; le marcheur (al-Mawwāq ne cite que l'avis contraire).
   - 34d : arrêt après le jaunissement (Ibn Bashīr contre al-Lakhmī, suivi par Khalīl).
   - 34e : arrêt pendant le jaunissement (Ibn Maslama contre Ibn Rushd).
   - 34f : « le milieu du temps du ẓuhr » dans la Mudawwana.
5. **Langue** : titres, titres arabes et matn repris du plan v1.18 par script (7 sur 7).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1236 à 1239

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1236 | 34 | Mawāhib (569/704) : « فِي جَمْعِ الرَّاجِلِ وَرَاءَهُ بِخِلَافِ الرَّاكِبِ », mot altéré. | **Précisé** : le sens ne change pas ; alerte. |
| 1237 | 34b | Al-Mawwāq (21611/664) : « وَفِيهَا تَرْكُ الْجِدِّ » pour « شَرْطُ ». | **Corrigé** d'après les autres témoins ; alerte. |
| 1238 | 34e | Al-Mawwāq (21611/664) : « جَائِزٌ تَأْخِيرُهُ جُمُعَةً قَالَ ابْنُ مَسْلَمَةَ », altéré. | **Précisé** : avis pris chez al-Kharashī et al-ʿAdawī ; alerte. |
| 1239 | — | Al-Dasūqī (21604/368) : « لِآخِرِ إقَامَةِ الْأُولَى » pour « الْقَامَةِ ». | **Corrigé** d'après al-Dardīr ; passage non cité dans les fiches. |

Total : 1 239 ; prochain n° = 1240. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p39.js, glossaire-p3.js : OK.
- `verif.js` (glossaires et p39) : 14 fiches, 1 754 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 348 | B 1 348 | C 1 348 | D 1 348.
  - Unité 193 (28 questions) : 7 par position ; première réponse : C ; aucune position répétée, jonctions comprises ; dernière réponse : C.
  - Chaque fiche a une mise en situation. Les 28 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 308 fiches de règles, erreurs 0, anomalies 0 ; rendu des 56 fiches sal-01-15 faites : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 194 = fiches sal-01-15-35, -35b, -36, -37, -37b, -37c et -38 environ, à la suite dans `sal-01-p39.js`. Sources : Mawāhib t. 2, p. 154–156 (Shamela 569/704–706) ; al-Dardīr / al-Dasūqī t. 1, p. 369–370 (Shamela 21604/368–369).

## ÉTAT DU PROJET — 2026-12-23 (fin de l'unité 193)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -14 ✓ | sal-01-15 : fiches 01 à 34g ✓ (73 segments)
Données : plan-p2.js v1.18 | manifeste.js v1.75 | glossaire-p3.js v2.04 | sal-01-p39.js v39.1 (≈ 84 Ko)
Quiz : A 1 348 | B 1 348 | C 1 348 | D 1 348 ; dernière réponse : C
Anomalies : 1 239 ; prochain n° = 1240 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 194 = sal-01-15-35 à -38 environ, Mawāhib t. 2, p. 154–156 ; al-Dardīr t. 1, p. 369–370
Textes attendus : aucun (lecture sur Shamela)
```
