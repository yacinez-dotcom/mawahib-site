# Vérification — unité 399 : haj-01-14-01 à -08b, al-Mouḥaṣṣab, les tours d'adieu, la femme qui attend son grand tour

**Source :** Mawāhib al-Jalīl, t. 3, p. 136–139 (Shamela 569, pages 1245–1248).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 52–54 (Shamela 21604, pages 602–604).
**Témoins :** al-Kharashī et al-ʿAdawī (91/695–697) ; al-Mawwāq (21611/1231–1234) ; ʿUlaysh (21614/817–820) ; at-Tawḍīḥ (14442/1133–1137).

**Fichiers :** `data/lecons/haj/haj-01-p12.js` v1.1 (≈ 84 Ko). Inchangés : le code, le plan, le manifeste, le glossaire.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite399\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 9 fiches
1. **Traçabilité** : les citations arabes ont été recherchées par outil dans les pages lues ; celles que le matn entre parenthèses coupe ont été vérifiées à l'œil. Les phrases en français ont été relues, sans outil.
2. **01** : règle déjà annoncée en 13-07 (permission de laisser l'arrêt) ; les deux fiches concordent.
3. **02** : dispense de celui qui est parti plus tôt (al-Kharashī), réfutée par al-Bannānī (par ʿUlaysh) : divergence citée.
4. **05** : `makruh` d'après al-Dasūqī et al-ʿAdawī.
5. **08, 08b** : sujet sensible. La règle retenue (al-Dardīr) est donnée comme telle. Les avis d'allègement sont ceux qu'al-ʿAdawī et ʿUlaysh rapportent eux-mêmes ; ils ne sont pas présentés comme l'avis retenu, et la fiche renvoie à un savant. Avions, visas, médicaments : non traités par les textes, signalé.
6. **08b** : sortie de l'état de pèlerinage par une bête : ʿIyāḍ (par al-ʿAdawī) contre al-Dasūqī, divergence citée.
7. **Statuts juridiques** : `mandub` 5, `mubah` 1, `makruh` 1, `wajib` 2. Muʿtamad confirmé pour les neuf.

## Anomalies (5 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2439 | 01 | al-Dasūqī 21604/603 « تَمَامِ الْمُنَاسِبِ » | « الْمَنَاسِكِ » (91/695). Le sens change |
| 2440 | 07 | al-Mawwāq 21611/1234 « وَلَمْ يَجِدْ لَهُ » | « وَلَمْ يَحُدَّ لَهُ » (569/1247). Le sens change |
| 2441 | 08 | al-Ḥaṭṭāb 569/1248 « وَأَمَّا الْحَامِلُ فَلَا يَدُومُ » | « الْحَائِلُ » (d'après le contexte). Le sens s'inverse |
| 2442 | 08 | at-Tawḍīḥ 14442/1137 « وَأَمَّا الْحَامِلُ فَلَا » | « الْحَائِضُ » (569/1248). Le sens change |
| 2443 | 08b | ʿUlaysh 21614/820 « وَابْنِ أَبِي زَيْدٍ التُّونُسِيِّ » | « وَالتُّونُسِيِّ » (569/1248, 21604/604). Le sens change |

Citées aussi : 2402 à 2407.
Dernier n° 2443 (n° 1717 annulé), soit 2 442 anomalies ; prochain n° = 2444. Non résolues : 68, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 234 termes.
- `quizstat.js` (tout le cours) : A 2 598 | B 2 598 | C 2 598 | D 2 597. Unité 399 : 27 questions (7, 7, 7, 6) ; dernière réponse : C. À compenser en 400 (un D de plus).
- Contrôle du site : 2 593 fiches chargées, erreurs 0, anomalies 0 ; rendu des 9 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
9 fiches `verifie`.

## Suite
Prochaine unité : 400 = haj-01-14-09 à -16 et la synthèse (le groupe, le caillou qui a déjà servi, les mots à éviter, les sandales, porter quelqu'un). Sources : Mawāhib 569/1248–1249 ; al-Dardīr / al-Dasūqī 21604/604 ; al-Kharashī 91/697–700 ; al-Mawwāq 21611/1234–1237 ; ʿUlaysh 21614/820–825 ; at-Tawḍīḥ 14442/1113, 1137. Fin du premier faṣl du plan ; ensuite, plan de la suite à partir de 569/1249.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 399)
```
Livre du pèlerinage : [███████████████░░░░░] 77 % (233 pages sur 301) ; plan : 78 % (234 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -13 ✓ (312 fiches) | haj-01-14 : 9 sur 17
Données : plan-p5.js v1.7 | manifeste.js v1.124 | glossaire-p4.js v1.33 | haj-01-p12.js v1.1
Quiz : A 2 598 | B 2 598 | C 2 598 | D 2 597 ; dernière réponse : C
Anomalies : dernier n° 2443 (n° 1717 annulé) ; prochain n° = 2444 ; alertes en attente : 8
Prochaine unité : 400 = haj-01-14-09 à -16 et la synthèse
Textes attendus : aucun (lecture sur Shamela)
```
