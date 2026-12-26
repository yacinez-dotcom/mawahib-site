# Rapport de vérification — unité 331 (2026-12-27) : ceux qui se sont crus autorisés à rompre (1)

**Unité :** fiches saw-01-05-01 à -08 (8 fiches). Début de la partie saw-01-05.
**Source :** Mawāhib al-Jalīl, t. 2, p. 437–438 (Shamela 569, pages 987–988).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 531–532 (Shamela 21604, pages 530–531).
**Témoins :** al-Kharashī et al-ʿAdawī (91/610–611) ; al-Mawwāq (21611/1020 et 1026–1029) ; ʿUlaysh (21614/664–666).

**Fichiers :**
- `data/lecons/saw/saw-01-p5.js` v1.0 (nouveau, ≈ 38 Ko) ;
- `data/manifeste.js` v1.107 (ajout de saw-01-p5.js ; saw-01-p4.js figé) ;
- `data/glossaire-p3.js` v2.115 (1 terme : تَأْوِيلٌ بَعِيد) ; ≈ 193 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite331\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : 33 fragments arabes. 31 citations trouvées dans le texte des pages lues ; deux d'entre elles (05, 06) ont d'abord été coupées au mauvais endroit, corrigées, puis retrouvées. Les deux autres fragments sont des corrections proposées (« lire… ») : l'une se trouve chez al-Kharashī, l'autre (« فَلَمْ يُذْنِبْ », n° 1886) est une proposition et n'est attestée dans aucun témoin lu.
2. **Corrections à la relecture** : 05, l'excuse est « plus solide que les trois précédentes », et non « la plus solide de toutes ».
3. **Statuts** : mashhūr : 01, 08. Rājiḥ : 07 (« أَظْهَرُ الْأَقْوَالِ », Ibn Rushd). Muʿtamad confirmé pour les huit ; en 03, il est **contraire au sens apparent de Khalīl**, et la règle pratique le suit. Tarjīḥ d'al-Ḥaṭṭāb : 03 à 08. `wajib` 8.
4. **Divergences** : 01 (celui que l'on a forcé et qui continue), 03, 07 (y a-t-il péché ?), 08.
5. **Choix de rédaction** : chaque fiche donne d'abord la bonne règle (ce jeûne était valable, ou il fallait s'arrêter), puis l'excuse. 04 et 08, les exemples distinguent la fatigue et la crainte d'une vraie maladie, traitée plus loin (saw-01-06).
6. **À reprendre à l'unité 332** : la fiche saw-01-01-11 dit que celui que l'on n'a pas cru expie « sans discussion possible (fiche saw-01-05-09) ». Or Ashhab, Ibn ʿAbd as-Salām et al-Ḥaṭṭāb (p. 438–439) en discutent. Formule à vérifier et à corriger avec la fiche 09.

## Anomalies (2 nouvelles)
- 1885 (03) : Mawāhib 569/987–988 « إِنْ لَمْ يُقِلْ أَحَدٌ » ; lire « إِذْ لَمْ يَقُلْ أَحَدٌ », d'après al-Kharashī (91/611). Résolue.
- 1886 (07) : Mawāhib 569/988 « وَمَنْ تَأَوَّلَ فَهِمَ بِذَنَبٍ » ; lire sans doute « فَلَمْ يُذْنِبْ ». Résolue d'après la suite de la phrase.

Citée aussi : 1839 (08). Dernier n° 1886 (n° 1717 annulé), soit 1 885 anomalies ; prochain n° = 1887. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p5.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 144 termes. Titres et termes identiques au plan et au glossaire (0 écart).
- `quizstat.js` (tout le cours) : A 2 228 | B 2 227 | C 2 225 | D 2 221. Unité 331 : 24 questions ; dernière réponse : D ; aucune position répétée. Les 24 réponses désignées ont été relues.
- Contrôle du site : 2 162 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 07 regardée à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 332 = saw-01-05-09, -10, -11, -11b, -12, -13, -14 (7 fiches), et correction de saw-01-01-11. Sources : Mawāhib t. 2, p. 438–441 (569/988–991) ; al-Dardīr / al-Dasūqī t. 1, p. 532–533 (21604/531–532) ; al-Kharashī 91/611–612 ; al-Mawwāq 21611/1029 ; ʿUlaysh 21614/666–667.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 331)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 à -04 ✓ | saw-01-05 : 01 à 08 ✓ (8 fiches sur 19 ; 111 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.107 | glossaire-p3.js v2.115 | saw-01-p1.js v1.4, p2, p3 et p4 v1.3 figés | saw-01-p5.js v1.0
Quiz : A 2 228 | B 2 227 | C 2 225 | D 2 221 ; dernière réponse : D
Anomalies : dernier n° 1886 (n° 1717 annulé) ; prochain n° = 1887 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 332 = saw-01-05-09 et suivantes, Mawāhib t. 2, p. 438–441
Textes attendus : aucun (lecture sur Shamela)
```
