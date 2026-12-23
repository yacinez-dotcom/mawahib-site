# Rapport de vérification — unité 188 (2026-12-23) : sal-01-15-17 à -19b (celui qui attend des compagnons, l'entrée dans sa ville, l'ancien résident de La Mecque, la résidence et le lieu de l'épouse, le vent)

**Unité :** fiches sal-01-15-17, -17b, -18, -18b, -19 et -19b, dans une nouvelle partie `sal-01-p38.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 147–149 (Shamela 569, pages 697–699) : lemmes 17, 18 et 19 ; 17b, 18b et 19b sont absents du « ص » (18b est commenté sous le lemme 18).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 362–363 (Shamela 21604, pages 361–362).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/414–415) ;
- al-Mawwāq (21611/654–656) ;
- Mukhtaṣar seul (11355/56).

**Fichiers :**
- `data/lecons/sal/sal-01-p38.js` v38.0 (≈ 46 Ko), nouvelle partie ;
- `data/manifeste.js` v1.74 ;
- `data/glossaire-p3.js` v2.01, avec 8 termes ;
- inchangés : plan-p2.js v1.18, sal-01-p37.js v37.3 (figé), le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite188\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Cinq anomalies nouvelles (n° 1221 à 1225), corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 107 fragments arabes contrôlés par empreintes dans les pages citées. Premier passage : 3 manquants, dont le titre du bāb (attendu). Les deux autres, un « وَ » initial omis (17) et un mot collé au suivant dans Shamela (18b), ont été corrigés ; second passage : seul le titre du bāb manque.
2. **Attributions** :
   - 17 : al-Lakhmī, al-Mashaddālī (qui cite ar-Rawḍa), Mālik (al-Muwaṭṭaʾ, la Mudawwana) et Ibn Yūnus, par al-Ḥaṭṭāb ; Ibn Bashīr, par al-Mawwāq.
   - 18 : Mālik et Saḥnūn, par al-Lakhmī cité par al-Ḥaṭṭāb ; Ibn Ghāzī, par al-Ḥaṭṭāb.
   - 18b : Mālik (deux avis), Ibn al-Qāsim et Ibn Yūnus, par al-Ḥaṭṭāb ; Ibn al-Mawwāz, par Bn cité par al-Dasūqī.
   - 19 : Mālik et Ibn al-Mawwāz, par al-Mawwāq ; Ibn Ḥabīb et Ibn ʿArafa, par al-Ḥaṭṭāb.
   - 19b : Ibn Ghāzī, par al-Ḥaṭṭāb.
3. **Statuts** :
   - **mashhūr** : 18 (al-Ḥaṭṭāb : « عَلَى الْمَشْهُورِ », retour d'en deçà de la distance, vent compris).
   - **rājiḥ** : 18b (al-Ḥaṭṭāb : « عَلَى الْقَوْلِ الرَّاجِحِ الَّذِي رَجَعَ إلَيْهِ مَالِكٌ »).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 6 fiches ; en 18b, seulement pour le retour après avoir parcouru la distance (avant : non tranché).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 18, 18b, 19.
   - **Hukm** : `sunna` (le raccourcissement) ; nature `shart` en 17 et 17b, `autre` ensuite. Alerte « Qualification » dans les six fiches.
4. **Divergences notables** :
   - 18 : le retour visé par Khalīl (al-Ḥaṭṭāb contre al-Dasūqī) ; entrer en revenant ou en passant (contre al-Mawwāq et ʿAbq) ; le vent et l'usurpateur (Shb).
   - 18b : le retour avant d'avoir parcouru la distance (al-Dardīr contre al-Ḥaṭṭāb et Ṭfā) ; le résident visé (Bn).
   - 19 : la portée de « فَقَطْ » ; concordance sur la concubine (contre Bahrām).
   - 19b : répétition ou non (al-Mawwāq contre al-Dasūqī).
5. **Langue** : titres, titres arabes et matn identiques au plan v1.18 (6 sur 6). « رِيح » n'est pas mis en terme : le glossaire le définit au sens d'odeur.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1221 à 1225

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1221 | 18b | Mawāhib (569/698) : « وَأَشَارَ بِقَوْلِهِ لَمْ تَكُنْ » : les mots de Khalīl expliqués semblent tombés. | **Précisé** : passage non exploité ; alerte. |
| 1222 | 18b | Mawāhib (569/698), citation d'Ibn al-Ḥājib : « مِنْ الطَّوِيلِ غَيْرُنَا وَإِقَامَةٌ », altérée. | **Précisé** : passage non exploité ; alerte. |
| 1223 | 18b | Al-Dasūqī (21604/362) : « مُوجِبًا لِلْإِمَامِ », là où le sens demande l'obligation de prier en entier. | **Précisé** d'après la phrase et al-ʿAdawī (« وَيُتِمُّ ») ; alerte. |
| 1224 | 18b | Al-Kharashī (91/414) : « ثُمَّ خَرَجَ مِنْهَا سُكْنَاهَا ». | **Corrigé** d'après al-ʿAdawī : « ثُمَّ خَرَجَ مِنْهَا وَرَفَضَ سُكْنَاهَا » ; alerte. |
| 1225 | 18 | Al-Mawwāq (21611/655), phrase de Saḥnūn : un « et » semble tombé avant « إلَّا قَصَرَ ». | **Précisé** : la version d'al-Lakhmī, chez al-Ḥaṭṭāb, est suivie ; alerte. |

Total : 1 225 ; prochain n° = 1226. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p38.js, glossaire-p3.js, manifeste.js : OK.
- `verif.js` : 6 fiches, 1 740 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 316 | B 1 316 | C 1 316 | D 1 316.
  - Unité 188 (24 questions) : 6 par position ; première réponse : A (la dernière de l'unité 187 était C) ; aucune position répétée, jonctions comprises ; dernière réponse : B.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 276 fiches de règles, erreurs 0, anomalies 0 ; rendu des 24 fiches sal-01-15 faites : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
6 fiches `verifie`.

## Suite
Prochaine unité : 189 = fiches sal-01-15-20, -21, -21b, -21c, -21d et -22 (l'intention d'entrer, les quatre jours pleins, l'armée, l'usage, le séjour sans intention), à la suite dans `sal-01-p38.js`. Sources : Mawāhib t. 2, p. 149–150 (Shamela 569/699–700) ; al-Dardīr / al-Dasūqī t. 1, p. 363–364 (Shamela 21604/362–363) ; al-Kharashī 91/415–416 ; al-Mawwāq 21611/656 et suivantes. À reprendre en 21 : al-ʿAdawī (91/415), Saḥnūn et Ibn Ḥabīb sur celui qui décide de repartir après un séjour.

## ÉTAT DU PROJET — 2026-12-23 (fin de l'unité 188)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -14 ✓ | sal-01-15 : fiches 01 à 19b ✓ (73 segments)
Données : plan-p2.js v1.18 | manifeste.js v1.74 | glossaire-p3.js v2.01 | sal-01-p38.js v38.0 (≈ 46 Ko)
Quiz : A 1 316 | B 1 316 | C 1 316 | D 1 316 ; dernière réponse : B
Anomalies : 1 225 ; prochain n° = 1226 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 189 = sal-01-15-20 à -22, Mawāhib t. 2, p. 149–150 ; al-Dardīr t. 1, p. 363–364
Textes attendus : aucun (lecture sur Shamela)
```
