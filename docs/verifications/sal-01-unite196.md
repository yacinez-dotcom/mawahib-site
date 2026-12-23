# Rapport de vérification — unité 196 (2026-12-23) : fin du faṣl sal-01-15 (la prière du voyageur), synthèse et audit

**Unité :** fiches sal-01-15-41d, -41e, -42 et synthèse sal-01-15-syn, dans une nouvelle partie `sal-01-p40.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 158 (Shamela 569, page 708) : lemme 42 ; 41d et 41e sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 372 (Shamela 21604, page 371).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/426) ;
- al-Mawwāq (21611/670) ;
- Mukhtaṣar seul (11355/57) ;
- pour l'audit : Ibn ʿArafa (16968/263).

**Fichiers :**
- `data/lecons/sal/sal-01-p40.js` v40.0 (≈ 20 Ko), nouvelle partie ;
- `data/lecons/sal/sal-01-p35.js` v35.3 (≈ 194 Ko) : trois fiches précisées par l'audit ;
- `data/manifeste.js` v1.76 (ajout de p40) ;
- `data/glossaire-p3.js` v2.07, avec 1 terme : نِيَّةُ الْجَمْعِ ;
- inchangés : plan-p2.js v1.18, sal-01-p39.js v39.3 (figé), le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite196\` sur le PC (décision du 2026-12-13).

## Audit de fin de faṣl : alertes en attente

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1194 | sal-01-13-43, -44 | Le cas visé par Ibn ʿArafa et l'auteur de la phrase qui suit étaient incertains. | **Résolu** : le texte d'Ibn ʿArafa (16968/263) vise « مَنْ سَبَقَهُ إمَامُهُ بِحَرْفٍ، وَتَأَخَّرَ عَنْهُ فِي التَّمَامِ », et dit la nullité. Al-Dasūqī lui attribue donc le contraire de ce qu'il écrit. La phrase qui suit est d'al-Ḥaṭṭāb, puis d'al-Bisāṭī. La règle des fiches ne change pas. |
| 1205 | sal-01-13-54 | « ابن عزم » (Mawāhib) ou « ابن حزم » (al-Dasūqī). | **Résolu** : Ibn ʿAzm. Mawāhib cite plusieurs fois son commentaire de la Risāla (569/578, 632, 656, 670, 681). |
| 1146 | sal-01-09-49b | Auteur de l'avis contraire. | **Non résolu** : recherche dans Ibn ʿArafa (16968/218–262), sans témoin. |
| 1132 | faṣl sal-01-09 (fiche 42) | Prix du sang. | **Non résolu** : recherche dans Ibn ʿArafa (16968/130–350), sans témoin. |
| 1182, 1184, 1193 | — | Passages altérés, non utilisés. | **Non résolus** : pas de nouveau témoin cherché ; non bloquants. |

## Contrôles
1. **Traçabilité** : 32 fragments arabes contrôlés par empreintes dans les pages citées (corrections de l'audit comprises) : tous retrouvés au premier passage. Ce contrôle porte sur les citations ; les paraphrases ont été rédigées d'après les pages lues.
2. **Attributions** :
   - 41d : Ibn al-Qāsim et Ibn Yaḥyā, par al-Mawwāq.
   - 41e : Abū ʿImrān et ʿAbd al-Ḥaqq, par al-Kharashī et al-Mawwāq ; avis contraire sans nom.
   - 42 : al-Ghubrīnī et Ibn Nājī, par al-Ḥaṭṭāb ; al-Māzarī, par al-Mawwāq ; al-Barmūnī, al-Misnāwī et Bn, par al-Dasūqī.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les trois fiches.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun (en 42, la préférence rapportée est celle d'Ibn Nājī).
   - **Hukm** : `haram` dans les trois fiches, pour « لَا يَجُوزُ » ; alerte « Qualification » dans chacune.
4. **Divergences notables** :
   - 41e : la femme voisine de la mosquée.
   - 42 : ceux qui logent dans une école religieuse.
5. **Langue** : titres, titres arabes et matn repris du plan v1.18 par script (3 sur 3).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Synthèse sal-01-15-syn
8 questions, dont 2 mises en situation. Elles renvoient aux fiches 02, 10, 21, 22d, 34, 34b, 36, 37, 37b et 41c. Le tableau récapitulatif est construit par B3 à partir des 73 fiches du faṣl.

## Anomalies n° 1246 et 1247

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1246 | 41e | Al-Mawwāq (21611/670) : « جَمَعَ مَعَهُمْ », au masculin pour la femme. | **Précisé** d'après al-Kharashī ; alerte. |
| 1247 | 42 | Al-Kharashī (91/426) : « فِي الْأَسْفَارِ » pour « الْإِسْفَارِ ». | **Précisé** : passage non utilisé ; alerte. |

Total : 1 247 ; prochain n° = 1248. Non résolus : 47, dont 5 alertes en attente : 1132, 1146, 1182, 1184, 1193.

## Contrôles techniques
- `node --check` : sal-01-p40.js, sal-01-p35.js, manifeste.js, glossaire-p3.js : OK.
- `verif.js` : p40 (4 fiches) et p35 (24 fiches), 1 760 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 367 | B 1 367 | C 1 367 | D 1 367.
  - Unité 196 (20 questions, synthèse comprise) : 5 par position ; première réponse : A (la dernière de l'unité 195 était C) ; aucune position répétée, jonctions comprises ; dernière réponse : A.
  - Chaque fiche a une mise en situation. Les 20 questions relues avec le choix désigné.
- Faṣl sal-01-15 complet : 73 segments du plan, 73 fiches, toutes `verifie` ; titres, titres arabes et matn identiques au plan (0 écart).
- `controle_site.py` : données de tout le site : 1 325 fiches de règles, erreurs 0, anomalies 0 ; rendu des 74 fiches du faṣl (synthèse comprise) et des fiches corrigées du faṣl 13 (78 pages) : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
3 fiches et la synthèse `verifie`. **Faṣl sal-01-15 terminé.**

## Suite
Prochaine unité : 197 = squelette du faṣl sal-01-16 (« فَصْلٌ شَرْطُ الْجُمُعَةِ وُقُوعُ كُلِّهَا بِالْخُطْبَةِ … », la prière du vendredi). Sources : Mawāhib t. 2, à partir de la p. 158 (Shamela 569/708) ; al-Dardīr t. 1, à partir de la p. 372 (Shamela 21604/371) ; Mukhtaṣar seul (11355/57 et suivantes).

## ÉTAT DU PROJET — 2026-12-23 (fin de l'unité 196)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -15 ✓ (sal-01-15 : 73 fiches + synthèse)
Données : plan-p2.js v1.18 | manifeste.js v1.76 | glossaire-p3.js v2.07 | sal-01-p40.js v40.0 (≈ 20 Ko) | sal-01-p35.js v35.3
Quiz : A 1 367 | B 1 367 | C 1 367 | D 1 367 ; dernière réponse : A
Anomalies : 1 247 ; prochain n° = 1248 ; alertes en attente : 5 (1132, 1146, 1182, 1184, 1193)
Prochaine unité : 197 = SQUELETTE du faṣl sal-01-16 (prière du vendredi), Mawāhib t. 2 dès p. 158 ; al-Dardīr t. 1 dès p. 372
Textes attendus : aucun (lecture sur Shamela)
```
