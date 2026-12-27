# Rapport de vérification — unité 345 (2026-12-27) : ce qui est déconseillé pendant la retraite

**Unité :** fiches saw-02-03-01, -02, -02b, -02c, -03, -04, -05, -05b (8 fiches). Début de la partie saw-02-03.
**Source :** Mawāhib al-Jalīl, t. 2, p. 461–462 (Shamela 569, pages 1011–1012).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 547–548 (Shamela 21604, pages 546–547).
**Témoins :** al-Kharashī et al-ʿAdawī (91/628–629) ; al-Mawwāq (21611/1061–1063) ; ʿUlaysh (21614/695–697).

**Fichiers :**
- `data/lecons/saw/saw-02-p2.js` v1.0 (nouveau, ≈ 41 Ko) ; `saw-02-p1.js` figé ;
- `data/manifeste.js` v1.111 (ajout de ce fichier) ;
- inchangés : le code, le plan, le glossaire (v2.123 ; aucun terme nouveau).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite345\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 38 fragments arabes. Les citations ont été cherchées par outil dans les pages lues et constatées, après correction de l'une d'elles (01 : un mot de l'édition avait été sauté). Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 05b, la position d'al-Ajhūrī était rapportée à l'envers : corrigée d'après al-ʿAdawī (91/629). 02b, une affirmation sur les mosquées d'autrefois, absente des textes, retirée.
3. **Segments sans « ص » propre** : 01, 02b, 02c, 05b ; les fiches le disent en alerte.
4. **Statuts** : mashhūr : 04. Muʿtamad confirmé pour les huit. `makruh` 8.
5. **Tarjīḥ d'al-Ḥaṭṭāb** : 05 (« déconseillé » ne vaut qu'à l'intérieur de la mosquée ; dehors, ce n'est pas permis).
6. **Divergences** : 01, 02, 02c, 03, 04, 05, 05b.
7. **Silences des textes signalés** : 03 (téléphone, travail à distance), 05b (microphone). **Choix de rédaction signalés** : 01, 02b, 05b.

## Anomalies (4 nouvelles)
- 1945 (02) : Mawāhib 569/1011 « قَالَ: لَا أَرَى ذَلِكَ » ; al-Mawwāq « ثُمَّ قَالَ », qui montre que Mālik a changé d'avis. Résolue.
- 1946 (02c) : al-Mawwāq 21611/1062, « وَاشْتِغَالِهِ » collé à la citation de la Mudawwana ; il appartient au texte de Khalīl. Résolue.
- 1947 (03) : ʿUlaysh 21614/696 « لِقُوَّتِهِ » ; lire « لِقُوتِهِ ». Résolue.
- 1948 (05) : ʿUlaysh 21614/697 « كَانَ خَارِجًا » ; il manque « فَإِنْ ». Résolue.

Citées aussi : 1918 (02), 1919 (03, le sens change), 1920 (04). Dernier n° 1948 (n° 1717 annulé), soit 1 947 anomalies ; prochain n° = 1949. Non résolus : 58, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-02-p2.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 155 termes.
- `quizstat.js` (tout le cours) : A 2 307 | B 2 306 | C 2 306 | D 2 303. Unité 345 : 24 questions ; dernière réponse : C. Les 24 réponses désignées ont été relues ; aucune position répétée deux fois de suite.
- Contrôle du site : 2 250 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; saw-02-03-04 regardée à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 346 = saw-02-03-06 à -11 (8 fiches), synthèse et audit de la partie. Sources : Mawāhib t. 2, p. 462–463 (569/1012–1013) ; al-Dardīr / al-Dasūqī 21604/547–548 ; al-Kharashī 91/629–630 ; al-Mawwāq 21611/1063–1064 ; ʿUlaysh à partir de 21614/697.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 345)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01 ✓ (159 fiches) | saw-02-01 et -02 ✓ | saw-02-03 : 01 à 05b ✓ (8 fiches sur 16) | bāb saw-02 : 40 sur 62
Données : plan-p4.js v1.1 | manifeste.js v1.111 | glossaire-p3.js v2.123 | saw-01-p1 à p7 et saw-02-p1 figés | saw-02-p2.js v1.0
Quiz : A 2 307 | B 2 306 | C 2 306 | D 2 303 ; dernière réponse : C
Anomalies : dernier n° 1948 (n° 1717 annulé) ; prochain n° = 1949 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 346 = saw-02-03-06 à -11, synthèse et audit
Textes attendus : aucun (lecture sur Shamela)
```
