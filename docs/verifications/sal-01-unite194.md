# Rapport de vérification — unité 194 (2026-12-23) : sal-01-15-35 à -38 (réunir le maghrib et le ʿishāʾ, en voyage et à la mosquée)

**Unité :** fiches sal-01-15-35, -35b, -36, -37, -37b, -37c et -38, à la suite dans `sal-01-p39.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 154–157 (Shamela 569, pages 704–707) : lemmes 35, 36, 37 et 38 ; 35b, 37b et 37c sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 369–371 (Shamela 21604, pages 368–370).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/423–425) ;
- al-Mawwāq (21611/663, 665–669) ;
- Mukhtaṣar seul (11355/57).

**Fichiers :**
- `data/lecons/sal/sal-01-p39.js` v39.2 (≈ 128 Ko) ;
- `data/glossaire-p3.js` v2.05, avec 3 termes ;
- inchangés : plan-p2.js v1.18, manifeste.js v1.75, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite194\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Quatre anomalies nouvelles (n° 1240 à 1243).

## Contrôles
1. **Traçabilité** : 79 fragments arabes contrôlés par empreintes dans les pages citées : tous retrouvés au premier passage. Ce contrôle porte sur les citations ; les paraphrases ont été rédigées d'après les pages lues.
2. **Relecture** : trois corrections.
   - 35b : l'effet de l'évanouissement sur la prière est dit « discuté » (al-Dasūqī : « فَإِنَّ فِيهِ خِلَافًا »), non écarté.
   - 35b : embarquer quand on sait qu'on manquera les prières : « ne devrait pas », conforme à « لَا يَنْبَغِي ».
   - 37 : l'avis de la majorité (réunir est préférable) passe de « mashhūr » à « non précisé » ; ce qui est dit mashhūr, c'est la permission.
3. **Attributions** :
   - 35 : Saḥnūn, Ibn Bashīr, Ibn Hārūn et al-Bājī, par al-Ḥaṭṭāb.
   - 35b : Ibn Yūnus, Ibn ʿAbd as-Salām et Ibn Nāfiʿ, par al-Dasūqī et al-ʿAdawī.
   - 36 : Mālik (ʿAlī ibn Ziyād) et Ibn Kināna, par al-Ḥaṭṭāb ; ʿĪsā, Sanad et Ibn Shaʿbān, par al-Dasūqī.
   - 37 : Mālik, al-Lakhmī et Ibn Rushd, par al-Mawwāq (Ibn ʿArafa).
   - 37b : samāʿ Ibn al-Qāsim et al-Jazūlī, par al-Mawwāq.
   - 37c : Mālik, par al-Mawwāq.
   - 38 : Mālik et Ibn Bashīr, par al-Mawwāq et al-Dasūqī ; Ibn Nājī, par al-Ḥaṭṭāb.
4. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches. En 36, il s'écarte de la lettre de Khalīl pour le deuxième cas. En 35b, l'avance est confirmée, son degré (permis ou recommandé) reste discuté.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 36 (celui qui comptait partir puis est resté n'a rien à refaire).
   - **Hukm** : `mandub` en 35b, 36, 37 et 38 ; `mubah` en 35 ; `haram` en 37b (« لَا يَجُوزُ ») ; `sunna` en 37c. Alerte « Qualification » dans les sept fiches.
5. **Divergences notables** :
   - 36 : al-Ḥaṭṭāb, al-Dardīr et al-Kharashī contre la lettre de Khalīl.
   - 37 : la neige ; la mosquée de Médine seule ou toute mosquée.
   - 38 : retarder un peu ou non (Ibn Bashīr, Ibn al-ʿArabī).
6. **Langue** : titres, titres arabes et matn repris du plan v1.18 par script (7 sur 7).
7. **Compréhension** : la règle pratique de chaque fiche se comprend seule. En 36, elle donne l'avis retenu, non la lettre de Khalīl.

## Anomalies n° 1240 à 1243

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1240 | 35 | Al-Dardīr (21604/368) : « وَمَا بَعْدَهُ وَمَا بَعْدَهُ », répétition. | **Corrigé** d'après al-Kharashī ; alerte. |
| 1241 | 35b | Al-Dardīr (21604/368) : « الصَّلَاةَ عَلَى وَجْهَانِ », fautif. | **Précisé** : le sens ne change pas ; alerte. |
| 1242 | 36 | Mawāhib (569/705) : « كَمَا لَوْ رَجَعَ فِي الْحَضَرِ لِلْمَطَرِ », pour « a réuni ». | **Corrigé** d'après la suite du passage ; alerte. |
| 1243 | 37 | Al-Dasūqī (21604/369) : « بَرْدٍ » (froid) ; al-Kharashī : « الْبَرَدُ » (grêle). | **Précisé** : leçon d'al-Kharashī suivie ; alerte. |

Total : 1 243 ; prochain n° = 1244. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p39.js, glossaire-p3.js : OK.
- `verif.js` (glossaires et p39) : 21 fiches, 1 757 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 355 | B 1 355 | C 1 355 | D 1 355.
  - Unité 194 (28 questions) : 7 par position ; première réponse : A (la dernière de l'unité 193 était C) ; aucune position répétée, jonctions comprises ; dernière réponse : B.
  - Chaque fiche a une mise en situation. Les 28 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 315 fiches de règles, erreurs 0, anomalies 0 ; rendu des 63 fiches sal-01-15 faites : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 195 = fiches sal-01-15-39, -39b, -40, -40b, -41, -41b et -41c, à la suite dans `sal-01-p39.js`. Sources : Mawāhib t. 2, p. 157–158 (Shamela 569/707–708) ; al-Dardīr / al-Dasūqī t. 1, p. 370–372 (Shamela 21604/369–371). Resteront ensuite -41d, -41e, -42 et la synthèse du faṣl.

## ÉTAT DU PROJET — 2026-12-23 (fin de l'unité 194)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -14 ✓ | sal-01-15 : fiches 01 à 38 ✓ (73 segments)
Données : plan-p2.js v1.18 | manifeste.js v1.75 | glossaire-p3.js v2.05 | sal-01-p39.js v39.2 (≈ 128 Ko)
Quiz : A 1 355 | B 1 355 | C 1 355 | D 1 355 ; dernière réponse : B
Anomalies : 1 243 ; prochain n° = 1244 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 195 = sal-01-15-39 à -41c, Mawāhib t. 2, p. 157–158 ; al-Dardīr t. 1, p. 370–372
Textes attendus : aucun (lecture sur Shamela)
```
