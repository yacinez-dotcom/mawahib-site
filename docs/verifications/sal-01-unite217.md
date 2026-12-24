# Rapport de vérification — unité 217 (2026-12-24) : la prière des deux fêtes (statut, personnes concernées, heure, takbīr)

**Unité :** fiches sal-01-18-01, -02, -02b, -03, -04, -05, -06, -06b, à la suite dans `sal-01-p44.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 189–192 (Shamela 569, pages 739–742) : lemmes 01 à 06 ; 02b et 06b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 396–397 (Shamela 21604, pages 395–396).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/452–454) ;
- al-Mawwāq (21611/716–719) ;
- ʿUlaysh (21614/447–450) ;
- at-Tawḍīḥ (14442/579), pour le n° 1307.

**Fichiers :**
- `data/lecons/sal/sal-01-p44.js` v44.1 (≈ 78 Ko) ;
- `data/glossaire-p3.js` v2.25, avec 4 termes (سُنَّةُ عَيْنٍ, الْمَشْعَرُ الْحَرَامُ, الصَّلَاةُ جَامِعَةٌ, تَحَرٍّ) ;
- inchangés : plan-p3.js v1.1, manifeste.js v1.81, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite217\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les trois anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 61 fragments arabes contrôlés par empreintes, livre par livre. 60 retrouvés dans les livres de l'unité ; « وَمَذْهَبُنَا لَا يُنَادِي … » retrouvé dans at-Tawḍīḥ (14442/579).
2. **Attributions** : chaque citation se trouve dans le livre auquel la fiche l'attribue. Corrections à la relecture :
   - 02 : la réponse sur le voyage du matin de la fête est donnée comme transmise par Ibn al-Qāsim ; le passage ne nomme pas celui qui répond ;
   - 04 et 06 : deux phrases rendues plus proches des sources.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches. En 05, il **ne suit pas** al-Ḥaṭṭāb.
   - **Mashhūr** : 01, sunna pour chacun (Ibn Rushd, al-Dasūqī, al-Kharashī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 02, 04 et 05.
   - **Hukm** : `sunna` pour 01, 02, 02b, 04 et 05 ; `makruh` pour 03 ; `mandub` pour 06 et 06b.
4. **Divergences notables** :
   - 05 : derrière un imam ḥanafite, al-Ḥaṭṭāb et al-Kharashī font retarder les takbīr de la seconde rakʿa ; al-Dardīr, al-Dasūqī et ʿUlaysh, non.
   - 03 : al-Kharashī permet l'annonce en s'appuyant sur un hadith ; al-Dasūqī et ʿUlaysh répondent qu'il ne concerne que l'éclipse.
5. **Langue** : titres, titres arabes et matn repris du plan par script (8 sur 8) ; termes identiques au glossaire (0 écart).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1307 à 1309

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1307 | 03 | Mawāhib (569/741) attribue à at-Tawḍīḥ, ash-Shāmil et al-Jazūlī l'annonce « يُنَادِي الصَّلَاةُ جَامِعَةٌ ». | **Corrigé** : la négation manque. At-Tawḍīḥ (14442/579) : « وَمَذْهَبُنَا لَا يُنَادِي » ; al-Dasūqī va dans le même sens. |
| 1308 | 02 | Mawāhib (569/740), citant Ashhab : « أَنْ يُطَوِّلَ الْعِيدَ فِي جَمَاعَةٍ ». | **Précisé** : le sens demande « أَنْ يُصَلُّوا » ; la suite du texte, al-Dasūqī et ʿUlaysh le confirment. |
| 1309 | 05 | Mawāhib (569/741) : les ḥanafites disent ces takbīr « بَعْدَ الرُّكُوعِ ». | **Corrigé** d'après al-Dasūqī : « بَعْدَ الْقِرَاءَةِ وَقَبْلَ الرُّكُوعِ ». |

Total : 1 309 ; prochain n° = 1310. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p44.js, glossaire-p3.js : OK.
- `verif.js` : p44 (15 fiches, synthèse comprise), 1 833 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 502 | B 1 502 | C 1 502 | D 1 502.
  - Unité 217 (32 questions) : 8 par position ; première réponse : A (la dernière de l'unité 215 était C) ; aucune position répétée ; dernière réponse : D.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 456 fiches de règles, erreurs 0, anomalies 0 ; rendu des 8 fiches : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 218 = sal-01-18-07, -08, -09, -10, -11, -12 et -12b (7 fiches : takbīr oubliés, retardataire). Sources : Mawāhib t. 2, p. 192–193 (Shamela 569/742–743) ; al-Dardīr / al-Dasūqī t. 1, p. 397–398 (Shamela 21604/396–397) ; al-Kharashī 91/454–455 ; al-Mawwāq 21611/719–721 ; ʿUlaysh 21614/450–451 ; at-Tawḍīḥ 14442/580–582. À la suite dans `sal-01-p44.js`.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 217)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -17 ✓ | sal-01-18 : 01 à 06b ✓ (8 fiches sur 46)
Données : plan-p3.js v1.1 | manifeste.js v1.81 | glossaire-p3.js v2.25 | sal-01-p44.js v44.1 (≈ 78 Ko)
Quiz : A 1 502 | B 1 502 | C 1 502 | D 1 502 ; dernière réponse : D
Anomalies : 1 309 ; prochain n° = 1310 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 218 = sal-01-18-07 à -12b (7 fiches), Mawāhib t. 2, p. 192–193 ; al-Dardīr t. 1, p. 397–398
Textes attendus : aucun (lecture sur Shamela)
```
