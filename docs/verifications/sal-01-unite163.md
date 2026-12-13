# Rapport de vérification — unité 163 (2026-12-13) : les deux rakʿa du fajr à la mosquée, leur rattrapage, et fin du faṣl sal-01-11

**Unité :** fiches sal-01-11-28, -29, -30, -31, -32 et synthèse sal-01-11-syn, à la suite dans `sal-01-p30.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 79–81 (Shamela 569, pages 629–631).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 319 (Shamela 21604, page 318).
**Témoins :** al-Kharashī (91/369–370) ; al-Mawwāq (21611/570–574) ; az-Zurqānī et al-Bunānī (14297/506–508).
**Fichiers :** `data/lecons/sal/sal-01-p30.js` v30.2 (≈ 144 Ko) ; `data/glossaire-p3.js` v1.77 (2 termes : رَحْبَة, طُولُ الْقِيَامِ). Inchangés : manifeste.js v1.66, plan-p2.js v1.12, le code.
**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite163\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 4 alertes en attente (seuil : plus de 8) ; l'audit a été fait à l'unité 162.

## Contrôles
1. **Traçabilité** : 66 fragments arabes, tous trouvés dans les pages lues (569/629–631 ; sharḥ et ḥāshiya 21604/317–319 ; al-Kharashī 91/369–370 ; al-Mawwāq 21611/570–574 ; 14297/506–508). Correction avant livraison : une citation d'al-Dardīr (31) commencée après « تَرَكَهَا », imprimé en deux morceaux.
2. **Attributions** : deux désaccords entre témoins, résolus par al-Bunānī (voir anomalies).
   - 29 : al-Mawwāq prête à Ibn Yūnus le choix de prier ; al-Bunānī cite le texte d'Ibn Yūnus, qui choisit de ne pas prier, comme al-Dasūqī.
   - 31 : al-Mawwāq et al-Kharashī prêtent à al-Bājī « l'imam ne fait pas taire celui qui fait l'iqāma » ; al-Ḥaṭṭāb, al-Dasūqī et Ibn ʿArafa (par al-Bunānī) lui prêtent l'inverse.
3. **Statuts** :
   - mashhūr : 28 (al-Ḥaṭṭāb, d'après Zarrūq) ; 29, Mālik (« عَلَى الْمَشْهُورِ », al-Kharashī) ; 30, Mālik (ʿIyāḍ).
   - rājiḥ : 32, la longue station (« وَهَذَا الْقَوْلُ أَظْهَرُ », Ibn Rushd).
   - qawl : 28, al-Qābisī ; 29, Ibn al-Qāsim, Ibn Bashīr, Abū ʿUmar ; 30, Ashhab et ʿAlī b. Ziyād, « وَقِيلَ » ; 31, Ibn Ḥabīb ; 32, les deux autres avis.
   - Les autres : `non_precise`.
   - Muʿtamad confirmé pour 28 à 31 ; **non tranché pour 32** : al-Dardīr (« وَلَعَلَّ الْأَظْهَرَ الْأَوَّلُ ») et al-Dasūqī d'après al-Majmūʿ (« أَنَّ الرَّاجِحَ الثَّانِي ») penchent pour des avis opposés. La règle pratique expose les deux ; alerte non bloquante.
   - Tarjīḥ d'al-Ḥaṭṭāb : aucun dans ces passages.
   - Hukm : `mandub` (28, 32), `makruh` (29, 30), `wajib` (31 : laisser les deux rakʿa à l'iqāma, « وُجُوبًا »).
4. **Divergences notables** :
   - 30 : **divergence**, rattraper une autre surérogatoire est interdit (al-Dardīr, « كَمَا قَالَ بَعْضٌ ») ou seulement réprouvé (al-ʿAdawī, par al-Dasūqī).
   - 31 : **divergence**, l'imam qui n'a pas prié les deux rakʿa fait-il taire celui qui fait l'iqāma ?
   - 32 : **divergence**, beaucoup de rakʿa (al-Dardīr) ou longue station (Ibn Rushd ; al-Majmūʿ).
5. **Langue** : titres et matn identiques au plan (5 sur 5). Termes : 2 nouveaux ; repris du glossaire tels quels : تَحِيَّةُ الْمَسْجِدِ, رَكْعَتَا الْفَجْرِ, قَضَاء, زَوَال, إِقَامَة.
6. **Compréhension** : 31 sépare dans la règle pratique celui qui est dans la mosquée et celui qui est dehors ; 32 dit que la durée l'emporte quand elle diffère.

## Synthèse du faṣl
`sal-01-11-syn` : 8 questions, dont 2 mises en situation, renvoyant aux fiches 02, 05, 09, 10, 19, 23, 30 et 31 ; chaque réponse est la règle pratique de la fiche citée.

## Faṣl sal-01-11 terminé
45 fiches vérifiées sur 45 (01 à 32) et la synthèse.

## Anomalies n° 1185 et 1186
| N° | Fiche | Constat | Témoin | Résultat |
|---|---|---|---|---|
| 1185 | 29 | al-Mawwāq (21611/571) : Ibn Yūnus « وَبِالرُّكُوعِ أَقُولُ » ; al-Dasūqī : « وَرَجَّحَهُ ابْنُ يُونُسَ » (ne pas prier) | al-Bunānī (14297/507) : « وَقَعَ فِي نَقْلِهِ عَنْ ابْنِ يُونُسَ تَحْرِيفٌ أَوْ تَصْحِيفٌ » ; « فَمُخْتَارُ ابْنِ يُونُسَ هُوَ عَدَمُ الرُّكُوعِ » | **Précisé** : al-Dasūqī suivi ; signalé dans la fiche |
| 1186 | 31 | al-Mawwāq (21611/573) et al-Kharashī : al-Bājī, d'après l'école, « لَا يُسْكِتُ الْإِمَامُ الْمُؤَذِّنَ » ; al-Ḥaṭṭāb et al-Dasūqī : al-Bājī « أَنَّهُ يُسْكِتُهُ » | Ibn ʿArafa (par al-Bunānī, 14297/508) : le faire taire, d'après al-Bājī ; ne pas le faire taire, récit d'aṣ-Ṣiqillī | **Précisé** : lecture d'al-Ḥaṭṭāb suivie ; signalé dans la fiche |

Total : 1 186 ; prochain n° = 1187. Non résolus : 46 (dont 4 alertes en attente : 1132, 1146, 1182, 1184).

## Contrôles techniques
- `node --check` : sal-01-p30.js v30.2, glossaire-p3.js v1.77 : OK.
- `verif.js` (glossaires et p30) : 22 fiches, A 23 | B 23 | C 23 | D 23, 1 614 termes, erreurs 0, doublons 0.
- `quizstat.js` (cours) : A 1 144 | B 1 144 | C 1 144 | D 1 144 ; première réponse de l'unité A (fin 162 : B) ; aucune position répétée, jonctions comprises (p22 à p30) ; dernière réponse : B ; chaque fiche a une mise en situation.
- `quizdump.js` : les 28 questions relues ; aucune erreur.
- Recherche des fragments : 66 sur 66.
- `controle_site.py` (tout le site) : données 1 110 fiches de règles (plus les synthèses), 1 614 termes, erreurs 0, anomalies 0 ; rendu 1 134 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
5 fiches `verifie` et la synthèse du faṣl.

## ÉTAT DU PROJET — 2026-12-13 (fin de l'unité 163)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -11 ✓ (sal-01-11 : 45 fiches + synthèse)
Données : plan-p2.js v1.12 | manifeste.js v1.66 | glossaire-p3.js v1.77 | sal-01-p30.js v30.2 (≈ 144 Ko)
Quiz : A 1 144 | B 1 144 | C 1 144 | D 1 144 ; dernière réponse : B
Anomalies : 1 186 ; prochain n° = 1187 ; alertes en attente : 4 (1132, 1146, 1182, 1184)
Prochaine unité : 164 = squelette du faṣl sal-01-12 (« فَصْلٌ الْجَمَاعَةُ بِفَرْضٍ غَيْرِ جُمُعَةٍ سُنَّةٌ », la prière en groupe ; Mawāhib, t. 2, p. 81 et suivantes, Shamela 569/631+ ; al-Dardīr, t. 1, p. 319 et suivantes, Shamela 21604/318+) et premières fiches, dans une nouvelle partie sal-01-p31.js
Textes attendus : aucun (lecture sur Shamela)
```
