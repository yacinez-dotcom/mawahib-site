# Vérification — unité 397 : haj-01-13-13 à -20, le caillou perdu, l'ordre des stèles, les oublis

**Source :** Mawāhib al-Jalīl, t. 3, p. 134–136 (Shamela 569, pages 1243–1245).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 50–52 (Shamela 21604, pages 600–602).
**Témoins :** al-Kharashī et al-ʿAdawī (91/693–694) ; al-Mawwāq (21611/1228–1230) ; ʿUlaysh (21614/812–815) ; at-Tawḍīḥ (14442/1115, 1117).

**Fichiers :** `data/lecons/haj/haj-01-p11.js` v1.3 (≈ 174 Ko) ; `data/glossaire-p4.js` v1.33 (2 termes : تَرْتِيبُ الْجِمَارِ, تَتَابُعُ الرَّمْيِ). Inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite397\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : les citations arabes ont été recherchées par outil dans les pages lues. Une seule n'a pas été retrouvée telle quelle (fiche 17, « وَإِعَادَةِ مَا بَعْدَهَا وُجُوبًا… ») : elle est coupée par les parenthèses du matn (21604/601), et a été vérifiée à l'œil. Les phrases en français ont été relues, sans outil.
2. **15** : hésitation (`taraddud`) de Khalīl, tranchée par al-Dardīr et al-Ḥaṭṭāb. Le conseil de relancer un caillou vient de la fiche, et l'alerte le dit.
3. **16** : al-Kharashī appelle « la plus grande » la première stèle : signalé, pour éviter la confusion.
4. **17** : les deux réponses personnelles d'al-Ḥaṭṭāb (plus de temps que pour une série) sont données comme les siennes, sans texte avant lui.
5. **18** : « le plus répandu » n'est donné que là où Ibn Bashīr le dit ; l'autre voie (condition quand on n'a pas oublié) figure dans `divergences`.
6. **20** : `mashhur` pour le premier avis de Mālik, d'après al-Bājī (par ʿUlaysh) ; retour de Mālik signalé.
7. **13, 14, 16, 19, 20** : sans « ص » : l'alerte le dit.
8. **Statuts juridiques** : `wajib` 6, `mandub` 1, `mubah` 1. Muʿtamad confirmé pour les huit.

## Anomalies (8 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2428 | 13 | al-Mawwāq 21611/1228 « خَرَجَتْ إلَيْهَا » | « تَدَحْرَجَتْ إلَيْهَا » (14442/1115). Le sens change |
| 2429 | 13 | al-Mawwāq 21611/1228 « الْمَرْسَى » | « الْمَرْمَى » (14442/1115). Le sens change |
| 2430 | 16 | al-Mawwāq 21611/1229, passage d'al-Kāfī brouillé | **non résolue** (al-Kāfī non lu) ; passage non utilisé |
| 2431 | 15 | ʿUlaysh 21614/813 « لِلشَّيْخَيْنِ الْمُتَقَدِّمِينَ » | « الْمُتَأَخِّرَيْنِ » (91/694). Le sens s'inverse |
| 2432 | 17 | ʿUlaysh 21614/814 « أَوْ رَمَى فِي رَابِعِهِ » | « وَرَمَى » (91/694). Le sens change |
| 2433 | 17 | al-Mawwāq 21611/1230 « بَعْدَ يَوْمِهِ » | « بَعْدَ رَمْيِ يَوْمَيْنِ » (569/1244). Le sens change |
| 2434 | 18 | al-Ḥaṭṭāb 569/1244 « إلَّا أَنَّهُ مِنْ شُرُوطِ » | « لَا أَنَّهُ » (d'après le contexte et 569/1245). Le sens s'inverse |
| 2435 | 18 | al-Ḥaṭṭāb 569/1245 « مُطْلَقًا مَعَ الذِّكْرِ » | « مُطْلَقًا أَوْ مَعَ الذِّكْرِ » (569/1243). Le sens change |

Citée aussi : 2399.
Dernier n° 2435 (n° 1717 annulé), soit 2 434 anomalies ; prochain n° = 2436. Non résolues : 68, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 234 termes.
- `quizstat.js` (tout le cours) : A 2 585 | B 2 585 | C 2 585 | D 2 585. Unité 397 : 24 questions, 6 par position ; dernière réponse : C.
- Contrôle du site : 2 579 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 398 = haj-01-13-21 à -25 et la synthèse de la partie 13 (jeter pour un enfant, les meilleurs moments, les invocations). `haj-01-p11.js` approche de 200 Ko : ouvrir `haj-01-p12.js` (manifeste). Sources : Mawāhib 569/1245 ; al-Dardīr / al-Dasūqī 21604/602 ; al-Kharashī 91/694–695 ; al-Mawwāq 21611/1230–1231 ; ʿUlaysh 21614/815–817 ; at-Tawḍīḥ 14442/1118–1119.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 397)
```
Livre du pèlerinage : [███████████████░░░░░] 76 % (230 pages sur 301) ; plan : 78 % (234 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -12 ✓ (287 fiches) | haj-01-13 : 20 sur 25 | haj-01-14 : plan ✓
Données : plan-p5.js v1.7 | manifeste.js v1.123 | glossaire-p4.js v1.33 | haj-01-p11.js v1.3
Quiz : A 2 585 | B 2 585 | C 2 585 | D 2 585 ; dernière réponse : C
Anomalies : dernier n° 2435 (n° 1717 annulé) ; prochain n° = 2436 ; alertes en attente : 8
Prochaine unité : 398 = haj-01-13-21 à -25 et la synthèse
Textes attendus : aucun (lecture sur Shamela)
```
