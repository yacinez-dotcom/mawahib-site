# Vérification — unité 407 : haj-01-16-09 à -16, l'huile, les ongles, les poils, le parfum

**Source :** Mawāhib al-Jalīl, t. 3, p. 155–158 (Shamela 569, pages 1264–1267).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 60–61 (Shamela 21604, pages 610–611).
**Témoins :** al-Kharashī et al-ʿAdawī (91/705–706) ; al-Mawwāq (21611/1252–1255) ; ʿUlaysh (21614/837–839) ; at-Tawḍīḥ (14442/1164–1172).

**Fichiers :** `haj-01-p14.js` v1.0 (nouveau, ≈ 45 Ko) ; `manifeste.js` v1.126 ; `glossaire-p4.js` v1.38 (وَسَخ, شُقُوق, عُود). Code et plan inchangés.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite407\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : citations arabes recherchées par outil dans les pages lues ; celles que le matn entre parenthèses coupe, vérifiées à l'œil. Le français a été relu, sans outil.
2. **11** : al-Ḥaṭṭāb parle de compensation pour tout ; al-Dasūqī distingue selon la quantité et la raison : l'alerte le dit et renvoie à la partie 17.
3. **12** : produit parfumé avec des plantes légères : désaccord en `divergences`.
4. **14, 15** : l'huile parfumée coûte toujours une compensation ; sans parfum, tout dépend du besoin.
5. **15** : confirmé pour la paume et la plante ; « non départagé » pour le reste du corps. Correction de Khalīl par al-Ḥaṭṭāb en `tarjih_hattab`.
6. **10** : sans « ص » : l'alerte le dit.
7. **Non traités par les textes, signalés** : gel, après-shampoing, gel pour les mains, lingettes, crèmes, crème solaire, déodorant.
8. **Statuts juridiques** : `makruh` 1, `haram` 4, `mubah` 3. Muʿtamad confirmé pour les huit (en partie pour la 15).

## Anomalies (7 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2512 | 09 | al-Mawwāq 21611/1252 « لَا يَصِفُهُنَّ » | « يَصِفُهُنَّ » (14442/1164). Le sens s'inverse |
| 2513 | 12 | ʿUlaysh 21614/838 « غَيْرِهِ مُطَيَّبٍ » | « غَيْرِ مُطَيَّبٍ » (sens d'al-Dardīr, 21604/610). Le sens change |
| 2514 | 13 | ʿUlaysh 21614/838 « فَحَلَفَهُ » | « فَحَلَقَهُ » (21604/610). Le sens change |
| 2515 | 14 | ʿUlaysh 21614/838 : phrase imprimée deux fois | une seule fois. Même sens |
| 2516 | 15 | at-Tawḍīḥ 14442/1170 « وَاقْتَصَرَهَا » | « وَاخْتَصَرَهَا » (569/1266). Le sens change |
| 2517 | 15 | al-Ḥaṭṭāb 569/1266 « أَوْ مِنْ عِلَّةٍ كَمَا قَالَ الْبَرَاذِعِيُّ » | « لَا مِنْ عِلَّةٍ » (même page). Le sens s'inverse |
| 2518 | 16 | al-Kharashī 91/706 « الطِّيبِ الْمَذْكُورِ » | « الْمُذَكَّرِ » (569/1267). Le sens change |

Citées aussi : 2462, 2463, 2464.
Dernier n° 2518 (n° 1717 annulé), soit 2 517 anomalies ; prochain n° = 2519. Non résolues : 69, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.
À numéroter ensuite : at-Tawḍīḥ 14442/1167 « قَارُورَةُ الْمِسْكِ… غَيْرَ مَشْقُوقَةٍ » pour « فَأْرَةُ » (fiche 16-20).

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 248 termes.
- `quizstat.js` (tout le cours) : A 2 644 | B 2 644 | C 2 644 | D 2 644. Unité : 24 questions, 6 par position ; dernière réponse : C.
- Contrôle du site : 2 649 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 408 = haj-01-16-17 à -24 (le parfum sans odeur, le collyre, le plat parfumé, le flacon fermé, le parfum d'avant, le parfum reçu, l'enlever), puis 409 = -25, -26 et la synthèse. Sources : Mawāhib 569/1267–1270 ; al-Dardīr / al-Dasūqī 21604/611–613 ; al-Kharashī 91/706 et suivantes ; al-Mawwāq 21611/1255 et suivantes ; ʿUlaysh 21614/839 et suivantes ; at-Tawḍīḥ 14442/1164–1171.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 407)
```
Livre du pèlerinage : [█████████████████░░░] 84 % (252 pages sur 301) ; plan : 88 % (264 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ | haj-01-01 à -15 ✓ | haj-01-16 : 16 sur 26 | haj-01-17, -18 : plan ✓
Données : plan-p5.js v1.9 | manifeste.js v1.126 | glossaire-p4.js v1.38 | haj-01-p14.js v1.0
Quiz : A 2 644 | B 2 644 | C 2 644 | D 2 644 ; dernière réponse : C
Anomalies : dernier n° 2518 (n° 1717 annulé) ; prochain n° = 2519 ; alertes en attente : 8
Prochaine unité : 408 = haj-01-16-17 à -24
Textes attendus : aucun (lecture sur Shamela)
```
