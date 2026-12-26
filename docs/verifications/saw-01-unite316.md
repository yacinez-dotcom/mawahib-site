# Rapport de vérification — unité 316 (2026-12-26) : comment on sait que le ramadan commence (2)

**Unité :** fiches saw-01-01-09, -10, -11, -12, -13, -14, -14b, -15 (8 fiches).
**Source :** Mawāhib al-Jalīl, t. 2, p. 386–392 (Shamela 569, pages 936–942).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 511–512 (Shamela 21604, pages 510–511).
**Témoins :** al-Kharashī et al-ʿAdawī (91/590–592) ; al-Mawwāq (21611/979–983) ; ʿUlaysh (21614/635–637).

**Fichiers :**
- `data/lecons/saw/saw-01-p1.js` v1.1 (≈ 90 Ko) ;
- `data/glossaire-p3.js` v2.103 (3 termes : مُنَجِّم، شَوَّال، فَتْوَى) ; ≈ 188 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite316\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : 41 fragments arabes cherchés par empreintes dans les pages lues : 39 trouvés. « فِي مَفَازٍ » (13) est à cheval sur deux pages (21611/981–982), lu directement ; « بِمَفَازَةٍ » (13) est une lecture proposée (n° 1853). Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 12, deux précisions qui ne venaient pas des textes retirées (l'époque et la célébrité d'al-Qarāfī) ; 14b, « chaque année » de même ; 13, l'exemple se contredisait (la personne n'était plus seule) : refait.
3. **Statuts** : mashhūr : 11, 12, 14, 15 ; rājiḥ : 10, 13, 14, 14b ; shādh : 12. Muʿtamad confirmé pour les huit. Il écarte une phrase de Khalīl en 11 (l'exception de celui qui se croyait dispensé) et tranche deux hésitations en 14 et 14b. Tarjīḥ d'al-Ḥaṭṭāb : 11, 12, 13, 14, 14b.
4. **Qualification** : `wajib` 3 (09, 11, 15), `haram` 3 (12, 13, 14), `mandub` 1 (10), `mubah` 1 (14b).
5. **Divergences** : 10 (qui doit signaler), 12 (as-Subkī et les témoins que le calcul contredit), 13 (manger avec une excuse : obligatoire ou permis).
6. **Actualité** : 12 et 14b exposent le débat des textes ; elles ne jugent pas les décisions d'aujourd'hui, et le disent dans leurs alertes.
7. **Non repris** : les peines dont parle ʿUlaysh à propos de l'astrologie (21614/636), hors du sujet de la fiche 12.

## Anomalies (1 nouvelle)
- 1853 (13) : Mawāhib 569/940 « بِمَغَارَةٍ » (« dans une grotte ») → « بِمَفَازَةٍ » (« dans un désert »), d'après al-Mawwāq sur la même parole (« فِي مَفَازٍ ») ; résolue.

Citées aussi : 1821 (10), 1822 (14). Dernier n° 1853 (n° 1717 annulé), soit 1 852 anomalies ; prochain n° = 1854. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p1.js, glossaire-p3.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 117 termes. Titres et termes identiques au plan et au glossaire (0 écart).
- `quizstat.js` (tout le cours) : A 2 138 | B 2 138 | C 2 138 | D 2 137. Unité 316 : 28 questions ; dernière réponse : B ; aucune position répétée. Les 28 réponses désignées ont été relues.
- Contrôle du site : 2 067 fiches chargées, erreurs 0, anomalies 0 ; rendu des 16 pages du jeûne : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 12 regardée à l'écran avant les dernières retouches de mots.

## Verdict
8 fiches `verifie`.

## Renvois
Résolus : 11 et 12 (depuis l'unité 315). À résoudre : 22 (depuis 01) ; saw-01-05-09 (depuis 11).

## Suite
Prochaine unité : 317 = saw-01-01-16 à -23 (8 fiches). Sources : Mawāhib t. 2, p. 392–394 (569/942–944) ; al-Dardīr / al-Dasūqī t. 1, p. 513–514 (21604/512–513) ; al-Kharashī à partir de 91/592 ; al-Mawwāq à partir de 21611/983 ; ʿUlaysh à partir de 21614/637.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 316)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 : 01 à 15 ✓ (16 fiches sur 28 ; 16 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.103 | glossaire-p3.js v2.103 | saw-01-p1.js v1.1
Quiz : A 2 138 | B 2 138 | C 2 138 | D 2 137 ; dernière réponse : B
Anomalies : dernier n° 1853 (n° 1717 annulé) ; prochain n° = 1854 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 317 = saw-01-01-16 à -23 (8 fiches), Mawāhib t. 2, p. 392–394
Textes attendus : aucun (lecture sur Shamela)
```
