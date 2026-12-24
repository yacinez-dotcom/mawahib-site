# Rapport de vérification — unité 210 (2026-12-24) : fin du faṣl sal-01-16 (la prière du vendredi), synthèse et audit

**Unité :** fiches sal-01-16-52, -53, -53b, -54, -54b et synthèse sal-01-16-syn, à la suite dans `sal-01-p43.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 183–185 (Shamela 569, pages 733–735) : lemmes 52, 53 et 54 ; 53b et 54b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 390–391 (Shamela 21604, pages 389–390).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/446–447) ;
- al-Mawwāq (21611/704–708) ;
- ʿUlaysh (21614/441–442) ;
- pour l'audit (n° 1274) : notice de Jabala ibn Ḥammūd (tarajm.com/people/14045), trouvée par recherche web.

**Fichiers :**
- `data/lecons/sal/sal-01-p43.js` v43.1 (≈ 69 Ko) ; fiche 49c complétée par l'audit ;
- `data/lecons/sal/sal-01-p41.js` v41.4 : alerte de la fiche 30 mise à jour ;
- `data/glossaire-p3.js` v2.20, avec 3 termes (ثُوم, رِيحٌ عَاصِفَةٌ, عِرْس) ;
- inchangés : plan-p2.js v1.19, manifeste.js v1.79, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite210\` sur le PC (décision du 2026-12-13).

## Audit de fin de faṣl : alertes en attente

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1274 | 16-30 | « عبيد الله الشعبي » et « جبل بن حمود » dans un récit d'Ibn Nājī. | **Résolu** : ʿUbayd Allāh ash-Shīʿī et Jabala ibn Ḥammūd, d'après la notice de ce dernier. Source web, hors des livres du cours ; passage non utilisé. |
| 1261 | 16-11 | « ابن الكروف » (Mawāhib, 569/715) ou « ابن الكدوف » (al-ʿAdawī, 91/432), auteur d'al-Wāfī. | **Non résolu** : recherche dans les pages lues et sur le web, sans troisième témoin. |
| 1271 | 16-26 | Mawāhib (569/722) : « وَإِنْ صَلَّوْا الْجُمُعَةَ وَإِنْ تَقَدَّمَ ». | **Non résolu** : al-Mawwāq (21611/680) donne la même règle en d'autres mots (« وَلَوْ تَقَدَّمَ رَجُلٌ مِنْ تِلْقَاءِ نَفْسِهِ ») ; le sens est sûr, la lettre non. |
| 1132, 1146, 1182, 1184, 1193 | — | Passages altérés ou auteur inconnu. | **Non résolus** : pas de nouveau témoin cherché ; non bloquants. |

Fiche 49c (malades contagieux) complétée : elle disait qu'al-Ḥaṭṭāb n'en parlait pas dans les pages lues ; il en parle sous le lemme 52 (569/734), d'après al-Māzarī.

## Contrôles
1. **Traçabilité** : 35 fragments arabes contrôlés par empreintes. 33 retrouvés directement ; 2 retrouvés à la lecture : « لِشِدَّةِ الْمَشَقَّةِ بِخِلَافِهَا نَهَارًا » (à cheval sur les pages 21604/389 et 390) et « إذْ لَيْسَ حَقًّا لَهُ » (91/447, dernier mot collé au suivant). Paraphrases relues sur les pages ; deux corrections :
   - 52 : l'interdiction de manger de l'ail le vendredi tombe si l'on a de quoi ôter l'odeur (al-Kharashī, ʿUlaysh) ; règle et question précisées ;
   - 53b : une phrase sur la nature du droit de l'épouse, sans appui dans le texte, retirée.
2. **Attributions** :
   - 52 : al-Lakhmī, Ibn ʿArafa (par al-Ubbī), al-Māzarī et at-Tamhīd, par al-Ḥaṭṭāb ; al-Bājī, Ibn Wahb et Ibn Shaʿbān, par al-Mawwāq.
   - 53 : Sanad, par al-Ḥaṭṭāb ; Ibn ʿUmar et al-Bājī, par al-Mawwāq.
   - 53b : Mālik et Ibn Rushd, par al-Mawwāq ; avis contraire sans nom.
   - 54 : Sanad et Ibn Ḥabīb, par al-Ḥaṭṭāb ; al-Lakhmī, par al-Mawwāq.
   - 54b : Ibn Bashīr, par al-Mawwāq ; Muṭarrif, Ibn Wahb et Ibn al-Mājishūn, par al-Dasūqī.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les cinq fiches. En 54, il **ne suit pas** al-Ḥaṭṭāb.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 52 et 54.
   - **Hukm** : `mubah` pour 52 et 53 (l'excuse) ; `wajib` pour 53b, 54 et 54b (la venue reste due).
4. **Divergences notables** :
   - 54 : l'aveugle sans guide qui ne se repère pas (tenu selon al-Ḥaṭṭāb et Sanad ; dispensé selon al-Dardīr).
   - 52 : manger de l'ail un autre jour, hors de la mosquée (al-Dasūqī et ʿUlaysh).
5. **Langue** : titres, titres arabes et matn repris du plan v1.19 par script (5 sur 5).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Synthèse sal-01-16-syn
8 questions, dont 2 mises en situation. Elles renvoient aux fiches 08b, 11b, 16, 32, 33, 42c, 42d, 43, 44, 46, 47, 49b, 50, 53b et 54b ; règles relues avant rédaction du rapport. Le tableau récapitulatif est construit par B3 à partir des 96 fiches.

## Anomalies n° 1293 à 1295

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1293 | 52 | Mawāhib (569/734), citant al-Lakhmī : « حُضُورُ الْجَمَاعَةِ وَاجِبًا ». | **Corrigé** d'après la même citation en 569/725 : « الْجُمُعَةِ ». |
| 1294 | 54 | Al-Dasūqī (21604/390) : « وَإِلَّا فَلَا يُبَاحُ لَهُ التَّخَلُّفُ ». | **Corrigé** d'après al-Dardīr, al-Kharashī (91/446) et ʿUlaysh (21614/442) : « فَيُبَاحُ ». |
| 1295 | 54 | Mawāhib (569/735) : « حَتَّى تَنْقَضِيَ الصَّلَاةُ ». | **Non résolu** : un mot semble altéré ; non utilisé, non bloquant. |

Total : 1 295 ; prochain n° = 1296. Non résolus : 50 (1274 résolu, 1295 ajouté), dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p43.js, sal-01-p41.js, glossaire-p3.js : OK.
- `verif.js` : p43 (14 fiches, synthèse comprise), 1 816 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 465 | B 1 465 | C 1 465 | D 1 465.
  - Unité 210 (28 questions, synthèse comprise) : 7 par position ; première réponse : D (la dernière de l'unité 209 était C) ; aucune position répétée ; dernière réponse : B.
  - Chaque fiche a une mise en situation. Les 28 questions relues avec le choix désigné.
- Faṣl sal-01-16 complet : 96 segments du plan, 96 fiches, toutes `verifie` ; titres et titres arabes identiques au plan (0 écart).
- `controle_site.py` : données de tout le site : 1 421 fiches de règles, erreurs 0, anomalies 0 ; rendu des 97 fiches du faṣl (synthèse comprise) : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
5 fiches et la synthèse `verifie`. **Faṣl sal-01-16 terminé.**

## Suite
Prochaine unité : 211 = squelette du faṣl sal-01-17 (« فَصْلٌ رُخِّصَ لِقِتَالٍ جَائِزٍ … », la prière de la peur). Sources : Mawāhib t. 2, à partir de la p. 185 (Shamela 569/735) ; al-Dardīr t. 1, à partir de la p. 391 (Shamela 21604/390) ; al-Kharashī 91/447 ; ʿUlaysh 21614/442.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 210)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -16 ✓ (sal-01-16 : 96 fiches + synthèse)
Données : plan-p2.js v1.19 | manifeste.js v1.79 | glossaire-p3.js v2.20 | sal-01-p43.js v43.1 (≈ 69 Ko) | sal-01-p41.js v41.4
Quiz : A 1 465 | B 1 465 | C 1 465 | D 1 465 ; dernière réponse : B
Anomalies : 1 295 ; prochain n° = 1296 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 211 = SQUELETTE du faṣl sal-01-17 (prière de la peur), Mawāhib t. 2 dès p. 185 ; al-Dardīr t. 1 dès p. 391
Textes attendus : aucun (lecture sur Shamela)
```
