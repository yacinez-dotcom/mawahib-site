# Rapport de vérification — unité 287 (2026-12-26) : l'argent confié à un commerçant, ce que donne le propriétaire

**Unité :** fiches zak-01-05-13, -14, -15, -15b, -16, -17, -18 (7 fiches), à la suite dans `zak-01-p7.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 325–327 (Shamela 569, pages 875–877). Le segment 15b est sans « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 477–479 (Shamela 21604, pages 476–478).
**Témoins :** al-Kharashī et al-ʿAdawī (91/553–555) ; al-Mawwāq (21611/907–910) ; ʿUlaysh (21614/586–590).

**Fichiers :**
- `data/lecons/zak/zak-01-p7.js` v1.2 (≈ 133 Ko) ;
- `data/plan-p3.js` v1.15 (titre de 13 : « selon Khalīl » ajouté, car l'avis retenu est différent) ;
- `data/glossaire-p3.js` v2.80 (2 termes : قِرَاض، مُفَاصَلَة) ;
- inchangés : le code, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite287\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 61 fragments arabes cherchés par empreintes dans les pages lues : 59 trouvés ; 2 sont des lectures corrigées, absentes des textes par définition (« زَكَّاهُ لِسَنَتَيْنِ », n° 1700 ; « فِيمَا بِيَدِ الْعَامِلِ », n° 1701). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 13 : titre précisé ; 18 : alerte ajoutée sur la comparaison de l'exemple.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour 14, 15, 15b, 16 et 17. En **13**, il diffère de Khalīl : attendre la séparation, puis donner pour toutes les années (al-Dasūqī). En **18**, al-Dardīr dit la phrase de Khalīl inexacte. Dans les deux cas, la règle pratique suit le muʿtamad, avec une alerte.
   - **Mashhūr** : 17. **Rājiḥ** : 13 (Ibn al-Qāsim et Saḥnūn).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 16 (comparer les deux parts), 18 (il rejette les deux lectures).
   - **Hukm** : `wajib` 7.
4. **Divergences notables** :
   - 14 : par quelle année commencer ; payer sans attendre ;
   - 15 : retirer ou non la zakât déjà donnée quand la somme a grandi ;
   - 15b : extension d'al-Ujhūrī ;
   - 17 : d'où vient la bête quand le propriétaire est présent.
5. **Calculs** relus : 80/40 = 2 ; 40 → 1, puis 39 → 0,975, puis 38,025 → ≈ 0,951, total ≈ 2,93 ; 21 → 0,525, puis 20,475 → ≈ 0,512, reste ≈ 19,96 ; 48/40 = 1,2, 24/40 = 0,6, total 2,4 ; 60/40 = 1,5 ; 40 − 1 = 39, 60 − 39 = 21 ; 100 − 2 = 98 ; 60 − 2 = 58, 88 − 58 = 30.

## Anomalies n° 1693 à 1702

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1693 | 18 | Mawāhib (569/876) : « عَلَى رَبِّ الدَّيْنِ خَاصَّةً ». | **Corrigé** d'après la ligne suivante : « رَبِّ الْمَالِ ». |
| 1694 | 18 | Al-Dardīr (21604/478) : « لَوْ أَبِقَ النَّقْلُ ». | **Corrigé** d'après ʿUlaysh : « لَوَافَقَ النَّقْلَ ». |
| 1695 | 18 | Al-Mawwāq (21611/909) : « فَمَنْ مَاتَ الْقِرَاضُ ». | **Corrigé** d'après al-Ḥaṭṭāb : « فَمِنْ مَالِ الْقِرَاضِ ». |
| 1696 | 13 | Al-Mawwāq (21611/908) : « لَا يُزَكِّي الْعَالَمُ حِصَّتَهُ ». | **Corrigé** d'après la page 21611/910 : « الْعَامِلُ ». |
| 1697 | 13 | ʿUlaysh (21614/587) : « كَالْغَالِبِ ». | **Corrigé** d'après al-Dasūqī : « كَالْغَائِبِ ». |
| 1698 | 13 | ʿUlaysh (21614/587) : « قَوْلِ ابْنِ الْقَاسِمِ سَحْنُونٌ ». | **Corrigé** d'après al-Dasūqī : il manque « مَعَ ». |
| 1699 | 15 | Al-ʿAdawī (91/554) : « عَنْ مِائَتَيْنِ إلَّا سِتَّةَ دَنَانِيرَ ». | **Corrigé** d'après al-Dasūqī : il manque « وَخَمْسِينَ ». |
| 1700 | 15 | ʿUlaysh (21614/588) : « زَكَاةً لِسَنَتَيْنِ ». | **Corrigé** par le sens : « زَكَّاهُ ». |
| 1701 | 16 | Al-Mawwāq (21611/909) : « فِيمَا يَبْدَأُ الْعَامِلُ ». | **Corrigé** par le sens : « فِيمَا بِيَدِ الْعَامِلِ ». |
| 1702 | 15 | Al-Mawwāq (21611/909) : « لَا مَا حَطَّتْ الزَّكَاةُ ». | **Corrigé** d'après la même page : « إلَّا مَا ». |

Total : 1 702 ; prochain n° = 1703. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p7.js, plan-p3.js, glossaire-p3.js : OK. `verif.js` : 2 051 termes, erreurs 0, doublons 0. Les 30 titres de la partie 7 sont identiques au plan.
- `quizstat.js` (tout le cours) : A 1 967 | B 1 967 | C 1 967 | D 1 967. Unité 287 : 28 questions, 7 par position ; première réponse : A (la dernière de l'unité 286 était D) ; dernière : D ; aucune position répétée. Les 28 réponses désignées ont été relues.
- Contrôle du site : 1 905 fiches chargées, erreurs 0, anomalies 0 ; rendu des 30 fiches du faṣl zak-01-05 : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 13 relue à l'écran. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 288 = zak-01-05-19 à -22b (5 fiches : la part du commerçant), et le début de l'effet des dettes (-23 et suivantes), 8 fiches au plus. Sources : Mawāhib t. 2, à partir de la p. 327 (Shamela 569/877) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 479 (21604/478) ; al-Kharashī à partir de 91/555 ; al-Mawwāq à partir de 21611/910 ; ʿUlaysh à partir de 21614/590. À la suite dans `zak-01-p7.js`.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 287)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -04 ✓ | zak-01-05 : 30 fiches sur 58
Données : plan-p3.js v1.15 | manifeste.js v1.96 | glossaire-p3.js v2.80 | zak-01-p1 à -p6 figés | zak-01-p7.js v1.2
Quiz : A 1 967 | B 1 967 | C 1 967 | D 1 967 ; dernière réponse : D
Anomalies : 1 702 ; prochain n° = 1703 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 288 = zak-01-05-19 et suivantes, Mawāhib t. 2, à partir de la p. 327
Textes attendus : aucun (lecture sur Shamela)
```
