# Rapport de vérification — unité 244 (2026-12-24) : les funérailles (ordre du convoi, prière sur le défunt)

**Unité :** fiches sal-01-21-57, -58, -59, -59b, -60, -60b, -60c, -61 (8 fiches), à la suite dans `sal-01-p49.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 227–228 (Shamela 569, pages 777–778). Les segments 59b, 60b et 60c sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 418 (Shamela 21604, page 417).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/482–483) ;
- al-Mawwāq (21611/773–775) ;
- ʿUlaysh (21614/486–488) ;
- at-Tawḍīḥ (14442/642–643, 654–657).

**Fichiers :**
- `data/lecons/sal/sal-01-p49.js` v49.2 (≈ 130 Ko) ;
- `data/glossaire-p3.js` v2.43 (4 termes : « نَعْش », « قُبَّة », « رَفْعُ الْيَدَيْنِ », « الرَّوْضَة ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.86, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite244\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les cinq anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : les citations arabes des fiches ont été cherchées, sans voyelles ni espaces, dans les pages des six ouvrages ; toutes sont trouvées, et le livre annoncé est le bon, sauf la lecture proposée en 58 (n° 1418).
2. **Attributions** : corrections à la relecture :
   - 59 : la raison donnée contre les parures du brancard est de ʿUlaysh ; al-Dasūqī dit seulement « أَمْرٌ مُنْكَرٌ » ;
   - 60b : dans le hadith, les gens répétaient « il n'y a de dieu qu'Allah » (« بِالتَّهْلِيلِ ») ;
   - 60c : ʿUlaysh parle d'afficher son chagrin, et non de l'augmenter.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; en 60, le mot est chez al-Dasūqī.
   - **Mashhūr** : 57 (at-Tawḍīḥ), 59b (al-Dasūqī), 60 pour l'absence de récitation (Zarrūq), 61 pour la femme (al-Kharashī).
   - **Shādh** : 59b, ne lever les mains à aucun takbīr (at-Tawḍīḥ).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun ; en 61, sa conclusion sur celui qui se place devant l'imam est donnée en remarque.
   - **Hukm** : `mandub` pour les huit fiches.
4. **Divergences notables** :
   - 57 : devant ou derrière (jusqu'à six avis).
   - 59b : lever les mains au premier takbīr, à tous, à aucun.
   - 60 : louange après chaque takbīr (retenu) ou après le premier (aṭ-Ṭirāz, seul cité par al-Ḥaṭṭāb).
   - 61 : pour une femme, aux épaules ou au milieu.
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire, sauf « إِسْرَار » (60b), que le glossaire illustre par la iqāma.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. En 58, l'exemple applique à la voiture ce que les textes disent d'une monture ; l'alerte le dit.

## Anomalies n° 1418 à 1422

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1418 | 58 | Mawāhib (569/777) : « خَلْفَ الْمُشَاةِ، أَوْ يَتَقَدَّمُهُمْ وَلَا يَصْحَبُهُمْ ». | **Précisé** : la suite et les autres livres font attendre « وَلَا يَتَقَدَّمُهُمْ » ; lecture proposée, aucun témoin de cette phrase. |
| 1419 | 59 | « بِثَوْبٍ سَاذَجٍ » (al-Dasūqī, ʿUlaysh) ou « سَاجٍ » (al-Mawwāq, at-Tawḍīḥ). | **Précisé** : les deux lectures sont signalées ; la règle ne change pas. |
| 1420 | 59b | Al-Dardīr (21604/417) : « بِأُولًى التَّكْبِيرِ ». | **Corrigé** d'après al-Dasūqī et ʿUlaysh : « بِأُولَى ». |
| 1421 | 59b | Al-ʿAdawī (91/482) oppose au mashhūr un avis d'Ibn al-Qāsim qui lui est identique. | **Précisé** : sans doute l'avis « à aucun takbīr » ; l'attribution n'est pas reprise. |
| 1422 | 61 | Al-ʿAdawī (91/482) : « الطَّبَرَانِيُّ ». | **Corrigé** d'après al-Ḥaṭṭāb : aṭ-Ṭabarī. |

Total : 1 422 ; prochain n° = 1423. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p49.js, glossaire-p3.js : OK.
- `verif.js` : 1 889 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 669 | B 1 669 | C 1 669 | D 1 669.
  - Unité 244 (32 questions) : 8 par position ; première réponse : C (la dernière de l'unité 243 était B) ; aucune position répétée de suite ; dernière réponse : B.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 617 fiches, erreurs 0, anomalies 0 ; rendu des 88 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 245 = sal-01-21-61b, -62, -63, -64, -64b, -65, -66, -67 (8 fiches : la tombe, le repas, les condoléances, la mise en terre). Sources : Mawāhib t. 2, p. 228–234 (Shamela 569/778–784) ; al-Dardīr / al-Dasūqī t. 1, p. 418–419 (Shamela 21604/417–418) ; al-Kharashī à partir de 91/483 ; al-Mawwāq à partir de 21611/775 ; ʿUlaysh à partir de 21614/488. À la suite dans `sal-01-p49.js`, qui sera alors à figer (≈ 170 Ko).

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 244)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 61 ✓ (88 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.86 | glossaire-p3.js v2.43 | sal-01-p49.js v49.2
Quiz : A 1 669 | B 1 669 | C 1 669 | D 1 669 ; dernière réponse : B
Anomalies : 1 422 ; prochain n° = 1423 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 245 = sal-01-21-61b à -67 (8 fiches), Mawāhib t. 2, p. 228 et suite ; al-Dardīr t. 1, p. 418–419
Textes attendus : aucun (lecture sur Shamela)
```
