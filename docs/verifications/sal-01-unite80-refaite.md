# Rapport de vérification — Ṣalāt, unité 80 refaite (sal-01-01-01a à -03)

Date : 2026-11-30. Fichier : `data/lecons/sal/sal-01-p1.js` v1.0r (nouvelle partie, marque `/* FIN-UNITE-80 */`, 5 fiches, ≈ 44 Ko).

La v1.0 (2026-11-28) et la v1.1 (unité 81) sont perdues. La partie a été réécrite à partir des sources relues sur Shamela, en suivant le rapport d'origine (`sal-01-unite80.md`) : mêmes fiches, même découpage du segment 01 en trois sous-fiches.

Le rapport d'origine ne donne pas les positions de quiz fiche par fiche, seulement le total (A 5 | B 5 | C 5 | D 5) et la dernière réponse (C). Les positions ont donc été refaites avec ces deux contraintes (voir « Quiz »).

Les reports de l'audit de l'unité 83 qui visaient `sal-01-p1.js` sont faits dans cette version pour les fiches de l'unité : alertes des n° 745 (sal-01-01-01c) et 749 (sal-01-01-03). Ceux des n° 752 et 756 concernent sal-01-01-04b (unité 81).

Aucun autre fichier ne change :
- `plan.js` v1.91 porte déjà les cinq fiches, avec les mêmes titres et titre_ar (contrôlé) ;
- `glossaire-p2.js` v1.84 contient déjà les 16 termes de l'unité ;
- `manifeste.js` v1.43 déclare déjà `sal-01-p1.js`.

## Unité

Début du Kitāb al-Ṣalāt : de « ص (بَابُ الْوَقْتِ الْمُخْتَارِ لِلظُّهْرِ مِنْ زَوَالِ الشَّمْسِ) » (Shamela 569/380) jusqu'avant « ص (وَلِلْمَغْرِبِ غُرُوبُ الشَّمْسِ) » (569/390). Cela correspond à Mawāhib, t. 1, p. 381–391.

- Croisement : al-Dardīr / al-Dasūqī, t. 1, p. 175–177 (21604/174–176).
- Témoins : le Mukhtaṣar seul (11355, p. 27), al-Muqaddimāt (21735, p. 140–141).

| Fiche | Contenu |
|---|---|
| 01a | les sortes de temps (accomplissement, rattrapage ; choisi, nécessité ; mérite, élargissement) ; deux furūʿ |
| 01b | le temps choisi du ẓuhr (déclin, qāma, ombre du déclin, mesure) |
| 01c | savoir que le temps est entré (instruments, taqlīd du muezzin, ciel couvert, cas rares) |
| 02 | le ʿaṣr : de la fin du ẓuhr au jaunissement |
| 03 | le temps commun du ẓuhr et du ʿaṣr ; divergence sur sa place |

## Vérification (étape 6)

**1. Traçabilité.** Le fichier contient 83 fragments arabes (`frags.py`, maxmots 20). Le contrôle par empreintes porte sur `569/379–390`, `21604/174–177`, `11355/27` et `21735/140–141` (pages jointes deux à deux). Il en retrouve **83 sur 83**.

Au premier passage, deux mots cités étaient privés de leur préfixe (« الْمِيزَان » pour « بِالْمِيزَانِ », « الْأَظْهَرُ » pour « وَالْأَظْهَرُ ») ; ils sont cités tels qu'ils figurent dans le texte.

**2. Attributions.** Chaque avis est rattaché à l'auteur que nomme le texte. Cas signalés :
- l'avis du ẓuhr avant le déclin, que ʿIyāḍ rapporte « أَنَّ ابْنَ عَبَّاسٍ، أَوْ غَيْرَهُ » (alerte de 01b) ;
- « l'auteur d'al-Madkhal », que le texte ne nomme pas autrement (01c) ;
- le commentateur (« الشَّارِحُ », auteur de trois commentaires) dont al-Ḥaṭṭāb corrige l'inversion des tashhīr (03) : le texte ne le nomme pas, la fiche non plus ;
- l'attribution à Sanad chez al-Dardīr, corrigée par al-Dasūqī (03, n° 747).

