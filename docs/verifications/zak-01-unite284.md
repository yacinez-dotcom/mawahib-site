# Rapport de vérification — unité 284 (2026-12-26) : quelles marchandises sont soumises à la zakât

**Unité :** fiches zak-01-05-01, -01b, -01c, -02, -02b, -03, -04, -05 (8 fiches), à la suite dans `zak-01-p6.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 318–321 (Shamela 569, pages 868–871). Les segments 01b, 01c et 02b sont sans « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 472–474 (Shamela 21604, pages 471–473).
**Témoins :** al-Kharashī et al-ʿAdawī (91/549–550) ; al-Mawwāq (21611/898–901) ; ʿUlaysh (21614/580–582).

**Fichiers :**
- `data/lecons/zak/zak-01-p6.js` v1.3 (≈ 165 Ko) ;
- `data/glossaire-p3.js` v2.77 (5 termes : عَرْض، مُعَاوَضَة، خُلْع، عَيْن، نَاضّ) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite284\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 61 fragments arabes cherchés par empreintes dans les pages lues : 59 trouvés ; 1 est collé au mot suivant dans le texte en ligne (« وَالْأَرْجَحِص », 569/869), vérifié à la lecture ; 1 est une lecture proposée (« وَاقْتَصَرَ », n° 1671). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 05 : le minimum donné en or et en argent, et la valeur du stock ajoutée à l'exemple et au quiz ; 01b : ordre des réponses de deux questions.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches. En 03, il diffère de la lettre de Khalīl telle que la comprend al-Ḥaṭṭāb ; la règle pratique suit le muʿtamad.
   - **Mashhūr** : 03 (objet d'usage acheté, puis troqué contre une marchandise) ; 05 (un dirham suffit ; payer en argent).
   - **Rājiḥ** : 01c, 02 (choix d'al-Lakhmī et d'Ibn Yūnus) ; 02b (« وَهَذَا أَصْوَبُ », Ibn Yūnus).
   - **Shādhdh** : 03, avis de Sanad, d'après Ibn ʿAbd al-Salām.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 03, 04, 05.
   - **Hukm** : `wajib` 7, `mubah` 1 (02b).
4. **Divergences notables** :
   - 01 : le bijou trop léger (al-Dasūqī corrige al-Dardīr) ;
   - 01b : celui qui retarde l'encaissement pour fuir la zakât (al-Kharashī, al-ʿAdawī) ;
   - 03 : lecture de « وَكَانَ كَأَصْلِهِ » ;
   - 05 : un dirham, strict minimum ou exemple.
5. **Calculs** relus, au quarantième : 40 : 1 ; 24 : 0,6 ; 80 : 2 ; 20 : 0,5.

## Anomalies n° 1670 à 1679

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1670 | 02 | Mawāhib (569/869) : « وَالْقَنِيَّةَ ». | **Corrigé** : « وَالْقِنْيَةَ », comme la suite de la page. |
| 1671 | 03 | Mawāhib (569/870) : « وَاخْتَصَرَ فِي الذَّخِيرَةِ عَلَى الْقَوْلِ الثَّانِي ». | **Précisé** : « وَاقْتَصَرَ », lecture proposée. |
| 1672 | 03 | Mawāhib (569/870) : « مِنْ غَيْرِ مِلْكِ عَرْضِ التِّجَارَةِ ». | **Précisé** : « مِنْ حِينِ », lecture proposée. |
| 1673 | 05 | Mawāhib (569/870) : « فَزَكَّى السِّنِينَ » ; al-Dasūqī (21604/473) : « أَوْ طَرَأَ فِيهَا ». | **Corrigé** l'un par l'autre : « وَزَكَّى » ; « أَوْ فِي طَرَفَيْهَا ». |
| 1674 | 01 | Al-Dasūqī (21604/473) : « أَنْ لَا يَكُونَ لَا زَكَاةَ فِي عَيْنِهِ ». | **Corrigé** par le sens : une négation de trop. |
| 1675 | 02 | ʿUlaysh (21614/581) : « وَمُقَابَلَةً لِابْنِ الْقَاسِمِ وَابْنِ الْمَوَّازِ وَابْنِ غَازِيٍّ ». | **Corrigé** d'après al-Dasūqī : Ibn Ghāzī commence la phrase suivante. |
| 1676 | 01b | Al-Mawwāq (21611/899) : « فَإِنْ نَوَى بِهَا التِّجَارَةَ ». | **Corrigé** d'après Ibn Bashīr et al-Kharashī : « وَإِنْ ». |
| 1677 | 05 | ʿUlaysh (21614/582) : « وَلَا إنْ لَمْ يُبَعْ بِعَرْضٍ ». | **Corrigé** d'après al-Dardīr : une négation de trop. |
| 1678 | 05 | Al-Dardīr (21604/472) : « وَالْمُدِيرُ لَا يَقُومُ ». | **Corrigé** par le sens : « لَا يُقَوِّمُ ». |
| 1679 | 03 | Al-Dardīr (21604/472) : « وَاسْتَقْبَلَ بِثَمَنِهِ ». | **Corrigé** d'après ʿUlaysh : un « وَ » de trop. |

Total : 1 679 ; prochain n° = 1680. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p6.js, glossaire-p3.js : OK. `verif.js` : 2 044 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 945 | B 1 945 | C 1 945 | D 1 945. Unité 284 : 32 questions, 8 par position ; première réponse : C ; dernière : A ; aucune position répétée. Les 32 réponses désignées ont été relues.
- Contrôle du site : 1 883 fiches chargées, erreurs 0, anomalies 0 ; rendu des 30 pages des faṣl zak-01-04 et zak-01-05 : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 03 relue à l'écran. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 285 = zak-01-05-05b, -06, -07, -07b, -08, -09, -09b (7 fiches : l'objet détruit, les deux marchands, les dettes des clients, le stock). Sources : Mawāhib t. 2, p. 321–323 (Shamela 569/871–873) ; al-Dardīr / al-Dasūqī t. 1, p. 474–475 (21604/473–474) ; al-Kharashī à partir de 91/550 ; al-Mawwāq à partir de 21611/901 ; ʿUlaysh à partir de 21614/582. À la suite dans `zak-01-p6.js`, puis ouvrir `zak-01-p7.js`.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 284)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -04 ✓ | zak-01-05 : 8 fiches sur 58
Données : plan-p3.js v1.14 | manifeste.js v1.95 | glossaire-p3.js v2.77 | zak-01-p1 à -p5 figés | zak-01-p6.js v1.3 (≈ 165 Ko)
Quiz : A 1 945 | B 1 945 | C 1 945 | D 1 945 ; dernière réponse : A
Anomalies : 1 679 ; prochain n° = 1680 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 285 = zak-01-05-05b à -09b (7 fiches), Mawāhib t. 2, p. 321–323
Textes attendus : aucun (lecture sur Shamela)
```
