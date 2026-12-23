# Rapport de vérification — unité 202 (2026-12-24) : sal-01-16-18b à -22b (derniers cas d'obligation ; premiers actes recommandés du vendredi)

**Unité :** fiches sal-01-16-18b, -18c, -19, -20, -20b, -21, -22 et -22b, à la suite dans `sal-01-p41.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 169–171 (Shamela 569, pages 719–721) : lemmes 19 à 22 ; 18b, 18c, 20b et 22b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 381–382 (Shamela 21604, pages 380–381).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/434–436) ;
- al-Mawwāq (21611/684–687) ;
- ʿUlaysh (21614/425–426) ;
- al-Bājī, al-Muntaqā (6684/183).

**Fichiers :**
- `data/lecons/sal/sal-01-p41.js` v41.1 (≈ 83 Ko) ;
- `data/glossaire-p3.js` v2.12, avec 5 termes ;
- inchangés : plan-p2.js v1.19, manifeste.js v1.77, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite202\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 6 alertes en attente (seuil : plus de 8). Trois anomalies nouvelles (n° 1267 à 1269), résolues.

## Contrôles
1. **Traçabilité** : 64 fragments arabes contrôlés par empreintes dans les pages citées. Premier passage : 1 manquant (mot collé au nom qui suit dans Shamela) ; citation déplacée d'un mot d'après la page lue. Ce contrôle porte sur les citations ; les paraphrases ont été rédigées d'après les pages lues.
2. **Attributions** :
   - 18b : Mālik et Ibn al-Qāsim, par al-Mawwāq.
   - 18c : at-Tawḍīḥ, par al-Kharashī ; Ibn Shās, par al-Mawwāq.
   - 19 : al-Bājī, Ibn Farḥūn et Ibn Rāshid, par al-Ḥaṭṭāb ; Ibn Rushd, par al-Mawwāq.
   - 20 : Zarrūq et Sanad, par al-Ḥaṭṭāb ; ʿIyāḍ, par al-Mawwāq.
   - 20b : Ibn ʿArafa, par al-Mawwāq.
   - 21 : al-Bājī, par al-Ḥaṭṭāb ; ʿIyāḍ, par al-Mawwāq.
   - 22 : al-Qarāfī, al-Bājī, Ibn Rushd, ar-Rajrājī, Ibn Ḥabīb et Ibn al-ʿArabī, par al-Ḥaṭṭāb.
   - 22b : Ibn Ḥabīb et Ibn Yūnus, par al-Mawwāq.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 22 (la sixième heure, avant le déclin).
   - **Hukm** : `wajib` pour 18b, 18c et 19 ; `mandub` pour 20 à 22b.
4. **Divergences notables** :
   - 20 : le blanc, meilleur ou seul beau vêtement du vendredi.
   - 22 : sixième ou septième heure ; ce que Mālik a dit.
5. **Langue** : titres, titres arabes et matn repris du plan v1.19 par script (8 sur 8).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1267 à 1269

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1267 | 20b | Parfums « masculins » et « féminins » : al-Dasūqī (21604/380) et ʿUlaysh (21614/425) les classent à l'inverse. | **Précisé** ; sans effet sur la règle. |
| 1268 | 21 | Mawāhib (569/719) : « عُبَادَةُ بْنُ رِفَاعَةَ ». | **Corrigé** d'après al-Muntaqā (6684/183) : « عباية بن رفاعة ». |
| 1269 | 22b | Al-Dasūqī (21604/381) : « لِاخْتِصَاصِ مَنْ تَلْزَمُهُ بِالْأَرْبَاحِ », négation tombée. | **Corrigé** d'après Ibn Yūnus, chez al-Mawwāq (21611/687). |

Total : 1 269 ; prochain n° = 1270. Non résolus : 48, dont 6 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261.

## Contrôles techniques
- `node --check` : sal-01-p41.js, glossaire-p3.js : OK.
- `verif.js` (glossaires et p41) : 15 fiches, 1 782 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 404 | B 1 404 | C 1 404 | D 1 404.
  - Unité 202 (32 questions) : 8 par position ; première réponse : A (la dernière de l'unité 201 était D) ; aucune position répétée, jonctions comprises ; dernière réponse : D.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 362 fiches de règles, erreurs 0, anomalies 0 ; rendu des 37 fiches sal-01-16 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 203 = fiches sal-01-16-23, -24, -24b, -25, -26, -26b, -27 et -28 (les actes recommandés du prédicateur), à la suite dans `sal-01-p41.js`. Sources : Mawāhib t. 2, p. 171 et suivantes (Shamela 569/721 et suivantes) ; al-Dardīr / al-Dasūqī t. 1, p. 382–383 (Shamela 21604/381–382) ; al-Kharashī 91/435–437 ; al-Mawwāq 21611/687–689 ; ʿUlaysh 21614/426 et suivantes. Point déjà vu pour 24 : s'asseoir avant et entre les sermons est une sunna, non un simple acte recommandé (al-Ḥaṭṭāb, al-Dardīr).

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 202)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -15 ✓ | sal-01-16 : fiches 01 à 22b ✓ (37 sur 96)
Données : plan-p2.js v1.19 | manifeste.js v1.77 | glossaire-p3.js v2.12 | sal-01-p41.js v41.1 (≈ 83 Ko)
Quiz : A 1 404 | B 1 404 | C 1 404 | D 1 404 ; dernière réponse : D
Anomalies : 1 269 ; prochain n° = 1270 ; alertes en attente : 6 (1132, 1146, 1182, 1184, 1193, 1261)
Prochaine unité : 203 = sal-01-16-23 à -28 (8 fiches), Mawāhib t. 2, p. 171 et suivantes ; al-Dardīr t. 1, p. 382–383
Textes attendus : aucun (lecture sur Shamela)
```
