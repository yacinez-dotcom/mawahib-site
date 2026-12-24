# Rapport de vérification — unité 233 (2026-12-24) : plan du faṣl sal-01-21 (les funérailles), seconde partie

**Unité :** squelette du faṣl sal-01-21, seconde partie : 87 segments, du convoi à la fin du faṣl. Aucune fiche. Avec l'unité 232, le faṣl compte 165 segments.
**Source :** Mawāhib al-Jalīl, t. 2, p. 227–254 (Shamela 569, pages 777–804).
**Croisement :** al-Sharḥ al-kabīr (matn et commentaire), t. 1, p. 418–430 (Shamela 21604, pages 417–429).
**Témoins :** al-Kharashī (91/481–501) ; al-Mawwāq (21611/772–808) ; ʿUlaysh (21614/486–524) ; Mukhtaṣar seul (11355/72–74).

**Fichiers :**
- `data/plan-p3.js` v1.6 (≈ 81 Ko) ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite233\` sur le PC. Rapports des unités 221 à 233 non enregistrés dans le Projet, qui est plein.

## Squelette
- **Composition :** 49 lemmes du « ص », réunis en 45 numéros (55 à 99) ; 1 segment tiré d'un même lemme (77b) ; 41 segments absents du « ص », pris dans le matn d'al-Dardīr. Avec les 59 de l'unité 232, on retrouve les 108 lemmes annoncés par `data/plan.js`.
- **Lemmes réunis (4) :** 61, 72, 81, 83.
- **Fin :** le faṣl s'arrête avant « بَابٌ تَجِبُ زَكَاةُ النَّعَمِ » (569/805, 21604/429). Le numéro 99, le dernier possible, est aussi le dernier segment.
- **Contenu :**
  - 55 à 60c : le convoi, et ce qui est recommandé dans la prière ;
  - 61 à 68 : place de l'imam, tombe, repas, condoléances, enterrement ;
  - 69 à 79 : ce qui est permis, dont la visite des tombes ;
  - 80 à 89 : ce qui est déconseillé, dont bâtir sur les tombes ;
  - 90 à 93b : ceux que l'on ne lave pas, et sur qui l'on ne prie pas ;
  - 94 à 96c : qui dirige la prière ;
  - 97 à 99 : la tombe, les cas rares, la valeur de cette prière.

## Contrôle des titres arabes
Chaque `titre_ar` a été cherché, sans voyelles ni espaces, dans les textes :

| Texte | Trouvés sur 87 | Écarts |
|---|---|---|
| ʿUlaysh (matn seul) | 86 | 58 : « وَمَرْأَةٍ » |
| Mukhtaṣar seul | 78 | 9 titres : variantes, notes insérées dans le texte, et 91b (n° 1362) |
| al-Kharashī | 60 | titres cités en morceaux ou coupés par le commentaire |
| al-Mawwāq | 52 | titres cités en morceaux, coupés ou non cités |
| « ص » de Mawāhib | 31 | segments absents, réunis ou complétés |
| Matn d'al-Dardīr | 14 | le commentaire est mêlé au matn ; relu en entier |

Les écarts avec le « ص » sont notés en commentaire du plan. Chaque titre français a été rédigé d'après le commentaire d'al-Dardīr.

## Anomalies n° 1362 à 1364

| N° | Segment | Constat | Résultat |
|---|---|---|---|
| 1362 | 91b | Mukhtaṣar seul (11355/73) : « إن رفع حيا », sans « لا ». | **Corrigé** : « لَا إنْ رُفِعَ حَيًّا », chez al-Dardīr, al-Kharashī et ʿUlaysh ; sans ce mot, la règle s'inverse. |
| 1363 | 59, 61 | « ص » de Mawāhib (569/777) : « وَيَسْتُرُهَا » et « وَوُقُوفٌ أَمَامَ الْوَسْطِ ». | **Corrigé** d'après ʿUlaysh et al-Dardīr : « وَسَتْرُهَا », « وَوُقُوفُ إمَامٍ بِالْوَسَطِ ». |
| 1364 | 98g, 98k | « وَلَا يُسْتَقْبَلُ بِهَا قِبْلَتُنَا … » est placé après la femme enceinte (98g). | **Précisé** : al-Dardīr (21604/428) dit que sa place est après 98k ; le plan garde l'ordre de Khalīl. |

Total : 1 364 ; prochain n° = 1365. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **61b :** la tombe en dos arrondi est l'avis de l'école ; la lecture « plate » est faible (al-Dardīr).
- **74 :** devancer le convoi est permis jusqu'au lieu d'enterrement ; jusqu'au lieu de prière, mieux vaut s'en abstenir.
- **79 :** le matn dit « permis » ; al-Dardīr : la visite des tombes est **recommandée**.
- **81 :** réciter le Coran sur la tombe : déconseillé si l'on en fait une sunna ; les auteurs tardifs n'y voient pas de mal (al-Dardīr). Donner les deux.
- **84c, 92f :** l'enfant mort-né. Sujet sensible : ton sobre.
- **84g :** l'hésitation porte sur la prière de l'imam ; al-Dardīr juge plus fort que c'est déconseillé.
- **88 :** long commentaire d'al-Ḥaṭṭāb (p. 241–247) sur les constructions.
- **91b :** al-Dardīr **contredit** Khalīl : le blessé mortellement n'est pas lavé, même relevé vivant. Al-Kharashī dit le contraire.
- **93 :** pas de prière sur un absent.
- **96c :** les femmes l'une après l'autre : jugé faible.
- **78, 92d, 95 :** esclaves, captifs, calife : droit classique, à traiter au passé.
- **98d à 98f :** cas rares et difficiles ; exposer ce que dit le texte, sans conduite à tenir médicale.

## Contrôles techniques
- `node --check` : plan-p3.js : OK.
- 165 identifiants pour le faṣl, tous distincts, en ordre, numéros 01 à 99 sans trou ; le plan s'affiche sur le site ; erreurs du socle 0, anomalies 0, erreurs JS 0.
- Quiz inchangés.

## Verdict
Plan du faṣl sal-01-21 complet (165 segments). Le squelette du Kitāb al-Ṣalāt est terminé.

## Suite
Prochaine unité : 234 = fiches sal-01-21-01, -01b, -02, -03, -04, -05, -05b et -06 (8 fiches). Sources : Mawāhib t. 2, p. 207–211 (Shamela 569/757–761) ; al-Dardīr / al-Dasūqī t. 1, p. 407–408 (Shamela 21604/406–407) ; al-Kharashī à partir de 91/467 ; al-Mawwāq à partir de 21611/746 ; ʿUlaysh à partir de 21614/467. Dans une nouvelle partie `sal-01-p47.js` (manifeste à mettre à jour). À 8 fiches par unité, le faṣl demande environ 21 unités (234 à 254), puis la synthèse.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 233)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : plan ✓ (165 segments), fiches à faire
Données : plan-p3.js v1.6 | manifeste.js v1.83 | glossaire-p3.js v2.32 | sal-01-p46.js v46.4 (figé)
Quiz : A 1 581 | B 1 581 | C 1 581 | D 1 581 ; dernière réponse : D
Anomalies : 1 364 ; prochain n° = 1365 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 234 = sal-01-21-01 à -06 (8 fiches), Mawāhib t. 2, p. 207–211 ; al-Dardīr t. 1, p. 407–408
Textes attendus : aucun (lecture sur Shamela)
```
