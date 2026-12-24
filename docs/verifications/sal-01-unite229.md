# Rapport de vérification — unité 229 (2026-12-24) : la prière pour la pluie (quand, comment, qui sort, sermon)

**Unité :** fiches sal-01-20-01, -02, -03, -04, -04b, -04c, -05, -06 (8 fiches), à la suite dans `sal-01-p46.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 205–207 (Shamela 569, pages 755–757) : lemmes 01 à 06. Les segments 04b et 04c sont absents du « ص » et du commentaire.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 405–406 (Shamela 21604, pages 404–405).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/463–465) ;
- al-Mawwāq (21611/740–743) ;
- ʿUlaysh (21614/463–464) ;
- at-Tawḍīḥ (14442/592–594).

**Fichiers :**
- `data/lecons/sal/sal-01-p46.js` v46.2 ;
- `data/glossaire-p3.js` v2.31 (4 termes : « جَدْب », « خِصْب », « بِذْلَة », « مَشَايِخ ») ;
- inchangés : plan-p3.js v1.3, manifeste.js v1.83, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite229\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les sept anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : tous les fragments arabes des fiches ont été cherchés, sans voyelles, dans les pages des six ouvrages ; tous sont trouvés, et le livre annoncé est le bon. La recherche ignore les voyelles.
2. **Attributions** :
   - 02 : l'avis « sunna » prêté à al-Ḥaṭṭāb ne se trouve pas dans le passage lu ; il ne lui est pas attribué (n° 1347).
   - 03 : la remarque d'al-Ḥaṭṭāb sur La Mecque est placée avec le lieu de la prière, et non dans la fiche 02 ; l'alerte le dit.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches, avec deux réserves : le statut de la répétition (02) est discuté, et le takbīr en chemin (03) n'est pas traité par al-Dardīr ni al-Dasūqī.
   - **Mashhūr** : 03 (Ibn Bashīr), 04c, 05, 06.
   - **Rājiḥ** : 03, temps jusqu'au déclin du soleil ; le mot n'est pas dans le passage, l'alerte le dit.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 01 (sunna limitée aux deux premiers cas) et 03 (La Mecque).
   - **Hukm** : `sunna` (01, 02), `mandub` (03, 04, 04b, 06), `makruh` (04c ; 05, pour le fait d'empêcher).
4. **Divergences notables** :
   - 01 : demander davantage sans manquer d'eau : permis (al-Lakhmī), invocation seulement (Ibn Rushd), recommandé (al-Dasūqī, ʿUlaysh).
   - 02 : répéter : sunna (al-Dardīr, al-Amīr), recommandé (al-ʿAdawī), permis (ar-Rammāṣī, al-Bannānī).
   - 03 : en chemin : takbīr (Ibn Bashīr), demande de pardon (al-Kharashī), ni l'un ni l'autre à voix haute (Ibn al-Mājishūn).
   - 04b : la femme âgée, avec ou sans attrait (ʿUlaysh, al-ʿAdawī).
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire, sauf « تَخَشُّع » (04) : le glossaire le définit pour un autre passage (« réel, non affiché »), alors qu'il s'agit ici de le montrer.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. La fiche 05 est écrite au passé et précise qu'elle n'est pas une consigne actuelle.

## Anomalies n° 1344 à 1350

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1344 | 01 | Al-Dardīr (21604/404) : « لَا يُصَلِّ إلَيْهِ ». | **Corrigé** d'après al-Kharashī et ʿUlaysh : « لَا يَصِلُ إلَيْهِ ». |
| 1345 | 01 | Al-Mawwāq (21611/740) : « بِأَنَّ الدُّعَاءَ سُنَّةٌ الصَّلَاةِ ». | **Corrigé** d'après Mawāhib : « بِأَنَّهُ الدُّعَاءُ لَا سُنَّةُ الصَّلَاةِ ». |
| 1346 | 01 | Al-ʿAdawī (91/464) : « اسْتِنَانًا وَالِاسْتِسْقَاءِ سُنَّةً », pour distinguer deux prières. | **Corrigé** par le sens et d'après al-Kharashī : « نَدْبًا » pour la pluie. |
| 1347 | 02 | Le glossateur de Tatāʾī, par al-ʿAdawī (91/464), prête à al-Ḥaṭṭāb l'avis que répéter est une sunna. | **Précisé** : absent de Mawāhib 569/756. |
| 1348 | 04 | « بِذْلَة » : « i » chez al-Ḥaṭṭāb, « a » chez ʿUlaysh. | **Précisé** : la fiche suit al-Ḥaṭṭāb. |
| 1349 | 05 | Mawāhib (569/756) : « وَالتَّطَوُّفِ بِصَلِيبِهِمْ شِرْكِهِمْ » ; al-Kharashī : « التَّطَوُّقِ ». | **Précisé** d'après at-Tawḍīḥ et al-ʿAdawī ; règle inchangée. |
| 1350 | 06 | ʿUlaysh (21614/464) : « الْمُوَحِّدِينَ ». | **Précisé** : « الْمَخْلُوقِينَ » chez les trois autres. |

Total : 1 350 ; prochain n° = 1351. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p46.js, glossaire-p3.js : OK.
- `verif.js` : 1 845 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 569 | B 1 569 | C 1 569 | D 1 569.
  - Unité 229 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 227 était C) ; aucune position répétée de suite ; dernière réponse : C.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 519 fiches, erreurs 0, anomalies 0 ; rendu des 8 fiches de l'unité : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 230 = sal-01-20-07, -08, -09, -09b, -09c, -09d, -10 et -10b (8 fiches : invocation, vêtement retourné, jeûne, aumône, repentir). Sources : Mawāhib t. 2, p. 207 (Shamela 569/757) ; al-Dardīr / al-Dasūqī t. 1, p. 406–407 (Shamela 21604/405–406) ; al-Kharashī 91/465–466 ; al-Mawwāq 21611/743–745 ; ʿUlaysh 21614/464–465 ; at-Tawḍīḥ 14442/592–594. À la suite dans `sal-01-p46.js`.
- **10b, à lire de près :** al-Dardīr dit que l'imam commande le jeûne et l'aumône ; al-Dasūqī (21604/405) conclut autrement : il commande l'aumône, **non** le jeûne. Le rapport de l'unité 228 ne citait qu'al-Dardīr.

Puis unité 231 : -11, -11b, synthèse et audit.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 229)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -19 ✓ | sal-01-20 : 01 à 06 ✓ (8 fiches sur 18)
Données : plan-p3.js v1.3 | manifeste.js v1.83 | glossaire-p3.js v2.31 | sal-01-p46.js v46.2
Quiz : A 1 569 | B 1 569 | C 1 569 | D 1 569 ; dernière réponse : C
Anomalies : 1 350 ; prochain n° = 1351 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 230 = sal-01-20-07 à -10b (8 fiches), Mawāhib t. 2, p. 207 ; al-Dardīr t. 1, p. 406–407
Textes attendus : aucun (lecture sur Shamela)
```
