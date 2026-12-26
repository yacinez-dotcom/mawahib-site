# Rapport de vérification — unité 330 (2026-12-27) : fin de la partie saw-01-04, synthèse et audit

**Unité :** fiches saw-01-04-16, -16b, -16c, -17, -18 (5 fiches) et synthèse saw-01-04-syn (tableau des 27 règles, quiz de 10 questions). **La partie saw-01-04 (quand on doit rattraper, et quand on doit aussi expier) est terminée.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 436–437 (Shamela 569, pages 986–987).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 530–531 (Shamela 21604, pages 529–530).
**Témoins :** al-Kharashī et al-ʿAdawī (91/608–610) ; al-Mawwāq (21611/1024–1025) ; ʿUlaysh (21614/662–664).

**Fichiers :**
- `data/lecons/saw/saw-01-p4.js` v1.3 (≈ 138 Ko) ; figé : la partie saw-01-05 ouvrira `saw-01-p5.js` ;
- inchangés : le glossaire (aucun terme nouveau), le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite330\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 5 fiches
1. **Traçabilité** : 21 fragments arabes cherchés dans le texte des pages lues : 21 trouvés. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 16c, une phrase sur la dette du mari remplacée par ce que dit ʿAbd al-Ḥaqq ; 17, un conseil qui ne venait pas des textes retiré ; 18, l'exemple placé au lycée plutôt qu'au collège.
3. **Segments sans « ص »** : 16b et 16c ; les fiches suivent al-Dardīr et les témoins.
4. **Statuts** : mashhūr : 16, 18. Rājiḥ : 18. Muʿtamad confirmé pour 16, 16b, 16c (le remboursement) et 18 ; **non tranché pour 17** : al-Dardīr cite les deux lectures sans choisir. Tarjīḥ d'al-Ḥaṭṭāb : 18 (lecture de la phrase). `wajib` 4, `mubah` 1.
5. **Divergences** : 16, 16c (la femme doit-elle avancer l'expiation ?), 17, 18 (forcer quelqu'un à manger).
6. **Choix de rédaction** : sujet grave ; mots simples ; les fiches disent que la personne forcée n'a commis aucune faute, et l'alerte précise qu'elles ne reconnaissent aucun droit de forcer. Non repris : les règles sur la femme esclave (droit ancien), les peines, et une explication de l'avis d'al-Qābisī qui met en doute la contrainte subie (91/610). La fiche 17 signale cette dernière omission.
7. **Encouragement à demander de l'aide** (16) : choix pédagogique, qui ne vient pas des textes ; il est dans l'exemple et dans les erreurs fréquentes, pas dans la règle.

## Audit de la partie saw-01-04
- **Plan et fiches** : 27 segments, 27 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Termes identiques au glossaire (0 écart). Chaque fiche a au moins 3 questions, dont une mise en situation.
- **Renvois** : aucun renvoi interne cassé. 07 annonce les excuses proches et éloignées dans la partie suivante (saw-01-05).
- **Anomalies** : n° 1836 à 1838 (plan) et 1877 à 1884, toutes citées dans leur fiche.
- **Statuts** : `wajib` 19, `mubah` 2, `haram` 5, `mandub` 1.
- **Muʿtamad** : non tranché pour 17 ; confirmé pour les autres. **Tarjīḥ d'al-Ḥaṭṭāb** : 04, 06b, 08, 12, 18.
- **Quiz** : 92 questions, synthèse comprise ; aucune position de réponse répétée deux fois de suite.
- **Limite** : l'audit contrôle la cohérence entre les fichiers. Les citations des unités 327 à 329 n'ont pas été recherchées de nouveau.

## Synthèse
Chaque réponse du quiz a été comparée à la règle pratique de la fiche citée : 01, 03, 04, 05, 06b, 07 et 09, 11, 13 et 14, 15, 16.

## Anomalies (2 nouvelles)
- 1883 (16b) : al-Mawwāq 21611/1024 « فَلَيْسَ لَهُ الْإِطْعَامُ » ; il manque sans doute « إلَّا », d'après al-Dardīr (21604/529) et al-Kharashī (91/608). Résolue.
- 1884 (16c) : al-Dasūqī 21604/530 « لَا تُعْطِي الْأَقَلَّ » ; lire « تُعْطَى الْأَقَلَّ », d'après ʿUlaysh (21614/663). Résolue.

Dernier n° 1884 (n° 1717 annulé), soit 1 883 anomalies ; prochain n° = 1885. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p4.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 143 termes.
- `quizstat.js` (tout le cours) : A 2 222 | B 2 221 | C 2 219 | D 2 215. Unité 330 : 25 questions (15 + synthèse 10) ; dernière réponse : C. Les 25 réponses désignées ont été relues.
- Contrôle du site : 2 154 fiches chargées, erreurs 0, anomalies 0 ; rendu des 28 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran.

## Verdict
5 fiches et 1 synthèse `verifie`. Partie saw-01-04 close.

## Suite
Prochaine unité : 331 = début de saw-01-05. Sources : Mawāhib t. 2, à partir de la p. 437 (569/987) ; al-Dardīr / al-Dasūqī t. 1, p. 531 (21604/530) ; al-Kharashī 91/610 ; al-Mawwāq 21611/1026 ; ʿUlaysh 21614/664. Ouvrir `saw-01-p5.js` (et l'inscrire au manifeste).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 330)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 à -04 ✓ | bāb saw-01 : 103 fiches sur 159 | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.106 | glossaire-p3.js v2.114 | saw-01-p1.js v1.4, p2, p3 et p4 v1.3 figés
Quiz : A 2 222 | B 2 221 | C 2 219 | D 2 215 ; dernière réponse : C
Anomalies : dernier n° 1884 (n° 1717 annulé) ; prochain n° = 1885 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 331 = début de saw-01-05, Mawāhib t. 2, p. 437 et suivantes
Textes attendus : aucun (lecture sur Shamela)
```
