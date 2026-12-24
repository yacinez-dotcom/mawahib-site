# Rapport de vérification — unité 222 (2026-12-24) : la prière des deux fêtes (le takbīr après les prières ; les surérogatoires autour de la prière)

**Unité :** fiches sal-01-18-27, -27b, -27c, -28, -28b, -28c, -29, -30 (8 fiches), à la suite dans `sal-01-p45.js`. Ce sont les dernières fiches de règles du faṣl sal-01-18.
**Source :** Mawāhib al-Jalīl, t. 2, p. 198–199 (Shamela 569, pages 748–749) : lemmes 27, 28, 29 et 30 ; les quatre autres segments sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 401 (Shamela 21604, page 400).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/458–459) ;
- al-Mawwāq (21611/729–730) ;
- ʿUlaysh (21614/456–457) ;
- at-Tawḍīḥ (14442/584, 587).

**Fichiers :**
- `data/lecons/sal/sal-01-p45.js` v45.2 (≈ 118 Ko) ;
- `data/glossaire-p3.js` v2.29, avec 1 terme (أَيَّامُ التَّشْرِيقِ) ;
- inchangés : plan-p3.js v1.1, manifeste.js v1.82, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite222\` sur le PC. Rapports des unités 221 et 222 non enregistrés dans le Projet, qui est plein (1 999 511 octets sur 2 000 000).

## Audit
Pas d'audit dans cette unité : 8 alertes en attente (seuil : plus de 8). L'audit de fin de faṣl se fera avec la synthèse (unité 223).

## Contrôles
1. **Traçabilité** : 48 fragments arabes contrôlés par empreintes, livre par livre.
   - 45 retrouvés dans les livres de l'unité ; 1 retrouvé dans at-Tawḍīḥ (14442/587) ; 1 est la lecture proposée au n° 1327.
   - « وَكَبَّرَ الْمُؤْتَمُّ إنْ تَرَكَهُ إمَامُهُ » : coupé par une parenthèse chez al-Dardīr ; confirmé à la lecture.
2. **Attributions** : corrections à la relecture :
   - 27 : al-Ḥaṭṭāb « remarque », et non « regrette » ;
   - 27b : une raison absente des textes supprimée ;
   - 27c : une erreur fréquente reformulée pour rester dans les textes.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Mashhūr** : 27, quinze prières (al-Kharashī) ; 27c, pas de takbīr après une surérogatoire (al-Māzarī) ; 28, on le dit si c'est récent (Ibn Nājī) ; 28c, trois takbīr (ʿIyāḍ).
   - **Rājiḥ** : 29, la formule des trois takbīr (al-Dasūqī, ʿUlaysh).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 28, la mesure de Sanad pour juger de ce qui est récent.
   - **Hukm** : `makruh` pour 27c et 30 ; `mandub` pour les autres.
4. **Divergences notables** :
   - 27 : Ibn Bashīr compte seize prières.
   - 28c et 29 : ʿUlaysh parle d'innovation pour tout ajout, mais admet la formule longue.
   - 30 : Ibn Ḥabīb traite la mosquée comme le plein air.
5. **Langue** : titres, titres arabes et matn repris du plan par script (8 sur 8) ; termes identiques au glossaire (0 écart).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1327 à 1330

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1327 | 27c | At-Tawḍīḥ (14442/587) : « أياما التشريق ولم يكبر لها اتفاقاً ». | **Précisé** : le sens demande « أيام التشريق لم يكبر لها ». |
| 1328 | 29 | Mawāhib (569/748) : « التَّكْبِيرَةُ الثَّانِيَةُ مَعْطُوفَةٌ عَلَى التَّهْلِيلَةِ ». | **Corrigé** d'après al-Kharashī : « الثَّالِثَةُ ». |
| 1329 | 30 | ʿUlaysh (21614/457) intervertit les raisons de l'avant et de l'après. | **Corrigé** d'après al-Dasūqī et al-Kharashī. |
| 1330 | 30 | Mawāhib (569/749) : « إلَّا أَنْ يَقُومَ قَبْلَ الْوَقْتِ ». | **Précisé** : lu « يَقْدَمَ », d'après « إذَا قَدِمَ » juste avant. |

Total : 1 330 ; prochain n° = 1331. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p45.js, glossaire-p3.js : OK.
- `verif.js` : p45 (23 fiches), 1 840 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 540 | B 1 540 | C 1 540 | D 1 540.
  - Unité 222 (32 questions) : 8 par position ; première réponse : A (la dernière de l'unité 221 était D) ; aucune position répétée ; dernière réponse : A.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 494 fiches de règles, erreurs 0, anomalies 0 ; rendu des 46 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`. Les 46 segments du faṣl ont leur fiche.

## Suite
Prochaine unité : 223 = fiche de synthèse sal-01-18-syn (tableau des règles, quiz) et audit de fin de faṣl (n° 1305 à 1330, alertes en attente). Puis le faṣl sal-01-19 : la prière de l'éclipse (Mawāhib t. 2, à partir de la p. 199 ; Shamela 569/749), à commencer par son plan.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 222)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -17 ✓ | sal-01-18 : 46 fiches sur 46 ✓ (synthèse à faire)
Données : plan-p3.js v1.1 | manifeste.js v1.82 | glossaire-p3.js v2.29 | sal-01-p44.js v44.4 | sal-01-p45.js v45.2 (≈ 118 Ko)
Quiz : A 1 540 | B 1 540 | C 1 540 | D 1 540 ; dernière réponse : A
Anomalies : 1 330 ; prochain n° = 1331 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 223 = synthèse sal-01-18-syn et audit de fin de faṣl ; puis sal-01-19 (prière de l'éclipse)
Textes attendus : aucun (lecture sur Shamela)
```
