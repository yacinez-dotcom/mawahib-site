# Rapport de vérification — unité 195 (2026-12-23) : sal-01-15-39 à -41c (réunir le maghrib et le ʿishāʾ à la mosquée, suite)

**Unité :** fiches sal-01-15-39, -39b, -40, -40b, -41, -41b et -41c, à la suite dans `sal-01-p39.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 156–158 (Shamela 569, pages 706–708) : lemmes 39, 40 et 41 ; 39b, 40b, 41b et 41c sont absents du « ص » (al-Ḥaṭṭāb cite le cas de 40b sous le lemme 38).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 370–372 (Shamela 21604, pages 369–371).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/424–426) ;
- al-Mawwāq (21611/669–670) ;
- Mukhtaṣar seul (11355/57).

**Fichiers :**
- `data/lecons/sal/sal-01-p39.js` v39.3 (≈ 169 Ko), figé après cette unité ;
- `data/glossaire-p3.js` v2.06, avec 2 termes ;
- inchangés : plan-p2.js v1.18, manifeste.js v1.75, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite195\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Deux anomalies nouvelles (n° 1244 et 1245). L'audit de fin de faṣl est à faire avec la synthèse.

## Contrôles
1. **Traçabilité** : 73 fragments arabes contrôlés par empreintes dans les pages citées. Premier passage : 1 manquant (fiche 40, mot collé au lemme suivant dans Shamela) ; citation raccourcie, puis retrouvée. Ce contrôle porte sur les citations ; les paraphrases ont été rédigées d'après les pages lues.
2. **Attributions** :
   - 39 : al-Jawāhir, al-Qarāfī, Ibn Jamāʿa et Ibn al-Munīr, par al-Ḥaṭṭāb.
   - 39b : Mālik, par al-Mawwāq ; Ibn Ḥabīb, par al-Dasūqī.
   - 40 : Mālik, Sanad et Ibn Ḥabīb, par al-Ḥaṭṭāb ; Ibn ʿArafa, par al-Mawwāq.
   - 40b : Mālik et Ibn al-Qāsim, par al-Ḥaṭṭāb et al-Mawwāq.
   - 41 : Yaḥyā ibn ʿUmar, ʿAbd al-Ḥaqq et Ibn ʿAbd as-Salām, par al-Ḥaṭṭāb ; al-Misnāwī, par al-Dasūqī.
   - 41b : « le shaykh » (nom absent du passage, signalé en alerte) et al-Māzarī, par al-Mawwāq.
   - 41c : Mālik et al-Mukhtaṣar, par al-Mawwāq.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun.
   - **Hukm** : `wajib` en 39 et 41c ; `mandub` en 39b, 40b et 41 ; `makruh` en 40 ; `mubah` en 41b. Alerte « Qualification » dans les sept fiches.
4. **Divergences notables** :
   - 39 : enchaîner est une condition (al-Ḥaṭṭāb), mais une petite séparation n'est que déconseillée (al-Dasūqī).
   - 40 : interdit ou déconseillé.
   - 41 : l'imam en retraite doit-il se faire remplacer, ou est-ce recommandé ?
   - 41b : la pluie dont on est sûr qu'elle ne reviendra pas (al-Māzarī contre al-ʿAdawī).
5. **Langue** : titres, titres arabes et matn repris du plan v1.18 par script (7 sur 7).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1244 et 1245

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1244 | 39b | Al-Dasūqī (21604/370) : « يُؤَذِّنُ إمَامُ مِحْرَابِهِ », voyelle fautive. | **Corrigé** d'après al-Dardīr (« عِنْدَ مِحْرَابِهِ ») ; alerte. |
| 1245 | 40 | Al-Mawwāq (21611/669) : « وَلَا تَنَقُّلَ » pour « تَنَفُّلَ ». | **Corrigé** d'après les autres témoins ; alerte. |

Total : 1 245 ; prochain n° = 1246. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p39.js, glossaire-p3.js : OK.
- `verif.js` (glossaires et p39) : 28 fiches, 1 759 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 362 | B 1 362 | C 1 362 | D 1 362.
  - Unité 195 (28 questions) : 7 par position ; première réponse : C (la dernière de l'unité 194 était B) ; aucune position répétée, jonctions comprises ; dernière réponse : C.
  - Chaque fiche a une mise en situation. Les 28 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 322 fiches de règles, erreurs 0, anomalies 0 ; rendu des 70 fiches sal-01-15 faites : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 196 = fiches sal-01-15-41d, -41e et -42, puis la synthèse du faṣl (sal-01-15-syn) et l'audit de fin de faṣl, dans une nouvelle partie `sal-01-p40.js` (à déclarer dans `manifeste.js`). Sources : Mawāhib t. 2, p. 158 (Shamela 569/708) ; al-Dardīr / al-Dasūqī t. 1, p. 372 (Shamela 21604/371) ; al-Kharashī 91/426 ; al-Mawwāq 21611/670. Le faṣl suivant porte sur la prière du vendredi.

## ÉTAT DU PROJET — 2026-12-23 (fin de l'unité 195)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -14 ✓ | sal-01-15 : fiches 01 à 41c ✓ (73 segments ; restent 41d, 41e, 42 et la synthèse)
Données : plan-p2.js v1.18 | manifeste.js v1.75 | glossaire-p3.js v2.06 | sal-01-p39.js v39.3 (≈ 169 Ko, figé)
Quiz : A 1 362 | B 1 362 | C 1 362 | D 1 362 ; dernière réponse : C
Anomalies : 1 245 ; prochain n° = 1246 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 196 = sal-01-15-41d, -41e, -42 et synthèse, Mawāhib t. 2, p. 158 ; al-Dardīr t. 1, p. 372
Textes attendus : aucun (lecture sur Shamela)
```
