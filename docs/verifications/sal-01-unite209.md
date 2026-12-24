# Rapport de vérification — unité 209 (2026-12-24) : sal-01-16-49b à -51b (les excuses pour manquer la prière du vendredi et la prière en groupe)

**Unité :** fiches sal-01-16-49b, -49c, -49d, -50, -50b, -50c, -51 et -51b, dans une nouvelle partie `sal-01-p43.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 183 (Shamela 569, page 733) : lemmes 50 et 51 ; les six autres segments sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 389–390 (Shamela 21604, pages 388–389).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/444–446) ;
- al-Mawwāq (21611/703–705) ;
- ʿUlaysh (21614/439–441) ;
- Ibn ʿArafa, al-Mukhtaṣar al-fiqhī (16968/381) ;
- al-Bukhārī, hadith 3990 (sunnah.com), pour le seul nom d'une personne (n° 1290).

**Fichiers :**
- `data/lecons/sal/sal-01-p43.js` v43.0 (≈ 41 Ko), nouveau ;
- `data/manifeste.js` v1.79 (p43 déclaré) ;
- `data/glossaire-p3.js` v2.19, avec 6 termes (وَحَل, تَمْرِيض, إِشْرَاف, خَوْف, مُعْسِر, قَوَد) ;
- inchangés : plan-p2.js v1.19, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite209\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Quatre anomalies nouvelles (n° 1289 à 1292) : trois corrigées, une précisée.

## Contrôles
1. **Traçabilité** : 53 fragments arabes contrôlés dans les pages citées ; aucun manquant. Ce contrôle porte sur les citations ; les paraphrases ont été relues sur les pages. Corrections faites à cette relecture : 50 (le conjoint suit la règle du proche ; « mourant » remplacé par « allait très mal »), 51 (l'avis sur la tenue convenable rendu à al-ʿAdawī).
2. **Attributions** :
   - 49b : Mālik, Ibn ʿArafa et Ibn Rushd, par al-Mawwāq.
   - 49c : Saḥnūn, par al-Dasūqī et al-Mawwāq ; Ibn Ḥabīb, Muṭarrif et Ibn Yūnus, par al-Mawwāq.
   - 49d : al-Lakhmī, par al-Mawwāq ; Ibn ʿArafa et Ibn al-Ḥājib, par al-Dasūqī.
   - 50 : Mālik, Ibn Rushd, Saḥnūn, Ibn Ḥabīb, Sanad et al-Māzarī, par al-Ḥaṭṭāb ; al-Madkhal, par al-Dasūqī.
   - 50b : al-Lakhmī, Ibn Bashīr et Ibn Rushd, par al-Mawwāq.
   - 50c : Ibn Rushd, al-Lakhmī et Saḥnūn, par al-Dasūqī ; Mālik, par al-Mawwāq et ʿUlaysh.
   - 51 : Bahrām et al-Bisāṭī, par al-Ḥaṭṭāb ; Ibn ʿĀshir et Muḥammad aṣ-Ṣaghīr, par al-Dasūqī ; al-Ujhūrī et ar-Rammāṣī, par al-ʿAdawī.
   - 51b : al-Ḥāwī, par al-Mawwāq.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; en 51, **non tranché** pour celui qui n'a qu'un vêtement humiliant (alerte non bloquante : la règle dit qu'il s'agit d'un avis).
   - En 50, le muʿtamad (al-Madkhal, par al-Dasūqī) **ne suit pas** al-Ḥaṭṭāb : s'occuper d'un mort est une excuse sans condition.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 50.
   - **Hukm** : `mubah` pour les huit (l'excuse permet de s'absenter, « الْمُبِيحَةِ لِلتَّخَلُّفِ »).
4. **Divergences notables** :
   - 49d : soigner un parent éloigné.
   - 50 : s'occuper d'un mort quand rien ne presse.
   - 51 : le vêtement humiliant.
5. **Langue** : titres, titres arabes et matn repris du plan v1.19 par script (8 sur 8).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1289 à 1292

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1289 | 50 | Mawāhib (569/733) : « سَعِيدِ بْنِ يَزِيدَ ». | **Corrigé** d'après al-ʿAdawī (91/445) et Ibn ʿArafa (16968/381) : Saʿīd ibn Zayd. |
| 1290 | 50 | Al-ʿAdawī (91/445) : « اسْتَصْرَخَ عُمَرُ ». | **Corrigé** d'après Mawāhib (569/733) et al-Bukhārī (3990) : Ibn ʿUmar. |
| 1291 | 50 | Al-Mawwāq (21611/705) et ʿUlaysh (21614/440, matn) : « إسْرَافُ قَرِيبٍ ». | **Corrigé** d'après l'explication de ʿUlaysh et tous les autres témoins : « إشْرَافُ ». |
| 1292 | 51 | Al-ʿAdawī (91/446) : « مِنْ أَنَّهُ يَجِبُ عَلَيْهِ حُضُورُ الْجُمُعَةِ » pour un avis donné comme contraire. | **Précisé** : lire « لَا يَجِبُ », d'après le sens de la phrase. |

Total : 1 292 ; prochain n° = 1293. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1274.

## Contrôles techniques
- `node --check` : sal-01-p43.js, glossaire-p3.js, manifeste.js : OK.
- `verif.js` (glossaires et p43) : 8 fiches, 1 813 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 458 | B 1 458 | C 1 458 | D 1 458.
  - Unité 209 (32 questions) : 8 par position ; première réponse : C (la dernière de l'unité 208 était B) ; aucune position répétée, jonctions comprises ; dernière réponse : C.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 416 fiches de règles, erreurs 0, anomalies 0 ; rendu des 91 fiches sal-01-16 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 210 = fiches sal-01-16-52, -53, -53b, -54 et -54b (l'ail, le vent la nuit, et ce qui n'est pas une excuse), puis la synthèse sal-01-16-syn : fin du faṣl de la prière du vendredi. Sources : Mawāhib t. 2, p. 183–185 (Shamela 569/733–735) ; al-Dardīr / al-Dasūqī t. 1, p. 390–391 (Shamela 21604/389–390) ; al-Kharashī 91/446–447 ; al-Mawwāq 21611/706 et suivantes ; ʿUlaysh 21614/441–442.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 209)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -15 ✓ | sal-01-16 : fiches 01 à 51b ✓ (91 sur 96)
Données : plan-p2.js v1.19 | manifeste.js v1.79 | glossaire-p3.js v2.19 | sal-01-p43.js v43.0 (≈ 41 Ko)
Quiz : A 1 458 | B 1 458 | C 1 458 | D 1 458 ; dernière réponse : C
Anomalies : 1 292 ; prochain n° = 1293 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1274)
Prochaine unité : 210 = sal-01-16-52 à -54b (5 fiches) et la synthèse du faṣl, Mawāhib t. 2, p. 183–185
Textes attendus : aucun (lecture sur Shamela)
```
