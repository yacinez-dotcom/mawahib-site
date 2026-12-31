# Rapport de vérification — unité 350 (2026-12-31) : l'obligation du pèlerinage, le pèlerinage des enfants

**Unité :** fiches haj-01-01-01 à -07 (7 fiches). Premières fiches du Kitāb al-Ḥajj.
**Source :** Mawāhib al-Jalīl, t. 2, p. 465–482 (Shamela 569, pages 1015–1032).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 2–4 (Shamela 21604, pages 552–554).
**Témoins :** al-Kharashī et al-ʿAdawī (91/634–637) ; al-Mawwāq (21611/1068–1072) ; ʿUlaysh (21614/708–711).

**Fichiers :**
- `data/lecons/haj/haj-01-p1.js` v1.0 (nouveau, ≈ 41 Ko) ;
- `data/glossaire-p4.js` v1.0 (nouveau ; 4 termes : حَجّ, عُمْرَة, الْإِحْرَامُ بِالْحَجِّ, مِيقَات) ; glossaire-p3.js (v2.124) est figé ;
- `data/manifeste.js` v1.113 (deux lignes ajoutées) ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite350\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : 49 fragments arabes relevés par l'outil ; les citations et les textes d'édition ont été cherchés et constatés dans les pages lues. Restent des mots isolés et des corrections proposées, présentés comme tels. Les phrases en français ont été relues, sans outil.
2. **Correction à la relecture** : 02, une citation d'al-Dardīr commençait par un mot de trop (« وَفِي » pour « فِي »).
3. **Statuts** : mashhūr : 01, 02 (deux avis dits répandus), 03, 04, 05. Muʿtamad confirmé pour les sept.
4. **Tarjīḥ d'al-Ḥaṭṭāb** : 01, 02, 04, 05, 07.
5. **Divergences** : 01 à 05, 07.
6. **Statuts juridiques** : `wajib` 4, `mandub` 2, `haram` 1 (06 : d'après al-ʿAdawī, on n'a pas le droit de le faire, et cela ne compte pas).
7. **Non repris, et signalé** : 01 (peines anciennes), 03 (débats sur les non-musulmans et l'enfant qui quitterait l'islam).
8. **Silences signalés** : 02 (quotas, tirages au sort), 04 (avion), 05 (maladies d'aujourd'hui). **Choix de rédaction signalés** : 06, 07.

## Anomalies (7 nouvelles)
- 1997 (02) : al-Dasūqī 21604/553 « ابْنِ حَبِيبٍ » ; lire « ابْنِ الْحَاجِبِ » (Mawāhib 569/1023, ʿUlaysh). Résolue.
- 1998 (02) : Mawāhib 569/1021 « ابْنُ رَاشِدٍ » ; lire « ابْنُ رُشْدٍ » (569/1022, al-Dasūqī, al-Kharashī, ʿUlaysh). Résolue.
- 1999 (04) : al-Dasūqī 21604/553 « وَغَاصِبٍ » ; lire « وَعَاصِبٍ » (ʿUlaysh). Résolue. Le sens change.
- 2000 (04) : Ibn ʿArafa, « لَا يَنْتَهِزُ » (al-Mawwāq 21611/1072) ; lire « لَا يَنْتَهِي » (ʿUlaysh 21614/710). Résolue.
- 2001 (04) : Mawāhib 569/1026 « وَتَجْدِيدِ » ; lire « وَتَجْرِيدِ ». Résolue par le contexte.
- 2002 (06) : Mawāhib 569/1031 « لَمْ يَقِفْ » ; lire « لَمْ يُفِقْ » (même page, al-Mawwāq). Résolue.
- 2003 (07) : Mawāhib 569/1032 « حَلَّلَ الصَّبِيُّ وَلِيَّهُ » ; lire « الصَّبِيَّ وَلِيُّهُ ». Résolue. Le sens s'inverse.

Citées aussi : 1962 (01), 1963 (05). Dernier n° 2003 (n° 1717 annulé), soit 2 002 anomalies ; prochain n° = 2004. Non résolus : 59, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p1.js, glossaire-p4.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 160 termes.
- `quizstat.js` (tout le cours) : A 2 334 | B 2 333 | C 2 332 | D 2 330. Unité 350 : 21 questions ; dernière réponse : D. Les 21 réponses désignées ont été relues.
- Contrôle du site : 2 279 fiches chargées, erreurs 0, anomalies 0 ; rendu des 7 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 04 regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 351 = haj-01-01-08 à -13b (7 fiches), puis la synthèse de la partie. Sources : Mawāhib t. 2, p. 482–491 (569/1032–1041) ; al-Dardīr / al-Dasūqī t. 2, p. 4–5 (21604/554–555) ; al-Kharashī à partir de 91/636 ; al-Mawwāq à partir de 21611/1072 ; ʿUlaysh à partir de 21614/711.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 350)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 : 7 fiches sur 14 | haj-01-02 et -03 : plan ✓
Données : plan-p5.js v1.0 | manifeste.js v1.113 | glossaire-p3.js v2.124 figé | glossaire-p4.js v1.0 | haj-01-p1.js v1.0
Quiz : A 2 334 | B 2 333 | C 2 332 | D 2 330 ; dernière réponse : D
Anomalies : dernier n° 2003 (n° 1717 annulé) ; prochain n° = 2004 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 351 = haj-01-01-08 à -13b, et synthèse
Textes attendus : aucun (lecture sur Shamela)
```
