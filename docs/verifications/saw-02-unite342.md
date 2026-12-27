# Rapport de vérification — unité 342 (2026-12-27) : ce qui fait perdre la retraite ; synthèse et audit de la partie

**Unité :** fiches saw-02-01-08, -08b, -08c, -09, -09b, -10, -11, -11b (8 fiches) et synthèse saw-02-01-syn (tableau des 16 règles, quiz de 10 questions). **La partie saw-02-01 est terminée : 16 fiches sur 16.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 456–458 (Shamela 569, pages 1006–1008).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 543–545 (Shamela 21604, pages 542–544).
**Témoins :** al-Kharashī et al-ʿAdawī (91/622–624) ; al-Mawwāq (21611/1054–1057) ; ʿUlaysh (21614/687–690).

**Fichiers :**
- `data/lecons/saw/saw-02-p1.js` v1.1 (≈ 82 Ko) ;
- inchangés : le code, le plan, le manifeste (v1.110), le glossaire (v2.122 ; aucun terme nouveau).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite342\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : 45 fragments arabes relevés par l'outil ; 44 cherchés et constatés dans les pages lues. Le dernier est le nom « ابْنُ رُشْدٍ », cité dans une anomalie (08c) et lu dans al-Mawwāq (21611/1055). Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 08, une copie retirée de la liste des témoins du n° 1910 ; 09, les deux avis de ʿAbd al-Malik précisés.
3. **Segments sans « ص » propre** : 08b, 08c, 09b, 11b ; les fiches le disent en alerte.
4. **Statuts** : mashhūr : 08. Muʿtamad confirmé pour sept fiches ; 10 reste **non confirmé** : al-Dardīr rapporte les deux lectures sans choisir. `haram` 8 ; en 08, une alerte limite ce mot à un seul cas.
5. **Tarjīḥ d'al-Ḥaṭṭāb** : 08 (on sort pour l'un, si l'autre parent est en vie) ; 09 (des mots manquent sans doute dans la phrase de Khalīl).
6. **Divergences** : 08, 08b, 08c, 09, 09b, 10, 11, 11b.
7. **Sujets sensibles** : 08 (deuil), 08c (seul l'effet sur la retraite est traité), 09b (dépendance), 11 et 11b (vie intime, mots simples). Le cas d'une personne forcée ou endormie n'est pas repris ; 11 le signale et rappelle que nul n'a le droit de contraindre l'autre.
8. **Choix de rédaction et silences signalés** : 08b (convocation d'un tribunal), 09 (santé), 09b (remède).

## Audit de la partie saw-02-01
- **Plan et fiches** : 16 segments, 16 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Termes identiques au glossaire (0 écart). Chaque fiche a au moins 3 questions, dont une mise en situation.
- **Renvois** : aucun renvoi cassé.
- **Anomalies** : n° 1909 à 1912 (plan) et 1929 à 1935, toutes citées dans leur fiche.
- **Statuts** : `mandub` 1, `wajib` 6, `mubah` 1, `haram` 8. **Muʿtamad** : confirmé pour 15, non confirmé pour 1 (10). **Tarjīḥ d'al-Ḥaṭṭāb** : 06, 08, 09.
- **Quiz** : 58 questions, synthèse comprise ; aucune position de réponse répétée deux fois de suite.

**Limite :** l'audit contrôle la cohérence entre les fichiers. Il ne refait pas la recherche des citations de l'unité 341.

## Anomalies (2 nouvelles)
- 1934 (08c) : al-Mawwāq 21611/1055 donne à « ابْنُ رُشْدٍ » la phrase « الرِّدَّةُ وَالسُّكْرُ وَالْمُكْتَسَبُ » ; al-Dasūqī et ʿUlaysh la donnent à Ibn Shās, et al-ʿAdawī écrit « وَالسُّكْرُ الْمُكْتَسَبُ ». Résolue.
- 1935 (09b) : al-Kharashī 91/623 « وَلَمْ يَسْلُكْ أَوَّلَهُ » ; lire « وَلَمْ يَسْلَمْ أَوَّلَهُ » (al-Dasūqī). Résolue.

Citées aussi : 1910 (08), 1911 (11), 1912 (11b). Dernier n° 1935 (n° 1717 annulé), soit 1 934 anomalies ; prochain n° = 1936. Non résolus : 58, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-02-p1.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 154 termes.
- `quizstat.js` (tout le cours) : A 2 287 | B 2 286 | C 2 285 | D 2 282. Unité 342 : 34 questions (24 + synthèse 10) ; dernière réponse : A. Les 34 réponses désignées ont été relues.
- Contrôle du site : 2 226 fiches chargées, erreurs 0, anomalies 0 ; rendu des 17 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran.

## Verdict
8 fiches et 1 synthèse `verifie`. Partie saw-02-01 close.

## Suite
Prochaine unité : 343 = début de saw-02-02 (l'accord des proches, le vœu et la durée). Sources : Mawāhib t. 2, à partir de la p. 458 (569/1008) ; al-Dardīr / al-Dasūqī 21604/544 ; al-Kharashī 91/624 ; al-Mawwāq 21611/1057 ; ʿUlaysh 21614/690.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 342)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01 ✓ (159 fiches) | saw-02-01 ✓ (16 fiches + synthèse) | bāb saw-02 : 16 sur 62
Données : plan-p4.js v1.1 | manifeste.js v1.110 | glossaire-p3.js v2.122 | saw-01-p1 à p7 figés | saw-02-p1.js v1.1
Quiz : A 2 287 | B 2 286 | C 2 285 | D 2 282 ; dernière réponse : A
Anomalies : dernier n° 1935 (n° 1717 annulé) ; prochain n° = 1936 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 343 = saw-02-02, premières fiches
Textes attendus : aucun (lecture sur Shamela)
```