**3. Statuts.**
- « mashhur » seulement au segment 03, où le texte emploie « الْمَشْهُورُ » et « شَهَّرَ ».
- Ailleurs : `non_precise` ou `qawl` ; aucun statut deviné.
- Tarjīḥ d'al-Ḥaṭṭāb : 01a (l'entrée du temps est une cause), 01b (sept pieds, « وَهُوَ الْأَحْوَطُ »), 01c (taqlīd du muezzin intègre et compétent), 03 (correction du commentateur).

**4. Croisement (al-Dardīr / al-Dasūqī).**
- 01a, 01b, 02 : muʿtamad confirmé.
- 01c : confirmé en partie (la conciliation d'al-Qarāfī et d'al-Madkhal) ; les instruments et le ciel couvert ne sont pas dans le passage d'al-Dardīr / al-Dasūqī et sont marqués non confirmés.
- 03 : non tranché ; al-Dardīr garde « خِلَافٌ فِي التَّشْهِيرِ » ; al-Dasūqī, d'après al-Bunānī, voit dans l'ordre de Khalīl un indice que le premier avis est le plus fort.
- Aucune divergence de règle entre al-Ḥaṭṭāb et al-Dardīr. Points à comparer : le ciel couvert (01c : certitude chez aṭ-Ṭirāz, opinion dominante chez al-Jawāhir) et l'attribution à Sanad (03).

**5. Langue.** Matn vocalisé tel qu'imprimé dans le « ص » ; deux variantes gardées selon Mawāhib, même sens (n° 744, 746). Les 16 termes de l'unité sont repris tels quels du glossaire ; aucun ajout.

**6. Compréhension.** Les cinq règles pratiques se lisent seules. Celle de 03 expose les deux avis sans trancher, puisque le texte ne tranche pas.

**Résultat.** Les cinq fiches sont `verifie`. Alertes :
- précisés : n° 744, 746, 747 ;
- corrigé : n° 748 ;
- non résolus, sans effet sur les règles : n° 745 (audit 83 reporté), 749 (audit 83 reporté, précisé).

## Quiz

20 questions, une mise en situation par fiche.

| Fiche | Positions |
|---|---|
| 01a | A-D-B-C |
| 01b | D-A-C-B |
| 01c | A-B-D-C |
| 02 | D-C-A-B |
| 03 | D-A-B-C |

- Unité : A 5 | B 5 | C 5 | D 5, comme à l'origine.
- La première réponse est A, après la dernière de tah-01-11-syn (C) ; la dernière est C, comme à l'origine.
- Aucune position n'est répétée dans une fiche ni d'une fiche à la suivante.
- Relu avec `quizdump.js` : chaque `bonne` désigne le bon choix.

## Contrôles techniques

- `node --check data/lecons/sal/sal-01-p1.js` : sans erreur.
- `verif.js` (glossaires et `sal-01-p1.js`) : 5 fiches, 0 erreur, 0 doublon, 1 288 termes.
- Plan : les 5 fiches sont au plan, titres et titre_ar identiques.
- `quizstat.js` sur les fichiers présents : A 668 | B 668 | C 668 | D 668. Sur le cours complet, d'après les rapports : A 720 | B 720 | C 720 | D 720 (inchangé).
- `controle_site.py` sur le faṣl sal-01-01 : 32 fiches affichées, aucun terme coupé, aucun quiz en échec, aucune erreur JS.
- Site complet : 656 fiches chargées. Un seul fichier manque encore : `sal-01-p2.js`.

La partie continue à l'unité 81 (sal-01-01-04a à -06b : maghrib, ʿishāʾ, ṣubḥ), à la suite dans `sal-01-p1.js`.
