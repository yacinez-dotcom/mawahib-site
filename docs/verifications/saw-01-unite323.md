# Rapport de vérification — unité 323 (2026-12-26) : ce qui rend le jeûne valable (1)

**Unité :** fiches saw-01-03-01, -01b, -02, -02b, -03, -04, -05 (7 fiches). Début de la partie saw-01-03.
**Source :** Mawāhib al-Jalīl, t. 2, p. 417–419 (Shamela 569, pages 967–969).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 519–521 (Shamela 21604, pages 518–520).
**Témoins :** al-Kharashī et al-ʿAdawī (91/599–600) ; al-Mawwāq (21611/1003–1005) ; ʿUlaysh (21614/646–649).

**Fichiers :**
- `data/lecons/saw/saw-01-p3.js` v1.0 (nouveau, ≈ 34 Ko) ;
- `data/manifeste.js` v1.105 ;
- `data/glossaire-p3.js` v2.110 (1 terme : تَبْيِيت) ; ≈ 191 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan ; `saw-01-p2.js` figé.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite323\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : 32 fragments arabes cherchés dans le texte des pages lues : 32 trouvés ; l'un d'eux est à cheval sur deux pages (al-Mawwāq, 21611/1003–1004). Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 01b, exemple peu crédible remplacé ; 02, une attribution trop large réduite à ce que rapporte al-Ḥaṭṭāb ; 03, « les savants suivants » ramené à al-Dasūqī ; 04, la raison de l'avis contraire reformulée au plus près du texte ; 05, le conseil de ne rien prononcer rendu à son auteur, al-ʿAdawī.
3. **Segments sans « ص »** : 01, 01b, 02b ; les fiches suivent al-Dardīr et les témoins, et l'alerte le dit.
4. **Correction de Khalīl** : 03. Il dit que ce jeûne ne suffit pas ; al-Dasūqī retient l'avis contraire (« الْمُعَوَّلُ عَلَيْهِ »). La règle pratique suit l'avis retenu, et la fiche donne les deux. Le titre, repris du plan, porte « selon Khalīl ».
5. **Statuts** : mashhūr : 02, 02b ; rājiḥ : 03 (Ibn Yūnus). Muʿtamad confirmé pour six fiches, contre Khalīl en 03. Aucun tarjīḥ d'al-Ḥaṭṭāb. `wajib` 5, `mubah` 2.
6. **Divergences** : 01, 02, 02b, 03, 04, 05.

## Anomalies (3 nouvelles)
- 1869 (02) : al-Mawwāq 21611/1004 « وَإِلَّا تَحَرَّى » au lieu de « وَإِلَّا تَخَيَّرَ » (tous les autres). Résolue.
- 1870 (02b) : Mawāhib 569/968 « عِيسَى بْنُ الْقَاسِمِ » → ʿĪsā, qui a entendu Ibn al-Qāsim. Résolue d'après le contexte.
- 1871 (03) : Mawāhib 569/968, phrase d'al-Lakhmī : il manque sans doute « أَجْزَأَهُ », d'après al-Kharashī et al-Dasūqī. Résolue.

Dernier n° 1871 (n° 1717 annulé), soit 1 870 anomalies ; prochain n° = 1872. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p3.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 137 termes. Titres et termes identiques au plan et au glossaire (0 écart).
- `quizstat.js` (tout le cours) : A 2 180 | B 2 180 | C 2 180 | D 2 176. Unité 323 : 23 questions ; dernière réponse : A ; aucune position répétée. Les 23 réponses désignées ont été relues.
- Contrôle du site : 2 108 fiches chargées, erreurs 0, anomalies 0 ; rendu des 7 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 05 regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 324 = saw-01-03-06, -07, -08, -09, -10, -10b (6 fiches). Sources : Mawāhib t. 2, p. 419–422 (569/969–972) ; al-Dardīr / al-Dasūqī t. 1, p. 521–522 (21604/520–521) ; al-Kharashī 91/600–601 ; al-Mawwāq 21611/1006 ; ʿUlaysh 21614/649.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 323)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 ✓ | saw-01-02 ✓ | saw-01-03 : 01 à 05 ✓ (7 fiches sur 26 ; 57 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.105 | glossaire-p3.js v2.110 | saw-01-p1.js v1.4 et p2 v1.3 figés | saw-01-p3.js v1.0
Quiz : A 2 180 | B 2 180 | C 2 180 | D 2 176 ; dernière réponse : A
Anomalies : dernier n° 1871 (n° 1717 annulé) ; prochain n° = 1872 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 324 = saw-01-03-06 à -10b, Mawāhib t. 2, p. 419–422
Textes attendus : aucun (lecture sur Shamela)
```
