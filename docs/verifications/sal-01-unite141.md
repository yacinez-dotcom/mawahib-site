# Rapport de vérification — unité 141 (2026-12-09) : prosternations d'après le salut, oubli fréquent, doutes

**Unité :** fiches sal-01-09-09, -10, -11, -11b, -12, -13, -13b ; complément de sal-01-09-04b.
**Source :** Mawāhib al-Jalīl, t. 2, p. 16, 19–24 (Shamela 569, pages 566, 569–574).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 276–279 (Shamela 21604, pages 275–278).
**Témoins :** al-Kharashī et al-ʿAdawī (91/313–314) ; al-Mawwāq (21611/488–492) ; az-Zurqānī et al-Bunānī (14297/419–420) ; Minaḥ al-Jalīl (21614/285–286) ; Bahrām (147313/339) ; at-Tawḍīḥ (14442/381–383) ; la Mudawwana (587/106–112) ; Ibn ʿArafa (16968/219, 225).
**Fichiers :** `data/lecons/sal/sal-01-p21.js` v21.2 (≈ 133 Ko). Inchangés : plan-p2.js v1.8, manifeste.js v1.57, glossaire-p3.js v1.57 (aucun terme nouveau).

## Découpage
- 11b « لَا إنْ اسْتَنْكَحَهُ السَّهْوُ وَيُصْلِحُ » et 13b « أَوْ سَجَدَ وَاحِدَةً … » : absents du « ص » ; fiches d'après al-Dardīr et al-Dasūqī, avec ce qu'al-Ḥaṭṭāb en dit ailleurs (569/566, 569/569).
- 04b complétée : al-Ḥaṭṭāb traite le tashahhud unique plus loin (569/573–574) ; ajout de l'avis d'Ibn Juzayy et d'al-Hawwārī (`mashhur`) et du tarjīḥ d'al-Ḥaṭṭāb, cité par al-Dasūqī (« أَظْهَرُهُمَا السُّجُودُ »). L'alerte devient informative.

## Contrôles
1. **Traçabilité** : 50 fragments arabes cherchés dans les pages lues ; tous retrouvés (un écart dû à un fragment de test, non cité dans les fiches).
2. **Attributions** : chaque fragment cherché dans l'ouvrage auquel la fiche l'attribue, sharḥ et ḥāshiya séparés ; aucun écart.
3. **Statuts** :
   - 10 : iḥrām, `mashhur` (Ibn ʿAṭāʾ Allāh, par at-Tawḍīḥ).
   - 09, 11, 11b, 12, 13, 13b : aucun statut dans les textes pour l'avis principal : `non_precise` ; muʿtamad confirmé par al-Dardīr.
   - Tarjīḥ d'al-Ḥaṭṭāb : 10 (« فَمِنْ بَابِ أَحْرَى »), 11 (« وَالظَّاهِرُ الْإِجْزَاءُ »), 12 (« وَلَيْسَ كَذَلِكَ »), 04b.
4. **Divergences notables** :
   - 09 : heures déconseillées (al-Dasūqī contre ʿAbd al-Ḥaqq).
   - 10 : Ibn Rushd (pas d'iḥrām quand on se prosterne aussitôt) contre al-Dardīr (intention obligatoire) ; al-Kharashī concilie.
   - 11 : Ashhab annule la prière si l'on avance exprès.
   - 11b : premier tashahhud chez Abū l-Ḥasan.
5. **Langue** : titres identiques au plan (21 sur 21). Pas de terme nouveau.
6. **Compréhension** : en 13, les quatre situations (aussitôt, détourné, délai moyen, très long délai) sont données à part.

## Anomalies (n° 1097 à 1101)
| n° | Lieu | Constat | Statut |
|---|---|---|---|
| 1097 | 569/571 | La Mudawwana citée : « أَجْزَأْنَاهُ » pour « أَجْزَأَتَاهُ » | Corrigé (sens) |
| 1098 | 569/571 | « عِنْدَ عِيسَى بْنِ رُشْدٍ » : deux propos fondus | Corrigé (sens) |
| 1099 | 147313/339 | Bahrām : « عن مالك بن عطاء الله » : deux noms fondus | Corrigé (at-Tawḍīḥ, Mawāhib) |
| 1100 | 569/572 | « السُّنَّةِ الْبَاقِيَةِ » pour « السِّتَّةِ » | Corrigé (sens : 8 − 2) |
| 1101 | 21604/277 | al-Dardīr : « هَلْ شَكُّهُ », « وَوَاحِدَةً » | Corrigé (Minaḥ) |

Total : 1 101. Non résolus : 813, 829, 853, 854, 870, 877, 882, 887, 889, 892, 894, 897, 898, 899, 901, 905, 906, 910, 912, 915, 917, 942, 954, 968, 982, 987, 997, 1003, 1009, 1027, 1032, 1058, 1074, 1078 (tous sans effet sur les règles). Prochain audit : n° 1090 à 1101, en début d'unité 142 (plus de 8 alertes).

## Contrôles techniques
- `node --check` : sal-01-p21.js v21.2 : OK.
- `verif.js` : p21, 21 fiches, A 21 | B 21 | C 21 | D 21, erreurs 0.
- `quizstat.js` (cours) : A 974 | B 974 | C 974 | D 974 ; première réponse de l'unité C (fin 140 : B) ; aucune position répétée, jonctions comprises ; dernière réponse : B ; chaque fiche a une mise en situation.
- `controle_site.py` (tout le site) : données 946 fiches, 1 514 termes, erreurs 0, anomalies 0 ; rendu 967 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie` ; 04b complétée, toujours `verifie`.

## ÉTAT DU PROJET — 2026-12-09 (fin de l'unité 141)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -08 ✓ | sal-01-09 : 21 fiches vérifiées sur 112 (01a à 13b)
Données : plan.js v2.09 (figé) | plan-p2.js v1.8 | manifeste.js v1.57 | glossaire-p3.js v1.57 | sal-01-p21.js v21.2 (≈ 133 Ko)
Quiz : A 974 | B 974 | C 974 | D 974 ; dernière réponse : B
Anomalies : 1 101 ; prochain n° = 1102
Prochaine unité : 142 = audit des n° 1090 à 1101, puis sal-01-09-13c à -17 (sourate ajoutée, passer d'une sourate à l'autre, vomissement, pas de prosternation pour un acte obligatoire ni pour une sunna légère, un peu de voix haute ou basse, faire entendre un verset ; Mawāhib, t. 2, p. 23–25, Shamela 569/573–575 ; al-Dardīr, t. 1, p. 279, Shamela 21604/278) ; sal-01-p21.js approche 200 Ko : nouvelle partie sal-01-p22.js vers l'unité 143
Textes attendus : aucun (lecture sur Shamela)
```
