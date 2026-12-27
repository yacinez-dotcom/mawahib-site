# Rapport de vérification — unité 346 (2026-12-27) : ce qui est permis pendant la retraite ; synthèse et audit de la partie

**Unité :** fiches saw-02-03-06, -07, -08, -08b, -09, -09b, -10, -11 (8 fiches) et synthèse saw-02-03-syn (tableau des 16 règles, quiz de 10 questions). **La partie saw-02-03 est terminée : 16 fiches sur 16.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 462–463 (Shamela 569, pages 1012–1013).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 548–550 (Shamela 21604, pages 547–549).
**Témoins :** al-Kharashī et al-ʿAdawī (91/629–630) ; al-Mawwāq (21611/1063–1065) ; ʿUlaysh (21614/697–700).

**Fichiers :**
- `data/lecons/saw/saw-02-p2.js` v1.1 (≈ 82 Ko) ;
- inchangés : le code, le plan, le manifeste (v1.111), le glossaire (v2.123 ; aucun terme nouveau).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite346\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : 41 fragments arabes relevés par l'outil. Les citations et les textes d'édition ont été cherchés et constatés dans les pages lues ; l'une (11) est à cheval sur deux pages (21604/548–549). Restent des mots isolés qui servent à présenter une variante. Les phrases en français ont été relues, sans outil.
2. **Correction à la relecture** : 09b, deux détails sur la conclusion d'un mariage, absents des textes lus, retirés.
3. **Segments sans « ص » propre** : 08b, 09b ; les fiches le disent en alerte.
4. **Statuts** : mashhūr : 06, 09. Muʿtamad confirmé pour les huit. **En 06, l'avis retenu contredit Khalīl** : être imam est permis, et même recommandé ; la fiche le dit, et le statut suit l'avis retenu (`mandub`). `makruh` 1 (07, pour le juge), `mubah` 6.
5. **Tarjīḥ d'al-Ḥaṭṭāb** : 08 (il s'agit de réciter à un autre, ou de l'écouter).
6. **Divergences** : 06, 07, 08, 09, 09b, 10, 11.
7. **Sujets intimes** : 09, 09b, 10, en mots simples. Le mariage d'un enfant, évoqué par un commentateur, n'est pas repris. La saignée et la ventouse (10), traitées par les textes, ne sont pas reprises.
8. **Silences signalés** : 07 (convocation d'aujourd'hui), 09b (mairie). **Choix de rédaction signalé** : 09.

## Audit de la partie saw-02-03
- **Plan et fiches** : 16 segments, 16 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Termes identiques au glossaire (0 écart). Chaque fiche a au moins 3 questions, dont une mise en situation.
- **Renvois** : aucun renvoi cassé.
- **Anomalies** : n° 1918 à 1923 (plan) et 1945 à 1953, toutes citées dans leur fiche.
- **Statuts** : `makruh` 9, `mubah` 6, `mandub` 1. **Muʿtamad** : confirmé pour les 16. **Tarjīḥ d'al-Ḥaṭṭāb** : 05, 08.
- **Quiz** : 58 questions, synthèse comprise ; aucune position de réponse répétée deux fois de suite.

**Limite :** l'audit contrôle la cohérence entre les fichiers. Il ne refait pas la recherche des citations de l'unité 345.

## Anomalies (5 nouvelles)
- 1949 (07) : al-ʿAdawī 91/629 « قَاضٍ لَحِقَ » ; lire « لِحَقٍّ ». Résolue.
- 1950 (09b) : l'édition d'al-Dardīr met « بِغَيْرِ انْتِقَالٍ وَلَا طُولٍ » dans le texte de Khalīl ; c'est l'explication d'al-Dardīr, d'après tous les autres textes. Résolue.
- 1951 (10) : Mawāhib 569/1012 « يُتِمُّ » ; lire « يَتَيَمَّمُ ». Résolue.
- 1952 (10) : Mawāhib 569/1013 « وَإِنْ جُمُعَةً » ; lire « وَإِنْ جَمَعَهُ » (al-ʿAdawī, qui cite Mawāhib) ; même confusion chez ʿUlaysh (21614/699). Résolue.
- 1953 (10) : ʿUlaysh 21614/699 « أَوْ عَبْدٍ أَوْ لِحُرٍّ أَصَابَهُ أَوْ جِنَايَةٌ » ; lire « عِيدٍ », « لِحَرٍّ », « جَنَابَةٍ » (al-Kharashī). Résolue.

Citées aussi : 1921 (06), 1922 (07), 1923 (11). Dernier n° 1953 (n° 1717 annulé), soit 1 952 anomalies ; prochain n° = 1954. Non résolus : 58, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-02-p2.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 155 termes.
- `quizstat.js` (tout le cours) : A 2 315 | B 2 315 | C 2 314 | D 2 312. Unité 346 : 34 questions (24 + synthèse 10) ; dernière réponse : D. Les 34 réponses désignées ont été relues.
- Contrôle du site : 2 258 fiches chargées, erreurs 0, anomalies 0 ; rendu des 17 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran.

## Verdict
8 fiches et 1 synthèse `verifie`. Partie saw-02-03 close.

## Suite
Prochaine unité : 347 = début de saw-02-04 (ce qui est recommandé, la nuit du destin, reprendre sa retraite) ; 14 fiches, soit deux unités. Sources : Mawāhib t. 2, p. 463–464 (569/1013–1014) ; al-Dardīr / al-Dasūqī à partir de 21604/549 ; al-Kharashī 91/630 ; al-Mawwāq 21611/1065 ; ʿUlaysh 21614/700.
Ensuite : fin du livre du jeûne.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 346)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01 ✓ (159 fiches) | saw-02-01 à -03 ✓ (48 fiches, 3 synthèses) | bāb saw-02 : 48 sur 62
Données : plan-p4.js v1.1 | manifeste.js v1.111 | glossaire-p3.js v2.123 | saw-01-p1 à p7 et saw-02-p1 figés | saw-02-p2.js v1.1
Quiz : A 2 315 | B 2 315 | C 2 314 | D 2 312 ; dernière réponse : D
Anomalies : dernier n° 1953 (n° 1717 annulé) ; prochain n° = 1954 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 347 = début de saw-02-04
Textes attendus : aucun (lecture sur Shamela)
```
