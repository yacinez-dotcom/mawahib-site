# Rapport de vérification — unité 117 (2026-12-05) : squelette du faṣl sal-01-06 et ses premiers segments (le takbīr d'entrée, l'intention)

**Unité :** squelette du faṣl sal-01-06 (« فَصْلٌ فَرَائِضُ الصَّلَاةِ ») ; fiches sal-01-06-01, -02, -03, -03b, -04, -05.
**Source :** Mawāhib al-Jalīl, t. 1, p. 514–516 (Shamela 569, pages 513–515) ; squelette sur t. 1, p. 514–552 (Shamela 569/513–551).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 231–234 (Shamela 21604, pages 230–233).
**Témoins :** al-Kharashī et al-ʿAdawī (91/263–265) ; al-Mawwāq (21611/419–421) ; le Mukhtaṣar seul (11355/35–41) ; Ibn Ghāzī (14605/69–72).
**Fichiers :** `data/plan-p2.js` v1.0 (nouveau, ≈ 26 Ko) ; `data/manifeste.js` v1.50 ; `data/lecons/sal/sal-01-p14.js` v14.0 (nouvelle partie, ≈ 50 Ko) ; `data/glossaire-p3.js` v1.34. Préalable livré avant l'unité : B0 v1.5 (`App.data.completerPlan`), contrat v1.18.

## Squelette (étape 2)
- `data/plan.js` (≈ 183 Ko) est figé ; la suite du plan va dans `data/plan-p2.js`, chargé juste après lui par le manifeste et fusionné par `App.data.completerPlan` (B0 v1.5).
- Faṣl sal-01-06 : 106 segments, de « فَرَائِضُ الصَّلَاةِ تَكْبِيرَةُ الْإِحْرَامِ » (01) à « كَبِنَاءِ مَسْجِدٍ غَيْرِ مُرَبَّعٍ … » (80b).
  - 80 lemmes relevés dans le « ص » de Mawāhib (569/513–551), dont deux coupés entre deux pages (qunūt, 537–538 ; « وَقِرَاءَةٌ بِرُكُوعٍ أَوْ سُجُودٍ », 546–547).
  - 26 segments absents du « ص » (suffixes b, c, d), repérés par comparaison avec le Mukhtaṣar seul (11355/35–41), Ibn Ghāzī (14605/69–72) et les lemmes d'al-Dardīr (21604/230–254).
