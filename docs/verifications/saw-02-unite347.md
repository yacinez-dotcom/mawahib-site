# Rapport de vérification — unité 347 (2026-12-27) : ce qui est recommandé pendant la retraite ; la nuit du destin

**Unité :** fiches saw-02-04-01, -02, -02b, -02c, -03, -03b, -04, -04b (8 fiches). Début de saw-02-04, dernière partie du bāb saw-02.
**Source :** Mawāhib al-Jalīl, t. 2, p. 463–464 (Shamela 569, pages 1013–1014).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 550–551 (Shamela 21604, pages 549–550).
**Témoins :** al-Kharashī et al-ʿAdawī (91/630–632) ; al-Mawwāq (21611/1065–1066) ; ʿUlaysh (21614/700–704).

**Fichiers :**
- `data/lecons/saw/saw-02-p2.js` v1.2 (≈ 121 Ko) ;
- `data/lecons/saw/saw-02-p1.js` v1.4 : un renvoi ajouté dans deux fiches (voir plus bas) ;
- `data/glossaire-p3.js` v2.124 (1 terme : لَيْلَةُ الْقَدْرِ) ; ≈ 196 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste (v1.111).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite347\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 42 fragments arabes relevés par l'outil. Les citations et les textes d'édition ont été cherchés et constatés dans les pages lues ; restent des mots isolés qui servent à présenter une variante. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 02b, « tous » remplacé par les deux auteurs qui le disent ; 03, la position d'al-Kharashī sur la cour rendue avec son propre mot.
3. **Segments sans « ص » propre** : 01, 02b, 02c, 03b, 04b ; les fiches le disent en alerte.
4. **Statuts** : mashhūr : 02, 02b, 04 (deux avis, car les savants divergent sur le plus répandu) ; rājiḥ : 02c. `mandub` 7, `wajib` 1.
5. **Muʿtamad** : confirmé pour sept fiches ; 04 **non tranché** (al-Dardīr ne choisit pas).
6. **Point le plus délicat, 02b (l'heure d'entrée)** : Khalīl dit « recommandé » et accepte jusqu'à l'aube. Al-Dardīr : obligatoire avant le coucher du soleil, et non valable ensuite. Al-Bannānī (par al-Dasūqī) conteste la seconde partie ; al-Dasūqī rapporte ensuite que la durée minimale est bien d'un jour et une nuit. La fiche suit al-Dardīr, expose l'objection, et donne la solution d'al-Dasūqī : ajouter une nuit.
7. **Divergences** : 01, 02, 02b, 02c, 03, 04, 04b.
8. **Non repris** : la question d'un divorce lié à la nuit du destin (04), signalée en alerte. **Choix de rédaction signalés** : 02c, 03, 04 (un calcul), 04b.

## Fiches précédentes complétées
saw-02-01-01 et saw-02-02-05c disent qu'une retraite d'un jour et une nuit suffit. C'est exact pour la validité. Une alerte renvoie désormais à saw-02-04-02c : la durée recommandée est de dix jours, et moins est déconseillé selon l'avis le plus fort.

## Anomalies (4 nouvelles)
- 1954 (02b) : al-Dasūqī 21604/549 « لَا تَعْلَمُ » ; lire « تَعْلَمُ ». Résolue.
- 1955 (02b) : même page, « وَالرَّاجِحُ أَنَّهُ يَصِحُّ » prêté à al-Dardīr, qui écrit « لَا يَصِحُّ ». Le sens s'inverse. Résolue.
- 1956 (02b) : ʿUlaysh 21614/701 « إعَادَتَهُ » ; lire « عَادَتَهُ » (al-ʿAdawī). Résolue.
- 1957 (02c) : ʿUlaysh 21614/702, un membre de phrase imprimé deux fois. Résolue.

Citées aussi : 1924 (02), 1925 (02c), 1926 (03b). Dernier n° 1957 (n° 1717 annulé), soit 1 956 anomalies ; prochain n° = 1958. Non résolus : 58, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-02-p1.js, saw-02-p2.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 156 termes.
- `quizstat.js` (tout le cours) : A 2 321 | B 2 321 | C 2 320 | D 2 318. Unité 347 : 24 questions ; dernière réponse : A. Les 24 réponses désignées ont été relues ; aucune position répétée deux fois de suite.
- Contrôle du site : 2 266 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; saw-02-04-04 regardée à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 348 = saw-02-04-04c à -06 (6 fiches), synthèse et audit : **fin du bāb saw-02 et du livre du jeûne**. Sources : Mawāhib t. 2, p. 464 (569/1014) ; al-Dardīr / al-Dasūqī 21604/550–551 ; al-Kharashī à partir de 91/632 ; al-Mawwāq 21611/1066–1067 ; ʿUlaysh à partir de 21614/704.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 347)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01 ✓ (159 fiches) | saw-02-01 à -03 ✓ | saw-02-04 : 01 à 04b ✓ (8 fiches sur 14) | bāb saw-02 : 56 sur 62
Données : plan-p4.js v1.1 | manifeste.js v1.111 | glossaire-p3.js v2.124 | saw-01-p1 à p7 figés | saw-02-p1.js v1.4 | saw-02-p2.js v1.2
Quiz : A 2 321 | B 2 321 | C 2 320 | D 2 318 ; dernière réponse : A
Anomalies : dernier n° 1957 (n° 1717 annulé) ; prochain n° = 1958 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 348 = saw-02-04-04c à -06, synthèse et audit ; fin du livre du jeûne
Textes attendus : aucun (lecture sur Shamela)
```
