# Rapport de vérification — unité 236 (2026-12-24) : les funérailles (ablution sèche du défunt, blessés, qui lave une femme)

**Unité :** fiches sal-01-21-12, -13, -14, -14b, -14c, -15, -16, -16b (8 fiches), à la suite dans `sal-01-p47.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 212 (Shamela 569, page 762). Les segments 14b, 14c et 16b sont absents du « ص » ; en 15, le « ص » porte seulement « وَلَا يُضَفَّرُ ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 410–411 (Shamela 21604, pages 409–410).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/470–471) ;
- al-Mawwāq (21611/752–754) ;
- ʿUlaysh (21614/471–472) ;
- at-Tawḍīḥ (14442/630, 633–634).

**Fichiers :**
- `data/lecons/sal/sal-01-p47.js` v47.2 (≈ 131 Ko) ;
- `data/glossaire-p3.js` v2.35 (2 termes : « تَزْلِيع », « أَجْنَبِيَّة ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.84, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite236\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les six anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : les fragments arabes ont été cherchés, sans voyelles, dans les pages des ouvrages, puis les fiches relues face aux pages entières. Tous sont trouvés, sauf les lectures proposées (n° 1373 à 1377).
2. **Attributions** : corrigées à la relecture : en 16b, la réponse sur le contact des mains et le moment de l'ablution sèche de celui qui prie viennent d'az-Zurqānī, cité par al-ʿAdawī.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches. En 15, il va contre la lettre de Khalīl : « الْمُعْتَمَدُ أَنَّهُ يُنْدَبُ ضَفْرُهُ » (al-Dardīr).
   - **Mashhūr** : 12 (jusqu'aux coudes, al-Kharashī).
   - **Rājiḥ** : aucun. Deux mentions « rājiḥ » (14 et 15), que les textes ne donnent pas, ont été retirées à la relecture.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 13 (« وَهُوَ ظَاهِرٌ ») ; 14 (la crainte, non le corps déjà coupé) ; 15 (il reprend Ibn Rushd).
   - **Hukm** : `wajib` (12, 13, 14, 14b, 16b), `fard` (14c, 16, d'après le lavage lui-même), `mandub` (15).
4. **Divergences notables** :
   - 14 : crainte d'abîmer le corps (al-Ḥaṭṭāb, al-Dardīr) ou corps déjà abîmé (Tatāʾī, ar-Rammāṣī).
   - 14c : toucher sans tissu les parties intimes : az-Zurqānī le permet, al-Dasūqī le refuse.
   - 15 : tresser les cheveux : Khalīl contre l'avis retenu.
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. En 14c, « nièce » est remplacé par « la fille de son frère », et la cousine est ajoutée.

## Anomalies n° 1373 à 1378

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1373 | 14b | At-Tawḍīḥ (14442/634) : « والمجرور ». | **Corrigé** d'après al-Mawwāq : « والمجدور », le varioleux. |
| 1374 | 14c | Al-Dardīr (21604/409) : « فَعَمَّةُ عَمٍّ ». | **Corrigé** d'après al-Kharashī et ʿUlaysh : « فَعَمَّةٌ فَبِنْتُ عَمٍّ ». |
| 1375 | 15 | Al-Mawwāq (21611/753) : « نَاصِيَتَهَا وَقَرْنَاهَا ». | **Corrigé** d'après al-Kharashī et ʿUlaysh : « وَقَرْنَيْهَا ». |
| 1376 | 15 | Al-Mawwāq (21611/753) : « مَا يُصْنَعُ بِالْمَيِّتِ يُصْنَعُ بِالْعَرُوسِ », sens renversé. | **Corrigé** d'après al-Kharashī : « يُصْنَعُ بِالْمَيِّتِ مَا يُصْنَعُ بِالْعَرُوسِ ». |
| 1377 | 15 | At-Tawḍīḥ (14442/630) : « الظفر » et « بظفره ». | **Corrigé** d'après le contexte : « الضفر » et « بضفره », la tresse. |
| 1378 | 08 (unité 235) | Al-ʿAdawī (91/470), citant an-Nawādir : « وَكُلُّ مَنْ لَا يَحِلُّ لَهُ وَطْؤُهَا تُغَسِّلُهُ » : il manque la négation. | **Corrigé** d'après al-Dasūqī (21604/408) : « لَا تُغَسِّلُهُ ». Sans effet sur la fiche 08, inchangée. |

Total : 1 378 ; prochain n° = 1379. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p47.js, glossaire-p3.js : OK.
- `verif.js` : 1 860 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 605 | B 1 605 | C 1 605 | D 1 605.
  - Unité 236 (32 questions) : 8 par position ; première réponse : D (la dernière de l'unité 235 était C) ; aucune position répétée de suite ; dernière réponse : A.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 553 fiches, erreurs 0, anomalies 0 ; rendu des 24 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 237 = sal-01-21-17 et suite (8 fiches environ : couvrir le défunt, puis les piliers de la prière sur le défunt). Sources : Mawāhib t. 2, p. 212 et suite (Shamela 569/762 et suite) ; al-Dardīr / al-Dasūqī t. 1, p. 411 et suite (Shamela 21604/410 et suite) ; al-Kharashī 91/471 et suite ; al-Mawwāq 21611/753 et suite ; ʿUlaysh 21614/472 et suite. À la suite dans `sal-01-p47.js`, ou dans une partie 48 si le fichier devient trop lourd.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 236)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 16b ✓ (24 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.84 | glossaire-p3.js v2.35 | sal-01-p47.js v47.2
Quiz : A 1 605 | B 1 605 | C 1 605 | D 1 605 ; dernière réponse : A
Anomalies : 1 378 ; prochain n° = 1379 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 237 = sal-01-21-17 et suite, Mawāhib t. 2, p. 212 et suite ; al-Dardīr t. 1, p. 411 et suite
Textes attendus : aucun (lecture sur Shamela)
```
