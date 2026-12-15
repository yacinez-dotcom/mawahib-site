# Rapport de vérification — unité 173 (2026-12-15) : se hâter, insectes et enfants, crachats, sortie des femmes, bateaux

**Unité :** fiches sal-01-13-22, -22b, -23, -24, -25, -26, -26b, -26c, dans une nouvelle partie `sal-01-p34.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 114–117 (Shamela 569, pages 664–667).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 334–336 (Shamela 21604, pages 333–335).
**Témoins :** al-Kharashī et al-ʿAdawī (91/387–390) ; al-Mawwāq (21611/608–611).
**Fichiers :**
- `data/lecons/sal/sal-01-p34.js` v34.0 (nouvelle partie, ≈ 61 Ko ; `sal-01-p33.js` est figé à ≈ 166 Ko) ;
- `data/manifeste.js` v1.70 (ajout de p34) ;
- `data/glossaire-p3.js` v1.87, avec 6 termes : خَبَب, سَكِينَة, فَأْر, مُبَلَّط, مَخْط, مُسَمِّع ;
- inchangés : plan-p2.js v1.15, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite173\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 4 alertes en attente (seuil : plus de 8). Aucune nouvelle anomalie textuelle ; les variantes de 24 et 25 relèvent du n° 1191 déjà enregistré.

## Contrôles
1. **Traçabilité** : 176 fragments arabes cherchés, 174 trouvés dans les pages lues :
   - Mawāhib : 569/664–667 ;
   - sharḥ et ḥāshiya : 21604/333–335 ;
   - al-Kharashī et al-ʿAdawī : 91/387–390 ;
   - al-Mawwāq : 21611/608–611.

   Les 2 fragments non trouvés sont attendus : le titre du bāb dans l'en-tête de la partie, et « ذَكَرٌ أَوْ أُنْثَى », tiré de la définition de صَبِيّ reprise du glossaire.

   Corrections faites avant livraison, d'après l'imprimé : 24, « ذَلِكَ لَا يُزِيلُ أَثَرَهَا » (l'imprimé a « فَلِأَنَّ ») ; 26c, « أَنَّ تَفْرِيقَ السُّفُنِ ضَرُورِيٌّ » (et non « لِأَنَّ »).
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 22 : la citation d'al-Bayān est rapportée à Ibn Rushd (l'auteur d'al-Bayān), qu'al-Mawwāq et al-Kharashī nomment pour la même idée.
   - 23 : « le Qāḍī » du farʿ des éventails n'est pas nommé dans la page.
   - 26 : le « (قُلْت) » sur la jeune femme est à l'intérieur du texte d'Abū l-Ḥasan, non d'al-Ḥaṭṭāb.
   - 26b : segment absent du « ص », mais al-Ḥaṭṭāb en traite sous 26 (Ibn Muzayn, Ibn Rushd, al-Bājī) : ces citations sont reprises.
3. **Statuts** :
   - **mashhūr** : 26c (les bateaux en marche, al-Dasūqī et al-Kharashī : « عَلَى الْمَشْهُورِ »).
   - **qawl** : 22b (« وَقِيلَ بِالِاسْتِحْبَابِ »), 26c (permis seulement à l'arrêt).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 8 fiches. Pour 23, al-Dardīr : « فَأَحَدُهُمَا كَافٍ عَلَى الْمُعْتَمَدِ » ; al-Dasūqī rapporte, d'après Bannānī, l'avis contraire d'Ibn ʿArafa (divergence notée).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 24 (se moucher est comme le rinçage de la bouche, non comme le crachat) ; 25 (la gauche est sous-entendue avant « ثُمَّ »).
   - **Hukm** : `mubah` (22, 22b, 23, 24, 26, 26b, 26c) ; `mandub` (25).
4. **Divergences notables** (mentions de « ح » et de « خِلَافًا لِـ » des pages 333–335 relevées) :
   - 22b : le scorpion en prière (al-Dardīr et al-Dasūqī / al-Kharashī).
   - 23 : une condition ou les deux (al-Dardīr et al-ʿAdawī / al-Kharashī ; Ibn ʿArafa d'après Bannānī, « عَكْسَ مَا نَسَبَهُ لَهُ عبق »).
   - 24 : la mosquée dallée couverte de nattes ; se moucher (concordance avec « كَمَا قَالَهُ ح » chez al-Kharashī).
   - 25 : la lecture du texte de Khalīl (« وَجَعَلَهُ ح عَطْفًا عَلَى مَحْذُوفٍ ») ; l'ordre hors de la prière.
   - 26 : permis « moins bien » (al-Dasūqī) ou recommandé (al-Kharashī) pour la femme âgée.
   - 26b : la femme âgée et le juge (Ibn Rushd / le samāʿ et al-Ubbī).
   - 26c : les bateaux en marche (« خِلَافًا لِمَنْ قَالَ … وَاقِفَةً »).
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan (8 sur 8). Pour 25, le matn suit le « ص » (« ثُمَّ قُدَّامَهُ ثُمَّ يَمِينَهُ ») comme le plan, et la règle pratique suit al-Dardīr et ʿIyāḍ (alerte non bloquante).
   - Termes : 6 nouveaux. Repris du glossaire tels quels : عَقْرَب, تَعْفِيش, صَبِيّ, حَصْبَاء, حَصِير, نُخَامَة, قِبْلَة, مُتَجَالَّة, شَابَّة, اسْتِسْقَاء, فِتْنَة, سَفِينَة.
6. **Compréhension** :
   - 24 et 25 séparent le lieu (gravier, natte, dallage) et l'ordre des directions en prière.
   - 26 donne les conditions de sortie de la jeune femme en une liste.

## Contrôles techniques
- `node --check` : sal-01-p34.js v34.0, manifeste.js v1.70, glossaire-p3.js v1.87 : OK.
- `verif.js` (glossaires et p34) : 8 fiches, A 8 | B 8 | C 8 | D 8, 1 652 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 220 | B 1 220 | C 1 220 | D 1 220.
  - Première réponse de l'unité : C ; la dernière de l'unité 172 était A.
  - Aucune position répétée, jonctions comprises (p33 → p34) ; dernière réponse : C.
  - Chaque fiche a une mise en situation.
- `quizdump.js` : les 32 questions relues ; chaque choix désigné est le bon.
- Termes des fiches identiques au glossaire (graphie, transcription, définition).
- `controle_site.py` : données de tout le site : 1 184 fiches de règles (plus les synthèses), 1 652 termes, erreurs 0, anomalies 0 ; rendu des 38 fiches du faṣl sal-01-13 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-15 (fin de l'unité 173)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -12 ✓ | sal-01-13 : squelette (83 segments) ; 01 à 26c ✓ (38 fiches)
Données : plan-p2.js v1.15 | manifeste.js v1.70 | glossaire-p3.js v1.87 | sal-01-p34.js v34.0 (≈ 61 Ko)
Quiz : A 1 220 | B 1 220 | C 1 220 | D 1 220 ; dernière réponse : C
Anomalies : 1 191 ; prochain n° = 1192 ; alertes en attente : 4 (1132, 1146, 1182, 1184)
Prochaine unité : 174 = sal-01-13-26d, -27, -28, -29, -30, -31, -32, -32b (Mawāhib, t. 2, p. 117–121, Shamela 569/667–671 ; al-Dardīr, t. 1, p. 336–337, Shamela 21604/335–336), à la suite dans sal-01-p34.js
Textes attendus : aucun (lecture sur Shamela)
```
