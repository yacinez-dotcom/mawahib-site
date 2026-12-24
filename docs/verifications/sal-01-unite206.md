# Rapport de vérification — unité 206 (2026-12-24) : sal-01-16-35b à -38b (la prière du vendredi : éternuer, l'échange avec le prédicateur, les actes déconseillés ce jour-là)

**Unité :** fiches sal-01-16-35b, -36, -36b, -37, -37b, -37c, -38 et -38b, à la suite dans `sal-01-p42.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 177–178 (Shamela 569, pages 727–728) : lemmes 36, 37 et 38 ; 35b, 36b, 37b, 37c et 38b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 383 et 386–387 (Shamela 21604, pages 382, 385–386).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/440–442) ;
- al-Mawwāq (21611/696–698) ;
- ʿUlaysh (21614/434–435).

**Fichiers :**
- `data/lecons/sal/sal-01-p42.js` v42.1 (≈ 80 Ko) ;
- `data/glossaire-p3.js` v2.16, avec 4 termes (لَاغٍ, أَهْلُ الْكِتَابِ, سُوق, تَنَفُّل) ;
- inchangés : plan-p2.js v1.19, manifeste.js v1.78, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite206\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Quatre anomalies nouvelles (n° 1280 à 1283) : deux corrigées, deux précisées.

## Contrôles
1. **Traçabilité** : 56 fragments arabes contrôlés dans les pages citées ; aucun manquant. Ce contrôle porte sur les citations ; les paraphrases ont été relues sur les pages.
2. **Attributions** :
   - 35b : Mālik et Ibn Ḥabīb, par al-Mawwāq ; Abū l-Ḥasan, par al-ʿAdawī ; ʿAbd al-Bāqī, ash-Shabrakhītī, at-Tatāʾī et ar-Rammāṣī, par al-Dasūqī.
   - 36 : Mālik et Ibn al-Qāsim, par al-Mawwāq ; Ibn Ḥajar, par al-Ḥaṭṭāb.
   - 36b : ʿAbd al-Wahhāb, par al-Mawwāq ; Saḥnūn, par al-Kharashī.
   - 37 : Sanad, par al-Ḥaṭṭāb ; Ibn ʿArafa et Aṣbagh, par al-Mawwāq.
   - 37b : ar-Rammāṣī, al-Bunānī et Ibn Rushd, par al-Dasūqī.
   - 37c : al-Bājī, par al-Mawwāq.
   - 38 : Mukhtaṣar al-Waqār, ash-Shāriḥ, al-Madkhal et Ibn Ghāzī, par al-Ḥaṭṭāb.
   - 38b : al-Dardīr, al-Kharashī et ʿUlaysh ; al-ʿAdawī, par al-Dasūqī.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour sept fiches ; en 37b, confirmé quand l'une des deux personnes est tenue à la prière du vendredi, **non tranché** entre personnes qui n'y sont pas tenues. L'alerte n'est pas bloquante : la conduite à tenir est la même.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 38.
   - **Hukm** : `mandub` pour 35b ; `mubah` pour 36 ; `makruh` pour les six autres.
4. **Divergences notables** :
   - 36 : répondre à une question posée pendant le sermon.
   - 37b : commerce au marché entre personnes non tenues, déconseillé ou interdit.
   - 38 : de quel appel s'agit-il.
5. **Langue** : titres, titres arabes et matn repris du plan v1.19 par script (8 sur 8).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1280 à 1283

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1280 | 36 | Al-ʿAdawī (91/441) cite « وَيَكُونُ لَاغِيًا ». | **Corrigé** d'après al-Kharashī (91/441), qu'il commente : « وَلَا يَكُونُ لَاغِيًا ». |
| 1281 | 37b | Al-ʿAdawī (91/441) cite la Mudawwana sans « وَمَنْ لَا تَلْزَمُهُ ». | **Précisé** d'après al-Dasūqī (21604/385), qui donne ces mots. |
| 1282 | 37b | Al-Dasūqī (21604/385) : « بِالْكَرَاهَةِ فِي حَقِّ مَنْ تَلْزَمُهُ ». | **Précisé** : lire sans doute « لَا تَلْزَمُهُ », d'après la phrase elle-même. |
| 1283 | 38 | Al-Dardīr (21604/385) : « بِمَنْ يُقْتَدَى بِهِ ». | **Corrigé** d'après al-Dasūqī (même page) : « مِمَّنْ يُقْتَدَى بِهِ ». |

Total : 1 283 ; prochain n° = 1284. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1274.

## Contrôles techniques
- `node --check` : sal-01-p42.js, glossaire-p3.js : OK.
- `verif.js` (glossaires et p42) : 16 fiches, 1 795 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 435 | B 1 435 | C 1 435 | D 1 435.
  - Unité 206 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 205 était A) ; aucune position répétée, jonctions comprises ; dernière réponse : C.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 393 fiches de règles, erreurs 0, anomalies 0 ; rendu des 68 fiches sal-01-16 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 207 = fiches sal-01-16-39, -40, -41, -42, -42b, -42c et -42d (le voyage, puis se taire pendant le sermon), à la suite dans `sal-01-p42.js`. Sources : Mawāhib t. 2, p. 178 et suivantes (Shamela 569/728 et suivantes) ; al-Dardīr / al-Dasūqī t. 1, p. 387–388 (Shamela 21604/386–387) ; al-Kharashī 91/442 et suivantes ; al-Mawwāq 21611/698 et suivantes ; ʿUlaysh 21614/435 et suivantes.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 206)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -15 ✓ | sal-01-16 : fiches 01 à 38b ✓ (68 sur 96)
Données : plan-p2.js v1.19 | manifeste.js v1.78 | glossaire-p3.js v2.16 | sal-01-p42.js v42.1 (≈ 80 Ko)
Quiz : A 1 435 | B 1 435 | C 1 435 | D 1 435 ; dernière réponse : C
Anomalies : 1 283 ; prochain n° = 1284 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1274)
Prochaine unité : 207 = sal-01-16-39 à -42d (7 fiches), Mawāhib t. 2, p. 178 et suivantes
Textes attendus : aucun (lecture sur Shamela)
```
