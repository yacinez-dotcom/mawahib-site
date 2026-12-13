# Rapport de vérification — unité 150 (2026-12-11) : sunna laissée exprès, pilier oublié et son rattrapage, reprise de la prière, salut oublié

**Unité :** fiches sal-01-09-53, -53b, -53c, -54, -54b, -55, -56, -57, dans une nouvelle partie sal-01-p25.js.
**Source :** Mawāhib al-Jalīl, t. 2, p. 43–46 (Shamela 569, pages 593–596).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 292–296 (Shamela 21604, pages 291–295).
**Témoins :** al-Kharashī et al-ʿAdawī (91/333–336) ; al-Mawwāq (21611/521–524) ; ar-Rajrājī, Ibn Rushd, Sanad, Ibn ʿArafa, al-Māzarī, al-Hawwārī, Ibn Nājī, Zarrūq, Ibn Ghāzī, Ibn al-Ḥājib, at-Tawḍīḥ, cités par al-Ḥaṭṭāb.
**Fichiers :** `data/lecons/sal/sal-01-p25.js` v25.0 (nouveau, ≈ 64 Ko) ; `data/manifeste.js` v1.61 (charge sal-01-p25.js) ; `data/glossaire-p3.js` v1.65 (6 termes : شَرْط, تَدَارُك, عَقْدُ الرَّكْعَة, انْحِنَاء, سَجْدَةُ التِّلَاوَة, رَاتِب). Inchangés : sal-01-p24.js v24.1 (figé à ≈ 124 Ko ; l'unité 150 l'aurait porté à ≈ 190 Ko), plan-p2.js v1.9, le code.

## Audit
Pas d'audit : aucune alerte non résolue ne s'ajoute ; 8 alertes en attente depuis le n° 1125 (seuil : plus de 8).

## Découpage
- 53b « وَبِتَرْكِ رُكْنٍ وَطَالَ كَشَرْطٍ », 53c « وَتَدَارَكَهُ … وَهُوَ رَفْعُ رَأْسٍ » et 54b « كَسِرٍّ … وَإِقَامَةِ مَغْرِبٍ عَلَيْهِ وَهُوَ بِهَا » : absents du « ص ». Fiches d'après al-Dardīr et al-Dasūqī, `ref` sur al-Dardīr.
- 56 : al-Ḥaṭṭāb résume les cas du salut oublié d'après at-Tawḍīḥ ; la fiche les présente en liste.

