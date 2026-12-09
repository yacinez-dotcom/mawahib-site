# Rapport de vérification — unité 143 (2026-12-09) : sourate redite, takbīr, petits gestes, souffler à l'imam

**Unité :** fiches sal-01-09-18, -18b, -19, -19b, -20, -21, -22, dans une nouvelle partie.
**Source :** Mawāhib al-Jalīl, t. 2, p. 25–28 (Shamela 569, pages 575–578).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 279–281 (Shamela 21604, pages 278–280).
**Témoins :** al-Kharashī et al-ʿAdawī (91/316–318) ; al-Mawwāq (21611/494–499) ; at-Tawḍīḥ, an-Nawādir, al-Burzulī, Ibn Nājī, Ibn ʿAzm, cités par al-Ḥaṭṭāb.
**Fichiers :** nouveau `data/lecons/sal/sal-01-p22.js` v22.0 (≈ 41 Ko ; sal-01-p21.js figé à ≈ 169 Ko) ; `data/manifeste.js` v1.58 (ajout de p22) ; `data/glossaire-p3.js` v1.58 (3 termes : فُرْجَة, قَهْقَرَى, فَتْح). Inchangé : plan-p2.js v1.8. Aucun code modifié.

## Audit
Pas d'audit : une seule anomalie en attente depuis le dernier (n° 1102).

## Découpage
- 18b « وَلِتَكْبِيرَةٍ » et 19b « وَلَا لِإِدَارَةِ مُؤْتَمٍّ » : absents du « ص » ; fiches d'après al-Dardīr et al-Dasūqī.
- 20 : le « ص » n'a que « أَوْ سُتْرَةٍ سَقَطَتْ » ; 21 : le « ص » s'arrête à « ذَهَابِ دَابَّةٍ ». Texte complet d'après al-Dardīr ; signalé en alerte.
- 19 : « أَوْ عَكْسِهِ » (al-Dardīr) / « وَعَكْسِهِ » (Mawāhib, al-Kharashī, al-Mawwāq) ; signalé en alerte.

## Contrôles
1. **Traçabilité** : 67 fragments arabes cherchés dans les pages lues ; tous retrouvés.
2. **Attributions** : chaque fragment cherché dans l'ouvrage auquel la fiche l'attribue, sharḥ et ḥāshiya séparés ; aucun écart. Correction : en 21, l'avis sur les deux rangs à fendre est rattaché à Mālik, d'après le samāʿ d'Ibn al-Qāsim (et non à Ibn al-Qāsim seul).
3. **Statuts** :
   - 20 : ʿIyāḍ `mashhur` (« الْمَشْهُورُ يَسِيرُ فِعْلِ مَا لَيْسَ مِنْ جِنْسِهَا عَفْوٌ »).
   - 19 : deux avis sans attribution `qawl` ; muʿtamad confirmé par al-Dasūqī (« وَالْأَقْوَى مِنْهُمَا عَدَمُ السُّجُودِ ») et al-ʿAdawī.
   - 18, 18b, 19b, 21, 22 : aucun statut pour l'avis principal : `non_precise` ou `qawl` ; muʿtamad confirmé par al-Dardīr.
   - Tarjīḥ d'al-Ḥaṭṭāb : 18 (« لَسَجَدَ وَهُوَ كَذَلِكَ »).
   - Hukm de 18 : « الْمَطْلُوبُ » chez al-Dardīr, sans degré : `mandub` retenu, signalé en alerte.
4. **Divergences notables** :
   - 18 : Fātiḥa redite pour la voix (Ibn al-Qāsim et la ʿUtbiyya contre Ashhab et Aṣbagh).
   - 19 : désaccord d'école, non deux lectures de la Mudawwana ; « rabbanā wa laka l-ḥamd » à la place de « samiʿa llāh » (al-Burzulī contre ash-Shabībī et Ibn Nājī).
   - 21 : mesure des « deux rangs » étendue par Khalīl aux quatre cas.
   - 22 : souffler à un autre que son imam (ʿAj et al-ʿAdawī contre le shaykh Sālim).
5. **Langue** : titres identiques au plan (7 sur 7). Termes : 3 nouveaux, vocalisés, transcrits ; 5 repris du glossaire tels quels.
6. **Compréhension** : en 21, les quatre buts de la marche sont donnés en liste ; en 19, les deux limites (deux endroits, reprise à temps) sont données à part.

## Anomalies (n° 1103 et 1104)
| n° | Lieu | Constat | Statut |
|---|---|---|---|
| 1103 | 21604/279 (al-Dasūqī) | « فَيَسْجُدُ لِتَرْكٍ فَيَسْجُدُ وَاحِدَةً » : mots répétés | Non résolu (sans effet : sens clair) |
| 1104 | 91/317 (al-Kharashī) | « فَأَدَارَهُ عَنْ يَمِينِهِ » ; al-Dasūqī : « عَنْ يَسَارِهِ لِيَمِينِهِ » | Non résolu (sans effet : non cité) |

Total : 1 104. Non résolus : 813, 829, 853, 854, 870, 877, 882, 887, 889, 892, 894, 897, 898, 899, 901, 905, 906, 910, 912, 915, 917, 942, 954, 968, 982, 987, 997, 1003, 1009, 1027, 1032, 1058, 1074, 1078, 1102, 1103, 1104 (tous sans effet sur les règles). Prochain audit : quand plus de 8 alertes seront en attente (n° 1102 et suivants : 3 pour l'instant).

## Contrôles techniques
- `node --check` : sal-01-p22.js v22.0, manifeste.js v1.58, glossaire-p3.js v1.58 : OK.
- `verif.js` : p22, 7 fiches, A 7 | B 7 | C 7 | D 7, 1 517 termes, erreurs 0, doublons 0.
- `quizstat.js` (cours) : A 988 | B 988 | C 988 | D 988 ; première réponse de l'unité C (fin 142 : B) ; aucune position répétée, jonctions comprises ; dernière réponse : B ; chaque fiche a une mise en situation.
- `controle_site.py` (tout le site) : données 960 fiches, 1 517 termes, erreurs 0, anomalies 0 ; rendu 981 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-09 (fin de l'unité 143)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -08 ✓ | sal-01-09 : 35 fiches vérifiées sur 112 (01a à 22)
Données : plan.js v2.09 (figé) | plan-p2.js v1.8 | manifeste.js v1.58 | glossaire-p3.js v1.58 | sal-01-p21.js v21.3 (figé, ≈ 169 Ko) | sal-01-p22.js v22.0 (≈ 41 Ko)
Quiz : A 988 | B 988 | C 988 | D 988 ; dernière réponse : B
Anomalies : 1 104 ; prochain n° = 1105
Prochaine unité : 144 = sal-01-09-23 « وَسَدِّ فِيهِ لِتَثَاؤُبٍ … كَتَنَحْنُحٍ » et suivantes (raclement de gorge, « subḥāna llāh » pour prévenir, parler pour corriger la prière, l'imam repris par deux fidèles… ; Mawāhib, t. 2, p. 28 et suiv., Shamela 569/578 et suiv. ; al-Dardīr, t. 1, p. 281 et suiv., Shamela 21604/280 et suiv.)
Textes attendus : aucun (lecture sur Shamela)
```
