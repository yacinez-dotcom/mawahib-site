# Rapport de vérification — unité 295 (2026-12-26) : confier l'exploitation, la pépite, le trésor enfoui

**Unité :** fiches zak-01-06-07, -08, -09, -10, -11, -11b, -12, -13 (8 fiches), dans la nouvelle partie `zak-01-p9.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 338–340 (Shamela 569, pages 888–890). Le segment 11b est sans « ص » : cette fiche suit al-Dardīr.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 488–490 (Shamela 21604, pages 487–489).
**Témoins :** al-Kharashī et al-ʿAdawī (91/563–564) ; al-Mawwāq (21611/924–927) ; ʿUlaysh (21614/602–604).

**Fichiers :**
- `data/lecons/zak/zak-01-p9.js` v1.0 (≈ 45 Ko) ;
- `data/manifeste.js` v1.98 (ajout de cette partie ; `zak-01-p8.js` figé) ;
- `data/glossaire-p3.js` v2.86 (4 termes : غَرَر، نَدْرَة، خُمُس، رِكَاز) ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite295\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 52 fragments arabes cherchés par empreintes dans les pages lues : 49 trouvés ; 1 coupé entre deux pages d'al-Mawwāq (« مَا لَمْ يُطْلَبْ بِمَالٍ وَلَا كَبِيرِ عَمَلٍ », 21611/926–927), vérifié à la lecture ; 2 sont des lectures proposées (n° 1745 et 1750). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 13 : « les savants de Médine » remplacé par « des savants » (le texte ne nomme pas la ville) ; 07 : al-Ḥaṭṭāb préfère sa lecture à celle d'Ibn Ghāzī, sans la rejeter.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour 07, 08, 10, 11, 11b, 12, 13 ; **non tranché** pour 09 ; en 13, **différent de Khalīl** sur les frais de voyage.
   - **Mashhūr** : 10, 11b, 12 (al-Kharashī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 07 (sens de la phrase de Khalīl).
   - **Hukm** : `wajib` 6, `mubah` 2 (07, 09).
4. **Divergences notables** :
   - 08 : la part de chacun, ou tous comme une seule personne ;
   - 09 : laisser la mine contre une part ;
   - 10 : un cinquième ou un quarantième sur la pépite ;
   - 13 : les frais de voyage ; le minimum ; l'extension à la pépite.
5. **Calculs** relus : 600/40 = 15 ; 25 + 3 × 15 = 70 ; 1 000/5 = 200, 200/40 = 5 ; 45/3 = 15 ; 10/5 = 2 ; 5/5 = 1 ; 100/5 = 20 et 300/40 = 7,5 ; 50/5 = 10 ; 40/5 = 8 ; 20/5 = 4 ; 400/40 = 10 ; 200/5 = 40.

## Anomalies n° 1745 à 1750

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1745 | 07 | Al-ʿAdawī (91/563) : « وَلِذَا لَمْ يُعِيرُ بِعِوَضٍ ». | **Lecture proposée** d'après le sens : « لَمْ يُعَبِّرْ ». |
| 1746 | 09 | Al-Kharashī (91/563) : « لِأَنَّهُ غُرُورٌ ». | **Corrigé** d'après al-ʿAdawī qui le cite : « غَرَرٌ ». |
| 1747 | 09 | ʿUlaysh (21614/602) : « لَمَّا يَجُزْ بَيْعُهَا ». | **Corrigé** d'après al-Kharashī : « لَمَّا لَمْ يَجُزْ ». |
| 1748 | 10 | Al-Mawwāq (21611/926) : « كَالْغَنَمِ وَالرِّكَازِ ». | **Corrigé** d'après al-Dasūqī qui le cite : « كَالْمَغْنَمِ ». |
| 1749 | 11b | Al-Mawwāq (21611/926) : « سِيَّمَا أَهْلُ الْإِسْلَامِ ». | **Lecture proposée** d'après le sens : « سِيمَا », « la marque ». |
| 1750 | 12 | ʿUlaysh (21614/603) : « غَيْرَ دَيْنٍ ». | **Lecture proposée** d'après le sens et al-Dardīr : « غَيْرُ مَدِينٍ ». |

Total : dernier n° 1750 (n° 1717 annulé), soit 1 749 anomalies ; prochain n° = 1751. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p9.js, manifeste.js, glossaire-p3.js : OK. `verif.js` : 2 070 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 2 012 | B 2 012 | C 2 012 | D 2 012. Unité 295 : 32 questions, 8 par position ; première réponse : A (la dernière de l'unité 294 était D) ; dernière : D ; aucune position répétée. Les 32 réponses désignées ont été relues.
- Contrôle du site : 1 948 fiches chargées, erreurs 0, anomalies 0 ; rendu des 15 fiches du faṣl zak-01-06 : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 13 relue à l'écran. Les autres pages n'ont pas été rendues de nouveau. (Deux phrases retouchées ensuite dans 07 et 13 ; syntaxe et gabarit revérifiés.)

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 296 = zak-01-06-14, -14b, -15, -16, -17, -18, -19 (7 fiches : la tombe ancienne, à qui va le trésor, l'objet trouvé, ce que la mer rejette), à la suite dans `zak-01-p9.js`. Dernières fiches du faṣl. Sources : Mawāhib t. 2, p. 340–342 (Shamela 569/890–892) ; al-Dardīr / al-Dasūqī t. 1, p. 490–492 (21604/489–491) ; al-Kharashī à partir de 91/564 ; al-Mawwāq à partir de 21611/927 ; ʿUlaysh à partir de 21614/604. Ensuite : 297 = synthèse et audit de fin de faṣl.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 295)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -05 ✓ | zak-01-06 : 15 fiches sur 22
Données : plan-p3.js v1.17 | manifeste.js v1.98 | glossaire-p3.js v2.86 | zak-01-p1 à -p8 figés | zak-01-p9.js v1.0
Quiz : A 2 012 | B 2 012 | C 2 012 | D 2 012 ; dernière réponse : D
Anomalies : dernier n° 1750 (n° 1717 annulé) ; prochain n° = 1751 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 296 = zak-01-06-14 à -19 (7 fiches), Mawāhib t. 2, p. 340–342
Textes attendus : aucun (lecture sur Shamela)
```
