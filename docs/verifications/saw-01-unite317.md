# Rapport de vérification — unité 317 (2026-12-26) : apprendre le ramadan en journée ; le jour du doute

**Unité :** fiches saw-01-01-16 à -23 (8 fiches).
**Source :** Mawāhib al-Jalīl, t. 2, p. 392–394 (Shamela 569, pages 942–944).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 513–514 (Shamela 21604, pages 512–513).
**Témoins :** al-Kharashī et al-ʿAdawī (91/592–593) ; al-Mawwāq (21611/983–986) ; ʿUlaysh (21614/637–639).

**Fichiers :**
- `data/lecons/saw/saw-01-p1.js` v1.2 (≈ 131 Ko) ;
- `data/glossaire-p3.js` v2.104 (3 termes : يَوْمُ الشَّكِّ، إِمْسَاك، تَطَوُّع) ; ≈ 188 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite317\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : 40 fragments arabes cherchés par empreintes dans les pages lues : 40 trouvés. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 22, un argument qui ne venait pas du passage retiré ; 23, un détail inventé sur les voyageurs de même ; 20, une « erreur fréquente » sans appui remplacée.
3. **Statuts** : mashhūr : 19, 20 ; rājiḥ : 22 (déconseillé). Muʿtamad confirmé pour sept fiches ; **non tranché en 17** (définition du jour du doute). Tarjīḥ d'al-Ḥaṭṭāb : 21.
4. **Qualification** : `wajib` 2 (16, 21), `makruh` 2 (17, 22), `mubah` 3 (18, 19, 20), `mandub` 1 (23).
5. **Divergences** : 17 (nuages ou rumeurs), 19 (seconde moitié de chaʿbân chez les shāfiʿites), 20 (se souvenir que l'on avait déjà rattrapé), 21 (promettre exprès le jour du doute), 22 (déconseillé ou interdit).
6. **Cohérence** : les fiches 16, 18, 20, 21, 22 et 23 donnent la même suite quand le jour se révèle être du ramadan : on s'abstient jusqu'au soir et l'on rattrape.

## Anomalies (2 nouvelles)
- 1854 (21) : Mawāhib 569/943 « فَلَا يَجُوزُ لَهُ صَوْمُهُ وَيَجْزِيهِ » → « فَيَجُوزُ » (al-Kharashī 91/592 ; le sens l'exige) ; résolue.
- 1855 (22) : al-Dasūqī (21604/513) attribue à ʿĀ'isha une parole que Mawāhib et ʿUlaysh rapportent de ʿAmmār ibn Yāsir ; résolue d'après ces deux textes.

Citées aussi : 1823 (16), 1824 (17), 1825 (21). Dernier n° 1855 (n° 1717 annulé), soit 1 854 anomalies ; prochain n° = 1856. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p1.js, glossaire-p3.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 120 termes. Titres et termes identiques au plan et au glossaire (0 écart).
- `quizstat.js` (tout le cours) : A 2 146 | B 2 146 | C 2 145 | D 2 144. Unité 317 : 30 questions ; dernière réponse : D ; aucune position répétée. Les 30 réponses désignées ont été relues.
- Contrôle du site : 2 075 fiches chargées, erreurs 0, anomalies 0 ; rendu des 24 pages du jeûne : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 22 regardée à l'écran avant les dernières retouches de mots.

## Verdict
8 fiches `verifie`.

## Renvois
Résolu : 22 (depuis 01). À résoudre : saw-01-05-09 (depuis 11).

## Suite
Prochaine unité : 318 = saw-01-01-24 à -27 (4 fiches), puis la synthèse saw-01-01-syn et l'audit de la partie. Sources : Mawāhib t. 2, p. 394–396 (569/944–946) ; al-Dardīr / al-Dasūqī t. 1, p. 514–515 (21604/513–514) ; al-Kharashī 91/593 ; al-Mawwāq à partir de 21611/986 ; ʿUlaysh 21614/639–640.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 317)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 : 01 à 23 ✓ (24 fiches sur 28 ; 24 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.103 | glossaire-p3.js v2.104 | saw-01-p1.js v1.2
Quiz : A 2 146 | B 2 146 | C 2 145 | D 2 144 ; dernière réponse : D
Anomalies : dernier n° 1855 (n° 1717 annulé) ; prochain n° = 1856 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 318 = saw-01-01-24 à -27 (4 fiches), synthèse et audit, Mawāhib t. 2, p. 394–396
Textes attendus : aucun (lecture sur Shamela)
```
