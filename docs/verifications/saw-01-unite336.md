# Rapport de vérification — unité 336 (2026-12-27) : le rattrapage du ramadan

**Unité :** fiches saw-01-06-09, -09b, -10, -11, -11b (5 fiches). Les neuf fiches restantes de la partie ont été coupées en deux unités : 336 (5 fiches) et 337 (4 fiches, synthèse et audit).
**Source :** Mawāhib al-Jalīl, t. 2, p. 448–450 (Shamela 569, pages 998–1000).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 536–537 (Shamela 21604, pages 535–536).
**Témoins :** al-Kharashī et al-ʿAdawī (91/615–617) ; al-Mawwāq (21611/1041–1044) ; ʿUlaysh (21614/674–676).

**Fichiers :**
- `data/lecons/saw/saw-01-p6.js` v1.2 (≈ 105 Ko) ;
- `data/glossaire-p3.js` v2.119 (1 terme : قَضَاءُ الْقَضَاءِ) ; ≈ 195 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite336\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 28 fragments arabes ; 27 retrouvés dans les pages lues. Le dernier, « لَمْ يَنْوِهِ » (09b), est une correction proposée, présentée comme telle dans la fiche. Les phrases en français ont été relues, sans outil.
2. **Correction à la relecture** : 11b, ce que Mālik dit du Prophète ramené aux mots du passage.
3. **Segments sans « ص »** : 11b ; la fiche suit al-Dardīr et les témoins.
4. **Statuts** : mashhūr : 09 (deux fois), 09b, 11 (deux avis contraires, chacun dit répandu). Muʿtamad confirmé pour les cinq ; en 09b, le cas de celui qui jeûne un ramadan pour en rattraper un autre reste discuté, et la fiche ne tranche pas. `wajib` 4, `haram` 1 (11b : rompre exprès).
5. **Tarjīḥ d'al-Ḥaṭṭāb** : 09b, l'ordre des jours n'est pas obligatoire.
6. **Divergences** : 11 (la rupture par oubli), 11b (le jeûne volontaire).
7. **Droit ancien** : 11b, la punition par le juge est mentionnée sans détail et n'est pas reprise. Le conseil de ne pas soupçonner autrui est signalé comme un choix de rédaction.
8. **Cohérence** : saw-01-01-20, saw-01-02-10, saw-01-02-10b, saw-01-04-05 relues ; aucune contradiction.

## Anomalies (4 nouvelles)
- 1897 (09b) : Mawāhib 569/999 « فَلِأَنَّهُ لَمْ يُجْزِهِ » ; on attendrait « لَمْ يَنْوِهِ ». Aucun témoin lu. **Non résolue.**
- 1898 (09b) : Mawāhib 569/999 « مِنْ الْكُلِّ يَوْمًا », sans sens ; il s'agit de l'expiation mineure pour chaque jour (al-Kharashī 91/616, ʿUlaysh 21614/674). Résolue.
- 1899 (11) : al-Kharashī 91/616 « وَشَهْرٍ » ; lire « وَشُهِرَ », d'après la fin de la phrase. Résolue.
- 1900 (11) : ʿUlaysh 21614/675 « يَوْمَيْنِ عَنْ الْأَصْلِ وَيَوْمًا » ; il manque « يَوْمًا », d'après al-Dardīr (21604/536). Résolue.

Citée aussi : 1845 (10). Dernier n° 1900 (n° 1717 annulé), soit 1 899 anomalies ; prochain n° = 1901. Non résolus : 58, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p6.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 150 termes.
- `quizstat.js` (tout le cours) : A 2 255 | B 2 253 | C 2 252 | D 2 248. Unité 336 : 16 questions ; dernière réponse : B. Les 16 réponses désignées ont été relues ; aucune position répétée deux fois de suite.
- Contrôle du site : 2 192 fiches chargées, erreurs 0, anomalies 0 ; rendu des 19 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; saw-01-06-09b regardée à l'écran.

## Verdict
5 fiches `verifie`.

## Suite
Prochaine unité : 337 = saw-01-06-12 à -12d, synthèse et audit de la partie saw-01-06. Sources : Mawāhib t. 2, p. 450–451 (569/1000–1001) ; al-Dardīr / al-Dasūqī t. 1, p. 537–538 (21604/536–537) ; al-Kharashī 91/617 ; al-Mawwāq 21611/1044–1045 ; ʿUlaysh à partir de 21614/676.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 336)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 à -05 ✓ | saw-01-06 : 01 à 11b ✓ (19 fiches sur 23) | bāb saw-01 : 141 fiches sur 159 | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.108 | glossaire-p3.js v2.119 | saw-01-p1 à p5 figés | saw-01-p6.js v1.2
Quiz : A 2 255 | B 2 253 | C 2 252 | D 2 248 ; dernière réponse : B
Anomalies : dernier n° 1900 (n° 1717 annulé) ; prochain n° = 1901 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 337 = saw-01-06-12 à -12d, synthèse et audit
Textes attendus : aucun (lecture sur Shamela)
```
