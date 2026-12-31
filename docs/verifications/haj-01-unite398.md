# Vérification — unité 398 : haj-01-13-21 à -25 et synthèse, jeter pour un enfant, les meilleurs moments, les invocations

**Source :** Mawāhib al-Jalīl, t. 3, p. 136 (Shamela 569, page 1245).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 52 (Shamela 21604, page 602).
**Témoins :** al-Kharashī et al-ʿAdawī (91/694–695) ; al-Mawwāq (21611/1230–1231) ; ʿUlaysh (21614/815–817) ; at-Tawḍīḥ (14442/1118–1119).

**Fichiers :** `data/lecons/haj/haj-01-p12.js` v1.0 (nouveau, ≈ 31 Ko ; `haj-01-p11.js` est figé à 174 Ko) ; `data/manifeste.js` v1.124. Inchangés : le code, le plan, le glossaire.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite398\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 5 fiches et de la synthèse
1. **Traçabilité** : les citations arabes ont été recherchées par outil dans les pages lues. Celles que le matn entre parenthèses coupe ont été vérifiées à l'œil. Les phrases en français ont été relues, sans outil.
2. **21** : alterner compte (al-Dardīr ; « le plus répandu » selon al-Kharashī) ; l'avis contraire d'al-Qābisī et la réponse d'Ibn Yoūnous sont cités.
3. **22** : entre l'aube et le lever du soleil : permis ou déconseillé, divergence citée.
4. **23** : « après midi » est une condition, « avant le ẓuhr » un conseil : distinction faite dans la règle et l'explication.
5. **24** : lever les mains : al-Moudawwana et le hadith d'al-Boukhārī sont cités, sans trancher.
6. **25** : l'explication d'al-Dardīr est corrigée par al-Dasūqī (stèle à droite) ; divergence citée. Al-Dasūqī renvoie à al-Ḥaṭṭāb, dont le texte n'a pas été trouvé à cet endroit : signalé.
7. **21, 24, 25** : sans « ص » : l'alerte le dit.
8. **Statuts juridiques** : `mubah` 1, `mandub` 4. Muʿtamad confirmé pour les cinq.
9. **Synthèse** : 9 questions, tirées des fiches 01, 06, 09, 11, 12, 16, 19, 21 et 24.

## Anomalies (3 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2436 | 21 | al-Dasūqī 21604/602 « وَلَا بِحَصَاةٍ وَاحِدَةٍ » | « إلَّا بِحَصَاةٍ وَاحِدَةٍ » (21611/1230, 21614/816). Le sens s'inverse |
| 2437 | 21 | ʿUlaysh 21614/816 « بَعِيدٌ عَنْ نَفْسِهِ » | « يُعِيدُ عَنْ نَفْسِهِ » (21604/602). Le sens change |
| 2438 | 24 | al-Mawwāq 21611/1231 ajoute « سُورَةِ » | sans ce mot. Même sens |

Citées aussi : 2400, 2401. À numéroter avec la fiche 14-01 : al-Dasūqī 21604/603 « مِنْ تَمَامِ الْمُنَاسِبِ » pour « الْمَنَاسِكِ ».
Dernier n° 2438 (n° 1717 annulé), soit 2 437 anomalies ; prochain n° = 2439. Non résolues : 68, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 234 termes.
- `quizstat.js` (tout le cours) : A 2 591 | B 2 591 | C 2 591 | D 2 591. Unité 398 : 24 questions, 6 par position ; dernière réponse : D.
- Contrôle du site : 2 584 fiches chargées, erreurs 0, anomalies 0 ; rendu de 6 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
5 fiches et 1 synthèse `verifie`. La partie 13 (les jours de Minā) est complète : 25 fiches et une synthèse.

## Suite
Prochaine unité : 399 = haj-01-14-01 à -08 (al-Mouḥaṣṣab, les tours d'adieu). Sources : Mawāhib 569/1245–1247 ; al-Dardīr / al-Dasūqī 21604/602–604 ; al-Kharashī 91/695–698 ; al-Mawwāq 21611/1231–1234 ; ʿUlaysh 21614/817–821.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 398)
```
Livre du pèlerinage : [███████████████░░░░░] 76 % (230 pages sur 301) ; plan : 78 % (234 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -13 ✓ (312 fiches) | haj-01-14 : plan ✓
Données : plan-p5.js v1.7 | manifeste.js v1.124 | glossaire-p4.js v1.33 | haj-01-p12.js v1.0
Quiz : A 2 591 | B 2 591 | C 2 591 | D 2 591 ; dernière réponse : D
Anomalies : dernier n° 2438 (n° 1717 annulé) ; prochain n° = 2439 ; alertes en attente : 8
Prochaine unité : 399 = haj-01-14-01 à -08
Textes attendus : aucun (lecture sur Shamela)
```
