# Rapport de vérification — unité 234 (2026-12-24) : les funérailles (lavage et prière, comment laver, le conjoint lave en premier)

**Unité :** fiches sal-01-21-01, -01b, -02, -03, -04, -05, -05b, -06 (8 fiches), dans une nouvelle partie, `sal-01-p47.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 207–211 (Shamela 569, pages 757–761). Les segments 01b et 05b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 407–409 (Shamela 21604, pages 406–408).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/467–469) ;
- al-Mawwāq (21611/746–750) ;
- ʿUlaysh (21614/467–469) ;
- at-Tawḍīḥ (14442/623, 626, 628).

**Fichiers :**
- `data/lecons/sal/sal-01-p47.js` v47.0 (nouveau) ;
- `data/manifeste.js` v1.84 (ajout de `sal-01-p47.js`) ;
- `data/glossaire-p3.js` v2.33 (6 termes : « كَفَن », « دَفْن », « عَصَبَة », « نِكَاحٌ فَاسِدٌ », « رَقِيق », « عَيْب ») ;
- inchangés : plan-p3.js v1.6, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite234\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les quatre anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : les fragments arabes des fiches ont été cherchés, sans voyelles ni espaces, dans les pages des six ouvrages ; tous sont trouvés, et le livre annoncé est le bon, sauf « لَا يَجُوزُ » (n° 1367) et « ابْنُ رَاشِدٍ » pour ʿUlaysh (n° 1365), lectures proposées.
2. **Attributions** : 01, l'obligation du lavage déclarée répandue par Ibn Rāshid, non Ibn Rushd (n° 1365).
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches. En 01, al-Dardīr et al-Dasūqī jugent l'obligation plus forte. En 03 et 05, al-Dasūqī : « وَهُوَ الْمُعْتَمَدُ » pour Ibn al-Qāsim.
   - **Mashhūr** : 01, les deux avis, déclarés répandus par des savants différents ; 02 ; 06.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 01 (l'obligation du lavage plus forte ; pas de choix net pour la prière) ; 04 ; 05.
   - **Hukm** : `fard` (01, 01b, 02), `mandub` (03 à 06), d'après al-ʿAdawī.
4. **Divergences notables** :
   - 01b : ni lavage ni ablution sèche possibles : on prie (al-Dasūqī) ; on ne prie pas (la plupart des maîtres d'al-Ujhūrī).
   - 02 : ablutions du défunt : chaque membre une fois (al-Dardīr) ou trois (al-Bājī, al-Dasūqī).
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire, sauf « بِنَاء » (05b), que le glossaire définit pour la prière.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. La fiche 05 (esclavage) est écrite au passé.

## Anomalies n° 1365 à 1368

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1365 | 01 | ʿUlaysh (21614/467) : « وَشَهَّرَهُ ابْنُ رُشْدٍ ». | **Corrigé** d'après al-Kharashī et al-Dasūqī : « ابْنُ رَاشِدٍ ». |
| 1366 | 01 | Mawāhib (569/758) annonce deux avis d'al-Fākihānī et n'en cite qu'un. | **Précisé** : citation coupée ; les deux avis sont connus par les autres textes. |
| 1367 | 02 | ʿUlaysh (21614/468) : « فَعَلَى الْأَوَّلِ يَجُوزُ وَيَجُوزُ عَلَى الثَّانِي ». | **Corrigé** d'après al-Dasūqī : « لَا يَجُوزُ » pour le premier. |
| 1368 | 04 | Al-Dasūqī (21604/407) : « وَصَارَ الْأَمْرُ لِلنَّجْمِ ». | **Corrigé** d'après Mawāhib et ʿUlaysh : « لِلتَّيَمُّمِ ». |

Total : 1 368 ; prochain n° = 1369. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p47.js, manifeste.js, glossaire-p3.js : OK.
- `verif.js` : 1 855 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 589 | B 1 589 | C 1 589 | D 1 589.
  - Unité 234 (32 questions) : 8 par position ; première réponse : A (la dernière de l'unité 231 était D) ; aucune position répétée de suite ; dernière réponse : C.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 537 fiches, erreurs 0, anomalies 0 ; rendu des 8 fiches de l'unité : termes coupés 0, quiz en échec 0, erreurs JS 0. La nouvelle partie est bien chargée par le manifeste.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 235 = sal-01-21-06b, -07, -07b, -08, -09, -09b, -10 et -11 (8 fiches : fin des règles du conjoint, puis la famille, l'étranger, la proche parente). Sources : Mawāhib t. 2, p. 211–212 (Shamela 569/761–762) ; al-Dardīr / al-Dasūqī t. 1, p. 408–410 (Shamela 21604/407–409) ; al-Kharashī 91/469–470 ; al-Mawwāq à partir de 21611/750 ; ʿUlaysh 21614/470–471 ; at-Tawḍīḥ autour de 14442/631. À la suite dans `sal-01-p47.js`.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 234)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 06 ✓ (8 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.84 | glossaire-p3.js v2.33 | sal-01-p47.js v47.0
Quiz : A 1 589 | B 1 589 | C 1 589 | D 1 589 ; dernière réponse : C
Anomalies : 1 368 ; prochain n° = 1369 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 235 = sal-01-21-06b à -11 (8 fiches), Mawāhib t. 2, p. 211–212 ; al-Dardīr t. 1, p. 408–410
Textes attendus : aucun (lecture sur Shamela)
```
