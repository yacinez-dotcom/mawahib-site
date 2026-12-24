# Rapport de vérification — unité 231 (2026-12-24) : surérogatoires et prière pour les autres, synthèse de la prière pour la pluie et audit de fin de faṣl

**Unité :** fiches sal-01-20-11 et -11b, et fiche de synthèse sal-01-20-syn (tableau des 18 règles, quiz de 8 questions), à la suite dans `sal-01-p46.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 205 et 207 (Shamela 569, pages 755 et 757). Synthèse : les 18 fiches du faṣl, aucun texte nouveau.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 407 (Shamela 21604, page 406).
**Témoins :** al-Kharashī et al-ʿAdawī (91/466–467) ; al-Mawwāq (21611/740, 745) ; ʿUlaysh (21614/466) ; at-Tawḍīḥ (14442/592, 594).

**Fichiers :**
- `data/lecons/sal/sal-01-p46.js` v46.4 ;
- `data/plan-p3.js` v1.4 (titre de -11b corrigé, n° 1355) ;
- inchangés : glossaire-p3.js v2.32, manifeste.js v1.83, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite231\` sur le PC. Rapports des unités 221 à 231 non enregistrés dans le Projet, qui est plein.

## Audit de fin de faṣl
- **Anomalies du faṣl (n° 1342 à 1357)** : toutes corrigées ou précisées, toutes signalées dans la fiche concernée ; aucune ne reste ouverte.
- **Alertes en attente** : les 8 restent ouvertes ; aucune n'est bloquante. Pas de nouvelle recherche de témoins cette fois : celle de l'unité 227, le même jour, n'avait rien donné. Elles demandent d'autres ouvrages.
- **Plan et fiches** : 18 segments, 18 fiches, toutes `verifie` ; titres, titres arabes et matn identiques au plan (0 écart). Aucun renvoi vers une fiche absente. Chaque question a 4 choix différents.
- **Statuts du faṣl** : `mandub` 12, `makruh` 3, `sunna` 2, `mubah` 1.

## Contrôles (fiches 11 et 11b)
1. **Traçabilité** : les fragments arabes ont été cherchés, sans voyelles, dans les pages des ouvrages ; tous sont trouvés, sauf « الْمُحْتَاجِ », lecture proposée (n° 1356), et « لأجلهم », leçon citée d'at-Tawḍīḥ, relue sur la page.
2. **Attributions** : 11b, « وَفِيهِ نَظَرٌ » est d'al-Māzirī (al-Dasūqī, ʿUlaysh), non de Khalīl comme le disait le titre du plan.
3. **Statuts** :
   - **Muʿtamad** : confirmé (al-Dardīr) : 11 permis, même sur le lieu de prière ; 11b prière déconseillée, invocation demandée.
   - **Mashhūr** : 11 (at-Tawḍīḥ).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun.
4. **Divergences** : 11, celui qui a manqué la prière : au choix (Mālik, par al-Ḥaṭṭāb) ou recommandé (al-Dasūqī) ; 11b, celui qui se rend chez ceux qui manquent d'eau (al-Dasūqī, al-ʿAdawī).
5. **Synthèse** : chaque réponse du quiz comparée à la règle pratique de la fiche citée.

## Anomalies n° 1355 à 1357

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1355 | 11b | Titre du plan (unité 228) : « Khalīl juge cela discutable ». | **Corrigé** : al-Māzirī, d'après al-Dasūqī et ʿUlaysh. |
| 1356 | 11b | Al-Dasūqī (21604/406) : « لِمَحَلِّ الْمُخْتَارِ ». | **Corrigé** par le sens : « الْمُحْتَاجِ ». |
| 1357 | 11b | At-Tawḍīḥ (14442/592) : « لا لأجلهم » ou « لأجلهم » chez Ibn al-Ḥājib. | **Précisé** : même sens, le pronom change. |

Total : 1 357 ; prochain n° = 1358. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p46.js, plan-p3.js : OK.
- `verif.js` : 1 849 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 581 | B 1 581 | C 1 581 | D 1 581.
  - Unité 231 (16 questions) : 4 par position ; première réponse : A (la dernière de l'unité 230 était C) ; aucune position répétée de suite ; dernière réponse : D.
- `controle_site.py` : données de tout le site : 1 529 fiches, erreurs 0, anomalies 0 ; rendu des 18 fiches et de la synthèse (tableau de 18 règles) : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
Faṣl sal-01-20 terminé : 18 fiches et la synthèse.

## Suite
Prochaine unité : 232 = plan du faṣl sal-01-21, le lavage du défunt et la prière sur lui, dernier faṣl du Kitāb al-Ṣalāt dans ce plan. Sources : Mawāhib t. 2, à partir de la p. 207 (Shamela 569/757) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 407 (Shamela 21604/406) ; al-Kharashī à partir de 91/467 ; al-Mawwāq à partir de 21611/746 ; ʿUlaysh à partir de 21614/467. Si le faṣl est trop long pour une unité, le plan sera fait en plusieurs parties. Les fiches iront dans une nouvelle partie, `sal-01-p47.js` : `sal-01-p46.js` approche de 200 Ko.
Avant le kitāb suivant, l'étape 2 du chargement par kitāb (`etape2-chargement-par-kitab.md`) demande l'accord de l'utilisateur, car elle touche B0, B2, B6 et B7.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 231)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓
Données : plan-p3.js v1.4 | manifeste.js v1.83 | glossaire-p3.js v2.32 | sal-01-p46.js v46.4 (figé)
Quiz : A 1 581 | B 1 581 | C 1 581 | D 1 581 ; dernière réponse : D
Anomalies : 1 357 ; prochain n° = 1358 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 232 = plan du faṣl sal-01-21 (le défunt), Mawāhib t. 2, à partir de la p. 207
Textes attendus : aucun (lecture sur Shamela)
```
