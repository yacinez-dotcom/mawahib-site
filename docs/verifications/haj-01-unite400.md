# Vérification — unité 400 : haj-01-14-09 à -16 et synthèse, le groupe, le caillou, les mots, les sandales, porter quelqu'un

**Source :** Mawāhib al-Jalīl, t. 3, p. 138–140 (Shamela 569, pages 1247–1249).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 54 (Shamela 21604, page 604).
**Témoins :** al-Kharashī et al-ʿAdawī (91/697–698) ; al-Mawwāq (21611/1235–1237) ; ʿUlaysh (21614/791, 820–822) ; at-Tawḍīḥ (14442/1083–1084, 1108, 1113, 1137).

**Fichiers :** `data/lecons/haj/haj-01-p12.js` v1.2 (≈ 132 Ko). Inchangés : le code, le plan, le manifeste, le glossaire.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite400\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches et de la synthèse
1. **Traçabilité** : les citations arabes ont été recherchées par outil dans les pages lues ; celles que le matn entre parenthèses coupe ont été vérifiées à l'œil. Les phrases en français ont été relues, sans outil.
2. **Correction avant livraison (16)** : l'explication évoquait « une mère qui cherchait de l'eau », détail absent des textes cités. Remplacé par ce que dit ʿUlaysh (21614/791) : Hājar s'est hâtée entre Ṣafā et Marwa.
3. **11, 12** : mots arabes déconseillés. La remarque d'al-Dardīr (le mot sert maintenant à honorer) figure dans la règle pratique de la fiche 12. L'alerte dit que les textes ne visent pas le mot français.
4. **15** : avis retenu : ne compte pour aucun des deux (al-Dardīr). La réserve de Khalīl et d'al-Ḥaṭṭāb sur le « plus répandu », et les quatre avis, sont cités. Fauteuil roulant : non traité par les textes, signalé.
5. **14, 16** : sans « ص » : l'alerte le dit.
6. **Statuts juridiques** : `wajib` 2, `makruh` 4, `mubah` 2. Muʿtamad confirmé pour les huit.
7. **Synthèse** : 9 questions, tirées des fiches 02, 04, 05, 06, 08, 08b, 10, 13, 14 et 15.

## Anomalies (4 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2444 | 11 | al-Ḥaṭṭāb 569/1248 « الْأَيَّامِ الْمَعْلُومَاتِ » | « الْمَعْدُودَاتِ » (verset cité à la suite ; 91/698). Le sens change |
| 2445 | 12 | al-Ḥaṭṭāb 569/1248 « يُعَدُّ زَائِرًا » | « لَا يُعَدُّ زَائِرًا » (d'après le raisonnement de Sanad). Le sens s'inverse |
| 2446 | 13 | al-Ḥaṭṭāb 569/1249, al-Mawwāq 21611/1237, ʿUlaysh 21614/821 « حُجْرَتِهِ » | « حُجْزَتِهِ » (91/698). Le sens change |
| 2447 | 14 | al-Mawwāq 21611/1237 « وَأَيَّامَ دُخُولِ الْحِجْرِ » | « وَأَجَازَ دُخُولَ الْحِجْرِ » (14442/1084). Le sens change |

Citées aussi : 2408 à 2411.
Dernier n° 2447 (n° 1717 annulé), soit 2 446 anomalies ; prochain n° = 2448. Non résolues : 68, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 234 termes.
- `quizstat.js` (tout le cours) : A 2 606 | B 2 606 | C 2 606 | D 2 606. Unité 400 : 33 questions ; dernière réponse : D.
- Contrôle du site : 2 601 fiches chargées, erreurs 0, anomalies 0 ; rendu de 9 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches et 1 synthèse `verifie`. La partie 14 est complète, et avec elle toutes les fiches du plan actuel du pèlerinage (haj-01-01 à -14).

## Suite
Prochaine unité : 401 = plan de la suite, à partir de « فَصْلٌ حَرُمَ بِالْإِحْرَامِ » (les interdits de l'état de pèlerinage), Mawāhib 569/1249 et suivantes (jusqu'à 1316) ; al-Dardīr / al-Dasūqī 21604/604 et suivantes ; al-Kharashī 91/698 et suivantes ; al-Mawwāq 21611/1237 et suivantes ; ʿUlaysh 21614/823 et suivantes.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 400)
```
Livre du pèlerinage : [████████████████░░░░] 78 % (234 pages sur 301) ; plan : 78 % (234 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -14 ✓ (329 fiches)
Données : plan-p5.js v1.7 | manifeste.js v1.124 | glossaire-p4.js v1.33 | haj-01-p12.js v1.2
Quiz : A 2 606 | B 2 606 | C 2 606 | D 2 606 ; dernière réponse : D
Anomalies : dernier n° 2447 (n° 1717 annulé) ; prochain n° = 2448 ; alertes en attente : 8
Prochaine unité : 401 = plan des interdits de l'état de pèlerinage
Textes attendus : aucun (lecture sur Shamela)
```
