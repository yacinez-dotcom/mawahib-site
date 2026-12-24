# Rapport de vérification — unité 241 (2026-12-24) : les funérailles (les gestes du lavage)

**Unité :** fiches sal-01-21-40b, -41, -42, -42b, -43, -43b, -44, -45 (8 fiches), à la suite dans `sal-01-p48.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 222–223 (Shamela 569, pages 772–773). Les segments 40b, 42b et 43b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 415–416 (Shamela 21604, pages 414–415).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/478–479) ;
- al-Mawwāq (21611/766–768) ;
- ʿUlaysh (21614/482–483) ;
- at-Tawḍīḥ (14442/625–626).

**Fichiers :**
- `data/lecons/sal/sal-01-p48.js` v48.3 (≈ 170 Ko, désormais figé) ;
- `data/glossaire-p3.js` v2.40 (2 termes : « كَافُور », « تَوْضِئَة ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.85, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite241\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les quatre anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : les fragments arabes ont été cherchés, sans voyelles, dans les pages des ouvrages ; tous sont trouvés, et le livre annoncé est le bon, sauf les lectures proposées (n° 1403 à 1406). La citation d'al-Dardīr en 40b est à cheval sur deux pages (21604/414–415) et a été vérifiée à l'œil.
2. **Attributions** : 42b, l'interdiction est d'Ibn Ḥabīb, et c'est al-Lakhmī qui la juge meilleure ; 43, l'avis de refaire les ablutions est d'Ashhab, Saḥnūn le refuse.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches (al-Dardīr).
   - **Mashhūr** : 43 (faire les ablutions du défunt : Ibn Bashīr, at-Tawḍīḥ).
   - **Rājiḥ** : 43 (ne pas les répéter : al-Kharashī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun ; en 43, il cite les deux avis « sans préférence ».
   - **Hukm** : `wajib` (40b, premier des deux avis rappelés), `mandub` (41, 42, 43, 43b, 44, 45), `mubah` (42b, en cas de nécessité).
4. **Divergences notables** :
   - 42b : toucher sans tissu en cas de nécessité, permis (la Mudawwana) ou interdit (Ibn Ḥabīb, al-Lakhmī).
   - 43 : répéter ou non les ablutions.
   - 45 : rincer ou non après le camphre.
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire, sauf « عَصْر » et « خِرْقَة » (autre emploi) ; « إِفْضَاء », « مُعِين » et « غَاسِل » sont définis dans les fiches seulement.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. Vocabulaire sobre pour le lavage de l'intimité. Deux remarques qui ne viennent pas du texte (les gants en 42b, les photos en 44) sont signalées comme nôtres dans les alertes.

## Anomalies n° 1403 à 1406

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1403 | 43 | Al-Dasūqī (21604/415) : « لِئَلَّا يَقْطَعَ التَّكْرَارَ ». | **Corrigé** d'après al-Ḥaṭṭāb et at-Tawḍīḥ : « لِئَلَّا يَقَعَ التَّكْرَارُ ». |
| 1404 | 43b | Al-Mawwāq (21611/768) : « وَأَمَّا رَأْسُهُ لِمَضْمَضَةٍ ». | **Corrigé** d'après al-Dardīr et ʿUlaysh : « وَإِمَالَةُ رَأْسِهِ ». |
| 1405 | 43b | ʿUlaysh (21614/483) : « الْمَضْمَضَةُ » dans le commentaire. | **Corrigé** d'après son matn : « لِمَضْمَضَةٍ ». |
| 1406 | 44 | Al-Dardīr (21604/415) : « غَيْرِ مُعَيَّنٍ ». | **Corrigé** d'après Mawāhib et la vocalisation donnée par ʿUlaysh : « مُعِينٍ ». |

Total : 1 406 ; prochain n° = 1407. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p48.js, glossaire-p3.js : OK.
- `verif.js` : 1 874 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 645 | B 1 645 | C 1 645 | D 1 645.
  - Unité 241 (32 questions) : 8 par position ; première réponse : A (la dernière de l'unité 240 était D) ; aucune position répétée de suite ; dernière réponse : A.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 593 fiches, erreurs 0, anomalies 0 ; rendu des 64 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 242 = sal-01-21-46, -46b, -47, -47b et suite (8 fiches : sécher, se laver après, le linceul). Sources : Mawāhib t. 2, p. 223–225 (Shamela 569/773–775) ; al-Dardīr / al-Dasūqī t. 1, p. 416–417 et suite (Shamela 21604/415 et suite) ; al-Kharashī 91/479 et suite ; al-Mawwāq 21611/768 et suite ; ʿUlaysh 21614/483 et suite ; at-Tawḍīḥ 14442/628–629, 634–642. Nouveau fichier `sal-01-p49.js`, à inscrire au manifeste.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 241)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 45 ✓ (64 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.85 | glossaire-p3.js v2.40 | sal-01-p48.js v48.3 (figé)
Quiz : A 1 645 | B 1 645 | C 1 645 | D 1 645 ; dernière réponse : A
Anomalies : 1 406 ; prochain n° = 1407 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 242 = sal-01-21-46 et suite (8 fiches), Mawāhib t. 2, p. 223 et suite ; al-Dardīr t. 1, p. 416 et suite
Textes attendus : aucun (lecture sur Shamela)
```
