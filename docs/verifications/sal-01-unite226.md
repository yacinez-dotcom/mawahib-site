# Rapport de vérification — unité 226 (2026-12-24) : la prière de l'éclipse (récitation, longueur, temps, retardataire, fin)

**Unité :** fiches sal-01-19-07 à -14 (8 fiches), dans la nouvelle partie `sal-01-p46.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 201–204 (Shamela 569, pages 751–754).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 403–404 (Shamela 21604, pages 402–403).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/461–462) ;
- al-Mawwāq (21611/735–739) ;
- ʿUlaysh (21614/459–461) ;
- at-Tawḍīḥ (14442/589–590) ;
- al-Dhakhīra (1717/808–811).

**Fichiers :**
- `data/lecons/sal/sal-01-p46.js` v46.0 (≈ 44 Ko), nouveau ;
- `data/manifeste.js` v1.83 (une ligne ajoutée) ;
- inchangés : plan-p3.js v1.2, glossaire-p3.js v2.30 (aucun terme nouveau), le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite226\` sur le PC. Rapports des unités 221 à 226 non enregistrés dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Il est prévu à la fin du faṣl (unité 227).

## Contrôles
1. **Traçabilité** : 51 fragments arabes contrôlés par empreintes, livre par livre.
   - 47 retrouvés dans les livres de l'unité.
   - 2 confirmés à la lecture dans at-Tawḍīḥ (14442/590) : « وأي سورة قرأ… », « فقد أدرك تلك الركعة ».
   - 1 coupé par les parenthèses du matn (21604/402) et 1 à cheval sur deux pages (21604/402–403) ; confirmés à la lecture.
2. **Corrections à la relecture** :
   - 07 : ajout du désaccord d'Aṣbagh et d'Ashhab sur la récitation derrière l'imam ;
   - 08 : la transmission d'Ibn ʿAbd al-Ḥakam était donnée au nom de Mālik, que le passage ne nomme pas ; l'avis répandu (at-Tawḍīḥ) est ajouté ;
   - 09, 10 : al-Ḥaṭṭāb ne déclare pas de préférence sur l'oubli d'allonger ; la fiche le dit ;
   - 10 : « dernier tashahhud » ramené à « tashahhud ».
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches par al-Dardīr. En 09 et 10, il **ne suit pas** l'avis que cite al-Ḥaṭṭāb : allonger est une recommandation, et l'oubli ne demande pas de prosternation (al-ʿAdawī).
   - **Mashhūr** : 07, redire la Fātiḥa ; 08, exhortation sans sermon ; 10, allonger la prosternation.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 12, la première inclinaison n'est pas obligatoire ; 14, on n'interrompt pas la prière.
   - **Hukm** : `mandub` pour 07 à 10 ; `sunna` pour 11 et 14 (statut de la prière) ; `fard` pour 12 ; `haram` pour 13 (« يُمْنَعُ فِيمَا يَظْهَرُ »).
4. **Divergences notables** :
   - 07 : ces sourates mêmes, ou leur longueur : al-Dasūqī donne les deux réponses.
   - 09, 10 : sunna (Sanad, Zarrūq, al-Kharashī) ou recommandation (ʿAbd al-Wahhāb, al-Dardīr, al-ʿAdawī).
   - 11 : deux autres transmissions de Mālik sur l'heure ; al-Lakhmī : à toute heure permise.
   - 14 : Saḥnūn et Aṣbagh, sans préférence.
5. **Langue** : titres, titres arabes et matn repris du plan par script (8 sur 8) ; termes identiques au glossaire (0 écart).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1338 à 1340

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1338 | 12 | Mawāhib (569/753) : « التَّصْرِيحُ بِأَنَّهُ مَسْبُوقٌ ». | **Corrigé** : « مَسْنُونٌ », mot de Sanad cité sur la même page. |
| 1339 | 12 | Mawāhib (569/753), citant at-Tawḍīḥ : « فَقَدْ أَدْرَكَ الرَّكْعَةَ الثَّانِيَةَ ». | **Corrigé** : at-Tawḍīḥ (14442/590) : « فقد أدرك تلك الركعة ». |
| 1340 | 12 | Al-Dasūqī (21604/402–403) : « قَضَى الرَّكْعَةَ الْأُولَى بِقِيَامِهَا فَقَطْ ». | **Corrigé** : « بِقِيَامَيْهَا », avec al-ʿAdawī (91/462) et la Mudawwana. |

Total : 1 340 ; prochain n° = 1341. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p46.js, manifeste.js : OK.
- `verif.js` : 1 841 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 558 | B 1 558 | C 1 558 | D 1 558.
  - Unité 226 (32 questions) : 8 par position ; première réponse : C (la dernière de l'unité 225 était D) ; aucune position répétée ; dernière réponse : C.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 510 fiches de règles, erreurs 0, anomalies 0 ; rendu des 16 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 227 = sal-01-19-15 (ordre entre l'éclipse, la fête et la demande de pluie), synthèse du faṣl et audit. Sources : Mawāhib t. 2, p. 204 (Shamela 569/754) ; al-Dardīr / al-Dasūqī t. 1, p. 404–405 (Shamela 21604/403–404) ; al-Kharashī 91/463 ; al-Mawwāq 21611/739 ; ʿUlaysh 21614/462 ; at-Tawḍīḥ 14442/591 ; al-Dhakhīra 1717/812.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 226)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -18 ✓ | sal-01-19 : 01 à 14 ✓ (16 fiches sur 17)
Données : plan-p3.js v1.2 | manifeste.js v1.83 | glossaire-p3.js v2.30 | sal-01-p46.js v46.0 (≈ 44 Ko)
Quiz : A 1 558 | B 1 558 | C 1 558 | D 1 558 ; dernière réponse : C
Anomalies : 1 340 ; prochain n° = 1341 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 227 = sal-01-19-15, synthèse et audit du faṣl
Textes attendus : aucun (lecture sur Shamela)
```
