# Rapport de vérification — unité 351 (2026-12-31) : l'enfant et ses proches, les conditions de l'obligation ; synthèse et audit de la partie

**Unité :** fiches haj-01-01-08, -09, -10, -11, -12, -13, -13b (7 fiches) et synthèse haj-01-01-syn (tableau des 14 règles, quiz de 10 questions). **La partie haj-01-01 est terminée : 14 fiches sur 14.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 482–491 (Shamela 569, pages 1032–1041).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 4–5 (Shamela 21604, pages 554–555).
**Témoins :** al-Kharashī et al-ʿAdawī (91/636–638) ; al-Mawwāq (21611/1074–1079) ; ʿUlaysh (21614/711–714).

**Fichiers :**
- `data/lecons/haj/haj-01-p1.js` v1.1 (≈ 83 Ko) ;
- `data/glossaire-p4.js` v1.1 (4 termes : الْوُقُوفُ بِعَرَفَةَ, مُزْدَلِفَة, جَزَاءُ الصَّيْدِ, حَجَّةُ الْإِسْلَامِ) ;
- inchangés : le code, le plan, le manifeste (v1.113).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite351\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : 47 fragments arabes relevés par l'outil. Les citations et les textes d'édition ont été cherchés et constatés dans les pages lues ; l'une (13b, Ibn al-Ḥājib) est à cheval sur deux pages (21611/1078–1079). Restent des mots isolés et des corrections proposées, présentés comme tels. Les phrases en français ont été relues, sans outil.
2. **Correction à la relecture** : 08, l'exemple ne disait pas que l'enfant avait commencé sans accord, ce que la règle suppose ; ajouté.
3. **Statuts** : mashhūr : 08, 09, 12 (deux avis dits répandus, par al-Kāfī et par Sanad). Muʿtamad confirmé pour les sept.
4. **Tarjīḥ d'al-Ḥaṭṭāb** : 09, 10, 11, 12, 13. **Divergences** : les sept fiches.
5. **Statuts juridiques** : `wajib` 6, `mubah` 1 (08).
6. **Droit ancien** : 08 (l'esclave), 13 (la condition d'être libre).
7. **Signalé dans les fiches** : 09 (poussettes, fauteuils), 10 (l'enfant endormi, non traité par ces textes), 11 (lois sur l'argent des mineurs).

## Audit de la partie haj-01-01
- **Plan et fiches** : 14 segments, 14 fiches, toutes `verifie`, dans le même ordre ; titres et matn identiques au plan, termes identiques au glossaire (0 écart). Chaque fiche a au moins 3 questions, dont une mise en situation.
- **Renvois** : aucun renvoi cassé. **Anomalies** : n° 1962 à 1967 (plan) et 1997 à 2010, toutes citées dans leur fiche.
- **Statuts** : `wajib` 10, `mandub` 2, `haram` 1, `mubah` 1. **Muʿtamad** : confirmé pour les 14. **Tarjīḥ** : 01, 02, 04, 05, 07, 09 à 13.
- **Quiz** : 52 questions, synthèse comprise ; aucune position de réponse répétée deux fois de suite.

**Limite :** l'audit contrôle la cohérence entre les fichiers. Il ne refait pas la recherche des citations de l'unité 350.

## Anomalies (7 nouvelles)
- 2004 (11) : Mawāhib 569/1035 « يُكَلِّفُهُ » ; lire « يَكْفُلُهُ ». Résolue par le contexte.
- 2005 (11) : ʿUlaysh 21614/712 « أَيًّا كَانَ أَوْ وَصِيَّهُ » ; lire « أَبًا ». Résolue par le contexte.
- 2006 (12) : al-Dasūqī 21604/555 « الشَّكَّ » ; lire « النُّسُكَ ». Résolue par le contexte. Le sens change.
- 2007 (12) : Mawāhib 569/1037 « جَنَابَةٌ » ; lire « جِنَايَةٌ » (même page). Résolue. Le sens change.
- 2008 (13) : al-Dardīr 21604/555 « ضَرُورَةٌ فَرْضًا » ; lire « صَرُورَةٌ وَقَعَ فَرْضًا » (ʿUlaysh 21614/714). Résolue.
- 2009 (13b) : al-Kharashī 91/638 « الْكَافِرِ » ; lire « الْكَافِ » (al-Dasūqī). Résolue. Le sens change.
- 2010 (13b) : Mawāhib 569/1040 « بِلَا نِيَّةٍ وَنَفْلٍ » ; lire « بِلَا نِيَّةِ نَفْلٍ », texte de Khalīl. Résolue.

Citées aussi : 1964 (09), 1965 (11), 1966 (12), 1967 (13b). Dernier n° 2010 (n° 1717 annulé), soit 2 009 anomalies ; prochain n° = 2011. Non résolus : 59, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p1.js, glossaire-p4.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 164 termes.
- `quizstat.js` (tout le cours) : A 2 343 | B 2 341 | C 2 339 | D 2 337. Unité 351 : 31 questions (21 + synthèse 10) ; dernière réponse : A. Les 31 réponses désignées ont été relues.
- Contrôle du site : 2 286 fiches chargées, erreurs 0, anomalies 0 ; rendu des 15 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran.

## Verdict
7 fiches et 1 synthèse `verifie`. Partie haj-01-01 close.

## Suite
Prochaine unité : 352 = haj-01-02-01 à -06 (7 fiches). Sources : Mawāhib t. 2, p. 491–502 (569/1041–1052) ; al-Dardīr / al-Dasūqī t. 2, p. 5–7 (21604/555–557) ; al-Kharashī à partir de 91/638 ; al-Mawwāq à partir de 21611/1079 ; ʿUlaysh à partir de 21614/714.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 351)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 ✓ (14 fiches, 1 synthèse) | haj-01-02 et -03 : plan ✓
Données : plan-p5.js v1.0 | manifeste.js v1.113 | glossaire-p4.js v1.1 | haj-01-p1.js v1.1
Quiz : A 2 343 | B 2 341 | C 2 339 | D 2 337 ; dernière réponse : A
Anomalies : dernier n° 2010 (n° 1717 annulé) ; prochain n° = 2011 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 352 = haj-01-02-01 à -06
Textes attendus : aucun (lecture sur Shamela)
```
