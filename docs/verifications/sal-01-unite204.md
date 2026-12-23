# Rapport de vérification — unité 204 (2026-12-24) : sal-01-16-28b à -31 (la prière du vendredi : les sourates, qui assiste, le ẓuhr ce jour-là, l'autorisation du gouvernant)

**Unité :** fiches sal-01-16-28b, -28c, -29, -29b, -30, -30b et -31, à la suite dans `sal-01-p41.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 172–174 (Shamela 569, pages 722–724) : lemmes 29, 30 et 31 ; 28b, 28c, 29b et 30b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 383–384 (Shamela 21604, pages 382–383).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/435, 437–439) ;
- al-Mawwāq (21611/689–692) ;
- ʿUlaysh (21614/428–431) ;
- at-Tawḍīḥ (14442/547).

**Fichiers :**
- `data/lecons/sal/sal-01-p41.js` v41.3 (≈ 163 Ko, figé) ;
- `data/glossaire-p3.js` v2.14, avec 3 termes (مُكَاتَب, مُدَبَّر, إِذْنُ الْإِمَامِ) ;
- inchangés : plan-p2.js v1.19, manifeste.js v1.77, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite204\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Quatre anomalies nouvelles (n° 1273 à 1276) : deux corrigées, une précisée, une non résolue. Une alerte de plus déclencherait l'audit.

## Contrôles
1. **Traçabilité** : 56 fragments arabes. 54 retrouvés au premier passage ; un était composé de deux morceaux du commentaire et a été remplacé par une citation exacte ; un (variante d'al-Kharashī) se trouve à la page 91/435, ajoutée à la fiche. Ce contrôle porte sur les citations ; les paraphrases ont été relues sur les pages.
2. **Attributions** :
   - 28b : Ibn al-Qāsim, al-Bājī et Mālik, par al-Mawwāq ; Sanad, par al-ʿAdawī ; Muṣṭafā ar-Rammāṣī, par al-Dasūqī.
   - 28c : Mālik, par al-Mawwāq ; ʿAbd al-Bāqī, ar-Rammāṣī et al-Bunānī, par al-Dasūqī.
   - 29 : at-Tawḍīḥ, par al-Ḥaṭṭāb ; Ibn Shās et Ibn ʿArafa, par al-Mawwāq.
   - 29b : Ibn al-Qāsim, Ashhab, ʿAbd al-Malik, Ibn Nāfiʿ et al-Māzarī, par al-Dasūqī ; Ibn ʿArafa et Ibn Rushd, par al-Mawwāq.
   - 30 : Ibn Rushd, Ibn Nājī, Ibn Nāfiʿ, Ashhab, Aṣbagh, Ibn al-Qāsim et Ibn Wahb, par al-Ḥaṭṭāb.
   - 30b : Mālik, al-Lubāb et Yaḥyā ibn ʿUmar, par al-Mawwāq.
   - 31 : at-Tawḍīḥ et Sanad, par al-Ḥaṭṭāb ; Ibn Ghāzī, Abū Zayd al-Fāsī, al-Misnāwī et al-Bunānī, par al-Dasūqī.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour six fiches ; **non tranché** en 31 (al-Dasūqī rapporte deux voies). L'alerte n'est pas bloquante : la conduite à tenir est la même dans les deux cas.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 29, 30b et 31.
   - **Hukm** : `mandub` pour 28b, 28c, 29 et 30b ; `wajib` pour 29b ; `makruh` pour 30 ; `haram` pour 31.
4. **Divergences notables** :
   - 28b : trois sourates au choix, ou al-Ghâchiya seule.
   - 30b : l'autorisation du gouvernant, condition ou non.
   - 31 : validité de la prière tenue malgré un refus dangereux.
5. **Langue** : titres, titres arabes et matn repris du plan v1.19 par script (7 sur 7).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1273 à 1276

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1273 | 28b | Al-ʿAdawī (91/437) attribue à la Mudawwana « الِاقْتِصَارَ عَلَى سَبِّحْ ». | **Corrigé** d'après al-Mawwāq, al-Dasūqī et ʿUlaysh : al-Ghâchiya. |
| 1274 | 30 | Mawāhib (569/723) : noms douteux « عُبَيْدِ اللَّهِ الشَّعْبِيِّ » et « جَبَلُ بْنُ حَمُّودٍ ». | **Non résolu**, non bloquant (passage non utilisé) ; alerte en attente. |
| 1275 | 31 | Mawāhib (569/724) : « جَازَ فِيمَا إذَا أَمِنُوا » ; lire sans doute « جَارٍ ». | **Précisé** : lecture proposée ; sens confirmé par al-Dasūqī et al-Kharashī (91/439). |
| 1276 | 31 | Al-Dardīr (21604/383) : « وَضَبَطَهُ الْمُصَنِّفُ ». | **Corrigé** d'après ʿUlaysh (21614/431) : c'est Ibn Ghāzī qui vocalise ainsi. |

Total : 1 276 ; prochain n° = 1277. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1274.

## Contrôles techniques
- `node --check` : sal-01-p41.js, glossaire-p3.js : OK.
- `verif.js` (glossaires et p41) : 30 fiches, 1 788 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 419 | B 1 419 | C 1 419 | D 1 419.
  - Unité 204 (28 questions) : 7 par position ; première réponse : A (la dernière de l'unité 203 était D) ; aucune position répétée, jonctions comprises ; dernière réponse : D.
  - Chaque fiche a une mise en situation. Les 28 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 377 fiches de règles, erreurs 0, anomalies 0 ; rendu des 52 fiches sal-01-16 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 205 = fiches sal-01-16-32 et suivantes (le lavage du vendredi et la suite), dans un nouveau `sal-01-p42.js` (manifeste v1.78). Sources : Mawāhib t. 2, p. 174 et suivantes (Shamela 569/724 et suivantes) ; al-Dardīr / al-Dasūqī t. 1, p. 384 et suivantes (Shamela 21604/383 et suivantes) ; al-Kharashī 91/439 ; al-Mawwāq 21611/692 ; ʿUlaysh 21614/431.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 204)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -15 ✓ | sal-01-16 : fiches 01 à 31 ✓ (52 sur 96)
Données : plan-p2.js v1.19 | manifeste.js v1.77 | glossaire-p3.js v2.14 | sal-01-p41.js v41.3 (≈ 163 Ko, figé)
Quiz : A 1 419 | B 1 419 | C 1 419 | D 1 419 ; dernière réponse : D
Anomalies : 1 276 ; prochain n° = 1277 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1274)
Prochaine unité : 205 = sal-01-16-32 et suivantes, Mawāhib t. 2, p. 174 et suivantes
Textes attendus : aucun (lecture sur Shamela)
```
