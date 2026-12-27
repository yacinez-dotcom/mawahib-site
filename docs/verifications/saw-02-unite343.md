# Rapport de vérification — unité 343 (2026-12-27) : l'accord des proches ; une nuit ou un jour promis

**Unité :** fiches saw-02-02-01, -01b, -02, -02b, -03, -03b, -04, -05 (8 fiches). Début de la partie saw-02-02.
**Source :** Mawāhib al-Jalīl, t. 2, p. 458–459 (Shamela 569, pages 1008–1009).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 545–546 (Shamela 21604, pages 544–545).
**Témoins :** al-Kharashī et al-ʿAdawī (91/624–625) ; al-Mawwāq (21611/1057–1059) ; ʿUlaysh (21614/690–693).

**Fichiers :**
- `data/lecons/saw/saw-02-p1.js` v1.2 (≈ 120 Ko) ;
- inchangés : le code, le plan, le manifeste (v1.110), le glossaire (v2.122 ; aucun terme nouveau).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite343\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 34 fragments arabes, tous constatés dans les pages lues. Les phrases en français ont été relues, sans outil.
2. **Correction à la relecture** : 03, une citation d'al-Dardīr raccourcie (l'édition a « إنْ كَانَا », et non « إنْ كَانَ »).
3. **Segments sans « ص » propre** : 01, 01b, 02b, 03b ; les fiches le disent en alerte.
4. **Statuts** : `haram` 3 (01, 01b, 02b), `wajib` 3 (02, 03, 04), `mubah` 2 (03b, 05). Muʿtamad confirmé pour les huit. Aucun mashhūr nommé dans le passage pour ces règles.
5. **Tarjīḥ d'al-Ḥaṭṭāb** : aucun. En 02, ʿUlaysh déduit de ses mots quel avis est le plus fort ; la fiche le dit ainsi. En 03, il corrige un commentateur (la question est discutée).
6. **Divergences** : 01, 01b, 02b, 03, 03b, 05.
7. **Sujets sensibles** : 01 et 01b (l'accord dans le couple) disent que les textes ne parlent que de l'accord du mari ; 02 (divorce, deuil) garde un ton doux et ne décide pas pour une vraie famille.
8. **Droit ancien** : 03 et 03b, annoncé dans la règle et en alerte ; la partie de 01 et 01b sur les esclaves n'est pas reprise.

## Fiches précédentes corrigées
Des astérisques parasites s'affichaient à l'écran, car le site n'interprète pas la mise en gras : retirés de saw-02-01-03, saw-02-01-07 et saw-02-01-09. Aucun mot n'a changé. Une recherche dans toutes les fiches du cours n'en montre plus aucun.

## Anomalie (1 nouvelle)
- 1936 (03) : al-ʿAdawī 91/625 « وَكَانَ مُعَيَّنًا وَنَذْرَهُ لَهُ مَنْعُهُ » ; il manque « لَيْسَ », d'après al-Kharashī (91/624). Le sens s'inverse. Résolue.

Citées aussi : 1913 (02), 1914 (03). Dernier n° 1936 (n° 1717 annulé), soit 1 935 anomalies ; prochain n° = 1937. Non résolus : 58, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-02-p1.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 154 termes.
- `quizstat.js` (tout le cours) : A 2 293 | B 2 292 | C 2 291 | D 2 288. Unité 343 : 24 questions ; dernière réponse : B. Les 24 réponses désignées ont été relues ; aucune position répétée deux fois de suite.
- Contrôle du site : 2 234 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; saw-02-02-02 regardée à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 344 = saw-02-02-05b à -09b (8 fiches), synthèse et audit de la partie. Sources : Mawāhib t. 2, p. 459–460 (569/1009–1010) ; al-Dardīr / al-Dasūqī 21604/545–546 ; al-Kharashī 91/625 et suivantes ; al-Mawwāq 21611/1059 ; ʿUlaysh 21614/693.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 343)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01 ✓ (159 fiches) | saw-02-01 ✓ | saw-02-02 : 01 à 05 ✓ (8 fiches sur 16) | bāb saw-02 : 24 sur 62
Données : plan-p4.js v1.1 | manifeste.js v1.110 | glossaire-p3.js v2.122 | saw-01-p1 à p7 figés | saw-02-p1.js v1.2
Quiz : A 2 293 | B 2 292 | C 2 291 | D 2 288 ; dernière réponse : B
Anomalies : dernier n° 1936 (n° 1717 annulé) ; prochain n° = 1937 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 344 = saw-02-02-05b à -09b, synthèse et audit
Textes attendus : aucun (lecture sur Shamela)
```
