# Rapport de vérification — unité 192 (2026-12-23) : sal-01-15-29 à -33 (avertir l'imam, la fin de la prière du groupe, l'erreur sur l'imam, l'absence d'intention, le retour du voyageur)

**Unité :** fiches sal-01-15-29, -29b, -30, -31, -31b, -32 et -33, dans une nouvelle partie `sal-01-p39.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 152–153 (Shamela 569, pages 702–703) : lemmes 29 à 33 ; 29b et 31b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 366–368 (Shamela 21604, pages 365–367).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/419–421) ;
- al-Mawwāq (21611/662–663) ;
- Mukhtaṣar seul (11355/57).

**Fichiers :**
- `data/lecons/sal/sal-01-p39.js` v39.0 (≈ 41 Ko), nouvelle partie ;
- `data/manifeste.js` v1.75 ;
- `data/glossaire-p3.js` v2.03, avec 3 termes ;
- inchangés : plan-p2.js v1.18, sal-01-p38.js v38.3 (figé), le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite192\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Deux anomalies nouvelles (n° 1234 et 1235), précisée ou corrigée.

## Contrôles
1. **Traçabilité** : 72 fragments arabes contrôlés par empreintes dans les pages citées. Premier passage : 1 manquant (un « وَ » initial omis, fiche 29b), corrigé et retrouvé au second passage.
2. **Attributions** :
   - 29 : Mālik, par al-Mawwāq ; Saḥnūn, Ibn ʿĀshir et ʿAbq, par al-Dasūqī.
   - 29b : Ibn al-Qāsim, Mālik et Ibn al-Ḥājib, par al-Mawwāq.
   - 30 : Mālik, Saḥnūn et Ibn Rushd, par al-Mawwāq ; Ibn Rushd et al-Muqaddimāt, par al-Ḥaṭṭāb ; le shaykh Sālim, par al-ʿAdawī.
   - 31 : Ibn al-Qāsim, Ibn al-Mawwāz, Mālik et Ibn al-Furāt, par al-Ḥaṭṭāb ; Ibn Rushd, par al-Mawwāq.
   - 31b : Sanad et al-Lakhmī, par al-Dasūqī et al-Kharashī ; al-Māzarī, par al-Mawwāq.
   - 32 : Zarrūq, par al-Ḥaṭṭāb ; al-Bājī, par al-Mawwāq.
   - 33 : Mālik et Ibn Rushd, par al-Ḥaṭṭāb ; Ibn Shās, par al-Mawwāq.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour 6 fiches ; en 31b, **non tranché** (Khalīl : « تَرَدُّدٌ » ; al-Dardīr et al-Dasūqī ne retiennent pas d'avis).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 29 (suivre l'imam par erreur : comme la cinquième rakʿa), 31 (la nullité, conforme au principe de Mālik).
   - **Hukm** : `mandub` en 32 et 33 (« وَنُدِبَ ») ; `wajib` dans les autres fiches. Alerte « Qualification » dans les sept fiches.
4. **Divergences notables** :
   - 29 : ne pas avertir l'imam (Ibn ʿĀshir contre al-ʿAdawī).
   - 30 : rapport avec la fiche 23 (le shaykh Sālim ; réponse d'al-ʿAdawī).
   - 31 : la différence avec le résident, contestée par al-ʿAdawī.
   - 31b : ce que vise l'hésitation (al-Dardīr, ʿAbq, al-Kharashī).
5. **Langue** : titres, titres arabes et matn repris du plan v1.18 par script (7 sur 7).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. En 31b, elle dit que la question est discutée.

## Anomalies n° 1234 et 1235

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1234 | 32 | Al-Mawwāq (21611/663), al-Bājī : « التَّعْجِيلَ غَيْرَ الْيَسِيرِ مِنْ تَرْكِ التَّلَوُّمِ », peu clair. | **Précisé** : passage non exploité ; alerte. |
| 1235 | 33 | Mawāhib (569/703) : « أَنْ يُطْرَقَ الرَّجُلُ أَهْلَهُ », voyelle fautive. | **Corrigé** d'après al-Dasūqī (« أَنْ يَطْرُقَ ») ; alerte. |

Total : 1 235 ; prochain n° = 1236. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p39.js, manifeste.js, glossaire-p3.js : OK.
- `verif.js` (glossaires et p39) : 7 fiches, 1 749 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 341 | B 1 341 | C 1 341 | D 1 341.
  - Unité 192 (28 questions) : 7 par position ; première réponse : B (la dernière de l'unité 191 était D) ; aucune position répétée, jonctions comprises ; dernière réponse : A.
  - Chaque fiche a une mise en situation. Les 28 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 301 fiches de règles, erreurs 0, anomalies 0 ; rendu des 49 fiches sal-01-15 faites : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`.

## Suite
La partie du faṣl sur le raccourcissement est terminée ; la suite porte sur la réunion de deux prières. Prochaine unité : 193 = fiches sal-01-15-34, -34b, -34c, -34d, -34e, -34f et -34g (réunir ẓuhr et ʿaṣr en voyage), à la suite dans `sal-01-p39.js`. Sources : Mawāhib t. 2, p. 153 et suivantes (Shamela 569/703–704) ; al-Dardīr / al-Dasūqī t. 1, p. 368–369 (Shamela 21604/367–368) ; al-Kharashī 91/421–422 ; al-Mawwāq 21611/663–665.

## ÉTAT DU PROJET — 2026-12-23 (fin de l'unité 192)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -14 ✓ | sal-01-15 : fiches 01 à 33 ✓ (73 segments)
Données : plan-p2.js v1.18 | manifeste.js v1.75 | glossaire-p3.js v2.03 | sal-01-p39.js v39.0 (≈ 41 Ko)
Quiz : A 1 341 | B 1 341 | C 1 341 | D 1 341 ; dernière réponse : A
Anomalies : 1 235 ; prochain n° = 1236 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 193 = sal-01-15-34 à -34g, Mawāhib t. 2, p. 153 et suiv. ; al-Dardīr t. 1, p. 368–369
Textes attendus : aucun (lecture sur Shamela)
```
