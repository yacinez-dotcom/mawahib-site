# Rapport de vérification — unité 261 (2026-12-25) : les troupeaux mis en commun

**Unité :** fiches zak-01-01-30, -31, -32, -33, -34, -35, -36, -37 (8 fiches), à la suite dans `zak-01-p2.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 266–268 (Shamela 569, pages 816–818).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 439–440 (Shamela 21604, pages 438–439).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/510–511) ;
- al-Mawwāq (21611/825–828) ;
- ʿUlaysh (21614/538–539) ;
- at-Tawḍīḥ (14442/795–801).

**Fichiers :**
- `data/lecons/zak/zak-01-p2.js` v1.1 (≈ 82 Ko) ;
- `data/glossaire-p3.js` v2.59 (3 termes : « خُلْطَة », « خَلِيط », « فَحْل ») ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite261\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les quatre anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : 54 fragments arabes cherchés par programme dans les pages lues. 52 sont trouvés ; les deux autres, « بِنَقِيضِ » (31) et « بَعْدَ زَكَاتِهَا » (34), sont des lectures proposées, signalées en alerte (n° 1539 et 1542). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Exemples de notre part**, signalés en alerte : 30 (le loup), 37 (le point d'eau).
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; 36 : al-Dasūqī emploie le mot même, « عَلَى الْمُعْتَمَدِ ».
   - **Mashhūr** : 31, la fuite se prouve par les signes et la date ; 32, un seul remplit la condition : il paie seul.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 37, « pour s'aider » vaut pour les cinq choses.
   - **Hukm** : `wajib` pour les huit ; nature `shart` de 31 à 37.
4. **Divergences notables** :
   - 31, 34 : à partir de quand une réunion est trop proche de l'échéance : de moins d'un mois à deux mois.
   - 33 : faut-il réunir le minimum, ou seulement le posséder (avis retenu).
   - 35 : trois choses, deux, ou le berger seul.
   - 36 : plusieurs bergers pour un petit troupeau.
5. **Calculs** relus : 3 × 40 = 120, une bête ; 36 + 36 = 72 chameaux, une chamelle de quatre ans (de 61 à 75) ; 101 + 101 = 202, trois bêtes ; 100 + 100 = 200, deux bêtes.
6. **Langue** : titres et matn repris du plan par script. Termes identiques au glossaire.
7. **Compréhension** : la règle pratique de chaque fiche se comprend seule ; 35 renvoie à la liste de la fiche 36.

## Anomalies n° 1539 à 1542

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1539 | 31 | Mawāhib (569/816) : « لَا يُؤْخَذُ بِنَقْضِ حَالِهِمَا ». | **Corrigé** d'après le sens : « بِنَقِيضِ » ; lecture proposée. |
| 1540 | 32 | At-Tawḍīḥ (14442/801) : « على حكم الإفراط ». | **Corrigé** d'après al-Kharashī : « الِانْفِرَادِ ». |
| 1541 | 34 | Al-Dardīr (21604/439) : « وَلَمْ تُؤَثِّرْ الْخُلْطَةُ ». | **Corrigé** d'après la citation d'al-Dasūqī : « لَمْ تُؤَثِّرْ ». |
| 1542 | 34 | Al-Mawwāq (21611/827) : « بِعُذْرِ زَكَاتِهَا ». | **Corrigé** d'après le sens : « بَعْدَ زَكَاتِهَا » ; lecture proposée. |

Total : 1 542 ; prochain n° = 1543. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p2.js, glossaire-p3.js : OK.
- `verif.js` (glossaire et fiches de la zakât) : 1 981 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 795 | B 1 795 | C 1 795 | D 1 795.
  - Unité 261 (32 questions) : 8 par position ; première réponse : A (la dernière de l'unité 260 était C) ; dernière réponse : B.
- `controle_site.py` : données de tout le site : 1 741 fiches, erreurs 0, anomalies 0 ; rendu des 47 fiches de la zakât : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 36 relue à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 262 = zak-01-01-37b, -38, -39, -39b, -39c, -40, -41 (7 fiches : qui rembourse quoi). Sources : Mawāhib t. 2, p. 268–269 (Shamela 569/818–819) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 440 (21604/439) ; al-Kharashī à partir de 91/512 ; al-Mawwāq à partir de 21611/828 ; ʿUlaysh à partir de 21614/539 ; at-Tawḍīḥ à partir de 14442/801. À la suite dans `zak-01-p2.js`. À vérifier : al-Dardīr (21604/440), « تِسْعَةُ أَسْبَاعٍ » et « خَمْسَةُ أَسْبَاعٍ » pour deux bêtes.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 261)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 : 01 à 37 ✓ (47 fiches sur 69)
Données : plan-p3.js v1.8 | manifeste.js v1.91 | glossaire-p3.js v2.59 | zak-01-p1.js v1.3 (figé) | zak-01-p2.js v1.1
Quiz : A 1 795 | B 1 795 | C 1 795 | D 1 795 ; dernière réponse : B
Anomalies : 1 542 ; prochain n° = 1543 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 262 = zak-01-01-37b à -41 (7 fiches), Mawāhib t. 2, p. 268–269
Textes attendus : aucun (lecture sur Shamela)
```
