# Rapport de vérification — unité 223 (2026-12-24) : synthèse de la prière des deux fêtes et audit de fin de faṣl

**Unité :** fiche de synthèse sal-01-18-syn (tableau des 46 règles, quiz de 8 questions), à la suite dans `sal-01-p45.js`.
**Source :** les 46 fiches du faṣl sal-01-18, déjà vérifiées (unités 217 à 222) ; aucun texte nouveau.

**Fichiers :**
- `data/lecons/sal/sal-01-p45.js` v45.3 (≈ 121 Ko) ;
- inchangés : plan-p3.js v1.1, glossaire-p3.js v2.29, manifeste.js v1.82, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite223\` sur le PC. Rapports des unités 221 à 223 non enregistrés dans le Projet, qui est plein.

## Audit de fin de faṣl
- **Anomalies du faṣl (n° 1305 à 1330)** : toutes corrigées ou précisées ; aucune ne reste ouverte.
- **Alertes en attente** : nouvelle recherche par mots-clés, pour les huit, dans al-Dhakhīra (1717, pages à partir de 700) et at-Tawḍīḥ (14442, pages de 250 à 680), limitée aux pages déjà chargées : aucun témoin. Les 8 restent ouvertes ; aucune n'est bloquante.
- **Plan et fiches** : 46 segments, 46 fiches, toutes `verifie` ; titres, titres arabes et matn identiques au plan (0 écart). Aucun renvoi interne vers une fiche absente. Chaque question a 4 choix différents.
- **Correction faite pendant le faṣl** : fiche 02, précision non sourcée retirée (unité 221).
- **Statuts du faṣl** : `mandub` 30, `sunna` 12, `makruh` 3, `wajib` 1.

## Contrôles
1. **Traçabilité** : chaque réponse du quiz renvoie à la fiche qui la fonde ; les 8 réponses ont été comparées à la règle pratique de cette fiche.
2. **Attributions et statuts** : le tableau est tiré des fiches par le site ; rien n'y est réécrit.
3. **Compréhension** : deux mises en situation sur huit questions.

## Contrôles techniques
- `node --check` : sal-01-p45.js : OK.
- `verif.js` : p45 (24 fiches, synthèse comprise), 1 840 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 542 | B 1 542 | C 1 542 | D 1 542.
  - Synthèse (8 questions) : 2 par position ; première réponse : D (la dernière de l'unité 222 était A) ; aucune position répétée ; dernière réponse : A.
- `controle_site.py` : données de tout le site : 1 494 fiches de règles, erreurs 0, anomalies 0 ; rendu de la synthèse : tableau de 46 lignes, termes coupés 0, quiz en échec 0, erreurs JS 0. Les 46 fiches du faṣl ont été rendues sans erreur à l'unité 222.

## Verdict
Faṣl sal-01-18 terminé : 46 fiches et la synthèse.

## Suite
Prochaine unité : 224 = plan du faṣl sal-01-19, la prière de l'éclipse. Sources : Mawāhib t. 2, à partir de la p. 199 (Shamela 569/749) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 401 (Shamela 21604/400) ; al-Kharashī à partir de 91/459 ; ʿUlaysh à partir de 21614/457 ; at-Tawḍīḥ à partir de 14442/588.
Il restera ensuite deux fuṣūl dans le Kitāb al-Ṣalāt (20 et 21). Avant le kitāb suivant, l'étape 2 du chargement par kitāb (`etape2-chargement-par-kitab.md`) demande l'accord de l'utilisateur, car elle touche B0, B2, B6 et B7.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 223)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -18 ✓
Données : plan-p3.js v1.1 | manifeste.js v1.82 | glossaire-p3.js v2.29 | sal-01-p45.js v45.3 (≈ 121 Ko)
Quiz : A 1 542 | B 1 542 | C 1 542 | D 1 542 ; dernière réponse : A
Anomalies : 1 330 ; prochain n° = 1331 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 224 = plan du faṣl sal-01-19 (la prière de l'éclipse), Mawāhib t. 2, à partir de la p. 199
Textes attendus : aucun (lecture sur Shamela)
```
