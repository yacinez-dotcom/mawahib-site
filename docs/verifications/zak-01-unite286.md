# Rapport de vérification — unité 286 (2026-12-26) : le prêt, la date annuelle, l'écart après l'estimation, le changement d'intention, les outils

**Unité :** fiches zak-01-05-10, -10b, -10c, -10d, -10e, -10f, -11, -12 (8 fiches), à la suite dans `zak-01-p7.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 323–325 (Shamela 569, pages 873–875). Les segments 10b à 10f sont sans « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 475–477 (Shamela 21604, pages 474–476).
**Témoins :** al-Kharashī et al-ʿAdawī (91/551–553) ; al-Mawwāq (21611/905–907) ; ʿUlaysh (21614/583–586).

**Fichiers :**
- `data/lecons/zak/zak-01-p7.js` v1.1 (≈ 90 Ko) ;
- `data/glossaire-p3.js` v2.79 (2 termes : إِدَارَة، اِحْتِكَار) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite286\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 57 fragments arabes cherchés par empreintes dans les pages lues : 57 trouvés. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 10e : une phrase sans appui dans les textes (« vendre et racheter ») retirée ; le terme « نِيَّة » retiré du vocabulaire, sa définition au glossaire ne visant que les actes d'adoration ;
   - 10d : définition de « إِقَالَة » alignée sur le glossaire ;
   - 12 : alerte ajoutée : « rien pour les années d'avant » se déduit des deux avis.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour sept fiches ; **non tranché** en 12 (deux avis, « قَوْلَانِ »).
   - **Mashhūr** : 10, 10d, 10e, 10f. **Rājiḥ** : 10b (lecture d'al-Bājī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun dans ces passages.
   - **Hukm** : `wajib` 6, `mubah` 2 (10, 11).
4. **Divergences notables** :
   - 10 : le prêt, écarté par al-Bājī, estimé selon ʿIyāḍ et Ibn Rushd ;
   - 10b : la date de l'argent, ou une date au milieu ;
   - 10e : d'une marchandise gardée pour la hausse à la vente au fil des jours (ash-Shāmil) ;
   - 10f : quatre avis ;
   - 12 : Ibn ʿAbd al-Ḥakam et Yaḥyā ibn ʿUmar.
5. **Calculs** relus, au quarantième : 40 : 1 ; 60 : 1,5 ; 80 : 2.

## Anomalies n° 1687 à 1692

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1687 | 10d | Al-Dasūqī (21604/475) : « إلَّا بِنِيَّةِ الْقِيمَةِ ». | **Corrigé** d'après al-Kharashī : « الْقِنْيَةِ ». |
| 1688 | 10e | ʿUlaysh (21614/585) : « لِلْإِرَادَةِ », et plus haut « مِنْ إرَادَةٍ أَوْ احْتِكَارٍ ». | **Corrigé** d'après al-Dardīr et al-Dasūqī : « لِلْإِدَارَةِ », « إدَارَةٍ ». |
| 1689 | 10e | Al-Mawwāq (21611/906) : « لَوْ نَوَى حَرَكَتَهُ ». | **Corrigé** d'après al-Dasūqī, qui le cite : « حُكْرَتَهُ ». |
| 1690 | 10e | ʿUlaysh (21614/585) : « بِالْمُحْتَكَرِ صِحَّتُهَا فِيهَا ». | **Corrigé** d'après al-Dardīr : il manque « لِعَدَمِ ». |
| 1691 | 10e | ʿUlaysh (21614/586) : « إنْ كَانَ أَوَّلًا لِلتَّاجِرِ ». | **Corrigé** d'après Khalīl : « لِلتِّجَارَةِ ». |
| 1692 | 10b | ʿUlaysh (21614/584) : « إنْ مَلَكَ نِصَابًا أَوْ زَكَاةً ». | **Corrigé** d'après al-Dardīr : « أَوْ زَكَّاهُ ». |

Total : 1 692 ; prochain n° = 1693. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p7.js, glossaire-p3.js : OK. `verif.js` : 2 049 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 960 | B 1 960 | C 1 960 | D 1 960. Unité 286 : 32 questions, 8 par position ; première réponse : B (la dernière de l'unité 285 était C) ; dernière : D ; aucune position répétée. Les 32 réponses désignées ont été relues.
- Contrôle du site : 1 898 fiches chargées, erreurs 0, anomalies 0 ; rendu des 23 fiches du faṣl zak-01-05 : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 10e relue à l'écran. Les autres pages n'ont pas été rendues de nouveau. (Un terme retiré de 10e ensuite ; syntaxe et gabarit revérifiés.)

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 287 = début de l'argent confié à un commerçant, à partir de zak-01-05-13 (8 fiches au plus). Sources : Mawāhib t. 2, à partir de la p. 325 (Shamela 569/875) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 477 (21604/476) ; al-Kharashī à partir de 91/553 ; al-Mawwāq à partir de 21611/907 ; ʿUlaysh à partir de 21614/586. À la suite dans `zak-01-p7.js`. Penser à la variante du segment 13 (n° 1659) et à recalculer les cas chiffrés.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 286)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -04 ✓ | zak-01-05 : 23 fiches sur 58
Données : plan-p3.js v1.14 | manifeste.js v1.96 | glossaire-p3.js v2.79 | zak-01-p1 à -p6 figés | zak-01-p7.js v1.1
Quiz : A 1 960 | B 1 960 | C 1 960 | D 1 960 ; dernière réponse : D
Anomalies : 1 692 ; prochain n° = 1693 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 287 = zak-01-05-13 et suivantes, Mawāhib t. 2, à partir de la p. 325
Textes attendus : aucun (lecture sur Shamela)
```
