# Rapport de vérification — unité 227 (2026-12-24) : l'ordre entre les prières, synthèse de la prière de l'éclipse et audit de fin de faṣl

**Unité :** fiche sal-01-19-15 et fiche de synthèse sal-01-19-syn (tableau des 17 règles, quiz de 8 questions), à la suite dans `sal-01-p46.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 204 (Shamela 569, page 754). Synthèse : les 17 fiches du faṣl, aucun texte nouveau.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 404–405 (Shamela 21604, pages 403–404).
**Témoins :** al-Kharashī et al-ʿAdawī (91/463) ; al-Mawwāq (21611/739) ; ʿUlaysh (21614/462) ; at-Tawḍīḥ (14442/591) ; al-Dhakhīra (1717/812).

**Fichiers :**
- `data/lecons/sal/sal-01-p46.js` v46.1 (≈ 54 Ko) ;
- inchangés : plan-p3.js v1.2, glossaire-p3.js v2.30, manifeste.js v1.83, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite227\` sur le PC. Rapports des unités 221 à 227 non enregistrés dans le Projet, qui est plein.

## Audit de fin de faṣl
- **Anomalies du faṣl (n° 1331 à 1341)** : toutes corrigées ou précisées ; aucune ne reste ouverte.
- **Alertes en attente** : nouvelle recherche par mots-clés, limitée aux pages déjà chargées des huit ouvrages (dont 262 pages d'al-Dhakhīra et 312 d'at-Tawḍīḥ) : aucun témoin nouveau. Les 8 restent ouvertes ; aucune n'est bloquante.
- **Plan et fiches** : 17 segments, 17 fiches, toutes `verifie` ; titres, titres arabes et matn identiques au plan (0 écart). Aucun renvoi vers une fiche absente. Chaque question a 4 choix différents.
- **Statuts du faṣl** : `mandub` 7, `sunna` 6, `makruh` 1, `fard` 1, `haram` 1, `wajib` 1.

## Contrôles (fiche 15)
1. **Traçabilité** : 8 fragments arabes, tous confirmés à la lecture des pages ; un est la lecture proposée (n° 1341).
2. **Correction à la relecture** : la première rédaction ne permettait de prier pour la pluie le jour de l'éclipse qu'en cas de besoin pressant. Les textes posent cette condition pour la fête seulement : éclipse et demande de pluie se font le même jour, l'éclipse d'abord (al-Kharashī, al-Dasūqī, ʿUlaysh).
3. **Statuts** :
   - **Muʿtamad** : confirmé (al-Dardīr) : obligation d'abord, « وُجُوبًا » ; le reste, « نَدْبًا ».
   - **Mashhūr** : aucun sur l'ordre lui-même.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun ; ses deux remarques sur l'heure de midi sont rapportées.
   - **Hukm** : `wajib`, pour l'obligation que l'on fait passer d'abord ; la fiche dit que le reste est recommandé.
4. **Divergence** : quelle obligation est visée : le défunt (at-Tawḍīḥ, al-Dardīr, ʿUlaysh) ; d'abord l'obligation individuelle (al-Kharashī).
5. **Synthèse** : chaque réponse du quiz comparée à la règle pratique de la fiche citée.

## Anomalie n° 1341

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1341 | 15 | ʿUlaysh (21614/462) : « كَقِتَالِ عَدُوٍّ فَجَاءُوا لِإِنْقَاذِ أَعْمَى ». | **Corrigé** : « فَجَأَ وَإِنْقَاذِ », deux exemples distincts, d'après al-Dardīr (21604/403). |

Total : 1 341 ; prochain n° = 1342. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p46.js : OK.
- `verif.js` : p46 (10 fiches, synthèse comprise), 1 841 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 561 | B 1 561 | C 1 561 | D 1 561.
  - Unité 227 (12 questions) : 3 par position ; première réponse : A (la dernière de l'unité 226 était C) ; aucune position répétée ; dernière réponse : C.
- `controle_site.py` : données de tout le site : 1 511 fiches de règles, erreurs 0, anomalies 0 ; rendu des 17 fiches et de la synthèse (tableau de 17 règles) : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
Faṣl sal-01-19 terminé : 17 fiches et la synthèse.

## Suite
Prochaine unité : 228 = plan du faṣl sal-01-20, la prière pour demander la pluie. Sources : Mawāhib t. 2, à partir de la p. 205 (Shamela 569/755) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 405 (Shamela 21604/404) ; al-Kharashī à partir de 91/463 ; ʿUlaysh à partir de 21614/462 ; at-Tawḍīḥ à partir de 14442/592.
Il restera ensuite un faṣl dans le Kitāb al-Ṣalāt (21). Avant le kitāb suivant, l'étape 2 du chargement par kitāb (`etape2-chargement-par-kitab.md`) demande l'accord de l'utilisateur, car elle touche B0, B2, B6 et B7.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 227)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -19 ✓
Données : plan-p3.js v1.2 | manifeste.js v1.83 | glossaire-p3.js v2.30 | sal-01-p46.js v46.1 (≈ 54 Ko)
Quiz : A 1 561 | B 1 561 | C 1 561 | D 1 561 ; dernière réponse : C
Anomalies : 1 341 ; prochain n° = 1342 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 228 = plan du faṣl sal-01-20 (la prière pour demander la pluie), Mawāhib t. 2, à partir de la p. 205
Textes attendus : aucun (lecture sur Shamela)
```
