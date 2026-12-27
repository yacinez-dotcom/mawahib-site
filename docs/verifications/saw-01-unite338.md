# Rapport de vérification — unité 338 (2026-12-27) : tenir son vœu ; « un mois », « une année »

**Unité :** fiches saw-01-07-01, -01b, -02, -03, -04, -04b, -05, -05b (8 fiches). Début de saw-01-07, dernière partie du bāb saw-01.
**Source :** Mawāhib al-Jalīl, t. 2, p. 451–452 (Shamela 569, pages 1001–1002).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 538–539 (Shamela 21604, pages 537–538).
**Témoins :** al-Kharashī et al-ʿAdawī (91/617–618) ; al-Mawwāq (21611/1045–1048) ; ʿUlaysh (21614/678–680).

**Fichiers :**
- `data/lecons/saw/saw-01-p7.js` v1.0 (nouveau, ≈ 39 Ko) ;
- `data/manifeste.js` v1.109 (ajout de ce fichier) ;
- `data/glossaire-p3.js` v2.121 (2 termes : نَاذِر, سَنَةٌ مُعَيَّنَة) ; ≈ 195 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite338\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 42 fragments arabes ; 41 constatés dans les pages lues. Le dernier, « وَلَا رَمَضَانَ الَّذِي » (05), est une correction proposée, présentée comme telle. Le fragment d'Ibn ʿArafa cité en 01 est à cheval sur deux pages (21611/1045–1046). Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 05 et 05b, deux tournures trop appréciatives remplacées par un ton neutre.
3. **Segments sans « ص »** : 01b, 04b, 05b ; les fiches le disent en alerte.
4. **Statuts** : mashhūr : 02 (le demi-mois), 03. Muʿtamad confirmé pour les huit. `wajib` 7, `mubah` 1 (05 : aucun texte n'emploie ce mot, la fiche le signale).
5. **Tarjīḥ d'al-Ḥaṭṭāb** : 04, le quatrième jour de la grande fête se remplace.
6. **Divergences** : 03, 04 (le quatrième jour), 04b, 05b (celui que l'on a forcé).
7. **Santé** : 03 et 05 rappellent que la santé passe d'abord ; 03 renvoie à un conseil personnel et ne tranche pas un cas réel.
8. **Cohérence** : saw-01-02-15b, saw-01-04-04, saw-01-06-06 et saw-01-06-09b relues ; aucune contradiction.

## Anomalies (3 nouvelles)
- 1903 (04b) : matn « وَيَنْوِيَ » ou « أَوْ يَنْوِيَ » selon les copies ; al-Dardīr, al-Mawwāq et ʿUlaysh retiennent le sens de « et ». Résolue.
- 1904 (05) : Mawāhib 569/1002 « وَلِأَنَّ رَمَضَانَ الَّتِي صَامَتْهُ » ; lire « وَلَا رَمَضَانَ الَّذِي », d'après la construction de la phrase et la suite. Résolue.
- 1905 (05) : al-Mawwāq 21611/1047 « إلَّا وَإِنْ يَنْوِي » ; lire « إلَّا أَنْ يَنْوِيَ ». Résolue.

Citées aussi : 1846 (03), 1847 (05). Dernier n° 1905 (n° 1717 annulé), soit 1 904 anomalies ; prochain n° = 1906. Non résolus : 58, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p7.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 153 termes.
- `quizstat.js` (tout le cours) : A 2 266 | B 2 264 | C 2 264 | D 2 260. Unité 338 : 24 questions ; dernière réponse : A. Les 24 réponses désignées ont été relues ; aucune position répétée deux fois de suite.
- Contrôle du site : 2 204 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; saw-01-07-04b regardée à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 339 = saw-01-07-06 à -09 (6 fiches), synthèse et audit de la partie : fin du bāb saw-01. Sources : Mawāhib t. 2, p. 452–454 (569/1002–1004) ; al-Dardīr / al-Dasūqī t. 1, p. 539–541 (21604/538–540) ; al-Kharashī 91/618–620 ; al-Mawwāq à partir de 21611/1048 ; ʿUlaysh à partir de 21614/680.
Ensuite : saw-02 (la retraite dans la mosquée), dont le plan est à détailler.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 338)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 à -06 ✓ | saw-01-07 : 01 à 05b ✓ (8 fiches sur 14) | bāb saw-01 : 153 fiches sur 159 | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.109 | glossaire-p3.js v2.121 | saw-01-p1 à p6 figés | saw-01-p7.js v1.0
Quiz : A 2 266 | B 2 264 | C 2 264 | D 2 260 ; dernière réponse : A
Anomalies : dernier n° 1905 (n° 1717 annulé) ; prochain n° = 1906 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 339 = saw-01-07-06 à -09, synthèse et audit ; fin du bāb saw-01
Textes attendus : aucun (lecture sur Shamela)
```
