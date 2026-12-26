# Rapport de vérification — unité 315 (2026-12-26) : comment on sait que le ramadan commence (1)

**Unité :** fiches saw-01-01-01 à -08 (8 fiches), les premières du livre du jeûne.
**Source :** Mawāhib al-Jalīl, t. 2, p. 379–386 (Shamela 569, pages 929–936). Les pages 377–378 (569/927–928), introduction du livre, ont été lues.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 509–511 (Shamela 21604, pages 508–510).
**Témoins :** al-Kharashī et al-ʿAdawī (91/588–590) ; al-Mawwāq (21611/973–979) ; ʿUlaysh (21614/630–634).

**Fichiers :**
- `data/lecons/saw/saw-01-p1.js` v1.0 (nouveau, ≈ 47 Ko) ;
- `data/manifeste.js` v1.103 ;
- `data/glossaire-p3.js` v2.102 (5 termes : صِيَام، شَعْبَان، هِلَال، مُسْتَفِيضَة، مَطَالِع) ; ≈ 187 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite315\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : 47 fragments arabes cherchés par empreintes dans les pages lues : 47 trouvés. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 07, une remarque historique sur ʿUmar ibn ʿAbd al-ʿAzīz ne venait pas des textes : retirée. 03, « bas sur l'horizon » de même. 02, « une veuve » était trop étroit. 06, une remarque a été rendue à ses auteurs (Ibn ʿAbd as-Salām, Ibn Rushd).
3. **Statuts** : mashhūr : 01, 02, 06, 08 ; rājiḥ : 05 (al-ʿAdawī : « وَهُوَ الْمُعْتَمَدُ ») ; les autres non précisés ou simples avis. Muʿtamad confirmé pour les huit, avec une correction d'al-Dardīr en 08. Tarjīḥ d'al-Ḥaṭṭāb : 04, 05, 08.
4. **Qualification** : `wajib` 7, `haram` 1 (07, d'après « مَنَعَ مَالِكٌ »).
5. **Divergences** : 04 (le premier soir couvert), 05 (un groupe sans hommes libres), 06 (pays très éloignés ; nouvelle sans juge), 07 (deux sens possibles ; un seul transmetteur), 08 (les mots « les siens »).
6. **Actualité** : 06, les textes ne parlent pas des annonces modernes : la fiche le dit et ne tranche pas.
7. **Époque** : les conditions des témoins (hommes, libres) sont données comme celles des textes anciens (02).

## Anomalies (2 nouvelles)
- 1851 (06) : Mawāhib 569/934 « مَا بَعْدَ » → « مَا بَعُدَ », « ce qui est éloigné » ; résolue d'après le sens.
- 1852 (07) : Mawāhib 569/934 « لَغْوٌ رُؤْيَةُ » → « لَغْوُ رُؤْيَةِ » ; résolue d'après le sens.

Citées aussi : 1819 (04, 06), 1820 (05). Dernier n° 1852 (n° 1717 annulé), soit 1 851 anomalies ; prochain n° = 1853. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p1.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 114 termes. Titres et termes identiques au plan et au glossaire (0 écart).
- `quizstat.js` (tout le cours) : A 2 131 | B 2 131 | C 2 131 | D 2 130. Unité 315 : 31 questions ; dernière réponse : B ; aucune position répétée. Les 31 réponses désignées ont été relues.
- Contrôle du site : 2 059 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 06 regardée à l'écran.

## Verdict
8 fiches `verifie`.

## Renvois à résoudre
11 (depuis 02 et 08), 12 et 22 (depuis 01).

## Suite
Prochaine unité : 316 = saw-01-01-09 à -15 (8 fiches, avec 14b). Sources : Mawāhib t. 2, p. 386–392 (569/936–942) ; al-Dardīr / al-Dasūqī t. 1, p. 511–512 (21604/510–511) ; al-Kharashī 91/590–592 ; al-Mawwāq 21611/979–983 ; ʿUlaysh 21614/634–637.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 315)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 : 01 à 08 ✓ (8 fiches sur 28 ; 8 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.103 | glossaire-p3.js v2.102 | saw-01-p1.js v1.0
Quiz : A 2 131 | B 2 131 | C 2 131 | D 2 130 ; dernière réponse : B
Anomalies : dernier n° 1852 (n° 1717 annulé) ; prochain n° = 1853 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 316 = saw-01-01-09 à -15 (8 fiches), Mawāhib t. 2, p. 386–392
Textes attendus : aucun (lecture sur Shamela)
```
