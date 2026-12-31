# Vérification — unité 405 : haj-01-15-25 à -32 et la synthèse haj-01-15-syn

**Source :** Mawāhib al-Jalīl, t. 3, p. 146–147 (Shamela 569, pages 1255–1256).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 58–59 (Shamela 21604, pages 608–609).
**Témoins :** al-Kharashī et al-ʿAdawī (91/703) ; al-Mawwāq (21611/1247–1249) ; ʿUlaysh (21614/832–833) ; at-Tawḍīḥ (14442/1159–1162).

**Fichiers :** `haj-01-p13.js` v1.2 (≈ 138 Ko) ; `glossaire-p4.js` v1.36 (هِمْيَان, قُطْن) ; `plan-p5.js` v1.9 (un commentaire). Code et manifeste inchangés.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite405\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Correction du plan
Le plan (unité 401) notait haj-01-15-27 « sans « ص » ». C'est faux : le « ص » de Mawāhib existe, coupé entre les pages 1255 et 1256. Commentaire corrigé ; aucun effet sur le site.

## Contrôles
1. **Traçabilité** : citations arabes recherchées par outil dans les pages lues ; celles que le matn entre parenthèses coupe, vérifiées à l'œil. Le français a été relu, sans outil. Deux phrases de la fiche 29 corrigées avant livraison (une scène autour de Mālik que les textes ne donnent pas ; « tout le voyage » devenu « tout le pèlerinage », car une ʿoumra ensuite demande une autre compensation).
2. **25** : nouée, vide, par-dessus, ou pour un commerce : compensation.
3. **26** : argent des deux dès le départ : désaccord en `divergences` ; `muatamad` cite l'accord proposé par al-ʿAdawī.
4. **27, 29, 30** : `mubah` = permis en cas de besoin ; la compensation reste due.
5. **28** : visage et tête seulement (Ibn ʿĀshir, par al-Dasūqī) ; petits pansements non additionnés (« الْمَعْمُولُ عَلَيْهِ »).
6. **32** : `mashhur` écrit par al-Kharashī.
7. **29, 31, 32** : sans « ص » : l'alerte le dit.
8. **Non traités par les textes, signalés** : pochette, pansement adhésif, protections, bouchons d'oreilles, écouteurs, appareils auditifs, plâtre, attelle, bandage d'une femme.
9. **Statuts juridiques** : `mubah` 7, `haram` 1. Muʿtamad confirmé pour les huit.

## Anomalies (5 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2501 | 25 | al-Ḥaṭṭāb 569/1255 « عَنْ حَبِيبٍ » | « ابْنِ حَبِيبٍ » (14442/1160). Nom seul |
| 2502 | 26 | al-Dasūqī 21604/608 « جَوَازُ الْإِفَاضَةِ » | « الْإِضَافَةِ » (contexte). Le sens change |
| 2503 | 27 | at-Tawḍīḥ 14442/1161 « الْعَبِيَّةِ » | « الْعُتْبِيَّةِ » (même page). Nom seul |
| 2504 | 30 | al-Mawwāq 21611/1248 « جَعَلَ صُدْغَيْنِ » | il manque le papier (14442/1161). Le sens change |
| 2505 | 31 | al-Dasūqī 21604/609, al-Mawwāq 21611/1249 « نَفِذَتْ » | « نَفِدَتْ » (91/703). Le sens change |

Citées aussi : 2457, 2458, 2459.
Dernier n° 2505 (n° 1717 annulé), soit 2 504 anomalies ; prochain n° = 2506. Non résolues : 69, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 241 termes.
- `quizstat.js` (tout le cours) : A 2 632 | B 2 632 | C 2 632 | D 2 632. Unité : 32 questions, 8 par position ; dernière réponse : C.
- Contrôle du site : 2 633 fiches chargées, erreurs 0, anomalies 0 ; rendu de 9 pages (8 fiches et la synthèse) : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches et 1 synthèse `verifie`. **La partie haj-01-15 est terminée.**

## Suite
Prochaine unité : 406 = haj-01-16, premières fiches (ce qui est déconseillé : l'argent au bras, le visage sur l'oreiller, les couleurs, les parfums). Sources : Mawāhib 569/1256 et suivantes ; al-Dardīr / al-Dasūqī 21604/609 et suivantes. Anomalies déjà relevées pour la partie : 2460 à 2465.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 405)
```
Livre du pèlerinage : [████████████████░░░░] 80 % (241 pages sur 301) ; plan : 88 % (264 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ | haj-01-01 à -15 ✓ | haj-01-16 à -18 : plan ✓
Données : plan-p5.js v1.9 | manifeste.js v1.125 | glossaire-p4.js v1.36 | haj-01-p13.js v1.2
Quiz : A 2 632 | B 2 632 | C 2 632 | D 2 632 ; dernière réponse : C
Anomalies : dernier n° 2505 (n° 1717 annulé) ; prochain n° = 2506 ; alertes en attente : 8
Prochaine unité : 406 = haj-01-16, premières fiches
Textes attendus : aucun (lecture sur Shamela)
```
