# Rapport de vérification — unité 240 (2026-12-24) : les funérailles (après la mort ; ce que l'on recommande pour le lavage)

**Unité :** fiches sal-01-21-35, -35b, -36, -37, -38, -39, -39b, -40 (8 fiches), à la suite dans `sal-01-p48.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 221–223 (Shamela 569, pages 771–773). Le segment 39b est absent du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 414–416 (Shamela 21604, pages 413–415).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/476–478) ;
- al-Mawwāq (21611/764–767) ;
- ʿUlaysh (21614/481–482) ;
- at-Tawḍīḥ (14442/626, 629).

**Fichiers :**
- `data/lecons/sal/sal-01-p48.js` v48.2 (≈ 132 Ko) ;
- `data/glossaire-p3.js` v2.39 (3 termes : « سِدْر », « غَرِق », « تَجْرِيد ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.85, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite240\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Cinq des six anomalies nouvelles sont corrigées ; la n° 1397 est laissée en suspens, sans effet sur la règle.

## Contrôles
1. **Traçabilité** : les fragments arabes ont été cherchés, sans voyelles, dans les pages des ouvrages. Un seul n'était pas exact (38, al-Dardīr, un mot sauté) : la citation est corrigée. Les autres sont trouvés, et le livre annoncé est le bon, sauf les lectures proposées (n° 1397 à 1402).
2. **Attributions** : 37, l'ordre « jujubier, eau pure, camphre » est donné à Abū ʿUmar (al-Kāfī, par al-Mawwāq) ; al-ʿAdawī le prête à Ibn Ḥabīb, alors qu'al-Ḥaṭṭāb rapporte d'Ibn Ḥabīb l'ordre inverse : l'écart est signalé dans la fiche.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches (al-Dardīr).
   - **Mashhūr, rājiḥ** : aucun n'est donné dans les passages.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 35 (la bande à la mâchoire est bien connue dans l'école), 35b (on couvre après avoir retiré les vêtements, sauf la chemise).
   - **Hukm** : `mandub` (35 à 39b), `makruh` (40, refaire le lavage). En 36, attendre est obligatoire si la mort est douteuse.
4. **Divergences notables** :
   - 35 : assouplir les articulations (Khalīl, al-Dardīr ; Sanad et Ḥulūlū réservés).
   - 35b : le tissu, par-dessus les vêtements ou après les avoir retirés ; le poids sur le ventre.
   - 37 : ordre des lavages ; eau mêlée ou non.
   - 38 : dévêtir un corps abîmé par la maladie (ʿIyāḍ s'écarte des autres).
   - 40 : refaire les ablutions (Ashhab).
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire, sauf « إِيتَار » (sens précisé), « مَفْصِل » et « مُرْتَفِع », définis dans les fiches seulement.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. Ton sobre ; 36 rappelle que le médecin constate le décès et que l'on suit les délais de la loi.

## Anomalies n° 1397 à 1402

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1397 | 36 | Mawāhib (569/771), citant al-Madkhal : « أَوْ بِسِمَنِهِ ». | **Non résolu** (peut-être « بِسَكْتَةٍ », comme chez al-Dardīr), sans effet sur la règle. |
| 1398 | 36 | Mawāhib (569/772) : « حِينَ تُصِيبُ الشَّمْسُ لِلْغُرُوبِ ». | **Corrigé** d'après le sens : quand le soleil décline vers son coucher. |
| 1399 | 38 | Al-Mawwāq (21611/766) : « الْمَسْتُورِ الْعَوْرَةِ ». | **Corrigé** d'après le sens : « مَسْتُورَ الْعَوْرَةِ ». |
| 1400 | 39b | Al-Dasūqī (21604/414) : « لَا الْإِيثَارُ إذْ الْإِيثَارُ ». | **Corrigé** d'après al-Dardīr : « الْإِيتَارُ ». |
| 1401 | 39b | ʿUlaysh (21614/482) et le Mukhtaṣar numérisé (11355/72) : « وَإِيثَارُهُ ». | **Corrigé** d'après le commentaire de ʿUlaysh et al-Dardīr : « وَإِيتَارُهُ ». |
| 1402 | 40 | ʿUlaysh (21614/482) : « لِإِيعَادِ غُسْلِ الْمَيِّتِ ». | **Corrigé** d'après le sens : « لَا يُعَادُ غُسْلُ ». |

Total : 1 402 ; prochain n° = 1403. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p48.js, glossaire-p3.js : OK.
- `verif.js` : 1 872 termes, erreurs 0, doublons 0 (un doublon, « إِيتَار », retiré avant livraison).
- `quizstat.js` (tout le cours) : A 1 637 | B 1 637 | C 1 637 | D 1 637.
  - Unité 240 (32 questions) : 8 par position ; première réponse : A (la dernière de l'unité 239 était D) ; aucune position répétée de suite ; dernière réponse : D.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 585 fiches, erreurs 0, anomalies 0 ; rendu des 56 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 241 = sal-01-21-40b, -41, -42, -42b, -43, -43b et suite (8 fiches : fin des gestes du lavage, camphre, séchage). Sources : Mawāhib t. 2, p. 223 et suite (Shamela 569/773 et suite) ; al-Dardīr / al-Dasūqī t. 1, p. 415–416 et suite (Shamela 21604/414 et suite) ; al-Kharashī 91/478 et suite ; al-Mawwāq 21611/767 et suite ; ʿUlaysh 21614/482 et suite ; at-Tawḍīḥ 14442/625–626. À la suite dans `sal-01-p48.js`, qui sera ensuite figé.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 240)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 40 ✓ (56 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.85 | glossaire-p3.js v2.39 | sal-01-p48.js v48.2
Quiz : A 1 637 | B 1 637 | C 1 637 | D 1 637 ; dernière réponse : D
Anomalies : 1 402 ; prochain n° = 1403 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 241 = sal-01-21-40b et suite (8 fiches), Mawāhib t. 2, p. 223 et suite ; al-Dardīr t. 1, p. 415 et suite
Textes attendus : aucun (lecture sur Shamela)
```
