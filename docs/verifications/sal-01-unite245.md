# Rapport de vérification — unité 245 (2026-12-24) : les funérailles (la tombe, le repas, les condoléances, la mise en terre)

**Unité :** fiches sal-01-21-61b, -62, -63, -64, -64b, -65, -66, -67 (8 fiches), à la suite dans `sal-01-p49.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 228–234 (Shamela 569, pages 778–784). Les segments 61b et 64b sont absents du « ص » ; en 67, le « ص » ne porte que « وَسَدُّهُ بِلَبِنٍ ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 418–419 (Shamela 21604, pages 417–418).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/483–485) ;
- al-Mawwāq (21611/775–780) ;
- ʿUlaysh (21614/488–491) ;
- at-Tawḍīḥ (14442/627–628, 666–668).

**Fichiers :**
- `data/lecons/sal/sal-01-p49.js` v49.3 (≈ 182 Ko, désormais figé) ;
- `data/glossaire-p3.js` v2.44 (8 termes : « تَسْطِيح », « حَثْو », « نِيَاحَة », « تَعْزِيَة », « لَحْد », « الشَّقّ », « بِالْحَضْرَةِ », « قَرْمُود ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.86, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite245\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les huit anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 62 fragments arabes cherchés, sans voyelles ni espaces, dans les pages des six ouvrages. 61 sont trouvés, dans le livre annoncé ; le dernier, « ولا يسنم » (61b), est une lecture proposée, signalée en alerte (n° 1423).
2. **Attributions** : corrections à la relecture :
   - 62 : « ce n'est pas une faute » n'était dans aucun texte ; retiré ;
   - 65 : « أَشْرَفُ الْمَجَالِسِ » rendu par « la position la plus noble », et non « la direction » ;
   - 64 : les « trois choses » sont attribuées à Ibn Rushd (n° 1426).
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Rājiḥ** : 61b, la forme arrondie (al-ʿAdawī : « فَالرَّاجِحُ ») ; 64, « عَلَى الْأَصَحِّ » (Zarrūq) ; 66, « وَهُوَ الصَّوَابُ » (al-Dasūqī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 64 (condoléances à un non-musulman pour un parent musulman) ; 66 (la condition « pas d'altération » limitée au cimetière).
   - **Hukm** : `mandub` pour les huit fiches ; en 66, ʿUlaysh dit la correction obligatoire pour le lavage et la prière (divergence signalée).
4. **Divergences notables** :
   - 62 : Mālik ne connaissait pas les trois poignées de terre.
   - 64 : condoléances à un musulman pour un parent non musulman : non (Mālik), oui (Ibn Rushd).
   - 66 : lavage oublié : al-Ḥaṭṭāb s'arrête à la fin de l'enterrement ; al-Dardīr et al-Dasūqī, au risque d'altération. La règle suit ces derniers.
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire, sauf « تَدَارُك » (66), que le glossaire définit pour la prière. Le « عَقْر » du glossaire (chasse) n'est pas celui de la fiche 63 : l'alerte le dit.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1423 à 1430

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1423 | 61b | At-Tawḍīḥ (14442/667), citant al-Jallāb : « يسطح ولا يسند ». | **Précisé** : on attend « ولا يسنم » ; lecture proposée d'après le sens, sans témoin. |
| 1424 | 64 | Mawāhib (569/779) : « وَلَكِ أَجَلٌ مُسَمًّى ». | **Corrigé** d'après al-Mawwāq : « وَلِكُلِّ أَجَلٍ مُسَمًّى ». |
| 1425 | 64 | Mawāhib (569/780) : phrase prêtée à an-Nawawī, d'après al-Fākihānī. | **Précisé** : sans doute ath-Thawrī, d'après aṭ-Ṭirāz cité juste avant ; attribution non reprise. |
| 1426 | 64 | Al-Kharashī (91/483) attribue les « trois choses » à Ibn al-Qāsim. | **Corrigé** d'après al-Ḥaṭṭāb et al-Mawwāq : Ibn Rushd. |
| 1427 | 64 | Al-Dardīr (21604/418) : « وَإِلَّا مَخْشِيَّةَ الْفِتْنَةِ ». | **Corrigé** d'après al-Dasūqī et ʿUlaysh : « إلَّا ». |
| 1428 | 66 | ʿUlaysh (21614/490) : « بِأَنْ يُسَوَّى التُّرَابُ عَلَيْهِ ». | **Corrigé** : négation perdue, d'après al-Dardīr et al-Kharashī. |
| 1429 | 66 | Al-ʿAdawī (91/484), sur al-Ujhūrī : « أَنْ يُصَلَّى عَلَيْهِ ». | **Corrigé** : négation perdue, d'après la suite et al-Dasūqī. |
| 1430 | 67 | Mawāhib (569/784) : liste d'Ibn Ḥabīb sans la brique cuite ni la pierre. | **Précisé** : liste entière chez al-Mawwāq et at-Tawḍīḥ. |

Total : 1 430 ; prochain n° = 1431. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p49.js, glossaire-p3.js : OK.
- `verif.js` : 1 897 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 677 | B 1 677 | C 1 677 | D 1 677.
  - Unité 245 (32 questions) : 8 par position ; première réponse : C (la dernière de l'unité 244 était B) ; aucune position répétée de suite ; dernière réponse : A.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 625 fiches, erreurs 0, anomalies 0 ; rendu des 96 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 246 = sal-01-21-68 et suite (la terre plutôt que le cercueil, puis les actes permis). Sources : Mawāhib t. 2, à partir de la p. 234 (Shamela 569/784) ; al-Dardīr / al-Dasūqī t. 1, p. 419–420 (Shamela 21604/418–419) ; al-Kharashī à partir de 91/485 ; al-Mawwāq à partir de 21611/780 ; ʿUlaysh à partir de 21614/491 ; at-Tawḍīḥ 14442/667 pour la fiche 68. Dans une nouvelle partie, `sal-01-p50.js`, à ajouter au manifeste.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 245)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 67 ✓ (96 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.86 | glossaire-p3.js v2.44 | sal-01-p49.js v49.3 (figé)
Quiz : A 1 677 | B 1 677 | C 1 677 | D 1 677 ; dernière réponse : A
Anomalies : 1 430 ; prochain n° = 1431 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 246 = sal-01-21-68 et suite, Mawāhib t. 2, à partir de la p. 234 ; nouvelle partie sal-01-p50.js
Textes attendus : aucun (lecture sur Shamela)
```
