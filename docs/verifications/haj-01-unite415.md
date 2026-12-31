# Vérification — unité 415 : haj-01-18-21 à -27 et la synthèse, le lieu, la manière, le pèlerinage volontaire, porter sa femme, la regarder, les questions de femmes

**Source :** Mawāhib al-Jalīl, t. 3, p. 170 (Shamela 569, page 1279), et la fin de la page 1277 pour la fiche 24.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 70–71 (Shamela 21604, pages 620–621).
**Témoins :** al-Kharashī et al-ʿAdawī (91/716–717) ; al-Mawwāq (21611/1273–1274) ; ʿUlaysh (21614/858–861) ; at-Tawḍīḥ (14442/1146–1150).

**Fichiers :** `haj-01-p16.js` v1.0 (nouveau, ≈ 51 Ko) ; `manifeste.js` v1.128 (ajout de `haj-01-p16.js`). Aucun terme nouveau. Code, plan et glossaire inchangés.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite415\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : citations arabes recherchées par outil dans les pages lues, toutes retrouvées ; les lectures proposées pour corriger une anomalie sont présentées comme telles. Le français a été relu, sans outil ; deux « rien n'est dû » non écrits dans les textes remplacés (25, 26).
2. **21** : quatre cas distingués (au lieu prescrit, avant, après avec raison, après sans raison). At-Toūnisī nuance le deuxième : en `divergences`.
3. **22** : Khalīl dit « cela suffit », et non « c'est permis » : la règle demande d'abord la même manière (Ibn ʿAbd as-Salām, par al-Ḥaṭṭāb).
4. **23** : `mashhur` : at-Tawḍīḥ, al-Kharashī. Avis contraire de ʿAbd al-Malik donné.
5. **24** : intention des deux : le remplacement seul est compté. Désaccord d'at-Tatā'ī, et sur le vœu : en `divergences`.
6. **26** : muʿtamad confirmé pour les bras, **non tranché pour les cheveux** (réserve d'al-Dardīr ; Khalīl les déconseille dans ses Manāsik). La règle conseille la prudence.
7. **27** : lecture d'al-Kharashī (déconseillé) corrigée par al-ʿAdawī et al-Dasūqī : en `divergences`.
8. **23 à 27** : sans « ص » : l'alerte le dit.
9. **Non traité par les textes, signalé** : arriver par une autre route (21) ; la femme malade ou handicapée que l'on doit porter (25).
10. **Statuts juridiques** : `wajib` 4, `makruh` 2, `mubah` 1. Tarjīḥ d'al-Ḥaṭṭāb : aucun.
11. **Synthèse** : 8 questions couvrant les fiches 02 à 23.

## Anomalies (5 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2558 | 21 | al-Dardīr 21604/620, al-Mawwāq 21611/1273 « إنْ شَرَعَ » | « إنْ شُرِعَ » (21614/858). Le sens change |
| 2559 | 21 | ʿUlaysh 21614/858 « وَالْحُجْفَةِ » | « وَالْجُحْفَةِ » (même page). Même sens |
| 2560 | 23 | ʿUlaysh 21614/859 « الْمَائِلَةَ » | « الْمُمَاثِلَةَ » (21604/621). Le sens change |
| 2561 | 23 | al-Mawwāq 21611/1274 « ثُمَّ جَامَعَ قَارِنًا » | « قَضَى قَارِنًا » (14442/1147). Le sens change |
| 2562 | 27 | al-Kharashī 91/717 « أَنْ يَقْضِيَ » | « أَنْ يُفْتِيَ » (21611/1274). Le sens change un peu |

Citées aussi : 2484, 2485, 2486.
Dernier n° 2562 (n° 1717 annulé), soit 2 561 anomalies ; prochain n° = 2563. Non résolues : 69, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 253 termes.
- `quizstat.js` (tout le cours) : A 2 700 | B 2 700 | C 2 700 | D 2 700. Unité : 36 questions, 9 par position ; dernière réponse : B.
- Contrôle du site : 2 711 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran.

## Verdict
7 fiches et 1 synthèse `verifie`. Partie haj-01-18 complète (27 fiches).

## Suite
Prochaine unité : 416 = squelette de la suite de haj-01, à partir de « وَحَرُمَ بِهِ وَبِالْحَرَمِ » (le territoire sacré et le gibier). Sources : Mawāhib t. 3, à partir de la p. 170 (569/1279) ; al-Dardīr t. 2, à partir de la p. 71 (21604/621) ; al-Kharashī à partir de 91/717 ; al-Mawwāq à partir de 21611/1274 ; ʿUlaysh à partir de 21614/861.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 415)
```
Livre du pèlerinage : [██████████████████░░] 88 % (264 pages sur 301) ; plan : 88 % (264 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ | haj-01-01 à -18 ✓
Données : plan-p5.js v1.9 | manifeste.js v1.128 | glossaire-p4.js v1.41 | haj-01-p16.js v1.0
Quiz : A 2 700 | B 2 700 | C 2 700 | D 2 700 ; dernière réponse : B
Anomalies : dernier n° 2562 (n° 1717 annulé) ; prochain n° = 2563 ; alertes en attente : 8
Prochaine unité : 416 = squelette de la suite de haj-01 (le territoire sacré et le gibier)
Textes attendus : aucun (lecture sur Shamela)
```
