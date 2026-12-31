# Vérification — unité 403 : haj-01-15-09 à -16, travailler, se chausser, s'abriter, l'ongle cassé, la chemise et le pantalon

**Source :** Mawāhib al-Jalīl, t. 3, p. 142–143 (Shamela 569, pages 1251–1252 ; début de 1253).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 55–57 (Shamela 21604, pages 605–607).
**Témoins :** al-Kharashī et al-ʿAdawī (91/700–701) ; al-Mawwāq (21611/1239–1244) ; ʿUlaysh (21614/826–828) ; at-Tawḍīḥ (14442/1152–1164).

**Fichiers :** `data/lecons/haj/haj-01-p13.js` v1.0 (nouveau, ≈ 45 Ko ; `haj-01-p12.js` est figé à 179 Ko) ; `data/manifeste.js` v1.125 ; `data/glossaire-p4.js` v1.35 (2 termes : الِاحْتِزَامُ, الِاسْتِظْلَالُ). Inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite403\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : les citations arabes ont été recherchées par outil dans les pages lues ; celles que le matn entre parenthèses coupe ont été vérifiées à l'œil. Les phrases en français ont été relues, sans outil.
2. **11** : al-Dardīr veut que la main ne touche pas la tête ; al-Dasūqī dit cet avis faible : la règle suit al-Dasūqī.
3. **12** : contre le soleil, l'avis retenu (al-Dardīr) refuse le tissu levé ; al-Ḥaṭṭāb penche pour le permettre, d'après un hadith : cité dans `tarjih_hattab` et dans la règle par le mot « avis retenu ». **Corrigé en unité 404 : cette phrase est de Khalīl (at-Tawḍīḥ, 14442/1159), citée par al-Ḥaṭṭāb.**
4. **15** : deux avis rapportés de Mālik sur le fait de se draper dans un pantalon : `muatamad` « Non départagé » ; `makruh` par prudence, l'alerte le dit. Pour le fait de le porter, avis retenu donné par al-Dasūqī ; hadith contraire et réponse d'Ibn ʿAbd as-Salām cités.
5. **14, 15** : sans « ص » : l'alerte le dit.
6. **Questions d'aujourd'hui** non traitées par les textes, signalées : modèles de chaussures, crème solaire, parapluie.
7. **Statuts juridiques** : `mubah` 7, `makruh` 1. Muʿtamad confirmé pour sept fiches ; non départagé en partie pour la 15.

## Anomalies (3 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2493 | 11 | al-Ḥaṭṭāb 569/1252 « وَإِذَا مَرَّ بِطِيبٍ » | « إذَا مَرَّ » (21604/606). Le sens change |
| 2494 | 12 | al-Ḥaṭṭāb 569/1252 : « وَهُوَ رَأْيُ ابْنِ الْقَاسِمِ فِي الْمَدِينَةِ » répété à la mauvaise place | sans ces mots (d'après la suite). Le sens change |
| 2495 | 13 | al-Ḥaṭṭāb 569/1252 « وَيُوَاسِي الْبَاقِي » | « وَيُسَاوِي » (91/701). Le sens change |

Citées aussi : 2449, 2450.
Dernier n° 2495 (n° 1717 annulé), soit 2 494 anomalies ; prochain n° = 2496. Non résolues : 68, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 239 termes.
- `quizstat.js` (tout le cours) : A 2 618 | B 2 618 | C 2 618 | D 2 618. Unité 403 : 24 questions, 6 par position ; dernière réponse : C.
- Contrôle du site : 2 617 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 404 = haj-01-15-17 à -24 (la litière, le tissu sur un bâton, porter un fardeau, changer et laver son tissu, plaie, se gratter, saignée). Sources : Mawāhib 569/1252–1255 ; al-Dardīr / al-Dasūqī 21604/606–608 ; al-Kharashī 91/701–703 ; al-Mawwāq 21611/1243 et suivantes ; ʿUlaysh 21614/829–832 ; at-Tawḍīḥ 14442/1157–1160.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 403)
```
Livre du pèlerinage : [████████████████░░░░] 79 % (237 pages sur 301) ; plan : 88 % (264 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -14 ✓ (329 fiches) | haj-01-15 : 16 sur 32 | haj-01-16 à -18 : plan ✓
Données : plan-p5.js v1.8 | manifeste.js v1.125 | glossaire-p4.js v1.35 | haj-01-p13.js v1.0
Quiz : A 2 618 | B 2 618 | C 2 618 | D 2 618 ; dernière réponse : C
Anomalies : dernier n° 2495 (n° 1717 annulé) ; prochain n° = 2496 ; alertes en attente : 8
Prochaine unité : 404 = haj-01-15-17 à -24
Textes attendus : aucun (lecture sur Shamela)
```
