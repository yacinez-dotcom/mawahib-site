# Rapport de vérification — unité 208 (2026-12-24) : sal-01-16-44 à -49 (la prière du vendredi : prier une fois l'imam sorti, les contrats conclus à l'heure de la prière)

**Unité :** fiches sal-01-16-44, -45, -46, -47, -47b, -48 et -49, à la suite dans `sal-01-p42.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 179–183 (Shamela 569, pages 729–733) : lemmes 44, 45, 46, 47, 48 et 49 ; 47b est absent du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 388–389 (Shamela 21604, pages 387–388).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/443–444) ;
- al-Mawwāq (21611/697–698, 701–703) ;
- ʿUlaysh (21614/437–439) ;
- at-Tawḍīḥ, livre des ventes (14442/2656).

**Fichiers :**
- `data/lecons/sal/sal-01-p42.js` v42.3 (≈ 155 Ko, figé) ;
- `data/glossaire-p3.js` v2.18, avec 10 termes (غَافِل, فَسْخ, تَوْلِيَة, شَرِكَة, إِقَالَة, شُفْعَة, فَوَات, بَيْعٌ فَاسِدٌ, نِكَاح, صَدَقَة) ;
- inchangés : plan-p2.js v1.19, manifeste.js v1.78, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite208\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Quatre anomalies nouvelles (n° 1285 à 1288) : une corrigée, trois précisées.

## Contrôles
1. **Traçabilité** : 52 fragments arabes contrôlés dans les pages citées. Premier passage : 2 manquants (un mot collé au suivant dans Shamela ; une lettre de liaison omise) ; citations corrigées, puis retrouvées. Ce contrôle porte sur les citations ; les paraphrases ont été relues sur les pages, et une définition sans source (la vente viciée) a été réécrite d'après le texte.
2. **Attributions** :
   - 44 : Ibn ʿArafa, as-Suyūrī et al-Burzulī, par al-Ḥaṭṭāb ; Ibn al-ʿArabī (le hadith de Sulayk), par al-Dasūqī.
   - 45 : al-Bājī, Sanad, Saḥnūn, Ibn Wahb, Ibn Shaʿbān et Ibn Ḥabīb, par al-Ḥaṭṭāb.
   - 46 : la Mudawwana, Mālik dans al-Majmūʿa et ʿAbd al-Malik, par at-Tawḍīḥ ; al-Burzulī, Ibn Nājī, Ibn Bashīr et Ibn Rushd, par al-Ḥaṭṭāb.
   - 47 : Mālik, par al-Mawwāq ; Sanad, al-Mashaddālī, Ibn Nājī, le cadi Ismāʿīl, Abū ʿImrān, Ibn Saḥnūn, Ibn Muḥriz et Ibn Rushd, par al-Ḥaṭṭāb.
   - 47b : Ibn al-Qāsim et Mālik, par al-Mawwāq ; al-Mughīra, par al-Dasūqī.
   - 48 : al-Bisāṭī, par al-Ḥaṭṭāb.
   - 49 : Ibn al-Qāsim, Aṣbagh, Ibn al-ʿArabī, Sanad et Ibn Juzayy, par al-Ḥaṭṭāb.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 44, 45, 46, 47 et 49.
   - **Hukm** : `haram` pour 44, 46, 47 et 49 ; `wajib` pour 45, 47b et 48 (en 45, le passage ne nomme pas le statut : alerte dans la fiche).
4. **Divergences notables** :
   - 44 : la salutation de la mosquée pendant le sermon.
   - 45 : le sens de « s'il est entré ».
   - 49 : le mariage conclu à cette heure, annulé ou non, permis ou non.
5. **Langue** : titres, titres arabes et matn repris du plan v1.19 par script (7 sur 7).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1285 à 1288

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1285 | 46 | Mawāhib (569/731) : « وَأَمَّا لِمَنْعٍ فَهُمْ مَمْنُوعُونَ ». | **Précisé** : lire « وَأَمَّا الْمَنْعُ », d'après la phrase et Ibn Rushd, cité aussitôt après. |
| 1286 | 47 | Al-Mawwāq (21611/703) : « قَالَ سَحْنُونَ: لَا يُفْسَخُ ». | **Corrigé** d'après at-Tawḍīḥ (14442/2656) et al-Ḥaṭṭāb (569/731) : Ibn Saḥnūn. |
| 1287 | 47 | Al-Dasūqī (21604/387) : « اتِّفَاقًا فِي الْأَوَّلِ عَلَى أَحَدٍ وَقَوْلَيْنِ فِي الثَّانِي ». | **Précisé** d'après al-ʿAdawī (91/444) : en chemin vers la mosquée, deux avis. |
| 1288 | 49 | Mawāhib (569/732), citation d'Ibn al-ʿArabī : « وَعَدَمَ الْهِبَةِ وَالصَّدَقَةِ ». | **Précisé** : la non-annulation du don et de l'aumône, d'après la suite de la phrase. |

Total : 1 288 ; prochain n° = 1289. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1274.

## Contrôles techniques
- `node --check` : sal-01-p42.js, glossaire-p3.js : OK.
- `verif.js` (glossaires et p42) : 31 fiches, 1 807 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 450 | B 1 450 | C 1 450 | D 1 450.
  - Unité 208 (28 questions) : 7 par position ; première réponse : D (la dernière de l'unité 207 était C) ; aucune position répétée, jonctions comprises ; dernière réponse : B.
  - Chaque fiche a une mise en situation. Les 28 questions relues avec le choix désigné. Même relecture faite après coup pour les unités 206 et 207 (64 questions) : rien à corriger.
- `controle_site.py` : données de tout le site : 1 408 fiches de règles, erreurs 0, anomalies 0 ; rendu des 83 fiches sal-01-16 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 209 = fiches sal-01-16-49b, -49c, -49d, -50, -50b, -50c, -51 et -51b (les excuses pour manquer la prière du vendredi et la prière en groupe), dans un nouveau `sal-01-p43.js` (manifeste v1.79). Sources : Mawāhib t. 2, p. 183 et suivantes (Shamela 569/733 et suivantes) ; al-Dardīr / al-Dasūqī t. 1, p. 389–390 (Shamela 21604/388–389) ; al-Kharashī 91/444–446 ; al-Mawwāq 21611/703 et suivantes ; ʿUlaysh 21614/439 et suivantes.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 208)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -15 ✓ | sal-01-16 : fiches 01 à 49 ✓ (83 sur 96)
Données : plan-p2.js v1.19 | manifeste.js v1.78 | glossaire-p3.js v2.18 | sal-01-p42.js v42.3 (≈ 155 Ko, figé)
Quiz : A 1 450 | B 1 450 | C 1 450 | D 1 450 ; dernière réponse : B
Anomalies : 1 288 ; prochain n° = 1289 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1274)
Prochaine unité : 209 = sal-01-16-49b à -51b (8 fiches), Mawāhib t. 2, p. 183 et suivantes
Textes attendus : aucun (lecture sur Shamela)
```
