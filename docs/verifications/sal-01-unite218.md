# Rapport de vérification — unité 218 (2026-12-24) : la prière des deux fêtes (takbīr oubliés, retardataire)

**Unité :** fiches sal-01-18-07, -08, -09, -10, -11, -12, -12b, à la suite dans `sal-01-p44.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 192–193 (Shamela 569, pages 742–743) : lemmes 07 à 12 ; 12b est absent du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 397–398 (Shamela 21604, pages 396–397).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/454–455) ;
- al-Mawwāq (21611/719–721) ;
- ʿUlaysh (21614/450–451) ;
- at-Tawḍīḥ (14442/579–582).

**Fichiers :**
- `data/lecons/sal/sal-01-p44.js` v44.2 (≈ 118 Ko) ;
- `data/glossaire-p3.js` v2.26, avec 1 terme (تَكْبِيرَةُ الْقِيَامِ) ;
- inchangés : plan-p3.js v1.1, manifeste.js v1.81, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite218\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les deux anomalies nouvelles sont, l'une précisée, l'autre corrigée.

## Contrôles
1. **Traçabilité** : 46 citations arabes contrôlées par empreintes, livre par livre.
   - 44 retrouvées dans les livres de l'unité ; « وَهُوَ الْأَظْهَرُ » retrouvé dans at-Tawḍīḥ (14442/581).
   - « لَمْ أَرَ فِيهِ نَصًّا » : collé au « ص » suivant dans le texte en ligne ; confirmé à la lecture (569/743).
   - Les 4 autres fragments sont les variantes de texte des n° 1310 et 1311, relevées à la lecture ou proposées.
2. **Attributions** : corrections à la relecture :
   - 07 : l'oubli dont on se souvient juste après la récitation est attribué à ʿUlaysh ; al-Dardīr ne parle que de « pendant » ;
   - 09 : « à voix basse », absent des textes, supprimé de l'exemple ;
   - 10 : la raison de l'absence du takbīr du lever est donnée d'après al-Kharashī ;
   - 11 : la réponse d'al-ʿAdawī est rendue plus exactement ;
   - 12b : le texte d'origine de la Mudawwana est donné comme cité par ʿUlaysh.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches ; en 12b, deux lectures, dont la première est dite la plus claire (al-Dasūqī, d'après al-ʿAdawī).
   - **Mashhūr** : 07, prosternation après le salut (at-Tawḍīḥ) ; 09, le retardataire dit les takbīr (al-Ḥaṭṭāb, al-Kharashī, at-Tawḍīḥ).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 10, le takbīr d'entrée n'est pas compté parmi les cinq.
   - **Hukm** : `wajib` pour 08 (continuer sans revenir) ; `sunna` pour les autres.
4. **Divergence notable** : 11, at-Tawḍīḥ juge plus clair de se lever sans takbīr et d'en dire six ; le Mukhtaṣar, al-Dardīr et al-Dasūqī retiennent sept avec celui du lever.
5. **Langue** : titres, titres arabes et matn repris du plan par script (7 sur 7) ; termes identiques au glossaire (0 écart).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1310 et 1311

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1310 | 07 | Mawāhib (569/742) : « إحْدَى الْمَسْأَلَتَيْنِ لِلسَّائِلِ الَّتِي ». | **Précisé** : lecture proposée « إحْدَى الْمَسَائِلِ الَّتِي » ; at-Tawḍīḥ (14442/580) parle aussi de plusieurs cas. |
| 1311 | 08 | ʿUlaysh (21614/450) : « وَإِنْ لَمْ يَرْكَعْ بِأَنْ رَكَعَ ». | **Corrigé** : « لَمْ » en trop ; la suite et al-Dardīr portent « بِأَنْ رَكَعَ ». |

Total : 1 311 ; prochain n° = 1312. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p44.js, glossaire-p3.js : OK.
- `verif.js` : p44 (22 fiches, synthèse comprise), 1 834 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 509 | B 1 509 | C 1 509 | D 1 509.
  - Unité 218 (28 questions) : 7 par position ; première réponse : A (la dernière de l'unité 217 était D) ; aucune position répétée ; dernière réponse : A.
  - Chaque fiche a une mise en situation. Les 28 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 463 fiches de règles, erreurs 0, anomalies 0 ; rendu des 15 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 219 = sal-01-18-13 à -20 (8 fiches : ce qui est recommandé la nuit et le jour de la fête). Sources : Mawāhib t. 2, p. 193–194 (Shamela 569/743–744) ; al-Dardīr / al-Dasūqī t. 1, p. 398–399 (Shamela 21604/397–398) ; al-Kharashī à partir de 91/455 ; al-Mawwāq à partir de 21611/721 ; ʿUlaysh à partir de 21614/451. À la suite dans `sal-01-p44.js`.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 218)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -17 ✓ | sal-01-18 : 01 à 12b ✓ (15 fiches sur 46)
Données : plan-p3.js v1.1 | manifeste.js v1.81 | glossaire-p3.js v2.26 | sal-01-p44.js v44.2 (≈ 118 Ko)
Quiz : A 1 509 | B 1 509 | C 1 509 | D 1 509 ; dernière réponse : A
Anomalies : 1 311 ; prochain n° = 1312 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 219 = sal-01-18-13 à -20 (8 fiches), Mawāhib t. 2, p. 193–194 ; al-Dardīr t. 1, p. 398–399
Textes attendus : aucun (lecture sur Shamela)
```
