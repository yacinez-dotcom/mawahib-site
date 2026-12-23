# Rapport de vérification — unité 199 (2026-12-24) : sal-01-16-05 à -08b (la prière du vendredi : le toit, les abords, le groupe requis)

**Unité :** fiches sal-01-16-05, -05b, -06, -06b, -07, -07b, -08 et -08b, à la suite dans `sal-01-p40.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 160–164 (Shamela 569, pages 710–714) : lemmes 05, 06, 07 et 08 (08b : même lemme) ; 05b, 06b et 07b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 375–377 (Shamela 21604, pages 374–376).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/429–431) ;
- al-Mawwāq (21611/673–677) ;
- ʿUlaysh (21614/417–418, 447) ;
- al-Zurqānī et al-Bunānī (14297/604–605, 636) ;
- Mukhtaṣar seul (11355/58–59).

**Fichiers :**
- `data/lecons/sal/sal-01-p40.js` v40.2 (≈ 112 Ko) ;
- `data/glossaire-p3.js` v2.09, avec 6 termes ;
- inchangés : plan-p2.js v1.19, manifeste.js v1.76, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite199\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 5 alertes en attente (seuil : plus de 8). Six anomalies nouvelles (n° 1253 à 1258), toutes résolues avec un témoin.

## Contrôles
1. **Traçabilité** : 90 fragments arabes contrôlés par empreintes dans les pages citées. Premier passage : 3 manquants, tous dus à un mot collé au nom qui suit dans Shamela ; citations raccourcies, puis retrouvées. Ce contrôle porte sur les citations ; les paraphrases ont été rédigées d'après les pages lues.
2. **Attributions** :
   - 05 : al-Bājī, Ibn Rushd et Ibn al-ʿArabī, par al-Mawwāq ; al-Ubbī et Ibn ʿArafa, par al-Ḥaṭṭāb.
   - 05b : al-Bājī et Ibn Rushd, par al-Kharashī et al-Mawwāq.
   - 06 : Ibn Bashīr, par al-Kharashī ; Sanad, par al-Ḥaṭṭāb ; Muṣṭafā ar-Rammāṣī, par al-Dasūqī.
   - 06b : la Mudawwana, par al-Mawwāq ; ʿAbd al-Ḥaqq, par al-Dasūqī.
   - 07 : Mālik et Ibn Rushd, par al-Mawwāq et al-Dasūqī.
   - 07b : les quatre avis sur le toit, par al-Dasūqī.
   - 08 et 08b : al-Bājī, al-Ubbī, Ibn Nājī, al-Bisāṭī et Ibn ʿAbd as-Salām, par al-Ḥaṭṭāb.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches. En 07, il s'écarte de Khalīl et d'al-Ḥaṭṭāb (prière valable, mais fautive). En 08 et 08b, il suit al-Ḥaṭṭāb contre la lettre de Khalīl (« وَقَدْ ارْتَضَى الْأَشْيَاخُ مَا قَالَهُ ح »).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 05, 07, 08 et 08b.
   - **Hukm** : `mubah` et `autre` pour 05, 05b, 06 et 06b (l'avis retenu écarte la condition, ou le segment dit où l'on peut prier) ; `makruh` pour 07 ; `wajib` et `shart` pour 07b, 08 et 08b. Alerte « Qualification » en 05 à 07b.
4. **Divergences notables** :
   - 07 : prier dehors sans besoin (al-Ḥaṭṭāb : non valable ; al-Dardīr : valable, mais fautif).
   - 07 : interdit (al-Dardīr) ou fortement déconseillé (al-ʿAdawī).
   - 08 : le groupe requis le premier vendredi (Khalīl contre al-Ḥaṭṭāb).
5. **Langue** : titres, titres arabes et matn repris du plan v1.19 par script (8 sur 8).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. Un exemple corrigé à la relecture (06 : une zone de bureaux n'a pas d'habitants à demeure ; remplacée par un bourg).

## Anomalies n° 1253 à 1258

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1253 | 05 | Al-Dardīr (21604/374) et al-ʿAdawī (91/429) : « لَا صِحَّتِهِ », où il s'agit de la cour. | **Corrigé** d'après al-Zurqānī (14297/604 : « صحنه إذ هو غير مشترط »). |
| 1254 | 05 | Al-Ḥaṭṭāb (569/710) nomme le maître d'Ibn Rushd « ابْنُ زَرْقُونٍ ». | **Précisé** : Ibn Rizq, d'après ʿUlaysh (21614/447) et al-Bunānī (14297/636), citant al-Muqaddimāt. |
| 1255 | 05 | Al-Dasūqī (21604/374) : « أَوَّلًا وَهُوَ مَا لِابْنِ رُشْدٍ ». | **Corrigé** d'après ʿUlaysh (21614/417 : « أَوْ لَا، وَهُوَ قَوْلُ ابْنِ رُشْدٍ »). |
| 1256 | 08 | Mawāhib (569/712) : « وَنَصْبُ لِأَسْوَاقِ عِيَاضٍ ». | **Corrigé** d'après al-Mawwāq (21611/676) : « tenir des marchés », puis ʿIyāḍ parle. |
| 1257 | 08 | Mawāhib (569/714) : « فَفِي الْوَاضِحَةِ لَا دُونَهَا », nombre tombé. | **Précisé** : trente, d'après Ibn Nājī (569/713) et al-Mawwāq (21611/677). |
| 1258 | 08 | Al-Kharashī (91/431) cite al-Ḥaṭṭāb avec « فِي كُلِّ مَسْجِدٍ ». | **Précisé** : Mawāhib a « فِي كُلِّ جُمُعَةٍ ». |

Total : 1 258 ; prochain n° = 1259. Non résolus : 47, dont 5 alertes en attente : 1132, 1146, 1182, 1184, 1193.

## Contrôles techniques
- `node --check` : sal-01-p40.js, glossaire-p3.js : OK.
- `verif.js` (glossaires et p40) : 19 fiches, 1 768 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 382 | B 1 382 | C 1 382 | D 1 382.
  - Unité 199 (32 questions) : 8 par position ; première réponse : B ; aucune position répétée, jonctions comprises ; dernière réponse : B.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 340 fiches de règles, erreurs 0, anomalies 0 ; rendu des 15 fiches sal-01-16 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 200 = fiches sal-01-16-09, -10, -10b, -10c, -11, -11b et -12 (l'imam, le calife de passage, les deux sermons), à la suite dans `sal-01-p40.js` (≈ 112 Ko ; ouvrir p41 si la partie devait dépasser ≈ 170 Ko). Sources : Mawāhib t. 2, p. 164–165 et suite de 12 (Shamela 569/714 et suivantes) ; al-Dardīr / al-Dasūqī t. 1, p. 377 et suivantes (Shamela 21604/376 et suivantes) ; al-Kharashī 91/431 et suivantes ; al-Mawwāq 21611/677 et suivantes. Point déjà vu pour 09 : l'auteur cité par al-Kharashī est « ابْنُ عَلَاقٍ » (91/431), par al-Dasūqī « ابْنِ غَلَّابٍ » (21604/376).

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 199)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -15 ✓ | sal-01-16 : fiches 01 à 08b ✓ (15 sur 96)
Données : plan-p2.js v1.19 | manifeste.js v1.76 | glossaire-p3.js v2.09 | sal-01-p40.js v40.2 (≈ 112 Ko)
Quiz : A 1 382 | B 1 382 | C 1 382 | D 1 382 ; dernière réponse : B
Anomalies : 1 258 ; prochain n° = 1259 ; alertes en attente : 5 (1132, 1146, 1182, 1184, 1193)
Prochaine unité : 200 = sal-01-16-09 à -12 (7 fiches), Mawāhib t. 2, p. 164 et suivantes ; al-Dardīr t. 1, p. 377 et suivantes
Textes attendus : aucun (lecture sur Shamela)
```
