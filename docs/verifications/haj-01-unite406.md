# Vérification — unité 406 : haj-01-16-01 à -08, ce qui est déconseillé

**Source :** Mawāhib al-Jalīl, t. 3, p. 147–155 (Shamela 569, pages 1256–1264).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 59–60 (Shamela 21604, pages 609–610).
**Témoins :** al-Kharashī et al-ʿAdawī (91/703–705) ; al-Mawwāq (21611/1249–1252) ; ʿUlaysh (21614/833–837) ; at-Tawḍīḥ (14442/1160, 1164–1165, 1171–1173).

**Fichiers :** `haj-01-p13.js` v1.3 (≈ 181 Ko, **figé** : l'unité suivante ouvre `haj-01-p14.js`) ; `glossaire-p4.js` v1.37 (طِيب, رَيْحَان, عُصْفُر, مِرْآة). Code, plan et manifeste inchangés.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite406\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : citations arabes recherchées par outil dans les pages lues ; celles que le matn entre parenthèses coupe, vérifiées à l'œil. Le français a été relu, sans outil ; un détail sur ʿOumar absent des textes retiré avant livraison.
2. **03** : al-Ḥaṭṭāb consacre à ces deux mots une longue discussion (p. 147–154) : la fiche garde la règle du pèlerinage (p. 147–151) ; les couleurs hors pèlerinage (p. 152–154) ne sont pas traitées.
3. **04** : eau de rose : préférence d'al-Ḥaṭṭāb (« هُوَ الْجَارِي عَلَى الْقَوَاعِدِ ») en `tarjih_hattab`.
4. **06** : deux désaccords en `divergences` (sûr qu'il n'y a pas de poux ; poils tombés sans raison valable).
5. **07** : `muatamad` confirmé pour le fait de déconseiller ; la nourriture après avoir plongé la tête : « non départagé » (obligatoire ou recommandée).
6. **05, 08** : sans « ص » : l'alerte le dit.
7. **Non traités par les textes, signalés** : savons, lingettes, crèmes, halls et magasins parfumés, sèche-cheveux, piscine, photos de soi.
8. **Statuts juridiques** : `makruh` 8. Muʿtamad confirmé pour les huit (en partie pour la 07).

## Anomalies (6 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2506 | 03 | ʿUlaysh 21614/834 « مُقَدَّم » | « مُفَدَّم », teint très fort (569/1257). Le sens change |
| 2507 | 03 | al-Ḥaṭṭāb 569/1259 « الْمَصْبُوغِ بِغَيْرِ طِيبٍ » | « بِالطِّيبِ » (même page). Le sens s'inverse |
| 2508 | 04 | al-Kharashī 91/704 « الطِّيبَ الْمَذْكُورَ » | « الْمُذَكَّرَ ». Le sens change |
| 2509 | 04 | al-Ḥaṭṭāb 569/1263 « مَا يُغْتَفَرُ » | « مَا يُعْتَصَرُ » (21604/609). Le sens change |
| 2510 | 07 | al-Kharashī 91/705 « تَخْفِيفِ الرَّأْسِ » | « تَجْفِيفِ ». Le sens change |
| 2511 | 07 | at-Tawḍīḥ 14442/1173 « مَحْرُومُونَ » | « مُحْرِمُونَ ». Le sens change |

Citées aussi : 2460, 2461.
Dernier n° 2511 (n° 1717 annulé), soit 2 510 anomalies ; prochain n° = 2512. Non résolues : 69, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.
À numéroter en unité 407 (fiche 16-09) : al-Mawwāq 21611/1252 « لَا يَصِفُهُنَّ » (« il ne les dessine pas ») contre « يَصِفُهُنَّ » (at-Tawḍīḥ 14442/1164).

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 245 termes.
- `quizstat.js` (tout le cours) : A 2 638 | B 2 638 | C 2 638 | D 2 638. Unité : 24 questions, 6 par position ; dernière réponse : C.
- Contrôle du site : 2 641 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 407 = haj-01-16-09 à -16 (le manteau ouvert d'une femme, huiler ses cheveux, ongles et poils, se laver les mains, les poils qui tombent, l'huile sur le corps, le parfum), dans `haj-01-p14.js`. Sources : Mawāhib 569/1264–1267 ; al-Dardīr / al-Dasūqī 21604/610–611 ; al-Kharashī 91/705 et suivantes ; al-Mawwāq 21611/1252 et suivantes ; ʿUlaysh 21614/837 et suivantes ; at-Tawḍīḥ 14442/1164–1172.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 406)
```
Livre du pèlerinage : [█████████████████░░░] 83 % (249 pages sur 301) ; plan : 88 % (264 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ | haj-01-01 à -15 ✓ | haj-01-16 : 8 sur 26 | haj-01-17, -18 : plan ✓
Données : plan-p5.js v1.9 | manifeste.js v1.125 | glossaire-p4.js v1.37 | haj-01-p13.js v1.3 (figé)
Quiz : A 2 638 | B 2 638 | C 2 638 | D 2 638 ; dernière réponse : C
Anomalies : dernier n° 2511 (n° 1717 annulé) ; prochain n° = 2512 ; alertes en attente : 8
Prochaine unité : 407 = haj-01-16-09 à -16
Textes attendus : aucun (lecture sur Shamela)
```
