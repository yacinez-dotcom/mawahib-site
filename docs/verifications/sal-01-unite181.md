# Rapport de vérification — unité 181 (2026-12-18) : remplacement de l'imām (suite) — sal-01-14-01g à -02b

**Unité :** fiches sal-01-14-01g, -01h, -01i, -01j, -01k, -02, -02b, à la suite dans `sal-01-p36.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 135–137 (Shamela 569, pages 685–687) ; segments 01g à 01k et 02b absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 351–353 (Shamela 21604, pages 350–352).
**Témoins :** al-Kharashī et al-ʿAdawī (91/405–406) ; al-Mawwāq (21611/638–639).
**Fichiers :**
- `data/lecons/sal/sal-01-p36.js` v36.2 (≈ 139 Ko) ;
- `data/glossaire-p3.js` v1.95, avec 3 termes : رُتْبَةُ الْإِمَامَةِ, مَجْنُون, وُحْدَانًا ;
- inchangés : plan-p2.js v1.16, manifeste.js v1.72, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite181\` sur le PC (décision du 2026-12-13).

**Découpage :** l'état de l'unité 180 annonçait « 01g à 02d (8 fiches) » ; ce bloc compte en fait 9 segments. Cette unité s'arrête à 02b (7 fiches) ; 02c et 02d (la lecture du remplaçant) vont ensemble dans l'unité suivante.

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Une anomalie nouvelle (n° 1211, ci-dessous), précisée.

## Contrôles
1. **Traçabilité** : 98 fragments arabes, tous trouvés dans les pages lues :
   - Mawāhib : 569/685–688 ;
   - sharḥ et ḥāshiya : 21604/348–353 ;
   - al-Kharashī et al-ʿAdawī : 91/403–406 ;
   - al-Mawwāq : 21611/636–639 ;
   - Mukhtaṣar seul : 11355/54–55.

   Corrections faites avant livraison :
   - 01j : la citation de la Mudawwana (par al-Mawwāq) s'arrête avant « أَجْزَأَتْهُمْ », coupé par un changement de page dans Shamela ; la fin est rendue en français.
   - 01g : la citation d'al-Dasūqī sur « reculer » commence à « بِالتَّأْخِيرِ », pour la même raison.
   - 02 : une explication de quiz citait le matn d'al-Dardīr coupé par ses parenthèses ; elle cite maintenant « وَالْبَعْضُ بِالْخَلِيفَةِ ».
   - 02 : le rappel de la fāʾida d'al-Rāʿī est formulé au plus près du texte (nullité, et non interdiction de désigner).
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 01j : le remplaçant devient imam en acceptant et en agissant (Saḥnūn, retenu par al-Laqānī, par al-Dasūqī) ; par la seule désignation (certains maîtres de ʿAbd al-Ḥaqq) ; deux voies chez Ibn ʿArafa (Ibn Muḥriz ; ʿIyāḍ) ; « عَلَى الْمَنْصُوصِ مِنْ الْمَذْهَبِ » est d'Ibn Bashīr.
   - 01k : la voie d'ʿAj (imam dès qu'on le suit, même sans acte) est celle d'al-Dardīr selon al-Dasūqī ; ʿAbd al-Ḥaqq exige un acte.
   - 02 : Mālik et Ibn al-Qāsim (Mudawwana) ; Ashhab (« وَبِئْسَ فِعْلُ الثَّانِيَةِ ») ; al-Lakhmī ; Ibn Bashīr ; Aṣbagh (par al-Ḥaṭṭāb, d'après Ibn Rushd).
3. **Statuts** :
   - **mashhūr** : 02 (Ibn Bashīr, « عَلَى الْمَشْهُورِ ») ; 02b (pas de jumuʿa seul, même après une rakʿa : « وَهُوَ الْمَشْهُورُ », al-Dasūqī et al-Kharashī).
   - **qawl** : 01j (certains maîtres de ʿAbd al-Ḥaqq) ; 02 (Aṣbagh) ; 02b (avis opposé au mashhūr, sans attribution).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 7 fiches. Réserve en 01k : la nullité dès l'intention de suivre suit la voie d'ʿAj adoptée par al-Dardīr ; al-Dasūqī expose aussi celle de Saḥnūn, sans formule de muʿtamad.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun dans ces segments.
   - **Hukm** :
     - `wajib`, nature `autre` : 01g (l'intention de suivre) ;
     - `mandub`, nature `adab` : 01h ;
     - `mandub`, nature `autre` : 01i ;
     - `mubah`, nature `autre` : 01j (validité) ;
     - `haram`, nature `mubtil` : 01k (suivre ce remplaçant) ;
     - `makruh`, nature `autre` : 02 (achever seul, Ibn al-Qāsim : « فَلَا يُعْجِبُنِي ذَلِكَ ») ;
     - `wajib`, nature `shart` : 02b.
     - Alerte « Qualification » dans les fiches où le passage n'a pas de terme propre (01j, 01k, 02b) ou où il vient d'al-Kharashī (01h, 01i).
4. **Divergences notables** (mentions de « عج », de « حُلُولُو » et de « خِلَافُ » des pages 350–352 relevées) :
   - 01g : le recul, recommandé (al-Dardīr, al-Kharashī) ; Ḥulūlū laisse croire qu'il est obligatoire (par al-Kharashī).
   - 01i : la distance (al-Dardīr : celle qu'on parcourt pour un vide dans le rang ; al-Dasūqī et al-Kharashī : deux rangs).
   - 01j : le moment où le remplaçant devient imam.
   - 01k : intention seule ou acte nécessaire pour la nullité.
   - 02 : le second groupe (« بِئْسَ », « أَسَاءَتْ », « فِعْلًا حَرَامًا »).
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan (7 sur 7).
   - Termes : 3 nouveaux. Repris du glossaire tels quels : مُؤْتَمّ, نِيَّة, عَجْز, اسْتِخْلَاف, رُعَاف, رِيَاء, مُسْتَخْلَف, فُرْجَة, صَفّ, اِقْتِدَاء, مَعْتُوه, خَلِيفَة, أَفْذَاذ, صَلَاةُ الْجُمُعَةِ, بِنَاء, مَسْبُوق.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule ; 01j, 01k, 02 et 02b se lisent ensemble (les cas où la prière reste valide, et l'exception du vendredi).

## Anomalie n° 1211

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1211 | 01k (21604/351, ḥāshiya) | Al-Dasūqī, exposant la voie de Saḥnūn : « فَإِنْ اقْتَدَوْا بِهِ وَعَمِلُوا مَعَهُ عَمَلًا بَطَلَتْ إلَّا أَنَّهُ بِمُجَرَّدِ نِيَّةِ الِاقْتِدَاءِ تَبْطُلُ ». La suite (« لِمَا عَلِمْت أَنَّ الْمُسْتَخْلَفَ لَا يَكُونُ إمَامًا حَتَّى يَعْمَلَ ») demande « لَا أَنَّهُ ». | **Précisé** : phrase non citée ; l'avis de Saḥnūn est rendu d'après le contexte ; alerte dans la fiche. |

Total : 1 211 ; prochain n° = 1212. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

Variante déjà notée (n° 1209) : pour 02, al-Kharashī signale lui-même que « وَأَتَمُّوا » se trouve « فِي بَعْضِ النُّسَخِ » ; mention ajoutée à l'alerte de la fiche.

## Contrôles techniques
- `node --check` : sal-01-p36.js v36.2, glossaire-p3.js v1.95 : OK.
- `verif.js` (glossaires et p36) : 19 fiches, A 20 | B 20 | C 20 | D 20, 1 694 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 280 | B 1 280 | C 1 280 | D 1 280.
  - Unité 181 (28 questions) : 7 par position ; première réponse : B (la dernière de l'unité 180 était C).
  - Aucune position répétée, jonctions comprises ; dernière réponse : D.
  - Chaque fiche a une mise en situation.
- Les 28 questions relues avec le choix désigné.
- Termes des fiches identiques au glossaire (graphie, transcription, définition) : 0 écart.
- `controle_site.py` :
  - données de tout le site : 1 242 fiches de règles (plus les synthèses), 1 694 termes, erreurs 0, anomalies 0 ;
  - rendu des 13 fiches du faṣl sal-01-14 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : sal-01-14-02c, -02d, -03, -04, -04b, -04c (6 fiches) : la lecture du remplaçant, la condition d'avoir rejoint la rakʿa, le retardataire désigné qui ne l'a pas rejointe, le retour de l'imam. Sources : Mawāhib t. 2, p. 137 (Shamela 569/687) ; al-Dardīr t. 1, p. 353–355 (Shamela 21604/352–354).

## ÉTAT DU PROJET — 2026-12-18 (fin de l'unité 181)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -13 ✓ | sal-01-14 : squelette (23 segments), fiches 01 à 02b vérifiées (13/23)
Données : plan-p2.js v1.16 | manifeste.js v1.72 | glossaire-p3.js v1.95 | sal-01-p36.js v36.2 (≈ 139 Ko)
Quiz : A 1 280 | B 1 280 | C 1 280 | D 1 280 ; dernière réponse : D
Anomalies : 1 211 ; prochain n° = 1212 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 182 = sal-01-14-02c à -04c (6 fiches), Mawāhib t. 2, p. 137 ; al-Dardīr t. 1, p. 353–355
Textes attendus : aucun (lecture sur Shamela)
```
