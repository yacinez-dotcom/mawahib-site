# Rapport de vérification — unité 289 (2026-12-26) : les dettes qui dispensent pour l'or et l'argent

**Unité :** fiches zak-01-05-24c, -25, -25b, -25c, -26, -26b, -27 (7 fiches), dans la nouvelle partie `zak-01-p8.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 328–329 (Shamela 569, pages 878–879). Les segments 24c, 25b, 25c et 26b sont sans « ص » : ces fiches suivent al-Dardīr.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 481–483 (Shamela 21604, pages 480–482).
**Témoins :** al-Kharashī et al-ʿAdawī (91/556–557) ; al-Mawwāq (21611/913–914) ; ʿUlaysh (21614/592–594).

**Fichiers :**
- `data/lecons/zak/zak-01-p8.js` v1.0 (≈ 40 Ko) ;
- `data/manifeste.js` v1.97 (ajout de cette partie) ;
- `data/glossaire-p3.js` v2.82 (3 termes : نَفَقَة، كَفَّارَة، هَدْي ; définitions générales, données par la fiche et non tirées d'un passage) ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite289\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 45 fragments arabes cherchés par empreintes dans les pages lues : 44 trouvés ; le dernier, trop long pour l'outil (muʿtamad de 26b), a été comparé à la lecture avec al-Dardīr (21604/481) : conforme. Deux citations ajoutées ensuite dans 27 (569/879) : comparées à la lecture. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Statuts** :
   - **Muʿtamad** : confirmé pour six fiches ; **non tranché** pour 26 (deux lectures exposées sans choix par al-Dardīr et al-Dasūqī).
   - **Mashhūr** : 25.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun.
   - **Hukm** : `mubah` 5, `wajib` 2 (26, 27).
3. **Divergences notables** :
   - 25 : Ibn Ḥabīb et al-Lakhmī ne comptent pas la dot ;
   - 25c : ce que doit faire le juge (condamner pour le passé, ou fixer le montant) ;
   - 26 : accord ou opposition entre Ibn al-Qāsim et Ashhab ;
   - 27 : Ibn ʿAttāb compte l'expiation comme la zakât en retard.
4. **Calculs** relus : 30 − 6 = 24, 24/40 = 0,6 ; 21 − 2 = 19 ; 24 − 8 = 16 ; 21 − 3 = 18 ; 26 − 8 = 18 ; 27 − 10 = 17.

## Anomalies n° 1709 à 1714

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1709 | 26 | Mawāhib (569/879), salaire de la nourrice : « وَإِلَّا فَلَا بُدَّ مِنْ الزَّكَاةِ تَتَوَجَّهُ الْمُطَالَبَةُ بِهِ مِنْ الْإِمَامِ الْعَادِلِ ». | **Signalé** : fin de phrase venue du passage sur l'expiation ; aucune règle n'en est tirée. |
| 1710 | 25c | Al-Kharashī (91/557) : « عَشَرَةُ دَرَاهِمَ لِوَالِدِهِ ». | **Corrigé** d'après al-Dasūqī : « لِوَلَدِهِ ». |
| 1711 | 25c | Al-Dardīr (21604/481) : « أَمْ لَا بِإِنْفَاقٍ ». | **Corrigé** d'après ʿUlaysh : « بِاتِّفَاقٍ ». |
| 1712 | 26b | ʿUlaysh (21614/594) et al-Dasūqī (21604/481) : « تَسَلَّفَ الْوَلَدُ ». | **Corrigé** d'après al-Dardīr (« الْأَبُ ») : « الْوَالِدُ ». |
| 1713 | 27 | ʿUlaysh (21614/594) : « ابْنُ رُشْدٍ ». | **Précisé** d'après al-Dasūqī citant at-Tawḍīḥ : Ibn Rāshid. |
| 1714 | 27 | Mawāhib (569/879) : « وَالْفَرْقُ بَيْنَ دَيْنِ الْكَفَّارَةِ وَالْهَدْيِ، وَكَذَلِكَ الْفَرْقُ ». | **Précisé** d'après al-Kharashī : différence avec la dette de zakât. |

Total : 1 714 ; prochain n° = 1715. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p8.js, manifeste.js, glossaire-p3.js : OK. `verif.js` : 2 059 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 982 | B 1 982 | C 1 982 | D 1 982. Unité 289 : 28 questions, 7 par position ; première réponse : A (la dernière de l'unité 288 était B) ; dernière : A ; aucune position répétée. Les 28 réponses désignées ont été relues.
- Contrôle du site : 1 920 fiches chargées, erreurs 0, anomalies 0 ; rendu des 45 fiches du faṣl zak-01-05 : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 24c relue à l'écran. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 290 = zak-01-05-28, -29, -29b, -29c, -29d, -29e (les biens qui couvrent la dette), à la suite dans `zak-01-p8.js`. Sources : Mawāhib t. 2, à partir de la p. 329 (Shamela 569/879) ; al-Dardīr / al-Dasūqī à partir de 21604/482 ; al-Kharashī à partir de 91/557 ; al-Mawwāq à partir de 21611/914 ; ʿUlaysh à partir de 21614/594.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 289)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -04 ✓ | zak-01-05 : 45 fiches sur 58
Données : plan-p3.js v1.15 | manifeste.js v1.97 | glossaire-p3.js v2.82 | zak-01-p1 à -p7 figés | zak-01-p8.js v1.0
Quiz : A 1 982 | B 1 982 | C 1 982 | D 1 982 ; dernière réponse : A
Anomalies : 1 714 ; prochain n° = 1715 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 290 = zak-01-05-28 à -29e, Mawāhib t. 2, à partir de la p. 329
Textes attendus : aucun (lecture sur Shamela)
```
