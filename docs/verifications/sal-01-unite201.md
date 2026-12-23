# Rapport de vérification — unité 201 (2026-12-24) : sal-01-16-13 à -18 (assister au sermon ; qui est tenu à la prière du vendredi)

**Unité :** fiches sal-01-16-13, -14, -15, -16, -16b, -17 et -18, dans une nouvelle partie `sal-01-p41.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 165–169 (Shamela 569, pages 715–719) : lemmes 13 à 18 (16b : même lemme que 16).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 379–381 (Shamela 21604, pages 378–380).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/432–434) ;
- al-Mawwāq (21611/681–684) ;
- ʿUlaysh (21614/422–424).

**Fichiers :**
- `data/lecons/sal/sal-01-p41.js` v41.0 (nouveau, ≈ 43 Ko) ; `sal-01-p40.js` v40.3 figé ;
- `data/manifeste.js` v1.77 (ajout de p41) ;
- `data/glossaire-p3.js` v2.11, avec 3 termes ;
- inchangés : plan-p2.js v1.19, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite201\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 6 alertes en attente (seuil : plus de 8). Quatre anomalies nouvelles (n° 1263 à 1266), précisées.

## Contrôles
1. **Traçabilité** : 60 fragments arabes contrôlés par empreintes dans les pages citées. Premier passage : 1 manquant (mot collé au précédent dans Shamela) ; citation raccourcie. Ce contrôle porte sur les citations ; les paraphrases ont été rédigées d'après les pages lues.
2. **Attributions** :
   - 13 : Ibn al-Qaṣṣār, ʿAbd al-Wahhāb, al-Lakhmī, Ibn Rushd, al-Bājī et ʿIyāḍ, par Ibn ʿArafa, cité par al-Ḥaṭṭāb ; Sanad, par al-Ḥaṭṭāb.
   - 14 : la Mudawwana, Ibn Ḥabīb, le Muwaṭṭaʾ, Sanad, al-Burzulī et al-Lakhmī, par al-Ḥaṭṭāb.
   - 15 : Ibn ʿArafa, Ibn al-ʿArabī, ʿAbd al-Wahhāb, al-Bājī et Sanad, par al-Ḥaṭṭāb ; al-Māzarī, par al-Kharashī ; Ibn al-Qaṣṣār, par al-Dasūqī.
   - 16 : Ibn ʿAbd al-Barr, Saḥnūn, Aṣbagh, Ibn al-Qāsim, Ibn Kināna et Ibn Rushd, par al-Ḥaṭṭāb.
   - 16b : Ibn Bashīr, par al-Mawwāq ; Ibn Rushd et al-Lakhmī, par al-Ḥaṭṭāb.
   - 17 : la Mudawwana, at-Tawḍīḥ, al-Jazūlī et Ibn Farḥūn, par al-Ḥaṭṭāb.
   - 18 : al-Bājī, Sanad, Ibn Bashīr, Ibn ʿArafa et Ibn ʿAbd as-Salām, par al-Ḥaṭṭāb.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour 13, 16, 16b et 17. Confirmé en partie pour 14 (le premier rang se tourne aussi, contre la lettre de Khalīl ; le degré reste discuté) et 18 (le retour est obligatoire ; ce qui le déclenche est discuté). **Non tranché** pour 15 : ni al-Dardīr ni al-Dasūqī ne désignent l'avis retenu ; alerte non bloquante, la conduite à tenir étant la même.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 13, 14, 17 et 18.
   - **Hukm** : `wajib` pour 13, 14, 15 et 18 ; `fard` pour 16, 16b et 17.
4. **Divergences notables** :
   - 13 : écouter le sermon, condition ou simple devoir.
   - 14 : obligation ou sunna.
   - 17 : celui qui se trouve dans la limite sans y habiter.
   - 18 : l'appel ou l'heure.
5. **Langue** : titres, titres arabes et matn repris du plan v1.19 par script (7 sur 7).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1263 à 1266

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1263 | 14 | L'exception du premier rang : Khalīl suit al-Lakhmī (al-Ḥaṭṭāb, al-Kharashī) ou Ibn al-Ḥājib (al-Dasūqī, ʿUlaysh). | **Précisé** ; alerte. |
| 1264 | 16b | Al-Mawwāq (21611/683) cite Ibn Bashīr, puis parle de « قَوْلَ ابْنِ رُشْدٍ » pour la même phrase. | **Précisé** ; alerte. |
| 1265 | 16b | Mawāhib (569/718) : « حَبَسَهُ كَرِيهٌ », sans doute le loueur de montures. | **Précisé** ; alerte. |
| 1266 | 17 | Mawāhib (569/718), phrase d'al-Jazūlī : premier cas incomplet. | **Précisé** d'après al-ʿAdawī (91/434). |

Total : 1 266 ; prochain n° = 1267. Non résolus : 48, dont 6 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261.

## Contrôles techniques
- `node --check` : sal-01-p41.js, glossaire-p3.js, manifeste.js : OK.
- `verif.js` (glossaires et p41) : 7 fiches, 1 777 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 396 | B 1 396 | C 1 396 | D 1 396.
  - Unité 201 (28 questions) : 7 par position ; première réponse : D (la dernière de l'unité 200 était C) ; aucune position répétée, jonctions comprises ; dernière réponse : D.
  - Chaque fiche a une mise en situation. Les 28 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 354 fiches de règles, erreurs 0, anomalies 0 ; rendu des 29 fiches sal-01-16 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 202 = fiches sal-01-16-18b, -18c, -19, -20, -20b, -21, -22 et -22b (fin des cas d'obligation ; les actes recommandés), à la suite dans `sal-01-p41.js`. Sources : Mawāhib t. 2, p. 169–171 (Shamela 569/719–721) ; al-Dardīr / al-Dasūqī t. 1, p. 381–382 (Shamela 21604/380–381) ; al-Kharashī 91/434 et suivantes ; al-Mawwāq 21611/684 et suivantes ; ʿUlaysh 21614/425 et suivantes.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 201)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -15 ✓ | sal-01-16 : fiches 01 à 18 ✓ (29 sur 96)
Données : plan-p2.js v1.19 | manifeste.js v1.77 | glossaire-p3.js v2.11 | sal-01-p41.js v41.0 (≈ 43 Ko)
Quiz : A 1 396 | B 1 396 | C 1 396 | D 1 396 ; dernière réponse : D
Anomalies : 1 266 ; prochain n° = 1267 ; alertes en attente : 6 (1132, 1146, 1182, 1184, 1193, 1261)
Prochaine unité : 202 = sal-01-16-18b à -22b (8 fiches), Mawāhib t. 2, p. 169–171 ; al-Dardīr t. 1, p. 381–382
Textes attendus : aucun (lecture sur Shamela)
```
