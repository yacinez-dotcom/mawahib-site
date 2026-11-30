# Rapport de vérification — Ṣalāt, unité 81 refaite (sal-01-01-04a à -06b)

Date : 2026-11-30. Fichier : `data/lecons/sal/sal-01-p1.js` v1.1r (7 fiches ajoutées à la suite de l'unité 80, entre les marques `/* FIN-UNITE-80 */` et `/* FIN-UNITE-81 */` ; partie complète : 12 fiches, ≈ 95 Ko).

La v1.1 d'origine est perdue. Les sept fiches ont été réécrites à partir des sources relues sur Shamela. Le rapport d'origine (`sal-01-unite81.md`) a servi de guide : mêmes fiches, mêmes statuts, mêmes alertes.

Les reports de l'audit de l'unité 83 sont faits dans les alertes de sal-01-01-04b : n° 752 et 756, tous deux toujours non résolus. Avec ceux des n° 745 et 749 (unité 80), tous les reports qui visaient `sal-01-p1.js` sont faits.

Aucun autre fichier ne change :
- `plan.js` v1.91 porte déjà les sept fiches, avec les mêmes titres et titre_ar (contrôlé) ;
- `glossaire-p2.js` v1.84 contient déjà les 15 termes de l'unité ;
- `manifeste.js` v1.43 déclare déjà `sal-01-p1.js`.

## Unité

Le texte va de « ص (وَلِلْمَغْرِبِ غُرُوبُ الشَّمْسِ …) » (Shamela 569/390) jusqu'avant « ص (وَإِنْ مَاتَ وَسَطَ الْوَقْتِ …) » (569/400). Cela correspond à Mawāhib, t. 1, p. 391–401.

- Croisement : al-Dardīr / al-Dasūqī, t. 1, p. 177–179 (21604/176–178).
- Témoin : le Mukhtaṣar seul (11355, p. 27).

| Fiche | Contenu |
|---|---|
| 04a | entrée du maghrib (tout le disque) ; noms de la prière (« ṣalāt ash-shāhid », « ʿishāʾ » déconseillé) |
| 04b | les deux riwāyas : temps unique (le plus répandu) et temps prolongé jusqu'au crépuscule |
| 04c | ce que mesure le temps unique (purification, habits, adhān, iqāma, trois rakʿas ; istibrāʾ) ; prolonger la prière commencée |
| 05a | le ʿishāʾ : de la disparition de la rougeur au premier tiers de la nuit |
| 05b | le nom : « al-ʿishāʾ », « al-ʿatama » (trois avis), « al-ʿishāʾ al-ākhira » |
| 06a | le ṣubḥ : aube vraie et fausse aube ; fin à la grande clarté ou au lever du soleil |
| 06b | « وَهِيَ الْوُسْطَى » : le ṣubḥ selon Mālik ; les autres avis |

## Vérification (étape 6)

**1. Traçabilité.** Les fiches de l'unité contiennent 81 fragments arabes (`frags.py`, maxmots 20). Le contrôle par empreintes porte sur `569/389–401`, `21604/175–179` et `11355/27`, avec les pages jointes deux à deux. Il les retrouve **tous les 81**.

Le premier passage en a manqué un : « الْعِشَاءَانِ » (04a, tarjīḥ), que le texte n'a pas. Al-Ḥaṭṭāb y écrit « الْعِشَاءَيْنِ » (la Mudawwana) et parle d'un nom donné « مِنْ بَابِ التَّغْلِيبِ ». La phrase de la fiche a été réécrite sur le texte.

Relecture des affirmations françaises :
- **Ibn Ḥabīb.** At-Tawḍīḥ (« بَلْ مَا صُدِّرَ بِهِ قَوْلُ ابْنِ حَبِيبٍ وَمَذْهَبُ الْمُدَوَّنَةِ الْإِسْفَارُ ») lui attribue le lever du soleil, non la grande clarté. Il a été déplacé dans 06a, et un tanbīh note que ʿAbd al-Ḥaqq et Ibn ʿArafa citent de lui une autre formule.
- **At-Tūnisī.** Il est cité « par Ibn Nājī », comme dans le texte.

**2. Attributions.** Chaque avis est rattaché à l'auteur que nomme le texte. Cas signalés :
- les avis introduits par « وَقِيلَ » sont marqués « sans attribution » (04a) ;
- la phrase d'Ibn Rushd d'après le livre d'Ibn Muzayn (05b) a deux versions sur la même page (alerte) ;
- la conclusion d'Ibn ʿArafa (« فَتَكُونُ حَرَامًا ») est attribuée à lui, non à Ibn Rushd ;
- la lecture de la Samāʿ comme réprobation vient d'Ibn Rushd : al-Ḥaṭṭāb relève que le mot n'y figure pas (05b).

**3. Statuts.** « mashhur » seulement là où le texte l'écrit :
- 04b : le temps unique (« أَشْهَرُ », « الْمَشْهُورُ ») ;
- 05a : la rougeur (« الْمَعْرُوفُ مِنْ الْمَذْهَبِ ») et le tiers de la nuit (« فَمَشْهُورُ الْمَذْهَبِ ») ;
- 06a : les deux avis sur la fin du ṣubḥ (Ibn ʿAbd as-Salām ; ʿIyāḍ par al-Dasūqī) ;
- 06b : le ṣubḥ (« وَهُوَ الْمَشْهُورُ »).

Les avis rejetés dans le texte (al-Māwardī, al-Aṣmaʿī) sont marqués « qawl ».

Tarjīḥ d'al-Ḥaṭṭāb :
- 04a : le nom « shāhid » ; « ʿishāʾ » pour le maghrib ;
- 04c : l'istibrāʾ ; la réponse d'al-Laqānī, « وَهَذَا هُوَ الظَّاهِرُ عِنْدِي » ;
- 05a : le rejet d'al-Māzirī, « ظَاهِرٌ » ;
- 06a : la fausse aube en toute saison, « وَهُوَ الظَّاهِرُ » ;
- 06b : les deux sens du mot « wusṭā ».

**4. Croisement (al-Dardīr / al-Dasūqī).**
- Muʿtamad confirmé pour 04a, 04b, 04c, 05a, 06a et 06b.
- 05b : non confirmé, car al-Dardīr ne traite pas du nom de la prière.
- Aucune divergence de règle. Trois points à comparer :
  - 04b : la source du temps unique (Bagdadiens, Ibn ʿAbd al-Ḥakam, Ibn al-Qāsim chez al-Dasūqī) ;
  - 06a : la fausse aube, propre à l'hiver chez al-Dardīr, en toute saison chez al-Ḥaṭṭāb ;
  - 06b : le ʿaṣr est « الصَّحِيحُ مِنْ جِهَةِ الْأَحَادِيثِ » chez al-Dardīr ; l'école garde le ṣubḥ.
- Al-Dasūqī reprend expressément al-Ḥaṭṭāb sur la mesure habituelle (04c : « كَذَا اسْتَظْهَرَهُ ح »).

**5. Langue.** Le matn est vocalisé tel qu'il est imprimé dans le « ص ». Le duel fautif « شُرُوطِهِمَا » est corrigé (n° 750) ; la variante « تُقَدَّرُ » est gardée (n° 751). Les 15 termes de l'unité sont repris tels quels du glossaire, et la fiche 04c y ajoute « اِسْتِبْرَاء » (déjà au glossaire). Aucun ajout.

**6. Compréhension.** Les sept règles pratiques se lisent seules. Celle de 04b donne l'avis retenu puis l'autre riwāya ; celle de 06b dit que d'autres savants retiennent le ʿaṣr.

**Résultat.** Les sept fiches sont `verifie`. Alertes :
- corrigés : n° 750, 754 ;
- précisés : n° 751, 753 ;
- limite du texte : n° 755 (phrase d'Ibn ʿArafa qu'al-Ḥaṭṭāb ne comprend pas ; non utilisée) ;
- non résolus, sans effet sur les règles et non cités : n° 752 et 756 (reports de l'audit 83 faits).

## Quiz

28 questions, une mise en situation par fiche.

| Fiche | Positions |
|---|---|
| 04a | A-D-B-C |
| 04b | D-A-C-B |
| 04c | A-C-D-B |
| 05a | C-A-B-D |
| 05b | B-D-C-A |
| 06a | C-B-A-D |
| 06b | B-C-D-A |

- Unité : A 7 | B 7 | C 7 | D 7. Partie complète : A 12 | B 12 | C 12 | D 12.
- La première réponse est A, après la dernière de 03 (C) ; la dernière est A, comme à l'origine.
- Aucune position n'est répétée dans une fiche ni d'une fiche à la suivante (script `node -e` sur toute la partie).
- Relu avec `quizdump.js` : chaque `bonne` désigne le bon choix.

## Contrôles techniques

- `node --check data/lecons/sal/sal-01-p1.js` : sans erreur.
- `verif.js` (glossaires et `sal-01-p1.js`) : 12 fiches, 0 erreur, 0 doublon, 1 288 termes.
- Plan : les 12 fiches de la partie sont au plan, titres et titre_ar identiques.
- `quizstat.js` sur les fichiers présents : A 675 | B 675 | C 675 | D 675. Sur le cours complet, d'après les rapports : A 720 | B 720 | C 720 | D 720 (inchangé).
- `controle_site.py` sur le faṣl sal-01-01 : 39 fiches affichées, aucun terme coupé, aucun quiz en échec, aucune erreur JS.
- Site complet : 663 fiches chargées. Un seul fichier manque encore : `sal-01-p2.js` (unités 82–83).

`sal-01-p1.js` est complet. La suite est l'unité 82 refaite (sal-01-01-07 à -11b), dans une nouvelle partie `sal-01-p2.js`.
