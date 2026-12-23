# Rapport de vérification — unité 189 (2026-12-23) : sal-01-15-20 à -22 (l'intention d'entrer chez soi, les quatre jours pleins, en cours de voyage, l'armée, l'usage, le séjour sans intention)

**Unité :** fiches sal-01-15-20, -21, -21b, -21c, -21d et -22, à la suite dans `sal-01-p38.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 149–151 (Shamela 569, pages 699–701) : lemmes 20, 21 et 22 ; 21b, 21c et 21d sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 363–364 (Shamela 21604, pages 362–363).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/416–417) ;
- al-Mawwāq (21611/656–659) ;
- Mukhtaṣar seul (11355/56).

**Fichiers :**
- `data/lecons/sal/sal-01-p38.js` v38.1 (≈ 88 Ko) ;
- `data/glossaire-p3.js` v2.02, avec 6 termes ;
- inchangés : plan-p2.js v1.18, manifeste.js v1.74, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite189\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Trois anomalies nouvelles (n° 1226 à 1228), corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 85 fragments arabes, tous trouvés dans les pages citées (contrôle par empreintes).
2. **Attributions** :
   - 20 : Ibn al-Mawwāz, par al-Mawwāq ; Saḥnūn, par at-Tawḍīḥ cité par al-Dasūqī.
   - 21 : Ibn al-Qāsim, Saḥnūn et ʿAbd al-Malik, par Zarrūq cité par al-Ḥaṭṭāb ; Ibn Nāfiʿ, par al-Kharashī ; Mālik, par al-Mawwāq ; Ibn Ḥabīb et Ibn Nājī (farʿ), par al-Ḥaṭṭāb.
   - 21b : Ibn al-Ḥājib et Saḥnūn, par al-Mawwāq ; Ibn Yūnus, par al-Dasūqī.
   - 21c : Mālik et Ibn Ḥabīb, par al-Mawwāq ; al-Lakhmī, par al-ʿAdawī ; Ibn Farḥūn, par al-Dasūqī.
   - 21d : Ibn al-Ḥājib, par al-Mawwāq.
   - 22 : al-Bājī et Ibn Ḥabīb, par al-Mawwāq ; Mālik (al-Lakhmī, al-Mabsūṭ), Ibn ʿArafa, Ibn Nājī et Sanad, par al-Ḥaṭṭāb ; Ibn Sirāj, par al-Dasūqī.
3. **Statuts** :
   - **rājiḥ** : 21b (Ibn al-Ḥājib : « عَلَى الْأَصَحِّ »), comme en fiche 05.
   - **Muʿtamad** : confirmé pour les 6 fiches ; en 22, al-Dasūqī s'écarte de Khalīl au terme du voyage (« لَا يُسَلَّمُ »), et la règle pratique le dit.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 20 (critique du mot « met fin »), 21 (le jour du départ), 22 (conciliation).
   - **Hukm** : `sunna` (le raccourcissement), nature `autre`. Alerte « Qualification » dans les six fiches.
4. **Divergences notables** :
   - 20 : d'où compter la distance (al-Kharashī contre al-Dardīr et al-ʿAdawī).
   - 21 : les vingt prières (« ق », chez al-Kharashī).
   - 21b : ce que vise « وَلَوْ بِخِلَالِهِ ».
   - 22 : le doute au terme du voyage ; la variante « وَإِنْ بِآخِرِ سَفَرِهِ ».
5. **Langue** : titres, titres arabes et matn repris du plan v1.18 par script (6 sur 6).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. Les exemples de jours (21) ont été recomptés, en jours et en prières.

## Anomalies n° 1226 à 1228

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1226 | 20 | Mawāhib (569/699) : l'énoncé des quatre cas se contredit (« يَقْصُرُ قَبْلَهُ وَبَعْدَهُ إنْ كَانَ قَبْلَهُ مَسَافَةُ الْقَصْرِ وَبَعْدَهُ دُونَهَا »). | **Précisé** d'après al-Kharashī et al-Dasūqī ; alerte. |
| 1227 | 21 | Mawāhib (569/699–700) : « الْيَوْمِ الرَّابِعِ » dans l'exemple d'at-Tawḍīḥ. | **Corrigé** : « الْيَوْمِ الْخَامِسِ » (al-Kharashī, qui cite le même passage ; al-Dardīr ; compte des prières) ; alerte. |
| 1228 | 21c | Al-Mawwāq (21611/657) : « وَإِذَا كَانَ بِدَارِ الْحَرْبِ أَتَمَّ » contredit la phrase précédente de Mālik. | **Précisé** : passage non exploité ; alerte. |

Total : 1 228 ; prochain n° = 1229. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p38.js, glossaire-p3.js : OK.
- `verif.js` (glossaires et p38) : 12 fiches, 1 746 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 322 | B 1 322 | C 1 322 | D 1 322.
  - Unité 189 (24 questions) : 6 par position ; première réponse : C (la dernière de l'unité 188 était B) ; aucune position répétée, jonctions comprises ; dernière réponse : C.
  - Chaque fiche a une mise en situation. Les 24 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 282 fiches de règles, erreurs 0, anomalies 0 ; rendu des 30 fiches sal-01-15 faites : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
6 fiches `verifie`.

## Suite
Prochaine unité : 190 = fiches sal-01-15-22b, -22c, -22d, -23, -24 et -25 (l'intention de rester prise pendant ou après la prière, résident et voyageur l'un derrière l'autre, le voyageur qui prie en entier), à la suite dans `sal-01-p38.js`. Sources : Mawāhib t. 2, p. 151 (Shamela 569/701) ; al-Dardīr / al-Dasūqī t. 1, p. 364–365 (Shamela 21604/363–364) ; al-Kharashī 91/417–418 ; al-Mawwāq 21611/659 et suivantes.

## ÉTAT DU PROJET — 2026-12-23 (fin de l'unité 189)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -14 ✓ | sal-01-15 : fiches 01 à 22 ✓ (73 segments)
Données : plan-p2.js v1.18 | manifeste.js v1.74 | glossaire-p3.js v2.02 | sal-01-p38.js v38.1 (≈ 88 Ko)
Quiz : A 1 322 | B 1 322 | C 1 322 | D 1 322 ; dernière réponse : C
Anomalies : 1 228 ; prochain n° = 1229 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 190 = sal-01-15-22b à -25, Mawāhib t. 2, p. 151 ; al-Dardīr t. 1, p. 364–365
Textes attendus : aucun (lecture sur Shamela)
```
