# Rapport de vérification — unité 320 (2026-12-26) : ce qui est recommandé au jeûneur (2)

**Unité :** fiches saw-01-02-06 à -08 (3 fiches). Passage long : 10 pages, dont une grande part sur les hadiths de rajab.
**Source :** Mawāhib al-Jalīl, t. 2, p. 403–413 (Shamela 569, pages 953–963).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 516 (Shamela 21604, page 515).
**Témoins :** al-Kharashī et al-ʿAdawī (91/595–596) ; al-Mawwāq (21611/993–996) ; ʿUlaysh (21614/641–642).

**Fichiers :**
- `data/lecons/saw/saw-01-p2.js` v1.1 (≈ 47 Ko) ;
- `data/glossaire-p3.js` v2.107 (4 termes : عَاشُورَاء، تَاسُوعَاء، رَجَب، الْأَشْهُرُ الْحُرُم) ; ≈ 190 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite320\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 3 fiches
1. **Traçabilité** : 20 fragments arabes cherchés dans le texte des pages lues : 20 trouvés, dont une lecture proposée (« إِلَّا الصَّوْمَ وَالتَّوْسِعَةَ »), présente chez al-Kharashī. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 06, parole de Jābir reprise plus exactement, et une « erreur fréquente » sans appui dans le texte remplacée ; 07, objection d'al-ʿAdawī donnée au lieu d'être jugée ; 08, une phrase trop absolue sur le mois jeûné en entier ; la définition de « rajab », dont une précision ne venait pas des textes.
3. **Attribution corrigée** : 08, une phrase prêtée à al-Ḥaṭṭāb est en fait chez al-Mawwāq (n° 1861).
4. **Statuts** : mashhūr et shādh : 06 (décider la nuit ; Ibn Ḥabīb). Muʿtamad confirmé pour les trois. Tarjīḥ d'al-Ḥaṭṭāb : 06, 07, 08. `mandub` 3.
5. **Divergences** : 06 (les autres pratiques du jour ; décider le matin), 08 (rajab).

## Anomalies (3 nouvelles)
- 1859 (06) : Mawāhib 569/955 « فِي يَوْمِ الصَّوْمِ وَالتَّوْسِعَةِ » ; lire sans doute « إِلَّا الصَّوْمَ وَالتَّوْسِعَةَ », d'après al-Kharashī. Résolue.
- 1860 (07) : al-Kharashī 91/595 : 17 de rajab et 15 de dhū l-qaʿda ; Mawāhib et al-Mawwāq : 27 et 25. La fiche suit ces derniers. Résolue.
- 1861 (08) : al-Dasūqī et ʿUlaysh prêtent à al-Ḥaṭṭāb une phrase (« لَوَافَقَ الْمَنْصُوصَ ») absente des pages 569/953–963 et présente chez al-Mawwāq (21611/995). Résolue.

Citée aussi : 1827 (06, 07, 08). Dernier n° 1861 (n° 1717 annulé), soit 1 860 anomalies ; prochain n° = 1862. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p2.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 130 termes. Titres et termes identiques au plan et au glossaire (0 écart).
- `quizstat.js` (tout le cours) : A 2 160 | B 2 160 | C 2 159 | D 2 157. Unité 320 : 12 questions ; dernière réponse : D ; aucune position répétée.
- Contrôle du site : 2 087 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages de saw-01-02 : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 08 regardée à l'écran.

## Verdict
3 fiches `verifie`.

## Suite
Prochaine unité : 321 = saw-01-02-09 et suivantes. Sources : Mawāhib t. 2, à partir de la p. 413 (569/963) ; al-Dardīr / al-Dasūqī t. 1, p. 516 et suivantes (21604/515) ; al-Kharashī 91/596 ; al-Mawwāq 21611/996 ; ʿUlaysh 21614/642.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 320)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 ✓ | saw-01-02 : 01 à 08 ✓ (8 fiches sur 22 ; 36 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.104 | glossaire-p3.js v2.107 | saw-01-p1.js v1.4 figé | saw-01-p2.js v1.1
Quiz : A 2 160 | B 2 160 | C 2 159 | D 2 157 ; dernière réponse : D
Anomalies : dernier n° 1861 (n° 1717 annulé) ; prochain n° = 1862 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 321 = saw-01-02-09 et suivantes, Mawāhib t. 2, p. 413 et suivantes
Textes attendus : aucun (lecture sur Shamela)
```
