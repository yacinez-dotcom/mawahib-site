# Vérification — unité 411 : haj-01-17-15 à -22, une seule compensation, le vêtement, l'excuse, le mouton, les six pauvres

**Source :** Mawāhib al-Jalīl, t. 3, p. 165–166 (Shamela 569, pages 1274–1275).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 66–67 (Shamela 21604, pages 616–617).
**Témoins :** al-Kharashī et al-ʿAdawī (91/710–712) ; al-Mawwāq (21611/1264–1267) ; ʿUlaysh (21614/848–851) ; at-Tawḍīḥ (14442/1179–1181).

**Fichiers :** `haj-01-p15.js` v1.0 (nouveau, ≈ 47 Ko) ; `manifeste.js` v1.127. Aucun terme nouveau. Code, plan et glossaire inchangés.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite411\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : citations arabes recherchées par outil dans les pages lues ; celles que le matn entre parenthèses coupe, vérifiées à l'œil. Le français a été relu, sans outil.
2. **15** : « d'un seul coup » = au même moment (al-Dasūqī) ; l'avis « dans la même journée » est en `divergences`.
3. **17** : règle au second vêtement selon le profit ; nuance d'al-Ḥaṭṭāb (un petit dépassement) en `tarjih_hattab`.
4. **19** : « الرَّاجِحُ عَدَمُ الْفِدْيَةِ » ; `haram` vise le port du vêtement, qui reste interdit.
5. **20** : péché et compensation distingués ; excuse seulement crainte : désaccord en `divergences`.
6. **21** : la meilleure bête : désaccord en `divergences` ; al-Dardīr donne l'avis de l'école.
7. **15** : sans « ص » : l'alerte le dit.
8. **Non traité par les textes, signalé** : donner l'argent des repas (22).
9. **Statuts juridiques** : `wajib` 6, `haram` 1, `mubah` 1. Muʿtamad confirmé pour les huit.

## Anomalies (5 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2534 | 17 | al-ʿAdawī 91/711 « السَّرَاوِيلُ عَلَى الْعِمَامَةِ » | « عَلَى الثَّوْبِ » (al-Kharashī, même page). Le sens change |
| 2535 | 18 | al-Ḥaṭṭāb 569/1274 « مَا لَا يَقَعُ الِانْتِفَاعُ بِهِ » | « مَا لَا يَقَعُ إلَّا مُنْتَفَعًا بِهِ » (91/711). Le sens s'inverse |
| 2536 | 18 | al-Dardīr 21604/617 « أَوْ تَرَاخَى » | « وَتَرَاخَى » (al-Dasūqī, même page). Le sens change |
| 2537 | 21 | al-Ḥaṭṭāb 569/1275 « فِي الْهَدِيَّةِ » | « فِي الْهَدْيِ » (contexte). Le sens change |
| 2538 | 21 | al-Dasūqī 21604/617 « بِالْبِنَاءِ » | « بِالْبَاءِ » (al-Dardīr, même page). Le sens change |

Citée aussi : 2474.
Dernier n° 2538 (n° 1717 annulé), soit 2 537 anomalies ; prochain n° = 2539. Non résolues : 69, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 253 termes.
- `quizstat.js` (tout le cours) : A 2 670 | B 2 670 | C 2 670 | D 2 670. Unité : 24 questions, 6 par position ; dernière réponse : C.
- Contrôle du site : 2 681 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 412 = haj-01-17-23 à -25 et la synthèse de la partie 17, puis les premières fiches de haj-01-18 (les rapports du couple ; mots simples et pudiques). Sources : Mawāhib 569/1275–1276 ; al-Dardīr / al-Dasūqī 21604/617–619 ; al-Kharashī 91/712 et suivantes ; al-Mawwāq 21611/1267 et suivantes ; ʿUlaysh 21614/851 et suivantes ; at-Tawḍīḥ 14442/1138 et suivantes.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 411)
```
Livre du pèlerinage : [█████████████████░░░] 86 % (260 pages sur 301) ; plan : 88 % (264 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ | haj-01-01 à -16 ✓ | haj-01-17 : 22 sur 25 | haj-01-18 : plan ✓
Données : plan-p5.js v1.9 | manifeste.js v1.127 | glossaire-p4.js v1.41 | haj-01-p15.js v1.0
Quiz : A 2 670 | B 2 670 | C 2 670 | D 2 670 ; dernière réponse : C
Anomalies : dernier n° 2538 (n° 1717 annulé) ; prochain n° = 2539 ; alertes en attente : 8
Prochaine unité : 412 = haj-01-17-23 à -25, la synthèse, et le début de haj-01-18
Textes attendus : aucun (lecture sur Shamela)
```
