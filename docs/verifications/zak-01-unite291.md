# Rapport de vérification — unité 291 (2026-12-26) : le salaire payé d'avance, deux sommes et une dette, les biens d'un waqf

**Unité :** fiches zak-01-05-30, -30b, -31, -32, -33, -33b, -33c (7 fiches), à la suite dans `zak-01-p8.js`. Dernières fiches du faṣl zak-01-05 (58 sur 58).
**Source :** Mawāhib al-Jalīl, t. 2, p. 331–334 (Shamela 569, pages 881–884). Les segments 30b et 33c sont sans « ص » : ces fiches suivent al-Dardīr.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 484–486 (Shamela 21604, pages 483–485).
**Témoins :** al-Kharashī et al-ʿAdawī (91/559–561) ; al-Mawwāq (21611/916–919) ; ʿUlaysh (21614/597–599).

**Fichiers :**
- `data/lecons/zak/zak-01-p8.js` v1.2 (≈ 115 Ko) ;
- `data/plan-p3.js` v1.16 (titre de 31 : « légué à une fondation » remplacé par « immobilisé en waqf » ; un legs à distribuer suit une autre règle) ;
- `data/glossaire-p3.js` v2.84 (1 terme : نَاظِر) ;
- inchangés : le code, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite291\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit dans cette unité : 8 alertes en attente (seuil : plus de 8). L'audit de fin de faṣl est prévu avec la synthèse (unité 292).

## Contrôles
1. **Traçabilité** : 54 fragments arabes cherchés par empreintes dans les pages lues : 50 trouvés ; 2 sont des lectures corrigées, absentes des textes par définition (« فَإِنَّ مَا بَقِيَ », n° 1723 ; « لَا تَفْرِقَةَ فِيهِ », n° 1726) ; 2 citations étaient légèrement inexactes, corrigées puis retrouvées (al-Mawwāq en 30 ; al-Kharashī en 30b). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : les deux citations ci-dessus ; en 33b, ce que Khalīl avoue n'avoir pas trouvé est quelqu'un qui dise cet avis « répandu ».
3. **Statuts** :
   - **Muʿtamad** : confirmé pour 30, 30b, 31, 32, 33 ; en **33b**, il va **contre la lettre de Khalīl** ; en 33c, la question tombe avec lui.
   - **Mashhūr** : 30 (al-ʿAdawī), 30b (al-Dardīr, al-Kharashī). **Rājiḥ** : 33b (al-ʿAdawī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun.
   - **Hukm** : `mubah` 1 (30), `wajib` 6.
4. **Divergences notables** :
   - 30 : al-Mawwāq penchait pour donner dès la première année, puis découvre un texte d'Ibn Rushd en faveur de Khalīl ;
   - 30b : une somme de moins d'un an peut-elle couvrir une dette ;
   - 33 : les récoltes données aux mosquées (trois voies) ;
   - 33b : la part de chacun, ou la récolte entière.
5. **Calculs** relus : 20/40 = 0,5 ; 100/40 = 2,5 ; 40/40 = 1 ; 12/4 = 3 ; 14/7 = 2 ; 20/10 = 2.

## Anomalies n° 1722 à 1728

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1722 | 30 | Al-Dardīr (21604/484) : « لِمَا رَجَّحَهُ عَلَى الْأُجْهُورِيِّ ». | **Précisé** d'après l'abréviation « عج » d'al-Dasūqī : « عَلِيٌّ الْأُجْهُورِيُّ ». |
| 1723 | 30 | Al-Kharashī (91/559) : « فَإِنْ بَقِيَ مِنْ السِّتِّينَ ». | **Précisé** par le sens : « فَإِنَّ مَا بَقِيَ ». |
| 1724 | 30 | Al-Mawwāq (21611/916) : « جَمِيعَ السِّنِينَ ». | **Lecture proposée** d'après le sens : « السِّتِّينَ ». |
| 1725 | 31 | Al-Dasūqī (21604/484) : « أَيْ مِنْ مَالِ الْوَقْفِ ». | **Corrigé** d'après ʿUlaysh (21614/598) : « الْوَاقِفِ ». |
| 1726 | 32 | Al-Dasūqī (21604/485) : « فِي نَقْلٍ مِنْ الْأَنْقَالِ التَّفْرِقَةُ فِيهِ ». | **Précisé** d'après la suite de sa phrase : « لَا تَفْرِقَةَ فِيهِ ». |
| 1727 | 33 | Mawāhib (569/884) : « أَفْتَى أَبُو عُمَرَ », puis « سُئِلَ أَبُو عِمْرَانَ ». | **Précisé** : la fiche suit le nom de la citation, Abū ʿImrān. |
| 1728 | 33b | Mawāhib (569/883), citant Ibn Rushd : « وَاخْتُلِفَ إنْ كَانَتْ مُحْبَسَةً عَلَى غَيْرِ مُعَيَّنِينَ ». | **Corrigé** d'après al-Mawwāq, même citation : « لِمُعَيَّنِينَ ». |

Total : 1 728 ; prochain n° = 1729. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p8.js, plan-p3.js, glossaire-p3.js : OK. `verif.js` : 2 062 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 995 | B 1 995 | C 1 995 | D 1 995. Unité 291 : 28 questions, 7 par position ; première réponse : B (la dernière de l'unité 290 était C) ; dernière : C ; aucune position répétée. Les 28 réponses désignées ont été relues.
- Contrôle du site : 1 933 fiches chargées, erreurs 0, anomalies 0 ; rendu des 58 fiches du faṣl zak-01-05 : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 33b relue à l'écran. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
7 fiches `verifie`. Le faṣl zak-01-05 a toutes ses fiches ; il reste sa synthèse.

## Suite
Prochaine unité : 292 = synthèse `zak-01-05-syn` (tableau des règles et quiz) et audit de fin de faṣl, à partir des fiches zak-01-05-01 à -33c.
Ensuite : zak-01-06, les mines et les trésors enfouis (Mawāhib t. 2, p. 334–342, Shamela 569/884–892).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 291)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -04 ✓ | zak-01-05 : 58 fiches sur 58, synthèse à faire
Données : plan-p3.js v1.16 | manifeste.js v1.97 | glossaire-p3.js v2.84 | zak-01-p1 à -p7 figés | zak-01-p8.js v1.2
Quiz : A 1 995 | B 1 995 | C 1 995 | D 1 995 ; dernière réponse : C
Anomalies : 1 728 ; prochain n° = 1729 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 292 = zak-01-05-syn et audit de fin de faṣl
Textes attendus : aucun (lecture sur Shamela)
```
