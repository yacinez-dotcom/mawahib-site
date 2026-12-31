# Vérification — unité 389 : haj-01-10-01 à -08, du discours du septième jour à l'après-midi de ʿArafa

**Source :** Mawāhib al-Jalīl, t. 3, p. 117–119 (Shamela 569, pages 1226–1228).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 43–44 (Shamela 21604, pages 593–594).
**Témoins :** al-Kharashī et al-ʿAdawī (91/684–686) ; al-Mawwāq (21611/1210–1212) ; ʿUlaysh (21614/795–797) ; at-Tawḍīḥ (14442/1091–1096).

**Fichiers :** `data/lecons/haj/haj-01-p9.js` v1.3 (≈ 148 Ko) ; `data/glossaire-p4.js` v1.28 (4 termes : يَوْمُ التَّرْوِيَةِ, مُحَسِّرٌ, نَمِرَةُ, تَضَرُّعٌ). Inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite389\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : les citations arabes ont été retrouvées par outil dans les pages lues. Deux (« وَنُدِبَ بَيَاتُهُ بِهَا », « وَنُدِبَ نُزُولُهُ بِنَمِرَةَ ») sont coupées par des parenthèses chez al-Dardīr (21604/593) et ont été vues à l'œil. Les phrases en français ont été relues, sans outil.
2. **01, 06** : sunna, contre la lettre de Khalīl (al-Dardīr, al-Dasūqī, al-Ḥaṭṭāb). 01 : une seule partie est « connu », deux parties est « rājiḥ » ; les deux statuts sont donnés.
3. **02 à 05** : recommandés selon al-Dardīr ; al-Ḥaṭṭāb range ces gestes parmi les sunnas : divergence citée dans la fiche 02.
4. **05** : l'emplacement de Namira est discuté ; ʿUlaysh l'identifie à ʿOurana, où se tenir ne compte pas. La règle dit de passer l'après-midi à l'intérieur de ʿArafa : précaution de rédaction, signalée.
5. **07** : celui qui a manqué l'imam réunit seul (al-Dardīr et trois autres) ; al-Jazūlī dit l'inverse, comme avis connu ; al-Ḥaṭṭāb le trouve étrange. Divergence citée.
6. **08** : le rappel de rester jusqu'après le coucher renvoie à haj-01-07-01.
7. **05, 06, 08** : sans « ص » : l'alerte le dit.
8. **Statuts juridiques** : `sunna` 3, `mandub` 5. Muʿtamad confirmé pour les huit.

## Anomalies (2 nouvelles)
- 2412 (02) : Mawāhib 569/1227, phrase « وَالْحَاصِلُ… » brouillée ; sens rétabli par la suite de la page et par at-Tawḍīḥ (14442/1095). Résolue. Le sens change.
- 2413 (06) : at-Tawḍīḥ 14442/1091 « أَوْ صَلَّى بَعْدَهُ » ; lire « وَصَلَّى » (91/685 ; 21604/593). Résolue. Le sens change.

Citées aussi : 2375, 2376, 2377. Dernier n° 2413 (n° 1717 annulé), soit 2 412 anomalies ; prochain n° = 2414. Non résolues : 66, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 225 termes.
- `quizstat.js` (tout le cours) : A 2 533 | B 2 533 | C 2 533 | D 2 533. Unité 389 : 24 questions, 6 par position ; dernière réponse : C.
- Contrôle du site : 2 517 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 390 = haj-01-10-09 à -11 et synthèse de haj-01-10, puis haj-01-11-01 à -04 environ. Sources : Mawāhib 569/1228–1229 ; al-Dardīr / al-Dasūqī 21604/594. Prévoir haj-01-p10.js si haj-01-p9.js approche 190 Ko.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 389)
```
Livre du pèlerinage : [██████████████░░░░░░] 71 % (213 pages sur 301) ; plan : 78 % (234 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -09 ✓ (237 fiches) | haj-01-10 : 8 sur 11 | haj-01-11 à -14 : plan ✓
Données : plan-p5.js v1.7 | manifeste.js v1.121 | glossaire-p4.js v1.28 | haj-01-p8.js v1.4 | haj-01-p9.js v1.3
Quiz : A 2 533 | B 2 533 | C 2 533 | D 2 533 ; dernière réponse : C
Anomalies : dernier n° 2413 (n° 1717 annulé) ; prochain n° = 2414 ; alertes en attente : 8
Prochaine unité : 390 = haj-01-10-09 à -11, synthèse, puis Mouzdalifa
Textes attendus : aucun (lecture sur Shamela)
```
