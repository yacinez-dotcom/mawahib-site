# Rapport de vérification — unité 292 (2026-12-26) : synthèse et audit de fin du faṣl zak-01-05

**Unité :** fiche de synthèse zak-01-05-syn (tableau des 58 règles, quiz de 8 questions), à la suite dans `zak-01-p8.js`. **Le faṣl zak-01-05 (marchandises, argent confié, dettes, waqf) est terminé.**
**Source :** les 58 fiches du faṣl, aucun texte nouveau.

**Fichiers :**
- `data/lecons/zak/zak-01-p8.js` v1.3 (≈ 118 Ko) ;
- inchangés : le code, le plan, le manifeste, le glossaire (aucun terme nouveau).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite292\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit de fin de faṣl
- **Plan et fiches** : 58 segments, 58 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Termes identiques au glossaire (0 écart). Champs dans l'ordre du gabarit (0 écart).
- **Renvois** : aucun vers une fiche absente.
- **Anomalies du faṣl** : n° 1653 à 1728. **Un doublon trouvé** : le n° 1717 (fiche 29, « مُخْدِمٍ » / « مُخْدَمٍ ») reprenait le n° 1663, relevé au squelette (unité 283). Le n° 1717 est annulé et n'est pas réemployé ; la fiche 29 renvoie au n° 1663. Le n° 1667 ne figure dans aucune fiche : il ne touche que le Mukhtaṣar seul (rapport 283).
- **Alertes en attente** : les 8 restent ouvertes ; aucune ne vient de ce faṣl.
- **Statuts du faṣl** : `wajib` 46, `mubah` 12.
- **Muʿtamad** : confirmé pour 53 fiches ; confirmé contre la lettre de Khalīl en 33b (comptée dans les 53) ; différent de Khalīl en 13 et 18 ; non tranché en 12 et 26 ; question sans objet en 33c.
- **Tarjīḥ d'al-Ḥaṭṭāb** : 03, 04, 05, 16, 18, 19, 23.
- **Quiz du faṣl** : 240 questions (synthèse comprise), aucune position de réponse répétée deux fois de suite.
- **Limite** : l'audit est un contrôle de cohérence entre les fichiers. Les citations n'ont pas été recherchées de nouveau dans les textes ; elles l'ont été unité par unité (284 à 291).

## Synthèse
Chaque réponse du quiz a été comparée à la règle pratique de la fiche citée : 01b ; 11, 07, 07b, 09 ; 06 ; 13 ; 23, 24b ; 24c ; 29c ; 32, 33. Calcul relu : 30 − 12 = 18.

## Anomalies
Aucune nouvelle. Dernier n° employé : 1728, dont un annulé (1717), soit 1 727 anomalies ; prochain n° = 1729. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p8.js : OK. `verif.js` : 2 062 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 997 | B 1 997 | C 1 997 | D 1 997. Synthèse : 8 questions, 2 par position ; première réponse : B (la dernière de l'unité 291 était C) ; dernière : C ; aucune position répétée.
- Contrôle du site : 1 933 fiches, erreurs 0, anomalies 0 ; rendu des 244 pages de la zakât (239 fiches et 5 synthèses) : termes coupés 0, quiz en échec 0, erreurs JS 0. Synthèse relue à l'écran. (Numéro d'une alerte de la fiche 29 corrigé ensuite ; syntaxe et gabarit revérifiés.)

## Verdict
Synthèse faite. Faṣl zak-01-05 terminé.

## Suite
Prochaine unité : 293 = squelette du faṣl zak-01-06 (mines et trésors enfouis). Source : Mawāhib t. 2, p. 334–342 (Shamela 569/884–892), 19 lemmes ; al-Dardīr t. 1, p. 486–492 (21604/485–491) ; premier segment : « وَإِنَّمَا يُزَكَّى مَعْدِنُ عَيْنٍ ».
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 292)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -05 ✓ (-05 : 58 fiches et synthèse) | zak-01-06 : squelette à faire
Données : plan-p3.js v1.16 | manifeste.js v1.97 | glossaire-p3.js v2.84 | zak-01-p1 à -p7 figés | zak-01-p8.js v1.3
Quiz : A 1 997 | B 1 997 | C 1 997 | D 1 997 ; dernière réponse : C
Anomalies : dernier n° 1728 (n° 1717 annulé) ; prochain n° = 1729 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 293 = squelette de zak-01-06, Mawāhib t. 2, p. 334–342
Textes attendus : aucun (lecture sur Shamela)
```
