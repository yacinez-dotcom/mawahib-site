# Vérification — unité 404 : haj-01-15-17 à -24, la litière, le tissu levé, le fardeau, changer et laver, soigner

**Source :** Mawāhib al-Jalīl, t. 3, p. 143–146 (Shamela 569, pages 1252–1255).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 56–58 (Shamela 21604, pages 606–608).
**Témoins :** al-Kharashī et al-ʿAdawī (91/701–703) ; al-Mawwāq (21611/1243–1247) ; ʿUlaysh (21614/829–832) ; at-Tawḍīḥ (14442/1157–1159).

**Fichiers :** `data/lecons/haj/haj-01-p13.js` v1.1 (≈ 90 Ko). Inchangés : le code, le plan, le manifeste, le glossaire.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite404\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Erreur livrée en unité 403, corrigée ici
**haj-01-15-12** attribuait à al-Ḥaṭṭāb la phrase « وَالْأَقْرَبُ جَوَازُ ذَلِكَ » (permettre le tissu levé contre la chaleur, à cause du hadith d'Oumm al-Ḥouṣayn). La page 14442/1159, lue pour cette unité, montre que la phrase est de **Khalīl, dans at-Tawḍīḥ** ; al-Ḥaṭṭāb la recopie dans une longue citation. L'outil avait pourtant signalé cette page. Corrigés : l'explication, `tarjih_hattab` (vidé), `divergences`, une question du quiz et sa réponse, l'alerte 2494, les références. La règle pratique ne change pas.

## Contrôles des 8 fiches
1. **Traçabilité** : les citations arabes ont été recherchées par outil dans les pages lues ; celles que le matn entre parenthèses coupe ont été vérifiées à l'œil. Les phrases en français ont été relues, sans outil.
2. **17** : `muatamad` « Confirmé, contre la lettre de Khalīl » : al-Dardīr juge « لَا فِيهَا » faible.
3. **18** : interdiction confirmée ; compensation « non départagée » (obligatoire ou recommandée).
4. **21** : `haram` vise le tissu qui a, ou peut avoir, des poux, sans impureté ; la règle dit d'abord le cas courant aujourd'hui : sûr qu'il n'y en a pas, on lave.
5. **22** : lecture « وَبَطُّ » (percer) gardée contre Mawāhib et al-Mawwāq (« وَرَبْطُ », bander).
6. **23, 24** : sans « ص » : l'alerte le dit.
7. **Questions d'aujourd'hui** non traitées par les textes, signalées : voiture, car, avion, parasol, opération, prise de sang, perfusion.
8. **Statuts juridiques** : `mubah` 6, `haram` 2. Muʿtamad confirmé pour les huit (en partie pour la 18).

## Anomalies (5 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2496 | 18 | al-Ḥaṭṭāb 569/1253, citant Sanad : Ibn al-Mājishoūn permet puis refuse | **non résolue** : l'un des deux noms est faux ; al-Mawwāq (21611/1245) lui attribue la permission. Le sens change |
| 2497 | 18 | ʿUlaysh 21614/830 « سَاتِرًا » | « سَائِرًا » (21604/607). Le sens change |
| 2498 | 21 | ʿUlaysh 21614/831 « قَالَ قَتَلَ » | « فَإِنْ قَتَلَ » (21604/607). Le sens change |
| 2499 | 22 | al-Dasūqī 21604/608 « وَقَصْدٌ » | « وَفَصْدٌ » (matn). Le sens change |
| 2500 | 24 | al-Dardīr 21604/608 « وَافْتَدَى » | « افْتَدَى » (21614/832). Même sens |

Citées aussi : 2451 à 2456.
Dernier n° 2500 (n° 1717 annulé), soit 2 499 anomalies ; prochain n° = 2501. Non résolues : 69, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 239 termes.
- `quizstat.js` (tout le cours) : A 2 624 | B 2 624 | C 2 624 | D 2 624. Unité 404 : 24 questions, 6 par position ; dernière réponse : C.
- Contrôle du site : 2 625 fiches chargées, erreurs 0, anomalies 0 ; rendu de 9 pages (les 8 fiches et la fiche 12 corrigée) : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie` ; 1 fiche corrigée.

## Suite
Prochaine unité : 405 = haj-01-15-25 à -32 et la synthèse de la partie 15 (la ceinture d'argent, les bandages, les pansements, l'argent à rendre, la soie et les bijoux). Sources : Mawāhib 569/1255–1256 ; al-Dardīr / al-Dasūqī 21604/608–609 ; al-Kharashī 91/703 ; al-Mawwāq 21611/1247 et suivantes ; ʿUlaysh 21614/832–833 ; at-Tawḍīḥ 14442/1159–1162.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 404)
```
Livre du pèlerinage : [████████████████░░░░] 80 % (240 pages sur 301) ; plan : 88 % (264 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -14 ✓ (329 fiches) | haj-01-15 : 24 sur 32 | haj-01-16 à -18 : plan ✓
Données : plan-p5.js v1.8 | manifeste.js v1.125 | glossaire-p4.js v1.35 | haj-01-p13.js v1.1
Quiz : A 2 624 | B 2 624 | C 2 624 | D 2 624 ; dernière réponse : C
Anomalies : dernier n° 2500 (n° 1717 annulé) ; prochain n° = 2501 ; alertes en attente : 8
Prochaine unité : 405 = haj-01-15-25 à -32 et la synthèse
Textes attendus : aucun (lecture sur Shamela)
```
