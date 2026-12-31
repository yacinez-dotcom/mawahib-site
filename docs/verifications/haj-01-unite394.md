# Vérification — unité 394 : haj-01-12-17 à -24, les retards qui coûtent une bête, le malade et son remplaçant

**Source :** Mawāhib al-Jalīl, t. 3, p. 130–131 (Shamela 569, pages 1239–1240).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 47–48 (Shamela 21604, pages 597–598).
**Témoins :** al-Kharashī et al-ʿAdawī (91/689–691) ; al-Mawwāq (21611/1222–1224) ; ʿUlaysh (21614/804–806) ; at-Tawḍīḥ (14442/1110–1111).

**Fichiers :** `data/lecons/haj/haj-01-p11.js` v1.0 (nouveau, ≈ 44 Ko) ; `data/lecons/haj/haj-01-p10.js` v1.4 (corrigé, puis figé) ; `data/manifeste.js` v1.123 ; `data/glossaire-p4.js` v1.30 (2 termes : الِاسْتِنَابَةُ, الْمُحَرَّمُ). Inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite394\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Correction d'une fiche déjà livrée
**haj-01-12-16** (unité 393) : la divergence disait qu'al-Mawwāq comprend « avant le grand tour » et qu'al-Dasūqī le corrige. La page 21611/1222, lue pour cette unité, montre qu'al-Mawwāq s'est corrigé lui-même (« لَكِنَّهُ إنَّمَا عَنَى قَبْلَ الْحَلْقِ »). Texte rectifié ; page ajoutée aux références des fiches 15 et 16. La règle ne change pas.

## Contrôles des 8 fiches
1. **Traçabilité** : les citations arabes ont été retrouvées par outil dans les pages lues. Les phrases en français ont été relues, sans outil.
2. **17** : al-Dardīr demande une bête dès la fin des jours des cailloux ; al-Dasūqī le corrige d'après al-Moudawwana. La fiche suit al-Dasūqī et cite l'écart.
3. **18** : la bête n'est due qu'en mouḥarram ; le grand tour reste dû.
4. **19** : une seule bête pour un caillou ou pour tous. Alerte : les textes ne parlent pas du jet de nuit à cause de la foule.
5. **20, 21** : l'enfant et le malade ne suivent pas la même règle ; les deux raisons (Ibn ʿAbd as-Salām) sont expliquées.
6. **22** : obligation d'après al-Ḥaṭṭāb (« الظَّاهِرُ ») et al-Kharashī (« وُجُوبًا »).
7. **23, 24** : sans « ص » : l'alerte le dit. L'ordre des trois stèles est renvoyé à la partie 13.
8. **Statuts juridiques** : `wajib` 8. Muʿtamad confirmé pour les huit.

## Anomalies (1 nouvelle)
- 2424 (19) : al-Mawwāq 21611/1223 « الْمَرَّةُ اسْمٌ لِلْحَصَاةِ » ; lire « الْجَمْرَةُ », d'après le contexte. Résolue. Le sens change.

Citées aussi : 2390 à 2393. À numéroter avec la partie 13 : al-Mawwāq 21611/1225 « بِسَبْعٍ وَأَرْبَعِينَ حَصَاةً » (47), alors que 7 + 21 + 21 = 49.
Dernier n° 2424 (n° 1717 annulé), soit 2 423 anomalies ; prochain n° = 2425. Non résolues : 67, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 228 termes.
- `quizstat.js` (tout le cours) : A 2 566 | B 2 566 | C 2 566 | D 2 566. Unité 394 : 24 questions, 6 par position ; dernière réponse : C.
- Contrôle du site : 2 556 fiches chargées, erreurs 0, anomalies 0 ; rendu de 9 pages (les 8 fiches et la fiche 16 corrigée) : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie` ; 1 fiche corrigée.

## Suite
Prochaine unité : 395 = haj-01-12-25 à -27 et synthèse de haj-01-12, puis haj-01-13-01 à -04 environ. Sources : Mawāhib 569/1240–1242 ; al-Dardīr / al-Dasūqī 21604/598–599 ; al-Mawwāq 21611/1224–1226.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 394)
```
Livre du pèlerinage : [███████████████░░░░░] 75 % (225 pages sur 301) ; plan : 78 % (234 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -11 ✓ (260 fiches) | haj-01-12 : 24 sur 27 | haj-01-13 et -14 : plan ✓
Données : plan-p5.js v1.7 | manifeste.js v1.123 | glossaire-p4.js v1.30 | haj-01-p10.js v1.4 | haj-01-p11.js v1.0
Quiz : A 2 566 | B 2 566 | C 2 566 | D 2 566 ; dernière réponse : C
Anomalies : dernier n° 2424 (n° 1717 annulé) ; prochain n° = 2425 ; alertes en attente : 8
Prochaine unité : 395 = haj-01-12-25 à -27, synthèse, puis les nuits de Minā
Textes attendus : aucun (lecture sur Shamela)
```
