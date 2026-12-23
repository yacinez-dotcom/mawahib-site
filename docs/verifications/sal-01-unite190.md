# Rapport de vérification — unité 190 (2026-12-23) : sal-01-15-22b à -25 (l'intention de rester prise pendant ou après la prière, résident et voyageur l'un derrière l'autre, le voyageur qui prie en entier, exprès ou par oubli)

**Unité :** fiches sal-01-15-22b, -22c, -22d, -23, -24 et -25, à la suite dans `sal-01-p38.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 151 (Shamela 569, page 701) : lemmes 23, 24 et 25 ; 22b, 22c et 22d sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 364–365 (Shamela 21604, pages 363–364).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/417–418) ;
- al-Mawwāq (21611/659–661) ;
- Mukhtaṣar seul (11355/56).

**Fichiers :**
- `data/lecons/sal/sal-01-p38.js` v38.2 (≈ 126 Ko) ;
- inchangés : glossaire-p3.js v2.02 (aucun terme nouveau), plan-p2.js v1.18, manifeste.js v1.74, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite190\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Deux anomalies nouvelles (n° 1229 et 1230), précisées.

## Contrôles
1. **Traçabilité** : 74 fragments arabes, tous trouvés dans les pages citées (contrôle par empreintes).
2. **Attributions** :
   - 22b : Mālik, Ibn al-Qāsim et Ibn al-Mawwāz, par al-Mawwāq.
   - 22c : Mālik et at-Tafrīʿ, par al-Mawwāq.
   - 22d : Mālik et al-Bājī, par al-Mawwāq ; Ṭfā, par al-Dasūqī.
   - 23 : Ibn Rushd et Mālik, par al-Ḥaṭṭāb ; al-Lakhmī et Abū l-Ḥasan, par al-Dasūqī ; Ibn Sirāj et Ibn Ḥabīb, par al-Mawwāq ; ʿAj, par al-ʿAdawī.
   - 24 : Ibn Rushd et la Mudawwana, par al-Mawwāq ; Sanad, par al-Kharashī.
   - 25 : at-Tawḍīḥ, par al-Ḥaṭṭāb ; Ibn al-Qāsim et Saḥnūn, par al-Mawwāq ; Ibn ʿĀshir, par al-Dasūqī.
3. **Statuts** :
   - **rājiḥ** : 23, la reprise dans le temps (Abū l-Ḥasan : « وَهُوَ الرَّاجِحُ »).
   - **Muʿtamad** : confirmé pour les 6 fiches. Il s'écarte du texte de Khalīl en 23 (« وَالْمُعْتَمَدُ الْإِعَادَةُ بِوَقْتٍ ») et du premier avis en 25 (« وَهُوَ ضَعِيفٌ ») ; la règle pratique le dit dans les deux cas. En 22d, l'exception de l'âge et du mérite reste ouverte (deux avis préférés, al-Dasūqī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 24 (les mots « أَعَادَ بِوَقْتٍ » nécessaires au sens).
   - **Hukm** : `mandub` en 22b, 22c et 24 ; `makruh` en 22d et 23 ; `sunna` en 25 (la prosternation d'oubli). Alerte « Qualification » dans les six fiches.
4. **Divergences notables** :
   - 22b : la rakʿa accomplie (« ق », chez al-Kharashī, contre al-Dardīr et al-ʿAdawī).
   - 22d et 23 : l'exception de l'âge, du mérite et du maître de maison.
   - 23 : refaire ou non ; le voyageur qui voulait raccourcir (ʿAj).
   - 25 : l'avis de la prosternation (al-Dardīr).
5. **Langue** : titres, titres arabes et matn repris du plan v1.18 par script (6 sur 6). « مُقِيم » n'est pas mis en terme : le glossaire le définit au sens de celui qui fait la iqāma.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1229 et 1230

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1229 | 22d | Al-Dasūqī (21604/364) : l'exception « ذَا فَضْلٍ أَوْ سِنٍّ » est suivie de « وَإِلَّا فَلَا كَرَاهَةَ », qui la contredit telle quelle. | **Précisé** par la suite de la phrase ; alerte. |
| 1230 | 23 | Mawāhib (569/701) : « وَقَالَهُ فِي الْمُدَوَّنَةِ فِي سَمَاعِ أَصْبَغَ » mêle deux ouvrages. | **Précisé** : renvoi non exploité ; alerte. |

Total : 1 230 ; prochain n° = 1231. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p38.js : OK.
- `verif.js` (glossaires et p38) : 18 fiches, 1 746 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 328 | B 1 328 | C 1 328 | D 1 328.
  - Unité 190 (24 questions) : 6 par position ; première réponse : A (la dernière de l'unité 189 était C) ; aucune position répétée, jonctions comprises ; dernière réponse : B.
  - Chaque fiche a une mise en situation. Les 24 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 288 fiches de règles, erreurs 0, anomalies 0 ; rendu des 36 fiches sal-01-15 faites : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
6 fiches `verifie`.

## Suite
Prochaine unité : 191 = fiches sal-01-15-26, -26b, -27, -27b, -28 et -28b (la reprise de celui qui a prié en entier et de son suiveur, le temps de cette reprise, raccourcir après l'intention de prier en entier, et l'inverse). Sources : Mawāhib t. 2, p. 151–152 (Shamela 569/701–702) ; al-Dardīr / al-Dasūqī t. 1, p. 365–366 (Shamela 21604/364–365) ; al-Kharashī 91/418–419 ; al-Mawwāq 21611/660–662. `sal-01-p38.js` atteindra ≈ 165 Ko : ouvrir `sal-01-p39.js` à l'unité 192.

## ÉTAT DU PROJET — 2026-12-23 (fin de l'unité 190)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -14 ✓ | sal-01-15 : fiches 01 à 25 ✓ (73 segments)
Données : plan-p2.js v1.18 | manifeste.js v1.74 | glossaire-p3.js v2.02 | sal-01-p38.js v38.2 (≈ 126 Ko)
Quiz : A 1 328 | B 1 328 | C 1 328 | D 1 328 ; dernière réponse : B
Anomalies : 1 230 ; prochain n° = 1231 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 191 = sal-01-15-26 à -28b, Mawāhib t. 2, p. 151–152 ; al-Dardīr t. 1, p. 365–366
Textes attendus : aucun (lecture sur Shamela)
```
