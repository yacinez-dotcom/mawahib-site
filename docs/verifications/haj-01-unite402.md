# Vérification — unité 402 : haj-01-15-01 à -08, les gants, le visage, les vêtements d'homme, la bague, la tête, l'épée

**Source :** Mawāhib al-Jalīl, t. 3, p. 140–142 (Shamela 569, pages 1249–1251).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 54–55 (Shamela 21604, pages 604–605).
**Témoins :** al-Kharashī et al-ʿAdawī (91/698–700) ; al-Mawwāq (21611/1237–1240) ; ʿUlaysh (21614/823–826) ; at-Tawḍīḥ (14442/1152–1164).

**Fichiers :** `data/lecons/haj/haj-01-p12.js` v1.3 (≈ 179 Ko) ; `data/glossaire-p4.js` v1.34 (3 termes : قُفَّاز, مُحِيط, قَبَاء). Inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite402\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : les citations arabes ont été recherchées par outil dans les pages lues ; celles que le matn entre parenthèses coupe ont été vérifiées à l'œil. Les phrases en français ont été relues, sans outil.
2. **Retirés avant livraison** : une phrase étendant la règle de l'épée à toute courroie (08), un conseil sur le bracelet imposé (05), un détail historique sur le turban (07) : absents des textes.
3. **02, 03** : couvrir le visage est interdit ; se cacher des regards par un pan qui tombe est permis, et obligatoire si l'on craint d'attirer un désir interdit (al-Dardīr).
4. **05** : interdiction et compensation d'après al-Dardīr ; l'avis contraire et le doute sur la compensation sont cités.
5. **07** : l'affirmation d'Ibn al-Ḥājib sur le visage de l'homme n'est pas étiquetée `mashhur` : Khalīl la conteste, et la fiche le dit.
6. **08** : `haram` sans besoin, permis avec : l'effet le précise. Sans « ص » : l'alerte le dit.
7. **Questions d'aujourd'hui** non traitées par les textes, signalées : gants de soin, masque médical, protections pour l'incontinence, montre, bracelet d'identité, sac en bandoulière.
8. **Statuts juridiques** : `haram` 7, `mubah` 1. Muʿtamad confirmé pour les huit.

## Anomalies (5 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2488 | 03 | al-Ḥaṭṭāb 569/1250 « أَوْ لِغَيْرِ سَبَبٍ لَهَا ذَلِكَ » | « فَلَيْسَ لَهَا ذَلِكَ » (d'après les lignes voisines et 14442/1163). Le sens s'inverse |
| 2489 | 04 | al-Ḥaṭṭāb 569/1250 « مُرْفَقَيْنِ » | « مُلَفَّقَيْنِ », probable (21604/605). Le sens change |
| 2490 | 04 | al-Dardīr 21604/605 « التَّامُوسَةُ » | « التَّاسُومَةُ » (21614/824). Même objet |
| 2491 | 06 | ʿUlaysh 21614/824 « مِنْ الْقُبُورِ » | « مِنْ الْقَبْوِ » (d'après son explication). Le sens change |
| 2492 | 07 | at-Tawḍīḥ 14442/1156 « لَوْ قَامَ » | « لَوْ نَامَ » (21614/825). Le sens change |

Citées aussi : 2448, 2487.
Dernier n° 2492 (n° 1717 annulé), soit 2 491 anomalies ; prochain n° = 2493. Non résolues : 68, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 237 termes.
- `quizstat.js` (tout le cours) : A 2 612 | B 2 612 | C 2 612 | D 2 612. Unité 402 : 24 questions, 6 par position ; dernière réponse : C.
- Contrôle du site : 2 609 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 403 = haj-01-15-09 à -16 (travailler, chaussures, se protéger, ongle cassé, draper une chemise, l'ombre). `haj-01-p12.js` approche de 200 Ko : ouvrir `haj-01-p13.js` (manifeste v1.125). Sources : Mawāhib 569/1251–1252 ; al-Dardīr / al-Dasūqī 21604/605–606 ; al-Kharashī 91/700–701 ; al-Mawwāq 21611/1240 et suivantes ; ʿUlaysh 21614/826–828 ; at-Tawḍīḥ 14442/1152–1163.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 402)
```
Livre du pèlerinage : [████████████████░░░░] 78 % (236 pages sur 301) ; plan : 88 % (264 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -14 ✓ (329 fiches) | haj-01-15 : 8 sur 32 | haj-01-16 à -18 : plan ✓
Données : plan-p5.js v1.8 | manifeste.js v1.124 | glossaire-p4.js v1.34 | haj-01-p12.js v1.3
Quiz : A 2 612 | B 2 612 | C 2 612 | D 2 612 ; dernière réponse : C
Anomalies : dernier n° 2492 (n° 1717 annulé) ; prochain n° = 2493 ; alertes en attente : 8
Prochaine unité : 403 = haj-01-15-09 à -16
Textes attendus : aucun (lecture sur Shamela)
```
