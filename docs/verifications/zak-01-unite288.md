# Rapport de vérification — unité 288 (2026-12-26) : la part du commerçant ; les dettes et les récoltes, les mines, les troupeaux

**Unité :** fiches zak-01-05-19, -20, -21, -22, -22b, -23, -24, -24b (8 fiches), à la suite dans `zak-01-p7.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 327–329 (Shamela 569, pages 877–879). Les segments 22b et 24b sont sans « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 479–481 (Shamela 21604, pages 478–480).
**Témoins :** al-Kharashī et al-ʿAdawī (91/555–556) ; al-Mawwāq (21611/910–912) ; ʿUlaysh (21614/590–592).

**Fichiers :**
- `data/lecons/zak/zak-01-p7.js` v1.3 (≈ 178 Ko ; figé, ouvrir `zak-01-p8.js` à l'unité 289) ;
- `data/glossaire-p3.js` v2.81 (5 termes : عَامِل، شَرِيك، أَجِير، مَفْقُود، أَسِير) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite288\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 51 fragments arabes cherchés par empreintes dans les pages lues : 49 trouvés ; 2 sont des lectures corrigées, absentes des textes par définition (« مَا يَنُوبُهُ », n° 1704 ; « عَدَمَ الْإِسْقَاطِ », n° 1708). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Correction à la relecture** : 21 : le créancier de l'exemple, une banque, remplacé par un marchand.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches. En 19, une divergence reste signalée : une seule année (al-Dardīr, al-Kharashī) ou chaque année (Ibn Rushd).
   - **Mashhūr** : 19, 22b.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 19 (contre l'avis qui fait payer le propriétaire), 23 (le trésor suit la même règle).
   - **Hukm** : `wajib` 8.
4. **Divergences notables** :
   - 20 : le début de l'année du commerçant ;
   - 22b : « salarié » seul est répandu, contre la lettre de Khalīl ;
   - 24 : l'argent du disparu qui revient (une année, aucune, ou chaque année) ;
   - 24b : le sens de « égale ».
5. **Calculs** relus : 6/40 = 0,15 ; 12 + 5 = 17, + 8 = 25 ; 10 + 1 = 11 et 99 (exemple d'al-Dasūqī).

## Anomalies n° 1703 à 1708

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1703 | 19 | ʿUlaysh (21614/590) : « إنْ أَرَادَا مَعًا ». | **Corrigé** d'après al-Dasūqī : « أَدَارَا ». |
| 1704 | 19 | Al-Dasūqī (21604/478) : « مَا يَنْوِ بِهِ مِنْ الزَّكَاةِ ». | **Précisé** par le sens : « مَا يَنُوبُهُ ». |
| 1705 | 20 | Al-Dasūqī (21604/479) : « وَإِلَّا فَلَا يُشْتَرَطُ الِاكْتِفَاءُ بِحَوْلِ الْأَصْلِ ». | **Précisé** d'après ʿUlaysh : l'année du capital suffit. |
| 1706 | 20, 21 | Al-Mawwāq (21611/910) : « وَإِنْ أَقَامَ » ; Khalīl chez ʿUlaysh (21614/591) : « كَانَا ». | **Corrigé** d'après les autres textes : « إنْ أَقَامَ » ; « وَكَانَا ». |
| 1707 | 22b | Al-Mawwāq (21611/911) : « وَإِنْ رَبِحَ الْمَالَ مِنْهُ ». | **Corrigé** par le sens : « وَأَنَّ رِبْحَ الْمَالِ مِنْهُ ». |
| 1708 | 23 | Mawāhib (569/878) : « قَصْرُهُ عَدَدَ الْإِسْقَاطِ ». | **Précisé** par le sens : « عَدَمَ الْإِسْقَاطِ ». |

Total : 1 708 ; prochain n° = 1709. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p7.js, glossaire-p3.js : OK. `verif.js` : 2 056 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 975 | B 1 975 | C 1 975 | D 1 975. Unité 288 : 32 questions, 8 par position ; première réponse : B (la dernière de l'unité 287 était D) ; dernière : B ; aucune position répétée. Les 32 réponses désignées ont été relues.
- Contrôle du site : 1 913 fiches chargées, erreurs 0, anomalies 0 ; rendu des 38 fiches du faṣl zak-01-05 : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 22b relue à l'écran. Les autres pages n'ont pas été rendues de nouveau. (Un exemple retouché ensuite dans 21 ; syntaxe et gabarit revérifiés.)

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 289 = zak-01-05-24c, -25, -25b, -25c, -26, -26b, -27 (7 fiches : les dettes qui dispensent pour l'or et l'argent), dans une nouvelle partie `zak-01-p8.js` (à ajouter au manifeste). Sources : Mawāhib t. 2, p. 329 (Shamela 569/879) ; al-Dardīr / al-Dasūqī t. 1, p. 481–483 (21604/480–482) ; al-Kharashī à partir de 91/556 ; al-Mawwāq à partir de 21611/912 ; ʿUlaysh à partir de 21614/592.
Si un autre livre est ouvert en parallèle : les deux conversations modifient `glossaire-p3.js`, `manifeste.js` et la numérotation des anomalies ; faire `git fetch` avant chaque envoi.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 288)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -04 ✓ | zak-01-05 : 38 fiches sur 58
Données : plan-p3.js v1.15 | manifeste.js v1.96 | glossaire-p3.js v2.81 | zak-01-p1 à -p7 figés
Quiz : A 1 975 | B 1 975 | C 1 975 | D 1 975 ; dernière réponse : B
Anomalies : 1 708 ; prochain n° = 1709 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 289 = zak-01-05-24c à -27 (7 fiches), Mawāhib t. 2, p. 329
Textes attendus : aucun (lecture sur Shamela)
```
