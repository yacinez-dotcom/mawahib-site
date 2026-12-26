# Rapport de vérification — unité 297 (2026-12-26) : synthèse et audit de fin du faṣl zak-01-06

**Unité :** fiche de synthèse zak-01-06-syn (tableau des 22 règles, quiz de 8 questions), à la suite dans `zak-01-p9.js`. **Le faṣl zak-01-06 (mines et trésors enfouis) est terminé.**
**Source :** les 22 fiches du faṣl, aucun texte nouveau.

**Fichiers :**
- `data/lecons/zak/zak-01-p9.js` v1.2 (≈ 88 Ko) ;
- inchangés : le code, le plan, le manifeste, le glossaire (aucun terme nouveau).

**Livraison :** commit sur `main` (GitHub) ; copie prévue dans `livrables\unite297\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit de fin de faṣl
- **Plan et fiches** : 22 segments, 22 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Termes identiques au glossaire (0 écart). Champs dans l'ordre du gabarit (0 écart).
- **Renvois** : aucun vers une fiche absente ; les renvois internes au faṣl ont été relus avec leur contexte.
- **Anomalies du faṣl** : n° 1729 à 1756, toutes citées dans au moins une fiche. Le n° 1737 est rattaché aux fiches 11 et 18 dans le rapport 293, mais n'est cité que dans la fiche 11 ; sans effet sur la règle.
- **Alertes en attente** : les 8 restent ouvertes ; aucune ne vient de ce faṣl.
- **Statuts du faṣl** : `wajib` 14, `mubah` 7, `makruh` 1.
- **Muʿtamad** : confirmé pour 20 fiches ; non tranché en 06 et 09. Parmi les 20, il s'écarte de la lettre de Khalīl en 04 (second filon apparu avant la fin du premier), 13 (frais de voyage) et 17 (trésor trouvé par un autre).
- **Tarjīḥ d'al-Ḥaṭṭāb** : 03, 05, 07.
- **Calculs des exemples** : relus dans les 22 fiches, aucune erreur.
- **Quiz du faṣl** : 96 questions (synthèse comprise), aucune position de réponse répétée deux fois de suite.
- **Limite** : l'audit est un contrôle de cohérence entre les fichiers. Les citations n'ont pas été recherchées de nouveau dans les textes ; elles l'ont été unité par unité (294 à 296).

## Synthèse
Chaque réponse du quiz a été comparée à la règle pratique de la fiche citée : 03, 01 ; 04 ; 10 ; 13 ; 11b, 15 ; 14b ; 18 ; 19. Calculs relus : 12 + 11 = 23 ; 5/5 = 1 ; 200/40 = 5.

## Anomalies
Aucune nouvelle. Dernier n° employé : 1756 (n° 1717 annulé), soit 1 755 anomalies ; prochain n° = 1757. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p9.js : OK. `verif.js` : 2 071 termes, doublons 0 ; aucune erreur dans la zakât.
- `quizstat.js` (tout le cours) : A 2 021 | B 2 021 | C 2 021 | D 2 021. Synthèse : 8 questions, 2 par position ; première réponse : C (la dernière de l'unité 296 était D) ; dernière : B ; aucune position répétée.
- Contrôle du site : 1 955 fiches de règles chargées, erreurs 0, anomalies 0 ; rendu des 267 pages de la zakât (261 fiches et 6 synthèses) : termes coupés 0, quiz en échec 0, erreurs JS 0. Synthèse relue à l'écran.

## Verdict
Synthèse faite. Faṣl zak-01-06 terminé.

## Suite
Prochaine unité : 298 = squelette du faṣl zak-01-07 (à qui l'on donne la zakât, et comment). Source : Mawāhib t. 2, p. 342–364 (Shamela 569/892–914) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 492 (21604/491).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 297)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -06 ✓ (-06 : 22 fiches et synthèse) | zak-01-07 : squelette à faire
Données : plan-p3.js v1.17 | manifeste.js v1.98 | glossaire-p3.js v2.87 | zak-01-p1 à -p8 figés | zak-01-p9.js v1.2
Quiz : A 2 021 | B 2 021 | C 2 021 | D 2 021 ; dernière réponse : B
Anomalies : dernier n° 1756 (n° 1717 annulé) ; prochain n° = 1757 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 298 = squelette de zak-01-07, Mawāhib t. 2, p. 342–364
Textes attendus : aucun (lecture sur Shamela)
```
