# Rapport de vérification — unité 247 (2026-12-24) : les funérailles (suite des actes permis, la visite des tombes)

**Unité :** fiches sal-01-21-74, -75, -76, -77, -77b, -78, -78b, -79 (8 fiches), à la suite dans `sal-01-p50.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 235–238 (Shamela 569, pages 785–788). Le segment 78b est absent du « ص » ; en 76 et 78, le « ص » est abrégé.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 421–423 (Shamela 21604, pages 420–421).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/487–490) ;
- al-Mawwāq (21611/773, 775, 782–786) ;
- ʿUlaysh (21614/493–496) ;
- at-Tawḍīḥ (14442/642–643, 659–661, 667–668).

**Fichiers :**
- `data/lecons/sal/sal-01-p50.js` v50.1 (≈ 97 Ko) ;
- `data/glossaire-p3.js` v2.46 (2 termes : « نَقْلُ الْمَيِّتِ », « زِيَارَةُ الْقُبُورِ ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.87, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite247\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les sept anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 61 fragments arabes cherchés, sans voyelles ni espaces, dans les pages des six ouvrages ; tous sont trouvés, dans le livre annoncé.
2. **Attributions** : corrections à la relecture :
   - 77b : la règle « l'homme du côté de la qibla » est donnée à la Mudawwana, et non à Mālik, que le texte ne nomme pas ; la réponse « je n'ai rien entendu de Mālik » reste sans auteur nommé ;
   - 77b : une erreur fréquente sans appui dans les textes a été remplacée ;
   - 79 : « on ne mange pas sur les tombes » ramené à « il convient de ne pas » (« يَنْبَغِي »).
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Mashhūr** : 77, « pas permis sans nécessité » (al-Jazūlī) ; al-Dardīr retient « déconseillé » pour un enterrement au même moment.
   - **Rājiḥ** : 78b, l'alternance droite et gauche (al-ʿAdawī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 76, se frapper les joues est interdit, contre as-Suhaylī.
   - **Hukm** : `mubah` pour 74, 75, 76, 77, 78b ; `mandub` pour 77b, 78 et 79 (al-Dardīr corrige « permis » en « recommandé » pour la visite des tombes).
4. **Divergences notables** :
   - 76 : élever la voix : interdit (retenu), déconseillé (al-Laqānī), permis au moment de la mort (at-Tādalī).
   - 78b : la ligne réservée à une seule catégorie (al-Lakhmī) ou non (Ibn Rushd, retenu).
   - 79 : la visite des tombes par les femmes : trois avis.
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. En 78, les rangs propres au droit classique sont expliqués, mais laissés hors de la règle.

## Anomalies n° 1439 à 1445

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1439 | 75 | Mawāhib (569/785) : « بِوَاكِيهِ ». | **Corrigé** (voyelle) : « بَوَاكِيهِ », d'après le sens. |
| 1440 | 76 | « ذَلَقَ », se frapper les joues (al-Kharashī, al-Mawwāq) ; al-ʿAdawī propose « دَلَقَ » et ne trouve le sens dans aucun dictionnaire. | **Précisé** : le sens est donné par les textes ; mot non repris. |
| 1441 | 77 | Al-ʿAdawī (91/488) : « فَمَكْرُوهٌ وَإِنْ كَانُوا أَجَانِبَ ». | **Corrigé** d'après al-Kharashī : « مَحَارِمَ ». |
| 1442 | 78b | Al-Kharashī (91/488) : « رَجُلًا الْمَفْضُولُ ». | **Corrigé** d'après al-Dardīr : « رِجْلَا الْمَفْضُولِ ». |
| 1443 | 78b | Al-Mawwāq (21611/784) : « بَيْنَ رَجُلَيْنِ الَّذِي ». | **Corrigé** d'après at-Tawḍīḥ : « بَيْنَ رِجْلَيْ الَّذِي ». |
| 1444 | 78b | Al-Mawwāq (21611/785) : « وَفِي الصَّفِّ أَيْضًا ». | **Corrigé** : « الصِّنْفِ ». |
| 1445 | 79 | Al-Dardīr (21604/421) : « حَالَ الزِّيَادَةِ ». | **Corrigé** d'après ʿUlaysh : « الزِّيَارَةِ ». |

Total : 1 445 ; prochain n° = 1446. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p50.js, glossaire-p3.js : OK.
- `verif.js` : 1 904 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 693 | B 1 693 | C 1 693 | D 1 693.
  - Unité 247 (32 questions) : 8 par position ; première réponse : A (la dernière de l'unité 246 était C) ; aucune position répétée de suite ; dernière réponse : B.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 641 fiches, erreurs 0, anomalies 0 ; rendu des 112 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 248 = sal-01-21-80, -80b, -80c, -81, -81b, -81c, -82, -83 (8 fiches : début des actes déconseillés). Sources : Mawāhib t. 2, p. 238–239 (Shamela 569/788–789) ; al-Dardīr / al-Dasūqī t. 1, p. 422–424 (Shamela 21604/421–423) ; al-Kharashī à partir de 91/490 ; al-Mawwāq à partir de 21611/786 ; ʿUlaysh à partir de 21614/496 ; at-Tawḍīḥ 14442/631–643, 668–669. À la suite dans `sal-01-p50.js`.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 247)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 79 ✓ (112 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.87 | glossaire-p3.js v2.46 | sal-01-p50.js v50.1
Quiz : A 1 693 | B 1 693 | C 1 693 | D 1 693 ; dernière réponse : B
Anomalies : 1 445 ; prochain n° = 1446 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 248 = sal-01-21-80 à -83 (8 fiches), Mawāhib t. 2, p. 238–239 ; al-Dardīr t. 1, p. 422–424
Textes attendus : aucun (lecture sur Shamela)
```
