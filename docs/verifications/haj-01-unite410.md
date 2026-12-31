# Vérification — unité 410 : haj-01-17-07 à -14, ce qui coûte une poignée, une compensation, ou rien

**Source :** Mawāhib al-Jalīl, t. 3, p. 163–165 (Shamela 569, pages 1272–1274).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 64–66 (Shamela 21604, pages 614–616).
**Témoins :** al-Kharashī et al-ʿAdawī (91/708–710) ; al-Mawwāq (21611/1261–1265) ; ʿUlaysh (21614/845–848) ; at-Tawḍīḥ (14442/1166–1178).

**Fichiers :** `haj-01-p14.js` v1.3 (≈ 185 Ko, **figé** : l'unité suivante ouvre `haj-01-p15.js`) ; `glossaire-p4.js` v1.41 (عَلَقَة). Code, plan et manifeste inchangés.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite410\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : citations arabes recherchées par outil dans les pages lues ; celles que le matn entre parenthèses coupe, vérifiées à l'œil. Le français a été relu, sans outil.
2. **08** : poux tués parce qu'ils gênaient : al-Dardīr (compensation) est corrigé par al-Dasūqī et Khalīl (une poignée) : dit en `muatamad` et en `divergences`.
3. **10** : la règle dit de chasser sans tuer ; les avis sur le fait de tuer une puce sont en `divergences`.
4. **13** : `muatamad` contre le texte de Khalīl : al-Dardīr le juge faible et suit al-Moudawwana.
5. **14** : la facilité ne vaut que pour celui qui croyait être sorti de son état ; l'explication d'al-Kharashī (ignorance, oubli) est en `divergences`.
6. **08, 12** : sans « ص » : l'alerte le dit.
7. **Non traités par les textes, signalés** : animal de compagnie, colorations, douche chaude.
8. **Statuts juridiques** : `haram` 5, `wajib` 2, `mubah` 1. Muʿtamad confirmé pour les huit.

## Anomalies (6 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2528 | 08 | at-Tawḍīḥ 14442/1174 « لِلشَّعْرَةِ فَأَقَلَّ » | « لِلْعَشَرَةِ » (contexte). Le sens change |
| 2529 | 08 | at-Tawḍīḥ 14442/1175 « وَهِيَ الْحَفْنَةُ » | « وَهِيَ دُونَ الْحَفْنَةِ » (569/1272). Le sens change |
| 2530 | 10 | al-Mawwāq 21611/1263 « الْقَمْلَةَ » | « الْحَلَمَةَ » (569/1273). Le sens s'inverse |
| 2531 | 13 | al-Ḥaṭṭāb 569/1273 « دُونَ تَرْكٍ » | « دُونَ تَدَلُّكٍ » (sens d'al-Dardīr, 21604/615). Le sens change |
| 2532 | 13 | al-Mawwāq 21611/1264 « وَأَلْقَى الْوَسَخَ » | « وَأَنْقَى » (14442/1170). Sens proche |
| 2533 | 13 | al-Dasūqī 21604/615 « الْأَشْيَاءِ » | « الْأَشْيَاخِ » (91/710). Le sens change |

Citées aussi : 2468 à 2473.
Dernier n° 2533 (n° 1717 annulé), soit 2 532 anomalies ; prochain n° = 2534. Non résolues : 69, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 253 termes.
- `quizstat.js` (tout le cours) : A 2 664 | B 2 664 | C 2 664 | D 2 664. Unité : 24 questions, 6 par position ; dernière réponse : C.
- Contrôle du site : 2 673 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 411 = haj-01-17-15 à -22 (plusieurs gestes d'un coup, recommencer, le plus grand vêtement, l'enlever aussitôt, le temps d'une prière, l'excuse, le mouton, les six pauvres), dans `haj-01-p15.js`. Sources : Mawāhib 569/1274–1275 ; al-Dardīr / al-Dasūqī 21604/616–617 ; al-Kharashī 91/710 et suivantes ; al-Mawwāq 21611/1264 et suivantes ; ʿUlaysh 21614/848 et suivantes.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 410)
```
Livre du pèlerinage : [█████████████████░░░] 86 % (259 pages sur 301) ; plan : 88 % (264 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ | haj-01-01 à -16 ✓ | haj-01-17 : 14 sur 25 | haj-01-18 : plan ✓
Données : plan-p5.js v1.9 | manifeste.js v1.126 | glossaire-p4.js v1.41 | haj-01-p14.js v1.3 (figé)
Quiz : A 2 664 | B 2 664 | C 2 664 | D 2 664 ; dernière réponse : C
Anomalies : dernier n° 2533 (n° 1717 annulé) ; prochain n° = 2534 ; alertes en attente : 8
Prochaine unité : 411 = haj-01-17-15 à -22
Textes attendus : aucun (lecture sur Shamela)
```
