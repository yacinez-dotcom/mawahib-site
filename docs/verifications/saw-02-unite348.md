# Rapport de vérification — unité 348 (2026-12-27) : reprendre sa retraite après une excuse ; synthèse, audit et bilan ; fin du Kitāb al-Ṣiyām

**Unité :** fiches saw-02-04-04c, -04d, -04e, -05, -05b, -06 (6 fiches) et synthèse saw-02-04-syn (tableau des 14 règles, quiz de 10 questions). **La partie saw-02-04 (14 fiches), le bāb saw-02 (62 fiches, 4 synthèses) et le Kitāb al-Ṣiyām (221 fiches, 11 synthèses) sont terminés.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 464 (Shamela 569, page 1014) ; al-Lakhmī cité depuis 569/1005.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 551–552 (Shamela 21604, pages 550–551).
**Témoins :** al-Kharashī et al-ʿAdawī (91/632–633) ; al-Mawwāq (21611/1066–1067) ; ʿUlaysh (21614/705–707).

**Fichiers :**
- `data/lecons/saw/saw-02-p2.js` v1.3 (≈ 155 Ko), complet ;
- inchangés : le code, le plan, le manifeste (v1.111), le glossaire (v2.124 ; aucun terme nouveau).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite348\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 6 fiches
1. **Traçabilité** : 29 fragments arabes relevés par l'outil ; les citations et les textes d'édition ont été cherchés et constatés dans les pages lues. Les phrases en français ont été relues, sans outil.
2. **Segments sans « ص » propre** : 04c, 04d, 04e, 05b ; les fiches le disent en alerte.
3. **Statuts** : muʿtamad confirmé pour les six ; mashhūr en 06 seulement. En 04e, rester à la mosquée quand seul le jeûne est empêché est l'avis le plus fort pour al-Dardīr, contre la Mudawwana telle que la lisent at-Tawḍīḥ et al-Lakhmī ; la fiche donne les deux.
4. **Statuts juridiques** : `wajib` 5, `mubah` 1 (05b).
5. **Divergences** : 04d, 04e, 05, 05b, 06.
6. **Choix de rédaction signalés** : 04c (appeler les secours), 04d (avis du médecin), 04e (maladie contagieuse).

## Audit de la partie saw-02-04
- **Plan et fiches** : 14 segments, 14 fiches, toutes `verifie`, dans le même ordre ; titres et matn identiques au plan, termes identiques au glossaire (0 écart).
- **Renvois** : aucun renvoi cassé. **Anomalies** du plan : toutes citées dans leur fiche.
- **Statuts** : `mandub` 7, `wajib` 6, `mubah` 1. **Muʿtamad** : confirmé pour 13 ; non confirmé pour 04.
- **Quiz** : 52 questions, synthèse comprise ; aucune position de réponse répétée deux fois de suite.

## Bilan du bāb saw-02
Le même audit a été relancé sur les quatre parties : 62 fiches et 4 synthèses, 0 écart avec le plan et le glossaire, 0 renvoi cassé, 226 questions sans position répétée.

| Partie | Fiches | Questions |
|---|---|---|
| 01 | 16 | 58 |
| 02 | 16 | 58 |
| 03 Déconseillé et permis | 16 | 58 |
| 04 Recommandé, nuit du destin, reprise | 14 | 52 |

Muʿtamad non confirmé : 11 fiches (10 en saw-02-01, 1 en saw-02-04).

**Limite :** l'audit contrôle la cohérence entre les fichiers. Il ne refait pas la recherche des citations des unités précédentes.

## Anomalies (4 nouvelles)
- 1958 (04e) : Ibn al-Ḥājib cité de deux façons : l'avis répandu est de rester (al-Dasūqī 21604/551) ou de sortir (texte reproduit par ʿUlaysh 21614/706). Original non lu. **Non résolue.**
- 1959 (04e) : al-Mawwāq 21611/1066 « رَمَضَانُ لَا يَحُوجُهُ » ; lire « مَرَضُهُ ». Résolue par le contexte.
- 1960 (05b) : al-ʿAdawī 91/633 « وَمَكَّنَهُ لَيْلَةَ الْعِيدِ » ; lire « وَمُكْثُهُ », texte de Khalīl. Résolue.
- 1961 (06) : al-Dasūqī 21604/551 « بَلْ يُفِدْهُ شَرْطُهُ » ; lire « لَمْ يُفِدْهُ », d'après la suite de la phrase. Résolue.

Citées aussi : 1927 (05b), 1928 (06). Dernier n° 1961 (n° 1717 annulé), soit 1 960 anomalies ; prochain n° = 1962. Non résolus : 59, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-02-p2.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 156 termes.
- `quizstat.js` (tout le cours) : A 2 328 | B 2 328 | C 2 327 | D 2 325. Unité 348 : 28 questions (18 + synthèse 10) ; dernière réponse : D. Les 28 réponses désignées ont été relues.
- Contrôle du site : 2 272 fiches chargées, erreurs 0, anomalies 0 ; rendu des 15 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran.

## Verdict
6 fiches et 1 synthèse `verifie`. Partie saw-02-04, bāb saw-02 et Kitāb al-Ṣiyām clos.

## Suite
Prochaine unité : 349 = squelette du Kitāb al-Ḥajj, préfixe `haj`. Sources : Mawāhib t. 2, après la p. 464 (569/1015) ; al-Dardīr / al-Dasūqī t. 2 (21604/552) ; al-Kharashī 91/633–634 ; al-Mawwāq 21611/1068 ; ʿUlaysh 21614/708. À prévoir : fichier de plan et manifeste ; ouvrir `glossaire-p4.js` avant que glossaire-p3.js (≈ 196 Ko) n'atteigne 200 Ko.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 348)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01 ✓ (159 fiches) | saw-02 ✓ (62 fiches) | haj : squelette à faire
Données : plan-p4.js v1.1 | manifeste.js v1.111 | glossaire-p3.js v2.124 | saw-02-p2.js v1.3 (complet)
Quiz : A 2 328 | B 2 328 | C 2 327 | D 2 325 ; dernière réponse : D
Anomalies : dernier n° 1961 (n° 1717 annulé) ; prochain n° = 1962 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 349 = squelette du Kitāb al-Ḥajj
Textes attendus : aucun (lecture sur Shamela)
```
