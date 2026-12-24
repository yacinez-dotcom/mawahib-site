# Rapport de vérification — unité 243 (2026-12-24) : les funérailles (composition du linceul, parfum, début du convoi)

**Unité :** fiches sal-01-21-51b, -52, -53, -54, -54b, -54c, -55, -56 (8 fiches), à la suite dans `sal-01-p49.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 225–227 (Shamela 569, pages 775–777). Les segments 51b, 54b et 54c sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 417–418 (Shamela 21604, pages 416–417).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/480–482) ;
- al-Mawwāq (21611/770–773) ;
- ʿUlaysh (21614/485–486) ;
- at-Tawḍīḥ (14442/636–638, 640–642).

**Fichiers :**
- `data/lecons/sal/sal-01-p49.js` v49.1 (≈ 86 Ko) ;
- `data/glossaire-p3.js` v2.42 (8 termes : « حَنُوط », « لِفَافَة », « قَمِيص », « عَذَبَة », « أُزْرَة », « مَرَاقّ », « مُعْتَدَّة », « تَشْيِيع ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.86, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite243\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les huit anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : les citations arabes des fiches ont été cherchées, sans voyelles ni espaces, dans les pages des six ouvrages ; toutes sont trouvées, et le livre annoncé est le bon, sauf les lectures proposées (n° 1410 à 1417).
2. **Attributions** : corrections à la relecture :
   - 54c : « envelopper » n'est dit que de la veuve (al-Kharashī) ; retiré de la règle pour le pèlerin ;
   - 56 : la raison de ne pas trotter ramenée au texte (« nuire au défunt et aux accompagnants »).
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Mashhūr** : 52, la chemise et le turban (at-Tawḍīḥ, par al-Dasūqī et ʿUlaysh).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun dans ces passages.
   - **Hukm** : `mandub` (51b à 54b, 55, 56), `haram` (54c, toucher le parfum : « فَلَا يَجُوزُ لَهُمَا »).
4. **Divergences notables** :
   - 52 : chemise et turban ; coudre ou non le linceul.
   - 53 : sept étoffes, le mieux (al-Dardīr) ou une possibilité (al-Ḥaṭṭāb, al-Bājī).
   - 54 : coton ou non sur les points de prosternation.
   - 54c : parfumer sans toucher, toujours (al-Dasūqī) ou faute d'autre personne (al-Kharashī).
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire (contrôle par script).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. En 55, l'exemple applique à la voiture ce que les textes disent d'une monture ; l'alerte le dit.

## Anomalies n° 1410 à 1417

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1410 | 53 | Al-ʿUmda (Mawāhib, 569/775) annonce cinq pièces pour l'homme et en nomme quatre. | **Précisé** : il manque le turban, d'après la liste d'al-Ḥaṭṭāb, même page. |
| 1411 | 52 | Al-Mawwāq (21611/770) : « طَرَفُهُ مُطَّرَفٌ ». | **Corrigé** d'après al-Kharashī et at-Tawḍīḥ : « مُطَرِّفٌ », nom propre. |
| 1412 | 52 | ʿUlaysh (21614/485) : « مِنْ فَوْقِ سُتْرَتِهِ ». | **Corrigé** par le sens : « سُرَّتِهِ ». |
| 1413 | 54 | Mawāhib (569/776) : « دَرِيرَةٌ ». | **Corrigé** par le sens, avec l'appui d'at-Tawḍīḥ (« فيها طيب ») : « ذَرِيرَةٌ ». |
| 1414 | 54 | Al-Dardīr (21604/417) : « وَعَكْسِ بَطْنِهِ », « وَتَحْتِ حُقِّهِ ». | **Corrigé** d'après al-Kharashī et ʿUlaysh : « عُكَنِ », « حَلْقِهِ ». |
| 1415 | 54 | ʿUlaysh (21614/486) : « وَرَقَبَتِهِ » parmi les points de prosternation. | **Corrigé** d'après al-Kharashī et al-Ḥaṭṭāb : « وَرُكْبَتَيْهِ ». |
| 1416 | 54c | Al-Dardīr (21604/417) : « إنْ غَسَّلَ الْمَيِّتَ مَحْرَمٌ ». | **Corrigé** d'après la même phrase et ʿUlaysh : « مُحْرِمٌ ». |
| 1417 | 56 | ʿUlaysh (21614/486) : « حَامِلًا لِلْمَيِّتِ أَوَّلًا ». | **Corrigé** d'après al-Dardīr et al-Kharashī : « أَوْ لَا ». |

Non repris : dans la liste des parfums d'al-Dasūqī (21604/416), « زَبَدٍ » et « شند », de lecture incertaine.

Total : 1 417 ; prochain n° = 1418. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p49.js, glossaire-p3.js : OK.
- `verif.js` : 1 885 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 661 | B 1 661 | C 1 661 | D 1 661.
  - Unité 243 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 242 était D) ; aucune position répétée de suite ; dernière réponse : B.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 609 fiches, erreurs 0, anomalies 0 ; rendu des 80 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 244 = sal-01-21-57, -58, -59, -59b, -60, -60b, -60c, -61 (8 fiches : la place de chacun dans le convoi, puis la prière sur le défunt). Sources : Mawāhib t. 2, p. 227–228 (Shamela 569/777–778) ; al-Dardīr / al-Dasūqī t. 1, p. 418 (Shamela 21604/417) ; al-Kharashī 91/482–483 ; al-Mawwāq 21611/773–775 ; ʿUlaysh 21614/486–488 ; at-Tawḍīḥ 14442/642–643 et suite. À la suite dans `sal-01-p49.js`.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 243)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 56 ✓ (80 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.86 | glossaire-p3.js v2.42 | sal-01-p49.js v49.1
Quiz : A 1 661 | B 1 661 | C 1 661 | D 1 661 ; dernière réponse : B
Anomalies : 1 417 ; prochain n° = 1418 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 244 = sal-01-21-57 à -61 (8 fiches), Mawāhib t. 2, p. 227 et suite ; al-Dardīr t. 1, p. 418
Textes attendus : aucun (lecture sur Shamela)
```
