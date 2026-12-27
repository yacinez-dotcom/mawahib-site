# Rapport de vérification — unité 337 (2026-12-27) : trop tarder à rattraper ; synthèse et audit de saw-01-06

**Unité :** fiches saw-01-06-12, -12b, -12c, -12d (4 fiches) et synthèse saw-01-06-syn (tableau des 23 règles, quiz de 10 questions). **La partie saw-01-06 (ce qui est permis : le voyage, la maladie ; puis le rattrapage) est terminée.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 450–451 (Shamela 569, pages 1000–1001).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 537–538 (Shamela 21604, pages 536–537).
**Témoins :** al-Kharashī et al-ʿAdawī (91/617) ; al-Mawwāq (21611/1044–1045) ; ʿUlaysh (21614/676–678).

**Fichiers :**
- `data/lecons/saw/saw-01-p6.js` v1.3 (≈ 131 Ko) ; figé : la partie saw-01-07 ouvrira `saw-01-p7.js` ;
- `data/glossaire-p3.js` v2.120 (1 terme : كَفَّارَةُ التَّفْرِيطِ) ; ≈ 195 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite337\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 4 fiches
1. **Traçabilité** : 16 fragments arabes, tous retrouvés dans les pages lues. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 12b, ajout du cas de celle qui allaitait ; 08c (unité 335), une alerte annonçait « plus loin » la quantité à donner : elle renvoie maintenant à 12b. Rien d'autre n'a changé dans les fiches précédentes.
3. **Segments sans « ص »** : 12b, 12c, 12d ; les fiches le disent en alerte.
4. **Statuts** : mashhūr : 12 (la quantité). Muʿtamad confirmé pour les quatre. `wajib` 3, `mandub` 1 (12d).
5. **Divergences** : 12 (l'oubli, l'ignorance), 12b, 12c (le voyage), 12d.
6. **Choix de rédaction, signalés** : 12, l'argent n'est pas mentionné par les textes ; 12b, la fiche conseille de laisser le surplus au pauvre, alors que les textes permettent de le reprendre.

## Audit de la partie saw-01-06
- **Plan et fiches** : 23 segments, 23 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Termes identiques au glossaire (0 écart). Chaque fiche a au moins 3 questions, dont une mise en situation.
- **Renvois** : aucun renvoi cassé, aucun renvoi en attente. Les renvois annoncés dans saw-01-01-26 et saw-01-02-03 visent des fiches qui existent désormais ; ceux de saw-01-05-04, -05, -08 et -10 visent la partie elle-même.
- **Anomalies** : n° 1843 à 1845 (plan) et 1890 à 1902, toutes citées dans leur fiche.
- **Statuts** : `wajib` 13, `mubah` 5, `mandub` 3, `makruh` 1, `haram` 1.
- **Muʿtamad** : confirmé pour les 23 ; un point laissé ouvert en 09b. **Tarjīḥ d'al-Ḥaṭṭāb** : 04, 06b, 09b.
- **Quiz** : 86 questions, synthèse comprise ; aucune position de réponse répétée deux fois de suite.
- **Limite** : l'audit contrôle la cohérence entre les fichiers. Les citations des unités 334 à 336 n'ont pas été recherchées de nouveau.

## Synthèse
Chaque réponse du quiz a été comparée à la règle pratique de la fiche citée : 02, 04, 05, 06b, 08b, 08c, 09, 09b, 10, 12, 12b.

## Anomalies (2 nouvelles)
- 1901 (12c) : al-Dasūqī 21604/537 « عُذِرَ » ; lire « عُذْرٌ ». Résolue.
- 1902 (12d) : ʿUlaysh 21614/678 « فِي الطَّعَامِ الثَّانِي » ; lire « الْعَامِ », d'après al-Dardīr (21604/537). Résolue.

Dernier n° 1902 (n° 1717 annulé), soit 1 901 anomalies ; prochain n° = 1903. Non résolus : 58, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p6.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 151 termes.
- `quizstat.js` (tout le cours) : A 2 260 | B 2 258 | C 2 258 | D 2 254. Unité 337 : 22 questions (12 + synthèse 10) ; dernière réponse : C. Les 22 réponses désignées ont été relues.
- Contrôle du site : 2 196 fiches chargées, erreurs 0, anomalies 0 ; rendu des 24 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran.

## Verdict
4 fiches et 1 synthèse `verifie`. Partie saw-01-06 close.

## Suite
Prochaine unité : 338 = début de saw-01-07. Sources : Mawāhib t. 2, à partir de la p. 451 (569/1001) ; al-Dardīr / al-Dasūqī t. 1, p. 538 (21604/537) ; al-Kharashī 91/617–618 ; al-Mawwāq 21611/1045 ; ʿUlaysh 21614/678. Ouvrir `saw-01-p7.js` (et l'inscrire au manifeste).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 337)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 à -06 ✓ | bāb saw-01 : 145 fiches sur 159 | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.108 | glossaire-p3.js v2.120 | saw-01-p1 à p6 figés
Quiz : A 2 260 | B 2 258 | C 2 258 | D 2 254 ; dernière réponse : C
Anomalies : dernier n° 1902 (n° 1717 annulé) ; prochain n° = 1903 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 338 = début de saw-01-07, Mawāhib t. 2, p. 451 et suivantes
Textes attendus : aucun (lecture sur Shamela)
```
