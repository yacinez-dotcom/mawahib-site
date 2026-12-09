# Rapport de vérification — unité 142 (2026-12-09) : ajouts sans prosternation, acte obligatoire, sunna légère, voix

**Unité :** audit des n° 1090 à 1101 ; fiches sal-01-09-13c, -14, -14b, -15, -16, -16b, -17 ; alerte de sal-01-09-04b mise à jour.
**Source :** Mawāhib al-Jalīl, t. 2, p. 23–25 (Shamela 569, pages 573–575).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 279 (Shamela 21604, page 278).
**Témoins :** al-Kharashī et al-ʿAdawī (91/315–317) ; al-Mawwāq (21611/486, 492–494) ; Minaḥ al-Jalīl (21614/282, 286) ; Ibn Ghāzī (14605/81–82) ; Ibn ʿArafa (16968/224, 232–233).
**Fichiers :** `data/lecons/sal/sal-01-p21.js` v21.3 (≈ 169 Ko). Inchangés : plan-p2.js v1.8, manifeste.js v1.57, glossaire-p3.js v1.57 (قَلْس et فَرِيضَة déjà présents).

## Audit des n° 1090 à 1101
Aucun témoin nouveau dans les pages lues pour cette unité : les douze anomalies restent corrigées, sans changement.

## Découpage
- 13c « أَوْ زَادَ سُورَةً فِي أُخْرَيَيْهِ », 14b « أَوْ قَاءَ غَلَبَةً أَوْ قَلَسَ » et 16b « وَيَسِيرِ جَهْرٍ أَوْ سِرٍّ » : absents du « ص » ; fiches d'après al-Dardīr et al-Dasūqī.
- 16 : al-Ḥaṭṭāb traite longuement le tashahhud (569/573–575) ; sa conclusion « فَالْحَاصِلُ أَنَّ فِيهِ طَرِيقَيْنِ أَظْهَرُهُمَا السُّجُودُ » est coupée entre les pages 574 et 575 (vérifié).
- 04b : le passage 569/573–575 est maintenant lu en entier ; alerte mise à jour.

## Contrôles
1. **Traçabilité** : 29 fragments arabes cherchés dans les pages lues ; tous retrouvés après examen. Écarts de la recherche automatique : une citation coupée par la page (voir 16), « وَلَيْسَ » (le و manquait : corrigé dans la fiche 16), « لِقَوْلِ » écrit en un mot, « (و) لَا » coupé par les parenthèses d'al-Dardīr, un fragment de test.
2. **Attributions** : chaque fragment cherché dans l'ouvrage auquel la fiche l'attribue, sharḥ et ḥāshiya séparés ; aucun écart. Phrase retirée de la fiche 16 (tarjīḥ) : « at-Tawḍīḥ se contredit », sans fragment ; la remarque sur Bahrām est reformulée d'après le texte (abrégé d'Abū Saʿīd contre la « Umm »). Renvoi à la fiche sal-01-06-15 retiré de la fiche 15 (sans lien direct).
3. **Statuts** :
   - 13c : Mālik `mashhur` (al-Dasūqī : « عَلَى الْمَشْهُورِ ») ; Ashhab `qawl`.
   - 14b : Ibn Rushd `mashhur` (par al-Mawwāq).
   - 16 : Ibn Juzayy et al-Hawwārī `mashhur` ; tarjīḥ d'al-Ḥaṭṭāb ; muʿtamad d'al-Dardīr : « وَالْمُعْتَمَدُ السُّجُودُ ».
   - 14, 15, 16b, 17 : aucun statut pour l'avis principal : `non_precise` ou `qawl` ; muʿtamad confirmé par al-Dardīr.
   - Tarjīḥ d'al-Ḥaṭṭāb : 16 et 17 (« فَلَا يُؤْخَذُ مِنْ كَلَامِهِ »).
4. **Divergences notables** :
   - 14 : exprès, déconseillé (at-Tilimsānī, al-Dardīr) ou « فَلَا بَأْسَ » (Mālik, par al-Mawwāq).
   - 14b : la Mudawwana fait recommencer ; ravalé malgré soi, deux avis (al-ʿAdawī penche pour la nullité).
   - 16 : Khalīl contre al-Ḥaṭṭāb, al-Dardīr et al-Dasūqī pour le tashahhud.
   - 16b et 17 : lectures d'al-Kharashī.
5. **Langue** : titres identiques au plan (28 sur 28). Variantes du segment 16 (« وَلَا غَيْرِ », « وَغَيْرُ », « أَوْ غَيْرِ ») signalées en alerte.
6. **Compréhension** : en 14b, les quatre cas (pur et peu, impur ou abondant, ravalé exprès, ravalé par oubli) sont donnés en liste.

## Anomalie (n° 1102)
| n° | Lieu | Constat | Statut |
|---|---|---|---|
| 1102 | 569/575 | Ibn ʿArafa cité : « لِقَوْلِ الْمَازِرِيِّ فِي الْمُدَوَّنَةِ » ; attribution douteuse | Non résolu (sans effet : non utilisé) |

Total : 1 102. Non résolus : 813, 829, 853, 854, 870, 877, 882, 887, 889, 892, 894, 897, 898, 899, 901, 905, 906, 910, 912, 915, 917, 942, 954, 968, 982, 987, 997, 1003, 1009, 1027, 1032, 1058, 1074, 1078, 1102 (tous sans effet sur les règles). Prochain audit : quand plus de 8 alertes seront en attente (n° 1102 et suivants).

## Contrôles techniques
- `node --check` : sal-01-p21.js v21.3 : OK.
- `verif.js` : p21, 28 fiches, A 28 | B 28 | C 28 | D 28, erreurs 0.
- `quizstat.js` (cours) : A 981 | B 981 | C 981 | D 981 ; première réponse de l'unité C (fin 141 : B) ; aucune position répétée, jonctions comprises ; dernière réponse : B ; chaque fiche a une mise en situation.
- `controle_site.py` (tout le site) : données 953 fiches, 1 514 termes, erreurs 0, anomalies 0 ; rendu 974 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie` ; 04b toujours `verifie`.

## ÉTAT DU PROJET — 2026-12-09 (fin de l'unité 142)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -08 ✓ | sal-01-09 : 28 fiches vérifiées sur 112 (01a à 17)
Données : plan.js v2.09 (figé) | plan-p2.js v1.8 | manifeste.js v1.57 | glossaire-p3.js v1.57 | sal-01-p21.js v21.3 (≈ 169 Ko)
Quiz : A 981 | B 981 | C 981 | D 981 ; dernière réponse : B
Anomalies : 1 102 ; prochain n° = 1103
Prochaine unité : 143 = suite de sal-01-09 à partir de « وَإِعَادَةِ سُورَةٍ فَقَطْ لَهُمَا » (Mawāhib, t. 2, p. 25 et suiv., Shamela 569/575 et suiv. ; al-Dardīr, t. 1, p. 279, Shamela 21604/278) ; ouverture de la partie sal-01-p22.js (p21 proche de 200 Ko) et mise à jour du manifeste
Textes attendus : aucun (lecture sur Shamela)
```
