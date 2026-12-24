# Rapport de vérification — unité 225 (2026-12-24) : la prière de l'éclipse (soleil et lune)

**Unité :** fiches sal-01-19-01, -02, -03, -03b, -04, -04b, -05, -06 (8 fiches), à la suite dans `sal-01-p45.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 199–201 (Shamela 569, pages 749–751) : lemmes 01 à 06 ; 03b et 04b sont absents du « ص ». La page 753 (t. 2, p. 203) a servi pour la fiche 04.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 401–403 (Shamela 21604, pages 400–402).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/459–461) ;
- al-Mawwāq (21611/731–734) ;
- ʿUlaysh (21614/457–459) ;
- at-Tawḍīḥ (14442/588–592) ;
- al-Dhakhīra (1717/808–812).

**Fichiers :**
- `data/lecons/sal/sal-01-p45.js` v45.4 (≈ 162 Ko) ;
- `data/glossaire-p3.js` v2.30, avec 1 terme (اِنْجِلَاء) ;
- inchangés : plan-p3.js v1.2, manifeste.js v1.82, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite225\` sur le PC. Rapports des unités 221 à 225 non enregistrés dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les cinq anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 49 fragments arabes contrôlés par empreintes, livre par livre.
   - 46 retrouvés dans les livres de l'unité ; 1 retrouvé dans at-Tawḍīḥ (14442/589).
   - 2 collés à un autre mot dans le texte en ligne ; confirmés à la lecture (21611/733 ; 21604/401).
2. **Attributions** : corrections à la relecture :
   - 02 : l'avis d'Ibn al-Mundhir (éclipse entière) et l'ajout d'al-Jazūlī (ou la plus grande partie) sont distingués ;
   - 03 : l'avis contraire sur l'annonce « aṣ-ṣalāt jāmiʿa » est ajouté.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches. En 04, il **ne suit pas** la lecture d'al-Ḥaṭṭāb : l'éclipse de lune est une recommandation, non une sunna (al-Dasūqī).
   - **Mashhūr** : 01, sunna pour chacun ; 03, à voix basse ; 05, chacun seul, chez soi. En 04, les deux avis ont été dits répandus ; la fiche le dit.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 01, sens de « وَإِنْ » ; 02, on prie dès que l'éclipse est visible pour les gens.
   - **Hukm** : `sunna` pour 01, 02, 03 et 03b ; `mandub` pour 04, 04b et 06 ; `makruh` pour 05 (se réunir).
4. **Divergences notables** :
   - 01 : le voyageur pressé : dispensé seulement pour une raison importante (al-Dardīr, al-ʿAdawī, ʿUlaysh), ou dans tous les cas (al-Dasūqī, qui le dit retenu).
   - 03 : réciter à voix haute, autre transmission de Mālik, choisie par al-Lakhmī.
   - 05 : Ashhab et al-Lakhmī admettent le groupe pour la lune.
5. **Langue** : titres, titres arabes et matn repris du plan par script (8 sur 8) ; termes identiques au glossaire (0 écart).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1333 à 1337

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1333 | 06 | Auteur de l'avis qui laisse le choix du plein air : Ibn Ḥabīb (569/751), Ibn Wahb (14442/588), Aṣbagh (1717/809). | **Précisé** : Ibn Ḥabīb, avec al-Kharashī (91/461) ; les autres noms sont signalés dans la fiche. |
| 1334 | 04 | Mawāhib (569/753), citant al-Dhakhīra : « افْتِقَارُهَا إلَى نِيَّةٍ تَخُصُّهَا ». | **Corrigé** : une négation manque ; al-Dhakhīra (1717/811–812) : « عَدَمُ افْتِقَارِهَا ». |
| 1335 | 04b | Al-Mawwāq (21611/733–734), citant la Mudawwana : « وَلَا يَجْهَرُونَ ». | **Corrigé** : al-Dhakhīra (1717/811), même citation : « وَلَا يَجْتَمِعُونَ ». |
| 1336 | 03 | ʿUlaysh (21614/458) : « نَقْلٌ نَهَارِيٌّ ». | **Corrigé** : « نَفْلٌ » ; passage parallèle, 21614/459. |
| 1337 | 04 | Al-Kharashī (91/460) : « لَوْ خَسَفَ نَهَارًا ». | **Corrigé** : « نَهَارًا » de trop, d'après Mawāhib (569/753) et al-Dhakhīra (1717/812). |

Total : 1 337 ; prochain n° = 1338. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p45.js, glossaire-p3.js : OK.
- `verif.js` : p45 (32 fiches, synthèse comprise), 1 841 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 550 | B 1 550 | C 1 550 | D 1 550.
  - Unité 225 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 223 était A) ; aucune position répétée ; dernière réponse : D.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 502 fiches de règles, erreurs 0, anomalies 0 ; rendu des 8 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 226 = sal-01-19-07 à -14 (8 fiches : récitation, longueur, temps, retardataire, éclipse qui finit). Sources : Mawāhib t. 2, p. 201–204 (Shamela 569/751–754) ; al-Dardīr / al-Dasūqī t. 1, p. 403–404 (Shamela 21604/402–403) ; al-Kharashī 91/461–462 ; al-Mawwāq 21611/735–739 ; ʿUlaysh 21614/459–461 ; at-Tawḍīḥ 14442/589–590 ; al-Dhakhīra 1717/808–812. Dans une nouvelle partie `sal-01-p46.js` (manifeste à mettre à jour) : `sal-01-p45.js` est figé à ≈ 162 Ko. Puis unité 227 : -15, synthèse du faṣl et audit.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 225)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -18 ✓ | sal-01-19 : 01 à 06 ✓ (8 fiches sur 17)
Données : plan-p3.js v1.2 | manifeste.js v1.82 | glossaire-p3.js v2.30 | sal-01-p45.js v45.4 (≈ 162 Ko, figé)
Quiz : A 1 550 | B 1 550 | C 1 550 | D 1 550 ; dernière réponse : D
Anomalies : 1 337 ; prochain n° = 1338 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 226 = sal-01-19-07 à -14 (8 fiches), Mawāhib t. 2, p. 201–204 ; nouvelle partie sal-01-p46.js
Textes attendus : aucun (lecture sur Shamela)
```