## Contrôles
1. **Traçabilité** : 143 fragments arabes cherchés par empreintes dans les pages lues (569/593–596 ; 21604/291–295 ; 91/333–336 ; 21611/521–524) : 143 sur 143 (les 2 autres fragments sont les titres du bāb et du faṣl dans l'en-tête). Avant correction, 6 fragments manquaient :
   - quatre citations commençaient ou finissaient au mauvais endroit (« الْمُرَادُ » pour « وَالْمُرَادُ » ; « وَبَطَلَتْ » pour « (وَ) بَطَلَتْ » ; « فَيَفُوتُ » pour « يَفُوتُ » ; « أَلْغَى » pour « وَأَلْغَى ») ;
   - une citation d'al-Kharashī avait été reformulée (« لِأَنَّ سُنَنَ الْوُضُوءِ » ; le texte : « وَالْفَرْقُ أَنَّ سُنَنَ الْوُضُوءِ ») ;
   - une citation d'al-Dardīr contient une coquille de l'édition (« وَجَدَا » pour « جِدًّا ») : elle est coupée avant ce mot, et l'alerte n° 1151 est ajoutée en 55.
2. **Attributions** : chaque fragment a été cherché séparément dans Mawāhib, le sharḥ d'al-Dardīr, la ḥāshiya d'al-Dasūqī, al-Kharashī, al-ʿAdawī et al-Mawwāq, et chaque nom propre des `aqwal` dans les pages des témoins.
   - Aucune citation n'était attribuée au mauvais auteur.
   - Sept citations sans auteur nommé ont été nommées : 53 (al-Dardīr) ; 53b (al-Dasūqī) ; 53c (al-Dardīr) ; 54 (deux fois al-Dardīr) ; 55 (al-Dardīr) ; 57 (al-Dardīr).
   - 53 : al-Mawwāq ne rapporte l'avis « non nulle » que d'Ibn al-Qāsim (« ابْنُ الْقَاسِمِ: لَا تَبْطُلُ ») : source précisée. Ibn ʿAbd al-Barr est cité par al-Mawwāq sous le nom « Abū ʿUmar ». L'avis « refaire dans le temps » est rapporté par al-Lakhmī (« وَقِيلَ ») : précisé.
3. **Statuts** :
   - 53 : Ibn Kināna `mashhur` (Ibn Rushd dans al-Bayān, al-Lakhmī) ; Mālik et Ibn al-Qāsim `rajih` (« وَهُوَ الْأَرْجَحُ », al-Dardīr ; mashhūr selon Ibn ʿAṭāʾ Allāh) ; Ibn al-Jallāb et l'avis rapporté par al-Lakhmī `qawl`. Deux avis sont dits répandus : signalé en alerte.
   - 53c : Ashhab `qawl` ; samāʿ d'Ibn al-Qāsim `qawl`.
   - 55 : assise pour la takbīr `mashhur` (Ibn Shablūn, « وَاسْتَظْهَرَهُ ابْنُ رُشْدٍ ») ; le texte dit « الْأَظْهَرُ », non « mashhūr » : signalé en alerte.
   - Muʿtamad confirmé pour les huit fiches ; en 54b, al-Dardīr signale que le cas du maghrib suit un autre avis que le muʿtamad.
   - Tarjīḥ d'al-Ḥaṭṭāb : 53 (la divergence ne concerne que l'imam et celui qui prie seul) ; 56 (le tashahhud se redit aussi après avoir quitté sa place, sans long délai).
   - Hukm : 53, 54b, 56, 57 `sunna` ; 53b, 54 `fard` ; 53c, 55 `wajib` (conduite à tenir). Signalé en alerte quand le texte ne le donne pas.
