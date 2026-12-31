# Vérification — unité 408 : haj-01-16-17 à -24, le parfum : sans odeur, dans l'œil, dans le plat, dans le flacon, avant, reçu

**Source :** Mawāhib al-Jalīl, t. 3, p. 158–162 (Shamela 569, pages 1267–1271).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 61–63 (Shamela 21604, pages 611–613).
**Témoins :** al-Kharashī et al-ʿAdawī (91/706–707) ; al-Mawwāq (21611/1255–1260) ; ʿUlaysh (21614/839–842) ; at-Tawḍīḥ (14442/1164–1171).

**Fichiers :** `haj-01-p14.js` v1.1 (≈ 90 Ko) ; `glossaire-p4.js` v1.39 (قَارُورَة, خَلُوق). Code, plan et manifeste inchangés.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite408\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : citations arabes recherchées par outil dans les pages lues ; celles que le matn entre parenthèses coupe, vérifiées à l'œil. Le français a été relu, sans outil.
2. **17** : interdit sans compensation : les deux moitiés viennent d'al-Dardīr.
3. **18** : `mubah` vise le soin nécessaire ; la compensation due malgré le besoin est dans la règle.
4. **20** : `makruh` : al-Ḥaṭṭāb (« وَقَدْ أَسَاءَ فِي حَمْلِهِ ») et la fiche 05.
5. **21** : confirmé pour un parfum fondu ; s'il reste visible, « non départagé » (al-Dardīr contre al-Dasūqī).
6. **22** : al-Dardīr distingue peu et beaucoup (« عَلَى الْمُعْتَمَدِ ») ; al-Dasūqī corrige et distingue odeur et matière : les deux sont dans `muatamad`, la règle suit les deux.
7. **24** : « non départagé » pour le parfum de la Kaʿba abondant et gardé.
8. **23** : sans « ص » : l'alerte le dit.
9. **Non traités par les textes, signalés** : gouttes, mascara, lentilles, arômes, vanille.
10. **Statuts juridiques** : `haram` 2, `makruh` 2, `mubah` 4. Muʿtamad confirmé pour les huit (en partie pour 21, 22 et 24).

## Anomalies (6 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2519 | 20 | at-Tawḍīḥ 14442/1167 « قَارُورَةُ الْمِسْكِ » | « فَأْرَةُ الْمِسْكِ » (569/1269). Le sens change |
| 2520 | 20 | al-Ḥaṭṭāb 569/1269 « مَمْشُوقَةٍ » (deux fois) | « مَشْقُوقَةٍ » (21604/611). Le sens change |
| 2521 | 22 | al-Ḥaṭṭāb 569/1270 « فَجَلَسَ » | « فَحَسَنٌ » (91/707). Le sens change |
| 2522 | 22 | al-Ḥaṭṭāb 569/1270 « لِغَيْرِ مُقْتَدًى بِهِ » | « لِمُقْتَدًى بِهِ » (matn). Le sens s'inverse |
| 2523 | 22 | al-Dasūqī 21604/612 « حَرُمَ الطِّيبُ » | « جِرْمَ الطِّيبِ » (21614/842). Le sens change |
| 2524 | 24 | al-Ḥaṭṭāb 569/1271 « الْقِيرِ » | « الْغَيْرِ » (21604/612). Le sens change |

Dernier n° 2524 (n° 1717 annulé), soit 2 523 anomalies ; prochain n° = 2525. Non résolues : 69, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.
À numéroter en partie 17 : al-Dasūqī 21604/613 « وَأَحْرَى لِتَطْيِيبِهِ » pour « وَأُخْرَى ».

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 250 termes.
- `quizstat.js` (tout le cours) : A 2 650 | B 2 650 | C 2 650 | D 2 650. Unité : 24 questions, 6 par position ; dernière réponse : C.
- Contrôle du site : 2 657 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 409 = haj-01-16-25, -26, la synthèse de la partie 16, puis haj-01-17-01 à -04 (parfumer ou raser quelqu'un d'autre). Sources : Mawāhib 569/1271–1272 ; al-Dardīr / al-Dasūqī 21604/613–614 ; al-Kharashī 91/707–708 ; al-Mawwāq 21611/1260–1261 ; ʿUlaysh 21614/843 et suivantes ; at-Tawḍīḥ 14442/1168–1169.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 408)
```
Livre du pèlerinage : [█████████████████░░░] 85 % (256 pages sur 301) ; plan : 88 % (264 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ | haj-01-01 à -15 ✓ | haj-01-16 : 24 sur 26 | haj-01-17, -18 : plan ✓
Données : plan-p5.js v1.9 | manifeste.js v1.126 | glossaire-p4.js v1.39 | haj-01-p14.js v1.1
Quiz : A 2 650 | B 2 650 | C 2 650 | D 2 650 ; dernière réponse : C
Anomalies : dernier n° 2524 (n° 1717 annulé) ; prochain n° = 2525 ; alertes en attente : 8
Prochaine unité : 409 = haj-01-16-25, -26, la synthèse, et haj-01-17-01 à -04
Textes attendus : aucun (lecture sur Shamela)
```