- Page imprimée de chaque segment en commentaire ; variantes de lecture notées en commentaire (n° 957 à 964).
- Titre de 05 aligné sur la fiche (« Formuler l'intention est permis ; … »).

## Découpage des fiches
- 01 : le takbīr d'entrée, premier des quinze piliers ; l'imam ne le porte pas.
- 02 : la station debout pour ce takbīr ; le retardataire (deux interprétations). Début du segment absent du « ص » (n° 953).
- 03 : seule la formule « اللَّهُ أَكْبَرُ » ; fautes de prononciation.
- 03b : l'incapable (muet, non-arabophone) en est dispensé. **Absent du « ص ».**
- 04 : l'intention de la prière déterminée ; surérogatoires liées et libres.
- 05 : prononcer l'intention ; écart entre la langue et le cœur. Lemme du « ص » déplacé (n° 956).

## Contrôles
1. **Traçabilité** : 125 fragments cités, 125 retrouvés dans les pages lues (569/513–516, 21604/230–234, 91/263–266, 21611/419–422, 11355/35, 14605/69) ; le 126e (« بَابُ الْوَقْتِ الْمُخْتَارِ », en-tête du fichier) n'est pas une citation.
2. **Attributions** : chaque fragment recherché séparément dans chaque ouvrage, sharḥ d'al-Dardīr séparé de la ḥāshiya d'al-Dasūqī, al-Kharashī d'al-ʿAdawī. Corrections faites pendant la relecture :
   - 02 : le passage d'al-Ḥaṭṭāb (Ibn Yūnus, Ibn al-Mawwāz, « وَصَرَّحَ فِي التَّنْبِيهَاتِ بِمَشْهُورِيَّتِهِ ») est une citation de Zarrūq (« انْتَهَى مِنْ شَرْحِ الرِّسَالَةِ لِلشَّيْخِ زَرُّوقٍ ») : attribué à Zarrūq, cité par al-Ḥaṭṭāb.
   - 02 : le premier jet attribuait ash-Shāmil à Khalīl ; le texte ne nomme pas son auteur. Corrigé : « ash-Shāmil s'en tient à cette mashhūriyya », sans auteur.
   - 03 : aṭ-Ṭirāz cité par al-Aqfahsī ; adh-Dhakhīra citée par at-Tawḍīḥ (al-Ḥaṭṭāb) et par al-Kharashī, sans nom d'auteur dans l'avis (Ibn Nājī parle de « كَلَامِ الْقَرَافِيِّ », gardé dans son propre avis).
   - 03 : l'objection « الظَّاهِرُ أَنَّهُ مُضِرٌّ » vient d'un auteur non nommé cité par al-Bunānī, « وَنَحْوُهُ نُقِلَ عَنْ الْمَسْنَاوِيِّ » ; mention d'« al-Majmūʿ » retirée (absente des pages lues).
   - 04 : les deux avis d'aṭ-Ṭirāz passent par adh-Dhakhīra (« انْتَهَى مِنْ الذَّخِيرَةِ ») ; précisé.
   - Sigles : « ح » (al-Ḥaṭṭāb), « بن » (al-Bunānī), « عبق » (ʿAbd al-Bāqī), « عج » (non défini dans la liste d'al-Dasūqī, laissé tel quel), « شيخنا » (al-ʿAdawī).
3. **Statuts** : 02, Ibn Yūnus / ʿAbd al-Ḥaqq / Muqaddimāt `mashhur` (al-Dasūqī « وَهُوَ الْمَشْهُورُ » ; Zarrūq « بِمَشْهُورِيَّتِهِ »), al-Bājī et Ibn Bashīr `qawl` ; 03b, ash-Shaykh Sālim `qawl` (ʿAj « وَهِيَ الْمُعْتَمَدَةُ ») ; les autres `non_precise`. Muʿtamad confirmé par al-Dardīr / al-Dasūqī pour les six fiches.
4. **Divergences notables** :
   - 02 : effet des deux interprétations, ʿAj (rakʿa seulement) contre « ح » (validité de la prière) ; al-Dasūqī : « لَكِنَّ مَا ذَكَرَهُ عج أَقْوَى ». Al-Dasūqī prête à « ح » ce que le passage de Mawāhib lu sous ce segment ne dit pas en toutes lettres : alerte dans la fiche.
   - 03 : « Allāhu wa-akbar » (al-Kharashī, ʿAbd al-Bāqī contre l'objection citée par al-Bunānī) ; « akbār » (aṭ-Ṭirāz, Ibn Juzayy contre al-Dasūqī).
   - 03b : la traduction (al-Dardīr contre ʿAbd al-Bāqī) ; la partie que l'on peut dire (ʿAj contre ash-Shaykh Sālim).
   - 05 : trois lectures de « وَاسِعٌ » (al-Dasūqī) ; reprise après une erreur (al-Kharashī contre al-Dasūqī d'après al-Bunānī).
5. **Langue** : matn de 02 et 05 d'après le Mukhtaṣar seul, Ibn Ghāzī et al-Dardīr ; matn de 03b d'après le Mukhtaṣar seul et al-Dardīr. Contrôle « lettres latines dans l'arabe » : 0. 4 termes ajoutés à `glossaire-p3.js` v1.34 (فَرَائِضُ الصَّلَاةِ، تَوْقِيف، عُجْمَة، عَقْد). Déjà définis, laissés dans les fiches : تَكْبِيرَةُ الْإِحْرَامِ، إِحْرَام، مَسْبُوق، قِيَام، لَحْن، عَاجِز، نِيَّة، تَعْيِين، خِلَافُ الْأَوْلَى، مُتَلَاعِب.
6. **Compréhension** : règles pratiques autonomes ; la qualification de 05 est `mubah` (« أَيْ جَائِزٌ … بِمَعْنَى خِلَافِ الْأَوْلَى »), l'exception du « مُوَسْوِس » et la nullité de l'écart voulu sont dans la règle.

## Anomalies (n° 953 à 964)
| n° | Lieu | Constat | Statut |
|---|---|---|---|
| 953 | 569/513, lemme de 02 | « ص » : « (إلَّا لِمَسْبُوقٍ فَتَأْوِيلَانِ) » sans « وَقِيَامٌ لَهَا » ; matn d'après 11355/35, 14605/69, al-Dardīr, al-Mawwāq | Corrigé |
| 954 | 21611/420 | at-Talqīn : « فَلَا يُجْزِئُهُ غَيْرُهُ كَنَحْوِ » suivi de « اللَّهُ أَكْبَرُ » au lieu d'un exemple : texte altéré ; non cité | Non résolu, sans effet |
| 955 | 14605/69, lemme de 03b | Ibn Ghāzī « وَإِنْ عَجَزَ » ; le Mukhtaṣar seul et al-Dardīr « فَإِنْ عَجَزَ » | Précisé |
| 956 | 569/515 | « ص (وَالْجَهْرُ بِهِ بِدْعَةٌ قَالَهُ فِي الْمَدْخَلِ) ش وَإِنْ تَخَالَفَا فَالْعَقْدُ » : marques « ص » / « ش » déplacées ; « وَلَفْظُهُ وَاسِعٌ » fondu dans le commentaire de 04 | Corrigé |
| 957 | 569, lemme de 16 (p. 519) | « تُقَرَّبُ » ; les autres témoins « تَقْرُبُ » | À reprendre à la fiche |
| 958 | 569, lemme de 34 (p. 533) | « لَا دَابَّةٌ » (nominatif) ; génitif ailleurs | À reprendre à la fiche |
| 959 | 569, lemme de 47 (p. 541) | « وَسَدَلَ » ; « وَسَدْلُ » ailleurs | À reprendre à la fiche |
| 960 | 569, lemme de 50 (p. 541) | « وَعَقْدُهُ » ; « وَعَقْدُ » ailleurs | À reprendre à la fiche |
| 961 | 21604, lemme de 50 | al-Dardīr « مَا عَدَا السَّبَّابَةَ » ; les autres « مَادًّا السَّبَّابَةَ » | À reprendre à la fiche |
| 962 | 569, lemme de 60 (p. 545) | « وَبَعْدَ صَلَاةِ إمَامٍ » ; « سَلَامِ » ailleurs | À reprendre à la fiche |
| 963 | 569, lemme de 65 (p. 547) | « عِمَامَةٍ » ; « عِمَامَتِهِ » ailleurs | À reprendre à la fiche |
| 964 | 14605, segment 20b | Ibn Ghāzī « وَسُجُودٌ لِسَلامٍ » ; les autres « وَجُلُوسٌ لِسَلَامٍ » ; Ibn Ghāzī note que l'original ajoute « عَلَى جُلُوسٍ » | À reprendre à la fiche |

Total : 964. Non résolus : 813, 829, 853, 854, 870, 877, 882, 887, 889, 892, 894, 897, 898, 899, 901, 905, 906, 910, 912, 915, 917, 942, 954 (tous sans effet sur les règles). Les n° 957 à 964 sont des variantes du squelette, à trancher quand leur fiche sera rédigée. Prochain audit : n° 953 à 956 à l'unité 119, ou plus tôt au-delà de 8 nouvelles alertes de fiches.

## Contrôles techniques
- `node --check` : plan-p2.js v1.0, manifeste.js v1.50, sal-01-p14.js v14.0, glossaire-p3.js v1.34 : OK.
- Titres du plan et des fiches : identiques pour 01 à 05 (titres français et arabes).
- `verif.js` : p14, 6 fiches, A 6 | B 6 | C 6 | D 6, erreurs 0 ; glossaires : 1 424 termes, doublons 0.
- `quizstat.js` (cours) : A 805 | B 805 | C 805 | D 805 ; première réponse de l'unité C (fin 116 : B) ; aucune position répétée d'une question à l'autre, jonctions comprises ; dernière réponse : B.
- `quizdump.js` : 24 questions relues, aucune erreur.
- `controle_site.py` (copie de contrôle complète avec plan-p2.js et sal-01-p14.js) : 801 fiches et synthèses affichées (783 fiches), erreurs du socle 0, anomalies du socle 0 (la suite du plan est fusionnée sans avertissement), erreurs JS 0, quiz en échec 0, termes coupés 0 ; 1 424 termes.
- Tailles : sal-01-p13.js fermé à ≈ 134 Ko (le faṣl sal-01-06 commence une nouvelle partie) ; sal-01-p14.js ≈ 50 Ko ; plan-p2.js ≈ 26 Ko ; plan.js ≈ 183 Ko, figé.

## Verdict
6 fiches `verifie`. Squelette du faṣl sal-01-06 en place (106 segments).

## État
```
ÉTAT DU PROJET — 2026-12-05 (fin de l'unité 117)
Site : B0 v1.5 ✓ | B1 ✓ | B2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -05 ✓ | sal-01-06 : squelette ✓ (106 segments), fiches 01 à 05 vérifiées (6 sur 106)
Données : plan.js v2.09 (figé) | plan-p2.js v1.0 | manifeste.js v1.50 | glossaire-p3.js v1.34 | sal-01-p13.js v13.1 (fermé) | sal-01-p14.js v14.0 (≈ 50 Ko)
Quiz : A 805 | B 805 | C 805 | D 805 ; dernière réponse : B
Anomalies : 964 ; prochain n° = 965
Prochaine unité : 118 = sal-01-06-05b à -08b (rejet de l'intention, salut cru, intention qui s'éclipse, nombre de rakʿas, intention de suivre l'imam ; Mawāhib 569/515–517, al-Dardīr 21604/233–235), dans sal-01-p14.js
Textes attendus : aucun (sources lues sur Shamela par Claude)
```