4. **Divergences notables** :
   - 53 : plusieurs sunnas laissées exprès (nullité par accord selon ar-Rajrājī et al-Muqaddimāt ; divergence étendue selon al-Dardīr ; Sanad, par al-Dasūqī, « أَقْوَى ») ; l'accord sur la Fātiḥa mis en doute par al-Bunānī.
   - 53c : **divergence** sur le fidèle derrière l'imam (al-Kharashī : l'inclinaison de l'imam empêche le rattrapage ; al-Dasūqī : non, « كَمَا هُوَ الْمُعْتَمَدُ ») ; portée du salut après deux rakʿas (ʿAbd al-Bāqī et son maître).
   - 54 : combien se pencher (al-Dardīr : même sans immobilité ; at-Tawḍīḥ, al-Kharashī : mains sur les genoux ; ash-Shabrakhītī : inclinaison complète).
   - 54b : **divergence** sur le maghrib (le matn suit un avis faible selon al-Dasūqī).
   - 55 : proximité et mosquée (al-Dardīr : « ou » ; al-Bunānī : « et ») ; takbīr quand on revient tout de suite (al-Bājī / Ibn Bashīr).
   - 56 : prosternation après un délai moyen sans quitter sa place (al-Dardīr / al-Bunānī).
   - 57 : prosternation sans écart de la qibla (Khalīl, Ibn al-Ḥājib, al-Dardīr : aucune ; Ibn ʿArafa, d'après al-Lakhmī : il se prosterne).
5. **Langue** : titres identiques au plan (8 sur 8). Termes : 6 nouveaux, vocalisés, transcrits ; 8 repris du glossaire tels quels ; عَقْدُ الرَّكْعَة figure en 53c et en 54.
6. **Compréhension** : en 53c, les deux conditions sont en liste ; en 54b, les cinq cas ; en 56, les cas du salut oublié.

## Anomalies (n° 1148 à 1151)
| n° | Lieu | Constat | Statut |
|---|---|---|---|
| 1148 | 569/593–594 | « ص » sans 53b, 53c, 54b | Limite du texte (fiches 53b, 53c, 54b) |
| 1149 | 21611/523 ; 91/335 ; 21604/293 | Cas du maghrib : at-Tawḍīḥ, par al-Mawwāq : « فِي رُكُوعِ الثَّانِيَةِ » ; al-Kharashī : « صَوَابُهُ الثَّالِثَةُ » ; al-Dardīr : la troisième | Tranché par al-Kharashī et al-Dardīr (fiche 54b) |
| 1150 | 569/596 | Al-Ḥaṭṭāb annonce cinq cas du salut oublié ; deux se recoupent (quitter sa place sans long délai ; délai qui n'empêche pas de reprendre) | Expliqué (alerte de la fiche 56) |
| 1151 | 21604/293 | Al-Dardīr : « وَلَوْ قَرُبَ الْبِنَاءُ وَجَدَا », sans doute pour « جِدًّا » (leçon d'al-Bājī citée par al-Dasūqī) | Corrigé (citation coupée avant le mot ; alerte de la fiche 55) |

Total : 1 151. Non résolus : 813, 829, 853, 854, 870, 877, 882, 887, 889, 892, 894, 897, 898, 899, 901, 905, 906, 910, 912, 915, 917, 942, 954, 968, 982, 987, 997, 1003, 1009, 1027, 1032, 1058, 1074, 1078, 1103, 1104, 1108, 1110, 1112, 1113, 1123, 1124, 1126, 1128, 1132, 1133, 1138, 1140, 1141, 1146 (tous sans effet sur les règles pratiques, sauf 1126, divergence signalée). Prochain audit : quand plus de 8 alertes seront en attente (8 aujourd'hui : 1126, 1128, 1132, 1133, 1138, 1140, 1141, 1146).

## Contrôles techniques
- `node --check` : sal-01-p25.js v25.0, glossaire-p3.js v1.65, manifeste.js v1.61 : OK.
- `verif.js` (glossaires et p25) : 8 fiches, A 8 | B 8 | C 8 | D 8, 1 560 termes, erreurs 0, doublons 0.
- `quizstat.js` (cours) : A 1 044 | B 1 044 | C 1 044 | D 1 044 ; première réponse de l'unité A (fin 149 : D) ; aucune position répétée, jonctions comprises (p22 à p25) ; dernière réponse : B ; chaque fiche a une mise en situation.
- `quizdump.js` : les 32 questions relues ; une erreur corrigée (57, question 3 : la bonne réponse désignait « ne salue pas » au lieu de « se prosterne aussi pour l'oubli »).
- Recherche par empreintes : 143 sur 143.
- `controle_site.py` (tout le site) : données 1 016 fiches, 1 560 termes, erreurs 0, anomalies 0 ; rendu 1 037 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-11 (fin de l'unité 150)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -08 ✓ | sal-01-09 : 91 fiches vérifiées sur 112 (01a à 57)
Données : plan.js v2.09 (figé) | plan-p2.js v1.9 | manifeste.js v1.61 | glossaire-p3.js v1.65 | sal-01-p23.js v23.2 (figé) | sal-01-p24.js v24.1 (figé) | sal-01-p25.js v25.0 (≈ 64 Ko)
Quiz : A 1 044 | B 1 044 | C 1 044 | D 1 044 ; dernière réponse : B
Anomalies : 1 151 ; prochain n° = 1152
Prochaine unité : 151 = sal-01-09-58 « وَرَجَعَ تَارِكُ الْجُلُوسِ الْأَوَّلِ … » et suivantes (Mawāhib, t. 2, p. 46 et suiv., Shamela 569/596 et suiv. ; al-Dardīr, t. 1, p. 296 et suiv., Shamela 21604/295 et suiv.)
Textes attendus : aucun (lecture sur Shamela)
```
